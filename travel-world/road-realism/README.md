# Route V7 · [Intégration et reproduction pour Claude](INTEGRATION.md)
| Scène · appels / triangles | Ligne droite | Accès secondaire | Courbe en pente | GPU route estimé | Octets route / scène |
|---|---|---|---|---:|---:|
| Référence · 7 / 12 902 | ![Avant](captures/before-road.jpg) | ![Avant](captures/before-access.jpg) | ![Avant](captures/before-bend.jpg) | ≈ 3,30 Mio | 0 / 121 850 |
| Faible · 7 / 12 902 | ![Faible](captures/low-road.jpg) | ![Faible](captures/low-access.jpg) | ![Faible](captures/low-bend.jpg) | 2,30 Mio | 84 968 / 206 818 |
| Élevé · 7 / 23 846 | ![Élevé](captures/high-road.jpg) | ![Élevé](captures/high-access.jpg) | ![Élevé](captures/high-bend.jpg) | 9,93 Mio | 508 950 / 630 800 |
| Ultra · 7 / 45 926 | ![Ultra](captures/ultra-road.jpg) | ![Ultra](captures/ultra-access.jpg) | ![Ultra](captures/ultra-bend.jpg) | 22,53 Mio | 1 251 860 / 1 373 710 |

Chromium 156 SwiftShader, 1 120 × 630, vue droite après préchauffage, toutes passes de la scène témoin. Une surface de 230 × 84 unités, un appel pour route et sol. Référence reconstituée avec le canvas et les bandes hors pilote de dbc722c, accès simplifié, même relief et mêmes caméras. Les compteurs décrivent ce banc indépendant. La cadence, les pics d’envoi GPU et la stabilité thermique sur mobile restent à mesurer.
GPU additionnel par rendu de route, textures RGBA8 avec tous les mipmaps et attributs + indices, hors décor, cibles, pilote et ancien rendu gardé en réserve. Octets des ressources V7 à froid, hors code et en-têtes HTTP. 165 tests Node et 8 scénarios navigateur réussis, dont Élevé avec atmosphère c1af4d9 (7 appels, 24 794 triangles, 1 044 731 octets V7). Le [protocole](INTEGRATION.md) décrit les contrôles navigateur et les limites.
