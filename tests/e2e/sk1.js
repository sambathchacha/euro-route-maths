/* Phase 5 : pavé numérique, reconnaissance d'erreurs, échelle d'aides, enregistrement des parcours, abandon, tablette portrait. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const sk = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.skills())));
const tot = (s, tr, k) => s.tracks[tr].stat.reduce((a, x) => a + x[k], 0);
async function type(p, str) { for (const d of String(str)) await p.click(`.kp-key.num:text-is("${d}")`); }
async function wrongNumber(p) { const a = await p.evaluate(() => Number(ERM.App.current().answer)); return a + 3; }
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 768, height: 1024 } });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.evaluate(() => { ERM.App.state().mentorNotion = 'addsub'; });
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]');
  await p.click('.city-btn[data-city="strasbourg"]', { force: true });
  await p.click('.dest-btn >> nth=0', { force: true });
  await p.waitForSelector('.keypad');
  ok(await p.$('.lane-sign') === null, 'pas de voies pour une question de parcours');
  const q = await p.evaluate(() => ERM.App.current());
  ok(q.kind === 'arith' && /^\d+ [+−] \d+ = \?$/.test(q.prompt), 'question de calcul : ' + q.prompt);
  ok(await p.textContent('.arith-prompt span') === `${q.a} ${q.op === 'add' ? '+' : '−'} ${q.b} =`, 'la question est affichée sans le résultat');
  // Taille des touches et visibilité complète (tablette portrait)
  const geo = await p.evaluate(() => {
    const keys = [...document.querySelectorAll('.kp-key')].map((k) => { const r = k.getBoundingClientRect(); return [r.width, r.height, r.bottom]; });
    const ck = document.querySelector('.cockpit-slot').getBoundingClientRect(), kp = document.querySelector('.keypad').getBoundingClientRect();
    return { n: keys.length, min: Math.min(...keys.flat().filter((_, i) => i % 3 < 2)), keysBottom: Math.max(...keys.map((k) => k[2])), ckTop: ck.top, vh: innerHeight, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, kpBottom: kp.bottom };
  });
  ok(geo.n === 12 && geo.min >= 56, 'touches du pavé ≥ 56 px : ' + geo.min);
  ok(geo.sw <= geo.cw, 'pas de défilement horizontal');
  ok(geo.keysBottom <= geo.vh, 'pavé entièrement visible en tablette portrait (bas ' + Math.round(geo.keysBottom) + ' / ' + geo.vh + ')');
  await p.screenshot({ path: 'sk1-tablet.png' });
  // Mauvaise réponse avec double appui rapide : une seule erreur
  const w = await wrongNumber(p);
  await type(p, w);
  await p.dblclick('.kp-key.ok');
  await p.waitForTimeout(150);
  ok(await p.evaluate(() => document.querySelector('#hint').hidden === false), 'aide visible après une erreur');
  const fb = await p.textContent('#feedback');
  ok(fb.length > 0 && fb.split(/\s+/).length < 10, 'message court : ' + fb);
  ok(await p.evaluate(() => document.querySelector('.kp-display').textContent === ''), 'saisie effacée après une erreur');
  let s = await sk(p);
  const tr = q.track;
  ok(await p.evaluate(() => ERM.App.session().cats.add || ERM.App.session().cats.sub ? true : false), 'séance : erreur comptée');
  const errCount = await p.evaluate(() => { const c = ERM.App.session().cats; return (c.add ? c.add.err : 0) + (c.sub ? c.sub.err : 0); });
  ok(errCount === 1, 'double appui = une seule erreur (' + errCount + ')');
  // 2e et 3e erreurs : échelle d'aides
  await p.waitForTimeout(600);
  await type(p, w); await p.click('.kp-key.ok'); await p.waitForTimeout(600);
  ok(await p.$('.guided') === null, 'pas de pas-à-pas à la 2e erreur');
  await type(p, w); await p.click('.kp-key.ok'); await p.waitForTimeout(150);
  ok(await p.$('.guided li') !== null, 'pas-à-pas à la 3e erreur');
  await p.waitForTimeout(600);
  // Réussite après aide : H
  await type(p, q.answer); await p.click('.kp-key.ok');
  await p.waitForTimeout(100);
  s = await sk(p);
  ok(s.tracks[tr].win.join('') === 'H' && tot(s, tr, 'h') === 1 && tot(s, tr, 'e') === 3, 'réussite avec aide enregistrée (fenêtre ' + s.tracks[tr].win.join('') + ', erreurs ' + tot(s, tr, 'e') + ')');
  const st = await p.evaluate(() => ERM.App.state().stars);
  ok(st >= 1, 'étoile gagnée malgré les erreurs');
  await p.click('#feedback', { force: true });
  await p.waitForSelector('.keypad:not(:has(.kp-key:disabled))', { timeout: 4000 });
  // Question suivante : réussite au 1er essai au clavier physique
  const q2 = await p.evaluate(() => ERM.App.current());
  await p.keyboard.type(q2.answer); await p.keyboard.press('Enter');
  await p.waitForTimeout(100);
  s = await sk(p);
  ok(s.tracks[q2.track].win.includes('F'), 'réussite seule au clavier physique');
  ok(await p.evaluate(() => ERM.App.current().answer) !== undefined, 'jeu toujours actif');
  await p.waitForTimeout(1500);
  // Abandon : un chiffre saisi puis on quitte la question
  const q3 = await p.evaluate(() => ERM.App.current());
  await p.click(`.kp-key.num:text-is("${q3.answer[0]}")`);
  const before = await sk(p);
  await p.evaluate(() => ERM.App.startLeg());
  await p.waitForTimeout(100);
  s = await sk(p);
  ok(tot(s, q3.track, 'ab') === tot(before, q3.track, 'ab') + 1, 'abandon enregistré');
  ok(!s.tracks[q3.track].win.includes('A'), 'abandon jamais dans la fenêtre de validation');
  // Lecture vocale conservée
  const speech = await p.evaluate(() => ERM.App.questionSpeech());
  ok(/plus|moins/.test(speech) && /combien/.test(speech), 'lecture : ' + speech);
  console.log('FAILS', fails, 'ERRORS:', errs.length, [...new Set(errs)].slice(0, 4)); await b.close();
  process.exit(fails || errs.length ? 1 : 0);
})();
