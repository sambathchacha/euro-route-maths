'use strict';
/* V4.1 — simulation de plus de 10 000 exercices (calculs des parcours, problèmes, formats variés), avec un contrôle INDÉPENDANT du générateur :
 * prédicats du plan (§3) réécrits ici, réponses recalculées, diversité mesurée. Limites : la simulation ne juge ni le sens des phrases ni la difficulté ressentie. */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

const { ERM } = loadGame();
const A = ERM.Arith, Pb = ERM.Problems, F = ERM.Formats;
const CAP = [20, 50, 99];
const u = (n) => n % 10, t = (n) => Math.floor(n / 10);

/* Prédicats du plan pédagogique §3, écrits sans passer par ERM.Arith. */
function planOk(op, pos, a, b) {
  const r = op === 'add' ? a + b : a - b;
  if (!(Number.isInteger(a) && Number.isInteger(b) && a > 0 && b > 0 && r >= 1)) return 'nombres';
  if (Math.max(a, b, r) > CAP[pos % 3] && !(op === 'add' && pos === 0 && r <= 19)) return 'plafond';
  if (op === 'add') {
    const carry = u(a) + u(b) >= 10;
    if (pos < 3 && (carry || t(a) + t(b) > 9)) return 'retenue interdite';
    if (pos >= 3 && !carry) return 'retenue attendue';
    if (pos === 5 && t(a) + t(b) + 1 > 9) return 'retenue des dizaines';
  } else {
    const borrow = u(a) < u(b);
    if (pos < 3 && (borrow || t(a) < t(b))) return 'échange interdit';
    if (pos >= 3 && !borrow) return 'échange attendu';
    if (pos === 5 && t(a) - 1 < t(b)) return 'double échange';
  }
  return '';
}

const stats = { arith: 0, prob: 0, fmt: 0 };

test('simulation : 7 200 calculs des parcours add / sub, prédicats du plan et diversité', () => {
  const rng = seededRandom(41);
  for (const op of ['add', 'sub']) for (let pos = 0; pos < 6; pos++) {
    const seen = new Set(), recent = [];
    let repeats = 0;
    for (let i = 0; i < 600; i++) {
      const q = A.make(op, pos, rng, recent.slice(-8));
      const why = planOk(op, pos, q.a, q.b);
      assert.equal(why, '', `${op} ${q.posId} ${q.a},${q.b} : ${why}`);
      assert.equal(Number(q.answer), op === 'add' ? q.a + q.b : q.a - q.b);
      const key = `${op}:${q.a},${q.b}`;
      if (recent.slice(-8).includes(key)) repeats++;
      recent.push(key); seen.add(key);
      stats.arith++;
    }
    const pool = A.pairs(op, pos, 0).length;
    assert.equal(repeats, 0, `${op} ${pos} : couple répété dans les 8 dernières questions`);
    assert.ok(seen.size >= Math.min(40, pool), `${op} ${pos} : diversité ${seen.size} couples`);
  }
});

