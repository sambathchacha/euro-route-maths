'use strict';
/* T0 / T6 — État et sauvegarde (version 4, bloc « skills ») : chargement, migrations anciennes, tolérance aux données abîmées,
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
  assert.equal(S.version, 4);
  assert.equal(S.stars, 0);
  assert.equal(S.vehicle, 'citadine');
  assert.equal(S.mode, 'free');
  assert.equal(S.freeMap, 'europe');
  assert.equal(S.mentorNotion, null);
  assert.deepEqual(plain(S.stats), {});
  assert.equal(S.skills.v, 1);
  assert.equal(S.skills.options.tables, 0, 'multiplications désactivées par défaut');
  assert.equal(S.skills.focus, null);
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
  assert.equal(S.version, 4);
  assert.equal(S.stars, 40);
  assert.equal(S.mode, 'free');
  assert.equal(S.freeMap, 'europe');
  assert.equal(S.trips, 12);
  assert.equal(S.worlds.free.europe.current, 'berlin');
  assert.deepEqual(plain(S.worlds.free.europe.badges), ['paris', 'bruxelles', 'amsterdam']);
});

test('ancienne sauvegarde v2 (carte d’Europe) : devient la carte d’Europe du Mode Libre', () => {
  const S = load({ version: 2, current: 'prague', visited: ['paris', 'prague'], badges: ['paris'], stars: 60, trips: 7, vehicle: 'course' }).ERM.App.state();
  assert.equal(S.version, 4);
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

/* ---------- T6 : bloc « skills » ---------- */
const BACKUP = 'euroRouteMaths.skillsBackup';
const reload = (g) => loadGame({ storage: g.localStorage._dump() });

test('sauvegarde v3 existante : passe en v4 avec une progression vierge, tables désactivées, rien d’autre ne change', () => {
  const g = load(MID_GAME), S = g.ERM.App.state();
  assert.equal(S.version, 4);
  assert.equal(g.ERM.App.skillsStatus(), 'absent');
  assert.equal(S.skills.options.tables, 0);
  assert.equal(S.mentorNotion, 'tables', 'le filtre de notion du Mentor n’est pas touché');
  assert.equal(S.stars, 120);
  assert.deepEqual(plain(S.stats), MID_GAME.stats);
  assert.deepEqual(plain(S.worlds.story.france), MID_GAME.worlds.story.france);
});

test('aller-retour : enregistrement puis rechargement donne le même bloc', () => {
  const g = load(MID_GAME);
  const sk = g.ERM.App.skills(); sk.tracks.add.pos = 2; sk.tracks.add.win.push('F', 'H'); sk.focus = 'sub';
  g.ERM.App.enterFree('europe');
  const g2 = reload(g);
  assert.equal(g2.ERM.App.skillsStatus(), 'ok');
  assert.deepEqual(plain(g2.ERM.App.skills()), plain(sk));
  assert.ok(JSON.parse(g2.localStorage.getItem(KEY)).skills.tracks.add.win.length === 2);
});

test('bloc abîmé (version connue) : réparé, copie brute conservée, le reste de la sauvegarde intact', () => {
  const bad = { v: 1, focus: 'zzz', tracks: { add: { pos: 99, win: ['F', 'X', 7] } }, options: { tables: 'oui' } };
  const g = load(Object.assign({}, MID_GAME, { skills: bad })), S = g.ERM.App.state();
  assert.ok(['repaired', 'damaged'].includes(g.ERM.App.skillsStatus()));
  assert.equal(S.skills.focus, null);
  assert.equal(S.skills.options.tables, 0);
  assert.ok(S.skills.tracks.add.pos <= 5);
  assert.deepEqual(JSON.parse(g.localStorage.getItem(BACKUP)), bad);
  assert.equal(S.stars, 120);
});

test('bloc illisible (texte, nombre) : remplacé par une progression vierge, copie brute conservée', () => {
  for (const junk of ['abc', 42, [1, 2]]) {
    const g = load(Object.assign({}, MID_GAME, { skills: junk }));
    assert.equal(g.ERM.App.skillsStatus(), 'damaged');
    assert.equal(g.ERM.App.state().skills.v, 1);
    assert.deepEqual(JSON.parse(g.localStorage.getItem(BACKUP)), junk);
  }
});

test('bloc d’une version future : lecture désactivée, conservé identique après chargement, jeu et enregistrement, version non abaissée', () => {
  const future = { v: 2, tracks: { add: { pos: 4, win: ['F', 'H'], neuf: { é: [1.5, null, 'x'] } } }, zéro: 0 };
  const g = load(Object.assign({}, MID_GAME, { version: 7, skills: future }));
  assert.equal(g.ERM.App.skillsStatus(), 'future');
  assert.equal(g.ERM.App.skills(), null, 'aucune lecture du bloc futur');
  g.ERM.App.enterFree('europe'); g.ERM.App.state().stars += 3; g.ERM.App.enterFree('france');
  const saved = JSON.parse(g.localStorage.getItem(KEY));
  assert.equal(JSON.stringify(saved.skills), JSON.stringify(future), 'identique, clés et ordre compris');
  assert.equal(saved.version, 7);
  assert.equal(g.localStorage.getItem(BACKUP), null);
});

test('version 4 sans bloc, version inconnue supérieure : jamais abaissée', () => {
  assert.equal(load({ version: 9, stars: 5 }).ERM.App.state().version, 9);
  assert.equal(load({ version: 4, stars: 5 }).ERM.App.state().skills.v, 1);
});

test('taille : une progression dense reste petite', () => {
  const g = load(MID_GAME), sk = g.ERM.App.skills();
  for (const tr of ['add', 'sub', 'prob']) for (let i = 0; i < 6; i++) { sk.tracks[tr].stat[i] = { n: 999, f: 500, h: 300, e: 150, ab: 20 }; }
  g.ERM.App.enterFree('europe');
  assert.ok(g.localStorage.getItem(KEY).length < 20000, String(g.localStorage.getItem(KEY).length));
});

test('codes de transfert : indépendants de la progression pédagogique', () => {
  const a = load(MID_GAME), b = load(MID_GAME);
  b.ERM.App.skills().tracks.sub.pos = 5; b.ERM.App.skills().options.tables = 2;
  assert.equal(a.ERM.App.exportCode(), b.ERM.App.exportCode());
});
