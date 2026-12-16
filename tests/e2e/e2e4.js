const { chromium } = require('playwright');
const { INDEX_URL: URL, typeAnswer } = require('./helpers');
const errors = [];
const check = (c, msg) => { if (!c) errors.push('ASSERT ' + msg); else console.log('ok', msg); };
const st = (p) => p.evaluate(() => JSON.parse(JSON.stringify(Object.assign({}, ERM.App.state(), { _w: ERM.App.world(), _map: ERM.App.mapId() }))));

async function service(page) {
  await page.waitForFunction(() => !document.querySelector('#arrival').hidden ||
    (ERM.App.current() && !document.querySelector('#feedback.ok')));
  if (!await page.evaluate(() => ERM.App.current()?.refill && document.querySelector('#arrival').hidden)) return;
  const c = await page.evaluate(() => ERM.App.current());
  let rest = c.answer;
  for (const step of [...c.steps].sort((a,b) => b-a)) while (rest >= step) {
    await page.getByRole('button', {name: 'Ajouter ' + step + ' litre' + (step > 1 ? 's' : ''), exact:true}).click();
    rest -= step;
  }
  await page.click('.fuel-validate');
  await page.waitForSelector('#feedback.ok');
}
async function answer(page, wrongFirst) {
  await service(page);
  await page.waitForFunction(() => ERM.App.current() && !document.querySelector('#feedback.ok'));
  const { c, game, stars } = await page.evaluate(() => ({ c: ERM.App.current(), game: ERM.App.world().leg.game, stars: ERM.App.state().stars }));
  if (wrongFirst) {
    if (c.kind) await typeAnswer(page, c, true);
    else if (game === 'route') await page.locator('.lane-sign').nth(c.options.findIndex((o) => o !== c.answer)).click({ force: true }).then(async () => { if (!(await page.$('#feedback.ko'))) await page.locator('.lane-sign').nth(c.options.findIndex((o) => o !== c.answer)).click({ force: true }); });
    else if (game === 'station' || game === 'peage') await page.click('.ctrl.go');
    else if (c.mode === 'tables') await page.locator('.answer-btn').nth(c.options.findIndex((o) => o !== c.answer)).click({ force: true });
    else await page.evaluate((t) => [...document.querySelectorAll('button.cell')].find((b) => b.getAttribute('aria-label') !== 'Case ' + t).click(), c.target);
    await page.waitForSelector('#hint:not([hidden])');
    await page.waitForTimeout(500); // anti-double saisie après une erreur (450 ms)
    check((await page.evaluate(() => ERM.App.state().stars)) === stars, 'no star lost on error');
  }
  if (c.kind) await typeAnswer(page, c, false);
  else if (game === 'route') {
    const loc = page.locator('.lane-sign').nth(c.options.indexOf(c.answer));
    await loc.click({ force: true }); if (!(await page.$('#feedback.ok'))) await loc.click({ force: true });
  } else if (game === 'station') {
    let rest = c.answer;
    for (const s of [...c.steps].sort((a, b) => b - a)) while (rest >= s) { await page.locator('.ctrl', { hasText: new RegExp('^\\+' + s + '\\s') }).click(); rest -= s; }
    await page.click('.ctrl.go');
  } else if (game === 'peage') {
    await page.locator('.ctrl', { hasText: 'Effacer' }).click();
    let rest = c.price;
    for (const v of [10, 5, 2, 1]) while (rest >= v) { await page.click(`.money-btn[aria-label="Donner ${v} euros"]`); rest -= v; }
    await page.click('.ctrl.go');
  } else if (c.mode === 'tables') await page.locator('.answer-btn').nth(c.options.indexOf(c.answer)).click({ force: true });
  else await page.click(`button.cell[aria-label="Case ${c.target}"]`);
  await page.waitForSelector('#feedback.ok');
  return { game, c };
}
async function trip(page, to, opts = {}) {
  await page.click(`.dest-btn[data-city="${to}"]`);
  const out = [];
  for (let k = 0; k < 3; k++) out.push(await answer(page, k === 0 && opts.wrong));
  await service(page);
  await page.waitForSelector('#arrival:not([hidden])', { timeout: 5000 });
  return out;
}
const destIds = (p) => p.$$eval('.dest-btn', (els) => els.map((e) => e.dataset.city).sort().join());

