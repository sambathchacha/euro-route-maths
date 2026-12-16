'use strict';
/* Phase 1 — moteur de progression : fenêtres, validation, deux maîtrises, abandons, actions du Mentor, suggestions (T3, T4, T7, T8). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

const P = loadGame({ scripts: ['js/progression.js'] }).ERM.Progress;
const plain = (v) => JSON.parse(JSON.stringify(v));
const D = (n) => `2026-03-${String(n).padStart(2, '0')}`;
const fresh = () => P.defaultSkills();
const feed = (sk, track, outcomes, o) => outcomes.split('').map((c) => P.recordMain(sk, track, c, o));

test('état initial : trois parcours à leur première position, rien de validé', () => {
  const sk = fresh();
  assert.equal(sk.v, 1);
  ['add', 'sub', 'prob'].forEach((t) => { assert.equal(sk.tracks[t].pos, 0); assert.deepEqual(plain(sk.tracks[t].ok), [0, 0, 0, 0, 0, 0]); });
  assert.deepEqual(plain(sk.options), { tables: 0 }, 'multiplications désactivées par défaut');
  assert.equal(sk.focus, null);
  assert.equal(sk.detente, true);
});

test('seuil exact : 7 réussites sur 10 ne valident pas, 8 valident', () => {
  const a = fresh(); feed(a, 'add', 'FFFFFFFHHH');
  assert.equal(a.tracks.add.pos, 0); assert.equal(a.tracks.add.ok[0], 0);
  const b = fresh(); const res = feed(b, 'add', 'FFFFFFFFHH');
  assert.equal(b.tracks.add.pos, 1); assert.equal(b.tracks.add.ok[0], 1);
  assert.deepEqual(plain(res[9].validated), { track: 'add', pos: 0 });
});

test('moins de 10 entrées : jamais de validation, même avec 9 réussites', () => {
  const sk = fresh(); feed(sk, 'sub', 'FFFFFFFFF');
  assert.equal(sk.tracks.sub.pos, 0);
});

test('les réussites avec aide (H) ne comptent jamais dans les 8 sur 10, mais sont enregistrées à part', () => {
  const sk = fresh(); feed(sk, 'add', 'HHHHHHHHHH');
  assert.equal(sk.tracks.add.pos, 0);
  assert.equal(sk.tracks.add.stat[0].h, 10);
  assert.equal(sk.tracks.add.stat[0].f, 0);
});

test('fenêtre glissante : la plus ancienne sort ; validation dès que 8 F sur les 10 dernières', () => {
  const sk = fresh(); feed(sk, 'add', 'HHHFFFFFFF'); // 7 F : pas encore
  assert.equal(sk.tracks.add.pos, 0);
  const r = P.recordMain(sk, 'add', 'F');            // sort le 1er H, 8 F sur les 10 dernières
  assert.equal(sk.tracks.add.pos, 1);
  assert.ok(r.validated);
});

test('validation : fenêtre vidée, position suivante, carte bonus gagnée une seule fois', () => {
  const sk = fresh(); feed(sk, 'add', 'FFFFFFFFFF');
  assert.deepEqual(plain(sk.tracks.add.win), []);
  assert.deepEqual(plain(sk.rewards), ['add:0']);
  feed(sk, 'add', 'FFFFFFFFFF');
  assert.deepEqual(plain(sk.rewards), ['add:0', 'add:1']);
  assert.equal(sk.tracks.add.pos, 2);
});

test('dernière position : validée sans avancer, jamais de position 6', () => {
  const sk = fresh(); for (let i = 0; i < 6; i++) feed(sk, 'sub', 'FFFFFFFFFF');
  assert.equal(sk.tracks.sub.pos, 5);
  assert.deepEqual(plain(sk.tracks.sub.ok), [1, 1, 1, 1, 1, 1]);
  assert.equal(sk.rewards.length, 6);
  feed(sk, 'sub', 'FFFFFFFFFFFF');
  assert.equal(sk.tracks.sub.pos, 5);
  assert.equal(sk.rewards.length, 6, 'aucune carte en double');
});

test('le rappel (position précédente) compte dans les statistiques, pas dans la fenêtre', () => {
  const sk = fresh(); feed(sk, 'add', 'FFFFFFFFFF'); // pos 1
  const r = P.recordMain(sk, 'add', 'F', { recall: true });
  assert.equal(r.recall, true);
  assert.equal(sk.tracks.add.win.length, 0);
  assert.equal(sk.tracks.add.stat[0].n, 11);
  assert.equal(sk.tracks.add.stat[1].n, 0);
  P.recordMain(sk, 'add', 'F', { recall: true, date: D(1) });
  assert.equal(sk.tracks.add.pos, 1);
  const first = fresh(); P.recordMain(first, 'add', 'F', { recall: true }); // pas de rappel possible en position 0
  assert.equal(first.tracks.add.win.length, 1);
});

test('abandon : compté à part (ab), jamais dans la fenêtre ni dans les réussites', () => {
  const sk = fresh(); feed(sk, 'add', 'FFFFFFF');
  P.recordAbandon(sk, 'add', { date: D(2) }); P.recordAbandon(sk, 'add', { date: D(2) });
  assert.equal(sk.tracks.add.stat[0].ab, 2);
  assert.equal(sk.tracks.add.win.length, 7);
  feed(sk, 'add', 'FFF');
  assert.equal(sk.tracks.add.pos, 1, 'les abandons ne gênent pas la validation (aucune pénalité)');
  assert.deepEqual(plain(sk.days[D(2)].add), [0, 0, 0, 2]);
});

test('erreurs enregistrées comme hypothèses (h_…), ambigu et other conservés', () => {
  const sk = fresh();
  P.recordMain(sk, 'add', 'H', { errors: 2, err: 'carry_forgot', date: D(3) });
  P.recordMain(sk, 'add', 'H', { errors: 1, err: 'ambigu', date: D(3) });
  P.recordMain(sk, 'sub', 'H', { errors: 1, err: 'other', date: D(3) });
  assert.deepEqual(plain(sk.tracks.add.err), { h_carry_forgot: 1, ambigu: 1 });
  assert.deepEqual(plain(sk.tracks.sub.err), { other: 1 });
  assert.equal(sk.tracks.add.stat[0].e, 3);
  assert.equal(sk.days[D(3)].x['add:h_carry_forgot'], 1);
});

test('indépendance : un parcours ne modifie jamais les autres', () => {
  const sk = fresh(); feed(sk, 'add', 'FFFFFFFFFF'); feed(sk, 'add', 'FFFFFFFFFF');
  assert.equal(sk.tracks.add.pos, 2);
  assert.equal(sk.tracks.sub.pos, 0); assert.equal(sk.tracks.prob.pos, 0);
  assert.deepEqual(plain(sk.tracks.sub), plain(fresh().tracks.sub));
});

/* ----- Calcul en problème : fenêtres indépendantes pour les additions et les soustractions ----- */
const calc = (sk, op, outcomes, o) => outcomes.split('').map((c) => P.recordCalc(sk, op, c, Object.assign({ classIdx: 0 }, o)));

