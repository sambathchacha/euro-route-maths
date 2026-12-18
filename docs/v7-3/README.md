# V7.3 · réalisme des paysages naturels (Stockholm ↔ Oslo)

Branche `feature/v7-natural-landscape`, depuis `15645e3` (V7.2). Démo publiée : source `a9e6fe7`, Pages `1ec3dc9`. [Avant / après](CAPTURES.md) · [Module et biome](../../travel-world/landscape/README.md)

## Ce qui change

- **Horizon** : les arbres lointains et les imposteurs ne virent plus au blanc. Le brouillard du feuillage prend une teinte de crête (`veil`) et ce qui dépasse la portée du brouillard n'est plus dessiné.
- **Nuit** : herbe, touffes, fleurs, gravier, roseaux et prairie suivent une seule luminosité de biome (obscurité, nuages, abri).
- **Lacs** : rives irrégulières (baies superposées) ; roseaux plantés sur le fond, jamais au-delà de 0,7 m d'eau.
- **Ombres de contact** : silhouette de carrosserie et de roues sous le joueur et le trafic.
- **Sols** : mélange herbe, herbe sèche, terre sous les arbres et en forêt, roche sur les pentes et en affleurements, assombrissement sous la pluie ; second échantillon tourné de l'herbe contre la répétition. Low garde le mélange sans le second échantillon.
- **Herbe 3D** (High, Ultra) : touffes instanciées par cellules de 2 m recyclées, au bord de la route et sur le terre-plein central à glissière. Rien en Low ni quand la qualité adaptative descend sous 0,7.
- **Lisières** : buissons, fougères et petites pierres entre la route et la forêt.
- **Relief** : replats et plis au-delà de 16 m de la route, effacés près du viaduc et des échangeurs ; affleurements rocheux en amas de blocs enfoncés au lieu d'une dalle posée.
- **Biome déclaratif** : `SCANDINAVIA` seul. Les nouveaux placements ont leurs propres tirages : avec `?landscape=off`, le décor V7.2 est inchangé.

## Mesures (1280 × 720, SwiftShader, maximum sur le trajet)

| Profil (plafond d'appels) | Appels V7.2 → V7.3 | Triangles V7.3 | Mémoire GPU estimée | Réseau |
|---|---|---|---|---|
| Low (120) | 113/118 → 111/119 | 97,6 k | 64,8 → 66,5 Mio | 3,54 → 3,56 Mio, 66 → 68 fichiers |
| High (190) | 175/176 → 175/177 | 175 k / 183 k | 124 → 128 Mio | 5,68 → 5,79 Mio |
| Ultra (280) | 185/177 → 186/178 | 183 k / 200 k | 225 → 229 Mio | 8,56 → 8,67 Mio |

Les deux fichiers ajoutés sont `grass_ground` 256 et 512, déjà dans la bibliothèque V7 : aucune ressource téléchargée. Touffes d'herbe : environ 120 à 320 en High, 1 200 en Ultra. Temps de rendu SwiftShader non représentatifs (rendu logiciel) ; aucun essai sur téléphone physique.

## Recette

- 157 tests Node ; routes, road-realism, multivoie et paysage : 27 tests réussis.
- Navigateur : travel, balade, creative, fuel, continuity, journey-map, menus, atlas, parking-mobile et mobility réussies.
- ×10 en High et Ultra dans les deux sens, 0 erreur ; paysage actif sur chaque trajet.
- `?v7=off`, `?multilane=off` et `?landscape=off` vérifiés. Écart moyen `landscape=off` contre le bundle V7.2 : 0 à 0,8 niveau de gris, dû à la pluie et à l'eau.
- Export de démo local : 121 fichiers V7, 0 erreur HTTP ni de page en off, low, high et ultra.

## Défauts restants

- Panneau bleu près du portail du tunnel (vers 800), culée plate à Askim et reflet blanc sur la chaussée mouillée vers 1 056 et 1 180 : déjà présents en V7.2.
- Low : variation de sol discrète, sans herbe 3D.
- Le sol enrichi apparaît quelques instants après le départ, une fois les textures chargées.
- Performances à confirmer sur PC et S24+.
