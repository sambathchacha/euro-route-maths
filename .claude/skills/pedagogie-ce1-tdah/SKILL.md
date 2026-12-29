---
name: pedagogie-ce1-tdah
description: Règles pédagogiques (programme CE1 français) et ergonomie adaptée TDAH pour Euro-Route Maths. À lire avant d'ajouter ou modifier une question, un mini-jeu, une consigne ou un retour d'erreur.
---

# Pédagogie CE1 + ergonomie TDAH

## 1. Notions autorisées (strictement CE1)

Ne générer **que** ces notions. Toute autre notion (division posée, fractions, décimaux, heures en minutes quelconques, centimes) est interdite.

| Clé (`mathGenerator.js`) | Notion | Bornes |
|---|---|---|
| `complements` | Compléments à 10, 20, 100 | à 100 : par dizaines ou multiples de 5 |
| `addsub` | Additions / soustractions simples | résultats ≤ 100, pas de résultat négatif |
| `doubles` | Doubles et moitiés | doubles ≤ 50+50 ; moitiés de nombres pairs ≤ 100 |
| `tables` | Tables de ×2, ×3, ×4, ×5 | facteur 1 à 10 |
| `compare` | Comparaison `<`, `>`, `=` | nombres ≤ 100 ou petites expressions (ex. `7+5 ? 12`) |
| `heure` | Lecture de l'heure | heures pile et demies uniquement (ex. 3 h, 3 h 30) |
| `monnaie` | Monnaie | euros entiers, pièces 1 € / 2 €, billets 5 € / 10 € ; total ≤ 50 € |
| `reperage` | Repérage sur quadrillage (Parking) | grille ≤ 5 colonnes (A–E) × 4 lignes (1–4), case codée « B3 » |

Le Mode Mentor (adulte) peut restreindre la génération à une seule de ces clés.

