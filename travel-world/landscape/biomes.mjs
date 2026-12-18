/* V7.3 : paysages naturels décrits par biome. Seul le biome scandinave est développé (trajet Stockholm–Oslo) ; les
 * futurs biomes européens reprendront la même forme et n'ajouteront que des données. Aucune ressource nouvelle :
 * toutes les textures et tous les modèles cités existent déjà dans travel-world/library/v7 ou assets/.
 *
 * Unités : mètres de scène. Couleurs : multiplicateurs linéaires appliqués aux textures. */
export const SCANDINAVIA = Object.freeze({
  id: "scandinavia",
  // Sols : couches mélangées dans le nuanceur de la prairie (landscape/ground.mjs).
  ground: {
    layers: {
      grass: "Grass004", // prairie (déjà chargée par V7)
      dry: "grass_ground", // herbe sèche, plaques claires
      soil: "brown_mud_leaves_01", // sous-bois, terre et feuilles
      rock: "mossy_rock", // affleurements et pentes raides (déjà chargée par V7)
    },
    // Taille des cartes par profil. Low : textures 256 et aucune carte supplémentaire de relief.
    sizes: {
      low: { dry: 256, soil: 256, rock: 256 },
      high: { dry: 512, soil: 512, rock: 512 },
      ultra: { dry: 512, soil: 512, rock: 1024 },
    },
    // Taille réelle d'une répétition (m). La seconde échelle d'herbe casse la répétition visible.
    scale: { grass2: 7.7, dry: 4.6, soil: 3.4, rock: 4.2 },
    palette: {
      lush: [0.8, 0.96, 0.7], // herbe grasse et fraîche
      sun: [1.14, 1.06, 0.78], // herbe plus jaune au soleil
      dry: [1.05, 1.0, 0.8],
      soil: [0.78, 0.74, 0.66],
      rock: [0.98, 0.98, 0.94],
    },
    mix: {
      dry: 0.7, // part maximale de l'herbe sèche
      soil: 0.9, // sous-bois sous les arbres et dans la forêt dense
      rockSlope: [0.5, 0.85], // tangente de la pente où la roche apparaît (27° à 40°)
      outcrop: [0.66, 0.76], // seuil du bruit des affleurements, sur pente moyenne (au-delà de 9°)
      wet: 0.3, // assombrissement sous la pluie
    },
  },
  // Herbe 3D instanciée près de la route (High et Ultra seulement), recyclée autour de la caméra.
  grass: {
    low: null,
    high: { perCell: 16, behind: 6, ahead: 34, band: [0.6, 12], height: [0.42, 0.85], width: [1.3, 1.9], tone: 0.62 },
    ultra: { perCell: 44, behind: 8, ahead: 48, band: [0.4, 22], height: [0.42, 0.95], width: [1.3, 2], tone: 0.62 },
  },
  // Espèces des lisières : modèles V7 existants, à l'échelle des buissons ou des rochers.
  species: {
    bush: [
      { asset: "fir", height: [0.9, 2.2] }, // jeune épicéa
      { asset: "leaf", height: [1.0, 2.4] }, // feuillu bas (saule, bouleau nain)
    ],
    fern: { scale: [0.8, 1.9] },
    stone: { scale: [0.22, 0.6] },
  },
  // Densités des lisières par secteur et par côté (tirage séparé : le décor V7.2 garde son placement).
  edges: {
    low: { bushes: 6, stones: 4, ferns: 0 },
    high: { bushes: 12, stones: 9, ferns: 14 },
    ultra: { bushes: 18, stones: 14, ferns: 22 },
  },
  // Berges : sinuosité ajoutée à la rive (amplitude m, période m), toujours vers le large.
  shore: { bays: [[5, 71], [3.6, 23], [2.2, 9.7], [1, 4.3]], max: 34, reedDepth: 0.7 },
  // Relief : ruptures de pente et paliers loin de la route, effacés près des ouvrages.
  relief: { terrace: 1.6, crease: 1.1, from: 16, to: 46 },
  // Atmosphère de la végétation lointaine : teinte vers laquelle converge le brouillard (crêtes du ciel V7).
  veil: [0.6, 0.71, 0.77],
  // V7.3.1 : végétation légèrement désaturée (herbe, sols, feuillage) ; 1 = couleurs des textures.
  saturation: 0.84,
  // V7.3.1 : lointain moins délavé. fogCurve : exposant du brouillard du sol et du feuillage (> 1 : moins de voile à
  // mi-distance, brouillard complet à la limite, sans bord visible) ; tint : part du voile dans la couleur du
  // brouillard du sol. Sol lointain (from → to m) relu à une échelle plus large (scale ×).
  distance: { fogCurve: 1.6, tint: 0.45, from: 35, to: 150, scale: 3.4 },
  // V7.3.1 : traces de roulement atténuées (1 = V7.2).
  road: { tracks: 0.45 },
  // Luminosité des surfaces non éclairées : nuit, nuages, tunnel.
  night: { darkness: 0.8, cloud: 0.17, shelter: 0.35 },
});

const BIOMES = { scandinavia: SCANDINAVIA };

/* Biome d'un trajet. V7.3 : uniquement Stockholm ↔ Oslo ; tout autre trajet garde le rendu existant (null). */
export function biomeFor(journey, nordic) {
  return nordic ? BIOMES.scandinavia : null;
}

/* Luminosité commune des surfaces non éclairées (sols, touffes, imposteurs) selon la lumière du trajet. */
export function brightness(biome, light = {}) {
  const n = biome.night;
  return (1 - n.darkness * (light.darkness || 0)) * (1 - n.cloud * (light.cloud || 0)) * (1 - n.shelter * (light.shelter || 0));
}
