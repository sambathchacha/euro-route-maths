/* V7.4 · catalogue déclaratif des 12 gabarits urbains et des identités régionales.
 * Un bâtiment = gabarit (forme paramétrée : emprise, étages, travées, reliefs, toiture) + identité (matériaux,
 * teintes, cellules d'atlas). Changer d'identité ne reconstruit pas la géométrie : seuls les matériaux changent.
 * Régions livrées : Stockholm et Oslo. `base` sert de repli et de point de départ pour les futures régions
 * (ajouter une entrée dans STYLES, sans toucher aux gabarits). Aucune donnée pédagogique ni de progression ici. */

const fore = p => p.fore ?? 13;
const pick = (arr, R) => arr[Math.floor(R() * arr.length) % arr.length];
const mid = (b, n) => b === Math.floor((n - 1) / 2);

// ------------------------------------------------------------------------------------------- gabarits
// shape(p, R) → forme pour geometry.mjs ; params : bornes des variantes (min, max) ; tri : plafonds LOD0/1/2
export const TEMPLATES = {
  H1: {
    name: "Immeuble bourgeois", family: "historique",
    params: { floors: [5, 7], bays: [5, 7], depth: [12, 14] },
    tri: [16000, 4500, 1200],
    shape: (p, R) => ({
      footprint: { w: p.bays * 3.0 + 1.2, d: p.depth }, floors: p.floors, groundH: 4.2, floorH: 3.3, seed: p.seed,
      roles: p.row ? ["front", "blind", "back", "blind"] : ["front", "side", "back", "side"],
      plinth: { h: 0.9 }, ground: { wall2: true },
      bands: [{ floor: 1, profile: "band" }, { floor: 2, profile: "band", below: 0.05 }, { floor: "eave", profile: "cornice" }],
      roof: { type: "mansard", lowerH: 2.9, upperH: 1.1, dormers: true, chimneys: [{ x: -p.bays, z: -1, h: 1.2 }, { x: p.bays, z: -1, h: 1.2 }] },
      facades: {
        front: {
          bay: 3.0, margin: 0.6,
          ground: { pattern: (b, n) => (mid(b, n) ? { group: "ENTRY", slot: 0, w: 1.9, sill: 0, reveal: 0.25, steps: true } : { group: "SHOP", slot: b % 3, w: 2.7, sill: 0.05, frameGroup: "TRIM" }) },
          upper: { pattern: (b, n, f) => (f === 2 ? { slot: 2, w: 1.3, balconet: { slot: 0, h: 0.95 }, pediment: true } : { slot: 0, w: 1.3 }) },
          top: { slot: 0, w: 1.2 },
          balconies: [{ from: 2, to: 2, w: 3.6, d: 0.9, slot: 0, bays: (b, n) => mid(b, n) }],
        },
        side: { bay: 3.2, ground: { slot: 0, w: 1.2, sill: 1.2 }, upper: { slot: 0, w: 1.2 } },
        back: { bay: 3.2, ground: { slot: 1, w: 1.2, sill: 1.1 }, upper: { slot: 1, w: 1.25 } },
      },
    }),
  },
  H2: {
    name: "Maison européenne à pignon", family: "historique",
    params: { floors: [3, 5], width: [7, 9], depth: [10, 13], stepped: [0, 1] },
    tri: [9000, 2600, 600],
    shape: (p, R) => ({
      footprint: { w: p.width, d: p.depth }, floors: p.floors, groundH: 3.4, floorH: 2.9, seed: p.seed,
      roles: p.row ? ["front", "blind", "back", "blind"] : ["front", "side", "back", "side"],
      plinth: { h: 0.6 }, ground: { wall2: false },
      bands: [{ floor: 1, profile: "band" }],
      quoins: p.stepped ? null : { w: 0.45, h: 0.4, out: 0.04 },
      roof: { type: p.stepped ? "stepped" : "gable", ridge: "z", pitch: 52, steps: 5, overhang: 0.25, chimneys: [{ x: 0, z: -p.depth / 4, h: 1.3 }] },
      facades: {
        front: {
          bay: 2.4, margin: 0.5,
          ground: { pattern: (b, n) => (mid(b, n) ? { group: "ENTRY", slot: 0, w: 1.4, sill: 0, steps: true, reveal: 0.2 } : { slot: 0, w: 1.05, sill: 1.0 }) },
          upper: { slot: 0, w: 1.05 },
        },
        side: { bay: 3.2, upper: { slot: 1, w: 1.0 } },
        back: { bay: 2.6, ground: { slot: 1, w: 1.0 }, upper: { slot: 1, w: 1.0 } },
      },
    }),
  },
  H3: {
    name: "Immeuble d'angle historique", family: "historique",
    params: { floors: [5, 6], width: [19, 23], depth: [16, 19] },
    tri: [22000, 6000, 1400],
    shape: (p, R) => ({
      footprint: { type: "chamfer", w: p.width, d: p.depth, c: 4.2 }, floors: p.floors, groundH: 4.4, floorH: 3.3, seed: p.seed,
      roles: ["front", "corner", "front", "back", "blind"],
      plinth: { h: 0.8 }, ground: { wall2: true },
      bands: [{ floor: 1, profile: "band" }, { floor: "eave", profile: "cornice" }],
      roof: { type: "mansard", lowerH: 3.0, upperH: 1.2, dormers: true },
      facades: {
        front: {
          bay: 3.0, margin: 0.5,
          ground: { group: "SHOP", slot: 0, pattern: (b, n, f, R2) => ({ group: "SHOP", slot: b % 3, w: 2.7, sill: 0.05 }) },
          upper: { pattern: (b, n, f) => ({ slot: f === 1 ? 2 : 0, w: 1.3, balconet: f === 1 ? { slot: 0 } : null, pediment: f === 1 }) },
        },
        corner: {
          bay: 3.6, margin: 0.2,
          ground: { group: "ENTRY", slot: 0, w: 2.1, sill: 0, reveal: 0.3, canopy: { depth: 1.0 } },
          upper: { slot: 2, w: 1.4 },
          balconies: [{ from: 1, to: 4, w: 3.2, d: 1.0, slot: 0 }],
        },
        back: { bay: 3.4, ground: { slot: 1, w: 1.2, sill: 1.2 }, upper: { slot: 1, w: 1.2 } },
      },
    }),
  },
  R1: {
    name: "Barre résidentielle", family: "résidentiel",
    params: { floors: [6, 9], bays: [14, 20], depth: [11, 13] },
    tri: [26000, 9000, 1600],
    shape: (p, R) => ({
      footprint: { w: p.bays * 3.0 + 1.0, d: p.depth }, floors: p.floors, groundH: 3.0, floorH: 2.85, seed: p.seed,
      plinth: { h: 0.5 }, ground: { wall2: true },
      bands: [{ floor: 1, profile: "slab" }],
      roof: { type: "flat", parapet: 0.6, overhang: 0 },
      facades: {
        front: {
          bay: 3.0, margin: 0.5,
          ground: { pattern: b => (b % 5 === 2 ? { group: "ENTRY", slot: 1, w: 2.0, sill: 0, canopy: { depth: 1.6 } } : { slot: 1, w: 1.3, sill: 1.0 }) },
          upper: { pattern: b => ({ slot: b % 2 ? 1 : 2, w: b % 2 ? 1.3 : 1.15 }) },
          balconies: [{ from: 1, to: 99, w: 2.7, d: 1.3, slot: 0, bays: b => b % 2 === 0 }],
        },
        side: { bay: 3.4, upper: { slot: 1, w: 1.0 } },
        back: { bay: 3.0, ground: { slot: 1, w: 1.2, sill: 1.1 }, upper: { slot: 1, w: 1.3 } },
      },
    }),
  },
  R2: {
    name: "Immeuble contemporain d'écoquartier", family: "résidentiel",
    params: { floors: [5, 7], bays: [7, 9], depth: [13, 15] },
    tri: [18000, 6000, 1200],
    shape: (p, R) => ({
      footprint: { w: p.bays * 3.2 + 0.8, d: p.depth }, floors: p.floors, groundH: 3.8, floorH: 3.0, seed: p.seed,
      plinth: { h: 0.35 }, ground: { wall2: true },
      bands: [{ floor: 1, profile: "slab", group: "WALL2" }],
      roof: { type: "green", parapet: 0.45, setback: { w: p.bays * 3.2 * 0.45, d: p.depth * 0.6, h: 3.0, z: -1, group: "WALL2" } },
      facades: {
        front: {
          bay: 3.2, margin: 0.4,
          ground: { pattern: (b, n) => ({ group: "SHOP", slot: (b + 1) % 3, w: 2.8, sill: 0.05 }) },
          upper: { pattern: (b, n, f) => ((b + f) % 2 ? { slot: 3, w: 1.8, frame: false } : { slot: 2, w: 1.25, frame: false }) },
          balconies: [{ from: 1, to: 99, w: 3.0, d: 1.8, slot: 1, bays: (b, n, f) => (b + f) % 2 === 0 }],
          pilasters: { w: 0.14, out: 0.3, group: "TRIM" },
        },
        side: { bay: 3.4, upper: { slot: 3, w: 1.6, frame: false } },
        back: { bay: 3.2, ground: { slot: 3, w: 1.6, frame: false }, upper: { slot: 3, w: 1.7, frame: false } },
      },
    }),
  },
  R3: {
    name: "Maison de faubourg scandinave", family: "résidentiel",
    params: { floors: [1, 2], width: [8.5, 11], depth: [7, 8.5] },
    tri: [6000, 1800, 300],
    shape: (p, R) => ({
      footprint: { w: p.width, d: p.depth }, floors: p.floors, groundH: 2.8, floorH: 2.7, seed: p.seed,
      plinth: { h: 0.45 }, cornerBoards: true,
      bands: [{ floor: "eave", profile: "eave", group: "TRIM" }],
      roof: { type: "gable", ridge: "x", pitch: 38, overhang: 0.45, dormers: p.floors === 1 ? { count: 2 } : null, chimneys: [{ x: p.width / 4, z: 0, h: 1.0 }] },
      facades: {
        front: {
          bay: 2.3, margin: 0.6,
          ground: { pattern: (b, n) => (mid(b, n) ? { group: "ENTRY", slot: 0, w: 1.05, sill: 0, canopy: { depth: 1.0 }, steps: true, frameW: 0.14 } : { slot: 1, w: 1.05, frameW: 0.14 }) },
          upper: { slot: 1, w: 1.0, frameW: 0.14 },
        },
        side: { bay: 2.6, ground: { slot: 1, w: 0.95, frameW: 0.14 }, upper: { slot: 1, w: 0.95, frameW: 0.14 } },
        back: { bay: 2.4, ground: { slot: 1, w: 1.0, frameW: 0.14 }, upper: { slot: 1, w: 1.0, frameW: 0.14 } },
      },
    }),
  },
  C1: {
    name: "Tour de bureaux", family: "contemporain",
    params: { floors: [12, 20], side: [22, 28] },
    tri: [24000, 6000, 400],
    shape: (p, R) => ({
      footprint: { w: p.side, d: p.side * 0.92 }, floors: p.floors, groundH: 5.2, floorH: 3.7, seed: p.seed,
      plinth: { h: 0 },
      bands: [{ floor: 1, profile: "slab", group: "METAL" }, { floor: "eave", profile: "coping", group: "METAL" }],
      roof: { type: "flat", parapet: 1.4, setback: { w: p.side * 0.5, d: p.side * 0.4, h: 4.5, group: "METAL" } },
      facades: {
        front: {
          bay: 5.4, margin: 0.4,
          ground: { pattern: (b, n) => (mid(b, n) ? { group: "ENTRY", slot: 1, w: 3.2, sill: 0, canopy: { depth: 3 }, frameGroup: "METAL" } : { group: "SHOP", slot: 2, w: 4.6, sill: 0.05, frameGroup: "METAL" }) },
          upper: { kind: "curtain", spandrel: 0.95, fin: 0.22, slots: (b, n, f, R2) => (R2() < 0.3 ? 1 : R2() < 0.15 ? 2 : 0) },
        },
        side: { bay: 5.4, ground: { group: "SHOP", slot: 2, w: 4.6, sill: 0.05, frameGroup: "METAL" }, upper: { kind: "curtain", spandrel: 0.95, fin: 0.22, slots: (b, n, f, R2) => (R2() < 0.3 ? 1 : 0) } },
      },
    }),
  },
  C2: {
    name: "Immeuble de bureaux horizontal", family: "contemporain",
    params: { floors: [4, 6], bays: [16, 22], depth: [16, 19] },
    tri: [22000, 7000, 900],
    shape: (p, R) => ({
      footprint: { w: p.bays * 2.8 + 0.8, d: p.depth }, floors: p.floors, groundH: 4.2, floorH: 3.6, seed: p.seed,
      plinth: { h: 0.4 }, ground: { wall2: true },
      bands: Array.from({ length: p.floors - 1 }, (_, i) => ({ floor: i + 1, profile: "slab", group: "TRIM" })).concat([{ floor: "eave", profile: "coping", group: "METAL" }]),
      roof: { type: "flat", parapet: 0.8, setback: { w: 12, d: 8, h: 3.2, x: p.bays * 0.6, group: "METAL" } },
      extras: [{ type: "canopy", w: 12, d: 4.5, h: 4.2, thick: 0.45, z: p.depth / 2 + 2.25, posts: [[-5.5, 1.9], [5.5, 1.9]] }],
      facades: {
        front: {
          bay: 2.8, margin: 0.4,
          ground: { pattern: (b, n) => (Math.abs(b - (n - 1) / 2) < 1 ? { group: "ENTRY", slot: 1, w: 2.6, sill: 0, frameGroup: "METAL" } : { slot: 3, w: 2.4, sill: 0.6, frameGroup: "METAL" }) },
          upper: { slot: 3, w: 2.4, sill: 0.5, frameGroup: "METAL", reveal: 0.25 },
          pilasters: { w: 0.3, out: 0.45, group: "TRIM", from: 0 },
        },
        side: { bay: 2.8, ground: { slot: 3, w: 2.3, sill: 0.6, frameGroup: "METAL" }, upper: { slot: 3, w: 2.3, sill: 0.5, frameGroup: "METAL" } },
      },
    }),
  },
  C3: {
    name: "Résidence moderne de front de mer", family: "contemporain",
    params: { floors: [6, 8], bays: [8, 10], depth: [14, 16] },
    tri: [24000, 7000, 1000],
    shape: (p, R) => ({
      footprint: { w: p.bays * 3.4 + 0.6, d: p.depth }, floors: p.floors, groundH: 3.8, floorH: 3.05, seed: p.seed,
      plinth: { h: 0.3 }, ground: { wall2: true },
      bands: [{ floor: "eave", profile: "coping", group: "METAL" }],
      roof: { type: "flat", parapet: 1.1, setback: { w: p.bays * 3.4 * 0.55, d: p.depth * 0.55, h: 3.0, z: -1.5, group: "WALL2" } },
      facades: {
        front: {
          bay: 3.4, margin: 0.3,
          ground: { pattern: b => ({ group: "SHOP", slot: b % 2 ? 1 : 0, w: 3.0, sill: 0.05, frameGroup: "METAL" }) },
          upper: { pattern: (b, n, f) => (b % 3 === 1 ? { slot: 3, w: 1.9, frame: false } : { slot: 2, w: 1.35, frame: false }) },
          balconies: [{ from: 1, to: 99, w: 3.35, d: 2.1, slot: 0 }],
        },
        side: { bay: 3.6, upper: { slot: 2, w: 1.3, frame: false }, balconies: [{ from: 1, to: 99, w: 3.2, d: 1.4, slot: 0, bays: b => b === 0 }] },
        back: { bay: 3.4, ground: { slot: 3, w: 1.6, frame: false }, upper: { slot: 3, w: 1.7, frame: false } },
      },
    }),
  },
  M1: {
    name: "Supermarché", family: "commercial",
    params: { width: [42, 56], depth: [30, 36] },
    tri: [9000, 3000, 300],
    shape: (p, R) => ({
      footprint: { w: p.width, d: p.depth }, floors: 1, groundH: 6.2, seed: p.seed,
      plinth: { h: 0.5 },
      bands: [{ floor: "eave", profile: "slab", group: "METAL", below: 1.1 }],
      roof: { type: "flat", parapet: 1.0 },
      extras: [
        // auvent et enseigne proportionnés à la façade (petits lots du moteur urbain : jamais plus larges que le bâtiment)
        { type: "canopy", w: Math.min(22, p.width - 2), d: 4.2, h: 4.6, thick: 0.5, z: p.depth / 2 + 2.1, posts: [-1, 0, 1].map(k => [k * (Math.min(22, p.width - 2) / 2 - 1), 1.8]) },
        { type: "box", w: Math.min(12, p.width - 6), d: 0.25, h: 1.5, y: 4.7, z: p.depth / 2 + 0.15, group: "METAL" }, // enseigne vierge, sans marque
        { type: "dockRun", edge: 2, count: 2 },
      ],
      facades: {
        front: { bay: 5.4, margin: 0.6, ground: { pattern: (b, n) => (Math.abs(b - (n - 1) / 2) <= 1.01 ? { group: "SHOP", slot: b === Math.floor((n - 1) / 2) ? 0 : 1, w: 5.0, sill: 0.05, frameGroup: "METAL" } : { kind: "none" }) } },
        back: { bay: 8, margin: 6, ground: { pattern: (b, n) => (b < 2 ? { group: "DOCK", slot: 0, w: 3.3, sill: 1.2, frameGroup: "METAL" } : { kind: "none" }) } },
        side: { bay: 12, ground: { group: "DOCK", slot: 1, w: 2.6, sill: 0, frameGroup: "METAL" } },
      },
    }),
  },
  M2: {
    name: "Station-service", family: "commercial",
    params: { width: [12, 16], pumps: [2, 4] },
    tri: [7000, 2200, 300],
    shape: (p, R) => ({
      footprint: { w: p.width, d: 9 }, floors: 1, groundH: 4.0, seed: p.seed,
      plinth: { h: 0.35 },
      bands: [{ floor: "eave", profile: "slab", group: "METAL", below: 0.7 }],
      roof: { type: "flat", parapet: 0.7 },
      extras: [
        // aire de distribution de profondeur « fore » à « gap » m de la boutique (13 et 3 par défaut, réduites sur les petits lots)
        { type: "canopy", w: 6 + p.pumps * 5, d: fore(p), h: 5.0, thick: 1.0, z: 4.5 + (p.gap ?? 3) + fore(p) / 2, posts: Array.from({ length: p.pumps }, (_, i) => [(i - (p.pumps - 1) / 2) * 5, 0]), lightBand: true },
        ...Array.from({ length: p.pumps }, (_, i) => [
          { type: "box", w: 1.4, d: Math.min(5, fore(p) - 2), h: 0.22, x: (i - (p.pumps - 1) / 2) * 5, z: 4.5 + (p.gap ?? 3) + fore(p) / 2, group: "TRIM", keep: true },
          ...[-1, 1].map(k => ({ type: "box", w: 0.7, d: 1.1, h: 1.8, x: (i - (p.pumps - 1) / 2) * 5, z: 4.5 + (p.gap ?? 3) + fore(p) / 2 + k * Math.min(1.4, (fore(p) - 2) / 2 - 0.6), y: 0.22, group: "METAL" })),
        ]).flat(),
      ],
      facades: {
        front: { bay: 4.4, margin: 0.4, ground: { pattern: (b, n) => ({ group: "SHOP", slot: mid(b, n) ? 0 : 2, w: 3.8, sill: 0.05, frameGroup: "METAL" }) } },
        side: { bay: 5, ground: { slot: 3, w: 1.6, sill: 1.0, frame: false } },
        back: { bay: 6, ground: { group: "DOCK", slot: 1, w: 1.6, sill: 0, frameGroup: "METAL" } },
      },
    }),
  },
  I1: {
    name: "Entrepôt logistique", family: "industriel",
    params: { width: [60, 84], depth: [40, 52], docks: [6, 10] },
    tri: [9000, 3000, 300],
    shape: (p, R) => ({
      footprint: { w: p.width, d: p.depth }, floors: 1, groundH: 11, seed: p.seed,
      plinth: { h: 1.2 },
      bands: [{ floor: "eave", profile: "coping", group: "METAL" }],
      roof: { type: "flat", parapet: 0.8 },
      extras: [{ type: "dockRun", edge: 0, count: p.docks }],
      facades: {
        front: { bay: p.width / (p.docks + 1), margin: p.width / (p.docks + 1) / 2, ground: { group: "DOCK", slot: 0, w: 3.4, sill: 1.2, frameGroup: "METAL" } },
        side: { bay: 14, margin: 4, ground: { pattern: b => (b % 2 ? { group: "DOCK", slot: 1, w: 4.4, sill: 0, frameGroup: "METAL" } : { group: "DOCK", slot: 2, w: 3.2, sill: 6.6, frameGroup: "METAL" }) } },
        back: { bay: 12, margin: 6, ground: { group: "DOCK", slot: 2, w: 3.2, sill: 6.6, frameGroup: "METAL" } },
      },
    }),
  },
};

