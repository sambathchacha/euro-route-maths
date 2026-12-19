# V9.0 · Tour du monde en avion

Depuis `index.html`, choisir **Libre → Monde → Destination**, saisir « Cambodge », sélectionner Phnom Penh, choisir un avion et décoller. En vol, **Carte** suspend le voyage et permet de reprendre la route. **Accueil** quitte aussi un défi en le laissant dû. Au retour dans Monde, utiliser **Reprendre le vol**. Créatif dispose de son propre album. Balade libre garde les visites en mémoire uniquement jusqu'à la sortie.

[Menu](menu.jpg) · [Planisphère](carte.jpg) · [Piste](piste.jpg) · [Croisière](croisiere.jpg) · [Calcul](defi.jpg) · [Carte postale](arrivee.jpg) · [Téléphone](mobile.jpg) · [Portrait](defi-mobile.jpg) · [Paysage](paysage.jpg)

## Contrat et limites

- `air/` contient le code source. Le calculateur et les deux JSON proviennent du kit. Les 195 points sont des destinations imaginaires. Le fond Natural Earth simplifié est indicatif, les repères et les notes restent indépendants des polygones. Voir [provenance et conventions](../../air/SOURCES.md), notamment les capitales en transition à revoir avant diffusion. Les drapeaux locaux sont complétés par des codes ISO. Les avions, pistes et nuages sont procéduraux. Les aéroports sont génériques.
- `js/app.js` charge le script classique `js/world.js` au premier accès. `?world=off` désactive les entrées. Le planisphère et le secours animé en 2D fonctionnent sans WebGL. `?v7=off` force le vol en 2D. La perte de contexte en vol demande une reprise explicite en 2D. Le sélecteur conserve Auto et les profils du jeu.
- `airTravel` v1 est local à chaque sauvegarde V4. Les identifiants `air-XX` restent hors des cartes routières et des codes de transfert. La lecture protège les versions futures. Le trajet routier reste dans `worlds`. La réponse, les statistiques et l'arrêt acquis partent dans une même écriture. L'arrivée clôt le vol avant de créditer les étoiles. Un exercice dû peut être régénéré à la reprise. La durée annoncée à ×1 comprend les deux séquences de 4 s.
- Three.js 0.180.0 est partagé avec le jeu. Le module aérien à la demande pèse 236 009 octets, environ 86 ko avec gzip. Sur Chromium SwiftShader, relevés de `renderer.info.render` pour Alizé, scène aérienne seule, hors interface HTML et fond de carte.

| Profil | DPR maximal | Appels piste / vol | Plafond | Triangles piste / vol |
|---|---:|---:|---:|---:|
| Low | 1 | 7 / 4 | 15 | 15 470 / 1 464 |
| High | 1,5 | 7 / 4 | 25 | 15 496 / 1 490 |
| Ultra | 2 | 7 / 4 | 35 | 15 534 / 1 528 |

Les appels incluent le fond de ciel. Les nuages partagent une texture et un lot instancié. L'avancement et le rendu continu s'arrêtent aux défis, en pause et quand l'onglet est masqué. Ces compteurs ne mesurent pas la fluidité d'un GPU physique. Restent à essayer sur PC modeste et Galaxy S24+ réel, avec écoute des voix système et gestes à deux doigts. La politique de Chromium géré a bloqué `file://`. Les contrôles utilisent HTTP local.

## Reproduire les contrôles

Depuis la racine avec Node 24, Playwright et Chromium disponibles, servir le dépôt avec `python3 -m http.server 3000 --bind 127.0.0.1`. Les scripts compilés sont versionnés. Pour les régénérer, rendre Three 0.180.0 et esbuild 0.28.2 disponibles dans `travel-world/node_modules`, puis exécuter `(cd travel-world && sh build.sh)` et `sh air/build.sh`.

```sh
npm test
node air/check.cjs
node --test air/state.test.mjs
export TEST_URL=http://127.0.0.1:3000/
for suite in world world-3d world-offline creative menus travel
do
  node "tests/e2e/$suite.js" || exit 1
done
sh travel-world/publish.sh --check
```

Le contrôle local produit un dossier temporaire. Le servir sous `/euro-route-maths-demo/` et relancer les trois suites Monde avec `DEMO=1` et `TEST_URL` pointant sur ce préfixe. `SHOTS` peut désigner un dossier existant. `CHROMIUM` permet de choisir l'exécutable.

157 tests du dépôt et 4 tests aériens, 37 830 directions du calculateur. Les parcours testés comprennent Paris–Phnom Penh avec erreur, aide, commande vocale et reprise après deux validations, Phnom Penh–Tokyo en ×10 avec passage aux arrêts, Suva–Apia dans les deux sens, Rome–Vatican, dix balades, le retour à la voiture, les sauvegardes séparées, la bascule des profils et les deux replis WebGL. Les captures proviennent du jeu local en 1440 × 900, 412 × 915 et 915 × 412.
