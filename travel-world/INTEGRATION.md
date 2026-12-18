# Travel World — contrat du jeu intégré V4

## Chargement

Charger uniquement `public/travel.js` comme script classique. Il contient Three.js et expose la fabrique synchrone `TravelWorld.createTravelWorld(canvas)`. Avec un bundler, on peut aussi importer `createTravelWorld` depuis `main.js`. Aucun démarrage automatique dans le moteur. Réserver un canvas par instance, avec une largeur et une hauteur CSS explicites. Le moteur adapte son tampon au conteneur via ResizeObserver. WebGL 2 requis. Si la création échoue, garder le parcours SVG du jeu principal.

Le fichier `public/demo.js` est un exemple d’hôte autonome. Il gère les questions fictives, les réponses, les indices, les boutons, le GPS et la célébration. Ne pas le charger dans Euro-Route Maths. Aucun accès aux sauvegardes. Les noms de villes, le nombre de haltes et le déroulé appartiennent à l’hôte. Le moteur reçoit les identifiants géographiques et consulte son catalogue embarqué. Aucun import du jeu principal à l’exécution.

## Choisir une route

- `TravelWorld.maps` expose les cartes alsace, france et europe. Chaque carte contient travel, cities (index par identifiant) et routes (a, b, km, road). Les cartes routières utilisent le mode `car`. La carte Alsace utilise `walk` ou `bike` selon le chapitre ou le mode libre. La carte et les accès sont contrôlés par le jeu.
- `TravelWorld.plan({map,from,to,mode})` donne les villes a (départ) et b (arrivée), km, road, seed et les 15 portions parts. Chaque portion indique son paysage name, sa zone et son code pays indicatif. Une liaison absente ou un mode incompatible lève RangeError avant tout changement de trajet.
- `monde.startJourney({map:"france",from:"nice",to:"marseille"})` réinitialise le décor et les distances. Le format numérique historique utilise Strasbourg–Zurich et la distance fournie. Un départ remplace le trajet précédent et conserve le véhicule. Ignorer les promesses annulées et invalider les rappels de l’ancien exercice.
- `TravelWorld.vehicles` contient les identifiants de garage pris en charge. La sélection et les droits de déblocage restent chez l’hôte.

## Hôte intégré

Le point d’entrée est `../index.html`. Dans `js/app.js`, `presentLeg` transmet la carte, les villes, le mode et `game` (route, station, peage ou parking), ainsi que le véhicule renvoyé par `currentVehicle()`. `js/travel.js` attend la promesse du moteur. Seul le jeu peut lancer la question suivante ou créditer l’arrivée. Pour raccorder un mini-jeu, conserver le passage par `onCorrect` pour la validation finale. Ne pas déclencher le départ au choix de la démarche ni à l’attribution d’une carte.

La halte numéro q+1 est placée à (q+1)/4 pour les trois questions. La quatrième portion mène à la ville. La reprise utilise le nombre de réponses validées, sans restaurer une réponse en cours. Un changement de carte annule les promesses par AbortController. Le garage et le Mentor suspendent la conduite. La consultation du bonus diffère le départ. La perte du contexte revient au jeu classique. Les sons sont commandés depuis `js/travel-ui.js` avec le volume global de `js/soundEngine.js`.

Les futures scènes peuvent utiliser `snapshot().site` et les cibles de progression dans `roadside.js`. Les lieux sont décoratifs. Aucun accès aux questions ou aux sauvegardes depuis Three.js.

## Exemple minimal de séquence

```js
async function voyage(canvas, presenterEtAttendreValidation, signal) {
  if (signal.aborted) return;
  const monde = TravelWorld.createTravelWorld(canvas);
  const quitter = () => monde.dispose();
  signal.addEventListener("abort", quitter, { once: true });
  try {
    monde.startJourney({map:"europe", from:"zurich", to:"milan"});
    monde.setVehicle("city");
    for (const fraction of [0.25, 0.5, 0.75]) {
      if (await monde.driveToCheckpoint(fraction) !== "completed" || signal.aborted) return;
      // L’hôte conserve la main jusqu’à validation ou abandon.
      await presenterEtAttendreValidation(signal);
      if (signal.aborted) return;
    }
    if (await monde.driveToCheckpoint(1, 6) !== "completed" || signal.aborted) return;
    if (await monde.arrive() !== "completed" || signal.aborted) return;
    // Ici seulement, rendre la main à l’écran d’arrivée du jeu.
  } finally {
    signal.removeEventListener("abort", quitter);
    quitter();
  }
}
```

