# V7 · Système routier multivoie (prototype indépendant)

Branche `feature/v7-multilane`, partie de `dd24b1a`. **Aucun fichier du moteur, de la pédagogie, des sauvegardes ni des modes n’est modifié** : le module vit dans ce dossier et se valide dans sa propre scène. Raccordement au jeu : [INTEGRATION.md](INTEGRATION.md). Tracé pilote : [E18.md](E18.md).

## Architecture : la structure, séparée de l’apparence

| Fichier | Rôle | Three.js |
|---|---|:-:|
| `layout.mjs` | Profils en travers, transitions, voies auxiliaires, bretelles, ponts, accès, aires, panneaux ; lecture dans les deux sens | non |
| `traffic.mjs` | Circulation par voie : suivi IDM simplifié, dépassements, rabattements, insertions, sorties ; profils de densité | non |
| `geometry.mjs` | Maillages par secteur de 100 m (chaussée, marquages, équipements, panneaux) ; matériaux remplaçables | oui |
| `codex.mjs` | Interface pour le module routier Codex (`8726007`) : `codexSpec()` et `crossSection()` | non |
| `tracks.mjs` | Tracé de démonstration `DEMO` (2,4 km) et proposition E18 Stockholm–Oslo (`E18`, 1 500 unités = un trajet du jeu) | non |
| `demo.html`, `demo.mjs` | Scène de validation | oui |
| `multilane.test.mjs`, `browser-test.mjs` | Tests automatisés | — |

**Repère :** `s` suit le trajet du joueur ; `u` est positif à droite ; la circulation est à droite. Les voies sont numérotées depuis l’extérieur : 0 est la voie du joueur, −1 la voie auxiliaire (décélération ou insertion). Une seule description physique sert aux deux sens (`createLayout(spec, { reverse: true })`).

## Profils de route

| Type | Voies | Séparation | Accotement | Vitesse | Densité |
|---|---|---|---|---:|---:|
| `1x1` | 1 + 1 (gabarit actuel du jeu, voie à 1,825 m de l’axe) | ligne axiale | 0,35 m | 80 | 6 |
| `2+1` / `1+2` | 2 + 1 en alternance | câbles (Suède) | 0,6 m | 100 | 8 |
| `2x2` | 2 + 2, chaussées séparées | glissière, terre-plein enherbé | 2,5 m (BAU) | 110 | 12 |
| `2x3` | 3 + 3 (urbain, extensible) | béton (GBA) | 2,5 m | 90 | 18 |

Ajouter un type ne demande qu’une entrée dans `TYPES` : nombre de voies par sens, largeurs, séparateur, vitesse et densité.

## Transitions et échangeurs

- **Changement de profil :** mélange en *smoothstep* sur `taper` mètres, centré sur la limite, identique dans les deux sens. La voie qui disparaît se rétrécit côté terre-plein (biseau), les autres glissent sans marche.
- **Voies auxiliaires :** décélération avant un musoir de sortie, insertion après une entrée, avec biseau (`taper`, 60 m par défaut) et marquage en tirets larges (3 m / 3 m).
- **Bretelles :** elles prolongent la voie auxiliaire au musoir, s’écartent en S et peuvent monter (`rise`) vers un pont. Échangeur en losange, aire de repos (rastplats) avec places, accès latéral (station, arrêt pédagogique) sur route 1×1.
- **Signalisation :** panneaux de direction bleus avec cartouche E vert, limitations de vitesse au début de chaque section, dans les deux sens.

## Circulation

- Positionnement par voie, changement de voie progressif sur 2,2 s (obligatoire) ou 3,2 s (facultatif), distances de sécurité (IDM : 1,2 s), dépassement par la gauche, rabattement à droite, insertion coopérative (le suivant lève le pied), sortie par la voie de décélération, entrée par la bretelle.
- Le joueur garde la conduite actuelle : aucune commande nouvelle, il ne change jamais de voie. Devant lui, sur sa voie, le trafic roule au moins à son allure : il ne rattrape personne (y compris à ×10).
- Coût fixe par image : pas de 0,05 s, au plus 40 sous-pas ; réinitialisation sur un saut de plus de 200 m (passer la conduite, rechargement). Plafonds : `low` 8, `high` 16, `ultra` 20 véhicules. Densité multipliée par 0,5, 1 et 1,3.
- Flotte : les six GLB existants (`public/models/trafic/*.glb`), un `InstancedMesh` par pièce et par modèle.

## Résultats

