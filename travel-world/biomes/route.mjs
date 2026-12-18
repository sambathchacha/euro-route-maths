/* V7.5 · biomes d'un trajet : une région par tronçon de 100 m (15 tronçons, comme regions.mjs plan()),
 * transitions douces entre deux régions voisines, et configuration des villes de départ et d'arrivée.
 * Aucun appel au générateur aléatoire de la scène : les choix discrets utilisent un hachage de la position,
 * pour que l'ordre des tirages (et donc Stockholm–Oslo) reste identique. Données pures, testables sous Node. */
import {route} from "../atlas/index.mjs";
import {corridor} from "./corridor.mjs";
import catalog from "../catalog.json" with { type: "json" };
import { REGIONS, regionAt } from "./regions.mjs";
import { CITIES, COUNTRIES } from "./cities.mjs";

export const PARTS = 15;
export const LENGTH = 1500; // longueur de la piste du monde 3D
export const BLEND = 60; // demi-largeur d'une transition (m)

const ROAD_MAPS = new Set(["europe", "france"]);
const nordic = (j) => j.map === "europe" && ((j.from === "stockholm" && j.to === "oslo") || (j.from === "oslo" && j.to === "stockholm"));

const query = () => {
  try {
    return typeof location !== "undefined" ? new URLSearchParams(location.search).get("biomes") : null;
  } catch {
    return null;
  }
};

/* Le moteur V7 s'applique-t-il à ce trajet ? Stockholm–Oslo toujours (pilote V7.0–V7.4) ; les autres trajets routiers
 * des cartes Europe et France si les deux villes sont configurées. `?biomes=off` revient au rendu V6 hors pilote. */
export function isV7Route(j, enabled = query() !== "off") {
  if (!j) return false;
  if (nordic(j)) return true;
  if (!enabled || !ROAD_MAPS.has(j.map) || (j.mode && j.mode !== "car")) return false;
  const m = catalog.maps[j.map];
  return !!(CITIES[j.from] && CITIES[j.to] && m?.cities[j.from] && m?.cities[j.to] &&
    m.routes.some((r) => (r.a === j.from && r.b === j.to) || (r.a === j.to && r.b === j.from)));
}

// Hachage entier → [0, 1) (mulberry32 d'un seul pas).
export function hash(n) {
  let t = (Math.imul(n | 0, 0x9e3779b1) + 0x6d2b79f5) | 0;
  t = Math.imul(t ^ (t >>> 15), t | 1);
  t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
  return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
}

const smooth = (x) => (x <= 0 ? 0 : x >= 1 ? 1 : x * x * (3 - 2 * x));

/* Régions des 15 tronçons : les deux premiers et les deux derniers prennent la région de la ville (abords urbains),
 * les autres la région du point interpolé entre les deux villes. */
export function partRegions(j, data=route(j)) {
  if (nordic(j)) return Array(PARTS).fill("scandinavia");
  if(data)return data.parts;
  const m = catalog.maps[j.map];
  const a = m.cities[j.from], b = m.cities[j.to];
  const ca = CITIES[j.from], cb = CITIES[j.to];
  return Array.from({ length: PARTS }, (_, i) => {
    if (i < 2) return ca.region;
    if (i > PARTS - 3) return cb.region;
    const f = (i + 0.5) / PARTS;
    return regionAt(a.lon + (b.lon - a.lon) * f, a.lat + (b.lat - a.lat) * f);
  });
}

const cityConfig = (id, map) => {
  const c = CITIES[id];
  const style = c.style || c.region;
  return {
    id,
    name: catalog.maps[map]?.cities[id]?.name || c.local,
    local: c.local,
    country: c.country,
    region: c.region,
    style,
    water: !!c.water,
    urban: c.urban || null,
    floors: c.floors || REGIONS[style].architecture.urban.floors,
    colors: REGIONS[style].architecture.urban.colors,
    core: REGIONS[style].architecture.urban.core,
    paving: REGIONS[style].architecture.urban.paving,
    rest: COUNTRIES[c.country].rest,
    flag: COUNTRIES[c.country].flag,
  };
};

/* Biomes d'un trajet. s = position sur la piste (0..LENGTH, dans le sens du trajet affiché).
 * weights(s) → [[id, poids], …] (somme 1, au plus deux régions) ; at(s) → région dominante ;
 * mix(s, get) → moyenne pondérée de get(region) (nombre ou tableau) ; pick(s, salt) → région tirée selon les poids,
 * sans consommer le générateur de la scène. */
export function routeBiomes(j) {
  if (!isV7Route(j, true)) return null;
  const data=nordic(j)?null:route(j);
  const ids = partRegions(j,data);
  const regions = ids.map((id) => REGIONS[id]);
  const size = LENGTH / PARTS;
  const index = (s) => Math.max(0, Math.min(PARTS - 1, Math.floor(s / size)));
  const weights = (s) => {
    const i = index(s), here = ids[i];
    const local = s - i * size;
    // Frontière la plus proche (début ou fin du tronçon) avec une région différente.
    let other = null, d = Infinity;
    if (i > 0 && ids[i - 1] !== here && local < d) (other = ids[i - 1]), (d = local);
    if (i < PARTS - 1 && ids[i + 1] !== here && size - local < d) (other = ids[i + 1]), (d = size - local);
    if (!other || d >= BLEND) return [[here, 1]];
    const w = 0.5 * smooth(1 - d / BLEND);
    return [[here, 1 - w], [other, w]];
  };
  const mix = (s, get) => {
    const ws = weights(s);
    let out = null;
    for (const [id, w] of ws) {
      const v = get(REGIONS[id]);
      if (Array.isArray(v)) out = out ? out.map((x, k) => x + v[k] * w) : v.map((x) => x * w);
      else out = (out ?? 0) + v * w;
    }
    return out;
  };
  const pick = (s, salt = 0) => {
    const ws = weights(s);
    if (ws.length === 1) return ws[0][0];
    return hash(Math.round(s * 16) * 31 + salt) < ws[0][1] ? ws[0][0] : ws[1][0];
  };
  const counts = {};
  for (const id of ids) counts[id] = (counts[id] || 0) + 1;
  const dominant = Object.entries(counts).sort((x, y) => y[1] - x[1] || ids.indexOf(x[0]) - ids.indexOf(y[0]))[0][0];
  const from = cityConfig(j.from, j.map), to = cityConfig(j.to, j.map);
  if(data)for(const [city,identity] of [[from,data.departure],[to,data.arrival]]){
    city.identity=identity;
    city.colors=identity.palette.map(hex=>parseInt(hex.slice(1),16));
    city.core=identity.zones[0].templates;
  }
  const road = (catalog.maps[j.map].routes.find((r) => (r.a === j.from && r.b === j.to) || (r.a === j.to && r.b === j.from))?.road || "").split(" · ")[0];
  return {
    corridor:data?corridor(data):null,
    ids,
    regions,
    dominant,
    unique: Object.keys(counts),
    from,
    to,
    weights,
    at: (s) => ids[index(s)],
    region: (s) => REGIONS[ids[index(s)]],
    mix,
    pick,
    // Pays (donc langue des panneaux) : celui de la ville la plus proche.
    country: (s) => (s < LENGTH / 2 ? from.country : to.country),
    rest: (s) => (s < LENGTH / 2 ? from.rest : to.rest),
    // Textes des panneaux de l'autoroute multivoie (hors pilote, dont l'E18 garde ses textes suédois et norvégiens).
    labels: nordic(j) ? null : { from: from.local, to: to.local, road, rest: [from.rest, to.rest], length: LENGTH },
  };
}
