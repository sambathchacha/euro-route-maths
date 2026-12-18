# V7.7 · arrivées immersives et identité régionale

Branche `feature/v7-immersive-arrivals`, partie de `533ccd1` (`feature/v7-european-biomes`). Rien n'est publié. `main`, la configuration Pages et les branches de Codex (V7.6, `feature/v7-europe-integration`) ne sont pas modifiés. Aucun fichier de `js/`, `index.html` ni `css/` n'est touché : pédagogie, sauvegardes, modes de jeu et cartes postales restent inchangés.

## Correctif préalable (commit séparé)

La V7.5 publiée plantait au démarrage de 131 des 202 sens de trajet : l'indice de palette des maisons était négatif dans le secteur situé avant le départ. Le jeu se rabattait alors sur la route 2D classique. Le correctif ramène l'indice modulo 60, sans changer les teintes. Balayage des 202 sens après correctif : 0 échec.

## Six gabarits (`travel-world/arrivals/templates.mjs`)

Les gabarits sont des données pures, testées sous Node. Le moteur urbain les dessine avec ses primitives existantes : lots de la bibliothèque V7.4, mobilier instancié, emplacements d'arbres et de voitures, bandes de sol. Le moteur n'est pas reconstruit.

| Gabarit | Villes (extrait) | Composition |
|---|---|---|
| Quai historique | Copenhague, Amsterdam, Hambourg, Bordeaux | eau, bateaux, bollards, pont au loin, façades étroites |
| Boulevard maritime | Nice, Marseille, Barcelone, Naples | promenade, plage, palmiers et massifs, voiliers, hôtels, terrasses |
| Place monumentale | Paris, Milan, Rome, Berlin | place décalée, parterres, mail de platanes, arc, dôme ou colonne hors de l'axe |
| Quartier contemporain | Oslo, Francfort, Munich, Luxembourg | esplanade, bassin miroir, pavillon vitré, jardins, tours au loin |
| Centre historique | Strasbourg, Prague, Vienne, Dijon | maisons serrées à hauts toits, place irrégulière, fontaine, clocher hors de l'axe |
| Panorama naturel | Genève, Zurich, Annecy, Grenoble | prairies, lac, belvédère, chalets épars, conifères |

Les 60 villes ont un gabarit. Les villes sans entrée explicite en reçoivent un selon leur région, l'eau et le nombre d'étages.

Règles vérifiées par `arrivals/arrivals.test.mjs` :
- la route continue 190 m après l'arrivée, avec ses pointillés ;
- aucun bâtiment à moins de 7,3 m de l'axe, ni objet sur la chaussée, ni panneau ;
- aucun bâtiment sur l'eau ;
- les deux côtés de la route sont asymétriques ;
- les rangées présentent des lacunes ;
- au plus 26 bâtiments et 120 objets par composition, de façon déterministe.

Le sol au-delà de l'arrivée est une dalle sous le quartier et une prairie au-delà de 50 m : il n'y a plus de grande surface bétonnée nue.

## Séquence d'arrivée (`arrivals/cinematic.mjs`, 5 s)

1. La voiture repart doucement de sa voie et se range dans une baie d'arrêt à droite. La baie est une encoche d'asphalte bordée dans le trottoir.
2. La caméra suit la voiture, puis s'élève en arc derrière elle et pivote vers le point de vue de la composition : monument, quai, lac ou clocher.
3. Le nom de la ville s'affiche dans l'interface (« Bienvenue à Nice ! »), avec le nom local et le drapeau, suivi de confettis brefs. Avec `prefers-reduced-motion`, les confettis sont retirés et le nom s'affiche plus tôt.
4. On peut passer la séquence à tout moment :
   - bouton « Passer ⏭ » (56 × 48 px) ;
   - touches Échap, Entrée ou Espace ;
   - bouton « Passer » existant du jeu.

   La séquence s'arrête alors en moins de 0,5 s, et l'incrustation est retirée à la fin, au trajet suivant et à la fermeture.
