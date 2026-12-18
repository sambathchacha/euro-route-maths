import * as T from 'three';
import { createRoad, ribbon, plan } from './index.mjs';
import { reference } from './reference.mjs';

const args = new URLSearchParams(location.search);
const profile = args.get('profile') || 'high';
const renderer = new T.WebGLRenderer({ antialias: true, preserveDrawingBuffer: true });
renderer.setSize(1120, 630, false);
renderer.info.autoReset = false;
document.body.appendChild(renderer.domElement);
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(58, 16 / 9, 0.1, 480);
const { sin, cos, max, abs } = Math;
const axis = (s) => (s < 22 ? 0 : 18 * (cos((s - 22) / 29) - 1));
const grade = (s) => max(0, s - 31) * 0.076 + 1.6 * sin(s / 26);
function sample(s, u) {
  const d = max(0, abs(u) - 5);
  const bank = 1 - T.MathUtils.smoothstep(d, 0, 2);
  const hill = (0.12 + 0.09 * sin(s / 12 + u / 17) + 0.055 * cos(s / 7)) * d + 0.42 * max(0, d - 24);
  const flat = u > 0 ? T.MathUtils.smoothstep(abs(s - 17), 5, 12) : 1;
  return new T.Vector3(axis(s) + u, grade(s) - 0.12 * (1 - bank) + hill * flat, -s);
}
const options = { start: -10, end: 220, extent: 42, accesses: [{ from: 14, to: 20 }], sample };

const baseURL = new URL('../library/v7/', location.href);
const loader = new T.TextureLoader();
let atmosphere;
if (args.has('atmosphere')) {
  const { createAtmosphere } = await import('./atmosphere-local.mjs');
  atmosphere = createAtmosphere(scene, renderer, { profile, baseURL: new URL('sky/', baseURL) });
  await atmosphere.load();
} else {
  const sky = await loader.loadAsync('../library/v7/sky/rural_asphalt_road/bg_512.webp');
  sky.colorSpace = T.SRGBColorSpace;
  sky.mapping = T.EquirectangularReflectionMapping;
  scene.background = sky;
  scene.backgroundRotation.y = 2.3;
  scene.fog = new T.FogExp2(0xc5d5df, 0.009);
  const sun = new T.DirectionalLight(0xffedc4, 2.1);
  sun.position.set(-5, 7, -4);
  scene.add(sun, new T.HemisphereLight(0xfffaff, 0xaaa19b, 1.94));
}
// Le même décor local et les mêmes balises dans tous les cas.
let seed = 67;
const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
const roots = [];
for (const [id, count, minHeight, spread] of [
  ['tree_small_02', 162, 6, 9],
  ['fir_sapling_medium_a', 175, 2, 6],
]) {
  const trees = await loader.loadAsync('../library/v7/impostors/' + id + '_imp_512.webp');
  trees.colorSpace = T.SRGBColorSpace;
  trees.repeat.set(0.25, 0.5);
  trees.offset.set(0, 0.5);
  const forest = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ map: trees, alphaTest: 0.32, side: T.DoubleSide }),
    count,
  );
  for (let i = 0; i < forest.count; i++) {
    let s = rnd() * 159;
    const u = (i % 2 ? 1 : -1) * (7 + rnd() * 31),
      h = minHeight + rnd() * spread;
    if (u > 0 && abs(s - 17) < 6) s += 14;
    const p = sample(s, u);
    roots.push([s, u, h * 0.28]);
    p.y += h * 0.46;
    forest.setMatrixAt(i, new T.Matrix4().makeScale(h * (0.68 + 0.26 * rnd()), h, 1).setPosition(p));
  }
  scene.add(forest);
}
options.shade = (s, u) => {
  let light = 1;
  for (const [t, x, r] of roots) {
    if (abs(s - t) > r) continue;
    const d = ((s - t) ** 2 + (u - x) ** 2) / (r * r);
    if (d < 1) light = Math.min(light, 0.45 + 0.55 * d);
  }
  return light;
};
const original = new T.Mesh(ribbon(options), reference());
scene.add(original);
for (const [color, w, h, y] of [
  [0xfdfbf3, 0.13, 0.98, 0.49],
  [0x22262a, 0.14, 0.21, 0.8],
  [0xf7cf80, 0.055, 0.11, 0.8],
]) {
  const posts = new T.InstancedMesh(
    new T.BoxGeometry(w, h, 0.115 + y * 0.03),
    new T.MeshStandardMaterial({ color }),
    30,
  );
  for (let i = 0; i < 30; i++) {
    const p = sample(6 + 12 * Math.floor(i / 2), i % 2 ? 4.85 : -4.85);
    p.y += y;
    if (w < 0.1) p.z += 0.02;
    if (i === 3) p.y -= 4;
    posts.setMatrixAt(i, new T.Matrix4().setPosition(p));
  }
  scene.add(posts);
}
function draw(view = 'road') {
  const [s, u, h, t, v] =
    view === 'access'
      ? [8, -2, 6.2, 15, 1.5]
      : view === 'bend'
        ? [37, 1.6, 2.25, 63, 0]
        : [0, 1.75, 1.86, 25, 0];
  camera.position.copy(sample(s, u));
  camera.position.y += h;
  camera.lookAt(sample(t, v));
  atmosphere?.update(camera, sample(s + 12, 0));
  renderer.info.reset();
  renderer.render(scene, camera);
  const { calls, triangles } = renderer.info.render;
  return { calls, triangles };
}
window.draw = draw;
draw(); // Préparer le cube du ciel avant les deux mesures en régime établi.
window.before = draw();
const road = createRoad({
  baseURL: new URL('surfaces/', baseURL),
  profile,
  maxBytes: +(args.get('budget') ?? 1572864),
});
window.ready = (async () => {
  if (args.has('cancel')) {
    const pending = road.load();
    road.dispose();
    await pending;
  } else if (!args.has('reference')) await road.load();
  const mesh = road.mount(scene, options, [original]);
  const geometry = mesh?.geometry;
  const buffers = mesh
    ? [geometry.index, ...Object.values(geometry.attributes)].reduce((n, a) => n + a.array.byteLength, 0)
    : 0;
  const stats = draw();
  const resources = performance.getEntriesByType('resource').filter((r) => r.name.startsWith(baseURL.href));
  const bytes = (items) => items.reduce((n, r) => n + r.encodedBodySize, 0);
  return {
    ...stats,
    buffers,
    gpuRoad: mesh
      ? buffers + plan(profile).files.reduce((sum, f) => sum + (4 * (4 * f.size * f.size - 1)) / 3, 0)
      : 0,
    road: !!mesh,
    old: original.visible,
    assets: bytes(resources),
    bytes: bytes(resources.filter((r) => r.name.includes('/surfaces/'))),
    textures: renderer.info.memory.textures,
  };
})();
window.restore = () => {
  road.dispose();
  road.dispose();
  draw();
  return { old: original.visible, textures: renderer.info.memory.textures };
};
