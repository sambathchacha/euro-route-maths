'use strict';
// Serveur statique local, sans dépendance à Internet, profil navigateur jetable.
const assert = require('node:assert/strict');
const { chromium } = require('playwright');

(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await b.newPage({ viewport: { width: 512, height: 288 } });
    p.setDefaultTimeout(90000);
    const errors = [], files = [];
    const url = process.env.TEST_URL || 'http://localhost:3000/';
    await p.route('**/*', r => new URL(r.request().url()).origin === new URL(url).origin ? r.continue() : r.abort());
    p.on('pageerror', e => errors.push(e.message));
    p.on('response', r => {
      if (r.status() >= 400) errors.push(r.url());
      if (/models\/trafic\/.*\.glb$/.test(r.url())) files.push(r.url());
    });
    await p.goto(url);
    await p.evaluate(() => {
      ERM.App.enterFree('europe');
      const gl = document.querySelector('#travel-canvas').getContext('webgl2', { antialias: true });
      const storage = gl.texStorage2D.bind(gl);
      window.uploads = [];
      gl.texStorage2D = (...a) => {
        if ([320,384,480].includes(a[3])) uploads.push(a[3]);
        storage(...a);
      };
      localStorage.setItem(TravelWorld.graphics.key, 'ultra');
      const track = ERM.TravelUI.track;
      ERM.TravelUI.track = (world, ...rest) => {
        window.observed = world;
        track(world, ...rest);
      };
      Object.assign(ERM.App.world(), { current: 'marseille', leg: { from: 'marseille', to: 'nice', q: 0, game: 'route' } });
      ERM.App.startLeg();
      ERM.Travel.pause();
    });
    for (const [level, limit] of [['ultra',480], ['low',320], ['high',384], ['low',320]]) {
      if (level !== 'ultra') {
        const old = await p.evaluate(level => {
          const previous = observed;
          uploads.length = 0;
          localStorage.setItem(TravelWorld.graphics.key, level);
          ERM.Travel.regraphics();
          return previous.snapshot().state;
        }, level);
        assert.equal(old, 'disposed');
      }
      await p.waitForFunction(level => observed.snapshot().v7?.profile === level && observed.snapshot().urban?.lots > 0, level);
      await p.waitForLoadState('networkidle');
      const [state, sizes] = await p.evaluate(() => [observed.snapshot().state, uploads]);
      assert.equal(state, 'paused');
      assert.equal(Math.max(...sizes), limit, level);
      assert.equal(files.length, 6);
      assert.equal(new Set(files).size, 6);
      console.log(level, limit, 'px, 6 GLB, ville chargée en pause');
    }
    assert.deepEqual(errors, []);
  } finally { await b.close(); }
})().catch(e => { console.error(e); process.exitCode = 1; });
