// V7.4 · adaptateur des 12 gabarits au contrat « Fournisseur de bâtiments » du moteur urbain de Codex
// (branche feature/v7-urban-engine, travel-world/urban/README.md). Aucun import du moteur : seul le contrat est suivi.
//
//   const provider = await createBuildingProvider({ renderer, profile, baseURL: "library/v74/" });
//   createUrban({ ..., profile, buildings: provider.buildSector });
//   urban.update(s, light); provider.update(light);   // nuit et pluie de la bibliothèque (hors contrat actuel)
//   urban.dispose(); provider.dispose();              // catalogue libéré après le moteur
//
// Contrat : buildSector({ lots, profile, detail, start, end }) synchrone → { root, release() } ou null.
// Lot : id, city, zone, type (H1…I1), variant 0–3, color sRGB entier, floors, width, height, depth, s, u, matrix
// (pose sans échelle, pivot au centre du pied, X le long de la façade, +Y haut, +Z vers la rue = façade principale ici).
import { Box3 } from "three";
import { createUrbanLibrary } from "./library.mjs";
import { TEMPLATES, STYLES } from "./catalog.mjs";
import { buildShape } from "./geometry.mjs";

const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const MARGIN = 0.9; // débord admis au-delà de la largeur du lot (avant-toits, corniches), deux côtés cumulés

// Paramètres d'un gabarit ajustés à l'emprise du lot : jamais plus large que le lot, nombre d'étages respecté
// dans les bornes structurelles du gabarit (une tour C1 garde au moins 6 niveaux, une maison R3 au plus 2).
export const FIT = {
  H1: (w, d, f) => ({ bays: clamp(Math.floor((w - 1.2) / 3), 3, 9), depth: clamp(d, 10, 16), floors: clamp(f, 3, 8) }),
  H2: (w, d, f) => ({ width: clamp(w, 6, 11), depth: clamp(d, 8, 13), floors: clamp(f, 2, 5) }),
  H3: (w, d, f) => ({ width: clamp(w, 14, 26), depth: clamp(d, 12, 20), floors: clamp(f, 3, 7) }),
  R1: (w, d, f) => ({ bays: clamp(Math.floor((w - 1) / 3), 4, 20), depth: clamp(d, 10, 13), floors: clamp(f, 3, 10) }),
  R2: (w, d, f) => ({ bays: clamp(Math.floor((w - 0.8) / 3.2), 4, 9), depth: clamp(d, 11, 15), floors: clamp(f, 3, 8) }),
  R3: (w, d, f) => ({ width: clamp(w, 7, 11), depth: clamp(d, 6.5, 8.5), floors: clamp(f, 1, 2) }),
  C1: (w, d, f) => ({ side: clamp(Math.min(w, d / 0.92), 14, 28), floors: clamp(f, 6, 20) }),
  C2: (w, d, f) => ({ bays: clamp(Math.floor((w - 0.8) / 2.8), 4, 22), depth: clamp(d, 12, 19), floors: clamp(f, 2, 6) }),
  C3: (w, d, f) => ({ bays: clamp(Math.floor((w - 0.6) / 3.4), 3, 10), depth: clamp(d, 11, 16), floors: clamp(f, 3, 8) }),
  M1: (w, d) => ({ width: clamp(w, 12, 56), depth: clamp(d - 2.5, 9, 36) }), // quais arrière en saillie de 2,2
  M2: (w, d) => ({ width: clamp(w, 10, 16), pumps: clamp(Math.floor((w - 6) / 5), 1, 4), gap: d < 14 ? 1.5 : 3, fore: clamp(d + 4 - 9.3 - (d < 14 ? 1.5 : 3), 3.5, 13) }),
  I1: (w, d) => ({ width: clamp(w, 14, 84), depth: clamp(d, 12, 52), docks: clamp(Math.round(w / 8), 1, 10) }),
};
const hash = s => { let h = 2166136261; for (const ch of String(s)) h = Math.imul(h ^ ch.charCodeAt(0), 16777619); return h >>> 0; };
const TINTED = /^[HR]/; // la palette de la ville teinte les façades enduites historiques et résidentielles

const FRONT = 4; // saillie admise côté rue (auvents, balcons) : le recul minimal du plan est de 5
const cache = new Map();

/** Configuration de bâtiment pour un lot, ou null si aucun gabarit ne tient. Pure, déterministe, mise en cache par lot.
 *  Ajustement sur le volume réellement construit (LOD0) : largeur ≤ lot + MARGIN, arrière aligné sur le fond du lot,
 *  saillie côté rue ≤ FRONT. Sinon réduction progressive, puis repli vers un gabarit étroit (H2, R3). */
