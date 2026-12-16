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
      await p.evaluate((v) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = v; S.mentorNotion = 'monnaie'; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'peage', q: 0 }; ERM.App.startLeg(); }, id);
      await p.waitForTimeout(300);
      const r = await p.evaluate(() => {
        const sc = document.querySelector('.toll-scene').getBoundingClientRect(), pz = document.querySelector('.toll-plaza').getBoundingClientRect(), vi = document.querySelector('.tp-veh'), v = vi.getBoundingClientRect();
        const bills = [...document.querySelectorAll('.pl-bills .money-btn')].map((e) => e.getBoundingClientRect()); const pl = document.querySelector('.toll-plate').getBoundingClientRect();
        const mb = [...document.querySelectorAll('.money-btn')].map((e) => e.getBoundingClientRect()); const val = document.querySelector('.fuel-validate').getBoundingClientRect(); const cs = document.querySelector('.cockpit-slot').getBoundingClientRect();
        const arm = document.querySelector('.tp-arm').getBoundingClientRect(), mach = document.querySelector('.toll-machine').getBoundingClientRect();
        return { vehLoaded: vi.tagName === 'IMG' ? vi.naturalWidth > 0 : true, vehInPlaza: v.left >= pz.left - 1 && v.right <= pz.right + 1 && v.top >= pz.top - 1 && v.bottom <= pz.bottom + 1, vehBeforeBarrier: v.right <= arm.right - 20, plazaInScene: pz.right <= sc.right + 1 && pz.left >= sc.left - 1, plateInScene: pl.left >= sc.left - 1 && pl.right <= sc.right + 1, billsRow: bills.every((x) => Math.abs(x.top - bills[0].top) < 3), billsInPlate: bills.every((x) => x.left >= pl.left && x.right <= pl.right), btnOk: mb.every((x) => x.width >= 56 && x.height >= 60), valInView: val.right <= innerWidth + 1 && val.left >= 0, band: Math.abs(cs.bottom - innerHeight) < 2 && Math.abs(cs.width - innerWidth) < 2, noH: document.documentElement.scrollWidth <= innerWidth + 1, noOverlap: !(pz.left < pl.right - 2 && pl.left < pz.right - 2 && pz.top < pl.bottom - 2 && pl.top < pz.bottom - 2) && !(mach.left < pl.right - 2 && pl.left < mach.right - 2 && mach.top < pl.bottom - 2 && pl.top < mach.bottom - 2) };
      });
      for (const [k, val] of Object.entries(r)) ok(val || (k === 'billsRow' && name === 'phone'), `${name} ${id}: ${k}`);
    }
    for (const id of ['citadine', 'poidslourd', 'tracteur', 'porsche']) {
      await p.evaluate((v) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = v; S.mentorNotion = 'monnaie'; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'peage', q: 0 }; ERM.App.startLeg(); }, id);
      await p.waitForTimeout(400); await p.click('.pl-bills .money-btn'); await p.click('.pl-coins .money-btn'); await p.waitForTimeout(500);
      if (['tablet', 'phone', 'tabletland'].includes(name)) await p.screenshot({ path: `pg3-${name}-${id}.png`, fullPage: name === 'phone' });
    }
  }
  console.log('FAILS', fails, 'ERRORS:', errs.length ? [...new Set(errs)].slice(0, 4) : 'none'); await b.close();
})();
