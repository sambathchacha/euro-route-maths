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

Règles :
- `AudioContext` créé **paresseusement** au premier geste utilisateur (politique autoplay).
- Volume maître ≤ 0,25 ; enveloppes avec attaque/relâche pour éviter les clics.
- **Bouton Muet** toujours visible dans la barre du haut (🔊/🔇), état sauvegardé dans `localStorage`.
- Le son d'erreur reste doux : jamais de buzzer.

## 3. Animations

- Durée ≤ 800 ms, easing `ease-out`.
- Changement de voie : `transform: translateX` 250 ms.
- Respecter `prefers-reduced-motion: reduce` (animations quasi nulles).
