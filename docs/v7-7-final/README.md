# V7.7 · intégration finale (non publiée)

Branche `feature/v7-final-integration`. Sources : `feature/v7-regional-assets` `26f96c0` (contient le moteur européen V7.6 `85c4a08`) et `feature/v7-immersive-arrivals` `f477f50`. Seul conflit : le bundle `public/travel.js`, reconstruit. Le correctif des indices de palette négatifs (`main.js`, modulo 60) est conservé. `main`, le site officiel et les branches de Codex ne sont pas modifiés.

## Arbres régionaux (21 GLB, `library/v77`)

- Chargement par essence à la demande, jamais en préchargement. Les essences sont annoncées au départ d'après les régions du trajet. Une variante par essence et par trajet. Seuls les niveaux du profil sont téléchargés :

  | Profil | Niveaux téléchargés |
  |---|---|
  | Low | LOD2 |
  | High | LOD1 et LOD2 |
  | Ultra | LOD0, LOD1 et LOD2 |

- Instanciation par niveau. LOD choisi selon la taille projetée, avec 15 % d'hystérésis.
- Repli : la silhouette V7 s'affiche pendant le chargement et en cas d'échec ; elle est remplacée sur place dès que le GLB est prêt. `?v77=off` désactive les arbres régionaux.
- Pins parasols, cyprès et palmiers sont actifs. Les deux oliviers (CC0) sont écartés du chargement :
  - tronc conique démesuré et feuillage en éclats ;
  - imposteur presque noir (RVB moyen 37/44/30), noir la nuit ([capture corrigée](oliviers-silhouette.jpg)).

  La silhouette V7 de l'olivier reste en place. Les six fichiers restent dans la bibliothèque et dans l'export (21 fichiers dont les empreintes sont vérifiées). À trancher par le propriétaire avant publication.

## Atlas de façades (dossier Drive des atlas architecturaux)

Quatre JPEG 1024² (brique britannique, colombages, chalet alpin, fenêtres méditerranéennes), chacun en grille 2 × 2 avec gouttières grises.

**Contrôle des UV**
- Tuiles mesurées au pixel ; gouttières retirées avec 4 px de marge.
- Recomposition en atlas 512² sans gouttière : quatre tuiles de 256², WebP q80, 30 à 52 Ko.
- Aucun pixel de gouttière sur les bords des tuiles.
- UV insérées d'un demi-texel ([planche](atlas-facades.jpg)).

**Usage**
- Une tuile par maison rurale hors Scandinavie. Une travée (mur et fenêtre) par étage et par tranche d'environ 3 m, sur les quatre murs.
- Pas d'atlas sur la travée de la porte, ni sur les églises et les granges.

| Région | Atlas | Capture |
|---|---|---|
| Centre | colombages | [capture](facade-colombages.jpg) |
| Alpes | chalet | — |
| Méditerranée | volets | [capture](facade-mediterranee.jpg) |
| Côte atlantique à circulation à gauche (GB, IE) | brique | [capture](facade-brique.jpg) |

**Droits**
- Fichiers du propriétaire, créés le 18 décembre 2026, sans métadonnée d'auteur, vraisemblablement générés par IA.
- Crédits ajoutés, provenance à confirmer par écrit avant diffusion. Les atlas V7.4 suivaient la même règle (voir le [registre](../../travel-world/library/v74/LICENCES.md)).
- Le jeu ne dépend jamais de Drive.

## Placement

- **Vignes :** les rangs partent au-delà de l'emprise réelle de la route (2 × 2 voies, bretelles) et évitent eau, tunnels, sites et entrées de ville ([capture](vignes-hors-chaussee.jpg)).
- **Arbres et buissons :** posés sur le point le plus bas de leur pied (`anchor`), donc plus d'arbre flottant sur les pentes ([Alpes](ancrage-alpes.jpg)).
- **Maisons :** déjà posées sur un soubassement de pierre sous le point bas de l'emprise.
- **Villages :** pas, recul et lacunes propres à chaque côté. Une seule église par village, d'un seul côté, au plus une tous les 300 m.

## Circulation à gauche

La baie d'arrêt, le couloir caméra, les bordures et la grue de la cinématique sont mis en miroir selon le sens de circulation de la ville d'arrivée ([Édimbourg](arrivee-gauche-edimbourg.jpg), [Londres](arrivee-gauche-londres.jpg)). Test unitaire dédié.

Arrivées en Ultra :

| Trajet | Appels | Erreurs |
|---|---|---|
| Paris–Londres | 81 | 0 |
| Londres–Dublin | 78 | 0 |
| Édimbourg–Londres | 81 | 0 |
| Londres–Édimbourg | 79 | 0 |
| Dublin–Londres | 82 | 0 |

## Budgets mesurés (appels / textures)

| Profil | Marseille–Nice | Francfort–Munich | Budget |
|---|---|---|---|
| Low | ≤ 99 / 40 Mo | ≤ 108 / 38 Mo | 120 / 48 Mio |
| High | ≤ 166 / 90 Mo | ≤ 171 / 83 Mo | 190 / 96 Mio |
| Ultra | ≤ 183 / 177 Mo | ≤ 186 / 150 Mo | 280 / 192 Mio |

Réseau par trajet en Ultra : 7,1 Mo avec les arbres régionaux (6,0 Mo sans oliviers). Le budget est de 18 Mio.

## Tests

- **Unitaires :**
  - `travel-world` : 79 tests, 78 réussis, 1 ignoré (contrat V7.5 externe) ;
  - racine : 157 tests réussis ;
  - pytest `library` : 3 tests réussis.
- **e2e trajet :** étapes, arrivée, changement de carte, perte de contexte.
- **e2e balade :** ×10 à 22,4 fois plus vite, Alsace ×1, balade libre.
- **Sélecteur de qualité :** pause, changement, reprise, Auto.
- **Balayage :** 202 sens de trajet (Europe et France) avec arrivée, 0 échec et 0 erreur de page.
- **Suite navigateur `tests/e2e/run.js` :** 30 échecs sur 34 (4 sur la base `26f96c0`).
  - Hors `travel-world`, le code est identique à la base.
  - 26 suites échouent à l'identique sur la base, sur la démo V7.5 `10d7ca5` et sur le gel `a55a7ff` : elles attendent le parcours sans 3D (pavé, mini-carte), or le Chromium du banc ouvre le monde 3D.
  - `pc` : échec intermittent, réussi à la relance.
  - `ovmap` France et Europe, ordinateur et mobile : sur la base, ces suites ne passaient que parce que le monde 3D y plantait (`Cannot destructure property 'tex'`, indice de palette négatif) et laissait le jeu revenir au parcours classique. Le correctif rouvre la 3D, et ces tests n'en tiennent pas compte.
  - À adapter : forcer le parcours classique dans ces tests (par exemple `?v7=off` ou sans WebGL). Fichiers de tests partagés, non modifiés ici.
