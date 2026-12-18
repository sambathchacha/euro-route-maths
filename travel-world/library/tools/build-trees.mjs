// Arbres V7 : LOD0 = tronc simplifié + nuage de 6 cartes verticales à 30° (pas de carte horizontale : stries en vue rasante),
// LOD1 = plans croisés, LOD2 = atlas d'imposteurs 8 azimuts. Cartes et plans portent
// albédo non éclairé + normale tangente cuits depuis le maître : la lumière reste celle du jeu.
// Usage : node build-trees.mjs <racine_maitres> <bibliotheque> <dossier_three> [id ...]
import { NodeIO, Document } from '@gltf-transform/core';
import { ALL_EXTENSIONS, EXTTextureWebP } from '@gltf-transform/extensions';
import { quantize, prune, dedup } from '@gltf-transform/functions';
import { MeshoptSimplifier } from 'meshoptimizer';
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const [ROOT, OUT, THREE_DIR, ...only] = process.argv.slice(2);
const SCRATCH = path.join(ROOT, 'proxy'); fs.mkdirSync(SCRATCH, { recursive: true });
const TREES = [
  { id: 'tree_small_02', src: 'raw/Scandinavie/tree_small_02/tree_small_02_2k.gltf', mesh: /_trunk$/, trunk: 700, proxy: 300000 },
  { id: 'fir_sapling_medium', src: 'raw/Scandinavie/fir_sapling_medium/fir_sapling_medium_2k.gltf', mesh: /_branches$/, trunk: 400, proxy: 250000 },
  { id: 'pine_tree_01', src: 'raw/Scandinavie/pine_tree_01/pine_tree_01_2k.gltf', mesh: /_bark$|_trunk_[abc]$/, trunk: 900, proxy: 300000 },
].filter(t => !only.length || only.includes(t.id));
const TIERS = { ultra: 512, high: 256 }; // textures du tronc : fin à l'écran, 256 suffit en profil élevé
const Q = { diff: 78, nor: 80, orm: 72 };

await MeshoptSimplifier.ready;
const io = new NodeIO().registerExtensions(ALL_EXTENSIONS);

function packGLB(json, bin) {
  const pad = (b, c) => Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4, c)]);
  const J = pad(Buffer.from(JSON.stringify(json)), 0x20), B = pad(Buffer.from(bin), 0);
  const h = Buffer.alloc(12); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + J.length + B.length, 8);
  const ch = (l, t) => { const c = Buffer.alloc(8); c.writeUInt32LE(l, 0); c.writeUInt32LE(t, 4); return c; };
  return Buffer.concat([h, ch(J.length, 0x4E4F534A), J, ch(B.length, 0x004E4942), B]);
}
async function writeExternalGLB(doc, file) {
  await doc.transform(dedup(), prune(), quantize({ quantizePosition: 14, quantizeNormal: 10, quantizeTexcoord: 12 }));
  const { json, resources } = await io.writeJSON(doc, { format: 'glb' });
  const bin = resources[json.buffers[0].uri]; delete json.buffers[0].uri;
  json.asset.generator = 'Euro-Route V7 library (gltf-transform + meshoptimizer)';
  const glb = packGLB(json, bin); fs.writeFileSync(file, glb); return glb.length;
}
const tris = p => (p.getIndices() ? p.getIndices().getCount() : p.getAttribute('POSITION').getCount()) / 3;

