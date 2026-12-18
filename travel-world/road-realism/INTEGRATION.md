# Intégrer la route dans Three.js 0.180.0

1. Importer seulement `index.mjs` et sa dépendance `material.mjs`. Inclure les WebP de `plan(profile).files` dans le futur export local, sous [surfaces](../library/v7/surfaces), avec les [crédits V7](../../docs/INVENTAIRE_V7.md). Ne pas exporter le banc. Utiliser une instance par trajet et conserver la route existante au premier affichage.
2. Choisir `low`, `high` ou `ultra` avant tout transfert. Les trois utilisent Asphalt001 couleur, normale et ORM, puis gravier, terre et herbe. Élevé et Ultra ajoutent asphalt_02. Le lot complet route, sol, roche et berges dispose de 1,5 Mio. Déduire les autres réservations et le solde de trajet avant de choisir le profil. Ne pas télécharger plusieurs variantes.
3. Après le décor prioritaire, lancer le chargement hors boucle. En cas d’échec, de budget insuffisant ou de sortie, laisser les bandes historiques actives. Exemple pour les secteurs de conduite d’un même trajet.

```js
import { createRoad } from './road-realism/index.mjs';

const route = createRoad({
  profile, baseURL: new URL('library/v7/surfaces/', document.baseURI),
  maxBytes: remainingBytes,
});
// Enregistrer route.dispose() auprès du trajet dès maintenant, avant await.
const ready = route.load();

async function installerSecteur(sector, s, legacyStrips) {
  if (!(await ready) || !sector.parent) return;
  const mesh = route.mount(sector, {
    start: s, end: s + 100, extent: 9,
    sample: (t,u) => new T.Vector3(X(t)+u, ground(t,u), -t),
    accesses: aprons().map(([from,to]) => ({from,to,side:1})),
  }, legacyStrips);
  // Au retrait du secteur, appeler route.remove(mesh).
  return mesh;
}
```

- `legacyStrips` contient uniquement les objets remplacés, avant fusion avec le reste du décor. Leurs visibilités sont restaurées au retrait. Si le shader échoue à la compilation sur un appareil, le gestionnaire WebGL hôte doit appeler `route.dispose()`. Cette méthode libère les secteurs, le matériau, les bitmaps et les textures et annule le transfert courant.
- Échantillonner le même axe et le même sol de part et d’autre des limites, avec une marge de 0,05 unité pour les normales. Les coordonnées sont locales au parent. Raccorder le terrain extérieur exactement à ±extent, avec les mêmes rangées longitudinales, y compris les rangées ajoutées aux accès. Les lire dans les UV du maillage aux abscisses extrêmes. Éviter les bandes ou plateformes superposées. Garder les ombres de contact via `shade(t,u)` entre 0 et 1.
- Les accès latéraux ouvrent une voie jusqu’à la limite du maillage. Aligner la plateforme voisine sur cette limite, aplanir le raccord dans `ground`, exclure obstacles et végétation. Passer `side:-1` pour la gauche. Pour un pont ou tunnel, découper aux culées ou portails et passer `deck:true, extent:4.5` sur le tablier seul, sans terrain superposé. Garder garde-corps et éclairage sous la responsabilité de l’hôte. Les carrefours complexes exigent un tracé dédié.
- Conserver les réglages de l’atmosphère. Le matériau standard reçoit les ombres et utilise les lumières, l’environnement, le brouillard et la sortie couleur de la scène. Aucun changement de caméra, de profil utilisateur ou de logique de trajet.

## Reproduire

Depuis la racine avec Three 0.180.0 dans `travel-world/node_modules`, exécuter `node --test tests/*.test.js travel-world/routes.test.mjs travel-world/road-realism/road.test.mjs`. Servir `travel-world` avec `python -m http.server 8154 --bind 127.0.0.1 --directory travel-world`. Depuis un répertoire temporaire, exécuter `python /chemin/vers/travel-world/road-realism/test.py` avec Playwright Python et Chromium dans /usr/bin. Le test écrit douze JPEG et vérifie les compteurs, le budget, l’annulation, la perte d’une texture et la remise en état.

Pour le test facultatif avec l’atmosphère, dans une copie de travail temporaire, extraire uniquement le module avec `git show c1af4d9:travel-world/atmosphere/index.mjs > travel-world/road-realism/atmosphere-local.mjs`, puis ajouter `--atmosphere` au test Python. Ce fichier temporaire reste hors livraison. Les tests de tablier et de tunnel contrôlent la géométrie et les masques. La circulation sur les ouvrages du jeu reste à vérifier lors de l’intégration.
