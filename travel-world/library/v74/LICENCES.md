# V7.4 · Registre des licences de la bibliothèque urbaine

Fichiers livrés dans `travel-world/library/v74/` (WebP et GLB optimisés). Les originaux restent hors Git, dans le Drive `EuroRoute-V7/V7.4_Urbain/` (Atlas, PBR, Models, Reports), avec leurs SHA-256 dans [`manifest.json`](manifest.json) et le [registre de collecte](../../../tools/collecte-v74.json). Le dossier `Quarantine` du Drive n'est référencé nulle part.

## Modèles Sketchfab · CC BY 4.0 (crédit obligatoire)

Titre, auteur et lien lus dans les métadonnées `asset.extras` de chaque GLB d'origine ; chaque GLB livré les reprend dans `asset.copyright`. Licence : [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/). Les modèles ont été modifiés comme indiqué.

| Fichiers | Œuvre | Auteur | Modifications |
|---|---|---|---|
| `models/facade_brick_bay/` | [Building facade PBR](https://sketchfab.com/3d-models/building-facade-pbr-3eec0c2480d045389359443818ae6430) | Bessarabian Femboy ([vjuhandkx](https://sketchfab.com/vjuhandkx)) | deux travées extraites (LOD0 et LOD1 de l'auteur), pièce de corniche flottante retirée, recentrage, textures WebP |
| `models/townhouse_quoins/` | [Apartment Building [Game Asset]](https://sketchfab.com/3d-models/apartment-building-game-asset-187f41f6c7404a488857faf79c7f73c0) | Jen S Abbott ([jsabbott](https://sketchfab.com/jsabbott)) | échelle 0,65, verre réaffecté au matériau urbain partagé, textures WebP |
| `models/panel_block/` | [Soviet-Style Apartment Building 3D Model](https://sketchfab.com/3d-models/soviet-style-apartment-building-3d-model-441cccb27b964c689a27e8df4d22eaf8) | daonware ([daonware](https://sketchfab.com/daonware)) | mur réaffecté au matériau urbain repeint (UV en mètres), LOD1 simplifié, textures WebP |
| `models/sawtooth_sheds/` | [Warehouse](https://sketchfab.com/3d-models/warehouse-02097a13aec040068629eacc75dffc5e) | VertexForge ([prankscare99](https://sketchfab.com/prankscare99)) | échelle 0,181, simplification, textures WebP |

Toute page qui affiche une variante GLB (`R1-prefab`, `R3-villa`, `I1-sheds`, `H3-brick`) doit rendre ce crédit accessible (écran des crédits du jeu ou page liée).

**Non utilisés, jamais référencés :** `supermarket-building` et `low-poly-pbr-city-house` (quarantaine : enseignes et photographies de tiers), `european-building-facades` et `oslo-opera-house` (exclus). Le test `urban/urban.test.mjs` vérifie leur absence.

## Textures PBR · CC0 1.0 (aucun crédit requis, conservé pour la traçabilité)

| Surfaces | Source | Auteur |
|---|---|---|
| Plaster001, Bricks051, Concrete034, CorrugatedSteel005, CorrugatedSteel009, Metal032, WoodSiding001, RoofingTiles014A, PavingStones150, Facade021C, Facade022C, Facade011 | [ambientCG](https://ambientcg.com/) (`https://ambientcg.com/view?id=<id>`) | ambientCG |
| roof_slates_02 | [Poly Haven](https://polyhaven.com/a/roof_slates_02) | Rob Tuytel |
| corrugated_iron | [Poly Haven](https://polyhaven.com/a/corrugated_iron) | Dimitrios Savva (photographie), Jenelle van Heerden (traitement) |
| wood_inlaid_concrete_wall | [Poly Haven](https://polyhaven.com/a/wood_inlaid_concrete_wall) | Amal Kumar |

V7.4.1 : Concrete034 et PavingStones150 servent aussi aux trottoirs et aux parvis d’arrivée. Les voitures stationnées réutilisent les modèles du trafic (Low Poly Cars Pack, matisosanimation, CC BY), crédités dans `public/models/CREDITS.txt`. Drapeaux dessinés dans le jeu. Aucune nouvelle ressource externe.

Réutilisés sans copie depuis la bibliothèque V7 (licences dans `../v7/manifest.json`) : RoofingTiles012C, Grass004 (ambientCG, CC0), asphalt_02 (Poly Haven, CC0).

Transformations : réduction 1024 / 512 / 256, WebP, ORM recomposé (R occlusion, G rugosité, B métal).

## Atlas Gemini · ressources du projet

Sept images générées avec Gemini pour Euro-Route Maths et déposées par le propriétaire dans le Drive (`Atlas`) : fenêtres historiques, résidentielles et commerciales, vitrines, quais industriels, garde-corps (PNG avec alpha), soubassements (`decal_ground_ao.jpg`). Empreintes des originaux dans `manifest.json` (`atlases.*.master`).

Transformations : cellules mesurées sur grille (`library/tools/urban-cells.json`), gouttières comblées par diffusion (aucun fond gris autour des fenêtres), normales et ORM dérivés des mêmes images, masques émissifs limités aux vitrages, garde-corps nettoyé (12 762 pixels parasites retirés). La rampe `masks/ao_ground.webp` est dérivée des quatre soubassements mais reste distincte de leurs textures.

**Confirmation du propriétaire (18 décembre 2026, avant la publication de la démo V7.4)** :

> Je confirme avoir commandé la génération des sept atlas avec Gemini pour Euro-Route Maths.
>
> J'autorise leur utilisation, leur modification et leur diffusion dans la démo, sous réserve des conditions d'utilisation de Gemini et des éventuels droits de tiers.

Portée : les sept atlas ci-dessus et leurs dérivés (normales, ORM, masques, rampe `ao_ground`), dans la démo. Toute autre diffusion reste à confirmer.

## Atlas de façades régionales V7.7 · ressources du projet

Quatre images générées avec Gemini pour Euro-Route Maths et déposées par le propriétaire dans le Drive (dossier des atlas architecturaux, 18 décembre 2026) : brique britannique, colombages, chalet alpin, fenêtres méditerranéennes (JPEG 1024², grilles 2 × 2). Transformations : gouttières retirées, recadrage de 4 px, quatre tuiles de 256² par atlas 512², WebP q80 → `assets/architecture/atlas_*.webp`.

**Confirmation du propriétaire (19 décembre 2026, avant la publication de la démo V7.7)** :

> Je confirme avoir commandé la génération des quatre atlas régionaux avec Gemini pour Euro-Route Maths. J'autorise leur utilisation, leur modification et leur diffusion dans la démo et le jeu officiel, sous réserve des conditions d'utilisation de Gemini et des droits éventuels de tiers.

Portée : les quatre atlas ci-dessus et leurs dérivés WebP, dans la démo et le jeu officiel.
