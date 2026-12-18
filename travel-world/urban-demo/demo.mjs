// V7.4 · scène de démonstration indépendante de la bibliothèque urbaine (aucun lien avec les trajets du jeu).
// Construire : sh build.sh (dans ce dossier) → demo.js. Ouvrir index.html servi en HTTP depuis travel-world/.
import * as T from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
import { createUrbanLibrary, TEMPLATES, paramsFor } from "../urban/library.mjs";
import { createAtmosphere } from "../atmosphere/index.mjs";

const params = new URLSearchParams(location.search);
const canvas = document.querySelector("canvas");
const renderer = new T.WebGLRenderer({ canvas, antialias: params.get("aa") !== "0", powerPreference: "high-performance" });
renderer.setPixelRatio(Math.min(devicePixelRatio, +(params.get("dpr") || 2)));
renderer.outputColorSpace = T.SRGBColorSpace;
const scene = new T.Scene();
const camera = new T.PerspectiveCamera(50, 1, 0.5, 1200);
const controls = new OrbitControls(camera, canvas);
controls.enableDamping = true;
controls.maxPolarAngle = Math.PI * 0.495;
controls.listenToKeyEvents(window);
controls.keyPanSpeed = 18;

const state = { scene: params.get("scene") || "gabarits", profile: params.get("profile") || "high", mood: params.get("mood") || "day", style: params.get("style") || "stockholm" };
let lib, atmo, world, sets = [], buildings = [], rain, frameStats = {};

// ------------------------------------------------------------------ sol, rue, trottoirs (surfaces V7 et v74 réutilisées)
function ground(w, d) {
  const g = new T.Group();
  const loader = new T.TextureLoader();
  const size = state.profile === "low" ? 256 : 512;
  const textures = [];
  const tex = (url, rep) => {
    const t = loader.load(url);
    t.wrapS = t.wrapT = T.RepeatWrapping; t.repeat.set(...rep); t.anisotropy = 4; t.colorSpace = T.SRGBColorSpace;
    textures.push(t);
    return t;
  };
  const plane = (pw, pd, mat, z, y) => {
    const m = new T.Mesh(new T.PlaneGeometry(pw, pd), mat);
    m.rotation.x = -Math.PI / 2; m.position.set(0, y, z); m.receiveShadow = true;
    g.add(m);
    return m;
  };
  const road = new T.MeshStandardMaterial({ map: tex(`../library/v7/surfaces/asphalt_02/${size}/diff.webp`, [w / 4, 3]), roughness: 0.92, color: "#b4b4b4" });
  const pave = new T.MeshStandardMaterial({ map: tex(`../library/v74/surfaces/PavingStones150/${size}/diff.webp`, [w / 2, 4]), roughness: 0.85, color: "#d8d6d2" });
  const grass = new T.MeshStandardMaterial({ map: tex(`../library/v7/surfaces/Grass004/${size}/diff.webp`, [w / 4, d / 4]), roughness: 0.95 });
  plane(w, 12, road, 0, 0.01);
  plane(w, 8, pave, 10, 0.03);
  plane(w, 8, pave, -10, 0.03);
  plane(w, d, grass, 0, -0.02);
  g.userData.textures = textures;
  g.userData.wet = [road, pave];
  return g;
}

