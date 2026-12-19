import { aircraft } from './aircraft.mjs';
import { createTerrain, ROW_SETTINGS } from './terrain.mjs';
import { createAirport } from './airport.mjs';
import { createAtmosphere, weatherOf } from './atmosphere.mjs';
import { createFlightCamera, VIEWS } from './camera.mjs';
import { track as makeTrack, RUNWAY, ROLL } from './track.mjs';
import { arc as makeArc, clock as makeClock, hash, smooth } from './geo.mjs';
import { profileOf } from './profiles.mjs';
import * as tx from './textures.mjs';
export { VIEWS };
const clamp = (x) => Math.min(1, Math.max(0, x));
function motion(l) {
  const depart = l.phase === 'takeoff',
    arrive = l.phase === 'landing' || l.phase === 'arrival',
    p = l.phase === 'arrival' ? 1 : l.elapsed / 4;
  const a = depart ? p : arrive ? 1 - p : 1;
  return {
    alt: clamp((a - 0.42) / 0.58) ** 2,
    gear: clamp((0.84 - a) * 5),
    pitch: Math.sin(clamp((a - 0.37) / 0.63) * Math.PI) * 0.17,
    travel: depart ? p * p * 200 : arrive ? 200 + 200 * (1 - a * a) : 200 + l.t * 2300,
  };
}
function flat(canvas, i) {
  const c = canvas.getContext('2d');
  canvas.dataset.mode = '2d';
  return {
    dispose() {
      canvas.width = 0;
    },
    draw(l, waiting) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        { alt, travel, pitch, gear } = motion(l);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      c.resetTransform();
      const g = c.createLinearGradient(0, 0, 0, h);
      ['#236bb7', '#65c5ef', '#ffdfae', '#6387af'].forEach((col, i) => g.addColorStop(i / 3, col));
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let k = 0; k < 70; k++) {
        const x = ((k * 373 + travel * ((k % 5) + 1) * 0.25) % (w + 300)) - 150,
          y = h * (0.25 + ((k * 71) % 100) * 0.008);
        c.fillStyle = '#fffbec96';
        c.beginPath();
        c.ellipse(x, y, 50 + (k % 6) * 20, 15 + (k % 7) * 4, 0, 0, 7);
        c.fill();
      }
      if (alt < 0.6) {
        c.save();
        c.translate(w / 2, h * (0.45 + alt));
        c.fillStyle = '#628555';
        c.fillRect(-w, 0, w * 2, h);
        c.fillStyle = '#53627b';
        c.fill(new Path2D('M-25 0H25L850 1000H-850Z'));
        c.fillStyle = 'white';
        for (let k = 0; k < 10; k++) {
          const y = ((k + travel / 20) % 10) ** 3;
          c.fillRect(-2 - y * 0.01, y, 4 + y * 0.02, 6 + y * 0.12);
        }
        c.fillRect(w * 0.27, -90, 26, 105);
        c.fillStyle = '#22445f';
        c.fillRect(w * 0.27 - 14, -98, 54, 24);
        c.restore();
      }
      const small = waiting && w > h && h <= 520;
      c.translate(w * (small ? 0.19 : 0.47), h * (waiting && !small ? 0.3 : 0.5));
      const s = Math.min(w / (small ? 1150 : 440), h / 400);
      c.scale(s, s);
      c.rotate(-pitch);
      if (gear > 0.4) {
        c.fillStyle = '#173151';
        c.fillRect(-28, 14, 12, 24);
        c.fillRect(28, 14, 12, 24);
      }
      c.fillStyle = '#f9f8ec';
      c.fill(new Path2D('M-175 -8L21 -15L170 -55L186 -48L34 -1L-155 9Z'));
      c.beginPath();
      c.ellipse(0, 0, 75 + i * 7, 20 + i * 2, -0.12, 0, 7);
      c.fill();
      c.fillStyle = '#115293';
      c.fill(new Path2D('M-70 5L-90 -48H-75L-44 0L70 -12L-55 12Z'));
      c.fillStyle = '#ffc030';
      c.fillRect(-80, -38, 15, 7);
      c.fillStyle = '#123357';
      for (let j = 0; j < 3 + i * 2; j++) {
        c.beginPath();
        c.arc(-27 + 10 * j, -6 - j, 2.8, 0, 7);
        c.fill();
      }
      if (!i) {
        c.save();
        c.translate(76, -12);
        c.rotate(travel);
        c.fillRect(-2, -30, 4, 60);
        c.restore();
      } else
        for (let j = 0; j < (i === 3 ? 4 : 2); j++) {
          const x = (j % 2 ? 1 : -1) * (83 + Math.floor(j / 2) * 45);
          c.beginPath();
          c.ellipse(x, -8 - x * 0.13, 15, 8, 0, 0, 7);
          c.fill();
        }
    },
  };
}
/* V9.1 · scène de vol 3D : terrain par secteurs sous l'orthodromie, aéroports régionaux, ciel et météo, avion et
 * caméra. Tout se déduit de l'état du vol (phase, elapsed, t) : reprise, pause et accélération restent exactes. */