// simplification générique : soude, simplifie avec attributs, repli « sloppy », compacte
function simplify(prim, target, { sloppyOnly = false } = {}) {
  for (const s of prim.listSemantics()) if (s.startsWith('COLOR_')) prim.setAttribute(s, null);
  const sem = prim.listSemantics(); const A = Object.fromEntries(sem.map(s => [s, prim.getAttribute(s)]));
  const pos = A.POSITION.getArray(), n = pos.length / 3;
  let idx = Uint32Array.from(prim.getIndices().getArray());
  const P = pos instanceof Float32Array ? pos : Float32Array.from(pos);
  let out, err, method;
  if (!sloppyOnly) {
    const key = new Map(), remap = new Uint32Array(n);
    for (let i = 0; i < n; i++) {
      const k = sem.map(s => { const a = A[s], e = a.getElementSize(), arr = a.getArray(); let r = ''; for (let c = 0; c < e; c++) r += arr[i * e + c].toFixed(5) + ','; return r; }).join('');
      if (!key.has(k)) key.set(k, i); remap[i] = key.get(k);
    }
    idx = idx.map(i => remap[i]);
    const extra = sem.filter(s => s === 'NORMAL' || s.startsWith('TEXCOORD_'));
    const stride = extra.reduce((a, s) => a + A[s].getElementSize(), 0);
    const attr = new Float32Array(n * stride); const w = [];
    let o = 0; for (const s of extra) { const e = A[s].getElementSize(), arr = A[s].getArray(); for (let i = 0; i < n; i++) for (let c = 0; c < e; c++) attr[i * stride + o + c] = arr[i * e + c]; o += e; for (let c = 0; c < e; c++) w.push(s === 'NORMAL' ? 0.5 : 1); }
    [out, err] = MeshoptSimplifier.simplifyWithAttributes(idx, P, 3, attr, stride, w, null, target * 3, 1, []); method = 'attributes';
  }
  if (sloppyOnly || out.length > target * 3 * 1.2) { [out, err] = MeshoptSimplifier.simplifySloppy(idx, P, 3, null, target * 3, 1); method = 'sloppy'; }
  const used = new Map(), order = [], ni = new Uint32Array(out.length);
  for (let j = 0; j < out.length; j++) { const v = out[j]; let m = used.get(v); if (m === undefined) { m = order.length; used.set(v, m); order.push(v); } ni[j] = m; }
  for (const s of sem) { const a = A[s], e = a.getElementSize(), arr = a.getArray(), r = new arr.constructor(order.length * e); for (let k = 0; k < order.length; k++) for (let c = 0; c < e; c++) r[k * e + c] = arr[order[k] * e + c]; a.setArray(r); }
  prim.getIndices().setArray(order.length < 65536 ? Uint16Array.from(ni) : ni);
  return { tris: out.length / 3, err, method };
}

