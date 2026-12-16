'use strict';
const assert = require('node:assert/strict');
const {chromium} = require('playwright');
const {typeAnswer} = require('./helpers');

(async () => {
  const b = await chromium.launch({executablePath:process.env.CHROMIUM, args:['--disable-webgl']});
  try {
    const p = await b.newPage({ignoreHTTPSErrors:!!process.env.PROXY_TEST, hasTouch:true});
    const errors = [];
    p.on('pageerror', e => errors.push(e.message));
    await p.goto(process.env.TEST_URL || 'http://localhost:3000/');
    const key = await p.evaluate(() => location.pathname.startsWith('/euro-route-maths-demo/') ? 'euroRouteMathsDemo.v1' : 'euroRouteMaths.v1');
    const read = () => p.evaluate(k => localStorage.getItem(k), key);
    await p.evaluate(() => {
      Object.assign(ERM.App.state(), {stars:120, vehicle:'pompiers', fuel:72});
      ERM.App.enterFree('france');
      ERM.App.renderWelcome();
    });
    const normal = await read();
    await p.tap('#btn-creative'); await p.tap('[data-map="europe"]');
    const status = () => p.evaluate(() => {
      const app = ERM.App, s = app.state();
      return [app.isCreative(), s.stars, s.vehicle, s.fuel, app.session().ex];
    });
    assert.deepEqual(await status(), [true,0,'citadine',100,0]);
    const baseline = await p.evaluate(() => {
      const app = ERM.App;
      app.skills().focus = 'add';
      app.state().fuel = 60;
      Object.assign(app.world(), {current:'strasbourg',leg:{from:'strasbourg',to:'zurich',game:'station',q:0}});
      window.events = [];
      app.onRefuel(e => events.push(e));
      const before = JSON.stringify([app.skills(),app.state().stats,app.session()]);
      app.startLeg();
      return before;
    });
    const c = await p.evaluate(() => ERM.App.current());
    await typeAnswer(p,c);
    const [e] = await p.evaluate(() => events);
    assert(e.creative && e.litres === c.b);
    const level = Math.min(100, 60 - 91.02/4 + 100*c.b/e.capacity);
    assert.deepEqual(await status(), [true,1,'citadine',level,0]);
    assert.equal(await p.evaluate(() => JSON.stringify([ERM.App.skills(),ERM.App.state().stats,ERM.App.session()])),baseline);
    await p.reload();
    assert.deepEqual(await status(), [true,1,'citadine',level,0]);
    await p.tap('#btn-welcome');
    assert.deepEqual(await status(), [false,120,'pompiers',72,0]);
    assert.equal(await read(),normal);
    await p.reload();
    assert.deepEqual(await status(), [false,120,'pompiers',72,0]);
    await p.tap('#btn-creative');
    await p.tap('[data-map="europe"]');
    await p.evaluate(()=>{
      const a=ERM.App;
      a.state().fuel=23;
      Object.assign(a.world(),{current:'strasbourg',leg:{from:'strasbourg',to:'zurich',game:'route',q:0}});
      a.startLeg();
    });
    await p.tap('.fuel-pump .five');
    await p.tap('#btn-garage');
    await p.tap('[data-vehicle="bus"]');
    await p.tap('#equip');
    await p.tap('#garage-close');
    await p.waitForSelector('.fv-img[src*="bus"]');
    assert.equal(await p.textContent('#travel-percent'),'40 %');
    assert.equal(await p.evaluate(()=>ERM.App.state().fuel),15);
    await p.tap('.fuel-pump .plus');
    await p.tap('.fuel-pump .plus');
    await p.tap('.fuel-validate');
    assert.equal(await p.evaluate(()=>ERM.App.state().fuel),50);
    await p.tap('#btn-welcome');
    assert.equal(await read(),normal);
    assert.deepEqual(errors,[]);
    console.log('Créatif : plein, bilan, étoiles, garage, retour et rechargement OK');
  } finally { await b.close(); }
})();