const KM = (a, b) => {
  const r = Math.PI / 180,
    h = Math.sin(((b.lat - a.lat) * r) / 2) ** 2 + Math.cos(a.lat * r) * Math.cos(b.lat * r) * Math.sin(((b.lon - a.lon) * r) / 2) ** 2;
  return 12742 * Math.asin(Math.sqrt(Math.min(1, h)));
};
/* Capitales proches de la trajectoire, projetées en coordonnées de piste (taches urbaines du terrain). */
function nearby(arc, tr, list, from, to, half) {
  // Seulement les capitales à moins de 250 km de la route ; tache urbaine d'environ 25 km de rayon.
  const out = [],
    reach = Math.min(250, half * tr.lateral * 0.8),
    r = Math.min(420, Math.max(140, 25 / tr.lateral));
  const samples = Array.from({ length: 241 }, (_, i) => arc.at(i / 240));
  for (const c of list) {
    if (c.id === from.id || c.id === to.id) continue;
    let best = Infinity,
      s = 0;
    samples.forEach((p, i) => {
      const d = KM(p, c);
      if (d < best) (best = d), (s = i / 240);
    });
    if (best > reach || s <= 0 || s >= 1) continue;
    const side = KM(arc.at(s, best), c) < KM(arc.at(s, -best), c) ? 1 : -1;
    out.push({ u: (side * best) / tr.lateral, v: ROLL + s * tr.Vtot, r });
  }
  return out;
}
let chosenView = 'rear';
export function scene(canvas, quality, index, onLoss, ctx) {
  const T = window.TravelWorld?.airKit;
  if (!quality || !T || !ctx || !T.ShaderMaterial || !canvas.getContext('webgl2', { antialias: true })) return flat(canvas, index);
  const renderer = new T.WebGLRenderer({ canvas, antialias: quality !== 'low' });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 1.5, 18000);
  const { from, to, cities = [] } = ctx;
  const geo = makeArc(from, to),
    tr = makeTrack(ctx.route.seconds, geo.km),
    clk = makeClock(from, to, geo.km),
    seed = hash(from.id + to.id);
  // Textures procédurales, générées une fois.
  const texture = (img, repeat = true) => {
    const t = new T.CanvasTexture(img);
    t.colorSpace = T.SRGBColorSpace;
    if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = quality === 'low' ? 1 : 4;
    return t;
  };
  const big = quality === 'low' ? 256 : 512;
  const tex = {
    fields: texture(tx.fields(big)),
    canopy: texture(tx.canopy(big)),
    rock: texture(tx.rock(big)),
    urban: texture(tx.urban(big)),
    paddies: texture(tx.paddies(big)),
    snow: texture(tx.snow(256)),
    macro: texture(tx.macro(256)),
    lights: texture(tx.lights(256)),
  };
  const atmo = createAtmosphere(T, { quality, seed, weather: weatherOf(from.id, to.id) });
  const env = atmo.env.uniforms;
  // Aéroports de départ et d'arrivée, chacun selon le profil de son pays.
  const depP = profileOf(from.iso),
    arrP = profileOf(to.iso);
  const dep = createAirport(T, { threshold: tr.dep.threshold, heading: geo.heading(0), profile: depP, quality, seed: hash(from.id + ':airport') });
  const arr = createAirport(T, { threshold: tr.arr.threshold, heading: geo.heading(1), profile: arrP, quality, seed: hash(to.id + ':airport') });
  const S = ROW_SETTINGS[quality] || ROW_SETTINGS.high;
  const urban = [
    { u: -2700, v: -1900, r: 900 },
    { u: -2700, v: tr.arr.threshold + RUNWAY + 1900, r: 900 },
    ...nearby(geo, tr, cities, from, to, S.half),
  ];
  const terrain = createTerrain(T, { quality, track: tr, arc: geo, cities: urban, airports: [dep.zone, arr.zone], tex, env: atmo.env });
  const { body, wheels, props, span, lights: navLights } = aircraft(T, index, ctx.plane);
  if (quality === 'low' && navLights) navLights.visible = false;
  const sun = new T.DirectionalLight(0xffffff, 1.6),
    hemi = new T.HemisphereLight(0xffffff, 0x444444, 1.7);
  scene.fog = new T.FogExp2(0xc4d8e8, 0.0002);
  scene.add(atmo.group, terrain.group, terrain.ocean, dep.group, arr.group, body, sun, sun.target, hemi);
  const shadow = new T.Mesh(
    new T.PlaneGeometry(span * 2.2, span * 1.6),
    new T.MeshBasicMaterial({
      map: texture(
        tx.paint(64, 64, (c) => {
          const g = c.createRadialGradient(32, 32, 3, 32, 32, 32);
          g.addColorStop(0, '#02122b88');
          g.addColorStop(1, '#02122b00');
          c.fillStyle = g;
          c.fillRect(0, 0, 64, 64);
        }),
        false,
      ),
      transparent: true,
      depthWrite: false,
    }),
  );
  shadow.rotation.x = -Math.PI / 2;
  scene.add(shadow);
  const cam = createFlightCamera(T, camera);
  let width,
    height,
    last = 0,
    first = true,
    time = 0,
    spin = 0,
    lastPhase = '',
    terrainMs = 0;
  renderer.setPixelRatio(Math.min(devicePixelRatio, { low: 1, high: 1.5, ultra: 2 }[quality] || 1));
  canvas.dataset.mode = quality;
  canvas.dataset.weather = atmo.weather;
  canvas.dataset.regions = depP.name + ' → ' + arrP.name;
  canvas.dataset.runways = dep.designators.join('/') + ' → ' + arr.designators.join('/');
  canvas.addEventListener('webglcontextlost', onLoss);
  return {
    view: () => chosenView,
    phase: () => lastPhase,
    setView(v) {
      if (VIEWS.includes(v)) chosenView = v;
    },
    draw(l, waiting) {
      const now = performance.now(),
        dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      time += dt;
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (width !== w || height !== h) {
        width = w;
        height = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      const pose = tr.pose(l),
        s = tr.s(pose.v),
        here = geo.at(s),
        heading = geo.heading(s);
      // Premier dessin : tout le terrain visible d'un coup ; ensuite une bande par image au plus (deux si en retard).
      const t0 = performance.now(),
        pending = terrain.update(pose.v, first ? 99 : 1);
      if (pending > 3) terrain.update(pose.v, 1);
      const spent = performance.now() - t0;
      if (!first) terrainMs = Math.max(terrainMs * 0.98, spent);
      first = false;
      const air = smooth(15, 320, pose.h);
      body.position.set(0, 3.79 + pose.h, -pose.v);
      body.rotation.x = pose.pitch;
      body.rotation.z = Math.sin(time * 0.23) * 0.05 * air;
      wheels.scale.y = Math.max(0.001, pose.gear);
      wheels.visible = pose.gear > 0.01;
      spin += dt * (8 + 52 * pose.speed);
      for (const p of props) p.rotation.z = spin;
      // Caméra : angle choisi ; vue latérale automatique pendant le roulage à l'arrivée (séquence finale).
      const short = w > h && h <= 520,
        view = pose.phase === 'rollout' && l.phase === 'arrival' ? 'side' : chosenView;
      cam.update({ p: body.position, span, air, view, dt, aspect: camera.aspect, short, waiting, ground: 2 });
      camera.setViewOffset(w, h, waiting && short ? w * 0.31 : 0, waiting && !short ? h * (w < h ? 0.181 : 0.194) : 0, w, h);
      // Ciel, soleil et météo à la position géographique courante.
      const near = l.phase === 'landing' || l.phase === 'arrival' ? 1 : smooth(0.86, 1, s);
      atmo.update({ sun: clk.sun(s, here.lat, here.lon), heading, v: pose.v, H: tr.H, h: pose.h, near, camera, time });
      sun.color.copy(env.sunColor.value);
      sun.intensity = 1.25;
      sun.position.copy(env.sunDir.value).multiplyScalar(500).add(body.position);
      sun.target.position.copy(body.position);
      hemi.color.copy(env.skyColor.value);
      hemi.groundColor.copy(env.groundColor.value);
      hemi.intensity = 1.5;
      scene.fog.color.copy(env.fogColor.value);
      scene.fog.density = env.fogDensity.value;
      const night = env.night.value;
      dep.light(night);
      arr.light(night);
      // Un seul aéroport à la fois (budget d'appels), et seulement à portée de vue.
      const mid = tr.arr.threshold / 2;
      dep.group.visible = pose.v < Math.min(9000, mid);
      arr.group.visible = pose.v >= Math.max(mid, tr.arr.threshold - 9000);
      terrain.ocean.visible = terrain.wet();
      canvas.dataset.ocean = terrain.ocean.visible ? 1 : 0;
      terrain.ocean.position.set(camera.position.x, 0, camera.position.z);
      terrain.water(here.lat, time, 0);
      shadow.visible = quality !== 'low' && pose.h < 30 && (dep.group.visible || arr.group.visible);
      shadow.position.set(0, 2.32, -pose.v);
      shadow.material.opacity = 1 - pose.h / 30;
      renderer.render(scene, camera);
      const info = renderer.info.render;
      canvas.dataset.calls = info.calls;
      canvas.dataset.triangles = info.triangles;
      canvas.dataset.rows = terrain.rows();
      canvas.dataset.terrainMs = terrainMs.toFixed(1);
      canvas.dataset.phase = lastPhase = pose.phase;
      canvas.dataset.view = view;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost', onLoss);
      terrain.dispose();
      dep.dispose();
      arr.dispose();
      atmo.dispose();
      body.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      shadow.geometry.dispose();
      shadow.material.map.dispose();
      shadow.material.dispose();
      for (const t of Object.values(tex)) t.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
