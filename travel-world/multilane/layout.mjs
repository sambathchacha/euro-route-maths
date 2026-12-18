/* Euro-Route Maths V7 · structure routière multivoie (sans Three.js, sans apparence).
 *
 * Repère du moteur : s suit l'axe du trajet (sens de marche du joueur), u est positif à droite.
 * Circulation à droite : le sens +1 roule à u > 0, le sens −1 à u < 0. L'axe u = 0 est le milieu du
 * terre-plein central (ou la ligne médiane d'une route 1×1).
 *
 * Voies numérotées depuis l'extérieur : 0 = voie de droite (celle du joueur), 1, 2 vers le centre.
 * La voie auxiliaire (insertion, décélération, aire) porte l'indice −1, à l'extérieur de la voie 0.
 *
 * Une seule description physique sert aux deux sens de trajet : `createLayout(spec, { reverse: true })`
 * relit la même route depuis l'autre extrémité. Les transitions sont centrées sur les limites de
 * section, donc identiques dans les deux sens. */

export const smooth = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};

/* Profils en travers. Ajouter un type = ajouter une entrée (ex. 2×4 : nF 4, nB 4). Largeurs en mètres.
 * shoulder : accotement revêtu (bande d'arrêt d'urgence sur autoroute). verge : bande de gravier.
 * density : véhicules par kilomètre et par sens au profil élevé. speed : vitesse de référence (km/h). */
export const TYPES = {
  "1x1": { name: "Route 1×1", nF: 1, nB: 1, lane: 3.65, median: 0, shoulder: 0.35, verge: 2.2, divider: "line", speed: 80, density: 6 },
  "2+1": { name: "Route 2+1", nF: 2, nB: 1, lane: 3.5, median: 0.6, shoulder: 0.6, verge: 2, divider: "cable", speed: 100, density: 8 },
  "1+2": { name: "Route 2+1", nF: 1, nB: 2, lane: 3.5, median: 0.6, shoulder: 0.6, verge: 2, divider: "cable", speed: 100, density: 8 },
  "2x2": { name: "Autoroute 2×2", nF: 2, nB: 2, lane: 3.5, median: 2.5, shoulder: 2.5, verge: 1.5, divider: "rail", speed: 110, density: 12, motorway: true },
  "2x3": { name: "Autoroute urbaine 2×3", nF: 3, nB: 3, lane: 3.5, median: 1, shoulder: 2.5, verge: 1.5, divider: "concrete", speed: 90, density: 18, motorway: true },
};
const MIRROR = { "2+1": "1+2", "1+2": "2+1" };
const NUMERIC = ["nF", "nB", "lane", "median", "shoulder", "verge", "speed", "density"];

/* Rampe d'échangeur ou d'aire : centre à `gap(p)` au-delà du bord de la chaussée principale.
 * exit : part de la voie auxiliaire au musoir (gore) et s'écarte ; entry : arrive et rejoint la voie auxiliaire. */
function rampShape(r) {
  const L = r.length,
    D = r.offset,
    H = r.rise || 0;
  return {
    // p ∈ [0, L] dans le sens de marche de la rampe.
    s: (p) => (r.kind === "exit" ? r.gore + r.dir * p : r.gore - r.dir * (L - p)),
    gap: (p) => D * smooth(0, 1, r.kind === "exit" ? p / L : 1 - p / L),
    rise: (p) => H * smooth(0.25, 1, r.kind === "exit" ? p / L : 1 - p / L),
  };
}

