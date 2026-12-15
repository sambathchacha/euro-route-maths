'use strict';
/* Chemin vers index.html, indépendant de la machine. */
const path = require('path');
const { pathToFileURL } = require('url');
const ROOT = path.resolve(__dirname, '..', '..');
module.exports = { ROOT, INDEX_URL: pathToFileURL(path.join(ROOT, 'index.html')).href };
