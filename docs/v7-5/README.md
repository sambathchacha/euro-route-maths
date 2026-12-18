# V7.5 · moteur graphique européen (biomes régionaux)

Branche `feature/v7-european-biomes`, partie de `b974b96` (`feature/v7-urban-polish`). Démo publiée le 18 décembre : source `10d7ca5`, Pages `fa9cebe` (exécution 50396562766), voir l’[historique](../CHANGELOG.md). `main`, la configuration Pages et les branches de Codex ne sont pas modifiés. Pédagogie, sauvegardes et modes de jeu ne sont pas touchés : les changements restent dans `travel-world/`, et aucun fichier de `js/` n’est modifié.

## Inventaire

| Carte | Villes | Trajets | Voyage | Rendu |
|---|---|---|---|---|
| Europe | 39 | 60 | voiture | V7.5 |
| France | 29 (dont Luxembourg et Kehl) | 41 | voiture | V7.5 |
| Alsace | 11 | 16 | à pied, à vélo | V6 (inchangé) |

Il y a 60 villes routières distinctes, toutes configurées dans `travel-world/biomes/cities.mjs`. `?biomes=off` rend le rendu V6 à tous les trajets, sauf au pilote Stockholm ↔ Oslo.

Dépendances à Stockholm–Oslo levées dans les modules réutilisables :
- test du trajet : `isNordicRoute` → `isV7Route` (dans `main.js` et `roadside.js`) ;
- palette du sol figée dans le nuanceur ;
- forêt et maisons scandinaves seules ;
- villes, drapeaux et panneaux suédois et norvégiens ;
- miroir de l’E18 au départ d’Oslo, désormais réservé à Oslo → Stockholm.

## Profils régionaux (`biomes/regions.mjs`)

Chaque région décrit sept familles de paramètres :
- sol : couches, palette, dosages et saturation ;
- végétation : densité, part des feuillus, essences, silhouette d’accent, fougères, blocs et falaises ;
- relief : amplitude des collines et crêtes de l’horizon ;
- architecture rurale : murs et toits teintés du décor existant ;
- architecture urbaine : palette, gabarits, étages et pavage ;
- eau ;
- brume.

La Scandinavie reprend exactement le biome V7.4. Stockholm–Oslo garde les mêmes valeurs et les mêmes tirages aléatoires (écart moyen de 1,3 niveau de gris contre les captures V7.4.1, dû à la pluie et au trafic animés).

| Région | Exemple | Traits principaux |
|---|---|---|
| Scandinavie | Stockholm–Oslo, Copenhague | pins, épicéas, bouleaux ; bois peint (Falun) |
| Europe tempérée | Paris–Bruxelles | feuillus, peupliers ; pierre claire, ardoise |
| Europe centrale | Munich–Vienne | forêts mixtes, épicéas ; enduits colorés, tuiles |
| Méditerranée | Marseille–Nice | sol sec, terre rouge, cyprès, oliviers, pins parasols ; enduits blancs et ocre, mer turquoise |
| Montagnes alpines | Zurich–Milan, Grenoble | relief ×1,75, crêtes ×2,4, roche, sapins ; bois et crépi blanc |
| Régions sèches | Séville–Madrid, Budapest–Belgrade | prairie rase, terre rouge, peupliers ; ocre |
| Régions atlantiques | Londres–Édimbourg, Brest | vert intense, fougères ; pierre grise, ardoise |

## Villes et transitions

`biomes/route.mjs` découpe chaque trajet en 15 tronçons de 100 m. Les deux premiers et les deux derniers tronçons prennent la région de leur ville. Les autres prennent la région du point interpolé entre les deux villes.

**Transitions entre régions :**
- le sol, le relief, l’horizon, l’eau et la brume se fondent sur ±60 m ;
- les arbres et les maisons sont tirés au hasard selon le poids de chaque région, par hachage, sans toucher au générateur de la scène.

**Pour chaque ville :**
- nom local sur la stèle et les panneaux ;
- drapeau du pays (canvas, sans blason) ;
- style urbain, à partir des textures urbaines déjà livrées ;
- quai si la ville a un port ou un fleuve ;
- aires de repos dans la langue du pays ;
- sorties vers les villes du trajet, avec le numéro de route.

## Performances

Mesures sous Chromium SwiftShader, en 1280 × 720, avec le jeu complet.

| Profil | Trajets mesurés | Appels max | Triangles max | Erreurs |
|---|---|---|---|---|
| Low | 4 trajets × 4 points | 121 | 162 k | 0 |
| High | 4 × 4 | 197 | 331 k | 0 |
| Ultra | 8 trajets × 4 à 5 points | 217 | 416 k | 0 |

Stockholm–Oslo reste le trajet le plus lourd. Les maxima de la V7.4.1 étaient de 120, 209 et 225 appels. Les budgets ne bougent pas, car toutes les silhouettes réutilisent les trois modèles d’arbres V7.

## Captures

![Six régions en Ultra](captures/regions-ultra.jpg)

Stockholm–Oslo, inchangé : [capture à 300 m](captures/stockholm-oslo-300-ultra.jpg).

## Tests

- `node --test travel-world/biomes/biomes.test.mjs` : 8 tests sur les régions, les 60 villes, Stockholm–Oslo, les transitions, les villes de départ et d’arrivée, et les couches exportées.
- Suites `travel-world` : 59 tests sur 59. `npm test` : 157 sur 157.
- Tests de bout en bout réussis : `travel`, `balade` et le sélecteur de qualité.
- L’export local de démonstration ajoute 2 fichiers `gravel_road`, soit 123 fichiers V7.

## Ressources manquantes (aucun téléchargement fait)

Les silhouettes actuelles sont des approximations : modèle existant et échelle horizontale.

| Besoin | Régions | Approximation actuelle |
|---|---|---|
| Olivier, pin parasol, cyprès (modèles GLB et imposteurs) | Méditerranée | `tree_small_02` élargi, `pine_tree_01` élargi, `fir_sapling` effilé |
| Hêtre ou chêne, platane, peuplier | Europe tempérée et centrale, régions sèches | `tree_small_02` |
| Palmier | Méditerranée côtière | aucune |
| Vigne en rangs, lavande | Méditerranée, vignobles | plans V6 (`vines`) |
| Textures de façades : colombages, crépi méditerranéen, tuile canal, ardoise rurale | Europe centrale, Méditerranée, Atlantique | enduit, pierre et toits du décor V6, teintés |
| Toile de fond de montagnes enneigées | Alpes | crêtes du ciel ×2,4 |
| Herbe sèche ou maquis (texture du sol) | Méditerranée, régions sèches | `grass_ground` et `gravel_road` |
| Drapeaux à emblème (Portugal, Espagne, Croatie, Serbie) | — | bandes simplifiées |

Il faut une ou deux ressources CC0 par ligne (Poly Haven, ambientCG), au format de la bibliothèque V7 (LOD, imposteur, WebP 256, 512 et 1024).
