import * as T from "three";
import { biomeFor, brightness } from "./biomes.mjs";
import { patchGround, patchLawn, tone } from "./ground.mjs";
import { REGIONS } from "../biomes/regions.mjs";
import { createGrass } from "./grass.mjs";

export { biomeFor, brightness };

/* V7.3 : paysages naturels du trajet pilote, au-dessus du décor V7.2 (bibliothèque V7, chaussée multivoie).
 * - Purement visuel : aucune donnée de jeu, de progression ou de sauvegarde.
 * - `?landscape=off` dans l'URL garde exactement le rendu V7.2 (comparaison, diagnostic).
 * - Profils : Low enrichit seulement le sol (nuanceur) et les lisières ; High et Ultra ajoutent l'herbe 3D.
 * - Tirages aléatoires séparés de ceux du décor V6/V7 : arbres, maisons et panneaux gardent leur placement. */
export function landscapeEnabled() {
  return new URLSearchParams(location.search).get("landscape") !== "off";
}

export function createLandscape({ scene, profile, v7, redraw = () => {} }) {
  let biome = null,
    grass = null,
    seed = 1,
    groundDone = new WeakSet(),
    route = null, // V7.5 : biomes du trajet (régions, transitions), null pour le pilote seul ou hors V7
    layers = new Map(); // matériau → uniformes du sol (textures des couches changées avec la région)
  const wet = { value: 0 },
    veil = new T.Color(),
    stats = { active: false, grass: 0, ground: false };
  // Matériaux non éclairés du décor V6 encore visibles avec V7 (touffes, fleurs, bords) : couleur de jour mémorisée.
  const dimmed = new Set();
  const pending = new Set();
  return {
    get active() {
      return !!biome;
    },
    get biome() {
      return biome;
    },
    // Début de trajet ou décor reconstruit : biome du trajet (null hors trajet pilote ou tant que V7 n'est pas prêt).
    // V7.5 : `nordic` = vrai (pilote) ou biomes du trajet (biomes/route.mjs) : biome de la région dominante.
    journey(journey, nordic, placeGrass) {
      route = nordic && typeof nordic === "object" ? nordic : null;
      biome = v7?.paved ? (route ? REGIONS[route.dominant].landscape : biomeFor(journey, !!nordic)) : null;
      if (biome) {
        tone([[biome, 1]]);
        for (const [material, u] of layers) this.layers(material, u);
      }
      seed = ((journey.seed * 31 + 7) % 2147483646) + 1;
      stats.active = !!biome;
      v7?.landscape(biome ? { veil: veil.setRGB(...biome.veil), saturation: biome.saturation, fogCurve: biome.distance.fogCurve, brightness: (l) => brightness(biome, l) } : null);
      grass?.dispose();
      grass = null;
      const spec = biome?.grass[profile];
      if (spec) grass = createGrass({ scene, spec: { ...spec, saturation: biome.saturation }, palette: biome.ground.palette, place: placeGrass, seed });
    },
    // Sol de la prairie V7 : une seule fois par matériau, dès que les textures de la prairie sont prêtes.
    ground(material) {
      if (!biome || groundDone.has(material)) return;
      if (!material.map) return void pending.add(material); // textures de la prairie pas encore prêtes
      groundDone.add(material);
      const g = biome.ground,
        size = g.sizes[profile] ?? g.sizes.low;
      Promise.all(["dry", "soil", "rock"].map((k) => v7.surfaceTexture(g.layers[k], size[k])))
        .then(([dry, soil, rock]) => {
          if (!biome) return;
          const u = patchGround(material, { maps: { dry, soil, rock }, biome, profile, wet });
          layers.set(material, { ...u, names: { ...g.layers } });
          for (const road of v7.roadMaterials) patchLawn(road, { dry, biome, profile });
          stats.ground = true;
          redraw(); // véhicule arrêté (question, halte) : l'image suivante montre déjà le sol
        })
        .catch(() => groundDone.delete(material)); // repli : prairie V7.2
    },
    // Couches du sol de la région courante (une texture chargée seulement si elle change : terre rouge au sud).
    layers(material, u) {
      const g = biome.ground,
        size = g.sizes[profile] ?? g.sizes.low;
      for (const k of ["dry", "soil", "rock"]) {
        if (u.names[k] === g.layers[k]) continue;
        const name = (u.names[k] = g.layers[k]);
        v7.surfaceTexture(name, size[k]).then((t) => {
          if (u.names[k] === name) (u["land" + k[0].toUpperCase() + k.slice(1)].value = t), redraw();
        }, () => {});
      }
    },
    dim(...materials) {
      for (const m of materials) if (m) dimmed.add(m);
    },
    // Appelé à chaque image, après la lumière du trajet.
    update(s, light, seconds, tufts, quality = 1) {
      if (!biome) return;
      const k = brightness(biome, light);
      // V7.5 : teintes du sol fondues entre deux régions à la position de la caméra.
      if (route) tone(route.weights(Math.max(0, Math.min(1499.9, s))).map(([id, w]) => [REGIONS[id].landscape, w]));
      wet.value = light.rain * (1 - light.shelter);
      for (const m of pending) if (m.map) pending.delete(m), this.ground(m);
      for (const m of dimmed) m.color.copy((m.userData.v73Day ||= m.color.clone())).multiplyScalar(k);
      if (grass) {
        grass.ready(tufts);
        // Moteur ralenti (résolution réduite, comme pour les maillages d'arbres V7) : plus d'herbe 3D.
        grass.update(s, k, seconds, quality >= 0.7);
        stats.grass = grass.count;
      }
    },
    reset() {
      grass?.reset();
    },
    clear() {
      for (const m of dimmed) if (m.userData.v73Day) m.color.copy(m.userData.v73Day);
      dimmed.clear();
      pending.clear();
      grass?.dispose();
      grass = null;
      biome = null;
      stats.active = false;
      stats.grass = 0;
      v7?.landscape(null);
    },
    snapshot() {
      return { ...stats };
    },
    dispose() {
      this.clear();
    },
  };
}
