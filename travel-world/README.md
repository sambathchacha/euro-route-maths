# Voyages européens · Prototype 0.3

Démo indépendante de voyage éducatif. Depuis travel-world, lancer
`python3 -m http.server 3000 --directory public --bind 127.0.0.1`
puis ouvrir http://127.0.0.1:3000/ dans un navigateur WebGL 2. Le dossier public contient toutes les ressources.

Trois arrêts de calcul, puis une dernière portion de six secondes. Utiliser Espace pour suspendre et reprendre, ↺ pour recommencer, ou le bouton en bas à droite pour passer la conduite. À l’arrêt, utiliser le pavé à l’écran ou le clavier avec Entrée et Retour arrière. Aucun enregistrement.

Choisir **Trajets** ou **Changer de trajet**, puis une carte, une ville et une destination voisine. La double flèche inverse le sens. Partir relance les trois exercices de démonstration. La carte locale Alsace reste réservée à la marche et au vélo. Les trajets automobiles au départ de Strasbourg sont accessibles sur France et Europe.

Les durées sont compressées, la distance provient de la carte. Les paysages évoquent des régions à partir des coordonnées interpolées, de zones géographiques simplifiées et des villes côtières. Les frontières, les infrastructures maritimes et les itinéraires routiers exacts ne sont pas simulés. Les arbres utilisent des plans croisés et le relief lointain un panorama procédural. Les deux variantes du véhicule partagent la même carrosserie.

## Catalogue

Le fichier catalog.json combine js/europeData.js de main (158bdb2) et de la branche pédagogique (3efd20e, mêmes données que 0dfd96b). La liaison Strasbourg–Munich reste disponible avec celles passant par Kehl. 41 liaisons en France, 61 en Europe, 16 locales. Les doublons entre cartes sont conservés avec leurs distances propres.

Pour actualiser, exécuter `node catalog.cjs ../js/europeData.js chemin/vers/autre/europeData.js` avec des fichiers de confiance. La dernière source a priorité pour les doublons. Vérifier le diff, lancer `node routes.test.mjs`, puis reconstruire la distribution. Node 22 ou plus récent recommandé. Le navigateur lit la copie intégrée au bundle. Aucun téléchargement du dépôt source.

## Développement

Voir [INTEGRATION.md](INTEGRATION.md). Le moteur est dans main.js et les exercices remplaçables sont dans public/demo.js. Le fichier public/travel.js est généré et inclut Three.js sous licence MIT.

```sh
npm install --no-save --no-package-lock three@0.180.0 esbuild@0.28.2
sh build.sh
```

Avec le serveur local en marche, Playwright pour Python et Chromium dans /usr/bin/chromium, lancer `python3 smoke.py` puis `python3 bridge_test.py` et `python3 selector_test.py`. Ces contrôles utilisent le rendu logiciel.

## Déploiement indépendant

Depuis une copie à jour de feature/travel-world, vérifier les cinq fichiers publics et tester le trajet. Utiliser Git, curl et GitHub CLI (gh auth login puis gh auth setup-git avec le compte propriétaire, autorisé à créer des dépôts et gérer Pages). Depuis travel-world, lancer `sh publish.sh --check` pour contrôler la sélection puis `sh publish.sh` pour publier. La même commande sert aux mises à jour. Elle crée au besoin le dépôt public euro-route-maths-demo, y envoie les cinq fichiers et .nojekyll sans historique du jeu, active Pages sur la racine de sa branche main et compare les fichiers servis sans authentification. Aucun déploiement automatique lors des commits de développement.
