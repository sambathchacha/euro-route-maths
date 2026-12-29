/* Exercices variés : trous, suite, décomposition, comparaison, droite numérique, problèmes du voyage.
 * Tous les formats × 4 mini-jeux × 3 niveaux, paysage et portrait ; séance préparée du Mentor ; « Mes progrès ». */
const { INDEX_URL } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const words = (t) => t.trim().split(/\s+/).length;
const TYPE = { hole: 'trous', missing: 'manquant', decomp: 'decomp', compare: 'comparer', line: 'droite', trip: 'voyage' };
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [vn, vp] of [['paysage', { width: 1024, height: 768 }], ['portrait', { width: 768, height: 1024 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(INDEX_URL); await p.waitForTimeout(300);
    await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.atlas-go'); await p.waitForSelector('#leg-map');
    const bad = []; let n = 0, stamps = 0, scroll = 0, helped = 0, guided = 0, listen = 0;
    const kinds = new Set();
    for (const kind of Object.keys(TYPE)) for (const game of ['route', 'station', 'peage', 'parking']) for (const pos of [0, 2, 5]) {
      const c = await p.evaluate(([k, g, ps]) => {
        const S = ERM.App.state(), sk = ERM.App.skills(); sk.tracks.add.pos = ps; sk.tracks.sub.pos = ps; sk.focus = null; sk.detente = true;
        S.plan = ERM.Progress.cleanPlan({ minutes: 10, skills: ['add', 'sub'], types: [k], games: [g], done: 0, at: ERM.Progress.todayStr() });
        ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: g, q: 0 }; ERM.App.startLeg(); return ERM.App.current();
      }, [TYPE[kind], game, pos]);
      const tag = `${kind}/${game}/niveau ${pos + 1}`; n++;
      if (c.kind !== 'fmt' || c.fmt !== kind) { bad.push(`${tag} : reçu ${c.kind}/${c.fmt}`); continue; }
      kinds.add(kind);
      if (words(c.consigne) >= 10) bad.push(`${tag} : consigne longue « ${c.consigne} »`);
      const story = await p.evaluate(() => [...document.querySelectorAll('#play .fmt-story')].map((e) => e.textContent).join(' '));
      if (story.split(/(?<=[.!?])\s+/).some((s) => words(s) > 12)) bad.push(`${tag} : phrase longue « ${story} »`);
      const g = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, sh: document.documentElement.scrollHeight, ih: innerHeight,
        small: [...document.querySelectorAll('#play button:not([disabled]), #play .kp-key')].map((x) => x.getBoundingClientRect()).filter((r) => r.width && (r.width < 55.5 || r.height < 55.5)).length,
        listen: !!document.getElementById('btn-listen'), say: ERM.App.questionSpeech() }));
      if (g.sw > g.cw) bad.push(`${tag} : défilement horizontal`);
      if (g.small) bad.push(`${tag} : ${g.small} bouton(s) < 56 px`);
      if (vn === 'paysage' && g.sh > g.ih + 1) { scroll++; bad.push(`${tag} : défilement vertical ${g.sh} > ${g.ih}`); }
      if (g.listen && g.say.length > c.consigne.length) listen++; else bad.push(`${tag} : lecture audio sans contenu`);
      if (new RegExp(`(^|\\s)${c.answer}(\\s|\\.|$)`).test(g.say) && c.answerType === 'num' && !c.text && !(c.prompt || '').split(/\D+/).includes(c.answer)) bad.push(`${tag} : la lecture donne la réponse « ${g.say} »`);
      // 1) mauvaise réponse : aide visible, pas de verrouillage, pas de sanction
      if (pos === 0) {
        if (c.answerType === 'num') { const w = String((Number(c.answer) + 3) % 100); for (const d of w) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok'); }
        else if (c.answerType === 'choice') { const o = c.options.find((x) => x.id !== c.answer); await p.click(`.fmt-pick[data-id="${o.id}"]`); }
        else { await p.click('.fmt-linectl .go'); }
        await p.waitForSelector('#feedback.ko', { timeout: 3000 }).catch(() => bad.push(`${tag} : erreur non signalée`));
        if (await p.$('#hint:not([hidden])')) helped++; else bad.push(`${tag} : pas d'aide après l'erreur`);
        const st = await p.evaluate(() => ERM.App.state().stars);
        await p.waitForTimeout(500);
        if (c.answerType === 'num' && c.guided) {   // 2 erreurs de plus → pas à pas
          for (let e = 0; e < 2; e++) { const w = String((Number(c.answer) + 4 + e) % 100); for (const d of w) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok'); await p.waitForTimeout(520); }
          if (await p.$('#hint .guided')) guided++; else bad.push(`${tag} : pas à pas absent à la 3ᵉ erreur`);
        }
        if (st !== await p.evaluate(() => ERM.App.state().stars)) bad.push(`${tag} : étoile modifiée par une erreur`);
      }
      // 2) bonne réponse
      if (c.answerType === 'num') { for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok'); }
      else if (c.answerType === 'choice') await p.click(`.fmt-pick[data-id="${c.answer}"]`);
      else { const t = c.line.target; for (let i = 0; i < 40; i++) { const v = Number(await p.textContent('.fmt-lineval')); if (v === t) break; await p.click(v < t ? '[aria-label="Avancer"]' : '[aria-label="Reculer"]'); } await p.click('.fmt-linectl .go'); }
      await p.waitForSelector('#feedback.ok', { timeout: 5000 }).catch(() => bad.push(`${tag} : bonne réponse non reconnue`));
      if (await p.$('.win-stamp')) stamps++; else bad.push(`${tag} : pas d'animation de réussite`);
      if (await p.evaluate(() => { const s = ERM.App.skills(); return JSON.stringify(s.tracks.add.win) + JSON.stringify(s.tracks.sub.win); }) !== '[][]') bad.push(`${tag} : a touché une fenêtre de maîtrise`);
    }
    ok(bad.length === 0, `${vn} : ${n} situations (6 formats × 4 mini-jeux × 3 niveaux)` + (bad.length ? '\n   ' + bad.slice(0, 14).join('\n   ') : ''));
    ok(kinds.size === 6, `${vn} : les 6 formats servis`);
    ok(stamps === n, `${vn} : animation de réussite partout (${stamps}/${n})`);
    ok(helped >= 20 && guided >= 3, `${vn} : aide après erreur (${helped}) et pas à pas (${guided})`);
    if (vn === 'paysage') ok(scroll === 0, 'paysage : aucun exercice varié ne défile');
    if (vn === 'portrait') {
      // Séance préparée : l'interface propose objectif, types et mini-jeux ; la séance les respecte.
      await p.evaluate(() => { ERM.App.state().plan = null; });
      await p.click('#btn-mentor');
      const t = await p.textContent('#mentor-body'); const m = t.match(/(\d) × (\d)/);
      if (m) { await p.fill('#mentor-gate', String(m[1] * m[2])); await p.keyboard.press('Enter'); }
      await p.waitForSelector('#plan-box');
      ok(await p.$$eval('#plan-types input', (a) => a.length) === 8 && await p.$$eval('#plan-games input', (a) => a.length) === 4 && await p.$$eval('#plan-obj button', (a) => a.length) === 3, 'Mentor : 8 types, 4 mini-jeux, 3 objectifs');
      await p.click('#plan-box [data-obj="revoir"]'); await p.check('#plan-types [data-type="trous"]'); await p.check('#plan-types [data-type="droite"]'); await p.check('#plan-games [data-game="parking"]'); await p.click('#plan-go');
      const st = await p.textContent('#plan-state'); ok(/Revoir/.test(st) && /trous/.test(st) && /Droite/.test(st) && /Parking/.test(st), 'Mentor : séance affichée avec objectif, types et jeux (' + st + ')');
      await p.click('#mentor-close');
      const seen = new Set(), games = new Set();
      for (let i = 0; i < 24; i++) {
        const g = await p.evaluate(() => ERM.App.chooseGame()); games.add(g);
        const c = await p.evaluate((gg) => { ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: gg, q: 0 }; ERM.App.startLeg(); return ERM.App.current(); }, g);
        seen.add(c.kind === 'fmt' ? c.fmt : c.kind);
      }
      ok([...games].join() === 'parking', 'séance : seul le parking est proposé (' + [...games] + ')');
      ok([...seen].every((k) => k === 'hole' || k === 'line'), 'séance : seulement trous et droite (' + [...seen] + ')');
      ok(seen.size === 2, 'séance : les deux formats sortent');
      // bilan : formats cités
      await p.evaluate(() => { for (const k of ['hole', 'hole', 'hole']) { const s = ERM.App.session(); s.ex++; s.fmts[k] = s.fmts[k] || { done: 0, first: 0 }; s.fmts[k].done++; s.fmts[k].first++; } });
      await p.click('#btn-mentor'); await p.waitForSelector('#session-detail');
      const d = await p.textContent('#session-detail'); ok(/Exercices variés : Calculs à trous \(3\/3\)/.test(d) && /Réussites : .*calculs à trous/.test(d) && /À retravailler/.test(d), 'bilan : exercices variés, réussites, à retravailler');
      await p.click('#mentor-close');
      // Mes progrès
      await p.evaluate(() => { const sk = ERM.App.skills(); sk.tracks.add.ok[0] = 1; sk.tracks.add.pos = 1; sk.tracks.sub.stat[0].h = 2; const W = ERM.App.world(); W.leg = null; ERM.App.state().current = ERM.App.state().current || 'strasbourg'; });
      await p.evaluate(() => document.querySelector('#btn-home') && document.querySelector('#btn-home').click());
      await p.waitForSelector('#btn-progress', { timeout: 4000 }).catch(() => {});
      if (await p.$('#btn-progress')) {
        await p.click('#btn-progress');
        const t2 = await p.textContent('#progress'); ok(/Additions/.test(t2) && /★/.test(t2) && /persévérance/.test(t2), '« Mes progrès » : étapes et persévérance');
        ok(!/%|\d+\/10/.test(t2), '« Mes progrès » : aucun pourcentage ni fenêtre de maîtrise');
        const sm = await p.$$eval('#progress button', (a) => a.map((x) => x.getBoundingClientRect().height)); ok(sm.every((x) => x >= 55.5), '« Mes progrès » : bouton ≥ 56 px');
        await p.click('#progress-close');
      } else ok(false, 'bouton « Mes progrès » introuvable');
    }
    await ctx.close();
  }
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close();
  console.log('FAILS ' + fails); process.exit(fails ? 1 : 0);
})();
