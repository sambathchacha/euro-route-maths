/* V9.1 · profils d'aéroports régionaux. Aéroports fictifs, inspirés d'une région, jamais des répliques. */
const P = (o) => Object.freeze(o);
export const PROFILES = {
  west: P({
    name: 'Europe occidentale',
    palette: { facade: 0xd9dde0, frame: 0x51606c, roof: 0x8d969c, accent: 0x1d5fa8, tower: 0xe8ecee },
    architecture: 'glass', // terminal vitré à toit plat, tour à cabine octogonale
    vegetation: ['broadleaf', 'conifer'],
    ground: { grass: 0x6f9152, dry: 0x8d9a5c, soil: 0x7b6a4c },
    relief: 0.35,
    light: { sun: 0xfff1dc, haze: 0xc9d8e6, warmth: 0.15 },
    furniture: { vehicles: [0xf1f3f4, 0xf6c400, 0xd64b2a], fence: 0x8c959b },
  }),
  nordic: P({
    name: 'Scandinavie',
    palette: { facade: 0xc8ccc8, frame: 0x3f4a50, roof: 0x5a5f63, accent: 0x9a3b2b, tower: 0xdfe3e3 },
    architecture: 'timber', // bardage bois, toit à faible pente
    vegetation: ['conifer', 'birch'],
    ground: { grass: 0x5e7d4a, dry: 0x7a8a5a, soil: 0x5f5848 },
    relief: 0.5,
    light: { sun: 0xfff6ea, haze: 0xcad6e2, warmth: 0.05 },
    furniture: { vehicles: [0xf4f4f0, 0xffb400, 0x2e6eb5], fence: 0x7f8789 },
  }),
  med: P({
    name: 'Méditerranée',
    palette: { facade: 0xeee3cf, frame: 0x8a7a62, roof: 0xb4653d, accent: 0x2b7a9b, tower: 0xf3ece0 },
    architecture: 'terrace', // volumes clairs, auvents, toits plats
    vegetation: ['pine', 'cypress', 'olive'],
    ground: { grass: 0x8a9455, dry: 0xb3a36a, soil: 0xa07e55 },
    relief: 0.45,
    light: { sun: 0xfff0d2, haze: 0xd9dcdc, warmth: 0.25 },
    furniture: { vehicles: [0xf4f1ea, 0xf0c419, 0xc23b22], fence: 0x9c9384 },
  }),
  mena: P({
    name: 'Moyen-Orient et Afrique du Nord',
    palette: { facade: 0xe7d6b5, frame: 0x8f7b5b, roof: 0xd8c7a3, accent: 0x0f7b6c, tower: 0xefe2c6 },
    architecture: 'canopy', // grandes toitures en voiles, terminal sable
    vegetation: ['palm', 'shrub'],
    ground: { grass: 0xb6a272, dry: 0xc9b07c, soil: 0xbd9a68 },
    relief: 0.3,
    light: { sun: 0xffe9c4, haze: 0xe4d7bd, warmth: 0.4 },
    furniture: { vehicles: [0xf5f1e6, 0xe8b100, 0x1f7a5c], fence: 0xa99a7c },
  }),
  africa: P({
    name: 'Afrique subsaharienne',
    palette: { facade: 0xe4dccd, frame: 0x6d5a45, roof: 0x9d6a45, accent: 0xd08b1d, tower: 0xece4d4 },
    architecture: 'low', // terminal bas, débords de toit, brise-soleil
    vegetation: ['acacia', 'palm', 'broadleaf'],
    ground: { grass: 0x99954e, dry: 0xb19a5c, soil: 0xa4603c },
    relief: 0.35,
    light: { sun: 0xffe6c0, haze: 0xd8cdb6, warmth: 0.35 },
    furniture: { vehicles: [0xf1ede4, 0xf2b705, 0x2f8f4e], fence: 0x91836d },
  }),
  sea: P({
    name: 'Asie du Sud-Est',
    palette: { facade: 0xe9e5da, frame: 0x6a5441, roof: 0x8c3b2a, accent: 0xc99a2e, tower: 0xf1ede2 },
    architecture: 'pavilion', // toitures étagées à forte pente, larges débords
    vegetation: ['palm', 'tropical', 'broadleaf'],
    ground: { grass: 0x5f9447, dry: 0x7f9a4a, soil: 0x9a5a38 },
    relief: 0.25,
    light: { sun: 0xfff0d0, haze: 0xd3dccf, warmth: 0.3 },
    furniture: { vehicles: [0xf4f2ea, 0xf3c300, 0x1f6fb2], fence: 0x7d8077 },
  }),
  east: P({
    name: 'Asie orientale',
    palette: { facade: 0xd6dde2, frame: 0x47535c, roof: 0x9aa3a9, accent: 0x5a8fc4, tower: 0xe9eef1 },
    architecture: 'wave', // toit ondulé de grande portée, façades vitrées
    vegetation: ['broadleaf', 'pine', 'conifer'],
    ground: { grass: 0x6a8f4e, dry: 0x8f945c, soil: 0x7a6449 },
    relief: 0.55,
    light: { sun: 0xfff3e2, haze: 0xcdd6dd, warmth: 0.12 },
    furniture: { vehicles: [0xf5f6f6, 0xffc61a, 0x2d5fa0], fence: 0x8a9297 },
  }),
  pacific: P({
    name: 'Amériques et Océanie',
    palette: { facade: 0xdfe0dc, frame: 0x55606a, roof: 0x7f8a90, accent: 0x2a8c8c, tower: 0xe8eae6 },
    architecture: 'glass',
    vegetation: ['broadleaf', 'palm', 'conifer'],
    ground: { grass: 0x72934f, dry: 0x9c9a60, soil: 0x8a6a4c },
    relief: 0.4,
    light: { sun: 0xfff1da, haze: 0xcfdbe3, warmth: 0.18 },
    furniture: { vehicles: [0xf3f4f2, 0xf5b800, 0xc8452c], fence: 0x8b9196 },
  }),
};
export const FALLBACK = 'west';
const SETS = {
  nordic: 'NO SE FI DK IS EE LV LT',
  med: 'ES PT IT GR MT CY HR AL ME MK BA SM VA MC AD TR LB SI',
  mena: 'MA DZ TN LY EG SA AE QA BH KW OM YE JO SY IQ IR IL PS AF PK MR',
  africa:
    'AO BF BI BJ BW CD CF CG CI CM CV DJ ER ET GA GH GM GN GQ GW KE KM LR LS MG ML MU MW MZ NA NE NG RW SC SD SL SN SO SS ST SZ TD TG TZ UG ZA ZM ZW',
  sea: 'KH TH VN LA MM MY SG ID PH BN TL BD LK MV IN NP BT',
  east: 'CN JP KR KP MN KZ UZ KG TJ TM',
  pacific:
    'AG BB BS BZ CA CR CU DM DO GD GT HN HT JM KN LC MX NI PA SV TT US VC AR BO BR CL CO EC GY PE PY SR UY VE AU FJ FM KI MH NR NZ PG PW SB TO TV VU WS',
};
const BY_ISO = new Map();
for (const [p, list] of Object.entries(SETS)) for (const iso of list.split(' ')) BY_ISO.set(iso, p);
/* Profil d'une destination (code ISO ou identifiant air-XX). Tout code inconnu retombe sur l'Europe occidentale. */
export function profileId(code) {
  const iso = String(code || '').replace(/^air-/, '');
  return BY_ISO.get(iso) || FALLBACK;
}
export const profileOf = (code) => PROFILES[profileId(code)];
