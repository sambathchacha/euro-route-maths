const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { if (!c) { fails++; console.log('FAIL ' + m); } return c; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [name, vp] of [['desktop', { width: 1100, height: 900 }], ['tablet', { width: 768, height: 1024 }], ['tabletland', { width: 1024, height: 768 }], ['phone', { width: 390, height: 800 }]]) {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(name + ': ' + m.text()));
    const failedReq = []; p.on('requestfailed', (r) => failedReq.push(r.url()));
    await p.goto(INDEX_URL);
    const ids = await p.evaluate(() => ERM.Data.VEHICLES.map((v) => v.id));
    let n = 0;
    for (const id of ids) {
      for (const game of ['route', 'station', 'peage', 'parking']) {
        await p.evaluate(([v, g]) => { ERM.App.enterFree('france'); const S = ERM.App.state(); S.fuel = 100; S.vehicle = v; S.mentorNotion = null; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: g, q: 0 }; ERM.App.startLeg(); }, [id, game]);
        await p.waitForFunction(() => { const img = document.querySelector('.ck-photo'); return img?.complete && img.naturalWidth > 0; }, null, {timeout: 5000});
        await p.evaluate(() => new Promise(resolve => requestAnimationFrame(() => requestAnimationFrame(resolve))));
        const r = await p.evaluate(() => {
          const ck = document.querySelector('.cockpit'); const img = document.querySelector('.ck-photo');
          if (ck && !ck.getBoundingClientRect().width && matchMedia('(orientation:landscape) and (max-height:860px), (max-width:520px) and (orientation:portrait)').matches) return { hidden: true };
          if (!ck || ck.dataset.cockpit !== 'photo' || !img) return { kind: ck && ck.dataset.cockpit };
          const box = ck.classList.contains('compact') ? ck : document.querySelector('.road');
          const b = box.getBoundingClientRect(), i = img.getBoundingClientRect(), h = ck.querySelector('.ck-horn').getBoundingClientRect();
          const signs = [...document.querySelectorAll('.lane-sign')].map((s) => s.getBoundingClientRect());
          const content = [...document.querySelectorAll('#play button, #play .tank, #play .pump, #play .tray, #play .cell, .ctrl')].map((e) => e.getBoundingClientRect()).filter((x) => x.width);
          return { kind: 'photo', compact: ck.classList.contains('compact'), loaded: img.complete && img.naturalWidth > 0, covers: i.left <= b.left + 1 && i.right >= b.right - 1 && i.top <= b.top + 1 && i.bottom >= b.bottom - 1,
            horn: { inside: h.left >= b.left - 1 && h.right <= b.right + 1 && h.top >= b.top - 1 && h.bottom <= b.bottom + 1, w: h.width }, boxH: b.height, boxW: b.width,
            signsInside: signs.every((s) => s.left >= b.left && s.right <= b.right && s.top >= b.top && s.bottom <= b.bottom), signsOverlap: signs.some((s, k) => signs.some((t, j) => j > k && s.left < t.right && t.left < s.right && s.top < t.bottom && t.top < s.bottom)),
            contentOverlap: content.some((x) => x.bottom > b.top + 1 && x.top < b.bottom - 1 && x.right > b.left && x.left < b.right) && b.height < 100 };
        });
        n++;
        const tag = `${name} ${id}/${game}`;
        if (r.hidden) continue; /* cockpit masqué volontairement en paysage compact des scènes (ergonomie V5) */
        if (!ok(r.kind === 'photo', tag + ' kind=' + r.kind)) continue;
        ok(r.loaded, tag + ' image loaded'); ok(r.covers, tag + ' photo covers its box'); ok(r.horn.inside && r.horn.w >= 56, tag + ' horn inside box (' + r.horn.w + ')');
        if (r.compact) { ok(r.boxH >= 69 && r.boxH <= 91, tag + ' compact height ' + r.boxH); if (game === 'parking') ok(!r.contentOverlap, tag + ' no overlap'); /* station et péage : bande fixe pleine largeur, le contenu défile derrière */ }
        else { ok(r.signsInside, tag + ' signs inside window'); ok(!r.signsOverlap, tag + ' signs overlap'); }
      }
    }
    console.log(name, 'checked', n, 'views; failed requests:', failedReq.length);
  }
  console.log('FAILS', fails, 'ERRORS:', errs.length ? errs.slice(0, 5) : 'none'); await b.close();
})();
