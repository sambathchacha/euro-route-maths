/* Géométrie Three.js 0.180 d'un secteur multivoie, construite depuis la structure (layout.mjs).
 *
 * Séparation structure / apparence : ce module ne crée aucune texture de chaussée ni aucun shader. Il produit des
 * géométries avec attributs (position, normal, uv en mètres, color, roadInfo) et reçoit les matériaux de l'hôte.
 * `roadInfo` (vec3) = zone, distance au bord intérieur de la chaussée, distance signée au bord revêtu : de quoi
 * peindre la chaussée réaliste (module Codex) sans connaître le profil en travers (voir INTEGRATION.md).
 *
 * Par secteur, au plus quatre maillages : surface (chaussée, accotements, terre-plein, rampes, aires, pont),
 * marquages, équipements (glissières, câbles, piles, mâts) et panneaux. Matériaux partagés entre secteurs. */
import * as T from "three";

export const ZONE = { asphalt: 0, shoulder: 1, verge: 2, medianGrass: 3, medianHard: 4, terrain: 5, ramp: 6, pad: 7, deck: 8 };
const COLORS = {
  0: 0x4c5055,
  1: 0x5a5d61,
  2: 0x8f8778,
  3: 0x5d7a3c,
  4: 0x8a8a86,
  5: 0x6b8a45,
  6: 0x4c5055,
  7: 0x53575b,
  8: 0x7d7d79,
};

/* Accumulateur de géométrie indexée. */
function acc() {
  const pos = [],
    col = [],
    uv = [],
    info = [],
    idx = [];
  const c = new T.Color();
  return {
    pos,
    // Une bande = grille rows × cols ; points[r][c] = {x,y,z,u,s,zone,inner,edge}.
    grid(points, color) {
      const base = pos.length / 3,
        nc = points[0].length;
      c.setHex(color);
      for (const row of points)
        for (const p of row) {
          pos.push(p.x, p.y, p.z);
          col.push(c.r, c.g, c.b);
          uv.push(p.u, p.s);
          info.push(p.zone ?? 0, p.inner ?? 0, p.edge ?? 0);
        }
      for (let r = 0; r + 1 < points.length; r++)
        for (let k = 0; k + 1 < nc; k++) {
          const a = base + r * nc + k,
            b = a + nc;
          // Rangées selon s croissant (z décroissant), colonnes selon u croissant : face vers le haut.
          idx.push(a, a + 1, b, a + 1, b + 1, b);
        }
    },
    box(x, y, z, w, h, d, color, yaw = 0) {
      const g = new T.BoxGeometry(w, h, d).rotateY(yaw).translate(x, y, z);
      const p = g.attributes.position,
        base = pos.length / 3;
      c.setHex(color);
      for (let i = 0; i < p.count; i++) {
        pos.push(p.getX(i), p.getY(i), p.getZ(i));
        col.push(c.r, c.g, c.b);
        uv.push(0, 0);
        info.push(4, 0, 0);
      }
      for (const i of g.index.array) idx.push(base + i);
      g.dispose();
    },
    // Quadrilatère libre (a, b, c, d dans l'ordre), double face si twoSided.
    quad(a, b, cc, d, color, uvs = [0, 0, 1, 0, 1, 1, 0, 1], twoSided = true) {
      c.setHex(color);
      // Face arrière sur des sommets distincts : chaque face garde sa propre normale.
      for (const back of twoSided ? [false, true] : [false]) {
        const base = pos.length / 3;
        [a, b, cc, d].forEach((p, i) => {
          pos.push(p.x, p.y, p.z);
          col.push(c.r, c.g, c.b);
          uv.push(uvs[i * 2], uvs[i * 2 + 1]);
          info.push(4, 0, 0);
        });
        if (back) idx.push(base, base + 2, base + 1, base, base + 3, base + 2);
        else idx.push(base, base + 1, base + 2, base, base + 2, base + 3);
      }
    },
    build() {
      if (!idx.length) return null;
      const g = new T.BufferGeometry();
      g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
      g.setAttribute("color", new T.Float32BufferAttribute(col, 3));
      g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
      g.setAttribute("roadInfo", new T.Float32BufferAttribute(info, 3));
      g.setIndex(idx);
      g.computeVertexNormals();
      return g;
    },
  };
}

