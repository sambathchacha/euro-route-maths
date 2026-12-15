# Travel World 0.2 — contrat d’intégration

## Chargement

Charger uniquement `public/travel.js` comme script classique. Il contient Three.js et expose la fabrique synchrone `TravelWorld.createTravelWorld(canvas)`. Avec un bundler, on peut aussi importer `createTravelWorld` depuis `main.js`. Aucun démarrage automatique dans le moteur. Réserver un canvas par instance, avec une largeur et une hauteur CSS explicites. Le moteur adapte son tampon au conteneur via ResizeObserver. WebGL 2 requis. Si la création échoue, garder le parcours SVG du jeu principal.

Le fichier `public/demo.js` est un exemple d’hôte autonome. Il gère les questions fictives, les réponses, les indices, les boutons, le GPS et la célébration. Ne pas le charger dans Euro-Route Maths. Aucun accès aux sauvegardes. Les noms de villes, le nombre de haltes et le déroulé appartiennent à l’hôte. En 0.2, le décor reste le même tronçon alsacien pour toutes les distances.

## Exemple d’adaptateur à écrire côté hôte

```js
async function voyage(canvas, presenterEtAttendreValidation, signal) {
  if (signal.aborted) return;
  const monde = TravelWorld.createTravelWorld(canvas);
  const quitter = () => monde.dispose();
  signal.addEventListener("abort", quitter, { once: true });
  try {
    monde.startJourney(220);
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
| `resume()` | Reprend une animation suspendue. Après une halte terminée, appeler **driveToCheckpoint** avec une nouvelle cible. |
| `skip()` | Termine immédiatement l’animation active, même en pause. Résout sa promesse avec `completed`. Aucun effet à l’arrêt. |
| `setVehicle(id)` | Change à chaud la variante du modèle. `city` est rouge, `sport` est bleue avec aileron. Prévoir une correspondance des identifiants du garage côté hôte. |
| `arrive(seconds = 1.35)` | Après un arrêt à 1, anime la caméra autour de la voiture puis passe à `arrived`. Renvoie une promesse. Aucun écran de récompense dans le moteur. |
| `snapshot()` | Copie synchrone de l’état, sans effet de bord. |
| `dispose()` | Terminal et répétable. Annule les animations, détache les observateurs et libère géométries, matériaux, textures et renderer. L’hôte retire ses propres écouteurs et son canvas puis abandonne la référence à l’instance. |

Les deux animations renvoient `Promise<"completed" | "cancelled">`. Les durées sont en secondes finies strictement positives. Une remise à zéro ou une destruction règle la promesse active avec `cancelled`. Les autres commandes renvoient undefined, sauf snapshot. Une entrée invalide lève synchroniquement RangeError. Les commandes incompatibles avec l’état lèvent Error. Une seule animation à la fois. Après destruction, seuls snapshot et dispose restent utilisables. Ne jamais ignorer une annulation. Invalider aussi les callbacks pédagogiques tardifs lorsque l’utilisateur quitte ou relance une partie.

## Télémétrie

Lire snapshot pendant l’animation avec requestAnimationFrame et une dernière fois à la résolution de la promesse. Aucun événement global émis.

| Champ | Sens |
|---|---|
| state | idle, ready, driving, paused, stopped, arriving, arrived ou disposed |
| progress | Fraction visuelle de 0 à 1, indépendante des acquis |
| remainingKm | Distance restante arrondie au kilomètre supérieur |
| fuel | Pourcentage illustratif de 100 à 32, sans panne |
| turn | Variation du cap en radians à 38 unités de scène, positive à gauche |
| vehicle | city ou sport |

Les animations ne bouclent pas pendant un exercice. Un redimensionnement ou un changement de véhicule peut redessiner une image fixe. Pour éviter une double consommation de ressources, quitter le moteur lors du retour au menu.
