const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [name, vp] of [['desktop', { width: 1100, height: 900 }], ['tablet', { width: 768, height: 1024 }], ['phone', { width: 390, height: 800 }]]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(name + ': ' + m.text()));
    await p.goto(INDEX_URL);
    await p.waitForTimeout(300);
    // top bar
    ok(await p.$('#gb-car img.veh-img') !== null, name + ': top bar shows realistic image');
    // garage
    await p.evaluate(() => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.stars = 100; ERM.App.renderMap(); document.querySelector('#btn-garage').click(); });
    await p.waitForTimeout(900);
    const g = await p.evaluate(() => [...document.querySelectorAll('.veh-card')].map((c) => { const i = c.querySelector('img.veh-img'); const r = i && i.getBoundingClientRect(); return { id: c.dataset.vehicle, img: !!i, locked: c.classList.contains('locked'), ok: i ? i.complete && i.naturalWidth > 0 : null, w: r && r.width, h: r && r.height, fit: i && getComputedStyle(i).objectFit, filter: i && getComputedStyle(i).filter, svg: !!c.querySelector('svg.veh-side') }; }));
    const withImg = g.filter((x) => x.img);
    ok(withImg.length === 16, name + ': 16 cards with images, got ' + withImg.length);
    ok(g.filter((x) => x.svg).length === 0, name + ': no card falls back to SVG');
    ok(withImg.every((x) => x.ok && x.fit === 'contain'), name + ': images loaded, object-fit contain');
    ok(withImg.every((x) => Math.abs(x.w / x.h - 120 / 56) < 0.05), name + ': image boxes keep 120:56');
    ok(g.filter((x) => x.locked && x.img).every((x) => /grayscale/.test(x.filter)), name + ': locked cards are greyed');
    ok(g.filter((x) => !x.locked && x.img).every((x) => !/grayscale/.test(x.filter)), name + ': unlocked cards are in colour');
    await p.screenshot({ path: `v-${name}-garage.png` });
    await p.evaluate(() => document.querySelector('#garage-close').click());
  }
  console.log('FAILS', fails, 'ERRORS:', errs.length, [...new Set(errs)].slice(0, 4)); await b.close();
})();