/* Matériaux par défaut du banc (couleurs par sommet, sans texture). L'hôte peut fournir les siens. */
export function defaultMaterials() {
  return {
    surface: new T.MeshLambertMaterial({ vertexColors: true }),
    marking: new T.MeshBasicMaterial({ color: 0xece9df, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }),
    equipment: new T.MeshLambertMaterial({ vertexColors: true }),
  };
}

/* Atlas des panneaux : une seule texture, cellules de 512 × 128 (direction) ou 128 × 128 (vitesse). */
function signAtlas(size) {
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  if (!canvas) return null;
  canvas.width = size;
  canvas.height = size;
  const g = canvas.getContext("2d"),
    cells = new Map();
  g.scale(size/1024,size/1024);
  let nextWide = 0, nextSmall = 0;
  const texture = new T.CanvasTexture(canvas);
  texture.colorSpace = T.SRGBColorSpace;
  texture.anisotropy = 4;
  function cell(key, draw, wide) {
    if (cells.has(key)) return cells.get(key);
    const i = wide ? nextWide++ : nextSmall++,
      x = wide ? 0 : 512 + ((i % 4) * 128),
      y = (Math.floor(i / (wide ? 1 : 4)) % 8) * 128;
    g.save();
    g.translate(x, y);
    draw(g);
    g.restore();
    texture.needsUpdate = true;
    const r = { u0: x / 1024, v0: 1 - (y + 128) / 1024, u1: (x + (wide ? 512 : 128)) / 1024, v1: 1 - y / 1024 };
    cells.set(key, r);
    return r;
  }
  return {
    texture,
    direction(text, sub, kind) {
      return cell("d:" + text + sub, (c) => {
        c.fillStyle = "#0055a4";
        c.fillRect(0, 0, 512, 128);
        c.strokeStyle = "#fff";
        c.lineWidth = 6;
        c.strokeRect(5, 5, 502, 118);
        c.fillStyle = "#fff";
        c.font = "bold 56px sans-serif";
        c.textBaseline = "middle";
        c.fillText(text, kind === "rest" ? 120 : 26, 66, kind === "rest" ? 376 : sub ? 342 : 470);
        if (kind === "rest") {
          c.font = "bold 84px sans-serif";
          c.fillText("P", 34, 70);
        } else if (sub) {
          c.fillStyle = "#00843d";
          c.fillRect(380, 30, 104, 68);
          c.strokeStyle = "#fff";
          c.lineWidth = 4;
          c.strokeRect(384, 34, 96, 60);
          c.fillStyle = "#fff";
          c.font = "bold 44px sans-serif";
          c.fillText(sub, 392, 66, 80);
        }
      }, true);
    },
    // Dos d'un disque de vitesse : gris, même découpe que la face.
    back() {
      return cell("back", (c) => {
        c.fillStyle = "#9aa1a6";
        c.beginPath();
        c.arc(64, 64, 60, 0, 7);
        c.fill();
      });
    },
    speed(v, unit) {
      return cell("v:" + unit + v, (c) => {
        c.fillStyle = "#fff";
        c.beginPath();
        c.arc(64, 64, 60, 0, 7);
        c.fill();
        c.lineWidth = 15;
        c.strokeStyle = "#d0021b";
        c.beginPath();
        c.arc(64, 64, 52, 0, 7);
        c.stroke();
        c.fillStyle = "#111";
        c.font = "bold 50px sans-serif";
        c.textAlign = "center";
        c.textBaseline = "middle";
        c.fillText(String(v), 64, unit === "mph" ? 54 : 68, 80);
        if (unit === "mph") {
          c.font = "bold 22px sans-serif";
          c.fillText("mph", 64, 86);
        }
      });
    },
  };
}