Le callback de l’hôte doit gérer les erreurs et réessais en interne, se terminer après validation et tenir compte du signal d’abandon. Ne pas conserver en parallèle une minuterie qui passe automatiquement à la question suivante. Une animation terminée confirme uniquement un déplacement visuel. Le jeu reste seul responsable des réponses, des récompenses et des écritures de progression.

## Commandes de l’instance

| Méthode | Effet et préconditions |
|---|---|
| `startJourney(distanceKm = 220)` | Distance finie positive. Annule l’animation en cours, place le véhicule sélectionné au départ et passe à `ready`. |
| `driveToCheckpoint(fraction, seconds = 10)` | Depuis `ready` ou `stopped`. Cible absolue dans ]progress, 1]. Accélère, roule, freine sur les derniers 18 % du temps et s’immobilise en `stopped`. Renvoie une promesse. |
| `pause()` | Suspend le mouvement ou la caméra d’arrivée. La promesse reste en attente. Sans animation, aucun effet. |
| `setPace(value)` | Balade libre seulement : multiplie l’horloge de la conduite par 1, 2, 5 ou 10, immédiatement et sans interrompre la promesse. L’arrivée reste à vitesse normale. `startJourney` remet 1. Autre valeur : `RangeError`. |
| `resume()` | Reprend une animation suspendue. Après une halte terminée, appeler **driveToCheckpoint** avec une nouvelle cible. |
| `skip()` | Termine immédiatement l’animation active, même en pause. Résout sa promesse avec `completed`. Aucun effet à l’arrêt. |
| `setVehicle(id, color)` | Identifiant du garage et teinte CSS fournis par le jeu. Sans couleur, le catalogue généré fournit la valeur par défaut. Alias historiques city et sport. À pied et à vélo, utiliser pieton et velo. |
| `arrive(seconds = 1.35)` | Après un arrêt à 1, anime la caméra autour de la voiture puis passe à `arrived`. Renvoie une promesse. Aucun écran de récompense dans le moteur. |
| `snapshot()` | Copie synchrone de l’état, sans effet de bord. |
| `dispose()` | Terminal et répétable. Annule les animations, détache les observateurs et libère géométries, matériaux, textures et renderer. L’hôte retire ses propres écouteurs et son canvas puis abandonne la référence à l’instance. |

Les deux animations renvoient `Promise<"completed" | "cancelled">`. Les durées sont en secondes finies strictement positives. Une remise à zéro ou une destruction règle la promesse active avec `cancelled`. Les autres commandes renvoient undefined, sauf snapshot. Une entrée invalide lève synchroniquement RangeError. Les commandes incompatibles avec l’état lèvent Error. Une seule animation à la fois. Après destruction, seuls snapshot et dispose restent utilisables. Ne jamais ignorer une annulation. Invalider aussi les callbacks pédagogiques tardifs lorsque l’utilisateur quitte ou relance une partie.

## Télémétrie

Lire snapshot pendant l’animation avec requestAnimationFrame et une dernière fois à la résolution de la promesse. Aucun événement global émis.

| Champ | Sens |
|---|---|
| map, from, to | Identifiants de la carte, du départ et de l’arrivée |
| landscape | Nom français du décor courant |
| state | idle, ready, driving, paused, stopped, arriving, arrived ou disposed |
| progress | Fraction visuelle de 0 à 1, indépendante des acquis |
| remainingKm | Distance restante arrondie au kilomètre supérieur |
| fuel | Pourcentage donné par bindFuel dans le jeu intégré, réserve protégée à 15 % |
| turn | Variation du cap en radians à 38 unités de scène, positive à gauche |
| vehicle, color | Identifiant et teinte de référence |
| remainingMeters | Distance restante en mètres, notamment pour l’Alsace |
| speed | Vitesse relative entre 0 et 1 pour le mixage |
| weather, night, tunnel | Ambiance, nuit et traversée de galerie |
| site | Identifiant du mini-jeu transmis par le jeu |

Les animations ne bouclent pas pendant un exercice. Un redimensionnement ou un changement de véhicule peut redessiner une image fixe. Pour éviter une double consommation de ressources, quitter le moteur lors du retour au menu.

