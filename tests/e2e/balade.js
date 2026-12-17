'use strict';
// V6.5.3 · Balade libre. Servir la racine du dépôt, puis : node tests/e2e/balade.js
const assert = require('node:assert/strict');
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ executablePath: process.env.CHROMIUM, args: ['--enable-unsafe-swiftshader'] });
  try {
    const p = await b.newPage({ ignoreHTTPSErrors: !!process.env.PROXY_TEST, viewport: { width: 960, height: 540 } });
    const errors = [], assets = new Set();
    p.on('pageerror', (e) => errors.push(e.message));
    p.on('requestfinished', (r) => { const m = r.url().match(/(trafic\/\w+\.glb|terrain\/herbe\.webp|vegetation\/veg_sapin_01\.webp)$/); if (m) assets.add(m[1]); });
    await p.route(/wikipedia\.org/, (r) => r.fulfill({ json: {} }));
    await p.goto(process.env.TEST_URL || 'http://localhost:3000/');
    // Profil jetable avec des étoiles et un trajet en cours : rien ne doit bouger.
    await p.evaluate(() => { Object.assign(ERM.App.state(), { stars: 30 }); ERM.App.enterFree('europe'); ERM.App.renderWelcome(); });
    const saved = () => p.evaluate(() => Object.keys(localStorage).sort().map((k) => k + '=' + localStorage.getItem(k)).join('\n'));
    const before = await saved();
    assert.equal(await p.locator('.landing .trip-tile').count(), 4);
    await p.click('#btn-balade');
    assert.equal(await p.inputValue('#balade-from'), 'stockholm');
    await p.selectOption('#balade-to', 'oslo');
    const vehicles = await p.locator('#balade-vehicle option').evaluateAll((o) => o.map((x) => x.value));
    assert.deepEqual(vehicles, ['citadine', 'course', 'police']); // 30 étoiles : véhicules débloqués seulement
    await p.selectOption('#balade-vehicle', 'course');
    await p.click('#balade-go');
    await p.waitForSelector('#screen-drive:not([hidden])');
    assert(await p.evaluate(() => document.body.classList.contains('balade') && ERM.App.isBalade()));
    assert.equal(await p.textContent('#travel-title'), 'Stockholm → Oslo');
    assert.equal(await p.textContent('#travel-percent'), '∞');
    for (const sel of ['#travel-skip', '.stars', '#btn-garage', '#btn-mentor']) assert(!(await p.isVisible(sel)), sel);
    // Conduite continue : la progression avance sans question.
    const progress = () => p.evaluate(() => document.getElementById('travel-progress').value);
    await p.waitForTimeout(4000);
    const a = await progress();
    assert(a > 0, 'progression ' + a);
    await p.click('#balade-pause');
    assert.equal(await p.textContent('#balade-pause'), 'Reprendre');
    await p.waitForTimeout(600);
    const c1 = await progress(); await p.waitForTimeout(1500);
    assert.equal(await progress(), c1, 'pause');
    await p.click('#balade-pause');
    await p.waitForTimeout(1500);
    assert(await progress() > c1, 'reprise');
    assert.equal(await p.locator('.keypad:visible').count(), 0);
    await p.waitForFunction(() => performance.getEntriesByType('resource').filter((r) => /trafic\/\w+\.glb$/.test(r.name)).length === 6, null, { timeout: 30000 });
    assert(assets.has('terrain/herbe.webp') && assets.has('vegetation/veg_sapin_01.webp'), 'décor : ' + [...assets]);
    assert.equal([...assets].filter((x) => x.startsWith('trafic/')).length, 6, 'trafic GLB');
    console.log('Stockholm → Oslo : conduite, pause, reprise, décor et trafic OK');
    // Vitesse : changement immédiat, sans arrêt, environ 10 fois plus rapide ; l'arrivée reste détectée.
    const rate = async () => { const t0 = await progress(); await p.waitForTimeout(2000); return (await progress()) - t0; };
    const slow = await rate();
    await p.click('[data-pace="10"]');
    assert.equal(await p.getAttribute('[data-pace="10"]', 'aria-pressed'), 'true');
    const fast = await rate();
    assert(fast > slow * 5, 'vitesse ×10 : ' + slow + ' → ' + fast);
    assert(await p.isVisible('#balade-bar'), 'pas d’interruption');
    await p.waitForSelector('#balade-end:not([hidden])', { timeout: 60000 });
    assert.equal(await p.textContent('#balade-end-title'), 'Bienvenue à Oslo !');
    assert.equal(await saved(), before, 'sauvegarde inchangée après l’arrivée');
    console.log('Vitesse ×10 et arrivée OK (' + (fast / slow).toFixed(1) + ' fois plus vite)');
    // Nouvelle balade : vitesse ×1 par défaut, puis sortie.
    await p.click('#balade-again');
    await p.click('[data-balade-map="alsace"]');
    assert(await p.isDisabled('#balade-vehicle'));
    await p.click('#balade-go');
    await p.waitForSelector('#screen-drive:not([hidden])');
    assert.equal(await p.getAttribute('[data-pace="1"]', 'aria-pressed'), 'true');
    await p.click('[data-pace="5"]');
    await p.click('#balade-quit');
    await p.waitForSelector('#screen-welcome:not([hidden])');
    assert(!(await p.evaluate(() => document.body.classList.contains('balade'))));
    assert.equal(await saved(), before, 'sauvegarde inchangée');
    console.log('Alsace : vitesse ×1 par défaut et sortie OK');
    // Les autres modes repartent normalement.
    await p.click('#btn-free');
    await p.waitForSelector('.free-card[data-map="europe"]');
    assert.deepEqual(errors, []);
    console.log('Balade libre OK');
  } finally { await b.close(); }
})().catch((e) => { console.error(e); process.exit(1); });
