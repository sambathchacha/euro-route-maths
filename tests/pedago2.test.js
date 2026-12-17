'use strict';
/* Séance de découverte, observations du Mentor, activités hors du jeu, exemple plus simple, « que cherche-t-on ? ». */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

const { ERM } = loadGame();
const P = ERM.Progress, Pb = ERM.Problems;
const plain = (v) => JSON.parse(JSON.stringify(v));

test('découverte : 16 étapes, du plus accessible au plus exigeant, jamais au-delà de l’étape 3 du scénario', () => {
  assert.equal(P.DISC_SCRIPT.length, 16);
  assert.deepEqual(plain(P.DISC_SCRIPT.slice(0, 4)), [['add', 0], ['add', 0], ['sub', 0], ['sub', 0]]);
  for (const k of ['add', 'sub', 'prob']) { const pos = P.DISC_SCRIPT.filter((s) => s[0] === k).map((s) => s[1]); assert.deepEqual(pos, pos.slice().sort((a, b) => a - b), k + ' : ordre croissant'); assert.ok(pos.length >= 4 && pos.every((x) => x <= 2)); }
  assert.equal(P.planTarget(20), P.DISC_SCRIPT.length, 'durée indicative 20 min ↔ 16 exercices');
});

test('découverte : étapes servies dans l’ordre, notées à part, terminée après 16 réponses ; ne touche pas aux compétences', () => {
  const sk = P.defaultSkills(), ref = JSON.stringify(sk), d = P.newDisc('2026-12-16');
  for (let i = 0; i < 16; i++) {
    const st = P.discStep(d); assert.deepEqual([st.k, st.pos, st.i], [...P.DISC_SCRIPT[i], i]);
    assert.equal(P.discNote(d, { k: st.k, pos: st.pos, ok: i % 3 ? 1 : 0, m: 0, e: i % 3 ? 0 : 2 }), true);
  }
  assert.equal(P.discStep(d), null); assert.equal(d.done, true);
  assert.equal(P.discNote(d, { k: 'add', pos: 0, ok: 1 }), false, 'pas d’entrée au-delà du scénario');
  assert.equal(JSON.stringify(sk), ref);
});

test('découverte : lecture sûre des données enregistrées', () => {
  assert.equal(P.cleanDisc(null), null); assert.equal(P.cleanDisc('x'), null);
  const d = P.cleanDisc({ log: [{ k: 'add', pos: 0, ok: 1 }, { k: 'zzz', pos: 0 }, { k: 'sub', pos: 9 }, { k: 'prob', pos: 1, ok: 0, m: 1, e: 3 }, null], at: 'pas une date' });
  assert.deepEqual(plain(d), { log: [{ k: 'add', pos: 0, ok: 1, m: 0, e: 0 }, { k: 'prob', pos: 1, ok: 0, m: 1, e: 3 }], at: '', done: false });
});

test('découverte : départ suggéré prudent (jamais au-dessus de la plus haute étape testée, ni si une étape n’est pas acquise)', () => {
  const mk = (rows) => ({ log: rows.map(([k, pos, ok]) => ({ k, pos, ok, m: 0, e: 0 })) });
  let s = P.discSummary(mk([['add', 0, 1], ['add', 0, 1], ['add', 1, 1], ['add', 1, 1], ['add', 2, 1], ['add', 2, 1]]));
  assert.equal(s.start.add, 2, 'tout réussi : on part de la dernière étape testée'); assert.equal(s.start.sub, 0, 'non testé : étape 1');
  s = P.discSummary(mk([['sub', 0, 1], ['sub', 0, 1], ['sub', 1, 1], ['sub', 1, 0], ['sub', 2, 1], ['sub', 2, 1]]));
  assert.equal(s.start.sub, 1, 'une étape non réussie seule arrête la lecture');
  s = P.discSummary(mk([['prob', 0, 0], ['prob', 0, 1]]));
  assert.equal(s.start.prob, 0);
  assert.deepEqual(plain(s.rows.prob), [{ pos: 0, n: 2, f: 1, m: 0 }]);
});

