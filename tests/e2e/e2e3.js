const {service} = require('./helpers');
const { chromium, devices } = require('playwright');
const { INDEX_URL: URL, typeAnswer } = require('./helpers');
const errors = [];
const check = (c, msg) => { if (!c) errors.push('ASSERT ' + msg); };
const st = (p) => p.evaluate(() => JSON.parse(JSON.stringify(Object.assign({}, ERM.App.state(), ERM.App.world()))));

async function answer(page, { wrongFirst = false, wrong2 = false, shot = null, shotHint = null } = {}) {
  await service(page);
  await page.waitForFunction(() => ERM.App.current() && !document.querySelector('#feedback.ok'));
  const { c, game, stars } = await page.evaluate(() => ({ c: ERM.App.current(), game: ERM.App.state().leg.game, stars: ERM.App.state().stars }));
  const doWrong = async () => {
    if (c.kind) await typeAnswer(page, c, true);
    else if (game === 'route') {
      const wi = c.options.findIndex((o) => o !== c.answer);
      await page.locator('.lane-sign').nth(wi).click({ force: true });
      if (!(await page.$('#feedback.ko')) || wrong2) await page.locator('.lane-sign').nth(wi).click({ force: true });
    } else if (game === 'station' || game === 'peage') await page.click('.ctrl.go');
    else if (c.mode === 'tables') await page.locator('.answer-btn').nth(c.options.findIndex((o) => o !== c.answer)).click({ force: true });
    else await page.evaluate((t) => [...document.querySelectorAll('button.cell')].find((b) => b.getAttribute('aria-label') !== 'Case ' + t).click(), c.target);
    await page.waitForSelector('#hint:not([hidden])');
  };
  if (wrongFirst) {
    await doWrong(); if (wrong2) { await page.waitForTimeout(700); await doWrong(); }
    await page.waitForTimeout(700);   // la scène se remet en place (retry) avant la correction
    check((await st(page)).stars === stars, 'stars unchanged after error');
    const kind = c.hint.type;
    if (kind === 'blocks' || kind === 'complement') check(await page.$('#hint .ten, #hint .cube'), 'blocks hint ' + kind);
    if (kind === 'complement') check(await page.$('#hint .cube.ghost, #hint .ten.ghost'), 'ghost cubes');
    if (kind === 'line') check(await page.$('#hint .numline'), 'number line for compare');
    if (kind === 'cars') check((await page.$$('#hint .car-group')).length === c.hint.groups, 'car groups');
    if (wrong2 && (kind === 'blocks' || kind === 'complement')) check(await page.$('#hint .numline'), 'number line at 2nd error');
    if (shotHint) { await page.waitForTimeout(400); await page.locator('#hint').screenshot({ path: shotHint }); }
  }
  if (wrongFirst) await page.waitForTimeout(500);
  if (c.kind) await typeAnswer(page, c, false);
  else if (game === 'route') {
    const loc = page.locator('.lane-sign').nth(c.options.indexOf(c.answer));
    await loc.click({ force: true }); if (!(await page.$('#feedback.ok'))) await loc.click({ force: true });
  } else if (game === 'station') {
    let rest = c.answer;
    for (const s of [...c.steps].sort((a, b) => b - a)) while (rest >= s) { await page.locator('.ctrl', { hasText: `+${s} L` }).click(); rest -= s; }
    await page.click('.ctrl.go');
  } else if (game === 'peage') {
    await page.locator('.ctrl', { hasText: 'Effacer' }).click();
    let rest = c.price;
    check((await page.$$('.money-btn .bill svg')).length >= 2 && (await page.$$('.money-btn .coin')).length === 2, 'bills are svg, coins round');
    for (const v of [10, 5, 2, 1]) while (rest >= v) { await page.click(`.money-btn[aria-label="Donner ${v} euros"]`); rest -= v; }
    if (shot) { await page.waitForTimeout(600); await page.screenshot({ path: shot }); shot = null; }
    await page.click('.ctrl.go');
  } else if (c.mode === 'tables') await page.locator('.answer-btn').nth(c.options.indexOf(c.answer)).click({ force: true });
  else await page.click(`button.cell[aria-label="Case ${c.target}"]`);
  await page.waitForSelector('#feedback.ok');
  await page.waitForTimeout(900);
  return { game, notion: c.notion };
}
async function trip(page, opts = {}) {
  const out = [];
  for (let k = 0; k < 3; k++) out.push(await answer(page, { wrongFirst: k === 0 && opts.wrong, wrong2: opts.wrong2, shot: opts.shot, shotHint: k === 0 ? opts.shotHint : null }));
  await service(page);
  await page.waitForSelector('#arrival:not([hidden])', { timeout: 5000 });
  return out;
}

