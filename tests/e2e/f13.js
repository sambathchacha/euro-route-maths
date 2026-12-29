const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) process.exitCode = 1; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const mk = async (vp, init) => {
    const ctx = await b.newContext({ viewport: vp });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    if (init) await ctx.addInitScript(init);
    const p = await ctx.newPage();
    p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await p.goto(INDEX_URL);
    return p;
  };
  const MOCK = () => {
    window.__said = []; window.__voices = [];
    window.SpeechSynthesisUtterance = function (t) { this.text = t; };
    Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: { speak(u) { window.__said.push({ text: u.text, lang: u.lang, rate: u.rate, voice: u.voice?.name, time: performance.now() }); u.onstart && u.onstart(); setTimeout(() => u.onend && u.onend(), 30); }, cancel() {}, getVoices() { return window.__voices; }, addEventListener() {} } });
  };
  const p = await mk({ width: 1100, height: 900 }, MOCK);
  await p.evaluate(() => { ERM.App.enterFree('france'); ERM.App.state().mentorNotion = 'doubles'; const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'route', q: 0 }; ERM.App.startLeg(); });
  ok(await p.textContent('.sb-label') === 'Étape 1 / 3', 'label Étape 1 / 3');
  ok((await p.$$('#step-bar .sb-veh img, #step-bar .sb-veh svg')).length === 1 && (await p.$$('#step-bar .sb-flag svg')).length === 1, 'vehicle icon + flag');
  ok((await p.textContent('.consigne')).length > 0, 'consigne');
  const vx = () => p.$eval('.sb-veh', (e) => e.getBoundingClientRect().left);
  const x0 = await vx();
  // listen
  await p.click('#btn-listen');
  await p.waitForFunction(() => window.__said.length >= 2);
  const said = await p.evaluate(() => window.__said);
  ok(said.every(s => !s.voice && s.lang === 'fr-FR' && s.rate === 0.85), 'fr-FR sans voix imposée à 0,85 : ' + JSON.stringify(said[0]));
  ok(said[1].time - said[0].time >= 300, 'pause entre consigne et calcul');
  await p.evaluate(() => {
    window.__voices = [{ name: 'English Natural', lang: 'en-US' }, { name: 'Locale', lang: 'fr_FR', localService: true },
      { name: 'Français Natural', lang: 'fr-FR' }];
  });
  await p.click('#btn-listen');
  ok(await p.evaluate(() => window.__said.at(-1).voice === 'Français Natural'), 'voix française améliorée');
  await p.evaluate(() => { window.__voices.pop(); });
  await p.click('#btn-listen');
  ok(await p.evaluate(() => window.__said.at(-1).voice === 'Locale'), 'repli après disparition de la voix');
  await p.evaluate(() => {
    window.__voices.push({ name: 'Indisponible Premium', lang: 'fr-FR' });
    const speak = speechSynthesis.speak;
    speechSynthesis.speak = u => u.voice?.name === 'Indisponible Premium' ? u.onerror({ error: 'voice-unavailable' }) : speak(u);
  });
  await p.click('#btn-listen');
  ok(await p.evaluate(() => window.__said.at(-1).voice === 'Locale'), 'repli après erreur du moteur');
  const n = await p.evaluate(() => { ERM.Sound.stopSpeak(); return window.__said.length; });
  await p.waitForTimeout(420);
  ok(await p.evaluate(() => window.__said.length) === n, 'arrêt sans reprise tardive');

  ok(said.map(s => s.text).join(' ') === await p.evaluate(() => ERM.Sound.speakable(ERM.App.questionSpeech())), 'speech text: ' + said[0].text);
  // wrong then right
  const wrong = await p.evaluate(() => { const c = ERM.App.current(); return c.options.findIndex((o) => o !== c.answer); });
  // Un premier toucher sélectionne la voie, le suivant valide : si la voie était déjà choisie, un seul toucher valide (sinon deux erreurs).
  const click = async (txt) => {
    const s = p.locator('.lane-sign', { hasText: new RegExp('^' + txt.replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '$') });
    const already = await s.evaluate((e) => e.closest('.lane').classList.contains('selected'));
    await s.click({ force: true });
    if (!already) await s.click({ force: true });
  };
  const cur0 = await p.evaluate(() => ERM.App.current());
  await click(cur0.options[wrong]);
  await p.waitForTimeout(1300); // l'aide s'affiche avec un défilement doux : on attend qu'il soit terminé avant de recliquer
  ok(await vx() === x0, 'vehicle does not move on error');
  await click(cur0.answer);
  await p.waitForTimeout(1000);
  ok(await vx() > x0 + 20, 'vehicle advanced after success');
  ok((await p.textContent('.sb-label')).includes('✓'), 'label ticked: ' + await p.textContent('.sb-label'));
  await p.waitForTimeout(700);
  ok(await p.textContent('.sb-label') === 'Étape 2 / 3', 'label Étape 2 / 3');
  const x1 = await vx();
  ok(Math.abs(x1 - (x0 + (await p.$eval('.sb-line', (e) => e.getBoundingClientRect().width - 64)) / 3)) < 3, 'vehicle at 1/3');
  await p.screenshot({ path: 'f13-step.png' });
  // 2 more steps (right first time)
  for (let i = 0; i < 2; i++) { const c = await p.evaluate(() => ERM.App.current()); await click(c.answer); await p.waitForTimeout(1500); }
  ok(await p.isVisible('#arrival'), 'arrival shown');
  ok(await p.isVisible('#arrival .pc-text .listen-btn'), 'postcard listen button');
  await p.click('#arrival .pc-text .listen-btn');
  const said2 = await p.evaluate(() => window.__said.slice(-1)[0].text);
  ok(/^Bienvenue à Metz !/.test(said2), 'arrival speech: ' + said2);
  await p.screenshot({ path: 'f13-arrival.png' });
  await p.click('#btn-next-dest');
  // mentor
  const stars = await p.evaluate(() => ERM.App.state().stars);
  await p.click('#btn-mentor');
  const gate = await p.textContent('#mentor-body p'); const m = gate.match(/(\d+) × (\d+)/);
  await p.fill('#mentor-gate', String(m[1] * m[2])); await p.press('#mentor-gate', 'Enter');
  const rows = await p.$$eval('.bilan-row', (r) => r.map((e) => e.textContent));
  console.log(rows, await p.textContent('#bilan-trips'));
  ok(rows.length === 6, "6 competence rows");
  ok(/Trajets terminés sur la séance : 1/.test(await p.textContent('#bilan-trips')), 'trips = 1');
  const sess = await p.evaluate(() => ERM.App.session());
  const tot = Object.values(sess.cats).reduce((a, c) => a + c.done, 0), firsts = Object.values(sess.cats).reduce((a, c) => a + c.first, 0), errn = Object.values(sess.cats).reduce((a, c) => a + c.err, 0);
  ok(tot >= 1 && errn === 1 && firsts === tot - 1, `counts done=${tot} first=${firsts} err=${errn}`);
  ok(rows.some((r) => r.includes('⚠️')), 'warning icon shown');
  await p.screenshot({ path: 'f13-mentor.png' });
  await p.click('#bilan-reset');
  ok((await p.$$eval('.bilan-row', (r) => r.map((e) => e.textContent))).every((t) => /pas encore joué/.test(t)), 'reset empties rows');
  ok(/: 0$/.test(await p.textContent('#bilan-trips')), 'reset trips');
  ok(await p.evaluate(() => ERM.App.state().stars) === stars && await p.evaluate(() => ERM.App.state().trips) === 1, 'stars and trips kept');
  await p.keyboard.press('Escape');
  // all games' speech
  for (const game of ['route', 'station', 'peage', 'parking']) for (let i = 0; i < 4; i++) {
    const t = await p.evaluate((g) => { const W = ERM.App.world(); W.current = "strasbourg"; ERM.App.state().fuel = 100; ERM.App.state().mentorNotion = null; W.leg = { from: 'strasbourg', to: 'metz', game: g, q: 0 }; ERM.App.startLeg(); return ERM.App.questionSpeech(); }, game);
    if (i === 0) console.log(game, '->', t);
    ok(t.length > 8 && !/undefined|NaN|\[object/.test(t), game + ' speech ok');
  }
  // no speech support
  const q = await mk({ width: 390, height: 800 }, () => { Object.defineProperty(window, 'speechSynthesis', { configurable: true, value: undefined }); delete window.speechSynthesis; delete window.SpeechSynthesisUtterance; });
  await q.evaluate(() => { ERM.App.enterFree('france'); const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'metz', game: 'route', q: 0 }; ERM.App.startLeg(); });
  ok(!(await q.isVisible('#btn-listen')), 'button hidden without speech support');
  await q.screenshot({ path: 'f13-mobile.png' });
  const r = await mk({ width: 390, height: 800 }, MOCK);
  await r.evaluate(() => { ERM.App.enterFree('europe'); const W = ERM.App.world(); W.current = 'strasbourg'; W.leg = { from: 'strasbourg', to: 'kehl', game: 'peage', q: 0 }; ERM.App.startLeg(); });
  await r.screenshot({ path: 'f13-mobile2.png' });
  console.log('ERRORS:', errs.length ? errs : 'none'); await b.close();
})();
