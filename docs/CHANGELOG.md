# Historique de référence

Sélection de jalons Git, du plus récent au plus ancien. Les identifiants Pages appartiennent au [dépôt de démonstration](https://github.com/sambathchacha/euro-route-maths-demo). La [vérification publique](STATUS.md) porte sur le dernier déploiement. Les lignes antérieures retracent les exports Git.

| Source du jeu | Commit de démo | Contenu |
|---|---|---|
| ead3b86 | a1d3c93 | V7.4 : villes Stockholm et Oslo sur le pilote (moteur urbain de Codex `37f78ac`, 12 gabarits de Claude `1c80ab3`, `?urban=off` = V7.3.1). Ressources vérifiées avant diffusion : surfaces CC0 (ambientCG, Poly Haven), un seul modèle externe CC BY 4.0 (Jen S Abbott, crédité dans `CREDITS.txt` et `LICENCES.md`), aucun modèle en quarantaine ; 7 atlas Gemini diffusés sur confirmation écrite du propriétaire du 18 décembre, archivée dans `travel-world/library/v74/LICENCES.md`. Ajoute `v-ead3b86` (218 fichiers V7.4, versions antérieures conservées). Pages réussi (exécution 50352032772, commit a1d3c93) ; les 467 fichiers servis sont identiques à l’export. Chargement réel depuis le site dans les deux sens : `off` aucun fichier V7 ni V7.4 ; `low` 41 fichiers V7, 37 V7.4 ; `high` 77 et 69 ; `ultra` 79 et 81 ; 0 erreur HTTP ni de page. E2e `travel` et `balade` réussis sur l’export local et sur la démo (18 décembre). Tests de l’intégration repris de Codex, non relancés. |
| b27974d | c2af2c5 | V7.3.1 : finitions des paysages (touffes en gerbes, végétation désaturée, quadrillage des collines supprimé, traces de roulement atténuées, lointain moins délavé, roseaux vérifiés) et Paramètres → Graphismes (Automatique, Low, High, Ultra, mémorisé hors sauvegarde). Remplace `v-a9e6fe7` (1ec3dc9). Pages réussi (exécution 50303347539, attribuée à 1ec3dc9 par l’API mais déclenchée par le push de c2af2c5 ; le site sert `v-b27974d`) ; `v-b27974d` identique à l’export (247 fichiers) et bundle identique ; chargement réel depuis le site en conduisant tout le trajet dans les deux sens : `off` aucun fichier V7, `low` 37, `high` et `ultra` 71, 0 erreur HTTP ni de page ; e2e `travel` et `balade` et sélecteur graphique (1280 et 390 px) réussis sur la démo (18 décembre). |
| a9e6fe7 | 1ec3dc9 | V7.3 : paysages naturels Stockholm–Oslo (horizon, nuit, rives et roseaux, ombres de contact, sols mélangés, herbe 3D High/Ultra, lisières, relief ; `?landscape=off` = V7.2). Remplace `v-162c7e3` (9b4bc8b). Pages réussi (exécution 50297352480) ; `v-a9e6fe7` identique à l’export (247 fichiers) et bundle identique à la source ; chargement réel depuis le site en conduisant tout le trajet dans les deux sens : `off` aucun fichier V7, `low` 37, `high` et `ultra` 71, 0 erreur HTTP ni de page ; e2e `travel` et `balade` réussis sur la démo (18 décembre). |
| 162c7e3 | 9b4bc8b | V7.2 : autoroutes multivoies Stockholm–Oslo finalisées (raccords, pont d’Askim, tunnel, station hors bretelles, trafic après « Passer la conduite » et à ×10, panneaux). Remplace `v-17dc85a` (37ac71c). Pages réussi (exécution 50278699467) ; `v-162c7e3` identique à l’export et bundle identique à la source ; chargement réel depuis le site en conduisant tout le trajet dans les deux sens : `off` aucun fichier V7, `low` 35, `high` et `ultra` 69, 0 erreur HTTP ni de page ; e2e `travel` et `balade` réussis sur la démo (18 décembre). |
| 5c5ea64 | 691d8fb | V7.0 phase 1 : décor de la bibliothèque V7 sur Stockholm–Oslo (profils `low`/`high`/`ultra`, `?v7=off` = V6). Export : 108 fichiers V7 ajoutés à la liste (`export-demo.py`), relevés en jeu sur les trois profils. Pages réussi (exécution 50198212660) ; index et 234 fichiers de `v-5c5ea64` identiques octet par octet à l’export ; chargement réel depuis le site : `off` aucun fichier V7, `low` 34, `high` et `ultra` 71, 0 erreur HTTP ni de page, deux sens ; e2e `travel` et `balade` réussis sur la démo (18 décembre). |
| 8ee64f7 | 44fc104 | V6.5.3 : sélecteur de vitesse de la Balade libre (×1, ×2, ×5, ×10). Pages réussi ; index `v-8ee64f7` (sélecteur présent), `app.js`, `travel.js` (`setPace`), `herbe.webp` et `pickup.glb` en HTTP 200 (17 décembre). |
| e9bcc84 | a50156b | V6.5.3 : mode Balade libre (conduite sans exercice, carburant illimité, pause et sortie). Pages réussi ; index `v-e9bcc84` (contrôles de balade), `menus.js`, `app.js`, `travel.js`, `herbe.webp` et `pickup.glb` en HTTP 200 (17 décembre). |
| 34ec660 | 278f68d | V6.5.2 : trafic GLB chargé après les textures du décor (régression V6.5.1 sur PC) ; inclut les crédits Fab `79c15f2`, `d98c58f`. Pages réussi ; index `v-34ec660`, `travel.js`, `herbe.webp` et `pickup.glb` en HTTP 200 (17 décembre). |
| 7c80cad | 19051c2 | V6.5.1 : trafic modernisé Stockholm–Oslo (Low Poly Cars Pack, matisosanimation, CC BY, fiche Fab https://www.fab.com/listings/4086178a-444f-4b74-8f34-28cb22386d58). Pages réussi ; index `v-7c80cad`, `travel.js`, `citadine.glb`, `pickup.glb` et `CREDITS.txt` en HTTP 200 (17 décembre). |
| 5c6f995 | 837ded3 | V6.4 : eau, lacs et berges scandinaves (Stockholm–Oslo). Pages réussi ; index `v-5c6f995`, `travel.js`, `eau_lac.webp`, `roseaux.webp` et `berge_roche.webp` en HTTP 200 (17 décembre). |
| 018058b | ff85f7b | V6.3 : architecture scandinave et voie d’accès de la station. Pages réussi ; index `v-018058b`, `travel.js`, `falun.webp` et `pierre.webp` en HTTP 200 (17 décembre). |
| a7fae8e | 1e023ac | V6.2.1 : corrections graphiques Stockholm–Oslo. Pages réussi ; index `v-a7fae8e`, `travel.js`, `touffes.webp`, `gravier.webp` et sapin WebP en HTTP 200 (17 décembre). |
| 7fe5668 | d6ed386 | V6.2 : terrains, reliefs et tunnel Stockholm–Oslo. Pages réussi ; index `v-7fe5668`, `herbe.webp` et `travel.js` en HTTP 200 (17 décembre). |
| af0b6c2 | 1d424bd | V6 phase 1 : végétation scandinave Stockholm–Oslo. Pages réussi ; index `v-af0b6c2`, sapin WebP et `travel.js` en HTTP 200 (17 décembre). |
| 4bbc0dc | En attente | Mini-carte commune à l’atlas, progression animée et reprise après exercice, garage ou rechargement. Gel et audit documentaire à la suite. |
| ea0505a | a75c1d0 | Autocar longue distance de Claude. Dernière démo vérifiée. |
| 49fc4bc | 8de3d45 | Calage des fonds, noms selon le zoom et correction des commandes. |
| 4fdd3c4 | da83ff3 | Arrivées et album photographique après atlas tactile 0fed1c6. |
| b4b8ff7 | ec7f8a4 | Réservoir vertical indépendant et commandes séparées. |
| 7e48551 | d739d3a | Contraste du Mentor et des fenêtres claires, inclut 66aacf4. |
| 6f26b40 | c13d2fb | Trois véhicules GLB à la demande, après showroom et silhouettes caca27b. |

## Jalons antérieurs de développement

- `7a45c41`, `eaaf3d0` — scènes, animations, adaptation tablette V5 et bilans.
- `97ca48c` — accueil panoramique et sélection des voyages.
- `3e29c2f`, `14a38e0` — réserve persistante, station 3D, section 14 V4, séances et isolation Créatif.
- `4c2bc98`, `d0ccecf`, `a887086` — flotte, circulation, météo et mobilité locale.
- `5cc0bed`, `a369739`, `2faad76` — connexion V4, reprise de sauvegarde, conduite plein écran et supervision des étapes.
- `40e3302` — Travel World 0.3.1, sélecteur de trajets de la démonstration autonome.

[Travaux non fusionnés](ROADMAP.md) · [Consignes de reprise](../AGENTS.md)
