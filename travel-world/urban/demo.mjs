import * as T from "three";
import { createLayout } from "../multilane/layout.mjs";
import { createRoadBuilder, defaultMaterials } from "../multilane/geometry.mjs";
import { createRoad } from "../road-realism/index.mjs";
import { createAtmosphere } from "../atmosphere/index.mjs";
import { createUrban } from "./index.mjs";
import { profiles, random } from "./plan.mjs";

const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const profile = Object.hasOwn(profiles, query.get("profile"))
  ? query.get("profile")
  : "high";
const cfg = profiles[profile],
  renderer = new T.WebGLRenderer({
    canvas: document.querySelector("canvas"),
    antialias: true,
  });
renderer.info.autoReset = false;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(62, 1, 0.12, 800);
const base = new URL("../library/v7/", import.meta.url);
const sky = createAtmosphere(scene, renderer, {
  profile,
  baseURL: new URL("sky/", base),
});
const road = createRoad({ profile, baseURL: new URL("surfaces/", base) });
const [skyMode, pbr] = await Promise.all([sky.load(), road.load()]);
// A synthetic urban connector. The production E18 is deliberately untouched.
const layout = createLayout({
  length: 1500,
  taper: 44,
  segments: [
    { from: 0, type: "1x1" },
    { from: 252, type: "2x2" },
    { from: 1248, type: "1x1" },
  ],
  aux: [
    { dir: -1, from: 330, to: 406, kind: "exit", taper: 36 },
    { dir: 1, from: 1094, to: 1170, kind: "exit", taper: 36 },
  ],
  ramps: [
    {
      dir: -1,
      kind: "exit",
      gore: 330,
      length: 25,
      offset: 14,
      rise: 6,
      cross: 0,
    },
    {
      dir: 1,
      kind: "exit",
      gore: 1170,
      length: 25,
      offset: 14,
      rise: 6,
      cross: 1,
    },
  ],
  crossings: [300, 1200].map((s) => ({ s, width: 9, rise: 6, extent: 62 })),
  signs: [
    { s: 162, dir: -1, text: "Gamla stan", sub: "E4", kind: "exit" },
    { s: 1338, dir: 1, text: "Sentrum", sub: "E18", kind: "exit" },
    { s: 265, dir: 1, text: "Oslo", sub: "E18", kind: "exit" },
    { s: 1235, dir: -1, text: "Stockholm", sub: "E18", kind: "exit" },
  ],
});
const section = layout.section;
layout.section = (s) => {
  const a = section(s);
  const blend = T.MathUtils.smoothstep(Math.min(s, 1500 - s), 195, 230);
  a.verge = T.MathUtils.lerp(0.18, a.verge, blend);
  a.speed = T.MathUtils.lerp(40, a.speed, blend);
  return a;
};
layout.extent = (s) =>
  [-1, 1].map((d) => layout.side(layout.section(s), d).outer);
const sample = (s, u = 0) => new T.Vector3(u + 5 * Math.sin(s / 84), 0, -s);
const urban = createUrban({
  parent: scene,
  layout,
  sample,
  profile,
  plazas: true,
});
const materials = defaultMaterials();
if (pbr) {
  materials.surface.dispose();
  materials.surface = road.multi;
}
const builder = createRoadBuilder({
  layout,
  sample,
  materials,
  profile,
  avoid: (s) => urban.plan.street(s - 4, s + 4),
});
if (profile === "low" && builder.signMaterial) {
  const map = builder.signMaterial.map,
    small = document.createElement("canvas");
  small.width = small.height = 512;
  // Cells are filled lazily. Upload a reduced copy after each sector load.
  map.userData.small = small;
}
// Silhouettes beyond the interchange make the rural transition legible.
const forestShape = new T.ConeGeometry(1, 1, 6),
  forestMat = new T.MeshLambertMaterial();
const roadSectors = new Map(),
  plain = new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide });
