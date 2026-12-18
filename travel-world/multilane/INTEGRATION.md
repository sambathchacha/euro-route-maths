# V7.2 · Intégration pilote Stockholm–Oslo

Le moteur utilise `integration.mjs` dès que la chaussée V7 est prête. Le tunnel reste à 812–884 du trajet dans les deux sens : la 1×1 de l’E18 couvre physiquement 606–890, donc les deux emplacements. Le joueur suit la voie de droite. Le trafic simulé change de voie automatiquement, avec six modèles visibles au maximum (quatre en Low). Le shader partage les textures et les paramètres météo de V7.1. Le bundle suffit à l’export existant.

### Finalisation V7.2

**Station-service**
- Le jeu la place à (q + 0,64) / 4 du trajet, soit 240, 615, 990 ou 1365, dans les deux sens.
- `e18For(journey)` retire les voies auxiliaires et les bretelles du côté droit à ±50 m de la station, avec leur partenaire.
- Le tunnel de retour ne tombe plus contre la station 615.

**Circulation**
- Un saut sans durée (« Passer la conduite ») ou à plus de 400 m/s réinitialise le trafic.
- Le joueur arrêté ou qui repart n’est plus traversé : le suivant est retenu derrière lui, et la vitesse d’apparition est bornée derrière lui.
- La file poussée par le joueur s’arrête au premier écart normal.
- La voie quittée ne freine plus un véhicule en cours de changement, ce qui supprime les arrêts au bout des voies d’insertion.

**Géométrie et panneaux**
- Plus de trait en travers de la bretelle au musoir.
- Disques de vitesse découpés, sans carré sombre.
- Panneaux planifiés sur tout le trajet : à 15 m au moins l’un de l’autre, hors du viaduc 548, du tunnel, des sites d’arrêt et de la station.
- Pont d’Askim :
  - colonnes au lieu de murs de 8 m ;
  - culées fermées jusqu’au sol, donc plus de tablier en l’air.

**Tunnel**
- La prairie de couverture suit le relief naturel. Elle ne traverse plus le tunnel au niveau de la route.

**Low**
- Marquages fusionnés avec les équipements (une passe de moins par secteur).
- Quatre véhicules affichés.

**Mesures**
- Conditions : 1280 × 720, SwiftShader, 13 points par sens, deux sens ; non représentatives d’un téléphone.

| Profil | Appels max (budget) | Triangles max | GPU estimé | Réseau |
|---|---:|---:|---:|---:|
| Low | 118 (120) | 98 k | 65 Mio | 3,52 Mio, 66 fichiers |
| High | 176 (190) | 181 k | 124 Mio | 5,67 Mio, 100 fichiers |
| Ultra | 185 (280) | 193 k | 225 Mio | 8,55 Mio, 100 fichiers |
| High `multilane=off` | 166 | 206 k | 120 Mio | 5,67 Mio |
| `v7=off` (V6) | 170 | 318 k | 133 Mio | 2,96 Mio, aucun fichier V7 |

- Comparer `?v7=high`, `?v7=high&multilane=off` et `?v7=off`.
- Captures High depuis Stockholm aux positions 15, 232 et 655 dans [captures](captures/).
- Tests depuis travel-world avec Three.js 0.180.0 — `node --test multilane/*.test.mjs road-realism/road.test.mjs routes.test.mjs`.
- Avant publication, contrôler les raccords de bretelles, les stations proches des échangeurs, le trafic à ×10, les budgets et le rendu sur téléphone.

## Cahier d’intégration initial de Claude (e6bbe6b)

Les indications ci-dessous décrivent le prototype isolé. Les outils de démo et leurs captures restent sur la branche du prototype.

# Intégrer le système multivoie dans le monde 3D

Procédure prévue pour une mission d’intégration ultérieure, sous la responsabilité de Codex. **Rien n’est encore branché sur `main.js`.** Pour chaque point : ce qui change, puis ce qui ne doit pas changer.

## 1. Données du trajet

- Associer un tracé (`tracks.mjs`) à un trajet de la carte, par exemple `isNordicRoute` → `E18`. Tous les autres trajets gardent la route actuelle.
- `createLayout(spec, { reverse })` : `reverse` est vrai quand le joueur part d’Oslo. Il n’existe qu’une seule description physique par route.
- Longueur : 1 500 unités, celle d’un trajet en voiture. Les arrêts pédagogiques restent à 375/750/1125/1500, et leurs sites à t+8.
  - E18 les place sur une aire de repos (383) ou sur un accès latéral de route 1×1 (758, 1133), dans les deux sens. Ces contraintes sont vérifiées par `multilane.test.mjs`.
  - Le tunnel pilote (812–884) reste en 1×1 pur ; la coque de ±7,6 couvre le gabarit 1×1.
- Ni le tracé ni la circulation ne décident du niveau, du succès, des étoiles ni du carburant. La pompe et les arrêts restent pilotés par le trajet existant.

## 2. Chaussée et secteurs

- Garder le gestionnaire de secteurs de 100 m.
- Pour chaque secteur, `codexSpec(layout, s, s + 100, sample)` dit si le ruban Codex (`8726007`) suffit :
  - **`supported: true`** (1×1 pur, sans transition, voie auxiliaire ni bretelle) : appeler `route.mount(sector, spec, legacyStrips)`. Le résultat est identique à aujourd’hui.
  - **sinon :** `createRoadBuilder({ layout, sample, materials, terrain }).sector(s, s + 100)` renvoie un groupe de 4 maillages au plus (`surface`, `marking`, `equipment`, `signs`), à ajouter au secteur et à libérer avec lui.
