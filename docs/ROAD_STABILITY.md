# Stabilité routière après V9.1

Branche `feature/road-final-stability` issue de `e590fcc`. Contrôle local, sans publication. Le catalogue, les distances, le moteur aérien et les règles de progression, de carburant et de transfert restent inchangés.

## Défauts reproduits et correctifs

- **Changement de côté** (`5e54af8`). Sur Londres → Paris avec arrêt à 615 m, le déport de la voiture passait de −5,80 à +6,01 m entre 599 et 600 m. Il passe désormais de +6,12 à +6,28 m. Le raccord progressif se fait dans la traversée symbolique, à distance des séparateurs, des quatre pompes possibles et des haltes. Le trafic est masqué sur les portions non routières. Les emplacements réservés, l'accès à la pompe, les bornes, le décor et le repli 3D pendant le chargement suivent le côté local.
- **Signalisation** (`6fa6c1c`). Un panneau large de 4,40 m centré à 1,20 m du bord empiétait sur la chaussée. Le centre est désormais décalé à 2,80 m. Les panneaux évitent les accès et les bretelles, les sorties supprimées ne sont plus annoncées. Les cellules de l'atlas de textes sont séparées par format. Limites en mph au Royaume-Uni et km/h en Irlande, avec plafonds du catalogue lorsqu'ils sont renseignés.
- **Changement de qualité** (`a72b4fd`). Ultra → Low conservait les cartes de carrosserie de 480 px. Les six GLB partagent un cache de fichiers, les modèles sont adaptés au plafond actif (320, 384 ou 480 px) et les feux restent propres à chaque scène. Un seul gestionnaire de fermeture du trajet libère le monde courant. Le chargement urbain peut se terminer pendant la pause, sans redimensionnement de la fenêtre.
- **Ressources** (`2a16257`). Libération des cartes GPU des anciens villages au changement de trajet, conservation des images décodées. Les quatre feux d'une voiture partagent une géométrie à couleurs par sommet. Les ombres de contact des voitures utilisent un seul dessin instancié. Aucun modèle, texture source ou plafond graphique modifié.

## Mesures

Chromium WebGL2 logiciel (SwiftShader), 640 × 360, bundle local, citadine, parkings et pompes actifs. Un contexte neuf par profil, puis sept trajets successifs dans le même monde. Les 25 positions incluent les sept biomes, le viaduc, le tunnel, des villes, des accès et une traversée. Maxima indépendants. Mémoire estimée par les allocations WebGL observées, hors coût du pilote. Réseau cumulé des corps de réponses des ressources 3D avec le bundle, hors interface du jeu.

| Profil | Appels | Triangles | Textures (Mio) | GPU estimé (Mio) | Réseau (Mio) |
|---|---:|---:|---:|---:|---:|
| Low | 109 | 156 830 | 41,50 | 55,75 | 3,46 |
| High | 184 | 328 958 | 92,54 | 118,59 | 6,59 |
| Ultra | 202 | 389 485 | 186,33 | 218,47 | 10,02 |

Les 75 relevés respectent les [plafonds V7 existants](../travel-world/biomes/budgets.py). Avant le dernier correctif de rendu, le même parcours cumulait 49,50 Mio de textures en Low (plafond 48) et 100,54 Mio en High (plafond 96). Sur Stockholm → Oslo à 990 m, les appels High passent de 198 à 170 (plafond 190). Le contrôle automatique échoue en cas de dépassement.

La simulation avance par sauts reproductibles, avec chargement des secteurs et lecture synchrone d'un pixel. Ces temps ne mesurent pas la cadence du jeu sur PC ou téléphone. Les pics concernent uniquement les positions relevées. Aucun test sur un appareil physique.

## Contrôles et reproduction

- 117 connexions dans les deux sens. 101 liaisons automobiles Europe et France desservant 60 destinations distinctes, 16 liaisons locales d'Alsace. Les tests de graphe couvrent également la marche et le vélo. Contrôle du relief, transitions, ponts, tunnel, carrefours, accès et emprises urbaines par les suites V7.
- 808 configurations de signalisation (202 sens × 4 pompes), dont 56 sur des traversées. Simulation High à ×10, graine de chaque trajet, 24 m/s et pas de 0,25 s simulée. Aucun recouvrement sur une même voie ni véhicule routier hors chaussée détecté. Les tests multivoies complètent ce contrôle sur trois profils à ×1 et ×10. Ces contrôles ne constituent pas une vérification visuelle de tous les objets.
- 158 tests du jeu (dont les anciens codes de transfert), 82 du monde routier et 10 du vol réussis. Le contrôle externe de l’atlas, initialement ignoré sans référence, passe avec `BIOMES_REF=533ccd1`. Le calculateur aérien valide 37 830 paires orientées.
- E2E locaux avec profils jetables. `creative`, `continuity`, `fuel`, `parking-mobile`, `mobility` (marche, vélo et voiture), `travel`, `balade`, `road-stability`, `road-offline`, `world`, `world-offline`, `world-3d`. La balade jusqu'à Oslo à ×10 conserve la sauvegarde. Son contrôle chronométré de reprise a dû être relancé seul sous SwiftShader.
- `f13` vérifie la synthèse vocale simulée et les réponses en mode classique (Chromium lancé avec `--disable-webgl`). En 3D il attend l'étape suivante après 1,7 s sans passer la conduite et échoue. Le scénario `travel` vérifie les transitions en 3D. Aucune écoute sur haut-parleurs physiques.
- Parking tactile de 320 × 568 à 854 × 384, défilement nécessaire sur les petits écrans. Londres → Dublin testé après coupure réseau avant le départ, mode dégradé à gauche, rotation portrait → paysage et arrêt carburant. Le test suppose le jeu ouvert ou servi localement. Un premier chargement sans serveur ni fichiers locaux et l'ouverture directe par URL `file:` ne sont pas validés.
- Les limites de vitesse restent des représentations du profil de voie et des données du jeu. Les traversées sont symboliques. Le mode historique explicite `?v7=off` conserve sa convention V6.

Depuis la racine, avec Node récent, les dépendances Three.js du projet et Playwright dans les environnements Node et Python, servir la racine sur le port 8210 en boucle locale. Exécuter les tests avec un seul navigateur à la fois pour les scénarios chronométrés.

```sh
npm test
BIOMES_REF=533ccd1 node --test travel-world/routes.test.mjs travel-world/*/*.test.mjs travel-world/library/v77/assets.test.mjs
node air/check.cjs && node --test air/*.test.mjs
export TEST_URL=http://127.0.0.1:8210/ CHROMIUM="$(command -v chromium)"
node tests/e2e/road-stability.js
node tests/e2e/road-offline.js
python -B travel-world/biomes/stability.py 8210 low high ultra
```
