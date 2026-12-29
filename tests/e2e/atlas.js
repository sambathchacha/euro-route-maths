const { chromium } = require('playwright'),
  assert = require('node:assert/strict');
(async () => {
  let b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--disable-webgl'] });
  try {
    let p = await b.newPage({ ignoreHTTPSErrors: !!process.env.PROXY_TEST, hasTouch: true });
    const errors = [];
    p.on('pageerror', (err) => errors.push(err.message));
    await p.goto(process.env.TEST_URL || 'http://localhost:3000/');
    for (let [width, height] of [
      [320, 568],
      [568, 320],
      [390, 844],
      [844, 390],
      [1366, 768],
      [768, 1024],
      [1024, 768],
    ]) {
      await p.setViewportSize({ width, height });
      for (const id of ['alsace', 'france', 'europe']) {
        const result = await p.evaluate(async (id) => {
          const a = ERM.App;
          a.enterFree(id);
          a.world().current = id === 'alsace' ? 'sxb-centre' : 'strasbourg';
          a.renderMap();
          const next = () => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
          await next();
          const rect = (e) => e.getBoundingClientRect(),
            q = (s) => document.querySelector(s),
            box = rect(q('#map')),
            missing = [],
            outside = [],
            hits = [];
          const towns = [...document.querySelectorAll('#map .town')],
            names = towns.map((t) => t.querySelector('text'));
          const active =
            q('.route-lit.picked')?.dataset.target === q('.atlas-select').value &&
            document.querySelectorAll('.route-lit.picked').length === 1;
          const visible = names.map(rect).filter((r) => r.width);
          for (const [i, r] of visible.entries())
            for (const other of visible.slice(i + 1))
              if (
                r.right > other.left &&
                r.left < other.right &&
                r.bottom > other.top &&
                r.top < other.bottom
              )
                hits.push(i);
          for (const t of towns) {
            const el = t.querySelector('text'),
              dot = t.querySelector('circle:not(.start-ring)'),
              r = rect(dot);
            if (r.left < box.left || r.right > box.right || r.top < box.top || r.bottom > box.bottom)
              outside.push(t.dataset.id);
            if (!rect(el).width) {
              const target =
                q('.city-btn[data-city="' + t.dataset.id + '"],.pc-btn[data-city="' + t.dataset.id + '"]') ||
                dot;
              target.dispatchEvent(new Event('focus'));
              await next();
              if (!rect(el).width) missing.push(t.dataset.id);
            }
          }
          return {
            active,
            missing,
            outside,
            hits,
            logo: rect(q('.shield-a')).right > rect(q('#btn-welcome')).left,
            cta: rect(q('.atlas-go')).bottom > innerHeight,
          };
        }, id);
        assert.deepEqual(
          result,
          { active: true, missing: [], outside: [], hits: [], logo: false, cta: false },
          width + ' ' + id,
        );
        assert.deepEqual(errors, []);
        console.log(width, id, 'OK');
      }
    }
  } finally {
    await b.close();
  }
})();
