import { fleet } from "./fleet.js";
import * as T from "three";
import { HDRLoader } from "three/addons/loaders/HDRLoader.js";
import { spruce, scrub } from "./spruce.js";
import { coupe } from "./gt.js";
import { pass } from "./pass.js";
import { landscape } from "./alps.js";
import { contact } from "./mesh.js";
import {
  simulation,
  frame,
  section,
  profiles,
  length,
  mix,
  clamp,
} from "./route.mjs";
const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const profile = Object.hasOwn(profiles, query.get("q"))
  ? query.get("q")
  : matchMedia("(pointer:coarse)").matches
    ? "low"
    : "high";
const opt = profiles[profile],
  sim = simulation(),
  car = sim.car;
const scene = new T.Scene(),
  camera = new T.PerspectiveCamera(54, 1, 0.09, 7100);
const clockStart = performance.now();
async function load() {
  const base = "../travel-world/library/v7/",
    tex = new T.TextureLoader();
  const url = (key) => window.nextTextures?.[key] ?? base + key;
  async function texture(path, color = true) {
    let t = await tex.loadAsync(url(path + ".webp"));
    if (color) t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = opt.shadow ? 8 : 2;
    return t;
  }
  const asphalt = "surfaces/asphalt_02/" + opt.texture + "/",
    sky = "sky/grasslands_sunset/";
  const files = {
    road: texture(asphalt + "diff"),
    normal: texture(asphalt + "nor", false),
    orm: texture(asphalt + "orm", false),
    grass: texture("surfaces/Grass004/" + opt.texture + "/diff"),
    rock: texture("surfaces/mossy_rock/" + opt.texture + "/diff"),
    sky: texture(sky + "bg_" + (opt.shadow ? 2048 : 1024)),
    env: new HDRLoader().loadAsync(
      url(sky + "env_" + (opt.shadow ? 512 : 256) + ".hdr"),
    ),
    trees: [spruce(0), spruce(1)],
    scrub: scrub(),
    concrete: texture("../v74/surfaces/Concrete034/512/diff"),
    wood: texture("../v74/surfaces/WoodSiding001/512/diff"),
    plaster: texture("../v74/surfaces/Plaster001/512/diff"),
  };
  return Object.fromEntries(
    await Promise.all(
      Object.entries(files).map(async ([k, p]) => [k, await p]),
    ),
  );
}
async function start() {
  const renderer = new T.WebGLRenderer({
    canvas: $("view"),
    antialias: opt.aa,
    powerPreference: "high-performance",
  });
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = !!opt.shadow;
  renderer.shadowMap.type = T.PCFSoftShadowMap;
  const assets = await load();
  assets.env.mapping = T.EquirectangularReflectionMapping;
  scene.environment = assets.env;
  scene.environmentIntensity = 0.65;
  scene.fog = new T.Fog(0xafabc0, 42, opt.shadow ? 690 : 490);
  scene.add(new T.HemisphereLight(0xbacbff, 0x897895, 0.68));
  const sun = new T.DirectionalLight(0xffce8c, 3.43);
  scene.add(sun, sun.target);
  sun.castShadow = !!opt.shadow;
  sun.shadow.mapSize.set(opt.shadow, opt.shadow);
  Object.assign(sun.shadow.camera, {
    left: -52,
    right: 52,
    bottom: -45,
    top: 45,
    near: 1,
    far: 240,
  });
  sun.shadow.camera.updateProjectionMatrix();
  sun.shadow.normalBias = 0.026;
  sun.shadow.bias = -0.00013;
  scene.environmentRotation.y = 0.86;
  const shade = contact(),
    hero = coupe(scene, shade, !opt.shadow),
    land = landscape(scene, opt, assets),
    road = pass(scene, opt, assets),
    traffic = fleet(scene, sim, shade);
  let paused = query.has("pause"),
    view = 0,
    keys = new Set(),
    last = 0,
    loadTime = 0;
  sim.reset(Number(query.get("s")) || 0);
  function resize() {
    camera.aspect = innerWidth / innerHeight;
    renderer.setPixelRatio(
      Math.min(
        devicePixelRatio,
        opt.pixels,
        Math.sqrt(
          (opt.shadow ? (opt.shadow === 4096 ? 5500000 : 2500000) : 1050000) /
            (innerWidth * innerHeight),
        ),
      ),
    );
    renderer.setSize(innerWidth, innerHeight, false);
  }
  resize();
  function draw() {
    const { s, v, x, side } = car,
      f = frame(s),
      far = frame(s + 27),
      speed = clamp(v / 72);
    hero.root.position.set(...f.point(x, 0.012));
    hero.root.rotation.set(f.pitch, f.yaw - side * 0.019, -side * 0.006, "YXZ");
    hero.root.visible = view !== 2;
    hero.update(car);
    let y = view === 1 ? 4.08 : view === 2 ? 1.19 : 2.33;
    const back = view === 1 ? 9.24 : view === 2 ? -0.72 : 6.62;
    const portrait = Math.max(0, 1 - camera.aspect);
    camera.fov = (view === 2 ? 68 : 50) + speed * 7 + portrait * 32;
    camera.updateProjectionMatrix();
    const eye = frame(s - back - portrait * 3 - speed * 0.27);
    camera.position.set(
      ...eye.point(x - side * 0.123, y + Math.sin(s * 0.81) * speed * 0.011),
    );
    const target = far.point(
      mix(x, 4.75, 0.25) + side * 0.32,
      view === 1 ? -2.41 : view === 2 ? 0.94 : 0.19,
    );
    camera.lookAt(...target);
    camera.rotateZ(side * 0.0029 + (far.yaw - f.yaw) * speed * 0.173);
    sun.target.position.set(...far.point(0));
    sun.position.copy(sun.target.position).add(new T.Vector3(76, 43, -52));
    land(camera);
    road(s);
    traffic();
    renderer.render(scene, camera);
    $("vignette").style.opacity = 0.56 + 0.44 * speed;
    const km = Math.round(v * 3.6),
      gear = 1 + Math.floor(km / 45);
    $("speed").textContent = km;
    $("gear").textContent = gear;
    $("rpm").style.strokeDashoffset =
      100 - clamp(0.26 + (0.56 * (km % 45)) / 45 + 0.12 * speed) * 100;
    $("place").textContent = section(s)[1];
    $("left").textContent =
      ((length - s) / 1000).toFixed(2).replace(".", ",") + " km";
    $("line").style.width = (s / length) * 100 + "%";
  }
  function status() {
    const done = car.s >= length;
    $("banner").hidden = !paused && !done;
    $("state").textContent = done ? "Arrivée à Milan" : "Pause";
    $("go").textContent = done ? "Repartir" : "Reprendre";
    $("pause").setAttribute("aria-label", paused ? "Reprendre" : "Pause");
    $("pause").classList.toggle("paused", paused);
  }
  function toggle() {
    document.body.classList.remove("clean");
    if (car.s >= length) {
      sim.reset();
      paused = false;
    } else paused = !paused;
    status();
    last = performance.now();
  }
  function switchView() {
    view = (view + 1) % 3;
    draw();
  }
  function hide() {
    if (car.s < length) document.body.classList.toggle("clean");
  }
  $("view").onclick = () => document.body.classList.remove("clean");
  function reset() {
    sim.reset();
    paused = false;
    status();
  }
  $("quality").value = profile;
  $("quality").onchange = (e) => {
    query.set("q", e.target.value);
    query.set("s", Math.floor(car.s));
    query.delete("pause");
    location.search = query;
  };
  $("go").onclick = $("pause").onclick = toggle;
  $("cam").onclick = switchView;
  $("hide").onclick = hide;
  const shortcuts = {
    KeyC: switchView,
    KeyH: hide,
    KeyR: reset,
    Space: toggle,
    KeyP: toggle,
  };
  addEventListener("keydown", (e) => {
    if (e.target.tagName === "SELECT") return;
    if (e.code === "Space" || e.code.startsWith("Arrow")) e.preventDefault();
    if (!e.repeat) shortcuts[e.code]?.();
    keys.add(e.code);
  });
  addEventListener("keyup", (e) => keys.delete(e.code));
  addEventListener("blur", () => {
    keys.clear();
    if (!paused && car.s < length) toggle();
  });
  for (let el of document.querySelectorAll("[data-key]")) {
    el.onpointerdown = (e) => {
      el.setPointerCapture(e.pointerId);
      keys.add(el.dataset.key);
    };
    el.onlostpointercapture = () => keys.delete(el.dataset.key);
  }
  addEventListener("resize", () => {
    resize();
    draw();
  });
  let sampleStart = 0,
    frames = 0;
  function animate(now) {
    if (query.has("stats") && !paused) {
      frames++;
      if (now - sampleStart > 1000) {
        const info = renderer.info.render;
        $("stats").textContent =
          Math.round((1000 * frames) / (now - sampleStart)) +
          " i/s · " +
          info.calls +
          " appels · " +
          Math.round(info.triangles / 1000) +
          " k triangles";
        frames = 0;
        sampleStart = now;
      }
    }
    const dt = Math.max(0, Math.min(0.15, (now - last) / 1000));
    last = now;
    if (!paused && car.s < length) {
      const on = (...names) => +names.some((n) => keys.has(n));
      sim.step(
        dt,
        on("ArrowRight", "KeyD") - on("ArrowLeft", "KeyA", "KeyQ"),
        on("ArrowUp", "KeyW", "KeyZ") - on("ArrowDown", "KeyS"),
      );
      draw();
      if (car.s >= length) {
        document.body.classList.remove("clean");
        status();
      }
    }
    requestAnimationFrame(animate);
  }
  draw();
  status();
  $("loading").hidden = true;
  const gl = renderer.getContext(),
    pixel = new Uint8Array(4);
  function sync() {
    gl.readPixels(0, 0, 1, 1, gl.RGBA, gl.UNSIGNED_BYTE, pixel);
  }
  sync();
  loadTime = performance.now() - clockStart;
  window.nextDrive = {
    car,
    profile,
    seek(s) {
      sim.reset(s);
      paused = true;
      status();
      draw();
    },
    benchmark(n = 24) {
      const times = [];
      let calls = 0,
        tris = 0;
      for (let i = -3; i < n; i++) {
        let t = performance.now();
        sim.step(1 / 30);
        draw();
        sync();
        if (i >= 0) {
          times.push(performance.now() - t);
          calls += renderer.info.render.calls;
          tris += renderer.info.render.triangles;
        }
      }
      times.sort((a, b) => a - b);
      return {
        profile,
        loadTime: Math.round(loadTime),
        calls: Math.round(calls / n),
        triangles: Math.round(tris / n),
        median: times[Math.floor(n * 0.5)],
        p95: times[Math.floor(n * 0.95)],
        textures: renderer.info.memory.textures,
        bytes: performance
          .getEntriesByType("resource")
          .reduce((n, e) => n + e.encodedBodySize, 0),
        pixels: [gl.drawingBufferWidth, gl.drawingBufferHeight],
      };
    },
  };
  last = performance.now();
  requestAnimationFrame(animate);
}
start().catch((e) => {
  console.error(e);
  $("loading").textContent = "Chargement impossible • " + e.message;
});
