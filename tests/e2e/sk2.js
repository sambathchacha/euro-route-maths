/* Phase 6 : mélange automatique des parcours, détente, exercices hérités, multiplications désactivées par défaut (même pour une ancienne sauvegarde). */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };

/* Joue n questions sans les résoudre ; retourne, pour chacune, le mini-jeu, la source et si c'est une multiplication. */
const RUN = `(n, forceGame) => {
  const S = ERM.App.state(), leg0 = JSON.parse(JSON.stringify(S.leg || ERM.App.world().leg));
  const out = [];
  for (let i = 0; i < n; i++) {
    const game = forceGame || ERM.App.chooseGame();
    S.fuel = 100; // Tirages indépendants, sans simuler 600 voyages.
    ERM.App.world().leg = { from: leg0.from, to: leg0.to, game, q: 0 };
    ERM.App.startLeg();
    const c = ERM.App.current();
    out.push({ game, kind: c.kind || null, track: c.track || null, source: c.source || (c.kind ? 'track' : 'legacy'), notion: c.notion, mode: c.mode || null, mul: c.notion === 'tables' || c.mode === 'tables', hist: ERM.App.skills().mix.hist.slice(-1) });
  }
  return out;
}`;
async function fresh(b, preload) {
  const ctx = await b.newContext({ viewport: { width: 768, height: 1024 } });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.errs = [];
  p.on('pageerror', (e) => p.errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && p.errs.push(m.text()));
  if (preload) await p.addInitScript((d) => { if (!localStorage.getItem('euroRouteMaths.v1')) localStorage.setItem('euroRouteMaths.v1', d); }, preload);
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]');
  await p.click('.city-btn[data-city="strasbourg"]', { force: true });
  await p.click('.dest-btn >> nth=0', { force: true });
  await p.waitForSelector('#leg-map');
  return p;
}
(async () => {
  const b = await chromium.launch();
  // 1. Ancienne sauvegarde v3 (avec des statistiques de tables) : multiplications désactivées
  const old = JSON.stringify({ version: 3, mode: 'free', freeMap: 'europe', stars: 30, trips: 4, stats: { tables: { ok: 40, ko: 3 } }, mentorNotion: null });
  let p = await fresh(b, old);
  ok(await p.evaluate(() => ERM.App.skills().options.tables) === 0, 'ancienne sauvegarde : tables = 0');
  let r = await p.evaluate(`(${RUN})(600)`);
  ok(r.every((q) => !q.mul), 'aucune multiplication en 600 questions (tables = 0) : ' + r.filter((q) => q.mul).length);
  const games = {}; r.forEach((q) => { games[q.game] = (games[q.game] || 0) + 1; });
  ok(['route', 'station', 'peage', 'parking'].every((g) => games[g] > 90), 'les quatre mini-jeux servent des parcours (poids égaux) ' + JSON.stringify(games));
  ok(r.filter((q) => q.game === 'parking' && !q.kind).every((q) => q.mode === 'reperage'), 'parking : repérage seulement (détente)');
  ok(r.filter((q) => q.game === 'route').every((q) => q.kind === 'arith' || q.kind === 'problem' || ['doubles', 'compare', 'heure'].includes(q.notion)), 'route : parcours ou vraie détente, jamais d’exercice hérité');
  ok(r.filter((q) => q.game === 'station' || q.game === 'peage').every((q) => q.kind), 'station et péage : questions de parcours uniquement');
  const part = r.filter((q) => q.kind).length / r.length;
  ok(part > 0.72, 'parcours ≈ 80 % des questions : ' + part.toFixed(2));
  // 2. Répartition sur la route seule : détente ≈ 20 %, additions et soustractions les deux présentes, pas 3 fois de suite la même source
  r = await p.evaluate(`(${RUN})(500, 'route')`);
  const det = r.filter((q) => q.source === 'detente').length / r.length;
  ok(det > 0.12 && det < 0.28, 'détente ≈ 20 % : ' + det.toFixed(2));
  const nAdd = r.filter((q) => q.track === 'add').length, nSub = r.filter((q) => q.track === 'sub').length;
  const nProb = r.filter((q) => q.track === 'prob').length;
  ok(nAdd > 90 && nSub > 90 && nProb > 90, `additions ${nAdd}, soustractions ${nSub}, problèmes ${nProb}`);
  const seq = r.map((q) => q.hist).join('');
  ok(!/(a{3}|s{3}|p{3}|d{3})/.test(seq), 'jamais trois fois la même source de suite');
  ok(nProb < 0.45 * r.length, 'les problèmes ne dominent pas : ' + (nProb / r.length).toFixed(2));
  // 3. Option « tables » activée depuis le Mentor : des multiplications apparaissent (détente), niveau 1 = ×2 et ×5 facteurs ≤ 5
  await p.evaluate(() => { ERM.App.skills().options.tables = 1; });
  r = await p.evaluate(`(${RUN})(600)`);
  ok(r.some((q) => q.mul), 'tables = 1 : des multiplications apparaissent');
  ok(r.filter((q) => q.mul).every((q) => q.source === 'detente' || q.source === 'legacy'), 'multiplications comptées comme détente ou héritées, jamais comme parcours');
  const lv1 = await p.evaluate(() => { ERM.App.skills().options.tables = 1; let bad = 0; for (let i = 0; i < 300; i++) { ERM.App.startLeg(); const c = ERM.App.current(); if (c.notion === 'tables' && c.game !== 'parking') { const m = /^(\d+) × (\d+)/.exec(c.prompt || ''); if (m && (![2, 5].includes(Number(m[2])) || Number(m[1]) > 5)) bad++; } } return bad; });
  ok(lv1 === 0, 'tables = 1 : ×2 et ×5, facteurs ≤ 5');
  // 4. Le focus du Mentor est prioritaire
  await p.evaluate(() => { const sk = ERM.App.skills(); sk.options.tables = 0; sk.focus = 'sub'; });
  r = await p.evaluate(`(${RUN})(120)`);
  ok(r.every((q) => q.track === 'sub'), 'focus soustractions : seulement des soustractions, dans tous les mini-jeux');
  await p.evaluate(() => { ERM.App.skills().focus = null; });
  // 5. Notion choisie par l'adulte : comportement d'origine, bloc futur : exercices d'origine
  await p.evaluate(() => { ERM.App.state().mentorNotion = 'compare'; });
  r = await p.evaluate(`(${RUN})(60, 'route')`);
  ok(r.every((q) => q.notion === 'compare'), 'notion du Mentor respectée');
  ok(p.errs.length === 0, 'aucune erreur JS ' + p.errs.slice(0, 2));
  await p.context().close();
  p = await fresh(b, JSON.stringify({ version: 4, stars: 9, mentorNotion: null, skills: { v: 99, x: 1 } }));
  ok(await p.evaluate(() => ERM.App.skills()) === null, 'bloc futur : progression désactivée');
  r = await p.evaluate(`(${RUN.replace('ERM.App.skills().mix.hist.slice(-1)', "''")})(40)`);
  ok(r.every((q) => !q.kind), 'bloc futur : exercices d’origine uniquement');
  console.log('FAILS', fails); await b.close(); process.exit(fails ? 1 : 0);
})();
