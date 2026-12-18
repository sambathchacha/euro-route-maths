# V7.7 · sept variantes pour Claude

[Provenance](LICENCES.md) · [Crédits à distribuer](CREDITS.txt) · [Mesures par fichier](manifest.json)

## Chargement

Depuis un module voisin de library, passer l’URL absolue du répertoire déployé, avec la barre finale. Le bundle ne copie pas les GLB automatiquement.

```js
import { regionalTree } from './library/v77/index.mjs'
const level = regionalTree('date_palm_b', 1, baseURL)
if (level) {
  const {scene} = await loader.loadAsync(level.url)
  // Un InstancedMesh par primitive, avec sa géométrie et son matériau.
}
```

Utiliser GLTFLoader de Three.js 0.180.0 avec WebP et KHR_mesh_quantization. Unités métriques, Y vertical, pied à zéro et transformations appliquées. Mutualiser par URL et libérer les ressources au dernier utilisateur. Si la clé ou le niveau manque, regionalTree retourne null. Conserver le végétal V7 local aussi en cas d’erreur réseau ou de décodage. Le pin a deux primitives en LOD0 et LOD1. Les autres fichiers en ont une. Le feuillage du pin et des palmiers utilise MASK double face. Les cyprès et oliviers ont une surface opaque comme les sources. Leur aspect anguleux demeure visible de près. LOD2 utilise deux plans croisés de 4 triangles au total, avec vues orthogonales et éclairage précalculé, à réserver à la distance.

## Poids mesurés

| Variante | Hauteur m | Triangles L0 / L1 / L2 | Octets L0 | Octets L1 | Octets L2 |
|---|---:|---|---:|---:|---:|
| umbrella_pine | 10 | 7000 / 1700 / 4 | 486764 | 246452 | 44204 |
| slender_cypress | 12 | 6998 / 1698 / 4 | 511112 | 142384 | 17628 |
| provence_cypress | 10 | 7000 / 1700 / 4 | 429704 | 120944 | 17264 |
| olive_ancient | 6 | 6992 / 1694 / 4 | 519068 | 133548 | 28292 |
| olive_twisted | 5.5 | 6997 / 1700 / 4 | 584428 | 147464 | 32532 |
| date_palm_a | 6 | 6999 / 1698 / 4 | 383244 | 125848 | 45972 |
| date_palm_b | 5 | 7000 / 1700 / 4 | 378288 | 124276 | 45564 |

| Ensemble | Réseau octets | Géométrie octets | Textures estimées Mio |
|---|---:|---:|---:|
| LOD0 | 3292608 | 2000004 | 32.83 |
| LOD1 | 1040916 | 576268 | 8.83 |
| LOD2 | 231456 | 1288 | 4.67 |

Total des 21 GLB : 4564980 octets. Économie de 95.06 % par rapport aux six sources.

Les textures sont estimées en RGBA8 avec mipmaps (× 4/3), hors surcoût du pilote. Le poids réseau est celui des GLB sans en-têtes HTTP. Les niveaux embarquent leurs textures indépendamment. Sur mobile, charger uniquement les espèces utiles, privilégier LOD2 au loin et LOD1 à proximité, et substituer les ressources aux arbres existants. Ne pas précharger les 21 fichiers. La marge de textures High de V7.6 n’était que de 1,38 Mio sur les points mesurés. Recontrôler le budget global à l’intégration.

## Reproduction hors dépôt

Blender 4.3.2, Python avec Pillow, NumPy et Playwright Chromium, Three.js 0.180.0 et Node 22.12+. Les six originaux sont dans un répertoire isolé. Les empreintes approuvées sont épinglées dans selection.json. prepare.py extrait les déclarations des GLB et crée une copie de travail. Le fichier metadata.json intermédiaire est adapté au format du contrôle local, pas une réponse API. Le script historique collect.py reste facultatif.

```sh
python prepare.py "$ORIGINAUX" "$TMP/masters"
blender -b -t 3 --disable-autoexec --python-exit-code 1 -P build.py -- "$TMP/masters" "$TMP/stage"
python preview.py "$TMP/stage" "$THREE" "$TMP/views"
python pack.py "$TMP/stage" "$TMP/views" "$TMP/packed"
python preview.py "$TMP/packed" "$THREE" "$TMP/verification"
node --test assets.test.mjs
python -m unittest test_collect
```

THREE est le chemin du paquet three. Utiliser un dossier stage neuf. Le test Node vérifie les fichiers livrés ici. LOD0 et LOD1 sont plafonnés à 1024 et 512 px, les deux vues LOD2 sont regroupées dans une texture de 512 × 256. Le rendu de contrôle du pin a conduit à dissocier la réduction du tronc et du feuillage avant fusion pour préserver la silhouette.

## Contrôles effectués

8 tests Node et 3 tests Python réussis. Vérification Blender smoke.py réussie. Les 21 GLB ont été décodés dans Chromium et soumis au rendu avec trois instances par primitive, sous trois angles. Les compteurs de triangles et d’appels concordent avec le manifeste. Contrôle visuel des silhouettes. Ces tests SwiftShader ne mesurent pas la cadence sur téléphone. Aucun changement de moteur ni d’export.
