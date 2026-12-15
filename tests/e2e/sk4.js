/* Phase 8 : Mentor — vue, déblocage, retour, parcours imposé, détente, tables, suggestions, bloc futur. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const sk = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.skills())));
async function openMentor(p) {
  await p.click('#btn-mentor');
  const t = await p.textContent('#mentor-body p'); const m = t.match(/(\d+) × (\d+)/);
  if (m) { await p.fill('#mentor-gate', String(m[1] * m[2])); await p.press('#mentor-gate', 'Enter'); }
  await p.waitForSelector('.skills-box');
}
const two = async (p, text, nth = 0) => { const b = p.locator('.skill-btn', { hasText: text }).nth(nth); await b.click(); await p.locator('.skill-btn', { hasText: /Sûr/ }).first().click(); };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const mk = async (init) => {
    const ctx = await b.newContext({ viewport: { width: 768, height: 1024 } });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    if (init) await ctx.addInitScript(init);
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
    await p.goto(INDEX_URL); await p.waitForTimeout(300); return p;
  };
  let p = await mk();
  await openMentor(p);
  ok(await p.$$eval('.skill-row:not(.sub)', (e) => e.length) === 3 && await p.$$eval('.skill-row.sub', (e) => e.length) === 2, '3 parcours + 2 calculs de problèmes');
  ok((await p.textContent('.skill-row')).includes('1A'), 'étape courante affichée');
  // un seul toucher ne change rien ; deux touchers débloquent
  await p.locator('.skill-btn', { hasText: 'Débloquer' }).first().click();
  ok((await sk(p)).tracks.add.pos === 0, 'premier toucher : demande de confirmation seulement');
  await p.locator('.skill-btn', { hasText: /Sûr/ }).first().click();
  let s = await sk(p);
  ok(s.tracks.add.pos === 1 && s.tracks.add.ok[0] === 2 && s.log.length === 1, 'déblocage : étape 1B, 1A marquée débloquée, journal');
  await two(p, 'Revenir');
  s = await sk(p); ok(s.tracks.add.pos === 0 && s.tracks.add.ok[0] === 2, 'retour : 1A, acquis conservés');
  await two(p, 'Se concentrer', 1);
  s = await sk(p); ok(s.focus === 'sub', 'parcours imposé : soustractions');
  await p.locator('.skill-btn', { hasText: '×2 à ×5' }).click();
  ok((await sk(p)).options.tables === 2, 'tables activées (2)');
  await p.locator('.skill-btn', { hasText: 'Désactivées' }).click();
  ok((await sk(p)).options.tables === 0, 'tables désactivées');
  await p.uncheck('#skill-detente');
  ok((await sk(p)).detente === false, 'détente désactivée');
  await two(p, 'Débloquer', 3);   // 4e bouton « Débloquer » : calcul des additions en problème
  s = await sk(p); ok(s.tracks.prob.calc.add.pos === 1, 'calcul : palier débloqué');
  await two(p, 'Remettre à zéro', 0);
  s = await sk(p); ok(s.tracks.add.pos === 0 && s.tracks.add.ok.every((x) => x === 0), 'remise à zéro du parcours additions');
  await p.screenshot({ path: 'sk4.png' });
  // suggestions
  await p.evaluate(() => { const sk = ERM.App.skills(); const t = sk.tracks.sub; t.rec = ['A', 'A', 'A']; });
  await p.keyboard.press('Escape'); await openMentor(p);
  ok((await p.textContent('.skills-box')).includes('abandonnées'), 'suggestion affichée (abandons)');
  ok((await sk(p)).tracks.sub.pos === 0, 'aucune action automatique');
  ok(await p.$eval('#mentor-body', (e) => e.scrollWidth <= e.clientWidth + 1), 'pas de débordement horizontal (tablette)');
  // bloc futur
  p = await mk(() => { if (!localStorage.getItem('euroRouteMaths.v1')) localStorage.setItem('euroRouteMaths.v1', JSON.stringify({ version: 4, skills: { v: 9, x: 1 } })); });
  await openMentor(p);
  ok((await p.textContent('.skills-box')).includes('version plus récente') && await p.$('.skill-row') === null, 'bloc futur : message, aucune commande');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.slice(0, 2));
  console.log('FAILS', fails); await b.close(); process.exit(fails ? 1 : 0);
})();