/* Constructeur de secteurs pour un trajet.
 * sample(s, u) → {x, y, z} : axe et sol de l'hôte (mêmes fonctions que les secteurs voisins).
 * terrain : demi-largeur de la bande de terrain ajoutée (0 si l'hôte dessine son terrain). */
/* avoid(s, u) → vrai si l'hôte a déjà un ouvrage à cet endroit (viaduc, station, portail) : les panneaux s'en écartent. */
export function createRoadBuilder({ layout, sample, materials = defaultMaterials(), step = 2, terrain = 0, profile = "high", signSize=1024, avoid = () => false }) {
  const lean = profile === "low";
  if (lean) Object.assign(materials.equipment, { polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 });
  const atlas = signAtlas(signSize),
    signMaterial = atlas ? new T.MeshBasicMaterial({ map: atlas.texture, side: T.DoubleSide, alphaTest: 0.5 }) : null;
  const P = (s, u, extra) => {
    const p = sample(s, u);
    return { x: p.x, y: p.y, z: p.z, u, s, ...extra };
  };
  const rowsOf = (a, b, st = step) => {
    const r = [];
    for (let s = a; s < b - 1e-6; s += st) r.push(s);
    r.push(b);
    return r;
  };
  // Profil en travers d'une rangée : liste ordonnée de bandes [u0, u1, zone] de gauche à droite.
  function bands(s) {
    const sec = layout.section(s),
      L = layout.side(sec, -1),
      R = layout.side(sec, 1),
      grassMedian = (sec.dividers.rail || 0) >= 0.5 && sec.median > 1.6;
    // Nombre de bandes fixe (largeurs parfois nulles) : toutes les rangées se raccordent.
    const out = [],
      m = sec.median,
      h = grassMedian ? Math.min(0.75, m / 2) : 0;
    if (terrain) out.push([-Math.max(terrain, L.outer + 4), -L.outer, ZONE.terrain]);
    out.push([-L.outer, -L.paved, ZONE.verge], [-L.paved, -L.edge, ZONE.shoulder], [-L.edge, -L.inner, ZONE.asphalt]);
    // Terre-plein : enherbé avec bande dérasée revêtue de 0,75 m (2×2), sinon revêtu (2+1, 2×3) ou nul (1×1).
    out.push([-m, -m + h, ZONE.shoulder], [-m + h, m - h, grassMedian ? ZONE.medianGrass : ZONE.medianHard], [m - h, m, ZONE.shoulder]);
    out.push([R.inner, R.edge, ZONE.asphalt], [R.edge, R.paved, ZONE.shoulder], [R.paved, R.outer, ZONE.verge]);
    if (terrain) out.push([R.outer, Math.max(terrain, R.outer + 4), ZONE.terrain]);
    return { sec, L, R, list: out };
  }
  function surfaceInfo(u, sec, side) {
    const e = side,
      au = Math.abs(u);
    return { inner: au - e.inner, edge: au - e.paved };
  }

  function sector(start, end) {
    // Low : marquages fusionnés avec les équipements (une passe de moins par secteur).
    const surf = acc(),
      equip = acc(),
      mark = lean ? equip : acc(),
      signs = acc();
    // 1. Chaussée principale : même découpage de bandes sur toutes les rangées du secteur.
    const rows = rowsOf(start, end).map(bands),
      nb = rows[0].list.length;
    for (let b = 0; b < nb; b++) {
      const cols = rows[0].list[b][2] === ZONE.terrain ? 4 : 1;
      const pts = rows.map((r) => {
        const [u0, u1, z] = r.list[b],
          side = u0 + u1 < 0 ? r.L : r.R,
          line = [];
        for (let k = 0; k <= cols; k++) {
          const u = u0 + ((u1 - u0) * k) / cols;
          line.push(P(r.sec.s, u, { zone: z, ...surfaceInfo(u, r.sec, side) }));
        }
        return line;
      });
      // Une grille par suite de rangées de même zone (le terre-plein change de nature dans une transition).
      let i0 = 0;
      for (let i = 1; i <= rows.length; i++)
        if (i === rows.length || rows[i].list[b][2] !== rows[i0].list[b][2]) {
          const run = pts.slice(i0, Math.min(rows.length, i + 1));
          if (run.length > 1) surf.grid(run, COLORS[rows[i0].list[b][2]]);
          i0 = i;
        }
    }
    // 2. Marquages, rangées au mètre pour des tirets de 3 m.
    markings(start, end, mark);
    // 3. Séparateurs centraux.
    dividers(start, end, equip);
    // 4. Rampes, aires, accès, ponts et panneaux qui touchent le secteur.
    for (const r of layout.ramps) ramp(r, start, end, surf, mark);
    for (const pad of layout.pads || []) restPad(pad, start, end, surf, mark);
    for (const a of layout.accesses) access(a, start, end, surf);
    for (const c of layout.crossings) if (c.s >= start && c.s < end) crossing(c, surf, equip, mark);
    if (atlas) placeSigns(start, end, signs, equip);
    const group = new T.Group();
    group.name = "multilane:" + start;
    const parts = [
      [surf, materials.surface, "surface"],
      [lean ? null : mark, materials.marking, "marking"],
      [equip, materials.equipment, "equipment"],
      [signs, signMaterial, "signs"],
    ];
    for (const [a, m, name] of parts) {
      if (!a) continue;
      const g = a.build();
      if (!g || !m) continue;
      const mesh = new T.Mesh(g, m);
      mesh.name = name;
      mesh.matrixAutoUpdate = false;
      group.add(mesh);
    }
    return group;
  }

  /* Marquages : lignes identifiées par clé, prolongées d'une rangée à l'autre. */
  function lines(s) {
    const sec = layout.section(s),
      out = [];
    const add = (key, u, w, dash) => out.push({ key, u, w, dash });
    for (const d of [-1, 1]) {
      const e = layout.side(sec, d),
        n = e.n,
        full = Math.floor(n + 1e-6),
        frac = n - full;
      add(d + "edge", d * (e.edge - 0.1), 0.15, 0);
      if (sec.median > 0.3) add(d + "inner", d * (e.inner + 0.1), 0.15, 0);
      for (let j = 1; j < full; j++) add(d + "lane" + j, d * (e.regular - j * sec.lane), 0.12, 1);
      // Voie en cours d'apparition ou de disparition : ligne de séparation dès 20 % de largeur.
      if (frac > 0.2) add(d + "lane" + full, d * (e.regular - full * sec.lane), 0.12, 1);
      if (e.aux > 0.2) add(d + "aux", d * e.regular, 0.3, 2);
    }
    if (sec.median <= 0.3) add("center", 0, 0.12, (sec.dividers.line || 0) >= 0.5 ? 1 : 0);
    return out;
  }
  function on(dash, s) {
    if (!dash) return true;
    const m = ((s % 12) + 12) % 12;
    return dash === 1 ? m < 3 : m % 6 < 3;
  }
  function markings(start, end, mark) {
    const rows = rowsOf(start, end, 1).map((s) => ({ s, lines: lines(s) }));
    for (let i = 0; i + 1 < rows.length; i++) {
      const a = rows[i],
        b = rows[i + 1];
      for (const la of a.lines) {
        const lb = b.lines.find((l) => l.key === la.key);
        // Musoir : le bord saute de la voie auxiliaire à la chaussée ; pas de trait en travers de la bretelle.
        if (!lb || Math.abs(la.u - lb.u) > 0.5 || !on(la.dash, (a.s + b.s) / 2)) continue;
        const lift = 0.025;
        const p = (s, u) => {
          const q = sample(s, u);
          return new T.Vector3(q.x, q.y + lift, q.z);
        };
        mark.quad(p(a.s, la.u - la.w / 2), p(a.s, la.u + la.w / 2), p(b.s, lb.u + lb.w / 2), p(b.s, lb.u - lb.w / 2), 0xffffff, undefined, false);
      }
    }
  }

  /* Glissière (2×2), câbles (2+1), muret béton (2×3) au milieu du terre-plein. */
  function dividers(start, end, equip) {
    const rows = rowsOf(start, end, 2);
    for (let i = 0; i + 1 < rows.length; i++) {
      const s0 = rows[i],
        s1 = rows[i + 1],
        sec = layout.section((s0 + s1) / 2),
        D = sec.dividers;
      const at = (s, u, h) => {
        const q = sample(s, u);
        return new T.Vector3(q.x, q.y + h, q.z);
      };
      const ribbon = (u, h0, h1, color) => equip.quad(at(s0, u, h0), at(s1, u, h0), at(s1, u, h1), at(s0, u, h1), color);
      if ((D.concrete || 0) >= 0.5 && sec.median >= 0.35) {
        // Profil New Jersey simplifié : deux faces inclinées et un dessus.
        for (const d of [-1, 1]) equip.quad(at(s0, d * 0.32, 0), at(s1, d * 0.32, 0), at(s1, d * 0.12, 0.85), at(s0, d * 0.12, 0.85), 0xb9b6ad);
        equip.quad(at(s0, -0.12, 0.85), at(s1, -0.12, 0.85), at(s1, 0.12, 0.85), at(s0, 0.12, 0.85), 0xc8c5bc);
      } else if ((D.rail || 0) >= 0.5 && sec.median >= 0.35) {
        ribbon(0, 0.5, 0.82, 0xa9b1b7);
        if (Math.floor(s0 / 4) !== Math.floor(s1 / 4) || s0 % 4 === 0) {
          const q = sample(s0, 0);
          equip.box(q.x, q.y + 0.4, q.z, 0.12, 0.8, 0.12, 0x6f777d);
        }
      } else if ((D.cable || 0) >= 0.5 && sec.median >= 0.3) {
        for (const h of [0.55, 0.7, 0.85]) ribbon(0, h - 0.012, h + 0.012, 0x9aa3a9);
        if (Math.floor(s0 / 3) !== Math.floor(s1 / 3) || s0 % 3 === 0) {
          const q = sample(s0, 0);
          equip.box(q.x, q.y + 0.5, q.z, 0.08, 1, 0.08, 0xd9dcdf);
        }
      }
    }
  }

  /* Rampe : bande de 2 × (voie/2 + 0,5) m suivant at(p), talus jusqu'au sol quand elle s'élève. */
  function ramp(r, start, end, surf, mark) {
    // Rangées tous les 2 m, plus les limites exactes du secteur (raccord sans trou avec le voisin).
    const ps = new Set([r.length]);
    for (let p = 0; p < r.length; p += 2) ps.add(p);
    for (const b of [start, end]) {
      const p = r.pAt(b);
      if (p > 0 && p < r.length) ps.add(p);
    }
    const pts = [...ps]
      .sort((a, b) => a - b)
      .map((p) => r.at(p))
      .filter((q) => q.s >= start - 1e-6 && q.s <= end + 1e-6)
      .sort((a, b) => a.s - b.s);
    if (pts.length < 2) return;
    const half = r.lane / 2 + 0.5;
    const row = (q) => {
      const g0 = sample(q.s, q.u - half),
        g1 = sample(q.s, q.u + half),
        lift = q.rise;
      const top0 = { x: g0.x, y: g0.y + lift + 0.01, z: g0.z, u: q.u - half, s: q.s, zone: ZONE.ramp },
        top1 = { x: g1.x, y: g1.y + lift + 0.01, z: g1.z, u: q.u + half, s: q.s, zone: ZONE.ramp };
      return [top0, top1];
    };
    surf.grid(pts.map(row), COLORS[ZONE.ramp]);
    // Talus enherbés de part et d'autre quand la rampe monte (pente 2:3).
    for (const sgn of [-1, 1]) {
      const bank = pts.map((q) => {
        const edge = sample(q.s, q.u + sgn * half),
          foot = sample(q.s, q.u + sgn * (half + 0.3 + 1.5 * q.rise));
        const a = { x: edge.x, y: edge.y + q.rise, z: edge.z, u: 0, s: q.s, zone: ZONE.terrain },
          b = { x: foot.x, y: foot.y - 0.05, z: foot.z, u: 1, s: q.s, zone: ZONE.terrain };
        return sgn > 0 ? [a, b] : [b, a];
      });
      if (pts.some((q) => q.rise > 0.05)) surf.grid(bank, COLORS[ZONE.terrain]);
    }
    for (let i = 0; i + 1 < pts.length; i++)
      for (const off of [-r.lane / 2 + 0.15, r.lane / 2 - 0.15]) {
        const a = pts[i],
          b = pts[i + 1],
          p = (q, du) => {
            const g = sample(q.s, q.u + off + du);
            return new T.Vector3(g.x, g.y + q.rise + 0.035, g.z);
          };
        mark.quad(p(a, -0.07), p(a, 0.07), p(b, 0.07), p(b, -0.07), 0xffffff, undefined, false);
      }
  }

  /* Aire de repos : parking parallèle reliant la rampe de sortie à la rampe d'entrée. */
  function restPad(pad, start, end, surf, mark) {
    const a = Math.max(start, pad.from),
      b = Math.min(end, pad.to);
    if (b - a < 0.5) return;
    const width = 12;
    const rows = rowsOf(a, b, 2).map((s) => {
      const sec = layout.section(s),
        e = layout.side({ ...sec, auxF: 0, auxB: 0, rampF: Infinity, rampB: Infinity }, pad.dir),
        c = pad.dir * (e.regular + 2.5 + pad.offset);
      return [c - width / 2, c + width / 2].map((u) => P(s, u, { zone: ZONE.pad })).map((p) => ((p.y += 0.01), p));
    });
    surf.grid(rows, COLORS[ZONE.pad]);
    // Places de stationnement en épi : un trait tous les 3 m côté extérieur.
    for (let s = Math.ceil(a / 3) * 3; s < b; s += 3) {
      const sec = layout.section(s),
        e = layout.side({ ...sec, auxF: 0, auxB: 0, rampF: Infinity, rampB: Infinity }, pad.dir),
        c = pad.dir * (e.regular + 2.5 + pad.offset);
      const p = (ds, u) => {
        const g = sample(s + ds, u);
        return new T.Vector3(g.x, g.y + 0.035, g.z);
      };
      const u0 = c + pad.dir * 1,
        u1 = c + pad.dir * (width / 2 - 0.2);
      mark.quad(p(-0.06, u0), p(-0.06, u1), p(0.06, u1), p(0.06, u0), 0xffffff, undefined, false);
    }
  }

  /* Accès latéral sur route 1×1 (station, arrêt) : plateforme revêtue avec congés, comme le module Codex. */
  function access(a, start, end, surf) {
    const from = a.from - 8,
      to = a.to + 8,
      s0 = Math.max(start, from),
      s1 = Math.min(end, to);
    if (s1 - s0 < 0.5) return;
    const rows = rowsOf(s0, s1, 1).map((s) => {
      const sec = layout.section(s),
        e = layout.side(sec, a.side),
        // Congé : largeur 0 aux extrémités, 12 m au centre.
        w = 12 * Math.min(1, Math.max(0, Math.min(s - from, to - s) / 8));
      return [e.edge, e.edge + Math.max(0.05, w)].map((x) => P(s, a.side * x, { zone: ZONE.pad })).map((p) => ((p.y += 0.008), p));
    });
    surf.grid(a.side > 0 ? rows : rows.map((r) => r.reverse()), COLORS[ZONE.pad]);
  }

  /* Pont de l'échangeur : tablier perpendiculaire à l'axe, rampes de raccordement, piles et parapets. */
  function crossing(c, surf, equip, mark) {
    const half = c.width / 2,
      us = [];
    for (let u = -c.extent; u <= c.extent + 1e-6; u += 2) us.push(u);
    const height = (u) => {
      // Tablier à niveau jusqu'aux rampes, puis descente vers le terrain naturel sur 30 m.
      const flat = c.extent - 30;
      return c.rise * (1 - Math.min(1, Math.max(0, (Math.abs(u) - flat) / 30)));
    };
    const deck = [c.s - half, c.s + half].map((s) =>
      us.map((u) => {
        const g = sample(s, u);
        return { x: g.x, y: g.y + height(u) + 0.02, z: g.z, u, s, zone: ZONE.deck };
      }),
    );
    surf.grid(deck, COLORS[ZONE.asphalt]);
    const sec = layout.section(c.s),
      span = Math.max(layout.side(sec, -1).paved, layout.side(sec, 1).paved) + 1;
    // Sous-face et parapets au-dessus de l'autoroute.
    const at = (s, u, h) => {
      const g = sample(s, u);
      return new T.Vector3(g.x, g.y + h, g.z);
    };
    equip.quad(at(c.s - half, -span - 2, c.rise - 0.9), at(c.s - half, span + 2, c.rise - 0.9), at(c.s + half, span + 2, c.rise - 0.9), at(c.s + half, -span - 2, c.rise - 0.9), 0x9c9a94);
    for (const sv of [c.s - half, c.s + half]) {
      equip.quad(at(sv, -span - 2, c.rise - 0.9), at(sv, span + 2, c.rise - 0.9), at(sv, span + 2, c.rise + 0.02), at(sv, -span - 2, c.rise + 0.02), 0xa8a59d);
      for (let i = 0; i + 1 < us.length; i++) {
        const u0 = us[i],
          u1 = us[i + 1];
        equip.quad(at(sv, u0, height(u0)), at(sv, u1, height(u1)), at(sv, u1, height(u1) + 0.9), at(sv, u0, height(u0) + 0.9), 0xc2bfb6);
      }
    }
    // Pile centrale : deux colonnes dans le terre-plein (plus de mur de 8 m).
    for (const ds of [-half + 1.6, half - 1.6]) {
      const g = sample(c.s + ds, 0);
      equip.box(g.x, g.y + (c.rise - 0.9) / 2, g.z, 0.9, c.rise - 0.9, 0.9, 0xa29f97);
    }
    // Culées : au-delà de l'accotement, le remblai est fermé jusqu'au sol (tablier jamais en l'air).
    const abut = span + 2;
    for (const k of [-1, 1]) {
      // Face tournée vers l'autoroute.
      const fs = [c.s - half, c.s + half];
      equip.quad(at(fs[0], k * abut, -0.4), at(fs[1], k * abut, -0.4), at(fs[1], k * abut, c.rise - 0.9), at(fs[0], k * abut, c.rise - 0.9), 0xa8a59d);
      for (const sv of fs)
        for (let i = 0; i + 1 < us.length; i++) {
          const u0 = us[i],
            u1 = us[i + 1];
          if (k * u0 < abut - 1e-6 || k * u1 < abut - 1e-6) continue;
          equip.quad(at(sv, u0, -0.4), at(sv, u1, -0.4), at(sv, u1, height(u1)), at(sv, u0, height(u0)), 0x9c9a94);
        }
    }
    // Ligne axiale du pont.
    for (let i = 0; i + 1 < us.length; i++) {
      const u0 = us[i],
        u1 = us[i + 1];
      if (Math.abs(u0) % 12 >= 3) continue;
      mark.quad(at(c.s - 0.06, u0, height(u0) + 0.05), at(c.s + 0.06, u0, height(u0) + 0.05), at(c.s + 0.06, u1, height(u1) + 0.05), at(c.s - 0.06, u1, height(u1) + 0.05), 0xffffff, undefined, false);
    }
  }

  /* Panneaux : vitesse au début de chaque section (deux sens), direction et aire selon le tracé. */
  let placed = null;
  function placeSigns(start, end, signs, equip) {
    placed ||= planSigns(layout, avoid);
    for (const g of placed) if (g.s >= start && g.s < end) drawSign(g, signs, equip);
  }
  function drawSign(g, signs, equip) {
    {
      const u = g.u,
        base = sample(g.s, u),
        wide = !g.speed,
        w = wide ? 4.4 : 1.1,
        h = wide ? 1.1 : 1.1,
        top = wide ? 3.6 : 2.6;
      const cell = g.speed ? atlas.speed(g.speed, g.unit) : atlas.direction(g.text, g.sub, g.kind);
      // Face tournée vers les véhicules du sens g.dir (ils arrivent de s − dir).
      const right = g.dir * (wide ? w / 2 : w / 2);
      const p = (du, dh) => {
        const q = sample(g.s, u + du);
        return new T.Vector3(q.x, base.y + dh, q.z);
      };
      const a = p(-right, top - h),
        b = p(right, top - h),
        cc = p(right, top),
        d = p(-right, top);
      signs.quad(a, b, cc, d, 0xffffff, [cell.u0, cell.v0, cell.u1, cell.v0, cell.u1, cell.v1, cell.u0, cell.v1], false);
      // Dos gris, 4 cm derrière la face.
      const back = (du, dh) => {
        const q = sample(g.s + g.dir * 0.04, u + du);
        return new T.Vector3(q.x, base.y + dh, q.z);
      };
      if (g.speed) {
        // Disque : le dos suit la découpe de la face (plus de carré sombre autour du panneau).
        const k = atlas.back();
        signs.quad(back(right, top - h), back(-right, top - h), back(-right, top), back(right, top), 0xffffff, [k.u0, k.v0, k.u1, k.v0, k.u1, k.v1, k.u0, k.v1], false);
      } else equip.quad(back(right, top - h), back(-right, top - h), back(-right, top), back(right, top), 0x9aa1a6, undefined, false);
      for (const du of wide ? [-w * 0.35, w * 0.35] : [0]) {
        const q = sample(g.s + g.dir * 0.05, u + du);
        equip.box(q.x, base.y + (top - h) / 2, q.z, 0.09, top - h, 0.09, 0x8b949a);
      }
    }
  }

  return {
    sector,
    materials,
    signMaterial,
    dispose() {
      signMaterial?.dispose();
      atlas?.texture.dispose();
    },
  };
}

