import * as T from "three";

/* V7.4 · géométrie modulaire des bâtiments, indépendante des textures et de l'identité.
 * Une « forme » (shape) donne des groupes de géométrie (mur, encadrements, toit, fenêtres…). L'identité (matériaux,
 * teintes, cellules d'atlas) se branche ensuite sur ces groupes sans reconstruire la géométrie (voir library.mjs).
 * Repère : mètres, Y vers le haut, origine au centre de l'emprise, façade principale (arête 0) vers +Z.
 * Attributs : position, normal, uv (mètres pour les surfaces tuilées, 0–1 ou unités de hauteur pour les cellules
 * d'atlas), uv1 (hauteur au-dessus du sol, pour la rampe d'occlusion universelle), aCell (indice de sous-emplacement
 * dans le groupe), aLit (tirage par fenêtre pour l'éclairage nocturne). */

// Groupes : un matériau partagé (donc un appel de dessin) par groupe et par identité.
export const GROUPS = ["WALL", "WALL2", "TRIM", "ROOF", "ROOF_FLAT", "METAL", "GLASS", "WIN", "ENTRY", "SHOP", "DOCK", "CURTAIN", "RAIL", "PLINTH", "FAR"];
// Sous-emplacements des groupes à cellules et classe de proportion (h / l) imposée à la géométrie.
// Une cellule d'identité est recadrée au centre pour épouser exactement cette proportion (aucune déformation).
export const CELL_SLOTS = {
  WIN: [{ name: "tall", aspect: 1.45 }, { name: "std", aspect: 1.2 }, { name: "french", aspect: 1.52 }, { name: "wide", aspect: 0.98 }],
  ENTRY: [{ name: "door", aspect: 1.4 }, { name: "glazed", aspect: 1.0 }],
  SHOP: [{ name: "shop0", aspect: 0.9 }, { name: "shop1", aspect: 0.9 }, { name: "shop2", aspect: 0.9 }],
  DOCK: [{ name: "dock", aspect: 1.05 }, { name: "door", aspect: 1.0 }, { name: "window", aspect: 1.0 }],
  CURTAIN: [{ name: "c0", aspect: 1.0 }, { name: "c1", aspect: 1.0 }, { name: "c2", aspect: 1.0 }],
  RAIL: [{ name: "r0", wrap: true }, { name: "r1", wrap: true }],
  PLINTH: [{ name: "p0", wrap: true }],
};
export const AO_METERS = 1.0; // hauteur couverte par la rampe d'occlusion universelle (masks/ao_ground)

// Accumulateur de triangles par groupe
class Acc {
  constructor() { this.p = []; this.n = []; this.u = []; this.h = []; this.c = []; this.l = []; this.i = []; }
  get verts() { return this.p.length / 3; }
  // quadrilatère p0 (bas-gauche) p1 (bas-droite) p2 (haut-droite) p3 (haut-gauche), sens direct vu de la normale
  quad(P, N, UV, cell = 0, lit = 0) {
    const b = this.verts;
    for (let k = 0; k < 4; k++) {
      this.p.push(P[k][0], P[k][1], P[k][2]);
      this.n.push(N[0], N[1], N[2]);
      this.u.push(UV[k][0], UV[k][1]);
      this.h.push(0, P[k][1] / AO_METERS);
      this.c.push(cell);
      this.l.push(lit);
    }
    this.i.push(b, b + 1, b + 2, b, b + 2, b + 3);
  }
  tri(P, N, UV) {
    const b = this.verts;
    for (let k = 0; k < 3; k++) {
      this.p.push(...P[k]); this.n.push(...N); this.u.push(...UV[k]); this.h.push(0, P[k][1] / AO_METERS); this.c.push(0); this.l.push(0);
    }
    this.i.push(b, b + 1, b + 2);
  }
  geometry() {
    if (!this.i.length) return null;
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(this.p, 3));
    g.setAttribute("normal", new T.Float32BufferAttribute(this.n, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(this.u, 2));
    g.setAttribute("uv1", new T.Float32BufferAttribute(this.h, 2));
    g.setAttribute("aCell", new T.Float32BufferAttribute(this.c, 1));
    g.setAttribute("aLit", new T.Float32BufferAttribute(this.l, 1));
    g.setIndex(this.verts > 65535 ? new T.Uint32BufferAttribute(this.i, 1) : new T.Uint16BufferAttribute(this.i, 1));
    g.computeBoundingBox();
    g.computeBoundingSphere();
    return g;
  }
}

