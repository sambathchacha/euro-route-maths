'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame } = require('./helpers/load-game');
const load = () => loadGame({ scripts: ['js/europeData.js', 'js/mathGenerator.js', 'js/arith.js', 'js/formats.js'] });

function ctxs() {
  return [{ carry: false, borrow: false }, { carry: true, borrow: true }].flatMap((c) => ['route', 'station', 'peage', 'parking'].map((game) => Object.assign({ game, km: 70, to: 'Lyon', visited: 7, total: 39 }, c)));
}
const words = (s) => String(s).split(/\s+/).filter(Boolean).length;

test('chaque format : réponse cohérente, plafond de niveau, consignes courtes', () => {
  const { ERM } = load();
  const F = ERM.Formats;
  for (let n = 0; n < 40; n++) for (const ctx of ctxs()) for (const kind of F.KIND_IDS) for (const l of [0, 1, 2]) {
    const q = F.make(kind, l, ctx);
    const tag = `${kind} L${l} ${JSON.stringify(ctx)} ${q.prompt || q.text}`;
    assert.equal(q.kind, 'fmt', tag); assert.equal(q.source, 'detente', tag);
    assert.ok(words(q.consigne) < 10, 'consigne : ' + q.consigne);
    if (q.text) q.text.split(/(?<=[.!?])\s+/).forEach((s) => assert.ok(words(s) <= 12, 'phrase longue : ' + s));
    if (q.answerType === 'num') {
      const a = Number(q.answer); assert.ok(Number.isInteger(a) && a >= 0 && a <= 99, tag);
      if (q.a !== undefined) { assert.ok(q.a <= [20, 50, 99][l] + 0, 'plafond ' + tag); }
    }
    assert.ok(q.hint && q.hint.type, tag);
    if (q.guided) q.guided.forEach((st) => { const m = /^(\d+) ([+−]) (\d+) = (\d+)$/.exec(st); assert.ok(m, 'étape : ' + st); const [, x, op, y, z] = m; assert.equal(op === '+' ? +x + +y : x - y, +z, st); });
  }
});

test('trous : le nombre caché rend l’égalité vraie ; pas de retenue avant l’étape 2', () => {
  const { ERM } = load();
  for (let n = 0; n < 600; n++) for (const c of [{ carry: false, borrow: false }, { carry: true, borrow: true }]) {
    const q = ERM.Formats.make('hole', n % 3, c), a = Number(q.answer);
    const eq = q.prompt.replace('?', a).replace('−', '-');
    const [l, r] = eq.split('='); assert.equal(eval(l), Number(r), q.prompt);   // eslint-disable-line no-eval
    const m = /(\d+) ([+-]) (\d+)/.exec(eq);
    if (m && !c.carry && m[2] === '+') assert.ok(Number(m[1]) % 10 + Number(m[3]) % 10 <= 9 || Number(m[3]) >= 10, 'retenue : ' + eq);
    if (m && !c.borrow && m[2] === '-') assert.ok(Number(m[1]) % 10 >= Number(m[3]) % 10 || Number(m[3]) >= 10, 'échange : ' + eq);
  }
});

test('suite, décomposition, comparaison et droite : réponses justes', () => {
  const { ERM } = load();
  for (let n = 0; n < 300; n++) {
    const s = ERM.Formats.make('missing', n % 3, {}); const k = s.seq.findIndex((x, j) => x !== null && s.seq[j + 1] !== null && s.seq[j + 1] !== undefined), d = Math.abs(s.seq[k + 1] - s.seq[k]);
    const i = s.seq.indexOf(null); const nb = s.seq[i + 1] !== null ? s.seq[i + 1] : s.seq[i - 1];
    assert.equal(Math.abs(Number(s.answer) - nb), d, s.prompt);
    const dc = ERM.Formats.make('decomp', n % 3, {});
    if (dc.visual) assert.equal(Number(dc.answer), dc.visual.n); else { const [whole, parts] = dc.prompt.split(' = '); assert.equal(eval(parts.replace('?', dc.answer)), Number(whole)); } // eslint-disable-line no-eval
    const c = ERM.Formats.make('compare', n % 3, {}), val = (o) => eval(o.label); // eslint-disable-line no-eval
    const [L, R] = c.options, bigger = val(L) > val(R) ? 'left' : 'right', lessWanted = /petit/.test(c.consigne);
    assert.equal(c.answer, lessWanted ? (bigger === 'left' ? 'right' : 'left') : bigger);
    const ln = ERM.Formats.make('line', n % 3, {}); assert.ok(ln.line.target > ln.line.lo && ln.line.target < ln.line.hi + 0.1 && ln.line.hi - ln.line.lo >= 10);
  }
});

test('voyage : données cohérentes avec le contexte', () => {
  const { ERM } = load();
  const seen = new Set();
  for (let n = 0; n < 300; n++) {
    const q = ERM.Formats.make('trip', 1, { game: 'route', km: 40, to: 'Lyon', visited: 6, total: 39, carry: true, borrow: true });
    seen.add(q.consigne);
    if (/Lyon/.test(q.text)) assert.ok(/40 km/.test(q.text), q.text);   // étape réelle de la route quand elle tient dans le niveau
  }
  assert.ok(seen.size >= 3, [...seen].join('|'));
  const st = new Set(); for (let n = 0; n < 200; n++) st.add(ERM.Formats.make('trip', 1, { game: 'station' }).consigne);
  assert.ok([...st].some((c) => /litres/.test(c)));
  const pg = new Set(); for (let n = 0; n < 200; n++) pg.add(ERM.Formats.make('trip', 1, { game: 'parking' }).consigne);
  assert.ok([...pg].some((c) => /places|voitures/.test(c)));
});

test('levelFor et pickKind', () => {
  const { ERM } = load();
  assert.equal(ERM.Formats.levelFor(0, 0), 0); assert.equal(ERM.Formats.levelFor(2, 1), 1); assert.equal(ERM.Formats.levelFor(5, 5), 2); assert.equal(ERM.Formats.levelFor(4, 5), 1);
  assert.notEqual(ERM.Formats.pickKind(['hole', 'line'], ['hole', 'hole']), 'hole');
});
