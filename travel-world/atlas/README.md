# Atlas V7.6 · contrat de données pour V7.5

Base b974b96. Vérification croisée avec le contrat de Claude à 10d7ca5. Aucun appel de rendu, import automatique dans le jeu ou changement de comportement.

| Carte | Destinations | Connexions | Sens possibles | Usage |
|---|---:|---:|---:|---|
| europe | 39/39 | 60/60 | 120 | voiture |
| france | 29/29 | 41/41 | 82 | voiture |
| alsace | 11/11 | 16/16 | 32 | local, garder le rendu actuel |
| Total | 79/79 | 117/117 | 234 | 22 codes pays |

70 identifiants distincts dont 60 routiers. 115 fiches de corridor pour 117 connexions, Strasbourg–Kehl et Marseille–Nice étant partagées. Toujours passer la carte, même pour ces deux paires. Le code pays fait foi pour le regroupement, le champ country conserve le libellé original (dont Alsace).

## Lecture depuis travel-world

```js
import { route, city } from './atlas/index.mjs'
const data = route({map:'europe', from:'londres', to:'paris'})
const profile = city('france', 'lyon')
```

- Requête inconnue → null. Garder les contrôles isV7Route de Claude, les options de repli, les trajets locaux et le pilote E18 prioritaire. Dans partRegions, utiliser data?.parts si disponible, sinon conserver le calcul actuel. Les sept identifiants correspondent à REGION_IDS. Aucun import de la branche parallèle pendant l’exécution.
- source reprend la connexion du jeu dans son ordre original, y compris km, roads, euro, path et les ouvrages éventuels. Ne jamais substituer la longueur de scène aux distances pédagogiques. Les champs departure, arrival, parts et sectors suivent déjà le sens demandé. Ne pas appliquer un second miroir.
- sectors contient 15 tranches de 100 unités. parts donne leurs biomes, blend la demi-largeur de fondu (60 unités). Interpoler les altitudes indicatives des centres de tranche, en atténuant les pentes selon le moteur. vegetation et agriculture sont des indications artistiques. water et landscape décrivent le corridor entier. null indique un repère non renseigné.
- road accepte 1x1, 2x2, 2x3 et 2+1 (1+2 au retour). Lisser les raccordements dans le moteur. side vaut left ou right. Sur les tranches rail, ferry et local, road et side valent null. Ne pas y générer de trafic routier. Les transferts sont des indications visuelles sans nouvel arrêt jouable. works donne les ouvrages proposés par tranche, à arbitrer après les réservations du jeu.
- Chaque ville possède un biome region et une palette complémentaire. style est une famille de composition interne à cet atlas. Garder les clés de matériaux de Claude. Les zones sont mesurées depuis le centre (distance s au départ, 1500 − s à l’arrivée). Z4 centre, Z3 résidentiel, Z2 commerce et industrie, Z1 périphérie. Les listes templates utilisent le catalogue existant. M2 reste réservé au service pédagogique. reserved donne une emprise longitudinale indicative et un côté local (−1 à gauche en sortant du centre). Inverser le côté à l’arrivée. Les activités, chaussées et exclusions du moteur restent prioritaires.

## Provenance et maintenance

Vérifié dans le jeu : network.json provient de js/europeData.js. Les sommets, arêtes et km sont également comparés à travel-world/catalog.json. Les noms de monuments et ouvrages source=game sont ceux du jeu. Aucune vérification topographique indépendante. Aucune donnée OSM, tuile, ressource ou base externe importée.

Les fiches de cities.mjs et corridors.mjs sont des propositions scénographiques, y compris les positions des ouvrages nommés, l’altitude, les variantes de voies, les cultures et les réserves. Les codes N T C M A S O désignent respectivement Scandinavie, tempéré, central, méditerranéen, alpin, steppe et atlantique. Les trois caractères de voies décrivent les tiers successifs (1, 2, 3, + ou point pour les parcours locaux). Les deux premiers et derniers secteurs reprennent le biome urbain. Les ouvrages sans position spécifique utilisent les indices 5 et 8. Ne pas utiliser pour la navigation.

Depuis ce dossier, sous Node 22.12+ :

```sh
node inventory.mjs
node --test atlas.test.mjs
# Avec le commit V7.5 de confiance disponible dans Git
BIOMES_REF=10d7ca5 node --test atlas.test.mjs
```

Après ajout d’une destination dans le jeu, régénérer network.json, compléter les identités et corridors puis contrôler les deux catalogues. Le contrôle facultatif lit les régions et exécute uniquement le catalogue déclaratif cities.mjs du commit indiqué. Résultats de livraison : 6/6 contrôles atlas avec V7.5 et 157/157 tests du jeu. Compatibilité des données vérifiée sans intégration graphique.