// --- navigateur : rendu des cartes, plans croisés, imposteurs -----------------------------
const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
page.on('console', m => m.type() === 'error' && console.error('page:', m.text()));
await page.route('http://lib.local/**', r => {
  const u = new URL(r.request().url()); const p = decodeURIComponent(u.pathname);
  if (p === '/index.html') return r.fulfill({ contentType: 'text/html', body: PAGE });
  const f = p.startsWith('/three/') ? path.join(THREE_DIR, p.slice(7)) : path.join(SCRATCH, p.slice(1));
  if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
  r.fulfill({ body: fs.readFileSync(f), contentType: f.endsWith('.js') ? 'text/javascript' : 'application/octet-stream' });
});
const PAGE = `<!doctype html><body style="margin:0"><script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const R = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); R.setPixelRatio(1); R.outputColorSpace = THREE.SRGBColorSpace;
const NORMAL = new THREE.ShaderMaterial({ side: THREE.DoubleSide, uniforms: { t: { value: new THREE.Vector3() }, b: { value: new THREE.Vector3() }, n: { value: new THREE.Vector3() }, c: { value: new THREE.Vector3() }, k: { value: 0.65 } },
  vertexShader: 'varying vec3 vN, vW; void main(){ vN = normalize(mat3(modelMatrix) * normal); vW = (modelMatrix * vec4(position,1.)).xyz; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }',
  fragmentShader: 'uniform vec3 t,b,n,c; uniform float k; varying vec3 vN, vW; void main(){ vec3 N = normalize(gl_FrontFacing ? vN : -vN); if (dot(N,n) < 0.) N = -N; vec3 O = normalize(normalize(vW - c) + vec3(0., .5, 0.)); N = normalize(mix(N, O, k)); vec3 e = vec3(dot(N,t),dot(N,b),dot(N,n)); e.z = max(e.z, 0.25); gl_FragColor = vec4(normalize(e)*.5+.5,1.); }' });
NORMAL.toneMapped = false;
let scene, all, foliage, trunk, basic = new Map(), lit = new Map();
window.load = async (url, re) => {
  scene = new THREE.Scene(); const g = await new GLTFLoader().loadAsync(url); all = g.scene; scene.add(all);
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x5a4a3a, 1.6)); const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(3, 6, 4); scene.add(sun);
  foliage = []; trunk = [];
  all.traverse(o => { if (!o.isMesh) return; lit.set(o, o.material); const m = o.material; basic.set(o, new THREE.MeshBasicMaterial({ map: m.map, color: m.color, side: THREE.DoubleSide }));
    (new RegExp(re).test(m.name) ? trunk : foliage).push(o); });
  const box = new THREE.Box3().setFromObject(all), fb = new THREE.Box3(); foliage.forEach(o => fb.expandByObject(o));
  return { box: [box.min.toArray(), box.max.toArray()], crown: [fb.min.toArray(), fb.max.toArray()] };
};
function shot(cam, w, h, mode, set) {
  R.setSize(w, h); R.setClearColor(0, 0); scene.overrideMaterial = null;
  all.traverse(o => { if (o.isMesh) { o.visible = set.includes(o); o.material = mode === 'lit' ? lit.get(o) : basic.get(o); } });
  if (mode === 'normal') { const t = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0), b = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1), n = new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 2);
    NORMAL.uniforms.t.value.copy(t); NORMAL.uniforms.b.value.copy(b); NORMAL.uniforms.n.value.copy(n); scene.overrideMaterial = NORMAL; }
  scene.children.forEach(c => { if (c.isLight) c.visible = mode === 'lit'; });
  R.render(scene, cam); return R.domElement.toDataURL('image/png');
}
window.cardShot = (c, n, up, w, h, depth, which, pw, ph, mode) => {
  const cam = new THREE.OrthographicCamera(-w / 2, w / 2, h / 2, -h / 2, 0.01, 1000);
  const C = new THREE.Vector3(...c), N = new THREE.Vector3(...n); cam.position.copy(C).addScaledVector(N, 500); cam.up.set(...up); cam.lookAt(C);
  cam.near = 500 - depth; cam.far = 500 + depth; cam.updateProjectionMatrix(); cam.updateMatrixWorld();
  const set = which === 'foliage' ? foliage : [...foliage, ...trunk];
  return { png: shot(cam, pw, ph, mode, set), t: new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 0).toArray(), b: new THREE.Vector3().setFromMatrixColumn(cam.matrixWorld, 1).toArray() };
};
window.setCrown = (c, k) => { NORMAL.uniforms.c.value.set(...c); NORMAL.uniforms.k.value = k; };
window.ready = true;
</script>`;
await page.goto('http://lib.local/index.html'); await page.waitForFunction('window.ready');
const dec = d => Buffer.from(d.split(',')[1], 'base64');

