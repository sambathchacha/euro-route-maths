# V9.1 · Immersion aérienne

Branche `feature/v9-1-flight-immersion`, base `e02af37` (V9.0, publiée sur la démo). **Non publiée.**
Le monde aérien reste chargé à la demande (`js/world.js`), sans ressource réseau nouvelle : tout est procédural.

## Architecture (`air/`)

| Module | Rôle |
|---|---|
| `geo.mjs` | Masque des terres (contours Natural Earth déjà présents, domaine public), biomes, orthodromie (`arc`), horloge solaire (`clock`), bruits déterministes |
| `profiles.mjs` | 8 profils régionaux et table ISO → profil pour les 195 destinations, repli `west` |
| `track.mjs` | Trajectoire en coordonnées de piste (v le long du trajet, u latéral, h hauteur) déduite de `phase`, `elapsed` et `t` seulement |
| `terrain.mjs` | Bandes de terrain chargées devant l'avion (une par image au plus), un seul matériau shader, océan |
| `textures.mjs` | Textures canvas : champs, canopée, roche, ville, lumières, rizières, neige, nuages |
| `build.mjs` | Géométrie fusionnée à couleurs de sommets (un appel par matériau) |
| `airport.mjs` | Aéroports fictifs modulaires habillés par profil |
| `atmosphere.mjs` | Dôme du ciel, soleil, jour/nuit, météo, nuages instanciés, pluie |
| `camera.mjs` | Vues arrière, côté, panorama avec inertie |
| `aircraft.mjs` | 4 avions procéduraux (récompenses inchangées) et adaptateur GLB vide |
| `postcard.mjs` | Bandeau illustré des cartes postales (paysage régional générique) et emplacement des illustrations à venir |
| `scene.mjs` | Orchestration ; repli 2D `flat()` inchangé |

`travel-world/main.js` exporte quelques classes Three.js de plus dans `airKit` (aucune modification du bundle Three.js à la main ; `travel.js` reconstruit par `sh build.sh` depuis `travel-world/`).

## Profils régionaux

| Profil | Pays (exemples) | Architecture | Végétation |
|---|---|---|---|
| `west` Europe occidentale | FR, DE, GB, BE… et repli | verre et béton, toit plat | feuillus, conifères |
| `nordic` Scandinavie | NO, SE, FI, DK, IS, pays baltes | bardage bois, toit à deux pans | conifères, bouleaux |
| `med` Méditerranée | ES, PT, IT, GR, TR, VA… | terrasses claires, auvents | pins, cyprès, oliviers |
| `mena` Moyen-Orient, Afrique du Nord | MA, EG, SA, AE, IR, PK… | grandes toitures en voiles | palmiers, arbustes |
| `africa` Afrique subsaharienne | SN, NG, KE, ZA… | terminal bas, brise-soleil | acacias, palmiers |
| `sea` Asie du Sud-Est et du Sud | KH, TH, VN, ID, IN… | toitures étagées | palmiers, forêt tropicale |
| `east` Asie orientale et centrale | CN, JP, KR, MN, KZ… | toit ondulé | feuillus, pins |
| `pacific` Amériques et Océanie | US, BR, AU, FJ, WS… | verre et béton | feuillus, palmiers, conifères |

Aéroports fictifs : jamais une réplique. Les numéros de piste suivent le cap simulé (Paris : 07/25, Phnom Penh : 14/32). Rien n'est construit sous la trajectoire : bâtiments à droite de la piste (u > 60), village et arbres au-delà de 160 à gauche, couloir d'approche dégagé.

## Paysages

Biomes : champs, forêt tempérée, montagne, désert, savane, forêt tropicale, rizières, hauts plateaux, neige, océan et îles. La géographie est lue sous l'orthodromie (le long du trajet à l'échelle réelle, en travers à une échelle bornée) : **approximative et stylisée**, ce n'est pas une cartographie. Détails selon l'altitude : champs et haies, lacs, rivières, villes des capitales à moins de 250 km de la route, lumières la nuit, neige selon l'altitude et la latitude. Le relief est écrêté sous la trajectoire ; les aéroports sont aplanis et toujours sur la terre ferme (îles).

