'use strict';
// Serve the repository over HTTP, then run node tests/e2e/travel.js
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
const { typeAnswer } = require('./helpers');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await b.newPage({ ignoreHTTPSErrors: !!process.env.PROXY_TEST, viewport: { width: 640, height: 480 } });
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    p.on('console', m => { if (/INVALID_OPERATION/.test(m.text())) errors.push(m.text()); });
    await p.route(/wikipedia\.org/, r => r.fulfill({ json: {} }));
    await p.addInitScript(() => document.addEventListener('DOMContentLoaded', () => { ERM.Progress.pickGame = () => 'route'; }));
    await p.goto(process.env.TEST_URL || 'http://localhost:3000/');
    const click = selector => p.locator(selector).first().click();
    const skip = () => p.evaluate(() => document.getElementById('travel-skip').click());
    const saved = () => p.evaluate(() => JSON.parse(localStorage.getItem(location.pathname.startsWith('/euro-route-maths-demo/') ? 'euroRouteMathsDemo.v1' : 'euroRouteMaths.v1')));
    const drive = () => p.waitForSelector('#travel-skip');
    const europe = async () => { await click('#btn-free'); await click('.free-card[data-map="europe"]'); };
    await p.evaluate(() => { ERM.App.skills().focus = 'add'; });
    await europe();
    await click('.city-btn[data-city="strasbourg"]');
    await p.selectOption('.atlas-select','zurich'); await click('.atlas-go');
    await drive();
    assert(await p.evaluate(() => !!document.querySelector('#travel-canvas').getContext('webgl2')));
    assert(await p.evaluate(() => {
      const rect = document.querySelector('#travel-canvas').getBoundingClientRect();
      return rect.width === innerWidth && rect.height === innerHeight &&
        document.querySelector('#travel-km').textContent.includes('km') &&
        document.querySelector('#travel-tank').value > 0;
    }));
    await click('#btn-garage');
    await click('#garage-close');
    console.log('Départ 3D et garage');
    const prompts = new Set();
    for (let i = 0; i < 3; i++) {
      // Lors du chargement des vignettes du garage, le premier arrêt peut déjà être atteint.
      if (i > 0) { await drive(); await skip(); }
      await p.waitForSelector('.keypad');
      assert(await p.isVisible('#travel-canvas'));
      assert(await p.isHidden('#travel-skip'));
      await p.waitForFunction(value => document.querySelector('#travel-progress').value === value, (i + 1) / 4);
      const q = await p.evaluate(() => ERM.App.current());
      assert.equal(q.track, 'add');
      assert(!prompts.has(q.prompt));
      prompts.add(q.prompt);
      if (!i) {
        await typeAnswer(p, q, true);
        await p.waitForTimeout(600);
        assert.equal((await saved()).stars, 0);
        assert(await p.isVisible('#screen-game'));
      }
      await typeAnswer(p, q);
      await p.keyboard.press('Enter');
      const s = await saved();
      assert.equal(s.stars, i + 1);
      assert.equal(s.worlds.free.europe.leg.q, i + 1);
      assert.deepEqual(s.skills.tracks.add.win, ['H','F','F'].slice(0,i + 1));
      if (!i) {
        await p.reload();
        prompts.clear(); // Historique volontairement limité à la séance.
        await europe();
        await click('#btn-continue');
      }
      console.log('Étape', i+1, q.prompt);
    }
    await drive();
    await skip();
    await p.waitForSelector('.fuel-validate');
    assert.equal((await saved()).stars, 3);
    assert.equal((await saved()).fuel, 15);
    await click('.pump-keys .five');
    await click('.pump-keys .plus');
    await click('.pump-keys .plus');
    await click('.fuel-validate');
    assert.equal((await saved()).fuel, 50);
    await drive();
    await skip();
    await p.waitForSelector('#arrival-title');
    const s = await saved();
    assert.equal(s.stars, 5);
    assert(Math.abs(s.fuel-43.98)<.001);
    assert.equal(s.trips, 1);
    assert.equal(s.worlds.free.europe.current, 'zurich');
    assert.equal(s.worlds.free.europe.leg, null);
    await p.reload();
    await europe();
    await p.evaluate(() => {
      const sk = ERM.App.skills();
      sk.focus = 'prob';
      sk.tracks.prob.pos = 3;
    });
    await p.selectOption('.atlas-select','strasbourg'); await click('.atlas-go');
    await drive();
    await skip();
    await p.waitForSelector('.problem-go');
    const problem = await p.evaluate(() => ERM.App.current());
    assert.equal(problem.pos, 3);
    // Soumettre seulement la démarche, sans saisir le résultat.
    await typeAnswer(p, { ...problem, pos: 0 });
    await p.waitForSelector('.keypad');
    await p.waitForTimeout(1500);
    assert(await p.isVisible('#screen-game'));
    assert.equal((await saved()).worlds.free.europe.leg.q, 0);
    assert.deepEqual((await saved()).skills.tracks.prob.win, ['F']);
    await typeAnswer(p, { ...problem, kind: 'arith' });
    await drive();
    await click('#btn-welcome');
    await p.evaluate(() => { ERM.App.skills().focus = 'add'; });
    await click('#btn-free'); await click('.free-card[data-map="france"]');
    await click('.city-btn[data-city="nice"]');
    await p.selectOption('.atlas-select','marseille'); await click('.atlas-go');
    await drive();
    assert.match(await p.textContent('#travel-title'), /Nice.*Marseille/);
    await p.evaluate(() => document.querySelector('#travel-canvas').getContext('webgl2').getExtension('WEBGL_lose_context').loseContext());
    // La réserve est commune aux cartes. La perte du contexte ne saute pas la pompe.
    await p.waitForSelector('.fuel-validate');
    assert.equal((await saved()).fuel, 15);
    await click('.pump-keys .five');
    await click('.pump-keys .plus');
    await click('.pump-keys .plus');
    await click('.fuel-validate');
    await p.waitForSelector('.keypad');
    assert(await p.isHidden('#travel-canvas'));
    assert.equal((await saved()).stars, 6);
    assert.equal((await saved()).worlds.free.europe.leg.q, 1);
    assert.deepEqual(errors, []);
    console.log('Arrivée, changement de carte, perte de contexte OK');
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
