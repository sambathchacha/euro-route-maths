# V7.6 · Europe et France

La branche `feature/v7-europe-integration` part de V7.5 `533ccd1` et reprend [l’atlas](../../travel-world/atlas/README.md) `74a3cb8`. Aucune publication.

## Couverture effective

| Carte | Liaisons | Sens contrôlés | Rendu |
|---|---:|---:|---|
| Europe | 60 | 120 | 59 corridors atlas et le pilote E18 conservé |
| France | 41 | 82 | Corridors atlas |
| Alsace | 16 | 32 | Modes locaux V6 conservés |

Les 60 destinations routières ont une configuration urbaine. Le contrôle automatisé construit le plan routier et urbain dans les deux sens, vérifie les accès, la position du joueur et du trafic opposé, les profils de voies, les altitudes et les zones. Il vérifie l’exclusion de l’Alsace. Les captures WebGL portent sur sept liaisons.

## Contrat graphique

- [route.mjs](../../travel-world/biomes/route.mjs) alimente les transitions V7.5, les familles de végétation et le relief avec les 15 secteurs. Le profil de ville fournit la palette, les types, les densités, les quatre zones et une emprise réservée au monument. Les gabarits et matériaux restent ceux de V7.5. Le monument reste à construire. Les essences et cultures utilisent les familles disponibles.
- [corridor.mjs](../../travel-world/biomes/corridor.mjs) adapte les voies aux raccordements. Les altitudes sont relatives et comprimées. Les lacs, fleuves et côtes sont évoqués par les berges existantes. Les ouvrages restent stylisés. Le tunnel à 812–884, le viaduc, les sites pédagogiques et les raccordements urbains priment sur les indications de l’atlas. Les bretelles nécessitant une configuration incompatible sont omises. Les transitions du tracé peuvent donc différer du miroir exact de l’atlas.
- Sur les cinq ferries et deux liaisons ferroviaires, le jeu conserve ses distances, arrêts et indications. Un panneau annonce la traversée. La séquence symbolique conserve le ruban continu et masque le trafic routier dans le secteur de transfert. Le changement de côté vers ou depuis Londres est progressif dans cette zone. Il n’y a pas de simulation d’embarquement. Les stations restent accessibles.
- Le pilote Stockholm–Oslo garde ses deux sens et sa configuration spéciale. Les replis existants restent accessibles, notamment `?urban=off`, `?multilane=off`, `?biomes=off` et `?v7=off`. Le placement de circulation selon le pays nécessite le module routier actif.

## Captures High

[Scandinavie · Stockholm](scandinavia.jpg) · [Tempéré · Paris](temperate.jpg) · [Central · Berlin](central.jpg) · [Méditerranée · Nice](mediterranean.jpg) · [Alpin · Grenoble–Annecy](alpine.jpg) · [Steppe · Budapest–Belgrade](steppe.jpg) · [Atlantique · Londres](atlantic.jpg)

## Reproduction

Depuis travel-world avec Node 22.12+, dépendances V7.5, Python Playwright et Chromium.

```sh
sh build.sh
BIOMES_REF=533ccd1 node --test atlas/*.test.mjs biomes/*.test.mjs urban/*.test.mjs routes.test.mjs multilane/*.test.mjs road-realism/*.test.mjs landscape/*.test.mjs
python export-demo.py /tmp/erm76
python -m http.server 8193 --bind 127.0.0.1 --directory /tmp/erm76
# Autre terminal dans travel-world
python biomes/check.py 8193 low high ultra
```

L’export lit le commit courant. Aucun nouvel actif graphique. Contrôle du registre urbain, empreintes SHA-256 des fichiers V7.4 exportés, manifeste CC0 V7, mentions Three.js et lien vers les crédits des modèles dans l’index. Le seul répertoire de modèles urbains exporté est townhouse_quoins (Jen S Abbott, CC BY 4.0). Le registre contient la confirmation du propriétaire pour les atlas Gemini. Aucune donnée OSM importée.

## Mesures du monde complet

Neuf points par profil sur sept trajets successifs avec la citadine, dont la traversée Londres–Paris et l’arrivée. Nouvelle page par profil. Fenêtre de 768 × 432 en High et 512 × 288 en Low et Ultra. Les pics concernent les points enregistrés. La mémoire WebGL estimée inclut géométrie, textures, cibles et tampon, hors surcoût du pilote. Le réseau cumule le bundle et les transferts observés après initialisation de l’interface. Les durées brutes incluent l’avance et la synchronisation par lecture de pixel avec SwiftShader. Elles ne prédisent aucune cadence sur matériel réel. Le premier affichage à froid et les p95 mobiles restent à qualifier.

| Profil | Appels | Triangles | Textures Mio | GPU Mio | Réseau Mio |
|---|---:|---:|---:|---:|---:|
| [low](low.json) | 108 | 157494 | 45.25 | 58.84 | 3.16 |
| [high](high.json) | 187 | 331104 | 94.62 | 124.99 | 6.67 |
| [ultra](ultra.json) | 211 | 395393 | 176.24 | 208.28 | 7.89 |

Mesures Low et Ultra sur c598c47. En High, le premier relevé a atteint 96,96 Mio de textures. Le changement de b512d8a limite à 768 px la planche de panneaux High hors pilote. Les mesures High et les captures ont été refaites sur cet export. Les plafonds du plan V7 restent inchangés. Vérification des relevés avec `python biomes/budgets.py`. Les marges High sont étroites (3 appels et 1,38 Mio de textures). Ces neuf points ne garantissent pas le respect des plafonds à toutes les positions.

## Validation

- 157 tests du jeu et 66 tests du monde 3D, atlas compris. Les 15 tests atlas et biomes ont aussi été relancés après la modification des panneaux.
- Export b512d8a vérifié localement. Les 470 fichiers servis en HTTP sont identiques octet par octet à ceux de l’export. Aucune erreur HTTP sur les trois profils.
- E2E creative, fuel et travel réussis. Travel a été relancé seul à la racine du dépôt après un mauvais chemin de stockage démo puis un délai dépassé. Balade libre échoue sur la reprise à 1,5 s sous SwiftShader, même isolément en Low. Reprise et vitesse ×10 à revalider sur appareil.
