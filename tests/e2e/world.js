'use strict';
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { typeAnswer } = require('./helpers');
const base = process.env.TEST_URL || 'http://localhost:3000/';
(async () => {
  const b = await chromium.launch({
    executablePath: process.env.CHROMIUM,
    args: ['--enable-unsafe-swiftshader'],
  });
  const p = await b.newPage({ viewport: { width: 1440, height: 900 } });
  const issues = [];
  p.setDefaultTimeout(36000);
  p.on('pageerror', (e) => {
    issues.push(e.message);
    console.error(e.stack.slice(0, 400));
  });
  p.on('response', (r) => {
    if (r.status() >= 400) issues.push(r.url());
  });
  const click = (s) => p.locator(s).first().click();
  const key = process.env.DEMO ? 'euroRouteMathsDemo.v1' : 'euroRouteMaths.v1';
  const save = (ext = '') => p.evaluate((k) => JSON.parse(localStorage[k] || 'null'), key + ext);
  const shot = async (n) => {
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/' + n + '.jpg', quality: 90 });
  };
  const open = async (mode = 'free') => {
    await click('#btn-' + mode);
    await click(mode === 'balade' ? '#balade-air' : '#btn-world');
    await p.waitForSelector('#air-go');
  };
  const skip = () => click('#air-skip');
  const choose = async (field, code, text = '') => {
    await click('#air-' + field);
    if (text) await p.fill('#air-search', text);
    await click('[data-id="air-' + code + '"]');
  };
  const current = () => p.evaluate(() => ERM.App.current());
  const start = () => click('#air-go');
  const question = async (i, error = false) => {
    await skip();
    await p.waitForSelector('#screen-game');
    const q = await current();
    assert.equal((await save()).airTravel.leg.t, (i + 1) / 4);
    if (error) {
      await click('#btn-listen');
      await typeAnswer(p, q, true);
      await click('#manip-btn');
      assert.equal(await p.getAttribute('#manip-btn', 'aria-expanded'), 'true');
      await click('#manip-btn');
      await p.selectOption('#air-quality', 'low');
      assert.deepEqual(await current(), q);
      await p.waitForTimeout(500);
    }
    await typeAnswer(p, q, false);
    await p.waitForFunction((i) => ERM.App.state().airTravel.leg.q === i + 1, i);
    assert.equal((await save()).airTravel.leg.q, i + 1);
  };
  try {
    await p.goto(base + '?world=off&v7=off');
    await click('#btn-free');
    assert.equal(await p.locator('#btn-world').count(), 0);
    assert(!(await p.evaluate(() => !!ERM.Air)));
    await p.goto(base + '?v7=off');
    await p.evaluate(() => (ERM.App.skills().focus = 'add'));
    await click('#btn-free');
    await click('[data-map="europe"]');
    await click('.city-btn[data-city="strasbourg"]');
    await p.selectOption('.atlas-select', 'zurich');
    await click('.atlas-go');
    await p.evaluate(() => document.querySelector('#btn-welcome').click());
    const before = await save();
    assert(before.worlds.free.europe.leg);
    await open();
    await choose('to', 'KH', 'CAMBODGE');
    await shot('carte');
    await start();
    assert.equal(await p.getAttribute('#air-sky', 'data-mode'), '2d');
    await click('#air-pause');
    const elapsed = () => p.evaluate(() => ERM.App.state().airTravel.leg.elapsed);
    const t = await elapsed();
    await p.waitForTimeout(150);
    assert.equal(await elapsed(), t);
    await click('#air-pause');
    await question(0, true);
    await question(1);
    await p.reload();
    await open();
    await start();
    await question(2);
    await skip();
    await p.waitForSelector('#air-continue');
    const after = await save();
    assert.equal(after.airTravel.current, 'air-KH');
    assert.equal(after.stars, before.stars + 5);
    assert.equal(before.fuel, after.fuel);
    assert.deepEqual(after.worlds, before.worlds);
    console.log('Paris → Phnom Penh, erreur, aide, audio, pause, reprise après 2, route préservée');
    await click('#air-continue');
    await start();
    await p.selectOption('#air-speed', '10');
    for (let i = 0; i < 3; i++) await question(i);
    await skip();
    await click('#air-continue');
    await click('#air-back');
    await p.waitForSelector('.atlas-go');
    assert.deepEqual((await save()).worlds, before.worlds);
    await p.reload();
    await open();
    await click('#air-album');
    assert.equal(await p.locator('#air-results button').count(), 2);
    await click('#air-close');
    await click('#air-home');
    const normal = await save();
    await open('creative');
    await start();
    await skip();
    assert.equal((await save('.creative')).airTravel.leg.phase, 'exercise');
    await click('#air-home');
    assert.deepEqual(await save(), normal);
    console.log('Tokyo ×10, album, Créatif isolé');
    await p.setViewportSize({ width: 412, height: 915 });
    await open('balade');
    await shot('mobile');
    await click('#air-fold');
    await click('#air-fold');
    for (const [a, d] of [
      ['FJ', 'WS'],
      ['WS', 'FJ'],
      ['IT', 'VA'],
    ]) {
      await choose('from', a);
      await choose('to', d);
      await start();
      await skip();
      await click('#air-continue');
    }
    await p.setViewportSize({ width: 915, height: 412 });
    for (let i = 0; i < 7; i++) {
      await p
        .locator('.air-hangar button')
        .nth(i % 4)
        .click();
      await start();
      await skip();
      await click('#air-continue');
    }
    await click('#air-home');
    assert.deepEqual(await save(), normal);
    assert.equal(await p.locator('#screen-air *').count(), 0);
    console.log('Suva ↔ Apia, Rome → Vatican, 10 balades sans écriture, portrait et paysage');
    assert.deepEqual(issues, []);
  } catch (e) {
    await p.screenshot({ path: '/tmp/world-failure.jpg' });
    throw e;
  } finally {
    await b.close();
  }
})();
