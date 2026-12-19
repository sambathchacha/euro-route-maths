/* V7.5 · profils régionaux du moteur graphique européen. Données pures (aucun import de Three.js) : testables sous Node.
 *
 * Chaque région décrit, avec les seules ressources existantes (travel-world/library/v7, assets/ du décor V6) :
 * - landscape : biome du paysage naturel V7.3 (même forme que landscape/biomes.mjs : sols, herbe, lisières, berges,
 *   relief, voile, saturation). La Scandinavie reprend exactement le biome d'origine ;
 * - vegetation : forêt (densité relative, part des feuillus en lisière / en forêt dense, essences et silhouettes) ;
 * - relief : amplitude des collines et silhouette des crêtes à l'horizon ;
 * - architecture : maisons rurales (murs et toits du décor V6) et ville (palette, gabarits, étages, pavage) ;
 * - water : teinte de l'eau ; atmosphere : teinte de la brume et du voile lointain.
 *
 * Unités : mètres de scène. Couleurs RVB linéaires (multiplicateurs) ou hexadécimales (palettes de façades). */
import { SCANDINAVIA } from "../landscape/biomes.mjs";

export const REGION_IDS = ["scandinavia", "temperate", "central", "mediterranean", "alpine", "steppe", "atlantic"];

// Copie profonde de `base` où `patch` remplace les feuilles (les tableaux sont remplacés entiers).
function derive(base, patch) {
  const out = Array.isArray(base) ? [...base] : { ...base };
  for (const [k, v] of Object.entries(patch || {}))
    out[k] = v && typeof v === "object" && !Array.isArray(v) && base?.[k] && typeof base[k] === "object" ? derive(base[k], v) : v;
  return out;
}
const freeze = (o) => {
  for (const v of Object.values(o)) if (v && typeof v === "object") freeze(v);
  return Object.freeze(o);
};

// Textures des murs et toits du décor V6 (assets/decor) : bois scandinave, enduit et pierre teintables.
// tint : multiplicateur hexadécimal appliqué à la texture (0xffffff = texture d'origine).
const W = (tex, tint = 0xffffff) => ({ tex, tint });

const REGIONS = {
  scandinavia: {
    id: "scandinavia",
    name: "Scandinavie",
    landscape: SCANDINAVIA,
    vegetation: {
      forest: 1, // multiplicateur de la densité des arbres (1 = trajet pilote)
      broadleaf: [0.55, 0.22], // part des feuillus : forêt claire, forêt dense
      leaf: { kind: "birch", h: [7, 6], slim: 1 }, // bouleau (tree_small_02) : hauteur min + plage
      conifer: { kind: "pine", h: [8.5, 9], slim: 1 }, // pin / épicéa selon la hauteur (règle V7)
      accent: null, // silhouette d'accent (cyprès, peuplier) : aucune
      flowers: 1,
      ferns: 1,
      boulders: 1,
      cliffs: 1,
    },
    relief: { hills: 1, crest: 1 },
    architecture: {
      rural: {
        walls: [W("falun"), W("blanc"), W("ocre"), W("naturel")],
        roofs: ["toit_noir", "toit_rouge"],
        roof: 0, // toit des maisons ordinaires (indice de roofs)
        barn: [0, 3], // murs des granges (indices de walls)
        church: "render",
      },
      urban: {
        colors: [0xd99854, 0xecc88d, 0xc96a50, 0xeca46b, 0xf5dfb6],
        core: ["H1", "H2", "H3"],
        floors: [4, 6],
        paving: 0xeae4da,
      },
    },
    water: [1, 1, 1],
    atmosphere: { mist: [1, 1, 1] },
  },
};

