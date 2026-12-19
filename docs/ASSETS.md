# Ressources graphiques au gel

Inventaire du jeu intégré à `4bbc0dc`. Les fichiers du jeu sont servis localement, avec une recherche distante facultative pour certaines cartes postales. Aucun accès Google Drive requis.

| Répertoire | Contenu et usage | Provenance et précautions |
|---|---|---|
| [Accueil](../assets/accueil/) | home_background.webp, home_aventure.webp, home_libre.webp et home_creatif.webp. Panorama et cartes, y compris sans WebGL. | Créations Gemini fournies pour V5. Barlow Condensed ExtraBold Italic avec [OFL](../assets/accueil/OFL.txt). |
| [Cartes](../assets/maps/) | alsace.webp, france.webp, europe.webp. Les villes, routes, noms et véhicules sont superposés en SVG. | Fonds stylisés issus de Natural Earth, frontières 1:10m et relief SR_50M, domaine public. Conserver le calage avec mapPoint. La chaîne de fabrication des fonds n’est pas intégralement versionnée. |
| [Scènes](../assets/scenes/) et [éléments](../assets/elements/) | Station, péage, parking et six WebP pour la borne, les pièces 1 et 2 et les billets 5, 10 et 20. | Lot V5 des mini-jeux. Garder les chemins relatifs et la transparence des éléments. |
| [Véhicules](../assets/vehicules/) et [cockpits](../assets/cockpits/) | 16 illustrations extérieures et 16 intérieurs. | Ressources historiques. Conserver la correspondance avec les identifiants du garage. |
| [Souvenirs](../assets/postcards/) | 23 WebP locaux. sxb-centre réutilise Strasbourg. Autres villes via Wikipédia francophone et Wikimedia ou panorama de repli. | Wikimedia Commons. [Registre par image](../js/postcards.js) avec auteurs, liens et licences CC BY ou CC BY-SA. Conserver attribution et conditions des adaptations. |

## Rendu 3D

[Crédits complets et URL des modèles](../travel-world/public/models/CREDITS.txt) — Sketchfab via Objaverse, CC BY 4.0, environ 2,54 Mio au total. Les adaptations sont indiquées dans le fichier de crédits.

- citadine.glb — Renault Clio de Sxi.Sai.
- course.glb — Ferrari 458 d’Antonis_zks.
- poidslourd.glb — Scania de PAndras.

Chargement à la demande par GLTFLoader. Conserver les véhicules procéduraux de repli, les autres silhouettes dont l’autocar de coach.js, la marche et le vélo. Joindre la [licence MIT Three.js](../travel-world/public/THREE-LICENSE.txt) et les crédits à l’export.

Les preuves de droits des lots Gemini et des illustrations historiques ne sont pas toutes archivées dans le dépôt. Compléter la provenance avant redistribution supplémentaire. Pour chaque nouvel actif, consigner auteur, source, licence et transformations, vérifier le poids et son inclusion dans [l’export](../travel-world/export-demo.py). Ne jamais y joindre une sauvegarde, une capture de profil ou un dossier de travail.

## Inventaire Google Drive — 17 décembre 2026

