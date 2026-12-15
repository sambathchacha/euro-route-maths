'use strict';
/* Phase 1 — mélange des parcours (T5) : poids lissés, garde-fous, priorité du Mentor, détente, exercices hérités, choix de l'opération des problèmes. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

const P = loadGame({ scripts: ['js/progression.js'] }).ERM.Progress;
const plain = (v) => JSON.parse(JSON.stringify(v));
const TODAY = '2026-03-10';
const ALL = { add: true, sub: true, prob: true, detente: true };

/* Simule `n` questions : mini-jeu, source, résultat aléatoire de l'enfant. Retourne la suite des sources. */
function simulate(sk, n, seed, adapted, correct) {
  const rnd = seededRandom(seed), games = P.gameSources(adapted), out = [], gameLog = [];
  for (let i = 0; i < n; i++) {
    const g = P.pickGame(sk, games, rnd);
    const s = P.pickSource(sk, games[g], rnd, TODAY);
    gameLog.push(g);
    if (s === null) continue;
    P.noteSource(sk, s); out.push(s);
    if (['add', 'sub', 'prob'].includes(s)) P.recordMain(sk, s, rnd() < (correct === undefined ? 0.6 : correct) ? 'F' : 'H', { date: TODAY });
  }
  return { out, gameLog };
}
const share = (arr, k) => arr.filter((x) => x === k).length / arr.length;

test('poids : fenêtre vide = 0,5 de taux (jamais 0) ; trois parcours neufs ont le même poids', () => {
  const sk = P.defaultSkills();
  const w = ['add', 'sub', 'prob'].map((t) => P.weight(sk, t, TODAY));
  assert.equal(w[0], w[1]); assert.equal(w[1], w[2]);
  assert.ok(Math.abs(w[0] - (1 + 0.5 * 0.5 + 0.5 * 1 + 0)) < 1e-9, 'taux 0,5 ; couverture 1 ; ancienneté 0 → 1,75');
});

test('poids : utilise le nombre RÉEL de questions de la fenêtre (3 réussites ≠ 10 sur 10)', () => {
  const few = P.weightOf(['F', 'F', 'F'], '', TODAY);          // peu pratiqué, tout juste
  const none = P.weightOf([], '', TODAY);
  const full = P.weightOf(Array(10).fill('F'), '', TODAY);     // fenêtre pleine réussie
  assert.ok(none > few && few > full, `${none} > ${few} > ${full}`);
  const failing = P.weightOf(Array(10).fill('H'), '', TODAY);
  assert.ok(failing > full);
  [none, few, full, failing].forEach((w) => assert.ok(w >= 1 && w <= 2.5));
});

test('poids : un parcours resté longtemps de côté regagne du poids (ancienneté plafonnée à 7 jours)', () => {
  const w0 = P.weightOf(['F', 'H'], '2026-03-10', TODAY), w7 = P.weightOf(['F', 'H'], '2026-03-03', TODAY), w30 = P.weightOf(['F', 'H'], '2026-02-01', TODAY);
  assert.ok(w7 > w0 && Math.abs(w7 - w30) < 1e-9);
});

test('au début, avec peu de questions, aucun parcours n’est écrasé par un autre', () => {
  const rnd = seededRandom(5), counts = { add: 0, sub: 0, prob: 0 };
  for (let k = 0; k < 400; k++) {
    const sk = P.defaultSkills(); sk.detente = false;
    for (let i = 0; i < 6; i++) { const s = P.pickSource(sk, ALL, rnd, TODAY); P.noteSource(sk, s); counts[s]++; }
  }
  ['add', 'sub', 'prob'].forEach((t) => assert.ok(counts[t] / 2400 > 0.25 && counts[t] / 2400 < 0.42, `${t} ${counts[t] / 2400}`));
});

test('un parcours peu pratiqué reçoit un peu plus de questions, sans exclure les autres', () => {
  const rnd = seededRandom(9), counts = { add: 0, sub: 0, prob: 0 };
  for (let k = 0; k < 300; k++) {
    const sk = P.defaultSkills(); sk.detente = false;
    for (let i = 0; i < 9; i++) P.recordMain(sk, 'add', 'F', { date: TODAY });   // add a déjà 9 questions
    const s = P.pickSource(sk, ALL, rnd, TODAY); counts[s]++;
  }
  assert.ok(counts.sub + counts.prob > counts.add, JSON.stringify(counts));
  assert.ok(counts.add > 0, 'le parcours déjà pratiqué reste possible');
});

