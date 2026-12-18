# Paysage naturel (V7.3)

Couche optionnelle au-dessus de V7 (`v7.js`) et du multivoie. Elle ne décide de rien dans le jeu : ni niveau, ni réussite, ni étoiles. [Résultats et captures](../../docs/v7-3/README.md)

## Activation

- Active seulement si V7 est prêt, la chaussée V7 posée (`v7.paved`) et le trajet est Stockholm ↔ Oslo (`biomeFor`).
- `?landscape=off` la coupe et rend le décor V7.2 : les placements ajoutés ont leurs propres tirages, la séquence `rnd()` V6/V7 est intacte.
- `?v7=off` la coupe aussi (pas de V7, pas de paysage).

## Fichiers

- `biomes.mjs` : données du biome (`SCANDINAVIA`) — couches et échelles de sol, palette, herbe par profil (`low: null`), espèces des lisières, densités, rives, relief, voile d'horizon, luminosité de nuit. Un futur biome reprend la même forme ; `biomeFor` choisit selon le trajet.
- `ground.mjs` : `patchGround` (prairie de `main.js`, attribut `land` = ombre des arbres, densité de forêt, pente) et `patchLawn` (accotements de `road-realism`). Les deux enveloppent le `onBeforeCompile` existant et allongent sa clé de cache.
- `grass.mjs` : herbe instanciée, une `InstancedMesh`, cellules de 2 m recyclées autour du joueur.
- `index.mjs` : `createLandscape` (cycle de vie : `journey`, `ground`, `dim`, `update`, `clear`, `snapshot`).

## V7.3.1

- Biome : `saturation` (végétation), `distance` (brouillard progressif `fogCurve`, teinte `tint`, sol lointain `from`/`to`/`scale`), `road.tracks` (traces de roulement).
- Touffes en gerbes (géométrie évasée, masque en dôme). Roche et relief V7 effacés au loin.
- Profil graphique : `v7.js` (`graphicsChoice`, `autoProfile`), exposé par `TravelWorld.graphics` pour Paramètres → Graphismes (`js/menus.js`). Ordre : `?v7=`, puis choix mémorisé, puis automatique.

## Points d'accroche

- `main.js` : rives, relief (`naturalGround`, effacé près des ouvrages par `worksFade`), lisières (`edges`), obstacles pour l'herbe, roseaux, ombre de contact `vehicleShade`, `snapshot().natural`.
- `v7.js` : `landscape()`, `surfaceTexture()`, `bush()`, `roadMaterials`, voile du brouillard sur le feuillage.
- `roadside.js` : option `contact` du trafic.

## Budgets

Aucun plafond relevé. Herbe : 1 appel de dessin. Textures supplémentaires : `grass_ground`, `brown_mud_leaves_01` et `mossy_rock`, déjà dans la bibliothèque V7 (`export-demo.py` : 121 fichiers V7).

## Tests

`node --test landscape/landscape.test.mjs`
