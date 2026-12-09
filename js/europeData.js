/* Euro-Route Maths — réseau autoroutier européen (graphe), drapeaux, véhicules.
 * Script classique (pas de module) pour fonctionner en file:// sans serveur.
 * Les coordonnées x / y des villes sont en POURCENTAGE de la carte (0–100). */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  /* Cadre géographique de la carte (projection équirectangulaire simple). */
  const BOUNDS = { lonMin: -10.2, lonMax: 25, latMin: 36.6, latMax: 56.6 };
  /* Rapport largeur / hauteur de la carte (≈ cos(47°) × 35,2° / 20°). */
  const MAP_RATIO = 1.2;

  function toPct(lon, lat) {
    return {
      x: +(((lon - BOUNDS.lonMin) / (BOUNDS.lonMax - BOUNDS.lonMin)) * 100).toFixed(1),
      y: +(((BOUNDS.latMax - lat) / (BOUNDS.latMax - BOUNDS.latMin)) * 100).toFixed(1)
    };
  }

  /* Drapeaux dessinés en SVG : bandes 'v' (verticales) ou 'h' (horizontales). */
  const FLAGS = {
    FR: { dir: 'v', colors: ['#0055a4', '#ffffff', '#ef4135'] },
    BE: { dir: 'v', colors: ['#000000', '#fdda24', '#ef3340'] },
    NL: { dir: 'h', colors: ['#ae1c28', '#ffffff', '#21468b'] },
    DE: { dir: 'h', colors: ['#000000', '#dd0000', '#ffce00'] },
    CZ: { dir: 'h', colors: ['#ffffff', '#d7141a'], triangle: '#11457e' },
    AT: { dir: 'h', colors: ['#ed2939', '#ffffff', '#ed2939'] },
    CH: { special: 'swiss' },
    IT: { dir: 'v', colors: ['#009246', '#ffffff', '#ce2b37'] },
    ES: { dir: 'h', colors: ['#aa151b', '#f1bf00', '#f1bf00', '#aa151b'] },
    GB: { special: 'uk' },
    PT: { special: 'portugal' },
    DK: { special: 'nordic', bg: '#c8102e', cross: '#ffffff' },
    PL: { dir: 'h', colors: ['#ffffff', '#dc143c'] },
    HU: { dir: 'h', colors: ['#ce2939', '#ffffff', '#477050'] },
    GR: { special: 'greece' }
  };

  /* Limitation sur autoroute par pays. advisory = vitesse seulement conseillée
   * (Allemagne : panneau carré bleu, pas de cercle rouge). */
  const SPEED = {
    FR: { speed: 130 }, BE: { speed: 120 }, NL: { speed: 100 }, DE: { speed: 130, advisory: true },
    CZ: { speed: 130 }, AT: { speed: 130 }, CH: { speed: 120 }, IT: { speed: 130 }, ES: { speed: 120 },
    GB: { speed: 70, unit: 'mph' }, PT: { speed: 120 }, DK: { speed: 130 }, PL: { speed: 140 }, HU: { speed: 130 }, GR: { speed: 130 }
  };

  /* label : côté préféré pour écrire le nom de la ville sur la carte.
   * IMPORTANT : ne jamais réordonner ni retirer de ville, ajouter seulement à la fin —
   * l'ordre sert aux codes de sauvegarde (les 12 premières = anciens codes à 6 caractères). */
  const CITIES = [
    { id: 'paris', name: 'Paris', country: 'France', code: 'FR', lon: 2.35, lat: 48.86, label: 'left',
      fact: 'La tour Eiffel brille la nuit !' },
    { id: 'bruxelles', name: 'Bruxelles', country: 'Belgique', code: 'BE', lon: 4.35, lat: 50.85, label: 'left',
      fact: 'Ici, on adore les frites et le chocolat !' },
    { id: 'amsterdam', name: 'Amsterdam', country: 'Pays-Bas', code: 'NL', lon: 4.9, lat: 52.37, label: 'above',
      fact: 'Plein de vélos et de canaux !' },
    { id: 'strasbourg', name: 'Strasbourg', country: 'France', code: 'FR', lon: 7.75, lat: 48.58, label: 'above',
      fact: 'Une cathédrale toute rose !' },
    { id: 'berlin', name: 'Berlin', country: 'Allemagne', code: 'DE', lon: 13.4, lat: 52.52, label: 'above',
      fact: 'La porte de Brandebourg est géante !' },
    { id: 'prague', name: 'Prague', country: 'Tchéquie', code: 'CZ', lon: 14.42, lat: 50.08, label: 'right',
      fact: 'Un pont avec trente statues !' },
    { id: 'vienne', name: 'Vienne', country: 'Autriche', code: 'AT', lon: 16.37, lat: 48.21, label: 'below',
      fact: 'La ville de la musique et des valses !' },
    { id: 'zurich', name: 'Zurich', country: 'Suisse', code: 'CH', lon: 8.54, lat: 47.37, label: 'right',
      fact: 'Un grand lac et des montagnes !' },
    { id: 'milan', name: 'Milan', country: 'Italie', code: 'IT', lon: 9.19, lat: 45.46, label: 'right',
      fact: 'Pays des voitures de course rouges !' },
    { id: 'lyon', name: 'Lyon', country: 'France', code: 'FR', lon: 4.84, lat: 45.76, label: 'left',
      fact: 'Deux rivières se rejoignent ici !' },
    { id: 'barcelone', name: 'Barcelone', country: 'Espagne', code: 'ES', lon: 2.17, lat: 41.39, label: 'right',
      fact: 'Une église pas encore finie !' },
    { id: 'madrid', name: 'Madrid', country: 'Espagne', code: 'ES', lon: -3.7, lat: 40.42, label: 'above',
      fact: 'Le kilomètre zéro des routes espagnoles !' },
    { id: 'londres', name: 'Londres', country: 'Royaume-Uni', code: 'GB', lon: -0.13, lat: 51.51, label: 'left',
      fact: 'Ici, les voitures roulent à gauche !' },
    { id: 'lisbonne', name: 'Lisbonne', country: 'Portugal', code: 'PT', lon: -9.14, lat: 38.72, label: 'above',
      fact: 'Des tramways jaunes montent les collines !' },
    { id: 'bordeaux', name: 'Bordeaux', country: 'France', code: 'FR', lon: -0.58, lat: 44.84, label: 'left',
      fact: 'Un grand miroir d\u2019eau sur les quais !' },
    { id: 'marseille', name: 'Marseille', country: 'France', code: 'FR', lon: 5.37, lat: 43.3, label: 'below',
      fact: 'Le plus vieux port de France !' },
    { id: 'geneve', name: 'Genève', country: 'Suisse', code: 'CH', lon: 6.14, lat: 46.2, label: 'below',
      fact: 'Un jet d\u2019eau haut comme un immeuble !' },
    { id: 'rome', name: 'Rome', country: 'Italie', code: 'IT', lon: 12.5, lat: 41.9, label: 'left',
      fact: 'Le Colisée a presque 2000 ans !' },
    { id: 'naples', name: 'Naples', country: 'Italie', code: 'IT', lon: 14.27, lat: 40.85, label: 'right',
      fact: 'La ville où la pizza est née !' },
    { id: 'munich', name: 'Munich', country: 'Allemagne', code: 'DE', lon: 11.58, lat: 48.14, label: 'below',
      fact: 'La maison des voitures BMW !' },
    { id: 'francfort', name: 'Francfort', country: 'Allemagne', code: 'DE', lon: 8.68, lat: 50.11, label: 'right',
      fact: 'Des tours de verre très hautes !' },
    { id: 'hambourg', name: 'Hambourg', country: 'Allemagne', code: 'DE', lon: 9.99, lat: 53.55, label: 'left',
      fact: 'Un port géant plein de bateaux !' },
    { id: 'copenhague', name: 'Copenhague', country: 'Danemark', code: 'DK', lon: 12.57, lat: 55.68, label: 'right',
      fact: 'La statue de la Petite Sirène !' },
    { id: 'varsovie', name: 'Varsovie', country: 'Pologne', code: 'PL', lon: 21.01, lat: 52.23, label: 'above',
      fact: 'Une vieille ville toute colorée !' },
    { id: 'budapest', name: 'Budapest', country: 'Hongrie', code: 'HU', lon: 19.04, lat: 47.5, label: 'right',
      fact: 'Le Danube coupe la ville en deux !' },
    { id: 'athenes', name: 'Athènes', country: 'Grèce', code: 'GR', lon: 23.73, lat: 37.98, label: 'left',
      fact: 'Un temple très ancien sur la colline !' }
  ].map((c) => Object.assign(c, toPct(c.lon, c.lat)));

  /* Liaisons autoroutières réelles (dans les deux sens).
   * roads = numéros nationaux (cartouche rouge), euro = itinéraires européens (cartouche vert).
   * bend = courbure du tracé sur la carte (-1 à 1), purement visuelle. */
  const ROUTES = [
    { a: 'paris', b: 'bruxelles', roads: ['A1'], euro: ['E15', 'E19'], km: 310, bend: 0.12 },
    { a: 'bruxelles', b: 'amsterdam', roads: ['A12'], euro: ['E19'], km: 210, bend: -0.15 },
    { a: 'bruxelles', b: 'strasbourg', roads: ['A4'], euro: ['E411', 'E25'], km: 430, bend: -0.12 },
    { a: 'paris', b: 'lyon', roads: ['A6'], euro: ['E15'], km: 465, bend: -0.12 },
    { a: 'strasbourg', b: 'zurich', roads: ['A35', 'A3'], euro: ['E25'], km: 220, bend: -0.2 },
    { a: 'berlin', b: 'prague', roads: ['A13', 'D8'], euro: ['E55'], km: 350, bend: 0.15 },
    { a: 'prague', b: 'vienne', roads: ['D1'], euro: ['E50', 'E461'], km: 335, bend: -0.12 },
    { a: 'zurich', b: 'milan', roads: ['A2'], euro: ['E35'], km: 280, bend: 0.15 },
    { a: 'milan', b: 'vienne', roads: ['A4', 'A23'], euro: ['E55'], km: 870, bend: 0.12 },
    { a: 'barcelone', b: 'madrid', roads: ['A-2'], euro: ['E90'], km: 620, bend: -0.12 },
    // Tunnel sous la Manche : la voiture monte dans la navette Eurotunnel entre Calais et Folkestone.
    { a: 'paris', b: 'londres', roads: ['A16', 'M20'], euro: ['E15'], km: 460, bend: 0.1, tunnel: 'Eurotunnel' },
    { a: 'bruxelles', b: 'londres', roads: ['A10', 'M20'], euro: ['E40'], km: 370, bend: -0.12, tunnel: 'Eurotunnel' },
    { a: 'paris', b: 'bordeaux', roads: ['A10'], euro: ['E5'], km: 585, bend: 0.1 },
    { a: 'bordeaux', b: 'madrid', roads: ['A63', 'A-1'], euro: ['E5'], km: 690, bend: 0.1 },
    { a: 'bordeaux', b: 'lyon', roads: ['A89'], euro: ['E70'], km: 550, bend: -0.1 },
    { a: 'lisbonne', b: 'madrid', roads: ['A6', 'A-5'], euro: ['E90'], km: 625, bend: -0.1 },
    { a: 'lyon', b: 'marseille', roads: ['A7'], euro: ['E15'], km: 315, bend: 0.12 },
    { a: 'marseille', b: 'barcelone', roads: ['A9', 'AP-7'], euro: ['E15'], km: 510, bend: -0.12 },
    { a: 'lyon', b: 'geneve', roads: ['A42', 'A40'], euro: ['E62'], km: 150, bend: -0.2 },
    { a: 'geneve', b: 'milan', roads: ['A40', 'A5'], euro: ['E25'], km: 330, bend: 0.2 },
    { a: 'geneve', b: 'zurich', roads: ['A1'], euro: ['E62', 'E25'], km: 280, bend: -0.12 },
    { a: 'strasbourg', b: 'francfort', roads: ['A5'], euro: ['E35'], km: 220, bend: 0.15 },
    { a: 'strasbourg', b: 'munich', roads: ['A8'], euro: ['E52'], km: 360, bend: -0.1 },
    { a: 'amsterdam', b: 'francfort', roads: ['A12', 'A3'], euro: ['E35'], km: 440, bend: -0.1 },
    { a: 'amsterdam', b: 'hambourg', roads: ['A1'], euro: ['E22'], km: 460, bend: -0.1 },
    { a: 'francfort', b: 'hambourg', roads: ['A7'], euro: ['E45'], km: 490, bend: 0.1 },
    { a: 'francfort', b: 'munich', roads: ['A3', 'A9'], euro: ['E45'], km: 390, bend: 0.12 },
    { a: 'hambourg', b: 'copenhague', roads: ['A7', 'E20'], euro: ['E45'], km: 470, bend: -0.15 },
    { a: 'hambourg', b: 'berlin', roads: ['A24'], euro: ['E26'], km: 290, bend: -0.1 },
    { a: 'berlin', b: 'varsovie', roads: ['A12', 'A2'], euro: ['E30'], km: 575, bend: 0.1 },
    { a: 'prague', b: 'varsovie', roads: ['D11', 'S8'], euro: ['E67'], km: 630, bend: -0.1 },
    { a: 'zurich', b: 'munich', roads: ['A96'], euro: ['E54'], km: 310, bend: 0.12 },
    { a: 'munich', b: 'vienne', roads: ['A8', 'A1'], euro: ['E60'], km: 435, bend: -0.1 },
    { a: 'vienne', b: 'budapest', roads: ['M1'], euro: ['E60'], km: 245, bend: 0.12 },
    { a: 'varsovie', b: 'budapest', roads: ['S7', 'M3'], euro: ['E77'], km: 850, bend: 0.1 },
    { a: 'budapest', b: 'athenes', roads: ['M5', 'A1'], euro: ['E75'], km: 1500, bend: 0.1 },
    { a: 'milan', b: 'rome', roads: ['A1'], euro: ['E35'], km: 575, bend: 0.12 },
    { a: 'rome', b: 'naples', roads: ['A1'], euro: ['E45'], km: 225, bend: -0.15 }
  ];

  /* Contours stylisés (lon, lat). */
  const LAND_LONLAT = [
    // Continent : Péninsule ibérique → Méditerranée → Italie → Balkans/Grèce → est → Baltique → Danemark → mer du Nord → Atlantique.
    [[-9.3, 43.1], [-8.8, 41.9], [-8.7, 40.6], [-9.4, 39.3], [-9.5, 38.7], [-8.8, 38.5], [-8.8, 37.9], [-9.0, 37.0],
      [-7.4, 37.2], [-6.3, 36.8], [-5.6, 36.0], [-4.4, 36.7], [-2.1, 36.7], [-0.7, 37.6], [0.2, 38.7], [-0.3, 39.4],
      [0.0, 39.9], [0.9, 41.0], [2.2, 41.3], [3.2, 41.9], [3.1, 42.4], [3.5, 43.3], [4.8, 43.4], [6.0, 43.1],
      [7.5, 43.8], [8.8, 44.4], [9.8, 44.1], [10.3, 43.5], [11.0, 42.5], [12.5, 41.7], [14.3, 40.8], [15.6, 40.0],
      [15.6, 38.1], [16.1, 38.9], [16.6, 39.6], [17.2, 40.4], [18.5, 40.1], [17.5, 40.6], [16.1, 41.4], [14.4, 42.3],
      [13.5, 43.6], [12.3, 44.5], [12.4, 45.4], [13.6, 45.6], [14.4, 45.1], [15.0, 44.5], [15.9, 43.7], [17.0, 43.2],
      [18.5, 42.4], [19.4, 41.8], [19.4, 40.6], [20.2, 39.6], [20.9, 38.8], [21.1, 38.3], [21.6, 37.0], [22.5, 36.4],
      [23.2, 36.5], [22.8, 37.5], [24.0, 37.7], [24.0, 38.2], [23.0, 39.0], [22.9, 39.4], [22.6, 40.3], [22.9, 40.6],
      [23.8, 40.7], [25.5, 40.9], [25.5, 57.0], [21.0, 57.0], [21.1, 55.7], [21.2, 55.2], [20.0, 54.9], [19.6, 54.4],
      [18.7, 54.4], [18.5, 54.8], [17.0, 54.7], [16.0, 54.3], [14.3, 53.9], [13.8, 54.1], [12.4, 54.4], [10.9, 54.0],
      [10.1, 54.4], [9.9, 54.8], [9.6, 55.5], [10.2, 56.0], [10.9, 56.4], [10.5, 57.0], [8.1, 57.0], [8.1, 55.5],
      [8.6, 54.9], [8.9, 53.9], [8.0, 53.6], [6.9, 53.5], [5.1, 53.4], [4.7, 52.9], [4.2, 52.0], [3.4, 51.4],
      [2.5, 51.1], [1.6, 50.1], [0.2, 49.5], [-1.3, 49.7], [-1.6, 48.7], [-4.6, 48.4], [-2.2, 47.2], [-1.2, 46.2],
      [-1.8, 43.4], [-8.0, 43.7]],
    // Grande-Bretagne
    [[-5.7, 50.0], [-3.0, 50.6], [0.0, 50.8], [1.4, 51.2], [1.7, 52.6], [0.3, 53.4], [-0.2, 54.5], [-1.5, 55.6],
      [-2.1, 56.0], [-2.6, 57.0], [-5.6, 57.0], [-5.5, 55.4], [-4.9, 54.8], [-3.2, 54.9], [-3.0, 53.3], [-4.6, 53.3],
      [-4.0, 52.2], [-5.2, 51.7], [-3.0, 51.2], [-4.2, 51.1]],
    // Irlande
    [[-6.0, 53.3], [-6.2, 54.0], [-5.5, 54.6], [-6.0, 55.2], [-7.3, 55.4], [-8.5, 54.9], [-8.4, 54.3], [-10.0, 54.2],
      [-9.6, 53.5], [-10.0, 53.4], [-9.3, 52.6], [-10.0, 52.0], [-9.8, 51.6], [-8.0, 51.8], [-6.4, 52.2]],
    // Danemark (Seeland, Fionie) et sud de la Suède
    [[10.9, 55.7], [11.6, 56.0], [12.5, 56.1], [12.75, 55.7], [12.2, 55.2], [11.3, 55.2]],
    [[9.7, 55.5], [10.3, 55.6], [10.7, 55.2], [10.2, 55.0], [9.8, 55.2]],
    [[12.8, 57.0], [12.9, 55.9], [12.9, 55.4], [14.2, 55.4], [14.4, 56.0], [15.9, 56.1], [16.5, 56.3], [16.6, 57.0]],
    // Corse, Sardaigne, Sicile, Baléares
    [[9.4, 43.0], [9.6, 42.2], [9.2, 41.4], [8.6, 41.9], [8.7, 42.6]],
    [[8.4, 41.1], [9.6, 41.0], [9.7, 39.2], [8.9, 38.9], [8.4, 39.5]],
    [[12.4, 38.1], [13.4, 38.2], [15.6, 38.3], [15.1, 37.3], [15.1, 36.7], [14.3, 37.0], [12.5, 37.6]],
    [[2.4, 39.6], [3.1, 39.9], [3.4, 39.5], [2.9, 39.3]]
  ];
  const LAND = LAND_LONLAT.map((poly) => poly.map(([lon, lat]) => toPct(lon, lat)));

  const cityById = (id) => CITIES.find((c) => c.id === id);

  /* Voisins d'une ville : [{ city, route }]. */
  function neighbors(id) {
    return ROUTES.filter((r) => r.a === id || r.b === id)
      .map((r) => ({ city: cityById(r.a === id ? r.b : r.a), route: r }));
  }
  function routeBetween(a, b) {
    return ROUTES.find((r) => (r.a === a && r.b === b) || (r.a === b && r.b === a)) || null;
  }

  /* 8 véhicules. unlock = nombre total d'étoiles GAGNÉES (on ne dépense jamais d'étoiles).
   * brand = marque affichée sous le véhicule (garage et bandeau du haut). */
  const VEHICLES = [
    { id: 'citadine', name: 'Citadine', brand: 'Renault', kind: 'car', color: '#f4c20d', unlock: 0 },
    { id: 'course', name: 'Voiture de course', brand: 'Ferrari', kind: 'race', color: '#d40000', unlock: 4 },
    { id: 'police', name: 'Voiture de police', brand: 'Peugeot', kind: 'police', color: '#ffffff', unlock: 8 },
    { id: 'pompiers', name: 'Camion de pompiers', brand: 'Iveco', kind: 'fire', color: '#d62828', unlock: 12 },
    { id: 'depanneuse', name: 'Dépanneuse', brand: 'Ford', kind: 'tow', color: '#f77f00', unlock: 18 },
    { id: 'bus', name: 'Bus d\u2019autoroute', brand: 'Mercedes-Benz', kind: 'bus', color: '#2b6cb0', unlock: 25 },
    { id: 'citerne', name: 'Camion-citerne', brand: 'Volvo', kind: 'tanker', color: '#1d3557', unlock: 32 },
    { id: 'poidslourd', name: 'Super Poids Lourd', brand: 'Scania', kind: 'truck', color: '#c1121f', unlock: 40 }
  ];

  ERM.Data = { BOUNDS, MAP_RATIO, FLAGS, SPEED, CITIES, ROUTES, LAND, VEHICLES, cityById, neighbors, routeBetween, toPct };
})();
