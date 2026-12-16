'use strict';
/* Phase 2 — additions et soustractions par position : prédicats exacts, aucune question plus difficile que son niveau (T1). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

const A = loadGame({ scripts: ['js/europeData.js', 'js/mathGenerator.js', 'js/arith.js'] }).ERM.Arith;
const plain = (v) => JSON.parse(JSON.stringify(v));
const OPS = ['add', 'sub'];
const t = (n) => Math.floor(n / 10), u = (n) => n % 10;
const words = (s) => s.trim().split(/\s+/).length;
const key = (a, b) => a * 101 + b;

/* Ensemble généré (union des formes) de chaque position. */
const generated = {};
OPS.forEach((op) => { for (let p = 0; p < 6; p++) { const s = new Set(); A.FORMS[op][p].forEach((_, i) => A.pairs(op, p, i).forEach(([a, b]) => s.add(key(a, b)))); generated[`${op}:${p}`] = s; } });

test('chaque position a des formes non vides dont les parts font 100 %', () => {
  OPS.forEach((op) => { for (let p = 0; p < 6; p++) {
    assert.equal(A.FORMS[op][p].reduce((s, f) => s + f.w, 0), 100, `${op} ${p}`);
    A.FORMS[op][p].forEach((f, i) => assert.ok(A.pairs(op, p, i).length >= 9, `${A.POS_IDS[op][p]} forme ${f.id}`));
  } });
});

test('EXHAUSTIF : tout couple généré respecte le plafond de sa position (écrit séparément des formes)', () => {
  OPS.forEach((op) => { for (let p = 0; p < 6; p++) generated[`${op}:${p}`].forEach((k) => {
    const a = Math.floor(k / 101), b = k % 101;
    assert.ok(A.fits(op, p, a, b), `${A.POS_IDS[op][p]} : ${a} ${op === 'add' ? '+' : '−'} ${b} dépasse le niveau`);
  }); });
});

test('EXHAUSTIF : aucun des 10 201 couples hors plafond n’est jamais généré', () => {
  OPS.forEach((op) => { for (let p = 0; p < 6; p++) for (let a = 0; a <= 100; a++) for (let b = 0; b <= 100; b++) {
    if (!A.fits(op, p, a, b)) assert.ok(!generated[`${op}:${p}`].has(key(a, b)), `${A.POS_IDS[op][p]} ${a} ${b}`);
  } });
});

test('additions : étape 1 sans aucune retenue, étape 2 avec retenue des unités seulement', () => {
  for (let p = 0; p < 6; p++) generated[`add:${p}`].forEach((k) => {
    const a = Math.floor(k / 101), b = k % 101, carryU = u(a) + u(b) >= 10, carryT = t(a) + t(b) + (carryU ? 1 : 0) >= 10;
    assert.equal(carryU, p >= 3, `${A.POS_IDS.add[p]} ${a}+${b}`);
    assert.equal(carryT, false, `${a}+${b} : pas de retenue des dizaines`);
    assert.ok(a + b <= [19, 50, 99, 20, 50, 99][p]);
  });
});

test('soustractions : étape 3 jamais d’échange, étape 4 échange simple obligatoire, jamais de double échange', () => {
  for (let p = 0; p < 6; p++) generated[`sub:${p}`].forEach((k) => {
    const a = Math.floor(k / 101), b = k % 101, bU = u(a) < u(b), bT = t(a) - (bU ? 1 : 0) < t(b);
    assert.equal(bU, p >= 3, `${A.POS_IDS.sub[p]} ${a}−${b}`);
    assert.equal(bT, false);
    assert.ok(a - b >= 1);
  });
});

test('pas de soustraction trop complexe trop tôt : positions précises (3B, 4A, 4B, 3A)', () => {
  generated['sub:1'].forEach((k) => { const b = k % 101; assert.ok(b <= 9 || b % 10 === 0, `3B : retrait ${b} non rond à deux chiffres`); });
  generated['sub:0'].forEach((k) => { const a = Math.floor(k / 101), b = k % 101; assert.ok(a <= 19 && b <= 10 && a !== 10 && a !== 20, `3A ${a}−${b}`); });
  [3, 4].forEach((p) => generated[`sub:${p}`].forEach((k) => { const b = k % 101; assert.ok(b >= 2 && b <= 9, `${A.POS_IDS.sub[p]} : retrait ${b} doit être un chiffre`); }));
  generated['sub:3'].forEach((k) => assert.ok(Math.floor(k / 101) <= 20));
  generated['sub:4'].forEach((k) => assert.ok(Math.floor(k / 101) <= 50));
});