// Générateur pseudo-aléatoire déterministe (variantes reproductibles)
export function rng(seed) {
  let s = (seed >>> 0) || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

const sub = (a, b) => [a[0] - b[0], a[1] - b[1]];
const len = a => Math.hypot(a[0], a[1]);
const norm2 = a => { const l = len(a) || 1; return [a[0] / l, a[1] / l]; };
const cross3 = (a, b) => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
const norm3 = a => { const l = Math.hypot(a[0], a[1], a[2]) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };

// Emprises convexes, arête 0 = façade principale orientée +Z
export function footprint(fp) {
  const { w, d } = fp, x = w / 2, z = d / 2;
  if (fp.type === "chamfer") {
    const c = fp.c ?? 3;
    return [[-x, z], [x - c, z], [x, z - c], [x, -z], [-x, -z]];
  }
  return [[-x, z], [x, z], [x, -z], [-x, -z]];
}
function edges(pts) {
  const cx = pts.reduce((a, p) => a + p[0], 0) / pts.length, cz = pts.reduce((a, p) => a + p[1], 0) / pts.length;
  return pts.map((A, i) => {
    const B = pts[(i + 1) % pts.length], t = norm2(sub(B, A));
    let n = [-t[1], t[0]];
    const m = [(A[0] + B[0]) / 2 - cx, (A[1] + B[1]) / 2 - cz];
    if (n[0] * m[0] + n[1] * m[1] < 0) n = [-n[0], -n[1]];
    return { i, A, B, t, n, L: len(sub(B, A)) };
  });
}
// polygone décalé vers l'extérieur de d (intersection des arêtes décalées)
function offset(pts, d) {
  const E = edges(pts);
  return E.map((e, i) => {
    const p = E[(i - 1 + E.length) % E.length];
    const a1 = [p.A[0] + p.n[0] * d, p.A[1] + p.n[1] * d], a2 = [e.A[0] + e.n[0] * d, e.A[1] + e.n[1] * d];
    const den = p.t[0] * e.t[1] - p.t[1] * e.t[0];
    if (Math.abs(den) < 1e-6) return a2;
    const k = ((a2[0] - a1[0]) * e.t[1] - (a2[1] - a1[1]) * e.t[0]) / den;
    return [a1[0] + p.t[0] * k, a1[1] + p.t[1] * k];
  });
}

// Construction d'une forme à un niveau de détail : 0 (complet), 1 (sans reliefs fins), 2 (volumes)
export function buildShape(shape, lod = 0) {
  const acc = Object.fromEntries(GROUPS.map(g => [g, new Acc()]));
  const R = rng(shape.seed ?? 7);
  const pts = footprint(shape.footprint);
  const E = edges(pts);
  const floors = shape.floors, fh = shape.floorH ?? 3.1, gh = shape.groundH ?? fh;
  const H = gh + (floors - 1) * fh; // hauteur à l'égout
  const at = (e, s, y, o = 0) => [e.A[0] + e.t[0] * s + e.n[0] * o, y, e.A[1] + e.t[1] * s + e.n[1] * o];
  const N3 = e => [e.n[0], 0, e.n[1]];
  const T3 = e => [e.t[0], 0, e.t[1]];
  const floorY = f => (f === 0 ? 0 : gh + (f - 1) * fh);
  const floorHt = f => (f === 0 ? gh : fh);

  // rectangle de façade (s0..s1, y0..y1) à la distance o du mur
  function fquad(g, e, s0, s1, y0, y1, o, uv, cell = 0, lit = 0) {
    acc[g].quad([at(e, s0, y0, o), at(e, s1, y0, o), at(e, s1, y1, o), at(e, s0, y1, o)], N3(e), uv, cell, lit);
  }
  const meters = (s0, s1, y0, y1) => [[s0, y0], [s1, y0], [s1, y1], [s0, y1]];
  // boîte en saillie sur la façade (sans face arrière)
  function fbox(g, e, s0, s1, y0, y1, o0, o1) {
    const n = N3(e), t = T3(e);
    fquad(g, e, s0, s1, y0, y1, o1, meters(s0, s1, y0, y1));
    acc[g].quad([at(e, s0, y1, o1), at(e, s1, y1, o1), at(e, s1, y1, o0), at(e, s0, y1, o0)], [0, 1, 0], meters(s0, s1, o0, o1)); // dessus
    acc[g].quad([at(e, s0, y0, o0), at(e, s1, y0, o0), at(e, s1, y0, o1), at(e, s0, y0, o1)], [0, -1, 0], meters(s0, s1, o0, o1)); // dessous
    acc[g].quad([at(e, s1, y0, o1), at(e, s1, y0, o0), at(e, s1, y1, o0), at(e, s1, y1, o1)], t, meters(o0, o1, y0, y1)); // côté droit
    acc[g].quad([at(e, s0, y0, o0), at(e, s0, y0, o1), at(e, s0, y1, o1), at(e, s0, y1, o0)], [-t[0], 0, -t[2]], meters(o0, o1, y0, y1));
    return n;
  }
  // anneau extrudé autour de l'emprise (corniches, bandeaux, acrotères) selon un profil [[saillie, hauteur]…]
  function ring(g, y, profile, base = pts) {
    for (let k = 0; k + 1 < profile.length; k++) {
      const [o0, h0] = profile[k], [o1, h1] = profile[k + 1];
      const P0 = offset(base, o0), P1 = offset(base, o1);
      let run = 0;
      for (let i = 0; i < base.length; i++) {
        const j = (i + 1) % base.length;
        const a0 = [P0[i][0], y + h0, P0[i][1]], b0 = [P0[j][0], y + h0, P0[j][1]], a1 = [P1[i][0], y + h1, P1[i][1]], b1 = [P1[j][0], y + h1, P1[j][1]];
        const nn = norm3(cross3(sub3(b0, a0), sub3(a1, a0)));
        const L = Math.hypot(b0[0] - a0[0], b0[2] - a0[2]), hh = Math.hypot(o1 - o0, h1 - h0);
        acc[g].quad([a0, b0, b1, a1], nn, [[run, 0], [run + L, 0], [run + L, hh], [run, hh]]);
        run += L;
      }
    }
  }
  // dalle horizontale (polygone convexe en éventail)
  function slab(g, P, y, up = true) {
    const c = [P.reduce((a, p) => a + p[0], 0) / P.length, P.reduce((a, p) => a + p[1], 0) / P.length];
    for (let i = 0; i < P.length; i++) {
      const a = P[i], b = P[(i + 1) % P.length];
      // emprise dans l'ordre (-x,+z) → (+x,+z) → … : c, a, b est direct vu du dessus
      const tri = up ? [[c[0], y, c[1]], [a[0], y, a[1]], [b[0], y, b[1]]] : [[c[0], y, c[1]], [b[0], y, b[1]], [a[0], y, a[1]]];
      acc[g].tri(tri, [0, up ? 1 : -1, 0], tri.map(p => [p[0], p[2]]));
    }
  }

  const id = shape.facades || {};
  const ground = shape.ground || {};
  const roof = shape.roof || { type: "flat" };
  const plinthH = shape.plinth?.h ?? 0;

  // ---- murs, soubassement, bandeaux
  for (const e of E) {
    const role = (shape.roles || [])[e.i] ?? (e.i === 0 ? "front" : "side");
    const wall2Ground = ground.wall2 && role !== "blind";
    // mur : rez en WALL2 si demandé, étages en WALL ; le soubassement couvre le pied
    fquad(wall2Ground ? "WALL2" : "WALL", e, 0, e.L, 0, gh, 0, meters(0, e.L, 0, gh));
    fquad("WALL", e, 0, e.L, gh, H, 0, meters(0, e.L, gh, H));
    if (plinthH > 0 && lod < 2) fquad("PLINTH", e, 0, e.L, 0, plinthH, 0.04, [[0, 0], [e.L / plinthH, 0], [e.L / plinthH, 1], [0, 1]]);
  }
  if (plinthH > 0 && lod === 0) ring("TRIM", plinthH, [[0.04, 0], [0.07, 0.02], [0.07, 0.06], [0, 0.08]]);

  // corniches et bandeaux d'étage (profils simplifiés en LOD1, absents en LOD2)
  if (lod < 2) {
    for (const b of shape.bands || []) {
      const y = b.floor === "eave" ? H : floorY(b.floor);
      const prof = lod === 0 ? PROFILES[b.profile || "band"] : [[0, 0], [b.out ?? 0.12, 0], [b.out ?? 0.12, b.h ?? 0.25], [0, b.h ?? 0.25]];
      ring(b.group || "TRIM", y - (b.below ?? 0), prof);
    }
  }

  // ---- ouvertures par façade
  for (const e of E) {
    const role = (shape.roles || [])[e.i] ?? (e.i === 0 ? "front" : "side");
    if (role === "blind") continue;
    const F = id[role] || id.side || {};
    const bay = F.bay ?? 3.0;
    const n = Math.max(1, Math.floor((e.L - 2 * (F.margin ?? 0.6)) / bay));
    const s0 = (e.L - n * bay) / 2;
    for (let f = 0; f < floors; f++) {
      const y = floorY(f), h = floorHt(f);
      const rule = (f === 0 ? F.ground : f === floors - 1 && F.top ? F.top : F.upper) || (f === 0 ? null : F.upper);
      if (!rule || rule.kind === "none") continue;
      if (rule.kind === "curtain") { curtain(e, y, h, rule, f); continue; }
      for (let b = 0; b < n; b++) {
        const sc = s0 + (b + 0.5) * bay;
        const r = pickRule(rule, b, n, f);
        if (!r || r.kind === "none") continue;
        opening(e, sc, y, h, r, f, b);
      }
    }
    // balcons, loggias
    for (const bl of F.balconies || []) {
      for (let f = bl.from ?? 1; f <= Math.min(bl.to ?? floors - 1, floors - 1); f += bl.every ?? 1) {
        for (let b = 0; b < n; b++) {
          if (bl.bays && !bl.bays(b, n, f)) continue;
          balcony(e, s0 + (b + 0.5) * bay, floorY(f), bl, b);
        }
      }
    }
    // pilastres / lisènes
    if (F.pilasters && lod < 2) {
      for (let b = 0; b <= n; b++) {
        const s = s0 + b * bay, w = F.pilasters.w ?? 0.4;
        fbox(F.pilasters.group || "TRIM", e, s - w / 2, s + w / 2, F.pilasters.from ?? gh, F.pilasters.to ?? H, 0, lod === 0 ? (F.pilasters.out ?? 0.12) : 0.04);
      }
    }
  }

  // chaînages d'angle (pierres alternées) et planches d'angle (bois)
  if (shape.quoins && lod === 0) {
    for (const e of E) {
      const q = shape.quoins;
      for (let y = q.from ?? 0, k = 0; y < H - 0.1; y += q.h ?? 0.45, k++) {
        const w = k % 2 ? q.w ?? 0.5 : (q.w ?? 0.5) * 0.65;
        fbox("TRIM", e, 0, w, y + 0.02, Math.min(H, y + (q.h ?? 0.45) - 0.02), 0, q.out ?? 0.04);
        fbox("TRIM", e, e.L - w, e.L, y + 0.02, Math.min(H, y + (q.h ?? 0.45) - 0.02), 0, q.out ?? 0.04);
      }
    }
  }
  if (shape.cornerBoards && lod < 2) for (const e of E) { fbox("TRIM", e, 0, 0.16, 0, H, 0, 0.04); fbox("TRIM", e, e.L - 0.16, e.L, 0, H, 0, 0.04); }

  // ---- toiture
  let roofTop = 0;
  buildRoof();

  // ---- annexes déclaratives (auvent de station, quais, marquise, pompe…)
  for (const x of shape.extras || []) extra(x);

  const out = {};
  for (const g of GROUPS) {
    const geo = acc[g].geometry();
    if (geo) out[g] = geo;
  }
  return { groups: out, height: H, eave: H, top: H + (roofTop || 0), footprint: pts };

  // ====== détails
  function pickRule(rule, b, n, f) {
    if (rule.pattern) return rule.pattern(b, n, f, R) ?? null;
    return rule;
  }
  function opening(e, sc, y, h, r, f, b) {
    const g = r.group || "WIN";
    const slot = CELL_SLOTS[g]?.[r.slot ?? 0];
    const aspect = slot?.aspect ?? 1.4;
    let w = r.w ?? 1.4, hh = w * aspect;
    const sill = r.sill ?? (g === "WIN" && r.slot !== 2 ? 0.9 : 0.02);
    const room = h - sill - (r.head ?? 0.35);
    if (hh > room) { hh = room; w = hh / aspect; } // proportions conservées
    const x0 = sc - w / 2, x1 = sc + w / 2, y0 = y + sill, y1 = y0 + hh;
    const lit = g === "WIN" || g === "SHOP" || g === "CURTAIN" || g === "ENTRY" ? R() : 0;
    const depth = lod === 0 ? (r.reveal ?? 0.14) : 0;
    fquad(g, e, x0, x1, y0, y1, 0.012, [[0, 0], [1, 0], [1, 1], [0, 1]], r.slot ?? 0, lit);
    if (lod === 0 && r.frame !== false) {
      // encadrement en saillie (tableau + appui), donne la profondeur sans percer le mur
      const fw = r.frameW ?? 0.12, tg = r.frameGroup || "TRIM";
      fbox(tg, e, x0 - fw, x0, y0, y1 + fw, 0, depth);
      fbox(tg, e, x1, x1 + fw, y0, y1 + fw, 0, depth);
      fbox(tg, e, x0 - fw, x1 + fw, y1, y1 + fw * 1.3, 0, depth + 0.02);
      if (g === "WIN" && r.slot !== 2) fbox(tg, e, x0 - fw * 1.4, x1 + fw * 1.4, y0 - 0.08, y0, 0, depth + 0.06); // appui
      if (r.pediment) fbox(tg, e, x0 - fw * 2, x1 + fw * 2, y1 + fw * 1.3, y1 + fw * 1.3 + 0.16, 0, depth + 0.1); // fronton plat
    }
    if (r.balconet && lod === 0) railRun(e, x0 - 0.1, x1 + 0.1, y0, 0.18, r.balconet.h ?? 0.9, r.balconet.slot ?? 0);
    if (r.canopy && lod < 2) fbox("METAL", e, x0 - 0.4, x1 + 0.4, y1 + 0.15, y1 + 0.27, 0, r.canopy.depth ?? 1.4);
    if (r.steps && lod === 0) fbox("TRIM", e, x0 - 0.3, x1 + 0.3, 0, Math.min(0.32, y0), 0, 0.9);
  }
  function curtain(e, y, h, rule, f) {
    // mur-rideau : cellules carrées sur la hauteur vitrée, allège et montants métalliques en relief
    const spand = rule.spandrel ?? 0.9, gh2 = h - spand, cw = gh2; // cellule carrée (proportion 1)
    const n = Math.max(1, Math.round(e.L / cw)), w = e.L / n;
    if (lod === 2) { fquad("FAR", e, 0, e.L, y, y + h, 0.02, [[0, y], [e.L, y], [e.L, y + h], [0, y + h]]); return; }
    for (let b = 0; b < n; b++) {
      const sl = rule.slots ? rule.slots(b, n, f, R) : 0;
      // largeur de cellule = w ; recadrage léger de la cellule carrée si w ≠ cw (proportion à ±10 %)
      fquad("CURTAIN", e, b * w, (b + 1) * w, y + spand, y + h, 0.02, [[0, 0], [1, 0], [1, 1], [0, 1]], sl, R());
      if (lod === 0 && b > 0) fbox("METAL", e, b * w - 0.05, b * w + 0.05, y, y + h, 0, rule.fin ?? 0.18);
    }
    fbox("METAL", e, 0, e.L, y, y + spand, 0, lod === 0 ? 0.06 : 0.03);
  }
  function railRun(e, s0, s1, y, o, h, slot) {
    // garde-corps : cellule répétée en X (unités de hauteur), double face par alpha
    fquad("RAIL", e, s0, s1, y, y + h, o, [[0, 0], [(s1 - s0) / h, 0], [(s1 - s0) / h, 1], [0, 1]], slot);
    const t = T3(e);
    acc.RAIL.quad([at(e, s1, y, o), at(e, s1, y, 0), at(e, s1, y + h, 0), at(e, s1, y + h, o)], t, [[0, 0], [o / h, 0], [o / h, 1], [0, 1]], slot);
    acc.RAIL.quad([at(e, s0, y, 0), at(e, s0, y, o), at(e, s0, y + h, o), at(e, s0, y + h, 0)], [-t[0], 0, -t[2]], [[0, 0], [o / h, 0], [o / h, 1], [0, 1]], slot);
  }
  function balcony(e, sc, y, bl, b) {
    const w = bl.w ?? 2.6, d = bl.d ?? 1.2, x0 = sc - w / 2, x1 = sc + w / 2;
    if (lod === 2) return;
    fbox(bl.group || "TRIM", e, x0, x1, y - 0.18, y, 0, d);
    if (lod === 0) railRun(e, x0 + 0.03, x1 - 0.03, y, d - 0.04, bl.h ?? 1.0, bl.slot ?? 0);
    else fquad("RAIL", e, x0, x1, y, y + (bl.h ?? 1.0), d - 0.04, [[0, 0], [w / (bl.h ?? 1), 0], [w / (bl.h ?? 1), 1], [0, 1]], bl.slot ?? 0);
  }

  function buildRoof() {
    const t = roof.type;
    const ov = lod === 2 ? 0 : roof.overhang ?? 0.35;
    if (t === "flat" || t === "green") {
      slab(t === "green" ? "ROOF" : "ROOF_FLAT", pts, H + 0.01);
      const ph = roof.parapet ?? 0.9;
      if (ph > 0) {
        const inner = offset(pts, -0.25);
        ring("WALL", H, [[0, 0], [0, ph]]);
        if (lod < 2) { ring("WALL", H, [[-0.25, ph], [-0.25, 0]]); ring("METAL", H + ph, [[0.04, 0], [0.04, 0.06], [-0.29, 0.06], [-0.29, 0]]); }
        else slab("METAL", inner.length ? pts : pts, H + ph);
      }
      roofTop = ph;
      if (roof.setback && lod < 2) { // édicule technique / attique en retrait
        const s = roof.setback, P = footprint({ w: s.w, d: s.d });
        const sh = { floors: 1, floorH: s.h, footprint: { w: s.w, d: s.d } };
        const E2 = edges(P);
        for (const e of E2) fquad(s.group || "WALL", { ...e, A: [e.A[0] + (s.x ?? 0), e.A[1] + (s.z ?? 0)] }, 0, e.L, H, H + s.h, 0, meters(0, e.L, H, H + s.h));
        slab("ROOF_FLAT", P.map(p => [p[0] + (s.x ?? 0), p[1] + (s.z ?? 0)]), H + s.h);
        roofTop = Math.max(roofTop, s.h);
        void sh;
      }
      return;
    }
    // toitures en pente : emprises rectangulaires
    const { w, d } = shape.footprint;
    const alongX = (roof.ridge ?? (w >= d ? "x" : "z")) === "x";
    const span = alongX ? d : w, run = alongX ? w : d;
    const pitch = (roof.pitch ?? 40) * Math.PI / 180;
    if (t === "gable" || t === "stepped") {
      const rise = Math.tan(pitch) * span / 2;
      roofTop = rise;
      const hs = span / 2 + ov, hr = run / 2 + (t === "stepped" ? 0 : ov), yE = H - Math.tan(pitch) * ov;
      // deux versants (uv : mètres le long de la pente)
      const slope = Math.hypot(hs, Math.tan(pitch) * hs);
      for (const sgn of [1, -1]) {
        const P = alongX
          ? [[-hr, yE, sgn * hs], [hr, yE, sgn * hs], [hr, H + rise, 0], [-hr, H + rise, 0]]
          : [[sgn * hs, yE, hr], [sgn * hs, yE, -hr], [0, H + rise, -hr], [0, H + rise, hr]];
        let nn = norm3(cross3(sub3(P[1], P[0]), sub3(P[3], P[0])));
        const L = 2 * hr, UV = [[0, 0], [L, 0], [L, slope], [0, slope]];
        if (nn[1] < 0) acc.ROOF.quad([P[1], P[0], P[3], P[2]], nn.map(v => -v), [UV[1], UV[0], UV[3], UV[2]]);
        else acc.ROOF.quad(P, nn, UV);
      }
      // pignons (triangles de mur)
      for (const sgn of [1, -1]) {
        const tri = alongX
          ? [[sgn * run / 2, H, sgn * span / 2], [sgn * run / 2, H, -sgn * span / 2], [sgn * run / 2, H + rise, 0]]
          : [[-sgn * span / 2, H, sgn * run / 2], [sgn * span / 2, H, sgn * run / 2], [0, H + rise, sgn * run / 2]];
        const nn = alongX ? [sgn, 0, 0] : [0, 0, sgn];
        acc[roof.gableGroup || "WALL"].tri(tri, nn, tri.map(p => [alongX ? p[2] : p[0], p[1]]));
        if (t === "stepped" && lod < 2) {
          // pignon à redents (Gamla stan, Hanse) : gradins en saillie au-dessus du toit
          const steps = roof.steps ?? 5;
          for (let k = 0; k < steps; k++) {
            const f0 = k / steps, f1 = (k + 1) / steps, hw = span / 2 * (1 - f0);
            const y0 = H + rise * f0, y1 = H + rise * f1 + 0.35;
            const ex = alongX ? { A: [sgn * run / 2, -sgn * hw], t: [0, sgn], n: [sgn, 0], L: 2 * hw } : { A: [-sgn * hw, sgn * run / 2], t: [sgn, 0], n: [0, sgn], L: 2 * hw };
            fbox(roof.gableGroup || "WALL", ex, 0, 2 * hw, y0, y1, -0.35, 0.02);
            fbox("TRIM", ex, -0.03, 2 * hw + 0.03, y1, y1 + 0.08, -0.38, 0.05);
          }
          roofTop = rise + 0.45;
        }
      }
      if (lod < 2) { // planches de rive et faîtage
        const r0 = alongX ? [[-hr, H + rise, 0], [hr, H + rise, 0]] : [[0, H + rise, -hr], [0, H + rise, hr]];
        ridge(r0[0], r0[1]);
      }
      if (roof.dormers && lod < 2) dormers(alongX, span, run, rise, pitch);
      if (roof.chimneys && lod < 2) for (const c of roof.chimneys) chimney(c, H + rise);
      return;
    }
    if (t === "hip") {
      const rise = Math.tan(pitch) * span / 2;
      roofTop = rise;
      const hs = span / 2 + ov, hr = run / 2 + ov, yE = H - Math.tan(pitch) * ov, k = Math.max(0, hr - hs);
      const top = alongX ? [[-k, H + rise, 0], [k, H + rise, 0]] : [[0, H + rise, -k], [0, H + rise, k]];
      const c = alongX ? [[-hr, yE, hs], [hr, yE, hs], [hr, yE, -hs], [-hr, yE, -hs]] : [[-hs, yE, hr], [hs, yE, hr], [hs, yE, -hr], [-hs, yE, -hr]];
      const faces = alongX
        ? [[c[0], c[1], top[1], top[0]], [c[2], c[3], top[0], top[1]], [c[1], c[2], top[1]], [c[3], c[0], top[0]]]
        : [[c[0], c[1], top[1]], [c[2], c[3], top[0]], [c[1], c[2], top[0], top[1]], [c[3], c[0], top[1], top[0]]];
      for (const F of faces) {
        const nn = norm3(cross3(sub3(F[1], F[0]), sub3(F[F.length - 1], F[0])));
        const up = nn[1] < 0 ? nn.map(v => -v) : nn;
        const uv = F.map(p => [p[0] * Math.abs(up[2]) + p[2] * Math.abs(up[0]), Math.hypot(p[1] - yE, 0) / Math.sin(pitch)]);
        if (F.length === 4) acc.ROOF.quad(nn[1] < 0 ? [F[1], F[0], F[3], F[2]] : F, up, nn[1] < 0 ? [uv[1], uv[0], uv[3], uv[2]] : uv);
        else acc.ROOF.tri(nn[1] < 0 ? [F[1], F[0], F[2]] : F, up, nn[1] < 0 ? [uv[1], uv[0], uv[2]] : uv);
      }
      if (lod < 2) ridge(top[0], top[1]);
      if (roof.chimneys && lod < 2) for (const c2 of roof.chimneys) chimney(c2, H + rise * 0.6);
      return;
    }
    if (t === "mansard") {
      // brisis raide (zinc ou ardoise) avec lucarnes, terrasson peu pentu
      const lo = roof.lowerH ?? 2.8, inset = lo / Math.tan((roof.lowerPitch ?? 72) * Math.PI / 180);
      const P0 = offset(pts, 0.08), P1 = offset(pts, -inset);
      for (let i = 0; i < pts.length; i++) {
        const j = (i + 1) % pts.length;
        const a0 = [P0[i][0], H, P0[i][1]], b0 = [P0[j][0], H, P0[j][1]], a1 = [P1[i][0], H + lo, P1[i][1]], b1 = [P1[j][0], H + lo, P1[j][1]];
        const nn = norm3(cross3(sub3(b0, a0), sub3(a1, a0)));
        const L = Math.hypot(b0[0] - a0[0], b0[2] - a0[2]), sl = Math.hypot(inset, lo);
        acc.ROOF.quad([a0, b0, b1, a1], nn, [[0, 0], [L, 0], [L, sl], [0, sl]]);
      }
      const up = roof.upperH ?? 1.0, c = [0, 0];
      for (let i = 0; i < P1.length; i++) {
        const a = P1[i], b = P1[(i + 1) % P1.length];
        const tri = [[a[0], H + lo, a[1]], [b[0], H + lo, b[1]], [c[0], H + lo + up, c[1]]];
        const nn = norm3(cross3(sub3(tri[1], tri[0]), sub3(tri[2], tri[0])));
        acc.ROOF_FLAT.tri(tri, nn, tri.map(p => [p[0], p[2]]));
      }
      roofTop = lo + up;
      if (lod < 2) ring("TRIM", H + lo, [[-inset + 0.05, 0], [-inset + 0.05, 0.12], [-inset - 0.1, 0.12]]);
      if (roof.dormers && lod < 2) {
        // une lucarne par travée de la façade principale et arrière, alignée sur les fenêtres
        for (const e of E.filter(e => e.i === 0 || e.i === 2)) {
          const F = id.front || {}, bay = F.bay ?? 3, n = Math.max(1, Math.floor((e.L - 1.2) / bay)), s0 = (e.L - n * bay) / 2;
          for (let b = 0; b < n; b++) {
            const sc = s0 + (b + 0.5) * bay, w = 1.1, o = -inset * 0.55, y0 = H + 0.25, y1 = y0 + 1.5;
            fbox("WALL", e, sc - w / 2 - 0.15, sc + w / 2 + 0.15, y0 - 0.25, y1 + 0.1, o - 0.8, o + 0.25);
            fquad("WIN", e, sc - w / 2, sc + w / 2, y0, y0 + Math.min(1.45, w * 1.42), o + 0.26, [[0, 0], [1, 0], [1, 1], [0, 1]], 1, R());
            fbox("METAL", e, sc - w / 2 - 0.25, sc + w / 2 + 0.25, y1 + 0.1, y1 + 0.3, o - 0.8, o + 0.35);
          }
        }
      }
      if (roof.chimneys && lod < 2) for (const c2 of roof.chimneys) chimney(c2, H + lo + up);
      return;
    }
    if (t === "mono") {
      // toit à un pan (bois, écoquartier) : haut côté arrière
      const rise = Math.tan(pitch) * span;
      roofTop = rise;
      const hs = span / 2 + ov, hr = run / 2 + ov;
      const P = alongX ? [[-hr, H, hs], [hr, H, hs], [hr, H + rise, -hs], [-hr, H + rise, -hs]] : [[hs, H, hr], [hs, H, -hr], [-hs, H + rise, -hr], [-hs, H + rise, hr]];
      const nn = norm3(cross3(sub3(P[1], P[0]), sub3(P[3], P[0])));
      acc.ROOF.quad(P, nn, [[0, 0], [2 * hr, 0], [2 * hr, 2 * hs / Math.cos(pitch)], [0, 2 * hs / Math.cos(pitch)]]);
      // murs de rehausse
      const back = E.find(e => (alongX ? e.n[1] < -0.9 : e.n[0] < -0.9));
      if (back) fquad("WALL", back, 0, back.L, H, H + rise, 0, meters(0, back.L, H, H + rise));
      for (const e of E.filter(e => (alongX ? Math.abs(e.n[0]) > 0.9 : Math.abs(e.n[1]) > 0.9))) {
        const hi = alongX ? (e.n[0] > 0 ? [e.A, e.B] : [e.A, e.B]) : [e.A, e.B];
        const yA = H + rise * (alongX ? (span / 2 - hi[0][1]) / span : (span / 2 - hi[0][0]) / span), yB = H + rise * (alongX ? (span / 2 - hi[1][1]) / span : (span / 2 - hi[1][0]) / span);
        acc.WALL.quad([[e.A[0], H, e.A[1]], [e.B[0], H, e.B[1]], [e.B[0], yB, e.B[1]], [e.A[0], yA, e.A[1]]], N3(e), [[0, H], [e.L, H], [e.L, yB], [0, yA]]);
      }
    }
  }
  function ridge(a, b) {
    const d = norm3(sub3(b, a)), side = norm3(cross3(d, [0, 1, 0])), w = 0.12;
    const P = [[a[0] - side[0] * w, a[1] + 0.06, a[2] - side[2] * w], [b[0] - side[0] * w, b[1] + 0.06, b[2] - side[2] * w], [b[0] + side[0] * w, b[1] + 0.06, b[2] + side[2] * w], [a[0] + side[0] * w, a[1] + 0.06, a[2] + side[2] * w]];
    const L = Math.hypot(b[0] - a[0], b[2] - a[2]);
    const up = cross3(sub3(P[1], P[0]), sub3(P[2], P[0]))[1] > 0; // faîtage toujours visible du dessus
    acc.METAL.quad(up ? P : [P[3], P[2], P[1], P[0]], [0, 1, 0], up ? [[0, 0], [L, 0], [L, 0.24], [0, 0.24]] : [[0, 0.24], [L, 0.24], [L, 0], [0, 0]]);
  }
  function chimney(c, y) {
    const e = { A: [c.x - 0.35, c.z + 0.35], t: [1, 0], n: [0, 1], L: 0.7 }, h = c.h ?? 1.4;
    const ys = y - (c.sink ?? 1.2);
    for (const [A, t, nn] of [[[c.x - 0.35, c.z + 0.35], [1, 0], [0, 1]], [[c.x + 0.35, c.z + 0.35], [0, -1], [1, 0]], [[c.x + 0.35, c.z - 0.35], [-1, 0], [0, -1]], [[c.x - 0.35, c.z - 0.35], [0, 1], [-1, 0]]])
      fquad(c.group || "WALL2", { A, t, n: nn, L: 0.7 }, 0, 0.7, ys, y + h, 0, meters(0, 0.7, ys, y + h));
    fbox("TRIM", e, -0.06, 0.76, y + h, y + h + 0.12, -0.76, 0.06);
  }
  function dormers(alongX, span, run, rise, pitch) {
    const n = roof.dormers.count ?? 2;
    for (let k = 0; k < n; k++) {
      const s = -run / 2 + run * (k + 0.5) / n, w = 1.2, z = span / 2 - 1.4, y = H + Math.tan(pitch) * 1.4 - 0.2;
      const e = alongX ? { A: [s - w / 2, z], t: [1, 0], n: [0, 1], L: w } : { A: [z, s + w / 2], t: [0, -1], n: [1, 0], L: w };
      fbox("WALL", e, -0.15, w + 0.15, y, y + 1.7, -1.2, 0.05);
      fquad("WIN", e, 0.1, w - 0.1, y + 0.15, y + 0.15 + Math.min(1.35, (w - 0.2) * 1.42), 0.06, [[0, 0], [1, 0], [1, 1], [0, 1]], 1, R());
      fbox("ROOF", e, -0.3, w + 0.3, y + 1.7, y + 1.85, -1.25, 0.25);
    }
  }
  function extra(x) {
    if (x.type === "canopy") {
      // auvent sur poteaux (station-service, entrée de supermarché)
      const { w, d, h, x: cx = 0, z: cz = 0 } = x, th = x.thick ?? 0.9;
      const P = [[cx - w / 2, cz + d / 2], [cx + w / 2, cz + d / 2], [cx + w / 2, cz - d / 2], [cx - w / 2, cz - d / 2]];
      const E2 = edges(P);
      for (const e of E2) fquad("METAL", e, 0, e.L, h, h + th, 0, meters(0, e.L, h, h + th));
      slab("METAL", P, h + th);
      slab("METAL", P, h, false);
      if (lod < 2) for (const [px, pz] of x.posts || []) {
        const e = { A: [cx + px - 0.25, cz + pz + 0.25], t: [1, 0], n: [0, 1], L: 0.5 };
        for (const [A, t, nn] of [[[cx + px - 0.25, cz + pz + 0.25], [1, 0], [0, 1]], [[cx + px + 0.25, cz + pz + 0.25], [0, -1], [1, 0]], [[cx + px + 0.25, cz + pz - 0.25], [-1, 0], [0, -1]], [[cx + px - 0.25, cz + pz - 0.25], [0, 1], [-1, 0]]])
          fquad("TRIM", { A, t, n: nn, L: 0.5 }, 0, 0.5, 0, h, 0, meters(0, 0.5, 0, h));
        void e;
      }
      if (x.lightBand && lod < 2) for (const e of E2) fquad("GLASS", e, 0.2, e.L - 0.2, h + th * 0.3, h + th * 0.7, 0.01, meters(0, e.L, 0, 1), 0, 1);
    }
    if (x.type === "box" && (lod < 2 || x.keep)) {
      // volume simple (îlot de pompes, local technique, quai)
      const { w, d, h, x: cx = 0, z: cz = 0, y = 0, group = "TRIM" } = x;
      const P = [[cx - w / 2, cz + d / 2], [cx + w / 2, cz + d / 2], [cx + w / 2, cz - d / 2], [cx - w / 2, cz - d / 2]];
      for (const e of edges(P)) fquad(group, e, 0, e.L, y, y + h, 0, meters(0, e.L, y, y + h));
      slab(x.top || group, P, y + h);
    }
    if (x.type === "dockRun" && lod < 2) {
      // quais de chargement : niveleurs et butoirs sur la façade désignée
      const e = E[x.edge ?? 2], n = x.count ?? 4, sp = e.L / (n + 1);
      for (let k = 1; k <= n; k++) fbox("METAL", e, k * sp - 1.6, k * sp + 1.6, 0, 1.2, 0, 2.2);
    }
  }
}

function sub3(a, b) { return [a[0] - b[0], a[1] - b[1], a[2] - b[2]]; }

// profils de modénature [saillie, hauteur relative]
export const PROFILES = {
  band: [[0, 0], [0.1, 0], [0.1, 0.22], [0, 0.26]],
  cornice: [[0, 0], [0.12, 0.08], [0.18, 0.08], [0.18, 0.2], [0.34, 0.32], [0.42, 0.32], [0.42, 0.46], [0, 0.46]],
  eave: [[0, 0], [0.25, 0.1], [0.4, 0.1], [0.4, 0.22], [0, 0.22]],
  slab: [[0, 0], [0.06, 0], [0.06, 0.3], [0, 0.3]],
  coping: [[0, 0], [0.05, 0], [0.05, 0.08], [0, 0.08]],
};

// Compte de triangles d'un résultat de buildShape
export function triangles(res) {
  return Object.values(res.groups).reduce((a, g) => a + g.index.count / 3, 0);
}
