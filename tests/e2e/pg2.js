const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const mk = async (w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h } }); await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, body: '{}' })); const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); await p.goto(INDEX_URL); return p; };
  const start = (p, v, n = 'monnaie') => p.evaluate(([v, n]) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = v; S.mentorNotion = n; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'peage', q: 0 }; ERM.App.startLeg(); }, [v, n]);
  const p = await mk(1100, 900);
  await start(p, 'citadine'); await p.waitForTimeout(500);
  const q = await p.evaluate(() => ERM.App.current());
  const t = (s) => p.textContent(s);
  ok((await t('.tm-tarif b')) === `${q.price} €` && (await t('.tm-paye b')) === '0 €' && (await t('.tm-rest-txt')) === `Il reste à payer : ${q.price} €`, 'screen: ' + await t('.tm-tarif') + ' | ' + await t('.tm-paye') + ' | ' + await t('.tm-rest-txt'));
  ok(await p.evaluate(() => { const r = [...document.querySelectorAll('.pl-bills .money-btn')].map((e) => e.getBoundingClientRect().top); return r.every((y) => Math.abs(y - r[0]) < 3); }), 'bills on a single row');
  ok(await p.$$eval('.money-btn', (e) => e.every((x) => x.getBoundingClientRect().width >= 56 && x.getBoundingClientRect().height >= 60)), 'money buttons are large');
  ok(await p.$$eval('.mb-lbl', (e) => e.map((x) => x.textContent).join(',')) === q.money.slice().sort((a, b) => b - a).map((v) => `+ ${v} €`).join(','), 'labels + X €: ' + await p.$$eval('.mb-lbl', (e) => e.map((x) => x.textContent).join(',')));
  await p.click('.money-btn[aria-label="Donner 1 euros"]'); await p.waitForTimeout(100);
  ok((await t('.tm-paye b')) === '1 €' && (await t('.tm-rest-txt')) === `Il reste à payer : ${q.price - 1} €`, 'live: ' + await t('.tm-rest-txt'));
  ok((await p.$$('.pay-items .tray-item')).length === 1, 'piece shown in Ton paiement');
  await p.click('.pay-items .tray-item'); ok((await t('.tm-paye b')) === '0 €', 'click on a deposited piece removes it');
  await p.click('.money-btn[aria-label="Donner 10 euros"]'); await p.click('.money-btn[aria-label="Donner 5 euros"]'); await p.click('.money-btn[aria-label="Donner 5 euros"]');
  ok((await t('.tm-paye b')) === '20 €', 'bills add up'); await p.click('.pl-clear'); ok((await t('.tm-paye b')) === '0 €' && (await p.$$('.pay-items .tray-item')).length === 0, 'Effacer ↺ clears');
  // light and barrier
  const state = () => p.evaluate(() => ({ open: !!document.querySelector('.toll-plaza.is-open'), red: getComputedStyle(document.querySelector('.tp-art .lamp-red')).opacity, green: getComputedStyle(document.querySelector('.tp-art .lamp-green')).opacity, arm: getComputedStyle(document.querySelector('.tp-arm')).transform }));
  const s0 = await state(); ok(!s0.open && s0.red === '1' && parseFloat(s0.green) < 0.5, 'red light on before paying');
  let rest = q.price; for (const v of [20, 10, 5, 2, 1]) while (rest >= v && q.money.includes(v)) { await p.click(`.money-btn[aria-label="Donner ${v} euros"]`); rest -= v; }
  ok((await t('.tm-rest-txt')) === 'Il reste à payer : 0 €', 'remaining reaches 0');
  await p.click('.ctrl.go'); await p.waitForTimeout(1200);
  const s1 = await state(); ok(s1.open && parseFloat(s1.red) < 0.5 && s1.green === '1' && s1.arm !== s0.arm, 'green light + barrier lifted ' + s1.arm);
  // wrong -> over
  await p.waitForTimeout(1200); await start(p, 'porsche'); await p.waitForTimeout(500);
  await p.click('.money-btn[aria-label="Donner 10 euros"]'); await p.click('.money-btn[aria-label="Donner 10 euros"]'); await p.click('.money-btn[aria-label="Donner 10 euros"]');
  ok(/Trop payé/.test(await t('.tm-rest-txt')), 'overpay message: ' + await t('.tm-rest-txt')); await p.click('.ctrl.go'); await p.waitForTimeout(200); ok(await p.$('#feedback.ko') !== null, 'kind feedback on error');
  const lay = await p.evaluate(() => { const c = document.querySelector('.cockpit-slot').getBoundingClientRect(), v = document.querySelector('.fuel-validate').getBoundingClientRect(); return { flush: Math.abs(c.bottom - innerHeight) < 2 && Math.abs(c.width - innerWidth) < 2, above: v.bottom <= c.top + 1, text: document.querySelector('.fuel-validate').textContent }; });
  ok(lay.flush && lay.above && lay.text === 'Payer / Valider ✓', 'cockpit band full width, Valider above it: ' + JSON.stringify(lay));
  console.log('FAILS', fails, 'ERRORS:', errs.length ? errs : 'none'); await b.close();
})();
