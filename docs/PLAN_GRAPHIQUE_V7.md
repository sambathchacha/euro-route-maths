# Euro-Route Maths V7.0 · Immersion totale

**Passation à Claude Opus — conception uniquement.** Base de travail V6.5.3, branche `feature/integration-3d-pedagogie`, commit `8b5b0ff`. Une seule cible V7.0, trois niveaux de rendu du même voyage. Ce plan ne vaut ni autorisation de développer ni autorisation de publier.

## Intention et décision de moteur

Prendre Euro Truck Simulator 2 comme référence pour la profondeur du paysage, la lumière sur la chaussée, le poids apparent des véhicules et la cohérence régionale. Rester lisible à hauteur d’enfant et en mouvement. À la sortie d’un tunnel, la route doit se détacher avant les détails des arbres. Au bord d’un lac, le reflet doit suivre le ciel et la rive doit rester ancrée au sol. Aucune promesse de parité, aucune reprise d’assets du jeu de référence.

**Conserver Three.js et WebGL 2.** La chaîne actuelle maîtrise le chargement local, le garage, la caméra, les haltes et la perte de contexte. Les besoins prioritaires portent sur les ressources, leur placement, le coût des pixels et la régularité du chargement. Changer de moteur obligerait à requalifier ces interfaces sans résoudre le poids réseau. Ne réexaminer un autre moteur ou WebGPU que si des relevés reproductibles isolent un obstacle du moteur après optimisation, avec gain mesuré sur les deux appareils et maintien du repli classique. Aucune seconde chaîne de rendu prévue pour V7.

## Point de départ vérifié

| Constat dans la source | Conséquence pour V7 |
|---|---|
| [Moteur](../travel-world/main.js) et [construction](../travel-world/README.md) · Three.js 0.180.0 dans la recette, contexte WebGL 2, scène et caméra perspective. Tampon plafonné à 1,5 million de pixels avant facteur qualité, ratio de pixels limité à 1,5. Le compteur de lenteur augmente au-delà de 40 ms et réduit la qualité par facteur 0,8. | Réutiliser le redimensionnement. Les cœurs CPU et ce seuil ne suffisent pas à qualifier le GPU, surtout à chaud. |
| [Régions](../travel-world/regions.mjs) · 15 portions, zone, biome et graine dépendant du sens. Secteurs de 100 unités de scène, génération à la demande, géométries fusionnées, horizon à 190 en local et 290 ou 390 ailleurs. Retrait 16 unités derrière la caméra. | Garder les unités internes distinctes des kilomètres pédagogiques. Le découpage est déjà utilisable pour la visibilité et la libération. La génération dans la boucle peut provoquer des à-coups à mesurer. |
| Lumière hémisphérique et directionnelle, ombres de contact dessinées, brouillard exponentiel, ciel sur texture canvas 4096 × 1024. [Climat](../travel-world/climate.js) piloté par le trajet, quatre temps, nuit, tunnel et pluie de 460 segments. | Base commune solide. Pas de chaîne générale d’ombres projetées, d’éclairage par environnement HDR ni de reflets de scène dans ce parcours. |
| [Pilote nordique](../travel-world/nordic.js) · Stockholm–Oslo dans les deux sens, arbres détourés, relief et berges sculptés, architecture texturée, eau animée par décalage. Matériaux Basic et Lambert. [Trafic](../travel-world/roadside.js) différé après le décor. | Une image réaliste non éclairée peut rester trop claire la nuit. Étendre le système par biome et supprimer progressivement les exceptions visuelles par paire de villes. |
| Inventaire local à cette pointe · 23 WebP de végétation, terrain, architecture et eau, 1 050 914 octets au total. Neuf GLB dont six de trafic, 3 104 100 octets. | Tailles de fichiers sur disque, ni transfert par départ ni mémoire GPU. Le ciel seul représenterait environ 21,3 Mio en RGBA8 avec chaîne de mipmaps complète. |

[Historique des essais](STATUS.md) · 117 appels et 13,5 à 16 images/s relevés sur SwiftShader au départ de Stockholm en V6.5.1. Ce rendu logiciel ne prédit pas les performances physiques. L’essai PC et S24+ documenté pour V6.5.2 valide le correctif de chargement. Aucun relevé matériel V7. Les chiffres ci-dessous sont **des objectifs à vérifier**.

