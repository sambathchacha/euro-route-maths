# V7.4.1 · finitions et réalisme urbain (Stockholm ↔ Oslo)

Branche `feature/v7-urban-polish`, partie de `2990b2c` (`feature/v7-4-publication`). Démo publiée le 18 décembre : source `2b55d56`, Pages `5e5165e` (exécution 50390054411), voir l’[historique](../CHANGELOG.md). Ni `main`, ni le site officiel, ni les branches de Codex ne sont modifiés.

## Changements

**P0 · cohérence graphique**
- Voitures stationnées : les 6 modèles GLB du trafic (Low Poly Cars Pack, matisosanimation, CC BY, déjà dans `CREDITS.txt`), teintes de carrosserie variées, empreinte d’ombre douce (High, Ultra). Les cubes restent le repli si les modèles ne sont pas chargés.
- Arbres de rue : végétation V7 (bouleaux, pins en bordure de ville et dans les quartiers d’Oslo) ; les arbres polygonaux restent le repli.
- Bâtiments : atlas, matériaux PBR et LOD vérifiés en jeu (LOD 0 près, LOD 2 au loin ; Low garde la LOD 1 près).
- Sélecteur « Graphismes » pendant le trajet (Auto, Low, High, Ultra), qui affiche le profil actif, par exemple « Auto (High) ». Il utilise la même clé mémorisée que Paramètres → Graphismes, hors sauvegarde de partie. Changer de profil recrée le monde en gardant la position, la pause, l’arrêt en cours et le débit de l’étape.

**P1 · réalisme**
- Nuance propre à chaque immeuble (±7 %) et léger encrassement au pied des murs.
- Soubassements éclaircis et occlusion ambiante adoucie.
- Ombres de contact au pied des immeubles (High, Ultra).
- Trottoirs en dalles de béton PBR, nuancés tous les 3 m, et caniveau gris le long de la bordure. En Ultra, pavés en centre-ville. Low garde le sol d’origine.
- Mobilier modélisé : lampadaires à crosse, bancs à lattes sur piètement en fonte, corbeilles, fosses d’arbres à grille et jardinières plantées.
- Brouillard repoussé en ville (début ×2,35, fin un peu plus loin), retour progressif entre 320 et 440 m du centre.

**P2 · immersion**
- Rues plus serrées (retraits réduits dans les zones Z3 et Z4, au-dessus du minimum du test de Codex).
- Côtés gauche et droit déphasés, avec 12 % de fosses d’arbres omises au hasard.
- Pavage propre à chaque ville : chaud à Stockholm, froid à Oslo. Oslo a plus de conifères.
- Parvis d’arrivée : sol pavé, stèle de granit, fontaine entourée de bancs, deux mâts aux couleurs nationales (Suède ou Norvège), massifs plantés d’arbres V7, lampadaires et bornes.

Les gabarits (corniches, balcons, encadrements) sont inchangés : la bibliothèque `1c80ab3` fournit déjà leurs détails.

## Mesures

Chromium SwiftShader 1280 × 720, sept points par sens. Les appels incluent les ombres et tout le jeu (terrain, trafic, voiture).

| Profil | Appels max avant → après | Triangles max avant → après | GPU max (Mo) |
|---|---|---|---|
| Low | 117 → 120 | 117 k → 146 k | 72 → 73 |
| High | 195 → 209 | 253 k → 302 k | 131 → 134 |
| Ultra | 199 → 225 | 273 k → 349 k | 217 → 220 |

Les plafonds de Codex (Low 120, High 190, Ultra 280 appels) visent la scène urbaine seule ; son test (`plan.test.mjs`) passe. Le jeu complet dépassait déjà 190 appels en High avant ce travail. Pour tenir ces chiffres :
- mobilier fusionné en un seul maillage par secteur ;
- voitures en deux appels par modèle (un en Low) ;
- un seul matériau de trottoir en High ;
- ombres portées du mobilier et des voitures réservées à l’Ultra.

0 erreur HTTP ni de page dans tous les relevés.

## Tests

- Moteur et voyage (`travel-world`) : 50/50.
- Suite racine `npm test` : 157/157. `js/travel.js` tolère aussi un monde factice sans `snapshot()`.
- E2e `travel` et `balade` réussis.
- Parcours du sélecteur réussi : pause, changement puis reprise ; changement en roulant ; changement à l’arrêt, réponse, reprise et passage de la conduite.
- `check-urban-budgets.mjs` n’existe pas sur cette branche.
- Non vérifié : appareil physique et mobile.

## Captures Ultra avant / après

Dans [captures](captures/), nommées `départ-arrivée-distance` (en mètres depuis le départ ; 1497 = parvis d’arrivée).

## Crédits

Aucune nouvelle ressource téléchargée :
- dalles et pavés : `Concrete034` et `PavingStones150` (ambientCG, CC0), déjà dans la bibliothèque ;
- voitures : modèles du trafic, déjà crédités ;
- drapeaux : dessinés dans un canvas.

Crédits synchronisés avant l’export (`f0fa2ea`) : mention des voitures stationnées dans `CREDITS.txt` et des usages V7.4.1 dans `LICENCES.md`.

Correctif découvert pendant les contrôles de publication (`2b55d56`) : une reprise demandée juste après un changement de profil, avant la fin de la restauration, laissait la voiture figée.