test('pas d’addition trop complexe trop tôt : 1B sans deux nombres non ronds, 2B jamais de second nombre à deux chiffres', () => {
  generated['add:1'].forEach((k) => { const a = Math.floor(k / 101), b = k % 101; assert.ok(b <= 9 || (a % 10 === 0 && b % 10 === 0), `1B ${a}+${b}`); });
  generated['add:4'].forEach((k) => assert.ok(k % 101 <= 9));
  generated['add:3'].forEach((k) => { const a = Math.floor(k / 101), b = k % 101; assert.ok(a + b >= 11 && a + b <= 20); });
});

test('chaque question tirée appartient à son ensemble, avec la bonne réponse et la bonne classe de nombres', () => {
  const rnd = seededRandom(100);
  OPS.forEach((op) => { for (let p = 0; p < 6; p++) for (let i = 0; i < 1500; i++) {
    const q = A.make(op, p, rnd);
    assert.ok(generated[`${op}:${p}`].has(key(q.a, q.b)));
    assert.equal(q.result, op === 'add' ? q.a + q.b : q.a - q.b);
    assert.equal(q.answer, String(q.result));
    assert.equal(q.posId, A.POS_IDS[op][p]);
    assert.ok(q.classIdx <= [0, 1, 2][p % 3], `classe ${q.classIdx} au palier ${p % 3}`);
  } });
});

test('les formes sont tirées dans les proportions annoncées (±5 points sur 6000 tirages)', () => {
  const rnd = seededRandom(7);
  OPS.forEach((op) => { for (let p = 0; p < 6; p++) {
    const n = 6000, c = {};
    for (let i = 0; i < n; i++) { const q = A.make(op, p, rnd); c[q.form] = (c[q.form] || 0) + 1; }
    A.FORMS[op][p].forEach((f) => assert.ok(Math.abs((c[f.id] || 0) / n * 100 - f.w) < 5, `${A.POS_IDS[op][p]} ${f.id} : ${(c[f.id] || 0) / n * 100}`));
  } });
});

test('consignes courtes (moins de 10 mots), question à saisie numérique', () => {
  OPS.forEach((op) => { const q = A.make(op, 2); assert.ok(words(q.consigne) < 10); assert.match(q.prompt, /^\d+ [+−] \d+ = \?$/); });
});

/* ----- Hypothèses d'erreur : recalculées par des algorithmes de colonnes écrits à part ----- */
function colAdd(a, b, mode) { // addition posée « à la main » avec une faute précise
  const su = u(a) + u(b), carry = su >= 10 ? 1 : 0;
  if (mode === 'forgot') return 10 * (t(a) + t(b)) + (su % 10);
  if (mode === 'block') return Number('' + (t(a) + t(b)) + su);
  return null;
}
function colSub(a, b, mode) { // soustraction posée avec une faute précise
  if (mode === 'swap') return Number('' + Math.abs(t(a) - t(b)) + Math.abs(u(a) - u(b)));
  if (mode === 'notreduced') return 10 * (t(a) - t(b)) + (u(a) < u(b) ? u(a) + 10 - u(b) : u(a) - u(b));
  if (mode === 'stop') return 10 * t(a) - 10 * t(b);
  return null;
}
test('signatures d’erreur : valeurs identiques à celles d’un calcul posé fautif, jamais égales à la bonne réponse', () => {
  const rnd = seededRandom(5);
  OPS.forEach((op) => { for (let p = 0; p < 6; p++) for (let i = 0; i < 200; i++) {
    const q = A.make(op, p, rnd), sig = q.signatures, val = (type) => plain(sig.filter((s) => s.type === type).map((s) => s.value));
    sig.forEach((s) => { assert.notEqual(s.value, q.result); assert.ok(s.value >= 0 && s.value <= 999 && Number.isInteger(s.value)); });
    assert.equal(new Set(sig.map((s) => s.type + ':' + s.value)).size, sig.length, 'pas de doublon exact');
    if (op === 'add' && u(q.a) + u(q.b) >= 10) {
      const f = colAdd(q.a, q.b, 'forgot'), bl = colAdd(q.a, q.b, 'block');
      if (f !== q.result) assert.deepEqual(val('carry_forgot'), [f]);
      if (bl !== q.result && bl <= 999) assert.deepEqual(val('carry_block'), [bl]);
    }
    if (op === 'sub' && u(q.a) < u(q.b)) {
      [['swap_col', 'swap'], ['tens_not_reduced', 'notreduced'], ['stop_at_ten', 'stop']].forEach(([type, mode]) => {
        const v = colSub(q.a, q.b, mode);
        if (v !== q.result && v >= 0) assert.deepEqual(val(type), [v], `${q.prompt} ${type}`);
      });
    }
  } });
});

