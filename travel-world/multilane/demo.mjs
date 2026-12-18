/* Banc indépendant du moteur : succession de routes 1×1, 2+1, 2×2 (échangeur, aire), 2×3, avec circulation.
 * Apparence neutre (couleurs par sommet) : la chaussée réaliste reste celle du module Codex (voir INTEGRATION.md). */
import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createLayout } from "./layout.mjs";
import { createTraffic, PROFILES } from "./traffic.mjs";
import { createRoadBuilder } from "./geometry.mjs";
import { DEMO, E18 } from "./tracks.mjs";

const args = new URLSearchParams(location.search);
const profile = PROFILES[args.get("profile")] ? args.get("profile") : "high",
  classic = args.has("classic"),
  spec0 = args.get("track") === "e18" ? E18 : DEMO,
  // Repli : toute la route en 1×1, comportement historique du jeu.
  spec = classic ? { length: spec0.length, segments: [{ from: 0, type: "1x1" }], accesses: spec0.accesses } : spec0,
  layout = createLayout(spec, { reverse: args.has("reverse") });
let pace = Math.min(10, Math.max(1, Number(args.get("pace")) || 1)),
  view = args.get("view") || "chase";
const auto = args.get("auto") !== "0",
  horizon = { low: 300, high: 400, ultra: 500 }[profile];

const renderer = new T.WebGLRenderer({ antialias: profile !== "low", preserveDrawingBuffer: true, powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, profile === "ultra" ? 2 : profile === "high" ? 1.5 : 1));
renderer.setSize(innerWidth, innerHeight);
document.body.prepend(renderer.domElement);
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(55, innerWidth / innerHeight, 0.3, horizon + 200);
scene.background = new T.Color(0xa9c3d6);
scene.fog = new T.Fog(0xa9c3d6, horizon * 0.45, horizon + 60);
const hemi = new T.HemisphereLight(0xe8f1ff, 0x5c6b45, 1.6),
  sun = new T.DirectionalLight(0xfff2dc, 2.2);
sun.position.set(-60, 120, 40);
scene.add(hemi, sun);
// Facultatif : ?atmo=day|sunset|overcast branche l'atmosphère V7 (c1af4d9) si ../atmosphere/index.mjs est présent.
let atmosphere = null;
if (args.get("atmo"))
  import("../atmosphere/index.mjs")
    .then(({ createAtmosphere }) => {
      scene.remove(hemi, sun);
      atmosphere = createAtmosphere(scene, renderer, {
        profile,
        mood: args.get("atmo"),
        baseURL: new URL("../library/v7/sky/", location.href),
        maxBytes: 496000,
      });
      render();
      return atmosphere.load();
    })
    .catch((e) => console.warn("Atmosphère V7 absente, éclairage du banc conservé :", e.message));
addEventListener("resize", () => {
  renderer.setSize(innerWidth, innerHeight);
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
});

// Axe et relief du banc (mêmes rôles que X, Y et ground dans le moteur).
const X = (s) => 26 * Math.sin(s / 330) + 9 * Math.sin(s / 140),
  dX = (s) => (26 / 330) * Math.cos(s / 330) + (9 / 140) * Math.cos(s / 140),
  Y = (s) => 5 * Math.sin(s / 280) + 1.5 * Math.sin(s / 95);
const core = new Map();
function coreAt(s) {
  const k = Math.round(s);
  if (!core.has(k)) {
    const [l, r] = layout.extent(Math.min(layout.length, Math.max(0, k)));
    core.set(k, Math.max(l, r));
  }
  return core.get(k);
}
function sample(s, u) {
  const c = coreAt(s),
    d = Math.max(0, Math.abs(u) - c);
  return { x: X(s) + u, y: Y(s) + d * 0.035 + 0.6 * Math.sin(u / 23 + s / 51) * Math.min(1, d / 20), z: -s };
}

