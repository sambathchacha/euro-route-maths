# V7.4 · Collecte urbaine, 18 décembre 2026

Base V7.3.1 `92faec7`. Le [registre JSON](../tools/collecte-v74.json) recense 31 références. Les originaux restent hors Git. Aucun nouvel actif n’est validé pour publication.

## Bibliothèque modulaire (18 décembre, `feature/v7-urban-buildings`)

[Intégration et API](../travel-world/urban/INTEGRATION.md) · [licences](../travel-world/library/v74/LICENCES.md) · [démonstration](../travel-world/urban-demo/) et ses captures. Aucun branchement sur les trajets, la pédagogie ou la démo publiée.

- **Sauvegarde Drive** `EuroRoute-V7/V7.4_Urbain` : `Atlas` (7), `PBR` (15 ZIP), `Models` (4 GLB retenus), `Quarantine` (2 modèles écartés, seuls à y figurer), `Reports` (inventaire et preuves). Nombre, tailles et SHA-256 revérifiés après re-téléchargement de chaque fichier. Le GLB de 10,5 Mio est stocké zippé (limite du connecteur), empreinte interne inchangée.
- **Ressources** `library/v74` : 7 atlas recadrés en cellules (UV exacts, gouttières comblées, normales, ORM et émissif limité aux vitrages dérivés des mêmes images, garde-corps nettoyé), 15 surfaces PBR en trois paliers WebP, 4 modèles CC BY optimisés (LOD, textures WebP externes, quantification), rampe AO universelle séparée des soubassements. Réutilisation sans copie de RoofingTiles012C, Grass004 et asphalt_02 (V7). 240 fichiers, 9,2 Mio en tout, réutilisation V7 comprise ; seuls les paliers utiles sont chargés.
- **12 gabarits** H1 à I1, en géométrie modulaire en relief : corniches, bandeaux, mansardes et lucarnes, pignons à redents, balcons, garde-corps, soubassements, encadrements, entrées, auvents, quais, murs-rideaux. Variantes par graine (étages, travées, profondeur, teintes) et identités Stockholm et Oslo, ainsi que 4 variantes GLB.

| Scène (1280 × 720) | Profil | Triangles | Appels | Réseau | Textures GPU |
|---|---|---|---|---|---|
| 12 gabarits | Low / High / Ultra | 7 k / 11 k / 11 k | 78 / 108 / 112 | 0,17 / 0,68 / 1,58 Mio | 10 / 34 / 87 Mio |
| Rue historique (14 immeubles) | Low / High / Ultra | 23 k / 53 k / 69 k | 145 / 200 / 200 | 0,13 / 0,36 / 0,91 Mio | 4 / 15 / 42 Mio |
| Quartier résidentiel (16 maisons en instances, 2 GLB) | Low / High / Ultra | 12 k / 31 k / 36 k | 58 / 78 / 78 | 0,59 / 0,96 / 1,70 Mio | 7 / 22 / 59 Mio |
| Quartier contemporain | Low / High / Ultra | 7 k / 29 k / 40 k | 40 / 59 / 59 | 0,09 / 0,37 / 0,93 Mio | 6 / 22 / 57 Mio |
| Commerce et industrie | Low / High / Ultra | 3 k / 5 k / 6 k | 27 / 40 / 41 | 0,08 / 0,27 / 0,78 Mio | 4 / 15 / 43 Mio |

Mesures SwiftShader (logiciel), sans le ciel : atmosphère V7 en plus, de 0,5 / 11,5 / 27,5 Mio (ombres et HDR). Jeu nordique par défaut : 0,18 / 0,71 / 1,65 Mio, sous le lot « bâtiments » (0,53 / 1,2 / 2,4 Mio). Bibliothèque complète, toutes identités : textures résidentes estimées à 13 / 43 / 100 Mio, sous 60 % des plafonds V7 (48 / 96 / 192). Budgets V7 inchangés.

