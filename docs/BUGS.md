# Anomalies et risques au gel

[État de référence](STATUS.md) · [Ordre de reprise](ROADMAP.md)

## Fusion pédagogique résolue sur la branche d’intégration

Fusion de `c9b080e` sur `49bd4f8`. La station arithmétique partage son échelle avec l’événement de ravitaillement. Seul le récepteur de `fuel.js` crédite le réservoir. Un arrêt de réserve reste distinct des trois exercices. Les statistiques de progression restent suspendues pendant la découverte et en Créatif. Le mode normal retrouve son état et sa séance en quittant le Créatif. Le chargement de `formats.js` suit `arith.js` dans le navigateur et les tests. L’export local l’inclut aussi.

### Diagnostic historique avant fusion

Ancêtre commun `6000505344510815f1c5b4ab2c465a1215ed1f88`. La comparaison de cet ancêtre à `f828544` couvre 28 chemins (+1711, −106). Simulation sans modifier l’index ni les branches par `git merge-tree --write-tree 4bbc0dc f828544`. Sortie 1 attendue, quatre fichiers en conflit, neuf blocs.

| Chemin | Blocs | À réconcilier après dégel |
|---|---:|---|
| js/app.js | 6 | Rendu des questions, session et Créatif, répétitions, réservoir, statistiques du Mentor et validation avec sessionRecord. Garder une seule validation et un seul crédit de carburant. |
| css/style.css | 1 | Mentor sur petit écran et styles des scènes. Vérifier contraste et débordements. |
| tests/e2e/helpers.js | 1 | Saisie, remplissage et fonctions exportées. Conserver les deux parcours de test. |
| tests/helpers/load-game.js | 1 | Charger fuel.js et formats.js dans l’ordre réel du navigateur. |

Même après résolution, contrôler les changements automatiques dans index.html, le stockage et js/soundEngine.js. Le nouvel appel à js/formats.js n’est pas couvert par la liste explicite de travel-world/export-demo.py. L’ajouter lors de l’intégration avant de contrôler l’export. Ne pas supprimer la vérification des fichiers autorisés.

## P1 · Écart visible en ligne

**Mini-carte historique** — sur la démo, commencer Stockholm → Oslo et observer la vue du trajet à l’exercice. La condition excluant le mode mini, les styles limités à #map et la reconstruction après garage contournaient l’atlas. Corrigé dans `4bbc0dc` avec projection commune, ERM.Atlas.connect et conservation du cadrage pendant l’étape. Test de non-régression dans tests/e2e/journey-map.js. Publication en attente.

## P1 · Risques de données à tester

- Une écriture locale refusée ou hors quota peut échouer silencieusement. Tester stockage bloqué, sauvegarde ancienne sans m et schéma futur sur profils jetables. Une reprise par code ne restaure pas l’historique complet.
- Les deux URL Pages sous sambathchacha.github.io partagent la même origine. Le chemin du dépôt n’isole pas localStorage. Vérifier les clés avant tout essai avec un vrai profil. Utiliser des contextes vierges. La protection arithmétique du Mentor est un contrôle parental local.
- Le réservoir de `b4b8ff7` et celui de `1144998` sont deux implémentations concurrentes. Vérifier litres, capacité, seq, validation répétée et restauration du réservoir normal après Créatif avant toute publication combinée.

## P2 · Cohérence et maintenance

- Seule divergence relevée en régénérant travel-world/catalog.json dans un dossier temporaire avec catalog.cjs depuis js/europeData.js — Copenhague (longitude, latitude) vaut (12.57, 55.68) dans le catalogue et (12.565, 55.676) dans le jeu. Régénérer puis reconstruire et tester ensemble après autorisation.
- js/app.js centralise de nombreuses responsabilités. Limiter les modifications simultanées aux mêmes fonctions. Les captures historiques à la racine peuvent être modifiées par certains tests. Vérifier git status avant et après, sans effacer les fichiers.
- Le README historique ne suffit plus pour démarrer la version intégrée. Suivre [PROJECT](PROJECT.md). Les outils de génération du relief et certaines provenances restent à documenter dans [ASSETS](ASSETS.md).

Correctifs déjà publiés, dont le contraste Mentor et la station verticale, référencés dans [CHANGELOG](CHANGELOG.md). Leur présence dans l’export ne garantit pas chaque combinaison de navigateur et de taille d’écran.
