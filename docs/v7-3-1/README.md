# V7.3.1 · finitions des paysages et sélecteur graphique

Branche `feature/v7-3-1-finitions`, depuis `defe923` (V7.3). Démo publiée : source `b27974d`, Pages `c2af2c5`. [Avant / après](CAPTURES.md) · [Module paysage](../../travel-world/landscape/README.md)

## Corrections

- **Touffes d'herbe** : gerbes évasées (base resserrée, sommet élargi), silhouette en dôme qui efface les bords de la fenêtre de texture, pied assombri, une touffe sur deux en miroir. Plus de panneaux rectangulaires.
- **Végétation désaturée** : saturation 0,84 sur l'herbe, les sols, la pelouse des abords et le feuillage (`saturation` du biome).
- **Collines** : le quadrillage venait de la couche de roche (texture très contrastée) sur les pentes raides ; elle s'efface au loin. Le relief V7 s'efface aussi au loin, et le sol lointain est relu à une échelle plus large avec une teinte lente.
- **Traces de roulement** : 45 % de l'assombrissement et de la brillance V7.2 (`road.tracks`).
- **Lointain délavé** : brouillard progressif (exposant 1,6) sur le sol et le feuillage, complet à sa limite (pas de bord ni d'arbre qui disparaît d'un coup) ; brouillard du sol teinté à 45 % vers le voile des crêtes.
- **Roseaux** : vérifiés, aucune correction nécessaire. 200 tiges vers Oslo et 183 vers Stockholm, toutes dans 5 à 52 cm d'eau.
- **Sélecteur graphique** : Paramètres → Graphismes : Automatique, Low, High, Ultra. Groupe de boutons radio (clic, toucher, flèches), boutons de 56 px de haut, choix mémorisé localement (`euroRouteMaths.graphics`, hors sauvegarde et code de transfert), appliqué au prochain trajet. Valeur inconnue → Automatique. `?v7=` reste prioritaire pour les essais ; `?v7=off`, `?multilane=off` et `?landscape=off` inchangés.

Toutes les corrections visuelles passent par le paysage V7.3 : avec `?landscape=off`, le rendu reste celui de la V7.2.

## Mesures (1280 × 720, SwiftShader, maximum sur le trajet, V7.3 → V7.3.1)

| Profil (plafond) | Appels Stockholm / Oslo | Triangles | Mémoire GPU | Réseau |
|---|---|---|---|---|
| Low (120) | 111/119 → 111/119 | 97,6 k | 66,5 Mio | 3,57 Mio |
| High (190) | 175/177 → 175/177 | 175 k / 183 k | 128 Mio | 5,79 Mio |
| Ultra (280) | 186/178 → 185/178 | 183 k / 200 k | 229 Mio | 8,67 Mio |

Aucune ressource ajoutée. Coût en plus : quelques instructions de nuanceur et une lecture de texture au loin (aucune en Low).

## Recette

- 157 tests Node ; routes, road-realism, multivoie et paysage : 27 tests réussis.
- Navigateur : travel, balade, creative, fuel, journey-map, menus, atlas, parking-mobile et mobility réussies. continuity réussie en relance isolée (délai de toucher dépassé sous charge en parallèle).
- Sélecteur : 1280 et 390 px, clavier, rechargement, profil effectif du trajet suivant, priorité de `?v7=`, 0 erreur.
- ×10 en High et Ultra dans les deux sens, 0 erreur.
- `?landscape=off` contre V7.2 : écart moyen 0,01 à 0,8 niveau de gris (pluie et eau animées).
- Export de démo local (`v-2e2f10d`) : 121 fichiers V7, 0 erreur HTTP ni de page en off, low, high et ultra, sélecteur vérifié dans la démo. L'export réécrit maintenant aussi la clé du bundle en `euroRouteMathsDemo.graphics` (stockage isolé de la démo).

## Limites

- Mesures et captures sous SwiftShader seulement ; aucun essai sur PC ni sur téléphone physique.
- En Automatique, l'Ultra n'est jamais choisi ; un appareil modeste réglé sur Ultra peut ralentir.
- Défauts antérieurs inchangés : panneau bleu près du portail du tunnel, culée plate à Askim, reflet blanc sur chaussée mouillée.