test('calcul : chaque opération a sa fenêtre et valide seule', () => {
  const sk = fresh(); calc(sk, 'add', 'FFFFFFFFFF');
  assert.equal(sk.tracks.prob.calc.add.pos, 1);
  assert.equal(sk.tracks.prob.calc.sub.pos, 0);
  assert.equal(sk.tracks.prob.calc.add.ok[0], 1);
  calc(sk, 'sub', 'FFFFFFFFHH');
  assert.equal(sk.tracks.prob.calc.sub.pos, 1);
});

test('calcul : seules les entrées dont les nombres atteignent la classe du palier comptent', () => {
  const sk = fresh(); calc(sk, 'add', 'FFFFFFFFFF'); // palier A validé, on est au palier B
  const small = calc(sk, 'add', 'FFFFFFFFFF', { classIdx: 0 });
  assert.equal(sk.tracks.prob.calc.add.pos, 1, 'des nombres ≤ 20 ne valident pas le palier B');
  assert.equal(small[0].eligible, false);
  assert.equal(sk.tracks.prob.calc.add.low, 10);
  calc(sk, 'add', 'FFFFFFFFFF', { classIdx: 1 });
  assert.equal(sk.tracks.prob.calc.add.pos, 2);
});

test('calcul : les compléments ont leur sous-type mais n’entrent jamais dans la fenêtre de validation', () => {
  const sk = fresh();
  for (let i = 0; i < 30; i++) P.recordCalc(sk, 'add', 'F', { subtype: 'complement', classIdx: 2 });
  const c = sk.tracks.prob.calc.add;
  assert.equal(c.pos, 0); assert.equal(c.win.length, 0); assert.equal(c.ok[0], 0);
  assert.equal(c.complement.n, 30); assert.equal(c.complement.f, 30);
  P.recordCalc(sk, 'add', 'H', { subtype: 'complement', err: 'carry_forgot' });
  assert.equal(c.complement.err.h_carry_forgot, 1);
  assert.deepEqual(plain(c.err), {}, 'erreurs de complément séparées de celles des additions directes');
});

