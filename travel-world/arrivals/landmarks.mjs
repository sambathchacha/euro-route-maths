/* Route finale · monuments régionaux des arrivées, composés uniquement de cubes et de sphères instanciés
 * (objets « box » et « tree » des gabarits : aucun appel de dessin ni ressource en plus). Silhouettes
 * reconnaissables, jamais de logo ni de reproduction fidèle. Repère : a le long de la route, u latéral
 * (w = largeur latérale, d = profondeur le long de la route, y = centre de hauteur). */

// Monument de la place (gabarit « monument ») et silhouette lointaine des autres gabarits, par ville.
export const CITY_LANDMARKS = {
  paris: "arch", madrid: "arch", bucarest: "arch", lisbonne: "arch",
  milan: "spires", rome: "arena", londres: "clocktower", berlin: "gate", athenes: "temple",
  bruxelles: "dome", budapest: "dome", vienne: "dome",
  lyon: "basilica", marseille: "hilltop", barcelone: "spires", naples: "volcano",
  stockholm: "redtower", hambourg: "church", copenhague: "church", amsterdam: "church", dublin: "church",
  strasbourg: "cathedral", prague: "twin", zurich: "twin", geneve: "jet",
};

const STONE = 0xe4dccb, MARBLE = 0xefe9dc, DOOR = 0x4f4236, GOLD = 0xd9b04c, COPPER = 0x6f9a8b, SLATE = 0x4d5b55;

/* Pile effilée (flèche, pinacle) : n niveaux de plus en plus étroits ; renvoie le sommet. */
function spire(put, a, u, y, w, h, n, color, tip = GOLD) {
  const step = h / n;
  for (let i = 0; i < n; i++) {
    const k = 1 - i / n;
    put("box", a, u, { y: y + step * (i + 0.5), w: w * k, h: step, d: w * k, color });
  }
  put("box", a, u, { y: y + h + 0.6, w: 0.35, h: 1.2, d: 0.35, color: tip });
  return y + h + 1.2;
}

/* Colline ou terre-plein qui porte un monument lointain (sphère aplatie, à moitié enterrée). */
function hill(put, a, u, w, h, color = 0x6f8a5a) {
  put("tree", a, u, { y: 0, w, h: h * 2, d: w * 0.9, color });
}

