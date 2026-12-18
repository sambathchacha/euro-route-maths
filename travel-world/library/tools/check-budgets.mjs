// Contrôle de la bibliothèque V7 (jeu par défaut : profiles ; variantes facultatives : optionProfiles, plafonds de taille seulement) : intégrité (taille + SHA-256), tailles de texture par profil,
// triangles par LOD, transfert par lot du jeu par défaut, mémoire GPU des textures.
// Usage : node check-budgets.mjs [bibliotheque]   (code de sortie 1 si un plafond est dépassé)
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';

const LIB = process.argv[2] || path.join(path.dirname(new URL(import.meta.url).pathname), '..', 'v7');
const M = JSON.parse(fs.readFileSync(path.join(LIB, 'manifest.json')));
const MiB = 1048576;
// docs/PLAN_GRAPHIQUE_V7.md : lots au profil élevé ; faible et ultra proportionnels au trajet complet (4 / 9 / 18 Mio)
const LOTS = { route_sol_roche: 1.5, vegetation: 1.2, ciel: 0.8, batiments: 1.2 };
const SCALE = { low: 4 / 9, high: 1, ultra: 2 };
const MAXTEX = { low: 512, high: 1024, ultra: 2048 };
const RESIDENT = { low: 48, high: 96, ultra: 192 }; // Mio, mipmaps comprises (part bibliothèque seulement)
const TRIS = { tree: [3000, 12, 12], prop: [2000, 600, 200], vegetation: [600, 200] };
const errs = [], warn = [];
let ok = 0;
for (const [f, e] of Object.entries(M.files)) {
  const p = path.join(LIB, f); if (!fs.existsSync(p)) { errs.push('absent ' + f); continue; }
  const b = fs.readFileSync(p); if (b.length !== e.bytes || crypto.createHash('sha256').update(b).digest('hex') !== e.sha256) errs.push('empreinte ' + f); else ok++;
}
const dims = {};
for (const f of Object.keys(M.files).filter(f => f.endsWith('.webp'))) { const m = await sharp(path.join(LIB, f)).metadata(); dims[f] = [m.width, m.height]; }
const rows = [];
for (const prof of ['low', 'high', 'ultra']) {
  const lot = {}, seen = new Set(); let gpu = 0;
  for (const a of M.assets) {
    const inSet = M.defaultSet.lots.includes(a.lot) || (prof !== 'low' && a.id === 'grasslands_sunset');
    for (const f of a.optionProfiles?.[prof] || []) if (dims[f] && Math.max(...dims[f]) > MAXTEX[prof]) errs.push(`${prof} option : ${f} ${dims[f].join('×')} > ${MAXTEX[prof]}`);
    for (const f of a.profiles[prof]) {
      if (dims[f] && Math.max(...dims[f]) > MAXTEX[prof]) errs.push(`${prof} : ${f} ${dims[f].join('×')} > ${MAXTEX[prof]}`);
      if (!inSet || seen.has(f)) continue; seen.add(f);
      const l = a.id === 'grasslands_sunset' ? 'ciel' : a.lot; lot[l] = (lot[l] || 0) + M.files[f].bytes;
      if (dims[f]) gpu += dims[f][0] * dims[f][1] * 4 * 4 / 3; // RGBA8 non compressé + mipmaps
      if (f.endsWith('.hdr')) gpu += 512 * 256 * 8 * 4 / 3 + 6 * 256 * 256 * 8 * 1.5; // source demi-flottant + PMREM approx.
    }
  }
  for (const [l, b] of Object.entries(lot)) { const cap = LOTS[l] * SCALE[prof] * MiB; rows.push([prof, l, (b / MiB).toFixed(3), (cap / MiB).toFixed(3), b <= cap ? 'ok' : 'DÉPASSE']); if (b > cap) errs.push(`${prof} lot ${l} ${(b / MiB).toFixed(2)} > ${(cap / MiB).toFixed(2)} Mio`); }
  const tot = Object.values(lot).reduce((a, b) => a + b, 0);
  rows.push([prof, 'TOTAL jeu par défaut', (tot / MiB).toFixed(3), (Object.values(LOTS).reduce((a, b) => a + b) * SCALE[prof]).toFixed(3), '']);
  if (prof === 'low') { const cap = 1; rows.push(['départ', 'premier affichage = jeu faible', (tot / MiB).toFixed(3), '1.000', tot / MiB <= cap ? 'ok' : 'DÉPASSE']); if (tot / MiB > cap) errs.push('premier affichage > 1 Mio'); }
  rows.push([prof, 'GPU textures (RGBA8+mip)', (gpu / MiB).toFixed(1), String(RESIDENT[prof]), gpu / MiB <= RESIDENT[prof] ? 'ok' : 'DÉPASSE']);
  if (gpu / MiB > RESIDENT[prof]) errs.push(`${prof} textures résidentes ${(gpu / MiB).toFixed(1)} > ${RESIDENT[prof]} Mio`);
}
for (const a of M.assets) {
  const lims = TRIS[a.kind]; if (!lims) continue;
  const lods = a.kind === 'tree' ? a.variants.flatMap(v => v.lods) : a.lods.map(l => ({ ...l, tris: a.variants.length ? l.tris / a.variants.length : l.tris }));
  for (const l of lods) { const lim = lims[Math.min(l.lod, lims.length - 1)]; if (l.tris > lim * 1.05) errs.push(`${a.id} LOD${l.lod} ${l.tris} > ${lim} triangles`); }
}
console.log(`intégrité : ${ok}/${Object.keys(M.files).length} fichiers conformes`);
console.table(rows.map(([p, l, b, c, s]) => ({ profil: p, poste: l, 'Mio': b, plafond: c, état: s })));
for (const w of warn) console.log('avertissement :', w);
if (errs.length) { console.log('ÉCARTS :\n- ' + errs.join('\n- ')); process.exit(1); }
console.log('Tous les plafonds de la bibliothèque sont respectés.');
