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
  p.setDefaultTimeout(45000);
  p.on('pageerror', (e) => {
    issues.push(e.message);
    console.error(e.stack.slice(0, 400));
  });
  p.on('response', (r) => {
    if (r.status() >= 400) issues.push(r.url());
  });
  const click = (s) => p.locator(s).first().click();
  const shot = async (n) => {
    if (process.env.SHOTS) await p.screenshot({ path: process.env.SHOTS + '/' + n + '.jpg', quality: 90 });
  };
  const stats = () => p.evaluate(() => ({ ...document.querySelector('#air-sky').dataset }));
  const press = (id) => p.evaluate((id) => document.getElementById('air-' + id).click(), id);
  try {
    await p.goto(base);
    await p.evaluate(() => (ERM.App.skills().focus = 'add'));
    await click('#btn-free');
    await click('#btn-world');
    await p.waitForSelector('#air-go');
    await shot('carte');
    await p.evaluate(() => {
      for (const id of ['go', 'pause']) document.getElementById('air-' + id).click();
    });
    await shot('piste');
    for (const [name, max] of [
      ['low', 15],
      ['ultra', 35],
      ['high', 25],
    ]) {
      await p.selectOption('#air-quality', name);
      const info = await stats();
      assert.equal(info.mode, name);
      assert(+info.calls <= max);
      console.log('Piste', info);
    }
    await press('pause');
    await press('skip');
    await p.waitForSelector('#screen-game');
    await shot('defi');
    const q = await p.evaluate(() => ERM.App.current());
    for (const [name, max] of [
      ['low', 15],
      ['high', 25],
      ['ultra', 35],
    ]) {
      await p.selectOption('#air-quality', name);
      const info = await stats();
      console.log('Vol', info);
      assert.equal(info.mode, name);
      assert(+info.calls <= max);
      assert.deepEqual(await p.evaluate(() => ERM.App.current()), q);
    }
    await p.setViewportSize({ width: 412, height: 915 });
    await shot('defi-mobile');
    await p.setViewportSize({ width: 915, height: 412 });
    await shot('paysage');
    await p.setViewportSize({ width: 1440, height: 900 });
    await p.selectOption('#air-quality', 'low');
    for (let i = 0; i < 3; i++) {
      if (i) await press('skip');
      await p.waitForSelector('#screen-game');
      await typeAnswer(p, await p.evaluate(() => ERM.App.current()), false);
      await p.waitForSelector('#air-skip');
      if (!i) {
        await press('pause');
        await shot('croisiere');
        await press('pause');
      }
    }
    await press('skip');
    await p.waitForSelector('#air-continue');
    await shot('arrivee');
    await click('#air-continue');
    await p.waitForSelector('#air-go');
    await p.evaluate(() => {
      for (const id of ['go', 'pause']) document.getElementById('air-' + id).click();
    });
    await p.evaluate(() =>
      document
        .querySelector('#air-sky')
        .getContext('webgl2')
        .getExtension('WEBGL_lose_context')
        .loseContext(),
    );
    await p.waitForSelector('#air-sky[data-mode="2d"]');
    await press('pause');
    await press('skip');
    await p.waitForSelector('#screen-game');
    await press('home');
    assert.equal(await p.locator('#screen-air *').count(), 0);
    assert.deepEqual(issues, []);
    console.log('Vol intégré 3D, reprise 2D et nettoyage OK');
  } finally {
    await b.close();
  }
})();
