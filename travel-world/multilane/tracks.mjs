/* Tracés de référence. Mêmes objets pour la scène de démonstration, les tests et l'intégration. */

/* Banc d'essai : 2,4 km, succession 1×1 → 2+1 → 2×2 (échangeur en losange) → 2×3 → 2×2 (aire de repos) → 1×1. */
export const DEMO = {
  length: 2400,
  taper: 90,
  segments: [
    { from: 0, type: "1x1", label: "Route 1×1" },
    { from: 300, type: "2+1", label: "2+1, dépassement dans le sens du trajet" },
    { from: 520, type: "1+2", label: "2+1, dépassement dans l'autre sens" },
    { from: 720, type: "2x2", label: "Autoroute 2×2" },
    { from: 1300, type: "2x3", label: "Autoroute urbaine 2×3" },
    { from: 1600, type: "2x2", label: "Autoroute 2×2" },
    { from: 2160, type: "1x1", label: "Route 1×1" },
  ],
  // Accès latéral simple sur route 1×1 (même forme que les accès du module Codex).
  accesses: [{ from: 140, to: 170, side: 1, kind: "station" }],
  // Voies auxiliaires : décélération (exit) puis insertion (entry), pour chaque sens.
  aux: [
    { dir: 1, from: 780, to: 920, kind: "exit" },
    { dir: 1, from: 1080, to: 1220, kind: "entry" },
    { dir: -1, from: 1080, to: 1220, kind: "exit" },
    { dir: -1, from: 780, to: 920, kind: "entry" },
    { dir: 1, from: 1660, to: 1780, kind: "exit" },
    { dir: 1, from: 2000, to: 2100, kind: "entry" },
  ],
  // Échangeur en losange à s = 1000 (pont à 6 m), aire de repos du sens +1 entre 1850 et 1930.
  ramps: [
    { dir: 1, kind: "exit", gore: 920, length: 75, offset: 20, rise: 6, cross: 0 },
    { dir: 1, kind: "entry", gore: 1080, length: 75, offset: 20, rise: 6, cross: 0 },
    { dir: -1, kind: "exit", gore: 1080, length: 75, offset: 20, rise: 6, cross: 0 },
    { dir: -1, kind: "entry", gore: 920, length: 75, offset: 20, rise: 6, cross: 0 },
    { dir: 1, kind: "exit", gore: 1780, length: 70, offset: 18 },
    { dir: 1, kind: "entry", gore: 2000, length: 70, offset: 18 },
  ],
  crossings: [{ s: 1000, width: 9, rise: 6, extent: 75, label: "Västerås C" }],
  pads: [{ dir: 1, from: 1850, to: 1930, offset: 18, kind: "rest", label: "Rastplats" }],
  signs: [
    { s: 560, dir: 1, kind: "exit", text: "Västerås", sub: "E18", ramp: 0 },
    { s: 1440, dir: -1, kind: "exit", text: "Västerås", sub: "E18", ramp: 2 },
    { s: 1500, dir: 1, kind: "rest", text: "Rastplats", sub: "P  WC" },
  ],
};

/* Proposition E18 Stockholm → Oslo, ramenée aux 1500 m du trajet de jeu (une unité ≈ 347 m réels).
 * Les kilomètres réels (km) situent chaque section ; le découpage reste librement inspiré de l'E18.
 * Contraintes du moteur respectées dans les deux sens :
 * - tunnel 812–884 en 1×1 complet (transitions terminées avant 812 et après 884) ;
 * - arrêts pédagogiques aux mêmes s du trajet dans les deux sens, donc physiquement à 383/367 (aire de repos
 *   des deux côtés de l'autoroute), 758/742 et 1133/1117 (route 1×1, accès latéral) ;
 * - rampes raccourcies (30 m) : le monde du jeu comprime 520 km en 1,5 km. */