// Europe tempérée de plaine (Bassin parisien, Benelux, Rhône, Loire) : feuillus dominants, prairies, bocage.
REGIONS.temperate = {
  id: "temperate",
  name: "Europe tempérée",
  landscape: derive(SCANDINAVIA, {
    id: "temperate",
    ground: { palette: { lush: [0.84, 0.98, 0.68], sun: [1.16, 1.07, 0.74], dry: [1.07, 1.0, 0.78] }, mix: { dry: 0.55, soil: 0.8 } },
    species: { bush: [{ asset: "leaf", height: [1.0, 2.6] }, { asset: "leaf", height: [0.8, 1.8] }] },
    edges: { high: { bushes: 12, stones: 5, ferns: 8 }, ultra: { bushes: 18, stones: 8, ferns: 12 } },
    relief: { terrace: 1.1, crease: 0.8 },
    veil: [0.64, 0.72, 0.76],
    saturation: 0.86,
  }),
  vegetation: {
    forest: 0.8, // route finale : bosquets et haies plus présents (0.62 en V7.5)
    broadleaf: [0.85, 0.72],
    leaf: { kind: "leaf", h: [8, 6], slim: 1.15 }, // chênes, hêtres (feuillu élargi)
    conifer: { kind: "pine", h: [9, 8], slim: 1 },
    accent: { kind: "poplar", share: 0.08, h: [13, 5], slim: 0.45 }, // peupliers des vallées
    flowers: 1,
    ferns: 0.6,
    boulders: 0.4,
    cliffs: 0.3,
  },
  relief: { hills: 0.75, crest: 0.7 },
  architecture: {
    rural: {
      walls: [W("pierre", 0xe8dcc4), W("enduit", 0xf2e6cc), W("enduit", 0xe6d2b0), W("pierre", 0xffffff)],
      roofs: ["toit_rouge", "toit_noir"],
      roof: 0,
      barn: [0, 3],
      church: "stone",
    },
    urban: { colors: [0xe9dcc3, 0xd8c7a6, 0xf1e9d8, 0xc9b593, 0xe2d3bb], core: ["H1", "H2", "H3"], floors: [5, 7], paving: 0xe4ddd0 },
  },
  water: [0.95, 1.02, 0.96],
  atmosphere: { mist: [1.02, 1.0, 0.98] },
};

// Europe centrale (Allemagne, Tchéquie, Pologne, Autriche de plaine, Alsace-Lorraine) : forêts mixtes, enduits colorés.
REGIONS.central = {
  id: "central",
  name: "Europe centrale",
  landscape: derive(SCANDINAVIA, {
    id: "central",
    ground: { palette: { lush: [0.8, 0.95, 0.68], sun: [1.12, 1.05, 0.76] }, mix: { dry: 0.6 } },
    veil: [0.62, 0.7, 0.76],
    saturation: 0.84,
  }),
  vegetation: {
    forest: 0.9,
    broadleaf: [0.6, 0.35], // hêtres en lisière, épicéas en forêt
    leaf: { kind: "leaf", h: [8, 6], slim: 1.1 },
    conifer: { kind: "fir", h: [10, 8], slim: 1 }, // épicéa (fir_sapling agrandi)
    accent: null,
    flowers: 1,
    ferns: 1,
    boulders: 0.6,
    cliffs: 0.6,
  },
  relief: { hills: 1.05, crest: 1 },
  architecture: {
    rural: {
      walls: [W("enduit", 0xf3ead2), W("enduit", 0xf0d9a2), W("enduit", 0xeec3b0), W("naturel", 0xd8c4a8)],
      roofs: ["toit_rouge", "toit_noir"],
      roof: 0,
      barn: [3, 0],
      church: "render",
    },
    urban: { colors: [0xf1e3b8, 0xe7c9a0, 0xd9b8a6, 0xeee4d2, 0xc9d1c4], core: ["H1", "H2", "H3"], floors: [4, 6], paving: 0xdcd6cc },
  },
  water: [0.94, 1.0, 0.98],
  atmosphere: { mist: [0.99, 1.0, 1.01] },
};

// Méditerranée (Provence, Côte d'Azur, Catalogne, Italie, Grèce, Andalousie, Lisbonne) : garrigue, sols ocres.
REGIONS.mediterranean = {
  id: "mediterranean",
  name: "Méditerranée",
  landscape: derive(SCANDINAVIA, {
    id: "mediterranean",
    ground: {
      layers: { soil: "gravel_road" }, // terre rouge (déjà dans la bibliothèque V7)
      palette: { lush: [0.92, 0.94, 0.66], sun: [1.24, 1.08, 0.7], dry: [1.16, 1.04, 0.76], soil: [0.98, 0.86, 0.72], rock: [1.1, 1.06, 0.98] },
      mix: { dry: 0.92, soil: 0.95, rockSlope: [0.4, 0.75] },
    },
    grass: { high: { tone: 0.78, height: [0.3, 0.6] }, ultra: { tone: 0.78, height: [0.3, 0.65] } },
    species: { bush: [{ asset: "leaf", height: [0.7, 1.6] }, { asset: "fir", height: [0.6, 1.4] }], fern: { scale: [0.5, 0.9] } },
    edges: { low: { bushes: 7, stones: 6, ferns: 0 }, high: { bushes: 16, stones: 14, ferns: 0 }, ultra: { bushes: 22, stones: 20, ferns: 0 } },
    shore: { reedDepth: 0.3 },
    veil: [0.74, 0.76, 0.78],
    saturation: 0.8,
  }),
  vegetation: {
    forest: 0.52, // route finale (0.42 en V7.5)
    broadleaf: [0.7, 0.45], // oliviers et chênes verts en lisière, pins en bosquets
    leaf: { kind: "olive", h: [3.6, 2.2], slim: 1.45 }, // olivier : feuillu bas et large
    conifer: { kind: "stonepine", h: [8, 5], slim: 1.35 }, // pin parasol : pin trapu et élargi
    accent: { kind: "cypress", share: 0.16, h: [9, 5], slim: 0.34 }, // cyprès : épicéa effilé
    flowers: 0.35,
    ferns: 0,
    boulders: 1.4,
    cliffs: 1.2,
  },
  relief: { hills: 0.95, crest: 0.9 },
  architecture: {
    rural: {
      walls: [W("enduit", 0xfaf4e6), W("enduit", 0xf0d49a), W("enduit", 0xf2c8a4), W("pierre", 0xf3e4c4)],
      roofs: ["toit_rouge", "toit_rouge"],
      roof: 0,
      barn: [3, 1],
      church: "render",
    },
    urban: { colors: [0xf4e7c9, 0xe9c58f, 0xe3a77a, 0xf8f1e2, 0xd9a065], core: ["H1", "H2", "H3"], floors: [4, 6], paving: 0xefe3cd },
  },
  water: [0.78, 1.04, 1.08], // eau turquoise
  atmosphere: { mist: [1.05, 1.02, 0.96] },
};

