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
  const text = String(wrong ? Number(c.answer) + 3 : c.answer);
  if (await page.$('.tp-src')) {                               // péage : pièces et billets
    let n = Number(text); for (const v of [10, 5, 2, 1]) while (n >= v) { await page.click(`.tp-src[aria-label="Prendre ${v} euros"]`); n -= v; }
    await page.click('.scene-go'); return;
  }
  if (await page.$('.pk-spot')) {                              // parking : la place d'arrivée
    const v = Number(text);
    if (!(await page.$(`.pk-spot[data-v="${v}"]`))) { await page.evaluate(() => 0); await page.click('.pk-spot >> nth=0'); } else await page.click(`.pk-spot[data-v="${v}"]`);
    await page.click('.scene-go'); return;
  }
  for (const d of text) await page.click(`.kp-key.num:text-is("${d}")`);
  await page.click('.kp-key.ok');
}
module.exports = { ROOT, INDEX_URL: pathToFileURL(path.join(ROOT, 'index.html')).href, typeAnswer };

async function service(page) {
  await page.waitForFunction(() => !document.querySelector('#arrival').hidden ||
    (ERM.App.current() && !document.querySelector('#feedback.ok')));
  if (!await page.evaluate(() => ERM.App.current()?.refill && document.querySelector('#arrival').hidden)) return;
  const c = await page.evaluate(() => ERM.App.current());
  let rest = c.answer;
  for (const step of [...c.steps].sort((a,b) => b-a)) while (rest >= step) {
    await page.getByRole('button', {name: 'Ajouter ' + step + ' litre' + (step > 1 ? 's' : ''), exact:true}).click();
    rest -= step;
  }
  await page.click('.fuel-validate');
  await page.waitForSelector('#feedback.ok');
}
module.exports.service = service;
