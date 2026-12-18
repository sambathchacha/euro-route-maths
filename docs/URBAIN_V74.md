# V7.4 · Collecte urbaine, 18 décembre 2026

Base V7.3.1 `92faec7`. Le [registre JSON](../tools/collecte-v74.json) recense 31 références. Les originaux restent hors Git. Aucun nouvel actif n’est validé pour publication.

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
