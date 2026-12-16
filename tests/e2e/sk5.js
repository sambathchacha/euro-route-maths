/* Phase 9 : carte bonus gagnée à la validation d'une étape, fête non bloquante, album. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 768, height: 1024 } });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]');
  await p.click('.city-btn[data-city="strasbourg"]', { force: true });
  await p.click('.dest-btn >> nth=0', { force: true });
  await p.waitForSelector('#leg-map');
  // 9 réussites seules sur la fenêtre : la prochaine bonne réponse du premier essai valide 1A
  await p.evaluate(() => { const sk = ERM.App.skills(); sk.focus = 'add'; sk.tracks.add.win = ['F', 'F', 'F', 'F', 'F', 'F', 'F', 'F', 'F']; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: 'route', q: 0 }; ERM.App.startLeg(); });
  const c = await p.evaluate(() => ERM.App.current());
  for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`);
  await p.click('.kp-key.ok');
  await p.waitForSelector('.bonus-toast');
  const s = await p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.skills())));
  ok(s.rewards.includes('add:0') && s.tracks.add.pos === 1 && s.tracks.add.ok[0] === 1, 'étape 1A validée, carte add:0 gagnée, passage en 1B');
  ok((await p.textContent('.bonus-toast')).includes('Nouvelle carte'), 'fête : ' + await p.textContent('.bonus-toast'));
  ok(await p.$eval('.bonus-toast .skill-btn', (e) => e.getBoundingClientRect().height >= 40), 'bouton Voir utilisable');
  await p.waitForSelector('#feedback.ok');
  await p.waitForSelector('.keypad'); // le jeu continue sans blocage
  await p.click('.bonus-toast .skill-btn');
  await p.waitForSelector('#album:not([hidden]) .bonus-card');
  ok((await p.textContent('#album-body')).includes('Le TGV'), 'album : la carte bonus s’affiche');
  await p.keyboard.press('Escape');
  // une étape déjà gagnée ne redonne pas de carte
  ok((await p.evaluate(() => ERM.App.skills().rewards.filter((r) => r === 'add:0').length)) === 1, 'pas de doublon');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.slice(0, 2));
  console.log('FAILS', fails); await b.close(); process.exit(fails ? 1 : 0);
})();
