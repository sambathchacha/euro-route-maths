// Rend les imposteurs (8 azimuts) et les plans croisés avec three.js 0.180 dans Chromium headless.
// Usage : node render-impostors.mjs <bibliotheque> <dossier_three> <id:fichier.glb> [...]
//         ajouter --preview <dossier> pour une planche de contrôle des LOD.
import { chromium } from 'playwright';
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';

const args = process.argv.slice(2);
const pvIdx = args.indexOf('--preview'); const PREVIEW = pvIdx >= 0 ? args.splice(pvIdx, 2)[1] : null;
const [LIB, THREE_DIR, ...items] = args;
const CELL = 256, VIEWS = 8;

const browser = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] });
const page = await browser.newPage({ viewport: { width: 1024, height: 1024 }, deviceScaleFactor: 1 });
page.on('console', m => m.type() === 'error' && console.error('page:', m.text()));
await page.route('http://lib.local/**', r => {
  const u = new URL(r.request().url()); let f;
  if (u.pathname.startsWith('/three/')) f = path.join(THREE_DIR, u.pathname.slice(7)); else f = path.join(LIB, decodeURIComponent(u.pathname));
  if (!fs.existsSync(f)) return r.fulfill({ status: 404 });
  const ct = f.endsWith('.js') ? 'text/javascript' : f.endsWith('.webp') ? 'image/webp' : f.endsWith('.html') ? 'text/html' : 'application/octet-stream';
  r.fulfill({ body: fs.readFileSync(f), contentType: ct });
});
await page.route('http://lib.local/index.html', r => r.fulfill({ contentType: 'text/html', body: `<!doctype html><html><body style="margin:0;background:transparent">
<script type="importmap">{"imports":{"three":"/three/build/three.module.js","three/addons/":"/three/examples/jsm/"}}</script>
<script type="module">
import * as THREE from 'three'; import { GLTFLoader } from 'three/addons/loaders/GLTFLoader.js';
const r = new THREE.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true });
r.setPixelRatio(1); r.outputColorSpace = THREE.SRGBColorSpace; document.body.appendChild(r.domElement);
window.render = async (url, views, cell, elevDeg, cols, opts = {}) => {
  const g = await new GLTFLoader().loadAsync(url); const obj = g.scene;
  if (opts.node) obj.traverse(o => { if (o.isMesh && o.parent.name !== opts.node && o.name !== opts.node) o.visible = false; });
  const box = new THREE.Box3(); obj.traverse(o => { if (o.isMesh && o.visible) box.expandByObject(o); });
  const c = box.getCenter(new THREE.Vector3()), s = box.getSize(new THREE.Vector3());
  const rad = Math.max(Math.hypot(s.x, s.z) / 2, s.y / 2) * 1.02;
  const scene = new THREE.Scene(); scene.add(obj);
  scene.add(new THREE.HemisphereLight(0xdfe8ff, 0x5a4a3a, 1.6)); const sun = new THREE.DirectionalLight(0xffffff, 2.2); sun.position.set(3, 6, 4); scene.add(sun);
  if (opts.bg) scene.background = new THREE.Color(opts.bg);
  const rows = Math.ceil(views / cols); r.setSize(cell * cols, cell * rows); r.setScissorTest(true); r.setClearColor(0, 0); r.clear();
  const cam = new THREE.OrthographicCamera(-rad, rad, rad, -rad, 0.01, rad * 8);
  for (let i = 0; i < views; i++) {
    const az = i / views * Math.PI * 2, el = elevDeg * Math.PI / 180;
    cam.position.set(c.x + Math.sin(az) * Math.cos(el) * rad * 4, c.y + Math.sin(el) * rad * 4, c.z + Math.cos(az) * Math.cos(el) * rad * 4); cam.lookAt(c);
    const x = (i % cols) * cell, y = (rows - 1 - Math.floor(i / cols)) * cell; r.setViewport(x, y, cell, cell); r.setScissor(x, y, cell, cell); r.render(scene, cam);
  }
  return { url: r.domElement.toDataURL('image/png'), center: c.toArray(), size: s.toArray(), radius: rad, minY: box.min.y };
};
window.ready = true;
</script></body></html>` }));
await page.goto('http://lib.local/index.html'); await page.waitForFunction('window.ready');
const png = d => Buffer.from(d.url.split(',')[1], 'base64');

