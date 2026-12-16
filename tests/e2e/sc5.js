/* Séance préparée et bilan détaillé dans le Mentor. */
const { INDEX_URL, typeAnswer } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 768, height: 1024 }, hasTouch: true });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  const openMentor = async () => {
    await p.click('#btn-mentor');
    const t = await p.textContent('#mentor-body');
    const m = t.match(/(\d) × (\d)/);
    if (m) { await p.fill('#mentor-gate', String(m[1] * m[2])); await p.keyboard.press('Enter'); }
    await p.waitForSelector('#plan-box');
  };
  await openMentor();
  await p.click('#plan-box [data-min="10"]');
  await p.uncheck('#plan-box [data-skill="add"]'); await p.uncheck('#plan-box [data-skill="prob"]');
  await p.click('#plan-go');
  ok((await p.textContent('#plan-state')).includes('10 min') && (await p.textContent('#plan-box')).includes('sur environ 8'), 'séance lancée : 10 min, objectif ≈ 8');
  await p.click('#mentor-close');
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
  const tracks = new Set();
  for (let i = 0; i < 6; i++) {
    for (let k = 0; k < 30; k++) {
      await p.evaluate(() => { ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: 'route', q: 0 }; ERM.App.startLeg(); });
      const c = await p.evaluate(() => ERM.App.current());
      if (c.kind === 'arith') { tracks.add(c.track); break; }
      tracks.add('autre:' + c.kind);
    }
    const c = await p.evaluate(() => ERM.App.current());
    await typeAnswer(p, c); await p.waitForSelector('#feedback.ok'); await p.waitForTimeout(80);
  }
  ok([...tracks].every((t) => t === 'sub'), 'seules les soustractions sont proposées (' + [...tracks].join(',') + ')');
  await openMentor();
  ok((await p.textContent('#plan-state')).includes('Séance en cours'), 'séance toujours en cours après réouverture');
  const det = await p.textContent('#session-detail');
  ok(/Exercices terminés : 6/.test(det) && /Réussis seul \(sans matériel\) : 6/.test(det) && /Soustractions \(6\/6\)/.test(det), 'bilan : 6 exercices, 6 seuls, soustractions');
  ok(/Pistes pour la prochaine séance/.test(det), 'pistes pour la prochaine séance');
  ok((await p.evaluate(() => JSON.parse(localStorage.getItem(Object.keys(localStorage).find((k) => /erm|euro/i.test(k)))).plan.done)) >= 6, 'séance enregistrée dans la sauvegarde');
  await p.click('#plan-stop'); await p.waitForSelector('#plan-go');
  ok(true, 'séance terminée : retour au choix');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