(async () => {
  const browser = await chromium.launch();
  const __wiki = (t) => t.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{}' }));
  { const np = browser.newPage.bind(browser), nc = browser.newContext.bind(browser);
    browser.newPage = async (o) => { const p = await np(o); await __wiki(p); return p; };
    browser.newContext = async (o) => { const c = await nc(o); await __wiki(c); return c; }; }
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
  page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  await page.goto(URL); await page.click('#btn-free'); await page.click('.free-card[data-map="europe"]');

  // ---- 3. Lisibilité de la carte : aucun chevauchement, pour chaque ville de départ ----
  for (const mode of ['start', 'choose']) {
    const ids = await page.evaluate(() => ERM.Data.CITIES.map((c) => c.id));
    for (const id of (mode === 'start' ? [null] : ids)) {
      await page.evaluate((id) => { const S = ERM.App.state(); S.current = id; S.leg = null; ERM.App.renderMap(); return new Promise(requestAnimationFrame); }, id);
      const res = await page.evaluate(() => {
        const r = (e) => { const b = e.getBoundingClientRect(); return { l: b.left, t: b.top, r: b.right, b: b.bottom }; };
        const items = [...document.querySelectorAll('#map text.city-label')].map((e) => ({ n: e.textContent, ...r(e) }))
          .concat([...document.querySelectorAll('#map rect[fill="#d0021b"]')].map((e) => ({ n: 'shield:' + e.nextSibling.textContent, ...r(e) })));
        const dots = [...document.querySelectorAll('#map circle[stroke="#1d3557"]')].map((e) => ({ n: 'dot', ...r(e) }));
        const car = document.querySelector('#map .map-car'); const carBox = car ? [{ n: 'car', ...r(car) }] : [];
        const ov = (a, b) => a.l < b.r - 1 && b.l < a.r - 1 && a.t < b.b - 1 && b.t < a.b - 1;
        const bad = [];
        items.forEach((a, i) => items.slice(i + 1).forEach((b) => { if (ov(a, b)) bad.push(a.n + ' / ' + b.n); }));
        items.forEach((a) => dots.concat(carBox).forEach((d) => { if (ov(a, d) && !(a.n.startsWith('shield') && d.n === 'dot' && false)) bad.push(a.n + ' / ' + d.n); }));
        return bad;
      });
      // Une étiquette touche forcément son propre point : on ignore le contact avec le point de sa ville.
      const real = res.filter((x) => !/ \/ dot$/.test(x) || true);
      if (real.length) errors.push(`OVERLAP [${mode} ${id}] ${real.join(', ')}`);
    }
  }
  await page.evaluate(() => { localStorage.clear(); });
  await page.reload(); await page.click('#btn-free'); await page.click('.free-card[data-map="europe"]');

  // ---- Départ, pulsation, trajet ----
  await page.click('.city-btn[data-city="bruxelles"]', { force: true });
  check((await page.$$('.pulse-city .halo')).length === (await page.$$('.city-btn')).length, 'neighbours pulse');
  await page.screenshot({ path: 'n-choose.png' });

  // ---- 1. Garage : bandeau, marques, changement instantané ----
  check((await page.textContent('#gb-brand')) === 'Renault', 'top bar brand Renault');
  await page.click('#btn-garage');
  check(!(await page.$eval('#garage', (e) => e.hidden)), 'garage open');
  const brands = await page.$$eval('.veh-card', (e) => e.map((x) => x.dataset.brand));
  check(brands.join() === 'Renault,Ferrari,Peugeot,Iveco,Ford,FlixBus,Volvo,Scania,Citroën,Austin,Volkswagen,Land Rover,John Deere,MAN,Unimog,Porsche', 'brands ' + brands);
  await page.click('.veh-card[data-vehicle="police"]', { force: true }); // bloqué : rien ne change
  check((await st(page)).vehicle === 'citadine', 'locked vehicle not selectable');
  await page.keyboard.press('Escape');
  check(await page.$eval('#garage', (e) => e.hidden), 'garage closes with Escape');

  // Trajet avec erreurs (aide au 1er et 2e essai)
  await page.click('.city-btn[data-city="amsterdam"]', { force: true });
  await page.click(".atlas-go");
  await trip(page, { wrong: true, wrong2: true, shotHint: 'n-hint1.png' });
  await page.click('#btn-next-dest');
  // Ouvrir le garage EN PLEIN TRAJET, choisir la Ferrari (4 ★ atteints) au clavier
  await page.click('.city-btn[data-city="hambourg"]', { force: true });
  await page.click(".atlas-go");
  await page.waitForSelector('#leg-map');
  await page.evaluate(() => { ERM.App.state().stars = Math.max(ERM.App.state().stars, 15); });
  check((await st(page)).stars >= 15, 'enough stars');
  await page.click('#btn-garage');
  await page.focus('.veh-card[data-vehicle="course"]');
  await page.keyboard.press('Enter');
  await page.click('#equip'); let s1 = await st(page);
  check(s1.vehicle === 'course', 'ferrari selected by keyboard');
  check((await page.textContent('#gb-brand')) === 'Ferrari', 'top bar brand Ferrari');
  check((await page.textContent('.veh-card.selected small')).includes('Équipé'), 'card shows au volant');
  await page.screenshot({ path: 'n-garage.png' });
  await page.click('#garage-close');
  const roadCar = await page.$eval('#leg-map .map-car path, #leg-map .map-car rect', () => true).catch(() => false);
  const playerFill = await page.evaluate(() => { const r = document.querySelector('.player-car svg rect[stroke="#222"]') || document.querySelector('#leg-map .map-car svg rect[stroke="#222"]'); if (!r) { const im = document.querySelector('#leg-map .map-car image'); return im && /course_ferrari/.test(im.getAttribute('href')) ? '#d40000' : null; } return r && r.getAttribute('fill'); });
  check(playerFill === '#d40000', 'vehicle updated on road/mini map: ' + playerFill);
  check((await st(page)).leg && (await st(page)).leg.q === 0, 'trip kept after garage');
  const games = new Set();
  (await trip(page)).forEach((g) => games.add(g.game));
  await page.click('#btn-next-dest');
  const mapCarFill = await page.evaluate(() => { const c = document.querySelector('#map .map-car'); const im = c.querySelector('image'); return im ? (/course_ferrari/.test(im.getAttribute('href')) ? '#d40000' : im.getAttribute('href')) : c.querySelector('svg rect[stroke="#222"]').getAttribute('fill'); });
  check(mapCarFill === '#d40000', 'map car is the ferrari');

  // Visite de plusieurs villes pour voir péage/station/parking + hints
  const tour = ['berlin', 'prague', 'vienne', 'zagreb', 'belgrade', 'athenes', 'naples', 'rome', 'milan', 'geneve', 'lyon', 'marseille', 'barcelone', 'madrid', 'bordeaux', 'paris', 'londres', 'bruxelles', 'luxembourg', 'strasbourg', 'zurich'];
  let peageShot = false;
  for (const c of tour) {
    await page.click(`.dest-btn[data-city="${c}"]`);
    const g = (await st(page)).leg.game;
    (await trip(page, { wrong: true, shot: g === 'peage' && !peageShot ? 'n-peage.png' : null, shotHint: `n-hint-${g}-${c}.png` })).forEach((x) => games.add(x.game + ':' + x.notion));
    if (g === 'peage') peageShot = true;
    await page.click('#btn-next-dest');
  }
  console.log('games', [...games].sort().join(' '));

  // Animation du billet : un élément animé dans la caisse
  // ---- 5. Code de sauvegarde ----
  s1 = await st(page);
  await page.click('#btn-mentor');
  const mt = await page.textContent('#mentor-body');
  const [a, b] = mt.match(/(\d) × (\d)/).slice(1).map(Number);
  await page.fill('#mentor-gate', String(a * b)); await page.keyboard.press('Enter');
  await page.click('.save-code summary');
  const code = (await page.textContent('#code-export')).replace(/-/g, '');
  check(/^[2-9A-HJ-NP-Z]{6}$/.test(code), 'code format ' + code);
  await page.screenshot({ path: 'n-mentor.png' });
  // Faute de frappe détectée
  const bad = code.slice(0, 5) + (code[5] === 'A' ? 'B' : 'A');
  await page.fill('#code-input', bad); await page.click('#code-check');
  check((await page.textContent('#code-msg')).includes('incorrect'), 'typo detected');
  // Exhaustive-ish: aucune corruption d'un caractère ne passe
  const typoPass = await page.evaluate((code) => {
    const A = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; let pass = 0, tot = 0;
    for (let i = 0; i < 6; i++) for (const ch of A) { if (ch === code[i]) continue; tot++; const d = ERM.App.decodeCode(code.slice(0, i) + ch + code.slice(i + 1)); if (d && !d.doubt) pass++; }
    return [pass, tot];
  }, code);
  console.log('single-char typos accepted:', typoPass[0], '/', typoPass[1]);

  // Import sur un "autre appareil"
  const p2 = await browser.newPage();
  p2.on('pageerror', (e) => errors.push('P2 ' + e.message));
  await p2.goto(URL); await p2.click('#btn-free'); await p2.click('.free-card[data-map="europe"]');
  await p2.evaluate(() => localStorage.clear()); await p2.reload(); await p2.click('#btn-free'); await p2.click('.free-card[data-map="europe"]');
  await p2.click('#btn-mentor');
  const mt2 = await p2.textContent('#mentor-body');
  const [a2, b2] = mt2.match(/(\d) × (\d)/).slice(1).map(Number);
  await p2.fill('#mentor-gate', String(a2 * b2)); await p2.keyboard.press('Enter');
  await p2.click('.save-code summary');
  await p2.fill('#code-input', code.slice(0, 3).toLowerCase() + '-' + code.slice(3).toLowerCase());
  await p2.keyboard.press('Enter');
  await p2.click('#code-apply');
  const s2 = await st(p2);
  check(s2.stars === Math.min(1023, s1.stars) && s2.vehicle === s1.vehicle && s2.mode === 'story', `import ${s2.stars}/${s1.stars} ${s2.vehicle}/${s1.vehicle} ${s2.mode}`);
  check((await p2.textContent('#gb-brand')) === 'Ferrari', 'imported vehicle in top bar');
  // Encodage aller-retour sur des valeurs extrêmes
  const rt = await p2.evaluate(() => {
    const S = ERM.App.state(); const out = [];
    for (const [stars, veh] of [[0, 'citadine'], [1023, 'poidslourd'], [40, 'pompiers'], [5000, 'bus']]) {
      S.stars = stars; S.vehicle = veh;
      const d = ERM.App.decodeCode(ERM.App.exportCode());
      out.push(d.stars === Math.min(1023, stars) && d.vehicle === veh);
    }
    return out;
  });
  check(rt.every(Boolean), 'roundtrip ' + rt);
  const leg = await p2.evaluate(() => JSON.stringify(ERM.App.decodeCode('X6X-H49')));
  check(/"format":"v1","visited":\["paris","amsterdam","madrid"\],"stars":17,"vehicle":"citadine"/.test(leg), 'legacy 6-char code ' + leg);
  const leg9 = await p2.evaluate(() => { const d = ERM.App.decodeCode('NR3-QL9-LA8'); const e = ERM.App.decodeCode('5AF-BFW-FQ3'); return [d.visited.length, d.stars, d.vehicle, e.visited.join(), e.stars, e.vehicle, d.legacy].join(); });
  check(leg9 === '26,2047,poidslourd,paris,londres,athenes,9,citadine,true', 'legacy 9-char code ' + leg9);
  await p2.waitForSelector('#screen-welcome', { state: 'visible' });
  await p2.click('#btn-free'); await p2.click('.free-card[data-map="europe"]');
  check((await p2.textContent('#explored')).includes('/ 39'), 'explored counter');
  await p2.close();

  // Migration : ancien véhicule "taxi"
  const p3 = await browser.newPage();
  await p3.goto(URL); await p3.click('#btn-free'); await p3.click('.free-card[data-map="europe"]');
  await p3.evaluate(() => localStorage.setItem('euroRouteMaths.v1', JSON.stringify({ version: 2, current: 'paris', visited: ['paris'], badges: ['paris'], stars: 10, vehicle: 'taxi', seenVehicles: ['citadine', 'taxi'] })));
  await p3.reload(); await p3.click('#btn-free'); await p3.click('.free-card[data-map="europe"]');
  const s3 = await st(p3);
  check(s3.vehicle === 'citadine' && !s3.seenVehicles.includes('taxi'), 'old vehicle migrated');
  await p3.close();

  // Mobile tactile
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const mob = await ctx.newPage();
  mob.on('pageerror', (e) => errors.push('MOB ' + e.message));
  await mob.goto(URL); await mob.click('#btn-free'); await mob.click('.free-card[data-map="europe"]');
  await mob.tap('.city-btn[data-city="paris"]');
  await mob.screenshot({ path: 'n-mobile-map.png' });
  await mob.tap('#btn-garage');
  await mob.screenshot({ path: 'n-mobile-garage.png' });
  await mob.tap('#garage-close');
  await browser.close();
  console.log('ERRORS:', errors.length ? '\n' + errors.join('\n') : 'none');
})();
