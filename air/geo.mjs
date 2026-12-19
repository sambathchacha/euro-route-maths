/* V9.1 · géographie approximative le long de l'orthodromie.
 * Masque terre/mer tiré des contours Natural Earth déjà embarqués (1/110 M), biomes par zones climatiques
 * schématiques, heure solaire. Rien n'est une cartographie exacte : il s'agit d'ambiances plausibles. */
import contours from './contours.json' with { type: 'json' };

const rad = Math.PI / 180;
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a, b, x) => {
  const t = clamp((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};

/* ---------- Masque terre/mer : grille équirectangulaire de 0,5°, remplie par balayage ---------- */
const W = 720,
  H = 360;
let mask = null;
export function landMask() {
  if (mask) return mask;
  mask = new Uint8Array(W * H);
  for (const [, polys] of contours)
    for (const rings of polys) {
      const ring = rings[0];
      if (!ring || ring.length < 3) continue;
      let lo = 90,
        hi = -90;
      for (const [, y] of ring) (lo = Math.min(lo, y)), (hi = Math.max(hi, y));
      const r0 = Math.max(0, Math.floor((90 - hi) * 2)),
        r1 = Math.min(H - 1, Math.ceil((90 - lo) * 2));
      for (let r = r0; r <= r1; r++) {
        const lat = 90 - (r + 0.5) / 2,
          xs = [];
        for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
          const [x1, y1] = ring[i],
            [x2, y2] = ring[j];
          if (y1 > lat !== y2 > lat) xs.push(x1 + ((lat - y1) * (x2 - x1)) / (y2 - y1));
        }
        xs.sort((a, b) => a - b);
        for (let k = 0; k + 1 < xs.length; k += 2) {
          const c0 = Math.max(0, Math.ceil((xs[k] + 180) * 2 - 0.5)),
            c1 = Math.min(W - 1, Math.floor((xs[k + 1] + 180) * 2 - 0.5));
          for (let c = c0; c <= c1; c++) mask[r * W + c] = 1;
        }
      }
    }
  // Antarctique, absent des contours : calotte au sud de 66° S.
  for (let r = 312; r < H; r++) mask.fill(1, r * W, (r + 1) * W);
  return mask;
}
/* Fraction de terre interpolée (0 mer, 1 terre). */
export function land(lat, lon) {
  const m = landMask();
  const y = clamp((90 - lat) * 2 - 0.5, 0, H - 1),
    x = ((((lon + 180) * 2 - 0.5) % W) + W) % W;
  const r = Math.floor(y),
    c = Math.floor(x),
    fy = y - r,
    fx = x - c;
  const at = (rr, cc) => m[Math.min(H - 1, rr) * W + (cc % W)];
  return (
    (at(r, c) * (1 - fx) + at(r, c + 1) * fx) * (1 - fy) + (at(r + 1, c) * (1 - fx) + at(r + 1, c + 1) * fx) * fy
  );
}

/* ---------- Biomes schématiques ---------- */
export const BIOMES = [
  'farm', // plaines agricoles
  'forest', // forêts tempérées et boréales
  'alpine', // montagnes
  'desert',
  'savanna',
  'tropical', // forêts tropicales
  'rice', // rizières
  'plateau', // hauts plateaux
  'snow', // régions enneigées
];
// [biome, lat min, lat max, lon min, lon max] : boîtes à bords adoucis (3°), aucune prétention cartographique.
const ZONES = [
  ['desert', 16, 32, -17, 33], ['desert', 15, 31, 36, 58], ['desert', 24, 36, 55, 72], ['desert', 37, 46, 78, 112],
  ['desert', -32, -19, 118, 146], ['desert', 26, 37, -117, -103], ['desert', -28, -17, -71, -68], ['desert', -28, -19, 13, 22],
  ['tropical', -12, 5, -75, -48], ['tropical', -5, 5, 9, 30], ['tropical', -8, 8, 95, 152], ['tropical', 7, 18, -92, -77],
  ['tropical', 4, 8, -13, 8], ['tropical', -25, -12, 44, 51],
  ['rice', 9, 24, 95, 110], ['rice', 22, 32, 105, 122], ['rice', 18, 27, 80, 92], ['rice', -8.5, -5.5, 105, 115],
  ['rice', 8, 14, 76, 81], ['rice', 33, 38, 126, 130], ['rice', 31, 36, 130, 141],
  ['savanna', 6, 16, -17, 40], ['savanna', -18, -6, 15, 41], ['savanna', -20, -8, -55, -42], ['savanna', -18, -11, 122, 146],
  ['savanna', 12, 24, 73, 82], ['savanna', 4, 11, -73, -62], ['savanna', 43, 52, 48, 85], ['savanna', -38, -30, -64, -57],
  ['plateau', 28, 38, 78, 100], ['plateau', 6, 14, 36, 42], ['plateau', 28, 36, 50, 60], ['plateau', -22, -14, -70, -65],
  ['plateau', 17, 23, -104, -97], ['plateau', 37, 40, 30, 42], ['plateau', 40, 50, 88, 115],
  ['alpine', 44, 48, 5.5, 16], ['alpine', 27, 30.5, 78, 95], ['alpine', 35, 58, -122, -106], ['alpine', -50, 8, -78, -67],
  ['alpine', 41, 44, 38, 48], ['alpine', 42, 43.3, -2, 3], ['alpine', 32, 37, 62, 75], ['alpine', 60, 69, 6, 16],
  ['alpine', 45, 49, 22, 27], ['alpine', 35, 38, 136, 140], ['alpine', -45, -41, 169, 172], ['alpine', 37, 43, 70, 80],
];
const soft = (x, a, b, e = 3) => smooth(a - e, a + e, x) * (1 - smooth(b - e, b + e, x));
const lonIn = (lon, a, b) => {
  // Zones sans passage de l'antiméridien ; on ramène la longitude dans [-180, 180].
  const l = ((((lon + 180) % 360) + 360) % 360) - 180;
  return soft(l, a, b);
};
/* Poids des biomes pour un point terrestre (somme 1). */
export function biomes(lat, lon) {
  const w = Object.fromEntries(BIOMES.map((b) => [b, 0]));
  let used = 0;
  for (const [b, a1, a2, o1, o2] of ZONES) {
    const k = soft(lat, a1, a2) * lonIn(lon, o1, o2) * (1 - used * 0.5);
    if (k > 0) (w[b] += k), (used = Math.min(1, used + k));
  }
  const a = Math.abs(lat),
    rest = Math.max(0, 1 - Object.values(w).reduce((s, x) => s + x, 0));
  if (rest > 0) {
    // Défaut selon la latitude : tropiques humides, tempéré agricole, boréal forestier, polaire.
    const polar = smooth(62, 68, a),
      boreal = smooth(50, 56, a) * (1 - polar),
      temperate = smooth(22, 30, a) * (1 - smooth(50, 56, a)),
      tropic = 1 - smooth(22, 30, a);
    w.snow += rest * polar;
    w.forest += rest * boreal;
    w.farm += rest * temperate * 0.72;
    w.forest += rest * temperate * 0.28;
    w.savanna += rest * tropic * 0.55;
    w.tropical += rest * tropic * 0.45;
  }
  const s = Object.values(w).reduce((x, y) => x + y, 0) || 1;
  for (const b of BIOMES) w[b] /= s;
  return w;
}
/* Biome dominant (tests, profils, documentation). */
export function dominant(lat, lon) {
  if (land(lat, lon) < 0.5) return 'ocean';
  const w = biomes(lat, lon);
  return BIOMES.reduce((best, b) => (w[b] > w[best] ? b : best), BIOMES[0]);
}

/* ---------- Orthodromie paramétrée ---------- */
const vec = ({ lat, lon }) => [Math.cos(lat * rad) * Math.cos(lon * rad), Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad)];
export function arc(a, b) {
  const u = vec(a),
    v = vec(b);
  const angle = Math.acos(clamp(u[0] * v[0] + u[1] * v[1] + u[2] * v[2], -1, 1));
  let w = v.map((x, i) => x - u[i] * Math.cos(angle));
  if (Math.hypot(...w) < 1e-9) w = [-Math.sin(a.lon * rad), Math.cos(a.lon * rad), 0];
  const n = Math.hypot(...w);
  w = w.map((x) => x / n);
  const toGeo = ([x, y, z]) => ({ lat: Math.atan2(z, Math.hypot(x, y)) / rad, lon: Math.atan2(y, x) / rad });
  return {
    km: angle * 6371,
    /* Point à la fraction s du trajet, décalé latéralement de d km (positif à droite du sens de vol). */
    at(s, d = 0) {
      const t = angle * s,
        c = Math.cos(t),
        sn = Math.sin(t);
      const p = u.map((q, i) => q * c + w[i] * sn),
        f = u.map((q, i) => -q * sn + w[i] * c);
      // Droite = avant × verticale locale.
      const r = [f[1] * p[2] - f[2] * p[1], f[2] * p[0] - f[0] * p[2], f[0] * p[1] - f[1] * p[0]];
      const k = d / 6371;
      return toGeo(p.map((q, i) => q * Math.cos(k) + r[i] * Math.sin(k)));
    },
    /* Cap vrai (degrés) à la fraction s. */
    heading(s) {
      const p = this.at(s),
        q = this.at(Math.min(1, s + 1e-4)),
        o = s >= 1 ? this.at(s - 1e-4) : p,
        e = s >= 1 ? p : q;
      const [A, B] = s >= 1 ? [o, e] : [p, q];
      const y = Math.sin((B.lon - A.lon) * rad) * Math.cos(B.lat * rad),
        x = Math.cos(A.lat * rad) * Math.sin(B.lat * rad) - Math.sin(A.lat * rad) * Math.cos(B.lat * rad) * Math.cos((B.lon - A.lon) * rad);
      return ((Math.atan2(y, x) / rad) + 360) % 360;
    },
  };
}

