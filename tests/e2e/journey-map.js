'use strict';
const { chromium } = require('playwright');
const assert = require('node:assert/strict');
const { typeAnswer, service } = require('./helpers');

(async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--disable-webgl'] });
  try {
    const errors = [];
    for (const mode of ['free', 'story', 'creative']) {
      const p = await browser.newPage({
        ignoreHTTPSErrors: !!process.env.PROXY_TEST,
        hasTouch: true,
        viewport: { width: 390, height: 844 },
      });
      p.setDefaultTimeout(7500);
      p.on('pageerror', (e) => errors.push(e.message));
      await p.goto(process.env.TEST_URL || 'http://localhost:3000/');
      for (const [map, from, to, ch] of [
        ['alsace', 'sxb-centre', 'sxb-gare', 1],
        ['france', 'paris', 'reims', 3],
        ['europe', 'stockholm', 'oslo', 4],
      ]) {
        if (mode === 'creative') {
          await p.evaluate(() => ERM.App.renderWelcome());
          await p.click('#btn-creative');
          await p.click('[data-map="' + map + '"]');
        }
        await p.evaluate(
          ([mode, map, from, ch]) => {
            const a = ERM.App;
            if (mode === 'story') {
              Object.assign(a.state(), { stars: 100, chapter: 4, storyStarted: true });
              a.enterStory(ch);
            } else if (mode === 'free') a.enterFree(map);
            a.state().fuel = 100;
            a.skills().focus = 'add';
            Object.assign(a.world(), { current: from, leg: null });
            a.renderMap();
            ERM.Progress.pickGame = () => 'route';
          },
          [mode, map, from, ch],
        );
        const check = async (selector) => {
          const svg = p.locator(selector + ' svg.map');
          await svg.waitFor();
          assert((await svg.locator('.terrain').getAttribute('href')).endsWith('/maps/' + map + '.webp'));
          assert.equal(await svg.locator('.land,.countries').count(), 0);
          assert.equal(await p.evaluate(() => ERM.App.isCreative()), mode === 'creative');
        };
        await check('#map');
        await p.selectOption('.atlas-select', to);
        if (mode === 'creative' && map === 'europe') {
          await p.tap('#atlas-tools button:first-child');
          const frame = await p.getAttribute('#map svg.map', 'viewBox');
          await p.click('#btn-garage');
          await p.click('.veh-card[data-vehicle="citadine"]');
          await p.click('#equip');
          await p.click('#garage-close');
          assert.equal(await p.getAttribute('#map svg.map', 'viewBox'), frame);
          assert.equal(await p.inputValue('.atlas-select'), to);
        }
        await p.tap('.atlas-go');
        await check('#leg-map');
        assert.equal(await p.locator('#leg-map .city-label').count(), 2);
        const zoom = () => p.getAttribute('#leg-map svg.map', 'viewBox');
        const start = await zoom();
        if (mode === 'free' && map === 'europe') {
          const { x, y, width, height } = await p.locator('#leg-map').boundingBox();
          const cdp = await p.context().newCDPSession(p);
          const touch = (type, ...xs) =>
            cdp.send('Input.dispatchTouchEvent', {
              type,
              touchPoints: xs.map((offset, id) => ({ id, x: x + width / 2 + offset, y: y + height / 2 })),
            });
          await touch('touchStart', -40, 40);
          await touch('touchMove', -60, 60);
          await touch('touchEnd');
          const pinched = await zoom();
          assert.notEqual(pinched, start);
          await touch('touchStart', 0);
          await touch('touchMove', 24);
          await touch('touchEnd');
          assert.notEqual(await zoom(), pinched);
          await p.dblclick('#leg-map');
          assert.equal(await zoom(), start);
        }
        await p.hover('#leg-map');
        await p.mouse.wheel(0, -110);
        await p.waitForTimeout(150);
        const enlarged = await zoom();
        assert.notEqual(enlarged, start);
        await p.click('#btn-garage');
        if (mode === 'creative' && map === 'france') {
          await p.click('.veh-card[data-vehicle="course"]');
          await p.click('#equip');
        }
        await p.click('#garage-close');
        await check('#leg-map');
        assert.equal(await zoom(), enlarged);
        if (mode === 'free' && map === 'europe') {
          const car = () => p.getAttribute('#leg-map .map-car', 'transform');
          const before = await car();
          await typeAnswer(p, await p.evaluate(() => ERM.App.current()));
          await p.waitForSelector('#feedback.ok');
          await p.waitForTimeout(450);
          assert.notEqual(await car(), before);
          await p.waitForFunction(
            () => ERM.App.world().leg.q === 1 && !document.querySelector('#feedback.ok'),
          );
          await check('#leg-map');
          assert.equal(await zoom(), enlarged);
          await p.reload();
          await p.evaluate(() => ERM.App.enterFree('europe'));
          await check('#map');
          assert.equal(await p.evaluate(() => ERM.App.world().leg.q), 1);
          await p.evaluate(() => {
            ERM.Progress.pickGame = () => 'route';
            ERM.App.skills().focus = 'add';
          });
          await p.tap('#btn-continue');
          await check('#leg-map');
          for (let i = 0; i < 5; i++) {
            await service(p);
            if (await p.isVisible('#arrival')) break;
            await p.waitForFunction(
              () => !document.querySelector('#feedback.ok') || !document.querySelector('#arrival').hidden,
            );
            if (await p.isVisible('#arrival')) break;
            await check('#leg-map');
            await typeAnswer(p, await p.evaluate(() => ERM.App.current()));
            await p.waitForSelector('#feedback.ok');
          }
        } else
          await p.evaluate(() => {
            const a = ERM.App;
            a.state().fuel = 100;
            a.world().leg.q = 3;
            a.startLeg();
          });
        await p.click('#btn-next-dest');
        await check('#map');
        assert.equal(await p.evaluate(() => ERM.App.world().current), to);
        assert.deepEqual(errors, []);
        console.log(mode, map, 'OK');
      }
      await p.close();
    }
  } finally {
    await browser.close();
  }
})();
