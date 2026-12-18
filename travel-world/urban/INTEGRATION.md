# V7.4 · Bibliothèque urbaine modulaire · intégration (Codex)

Rien n’est branché sur les trajets. Ce dossier fournit des bâtiments prêts à poser. L’assemblage urbain, les transitions entre autoroute, banlieue et centre, ainsi que la mise en lots par secteur, restent à faire côté Codex. Aucune dépendance à Drive pendant le jeu.

## Fichiers

| Chemin | Rôle |
|---|---|
| `urban/geometry.mjs` | Construit la géométrie d’une forme (`buildShape(shape, lod)`) en 15 groupes de matériaux : `WALL`, `WALL2`, `TRIM`, `ROOF`, `ROOF_FLAT`, `METAL`, `GLASS`, `WIN`, `ENTRY`, `SHOP`, `DOCK`, `CURTAIN`, `RAIL`, `PLINTH`, `FAR`. |
| `urban/catalog.mjs` | 12 gabarits déclaratifs (`TEMPLATES`), 4 variantes GLB (`MODEL_VARIANTS`) et identités régionales (`STYLES` : `base`, `stockholm`, `oslo`). |
| `urban/library.mjs` | `createUrbanLibrary()` : matériaux partagés, paliers de textures, LOD, instances, libération. |
| `library/v74/` | Ressources optimisées et `manifest.json` (empreintes, paliers, crédits, jeu par défaut). Crédits dans [`LICENCES.md`](../library/v74/LICENCES.md). |
| `library/tools/build-urban-*.{py,mjs}` | Chaîne reproductible depuis les originaux : atlas, surfaces, modèles, manifeste. |
| `library/tools/check-urban-budgets.mjs` | Contrôle hors navigateur du réseau, des textures résidentes et des plafonds de triangles. |
| `urban-demo/` | Démonstration autonome (`sh build.sh`, puis `urban-demo/index.html` servi depuis `travel-world/`). Captures dans `captures/`. |

## Utilisation

```js
import { createUrbanLibrary } from "./urban/library.mjs";
const city = await createUrbanLibrary({ renderer, profile: v7Profile(), baseURL: "library/v74/" });
const b = city.building({ template: "H1", style: "stockholm", seed: 12, params: { floors: 6, row: true } });
b.object.position.set(x, y, z); b.object.rotation.y = cap; scene.add(b.object);   // THREE.LOD, façade principale vers +Z local
b.setIdentity("oslo");                       // matériaux seulement : géométrie et mémoire GPU inchangées
const rue = city.instanced({ template: "R3", style: "oslo", seed: 5 }, [{ x, z, ry }, …]);
scene.add(rue.object); /* à chaque image : */ rue.update(camera);
city.setNight(0…1); city.setWet(0…1); city.setNightFill(0,55);   // uniformes communs à tous les matériaux
b.dispose(); rue.dispose(); city.dispose();  // compteur de références, puis libération GPU complète
```

- **Configuration déclarative.** `{ template | variant, style, seed, params, identity, recolor }`. `params` borne étages, travées, profondeur et options. `seed` donne des variantes reproductibles de hauteur, de rythme et de teinte. `identity` remplace un groupe, par exemple `{ WALL: { surface: "Bricks051", tint: "#b5533c", paint: true } }` ou `{ WIN: { atlas: "windows_historic", cells: [...] } }`. Une identité est une table de correspondance groupe → matériau.
- **Nouvelle région.** Ajouter une entrée à `STYLES` (palette et identités par gabarit) sans toucher à la géométrie. Les surfaces V7 se référencent par `v7:<id>`. Prévoir le jeu par défaut de la région dans `manifest.defaultSet`. Seules Stockholm et Oslo existent aujourd’hui.
- **Variantes GLB.** `R1-prefab`, `R3-villa`, `I1-sheds`, `H3-brick`. Chargement asynchrone : attendre `b.ready`. Les matériaux nommés `urban:wall` et `urban:glass` sont remplacés par l’identité. LOD2 est un volume généré. `H3-brick` pose les travées en brique sur un volume H3 modulaire.
- **Façade et emprise.** Pivot au pied, centré sur l’emprise. Façade principale vers +Z local. Les emprises sont dans `TEMPLATES[k].shape(paramsFor(k, seed)).footprint`, ce qui sert à aligner des îlots continus (voir `historique()` dans `urban-demo/demo.mjs`). `params.row = true` rend les murs latéraux aveugles (mitoyenneté).

## Profils et performances

| Profil | Surfaces | Atlas | LOD (m, + rayon) | Ombres |
|---|---|---|---|---|
| Low | diff 256, orm 256 | diff 256, emi 256 | 0 / 45 / 140 | non |
| High | diff 512, nor 256, orm 256 | diff 512, nor, orm, emi 256 | 0 / 70 / 220 | oui |
| Ultra | diff 512, nor 512, orm 256 | diff 1024 (1408 pour les atlas larges), nor, orm, emi 512 | 0 / 110 / 320 | oui |

- **Chargement progressif.** Le palier 256 s’affiche d’abord, puis la texture du profil la remplace (nouvel objet échangé dans les matériaux, ancien libéré, aucune recompilation). Au plus deux transferts simultanés. Les fichiers absents du manifeste ne sont jamais demandés.
- **Mutualisation.** Un matériau par groupe et par identité, des textures partagées entre matériaux, une géométrie partagée par forme et par LOD. Un shader commun (`onBeforeCompile`) gère les cellules d’atlas, la teinte sur luminance, la pluie, la nuit et la rampe d’occlusion. Une vingtaine de programmes au plus.
- **LOD.** LOD1 sans reliefs fins (balcons simplifiés, sans encadrements ni corniches détaillées). LOD2 réduit aux volumes, avec la texture `FAR` pour les tours. Distances relevées selon le rayon et hystérésis de 10 %.
- **Nuit économique.** Aucun éclairage dynamique. L’émissif est masqué aux seuls vitrages (`emi`) et un tirage par fenêtre (`aLit`) en éteint une partie (`setNightFill`).
- **Bâtiments répétés.** `instanced()` crée un `InstancedMesh` par groupe et par LOD. La sélection se fait par instance.
- **Recommandé pour l’assemblage.** Fusionner les maisons d’un même secteur et d’une même identité (`BufferGeometryUtils.mergeGeometries` par groupe) pour réduire les appels de rendu. La rue historique de démonstration en compte environ 200 en High.

## Contrôles

`node --test travel-world/urban/urban.test.mjs` vérifie :

- les 12 gabarits, 3 LOD et 4 graines : géométrie finie, plafonds de triangles respectés ;
- l’orientation des faces ;
- l’existence des cellules et surfaces ;
- le recadrage des cellules ;
- l’absence des modèles en quarantaine ou exclus, et les crédits CC BY ;
- les empreintes du manifeste ;
- les budgets ;
- le partage et la libération des géométries.

La libération GPU dans le navigateur a été vérifiée avec la démonstration : `renderer.info.memory` revient à 0 géométrie et 0 texture après `dispose`, variantes GLB comprises. Après trois changements de profil, la mémoire revient au même niveau.

Pour reconstruire depuis les originaux (`EuroRoute-V7/V7.4_Urbain`), lancer depuis `library/tools` :

```bash
python3 -I build-urban-atlases.py <Atlas> ../v74
```

```bash
node build-urban-surfaces.mjs <PBR> ../v74
```

```bash
node build-urban-models.mjs <Models> ../v74
```

```bash
node build-urban-manifest.mjs ../v74
```

```bash
node check-urban-budgets.mjs
```
