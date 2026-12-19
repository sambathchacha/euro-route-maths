# État de la branche d’intégration

[Reprise](../AGENTS.md) · [Architecture et commandes](PROJECT.md) · [Écarts et conflits](BUGS.md) · [Suite](ROADMAP.md)

La mission de fusion réunit `49bd4f8` et `c9b080e` sur `feature/integration-3d-pedagogie`. Aucun déploiement. Voir les [décisions de fusion](BUGS.md).

## V7.7 · intégration finale, démo publiée

- Branche `feature/v7-final-integration` : V7.6 et ressources régionales (`26f96c0`), plus arrivées (`f477f50`). [Détails, mesures et captures](v7-7-final/README.md).
- Arbres régionaux GLB chargés à la demande par essence et par profil. Les oliviers sont écartés (modèles défectueux).
- Atlas de façades régionales (Gemini) : diffusion confirmée par le propriétaire le 19 décembre.
- Corrections de placement ; baie d'arrivée adaptée à la circulation à gauche.
- Tests : unitaires, e2e trajet et balade, sélecteur et balayage des 202 sens verts. La suite navigateur historique attend le parcours sans 3D. Elle échoue sur la base, sauf `ovmap`, qui n'y passait qu'à cause du plantage de palette aujourd'hui corrigé ([détail](v7-7-final/README.md#tests)). Démo publiée avec l'accord du propriétaire : source `458c585`, Pages `45696a8` ([historique](CHANGELOG.md)), 497 fichiers servis identiques à l'export. `main` et site officiel inchangés.

## V7.7 · arrivées immersives, non publiée

- Branche `feature/v7-immersive-arrivals` (depuis `533ccd1`). [Gabarits, séquence, mesures et captures](v7-7/README.md).
- Six gabarits d’arrivée pour les 60 villes, route prolongée, sans mur ni panneau dans l’axe ; séquence de 5 s passable (bouton, Échap, Entrée), nom de la ville dans l’interface, carte postale inchangée.
- Correctif V7.5 : 131 des 202 sens de trajet plantaient au départ (indice de palette négatif). La démo publiée V7.5 garde ce défaut jusqu’à une nouvelle publication.
- Tests : 64 + 157 unitaires, e2e travel, balade, sélecteur, balayage 202 sens avec arrivée sans échec. Arrivée : Low ≤ 53, High ≤ 84, Ultra ≤ 92 appels.

## V7.5 · moteur graphique européen, démo publiée

- Branche `feature/v7-european-biomes` (depuis `b974b96`). [Inventaire, profils, mesures et ressources manquantes](v7-5/README.md).
- Sept régions, 60 villes configurées, transitions de biomes sur un même trajet ; décor V7 sur les 101 trajets routiers d’Europe et de France. Stockholm–Oslo inchangé.
- Tests : 59 + 157 unitaires, e2e travel, balade, sélecteur. Budgets max Low 121, High 197, Ultra 217.
- Démo publiée avec l’accord du propriétaire : source `10d7ca5`, Pages `fa9cebe` ([historique](CHANGELOG.md)). 467 fichiers servis identiques à l’export, 0 erreur sur off, low, high et ultra. Site officiel, `main` et branches de Codex inchangés.

## V7.4.1 · finitions et réalisme urbain, démo publiée

- Branche `feature/v7-urban-polish` (depuis `2990b2c`). [Changements, mesures et captures](v7-4-1/README.md).
- Voitures stationnées GLB, arbres V7, trottoirs PBR, mobilier modélisé, parvis d’arrivée, sélecteur graphique en trajet.
- Démo publiée avec l’accord du propriétaire : source `2b55d56`, Pages `5e5165e` ([historique](CHANGELOG.md)). Contrôle HTTP : 467 fichiers identiques à l’export, 0 erreur sur off, low, high et ultra dans les deux sens. Site officiel, `main` et branches de Codex inchangés.

## V7.4 · villes Stockholm ↔ Oslo, démo publiée

- Branche `feature/v7-urban-integration` (`ead3b86`), moteur de Codex et gabarits de Claude. [Résultats](v7-4/README.md).
- Crédits vérifiés avant diffusion. Les atlas Gemini sont diffusés sur confirmation écrite du propriétaire, archivée dans le [registre](../travel-world/library/v74/LICENCES.md).
- Démo publiée avec l’accord du propriétaire : source `ead3b86`, Pages `a1d3c93` ([historique](CHANGELOG.md)). Site officiel et `main` inchangés.

## V7.3.1 · finitions des paysages et sélecteur graphique, démo publiée

- Branche `feature/v7-3-1-finitions`, depuis `defe923`. [Résultats](v7-3-1/README.md) · [Avant / après](v7-3-1/CAPTURES.md).
- Touffes en gerbes, végétation désaturée, quadrillage des collines supprimé, traces de roulement atténuées, lointain moins délavé ; roseaux vérifiés. Paramètres → Graphismes (Automatique, Low, High, Ultra), mémorisé hors sauvegarde.
- Plafonds tenus (Low 119/120, High 177/190, Ultra 185/280). Tests Node, routes, multivoie, paysage et suites navigateur réussis. SwiftShader seulement.
- Démo publiée avec l’accord du propriétaire : source `b27974d`, Pages `c2af2c5` ([historique](CHANGELOG.md)).

