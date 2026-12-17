# V7 · Inventaire des 22 références de Sam

Contrôle documentaire du 17 décembre 2026 sur la base du [plan graphique V7](PLAN_GRAPHIQUE_V7.md). Les liens des noms ouvrent les fiches officielles fournies. La lettre de chaque ligne renvoie à la preuve de licence et aux obligations applicables ci-dessous. Aucun fichier intégré ou publié.

**Bilan.** 21 références identifiées et sous CC0, dont 20 candidates à la collecte automatisée et un générateur à exporter manuellement. Une référence exclue faute de preuve, sans remplacement. Collecte distante bloquée pour les 21 références admissibles. Zéro maître récupéré, zéro octet d’asset transféré. Ces comptes distinguent la vérification d’une fiche de la validation d’un fichier. Les modèles lourds sont des sources de travail hors ligne uniquement, jamais des modèles prêts à charger dans le navigateur.

## Preuves et obligations par source

| Code | Licence et preuve officielle | Modification et redistribution web, y compris accès direct |
|---|---|---|
| P | [Poly Haven, Asset License](https://polyhaven.com/license) et fiche de l’asset. CC0. | Copie, modification et redistribution des assets autorisées, même commerciaux, y compris si le fichier est téléchargeable séparément. Attribution facultative pour l’asset. Site, textes, aperçus et identité graphique exclus. Pour le service API en direct, [conditions de l’API](https://polyhaven.com/our-api) et [dépôt officiel](https://github.com/Poly-Haven/Public-API) imposent de nommer Poly Haven et d’identifier le client par un User-Agent propre. Le collecteur le fait. Aucune dépendance du jeu à l’API. |
| A | [ambientCG, License Details](https://docs.ambientcg.com/license/), CC0 1.0. | Modification et distribution autorisées. Le fournisseur permet explicitement les fichiers bruts dans un jeu, donc aussi les fichiers de ce jeu servis par URL. Pas de crédit imposé. Auteur individuel non indiqué sur les quatre fiches. [Lennart Demes](https://docs.ambientcg.com/legal/) est identifié par les mentions légales, sans que cela établisse l’auteur de chaque matériau. |
| T | [ProcTexture / Texture Studio, Generated Outputs](https://proctexture.com/terms), CC0 1.0. | Les sorties du générateur sont modifiables et partageables sans attribution, y compris en fichiers bruts publics. Aucune autorisation déduite pour le générateur lui-même, sa documentation, le site ou la marque. |
| X | Fiche et [API officielle Sketchfab de l’UID fourni](https://api.sketchfab.com/v3/models/b5ee7928e3ff4f3aa1be9121387ff6b2) non vérifiables ici. | Aucune permission établie pour modifier, inclure dans un jeu, redistribuer ou exposer les fichiers. Ne rien récupérer ni mettre en ligne. |

Pour P, A et T, voir aussi le [résumé officiel CC0](https://creativecommons.org/publicdomain/zero/1.0/) et le [texte juridique](https://creativecommons.org/publicdomain/zero/1.0/legalcode). La possibilité de servir une copie par URL découle du droit de redistribuer, sans obligation d’encapsulation. Elle n’autorise pas à utiliser le serveur du fournisseur comme hébergement du jeu. Les droits de marque, de tiers et l’absence de garantie restent à considérer. Conserver la provenance, les crédits, la date, la variante et les empreintes pour la traçabilité.

## Conventions de lecture

- **Oui** signifie fiche ou métadonnées officielles identifiées. **Inconnus** signifie qu’aucun nombre exact d’octets de la variante retenue n’a pu être établi. Les MB ci-dessous sont les arrondis des fiches, sans conversion en octets. Les tailles par défaut des autres résolutions ne sont pas transposées en 2K.
- **PBR 2K** désigne une surface, sans géométrie de décor. Cible Poly Haven de trois cartes, couleur diffuse, normale OpenGL et rugosité, PNG ou JPG selon l’API. **HDRI 2K** désigne un panorama HDR, également proposé en EXR. **glTF 2K** désigne une scène 3D avec buffers et textures associés. 2K concerne les textures, pas la densité du maillage. Le nombre de triangles vient de la fiche, arrondi, et ne garantit ni un LOD précis ni des feuilles modélisées en volume.
- **Retenu** autorise la préparation hors ligne après vérification effective des fichiers. **Maître** impose en plus une réduction et une nouvelle qualification avant tout usage temps réel. Aucun budget V7 n’est réputé respecté par la seule licence.

### Commun · 13 références

| Référence officielle | Existence · auteur ou éditeur | Code | Format, nature et géométrie | Octets exacts | Décision motivée |
|---|---|---|---|---|---|
| [grass_ground](https://polyhaven.com/a/grass_ground) | Oui, Charlotte Baglioni, [métadonnées](https://api.polyhaven.com/info/grass_ground) | P | Texture de sol herbeux, maximum 16K, PBR 2K à résoudre | Inconnus | Retenu pour transitions herbe et terre. Fiche HTML non accessible ici, existence confirmée par l’API. |
| [Grass004](https://ambientcg.com/a/Grass004) | Oui, ambientCG | A | PBR, ZIP 2K-JPG ≈ 38 MB, PNG aussi proposé | Inconnus | Retenu pour herbe dense, distincte du sol usé. |
| [asphalt_02](https://polyhaven.com/a/asphalt_02) | Oui, Rob Tuytel | P | PBR 2K | Inconnus | Retenu pour chaussée. |
| [Asphalt001](https://ambientcg.com/view?id=Asphalt001) | Oui, ambientCG | A | PBR, ZIP 2K-JPG ≈ 16 MB | Inconnus | Retenu comme seconde surface de comparaison, sans imposer le chargement des deux. |
| [gravel_road](https://polyhaven.com/a/gravel_road) | Oui, Amal Kumar | P | PBR 2K | Inconnus | Retenu pour l’accotement gravillonné. |
| [Gravel018](https://ambientcg.com/view?id=Gravel018) | Oui, ambientCG | A | PBR, ZIP 2K-JPG ≈ 41 MB, PNG aussi proposé | Inconnus | Retenu pour gravier et raccords de sol. |
| [brown_mud_leaves_01](https://polyhaven.com/a/brown_mud_leaves_01) | Oui, Rob Tuytel | P | PBR 2K | Inconnus | Retenu pour sous-bois et lisières. |
| [rural_asphalt_road](https://polyhaven.com/a/rural_asphalt_road) | Oui, Alexander Scholten | P | HDRI 2K | Inconnus | Retenu pour éclairage rural. Ce panorama ne fournit pas un matériau d’asphalte. |
| [grasslands_sunset](https://polyhaven.com/a/grasslands_sunset) | Oui, Dimitrios Savva et Jarod Guest | P | HDRI 2K | Inconnus | Retenu pour lumière du soir. |
| [kloofendal_38d_partly_cloudy](https://polyhaven.com/a/kloofendal_38d_partly_cloudy) | Oui, Greg Zaal | P | HDRI 2K | Inconnus | Retenu pour ciel partiellement nuageux. |
| [Ocean Normal Map](https://proctexture.com/textures/water/normal-maps/ocean-normal-map) | Oui, Texture Studio, auteur individuel non indiqué | T | Normale procédurale répétable 2K PNG, WebP et TIFF proposés. Aucune surface d’eau 3D livrée par cette carte. | Inconnus, génération à la demande | Retenu en manuel uniquement. Exporter la normale 2K PNG depuis la fiche, relever les paramètres et le SHA-256. Pas d’URL binaire stable vérifiée. |
| [concrete_road_barrier](https://polyhaven.com/a/concrete_road_barrier) | Oui, Amal Kumar | P | Modèle glTF 2K, ≈ 81 000 triangles | Inconnus | Maître. Réduire avant répétition le long de la route. |
| [fern_02](https://polyhaven.com/a/fern_02) | Oui, Rico Cilliers et Rob Tuytel | P | Modèle glTF 2K de quatre touffes, ≈ 6 000 triangles | Inconnus | Retenu pour premier plan. Vérifier les surfaces alpha et le coût des groupes. |

### Scandinavie · 9 références

| Référence officielle | Existence · auteur ou éditeur | Code | Format, nature et géométrie | Octets exacts | Décision motivée |
|---|---|---|---|---|---|
| [Birch Autumn Silhouettes](https://sketchfab.com/3d-models/birch-autumn-silhouettes-b5ee7928e3ff4f3aa1be9121387ff6b2) | Non confirmée, auteur inconnu | X | Format et triangles inconnus. Tronc et branches volumétriques ou plans découpés non déterminés. Aucun feuillage estival confirmé. | Inconnus | Exclu. Le titre évoque l’automne mais ne prouve ni la saison du modèle ni sa géométrie. Fiche, visionneuse et API sans preuve exploitable. Réexaminer uniquement avec preuve de licence pour les fichiers directs et inspection du maillage et de la variante estivale. |
| [pine_tree_01](https://polyhaven.com/a/pine_tree_01) | Oui, Rico Cilliers et Rob Tuytel | P | Pin glTF 2K, ≈ 17 M de triangles sur la fiche, [API](https://api.polyhaven.com/info/pine_tree_01) polycount 17 427 094 | Inconnus | Maître très lourd. Contrôler les LOD séparément, exclure la source du rendu direct. |
| [fir_sapling_medium](https://polyhaven.com/a/fir_sapling_medium) | Oui, Rico Cilliers et Rob Tuytel | P | Conifère glTF 2K, ≈ 2 M de triangles | Inconnus | Maître. Densité excessive pour une plantation en temps réel. |
| [tree_small_02](https://polyhaven.com/a/tree_small_02) | Oui, Rico Cilliers | P | Arbre feuillu glTF 2K, ≈ 5 M de triangles | Inconnus | Maître. Feuillage vert visible sur la fiche, espèce non assimilée au bouleau. |
| [boulder_01](https://polyhaven.com/a/boulder_01) | Oui, Rico Cilliers | P | Bloc rocheux glTF 2K, ≈ 124 000 triangles | Inconnus | Maître. Réduire le maillage pour conserver la silhouette à faible coût. |
| [rock_face_01](https://polyhaven.com/a/rock_face_01) | Oui, Dario Barresi | P | Paroi 3D glTF 2K, ≈ 20 000 triangles | Inconnus | Retenu pour relief proche, nombre de répétitions à limiter. |
| [mossy_rock](https://polyhaven.com/a/mossy_rock) | Oui, Rob Tuytel | P | PBR 2K, surface sans maillage de rocher | Inconnus | Retenu pour roche humide. |
| [rock_face](https://polyhaven.com/a/rock_face) | Oui, Dario Barresi et Greg Zaal | P | PBR 2K, surface sans maillage de falaise | Inconnus | Retenu pour habiller le relief, distinct du modèle rock_face_01. |
| [RoofingTiles012C](https://ambientcg.com/view?id=RoofingTiles012C) | Oui, ambientCG | A | PBR, ZIP 2K-JPG ≈ 25 MB, PNG aussi proposé | Inconnus | Retenu pour tuiles dégradées, à réserver aux bâtiments appropriés. |

## Récupération privée sous Windows 11

Le proxy de la machine de travail a refusé les connexions aux domaines sources (403). Les fiches et certaines métadonnées ont pu être lues via la recherche web. Les réponses de [fichiers Poly Haven](https://api.polyhaven.com/files/grass_ground) et de [full_json ambientCG](https://docs.ambientcg.com/api/v2/full_json/) n’ont pas fourni de manifeste chiffré exploitable ici. Les quatre ZIP JPG annoncés représentent environ **120 MB à eux seuls**. Le total des 20 ressources automatisables demeure inconnu. Impossible de garantir un plafond de transfert compatible. Aucun essai de transfert du lot, aucune archive Library ou Drive, aucun identifiant de récupération.

Le [collecteur PowerShell](../tools/collecte-v7.ps1) et son [manifeste](../tools/collecte-v7.json) sont à conserver ensemble. Windows 11, PowerShell 7 et curl.exe sont nécessaires. Depuis la racine du dépôt, dans PowerShell 7, commencer par le chiffrage seul. La deuxième commande est un exemple pour un sous-ensemble, à utiliser uniquement après vérification du poids et de la destination privée.

```powershell
./tools/collecte-v7.ps1
./tools/collecte-v7.ps1 -Id grass_ground,Grass004 -Destination "$HOME/EuroRoute-V7" -Download -MaxMiB 256
```

- Sans sélection, les 20 références du manifeste sont résolues, sans Birch ni génération automatique de l’eau. Les URL des fichiers proviennent des API officielles. Aucun téléchargement de maître sans `-Download`. Le plafond par invocation est de 1 024 Mio par défaut. Si une variante ou une taille manque, isoler les autres avec `-Id`. Ne pas augmenter le plafond sans vérifier les capacités de stockage.
- Arborescence `Commun/<id>` et `Scandinavie/<id>` sous le dossier privé. Pour l’eau, utiliser `Commun/ocean-normal-map` et `Get-FileHash -Algorithm SHA256` sur l’export manuel. Conserver le présent inventaire avec les reçus, sans copier les pages ou aperçus protégés.
- Relancer la même commande pour reprendre les fichiers partiels si le serveur accepte les plages HTTP. Le collecteur contrôle les tailles, les empreintes fournies, la lecture des ZIP et les dépendances glTF déclarées. Un SHA-256 local par fichier contrôle les relances. Sans empreinte officielle ce premier hash ne prouve pas l’authenticité. MD5 ne sert qu’au contrôle de corruption. En cas d’écart ou de refus de reprise, garder le fichier suspect à part et choisir un nouveau dossier. Ne considérer le lot complet qu’après création du rapport JSON final.
- **Vérification effectuée** sur PowerShell 7.7.1 sous Linux avec données synthétiques et transports simulés, 20 entrées et 46 fichiers de test. Résolution, arborescence, reprise partielle, réutilisation, ZIP, dépendances glTF, rejets de taille, MD5, SHA-256 et identifiant hors sélection contrôlés. Ni Windows physique, ni téléchargements réels, ni schémas des réponses en production, ni inspection des maillages téléchargés n’ont été testés.
