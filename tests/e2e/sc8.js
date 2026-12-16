/* Ergonomie des scènes sur tous les niveaux : consignes courtes, boutons ≥ 56 px, paysage sans défilement, animation de réussite. */
const { INDEX_URL, typeAnswer } = require('./helpers');
const { chromium } = require('playwright');
let fails = 0; const ok = (c, m) => { console.log((c ? 'ok   ' : 'FAIL ') + m); if (!c) fails++; };
const words = (t) => t.trim().split(/\s+/).length;
(async () => {
  const b = await chromium.launch(); const errs = [];
  for (const [vn, vp] of [['paysage', { width: 1024, height: 768 }], ['portrait', { width: 768, height: 1024 }]]) {
    const ctx = await b.newContext({ viewport: vp, hasTouch: true });
    await ctx.route(/wikipedia\.org/, (r) => r.fulfill({ status: 200, contentType: 'application/json', body: '{}' }));
    const p = await ctx.newPage(); p.on('pageerror', (e) => errs.push(e.message));
    await p.goto(INDEX_URL); await p.waitForTimeout(300);
    await p.click('#btn-free'); await p.click('.free-card[data-map="europe"]'); await p.click('.city-btn[data-city="strasbourg"]', { force: true }); await p.click('.dest-btn >> nth=0', { force: true }); await p.waitForSelector('#leg-map');
    const bad = []; let arr = 0, rounds = 0, noScroll = 0, scrolls = 0, stamps = 0;
    const start = async (game, op, pos, q, pred) => {
      for (let i = 0; i < 80; i++) {
        await p.evaluate(([g, o, ps, qq]) => { const sk = ERM.App.skills(); sk.focus = o; sk.tracks[o].pos = ps; ERM.App.state().fuel = 100; const W = ERM.App.world(); W.leg = { from: W.leg.from, to: W.leg.to, game: g, q: qq }; ERM.App.startLeg(); }, [game, op, pos, q]);
        const c = await p.evaluate(() => ERM.App.current()); if (c.kind === 'arith' && (!pred || pred(c))) return c;
      }
    };
    for (const game of ['station', 'peage', 'parking']) for (const op of ['add', 'sub']) for (let pos = 0; pos < 6; pos++) {
      const c = await start(game, op, pos, 0);
      if (!c) { bad.push(`${game}/${op}/${pos} : aucune question`); continue; }
      rounds++;
      const tag = `${game}/${op}/niveau ${pos + 1}`;
      const txt = await p.textContent('.scene-text');
      const sentences = txt.split(/[.?!]/).map((s) => s.trim()).filter(Boolean);
      if (sentences.some((s) => words(s) > 10) || sentences.length > 4) bad.push(`${tag} : consigne trop longue « ${txt} »`);
      const g = await p.evaluate(() => ({ sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, sh: document.documentElement.scrollHeight, ih: innerHeight, small: [...document.querySelectorAll('#play button:not([disabled]), .listen-btn')].map((x) => x.getBoundingClientRect()).filter((r) => r.width && (r.width < 55.5 || r.height < 55.5)).length }));
      if (g.sw > g.cw) bad.push(`${tag} : défilement horizontal`);
      if (g.small) bad.push(`${tag} : ${g.small} bouton(s) < 56 px`);
      if (vn === 'paysage') { if (g.sh > g.ih + 1) { scrolls++; bad.push(`${tag} : défilement vertical (${g.sh} > ${g.ih})`); } else noScroll++; }
      await typeAnswer(p, c);
      await p.waitForSelector('#feedback.ok', { timeout: 6000 }).catch(() => bad.push(`${tag} : bonne réponse non reconnue`));
      if (await p.$('.win-stamp')) stamps++; else bad.push(`${tag} : pas d'animation de réussite`);
      await p.waitForTimeout(1450);
    }
    // parking : arrivées et départs (petits nombres), deux niveaux
    for (const op of ['add', 'sub']) for (const pos of [0, 1, 2]) {
      const c = await start('parking', op, pos, 1, (q) => q.a <= 30 && (op === 'sub' || q.a + q.b <= 30));
      if (!c) continue;   // niveau dont les nombres dépassent 30 : le jeu garde alors le déplacement sur les places
      rounds++; arr++;
      const tag = `parking arrivées/${op}/niveau ${pos + 1}`;
      if (!(await p.$('.pk-bays'))) { bad.push(`${tag} : mode arrivées absent`); continue; }
      const g = await p.evaluate(() => ({ sh: document.documentElement.scrollHeight, ih: innerHeight, sw: document.documentElement.scrollWidth, cw: document.documentElement.clientWidth, small: [...document.querySelectorAll('#play button:not([disabled])')].map((x) => x.getBoundingClientRect()).filter((r) => r.width && (r.width < 55.5 || r.height < 55.5)).length }));
      if (g.small) bad.push(`${tag} : ${g.small} bouton(s) < 56 px`);
      if (g.sw > g.cw) bad.push(`${tag} : défilement horizontal`);
      if (vn === 'paysage' && g.sh > g.ih + 1) bad.push(`${tag} : défilement vertical (${g.sh} > ${g.ih})`);
      for (const d of c.answer) await p.click(`.kp-key.num:text-is("${d}")`); await p.click('.kp-key.ok');
      await p.waitForSelector('#feedback.ok', { timeout: 6000 }).catch(() => bad.push(`${tag} : bonne réponse non reconnue`));
      if (!(await p.$('.win-stamp'))) bad.push(`${tag} : pas d'animation de réussite`);
      await p.waitForTimeout(1450);
    }
    if (arr < 3) bad.push(`seulement ${arr} situations d'arrivées/départs testées`);
    ok(bad.length === 0, `${vn} : ${rounds} situations (3 jeux × 2 opérations × 6 niveaux + arrivées/départs)` + (bad.length ? '\n   ' + bad.slice(0, 12).join('\n   ') : ''));
    if (vn === 'paysage') ok(scrolls === 0, `paysage : aucune des ${noScroll + scrolls} scènes principales ne défile`);
    ok(stamps >= 36, `${vn} : animation de réussite à chaque bonne réponse (${stamps})`);
    await ctx.close();
  }
  ok(errs.length === 0, 'aucune erreur JS ' + errs.join('|'));
  await b.close(); process.exit(fails ? 1 : 0);
})();
