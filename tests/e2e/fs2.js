const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const mk = async (w, h) => { const ctx = await b.newContext({ viewport: { width: w, height: h } }); await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, body: '{}' })); const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text())); await p.goto(INDEX_URL); return p; };
  const start = (p, v, notion = 'complements') => p.evaluate(([v, n]) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = v; S.mentorNotion = n; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'station', q: 0 }; ERM.App.startLeg(); }, [v, notion]);
  const p = await mk(1100, 900);
  await start(p, 'poidslourd'); await p.waitForTimeout(600);
  const q = await p.evaluate(() => ERM.App.current());
  const txt = (s) => p.textContent(s);
  ok(await txt('.station-total') === q.known+' L','initial quantity');
  ok(await p.$$eval('.pump-keys .pk', (e) => e.map((x) => x.textContent).join('|')) === ['−1 L', ...q.steps.map((s) => `+${s} L`)].join('|'), 'three keys on the pump: ' + await p.$$eval('.pump-keys .pk', (e) => e.map((x) => x.textContent).join(' ')));
  ok(await p.$$eval('.pump-keys .pk', (e) => e.every((x) => x.getBoundingClientRect().height >= 60 && x.getBoundingClientRect().width >= 56)), 'keys are large (>= 56 x 60)');
  
  const geo = await p.evaluate(()=>document.querySelector('.fv-img').getBoundingClientRect().left >= document.querySelector('.fuel-tank').getBoundingClientRect().right);
  ok(geo,'independent tank');
  const level = () => p.evaluate(() => ({ known: document.querySelector('.ft-known').style.height, add: document.querySelector('.ft-add').style.height, over: document.querySelector('.ft-over').style.height }));
  const l0 = await level();
  await p.click(`.pk:has-text("+${q.steps[0]} L")`); await p.waitForTimeout(100);
  const l1 = await level();
  ok(parseFloat(l1.add) > 0 && l1.known === l0.known, `+${q.steps[0]} L raises the vivid layer: ${l0.add} -> ${l1.add}`);
  ok(await txt('.station-total') === (q.known+1)+' L','quantity follows');
  await p.click('.pk.minus'); await p.waitForTimeout(100);
  ok(parseFloat((await level()).add) === 0 && await txt('.station-total') === q.known+' L','minus lowers it');
  // target line does not reveal the answer: only target text
  const lbl = await txt('.ft-target-lbl');
  ok(new RegExp(`Objectif ${q.target} L`).test(lbl) && !new RegExp(String(q.answer) + ' L').test(lbl.replace(`${q.target} L`, '')), 'target label shows only the target: ' + lbl.trim());
  ok((await txt('.station-task')).includes(q.known+' L'),'starting level');
  // answer correctly
  let rest = q.answer;
  for (const s of [...q.steps].sort((a, b) => b - a)) while (rest >= s) { await p.click(`.pk:has-text("+${s} L")`); rest -= s; }
  await p.waitForTimeout(600); const lf = await level();
  ok(await p.evaluate(() => { const t = document.querySelector('.ft-target').getBoundingClientRect(), a = document.querySelector('.ft-add').getBoundingClientRect(); return Math.abs(a.top - t.top) < 6; }), 'vivid layer reaches the red target line');
  // sound called + keyboard
  await p.click('.ctrl.go'); await p.waitForSelector('#feedback.ok'); ok(true, 'validation accepted');
  // wrong answers show aid + reveal after 2
  await p.waitForTimeout(1500);
  await start(p, 'citadine'); await p.waitForTimeout(500);
  await p.click('.ctrl.go'); await p.waitForTimeout(200); ok(await p.$('#feedback.ko') !== null, 'wrong -> kind feedback'); await p.click('.ctrl.go'); await p.waitForTimeout(200);
  ok(await p.isVisible('.ft-gap'), 'after 2 errors the missing zone is shown: ' + (await txt('.ft-gap')));
  // keyboard
  await start(p, 'taxi'); await p.waitForTimeout(500);
  const k0=parseInt(await txt('.station-total')); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowUp'); ok(parseInt(await txt('.station-total'))===k0+2,'arrow keys');
  
  ok(await p.evaluate(()=>document.querySelector('.fuel-validate').getBoundingClientRect().bottom<=innerHeight),'validation in view');
  
  
  console.log('FAILS', fails, 'ERRORS:', errs.length ? errs : 'none'); await b.close();
})();