## Atmosphère, météo, caméra

- Ciel calculé par direction : le soleil reste rond en portrait (correction du soleil étiré de la V9.0).
- Heure solaire réelle du trajet : un vol de plus de 7 h arrive vers 9 h locales. Paris → Phnom Penh : départ l'après-midi, coucher de soleil, nuit étoilée au clair de lune, aube, arrivée le matin.
- Météo déterministe par trajet : dégagé, couvert, pluie légère à l'approche (rideau de pluie en Ultra seulement) ou brume d'approche. Aucun éclair. `?weather=` et `?sun=` (`day`, `morning`, `sunset`, `night`) forcent l'ambiance pour les captures.
- Nuages en couches (bas, cirrus), avec des cellules dégagées et une parallaxe réelle. Ils s'effacent quand la caméra les traverse.
- Caméra : vue arrière stable par défaut ; bouton « ◉ Arrière / Côté / Panorama ». Elle suit exactement l'avion, donc reste stable à ×5 et ×10. Ses angles ont de l'inertie. Vue latérale automatique pendant le roulage final.

## Interface

La barre de vol affiche la phase (Décollage, Montée, Croisière, Descente, Approche, Atterrissage, Défi), les kilomètres restants et la progression. Les commandes restent Pause, vitesse, Passer et Vue ; la carte reste en haut. Les zones sûres des mobiles sont respectées et l'avion reste visible pendant les défis (vue décalée inchangée).

## Budgets mesurés

Les mesures sont faites dans Chromium SwiftShader (rendu logiciel) sur le conteneur de développement, trajet Paris → Phnom Penh. **Elles ne valent pas pour un S24+ ni un portable réels : aucun appareil physique n'a été testé.**

| Profil | Appels piste / montée / croisière / finale | Triangles (croisière) | Construction d'une bande |
|---|---|---|---|
| Low | 14 / 11 / 13 / 14 (plafond 15) | ≈ 27 k | ≈ 2 à 5 ms |
| High | 24 / 18 / 22 / 24 (plafond 25) | ≈ 50 k | ≈ 3 à 5 ms |
| Ultra | 26 / 20 / 23 / 27 (plafond 35) | ≈ 100 k | ≈ 7 à 19 ms |

- Les images par seconde sous SwiftShader (2 à 6 i/s) ne disent rien du matériel réel. Objectifs à vérifier sur appareil : Low ≥ 30 i/s, High 45 à 60 i/s.
- Mémoire JS mesurée pendant le vol : 25 à 60 Mo. Pas de nouveau fichier à télécharger.
- `js/world.js` passe de 236 Ko (86 Ko gzip) à 285 Ko (106 Ko gzip).
- `travel.js` gagne 352 octets (classes exportées).
- Une seule bande de terrain est construite par image, et les zones noyées ne coûtent rien. Un seul aéroport est dessiné à la fois.

## Tests

| Test | Résultat |
|---|---|
| `npm test` | 157/157 |
| `node --test air/state.test.mjs` | 4/4 |
| `node --test air/geo.test.mjs` (nouveau) | 6/6 : profils des 195 destinations, biomes de référence, antiméridien, trajectoire déterministe, heure solaire, météo |
| `node air/check.cjs` | 37 830 trajets |
| e2e `world` | Paris → Phnom Penh (erreur, aide, audio, pause, reprise), Tokyo ×10, album, Créatif isolé, Suva ↔ Apia, Rome → Vatican, balades, portrait et paysage |
| e2e `world-3d` | Plafonds d'appels Low/High/Ultra sur piste et en vol, défis, reprise 2D, nettoyage |
| e2e `world-offline` | 195 entrées, WebGL indisponible, défi dû après rechargement |
| e2e `travel`, `creative`, `menus` | Trajet automobile complet, Créatif, 3 scènes |