// Affichage du profil à l'emplacement final, après évitement des ouvrages.
// La simulation et ses distances restent en unités métriques.
export function planSigns(layout, avoid = () => false, limits = globalThis.ERM?.Data?.SPEED) {
  const list = [...layout.signs];
  for (const segment of layout.segments) {
    const inset = Math.min(60, (segment.to - segment.from) / 2);
    list.push({ s: segment.from + inset, dir: 1, segment });
    list.push({ s: segment.to - inset, dir: -1, segment });
  }
  const out = [];
  for (const {segment, ...g} of list) {
    for (let k = 0; k <= 12; k++) {
      const s = g.s + g.dir * 5 * k;
      if (s < 0 || s >= layout.length || (segment && (s < segment.from || s >= segment.to))) break;
      if (layout.path && layout.path.at(s).mode !== "car") continue;
      const sec = layout.section(s);
      const side = g.dir * (layout.path?.side(s) ?? 1);
      // Le mât intérieur à 1,54 m du centre et le rectangle de 4,40 m
      // doivent tous deux rester en dehors de la chaussée.
      const u = side * (layout.side(sec, g.dir).paved + (segment ? 1.2 : 2.8));
      if (avoid(s, u) || out.some(o => o.dir === g.dir && Math.abs(o.s - s) < 15)) continue;
      if (layout.accesses.some(a => a.side === side && s >= a.from-8 && s <= a.to+8)) continue;
      if (layout.ramps.some(r => r.dir === g.dir && r.pAt(s) >= -3 && r.pAt(s) <= r.length+3)) continue;
      if (segment) {
        const country = layout.path?.country(s);
        const limit = limits?.[country];
        const mph = country === "GB";
        const value = Math.round(sec.speed / (mph ? 16.09344 : 10)) * 10;
        const cap = limit && !limit.advisory ? limit.speed : mph ? 70 : Infinity;
        g.speed = Math.min(value, cap);
        g.unit = mph ? "mph" : "km/h";
      }
      out.push({...g, s, u});
      break;
    }
  }
  return out;
}