function mount(start) {
  const group = builder.sector(
    Math.max(-12, start),
    Math.min(1512, start + 100),
  );
  const mesh = group.getObjectByName("surface"),
    geometry = mesh.geometry;
  if (pbr) {
    const { uv, roadInfo } = geometry.attributes,
      mask = new Float32Array(uv.count * 4);
    for (let i = 0; i < uv.count; i++) {
      const u = uv.getX(i),
        sec = layout.section(uv.getY(i)),
        side = layout.side(sec, u < 0 ? -1 : 1);
      mask.set(
        [(side.regular - Math.abs(u)) / sec.lane, sec.lane, 1, -100],
        4 * i,
      );
    }
    geometry.deleteAttribute("color");
    geometry.setAttribute("roadMask", new T.BufferAttribute(mask, 4));
  }
  mesh.receiveShadow = true;
  const verts = [],
    colors = [];
  function ground(s, d, l, r, h, color, l2 = l, r2 = r) {
    const points = [
      sample(s, d * l),
      sample(s, d * r),
      sample(s + 1, d * l2),
      sample(s + 1, d * r2),
    ];
    const c = new T.Color(color);
    for (const i of [0, 1, 2, 2, 1, 3]) {
      const p = points[i];
      verts.push(p.x, h, p.z);
      colors.push(c.r, c.g, c.b);
    }
  }
  for (let s = start; s < start + 100; s++) {
    const { zone, quay, bridge, city } = urban.plan.at(s + 0.5);
    for (const d of [-1, 1]) {
      const e = urban.plan.edge(s, d),
        e2 = urban.plan.edge(s + 1, d);
      const water = quay && city.water === d && s >= 0 && s < 1500;
      const width = bridge ? 3 : water ? 6 : 420;
      const tint = zone && zone.id !== "Z1" ? 0x999b90 : 0x789354;
      const outside = s < -12 || s >= 1512;
      ground(
        s,
        d,
        outside ? 0 : e,
        width === 420 ? 420 : e + width,
        -0.01,
        tint,
        outside ? 0 : e2,
        width === 420 ? 420 : e2 + width,
      );
      if (water || bridge)
        ground(s, d, e + width, 420, -0.9, 0x337892, e2 + width);
    }
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
  g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
  g.computeVertexNormals();
  const lawn = new T.Mesh(g, plain);
  lawn.receiveShadow = true;
  group.add(lawn);
  if (start >= 300 && start < 1200) {
    const trees = new T.InstancedMesh(forestShape, forestMat, 96);
    for (let i = 0; i < 96; i++) {
      const t = start + random(i + start) * 100,
        d = i % 2 ? 1 : -1;
      const h = 7 + random(i * 37 + start) * 9;
      const u = d * (42 + random(i * 13 + start) * 90);
      const pos = sample(t, u);
      pos.y = h * 0.5;
      const nearBridge = Math.min(Math.abs(t - 300), Math.abs(t - 1200)) < 10;
      trees.setMatrixAt(
        i,
        new T.Matrix4()
          .makeScale(3, h, 3)
          .setPosition(nearBridge ? sample(t, d * 84).setY(h * 0.5) : pos),
      );
      trees.setColorAt(i, new T.Color(i % 3 ? 0x365746 : 0x50724c));
    }
    group.add(trees);
  }
  scene.add(group);
  roadSectors.set(start, group);
}
function drop(a, g) {
  g.removeFromParent();
  g.traverse((o) => (o.isInstancedMesh ? o.dispose() : o.geometry?.dispose()));
  roadSectors.delete(a);
}
const rainGeo = new T.BufferGeometry(),
  rainPos = [];
for (let i = 0; i < 650; i++) {
  const x = random(i + 19) * 40 - 20,
    y = random(i + 77) * 28,
    z = -random(i + 87) * 38;
  rainPos.push(x, y, z, x + 0.04, y - 0.6, z);
}
rainGeo.setAttribute("position", new T.Float32BufferAttribute(rainPos, 3));
const rain = new T.LineSegments(
  rainGeo,
  new T.LineBasicMaterial({
    transparent: true,
    opacity: 0.32,
    color: 0xbad7ed,
  }),
);
scene.add(rain);
let dir = query.get("reverse") ? -1 : 1,
  s = Number(query.get("s") ?? (dir > 0 ? 0 : 1500)),
  playing = false,
  last = 0;
$("profile").value = profile;
$("weather").value = query.get("weather") || "day";
function resize() {
  const w = innerWidth,
    h = innerHeight;
  renderer.setPixelRatio(
    Math.min(devicePixelRatio, Math.sqrt(cfg.pixels / (w * h))),
  );
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
function render() {
  const weather = $("weather").value;
  const light = {
    darkness: weather === "night" ? 0.91 : 0,
    dusk: weather === "dusk" ? 1 : 0,
    cloud: weather === "rain" ? 1 : 0,
    fog: 0,
    rain: weather === "rain" ? 1 : 0,
    shelter: 0,
  };
  const lo = s - (dir === 1 ? 32 : cfg.range),
    hi = s + (dir === 1 ? cfg.range : 32);
  for (const [a, g] of roadSectors) if (a + 100 <= lo || a >= hi) drop(a, g);
  let changed = false;
  for (
    let a = Math.max(-100, Math.floor(lo / 100) * 100);
    a < Math.min(1600, hi);
    a += 100
  )
    if (!roadSectors.has(a)) {
      mount(a);
      changed = true;
    }
  if (changed && profile === "low" && builder.signMaterial) {
    const map = builder.signMaterial.map,
      small = map.userData.small;
    map.userData.original ??= map.image;
    small.getContext("2d").drawImage(map.userData.original, 0, 0, 512, 512);
    map.image = small;
    map.needsUpdate = true;
  }
  urban.update(s, { direction: dir, ...light });
  const lane = (t) => layout.laneU(layout.section(t), dir, 0);
  camera.position.copy(sample(s - dir * 5, lane(s))).y = 3.45;
  const target = sample(s + dir * 25, lane(s + dir * 15));
  target.y = 2.3;
  camera.lookAt(target);
  sky.update(camera, target, light, cfg.range);
  if (pbr) {
    road.material.userData.rain.value = light.rain;
    road.material.userData.beam.value = light.darkness;
  }
  rain.visible = !!light.rain;
  rain.rotation.y = dir === 1 ? 0 : Math.PI;
  rain.position.copy(camera.position);
  rain.position.y = -4 - ((performance.now() * 0.012) % 9);
  renderer.info.reset();
  renderer.render(scene, camera);
  const { zone } = urban.plan.at(s);
  $("status").textContent =
    (dir === 1 ? "Stockholm → Oslo" : "Oslo → Stockholm") +
    "   ·   " +
    (zone?.id ?? "E18");
  $("distance").value = s;
  $("pos").textContent = Math.round(s) + " / 1500";
  const { calls, triangles } = renderer.info.render;
  return {
    profile,
    skyMode,
    pbr,
    s,
    dir,
    zone: zone?.id,
    calls,
    triangles,
    ...renderer.info.memory,
    sectors: urban.count,
  };
}
let raf;
function pause() {
  cancelAnimationFrame(raf);
  playing = false;
  $("play").textContent = "Parcourir";
}
function tick(t) {
  if (!playing) return;
  s = T.MathUtils.clamp(
    s + (dir * 12 * Number($("speed").value) * (t - last)) / 1000,
    0,
    1500,
  );
  last = t;
  render();
  if (s === 0 || s === 1500) pause();
  else raf = requestAnimationFrame(tick);
}
$("play").onclick = () => {
  if (playing) return pause();
  if (s === (dir === 1 ? 1500 : 0)) dir *= -1;
  playing = true;
  $("play").textContent = "Pause";
  last = performance.now();
  raf = requestAnimationFrame(tick);
};
$("distance").oninput = (e) => {
  pause();
  s = Number(e.target.value);
  render();
};
$("reverse").onclick = () => {
  dir *= -1;
  render();
};
$("weather").onchange = render;
$("profile").onchange = (e) =>
  (location.search = new URLSearchParams({
    profile: e.target.value,
    s,
    reverse: dir < 0 ? "1" : "",
    weather: $("weather").value,
  }));
window.onresize = () => {
  resize();
  render();
};
function dispose() {
  pause();
  window.onresize = null;
  urban.dispose();
  for (const [a, g] of roadSectors) drop(a, g);
  rain.removeFromParent();
  rainGeo.dispose();
  rain.material.dispose();
  plain.dispose();
  forestShape.dispose();
  forestMat.dispose();
  builder.dispose();
  materials.marking.dispose();
  materials.equipment.dispose();
  if (!pbr) materials.surface.dispose();
  sky.dispose();
  road.dispose();
  const memory = { ...renderer.info.memory };
  renderer.dispose();
  return memory;
}
resize();
render();
window.pilot = {
  seek(t, d = 1, w = "day") {
    pause();
    s = t;
    dir = d;
    $("weather").value = w;
    return render();
  },
  dispose,
};
