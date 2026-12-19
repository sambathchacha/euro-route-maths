/* V9.1 · aéroports modulaires fictifs, habillés par profil régional.
 * Repère local : seuil de piste en (0, 0, 0), piste vers l'avant (−z), u = x à droite, sol à y = 0.
 * Tout ce qui est construit à droite de la piste (u > 60) ou à gauche au-delà de 160 : rien sous la trajectoire.
 * Regroupement : 1 appel pour le béton et les bâtiments, 1 pour la piste marquée, 1 pour les vitrages,
 * 1 pour le balisage (Low : 2 appels, vitrages fusionnés et balisage omis). */
import { builder } from './build.mjs';
import { paint, hex } from './textures.mjs';
import { rng } from './geo.mjs';
import { RUNWAY } from './track.mjs';

const W = 24; // largeur de piste (≈ 48 m)
const designator = (heading) => {
  const n = Math.round((((heading % 360) + 360) % 360) / 10) % 36;
  return n || 36;
};

/* Piste : 128 × 4096 px pour 24 × 1300 unités. Haut de l'image = extrémité opposée au seuil. */
function runwayTexture(T, heading) {
  const near = designator(heading),
    far = designator(heading + 180);
  const img = paint(128, 4096, (c, w, h) => {
    const px = w / W,
      py = h / RUNWAY;
    const Y = (dv) => h - dv * py; // dv depuis le seuil → ordonnée
    c.fillStyle = '#41464d';
    c.fillRect(0, 0, w, h);
    const r = rng(7);
    for (let i = 0; i < 9000; i++) {
      const g = 50 + r() * 40;
      c.fillStyle = `rgba(${g},${g},${g + 4},0.35)`;
      c.fillRect(r() * w, r() * h, 1 + r() * 2, 1 + r() * 3);
    }
    // Traces de gomme dans les zones de toucher des roues.
    for (const [a, b] of [
      [60, 420],
      [RUNWAY - 420, RUNWAY - 60],
    ])
      for (let i = 0; i < 260; i++) {
        const dv = a + r() * (b - a),
          x = w / 2 + (r() < 0.5 ? -1 : 1) * (2 + r() * 4) * px;
        c.fillStyle = 'rgba(20,22,25,0.22)';
        c.fillRect(x - px, Y(dv), px * (1 + r()), -py * (6 + r() * 20));
      }
    c.fillStyle = '#f4f4ee';
    // Bandes latérales.
    for (const x of [0.8, W - 1.3]) c.fillRect(x * px, 0, 0.5 * px, h);
    // Axe : tirets de 18 m… (en unités : 15 + 10).
    for (let dv = 52; dv < RUNWAY - 52; dv += 25) c.fillRect(w / 2 - 0.25 * px, Y(dv + 15), 0.5 * px, 15 * py);
    function end(flip, num) {
      c.save();
      if (flip) {
        c.translate(w, h);
        c.rotate(Math.PI);
      }
      // Seuil en touches de piano.
      for (let k = 0; k < 12; k++) {
        const x = 1.8 + k * 1.75 + (k >= 6 ? 0.9 : 0);
        c.fillRect(x * px, Y(19), 1.05 * px, 16 * py);
      }
      // Numéro de piste, lisible depuis l'approche.
      c.save();
      c.translate(w / 2, Y(24));
      c.scale(1, -(py * 20) / 110);
      c.scale(1, -1);
      c.font = 'bold 110px sans-serif';
      c.textAlign = 'center';
      c.textBaseline = 'bottom';
      c.fillText(String(num).padStart(2, '0'), 0, 0, w * 0.8);
      c.restore();
      // Zone de toucher (paires de barres) et points de visée.
      for (const [dv, n] of [
        [80, 3],
        [130, 2],
        [230, 2],
        [280, 1],
        [330, 1],
      ])
        for (const s of [-1, 1])
          for (let k = 0; k < n; k++) c.fillRect(w / 2 + s * (2 + k * 1.1) * px - (s < 0 ? 0.6 * px : 0), Y(dv + 11), 0.6 * px, 11 * py);
      for (const s of [-1, 1]) c.fillRect(w / 2 + s * 4.6 * px - (s < 0 ? 2.6 * px : 0), Y(178), 2.6 * px, 26 * py);
      c.restore();
    }
    end(false, near);
    end(true, far);
  });
  const t = new T.CanvasTexture(img);
  t.colorSpace = T.SRGBColorSpace;
  t.anisotropy = 8;
  return { texture: t, near, far };
}
/* Montants de façade vitrée : verre sombre, reflets du ciel et menuiseries. */
function glassTexture(T, frame) {
  const img = paint(256, 256, (c, w, h) => {
    const g = c.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#9ec3d8');
    g.addColorStop(0.45, '#3d6680');
    g.addColorStop(1, '#203a4d');
    c.fillStyle = g;
    c.fillRect(0, 0, w, h);
    c.fillStyle = hex(frame);
    for (let x = 0; x < w; x += 16) c.fillRect(x, 0, 3, h);
    for (let y = 0; y < h; y += 64) c.fillRect(0, y, w, 4);
  });
  const t = new T.CanvasTexture(img);
  t.colorSpace = T.SRGBColorSpace;
  return t;
}

