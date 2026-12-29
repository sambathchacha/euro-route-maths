/* Euro-Route Maths — additions et soustractions par position (1A-2C et 3A-4C).
 * Chaque position est un PRÉDICAT mathématique exact (voir docs/PLAN_PEDAGOGIQUE.md §3) : le générateur tire uniquement dans l'ensemble des couples
 * (a, b) de 0 à 100 qui le vérifient, il ne peut donc pas produire une question plus difficile que son niveau.
 * Les signatures d'erreur sont des HYPOTHÈSES sur une réponse fausse, jamais des diagnostics. Aucun accès au DOM. */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  const POS_IDS = { add: ['1A', '1B', '1C', '2A', '2B', '2C'], sub: ['3A', '3B', '3C', '4A', '4B', '4C'] };
  const t = (n) => Math.floor(n / 10), u = (n) => n % 10, round = (n) => n % 10 === 0;
  const f = (id, w, ok) => ({ id, w, ok });

  /* Formes de chaque position : id, part (%) et prédicat. a, b ∈ [0, 100]. */
  const FORMS = {
    add: [
      [f('u+u', 50, (a, b) => a >= 1 && a <= 9 && b >= 1 && b <= 9 && a + b <= 9),
        f('t+u', 50, (a, b) => a >= 10 && a <= 18 && b >= 1 && b <= 9 && u(a) + b <= 9)],
      [f('T+T', 25, (a, b) => round(a) && round(b) && a >= 10 && b >= 10 && a + b <= 50),
        f('T+u', 25, (a, b) => round(a) && a >= 10 && a <= 40 && b >= 1 && b <= 9),
        f('tu+u', 50, (a, b) => a >= 21 && a <= 48 && u(a) >= 1 && b >= 1 && b <= 9 && u(a) + b <= 9)],
      [f('tu+u', 40, (a, b) => a >= 11 && a <= 98 && b >= 1 && b <= 9 && u(a) + b <= 9 && a + b >= 50 && a + b <= 99),
        f('tu+tu', 40, (a, b) => a >= 11 && b >= 11 && b <= 89 && u(b) >= 1 && u(a) + u(b) <= 9 && t(a) + t(b) <= 9 && a + b <= 99),
        f('tu+T', 20, (a, b) => a >= 11 && a <= 89 && b >= 10 && b <= 80 && round(b) && t(a) + t(b) <= 9 && a + b <= 99)],
      [f('u+u', 80, (a, b) => a >= 2 && a <= 9 && b >= 2 && b <= 9 && a + b >= 11 && a + b <= 18),
        f('t+u=20', 20, (a, b) => a >= 11 && a <= 19 && b >= 1 && b <= 9 && a + b === 20)],
      [f('tu+u', 100, (a, b) => a >= 11 && a <= 48 && u(a) >= 1 && b >= 2 && b <= 9 && u(a) + b >= 10 && a + b <= 50)],
      [f('tu+u', 40, (a, b) => a >= 11 && a <= 98 && u(a) >= 1 && b >= 2 && b <= 9 && u(a) + b >= 10 && a + b <= 99),
        f('tu+tu', 60, (a, b) => a >= 11 && a <= 89 && b >= 11 && b <= 89 && u(a) + u(b) >= 10 && t(a) + t(b) + 1 <= 9 && a + b <= 99)]
    ],
    sub: [
      [f('u-u', 60, (a, b) => a >= 2 && a <= 9 && b >= 1 && b < a),
        f('t-u', 30, (a, b) => a >= 11 && a <= 19 && b >= 1 && b <= 9 && b <= u(a)),
        f('t-10', 10, (a, b) => a >= 11 && a <= 19 && b === 10)],
      [f('T-T', 30, (a, b) => round(a) && round(b) && a <= 50 && b >= 10 && b < a),
        f('tu-u', 40, (a, b) => a >= 11 && a <= 50 && b >= 1 && b <= 9 && b <= u(a)),
        f('tu-T', 30, (a, b) => a >= 21 && a <= 50 && u(a) >= 1 && round(b) && b >= 10 && b < a)],
      [f('tu-tu', 60, (a, b) => a >= 22 && a <= 99 && b >= 11 && u(b) >= 1 && u(a) >= u(b) && t(a) >= t(b) && a > b),
        f('tu-T', 20, (a, b) => a >= 51 && a <= 99 && round(b) && b >= 10 && b < a),
        f('tu-u', 20, (a, b) => a >= 51 && a <= 99 && b >= 1 && b <= 9 && b <= u(a))],
      [f('t-u', 100, (a, b) => a >= 11 && a <= 20 && b >= 2 && b <= 9 && u(a) < b)],
      [f('tu-u', 100, (a, b) => a >= 21 && a <= 50 && b >= 2 && b <= 9 && u(a) < b)],
      [f('tu-tu', 75, (a, b) => a >= 21 && a <= 99 && b >= 11 && u(b) >= 1 && u(a) < u(b) && t(a) - 1 >= t(b) && a > b),
        f('tu-u', 25, (a, b) => a >= 51 && a <= 99 && b >= 2 && b <= 9 && u(a) < b)]
    ]
  };

  /* ---------- Classifieur indépendant : traits mathématiques d'une opération ---------- */
  function features(op, a, b) {
    if (op === 'add') {
      const carryU = u(a) + u(b) >= 10, carryT = t(a) + t(b) + (carryU ? 1 : 0) >= 10, r = a + b;
      return { op, a, b, r, carryU, carryT, max: Math.max(a, b, r) };
    }
    const borrowU = u(a) < u(b), borrowT = t(a) - (borrowU ? 1 : 0) < t(b), r = a - b;
    return { op, a, b, r, borrowU, borrowT, max: Math.max(a, b) };
  }
  /* « Plafond » de chaque position, écrit à part des formes : un couple qui ne le respecte pas ne doit JAMAIS être généré. */
  function fits(op, pos, a, b) {
    const x = features(op, a, b), cls = pos % 3, maxVal = [20, 50, 99][cls];
    if (a < 0 || b < 0 || a > 100 || b > 100 || x.max > maxVal) return false;
    if (op === 'add') {
      if (b < 1 || a < 1 || x.carryT) return false;
      if (pos < 3) {                                           // étape 1 : jamais de retenue
        if (x.carryU) return false;
        if (pos === 0) return x.r <= 19;
        if (pos === 1) return x.r <= 50 && (b <= 9 || (round(a) && round(b)));
        return x.r <= 99;
      }
      if (!x.carryU) return false;                              // étape 2 : retenue des unités obligatoire
      if (pos === 3) return x.r >= 11 && x.r <= 20;
      if (pos === 4) return b <= 9 && x.r <= 50;
      return x.r <= 99;
    }
    if (x.r < 1 || x.borrowT) return false;                      // jamais de double échange ni de résultat nul ou négatif
    if (pos < 3) {                                               // étape 3 : jamais d'échange
      if (x.borrowU) return false;
      if (pos === 0) return b <= 10;
      if (pos === 1) return b <= 9 || round(b);
      return true;
    }
    if (!x.borrowU) return false;                                // étape 4 : échange obligatoire
    if (pos === 3 || pos === 4) return b >= 2 && b <= 9;
    return true;
  }
  const classOf = (max) => (max <= 20 ? 0 : max <= 50 ? 1 : 2);

  /* ---------- Ensembles de couples valides (calculés une fois) ---------- */
  const cache = {};
  function pairs(op, pos, formIdx) {
    const key = `${op}:${pos}:${formIdx}`;
    if (!cache[key]) {
      const form = FORMS[op][pos][formIdx], out = [];
      for (let a = 0; a <= 100; a++) for (let b = 0; b <= 100; b++) if (form.ok(a, b)) out.push([a, b]);
      cache[key] = out;
    }
    return cache[key];
  }

  /* ---------- Hypothèses d'erreur ---------- */
  function candidates(op, a, b) {
    const x = features(op, a, b), r = x.r, list = [];
    const add = (type, value) => { if (Number.isInteger(value) && value >= 0 && value <= 999 && value !== r) list.push({ type, value }); };
    if (op === 'add') {
      add('concat', Number('' + a + b));
      if (b <= 9) add('wrong_place', (t(a) + b) * 10 + u(a));
      if (x.carryU) { add('carry_forgot', r - 10); add('carry_block', (t(a) + t(b)) * 100 + (u(a) + u(b))); }
      add('off1', r - 1); add('off1', r + 1);
      if (a >= b) add('op_inverse', a - b);
    } else {
      add('op_inverse', a + b);
      if (x.borrowU) {
        add('swap_col', Math.abs(t(a) - t(b)) * 10 + Math.abs(u(a) - u(b)));
        add('tens_not_reduced', r + 10);
        add('stop_at_ten', a - u(a) - 10 * t(b));
      }
      if (b >= 10) { add('one_digit', a - u(b)); add('one_digit', a - 10 * t(b)); }
      add('off1', r - 1); add('off1', r + 1);
    }
    // Plusieurs hypothèses pour une même valeur : on garde la liste (voir classify) ; doublons exacts supprimés.
    const seen = new Set();
    return list.filter((c) => { const k = c.type + ':' + c.value; if (seen.has(k)) return false; seen.add(k); return true; });
  }
  /* Messages à l'enfant : des pistes formulées avec réserve (question ou « peut-être »), moins de 10 mots. */
  const NEUTRAL = 'Presque ! Regarde l’aide.';
  const MESSAGES = {
    concat: 'Les nombres sont-ils écrits côte à côte ?',
    wrong_place: 'Le chiffre est-il ajouté au bon rang ?',
    carry_forgot: 'As-tu peut-être oublié une dizaine ?',
    carry_block: 'La retenue est-elle bien ajoutée aux dizaines ?',
    off1: 'Presque ! Peux-tu vérifier un petit calcul ?',
    op_inverse_add: 'Ici, faut-il ajouter ou enlever ?',
    op_inverse_sub: 'Ici, faut-il enlever ou ajouter ?',
    swap_col: 'As-tu peut-être soustrait colonne par colonne ?',
    tens_not_reduced: 'La dizaine empruntée est-elle bien enlevée ?',
    one_digit: 'As-tu retiré tous les chiffres du nombre ?',
    stop_at_ten: 'Reste-t-il encore quelque chose à enlever ?'
  };
  /* Rapproche une réponse tapée des hypothèses : { type, message, types }. Réponse juste → null.
   * Une valeur qui correspond à plusieurs hypothèses devient « ambigu » ; aucune → « other ». */
  function classify(op, a, b, typed) {
    const r = features(op, a, b).r;
    if (Number(typed) === r) return null;
    const types = Array.from(new Set(candidates(op, a, b).filter((c) => c.value === Number(typed)).map((c) => c.type)));
    if (types.length === 1) return { type: types[0], types, message: MESSAGES[types[0] === 'op_inverse' ? 'op_inverse_' + op : types[0]] };
    if (types.length > 1) return { type: 'ambigu', types, message: NEUTRAL };
    return { type: 'other', types: [], message: NEUTRAL };
  }

  /* ---------- Modèle guidé (3ᵉ erreur) : petites étapes que l'enfant complète lui-même ---------- */
  function addSteps(x, d) {
    const need = 10 - u(x);
    if (d > 0 && u(x) + d > 9 && u(x) !== 0) return [`${x} + ${need} = ${x + need}`, `${x + need} + ${d - need} = ${x + d}`];
    return [`${x} + ${d} = ${x + d}`];
  }
  function subSteps(x, d) {
    if (d > 0 && u(x) < d) {
      if (u(x) === 0) return [`${x} − 10 = ${x - 10}`, `${x - 10} + ${10 - d} = ${x - d}`];
      return [`${x} − ${u(x)} = ${x - u(x)}`, `${x - u(x)} − ${d - u(x)} = ${x - d}`];
    }
    return [`${x} − ${d} = ${x - d}`];
  }
  function guided(op, a, b) {
    const steps = [];
    let x = a;
    if (b >= 10) { const tens = 10 * t(b); steps.push(`${a} ${op === 'add' ? '+' : '−'} ${tens} = ${op === 'add' ? a + tens : a - tens}`); x = op === 'add' ? a + tens : a - tens; }
    const d = b % 10;
    if (d > 0 || b < 10) (op === 'add' ? addSteps(x, d) : subSteps(x, d)).forEach((s) => steps.push(s));
    return steps;
  }

  /* ---------- Question ---------- */
  function weightedForm(op, pos, rng) {
    const forms = FORMS[op][pos];
    let x = rng() * 100;
    for (let i = 0; i < forms.length; i++) { x -= forms[i].w; if (x <= 0) return i; }
    return forms.length - 1;
  }
  /* make('add' | 'sub', position 0..5) → question de calcul à saisie numérique. */
  function make(track, pos, rng, recent) {
    const r = rng || Math.random;
    if (!FORMS[track] || !(pos >= 0 && pos <= 5)) throw new Error(`position inconnue : ${track} ${pos}`);
    const fi = weightedForm(track, pos, r), list = pairs(track, pos, fi);
    // Évite de reposer les mêmes couples que dans les dernières questions (quand il y a assez de choix).
    const seen = new Set(recent || []);
    const fresh = list.filter(([x, y]) => !seen.has(`${track}:${x},${y}`) && !seen.has(`${track}:${y},${x}`));
    const pool = fresh.length ? fresh : list;
    const [a, b] = pool[Math.floor(r() * pool.length)];
    const x = features(track, a, b);
    const hops = ERM.Math && ERM.Math.hops ? ERM.Math.hops(a, x.r) : [];
    return {
      kind: 'arith', track, pos, posId: POS_IDS[track][pos], op: track, a, b, result: x.r, answer: String(x.r),
      form: FORMS[track][pos][fi].id, classIdx: classOf(x.max),
      prompt: `${a} ${track === 'add' ? '+' : '−'} ${b} = ?`,
      consigne: track === 'add' ? 'Calcule la somme !' : 'Calcule la différence !',
      signatures: candidates(track, a, b),
      guided: guided(track, a, b),
      hint: { type: 'blocks', a, b, op: track === 'add' ? '+' : '-', result: x.r, hops }
    };
  }

  ERM.Arith = { POS_IDS, FORMS, features, fits, classOf, pairs, candidates, classify, guided, make, MESSAGES, NEUTRAL };
})();
