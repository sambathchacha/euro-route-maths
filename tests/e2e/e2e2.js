const {service} = require('./helpers');
const { chromium, devices } = require('playwright');
const { INDEX_URL: URL, typeAnswer, enter } = require('./helpers');
const errors = [];
const check = (c, msg) => { if (!c) errors.push('ASSERT ' + msg); };

async function answer(page, { wrongFirst = false, shot = null } = {}) {
  await service(page);
  await page.waitForFunction(() => ERM.App.current() && !document.querySelector('#feedback.ok'));
  const { c, game, stars } = await page.evaluate(() => ({ c: ERM.App.current(), game: ERM.App.state().leg.game, stars: ERM.App.state().stars }));
  if (wrongFirst) {
    if (c.kind) await typeAnswer(page, c, true);
    else if (game === 'route') {
      const wi = c.options.findIndex((o) => o !== c.answer);
      await page.locator('.lane-sign').nth(wi).click({ force: true });
      if (!(await page.$('#feedback.ko'))) await page.locator('.lane-sign').nth(wi).click({ force: true });
    } else if (game === 'station') await page.click('.scene-go');
    else if (game === 'peage') await page.click('.ctrl.go');
    else if (c.mode === 'tables') await page.locator('.answer-btn').nth(c.options.findIndex((o) => o !== c.answer)).click({ force: true });
    else await page.evaluate((t) => [...document.querySelectorAll('button.cell')].find((b) => b.getAttribute('aria-label') !== 'Case ' + t).click(), c.target);
    await page.waitForSelector('#hint:not([hidden])');
    await page.waitForTimeout(700);   // la scène se remet en place (retry) avant la correction
    const st = await page.evaluate(() => ERM.App.state());
    check(st.stars === stars, 'stars unchanged after error');
  }
  const tBefore = await page.getAttribute('#leg-map .map-car', 'transform');
  if (wrongFirst) await page.waitForTimeout(500);
  if (c.kind) await typeAnswer(page, c, false);
  else if (game === 'route') {
    const loc = page.locator('.lane-sign').nth(c.options.indexOf(c.answer));
    await loc.click({ force: true }); if (!(await page.$('#feedback.ok'))) await loc.click({ force: true });
  } else if (game === 'station') {
    await enter(page, String(c.answer));
  } else if (game === 'peage') {
    await page.locator('.ctrl', { hasText: 'Effacer' }).click();
    let rest = c.price;
    for (const v of [10, 5, 2, 1]) while (rest >= v) { await page.click(`.money-btn[aria-label="Donner ${v} euros"]`); rest -= v; }
    await page.click('.ctrl.go');
  } else if (c.mode === 'tables') await page.locator('.answer-btn').nth(c.options.indexOf(c.answer)).click({ force: true });
  else await page.click(`button.cell[aria-label="Case ${c.target}"]`);
  await page.waitForSelector('#feedback.ok');
  await page.waitForTimeout(900);
  if (shot) await page.screenshot({ path: shot });
  const tAfter = await page.$eval('#leg-map .map-car', (e) => e.getAttribute('transform')).catch(() => null);
  if (tAfter) check(tAfter !== tBefore, 'car moved on mini map');
  return game;
}
async function trip(page, opts = {}) {
  const games = [];
  for (let k = 0; k < 3; k++) games.push(await answer(page, { wrongFirst: k === 0 && opts.wrong, shot: k === 1 ? opts.shot : null }));
  await service(page);
  await page.waitForSelector('#arrival:not([hidden])', { timeout: 5000 });
  return games;
}