## V7.3 · paysages naturels Stockholm ↔ Oslo, démo publiée

- Branche `feature/v7-natural-landscape`, depuis `15645e3`. [Résultats](v7-3/README.md) · [Avant / après](v7-3/CAPTURES.md) · [Module](../travel-world/landscape/README.md).
- Horizon sans arbres blancs, végétation éteinte la nuit, rives irrégulières et roseaux posés au fond, ombres de contact, sols mélangés, herbe 3D en High et Ultra, lisières, relief à replats. Biome déclaratif scandinave. `?landscape=off` rend la V7.2.
- Plafonds tenus (Low 119/120, High 177/190, Ultra 186/280). Tests Node, routes, multivoie, paysage et 10 suites navigateur réussis ; export local vérifié. SwiftShader seulement ; essai PC et S24+ à faire.
- Démo publiée avec l’accord du propriétaire : source `a9e6fe7`, Pages `1ec3dc9` ([historique](CHANGELOG.md)).

## V7.2 · autoroutes Stockholm ↔ Oslo finalisées, démo publiée

- Branche `feature/v7-multilane-integration`, sur `d0e656f`. [Détail et mesures](../travel-world/multilane/INTEGRATION.md).
- Corrections :
  - raccords et marquages aux musoirs ;
  - culées et piles du pont ;
  - prairie du tunnel ;
  - station-service hors des bretelles ;
  - trafic sûr après « Passer la conduite » et à ×10 ;
  - panneaux hors des ouvrages et des arrêts ;
  - Low sous 120 appels.
- 157 tests Node et 22 tests routes et multivoie réussis. Suites navigateur travel, balade, creative, fuel, continuity, journey-map, menus et atlas réussies. `?v7=off` et `?multilane=off` vérifiés.
- Démo publiée avec l’accord du propriétaire : source `162c7e3`, Pages `9b4bc8b` ([historique](CHANGELOG.md)). Mesures sous SwiftShader seulement ; essai S24+ à faire.

## V7 · phase 2 intégrée localement, sans publication

- Base `dd24b1a`, code `2877852`. Stockholm ↔ Oslo uniquement. [Comparaison des 12 scènes](v7-phase2/CAPTURES.md) · [Mesures](v7-phase2/MESURES.md) · [Recette et publication](v7-phase2/README.md).
- Une lumière solaire, une sonde HDR partagée en High et Ultra, ombre proche, cycles et météo du trajet. Chaussée et abords continus, accès, raccord à la rive, textures partagées entre niveaux de détail. Repli par composant.
- 165 tests Node réussis, routes et raccords compris. 13 suites navigateur réussies sur la branche au cours de l’intégration — Balade, travel, creative, fuel, continuity, menus, atlas, journey-map, parking-mobile, mobility, fleet, glb et showroom. Balade et continuity réussies en relance isolée après échec de synchronisation sous charge. `e2e2` non exécuté, échec antérieur documenté.
- Export local vérifié en off, low, high et ultra. Égalité pixel à pixel à position et temps fixes avec la référence off sur Oslo → Stockholm et hors pilote sur Copenhague → Stockholm. Essais de coupure du ciel, de l’asphalte et des GLB V7 réussis. 119 fichiers V7 utilisés sur les trois profils.
- Les plafonds de charge mesurés sont tenus sur l’échantillon à 800 × 450. Temps de rendu au-dessus des objectifs sous SwiftShader, notamment en High et Ultra. La validation physique S24+ de la phase 1 ne couvre pas cette intégration. Refaire les essais soutenus sur PC et S24+ avant toute décision de publication.

## V6.5.3 · Balade libre, publiée sur la démo (`e9bcc84`, Pages `a50156b`)

- Quatrième mode à l’accueil (`#btn-balade`) : carte, départ, arrivée (routes voisines existantes) et véhicule (débloqués par les étoiles ; vélo en Alsace).
- Conduite automatique continue jusqu’à l’arrivée (45 s à 2 min 30 selon la distance) par le moteur existant (`ERM.Travel.drive`, nouveau paramètre facultatif `seconds`). Aucun exercice, aucun arrêt, pas de bouton « Passer la conduite » ; carburant affiché « ∞ ». Trafic, paysages, tunnels, météo et jour/nuit inchangés (même monde 3D).
- Vitesse ×1 (défaut), ×2, ×5, ×10 pendant la balade (publiée : `8ee64f7`, Pages `44fc104`) : `setPace` du monde 3D accélère l’horloge du trajet ; position, roues, décor et trafic suivent la distance parcourue, sans interruption ; arrivée à vitesse normale. Remise à ×1 à chaque trajet ; modes pédagogiques non concernés. Test `balade` étendu (×10 et arrivée), `travel` réussi.
- Pause / Reprendre, « Quitter la balade », bouton Accueil ; à l’arrivée « Nouvelle balade » ou « Accueil ». Étoiles, garage, album, Mentor et carte masqués pendant la balade.
- Progression, étoiles, récompenses et sauvegardes : aucune lecture décisive ni écriture (contrôlé par comparaison du `localStorage` avant/après).
- Tests : 157 unitaires, `routes.test.mjs` ; e2e `balade` (nouveau), `travel creative fuel continuity journey-map menus atlas` réussis. Captures PC, tablette, mobile. `e2e4` attend désormais 4 modes (suite historique déjà en échec, voir [BUGS.md](BUGS.md)).
- Limites : pas d’accès au garage pendant la balade (choix au départ) ; aucun essai sur appareil physique.