// remplit les pixels transparents par la couleur voisine pour éviter les liserés au mipmap
async function dilate(buf, iters = 12) {
  const { data, info } = await sharp(buf).ensureAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, H = info.height; let a = new Uint8Array(W * H); for (let i = 0; i < W * H; i++) a[i] = data[4 * i + 3] > 8 ? 1 : 0;
  const alpha = Uint8Array.from({ length: W * H }, (_, i) => data[4 * i + 3]);
  for (let it = 0; it < iters; it++) { const na = a.slice();
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) { const i = y * W + x; if (a[i]) continue; let r = 0, g = 0, b = 0, k = 0;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) { const X = x + dx, Y = y + dy; if (X < 0 || Y < 0 || X >= W || Y >= H) continue; const j = Y * W + X; if (a[j]) { r += data[4 * j]; g += data[4 * j + 1]; b += data[4 * j + 2]; k++; } }
      if (k) { data[4 * i] = r / k; data[4 * i + 1] = g / k; data[4 * i + 2] = b / k; na[i] = 1; } }
    a = na; }
  for (let i = 0; i < W * H; i++) data[4 * i + 3] = alpha[i];
  return sharp(data, { raw: { width: W, height: H, channels: 4 } });
}
// assemble des cellules PNG en atlas (x, y, w, h en pixels)
async function atlas(cells, W, H, file, sizes, { alpha = true, q = 85 } = {}) {
  const comp = cells.map(c => ({ input: c.png, left: c.x, top: c.y }));
  const base = await sharp({ create: { width: W, height: H, channels: 4, background: { r: 0, g: 0, b: 0, alpha: 0 } } }).composite(comp).png().toBuffer();
  const dil = await (await dilate(base)).png().toBuffer();
  const out = {};
  for (const [suffix, s] of sizes) { const f = file.replace('{s}', suffix);
    await sharp(dil).resize(Math.round(W * s), Math.round(H * s), { kernel: 'lanczos3' }).webp({ quality: q, alphaQuality: alpha ? 90 : 100, effort: 6 }).toFile(f); out[suffix] = { file: f, bytes: fs.statSync(f).size }; }
  return out;
}
// maillage de cartes ajouté à un document : quads (corners, uv rect, normale)
function addCards(doc, name, quads, diffUri, norUri, diffBytes, norBytes) {
  const P = [], N = [], U = [], I = [];
  // face avant + face arrière simple face (mêmes UV, normale opposée) : en double face, glTF inverse
  // toute la normale cuite au dos, ce qui retournerait la courbure haut/bas du feuillage.
  for (const q of quads) for (const side of [1, -1]) { const b = P.length / 3; q.corners.forEach((c, k) => { P.push(...c); N.push(...q.n.map(v => v * side)); U.push(...q.uv[k]); });
    if (side > 0) I.push(b, b + 1, b + 2, b, b + 2, b + 3); else I.push(b, b + 2, b + 1, b, b + 3, b + 2); }
  const buf = doc.getRoot().listBuffers()[0] || doc.createBuffer();
  const acc = (arr, type) => doc.createAccessor().setArray(arr).setType(type).setBuffer(buf);
  const tex = (uri, bytes) => doc.createTexture().setMimeType('image/webp').setURI(uri).setImage(bytes);
  const mat = doc.createMaterial(name).setDoubleSided(false).setAlphaMode('MASK').setAlphaCutoff(0.35).setMetallicFactor(0).setRoughnessFactor(0.85)
    .setBaseColorTexture(tex(diffUri, diffBytes)).setNormalTexture(tex(norUri, norBytes));
  const prim = doc.createPrimitive().setAttribute('POSITION', acc(new Float32Array(P), 'VEC3')).setAttribute('NORMAL', acc(new Float32Array(N), 'VEC3'))
    .setAttribute('TEXCOORD_0', acc(new Float32Array(U), 'VEC2')).setIndices(acc(new Uint16Array(I), 'SCALAR')).setMaterial(mat);
  return doc.createMesh(name).addPrimitive(prim);
}
const add = (a, b, s = 1) => a.map((v, i) => v + b[i] * s);

