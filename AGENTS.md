# Euro-Route Maths · consignes de reprise

**Gel du développement.** L’audit et le raccordement des cartes clôturent le travail autorisé. Attendre une nouvelle mission explicite avant de coder, fusionner ou publier. Ne rien supprimer et ne pas modifier `main`, la configuration Pages ni les branches de Claude.

## Première lecture

1. Lire [l’état vérifié et les références Git](docs/STATUS.md), puis [les conflits et risques](docs/BUGS.md). La démo et la branche d’intégration ont des versions différentes.
2. Lire [l’architecture](docs/PROJECT.md) et [la feuille de route](docs/ROADMAP.md). Les règles de fond restent dans [le plan pédagogique](docs/PLAN_PEDAGOGIQUE.md) et [le contrat 3D](travel-world/INTEGRATION.md).
3. Contrôler le dépôt `sambathchacha/euro-route-maths` avant tout travail. Une session peut ne récupérer qu’une branche.

```sh
git status -sb
git remote -v
git fetch origin 'refs/heads/*:refs/remotes/origin/*'
git log -1 --format='%H %s' origin/feature/integration-3d-pedagogie
git log --oneline origin/feature/integration-3d-pedagogie..origin/claude/progression-pedagogique-dev
```

Si le dépôt est neuf, partir de la pointe distante de `feature/integration-3d-pedagogie`. Conserver les changements locaux. Ne jamais écraser une branche distante ni remplacer une sauvegarde pour reproduire un test. Le commit de reprise se retrouve avec `git log -1 --format=%H -- AGENTS.md` à la date du gel.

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
- Pour toute future intervention, consigner le périmètre, les tests réellement exécutés et les limites dans [STATUS](docs/STATUS.md), [BUGS](docs/BUGS.md) et [CHANGELOG](docs/CHANGELOG.md). Distinguer SHA source, SHA Pages et résultat HTTP. Un commit de documentation n’est pas une version publiée.
