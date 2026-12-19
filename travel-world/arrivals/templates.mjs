/* V7.7 · arrivées immersives : six gabarits réutilisables, composés dans le repère de la route (données pures, testables
 * sous Node, sans Three.js). Le moteur urbain (urban/index.mjs) les dessine avec ses propres primitives : lots de
 * bâtiments (bibliothèque V7.4), mobilier instancié, emplacements d'arbres et de voitures, bandes de sol.
 *
 * Repère : a = distance au-delà du point d'arrivée, dans le sens du trajet (m) ; u = latéral, positif à droite.
 * La route continue toujours (bande d'asphalte de a = -2 à ROAD) : aucun bâtiment, mur ni panneau dans
 * |u| < AXIS. Le nom de la ville est affiché par l'interface, pas sur un panneau.
 *
 * Emplacements pour les ressources attendues (Gemini) : arbres `species` (palm, stonepine, cypress, olive) et façades
 * `facade: "halftimber"`. Tant que les modèles manquent, `FALLBACK` les dessine avec les silhouettes V7 existantes. */

import { landmark, CITY_LANDMARKS } from "./landmarks.mjs";

export const ROAD = 190; // longueur de la route prolongée
export const AXIS = 8.5; // demi-largeur toujours libre autour de l'axe (chaussée + trottoirs)
export const KINDS = ["quay", "seafront", "monument", "modern", "oldtown", "panorama"];

// Silhouette de repli des essences attendues (v7.tree : kind, échelle horizontale, hauteur min + plage).
export const FALLBACK = {
  palm: { kind: "poplar", slim: 0.5, h: [9, 3] },
  stonepine: { kind: "stonepine", slim: 1.35, h: [9, 3] },
  cypress: { kind: "cypress", slim: 0.34, h: [9, 4] },
  olive: { kind: "olive", slim: 1.45, h: [4, 1.5] },
  plane: { kind: "leaf", slim: 1.2, h: [9, 3] },
  linden: { kind: "leaf", slim: 1.05, h: [7, 2] },
  birch: { kind: "birch", slim: 1, h: [7, 3] },
  pine: { kind: "pine", slim: 1, h: [12, 4] },
  fir: { kind: "fir", slim: 1, h: [8, 5] },
};

// Gabarit de chaque ville configurée (cities.mjs) ; les autres suivent arrivalKind().
export const CITY_KINDS = {
  copenhague: "quay", amsterdam: "quay", hambourg: "quay", stockholm: "quay", bordeaux: "quay", nantes: "quay",
  dublin: "quay", porto: "quay", rouen: "quay", brest: "quay", seville: "quay", lyon: "quay",
  nice: "seafront", marseille: "seafront", barcelone: "seafront", naples: "seafront", palerme: "seafront", biarritz: "seafront",
  paris: "monument", milan: "monument", rome: "monument", madrid: "monument", londres: "monument", berlin: "monument",
  bruxelles: "monument", budapest: "monument", bucarest: "monument", lisbonne: "monument", athenes: "monument", vienne: "oldtown",
  oslo: "modern", francfort: "modern", varsovie: "modern", luxembourg: "modern", munich: "modern", montpellier: "modern",
  strasbourg: "oldtown", prague: "oldtown", dijon: "oldtown", reims: "oldtown", metz: "oldtown", nancy: "oldtown", tours: "oldtown",
  zurich: "panorama", geneve: "panorama", grenoble: "panorama", annecy: "panorama",
};
// Monument propre à la ville : voir landmarks.mjs (route finale : silhouettes régionales).
// Essences des arbres de la composition par région.
const TREES = {
  scandinavia: ["birch", "linden", "pine"], temperate: ["plane", "linden"], central: ["linden", "plane", "fir"],
  mediterranean: ["palm", "stonepine", "olive", "cypress"], alpine: ["fir", "linden", "pine"], steppe: ["plane", "cypress"],
  atlantic: ["linden", "plane"],
};

export function arrivalKind(id, city = {}) {
  if (CITY_KINDS[id]) return CITY_KINDS[id];
  if (city.region === "alpine") return "panorama";
  if (city.water && city.region === "mediterranean") return "seafront";
  if (city.water) return "quay";
  return (city.floors?.[1] ?? 5) >= 7 ? "monument" : "oldtown";
}

