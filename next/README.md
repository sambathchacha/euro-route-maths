# Euro-Route Next · Traversée des Alpes

[**Télécharger le jeu en un fichier HTML**](./Euro-Route-Next.html) · [Captures](shots/) · [Rapport technique](#rapport-technique)

![Le lac et les Alpes au soleil bas, profil Ultra](shots/ultra.jpg)

## Jouer

Sur GitHub, ouvrir le fichier ci-dessus puis choisir **Download raw file**. Ouvrir le fichier enregistré dans un navigateur récent avec WebGL 2. Le fichier de 4 Mo embarque le code et toutes les textures. Si le navigateur bloque les fichiers locaux, utiliser la version HTTP ci-dessous.

Le départ se fait à 115 km/h. Remonter le trafic, passer dans une file libre et atteindre Milan sur un parcours condensé de 4,8 km. La route guide la trajectoire dans les courbes. Relâcher la direction recentre la voiture sur la voie la plus proche. Un véhicule devant limite la vitesse. Le frein permet de s'arrêter complètement.

| Action | Clavier | Écran tactile |
|---|---|---|
| Direction | ← → ou Q/D, A/D | Chevrons |
| Accélération et freinage | ↑ ↓ ou Z/S, W/S | + et − |
| Caméra proche, haute ou avant | C | Caméra |
| Pause et reprise | Espace ou P | Pause |
| Masquer les commandes | H | Œil, puis toucher la route pour revenir |
| Recommencer | R | Repartir à l'arrivée |

Le sélecteur recharge le profil à la position courante, avec réinitialisation de la vitesse et du trafic. Low est proposé sur écran tactile, High sur ordinateur. Ultra reste disponible sur les deux.

Pour jouer depuis le dépôt, lancer `python3 -m http.server 9127 --bind 127.0.0.1` à sa racine puis ouvrir [le jeu](http://127.0.0.1:9127/next/) ou [Ultra avec compteur de performances](http://127.0.0.1:9127/next/?q=ultra&stats). Les paramètres `s=1775` et `pause` permettent de rejoindre un point précis et de partir en pause.

## Captures comparatives

Le jeu tourne en WebGL 2 dans Chromium. Seule la boîte de pause est masquée pour les comparaisons. Les trois vues de départ ont la même caméra, le même instant et le même trafic. Les trois images du tableau mesurent 1 280 × 720 pixels.

| [Low](shots/low.jpg) | [High](shots/high.jpg) | [Ultra](shots/ultra.jpg) |
|---|---|---|
| ![Low](shots/low.jpg) | ![High](shots/high.jpg) | ![Ultra](shots/ultra.jpg) |

| [Surplomb du lac](shots/village.jpg) | [Forêt](shots/foret.jpg) |
|---|---|
| ![Chalets](shots/village.jpg) | ![Sapins](shots/foret.jpg) |
| [Caméra haute](shots/viaduc.jpg) | [Caméra avant](shots/pare-brise.jpg) |
| ![Pont](shots/viaduc.jpg) | ![Tessin](shots/pare-brise.jpg) |

En émulation tactile, [portrait](shots/portrait.jpg) et [paysage](shots/paysage.jpg).

## Rapport technique

**Périmètre.** Branche `feature/euro-route-next` depuis `e590fcc`. Tout réside sous `next/`. Le prototype ne charge aucun script du jeu éducatif, n'utilise aucun stockage local et ne touche ni au moteur aérien ni à la V4.

**Lecture de la référence.** Entre 3 et 9 secondes, la caméra maintient un coupé large dans le tiers inférieur. La carrosserie reflète le ciel et les feux rouges tranchent sur le bitume froid. Les voitures aux vitesses différentes, les marquages et le franchissement d'un ouvrage donnent l'échelle. Les verticales encadrent un point de fuite lumineux. Le prototype transpose cette composition sur l'A2 suisse avec des rangées de sapins, des portiques, des glissières, des sommets et une alternance entre vallées fermées et plans d'eau. La focale varie avec la vitesse et la caméra réagit au déport latéral et à la courbure à venir.

**Révision visuelle.** Le [premier rendu de travail](shots/iteration-01.jpg) montrait un affleurement géant dans la voie opposée, des fourgons identiques et une neige uniforme. Comparer au [High final](shots/high.jpg) au même départ, avec un écart de 1 m et un format différent. Le relief rocheux est désormais borné côté talus. La pente, le bruit et l'altitude déterminent la neige. Les modèles de trafic et les arbres initiaux ont été remplacés. La palette du ciel, la masse des crêtes et les reflets de l'eau ont été révisés sur captures.

### Architecture

- `route.mjs` calcule le repère local de la chaussée, les voies de 3,60 m, le profil longitudinal et la circulation. Le déplacement tient compte des courbes du tracé. Les pas de simulation durent au maximum 1/60 s. Une file peut se former derrière le joueur à l'arrêt.
- `gt.js` construit l'Aster GT par sections transversales. Verrière, aile, peinture métallisée, diffuseur, roues, optiques et halos de freinage sont séparés. `fleet.js` génère six autres silhouettes avec des matériaux partagés, une réserve de véhicules et une version simplifiée au-delà de 82 m.
- `pass.js` assemble les rubans de route et les accessoires par secteurs de 160 m. Les traces modifient albédo et rugosité. Le béton, les balcons, les toitures et les panneaux sont regroupés par matériau. Les arbres, buissons, rochers, réflecteurs et potelets sont instanciés. Les secteurs sont construits au chargement, puis activés selon la distance. `spruce.js` produit le feuillage par ramifications et plans à découpe alpha.
- `alps.js` superpose trois reliefs triangulés. Les versants proches sont raccordés aux accotements. Le lac utilise les trois profils angulaires des crêtes, perturbés par des vaguelettes. Cette approximation évite un second rendu complet. La carrosserie utilise l'environnement HDR préfiltré. Le soleil, la lumière hémisphérique, le brouillard et le traitement ACES sont communs.
- `main.js` pilote les entrées, la scène et la caméra. Le changement de profil recrée la page. Aucun téléchargement supplémentaire n'est effectué en cours de conduite.

### Profils et mesures

| Profil | Surface routière | Ombres | Distance des secteurs | Densité maximale de pixels CSS |
|---|---|---|---|---|
| Low | 512² | Contact | 430 m | ×1 |
| High | 1 024² | Contact et carte 2 048² | 660 m | ×1,55 |
| Ultra | 1 024² | Contact et carte 4 096² | 900 m | ×2,25 |

Chromium 156 sous Linux, ANGLE Vulkan SwiftShader sur deux processeurs virtuels. **Ces mesures de rendu logiciel ne prédisent aucune fréquence sur GPU matériel ou sur Galaxy S24+.** La simulation ralentit volontairement si le délai entre images dépasse 150 ms.

| Profil | Réseau | Premier rendu | Appels | Triangles | Médiane par image | p95 |
|---|---:|---:|---:|---:|---:|---:|
| Low | 1,03 Mo | 2,96 s | 116 | 152 245 | 511 ms | 610 ms |
| High | 2,67 Mo | 5,85 s | 155 | 302 243 | 2 000 ms | 2 140 ms |
| Ultra | 2,67 Mo | 6,16 s | 167 | 369 377 | 2 799 ms | 2 958 ms |

Sur cette machine, même Low reste sous deux images par seconde en rendu synchronisé. **Le jeu ne tourne pas de façon fluide sous SwiftShader.** Pour mesurer sur une carte graphique, utiliser la version HTTP avec `?stats` et vérifier que l'accélération matérielle est active.

`check.py` utilise le jeu HTTP local, un contexte neuf par profil, un tampon 800 × 450 et un départ identique. Le chargement commence au lancement du module et finit après la première image synchronisée. Les octets correspondent aux corps des sous-ressources HTTP du navigateur, hors document et en-têtes. Chaque série comprend trois images de chauffe et douze images chronométrées, avec pas de 1/30 s et lecture bloquante d'un pixel. Les appels et triangles moyens proviennent de Three.js pour la passe principale, hors profondeur des ombres. Le p95 est le maximum de ce petit échantillon. Le compteur `?stats` mesure la cadence interactive sans cette lecture à chaque image.

Avant réduction des maillages lointains, le même test comptait 260 226, 594 688 et 644 546 triangles en Low, High et Ultra. En High, la réduction atteint 49 % grâce à la simplification des massifs, voitures et rochers lointains. Les ombres et la transparence découpée restent à profiler sur appareil physique.

### Reproduire et vérifier

Depuis la racine du dépôt, avec Node 20+, Python 3, Chromium et le module Python Playwright, utiliser les commandes suivantes. Le serveur local doit tourner pour `check.py`. Les fichiers générés sont déjà livrés.

```sh
node --test next/route.test.mjs
npm test
python3 next/controls.py
python3 next/check.py
```

- Les quatre tests du corridor vérifient la géométrie, le pas de temps, le freinage, la file d'attente et le parcours complet avec changements de voie. Les 157 tests du dépôt passent.
- Le test tactile injecte le HTML autonome seul dans un contexte Chromium hors ligne. Il vérifie Low, High et Ultra, la conduite multitouche, le clavier, les deux orientations, l'arrivée et le redémarrage. Le navigateur géré bloque l'ouverture directe par `file://`. L'association de fichier sur le téléphone reste à essayer.
- Le contrôle HTTP relève aussi les réponses en erreur, les exceptions et les erreurs de shader. Les captures n'ont pas été retouchées.

Pour reconstruire après modification, utiliser Three.js 0.180.0 et esbuild 0.28.2 dans un dossier de dépendances séparé.

```sh
npm install --prefix /tmp/next-build three@0.180.0 esbuild@0.28.2
NODE_PATH=/tmp/next-build/node_modules /tmp/next-build/node_modules/.bin/esbuild next/main.js --bundle --minify --outfile=next/drive.js
python3 next/standalone.py
```

### Origine des éléments et limites

Les deux versions emploient [Three.js sous MIT](../travel-world/public/THREE-LICENSE.txt). Les modèles, textures de végétation, panneaux et plaque du coupé sont générés par ce prototype. Aucun modèle de marque, contenu de la vidéo ou fichier distant n'est embarqué.

Les seules textures externes conservées proviennent des registres [V7](../travel-world/library/v7/manifest.json) et [V7.4](../travel-world/library/v74/LICENCES.md), sous [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/). Poly Haven fournit [Asphalt 02](https://polyhaven.com/a/asphalt_02), [Mossy Rock](https://polyhaven.com/a/mossy_rock) et [Grasslands Sunset](https://polyhaven.com/a/grasslands_sunset). ambientCG fournit [Grass004](https://ambientcg.com/view?id=Grass004), [Concrete034](https://ambientcg.com/view?id=Concrete034), [WoodSiding001](https://ambientcg.com/view?id=WoodSiding001) et [Plaster001](https://ambientcg.com/view?id=Plaster001).

La traversée est une interprétation condensée sans relevé GPS ni centre-ville. La conduite assistée protège les distances et les glissières, sans simulation de dégâts ni de pneumatiques. Le trafic garde sa voie. Les arbres peuvent révéler leurs plans en vue rasante, les architectures restent modulaires et les reflets ne reproduisent pas chaque objet voisin. Il n'y a pas de son moteur. La vue avant n'a pas d'habitacle. La validation de la fluidité sur GPU physique et du maintien des performances sur une longue session reste ouverte.