// Variantes hybrides : modèles Sketchfab retenus (CC BY 4.0) optimisés, repeints par l'identité si besoin.
export const MODEL_VARIANTS = {
  "R1-prefab": { template: "R1", model: "panel_block", note: "barre préfabriquée, mur repeint par l'identité (WALL)" },
  "R3-villa": { template: "R3", model: "townhouse_quoins", note: "maison de ville à chaînages, verre de la bibliothèque" },
  "I1-sheds": { template: "I1", model: "sawtooth_sheds", note: "ateliers à sheds" },
  "H3-brick": { template: "H3", model: "facade_brick_bay", bays: true, note: "travées de façade brique (LOD0/LOD1 de l'auteur) sur volume H3" },
};

// ------------------------------------------------------------------------------------------- identités
// surface : id de la bibliothèque v74 (ou « v7: » pour réutiliser une surface V7) ; tint : teinte ; paint : teinte
// appliquée sur la luminance (bois sombre ou enduit repeint) ; atlas + cells : une cellule par sous-emplacement.
const P = (surface, tint, extra = {}) => ({ surface, tint, ...extra });
const base = {
  WALL: P("Plaster001", "#e6dccb", { paint: true }),
  WALL2: P("Plaster001", "#cfc4b2", { paint: true }),
  TRIM: P("Plaster001", "#f1ece2", { paint: true }),
  ROOF: P("roof_slates_02", "#ffffff"),
  ROOF_FLAT: P("Concrete034", "#8b8d8e", { paint: true }),
  METAL: P("Metal032", "#4a5257", { paint: true }),
  GLASS: { color: "#1c262d", rough: 0.08, metal: 0.3, emissive: "#ffd9a0" },
  WIN: { atlas: "windows_residential", cells: ["r_white_surround", "r_white_surround", "r_french_anthracite", "r_triple_anthracite"] },
  ENTRY: { atlas: "windows_historic", cells: ["h_door_oak", "h_door_oak"] },
  SHOP: { atlas: "retail_front", cells: ["s_glass_anthracite", "s_black_classic", "s_glass_steel"] },
  DOCK: { atlas: "industrial_docks", cells: ["d_dock_shelter", "d_sectional_blue", "d_factory_window"] },
  CURTAIN: { atlas: "windows_commercial", cells: ["c_grid_blue", "c_office_open", "c_venetian"] },
  RAIL: { atlas: "balcony_railing", cells: ["rail_bars", "rail_horizontal"] },
  PLINTH: { atlas: "plinth", cells: ["p_stone"] },
  FAR: P("Facade021C", "#ffffff", { night: "Facade011" }),
};
const id = over => Object.assign({}, base, over);