test('exemples du plan : valeurs attendues pour les erreurs typiques', () => {
  const val = (op, a, b, type) => plain(A.candidates(op, a, b).filter((s) => s.type === type).map((s) => s.value));
  assert.deepEqual(val('add', 23, 4, 'concat'), [234]);
  assert.deepEqual(val('add', 23, 4, 'wrong_place'), [63]);
  assert.deepEqual(val('add', 38, 27, 'carry_forgot'), [55]);
  assert.deepEqual(val('add', 38, 27, 'carry_block'), [515]);
  assert.deepEqual(val('add', 28, 5, 'carry_forgot'), [23]);
  assert.deepEqual(val('add', 28, 5, 'carry_block'), [213]);
  assert.deepEqual(val('sub', 62, 25, 'swap_col'), [43]);
  assert.deepEqual(val('sub', 62, 25, 'tens_not_reduced'), [47]);
  assert.deepEqual(val('sub', 62, 25, 'stop_at_ten'), [40]);
  assert.deepEqual(val('sub', 58, 23, 'op_inverse'), [81]);
});

test('classify : réponse juste → rien ; hypothèse unique → type et message ; plusieurs → ambigu ; sinon other', () => {
  assert.equal(A.classify('add', 38, 27, 65), null);
  const c = A.classify('add', 38, 27, 55);
  assert.equal(c.type, 'carry_forgot'); assert.match(c.message, /peut-être|\?/);
  assert.equal(A.classify('sub', 62, 25, 43).type, 'swap_col');
  assert.equal(A.classify('add', 38, 27, 4).type, 'other');
  const found = (() => { for (let a = 1; a <= 20; a++) for (let b = 1; b <= 20; b++) { const m = {}; A.candidates('add', a, b).forEach((s) => { (m[s.value] = m[s.value] || []).push(s.type); }); const v = Object.keys(m).find((k) => new Set(m[k]).size > 1); if (v) return { a, b, v: +v }; } return null; })();
  assert.ok(found, 'un exemple d’ambiguïté existe');
  assert.equal(A.classify('add', found.a, found.b, found.v).type, 'ambigu');
  assert.equal(A.classify('add', found.a, found.b, found.v).message, A.NEUTRAL);
});

test('messages : formulés avec réserve (question ou « peut-être »), moins de 10 mots', () => {
  Object.keys(A.MESSAGES).forEach((k) => { const m = A.MESSAGES[k]; assert.ok(words(m) < 10, m); assert.ok(/\?|peut-être/.test(m), m); });
  assert.ok(words(A.NEUTRAL) < 10);
});

test('modèle guidé : chaque étape est juste et la dernière donne la réponse', () => {
  const rnd = seededRandom(31);
  OPS.forEach((op) => { for (let p = 0; p < 6; p++) for (let i = 0; i < 200; i++) {
    const q = A.make(op, p, rnd);
    assert.ok(q.guided.length >= 1 && q.guided.length <= 4);
    q.guided.forEach((s) => {
      const m = s.match(/^(\d+) ([+−]) (\d+) = (\d+)$/); assert.ok(m, s);
      assert.equal(m[2] === '+' ? +m[1] + +m[3] : +m[1] - +m[3], +m[4], s);
    });
    assert.equal(+q.guided[q.guided.length - 1].match(/= (\d+)$/)[1], q.result, q.prompt);
  } });
});

test('aide visuelle : même type que les aides existantes (dizaines et cubes, droite graduée)', () => {
  const q = A.make('add', 5);
  assert.equal(q.hint.type, 'blocks');
  assert.equal(q.hint.op, '+');
  assert.equal(q.hint.result, q.result);
  assert.ok(Array.isArray(q.hint.hops));
  assert.equal(A.make('sub', 3).hint.op, '-');
});

test('tirage fixé : questions reproductibles', () => {
  const a = A.make('sub', 5, seededRandom(1)), b = A.make('sub', 5, seededRandom(1));
  assert.deepEqual(plain(a), plain(b));
  assert.throws(() => A.make('mul', 1), /position inconnue/);
  assert.throws(() => A.make('add', 6), /position inconnue/);
});

test('anti-répétition : pas de couple déjà vu quand il reste du choix', () => {
  const rng = seededRandom(7);
  const recent = [];
  for (let i = 0; i < 30; i++) {
    const q = A.make('add', 2, rng, recent);
    assert.ok(!recent.includes(`add:${q.a},${q.b}`), `couple répété ${q.a}+${q.b}`);
    recent.push(`add:${q.a},${q.b}`); if (recent.length > 6) recent.shift();
  }
});
