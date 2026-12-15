const path = require('path'); global.window = {}; require(path.join(__dirname, '..', '..', 'js', 'europeData.js')); const D = window.ERM.Data;
const inside = (pt, poly) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [xi, yi] = poly[i], [xj, yj] = poly[j]; if ((yi > pt[1]) !== (yj > pt[1]) && pt[0] < (xj - xi) * (pt[1] - yi) / (yj - yi) + xi) c = !c; } return c; };
const C = D.COUNTRIES.map((c) => ({ code: c.code, island: c.island, poly: c.points.map((q) => [q.x, q.y]) }));
const land = D.LAND.map((poly) => poly.map((q) => [q.x, q.y]));
const owner = (p) => { let o = null; C.forEach((c) => { if (inside(p, c.poly)) o = c.code; }); return o; };
const bad = [];
D.CITIES.forEach((c) => { const p = [c.x, c.y]; const o = owner(p); if (o !== c.code) bad.push(`${c.id}: ${o} != ${c.code}`); if (!land.some((l) => inside(p, l))) bad.push(c.id + ' in sea'); });
let gaps = 0, ov = {};
const main = C.filter((c) => !c.island);
for (let x = 0.25; x < 100; x += 0.5) for (let y = 0.25; y < 100; y += 0.5) {
  const p = [x, y]; if (!land.some((l) => inside(p, l))) continue;
  if (!C.some((c) => inside(p, c.poly))) { gaps++; if (gaps < 15) console.log('gap', x, y); }
  const mh = main.filter((c) => inside(p, c.poly)).map((c) => c.code); if (mh.length > 1) { const k = mh.sort().join('+'); ov[k] = (ov[k] || 0) + 1; }
}
console.log('cities', bad.length ? bad : 'OK', 'gaps', gaps, 'overlaps', JSON.stringify(ov));
