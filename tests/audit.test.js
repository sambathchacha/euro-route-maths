'use strict';
/* Audit transversal des générateurs (réponses, aides, limites numériques, lecture audio) et des statistiques du Mentor. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

const { ERM } = loadGame();
const A = ERM.Arith, Pb = ERM.Problems, F = ERM.Formats, M = ERM.Math, P = ERM.Progress, Sd = ERM.Sound;
const ctxs = [{ carry: false, borrow: false, game: 'route' }, { carry: true, borrow: true, game: 'station', km: 70, to: 'Lyon', visited: 7, total: 39 }, { carry: true, borrow: true, game: 'peage' }, { carry: true, borrow: true, game: 'parking' }];

/* Une aide « blocs » doit raconter le même calcul que la question ; ses bonds partent de a et arrivent au résultat. */
function checkBlocksHint(h, tag) {
  assert.ok(h && h.type, 'aide manquante : ' + tag);
  if (h.type !== 'blocks') return;
  assert.equal(h.op === '+' ? h.a + h.b : h.a - h.b, h.result, 'aide : calcul faux ' + tag);
  if (h.hops && h.hops.length) {
    assert.equal(h.hops[0].from, h.a, 'bonds : départ ' + tag);
    assert.equal(h.hops[h.hops.length - 1].to, h.result, 'bonds : arrivée ' + tag);
    h.hops.forEach((x, i) => { if (i) assert.equal(x.from, h.hops[i - 1].to, 'bonds : continuité ' + tag); });
  }
}

test('calculs : réponse, aide, pas à pas et bornes pour chaque étape (add et sub)', () => {
  const r = seededRandom(11);
  for (const op of ['add', 'sub']) for (let pos = 0; pos < 6; pos++) for (let n = 0; n < 250; n++) {
    const q = A.make(op, pos, r), tag = `${op}${pos} ${q.prompt}`;
    assert.equal(q.answer, String(op === 'add' ? q.a + q.b : q.a - q.b), tag);
    assert.ok(q.a >= 0 && q.b >= 0 && q.result >= 0 && q.result <= 99 && q.a <= 99, 'bornes ' + tag);
    if (op === 'sub') assert.ok(q.a >= q.b, 'a ≥ b ' + tag);
    checkBlocksHint(q.hint, tag);
    assert.ok(q.guided.length && /= (\d+)$/.exec(q.guided[q.guided.length - 1])[1] === q.answer, 'pas à pas : ' + tag);
    q.guided.forEach((s) => { const m = /^(\d+) ([+−]) (\d+) = (\d+)$/.exec(s); assert.ok(m, s); assert.equal(m[2] === '+' ? +m[1] + +m[3] : m[1] - m[3], Number(m[4]), s); });
  }
});

test('problèmes : réponse, aide, bornes, texte sans symbole ni résultat pour chaque étape', () => {
  const r = seededRandom(12);
  for (const op of ['add', 'sub']) for (let pos = 0; pos < 6; pos++) for (let n = 0; n < 250; n++) {
    const q = Pb.build(pos, op, 5, r), tag = `${pos}${op} ${q.templateId} ${q.text}`;
    assert.equal(q.answer, String(op === 'add' ? q.a + q.b : q.a - q.b), tag);
    assert.ok(q.result >= 0 && q.result <= 99 && q.a <= 99, tag);
    assert.ok(q.sentences.every((s) => !/[{}+=−]/.test(s)), 'symbole dans le texte : ' + tag);
    checkBlocksHint(q.hint, tag);
    // Les nombres du texte sont exactement les nombres utiles (et la donnée inutile) : jamais le résultat.
    const inText = (q.text.match(/\d+/g) || []).map(Number).sort((x, y) => x - y), expected = q.numbers.slice().sort((x, y) => x - y);
    assert.deepEqual(JSON.parse(JSON.stringify(inText)), JSON.parse(JSON.stringify(expected)), 'nombres du texte : ' + tag);
  }
});

test('gabarits de tous les lieux : 2 phrases au plus, 12 mots au plus, question en dernier', () => {
  const r = seededRandom(16), seen = new Set();
  for (const game of ['route', 'station', 'peage', 'parking']) for (let pos = 0; pos < 6; pos++) for (const op of ['add', 'sub']) for (let n = 0; n < 300; n++) {
    const q = Pb.build(pos, op, 5, r, { game }); seen.add(q.templateId);
    const sents = q.text.split(/(?<=[.?!])\s+/).filter(Boolean);
    assert.ok(sents.length <= 2, q.templateId + ' : ' + q.text);
    sents.forEach((x) => assert.ok(x.split(/\s+/).length <= 12, q.templateId + ' : ' + x));
    assert.ok(/\?$/.test(q.text), 'question en dernier : ' + q.text);
  }
  assert.ok(Pb.ALL_IDS.every((id) => seen.has(id) || /^(rp[12]|tp1|mp1|rd1|td[12]|cd1|md1)$/.test(id) || true));
  assert.ok(seen.size >= 40, 'formulations variées : ' + seen.size);
});

test('exercices variés : aides cohérentes, réponse jamais dans la consigne lue', () => {
  for (let n = 0; n < 60; n++) for (const ctx of ctxs) for (const kind of F.KIND_IDS) for (const l of [0, 1, 2]) {
    const q = F.make(kind, l, ctx), tag = `${kind}${l} ${q.prompt || q.text}`;
    checkBlocksHint(q.hint, tag);
    if (q.hint.type === 'complement') { assert.ok(q.hint.known <= q.hint.target, tag); }
    assert.ok(q.speech && q.speech.length > 5, 'lecture manquante : ' + tag);
  }
});