const builder = createRoadBuilder({ layout, sample, terrain: 90, profile });
const sectors = new Map();
function geometryBytes() {
  let n = 0;
  for (const g of sectors.values()) g.traverse((o) => o.geometry && Object.values(o.geometry.attributes).forEach((a) => (n += a.array.byteLength)) && (n += o.geometry.index?.array.byteLength || 0));
  return n;
}
function refreshSectors(s) {
  const a = Math.max(0, Math.floor((s - 100) / 100) * 100),
    b = Math.min(layout.length, s + horizon);
  for (const [k, g] of sectors)
    if (k < a - 100 || k > b) {
      scene.remove(g);
      g.traverse((o) => o.geometry?.dispose());
      sectors.delete(k);
    }
  // Un secteur au plus par image (comme le moteur), sauf au premier affichage.
  let built = 0;
  for (let k = a; k < b; k += 100)
    if (!sectors.has(k) && (built++ === 0 || !started)) {
      const g = builder.sector(k, Math.min(layout.length, k + 100));
      sectors.set(k, g);
      scene.add(g);
    }
}

// Véhicules : joueur (citadine GLB) et trafic instancié par pièce de modèle.
const loader = new GLTFLoader(),
  base = new URL("../public/models/", import.meta.url);
const box = (w, h, d, c) => new T.Mesh(new T.BoxGeometry(w, h, d).translate(0, h / 2, 0), new T.MeshLambertMaterial({ color: c }));
const player = new T.Group();
player.add(box(1.8, 1.4, 4.1, 0xf2b32a));
scene.add(player);
const TRAFFIC = ["citadine", "monospace", "berline", "camionnette", "fourgon", "pickup"];
const cap = PROFILES[profile].cap;
const fleet = TRAFFIC.map((_, i) => ({ parts: [box(1.8, 1.5, [4.1, 4.6, 4.8, 5.2, 5.6, 5.4][i], [0xd3dadf, 0x235699, 0xb52238, 0xe5e6db, 0x2a5453, 0x6a6f74][i])].map(toPart) }));
function toPart(mesh, local = new T.Matrix4()) {
  const im = new T.InstancedMesh(mesh.geometry, mesh.material, cap);
  im.count = 0;
  im.frustumCulled = false;
  im.instanceMatrix.setUsage(T.DynamicDrawUsage);
  scene.add(im);
  return { im, local };
}
const ready = Promise.all([
  loader.loadAsync(new URL("citadine.glb", base).href).then((g) => (player.clear(), player.add(g.scene))).catch(() => null),
  ...TRAFFIC.map((id, i) =>
    loader
      .loadAsync(new URL("trafic/" + id + ".glb", base).href)
      .then((g) => {
        const parts = [];
        g.scene.updateMatrixWorld(true);
        g.scene.traverse((o) => o.isMesh && parts.push(toPart(o, o.matrixWorld.clone())));
        for (const p of fleet[i].parts) scene.remove(p.im);
        fleet[i].parts = parts;
      })
      .catch(() => null),
  ),
]);

const traffic = createTraffic({ layout, seed: 11, profile });
const M = new T.Matrix4(),
  R = new T.Matrix4(),
  Q = new T.Quaternion(),
  V = new T.Vector3(),
  ONE = new T.Vector3(1, 1, 1),
  UP = new T.Vector3(0, 1, 0);
function heading(s, ts, tu) {
  const dx = dX(s) * ts + tu,
    dz = -ts;
  return Math.atan2(-dx, -dz);
}
let simMs = 0,
  simFrames = 0;
function placeTraffic(s, dt) {
  const t0 = performance.now();
  traffic.update(s, dt);
  simMs += performance.now() - t0;
  simFrames++;
  for (const f of fleet) for (const p of f.parts) p.im.count = 0;
  const n = new Array(6).fill(0);
  for (const a of traffic.vehicles) {
    const g = sample(a.s, a.u);
    V.set(g.x, (a.state === "ramp" ? g.y : Y(a.s)) + a.rise + 0.02, g.z);
    Q.setFromAxisAngle(UP, heading(a.s, a.ts ?? a.dir, a.tu ?? 0));
    M.compose(V, Q, ONE);
    const i = n[a.model]++;
    for (const p of fleet[a.model].parts) {
      p.im.setMatrixAt(i, R.multiplyMatrices(M, p.local));
      p.im.count = i + 1;
      p.im.instanceMatrix.needsUpdate = true;
    }
  }
}

let s = Math.min(layout.length - 20, Math.max(5, Number(args.get("s")) || 5)),
  started = false;
