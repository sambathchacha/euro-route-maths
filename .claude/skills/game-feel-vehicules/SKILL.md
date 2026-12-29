---
name: game-feel-vehicules
description: Direction artistique routière européenne (signalisation authentique) et sons générés en Web Audio pour Euro-Route Maths. À lire avant de toucher aux visuels, panneaux, véhicules ou sons.
---

# Game feel véhicules & routes

## 1. Signalétique européenne authentique (CSS/SVG, aucune image externe)

- **Panneau d'autoroute (direction)** : fond **bleu** `#0055a4`, bord blanc, texte blanc en police sans-serif grasse. Cartouche numéro d'autoroute nationale (ex. `A1`) sur fond **rouge** `#d0021b` texte blanc ; cartouche itinéraire européen (ex. `E15`) fond **vert** `#00843d` texte blanc. Classe CSS : `.sign-highway`, `.shield-a`, `.shield-e`.
- **Limitation de vitesse** : disque **blanc** cerclé de **rouge** épais (`border: 0.35em solid #d0021b`), chiffres noirs. Classe : `.sign-speed`.
- **Borne kilométrique** : petite borne blanche au sommet rouge (style français), texte noir « km ». Classe : `.km-marker`.
- **Péage** : panneau bleu avec pictogramme € blanc.
- Marquages au sol : bandes blanches discontinues entre voies, bande d'arrêt d'urgence continue.
- Les véhicules sont dessinés en SVG inline (pas de dépendance réseau), vue de dessus pour la route, vue de profil pour le garage.

## 2. Sons : API Web Audio uniquement (`js/soundEngine.js`)

Aucun fichier audio. Tous les sons sont synthétisés :

| Méthode | Son | Recette |
|---|---|---|
| `engine()` | Moteur qui démarre | oscillateur `sawtooth` 60→140 Hz + filtre passe-bas, 0,6 s |
| `horn()` | Klaxon | deux `square` 400 Hz + 500 Hz, 0,3 s |
| `success()` | Validation | arpège `triangle` do-mi-sol (523/659/784 Hz) |
| `toll()` | Péage / pièce | `sine` 1200 Hz très court ×2 (« ding-ding ») |
| `soft()` | Erreur douce | `sine` 300→250 Hz, volume bas (jamais agressif) |
| `badge()` | Badge débloqué | arpège montant 4 notes |
| `drive()` | La voiture avance sur la carte | `sawtooth` 70→180 Hz filtré + `triangle`, 0,55 s |
| `pick()` | Ville choisie sur la carte | deux `triangle` 660 Hz puis 880 Hz (« bip-bip ») |

Règles :
- `AudioContext` créé **paresseusement** au premier geste utilisateur (politique autoplay).
- Volume maître ≤ 0,25 ; enveloppes avec attaque/relâche pour éviter les clics.
- **Bouton Muet** toujours visible dans la barre du haut (🔊/🔇), état sauvegardé dans `localStorage`.
- Le son d'erreur reste doux : jamais de buzzer.

## 3. Carte interactive de l'Europe (`js/europeData.js` + `mapSVG()` dans `js/app.js`)

- Réseau = **graphe** : `CITIES` (coordonnées `x`, `y` en % de la carte) et `ROUTES` (liaisons réelles : `roads` nationaux en cartouche rouge, `euro` en cartouche vert, `km`).
- Fond épuré : mer `#d6ebf7`, terre `#f3f0e4`, aucune frontière ni relief. Toutes les autoroutes en gris discret.
- Au choix de destination, **seules** les autoroutes partant de la ville actuelle s'illuminent (orange `#f4a261` + liseré blanc) avec leur cartouche rouge ; les autres villes sont estompées.
- Ville visitée : point bleu + **coche verte** `#2a9d8f`. La voiture est garée sur la ville actuelle.
- Pendant un trajet : la partie parcourue devient bleue `#0055a4`, la voiture suit la courbe, orientée dans le sens de la route, d'un tiers par bonne réponse (jamais en arrière).
- Chaque ville cliquable est aussi focalisable au clavier (`tabindex`, Entrée/Espace) ; les destinations existent aussi en gros panneaux bleus sous la carte (tactile).