### Carburant du jeu intégré

Le jeu possède le réservoir commun aux véhicules, cartes et voyages dans `fuel` (pourcentage de la sauvegarde V4, initialisé à 100 si absent). La conduite motorisée et les soustractions validées à la station peuvent le débiter. `js/fuel.js` calcule le coût à partir des kilomètres et du véhicule équipé. Chaque tronçon utilise le même calcul au saut, à la fin de la conduite et en mode classique.

- `world.bindFuel(progress => percent)` relie la jauge de la scène au calcul du jeu. Le HUD utilise aussi `plan.sample(progress).remainingKm` pour tenir compte de la distance logique jusqu’à la réserve.
- `world.serviceAt(progress)` place la station et sa voie d’accès avant le déplacement vers ce point. La scène s’arrête au niveau de la pompe et attend la commande suivante.
- `leg.motion` conserve le numéro de question, la position visuelle, la fraction de distance débitée et l’attente à la pompe. Une reprise ne doit jamais facturer deux fois la même distance.

Sous 25 %, le HUD avertit le joueur. À 15 %, le jeu demande un complément au générateur de station existant avec `{refill: true}`. La pompe modifie seulement la prévisualisation avant validation. La cible validée fixe le pourcentage selon la capacité de l’exercice. Au premier palier, passer de 3 à 10 litres sur 20 redonne 50 %. Cette halte ne compte ni comme question de progression ni comme récompense. Les trois validations V4 restent nécessaires. Les touches de la pompe d’essai ne modifient jamais le niveau sauvegardé.

### Passerelle pédagogique, section 14

Un abonnement unique à `ERM.App.onRefuel` alimente `ERM.Fuel.receiver` pour les calculs motorisés de station et les compléments obligatoires. L’événement conserve les champs de Claude et ajoute `capacity` en litres, identique à la graduation affichée (20, 50 ou 100 L). Le stock du joueur est un pourcentage. La variation appliquée est `100 * litres / capacity`, bornée de façon à conserver un niveau entre 15 et 100 %. Exemple : +5 L sur 50 L augmente le niveau de 10 points. Les valeurs `before` et `after` décrivent le problème, elles ne remplacent pas le stock du joueur. Le récepteur vérifie les quantités, le mode et le numéro croissant `seq` valable dans le document courant. La sauvegarde associe le niveau à la validation de la question ou à la sortie de la pompe.

Le bouton Créatif ouvre le sélecteur Alsace, France ou Europe avec `ERM.App.setCreative(true)`. La sauvegarde dédiée ajoute le suffixe `.creative` à la clé V4. Un indicateur `.sandbox` dans sessionStorage restaure le mode dans le même onglet. Accueil, Histoire et Libre repassent par `setCreative(false)` avant de restaurer la partie normale. Le Mentor est masqué dans ce mode. Les étoiles, le garage, le carburant et les mondes sont indépendants. Les bilans de séance restent en mémoire, comme dans la version pédagogique.

Lancer `node --test tests/fuel.test.js` puis, avec le jeu servi sur le port 3000, `node tests/e2e/fuel.js` depuis la racine.

### Menus et mini-jeux V5

Le studio de `js/menus.js` crée une instance `TravelWorld.createTravelWorld(canvas, true)` réservée à l’aperçu transparent. Il utilise `setVehicle(id, color)` et `studioAngle(radians)` pour le véhicule du garage. Aucune commande de trajet n’est nécessaire. Une seule scène de menu est active à la fois. `ERM.Menus.stop()` annule le minuteur et libère le contexte de l’aperçu, indépendamment du contexte de conduite. Sans WebGL 2, l’image locale du véhicule et le panorama restent visibles. Le réglage de caméra et la préférence système de réduction des animations arrêtent la rotation.

Les images Gemini sont regroupées dans `assets/accueil`. Pour les remplacer, conserver les noms `home_background.webp`, `home_aventure.webp`, `home_libre.webp` et `home_creatif.webp`. Les points de cadrage sont dans `css/menus.css`. Le fond fait 2304 × 1296 px et chaque carte 1080 × 608 px. Le fichier OFL.txt accompagne la police Barlow Condensed. Aucun chargement depuis Drive.