Routes regardées en capture : Paris → Phnom Penh, Phnom Penh → Tokyo (via le test `world`), Tokyo → Washington (océan, antiméridien), Londres → Rome (Alpes), Suva → Apia (océan, îles), Rome → Vatican (vol très court).

## Captures (SwiftShader, 1280 × 720 sauf mobiles)

| | |
|---|---|
| ![Aéroport européen](01-aeroport-europe.jpg) Aéroport européen, vue panorama | ![Décollage](02-decollage.jpg) Décollage |
| ![Campagne](03-campagne.jpg) Campagne européenne | ![Montagnes](04-montagnes.jpg) Alpes (Londres → Rome) |
| ![Océan](05-ocean.jpg) Océan Pacifique (Suva → Apia) | ![Coucher](06-coucher.jpg) Lumière de coucher (forcée par `?sun=sunset`) |
| ![Nuit](07-nuit.jpg) Nuit au clair de lune | ![Approche](08-approche-tropicale.jpg) Approche tropicale de Phnom Penh |
| ![Atterrissage](09-atterrissage-phnom-penh.jpg) Atterrissage à Phnom Penh | ![Carte postale](12-carte-postale.jpg) Carte postale avec bandeau régional |
| ![Portrait](10-mobile-portrait.jpg) Mobile portrait | ![Paysage](11-mobile-paysage.jpg) Mobile paysage |

## Ressources et licences

Aucune ressource externe ajoutée. Les textures, avions, aéroports, nuages et illustrations sont générés par le code. Les contours des terres sont ceux de la V9 (Natural Earth, domaine public). Le jeu n'utilise ni service cartographique, ni réseau, ni contenu de jeu commercial.

## Modèles GLB d'avions (Gemini ou autres), procédure

1. Vérifier la licence, l'auteur et la source, puis les consigner dans `docs/ASSETS.md`. Écarter toute ressource douteuse.
2. Viser moins de 15 000 triangles et moins de 1,5 Mo. L'avion doit être orienté nez vers −z, avec une unité d'environ 2 m (envergure de 15 à 22 unités).
3. Charger le modèle une fois, hors du vol, puis le déclarer dans `AIRCRAFT_MODELS` (`air/aircraft.mjs`) sous le nom de l'avion (`Alizé`, `Boréal`, `Horizon`, `Atlas`) : `{ object, span }`.
4. Ajouter le fichier à la liste d'export (`travel-world/export-demo.py`) seulement après validation. Tant que rien n'est déclaré, le modèle procédural sert de repli.

Les illustrations de cartes postales suivent la même règle. Elles vont dans `POSTCARD_ART` (`air/postcard.mjs`), par code pays, après validation. Aucun fait culturel n'est inventé : le bandeau actuel est un paysage régional générique, signé « illustration ».

## Export

Rien ne change dans la procédure V9.0. Les modules sont regroupés dans `js/world.js` (`sh air/build.sh`) et `travel.js` est reconstruit. La liste d'export reste la même (498 fichiers). Vérifier qu'aucun `euroRouteMaths.` littéral ne figure dans `js/world.js`.

## Limites connues

- Les paysages sont approximatifs : ce sont des côtes et des biomes sur une grille d'un demi-degré, pas des villes réelles.
- Il n'y a pas de monuments.
- Sur un trajet très court (Rome → Vatican), les deux aéroports sont dans la même région.
- Le contour aplati autour d'un aéroport insulaire reste un peu rectangulaire.
- Ultra construit une bande de terrain en 7 à 19 ms : à surveiller sur mobile. Si besoin, découper la construction sur deux images.
- La pluie et les feux de navigation ne sont pas affichés en Low.
- Tout est mesuré sous SwiftShader. Un relevé sur S24+ et sur un portable modeste reste à faire.
