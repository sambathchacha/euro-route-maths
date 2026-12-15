'use strict';
/* T0 — État et sauvegarde actuels (version 3) : chargement, migrations anciennes, tolérance aux données abîmées,
 * conservation des champs inconnus (indispensable pour ne jamais écraser un futur bloc « skills »). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./helpers/load-game');

const KEY = 'euroRouteMaths.v1';
const plain = (v) => JSON.parse(JSON.stringify(v));
const load = (obj) => loadGame({ storage: obj === undefined ? {} : { [KEY]: typeof obj === 'string' ? obj : JSON.stringify(obj) } });

const MID_GAME = {
  version: 3, mode: 'story', freeMap: 'france', storyStarted: true, storyCh: 3, chapter: 3, stars: 120, trips: 9, km: 1200,
  vehicle: 'quatrequatre', seenVehicles: ['citadine', 'course'], legCount: 4, mentorNotion: 'tables', stats: { tables: { ok: 5, ko: 2 }, addsub: { ok: 12, ko: 3 } },
  worlds: {
    story: {
      alsace: { current: 'sxb-centre', visited: ['sxb-centre'], badges: [], leg: null, allDone: false },
      france: { current: 'metz', visited: ['strasbourg', 'metz'], badges: ['metz'], leg: { from: 'metz', to: 'nancy', game: 'peage', q: 1 }, allDone: false },
      europe: { current: null, visited: [], badges: [], leg: null, allDone: false }
    },
    free: {}
  }
};

test('sans sauvegarde : état initial', () => {
  const S = load().ERM.App.state();
  assert.equal(S.version, 3);
  assert.equal(S.stars, 0);
  assert.equal(S.vehicle, 'citadine');
  assert.equal(S.mode, 'free');
  assert.equal(S.freeMap, 'europe');
  assert.equal(S.mentorNotion, null);
  assert.deepEqual(plain(S.stats), {});
  assert.equal(S.skills, undefined, 'pas encore de progression pédagogique (phase 0)');
});

test('sauvegarde v3 : rien n’est perdu au chargement', () => {
  const S = load(MID_GAME).ERM.App.state();
  assert.equal(S.stars, 120);
  assert.equal(S.vehicle, 'quatrequatre');
  assert.equal(S.mode, 'story');
  assert.equal(S.storyCh, 3);
  assert.equal(S.chapter, 3);
  assert.equal(S.trips, 9);
  assert.equal(S.km, 1200);
  assert.equal(S.mentorNotion, 'tables');
  assert.deepEqual(plain(S.stats), MID_GAME.stats);
  assert.equal(S.current, 'metz', 'raccourci vers le monde actif');
  assert.deepEqual(plain(S.leg), MID_GAME.worlds.story.france.leg);
  assert.deepEqual(plain(S.worlds.story.france.visited), ['strasbourg', 'metz']);
});

test('enregistrement : les données du jeu sont conservées, sans les raccourcis de monde', () => {
  const g = load(MID_GAME);
  g.ERM.App.enterFree('europe'); // déclenche un enregistrement
  const saved = JSON.parse(g.localStorage.getItem(KEY));
  assert.equal(saved.stars, 120);
  assert.equal(saved.vehicle, 'quatrequatre');
  assert.deepEqual(saved.stats, MID_GAME.stats);
  ['current', 'visited', 'badges', 'leg', 'allDone'].forEach((k) => assert.equal(saved[k], undefined, `${k} ne doit pas être enregistré à la racine`));
  assert.deepEqual(saved.worlds.story.france.visited, ['strasbourg', 'metz']);
});

test('champs inconnus (dont un futur bloc « skills ») : conservés tels quels après chargement et enregistrement', () => {
  const future = { v: 99, tracks: { add: { pos: 4, win: ['F', 'H'] } }, secret: [1, 2, { x: 'é' }] };
  const g = load(Object.assign({}, MID_GAME, { skills: future, extra: 'valeur' }));
  g.ERM.App.enterFree('europe');
  const saved = JSON.parse(g.localStorage.getItem(KEY));
  assert.deepEqual(saved.skills, future);
  assert.equal(saved.extra, 'valeur');
});

test('ancienne sauvegarde v1 (parcours linéaire) : convertie sans rien perdre', () => {
  const S = load({ cityIndex: 3, badges: ['paris', 'bruxelles', 'amsterdam'], tours: 1, stars: 40, vehicle: 'citadine' }).ERM.App.state();
  assert.equal(S.version, 3);
  assert.equal(S.stars, 40);
  assert.equal(S.mode, 'free');
  assert.equal(S.freeMap, 'europe');
  assert.equal(S.trips, 12);
  assert.equal(S.worlds.free.europe.current, 'berlin');
  assert.deepEqual(plain(S.worlds.free.europe.badges), ['paris', 'bruxelles', 'amsterdam']);
});

test('ancienne sauvegarde v2 (carte d’Europe) : devient la carte d’Europe du Mode Libre', () => {
  const S = load({ version: 2, current: 'prague', visited: ['paris', 'prague'], badges: ['paris'], stars: 60, trips: 7, vehicle: 'course' }).ERM.App.state();
  assert.equal(S.version, 3);
  assert.equal(S.worlds.free.europe.current, 'prague');
  assert.equal(S.stars, 60);
  assert.equal(S.vehicle, 'course');
  assert.equal(S.trips, 7);
});

test('données abîmées : retour à l’état initial, sans erreur', () => {
  ['{not json', '', 'null', '[1,2]', '"texte"', '42'].forEach((raw) => {
    const S = load(raw).ERM.App.state();
    assert.equal(S.stars, 0, JSON.stringify(raw));
    assert.equal(S.vehicle, 'citadine');
  });
});

test('valeurs absurdes : corrigées (étoiles, véhicule, mode, carte, chapitre)', () => {
  const S = load({ version: 3, stars: 'abc', vehicle: 'zzz', mode: 'x', freeMap: 'mars', chapter: 99, storyCh: -4 }).ERM.App.state();
  assert.equal(S.stars, 0);
  assert.equal(S.vehicle, 'citadine');
  assert.equal(S.mode, 'free');
  assert.equal(S.freeMap, 'europe');
  assert.ok(S.chapter >= 1 && S.chapter <= 4 && S.storyCh >= 1 && S.storyCh <= S.chapter);
  const neg = load({ version: 3, stars: -50 }).ERM.App.state();
  assert.equal(neg.stars, 0);
  const frac = load({ version: 3, stars: 12.9 }).ERM.App.state();
  assert.equal(frac.stars, 12);
});

test('véhicule non débloqué : retour à la citadine ; chapitre jamais au-dessus des étoiles', () => {
  const S = load({ version: 3, stars: 20, vehicle: 'porsche', chapter: 4, storyCh: 4 }).ERM.App.state();
  assert.equal(S.vehicle, 'citadine');
  assert.equal(S.chapter, 2, '20 étoiles = chapitre 2');
  assert.equal(S.storyCh, 2);
});

test('trajet en cours invalide : abandonné proprement', () => {
  const bad = JSON.parse(JSON.stringify(MID_GAME));
  bad.worlds.story.france.leg = { from: 'brest', to: 'nancy', game: 'peage', q: 1 };
  assert.equal(load(bad).ERM.App.state().worlds.story.france.leg, null);
});

test('villes inconnues : filtrées sans perdre les autres', () => {
  const bad = JSON.parse(JSON.stringify(MID_GAME));
  bad.worlds.story.france.visited = ['strasbourg', 'atlantide', 'metz'];
  assert.deepEqual(plain(load(bad).ERM.App.state().worlds.story.france.visited), ['strasbourg', 'metz']);
});

test('les compteurs de séance du Mentor ne sont pas enregistrés (en mémoire seulement)', () => {
  const g = load(MID_GAME);
  g.ERM.App.enterFree('europe');
  const saved = JSON.parse(g.localStorage.getItem(KEY));
  assert.equal(saved.session, undefined);
  assert.equal(typeof g.ERM.App.session, 'function');
});
