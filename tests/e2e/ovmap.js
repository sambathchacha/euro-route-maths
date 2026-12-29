const { INDEX_URL } = require('./helpers');
const { chromium, devices } = require('playwright');
const MAPID = process.argv[2] || 'europe', MOB = process.argv[3] === 'mobile';
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext(MOB ? devices['iPhone 13'] : { viewport: { width: 1100, height: 900 } }); const p = await ctx.newPage();
  const errs = []; p.on('pageerror', e => errs.push(e.message)); p.on('console', m => m.type()==='error' && errs.push(m.text()));
  await p.goto(INDEX_URL); await p.click('#btn-free'); await p.click(`.free-card[data-map="${MAPID}"]`);
  const check = () => {
    const R = (e) => { const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
    const items = [...document.querySelectorAll('#map text.city-label')].map((e) => ({ n: e.textContent, ...R(e) }))
      .concat([...document.querySelectorAll('#map rect[fill="#d0021b"]')].map((e) => ({ n: 'shield ' + e.nextSibling.textContent, ...R(e) })));
    const obs = [...document.querySelectorAll('#map circle[stroke="#1d3557"]')].map((e) => ({ n: 'dot', ...R(e) }))
      .concat([...document.querySelectorAll('#map circle[fill="#2a9d8f"]')].map((e) => ({ n: 'check', ...R(e) })))
      .concat([...document.querySelectorAll('#map .start-ring')].map((e) => ({ n: 'ring', ...R(e) }))).concat([...document.querySelectorAll('#map .map-car')].map((e) => ({ n: 'car', ...R(e) })));
    const ov = (a, b) => a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
    const out = [];
    items.forEach((a, i) => items.slice(i + 1).forEach((c) => ov(a, c) && out.push(a.n + '/' + c.n)));
    items.forEach((a) => obs.forEach((o) => ov(a, o) && out.push(a.n + '/' + o.n)));
    const mapBox = document.querySelector('#map svg').getBoundingClientRect();
    // L’atlas masque les noms secondaires sans place. Un élément sans boîte ne déborde pas.
    items.forEach((a) => { if (!a.r && !a.b) return; if (a.l < mapBox.left - 1 || a.r > mapBox.right + 1 || a.t < mapBox.top - 1 || a.b > mapBox.bottom + 1) out.push(a.n + ' cut'); });
    return out;
  };
  const bad = [];
  const ids = await p.evaluate((m) => ERM.Data.MAPS[m].cities.map((c) => c.id), MAPID); const NC = ids.length;
  for (const all of [false, true]) {
    let r = await p.evaluate(async ([all, fn, m]) => { const M = ERM.Data.MAPS[m]; const S = ERM.App.state(); S.current = null; S.leg = null; S.visited = all ? M.cities.map((c) => c.id) : []; ERM.App.renderMap(); await new Promise(requestAnimationFrame); return { r: eval('(' + fn + ')')(), n: document.querySelectorAll('#map text.city-label').length }; }, [all, check.toString(), MAPID]);
    if (r.r.length || (!MOB && r.n !== NC)) bad.push(`start ${all}: ${r.n} labels ${r.r.join(', ')}`);
    for (const id of ids) {
      r = await p.evaluate(async ([id, all, fn, m]) => { const M = ERM.Data.MAPS[m]; const S = ERM.App.state(); S.current = id; S.leg = null; S.visited = all ? M.cities.map((c) => c.id) : [id]; ERM.App.renderMap(); await new Promise(requestAnimationFrame);
        const near = M.neighbors(id).map((n) => n.city.name).concat(M.cityById(id).name);
        const labs = [...document.querySelectorAll('#map text.city-label')].map((t) => t.textContent.replace(/^✓ /, ''));
        return { r: eval('(' + fn + ')')(), miss: near.filter((n) => !labs.includes(n)), shields: document.querySelectorAll('#map rect[fill="#d0021b"]').length, halos: document.querySelectorAll('#map .halo').length, nb: M.neighbors(id).length }; }, [id, all, check.toString(), MAPID]);
      if (r.r.length || r.miss.length || r.shields !== 0 || r.halos !== r.nb) bad.push(`choose ${all} @${id}: ${r.r.join(', ')} miss:${r.miss} sh:${r.shields} halos:${r.halos}/${r.nb}`);
    }
  }
  const routes = await p.evaluate((m) => ERM.Data.MAPS[m].routes.map((r) => [r.a, r.b]), MAPID);
  for (const [a, c] of routes.concat(routes.map(([x, y]) => [y, x]))) {
    const out = await p.evaluate(async ([a, c]) => {
      const S = ERM.App.state(); S.current = a; S.leg = { from: a, to: c, game: 'parking', q: 0 }; ERM.App.startLeg(); await new Promise(requestAnimationFrame);
      const box = document.querySelector('#leg-map svg').getBoundingClientRect();
      return [...document.querySelectorAll('#leg-map text.city-label')].filter((t) => { const r = t.getBoundingClientRect(); return r.left < box.left - 1 || r.right > box.right + 1 || r.top < box.top - 1 || r.bottom > box.bottom + 1; }).map((t) => t.textContent.replace(/^✓ /, ''));
    }, [a, c]);
    if (out.length) bad.push(`mini ${a}->${c}: cut ${out.join(',')}`);
  }
  console.log(bad.length ? bad.join('\n') : 'NO OVERLAP', errs);
  await b.close();
})();
