/* Passerelle Créatif / carburant : événement de ravitaillement, aucune statistique en mode Créatif. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
  await p.evaluate(() => { window.__ev = []; ERM.App.onRefuel((e) => window.__ev.push(e)); });
  const counts = () => p.evaluate(() => { const s = ERM.App.skills(); const n = (t) => t.stat.reduce((a, x) => a + x.n + x.ab, 0); return { add: n(s.tracks.add), sub: n(s.tracks.sub), stats: JSON.stringify(ERM.App.state().stats), cats: JSON.stringify(ERM.App.session().cats) }; });
  async function station(op) {
    let c;
    for (let i = 0; i < 40; i++) {
      await p.evaluate((o) => { const sk = ERM.App.skills(); sk.focus = o; ERM.App.state().fuel = 70; const W = ERM.App.world(); W.leg = { from: 'strasbourg', to: 'zurich', game: 'station', q: 0 }; ERM.App.startLeg(); }, op);
      c = await p.evaluate(() => ERM.App.current()); if (c.kind === 'arith') break;
    }
    for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok');
    await p.waitForSelector('#feedback.ok'); await p.waitForTimeout(100);
    return c;
  }
  await p.evaluate(() => ERM.App.setCreative(true));
  const c0 = await counts();
  let c = await station('add');
  const c1 = await counts();
  ok(JSON.stringify(c0) === JSON.stringify(c1), 'Créatif : compétences, statistiques et bilan inchangés');
  let ev = await p.evaluate(() => window.__ev.slice());
  ok(ev.length === 1 && ev[0].litres === c.b && ev[0].added === c.b && ev[0].creative === true && ev[0].after === c.result, 'Créatif : litres ajoutés transmis (' + c.b + ')');
  await p.evaluate(() => ERM.App.setCreative(false)); await p.waitForTimeout(1500);
  c = await station('add');
  const c2 = await counts();
  ok(c2.add === c1.add + 1, 'mode normal : la réponse est comptée ' + JSON.stringify([c1, c2, c.track]));
  ev = await p.evaluate(() => window.__ev.slice());
  ok(ev.length === 2 && ev[1].creative === false && ev[1].seq === 2, 'événement suivant : creative=false, seq=2');
  await p.waitForTimeout(1500);
  c = await station('sub');
  ev = await p.evaluate(() => window.__ev.slice());
  ok(ev[2].litres === -c.b && ev[2].consumed === c.b, 'soustraction : carburant consommé');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
