/* Phase 7 : écrans des étapes 5 (compréhension seule) et 6 (résultat tapé), tablette portrait. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const sk = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.skills())));
const cur = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.current())));
async function start(p, pos, wanted) {
  for (let i = 0; i < 60; i++) {
    await p.evaluate((pp) => { ERM.App.state().fuel = 100; const sk = ERM.App.skills(); sk.focus = 'prob'; sk.tracks.prob.pos = pp; sk.tracks.prob.win = []; sk.tracks.prob.rec = []; const W = ERM.App.world(); W.leg = { from: W.leg ? W.leg.from : 'strasbourg', to: W.leg ? W.leg.to : 'metz', game: 'route', q: 0 }; ERM.App.startLeg(); }, pos);
    const c = await cur(p);
    if (!wanted || wanted(c)) return c;
  }
  throw new Error('question voulue introuvable');
}
async function pick(p, values) { // touche les nombres dans l'ordre (gère les doublons)
  const used = {};
  for (const v of values) { const k = used[v] || 0; used[v] = k + 1; await p.locator(`.num-chip[data-v="${v}"]`).nth(k).click(); }
}
const sign = (p, s) => p.click(`.op-btn[data-sig="${s}"]`);
async function type(p, str) { for (const d of String(str)) await p.click(`.kp-key.num:text-is("${d}")`); }
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 768, height: 1024 } });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage();
  p.on('pageerror', (e) => errs.push(e.message)); p.on('console', (m) => m.type() === 'error' && errs.push(m.text()));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]');
  await p.click('.city-btn[data-city="strasbourg"]', { force: true });
  await p.click('.dest-btn >> nth=0', { force: true });
  await p.waitForSelector('#leg-map');

  // ---- Étape 5 (5A) : compréhension seule ----
  let c = await start(p, 0, (q) => q.kind === 'problem' && q.main === '−');
  ok(c.posId === '5A' && ['retirer'].includes(c.situation), 'problème 5A : ' + c.text);
  ok(await p.$('.keypad') === null && await p.$('.lane-sign') === null, 'aucun pavé ni voie à l’étape 5');
  const geo = await p.evaluate(() => {
    const r = (s) => [...document.querySelectorAll(s)].map((e) => e.getBoundingClientRect());
    const act = document.querySelector('.problem-go').getBoundingClientRect();
    return { chips: Math.min(...r('.num-chip').map((x) => Math.min(x.width, x.height))), ops: Math.min(...r('.op-btn').map((x) => Math.min(x.width, x.height))), go: Math.min(act.width, act.height), bottom: act.bottom, vh: innerHeight, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, nops: r('.op-btn').length };
  });
  ok(geo.nops === 3 && geo.chips >= 56 && geo.ops >= 56 && geo.go >= 56, `cibles ≥ 56 px (chips ${Math.round(geo.chips)}, signes ${Math.round(geo.ops)})`);
  ok(geo.bottom <= geo.vh && geo.sw <= geo.cw, 'Valider visible, pas de défilement horizontal (tablette portrait)');
  await p.screenshot({ path: 'sk3-step5.png' });
  // mauvaise opération (bons nombres), double appui : une seule erreur
  await pick(p, [c.a, c.b]); await sign(p, '+');
  await p.dblclick('.problem-go'); await p.waitForTimeout(200);
  ok(await p.evaluate(() => document.querySelector('#hint').hidden === false), 'aide après erreur');
  ok(((await p.textContent('#feedback')).split(/\s+/).length) < 10, 'message court : ' + await p.textContent('#feedback'));
  ok((await p.evaluate(() => ERM.App.session().cats.prob.err)) === 1, 'double appui = une seule erreur');
  await p.waitForTimeout(600);
  await p.click('.problem-go'); await p.waitForTimeout(300);   // 2e erreur
  ok(await p.$$eval('.num-chip.hl', (e) => e.length) === 2, '2e erreur : les nombres utiles sont soulignés');
  await p.waitForTimeout(600);
  await p.click('.btn-never', { timeout: 200 }).catch(() => {});
  await p.getByRole('button', { name: 'Tout effacer' }).click();
  await pick(p, [c.a, c.b]); await sign(p, '−'); await p.click('.problem-go');
  await p.waitForSelector('#feedback.ok');
  ok((await p.textContent('#feedback')).includes(`${c.a} − ${c.b} = ${c.result}`), 'le jeu affiche calcul et résultat : ' + await p.textContent('#feedback'));
  let s = await sk(p);
  ok(s.tracks.prob.win.join('') === 'H' && s.tracks.prob.stat[0].e === 2, 'compréhension : réussite avec aide, 2 erreurs');
  ok(s.tracks.prob.calc.add.win.length === 0 && s.tracks.prob.calc.sub.win.length === 0, 'étape 5 : aucun calcul enregistré');
  await p.waitForTimeout(1500);

  // ---- Donnée inutile (5C) ----
  c = await start(p, 2, (q) => q.variant === 'extra');
  await pick(p, [c.c, c.a]); await sign(p, c.main);
  await p.click('.problem-go'); await p.waitForTimeout(150);
  ok((await p.textContent('#feedback')).includes('servent'), 'donnée inutile : ' + await p.textContent('#feedback'));
  await p.waitForTimeout(600);
  await p.getByRole('button', { name: 'Tout effacer' }).click();
  await pick(p, [c.a, c.b]); await sign(p, c.main); await p.click('.problem-go'); await p.waitForSelector('#feedback.ok');
  ok((await sk(p)).tracks.prob.err.h_num_unused === 1, 'hypothèse num_unused enregistrée (prudente)');
  await p.waitForTimeout(1500);

  // ---- Étape 6 (6A) : résultat tapé, calcul enregistré séparément ----
  c = await start(p, 3, (q) => q.kind === 'problem' && q.situation === 'reunir');
  await pick(p, [c.a, c.b]); await sign(p, '+'); await p.click('.problem-go');
  await p.waitForSelector('.keypad');
  ok((await p.textContent('#consigne')).includes('résultat'), 'consigne : ' + await p.textContent('#consigne'));
  s = await sk(p);
  ok(s.tracks.prob.win.join('') === 'F', 'compréhension enregistrée dès la démarche (F)');
  ok(await p.$('.num-chip:not([disabled])') === null, 'le texte reste lisible, nombres inertes');
  await type(p, c.result + 2); await p.click('.kp-key.ok'); await p.waitForTimeout(700);
  await type(p, c.result); await p.click('.kp-key.ok'); await p.waitForSelector('#feedback.ok');
  s = await sk(p);
  ok(s.tracks.prob.calc.add.win.join('') === 'H' && s.tracks.prob.calc.add.stat[0].e === 1, 'calcul addition : réussite avec aide');
  ok(s.tracks.prob.win.join('') === 'F', 'la difficulté de calcul ne change pas la compréhension');
  await p.screenshot({ path: 'sk3-step6.png' });
  await p.waitForTimeout(1500);

  // ---- Démarche par complément (soustraction) ----
  c = await start(p, 3, (q) => q.kind === 'problem' && (q.situation === 'manque' || q.situation === 'comparer'));
  await pick(p, [c.b, c.a]); await sign(p, '?'); await p.click('.problem-go');
  await p.waitForSelector('.keypad');
  ok((await p.textContent('.arith-prompt')).replace(/\s+/g, ' ').includes(`${c.b} +`) && (await p.textContent('.arith-prompt')).includes(`= ${c.a}`), 'complément : ' + (await p.textContent('.arith-prompt')).replace(/\s+/g, ' '));
  await type(p, c.result); await p.click('.kp-key.ok'); await p.waitForSelector('#feedback.ok');
  s = await sk(p);
  ok(s.tracks.prob.calc.add.complement.n === 1 && s.tracks.prob.calc.add.win.length === 1, 'complément compté à part, hors fenêtre de validation');
  await p.waitForTimeout(1500);
  // ---- Abandon pendant la saisie du résultat ----
  c = await start(p, 3, (q) => q.kind === 'problem' && q.situation === 'retirer');
  await pick(p, [c.a, c.b]); await sign(p, '−'); await p.click('.problem-go'); await p.waitForSelector('.keypad');
  await type(p, '1');
  const before = await sk(p);
  await p.evaluate(() => ERM.App.startLeg()); await p.waitForTimeout(100);
  s = await sk(p);
  ok(s.tracks.prob.calc.sub.stat[0].ab === before.tracks.prob.calc.sub.stat[0].ab + 1, 'abandon du calcul enregistré à part');
  ok(!s.tracks.prob.calc.sub.win.includes('A'), 'jamais dans la fenêtre');
  // ---- Lecture vocale : le texte du problème ----
  c = await start(p, 1);
  const say = await p.evaluate(() => ERM.App.questionSpeech());
  ok(say.includes(c.sentences[0].split(' ')[0]) && say.includes(String(c.a)) && !say.includes('combien combien'), 'lecture : ' + say);
  ok(errs.length === 0, 'aucune erreur JS ' + errs.slice(0, 2));
  console.log('FAILS', fails); await b.close(); process.exit(fails ? 1 : 0);
})();
