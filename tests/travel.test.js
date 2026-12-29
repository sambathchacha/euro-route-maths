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

test('Quitter la carte invalide une halte encore en attente', async () => {
  const { ERM, window, context } = loadGame({ scripts: ['js/europeData.js'] });
  const canvas = { getContext: () => ({ isContextLost: () => false, pixelStorei() {} }), addEventListener() {} };
  window.document.getElementById = id => id === 'travel-canvas' ? canvas : {};
  const code = require('node:fs').readFileSync(require.resolve('../js/travel.js'), 'utf8');
  require('node:vm').runInContext(code, context);
  window.AbortController = AbortController;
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
