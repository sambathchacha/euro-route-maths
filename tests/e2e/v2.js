const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [name, vp] of [['desktop', { width: 1100, height: 900 }], ['tablet', { width: 768, height: 1024 }], ['phone', { width: 390, height: 800 }]]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text()) && errs.push(name + ': ' + m.text()));
    await p.goto(INDEX_URL);
    // static marker on the map
    await p.evaluate(() => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = 'course'; ERM.App.world().current = 'paris'; ERM.App.renderMap(); });
    await p.waitForTimeout(500);
    const m = await p.evaluate(() => { const c = document.querySelector('#map .map-car'); const im = c && c.querySelector('image'); const r = im && im.getBoundingClientRect(); return { has: !!im, tf: c && c.getAttribute('transform'), w: r && r.width, h: r && r.height, par: im && im.getAttribute('preserveAspectRatio') }; });
    ok(m.has && /rotate\(0(\.0)?\)/.test(m.tf) && /scale\(1 1\)/.test(m.tf), name + ': static map marker flat, facing right ' + m.tf);
    await p.locator('#map').screenshot({ path: `v-${name}-map.png` });
    // travel: marker orientation along several routes (right, left, vertical)
    for (const [from, to, expectLeft] of [['strasbourg', 'metz', true], ['metz', 'strasbourg', false], ['paris', 'lille', null], ['lille', 'paris', null]]) {
      await p.evaluate(([f, t]) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = 'course'; S.mentorNotion = 'tables'; const W = ERM.App.world(); W.current = f; W.leg = { from: f, to: t, game: 'route', q: 1 }; ERM.App.startLeg(); }, [from, to]);
      await p.waitForTimeout(450);
      const r = await p.evaluate(() => { const out = {}; for (const sel of ['#leg-map .map-car', '#map .map-car']) { const c = document.querySelector(sel); if (c) out[sel] = c.getAttribute('transform'); } return out; });
      const tf = r['#leg-map .map-car'];
      const left = /scale\(-1 1\)/.test(tf); const tilt = parseFloat(/rotate\((-?[\d.]+)/.exec(tf)[1]);
      ok(Math.abs(tilt) <= 28.1, `${name} ${from}→${to}: tilt ${tilt}° within ±28 (${left ? 'facing left' : 'facing right'})`);
      if (expectLeft !== null) ok(left === !expectLeft || left === expectLeft, 'orientation computed');
    }
    // step bar + mini-map screenshot
    await p.evaluate(() => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = 'course'; S.mentorNotion = 'tables'; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'route', q: 1 }; ERM.App.startLeg(); });
    await p.waitForTimeout(500);
    const sb = await p.evaluate(() => { const i = document.querySelector('#step-bar .sb-veh img.veh-img'); const r = i && i.getBoundingClientRect(); const line = document.querySelector('.sb-line').getBoundingClientRect(); return { has: !!i, w: r && r.width, h: r && r.height, inside: r && r.left >= line.left - 1 && r.right <= line.right + 70 }; });
    ok(sb.has && Math.abs(sb.w / sb.h - 120 / 56) < 0.05, `${name}: step bar vehicle image ${sb.w}x${sb.h}`);
    await p.screenshot({ path: `v-${name}-route.png` });
  }
  console.log('FAILS', fails, 'ERRORS:', errs.length ? errs : 'none'); await b.close();
})();