test('calcul : une soustraction ne peut pas être un complément (sous-type réservé à l’addition)', () => {
  const sk = fresh(); P.recordCalc(sk, 'sub', 'F', { subtype: 'complement', classIdx: 0 });
  assert.equal(sk.tracks.prob.calc.sub.stat[0].n, 1);
  assert.equal(sk.tracks.prob.calc.sub.complement, undefined);
});

test('« résolution complète » : exige compréhension 6C, calcul additions 6C et calcul soustractions 6C, tous gagnés', () => {
  const sk = fresh();
  for (let i = 0; i < 6; i++) feed(sk, 'prob', 'FFFFFFFFFF');
  assert.equal(P.isComplete(sk), false);
  for (let i = 0; i < 3; i++) calc(sk, 'add', 'FFFFFFFFFF', { classIdx: 2 });
  assert.equal(P.isComplete(sk), false);
  for (let i = 0; i < 3; i++) calc(sk, 'sub', 'FFFFFFFFFF', { classIdx: 2 });
  assert.equal(P.isComplete(sk), true);
  const unlocked = fresh(); P.unlock(unlocked, 'prob', 5); P.unlockCalc(unlocked, 'add', 2); P.unlockCalc(unlocked, 'sub', 2);
  assert.equal(P.isComplete(unlocked), false, 'débloqué par l’adulte ≠ maîtrisé');
});

test('PROPRIÉTÉ : la compréhension ne dépend jamais des résultats de calcul (10 000 événements)', () => {
  const rnd = seededRandom(42);
  for (let run = 0; run < 40; run++) {
    const a = fresh(), b = fresh();
    for (let i = 0; i < 250; i++) {
      const main = rnd() < 0.85 ? 'F' : 'H';
      const date = D(1 + (i % 20));
      P.recordMain(a, 'prob', main, { date }); P.recordMain(b, 'prob', main, { date });
      // le calcul de `a` va dans tous les sens ; `b` n'en reçoit aucun
      const op = rnd() < 0.5 ? 'add' : 'sub';
      P.recordCalc(a, op, rnd() < 0.3 ? 'F' : 'H', { classIdx: Math.floor(rnd() * 3), subtype: rnd() < 0.3 ? 'complement' : 'direct', errors: Math.floor(rnd() * 3), err: 'carry_forgot', date });
      if (rnd() < 0.1) P.recordAbandon(a, 'calcadd', { date });
    }
    assert.deepEqual(plain(a.tracks.prob.pos), plain(b.tracks.prob.pos));
    ['pos', 'win', 'ok', 'stat'].forEach((k) => assert.deepEqual(plain(a.tracks.prob[k]), plain(b.tracks.prob[k]), `${k} (essai ${run})`));
  }
});

test('PROPRIÉTÉ : sans action de l’adulte, aucune position ne baisse et rien n’est dévalidé (aucune pénalité)', () => {
  const rnd = seededRandom(7);
  for (let run = 0; run < 30; run++) {
    const sk = fresh(); const last = { add: 0, sub: 0, prob: 0 }; let okCount = 0;
    for (let i = 0; i < 400; i++) {
      const t = ['add', 'sub', 'prob'][Math.floor(rnd() * 3)];
      const x = rnd();
      if (x < 0.1) P.recordAbandon(sk, t, { date: D(1 + (i % 28)) });
      else P.recordMain(sk, t, rnd() < 0.4 ? 'F' : 'H', { errors: Math.floor(rnd() * 4), date: D(1 + (i % 28)), recall: rnd() < 0.12 });
      assert.ok(sk.tracks[t].pos >= last[t]); last[t] = sk.tracks[t].pos;
      const n = ['add', 'sub', 'prob'].reduce((s, k) => s + sk.tracks[k].ok.filter((v) => v > 0).length, 0);
      assert.ok(n >= okCount); okCount = n;
    }
  }
});