const TREE = {
  broadleaf: (b, x, z, s, r) => {
    b.cyl(0x5b4632, x, 2.5 * s, z, 0.5 * s, 5 * s, 5);
    b.blob(r() < 0.5 ? 0x3f6b35 : 0x4d7a3a, x, 7 * s, z, 3.6 * s, 3.2 * s, 3.6 * s, 0);
  },
  conifer: (b, x, z, s, r) => {
    b.cyl(0x4b3a2a, x, 1.5 * s, z, 0.4 * s, 3 * s, 5);
    b.cone(r() < 0.5 ? 0x2c4f31 : 0x355a36, x, 7 * s, z, 2.6 * s, 10 * s, 6);
  },
  pine: (b, x, z, s) => {
    b.cyl(0x6b4a30, x, 4 * s, z, 0.4 * s, 8 * s, 5);
    b.blob(0x3c5f34, x, 9 * s, z, 3.4 * s, 1.8 * s, 3.4 * s, 0);
  },
  birch: (b, x, z, s) => {
    b.cyl(0xe8e4dc, x, 3 * s, z, 0.3 * s, 6 * s, 5);
    b.blob(0x7d9e4a, x, 7.5 * s, z, 2.2 * s, 3 * s, 2.2 * s, 0);
  },
  cypress: (b, x, z, s) => b.cone(0x2a4a2c, x, 5 * s, z, 1.2 * s, 11 * s, 6),
  olive: (b, x, z, s) => {
    b.cyl(0x6b5a44, x, 1.2 * s, z, 0.4 * s, 2.4 * s, 5);
    b.blob(0x7f8f62, x, 3.5 * s, z, 2.8 * s, 1.8 * s, 2.8 * s, 0);
  },
  palm: (b, x, z, s, r) => {
    const h = (8 + r() * 4) * s;
    b.cyl(0x8a7253, x, h / 2, z, 0.35 * s, h, 5, 0.8);
    b.blob(0x3f7a3a, x, h, z, 3.4 * s, 0.9 * s, 3.4 * s, 0);
  },
  acacia: (b, x, z, s) => {
    b.cyl(0x5e4a34, x, 2.5 * s, z, 0.4 * s, 5 * s, 5);
    b.blob(0x5f7a38, x, 5.6 * s, z, 4.6 * s, 1.1 * s, 4.6 * s, 0);
  },
  shrub: (b, x, z, s) => b.blob(0x7c8455, x, 1 * s, z, 1.8 * s, 1.2 * s, 1.8 * s, 0),
  tropical: (b, x, z, s, r) => {
    b.cyl(0x5b4632, x, 3 * s, z, 0.5 * s, 6 * s, 5);
    b.blob(r() < 0.5 ? 0x2e6a32 : 0x3b7d36, x, 8 * s, z, 4.4 * s, 3.6 * s, 4.4 * s, 0);
  },
};