export const STYLES = {
  base: { name: "Base européenne", identities: {} },
  stockholm: {
    name: "Stockholm",
    // ocres et rouges de Södermalm et Gamla stan, zinc noir, cuivre vert pour les toits en mansarde
    palette: { walls: ["#d9a441", "#c8743c", "#e3c58a", "#b94e32", "#e8d9b5", "#9c3b2a"], trims: ["#efe6d2", "#f3eee3"] },
    identities: {
      H1: id({ WALL: P("Plaster001", "#d9a441", { paint: true }), WALL2: P("Plaster001", "#c99a52", { paint: true }), ROOF: P("Metal032", "#3f6f63", { paint: true }), ROOF_FLAT: P("Metal032", "#3f6f63", { paint: true }),
        WIN: { atlas: "windows_historic", cells: ["h_casement_white", "h_green_casement", "h_french_balconet", "h_casement_white"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_ornate", "rail_bombe"] } }),
      H2: id({ WALL: P("Plaster001", "#c8743c", { paint: true }), WALL2: P("Plaster001", "#b9683a", { paint: true }), ROOF: P("v7:RoofingTiles012C", "#ffffff"),
        WIN: { atlas: "windows_historic", cells: ["h_green_casement", "h_casement_white", "h_french_balconet", "h_casement_white"] } }),
      H3: id({ WALL: P("Plaster001", "#e3c58a", { paint: true }), WALL2: P("Plaster001", "#c9a86c", { paint: true }), ROOF: P("Metal032", "#2f3336", { paint: true }), ROOF_FLAT: P("Metal032", "#2f3336", { paint: true }),
        WIN: { atlas: "windows_historic", cells: ["h_casement_white", "h_grey_frame", "h_french_balconet", "h_casement_white"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_ornate", "rail_bars"] },
        SHOP: { atlas: "retail_front", cells: ["s_green_classic", "s_oak_classic", "s_black_classic"] } }),
      R1: id({ WALL: P("Plaster001", "#e8d9b5", { paint: true }), WALL2: P("Concrete034", "#9a958c", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        RAIL: { atlas: "balcony_railing", cells: ["rail_bars", "rail_mesh"] } }),
      R2: id({ WALL: P("WoodSiding001", "#b88a5a", { paint: true }), WALL2: P("wood_inlaid_concrete_wall", "#ffffff"), TRIM: P("WoodSiding001", "#8a6440", { paint: true }), ROOF: P("v7:Grass004", "#a8b88a", { paint: true }),
        PLINTH: { atlas: "plinth", cells: ["p_concrete"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_mesh", "rail_horizontal"] }, SHOP: { atlas: "retail_front", cells: ["s_glass_wide", "s_glass_steel", "s_grey_modern"] } }),
      R3: id({ WALL: P("WoodSiding001", "#8b2a1f", { paint: true }), TRIM: P("Plaster001", "#f4f1ea", { paint: true }), ROOF: P("v7:RoofingTiles012C", "#ffffff"),
        WIN: { atlas: "windows_residential", cells: ["r_white_surround", "r_white_surround", "r_french_anthracite", "r_triple_anthracite"] }, PLINTH: { atlas: "plinth", cells: ["p_stone"] } }),
      C1: id({ WALL: P("Concrete034", "#6c7378", { paint: true }), METAL: P("Metal032", "#2d3236", { paint: true }), SHOP: { atlas: "retail_front", cells: ["s_glass_entrance", "s_glass_wide", "s_glass_anthracite"] },
        ENTRY: { atlas: "windows_commercial", cells: ["c_office_open", "c_office_open"] } }),
      C2: id({ WALL: P("CorrugatedSteel005", "#b8b4aa", { paint: true }), WALL2: P("Concrete034", "#8f8b84", { paint: true }), TRIM: P("Concrete034", "#c9c5bc", { paint: true }),
        WIN: { atlas: "windows_commercial", cells: ["c_venetian", "c_vertical_blind", "c_transom", "c_venetian"] }, ENTRY: { atlas: "windows_commercial", cells: ["c_office_open", "c_office_open"] } }),
      C3: id({ WALL: P("Plaster001", "#f1eee6", { paint: true }), WALL2: P("WoodSiding001", "#6b4a32", { paint: true }), TRIM: P("Plaster001", "#f6f4ef", { paint: true }),
        WIN: { atlas: "windows_residential", cells: ["r_cream_pleated", "r_cream_pleated", "r_french_anthracite", "r_triple_anthracite"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_horizontal", "rail_bars"] },
        SHOP: { atlas: "retail_front", cells: ["s_glass_steel", "s_glass_wide", "s_grey_modern"] } }),
      M1: id({ WALL: P("CorrugatedSteel009", "#c9cdd0", { paint: true }), METAL: P("Metal032", "#2f5d50", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        SHOP: { atlas: "retail_front", cells: ["s_glass_entrance", "s_glass_wide", "s_glass_anthracite"] } }),
      M2: id({ WALL: P("Concrete034", "#d8d6d0", { paint: true }), METAL: P("Metal032", "#e9ecee", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        SHOP: { atlas: "retail_front", cells: ["s_glass_steel", "s_glass_wide", "s_glass_anthracite"] }, WIN: { atlas: "windows_commercial", cells: ["c_frosted", "c_frosted", "c_frosted", "c_frosted"] },
        DOCK: { atlas: "industrial_docks", cells: ["d_dock_shelter", "d_double_door", "d_factory_window"] } }),
      I1: id({ WALL: P("corrugated_iron", "#b9bdbf", { paint: true }), METAL: P("Metal032", "#3b4146", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        DOCK: { atlas: "industrial_docks", cells: ["d_dock_shelter", "d_rolling_grey", "d_factory_grid"] } }),
    },
  },
  oslo: {
    name: "Oslo",
    // façades plus claires, briques de Grünerløkka, bois peints jaune et blanc, ardoises sombres
    palette: { walls: ["#efe3c8", "#b5533c", "#d8c08a", "#f2eee4", "#8f9a8c", "#e1b866"], trims: ["#f4f1ea"] },
    identities: {
      H1: id({ WALL: P("Plaster001", "#efe3c8", { paint: true }), WALL2: P("Plaster001", "#d9ccb0", { paint: true }), ROOF: P("roof_slates_02", "#ffffff"), ROOF_FLAT: P("Metal032", "#3a3f43", { paint: true }),
        WIN: { atlas: "windows_historic", cells: ["h_casement_white", "h_grey_frame", "h_french_balconet", "h_casement_white"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_ornate", "rail_bars"] } }),
      H2: id({ WALL: P("Plaster001", "#e1b866", { paint: true }), ROOF: P("roof_slates_02", "#ffffff"),
        WIN: { atlas: "windows_historic", cells: ["h_casement_white", "h_green_casement", "h_french_balconet", "h_casement_white"] } }),
      H3: id({ WALL: P("Bricks051", "#c86a52", { paint: true }), WALL2: P("Plaster001", "#d9ccb0", { paint: true }), ROOF: P("roof_slates_02", "#ffffff"), ROOF_FLAT: P("Metal032", "#3a3f43", { paint: true }),
        WIN: { atlas: "windows_historic", cells: ["h_casement_white", "h_grey_frame", "h_french_balconet", "h_casement_white"] }, PLINTH: { atlas: "plinth", cells: ["p_stone"] },
        SHOP: { atlas: "retail_front", cells: ["s_black_classic", "s_oak_classic", "s_green_classic"] } }),
      R1: id({ WALL: P("Bricks051", "#b5533c", { paint: true }), WALL2: P("Concrete034", "#a29d93", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        RAIL: { atlas: "balcony_railing", cells: ["rail_mesh", "rail_bars"] } }),
      R2: id({ WALL: P("WoodSiding001", "#9aa391", { paint: true }), WALL2: P("Concrete034", "#b4b0a7", { paint: true }), TRIM: P("WoodSiding001", "#6f5a42", { paint: true }), ROOF: P("v7:Grass004", "#a8b88a", { paint: true }),
        PLINTH: { atlas: "plinth", cells: ["p_concrete"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_slats", "rail_horizontal"] }, SHOP: { atlas: "retail_front", cells: ["s_grey_modern", "s_glass_wide", "s_glass_steel"] } }),
      R3: id({ WALL: P("WoodSiding001", "#e8c55a", { paint: true }), TRIM: P("Plaster001", "#f4f1ea", { paint: true }), ROOF: P("roof_slates_02", "#ffffff"),
        WIN: { atlas: "windows_residential", cells: ["r_casement_curtain", "r_casement_curtain", "r_french_anthracite", "r_triple_anthracite"] } }),
      C1: id({ WALL: P("Concrete034", "#7d8287", { paint: true }), METAL: P("Metal032", "#41484d", { paint: true }), FAR: P("Facade022C", "#ffffff", { night: "Facade011" }),
        CURTAIN: { atlas: "windows_commercial", cells: ["c_office_open", "c_frosted", "c_vertical_blind"] }, SHOP: { atlas: "retail_front", cells: ["s_glass_entrance", "s_glass_wide", "s_glass_anthracite"] },
        ENTRY: { atlas: "windows_commercial", cells: ["c_office_open", "c_office_open"] } }),
      C2: id({ WALL: P("Concrete034", "#c3beb3", { paint: true }), WALL2: P("Concrete034", "#8f8b84", { paint: true }), TRIM: P("Concrete034", "#d6d1c6", { paint: true }),
        WIN: { atlas: "windows_commercial", cells: ["c_transom", "c_blind_bronze", "c_transom", "c_transom"] }, ENTRY: { atlas: "windows_commercial", cells: ["c_office_open", "c_office_open"] } }),
      C3: id({ WALL: P("Plaster001", "#f2eee4", { paint: true }), WALL2: P("wood_inlaid_concrete_wall", "#ffffff"), TRIM: P("Plaster001", "#f6f4ef", { paint: true }),
        WIN: { atlas: "windows_residential", cells: ["r_white_surround", "r_white_surround", "r_french_anthracite", "r_triple_anthracite"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_horizontal", "rail_slats"] },
        SHOP: { atlas: "retail_front", cells: ["s_grey_modern", "s_glass_steel", "s_glass_wide"] } }),
      M1: id({ WALL: P("CorrugatedSteel009", "#8f9a8c", { paint: true }), METAL: P("Metal032", "#ab3a2c", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        SHOP: { atlas: "retail_front", cells: ["s_glass_entrance", "s_glass_wide", "s_glass_steel"] } }),
      M2: id({ WALL: P("CorrugatedSteel009", "#d9dcdc", { paint: true }), METAL: P("Metal032", "#f0f2f2", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        SHOP: { atlas: "retail_front", cells: ["s_glass_steel", "s_glass_entrance", "s_glass_anthracite"] }, WIN: { atlas: "windows_commercial", cells: ["c_frosted", "c_frosted", "c_frosted", "c_frosted"] },
        DOCK: { atlas: "industrial_docks", cells: ["d_dock_shelter", "d_double_door", "d_factory_window"] } }),
      I1: id({ WALL: P("CorrugatedSteel009", "#6f7a80", { paint: true }), METAL: P("Metal032", "#c2c6c8", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] },
        DOCK: { atlas: "industrial_docks", cells: ["d_dock_closed", "d_rolling_red", "d_factory_window"] } }),
    },
  },
};

/* V7.5 · identités régionales européennes, avec les seules textures déjà utilisées par Stockholm, Oslo et la base
 * (enduit Plaster001 teinté, briques Bricks051, ardoises roof_slates_02, tuiles RoofingTiles012C, zinc Metal032,
 * bardage WoodSiding001). Une entrée par style de cities.mjs ; la Scandinavie hors pilote reprend Stockholm. */
function regional(name, { walls, roof, flat = "#3a3f43", brick = null, wood = null, trims = ["#f4f1ea"] }) {
  const wall = (i) => P("Plaster001", walls[i % walls.length], { paint: true });
  const roofM = roof === "slate" ? P("roof_slates_02", "#ffffff") : roof === "zinc" ? P("Metal032", flat, { paint: true }) : P("v7:RoofingTiles012C", roof === "tile" ? "#ffffff" : roof, roof === "tile" ? {} : { paint: true });
  return {
    name,
    palette: { walls, trims },
    identities: {
      H1: id({ WALL: wall(0), WALL2: P("Plaster001", walls[1], { paint: true }), ROOF: roof === "tile" ? P("Metal032", flat, { paint: true }) : roofM, ROOF_FLAT: P("Metal032", flat, { paint: true }),
        WIN: { atlas: "windows_historic", cells: ["h_casement_white", "h_grey_frame", "h_french_balconet", "h_casement_white"] }, RAIL: { atlas: "balcony_railing", cells: ["rail_ornate", "rail_bombe"] } }),
      H2: id({ WALL: wall(2), ROOF: roofM, WIN: { atlas: "windows_historic", cells: ["h_green_casement", "h_casement_white", "h_french_balconet", "h_casement_white"] } }),
      H3: id({ WALL: brick ? P("Bricks051", brick, { paint: true }) : wall(3), WALL2: wall(1), ROOF: roofM, ROOF_FLAT: P("Metal032", flat, { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_stone"] },
        SHOP: { atlas: "retail_front", cells: ["s_oak_classic", "s_black_classic", "s_green_classic"] } }),
      R1: id({ WALL: brick ? P("Bricks051", brick, { paint: true }) : wall(4), WALL2: P("Concrete034", "#a29d93", { paint: true }), PLINTH: { atlas: "plinth", cells: ["p_concrete"] } }),
      R3: id({ WALL: wood ? P("WoodSiding001", wood, { paint: true }) : wall(5), TRIM: P("Plaster001", trims[0], { paint: true }), ROOF: roofM,
        WIN: { atlas: "windows_residential", cells: ["r_white_surround", "r_casement_curtain", "r_french_anthracite", "r_triple_anthracite"] } }),
    },
  };
}
Object.assign(STYLES, {
  scandinavia: STYLES.stockholm,
  temperate: regional("Europe tempérée", { walls: ["#ebe1cc", "#d8c8a8", "#f1ebdd", "#c9b28a", "#e4d6bc", "#efe7d6"], roof: "slate", flat: "#3c4248", brick: "#b86a50" }),
  central: regional("Europe centrale", { walls: ["#e9cf8f", "#c9d6c4", "#efe2c4", "#d99a7a", "#f2ead8", "#b9c7d4"], roof: "tile", flat: "#3f4a46", brick: "#a85a44", trims: ["#f6f2e8"] }),
  mediterranean: regional("Méditerranée", { walls: ["#f2e2c0", "#e8b98a", "#f6efe2", "#d9a46a", "#eed2a6", "#f4ead6"], roof: "tile", flat: "#8a7f72" }),
  alpine: regional("Montagnes alpines", { walls: ["#f3efe6", "#e8dcc4", "#f6f2ea", "#dcd0b8", "#ece4d4", "#f0e8da"], roof: "#6a5a4c", flat: "#4a4440", wood: "#7a5536" }),
  steppe: regional("Régions continentales sèches", { walls: ["#ead7b0", "#e2c49a", "#f0e4ca", "#d2b48a", "#e8d6b6", "#efe2c8"], roof: "tile", flat: "#6f6a62" }),
  atlantic: regional("Régions atlantiques", { walls: ["#e8e6e0", "#cfcac0", "#f2f0ea", "#bdb6aa", "#e2ddd2", "#f4f2ec"], roof: "slate", flat: "#32373c", brick: "#8f4a3a" }),
});

// Identité résolue : région → gabarit, puis variations déterministes de teinte (palette) par graine.
export function identityFor(style, template, seed = 1, overrides = {}) {
  const S = STYLES[style] || STYLES.base;
  const ident = { ...(S.identities[template] || base) };
  if (seed && S.palette && overrides.recolor !== false && ["H1", "H2", "R3"].includes(template)) {
    const R = rngIdent(seed);
    if (R() < 0.6) ident.WALL = { ...ident.WALL, tint: pick(S.palette.walls, R) };
  }
  return Object.assign(ident, overrides.identity || {});
}
function rngIdent(seed) {
  let s = (seed * 2654435761) >>> 0 || 1;
  return () => ((s = (s * 1664525 + 1013904223) >>> 0) / 4294967296);
}

// Paramètres de variante : bornes du gabarit, graine déterministe, surcharges explicites.
export function paramsFor(template, seed = 1, over = {}) {
  const t = TEMPLATES[template];
  const R = rngIdent(seed + 17);
  const p = { seed };
  for (const [k, [a, b]] of Object.entries(t.params)) {
    const v = a + R() * (b - a);
    p[k] = Number.isInteger(a) && Number.isInteger(b) ? Math.round(v) : Math.round(v * 2) / 2;
  }
  return Object.assign(p, over);
}

export { base as BASE_IDENTITY };
