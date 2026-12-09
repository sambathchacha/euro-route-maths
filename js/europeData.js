/* Euro-Route Maths — données du voyage (villes, autoroutes, badges, véhicules).
 * Script classique (pas de module) pour fonctionner en file:// sans serveur. */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  /* Drapeaux dessinés en CSS : bandes 'v' (verticales) ou 'h' (horizontales). */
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

  /* lon/lat réels → projetés sur la carte (viewBox 0 0 920 760). */
  function project(lon, lat) {
    return { x: Math.round((lon + 5) * 40), y: Math.round((54 - lat) * 55) };
  }

  const CITIES = [
    { id: 'paris', name: 'Paris', country: 'France', code: 'FR', lon: 2.35, lat: 48.86,
      fact: 'La tour Eiffel brille la nuit !' },
    { id: 'bruxelles', name: 'Bruxelles', country: 'Belgique', code: 'BE', lon: 4.35, lat: 50.85,
      fact: 'Ici, on adore les frites et le chocolat !' },
    { id: 'amsterdam', name: 'Amsterdam', country: 'Pays-Bas', code: 'NL', lon: 4.9, lat: 52.37,
      fact: 'Plein de vélos et de canaux !' },
    { id: 'berlin', name: 'Berlin', country: 'Allemagne', code: 'DE', lon: 13.4, lat: 52.52,
      fact: 'La porte de Brandebourg est géante !' },
    { id: 'prague', name: 'Prague', country: 'Tchéquie', code: 'CZ', lon: 14.42, lat: 50.08,
      fact: 'Un pont avec trente statues !' },
    { id: 'vienne', name: 'Vienne', country: 'Autriche', code: 'AT', lon: 16.37, lat: 48.21,
      fact: 'La ville de la musique et des valses !' },
    { id: 'zurich', name: 'Zurich', country: 'Suisse', code: 'CH', lon: 8.54, lat: 47.37,
      fact: 'Un grand lac et des montagnes !' },
    { id: 'milan', name: 'Milan', country: 'Italie', code: 'IT', lon: 9.19, lat: 45.46,
      fact: 'Pays des voitures de course rouges !' },
    { id: 'barcelone', name: 'Barcelone', country: 'Espagne', code: 'ES', lon: 2.17, lat: 41.39,
      fact: 'Une église pas encore finie !' },
    { id: 'madrid', name: 'Madrid', country: 'Espagne', code: 'ES', lon: -3.7, lat: 40.42,
      fact: 'Le kilomètre zéro des routes espagnoles !' }
  ].map((c) => Object.assign(c, project(c.lon, c.lat)));

  /* Tronçon i : de CITIES[i] à CITIES[i+1].
   * road = numéro national (cartouche rouge), euro = itinéraires européens (cartouche vert).
   * speed = limitation sur autoroute du pays de départ ; advisory = vitesse conseillée
   * (Allemagne : panneau carré bleu, pas de cercle rouge). */
  const LEGS = [
    { road: 'A1', euro: ['E15', 'E19'], km: 310, speed: 130 },
    { road: 'A12', euro: ['E19'], km: 210, speed: 120 },
    { road: 'A1', euro: ['E30'], km: 655, speed: 100 },
    { road: 'A13', euro: ['E55'], km: 350, speed: 130, advisory: true },
    { road: 'D1', euro: ['E50', 'E461'], km: 335, speed: 130 },
    { road: 'A1', euro: ['E60'], km: 750, speed: 130 },
    { road: 'A2', euro: ['E35'], km: 280, speed: 120 },
    { road: 'A7', euro: ['E80', 'E15'], km: 980, speed: 130 },
    { road: 'A-2', euro: ['E90'], km: 620, speed: 120 }
  ];

  /* 8 véhicules. unlock = nombre total d'étoiles GAGNÉES (on ne dépense jamais d'étoiles). */
  const VEHICLES = [
    { id: 'citadine', name: 'Citadine', kind: 'car', color: '#e63946', unlock: 0 },
    { id: 'taxi', name: 'Taxi', kind: 'taxi', color: '#ffd60a', unlock: 4 },
    { id: 'course', name: 'Voiture de course', kind: 'race', color: '#2a9d8f', unlock: 8 },
    { id: 'police', name: 'Police', kind: 'police', color: '#1d3557', unlock: 12 },
    { id: 'pompiers', name: 'Pompiers', kind: 'fire', color: '#d62828', unlock: 18 },
    { id: 'bus', name: 'Bus', kind: 'bus', color: '#f4a261', unlock: 25 },
    { id: 'campingcar', name: 'Camping-car', kind: 'camper', color: '#f1faee', unlock: 32 },
    { id: 'poidslourd', name: 'Poids lourd', kind: 'truck', color: '#457b9d', unlock: 40 }
  ];

  ERM.Data = { FLAGS, CITIES, LEGS, VEHICLES };
})();
