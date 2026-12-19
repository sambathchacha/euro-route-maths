'use strict';
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const path = require('node:path');
const { pathToFileURL } = require('node:url');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--disable-webgl'] });
  try {
    const p = await b.newPage({ viewport: { width: 1024, height: 768 } });
    p.setDefaultTimeout(9000);
    const errors = [];
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('requestfailed', (r) => {
      if (r.url().includes('world.js')) errors.push(r.url());
    });
    p.on('response', (r) => {
      if (r.status() >= 400) errors.push(r.url());
    });
    await p.goto(
      process.env.OFFLINE_URL ||
        process.env.TEST_URL ||
        pathToFileURL(path.resolve(__dirname, '../../index.html')).href,
    );
    await p.click('#btn-free');
    await p.click('[data-map="europe"]');
    await p.click('.city-btn[data-city="paris"]');
    await p.click('#air-link');
    await p.waitForSelector('#air-from');
    assert.match(await p.innerText('#air-from'), /Paris/);
    await p.click('#air-to');
    assert.equal(await p.locator('#air-results button').count(), 195);
    await p.selectOption('#air-region', 'Océanie');
    await p.fill('#air-search', 'Suva');
    await p.click('[data-id="air-FJ"]');
    await p.click('#air-plus');
    await p.click('#air-minus');
    await p.click('#air-fit');
    await p.click('#air-go');
    await p.waitForSelector('#air-sky[data-mode="2d"]');
    await p.click('#air-skip');
    await p.waitForSelector('#screen-game');
    await p.reload();
    await p.click('#btn-free');
    await p.click('#btn-world');
    await p.click('#air-go');
    await p.waitForSelector('#screen-game');
    assert.equal(await p.evaluate(() => ERM.App.state().airTravel.leg.t), 0.25);
    assert.deepEqual(errors, []);
    console.log('Paris, 195 entrées, Océanie, Suva, WebGL indisponible et défi dû après rechargement OK');
  } finally {
    await b.close();
  }
})();