// Montagnes alpines (Alpes, Pyrénées) : épicéas, roche, chalets de bois, crêtes hautes.
REGIONS.alpine = {
  id: "alpine",
  name: "Montagnes alpines",
  landscape: derive(SCANDINAVIA, {
    id: "alpine",
    ground: { palette: { lush: [0.78, 0.97, 0.7], rock: [1.0, 1.0, 0.98] }, mix: { dry: 0.4, rockSlope: [0.36, 0.7], outcrop: [0.6, 0.72] } },
    relief: { terrace: 2.4, crease: 1.6 },
    veil: [0.6, 0.7, 0.8],
    saturation: 0.86,
  }),
  vegetation: {
    forest: 1,
    broadleaf: [0.3, 0.1],
    leaf: { kind: "leaf", h: [7, 5], slim: 1 },
    conifer: { kind: "fir", h: [11, 9], slim: 0.9 }, // épicéas élancés
    accent: null,
    flowers: 1.2,
    ferns: 0.8,
    boulders: 1.6,
    cliffs: 1.8,
  },
  relief: { hills: 1.75, crest: 2.4 },
  architecture: {
    rural: {
      walls: [W("naturel"), W("naturel", 0xe2c9a6), W("enduit", 0xf6f1e6), W("pierre", 0xe6e1d6)],
      roofs: ["toit_noir", "toit_rouge"],
      roof: 0,
      barn: [0, 1],
      church: "render",
    },
    urban: { colors: [0xf3ead8, 0xe8d6b4, 0xd8c3a0, 0xf6efe2, 0xc8b89c], core: ["H1", "H2", "H3"], floors: [3, 5], paving: 0xe0dcd4 },
  },
  water: [0.82, 1.02, 1.06], // eau glaciaire
  atmosphere: { mist: [0.97, 1.0, 1.04] },
};

// Régions continentales sèches (Meseta, plaine pannonienne, Valachie) : steppe, peupliers, enduits ocres.
REGIONS.steppe = {
  id: "steppe",
  name: "Régions continentales sèches",
  landscape: derive(SCANDINAVIA, {
    id: "steppe",
    ground: {
      layers: { soil: "gravel_road" },
      palette: { lush: [0.98, 0.95, 0.66], sun: [1.26, 1.1, 0.7], dry: [1.2, 1.06, 0.74], soil: [1.0, 0.88, 0.74] },
      mix: { dry: 1, soil: 0.95 },
    },
    grass: { high: { tone: 0.82, height: [0.3, 0.55] }, ultra: { tone: 0.82, height: [0.3, 0.6] } },
    species: { bush: [{ asset: "leaf", height: [0.6, 1.4] }, { asset: "leaf", height: [0.5, 1.0] }] },
    edges: { low: { bushes: 4, stones: 5, ferns: 0 }, high: { bushes: 8, stones: 10, ferns: 0 }, ultra: { bushes: 12, stones: 14, ferns: 0 } },
    relief: { terrace: 0.7, crease: 0.5 },
    veil: [0.76, 0.75, 0.74],
    saturation: 0.74,
  }),
  vegetation: {
    forest: 0.22,
    broadleaf: [0.9, 0.8],
    leaf: { kind: "leaf", h: [6, 4], slim: 1.2 }, // chênes verts, acacias
    conifer: { kind: "stonepine", h: [7, 4], slim: 1.25 },
    accent: { kind: "poplar", share: 0.22, h: [12, 5], slim: 0.42 }, // alignements de peupliers
    flowers: 0.3,
    ferns: 0,
    boulders: 0.8,
    cliffs: 0.4,
  },
  relief: { hills: 0.45, crest: 0.35 },
  architecture: {
    rural: {
      walls: [W("enduit", 0xf3e3c2), W("enduit", 0xe9c98f), W("enduit", 0xfaf5ea), W("pierre", 0xe8d2a8)],
      roofs: ["toit_rouge", "toit_rouge"],
      roof: 0,
      barn: [3, 1],
      church: "render",
    },
    urban: { colors: [0xefdcb4, 0xe5c38c, 0xf5ecd9, 0xd7b88a, 0xc9a57a], core: ["H1", "H2", "H3"], floors: [4, 7], paving: 0xe8dcc5 },
  },
  water: [0.98, 1.0, 0.9],
  atmosphere: { mist: [1.05, 1.02, 0.95] },
};