Source : [Euro-Route Maths - Assets V5](https://drive.google.com/drive/folders/1D0ve8FLLfT3ULUzlooOJY9-9_vFkLb9_). Relevé en lecture seule des métadonnées des sept dossiers, comparé à la documentation du gel a55a7ff (jeu intégré 4bbc0dc). 75 fichiers, dont 7 noms répétés (68 noms distincts), deux dossiers vides. Aucun téléchargement, déplacement ou effacement. Le statut ci-dessous est documentaire, pas une vérification exhaustive des références dans le code ni de la version publiée.

| Dossier Drive | Fichiers | Statut |
|---|---:|---|
| [01_Environnements](https://drive.google.com/drive/folders/1vSv9fjgnRD2M0tviiaWVmz5-f-Vj8nMC) | 6 | Station, péage, parking intégrés ; aire de repos, tunnel et routes montagne/côte : intégration des images non confirmée. |
| [02_Elements_Interactifs](https://drive.google.com/drive/folders/1i9AAQtxH0OFzU-Z-4A5KwqHm0w1pPMyU) | 6 | Borne et monnaie extraites en six WebP ; pompe (2 variantes), réservoir et barrière : intégration des images non confirmée. |
| [03_Textures_3D](https://drive.google.com/drive/folders/1QXSvG4XdUvJeBsSnR4e4Ieh0yk_TB7A0) | 39 | 33 noms distincts ; intégration non documentée. Ne pas régénérer le lot sans besoin validé. |
| [04_Vegetation_Decors_3D](https://drive.google.com/drive/folders/1wNtBG6R87bOkXdwpwe9eSd0KmrfPSTcS) | 0 | Vide ; ne signifie pas que le jeu est dépourvu de végétation. |
| [05_Panoramas_Europeens](https://drive.google.com/drive/folders/1KKOVikp-JxSl1JvY1bv0CVbvd91mz4yp) | 0 | Vide ; ne signifie pas que le jeu est dépourvu de panoramas de repli. |
| [06_Accueil](https://drive.google.com/drive/folders/1Gx2Int1FcCq4JftT7AW5T-FSjoRkBZEh) | 4 | Les quatre JPG ont leurs équivalents WebP intégrés, voir tableau initial. |
| [07_Cartes_Postales](https://drive.google.com/drive/folders/1mRKPMY_TIegBDmHCR4Rs0bpqoiPO8STE) | 20 | Intégration Gemini non confirmée ; distinguer des 23 WebP Wikimedia documentés ci-dessus. |

Cartes postales Gemini présentes (préfixe `carte_postale_`, extension `.jpg`) : strasbourg, metz, reims, paris, lyon, marseille, londres, rome, oslo, stockholm, lille, rennes, nantes, bordeaux, toulouse, montpellier, nice, dijon, clermont-ferrand, nancy. Collection incomplète ; établir les besoins à partir du catalogue des destinations avant toute génération supplémentaire.

### Variantes et ressources manquantes

- Deux exemplaires de chacun des noms suivants : `elem_01_pompe_carburant.png`, `tex_01_asphalte.jpg`, `tex_02_herbe.jpg`, `tex_03_terre.jpg`, `tex_04_champs_agricoles.jpg`, `tex_05_facades_batiments.jpg`, `tex_06_paves_trottoirs.jpg`. Les tailles diffèrent dans chaque paire : ne pas considérer ces fichiers comme des copies binaires identiques.
- Variantes thématiques sous des noms différents : asphalte urbain/autoroutier, herbe sèche, gravier, chemin forestier, blé, vignoble, roche montagneuse, façades alsaciennes. Comparaison visuelle et sélection nécessaires avant tout nettoyage.
- `elem_05_places_parking_numerotees.png` absent du dossier ; sprites de végétation et panoramas absents de leurs dossiers respectifs. Ces absences ne constituent pas des bugs du jeu ni une autorisation de production.

### Végétation V6 intégrée (trajet Stockholm–Oslo)

Source Drive `04_Vegetation_Decors_3D` (pack pilote V6, voir `13_Guide_Integration/README_V6.txt`) → `assets/vegetation/` : `veg_sapin_01`, `veg_bouleau_01` (1024² → recadrés au contenu, 512 px de haut) et `veg_fleurs_sauvages_01` (512² → 256 px de large), WebP RGBA, 59, 85 et 19 Ko. Pixels transparents recolorés par diffusion des couleurs voisines (pas de liseré clair avec les mipmaps). Les autres sprites du pack (cyprès, lavande, vignes, chêne, olivier, panorama) ne sont pas intégrés. Ajoutés à la liste de `travel-world/export-demo.py`.

### Terrains V6.2 (trajet Stockholm–Oslo)

Textures Drive (dossier des textures du pack V6 : `tex_02_herbe`, `tex_gravier`, `tex_beton_tunnel`, `tex_roche_montagne`) → `assets/terrain/`, 512², WebP : `herbe` (saturation ×0,85), `gravier`, `beton`, `roche` ; dérivés à alpha bruité pour les transitions `lisiere` (herbe) et `bord` (gravier) ; `touffes` (512×128, brins dessinés en touffe bombée depuis V6.2.1). 431 Ko au total, listés dans `travel-world/export-demo.py`.

### Architecture V6.3 (trajet Stockholm–Oslo)

Textures Gemini du dossier Drive `V6.3_Architecture_Scandinave` (2048², JPEG, raccords vérifiés) → `assets/architecture/`, WebP qualité 82 :
- `falun`, `blanc`, `ocre`, `naturel`, `toit_noir`, `toit_rouge`, `pierre` en 512² ; `enduit` en 256² ;
- `blanc` recadré sur 15 lames exactes, car son raccord vertical était décalé ;
- `naturel` garde un léger raccord vertical.

202 Ko au total, listés dans `travel-world/export-demo.py`.

### Eau et berges V6.4 (trajet Stockholm–Oslo)

Textures du dossier Drive `V6.4_Eau_Berges_Scandinaves` (2048², JPEG) → `assets/water/`, WebP 512² : `eau_lac` (q80), `sable_humide` (q80), `berge_gravier` et `berge_roche` (q68). Roseaux : image fournie par le propriétaire dans la conversation (cinquième ressource absente du dossier), détourée, 287×320 RGBA, couleur prolongée sous la transparence → `roseaux`. 250 Ko au total, listés dans `travel-world/export-demo.py`.

### Trafic V6.5.1 (trajet Stockholm–Oslo)

`low_poly_cars_pack.glb` (Drive, 21,7 Mo ; matisosanimation, licence CC BY confirmée par le propriétaire sur la fiche Fab https://www.fab.com/listings/4086178a-444f-4b74-8f34-28cb22386d58 ; `CREDITS.txt` cite ce lien depuis la correction qui suit `7c80cad`, à inclure dans la prochaine publication ; vérifié le 17 décembre sur la fiche et son API : « Low Poly cars pack », vendeur matisosanimation, gratuit, licence `CC-BY` (slug `cc-by`) sans numéro de version affiché ; version exacte à lire sur la page de licence Fab, non trouvée) → `travel-world/public/models/trafic/` : `citadine`, `monospace`, `berline`, `camionnette`, `fourgon`, `pickup` (446 Ko, 16 381 triangles). Produits par `travel-world/extract-traffic.py` ; crédits dans `travel-world/public/models/CREDITS.txt`, listés dans `travel-world/export-demo.py`. Le pack source n’est pas versionné.

### Règles de reprise

GitHub reste la référence pour les ressources effectivement intégrées ; Drive conserve les sources graphiques. Pour une mission validée, sélectionner les variantes utiles, vérifier provenance/licence, qualité et transparence, optimiser les images, documenter leur correspondance source → actif local et vérifier l'export. Ne supprimer aucune variante sans autorisation. Ne pas lancer de génération en masse ni d'audit redondant.

## Bibliothèque V7 (préparation, hors jeu)

Dérivés optimisés de ressources CC0 Poly Haven et ambientCG dans `travel-world/library/v7/`. Le [manifeste](../travel-world/library/v7/manifest.json) donne, pour chaque ressource, la page source, la licence, les maîtres (URL, taille, SHA-256) et les transformations. Ces dérivés ne sont pas dans la liste d’export. Les maîtres restent hors Git. Voir le [README](../travel-world/library/README.md).


### V7.7 · arbres régionaux et atlas de façades

- `travel-world/library/v77/` : 21 GLB (7 essences × 3 LOD). Umbrella Pine (rhcreations) et Date palm (borsh_and) en CC BY 4.0 ; cyprès et oliviers (Noobozkurt) en CC0. Crédits dans `public/models/CREDITS.txt` et `library/v77/CREDITS.txt`. Oliviers non chargés en jeu (modèles défectueux), fichiers conservés.
- `assets/architecture/atlas_{british_brick,fachwerk,alpine_chalet,mediterranean_windows}.webp` : dossier Drive des atlas architecturaux (4 JPEG 1024², créés le 18 décembre 2026). Gouttières retirées, quatre tuiles de 256² par atlas 512², WebP q80, 175 Ko au total, listés dans l'export. Générées avec Gemini ; diffusion (démo et jeu officiel) confirmée par écrit par le propriétaire le 19 décembre 2026, archivée dans `travel-world/library/v74/LICENCES.md`.
