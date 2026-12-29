'use strict';
/* Capture les références de non-régression de la phase 0 (à relancer UNIQUEMENT quand un changement de comportement est voulu).
 *   node tests/tools/capture-reference.js
 * Écrit dans tests/fixtures/ :
 *   - transfer-codes.json    : codes de transfert actuels (6 caractères) pour des états variés, et leur décodage ;
 *   - legacy-codes.json      : anciens codes (6, 9, 12 caractères) construits avec les formats historiques, et leur décodage ;
 *   - generator-snapshot.json: questions des générateurs actuels avec un tirage fixé. */
const fs = require('fs');
const path = require('path');
const { loadGame, seededRandom } = require('../helpers/load-game');

const OUT = path.join(__dirname, '..', 'fixtures');
fs.mkdirSync(OUT, { recursive: true });
const write = (name, data) => fs.writeFileSync(path.join(OUT, name), JSON.stringify(data, null, 1) + '\n');

/* ---------- 1. Codes de transfert actuels (v4) ---------- */
{
  const { ERM } = loadGame();
  const S = ERM.App.state();
  const D = ERM.Data;
  const chapterMap = (stars) => (stars >= 70 ? 'europe' : stars >= 35 ? 'france' : 'alsace');
  const starsList = [0, 3, 14, 15, 34, 35, 69, 70, 100, 180, 500, 1023, 2000];
  const entries = [];
  starsList.forEach((stars) => {
    const map = chapterMap(stars);
    const cities = D.MAPS[map].cities;
    const picks = Array.from(new Set([0, 1, 2, Math.floor(cities.length / 2), 36, 37, 38, cities.length - 1].filter((i) => i < cities.length)));
    D.VEHICLES.forEach((v, vi) => {
      // Tous les véhicules pour un nombre d'étoiles représentatif, un échantillon pour les autres.
      if (stars !== 180 && vi % 5 !== 0) return;
      picks.forEach((ci) => {
        if (stars !== 180 && ci !== picks[0] && ci !== picks[picks.length - 1]) return;
        entries.push({ stars, vehicle: v.id, map, city: cities[ci].id });
      });
    });
  });
  // Ville hors zone du chapitre 1 (la position retombe sur le départ) et ville jamais visitée.
  entries.push({ stars: 0, vehicle: 'citadine', map: 'alsace', city: 'colmar' });
  entries.push({ stars: 10, vehicle: 'citadine', map: 'alsace', city: null });
  entries.forEach((e) => {
    Object.keys(S.worlds.story).forEach((m) => { S.worlds.story[m].current = null; });
    S.stars = e.stars; S.vehicle = e.vehicle;
    if (e.city) S.worlds.story[e.map].current = e.city;
    e.code = ERM.App.exportCode();
    e.decoded = ERM.App.decodeCode(e.code);
  });
  write('transfer-codes.json', entries);
  console.log('transfer-codes.json :', entries.length, 'états');
}

/* ---------- 2. Anciens codes (formats v1, v2, v3), reconstruits à la main ---------- */
{
  const { ERM } = loadGame();
  const ALPHA = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  const toB32 = (v, len) => { let o = ''; for (let i = 0; i < len; i++) { o = ALPHA[Number(v & 31n)] + o; v >>= 5n; } return o; };
  const M1 = 0x2a5f3c1, M2 = 0x5a3c96e1b7n, M3 = 0xb3a5c96e1d27fn;
  const chk1 = (d) => { let c = 7; for (let i = 0; i < 7; i++) c = (c * 5 + ((d >>> (4 * i)) & 15)) & 15; return c; };
  const chk2 = (d) => { let c = 11; for (let i = 0n; i < 8n; i++) c = (c * 7 + Number((d >> (5n * i)) & 31n) + 3) % 31; return c; };
  const chk3 = (d) => { let c = 91; for (let i = 0n; i < 13n; i++) c = (c * 31 + Number((d >> (4n * i)) & 15n) + 7) % 251; return c; };
  const out = [];
  const bits = (idx) => idx.reduce((a, i) => a | (1n << BigInt(i)), 0n);
  [[[0], 0, 0], [[0, 1, 2, 3], 30, 1], [[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11], 120, 3], [[], 0, 0]].forEach(([vis, stars, veh]) => {
    const d = Number(bits(vis)) | (stars << 12) | (veh << 23);
    out.push({ format: 'v1', visited: vis, stars, veh, code: toB32(BigInt(((d ^ M1) >>> 0) * 16 + chk1(d)), 6) });
  });
  [[[0, 3, 7], 20, 1], [Array.from({ length: 26 }, (_, i) => i), 400, 5], [[], 0, 0]].forEach(([vis, stars, veh]) => {
    const d = bits(vis) | (BigInt(stars) << 26n) | (BigInt(veh) << 37n);
    out.push({ format: 'v2', visited: vis, stars, veh, code: toB32(((d ^ M2) << 5n) | BigInt(chk2(d)), 9) });
  });
  [[[0, 5, 9, 36], 250, 7], [Array.from({ length: 37 }, (_, i) => i), 1000, 15], [[], 0, 0], [[12], 70, 4]].forEach(([vis, stars, veh]) => {
    const d = bits(vis) | (BigInt(stars) << 37n) | (BigInt(veh) << 48n);
    out.push({ format: 'v3', visited: vis, stars, veh, code: toB32(((d ^ M3) << 8n) | BigInt(chk3(d)), 12) });
  });
  out.forEach((e) => { e.decoded = ERM.App.decodeCode(e.code); });
  // Codes invalides : doivent rester refusés.
  const invalid = ['', 'ABC', 'AAAAAA', '222222', 'ZZZZZZ', '0O1IL2', 'abcdefghi', '2'.repeat(12), 'BYZWM', 'BYZWMWX'];
  write('legacy-codes.json', { codes: out, invalid: invalid.map((c) => ({ code: c, decoded: ERM.App.decodeCode(c) })) });
  console.log('legacy-codes.json :', out.length, 'anciens codes,', invalid.length, 'invalides');
}

/* ---------- 3. Générateurs actuels : questions avec tirage fixé ---------- */
{
  const snaps = [];
  const notions = [null, 'complements', 'addsub', 'doubles', 'tables', 'compare', 'heure', 'monnaie', 'reperage'];
  [11, 2026].forEach((seed) => {
    const { ERM } = loadGame({ random: seededRandom(seed) });
    const M = ERM.Math;
    ['route', 'station', 'peage', 'parking'].forEach((game) => {
      notions.forEach((notion) => {
        [0, 3, 6, 9].forEach((idx) => ['car', 'walk', 'bike'].forEach((theme) => {
          const q = M.question(game, notion, idx, theme);
          snaps.push({ seed, game, notion, idx, theme, q: JSON.parse(JSON.stringify(q)) });
        }));
      });
    });
  });
  write('generator-snapshot.json', snaps);
  console.log('generator-snapshot.json :', snaps.length, 'questions');
}
