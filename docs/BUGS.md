# Anomalies et risques au gel

[État de référence](STATUS.md) · [Ordre de reprise](ROADMAP.md)

## V6.5.1 publiée (`7c80cad`, démo `19051c2`) : décor absent sur PC — clos, corrigé en V6.5.2 (`34ec660`, démo `278f68d`)

**Clôture (17 décembre).** V6.5.2 validée par le propriétaire sur PC et Galaxy S24+. Cause réelle : débit très faible du partage de connexion (environ 200 kb/s), sous lequel les GLB du trafic passaient avant les textures du décor ; en Wi-Fi, toutes les ressources graphiques se chargent immédiatement. Le chargement prioritaire des textures du décor (trafic GLB après la fin du `LoadingManager` de `nordic.js`) est conservé.

**Correction V6.5.2 (hypothèse 1 retenue).** Les 23 textures du décor nordique passent par un `LoadingManager` dédié (`nordic.js`) ; `traffic()` (`roadside.js`) ne lance `loadPilotFleet()` qu’une fois ce gestionnaire inactif (succès ou échec), déclenché par événement donc aussi voiture arrêtée à une question. Véhicules, emplacements et repli inchangés.
- Reproduction locale en HTTP/2 réel (serveur TLS h2, proxy TCP à 150 Ko/s et 120 ms, cache désactivé, Chromium headless) : V6.5.1 — les 6 GLB (fetch, priorité haute) partent avec les WebP et finissent en premier (≈2,3–4,6 s), les WebP n’arrivent qu’après 15,1–16,7 s ; V6.5.2 — les WebP finissent en 7,7–13,9 s, puis les GLB partent 2 ms après la dernière image. Sans limitation (h2 local), tout finit en moins d’une seconde dans les trois versions. Le blocage *définitif* vu sur Chrome Windows n’est pas reproduit ici : la cause est confirmée comme concurrence de priorité, pas l’état « Pending » sans fin.
- Tests : 157 unitaires, `routes.test.mjs`, e2e `travel creative fuel continuity mobility journey-map atlas fleet glb` réussis ; captures en conduite (décor texturé et six GLB visibles). `run.js` : 29 suites historiques sur 34 en échec (TimeoutError, sélecteurs 2D antérieurs au voyage 3D) ; les 18 premières donnent le même résultat sur `a364839` (préexistant). Non rejouées sur la base, à la demande du propriétaire : les 16 dernières (`pc` à `ovmap`, sans rapport avec le chargement 3D).
- Risques résiduels : sur réseau lent, véhicules du trafic dessinés (repli) jusqu’à la fin des textures du décor ; une texture du décor demandée plus tard (village, littoral) peut encore partir en même temps que les GLB ; à la reprise en milieu de trajet, l’ordre dépend des secteurs construits.


**Symptôme (Chrome Windows, propriétaire, 17 décembre).** Sur tout Stockholm–Oslo (435 → 19 km), arbres, végétation, textures du terrain, maisons, eau et berges absents ; les six véhicules GLB du trafic sont visibles. Persiste en navigation privée, cache désactivé, sans limitation réseau.

**Preuves réseau (DevTools du propriétaire).** Les WebP du décor restent *Pending* plusieurs minutes : `herbe.webp` reçoit `200`, `image/webp`, `Content-Length 78720`, mais *Request isn't finished yet* ; *Queueing* 17,73 s, attente serveur 732 ms ; aperçu vide. Console : seulement l’avertissement CSP `eval` et un champ de formulaire sans `id` (aussi présents avant).

**Écarté.**
- Export et chemins : les fichiers de `v-7c80cad` et `v-5c6f995` sont identiques hormis les six GLB ; tous en HTTP 200 sous `v-7c80cad/…` ; pas de service worker.
- Code : depuis `5c6f995`, seuls `roadside.js` (trafic GLB) et l’appel `moveTraffic(s, journey, conditions)` de `main.js` changent ; décor, matériaux et chargements de textures intacts.
- Repli : une texture manquante laisse les maisons en couleur moyenne ; leur disparition complète n’est donc pas expliquée par le seul échec d’une image (à confirmer à l’écran).
- Reproduction impossible ici : SwiftShader et ANGLE Vulkan, 832×384 et 1920×1080, mode libre avec questions et étapes, démo en ligne ; requêtes en HTTP/1.1 via le proxy de l’environnement, cache désactivé : les 6 GLB et 23 WebP partent ensemble (≈5,7 s après le départ) et finissent en moins d’une seconde.

**Hypothèses restantes, par priorité.**
1. Concurrence introduite par V6.5.1 : au premier image du trajet pilote, `loadPilotFleet()` (`roadside.js`) lance six `GLTFLoader.loadAsync` (corps lus en flux par `FileLoader`, textures via `ImageBitmapLoader` sur URL `blob:`) en même temps que les 23 `TextureLoader` du décor. En HTTP/2 réel (Fastly), un corps non consommé ou une file saturée pourrait bloquer les flux d’images. Test : différer le chargement du trafic jusqu’à la fin des textures du décor (ou le désactiver par un paramètre de diagnostic) et comparer.
2. Fil principal saturé pendant le chargement (analyse des GLB, création des ImageBitmap, compilation des matériaux) retardant la réception des corps d’images ; à mesurer avec l’onglet Performance.
3. Comportement propre au réseau du PC (HTTP/2/HTTP/3, extension, antivirus inspectant les flux) : vérifier la colonne *Protocol*, un autre navigateur, puis la V6.4 sur le même PC.