/* ----- Mentor ----- */
test('Mentor : débloquer marque les positions précédentes « débloquées » (2), les gagnées restent gagnées', () => {
  const sk = fresh(); feed(sk, 'add', 'FFFFFFFFFF');            // 1A gagnée
  P.unlock(sk, 'add', 4, D(5));
  assert.equal(sk.tracks.add.pos, 4);
  assert.deepEqual(plain(sk.tracks.add.ok), [1, 2, 2, 2, 0, 0]);
  assert.equal(sk.tracks.add.win.length, 0);
  assert.deepEqual(plain(sk.log[0]), { d: D(5), t: 'add', from: 1, to: 4, by: 'mentor' });
});

test('Mentor : revenir garde les validations, vide la fenêtre, et ne touche pas aux autres parcours', () => {
  const sk = fresh(); P.unlock(sk, 'sub', 3); feed(sk, 'sub', 'FFF');
  const other = plain(sk.tracks.add);
  P.revert(sk, 'sub', 1, D(6));
  assert.equal(sk.tracks.sub.pos, 1); assert.deepEqual(plain(sk.tracks.sub.ok), [2, 2, 2, 0, 0, 0]); assert.equal(sk.tracks.sub.win.length, 0);
  assert.deepEqual(plain(sk.tracks.add), other);
  assert.throws(() => P.revert(sk, 'sub', 1), /retour impossible/);
  assert.throws(() => P.unlock(sk, 'sub', 9), /position invalide/);
});

test('Mentor : calcul — débloquer et revenir par opération', () => {
  const sk = fresh(); P.unlockCalc(sk, 'add', 2); assert.deepEqual(plain(sk.tracks.prob.calc.add.ok), [2, 2, 0]);
  P.revertCalc(sk, 'add', 0); assert.equal(sk.tracks.prob.calc.add.pos, 0);
  assert.equal(sk.tracks.prob.calc.sub.pos, 0);
});

test('Mentor : remise à zéro d’un parcours (les cartes gagnées restent), focus, détente, tables', () => {
  const sk = fresh(); feed(sk, 'add', 'FFFFFFFFFF'); P.resetTrack(sk, 'add', D(7));
  assert.deepEqual(plain(sk.tracks.add), plain(fresh().tracks.add));
  assert.deepEqual(plain(sk.rewards), ['add:0']);
  P.resetTrack(sk, 'prob'); assert.equal(sk.tracks.prob.calc.add.complement.n, 0);
  P.setFocus(sk, 'sub'); assert.equal(sk.focus, 'sub'); P.setFocus(sk, 'nimporte'); assert.equal(sk.focus, null);
  P.setDetente(sk, false); assert.equal(sk.detente, false);
  P.setTables(sk, 2); assert.equal(sk.options.tables, 2); P.setTables(sk, 7); assert.equal(sk.options.tables, 0);
});

test('journal : 20 actions au plus ; jours : 30 au plus', () => {
  const sk = fresh();
  for (let i = 0; i < 30; i++) P.unlock(sk, 'add', i % 6, D(1));
  assert.equal(sk.log.length, 20);
  for (let i = 1; i <= 28; i++) P.recordMain(sk, 'add', 'F', { date: `2026-01-${String(i).padStart(2, '0')}` });
  for (let i = 1; i <= 10; i++) P.recordMain(sk, 'add', 'F', { date: `2026-02-${String(i).padStart(2, '0')}` });
  assert.equal(Object.keys(sk.days).length, 30);
  assert.ok(!sk.days['2026-01-01'] && sk.days['2026-02-10']);
});

test('« à confirmer » : validée avec beaucoup d’abandons, sans jamais l’invalider', () => {
  const sk = fresh(); for (let i = 0; i < 4; i++) P.recordAbandon(sk, 'add');
  feed(sk, 'add', 'FFFFFFFFFF');
  assert.equal(P.needsConfirm(sk, 'add', 0), true);
  assert.equal(sk.tracks.add.ok[0], 1);
  const calm = fresh(); feed(calm, 'add', 'FFFFFFFFFF'); assert.equal(P.needsConfirm(calm, 'add', 0), false);
});

