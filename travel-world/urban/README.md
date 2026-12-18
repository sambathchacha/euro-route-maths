# Laboratoire urbain V7.4

Scène isolée sur la base V7.3.1 `92faec7`. Les fichiers restent dans `travel-world/urban`. Aucun import dans le jeu. Le tracé de démonstration, les longueurs et les palettes sont des choix réversibles. La géographie est stylisée.

## Parcourir la scène

À la racine du dépôt, avec Node et Three.js 0.180.0 dans `node_modules` (au besoin `npm install --no-save --package-lock=false three@0.180.0`), lancer `python -m http.server 8174 --bind 127.0.0.1`.

- [Départ de Stockholm](http://127.0.0.1:8174/travel-world/urban/demo.html) · [Oslo vers Stockholm](http://127.0.0.1:8174/travel-world/urban/demo.html?reverse=1&s=1500&profile=low)
- [Quais d’Oslo](http://127.0.0.1:8174/travel-world/urban/demo.html?s=1442) · [Arrivée à Stockholm de nuit](http://127.0.0.1:8174/travel-world/urban/demo.html?s=63&reverse=1&weather=night)

Le curseur exprime la position physique depuis Stockholm. Inverser change le sens sur place. Parcourir lance la caméra à 12 unités/s, avec multiplicateurs ×3 et ×10. La caméra s’arrête aux extrémités. La démo ne déclenche aucun événement du jeu.

## Contrat de scène

`createUrban` dans [index.mjs](index.mjs) consomme une scène ou un groupe d’identité, un layout multivoie, la fonction de projection du sol, un profil et des options. Exemple de raccord futur pour le repère physique fixe de la démo.

```js
import { createUrban } from './index.mjs'
import { cities, zones } from './plan.mjs'

const urban = createUrban({
  parent: scene, layout, sample, profile: 'high',
  ends: [cities.stockholm, cities.oslo], bands: zones,
  exclusions: [[812, 884], [410, 470, 1]],
  streets: [30, 110, 230], seed: 74,
  plazas: false, buildings: buildSector
})
// Après la mise à jour de la caméra et de la météo
urban.update(s, { direction: 1, darkness, rain, shelter })
// À la sortie du monde, avant la libération des ressources du fournisseur
urban.dispose()
```

- `s` croît dans le sens de la première vers la seconde ville. Le jeu peut aussi recréer le moteur avec les villes permutées et son layout inversé. Dans ce cas garder `direction: 1` et inverser aussi côtés et réservations. Éviter la double inversion.
- `sample(s,u)` renvoie un point monde XYZ, Y vertical, sur le sol. La démo utilise X(s)+u, 0, −s. `d` vaut −1 à gauche et +1 à droite quand s croît. Fournir une bande stabilisée aux pieds des bâtiments. Le calcul du cap utilise s ± 0,25. Prévoir la projection au-delà des extrémités si le parvis est actif.
- Les distances partent du centre le plus proche. Z4 occupe [0,90[, Z3 [90,180[, Z2 [180,260[, Z1 [260,340[. Les deux approches laissent 820 unités rurales sur les 1 500, et se terminent avant le premier arrêt à 375. Ce compromis compresse les villes. Il ne traduit pas un relevé de distances réelles.
- Les villes définissent `name, colors, floors, core, water, quay, landmark` et éventuellement `bridge`. Les distances locales du quai et du pont sont des paires début/fin. Le troisième élément du monument désigne son côté réservé. `urban.plan.landmarks` donne les intervalles en coordonnées du trajet. Aucune maquette de monument n’est fournie.
- Les bandes ordonnées proposent `end, density` (0 à 1), largeur, profondeur, recul depuis l’emprise, types et étages. `adjust(lot)` permet de retourner une copie modifiée ou null. Les parcelles de 20 unités interdisent les dépassements de largeur projetée, recul minimal 5. Conserver s et d, choisir une rotation en radians. Les murs restent verticaux. Le plan applique les réservations avant le montage. Il est déterministe et indépendant du profil.
- La fonction optionnelle `reserve(s,d)` renvoie la demi-emprise minimale à laisser libre. Les intersections autoroutières, rampes, plateformes et accès du layout alimentent les exclusions. Ajouter portails, tunnels, stations, traversées du décor et sites pédagogiques via `exclusions: [[début,fin,côté?], ...]` en incluant les marges. Sans côté, toute la largeur est bloquée. Les rues secondaires sont décoratives et seuls les tronçons sans séparateur ni voie auxiliaire reçoivent des carrefours.
- Les secteurs font 100 unités. `urban.plan.at(s)` expose la zone, la ville proche, le quai et le pont. L’hôte garde la chaussée, les terrains sous les trottoirs, les plans d’eau et la signalisation directionnelle de `createRoadBuilder`. Utiliser les exemples de [demo.mjs](demo.mjs) pour les panneaux et le découpage des rives. Le pont urbain utilise la chaussée existante, des rails et un tablier sur le canal. Le démonstrateur réemploie le shader PBR et `createAtmosphere`. Ne pas recréer le ciel ni les lumières à l’intégration.
- `plazas: true` suppose une emprise libre derrière chaque extrémité (60 unités de profondeur et au moins 66 de chaque côté), route arrêtée 12 unités après le point final et sol horizontal. Laisser désactivé si le site réel héberge déjà une activité. Les bornes se trouvent au-delà du trajet jouable. L’hôte doit coordonner l’emplacement de l’arrivée et la réservation du jeu.

## Fournisseur de bâtiments pour Claude

`buildSector({lots, profile, detail, start, end})` est **synchrone** et appelé une fois par montage ou changement de LOD d’un secteur non vide. Précharger le catalogue partagé avant montage. Si le fournisseur retourne null ou lève une exception, le secteur utilise les volumes de substitution. Une réinitialisation du moteur permet de monter un catalogue livré tardivement.

Chaque lot fournit `id` stable, `city`, `zone`, `type` (H1–H3, R1–R3, C1–C3, M1–M2, I1), `variant` de 0 à 3, `color` sRGB entier, `floors`, `width`, `height`, `depth`, `s`, `u` et une `matrix` Three.js de pose, sans mise à l’échelle. Le pivot est au centre du pied, X local le long de la façade, +Y vers le haut et **+Z vers la rue**. Les lots du parvis ont leur propre orientation et peuvent être hors [0,1500]. Utiliser la matrice fournie pour tous les lots.

Exemple pour des gabarits déjà normalisés dans une boîte unité centrée au pied, avec matériau et géométrie partagés par type et LOD. Adapter la mise à l’échelle aux règles modulaires réelles avant livraison.

```js
function buildSector({ lots, profile, detail }) {
  const batches = new Map()
  for (const lot of lots) {
    const part = catalogue.resolve(lot.type, lot.variant, detail, profile)
    if (!part) return null
    if (!batches.has(part)) batches.set(part, [])
    batches.get(part).push(lot)
  }
  const root = new THREE.Group()
  for (const [part, list] of batches) {
    const mesh = new THREE.InstancedMesh(part.geometry, part.material, list.length)
    list.forEach((l, i) => mesh.setMatrixAt(i,
      l.matrix.clone().scale(new THREE.Vector3(l.width, l.height, l.depth))))
    root.add(mesh)
  }
  return { root, release() { root.children.forEach(mesh => mesh.dispose()) } }
}
```

Retourner un groupe neuf par secteur et une méthode `release()`. Le moteur attache puis détache le groupe et appelle cette méthode une seule fois à l’éviction. Le fournisseur possède les buffers d’instances et les objets de son groupe. Libérer les géométries, textures et matériaux mutualisés uniquement à la fermeture du catalogue. Ne pas ajouter de lumière par fenêtre. Préférer un atlas partagé et un petit nombre de lots d’instances.

## Recette et limites

Depuis ce dossier, lancer `node --test plan.test.mjs ../multilane/integration.test.mjs ../road-realism/road.test.mjs`. Avec le serveur local actif, Chromium et Playwright Python installés, `python check.py` rejoue les contrôles et les captures High.

| Profil | Horizon / LOD proche | Appels max / plafond | Triangles max / plafond |
|---|---:|---:|---:|
| Low | 290 / 80 | 31 / 120 | 36 006 / 180 000 |
| High | 390 / 125 | 42 / 190 | 76 936 / 420 000 |
| Ultra | 490 / 180 | 47 / 280 | 81 084 / 850 000 |

Les maxima proviennent de 13 positions ou conditions par profil dans Chromium SwiftShader 1024 × 576, ombres incluses, compteurs remis à zéro avant chaque rendu. Le test vérifie aussi le démarrage ×10 et les compteurs Three.js après libération (0 géométrie et 0 texture). Ce sont des comptes de soumissions de la scène indépendante, sans trafic ni bâtiments finaux. Ils ne valident ni la cadence mobile, ni la mémoire réelle, ni le budget global du jeu intégré. Le ciel et les cartes routières viennent de la bibliothèque existante. Les volumes, plantations et voitures stationnées sont schématiques. Les feux sont décoratifs. La démo présente une pluie simplifiée et teste l’exclusion du tunnel par géométrie sans construire de galerie. Refaire la recette avec les gabarits de Claude sur appareil physique.

[Départ Stockholm](captures/stockholm.jpg) · [Échangeur](captures/approche.jpg) · [Commerces](captures/commerce.jpg) · [Résidentiel](captures/residence.jpg) · [Quais](captures/oslo.jpg) · [Pluie](captures/pluie.jpg) · [Nuit](captures/nuit.jpg) · [Arrivée Oslo](captures/arrivee.jpg)