// Générateur déterministe (mulberry32) à partir du nom de la ville.
function rng(text) {
  let h = 2166136261;
  for (const c of String(text)) h = Math.imul(h ^ c.charCodeAt(0), 16777619);
  return () => {
    h = (h + 0x6d2b79f5) | 0;
    let t = Math.imul(h ^ (h >>> 15), 1 | h);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/* Composition d'une arrivée. city : { id, name, region, style, colors, core, floors, water, paving } (format de
 * biomes/route.mjs, complété du nom). Retourne { kind, blocks, items, trees, cars, surfaces, flags, bay, focus }. */
export function composeArrival(city, kind = arrivalKind(city.id, city)) {
  const R = rng(city.id || city.name),
    j = (a, b) => a + (b - a) * R(),
    pick = (list) => list[Math.floor(R() * list.length) % list.length];
  const colors = city.colors?.length ? city.colors : [0xe6dccb, 0xd8c6a8, 0xefe8da];
  const floors = city.floors?.length ? city.floors : [4, 6];
  const species = TREES[city.region] || TREES.temperate;
  const W = city.water ? -1 : 0; // côté de l'eau (gauche, comme les quais de plan.mjs)
  const out = { kind, blocks: [], items: [], trees: [], cars: [], surfaces: [], flags: [], bay: { a: 9, u: 5.6 }, focus: { a: 70, u: 0, y: 8 } };
  let k = 0;
  const block = (a, u, o = {}) => {
    const side = Math.sign(u) || 1;
    const fl = o.floors ?? Math.round(j(floors[0], floors[1]));
    out.blocks.push({
      a, u, turn: o.turn ?? (-side * Math.PI) / 2, type: o.type ?? pick(city.core || ["H1", "H2", "H3"]), width: o.width ?? j(12, 17),
      depth: o.depth ?? j(11, 14), floors: fl, height: fl * 3.1 + 1, color: o.color ?? pick(colors), variant: k % 4, k: k++,
      ...(o.facade ? { facade: o.facade } : {}),
    });
  };
  const item = (kind, a, u, o = {}) => out.items.push({ kind, a, u, y: o.y ?? 0, w: o.w ?? 1, h: o.h ?? 1, d: o.d ?? 1, color: o.color ?? 0xffffff, rot: o.rot ?? 0 });
  const tree = (a, u, sp = pick(species)) => out.trees.push({ a, u, species: sp, seed: Math.floor(R() * 1e6) });
  const surface = (kind, a0, a1, u0, u1, o = {}) => out.surfaces.push({ kind, a0, a1, u0: Math.min(u0, u1), u1: Math.max(u0, u1), y: o.y ?? 0, color: o.color ?? null });
  const row = (side, from, to, setback, gap = [0.5, 3], o = {}) => {
    for (let a = from; a < to; ) {
      // Façade sur la rue à 7,5 m + recul de l'axe (bord du trottoir), centre du lot à mi-profondeur.
      const w = o.width ? j(...o.width) : j(11, 16), d = o.depth ?? j(11, 14);
      block(a + w / 2, side * (7.5 + setback + j(0, o.jitter ?? 2.5) + d / 2), { ...o, width: w, depth: d });
      a += w + j(...gap);
      if (R() < (o.skip ?? 0.12)) a += j(8, 18); // lacunes : jamais deux façades identiques en miroir
    }
  };
  const lamps = (side, from, to, step = 16, at = 4.9) => {
    for (let a = from + j(0, 5); a < to; a += step + j(-2, 2)) item("lamp", a, side * at, { rot: side > 0 ? 0 : Math.PI });
  };
  const benches = (side, list, at) => list.forEach((a) => item("bench", a, side * at, { rot: side > 0 ? Math.PI : 0 }));
  const flags = (a, u) => out.flags.push({ a, u });
  // Monument régional (cubes et sphères instanciés) ; null si la ville n'en a pas pour ce gabarit.
  const own = CITY_LANDMARKS[city.id];
  const monument = (type, a, u) => (type ? landmark(type, item, a, u) : null);
  // Route prolongée, trottoirs et ombre douce au pied des façades (bandes plus sombres que le pavage).
  surface("asphalt", -2, ROAD, -3.6, 3.6);
  surface("walk", -2, ROAD, 3.6, 7.5);
  surface("walk", -2, ROAD, -7.5, -3.6);

  if (kind === "quay") {
    // Quai historique : eau d'un côté (bateaux, bollards, arbres d'alignement, pont au loin), façades étroites en rang de l'autre.
    const s = W || -1;
    surface("quay", -2, ROAD, s * 7.5, s * 13);
    surface("water", -10, ROAD + 40, s * 13, s * 70, { y: -1.1 });
    item("box", ROAD / 2, s * 13, { y: 0.12, w: 0.6, h: 0.3, d: ROAD + 10, color: 0x8d877c, rot: 0 }); // arête du quai
    for (let a = 4; a < ROAD; a += j(9, 14)) item("box", a, s * 12.4, { y: 0.35, w: 0.32, h: 0.7, d: 0.32, color: 0x2e3439 });
    for (const a of [24, 58, 97, 140]) {
      const L = j(9, 15), c = pick([0x2f5d7d, 0x8b2f2a, 0xe8e2d2, 0x2f4f3f]);
      item("box", a, s * 16.5, { y: 0.25, w: 3, h: 1.1, d: L, color: c }); // coque (l'eau est posée au niveau du sol)
      item("box", a + 1, s * 16.5, { y: 1.15, w: 2.1, h: 0.9, d: L * 0.4, color: 0xf2efe6 });
    }
    for (let a = 6; a < ROAD; a += j(11, 15)) if (R() > 0.15) tree(a, s * 9.8);
    benches(s, [15, 47, 88], 8.3);
    item("box", 128, s * 40, { y: 1.4, w: 54, h: 1.2, d: 7, color: 0x9b968c }); // pont en travers du bassin
    for (const x of [-18, 0, 18]) item("box", 128, s * 40 + x, { y: 0.1, w: 2.4, h: 2.8, d: 6, color: 0x8a857b });
    row(-s, -6, ROAD - 40, 3, [0.2, 1.2], { width: [8.5, 11.5], type: "H2", jitter: 1.2, skip: 0.08 });
    lamps(-s, 0, ROAD, 18);
    out.bay = { a: 10, u: -s * 5.4 };
    out.focus = { a: 75, u: s * 22, y: 6 };
    flags(30, s * 11.4);
    // Rive opposée : silhouette de la ville (basilique, hôtel de ville, église).
    monument(own || "church", 122, s * (own === "basilica" ? 104 : 86));
  } else if (kind === "seafront") {
    // Boulevard maritime : promenade, plage ou port, palmiers ; hôtels et terrasses de l'autre côté.
    const s = W || -1;
    surface("promenade", -2, ROAD, s * 7.5, s * 17);
    surface("sand", -6, ROAD + 30, s * 17, s * 30, { y: -0.35 });
    surface("water", -20, ROAD + 80, s * 30, s * 420, { y: -0.75 });
    for (let a = 3; a < ROAD; a += j(10, 13)) {
      tree(a, s * 10.5, city.region === "mediterranean" ? "palm" : pick(species));
      if (R() < 0.7) surface("lawn", a + 2.5, a + 7.5, s * 9.6, s * 11.6); // massifs fleuris entre les palmiers
    }
    for (let a = 8; a < ROAD; a += j(14, 18)) item("bench", a, s * 14, { rot: s > 0 ? 0 : Math.PI });
    lamps(s, 0, ROAD, 20, 9.2);
    for (const a of [40, 85, 150]) {
      item("box", a, s * j(70, 140), { y: 0.2, w: 2.2, h: 0.8, d: 7, color: 0xf4f1ea });
      item("box", a, s * j(70, 140), { y: 3, w: 0.12, h: 5.5, d: 3.5, color: 0xffffff });
    }
    row(-s, -4, ROAD - 10, 5, [1, 4], { type: "H1", jitter: 3, skip: 0.1 });
    for (const a of [12, 33, 64]) {
      // Terrasse de café : tables et parasols devant les hôtels.
      const shade = pick([0xf3ece0, 0x2c5d8a, 0xc8573b, 0x3f6f4f]);
      for (let i = 0; i < 4; i++) {
        item("box", a + i * 2.8, -s * 9.4, { y: 0.37, w: 0.7, h: 0.05, d: 0.7, color: 0xd9d4c8 });
        item("box", a + i * 2.8, -s * 9.4, { y: 0.18, w: 0.08, h: 0.36, d: 0.08, color: 0x3a3a3a });
        item("box", a + i * 2.8, -s * 9.4, { y: 1.25, w: 0.06, h: 2.5, d: 0.06, color: 0xd8d8d8 }); // mât du parasol
        item("box", a + i * 2.8, -s * 9.4, { y: 2.45, w: 2.3, h: 0.08, d: 2.3, color: shade, rot: 0.785 });
      }
    }
    out.bay = { a: 9, u: -s * 5.4 };
    out.focus = { a: 80, u: s * 40, y: 4 };
    flags(18, s * 16);
    // Sanctuaire sur la colline, flèches derrière les hôtels, volcan de l'autre côté de la baie.
    if (own === "hilltop") monument(own, 200, -s * 95);
    else if (own === "volcano") monument(own, 320, s * 300);
    else if (own) monument(own, 150, -s * 62);
  } else if (kind === "monument") {
    // Place monumentale : perspective ouverte, façades reculées et décalées, allées d'arbres, monument hors de l'axe.
    const lm = own || "column", side = R() < 0.5 ? -1 : 1;
    surface("plaza", 18, 105, side * 7.5, side * 46);
    surface("lawn", 34, 92, -side * 9, -side * 24);
    for (let a = 4; a < ROAD; a += 12) {
      tree(a, -side * 8.6, "plane");
      if (a > 105) tree(a, side * 8.6, "plane"); // route finale : premier plan dégagé vers le monument
    }
    const mx = 62, mu = side * 27, info = monument(lm, mx, mu);
    // Parterres et mail planté : la place reste ouverte sans grande surface minérale vide.
    for (const [a0, a1] of [[20, 50], [74, 104]]) {
      surface("lawn", a0, a1, side * 34, side * 43);
      for (let a = a0 + 3; a < a1; a += 9) tree(a, side * 45, "plane");
    }
    surface("lawn", 20, 32, side * 12, side * 18);
    surface("lawn", 92, 104, side * 12, side * 18);
    item("basin", 38, side * 20, {});
    benches(side, [30, 46, 78, 94], 12);
    for (const a of [22, 100]) item("lamp", a, side * 9.5, { rot: side > 0 ? 0 : Math.PI });
    row(-side, -4, ROAD - 10, 18, [3, 7], { type: "H1", jitter: 5, skip: 0.15 });
    row(side, 106, ROAD, 10, [2, 6], { type: "H1", jitter: 4 });
    block(-2, side * 50, { type: "H1", width: 26, turn: -side * Math.PI / 2 }); // fond de place, décalé
    lamps(-side, 0, ROAD, 22);
    out.bay = { a: 8, u: 5.4 * -side };
    out.focus = { a: mx, u: mu, y: Math.min(18, info.y) };
    flags(mx - 14, mu - side * 6);
  } else if (kind === "modern") {
    // Quartier contemporain : esplanade, bassin miroir, pelouses en gradins, tours en arrière-plan, abri de tram.
    const side = W || (R() < 0.5 ? -1 : 1);
    surface("plaza", 6, 90, side * 7.5, side * 30);
    surface("pool", 26, 58, side * 13, side * 19, { y: 0.06 });
    surface("lawn", 8, 22, side * 12, side * 28);
    surface("lawn", 62, 90, side * 10, side * 28);
    surface("lawn", 92, ROAD, side * 9, side * 30);
    surface("lawn", -4, ROAD, -side * 9, -side * 13.5); // jardins devant les immeubles
    if (W) surface("water", -10, ROAD + 60, side * 30, side * 200, { y: -0.9 });
    else surface("lawn", 6, ROAD, side * 30, side * 46);
    // Pavillon vitré à toit débordant (au lieu d'un mur plein).
    item("box", 44, side * 24.5, { y: 2.1, w: 7, h: 4.2, d: 18, color: 0x9fb8c2 });
    item("box", 44, side * 24.5, { y: 4.45, w: 9.5, h: 0.5, d: 22, color: 0xf2f2ee, rot: 0.06 });
    for (let i = 0; i < 8; i++) tree(66 + (i % 4) * 7, side * (13 + Math.floor(i / 4) * 9), pick(species));
    for (let a = 12; a < 22; a += 5) tree(a, side * 20, pick(species));
    for (let a = 96; a < ROAD; a += j(12, 18)) tree(a, side * j(12, 26), pick(species));
    item("box", 16, -side * 5.6, { y: 1.3, w: 1.4, h: 2.6, d: 7, color: 0x9fb4bd }); // abri de tram vitré
    item("box", 16, -side * 5.6, { y: 2.7, w: 1.8, h: 0.15, d: 7.6, color: 0x3a4248 });
    benches(side, [20, 32, 52], 12);
    row(-side, -4, ROAD, 7, [3, 8], { type: pick(["C1", "C3", "M1"]), jitter: 4, floors: undefined });
    for (const [a, u, f] of [[120, -side * 40, 18], [150, -side * 26, 24], [175, W ? -side * 64 : side * 40, 15], [205, -side * 52, 30]])
      block(a, u, { type: "C1", floors: f, width: j(18, 24), depth: j(16, 22), turn: 0 });
    lamps(side, 0, 100, 18, 8);
    out.bay = { a: 9, u: -side * 5.4 };
    out.focus = { a: 60, u: side * 22, y: 7 };
    flags(10, side * 9);
  } else if (kind === "oldtown") {
    // Centre historique : rue qui s'incurve doucement, maisons à hauts toits serrées, petite place irrégulière, clocher.
    const side = R() < 0.5 ? -1 : 1;
    surface("plaza", 14, 48, side * 7.5, side * 26);
    row(-side, -6, ROAD - 40, 2, [0, 0.8], { type: pick(["H2", "R3"]), width: [9, 12.5], jitter: 1.2, skip: 0.05, facade: "halftimber" });
    row(side, -6, 12, 2, [0, 1], { type: "H2", width: [9, 12], jitter: 1, facade: "halftimber" });
    row(side, 50, ROAD - 50, 2, [0, 1], { type: "H2", width: [9, 12.5], jitter: 1.4, facade: "halftimber" });
    item("basin", 30, side * 17, {});
    tree(22, side * 22, pick(species));
    for (let i = 0; i < 5; i++) {
      item("box", 36 + i * 2.4, side * 10.5, { y: 0.38, w: 0.75, h: 0.75, d: 0.75, color: 0x3a3330 });
      item("box", 36 + i * 2.4, side * 10.5, { y: 2.25, w: 2, h: 0.1, d: 2, color: 0x7a2c26 });
    }
    // Clocher hors de l'axe, au bout de la rue (cathédrale ou tours jumelles des villes qui en ont).
    if (own === "cathedral" || own === "twin") monument(own, 150, side * 22);
    else {
      item("box", 150, side * 16, { y: 14, w: 7, h: 28, d: 7, color: 0xc9b9a0 });
      item("box", 150, side * 16, { y: 29, w: 7.6, h: 1.2, d: 7.6, color: 0xb8a88f });
      item("box", 150, side * 16, { y: 31.5, w: 4.6, h: 4, d: 4.6, color: 0x7d6a58 });
      for (let i = 0; i < 4; i++) item("box", 150, side * 16, { y: 34.5 + i * 2, w: 4 - i * 0.9, h: 2, d: 4 - i * 0.9, color: 0x4d5b55 });
      item("box", 150, side * 16, { y: 42.6, w: 0.3, h: 1.2, d: 0.3, color: 0xd9b04c });
    }
    benches(side, [20, 44], 24);
    lamps(side, 0, ROAD, 14, 4.6);
    out.bay = { a: 7, u: -side * 5.2 };
    out.focus = { a: 110, u: side * 10, y: 12 };
    flags(16, side * 8);
  } else {
    // Panorama naturel : belvédère sur la droite, lac ou vallée à gauche, chalets épars, conifères ; la route file au loin.
    const s = W || -1;
    surface("meadow", -2, ROAD, s * 7.5, s * 70);
    surface("meadow", -2, ROAD, -s * 7.5, -s * 60);
    if (W) surface("water", 20, ROAD + 120, s * 30, s * 260, { y: -1.6 });
    surface("walk", 4, 30, -s * 7.5, -s * 14); // belvédère
    item("box", 17, -s * 14, { y: 1, w: 0.08, h: 0.08, d: 26, color: 0x6b5238 }); // garde-corps : main courante et poteaux
    for (let a = 4; a <= 30; a += 2.6) item("box", a, -s * 14, { y: 0.5, w: 0.1, h: 1, d: 0.1, color: 0x5b4632 });
    benches(-s, [10, 22], 13);
    for (const [a, u] of [[50, -s * 26], [86, -s * 34], [120, -s * 22], [62, W ? -s * 48 : s * 40]])
      block(a, u, { type: "R3", floors: 2, width: j(10, 13), depth: j(9, 11), color: pick([0xf3efe6, 0xe9e1d0]), turn: (R() - 0.5) * 0.8 });
    for (let i = 0; i < 26; i++) {
      const near = R() < 0.6, a = j(10, ROAD), u = (near ? -s : s) * j(12, near || !W ? 55 : 26); // rien dans le lac
      if (Math.abs(u) > 18 || a > 34) tree(a, u, pick(["fir", "fir", "pine", "linden"]));
    }
    out.bay = { a: 12, u: -s * 6.2 };
    out.focus = { a: 140, u: s * 60, y: 20 };
    if (own === "jet" && W) monument(own, 150, s * 95);
    else if (own) monument(own, 185, -s * 70);
    flags(8, -s * 12);
  }
  // Baie d'arrêt du côté de la circulation (droite, ou gauche au Royaume-Uni et en Irlande : city.drive === "left") :
  // encoche d'asphalte dans le trottoir, bordures de part et d'autre.
  const D = city.drive === "left" ? -1 : 1;
  const bay = (out.bay = { a: out.bay.a, u: D * 4.8 }), inBay = (a, u) => a > bay.a - 9 && a < bay.a + 9 && D * u > 3 && D * u < 7.8;
  out.drive = D > 0 ? "right" : "left";
  out.items = out.items.filter((i) => !inBay(i.a, i.u));
  // Couloir de la caméra d'arrivée (derrière et au-dessus de la baie) : aucun arbre ne masque la destination.
  out.trees = out.trees.filter((t) => !inBay(t.a, t.u) && !(t.a > -14 && t.a < 26 && D * t.u > 3 && D * t.u < 13));
  surface("bay", bay.a - 7, bay.a + 7, D * 3.6, D * 6.2);
  for (const [a0, a1, u] of [[-2, ROAD, -D * 3.72], [-2, bay.a - 7, D * 3.72], [bay.a + 7, ROAD, D * 3.72], [bay.a - 7, bay.a + 7, D * 6.32]])
    item("box", (a0 + a1) / 2, u, { y: 0.08, w: 0.24, h: 0.16, d: a1 - a0, color: 0xb9b5ac }); // bordures
  // Voitures garées le long des façades (jamais sur la chaussée prolongée), hors du belvédère et de la baie d'arrêt.
  if (kind !== "panorama")
    for (let a = 30; a < ROAD - 20; a += j(9, 16))
      if (R() < 0.45 && !inBay(a, 5.1)) out.cars.push({ a, u: (R() < 0.5 ? -1 : 1) * 5.1, seed: Math.floor(R() * 1e6) });
  out.cars = out.cars.filter((c) => !out.surfaces.some((s) => ["quay", "promenade", "plaza", "pool"].includes(s.kind) && c.a > s.a0 && c.a < s.a1 && c.u > s.u0 && c.u < s.u1));
  return out;
}

/* Contrôle commun aux six gabarits (tests) : axe libre, route prolongée, pas de bâtiment sur l'eau. */
export function checkArrival(c) {
  const issues = [];
  if (!c.surfaces.some((s) => s.kind === "asphalt" && s.a1 >= ROAD)) issues.push("route non prolongée");
  // Emprise latérale : profondeur pour un bâtiment tourné vers la rue, largeur sinon.
  const half = (b) => (Math.abs(Math.abs(b.turn) - Math.PI / 2) < 0.3 ? b.depth : Math.abs(b.turn) < 0.5 ? b.width : Math.max(b.width, b.depth)) / 2;
  for (const b of c.blocks) if (Math.abs(b.u) - half(b) < AXIS - 1.2 && Math.abs(b.u) < 60) issues.push(`bâtiment sur l'axe (a ${b.a.toFixed(0)}, u ${b.u.toFixed(1)})`);
  for (const i of c.items) if (Math.abs(i.u) < 3.6 && i.a > 0) issues.push(`objet sur la chaussée (${i.kind} a ${i.a.toFixed(0)})`);
  for (const b of c.blocks)
    for (const s of c.surfaces)
      if (s.kind === "water" && b.a > s.a0 && b.a < s.a1 && b.u > s.u0 && b.u < s.u1) issues.push(`bâtiment sur l'eau (a ${b.a.toFixed(0)})`);
  return issues;
}