/* ---------- Heure solaire ----------
 * Le départ est fixé pour arriver vers 9 h locales sur les vols de plus de 7 h (nuit et aube traversées), sinon
 * on part à 10 h. Déclinaison fixe (+8°), durée réelle approximative à 850 km/h. Ambiance seulement. */
export function clock(from, to, km) {
  const hours = km / 850 + 0.5;
  const arrUTC = hours > 7 ? 9 - to.lon / 15 : 10 - from.lon / 15 + hours;
  const depUTC = arrUTC - hours;
  return {
    hours,
    /* Hauteur du soleil (radians) et azimut (degrés) au point (lat, lon) à la fraction s du vol. */
    sun(s, lat, lon) {
      const utc = depUTC + hours * s,
        solar = (((utc + lon / 15) % 24) + 24) % 24,
        ha = (solar - 12) * 15 * rad,
        dec = 8 * rad,
        la = lat * rad;
      const alt = Math.asin(Math.sin(la) * Math.sin(dec) + Math.cos(la) * Math.cos(dec) * Math.cos(ha));
      const az = Math.atan2(-Math.sin(ha), Math.tan(dec) * Math.cos(la) - Math.sin(la) * Math.cos(ha)) / rad;
      return { alt, az: (az + 360) % 360, solar };
    },
  };
}