**Tests Node** (`node --test travel-world/multilane/multilane.test.mjs`, 9 tests, environ 35 s) :
- continuité des profils tous les 0,5 m dans les deux sens ;
- symétrie aller-retour ;
- contraintes E18 : tunnel en 1×1, arrêts et accès ;
- circulation sur 2 tracés × 2 sens × 3 profils × ×1 et ×10 ;
- densité (2×3 > 1,4 × 1×1), déterminisme, saut ;
- raccord des secteurs, absence de NaN, nombre de maillages ;
- interface Codex.

Bilan de la circulation : aucune collision et aucun véhicule hors voie. Le joueur ne pousse jamais un véhicule à ×1. À ×10, le filet de sécurité « pousser plutôt que percuter » sert moins de 200 sous-pas par trajet.

**Test navigateur** (`node travel-world/multilane/browser-test.mjs [--shots dossier]`, environ 3 min) :
- 70 mesures : 10 points × 3 profils × aller et retour, plus le repli classique ;
- aucune erreur de page ;
- budgets V7 respectés.

| Profil | Appels max (budget) | Triangles max (budget) | Véhicules max | Chaussée en mémoire | Simulation |
|---|---:|---:|---:|---:|---:|
| low | 52 (120) | 71 k (180 k) | 8 | ≤ 1,9 Mo | 0,2–0,4 ms/image |
| high | 60 (190) | 97 k (420 k) | 16 | ≤ 2,2 Mo | 0,25–0,55 ms/image |
| ultra | 64 (280) | 111 k (850 k) | 20 | ≤ 2,5 Mo | 0,35–0,65 ms/image |
| repli 1×1 (`classic=1`, high) | 46 | 68 k | 8 | 0,9 Mo | 0,1–0,16 ms/image |

Ces chiffres concernent la seule scène de démonstration, sans le décor V7 du jeu (arbres, roches, atmosphère). Un secteur multivoie de 100 m représente environ 3 300 triangles et 4 maillages au plus, construits en 3 à 6 ms (Node).

> Rendu logiciel SwiftShader et processeur du conteneur : **ces durées ne représentent pas un GPU mobile.** Seuls les appels de dessin, les triangles et la mémoire se comparent. La mesure sur appareil reste à faire.

**Captures** (`captures/`) :
- `comparatif-classique-multivoie.jpg` : repli 1×1 à gauche, multivoie à droite (2+1, sortie d’échangeur, 2×3).
- `profils-low-high-ultra-retour.jpg`.
- `e18-stockholm-oslo.jpg`.
- `video-extraits.jpg` (vidéo de 26 s produite hors Git), `atmosphere-c1af4d9.jpg` (ciel, brouillard et lumières Codex sur la chaussée multivoie).

## Scène de démonstration

Servir la racine du dépôt (`python3 -m http.server 3000`), puis ouvrir `/travel-world/multilane/demo.html`. Paramètres :

| Paramètre | Valeurs |
|---|---|
| `profile` | `low`, `high`, `ultra` |
| `track` | `demo`, `e18` |
| `reverse` | `1` |
| `s` | position de départ |
| `pace` | `1` à `10` |
| `classic` | `1` (repli 1×1) |
| `view` | `chase`, `top`, `side`, `hero` |
| `auto` | `0` |
| `atmo` | `day`, `sunset`, `overcast` (si `../atmosphere/index.mjs` est présent) |
| `hud` | `0` |

L’API de test est `window.ML` (`seek`, `advance`, `stats`, `setView`, `setPace`).

## Limites connues

- **Musoir :** la bande d’arrêt principale s’arrête net à l’ouverture de la bretelle, avec une petite couture visible de près.
- **Ponts :** les extrémités de la route qui franchit l’autoroute s’arrêtent dans le vide, sans remblai.
- **Bretelles E18 :** courtes et raides (25 à 30 m), conséquence du monde compressé (1 500 unités pour 520 km).
- **Circulation :**
  - pas de dépassement par la voie opposée sur 1×1 ;
  - sur sa propre voie, le joueur ne fait que se faire dépasser ;
  - un véhicule peut attendre quelques secondes au bout d’une voie d’insertion encombrée.
- **Raccordement au jeu :**
  - ni tunnel ni décor V7 dans la scène ;
  - atmosphère `c1af4d9` essayée seulement avec une copie temporaire, et sans ombres sur la chaussée (INTEGRATION.md, § 6) ;
  - les matériaux sont de simples Lambert à couleurs de sommets ; l’apparence finale revient au module Codex.