## 4. Animations

- Durée ≤ 800 ms, easing `ease-out`.
- Changement de voie : `transform: translateX` 250 ms.
- Respecter `prefers-reduced-motion: reduce` (animations quasi nulles).

## 4. Garage, monnaie et carte (v3)
- Chaque véhicule affiche sa **marque** sous l'icône (voir §7 pour la liste à 16 véhicules) ; changement instantané avec `Sound.engine()`, partout (carte, route, mini-carte).
- Pièces 1 € / 2 € : rondes et métalliques. Billets 5 € (gris-vert, pont) et 10 € (rouge corail, arche, un peu plus grand) : rectangulaires, bande argentée, valeur dans les coins. Glissement vers la caisse ≤ 520 ms.
- Carte : aucune étiquette ni cartouche ne doit chevaucher une ville, une coche ou la voiture (`layoutMap`). Seule exception aux animations courtes : la **pulsation lumineuse** en boucle des villes atteignables (désactivée en prefers-reduced-motion).

## 5. Grand réseau européen (v4 : 26 villes)
- `CITIES` : **ajouter seulement à la fin**, ne jamais réordonner (l'ordre sert au code de sauvegarde ; les 12 premières = anciens codes à 6 caractères). Au-delà de 26 villes, il faudra un nouveau format de code.
- Chaque ville a **au plus 4 autoroutes** ; le graphe reste connexe (une ville en bout de ligne, comme Lisbonne, Copenhague, Naples ou Athènes, se quitte toujours par la même autoroute).
- Anti-distraction : cartouches rouges et halos **uniquement** sur les routes de la ville actuelle ; les autres villes ont un nom plus petit, qui disparaît plutôt que de chevaucher.
- Sur petit écran (≤ 700 px), la carte de choix se cadre sur la ville actuelle et ses voisines.
- Eurotunnel : `tunnel: 'Eurotunnel'` sur la route, affiché dans le panneau bleu. Royaume-Uni : limitation en **mph**.

## 6. Pays et frontières (v5)
- `BORDERS` (europeData.js) : chaque frontière terrestre est un segment **partagé** par les deux voisins ; `COUNTRY_PARTS` assemble chaque pays (préfixe `-` = segment à l'envers), puis tout est découpé par le contour des terres (`clipPath`). Îles = polygones de `LAND`.
- Fonds très doux (sable `#f4efe1`, beige `#ebe3cd`, vert-gris `#e2e8dc`, beige rosé `#efe5dc`), jamais la même teinte pour deux voisins ; frontières `#94a3b8`, 1,5 px (`vector-effect: non-scaling-stroke`).
- Toute nouvelle ville doit tomber dans son vrai pays (test point-dans-polygone).
- Passage de frontière : à la **dernière étape** d'un trajet entre deux pays, panneau bleu (cercle de 12 étoiles UE, ou drapeau pour la Suisse et le Royaume-Uni) avec le nom local et le nom français.

## 7. Carte à 37 villes, garage à 16 véhicules (v6)
- 37 villes (ajout Oslo, Stockholm, Dublin, Édimbourg, Porto, Séville, Nice, Palerme, Zagreb, Belgrade, Bucarest), **2 à 4 routes par ville**, aucun cul-de-sac. Une liaison maritime ou un pont se déclare sur la route (`ferry:` / `bridge:`) : trait **pointillé** sur la carte et ligne ⛴️ / 🌉 dans le panneau bleu.
- Projection avec **loupe** douce centrée sur l'Europe centrale (`toPct`), pour écarter les villes proches sans déformer les côtes.
- **Plus aucun cartouche rouge sur les lignes de la carte** : les numéros d'autoroute vivent uniquement dans les panneaux bleus.
- Ville de départ du trajet : **anneau bleu fixe** `#0055a4` (pas d'animation) ; seules les villes voisines atteignables ont le **halo jaune pulsant**.
- Garage : grille **4 × 4**, 16 véhicules, chacun avec son SVG (vue de dessus + vue de profil) et sa marque. FlixBus : vert `#73d700`, orange `#ff6900`. `VEHICLES` : **ajouter seulement à la fin** (l'index sert au code).
- Son au choix / au déblocage (`Sound.vehicle(v)` selon `v.sound`) : `siren` = sirène douce (police, ambulance), `deep` = klaxon grave (poids lourds, 4x4, tracteur, utilitaires), `electric` = montée électrique futuriste (Porsche), sinon `engine`.
- Code de sauvegarde v3 : **12 caractères** (37 villes + étoiles + véhicule + somme de contrôle) ; les codes à 6 et 9 caractères restent acceptés. Un véhicule verrouillé par les nouveaux seuils revient à la citadine.
- Barre du haut : jamais coupée à droite (texte secondaire masqué progressivement ≤ 860 / 560 / 380 px).

## 8. Trois cartes, Mode Histoire et Mode Libre (v7)
- `ERM.Data.MAPS = { alsace, france, europe }`. Chaque carte fournit `cities`, `routes`, `land`, `decor`, `ratio`, `travel` (`local` ou `road`) et `badge` (`city` ou `country`). `useMap(id)` dans `app.js` rebranche les variables de carte actives.
- **Alsace** : projection « fisheye » logarithmique centrée sur la cathédrale (r → ln(1 + r/1,2)), pour lisser le centre de Strasbourg et Colmar (~65 km) sur un même écran. Les polygones de décor (Rhin, Ill, Vosges, Allemagne) sont prolongés très loin pour que les bords courbés restent hors champ. Les panneaux sont **blancs à texte vert** (`localSign`), les distances sont en mètres sous 5 km, et les chemins portent un nom réel (Route des Vins, Véloroute du Rhin EV15…).
- **France** : projection équirectangulaire, 14 villes, autoroutes réelles (A1, A4, A6, A7, A8, A9, A10, A11, A20, A71…). La France est dessinée par-dessus des voisins gris.
- **Montures** (`ERM.Data.MOUNTS`) : Piéton (sons `steps`) et Vélo (son `bell`), avec un dessin SVG vu de dessus et de profil. Le garage reste verrouillé tant que la Citadine n'est pas débloquée (35 ★ en Histoire).
- **Nouveaux sons** : `bell`, `steps`, `pedal`, `fanfare` (nouveau chapitre), `stamp` (passeport), `go(kind)` et `move(kind)` selon la monture.
- **Code de sauvegarde v4 (6 caractères)** : étoiles (0–1023), véhicule et position Histoire sur la carte du chapitre, avec checksum et brouillage affine mod 2^30. Les cases visitées n'y sont pas, faute de place. Les codes 9 et 12 caractères (v2, v3) mènent au Mode Libre Europe. Un ancien code v1 (6 caractères) à une faute près d'un code v4 affiche un avertissement avant chargement.

## 9. Luxembourg et France à 27 villes (v8)
- **Europe : 38 villes (39 avec Kehl, voir §11).** Luxembourg (`LU`, drapeau rouge-blanc-bleu clair, 130 km/h, membre de l'UE) est relié à Bruxelles (A4/A6, E411/E25), Strasbourg (A31/A4, E25) et Francfort (A1/A64, E44). L'ancienne liaison directe Bruxelles–Strasbourg passe désormais par Luxembourg, comme la vraie E411/E25.
- **France : 27 villes + Luxembourg**, ville voisine au nord de Metz. Une ville hors de France garde son `code` de pays, ce qui affiche le panneau de frontière à la dernière étape. Le réseau suit les vraies autoroutes : A4 Paris–Reims–Metz–Strasbourg, A31 Luxembourg–Metz–Nancy–Dijon, A36 Strasbourg–Besançon–Dijon, A13 Paris–Rouen–Caen, A84 Caen–Rennes, N12 Rennes–Brest, A10 Paris–Orléans–Tours–Bordeaux, A63 Bordeaux–Biarritz, A9 Montpellier–Perpignan, A43/A48 Lyon–Grenoble, A41 Grenoble–Annecy.
- **Au plus 4 routes par ville**, sauf les grands carrefours **Lyon** (France) et **Francfort** (Europe), qui en ont 5. Seul le Luxembourg est en bout de ligne sur la carte de France.
- **Loupe de Lorraine** (`frLoupe`) : loupe ronde douce (force 1, rayon 0,75°) centrée sur Metz, pour écarter Luxembourg, Metz et Nancy. Les contours de la carte de France sont densifiés (`densify(…, 4)`) avant la projection, pour que les frontières se courbent en douceur.
- **Code v4** : 37 places de position par carte. Une ville ajoutée au-delà (Luxembourg, 38ᵉ d'Europe) est enregistrée sous sa première voisine (Bruxelles). Les compteurs « Villes explorées » et les cartes de l'accueil se calculent à partir des données.

## 10. Carte postale souvenir et album (v9)
- **Données** (`CULTURE` dans `europeData.js`, une entrée par identifiant de lieu, partagée entre France et Europe) : `monument`, `funFact` (une phrase vraie, ≤ 16 mots), `wikiTitle` (titre exact de la page Wikipédia française de la ville), `art` (dessin). Une espace insécable est ajoutée automatiquement avant « ! ? : ».
- **Dessins** (`PC_ART` dans `app.js`, viewBox 300 × 200, ciel + soleil communs) : 8 monuments célèbres (`strasbourg`, `eiffel`, `colosseum`, `bigben`, `sagrada`, `atomium`, `brandenburg`, `elephant`) et 19 dessins génériques (`castle`, `mountain`, `port`, `oldtown`, `church`, `bridge`, `tower`, `park`, `forest`, `station`, `palace`, `beach`, `lake`, `jet`, `volcano`, `clock`, `quai`, `temple`, `rocket`). Formes plates, contour brun ou gris foncé de 2 px, pas de dégradé ni d'identifiant SVG (plusieurs cartes peuvent coexister).
- **Photo Wikipédia** : seule exception à la règle « aucune image externe ». Le dessin s'affiche toujours d'abord, et la photo (`thumbnail.source` de `/api/rest_v1/page/summary/`) le recouvre en fondu seulement si elle arrive, avec le crédit « Photo : Wikipédia ». La photo n'est jamais demandée hors ligne, ni dans un cadre (la page publiée sur claude.ai interdit le réseau). Une demande à la fois ; au premier échec réseau, plus aucune demande jusqu'au prochain chargement de la page. Les adresses trouvées sont gardées dans `localStorage` (`euroRouteMaths.photos`, hors sauvegarde de partie).
- **Timbre** : le badge (drapeau en Europe, pictogramme en France et en Alsace) devient le timbre de la carte postale.
- **Album** : sur la carte de choix, une ville déjà explorée qui n'est pas une destination (y compris la ville où l'on est) rouvre sa carte postale au clic ou avec Entrée. Le bouton « 📮 Mes cartes postales (N) » ouvre aussi l'album. On navigue avec ◀ ▶ (ou les flèches du clavier) et on ferme avec Échap. La voiture sur la carte laisse passer les clics (`pointer-events: none`).

## 11. Kehl, de l'autre côté du Rhin (v10)
- **Kehl** (`DE`, 🌉) existe sur les **3 cartes**, toujours ajoutée à la fin de la liste des villes (les codes de sauvegarde reposent sur l'ordre).
- **Alsace (11 lieux)** : à sa vraie place, sur la rive allemande. Liaisons : Parc de l'Orangerie (Passerelle des Deux Rives, 4 km) et Strasbourg Centre (Pont de l'Europe, tram D, 4,5 km). Panneau de frontière « DEUTSCHLAND / Allemagne » à la dernière étape. Les lieux d'Alsace prennent par défaut `country: 'Alsace'`, `code: 'FR'`.
- **France (27 villes + Luxembourg et Kehl)** et **Europe (39 villes)** : Kehl n'est qu'à 5 km de Strasbourg, donc elle est dessinée un peu décalée (`disp: [lon, lat]`, position d'affichage, toujours côté allemand) pour que les étiquettes restent lisibles ; `lon`/`lat` gardent la vraie position.
- Routes : Strasbourg–Kehl (B28/E52, Pont de l'Europe, 5 km). En Europe, l'ancienne liaison directe Strasbourg–Munich passe par Kehl (Kehl–Munich A5/A8, E52, 355 km). Sur la carte de France, Luxembourg et Kehl sont les deux seuls bouts de ligne.
- **Code v4** : Kehl (39ᵉ d'Europe) est enregistrée sous sa première voisine ayant une place (Strasbourg).

## 12. Barre des étapes et voix (v11)
- `.step-bar` : rail bleu `#0055a4` qui se remplit derrière le véhicule (`vehicleSide`, 64 px), deux points de passage et le drapeau à damier ; `--p` (0, ⅓, ⅔, 1) pilote la position avec une transition de 0,8 s `ease-out`, supprimée en `prefers-reduced-motion`. Le véhicule change aussi quand on change de véhicule au garage en plein trajet.
- `Sound.speak(texte, rappel)`, `Sound.stopSpeak()`, `Sound.canSpeak()` : `speechSynthesis` en `fr-FR`, débit 0,95, voix française si disponible. Le bouton `.listen-btn` (cible ≥ 56 px, bord bleu) s'éclaire (`.speaking`) pendant la lecture. Le bouton Muet ne coupe pas la voix : elle ne part qu'au clic.

## 13. Vue intérieure : tableau de bord en vue subjective (v12, v13)
- **Où** : sur les **4 types d'étapes**. Route à 3 voies : cockpit complet en bandeau bas de la fenêtre de route (`.cockpit`, **22 % de sa hauteur**, jamais plus de 25 %) : volant et haut de planche de bord, pare-brise et panneaux dégagés. La voiture vue de dessus se rétrécit (50 × 112) et remonte au-dessus du bandeau.
- **Données** : `cockpit: { type, dash, trim, rim, hub, … }` sur chaque entrée de `VEHICLES` et de `MOUNTS` (`europeData.js`). Dessins SVG dans `cockpitParts(v)` (`app.js`), viewBox 400 × 80, centre du volant en (200, 50). Aucun logo de marque. Les dessins sont immobiles : seul le volant bouge.
- **Types** : `compass` (à pied : boussole de randonnée tenue à la main, pas de volant) ; `handlebar` (vélo : guidon, poignées en caoutchouc, sonnette) ; `round` (Renault : volant rond et compteur ; Volkswagen : en plus un mug de voyage fumant) ; `sport` (Ferrari : méplat, palettes, compte-tours, rouge et carbone ; Porsche : noir et bleu électrique, écran digital épuré) ; `truck` (FlixBus vert et orange, Scania, Volvo, MAN : grand volant quasi horizontal, planche haute et bosselée) ; `service` (Peugeot, Iveco, Citroën, Ford dépanneuse : talkie-walkie sur la console et petit voyant gyrophare **fixe**) ; `offroad` (Land Rover : volant robuste et inclinomètre) ; `cab` (Austin : enseigne « TAXI » lumineuse) ; `tractor` (John Deere vert, Unimog orange : haut du capot, deux gros leviers, boule de manœuvre sur le volant).
- **Direction** : `.ck-steer` tourne selon la voie (voie de gauche −, droite +, ±14° pour un volant, ±7° poids lourd, ±9° guidon, ±22° aiguille de boussole) en 250 ms ; une bonne réponse donne un petit coup de volant (`.ck-nudge`, 0,5 s). `prefers-reduced-motion` : aucune animation.
- **Klaxon** : le moyeu (ou la sonnette, ou la boussole) est un vrai `<button class="ck-horn">` de 56 px, utilisable au clavier, qui appelle `Sound.honk(v)` selon `v.sound` (`siren`, `deep`, `electric`, `bell`, `steps`, sinon `horn`). Le bandeau laisse passer tous les autres clics.
- Quand on change de véhicule au garage en plein trajet, le tableau de bord est redessiné en gardant la position du volant.
- **Version compacte (v13)** : station-service, péage et parking affichent le même dessin dans `#cockpit-slot`, en bas de l'écran de jeu (`.cockpit.compact`, **70 à 90 px**, `clamp(70px, 11vh, 90px)`). L'écran réserve la place (`.with-cockpit` : `padding-bottom` + `min-height`), donc le bandeau est collé au bas de la fenêtre quand il y a de la place, et placé après le contenu sinon : il ne recouvre jamais les pièces, les billets, les pompes ni les places. Le moyeu ou la sonnette klaxonne aussi sur ces écrans. La direction reste droite et donne un petit coup de volant à chaque bonne réponse.
- **Emblème de marque** (`cockpit.emblem` : `shape` `diamond | shield | square | oval | circle`, `bg`, `fg`) : monogramme de la marque au centre du moyeu (R, F, P, I…), **jamais un logo officiel**. À pied et à vélo n'en ont pas.
- **Matières** (`cockpit.mat`) : `carbon` (Ferrari, avec liseré rouge, compte-tours central et manettino), `wood` (Austin, Volkswagen), `stitch` (surpiqûres : Renault, Peugeot, Land Rover), `stripe` (poids lourds). FlixBus : planche vert vif `#73d700`, liseré et moyeu orange `#ff6900`, **billet** posé dessus (`extra: 'ticket'`). Porsche : écran digital « 130 » bleu néon. Austin : **taximètre** allumé (2,40) et enseigne TAXI. Tracteur et Unimog : grand capot coloré à calandre.
- **Gyrophare** (`cockpit.light: [couleur1, couleur2]`, police bleu/rouge, pompiers rouge, ambulance bleu/rouge, dépanneuse orange) : petit bandeau lumineux **fixe** en haut du pare-brise de la route (`.ck-light`, reflet doux, aucune animation), en plus du voyant sur la console.
- **Photos de cockpit photoréalistes (v14, v15)** : `assets/cockpits/NN_type_marque.jpg`, dans l'ordre du Garage (`01_citadine_renault`, `02_course_ferrari`, `03_police_peugeot`, `04_pompiers_iveco`, `05_depanneuse_ford`, `06_bus_flixbus`, `07_citerne_volvo`, `08_poids_lourd_scania`, `09_ambulance_citroen`, `10_taxi_austin`, `11_camping_car_volkswagen`, `12_4x4_land_rover`, `13_tracteur_john_deere`, `14_camion_man`, `15_chasse_neige_unimog`, `16_electrique_porsche`). Fichiers carrés de 2048 px (≈ 2,7 Mo chacun, ≈ 41 Mo au total) : le 4x4 et la Porsche ont des bandes unies en haut et en bas. Le chemin est dans `photo` sur chaque entrée de `VEHICLES` ; à pied et à vélo gardent le dessin SVG.
  - **Repères** (fractions de l'image d'origine, mesurées sur les vraies photos) : `photoHub` = [x, y] du centre du volant (klaxon, cadrage du pied d'écran), `photoRoad` = [x du centre de la route, y du haut des panneaux] dans le pare-brise, `photoBox` = [haut, bas] de la zone utile pour les images à bandes unies. Pour recadrer un véhicule, ne modifier que ces trois valeurs.
  - **Repli** : tant que le fichier d'un véhicule n'existe pas, le dessin SVG (§13) s'affiche. `probePhoto(v)` charge l'image du véhicule actif dès le choix (`refreshTopVehicle`) ; au premier fichier absent, plus aucune demande jusqu'au rechargement (une seule ligne d'erreur réseau dans la console tant que le dossier est vide). Adresse **absolue** (`photoHref`).
  - **Route à 3 voies** : `<img class="ck-photo">` pleine largeur en arrière-plan de la fenêtre (`.road.has-photo`, `object-fit: cover`, 16:9, hauteur ≤ min(46 vh, 440 px)). `layoutPhoto` calcule le cadrage (cover sur la zone utile) : le centre du volant reste visible en bas de la fenêtre et les panneaux restent sous le haut. Les 3 panneaux, de vrais boutons, sont posés sur les 3 voies autour du centre de la route de la photo, avec un écart d'au moins leur largeur : jamais hors de la fenêtre ni l'un sur l'autre (testé sur 16 véhicules × 4 tailles d'écran). Plus de voiture vue de dessus ni de pointillés. Une bonne réponse donne un léger zoom (0,9 s).
  - **Station-service, péage, parking** : une **bande de 70 à 90 px** de la photo (`.cockpit.compact.photo`, largeur ≤ 640 px, centrée) **autour du volant et de la planche de bord**, pas les 15 % du bas de l'image : sur ces photos le bas ne montre que les tapis, les jambes et les sièges, et deux images ont des bandes unies. La bande est centrée verticalement sur `photoHub`. Même réservation de place que la version SVG : jamais de pièce, billet, pompe ni place masquée.
  - **Klaxon** : bouton rond invisible (72 px sur la route, 64 px en pied d'écran) centré sur le centre du volant de la photo (`photoHub`), au clic et au clavier. Anneau doux au clic, contour visible au clavier. Même son que le dessin (`Sound.honk(v)`).
  - **Poids** : ≈ 41 Mo pour les 16 images ; si besoin, des JPEG de 1600 px et moins de 400 Ko suffiraient (les repères sont en fractions, rien à changer).

## 14. Visuels 3D réalistes des véhicules (v16)
- **Fichiers** : `assets/vehicules/NN_type_marque.png` (mêmes numéros et noms que les cockpits : `01_citadine_renault` … `16_electrique_porsche`). Le chemin est dans `img` sur chaque entrée de `VEHICLES`. Ce sont des **découpes à fond transparent**, profil **tourné vers la droite**, recadrées au plus juste, 1000 px de large (≈ 350 à 650 Ko). Les **16 sont présents**. Les fichiers du dossier Drive ne sont pas utilisables tels quels : les 9 premiers étaient des PNG de 2336 × 1752 (≈ 7 Mo) sur un fond gris texturé opaque, les 7 suivants des JPG (≈ 1,3 Mo) sur fond blanc. Tous ont été détourés (modèle `isnet-general-use`, `rembg`) puis recadrés et enregistrés en PNG sous les noms ci-dessus. Pour un nouveau visuel : détourer, recadrer, 1000 px, PNG transparent, même nom.
- **Repli automatique** : `vehicleSide(v)` renvoie un `<img class="veh-side veh-img">` si le fichier est connu, sinon le dessin SVG (`vehicleSideSVG`) et lance `probeVehImg(v)` (une demande par véhicule et par chargement de page). Dès qu'un fichier arrive, `scheduleVehRefresh()` redessine ce qui montre des véhicules, **sans voler le focus clavier**. Si un fichier venait à manquer, la console montrerait une ligne « fichier introuvable » pour lui (une fois par chargement de page, surtout à l'ouverture du garage) ; avec les 16 fichiers, il n'y en a plus aucune.
- **Affichage** : `img.veh-img` (`aspect-ratio: 120 / 56`, `object-fit: contain`, `object-position: 50% 100%` : les roues sont alignées sur le sol d'une carte à l'autre, jamais déformé) dans les cartes du **garage** (grisées et assombries tant que le véhicule est verrouillé), le **bouton du bandeau** (64 × 30 px, 52 × 24 sur petit écran), la **barre des étapes** (le véhicule glisse vers le drapeau), le panneau de déblocage et le garage de la monture.
- **Marqueur de la carte** : `<image>` SVG (`preserveAspectRatio="xMidYMax meet"`) avec une petite ombre. Au repos il est à plat, tourné vers la droite (2,3 × la largeur de référence sur la carte de choix). En trajet (3,4 ×, 1,9 × sur la petite carte) `markTf` garde le véhicule **sur ses roues** : cap vers la droite = profil normal, cap vers la gauche = profil **retourné** (jamais à l'envers), et l'inclinaison est limitée à ±28° pour suivre la route. Les étiquettes de villes évitent le marqueur (`layoutMap`).
- Les vues de dessus (route, parking) et les monture à pied et à vélo restent des SVG.

## 15. Station-service : borne, véhicule et citerne graduée (v17)
- **Références** : le dossier Drive « Euro-Route Maths - Station Service Propre x16 » (16 maquettes, une par véhicule). Elles ne sont **pas** affichées : elles ont servi de guide de mise en scène et de proportions ; tous les chiffres sont dynamiques.
- **Scène** (`renderStation`, `.fuel-wrap` > `.fuel-scene`, ciel et route en CSS) : à gauche la **borne** (rouge arrondie ; **bleue avec un éclair pour la Porsche électrique**, prise au lieu du pistolet), à droite le **véhicule actif** (`assets/vehicules`, profil vers la droite, ou son dessin SVG de repli, remplacé dès que l'image arrive), un **tuyau noir** (SVG, recalculé au redimensionnement) de la sortie de la borne au flanc gauche de la citerne, et le pistolet décroché sur le côté gauche de la borne. Le tracteur tire une citerne remorquée verte dessinée à gauche ; à pied et à vélo la monture est suivie d'une gourde.
- **Borne** : écran sombre vert lumineux (`Ajouté : +X L`, `Pompe : X L`) et 3 boutons sur la façade (`.ctrl.pk`, mêmes classes que les anciens boutons, donc `.ctrl.go` reste le bouton Valider). Le bouton **Valider ✓** (`.fuel-validate`) est en bas à droite de la scène.
- **Citerne** (`buildFuelTank`, `.fuel-tank`, `container-type: size`, polices en `cqh`) : verre transparent avec bouchon, graduations tous les 5 L (0 à 20 L ; 0 à 100 L par 20 si la cible est 100), liquide ambré = niveau de départ (repère chiffré « 8 L ▼ »), liquide vif = ajouté, ligne rouge nette = cible (« Cible : 20 L » en haut à droite). La citerne est **calée par véhicule** : `fuel.tank = [x0, y0, x1, y1]` dans `europeData.js`, en fractions de l'image du véhicule, toujours à l'intérieur de la carrosserie, de la remorque ou de la benne et au-dessus des roues (jamais hors du véhicule). Pour recadrer un véhicule, ne changer que ces quatre nombres.
- **Mise en page** : ≥ 861 px, borne (270 px) à gauche et véhicule à droite ; **tablette en portrait (701–860 px)** : borne en haut à gauche, Valider à sa droite, véhicule dessous sur toute la largeur (citerne plus lisible) ; téléphone : tout en colonne. L'ensemble peut dépasser la colonne centrale (jusqu'à 1040 px) pour que la citerne reste lisible.
- **Bande du cockpit** : `#cockpit-slot.fullbleed` — `position: fixed`, 100 % de la largeur, collée au bas de l'écran, sans marge ni coins arrondis (la page réserve la place en dessous).
- Testé sur les 16 véhicules × 5 tailles d'écran : citerne dans le véhicule, aucune image cassée, boutons ≥ 52 × 60 px, aucun défilement horizontal, Valider visible, aucune erreur de console.
- Correctif au passage (cockpits photo) : les 3 panneaux de réponse glissent d'un bloc dans la fenêtre au lieu d'être serrés un à un contre le bord, ce qui les faisait parfois se chevaucher sur téléphone.


## 16. Péage : borne, plateau et gare de péage (v18)
- `renderPeage` : `.toll-scene.fuel-scene` à trois colonnes (240 px | plateau | 300 px). **Borne** `.toll-machine` (gris métal, écran sombre orange « Tarif » et vert « Payé », bac « Panier » qui se remplit de pièces, fente à billets, bandeau « Il reste à payer »). **Plateau** `.toll-plate` (cadre bois, tapis beige) : billets en haut, pièces et « Ton paiement » en bas avec « Effacer ↺ ». **Gare de péage** `.toll-plaza` : SVG (`tollPlazaSVG`) avec auvent bleu et blanc, panneau PÉAGE / TOLL, guérites, feu tricolore, barrière rayée rouge et blanc qui pivote (`.tp-arm`, 78°), plus le **véhicule actif** (`assets/vehicules`, repli SVG) arrêté devant.
- Classe `.is-open` sur la gare au paiement exact : feu vert, flèche verte, barrière levée. `prefers-reduced-motion` : sans transition.
- Billet de **20 €** (`billSVG`, bleu, fenêtre gothique) ajouté ; `mathGenerator` le propose pour un tarif ≥ 8 € (exemple d'aide glouton compris).
- Même `.fuel-validate` (« Payer / Valider ✓ », en bas à droite) et même bande de cockpit pleine largeur (`.cockpit-slot.fullbleed`) que la station-service. Tablette 701–1000 px : borne et gare sur une ligne, plateau dessous ; téléphone : tout en colonne.
- Testé sur 16 véhicules × 5 tailles d'écran : véhicule dans la gare et avant la barrière, boutons ≥ 56 × 60 px, aucun défilement horizontal, aucune erreur de console.