## V7.0 · intégration graphique, phase 1 (Stockholm–Oslo), publiée sur la démo (`5c5ea64`, Pages `691d8fb`)

- **Démo :** [V7, profil automatique](https://sambathchacha.github.io/euro-route-maths-demo/) · [`?v7=off` (V6)](https://sambathchacha.github.io/euro-route-maths-demo/?v7=off) · `?v7=low`, `?v7=high`, `?v7=ultra`. Contrôles : [CHANGELOG](CHANGELOG.md). Site officiel et `main` non modifiés.

- **Périmètre :** `travel-world/v7.js` (nouveau) branché sur `main.js` pour le seul trajet pilote Stockholm ↔ Oslo (`isNordicRoute`, deux sens). Réutilise la [bibliothèque V7](../travel-world/library/README.md) telle quelle. Autres routes, accueil et garage : aucune requête V7, rendu identique (0 pixel d’écart, Copenhague–Stockholm).
- **Contenu :** surfaces PBR Grass004 (prairie), Gravel018 (accotement), mossy_rock (roche, tunnel) et détail asphalt_02 sur la chaussée ; pins, sapins et feuillus instanciés (`InstancedMesh`) avec trois niveaux : maillage > 100 px, cartes croisées 25–100 px, imposteur 8 vues < 25 px, hystérésis 15 % ; fougères (4 variantes), blocs et affleurements rocheux (falaises) sur un tirage séparé. Les arbres reprennent exactement le tirage et l’emplacement des sprites V6.
- **Profils :** `low` (Lambert, sans maillage d’arbre, textures réduites), `high` (Standard + HDRI `env_512` atténué selon la lumière), `ultra` (textures doublées par remappage d’URL). Choix automatique : `low` si ≤ 4 cœurs ou ≤ 4 Go, sinon `high` ; `ultra` seulement par `?v7=ultra`. `?v7=off` = rendu V6 exact (vérifié au pixel près contre le bundle `dbc722c`). La baisse de qualité automatique (< 0,7) retire aussi les maillages.
- **Repli :** sprites, sols et décor V6 affichés jusqu’au chargement complet (≈ 1,0–1,4 s après les textures V6), puis secteurs reconstruits. Échec réseau ou décodage : `snapshot().v7.failed`, V6 conservé. Aucune dépendance à Drive.
- **Budgets réels (1280×720, deux sens, 5 points du trajet) :**

| Profil | Transféré | Fichiers | Textures GPU | Triangles max | Appels max | Image p50/p95* |
|---|---:|---:|---:|---:|---:|---:|
| V6 (`off`) | — | — | — | 307,7 k | 189 | 100/133 ms |
| low | 0,63 Mio (plafond 1,6) | 34 | 9,2 Mio | 289 k | 160 | 133/167 ms |
| high | 2,88 Mio (plafond 3,5) | 71 | 46,4 Mio | 315 k | 195 | 283/300 ms |
| ultra | 5,14 Mio (plafond 7) | 71 | 119,5 Mio | 316 k | 179 | 317/367 ms |

  \* SwiftShader (rendu logiciel du conteneur) : valeurs relatives seulement, à remesurer sur PC et S24+ avant publication. Triangles high et ultra sous 420 k/850 k. Écarts : appels high 195/190 au point 0,75 Oslo → Stockholm (V6 : 189 au même endroit) ; en low, la scène de base V6 (289 k, 175 appels) dépasse déjà le plafond 180 k/120 ; V7 low réduit les appels (160).
- **Non-régression :** 157/157 unitaires, `routes.test.mjs`, e2e `balade travel menus creative fuel continuity mobility fleet glb showroom atlas journey-map parking-mobile` réussis (Créatif : retour et rechargement ; carburant : double validation). Aucun changement de pédagogie, de sauvegarde, de clé ni d’ordre des villes et véhicules. `e2e2` échoue (attente de `#arrival`, 5 s) à l’identique avec le bundle d’origine `dbc722c` : échec antérieur, sans lien avec V7.
- **Limites :** silhouettes d’arbres plus fines et plus sombres que les sprites V6 ; feuillage `low` plus sombre (Lambert) ; saut visible au passage V6 → V7 en début de trajet ; bouleau rendu par `tree_small_02` ; coût d’image du profil high non mesuré sur matériel réel ; export de démonstration non modifié (la démo exportée reste en V6 tant que les fichiers ne sont pas ajoutés à sa liste).

## V7.0 · optimisation graphique (bibliothèque hors jeu, moteur non modifié)

- **Résultat :** [bibliothèque V7](../travel-world/library/README.md) dans `travel-world/library/v7/`, 20 ressources, 298 fichiers, 18,1 Mio, [manifeste](../travel-world/library/v7/manifest.json) avec SHA-256, licences, LOD, paliers et replis. Ni moteur ni export modifiés, `main` intact, rien publié. Tests unitaires 157/157 et `routes.test.mjs` passés.
- **Intégrité :** 78/78 maîtres conformes (SHA-256 du rapport, taille, MD5 Poly Haven), 4 ZIP ambientCG lisibles. 33 fichiers lus par Drive ; 45 refusés par le connecteur au-delà de 10 Mo et récupérés depuis les sources après ouverture de `dl.polyhaven.org`, `ambientcg.com` et `acg-download.struffelproductions.com` dans l’environnement.
- **Avant → après (triangles par variante, Mio transférés en profil élevé) :**

| Ressource | Maître | LOD0 | LOD suivants | Élevé |
|---|---:|---:|---|---:|
| `pine_tree_01` (3 var.) | 17,2 M tri · 982 Mo | ≈ 900 + 6 cartes | croisés 8 tri, imposteur | 0,296 |
| `tree_small_02` | 2,06 M · 115 Mo | 711 | croisés, imposteur | 0,263 |
| `fir_sapling_medium` (3 var.) | 1,53 M · 88 Mo | ≈ 400 | croisés, imposteur | 0,308 |
| `boulder_01` | 66 k · 13,5 Mo | 1 367 | 200, croisés, imposteur | 0,228 |
| `rock_face_01` | 20 k · 10,2 Mo | 2 000 | 499, 149, imposteur | 0,225 |
| `concrete_road_barrier` | 61 k · 11,0 Mo | 498 | 160, imposteur | 0,127 |
| `fern_02` (4 var.) | 1,56 k · 3,4 Mo | 600 | 180, croisés, imposteur | 0,207 |
| 10 surfaces PBR 2K | 325 Mo | — | WebP 1024/512/256, ORM | 0,02–0,75 |
| 3 HDRI 2K | 18,8 Mo | — | `.hdr` 512/256, fonds WebP, SH9 | 0,15–0,47 |

- **Budgets (`check-budgets.mjs`, jeu par défaut Scandinavie) :** faible 0,91 Mio · 30 Mio GPU ; élevé 3,36 Mio (route/sol/roche 1,47/1,5, végétation 1,07/1,2, ciel 0,62/0,8, bâtiments 0,19/1,2) · 80 Mio GPU ; ultra 6,55 Mio · 186/192 Mio GPU. Premier affichage au palier faible : 0,91/1 Mio. Tout est conforme.
- **Choix :** une variante par essence par défaut ; textures par profil et par carte (ORM à demi-résolution, accessoires à 512 en élevé, 1024 réservé à la route et au sol) ; cartes d’arbre éclairées par le jeu (albédo + normales courbées) plutôt qu’un éclairage figé ; ciel `env_512` (1024×512 = 1,6 Mio, hors budget) ; pas de KTX2 ni de Meshopt (gain inutile, budgets tenus sans décodeur).
- **Limites et blocages :** pas de Blender (pas de normales cuites ; `boulder_01` simplifié en mode « sloppy »), raccords légers entre cartes d’arbre, pas d’encodeur KTX2 sur la machine, eau, bouleau, nuit et façades toujours manquants. Détail : [README](../travel-world/library/README.md#limites-connues).
- **Suite :** intégration par le chantier 3D (remappage des URI par profil, seuils LOD en pixels, mesures PC et S24+). Ajout des fichiers voulus à la liste d’export uniquement à ce moment.

## V7.0 · collecte graphique (préparation, jeu non modifié)

- **État du projet :** démo publiée `8ee64f7` (V6.5.3 + vitesse de balade, Pages `44fc104`). Branche à `f99da8c` (cible [V7](PLAN_GRAPHIQUE_V7.md), [inventaire](INVENTAIRE_V7.md), `tools/collecte-v7.ps1`). Aucun code de jeu modifié pour V7, rien publié.
- **Collecte :** dossier privé Google Drive `EuroRoute-V7`, 20 références, 2 rapports JSON. Le dernier (`controles-20261218-002405-984.json`) liste 78 fichiers, ≈ 1,51 Gio (dont `pine_tree_01.bin` ≈ 905 Mio). Contrôle par nom et taille : 78/78 présents, tailles conformes. Empreintes SHA-256 non recontrôlées.
- **Incident :** le transfert vers Drive a été interrompu par une actualisation de la page. Un premier contrôle ne trouvait que 55/78 fichiers (23 fichiers « Commun » absents : PNG 2K, HDR, zips ambientCG, `concrete_road_barrier`, `fern_02`). Ils ont été renvoyés ; certains fichiers `fern_02` et `concrete_road_barrier` existent en double dans deux dossiers : garder un seul exemplaire.
- **Manquant :** Ocean Normal Map (export manuel), bouleau (exclu, licence non prouvée ; `tree_small_02` n’en est pas un), HDRI de nuit, kit de façades scandinaves.
- **Inutilisable tel quel (maîtres hors ligne) :** `pine_tree_01` (~17 M triangles), `tree_small_02` (~5 M), `fir_sapling_medium` (~2 M), `boulder_01` (124 k), `concrete_road_barrier` (81 k) ; textures PNG/HDR 2K à convertir ; familles en double (`asphalt_02`/`Asphalt001`, `gravel_road`/`Gravel018`, `grass_ground`/`Grass004`) : en retenir une par famille.
- **Prochaines étapes :** 1) choisir une source par famille et exporter l’eau ; 2) textures WebP 1024 (élevé) / 512 (faible), ORM groupé, KTX2 seulement si la mémoire GPU dépasse le budget ; 3) Blender : décimation + normales cuites, puis gltf-transform (dedup, weld, quantize, resize, webp), Meshopt si gain, pas de Draco ; 4) LOD : barrière 300–500 triangles instanciée, rocher ~1,5 k/300, fougère ~600, conifères 2–3 k → plans croisés → imposteurs (seuils du plan V7) ; profil faible sans maillage d’arbre ; 5) HDRI `kloofendal` préfiltré (~0,4 Mio), `grasslands_sunset` en profil élevé ; 6) manifeste + script de contrôle des budgets ; 7) mesures de référence V6.5.3 sur PC et Galaxy S24+ (plafond ~1,5 M pixels, ≤ 2 téléchargements de décor simultanés, chargement prioritaire `afterDecor` conservé) ; 8) intégration par le chantier 3D, sans dépendance à Drive pendant le jeu.