/* ---------- Aléa déterministe ---------- */
export function hash(str) {
  let h = 2166136261;
  for (let i = 0; i < str.length; i++) h = Math.imul(h ^ str.charCodeAt(i), 16777619);
  return (h >>> 0) / 4294967296;
}
export function rng(seed) {
  let s = (seed * 4294967296) >>> 0 || 1;
  return () => (s = (Math.imul(s, 1664525) + 1013904223) >>> 0) / 4294967296;
}
/* Bruit de valeur 2D lissé, déterministe, sans table. */
function h2(x, y) {
  let n = Math.imul(x | 0, 374761393) + Math.imul(y | 0, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967296;
}
export function noise(x, y) {
  const i = Math.floor(x),
    j = Math.floor(y),
    fx = x - i,
    fy = y - j,
    u = fx * fx * (3 - 2 * fx),
    v = fy * fy * (3 - 2 * fy);
  const a = h2(i, j),
    b = h2(i + 1, j),
    c = h2(i, j + 1),
    d = h2(i + 1, j + 1);
  return a + (b - a) * u + (c - a) * v + (a - b - c + d) * u * v;
}
export function fbm(x, y, o = 4) {
  let s = 0,
    a = 0.5,
    f = 1;
  for (let i = 0; i < o; i++) (s += a * noise(x * f, y * f)), (a *= 0.5), (f *= 2.03);
  return s / (1 - 0.5 ** o);
}
