'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { loadGame, seededRandom } = require('./helpers/load-game');

test('Trajet répété : variété sans changement de palier ni validation implicite', () => {
  const app = loadGame({ random: seededRandom(42) }).ERM.App;
  app.enterFree('europe');
  app.skills().focus = 'add';
  app.world().current = 'strasbourg';
  const recent = [];
  for (let i = 0; i < 30; i++) {
    app.state().fuel = 100; // Chaque tirage simule un nouveau départ à plein.
    app.world().leg = { from: 'strasbourg', to: 'zurich', q: 0, game: 'route' };
    app.startLeg();
    const q = app.current();
    assert.equal(q.track, 'add');
    assert.equal(q.pos, 0);
    assert(!recent.includes(q.prompt));
    recent.push(q.prompt);
    if (recent.length > 6) recent.shift();
    app.renderMap();
  }
  assert.equal(app.skills().tracks.add.win.length, 0);
  assert.equal(app.state().stars, 0);
});

function loadTravel() {
  const { ERM, window, context } = loadGame({ scripts: ['js/europeData.js'] });
  const canvas = { getContext: () => ({ isContextLost: () => false, pixelStorei() {} }), addEventListener() {} };
  window.document.getElementById = id => id === 'travel-canvas' ? canvas : {};
  const code = require('node:fs').readFileSync(require.resolve('../js/travel.js'), 'utf8');
  require('node:vm').runInContext(code, context);
  window.AbortController = AbortController;
  return { ERM, window };
}

test('Quitter la carte invalide une halte encore en attente', async () => {
  const { ERM, window } = loadTravel();
  let finish, disposed = 0, called = 0;
  window.TravelWorld = { createTravelWorld: () => ({
    startJourney() {}, setVehicle() {},
    driveToCheckpoint: () => new Promise(resolve => { finish = resolve; }),
    dispose() { disposed++; }
  }) };
  const pending = ERM.Travel.drive({}, 'citadine', 0, 3, () => called++);
  ERM.Travel.stop();
  finish('completed');
  await pending;
  assert.equal(disposed, 1);
  assert.equal(called, 0);
});

test('Deux changements de profil en pause libèrent chaque monde une fois et gardent la halte', async () => {
  const { ERM, window } = loadTravel();
  const worlds = [];
  let done = 0;
  window.TravelWorld = { createTravelWorld() {
    let finish;
    const w = {
      disposed: 0, progress: 0, state: 'ready',
      startJourney() {}, setVehicle() {},
      snapshot: () => ({ state: w.state, progress: w.progress }),
      driveToCheckpoint(target) {
        w.target = target;
        w.state = 'driving';
        return new Promise(resolve => { finish = resolve; });
      },
      pause() { w.state = 'paused'; },
      skip() { w.progress = w.target; w.state = 'stopped'; finish(); },
      dispose() { w.disposed++; w.state = 'disposed'; finish(); }
    };
    worlds.push(w);
    return w;
  } };
  const pending = ERM.Travel.drive({}, 'citadine', 0, 3, () => done++);
  worlds[0].progress = 0.125;
  ERM.Travel.pause();
  for (let i = 1; i <= 2; i++) {
    assert.equal(ERM.Travel.regraphics(), true);
    await new Promise(resolve => setImmediate(resolve));
    assert.equal(done, 0);
    assert.equal(worlds[i].progress, 0.125);
    assert.equal(worlds[i].target, 0.25);
    assert.equal(worlds[i].state, 'paused');
  }
  worlds[2].skip();
  await pending;
  ERM.Travel.stop();
  assert.equal(done, 1);
  assert.deepEqual(worlds.map(w => w.disposed), [1, 1, 1]);
});
