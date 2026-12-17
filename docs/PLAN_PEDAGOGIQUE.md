# Plan pédagogique d'Euro-Route Maths : version 4 (définitive)

> Document de référence et de suivi. **À relire en premier après un compactage de contexte.**
> Dernière mise à jour : voir le tableau d'avancement (§10). Langue de travail avec le commanditaire : français.

## 1. Contexte et règles de travail

Public : enfant de CE1 (7-8 ans) en difficulté en additions, soustractions et compréhension des problèmes.
Objectif : faire évoluer le jeu avec une progression pédagogique en six étapes, **sans toucher à la progression géographique**
(étoiles, véhicules, chapitres, cartes, Mode Histoire : indépendants de la maîtrise mathématique, aucune pénalité).

Règles imposées par le commanditaire :
- Travailler sur la branche `claude/progression-pedagogique-dev` (développement). La branche de publication est
  `claude/sharp-brahmagupta-1nmg1a` (artefact publié) : **ne rien y pousser**.
- **Ne rien publier, ne rien fusionner dans `main`.**
- Codex développe en parallèle le monde immersif 3D dans `travel-world/` (branche `feature/travel-world`) : **ne pas toucher à ce chantier.**
- Un commit par phase ; mettre à jour ce document après chaque phase.
- Éviter les vérifications redondantes ; documenter (§11) les anomalies préexistantes non bloquantes plutôt que les corriger.
- Ne pas négliger les tests essentiels.
- Regroupement en blocs : **Bloc 1** phases 0-4 (fondations) ; **Bloc 2** phases 5-7 (apprentissage et interfaces) ;
  **Bloc 3** phases 8-10 (Mentor, récompenses, mini-jeux) ; **Bloc 4** phase 11 (finalisation).
  Autorisation donnée d'enchaîner les phases 1 à 4 sans validation intermédiaire ; arrêt et bilan global à la fin de la phase 4.
