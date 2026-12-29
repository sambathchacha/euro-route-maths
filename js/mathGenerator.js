/* Euro-Route Maths — générateur de questions CE1.
 * Voir .claude/skills/pedagogie-ce1-tdah : notions strictes, consignes < 10 mots,
 * chaque question fournit une aide visuelle (hint). Aucune logique de temps. */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  const NOTIONS = {
    complements: 'Compléments à 10, 20, 100',
    addsub: 'Additions et soustractions',
    doubles: 'Doubles et moitiés',
    tables: 'Tables de ×2 à ×5',
    compare: 'Comparer (<, >, =)',
    heure: 'Lire l’heure (pile, demie)',
    monnaie: 'Monnaie (euros)',
    reperage: 'Quadrillage (ex. B3)'
  };

  /* Notions jouables dans chaque mini-jeu. */
  const GAMES = {
    route: ['addsub', 'doubles', 'tables', 'compare', 'complements', 'heure', 'monnaie'],
    station: ['complements'],
    peage: ['monnaie'],
    parking: ['tables', 'reperage']
  };
  const GAME_ORDER = ['route', 'station', 'peage', 'parking'];

  const rnd = (min, max) => min + Math.floor(Math.random() * (max - min + 1));
  const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  /* 3 réponses numériques distinctes, positives, dont la bonne. */
  function numericOptions(answer, deltas) {
    const set = new Set([answer]);
    for (const d of shuffle(deltas)) {
      if (set.size >= 3) break;
      const v = answer + d;
      if (v > 0 && v <= 200) set.add(v);
    }
    let k = 1;
    while (set.size < 3) { set.add(answer + 10 + k); k++; }
    return shuffle(Array.from(set)).map(String);
  }

  /* Bonds sur la droite numérique (aide « bonds kilométriques ») de `from` à `to`.
   * En avant : jusqu'à la dizaine suivante, puis de 10 en 10, puis le reste.
   * En arrière : de 10 en 10, puis les unités. Au-delà de 9 dizaines, un seul grand bond. */
  function hops(from, to) {
    const out = [];
    let x = from;
    if (to > from) {
      const next = Math.ceil(x / 10) * 10;
      if (x % 10 !== 0 && next < to) { out.push([x, next]); x = next; }
      let tens = Math.floor((to - x) / 10);
      if (tens > 9) { out.push([x, x + tens * 10]); x += tens * 10; } else while (tens-- > 0) { out.push([x, x + 10]); x += 10; }
      if (x < to) out.push([x, to]);
    } else if (to < from) {
      let tens = Math.floor((from - to) / 10);
      if (tens > 9) { out.push([x, x - tens * 10]); x -= tens * 10; } else while (tens-- > 0) { out.push([x, x - 10]); x -= 10; }
      if (x > to) out.push([x, to]);
    }
    return out.map(([a, b]) => ({ from: a, to: b }));
  }

  /* level : 1 (début du voyage) à 3 (fin). */
  const levelFor = (cityIndex) => Math.min(3, 1 + Math.floor((cityIndex || 0) / 3));

  /* ---------- Générateurs pour la Route à 3 Voies (QCM 3 voies) ---------- */
  const route = {
    addsub(level) {
      const add = Math.random() < 0.55;
      let a, b;
      if (level === 1) {
        if (add) { a = rnd(2, 12); b = rnd(1, 20 - a); } else { a = rnd(6, 20); b = rnd(1, a - 1); }
      } else if (level === 2) {
        if (add) { a = rnd(10, 40); b = rnd(2, 9); } else { a = rnd(15, 50); b = rnd(2, 9); }
      } else {
        if (add) { a = rnd(20, 70); b = rnd(10, 100 - a); } else { a = rnd(40, 99); b = rnd(10, a - 10); }
      }
      const answer = add ? a + b : a - b;
      return {
        notion: 'addsub',
        consigne: 'Calcule et choisis la bonne voie !',
        prompt: `${a} ${add ? '+' : '−'} ${b} = ?`,
        options: numericOptions(answer, [1, -1, 10, -10, 2, -2]),
        answer: String(answer),
        hint: { type: 'blocks', a, b, op: add ? '+' : '-', result: answer, hops: hops(a, answer) }
      };
    },
    doubles(level) {
      const half = Math.random() < 0.5;
      const pool = level === 1 ? [1, 2, 3, 4, 5, 6, 7, 8, 9, 10] : level === 2 ? [6, 7, 8, 9, 10, 11, 12, 15] : [10, 15, 20, 25, 30, 40, 50];
      const n = pick(pool);
      if (half) {
        const whole = n * 2;
        return {
          notion: 'doubles',
          consigne: 'Trouve la moitié !',
          prompt: `La moitié de ${whole} = ?`,
          options: numericOptions(n, [1, -1, 2, -2, n]),
          answer: String(n),
          hint: { type: 'half', whole, result: n }
        };
      }
      return {
        notion: 'doubles',
        consigne: 'Trouve le double !',
        prompt: `Le double de ${n} = ?`,
        options: numericOptions(n * 2, [1, -1, 2, -2, -n]),
        answer: String(n * 2),
        hint: { type: 'double', n, result: n * 2 }
      };
    },
    tables(level) {
      const k = level === 1 ? pick([2, 5]) : pick([2, 3, 4, 5]);
      const n = level === 1 ? rnd(1, 5) : rnd(2, 10);
      const answer = k * n;
      return {
        notion: 'tables',
        consigne: 'Calcule la multiplication !',
        prompt: `${n} × ${k} = ?`,
        options: numericOptions(answer, [k, -k, 1, -1]),
        answer: String(answer),
        hint: { type: 'cars', groups: n, per: k, result: answer }
      };
    },
    compare(level) {
      let left, right, lv, rv;
      const roll = Math.random();
      if (level < 3) {
        const max = level === 1 ? 20 : 100;
        lv = rnd(1, max);
        rv = roll < 0.25 ? lv : rnd(1, max);
        if (rv !== lv && Math.abs(rv - lv) > 30 && level === 2) {
          rv = lv + (Math.random() < 0.5 ? 1 : -1) * rnd(1, 9) * (Math.random() < 0.5 ? 1 : 10);
          rv = Math.max(1, Math.min(99, rv));
        }
        left = String(lv); right = String(rv);
      } else {
        const a = rnd(3, 9), b = rnd(3, 9);
        lv = a + b;
        rv = roll < 0.34 ? lv : lv + pick([-2, -1, 1, 2]);
        left = `${a} + ${b}`; right = String(rv);
      }
      const answer = lv < rv ? '<' : lv > rv ? '>' : '=';
      return {
        notion: 'compare',
        consigne: 'Choisis le bon signe !',
        prompt: `${left}  ?  ${right}`,
        options: ['<', '=', '>'],
        answer,
        fixedOrder: true,
        hint: { type: 'line', left, right, lv, rv }
      };
    },
    complements(level) {
      const target = level === 1 ? 10 : level === 2 ? pick([10, 20]) : pick([20, 100]);
      const known = target === 100 ? rnd(1, 19) * 5 : rnd(1, target - 1);
      const answer = target - known;
      const step = target === 100 ? 10 : 1;
      return {
        notion: 'complements',
        consigne: 'Trouve le nombre qui manque !',
        prompt: `${known} + ? = ${target}`,
        options: numericOptions(answer, [step, -step, 2 * step, -5].filter((d) => d !== 0)),
        answer: String(answer),
        hint: { type: 'complement', target, known, hops: hops(known, target) }
      };
    },
    heure() {
      const h = rnd(1, 12);
      const half = Math.random() < 0.5;
      const label = (hh, hf) => (hf ? `${hh} h 30` : `${hh} h`);
      const other = h === 12 ? 1 : h + 1;
      // Distracteurs : pile/demie inversés, et l'heure suivante (erreur classique sur la petite aiguille).
      const opts = new Set([label(h, half), label(h, !half), label(other, half)]);
      while (opts.size < 3) opts.add(label(rnd(1, 12), Math.random() < 0.5));
      return {
        notion: 'heure',
        consigne: 'Quelle heure est-il ?',
        visual: { type: 'clock', h, m: half ? 30 : 0 },
        prompt: '',
        options: shuffle(Array.from(opts)),
        answer: label(h, half),
        hint: { type: 'clock', h, m: half ? 30 : 0 }
      };
    },
    monnaie(level) {
      const pool = level === 1 ? [1, 2] : level === 2 ? [1, 2, 5] : [1, 2, 5, 10];
      const count = level === 1 ? rnd(2, 3) : rnd(3, 4);
      const items = [];
      for (let i = 0; i < count; i++) items.push(pick(pool));
      items.sort((a, b) => b - a);
      const answer = items.reduce((s, v) => s + v, 0);
      return {
        notion: 'monnaie',
        consigne: 'Combien d’euros en tout ?',
        visual: { type: 'coins', items },
        prompt: '',
        options: numericOptions(answer, [1, -1, 2, -2, 5]).map((v) => v + ' €'),
        answer: answer + ' €',
        hint: { type: 'coins', items, result: answer }
      };
    }
  };

  /* o (facultatif, mélange pédagogique) : { source: 'detente' | 'legacy', tables: 0 | 1 | 2 }.
   * Sans o, comportement d'origine. Les multiplications (tables) ne sortent d'elles-mêmes que si o.tables > 0 ;
   * 1 = ×2 et ×5, facteurs ≤ 5 ; 2 = ×2 à ×5, facteurs ≤ 10. Un choix explicite de l'adulte (notion) est toujours respecté. */
  const DETENTE_ROUTE = ['doubles', 'compare', 'heure'];
  function routeQuestion(notion, cityIndex, o) {
    let n;
    if (notion && GAMES.route.includes(notion)) n = notion;
    else if (o && o.source === 'detente') n = pick(DETENTE_ROUTE.concat(o.tables > 0 ? ['tables'] : []));
    else if (o && o.source === 'legacy') n = pick(['complements', 'monnaie']);
    else n = pick(GAMES.route);
    return route[n](o && o.tables > 0 && n === 'tables' && !notion ? o.tables : levelFor(cityIndex));
  }

  /* ---------- La Station-Service : compléments ---------- */
  function stationQuestion(cityIndex, local, refill = false) {
    const level = levelFor(cityIndex);
    // À pied ou à vélo, on remplit une gourde : 10 ou 20 (pas 100 !).
    const target = refill ? (level === 1 ? 10 : level === 2 ? 20 : pick([20, 100])) :
      level === 1 ? 10 : level === 2 || local ? pick([10, 20]) : pick([20, 100]);
    const capacity = target === 100 ? 100 : 20;
    const unit = target === 100 ? 5 : 1;
    const known = refill ? capacity * ERM.Fuel.reserve / 100 : target === 100 ? rnd(2, 18) * 5 : rnd(1, target - 1);
    return {
      notion: 'complements',
      consigne: 'Remplis le réservoir jusqu’au trait !',
      target, known, unit,
      ...(refill ? { refill, capacity } : {}),
      answer: target - known,
      steps: target === 100 ? [10, 5] : [1, 5].filter((s) => s < target),
      hint: { type: 'complement', target, known, hops: hops(known, target) }
    };
  }

  /* ---------- Le Péage Euro : monnaie ---------- */
  function peageQuestion(cityIndex) {
    const level = levelFor(cityIndex);
    const price = level === 1 ? rnd(3, 9) : level === 2 ? rnd(8, 19) : rnd(15, 39);
    return {
      notion: 'monnaie',
      consigne: 'Paie exactement le péage !',
      price,
      money: price >= 8 ? [1, 2, 5, 10, 20] : [1, 2, 5, 10],
      hint: { type: 'pay', price, example: greedy(price, price >= 8) }
    };
  }
  function greedy(price, with20) {
    const out = [];
    let rest = price;
    for (const v of (with20 ? [20, 10, 5, 2, 1] : [10, 5, 2, 1])) while (rest >= v) { out.push(v); rest -= v; }
    return out;
  }

  /* ---------- Le Parking Géométrique ---------- */
  const COLS = ['A', 'B', 'C', 'D', 'E'];
  function parkingQuestion(notion, cityIndex, o) {
    const mode = notion === 'tables' || notion === 'reperage' ? notion
      : o ? (o.source === 'detente' || !(o.tables > 0) ? 'reperage' : 'tables') : pick(['tables', 'reperage']);
    if (mode === 'tables') {
      const level = levelFor(cityIndex);
      const cols = level === 1 ? pick([2, 5]) : pick([2, 3, 4, 5]);
      const rows = level === 1 ? rnd(2, 4) : rnd(2, 6);
      const answer = rows * cols;
      return {
        notion: 'tables', mode,
        consigne: 'Compte les voitures du parking !',
        rows, cols,
        options: numericOptions(answer, [cols, -cols, 1, -1]),
        answer: String(answer),
        hint: { type: 'cars', groups: rows, per: cols, result: answer }
      };
    }
    const nCols = 5, nRows = 4;
    const col = rnd(0, nCols - 1), row = rnd(1, nRows);
    const target = COLS[col] + row;
    // Quelques voitures déjà garées (jamais sur la case cible).
    const taken = new Set();
    while (taken.size < 5) {
      const c = COLS[rnd(0, nCols - 1)] + rnd(1, nRows);
      if (c !== target) taken.add(c);
    }
    return {
      notion: 'reperage', mode,
      consigne: 'Gare-toi sur la bonne case !',
      cols: COLS.slice(0, nCols), nRows,
      target, taken: Array.from(taken),
      answer: target,
      hint: { type: 'grid', col: COLS[col], row }
    };
  }

  /* Mini-jeux compatibles avec la notion choisie par le Mentor (ou tous). */
  function gamesFor(notion) {
    if (!notion) return GAME_ORDER.slice();
    return GAME_ORDER.filter((g) => GAMES[g].includes(notion));
  }

  /* theme : 'car' (autoroute), 'walk' (à pied dans Strasbourg) ou 'bike' (à vélo en Alsace).
   * Mêmes notions et mêmes bornes : seuls l'habillage et les consignes changent (toujours < 10 mots). */
  const THEMED = {
    walk: { lane: 'le bon chemin', toll: 'Paie ton ticket de tram !', shop: 'tram', park: 'Trouve le bon chalet de Noël !', place: 'chalet', lot: 'car' },
    bike: { lane: 'la bonne piste', toll: 'Paie ton goûter à la boulangerie !', shop: 'boulangerie', park: 'Range ton vélo sur la bonne case !', place: 'bike', lot: 'bike', count: 'Compte les vélos garés !' }
  };
  function question(game, notion, cityIndex, theme, o) {
    const T = THEMED[theme];
    let q;
    switch (game) {
      case 'station': q = stationQuestion(cityIndex, !!T, o?.refill && !T); break;
      case 'peage': q = peageQuestion(cityIndex); break;
      case 'parking': q = parkingQuestion(notion, cityIndex, o); break;
      default: q = routeQuestion(notion, cityIndex, o);
    }
    if (!T) return q;
    q.consigne = q.consigne.replace('la bonne voie', T.lane);
    if (game === 'station') Object.assign(q, { consigne: 'Remplis ta gourde jusqu’au trait !', basket: true, unitLabel: 'L' });
    if (game === 'peage') Object.assign(q, { consigne: T.toll, shop: T.shop });
    if (game === 'parking' && q.mode === 'reperage') Object.assign(q, { consigne: T.park, place: T.place });
    if (game === 'parking' && q.mode === 'tables') Object.assign(q, { lotKind: T.lot, consigne: T.count || q.consigne });
    return q;
  }

  ERM.Math = { NOTIONS, GAMES, GAME_ORDER, gamesFor, question, levelFor, greedy, hops, _route: route };
})();