**Compatibilité avec le moteur de Codex** (`feature/v7-urban-engine`, `37f78ac`, non fusionné) : `urban/provider.mjs` suit son contrat de fournisseur de bâtiments (lots ajustés à l’emprise, secteurs fusionnés par matériau). Rejoué dans sa scène : 58 / 83 / 88 appels et 29 k / 127 k / 131 k triangles au maximum, sous ses plafonds 120 / 190 / 280 et 180 k / 420 k / 850 k, avec libération à zéro. Détails dans [l’intégration](../travel-world/urban/INTEGRATION.md#compatibilité-avec-le-moteur-urbain-de-codex-featurev7-urban-engine-37f78ac).

**Limites.**

- La rue historique compte environ 200 appels de rendu en High : fusion par secteur et par identité à prévoir à l’assemblage.
- Les variantes GLB pèsent 0,6 à 1,2 Mio et restent optionnelles.
- Les normales des atlas sont dérivées de la luminance.
- Le mur du modèle préfabriqué repeint reste assez sombre.
- Les crédits CC BY doivent apparaître dans le jeu si une variante GLB est utilisée.
- Les droits Gemini restent à confirmer.
- Pas de mesure sur GPU réel : le temps d’image n’est pas représentatif sous SwiftShader.

## Collecte du 18 décembre (session cloud)

Originaux hors dépôt dans `/home/user/EuroRoute-V7/V7.4_Urbain` (conteneur de session, éphémère) : `PBR`, `Models`, `Atlas`, `Meta` (fiches et métadonnées datées), `Reports/inventory-2026-12-18.json`. 73 fichiers, ≈ 121 Mio. Aucune ressource intégrée au moteur. Le [registre](../tools/collecte-v74.json) porte statut, auteur, licence, octets et SHA-256.

- **ambientCG, 12/12 récupérées** — ZIP 1K-JPG officiels, taille annoncée exacte, CRC valides. Fiche individuelle conservée : « Creative Commons CC0 ». Color, NormalGL, Roughness extraites (+ Metalness pour l'acier et Metal032). Concrete034, CorrugatedSteel009 et PavingStones150 en 1024 × 512.
- **Poly Haven, 3/3 récupérées** — cartes 1K séparées (diff, nor_gl, rough, arm ; metal pour corrugated_iron), MD5 fournisseur vérifiés. CC0 selon la politique du site (l'API ne porte pas de champ licence). Auteurs : Rob Tuytel ; Dimitrios Savva et Jenelle van Heerden ; Amal Kumar.
- **asphalt_02** — réutilisé depuis la bibliothèque V7 (WebP 1024 diff, nor, orm). `RoofingTiles012C` existe aussi dans V7, proche de RoofingTiles014A.
- **Sketchfab, 8 vérifiés** — tous publics, téléchargeables, CC BY 4.0 (API officielle, jeton du compte propriétaire). 4 GLB récupérés : building-facade-pbr (2 694 triangles, 3 textures 1024), apartment-building-game-asset (4 252), soviet-style-apartment-building (13 284, texture 512), warehouse (869). Crédit obligatoire : titre, auteur, lien, licence, modifications.
  - **Quarantaine** (téléchargés, ne pas utiliser) : supermarket-building (enseigne « OKO МАРКЕТ » et affiches publicitaires photographiées) et low-poly-pbr-city-house (59 578 triangles, collage de photos d'intérieurs de magasins). Droits des textures de tiers non établis.
  - **Exclus sans téléchargement** : european-building-facades (modélisé sur des plans image `BuildingsHouseOld0202_L`, nommage type Textures.com dont la licence interdit la redistribution) ; oslo-opera-house (droits architecturaux non établis, arbitrage du propriétaire).
- **Gemini, 7/7** — les trois atlas de fenêtres, puis les quatre atlas déposés ensuite par Gemini dans `V7.4_Urbain/Atlas` (`atlas_balcony_railing.png` 1024² RGBA à alpha réel, `atlas_retail_front_albedo.jpg` et `atlas_industrial_docks_albedo.jpg` 1408 × 704, `decal_ground_ao.jpg` 1024² : quatre soubassements, pas un masque AO). Tailles et SHA-256 au [registre](../tools/collecte-v74.json). Droits Gemini toujours à confirmer par le propriétaire.
- **Doublons** — aucun doublon exact. Familles proches à arbitrer : tôle ondulée (CorrugatedSteel009, corrugated_iron), toiture (RoofingTiles014A, RoofingTiles012C V7). CorrugatedSteel005 est une plaque d'acier plane, pas une tôle ondulée. Facade011 est une façade de nuit (fenêtres éclairées sur fond noir, carte Emission non extraite).
- **Accès** — `api.polyhaven.com` et `api.sketchfab.com` ajoutés à l'environnement avec l'accord du propriétaire ; jeton Sketchfab enregistré comme secret réseau (jamais dans Git).

## Disponibilité et droits

- **8 Sketchfab** — les huit requêtes individuelles ont reçu un refus du proxy (403). Existence, téléchargement, auteur, licence, formats, octets, triangles et textures inconnus. Tous exclus du téléchargement par précaution. Aucune incompatibilité démontrée. Le script interroge uniquement les métadonnées publiques, conserve la licence, le crédit et les archives déclarées. Si seul `faceCount` est disponible, contrôler les triangles à l’import. Les valeurs nulles restent à relever sur la fiche. Une réponse 403 ne prouve pas une suppression.
- **12 ambientCG et 3 Poly Haven** — même blocage. Usages proposés dans le registre d’après les noms, à confirmer visuellement. Les politiques [ambientCG](https://docs.ambientcg.com/license/) et [Poly Haven](https://polyhaven.com/license) prévoient CC0 pour les ressources, sous réserve de confirmer chaque fiche. CC0 permet adaptation et redistribution, y compris sur Pages, sans crédit obligatoire. Garder source et auteur par traçabilité.
- **Asphalt_02** — Poly Haven, CC0 1.0 selon le [manifeste](../travel-world/library/v7/manifest.json). Réutiliser les WebP 1024 diff, nor et orm. Aucun autre ID demandé trouvé dans ce manifeste.
- **Gemini** — trois originaux JPEG RVB 1024 × 1024 décodés intégralement, sans alpha, SHA-256 distincts. Fenêtres historiques 633 180 octets, résidentielles 513 538, vitrines 481 894. Les fichiers `atlas_balcony_railing`, `atlas_retail_front`, `atlas_industrial_docks` et `decal_ground_ao` manquent dans le dossier. Alpha du garde-corps inconnu. Relever les UV sur pixels. Le dernier fichier attendu représente quatre soubassements salis, pas un masque AO universel. Conserver les originaux et faire confirmer les droits par leur propriétaire.

Pour chaque modèle, ouvrir le lien du registre et conserver une preuve datée. N’accepter que CC0 ou CC BY avec auteur identifié et téléchargement officiel disponible. CC BY autorise modification et redistribution publique avec titre, auteur, lien source, lien de licence et mention des changements. Vérifier aussi les textures, logos, œuvres et droits architecturaux, en particulier l’Opéra d’Oslo. Vérifier les conditions de la plateforme avant toute redistribution des fichiers. Si les droits restent incertains, ne rien récupérer. Télécharger manuellement les seuls modèles validés dans `Models` et consigner la preuve dans `Reports`.

## Windows · PowerShell 7.4 ou ultérieur

Depuis la racine de la branche, télécharger les originaux du dossier Drive privé dans un dossier local ou utiliser son dossier synchronisé. Adapter le premier chemin. Sans `-AtlasSource`, placer les fichiers dans `Atlas`. Le collecteur ne demande aucun jeton.

```powershell
$atlas = 'D:\Gemini'
.\tools\collecte-v74.ps1 -AtlasSource $atlas
.\tools\collecte-v74.ps1 -AtlasSource $atlas -Download -MaxMiB 512
```

Le premier passage écrit un rapport sans transférer de ressources. Examiner les fiches et limiter si nécessaire avec `-Id Concrete034,Bricks051`. Relancer la même commande après interruption. `-Offline` inspecte uniquement les atlas locaux et le catalogue. Destination par défaut `D:\EuroRoute-V7\V7.4_Urbain` modifiable par `-Destination`. Rester hors du dépôt.

Le script reprend les contrôles V7.0. Plafond sur les tailles annoncées des fichiers réseau à récupérer par exécution, archives partielles comptées en entier, hors métadonnées et copies locales. Les ZIP 1K JPG restent comme sources. Seules Color, NormalGL, Roughness et Metalness utile sont extraites. Poly Haven fournit les cartes séparées. Sans empreinte fournisseur, le SHA-256 local détecte les changements ultérieurs uniquement. Ne pas supprimer les reçus. En cas de conflit, mettre le fichier litigieux à part avant reprise.

Dans `Reports/inventory-*.json`, consulter `assets`, `files`, `duplicates` et `manual` (y compris les droits Gemini). `verified` porte sur le fichier, jamais sur sa licence. `check` indique une erreur isolée, `limit` un lot différé. Pour un format non décodable sous Windows, contrôler manuellement l’original sans le convertir.

Essais sous PowerShell 7.4 Linux avec les trois vrais JPEG, simulation réseau et témoins locaux pour ZIP partiel, sélection, plafond et reprise. Les téléchargements fournisseurs et le contrôle Windows de transparence restent à tester.
