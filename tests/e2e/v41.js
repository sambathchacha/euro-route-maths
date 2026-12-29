/* V4.1 : schéma en barres, cohérence de la réponse et vérification, échanges manipulés sur la planche, suivi du Mentor dans le temps,
 * séance conseillée (aucun palier modifié), téléphone portrait sans défilement horizontal. */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const cur = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.current())));
const sk = (p) => p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.skills())));
async function pick(p, values) { const used = {}; for (const v of values) { const k = used[v] || 0; used[v] = k + 1; await p.locator(`.num-chip[data-v="${v}"]`).nth(k).click(); } }
const newLeg = (p, game) => p.evaluate((g) => { ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg ? W.leg.from : 'strasbourg', to: W.leg ? W.leg.to : 'metz', game: g || 'route', q: 0 }; ERM.App.startLeg(); return ERM.App.current(); }, game);
const keys = async (p, s) => { for (const d of String(s)) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok'); };
async function problem(p, pos, main) {
  for (let i = 0; i < 60; i++) {
    await p.evaluate((x) => { const s = ERM.App.skills(); s.focus = 'prob'; s.tracks.prob.pos = x; s.tracks.prob.win = []; s.tracks.prob.rec = []; }, pos);
    const c = await newLeg(p, 'route'); if (c.kind === 'problem' && (!main || c.main === main)) return c;
  }
  return null;
}
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const vp of [{ width: 1024, height: 768 }, { width: 390, height: 844 }]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    const tag = `${vp.width}×${vp.height}`;
    await p.goto(INDEX_URL); await p.waitForTimeout(300);
    await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.atlas-go'); await p.waitForSelector('#leg-map');

    // ---- 1. Schéma en barres (étape 6, soustraction) : la quantité cherchée est « ? », la réponse n'apparaît pas ----
    let c = await problem(p, 3, '−');
    const st0 = (await sk(p)).tracks.prob.stat[3];
    ok(!!c, tag + ' problème 6A soustraction');
    await p.click('.schema-btn');
    const sb = await p.evaluate(() => ({ txt: document.querySelector('#hint .sb').textContent, unk: document.querySelectorAll('#hint .sb-unknown').length }));
    ok(sb.unk === 1 && sb.txt.includes(String(c.a)) && sb.txt.includes(String(c.b)), tag + ' schéma : les deux nombres et une seule inconnue');
    ok(!new RegExp(`(^|\\D)${c.answer}(\\D|$)`).test(sb.txt.replace(String(c.a), '').replace(String(c.b), '')), tag + ' schéma : la réponse n’est pas donnée');
    ok(await p.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1), tag + ' schéma : aucun défilement horizontal');
    const bh = await p.evaluate(() => document.querySelector('.schema-btn').getBoundingClientRect().height); ok(bh >= 55.5, tag + ' bouton schéma ≥ 56 px');

    // ---- 2. Étape du calcul : réponse invraisemblable → vérifier la cohérence ; bonne réponse → ligne de vérification ----
    await pick(p, [c.a, c.b]); await p.click(`.op-btn[data-sig="${c.main}"]`); await p.click('.problem-go');
    await p.waitForSelector('.keypad');
    await keys(p, c.a + c.b > 99 ? c.a : c.a + c.b);
    ok(/plus petite que/.test(await p.textContent('#feedback')), tag + ' réponse plus grande que le départ : on fait vérifier la cohérence');
    await p.waitForTimeout(700);
    await keys(p, c.answer); await p.waitForSelector('#feedback.ok');
    const st1 = (await sk(p)).tracks.prob.stat[3];
    ok(st1.h === st0.h + 1 && st1.f === st0.f, tag + ' schéma utilisé : réussite accompagnée (H), jamais autonome, sans pénalité');
    const chk = await p.textContent('#feedback .check-line');
    ok(/bien relu l’histoire|corrigé ton calcul|à leur place/.test(await p.textContent('#feedback')), tag + ' encouragement ciblé sur ce qui a été corrigé');
    ok(new RegExp(`${c.answer} \\+ ${c.b} = ${c.a}`).test(chk), tag + ' vérification par l’opération inverse : ' + chk);

    // ---- 3. Planche : 10 cubes s'échangent contre une barre sur le geste de l'enfant ----
    let a;
    for (let i = 0; i < 60; i++) {
      await p.evaluate(() => { const s = ERM.App.skills(); s.focus = 'add'; s.tracks.add.pos = 3; });
      a = await newLeg(p, 'route'); if (a.kind === 'arith' && a.op === 'add' && a.pos === 3 && a.a <= 80) break;
    }
    ok(a.kind === 'arith' && a.op === 'add', tag + ' addition tirée');
    await p.click('#manip-btn');
    for (let k = 0; k < 10 - (a.a % 10); k++) await p.click('.tb-btn[data-d="1"]');
    ok(await p.isVisible('.tb-swap') && await p.isDisabled('.tb-btn[data-d="1"]'), tag + ' 10 cubes : échange proposé, +1 en attente');
    const v0 = a.a + 10 - (a.a % 10);
    ok(Number(await p.textContent('.tb-total')) === v0, tag + ' la valeur reste juste avant l’échange');
    await p.click('.tb-swap');
    ok(!(await p.isVisible('.tb-swap')) && Number(await p.textContent('.tb-total')) === v0 && await p.evaluate(() => document.querySelectorAll('.tb-area .units .cube').length === 0), tag + ' après l’échange : une barre de plus, aucun cube');
    ok(!(await p.isDisabled('.tb-btn[data-d="1"]')), tag + ' on peut continuer à ajouter');

    // ---- 3 bis. Droite : bonds notés, « encore … » sans jamais donner l'arrivée ----
    await p.click('.line-btn');
    ok(/Il faut avancer de \d+/.test(await p.textContent('.il-trail')), tag + ' droite : la longueur du bond total est rappelée');
    await p.click('.il .tb-btn[data-d="1"]');
    const tr = await p.textContent('.il-trail');
    ok(new RegExp(`Bonds : \\+1 · ${a.b > 1 ? 'encore ' + (a.b - 1) : 'c’est tout'}`).test(tr), tag + ' droite : ' + tr);
    ok(!tr.includes(String(a.a + a.b)) || String(a.a + a.b) === String(a.b - 1), tag + ' droite : l’arrivée n’est pas écrite');

    // ---- 3 ter. Étape 1 : manipulation facultative, l'échange se fait seul ----
    for (let i = 0; i < 60; i++) {
      await p.evaluate(() => { const s = ERM.App.skills(); s.focus = 'add'; s.tracks.add.pos = 0; });
      a = await newLeg(p, 'route'); if (a.kind === 'arith' && a.op === 'add' && a.pos === 0) break;
    }
    await p.click('#manip-btn');
    for (let k = 0; k < 10 - (a.a % 10); k++) await p.click('.tb-btn[data-d="1"]');
    ok(!(await p.isVisible('.tb-swap')) && await p.evaluate(() => document.querySelectorAll('.tb-area .units .cube').length === 0) && Number(await p.textContent('.tb-total')) === a.a + 10 - (a.a % 10), tag + ' étape 1 : regroupement automatique, aucun geste imposé');

    // ---- 4. Mentor : suivi dans le temps, séance conseillée sans changer les paliers ----
    if (vp.width === 1024) {
      const before = await sk(p);
      await p.click('#btn-mentor'); const t = await p.textContent('#mentor-body'); const m = t.match(/(\d) × (\d)/); if (m) { await p.fill('#mentor-gate', String(m[1] * m[2])); await p.keyboard.press('Enter'); }
      await p.waitForSelector('#follow-box');
      ok(await p.isVisible('#follow-box .follow-chart') && await p.isVisible('#follow-autonomy'), 'Mentor : graphique par jour et tableau seul / avec aide');
      await p.click('#follow-plan');
      const plan = await p.evaluate(() => JSON.parse(JSON.stringify(ERM.App.state().plan)));
      const after = await sk(p);
      ok(plan && plan.minutes === 15 && plan.skills.length >= 1, 'séance conseillée préparée : ' + JSON.stringify(plan));
      ok(['add', 'sub', 'prob'].every((k) => after.tracks[k].pos === before.tracks[k].pos), 'aucun palier modifié par le conseil');
      ok(!(await p.isVisible('#follow-plan')), 'pas de second conseil pendant la séance');
      await p.click('#mentor-close');
    }
    await ctx.close();
  }
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