## Contrat intangible avec le jeu

- Conserver la fabrique, les méthodes, événements, promesses et états du [contrat 3D](../travel-world/INTEGRATION.md), le script classique et le repli SVG. Modifier ultérieurement les sources puis reconstruire le bundle. Ne jamais éditer le bundle à la main.
- L’hôte reste seul responsable du parcours, du carburant, des haltes, des questions, des aides, des validations, du Mentor, des étoiles et des récompenses. Ni la qualité, ni une texture prête, ni un changement météo ne déclenchent un départ, un succès ou un débit. Une validation et un crédit au plus par événement. Passer la conduite conserve la consommation et les arrêts.
- Zéro écriture du rendu dans le profil. Garder les clés, anciens formats, codes de transfert, identifiants, ordre des villes et véhicules, déblocages et reprise. Aucun changement d’interface pédagogique, de lecture CE1, de durée, de cadrage des exercices ou de commandes tactiles.
- Histoire et Libre gardent marche, vélo et conduite selon les accès. Créatif reste isolé, avec restitution de la séance et du réservoir normaux. Balade libre garde ses vitesses ×1, ×2, ×5, ×10, pause et sortie, sans exercice ni effet sur la progression. Conserver garage, album, bonus, plein écran et interruption sur changement de carte. Un appareil lent voit moins de détails, jamais moins de jeu.

## Direction artistique et arbitrages

Chaque ligne décrit le résultat attendu dans le même monde. L’indispensable doit rester reconnaissable en faible. Les options sont les premières à céder si un budget est dépassé.

| Domaine | Décision et indispensable | Facultatif sous budget |
|---|---|---|
| Lumière et ombres | **Améliorer** soleil et hémisphère avec exposition cohérente, direction unique et éclaircissement progressif en sortie de tunnel. Conserver les contacts sous roues. En élevé, une ombre directionnelle rapprochée, projection stabilisée au texel et biais contrôlé sur les pentes. | Deux cascades limitées au premier plan en ultra. Exclure touffes, arbres lointains et objets hors volume. Pas de lumière dynamique par réverbère. |
| Matériaux PBR | **Remplacer** les surfaces non éclairées les plus proches par des matériaux métalliques/rugosité sur carrosserie, route et roche. Couleur en sRGB, normales et occlusion/rugosité/métal en données linéaires. Échelle physique constante, exposition et conversion de sortie uniques. Préserver les marquages et le shader de phares. | Vernis sur le véhicule principal, microrelief et variation d’humidité. Garder les aplats éclairés au loin. |
| Relief et terrain | **Améliorer** le champ de hauteur autour de la chaussée. Conserver le profil longitudinal, les aplats des haltes, les ouvrages et le masque humide. Échantillonner les mêmes bords entre secteurs, densifier talus et fossés proches, séparer silhouettes lointaines et relief roulant. | Mélange de roche, herbe et gravier par pente et altitude, projection triplanaire limitée aux falaises proches. |
| Forêts et végétation | **Conserver** les silhouettes détourées au loin. **Remplacer** les arbres plats proches par troncs et houppiers légers, groupes irréguliers par essence, clairières et sous-bois. Découpe alpha, mipmaps préservant la couverture. Aucun arbre sur route, plateforme ou eau. | Vent léger sur sommets, plusieurs angles d’imposteurs. Réduire d’abord les couches de feuillage qui recouvrent les mêmes pixels. |
| Eau et berges | **Améliorer** la pente et le masque de rive existants. Raccorder les niveaux entre secteurs d’un même lac, séparer eau et chaussée, poser gravier humide et roseaux selon profondeur. Reflet du ciel modulé par angle de vue et normales animées. | Reflet planaire d’une seule étendue visible, demi-résolution par axe, une image sur quatre, sans récursion. Couper avant toute baisse de lisibilité. |
| Ciel et atmosphère | **Remplacer** le panorama fixe par un dégradé atmosphérique raccordé au brouillard et une lumière d’environnement issue de HDRI préfiltrées hors ligne. Même direction solaire que les ombres. En faible, panorama léger et éclairage diffus approximé. | Nuages par couches lentes, transition entre deux environnements préfiltrés seulement si les deux tiennent en mémoire. |
| Architecture et véhicules | **Conserver** les silhouettes distinctives, proportions, couleurs du garage, feux et modèles de secours. **Améliorer** façades, soubassements, toits et panneaux par kits régionaux modulaires. Vérifier ancrage des roues, pivots et gabarits dans les deux sens. | Roues de trafic séparées si pivots fiables, vitrages et détails de façade proches. Aucun remplacement obligatoire de toute la flotte. |
| Météo et jour/nuit | **Conserver** la phase liée à la progression et les quatre temps. **Améliorer** ensemble teinte du ciel, visibilité, phares, fenêtres émissives, chaussée humide et reflets. Couper la pluie sous abri. Pas de flash, voile sur le texte ou adaptation brutale. | Éclaboussures localisées et brume de vallée. Aucun cycle indépendant qui change les conditions à la reprise. |

