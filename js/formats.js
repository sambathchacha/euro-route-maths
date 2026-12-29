/* Euro-Route Maths — formats d'exercice variés (calculs à trous, nombre manquant, décomposition, comparaison, droite numérique,
 * petits problèmes du voyage). Module PUR : aucun accès au DOM ni à la sauvegarde.
 *
 * Statut pédagogique : ce sont des exercices de DÉTENTE au sens du plan V4 (§2) : ils ne comptent jamais dans les fenêtres de
 * maîtrise des parcours (ils ne changent pas le calcul demandé : trou = complément, comparaison, repérage…). Ils respectent les
 * mêmes plafonds que la progression : niveau 0 ≤ 20, niveau 1 ≤ 50, niveau 2 ≤ 99, et aucune retenue / aucun échange tant que
 * l'enfant n'a pas atteint l'étape 2 (additions) ou 4 (soustractions) : voir `ctx.carry` et `ctx.borrow`.
 * Chaque question fournit : consigne courte (< 10 mots), réponse, aide (hint), pas à pas guidé (guided). */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  const KINDS = { hole: 'Calculs à trous', missing: 'Nombre manquant', decomp: 'Décomposition', compare: 'Comparer des quantités', line: 'Droite numérique', trip: 'Problèmes du voyage' };
  const KIND_IDS = Object.keys(KINDS);
  const MAXV = [20, 50, 99];
  const u = (n) => n % 10, t = (n) => Math.floor(n / 10);

  const rnd = (r, a, b) => a + Math.floor(r() * (b - a + 1));
  const pick = (r, arr) => arr[Math.floor(r() * arr.length)];
  const lvl = (l) => Math.max(0, Math.min(2, l | 0));

  /* Plus court chemin « passer par la dizaine » pour compléter known jusqu'à target (pas à pas guidé). */
  function compSteps(known, target) {
    const next = Math.ceil(known / 10) * 10;
    if (u(known) !== 0 && next < target) return [`${known} + ${next - known} = ${next}`, `${next} + ${target - next} = ${target}`];
    return [`${known} + ${target - known} = ${target}`];
  }
  const hopsOf = (a, b) => (ERM.Math && ERM.Math.hops ? ERM.Math.hops(a, b) : []);

  /* Un couple (a, b) respecte-t-il la progression ? */
  function addOK(a, b, ctx) { return ctx.carry || u(a) + u(b) <= 9; }
  function subOK(a, b, ctx) { return ctx.borrow || u(a) >= u(b); }
  function smallB(r, l) { return l === 0 ? rnd(r, 1, 9) : pick(r, [rnd(r, 1, 9), rnd(r, 1, 9), rnd(r, 1, 4) * 10]); }

  /* ---------- 1. Calculs à trous ---------- */
  function hole(l, ctx, r) {
    const max = MAXV[l], form = pick(r, ['a+?=c', '?+b=c', 'a-?=c', '?-b=c']);
    for (let i = 0; i < 400; i++) {
      const b = smallB(r, l), a = rnd(r, l === 0 ? 2 : 11, l === 0 ? 19 : max - 1);
      if (form === 'a+?=c' || form === '?+b=c') {
        const c = a + b;
        if (c > max || !addOK(a, b, ctx) || c === a) continue;
        const known = form === 'a+?=c' ? a : b, miss = form === 'a+?=c' ? b : a;
        return mk(form === 'a+?=c' ? `${a} + ? = ${c}` : `? + ${b} = ${c}`, miss, `${known} + ? = ${c}`, { type: 'complement', target: c, known, hops: hopsOf(known, c) }, compSteps(known, c));
      }
      const c = a - b;
      if (c < 1 || !subOK(a, b, ctx)) continue;
      if (form === 'a-?=c') return mk(`${a} − ? = ${c}`, b, `${c} + ? = ${a}`, { type: 'complement', target: a, known: c, hops: hopsOf(c, a) }, compSteps(c, a));
      return mk(`? − ${b} = ${c}`, a, `${c} + ${b} = ?`, { type: 'blocks', a: c, b, op: '+', result: a, hops: hopsOf(c, a) }, [`${c} + ${b} = ${a}`]);
    }
    return mk('3 + ? = 5', 2, '3 + ? = 5', { type: 'complement', target: 5, known: 3, hops: hopsOf(3, 5) }, ['3 + 2 = 5']);
    function mk(prompt, miss, _why, hint, guided) {
      return { fmt: 'hole', notion: 'addsub', consigne: 'Trouve le nombre caché !', prompt, answerType: 'num', answer: String(miss), hint, guided: guided.length > 1 ? guided : null, speech: prompt.replace('?', 'combien') };
    }
  }

  /* ---------- 2. Nombre manquant dans une suite ---------- */
  function missing(l, ctx, r) {
    const steps = l === 0 ? [1, 1, 2, 2, 5, 10] : l === 1 ? [2, 5, 5, 10, 10, 1] : [10, 10, 5, 2, 1];
    const step = pick(r, steps), max = MAXV[l], down = r() < 0.3;
    const len = 5, span = step * (len - 1);
    if (span > max) return missing(l, ctx, r);
    const lo = rnd(r, 0, Math.floor((max - span) / step)) * step;
    let seq = Array.from({ length: len }, (_, i) => lo + i * step);
    if (down) seq = seq.reverse();
    const hole_ = rnd(r, 1, len - 2);
    const ans = seq[hole_], prev = seq[hole_ - 1];
    return {
      fmt: 'missing', notion: 'addsub', consigne: 'Quel nombre manque ?', prompt: seq.map((x, i) => (i === hole_ ? '?' : x)).join(' · '), seq: seq.map((x, i) => (i === hole_ ? null : x)),
      answerType: 'num', answer: String(ans), speech: 'Quel nombre manque dans la suite ' + seq.map((x, i) => (i === hole_ ? 'combien' : x)).join(', ') + ' ?',
      hint: { type: 'seq', step, down, prev, result: ans },
      guided: [`${prev} ${down ? '−' : '+'} ${step} = ${ans}`]
    };
  }

  /* ---------- 3. Décomposition (dizaines et unités) ---------- */
  function decomp(l, ctx, r) {
    const n = l === 0 ? rnd(r, 11, 19) : l === 1 ? rnd(r, 21, 49) : rnd(r, 21, 99);
    const tens = t(n) * 10, un = u(n), form = pick(r, un === 0 ? ['read'] : ['unit', 'tens', 'read', 'read']);
    const base = { fmt: 'decomp', notion: 'addsub', answerType: 'num', hint: { type: 'decomp', n }, guided: null };
    if (form === 'unit') return Object.assign(base, { consigne: 'Complète la décomposition !', prompt: `${n} = ${tens} + ?`, answer: String(un), speech: `${n} égale ${tens} plus combien`, guided: [`${tens} + ${un} = ${n}`] });
    if (form === 'tens') return Object.assign(base, { consigne: 'Complète la décomposition !', prompt: `${n} = ? + ${un}`, answer: String(tens), speech: `${n} égale combien plus ${un}`, guided: [`${tens} + ${un} = ${n}`] });
    return Object.assign(base, { consigne: 'Quel nombre vois-tu ?', prompt: `${t(n)} barres et ${un} cubes`, visual: { type: 'blocks', n }, answer: String(n), speech: `${t(n)} dizaines et ${un} unités. Quel nombre ?`, guided: [`${tens} + ${un} = ${n}`] });
  }

  /* ---------- 4. Comparer des quantités ---------- */
  function compare(l, ctx, r) {
    const max = MAXV[l], lessWanted = r() < 0.35;
    let x, y;
    do { x = rnd(r, l === 0 ? 3 : 8, max); y = rnd(r, Math.max(1, x - (l === 0 ? 6 : 12)), Math.min(max, x + (l === 0 ? 6 : 12))); } while (x === y);
    const asSum = l > 0 && r() < 0.5 && x >= 12;
    let left = String(x), right = String(y), lv = x, rv = y;
    if (asSum) { const b = rnd(r, 1, Math.min(9, x - 1)); left = `${x - b} + ${b}`; }          // 2e carte = une opération : même valeur x
    const icon = pick(r, ['🚗', '🚚', '🎫', '⛽']);
    const quantities = !asSum && max <= 20 && r() < 0.6;
    const big = lv > rv ? 'left' : 'right';
    const ans = lessWanted ? (big === 'left' ? 'right' : 'left') : big;
    return {
      fmt: 'compare', notion: 'compare', consigne: lessWanted ? 'Touche le plus petit !' : 'Touche le plus grand !', answerType: 'choice', answer: ans,
      options: [{ id: 'left', label: left, qty: quantities ? lv : 0, icon }, { id: 'right', label: right, qty: quantities ? rv : 0, icon }],
      speech: `${lessWanted ? 'Quel est le plus petit' : 'Quel est le plus grand'} : ${left.replace('+', 'plus')} ou ${right} ?`,
      hint: { type: 'line', left, right, lv, rv }, guided: null
    };
  }

  /* ---------- 5. Droite numérique interactive (on place la voiture) ---------- */
  function line(l, ctx, r) {
    const tens = l === 2 && r() < 0.35;
    let lo, hi, target, step;
    if (tens) { lo = 0; hi = 100; step = 10; target = rnd(r, 1, 9) * 10; }
    else {
      const max = MAXV[l], segs = Math.floor(max / 10);
      lo = rnd(r, l === 0 ? 0 : 1, segs - 1) * 10; if (l === 0) lo = r() < 0.5 ? 0 : 10;
      hi = lo + 10; step = 1;
      do { target = rnd(r, lo, hi); } while (target === lo || target === hi);
    }
    return {
      fmt: 'line', notion: 'repere', consigne: tens ? 'Place la voiture sur ' + target + ' !' : 'Place la voiture sur ' + target + ' !', answerType: 'line', line: { lo, hi, step, target }, answer: String(target),
      speech: `Place la voiture sur ${target} sur la droite.`, hint: { type: 'linepos', lo, hi, step, target }, guided: null
    };
  }

  /* ---------- 6. Petits problèmes du voyage ---------- */
  function between(r, l, lo) { return rnd(r, lo, Math.min(MAXV[l], 99)); }
  function trip(l, ctx, r) {
    const max = MAXV[l], g = ctx.game || 'route', to = ctx.to || 'ta destination';
    const T = [];
    const sub = (a, b, text, consigne, icon) => ({ fmt: 'trip', notion: 'addsub', text, consigne, answerType: 'num', answer: String(a - b), a, b, icon, hint: { type: 'blocks', a, b, op: '-', result: a - b, hops: hopsOf(a, a - b) }, guided: subGuided(a, b) });
    const add = (a, b, text, consigne, icon) => ({ fmt: 'trip', notion: 'addsub', text, consigne, answerType: 'num', answer: String(a + b), a, b, icon, hint: { type: 'blocks', a, b, op: '+', result: a + b, hops: hopsOf(a, a + b) }, guided: addGuided(a, b) });
    const comp = (known, target, text, consigne, icon) => ({ fmt: 'trip', notion: 'addsub', text, consigne, answerType: 'num', answer: String(target - known), a: known, b: target - known, icon, hint: { type: 'complement', target, known, hops: hopsOf(known, target) }, guided: compSteps(known, target).length > 1 ? compSteps(known, target) : null });
    const nb = (lo, hi) => rnd(r, lo, Math.max(lo, hi));
    const okS = (a, b) => subOK(a, b, ctx), okA = (a, b) => addOK(a, b, ctx);
    const tries = (fn) => { for (let i = 0; i < 60; i++) { const q = fn(); if (q) return q; } return null; };
    // Kilomètres de la route : « étape » de la route vers la ville visée (nombres du niveau).
    const stage = () => { const km = ctx.km || 0; return km >= 10 && km <= max ? Math.round(km / 5) * 5 : nb(Math.ceil(max / 3), max - 1); };
    const km = () => tries(() => { const S = stage(), d = nb(5, S - 5); return S - d >= 1 && okS(S, d) ? sub(S, d, `L’étape vers ${to} fait ${S} km. Tu as roulé ${d} km.`, 'Combien de km restent ?', '🛣️') : null; });
    const kmAdd = () => tries(() => { const a = nb(5, max - 10), b = nb(3, max - a); return a + b <= max && okA(a, b) ? add(a, b, `Tu roules ${a} km. Puis encore ${b} km.`, 'Combien de km en tout ?', '🛣️') : null; });
    const fuelNeed = () => tries(() => { const T_ = nb(Math.ceil(max / 2), max), k = nb(2, T_ - 2); return okA(k, T_ - k) ? comp(k, T_, `Il faut ${T_} L pour partir. Ton réservoir a ${k} L.`, 'Combien de litres ajouter ?', '⛽') : null; });
    const fuelAdd = () => tries(() => { const k = nb(3, max - 8), b = nb(2, max - k); return k + b <= max && okA(k, b) ? add(k, b, `Ton réservoir a ${k} L. Tu ajoutes ${b} L.`, 'Combien de litres maintenant ?', '⛽') : null; });
    const fuelUsed = () => tries(() => { const a = nb(8, max), b = nb(2, a - 1); return okS(a, b) ? sub(a, b, `Ton réservoir a ${a} L. Tu as consommé ${b} L.`, 'Combien de litres restent ?', '⛽') : null; });
    const cars = () => tries(() => { const a = nb(2, Math.floor(max / 2)), b = nb(2, Math.min(9, max - a)); return a + b <= max && okA(a, b) ? add(a, b, `Au péage, il y a ${a} voitures et ${b} camions.`, 'Combien de véhicules ?', '🚗') : null; });
    const carsLeft = () => tries(() => { const a = nb(5, Math.min(max, 30)), b = nb(1, a - 1); return okS(a, b) ? sub(a, b, `${a} voitures font la queue. ${b} passent la barrière.`, 'Combien de voitures restent ?', '🚗') : null; });
    const toll = () => tries(() => { const p = nb(2, 9), given = pick(r, [10, 20].filter((v) => v <= Math.max(10, max))); return given > p ? sub(given, p, `Le péage coûte ${p} €. Tu donnes ${given} €.`, 'Combien on te rend ?', '🪙') : null; });
    const tollTotal = () => tries(() => { const p = nb(2, Math.floor(max / 2)); return add(p, p, `Le péage coûte ${p} € à l’aller. Autant au retour.`, 'Combien en tout ?', '🪙'); });
    const park = () => tries(() => { const N = nb(Math.ceil(max / 2), max), o = nb(3, N - 2); return okS(N, o) ? sub(N, o, `Le parking a ${N} places. ${o} sont prises.`, 'Combien de places libres ?', '🅿️') : null; });
    const parkNew = () => tries(() => { const a = nb(2, max - 6), b = nb(2, Math.min(9, max - a)); return a + b <= max && okA(a, b) ? add(a, b, `${a} voitures sont garées. ${b} autres arrivent.`, 'Combien de voitures garées ?', '🚗') : null; });
    const cities = () => {
      const v = ctx.visited || 0, tot = ctx.total || 0;
      return tot > v && v >= 1 && tot <= max && okS(tot, v) ? sub(tot, v, `Sur la carte, il y a ${tot} villes. Tu en as visité ${v}.`, 'Combien en reste-t-il ?', '🏙️') : null;
    };
    const citiesAdd = () => tries(() => { const v = ctx.visited || 0; if (v < 2 || v > max - 4) return null; const b = nb(2, Math.min(9, max - v)); return okA(v, b) ? add(v, b, `Tu as visité ${v} villes. Tu en visites ${b} de plus.`, 'Combien en tout ?', '🏙️') : null; });
    const by = { route: [km, kmAdd, cities, citiesAdd, fuelUsed], station: [fuelNeed, fuelAdd, fuelUsed, km], peage: [toll, tollTotal, cars, carsLeft], parking: [park, parkNew, cars, carsLeft] };
    const pool = (by[g] || by.route).concat(g === 'route' ? [] : [cities, kmAdd]);
    const order = pool.map((f) => [r(), f]).sort((x, y) => x[0] - y[0]).map((x) => x[1]);
    for (const f of order) { const q = f(); if (q) return Object.assign(q, { speech: q.text + ' ' + q.consigne }); }
    return Object.assign(add(2, 3, 'Tu as 2 voitures. Une famille en ajoute 3.', 'Combien de voitures ?', '🚗'), { speech: 'Tu as 2 voitures. Une famille en ajoute 3. Combien de voitures ?' });
    function addGuided(a, b) { const steps = []; const need = 10 - u(a); if (u(a) + b > 9 && u(a) !== 0 && b > need && b < 10) { steps.push(`${a} + ${need} = ${a + need}`, `${a + need} + ${b - need} = ${a + b}`); } return steps.length ? steps : null; }
    function subGuided(a, b) { if (u(a) < b && b < 10 && u(a) !== 0) return [`${a} − ${u(a)} = ${a - u(a)}`, `${a - u(a)} − ${b - u(a)} = ${a - b}`]; return null; }
  }

  const MAKERS = { hole, missing, decomp, compare, line, trip };

  /* make(kind, level, ctx, rng) → question complète. ctx : { carry, borrow, game, km, to, visited, total }. */
  function make(kind, level, ctx, rng) {
    const r = rng || Math.random, c = ctx || {};
    if (!MAKERS[kind]) throw new Error('format inconnu : ' + kind);
    const q = MAKERS[kind](lvl(level), c, r);
    return Object.assign({ kind: 'fmt', source: 'detente', fmtLevel: lvl(level) }, q);
  }
  /* Choisit un format parmi `allowed` (tous par défaut) en évitant de répéter les derniers (`recent`). */
  function pickKind(allowed, recent, rng) {
    const r = rng || Math.random, list = (allowed && allowed.length ? allowed : KIND_IDS).filter((k) => MAKERS[k]);
    const fresh = list.filter((k) => !(recent || []).slice(-2).includes(k));
    return pick(r, fresh.length ? fresh : list);
  }
  /* Niveau d'après les positions de l'enfant (0..5 → classe A/B/C) : on prend le plus bas des deux calculs (exercices jamais plus durs que le parcours). */
  function levelFor(addPos, subPos) { return Math.min((addPos | 0) % 3, (subPos | 0) % 3); }
  function contextFor(addPos, subPos, extra) { return Object.assign({ carry: addPos >= 3, borrow: subPos >= 3 }, extra || {}); }

  ERM.Formats = { KINDS, KIND_IDS, make, pickKind, levelFor, contextFor, compSteps };
})();