/* Avion garé, nez vers le terminal (+x). Coordonnées du centre du fuselage. */
function parked(b, x, z, L, livery) {
  const r = L * 0.055,
    y = r + 1.6;
  b.cyl(0xf4f6f8, x, y, z, r, L * 0.86, 10, 1, 0, 0, Math.PI / 2);
  b.blob(0xf4f6f8, x + L * 0.43, y - r * 0.1, z, r * 1.6, r * 0.95, r, 1);
  b.cyl(0xf4f6f8, x - L * 0.47, y + r * 0.25, z, r * 0.7, L * 0.12, 8, 0.35, 0, 0, -Math.PI / 2);
  b.box(livery, x - L * 0.44, y + r * 2.2, z, L * 0.13, r * 3, 0.5);
  b.box(0xe4e8ec, x - L * 0.42, y + r * 0.3, z, L * 0.08, 0.3, L * 0.36);
  b.box(0xe4e8ec, x - L * 0.02, y - r * 0.5, z, L * 0.16, 0.35, L * 1.02);
  for (const s of [-1, 1]) {
    b.cyl(0xb9c0c8, x + L * 0.03, y - r * 1.3, z + s * L * 0.2, r * 0.55, L * 0.12, 8, 1, 0, 0, Math.PI / 2);
    b.box(0x22262b, x - L * 0.04, 0.9, z + s * r * 1.4, 1.2, 1.8, 0.8);
  }
  b.box(livery, x, y + r * 0.15, z, L * 0.7, r * 0.35, r * 2.04);
  b.box(0x22262b, x + L * 0.36, 0.9, z, 0.8, 1.8, 0.6);
}

/* Terminal selon l'architecture du profil. g = builder des vitrages (ou du béton sur Low). */
function terminal(b, g, P, x0, z0, z1) {
  const len = z0 - z1,
    zc = (z0 + z1) / 2,
    p = P.palette;
  const G = g === b ? 0x35586f : 0xffffff;
  const glassFront = (h, y = 0) => g.box(G, x0 + 0.3, y + h / 2, zc, 0.6, h, len - 6);
  switch (P.architecture) {
    case 'timber':
      b.box(p.facade, x0 + 26, 7, zc, 50, 14, len);
      glassFront(10, 1);
      b.add(b.protoBox(), p.roof, x0 + 14, 15.4, zc, 30, 1.2, len + 8, 0, 0, 0.14);
      b.add(b.protoBox(), p.roof, x0 + 38, 15.4, zc, 30, 1.2, len + 8, 0, 0, -0.14);
      for (let z = z1 + 10; z < z0 - 5; z += 12) b.box(p.frame, x0 - 0.4, 6, z, 0.8, 12, 0.6);
      break;
    case 'terrace':
      b.box(p.facade, x0 + 30, 6, zc, 60, 12, len);
      b.box(p.facade, x0 + 40, 15, zc, 40, 8, len * 0.8);
      glassFront(9, 1);
      g.box(G, x0 + 20.3, 15, zc, 0.6, 6, len * 0.8 - 6);
      b.box(p.roof, x0 + 10, 12.5, zc, 22, 0.8, len + 4);
      b.box(p.accent, x0 - 4, 9, zc, 8, 0.5, len * 0.9);
      break;
    case 'canopy':
      b.box(p.facade, x0 + 30, 6, zc, 60, 12, len);
      glassFront(11);
      for (let z = z1 + 30; z < z0; z += 60) {
        b.roof(p.roof, x0 + 30, 17, z, 64, 10, 58);
        b.cyl(p.frame, x0 - 4, 7, z - 29, 0.6, 14, 6);
      }
      break;
    case 'low':
      b.box(p.facade, x0 + 30, 4.5, zc, 60, 9, len);
      glassFront(7, 0.5);
      b.box(p.roof, x0 + 26, 9.6, zc, 72, 1, len + 10);
      for (let z = z1 + 4; z < z0 - 3; z += 6) b.box(p.frame, x0 - 1.6, 4.5, z, 0.4, 8, 2.2);
      break;
    case 'pavilion':
      b.box(p.facade, x0 + 30, 6, zc, 60, 12, len);
      glassFront(10, 1);
      for (let z = z1 + 45; z < z0; z += 90) {
        b.roof(p.roof, x0 + 30, 17, z, 80, 10, 92);
        b.box(p.facade, x0 + 30, 22.5, z, 34, 3, 40);
        b.roof(p.roof, x0 + 30, 27, z, 44, 8, 50);
        b.box(p.accent, x0 + 30, 31.5, z, 1, 3, 1);
      }
      break;
    case 'wave':
      b.box(p.facade, x0 + 30, 5, zc, 60, 10, len);
      glassFront(14);
      b.vault(p.roof, x0 + 30, 9, zc, 76, 12, len + 12);
      break;
    default:
      // Verre et béton : façade vitrée sur deux niveaux, toit plat débordant.
      b.box(p.facade, x0 + 30, 7, zc, 60, 14, len);
      glassFront(12, 1);
      b.box(p.roof, x0 + 28, 14.8, zc, 66, 1.4, len + 8);
      for (let z = z1 + 20; z < z0; z += 40) b.box(p.frame, x0 - 3, 7, z, 0.6, 14, 0.6);
  }
}

