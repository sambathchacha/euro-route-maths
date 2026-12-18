# V7.7 · préparation locale de la végétation

État actuel dans [LICENCES.md](LICENCES.md). Aucun changement du rendu. Pour Claude, importer regionalTree depuis index.mjs. L’appel `regionalTree('umbrella_pine', 1, baseURL)` accepte une URL absolue du dossier terminée par / et un niveau 0, 1 ou 2. Il retourne null tant que le dérivé est absent. Conserver alors le végétal V7 existant. Après validation, il retournera url, bytes, sha256, triangles et primitives. Prévoir un InstancedMesh par primitive et matériau, en partageant le GLB chargé par URL et en conservant le masque alpha double face.

## Préparation hors dépôt

Depuis ce dossier, avec Python 3.10+ et Blender 4.3.2, lancer `python collect.py D:/EuroRoute-V7/V77`. Cette commande interroge uniquement les six fiches publiques et enregistre les réponses dans un dossier par UID. Elle admet pour examen CC0 1.0 ou CC BY 4.0. Une licence différente, une divergence de titre ou un auteur manquant impose un examen séparé.

1. Lire chaque fiche, vérifier les sources des textures, les droits de modification et de redistribution publique, et contrôler le registre de quarantaine complet. En cas de doute, laisser le dossier inactif.
2. Pour une fiche validée, obtenir le GLB autonome par le téléchargement officiel Sketchfab et le conserver sous source.glb. Consigner son SHA-256, les preuves et les noms exacts des maillages et matériaux dans review.json à côté de metadata.json. Exemple volontairement désactivé pour le pack, avec hauteurs illustratives en mètres.

```json
{
  "uid":"734c4537ca8547209a54df49f134824a",
  "provenance":"","thirdPartyEvidence":"","quarantineRecord":"","sha256":"",
  "modification":false,"redistribution":false,"thirdPartyCleared":false,"outsideQuarantine":false,
  "variants":{
    "date_palm_a":{"objects":["Nom A"],"mask":["Feuilles"],"height":8},
    "date_palm_b":{"objects":["Nom B"],"mask":["Feuilles"],"height":6}
  }
}
```

3. Pour chaque autre arbre, utiliser la clé unique de sources.json. Ne pas deviner les objets du pack. Le séparateur attend deux ensembles disjoints de maillages statiques. Si les deux sujets sont soudés, isoler les îlots après examen et documenter cette préparation séparément.
4. Lancer `blender -b --disable-autoexec --python-exit-code 1 -P build.py -- D:/EuroRoute-V7/V77 D:/EuroRoute-V7/Stage77` vers un dossier neuf. Les sources sans review.json sont ignorées. La sortie de travail fournit manifest.json, CREDITS.txt et les GLB, sans activation automatique.
5. Contrôler visuellement chaque silhouette et la conservation des feuilles. Vérifier les poids, les appels par primitive et la mémoire des textures avant admission. Les GLB autonomes contiennent chacun leurs cartes, éviter de charger les trois niveaux en même temps. Prévoir une réduction supplémentaire si les plafonds globaux V7 sont dépassés. Reporter les seuls dérivés validés et leurs attributions dans la bibliothèque.

## Tests

`python -m unittest test_collect` contrôle les six UID, les sept clés attendues, le refus des fiches incomplètes ou incompatibles, les validations de droits et les sélections disjointes. `blender -b --disable-autoexec --python-exit-code 1 -P smoke.py` produit et détruit un maillage synthétique avec texture alpha. Résultats sur Blender 4.3.2 : 7 000, 1 700 et 240 triangles, une primitive par niveau. Contrôle du format GLB, pivot au pied, normalisation, cartes PNG plafonnées à 1024, 512 et 256 px, alpha MASK à 0,45. Les modèles réels, leurs performances et leur qualité restent à valider.