/* ----- Suggestions ----- */
test('suggestions : aucune sur un état neuf ; seuils respectés ; jamais appliquées', () => {
  assert.deepEqual(plain(P.suggestions(fresh(), D(10))), []);
  const sk = fresh();
  feed(sk, 'add', 'HHHHHHHHHH', { date: D(1) }); feed(sk, 'add', 'HHHHF', { date: D(2) });
  const s = P.suggestions(sk, D(3));
  assert.ok(s.some((x) => x.id === 'low:add'), JSON.stringify(s));
  assert.equal(sk.tracks.add.pos, 0, 'une suggestion ne change rien');
  const single = fresh(); feed(single, 'add', 'HHHHHHHHHH', { date: D(1) });
  assert.ok(!P.suggestions(single, D(2)).some((x) => x.id === 'low:add'), 'un seul jour ne suffit pas');
});

test('suggestions : erreur répétée 5 fois en 30 jours (prudente), parcours inactif, abandons, calcul en retard', () => {
  const sk = fresh();
  for (let i = 0; i < 5; i++) P.recordMain(sk, 'add', 'H', { errors: 1, err: 'carry_forgot', date: D(1 + i) });
  const s = P.suggestions(sk, D(20));
  const e = s.find((x) => x.id === 'err:add:h_carry_forgot');
  assert.ok(e && /Possible difficulté/.test(e.text) && /retenue oubliée/.test(e.text));
  assert.ok(s.some((x) => x.id === 'stale:add'));
  const ab = fresh(); for (let i = 0; i < 3; i++) P.recordAbandon(ab, 'sub');
  assert.ok(P.suggestions(ab, P.todayStr()).some((x) => x.id === 'ab:sub'));
  const lag = fresh(); P.unlock(lag, 'prob', 5); lag.tracks.prob.ok[5] = 1;
  assert.ok(P.suggestions(lag, D(1)).some((x) => x.id === 'calc:lag'));
});

test('fiabilité : les compteurs par jour concordent avec les statistiques, semaine et erreurs fréquentes', () => {
  const sk = fresh();
  const today = '2026-03-10';
  for (let i = 0; i < 6; i++) P.recordMain(sk, 'add', i % 3 === 0 ? 'H' : 'F', { errors: i % 3 === 0 ? 2 : 0, err: i % 3 === 0 ? 'carry_forgot' : null, date: today });
  P.recordAbandon(sk, 'add', { date: today });
  const w = P.weekSummary(sk, today);
  assert.equal(w.length, 7);
  const last = w[6];
  const st = sk.tracks.add.stat[0];
  assert.equal(last.date, today);
  assert.equal(last.cats.add.F, st.f); assert.equal(last.cats.add.H, st.h);
  assert.equal(last.cats.add.e, st.e); assert.equal(last.cats.add.ab, st.ab);
  assert.equal(w[0].played, false);
  const top = P.topErrors(sk, today, 3);
  assert.equal(top.length, 1); assert.equal(top[0].n, 2); assert.equal(top[0].type, 'h_carry_forgot');
});

test('séance préparée : lecture sûre, masque des sources, objectif indicatif', () => {
  assert.equal(P.cleanPlan(null), null);
  assert.equal(P.cleanPlan({ minutes: 12, skills: ['add'] }), null);
  assert.equal(P.cleanPlan({ minutes: 10, skills: ['x'] }), null);
  const p = plain(P.cleanPlan({ minutes: 15, skills: ['sub', 'add', 'zzz'], done: 3 }));
  assert.deepEqual(p.skills, ['add', 'sub']); assert.equal(p.target, 12); assert.equal(p.done, 3);
  assert.deepEqual([10, 15, 20, 30].map(P.planTarget), [8, 12, 16, 24]);
  const avail = { add: true, sub: true, prob: true, detente: true };
  assert.deepEqual(plain(P.planMask({ minutes: 10, skills: ['sub'] }, avail)), { add: false, sub: true, prob: false, detente: false });
  assert.deepEqual(plain(P.planMask(null, avail)), avail);
  // aucune source utilisable parmi les choisies : on ne bloque jamais le jeu
  assert.deepEqual(plain(P.planMask({ minutes: 10, skills: ['prob'] }, { add: true, sub: true })), { add: true, sub: true });
});