export function createAirport(T, { threshold, heading, profile: P, quality, seed = 1, parked: livery = [] }) {
  const low = quality === 'low',
    r = rng(seed),
    p = P.palette;
  const b = builder(T),
    g = low ? b : builder(T, true),
    L = builder(T);
  // Béton : accotements, voie de circulation parallèle, bretelles, aire de stationnement, raquettes.
  const asphalt = 0x5a5f66,
    concrete = 0x9a9d9c,
    yellow = 0xe8b923;
  b.box(asphalt, 0, 0.08, -RUNWAY / 2, W + 12, 0.16, RUNWAY + 40);
  b.box(0x5b6068, 0, 0.08, 30, W, 0.16, 60); // prolongement d'arrêt avant le seuil
  for (let k = 0; k < 5; k++) b.box(yellow, 0, 0.18, 10 + k * 10, W * 0.6, 0.04, 1.2);
  b.box(asphalt, 90, 0.1, -RUNWAY / 2 - 10, 14, 0.2, RUNWAY + 60);
  b.box(yellow, 90, 0.23, -RUNWAY / 2 - 10, 0.5, 0.04, RUNWAY + 40);
  for (const dv of [20, 330, 700, 1020, RUNWAY - 10]) {
    b.box(asphalt, 48, 0.1, -dv, 70, 0.2, 14);
    b.box(yellow, 48, 0.23, -dv, 66, 0.04, 0.5);
    // Panneaux de point d'attente (jaune et rouge), hors de la piste.
    b.box(0xc62828, 30, 1.4, -dv - 9, 0.4, 1.6, 3.2);
    b.box(yellow, 30, 1.4, -dv - 12.4, 0.4, 1.6, 3.2);
  }
  const A0 = 250,
    A1 = 1000;
  b.box(concrete, 230, 0.12, -(A0 + A1) / 2, 200, 0.24, A1 - A0);
  b.box(asphalt, 112, 0.11, -(A0 + A1) / 2, 30, 0.22, A1 - A0);
  // Postes de stationnement : lignes jaunes et avions garés, nez vers le terminal.
  const stands = [];
  for (let dv = A0 + 70; dv < A1 - 50; dv += 95) stands.push(dv);
  stands.forEach((dv, i) => {
    b.box(yellow, 285, 0.27, -dv, 90, 0.04, 0.5);
    const len = 34 + (i % 3) * 6,
      col = livery[i % Math.max(1, livery.length)] ?? [p.accent, 0xc0392b, 0x1e5aa8, 0x2e8b57][i % 4];
    if (i % 4 !== 3) {
      parked(b, 308 - len / 2, -dv, len, col);
      // Passerelle télescopique vers la porte avant gauche.
      b.add(b.protoBox(), 0xd0d4d6, 318.5, 4.2, -dv + 2.6, 23, 3, 3, 0, 0, 0);
      b.cyl(0x6b7378, 312, 2, -dv + 2.6, 0.5, 4, 6);
      // Véhicules de piste.
      const v = P.furniture.vehicles;
      b.box(v[i % v.length], 300 - len * 0.7, 1.2, -dv - 7, 4, 2.4, 2.2);
      b.box(v[(i + 1) % v.length], 300 - len * 0.25, 1.6, -dv + 9, 7, 3.2, 2.6);
      if (i % 2) b.box(0xf2f2f2, 300 - len * 0.5, 1.5, -dv - 12, 3, 1.4, 1.6);
    }
  });
  // Bus et convoyeurs à bagages le long de la voie de service.
  for (let k = 0; k < (low ? 3 : 7); k++) b.box(P.furniture.vehicles[k % 3], 150 + (k % 2) * 8, 1.7, -(A0 + 40 + k * 90), 5, 3.4, 12);
  // Terminal, parking et route d'accès côté ville (au-delà de u = 330).
  terminal(b, g, P, 330, -(A0 + 20), -(A1 - 20));
  b.box(0x4a4e54, 430, 0.1, -(A0 + A1) / 2, 50, 0.2, A1 - A0 - 40);
  for (let k = 0; k < (low ? 30 : 90); k++) {
    const c = [0xd8dde2, 0x2b3036, 0x8a1c1c, 0x1d4e89, 0xb9b9b0][k % 5];
    b.box(c, 412 + (k % 3) * 11 + r() * 2, 0.9, -(A0 + 40 + Math.floor(k / 3) * (low ? 22 : 7.5)), 4.2, 1.5, 2);
  }
  // Tour de contrôle.
  const tz = -(A1 + 60),
    tx = 360,
    th = P.architecture === 'low' ? 26 : 38;
  b.cyl(p.tower, tx, th / 2, tz, 3.2, th, 10, 0.85);
  b.cyl(p.frame, tx, th + 0.6, tz, 6.6, 1.2, 10);
  g.cyl(low ? 0x35586f : 0xffffff, tx, th + 3.8, tz, 6.2, 5.2, 10, 1.12);
  b.cyl(p.roof, tx, th + 7, tz, 7.4, 1.2, 10, 0.9);
  b.cyl(0xd9d9d9, tx, th + 10.5, tz, 0.15, 6, 4);
  b.box(p.facade, tx + 14, 5, tz, 24, 10, 20);
  // Hangars de maintenance.
  for (let k = 0; k < (low ? 2 : 3); k++) {
    const z = -(A1 + 140 + k * 75);
    b.box(concrete, 200, 0.12, z, 110, 0.24, 64);
    b.vault(k % 2 ? p.roof : 0xb9c0c4, 230, 0.2, z, 56, 20, 60);
    b.box(0x5d6670, 202.2, 8, z, 0.6, 14, 44);
  }
  // Dépôt de carburant et caserne de pompiers.
  for (let k = 0; k < 4; k++) b.cyl(0xe9ecee, 460 + (k % 2) * 16, 4, -(A1 + 140 + Math.floor(k / 2) * 18), 6, 8, 12);
  b.box(0xb3261e, 160, 4, -(A1 + 30), 30, 8, 18);
  // Équipements : radar, alignement de piste, manche à air.
  b.cyl(0xd0d3d6, -120, 7, -(RUNWAY * 0.55), 1, 14, 6);
  b.blob(0xf2f2f2, -120, 16, -(RUNWAY * 0.55), 4.5, 4.5, 4.5, 1);
  for (let k = -6; k <= 6; k++) b.box(0xd8d8d8, k * 3, 1.3, -(RUNWAY + 120), 0.4, 2.6, 0.4);
  b.box(0xc0c4c8, -45, 1.8, -180, 2, 3.6, 2);
  b.cyl(0x9aa0a6, -40, 4, -120, 0.15, 8, 4);
  b.cone(0xff6a00, -40, 7.6, -121.5, 0.7, 2.8, 6);
  // Clôtures d'enceinte.
  for (const x of [-220, 540]) {
    b.box(P.furniture.fence, x, 1.2, -RUNWAY / 2, 0.15, 2.4, RUNWAY + 1600);
    for (let dv = -800; dv < RUNWAY + 800; dv += 40) b.box(0x6d7378, x, 1.3, -dv, 0.3, 2.6, 0.3);
  }
  // Village voisin, côté gauche, loin de la trajectoire.
  const houses = low ? 26 : 70;
  for (let k = 0; k < houses; k++) {
    const x = -420 - r() * 300,
      z = -(150 + r() * 1100),
      w = 7 + r() * 6,
      d = 8 + r() * 6,
      hgt = 4 + r() * 3 + (r() < 0.15 ? 4 : 0);
    b.box(k % 3 ? p.facade : 0xe7e0d2, x, hgt / 2, z, w, hgt, d);
    if (P.architecture === 'canopy' || P.architecture === 'terrace' || P.architecture === 'low') b.box(p.roof, x, hgt + 0.3, z, w + 0.6, 0.6, d + 0.6);
    else b.roof(p.roof, x, hgt + 2.2, z, w + 1, 4.4, d + 1);
  }
  // Végétation régionale en lisière, hors du couloir d'approche.
  const trees = { low: 110, high: 240, ultra: 380 }[quality] || 240,
    kinds = P.vegetation.filter((k) => TREE[k]);
  for (let k = 0; k < trees; k++) {
    const left = r() < 0.55,
      x = left ? -160 - r() * 560 : 560 + r() * 340,
      z = -(-500 + r() * (RUNWAY + 1300));
    if (left && x < -400 && x > -740 && z < -130 && z > -1270 && r() < 0.8) continue; // laisse respirer le village
    TREE[kinds[k % kinds.length] || 'broadleaf'](b, x, z, 0.8 + r() * 0.7, r);
  }
  // Balisage lumineux.
  if (!low) {
    for (let dv = 0; dv <= RUNWAY; dv += 30)
      for (const s of [-1, 1]) L.box(dv === 0 ? 0x30ff6a : dv >= RUNWAY ? 0xff3030 : 0xfff6d8, s * (W / 2 + 0.8), 0.45, -dv, 0.7, 0.5, 0.7);
    for (let k = -5; k <= 5; k++) {
      L.box(0x30ff6a, k * 2.2, 0.45, 1, 0.7, 0.5, 0.7);
      L.box(0xff3030, k * 2.2, 0.45, -RUNWAY - 1, 0.7, 0.5, 0.7);
    }
    // Rampe d'approche (barrettes sur mâts) et PAPI à gauche.
    for (let dv = 30; dv <= 330; dv += 30) {
      b.box(0x555a60, 0, 0.6 + dv * 0.002, dv, 0.25, 1.2 + dv * 0.004, 0.25);
      L.box(0xfffbe8, 0, 1.3 + dv * 0.004, dv, dv === 150 ? 14 : 5, 0.5, 0.6);
    }
    for (let k = 0; k < 4; k++) L.box(k < 2 ? 0xff3a3a : 0xffffff, -W / 2 - 8 - k * 3, 0.9, -150, 1.6, 0.9, 0.9);
    for (let dv = 0; dv <= RUNWAY + 40; dv += 40) L.box(0x3b6bff, 82, 0.45, -dv, 0.5, 0.5, 0.5);
    L.box(0xff2a1a, tx, th + 13.6, tz, 0.8, 0.8, 0.8);
  }
  // Maillages.
  const group = new T.Group(),
    mats = [];
  const mesh = (geo, mat) => {
    mats.push(mat);
    const m = new T.Mesh(geo, mat);
    m.matrixAutoUpdate = false;
    m.updateMatrix();
    group.add(m);
    return m;
  };
  mesh(b.geometry(), new T.MeshLambertMaterial({ vertexColors: true }));
  const rw = runwayTexture(T, heading);
  const strip = mesh(new T.PlaneGeometry(W, RUNWAY), new T.MeshLambertMaterial({ map: rw.texture }));
  strip.rotation.x = -Math.PI / 2;
  strip.position.set(0, 0.2, -RUNWAY / 2);
  strip.updateMatrix();
  let glassMat = null,
    lightMat = null,
    glassTex = null;
  if (!low) {
    glassTex = glassTexture(T, p.frame);
    glassMat = new T.MeshPhongMaterial({ map: glassTex, vertexColors: true, shininess: 80, specular: 0x8899aa, emissive: 0x000000, emissiveMap: glassTex });
    mesh(g.geometry(), glassMat);
    if (L.count()) {
      lightMat = new T.MeshBasicMaterial({ vertexColors: true, transparent: true, opacity: 0.6 });
      mesh(L.geometry(), lightMat);
    }
  }
  group.position.z = -threshold;
  group.position.y = 2;
  return {
    group,
    designators: [rw.near, rw.far],
    /* Zone aplatie et rendue terrestre par le terrain (coordonnées de piste). */
    zone: { v0: threshold - 900, v1: threshold + RUNWAY + 900, u0: -900, u1: 1100 },
    /* Nuit : vitrages éclairés de l'intérieur et balisage plus vif. */
    light(night) {
      if (glassMat) glassMat.emissive.setRGB(1 * night, 0.82 * night, 0.55 * night);
      if (lightMat) lightMat.opacity = 0.55 + 0.45 * night;
    },
    dispose() {
      group.traverse((o) => o.geometry?.dispose());
      for (const m of mats) m.dispose();
      rw.texture.dispose();
      glassTex?.dispose();
    },
  };
}