## Une architecture pour toute l’Europe

1. **Décrire les paysages.** À partir de chaque portion existante, choisir un jeu de ressources par biome, puis des variantes de région et enfin quelques repères locaux. Exemples proposés — conifères, bouleaux et bois peint au Nord, vignes et enduits dans le Rhin, roche et chalets en montagne, pinèdes et tuiles au Sud. Un élément absent hérite du kit commun. Ne pas étendre le test Stockholm–Oslo à une liste de routes spéciales.
2. **Composer sans déplacer le trajet.** Utiliser des graines graphiques distinctes pour terrain, végétation et bâti, dérivées de la graine du trajet et de l’indice de secteur. Tirer les positions une fois, puis sélectionner un sous-ensemble stable par qualité. Interpoler densité et palette sur 15 à 25 unités de part et d’autre des limites. Les masques de route, haltes, eau et ouvrages sont prioritaires. Changer de profil ne relance aucun tirage du jeu.
3. **Limiter le travail visible.** Conserver la fusion des surfaces statiques contiguës. Regrouper les objets répétés par secteur, matériau et niveau de détail avec instanciation. Pour six véhicules différents, comparer avant de regrouper. Éliminer les groupes hors champ par volumes englobants, y compris dans les passes d’ombre. Ne jamais fusionner une forêt à l’échelle du pays.
4. **Choisir les LOD à l’écran.** Point de départ pour un arbre — maillage au-dessus de 100 pixels projetés, silhouette croisée entre 25 et 100, imposteur groupé en dessous. Hystérésis de 15 % pour éviter les oscillations. Conserver panneaux utiles, route et véhicule principal. Prévoir des raccords de terrain entre résolutions et masquer la limite distante par la brume.
5. **Charger par priorité.** Un manifeste versionné associe taille, empreinte, licence, variantes et repli à chaque ressource. D’abord route et décor de base visibles immédiatement, ensuite textures du secteur courant, puis prochain secteur, véhicule détaillé et trafic. Conserver la priorité de `afterDecor` sur les GLB de trafic. Ne jamais laisser un matériau invisible dans l’attente du réseau. Remplacer le substitut uniquement quand la ressource est prête.
6. **Anticiper sans saturer.** Préparer un à trois secteurs devant la caméra selon vitesse et débit observé, au plus deux transferts décoratifs concurrents sur mobile. À ×10 ou après un saut, annuler les demandes dépassées, construire directement le secteur utile en faible, ignorer les retours de l’ancien trajet. Ne jamais télécharger un pays entier. Répartir décodage et envoi au GPU sur plusieurs images, avec environ 2 ms de travail principal par image pour les ajouts.
7. **Libérer explicitement.** Distinguer ressources partagées et géométries propres au secteur. Compter les utilisateurs, évincer les éléments inutilisés les moins récents, libérer géométries, textures, cibles, bitmaps et tampons de décodage. Conserver une marge pour les rotations et le garage. En perte de contexte, laisser le mécanisme hôte reprendre en classique, sans double notification.

## Budgets proposés pour une seule V7.0

Plafonds de départ en conduite, tous véhicules, décor, ombres et reflets compris. Un Mio vaut 1 048 576 octets. Les budgets réseau concernent les ressources 3D transférées à cache froid, bundle et décodeurs compris, hors interface commune du jeu. Aucune ressource optionnelle ne conditionne le départ.

