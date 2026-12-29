/* Mentor : semaine, erreurs fréquentes, lisibilité tablette portrait et paysage. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [vn, vp] of [['portrait', { width: 768, height: 1024 }], ['paysage', { width: 1024, height: 768 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(INDEX_URL); await p.waitForTimeout(300);
    await p.evaluate(() => { const sk = ERM.App.skills(); const P = ERM.Progress; for (let i = 0; i < 6; i++) P.recordMain(sk, 'add', i % 2 ? 'H' : 'F', { errors: i % 2 ? 2 : 0, err: i % 2 ? 'carry_forgot' : null }); P.recordMain(sk, 'sub', 'F', {}); });
    await p.click('#btn-mentor');
    const [ga, gb] = (await p.textContent('#mentor-body')).match(/(\d) × (\d)/).slice(1).map(Number);
    await p.fill('#mentor-gate', String(ga * gb)); await p.keyboard.press('Enter');
    await p.waitForSelector('.week-table');
    ok((await p.textContent('.week-box ul')).includes('retenue'), vn + ' : erreur fréquente affichée');
    const g = await p.evaluate(() => { const m = document.querySelector('#mentor-body'); return { over: m.scrollWidth > m.clientWidth + 1, small: [...document.querySelectorAll('#mentor button')].map((x) => x.getBoundingClientRect()).filter((r) => r.width && r.height < 44).length, names: [...document.querySelectorAll('#mentor button')].filter((x) => x.getBoundingClientRect().height < 44 && x.getBoundingClientRect().width).map((x) => x.className + ':' + x.textContent.slice(0, 20)) }; });
    console.log(g.names.join(' / '));
    ok(!g.over, vn + ' : pas de débordement horizontal'); ok(g.small === 0, vn + ' : boutons ≥ 44 px (' + g.small + ')');
    await p.evaluate(() => document.querySelector('.week-box').scrollIntoView());
    await p.screenshot({ path: `/tmp/claude-0/s/451315613462/scratchpad/sc-mentor-${vn}.png` });
    await ctx.close();
  }
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
