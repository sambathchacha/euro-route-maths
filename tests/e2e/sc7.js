/* Scènes immersives (station, péage, parking) + distinction réussite seule / avec manipulation. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [vn, vp] of [['portrait', { width: 768, height: 1024 }], ['paysage', { width: 1024, height: 768 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && !/Failed to load resource/.test(m.text()) && errs.push(m.text()));
    await p.goto(INDEX_URL); await p.waitForTimeout(300);
    await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
    const start = async (game, focus, q, pred) => {
      for (let i = 0; i < 80; i++) {
        await p.evaluate(([g, f, qq]) => { const sk = ERM.App.skills(); sk.focus = f; ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: g, q: qq }; ERM.App.startLeg(); }, [game, focus, q]);
        const c = await p.evaluate(() => ERM.App.current()); if (c.kind === 'arith' && (!pred || pred(c))) return c;
      }
    };
    const bg = (sel) => p.evaluate((s) => getComputedStyle(document.querySelector(s)).backgroundImage, sel);
    const geo = async (name) => {
      const g = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, small: [...document.querySelectorAll('#play button:not([disabled])')].map((x) => x.getBoundingClientRect()).filter((r) => r.width && (r.width < 44 || r.height < 44)).length }));
      ok(g.sw <= g.cw, name + ' : pas de défilement horizontal'); ok(g.small === 0, name + ' : cibles ≥ 44 px (' + g.small + ')');
    };
    // Station
    let c = await start('station', 'add', 0);
    ok(/station\.webp/.test(await bg('.stage-station')), vn + ' station : décor chargé');
    ok(await p.$('.st-pump-svg') !== null && await p.$('.mt-tank') !== null, vn + ' station : pompe et réservoir');
    const h0 = await p.evaluate(() => document.querySelector('.mt-glass').getBoundingClientRect().height);
    ok(h0 >= 220, vn + ' station : grand réservoir (' + Math.round(h0) + ' px)');
    await p.click('.mt-keys .plus >> nth=0');
    const read = await p.textContent('.st-read');
    ok(read.includes(`${c.a} L`) && read.includes('+1 L') && read.includes(`${c.a + 1} L`), vn + ' station : litres au départ / ajoutés / maintenant');
    ok(await p.evaluate(() => document.querySelector('.stage').classList.contains('pumping')), vn + ' station : animation de remplissage');
    await geo(vn + ' station');
    // Péage
    c = await start('peage', 'sub', 0);
    ok(/peage\.webp/.test(await bg('.stage-peage')), vn + ' péage : décor chargé');
    ok(await p.$('.ps-borne img') !== null && await p.$('.ps-barrier-svg') !== null, vn + ' péage : borne et barrière');
    await p.waitForFunction(() => [...document.querySelectorAll('.tp-src img')].every((i) => i.complete && i.naturalWidth > 0));
    ok(true, vn + ' péage : images pièces et billets chargées');
    const led = await p.textContent('.ps-led'); ok(led.includes(`${c.b} €`) && led.includes(`${c.a} €`), vn + ' péage : tarif et somme donnée affichés');
    const pay = async (n) => { for (const v of [20, 10, 5, 2, 1]) while (n >= v) { await p.click(`.tp-src[aria-label="Prendre ${v} euros"]`); n -= v; } };
    await pay(c.result);
    ok((await p.textContent('.ps-led')).includes(`${c.result} €`), vn + ' péage : somme versée en direct');
    await geo(vn + ' péage');
    await p.click('.scene-go'); await p.waitForSelector('#feedback.ok');
    ok(await p.evaluate(() => document.querySelector('.stage').classList.contains('paid')), vn + ' péage : paiement animé, barrière ouverte');
    await p.waitForTimeout(1500);
    // Parking : déplacer
    c = await start('parking', 'add', 0);
    ok(/parking\.webp/.test(await bg('.stage-parking')), vn + ' parking : décor chargé');
    ok(await p.$('.pk-spot.has-car .pk-car svg') !== null, vn + ' parking : véhicule sur sa place');
    await geo(vn + ' parking');
    // Parking : arrivées et départs
    c = await start('parking', 'add', 1, (q) => q.a <= 30 && q.a + q.b <= 30);
    ok(await p.$('.pk-bays') !== null, vn + ' parking : mode arrivées / départs');
    const n0 = await p.$$eval('.pk-bay .pk-car', (e) => e.length); ok(n0 === c.a, vn + ' parking : ' + c.a + ' voitures au départ');
    await p.click('.pk-in-btn'); await p.waitForTimeout(100);
    ok((await p.$$eval('.pk-bay .pk-car', (e) => e.length)) === c.a + 1 && (await p.textContent('.pk-count')).includes(String(c.a + 1)), vn + ' parking : une voiture arrive');
    ok(await p.$('.pk-bay .pk-car[data-own]') !== null, vn + ' parking : le véhicule équipé arrive');
    await p.click('.pk-out-btn'); await p.waitForTimeout(600);
    ok((await p.$$eval('.pk-bay .pk-car', (e) => e.length)) === c.a, vn + ' parking : une voiture repart');
    await geo(vn + ' parking (arrivées)');
    for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok');
    await p.waitForSelector('#feedback.ok'); ok(true, vn + ' parking : bonne réponse');
    await p.waitForTimeout(1500);
    await ctx.close();
  }
  // Réussite autonome / avec manipulation (sans pénalité)
  const ctx = await b.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
  const route = async () => {
    for (let i = 0; i < 60; i++) {
      await p.evaluate(() => { const sk = ERM.App.skills(); sk.focus = 'add'; sk.tracks.add.pos = 2; ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: 'route', q: 0 }; ERM.App.startLeg(); });
      const c = await p.evaluate(() => ERM.App.current()); if (c.kind === 'arith') return c;
    }
  };
  const st = () => p.evaluate(() => { const s = ERM.App.skills().tracks.add.stat[2]; return { f: s.f, h: s.h, e: s.e, m: s.m || 0 }; });
  const typeOk = async (c) => { for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok'); await p.waitForSelector('#feedback.ok'); await p.waitForTimeout(1500); };
  const s0 = await st();
  let c = await route(); await typeOk(c);
  const s1 = await st(); ok(s1.f === s0.f + 1 && s1.m === 0, 'sans matériel : réussite autonome comptée');
  c = await route(); await p.click('#manip-btn'); await typeOk(c);
  const s2 = await st(); ok(s2.f === s1.f && s2.h === s1.h + 1 && s2.m === 1 && s2.e === s1.e, 'avec matériel : comptée « avec aide », aucune erreur ajoutée, matériel noté');
  const sm = await p.evaluate(() => ERM.App.session()); ok(sm.first === 1 && sm.manip === 1, 'bilan de séance : 1 seul, 1 avec manipulation (' + sm.first + '/' + sm.manip + ')');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
