// V7.4 · modèles Sketchfab retenus (CC BY 4.0, droits validés) → bibliothèque v74.
// Usage : node build-urban-models.mjs <dossier_Models_maitres> <bibliotheque_v74>
// Les modèles en quarantaine ou exclus ne sont jamais lus (liste fermée ci-dessous, contrôlée par les tests).
// Conventions : mètres, Y vers le haut, façade principale vers +Z, pivot au pied, centré en X et Z.
// Matériaux nommés « urban:* » : remplacés à l'exécution par les matériaux partagés de l'identité (mur, verre).
import { NodeIO, getBounds } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, prune, dedup, flatten, join, transformMesh, weld, compactPrimitive } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [SRC, OUT] = process.argv.slice(2);
const TIERS = { diff: [1024, 512, 256], nor: [1024, 512, 256], orm: [512, 256] };
export const MODELS = [
  {
    id: 'facade_brick_bay', src: 'building-facade-pbr.glb', rot: -90, scale: 1,
    // travée avant (LOD0) et sa version allégée fournie par l'auteur (LOD1), décalée de 7,3 m dans le maître
    pick: { lod0: n => box(n, [-0.8, -1, 19.0], [0.6, 9, 28.9]), lod1: n => box(n, [-7.5, -1, 19.0], [-6.6, 9, 28.9]) },
    shift1: [7.3, 0, 0], lods: [null, null],
  },
  { id: 'townhouse_quoins', src: 'apartment-building-game-asset.glb', rot: 0, scale: 0.65, glass: /^window/, lods: [null] },
  { id: 'panel_block', src: 'soviet-style-apartment-building-3d-model.glb', rot: -90, scale: 1, wall: /Mauerwerk/, lods: [null, 3500] },
  { id: 'sawtooth_sheds', src: 'warehouse.glb', rot: 0, scale: 0.181, lods: [null] },
];
function box(n, lo, hi) {
  const b = getBounds(n);
  return b.min.every((v, i) => v >= lo[i]) && b.max.every((v, i) => v <= hi[i]);
}

await MeshoptSimplifier.ready;
const reader = new NodeIO().registerExtensions(ALL_EXTENSIONS);
const io = new NodeIO().registerExtensions([EXTTextureWebP, KHRMeshQuantization]);

function packGLB(json, bin) {
  const pad = (b, c) => { const p = (4 - b.length % 4) % 4; return Buffer.concat([b, Buffer.alloc(p, c)]); };
  const J = pad(Buffer.from(JSON.stringify(json)), 0x20), B = pad(Buffer.from(bin), 0);
  const h = Buffer.alloc(12); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(12 + 8 + J.length + 8 + B.length, 8);
  const ch = (len, type) => { const c = Buffer.alloc(8); c.writeUInt32LE(len, 0); c.writeUInt32LE(type, 4); return c; };
  return Buffer.concat([h, ch(J.length, 0x4E4F534A), J, ch(B.length, 0x004E4942), B]);
}
const tris = doc => doc.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((a, p) => a + (p.getIndices()?.getCount() ?? p.getAttribute('POSITION').getCount()) / 3, 0);

function simplify(prim, ratio) {
  const pos = prim.getAttribute('POSITION').getArray(), n = pos.length / 3;
  const idx = prim.getIndices() ? Uint32Array.from(prim.getIndices().getArray()) : Uint32Array.from({ length: n }, (_, i) => i);
  const target = Math.max(12, Math.floor(idx.length / 3 * ratio) * 3);
  let [out] = MeshoptSimplifier.simplify(idx, Float32Array.from(pos), 3, target, 0.02, ['LockBorder']);
  if (out.length > target * 1.3) [out] = MeshoptSimplifier.simplifySloppy(idx, Float32Array.from(pos), 3, null, target, 0.05);
  prim.getIndices().setArray(n < 65536 ? Uint16Array.from(out) : Uint32Array.from(out));
}

