import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { createPlan, profiles, random } from "./plan.mjs";
import { drawFlag } from "../biomes/flags.mjs";

const steel = 0x30414a,
  white = 0xf6f3df,
  stone = 0xbcb8a9,
  glass = 0x355468;
const trees = [0x65894b, 0x537846, 0x7d994d, 0x446446];
const cars = [0x9d3e2d, 0xe6e1d4, 0x3f6478, 0x2d3e48, 0xb0b9bd];
const sides = [-1, 1];

// Local +Z points towards the street. Bases use the host's world-space frame.
function volume(lot, base, detail, put) {
  const { width: w, depth: d, height: h, color, floors: n, type } = lot;
  const block = (x, y, z, a, b, c, t, kind = "box") =>
    put(kind, base, x, y, z, a, b, c, t);
  block(0, h / 2, 0, w, h, d, color);
  block(
    0,
    h + 0.25,
    0,
    w + 0.3,
    0.5,
    d + 0.3,
    type[0] === "H" ? 0x883a29 : 0x48515a,
  );
  if (!detail) return;
  block(0, 1.42, d / 2, w, 2.84, 0.12, 0x6a6258);
  block(0, 1.35, d / 2 + 0.1, 1.6, 2.7, 0.16, steel);
  for (let f = 0; f < n; f++) {
    const y = f * 3.1 + 1.65;
    if (type[0] === "M" || type[0] === "C") {
      block(0, y, d / 2, w - 0.5, 1.96, 0.21, glass);
      for (let i = -1; i <= 1; i++)
        block(i * w * 0.27, y, d / 2 + 0.13, 0.14, 2, 0.14, stone);
    } else {
      for (let i = -2; i <= 2; i++) {
        if (!i && !f) continue;
        const x = i * w * 0.18;
        block(x, y, d / 2 + 0.08, 1.43, 1.8, 0.18, white);
        block(
          x,
          y,
          d / 2 + 0.17,
          1.17,
          1.55,
          0.08,
          glass,
          (i + f + lot.variant) % 4 === 0 ? "glow" : "box",
        );
      }
    }
  }
  for (const side of sides)
    for (let f = 0; f < n; f++) {
      const y = f * 3.1 + 1.6;
      if (type[0] === "M")
        block(side * (w / 2 + 0.03), y, 0, 0.13, 1.96, d - 0.7, glass);
      else
        for (const z of [-0.32, 0, 0.32])
          block(side * (w / 2 + 0.04), y, z * d, 0.12, 1.64, 1.28, glass);
    }
  if (type[0] === "H") {
    block(0, h - 0.3, d / 2, w + 0.18, 0.32, 0.5, white);
    block(w * 0.26, h + 0.9, -2, 0.8, 2, 0.9, 0x854535);
  }
}

// Mobilier urbain (V7.4.1) : lampadaire à crosse, banc à lattes sur piètement en fonte, corbeille.
// Repère local : pied à l'origine, chaussée vers −X, longueur le long de Z.
function furnitureShapes(n) {
  const parts = (list) => {
    const g = mergeGeometries(
      list.map(([geo, x, y, z, c, rz = 0]) => {
        geo.rotateZ(rz);
        geo.translate(x, y, z);
        const col = new T.Color(c), a = [];
        for (let i = 0; i < geo.attributes.position.count; i++) a.push(col.r, col.g, col.b);
        geo.setAttribute("color", new T.Float32BufferAttribute(a, 3));
        return geo;
      }),
    );
    for (const [geo] of list) geo.dispose();
    return g;
  };
  const B = (w, h, d) => new T.BoxGeometry(w, h, d);
  const C = (a, b, h) => new T.CylinderGeometry(a, b, h, n);
  const iron = 0x262b2f, wood = 0x8b5b37, lamp = 0x2e3439;
  return {
    lamp: parts([
      [C(0.15, 0.18, 0.55), 0, 0.27, 0, lamp],
      [C(0.05, 0.085, 6.5), 0, 3.8, 0, lamp],
      [B(1.72, 0.07, 0.07), -0.84, 6.98, 0, lamp],
      [B(0.85, 0.045, 0.045), -0.34, 6.62, 0, lamp, -0.62],
      [B(0.64, 0.15, 0.34), -1.62, 7.1, 0, lamp],
      [B(0.5, 0.05, 0.22), -1.62, 7.2, 0, 0x3d454b],
    ]),
    bench: parts([
      ...[-0.19, -0.03, 0.13].map((x) => [B(0.13, 0.045, 1.9), x, 0.46, 0, wood]),
      ...[0.62, 0.79].map((y) => [B(0.04, 0.12, 1.9), 0.24 + (y - 0.62) * 0.18, y, 0, wood, -0.12]),
      ...[-0.8, 0.8].flatMap((z) => [
        [B(0.5, 0.04, 0.06), 0, 0.42, z, iron],
        [B(0.06, 0.44, 0.06), -0.2, 0.22, z, iron],
        [B(0.06, 0.92, 0.06), 0.24, 0.45, z, iron, -0.12],
      ]),
    ]),
    basin: parts([
      [C(3.25, 3.35, 0.55), 0, 0.27, 0, 0x9a968e],
      [C(2.9, 2.9, 0.06), 0, 0.52, 0, 0x4f7f97],
      [C(0.35, 0.48, 1.5), 0, 0.75, 0, 0x8d8982],
      [C(0.95, 0.45, 0.3), 0, 1.6, 0, 0x8d8982],
      [C(0.8, 0.8, 0.04), 0, 1.76, 0, 0x5e90a8],
    ]),
    bin: parts([
      [C(0.23, 0.2, 0.86), 0, 0.43, 0, 0x34473b],
      [C(0.26, 0.26, 0.06), 0, 0.89, 0, iron],
      [C(0.04, 0.04, 0.1), 0, 0.05, 0, iron],
    ]),
  };
}