La section 15 du plan pédagogique décrit les scènes et le compteur facultatif `m`. Une sauvegarde antérieure reste valide sans ce champ. Le changement de voiture dans une station conserve la quantité préparée et attend la validation. Le parking réaffiche le véhicule sur sa place sans rejouer la question. Les fichiers de `assets/scenes` et `assets/elements` font partie de la liste de publication. Les CSS les résolvent relativement à leur propre répertoire et les scripts utilisent le préfixe de version de la démo.

## Aires de présentation et prochains panoramas

Le second argument de `createTravelWorld(canvas, vue)` vaut `true` pour l’accueil et `"garage"` pour le plateau tournant. En conduite, omettre cet argument. Utiliser `setVehicle(id, color)` puis `studioAngle(radians)` pour le plateau. Appeler `dispose()` en quittant la vue. La scène utilise les mêmes géométries que la conduite. Les ombres de contact utilisent des textures légères et le décor reste fixe pendant la rotation.

Pour remplacer le ciel généré, fournir un panorama WebP local sans texte, raccordable horizontalement, de rapport 4:1 (4096 × 1024 recommandé), avec l’horizon à mi-hauteur. Après `await image.decode()`, appeler `world.setBackdrop(image)` sur le trajet initialisé. La méthode copie l’image et renvoie un booléen. Une dimension incompatible conserve le ciel existant. En cas d’échec du décodage, garder le rendu procédural. Ajouter le chemin local à la liste explicite de l’export et utiliser le préfixe de version de la démo. Aucun téléchargement externe au démarrage.

### Prototype GLB

Le fichier `public/travel.js` embarque GLTFLoader. Servir sur HTTP(S) avec le dossier `public/models/` adjacent et son fichier CREDITS.txt. Les trois fichiers GLB sont autonomes, sans dépendance de texture distante. Le jeu conserve les modèles procéduraux pendant le chargement et en cas d’erreur. Les autres véhicules restent inchangés.

| Identifiant | Modèle | Longueur normalisée | Pivots |
| --- | --- | --- | --- |
| citadine | Renault Clio | 4,06 m | 4 |
| course | Ferrari 458 Italia | 4,527 m | 4 |
| poidslourd | Tracteur Scania | 6,99 m | 6 |

Les positions sont en mètres, sol à Y=0, avant vers −Z, pivot central au sol. Les groupes Wheel* tournent autour de X. La hauteur du moyeu fournit le rayon de roulement. Les roues arrière jumelées du camion tournent par paire. Le matériau Paint prend la teinte du véhicule équipé. Les reflets sont calculés dans le shader sans carte HDR. Les modèles ont été réduits dans Blender, avec simplification séparée par matériau, suppression des textures, reconstruction des normales et regroupement par pivot. Les fichiers contiennent les attributions et les modifications dans asset.extras. Pour un ajout futur, contrôler séparément la licence de la géométrie, des textures et des marques.

Une seule sélection GLB est conservée par scène. Un changement de véhicule annule le téléchargement précédent. Le moteur libère un résultat de décodage tardif sans l’afficher. Les commandes de conduite restent synchrones. Pour le diagnostic, lire `snapshot().model` (format, durée de chargement en ms hors première image, nombre de pivots, rotation du premier pivot en radians, triangles et appels de dessin de la scène).

Lancer `node tests/e2e/glb.js` avec TEST_URL pointant sur le serveur et CHROMIUM sur le navigateur. Le test compare le repli forcé aux GLB, après quatre images de chauffe et sur seize images de rotation. Il vérifie également les changements rapides, les roues en déplacement et la libération. Définir SHOTS pour sauvegarder les captures. Mesurer sur tablette réelle avant toute extension au reste du garage.

### Décor V7 (trajet Stockholm–Oslo)

`v7.js` ajoute au trajet pilote les surfaces, arbres, fougères, blocs et falaises de `library/v7/`, servis à côté de `public/` (`../library/v7/`). Paramètre d’URL `?v7=off|low|high|ultra` ; sans paramètre, `low` sur appareil modeste, sinon `high`. Le décor V6 reste affiché pendant le chargement et en cas d’échec. Diagnostic : `snapshot().v7` (`profile`, `ready`, `failed`, `bytes`, `files`, `gpuTextures`, `instances` par niveau, `frameP50`, `frameP95`) ; `null` dans les vues de présentation. Le décor V7 ne lit ni n’écrit aucun état de jeu. Pour l’export, ajouter les fichiers utilisés de `library/v7/` à la liste explicite.