test('garde-fou : jamais 3 fois de suite la même source (3000 questions)', () => {
  const sk = P.defaultSkills(); sk.detente = false;
  const { out } = simulate(sk, 3000, 11, { station: true, peage: true, parking: true });
  const s = out.map((x) => ({ add: 'a', sub: 's', prob: 'p', detente: 'd', legacy: 'l' }[x])).join('');
  assert.ok(!/aaa|sss|ppp/.test(s));
});

test('garde-fou : chaque source de parcours revient au plus tard à la 9ᵉ question de parcours', () => {
  const sk = P.defaultSkills(); sk.detente = false;
  const rnd = seededRandom(3), seq = [];
  for (let i = 0; i < 3000; i++) { const s = P.pickSource(sk, ALL, rnd, TODAY); P.noteSource(sk, s); seq.push(s); }
  ['add', 'sub', 'prob'].forEach((t) => {
    let gap = 0, max = 0;
    seq.forEach((s) => { if (s === t) gap = 0; else { gap++; max = Math.max(max, gap); } });
    assert.ok(max <= 8, `${t} : ${max} questions d’affilée sans apparaître`);
  });
});

test('Mentor : le parcours imposé passe avant TOUTES les contraintes (répétition, passage garanti, détente, hérités)', () => {
  const sk = P.defaultSkills(); P.setFocus(sk, 'sub');
  const rnd = seededRandom(1), seq = [];
  for (let i = 0; i < 500; i++) { const s = P.pickSource(sk, Object.assign({ legacy: true }, ALL), rnd, TODAY); P.noteSource(sk, s); seq.push(s); }
  assert.ok(seq.every((s) => s === 'sub'), 'toujours le parcours imposé, même plus de 2 fois de suite, sans détente ni hérités');
  assert.equal(P.pickSource(sk, { add: true, legacy: true, detente: true }, rnd, TODAY), null, 'jamais un autre parcours si le mini-jeu ne sert pas celui-ci');
});

test('Mentor : avec un parcours imposé, seuls les mini-jeux qui le servent sont choisis (repli : route)', () => {
  const sk = P.defaultSkills(); P.setFocus(sk, 'prob');
  const rnd = seededRandom(2);
  const games = P.gameSources({});
  for (let i = 0; i < 200; i++) assert.equal(P.pickGame(sk, games, rnd), 'route');
  const adapted = P.gameSources({ station: true, peage: true, parking: true });
  const seen = new Set(); for (let i = 0; i < 400; i++) seen.add(P.pickGame(sk, adapted, rnd));
  assert.deepEqual(Array.from(seen).sort(), ['parking', 'peage', 'route'], 'la station n’a pas de problèmes');
  P.setFocus(sk, 'add');
  assert.equal(P.pickGame(sk, { station: { legacy: true }, peage: { legacy: true } }, rnd), 'station', 'sans mini-jeu compatible : repli sur le premier');
});

test('détente désactivée : aucune détente', () => {
  const sk = P.defaultSkills(); P.setDetente(sk, false);
  const { out } = simulate(sk, 1500, 4, {});
  assert.ok(!out.includes('detente'));
});

test('détente : environ 1 question sur 5 sur 3000 questions, hors exercices hérités', () => {
  const sk = P.defaultSkills();
  const { out } = simulate(sk, 3000, 21, {});
  const d = share(out, 'detente');
  assert.ok(d > 0.15 && d < 0.25, `détente ${d}`);
  const after = simulate(P.defaultSkills(), 3000, 22, { station: true, peage: true, parking: true });
  const d2 = share(after.out, 'detente');
  assert.ok(d2 > 0.15 && d2 < 0.25, `détente après adaptation ${d2}`);
});

test('exercices hérités : jamais comptés comme détente, servis seulement par les mini-jeux non adaptés', () => {
  const sk = P.defaultSkills();
  const { out, gameLog } = simulate(sk, 3000, 8, {});
  assert.ok(out.includes('legacy'));
  const legacyOnRoute = gameLog.some((g, i) => g === 'route' && out[i] === 'legacy');
  assert.equal(legacyOnRoute, false);
  assert.equal(sk.legacy.n, out.filter((s) => s === 'legacy').length);
  const done = P.defaultSkills();
  const after = simulate(done, 3000, 8, { station: true, peage: true, parking: true });
  assert.ok(!after.out.includes('legacy'), 'plus aucun exercice hérité une fois les mini-jeux adaptés');
});

