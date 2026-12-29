# Euro-Route Maths — intégration V4

La branche `feature/integration-3d-pedagogie` réunit les mini-jeux V5 de `b50d1fb` et le moteur Three.js. Le jeu se lance à la racine du dépôt. Le dossier `travel-world/public` seul correspond à l’ancien banc d’essai, avec des exercices fictifs. L’export du jeu exclut cette interface.

## Construction et tests

Depuis la racine, avec Node 22 et Python 3, installer les dépendances de construction si elles manquent. Le navigateur n’en télécharge aucune.

```sh
cd travel-world
npm install --no-save --no-package-lock three@0.180.0 esbuild@0.28.2
node catalog.cjs ../js/europeData.js
node routes.test.mjs
sh build.sh
cd ..
node --test tests/*.test.js
python3 -m http.server 3000 --bind 127.0.0.1
```

Dans un autre terminal avec Playwright disponible, lancer les parcours ci-dessous. Définir CHROMIUM si le navigateur n’est pas celui de Playwright. TEST_URL permet de tester un serveur distinct. Le scénario travel utilise la clé de démo sous le chemin public euro-route-maths-demo.

```sh
node tests/e2e/travel.js
node tests/e2e/menus.js
node tests/e2e/creative.js
node tests/e2e/fuel.js
node tests/e2e/continuity.js
node tests/e2e/mobility.js
node tests/e2e/fleet.js
```

Les scénarios historiques du dossier tests/e2e attendent directement les questions. Les exécuter avec WebGL désactivé pour couvrir le repli. Les tests de flotte et de mobilité écrivent des JPEG de contrôle si SHOTS désigne un dossier existant.

## Publication séparée

Sur la branche d’intégration, vérifier les ressources et le commit avant publication. Le script lit les fichiers du commit, isole les clés de stockage, versionne les chemins et exporte uniquement les scripts, styles, images de jeu, licence et page d’entrée. Il conserve les versions précédentes pour les navigateurs qui ont encore l’ancien HTML en cache.

```sh
sh travel-world/publish.sh --check
sh travel-world/publish.sh --publish
```

La deuxième commande cible exclusivement le dépôt euro-route-maths-demo. Elle ne modifie aucun paramètre Pages. Après le déploiement, vérifier la racine publique sans authentification, le répertoire versionné et un trajet avant de confirmer la mise en ligne.

## Limites et contrôles restants

- Les gabarits de voiture partagent des composants. Les silhouettes et équipements diffèrent, sans reproduction exacte des modèles industriels. La vue arrière masque parfois la lame ou la cabine.
- Les distances affichées proviennent des cartes. Les décors, ouvrages, haltes et horaires sont compressés et procéduraux. Le trafic est visuel, sans simulation de collisions. La météo et la lumière suivent la distance. La marche et le vélo empruntent un chemin partagé, sans trafic motorisé.
- Les stations, parkings et péages se présentent à l’approche des exercices adaptés. Le panneau pédagogique reste indépendant. Les raccordements ultérieurs sont décrits dans [INTEGRATION.md](INTEGRATION.md).
- Les trajets parcourus à nouveau profitent de la mémoire des questions pendant la séance. Un rechargement complet réinitialise cette mémoire. L’état de maîtrise et les récompenses restent sauvegardés.
- Les tests Chromium utilisent un rendu logiciel. Mesurer la fluidité sur tablette physique et contrôler le mixage à l’écoute. Le plein écran dépend des autorisations du navigateur. Les cartes postales ont un dessin de repli quand la photo externe est inaccessible.
