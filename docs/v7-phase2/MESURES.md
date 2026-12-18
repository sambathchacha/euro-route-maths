# Mesures locales · Chromium 156 et SwiftShader

| Version | Profil | Réseau Mio | GPU Mio | Textures Mio | Appels | Triangles | Premier rendu s | Chargement s | Image médiane ms |
|---|---|---:|---:|---:|---:|---:|---:|---:|---:|
| Phase 1 | off (V6) | 2.91 | 121.24 | 91.62 | 177 | 318235 | 1.71 | 2.00 | 510 |
| Phase 1 | low | 3.53 | 126.90 | 96.87 | 179 | 318409 | 2.96 | 6.10 | 648 |
| Phase 1 | high | 5.77 | 158.93 | 128.87 | 182 | 318770 | 2.59 | 8.38 | 575 |
| Phase 1 | ultra | 8.03 | 230.01 | 199.96 | 182 | 318770 | 1.88 | 5.37 | 434 |
| Intégrée | off (V6) | 2.93 | 121.24 | 91.62 | 177 | 318235 | 1.78 | 2.06 | 278 |
| Intégrée | low | 3.49 | 56.09 | 41.54 | 115 | 109892 | 2.81 | 6.81 | 389 |
| Intégrée | high | 5.64 | 107.58 | 87.21 | 160 | 180863 | 4.39 | 11.45 | 1242 |
| Intégrée | ultra | 8.52 | 209.43 | 183.29 | 160 | 206863 | 2.01 | 6.82 | 1294 |

[Captures](CAPTURES.md) · [Données par point](mesures.csv) · [Protocole reproductible](README.md)

Les exports proviennent de `dd24b1a` et `2877852`. Chaque ligne couvre 16 arrêts à 800 × 450 et les deux sens dans un même monde. Réseau et chargement sont répétés par session dans le CSV. Les cinq lignes numériques de position correspondent à Oslo → Stockholm avec parking. La station du trajet aller est demandée après le tunnel. Les valeurs de mémoire, d’appels et de triangles sont les maxima observés, pas des sommes.

- Réseau à froid en Mio, somme des corps HTTP locaux du bundle, du décor, de la citadine et du trafic. Hors en-têtes et interface. Au premier rendu synchrone, 0,70 Mio de réponses terminées en phase 2. La bibliothèque V7 seule représente 0,57 / 2,71 / 5,59 Mio. L’union des requêtes couvre les 119 fichiers V7 de l’export, sans doublon par profil sur ces trajets.
- Mémoire estimée par les allocations WebGL2 observées aux arrêts. Textures avec mipmaps, buffers, cibles et tampon de rendu avec anticrénelage. Les textures sont incluses dans le total. La méthode ignore les copies du pilote et les pics transitoires entre arrêts. Les objets de repli déjà chargés peuvent rester résidents.
- Temps en secondes depuis la création du monde, bundle déjà interprété, puis attente du décor et de l’inactivité réseau. Temps d’image en millisecondes après un premier placement à 0,2 unité du point, avec lecture d’un pixel pour synchroniser. La charge du conteneur a varié, y compris entre les deux témoins V6. La médiane décrit ce banc logiciel, sans extrapolation de cadence, de coût GPU ou de chauffe sur matériel physique.
- Les plafonds globaux de réseau, géométrie, appels et mémoire du [plan V7](../PLAN_GRAPHIQUE_V7.md) sont tenus aux points de conduite mesurés. Le lot surfaces fait 0,91 Mio en High pour 1,5 Mio prévus. Il atteint 2,17 Mio en Ultra, au-dessus du repère fixé pour High. Les trois profils dépassent le temps d’image cible sous SwiftShader. Le coût des ombres et du PBR en High et Ultra reste à qualifier sur appareil.