## État au 17 décembre (reprise)

- Branche `feature/integration-3d-pedagogie`, tête documentée après `d98c58f`. Démo publiée : `8ee64f7` (V6.5.3 avec vitesse, Pages `44fc104`).
- **Clos :** décor du trajet pilote absent sur Chrome PC en V6.5.1 (textures WebP en *Pending* sur partage de connexion à environ 200 kb/s). V6.5.2 validée sur PC et Galaxy S24+ ; chargement prioritaire des textures du décor conservé : [BUGS.md](BUGS.md).
- Crédits Fab (`79c15f2`, `d98c58f`) publiés avec V6.5.2.

## V6.5.1 · trafic modernisé Stockholm–Oslo, publiée sur la démo (`7c80cad`), régression sur PC en cours

- Trajet pilote seul (les deux sens). Les six voitures dessinées du trafic sont remplacées par six véhicules du *Low Poly Cars Pack* (matisosanimation, CC BY) : fourgon, citadine, monospace, berline (voie opposée) ; pick-up, camionnette (même sens). Emplacements, trajectoires, vitesses, ombres de contact et gel à l’arrêt inchangés (`traffic`, `roadside.js`).
- Pack : 21,7 Mo, 6 modèles en 45 variantes de couleur. Ni SUV, ni break, ni camion : le pick-up, le monospace et le fourgon les remplacent. Une variante par modèle (gris, vert, rouge sombre, bleu, blanc ×2).
- Optimisation (`travel-world/extract-traffic.py`) : découpe par emprise, axes et dimensions normalisés (3,9 à 5,2 m, roues à y = 0), maillages soudés et quantifiés, textures 2048² JPEG → 1024² WebP (jantes 256²). 42 à 90 Ko par véhicule, 446 Ko au total ; 1 912 à 4 036 triangles, 16 381 au total.
- Rendu : matériaux Lambert éclairés comme le décor ; une couleur unie = un matériau partagé. Feux posés sur la face réelle à hauteur de phare, allumés de nuit et dans le tunnel. Instanciation inutile : six véhicules distincts, un exemplaire chacun.
- Chargement différé au premier trajet pilote ; voitures dessinées en repli si un fichier manque ; autres trajets inchangés.
- Performances (SwiftShader, départ de Stockholm, 6 mesures chacune) : V6.4 12,5–16,3 i/s, 121–122 appels ; V6.5.1 13,5–16,0 i/s, 117 appels.
- Tests : 157 unitaires, `routes.test.mjs` et e2e 3D réussis ; captures avant/après de jour, sous un pont et de nuit.
- Limites : licence non vérifiée en ligne (Sketchfab et Fab hors du réseau autorisé) ; roues fixes comme avant ; modèles d’époques variées (berline des années 1980) ; aucun essai sur S24+ physique.

