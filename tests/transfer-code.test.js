'use strict';
/* T0 — Codes de transfert : le format à 6 caractères et la lecture des anciens formats ne doivent pas changer. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./helpers/load-game');
const ref = require('./fixtures/transfer-codes.json');
const legacy = require('./fixtures/legacy-codes.json');

test('codes v4 : même code pour chaque état de référence', () => {
  const { ERM } = loadGame();
  const S = ERM.App.state();
  assert.ok(ref.length > 150, 'jeu de référence suffisant');
  ref.forEach((e) => {
    Object.keys(S.worlds.story).forEach((m) => { S.worlds.story[m].current = null; });
    S.stars = e.stars; S.vehicle = e.vehicle;
    if (e.city) S.worlds.story[e.map].current = e.city;
    assert.equal(ERM.App.exportCode(), e.code, `état ${JSON.stringify({ s: e.stars, v: e.vehicle, c: e.city })}`);
  });
});

test('codes v4 : le décodage donne exactement le même résultat', () => {
  const { ERM } = loadGame();
  ref.forEach((e) => assert.deepEqual(JSON.parse(JSON.stringify(ERM.App.decodeCode(e.code))), e.decoded, e.code));
});

test('codes v4 : longueur 6, alphabet sans caractères ambigus', () => {
  ref.forEach((e) => assert.match(e.code, /^[2-9A-HJ-NP-Z]{6}$/));
});

test('codes v4 : aller-retour étoiles / véhicule / ville quand l’état est exprimable', () => {
  const { ERM } = loadGame();
  const S = ERM.App.state();
  ref.filter((e) => e.stars < 1023 && e.city && e.decoded.city === e.city).forEach((e) => {
    Object.keys(S.worlds.story).forEach((m) => { S.worlds.story[m].current = null; });
    S.stars = e.stars; S.vehicle = e.vehicle; S.worlds.story[e.map].current = e.city;
    const d = ERM.App.decodeCode(ERM.App.exportCode());
    assert.equal(d.stars, e.stars);
    assert.equal(d.city, e.city);
  });
});

test('anciens codes (6, 9 et 12 caractères) : toujours lus comme avant', () => {
  const { ERM } = loadGame();
  legacy.codes.forEach((e) => {
    assert.deepEqual(JSON.parse(JSON.stringify(ERM.App.decodeCode(e.code))), e.decoded, `${e.format} ${e.code}`);
    assert.equal(ERM.App.decodeCode(e.code).stars, e.stars, `${e.format} : étoiles`);
  });
});

test('codes invalides : toujours refusés', () => {
  const { ERM } = loadGame();
  legacy.invalid.forEach((e) => assert.equal(ERM.App.decodeCode(e.code), e.decoded, JSON.stringify(e.code)));
});

test('codes : la saisie tolère minuscules, tirets et espaces', () => {
  const { ERM } = loadGame();
  const e = ref[40];
  const spaced = e.code.toLowerCase().replace(/(...)(...)/, '$1 - $2');
  assert.deepEqual(JSON.parse(JSON.stringify(ERM.App.decodeCode(spaced))), e.decoded);
});

test('codes : une faute de frappe est presque toujours détectée', () => {
  const { ERM } = loadGame();
  const ALPHA = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ';
  let tested = 0, accepted = 0;
  ref.filter((_, i) => i % 7 === 0).forEach((e) => {
    for (let i = 0; i < 6; i++) {
      const other = ALPHA[(ALPHA.indexOf(e.code[i]) + 5) % 32];
      const wrong = e.code.slice(0, i) + other + e.code.slice(i + 1);
      tested++;
      if (ERM.App.decodeCode(wrong) && ERM.App.decodeCode(wrong).format === 'v4') accepted++;
    }
  });
  assert.ok(tested > 100);
  assert.ok(accepted / tested < 0.01, `fautes acceptées : ${accepted}/${tested}`);
});