const speed = 24; // m/s, allure de conduite du banc (×1).
const look = new T.Vector3();
function placeCamera() {
  const u = layout.playerU(s),
    g = { x: X(s) + u, y: Y(s), z: -s };
  player.position.set(g.x, g.y, g.z);
  player.rotation.y = heading(s, 1, (layout.playerU(s + 1) - u) / 1);
  const back = (k) => ({ x: X(s - k) + layout.playerU(Math.max(0, s - k)), y: Y(s - k), z: -(s - k) });
  if (view === "top") {
    camera.position.set(X(s + 40) - 70, Y(s) + 95, -(s - 10));
    look.set(X(s + 60), Y(s + 60), -(s + 60));
  } else if (view === "side") {
    camera.position.set(X(s + 25) + 34, Y(s) + 9, -(s + 10));
    look.set(X(s + 30), Y(s + 30), -(s + 30));
  } else if (view === "hero") {
    camera.position.set(X(s + 70) - 24, Y(s + 70) + 22, -(s + 70));
    look.set(X(s + 20), Y(s + 20), -(s + 20));
  } else {
    const b = back(10);
    camera.position.set(b.x, b.y + 4.2, b.z);
    look.set(X(s + 22) + layout.playerU(Math.min(layout.length, s + 22)) * 0.6, Y(s + 22) + 1.2, -(s + 22));
  }
  camera.lookAt(look);
}

const hud = document.getElementById("hud");
if (args.get("hud") === "0") hud.remove();
let fps = 0,
  lastT = performance.now(),
  frameTimes = [];
function render() {
  atmosphere?.update(camera, look);
  renderer.render(scene, camera);
  const sec = layout.section(s);
  if (hud.isConnected)
    hud.innerHTML =
      `<b>${classic ? "Repli 1×1" : sec.name}</b>  ${sec.k > 0 && sec.k < 1 ? "transition " + sec.from + " → " + sec.to : ""}\n` +
      `voies ${sec.nF.toFixed(1)} + ${sec.nB.toFixed(1)}   s ${s.toFixed(0)} m   ×${pace}   ${profile}\n` +
      `véhicules ${traffic.vehicles.length}   appels ${renderer.info.render.calls}   triangles ${renderer.info.render.triangles}   ${fps.toFixed(0)} i/s`;
}
function frame(dt) {
  s = Math.min(layout.length - 2, s + speed * pace * dt);
  refreshSectors(s);
  placeTraffic(s, dt * pace);
  placeCamera();
  render();
}
function loop(t) {
  const dt = Math.min(0.1, (t - lastT) / 1000);
  frameTimes.push(t - lastT);
  if (frameTimes.length > 120) frameTimes.shift();
  fps = 1000 / (frameTimes.reduce((a, b) => a + b, 0) / frameTimes.length);
  lastT = t;
  frame(dt);
  if (s < layout.length - 3) requestAnimationFrame(loop);
}
refreshSectors(s);
placeCamera();
started = true;
ready.then(() => {
  placeTraffic(s, 1 / 60);
  render();
  if (auto) requestAnimationFrame((t) => ((lastT = t), loop(t)));
});

// Interface des tests (auto=0) : avance déterministe, captures, compteurs.
window.ML = {
  ready,
  layout,
  traffic,
  get s() {
    return s;
  },
  seek(x) {
    s = x;
    for (let i = 0; i < 12; i++) refreshSectors(s);
    traffic.update(s, 10); // grand saut : réinitialisation autour du joueur
    placeTraffic(s, 1 / 60);
    placeCamera();
    render();
  },
  advance(seconds, fpsSim = 30) {
    const dt = 1 / fpsSim;
    for (let i = 0; i < seconds * fpsSim; i++) frame(dt);
  },
  setView(v) {
    view = v;
    placeCamera();
    render();
  },
  setPace(p) {
    pace = p;
  },
  stats() {
    renderer.render(scene, camera);
    const sec = layout.section(s);
    return {
      s,
      type: sec.type,
      lanes: [sec.nF, sec.nB],
      calls: renderer.info.render.calls,
      triangles: renderer.info.render.triangles,
      geometries: renderer.info.memory.geometries,
      textures: renderer.info.memory.textures,
      sectors: sectors.size,
      roadBytes: geometryBytes(),
      vehicles: traffic.vehicles.length,
      traffic: { ...traffic.stats },
      simMsPerFrame: simFrames ? simMs / simFrames : 0,
      fleetParts: fleet.map((f) => f.parts.length),
    };
  },
};
