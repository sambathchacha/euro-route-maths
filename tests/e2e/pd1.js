/* Accompagnement pédagogique : « Que cherche-t-on ? », exemple plus simple, fiabilité du « premier coup », séance de découverte,
 * observations du Mentor (locales), activités hors du jeu. */
const { INDEX_URL, typeAnswer } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const cur = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.current())));
const sk = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.skills())));
async function pick(p, values) { const used = {}; for (const v of values) { const k = used[v] || 0; used[v] = k + 1; await p.locator(`.num-chip[data-v="${v}"]`).nth(k).click(); } }
const newLeg = (p, game) => p.evaluate((g) => { ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg ? W.leg.from : 'strasbourg', to: W.leg ? W.leg.to : 'metz', game: g || 'route', q: 0 }; ERM.App.startLeg(); return ERM.App.current(); }, game);
async function solve(p, c) {
  if (c.kind === 'problem') {
    await pick(p, c.main === '+' ? [c.a, c.b] : [c.a, c.b]); await p.click(`.op-btn[data-sig="${c.main}"]`); await p.click('.problem-go');
    if (c.pos >= 3) { await p.waitForSelector('.keypad'); for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok'); }
  } else await typeAnswer(p, c, false);
  await p.waitForSelector('#feedback.ok', { timeout: 5000 });
}
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text()) && errs.push(m.text()));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.atlas-go'); await p.waitForSelector('#leg-map');

  // ---- 1. « Que cherche-t-on ? », exemple plus simple (étape 5A) ----
  let c;
  for (let i = 0; i < 40; i++) {
    await p.evaluate(() => { const s = ERM.App.skills(); s.focus = 'prob'; s.tracks.prob.pos = 0; s.tracks.prob.win = []; s.tracks.prob.rec = []; });
    c = await newLeg(p, 'route'); if (c.kind === 'problem' && c.main === '−') break;
  }
  ok(c.kind === 'problem' && !!c.look, 'problème avec « look » : ' + c.look);
  ok(await p.isVisible('.look-btn'), 'bouton « Que cherche-t-on ? » visible');
  const lh = await p.evaluate(() => document.querySelector('.look-btn').getBoundingClientRect().height); ok(lh >= 55.5, 'bouton ≥ 56 px');
  await p.click('.look-btn');
  ok((await p.textContent('#hint .look-a')) === c.look && await p.isVisible('.problem-line.ask'), 'la question est mise en valeur et la recherche expliquée');
  ok(await p.evaluate(() => /listen-btn/.test(document.querySelector('#hint').innerHTML) || !ERM.Sound.canSpeak()), 'lecture audio de l’aide');
  await p.click('.look-btn'); ok(!(await p.isVisible('#hint .look-a')), 'l’aide se referme');
  // 3 erreurs (mauvais signe) → exemple plus simple proposé
  for (let e = 0; e < 3; e++) { await p.click('.op-btn[data-sig="+"]'); await pick(p, [c.a, c.b]); await p.click('.problem-go'); await p.waitForTimeout(600); await p.click('#play .ctrl:text-is("Effacer")'); }
  ok(await p.isVisible('.easier-btn'), 'exemple plus simple proposé à la 3ᵉ erreur');
  ok(await p.isVisible('.problem-line.ask'), 'question mise en valeur après l’erreur');
  const st0 = await p.evaluate(() => ERM.App.state().stars);
  await p.click('.easier-btn');
  const ex = await p.evaluate(() => { const t = [...document.querySelectorAll('.easier .hint-text')].map((x) => x.textContent).join(' '), n = (t.match(/\d+/g) || []).map(Number), op = ERM.App.current().op; return { n, t, ans: op === 'add' ? n[0] + n[1] : n[0] - n[1], max: Math.max(...n) }; });
  ok(ex.n.length === 2 && ex.max <= 10, 'exemple avec de petits nombres : ' + ex.t);
  const inp = p.locator('.easier-in'); await inp.fill(String((ex.ans + 1) % 10)); await p.waitForTimeout(200);
  ok(!(await p.isVisible('.easier-back')) && /Pas tout à fait/.test(await p.textContent('.easier-msg')), 'mauvaise réponse à l’exemple : encouragement, pas de sanction');
  await inp.fill(String(ex.ans)); await p.waitForSelector('.easier-back', { state: 'visible' });
  ok(/Bravo/.test(await p.textContent('.easier-msg')), 'exemple réussi : félicitation');
  await p.click('.easier-back'); ok(!(await p.isVisible('#hint .easier')), 'retour à l’exercice initial');
  ok((await cur(p)).templateId === c.templateId && (await cur(p)).answer === c.answer, 'l’exercice initial est inchangé');
  ok(st0 === await p.evaluate(() => ERM.App.state().stars), 'aucune étoile perdue');
  await p.click('#play .ctrl:text-is("Effacer")'); await pick(p, [c.a, c.b]); await p.click(`.op-btn[data-sig="${c.main}"]`); await p.click('.problem-go'); await p.waitForSelector('#feedback.ok');
  let s = await sk(p);
  ok(s.tracks.prob.stat[0].n === 1 && s.tracks.prob.stat[0].h === 1 && s.tracks.prob.stat[0].f === 0, 'réussite avec aide comptée comme telle (H), jamais comme autonome');

  // ---- 2. Fiabilité : une erreur de compréhension n'est pas « du premier coup » (étape 6A) ----
  await p.evaluate(() => ERM.App.session && 0);
  for (let i = 0; i < 40; i++) {
    await p.evaluate(() => { const s = ERM.App.skills(); s.focus = 'prob'; s.tracks.prob.pos = 3; s.tracks.prob.win = []; s.tracks.prob.rec = []; });
    c = await newLeg(p, 'route'); if (c.kind === 'problem' && c.situation === 'reunir' && c.variant === 'plain') break;
  }
  const before = await p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.session())));
  await pick(p, [c.a, c.b]); await p.click('.op-btn[data-sig="−"]'); await p.click('.problem-go'); await p.waitForTimeout(600);   // erreur de compréhension
  await p.click('#play .ctrl:text-is("Effacer")'); await solve(p, c);
  const after = await p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.session())));
  ok(after.ex === before.ex + 1 && after.first === before.first, 'bilan : exercice terminé mais pas compté « du premier coup »');
  ok(!/Du premier coup/.test(await p.textContent('#feedback')), 'pas de félicitation « du premier coup » trompeuse');

  // ---- 3. Séance de découverte ----
  const openMentor = async () => { await p.click('#btn-mentor'); const t = await p.textContent('#mentor-body'); const m = t.match(/(\d) × (\d)/); if (m) { await p.fill('#mentor-gate', String(m[1] * m[2])); await p.keyboard.press('Enter'); } await p.waitForSelector('#disc-box'); };
  await p.evaluate(() => { const s = ERM.App.skills(); s.focus = null; s.tracks.prob.pos = 0; s.tracks.prob.win = []; });
  await openMentor();
  ok(await p.isVisible('#disc-go'), 'bouton « Lancer la découverte » (facultatif) présent');
  await p.click('#disc-go'); ok(/0 exercice sur 16/.test(await p.textContent('#disc-state')), 'découverte lancée : 0 sur 16');
  await p.click('#mentor-close');
  const snap = async () => p.evaluate(() => JSON.stringify(ERM.App.skills(), (k, v) => (k === 'days' || k === 'log' ? undefined : v)));
  const base = await snap(); const kinds = [];
  for (let i = 0; i < 16; i++) {
    c = await newLeg(p, ['route', 'station', 'peage', 'parking'][i % 4]);
    kinds.push(`${c.disc && c.disc.k}${c.disc && c.disc.pos}`);
    if (i === 3) { await p.evaluate(() => 0); if (c.kind === 'arith') { await typeAnswer(p, c, true); await p.waitForSelector('#feedback.ko'); await p.waitForTimeout(600); } }
    if (c.kind === 'arith' && i === 3) { await typeAnswer(p, c, false); await p.waitForSelector('#feedback.ok', { timeout: 5000 }); } else await solve(p, c);
    if (i === 7) ok(await snap() === base, 'à mi-parcours : aucune étape, fenêtre ni statistique de maîtrise modifiée');
    await p.waitForTimeout(100);
  }
  ok(kinds.slice(0, 4).join() === 'add0,add0,sub0,sub0', 'on commence par des exercices accessibles : ' + kinds.join(' '));
  ok(await snap() === base, 'après 16 exercices : niveaux et statistiques de maîtrise inchangés');
  const d = await p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.state().disc)));
  ok(d && d.done && d.log.length === 16 && d.log[3].ok === 0 && d.log[0].ok === 1, 'réponses gardées à part (le 4ᵉ exercice a eu une erreur)');
  ok(!JSON.stringify(await p.evaluate(() => ERM.App.skills())).includes('"disc"'), 'rien de la découverte dans le bloc skills');
  await openMentor();
  ok(await p.locator('#disc-rows li').count() === 3, 'résultats par parcours');
  const rowsText = await p.textContent('#disc-rows');
  ok(/Départ suggéré/.test(rowsText) && /1A/.test(rowsText), 'départ suggéré indicatif : ' + rowsText.slice(0, 120));
  const btn = p.locator('#disc-rows button[data-track]').first();
  if (await btn.count()) {
    const tr = await btn.getAttribute('data-track'), pos0 = (await sk(p)).tracks[tr].pos;
    await btn.click(); ok((await sk(p)).tracks[tr].pos === pos0, 'un seul toucher n’applique rien');
    await p.locator(`#disc-rows button[data-track="${tr}"]`).click(); ok((await sk(p)).tracks[tr].pos > pos0, 'deux touchers : le Mentor applique son choix');
  } else ok(true, 'aucun départ plus avancé suggéré (rien à appliquer)');
  await p.click('#disc-end'); ok(!(await p.isVisible('#disc-end')), 'découverte terminée, résultat conservé');

  // ---- 4. Observations du Mentor (locales) + activités hors du jeu ----
  const code0 = await p.textContent('#code-export').catch(() => null);
  ok(await p.locator('#offgame-list li').count() >= 1 || (await p.textContent('#session-detail')).includes('Aucun exercice'), 'activités hors du jeu proposées');
  await p.fill('#note-text', 'A compté sur ses doigts pour 8 + 5 ; aime la droite.'); await p.click('#note-add');
  ok((await p.locator('.note-item').count()) === 1 && /doigts/.test(await p.textContent('#notes-list')), 'observation ajoutée');
  await p.reload(); await p.waitForTimeout(300); await openMentor();
  ok((await p.locator('.note-item').count()) === 1, 'observation conservée après rechargement (stockage local)');
  const stored = await p.evaluate(() => localStorage.getItem('euroRouteMaths.v1'));
  ok(stored.includes('doigts') && !JSON.parse(stored).skills.notes, 'notes hors du bloc skills');
  ok(code0 === await p.textContent('#code-export').catch(() => null), 'code de transfert inchangé par les notes');
  await p.click('.note-del'); ok((await p.locator('.note-item').count()) === 0, 'observation supprimable');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.slice(0, 2));
  console.log('FAILS', fails); await b.close(); process.exit(fails ? 1 : 0);
})();
