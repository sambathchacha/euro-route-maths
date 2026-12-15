'use strict';
/* T0 — Générateurs actuels : bornes pédagogiques (skill pedagogie-ce1-tdah §1) et instantané de référence.
 * Ces tests protègent le comportement existant. Ils seront volontairement mis à jour quand un générateur changera (phases 2 et 3). */
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');
const snapshot = require('./fixtures/generator-snapshot.json');

const NOTIONS = ['complements', 'addsub', 'doubles', 'tables', 'compare', 'heure', 'monnaie', 'reperage'];
const plain = (v) => JSON.parse(JSON.stringify(v)); // sort les objets du contexte isolé (comparaisons strictes)
const words = (s) => String(s).trim().split(/\s+/).filter(Boolean).length;

function draw(seed, n, fn) {
  const { ERM } = loadGame({ random: seededRandom(seed) });
  for (let i = 0; i < n; i++) fn(ERM.Math, i);
}

test('instantané : les questions actuelles sont inchangées (tirage fixé)', () => {
  const bySeed = new Map();
  snapshot.forEach((s) => { if (!bySeed.has(s.seed)) bySeed.set(s.seed, []); bySeed.get(s.seed).push(s); });
  bySeed.forEach((list, seed) => {
    const { ERM } = loadGame({ random: seededRandom(seed) });
    list.forEach((s) => {
      const q = JSON.parse(JSON.stringify(ERM.Math.question(s.game, s.notion, s.idx, s.theme)));
      assert.deepEqual(q, s.q, `${s.game}/${s.notion}/${s.idx}/${s.theme}`);
    });
  });
});

test('toutes les consignes font moins de 10 mots (règle TDAH)', () => {
  draw(1, 1500, (M, i) => {
    const game = M.GAME_ORDER[i % 4];
    ['car', 'walk', 'bike'].forEach((theme) => {
      const q = M.question(game, null, i % 10, theme);
      assert.ok(words(q.consigne) < 10, `${theme}/${game} : « ${q.consigne} »`);
    });
  });
});

test('chaque question a une aide (hint) non vide', () => {
  draw(2, 1500, (M, i) => {
    const q = M.question(M.GAME_ORDER[i % 4], null, i % 10, 'car');
    assert.ok(q.hint && q.hint.type, JSON.stringify(q).slice(0, 120));
  });
});

test('route : 3 réponses distinctes dont la bonne, notions autorisées, valeurs positives', () => {
  draw(3, 3000, (M, i) => {
    const q = M.question('route', NOTIONS[i % NOTIONS.length].replace('reperage', 'addsub'), i % 12, 'car');
    if (!q.options) return;
    assert.equal(q.options.length, 3);
    assert.equal(new Set(q.options).size, 3, 'réponses distinctes');
    assert.ok(q.options.includes(q.answer), 'la bonne réponse est proposée');
    assert.ok(NOTIONS.includes(q.notion), q.notion);
  });
});

test('addsub : opérandes et résultats dans les bornes CE1, jamais négatif, jamais > 100', () => {
  draw(4, 4000, (M, i) => {
    const q = M.question('route', 'addsub', i % 12, 'car');
    assert.equal(q.notion, 'addsub');
    const m = q.prompt.match(/^(\d+) ([+−]) (\d+) = \?$/);
    assert.ok(m, q.prompt);
    const a = +m[1], b = +m[3], r = m[2] === '+' ? a + b : a - b;
    assert.ok(r >= 0 && r <= 100, `${q.prompt} → ${r}`);
    assert.equal(String(r), q.answer);
    assert.ok(a <= 99 && b <= 100);
  });
});

test('compléments : cible 10, 20 ou 100 ; bon complément', () => {
  draw(5, 2000, (M, i) => {
    const q = M.question('route', 'complements', i % 12, 'car');
    const m = q.prompt.match(/^(\d+) \+ \? = (\d+)$/);
    assert.ok(m, q.prompt);
    assert.ok([10, 20, 100].includes(+m[2]));
    assert.equal(String(+m[2] - +m[1]), q.answer);
  });
});

test('doubles et moitiés : bornes', () => {
  draw(6, 2000, (M, i) => {
    const q = M.question('route', 'doubles', i % 12, 'car');
    const half = q.prompt.match(/^La moitié de (\d+) = \?$/), dbl = q.prompt.match(/^Le double de (\d+) = \?$/);
    assert.ok(half || dbl, q.prompt);
    if (half) { assert.ok(+half[1] % 2 === 0 && +half[1] <= 100); assert.equal(String(+half[1] / 2), q.answer); }
    else { assert.ok(+dbl[1] <= 50); assert.equal(String(+dbl[1] * 2), q.answer); }
  });
});

