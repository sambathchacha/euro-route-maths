'use strict';
/* Lance les parcours de navigateur (Playwright) et résume les résultats.
 *   node tests/e2e/run.js            → toutes les suites
 *   node tests/e2e/run.js pg2 fs2    → seulement celles-ci
 * Prérequis : Playwright (`require('playwright')`) et son Chromium. Les captures d'écran éventuelles vont dans un dossier temporaire. */
const { spawnSync } = require('child_process');
const fs = require('fs');
const os = require('os');
const path = require('path');

const SUITES = [
  ['e2e2', 'parcours complet, mentor, mobile'], ['sk1', 'parcours : pavé numérique, erreurs, aides, abandon'], ['sk2', 'parcours : mélange, détente, tables désactivées'], ['sk3', 'problèmes : étapes 5 et 6'], ['sk4', 'Mentor : progression en calcul'], ['sk5', 'cartes bonus et album'], ['sc1', 'scènes : station, péage, parking (portrait et paysage)'],
  ['sc2', 'aide : planche dizaines/unités, félicitations'],
  ['sc3', 'Mentor : semaine, erreurs, tablette'],
  ['sc4', 'passerelle Créatif / carburant'],
  ['sc5', 'séance préparée et bilan détaillé'],
  ['sc6', 'matériel, aide selon l’erreur, pas à pas'],
  ['sc7', 'scènes immersives et réussites autonomes / manipulées'],
  ['sc8', 'ergonomie des scènes : tous niveaux, paysage et portrait'], ['pd1', 'aide au problème, découverte, observations du Mentor'], ['v41', 'schéma, cohérence, échanges, suivi du Mentor'], ['sc9', 'exercices variés, séance préparée, Mes progrès'], ['e2e3', 'véhicules, aides, saisie'], ['e2e4', 'modes Histoire et Libre, clavier'],
  ['pc', 'cartes postales et album'], ['f13', 'barre des étapes, voix, bilan de séance'], ['fs2', 'station-service : fonctionnement'],
  ['fs3', 'station-service : 16 véhicules × 5 écrans'], ['pg2', 'péage : fonctionnement'], ['pg3', 'péage : 16 véhicules × 5 écrans'],
  ['v1', 'visuels des véhicules : garage, bandeau'], ['v2', 'visuels des véhicules : carte, barre des étapes'], ['ph3', 'cockpits photo : 16 véhicules × 4 écrans'],
  ['borders2', 'données : villes, frontières, étiquettes'],
  ['ovmap alsace', 'cartes : étiquettes sans chevauchement'], ['ovmap alsace mobile', 'cartes : étiquettes (mobile)'],
  ['ovmap france', 'cartes : étiquettes'], ['ovmap france mobile', 'cartes : étiquettes (mobile)'],
  ['ovmap europe', 'cartes : étiquettes'], ['ovmap europe mobile', 'cartes : étiquettes (mobile)']
];
const wanted = process.argv.slice(2);
const list = wanted.length ? SUITES.filter(([n]) => wanted.some((w) => n === w || n.split(' ')[0] === w)) : SUITES;
const work = fs.mkdtempSync(path.join(os.tmpdir(), 'erm-e2e-'));
let failed = 0;
list.forEach(([name, label]) => {
  const [script, ...args] = name.split(' ');
  const t0 = Date.now();
  const r = spawnSync('node', [path.join(__dirname, script + '.js'), ...args], { cwd: work, encoding: 'utf8', timeout: 900000 });
  const out = (r.stdout || '') + (r.stderr || '');
  const lines = out.split('\n');
  // Échec : code de sortie, ligne FAIL / ASSERT, erreurs de console, ou chevauchement signalé.
  const bad = lines.filter((l) => /^FAIL(?!S 0)|^ASSERT|ERRORS: (?!none|0\b)|ERRORS:\s*$|TimeoutError|Error:|overlaps \{[^}]|chevauch/i.test(l) && !/NO OVERLAP/.test(l) && !/ERRORS: none/.test(l));
  const ok = r.status === 0 && !bad.length && !/\nFAILS [1-9]/.test('\n' + out);
  if (!ok) failed++;
  console.log(`${ok ? 'OK  ' : 'FAIL'} ${name.padEnd(22)} ${label} (${Math.round((Date.now() - t0) / 1000)} s)`);
  if (!ok) { bad.slice(0, 6).forEach((l) => console.log('       ' + l.slice(0, 200))); if (r.status) console.log('       code de sortie ' + r.status); }
});
console.log(failed ? `\n${failed} suite(s) en échec sur ${list.length}` : `\nToutes les suites passent (${list.length})`);
process.exit(failed ? 1 : 0);