(async () => {
  const browser = await chromium.launch();
  const __wiki = (t) => t.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{}' }));
  { const np = browser.newPage.bind(browser), nc = browser.newContext.bind(browser);
    browser.newPage = async (o) => { const p = await np(o); await __wiki(p); return p; };
    browser.newContext = async (o) => { const c = await nc(o); await __wiki(c); return c; }; }
  const page = await browser.newPage({ viewport: { width: 1000, height: 900 } });
  page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  await page.goto(URL); await page.click('#btn-free'); await page.click('.free-card[data-map="europe"]');
  await page.screenshot({ path: 'm-start.png' });
  check((await page.$$('.city-btn')).length === 39, '39 selectable start cities');
  await page.click('.city-btn[data-city="paris"]', { force: true });
  await page.screenshot({ path: 'm-choose.png' });
  const nb = await page.$$eval('.city-btn', (els) => els.map((e) => e.dataset.city).sort());
  check(JSON.stringify(nb) === JSON.stringify(['bordeaux', 'bruxelles', 'londres', 'lyon']), 'paris neighbours ' + nb);
  check((await page.$$('.dest-btn')).length === 4, '4 dest buttons');
  // Trajet 1 : clic sur la ville voisine sur la carte
  await page.click('.city-btn[data-city="lyon"]', { force: true });
  await page.click(".atlas-go");
  const g1 = await trip(page, { wrong: true, shot: 'm-mini.png' });
  await page.screenshot({ path: 'm-arrival.png' });
  let st = await page.evaluate(() => ERM.App.state());
  check(st.current === 'lyon' && st.visited.includes('lyon') && st.badges.includes('lyon') && st.stars === 5, 'arrival state ' + JSON.stringify([st.current, st.stars]));
  // Fermer au clavier (Entrée sur le bouton focalisé) puis choisir au clavier (Tab + Entrée)
  await page.keyboard.press('Enter');
  check(await page.$eval('#arrival', (e) => e.hidden), 'arrival closed with keyboard');
  const focused = await page.evaluate(() => document.activeElement.className);
  check(focused.split(' ').includes('dest-btn'), 'focus on first destination: ' + focused);
  await page.screenshot({ path: 'm-choose2.png' });
  const target = await page.evaluate(() => document.activeElement.dataset.city);
  await page.keyboard.press('Enter');
  // Abandon temporaire : retour carte en plein trajet après 1 réponse
  await answer(page);
  await page.click('#btn-home');
  await page.screenshot({ path: 'm-travel.png' });
  st = await page.evaluate(() => ERM.App.state());
  check(st.leg && st.leg.q === 1 && st.leg.to === target, 'leg kept on map');
  await page.reload(); await page.click('#btn-free'); await page.click('.free-card[data-map="europe"]');
  st = await page.evaluate(() => ERM.App.state());
  check(st.leg && st.leg.q === 1, 'leg persisted after reload');
  console.log('before continue', JSON.stringify(st.leg), errors);
  await page.click('#btn-continue');
  await answer(page); console.log('q', await page.evaluate(() => JSON.stringify(ERM.App.state().leg))); await answer(page); console.log('q', await page.evaluate(() => JSON.stringify(ERM.App.state().leg)));
  await service(page);
  await page.waitForSelector('#arrival:not([hidden])');
  await page.click('#btn-next-dest');
  // Ré-emprunter une autoroute : revenir à Lyon
  await page.click('.city-btn[data-city="lyon"]', { force: true }).catch(async () => { await page.click('.dest-btn'); });
  await page.click(".atlas-go");
  await trip(page);
  const txt = await page.textContent('#arrival-body');
  check(/Te revoilà|gagné/.test(txt), 'arrival text');
  await page.click('#btn-next-dest');
  // Changer de ville de départ
  await page.click('.change-start');
  check((await page.$$('.city-btn')).length === 39, 'start mode again');
  await page.click('.city-btn[data-city="berlin"]', { force: true });
  st = await page.evaluate(() => ERM.App.state());
  check(st.current === 'berlin', 'new start berlin');
  // Visiter toutes les villes (parcours en largeur sur le graphe)
  const tour = ['hambourg', 'copenhague', 'oslo', 'stockholm', 'copenhague', 'hambourg', 'amsterdam', 'bruxelles', 'londres', 'edimbourg', 'dublin', 'londres', 'paris', 'bordeaux', 'madrid', 'porto', 'lisbonne', 'seville', 'madrid', 'barcelone', 'marseille', 'nice', 'milan', 'geneve', 'lyon', 'geneve', 'zurich', 'milan', 'rome', 'palerme', 'naples', 'athenes', 'bucarest', 'belgrade', 'zagreb', 'vienne', 'munich', 'kehl', 'strasbourg', 'luxembourg', 'francfort', 'munich', 'vienne', 'budapest', 'varsovie', 'prague'];
  const games = new Set(g1);
  for (const c of tour) {
    await page.click(`.dest-btn[data-city="${c}"]`);
    (await trip(page)).forEach((g) => games.add(g));
    if (c === 'prague') await page.screenshot({ path: 'm-all.png' });
    await page.click('#btn-next-dest');
  }
  st = await page.evaluate(() => ERM.App.state());
  check(st.visited.length === 39 && st.allDone, 'all visited ' + st.visited.length);
  console.log('games', [...games].join(','), 'stars', st.stars, 'trips', st.trips, 'km', st.km);
  await page.screenshot({ path: 'm-done.png' });
  // Garage avec 12 badges
  await page.click('#btn-garage');
  check((await page.$$('.badge-sm.missing')).length === 0, 'no missing badges');
  await page.keyboard.press('Escape');
  // Mentor
  await page.click('#btn-mentor');
  const mt = await page.textContent('#mentor-body');
  const [a, b] = mt.match(/(\d) × (\d)/).slice(1).map(Number);
  await page.fill('#mentor-gate', String(a * b)); await page.keyboard.press('Enter');
  console.log('mentor:', await page.textContent('.mentor-info'));
  await page.click('#mentor-close');

  // Migration d'une sauvegarde v1
  const p2 = await browser.newPage();
  p2.on('pageerror', (e) => errors.push('P2 ' + e.message));
  await p2.goto(URL); await p2.click('#btn-free'); await p2.click('.free-card[data-map="europe"]');
  await p2.evaluate(() => { localStorage.setItem('euroRouteMaths.v1', JSON.stringify({ cityIndex: 3, stars: 17, badges: ['paris', 'bruxelles', 'amsterdam', 'berlin'], vehicle: 'taxi', seenVehicles: ['citadine', 'taxi'], legCount: 3, leg: { game: 'route', q: 1 }, mentorNotion: null, stats: {}, tours: 0 })); });
  await p2.reload(); await p2.click('#btn-free'); await p2.click('.free-card[data-map="europe"]');
  const m = await p2.evaluate(() => ERM.App.state());
  check(m.current === 'berlin' && m.visited.length === 4 && m.stars === 17 && m.leg === null && m.version === 4, 'migration ' + JSON.stringify(m));
  await p2.close();

  // Mobile (tactile)
  const ctx = await browser.newContext({ ...devices['iPhone 13'] });
  const mob = await ctx.newPage();
  mob.on('pageerror', (e) => errors.push('MOB ' + e.message));
  await mob.goto(URL); await mob.click('#btn-free'); await mob.click('.free-card[data-map="europe"]');
  await mob.tap('.city-btn[data-city="madrid"]');
  await mob.screenshot({ path: 'm-mobile-choose.png' });
  await mob.tap('.atlas-go');
  await mob.waitForSelector('#leg-map');
  await mob.screenshot({ path: 'm-mobile-game.png' });
  await browser.close();
  console.log('ERRORS:', errors.length ? errors : 'none');
})();
