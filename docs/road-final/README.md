# Immersion routière définitive (branche `feature/road-final-graphics`)

Base : `e590fcc` (V9.1). Aucune publication, aucune fusion avec la branche de Codex, `main` inchangée.
Le moteur aérien V9.1 est intact : `air/` et `js/world.js` sont identiques à `e590fcc`, et `airKit` n'a pas changé.

## Méthode

On a capturé le vrai moteur (`travel-world/public/travel.js`) dans Chromium avec SwiftShader, en 1280 × 720.
Les trajets utilisent uniquement les liaisons existantes :
- Paris–Lyon, Stockholm–Oslo, Zurich–Milan, Marseille–Nice et Londres–Édimbourg sur la carte Europe ;
- Strasbourg–Kehl et Luxembourg–Strasbourg pour Strasbourg et ses environs. Sur la carte d'Alsace, on n'y circule qu'à pied ou à vélo.

Chaque trajet a été capturé à 0,15, 0,5 et 0,85 de sa longueur, puis au milieu de la séquence d'arrivée.
Les défauts relevés sur les captures ont été corrigés un par un, puis recapturés.

## Changements

| Chantier | Défaut constaté | Correction | Fichiers |
|---|---|---|---|
| Atmosphère | Nuit quasi noire au milieu de chaque trajet : herbe à 20 % de sa luminosité, horizon bleu nuit | Nuit « clair de lune » : surfaces et lumières assombries à 60 % de la nuit complète (`NIGHT_SHADE`). Lampadaires, phares, fenêtres et étoiles suivent la nuit réelle (`light.lamps`). L'état public `night` est inchangé. | `climate.js`, `atmosphere/index.mjs`, `v7.js`, `urban/provider.mjs`, `urban/index.mjs` |
| Villes | Façades, trottoirs et entrepôts noirs à l'entrée des villes, le temps que leurs textures se chargent | Teinte neutre provisoire de 1 px par type de carte : diffuse grise, normale plate, ORM mat, émissive noire. Elle est remplacée comme un palier supérieur, sans recompilation. | `urban/library.mjs` |
| Véhicules | Voitures garées en silhouettes noires : la teinte sombre multipliait des carrosseries déjà peintes (berline bordeaux, monospace vert foncé) | Palette claire. Gain mesuré sur les pixels peints de la carrosserie. Une carrosserie sombre ne reçoit que des teintes claires. | `urban/props.mjs` |
| Véhicules | Phares du véhicule GLB du joueur éteints la nuit et dans le tunnel | `modelSlot().lights(k)` allume les matériaux `Light` et `Tail` selon la nuit réelle ou l'abri du tunnel | `models.js`, `main.js` |
| Paysages | Grandes dalles de béton jusqu'à 105 m en périphérie | La dalle s'arrête à la profondeur bâtie de la zone : Z4 72 m, Z3 52 m, Z2 60 m, Z1 58 m. De la prairie couvre le reste. | `main.js` (`urbanGround`) |
| Paysages | Plaines tempérées et atlantiques peu boisées | Densité forestière portée de 0,62 à 0,8 en Europe tempérée, de 0,5 à 0,68 sur l'Atlantique et de 0,42 à 0,52 en Méditerranée. Les arbres sont instanciés, donc le nombre d'appels ne change pas. | `biomes/regions.mjs` |
| Arrivées | Même quai pour Lyon, Stockholm et Kehl ; cube surmonté d'une sphère à Milan ; monuments cachés derrière les platanes | Nouveau module `arrivals/landmarks.mjs` (silhouettes ci-dessous) ; premier plan dégagé du côté du monument | `arrivals/landmarks.mjs`, `arrivals/templates.mjs` |

Les monuments n'utilisent que les cubes et sphères déjà instanciés par les gabarits d'arrivée. Ils n'ajoutent ni appel de dessin ni ressource, et ne reproduisent aucun logo.

| Gabarit | Villes et silhouettes |
|---|---|
| Places | Arc de triomphe (Paris, Madrid, Bucarest, Lisbonne), cathédrale à flèches (Milan), amphithéâtre (Rome), tour de l'horloge (Londres), porte à colonnade (Berlin), temple (Athènes), palais à coupole (Bruxelles, Budapest, Vienne) |
| Quais | Basilique sur sa colline (Lyon), hôtel de ville de brique (Stockholm), église sur la rive opposée pour les autres villes |
| Bords de mer | Sanctuaire sur un piton (Marseille), flèches (Barcelone), volcan au loin (Naples) |
| Vieilles villes | Cathédrale de grès rose (Strasbourg), tours jumelles (Prague), clocher à flèche effilée pour les autres villes |
| Panoramas | Jet d'eau du lac (Genève) |