## V6.4 · eau, lacs et berges scandinaves, branche d’intégration, sans publication

- Trajet pilote seul (les deux sens), secteurs littoraux (0–300 m et 1200–1500 m). Le sable jaune et l’eau turquoise d’origine restent sur les autres trajets.
- Rive : la prairie descend en pente douce sous un plan d’eau unique (`shoreGround`, `main.js`). Le rivage naît de leur intersection, tracé irrégulier (`shoreline`). Bandes de sable humide, de gravier et d’affleurements rocheux à bords variables (`strip` accepte des bornes fonctions de la distance).
- Raccord : `coastWeight` s’annule sur 30 m aux extrémités voisines d’un autre paysage. Le rivage s’écarte alors en baie, sans décrochement ni coupure droite.
- Eau : bleu-gris semi-opaque, plus claire vers le large ; ondulation par décalage d’une texture partagée ; teinte jour / nuit / pluie via `illuminate.light` (`climate.js`, hors de l’état public). Aucun reflet calculé.
- Roseaux : 3 ou 4 bouquets par secteur, plans croisés au ras de l’eau, fusionnés par secteur. Bateaux conservés, posés au niveau de l’eau.
- Matériaux partagés et chargés au premier littoral (`shoreMaterials`, `nordic.js`) ; couleur moyenne si une image manque, roseaux masqués.
- Performances (SwiftShader, départ de Stockholm, 4 mesures chacune) : V6.3 12,8–16,8 i/s, 119 appels ; V6.4 13,3–15,8 i/s, 121–122 appels (écart dans le bruit de mesure).
- Tests : 157 unitaires, `routes.test.mjs` et e2e 3D (`travel creative fuel continuity mobility journey-map`) réussis ; captures avant/après vers 1200 m (entrée du littoral, pluie), 1320 m et 1455 m (brouillard).
- Limites : le littoral de ce trajet n’est jamais traversé de nuit (la nuit tombe à mi-parcours) ; teinte nocturne non vue en jeu. Aucun essai sur S24+ physique.