const BUILD = {
  // Arc de triomphe : piles à corniches, attique, ouverture sombre.
  arch(put, a, u) {
    for (const x of [-5.5, 5.5]) {
      put("box", a, u + x, { y: 8, w: 4.5, h: 16, d: 6, color: 0xd8d0bd });
      put("box", a, u + x, { y: 6.2, w: 4.8, h: 0.5, d: 6.3, color: 0xcfc6b0 });
    }
    put("box", a, u, { y: 17.5, w: 15.5, h: 4, d: 6.4, color: 0xd2c9b4 });
    put("box", a, u, { y: 19.8, w: 16, h: 0.6, d: 6.8, color: 0xc8bfa9 });
    put("box", a, u, { y: 21, w: 14, h: 1.8, d: 5.8, color: 0xd8d0bd });
    put("box", a, u, { y: 15.2, w: 6.6, h: 0.7, d: 6.1, color: 0xbfb6a0 }); // clef de voûte
    return { y: 12, top: 22 };
  },
  // Colonne commémorative sur piédestal (place sans monument propre).
  column(put, a, u) {
    put("box", a, u, { y: 1.5, w: 6, h: 3, d: 6, color: 0xbfb8a8 });
    put("box", a, u, { y: 13, w: 2.2, h: 20, d: 2.2, color: 0xd6cfbf });
    put("box", a, u, { y: 23.4, w: 3, h: 0.8, d: 3, color: 0xc9c1b0 });
    put("box", a, u, { y: 25, w: 1.4, h: 2.4, d: 1.4, color: 0x5d6b5f });
    return { y: 10, top: 26 };
  },
  // Cathédrale gothique de marbre blanc : façade à gradins, pinacles, flèche dorée.
  spires(put, a, u) {
    put("box", a + 13, u, { y: 9, w: 22, h: 18, d: 26, color: 0xe4ddcf }); // nef
    put("box", a, u, { y: 11, w: 30, h: 22, d: 12, color: MARBLE });
    put("box", a, u, { y: 24.5, w: 18, h: 5, d: 11, color: MARBLE });
    put("box", a, u, { y: 28.5, w: 8, h: 3, d: 10, color: MARBLE });
    for (const x of [-14.2, -8.5, -3, 3, 8.5, 14.2]) spire(put, a - 5.6, u + x, Math.abs(x) > 10 ? 22 : 27, 1.3, 7, 3, MARBLE, MARBLE);
    for (const x of [-8, 0, 8]) put("box", a - 6.05, u + x, { y: 3.2, w: x ? 2.6 : 3.4, h: x ? 6.4 : 8, d: 0.2, color: DOOR });
    put("box", a + 12, u, { y: 24, w: 4, h: 12, d: 4, color: MARBLE }); // tambour de la flèche
    spire(put, a + 12, u, 30, 3, 14, 4, MARBLE);
    return { y: 18, top: 45 };
  },
  // Amphithéâtre elliptique : seize travées à deux rangs d'arcades, un côté plus bas (ruine).
  arena(put, a, u) {
    const N = 16;
    for (let i = 0; i < N; i++) {
      const t = (i / N) * Math.PI * 2, ca = Math.cos(t), su = Math.sin(t);
      const h = su > 0.3 ? 13 : 18, rot = -t;
      put("box", a + 16 * ca, u + 13 * su, { y: h / 2, w: 6.6, h, d: 1.6, color: 0xd8c3a0, rot });
      for (const [y, hh] of [[3.2, 4.6], [9, 3.6]])
        put("box", a + 16.9 * ca, u + 13.8 * su, { y, w: 3, h: hh, d: 0.3, color: 0x6c5a45, rot });
    }
    put("tree", a, u, { y: 0.2, w: 24, h: 1, d: 28, color: 0xb59b78 }); // arène sablée
    return { y: 9, top: 18 };
  },
  // Tour de l'horloge néogothique et palais voisin.
  clocktower(put, a, u, s) {
    const tone = 0xcbb68c;
    put("box", a + 13, u + s * 9, { y: 8, w: 12, h: 16, d: 30, color: tone });
    for (let i = 0; i < 6; i++) put("box", a + 1 + i * 5, u + s * 9, { y: 17.5, w: 1.2, h: 3, d: 1.2, color: tone });
    put("box", a, u, { y: 20, w: 6, h: 40, d: 6, color: tone });
    put("box", a, u, { y: 42.5, w: 7, h: 5, d: 7, color: 0xd6c39a });
    for (const [da, du, w, d] of [[-3.58, 0, 4, 0.15], [3.58, 0, 4, 0.15], [0, -3.58, 0.15, 4], [0, 3.58, 0.15, 4]])
      put("box", a + da, u + du, { y: 42.5, w, h: 4, d, color: 0xf5f0de });
    put("box", a - 3.7, u, { y: 42.9, w: 0.25, h: 1.6, d: 0.1, color: 0x222222 });
    put("box", a - 3.7, u + 0.5, { y: 42.5, w: 1.1, h: 0.22, d: 0.1, color: 0x222222 });
    put("box", a, u, { y: 46.5, w: 6, h: 3, d: 6, color: 0xb59e74 });
    for (const [da, du] of [[-2.6, -2.6], [-2.6, 2.6], [2.6, -2.6], [2.6, 2.6]]) put("box", a + da, u + du, { y: 49.5, w: 0.7, h: 3, d: 0.7, color: tone });
    spire(put, a, u, 48, 4.6, 8, 4, SLATE);
    return { y: 24, top: 57 };
  },
  // Porte à colonnade et quadrige.
  gate(put, a, u) {
    const tone = 0xdccfae;
    for (const x of [-10, -6, -2, 2, 6, 10])
      for (const da of [0, 5]) put("box", a + da, u + x, { y: 6.5, w: 1.6, h: 13, d: 1.6, color: tone });
    put("box", a + 2.5, u, { y: 14, w: 24, h: 2, d: 7.5, color: tone });
    put("box", a + 2.5, u, { y: 16, w: 14, h: 2, d: 6, color: tone });
    put("box", a + 2.5, u, { y: 18.2, w: 4, h: 2.4, d: 2.5, color: 0x3f5f55 });
    for (const x of [-14.5, 14.5]) put("box", a + 2.5, u + x, { y: 5, w: 4, h: 10, d: 6, color: tone });
    return { y: 10, top: 20 };
  },
  // Temple dorique sur trois degrés.
  temple(put, a, u) {
    const tone = 0xeae3d2;
    for (const [y, w, d] of [[0.4, 18, 36], [1.2, 17, 35], [2, 16, 34]]) put("box", a, u, { y, w, h: 0.8, d, color: 0xddd5c2 });
    put("box", a, u, { y: 7.2, w: 9.5, h: 9.6, d: 25, color: 0xd5cab3 });
    for (let da = -16; da <= 16; da += 4) for (const x of [-7.2, 7.2]) put("box", a + da, u + x, { y: 7.4, w: 1.1, h: 10, d: 1.1, color: tone });
    for (const x of [-3.6, 0, 3.6]) for (const da of [-16, 16]) put("box", a + da, u + x, { y: 7.4, w: 1.1, h: 10, d: 1.1, color: tone });
    put("box", a, u, { y: 13.2, w: 16, h: 1.6, d: 34, color: tone });
    put("box", a, u, { y: 14.5, w: 12, h: 1, d: 34, color: 0xe2dac7 });
    put("box", a, u, { y: 15.5, w: 7, h: 1, d: 34, color: 0xe2dac7 });
    put("box", a, u, { y: 16.3, w: 2.5, h: 0.6, d: 34, color: 0xe2dac7 });
    return { y: 9, top: 17 };
  },
  // Palais à coupole : portique, tambour à colonnes, coupole de cuivre, lanterne dorée.
  dome(put, a, u) {
    put("box", a, u, { y: 6, w: 24, h: 12, d: 18, color: STONE });
    put("box", a, u, { y: 12.3, w: 25, h: 0.6, d: 19, color: 0xd5ccb8 });
    for (const rot of [0, Math.PI / 4]) put("box", a, u, { y: 15.5, w: 9, h: 6, d: 9, color: 0xddd3c0, rot });
    for (let i = 0; i < 8; i++) {
      const t = (i / 8) * Math.PI * 2 + Math.PI / 8;
      put("box", a + 5.3 * Math.cos(t), u + 5.3 * Math.sin(t), { y: 15.5, w: 0.6, h: 6, d: 0.6, color: 0xf0ebe0 });
    }
    put("tree", a, u, { y: 19.2, w: 11, h: 9, d: 11, color: COPPER });
    put("box", a, u, { y: 24.4, w: 1.4, h: 2.4, d: 1.4, color: 0xdedad0 });
    put("tree", a, u, { y: 26, w: 1.2, h: 1.2, d: 1.2, color: GOLD });
    for (let x = -5; x <= 5; x += 2) put("box", a - 10, u + x, { y: 4.5, w: 0.9, h: 9, d: 0.9, color: 0xf2eee4 });
    put("box", a - 10, u, { y: 9.5, w: 12, h: 1, d: 2.5, color: 0xd5ccb8 });
    put("box", a - 10, u, { y: 10.5, w: 7, h: 1, d: 2.2, color: 0xd5ccb8 });
    return { y: 14, top: 27 };
  },
  // Basilique blanche à quatre tours sur sa colline (rive opposée).
  basilica(put, a, u) {
    hill(put, a, u, 70, 18);
    put("box", a, u, { y: 21, w: 10, h: 8, d: 22, color: 0xece6d8 });
    for (const da of [-10, 10]) for (const x of [-4.6, 4.6]) put("box", a + da, u + x, { y: 24, w: 2.6, h: 14, d: 2.6, color: 0xe6e0d0 });
    put("tree", a + 4, u, { y: 26, w: 5, h: 5, d: 5, color: 0xd6d0c2 });
    return { y: 24, top: 32 };
  },
  // Sanctuaire au sommet d'un piton, clocher et statue dorée.
  hilltop(put, a, u) {
    hill(put, a, u, 60, 26, 0x8a8a6a);
    put("box", a, u, { y: 29, w: 7, h: 6, d: 14, color: 0xd9cdb6 });
    put("box", a - 5, u, { y: 33, w: 4, h: 14, d: 4, color: 0xd9cdb6 });
    put("box", a - 5, u, { y: 41, w: 1.4, h: 2.5, d: 1.4, color: GOLD });
    return { y: 30, top: 43 };
  },
  // Volcan lointain de l'autre côté de la baie.
  volcano(put, a, u) {
    put("tree", a, u, { y: 0, w: 220, h: 120, d: 180, color: 0x7d7466 });
    put("tree", a, u, { y: 52, w: 40, h: 14, d: 34, color: 0x6a625a });
    return { y: 40, top: 60 };
  },
  // Hôtel de ville de brique : longue halle et tour à couronnes dorées.
  redtower(put, a, u) {
    const brick = 0xa5573e;
    put("box", a, u, { y: 0.3, w: 46, h: 1.2, d: 80, color: 0x6f8a5a }); // terre-plein de la rive
    put("box", a + 8, u, { y: 8, w: 16, h: 16, d: 34, color: brick });
    for (let i = 0; i < 7; i++) put("box", a - 8 + i * 5, u - 8.1, { y: 7, w: 0.2, h: 5, d: 2, color: 0x3d2a22 });
    put("box", a - 8, u, { y: 22, w: 7, h: 44, d: 7, color: brick });
    put("box", a - 8, u, { y: 45, w: 7.6, h: 2, d: 7.6, color: 0x8e4a35 });
    spire(put, a - 8, u, 46, 3, 5, 2, 0x4f7f6c);
    for (const x of [-1, 0, 1]) put("box", a - 8, u + x, { y: 52.5, w: 0.5, h: 0.8, d: 0.5, color: GOLD });
    return { y: 24, top: 53 };
  },
  // Église de quartier : nef, clocher et flèche d'ardoise (silhouette lointaine générique).
  church(put, a, u) {
    put("box", a, u, { y: 0.3, w: 36, h: 1.2, d: 50, color: 0x6f8a5a });
    put("box", a + 8, u, { y: 6, w: 10, h: 12, d: 22, color: 0xd8cfbe });
    put("box", a - 6, u, { y: 11, w: 6, h: 22, d: 6, color: 0xd2c7b2 });
    spire(put, a - 6, u, 22, 5, 14, 4, 0x4f7f6c);
    return { y: 16, top: 37 };
  },
  // Cathédrale de grès rose : façade haute, tour unique à flèche ajourée.
  cathedral(put, a, u) {
    const rose = 0xc49a8a;
    put("box", a + 12, u, { y: 10, w: 16, h: 20, d: 30, color: 0xbb9282 });
    put("box", a, u, { y: 14, w: 20, h: 28, d: 8, color: rose });
    put("box", a - 4.05, u, { y: 18, w: 5, h: 5, d: 0.2, color: 0x6e4c46 }); // rosace
    for (const x of [-6, 0, 6]) put("box", a - 4.05, u + x, { y: 4, w: x ? 2.4 : 3.2, h: x ? 7 : 8.5, d: 0.2, color: DOOR });
    put("box", a, u - 5, { y: 34, w: 7, h: 12, d: 7, color: rose });
    spire(put, a, u - 5, 40, 5, 22, 5, rose, rose);
    return { y: 20, top: 63 };
  },
  // Deux tours jumelles à flèches sombres.
  twin(put, a, u) {
    put("box", a + 6, u, { y: 8, w: 16, h: 16, d: 18, color: 0xd8cfbe });
    for (const x of [-5, 5]) {
      put("box", a - 2, u + x, { y: 12, w: 5, h: 24, d: 5, color: 0xd2c7b2 });
      spire(put, a - 2, u + x, 24, 4.5, 10, 4, 0x3b3f44);
    }
    return { y: 16, top: 35 };
  },
  // Jet d'eau du lac.
  jet(put, a, u) {
    put("box", a, u, { y: 35, w: 0.9, h: 70, d: 0.9, color: 0xf4f8fa });
    put("tree", a, u, { y: 68, w: 7, h: 10, d: 7, color: 0xf2f6f8 });
    put("tree", a + 3, u, { y: 4, w: 14, h: 4, d: 10, color: 0xe8f0f4 });
    return { y: 30, top: 73 };
  },
};
export const LANDMARK_KINDS = Object.keys(BUILD);

/* Ajoute le monument « type » en (a, u) ; s = côté (signe de u) pour les pièces décalées. Renvoie { y, top }. */
// Échelle propre (le cadrage de l'arrivée doit montrer le monument entier).
const SCALE = { clocktower: 0.72 };
export function landmark(type, put, a, u, s = Math.sign(u) || 1) {
  const k = SCALE[type] ?? 1;
  const at = k === 1 ? put : (kind, x, z, o) => put(kind, a + (x - a) * k, u + (z - u) * k, { ...o, y: o.y * k, w: o.w * k, h: o.h * k, d: o.d * k });
  const r = (BUILD[type] || BUILD.church)(at, a, u, s);
  return { y: r.y * k, top: r.top * k };
}
