# V7.4 · Stockholm ↔ Oslo

Base V7.3.1 `92faec7`, moteur `37f78ac`, bâtiments `1c80ab3`. Démo publiée depuis `ead3b86` (Pages `a1d3c93`, voir l’[historique](../CHANGELOG.md)).

## Parcours et repli

Choisir Stockholm et Oslo dans le jeu, dans un sens ou dans l’autre. Sans paramètre, la sélection est automatique. Pour forcer le profil, utiliser `?v7=low`, `?v7=high` ou `?v7=ultra`. Ajouter `&urban=off` ou utiliser directement `?urban=off` pour retrouver le tracé et le décor V7.3.1. Désactiver V7 ou les multivoies désactive aussi les villes.

| Depuis le départ | Z4 centre | Z3 résidentiel | Z2 activités | Z1 approche | Arrivée |
|---|---|---|---|---|---|
| Stockholm | [8](stockholm-Z4.jpg) | [100](stockholm-Z3.jpg) | [200](stockholm-Z2.jpg) | [300](stockholm-Z1.jpg) | [Oslo](arrival-oslo.jpg) |
| Oslo | [8](oslo-Z4.jpg) | [100](oslo-Z3.jpg) | [200](oslo-Z2.jpg) | [300](oslo-Z1.jpg) | [Stockholm](arrival-stockholm.jpg) |

Les nombres indiquent les positions sur les 1 500 unités de la route. Les captures High proviennent du jeu local avec la citadine.

## Raccordement

- `travel-world/main.js` attend la chaussée V7 sur le pilote. Le chargement du catalogue est annulable logiquement. Une réponse tardive est libérée. Sans manifeste, le trajet E18 continue seul.
- `urban/pilot.mjs` applique les profils terminaux à la route physique avant inversion. Les quais suivent le bord de voie. Le relief et les courbes reviennent progressivement entre 255 et 460 unités de chaque extrémité. Les accès de service restent prioritaires. La pompe pédagogique réserve 54 unités de part et d’autre côté desserte. Le parvis cède la place à l’activité finale si nécessaire.
- `urban/plan.mjs` porte les identités et les zones. Pour préparer une autre ville, fournir son identité et ses plages locales, puis adapter les exclusions et les raccordements du tracé dans pilot.mjs. L’activation reste limitée à la paire pilote.
- `provider.mjs` précharge la villa R3 sur High et Ultra. En cas d’échec ou en Low, le gabarit local reste disponible immédiatement. Seule la villa attribuée à Jen S Abbott est utilisée parmi les modèles externes. Voir les crédits et le registre de la bibliothèque. Archiver les justificatifs Gemini avant diffusion.
- Les secteurs consomment les dimensions du gabarit retenu. La parcelle H3 de moins de 14 m reçoit H2. Les blocs du parvis mesurent 15,9 m de large. La nuit et la pluie passent par update à chaque image. Les secteurs libèrent leurs lots, le fournisseur conserve les matériaux partagés jusqu’à sa libération.

## Reproduction locale

Depuis travel-world, avec les dépendances du projet, Chromium et Playwright Python installés, exporter le commit courant vers un dossier temporaire neuf.

```sh
python export-demo.py /tmp/erm74
python -m http.server 8179 --bind 127.0.0.1 --directory /tmp/erm74
# Dans un second terminal depuis travel-world
python urban/validate.py 8179 low high ultra 'high&urban=off' off
python urban/fallback.py 8179
node --test urban/*.test.mjs routes.test.mjs multilane/*.test.mjs road-realism/*.test.mjs landscape/*.test.mjs
```

Le contrôle ouvre l’index exporté, instancie le monde complet avec la caméra et la circulation, puis avance par points de contrôle. Les E2E couvrent séparément les interactions de l’interface. Les JSON contiennent les deux sens dans un même contexte par profil. Le réseau inclut le bundle et les corps 3D transférés hors cache, hors interface commune. La mémoire WebGL estimée inclut les mipmaps, tampons et cibles, hors surcoût du pilote. Les temps incluent l’avance de 0,2 unité et une lecture synchronisée de pixel sous SwiftShader. Ils ne mesurent ni la cadence en conduite continue ni le GPU du S24+.

## Contrôles et limites

- 157 tests unitaires du jeu et 50 tests 3D. Contrôle des emprises orientées, carrefours, accès réservés, hauteur, alternance de secteurs et libération. Le contrôle a conduit à corriger un chevauchement de corniches de 19 cm. Ce contrôle géométrique ne garantit pas chaque pixel de chaque véhicule à toute résolution.
- E2E réussis pendant l’intégration pour creative, journey-map, fuel, travel, continuity et balade. Balade libre inclut ×10, pause, reprise et arrivée. Échec de fs2 également reproduit sur 92faec7, question absente à la ligne 12. e2e2 non relancé.
- Auto a choisi Low ici. Essais de panne simulée du manifeste et de la villa, trajet hors pilote, pompe à 615 et stationnement à 1493–1500. Le cycle réel place la nuit à mi-parcours et la pluie en Z1. La transmission de la nuit aux bâtiments est aussi vérifiée isolément. L’horloge du jeu ne place pas le centre-ville de nuit.
- Les cartes des véhicules et de la végétation sont plafonnées sur le pilote urbanisé. Les surfaces conservent le premier palier, sauf la couleur Ultra. Le contrôle porte sur les pics échantillonnés. Le premier affichage à froid et les p95 sur appareil physique restent à qualifier. Les essais ne couvrent pas toutes les combinaisons de résolution, météo et véhicule.

## Mesures

Exports locaux successifs avec les réglages finaux de chaque profil, Low sur 7c8ec4f, High sur 3719448 et Ultra sur 16c119b. Fenêtres 640 × 360 en Low et Ultra et 960 × 540 en High. Les durées dépendent aussi de la charge concurrente de la machine. Recalculer avec `python urban/budgets.py` depuis travel-world.

| Profil | Points | Appels | Triangles | Textures Mio | GPU Mio | Réseau Mio | Médiane ms |
|---|---:|---:|---:|---:|---:|---:|---:|
| [low](low.json) | 18 | 113 | 117288 | 46.33 | 61.24 | 3.09 | 736 |
| [high](high.json) | 22 | 183 | 238491 | 95.33 | 125.40 | 6.58 | 1900.5 |
| [ultra](ultra.json) | 18 | 191 | 273215 | 177.79 | 206.79 | 8.66 | 1280.5 |
