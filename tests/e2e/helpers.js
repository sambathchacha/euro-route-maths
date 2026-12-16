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