export function createLayout(spec, { reverse = false } = {}) {
  const L = spec.length,
    T = spec.taper ?? 90,
    segs = [...spec.segments].sort((a, b) => a.from - b.from);
  if (!segs.length || segs[0].from !== 0) throw RangeError("La première section commence à 0");
  for (const g of segs) if (!TYPES[g.type]) throw RangeError("Type de route inconnu : " + g.type);
  const bounds = segs.slice(1).map((g, i) => {
    const prev = segs[i],
      next = segs[i + 2]?.from ?? L,
      // Transition centrée, jamais plus longue que la moitié des sections voisines.
      half = Math.min(T / 2, (g.from - prev.from) / 2, (next - g.from) / 2);
    return { at: g.from, half, a: TYPES[prev.type], b: TYPES[g.type], from: prev.type, to: g.type };
  });
  const aux = (spec.aux || []).map((a) => ({ taper: 60, ...a }));
  const ramps = (spec.ramps || []).map((r) => ({ ...r, shape: rampShape(r) }));

  // Coupe en travers dans le repère d'origine (sens de la spécification).
  function base(s) {
    let i = 0;
    while (i + 1 < segs.length && segs[i + 1].from <= s) i++;
    let A = TYPES[segs[i].type],
      B = A,
      k = 0,
      from = segs[i].type,
      to = from;
    for (const b of bounds)
      if (Math.abs(s - b.at) < b.half) (A = b.a), (B = b.b), (k = smooth(b.at - b.half, b.at + b.half, s)), (from = b.from), (to = b.to);
    const sec = { s, k, from, to, type: k < 0.5 ? from : to, name: (k < 0.5 ? A : B).name, motorway: !!(k < 0.5 ? A : B).motorway };
    for (const key of NUMERIC) sec[key] = A[key] + (B[key] - A[key]) * k;
    // Séparateur : poids de chaque type ; une glissière n'apparaît qu'au-delà de la moitié de la transition.
    sec.dividers = {};
    sec.dividers[A.divider] = (sec.dividers[A.divider] || 0) + 1 - k;
    sec.dividers[B.divider] = (sec.dividers[B.divider] || 0) + k;
    sec.auxF = 0;
    sec.auxB = 0;
    sec.rampF = Infinity;
    sec.rampB = Infinity;
    for (const a of aux) {
      const along = a.dir > 0 ? s - a.from : a.to - s,
        len = a.to - a.from;
      if (along < 0 || along > len) continue;
      const w = a.kind === "exit" ? smooth(0, a.taper, along) : 1 - smooth(len - a.taper, len, along);
      if (a.dir > 0) sec.auxF = Math.max(sec.auxF, w);
      else sec.auxB = Math.max(sec.auxB, w);
    }
    // Écart entre la chaussée et une rampe voisine : l'accotement s'efface au musoir.
    for (const r of ramps) {
      const s0 = Math.min(r.shape.s(0), r.shape.s(r.length)),
        s1 = Math.max(r.shape.s(0), r.shape.s(r.length));
      if (s < s0 || s > s1) continue;
      const p = r.kind === "exit" ? (s - r.gore) * r.dir : r.length - (r.gore - s) * r.dir;
      const g = r.shape.gap(Math.min(r.length, Math.max(0, p)));
      if (r.dir > 0) sec.rampF = Math.min(sec.rampF, g);
      else sec.rampB = Math.min(sec.rampB, g);
    }
    return sec;
  }
  // Lecture dans le sens du trajet : miroir de la route d'origine, sens échangés.
  function section(s) {
    if (!reverse) return base(s);
    const b = base(L - s),
      sec = { ...b, s, nF: b.nB, nB: b.nF, auxF: b.auxB, auxB: b.auxF, rampF: b.rampB, rampB: b.rampF };
    sec.type = MIRROR[b.type] || b.type;
    sec.from = MIRROR[b.to] || b.to;
    sec.to = MIRROR[b.from] || b.from;
    sec.k = 1 - b.k;
    return sec;
  }
  const mapS = (s) => (reverse ? L - s : s),
    mapDir = (d) => (reverse ? -d : d);

  /* Bords d'une chaussée (sens d) en valeur absolue de u. */
  function side(sec, d) {
    const n = d > 0 ? sec.nF : sec.nB,
      aux = d > 0 ? sec.auxF : sec.auxB,
      gap = d > 0 ? sec.rampF : sec.rampB,
      inner = sec.median,
      regular = inner + n * sec.lane,
      edge = regular + aux * sec.lane,
      // Au musoir, l'accotement laisse la place à la rampe (au moins 0,3 m d'îlot).
      shoulder = Math.max(0, Math.min(sec.shoulder, gap - 0.3)),
      paved = edge + shoulder;
    return { n, aux, inner, regular, edge, paved, outer: paved + sec.verge };
  }
  /* Centre (u signé) de la voie k du sens d ; k = −1 : voie auxiliaire. */
  function laneU(sec, d, k) {
    const e = side(sec, d);
    if (k < 0) return d * (e.regular + (e.aux * sec.lane) / 2);
    return d * (e.regular - (k + 0.5) * sec.lane);
  }
  /* Voies entières disponibles (une voie en cours d'apparition ne compte pas). */
  function lanes(s, d) {
    const sec = section(s);
    return Math.floor((d > 0 ? sec.nF : sec.nB) + 1e-6);
  }
  function auxAt(s, d) {
    const sec = section(s);
    return d > 0 ? sec.auxF : sec.auxB;
  }
  /* Rampes dans le repère du trajet. */
  const journeyRamps = ramps.map((r, id) => {
    const sh = r.shape;
    return {
      id,
      kind: r.kind,
      dir: mapDir(r.dir),
      length: r.length,
      gore: mapS(r.gore),
      cross: r.cross,
      lane: r.lane ?? 4,
      // Abscisse p de la rampe à la position s du trajet (rampes parallèles à l'axe en s).
      pAt(s) {
        const b = mapS(s);
        return r.kind === "exit" ? (b - r.gore) * r.dir : r.length - (r.gore - b) * r.dir;
      },
      // Point de la rampe : s du trajet, u signé du centre, élévation relative au sol.
      at(p) {
        const s = mapS(sh.s(p)),
          sec = section(s),
          d = mapDir(r.dir),
          e = side({ ...sec, auxF: 0, auxB: 0, rampF: Infinity, rampB: Infinity }, d);
        return { s, u: d * (e.regular + (r.lane ?? 4) / 2 + sh.gap(p)), rise: sh.rise(p) };
      },
    };
  });
  const journeyAux = aux.map((a) => ({ ...a, dir: mapDir(a.dir), from: Math.min(mapS(a.from), mapS(a.to)), to: Math.max(mapS(a.from), mapS(a.to)) }));
  const crossings = (spec.crossings || []).map((c) => ({ ...c, s: mapS(c.s) }));
  const pads = (spec.pads || []).map((a) => ({ ...a, dir: mapDir(a.dir), from: Math.min(mapS(a.from), mapS(a.to)), to: Math.max(mapS(a.from), mapS(a.to)) }));
  const signs = (spec.signs || []).map((g) => ({ ...g, s: mapS(g.s), dir: mapDir(g.dir) }));
  const accesses = (spec.accesses || []).map((a) => ({ ...a, side: mapDir(a.side || 1), from: Math.min(mapS(a.from), mapS(a.to)), to: Math.max(mapS(a.from), mapS(a.to)) }));
  const segments = segs.map((g, i) => {
    const a = g.from,
      b = segs[i + 1]?.from ?? L;
    return { type: reverse ? MIRROR[g.type] || g.type : g.type, from: Math.min(mapS(a), mapS(b)), to: Math.max(mapS(a), mapS(b)), label: g.label };
  });
  if (reverse) segments.reverse();
  return {
    length: L,
    reverse,
    segments,
    aux: journeyAux,
    ramps: journeyRamps,
    crossings,
    accesses,
    pads,
    signs,
    section,
    side,
    laneU,
    lanes,
    auxAt,
    /* Décalage latéral du joueur : centre de la voie de droite, continu dans les transitions. */
    playerU: (s) => laneU(section(s), 1, 0),
    /* Demi-largeur totale (gravier compris) des deux côtés, pour raccorder le terrain. */
    extent(s) {
      const sec = section(s);
      return [side(sec, -1).outer, side(sec, 1).outer];
    },
    flip: () => createLayout(spec, { reverse: !reverse }),
  };
}
