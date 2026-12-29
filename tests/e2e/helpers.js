'use strict';
/* Chemin vers index.html, indépendant de la machine. */
const path = require('path');
const { pathToFileURL } = require('url');
const ROOT = path.resolve(__dirname, '..', '..');
/* Questions de parcours (kind 'arith' ou 'problem') : répondre au pavé ou choisir la démarche. `wrong` : une réponse fausse (mais plausible). */
async function typeAnswer(page, c, wrong) {
  if (c.kind === 'problem') {                                  // démarche : nombres dans l'ordre, puis signe
    await page.waitForTimeout(500);                            // le jeu ignore les touches 450 ms après une erreur (anti double validation)
    await page.getByRole('button', { name: 'Tout effacer' }).click();
    const used = {};
    for (const v of [c.a, c.b]) { const k = used[v] || 0; used[v] = k + 1; await page.locator(`.num-chip[data-v="${v}"]`).nth(k).click(); }
    await page.click(`.op-btn[data-sig="${wrong ? (c.main === '+' ? '−' : '+') : c.main}"]`);
    await page.click('.problem-go');
    if (wrong || c.pos < 3) return;
    await page.waitForSelector('.keypad');                     // étape 6 : taper le résultat
  }
  if (c.kind === 'fmt' && c.answerType === 'choice') { await page.click(`.fmt-pick[data-id="${wrong ? c.options.find((o) => o.id !== c.answer).id : c.answer}"]`); return; }   // exercice varié : comparaison
  if (c.kind === 'fmt' && c.answerType === 'line') {                                                                                                                       // exercice varié : droite numérique
    if (!wrong) for (let i = 0; i < 40; i++) { const v = Number(await page.textContent('.fmt-lineval')); if (v === c.line.target) break; await page.click(v < c.line.target ? '[aria-label="Avancer"]' : '[aria-label="Reculer"]'); }
    await page.click('.fmt-linectl .go'); return;
  }
  const text = String(wrong ? Number(c.answer) + 3 : c.answer);
  if (await page.$('.st2-keys')) { await enter(page, text); return; }
  if (await page.$('.tp-src')) {                               // péage : pièces et billets
    let n = Number(text); for (const v of [10, 5, 2, 1]) while (n >= v) { await page.click(`.tp-src[aria-label="Prendre ${v} euros"]`); n -= v; }
    await page.click('.scene-go'); return;
  }
  if (await page.$('.pk-spot')) {                              // parking : la place d'arrivée
    const v = Number(text);
    if (!(await page.$(`.pk-spot[data-v="${v}"]`))) { await page.evaluate(() => 0); await page.click('.pk-spot >> nth=0'); } else await page.click(`.pk-spot[data-v="${v}"]`);
    await page.click('.scene-go'); return;
  }
  await enter(page, text);
}
/* Saisit un nombre : pavé numérique, ou (station) réglage du niveau du réservoir avec les gros boutons puis Valider. */
async function enter(page, text) {
  if (await page.$('.st2-keys')) {
    const target = Number(text), ds = (await page.$$eval('.st2-key', (a) => a.map((x) => Number(x.dataset.d)))).sort((x, y) => Math.abs(y) - Math.abs(x));
    for (let i = 0; i < 120; i++) {
      const lvl = Number((await page.textContent('.st2-now')).replace(/\D/g, '')), diff = target - lvl;
      if (!diff) break;
      const d = ds.find((x) => Math.sign(x) === Math.sign(diff) && Math.abs(x) <= Math.abs(diff)); if (!d) break;
      await page.click(`.st2-key[data-d="${d}"]`);
    }
    await page.click('.scene-go'); return;
  }
  for (const d of String(text)) await page.click(`.kp-key.num:text-is("${d}")`);
  await page.click('.kp-key.ok');
}
module.exports = { enter, ROOT, INDEX_URL: process.env.TEST_URL || pathToFileURL(path.join(ROOT, 'index.html')).href, typeAnswer };

async function service(page) {
  await page.waitForFunction(() => !document.querySelector('#arrival').hidden ||
    (ERM.App.current() && !document.querySelector('#feedback.ok')));
  if (!await page.evaluate(() => ERM.App.current()?.refill && document.querySelector('#arrival').hidden)) return;
  const c = await page.evaluate(() => ERM.App.current());
  let rest = c.answer;
  // La pompe de réserve a deux boutons positifs, y compris pour un réservoir de 100 L.
  for (const step of [5, 1]) while (rest >= step) {
    await page.getByRole('button', {name: 'Ajouter ' + step + ' litre' + (step > 1 ? 's' : ''), exact:true}).click();
    rest -= step;
  }
  await page.click('.fuel-validate');
  await page.waitForSelector('#feedback.ok');
}
module.exports.service = service;