| Indicateur | Faible | Élevé | Ultra |
|---|---:|---:|---:|
| Matériel à qualifier | PC modeste à GPU intégré, mobile chaud | S24+ et PC si soutenable | PC à GPU dédié qualifié |
| Cadence visée et intervalle p95 | 30 i/s · 33,3 ms | 60 i/s · 16,7 ms | 60 i/s · 16,7 ms |
| Temps GPU p95 si mesurable | 25 ms | 13 ms | 13 ms |
| Pixels internes maximum | 0,75 M | 1,5 M | 2,1 M |
| Triangles soumis par image | 180 000 | 420 000 | 850 000 |
| Appels de dessin par image | 120 | 190 | 280 |
| Horizon automobile en unités de scène | 290 | 390 | 490 |
| Ombres et reflets | Contacts, ciel | 1 × 1024², environnement | 2 × 1536², planaire conditionnel |
| Taille maximale par texture courante | 512² | 1024² | 2048² |
| Textures résidentes, mipmaps comprises | 48 Mio | 96 Mio | 192 Mio |
| Total GPU estimé, cibles et géométrie incluses | 96 Mio | 192 Mio | 384 Mio |
| Premier affichage 3D, maximum transféré | 1 Mio | 1,5 Mio | 2 Mio |
| Trajet complet à froid, maximum cumulé | 4 Mio | 9 Mio | 18 Mio |

Les plafonds ne sont pas des quotas à remplir. Le temps de trame prime. CPU et GPU peuvent se chevaucher. Ne pas additionner leurs durées. Conserver l’horizon local de 190 comme base pour marche et vélo. L’ultra reste facultatif et ne constitue pas une promesse sur mobile.

Démarrer prudemment avec le décor léger. Après préchauffage, comparer des fenêtres de cinq secondes en mouvement, hors pause et onglet masqué. Si deux fenêtres dépassent le budget de plus de 10 %, couper le reflet planaire, réduire ombres et densité secondaire, puis résolution et distance. Sous pression mémoire, évincer immédiatement les options. Ne remonter qu’après 30 secondes stables avec 20 % de marge, de préférence au changement de secteur. Aucun réglage ne modifie l’horloge du trajet. Ne pas introduire de préférence persistante ni de nouveau menu.

## Ressources professionnelles à préparer

Exemples de livrables pour le profil élevé. Plafonds par lot actif, à dédupliquer dans les 9 Mio. Les fichiers maîtres restent hors du jeu. Les sources citées sont des pistes de sélection, aucun achat ni droit nouveau n’est présumé.

| Lot | Source et livrable envisagés | Budget de transfert | Droits à exiger |
|---|---|---:|---|
| Route, sol, roche, berges | Scans de surfaces, par exemple Poly Haven ou ambientCG. 4 familles raccordables, couleur, normale et carte ORM mutualisée | 1,5 Mio | Fiche CC0 archivée pour chaque matériau ou création originale |
| Végétation | Photos détourées avec provenance, troncs et couronnes originaux, atlas d’imposteurs et 3 LOD par essence | 1,2 Mio | Création interne ou CC0, adaptations et distribution autorisées |
| Ciel, eau, lumière | HDRI jour et crépuscule sans marque, maîtres EXR/HDR, dérivés préfiltrés et normales d’eau | 0,8 Mio | CC0 documentée ou commande avec droits sur les dérivés |
| Bâtiments et mobilier | Kit original de façades, toitures, ponts et glissières, GLB modulaires et atlas commun | 1,2 Mio | Droits sur géométrie, textures et signalétique. Écarter les marques non autorisées |
| Véhicule choisi et trafic | Réutiliser les GLB existants et les replis. Variante proche proposée à 35 000 triangles maximum, trafic courant à 6 000 par unité | 2,3 Mio | Maintenir crédits, auteurs, liens et modifications selon chaque licence CC BY |
| Moteur, décodeurs et marge | Bundle, tables de variantes, transcodeur uniquement si nécessaire | 2 Mio | Conserver avis Three.js et licences propres à chaque dépendance |

