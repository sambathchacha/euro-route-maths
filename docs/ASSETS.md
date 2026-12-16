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