test('observations : texte nettoyé, 500 caractères et 30 notes au plus, vides refusées', () => {
  const n = [];
  assert.equal(P.addNote(n, '   '), false); assert.equal(P.addNote(n, null), false);
  assert.equal(P.addNote(n, '  a  compté\n sur ses doigts ', '2026-12-16'), true);
  assert.deepEqual(plain(n), [{ d: '2026-12-16', t: 'a compté sur ses doigts' }]);
  P.addNote(n, 'x'.repeat(900)); assert.equal(n[1].t.length, 500);
  for (let i = 0; i < 40; i++) P.addNote(n, 'note ' + i);
  assert.equal(n.length, 30); assert.equal(n[29].t, 'note 39');
  assert.deepEqual(plain(P.cleanNotes([{ d: 'x', t: ' ok ' }, { t: '' }, 3, { t: 5 }])), [{ d: '', t: 'ok' }]);
  assert.deepEqual(plain(P.cleanNotes('rien')), []);
});

test('activités hors du jeu : de l’étape en cours et des erreurs récurrentes, 4 au plus, sans écran', () => {
  const sk = P.defaultSkills(); sk.tracks.add.pos = 3;
  const out = P.offlineActivities(sk, { worked: { add: { done: 5, first: 1 }, sub: { done: 5, first: 5 } }, errs: { carry_forgot: 3 } });
  assert.ok(out.length >= 2 && out.length <= 4);
  assert.ok(out[0].startsWith('Additions (étape 2A)'), out[0]);
  assert.ok(out.some((t) => /Retenue/.test(t)), 'erreur récurrente → piste ciblée');
  assert.ok(P.offlineActivities(sk, {}).length >= 1);
  for (const t of out) assert.ok(!/application|écran|jeu vidéo/i.test(t.replace(/Jeu du/g, '')), t);
});

test('séance préparée : le drapeau « découverte » est conservé et rien d’autre n’est ajouté', () => {
  const p = P.cleanPlan({ minutes: 20, skills: ['add', 'sub', 'prob'], disc: true, done: 3 });
  assert.equal(p.disc, true);
  assert.equal(P.cleanPlan({ minutes: 20, skills: ['add'], disc: 'oui' }).disc, undefined);
});

test('problèmes : « que cherche-t-on ? » pour chaque situation, court et sans le résultat', () => {
  const r = seededRandom(21);
  for (let n = 0; n < 400; n++) {
    const q = Pb.build(n % 6, n % 2 ? 'sub' : 'add', 3, r);
    assert.ok(q.look && Pb.lookOf(q) === q.look && q.look.split(/\s+/).length <= 12 && !/\d/.test(q.look), q.look);
  }
  assert.equal(new Set(Object.values(Pb.LOOKS)).size, 4);
});

test('problèmes : exemple plus simple = même situation, petits nombres, sans retenue, réponse juste', () => {
  const r = seededRandom(22);
  for (let n = 0; n < 600; n++) {
    const q = Pb.build(n % 6, n % 2 ? 'sub' : 'add', 5, r), e = Pb.simpler(q, r);
    assert.equal(e.situation, q.situation); assert.equal(e.op, q.op);
    assert.ok(e.a <= 10 && e.b >= 1 && e.result >= 1 && e.result <= 10, JSON.stringify([e.a, e.b]));
    assert.equal(e.answer, String(q.op === 'add' ? e.a + e.b : e.a - e.b));
    if (q.op === 'sub') assert.ok(e.a > e.b);
    assert.ok(!/[{}]/.test(e.text) && e.sentences.length === 2, e.text);
    assert.deepEqual(plain((e.text.match(/\d+/g) || []).map(Number).sort((x, y) => x - y)), [e.a, e.b].sort((x, y) => x - y), e.text);
    const sents = e.text.split(/(?<=[.?!])\s+/); sents.forEach((s) => assert.ok(s.split(/\s+/).length <= 12, s));
  }
});