- Règles du jeu à toujours respecter (skills `.claude/skills/pedagogie-ce1-tdah` et `game-feel-vehicules`) : pas de chronomètre, erreur = aide
  (jamais d'étoile retirée ni de recul), consignes de moins de 10 mots, cibles ≥ 56 px, `prefers-reduced-motion`, tutoiement.

## 2. Décisions validées

**Organisation.** Trois parcours indépendants : additions (étapes 1-2), soustractions (3-4), problèmes (5-6). Chacun a sa position, ses scores, ses erreurs.
Chaque étape a 3 paliers (A ≤ 20, B ≤ 50, C ≤ 99) : 6 positions par parcours.

**Maîtrise.** Une position est validée avec **8 réussites au premier essai sur les 10 dernières questions** de la position (fenêtre de 10 obligatoirement pleine).
Les réussites après aide sont enregistrées à part (jamais comptées). Une question abandonnée n'entre jamais dans la fenêtre.

**Problèmes.** Parcours ouvert dès le début, sans seuil. Étape 5 = compréhension seule : choix des nombres et de la démarche, puis le jeu **affiche** le calcul et son résultat
(aucune saisie). Étape 6 : saisie du résultat. Deux maîtrises indépendantes : **compréhension** (bonne démarche et bons nombres) et **calcul** (résultat juste) ; une
difficulté de calcul ne bloque jamais la compréhension. « Résolution complète maîtrisée » = compréhension 6C **et** calcul additions 6C **et** calcul soustractions 6C (tous gagnés, pas débloqués par l'adulte).
Plusieurs démarches correctes sont acceptées (ex. quantité manquante : soustraction ou complément `a + ? = c`).
Les nombres des problèmes suivent le niveau de l'enfant dans le parcours de l'opération (60 % position courante, 40 % inférieure) ; **aucun plafond lié au palier de compréhension**.
Un problème exigeant une retenue ne sort que si l'addition est ≥ 2A ; avec échange que si la soustraction est ≥ 4A.

**Calcul en problème.** Deux fenêtres indépendantes `calc.add` et `calc.sub` (paliers A, B, C selon la classe des nombres). Les compléments à l'addition forment un sous-type
distinct (`complement`) rattaché à `calc.add` mais **n'entrent pas dans la fenêtre de validation** (ils n'évaluent pas la retenue).

**Saisie numérique** (pavé à l'écran + clavier, 3 chiffres max) pour les étapes 1 à 4 et 6 ; choix de l'opération à l'étape 5.

**Mini-jeux conservés** : route, station, péage, parking fournissent le contexte. Catégories de questions : *parcours* (comptent dans la maîtrise), *détente véritable*
(heure, repérage, comparer, doubles et moitiés ; ~20 % des questions, hors maîtrise), *exercices hérités non adaptés* (compléments de la station, monnaie du péage et de la route,
comptage du parking ; ne comptent ni en maîtrise ni en détente). **Multiplications (tables ×2 à ×5) : facultatives, désactivées par défaut, y compris pour les sauvegardes existantes ;
activables dans le Mentor** (`options.tables` = 0 / 1 : ×2 et ×5 facteurs ≤ 5 / 2 : ×2 à ×5 facteurs ≤ 10), comptées comme détente, jamais en maîtrise.

**Mélange automatique** des parcours par question, avec garde-fous (jamais 3 fois de suite la même source ; chaque source au moins une fois toutes les 8 questions de parcours).
Poids : `taux = (F+2)/(n+4)` (n = taille réelle de la fenêtre), `manque = 1−taux`, `couverture = (10−n)/10`, `ancienneté = min(1, jours/7)`,
`poids = 1 + 0,5·manque + 0,5·couverture + 0,5·ancienneté`. Poids des mini-jeux qui n'ont que des exercices hérités : **0,25** (route ≈ 57 % avant la phase 10).
Choix de l'opération d'un problème : même formule sur `calc.add`/`calc.sub`, **plancher 30 %** par opération.
**Le parcours imposé par le Mentor (`focus`) est prioritaire sur toutes les contraintes du mélange** (répétition, passage garanti, détente, hérités) ;
restent actifs le rappel d'une question sur huit et, dans les problèmes, le plancher de 30 %.

**Rappel** : une question sur huit d'un parcours vient de la position précédente ; comptée dans `stat`, pas dans la fenêtre.
**Abandons** : enregistrés séparément (`ab`), seulement après au moins une interaction ; jamais dans la fenêtre ; aucune pénalité dans le jeu ; ils nuancent la lecture dans le Mentor
(« 8/10 · 3 abandons », « à confirmer ») et déclenchent au plus une suggestion.
**Signatures d'erreur = hypothèses**, jamais des diagnostics : stockées `h_…`, messages formulés avec réserve (« peut-être… ? »), valeur ambiguë → `ambigu`, aucune décision automatique.
**Aucun retour en arrière automatique** ; une difficulté persistante déclenche seulement une suggestion à l'adulte (Mentor) : débloquer, revenir, figer, remettre à zéro.
**Récompenses** : 18 cartes postales bonus (une par position validée) et petites célébrations ; jamais bloquantes.
**Sauvegarde** : progression pédagogique **locale** (bloc `skills`), code de transfert à 6 caractères **inchangé**.
**Bloc `skills` d'une version future inconnue** : jamais écrasé, conservé octet pour octet, lecture désactivée.

## 3. Positions : prédicats exacts (générateur)

Notation : a = 10·ta + ua, b = 10·tb + ub ; résultat ≥ 1 ; « pas de retenue » : ua+ub ≤ 9 et ta+tb ≤ 9 ; « pas d'échange » : ua ≥ ub et ta ≥ tb.

| Pos. | Formes (part) | Contraintes |
|---|---|---|
| 1A | a,b ∈ 1..9 somme ≤ 9 (50 %) ; a ∈ 10..18 + b ∈ 1..9 (50 %) | ua+b ≤ 9 ; résultat ≤ 19 |
| 1B | dizaines rondes + dizaines rondes (25 %) ; ronde + unité (25 %) ; a ∈ 21..48 (ua ≥ 1) + unité (50 %) | pas de retenue ; résultat ≤ 50 ; jamais deux nombres non ronds à deux chiffres |
| 1C | deux chiffres + unité, résultat 50..99 (40 %) ; deux chiffres + deux chiffres non rond (40 %) ; + dizaine ronde (20 %) | pas de retenue ; ≤ 99 |
| 2A | a,b ∈ 2..9 somme 11..18 (80 %) ; a ∈ 11..19 + b avec somme = 20 (20 %) | retenue des unités obligatoire |
| 2B | a ∈ 11..48 (ua ≥ 1) + b ∈ 2..9 | ua+b ≥ 10 ; ≤ 50 |
| 2C | deux chiffres + b ∈ 2..9 (40 %) ; deux chiffres + deux chiffres (60 %) | ua+ub ≥ 10 ; ta+tb+1 ≤ 9 ; ≤ 99 |
| 3A | a ∈ 2..9 − b < a (60 %) ; a ∈ 11..19 − b ≤ ua (30 %) ; a ∈ 11..19 − 10 (10 %) | jamais d'échange |
| 3B | ronde − ronde (30 %) ; a ∈ 11..50 − unité ≤ ua (40 %) ; a ∈ 21..50 non rond − dizaine ronde (30 %) | pas d'échange ; ≤ 50 |
| 3C | deux chiffres − deux chiffres non rond (60 %) ; a ∈ 51..99 − dizaine ronde (20 %) ; a ∈ 51..99 − unité ≤ ua (20 %) | pas d'échange ; ≤ 99 |
| 4A | a ∈ 11..20 − b ∈ 2..9 | ua < b (échange obligatoire) |
| 4B | a ∈ 21..50 − b ∈ 2..9 | ua < b ; jamais de b à deux chiffres |
| 4C | a ∈ 21..99 − b à deux chiffres non rond (75 %) ; a ∈ 51..99 − b ∈ 2..9 (25 %) | ua < ub ; (ta−1) ≥ tb : un seul échange ; ≤ 99 |

Le générateur tire dans l'ensemble des couples valides (filtre par prédicat). Un classifieur indépendant calcule les traits (retenue/échange des unités et des dizaines, taille) ;
les tests énumèrent tous les couples de 0 à 100.

Erreurs typiques (hypothèses) — additions : `concat` (234), `wrong_place` (63), `carry_forgot` (55), `carry_block` (515), `off1`, `op_inverse` ;
soustractions : `op_inverse` (81), `swap_col` (43), `tens_not_reduced` (47), `one_digit`, `stop_at_ten`, `off1` ; problèmes : `op_wrong`, `num_unused`, `num_missing`, `order_swapped`, `keyword_trap`.

Problèmes — situations : 5A réunir, retirer ; 5B + comparer, partie manquante ; 5C et 6A-6C + donnée inutile, mots-pièges.
Démarches acceptées : réunir `a+b` ; retirer `a−b` ou `b+?=a` ; comparer `grand−petit` ou `petit+?=grand` ; partie manquante `total−partie` ou `partie+?=total`.
Gabarits : 2 phrases au plus, 12 mots maximum par phrase, thème voyage.

## 4. Structure des données (bloc `skills`, état version 4)

```
skills: {
  v: 1, focus: null /* "add"|"sub"|"prob" */, detente: true, options: { tables: 0 },
  tracks: {
    add:  { pos: 0, win: [], ok: [0,0,0,0,0,0], stat: [{n,f,h,e,ab}×6], err: {}, last: "" },
    sub:  { même structure },
    prob: { pos: 0, win: [], ok: [0×6], stat: [...×6], err: {}, last: "",          // COMPRÉHENSION
            calc: { add: { pos: 0, win: [], ok: [0,0,0], stat: [{n,f,h,e,ab}×3], err: {}, complement: {n,f,h,e,ab}, low: 0, last: "" },
                    sub: { pos: 0, win: [], ok: [0,0,0], stat: [...×3], err: {}, low: 0, last: "" } } }
  },
  days: { "AAAA-MM-JJ": { add:[f,h,e,ab], sub:[...], comp:[...], cadd:[...], csub:[...], x:{ "cat:h_type": n } } },   // 30 jours
  mix: { hist: "" /* 50 derniers codes a s p d l */ },
  legacy: { n: 0, by: {} }, rewards: [ "add:0", ... ], log: [ { d, t, from, to, by } ]  // 20 actions du Mentor
}
```
Fenêtres : `"F"` (réussi seul) ou `"H"` (réussi avec aide), 10 au plus. `ok` : 0 non validé, 1 gagné, 2 débloqué par l'adulte.
Rien dans ce bloc n'est lu par les étoiles, véhicules, chapitres, cartes ni le code de transfert, et inversement.

## 5. Sauvegardes et versions

| Situation | Comportement |
|---|---|
| Pas de `skills` (v1, v2, v3) | Bloc initial ajouté (version d'état 4) ; le reste est conservé ; `mentorNotion = "addsub"` devient `null` ; tables désactivées |
| `skills.v` supporté | Lu puis assaini champ par champ ; copie brute dans `euroRouteMaths.skillsBackup` si une réparation a lieu |
| `skills.v` **supérieur** | Bloc ni lu, ni modifié, ni supprimé : conservé à l'identique, progression pédagogique désactivée, message dans le Mentor |
| `version` d'état supérieure à 4 | Numéro non ramené à 4 ; champs inconnus conservés |
| « Effacer toute la progression » | Efface aussi `skills` (avertissement explicite si un bloc futur existe) |

## 6. Tests (voir `tests/README.md`)

`npm test` (Node ≥ 20, sans dépendance) ; `npm run test:e2e` (Playwright, facultatif) ; `npm run test:capture` régénère les références **uniquement** pour un changement voulu.
Le jeu est chargé dans un contexte `vm` isolé (`tests/helpers/load-game.js`) : **comparer avec `plain(...)`** (objets d'un autre contexte) et fixer l'aléatoire (`seededRandom`).

## 7. Fichiers

Nouveaux : `js/progression.js` (moteur, mélange, suggestions, assainissement), `js/arith.js` (générateur additions/soustractions par prédicats ; ajouté au plan initial pour garder `mathGenerator.js`
inchangé jusqu'à l'intégration), `js/problems.js` (problèmes), `tests/*`, `docs/PLAN_PEDAGOGIQUE.md`. Modifiés plus tard : `js/app.js`, `css/style.css`, `index.html`, `js/europeData.js` (18 cartes bonus), `js/mathGenerator.js`, skills, README.

## 8. Décisions techniques de mise en œuvre (prises pendant le développement)

**Phase 1 (moteur, `js/progression.js`, `ERM.Progress`).**
- Schéma complété : chaque parcours et chaque fenêtre de calcul porte `rec` (10 dernières issues `F`/`H`/`A`, `A` = abandon, sert aux suggestions) ;
  `calc.add.complement` a ses propres erreurs (`err`) ; `calc.*.low` compte les calculs dont les nombres étaient trop petits pour le palier visé (non éligibles) ;
  `days[...].x` agrège les erreurs par `catégorie:h_type` (suggestion « 5 occurrences en 30 jours »).
- Catégories de jours : `add`, `sub`, `comp` (compréhension), `cadd`, `csub` ; chaque entrée vaut `[réussis seuls, avec aide, erreurs, abandons]`.
- Statistiques : un calcul est compté au palier de calcul **en cours** ; il n'entre dans la fenêtre que si la classe de ses nombres (0 : ≤ 20, 1 : ≤ 50, 2 : ≤ 99) atteint ce palier.
- Rappel : `recordMain(..., { recall: true })` compte dans `stat` de la position précédente, jamais dans la fenêtre ; sans effet en position 0.
- Mélange : `pickGame` (poids 1 / 0,25), `pickSource` (priorité absolue au `focus`, puis détente, garde-fous, poids lissés), `pickProblemOp` (plancher 30 %), `gameSources(adapted)` décrit ce que chaque
  mini-jeu sert (à passer à `adapted` mini-jeu par mini-jeu en phase 10). La probabilité de détente est le « retard » sur 20 % des 50 dernières questions, plafonné à 60 %.
- Le plancher de 30 % du choix de l'opération des problèmes n'est presque jamais atteint (le rapport maximal des poids est 2,5) : c'est une garantie de sécurité.
**Phase 2 (générateur, `js/arith.js`, `ERM.Arith`).**
- Fichier séparé de `mathGenerator.js` (inchangé : les références de la phase 0 restent valables jusqu'à l'intégration en phase 5). Non encore chargé par `index.html`.
- Chaque position = liste de formes (id, part, prédicat) ; le tirage est uniforme dans l'ensemble des couples (a, b) ∈ [0, 100]² qui vérifient la forme choisie (`pairs`). Un **plafond** `fits()` est écrit séparément
  (traits calculés par `features()`), et les tests énumèrent les 10 201 couples : aucun couple hors plafond n'est généré, tout couple généré respecte le plafond.
- Choix de détail par rapport au tableau §3 : 1B plafonné à 50 (20 + 30 accepté) ; 3A exclut a = 10 et a = 20 (ils exigeraient un échange) ; l'échange sur un zéro des unités (ex. 40 − 6, 60 − 25) est accepté en 4B/4C comme échange simple.
- Question : `{ kind:'arith', track, pos, posId, op, a, b, result, answer, form, classIdx (0 ≤ 20, 1 ≤ 50, 2 ≤ 99), prompt, consigne, signatures[{type,value}], guided[], hint }`.
  `hint` réutilise le type `blocks` (dizaines et cubes, droite graduée) déjà géré par l'interface ; `guided` = modèle en 1 à 4 petites étapes pour la 3ᵉ erreur.
- `classify(op, a, b, typé)` : réponse juste → `null` ; une seule hypothèse → `{type, message}` ; plusieurs → `ambigu` (message neutre) ; aucune → `other`. Messages avec réserve (« ? » ou « peut-être »), moins de 10 mots.
- **Écart avec le plan v4** : avec 20 % de détente et le poids 0,25, la part de questions de parcours avant la phase 10 est d'environ **43 %** (add 13,6 / sub 13,8 / prob 13,2 / détente 19,7 / hérités 39,7) et non 55 % :
  l'arithmétique ne permet pas 55 % (route ≈ 57 % des questions, dont une partie en détente). Après adaptation des mini-jeux : parcours ≈ 81 %, détente ≈ 19 %. Si 43 % est jugé trop bas, le levier est le poids 0,25 (validé par le commanditaire).

## 9. Reprise après compactage — marche à suivre

1. `git checkout claude/progression-pedagogique-dev` ; `git log --oneline | head` ; lire §10 (état d'avancement) puis le journal de la dernière phase.
2. `npm test` doit être vert avant toute modification. Les suites navigateur : `node tests/e2e/run.js <nom>` (Playwright requis ; plus de 13 minutes en entier : ne lancer que les suites concernées).
3. Ne pas toucher à `travel-world/` (Codex), ne pas pousser sur `claude/sharp-brahmagupta-1nmg1a`, ne rien publier, ne rien fusionner dans `main`.
4. Un commit par phase, message en français avec les lignes `Co-Authored-By` et `Claude-Session` ; mettre à jour ce document avant de committer.
5. Les mémoires du projet (outil mémoire) contiennent un pointeur vers ce document.

## 10. État d'avancement

| Phase | Bloc | Contenu | État | Commit |
|---|---|---|---|---|
| 0 | 1 | Filet de tests de non-régression | Terminée | `aed411f` |
| 1 | 1 | Moteur de progression (données, règles, mélange) sans interface | Terminée | voir journal |
| 2 | 1 | Générateur additions / soustractions + signatures d'erreur | Terminée | voir journal |
| 3 | 1 | Banque et générateur de problèmes | Terminée | voir journal |
| 4 | 1 | Sauvegarde, assainissement, migration, bloc futur | Terminée | `3efd20e` |
| 5 | 2 | Pavé numérique, route, reconnaissance d'erreurs, échelle d'aides | Terminée | voir journal |
| 6 | 2 | Branchement du mélange, pondération des mini-jeux, détente | Terminée | voir journal |
| 7 | 2 | Écrans des étapes 5 et 6 | Terminée | voir journal |
| 8 | 3 | Mode Mentor (vue, déblocage, retour, suggestions, tables, focus) | Terminée | voir journal |
| 9 | 3 | 18 cartes bonus et célébrations | Terminée | voir journal |
| 10 | 3 | Adaptation de la station, du péage et du parking | Terminée | voir journal |
| 11 | 4 | Skills, README, vérification complète ; publication à la demande du commanditaire | Terminée (hors publication) | voir journal |

## 11. Anomalies préexistantes documentées (non corrigées)

1. Station et péage : la bande de cockpit est fixe sur toute la largeur ; sur tablette en portrait le bas du plateau passe dessous tant qu'on ne défile pas (la page réserve la place).
2. Un double toucher rapide sur une voie déjà sélectionnée valide deux fois la même réponse (deux erreurs comptées si elle est fausse) — à traiter avec le pavé numérique (phase 5).
3. Le générateur propose le billet de 20 € à partir d'un tarif de 8 € (comportement actuel, protégé par les références).
4. Les tests de navigateur sont longs (environ 13 minutes) : exécuter seulement les suites concernées.

## 12. Journal des phases

### Phase 11 (terminée, publication non faite)
Skill `pedagogie-ce1-tdah` (section Progression en calcul) et README mis à jour. Vérification complète : `npm test` + `node tests/e2e/run.js` (toutes les suites). **Rien n'est publié ni fusionné dans `main`** : la publication reste à décider par le commanditaire.

### Phase 10 (terminée)
`ADAPTED = { station, peage, parking }` : les quatre mini-jeux servent désormais les parcours (poids de choix égaux). Station-service, péage et parking posent les questions de calcul et de problème avec les mêmes écrans (pavé, démarche) sous un **bandeau du mini-jeu** (⛽ / 🛂 / 🅿️) et le cockpit compact ; le parking garde en plus le repérage comme vraie détente.
Mesure : parcours ≈ 81 %, détente ≈ 19 % des questions. Les exercices d'origine (compléments de la station, monnaie du péage, comptage du parking) ne sortent plus du mélange mais restent accessibles par la notion choisie dans le Mentor (suites fs2, fs3, pg2, pg3 inchangées).
Limite assumée : l'adaptation est un habillage (même saisie dans les quatre lieux) ; refaire les mécaniques propres (pompe, pièces, case de parking) pour les calculs reste une amélioration possible, non requise par le plan.
Tests : `sk2` mis à jour (quatre mini-jeux, parcours ≥ 72 %, focus) ; ph3, e2e3, fs2, pg2, sk1, sk3, sk5 verts.

### Phase 9 (terminée)
- `ERM.Data.BONUS` (js/europeData.js) : 18 cartes (add 0-5, sub 0-5, prob 0-5), id = clé de `skills.rewards`, faits courts et vrais.
- À la validation d'une étape (`recordMain` → `validated`), petite fête non bloquante sous le message (`showBonusToast` : icône, « Nouvelle carte », bouton Voir, fanfare, pas d'animation avec `prefers-reduced-motion`) ; le jeu continue.
- Album : les cartes gagnées suivent les cartes postales des villes (même navigation ◀ ▶, lecture vocale) ; `openAlbum(id, bonusId)`.
- Tests : `tests/e2e/sk5.js` ; test Node sur les 18 cartes. `npm test` 119 verts ; pc vert.

### Phase 8 (terminée)
Section « 🧭 Progression en calcul » du Mentor (`skillsSection` dans `js/app.js`, styles `.skill-*`), au-dessus du choix de notion :
- Vue par parcours (additions, soustractions, problèmes) : étape courante, 6 étapes (✓ gagnée, ⏩ débloquée par l'adulte, ● courante), fenêtre (« X réussites seules sur n (il en faut 8 sur 10) », aides, abandons, « à confirmer »), et les deux calculs de problèmes (paliers A-C). « Résolution complète maîtrisée » signalée.
- Actions en **deux touchers** (confirmation qui expire en 4 s), notées au journal (20 dernières) : débloquer la suite, revenir en arrière (acquis conservés), se concentrer sur un parcours (`focus`), remettre à zéro (cartes bonus acquises conservées).
- Réglages : détente (case), multiplications Désactivées / ×2 et ×5 / ×2 à ×5. Suggestions affichées, jamais appliquées seules.
- Bloc `skills` futur : message explicatif, aucune commande. La notion « Additions et soustractions » garde son sens de la phase 5.
- Test : `tests/e2e/sk4.js` (tablette portrait). `npm test` 118 verts ; f13 vert.
- **Reprise** : phase 9 (18 cartes bonus, `rewards` déjà alimenté par `recordMain`) puis 10 (station, péage, parking) ; aucune des deux commencée.

### Phase 7 (terminée)
`renderProblem` (js/app.js), servi par le mélange (source `prob`, `Problems.make`, rappel 1/8, 6 derniers gabarits en mémoire) :
- Temps 1 (étapes 5 et 6) : le texte est lu à voix haute (`questionSpeech` lit consigne + texte) ; les nombres sont des boutons (≥ 56 px, numérotés dans l'ordre de sélection), trois signes (＋, −, ＋ ? = ≥ 64 px) ; `Problems.judge` juge la démarche (plusieurs démarches acceptées, complément compris).
  Échelle d'aides : 1ʳᵉ erreur = message prudent ; 2ᵉ = nombres utiles soulignés ; 3ᵉ = le calcul modèle. Anti double validation (`busy`, 450 ms).
- **Étape 5 (5A-5C)** : compréhension seule, le jeu affiche lui-même `calcul = résultat`, aucune saisie. Compréhension enregistrée (F / H).
- **Étape 6 (6A-6C)** : la compréhension est enregistrée dès la démarche correcte ; puis le pavé numérique pour le résultat (consigne « Écris le résultat ! », échelle blocs / droite / pas à pas) ; le calcul est enregistré à part (`recordCalc`, fenêtres `calc.add` / `calc.sub`, complément hors fenêtre).
  Une difficulté de calcul ne change jamais l'enregistrement de la compréhension. Abandon pendant le calcul enregistré à part (`calcadd` / `calcsub` / `complement`).
- Bilan de séance du Mentor : nouvelle ligne « Problèmes » (5 lignes au lieu de 4).
- Tests : `tests/e2e/sk3.js` (tablette portrait : cibles, Valider visible, double appui, erreurs, 5A / 5C / 6A, complément, abandon, lecture) ; les suites héritées répondent aux problèmes via `typeAnswer`.

#### Anticipation du raccordement avec le monde 3D (Codex, `feature/travel-world`, 0.2) — à ne pas réaliser ici
Lecture de `travel-world/INTEGRATION.md` (branche `feature/travel-world`, non modifiée) : `TravelWorld.createTravelWorld(canvas)` est un moteur visuel synchrone (`startJourney`, `driveToCheckpoint(fraction)`, `arrive`, `skip`, `pause`, `dispose`, `snapshot`) qui n'écrit jamais dans les sauvegardes ; l'hôte attend la validation entre deux haltes et reste seul responsable des réponses et des récompenses.
Points d'accroche déjà prêts côté jeu : les 3 haltes = les 3 questions d'un trajet (`QUESTIONS_PER_LEG`) ; une question se termine par `onCorrect` → `advance` (c'est l'équivalent de `presenterEtAttendreValidation`) ; toute la progression passe par `recordMainResult` / `recordCalc` / `finishPending`, indépendants du décor.
À prévoir au moment du raccordement : (1) un adaptateur qui remplace le seul `setTimeout(advance, 1300)` (`pendingAdvance`) par l'attente de la promesse de `driveToCheckpoint` ; (2) un `AbortSignal` déclenché à la sortie vers le menu qui annule `pendingAdvance`, appelle `finishPending` (abandon enregistré à part) et `dispose()` ; (3) invalider tout rappel tardif quand l'enfant relance ou quitte ; (4) table de correspondance des identifiants du garage vers `city` / `sport` ; (5) repli sur le parcours SVG si WebGL 2 est absent ; (6) ne jamais laisser la minuterie d'enchaînement du jeu tourner en parallèle de l'animation ;
(7) le pavé numérique, les problèmes et les aides sont des composants DOM indépendants du fond : ils se superposent au canvas sans changement.

### Phase 6 (terminée)
Branchement du mélange (`makeQuestion`, `chooseGame` dans `js/app.js`) quand `mentorNotion === null` et que le bloc `skills` est lisible :
- Mini-jeu du trajet : `Progress.pickGame` (poids 1 si le mini-jeu sert un parcours, 0,25 sinon : route ≈ 57 %). Source de chaque question : `Progress.pickSource` (focus prioritaire, détente ≈ 20 %, jamais 3 fois la même source, chaque source toutes les 8 questions, poids lissés) puis `noteSource`.
  Un rappel (position précédente) toutes les 8 questions d'un parcours (`shouldRecall`, compteur = questions déjà servies).
- Route : `add` / `sub` → saisie numérique ; `detente` → doubles, comparer, heure ; jamais d'exercice hérité. Station et péage : exercices hérités. Parking : repérage (détente) ; plus de comptage de voitures tant que les tables sont désactivées.
- **Multiplications désactivées par défaut** (`options.tables = 0`, y compris pour les anciennes sauvegardes) : `MathGen.question(..., { source, tables })` ne tire jamais `tables` ni le comptage du parking ; `tables = 1` → ×2 et ×5, facteurs ≤ 5 ; `2` → ×2 à ×5, facteurs ≤ 10 ; comptées comme détente, jamais en maîtrise. Un choix explicite de l'adulte (notion « Tables ») reste respecté ; sans `o`, `mathGenerator.js` se comporte comme avant.
- Autre notion du Mentor ou bloc `skills` futur : exercices d'origine, inchangés. Les problèmes ne sont pas encore servis (phase 7).
- Correction du moteur : la détente ne sort plus trois fois de suite (test ajouté, 118 tests Node).
- Tests : `tests/e2e/sk2.js` (600 questions : aucune multiplication, route majoritaire, détente ≈ 20 %, pas 3 fois la même source, focus, tables = 1, notion, bloc futur). Suites existantes adaptées (réponse au pavé pour les questions de parcours ; `version === 4`) : e2e2, e2e3, e2e4, pc, f13 (notion `doubles` pour garder les voies).

### Phase 5 (terminée)
Questions de parcours à saisie numérique (`cur.kind` = `arith`, `problem` à la phase 7), dans `js/app.js` :
- `buildKeypad` : pavé 3×4 (touches 64 px, 3 chiffres au plus, ⌫, ✓), clavier physique (chiffres, Retour arrière, Entrée). **Un seul envoi à la fois** (`busy`) : le double appui sur ✓ ne compte jamais deux erreurs ; touches désactivées 450 ms après une erreur.
- `renderArith`, `checkArith` : reconnaissance d'erreur par `Arith.classify` (message prudent < 10 mots, `Presque ! Regarde l’aide.` si ambigu). Échelle d'aides : 1ʳᵉ erreur = message + blocs ; 2ᵉ = + droite graduée ; 3ᵉ = + modèle pas à pas (`cur.guided`). Aucune étoile perdue, aucun retour en arrière.
- Enregistrement : `recordMainResult` à la réussite (F au premier essai, H sinon, avec nombre d'erreurs et première hypothèse d'erreur) ; abandon (`finishPending`) quand on quitte une question après au moins une saisie : enregistré à part, jamais dans la fenêtre.
- Entrée provisoire : la route avec la notion « Additions et soustractions » du Mentor sert le parcours (au niveau de l'enfant) ; le reste est inchangé jusqu'à la phase 6. La notion `addsub` n'est donc **pas** convertie en `null` : elle garde un sens (parcours additions/soustractions seulement).
- La lecture vocale existante est conservée (`questionSpeech` lit la consigne puis `3 plus 4 égale combien`).
- Test : `tests/e2e/sk1.js` (tablette portrait 768 × 1024 : touches ≥ 56 px, pavé visible, pas de défilement horizontal, double appui, échelle d'aides, F/H, abandon, clavier). `npm test` 117 verts.

### Phase 4 (terminée)
Premier changement des fichiers du jeu, sans effet visible : `index.html` charge `progression.js`, `arith.js`, `problems.js` (avant `app.js`) ; `js/app.js` : version 4, `defaults()` avec `skills`,
`migrate()` 3→4 (une version supérieure n'est jamais abaissée), `load()` via `Progress.inspect` (bloc absent → vierge ; réparé ou abîmé → copie brute dans `euroRouteMaths.skillsBackup` ;
**version future → bloc conservé tel quel dans `S.skills`, jamais lu** : `ERM.App.skills()` renvoie `null`), l'enregistrement conserve les champs inconnus, « Effacer toute la progression » réinitialise aussi `skills`
avec un avertissement explicite si un bloc futur existe. `ERM.App.skills()` / `skillsStatus()` exposés.
- Non fait volontairement : conversion de `mentorNotion 'addsub'` → `null` (elle changerait le comportement visible du Mentor ; reportée à la phase du Mentor) ; l'option `tables` est stockée mais pas encore appliquée.
- Les codes de transfert (6 caractères) sont inchangés et indépendants de `skills` (test).
- Tests : `tests/state.test.js` passe à 20 (T6 : v3→v4, aller-retour, bloc abîmé / illisible, bloc futur identique octet pour octet après jeu et enregistrement, version non abaissée, taille, codes de transfert). `tests/e2e/e2e4.js` : attente `version === 4`.
`npm test` : 117 verts ; e2e `e2e4` et `pc` verts.

### Phase 3 (terminée)
`js/problems.js` (`ERM.Problems`, ≈ 170 lignes, non branché). `build(pos, op, numPos, rng, {recent, addPos})` et `make(sk, rng, {op, recent, today})` (opération par `Progress.pickProblemOp`).
- Situations : 5A réunir / retirer ; 5B et plus + comparer / partie manquante ; donnée inutile (`c`) et mot-piège à partir de 5C (30 % piège, 30 % donnée inutile).
- 28 gabarits, 2 phrases au plus, 12 mots au plus par phrase (test sur le texte final). Non-répétition des 6 derniers gabarits (`recent` tenu par l'appelant, non sauvegardé) tant que la situation offre plus de 6 gabarits ; quand la variante tirée est épuisée, repli sur toute la situation.
- Nombres : couples de `ERM.Arith` au niveau de l'enfant dans le parcours de l'opération (60 % position courante / 40 % inférieure) ; aucun plafond lié à la compréhension. Pour les soustractions, essai (20 tirages) de nombres dont le complément reste au niveau de l'addition de l'enfant.
- `waysOf` / `judge(p, {sig:'+'|'−'|'?', nums})` : démarches acceptées (réunir `a+b` dans les deux ordres ; retirer, comparer, partie manquante : `a−b` ou complément `b+?=a`) ; erreurs `num_unused`, `num_missing`, `order_swapped`, `keyword_trap`, `op_wrong` (hypothèses, messages prudents < 10 mots).
- `calcOf(p, way)` : correspondance avec les fenêtres de calcul (`add`, `sub`, ou `add` + `complement`).
Tests : `tests/problems.test.js` (13). `npm test` : 109 verts. Aucun fichier du jeu modifié.

### Phase 2 (terminée)
`js/arith.js` (≈ 230 lignes) : 12 positions (1A-2C, 3A-4C) définies par prédicats exacts, classifieur indépendant, signatures d'erreur (hypothèses), `classify`, modèle guidé, `make`.
Tests : `tests/arith.test.js` (17) dont deux énumérations exhaustives sur 10 201 couples, vérification des erreurs typiques par des algorithmes de colonnes écrits séparément, exemples du plan
(234, 63, 55, 515, 213, 43, 47, 40, 81), parts des formes, absence de soustraction ou d'addition trop complexe trop tôt. `npm test` : 96 tests verts. Aucun fichier du jeu modifié.

### Phase 1 (terminée)
`js/progression.js` (≈ 400 lignes, aucune dépendance, aucun accès au DOM) : création, enregistrement (parcours, calcul, compléments, abandons, rappel), validation 8/10, validation du calcul par opération,
`isComplete`, `needsConfirm`, actions du Mentor (débloquer/revenir par parcours et par opération de calcul, remise à zéro, focus, détente, tables), mélange (poids, garde-fous, détente, mini-jeux, opération des problèmes),
suggestions prudentes, `sanitize`/`inspect` (utilisés en phase 4). Tests : `tests/progression.test.js` (26) et `tests/mix.test.js` (18), dont deux propriétés sur 10 000 événements
(la compréhension ne dépend jamais du calcul ; aucune position ne baisse sans l'adulte). Aucun fichier du jeu modifié. `npm test` : 79 tests verts.

### Phase 0 (terminée) — `aed411f`
Tests Node (34/34) : codes de transfert (210 états + 11 anciens codes + invalides), générateurs (bornes CE1, 864 questions de référence), état et sauvegarde (v1/v2/v3, données abîmées,
champs inconnus conservés). 14 parcours Playwright portés dans `tests/e2e` (19 suites, toutes vertes après correction de trois tests périmés ou instables). Aucun fichier du jeu modifié.


## 13. Travail autonome après le plan v4 (nuit du 15 au 16 décembre)
Branche `claude/progression-pedagogique-dev`, un commit par étape. Reprise : lire ce paragraphe puis `git log`.
- **Mission 1 (scènes)** — station : réservoir gradué + pompe d'essai (±10, ±1) + pavé ; péage : pièces et billets à toucher (monnaie à rendre en soustraction, caisse en addition) ; parking : places numérotées (fenêtre de rangées), la voiture se déplace, on valide la place. `renderTankSum` / `renderTollSum` / `renderParkSum`, `answerScene` (mêmes erreurs, aides et enregistrement que le pavé). Test `tests/e2e/sc1.js` (portrait et paysage, cibles ≥ 44 px, pas de débordement).

### Mission 2 — étape 1 : énoncés diversifiés
- `js/problems.js` : ~30 gabarits en plus (dont des gabarits « décor » `g: station|peage|parking`, choisis ~60 % du temps selon le jeu en cours) ; prénoms des gabarits remplacés au hasard (cohérents dans tout l'énoncé). Phrases ≤ 12 mots (test).
- Reste à faire : planche dizaines/unités interactive dans l'aide, explications d'erreur (`Arith.explain`), félicitations variées, anti-répétition des couples, Mentor (lisibilité, fiabilité des stats), vérifs tablette portrait/paysage.

### Mission 2 — étape 2 : planche manipulable + félicitations
- Aide `blocks` (add/sub, nombres ≤ 100) : planche dizaines/unités (`tensBoard`) dès la 1ʳᵉ erreur — boutons ±1 dizaine / ±1 unité (≥ 56 px), ↺, total affiché. Test `sc2`.
- Félicitations variées (`praise`), sans répétition consécutive, texte distinct si réussite après erreur.
- Reste : `Arith.explain`, anti-répétition des couples, Mentor (lisibilité/stats), passes tablette portrait/paysage.

### Mission 3 — Mentor (étape 1) et anti-répétition
- `Arith.make(track,pos,rng,recent)` : évite les couples déjà vus (10 derniers, `recentPairs` dans app.js) ; test Node.
- Mentor : tableau « 7 derniers jours » (`Progress.weekSummary`, réussites du premier coup / terminées par compétence, coloré) et « Erreurs les plus fréquentes (30 jours) » (`Progress.topErrors`, seuil 2, toujours « hypothèse »). Cibles tactiles ≥ 48 px dans le Mentor. Test Node de concordance jours ↔ statistiques ; e2e `sc3` (portrait + paysage, capture vérifiée).
- Fiabilité des stats : compteurs par jour et par parcours alimentés au même point (`countStat`/`countDay`), vérifiés égaux.
- Reste : vérifs tablette paysage/portrait des écrans route et problèmes, test sauvegardes v3→v4 déjà couverts par state.test.js.

### Mission 4 — qualité tablette
- Captures portrait 768×1024 et paysage 1024×768 (route, problème, péage, parking, station, Mentor) : aucun débordement horizontal ; Mentor à cibles ≥ 48 px.
- Bug corrigé : le texte « null » s'affichait au-dessus des problèmes sur la route (bannière absente ajoutée telle quelle).
- Paysage : la page défile d'environ 100 px sur les écrans typés (Valider à faire défiler sur la scène station) — marges resserrées via media query ; amélioration possible : scène station en 2 colonnes.
- Vérifié : `npm test` 121 verts ; suites sk1–sk5, sc1–sc3, f13, fs2/fs3, pg2/pg3 OK. Rien publié, rien fusionné, `travel-world/` non touché.

## 14. Accompagnement personnalisé (suite)
**Étape A — passerelle Créatif / carburant (pour Codex, sans toucher au moteur 3D)** : `ERM.App.setCreative(bool)` / `isCreative()` ; en Créatif, aucune écriture dans `skills`, `stats`, bilan ni « abandon » (`skillsRec`), les exercices restent normaux. `ERM.App.onRefuel(fn)` (retourne une fonction de désabonnement) reçoit après chaque exercice de station réussi `{type:'refuel', seq, litres (+ajouté / −consommé), added, consumed, before, after, firstTry, creative}`. Le jeu n'importe rien du moteur ; c'est à l'hôte de transmettre `litres` au moteur. Test `sc4`.
**Étape B — séance préparée + bilan détaillé** : `S.plan` (10/15/20/30 min indicatifs, objectif ≈ 8/12/16/24 exercices, compétences add/sub/prob/détente ; `Progress.cleanPlan`, `planMask` : le mélange ne propose que ces sources, le focus Mentor reste prioritaire ; aucun chronomètre côté enfant, simple message « Belle séance » une fois). Bilan du Mentor : durée (premier → dernier exercice), exercices, seuls / avec aide / abandons, compétences travaillées et validées, erreurs récurrentes (≥ 2, hypothèses), `Progress.sessionAdvice` (pistes). Tests Node + `sc5`.
**Étape C — accompagnement des difficultés et des problèmes** :
- « 🧱 Je manipule » (route et problèmes) : la planche dizaines/unités s'ouvre avant de répondre, sans compter comme erreur ni aide ; petits nombres d'un problème = vrais objets (🚗 🎫 🪙 ⛽ 🧍…, `iconFor`) ; regroupement « 10 cubes = 1 barre » et ouverture d'une barre en soustraction expliqués à l'écran.
- Aide selon la nature probable de l'erreur (`ERR_AID`, formulée comme piste) dans l'aide des calculs et des problèmes (op_wrong, mot-piège, nombre inutile/oublié, ordre…).
- Pas à pas interactif à la 3ᵉ erreur : l'enfant complète chaque petit calcul, une étape à la fois ; erreur = on réessaie sans pénalité ; la saisie n'écrit pas dans le pavé.
- Mots-pièges : déjà couverts par les gabarits `trap` (étapes 5/6) ; test `sc6`.

## 15. Rendu visuel des mini-jeux (assets V5)
**Ressources** (Drive « Euro-Route Maths - Assets V5 », dossiers Environnements et Éléments interactifs) — audit : 6 décors JPEG 2720×1530 (≈ 2,5 Mo) de bonne qualité, sans transparence nécessaire ; 4 « éléments » PNG (≈ 7 Mo) **non transparents** (fond gris texturé et halo cuits dans l'image), pièces et billets sur une même planche. Traitement (Pillow, hors dépôt) :
- `assets/scenes/{station,peage,parking}.webp` : 1600×900, ≈ 90–140 Ko chacun (les 3 autres décors — aire de repos, tunnel, routes — ne servent pas encore).
- `assets/elements/borne.webp` (découpée par remplissage du fond + masque de l'objet, vérifiée sur fond sombre et clair), `piece1/piece2.webp` (masque circulaire), `billet5/10/20.webp` (rectangle arrondi) : 20–25 Ko chacun, vrais alpha.
- Non exploités : `elem_02_reservoirs_niveaux` (réservoir translucide à fond gris, non détourable proprement : réservoir dessiné en CSS et animé) ; `elem_04_barriere_peage` (la lisse ne peut pas pivoter séparément : barrière en SVG animé aux mêmes couleurs). **Manquants** côté Drive : pompe à carburant et places de parking dédiées → éléments dynamiques (SVG pompe, places en CSS). Les images ont toutes un repli dynamique si le fichier manque.
**Scènes** (`js/app.js`, `.stage-*` dans le CSS) : station (pompe SVG à afficheur, grand réservoir qui se remplit avec animation, litres au départ / ajoutés / maintenant en direct), péage (borne découpée, tableau lumineux de tarif / somme versée, pièces et billets réels posés sur le plateau, paiement animé, barrière qui s'ouvre, feu vert), parking (décor, places numérotées, véhicule équipé ; une question sur deux : mode « arrivées / départs » avec voitures qui entrent et sortent par animation). Les classes `.mt-*`, `.tp-*`, `.pk-*`, `.scene-go` sont conservées. `prefers-reduced-motion` respecté.
**Compatibilité Codex** : `ERM.App.onRefuel(fn)`, `setCreative`, `isCreative` inchangés (aucune modification d'interface).
**Autonomie** : une réussite avec « Je manipule » n'est plus comptée comme réussite autonome pour la fenêtre de validation (comptée « avec aide », sans erreur ni pénalité visible) ; le champ facultatif `stat.m` du bloc `skills` compte ces usages (absent par défaut, ignoré par les anciennes lectures). Le bilan du Mentor distingue : réussis seul (sans matériel), avec manipulation, avec aide/erreurs (dont pas à pas guidé).

## 16. Ergonomie des scènes (V5, étape 2)

**Règle d'autonomie précisée.** La manipulation obligatoire d'une scène (pompe d'essai, pièces posées au péage, voiture déplacée au parking) est une *interaction normale* : elle n'est jamais comptée comme une aide. Seules les aides *facultatives* qui facilitent la résolution mathématique (« Je manipule », indices, pas à pas guidé) sont distinguées de la réussite autonome (résultat « H », sans pénalité, compteur optionnel `m`).

**Changements d'ergonomie**
- Paysage (tablette) : plus de défilement vertical dans les scènes ; en-tête de trajet et barre d'étapes compacts, consigne repliée (bouton d'écoute conservé), cockpit masqué, retour affiché en bulle fixe.
- Boutons et touches des scènes ≥ 56 px.
- Consigne en deux lignes courtes, nombres mis en évidence (`.qn`) ; parking : seules les rangées de départ et d'arrivée sont affichées, mode « arrivées » avec colonne latérale.
- Réussite : confettis + tampon ✓ (`celebrate()`), voiture qui franchit la barrière au péage ; désactivés avec `prefers-reduced-motion`.

**Test** : `tests/e2e/sc8.js` — 3 jeux × addition/soustraction × 6 niveaux + arrivées du parking, en paysage et en portrait : consignes ≤ 10 mots par phrase, boutons ≥ 56 px, aucun défilement, animation de réussite, bonne réponse reconnue.

## 17. Expérience pédagogique : exercices variés, voyage, séances préparées (V5, étape 3)

**Audit préalable (pour éviter les doublons).** Déjà présents : calcul direct au pavé, scènes station / péage / parking (manipulation obligatoire = interaction normale), « Je manipule » (planche dizaines/unités), aides par erreur (`ERR_AID`), pas à pas guidé à la 3ᵉ erreur, problèmes à gabarits (dont « décor »), compléments / comparaison / doubles hérités en QCM, droite numérique **statique** dans l'aide, félicitations variées, bonus par étape, séance préparée (durée + compétences), bilan de séance. Manquaient : trous, suite, décomposition **saisis**, comparaison de quantités tactile, droite numérique **interactive**, données du voyage réelles, choix des types / mini-jeux / objectif par le Mentor, vue des progrès pour l'enfant.

**Statut pédagogique (inchangé V4).** Les formats nouveaux sont de la **détente** (hors fenêtres de maîtrise, `qState` nul) : un trou est un complément, une comparaison n'est pas un calcul. Aucun palier, aucune notion obligatoire ajoutés. Plafonds : niveau 0 ≤ 20, 1 ≤ 50, 2 ≤ 99 d'après le plus bas des deux parcours (add/sub) ; pas de retenue (additions) ni d'échange (soustractions) tant que l'enfant n'a pas atteint les étapes 2 / 4 (`ctx.carry` / `ctx.borrow`).

**`js/formats.js` (`ERM.Formats`, module pur, testé dans `tests/formats.test.js`).** `make(kind, level, ctx)` avec `kind` ∈ `hole` (calcul à trous : `a + ? = c`, `? + b = c`, `a − ? = c`, `? − b = c`), `missing` (suite : de 1, 2, 5, 10 en 10, montante ou descendante), `decomp` (`47 = 40 + ?`, ou « 4 barres et 7 cubes = ? » illustré), `compare` (plus grand / plus petit, quantités en icônes, nombres ou calcul), `line` (droite numérique : on avance la voiture trait par trait, ◀ ▶ Valider), `trip` (petits problèmes du voyage). Chaque question porte consigne (< 10 mots), aide, pas à pas.
**Voyage** : `trip` utilise le contexte réel : étape de la route (`km` de la liaison en cours quand elle tient dans le niveau), ville visée, nombre de villes visitées / de la carte, plein de la station, prix et monnaie du péage, places libres du parking, véhicules comptés ; le mini-jeu en cours oriente le choix (station → carburant, péage → prix / véhicules, parking → places, route → km / villes).
**Dans le jeu** : environ un « détente » sur deux devient un format varié ; une séance préparée qui en choisit les sert tous.

**Aide et accompagnement.** « 📏 Droite » (à côté de « 🧱 Je manipule ») : bonds de ±10 / ±1 sur la droite numérique ; compté comme manipulation (jamais comme aide cachée). Hints nouveaux : `seq`, `decomp`, `linepos`. Encouragements après erreur variés (`ENCOURAGE`, jamais deux fois de suite le même), aucun chronomètre, aucune étoile retirée. Lecture audio : `#btn-listen` / `questionSpeech()` couvre les formats (sans jamais donner la réponse). Distinction conservée : réussite autonome / avec manipulation / pas à pas guidé (bilan).

**Récompenses.** Tampon ✓ et confettis sur toute bonne réponse à pavé ou format varié (`celebrate()` retombe sur `#play`), bandeau « 🏅 Compétence maîtrisée : … » + tampon doré à la validation d'une étape (critères inchangés : 8/10 au premier essai). « 🌟 Mes progrès » (carte, `Progress.childProgress`) : étapes gagnées ★ / en cours 🚗 / à venir ○ pour chaque parcours et nombre de fois où l'enfant a réussi après une aide (persévérance) ; ni pourcentage, ni fenêtre. Économie des étoiles et des véhicules inchangée.

**Séance préparée du Mentor (`S.plan`).** Champs **facultatifs** (absents = comportement antérieur, sauvegardes compatibles, hors code de transfert) : `types` (`calcul, trous, manquant, decomp, comparer, droite, voyage, probleme`), `games` (mini-jeux privilégiés, vide = tous), `obj` (`decouvrir` : matériel mis en avant sans l'ouvrir d'office ; `consolider` : défaut ; `revoir` : davantage de rappels hors fenêtre) en plus de la durée indicative et des compétences. `Progress.planSources(plan, avail) → { mask, formats }`, `Progress.planGames`. Le `focus` du Mentor reste prioritaire.
**Bilan de fin de séance** : durée, exercices, réussis seul / manipulation / aide guidée, abandons, compétences travaillées et validées, « Exercices variés » par format, ligne **Réussites / À retravailler** (`Progress.sessionReview` : au moins 3 exercices ; tout du premier coup = réussi ; moins de la moitié seul = à retravailler), difficultés récurrentes (hypothèses) et pistes pour la prochaine séance.

**Ergonomie.** Paysage : les écrans à pavé et les formats tiennent sans défilement (consigne sur une ligne, carte à gauche, pavé à droite, cockpit masqué, retour en bulle fixe) ; boutons ≥ 56 px ; sur grands écrans (hauteur > 860 px) mise en page habituelle.

**Interfaces pour Codex.** Aucune modification des API existantes (`ERM.App.onRefuel`, `setCreative`, `isCreative`, `state`, `skills`, `world`, `startLeg`, `current`, `chooseGame`, `session`, `questionSpeech`). Rien de nouveau à brancher côté 3D. Si l'hôte veut les mêmes exercices ailleurs : `ERM.Formats.make(kind, level, ctx)` est pur (aucun accès au DOM ni à la sauvegarde) ; en Créatif les formats restent jouables et n'écrivent rien (`skillsRec` nul, bilan et statistiques ignorés). Les événements de carburant ne concernent que les calculs de station (inchangé) : les problèmes de carburant du voyage (`trip`) n'en émettent pas.

**Tests** : `tests/formats.test.js` (réponses justes, plafonds, retenue / échange, cohérence du contexte), `tests/progression.test.js` (types / jeux / objectif, progrès de l'enfant), `tests/e2e/sc9.js` (6 formats × 4 mini-jeux × 3 niveaux, paysage et portrait : consignes courtes, boutons ≥ 56 px, aucun défilement horizontal, paysage sans défilement vertical, erreur → aide sans pénalité, pas à pas, tampon de réussite, aucune fenêtre de maîtrise touchée ; séance préparée ; bilan ; « Mes progrès »).

## 18. Refonte ergonomique de la station-service (urgence, test sur smartphone) + audit péage / parking

**Constat.** Sur téléphone, la scène était confuse : pompe, réservoir, boutons ±1 / ±10, bloc de compteurs techniques (« Au départ / Ajoutés / Maintenant ») et pavé numérique se disputaient l'écran, des chiffres se superposaient, la consigne était noyée.

**Nouvelle scène (`renderTankSum`, classes `st2-*`).**
- **Réservoir central et grand** (hauteur `clamp(230px, 42vh, 350px)`), graduations espacées lisibles *à l'extérieur* du verre (étiquettes tous les 5 L jusqu'à 20, tous les 10 L au-delà ; 20 L en paysage de téléphone pour 100 L), petits traits intermédiaires sans chiffre. Niveau actuel : remplissage animé + grande étiquette « Maintenant 14 L ». Le niveau de départ est marqué par un trait bleu pointillé et une étiquette à droite : aucune superposition de chiffres.
- **Consigne explicite et dynamique** : « Tu as 14 litres. / Ajoute 4 litres au réservoir. » (soustraction : « Enlève 28 litres du réservoir. »), nombres mis en évidence, lue par « 🔊 Écouter ».
- **Interactions** : gros boutons −1 L / +1 L / +5 L (+10 L au-delà de 20 L) pour l'addition ; −5 L / −1 L / +1 L (−10 L au-delà de 20 L) pour la soustraction ; niveau affiché immédiatement ; correction libre avant de valider ; **Valider** toujours visible (colonne de commandes à droite en paysage, barre collante en bas sur téléphone). Plus de pavé numérique, plus de compteurs techniques : **la réponse est le niveau du réservoir au moment de Valider** (mêmes aides, mêmes erreurs probables, mêmes enregistrements V4 ; `onRefuel` inchangé).
- **Décor** : station immersive conservée ; pompe réduite (≈ 50–60 px, sans tuyau) ; véhicule équipé conservé à côté du réservoir (pas de réservoir sur la carrosserie) ; plus de jauge sur la consigne.
- **Choix pédagogique à connaître : le trait « cible » n'est pas montré d'emblée.** Pour l'addition / la soustraction de parcours, le niveau à atteindre *est* la réponse : le tracer dès le début transformerait l'exercice en simple lecture. Il apparaît (trait orange + étiquette) à partir de la 2ᵉ erreur, comme aide ; le pas à pas guidé reste à la 3ᵉ. Si l'on préfère la formulation « Remplis jusqu'à 10 litres », c'est un *complément* : déjà disponible comme format varié (`trip` : « Il faut 47 L pour partir… », §17), hors fenêtres de maîtrise.

**Audit de lisibilité (3 scènes), 4 formats d'écran** : smartphone portrait 390×844 et paysage 844×390, tablette portrait 768×1024 et paysage 1024×768. Mesures + captures inspectées : aucun défilement horizontal ; aucun défilement vertical en tablette paysage / portrait et en smartphone portrait (station, péage, parking) ; en smartphone paysage, tout tient (station, péage, parking). Boutons ≥ 56 px partout. Correctifs : en-tête de trajet compact (carte + repères) sur écrans étroits, bouton « Écouter » conservé ; cockpit masqué seulement ≤ 520 px de large ou ≤ 860 px de haut en paysage (sinon il masquait Valider) ; péage : borne et barrière réduites (cachées en paysage de téléphone), machine en deux colonnes ; parking : lignes de départ et d'arrivée seulement, mode « arrivées » compact.

**Tests mis à jour** : `tests/e2e/helpers.js` (`enter(page, nombre)` : pavé ou réglage du réservoir), `sc1`, `sc2`, `sc4`, `sc6`, `sc7`, `sc8`, `sc9`. **Compatibilité Codex** : `ERM.App.onRefuel` (événement identique : `litres`, `added`, `consumed`, `before`, `after`, `firstTry`, `creative`), `setCreative`, `isCreative` inchangés ; sauvegardes et progression V4 inchangées ; mode Créatif toujours sans écriture.

## 19. Accompagnement d'un enfant en difficulté : problèmes, aide progressive, découverte, suivi du Mentor (V5, étape 4)

**Périmètre.** Aucun fichier du chantier de Codex n'est modifié : ni cartes, véhicules, garage, menus, 3D, ni la scène de la station-service (`renderTankSum`, `st2-*`). Les ajouts sont dans `js/problems.js`, `js/progression.js`, `js/soundEngine.js` (une fonction pure), des blocs séparés de `js/app.js` (aide au problème, exemple plus simple, sections du Mentor) et la fin de `css/style.css`. API inchangées (`onRefuel`, `setCreative`, `isCreative`, `state`, `skills`, `world`, `startLeg`, `current`, `chooseGame`, `session`, `questionSpeech`). Les 18 étapes (1A…6C), les critères (8 réussites seules sur 10), les fenêtres, le code de transfert et le bloc `skills` sont inchangés.

### 19.1 Audit des générateurs (`tests/audit.test.js`, 7 tests)
- **Calculs** (2 opérations × 6 étapes × 250 tirages) : réponse = opération, bornes (0 à 99), `a ≥ b` en soustraction, aide « blocs » juste (calcul, bonds continus de a au résultat), pas à pas juste étape par étape et finissant sur la réponse.
- **Problèmes** (idem) : réponse, bornes, aucun symbole dans le texte, nombres du texte = nombres utiles (+ donnée inutile), jamais le résultat.
- **Tous les gabarits, y compris ceux des lieux** (`game` = station / péage / parking) : 2 phrases au plus, 12 mots au plus, question en dernier. Trois gabarits liés à un lieu dépassaient 12 mots sans que les tests le voient (tirés seulement avec un lieu) : raccourcis (`ts1`, `ck1`) ; c'était la seule anomalie de contenu trouvée.
- **Exercices variés** : aide cohérente, texte à lire non vide. **Exercices historiques** : bonne réponse parmi des choix sans doublon, consigne < 10 mots.
- **Statistiques du Mentor** : 4 000 réponses simulées (réussites, aides, rappels, abandons, compléments) ; invariants : `n = F + H`, matériel ≤ n, fenêtres ≤ 10, étapes passées validées, le bloc relu par `sanitize` est identique, **les compteurs par jour et par parcours comptent exactement les mêmes réponses**.
- **Anomalie corrigée (fiabilité du bilan).** Dans un problème des étapes 6A à 6C, le compteur d'essais repart à zéro à l'écran du calcul : une erreur de *compréhension* suivie d'un calcul juste était comptée « du premier coup » dans le bilan de séance, dans le message de félicitation et dans l'événement `firstTry` de la station. Désormais `firstTry = attempts === 0 && qState.errors === 0` (`onCorrect`). Les compteurs de compétence (fenêtres) étaient déjà justes (calculés avant le changement d'écran) : seuls le bilan de séance et `firstTry` étaient surestimés. Test : `tests/e2e/pd1.js`.

### 19.2 Compréhension des problèmes
- **Formulations** : 17 nouveaux gabarits (réunir : « Le coffre a … valises et on en ajoute … » ; retirer sans le mot « reste » : « Il y avait … oiseaux et … s'envolent. Combien sont encore sur le toit ? » ; comparer avec « de moins » ; manque : « Combien d'euros doit-il encore trouver ? », « Combien d'images lui manquent ? ») dont des gabarits de station, péage, parking. Phrases courtes, vocabulaire simple, au plus 2 phrases de 12 mots.
- **« 🔍 Que cherche-t-on ? »** (bouton facultatif à côté de « 🧱 Je manipule », ≥ 56 px) : met la question en valeur (cadre jaune), la redit sous forme de recherche (« On cherche combien il en reste. », 4 phrases selon la situation : total, reste, de combien de plus, ce qui manque) et la lit à voix haute. **Aide facultative** : comme le matériel, elle rend la réussite « avec aide » (H), jamais « autonome » (aucune pénalité). Sans l'utiliser, la **1ʳᵉ erreur** met automatiquement la question en valeur ; à la 2ᵉ, la phrase « On cherche … » s'ajoute à l'aide.
- Le gabarit reste la source de vérité (`q.look`, `Problems.lookOf`, `Problems.LOOKS`).

### 19.3 Aide progressive et exemple plus simple
- Inchangé : 1ʳᵉ erreur → aide visuelle ; 2ᵉ → aide renforcée (nombres soulignés, droite) ; 3ᵉ → pas à pas guidé.
- **Nouveau, dès la 3ᵉ erreur : « 🧩 Un exemple plus simple »** (bouton, jamais imposé). Même type d'exercice, petits nombres (somme ≤ 10, sans retenue, soustraction sur 4 à 9) : problème = même gabarit (`Problems.simpler`) ; trou / suite / comparaison = même format au niveau 0 ; calcul = étape 1A / 3A. Dessin des barres et cubes, saisie du résultat, lecture audio, encouragement si faux (« Regarde les dessins et compte. »), félicitation si juste puis « ↩ Revenir à mon exercice » : **l'exercice initial est resté en place, inchangé** ; rien n'est enregistré, aucune étoile perdue. L'exemple vaut aide : la réussite finale est comptée « avec aide ».
- Encouragements variés (`ENCOURAGE`) inchangés ; aucun chronomètre.
- **Lecture audio** : `Sound.speakable(texte)` (pure, testée) prépare tout texte lu : « 7 + ? = 10 » → « 7 plus combien égale 10 », « 12 L » → « 12 litres », « 1 L » → « 1 litre », « 120 km » → « 120 kilomètres », « 5 € » → « 5 euros », parenthèses ignorées. Test sur 400 problèmes et tous les formats : aucun signe ni unité abrégée n'est plus lu tel quel. Les nouvelles aides (« Que cherche-t-on ? », exemple plus simple) ont leur bouton « 🔊 Écouter ».

### 19.4 Première séance : découverte (facultative, 15 à 20 minutes)
- **Mentor › 🌱 Séance de découverte** : « Lancer la découverte ». 16 exercices (≈ 20 min à 1 min 15), du plus accessible au plus exigeant : `add0 add0 sub0 sub0 prob0 add1 sub1 prob0 add1 sub1 add2 prob1 sub2 add2 prob1 sub2` (`Progress.DISC_SCRIPT` ; additions, soustractions et compréhension des problèmes). Tous les mini-jeux, dans l'ordre, sans chronomètre ; l'enfant peut s'arrêter.
- **Aucun changement de niveau, jamais** : pendant la découverte `skillsRec()` renvoie `null` (comme en Créatif) : ni fenêtre, ni statistique, ni étape, ni récompense de compétence. Les réponses sont notées à part dans `S.disc` (`{log:[{k,pos,ok,m,e}], at, done}`, lecture sûre `Progress.cleanDisc`), **hors du bloc `skills` et hors du code de transfert**. Après les 16 exercices, le jeu reprend sa progression normale (8 sur 10) et ses enregistrements habituels.
- **Bilan pour le Mentor** : par parcours et par étape testée « réussites seules / exercices » (matériel indiqué), et un **départ suggéré prudent** (`Progress.discSummary` : on s'arrête à la première étape non réussie seule, sans dépasser la plus haute étape testée). C'est une lecture indicative (16 réponses ne décident de rien) : « Commencer à l'étape X » demande **deux touchers** et passe par `Progress.unlock` (étapes inférieures « débloquées par l'adulte », consigné dans le journal). Boutons « Terminer la découverte (garder le résultat) » et « Effacer ce résultat ». `S.plan.disc` (champ facultatif de la séance préparée) ; une sauvegarde où `plan.disc` existe sans `S.disc` est ignorée.

### 19.5 Suivi du Mentor
- **Fiabilité** : voir 19.1 (invariants, cohérence jour / parcours, correction du « premier coup »).
- **Compétences à retravailler** : bilan de séance (« Réussites / À retravailler », difficultés récurrentes, pistes) inchangé, complété par :
- **🎲 À faire ensemble, hors du jeu** (`Progress.offlineActivities`, dans le détail du bilan) : au plus 4 pistes sans écran : une pour chacun des deux parcours les moins réussis (18 activités, une par étape : jetons, bande de 20 / 100 cases, barres et cubes, scénettes, énoncés à souligner…), puis des pistes ciblées sur les erreurs récurrentes (retenue oubliée, échange, opération inversée, mot-piège, nombre inutile, décalage de 1).
- **📝 Observations du mentor** : zone de texte (500 caractères, 30 notes, date, suppression) ; **uniquement en local** : `S.notes` dans `localStorage` de l'appareil, hors bloc `skills`, hors code de transfert (6 caractères), jamais envoyée ; effacée par « Effacer toute la progression ». `Progress.cleanNotes` / `addNote`.

### 19.6 Sauvegardes et compatibilité
Nouveaux champs **facultatifs** et indépendants : `S.disc`, `S.notes`, `plan.disc`. Une ancienne sauvegarde se charge telle quelle (champs absents = `null` / `[]`) ; une sauvegarde plus récente garde ses champs inconnus intacts (`skills` futur jamais lu ni écrasé). Créatif : aucun enregistrement (la découverte n'est pas servie en Créatif).

### 19.7 Tests
`tests/audit.test.js` (7), `tests/pedago2.test.js` (9 : scénario, notes, activités, départ suggéré, exemple plus simple, « look »), `tests/e2e/pd1.js` (aide au problème, exemple plus simple de bout en bout, « premier coup », découverte complète de 16 exercices avec vérification que rien n'est modifié, application à deux touchers, notes après rechargement, code de transfert inchangé). Captures inspectées : tablette portrait, téléphone portrait et paysage (aide, exemple plus simple), Mentor (découverte, observations).

### 19.8 Pour Codex
Rien à brancher. Si l'hôte 3D veut ces aides : `ERM.Problems.simpler(problem)`, `ERM.Problems.lookOf(problem)`, `ERM.Sound.speakable(texte)` sont des fonctions pures. L'événement `refuel` reste identique, avec `firstTry` désormais exact pour les questions de station (une question de station n'a pas de phase de compréhension : aucun changement de valeur en pratique).

## 20. Clôture : commits pédagogiques non intégrés (gel du 17 décembre)
> Mise à jour : ces quatre commits ont été intégrés par Codex dans `676d0c3` (`feature/integration-3d-pedagogie`), ravitaillement unifié. La suite est en §21.
Consignes générales, responsabilités et conflits : `AGENTS.md`, `docs/STATUS.md`, `docs/BUGS.md` de `feature/integration-3d-pedagogie` (`a55a7ff`). Cette section ne décrit que la branche `claude/progression-pedagogique-dev`, en avance de quatre commits sur l'intégration. Rien n'est fusionné ni publié.

| Commit | Contenu | Détail |
|---|---|---|
| `a17899f` | Exercices variés (nombre manquant, suite, décomposition, comparaison, droite numérique, problèmes du voyage), séances préparées détaillées, « Mes progrès ». Nouveau `js/formats.js`. | §17 |
| `1144998` | Station-service refondue : réservoir central, gros boutons ; audit péage/parking sur smartphone et tablette. | §18 |
| `29ac40d` | Restaure `m-start.png`, modifié par les tests. Sans effet sur le jeu. | — |
| `f828544` | Audit des générateurs, « Que cherche-t-on ? », exemple plus simple, découverte facultative, observations et activités hors jeu du Mentor. | §19 |

**Tests à la pointe `f828544`** : `npm test` 147/147 ; batterie e2e complète 34/34 (`e2e3` relancé seul après un échec sans message dû à des tests Playwright concurrents). Nouvelles suites : `tests/formats.test.js`, `tests/audit.test.js`, `tests/pedago2.test.js`, e2e `sc9`, `pd1`. Après fusion, tout relancer : ces résultats ne valent que pour cette branche.

**Précautions de fusion** (à faire après dégel, par revue des deux historiques, jamais en prenant un fichier entier d'un côté) :
- **`js/formats.js`** : chargé par `index.html` (après `arith.js`, avant `problems.js`) et par `tests/helpers/load-game.js`. Le charger dans le même ordre que `fuel.js` côté intégration ; l'ajouter à la liste explicite de `travel-world/export-demo.py`, sinon la démo exportée casse.
- **Double ravitaillement** : le réservoir de `1144998` (affichage station, `emitRefuel` → événement `refuel` avec `seq`, `litres`, `firstTry`, `creative`) et celui de `b4b8ff7` (`ERM.Fuel`, plan et `receiver` branché sur `ERM.App.onRefuel`) sont concurrents. Garder une seule validation et un seul crédit de litres par question ; vérifier capacité, `seq`, validation répétée et restauration du réservoir normal après Créatif.
- **`js/app.js`** (6 blocs prévus), `css/style.css`, `tests/e2e/helpers.js` : garder les deux parcours ; `skillsRec()` doit rester nul en Créatif et pendant la découverte.
- **`js/soundEngine.js`** : `speakable()` change la lecture des énoncés (unités, signes) ; vérifier le texte d'arrivée (`f13`) et les répliques de l'hôte 3D.
- Nouveaux champs facultatifs de sauvegarde : `S.disc`, `S.notes`, `plan.disc` ; vérifier ancien format, code de transfert et Créatif dans des profils jetables.
- Tests e2e : attendre environ 700 ms après une mauvaise réponse (la scène relance à 450 ms) ; restaurer les `*.png` suivis après chaque batterie.

**Missions inachevées** : intégration et publication de ces quatre commits ; essai réel de la découverte et des aides avec l'enfant ; écoute de `speakable()` sur la tablette réelle (voix du navigateur) ; activités hors jeu et notes du Mentor non relues par un adulte. Le car FlixBus (`ea0505a`) est déjà intégré et publié par ailleurs, hors de cette branche.

## 21. V4.1 : diversité, manipulation, aide adaptative, compréhension des problèmes, Mentor (branche `claude/pedagogie-v4-1`)
Partie de `a0ac486` (pointe de l'intégration). Aucune fusion, aucune publication. Critères V4, parcours indépendants, code de transfert, 3D et cartes **inchangés** ; aucun nouveau champ de sauvegarde.

**Problèmes (`js/problems.js`).** 14 gabarits simples de plus (achats, distances, vie quotidienne) : 68 gabarits simples (23 réunir, 21 retirer, 12 comparer, 12 manque), 84 avec variantes. 7 **structures** nouvelles servies à partir de 5C, comme les mots-pièges : état initial inconnu (`ri1-3` « il a perdu… il lui en reste… combien avant ? » → addition ; `mi1-2` « il gagne… maintenant… combien avant ? » → soustraction), comparaison inversée (`cc1` « c'est b de plus que… » → soustraction), recherche du plus grand (`rc1`, addition sans piège). Le mot-clé y suggère l'autre opération : l'enfant doit comprendre la situation. Démarches et jugement inchangés. Prénoms remplacés par un prénom **du même genre** (« a-t-elle »). Le décor du lieu suit le générateur aléatoire fourni (reproductible).
**Fonctions pures** : `coherence(p, valeur)` (en ajoutant on dépasse chaque nombre, en enlevant on reste sous le départ ; `''` si vraisemblable), `checkLine(p)` (vérification par l'opération inverse), `schema(p)` (tout / parties ou deux barres et l'écart, `null` = cherché).

**Écran du problème.** « 📊 Schéma » à côté de « 🔍 Que cherche-t-on ? » : barres proportionnelles, la quantité cherchée est un « ? » en pointillés, la réponse n'est jamais écrite ; compté comme matériel (`manip`), sans pénalité. Étape du calcul : une réponse invraisemblable (et non classée, ou classée « opération inversée ») reçoit une aide de cohérence (« La réponse doit être plus petite que 47. Est-ce possible ? ») au lieu d'une correction. Après la bonne réponse : « Vérifie : 31 + 16 = 47 ✔ » (aussi à l'étape 5).

**Manipulation.** Planche dizaines / unités : barres et cubes tenus à part. **Aux étapes 2 (additions avec retenue) et 4 (soustractions avec échange) du calcul**, le geste est obligatoire quand il devient nécessaire : arrivé à 10 cubes, le +1 attend et « 🔁 10 cubes → 1 barre » apparaît ; sans cube, « 🔓 Ouvrir une barre » donne 10 cubes. Ailleurs (étapes 1 et 3, problèmes, formats), la manipulation reste facultative et l'échange se fait seul, comme avant. Droite numérique : chaque bond est dessiné et noté (« Bonds : +10 +10 +1 · encore 2 ») ; « encore … » n'apparaît qu'au pavé (jamais dans un calcul à trous, où le nombre ajouté peut être la réponse) et l'arrivée n'est jamais écrite.

**Aide adaptative.** Familles d'hypothèses (`Progress.ERR_FAMILY`) : *comprendre la situation* (opération, nombres, mot-piège, ordre), *technique de calcul* (retenue, échange, décalage), *écrire et placer les nombres* (côte à côte, mauvais rang). Après une erreur corrigée, félicitation liée à la famille (« Tu as bien relu l'histoire ! », « Tu as corrigé ton calcul ! »), sans nommer l'erreur. Toujours des hypothèses, aucune décision automatique.

**Mentor « 📈 Suivi dans le temps »** (lecture seule, entre la découverte et la séance préparée) : barres par jour joué sur 30 jours (seul du premier coup / avec aide / laissé en route) ; tableau par parcours (questions, seul, avec aide, avec matériel) depuis le début ; difficultés récurrentes par famille avec les deux hypothèses les plus fréquentes et une tendance indicative (15 derniers jours contre 15 précédents) ; **séance conseillée** (`Progress.nextPlan`) : parcours à revoir (moins de 60 % seul sur 14 jours, au moins 5 questions), parcours non pratiqués, types d'exercices liés aux familles, raisons affichées. « Préparer cette séance (15 min) » crée un `S.plan` ordinaire (modifiable) ; **aucun palier n'est touché**, rien n'est proposé pendant une séance en cours.

**Tests.** `tests/simulation.test.js` : 12 240 exercices (7 200 calculs des 12 positions add/sub, 3 600 problèmes = 6 positions × 2 opérations × 6 niveaux de nombres × 4 décors, 1 440 formats variés), contrôlés par les prédicats du §3 **réécrits indépendamment** du générateur : réponses recalculées, plafonds, retenue et échange, niveau des nombres ≤ niveau de l'enfant, situations et variantes par position, démarche principale acceptée et opération contraire refusée, cohérence, vérification, schéma, exemple plus simple, aucun couple répété dans les 8 dernières questions, aucun gabarit répété dans les 6 derniers, tous les gabarits servis, aucun gabarit au-delà de 5 %. `tests/pedago2.test.js` (+4 : suivi, familles, séance conseillée, anciennes sauvegardes, nouvelles structures). e2e `v41` (tablette 1024×768 et téléphone 390×844 : schéma sans réponse ni défilement horizontal, boutons ≥ 56 px, cohérence, vérification, encouragement, échange 10 cubes, droite, suivi et séance conseillée sans changement de palier). `sc2` : les boutons cachés ne sont plus mesurés.
**Résultats** (17 décembre, `0174ab9`) : `npm test` 166/166 ; batterie `tests/e2e/run.js` 35/35 (dont `v41`, `sc9`, `pd1`, `e2e2`) ; complémentaires `creative`, `parking-mobile`, `f13` réussies.
**Limites** : la simulation vérifie la justesse et la variété, pas le sens des phrases, la difficulté ressentie ni la lisibilité réelle ; aucun essai avec l'enfant, ni sur appareil physique. E2E lancés avec Chromium sans WebGL (`--disable-3d-apis`, repli des suites pédagogiques) sur serveur local.

**Décisions du propriétaire (17 décembre).**
1. Les nouvelles structures (état initial inconnu, comparaison inversée) restent servies à partir de 5C.
2. L'utilisation volontaire du schéma compte comme une réussite **accompagnée** (H), jamais autonome, sans aucune pénalité (contrôlé dans `v41`).
3. Gestes de retenue et d'échange obligatoires seulement aux étapes 2 et 4 (voir Manipulation).
4. Questions abandonnées : mélange V4 inchangé, aucune reprise automatique dans la séance.
Tests ciblés après application : `npm test` et e2e `v41`, `sc2`, `sc6`, `pd1` réussis.
