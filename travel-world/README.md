# Strasbourg → Zurich · Prototype 0.2

Démo indépendante de voyage éducatif. Depuis travel-world, lancer
`python3 -m http.server 3000 --directory public --bind 127.0.0.1`
puis ouvrir http://127.0.0.1:3000/ dans un navigateur WebGL 2. Le dossier public contient toutes les ressources.

Trois arrêts de calcul, puis une dernière portion de six secondes. Utiliser Espace pour suspendre et reprendre, ↺ pour recommencer, ou le bouton en bas à droite pour passer la conduite. À l’arrêt, utiliser le pavé à l’écran ou le clavier avec Entrée et Retour arrière. Aucun enregistrement.

Le paysage évoque l’Alsace. La distance est simulée et l’arrivée à Zurich est symbolique. Les arbres utilisent des plans croisés et le relief lointain un panorama procédural. Les deux variantes du véhicule partagent la même carrosserie.

## Développement

Voir [INTEGRATION.md](INTEGRATION.md). Le moteur est dans main.js et les exercices remplaçables sont dans public/demo.js. Le fichier public/travel.js est généré et inclut Three.js sous licence MIT.

```sh
npm install --no-save --no-package-lock three@0.180.0 esbuild@0.28.2
sh build.sh
```

Avec le serveur local en marche, Playwright pour Python et Chromium dans /usr/bin/chromium, lancer `python3 smoke.py` puis `python3 bridge_test.py`. Ces contrôles utilisent le rendu logiciel.

## Déploiement indépendant

Depuis une copie à jour de feature/travel-world, vérifier les cinq fichiers publics et tester le trajet. Utiliser Git, curl et GitHub CLI (gh auth login puis gh auth setup-git avec le compte propriétaire, autorisé à créer des dépôts et gérer Pages). Depuis travel-world, lancer `sh publish.sh --check` pour contrôler la sélection puis `sh publish.sh` pour publier. La même commande sert aux mises à jour. Elle crée au besoin le dépôt public euro-route-maths-demo, y envoie les cinq fichiers et .nojekyll sans historique du jeu, active Pages sur la racine de sa branche main et compare les fichiers servis sans authentification. Aucun déploiement automatique lors des commits de développement.
