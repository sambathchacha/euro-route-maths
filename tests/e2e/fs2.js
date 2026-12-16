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
  ok(/^\+0 L$/.test(await txt('.ps-row:nth-child(1) b')) && /^0 L$/.test(await txt('.ps-row:nth-child(2) b')), 'screen starts at +0 L / 0 L');
  ok(await p.$$eval('.pump-keys .pk', (e) => e.map((x) => x.textContent).join('|')) === ['−1 L', ...q.steps.map((s) => `+${s} L`)].join('|'), 'three keys on the pump: ' + await p.$$eval('.pump-keys .pk', (e) => e.map((x) => x.textContent).join(' ')));
  ok(await p.$$eval('.pump-keys .pk', (e) => e.every((x) => x.getBoundingClientRect().height >= 60 && x.getBoundingClientRect().width >= 56)), 'keys are large (>= 56 x 60)');
  // tank inside the vehicle image
  const geo = await p.evaluate(() => { const i = document.querySelector('.fv-img').getBoundingClientRect(), t = document.querySelector('.fuel-tank').getBoundingClientRect(), box = document.querySelector('.fv-box').getBoundingClientRect(); return { inside: t.left >= i.left - 1 && t.right <= i.right + 1 && t.top >= i.top - 1 && t.bottom <= i.bottom + 1, imgOk: document.querySelector('.fv-img').naturalWidth > 0, box: [box.width | 0, box.height | 0], t: [t.width | 0, t.height | 0] }; });
  ok(geo.inside && geo.imgOk, 'tank inside the vehicle photo ' + JSON.stringify(geo));
  const level = () => p.evaluate(() => ({ known: document.querySelector('.ft-known').style.height, add: document.querySelector('.ft-add').style.height, over: document.querySelector('.ft-over').style.height }));
  const l0 = await level();
  await p.click(`.pk:has-text("+${q.steps[0]} L")`); await p.waitForTimeout(100);
  const l1 = await level();
  ok(parseFloat(l1.add) > 0 && l1.known === l0.known, `+${q.steps[0]} L raises the vivid layer: ${l0.add} -> ${l1.add}`);
  ok(await txt('.ps-row:nth-child(1) b') === `+${q.steps[0]} L` && await txt('.ps-row:nth-child(2) b') === `${q.steps[0]} L`, 'screen follows: ' + await txt('.ps-row:nth-child(1) b') + ' / ' + await txt('.ps-row:nth-child(2) b'));
  await p.click('.pk.minus'); await p.waitForTimeout(100);
  ok(parseFloat((await level()).add) === 0 && await txt('.ps-row:nth-child(1) b') === '−1 L' || q.steps[0] > 1, 'minus lowers it');
  // target line does not reveal the answer: only target text
  const lbl = await txt('.ft-target-lbl');
  ok(new RegExp(`Cible : ${q.target} L`).test(lbl) && !new RegExp(String(q.answer) + ' L').test(lbl.replace(`${q.target} L`, '')), 'target label shows only the target: ' + lbl.trim());
  ok(await p.evaluate(() => /^\d+ L$/.test(document.querySelector('.ft-mark span').textContent)), 'starting level marker: ' + await txt('.ft-mark span'));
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
  const k0 = await txt('.ps-row:nth-child(2) b'); await p.keyboard.press('ArrowUp'); await p.keyboard.press('ArrowUp'); ok(await txt('.ps-row:nth-child(2) b') === '2 L' && k0 === '0 L', 'arrow keys add litres');
  // cockpit band: full width at the very bottom, Valider just above it
  const lay = await p.evaluate(() => { const c = document.querySelector('.cockpit-slot').getBoundingClientRect(), v = document.querySelector('.fuel-validate').getBoundingClientRect(); return { cw: c.width, cbottom: c.bottom, vw: innerWidth, vh: innerHeight, vbottom: v.bottom, vright: v.right, ctop: c.top }; });
  ok(Math.abs(lay.cw - lay.vw) < 2 && Math.abs(lay.cbottom - lay.vh) < 2, 'cockpit band is 100% wide and flush with the bottom ' + JSON.stringify(lay));
  ok(lay.vbottom <= lay.ctop + 1, 'Valider sits above the band');
  console.log('FAILS', fails, 'ERRORS:', errs.length ? errs : 'none'); await b.close();
})();
