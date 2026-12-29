'use strict';
/* Charge les scripts du jeu dans un contexte Node isolé (module `vm`), sans navigateur ni dépendance.
 * Un faux « document » très tolérant permet à js/app.js de démarrer ; seules les parties sans dessin sont testées ici
 * (génération, état, sauvegarde, codes de transfert). Les parcours à l'écran restent testés avec Playwright (tests/e2e). */
const fs = require('fs');
const path = require('path');
const vm = require('vm');

const ROOT = path.resolve(__dirname, '..', '..');
const SCRIPTS = ['js/europeData.js', 'js/mathGenerator.js', 'js/soundEngine.js', 'js/progression.js', 'js/arith.js', 'js/formats.js', 'js/problems.js', 'js/fuel.js', 'js/app.js'];

/* Élément factice : accepte n'importe quel accès, n'écrit rien nulle part. */
function makeElement() {
  const store = Object.create(null);
  const target = function () {};
  const el = new Proxy(target, {
    get(_, key) {
      if (key in store) return store[key];
      switch (key) {
        case Symbol.toPrimitive: return () => '';
        case 'then': return undefined; // jamais « thenable » (évite de bloquer un await)
        case 'style': case 'dataset': return (store[key] = {});
        case 'classList': return (store[key] = { add() {}, remove() {}, toggle() {}, contains: () => false });
        case 'children': case 'childNodes': return [];
        case 'length': return 0;
        case 'getBoundingClientRect': return () => ({ left: 0, right: 0, top: 0, bottom: 0, width: 0, height: 0, x: 0, y: 0 });
        case 'querySelectorAll': return () => [];
        case 'closest': case 'firstChild': case 'lastElementChild': case 'parentNode': return null;
        case 'isConnected': return false;
        case 'animate': return undefined;
        case 'offsetWidth': case 'offsetHeight': case 'clientWidth': case 'clientHeight': return 0;
        default: return (...args) => (args.length === 1 && typeof args[0] === 'function' ? undefined : makeElement());
      }
    },
    set(_, key, value) { store[key] = value; return true; },
    apply() { return makeElement(); }
  });
  return el;
}

/* Stockage en mémoire, avec les mêmes méthodes que localStorage. */
function makeStorage(initial) {
  const data = new Map(Object.entries(initial || {}));
  return {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => { data.set(k, String(v)); },
    removeItem: (k) => { data.delete(k); },
    clear: () => data.clear(),
    key: (i) => Array.from(data.keys())[i] || null,
    get length() { return data.size; },
    _dump: () => Object.fromEntries(data)
  };
}

/* Charge le jeu. `storage` = contenu initial du localStorage ; `random` = générateur de nombres aléatoires (seedable). */
function loadGame(opts) {
  const o = opts || {};
  const localStorage = makeStorage(o.storage);
  const doc = makeElement();
  doc.body = makeElement();
  const sandbox = {
    console, Math: Object.create(Math), JSON, Date, Number, String, Object, Array, Map, Set, Promise, Symbol, BigInt, Proxy, RegExp, Error,
    parseInt, parseFloat, isNaN, isFinite, encodeURIComponent, decodeURIComponent, URL, Uint8Array,
    setTimeout: () => 0, clearTimeout() {}, setInterval: () => 0, clearInterval() {},
    requestAnimationFrame: () => 0, cancelAnimationFrame() {},
    localStorage, document: doc, navigator: { onLine: false, language: 'fr-FR' },
    matchMedia: () => ({ matches: false, addEventListener() {}, removeEventListener() {} }),
    Image: function () {}, fetch: () => Promise.reject(new Error('réseau indisponible dans les tests')),
    innerWidth: 1100, innerHeight: 900, scrollTo() {}, addEventListener() {}, removeEventListener() {},
    performance: { now: () => 0 }, location: { href: 'file:///tests/', protocol: 'file:' },
    ResizeObserver: undefined, SpeechSynthesisUtterance: undefined
  };
  sandbox.Math.random = o.random || Math.random;
  sandbox.window = sandbox; sandbox.self = sandbox; sandbox.top = sandbox; sandbox.globalThis = sandbox;
  sandbox.document.baseURI = 'file:///tests/';
  const context = vm.createContext(sandbox);
  const files = o.scripts || SCRIPTS;
  files.forEach((rel) => vm.runInContext(fs.readFileSync(path.join(ROOT, rel), 'utf8'), context, { filename: rel }));
  return { window: sandbox, ERM: sandbox.ERM, localStorage, context };
}

/* Générateur pseudo-aléatoire reproductible (mulberry32). */
function seededRandom(seed) {
  let a = seed >>> 0;
  return function () {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

module.exports = { loadGame, seededRandom, makeStorage, ROOT };