(async () => {
  const browser = await chromium.launch();
  const __wiki = (t) => t.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' }, body: '{}' }));
  { const np = browser.newPage.bind(browser), nc = browser.newContext.bind(browser);
    browser.newPage = async (o) => { const p = await np(o); await __wiki(p); return p; };
    browser.newContext = async (o) => { const c = await nc(o); await __wiki(c); return c; }; }
  const page = await browser.newPage({ viewport: { width: 1100, height: 900 } });
  page.on('console', (m) => { if (m.type() === 'error' && !/ERR_FILE_NOT_FOUND/.test(m.text())) errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('PAGEERROR ' + e.message));
  await page.goto(URL);
  check(await page.isVisible('#screen-welcome'), 'welcome screen at launch');
  check((await page.$$('.landing .trip-tile')).length === 3, '3 modes de jeu');
  check(await page.isHidden('#story-goal'), 'no goal bar on welcome');
  // Clavier : le focus est sur le Mode Histoire ; Entrée démarre l'aventure.
  check(await page.evaluate(() => document.activeElement.id) === 'btn-story', 'focus on story button');
  await page.keyboard.press('Enter');
  await page.focus('.chapter-chip[data-ch="1"]');
  await page.keyboard.press('Enter');
  let s = await st(page);
  check(s.mode === 'story' && s._map === 'alsace' && s._w.current === 'sxb-centre' && s.storyCh === 1, 'story starts at Strasbourg centre on foot');
  check(await destIds(page) === 'illkirch,orangerie,sxb-gare', 'ch1: only Strasbourg neighbours ' + await destIds(page));
  check((await page.textContent('#story-goal')).includes('débloquer le Vélo (0 / 15 ⭐)'), 'goal bar text');
  check((await page.textContent('#gb-brand')) === 'Piéton', 'top bar shows walker');
  check(await page.evaluate(() => document.activeElement.className) === 'dest-btn', 'focus on first destination');
  check((await page.$$('.sign-local')).length === 3 && (await page.textContent('.dest-list')).includes('1 300 m'), 'local signs in metres');
  // Garage verrouillé avant 35 étoiles en Mode Histoire.
  await page.click('#btn-garage');
  check((await page.$$('.veh-card.locked')).length === 16 && (await page.textContent('.garage-mount')).includes('35 ★'), 'garage locked in story ch1');
  await page.keyboard.press('Escape');
  // Trajets à pied jusqu'au vélo (au clavier pour le premier).
  check(await page.evaluate(() => document.activeElement.id) === 'btn-garage', 'focus back on garage button');
  await page.focus('.dest-btn');
  await page.keyboard.press('Enter'); // dest-btn focalisé → départ
  const first = []; for (let k = 0; k < 3; k++) first.push(await answer(page, k === 0));
  await page.waitForSelector('#arrival:not([hidden])');
  check(first.every((x) => /chemin|bretzels|tram|chalet|voitures|signe|heure|euros|moitié|double|manque|multiplication|somme|différence|calcul|nombres/.test(x.c.consigne)), 'walk-themed consignes: ' + first.map((x) => x.c.consigne).join(' | '));
  await page.keyboard.press('Enter'); // ferme l'arrivée
  const walkTour = ['sxb-centre', 'orangerie', 'sxb-centre', 'illkirch', 'sxb-centre', 'sxb-gare'];
  let celebrated = false, i = 0;
  while (!celebrated) {
    s = await st(page);
    const here = s._w.current;
    const nb = (await destIds(page)).split(',');
    const to = nb.find((x) => x !== here && !['molsheim', 'saverne', 'haguenau'].includes(x)) || nb[0];
    await trip(page, nb.includes(walkTour[i % walkTour.length]) ? walkTour[i % walkTour.length] : to); i++;
    celebrated = (await page.textContent('#arrival-body')).includes('Chapitre 2 débloqué');
    if (!celebrated) await page.click('#btn-next-dest');
    check(i < 10, 'bike reached within 10 trips');
  }
  await page.screenshot({ path: 's-celebrate-bike.png' });
  s = await st(page);
  check(s.stars >= 15 && s.chapter === 2, 'chapter 2 unlocked at 15 stars');
  check(await page.evaluate(() => document.activeElement.id) === 'btn-next-dest', 'focus on celebration button');
  await page.keyboard.press('Enter');
  s = await st(page);
  check(s.storyCh === 2 && (await page.textContent('#gb-brand')) === 'Vélo', 'ch2 by bike');
  // Partir vers Molsheim par la gare, puis jusqu'à 35 étoiles.
  let guard = 0;
  while (!(await page.isVisible('#arrival')) || !(await page.textContent('#arrival-body')).includes('Chapitre 3 débloqué')) {
    if (await page.isVisible('#arrival')) await page.click('#btn-next-dest');
    s = await st(page);
    const nb = (await destIds(page)).split(',');
    const unseen = nb.find((x) => !s._w.visited.includes(x));
    await trip(page, unseen || nb[guard % nb.length]);
    if (++guard > 12) { check(false, 'car reached'); break; }
  }
  s = await st(page);
  check(s.stars >= 35 && s.chapter === 3, 'chapter 3 unlocked at 35 stars, visited ' + s._w.visited.length);
  await page.screenshot({ path: 's-celebrate-car.png' });
  await page.click('#btn-next-dest');
  s = await st(page);
  check(s._map === 'france' && s._w.current === 'strasbourg' && s.vehicle === 'citadine' && (await page.textContent('#gb-brand')) === 'Renault', 'France map with citadine from Strasbourg');
  check(await destIds(page) === 'besancon,kehl,metz', 'France: Strasbourg neighbours');
  check((await page.$$('.sign-highway')).length === 3, 'highway signs in France');
  await page.click('#btn-garage');
  check((await page.$$('.veh-card:not(.locked)')).length >= 3, 'garage open in ch3');
  await page.keyboard.press('Escape');
  guard = 0;
  while (!(await page.isVisible('#arrival')) || !(await page.textContent('#arrival-body')).includes('Chapitre 4 débloqué')) {
    if (await page.isVisible('#arrival')) await page.click('#btn-next-dest');
    s = await st(page);
    const nb = (await destIds(page)).split(',');
    const unseen = nb.find((x) => !s._w.visited.includes(x));
    await trip(page, unseen || nb[guard % nb.length]);
    if (++guard > 20) { check(false, 'passport reached'); break; }
  }
  await page.screenshot({ path: 's-celebrate-passport.png' });
  await page.click('#btn-next-dest');
  s = await st(page);
  check(s._map === 'europe' && s._w.current === 'strasbourg' && s.storyCh === 4, 'Europe map from Strasbourg');
  check((await page.textContent('#story-goal')).includes('Villes explorées'), 'ch4 goal: explore Europe');
  // Code de sauvegarde à 6 caractères.
  const code = await page.evaluate(() => ERM.App.exportCode());
  const codeStars = (await st(page)).stars;
  check(/^[2-9A-HJ-NP-Z]{6}$/.test(code), 'code has 6 chars: ' + code);
  const dec = await page.evaluate((c) => ERM.App.decodeCode(c), code);
  check(dec && dec.format === 'v4' && dec.stars === s.stars && dec.chapter === 4 && dec.city === 'strasbourg' && dec.vehicle === s.vehicle, 'code roundtrip ' + JSON.stringify(dec));
  // Fautes de frappe : presque toutes détectées.
  const typos = await page.evaluate((c) => {
    const A = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; let bad = 0, n = 0;
    for (let i = 0; i < 6; i++) for (const ch of A) { if (ch === c[i]) continue; n++; const d = ERM.App.decodeCode(c.slice(0, i) + ch + c.slice(i + 1)); if (d && !d.doubt) bad++; }
    return [bad, n];
  }, code);
  check(typos[0] / typos[1] < 0.01, 'typos detected ' + typos);
  // Anciens codes toujours valables.
  const legacy = await page.evaluate(() => ['X6X-H49', 'NR3-QL9-LA8'].map((c) => { const d = ERM.App.decodeCode(c); return d && [d.format, d.visited.length, d.stars, d.vehicle].join(); }));
  check(legacy[0] === 'v1,3,17,citadine' && legacy[1] === 'v2,26,2047,poidslourd', 'legacy codes ' + legacy);
  // Mode Libre : accueil, carte d'Alsace au clavier.
  await page.click('#btn-welcome');
  await page.click('#btn-story');
  check(await page.isVisible('#screen-welcome') && (await page.textContent('.chapters')).includes('Chapitre 4'), 'welcome shows story chapter 4');
  check((await page.$$('.chapter-chip:not(.locked)')).length === 4, 'all chapters open');
  await page.click('#menu-back'); await page.click('#btn-free'); await page.focus('.free-card[data-map="alsace"]');
  await page.keyboard.press('Enter');
  s = await st(page);
  check(s.mode === 'free' && s._map === 'alsace' && !s._w.current && (await page.$$('#map .city-btn')).length === 11, 'free alsace: choose start among 11');
  await page.focus('#map .city-btn[data-city="colmar"]');
  await page.keyboard.press('Enter');
  check(await destIds(page) === 'illkirch,selestat', 'colmar neighbours');
  await trip(page, 'selestat');
  await page.click('#btn-next-dest');
  check((await page.textContent('#gb-brand')) === 'Vélo', 'free alsace by bike');
  // Retour à l'Histoire : position conservée.
  await page.click('#btn-welcome'); await page.click('#btn-story'); await page.click('.chapter-chip[data-ch="4"]');
  s = await st(page);
  check(s._map === 'europe' && s._w.current === 'strasbourg', 'story position kept');
  // Rejouer le chapitre 1.
  await page.click('#btn-welcome'); await page.click('#btn-story'); await page.click('.chapter-chip[data-ch="1"]');
  s = await st(page);
  check(s.storyCh === 1 && s._map === 'alsace' && (await page.textContent('#gb-brand')) === 'Piéton', 'replay chapter 1 on foot');
  check((await page.textContent('#story-goal')).includes('débloqué'), 'goal says already unlocked');
  // Import sur un nouvel appareil.
  const p2 = await browser.newPage();
  p2.on('pageerror', (e) => errors.push('PAGEERROR2 ' + e.message));
  await p2.goto(URL);
  await p2.click('#btn-mentor');
  const q = await p2.textContent('#mentor-body');
  const [a, b] = q.match(/(\d+) × (\d+)/).slice(1).map(Number);
  await p2.fill('#mentor-gate', String(a * b)); await p2.keyboard.press('Enter');
  await p2.click('.save-code summary');
  await p2.fill('#code-input', code.slice(0, 3).toLowerCase() + ' ' + code.slice(3).toLowerCase());
  await p2.click('#code-check');
  check((await p2.textContent('#code-msg')).includes('chapitre 4'), 'import preview');
  await p2.click('#code-apply');
  const s2 = await st(p2);
  check(s2.stars === codeStars && s2.chapter === 4 && s2.storyCh === 4 && s2.mode === 'story' && await p2.isVisible('#screen-welcome'), 'imported on new device');
  await p2.click('#btn-story'); await p2.click('.chapter-chip[data-ch="4"]');
  const s3 = await st(p2);
  check(s3._map === 'europe' && s3._w.current === 'strasbourg', 'resume from imported position');
  // Migration d'une sauvegarde v2.
  await p2.evaluate(() => localStorage.setItem('euroRouteMaths.v1', JSON.stringify({ version: 2, current: 'paris', visited: ['paris', 'lyon'], badges: ['paris', 'lyon'], stars: 40, vehicle: 'pompiers', seenVehicles: ['citadine'], leg: { from: 'paris', to: 'lyon', game: 'route', q: 1 } })));
  await p2.reload();
  await p2.click('#btn-free'); await p2.click('.free-card[data-map="europe"]');
  const s4 = await st(p2);
  check(s4._w.current === 'paris' && s4._w.visited.length === 2 && s4._w.leg && s4._w.leg.q === 1 && s4.vehicle === 'pompiers', 'v2 save migrated to free Europe');
  const raw = await p2.evaluate(() => JSON.parse(localStorage.getItem('euroRouteMaths.v1')));
  check(raw.version === 4 && !('current' in raw) && raw.worlds.free.europe.current === 'paris', 'saved without shortcut keys');
  console.log('ERRORS:', errors.length ? errors.join('\n') : 'none');
  await browser.close();
})();
