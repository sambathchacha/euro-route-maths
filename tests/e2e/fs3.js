const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [name, w, h] of [['desktop', 1100, 900], ['desktop1080', 1920, 1080], ['tablet', 768, 1024], ['tabletland', 1024, 768], ['phone', 390, 800]]) {
    const ctx = await b.newContext({ viewport: { width: w, height: h } }); await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, body: '{}' }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(name + ' ' + m.text()));
    await p.goto(INDEX_URL);
    const ids = await p.evaluate(() => ERM.Data.VEHICLES.map((v) => v.id));
    for (const id of ids) {
      for (const notion of ['complements']) {
        await p.evaluate(([v, n]) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = v; S.mentorNotion = n; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'station', q: 0 }; ERM.App.startLeg(); }, [id, notion]);
        await p.waitForTimeout(350);
        await p.waitForFunction(() => document.querySelector('.fv-img')?.naturalWidth > 0 && document.querySelector('.fuel-hose path'), null, { timeout: 5000 });
        const r = await p.evaluate(() => {
          const sc = document.querySelector('.fuel-scene').getBoundingClientRect(), t = document.querySelector('.fuel-tank').getBoundingClientRect();
          const img = document.querySelector('.fv-img'), box = document.querySelector('.fv-box').getBoundingClientRect();
          const trailer = document.querySelector('.fv-trailer-art');
          const ref = img && !trailer ? img.getBoundingClientRect() : (trailer ? box : box);
          const pump = document.querySelector('.fuel-pump').getBoundingClientRect(), vb = document.querySelector('.fv-box').getBoundingClientRect();
          const keys = [...document.querySelectorAll('.pk')].map((e) => e.getBoundingClientRect());
          const hose = document.querySelector('.fuel-hose path'); const val = document.querySelector('.fuel-validate').getBoundingClientRect();
          const cs = document.querySelector('.cockpit-slot').getBoundingClientRect();
          return { tankInBox: t.left >= box.left - 1 && t.right <= box.right + 1 && t.top >= box.top - 1 && t.bottom <= box.bottom + 1, tankInScene: t.left >= sc.left && t.right <= sc.right && t.top >= sc.top && t.bottom <= sc.bottom, hasImg: !!img && img.naturalWidth > 0, hose: !!hose, noHScroll: document.documentElement.scrollWidth <= innerWidth + 1, vehNoOverlapPump: vb.left >= pump.right - 2 || vb.top >= pump.bottom - 2, keysOk: keys.every((k) => k.width >= 52 && k.height >= 60), valInView: val.right <= innerWidth + 1 && val.left >= 0, bandFlush: Math.abs(cs.bottom - innerHeight) < 2 && Math.abs(cs.width - innerWidth) < 2, tank: [t.width | 0, t.height | 0] };
        });
        const tag = `${name} ${id}`;
        ok(r.hasImg, tag + ' image'); ok(r.tankInBox, tag + ' tank inside vehicle box'); ok(r.tankInScene, tag + ' tank inside scene'); ok(r.hose, tag + ' hose'); ok(r.noHScroll, tag + ' horizontal scroll'); ok(r.vehNoOverlapPump, tag + ' vehicle overlaps pump'); ok(r.keysOk, tag + ' keys size ' + JSON.stringify(r)); ok(r.valInView, tag + ' valider in view'); ok(r.bandFlush, tag + ' band flush');
      }
    }
    for (const id of ['citadine', 'poidslourd', 'tracteur', 'porsche']) {
      await p.evaluate((v) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = v; S.mentorNotion = 'complements'; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'station', q: 0 }; ERM.App.startLeg(); }, id);
      await p.waitForTimeout(400); await p.click('.pk.plus'); await p.click('.pk.five').catch(() => {}); await p.waitForTimeout(500);
      if (name === 'tablet' || name === 'phone' || name === 'desktop') await p.screenshot({ path: `fs3-${name}-${id}.png`, fullPage: name === 'phone' });
    }
  }
  console.log('FAILS', fails, 'ERRORS:', errs.length ? [...new Set(errs)].slice(0, 4) : 'none'); await b.close();
})();
