# Euro-Route Maths · consignes de reprise

**Gel du développement.** L’audit et le raccordement des cartes clôturent le travail autorisé. Attendre une nouvelle mission explicite avant de coder, fusionner ou publier. Ne rien supprimer et ne pas modifier `main`, la configuration Pages ni les branches de Claude.

## Travail ciblé

- Vérifier `git status -sb` et la branche `feature/integration-3d-pedagogie`. Préserver le travail local et distant. Référence du gel initial — `a55a7ff`.
- Consulter uniquement les fichiers et outils utiles. Pas d’audit global sans demande ni de refactorisation superflue.
- Selon la mission, consulter [l’état](docs/STATUS.md), [les conflits](docs/BUGS.md), [l’architecture](docs/PROJECT.md), [la feuille de route](docs/ROADMAP.md), [le plan V4](docs/PLAN_PEDAGOGIQUE.md) ou [le contrat 3D](travel-world/INTEGRATION.md).
- Exécuter les tests ciblés, puis la suite complète avant toute publication.
- Garder AGENTS.md concis. Limiter les rapports à 10 lignes sauf problème important. Renvoyer aux documents existants sans les répéter.

## Responsabilités

- **Propriétaire** — arbitre les règles CE1, les changements de périmètre, le dégel et les publications.
- **Claude Code** — progression V4, questions, aides, validations, Mentor et logique pédagogique des mini-jeux. Sa branche est `claude/progression-pedagogique-dev`. Les compétences et statistiques restent sous son contrôle.
- **Codex** — intégration, atlas, voyage, caméra, modèles, menus, présentation, tests de non-régression et export de démonstration. La branche historique `feature/travel-world` ne contient pas les dernières évolutions 3D.
- **Fournisseurs graphiques, dont Gemini** — ressources à valider avant intégration. Consulter [l’inventaire et les licences](docs/ASSETS.md). Ne jamais dépendre de Drive pendant le jeu.

Les fichiers partagés `js/app.js`, `index.html`, `css/style.css`, `js/soundEngine.js` et les auxiliaires de tests exigent une revue des deux historiques. Ne pas accepter un fichier entier d’un seul côté pour résoudre un conflit. Ne pas modifier le bundle Three.js à la main.

## Garde-fous

- Ni la carte ni le monde 3D ne décident du niveau, du succès ou des étoiles. Une validation ne compte qu’une fois. Passer la conduite conserve le débit du trajet et tous les arrêts.
- Conserver les clés, lecteurs d’anciens formats, identifiants et ordre des villes et véhicules. Vérifier le retour du Créatif et le rechargement en cours de trajet dans des profils jetables.
- Aucun profil, code de transfert, nom d’enfant, journal privé ou capture personnelle dans Git. N’exporter que la liste autorisée de ressources du jeu.
- Consigner décisions, résultats des tests et limites sur GitHub dans le commit ou le document concerné. Pour une publication, distinguer SHA source, SHA Pages et contrôle HTTP dans [l’historique](docs/CHANGELOG.md).