5. La carte postale existante suit, comme avant, sans changement de `js/`.

`s` reste sur la destination : la progression, les validations et les sauvegardes ne voient aucune différence. Les trajets sans ville composée (Alsace, à pied, à vélo, rendu V6) gardent l'arrivée d'origine (1,35 s).

## Identité régionale et ressources attendues

- **Déjà réutilisé :** palettes, gabarits et pavage régionaux (V7.5), drapeaux nationaux sur mâts, mobilier existant (lampadaires, bancs, fontaines), quais et places.
- **Emplacements prévus pour Gemini, sans téléchargement :**
  - essences `palm`, `stonepine`, `cypress` et `olive` (`trees[].species`) ;
  - façades `facade: "halftimber"` (Strasbourg, Prague…).

  En attendant les modèles, `FALLBACK` dessine les silhouettes V7 existantes (peuplier, pin, cyprès, olivier), via `urban/props.mjs`. Pour intégrer un modèle, il suffit de lire `species` ou `facade`, sans changer les compositions.

## Finitions

- **Brouillard urbain :** il commence plus loin en ville et à l'arrivée (`atmosphere/index.mjs`, `light.clear`). Son début reste toujours en deçà de sa limite lointaine.
- **Ombres de contact :** un liseré sombre entoure les bâtiments et le pied des arbres de l'arrivée, sans appel de dessin en plus.
- **Surfaces :** parterres, massifs, jardins et pelouses découpent les places et esplanades.

## Mesures (SwiftShader, 1280 × 720, appels de dessin maximum pendant l'arrivée)

| Profil | Avant (V7.5) | Après (V7.7) | Plafond du trajet V7.5 |
|---|---|---|---|
| Low | 47–54 appels, 78 k triangles | 39–53 appels, 120–146 k triangles | 121 appels, 162 k triangles |
| High | 76–89 appels, 189–236 k triangles | 65–84 appels, 219–340 k triangles | 197 appels, 330 k triangles |
| Ultra | 80–93 appels, 202–248 k triangles | 69–92 appels, 232–361 k triangles | 216 appels, 389 k triangles |

0 erreur de console. Résultats des tests :
- suites `travel-world` : 64 tests réussis ;
- `npm test` : 157 réussis ;
- e2e `travel` et `balade`, sélecteur de graphismes : réussis ;
- contrôle « Passer » : bouton, Échap et Entrée réussis ;
- balayage des 202 sens (Europe et France, Ultra) jusqu'à l'arrivée passée : 0 échec, 0 erreur.

## Captures

Le dossier `captures/` contient une planche par gabarit (`avant-apres-*.jpg`) : avant (V7.5) en haut à gauche, puis après (V7.7) : l'arrêt, la séquence et le plan final. `sequence-nice.jpg` montre l'incrustation pendant la séquence.

## Intégration avec la V7.6

Les points de contact sont les suivants :
- `urban/index.mjs` : `options.arrival`, `drawArrival` et l'accesseur `arrival` ;
- `urban/pilot.mjs` : `arrivalScene` et une option ajoutée à `mountCity`, hors des blocs `cityOptions` et `urbanCity` modifiés par Codex ;
- `urban/props.mjs` : `species` ;
- `main.js` : quatre blocs courts (route et sol au-delà de 1500, pose de la voiture et grue, `arrive`).

L'atlas, `plan.mjs`, `biomes/route.mjs` et `multilane/` ne sont pas modifiés.

## Limites

- **Façades à colombages :** la bibliothèque n'en contient pas. Le champ `facade` est posé mais n'a pas encore d'effet visuel.
- **Palmiers :** ils restent des peupliers étroits tant que le modèle manque.
- **Cadrage final :** dans les rues étroites (Strasbourg), une façade peut occuper le bord de l'image.
- **Départ :** il garde le parvis V7.4.1, qui reste derrière la caméra.
