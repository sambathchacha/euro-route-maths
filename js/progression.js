/* Euro-Route Maths — moteur de progression pédagogique (logique pure, sans interface).
 * Voir docs/PLAN_PEDAGOGIQUE.md. Trois parcours indépendants : additions (1A-2C), soustractions (3A-4C), problèmes (5A-6C).
 * Le parcours « problèmes » a deux maîtrises : la compréhension (positions) et le calcul (deux fenêtres : additions, soustractions).
 * Aucune pénalité : rien ici ne retire d'étoile ni ne fait reculer la progression ; seul l'adulte (Mentor) peut revenir en arrière.
 * Toutes les fonctions qui modifient un bloc « skills » le font sur place. `date` = 'AAAA-MM-JJ' (par défaut : aujourd'hui). */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});

  const WINDOW = 10;       // questions retenues par fenêtre
  const THRESHOLD = 8;     // réussites au premier essai nécessaires sur WINDOW
  const DAYS_KEPT = 30, LOG_KEPT = 20, HIST_KEPT = 50;
  const SUPPORTED_V = 1;   // version du bloc « skills » lue par ce code
  const TRACKS = ['add', 'sub', 'prob'];
  const LABELS = {
    add: ['1A', '1B', '1C', '2A', '2B', '2C'],
    sub: ['3A', '3B', '3C', '4A', '4B', '4C'],
    prob: ['5A', '5B', '5C', '6A', '6B', '6C'],
    calc: ['A', 'B', 'C']
  };
  const CODE = { add: 'a', sub: 's', prob: 'p', detente: 'd', legacy: 'l' };
  const DAY_CAT = { add: 'add', sub: 'sub', prob: 'comp', calcadd: 'cadd', calcsub: 'csub', complement: 'cadd' };
  const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

  /* ---------- Dates ---------- */
  function todayStr(d) {
    const x = d || new Date();
    const p = (n) => String(n).padStart(2, '0');
    return `${x.getFullYear()}-${p(x.getMonth() + 1)}-${p(x.getDate())}`;
  }
  function dayNumber(s) { const m = DATE_RE.test(s) ? s.split('-').map(Number) : null; return m ? Math.floor(Date.UTC(m[0], m[1] - 1, m[2]) / 86400000) : null; }
  function daysBetween(a, b) { const x = dayNumber(a), y = dayNumber(b); return x === null || y === null ? null : y - x; }

  function addDays(s, n) { const m = s.split('-').map(Number); const d = new Date(m[0], m[1] - 1, m[2] + n); return todayStr(d); }

  /* ---------- Création ---------- */
  const zeroStat = () => ({ n: 0, f: 0, h: 0, e: 0, ab: 0 });
  const stats = (k) => Array.from({ length: k }, zeroStat);
  const zeros = (k) => Array(k).fill(0);
  function newTrack() { return { pos: 0, win: [], rec: [], ok: zeros(6), stat: stats(6), err: {}, last: '' }; }
  function newCalcOp(withComplement) {
    const c = { pos: 0, win: [], rec: [], ok: zeros(3), stat: stats(3), err: {}, low: 0, last: '' };
    if (withComplement) c.complement = Object.assign(zeroStat(), { err: {} });
    return c;
  }
  function defaultSkills() {
    const prob = newTrack();
    prob.calc = { add: newCalcOp(true), sub: newCalcOp(false) };
    return {
      v: SUPPORTED_V, focus: null, detente: true, options: { tables: 0 },
      tracks: { add: newTrack(), sub: newTrack(), prob },
      days: {}, mix: { hist: '' }, legacy: { n: 0, by: {} }, rewards: [], log: []
    };
  }

  /* ---------- Enregistrement des résultats ---------- */
  const cnt = (arr, c) => arr.filter((x) => x === c).length;
  function bump(map, key) { map[key] = (map[key] || 0) + 1; }
  /* Les types d'erreur sont des HYPOTHÈSES : stockés « h_… » ; « ambigu » et « other » restent tels quels. */
  function errKey(type) { return type === 'ambigu' || type === 'other' ? type : 'h_' + String(type).replace(/^h_/, ''); }
  function dayEntry(sk, date) {
    if (!sk.days[date]) sk.days[date] = { add: zeros(4), sub: zeros(4), comp: zeros(4), cadd: zeros(4), csub: zeros(4), x: {} };
    const keys = Object.keys(sk.days).sort();
    while (keys.length > DAYS_KEPT) delete sk.days[keys.shift()];
    return sk.days[date];
  }
  /* Compte une question dans les statistiques d'un parcours (jamais dans la fenêtre). */
  function countStat(stat, outcome, errors, manip) {
    stat.n++; if (outcome === 'F') stat.f++; else stat.h++;
    stat.e += errors;
    if (manip) stat.m = (stat.m || 0) + 1;      // questions où l'enfant a utilisé le matériel à manipuler (champ facultatif)
  }
  function countDay(sk, cat, outcome, errors, errType, date) {
    const d = dayEntry(sk, date);
    d[cat][outcome === 'F' ? 0 : 1]++; d[cat][2] += errors;
    if (errType) bump(d.x, `${cat}:${errKey(errType)}`);
  }
  function pushWindow(win, outcome) { win.push(outcome); while (win.length > WINDOW) win.shift(); }
  const windowPassed = (win) => win.length === WINDOW && cnt(win, 'F') >= THRESHOLD;
  function pushRec(rec, c) { rec.push(c); while (rec.length > WINDOW) rec.shift(); }

  /* Parcours principal : 'add', 'sub' ou 'prob' (compréhension).
   * o = { errors, err, recall, date }. Retourne { validated: {track, pos} | null, recall }. */
  function recordMain(sk, track, outcome, o) {
    const opt = o || {};
    if (!TRACKS.includes(track)) throw new Error('parcours inconnu : ' + track);
    if (outcome !== 'F' && outcome !== 'H') throw new Error('issue inconnue : ' + outcome);
    const date = opt.date || todayStr(), errors = Math.max(0, opt.errors | 0);
    const t = sk.tracks[track];
    const recall = !!opt.recall && t.pos > 0;
    const p = recall ? t.pos - 1 : t.pos;
    countStat(t.stat[p], outcome, errors, opt.manip);
    if (opt.err) bump(t.err, errKey(opt.err));
    countDay(sk, DAY_CAT[track], outcome, errors, opt.err, date);
    t.last = date;
    if (recall) return { validated: null, recall: true };
    pushWindow(t.win, outcome); pushRec(t.rec, outcome);
    let validated = null;
    if (windowPassed(t.win) && t.ok[t.pos] === 0) {
      validated = { track, pos: t.pos };
      t.ok[t.pos] = 1;
      const id = `${track}:${t.pos}`;
      if (!sk.rewards.includes(id)) sk.rewards.push(id);
      if (t.pos < t.ok.length - 1) { t.pos++; t.win = []; t.rec = []; }
    }
    return { validated, recall: false };
  }

  /* Calcul dans un problème (étape 6) : op = 'add' | 'sub'. o = { subtype: 'direct'|'complement', classIdx 0..2, errors, err, date }.
   * Les compléments (op 'add', subtype 'complement') alimentent leur propre compteur et n'entrent JAMAIS dans la fenêtre de validation. */
  function recordCalc(sk, op, outcome, o) {
    const opt = o || {};
    if (op !== 'add' && op !== 'sub') throw new Error('opération inconnue : ' + op);
    if (outcome !== 'F' && outcome !== 'H') throw new Error('issue inconnue : ' + outcome);
    const date = opt.date || todayStr(), errors = Math.max(0, opt.errors | 0);
    const c = sk.tracks.prob.calc[op];
    if (op === 'add' && opt.subtype === 'complement') {
      countStat(c.complement, outcome, errors);
      if (opt.err) bump(c.complement.err, errKey(opt.err));
      countDay(sk, 'cadd', outcome, errors, opt.err, date);
      c.last = date;
      return { validated: null, complement: true };
    }
    countStat(c.stat[c.pos], outcome, errors);
    if (opt.err) bump(c.err, errKey(opt.err));
    countDay(sk, DAY_CAT['calc' + op], outcome, errors, opt.err, date);
    c.last = date;
    const cls = Number.isInteger(opt.classIdx) ? opt.classIdx : 0;
    if (cls < c.pos) { c.low++; return { validated: null, eligible: false }; } // nombres trop petits pour ce palier
    pushWindow(c.win, outcome); pushRec(c.rec, outcome);
    let validated = null;
    if (windowPassed(c.win) && c.ok[c.pos] === 0) {
      validated = { calc: op, pos: c.pos };
      c.ok[c.pos] = 1;
      if (c.pos < c.ok.length - 1) { c.pos++; c.win = []; c.rec = []; }
    }
    return { validated, eligible: true };
  }

  /* Abandon : l'enfant quitte une question après au moins une interaction. Enregistré à part, jamais dans la fenêtre, sans effet de jeu.
   * what = 'add' | 'sub' | 'prob' | 'calcadd' | 'calcsub' | 'complement'. */
  function recordAbandon(sk, what, o) {
    const date = (o && o.date) || todayStr();
    let stat, rec = null;
    if (what === 'add' || what === 'sub' || what === 'prob') { const t = sk.tracks[what]; stat = t.stat[t.pos]; rec = t.rec; t.last = date; }
    else if (what === 'calcadd' || what === 'calcsub') { const c = sk.tracks.prob.calc[what === 'calcadd' ? 'add' : 'sub']; stat = c.stat[c.pos]; rec = c.rec; c.last = date; }
    else if (what === 'complement') stat = sk.tracks.prob.calc.add.complement;
    else throw new Error('abandon inconnu : ' + what);
    stat.ab++;
    if (rec) pushRec(rec, 'A');
    dayEntry(sk, date)[DAY_CAT[what]][3]++;
    return { abandons: stat.ab };
  }
  /* « Résolution complète maîtrisée » : compréhension 6C ET calcul additions 6C ET calcul soustractions 6C, tous gagnés (1), pas débloqués (2). */
  function isComplete(sk) {
    const p = sk.tracks.prob;
    return p.ok[5] === 1 && p.calc.add.ok[2] === 1 && p.calc.sub.ok[2] === 1;
  }
  /* Une position validée avec beaucoup d'abandons reste validée mais est signalée « à confirmer ». */
  function needsConfirm(sk, track, pos) {
    const t = sk.tracks[track];
    if (!t || t.ok[pos] !== 1) return false;
    const s = t.stat[pos];
    return s.ab >= 3 && s.ab / (s.n + s.ab) >= 0.25;
  }
  const successCount = (win) => cnt(win, 'F');

  /* ---------- Actions de l'adulte (Mentor) ---------- */
  function addLog(sk, entry) { sk.log.push(entry); while (sk.log.length > LOG_KEPT) sk.log.shift(); }
  function unlock(sk, track, pos, date) {
    const t = sk.tracks[track];
    if (!t || !Number.isInteger(pos) || pos < 0 || pos > 5) throw new Error('position invalide');
    const from = t.pos;
    for (let i = 0; i < pos; i++) if (t.ok[i] === 0) t.ok[i] = 2;
    t.pos = pos; t.win = []; t.rec = [];
    addLog(sk, { d: date || todayStr(), t: track, from, to: pos, by: 'mentor' });
  }
  function revert(sk, track, pos, date) {
    const t = sk.tracks[track];
    if (!t || !Number.isInteger(pos) || pos < 0 || pos >= t.pos) throw new Error('retour impossible vers ' + pos);
    const from = t.pos;
    t.pos = pos; t.win = []; t.rec = []; // les validations restent acquises
    addLog(sk, { d: date || todayStr(), t: track, from, to: pos, by: 'mentor' });
  }
  function unlockCalc(sk, op, pos, date) {
    const c = sk.tracks.prob.calc[op];
    if (!c || !Number.isInteger(pos) || pos < 0 || pos > 2) throw new Error('palier invalide');
    const from = c.pos;
    for (let i = 0; i < pos; i++) if (c.ok[i] === 0) c.ok[i] = 2;
    c.pos = pos; c.win = []; c.rec = [];
    addLog(sk, { d: date || todayStr(), t: 'calc' + op, from, to: pos, by: 'mentor' });
  }
  function revertCalc(sk, op, pos, date) {
    const c = sk.tracks.prob.calc[op];
    if (!c || !Number.isInteger(pos) || pos < 0 || pos >= c.pos) throw new Error('retour impossible vers ' + pos);
    const from = c.pos;
    c.pos = pos; c.win = []; c.rec = [];
    addLog(sk, { d: date || todayStr(), t: 'calc' + op, from, to: pos, by: 'mentor' });
  }
  /* Remise à zéro d'un parcours (les cartes bonus déjà gagnées restent acquises). */
  function resetTrack(sk, track, date) {
    if (!TRACKS.includes(track)) throw new Error('parcours inconnu');
    const from = sk.tracks[track].pos;
    sk.tracks[track] = newTrack();
    if (track === 'prob') sk.tracks.prob.calc = { add: newCalcOp(true), sub: newCalcOp(false) };
    addLog(sk, { d: date || todayStr(), t: track, from, to: 0, by: 'mentor' });
  }
  function setFocus(sk, focus) { sk.focus = TRACKS.includes(focus) ? focus : null; }
  function setDetente(sk, on) { sk.detente = !!on; }
  function setTables(sk, level) { sk.options.tables = [0, 1, 2].includes(level) ? level : 0; }

  /* ---------- Mélange des parcours ---------- */
  const clamp = (x, a, b) => Math.max(a, Math.min(b, x));
  /* Poids d'un parcours : lissage sur la taille RÉELLE de la fenêtre (une fenêtre vide vaut 0,5, jamais 0). */
  function weightOf(win, last, today) {
    const n = win.length, F = cnt(win, 'F');
    const taux = (F + 2) / (n + 4), manque = 1 - taux, couverture = (WINDOW - n) / WINDOW;
    const d = last ? daysBetween(last, today || todayStr()) : null;
    const anciennete = d === null ? 0 : clamp(d / 7, 0, 1);
    return 1 + 0.5 * manque + 0.5 * couverture + 0.5 * anciennete;
  }
  function weight(sk, source, today) {
    const t = sk.tracks[source];
    return weightOf(t.win, t.last, today);
  }
  /* Choix de l'opération d'un problème : même formule sur les fenêtres de calcul, plancher de 30 % par opération. */
  function pickProblemOp(sk, rng, today) {
    const r = rng || Math.random, c = sk.tracks.prob.calc;
    const wa = weightOf(c.add.win, c.add.last, today), ws = weightOf(c.sub.win, c.sub.last, today);
    const pAdd = clamp(wa / (wa + ws), 0.3, 0.7);
    return r() < pAdd ? 'add' : 'sub';
  }
  /* Probabilité de proposer une détente quand le mini-jeu en offre une : on vise 20 % des dernières questions (50 au plus).
   * Le « retard » (détentes attendues − détentes servies) devient la probabilité, plafonnée à 60 % pour éviter les séries. */
  function detenteProb(hist) {
    if (hist.length < 10) return 0.2;
    const d = cnt(hist.split(''), 'd');
    return clamp(0.2 * (hist.length + 1) - d, 0, 0.6);
  }
  function noteSource(sk, source) {
    sk.mix.hist += CODE[source] || '';
    if (sk.mix.hist.length > HIST_KEPT) sk.mix.hist = sk.mix.hist.slice(-HIST_KEPT);
    if (source === 'legacy') sk.legacy.n++;
  }
  /* Choisit la source de la prochaine question.
   * avail = { add, sub, prob, detente, legacy } : ce que le mini-jeu du trajet peut servir.
   * Priorité absolue au parcours imposé par le Mentor (focus) : aucune contrainte du mélange ne s'applique. Retourne null si rien n'est possible. */
  function pickSource(sk, avail, rng, today) {
    const r = rng || Math.random;
    const a = avail || {};
    if (sk.focus) return a[sk.focus] ? sk.focus : null;
    const hist = sk.mix.hist;
    const twice = hist.length >= 2 && hist[hist.length - 1] === hist[hist.length - 2] ? hist[hist.length - 1] : '';   // jamais 3 fois de suite la même source
    if (a.detente && sk.detente && twice !== 'd' && r() < detenteProb(hist)) return 'detente';
    let cand = TRACKS.filter((t) => a[t]);
    if (cand.length) {
      const last2 = hist.slice(-2);
      if (last2.length === 2 && last2[0] === last2[1]) {           // jamais 3 fois de suite la même source
        const rep = TRACKS.find((t) => CODE[t] === last2[0]);
        if (rep && cand.length > 1) cand = cand.filter((t) => t !== rep);
      }
      const recent = hist.split('').filter((c) => 'asp'.includes(c)).slice(-8);   // chaque source au moins une fois toutes les 8 questions
      if (recent.length >= 8) {
        const missing = cand.filter((t) => !recent.includes(CODE[t]));
        if (missing.length) return missing.sort((x, y) => weight(sk, y, today) - weight(sk, x, today))[0];
      }
      const ws = cand.map((t) => weight(sk, t, today)), total = ws.reduce((x, y) => x + y, 0);
      let x = r() * total;
      for (let i = 0; i < cand.length; i++) { x -= ws[i]; if (x <= 0) return cand[i]; }
      return cand[cand.length - 1];
    }
    if (a.legacy) return 'legacy';
    if (a.detente && sk.detente) return 'detente';
    return null;
  }
  /* Ce que chaque mini-jeu sert aujourd'hui. `adapted` : mini-jeux déjà adaptés aux parcours (phase 10). */
  function gameSources(adapted) {
    const ad = adapted || {};
    return {
      route: { add: true, sub: true, prob: true, detente: true },
      station: ad.station ? { add: true, sub: true } : { legacy: true },
      peage: ad.peage ? { add: true, sub: true, prob: true } : { legacy: true },
      parking: ad.parking ? { add: true, sub: true, prob: true, detente: true } : { legacy: true, detente: true }
    };
  }
  /* Choix du mini-jeu du trajet : poids 1 si le mini-jeu sert des questions de parcours, 0,25 sinon (temporaire, jusqu'à la phase 10).
   * Avec un focus, seuls les mini-jeux qui servent ce parcours sont possibles (repli : « route »). */
  function pickGame(sk, sources, rng) {
    const r = rng || Math.random;
    let ids = Object.keys(sources);
    if (sk.focus) {
      const ok = ids.filter((g) => sources[g][sk.focus]);
      return ok.length ? ok[Math.floor(r() * ok.length)] : (ids.includes('route') ? 'route' : ids[0]);
    }
    const ws = ids.map((g) => (TRACKS.some((t) => sources[g][t]) ? 1 : 0.25)), total = ws.reduce((x, y) => x + y, 0);
    let x = r() * total;
    for (let i = 0; i < ids.length; i++) { x -= ws[i]; if (x <= 0) return ids[i]; }
    return ids[ids.length - 1];
  }
  /* Une question de rappel (position précédente) sur huit pour un parcours : réglage de la fréquence à appliquer par l'appelant. */
  function shouldRecall(sk, track, counter) { return sk.tracks[track].pos > 0 && counter > 0 && counter % 8 === 0; }

  /* ---------- Suggestions pour l'adulte (jamais appliquées seules) ---------- */
  const ERR_LABEL = {
    h_concat: 'nombres écrits côte à côte', h_wrong_place: 'chiffre ajouté au mauvais rang', h_carry_forgot: 'retenue oubliée', h_carry_block: 'retenue écrite à part',
    h_off1: 'décalage de 1', h_op_inverse: 'opération inversée', h_swap_col: 'soustraction colonne par colonne', h_tens_not_reduced: 'dizaine non diminuée après échange',
    h_one_digit: 'un seul chiffre retiré', h_stop_at_ten: 'arrêt à la dizaine', h_op_wrong: 'mauvais choix d’opération', h_num_unused: 'nombre inutile utilisé',
    h_num_missing: 'nombre utile oublié', h_order_swapped: 'ordre des nombres inversé', h_keyword_trap: 'piège d’un mot-clé', ambigu: 'erreur ambiguë', other: 'autre erreur'
  };
  const TRACK_NAME = { add: 'additions', sub: 'soustractions', prob: 'problèmes' };
  const CAT_TRACK = { add: 'add', sub: 'sub', comp: 'prob', cadd: 'calcadd', csub: 'calcsub' };
  const CAT_NAME = { add: 'additions', sub: 'soustractions', comp: 'compréhension des problèmes', cadd: 'calcul des additions (problèmes)', csub: 'calcul des soustractions (problèmes)' };
  function suggestions(sk, today) {
    const now = today || todayStr(), out = [];
    const recentDays = (n) => Object.keys(sk.days).filter((d) => { const k = daysBetween(d, now); return k !== null && k >= 0 && k < n; });
    TRACKS.forEach((track) => {
      const t = sk.tracks[track], cat = DAY_CAT[track], lab = LABELS[track][t.pos];
      const active = recentDays(14).filter((d) => sk.days[d][cat][0] + sk.days[d][cat][1] > 0).length;
      if (t.win.length === WINDOW && successCount(t.win) < 5 && active >= 2) out.push({ id: `low:${track}`, track, text: `Revoir ${lab} ? Moins de 5 réussites seules sur 10, sur plusieurs jours.` });
      if (cnt(t.rec, 'A') >= 3) out.push({ id: `ab:${track}`, track, text: `Plusieurs questions abandonnées en ${lab} : difficulté possible.` });
      const idle = t.last ? daysBetween(t.last, now) : null;
      if (idle !== null && idle >= 7) out.push({ id: `stale:${track}`, track, text: `Parcours « ${TRACK_NAME[track]} » non pratiqué depuis ${idle} jours.` });
    });
    ['add', 'sub'].forEach((op) => {
      const c = sk.tracks.prob.calc[op];
      if (cnt(c.rec, 'A') >= 3) out.push({ id: `ab:calc${op}`, track: 'calc' + op, text: `Plusieurs calculs abandonnés (${op === 'add' ? 'additions' : 'soustractions'} en problème).` });
    });
    const total = {};
    recentDays(30).forEach((d) => Object.keys(sk.days[d].x).forEach((k) => { total[k] = (total[k] || 0) + sk.days[d].x[k]; }));
    Object.keys(total).filter((k) => total[k] >= 5).forEach((k) => {
      const [cat, type] = k.split(':');
      out.push({ id: `err:${k}`, track: CAT_TRACK[cat], text: `Possible difficulté (${CAT_NAME[cat]}) : ${ERR_LABEL[type] || type}, ${total[k]} fois en 30 jours.` });
    });
    if (sk.tracks.prob.ok[5] === 1 && !isComplete(sk)) out.push({ id: 'calc:lag', track: 'prob', text: 'Compréhension acquise : le calcul reste à consolider avant la résolution complète.' });
    return out;
  }

  /* Les 7 derniers jours (du plus ancien au plus récent) : par catégorie, réussites seules F, avec aide H, erreurs e, abandons ab. Lecture seule. */
  function weekSummary(sk, today) {
    const now = today || todayStr(), out = [];
    for (let i = 6; i >= 0; i--) {
      const d = addDays(now, -i), e = sk.days[d];
      const cats = {};
      ['add', 'sub', 'comp', 'cadd', 'csub'].forEach((c) => { const v = e ? e[c] : [0, 0, 0, 0]; cats[c] = { F: v[0], H: v[1], e: v[2], ab: v[3] }; });
      out.push({ date: d, cats, played: !!e && Object.keys(cats).some((c) => cats[c].F + cats[c].H + cats[c].ab > 0) });
    }
    return out;
  }
  /* Erreurs les plus fréquentes sur 30 jours (hypothèses, seuil bas 2 : plus sensible que les suggestions). */
  function topErrors(sk, today, max) {
    const now = today || todayStr(), total = {};
    Object.keys(sk.days).forEach((d) => { const k = daysBetween(d, now); if (k !== null && k >= 0 && k < 30) Object.keys(sk.days[d].x).forEach((x) => { total[x] = (total[x] || 0) + sk.days[d].x[x]; }); });
    return Object.keys(total).filter((k) => total[k] >= 2).sort((a, b) => total[b] - total[a]).slice(0, max || 3)
      .map((k) => { const [cat, type] = k.split(':'); return { cat, type, label: ERR_LABEL[type] || type, where: CAT_NAME[cat] || cat, n: total[k] }; });
  }

  /* ---------- Séance préparée par l'adulte (durée indicative, jamais de chronomètre pour l'enfant) ---------- */
  const PLAN_MINUTES = [10, 15, 20, 30];
  const PLAN_SKILLS = ['add', 'sub', 'prob', 'detente'];
  /* Choix facultatifs du Mentor (champs absents = aucune restriction, anciennes séances inchangées) :
   * types d'exercices, mini-jeux privilégiés, objectif pédagogique. */
  const PLAN_TYPES = ['calcul', 'trous', 'manquant', 'decomp', 'comparer', 'droite', 'voyage', 'probleme'];
  const TYPE_FORMAT = { trous: 'hole', manquant: 'missing', decomp: 'decomp', comparer: 'compare', droite: 'line', voyage: 'trip' };
  const PLAN_GAMES = ['route', 'station', 'peage', 'parking'];
  const PLAN_OBJ = ['decouvrir', 'consolider', 'revoir'];
  const planTarget = (minutes) => Math.round(minutes * 0.8);       // environ 1 min 15 par exercice : 8, 12, 16, 24
  /* Lecture sûre d'une séance enregistrée ; null si rien d'exploitable. */
  function cleanPlan(p) {
    if (!isObj(p) || !PLAN_MINUTES.includes(p.minutes)) return null;
    const skills = Array.isArray(p.skills) ? PLAN_SKILLS.filter((k) => p.skills.includes(k)) : [];
    if (!skills.length) return null;
    const out = { minutes: p.minutes, skills, target: planTarget(p.minutes), done: nat(p.done, 999), notified: !!p.notified, at: DATE_RE.test(p.at) ? p.at : '' };
    const types = Array.isArray(p.types) ? PLAN_TYPES.filter((k) => p.types.includes(k)) : [];
    const games = Array.isArray(p.games) ? PLAN_GAMES.filter((k) => p.games.includes(k)) : [];
    if (types.length) out.types = types;
    if (games.length && games.length < PLAN_GAMES.length) out.games = games;
    if (PLAN_OBJ.includes(p.obj) && p.obj !== 'consolider') out.obj = p.obj;
    if (p.disc === true) out.disc = true;
    return out;
  }
  /* Sources et formats d'une séance préparée : { mask, formats } ; formats = liste de formats autorisés (null = comportement habituel).
   * Les formats choisis par le Mentor sont servis sous la source « detente » (hors fenêtres de maîtrise). */
  function planSources(plan, avail) {
    const base = planMask(plan, avail), p = cleanPlan(plan);
    if (!p || !p.types) return { mask: base, formats: null };
    const formats = p.types.map((k) => TYPE_FORMAT[k]).filter(Boolean), has = (k) => p.types.includes(k);
    const mask = Object.assign({}, base);
    if ('add' in mask) mask.add = !!base.add && has('calcul');
    if ('sub' in mask) mask.sub = !!base.sub && has('calcul');
    if ('prob' in mask) mask.prob = !!base.prob && has('probleme');
    mask.detente = formats.length > 0;   // les formats variés se servent dans tous les mini-jeux (hors fenêtres de maîtrise)
    if (!Object.keys(mask).some((k) => mask[k] && k !== 'legacy')) return { mask: base, formats: null };
    return { mask, formats: formats.length ? formats : null };
  }
  /* Mini-jeux privilégiés : sous-ensemble des sources du jeu ; repli sur toutes si rien ne reste. */
  function planGames(plan, sources) {
    const p = cleanPlan(plan);
    if (!p || !p.games) return sources;
    const out = {};
    Object.keys(sources).filter((g) => p.games.includes(g)).forEach((g) => { out[g] = sources[g]; });
    return Object.keys(out).length ? out : sources;
  }
  /* Vue des progrès pour l'ENFANT : seulement les étapes gagnées (jamais de pourcentage ni de fenêtre) et la persévérance
   * (réussites après une aide). Aucune incidence sur les critères de maîtrise. */
  function childProgress(sk) {
    const names = { add: 'Additions', sub: 'Soustractions', prob: 'Problèmes' };
    const tracks = TRACKS.map((track) => {
      const t = sk.tracks[track], steps = LABELS[track].map((label, i) => ({ label, done: t.ok[i] > 0, current: i === t.pos && !(t.ok[i] > 0) }));
      return { track, name: names[track], steps, done: steps.filter((x) => x.done).length };
    });
    const persevered = TRACKS.reduce((n, track) => n + sk.tracks[track].stat.reduce((m, x) => m + (x.h || 0), 0), 0);
    return { tracks, persevered };
  }
  /* Sources autorisées pendant une séance préparée : l'adulte choisit parmi additions, soustractions, problèmes, détente. */
  function planMask(plan, avail) {
    const p = cleanPlan(plan);
    if (!p) return avail;
    const out = {};
    Object.keys(avail).forEach((k) => { out[k] = !!avail[k] && p.skills.includes(k); });
    return Object.keys(out).some((k) => out[k] && k !== 'legacy') ? out : avail;
  }
  /* Bilan lisible de la séance : { strong, weak } (compétences et formats). « Réussi » = au moins 3 faits et tout du premier coup sans matériel ;
   * « à retravailler » = au moins 3 faits et moins de la moitié réussis seuls. Lecture indicative, jamais un verdict. */
  const FMT_NAME = { hole: 'les calculs à trous', missing: 'le nombre manquant', decomp: 'la décomposition', compare: 'la comparaison', line: 'la droite numérique', trip: 'les problèmes du voyage' };
  function sessionReview(sk, summary) {
    const sm = summary || {}, strong = [], weak = [], worked = sm.worked || {};
    TRACKS.forEach((track) => {
      const w = worked[track]; if (!w || w.done < 3) return;
      const name = TRACK_NAME[track];
      if (w.first === w.done) strong.push(name); else if (w.first / w.done < 0.5) weak.push(name);
    });
    Object.keys(sm.fmts || {}).forEach((k) => {
      const f = sm.fmts[k]; if (!f || f.done < 3) return;
      if (f.first === f.done) strong.push(FMT_NAME[k] || k); else if (f.first / f.done < 0.5) weak.push(FMT_NAME[k] || k);
    });
    return { strong, weak };
  }
  /* Pistes pour la prochaine séance, d'après le bilan de la séance (summary) et la progression. Toujours des hypothèses, jamais appliquées seules.
   * summary = { ex, first, ab, errs: {type: n}, worked: {add|sub|prob: {done, first}}, validated: [texte] } */
  function sessionAdvice(sk, summary, today) {
    const sm = summary || {}, out = [], now = today || todayStr(), worked = sm.worked || {};
    if (!sm.ex) return ['Pas encore d’exercice dans cette séance : lancer une séance courte (10 minutes) pour commencer.'];
    TRACKS.forEach((track) => {
      const w = worked[track], lab = LABELS[track][sk.tracks[track].pos];
      if (w && w.done >= 3 && w.first / w.done < 0.5) out.push(`Reprendre ${TRACK_NAME[track]} (étape ${lab}) avec la planche à manipuler : moins de la moitié réussie seul.`);
      else if (w && w.done >= 3 && w.first === w.done) out.push(`${TRACK_NAME[track][0].toUpperCase() + TRACK_NAME[track].slice(1)} (étape ${lab}) : tout du premier coup, continuer ou passer à la suite.`);
    });
    Object.keys(sm.errs || {}).filter((k) => sm.errs[k] >= 2).sort((a, b) => sm.errs[b] - sm.errs[a]).slice(0, 2).forEach((k) => {
      out.push(`Difficulté possible (${ERR_LABEL[errKey(k)] || k}, ${sm.errs[k]} fois) : proposer des exercices sur ce point avec le matériel à manipuler.`);
    });
    TRACKS.forEach((track) => {
      if (worked[track]) return;
      const idle = sk.tracks[track].last ? daysBetween(sk.tracks[track].last, now) : null;
      if (idle === null || idle >= 3) out.push(`Pas travaillé aujourd’hui : ${TRACK_NAME[track]}${idle === null ? '' : ` (depuis ${idle} jours)`}. À remettre au programme.`);
    });
    Object.keys(sm.fmts || {}).forEach((k) => { const f = sm.fmts[k]; if (f && f.done >= 3 && f.first / f.done < 0.5) out.push(`Reprendre ${FMT_NAME[k] || k} : moins de la moitié réussie seul.`); });
    if (sm.ab >= 2) out.push('Plusieurs exercices laissés en route : prévoir une séance plus courte ou plus facile.');
    if (!out.length) out.push('Séance équilibrée : poursuivre avec le même programme.');
    return out;
  }

  /* ---------- Suivi dans le temps (V4.1, lecture seule : rien n'est écrit, aucun palier n'est modifié) ---------- */
  /* Familles d'erreurs : HYPOTHÈSES sur la nature de la difficulté (compréhension de la situation, technique de calcul, écriture des nombres). */
  const ERR_FAMILY = {
    h_op_inverse: 'comp', h_op_wrong: 'comp', h_keyword_trap: 'comp', h_num_unused: 'comp', h_num_missing: 'comp', h_order_swapped: 'comp',
    h_carry_forgot: 'calc', h_carry_block: 'calc', h_off1: 'calc', h_swap_col: 'calc', h_tens_not_reduced: 'calc', h_one_digit: 'calc', h_stop_at_ten: 'calc',
    h_concat: 'repr', h_wrong_place: 'repr'
  };
  const FAMILY_NAME = { comp: 'comprendre la situation', calc: 'technique de calcul', repr: 'écrire et placer les nombres' };
  /* Difficultés récurrentes sur 30 jours, groupées par famille ; tendance = 15 derniers jours comparés aux 15 précédents (indicative). */
  function errorFamilies(sk, today) {
    const now = today || todayStr(), fam = {};
    Object.keys(sk.days).forEach((d) => {
      const k = daysBetween(d, now); if (k === null || k < 0 || k >= 30) return;
      Object.keys(sk.days[d].x).forEach((x) => {
        const type = x.split(':')[1], f = ERR_FAMILY[type]; if (!f) return;
        const e = fam[f] || (fam[f] = { fam: f, name: FAMILY_NAME[f], n: 0, recent: 0, older: 0, types: {} });
        const n = sk.days[d].x[x];
        e.n += n; if (k < 15) e.recent += n; else e.older += n;
        e.types[type] = (e.types[type] || 0) + n;
      });
    });
    return Object.values(fam).filter((e) => e.n >= 2).sort((a, b) => b.n - a.n).map((e) => ({
      fam: e.fam, name: e.name, n: e.n, recent: e.recent, older: e.older,
      trend: e.older === 0 ? 'nouveau' : e.recent < e.older ? 'en baisse' : e.recent > e.older ? 'en hausse' : 'stable',
      top: Object.keys(e.types).sort((a, b) => e.types[b] - e.types[a]).slice(0, 2).map((t) => ERR_LABEL[t] || t)
    }));
  }
  /* Jours joués des 30 derniers jours (du plus ancien au plus récent) : réussites autonomes F, accompagnées H, abandons ab, toutes catégories. */
  function timeline(sk, today) {
    const now = today || todayStr(), out = [];
    Object.keys(sk.days).sort().forEach((d) => {
      const k = daysBetween(d, now); if (k === null || k < 0 || k >= 30) return;
      const e = sk.days[d], v = { date: d, F: 0, H: 0, ab: 0 };
      ['add', 'sub', 'comp', 'cadd', 'csub'].forEach((c) => { v.F += e[c][0]; v.H += e[c][1]; v.ab += e[c][3]; });
      if (v.F + v.H + v.ab > 0) out.push(v);
    });
    return out;
  }
  /* Réussite autonome / accompagnée par parcours, depuis le début (toutes positions) : n questions, f seul du premier coup, h après aide, m avec matériel. */
  function autonomy(sk) {
    const out = {};
    TRACKS.forEach((t) => {
      const v = { n: 0, f: 0, h: 0, m: 0, ab: 0 };
      sk.tracks[t].stat.forEach((s) => { v.n += s.n; v.f += s.f; v.h += s.h; v.m += s.m || 0; v.ab += s.ab; });
      out[t] = v;
    });
    return out;
  }
  /* Séance conseillée (jamais appliquée seule : l'adulte la lance d'un toucher). D'après les 14 derniers jours et les familles d'erreurs.
   * → { skills, obj, types, why[] } prêt pour cleanPlan (durée choisie à part). */
  const FAMILY_TYPES = { comp: ['probleme'], calc: ['calcul', 'droite'], repr: ['decomp', 'trous'] };
  function nextPlan(sk, today) {
    const now = today || todayStr(), why = [], weak = [], fresh = [];
    TRACKS.forEach((track) => {
      const cat = DAY_CAT[track]; let F = 0, H = 0;
      Object.keys(sk.days).forEach((d) => { const k = daysBetween(d, now); if (k !== null && k >= 0 && k < 14) { F += sk.days[d][cat][0]; H += sk.days[d][cat][1]; } });
      const lab = LABELS[track][sk.tracks[track].pos];
      if (F + H >= 5 && F / (F + H) < 0.6) { weak.push(track); why.push(`${TRACK_NAME[track][0].toUpperCase() + TRACK_NAME[track].slice(1)} (étape ${lab}) : ${F} réussites seules sur ${F + H} en 14 jours.`); }
      else if (F + H === 0) fresh.push(track);
    });
    const fams = errorFamilies(sk, now).filter((f) => f.recent >= 2);
    const types = [];
    fams.slice(0, 2).forEach((f) => { FAMILY_TYPES[f.fam].forEach((t) => { if (!types.includes(t)) types.push(t); }); why.push(`Piste possible (${f.name}) : ${f.top.join(', ')}.`); });
    let skills = weak.slice();
    fresh.forEach((t) => { if (skills.length < 2) { skills.push(t); why.push(`Pas pratiqué depuis 14 jours : ${TRACK_NAME[t]}.`); } });
    if (!skills.length) skills = TRACKS.slice();
    if (types.length) {                                  // les parcours choisis restent servis (sinon un type coché les masquerait)
      if ((skills.includes('add') || skills.includes('sub')) && !types.includes('calcul')) types.push('calcul');
      if (skills.includes('prob') && !types.includes('probleme')) types.push('probleme');
    }
    if (!why.length) why.push('Pas de difficulté marquée : séance habituelle sur les trois parcours.');
    return { skills, obj: weak.length ? 'revoir' : 'consolider', types, why };
  }

  /* ---------- Lecture sûre d'un bloc enregistré ---------- */
  const isObj = (x) => x !== null && typeof x === 'object' && !Array.isArray(x);
  const nat = (x, max) => (Number.isFinite(x) ? Math.max(0, Math.min(max, Math.floor(x))) : 0);
  function stable(x) {
    if (Array.isArray(x)) return '[' + x.map(stable).join(',') + ']';
    if (isObj(x)) return '{' + Object.keys(x).sort().map((k) => JSON.stringify(k) + ':' + stable(x[k])).join(',') + '}';
    return JSON.stringify(x);
  }
  function cleanStat(s) { const o = isObj(s) ? s : {}; const r = { n: nat(o.n, 1e6), f: nat(o.f, 1e6), h: nat(o.h, 1e6), e: nat(o.e, 1e6), ab: nat(o.ab, 1e6) }; if (nat(o.m, 1e6) > 0) r.m = nat(o.m, 1e6); return r; }
  function cleanErr(e) {
    const out = {};
    if (isObj(e)) Object.keys(e).slice(0, 40).forEach((k) => { if (/^[a-z_:0-9]{1,40}$/.test(k) && Number.isFinite(e[k])) out[k] = nat(e[k], 1e6); });
    return out;
  }
  const cleanList = (a, allowed) => (Array.isArray(a) ? a.filter((x) => allowed.includes(x)).slice(-WINDOW) : []);
  const cleanDate = (s) => (typeof s === 'string' && DATE_RE.test(s) ? s : '');
  function cleanTrack(raw, k, extra) {
    const o = isObj(raw) ? raw : {};
    const t = { pos: Math.min(k - 1, nat(o.pos, k - 1)), win: cleanList(o.win, ['F', 'H']), rec: cleanList(o.rec, ['F', 'H', 'A']), ok: [], stat: [], err: cleanErr(o.err), last: cleanDate(o.last) };
    for (let i = 0; i < k; i++) {
      t.ok.push([0, 1, 2].includes(Array.isArray(o.ok) ? o.ok[i] : 0) ? (Array.isArray(o.ok) ? o.ok[i] : 0) : 0);
      t.stat.push(cleanStat(Array.isArray(o.stat) ? o.stat[i] : null));
    }
    if (extra) Object.assign(t, extra(o));
    return t;
  }
  function cleanCalcOp(raw, withComplement) {
    return cleanTrack(raw, 3, (o) => {
      const extra = { low: nat(o.low, 1e6) };
      if (withComplement) { const c = cleanStat(o.complement); c.err = cleanErr(isObj(o.complement) ? o.complement.err : null); extra.complement = c; }
      return extra;
    });
  }
  /* Assainit un bloc de la version supportée. Retourne { skills, changed } ; `changed` = une réparation a eu lieu. */
  function sanitize(raw) {
    const o = isObj(raw) ? raw : {};
    const tr = isObj(o.tracks) ? o.tracks : {};
    const prob = cleanTrack(tr.prob, 6);
    const rc = isObj(tr.prob) && isObj(tr.prob.calc) ? tr.prob.calc : {};
    prob.calc = { add: cleanCalcOp(rc.add, true), sub: cleanCalcOp(rc.sub, false) };
    const sk = {
      v: SUPPORTED_V,
      focus: TRACKS.includes(o.focus) ? o.focus : null,
      detente: o.detente !== false,
      options: { tables: isObj(o.options) && [0, 1, 2].includes(o.options.tables) ? o.options.tables : 0 },
      tracks: { add: cleanTrack(tr.add, 6), sub: cleanTrack(tr.sub, 6), prob },
      days: {}, mix: { hist: '' }, legacy: { n: 0, by: {} }, rewards: [], log: []
    };
    if (isObj(o.days)) {
      Object.keys(o.days).filter((d) => DATE_RE.test(d)).sort().slice(-DAYS_KEPT).forEach((d) => {
        const e = isObj(o.days[d]) ? o.days[d] : {}, out = { x: cleanErr(e.x) };
        ['add', 'sub', 'comp', 'cadd', 'csub'].forEach((c) => { out[c] = Array.from({ length: 4 }, (_, i) => nat(Array.isArray(e[c]) ? e[c][i] : 0, 1e6)); });
        sk.days[d] = out;
      });
    }
    if (isObj(o.mix) && typeof o.mix.hist === 'string') sk.mix.hist = o.mix.hist.replace(/[^aspdl]/g, '').slice(-HIST_KEPT);
    if (isObj(o.legacy)) { sk.legacy.n = nat(o.legacy.n, 1e9); sk.legacy.by = cleanErr(o.legacy.by); }
    if (Array.isArray(o.rewards)) sk.rewards = Array.from(new Set(o.rewards.filter((x) => typeof x === 'string' && /^(add|sub|prob):[0-5]$/.test(x))));
    if (Array.isArray(o.log)) {
      sk.log = o.log.filter(isObj).slice(-LOG_KEPT).map((e) => ({ d: cleanDate(e.d), t: typeof e.t === 'string' && /^[a-z]{3,8}$/.test(e.t) ? e.t : 'add', from: nat(e.from, 5), to: nat(e.to, 5), by: 'mentor' }));
    }
    return { skills: sk, changed: stable(sk) !== stable(raw) };
  }
  /* Examine un bloc enregistré : { status: 'absent' | 'ok' | 'repaired' | 'future' | 'damaged', skills }.
   * 'future' : version plus récente que celle supportée — le bloc n'est ni lu ni modifié (skills = null). */
  function inspect(raw) {
    if (raw === undefined || raw === null) return { status: 'absent', skills: defaultSkills() };
    if (!isObj(raw) || typeof raw.v !== 'number' || !Number.isFinite(raw.v) || raw.v < 1) return { status: 'damaged', skills: sanitize(null).skills };
    if (raw.v > SUPPORTED_V) return { status: 'future', skills: null };
    const r = sanitize(raw);
    return { status: r.changed ? 'repaired' : 'ok', skills: r.skills };
  }


  /* ---------- Séance de découverte (facultative, 15 à 20 minutes) ----------
   * Le jeu parcourt un petit scénario de 16 exercices, du plus accessible au plus exigeant, SANS rien écrire dans les compétences : aucune fenêtre, aucune étape
   * n'est touchée. Les réponses sont gardées à part (`S.disc`, hors bloc `skills` et hors code de transfert) ; à la fin, le Mentor lit un bilan et décide seul. */
  const DISC_SCRIPT = [
    ['add', 0], ['add', 0], ['sub', 0], ['sub', 0], ['prob', 0], ['add', 1], ['sub', 1], ['prob', 0],
    ['add', 1], ['sub', 1], ['add', 2], ['prob', 1], ['sub', 2], ['add', 2], ['prob', 1], ['sub', 2]
  ];
  const DISC_KEPT = 40;
  function cleanDisc(d) {
    if (!isObj(d)) return null;
    const log = (Array.isArray(d.log) ? d.log : []).filter(isObj).slice(0, DISC_KEPT)
      .filter((e) => TRACKS.includes(e.k) && Number.isInteger(e.pos) && e.pos >= 0 && e.pos <= 5)
      .map((e) => ({ k: e.k, pos: e.pos, ok: e.ok ? 1 : 0, m: e.m ? 1 : 0, e: nat(e.e, 99) }));
    return { log, at: cleanDate(d.at), done: log.length >= DISC_SCRIPT.length };
  }
  const newDisc = (date) => ({ log: [], at: date || todayStr(), done: false });
  /* Étape à servir : { k, pos } ou null quand le scénario est terminé. */
  function discStep(disc) { const d = cleanDisc(disc); return d && d.log.length < DISC_SCRIPT.length ? { k: DISC_SCRIPT[d.log.length][0], pos: DISC_SCRIPT[d.log.length][1], i: d.log.length } : null; }
  function discNote(disc, entry) {
    if (!isObj(disc) || !Array.isArray(disc.log) || disc.log.length >= DISC_SCRIPT.length) return false;
    const e = cleanDisc({ log: [entry] }).log[0];
    if (!e) return false;
    disc.log.push(e); disc.done = disc.log.length >= DISC_SCRIPT.length;
    return true;
  }
  /* Lecture du scénario : par parcours et par étape testée, nombre d'exercices et de réussites seules ; départ SUGGÉRÉ (jamais appliqué seul) =
   * dernière étape testée dont toutes les précédentes (et elle) ont été réussies seules, sans dépasser la plus haute étape testée. Indicatif : très peu de réponses. */
  function discSummary(disc) {
    const d = cleanDisc(disc) || { log: [], done: false }, rows = {}, start = {};
    TRACKS.forEach((k) => {
      const by = {};
      d.log.filter((e) => e.k === k).forEach((e) => { const r = (by[e.pos] = by[e.pos] || { pos: e.pos, n: 0, f: 0, m: 0 }); r.n++; if (e.ok) r.f++; if (e.m) r.m++; });
      rows[k] = Object.keys(by).map(Number).sort((a, b) => a - b).map((p) => by[p]);
      let lead = 0; while (rows[k].some((r) => r.pos === lead) && rows[k].find((r) => r.pos === lead).f === rows[k].find((r) => r.pos === lead).n) lead++;
      start[k] = rows[k].length ? Math.min(lead, rows[k][rows[k].length - 1].pos) : 0;
    });
    return { done: d.done, count: d.log.length, total: DISC_SCRIPT.length, rows, start };
  }

  /* ---------- Observations du Mentor (sur l'appareil seulement : jamais dans le code de transfert ni dans `skills`) ---------- */
  const NOTES_KEPT = 30, NOTE_MAX = 500;
  function cleanNotes(a) {
    return (Array.isArray(a) ? a : []).filter((n) => isObj(n) && typeof n.t === 'string' && n.t.trim()).slice(-NOTES_KEPT)
      .map((n) => ({ d: cleanDate(n.d), t: n.t.trim().replace(/\s+/g, ' ').slice(0, NOTE_MAX) }));
  }
  function addNote(notes, text, date) {
    const t = String(text || '').trim().replace(/\s+/g, ' ').slice(0, NOTE_MAX);
    if (!t) return false;
    notes.push({ d: date || todayStr(), t }); while (notes.length > NOTES_KEPT) notes.shift();
    return true;
  }

  /* ---------- Activités à faire ensemble, hors du jeu (sans écran) ---------- */
  const OFF_TRACK = {
    add: ['Avec 10 jetons, fais deux tas et dis combien on en a en tout.', 'Compte de 10 en 10 avec des pièces de 10 centimes, puis ajoute 1, 2, 3 pièces.', 'Jeu du « complément à 10 » : cache des jetons dans ta main, trouve combien il en manque.', 'Additionne deux nombres à un chiffre avec les doigts, puis avec une bande de 20 cases.', 'Place des nombres sur une bande de 100 : « 37 + 20, où arrive-t-on ? »', 'Pose 34 + 28 avec des barres de 10 et des cubes, puis échange 10 cubes contre une barre.'],
    sub: ['Pose 8 jetons, retires-en 3 et dis combien il en reste.', 'Sur une bande de 20 cases, recule d’un pas à la fois : « 12 − 4 ».', 'Jeu du marchand : « J’ai 10 euros, j’en dépense 3. Combien me reste-t-il ? »', 'Trouve la différence entre deux piles de cartes en les alignant une à une.', 'Soustrais 20, 30 puis 5 sur une bande de 100 cases.', 'Pose 52 − 17 avec des barres et des cubes : on casse une barre pour avoir 10 cubes.'],
    prob: ['Invente une petite histoire avec des jouets : « j’en ai 3, on m’en donne 2 ».', 'Raconte une histoire de voyage avec deux nombres, puis dis ce qu’on cherche.', 'Joue la scène avec des objets : le sac, les billets, les voitures.', 'Lis un énoncé à voix haute et souligne ce qu’on cherche, avant de calculer.', 'Invente un problème avec une information inutile et barre-la.', 'Écris un problème à partir d’un calcul donné, puis échange-le avec un autre joueur.']
  };
  const OFF_ERR = {
    h_carry_forgot: 'Retenue : fais l’addition avec des barres et des cubes ; quand il y a 10 cubes, on les échange contre une barre.',
    h_carry_block: 'Retenue : écris la dizaine gagnée au-dessus de la colonne des dizaines, puis ajoute-la.',
    h_swap_col: 'Soustraction : fais-la avec de vrais objets ; on ne peut pas enlever 7 à 3 sans casser une barre de 10.',
    h_tens_not_reduced: 'Soustraction avec échange : après avoir cassé une barre, barre le chiffre des dizaines et écris-le diminué de 1.',
    h_op_inverse: 'Choisir + ou − : joue l’histoire avec des jouets ; si on en ajoute, il y en a plus, sinon il y en a moins.',
    h_op_wrong: 'Choisir le calcul : demande « est-ce que j’en ai plus ou moins à la fin ? »',
    h_keyword_trap: 'Mots qui trompent (« en tout », « reste ») : redis l’histoire avec tes mots avant de calculer.',
    h_num_unused: 'Nombre inutile : surligne les nombres, puis barre celui qui ne sert pas à répondre.',
    h_off1: 'Presque juste : recompte sur la bande numérique, un pas à la fois, en touchant chaque case.'
  };
  /* Au plus 4 pistes : une par parcours travaillé à l'étape actuelle (celles qui posent le plus de difficulté d'abord), puis les erreurs récurrentes. */
  function offlineActivities(sk, summary, today) {
    const sm = summary || {}, out = [], worked = sm.worked || {};
    const order = TRACKS.slice().sort((a, b) => { const r = (k) => (worked[k] && worked[k].done ? worked[k].first / worked[k].done : 0.75); return r(a) - r(b); });
    order.slice(0, 2).forEach((k) => out.push(`${TRACK_NAME[k][0].toUpperCase() + TRACK_NAME[k].slice(1)} (étape ${LABELS[k][sk.tracks[k].pos]}) : ${OFF_TRACK[k][sk.tracks[k].pos]}`));
    const keys = Object.keys(sm.errs || {}).filter((k) => sm.errs[k] >= 2).map(errKey).concat(topErrors(sk, today, 2).map((x) => errKey(x.type)));
    Array.from(new Set(keys)).filter((k) => OFF_ERR[k]).slice(0, 2).forEach((k) => out.push(OFF_ERR[k]));
    return out.slice(0, 4);
  }

  ERM.Progress = {
    errLabel: (k) => ERR_LABEL[errKey(k)] || k,
    weekSummary, topErrors, errorFamilies, timeline, autonomy, nextPlan, ERR_FAMILY, PLAN_MINUTES, PLAN_SKILLS, PLAN_TYPES, PLAN_GAMES, PLAN_OBJ, TYPE_FORMAT, planTarget, cleanPlan, planMask, planSources, planGames, childProgress, sessionAdvice, sessionReview,
    DISC_SCRIPT, cleanDisc, newDisc, discStep, discNote, discSummary, cleanNotes, addNote, offlineActivities,
    WINDOW, THRESHOLD, SUPPORTED_V, TRACKS, LABELS,
    todayStr, daysBetween, defaultSkills, sanitize, inspect,
    recordMain, recordCalc, recordAbandon, isComplete, needsConfirm,
    unlock, revert, unlockCalc, revertCalc, resetTrack, setFocus, setDetente, setTables,
    weight, weightOf, pickProblemOp, detenteProb, pickSource, pickGame, gameSources, noteSource, shouldRecall, suggestions
  };
})();