export function lotConfig(lot) {
  const key = [lot.id, lot.type, lot.variant, lot.city, lot.style, lot.width, lot.depth, lot.floors, lot.color].join("|");
  if (cache.has(key)) return withMatrix(cache.get(key), lot);
  const city=(lot.style||lot.city).toLowerCase(); // V7.5 : style régional (cities.mjs), sinon le nom de la ville
  const style = STYLES[city] ? city : "base";
  const seed = (hash(lot.id) % 9973) * 4 + (lot.variant | 0) + 1;
  let found = null;
  search: for (const template of [lot.type, "H2", "R3"]) {
    const fit = TEMPLATES[template] && FIT[template];
    if (!fit) continue;
    for (let k = 1; k >= 0.55; k -= 0.05) {
      const params = { seed, ...fit(lot.width * k, lot.depth * k, lot.floors) };
      const b = bounds(template, params);
      const W = b.max[0] - b.min[0], D = b.max[2] - b.min[2];
      if (W > lot.width + MARGIN || D > lot.depth + FRONT) continue;
      const dz = -lot.depth / 2 - b.min[2]; // fond du volume sur le fond du lot
      if (b.max[2] + dz > lot.depth / 2 + FRONT) continue;
      found = { template, style, seed, params, dz, height: b.max[1], tint: TINTED.test(template) ? lot.color : null, fallback: template !== lot.type, shrink: +k.toFixed(2) };
      break search;
    }
  }
  if (cache.size > 4000) cache.clear();
  cache.set(key, found);
  return withMatrix(found, lot);
}
function withMatrix(cfg, lot) {
  if (!cfg) return null;
  const m = lot.matrix ? lot.matrix.clone() : null;
  if (m && cfg.dz) { const e = m.elements; for (let i = 0; i < 3; i++) e[12 + i] += e[8 + i] * cfg.dz; } // translation le long de +Z local
  return { ...cfg, matrix: m };
}
function bounds(template, params) {
  const res = buildShape(TEMPLATES[template].shape(params), 0);
  const min = [Infinity, Infinity, Infinity], max = [-Infinity, -Infinity, -Infinity];
  for (const g of Object.values(res.groups)) {
    g.computeBoundingBox();
    const bb = g.boundingBox;
    min[0] = Math.min(min[0], bb.min.x); min[1] = Math.min(min[1], bb.min.y); min[2] = Math.min(min[2], bb.min.z);
    max[0] = Math.max(max[0], bb.max.x); max[1] = Math.max(max[1], bb.max.y); max[2] = Math.max(max[2], bb.max.z);
    g.dispose();
  }
  return { min, max };
}

/** Fournisseur synchrone : la bibliothèque (matériaux, textures) doit être créée avant le montage du moteur. */
export async function createBuildingProvider({ renderer, profile = "high", baseURL, cityBudget=false, fetchJSON } = {}) {
  const lib = await createUrbanLibrary({ renderer, profile, baseURL, cityBudget, fetchJSON });
  const stats = { sectors: 0, lots: 0, skipped: 0, fallback: 0, triangles: 0, calls: 0 }; // secteurs montés
  const live = new Set();
  let villa=null;
  async function preload(){
    if(profile==="low" || villa)return;
    const b=lib.building({variant:"R3-villa",style:"base",seed:74});
    try{
      await b.ready;
      const bounds=new Box3().setFromObject(b.levels[0]);
      if(bounds.isEmpty())throw Error("Empty villa");
      villa={b,bounds};
    }catch(error){b.dispose();console.warn("R3 modulaire",error)}
  }
  function externalHeight(lot){
    if(!villa||!lot.external||lot.type!=="R3")return null;
    const {min,max}=villa.bounds;
    return max.x-min.x<=lot.width&&max.z-min.z<=lot.depth?max.y-min.y:null;
  }
  function buildSector({ lots, profile: p, detail }) {
    if (p && p !== lib.profile) return null; // profil différent : le moteur doit être recréé avec un autre catalogue
    const entries = [], models=[];
    let skipped = 0, fallback = 0;
    for (const lot of lots) {
      if(externalHeight(lot)){
        const o=villa.b.levels[detail?0:2].clone();
        o.applyMatrix4(lot.matrix);
        models.push(o);
        continue;
      }
      const cfg = lotConfig(lot);
      if (!cfg) { skipped++; continue; }
      if (cfg.fallback) fallback++;
      entries.push(cfg);
    }
    if (!entries.length&&!models.length) return null;
    // Moteur : detail = secteur proche. LOD0 (LOD1 en Low) ou volumes LOD2 au-delà.
    const lod = detail ? (lib.profile === "low" ? 1 : 0) : 2;
    const part = lib.batch(entries, lod);
    for(const o of models){
      part.root.add(o);
      o.traverse(m=>{if(m.isMesh){part.calls++;part.triangles+=(m.geometry.index?.count??m.geometry.attributes.position.count)/3}});
    }
    const count=entries.length+models.length;
    stats.sectors++; stats.lots += count; stats.skipped += skipped; stats.fallback += fallback; stats.triangles += part.triangles; stats.calls += part.calls;
    live.add(part);
    return {
      root: part.root,
      release() {
        if (!live.delete(part)) return;
        stats.sectors--; stats.lots -= count; stats.skipped -= skipped; stats.fallback -= fallback; stats.triangles -= part.triangles; stats.calls -= part.calls;
        for(const o of models)o.removeFromParent();
        part.release();
      },
    };
  }
  return {
    library: lib,preload,externalHeight,
    buildSector,
    /** À appeler avec la lumière transmise à urban.update : darkness, rain, shelter (0 à 1). */
    update({ darkness = 0, lamps = darkness, rain = 0, shelter = 0 } = {}) {
      lib.setNight(lamps * (1 - shelter));
      lib.setWet(rain * (1 - shelter));
    },
    stats: () => ({ ...stats, ...lib.stats(),villa:!!villa,night:lib.shared.uNight.value,wet:lib.shared.uWet.value }),
    dispose() {
      for (const part of live) part.release();
      live.clear();
      villa?.b.dispose();
      lib.dispose();
    },
  };
}

/** Volume construit d'une configuration, dans le repère du lot (décalage dz compris) : pour les tests. */
export function lotBounds(cfg) {
  const b = bounds(cfg.template, cfg.params);
  b.min[2] += cfg.dz; b.max[2] += cfg.dz;
  return b;
}
export const LIMITS = { MARGIN, FRONT };