test('conseils de séance : prudents, jamais de conclusion hâtive', () => {
  const sk = fresh();
  assert.equal(P.sessionAdvice(sk, { ex: 0 }).length, 1);
  const adv = P.sessionAdvice(sk, { ex: 6, ab: 0, errs: { carry_forgot: 3, off1: 1 }, worked: { add: { done: 4, first: 1 }, sub: { done: 3, first: 3 } } }, D(10));
  assert.ok(adv.some((t) => /Reprendre additions/.test(t)));
  assert.ok(adv.some((t) => /retenue oubliée, 3 fois/.test(t)) && !adv.some((t) => /décalage/.test(t)));
  assert.ok(adv.some((t) => /soustractions.*premier coup/i.test(t)));
  assert.ok(adv.some((t) => /problèmes/.test(t)));   // non travaillé et jamais pratiqué
});

test('matériel à manipuler : champ facultatif conservé, jamais obligatoire', () => {
  const sk = fresh();
  P.recordMain(sk, 'add', 'H', { errors: 0, manip: true, date: D(10) });
  P.recordMain(sk, 'add', 'F', { errors: 0, date: D(10) });
  const st = sk.tracks.add.stat[0];
  assert.equal(st.m, 1); assert.equal(st.h, 1); assert.equal(st.f, 1);
  const back = P.inspect(plain(sk));
  assert.equal(back.skills.tracks.add.stat[0].m, 1);
  assert.equal(fresh().tracks.add.stat[0].m, undefined);   // la forme d'origine ne change pas
});

test('séance préparée : types, mini-jeux, objectif (champs facultatifs, anciennes séances inchangées)', () => {
  const base = plain(P.cleanPlan({ minutes: 10, skills: ['add'] }));
  assert.ok(!('types' in base) && !('games' in base) && !('obj' in base));
  const p = plain(P.cleanPlan({ minutes: 20, skills: ['add', 'sub'], types: ['trous', 'zzz', 'calcul'], games: ['parking', 'x'], obj: 'revoir' }));
  assert.deepEqual(p.types, ['calcul', 'trous']); assert.deepEqual(p.games, ['parking']); assert.equal(p.obj, 'revoir');
  assert.ok(!('games' in plain(P.cleanPlan({ minutes: 10, skills: ['add'], games: P.PLAN_GAMES }))), 'tous les jeux = aucune restriction');
  const avail = { add: true, sub: true, prob: true, detente: true };
  const only = P.planSources({ minutes: 10, skills: ['add', 'sub'], types: ['trous', 'droite'] }, avail);
  assert.deepEqual(plain(only.mask), { add: false, sub: false, prob: false, detente: true }); assert.deepEqual(plain(only.formats), ['hole', 'line']);
  const mixed = P.planSources({ minutes: 10, skills: ['add', 'sub'], types: ['calcul', 'trous'] }, avail);
  assert.deepEqual(plain(mixed.mask), { add: true, sub: true, prob: false, detente: true });
  assert.equal(P.planSources({ minutes: 10, skills: ['add'] }, avail).formats, null);
  assert.deepEqual(plain(P.planGames({ minutes: 10, skills: ['add'], games: ['station'] }, { route: 1, station: 2, peage: 3 })), { station: 2 });
  assert.deepEqual(plain(P.planGames({ minutes: 10, skills: ['add'], games: ['parking'] }, { route: 1 })), { route: 1 });
});

test('progrès de l’enfant : étapes gagnées et persévérance seulement', () => {
  const sk = P.defaultSkills(); sk.tracks.add.ok[0] = 1; sk.tracks.add.ok[1] = 2; sk.tracks.add.pos = 2; sk.tracks.sub.stat[0].h = 3;
  const c = plain(P.childProgress(sk));
  assert.equal(c.tracks[0].done, 2); assert.equal(c.tracks[0].steps[2].current, true); assert.equal(c.tracks[1].done, 0); assert.equal(c.persevered, 3);
  assert.deepEqual(plain(P.cleanPlan({ minutes: 10, skills: ['add'] })).hasOwnProperty('x'), false);
});