### Progression en calcul (additions, soustractions, problèmes)
Détail et décisions : `docs/PLAN_PEDAGOGIQUE.md` (à lire avant de toucher à `js/progression.js`, `js/arith.js`, `js/problems.js` ou au mélange de `js/app.js`).
- Trois parcours **indépendants** (additions 1A-2C, soustractions 3A-4C, problèmes 5A-6C), chacun de 3 paliers (≤ 20, ≤ 50, ≤ 99). Une position est validée par **8 réussites au premier essai sur les 10 dernières** ; réussites avec aide et abandons sont enregistrés à part, jamais comptés ; aucun retour en arrière automatique (suggestions à l'adulte seulement).
- Questions de parcours : **pavé numérique** (étapes 1 à 4 et 6) ; étape 5 = compréhension seule (le jeu affiche le calcul). Générateur par prédicats exacts : jamais de retenue avant 2A, d'échange avant 4A.
- Erreurs : signatures = **hypothèses** (message prudent, jamais « tu as oublié la retenue »). Aides progressives : blocs, droite graduée, pas à pas. Un seul envoi à la fois (pas de double validation).
- Mélange automatique (parcours ≈ 80 %, détente ≈ 20 %, jamais 3 fois la même source) ; le parcours imposé par le Mentor est prioritaire.
- **Multiplications (tables) : désactivées par défaut**, activables dans le Mentor, jamais comptées dans la maîtrise.
- Bloc `skills` d'une version future : conservé tel quel, jamais lu ni écrasé.

## 2. Ergonomie TDAH (non négociable)

- **Étapes ultra-courtes** : 3 questions maximum entre deux villes. Jamais plus.
- **Un seul élément à la fois** : une question visible à la fois, pas de liste, pas de pop-up empilés. Les éléments décoratifs ne bougent pas pendant la réflexion.
- **Consignes < 10 mots** : vérifier en comptant les mots (ex. « Choisis la bonne voie ! » = 4 mots). Utiliser le tutoiement, des verbes d'action.
- **Aucun chronomètre stressant** : pas de compte à rebours, pas de barre de temps, pas de score de vitesse. La voiture avance seulement quand l'enfant répond.
- **Erreur = aide, jamais punition** :
  - ne jamais retirer d'étoiles ;
  - ne jamais faire reculer la voiture ni la progression ;
  - afficher automatiquement une **aide visuelle** (points/dizaines, droite numérique, pièces dessinées, horloge commentée) ;
  - message bienveillant (« Presque ! Regarde l'aide. ») et nouvel essai sur la même question.
- **Récompense immédiate** : son + animation courte (< 1 s) à chaque bonne réponse ; badge pays à chaque ville.
- **Cibles larges** : boutons ≥ 64 px, gros contrastes, police lisible (≥ 22 px pour la question).
- **Prévisibilité** : même structure d'écran pour chaque mini-jeu (consigne en haut, zone de jeu au centre, aide en bas).
- **Respect de `prefers-reduced-motion`**.

## 3. Check-list avant commit

- [ ] Toute question générée appartient au tableau §1 et respecte les bornes.
- [ ] Chaque consigne affichée fait moins de 10 mots.
- [ ] Aucune logique ne décrémente `stars` ni la progression.
- [ ] Chaque question a une fonction d'aide (`hint`) non vide.
- [ ] Pas de `setTimeout` qui fait échouer une question.

## Aides visuelles automatiques (v3)
Après une erreur, sans retirer d'étoile : barres de dizaines + cubes d'unités (addition, soustraction, compléments, avec cubes fantômes pour le manque) ; droite graduée à bonds « +N km » à partir de la 2ᵉ erreur et pour les comparaisons ; groupes de voitures pour les tables ×2 à ×5.

## Carte calme (v6)
Sur la carte, un seul signal animé : le halo jaune des villes où l'enfant peut aller. Le point de départ est un anneau bleu **immobile** ; aucun numéro d'autoroute sur les lignes (seulement dans les panneaux de destination). Moins d'éléments à l'écran = moins de distraction.

## Mode Histoire par chapitres (v7)
- Ch1 : à pied dans Strasbourg (0 ★, 4 lieux seulement, nombres ≤ 20). Ch2 : à vélo dans toute l'Alsace, jusqu'à Kehl de l'autre côté du Rhin (15 ★). Ch3 : en voiture en France (35 ★, garage ouvert). Ch4 : l'Europe avec le passeport (70 ★).
- Une seule barre d'objectif est visible : « Prochain objectif : Débloquer le Vélo (12 / 15 ★) ». Un seul but à la fois, jamais de liste.
- Le passage de chapitre est une célébration courte (≤ 1 s de confettis), avec **un seul gros bouton** principal (« Partir… ») et un bouton secondaire discret pour rester.
- Les mini-jeux gardent leur notion mais changent d'habillage selon la monture : gourde du randonneur, ticket de tram, boulangerie, chalet de Noël, arceaux à vélos. Le vocabulaire reste celui du CE1.
- Accueil : deux choix seulement (Histoire, ou Libre avec 3 grandes cartes). Tout se fait au clic comme au clavier (Tab, Entrée, Échap).

## Carte postale d'arrivée (v9)
- Écran d'arrivée : « Bienvenue à [Ville] ! », puis **une seule** carte postale (image + monument + une phrase découverte), puis le badge, les étoiles et un seul gros bouton. Il n'y a plus de seconde anecdote (`fact`) à côté.
- `funFact` : une seule phrase, vraie, concrète, avec des nombres ronds qu'un CE1 peut se représenter (« 12 mètres », « 50 000 spectateurs »). Le monument est en ≥ 1,35 rem gras et la phrase en ≥ 1,25 rem.
- La photo n'est jamais une attente : le dessin s'affiche immédiatement, et la photo se fond par-dessus seulement si elle arrive (pas de chargement visible, pas de saut de mise en page grâce au cadre en 3:2).

## Étapes, voix et bilan (v10)
- **Barre des étapes** (`#step-bar`, au-dessus de la consigne) : « Étape 1 / 3 », une ligne, le véhicule choisi (icône de profil) et un drapeau à damier. Le véhicule glisse (≤ 0,8 s) d'un point au suivant **seulement après une bonne réponse** ; il ne recule jamais et une erreur ne le bouge pas. Aucun chronomètre, aucun compte à rebours, aucune vitesse mesurée.
- **« 🔊 Écouter »** (`#btn-listen`, à côté de la consigne ; aussi sur la carte postale d'arrivée et dans l'album) : lit en français (`fr-FR`, débit 0,95) la consigne puis les données de la question (« 7 plus combien égale 10 »), **jamais la réponse**. Sans synthèse vocale dans le navigateur, le bouton est masqué (`hidden`), sans erreur. La lecture s'arrête au changement de question ou d'écran.
- **Bilan de la séance** (Mode Mentor, « 📊 Bilan de la séance ») : par compétence, réussites au premier essai / questions terminées (✅ si tout du premier coup, sinon ⚠️ et nombre d'erreurs), plus le nombre de trajets terminés. Compétences : Additions ; Soustractions / Compléments ; Multiplications (tables, doubles et moitiés) ; Monnaie & Péage. Comparer, heure et repérage ne sont pas comptés. Gardé **en mémoire seulement** (rien dans la sauvegarde) ; « Remettre à zéro le bilan de séance » ne touche ni aux étoiles, ni aux véhicules, ni aux trajets du suivi.

## Vue intérieure (v12)
- Le tableau de bord ne prend que **22 % de la fenêtre de route** et n'a aucune animation continue : le volant ne tourne que quand l'enfant change de voie ou valide (≤ 0,5 s). Pas de voyant clignotant, pas de compteur qui bouge : rien ne distrait pendant le calcul.
- Le klaxon du moyeu ou de la sonnette est un jeu au clic, jamais une consigne ; il n'a aucun effet sur la question, les étoiles ou la progression.
- **Sur toutes les étapes** : route à 3 voies = cockpit complet (22 % de la route) ; station-service, péage, parking = version **compacte de 70 à 90 px en bas d'écran**, qui ne cache jamais les pièces, billets, pompes ni places de parking (l'écran réserve sa place). L'enfant voit toujours dans quel véhicule il voyage, sans élément de plus à traiter.
- Les emblèmes sont de simples monogrammes (pas de logos de marque) ; le gyrophare est fixe, jamais clignotant.
- **Photos de cockpit** (`assets/cockpits/`) : quand elles existent, elles remplacent le dessin sans changer la structure de l'écran. Sur la route, les 3 panneaux restent aussi grands (≥ 84 px), jamais l'un sur l'autre, un par voie du pare-brise ; sur les autres étapes seule une bande de 70 à 90 px autour du volant apparaît, sous les pièces, billets, pompes et places. Aucun élément animé en continu.

## Véhicules réalistes (v16)
- Les véhicules du garage, du bandeau, de la barre des étapes et de la carte sont des images 3D réalistes quand le fichier existe (sinon le dessin). Toujours de profil, tournés vers la droite, jamais déformés ni à l'envers : le sens de lecture reste le même pour l'enfant, et le véhicule gagne en reconnaissabilité sans ajouter d'élément à l'écran.
- Un véhicule verrouillé reste grisé et assombri : le but à atteindre se voit, sans couleur qui attire l'œil.

## Station-service refondue (v17)
- **Une seule chose à faire** : amener le liquide jusqu'à la ligne rouge. La borne (à gauche) n'a que trois gros boutons (−1 L, +1 L, +5 L ; −5, +5, +10 pour une cible de 100), tous ≥ 56 × 60 px, avec un petit « tic » sonore à chaque appui (plus long pour +5, doux en butée).
- **Écran de la borne**, en temps réel : « Ajouté : +X L » (le dernier appui) et « Pompe : X L » (le total ajouté). Aucun chiffre de réponse n'est donné à l'avance : la citerne affiche seulement le niveau de départ (« 8 L ▼ »), les graduations tous les 5 L et la cible (« Cible : 20 L »), jamais le nombre de litres manquants. Après **deux erreurs**, une zone en pointillés dans la citerne indique « + N L » (aide, pas punition ; rien ne recule).
- Le liquide du départ reste ambré ; ce que l'élève ajoute est une seconde couche, plus vive, qui monte et descend en direct (≤ 0,35 s, aucune animation en boucle). Au-delà de la cible, la partie en trop est hachurée en rouge doux.
- À pied et à vélo (début du Mode Histoire) : une gourde graduée à côté du randonneur ou du vélo (« Remplis ta gourde jusqu'au trait ! », 6 mots).
- Clavier : ↑ → + ou = ajoutent, ↓ ← − enlèvent, Entrée valide. Le bouton **Valider ✓** est en bas à droite, la bande du cockpit en dessous, sur toute la largeur de l'écran.


## Péage refondu (v18)
- Une seule action : composer le montant exact. Borne à gauche : « Tarif : 17 € » en grand, « Payé : X € » et « Il reste à payer : X € » en direct (« Trop payé : X € » si on dépasse, en orange doux, jamais de punition). Plateau au centre : billets 20 / 10 / 5 € et pièces 2 / 1 € avec leur bouton « + X € » (≥ 56 × 60 px), zone « Ton paiement » (chaque pièce ou billet déposé se retire d'un clic) et « Effacer ↺ ». Le billet de 20 € n'apparaît qu'à partir d'un tarif de 8 €.
- Montant exact : le feu passe du rouge au vert, la flèche s'allume et la barrière se lève (0,9 s). Aucun feu qui clignote, aucune alarme.
- À pied (ticket de tram) et à vélo (boulangerie) : même mécanique, décor adapté, sans véhicule réaliste.
- Maquette de référence : dossier Drive « Euro-Route Maths - Peage Maquette » (non affichée : tout est dynamique).