// UV « boîte » en mètres pour une primitive sans UV exploitables (mur repeint par la bibliothèque)
function boxUV(doc, prim) {
  const P = prim.getAttribute('POSITION').getArray(), N = prim.getAttribute('NORMAL').getArray(), n = P.length / 3;
  const uv = new Float32Array(n * 2);
  for (let i = 0; i < n; i++) {
    const ax = Math.abs(N[3 * i]), ay = Math.abs(N[3 * i + 1]), az = Math.abs(N[3 * i + 2]);
    const [u, v] = ay > ax && ay > az ? [P[3 * i], P[3 * i + 2]] : ax > az ? [P[3 * i + 2], P[3 * i + 1]] : [P[3 * i], P[3 * i + 1]];
    uv[2 * i] = u; uv[2 * i + 1] = v;
  }
  prim.setAttribute('TEXCOORD_0', doc.createAccessor().setType('VEC2').setArray(uv).setBuffer(doc.getRoot().listBuffers()[0]));
}

const report = [];
for (const m of MODELS) {
  const srcPath = path.join(SRC, m.src), srcBuf = fs.readFileSync(srcPath);
  // crédits lus dans le maître (asset.extras écrit par Sketchfab) : jamais recopiés à la main
  const credit = JSON.parse(srcBuf.subarray(20, 20 + srcBuf.readUInt32LE(12)).toString('utf8')).asset.extras;
  if (!credit?.author || !/CC-BY-4\.0/.test(credit.license)) throw new Error(`${m.src} : crédit ou licence absents`);
  const entry = { id: m.id, author: credit.author, title: credit.title, page: credit.source, license: 'CC BY 4.0', master: { file: m.src, bytes: srcBuf.length, sha256: crypto.createHash('sha256').update(srcBuf).digest('hex') }, lods: [], textures: {} };
  for (let li = 0; li < m.lods.length; li++) {
    const doc = await reader.read(srcPath);
    const root = doc.getRoot();
    await doc.transform(flatten());
    const keep = m.pick ? m.pick[li === 0 ? 'lod0' : 'lod1'] : () => true;
    for (const node of root.listNodes()) if (node.getMesh() && !keep(node)) node.dispose();
    // transformations baked : monde → rotation, échelle, recentrage, pied à y = 0
    const th = m.rot * Math.PI / 180, c = Math.cos(th), s = Math.sin(th), k = m.scale;
    const seen = new Set();
    for (const node of root.listNodes()) {
      if (!node.getMesh()) continue;
      if (seen.has(node.getMesh())) node.setMesh(node.getMesh().clone());
      seen.add(node.getMesh());
      const W = node.getWorldMatrix(), sh = li > 0 && m.shift1 ? m.shift1 : [0, 0, 0];
      const R = [c * k, 0, -s * k, 0, 0, k, 0, 0, s * k, 0, c * k, 0, 0, 0, 0, 1]; // colonnes
      const T = [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, sh[0], sh[1], sh[2], 1];
      transformMesh(node.getMesh(), mul(R, mul(T, W)));
      node.setMatrix([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1]);
      for (const ch of node.listChildren()) node.removeChild(ch);
    }
    for (const mat of root.listMaterials()) {
      if (m.glass?.test(mat.getName())) mat.setName('urban:glass').setBaseColorTexture(null).setBaseColorFactor([0.16, 0.2, 0.24, 1]).setRoughnessFactor(0.12);
      if (m.wall?.test(mat.getName())) mat.setName('urban:wall').setBaseColorFactor([1, 1, 1, 1]);
    }
    await doc.transform(dedup(), weld(), join({ keepNamed: false }));
    const b = getBounds(root.listScenes()[0]);
    // le recentrage du LOD0 s'applique à tous les LOD (les LOD restent superposés)
    const off = li === 0 ? (m.off = [-(b.min[0] + b.max[0]) / 2, -b.min[1], -(b.min[2] + b.max[2]) / 2]) : m.off;
    for (const mesh of root.listMeshes()) transformMesh(mesh, [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, ...off, 1]);
    const bb = getBounds(root.listScenes()[0]);
    // matériaux : verre et mur de la bibliothèque, textures WebP externes partagées
    for (const mat of root.listMaterials()) {
      if (mat.getName() === 'urban:wall') { for (const p of root.listMeshes().flatMap(x => x.listPrimitives()).filter(p => p.getMaterial() === mat)) boxUV(doc, p); }
      mat.setAlphaMode('OPAQUE');
      const slots = [['diff', mat.getBaseColorTexture()], ['nor', mat.getNormalTexture()], ['orm', mat.getMetallicRoughnessTexture()]];
      for (const [slot, tex] of slots) {
        if (!tex) continue;
        const key = crypto.createHash('sha256').update(tex.getImage()).digest('hex').slice(0, 10);
        const name = `${slot}_${key}`;
        if (!entry.textures[name]) {
          entry.textures[name] = {};
          for (const size of TIERS[slot]) {
            const dir = path.join(OUT, 'models', m.id, 'tex', String(size)); fs.mkdirSync(dir, { recursive: true });
            const f = path.join(dir, name + '.webp');
            await sharp(Buffer.from(tex.getImage())).removeAlpha().resize(size, size, { kernel: 'lanczos3' }).webp({ quality: slot === 'nor' ? 82 : 78, effort: 6 }).toFile(f);
            entry.textures[name][size] = fs.statSync(f).size;
          }
        }
        // LOD0 → palier élevé (512), LOD suivants → faible (256) ; l'ultra relève les URI (voir urban/library.mjs)
        const size = li === 0 ? 512 : 256;
        tex.setMimeType('image/webp').setURI(`tex/${size}/${name}.webp`).setImage(new Uint8Array(fs.readFileSync(path.join(OUT, 'models', m.id, 'tex', String(size), name + '.webp'))));
      }
      if (mat.getOcclusionTexture() && mat.getOcclusionTexture() !== mat.getMetallicRoughnessTexture()) mat.setOcclusionTexture(null);
    }
    if (m.lods[li]) { const t0 = tris(doc); for (const p of root.listMeshes().flatMap(x => x.listPrimitives())) { simplify(p, m.lods[li] / t0); compactPrimitive(p); } }
    await doc.transform(prune(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
    const { json, resources } = await io.writeJSON(doc, { format: 'glb' });
    const binKey = json.buffers[0].uri; delete json.buffers[0].uri;
    const bin = resources[binKey] ?? Object.values(resources).find(r => r.byteLength === json.buffers[0].byteLength);
    json.asset.generator = 'Euro-Route V7.4 urban library (gltf-transform + meshoptimizer)';
    json.asset.copyright = `« ${credit.title} » par ${credit.author}, CC BY 4.0, ${credit.source} ; adaptation Euro-Route Maths (voir LICENCES.md)`;
    const glb = packGLB(json, bin), file = path.join(OUT, 'models', m.id, `${m.id}_lod${li}.glb`);
    fs.writeFileSync(file, glb);
    entry.lods.push({ lod: li, file: path.relative(OUT, file), bytes: glb.length, tris: tris(doc), materials: root.listMaterials().length,
      size: bb.max.map((v, i) => +(v - bb.min[i]).toFixed(2)) });
  }
  report.push(entry);
  console.log(m.id, entry.lods.map(l => `LOD${l.lod} ${l.tris}t ${l.bytes}B ${l.materials}mat ${l.size.join('×')}m`).join(' | '));
}
fs.mkdirSync(path.join(OUT, 'reports'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'reports', 'models.json'), JSON.stringify(report, null, 1));

function mul(a, b) { // matrices 4×4 en colonnes
  const r = new Array(16).fill(0);
  for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) for (let k = 0; k < 4; k++) r[j * 4 + i] += a[k * 4 + i] * b[j * 4 + k];
  return r;
}