function crossGLB(id, info, atlasRel) {
  // deux quads croisés (vue 0° et 90°), UV dans un atlas 2×1, alpha MASK, double face
  const r = info.radius, cx = info.center[0], cz = info.center[2], cy = info.center[1];
  const y0 = cy - r, y1 = cy + r;
  const P = [], N = [], U = [], I = [];
  const quad = (ax, u0) => {
    const b = P.length / 3;
    for (const [s, t] of [[-1, 0], [1, 0], [1, 1], [-1, 1]]) {
      const y = t ? y1 : y0;
      if (ax === 'x') { P.push(cx + s * r, y, cz); N.push(0, 0, 1); } else { P.push(cx, y, cz - s * r); N.push(1, 0, 0); }
      U.push(u0 + (s + 1) / 4, t ? 0 : 1);
    }
    I.push(b, b + 1, b + 2, b, b + 2, b + 3);
  };
  quad('x', 0); quad('z', 0.5);
  const pos = new Float32Array(P), nor = new Float32Array(N), uv = new Float32Array(U), idx = new Uint16Array(I);
  const parts = [pos, nor, uv, idx]; let off = 0; const views = parts.map(a => { const v = { buffer: 0, byteOffset: off, byteLength: a.byteLength }; off += a.byteLength; off += (4 - off % 4) % 4; return v; });
  const bin = Buffer.alloc(off); parts.forEach((a, i) => Buffer.from(a.buffer).copy(bin, views[i].byteOffset));
  const mn = [Infinity, Infinity, Infinity], mx = [-Infinity, -Infinity, -Infinity]; for (let i = 0; i < pos.length; i++) { mn[i % 3] = Math.min(mn[i % 3], pos[i]); mx[i % 3] = Math.max(mx[i % 3], pos[i]); }
  const json = { asset: { version: '2.0', generator: 'Euro-Route V7 library' }, extensionsUsed: ['EXT_texture_webp'], extensionsRequired: ['EXT_texture_webp'],
    scene: 0, scenes: [{ nodes: [0] }], nodes: [{ name: id + '_cross', mesh: 0 }],
    meshes: [{ primitives: [{ attributes: { POSITION: 0, NORMAL: 1, TEXCOORD_0: 2 }, indices: 3, material: 0 }] }],
    materials: [{ name: id + '_cross', doubleSided: true, alphaMode: 'MASK', alphaCutoff: 0.5, pbrMetallicRoughness: { baseColorTexture: { index: 0 }, metallicFactor: 0, roughnessFactor: 0.9 } }],
    textures: [{ sampler: 0, extensions: { EXT_texture_webp: { source: 0 } } }], samplers: [{ magFilter: 9729, minFilter: 9987, wrapS: 33071, wrapT: 33071 }],
    images: [{ uri: atlasRel, mimeType: 'image/webp' }], buffers: [{ byteLength: bin.length }], bufferViews: views,
    accessors: [{ bufferView: 0, componentType: 5126, count: 8, type: 'VEC3', min: mn, max: mx }, { bufferView: 1, componentType: 5126, count: 8, type: 'VEC3' }, { bufferView: 2, componentType: 5126, count: 8, type: 'VEC2' }, { bufferView: 3, componentType: 5123, count: 12, type: 'SCALAR' }] };
  const padb = (b, c) => Buffer.concat([b, Buffer.alloc((4 - b.length % 4) % 4, c)]);
  const J = padb(Buffer.from(JSON.stringify(json)), 0x20), B = padb(bin, 0);
  const h = Buffer.alloc(12); h.writeUInt32LE(0x46546C67, 0); h.writeUInt32LE(2, 4); h.writeUInt32LE(28 + J.length + B.length, 8);
  const ch = (l, t) => { const c = Buffer.alloc(8); c.writeUInt32LE(l, 0); c.writeUInt32LE(t, 4); return c; };
  return Buffer.concat([h, ch(J.length, 0x4E4F534A), J, ch(B.length, 0x004E4942), B]);
}

const out = {};
for (const it of items) {
  const [id, file, node] = it.split(':'); const key = node ? `${id}.${node}` : id;
  const url = 'http://lib.local/' + file;
  const dir = path.join(LIB, 'impostors'); fs.mkdirSync(dir, { recursive: true });
  // atlas d'imposteur : 8 azimuts, élévation 10°, 4×2 cellules de 256 (élevé) puis 128 (faible)
  const imp = await page.evaluate(([u, n]) => window.render(u, 8, 256, 10, 4, { node: n }), [url, node]);
  await sharp(png(imp)).webp({ quality: 85, alphaQuality: 90, effort: 6 }).toFile(path.join(dir, `${key}_imp_1024.webp`));
  await sharp(png(imp)).resize(512, 256).webp({ quality: 85, alphaQuality: 90, effort: 6 }).toFile(path.join(dir, `${key}_imp_512.webp`));
  // plans croisés : vues 0° et 90° à élévation 0, 2×1 cellules de 256
  const cr = await page.evaluate(([u, n]) => window.render(u, 4, 256, 0, 4, { node: n }), [url, node]);
  await sharp(png(cr)).extract({ left: 0, top: 0, width: 512, height: 256 }).webp({ quality: 85, alphaQuality: 90, effort: 6 }).toFile(path.join(dir, `${key}_cross.webp`));
  fs.writeFileSync(path.join(LIB, 'models', id, `${key}_cross.glb`), crossGLB(key, cr, `../../impostors/${key}_cross.webp`));
  out[key] = { views: VIEWS, cols: 4, rows: 2, elevationDeg: 10, radius: +imp.radius.toFixed(3), center: imp.center.map(v => +v.toFixed(3)), size: imp.size.map(v => +v.toFixed(3)) };
  console.log('impostor', key, out[key].size);
}
if (PREVIEW) {
  fs.mkdirSync(PREVIEW, { recursive: true });
  for (const f of fs.readdirSync(path.join(LIB, 'models'), { recursive: true }).filter(f => f.endsWith('.glb'))) {
    const d = await page.evaluate(u => window.render(u, 2, 320, 15, 2, { bg: 0x9db4c8 }), 'http://lib.local/models/' + f);
    fs.writeFileSync(path.join(PREVIEW, path.basename(f, '.glb') + '.png'), png(d));
  }
}
fs.writeFileSync(path.join(LIB, 'impostors.report.json'), JSON.stringify(out, null, 1));
await browser.close();
