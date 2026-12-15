'use strict';
/* Chemin vers index.html, indépendant de la machine. */
const path = require('path');
const { pathToFileURL } = require('url');
const ROOT = path.resolve(__dirname, '..', '..');
/* Questions de parcours à saisie numérique (kind 'arith') : répondre au pavé. `wrong` : une réponse fausse (mais plausible). */
async function typeAnswer(page, c, wrong) {
  const text = String(wrong ? Number(c.answer) + 3 : c.answer);
  for (const d of text) await page.click(`.kp-key.num:text-is("${d}")`);
  await page.click('.kp-key.ok');
}
module.exports = { ROOT, INDEX_URL: pathToFileURL(path.join(ROOT, 'index.html')).href, typeAnswer };