// ------------------------------------------------------------------ mises en scène
const SCENES = {
  // 12 gabarits isolés, deux rangées de 6, façade principale vers la rue (axe X)
  gabarits() {
    const keys = Object.keys(TEMPLATES);
    keys.forEach((k, i) => {
      const row = i < 6 ? 1 : -1, x = ((i % 6) - 2.5) * 52;
      place({ template: k, style: state.style, seed: 3 }, x, row * 26, row > 0 ? Math.PI : 0);
    });
    return { size: [340, 140], view: [[-60, 60, 150], [0, 12, 0]] };
  },
  // variantes hybrides : modèles Sketchfab optimisés (CC BY 4.0) et leur gabarit modulaire de référence
  variantes() {
    [["H3-brick", "H3"], ["R1-prefab", "R1"], ["R3-villa", "R3"], ["I1-sheds", "I1"]].forEach(([v, t], i) => {
      place({ variant: v, style: state.style, seed: 1 }, -90 + i * 60, -30, 0);
      place({ template: t, style: state.style, seed: 1 }, -90 + i * 60, 34, Math.PI);
    });
    return { size: [260, 140], view: [[-120, 25, 30], [-60, 5, -20]] };
  },
  // rue historique : H1, H2, H3 en ordre continu des deux côtés, variante brique (GLB) en tête d'îlot
  historique() {
    const seq = ["H3", "H1", "H2", "H1", "H2", "H1", "H3"];
    for (const [side, ry] of [[1, Math.PI], [-1, 0]]) {
      let x = -70;
      seq.forEach((k, i) => {
        const seed = 11 + i * 7 + (side > 0 ? 0 : 3);
        const cfg = side < 0 && i === 0 ? { variant: "H3-brick", style: state.style, seed } : { template: k, style: state.style, seed, params: { row: true } };
        const p = TEMPLATES[cfg.template || "H3"].shape(paramsOf(cfg)).footprint;
        x += p.w / 2;
        place(cfg, side > 0 ? x : -x, side * (14 + p.d / 2), ry);
        x += p.w / 2 + 0.05;
      });
    }
    return { size: [180, 70], view: [[-62, 3.5, 3], [10, 9, 0]] };
  },
  // quartier résidentiel : barres R1 (dont préfabriquée GLB), écoquartier R2, rangées de maisons R3 en instances
  residentiel() {
    place({ template: "R1", style: state.style, seed: 4 }, -40, -34, 0);
    place({ variant: "R1-prefab", style: state.style, seed: 4 }, 30, -30, 0);
    place({ template: "R2", style: state.style, seed: 2 }, -40, 34, Math.PI);
    place({ template: "R2", style: state.style, seed: 9 }, 5, 34, Math.PI);
    place({ variant: "R3-villa", style: state.style, seed: 1 }, 42, 26, Math.PI);
    const rows = [];
    for (let i = 0; i < 8; i++) rows.push({ x: -70 + i * 13, z: 70, ry: Math.PI }, { x: -70 + i * 13, z: -72, ry: 0 });
    const set = lib.instanced({ template: "R3", style: state.style, seed: 5 }, rows);
    world.add(set.object); sets.push(set);
    return { size: [200, 180], view: [[-80, 35, 95], [0, 6, 0]] };
  },
  // quartier contemporain : tours C1, bureaux C2, front de mer C3
  contemporain() {
    place({ template: "C1", style: state.style, seed: 2 }, -36, -30, 0);
    place({ template: "C1", style: state.style, seed: 8, params: { floors: 14 } }, 10, -32, 0);
    place({ template: "C2", style: state.style, seed: 3 }, -20, 34, Math.PI);
    place({ template: "C3", style: state.style, seed: 4 }, 40, 30, Math.PI);
    place({ template: "C3", style: state.style, seed: 6 }, 70, -26, 0);
    return { size: [200, 140], view: [[-90, 30, 70], [0, 25, 0]] };
  },
  // zone commerciale et industrielle : supermarché, station-service, entrepôts (modulaire et GLB à sheds)
  commercial() {
    place({ template: "M1", style: state.style, seed: 1 }, -50, -36, 0);
    place({ template: "M2", style: state.style, seed: 1 }, 20, -24, 0);
    place({ template: "I1", style: state.style, seed: 2 }, -40, 44, Math.PI);
    place({ variant: "I1-sheds", style: state.style, seed: 1 }, 40, 40, Math.PI);
    return { size: [220, 160], view: [[-100, 40, 80], [0, 4, 0]] };
  },
};
const paramsOf = cfg => paramsFor(cfg.template || "H3", cfg.seed, cfg.params);
function place(cfg, x, z, ry) {
  const b = lib.building(cfg);
  b.object.position.set(x, 0, z);
  b.object.rotation.y = ry;
  b.object.updateMatrixWorld(true);
  world.add(b.object);
  buildings.push(b);
  return b;
}

// ------------------------------------------------------------------ pluie économique (un seul LineSegments)
function makeRain() {
  const n = state.profile === "low" ? 1500 : state.profile === "high" ? 4000 : 8000;
  const pos = new Float32Array(n * 6);
  for (let i = 0; i < n; i++) {
    const x = (Math.random() - 0.5) * 120, y = Math.random() * 60, z = (Math.random() - 0.5) * 120;
    pos.set([x, y, z, x + 0.05, y - 0.9, z], i * 6);
  }
  const g = new T.BufferGeometry();
  g.setAttribute("position", new T.BufferAttribute(pos, 3));
  const m = new T.LineBasicMaterial({ color: "#aab7c4", transparent: true, opacity: 0.35, depthWrite: false });
  const r = new T.LineSegments(g, m);
  r.frustumCulled = false;
  return r;
}