// Régions atlantiques (Irlande, Grande-Bretagne, Bretagne, Normandie, Galice, nord du Portugal) : bocage vert,
// granit et ardoise, ciel plus voilé.
REGIONS.atlantic = {
  id: "atlantic",
  name: "Régions atlantiques",
  landscape: derive(SCANDINAVIA, {
    id: "atlantic",
    ground: { palette: { lush: [0.74, 0.99, 0.66], sun: [1.06, 1.05, 0.8], dry: [1.0, 1.0, 0.82] }, mix: { dry: 0.35 } },
    species: { bush: [{ asset: "leaf", height: [0.9, 2.0] }, { asset: "fir", height: [0.8, 1.8] }] },
    edges: { high: { bushes: 16, stones: 12, ferns: 16 }, ultra: { bushes: 22, stones: 18, ferns: 24 } },
    veil: [0.62, 0.68, 0.72],
    saturation: 0.86,
  }),
  vegetation: {
    forest: 0.68, // route finale : bocage plus dense (0.5 en V7.5)
    broadleaf: [0.78, 0.6],
    leaf: { kind: "leaf", h: [6, 5], slim: 1.2 }, // chênes et frênes du bocage, battus par le vent
    conifer: { kind: "pine", h: [8, 7], slim: 1 },
    accent: null,
    flowers: 0.8,
    ferns: 1.3,
    boulders: 1.3,
    cliffs: 0.8,
  },
  relief: { hills: 0.85, crest: 0.8 },
  architecture: {
    rural: {
      walls: [W("pierre", 0xd8d6d0), W("enduit", 0xf6f4ee), W("pierre", 0xc8c2b6), W("enduit", 0xe8e2d4)],
      roofs: ["toit_noir", "toit_noir"],
      roof: 0,
      barn: [0, 2],
      church: "stone",
    },
    urban: { colors: [0xd9d4ca, 0xc8bfae, 0xeae5da, 0xb5ada0, 0xe0d8c8], core: ["H1", "H2", "H3"], floors: [3, 5], paving: 0xd6d3cc },
  },
  water: [0.86, 0.96, 1.0],
  atmosphere: { mist: [0.95, 0.98, 1.02] },
};

for (const r of Object.values(REGIONS)) freeze(r);
export { REGIONS };

/* Région d'un point (longitude, latitude), pour les tronçons entre deux villes. Ordre des règles : la première qui
 * s'applique gagne. Grandes masses seulement : les villes ont leur propre région (cities.mjs). */
export function regionAt(lon, lat) {
  if (lat >= 55.3 && lon > 4.5) return "scandinavia";
  // Alpes (arc approché) et Pyrénées.
  if (lat > 45.2 && lat < 47.6 && lon > 5.8 && lon < 15.5 && !(lon > 8.6 && lon < 12.5 && lat < 45.9)) return "alpine";
  if (lat > 42.4 && lat < 43.1 && lon > -1.6 && lon < 2.6) return "alpine";
  // Meseta ibérique, plaine pannonienne et Valachie.
  if (lat > 39 && lat < 42.6 && lon > -6.5 && lon < -1.2) return "steppe";
  if (lat > 44 && lat < 48.3 && lon > 18.6 && lon < 27.5) return "steppe";
  // Façade atlantique.
  if (lon < -6.5 && lat > 40.8) return "atlantic";
  if (lat > 49.3 && lon < 1.4 && lat < 59) return "atlantic";
  if (lon < -0.9 && lat > 45.5 && lat < 49.3) return "atlantic";
  // Méditerranée.
  if (lat < 44.2) return "mediterranean";
  if (lon > 13.5 && lat < 45.6) return "mediterranean"; // Adriatique, Balkans côtiers
  // Europe centrale (y compris Alsace, Lorraine, Luxembourg).
  if (lon > 6 && lat > 47.6) return "central";
  if (lon > 12.5 && lat > 45.6) return "central";
  return "temperate";
}