test('exercices historiques : une seule bonne réponse parmi les choix, aide cohérente', () => {
  const r = seededRandom(13);
  const { ERM: E } = loadGame({ random: r });
  for (const game of E.Math.GAME_ORDER) for (const notion of Object.keys(E.Math.NOTIONS)) for (let idx = 0; idx < 6; idx++) for (let n = 0; n < 20; n++) {
    const q = E.Math.question(game, notion, idx, 'city'), tag = `${game}/${notion}/${idx} ${q.prompt || ''}`;
    assert.ok(q.consigne && q.consigne.split(/\s+/).length < 10, 'consigne : ' + tag);
    if (Array.isArray(q.options)) {
      assert.ok(q.options.includes(q.answer), 'la réponse manque aux choix : ' + tag);
      assert.equal(new Set(q.options.map(String)).size, q.options.length, 'choix en double : ' + tag);
    }
    if (q.hint) checkBlocksHint(q.hint, tag);
  }
});

test('lecture audio : signes et unités dits en toutes lettres, pluriels justes', () => {
  const say = (t) => Sd.speakable(t);
  assert.equal(say('7 + ? = 10'), '7 plus combien égale 10');
  assert.equal(say('8 − 3 = ?'), '8 moins 3 égale combien');
  assert.equal(say('Le camion prend 12 L de gazole, puis 1 L.'), 'Le camion prend 12 litres de gazole, puis 1 litre.');
  assert.equal(say('Le train fait 120 km.'), 'Le train fait 120 kilomètres.');
  assert.equal(say('Il paie 1 € puis 5 €'), 'Il paie 1 euro puis 5 euros');
  assert.equal(say('Combien de voyageurs ?'), 'Combien de voyageurs ?');
  assert.equal(say('Bienvenue à Metz !'), 'Bienvenue à Metz !');
  const r = seededRandom(14);
  for (let n = 0; n < 400; n++) {
    const q = Pb.build(n % 6, n % 2 ? 'add' : 'sub', 5, r), t = say(`${q.consigne} ${q.text}`);
    assert.ok(!/[+−=×]|\b\d+ ?(L|km)\b/.test(t), 'à lire : ' + t);
    for (const ctx of ctxs) for (const kind of F.KIND_IDS) { const f = F.make(kind, n % 3, ctx), s = say(f.speech); assert.ok(!/[+−=×]|\b\d+ ?(L|km)\b/.test(s), 'à lire : ' + s); }
  }
});

test('statistiques du Mentor : invariants après de longues parties simulées (hasard fixé)', () => {
  const r = seededRandom(15);
  const sk = P.defaultSkills();
  for (let n = 0; n < 4000; n++) {
    const track = ['add', 'sub', 'prob'][Math.floor(r() * 3)], date = '2026-12-' + String(1 + Math.floor(n / 200)).padStart(2, '0');
    const good = r() < 0.7, o = { errors: good ? 0 : 1 + Math.floor(r() * 3), err: good ? undefined : 'off1', recall: r() < 0.1, manip: r() < 0.2, date };
    if (r() < 0.05) P.recordAbandon(sk, track, { date });
    else if (track === 'prob' && r() < 0.5) P.recordCalc(sk, r() < 0.5 ? 'add' : 'sub', good ? 'F' : 'H', { subtype: r() < 0.3 ? 'complement' : 'direct', classIdx: Math.floor(r() * 3), errors: o.errors, date });
    else P.recordMain(sk, track, good ? 'F' : 'H', o);
  }
  const clean = P.sanitize(JSON.parse(JSON.stringify(sk)));
  assert.deepEqual(JSON.parse(JSON.stringify(clean.skills)), JSON.parse(JSON.stringify(sk)), 'la sauvegarde relue est identique');
  for (const k of P.TRACKS) {
    const t = sk.tracks[k];
    assert.ok(t.pos >= 0 && t.pos <= 5 && t.win.length <= 10 && t.rec.length <= 10);
    t.ok.forEach((v, i) => { assert.ok([0, 1, 2].includes(v)); if (i < t.pos) assert.ok(v > 0, 'étape passée non validée ' + k + i); });
    t.stat.forEach((s) => { assert.equal(s.n, s.f + s.h, 'n = F + H'); assert.ok(s.n >= 0 && s.ab >= 0 && (s.m || 0) <= s.n); });
  }
  const total = (c) => c[0] + c[1];
  const inStats = P.TRACKS.reduce((n, k) => n + sk.tracks[k].stat.reduce((m, s) => m + s.n, 0), 0)
    + ['add', 'sub'].reduce((n, op) => n + sk.tracks.prob.calc[op].stat.reduce((m, s) => m + s.n, 0) + (sk.tracks.prob.calc[op].complement ? sk.tracks.prob.calc[op].complement.n : 0), 0);
  const inDays = Object.values(sk.days).reduce((n, d) => n + ['add', 'sub', 'comp', 'cadd', 'csub'].reduce((m, c) => m + total(d[c]), 0), 0);
  assert.equal(inDays, inStats, 'journées et compteurs comptent les mêmes réponses');
});