## V6.3 · architecture scandinave et correction de la station, branche d’intégration, sans publication

- Trajet pilote seul (les deux sens). Les maisons à colombages sont remplacées par des bâtiments modélisés (`nordicHouse`, `main.js`) :
  - façades en bois rouge de Falun, blanc, ocre ou brun ; deux couleurs par village et par côté ;
  - toits à deux pans, noirs ou rouges, avec débord ; planches de rive et d’angle blanches ;
  - fenêtres à encadrement blanc, porte, cheminée en pierre ;
  - un ou deux niveaux, largeurs, profondeurs, pentes et orientations variées ; décalages et lacunes dans le plan des villages.
- Granges isolées hors des villages (`barnSpot`, environ un côté de secteur sur trois), à l’écart des stations, sites, panneaux, du tunnel et de l’eau. Les arbres s’écartent des bâtiments.
- Église blanche enduite, avec clocher et flèche noire à quatre pans.
- Ancrage : soubassement de pierre sous le point le plus bas de l’emprise ; plancher 35 cm au-dessus du point le plus haut.
- Matériaux : Lambert partagés (`architectureMaterials`, `nordic.js`), répétition en mètres réels (`tileBox`, `scaleUV`). Chargés au premier village ou à la première grange ; couleur moyenne si une image manque.
- Station à 92 km de l’arrivée (Oslo → Stockholm). La voie d’accès de `site()` (u 4–16 m, 5 cm au-dessus du sol) était recouverte par les bandes de transition V6.2, dont le décalage de profondeur (`polygonOffset`) les fait passer devant. Elle apparaissait détachée de la route, comme un rectangle gris dans l’herbe. Ces bandes ne sont plus tracées sous les voies d’accès de la station, du péage et du parking (`aprons`, `clearOf`). La voie est désormais raccordée à la chaussée.
- Performances (SwiftShader, 832×384, départ de Stockholm dans un village, mêmes conditions) :
  - V6.2.1 : 16,3–17,3 i/s, 110–111 appels de rendu ;
  - V6.3 : 15,5–16,5 i/s, 118–119 appels de rendu.
- Tests et captures : unitaires, `routes.test.mjs` et e2e 3D réussis ; captures avant/après dans les deux sens, de jour et de nuit (la nuit tombe à mi-parcours).
- Limites :
  - aucun essai sur un S24+ physique ;
  - environ 6 % de coût dans les vues de village en rendu logiciel ;
  - la texture `naturel` garde un léger raccord vertical ;
  - fenêtres sans éclairage nocturne.

## V6.2.1 · corrections graphiques Stockholm–Oslo, branche d’intégration, sans publication

- V6.2 (`7fe5668`) validée sur PC et Galaxy S24+ par le propriétaire (deux sens, sans ralentissement). Corrections, toujours limitées au trajet pilote :
  - Rien côté eau des secteurs littoraux (`wet`) : ni arbre, ni fleur, ni touffe.
  - Touffes et fleurs à au moins 6,7 m de l’axe ; les touffes proches sont presque parallèles à la route et ne débordent plus sur le gravier.
  - Amplitude des collines raccordée sur 60 m par secteur (`hillScale`) : nulle côté eau près du littoral, ce qui supprime les murs de terrain gris ou sombres aux berges et aux limites de secteur ; réduite à 30 % dans les villages.
  - Maisons posées au point le plus bas de leur emprise.
  - Talus du tunnel au-delà du gravier, raide seulement sous la voûte et étalé jusqu’à 26 m à l’approche.
  - Textures des bandes de sol mesurées le long de la pente, sans étirement.
  - Gravier assombri et réchauffé, herbe de lisière dès 5,1 m.
  - `touffes.webp` redessinée en touffe bombée transparente sur les bords (plus de rectangles).
- Performances (même script SwiftShader) : 16,5–18,5 i/s et 110 appels de rendu, contre 17,3–17,8 i/s et 110 appels pour `7fe5668`. Captures avant/après dans les deux sens.
- Limites : le décrochement entre le sable et l’eau en bout de secteur littoral relève de l’eau et n’a pas été modifié ; les bâtiments ne sont pas refondus (ancrage seul).

## V6.2 · terrains, reliefs et infrastructures Stockholm–Oslo, branche d’intégration, sans publication