export const E18 = {
  length: 1500,
  taper: 60,
  segments: [
    { from: 0, type: "2x3", label: "Stockholm, Essingeleden – Hjulsta", km: [0, 20] },
    { from: 90, type: "2x2", label: "Hjulsta – Enköping – Västerås – Arboga", km: [20, 155] },
    { from: 560, type: "2x2", label: "Arboga – Örebro (E18/E20)", km: [155, 200] },
    { from: 610, type: "2+1", label: "Örebro – Karlskoga, route 2+1", km: [200, 245] },
    { from: 700, type: "1x1", label: "Kristinehamn – Karlstad – Årjäng, tunnel", km: [245, 400] },
    { from: 920, type: "2+1", label: "Årjäng, 2+1", km: [400, 425] },
    { from: 1010, type: "1+2", label: "Töcksfors, 2+1 alternée", km: [425, 440] },
    { from: 1080, type: "1x1", label: "Frontière Morokulien – Ørje", km: [440, 455] },
    { from: 1180, type: "2x2", label: "Ørje – Askim – Vinterbro (E18 neuve)", km: [455, 505] },
    { from: 1460, type: "2x3", label: "Vinterbro – Oslo, Mosseveien", km: [505, 520] },
  ],
  // Arrêts 758/742 et 1133/1117 : accès latéraux sur 1×1, de chaque côté.
  accesses: [
    { from: 744, to: 772, side: 1, kind: "stop" },
    { from: 728, to: 756, side: -1, kind: "stop" },
    { from: 1119, to: 1147, side: 1, kind: "stop" },
    { from: 1103, to: 1131, side: -1, kind: "stop" },
  ],
  aux: [
    // Aire de repos (rastplats) de l'arrêt 383/367, dans les deux sens.
    { dir: 1, from: 255, to: 345, kind: "exit", taper: 40 },
    { dir: 1, from: 423, to: 500, kind: "entry", taper: 40 },
    { dir: -1, from: 406, to: 496, kind: "exit", taper: 40 },
    { dir: -1, from: 251, to: 328, kind: "entry", taper: 40 },
    // Échangeur d'Askim (pont à 1320).
    { dir: 1, from: 1200, to: 1285, kind: "exit", taper: 40 },
    { dir: 1, from: 1355, to: 1430, kind: "entry", taper: 40 },
    { dir: -1, from: 1355, to: 1440, kind: "exit", taper: 40 },
    { dir: -1, from: 1210, to: 1285, kind: "entry", taper: 40 },
  ],
  ramps: [
    { dir: 1, kind: "exit", gore: 345, length: 25, offset: 12 },
    { dir: 1, kind: "entry", gore: 423, length: 25, offset: 12 },
    { dir: -1, kind: "exit", gore: 406, length: 25, offset: 12 },
    { dir: -1, kind: "entry", gore: 328, length: 25, offset: 12 },
    { dir: 1, kind: "exit", gore: 1285, length: 30, offset: 14, rise: 5 },
    { dir: 1, kind: "entry", gore: 1355, length: 30, offset: 14, rise: 5 },
    { dir: -1, kind: "exit", gore: 1355, length: 30, offset: 14, rise: 5 },
    { dir: -1, kind: "entry", gore: 1285, length: 30, offset: 14, rise: 5 },
  ],
  pads: [
    { dir: 1, from: 370, to: 398, offset: 12, kind: "rest", label: "Rastplats" },
    { dir: -1, from: 353, to: 381, offset: 12, kind: "rest", label: "Rastplats" },
  ],
  crossings: [{ s: 1320, width: 9, rise: 5, extent: 60, label: "Askim" }],
  stops: [
    { s: 383, reverse: 367, handling: "aire de repos de l'autoroute 2×2, des deux côtés" },
    { s: 758, reverse: 742, handling: "accès latéral sur route 1×1" },
    { s: 1133, reverse: 1117, handling: "accès latéral sur route 1×1" },
    { s: 1508, reverse: 1508, handling: "arrivée" },
  ],
  tunnel: { from: 812, to: 884 },
  signs: [
    { s: 150, dir: 1, kind: "rest", text: "Rastplats", sub: "P  WC" },
    { s: 640, dir: -1, kind: "rest", text: "Rastplats", sub: "P  WC" },
    { s: 1190, dir: 1, kind: "exit", text: "Askim", sub: "E18" },
    { s: 1450, dir: -1, kind: "exit", text: "Askim", sub: "E18" },
  ],
};