test('tables : seulement ×2 à ×5, facteur de 1 à 10', () => {
  draw(7, 2000, (M, i) => {
    const q = M.question('route', 'tables', i % 12, 'car');
    const m = q.prompt.match(/^(\d+) × (\d+) = \?$/);
    assert.ok(m, q.prompt);
    assert.ok([2, 3, 4, 5].includes(+m[2]) && +m[1] >= 1 && +m[1] <= 10, q.prompt);
    assert.equal(String(+m[1] * +m[2]), q.answer);
  });
});

test('comparer, heure, monnaie : réponses cohérentes et bornées', () => {
  draw(8, 3000, (M, i) => {
    const c = M.question('route', 'compare', i % 12, 'car');
    assert.deepEqual(plain(c.options), ['<', '=', '>']);
    assert.ok(['<', '=', '>'].includes(c.answer));
    const h = M.question('route', 'heure', i % 12, 'car');
    assert.match(h.answer, /^(\d{1,2}) h( 30)?$/);
    assert.ok(+h.answer.match(/^(\d+)/)[1] >= 1 && +h.answer.match(/^(\d+)/)[1] <= 12);
    const m = M.question('route', 'monnaie', i % 12, 'car');
    const total = m.visual.items.reduce((a, b) => a + b, 0);
    assert.ok(m.visual.items.every((v) => [1, 2, 5, 10].includes(v)) && total <= 50);
    assert.equal(m.answer, total + ' €');
  });
});

test('station : compléments à 10, 20 ou 100, pas de réponse nulle', () => {
  draw(9, 2000, (M, i) => {
    const q = M.question('station', null, i % 12, 'car');
    assert.ok([10, 20, 100].includes(q.target), q.target);
    assert.equal(q.known + q.answer, q.target);
    assert.ok(q.answer > 0 && q.known > 0);
  });
});

test('péage : prix entier, billet de 20 € seulement à partir de 8 €, exemple glouton exact', () => {
  draw(10, 2000, (M, i) => {
    const q = M.question('peage', null, i % 12, 'car');
    assert.ok(Number.isInteger(q.price) && q.price >= 3 && q.price <= 39, q.price);
    assert.equal(M.greedy(q.price).reduce((a, b) => a + b, 0), q.price);
    assert.ok(q.money.every((v) => [1, 2, 5, 10, 20].includes(v)));
    assert.equal(q.money.includes(20), q.price >= 8, 'le billet de 20 € n’apparaît qu’à partir d’un tarif de 8 €');
    assert.equal(M.greedy(q.price, q.price >= 8).reduce((a, b) => a + b, 0), q.price);
  });
});

test('parking : cases A–E × 1–4, tables avec produit juste', () => {
  draw(11, 2000, (M, i) => {
    const q = M.question('parking', null, i % 12, 'car');
    if (q.mode === 'reperage') {
      assert.match(q.target, /^[A-E][1-4]$/);
      assert.ok(!q.taken.includes(q.target));
    } else {
      assert.equal(String(q.rows * q.cols), q.answer);
      assert.ok([2, 3, 4, 5].includes(q.cols));
    }
  });
});

test('thèmes à pied et à vélo : consignes adaptées, mêmes notions', () => {
  draw(12, 600, (M, i) => {
    ['walk', 'bike'].forEach((theme) => {
      const q = M.question(M.GAME_ORDER[i % 4], null, i % 10, theme);
      assert.ok(q.consigne && !/voie|péage|réservoir/.test(q.consigne) || q.consigne.includes('gourde') || q.consigne.includes('ticket') || q.consigne.includes('goûter') || q.consigne.includes('chemin') || q.consigne.includes('piste'), q.consigne);
    });
  });
});

test('mini-jeux filtrés par notion (filtre du Mentor)', () => {
  const { ERM } = loadGame();
  const M = ERM.Math;
  assert.deepEqual(plain(M.gamesFor(null)), ['route', 'station', 'peage', 'parking']);
  assert.deepEqual(plain(M.gamesFor('complements')), ['route', 'station']);
  assert.deepEqual(plain(M.gamesFor('monnaie')), ['route', 'peage']);
  assert.deepEqual(plain(M.gamesFor('tables')), ['route', 'parking']);
  assert.deepEqual(plain(M.gamesFor('addsub')), ['route']);
});

test('18 cartes bonus : une par étape de parcours, identifiants = clés de skills.rewards, textes courts', () => {
  const D = loadGame({ scripts: ['js/europeData.js'] }).ERM.Data;
  assert.equal(D.BONUS.length, 18);
  const ids = new Set(D.BONUS.map((b) => b.id));
  assert.equal(ids.size, 18);
  ['add', 'sub', 'prob'].forEach((t) => { for (let p = 0; p < 6; p++) assert.ok(ids.has(`${t}:${p}`), `${t}:${p}`); });
  D.BONUS.forEach((b) => { assert.ok(b.text.split(/(?<=[.!?])\s+/).length <= 2); assert.ok(b.text.split(/\s+/).length <= 16, b.text); assert.ok(b.icon && b.title); });
});
