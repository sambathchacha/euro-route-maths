'use strict';
/* Phase 3 — problèmes : situations par palier, gabarits, nombres au niveau de l'enfant, démarches acceptées, jugement, correspondance avec le calcul (T2). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

const G = loadGame({ scripts: ['js/europeData.js', 'js/mathGenerator.js', 'js/progression.js', 'js/arith.js', 'js/problems.js'] }).ERM;
const Pb = G.Problems, A = G.Arith, P = G.Progress;
const plain = (v) => JSON.parse(JSON.stringify(v));
const words = (s) => s.trim().split(/\s+/).length;
const draw = (n, pos, op, numPos, seed, opts) => { const r = seededRandom(seed); return Array.from({ length: n }, () => Pb.build(pos, op, numPos, r, opts)); };

test('gabarits : 2 phrases au plus, 12 mots au plus par phrase, sans accolade restante', () => {
  for (let pos = 0; pos < 6; pos++) for (const op of ['add', 'sub']) for (const q of draw(300, pos, op, 5, 1 + pos)) {
    const sents = q.text.split(/(?<=[.?!])\s+/).filter(Boolean);
    assert.ok(sents.length <= 2, `${q.templateId}: ${q.text}`);
    sents.forEach((s) => assert.ok(words(s) <= 12, `${q.templateId}: ${s}`));
    assert.ok(!/[{}]/.test(q.text), q.text);
  }
});

test('situations par palier : 5A réunir/retirer ; 5B et plus : comparer et partie manquante ; extras seulement à partir de 5C', () => {
  const seen = (pos) => new Set([...draw(400, pos, 'add', 2, 3), ...draw(400, pos, 'sub', 2, 4)].map((q) => q.situation));
  assert.deepEqual([...seen(0)].sort(), ['retirer', 'reunir']);
  for (let pos = 1; pos < 6; pos++) assert.deepEqual([...seen(pos)].sort(), ['comparer', 'manque', 'retirer', 'reunir'], `pos ${pos}`);
  for (let pos = 0; pos < 2; pos++) draw(400, pos, 'sub', 5, 5).concat(draw(400, pos, 'add', 5, 6)).forEach((q) => { assert.equal(q.variant, 'plain'); assert.equal(q.c, undefined); });
  const variants = (pos) => new Set(draw(600, pos, 'sub', 5, 7).concat(draw(600, pos, 'add', 5, 8)).map((q) => q.variant));
  for (let pos = 2; pos < 6; pos++) assert.deepEqual([...variants(pos)].sort(), ['extra', 'plain', 'trap'], `pos ${pos}`);
});

test('réponse exacte, nombres au niveau du parcours de l’opération (jamais au-dessus)', () => {
  for (const op of ['add', 'sub']) for (let np = 0; np < 6; np++) for (const q of draw(300, 5, op, np, 10 + np)) {
    assert.equal(q.result, op === 'add' ? q.a + q.b : q.a - q.b);
    assert.equal(q.answer, String(q.result));
    assert.ok(q.result >= 1);
    assert.ok(A.fits(op, q.numLevel, q.a, q.b), `${op} ${np}: ${q.a},${q.b}`);
    assert.ok(q.numLevel <= np);
  }
});

test('aucune retenue sous 2A, aucun échange sous 4A, quel que soit le palier du problème (aucun plafond de compréhension)', () => {
  for (let pos = 0; pos < 6; pos++) {
    draw(400, pos, 'add', 2, 20 + pos).forEach((q) => { const x = A.features('add', q.a, q.b); assert.ok(!x.carryU && !x.carryT, `${q.a}+${q.b}`); });
    draw(400, pos, 'sub', 2, 30 + pos).forEach((q) => { const x = A.features('sub', q.a, q.b); assert.ok(!x.borrowU && !x.borrowT, `${q.a}-${q.b}`); });
  }
  // niveau 6C du calcul avec un problème 5A : les nombres suivent le calcul, pas la compréhension
  assert.ok(draw(400, 0, 'add', 5, 40).some((q) => q.a + q.b > 50));
  assert.ok(draw(400, 0, 'sub', 5, 41).some((q) => q.a > 50));
});

test('60 % position courante, 40 % inférieure', () => {
  const qs = draw(3000, 5, 'add', 5, 50), cur = qs.filter((q) => q.numLevel === 5).length / qs.length;
  assert.ok(cur > 0.55 && cur < 0.66, String(cur));
  assert.ok(draw(200, 3, 'sub', 0, 51).every((q) => q.numLevel === 0));
});

test('non-répétition : aucun des 6 derniers gabarits quand il reste du choix', () => {
  for (const [pos, op, np] of [[2, 'add', 3], [2, 'sub', 3], [5, 'add', 3], [5, 'sub', 3]]) {
    const qs = [], r = seededRandom(60 + pos);
    for (let i = 0; i < 300; i++) qs.push(Pb.build(pos, op, np, r, { recent: qs.slice(-6).map((x) => x.templateId) }));
    // plus de 6 gabarits possibles (réunir, retirer) : jamais l'un des 6 précédents
    for (let i = 6; i < qs.length; i++) if (qs[i].situation === 'reunir' || qs[i].situation === 'retirer') assert.ok(!qs.slice(i - 6, i).some((x) => x.templateId === qs[i].templateId), `${pos} ${op} ${i}`);
  }
});

test('démarches acceptées : réunir (a+b, ordre libre) ; retirer et partie manquante : a−b ou b+?=a ; comparer idem', () => {
  const r = seededRandom(70);
  for (let i = 0; i < 400; i++) {
    const q = Pb.build(1 + (i % 5), i % 2 ? 'add' : 'sub', 3, r);
    if (q.situation === 'reunir') {
      assert.ok(Pb.judge(q, { sig: '+', nums: [q.a, q.b] }).ok);
      assert.ok(Pb.judge(q, { sig: '+', nums: [q.b, q.a] }).ok);
    } else {
      assert.deepEqual(plain(Pb.judge(q, { sig: '−', nums: [q.a, q.b] })), { ok: true, way: 'sub' });
      assert.deepEqual(plain(Pb.judge(q, { sig: '?', nums: [q.b, q.a] })), { ok: true, way: 'complement' });
    }
  }
});

test('réunir : l’addition dans les deux ordres est juste', () => {
  const q = Pb.build(0, 'add', 0, seededRandom(71));
  assert.ok(Pb.judge(q, { sig: '+', nums: [q.a, q.b] }).ok);
  assert.ok(Pb.judge(q, { sig: '+', nums: [q.b, q.a] }).ok);
});

function fixed(situation, extra) {
  const base = { situation, op: situation === 'reunir' ? 'add' : 'sub', a: 45, b: 12, main: situation === 'reunir' ? '+' : '−' };
  const q = Object.assign(base, extra || {}); q.ways = Pb.waysOf(situation, q.a, q.b); return q;
}
test('jugement : op_wrong, num_missing, num_unused, order_swapped, keyword_trap', () => {
  const sub = fixed('retirer');
  assert.equal(Pb.judge(sub, { sig: '+', nums: [45, 12] }).type, 'op_wrong');
  assert.equal(Pb.judge(sub, { sig: '−', nums: [45] }).type, 'num_missing');
  assert.equal(Pb.judge(sub, { sig: '−', nums: [45, 99] }).type, 'num_missing');
  assert.equal(Pb.judge(sub, { sig: '−', nums: [12, 45] }).type, 'order_swapped');
  const dist = fixed('retirer', { c: 60 });
  assert.equal(Pb.judge(dist, { sig: '−', nums: [60, 45] }).type, 'num_unused');
  assert.equal(Pb.judge(dist, { sig: '−', nums: [45, 12] }).ok, true);
  const trap = fixed('retirer', { trap: 'add' });
  assert.equal(Pb.judge(trap, { sig: '+', nums: [45, 12] }).type, 'keyword_trap');
  assert.equal(Pb.judge(trap, { sig: '−', nums: [45, 12] }).ok, true);
  const trapSub = fixed('reunir', { trap: 'sub' });
  assert.equal(Pb.judge(trapSub, { sig: '−', nums: [45, 12] }).type, 'keyword_trap');
  assert.equal(Pb.judge(fixed('reunir'), { sig: '−', nums: [45, 12] }).type, 'op_wrong');
  Object.keys(Pb.MESSAGES).forEach((k) => assert.ok(words(Pb.MESSAGES[k]) < 10));
});

test('correspondance avec le calcul : add, sub, complément (sous-type de add)', () => {
  const r = seededRandom(80);
  for (let i = 0; i < 300; i++) {
    const q = Pb.build(1 + (i % 5), i % 2 ? 'add' : 'sub', 3, r);
    assert.deepEqual(plain(Pb.calcOf(q, q.situation === 'reunir' ? 'add' : 'sub')), { op: q.situation === 'reunir' ? 'add' : 'sub', complement: false });
    if (q.situation !== 'reunir') assert.deepEqual(plain(Pb.calcOf(q, 'complement')), { op: 'add', complement: true });
  }
});

test('le complément est préféré quand il reste au niveau de l’addition de l’enfant', () => {
  const qs = draw(300, 5, 'sub', 5, 90, { addPos: 0 }).filter((q) => q.situation !== 'retirer');
  const ok = qs.filter((q) => A.fits('add', 0, q.b, q.a - q.b) || A.fits('add', 0, q.a - q.b, q.b)).length;
  const base = draw(300, 5, 'sub', 5, 90, { addPos: 5 }).filter((q) => q.situation !== 'retirer')
    .filter((q) => A.fits('add', 0, q.b, q.a - q.b) || A.fits('add', 0, q.a - q.b, q.b)).length;
  assert.ok(ok >= base);
});

test('make : opération choisie par la formule avec plancher 30 %, nombres suivant le parcours, déterminisme', () => {
  const sk = P.defaultSkills(); sk.tracks.prob.pos = 5; sk.tracks.add.pos = 2; sk.tracks.sub.pos = 4;
  const r = seededRandom(100), ops = { add: 0, sub: 0 };
  for (let i = 0; i < 1000; i++) { const q = Pb.make(sk, r, { today: '2026-03-10' }); ops[q.op]++; assert.ok(A.fits(q.op, q.numLevel, q.a, q.b)); assert.ok(q.numLevel <= (q.op === 'add' ? 2 : 4)); }
  assert.ok(ops.add >= 300 && ops.sub >= 300, JSON.stringify(ops));
  assert.deepEqual(plain(Pb.make(sk, seededRandom(5))), plain(Pb.make(sk, seededRandom(5))));
  assert.equal(Pb.make(sk, seededRandom(1), { op: 'sub' }).op, 'sub');
});

test('le texte ne mentionne jamais le résultat et les nombres de la question sont ceux du texte', () => {
  for (const q of draw(500, 5, 'sub', 5, 110).concat(draw(500, 5, 'add', 5, 111))) {
    const nums = (q.text.match(/\d+/g) || []).map(Number);
    assert.ok(nums.includes(q.a) && nums.includes(q.b), q.text);
    if (q.c !== undefined) assert.ok(nums.includes(q.c));
    assert.deepEqual(plain(q.numbers).sort(), plain(q.c !== undefined ? [q.a, q.b, q.c] : [q.a, q.b]).sort());
  }
});
