'use strict';
// Perte totale du réseau entre le chargement du jeu et le premier trajet 3D.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await b.newPage({ viewport: { width: 360, height: 740 }, hasTouch: true });
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(process.env.TEST_URL || 'http://localhost:3000/');
    await p.context().setOffline(true);
    await p.evaluate(() => {
      const app = ERM.App;
      app.enterFree('europe');
      app.state().fuel = 23;
      app.skills().focus = 'add';
      Object.assign(app.world(), { current: 'londres', leg: { from: 'londres', to: 'dublin', q: 0, game: 'route' } });
      const track = ERM.TravelUI.track;
      ERM.TravelUI.track = (world, ...rest) => {
        window.snap = () => world.snapshot();
        track(world, ...rest);
      };
      app.startLeg();
      ERM.Travel.pause();
    });
    await p.waitForFunction(() => window.snap?.().v7?.failed);
    assert(await p.evaluate(() => snap().offset < 0 && snap().state === 'paused'));
    await p.setViewportSize({ width: 740, height: 360 });
    await p.evaluate(() => document.getElementById('travel-skip').click());
    await p.waitForSelector('.fuel-validate');
    assert(await p.evaluate(() => snap().offset < -6 && snap().state === 'stopped'));
    assert.equal(await p.textContent('#travel-percent'), '15 %');
    assert.equal(await p.evaluate(() => ERM.App.world().leg.q), 0);
    assert.deepEqual(errors, []);
    console.log('Londres → Dublin hors connexion après ouverture, repli 3D à gauche et pompe après rotation OK');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