// ------------------------------------------------------------------ cycle de vie
async function setup() {
  teardown();
  lib = await createUrbanLibrary({ renderer, profile: state.profile, baseURL: new URL("../library/v74/", location.href).href });
  atmo = createAtmosphere(scene, renderer, { profile: state.profile, mood: state.mood === "rain" ? "overcast" : "day", baseURL: new URL("../library/v7/sky/", location.href) });
  atmo.load();
  world = new T.Group();
  scene.add(world);
  const s = SCENES[state.scene]();
  const g = ground(s.size[0] + 60, s.size[1] + 60);
  world.add(g);
  world.userData.ground = g;
  applyMood();
  if (!setup.viewed || setup.viewed !== state.scene) {
    camera.position.set(...s.view[0]);
    controls.target.set(...s.view[1]);
    setup.viewed = state.scene;
  }
  await Promise.all(buildings.map(b => b.ready));
  window.__ready = false;
  lib.whenIdle().then(() => (window.__ready = true));
}
function applyMood() {
  const night = state.mood === "night" ? 1 : 0, wet = state.mood === "rain" ? 1 : 0;
  lib.setNight(night);
  lib.setWet(wet);
  for (const m of world.userData.ground?.userData.wet || []) { m.roughness = wet ? 0.3 : 0.9; m.userData.base ??= m.color.clone(); m.color.copy(m.userData.base).multiplyScalar(wet ? 0.7 : 1); }
  if (wet && !rain) { rain = makeRain(); scene.add(rain); }
  if (!wet && rain) { scene.remove(rain); rain.geometry.dispose(); rain.material.dispose(); rain = null; }
  renderer.toneMappingExposure = night ? 1.25 : 1;
}
function light() {
  return { darkness: state.mood === "night" ? 0.92 : 0, cloud: state.mood === "rain" ? 0.85 : 0.1, dusk: 0, fog: state.mood === "rain" ? 0.35 : 0, shelter: 0 };
}
function teardown() {
  for (const s of sets) s.dispose();
  for (const b of buildings) b.dispose();
  sets = []; buildings = [];
  if (world) {
    for (const t of world.userData.ground?.userData.textures || []) t.dispose();
    world.userData.ground?.traverse(o => { if (o.isMesh) { o.geometry.dispose(); o.material.dispose(); } });
    scene.remove(world);
  }
  atmo?.dispose(); atmo = null;
  lib?.dispose(); lib = null;
  if (rain) { scene.remove(rain); rain.geometry.dispose(); rain.material.dispose(); rain = null; }
}

// ------------------------------------------------------------------ interface
const ui = document.getElementById("ui"), hud = document.getElementById("hud");
for (const [key, opts] of Object.entries({
  scene: { gabarits: "12 gabarits", historique: "Rue historique", residentiel: "Quartier résidentiel", contemporain: "Quartier contemporain", commercial: "Commerce et industrie", variantes: "Variantes GLB" },
  profile: { low: "Low", high: "High", ultra: "Ultra" },
  mood: { day: "Jour", night: "Nuit", rain: "Pluie" },
  style: { stockholm: "Stockholm", oslo: "Oslo", base: "Base européenne" },
})) {
  const sel = document.createElement("select");
  sel.setAttribute("aria-label", key);
  for (const [v, t] of Object.entries(opts)) sel.add(new Option(t, v, false, v === state[key]));
  sel.onchange = () => set({ [key]: sel.value });
  ui.append(sel);
}
async function set(change) {
  const prev = { ...state };
  Object.assign(state, change);
  if (change.mood && prev.mood !== state.mood && ((prev.mood === "rain") === (state.mood === "rain"))) return applyMood();
  if (change.style && Object.keys(change).length === 1) {
    // changement d'identité sans reconstruire la géométrie
    for (const b of buildings) b.setIdentity(state.style);
    for (const s of sets) s.setIdentity(state.style);
    return;
  }
  await setup();
}

function resize() {
  const w = innerWidth, h = innerHeight;
  renderer.setSize(w, h, false);
  camera.aspect = w / h;
  camera.updateProjectionMatrix();
}
addEventListener("resize", resize);
resize();

let last = 0;
renderer.setAnimationLoop(t => {
  controls.update();
  if (atmo) atmo.update(camera, controls.target, light(), 600);
  for (const s of sets) s.update(camera);
  if (rain) {
    rain.position.set(camera.position.x, 0, camera.position.z);
    rain.position.y = -((t * 0.03) % 30);
  }
  renderer.info.autoReset = false;
  renderer.info.reset();
  renderer.render(scene, camera);
  frameStats = { triangles: renderer.info.render.triangles, calls: renderer.info.render.calls };
  if (t - last > 400 && lib) {
    last = t;
    const s = lib.stats(), gpu = s.gpu.total + (atmo?.gpuBytes || 0);
    hud.textContent = `${state.profile} · ${frameStats.triangles.toLocaleString("fr")} triangles · ${frameStats.calls} appels · réseau ${(s.bytes / 1048576).toFixed(2)} Mio (${s.files} fichiers) · GPU ≈ ${(gpu / 1048576).toFixed(1)} Mio · ${s.materials} matériaux · ${s.textures} textures${s.pending ? " · chargement…" : ""}`;
  }
});

// Accès pour les captures et tests automatiques
window.demo = {
  state, set, camera, controls, renderer,
  stats: () => ({ ...frameStats, ...lib.stats(), atmosphere: atmo?.gpuBytes || 0, memory: { ...renderer.info.memory }, programs: renderer.info.programs?.length }),
  view(pos, target) { camera.position.set(...pos); controls.target.set(...target); controls.update(); },
  teardown, buildings: () => buildings,
};
await setup();