**Prochaine mission (correction).** Sur `feature/integration-3d-pedagogie` uniquement : reproduire en HTTP/2 (serveur local h2 ou démo) avec réseau lent et cache vide ; comparer `5c6f995` et `7c80cad` ; confirmer la cause par un essai à chargement du trafic différé ; corriger uniquement ce point (garder les véhicules) ; tester l’export avec `publish.sh --check` servi en conditions proches de Pages ; aucune publication sans autorisation. Crédits Fab corrigés en attente de publication : `79c15f2`, `d98c58f`.

## Fusion pédagogique résolue sur la branche d’intégration

Fusion de `c9b080e` sur `49bd4f8`. La station arithmétique partage son échelle avec l’événement de ravitaillement. Seul le récepteur de `fuel.js` crédite le réservoir. Un arrêt de réserve reste distinct des trois exercices. Les statistiques de progression restent suspendues pendant la découverte et en Créatif. Le mode normal retrouve son état et sa séance en quittant le Créatif. Le chargement de `formats.js` suit `arith.js` dans le navigateur et les tests. L’export local l’inclut aussi.

### Diagnostic historique avant fusion

Ancêtre commun `6000505344510815f1c5b4ab2c465a1215ed1f88`. La comparaison de cet ancêtre à `f828544` couvre 28 chemins (+1711, −106). Simulation sans modifier l’index ni les branches par `git merge-tree --write-tree 4bbc0dc f828544`. Sortie 1 attendue, quatre fichiers en conflit, neuf blocs.

| Chemin | Blocs | À réconcilier après dégel |
|---|---:|---|
| js/app.js | 6 | Rendu des questions, session et Créatif, répétitions, réservoir, statistiques du Mentor et validation avec sessionRecord. Garder une seule validation et un seul crédit de carburant. |
| css/style.css | 1 | Mentor sur petit écran et styles des scènes. Vérifier contraste et débordements. |
| tests/e2e/helpers.js | 1 | Saisie, remplissage et fonctions exportées. Conserver les deux parcours de test. |
| tests/helpers/load-game.js | 1 | Charger fuel.js et formats.js dans l’ordre réel du navigateur. |

Même après résolution, contrôler les changements automatiques dans index.html, le stockage et js/soundEngine.js. Le nouvel appel à js/formats.js n’est pas couvert par la liste explicite de travel-world/export-demo.py. L’ajouter lors de l’intégration avant de contrôler l’export. Ne pas supprimer la vérification des fichiers autorisés.

## P1 · Écart visible en ligne

**Mini-carte historique** — sur la démo, commencer Stockholm → Oslo et observer la vue du trajet à l’exercice. La condition excluant le mode mini, les styles limités à #map et la reconstruction après garage contournaient l’atlas. Corrigé dans `4bbc0dc` avec projection commune, ERM.Atlas.connect et conservation du cadrage pendant l’étape. Test de non-régression dans tests/e2e/journey-map.js. Publication en attente.

## P1 · Risques de données à tester

- Une écriture locale refusée ou hors quota peut échouer silencieusement. Tester stockage bloqué, sauvegarde ancienne sans m et schéma futur sur profils jetables. Une reprise par code ne restaure pas l’historique complet.
- Les deux URL Pages sous sambathchacha.github.io partagent la même origine. Le chemin du dépôt n’isole pas localStorage. Vérifier les clés avant tout essai avec un vrai profil. Utiliser des contextes vierges. La protection arithmétique du Mentor est un contrôle parental local.
- Le crédit unique, la capacité, la séquence, la double validation et le retour du Créatif sont couverts par les tests de fusion. Recontrôler le rendu et les interactions tactiles sur tablette réelle avant publication.

## P2 · Cohérence et maintenance

- Seule divergence relevée en régénérant travel-world/catalog.json dans un dossier temporaire avec catalog.cjs depuis js/europeData.js — Copenhague (longitude, latitude) vaut (12.57, 55.68) dans le catalogue et (12.565, 55.676) dans le jeu. Régénérer puis reconstruire et tester ensemble après autorisation.
- js/app.js centralise de nombreuses responsabilités. Limiter les modifications simultanées aux mêmes fonctions. Les captures historiques à la racine peuvent être modifiées par certains tests. Vérifier git status avant et après, sans effacer les fichiers.
- Le README historique ne suffit plus pour démarrer la version intégrée. Suivre [PROJECT](PROJECT.md). Les outils de génération du relief et certaines provenances restent à documenter dans [ASSETS](ASSETS.md).

Correctifs déjà publiés, dont le contraste Mentor et la station verticale, référencés dans [CHANGELOG](CHANGELOG.md). Leur présence dans l’export ne garantit pas chaque combinaison de navigateur et de taille d’écran.
