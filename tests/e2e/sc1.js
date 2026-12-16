/* Scènes de calcul : station (réservoir), péage (pièces), parking (places), tablette portrait et paysage. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const sk = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.skills())));
async function start(p, game, op) {
  for (let i = 0; i < 40; i++) {
    await p.evaluate(([g, o]) => { const sk = ERM.App.skills(); sk.focus = o; ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: g, q: 0 }; ERM.App.startLeg(); }, [game, op]);
    const c = await p.evaluate(() => ERM.App.current());
    if (c.kind === 'arith') return c;
  }
}
async function geo(p, name) {
  const g = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, small: [...document.querySelectorAll('#play button:not([disabled])')].map((b) => b.getBoundingClientRect()).filter((r) => r.width && (r.width < 44 || r.height < 44)).length }));
  ok(g.sw <= g.cw, name + ' : pas de défilement horizontal'); ok(g.small === 0, name + ' : cibles tactiles ≥ 44 px (' + g.small + ' trop petites)');
}
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [vn, vp] of [['portrait', { width: 768, height: 1024 }], ['paysage', { width: 1024, height: 768 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await p.goto(INDEX_URL); await p.waitForTimeout(300);
    await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
    // Station
    let c = await start(p, 'station', 'add');
    ok(await p.$('.mt-tank') !== null && (await p.textContent('.scene-text')).includes(`${c.a} L`), vn + ' station : réservoir et énoncé');
    await p.click('.mt-keys .plus >> nth=0');
    ok((await p.textContent('.mt-level')).includes(`${c.a + 1} L`), 'pompe d’essai : +1');
    await geo(p, vn + ' station'); if (vn === 'portrait') await p.screenshot({ path: 'sc-station.png' });
    for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok');
    await p.waitForSelector('#feedback.ok'); ok(true, vn + ' station : bonne réponse');
    await p.waitForTimeout(1500);
    // Péage (soustraction : monnaie à rendre)
    c = await start(p, 'peage', 'sub');
    ok((await p.textContent('.scene-text')).includes('monnaie'), vn + ' péage : monnaie à rendre');
    const pay = async (n) => { for (const v of [10, 5, 2, 1]) while (n >= v) { await p.click(`.tp-src[aria-label="Prendre ${v} euros"]`); n -= v; } };
    await pay(c.result + 3); await p.click('.scene-go'); await p.waitForTimeout(150);
    ok(await p.evaluate(() => document.querySelector('#hint').hidden === false), vn + ' péage : aide après erreur');
    await p.waitForTimeout(700);
    await geo(p, vn + ' péage'); if (vn === 'portrait') await p.screenshot({ path: 'sc-peage.png' });
    await pay(c.result); await p.click('.scene-go'); await p.waitForSelector('#feedback.ok'); ok(true, vn + ' péage : bonne monnaie');
    await p.waitForTimeout(1500);
    // Parking
    c = await start(p, 'parking', 'add');
    ok(await p.$(`.pk-spot[data-v="${c.a}"] .pk-car`) !== null, vn + ' parking : la voiture est à la place ' + c.a);
    await p.click(`.pk-spot[data-v="${c.result}"]`);
    ok(await p.$(`.pk-spot[data-v="${c.result}"] .pk-car`) !== null && await p.$(`.pk-spot[data-v="${c.a}"] .pk-car`) === null, vn + ' parking : la voiture se déplace');
    await geo(p, vn + ' parking'); if (vn === 'portrait') await p.screenshot({ path: 'sc-parking.png' });
    await p.click('.scene-go'); await p.waitForSelector('#feedback.ok'); ok(true, vn + ' parking : bonne place');
    const s = await sk(p); ok(s.tracks.add.win.length >= 1, vn + ' : réussites enregistrées dans le parcours');
    await p.context().close();
  }
  ok(errs.length === 0, 'aucune erreur JS ' + errs.slice(0, 2));
  console.log('FAILS', fails); await b.close(); process.exit(fails ? 1 : 0);
})();