- Trajet pilote seul (`isNordicRoute`, les deux sens) ; autres trajets, marche, vélo, Créatif, véhicules, eau, architecture inchangés. Bandes d’herbe jaune remplacées par des touffes basses irrégulières (`lowGrowth`). Sol texturé : accotement de gravier, prairie d’une seule matière teintée par sommet (`meadowTint`, plus de limites de parcelles), recouvrements à bord bruité asphalte→gravier et gravier→herbe.
- Relief : collines douces loin de la route (`ground`, |u| > 11 m). Le tunnel (`TUNNEL`, s 812–884) est enterré dans une colline (`mound`) avec une voûte herbeuse, des portails de roche et un cadre de béton (`tunnelShell`). La galerie et le viaduc (`roadside.js`, `pilotInfra`) utilisent un béton texturé de Lambert, qui reste sombre dans le tunnel. Aucun arbre ni aucune fleur dans le tunnel, devant les portails ou à travers la voûte (`nearTunnel`).
- Ombres de contact : carré radial partagé (`shade`), fusionné par secteur, sous les arbres à moins de 48 m et sous les maisons ; véhicules déjà équipés.
- Performances (SwiftShader logiciel, 832×384, mêmes scripts et mêmes conditions) : avant 17,8–18 i/s et 101 appels de rendu par image ; après 14,8–16,3 i/s et 110 appels (filtrage anisotrope 2, 7 textures de 393 Ko chargées une fois). Unitaires 157/157, `routes.test.mjs`, e2e `travel`, `creative`, `fuel`, `continuity`, `mobility`, `journey-map` réussis. Limites : aucun essai sur un S24+ physique ; le trajet pilote n’a pas de montagne, donc le tunnel traverse une colline créée pour lui ; la roche n’apparaît qu’aux portails.

## V6 phase 1 · végétation scandinave Stockholm–Oslo, branche d’intégration, sans publication

- `travel-world/nordic.js` et `nordicForest` (`main.js`) : uniquement si le trajet est Stockholm–Oslo (dans un sens ou l’autre) ; autres trajets, marche, vélo et Créatif inchangés. Sapins et bouleaux photographiques en plans croisés, fleurs sauvages dans les clairières et au bord des accotements ; densité variable par bosquets de 150 à 400 m (forêts serrées / clairières), bouleaux plus nombreux en lisière ; hauteurs 7 à 19 m. Bord de chaque arbre à plus de 6 m de l’axe : rien sur la chaussée ni les accotements ; stations, sites, panneaux et villages gardent leurs dégagements.
- Performances : même budget d’arbres que le paysage habituel (`style.trees` × 1,15 tirés, une partie sautée en clairière), fusion par secteur (une géométrie par matériau), trois textures chargées une fois au premier trajet concerné puis partagées (162 Ko au total, jamais demandées ailleurs). Matériau invisible jusqu’au chargement ; en cas d’échec, retour aux textures dessinées.
- Contrôles locaux (Chromium SwiftShader, 832×384 et 384×832, format Galaxy S24+) : 3 requêtes HTTP 200, aucune erreur ; contours sans halo ; fréquence d’images comparable à Strasbourg–Zurich (18–25 i/s logiciel contre 19). Unitaires 157/157, `routes.test.mjs`, e2e `travel`, `creative`, `fuel`, `continuity`, `mobility`, `journey-map` réussis. Limite : aucun essai sur un Galaxy S24+ physique.

## Parking mobile et lecture CE1 · branche d’intégration, sans publication

- Sur les petits écrans, une règle de la scène classique repositionnait le parking pendant l’arrêt 3D. La page étant verrouillée, Valider pouvait se retrouver hors écran. Le panneau reste maintenant fixe, limité à la hauteur visible et défilable au doigt. La grille et les commandes sont plus compactes. Les numéros blancs sur fond bleu nuit restent dégagés au-dessus des véhicules.
- La synthèse interroge le catalogue de l’appareil à chaque lecture. Priorité au français de France, puis aux mentions de qualité dans le nom de la voix, au fonctionnement local et à la voix par défaut. Ce classement est indicatif. En cas d’échec, le jeu essaie les autres voix françaises puis demande au navigateur de lire en français sans imposer de voix. Débit 0,85 et pause de 300 ms entre les phrases. L’arrêt annule aussi la reprise après une pause.
- Vérification dans Chromium avec `node tests/e2e/parking-mobile.js` sur serveur local (`TEST_URL`, `CHROMIUM`). Le test fait défiler au doigt, choisit une place ou saisit le nombre de voitures et valide dans le jeu. `f13` simule le catalogue, la disparition ou le refus d’une voix, la lecture et son arrêt. Les gestes émulés et les voix simulées ne permettent pas de confirmer le confort sur un Galaxy S24+ physique.
- Résultats locaux — 8/8 cas tactiles (320 × 568, 640 × 320, 384 × 768 avec rotation, 854 × 384). Réponse et validation visibles ensemble après défilement. Suites `sc7` et `f13` réussies, tests unitaires 157/157.

## Validation de la fusion `676d0c3` et des corrections de contrôle