- Les bandes historiques (`strip` et `pilotGround`, zones de 4 à 9 m) sont remplacées par le multivoie sur ces secteurs, comme le fait déjà le ruban Codex.
- Le terrain extérieur doit se raccorder à `layout.extent(s)`, la demi-largeur totale de chaque côté. Il faut aussi aplanir `ground` sous cette emprise : `sample(s, u)` doit renvoyer le même sol que le décor.
- Le décor, la végétation V7 et les obstacles doivent exclure l’emprise multivoie : `extent(s)`, plus les bretelles (`layout.ramps[i].at(p)`), les aires (`layout.pads`) et les ponts (`layout.crossings`).
- **Repli :** si le profil est `off`, en cas d’échec ou de budget insuffisant, utiliser la route classique. Le même `createLayout` sur une seule section `1x1` donne exactement le gabarit actuel (option `classic=1` de la démo).

## 3. Joueur

- **Décalage latéral :** `layout.playerU(s)` à la place de la constante actuelle. Il vaut 1,825 en 1×1 et reste continu dans les transitions.
- **Cap :** `atan2(-(dX·1 + dU), 1)`, avec `dU` la dérivée de `playerU`. Les variations restent faibles, au plus 0,1 m par mètre.
- **Aucune nouvelle commande :** le joueur ne change pas de voie lui-même.
- Le déplacement vers les sites d’arrêt reste celui du jeu. Les sites et leurs plateformes sont posés contre le bord extérieur, `side(section(s), 1).paved`, et non plus à 4 m.

## 4. Circulation

- `createTraffic({ layout, seed, profile })` remplace `moveTraffic` pour les trajets multivoie. Le profil vient de `v7Profile()` : `low`, `high` ou `ultra` ; `off` garde l’ancien trafic.
- **À chaque image :** `update(s, dt × allure)`, où `dt` est déjà multiplié par le sélecteur ×1 à ×10 de la Balade libre. Le module découpe lui-même le pas (0,05 s, au plus 40 sous-pas).
- **Sauts :** passer la conduite ou recharger en cours de trajet est détecté au-delà de 200 m et réinitialise la circulation autour du joueur, ce qui respecte le débit du trajet.
- **Affichage :** chaque véhicule fournit `s`, `u`, `rise` et la tangente (`ts`, `tu`). La position monde est (X(s)+u, sol+rise, −s), et le cap vaut `atan2(-(dX·ts + tu), ts)`. Réutiliser la flotte GLB actuelle en `InstancedMesh`, comme dans `demo.mjs` (`fleetParts`).
- Créatif, Aventure et Balade libre utilisent la même interface. Aucune sauvegarde n’est nécessaire : la circulation est recalculée à partir de `s`.

## 5. Adaptations nécessaires du module routier Codex

Le shader `pavement()` de `8726007` est écrit pour la route 1×1 :
- `x = abs(p.x)` ;
- ligne de rive à 3,68 ;
- axe en tirets à u = 0 ;
- bas-côté à x − 4 ;
- colonnes de ruban fixes à 0, ±2, ±4 et ±4,5.

Ce prototype ne copie ni ses shaders ni ses textures. Pour que Codex habille aussi les sections multivoies, il faudrait :

1. **Colonnes :** les lire dans le profil en travers (`crossSection(layout, s)` : `inner`, `regular`, `edge`, `paved` et `outer` de chaque côté), plutôt que dans des constantes. Les rangées doivent suivre celles de `geometry.mjs` aux limites de secteur.
2. **Zones :** lire l’attribut `roadInfo` (vec3 : zone, distance au bord intérieur, distance au bord extérieur) au lieu de `abs(u)`. Les zones sont `ZONE` : asphalte, accotement, bas-côté, terre-plein enherbé, terre-plein revêtu, terrain, bretelle, aire et tablier. Les traces de roues se placent au centre de chaque voie (`laneU`).
3. **Marquages :** garder les marquages en maillage séparé (`marking`, avec décalage de polygone) ou les transmettre en attribut. Le shader ne doit plus dessiner de ligne axiale fixe.
4. **Accès :** les voies auxiliaires et les bretelles remplacent les accès latéraux `side: ±1` sur 2×2 et 2×3. Les accès Codex restent valables sur 1×1, et `codexSpec` les transmet.
5. **Ponts :** le passage supérieur de `layout.crossings` peut utiliser `deck: true`. Le maillage hôte garde les piles, les garde-corps et les séparateurs.

En attendant, `defaultMaterials()` fournit des matériaux Lambert à couleurs de sommets, entièrement remplaçables par `createRoadBuilder({ materials })`. Ils reçoivent le brouillard et les lumières de la scène.

## 6. Atmosphère (`c1af4d9`)

Le module a été essayé dans la démo (`?atmo=day|sunset|overcast`) avec une copie temporaire de `travel-world/atmosphere/index.mjs`, non livrée. Résultat :
- le ciel, le brouillard et les lumières s’appliquent aux matériaux multivoie ;
- aucune erreur ;
- le nombre d’appels de dessin est inchangé.

Capture : `captures/atmosphere-c1af4d9.jpg`.

Les maillages ne portent ni ne reçoivent encore d’ombres : `castShadow` et `receiveShadow` restent à régler à l’intégration, sur les équipements et sur la surface.

## 7. Contrôles d’intégration

- Lancer `node --test travel-world/multilane/multilane.test.mjs` puis `node travel-world/multilane/browser-test.mjs`.
- Lancer la suite complète (`npm test`, `travel-world/routes.test.mjs`), puis les e2e `travel`, `balade` (×10), `creative`, `fuel`, `continuity` et `journey-map`.
- Vérifier le rechargement en cours de trajet et le retour du Créatif dans des profils jetables.
- Mesurer sur PC et sur S24+ avant toute publication. Les chiffres SwiftShader ne valent pas pour un GPU mobile.