- **Préparation** — unités et pivots homogènes, UV vérifiés, normales et tangentes cohérentes, LOD exportés séparément pour éviter de charger le détail inutilisé. GLB quantifié avec compression Meshopt si le gain dépasse le coût du décodeur. Textures KTX2/Basis avec mipmaps, ETC1S pour les couleurs tolérantes, UASTC pour normales et feuillage fin. Choisir au chargement un format GPU pris en charge ou une variante WebP réduite. Ne pas charger les deux variantes par défaut. Inclure le coût du transcodage et tester les restrictions locales de chargement.
- **Traçabilité** — suivre [ASSETS](ASSETS.md), les [crédits](../travel-world/public/models/CREDITS.txt) et la licence Three.js. Distinguer les trois véhicules sous CC BY 4.0 du pack de trafic dont la fiche indique CC BY. Pour chaque ajout, conserver URL, auteur, preuve datée, version de licence, transformations et attribution. Une licence de boutique ne garantit pas la redistribution de fichiers récupérables par URL. Si cette permission ou la provenance manque, rester sur le repli autorisé. Pas de dépendance à Drive ou à un CDN à l’exécution.
- **Distribution** — garder la liste explicite de [l’export](../travel-world/export-demo.py). Prévoir les variantes et avis autorisés dans cette liste, des chemins relatifs versionnés et un contrôle de correspondance manifeste/export. Ne jamais y inclure les maîtres, profils, journaux ou données de test.

## Recette pour Claude Opus

**Ordre de travail après autorisation.** Mesurer la référence sur les deux appareils. Stabiliser chargement, visibilité et mémoire avant de généraliser les matériaux. Régler la lumière, le sol et la végétation ensemble sur Stockholm–Oslo, puis démontrer la réutilisation sur une route alpine et une route urbaine du catalogue sans nouveau cas spécial. Étendre aux autres paysages et activer les options seulement sur marge démontrée. Ces étapes servent la même cible finale.

| Essai réel à conduire | Méthode et critère de décision |
|---|---|
| Référence comparable | Noter SHA, navigateur, OS, CPU, GPU, RAM, résolution, fréquence d’écran, alimentation et économie d’énergie. Choisir un PC modeste identifiable, par exemple 8 Gio et GPU intégré, et le S24+ physique. Garder les mêmes routes, sens, véhicule, caméra et progression pour V6.5.3 et V7. Comparer des captures sans profil personnel. |
| Fluidité soutenue | Trois passages par profil et appareil, puis 20 minutes de Balade en continu. Tester portrait, paysage et rotation, ×1 et ×10. Relever p50, p95 et p99 des intervalles entre images, pics aux limites de secteur et temps de décodage. Cible p99 inférieure à deux intervalles et aucun gel de plus de 100 ms dû au décor. Vérifier la dérive thermique entre début et fin. Si élevé échoue, documenter le profil tenu au lieu de déclarer l’appareil qualifié. |
| Charge et mémoire | Partir de `snapshot().model.calls` et `triangles`. Cumuler toutes les passes sur une image, y compris les mises à jour de reflets. Chronométrer le GPU si les requêtes de minuterie WebGL sont disponibles et valides. Estimer la résidence par dimensions, format final, mipmaps, faces, buffers, profondeur et anticrénelage. Vérifier le plateau après dix allers-retours trajet/garage, sans croissance continue ni perte de contexte. Les compteurs d’objets seuls ne mesurent pas la mémoire vidéo. |
| Réseau et repli | Cache vide puis chaud, Wi-Fi et réseau limité à 200 kbit/s. À ce débit, 1 Mio prend déjà environ 42 s hors latence. Une fois le moteur prêt, exiger un paysage de substitution dès la première image même si les images distantes restent en attente. Couper une texture, un GLB et le décodeur, puis changer de carte en plein chargement. Aucun trou de décor, blocage ou retour tardif sur une autre route. |
| Fidélité et jeu | Comparer les deux sens du pilote, tunnel, rive, ville, forêt, montagne, pluie, nuit et arrêts. Refuser arbres flottants, raccords ouverts, scintillement, changements de LOD distrayants ou commandes masquées. Tester Histoire, Libre, Créatif et Balade, rechargement à une halte, saut, réserve, double validation et perte WebGL. Exiger les mêmes effets sur progression et sauvegardes que la référence, sans écriture de Balade. |

**Décision finale.** Avant toute livraison ultérieure, exécuter les tests unitaires, les routes et les suites navigateur du dépôt, dont Balade, carburant, continuité, Créatif et parking mobile. Joindre les relevés et les écarts par appareil. Le minimum acceptable est un profil faible stable sur les deux cibles et un parcours classique intact. Un effet qui échoue au contrôle de lisibilité, de coût ou de licence reste désactivé. L’incertitude principale porte sur le débit GPU soutenu, la mémoire partagée, le coût du feuillage et la qualité réelle des ressources disponibles.