- Node 24, 157 tests unitaires réussis, dont sauvegardes anciennes, transfert, découverte, générateurs et formats. Export local isolé, contrôle de l’ordre des scripts et de l’identité de `formats.js`.
- Les 34 suites de `tests/e2e/run.js` passent par lots après relances, dont les 49 trajets de `e2e2`. Chromium local sous Playwright, serveur HTTP sur 127.0.0.1 via `TEST_URL`, profils jetables. Les suites pédagogiques utilisent le repli sans WebGL pour démarrer chaque exercice directement. Les 144 cas de `sc9` et la découverte de `pd1` passent. La lecture de l’arrivée à Metz est contrôlée par synthèse simulée.
- Les 11 suites complémentaires passent, dont réservoir, Créatif, garage, reprise après rechargement, conduite 3D et perte de contexte. Les tests de la pompe utilisent les boutons réels de 5 et 1 L, y compris au niveau 100 L.
- L’atlas conserve le libellé « Mes progrès » et réserve le contour du véhicule à l’arrêt pour éviter le chevauchement à Kehl. Les contrôles attendent la mise en page avant de mesurer les étiquettes. Six combinaisons carte/écran sans chevauchement, 21 contrôles d’atlas et 9 parcours cartographiques réussis.
- Limites du contrôle local — aucun essai sur appareil physique, aucune écoute de voix réelle ni validation des contenus par un enfant. La démo et le site officiel restent inchangés.

## Ce qui était en ligne au gel du 16 décembre 2026

| Cible | Preuve |
|---|---|
| [Démo publique](https://sambathchacha.github.io/euro-route-maths-demo/) | Source `ea0505a7205f74b2eae6a1806a4dfdee728f844d`, répertoire `v-ea0505a/`. [Commit Pages a75c1d07d45ce1b4220e57d6fc21d3df59497ce6](https://github.com/sambathchacha/euro-route-maths-demo/commit/a75c1d07d45ce1b4220e57d6fc21d3df59497ce6) et [exécution réussie](https://github.com/sambathchacha/euro-route-maths-demo/actions/runs/49821777702). |
| [Site officiel](https://sambathchacha.github.io/euro-route-maths/) | Déploiement `158bdb25e2d91af2f53fc6362e3a97e5d53ec1a7`, index conforme à main. Lecture seule. |

Contrôle HTTP anonyme de la démo avec et sans `?v=ea0505a`. Index conforme au dépôt de démo et 96 fichiers versionnés sur 96 identiques octet par octet à l’export de la source. Pour reproduire, exécuter `python3 travel-world/export-demo.py /tmp/erm-audit-ea0505a --ref ea0505a` dans un répertoire cible neuf, puis comparer chaque chemin relatif à sa réponse HTTP. Cela vérifie les fichiers servis, pas les caches déjà présents sur les appareils.

## Fonctions

| Domaine | Intégré dans la démo sauf mention contraire |
|---|---|
| Accueil et modes | Accueil V5, quatre chapitres, Libre, Créatif séparé, trois territoires, garage et 16 véhicules dont l’autocar. Trois modèles GLB seulement. |
| Cartes | Atlas interactif pour choisir la route. **Branche uniquement** pour son utilisation commune pendant le trajet, le retour garage et les reprises. L’ancienne miniature peut encore apparaître en ligne. |
| Voyage | Conduite 3D automatique, HUD, passage accéléré, repli sans WebGL 2, marche et vélo. Consommation, station, péage, parking. |
| Apprentissage | [Plan V4](PLAN_PEDAGOGIQUE.md) phases 0 à 10 et compléments jusqu’à la section 16. Aides, manipulation, lecture, Mentor, bilans et séances. Les sections 17 à 19 sont sur la branche d’intégration uniquement. |
| Persistance et arrivée | Profils locaux, reprise, étoiles, album et anecdotes. Les photos hors catalogue local restent tributaires du réseau. Voir [ressources](ASSETS.md). |

## Six branches distantes relevées avant clôture

Les deux nombres comptent les commits propres à la source publiée puis propres à la branche, via `git rev-list --left-right --count ea0505a...origin/<branche>`. Le raccordement cartographique et cet audit s’ajoutent ensuite à la seule branche d’intégration.

| Branche | Pointe | Écarts |
|---|---|---|
| feature/integration-3d-pedagogie | ea0505a | 0 / 0 |
| claude/car-flixbus-3d | ea0505a | 0 / 0 |
| claude/progression-pedagogique-dev | f828544 | 32 / 4 |
| claude/sharp-brahmagupta-1nmg1a | 0dfd96b | 55 / 0 |
| feature/travel-world | 40e3302 | 59 / 0 |
| main | 158bdb2 | 64 / 0 |

## Validation du code de clôture

- Node 24.22.3, tests unitaires **134/134**. Contrôle des routes réussi sur 3 cartes, 117 liaisons dont 16 locales, 202 sens automobiles, 8 paysages et 16 véhicules.
- Chromium et Playwright sur serveur local. Atlas **21/21**, parcours cartographiques **9/9** avec états préparés et certaines arrivées accélérées. Stockholm → Oslo en Libre couvre exercice, zoom, pincement, déplacement, garage, rechargement et arrivée. Captures inspectées aux formats ordinateur, téléphone et tablette émulés.
- Suites `creative.js`, `fuel.js` et `travel.js` réussies. Couverture ciblée du cloisonnement, ravitaillement, double validation, repli, garage, trois étapes et perte de contexte. Après un délai dépassé en parallèle, la conduite a réussi seule.
- Bundle reconstruit à l’identique avec le catalogue suivi, Three.js 0.180.0 et esbuild 0.28.2. Export local de contrôle réussi.
- Limites du contrôle — pas de batterie E2E exhaustive, de matériel mobile physique, de validation des quatre commits séparés ou de test public de la nouvelle miniature.
