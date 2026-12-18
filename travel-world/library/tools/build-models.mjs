// Construit les LOD V7 à partir des maîtres glTF Poly Haven (hors Git).
// Usage : node build-models.mjs <dossier_maitres> <dossier_bibliotheque>
// Dépendances : @gltf-transform/core|extensions|functions 4.x, meshoptimizer, sharp.
import { NodeIO } from '@gltf-transform/core';
import { EXTTextureWebP, KHRMeshQuantization } from '@gltf-transform/extensions';
import { quantize, prune, dedup } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const [SRC, OUT] = process.argv.slice(2);
// cibles en triangles par variante ; null = pas de LOD
// tiers : taille par carte et par profil. LOD0 référence « high », les LOD suivants « low ».
const PROPS = { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 512, nor: 512, orm: 256 }, low: { diff: 256, nor: 256, orm: 256 } };
const FLAT = { ...PROPS, ultra: { diff: 1024, nor: 512, orm: 512 } }; // barrière : faces planes, relief faible
const SMALL = { ...PROPS, ultra: { diff: 512, nor: 512, orm: 512 } }; // fougère ≈ 0,6 m : 1024 inutile
const MODELS = [
  { id: 'concrete_road_barrier', lot: 'batiments', src: 'Commun/concrete_road_barrier/concrete_road_barrier_2k.gltf', lods: [500, 160], tiers: FLAT },
  { id: 'fern_02', lot: 'vegetation', src: 'Commun/fern_02/fern_02_2k.gltf', lods: [600, 180], variants: true, tiers: SMALL },
  { id: 'boulder_01', lot: 'route_sol_roche', src: 'Scandinavie/boulder_01/boulder_01_2k.gltf', lods: [1500, 300], tiers: PROPS },
  { id: 'rock_face_01', lot: 'route_sol_roche', src: 'Scandinavie/rock_face_01/rock_face_01_2k.gltf', lods: [2000, 500, 150], tiers: PROPS },
];
const TEX = { diff: 78, nor: 80, orm: 72 };
const SIZES = [1024, 512, 256];

await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions([EXTTextureWebP, KHRMeshQuantization]);

function simplifyPrim(prim, target) {
  const pos = prim.getAttribute('POSITION').getArray();
  const nor = prim.getAttribute('NORMAL')?.getArray();
  const uv = prim.getAttribute('TEXCOORD_0')?.getArray();
  const n = pos.length / 3;
  let idx = prim.getIndices() ? Uint32Array.from(prim.getIndices().getArray()) : Uint32Array.from({ length: n }, (_, i) => i);
  // soude les sommets identiques (position+normale+uv) pour que la simplification traverse les triangles
  const key = new Map(), remap = new Uint32Array(n);
  for (let i = 0; i < n; i++) {
    const k = [pos[3*i], pos[3*i+1], pos[3*i+2], nor?.[3*i], nor?.[3*i+1], nor?.[3*i+2], uv?.[2*i], uv?.[2*i+1]].map(v => v === undefined ? '' : v.toFixed(5)).join(',');
    if (!key.has(k)) key.set(k, i); remap[i] = key.get(k);
  }
  idx = idx.map(i => remap[i]);
  const attr = new Float32Array(n * 5);
  for (let i = 0; i < n; i++) { if (nor) attr.set([nor[3*i], nor[3*i+1], nor[3*i+2]], 5*i); if (uv) attr.set([uv[2*i], uv[2*i+1]], 5*i+3); }
  const P = Float32Array.from(pos);
  let [out, err] = MeshoptSimplifier.simplifyWithAttributes(idx, P, 3, attr, 5, [0.5, 0.5, 0.5, 1, 1], null, target * 3, 1, []);
  let method = 'attributes';
  if (out.length > target * 3 * 1.15) { [out, err] = MeshoptSimplifier.simplifySloppy(idx, P, 3, null, target * 3, 1); method = 'sloppy'; }
  // compacte les sommets utilisés
  const used = new Map(); const order = [];
  const ni = new Uint32Array(out.length);
  for (let j = 0; j < out.length; j++) { const v = out[j]; if (!used.has(v)) { used.set(v, order.length); order.push(v); } ni[j] = used.get(v); }
  const pick = (a, s) => { const r = new Float32Array(order.length * s); order.forEach((v, k) => { for (let c = 0; c < s; c++) r[k*s+c] = a[v*s+c]; }); return r; };
  prim.getAttribute('POSITION').setArray(pick(pos, 3));
  if (nor) prim.getAttribute('NORMAL').setArray(pick(nor, 3));
  if (uv) prim.getAttribute('TEXCOORD_0').setArray(pick(uv, 2));
  const acc = prim.getIndices() || null;
  const IA = order.length < 65536 ? Uint16Array.from(ni) : ni;
  if (acc) acc.setArray(IA); else throw new Error('primitive sans indices');
  return { tris: out.length / 3, verts: order.length, err, method };
}

