/* Euro-Route Maths — réseau autoroutier européen (graphe), drapeaux, véhicules.
 * Script classique (pas de module) pour fonctionner en file:// sans serveur.
 * Les coordonnées x / y des villes sont en POURCENTAGE de la carte (0–100). */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  /* Cadre géographique de la carte (projection équirectangulaire), de Lisbonne à Bucarest et d'Athènes à Oslo. */
  const BOUNDS = { lonMin: -10.0, lonMax: 27.6, latMin: 36.7, latMax: 60.8 };
  /* Rapport largeur / hauteur de la carte (≈ cos(48,5°) × 37,6° / 24,1°). */
  const MAP_RATIO = 1.03;
  /* Légère « loupe » sur l'Europe centrale (zone la plus dense) : chaque axe est étiré autour du centre
   * puis remis à l'échelle. La déformation est monotone : villes, côtes et frontières restent cohérentes. */
  const LOUPE = { lon: 10.5, lat: 48.5, strength: 0.5, width: 0.16 };
  function stretch(u, c) {
    const f = (x) => x + LOUPE.strength * (x - c) * Math.exp(-(((x - c) / LOUPE.width) ** 2));
    return (f(u) - f(0)) / (f(1) - f(0));
  }
  const LOUPE_U = (LOUPE.lon - BOUNDS.lonMin) / (BOUNDS.lonMax - BOUNDS.lonMin);
  const LOUPE_V = (BOUNDS.latMax - LOUPE.lat) / (BOUNDS.latMax - BOUNDS.latMin);

  function toPct(lon, lat) {
    const u = (lon - BOUNDS.lonMin) / (BOUNDS.lonMax - BOUNDS.lonMin);
    const v = (BOUNDS.latMax - lat) / (BOUNDS.latMax - BOUNDS.latMin);
    return { x: +(stretch(u, LOUPE_U) * 100).toFixed(2), y: +(stretch(v, LOUPE_V) * 100).toFixed(2) };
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
    GR: { special: 'greece' },
    NO: { special: 'nordic', bg: '#ba0c2f', cross: '#ffffff', inner: '#00205b' },
    SE: { special: 'nordic', bg: '#006aa7', cross: '#fecc02' },
    IE: { dir: 'v', colors: ['#169b62', '#ffffff', '#ff883e'] },
    HR: { dir: 'h', colors: ['#ff0000', '#ffffff', '#171796'] },
    RS: { dir: 'h', colors: ['#c6363c', '#0c4076', '#ffffff'] },
    RO: { dir: 'v', colors: ['#002b7f', '#fcd116', '#ce1126'] },
    LU: { dir: 'h', colors: ['#ed2939', '#ffffff', '#00a1de'] }
  };

  /* Limitation sur autoroute par pays. advisory = vitesse seulement conseillée
   * (Allemagne : panneau carré bleu, pas de cercle rouge). */
  const SPEED = {
    FR: { speed: 130 }, BE: { speed: 120 }, NL: { speed: 100 }, DE: { speed: 130, advisory: true },
    CZ: { speed: 130 }, AT: { speed: 130 }, CH: { speed: 120 }, IT: { speed: 130 }, ES: { speed: 120 },
    GB: { speed: 70, unit: 'mph' }, PT: { speed: 120 }, DK: { speed: 130 }, PL: { speed: 140 }, HU: { speed: 130 }, GR: { speed: 130 },
    NO: { speed: 110 }, SE: { speed: 120 }, IE: { speed: 120 }, HR: { speed: 130 }, RS: { speed: 130 }, RO: { speed: 130 }, LU: { speed: 130 }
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
    { id: 'copenhague', name: 'Copenhague', country: 'Danemark', code: 'DK', lon: 12.565, lat: 55.676, label: 'right',
      fact: 'La statue de la Petite Sirène !' },
    { id: 'varsovie', name: 'Varsovie', country: 'Pologne', code: 'PL', lon: 21.01, lat: 52.23, label: 'above',
      fact: 'Une vieille ville toute colorée !' },
    { id: 'budapest', name: 'Budapest', country: 'Hongrie', code: 'HU', lon: 19.04, lat: 47.5, label: 'right',
      fact: 'Le Danube coupe la ville en deux !' },
    { id: 'athenes', name: 'Athènes', country: 'Grèce', code: 'GR', lon: 23.73, lat: 37.98, label: 'left',
      fact: 'Un temple très ancien sur la colline !' },
    { id: 'oslo', name: 'Oslo', country: 'Norvège', code: 'NO', lon: 10.75, lat: 59.91, label: 'above',
      fact: 'Ici, presque toutes les voitures neuves sont électriques !' },
    { id: 'stockholm', name: 'Stockholm', country: 'Suède', code: 'SE', lon: 18.07, lat: 59.33, label: 'below',
      fact: 'Une ville construite sur quatorze îles !' },
    { id: 'dublin', name: 'Dublin', country: 'Irlande', code: 'IE', lon: -6.26, lat: 53.35, label: 'below',
      fact: 'Le pays aux mille nuances de vert !' },
    { id: 'edimbourg', name: 'Édimbourg', country: 'Royaume-Uni', code: 'GB', lon: -3.19, lat: 55.95, label: 'right',
      fact: 'Un château perché sur un ancien volcan !' },
    { id: 'porto', name: 'Porto', country: 'Portugal', code: 'PT', lon: -8.61, lat: 41.15, label: 'right',
      fact: 'Des ponts géants au-dessus du fleuve !' },
    { id: 'seville', name: 'Séville', country: 'Espagne', code: 'ES', lon: -5.98, lat: 37.39, label: 'right',
      fact: 'Il y fait très chaud en été !' },
    { id: 'nice', name: 'Nice', country: 'France', code: 'FR', lon: 7.26, lat: 43.7, label: 'below',
      fact: 'Une longue promenade au bord de la mer !' },
    { id: 'palerme', name: 'Palerme', country: 'Italie', code: 'IT', lon: 13.36, lat: 38.12, label: 'below',
      fact: 'Sur la plus grande île de la Méditerranée !' },
    { id: 'zagreb', name: 'Zagreb', country: 'Croatie', code: 'HR', lon: 15.98, lat: 45.81, label: 'below',
      fact: 'Une église au toit de tuiles colorées !' },
    { id: 'belgrade', name: 'Belgrade', country: 'Serbie', code: 'RS', lon: 20.46, lat: 44.79, label: 'right',
      fact: 'Deux grands fleuves se rejoignent ici !' },
    { id: 'bucarest', name: 'Bucarest', country: 'Roumanie', code: 'RO', lon: 26.1, lat: 44.43, label: 'above',
      fact: 'Un des plus grands palais du monde !' },
    // v8 : 38ᵉ ville.
    { id: 'luxembourg', name: 'Luxembourg', country: 'Luxembourg', code: 'LU', lon: 6.13, lat: 49.61, label: 'left',
      fact: 'Un petit pays où le bus est gratuit !' },
    // v10 : 39ᵉ ville. Kehl est à 5 km de Strasbourg : seule la mini-carte la décale (disp) pour que les deux
    // noms restent lisibles, toujours du côté allemand du Rhin.
    { id: 'kehl', name: 'Kehl', country: 'Allemagne', code: 'DE', lon: 7.815, lat: 48.573, disp: [8.75, 48.62], label: 'below',
      fact: 'Une passerelle relie la France à l’Allemagne !' }
  ].map((c) => Object.assign(c, toPct(...(c.disp || [c.lon, c.lat])), c.disp ? { geo: toPct(c.lon, c.lat) } : {}));

  /* Liaisons autoroutières réelles (dans les deux sens).
   * roads = numéros nationaux (cartouche rouge), euro = itinéraires européens (cartouche vert).
   * bend = courbure du tracé sur la carte (-1 à 1), purement visuelle. */
  const ROUTES = [
    { a: 'paris', b: 'bruxelles', roads: ['A1'], euro: ['E15', 'E19'], km: 310, bend: 0.12 },
    { a: 'bruxelles', b: 'amsterdam', roads: ['A12'], euro: ['E19'], km: 210, bend: -0.15 },
    { a: 'bruxelles', b: 'luxembourg', roads: ['A4', 'A6'], euro: ['E411', 'E25'], km: 215, bend: -0.1 },
    { a: 'luxembourg', b: 'strasbourg', roads: ['A31', 'A4'], euro: ['E25'], km: 225, bend: 0.1 },
    { a: 'luxembourg', b: 'francfort', roads: ['A1', 'A64'], euro: ['E44'], km: 250, bend: -0.1 },
    { a: 'paris', b: 'lyon', roads: ['A6'], euro: ['E15'], km: 465, bend: -0.12 },
    { a: 'strasbourg', b: 'zurich', roads: ['A35', 'A3'], euro: ['E25'], km: 220, bend: -0.2 },
    { a: 'berlin', b: 'prague', roads: ['A13', 'D8'], euro: ['E55'], km: 350, bend: 0.15 },
    { a: 'prague', b: 'vienne', roads: ['D1'], euro: ['E50', 'E461'], km: 335, bend: -0.12 },
    { a: 'zurich', b: 'milan', roads: ['A2'], euro: ['E35'], km: 280, bend: 0.15 },
    { a: 'barcelone', b: 'madrid', roads: ['A-2'], euro: ['E90'], km: 620, bend: -0.12 },
    // Tunnel sous la Manche : la voiture monte dans la navette Eurotunnel entre Calais et Folkestone.
    { a: 'paris', b: 'londres', roads: ['A16', 'M20'], euro: ['E15'], km: 460, bend: 0.1, tunnel: 'Eurotunnel' },
    { a: 'bruxelles', b: 'londres', roads: ['A10', 'M20'], euro: ['E40'], km: 370, bend: -0.12, tunnel: 'Eurotunnel' },
    { a: 'paris', b: 'bordeaux', roads: ['A10'], euro: ['E5'], km: 585, bend: 0.1 },
    { a: 'bordeaux', b: 'madrid', roads: ['A63', 'A-1'], euro: ['E5'], km: 690, bend: 0.1 },
    { a: 'bordeaux', b: 'lyon', roads: ['A89'], euro: ['E70'], km: 550, bend: -0.1 },
    { a: 'lyon', b: 'marseille', roads: ['A7'], euro: ['E15'], km: 315, bend: 0.12 },
    { a: 'marseille', b: 'barcelone', roads: ['A9', 'AP-7'], euro: ['E15'], km: 510, bend: -0.12 },
    { a: 'lyon', b: 'geneve', roads: ['A42', 'A40'], euro: ['E62'], km: 150, bend: -0.2 },
    { a: 'geneve', b: 'milan', roads: ['A40', 'A5'], euro: ['E25'], km: 330, bend: 0.2 },
    { a: 'geneve', b: 'zurich', roads: ['A1'], euro: ['E62', 'E25'], km: 280, bend: -0.12 },
    { a: 'strasbourg', b: 'francfort', roads: ['A5'], euro: ['E35'], km: 220, bend: 0.15 },
    { a: 'strasbourg', b: 'kehl', roads: ['B28'], euro: ['E52'], km: 5, bend: 0.1, bridge: 'Pont de l\u2019Europe sur le Rhin' },
    { a: 'kehl', b: 'munich', roads: ['A5', 'A8'], euro: ['E52'], km: 355, bend: -0.1 },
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
    { a: 'milan', b: 'rome', roads: ['A1'], euro: ['E35'], km: 575, bend: 0.12 },
    { a: 'rome', b: 'naples', roads: ['A1'], euro: ['E45'], km: 225, bend: -0.15 },
    // Nouvelles villes (v6). ferry / bridge : passage en bateau ou sur un pont, affiché sur le panneau.
    { a: 'lisbonne', b: 'porto', roads: ['A1'], euro: ['E1'], km: 315, bend: 0.12 },
    { a: 'porto', b: 'madrid', roads: ['A4', 'A-6'], euro: ['E82'], km: 560, bend: -0.1 },
    { a: 'lisbonne', b: 'seville', roads: ['A2', 'A-49'], euro: ['E1'], km: 460, bend: -0.12 },
    { a: 'seville', b: 'madrid', roads: ['A-4'], euro: ['E5'], km: 530, bend: 0.1 },
    { a: 'marseille', b: 'nice', roads: ['A8'], euro: ['E80'], km: 200, bend: -0.15 },
    { a: 'nice', b: 'milan', roads: ['A10', 'A7'], euro: ['E80', 'E62'], km: 315, bend: 0.15 },
    { a: 'naples', b: 'palerme', roads: ['A2', 'A20'], euro: ['E45', 'E90'], km: 720, bend: -0.25, ferry: 'Ferry du détroit de Messine' },
    { a: 'rome', b: 'palerme', roads: ['A12'], euro: ['E80'], km: 480, bend: -0.15, ferry: 'Ferry Civitavecchia–Palerme' },
    { a: 'naples', b: 'athenes', roads: ['A16', 'A8'], euro: ['E842', 'E55'], km: 900, bend: 0.15, ferry: 'Ferry Bari–Patras' },
    { a: 'vienne', b: 'zagreb', roads: ['A2', 'A9'], euro: ['E59'], km: 370, bend: 0.12 },
    { a: 'budapest', b: 'zagreb', roads: ['M7', 'A4'], euro: ['E71'], km: 350, bend: -0.1 },
    { a: 'zagreb', b: 'belgrade', roads: ['A3'], euro: ['E70'], km: 390, bend: 0.1 },
    { a: 'budapest', b: 'belgrade', roads: ['M5', 'A1'], euro: ['E75'], km: 380, bend: 0.1 },
    { a: 'belgrade', b: 'athenes', roads: ['A1'], euro: ['E75'], km: 1080, bend: 0.08 },
    { a: 'belgrade', b: 'bucarest', roads: ['DN6'], euro: ['E70'], km: 600, bend: -0.12 },
    { a: 'bucarest', b: 'athenes', roads: ['DN5', 'A1'], euro: ['E85', 'E79', 'E75'], km: 1190, bend: -0.1 },
    { a: 'londres', b: 'edimbourg', roads: ['A1'], euro: ['E15'], km: 650, bend: 0.1 },
    { a: 'londres', b: 'dublin', roads: ['M1', 'A55'], euro: ['E13', 'E22'], km: 520, bend: -0.12, ferry: 'Ferry Holyhead–Dublin' },
    { a: 'dublin', b: 'edimbourg', roads: ['M1', 'M74'], euro: ['E1', 'E18'], km: 400, bend: -0.15, ferry: 'Ferry Belfast–Cairnryan' },
    { a: 'copenhague', b: 'oslo', roads: [], euro: ['E20', 'E6'], km: 600, bend: -0.12, bridge: 'Pont de l\u2019Øresund' },
    { a: 'copenhague', b: 'stockholm', roads: [], euro: ['E20', 'E4'], km: 650, bend: 0.12, bridge: 'Pont de l\u2019Øresund' },
    { a: 'oslo', b: 'stockholm', roads: [], euro: ['E18'], km: 520, bend: -0.12 }
  ];

  /* Contours stylisés (lon, lat). */
  const LAND_LONLAT = [
    // 0 Continent : Ibérie → Méditerranée → Italie → Balkans/Grèce → Turquie d'Europe → mer Noire → bord est
    //   → golfe de Finlande → pays baltes → Baltique → Danemark → mer du Nord → Atlantique.
    [[-9.3, 43.1], [-8.8, 41.9], [-8.7, 40.6], [-9.4, 39.3], [-9.5, 38.7], [-8.8, 38.5], [-8.8, 37.9], [-9.0, 37.0],
      [-7.4, 37.2], [-6.3, 36.8], [-5.6, 36.0], [-4.4, 36.7], [-2.1, 36.7], [-0.7, 37.6], [0.2, 38.7], [-0.3, 39.4],
      [0.0, 39.9], [0.9, 41.0], [2.2, 41.3], [3.2, 41.9], [3.1, 42.4], [3.5, 43.3], [4.8, 43.4], [6.0, 43.1], [7.2, 43.62],
      [7.5, 43.8], [8.8, 44.4], [9.8, 44.1], [10.3, 43.5], [11.0, 42.5], [12.5, 41.7], [14.3, 40.8], [15.6, 40.0],
      [15.6, 38.1], [16.1, 38.9], [16.6, 39.6], [17.2, 40.4], [18.5, 40.1], [17.5, 40.6], [16.1, 41.4], [14.4, 42.3],
      [13.5, 43.6], [12.3, 44.5], [12.4, 45.4], [13.6, 45.6], [14.4, 45.1], [15.0, 44.5], [15.9, 43.7], [17.0, 43.2],
      [18.5, 42.4], [19.4, 41.8], [19.4, 40.6], [20.2, 39.6], [20.9, 38.8], [21.1, 38.3], [21.6, 37.0], [22.5, 36.4],
      [23.2, 36.5], [22.8, 37.5], [24.0, 37.7], [24.0, 38.2], [23.0, 39.0], [22.9, 39.4], [22.6, 40.3], [22.9, 40.6],
      [23.8, 40.7], [24.9, 40.95], [26.04, 40.73], [26.2, 40.05], [26.6, 40.4], [27.5, 40.95], [28.6, 41.0], [28.9, 41.1],
      [28.3, 41.5], [28.0, 41.98], [27.6, 42.4], [27.9, 43.2], [28.6, 43.75], [28.7, 44.3], [29.6, 45.2], [29.6, 59.6],
      [28.0, 59.45], [26.0, 59.6], [24.5, 59.5], [23.4, 59.25], [23.5, 58.5], [24.3, 58.3], [24.3, 57.87], [24.4, 57.2],
      [24.1, 57.0], [23.2, 57.0], [22.6, 57.75], [21.4, 57.3], [21.0, 56.5], [21.05, 56.07], [21.1, 55.7], [21.2, 55.2],
      [20.0, 54.9], [19.6, 54.4], [18.7, 54.4], [18.5, 54.8], [17.0, 54.7], [16.0, 54.3], [14.3, 53.9], [13.8, 54.1],
      [12.4, 54.4], [10.9, 54.0], [10.1, 54.4], [9.9, 54.8], [9.6, 55.5], [10.2, 56.0], [10.9, 56.4], [10.3, 56.9],
      [10.6, 57.75], [9.9, 57.6], [8.6, 57.1], [8.1, 56.8], [8.1, 55.5], [8.6, 54.9], [8.9, 53.9], [8.0, 53.6], [6.9, 53.5],
      [5.1, 53.4], [4.7, 52.9], [4.2, 52.0], [3.4, 51.4], [2.5, 51.1], [1.6, 50.1], [0.2, 49.5], [-1.3, 49.7], [-1.6, 48.7],
      [-4.6, 48.4], [-2.2, 47.2], [-1.2, 46.2], [-1.8, 43.4], [-8.0, 43.7]],
    // 1 Grande-Bretagne (avec l'Écosse)
    [[-5.7, 50.0], [-3.0, 50.6], [0.0, 50.8], [1.4, 51.2], [1.7, 52.6], [0.3, 53.4], [-0.2, 54.5], [-1.5, 55.6],
      [-2.1, 55.95], [-3.3, 56.05], [-2.6, 56.3], [-2.2, 56.9], [-1.8, 57.6], [-3.3, 57.7], [-3.1, 58.6], [-5.0, 58.6],
      [-5.3, 57.8], [-5.8, 57.3], [-5.6, 56.5], [-5.5, 55.4], [-4.9, 54.8], [-3.2, 54.9], [-3.0, 53.3], [-4.6, 53.3],
      [-4.0, 52.2], [-5.2, 51.7], [-3.0, 51.2], [-4.2, 51.1]],
    // 2 Irlande
    [[-6.0, 53.3], [-6.2, 54.0], [-5.5, 54.6], [-6.0, 55.2], [-7.3, 55.4], [-8.5, 54.9], [-8.4, 54.3], [-10.0, 54.2],
      [-9.6, 53.5], [-10.0, 53.4], [-9.3, 52.6], [-10.0, 52.0], [-9.8, 51.6], [-8.0, 51.8], [-6.4, 52.2]],
    // 3 Seeland, 4 Fionie (Danemark)
    [[10.9, 55.7], [11.6, 56.0], [12.5, 56.1], [12.75, 55.7], [12.2, 55.2], [11.3, 55.2]],
    [[9.7, 55.5], [10.3, 55.6], [10.7, 55.2], [10.2, 55.0], [9.8, 55.2]],
    // 5 Scandinavie (Norvège + Suède)
    [[5.0, 61.6], [4.9, 60.5], [5.5, 59.3], [5.6, 58.8], [6.6, 58.1], [7.5, 58.0], [8.3, 58.15], [9.5, 58.9], [10.0, 59.05],
      [10.5, 59.6], [10.65, 59.82], [10.85, 59.75], [10.9, 59.2], [11.2, 59.0], [11.2, 58.4], [11.9, 57.7], [12.5, 56.9],
      [12.8, 56.5], [12.9, 55.9], [12.9, 55.4], [14.2, 55.4], [14.4, 56.0], [15.9, 56.1], [16.5, 56.3], [16.6, 57.5],
      [16.7, 58.4], [17.8, 58.9], [18.5, 59.3], [18.9, 59.8], [18.3, 60.3], [17.3, 60.7], [17.2, 61.6]],
    // 6 Corse, 7 Sardaigne, 8 Sicile, 9 Baléares
    [[9.4, 43.0], [9.6, 42.2], [9.2, 41.4], [8.6, 41.9], [8.7, 42.6]],
    [[8.4, 41.1], [9.6, 41.0], [9.7, 39.2], [8.9, 38.9], [8.4, 39.5]],
    [[12.4, 38.1], [13.4, 38.2], [15.6, 38.3], [15.1, 37.3], [15.1, 36.7], [14.3, 37.0], [12.5, 37.6]],
    [[2.4, 39.6], [3.1, 39.9], [3.4, 39.5], [2.9, 39.3]],
    // 10 Finlande (sud), 11 Anatolie (côte ouest de la Turquie)
    [[21.3, 61.6], [21.4, 60.9], [21.5, 60.6], [22.5, 60.0], [23.0, 59.85], [25.0, 60.2], [26.5, 60.4], [28.0, 60.5],
      [29.6, 60.6], [29.6, 61.6]],
    [[26.4, 40.25], [26.1, 40.0], [26.6, 39.5], [27.0, 39.0], [26.4, 38.6], [26.3, 38.3], [27.0, 38.0], [27.3, 37.4],
      [27.6, 37.0], [28.0, 36.7], [29.6, 36.4], [29.6, 40.9], [29.0, 40.95], [28.0, 40.4], [27.5, 40.35], [26.7, 40.4]]
  ];
  const LAND = LAND_LONLAT.map((poly) => poly.map(([lon, lat]) => toPct(lon, lat)));

  /* ---------- Frontières nationales (lon, lat), très simplifiées ----------
   * Chaque frontière terrestre est un segment PARTAGÉ par les deux pays voisins (aucun trou ni recouvrement).
   * Les pays sont ensuite découpés par le contour des terres (clipPath) : leurs points « en mer » servent
   * seulement à fermer le polygone. Les îles (Grande-Bretagne, Corse…) utilisent directement LAND. */
  const BORDERS = {
    PT_ES: [[-8.87, 41.87], [-8.2, 42.15], [-7.9, 41.86], [-7.2, 41.98], [-6.6, 41.95], [-6.2, 41.6], [-6.8, 41.0], [-6.9, 40.25],
      [-7.0, 39.67], [-7.5, 39.66], [-7.0, 39.05], [-7.3, 38.45], [-7.0, 38.0], [-7.5, 37.55], [-7.4, 37.18]],
    ES_FR: [[-1.78, 43.37], [-1.4, 43.25], [-1.0, 43.0], [-0.3, 42.8], [0.7, 42.85], [1.4, 42.6], [1.8, 42.5], [2.6, 42.35], [3.17, 42.43]],
    FR_BE: [[2.55, 51.09], [2.9, 50.7], [3.2, 50.7], [3.7, 50.3], [4.2, 50.0], [4.15, 49.98], [4.8, 50.15], [4.9, 49.8], [5.4, 49.6], [5.82, 49.55]],
    FR_LU: [[5.82, 49.55], [6.1, 49.46], [6.37, 49.47]],
    FR_DE: [[6.37, 49.47], [6.7, 49.2], [7.0, 49.15], [7.5, 49.05], [8.2, 48.97], [7.97, 48.7], [7.83, 48.55], [7.6, 48.1], [7.58, 47.59]],
    FR_CH: [[7.58, 47.59], [7.2, 47.45], [6.95, 47.25], [6.45, 46.95], [6.1, 46.55], [5.97, 46.2], [6.1, 46.14], [6.3, 46.26],
      [6.8, 46.4], [6.95, 46.05], [7.04, 45.92]],
    FR_IT: [[7.04, 45.92], [6.8, 45.7], [7.1, 45.2], [6.63, 45.1], [6.9, 44.6], [7.0, 44.2], [7.7, 44.1], [7.53, 43.78]],
    BE_NL: [[3.37, 51.37], [3.9, 51.2], [4.4, 51.36], [4.8, 51.5], [5.1, 51.4], [5.5, 51.27], [5.85, 51.15], [5.7, 51.0], [5.7, 50.76], [6.02, 50.75]],
    BE_DE: [[6.02, 50.75], [6.4, 50.3], [6.13, 50.13]],
    BE_LU: [[6.13, 50.13], [5.75, 50.0], [5.82, 49.55]],
    LU_DE: [[6.13, 50.13], [6.5, 49.8], [6.37, 49.47]],
    NL_DE: [[6.02, 50.75], [6.1, 51.2], [6.2, 51.5], [5.95, 51.85], [6.8, 52.0], [7.05, 52.4], [7.0, 52.65], [7.2, 53.25]],
    DE_CH: [[7.58, 47.59], [8.2, 47.6], [8.6, 47.8], [9.0, 47.65], [9.6, 47.53]],
    CH_AT: [[9.6, 47.53], [9.5, 47.1], [9.9, 46.9], [10.4, 46.85], [10.47, 46.55]],
    CH_IT: [[10.47, 46.55], [10.1, 46.25], [9.3, 46.5], [9.05, 45.82], [8.45, 46.25], [8.0, 46.0], [7.04, 45.92]],
    DE_AT: [[9.6, 47.53], [10.2, 47.3], [10.9, 47.48], [11.5, 47.5], [12.2, 47.7], [13.0, 47.47], [13.0, 47.85], [12.95, 48.2],
      [13.45, 48.57], [13.8, 48.77]],
    DE_CZ: [[13.8, 48.77], [12.6, 49.4], [12.1, 50.3], [12.5, 50.4], [13.5, 50.7], [14.3, 50.9], [14.82, 50.87]],
    DE_PL: [[14.82, 50.87], [15.0, 51.1], [14.75, 52.07], [14.6, 52.6], [14.14, 52.83], [14.4, 53.3], [14.2, 53.9]],
    DE_DK: [[8.6, 54.9], [9.4, 54.83], [9.95, 54.82]],
    AT_IT: [[10.47, 46.55], [11.0, 46.77], [12.1, 47.0], [12.7, 46.65], [13.7, 46.52]],
    AT_SI: [[13.7, 46.52], [14.5, 46.4], [15.6, 46.7], [16.1, 46.85]],
    AT_HU: [[16.1, 46.85], [16.5, 47.0], [16.45, 47.4], [16.9, 47.7], [17.1, 48.0]],
    AT_SK: [[17.1, 48.0], [17.0, 48.4], [16.95, 48.6]],
    AT_CZ: [[16.95, 48.6], [16.0, 48.75], [15.0, 49.0], [14.7, 48.6], [13.8, 48.77]],
    CZ_PL: [[14.82, 50.87], [15.4, 50.8], [16.3, 50.65], [16.4, 50.4], [16.9, 50.45], [17.7, 50.2], [18.1, 49.98], [18.85, 49.52]],
    CZ_SK: [[18.85, 49.52], [18.3, 49.3], [17.6, 48.85], [16.95, 48.6]],
    PL_SK: [[18.85, 49.52], [19.5, 49.6], [20.3, 49.4], [21.0, 49.4], [22.0, 49.2], [22.56, 49.08]],
    PL_UA: [[22.56, 49.08], [22.7, 49.6], [23.5, 50.4], [24.1, 50.85], [23.6, 51.5]],
    PL_BY: [[23.6, 51.5], [23.6, 52.6], [23.9, 53.15], [23.5, 53.95]],
    PL_LT: [[23.5, 53.95], [22.8, 54.35]],
    PL_RU: [[22.8, 54.35], [21.0, 54.35], [19.6, 54.45]],
    RU_LT: [[22.8, 54.35], [22.9, 54.8], [22.0, 55.07], [21.27, 55.25]],
    LT_LV: [[21.05, 56.07], [22.0, 56.4], [24.0, 56.3], [25.5, 56.15], [26.6, 55.7]],
    LT_BY: [[23.5, 53.95], [24.5, 53.95], [25.5, 54.2], [25.8, 54.9], [26.6, 55.7]],
    BY_UA: [[23.6, 51.5], [24.5, 51.9], [25.5, 51.9], [27.0, 51.6], [29.6, 51.5]],
    SK_HU: [[17.1, 48.0], [17.8, 47.75], [18.8, 47.8], [18.9, 48.05], [19.6, 48.2], [20.3, 48.25], [21.0, 48.5], [22.15, 48.4]],
    SK_UA: [[22.15, 48.4], [22.56, 49.08]],
    HU_UA: [[22.15, 48.4], [22.9, 48.0]],
    HU_RO: [[22.9, 48.0], [22.0, 47.4], [21.3, 46.6], [20.26, 46.12]],
    HU_RS: [[20.26, 46.12], [19.6, 46.17], [18.9, 45.93]],
    HU_HR: [[18.9, 45.93], [17.6, 45.95], [17.0, 46.3], [16.6, 46.48]],
    HU_SI: [[16.6, 46.48], [16.1, 46.85]],
    SI_IT: [[13.7, 46.52], [13.5, 46.2], [13.6, 45.8], [13.7, 45.6]],
    SI_HR: [[16.6, 46.48], [15.6, 46.2], [15.4, 45.8], [15.2, 45.45], [14.6, 45.5], [13.6, 45.45]],
    HR_RS: [[18.9, 45.93], [19.4, 45.2], [19.0, 44.87]],
    HR_BA: [[19.0, 44.87], [18.0, 45.15], [17.0, 45.25], [16.0, 45.2], [15.8, 44.75], [16.2, 44.2], [17.0, 43.5], [17.6, 43.0], [18.45, 42.55]],
    HR_ME: [[18.45, 42.55], [18.6, 42.25]],
    BA_RS: [[19.0, 44.87], [19.3, 44.3], [19.6, 43.9], [19.25, 43.5]],
    BA_ME: [[19.25, 43.5], [18.7, 43.1], [18.45, 42.55]],
    RS_ME: [[19.25, 43.5], [20.3, 43.0], [20.07, 42.55]],
    ME_AL: [[20.07, 42.55], [19.6, 42.6], [19.4, 42.1], [19.37, 41.85]],
    RS_AL: [[20.07, 42.55], [20.6, 41.95]],
    AL_MK: [[20.6, 41.95], [20.5, 41.4], [20.95, 40.86]],
    AL_GR: [[20.95, 40.86], [20.7, 40.3], [20.0, 39.67]],
    RS_MK: [[20.6, 41.95], [21.6, 42.25], [22.35, 42.32]],
    MK_BG: [[22.35, 42.32], [22.9, 41.8], [22.93, 41.34]],
    MK_GR: [[22.93, 41.34], [22.0, 41.15], [20.95, 40.86]],
    RS_BG: [[22.35, 42.32], [22.7, 42.9], [22.4, 43.5], [22.68, 44.22]],
    RS_RO: [[22.68, 44.22], [22.0, 44.6], [21.4, 44.8], [21.35, 45.2], [20.6, 45.6], [20.26, 46.12]],
    BG_RO: [[22.68, 44.22], [23.5, 43.8], [24.5, 43.7], [25.5, 43.65], [26.5, 44.05], [27.3, 44.1], [28.0, 43.8], [28.6, 43.75]],
    BG_GR: [[22.93, 41.34], [24.0, 41.5], [25.3, 41.25], [26.0, 41.35], [26.35, 41.72]],
    GR_TR: [[26.35, 41.72], [26.6, 41.6], [26.3, 41.25], [26.04, 40.73]],
    BG_TR: [[26.35, 41.72], [27.0, 42.0], [27.6, 42.0], [28.0, 41.98]],
    RO_UA: [[22.9, 48.0], [24.0, 47.95], [25.5, 47.9], [26.6, 48.25]],
    RO_MD: [[26.6, 48.25], [27.2, 47.8], [28.1, 46.9], [28.2, 45.5]],
    MD_UA: [[26.6, 48.25], [27.5, 48.45], [28.5, 48.3], [29.6, 48.3]],
    LV_BY: [[26.6, 55.7], [28.2, 56.1]],
    BY_RU: [[28.2, 56.1], [29.6, 55.9]],
    LV_RU: [[28.2, 56.1], [27.7, 57.3]],
    LV_EE: [[27.7, 57.3], [26.0, 57.8], [25.3, 58.0], [24.3, 57.87]],
    EE_RU: [[27.7, 57.3], [27.4, 58.0], [27.8, 58.9], [28.0, 59.45]],
    NO_SE: [[11.2, 59.0], [11.6, 59.1], [12.0, 59.9], [12.5, 60.5], [12.3, 61.0], [12.2, 61.6]],
    IE_NI: [[-7.0, 55.25], [-7.3, 55.05], [-7.6, 54.7], [-8.2, 54.5], [-7.6, 54.15], [-7.0, 54.3], [-6.27, 54.05]]
  };
  /* Un pays = suite de morceaux : nom de frontière (préfixe « - » = parcourue à l'envers) ou points en mer / hors carte. */
  const COUNTRY_PARTS = {
    PT: ['PT_ES', [[-7.4, 36.8], [-9.3, 36.8], [-10.0, 38.7], [-9.6, 40.5], [-9.2, 41.9]]],
    ES: [[[-9.5, 42.5], [-9.6, 43.6], [-8.0, 44.0], [-1.78, 43.6]], 'ES_FR', [[3.6, 42.3], [3.6, 41.6], [1.5, 40.6], [0.5, 39.5],
      [0.5, 38.6], [-0.3, 37.8], [-1.5, 36.5], [-4.5, 36.3], [-5.6, 35.8], [-7.3, 36.8]], '-PT_ES'],
    FR: ['ES_FR', [[3.5, 42.6], [4.5, 43.0], [6.0, 42.8], [7.0, 43.2], [7.6, 43.6]], '-FR_IT', '-FR_CH', '-FR_DE', '-FR_LU', '-FR_BE',
      [[2.3, 51.3], [1.4, 51.05], [1.2, 50.3], [0.0, 49.8], [-1.0, 49.9], [-2.0, 49.8], [-3.0, 49.0], [-5.2, 48.6], [-5.0, 47.5],
        [-3.0, 46.8], [-2.0, 46.0], [-1.8, 44.5], [-2.0, 43.5]]],
    BE: ['FR_BE', '-BE_LU', '-BE_DE', '-BE_NL', [[3.0, 51.6], [2.3, 51.3]]],
    LU: ['FR_LU', '-LU_DE', 'BE_LU'],
    NL: ['BE_NL', 'NL_DE', [[7.1, 53.7], [5.0, 53.6], [4.5, 53.3], [4.3, 52.4], [3.6, 51.8], [3.0, 51.6]]],
    DE: ['-NL_DE', 'BE_DE', 'LU_DE', 'FR_DE', 'DE_CH', 'DE_AT', 'DE_CZ', 'DE_PL', [[14.2, 54.3], [13.0, 54.7], [11.0, 54.6], [10.2, 54.6]],
      '-DE_DK', [[8.2, 54.9], [7.8, 54.0], [7.1, 53.7]]],
    DK: ['DE_DK', [[10.5, 55.0], [10.5, 56.0], [11.0, 56.6], [11.0, 57.9], [8.0, 57.9], [7.8, 55.5]]],
    CH: ['DE_CH', 'CH_AT', 'CH_IT', '-FR_CH'],
    IT: ['-FR_IT', '-CH_IT', 'AT_IT', 'SI_IT', [[13.2, 45.2], [14.0, 44.2], [15.3, 43.0], [17.2, 41.9], [18.8, 40.4], [18.8, 39.8],
      [17.5, 38.0], [15.6, 37.6], [12.0, 40.5], [11.5, 41.0], [10.0, 42.8], [9.5, 43.9], [8.5, 43.7]]],
    AT: ['CH_AT', 'AT_IT', 'AT_SI', 'AT_HU', 'AT_SK', 'AT_CZ', '-DE_AT'],
    CZ: ['-AT_CZ', '-CZ_SK', '-CZ_PL', '-DE_CZ'],
    PL: ['-DE_PL', 'CZ_PL', 'PL_SK', 'PL_UA', 'PL_BY', 'PL_LT', 'PL_RU', [[19.0, 54.9], [17.0, 55.0], [14.5, 54.3]]],
    RU: ['-PL_RU', 'RU_LT', [[20.5, 55.2], [19.8, 54.9]]],
    LT: ['-RU_LT', '-PL_LT', 'LT_BY', '-LT_LV', [[20.8, 56.0], [20.9, 55.3]]],
    LV: ['LT_LV', 'LV_BY', 'LV_RU', 'LV_EE', [[23.8, 58.1], [22.8, 58.1], [21.0, 57.8], [20.8, 56.5]]],
    EE: ['-LV_EE', 'EE_RU', [[27.0, 59.7], [24.5, 59.7], [23.2, 59.4], [23.2, 58.5], [23.8, 58.1]]],
    RUE: ['BY_RU', [[29.6, 59.6], [28.0, 59.6]], '-EE_RU', '-LV_RU'],
    BY: ['BY_UA', [[29.6, 55.9]], '-BY_RU', '-LV_BY', '-LT_BY', '-PL_BY'],
    UA: ['SK_UA', 'PL_UA', 'BY_UA', [[29.6, 48.3]], '-MD_UA', '-RO_UA', '-HU_UA'],
    MD: ['RO_MD', [[29.6, 45.45]], '-MD_UA'],
    NO: ['NO_SE', [[4.0, 61.6], [4.0, 58.0], [7.0, 57.6], [9.5, 58.5], [11.0, 58.7]]],
    SE: ['NO_SE', [[19.5, 61.6], [19.8, 59.0], [17.0, 55.0], [13.0, 55.2], [12.6, 56.4], [11.5, 57.4], [11.0, 58.7]]],
    TR: ['-BG_TR', 'GR_TR', [[26.1, 40.3], [27.5, 40.7], [28.7, 40.9], [29.6, 41.0], [29.6, 41.5], [28.5, 41.9]]],
    SK: ['SK_HU', 'SK_UA', '-PL_SK', 'CZ_SK', '-AT_SK'],
    HU: ['AT_HU', 'SK_HU', 'HU_UA', 'HU_RO', 'HU_RS', 'HU_HR', 'HU_SI'],
    SI: ['AT_SI', '-HU_SI', 'SI_HR', [[13.6, 45.5]], '-SI_IT'],
    HR: ['-SI_HR', '-HU_HR', 'HR_RS', 'HR_BA', 'HR_ME', [[18.0, 42.3], [16.5, 43.0], [15.5, 43.6], [14.6, 44.5], [14.0, 44.8], [13.5, 45.2]]],
    BA: ['HR_BA', '-BA_ME', '-BA_RS'],
    RS: ['HU_RS', 'HR_RS', 'BA_RS', 'RS_ME', 'RS_AL', 'RS_MK', 'RS_BG', 'RS_RO'],
    ME: ['BA_ME', 'HR_ME', [[19.0, 41.9]], '-ME_AL', '-RS_ME'],
    AL: ['ME_AL', [[19.0, 41.5], [19.0, 40.4], [19.8, 39.6]], '-AL_GR', '-AL_MK', '-RS_AL'],
    MK: ['AL_MK', '-MK_GR', '-MK_BG', '-RS_MK'],
    GR: ['-AL_GR', '-MK_GR', 'BG_GR', 'GR_TR', [[25.6, 40.3], [25.8, 38.0], [25.0, 36.0], [21.0, 36.0], [20.0, 38.0], [19.6, 39.5]]],
    BG: ['MK_BG', 'BG_GR', 'BG_TR', [[28.6, 42.0], [29.0, 43.0], [28.9, 43.75]], '-BG_RO', '-RS_BG'],
    RO: ['-RS_RO', 'BG_RO', [[29.0, 44.0], [29.6, 45.0], [29.6, 45.45], [28.2, 45.5]], '-RO_MD', '-RO_UA', 'HU_RO'],
    // Irlande : l'île est partagée entre l'Irlande et l'Irlande du Nord (Royaume-Uni).
    IE: ['IE_NI', [[-6.0, 53.8], [-5.8, 51.5], [-11.0, 51.0], [-11.0, 55.6], [-7.0, 55.6]]],
    NI: ['IE_NI', [[-5.3, 54.0], [-5.2, 55.4], [-7.0, 55.6]]]
  };
  function buildCountry(parts) {
    const out = [];
    parts.forEach((part) => {
      if (typeof part !== 'string') return out.push(...part);
      const rev = part[0] === '-';
      const chain = BORDERS[rev ? part.slice(1) : part];
      out.push(...(rev ? chain.slice().reverse() : chain));
    });
    return out;
  }
  /* Teintes très douces (sable, beige, vert-gris pâle, beige rosé) : deux voisins n'ont jamais la même. */
  const COUNTRY_TINTS = { A: '#f4efe1', B: '#ebe3cd', C: '#e2e8dc', D: '#efe5dc' };
  const COUNTRY_TINT = {
    FR: 'A', ES: 'C', PT: 'B', BE: 'C', NL: 'B', LU: 'B', DE: 'D', CH: 'C', IT: 'B', AT: 'A', CZ: 'C', PL: 'B', SK: 'D', HU: 'C',
    SI: 'D', HR: 'A', RS: 'B', BA: 'C', ME: 'D', AL: 'A', MK: 'C', GR: 'B', BG: 'A', RO: 'D', UA: 'A', BY: 'C', LT: 'A', RU: 'C',
    LV: 'B', DK: 'A', SE: 'B', GB: 'B', NI: 'B', IE: 'C', NO: 'A', FI: 'C', EE: 'A', RUE: 'D', MD: 'B', TR: 'C'
  };
  /* Îles = polygones de LAND (index) attribués à un pays, dessinées après le continent. */
  const ISLANDS = [[1, 'GB'], [6, 'FR'], [7, 'IT'], [8, 'IT'], [9, 'ES'], [3, 'DK'], [4, 'DK'], [10, 'FI'], [11, 'TR']];
  const COUNTRIES_LONLAT = Object.keys(COUNTRY_PARTS).map((code) => ({ code, poly: buildCountry(COUNTRY_PARTS[code]) }))
    .concat(ISLANDS.map(([i, code]) => ({ code, poly: LAND_LONLAT[i], island: true })));
  const COUNTRIES = COUNTRIES_LONLAT.map((c) => ({
    code: c.code, island: !!c.island, fill: COUNTRY_TINTS[COUNTRY_TINT[c.code]],
    points: c.poly.map(([lon, lat]) => toPct(lon, lat))
  }));
  /* Nom officiel affiché sur le panneau de frontière (langue du pays). EU = membre de l'Union européenne. */
  const BORDER_NAMES = {
    FR: 'FRANCE', BE: 'BELGIQUE · BELGIË', NL: 'NEDERLAND', DE: 'DEUTSCHLAND', CZ: 'ČESKÁ REPUBLIKA', AT: 'ÖSTERREICH',
    CH: 'SCHWEIZ · SUISSE', IT: 'ITALIA', ES: 'ESPAÑA', GB: 'UNITED KINGDOM', PT: 'PORTUGAL', DK: 'DANMARK', PL: 'POLSKA',
    HU: 'MAGYARORSZÁG', GR: 'ΕΛΛΑΔΑ', NO: 'NORGE', SE: 'SVERIGE', IE: 'ÉIRE · IRELAND', HR: 'HRVATSKA',
    RS: 'СРБИЈА · SRBIJA', RO: 'ROMÂNIA', LU: 'LËTZEBUERG · LUXEMBOURG'
  };
  const EU = ['FR', 'BE', 'NL', 'DE', 'CZ', 'AT', 'IT', 'ES', 'PT', 'DK', 'PL', 'HU', 'GR', 'SE', 'IE', 'HR', 'RO', 'LU'];

  const cityById = (id) => CITIES.find((c) => c.id === id);

  /* Voisins d'une ville : [{ city, route }]. */
  function neighbors(id) {
    return ROUTES.filter((r) => r.a === id || r.b === id)
      .map((r) => ({ city: cityById(r.a === id ? r.b : r.a), route: r }));
  }
  function routeBetween(a, b) {
    return ROUTES.find((r) => (r.a === a && r.b === b) || (r.a === b && r.b === a)) || null;
  }

  /* 16 véhicules. unlock = nombre total d'étoiles GAGNÉES (on ne dépense jamais d'étoiles).
   * brand = marque affichée sous le véhicule (garage et bandeau du haut). sound = bruitage au choix / déblocage.
   * IMPORTANT : ajouter seulement à la fin (l'ordre sert au code de sauvegarde). */
  /* Photos de cockpit (assets/cockpits/NN_type_marque.jpg, dans l'ordre du Garage). Absentes : repli sur le dessin SVG.
   * Repères en fractions de l'image d'origine : photoHub = centre du volant (klaxon et cadrage du pied d'écran),
   * photoRoad = [centre de la route, haut des panneaux de réponse] dans le pare-brise,
   * photoBox = [haut, bas] de la zone utile quand l'image a des bandes unies (4x4 et Porsche). */
  /* Visuels 3D réalistes (assets/vehicules/NN_type_marque.png : profil tourné vers la droite, fond transparent, recadrés).
   * Absents : repli automatique sur le dessin SVG. */
  /* Station-service : fuel.tank = [x0, y0, x1, y1] en fractions de l'image du véhicule (assets/vehicules) : la citerne graduée
   * reste à l'intérieur de la carrosserie, de la remorque ou de la benne, au-dessus des roues. fuel.trailer : le tracteur tire une
   * citerne dessinée à gauche (ratio = largeur / hauteur de l'ensemble). */
  const VEHICLES = [
    { id: 'citadine', name: 'Citadine', brand: 'Renault', kind: 'car', color: '#f4c20d', img: 'assets/vehicules/01_citadine_renault.png', unlock: 0, photo: 'assets/cockpits/01_citadine_renault.jpg', photoHub: [0.31, 0.83], photoRoad: [0.50, 0.40], fuel: { tank: [0.28, 0.16, 0.74, 0.64] }, cockpit: { type: 'round', dash: '#2f3b4c', trim: '#f4c20d', rim: '#1c1c1c', hub: '#f4c20d', mat: 'stitch', emblem: { shape: 'diamond', bg: '#f4c20d', fg: '#1c1c1c' } } },
    { id: 'course', name: 'Voiture de course', brand: 'Ferrari', kind: 'race', color: '#d40000', img: 'assets/vehicules/02_course_ferrari.png', unlock: 15, photo: 'assets/cockpits/02_course_ferrari.jpg', photoHub: [0.50, 0.63], photoRoad: [0.52, 0.36], fuel: { tank: [0.38, 0.14, 0.74, 0.56] }, cockpit: { type: 'sport', variant: 'ferrari', dash: '#1b1b1f', trim: '#d40000', rim: '#2a2a2e', hub: '#d40000', mat: 'carbon', emblem: { shape: 'shield', bg: '#ffd800', fg: '#111' } } },
    { id: 'police', name: 'Voiture de police', brand: 'Peugeot', kind: 'police', color: '#ffffff', img: 'assets/vehicules/03_police_peugeot.png', unlock: 25, sound: 'siren', photo: 'assets/cockpits/03_police_peugeot.jpg', photoHub: [0.31, 0.78], photoRoad: [0.49, 0.47], fuel: { tank: [0.28, 0.22, 0.72, 0.64] }, cockpit: { type: 'service', dash: '#23314a', trim: '#e9ecef', rim: '#1c1c1c', hub: '#2a6fdb', beacon: '#3b82f6', mat: 'stitch', light: ['#3b82f6', '#ff4d4d'], emblem: { shape: 'shield', bg: '#e9ecef', fg: '#1d3557' } } },
    { id: 'pompiers', name: 'Camion de pompiers', brand: 'Iveco', kind: 'fire', color: '#d62828', img: 'assets/vehicules/04_pompiers_iveco.png', unlock: 35, sound: 'deep', photo: 'assets/cockpits/04_pompiers_iveco.jpg', photoHub: [0.26, 0.77], photoRoad: [0.62, 0.45], fuel: { tank: [0.10, 0.22, 0.60, 0.66] }, cockpit: { type: 'service', dash: '#5a1a1a', trim: '#f5c542', rim: '#1c1c1c', hub: '#d62828', beacon: '#ff5c5c', light: ['#ff4d4d', '#ff4d4d'], emblem: { shape: 'circle', bg: '#fff', fg: '#d62828' } } },
    { id: 'depanneuse', name: 'Dépanneuse', brand: 'Ford', kind: 'tow', color: '#f77f00', img: 'assets/vehicules/05_depanneuse_ford.png', unlock: 45, sound: 'deep', photo: 'assets/cockpits/05_depanneuse_ford.jpg', photoHub: [0.25, 0.76], photoRoad: [0.48, 0.44], fuel: { tank: [0.08, 0.26, 0.46, 0.60] }, cockpit: { type: 'service', dash: '#3b3b3b', trim: '#f77f00', rim: '#1c1c1c', hub: '#f77f00', beacon: '#ffa534', light: ['#ffa534', '#ffa534'], emblem: { shape: 'oval', bg: '#1d4fa8', fg: '#fff' } } },
    { id: 'bus', name: 'Car longue distance', brand: 'FlixBus', kind: 'coach', color: '#73d700', accent: '#ff6900', img: 'assets/vehicules/06_bus_flixbus.png', unlock: 55, sound: 'deep', photo: 'assets/cockpits/06_bus_flixbus.jpg', photoHub: [0.27, 0.75], photoRoad: [0.62, 0.46], fuel: { tank: [0.28, 0.24, 0.76, 0.72] }, cockpit: { type: 'truck', dash: '#73d700', trim: '#ff6900', rim: '#1c1c1c', hub: '#ff6900', extra: 'ticket', emblem: { shape: 'square', bg: '#fff', fg: '#3c9a00' } } },
    { id: 'citerne', name: 'Camion-citerne', brand: 'Volvo', kind: 'tanker', color: '#1d3557', img: 'assets/vehicules/07_citerne_volvo.png', unlock: 65, sound: 'deep', photo: 'assets/cockpits/07_citerne_volvo.jpg', photoHub: [0.31, 0.76], photoRoad: [0.47, 0.45], fuel: { tank: [0.12, 0.18, 0.50, 0.62] }, cockpit: { type: 'truck', dash: '#1d2b45', trim: '#5aa0e6', rim: '#1c1c1c', hub: '#1d3557', mat: 'stripe', emblem: { shape: 'circle', bg: '#e9ecef', fg: '#1d3557' } } },
    { id: 'poidslourd', name: 'Super Poids Lourd', brand: 'Scania', kind: 'truck', color: '#c1121f', img: 'assets/vehicules/08_poids_lourd_scania.png', unlock: 75, sound: 'deep', photo: 'assets/cockpits/08_poids_lourd_scania.jpg', photoHub: [0.32, 0.69], photoRoad: [0.60, 0.42], fuel: { tank: [0.07, 0.15, 0.58, 0.62] }, cockpit: { type: 'truck', dash: '#2b2b2f', trim: '#c1121f', rim: '#1c1c1c', hub: '#c1121f', mat: 'stripe', emblem: { shape: 'shield', bg: '#fff', fg: '#c1121f' } } },
    { id: 'ambulance', name: 'Ambulance', brand: 'Citroën', kind: 'ambulance', color: '#ffffff', accent: '#2a9d8f', img: 'assets/vehicules/09_ambulance_citroen.png', unlock: 85, sound: 'siren', photo: 'assets/cockpits/09_ambulance_citroen.jpg', photoHub: [0.36, 0.75], photoRoad: [0.45, 0.40], fuel: { tank: [0.20, 0.18, 0.62, 0.68] }, cockpit: { type: 'service', dash: '#3d4f52', trim: '#2a9d8f', rim: '#1c1c1c', hub: '#2a9d8f', beacon: '#38bdf8', light: ['#38bdf8', '#ff4d4d'], emblem: { shape: 'circle', bg: '#fff', fg: '#2a9d8f' } } },
    { id: 'taxi', name: 'Taxi londonien', brand: 'Austin', kind: 'cab', color: '#1f1f1f', img: 'assets/vehicules/10_taxi_austin.png', unlock: 95, photo: 'assets/cockpits/10_taxi_austin.jpg', photoHub: [0.50, 0.72], photoRoad: [0.55, 0.42], fuel: { tank: [0.26, 0.18, 0.74, 0.60] }, cockpit: { type: 'cab', dash: '#1f1f1f', trim: '#c9a227', rim: '#3a2e22', hub: '#c9a227', mat: 'wood', emblem: { shape: 'circle', bg: '#c9a227', fg: '#111' } } },
    { id: 'campingcar', name: 'Camping-car', brand: 'Volkswagen', kind: 'camper', color: '#e85d3f', accent: '#fdf6e3', img: 'assets/vehicules/11_camping_car_volkswagen.png', unlock: 105, photo: 'assets/cockpits/11_camping_car_volkswagen.jpg', photoHub: [0.47, 0.76], photoRoad: [0.53, 0.42], fuel: { tank: [0.26, 0.26, 0.74, 0.70] }, cockpit: { type: 'round', dash: '#d9c7a3', trim: '#e85d3f', rim: '#3b3b3b', hub: '#e85d3f', extra: 'mug', mat: 'wood', emblem: { shape: 'circle', bg: '#fff', fg: '#e85d3f' } } },
    { id: 'quatrequatre', name: '4x4 Tout-terrain', brand: 'Land Rover', kind: 'offroad', color: '#3d6b45', img: 'assets/vehicules/12_4x4_land_rover.png', unlock: 120, sound: 'deep', photo: 'assets/cockpits/12_4x4_land_rover.jpg', photoHub: [0.34, 0.66], photoRoad: [0.50, 0.40], photoBox: [0.222, 0.777], fuel: { tank: [0.30, 0.28, 0.74, 0.66] }, cockpit: { type: 'offroad', dash: '#2c3a2e', trim: '#7ea06b', rim: '#1f1f1f', hub: '#3d6b45', mat: 'stitch', emblem: { shape: 'oval', bg: '#2c6e3f', fg: '#ffd54a' } } },
    { id: 'tracteur', name: 'Tracteur agricole', brand: 'John Deere', kind: 'tractor', color: '#367c2b', accent: '#ffde00', img: 'assets/vehicules/13_tracteur_john_deere.png', unlock: 135, sound: 'deep', photo: 'assets/cockpits/13_tracteur_john_deere.jpg', photoHub: [0.49, 0.77], photoRoad: [0.52, 0.40], fuel: { trailer: true, ratio: 2.7, tank: [0.05, 0.30, 0.41, 0.70] }, cockpit: { type: 'tractor', dash: '#2a2a2a', trim: '#ffde00', hood: '#367c2b', rim: '#1c1c1c', hub: '#ffde00', knob: '#ffde00', emblem: { shape: 'circle', bg: '#367c2b', fg: '#ffde00' } } },
    { id: 'livraison', name: 'Camion de livraison', brand: 'MAN', kind: 'delivery', color: '#e9ecef', accent: '#264653', img: 'assets/vehicules/14_camion_man.png', unlock: 150, sound: 'deep', photo: 'assets/cockpits/14_camion_man.jpg', photoHub: [0.33, 0.77], photoRoad: [0.50, 0.43], fuel: { tank: [0.07, 0.14, 0.63, 0.58] }, cockpit: { type: 'truck', dash: '#37424d', trim: '#2f8f9d', rim: '#1c1c1c', hub: '#e9ecef', mat: 'stripe', emblem: { shape: 'square', bg: '#264653', fg: '#fff' } } },
    { id: 'chasseneige', name: 'Chasse-neige', brand: 'Unimog', kind: 'plow', color: '#ff9f1c', img: 'assets/vehicules/15_chasse_neige_unimog.png', unlock: 165, sound: 'deep', photo: 'assets/cockpits/15_chasse_neige_unimog.jpg', photoHub: [0.36, 0.82], photoRoad: [0.47, 0.38], fuel: { tank: [0.07, 0.32, 0.48, 0.58] }, cockpit: { type: 'tractor', dash: '#2a2a2a', trim: '#1c1c1c', hood: '#ff9f1c', rim: '#1c1c1c', hub: '#ff9f1c', knob: '#e63946', emblem: { shape: 'circle', bg: '#fff', fg: '#ff9f1c' } } },
    { id: 'porsche', name: 'Super Voiture Électrique', brand: 'Porsche', kind: 'ev', color: '#5bc0eb', img: 'assets/vehicules/16_electrique_porsche.png', unlock: 180, sound: 'electric', photo: 'assets/cockpits/16_electrique_porsche.jpg', photoHub: [0.38, 0.62], photoRoad: [0.50, 0.385], photoBox: [0.168, 0.777], fuel: { tank: [0.38, 0.18, 0.72, 0.54] }, cockpit: { type: 'sport', variant: 'ev', dash: '#101216', trim: '#3aa9ff', rim: '#15171c', hub: '#3aa9ff', emblem: { shape: 'shield', bg: '#101216', fg: '#5bc0eb' } } }
  ];


  /* ============================================================================================
   * Les 3 cartes du jeu : Strasbourg & Alsace (local, à pied / à vélo), France (autoroutes), Europe.
   * Chaque carte a ses propres villes, routes, fonds et décor. Les identifiants de villes sont propres
   * à chaque carte (la Strasbourg de la carte de France n'est pas celle de l'Europe).
   * IMPORTANT (codes de sauvegarde) : dans chaque carte, ajouter des villes seulement à la fin.
   * ============================================================================================ */
  function makeIndex(cities, routes) {
    const byId = (id) => cities.find((c) => c.id === id);
    return {
      cityById: byId,
      neighbors: (id) => routes.filter((r) => r.a === id || r.b === id).map((r) => ({ city: byId(r.a === id ? r.b : r.a), route: r })),
      routeBetween: (a, b) => routes.find((r) => (r.a === a && r.b === b) || (r.a === b && r.b === a)) || null
    };
  }
  /* Densifie un tracé (lon, lat) avant une projection non linéaire, pour garder des courbes douces. */
  function densify(poly, n, closed) {
    const out = [];
    const last = closed ? poly.length : poly.length - 1;
    for (let i = 0; i < last; i++) {
      const a = poly[i], b = poly[(i + 1) % poly.length];
      for (let k = 0; k < n; k++) out.push([a[0] + ((b[0] - a[0]) * k) / n, a[1] + ((b[1] - a[1]) * k) / n]);
    }
    if (!closed) out.push(poly[poly.length - 1]);
    return out;
  }

  /* ---------- Carte 2 : France métropolitaine (27 villes + Luxembourg, vraies autoroutes) ---------- */
  const FR_BOUNDS = { lonMin: -5.6, lonMax: 10.0, latMin: 41.15, latMax: 51.45 };
  const FR_RATIO = +(((FR_BOUNDS.lonMax - FR_BOUNDS.lonMin) * Math.cos((46.3 * Math.PI) / 180)) / (FR_BOUNDS.latMax - FR_BOUNDS.latMin)).toFixed(3);
  /* Petite loupe ronde sur la Lorraine (Luxembourg, Metz, Nancy sont à moins de 60 km les uns des autres) :
   * les points proches du centre sont écartés, le reste de la carte ne bouge pas. Déformation douce et
   * monotone (force < 2,2) : côtes, frontières et routes passent par la même fonction et restent cohérentes. */
  const FR_LOUPE = { lon: 6.2, lat: 49.12, k: 1.0, w: 0.75 }, FR_COS = Math.cos((46.3 * Math.PI) / 180);
  function frLoupe(lon, lat) {
    const dx = (lon - FR_LOUPE.lon) * FR_COS, dy = lat - FR_LOUPE.lat;
    const g = 1 + FR_LOUPE.k * Math.exp(-(dx * dx + dy * dy) / (FR_LOUPE.w * FR_LOUPE.w));
    return [FR_LOUPE.lon + (dx * g) / FR_COS, FR_LOUPE.lat + dy * g];
  }
  const frPct = (lon0, lat0) => {
    const [lon, lat] = frLoupe(lon0, lat0);
    return {
      x: +(((lon - FR_BOUNDS.lonMin) / (FR_BOUNDS.lonMax - FR_BOUNDS.lonMin)) * 100).toFixed(2),
      y: +(((FR_BOUNDS.latMax - lat) / (FR_BOUNDS.latMax - FR_BOUNDS.latMin)) * 100).toFixed(2)
    };
  };
  /* Côtes détaillées de la France (les frontières terrestres reprennent les mêmes segments que la carte d'Europe). */
  const FR_MED = [[3.11, 42.52], [3.04, 42.7], [3.05, 42.92], [3.1, 43.1], [3.3, 43.25], [3.5, 43.28], [3.7, 43.4], [3.93, 43.53],
    [4.12, 43.55], [4.43, 43.45], [4.7, 43.35], [4.95, 43.4], [5.15, 43.33], [5.36, 43.29], [5.54, 43.21], [5.75, 43.13],
    [5.93, 43.1], [6.13, 43.03], [6.37, 43.13], [6.68, 43.2], [6.77, 43.42], [7.01, 43.55], [7.13, 43.56], [7.27, 43.69], [7.45, 43.75]];
  const FR_ATL = [[2.37, 51.05], [1.85, 50.96], [1.58, 50.87], [1.6, 50.72], [1.58, 50.52], [1.55, 50.2], [1.37, 50.06], [1.08, 49.93],
    [0.37, 49.76], [0.2, 49.71], [0.1, 49.49], [0.23, 49.42], [0.07, 49.36], [-0.25, 49.29], [-0.62, 49.34], [-1.05, 49.39],
    [-1.27, 49.59], [-1.26, 49.67], [-1.62, 49.65], [-1.94, 49.72], [-1.88, 49.53], [-1.8, 49.37], [-1.6, 48.84], [-1.5, 48.64],
    [-1.85, 48.68], [-2.02, 48.65], [-2.32, 48.68], [-2.73, 48.53], [-3.05, 48.78], [-3.44, 48.82], [-3.98, 48.73], [-4.4, 48.65],
    [-4.77, 48.36], [-4.5, 48.3], [-4.55, 48.2], [-4.33, 48.1], [-4.73, 48.04], [-4.53, 48.01], [-4.37, 47.8], [-3.92, 47.87],
    [-3.37, 47.73], [-3.12, 47.48], [-2.8, 47.55], [-2.52, 47.29], [-2.2, 47.27], [-2.1, 47.11], [-2.15, 46.92], [-1.79, 46.5],
    [-1.17, 46.15], [-1.1, 45.95], [-1.03, 45.62], [-1.06, 45.57], [-1.2, 45.0], [-1.22, 44.65], [-1.3, 44.21], [-1.45, 43.64],
    [-1.56, 43.48], [-1.7, 43.4]];
  const rev = (k) => BORDERS[k].slice().reverse();
  const FR_MAIN = [].concat(BORDERS.ES_FR, FR_MED, rev('FR_IT'), rev('FR_CH'), rev('FR_DE'), rev('FR_LU'), rev('FR_BE'), FR_ATL);
  const FR_CORSE = [[9.4, 43.01], [9.47, 42.8], [9.53, 42.55], [9.45, 42.1], [9.4, 41.95], [9.28, 41.6], [9.1, 41.39], [8.8, 41.55],
    [8.8, 41.7], [8.62, 41.9], [8.6, 42.08], [8.7, 42.25], [8.6, 42.4], [8.75, 42.58], [9.15, 42.73], [9.3, 42.85], [9.35, 43.0]];
  const EU_FACT = (id) => (CITIES.find((c) => c.id === id) || {}).fact;
  const FR_CITIES = [
    { id: 'strasbourg', name: 'Strasbourg', lon: 7.75, lat: 48.58, label: 'right', icon: '⛪', fact: EU_FACT('strasbourg') },
    { id: 'paris', name: 'Paris', lon: 2.35, lat: 48.86, label: 'below', icon: '🗼', fact: EU_FACT('paris') },
    { id: 'lille', name: 'Lille', lon: 3.06, lat: 50.63, label: 'right', icon: '🧇', fact: 'Ici, on mange des gaufres fourrées !' },
    { id: 'rennes', name: 'Rennes', lon: -1.68, lat: 48.11, label: 'above', icon: '🏠', fact: 'Des maisons à colombages tout de travers !' },
    { id: 'nantes', name: 'Nantes', lon: -1.55, lat: 47.22, label: 'left', icon: '🐘', fact: 'Un éléphant géant en bois se promène !' },
    { id: 'bordeaux', name: 'Bordeaux', lon: -0.58, lat: 44.84, label: 'left', icon: '🍇', fact: EU_FACT('bordeaux') },
    { id: 'toulouse', name: 'Toulouse', lon: 1.44, lat: 43.6, label: 'below', icon: '🚀', fact: 'La ville des avions et des fusées !' },
    { id: 'montpellier', name: 'Montpellier', lon: 3.88, lat: 43.61, label: 'below', icon: '☀️', fact: 'Sa grande place s’appelle « l’Œuf » !' },
    { id: 'marseille', name: 'Marseille', lon: 5.37, lat: 43.3, label: 'below', icon: '⛵', fact: EU_FACT('marseille') },
    { id: 'nice', name: 'Nice', lon: 7.26, lat: 43.7, label: 'right', icon: '🌴', fact: EU_FACT('nice') },
    { id: 'lyon', name: 'Lyon', lon: 4.84, lat: 45.76, label: 'right', icon: '🦁', fact: EU_FACT('lyon') },
    { id: 'dijon', name: 'Dijon', lon: 5.04, lat: 47.32, label: 'left', icon: '🦉', fact: 'Touche la chouette, ça porte bonheur !' },
    { id: 'clermont', name: 'Clermont-Ferrand', lon: 3.08, lat: 45.78, label: 'below', icon: '🌋', fact: 'Des volcans endormis tout autour !' },
    { id: 'reims', name: 'Reims', lon: 4.03, lat: 49.26, label: 'above', icon: '👑', fact: 'Les rois de France étaient couronnés ici !' },
    // v8 : ajouter seulement à la fin (l'ordre sert au code de sauvegarde, 37 places au plus).
    { id: 'metz', name: 'Metz', lon: 6.18, lat: 49.12, label: 'left', icon: '🎪', fact: 'Un musée avec un toit en forme de chapeau !' },
    { id: 'nancy', name: 'Nancy', lon: 6.18, lat: 48.69, label: 'left', icon: '✨', fact: 'Une grande place aux grilles dorées !' },
    { id: 'besancon', name: 'Besançon', lon: 6.02, lat: 47.24, label: 'right', icon: '⏰', fact: 'La ville des horloges !' },
    { id: 'grenoble', name: 'Grenoble', lon: 5.72, lat: 45.19, label: 'right', icon: '🚡', fact: 'Des bulles qui montent dans la montagne !' },
    { id: 'annecy', name: 'Annecy', lon: 6.13, lat: 45.9, label: 'right', icon: '🦢', fact: 'Un lac à l’eau toute claire !' },
    { id: 'rouen', name: 'Rouen', lon: 1.1, lat: 49.44, label: 'above', icon: '🕰️', fact: 'Une grosse horloge dorée au-dessus de la rue !' },
    { id: 'caen', name: 'Caen', lon: -0.37, lat: 49.18, label: 'below', icon: '🏛️', fact: 'Deux abbayes vieilles de presque 1000 ans !' },
    { id: 'brest', name: 'Brest', lon: -4.49, lat: 48.39, label: 'above', icon: '🐧', fact: 'Un aquarium géant avec des manchots !' },
    { id: 'orleans', name: 'Orléans', lon: 1.91, lat: 47.9, label: 'right', icon: '🛡️', fact: 'Jeanne d’Arc a sauvé la ville !' },
    { id: 'tours', name: 'Tours', lon: 0.69, lat: 47.39, label: 'below', icon: '🏰', fact: 'Plein de châteaux tout autour !' },
    { id: 'limoges', name: 'Limoges', lon: 1.26, lat: 45.83, label: 'left', icon: '🍵', fact: 'Ici, on fabrique de la porcelaine !' },
    { id: 'biarritz', name: 'Biarritz', lon: -1.56, lat: 43.48, label: 'left', icon: '🏄', fact: 'La plage préférée des surfeurs !' },
    { id: 'perpignan', name: 'Perpignan', lon: 2.9, lat: 42.7, label: 'left', icon: '🍑', fact: 'Les abricots poussent au soleil !' },
    // Ville voisine, juste au nord de Metz : on passe la frontière.
    { id: 'luxembourg', name: 'Luxembourg', lon: 6.13, lat: 49.61, label: 'above', icon: '🇱🇺', fact: EU_FACT('luxembourg'),
      country: 'Luxembourg', code: 'LU' },
    // Ville voisine en face de Strasbourg, de l'autre côté du Rhin (décalée uniquement sur la mini-carte).
    { id: 'kehl', name: 'Kehl', lon: 7.815, lat: 48.573, disp: [8.45, 48.58], label: 'right', icon: '🌉', fact: EU_FACT('kehl'),
      country: 'Allemagne', code: 'DE' }
  ].map((c) => Object.assign({ country: 'France', code: 'FR' }, c, frPct(...(c.disp || [c.lon, c.lat])), c.disp ? { geo: frPct(c.lon, c.lat) } : {}));
  /* Autoroutes réelles. 4 au plus par ville (5 pour le grand carrefour de Lyon) ; seuls le Luxembourg et Kehl,
   * villes frontières, sont en bout de ligne. */
  const FR_ROUTES = [
    { a: 'paris', b: 'lille', roads: ['A1'], euro: ['E19'], km: 225, bend: 0.08 },
    { a: 'paris', b: 'reims', roads: ['A4'], euro: ['E50'], km: 145, bend: -0.08 },
    { a: 'reims', b: 'metz', roads: ['A4'], euro: ['E50'], km: 190, bend: -0.06 },
    { a: 'metz', b: 'strasbourg', roads: ['A4'], euro: ['E25'], km: 160, bend: 0.1 },
    { a: 'strasbourg', b: 'kehl', roads: ['B28'], euro: ['E52'], km: 5, bend: 0.1, bridge: 'Pont de l\u2019Europe sur le Rhin' },
    { a: 'lille', b: 'reims', roads: ['A26'], euro: ['E17'], km: 200, bend: 0.06 },
    { a: 'luxembourg', b: 'metz', roads: ['A31'], euro: ['E25'], km: 65, bend: 0.1 },
    { a: 'metz', b: 'nancy', roads: ['A31'], euro: ['E21'], km: 55, bend: 0.12 },
    { a: 'nancy', b: 'dijon', roads: ['A31'], euro: ['E21'], km: 215, bend: -0.08 },
    { a: 'strasbourg', b: 'besancon', roads: ['A35', 'A36'], euro: ['E25', 'E60'], km: 245, bend: -0.1 },
    { a: 'besancon', b: 'dijon', roads: ['A36'], euro: ['E60'], km: 95, bend: 0.1 },
    { a: 'paris', b: 'rouen', roads: ['A13'], euro: ['E5'], km: 135, bend: 0.08 },
    { a: 'rouen', b: 'caen', roads: ['A13'], euro: ['E46'], km: 130, bend: -0.08 },
    { a: 'caen', b: 'rennes', roads: ['A84'], euro: ['E3'], km: 185, bend: 0.06 },
    { a: 'rennes', b: 'brest', roads: ['N12'], euro: ['E50'], km: 245, bend: -0.06 },
    { a: 'brest', b: 'nantes', roads: ['N165'], euro: ['E60'], km: 300, bend: 0.1 },
    { a: 'rennes', b: 'nantes', roads: ['N137'], euro: ['E3'], km: 110, bend: 0.1 },
    { a: 'nantes', b: 'bordeaux', roads: ['A83', 'A10'], euro: ['E3', 'E5'], km: 345, bend: 0.08 },
    { a: 'tours', b: 'nantes', roads: ['A85', 'A11'], euro: ['E60'], km: 210, bend: -0.06 },
    { a: 'paris', b: 'orleans', roads: ['A10'], euro: ['E5'], km: 130, bend: 0.06 },
    { a: 'orleans', b: 'tours', roads: ['A10'], euro: ['E5', 'E60'], km: 115, bend: -0.08 },
    { a: 'tours', b: 'bordeaux', roads: ['A10'], euro: ['E5'], km: 345, bend: -0.06 },
    { a: 'orleans', b: 'clermont', roads: ['A71'], euro: ['E11'], km: 300, bend: 0.06 },
    { a: 'orleans', b: 'limoges', roads: ['A71', 'A20'], euro: ['E9'], km: 270, bend: -0.06 },
    { a: 'limoges', b: 'toulouse', roads: ['A20'], euro: ['E9'], km: 290, bend: 0.06 },
    { a: 'limoges', b: 'clermont', roads: ['A89'], euro: ['E70'], km: 180, bend: -0.1 },
    { a: 'bordeaux', b: 'toulouse', roads: ['A62'], euro: ['E72'], km: 245, bend: 0.06 },
    { a: 'bordeaux', b: 'biarritz', roads: ['A63'], euro: ['E5', 'E70'], km: 190, bend: 0.08 },
    { a: 'biarritz', b: 'toulouse', roads: ['A64'], euro: ['E80'], km: 300, bend: 0.08 },
    { a: 'toulouse', b: 'perpignan', roads: ['A61', 'A9'], euro: ['E80', 'E15'], km: 205, bend: -0.08 },
    { a: 'montpellier', b: 'perpignan', roads: ['A9'], euro: ['E15'], km: 155, bend: 0.1 },
    { a: 'montpellier', b: 'marseille', roads: ['A9', 'A54', 'A7'], euro: ['E80'], km: 170, bend: -0.1 },
    { a: 'montpellier', b: 'clermont', roads: ['A75', 'A9'], euro: ['E11'], km: 330, bend: 0.06 },
    { a: 'marseille', b: 'nice', roads: ['A7', 'A8'], euro: ['E80'], km: 200, bend: -0.12 },
    { a: 'marseille', b: 'lyon', roads: ['A7'], euro: ['E15'], km: 315, bend: 0.06 },
    { a: 'nice', b: 'lyon', roads: ['A8', 'A7'], euro: ['E80', 'E15'], km: 470, bend: 0.16 },
    { a: 'lyon', b: 'dijon', roads: ['A6', 'A31'], euro: ['E15', 'E21'], km: 195, bend: -0.06 },
    { a: 'lyon', b: 'clermont', roads: ['A89'], euro: ['E70'], km: 165, bend: -0.08 },
    { a: 'lyon', b: 'grenoble', roads: ['A43', 'A48'], euro: ['E711'], km: 110, bend: 0.08 },
    { a: 'grenoble', b: 'annecy', roads: ['A41'], euro: ['E712'], km: 105, bend: 0.1 },
    { a: 'annecy', b: 'dijon', roads: ['A41', 'A40', 'A39'], euro: ['E21'], km: 270, bend: -0.12 }
  ];
  const FR_GREY = '#e7e9ec';
  const FRANCE = Object.assign({
    id: 'france', name: 'France', ratio: FR_RATIO, travel: 'road', badge: 'city', clip: true, landFill: false, coast: false,
    cities: FR_CITIES, routes: FR_ROUTES,
    // Contours densifiés : sous la loupe de Lorraine, les frontières se courbent en douceur.
    land: LAND_LONLAT.map((poly) => densify(poly, 4, true).map(([lon, lat]) => frPct(lon, lat))),
    countries: COUNTRIES_LONLAT.filter((c) => c.code !== 'FR').map((c) => ({ code: c.code, fill: FR_GREY, points: densify(c.poly, 4, true).map(([lon, lat]) => frPct(lon, lat)) })),
    // La France est dessinée par-dessus, avec ses côtes détaillées (non découpée par le contour simplifié).
    overlay: [FR_MAIN, FR_CORSE].map((poly) => ({ code: 'FR', fill: '#f6eedb', points: densify(poly, 4, true).map(([lon, lat]) => frPct(lon, lat)) })),
    decor: {
      labels: [['Manche', -2.6, 50.2], ['Océan Atlantique', -4.2, 45.6], ['Mer Méditerranée', 5.2, 42.1], ['Belgique', 4.4, 50.8],
        ['Allemagne', 8.9, 49.6], ['Suisse', 7.7, 46.85], ['Italie', 8.6, 44.9], ['Espagne', 0.2, 41.75], ['Royaume-Uni', -1.4, 51.15]]
        .map(([text, lon, lat]) => Object.assign({ text }, frPct(lon, lat)))
    }
  }, makeIndex(FR_CITIES, FR_ROUTES));

  /* ---------- Carte 1 : Strasbourg & Alsace (environ 50 km autour de Strasbourg) ----------
   * Projection « œil-de-poisson » centrée sur la cathédrale : les distances au centre sont compressées
   * (logarithme), pour que les quartiers de Strasbourg (1 à 3 km) et les villes d'Alsace (20 à 60 km)
   * restent tous lisibles sur la même carte. Les directions sont exactes. */
  const AL_C = { lon: 7.7509, lat: 48.5818 };
  const AL_KX = 111.32 * Math.cos((AL_C.lat * Math.PI) / 180), AL_KY = 111.2, AL_R0 = 1.2;
  function alRaw(lon, lat) {
    const dx = (lon - AL_C.lon) * AL_KX, dy = (lat - AL_C.lat) * AL_KY, r = Math.hypot(dx, dy);
    if (r < 1e-9) return [0, 0];
    const k = Math.log(1 + r / AL_R0) / r;
    return [dx * k, -dy * k];
  }
  const AL_FRAME = { x0: -3.75, x1: 2.35, y0: -3.85, y1: 4.25 };
  const AL_RATIO = +((AL_FRAME.x1 - AL_FRAME.x0) / (AL_FRAME.y1 - AL_FRAME.y0)).toFixed(3);
  const alPct = (lon, lat) => {
    const [X, Y] = alRaw(lon, lat);
    return { x: +(((X - AL_FRAME.x0) / (AL_FRAME.x1 - AL_FRAME.x0)) * 100).toFixed(2), y: +(((Y - AL_FRAME.y0) / (AL_FRAME.y1 - AL_FRAME.y0)) * 100).toFixed(2) };
  };
  /* zone 'sxb' = quartiers de Strasbourg (chapitre 1, à pied). */
  const AL_CITIES = [
    { id: 'sxb-centre', name: 'Strasbourg Centre', sub: 'Cathédrale', lon: 7.7509, lat: 48.5818, label: 'above', zone: 'sxb', icon: '⛪',
      fact: 'La cathédrale est en grès rose des Vosges !' },
    { id: 'sxb-gare', name: 'Strasbourg Gare', lon: 7.7345, lat: 48.5848, label: 'left', zone: 'sxb', icon: '🚆',
      fact: 'Une immense bulle de verre couvre la gare !' },
    { id: 'orangerie', name: 'Parc de l’Orangerie', lon: 7.777, lat: 48.5935, label: 'right', zone: 'sxb', icon: '🦢',
      fact: 'Des cigognes font leur nid dans le parc !' },
    { id: 'illkirch', name: 'Illkirch', lon: 7.715, lat: 48.53, label: 'right', zone: 'sxb', icon: '🌊',
      fact: 'Son nom veut dire « l’église sur l’Ill » !' },
    { id: 'molsheim', name: 'Molsheim', lon: 7.492, lat: 48.542, label: 'left', icon: '🏎️', fact: 'Les voitures Bugatti sont fabriquées ici !' },
    { id: 'obernai', name: 'Obernai', lon: 7.482, lat: 48.462, label: 'left', icon: '🪣', fact: 'Un vieux puits avec six seaux !' },
    { id: 'saverne', name: 'Saverne', lon: 7.362, lat: 48.741, label: 'above', icon: '🌹', fact: 'Une roseraie avec des centaines de roses !' },
    { id: 'haguenau', name: 'Haguenau', lon: 7.79, lat: 48.815, label: 'right', icon: '🌳', fact: 'Une immense forêt entoure la ville !' },
    { id: 'selestat', name: 'Sélestat', lon: 7.454, lat: 48.26, label: 'left', icon: '📚', fact: 'Une bibliothèque de plus de 500 ans !' },
    { id: 'colmar', name: 'Colmar', lon: 7.358, lat: 48.079, label: 'right', icon: '🛶', fact: 'La « Petite Venise » : des maisons au bord de l’eau !' },
    // En Allemagne, juste de l'autre côté du Rhin (à vélo dès le chapitre 2).
    { id: 'kehl', name: 'Kehl', lon: 7.815, lat: 48.573, label: 'right', icon: '🌉', fact: 'Une passerelle relie la France à l’Allemagne !',
      country: 'Allemagne', code: 'DE' }
  ].map((c) => Object.assign({ country: 'Alsace', code: 'FR' }, c, alPct(c.lon, c.lat)));
  /* Chemins réels : rues et promenades à pied dans Strasbourg, véloroutes et routes de campagne en Alsace.
   * km : distance réelle approximative (les trajets à pied s'affichent en mètres). */
  const AL_ROUTES = [
    { a: 'sxb-centre', b: 'sxb-gare', path: 'Rue du Maire-Kuss', km: 1.3, bend: 0.12 },
    { a: 'sxb-centre', b: 'orangerie', path: 'Allée de la Robertsau', km: 2.2, bend: -0.1 },
    { a: 'sxb-gare', b: 'orangerie', path: 'Boulevard Clemenceau', km: 3.3, bend: -0.28 },
    { a: 'sxb-centre', b: 'illkirch', path: 'Le long du tram A', km: 7, bend: -0.1 },
    { a: 'orangerie', b: 'kehl', path: 'Passerelle des Deux Rives', km: 4, bend: 0.12 },
    { a: 'sxb-centre', b: 'kehl', path: 'Pont de l’Europe (tram D)', km: 4.5, bend: -0.12 },
    { a: 'sxb-gare', b: 'illkirch', path: 'Berges de l’Ill', km: 7, bend: 0.12 },
    { a: 'sxb-gare', b: 'molsheim', path: 'Piste du canal de la Bruche', km: 25, bend: 0.05 },
    { a: 'orangerie', b: 'saverne', path: 'Canal de la Marne au Rhin', km: 45, bend: 0.12 },
    { a: 'orangerie', b: 'haguenau', path: 'Route de Bischwiller', km: 30, bend: -0.1 },
    { a: 'haguenau', b: 'saverne', path: 'Route du Pays de Hanau', km: 40, bend: 0.12 },
    { a: 'saverne', b: 'molsheim', path: 'Route de Wasselonne', km: 30, bend: 0.1 },
    { a: 'molsheim', b: 'obernai', path: 'Route des Vins d’Alsace', km: 12, bend: 0.12 },
    { a: 'obernai', b: 'selestat', path: 'Route des Vins d’Alsace', km: 27, bend: 0.12 },
    { a: 'selestat', b: 'colmar', path: 'Route des Vins d’Alsace', km: 23, bend: 0.2 },
    { a: 'colmar', b: 'illkirch', path: 'Véloroute du Rhin (EV15)', km: 70, bend: -0.16 }
  ].map((r) => Object.assign({ roads: [], euro: [] }, r));
  const alPoly = (poly, closed) => densify(poly, 10, closed).map(([lon, lat]) => alPct(lon, lat));
  const RHINE = [[7.59, 47.56], [7.57, 48.03], [7.6, 48.18], [7.64, 48.3], [7.7, 48.42], [7.77, 48.52], [7.8, 48.575], [7.84, 48.63],
    [7.93, 48.72], [8.03, 48.8], [8.1, 48.88], [8.2, 48.97], [8.3, 49.2], [8.45, 49.6], [8.45, 50.6], [8.6, 60]];
  const ILL = [[7.3, 47.4], [7.36, 48.1], [7.42, 48.2], [7.455, 48.26], [7.56, 48.36], [7.65, 48.43], [7.71, 48.52], [7.745, 48.578],
    [7.765, 48.6], [7.8, 48.635], [7.865, 48.665]];
  const VOSGES = [[-20, 38], [7.1, 38], [7.15, 47.6], [7.25, 48.05], [7.3, 48.17], [7.36, 48.3], [7.4, 48.42], [7.4, 48.5], [7.36, 48.58],
    [7.3, 48.68], [7.31, 48.76], [7.4, 48.86], [7.5, 48.95], [7.6, 49.3], [7.8, 51], [8.0, 62], [-20, 62]];
  // Les points lointains assurent que les bords courbes de la projection restent hors de l'écran.
  const GERMANY = RHINE.concat([[40, 62], [40, 38], [7.59, 38]]);
  const ALSACE = Object.assign({
    id: 'alsace', name: 'Strasbourg & Alsace', ratio: AL_RATIO, travel: 'local', badge: 'city', clip: false, landFill: true, coast: false,
    cities: AL_CITIES, routes: AL_ROUTES,
    land: [[{ x: -400, y: -400 }, { x: 500, y: -400 }, { x: 500, y: 500 }, { x: -400, y: 500 }]],
    countries: [{ code: 'DE', fill: '#efe5dc', points: alPoly(GERMANY, true) }],
    decor: {
      hills: [{ name: 'Vosges', fill: '#e3ebd8', points: alPoly(VOSGES, true) }],
      rivers: [{ name: 'Rhin', width: 16, points: alPoly(RHINE, false) }, { name: 'Ill', width: 7, points: alPoly(ILL, false) }],
      peaks: [[7.1, 48.15], [7.2, 48.45], [7.05, 48.62], [7.22, 48.9], [6.95, 48.35]].map(([lon, lat]) => alPct(lon, lat)),
      labels: [['Vosges', 7.0, 48.48], ['Rhin', 8.15, 48.72], ['Allemagne', 8.35, 48.4]].map(([text, lon, lat]) => Object.assign({ text }, alPct(lon, lat)))
    }
  }, makeIndex(AL_CITIES, AL_ROUTES));

  const EUROPE = Object.assign({
    id: 'europe', name: 'Europe', ratio: MAP_RATIO, travel: 'road', badge: 'country', clip: true, landFill: true, coast: true,
    cities: CITIES, routes: ROUTES, land: LAND, countries: COUNTRIES, decor: {}
  }, makeIndex(CITIES, ROUTES));
  const MAPS = { alsace: ALSACE, france: FRANCE, europe: EUROPE };

  /* ---------- Cartes postales souvenir ----------
   * Pour chaque lieu (même identifiant = même ville sur la carte de France et d'Europe) :
   *  - monument : le lieu emblématique, illustré sur la carte postale ;
   *  - funFact : UNE phrase courte, vraie, à la portée d'un élève de CE1 ;
   *  - wikiTitle : titre exact de la page Wikipédia française de la ville (photo miniature) ;
   *  - art : dessin SVG de secours (monument célèbre, ou dessin générique : château, montagne, port…). */
  const CULTURE = {
    // Strasbourg & Alsace
    'sxb-centre': ['Cathédrale Notre-Dame de Strasbourg', 'Pendant plus de 200 ans, ce fut le bâtiment le plus haut du monde !', 'Cathédrale Notre-Dame de Strasbourg', 'strasbourg'],
    'sxb-gare': ['La verrière de la gare', 'Une immense bulle de verre recouvre la vieille gare !', 'Gare de Strasbourg', 'station'],
    orangerie: ['Parc de l’Orangerie', 'Des cigognes font leur nid tout en haut des arbres !', 'Parc de l\'Orangerie', 'park'],
    illkirch: ['Les berges de l’Ill', 'Des péniches glissent sur le canal du Rhône au Rhin !', 'Illkirch-Graffenstaden', 'bridge'],
    molsheim: ['La Metzig', 'Ce joli bâtiment était autrefois la maison des bouchers !', 'Molsheim', 'oldtown'],
    obernai: ['Le beffroi d’Obernai', 'Selon la légende, sainte Odile, patronne de l’Alsace, est née ici !', 'Obernai', 'clock'],
    saverne: ['Château des Rohan', 'Les bateaux du canal s’arrêtent juste devant le château !', 'Saverne', 'castle'],
    haguenau: ['La forêt de Haguenau', 'Une des plus grandes forêts de France pousse ici !', 'Haguenau', 'forest'],
    selestat: ['La Bibliothèque humaniste', 'Des livres écrits à la main il y a plus de 500 ans sont gardés ici !', 'Sélestat', 'oldtown'],
    colmar: ['La Petite Venise', 'Le sculpteur de la statue de la Liberté est né à Colmar !', 'Colmar', 'quai'],
    // France (et villes françaises de la carte d'Europe)
    strasbourg: ['Cathédrale Notre-Dame', 'Son horloge astronomique fait défiler des personnages chaque jour à midi et demi !', 'Strasbourg', 'strasbourg'],
    paris: ['La tour Eiffel', 'La tour Eiffel grandit de quelques centimètres quand il fait chaud !', 'Paris', 'eiffel'],
    lille: ['La Vieille Bourse', 'Chaque septembre, une immense brocante remplit toutes les rues !', 'Lille', 'oldtown'],
    rennes: ['Le Parlement de Bretagne', 'Ses vieilles maisons en bois penchent depuis des siècles !', 'Rennes', 'palace'],
    nantes: ['Le Grand Éléphant', 'Un éléphant mécanique de 12 mètres promène des visiteurs sur son dos !', 'Nantes', 'elephant'],
    bordeaux: ['Le Miroir d’eau', 'Le miroir d’eau fabrique aussi un nuage de brouillard !', 'Bordeaux', 'quai'],
    toulouse: ['La Cité de l’espace', 'On y voit une fusée Ariane 5 en taille réelle !', 'Toulouse', 'rocket'],
    montpellier: ['La place de la Comédie', 'Une fontaine, les Trois Grâces, se dresse au milieu de la place !', 'Montpellier', 'oldtown'],
    marseille: ['Notre-Dame-de-la-Garde', 'Les Marseillais l’appellent « la Bonne Mère » !', 'Marseille', 'church'],
    nice: ['La promenade des Anglais', 'Des chaises bleues célèbres bordent la promenade au bord de la mer !', 'Nice', 'beach'],
    lyon: ['Basilique de Fourvière', 'Chaque 8 décembre, la ville s’illumine de milliers de bougies !', 'Lyon', 'church'],
    dijon: ['La chouette de Notre-Dame', 'On caresse la petite chouette sculptée de la main gauche pour faire un vœu !', 'Dijon', 'church'],
    clermont: ['Le puy de Dôme', 'Ce volcan s’est endormi il y a plus de 10 000 ans !', 'Clermont-Ferrand', 'volcano'],
    reims: ['Cathédrale Notre-Dame de Reims', 'Sur sa façade, un ange sculpté sourit : c’est l’Ange au sourire !', 'Reims', 'church'],
    metz: ['Cathédrale Saint-Étienne', 'Ses vitraux sont si grands qu’on l’appelle « la lanterne du Bon Dieu » !', 'Metz', 'church'],
    nancy: ['La place Stanislas', 'Ses grandes grilles sont décorées de feuilles d’or !', 'Nancy', 'palace'],
    besancon: ['La citadelle de Vauban', 'Le célèbre architecte Vauban a construit cette énorme forteresse !', 'Besançon', 'castle'],
    grenoble: ['Les Bulles de la Bastille', 'Des œufs transparents montent jusqu’au fort de la Bastille !', 'Grenoble', 'mountain'],
    annecy: ['Le palais de l’Isle', 'Ce petit château au milieu de l’eau était autrefois une prison !', 'Annecy', 'lake'],
    rouen: ['Le Gros-Horloge', 'Cette grande horloge dorée n’a qu’une seule aiguille !', 'Rouen', 'clock'],
    caen: ['Le château de Caen', 'Guillaume le Conquérant l’a fait construire il y a presque 1 000 ans !', 'Caen', 'castle'],
    brest: ['Océanopolis', 'Des manchots et des phoques nagent dans cet aquarium géant !', 'Brest', 'port'],
    orleans: ['Cathédrale Sainte-Croix', 'Jeanne d’Arc a délivré la ville en 1429 !', 'Orléans', 'church'],
    tours: ['La place Plumereau', 'Ses maisons à colombages ont plus de 500 ans !', 'Tours', 'oldtown'],
    limoges: ['La gare des Bénédictins', 'Sa gare, avec son grand clocher, est l’une des plus belles de France !', 'Limoges', 'station'],
    biarritz: ['Le rocher de la Vierge', 'Une passerelle mène à un rocher au milieu des vagues !', 'Biarritz', 'beach'],
    perpignan: ['Le Castillet', 'Cette porte en briques rouges servait autrefois de prison !', 'Perpignan', 'castle'],
    luxembourg: ['Le pont Adolphe', 'Au Luxembourg, les bus et les trams sont gratuits pour tout le monde !', 'Luxembourg (ville)', 'bridge'],
    kehl: ['La passerelle des Deux Rives', 'Ce pont pour piétons et vélos relie la France et l’Allemagne au-dessus du Rhin !', 'Kehl', 'bridge'],
    // Europe
    bruxelles: ['L’Atomium', 'L’Atomium est un minuscule cristal de fer agrandi 165 milliards de fois !', 'Bruxelles', 'atomium'],
    amsterdam: ['Les canaux', 'Il y a plus de vélos que d’habitants à Amsterdam !', 'Amsterdam', 'quai'],
    berlin: ['La porte de Brandebourg', 'Tout en haut, un char est tiré par quatre chevaux !', 'Berlin', 'brandenburg'],
    prague: ['L’horloge astronomique', 'Chaque heure, des apôtres défilent dans ses petites fenêtres !', 'Prague', 'clock'],
    vienne: ['Le château de Schönbrunn', 'Le plus vieux zoo du monde se trouve dans son parc !', 'Vienne (Autriche)', 'palace'],
    zurich: ['L’église Saint-Pierre', 'Son clocher porte le plus grand cadran d’horloge d’Europe !', 'Zurich', 'clock'],
    milan: ['La cathédrale de Milan', 'Plus de 3 000 statues décorent cette cathédrale !', 'Milan', 'church'],
    barcelone: ['La Sagrada Família', 'Sa construction a commencé il y a plus de 140 ans !', 'Barcelone', 'sagrada'],
    madrid: ['Le Palais royal', 'Ce palais compte plus de 3 000 pièces !', 'Madrid', 'palace'],
    londres: ['Big Ben', 'Big Ben, c’est le nom de la grosse cloche, pas de la tour !', 'Londres', 'bigben'],
    lisbonne: ['La tour de Belém', 'Les grands explorateurs partaient d’ici pour traverser les océans !', 'Lisbonne', 'tower'],
    geneve: ['Le jet d’eau', 'Le jet d’eau monte jusqu’à 140 mètres de haut !', 'Genève', 'jet'],
    rome: ['Le Colisée', 'Environ 50 000 spectateurs pouvaient s’asseoir dans le Colisée !', 'Rome', 'colosseum'],
    naples: ['Le Vésuve', 'Ce volcan a recouvert la ville de Pompéi il y a presque 2 000 ans !', 'Naples', 'volcano'],
    munich: ['L’hôtel de ville', 'Des personnages dansent dans le carillon de l’hôtel de ville !', 'Munich', 'clock'],
    francfort: ['Les gratte-ciel', 'On surnomme la ville « Mainhattan » à cause de ses tours !', 'Francfort-sur-le-Main', 'tower'],
    hambourg: ['L’Elbphilharmonie', 'Cette salle de concert ressemble à une vague de verre posée sur le port !', 'Hambourg', 'port'],
    copenhague: ['La Petite Sirène', 'La célèbre statue de la Petite Sirène mesure à peine plus d’un mètre !', 'Copenhague', 'port'],
    varsovie: ['La vieille ville', 'La vieille ville a été entièrement reconstruite après la guerre !', 'Varsovie', 'oldtown'],
    budapest: ['Le Parlement', 'Le Parlement, au bord du Danube, compte presque 700 pièces !', 'Budapest', 'palace'],
    athenes: ['Le Parthénon', 'Ce temple a été construit il y a environ 2 500 ans !', 'Athènes', 'temple'],
    oslo: ['L’Opéra d’Oslo', 'On peut marcher sur le toit de l’opéra !', 'Oslo', 'port'],
    stockholm: ['Le musée Vasa', 'On y voit un vrai bateau de bois vieux de près de 400 ans !', 'Stockholm', 'port'],
    dublin: ['Trinity College', 'Sa bibliothèque garde un livre décoré à la main il y a 1 200 ans !', 'Dublin', 'oldtown'],
    edimbourg: ['Le château d’Édimbourg', 'Le château est construit sur un ancien volcan !', 'Édimbourg', 'castle'],
    porto: ['Le pont Dom-Luís', 'Ce pont a deux étages : un pour le métro, un pour les voitures !', 'Porto', 'bridge'],
    seville: ['La Giralda', 'Pour monter en haut de la tour, on pouvait y aller à cheval !', 'Séville', 'tower'],
    palerme: ['La cathédrale de Palerme', 'Ici, on mange la glace dans une petite brioche !', 'Palerme', 'church'],
    zagreb: ['L’église Saint-Marc', 'Son toit montre les blasons de la ville en tuiles colorées !', 'Zagreb', 'church'],
    belgrade: ['La forteresse de Belgrade', 'La forteresse surveille l’endroit où deux grands fleuves se rejoignent !', 'Belgrade', 'castle'],
    bucarest: ['Le palais du Parlement', 'C’est l’un des bâtiments les plus lourds du monde !', 'Bucarest', 'palace']
  };
  [ALSACE, FRANCE, EUROPE].forEach((M) => M.cities.forEach((c) => {
    const k = CULTURE[c.id];
    // Espace insécable avant « ! ? : » et après « (typographie française : pas de « ! » seul en début de ligne).
    const nb = (t) => t.replace(/ ([!?:;»])/g, '\u00a0$1').replace(/« /g, '«\u00a0');
    if (k) Object.assign(c, { monument: nb(k[0]), funFact: nb(k[1]), wikiTitle: k[2], art: k[3] });
  }));

  /* Le piéton et le vélo du Mode Histoire (pas dans le garage : ils ne comptent pas dans le code véhicule). */
  const MOUNTS = {
    walk: { id: 'pieton', name: 'À pied', brand: 'Piéton', kind: 'walker', color: '#2b6cb0', accent: '#e63946', sound: 'steps', cockpit: { type: 'compass' } },
    bike: { id: 'velo', name: 'Vélo', brand: 'Vélo', kind: 'bike', color: '#e63946', accent: '#2b6cb0', sound: 'bell', cockpit: { type: 'handlebar' } }
  };

  /* 18 cartes postales bonus : une par étape de calcul réussie (additions 1A-2C, soustractions 3A-4C, problèmes 5A-6C).
   * id = « parcours:position » (même clé que skills.rewards). Faits simples, vrais, 2 phrases au plus. */
  const BONUS = [
    ['add', 0, '🚄', 'Le TGV', 'Le TGV relie Paris à Strasbourg en moins de deux heures.'],
    ['add', 1, '🌉', 'Le pont de Kehl', 'Une passerelle pour piétons et vélos relie Strasbourg à Kehl, en Allemagne.'],
    ['add', 2, '🚇', 'Sous la mer', 'Un tunnel passe sous la mer entre la France et l’Angleterre.'],
    ['add', 3, '⛰️', 'Sous la montagne', 'Un long tunnel traverse le Mont-Blanc, entre la France et l’Italie.'],
    ['add', 4, '🌁', 'Le pont de l’Øresund', 'Ce pont et ce tunnel relient le Danemark à la Suède.'],
    ['add', 5, '🚢', 'Le ferry', 'Un ferry transporte des voitures, des camions et des voyageurs sur la mer.'],
    ['sub', 0, '🚲', 'Les vélos d’Amsterdam', 'À Amsterdam, il y a presque autant de vélos que d’habitants.'],
    ['sub', 1, '🚌', 'Le bus rouge', 'À Londres, des bus rouges ont deux étages.'],
    ['sub', 2, '🚡', 'Le téléphérique', 'En montagne, un téléphérique monte jusqu’aux nuages.'],
    ['sub', 3, '🛣️', 'L’autoroute allemande', 'En Allemagne, certains tronçons d’autoroute n’ont pas de limite de vitesse.'],
    ['sub', 4, '🚂', 'L’Orient-Express', 'Ce train célèbre traversait l’Europe jusqu’à Istanbul.'],
    ['sub', 5, '🛶', 'Venise', 'À Venise, on se déplace en bateau, pas en voiture.'],
    ['prob', 0, '🧭', 'La boussole', 'Une boussole montre toujours le nord.'],
    ['prob', 1, '🚦', 'Le feu tricolore', 'Au rouge, on s’arrête. Au vert, on peut rouler.'],
    ['prob', 2, '⛽', 'La station', 'Avant un grand voyage, on remplit le réservoir.'],
    ['prob', 3, '🛂', 'La frontière', 'Dans l’espace Schengen, on passe souvent la frontière sans arrêt.'],
    ['prob', 4, '🏁', 'Étape par étape', 'Un grand voyage se fait étape par étape.'],
    ['prob', 5, '🏆', 'Grand voyageur', 'Tu sais lire un problème, choisir le calcul et trouver le résultat !']
  ].map(([track, pos, icon, title, text]) => ({ id: `${track}:${pos}`, track, pos, icon, title, text }));
  ERM.Data = { BONUS, MAPS, MOUNTS, BOUNDS, MAP_RATIO, COUNTRIES, COUNTRIES_LONLAT, BORDER_NAMES, EU, FLAGS, SPEED, CITIES, ROUTES, LAND, VEHICLES, cityById, neighbors, routeBetween, toPct };
})();
