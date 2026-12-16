# Feuille de route suspendue

[État et tests](STATUS.md) · [Conflits](BUGS.md) · [Versions](CHANGELOG.md)

## Travail clos

- [x] Moteur réutilisable, intégration V4, conduite et repli, HUD et consommation.
- [x] Modes séparés, accueil et garage, mini-jeux immersifs, Mentor, atlas, cartes postales et autocar.
- [x] Composant cartographique commun à la sélection et au voyage sur la branche d’intégration. Tests des trois modes sur les trois territoires.
- [x] Inventaire Git, comparaison publique, simulation de fusion et transmission des consignes.

## Travail de Claude à préserver séparément

Lire les sections 17 à 19 du [plan de Claude à f828544](https://github.com/sambathchacha/euro-route-maths/blob/f8285443712ed40a5bb3262c8e42c22c6c1ad3a0/docs/PLAN_PEDAGOGIQUE.md). Aucun de ces quatre commits n’a été fusionné au gel.

| Commit | Apport |
|---|---|
| a17899f | Questions à trous, suites, comparaisons, décomposition, droite numérique et problèmes, séances détaillées, Mes progrès et js/formats.js. |
| 1144998 | Autre version de la station et vérifications mobiles du péage et du parking. |
| 29ac40d | Retrait historique d’une capture modifiée par les tests sur la branche de Claude. Aucune suppression reprise ici. |
| f828544 | Audit des générateurs, « Que cherche-t-on ? », exemple simplifié, découverte, observations et activités du Mentor. |

## Après autorisation explicite uniquement

1. Relever les nouvelles pointes, comparer au gel et décider avec le propriétaire si la carte doit être publiée seule. Ne pas présumer que la démo suit automatiquement la branche.
2. Pour réunir les développements, travailler sur une branche temporaire issue de l’intégration, en coordination avec Claude. Refaire la simulation et traiter les quatre conflits et l’export décrits dans BUGS.
3. Vérifier les anciens profils, m facultatif, progression, aides et bilans, démarrage et sortie du Créatif, carburant et mini-jeux. Rejouer les commandes de [PROJECT](PROJECT.md) et la batterie complète selon [tests/README](../tests/README.md), y compris audit, formats, pedago2, pd1 et sc9 apportés par Claude.
4. Contrôler les écrans sur appareils réels, la perte WebGL, le clavier et la reprise de trajet. Valider l’export local et la liste des ressources. Si publication autorisée, cibler uniquement le dépôt de démo et consigner les deux SHA et les résultats HTTP.

En attente d’arbitrage séparé — catalogue de Copenhague, provenance des illustrations, extension des GLB au-delà des trois prototypes et couverture photo locale. Aucune de ces pistes ne déclenche un chantier.