async function writeTextures(id, srcDir, mat) {
  const maps = {};
  for (const [slot, tex] of [['diff', mat.getBaseColorTexture()], ['nor', mat.getNormalTexture()], ['orm', mat.getMetallicRoughnessTexture()]]) {
    if (!tex) continue;
    maps[slot] = tex;
    for (const s of SIZES) {
      const dir = path.join(OUT, 'tex', id, String(s)); fs.mkdirSync(dir, { recursive: true });
      await sharp(Buffer.from(tex.getImage())).resize(s, s, { kernel: 'lanczos3' }).webp({ quality: TEX[slot], effort: 6, smartSubsample: slot === 'diff' }).toFile(path.join(dir, slot + '.webp'));
    }
  }
  return maps;
}

function packGLB(json, bin) {
  const pad = (b, c) => { const p = (4 - b.length % 4) % 4; return Buffer.concat([b, Buffer.alloc(p, c)]); };
  const J = pad(Buffer.from(JSON.stringify(json)), 0x20), B = pad(Buffer.from(bin), 0);
  const h = Buffer.alloc(12); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(12 + 8 + J.length + 8 + B.length, 8);
  const ch = (len, type) => { const c = Buffer.alloc(8); c.writeUInt32LE(len, 0); c.writeUInt32LE(type, 4); return c; };
  return Buffer.concat([h, ch(J.length, 0x4E4F534A), J, ch(B.length, 0x004E4942), B]);
}

const report = [];
for (const m of MODELS) {
  const srcPath = path.join(SRC, m.src);
  const base = await io.read(srcPath);
  const srcTris = base.getRoot().listMeshes().flatMap(x => x.listPrimitives()).reduce((a, p) => a + p.getIndices().getCount() / 3, 0);
  const srcBytes = fs.readdirSync(path.dirname(srcPath), { recursive: true }).map(f => path.join(path.dirname(srcPath), f)).filter(f => fs.statSync(f).isFile()).reduce((a, f) => a + fs.statSync(f).size, 0);
  const mat = base.getRoot().listMaterials()[0];
  await writeTextures(m.id, path.dirname(srcPath), mat);
  const entry = { id: m.id, lot: m.lot, tiers: m.tiers, source: { tris: srcTris, bytes: srcBytes }, lods: [] };
  for (let li = 0; li < m.lods.length; li++) {
    const doc = await io.read(srcPath);
    const root = doc.getRoot();
    doc.createExtension(EXTTextureWebP).setRequired(true);
    const variants = [];
    for (const node of root.listNodes()) {
      if (m.variants) node.setTranslation([0, 0, 0]);
      for (const p of node.getMesh().listPrimitives()) variants.push({ name: node.getName(), ...simplifyPrim(p, m.lods[li]) });
    }
    if (m.variants) { // variantes côte à côte, à instancier séparément par nom de nœud
      const sc = root.listScenes()[0]; for (const nd of root.listNodes()) if (!sc.listChildren().includes(nd)) sc.addChild(nd);
    }
    // matériau : textures WebP externes partagées entre LOD (LOD0 → 1024, suivants → 512)
    const tier = li === 0 ? 'high' : 'low';
    const dmat = root.listMaterials()[0];
    dmat.setAlphaMode('OPAQUE'); // JPG source sans alpha : MASK inutile
    for (const [slot, tex] of [['diff', dmat.getBaseColorTexture()], ['nor', dmat.getNormalTexture()], ['orm', dmat.getMetallicRoughnessTexture()]]) {
      if (!tex) continue;
      const size = m.tiers[tier][slot];
      tex.setMimeType('image/webp').setURI(`../../tex/${m.id}/${size}/${slot}.webp`).setImage(new Uint8Array(fs.readFileSync(path.join(OUT, 'tex', m.id, String(size), slot + '.webp'))));
    }
    // occlusion partage l'image ORM (canal R) ; dédoublonnage
    await doc.transform(dedup(), prune(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
    const { json, resources } = await io.writeJSON(doc, { format: 'glb' });
    const binKey = json.buffers[0].uri; delete json.buffers[0].uri;
    const bin = resources[binKey] ?? Object.values(resources).find(r => r.byteLength === json.buffers[0].byteLength);
    json.asset.generator = 'Euro-Route V7 library (gltf-transform + meshoptimizer)';
    const outDir = path.join(OUT, 'models', m.id); fs.mkdirSync(outDir, { recursive: true });
    const glb = packGLB(json, bin);
    const file = path.join(outDir, `${m.id}_lod${li}.glb`); fs.writeFileSync(file, glb);
    entry.lods.push({ lod: li, file: path.relative(OUT, file), bytes: glb.length, texTier: tier, tris: variants.reduce((a, v) => a + v.tris, 0), variants });
  }
  report.push(entry);
  console.log(m.id, srcTris, '→', entry.lods.map(l => `${l.tris}t/${l.bytes}B`).join(' | '), entry.lods.map(l => l.variants.map(v => v.method[0] + (v.err * 100).toFixed(2) + '%').join(',')).join(' | '));
}
fs.writeFileSync(path.join(OUT, 'build-models.report.json'), JSON.stringify(report, null, 1));
