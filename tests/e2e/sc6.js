/* Matériel « Je manipule », aide selon l'erreur, pas à pas interactif, problème avec objets. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
(async () => {
  const b = await chromium.launch(); const errs = [];
  const ctx = await b.newContext({ viewport: { width: 1024, height: 768 }, hasTouch: true });
  await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
  const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
  await p.goto(INDEX_URL); await p.waitForTimeout(300);
  await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
  const start = async (focus, kind, pos) => {
    for (let i = 0; i < 60; i++) {
      await p.evaluate(([f, ps]) => { const sk = ERM.App.skills(); sk.focus = f; if (ps !== undefined && f !== 'prob') sk.tracks[f].pos = ps; ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: 'route', q: 0 }; ERM.App.startLeg(); }, [focus, pos]);
      const c = await p.evaluate(() => ERM.App.current()); if (c.kind === kind) return c;
    }
  };
  const type = async (s) => { for (const d of String(s)) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok'); };
  // 1. manipuler avant de répondre : ni erreur ni aide comptée
  let c = await start('add', 'arith', 2);
  await p.click('#manip-btn');
  ok(Number(await p.textContent('.tb-total')) === c.a, 'je manipule : la planche démarre à ' + c.a);
  await p.click('.tb-btn[data-d="1"]');
  ok(Number(await p.textContent('.tb-total')) === c.a + 1, 'je manipule : +1');
  const st = await p.evaluate(() => ({ e: ERM.App.skills().tracks.add.stat.reduce((a, x) => a + x.e, 0) }));
  ok(st.e === 0, 'manipuler ne compte pas comme une erreur');
  // 2. trois erreurs → pas à pas interactif
  for (let i = 0; i < 3; i++) { await type(Number(c.answer) + 1 + i); await p.waitForTimeout(500); }
  await p.waitForSelector('.guided-list');
  const steps = await p.evaluate(() => ERM.App.current().guided);
  const answers = steps.map((t) => (/= (-?\d+)$/.exec(t) || [])[1]);
  const ins = await p.$$('.guided-in');
  ok(ins.length === steps.length, 'pas à pas : ' + steps.length + ' étape(s) à compléter');
  ok(ins.length < 2 || await ins[1].isDisabled(), 'pas à pas : une seule étape ouverte à la fois');
  const bad = answers[0].split('').map((d) => String((Number(d) + 1) % 10)).join('');
  await p.fill('.guided-in >> nth=0', bad);
  await p.waitForTimeout(100);
  ok(await p.evaluate(() => !document.querySelector('.guided-step.ok')), 'pas à pas : une mauvaise saisie ne valide rien');
  for (let i = 0; i < ins.length; i++) { await p.fill(`.guided-in >> nth=${i}`, answers[i]); await p.waitForTimeout(80); }
  ok((await p.$$('.guided-step.ok')).length === ins.length, 'pas à pas : toutes les étapes complétées');
  ok(await p.evaluate(() => document.querySelector('.kp-display').textContent === ''), 'la saisie du pas à pas n’écrit pas dans le pavé');
  await type(c.answer); await p.waitForSelector('#feedback.ok');
  await p.waitForTimeout(1500);
  // 3. problème : matériel avec objet, aide selon l'erreur
  c = await start('prob', 'problem');
  await p.click('#manip-btn');
  ok(await p.$('.tb') !== null, 'problème : matériel manipulable');
  if (c.a + c.b <= 30) ok(await p.$('.tb-obj') !== null, 'problème : de vrais objets (petits nombres)');
  await p.click(`.num-chip[data-v="${c.a}"] >> nth=0`); await p.click(`.num-chip[data-v="${c.b}"] >> nth=0`);
  await p.click(`.op-btn[aria-label="${c.main === '+' ? 'Enlever' : 'Ajouter'}"]`); await p.click('.problem-go');
  await p.waitForSelector('#hint:not([hidden]) .tb');
  ok(/Joue l’histoire|plus ou moins|Attention/.test(await p.textContent('#hint')), 'aide du problème adaptée à l’erreur (op_wrong / piège)');
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
