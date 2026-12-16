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
    await doWrong(); if (wrong2) { await page.waitForTimeout(450); await doWrong(); }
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
    await page.locator('.ctrl', { hasText: 'Vider' }).click();
    let rest = c.price;
    check((await page.$$('.money-btn .bill svg')).length === 2 && (await page.$$('.money-btn .coin')).length === 2, 'bills are svg, coins round');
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

const fs = require('fs');
const FAKE = Buffer.from('iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNkYPhfDwAChwGA60e6kgAAAABJRU5ErkJggg==', 'base64');
const netMsgs = [];
async function newPage(browser, mode, opt) {
  const ctx = await browser.newContext(opt || { viewport: { width: 1100, height: 900 } });
  const page = await ctx.newPage();
  page.on('console', (m) => { if (m.type() !== 'error') return; if (mode === 'fail' && /Failed to load resource/.test(m.text())) netMsgs.push(m.text()); else errors.push(`[${mode}] console: ${m.text()}`); });
  page.on('pageerror', (e) => errors.push(`[${mode}] PAGEERROR ${e.message}`));
  const asked = [];
  await ctx.route(/fr\.wikipedia\.org/, (route) => {
    asked.push(decodeURIComponent(route.request().url().split('/summary/')[1] || ''));
    if (mode === 'ok') return route.fulfill({ status: 200, contentType: 'application/json', headers: { 'access-control-allow-origin': '*' },
      body: JSON.stringify({ thumbnail: { source: 'https://upload.wikimedia.org/wikipedia/commons/thumb/x/xx/Fake.png/320px-Fake.png' } }) });
    return route.abort('internetdisconnected');
  });
  await ctx.route(/upload\.wikimedia\.org/, (route) => route.fulfill({ status: 200, contentType: 'image/png', body: FAKE }));
  await page.goto(URL);
  if (mode === 'offline') await ctx.setOffline(true);
  return { page, asked };
}
(async () => {
  const browser = await chromium.launch();
  // 1) Photo embarquée sans appel à Wikipédia, avec le crédit.
  {
    const { page, asked } = await newPage(browser, 'ok');
    await page.click('#btn-free'); await page.click('.free-card[data-map="france"]');
    await page.click('.city-btn[data-city="metz"]', { force: true });
    await page.focus('.dest-btn[data-city="nancy"]'); await page.keyboard.press('Enter');
    await trip(page);
    check((await page.textContent('#arrival-title')) === 'Bienvenue à Nancy !', 'welcome title');
    check(await page.isVisible('#arrival .postcard .pc-picture'), 'photo frame shown');
    await page.waitForSelector('#arrival .pc-picture.has-photo', { timeout: 4000 }).catch(() => errors.push('ASSERT photo not shown'));
    check(await page.isVisible('#arrival .pc-credit'), 'credit shown');
    check((await page.textContent('#arrival .pc-monument')).includes('Stanislas'), 'monument text');
    check(!asked.length, 'Nancy uses local photo');
    await page.screenshot({ path: 'pc-arrival-photo.png' });
    // Enter ferme, focus sur une destination ; album par le clavier depuis la ville visitée (Metz).
    await page.keyboard.press('Enter');
    check(await page.isHidden('#arrival'), 'arrival closed with Enter');
    check((await page.textContent('#btn-album')).includes('(2)'), 'album button count');
    check(!(await page.$('#map .pc-btn[data-city="metz"]')), 'neighbour Metz stays a destination');
    await page.focus('#map .pc-btn[data-city="nancy"]').catch(() => errors.push('ASSERT nancy postcard button missing'));
    await page.keyboard.press('Enter');
    check(await page.isVisible('#album'), 'album open');
    check((await page.textContent('#album-title')).includes('Nancy'), 'album shows Nancy');
    await page.keyboard.press('ArrowRight');
    check((await page.textContent('#album-title')).includes('Metz'), 'arrow to Metz');
    check((await page.textContent('.album-pos')) === '1 / 2', 'album pos');
    await page.waitForSelector('#album .pc-picture.has-photo', { timeout: 4000 }).catch(() => errors.push('ASSERT album photo (cache)'));
    await page.keyboard.press('Escape');
    check(await page.isHidden('#album'), 'album closed with Escape');
    // Au clic : la ville actuelle (Nancy) rouvre sa carte postale.
    { const b = await page.locator('#map .pc-btn[data-city="nancy"] circle').boundingBox(); await page.mouse.click(b.x + b.width / 2, b.y + b.height / 2); }
    check((await page.textContent('#album-title')).includes('Nancy'), 'click current city opens postcard');
    await page.click('#album-close');
    await page.click('#btn-album');
    check(await page.isVisible('#album'), 'album button opens');
    await page.click('.album-prev');
    await page.click('#album', { position: { x: 5, y: 5 } });
    check(await page.isHidden('#album'), 'click outside closes');
    // Cache : la même ville n'est pas redemandée.
    const before = asked.length;
    await page.click('#btn-album'); await page.waitForTimeout(300); await page.keyboard.press('Escape');
    check(asked.length === before, 'cached photo not re-fetched');
  }
  // 2) Hors ligne / Wikipédia injoignable : le panorama reste, aucune erreur JS.
  {
    const { page } = await newPage(browser, 'fail');
    await page.click('#btn-free'); await page.click('.free-card[data-map="europe"]');
    await page.click('.city-btn[data-city="bruxelles"]', { force: true });
    await page.click('.dest-btn[data-city="luxembourg"]');
    await trip(page);
    await page.waitForTimeout(500);
    check(!(await page.$('#arrival .pc-picture.has-photo')), 'no photo when offline');
    check(await page.isVisible('#arrival .pc-picture'), 'panorama fallback');
    check(await page.isHidden('#arrival .pc-credit'), 'no credit without photo');
    await page.screenshot({ path: 'pc-arrival-svg.png' });
    // Plusieurs cartes ensuite : on n'insiste plus (un seul message réseau du navigateur au total).
    await page.keyboard.press('Escape'); await page.click('#btn-album'); await page.click('.album-next'); await page.click('.album-next'); await page.keyboard.press('Escape');
    check(netMsgs.length <= 1, 'network messages when Wikipedia unreachable: ' + netMsgs.length);
    console.log('browser network messages (blocked Wikipedia):', netMsgs.length);
  }
  // 3) Toutes les illustrations : chaque lieu des 3 cartes dessine sa carte postale sans erreur.
  {
    const { page, asked } = await newPage(browser, 'offline', devices['iPhone 13']);
    const res = await page.evaluate(() => {
      const bad = [];
      for (const [mid, M] of Object.entries(ERM.Data.MAPS)) {
        ERM.App.enterFree(mid);
        const W = ERM.App.world(); W.visited = M.cities.map((c) => c.id); W.current = M.cities[0].id;
        ERM.App.openAlbum(M.cities[0].id);
        for (let i = 0; i < M.cities.length; i++) {
          const c = document.querySelector('#album .postcard');
          const frame = c.querySelector('.pc-picture');
          if (!frame || !getComputedStyle(frame).backgroundImage.includes("home_background") || !c.querySelector('.pc-fact').textContent) bad.push(mid + ':' + c.dataset.city);
          document.querySelector('#album .album-next').click();
        }
        document.querySelector('#album-close').click();
      }
      return bad;
    });
    check(!res.length, 'all postcards draw: ' + res);
    check(asked.length === 0, 'offline: no request at all');
    await page.evaluate(() => { ERM.App.enterFree('europe'); ERM.App.openAlbum('rome'); });
    await page.screenshot({ path: 'pc-album-mobile.png' });
  }
  console.log('ERRORS:', errors.length ? errors.join('\n') : 'none');
  await browser.close();
})();
