# Bibliothèque graphique V7

Ressources optimisées, hors moteur et hors [export](../export-demo.py). Rien ici n’est chargé par le jeu tant que le chantier 3D ne l’intègre pas. Cible et budgets : [plan V7](../../docs/PLAN_GRAPHIQUE_V7.md). Sources et droits : [inventaire V7](../../docs/INVENTAIRE_V7.md), [ASSETS](../../docs/ASSETS.md).

## Contenu de `v7/`

- `manifest.json` — référence unique : pour chaque ressource, source (page, licence CC0, URL, SHA-256 et taille des maîtres), LOD, triangles, paliers de texture, fichiers par profil (`profiles.low|high|ultra` pour le jeu par défaut, `optionProfiles` pour les variantes), repli existant, et taille + SHA-256 de chaque fichier.
- `models/<id>/` — GLB par LOD, `KHR_mesh_quantization` et `EXT_texture_webp`, textures **externes** partagées entre LOD. Unités en mètres, Y vers le haut, pivot au pied. Les variantes (fougère a–d, sapin a–c, pin a–c) sont centrées sur l’origine.
- `tex/<id>/<taille>/` — textures d’objets : `diff`, `nor` (OpenGL +Y), `orm` (R occlusion, G rugosité, B métal). Les arbres préfixent la carte par le matériau (`bark_diff.webp`…).
- `surfaces/<id>/<taille>/` — surfaces tuilables (route, accotement, sol, roche, toiture), mêmes canaux.
- `impostors/` — cartes, plans croisés et atlas d’imposteurs (8 azimuts, 4×2, élévation 10°).
- `sky/<id>/` — `env_512.hdr` / `env_256.hdr` (Radiance RLE, à passer au PMREM), fonds `bg_*.webp` tonemappés, coefficients SH9 d’irradiance dans le manifeste.
- `reports/` — rapports bruts de construction (erreur de simplification, méthode, octets).

## Utilisation prévue par le moteur

- **Profils** : les GLB référencent le palier `high` (LOD0) ou `low` (LOD suivants). Pour un autre profil, remapper les URI vers les fichiers de `profiles.<profil>` (par exemple avec `LoadingManager.setURLModifier`). Ne pas charger deux paliers d’une même texture.
- **Arbres** : maillage au-dessus de 100 px projetés (tronc simplifié + 6 cartes verticales à 30°, albédo non éclairé et normales courbées cuits), plans croisés entre 25 et 100 px, imposteur groupé en dessous, hystérésis 15 %. Pas de maillage d’arbre en profil faible. Une variante par essence dans le jeu par défaut, les autres en option.
- **Départ** : le premier affichage se fait avec le palier faible du jeu par défaut (0,9 Mio), puis montée de palier progressive. Aucune option ne conditionne le départ.

## Régénérer

Les maîtres (≈ 1,6 Go) ne vont jamais dans Git. Les scripts prennent les chemins en argument.

```bash
cd travel-world/library/tools && npm install
```

```bash
python3 -I fetch-masters.py <controles.json> <maitres>
```

Extraire ensuite chaque ZIP ambientCG dans `<maitres>/acg/<id>/`, puis lancer dans l’ordre :

```bash
node build-models.mjs <maitres>/raw ../v7
```

```bash
node render-impostors.mjs ../v7 node_modules/three concrete_road_barrier:models/concrete_road_barrier/concrete_road_barrier_lod0.glb boulder_01:models/boulder_01/boulder_01_lod0.glb rock_face_01:models/rock_face_01/rock_face_01_lod0.glb fern_02:models/fern_02/fern_02_lod0.glb:fern_02_a fern_02:models/fern_02/fern_02_lod0.glb:fern_02_b fern_02:models/fern_02/fern_02_lod0.glb:fern_02_c fern_02:models/fern_02/fern_02_lod0.glb:fern_02_d
```

```bash
node build-surfaces.mjs <maitres> ../v7
```

```bash
node --max-old-space-size=14000 build-trees.mjs <maitres> ../v7 node_modules/three
```

```bash
python3 -I build-hdri.py <maitres>/raw ../v7
```

```bash
node build-manifest.mjs ../v7 <controles.json> && node check-budgets.mjs ../v7
```

`render-impostors.mjs` écrit son rapport en une fois : lui passer tous les objets dans le même appel. Le rendu utilise Chromium headless (SwiftShader) et three.js 0.180, la version du jeu. `check-budgets.mjs` sort en erreur si une empreinte, une taille de texture, un plafond de triangles, de lot, de premier affichage ou de mémoire GPU est dépassé.

## Limites connues

- Pas de Blender ici : pas de normales cuites du maître haute définition vers les LOD des rochers. Les normal maps d’origine sont réutilisées sur les UV conservées. `boulder_01` est simplifié en mode « sloppy », car ses coutures UV bloquent la simplification guidée : contrôler les raccords en jeu.
- Les cartes d’arbre sont éclairées par le jeu, mais de légers raccords d’éclairage restent visibles d’une carte à l’autre. Le sapin paraît plus dense que le maître (aiguilles sous le pixel). À valider dans le moteur, de près et en mouvement.
- `rock_face_01` est une paroi peu épaisse : imposteur et plans croisés seulement de face.
- La mémoire GPU est estimée en RGBA8 non compressé avec mipmaps. L’ultra tient (186 / 192 Mio) sans KTX2. KTX2 n’a pas été produit (pas d’encodeur ici).
- `kloofendal_38d_partly_cloudy` montre des habitations sous l’horizon : à masquer par le relief.
