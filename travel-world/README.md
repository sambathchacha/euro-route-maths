# Strasbourg → Zurich · Traversée de l’Alsace

Prototype autonome des phases 1 et 2. Séquence de campagne stylisée d’environ 80 secondes à cadence normale. Le tracé illustratif ne reproduit pas l’itinéraire routier réel jusqu’à Zurich.

## Essayer

Depuis ce dossier, lancer `python3 -m http.server 3000 --directory public --bind 127.0.0.1` et ouvrir http://127.0.0.1:3000/ dans un navigateur WebGL 2. Le dossier public contient tout ce qui est nécessaire, sans requête vers un service externe.

La conduite est automatique. Espace ou le bouton de droite suspend et reprend le trajet. La flèche circulaire repart du début. La barre inférieure indique l’avancement de la démo.

## Sources

La scène, la voiture, les textures et les décors sont générés dans main.js. Les secteurs statiques sont regroupés par matériau, puis masqués hors de la zone utile. Les arbres utilisent des plans croisés texturés. Le relief lointain est un panorama procédural. La résolution interne diminue si les images prennent durablement plus de 40 ms.

Aucune lecture ou écriture de sauvegarde. Aucun chargement du jeu principal. Pas de trafic, de son, de météo ou d’exercices dans ce jalon.

## Reconstruire et contrôler

Avec Node.js et npm, depuis travel-world/

```sh
npm install --no-save --no-package-lock three@0.180.0 esbuild@0.28.2
sh build.sh
```

Le fichier public/travel.js inclut Three.js sous licence MIT (voir public/THREE-LICENSE.txt). esbuild sert uniquement à la compilation.

Avec le serveur local en marche, Playwright pour Python et Chromium installé dans /usr/bin/chromium, lancer `python3 smoke.py` pour contrôler les commandes et le redimensionnement. Le rendu logiciel de ce test ne mesure pas les performances sur tablette.
