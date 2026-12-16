/* Aide : planche dizaines/unités manipulable, félicitations variées. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 768, height: 1024 }, hasTouch: true });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
  let c;
  for (let i = 0; i < 40; i++) {
    await p.evaluate(() => { const sk = ERM.App.skills(); sk.focus = 'add'; ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: 'station', q: 0 }; ERM.App.startLeg(); });
    c = await p.evaluate(() => ERM.App.current()); if (c.kind === 'arith') break;
  }
  const wrong = String(Number(c.answer) + 1);
  for (const d of wrong) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok');
  await p.waitForSelector('#hint:not([hidden]) .tb');
  const t0 = Number(await p.textContent('.tb-total'));
  ok(t0 === c.a, 'planche : démarre à ' + c.a);
  await p.click('.tb-btn[data-d="10"]'); await p.click('.tb-btn[data-d="1"]');
  ok(Number(await p.textContent('.tb-total')) === c.a + 11, 'planche : +1 dizaine +1 unité');
  await p.click('.tb-reset');
  ok(Number(await p.textContent('.tb-total')) === c.a, 'planche : recommencer');
  const sizes = await p.evaluate(() => [...document.querySelectorAll('.tb-btn')].filter((b) => !b.disabled).map((b) => b.getBoundingClientRect().height));
  ok(sizes.every((h) => h >= 56), 'planche : boutons ≥ 56 px');
  await p.screenshot({ path: '/tmp/claude-0/s/451315613462/scratchpad/sc-board.png' });
  for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok');
  await p.waitForSelector('#feedback.ok');
  ok(!/^Bravo !/.test(await p.textContent('#feedback')), 'félicitations : variante « avec persévérance »');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