/* ---------- V4.1 : suivi dans le temps, familles d'erreurs, séance conseillée, aides des problèmes ---------- */
function playedSkills() {
  const s = P.defaultSkills();
  const day = (d, cat, F, H, x) => { s.days[d] = { add: [0, 0, 0, 0], sub: [0, 0, 0, 0], comp: [0, 0, 0, 0], cadd: [0, 0, 0, 0], csub: [0, 0, 0, 0], x: x || {} }; s.days[d][cat] = [F, H, 0, 0]; };
  day('2026-11-20', 'sub', 2, 3, { 'sub:h_swap_col': 2 });
  day('2026-12-10', 'sub', 2, 4, { 'sub:h_swap_col': 3, 'comp:h_keyword_trap': 2 });
  day('2026-12-15', 'add', 6, 0);
  return s;
}
test('V4.1 suivi : jours joués, familles d’erreurs (hypothèses) et tendance, lecture seule', () => {
  const s = playedSkills(), ref = JSON.stringify(s);
  const tl = plain(P.timeline(s, '2026-12-17'));
  assert.deepEqual(tl.map((d) => [d.date, d.F, d.H]), [['2026-11-20', 2, 3], ['2026-12-10', 2, 4], ['2026-12-15', 6, 0]]);
  const fams = plain(P.errorFamilies(s, '2026-12-17'));
  assert.equal(fams[0].fam, 'calc'); assert.equal(fams[0].n, 5); assert.equal(fams[0].trend, 'en hausse');
  assert.equal(fams[1].fam, 'comp'); assert.equal(fams[1].trend, 'nouveau');
  assert.equal(JSON.stringify(s), ref, 'rien n’est écrit');
});
test('V4.1 séance conseillée : parcours fragile à revoir, types liés aux difficultés, jamais de changement de palier', () => {
  const s = playedSkills(), pos = JSON.stringify(['add', 'sub', 'prob'].map((k) => s.tracks[k].pos));
  const np = plain(P.nextPlan(s, '2026-12-17'));
  assert.ok(np.skills.includes('sub')); assert.equal(np.obj, 'revoir');
  assert.ok(np.types.includes('calcul') && np.types.includes('probleme'));
  const plan = P.cleanPlan(Object.assign({ minutes: 15, done: 0 }, np));
  assert.ok(plan && plan.obj === 'revoir');
  const src = P.planSources(plan, { add: 1, sub: 1, prob: 1, detente: 1, legacy: 1 });
  assert.ok(src.mask.sub, 'le parcours conseillé reste servi');
  assert.equal(JSON.stringify(['add', 'sub', 'prob'].map((k) => s.tracks[k].pos)), pos);
  const quiet = plain(P.nextPlan(P.defaultSkills(), '2026-12-17'));
  assert.equal(quiet.obj, 'consolider'); assert.ok(quiet.why.length >= 1);
});
test('V4.1 suivi : anciennes sauvegardes (sans champ « m », jours incomplets) lues sans erreur', () => {
  const old = P.sanitize({ v: 1, tracks: { add: { pos: 2, stat: [{ n: 3, f: 2, h: 1, e: 1, ab: 0 }] } }, days: { '2026-12-01': { add: [1, 1, 0, 0] } } });
  const sk = old.skills || old;
  assert.doesNotThrow(() => { P.timeline(sk, '2026-12-17'); P.errorFamilies(sk, '2026-12-17'); P.autonomy(sk); P.nextPlan(sk, '2026-12-17'); });
  assert.equal(P.autonomy(sk).add.m, 0);
});
test('V4.1 problèmes : cohérence, vérification, schéma ; nouvelles structures (état initial inconnu, comparaison inversée) justes', () => {
  const r = seededRandom(5);
  const add = Pb.build(3, 'add', 1, r, {});
  assert.equal(Pb.coherence(add, add.answer), ''); assert.match(Pb.coherence(add, Math.max(add.a, add.b)), /plus grande/);
  assert.equal(Pb.coherence(add, ''), '');
  const ids = new Set();
  for (let i = 0; i < 3000; i++) { const p = Pb.build(2 + (i % 4), i % 2 ? 'sub' : 'add', 2, r, {}); ids.add(p.templateId); }
  ['ri1', 'ri2', 'ri3', 'rc1', 'cc1', 'mi1', 'mi2'].forEach((id) => assert.ok(ids.has(id), id + ' servi à partir de 5C'));
  for (let i = 0; i < 400; i++) { const p = Pb.build(i % 2, i % 4 < 2 ? 'add' : 'sub', 1, r, {}); assert.ok(!['ri1', 'mi1', 'cc1', 'rc1'].includes(p.templateId), 'structure difficile avant 5C'); }
});
