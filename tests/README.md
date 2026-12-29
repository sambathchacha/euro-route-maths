# Tests d'Euro-Route Maths

Les tests ne font pas partie du jeu : `index.html` s'ouvre sans rien installer. Ils servent à protéger le comportement existant
pendant l'évolution pédagogique (voir le plan en six étapes).

## Tests rapides (Node ≥ 20, aucune dépendance)

```bash
npm test          # ou : node --test tests/*.test.js
```

| Fichier | Rôle |
|---|---|
| `transfer-code.test.js` | Codes de transfert à 6 caractères : mêmes codes qu'avant pour 210 états, anciens codes (6, 9, 12 caractères) toujours lus, codes invalides refusés |
| `generators.test.js` | Bornes pédagogiques CE1 de tous les générateurs, consignes de moins de 10 mots, instantané de référence des questions |
| `state.test.js` | Chargement et enregistrement de la sauvegarde (v1, v2, v3, données abîmées, **champs inconnus conservés**) |

Le jeu est chargé dans un contexte Node isolé (`tests/helpers/load-game.js`) avec un faux document : seuls la logique, l'état et les
générateurs sont testés ici. Le tirage aléatoire est fixé (`seededRandom`) pour des résultats reproductibles.

## Références (`tests/fixtures/`)

Elles décrivent le comportement **actuel**. Quand un comportement change *volontairement* (par exemple un nouveau générateur),
on régénère la référence concernée et on le dit dans le message du commit :

```bash
npm run test:capture
```

## Parcours dans le navigateur (Playwright, facultatif)

```bash
npm run test:e2e              # toutes les suites
node tests/e2e/run.js pg2 fs2 # seulement certaines suites
```

Prérequis : `playwright` et son Chromium (`npm i -D playwright && npx playwright install chromium`). Les suites vérifient le jeu complet
au clic et au clavier, la station, le péage, les véhicules, les cartes, sur ordinateur, tablette et téléphone, et l'absence d'erreur
dans la console. Les captures d'écran vont dans un dossier temporaire.

## Points connus (comportement actuel, non corrigés en phase 0)

- Station et péage : la bande du cockpit est fixe, sur toute la largeur. Sur tablette en portrait, le bas du plateau de paiement
  (« Ton paiement », Effacer) passe sous cette bande tant qu'on ne défile pas. La page réserve la place pour l'atteindre en défilant.
  Les suites de navigateur ne contrôlent donc le recouvrement que pour le parking.
- Un double toucher rapide sur une voie déjà sélectionnée valide deux fois la même réponse (deux erreurs comptées si elle est fausse).