const report = [];
for (const T of TREES) {
  const t0 = Date.now();
  const srcPath = path.join(ROOT, T.src);
  const srcBytes = fs.readdirSync(path.dirname(srcPath), { recursive: true }).map(f => path.join(path.dirname(srcPath), f)).filter(f => fs.statSync(f).isFile()).reduce((a, f) => a + fs.statSync(f).size, 0);
  const base = await io.read(srcPath);
  const srcTris = base.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((a, p) => a + tris(p), 0);
  const variants = base.getRoot().listNodes().filter(n => n.getMesh()).map(n => n.getName());
  // textures du tronc : une par matériau maillé et par carte
  const trunkMats = base.getRoot().listMaterials().filter(m => T.mesh.test(m.getName()));
  for (const m of trunkMats) for (const [slot, tx] of [['diff', m.getBaseColorTexture()], ['nor', m.getNormalTexture()], ['orm', m.getMetallicRoughnessTexture()]]) {
    if (!tx) continue;
    for (const s of new Set(Object.values(TIERS))) { const d = path.join(OUT, 'tex', T.id, String(s)); fs.mkdirSync(d, { recursive: true });
      await sharp(Buffer.from(tx.getImage())).resize(s, s, { kernel: 'lanczos3' }).webp({ quality: Q[slot], effort: 6 }).toFile(path.join(d, `${m.getName().replace(T.id + '_', '')}_${slot}.webp`)); }
  }
  const entry = { id: T.id, source: { tris: srcTris, bytes: srcBytes }, variants: [] };
  for (const vname of variants) {
    const vkey = vname.replace(/_LOD0$/, '');
    // 1) proxy de rendu : variante seule, feuillage réduit « sloppy », textures d'origine
    const pdoc = await io.read(srcPath); const pr = pdoc.getRoot();
    for (const nd of pr.listNodes()) { if (nd.getName() !== vname) { nd.dispose(); continue; } nd.setTranslation([0, 0, 0]); }
    let fol = 0; for (const p of pr.listNodes()[0].getMesh().listPrimitives()) { if (!T.mesh.test(p.getMaterial().getName())) fol += tris(p); }
    for (const p of pr.listNodes()[0].getMesh().listPrimitives()) { if (!T.mesh.test(p.getMaterial().getName())) simplify(p, Math.round(T.proxy * tris(p) / fol), { sloppyOnly: true }); }
    for (const e of pr.listExtensionsUsed()) if (!/texture_transform|quantization/.test(e.extensionName)) e.dispose();
    await pdoc.transform(prune());
    const proxyFile = `${vkey}.glb`; await io.write(path.join(SCRATCH, proxyFile), pdoc);
    // 2) rendu navigateur
    const info = await page.evaluate(([u, re]) => window.load(u, re), ['http://lib.local/' + proxyFile, T.mesh.source]);
    const [mn, mx] = info.box, [cmn, cmx] = info.crown;
    const cx = 0, cz = 0; // pivot au pied : axe du tronc
    const Rr = Math.max(Math.abs(cmn[0]), Math.abs(cmx[0]), Math.abs(cmn[2]), Math.abs(cmx[2])) * 1.02;
    const Rt = Math.max(Math.abs(mn[0]), Math.abs(mx[0]), Math.abs(mn[2]), Math.abs(mx[2])) * 1.02;
    const cy = (cmn[1] + cmx[1]) / 2, ch = (cmx[1] - cmn[1]) * 1.02;
    // 6 cartes verticales à 30°, tranche de ±0,3 R autour du plan (≥ R·sin 15° : chaque feuille sur 1 à 2 cartes) ; atlas 3×2 cellules 340×512
    await page.evaluate(c => window.setCrown(c, 0.5), [cx, cy, cz]);
    const cells = { diff: [], nor: [] }, quads = []; const CW = 340, CH = 512;
    for (let k = 0; k < 6; k++) {
      const a = k * Math.PI / 6, n = [Math.sin(a), 0, Math.cos(a)], px = (k % 3) * CW, py = Math.floor(k / 3) * CH;
      for (const mode of ['basic', 'normal']) {
        const s = await page.evaluate(a => window.cardShot(...a), [[cx, cy, cz], n, [0, 1, 0], 2 * Rr, ch, 0.3 * Rr, 'foliage', CW, CH, mode]);
        cells[mode === 'basic' ? 'diff' : 'nor'].push({ png: dec(s.png), x: px, y: py });
        if (mode === 'basic') { const t = s.t, c = [cx, cy, cz];
          const u0 = px / 1024, u1 = (px + CW) / 1024, v0 = py / 1024, v1 = (py + CH) / 1024;
          quads.push({ n, corners: [add(add(c, t, -Rr), [0, 1, 0], -ch / 2), add(add(c, t, Rr), [0, 1, 0], -ch / 2), add(add(c, t, Rr), [0, 1, 0], ch / 2), add(add(c, t, -Rr), [0, 1, 0], ch / 2)], uv: [[u0, v1], [u1, v1], [u1, v0], [u0, v0]] }); }
      }
    }
    const impDir = path.join(OUT, 'impostors'); fs.mkdirSync(impDir, { recursive: true });
    const cd = await atlas(cells.diff, 1024, 1024, path.join(impDir, `${vkey}_cards_diff_{s}.webp`), [['1024', 1], ['512', 0.5]]);
    // normales courbées lisses : demi-résolution de l'albédo
    const cn = await atlas(cells.nor, 1024, 1024, path.join(impDir, `${vkey}_cards_nor_{s}.webp`), [['512', 0.5], ['256', 0.25]], { q: 80 });
    // plans croisés (arbre entier, sans découpe), 2 cellules 256×512
    const xc = { diff: [], nor: [] }, xq = []; const H = mx[1] - mn[1], hy = (mn[1] + mx[1]) / 2;
    await page.evaluate(c => window.setCrown(c, 0.5), [cx, cy, cz]);
    for (let k = 0; k < 2; k++) { const a = k * Math.PI / 2, n = [Math.sin(a), 0, Math.cos(a)];
      for (const mode of ['basic', 'normal']) {
        const s = await page.evaluate(a => window.cardShot(...a), [[0, hy, 0], n, [0, 1, 0], 2 * Rt, H * 1.01, 400, 'all', 256, 512, mode]);
        xc[mode === 'basic' ? 'diff' : 'nor'].push({ png: dec(s.png), x: k * 256, y: 0 });
        if (mode === 'basic') { const t = s.t, c = [0, hy, 0], hh = H * 1.01 / 2; xq.push({ n, corners: [add(add(c, t, -Rt), [0, 1, 0], -hh), add(add(c, t, Rt), [0, 1, 0], -hh), add(add(c, t, Rt), [0, 1, 0], hh), add(add(c, t, -Rt), [0, 1, 0], hh)], uv: [[k / 2, 1], [(k + 1) / 2, 1], [(k + 1) / 2, 0], [k / 2, 0]] }); }
      } }
    const xd = await atlas(xc.diff, 512, 512, path.join(impDir, `${vkey}_cross_diff_{s}.webp`), [['512', 1], ['256', 0.5]]);
    const xn = await atlas(xc.nor, 512, 512, path.join(impDir, `${vkey}_cross_nor_{s}.webp`), [['256', 0.5], ['128', 0.25]], { q: 80 });
    // imposteur groupé : 8 azimuts à 10°, rendu éclairé, cellules 128×256
    const ic = [];
    for (let k = 0; k < 8; k++) { const a = k / 8 * Math.PI * 2, el = 10 * Math.PI / 180, n = [Math.sin(a) * Math.cos(el), Math.sin(el), Math.cos(a) * Math.cos(el)];
      const s = await page.evaluate(a => window.cardShot(...a), [[0, hy, 0], n, [0, 1, 0], 2 * Rt, H * 1.05, 400, 'all', 128, 256, 'lit']);
      ic.push({ png: dec(s.png), x: (k % 4) * 128, y: Math.floor(k / 4) * 256 }); }
    const im = await atlas(ic, 512, 512, path.join(impDir, `${vkey}_imp_{s}.webp`), [['512', 1], ['256', 0.5]]);
    // 3) LOD0 : tronc simplifié + cartes ; LOD1 : plans croisés seuls
    const dir = path.join(OUT, 'models', T.id); fs.mkdirSync(dir, { recursive: true });
    const lods = [];
    for (const lod of [0, 1]) {
      const doc = lod === 0 ? await io.read(srcPath) : new Document(); const root = doc.getRoot();
      doc.createExtension(EXTTextureWebP).setRequired(true);
      let trunkInfo = null;
      if (lod === 0) {
        for (const nd of root.listNodes()) { if (nd.getName() !== vname) { nd.dispose(); continue; } nd.setTranslation([0, 0, 0]).setName(vkey); }
        const mesh = root.listNodes()[0].getMesh(); let tt = 0;
        for (const p of mesh.listPrimitives()) { if (!T.mesh.test(p.getMaterial().getName())) { mesh.removePrimitive(p); p.dispose(); } else tt += tris(p); }
        trunkInfo = mesh.listPrimitives().map(p => simplify(p, Math.max(60, Math.round(T.trunk * tris(p) / tt))));
        for (const e of root.listExtensionsUsed()) if (/specular|ior/.test(e.extensionName)) e.dispose();
        for (const m of new Set(mesh.listPrimitives().map(p => p.getMaterial()))) for (const [slot, tx] of [['diff', m.getBaseColorTexture()], ['nor', m.getNormalTexture()], ['orm', m.getMetallicRoughnessTexture()]]) {
          if (!tx) continue; const nm = `${m.getName().replace(T.id + '_', '')}_${slot}.webp`;
          tx.setMimeType('image/webp').setURI(`../../tex/${T.id}/${TIERS.high}/${nm}`).setImage(new Uint8Array(fs.readFileSync(path.join(OUT, 'tex', T.id, String(TIERS.high), nm)))); }
        const cm = addCards(doc, vkey + '_cards', quads, `../../impostors/${vkey}_cards_diff_512.webp`, `../../impostors/${vkey}_cards_nor_256.webp`, new Uint8Array(fs.readFileSync(cd['512'].file)), new Uint8Array(fs.readFileSync(cn['256'].file)));
        root.listNodes()[0].addChild(doc.createNode(vkey + '_cards').setMesh(cm));
      } else {
        doc.createBuffer(); const sc = doc.createScene(); const cm = addCards(doc, vkey + '_cross', xq, `../../impostors/${vkey}_cross_diff_256.webp`, `../../impostors/${vkey}_cross_nor_128.webp`, new Uint8Array(fs.readFileSync(xd['256'].file)), new Uint8Array(fs.readFileSync(xn['128'].file)));
        sc.addChild(doc.createNode(vkey + '_cross').setMesh(cm));
      }
      const file = path.join(dir, `${vkey}_lod${lod}.glb`);
      const bytes = await writeExternalGLB(doc, file);
      const tcount = doc.getRoot().listMeshes().flatMap(m => m.listPrimitives()).reduce((a, p) => a + tris(p), 0);
      lods.push({ lod, file: path.relative(OUT, file), bytes, tris: tcount, trunk: trunkInfo });
    }
    const v = { name: vkey, size: [mx[0] - mn[0], mx[1] - mn[1], mx[2] - mn[2]].map(x => +x.toFixed(2)), lods,
      atlases: Object.fromEntries(Object.entries({ cards_diff: cd, cards_nor: cn, cross_diff: xd, cross_nor: xn, imp: im }).map(([k, o]) => [k, Object.fromEntries(Object.entries(o).map(([s, x]) => [s, { file: path.relative(OUT, x.file), bytes: x.bytes }]))])),
      impostor: { views: 8, cols: 4, rows: 2, elevationDeg: 10, width: +(2 * Rt).toFixed(3), height: +(H * 1.05).toFixed(3), centerY: +hy.toFixed(3) } };
    entry.variants.push(v);
    console.log(T.id, vkey, v.size, lods.map(l => `${l.tris}t/${l.bytes}B`).join(' | '), `${((Date.now() - t0) / 1000) | 0}s`);
  }
  report.push(entry);
  const rf = path.join(OUT, 'build-trees.report.json'); const prev = fs.existsSync(rf) ? JSON.parse(fs.readFileSync(rf)) : [];
  fs.writeFileSync(rf, JSON.stringify([...prev.filter(e => e.id !== T.id), entry], null, 1));
}
await browser.close();
