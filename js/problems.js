/* Euro-Route Maths — problèmes (étapes 5 et 6) : situations, gabarits, démarches acceptées et jugement.
 * Les nombres viennent des ensembles de couples de ERM.Arith, au niveau de l'enfant dans le parcours de l'opération (aucun plafond lié à la compréhension).
 * Aucun accès au DOM. Plusieurs démarches correctes sont acceptées (retrait ou complément, etc.). */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  const POS_IDS = ['5A', '5B', '5C', '6A', '6B', '6C'];
  const SITUATIONS = [['reunir', 'retirer'], ['reunir', 'retirer', 'comparer', 'manque']];
  const situationsAt = (pos) => SITUATIONS[pos < 1 ? 0 : 1];
  const hasExtras = (pos) => pos >= 2;               // donnée inutile et mots-pièges à partir de 5C

  /* Gabarits : s = phrases (2 au plus, 12 mots au plus chacune), {a} {b} {c} = nombres. Le dernier mot est la question.
   * calc : opération de calcul de la démarche principale. trap : opération que le mot-piège suggère à tort. */
  const T = {
    reunir: [
      { id: 'r1', s: ['Le bus a {a} voyageurs et {b} montent à la gare.', 'Combien de voyageurs maintenant ?'] },
      { id: 'r2', s: ['Léa a {a} cartes postales et en achète {b}.', 'Combien en a-t-elle ?'] },
      { id: 'r3', s: ['Le train roule {a} km le matin et {b} km le soir.', 'Combien de km en tout ?'] },
      { id: 'r4', s: ['Tom range {a} valises dans le car, puis {b} autres.', 'Combien de valises dans le car ?'] },
      { id: 'r5', s: ['Un ferry transporte {a} voitures et {b} camions.', 'Combien de véhicules en tout ?'] },
      { id: 'r6', s: ['Nina colle {a} photos dans son carnet, puis {b} autres.', 'Combien de photos a-t-elle collées ?'] },
      { id: 'r7', s: ['Hugo ramasse {a} coquillages le matin et {b} l’après-midi.', 'Combien en a-t-il en tout ?'] },
      { id: 'r8', s: ['Le train a {a} places assises et {b} places debout.', 'Combien de places en tout ?'] },
      { id: 'r9', s: ['Zoé goûte {a} bretzels, puis encore {b}.', 'Combien de bretzels a-t-elle mangés ?'] },
      { id: 'r10', s: ['Le coffre a {a} valises et on en ajoute {b}.', 'Combien de valises y a-t-il ?'] },
      { id: 'r11', s: ['Sami voit {a} vélos rouges et {b} vélos bleus.', 'Combien de vélos voit-il ?'] },
      { id: 'r12', s: ['Au musée, {a} filles et {b} garçons entrent.', 'Combien d’enfants entrent ?'] },
      { id: 'rs2', g: 'station', s: ['Papa met {a} L d’essence, puis encore {b} L.', 'Combien de litres a-t-il mis ?'] },
      { id: 'rp3', g: 'peage', s: ['Au péage, {a} voitures passent, puis {b} camions.', 'Combien de véhicules passent ?'] },
      { id: 'rk2', g: 'parking', s: ['{a} motos sont garées et {b} motos arrivent.', 'Combien de motos sont garées ?'] },
      { id: 'rs1', g: 'station', s: ['Le camion prend {a} L de gazole, puis {b} L.', 'Combien de litres a-t-il pris ?'] },
      { id: 'rp0', g: 'peage', s: ['Léa paie {a} euros au premier péage et {b} euros au second.', 'Combien a-t-elle payé ?'] },
      { id: 'rk1', g: 'parking', s: ['Sur le parking, {a} voitures sont garées et {b} arrivent.', 'Combien de voitures y a-t-il ?'] }
    ],
    retirer: [
      { id: 't1', s: ['Le bus a {a} voyageurs et {b} descendent.', 'Combien de voyageurs restent ?'] },
      { id: 't2', s: ['Zoé a {a} billets et en donne {b}.', 'Combien lui en reste-t-il ?'] },
      { id: 't3', s: ['Le camion porte {a} caisses et en livre {b}.', 'Combien de caisses restent ?'] },
      { id: 't4', s: ['Hugo a {a} euros et achète un snack à {b} euros.', 'Combien lui reste-t-il ?'] },
      { id: 't5', s: ['Il y a {a} voitures sur le parking et {b} partent.', 'Combien en reste-t-il ?'] },
      { id: 't6', s: ['Nina a {a} autocollants et en colle {b} dans son carnet.', 'Combien lui en reste-t-il ?'] },
      { id: 't7', s: ['Le train a {a} voyageurs et {b} descendent à Metz.', 'Combien de voyageurs restent ?'] },
      { id: 't8', s: ['Tom a {a} billes et en perd {b} en jouant.', 'Combien lui en reste-t-il ?'] },
      { id: 't9', s: ['Hugo a préparé {a} sandwichs et en mange {b}.', 'Combien en reste-t-il ?'] },
      { id: 't10', s: ['Il y avait {a} bonbons et {b} sont mangés.', 'Combien sont encore dans le sac ?'] },
      { id: 't11', s: ['Il y avait {a} oiseaux et {b} s’envolent.', 'Combien sont encore sur le toit ?'] },
      { id: 't12', s: ['Tom a {a} images et en offre {b} à Zoé.', 'Combien d’images garde-t-il ?'] },
      { id: 'ts2', g: 'station', s: ['Le réservoir a {a} L et le voyage en utilise {b} L.', 'Combien de litres y a-t-il encore ?'] },
      { id: 'tk2', g: 'parking', s: ['{a} places sont prises et {b} voitures s’en vont.', 'Combien de places sont prises maintenant ?'] },
      { id: 'ts1', g: 'station', s: ['Le réservoir a {a} L et la voiture en utilise {b} L.', 'Combien de litres restent ?'] },
      { id: 'tp0', g: 'peage', s: ['Léa donne {a} euros pour un péage de {b} euros.', 'Combien d’euros le péage lui rend-il ?'] },
      { id: 'tk1', g: 'parking', s: ['Le parking a {a} voitures et {b} partent le soir.', 'Combien de voitures restent ?'] }
    ],
    comparer: [
      { id: 'c1', s: ['Le train A fait {a} km, le train B {b} km.', 'Combien de km en plus pour le train A ?'] },
      { id: 'c2', s: ['Nina a {a} cartes postales et Tom en a {b}.', 'Combien Nina en a-t-elle de plus ?'] },
      { id: 'c3', s: ['Le car a {a} places et le minibus a {b} places.', 'Combien de places de plus dans le car ?'] },
      { id: 'c4', s: ['Zoé a {a} autocollants et Hugo en a {b}.', 'Combien Zoé en a-t-elle de plus ?'] },
      { id: 'c5', s: ['Tom a roulé {a} km à vélo, Léa {b} km.', 'Combien de km de plus pour Tom ?'] },
      { id: 'c6', s: ['Le train A a {a} voyageurs, le train B en a {b}.', 'Combien de voyageurs en moins dans le train B ?'] },
      { id: 'c7', s: ['Nina a roulé {a} km et Sami {b} km.', 'Combien de km de moins pour Sami ?'] },
      { id: 'c8', s: ['Hugo a {a} billes et Léa en a {b}.', 'Combien Léa en a-t-elle de moins ?'] },
      { id: 'ck1', g: 'parking', s: ['Le parking A a {a} places, le B en a {b}.', 'Combien de places de plus au parking A ?'] }
    ],
    manque: [
      { id: 'm1', s: ['Le billet coûte {a} euros et Léa a {b} euros.', 'Combien d’euros lui manque-t-il ?'] },
      { id: 'm2', s: ['Il faut {a} caisses et Hugo en a déjà {b}.', 'Combien de caisses lui manque-t-il ?'] },
      { id: 'm3', s: ['Le car a {a} places et {b} sont prises.', 'Combien de places sont libres ?'] },
      { id: 'm4', s: ['Nina veut {a} cartes postales et en a déjà {b}.', 'Combien lui en manque-t-il ?'] },
      { id: 'm5', s: ['Le plein demande {a} L, le réservoir en a {b}.', 'Combien de litres manque-t-il ?'] },
      { id: 'm6', s: ['Le jeu coûte {a} euros et Tom a {b} euros.', 'Combien d’euros doit-il encore trouver ?'] },
      { id: 'm7', s: ['Le groupe veut {a} places et il y en a {b}.', 'Combien de places faut-il encore trouver ?'] },
      { id: 'm8', s: ['Zoé veut coller {a} images et en a {b}.', 'Combien d’images lui manquent ?'] },
      { id: 'mp0', g: 'peage', s: ['Le péage coûte {a} euros et Tom a {b} euros.', 'Combien d’euros lui manque-t-il ?'] },
      { id: 'mk1', g: 'parking', s: ['Le parking a {a} places et {b} sont occupées.', 'Combien de places sont libres ?'] }
    ]
  };
  /* Variantes : mot-piège (le mot suggère l'autre opération) et donnée inutile {c}. */
  const TRAPS = {
    reunir: [{ id: 'rp1', trap: 'sub', s: ['Léa a {a} billets et Tom lui en donne {b}.', 'Combien lui en reste-t-il ?'] },
      { id: 'rp2', trap: 'sub', s: ['Le bus a {a} voyageurs et {b} montent à la gare.', 'Combien en reste-t-il à bord ?'] }],
    retirer: [{ id: 'tp1', trap: 'add', s: ['Zoé a {a} billets et en donne {b}.', 'Combien en a-t-elle en tout maintenant ?'] }],
    comparer: [],
    manque: [{ id: 'mp1', trap: 'add', s: ['Le billet coûte {a} euros et Léa a {b} euros.', 'Combien de plus lui faut-il ?'] }]
  };
  const EXTRAS = {
    reunir: [{ id: 'rd1', s: ['Le train de {c} places a {a} voyageurs et {b} montent.', 'Combien de voyageurs maintenant ?'] }],
    retirer: [{ id: 'td1', s: ['Un bus de {c} places a {a} voyageurs et {b} descendent.', 'Combien de voyageurs restent ?'] },
      { id: 'td2', s: ['Zoé a {a} billets et {c} cartes, elle donne {b} billets.', 'Combien de billets lui reste-t-il ?'] }],
    comparer: [{ id: 'cd1', s: ['Le train A fait {a} km et B {b} km ({c} gares).', 'Combien de km de plus pour A ?'] }],
    manque: [{ id: 'md1', s: ['Le billet coûte {a} euros, la valise {c} euros.', 'Léa a {b} euros : combien lui manque-t-il pour le billet ?'] }]
  };
  const ALL = [].concat(...Object.values(T), ...Object.values(TRAPS), ...Object.values(EXTRAS));

  /* Démarches acceptées. Chaque démarche : { id, sig, nums } ; sig '+' (a+b), '−' (a−b, ordre imposé), '?' (b+?=a, complément). */
  function waysOf(situation, a, b) {
    if (situation === 'reunir') return [{ id: 'add', sig: '+', nums: [a, b] }];
    if (situation === 'retirer') return [{ id: 'sub', sig: '−', nums: [a, b] }, { id: 'complement', sig: '?', nums: [b, a] }];
    return [{ id: 'sub', sig: '−', nums: [a, b] }, { id: 'complement', sig: '?', nums: [b, a] }]; // comparer et manque : grand − petit, ou petit + ? = grand
  }
  const sameSet = (x, y) => x.length === y.length && [...x].sort((p, q) => p - q).every((v, i) => v === [...y].sort((p, q) => p - q)[i]);

  /* judge(problem, démarche{ sig:'+'|'−'|'?', nums:[…] }) → { ok:true, way } ou { ok:false, type } avec type ∈ op_wrong, num_unused, num_missing, order_swapped, keyword_trap.
   * Les erreurs sont des HYPOTHÈSES sur le choix de l'enfant. */
  function judge(p, d) {
    const nums = (d && d.nums) || [], sig = d && d.sig;
    const needed = [p.a, p.b];
    for (const w of p.ways) if (w.sig === sig && w.nums.length === nums.length && (sig === '+' ? sameSet(w.nums, nums) : w.nums.every((v, i) => v === nums[i]))) return { ok: true, way: w.id };
    // complément : a + ? = c, ordre des deux nombres libre pour l'addition
    if (sig === '?' && sameSet(nums, [p.a, p.b]) && p.ways.some((w) => w.sig === '?')) return { ok: true, way: 'complement' };
    if (p.c !== undefined && nums.includes(p.c)) return { ok: false, type: 'num_unused' };
    if (!needed.every((v) => nums.includes(v)) || nums.length < 2) return { ok: false, type: 'num_missing' };
    if (sig === '−' && nums[0] === p.b && nums[1] === p.a && p.main === '−') return { ok: false, type: 'order_swapped' };
    if (p.trap && ((p.trap === 'add' && sig === '+') || (p.trap === 'sub' && (sig === '−' || sig === '?')))) return { ok: false, type: 'keyword_trap' };
    return { ok: false, type: 'op_wrong' };
  }
  const MESSAGES = {
    op_wrong: 'Relis : on ajoute ou on enlève ?',
    num_unused: 'Tous ces nombres servent-ils ?',
    num_missing: 'Il manque un nombre. Relis.',
    order_swapped: 'Quel nombre vient en premier ?',
    keyword_trap: 'Attention : ce mot peut tromper.'
  };

  /* « Que cherche-t-on ? » : ce que demande la question, en une courte phrase (aide facultative avant de calculer). */
  const LOOKS = {
    reunir: 'On cherche combien il y en a en tout.',
    retirer: 'On cherche combien il en reste.',
    comparer: 'On cherche de combien l’un a plus que l’autre.',
    manque: 'On cherche ce qui manque pour arriver au bon nombre.'
  };
  const lookOf = (p) => LOOKS[p.situation];

  /* Même histoire avec de petits nombres (exemple « plus simple » proposé après plusieurs erreurs) : somme ≤ 10, jamais de retenue. */
  function simpler(p, rng) {
    const r = rng || Math.random, op = p.op;
    const a0 = op === 'add' ? 2 + Math.floor(r() * 5) : 4 + Math.floor(r() * 6);          // add : 2..6 ; sub : 4..9
    const b0 = op === 'add' ? 1 + Math.floor(r() * Math.min(4, 10 - a0)) : 1 + Math.floor(r() * (a0 - 2));
    const a = a0, b = b0, result = op === 'add' ? a + b : a - b;
    const same = T[p.situation].filter((t) => t.id === p.templateId || (!t.g && T[p.situation].every((u) => u.id !== p.templateId)));
    const pool = same.length ? same : T[p.situation].filter((t) => !t.g);
    const tpl = pool[Math.floor(r() * pool.length)];
    const sentences = renameAll(fill(tpl.s, { a, b, c: 0 }), r);
    return { templateId: tpl.id, situation: p.situation, op, a, b, result, answer: String(result), sentences, text: sentences.join(' '), look: LOOKS[p.situation] };
  }

  /* Opération de calcul de la démarche, pour la fenêtre de calcul : add, sub ou add.complement. */
  function calcOf(p, wayId) {
    if (wayId === 'complement') return { op: 'add', complement: true };
    return { op: p.situation === 'reunir' ? 'add' : 'sub', complement: false };
  }

  /* Phrases d'un gabarit, nombres insérés ; les prénoms des gabarits sont remplacés au hasard (toujours les mêmes pour tout le problème). */
  const NAMES = ['Léa', 'Tom', 'Zoé', 'Hugo', 'Nina', 'Lou', 'Sami', 'Emma', 'Noah', 'Jade', 'Ali', 'Mia'];
  const FIXED = ['Léa', 'Tom', 'Zoé', 'Hugo', 'Nina'];
  function renameAll(sentences, r) {
    const used = FIXED.filter((n) => sentences.some((t) => new RegExp(`\\b${n}\\b`).test(t)));
    const pool = NAMES.slice(); const map = {};
    used.forEach((n) => { const i = Math.floor(r() * pool.length); map[n] = pool.splice(i, 1)[0]; });
    return sentences.map((t) => used.reduce((x, n) => x.replace(new RegExp(`\\b${n}\\b`, 'g'), '\u0001' + n), t)).map((t) => t.replace(/\u0001(\S+?)\b/g, (_, n) => map[n] || n));
  }
  const fill = (s, v) => s.map((x) => x.replace(/\{(a|b|c)\}/g, (_, k) => v[k]));

  /* Nombres : couple (a, b) de l'ensemble de l'opération au niveau de l'enfant (60 % position courante, 40 % inférieure). */
  function drawNumbers(op, numPos, rng, preferComplementAt) {
    const lower = numPos > 0 && rng() >= 0.6 ? Math.floor(rng() * numPos) : numPos;
    const forms = ERM.Arith.FORMS[op][lower];
    const draw = () => {
      let x = rng() * 100, fi = forms.length - 1;
      for (let i = 0; i < forms.length; i++) { x -= forms[i].w; if (x <= 0) { fi = i; break; } }
      const list = ERM.Arith.pairs(op, lower, fi);
      return list[Math.floor(rng() * list.length)];
    };
    let pair = draw();
    if (preferComplementAt !== undefined && op === 'sub') {       // démarche alternative (complément) possible au niveau de l'addition de l'enfant
      for (let k = 0; k < 20; k++) {
        if (ERM.Arith.fits('add', preferComplementAt, pair[1], pair[0] - pair[1]) || ERM.Arith.fits('add', preferComplementAt, pair[0] - pair[1], pair[1])) break;
        pair = draw();
      }
    }
    return { pair, level: lower };
  }

  /* build(pos 0..5, op 'add'|'sub', numPos 0..5 (position de l'enfant dans le parcours de op), rng, opts{recent[], addPos}) */
  function build(pos, op, numPos, rng, opts) {
    const r = rng || Math.random, o = opts || {}, recent = o.recent || [];
    if (!(pos >= 0 && pos <= 5) || (op !== 'add' && op !== 'sub')) throw new Error(`problème inconnu : ${pos} ${op}`);
    const situs = situationsAt(pos).filter((s) => (s === 'reunir') === (op === 'add'));
    const situation = situs[Math.floor(r() * situs.length)];
    const nm = drawNumbers(op, numPos, r, op === 'sub' ? (o.addPos !== undefined ? o.addPos : 0) : undefined);
    let a = nm.pair[0], b = nm.pair[1];
    const result = op === 'add' ? a + b : a - b;
    // Variante (donnée inutile, mot-piège) à partir de 5C
    let kind = 'plain', pool = T[situation];
    if (hasExtras(pos)) {
      const x = r();
      if (x < 0.3 && TRAPS[situation].length) { kind = 'trap'; pool = TRAPS[situation]; }
      else if (x < 0.6 && EXTRAS[situation].length) { kind = 'extra'; pool = EXTRAS[situation]; }
    }
    // Pas un des 6 derniers gabarits : d'abord dans la variante tirée, sinon dans toute la situation, sinon sans contrainte.
    const whole = T[situation].concat(hasExtras(pos) ? TRAPS[situation].concat(EXTRAS[situation]) : []);
    let fresh = pool.filter((t) => !recent.includes(t.id));
    if (o.game && Math.random() < 0.6) { const themed = fresh.filter((t) => t.g === o.game); if (themed.length) fresh = themed; }   // le décor du lieu quand il existe
    else fresh = fresh.filter((t) => !t.g).length ? fresh.filter((t) => !t.g) : fresh;
    if (!fresh.length) fresh = whole.filter((t) => !recent.includes(t.id));
    if (!fresh.length) fresh = pool;
    const tpl = fresh[Math.floor(r() * fresh.length)];
    let c;
    if (kind === 'extra') {
      do { c = 2 + Math.floor(r() * 98); } while (c === a || c === b || c === result);
    }
    // Pour l'addition, a et b peuvent être présentés dans un ordre quelconque ; pour la soustraction, a est le grand nombre.
    const sentences = renameAll(fill(tpl.s, { a, b, c }), r);
    const ways = waysOf(situation, a, b);
    const main = situation === 'reunir' ? '+' : '−';
    if (op === 'add') ways[0].nums = [a, b];
    const cls = ERM.Arith.classOf(Math.max(a, b, result));
    return {
      kind: 'problem', track: 'prob', pos, posId: POS_IDS[pos], situation, templateId: tpl.id, variant: kind,
      op, main, a, b, c, result, answer: String(result), sentences, text: sentences.join(' '),
      trap: kind === 'trap' ? tpl.trap : undefined, ways, classIdx: cls, numLevel: nm.level,
      look: LOOKS[situation], consigne: pos < 3 ? 'Choisis les nombres et le calcul !' : 'Trouve la réponse !',
      numbers: kind === 'extra' ? [a, b, c] : [a, b],
      hint: { type: 'blocks', a, b, op: op === 'add' ? '+' : '-', result, hops: ERM.Math && ERM.Math.hops ? ERM.Math.hops(a, result) : [] }
    };
  }

  /* make(sk, rng, opts) : choisit l'opération (plancher de 30 %), puis construit le problème au niveau de l'enfant. */
  function make(sk, rng, opts) {
    const r = rng || Math.random, o = opts || {};
    const op = o.op || ERM.Progress.pickProblemOp(sk, r, o.today);
    // `recent` : identifiants des 6 derniers gabarits, tenus par l'appelant (non sauvegardés).
    return build(o.pos !== undefined ? o.pos : sk.tracks.prob.pos, op, sk.tracks[op].pos, r, { recent: (o.recent || []).slice(-6), addPos: sk.tracks.add.pos, game: o.game });
  }

  ERM.Problems = { POS_IDS, ALL_IDS: ALL.map((x) => x.id), situationsAt, hasExtras, waysOf, judge, calcOf, build, make, simpler, lookOf, LOOKS, MESSAGES };
})();