test('simulation : 3 600 problèmes (6 positions × 2 opérations × 6 niveaux de nombres), réponses, situations, démarches et aides', () => {
  const rng = seededRandom(7), tplCount = {};
  for (let pos = 0; pos < 6; pos++) for (const op of ['add', 'sub']) for (let numPos = 0; numPos < 6; numPos++) {
    const recent = [];
    for (let i = 0; i < 50; i++) {
      const p = Pb.build(pos, op, numPos, rng, { recent: recent.slice(-6), addPos: numPos, game: ['route', 'station', 'peage', 'parking'][i % 4] });
      const tag = `${p.posId} ${op} n${numPos} ${p.templateId} : ${p.text}`;
      assert.equal(p.result, op === 'add' ? p.a + p.b : p.a - p.b, tag);
      assert.ok(p.result >= 1 && p.result <= 99, tag);
      assert.equal(planOk(op, p.numLevel, p.a, p.b), '', 'nombres hors du niveau de l’enfant : ' + tag);
      assert.ok(p.numLevel <= numPos, tag);
      assert.ok(Pb.situationsAt(pos).includes(p.situation), tag);
      if (p.variant !== 'plain') assert.ok(pos >= 2, 'variante avant 5C : ' + tag);
      assert.ok(!/\{[abc]\}/.test(p.text), tag);
      [p.a, p.b].forEach((n) => assert.ok(new RegExp(`\\b${n}\\b`).test(p.text), `nombre ${n} absent : ${tag}`));
      // La démarche principale est acceptée ; l'opération contraire jamais.
      const main = Pb.judge(p, { sig: p.main, nums: [p.a, p.b] });
      assert.ok(main.ok, tag);
      assert.equal(Pb.judge(p, { sig: p.main === '+' ? '−' : '+', nums: [p.a, p.b] }).ok, false, tag);
      // Cohérence : rien à dire sur la bonne réponse ; une réponse « dans le mauvais sens » est signalée.
      assert.equal(Pb.coherence(p, p.answer), '', tag);
      assert.notEqual(Pb.coherence(p, op === 'add' ? Math.max(p.a, p.b) : p.a + p.b), '', tag);
      // Vérification par l'opération inverse : l'égalité affichée est vraie.
      const m = /(\d+) ([+−]) (\d+) = (\d+)/.exec(Pb.checkLine(p));
      assert.equal(m[2] === '+' ? +m[1] + +m[3] : m[1] - m[3], +m[4], tag);
      // Schéma : le tout égale la somme des parties ; la quantité cherchée est la réponse.
      const sc = Pb.schema(p);
      if (sc.kind === 'compare') assert.equal(sc.big - sc.small, p.result, tag);
      else if (sc.whole === null) assert.equal(sc.parts[0] + sc.parts[1], p.result, tag);
      else assert.equal(sc.whole - sc.parts[0], p.result, tag);
      // Exemple plus simple : même situation, petits nombres, juste.
      const e = Pb.simpler(p, rng);
      assert.equal(e.situation, p.situation); assert.equal(e.result, e.op === 'add' ? e.a + e.b : e.a - e.b); assert.ok(e.a + (e.op === 'add' ? e.b : 0) <= 10);
      assert.ok(!recent.slice(-6).includes(p.templateId) || i < 2, 'gabarit répété : ' + tag);
      recent.push(p.templateId);
      tplCount[p.templateId] = (tplCount[p.templateId] || 0) + 1;
      stats.prob++;
    }
  }
  const used = Object.keys(tplCount).length;
  assert.ok(used >= Pb.ALL_IDS.length - 2, `gabarits servis : ${used} / ${Pb.ALL_IDS.length}`);
  const max = Math.max(...Object.values(tplCount));
  assert.ok(max / stats.prob < 0.05, `un gabarit domine : ${max} sur ${stats.prob}`);
});

test('simulation : 1 440 exercices variés (6 formats × 3 niveaux × 4 mini-jeux × 2 contextes), réponses entières dans le plafond', () => {
  const rng = seededRandom(3);
  for (let n = 0; n < 10; n++) for (const kind of F.KIND_IDS) for (const l of [0, 1, 2]) for (const game of ['route', 'station', 'peage', 'parking']) for (const c of [false, true]) {
    const q = F.make(kind, l, { carry: c, borrow: c, game, km: 40 + n, to: 'Metz', visited: 3, total: 39 }, rng);
    if (q.answerType === 'num') { const a = Number(q.answer); assert.ok(Number.isInteger(a) && a >= 0 && a <= CAP[l], `${kind} L${l} ${q.prompt || q.text}`); }
    else assert.ok(q.answer !== undefined && q.answer !== null, kind);
    stats.fmt++;
  }
});

test('simulation : au moins 10 000 exercices au total', (t) => {
  const total = stats.arith + stats.prob + stats.fmt;
  t.diagnostic(`calculs ${stats.arith} · problèmes ${stats.prob} · formats ${stats.fmt} · total ${total}`);
  assert.ok(total >= 10000, String(total));
});

test('problèmes : prénoms remplacés en gardant le genre des phrases (« -t-elle » → un prénom de fille)', () => {
  const rng = seededRandom(11), girls = /(Léa|Zoé|Nina|Lou|Emma|Jade|Mia)(?![a-zà-ÿ])/;
  let n = 0;
  for (let i = 0; i < 3000; i++) {
    const p = Pb.build(i % 6, i % 2 ? 'sub' : 'add', 2, rng, {});
    if (/-t-elle\b/.test(p.text)) { n++; assert.ok(girls.test(p.text), 'genre : ' + p.text); }
  }
  assert.ok(n > 50, String(n));
});
