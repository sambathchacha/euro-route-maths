# Projet et architecture

[Point de reprise](../AGENTS.md) · [État réel](STATUS.md) · [Historique](CHANGELOG.md)

Euro-Route Maths propose à un enfant de CE1 de voyager en Europe en résolvant des exercices courts. La conduite est automatique. L’enfant peut refaire une tentative, écouter et manipuler. La progression mathématique est indépendante du territoire. La carte et le véhicule rendent le déplacement visible sans sanctionner une erreur.

## Où intervient chaque module

| Domaine | Sources et responsabilités |
|---|---|
| Démarrage | `index.html` charge les scripts classiques sous `window.ERM`. Lancer la racine par HTTP pour les ressources locales. Le README racine décrit aussi des états historiques. |
| Orchestration | `js/app.js` lie l’état, les mondes, écrans, étapes, mini-jeux, récompenses, garage et Mentor. C’est le principal point de collision entre branches. |
| Géographie | `js/europeData.js` porte identifiants, coordonnées, connexions, distances, véhicules et culture. `mapSVG` et `mapPoint` génèrent la géométrie. `js/atlas.js` et `css/atlas.css` gèrent le cadre, les noms et gestes. |
| Voyage | `js/travel.js` adapte le monde au jeu, `js/travel-ui.js` pilote le HUD et `js/fuel.js` calcule consommation et réserve. `travel-world/main.js` est la source du moteur. `public/travel.js` dans ce dossier est son bundle. |
| Pédagogie | `js/progression.js`, `arith.js`, `problems.js` et `mathGenerator.js` dans `js/` alimentent les questions et le suivi. L’application orchestre les interactions et validations. Voir [le plan V4](PLAN_PEDAGOGIQUE.md), notamment les sections 13 à 16. |
| Présentation | `js/menus.js`, `js/postcards.js`, `js/soundEngine.js`, puis `css/menus.css`, `journal.css`, `travel.css` et `style.css` dans `css/`. Les photos distantes sont facultatives. |

## Cycle d’un trajet

1. Aventure lie chapitre et monde. Libre et Créatif choisissent un territoire. La sélection appelle `chooseDestination`, puis `startLeg` et `presentLeg`. La Balade libre (V6.5.3, `baladeView` dans `menus.js`, `startBalade` dans `app.js`) appelle directement `ERM.Travel.drive` pour un trajet entier, sans plan de carburant ni question, et n’écrit ni `S` ni la sauvegarde ; quitter l’écran de conduite y met fin (`endBalade` dans `show`).
2. Un trajet comporte trois exercices. Les segments de conduite aboutissent aux étapes puis à l’arrivée. `ERM.Fuel.plan` peut intercaler un arrêt à la réserve de 15 %. Le repli sans WebGL 2 conserve les questions.
3. `onCorrect` verrouille la validation et enregistre l’avancement. La station obligatoire émet son événement sans incrémenter le compteur de questions. Un seul abonnement `onRefuel` alimente le réservoir. Voir [unités, événements et cycle de vie](../travel-world/INTEGRATION.md).
4. L’atlas complet propose un départ, un choix ou une reprise. La vue compacte des exercices utilise le même fond avec deux extrémités. `animateLegCar` avance le véhicule et la portion parcourue. Le cadrage temporaire est en mémoire. L’étape sauvegardée permet de reconstruire le trajet après rechargement.
5. `arrive` enregistre ville, badge, distance et étoiles avant l’affichage du souvenir ou du chapitre débloqué. La carte suivante est déjà préparée sous la fenêtre.

## Données à préserver

- `localStorage` conserve le profil normal dans `euroRouteMaths.v1`, le bac à sable dans `euroRouteMaths.v1.creative`. `sessionStorage` indique le retour en Créatif avec le suffixe `.sandbox`. `setCreative` doit aussi restaurer la session normale. Le son, les préférences de mouvement et le cache photo sont distincts des statistiques.
- Préserver `worlds`, `leg.from/to/q`, `leg.motion`, le carburant, les étoiles, le garage, les badges, `skills` et les champs inconnus. Le compteur de manipulation `m` est facultatif. Conserver la protection des schémas futurs et la copie `skillsBackup`.
- Le code portable V4 encode une position d’histoire, le véhicule et les étoiles. Il ne reconstitue pas le profil détaillé. Décodage des formats de 6, 9 et 12 caractères. Ne pas réordonner les tableaux indexés par le code.
- L’export [export-demo.py](../travel-world/export-demo.py) remplace le préfixe par `euroRouteMathsDemo.`. Les deux sites Pages partagent une origine Web. Les chemins URL seuls ne séparent pas le stockage.

## Vérification locale

Depuis la racine, Node ≥ 20 et Python 3. Les commandes de construction et les dépendances exactes figurent dans [le guide 3D](../travel-world/README.md). Les suites historiques sont décrites dans [le guide des tests](../tests/README.md).

```sh
node --test tests/*.test.js
node --test travel-world/routes.test.mjs
python3 -m http.server 3291 --bind 127.0.0.1
```

Dans un autre terminal avec Playwright et Chromium installés, adapter le chemin du navigateur.

```sh
export TEST_URL=http://127.0.0.1:3291/
export CHROMIUM=/usr/bin/chromium
node tests/e2e/atlas.js
node tests/e2e/journey-map.js
node tests/e2e/creative.js
node tests/e2e/fuel.js
node tests/e2e/travel.js
node tests/e2e/balade.js
sh travel-world/publish.sh --check
```

La dernière commande exporte localement les fichiers suivis de HEAD. Elle ne déploie rien. Le dossier `travel-world/public/` seul lance l’ancien prototype autonome, avec ses exercices fictifs. Ce n’est pas l’entrée du jeu intégré.