// A host can supply one batched replacement per sector. It owns its resources.
export function createUrban({
  parent,
  layout,
  sample,
  profile = "high",
  buildings,
  ...options
}) {
  const config = profiles[profile];
  const near=options.near??config?.near;
  if (!config) throw Error("Unknown urban profile");
  const plan = createPlan({ layout, ...options }),
    active = new Map();
  const cube = new T.BoxGeometry(),
    crown = new T.IcosahedronGeometry(0.5, profile === "low" ? 0 : 1);
  const solid = new T.MeshLambertMaterial(),
    glow = new T.MeshLambertMaterial(),
    stripe = new T.MeshLambertMaterial({
      vertexColors: true,
      side: T.DoubleSide,
    });
  // Mobilier V7.4.1 : géométries fusionnées à couleurs de sommets, instanciées par secteur.
  const painted = new T.MeshLambertMaterial({ vertexColors: true });
  const shapes = furnitureShapes(profile === "low" ? 6 : 10);
  let disposed = false;
  const labels = new Map(), flags = new Map(), flagPlane = new T.PlaneGeometry(1.8, 1.15);
  function flag(city) {
    if (!flags.has(city)) {
      const canvas = document.createElement("canvas");
      canvas.width = 160;
      canvas.height = 100;
      const c = canvas.getContext("2d");
      if (!c) return null;
      // V7.5 : drapeau du pays de la ville (biomes/flags.mjs) ; sinon croix nordique d'origine (Suède, Norvège).
      if (city.flag) drawFlag(c, city.flag, 160, 100);
      const norway = city.name === "Oslo";
      if (!city.flag) {
      c.fillStyle = norway ? "#ba0c2f" : "#006aa7";
      c.fillRect(0, 0, 160, 100);
      c.fillStyle = norway ? "#ffffff" : "#fecc02";
      c.fillRect(44, 0, norway ? 28 : 20, 100);
      c.fillRect(0, norway ? 36 : 40, 160, norway ? 28 : 20);
      if (norway) {
        c.fillStyle = "#00205b";
        c.fillRect(50, 0, 16, 100);
        c.fillRect(0, 42, 160, 16);
      }
      }
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      flags.set(city, new T.MeshLambertMaterial({ map, side: T.DoubleSide }));
    }
    return flags.get(city);
  }
  function label(city) {
    if (!labels.has(city)) {
      const canvas = document.createElement("canvas");
      canvas.width = 512;
      canvas.height = 128;
      const c = canvas.getContext("2d");
      c.fillStyle = "#15394b";
      c.fillRect(0, 0, 512, 128);
      c.strokeStyle = "#e6c982";
      c.lineWidth = 4;
      c.strokeRect(7, 7, 498, 114);
      c.fillStyle = "white";
      c.font = "bold 54px sans-serif";
      c.textAlign = "center";
      c.fillText(city.name.toUpperCase(), 256, 84, 464);
      const map = new T.CanvasTexture(canvas);
      map.colorSpace = T.SRGBColorSpace;
      labels.set(city, new T.MeshBasicMaterial({ map }));
    }
    return labels.get(city);
  }
  const point = (s, u = 0) => new T.Vector3().copy(sample(s, u));
  function frame(s, u, turn = 0) {
    const dir = point(s + 0.25).sub(point(s - 0.25));
    return new T.Matrix4()
      .makeRotationY(Math.atan2(-dir.x, -dir.z) + turn)
      .setPosition(point(s, u));
  }
  // V7.7 · arrivées : une composition par ville, calculée une fois (données pures fournies par l'hôte).
  const arrivals = new Map();
  function arrivalOf(city) {
    if (!options.arrival) return null;
    if (!arrivals.has(city)) {
      let scene = null;
      try {
        scene = options.arrival(city) || null;
      } catch (e) {
        console.warn("Arrivée indisponible", e);
      }
      arrivals.set(city, scene);
    }
    return arrivals.get(city);
  }
  // Teintes des sols de la composition et hauteur de pose (ordre d'empilement, sans scintillement).
  const GROUND = {
    asphalt: [0x4a4d50, 0.03], walk: [null, 0.06], quay: [0xb9b2a4, 0.07], promenade: [0xe3d6bd, 0.07],
    sand: [0xe0cc9c, 0.05], water: [0x3d7891, 0.045], lawn: [0x6b8a47, 0.08], meadow: [0x7d9a55, 0.035],
    plaza: [null, 0.09], pool: [0x5b98ad, 0.12], bay: [0x4f5255, 0.075],
  };
  function drawArrival(scene, stop, sign, city, { lots, put, spots, verts, colors, group, pave }) {
    const S = (a) => stop + sign * a, U = (u) => sign * u, flip = sign < 0 ? Math.PI : 0;
    const place = (a, u, turn = 0) => frame(S(a), U(u), turn + flip);
    for (const l of scene.lots || []) lots.push({ ...l, matrix: place(l.a, l.u, l.turn) });
    const tone = new T.Color();
    // Bande de sol par tronçons de 8 m (suit le relief avant l'arrivée), légère variation de teinte ; matériau PBR de
    // l'hôte (pavés) pour les sols piétons quand il existe, UV en mètres.
    const quad = (a0, a1, u0, u1, y, c, k = 1, mat = null) => {
      const L = mat && (pave.get(mat) || pave.set(mat, { v: [], c: [], uv: [] }).get(mat));
      for (let a = a0; a < a1; a += 8) {
        const b = Math.min(a1, a + 8);
        tone.setHex(c).multiplyScalar(k * (L ? 1 : 0.985 + 0.03 * random(Math.floor(a) * 3 + Math.floor(u0))));
        const corner = [[a, u0], [a, u1], [b, u0], [b, u1]];
        for (const i of sign > 0 ? [0, 2, 1, 2, 3, 1] : [0, 1, 2, 2, 1, 3]) {
          const [x, z] = corner[i], q = point(S(x), U(z));
          (L ? L.v : verts).push(q.x, q.y + y, q.z);
          (L ? L.c : colors).push(tone.r, tone.g, tone.b);
          if (L) L.uv.push(z, x);
        }
      }
    };
    const paving = city.paving ?? 0xd9d4ca, stones = options.pavement?.("plaza", city);
    for (const f of scene.surfaces) {
      const [c, y] = GROUND[f.kind] || [0x9a9690, 0.05];
      if (f.kind === "asphalt") continue; // chaussée prolongée : ruban PBR de l'hôte (main.js)
      const foot = ["walk", "plaza", "quay", "promenade"].includes(f.kind);
      quad(f.a0, f.a1, f.u0, f.u1, y, f.color ?? c ?? paving, 1, foot ? stones : null);
      if (f.kind === "water") quad(f.a0, f.a1, f.u0, f.u0 + Math.min(2.5, f.u1 - f.u0), y + 0.004, c, 0.78); // bord plus sombre
    }
    // Ombres de contact : liseré sombre autour des bâtiments alignés et sous les arbres (aucun appel de dessin en plus).
    for (const l of scene.lots || []) {
      const turned = Math.abs(Math.abs(l.turn) - Math.PI / 2) < 0.3;
      if (!turned && Math.abs(l.turn) > 0.05) continue;
      const hw = (turned ? l.depth : l.width) / 2 + 0.9, hd = (turned ? l.width : l.depth) / 2 + 0.9;
      quad(l.a - hd, l.a + hd, l.u - hw, l.u + hw, 0.1, 0x4b4a46);
    }
    for (const t of scene.trees) quad(t.a - 1.6, t.a + 1.6, t.u - 1.6, t.u + 1.6, 0.1, 0x55604a);
    // Pointillés de l'axe sur la route prolongée.
    for (let a = 4; a < 186; a += 12) quad(a, a + 5, -0.08, 0.08, 0.035, white);
    for (const i of scene.items) {
      const base = place(i.a, i.u, i.rot);
      if (i.kind === "lamp") {
        put("lamp", base, 0, 0, 0, 1, 1, 1, 0xffffff);
        put("glow", base, -1.62, 7.02, 0, 0.5, 0.05, 0.26, white);
      } else if (i.kind === "bench" || i.kind === "basin" || i.kind === "bin") put(i.kind, base, 0, 0, 0, 1, 1, 1, 0xffffff);
      else put(i.kind === "tree" ? "tree" : "box", base, 0, i.y, 0, i.w, i.h, i.d, i.color);
    }
    for (const t of scene.trees) {
      const d = Math.sign(U(t.u)) || 1, s = S(t.a), u = U(t.u);
      spots.push({ kind: "tree", s, u, d, seed: t.seed, height: 6 + random(t.seed) * 2.5, zone: "Z4", city: city.name, species: t.species, position: point(s, u), matrix: frame(s, u, d < 0 ? Math.PI : 0) });
    }
    for (const c of scene.cars) {
      const d = Math.sign(U(c.u)) || 1, s = S(c.a), u = U(c.u);
      spots.push({ kind: "car", s, u, d, seed: c.seed, position: point(s, u), matrix: frame(s, u, d < 0 ? Math.PI : 0) });
    }
    // Drapeaux nationaux sur mâts (aucun panneau en travers de la chaussée).
    for (const f of scene.flags) {
      const base = place(f.a, f.u);
      put("box", base, 0, 4.6, 0, 0.12, 9.2, 0.12, 0xd9dcdc);
      if (typeof document !== "undefined") {
        const fl = flag(city);
        if (fl) {
          const m = new T.Mesh(flagPlane.clone(), fl);
          m.applyMatrix4(base.clone().multiply(new T.Matrix4().makeRotationY(Math.PI / 2).setPosition(0, 8.45, -0.96)));
          group.add(m);
        }
      }
    }
  }
  function sector(start, detail) {
    const group = new T.Group(),
      bins = { box: [], tree: [], glow: [], lamp: [], bench: [], bin: [], basin: [] },
      verts = [],
      colors = [];
    const end = start + 100;
    // V7.4.1 : arbres et voitures garées passent par des emplacements (voir props).
    const spots = [];
    const spot = (kind, s, u, d, k, extra) =>
      spots.push({ kind, s, u, d, seed: k, position: point(s, u), matrix: frame(s, u, d < 0 ? Math.PI : 0), ...extra });
    const put = (kind, base, x, y, z, w, h, d, c) => {
      const m = new T.Matrix4().makeScale(w, h, d).setPosition(x, y, z);
      bins[kind].push([m.premultiply(base), c]);
    };
    const box = (s, u, y, w, h, d, c, k = "box") =>
      put(k, frame(s, u), 0, y, 0, w, h, d, c);
    // V7.4.1 : les trottoirs et parvis peuvent recevoir un matériau PBR de l'hôte (UV en mètres).
    const pave = new Map();
    const band = (s, t, d, a, b, h, c, paved = false) => {
      const at = plan.at(s + 0.5);
      const mat = paved && options.pavement?.(paved === true ? at.zone?.id : paved, at.city);
      if (mat) {
        if (!pave.has(mat)) pave.set(mat, { v: [], c: [], uv: [] });
        const L = pave.get(mat), tone = new T.Color(paved === true ? at.city?.paving ?? 0xeeeae2 : c);
        tone.multiplyScalar(0.94 + 0.08 * random(Math.floor(s / 3) * 7 + d));
        const ea = d * (plan.edge(s, d) + a), eb = d * (plan.edge(s, d) + b);
        const ta = d * (plan.edge(t, d) + a), tb = d * (plan.edge(t, d) + b);
        const corner = [[s, a, ea], [s, b, eb], [t, a, ta], [t, b, tb]];
        // Faces vers le haut des deux côtés de la route.
        for (const i of d > 0 ? [0, 1, 2, 2, 1, 3] : [0, 2, 1, 2, 3, 1]) {
          const [ss, k, x] = corner[i], q = point(ss, d * (plan.edge(ss, d) + k));
          L.v.push(q.x, q.y + h, q.z);
          L.c.push(tone.r, tone.g, tone.b);
          L.uv.push(x, ss);
        }
        return;
      }
      const v = [
        point(s, d * (plan.edge(s, d) + a)),
        point(s, d * (plan.edge(s, d) + b)),
        point(t, d * (plan.edge(t, d) + a)),
        point(t, d * (plan.edge(t, d) + b)),
      ];
      const color = new T.Color(c);
      for (const i of [0, 1, 2, 2, 1, 3]) {
        const p = v[i];
        verts.push(p.x, p.y + h, p.z);
        colors.push(color.r, color.g, color.b);
      }
    };
    const squares =
      options.plazas !== true
        ? []
        : plan.plazas.filter((q) =>
            q.stop === 0 ? start === 0 : end >= plan.length,
          );
    const lots = plan.plots
      .filter((l) => l.s >= start && l.s < end)
      .map((l) => ({
        ...l,
        matrix: frame(l.s, l.u, l.rotation - (l.d * Math.PI) / 2),
      }));
    for (const { city, stop, sign, blocks } of squares) {
      // V7.7 : arrivée composée (arrivals/templates.mjs) au lieu du parvis fermé ; le départ garde le parvis d'origine.
      const scene = sign > 0 && arrivalOf(city);
      if (scene) {
        drawArrival(scene, stop, sign, city, { lots, put, spots, verts, colors, group, pave });
        continue;
      }
      for (const l of blocks)
        lots.push({ ...l, matrix: frame(l.s, l.u, l.turn) });
      const square = frame(stop + sign * 21, 0, sign < 0 ? Math.PI : 0);
      // V7.4.1 · parvis d'arrivée : sol pavé, stèle de granit au nom de la ville, fontaine et bancs,
      // mâts aux couleurs nationales, massifs plantés et lampadaires. Volumes d'origine en repli.
      const turned = (x, z, a) => square.clone().multiply(new T.Matrix4().makeRotationY(a).setPosition(x, 0, z));
      const floor = options.pavement?.("plaza", city);
      if (floor) {
        const g = new T.PlaneGeometry(90, 25).rotateX(-Math.PI / 2).translate(0, 0.14, -4);
        const uv = g.attributes.uv, pos = g.attributes.position, tone = new T.Color(city.paving ?? 0xeeeae2), col = [];
        for (let i = 0; i < uv.count; i++) {
          uv.setXY(i, pos.getX(i), pos.getZ(i));
          col.push(tone.r, tone.g, tone.b);
        }
        g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
        g.applyMatrix4(square);
        const m = new T.Mesh(g, floor);
        m.receiveShadow = true;
        group.add(m);
      } else put("box", square, 0, 0.05, -4, 90, 0.18, 25, stone);
      put("box", square, 0, 0.42, 0.4, 10.4, 0.6, 1.5, 0x9a968e);
      put("box", square, 0, 1.95, 0.4, 9.8, 2.6, 0.9, 0x6d6a64);
      put("basin", square, 0, 0, -8.5, 1, 1, 1, 0xffffff);
      for (const [x, z, a] of [[-4.6, -8.5, 0], [4.6, -8.5, Math.PI], [0, -13, -Math.PI / 2]])
        put("bench", turned(x, z, a), 0, 0, 0, 1, 1, 1, 0xffffff);
      // Mâts de part et d'autre de la stèle (plus au fond, l'immeuble les masquait).
      for (const d of [-1, 1]) put("box", square, 6.4 * d, 4.1, -1.2, 0.12, 8.2, 0.12, 0xd9dcdc);
      for (const d of sides) {
        put("box", square, 10 * d, 0.26, 0, 6, 0.45, 16, 0x8d8a84);
        put("box", square, 10 * d, 0.5, 0, 5.75, 0.12, 15.7, 0x5f7f45);
        for (const z of [-5, 0, 5]) {
          const at = new T.Vector3(10 * d, 0.5, z).applyMatrix4(square);
          spots.push({ kind: "tree", s: stop, u: 0, d, seed: stop * 7 + d * 13 + z * 3, height: 6.5 + random(stop + z + d) * 1.5, zone: "Z4", city: city.name, position: at, matrix: turned(10 * d, z, 0).multiply(new T.Matrix4().makeTranslation(0, 0.5, 0)) });
        }
        for (const z of [-7, 7]) {
          const lamp = turned(d * 5.7, z, d > 0 ? 0 : Math.PI);
          put("lamp", lamp, 0, 0, 0, 1, 1, 1, 0xffffff);
          put("glow", lamp, -1.62, 7.02, 0, 0.5, 0.05, 0.26, white);
        }
      }
      for (let x = -6; x <= 6; x += 2) put("bin", turned(x, 7.5, 0), 0, 0, 0, 0.55, 1.1, 0.55, 0xffffff);
      if (typeof document !== "undefined") {
        const signMesh = new T.Mesh(new T.PlaneGeometry(8.8, 2.2), label(city));
        signMesh.applyMatrix4(square.clone().multiply(new T.Matrix4().makeTranslation(0, 1.95, 0.86)));
        group.add(signMesh);
        const fl = flag(city);
        if (fl)
          for (const d of [-1, 1]) {
            const f = new T.Mesh(flagPlane.clone(), fl);
            f.applyMatrix4(square.clone().multiply(new T.Matrix4().makeTranslation(6.4 * d - 0.96 * d, 7.45, -1.2)));
            group.add(f);
          }
      }
    }
    let replacement;
    if (buildings && lots.length) {
      try {
        replacement = buildings({ lots, profile, detail, start, end });
      } catch (e) {
        console.warn("Urban buildings unavailable", e);
      }
    }
    if (replacement?.root) group.add(replacement.root);
    else for (const lot of lots) volume(lot, lot.matrix, detail, put);
    // V7.4.1 : arbres, voitures garées et ombres passent par des emplacements. L'hôte peut les
    // prendre en charge (végétation V7, modèles GLB) ; sinon les volumes d'origine sont dessinés.
    const tree = (s, u, k, d = 1) => spot("tree", s, u, d, k, { height: 5.6 + random(k) * 2.6, zone: plan.at(s).zone?.id, city: plan.at(s).city?.name });
    const drawTree = ({ matrix: m, seed: k }) => {
      const h = 3.8 + random(k) * 2;
      put("box", m, 0, h * 0.35, 0, 0.27, h * 0.7, 0.27, 0x584732);
      put("tree", m, 0, h, 0, 3.25, h * 0.77, 3.25, trees[Math.floor(random(k + 10) * 4)]);
    };
    const drawCar = ({ matrix: m, seed: k }) => {
      const paint = cars[Math.floor(random(k + 8) * cars.length)];
      put("box", m, 0, 0.74, 0, 1.86, 0.77, 4.16, paint);
      put("box", m, 0, 1.29, 0, 1.69, 0.67, 2.6, glass);
      put("box", m, 0, 1.66, 0, 1.72, 0.1, 2.63, paint);
      for (const z of [-1.34, 1.34]) put("box", m, 0, 0.48, z, 1.92, 0.56, 0.58, 0x252932);
    };
    for (let s = start; s < end; s++) {
      if (s < 0 || s >= plan.length) continue;
      const { zone, quay, bridge, city, distance } = plan.at(s + 0.5);
      if (!zone) continue;
      const core = zone.id === "Z4",
        urban = core || zone.id === "Z3";
      for (const d of sides) {
        if (!plan.clear(s, s + 1, d)) continue;
        const e = plan.edge(s, d),
          u = (x) => d * (e + x),
          water = quay && city.water === d;
        if (zone.id === "Z1") {
          if (s % 14 === 0 && plan.clear(s - 2, s + 2, d)) tree(s, u(9), s * d, d);
          continue;
        }
        const sideRoad = plan.street(s, s + 1, 4) && !water && !bridge;
        if (sideRoad) {
          band(s, s + 1, d, -0.42, 50, 0.035, 0x484c4e);
          if (s % 2 === 0) band(s, s + 1, d, 0.3, 1.8, 0.05, white);
          continue;
        }
        if (!water && !bridge && plan.street(s, s + 1, 6))
          band(s, s + 1, d, 5, 50, 0.13, stone, true);
        // V7.4.1 : caniveau pavé entre la rive de la chaussée et le trottoir (masque le sol générique).
        const curb = layout.side?.(layout.section(s + 0.5), d)?.paved;
        if (options.pavement && curb != null && e - curb > 0.3)
          band(s, s + 1, d, curb + 0.04 - e, 0, 0.03, 0x9a9995, "gutter");
        band(
          s,
          s + 1,
          d,
          0,
          bridge ? 3 : water ? 6 : 5,
          0.13,
          bridge ? 0x858785 : stone,
          !bridge,
        );
        box(s + 0.5, u(0.09), 0.08, 0.27, 0.18, 1.04, 0xe1dfd5);
        if (water || bridge) {
          if (water) box(s + 0.5, u(5.96), -0.46, 0.18, 1.17, 1.08, 0x777977);
          const off = bridge ? 2.75 : 5.7;
          box(s + 0.5, u(off), 0.99, 0.1, 0.1, 1.04, steel);
          if (s % 2 === 0) box(s, u(off), 0.58, 0.12, 1, 0.12, steel);
          if (bridge) box(s + 0.5, u(2.94), -0.48, 0.26, 1.24, 1.03, 0x777977);
        }
        if (
          plan.street(s - 1, s + 1, 8) ||
          bridge ||
          !plan.clear(s - 3, s + 3, d)
        )
          continue;
        const k = s * d;
        // V7.4.1 : rythme décalé d'un côté à l'autre (pas de symétrie en miroir) et quelques absences.
        const ph = (s + (d < 0 ? 10 : 0)) % 20;
        if (
          ph === 2 &&
          distance > 6 &&
          !layout.signs.some((g) => Math.abs(g.s - s) < 3 && g.dir === d)
        ) {
          const at = frame(s, u(0.84), d < 0 ? Math.PI : 0);
          put("lamp", at, 0, 0, 0, 1, 1, 1, 0xffffff);
          put("glow", at, -1.62, 7.02, 0, 0.5, 0.05, 0.26, white);
        }
        if (ph === 7 && !water && random(k + 21) > 0.12) {
          // Fosse d'arbre au ras du trottoir : grille en fonte et bordure de granit.
          put("box", frame(s + 0.5, u(3.9)), 0, 0.135, 0, 1.9, 0.03, 1.9, 0x8c8a84);
          put("box", frame(s + 0.5, u(3.9)), 0, 0.15, 0, 1.6, 0.03, 1.6, 0x2f302c);
          tree(s + 0.5, u(3.9), k, d);
        }
        if (
          urban &&
          !water &&
          ph === 7 &&
          plan.clear(s - 4, s + 4, d) &&
          !plan.street(s - 4, s + 4, 6)
        ) {
          box(s, u(3.9), 0.3, 1.8, 0.36, 5.8, 0x9b978c);
          box(s, u(3.9), 0.36, 1.5, 0.36, 5.5, 0x3f3428);
          for (const z of [-1.8, -0.6, 0.6, 1.8])
            put("tree", frame(s + z, u(3.9 + 0.12 * Math.sin(k + z))), 0, 0.72, 0, 1.25, 0.7 + 0.2 * random(k + z * 7), 1.1, 0x4c6b3a);
        }
        if (!detail) continue;
        if (ph === 12 && urban) {
          put("bench", frame(s, u(3.1), d < 0 ? Math.PI : 0), 0, 0, 0, 1, 1, 1, 0xffffff);
          put("bin", frame(s + 1.7, u(3.5)), 0, 0, 0, 1, 1, 1, 0xffffff);
        }
        if (
          ph === 17 &&
          !water &&
          distance > 15 &&
          plan.clear(s - 3, s + 3, d) &&
          !plan.street(s - 3, s + 3, 5)
        ) {
          box(s, u(1.62), 0.146, 2.48, 0.018, 5.6, 0x707372);
          for (const z of [-2.7, 2.7])
            box(s + z, u(1.62), 0.16, 2.48, 0.02, 0.1, white);
          if (random(k) > 0.18) spot("car", s + (random(k + 3) - 0.5) * 0.6, u(1.65), d, k);
        }
      }
    }
    let dressed = null;
    if (options.props && spots.length) {
      try {
        dressed = options.props({ spots, start, end, detail, profile }) || null;
      } catch (e) {
        console.warn("Urban props unavailable", e);
      }
    }
    const handled = new Set(dressed?.handled || []);
    for (const p of spots)
      if (!handled.has(p.kind)) (p.kind === "tree" ? drawTree : drawCar)(p);
    if (dressed?.root) group.add(dressed.root);
    for (const s of plan.junctions) {
      if (s < start || s >= end) continue;
      for (const d of sides) {
        const t = s - d * 6,
          u = d * (plan.edge(t, d) + 0.64);
        box(t, u, 1.9, 0.11, 3.6, 0.11, steel);
        box(t, u, 3.46, 0.43, 1.16, 0.41, 0x151f26);
        for (let i = 0; i < 3; i++)
          box(
            t + d * 0.22,
            u,
            3.83 - i * 0.35,
            0.21,
            0.21,
            0.08,
            i === 2 ? 0x46e7a4 : 0x452a24,
            i === 2 ? "glow" : "box",
          );
        const w = Math.min(...layout.extent(t)) - 0.45;
        for (let x = -w + 0.3; x < w; x += 0.86)
          box(t, x, 0.045, 0.43, 0.018, 2, white);
      }
    }
    // Mobilier fusionné par secteur. Ultra : un maillage qui porte ses ombres ;
    // ailleurs, versé dans le maillage des marquages (aucun appel de dessin en plus).
    const furnished = [], tint = new T.Color();
    for (const [kind, items] of Object.entries(bins)) {
      if (!shapes[kind] || !items.length) continue;
      for (const [m, c] of items) {
        const g = shapes[kind].clone().applyMatrix4(m), col = g.attributes.color;
        tint.setHex(c);
        for (let i = 0; i < col.count; i++) col.setXYZ(i, col.getX(i) * tint.r, col.getY(i) * tint.g, col.getZ(i) * tint.b);
        furnished.push(g);
      }
    }
    let merged = null;
    if (furnished.length && profile === "ultra") {
      merged = mergeGeometries(furnished, false);
      if (merged) {
        const mesh = new T.Mesh(merged, painted);
        mesh.castShadow = detail;
        mesh.receiveShadow = true;
        group.add(mesh);
      }
    }
    if (furnished.length && !merged) {
      for (const g of furnished) {
        const flat = g.index ? g.toNonIndexed() : g;
        verts.push(...flat.attributes.position.array);
        colors.push(...flat.attributes.color.array);
        if (flat !== g) flat.dispose();
      }
      merged = true;
    }
    furnished.forEach((g) => g.dispose());
    if (verts.length) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
      g.computeVertexNormals();
      const m = new T.Mesh(g, stripe);
      m.receiveShadow = true;
      group.add(m);
    }
    for (const [mat, L] of pave) {
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(L.v, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(L.c, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(L.uv, 2));
      g.computeVertexNormals();
      const m = new T.Mesh(g, mat);
      m.receiveShadow = true;
      group.add(m);
    }
    for (const [kind, items] of Object.entries(bins)) {
      if (!items.length || (merged && shapes[kind])) continue;
      const furniture = shapes[kind];
      const mesh = new T.InstancedMesh(
        furniture || (kind === "tree" ? crown : cube),
        kind === "glow" ? glow : furniture ? painted : solid,
        items.length,
      );
      const color = new T.Color();
      items.forEach(([m, c], i) => {
        mesh.setMatrixAt(i, m);
        mesh.setColorAt(i, color.setHex(c));
      });
      mesh.castShadow = detail && profile === "ultra" && kind !== "glow";
      mesh.receiveShadow = true;
      group.add(mesh);
    }
    parent.add(group);
    return {
      detail,
      group,
      release() {
        group.removeFromParent();
        replacement?.root?.removeFromParent();
        replacement?.release?.();
        dressed?.release?.();
        for (const child of group.children)
          if (child.isInstancedMesh) child.dispose();
          else child.geometry.dispose();
      },
    };
  }
  function update(
    s,
    { direction = 1, darkness = 0, lamps = darkness, rain = 0, shelter = 0 } = {},
  ) {
    if (disposed) throw Error("Disposed urban engine");
    glow.emissive
      .setRGB(1, 0.68, 0.26)
      .multiplyScalar(lamps * (1 - shelter));
    stripe.color.setScalar(1 - 0.24 * rain);
    const lo = Math.max(0, s - (direction > 0 ? 32 : config.range)),
      hi = Math.min(plan.length, s + (direction > 0 ? config.range : 32));
    for (const [a, part] of active)
      if (a >= hi || a + 100 <= lo) {
        part.release();
        active.delete(a);
      }
    for (let a = Math.floor(lo / 100) * 100; a < hi; a += 100) {
      if (!plan.at(a).zone && !plan.at(a + 99).zone) continue;
      const prev = active.get(a);
      const detail =
        Math.max(a - s, s - a - 100) < near + (prev?.detail ? 14 : 0);
      if (prev?.detail === detail) continue;
      prev?.release();
      active.set(a, sector(a, detail));
    }
  }
  return {
    plan,
    update,
    // V7.7 : composition de l'arrivée (baie d'arrêt, point de vue de la caméra), ou null.
    get arrival() {
      const end = plan.plazas.find((q) => q.sign > 0);
      return end ? arrivalOf(end.city) : null;
    },
    get count() {
      return active.size;
    },
    dispose() {
      if (disposed) return;
      disposed = true;
      for (const part of active.values()) part.release();
      active.clear();
      for (const m of labels.values()) {
        m.map.dispose();
        m.dispose();
      }
      labels.clear();
      for (const m of flags.values()) {
        m.map.dispose();
        m.dispose();
      }
      flags.clear();
      flagPlane.dispose();
      for (const res of [cube, crown, solid, glow, stripe, painted, ...Object.values(shapes)]) res.dispose();
    },
  };
}
