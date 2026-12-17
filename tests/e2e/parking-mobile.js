'use strict';
// Contrôle tactile des deux exercices pendant un arrêt 3D, sans défilement automatique de Playwright.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader'] });
  try {
    const page = await browser.newPage({ isMobile: true, hasTouch: true, viewport: { width: 384, height: 768 } });
    const errors = [];
    page.on('pageerror', e => errors.push(e.message));
    await page.goto(process.env.TEST_URL || 'http://localhost:3000/');
    await page.evaluate(() => ERM.App.enterFree('europe'));
    const client = await page.context().newCDPSession(page);
    async function swipeUp() {
      const box = await page.locator('#screen-game').boundingBox();
      const touch = (type, y) => client.send('Input.dispatchTouchEvent', {
        type, touchPoints: y ? [{ x: box.x + box.width / 2, y }] : []
      });
      await touch('touchStart', box.y + box.height - 20);
      for (let i = 1; i <= 6; i++) await touch('touchMove', box.y + box.height - 20 - i * (box.height - 40) / 6);
      await touch('touchEnd');
    }
    const tap = async locator => {
      const box = await locator.boundingBox();
      const x = box.x + box.width / 2, y = box.y + box.height / 2;
      assert(await locator.evaluate((e, pt) => e.contains(document.elementFromPoint(...pt)), [x, y]), 'commande accessible au doigt');
      await page.touchscreen.tap(x, y);
    };
    for (const [width, height] of [[320, 568], [640, 320], [384, 768], [854, 384]]) {
      await page.setViewportSize({ width, height });
      for (const q of [0, 1]) {
        await page.evaluate(q => {
          const app = ERM.App;
          app.skills().focus = 'add';
          app.state().fuel = 100;
          Object.assign(app.world(), { current: 'strasbourg', leg: { from: 'strasbourg', to: 'zurich', q, game: 'parking' } });
          app.startLeg();
          document.querySelector('#travel-skip').click();
        }, q);
        await page.waitForSelector('.at-stop .stage-parking');
        await page.waitForTimeout(350);
        if (width === 384) {
          await page.setViewportSize({ width: height, height: width });
          await page.waitForTimeout(250);
          await page.setViewportSize({ width, height });
          await page.waitForTimeout(250);
        }
        const answer = await page.evaluate(() => ERM.App.current().answer);
        const panel = page.locator('#screen-game');
        const max = await panel.evaluate(e => {
          if (e.scrollWidth > e.clientWidth + 1 || e.getBoundingClientRect().bottom > innerHeight + 1) throw Error('panneau hors écran');
          return e.scrollHeight - e.clientHeight;
        });
        if (max > 1) {
          await swipeUp();
          await page.waitForFunction(() => {
            const e = document.querySelector('#screen-game');
            return e.scrollTop + e.clientHeight >= e.scrollHeight - 1;
          });
        }
        if (q) {
          assert(await page.locator('.pk-side .kp-display').evaluate(e =>
            e.getBoundingClientRect().top >= document.querySelector('#screen-game').getBoundingClientRect().top - 1
          ), 'réponse lisible en même temps que la validation');
          for (const digit of String(answer)) await tap(page.locator('.kp-key.num:text-is("' + digit + '")'));
          await tap(page.locator('.kp-key.ok'));
        } else {
          await tap(page.locator('.pk-spot[data-v="' + answer + '"]'));
          await tap(page.locator('.scene-go'));
        }
        await page.waitForSelector('#feedback.ok');
        assert.equal(await page.evaluate(() => ERM.App.world().leg.q), q + 1);
        console.log(width, height, q ? 'comptage' : 'place', 'défilement', max, 'px OK');
      }
    }
    assert.deepEqual(errors, []);
  } finally { await browser.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
