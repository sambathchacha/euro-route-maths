/* Euro-Route Maths — réseau autoroutier européen (graphe), drapeaux, véhicules.
 * Script classique (pas de module) pour fonctionner en file:// sans serveur.
 * Les coordonnées x / y des villes sont en POURCENTAGE de la carte (0–100). */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  /* Cadre géographique de la carte (projection équirectangulaire simple). */
  const BOUNDS = { lonMin: -6.5, lonMax: 19.5, latMin: 38.5, latMax: 54.5 };
  /* Rapport largeur / hauteur de la carte (≈ cos(46°) × 26° / 16°). */
  const MAP_RATIO = 1.1;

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
    ES: { dir: 'h', colors: ['#aa151b', '#f1bf00', '#f1bf00', '#aa151b'] }
  };

  /* Limitation sur autoroute par pays. advisory = vitesse seulement conseillée
   * (Allemagne : panneau carré bleu, pas de cercle rouge). */
  const SPEED = {
    FR: { speed: 130 }, BE: { speed: 120 }, NL: { speed: 100 }, DE: { speed: 130, advisory: true },
    CZ: { speed: 130 }, AT: { speed: 130 }, CH: { speed: 120 }, IT: { speed: 130 }, ES: { speed: 120 }
  };

  /* label : côté où écrire le nom de la ville sur la carte. */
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
      fact: 'Le kilomètre zéro des routes espagnoles !' }
  ].map((c) => Object.assign(c, toPct(c.lon, c.lat)));

  /* Liaisons autoroutières réelles (dans les deux sens).
   * roads = numéros nationaux (cartouche rouge), euro = itinéraires européens (cartouche vert).
   * bend = courbure du tracé sur la carte (-1 à 1), purement visuelle. */
  const ROUTES = [
    { a: 'paris', b: 'bruxelles', roads: ['A1'], euro: ['E15', 'E19'], km: 310, bend: 0.12 },
    { a: 'bruxelles', b: 'amsterdam', roads: ['A12'], euro: ['E19'], km: 210, bend: -0.15 },
    { a: 'amsterdam', b: 'berlin', roads: ['A1', 'A2'], euro: ['E30'], km: 655, bend: 0.08 },
    { a: 'paris', b: 'strasbourg', roads: ['A4'], euro: ['E50'], km: 490, bend: -0.1 },
    { a: 'bruxelles', b: 'strasbourg', roads: ['A4'], euro: ['E411', 'E25'], km: 430, bend: -0.12 },
    { a: 'paris', b: 'lyon', roads: ['A6'], euro: ['E15'], km: 465, bend: -0.12 },
    { a: 'strasbourg', b: 'berlin', roads: ['A5', 'A2'], euro: ['E35'], km: 760, bend: -0.1 },
    { a: 'strasbourg', b: 'zurich', roads: ['A35', 'A3'], euro: ['E25'], km: 220, bend: -0.2 },
    { a: 'berlin', b: 'prague', roads: ['A13', 'D8'], euro: ['E55'], km: 350, bend: 0.15 },
    { a: 'prague', b: 'vienne', roads: ['D1'], euro: ['E50', 'E461'], km: 335, bend: -0.12 },
    { a: 'zurich', b: 'vienne', roads: ['A1'], euro: ['E60'], km: 750, bend: -0.08 },
    { a: 'zurich', b: 'milan', roads: ['A2'], euro: ['E35'], km: 280, bend: 0.15 },
    { a: 'lyon', b: 'milan', roads: ['A43'], euro: ['E70'], km: 440, bend: -0.12 },
    { a: 'milan', b: 'vienne', roads: ['A4', 'A23'], euro: ['E55'], km: 870, bend: 0.12 },
    { a: 'lyon', b: 'barcelone', roads: ['A7', 'A9'], euro: ['E15'], km: 640, bend: 0.15 },
    { a: 'barcelone', b: 'madrid', roads: ['A-2'], euro: ['E90'], km: 620, bend: -0.12 }
  ];

  /* Contours stylisés (lon, lat) : continent, Grande-Bretagne, Corse, Sardaigne, Baléares. */
  const LAND_LONLAT = [
    [[-6.5, 43.5], [-1.8, 43.4], [-1.2, 46.2], [-2.2, 47.2], [-4.6, 48.4], [-1.6, 48.7], [0.2, 49.5], [1.6, 50.1],
      [2.5, 51.1], [3.4, 51.4], [4.2, 52.0], [4.7, 52.9], [5.1, 53.4], [6.9, 53.5], [8.6, 53.9], [8.6, 54.5],
      [9.9, 54.5], [10.9, 54.0], [12.4, 54.4], [13.8, 54.1], [14.3, 53.9], [16.5, 54.5], [19.5, 54.5],
      [19.5, 41.8], [18.5, 42.4], [17.0, 43.2], [15.9, 43.7], [15.0, 44.5], [14.4, 45.1], [13.6, 45.6],
      [12.4, 45.4], [12.3, 44.5], [13.5, 43.6], [14.4, 42.3], [16.1, 41.4], [17.5, 40.6], [18.5, 40.1],
      [17.2, 40.4], [16.6, 39.6], [16.1, 38.9], [15.7, 38.5], [15.6, 40.0], [14.3, 40.8], [12.5, 41.7],
      [11.0, 42.5], [10.3, 43.5], [9.8, 44.1], [8.8, 44.4], [7.5, 43.8], [6.0, 43.1], [4.8, 43.4],
      [3.5, 43.3], [3.1, 42.4], [3.2, 41.9], [2.2, 41.3], [0.9, 41.0], [0.0, 39.9], [-0.3, 39.4],
      [0.2, 38.7], [-0.3, 38.5], [-6.5, 38.5]],
    [[-5.7, 50.0], [-3.0, 50.6], [0.0, 50.8], [1.4, 51.2], [1.7, 52.6], [0.3, 53.4], [-0.2, 54.5], [-3.2, 54.5],
      [-3.0, 53.3], [-4.6, 53.3], [-4.0, 52.2], [-5.2, 51.7], [-3.0, 51.2], [-4.2, 51.1]],
    [[9.4, 43.0], [9.6, 42.2], [9.2, 41.4], [8.6, 41.9], [8.7, 42.6]],
    [[8.4, 41.1], [9.6, 41.0], [9.7, 39.2], [8.9, 38.9], [8.4, 39.5]],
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