test('parcours avant la phase 10 : le mélange ne tombe jamais sous 38 % de questions de parcours (le plan visait 55 %, voir docs)', () => {
  const sk = P.defaultSkills();
  const { out } = simulate(sk, 3000, 13, {});
  const t = out.filter((s) => ['add', 'sub', 'prob'].includes(s)).length / out.length;
  assert.ok(t >= 0.38, `parcours ${t}`);
  const ad = simulate(P.defaultSkills(), 3000, 13, { station: true, peage: true, parking: true });
  const t2 = ad.out.filter((s) => ['add', 'sub', 'prob'].includes(s)).length / ad.out.length;
  assert.ok(t2 >= 0.7, `parcours après adaptation ${t2}`);
});

test('mini-jeux : poids 1 pour ceux qui servent des parcours, 0,25 pour les autres', () => {
  const sk = P.defaultSkills();
  const { gameLog } = simulate(sk, 6000, 17, {});
  assert.ok(Math.abs(share(gameLog, 'route') - 1 / 1.75) < 0.03, `route ${share(gameLog, 'route')}`);
  ['station', 'peage', 'parking'].forEach((g) => assert.ok(Math.abs(share(gameLog, g) - 0.25 / 1.75) < 0.03, g));
});

test('choix de l’opération d’un problème : chaque opération garde au moins 30 % (et au plus 70 %)', () => {
  // Propriété : quelles que soient les fenêtres, un tirage sous 0,30 donne l'addition et un tirage au-dessus de 0,70 la soustraction.
  const rnd = seededRandom(6);
  for (let k = 0; k < 500; k++) {
    const sk = P.defaultSkills(), c = sk.tracks.prob.calc;
    ['add', 'sub'].forEach((op) => {
      const n = Math.floor(rnd() * 11);
      c[op].win = Array.from({ length: n }, () => (rnd() < 0.5 ? 'F' : 'H'));
      c[op].last = rnd() < 0.5 ? '' : (rnd() < 0.5 ? TODAY : '2026-01-01');
    });
    assert.equal(P.pickProblemOp(sk, () => 0.2999, TODAY), 'add');
    assert.equal(P.pickProblemOp(sk, () => 0.7001, TODAY), 'sub');
  }
});

test('choix de l’opération d’un problème : l’opération la plus fragile en reçoit un peu plus, l’autre continue', () => {
  const N = 6000, rnd = seededRandom(7);
  const sk = P.defaultSkills(); const c = sk.tracks.prob.calc;
  c.add.win = Array(10).fill('F'); c.add.last = TODAY;                // addition maîtrisée et récente
  c.sub.win = Array(10).fill('H'); c.sub.last = '2026-01-01';         // soustraction fragile et ancienne
  let add = 0; for (let i = 0; i < N; i++) if (P.pickProblemOp(sk, rnd, TODAY) === 'add') add++;
  assert.ok(add / N >= 0.3 && add / N <= 0.4, `additions ${add / N}`);
  const neutral = P.defaultSkills(); let n = 0; for (let i = 0; i < N; i++) if (P.pickProblemOp(neutral, rnd, TODAY) === 'add') n++;
  assert.ok(Math.abs(n / N - 0.5) < 0.03, 'deux opérations neuves : moitié-moitié');
});

test('sans parcours disponible : exercices hérités, puis détente ; rien sinon', () => {
  const sk = P.defaultSkills(), rnd = seededRandom(1);
  assert.equal(P.pickSource(sk, { legacy: true }, rnd, TODAY), 'legacy');
  assert.equal(P.pickSource(sk, { detente: true }, rnd, TODAY), 'detente');
  assert.equal(P.pickSource(sk, {}, rnd, TODAY), null);
});

test('rappel : une question sur huit, seulement après la première position', () => {
  const sk = P.defaultSkills();
  assert.equal(P.shouldRecall(sk, 'add', 8), false, 'pas de rappel en position 0');
  P.unlock(sk, 'add', 2);
  const hits = Array.from({ length: 40 }, (_, i) => i + 1).filter((i) => P.shouldRecall(sk, 'add', i));
  assert.deepEqual(hits, [8, 16, 24, 32, 40]);
});

test('reproductible : même tirage fixé, mêmes choix', () => {
  const a = simulate(P.defaultSkills(), 500, 99, {}), b = simulate(P.defaultSkills(), 500, 99, {});
  assert.deepEqual(plain(a.out), plain(b.out));
});

test('la détente non plus ne sort jamais trois fois de suite (hors focus)', () => {
  const sk = P.defaultSkills(); 
  const r = seededRandom(7);
  for (let i = 0; i < 200; i++) { sk.mix.hist = 'sdd'; assert.notEqual(P.pickSource(sk, ALL, r, TODAY), 'detente'); }
});