Les arrivées gardent la séquence de 5 s, le bouton « Passer », les cartes postales et les récompenses. Le test des 60 villes vérifie toujours, pour chaque arrivée :
- un axe libre ;
- rien sur la chaussée ni sur l'eau ;
- au plus 120 objets ;
- une composition déterministe.

## Mesures (SwiftShader, 1280 × 720 ; ce ne sont pas des mesures sur S24+)

Appels de dessin maximum, aux points 0,15 / 0,5 / 0,85 et à l'arrivée, sur les six trajets.

| Profil | Budget V7.7 | Avant (`e590fcc`) | Après |
|---|---|---|---|
| Low | 120 | jusqu'à 119 (Zurich–Milan, nuit) | 95 à 119 |
| High | 190 | — | 142 à 168 |
| Ultra | 280 | 180 | 165 à 183 ; arrivées 53 à 65 |

- Réseau par trajet : Low 3,3 à 3,4 Mio, High 5,9 à 6,4 Mio, Ultra 7,5 à 9,6 Mio (plafond Ultra : 18 Mio).
- La mesure Low varie de ±20 appels d'un essai à l'autre, selon l'ordre de chargement des secteurs. Au même point de Zurich–Milan, `e590fcc` donne 100 à 119 appels et la branche 91 à 119. Il n'y a pas de régression.
- Captures sans erreur de console ni de page.

## Tests

- `node --test travel-world/*.test.mjs travel-world/*/*.test.mjs` : 70 réussis, 1 ignoré.
- `npm test` : 157/157.
- e2e sur le serveur local :
  - `travel` : départ 3D, garage, trois étapes, rechargement en cours de trajet, carburant, arrivée, perte de contexte ;
  - `balade` ;
  - `menus` ;
  - `creative` : plein, bilan, étoiles, garage, retour et rechargement ;
  - `world-3d` : vol intégré, reprise 2D, nettoyage.
- Progression V4, sauvegardes, codes de transfert, clés et ordre des villes et véhicules : non modifiés. Aucun fichier partagé (`js/app.js`, `index.html`, `css/style.css`, `js/soundEngine.js`) n'a été touché.

## Captures

Comparaisons avant/après :
- `nuit-paris-lyon.jpg`
- `nuit-oslo-stockholm.jpg`
- `periurbain-marseille-nice.jpg`
- `periurbain-londres-edimbourg.jpg`
- `voitures-garees.jpg`
- `arrivee-milan.jpg`

`monuments.jpg` montre neuf arrivées : Londres, Rome, Athènes, Berlin, Lyon, Stockholm, Strasbourg, Budapest et Genève.

## Modèles professionnels (préparation)

Le moteur charge déjà `public/models/<id>.glb` pour `citadine`, `course` et `poidslourd`. Il revient au dessin procédural si le fichier manque ou est invalide.

Un modèle de remplacement doit respecter ce contrat :
- même nom de fichier ;
- nœuds de roues nommés `Wheel…` : 4, ou 6 pour le poids lourd ;
- matériaux nommés `Paint` (teinte du garage), `Glass`, `Steel`, `Dark`, `Tire`, `Gold`, `Light` (phares, allumés la nuit) et `Tail` (feux arrière) ;
- licence vérifiée et consignée dans `public/models/CREDITS.txt` et dans `docs/ASSETS.md` avant intégration.

Les véhicules de trafic suivent le même principe dans `public/models/trafic/`.

## Limites et points laissés à Codex

- La chaussée et les accotements du module multivoie, ainsi que les bretelles des échangeurs (marquages qui croisent la voie, talus striés), relèvent de la logique routière de Codex. Ils n'ont pas été modifiés. À la nuit, les grandes surfaces de chaussée multivoie hors du faisceau des phares restent sombres.
- Les monuments sont des silhouettes en cubes et sphères, sans toits en pente : la rotation des objets ne se fait qu'autour de l'axe vertical. Le sanctuaire de Marseille et les flèches de Barcelone sont souvent masqués par les hôtels du front de mer.
- La pluie, le brouillard et le coucher de soleil n'ont pas été modifiés : les captures n'y ont pas montré de défaut bloquant.
- Ressources de Gemini non attendues ; aucune ressource nouvelle ni à licence incertaine.
