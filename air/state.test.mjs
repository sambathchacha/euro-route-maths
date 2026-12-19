import { test } from 'node:test';
import assert from 'node:assert/strict';
import { read, begin, tick, validate, land, search, byId, flight } from './state.mjs';
test('195 pays, recherche et Pacifique', () => {
  assert.equal(byId.size, 195);
  for (const x of byId.values()) assert.ok(search(x.city.toUpperCase()).includes(x));
  assert.equal(search('cote d ivoire')[0].iso, 'CI');
  for (const [a, b] of [
    ['FJ', 'WS'],
    ['WS', 'FJ'],
  ])
    assert.equal(flight.route(byId.get('air-' + a), byId.get('air-' + b)).parts.length, 2);
});
test('schéma, reprises, passage, validation et arrivée uniques', () => {
  assert.equal(read({ version: 3 }), null);
  const st = read({ plane: 'bad', km: -4, cards: ['air-FR', 'air-FR', 'bad'], leg: { id: 5 }, future: 9 });
  assert.deepEqual(st.cards, ['air-FR']);
  assert.equal(st.future, 9);
  assert.ok(begin(st, 'air-FR', 'air-KH'));
  assert.ok(!begin(st, 'air-FR', 'air-JP'));
  for (let i = 0; i < 3; i++) {
    tick(st.leg, 90, 0, 10, true, false);
    assert.equal(st.leg.t, (i + 1) / 4);
    assert.equal(read(st).leg.phase, 'exercise');
    assert.ok(validate(st.leg));
    assert.ok(!validate(st.leg));
    assert.equal(read(st).leg.phase, 'flight');
  }
  const l = st.leg;
  tick(l, 90, 100, 10, false, false);
  assert.equal(read(st).leg.phase, 'landing');
  tick(l, 90, 4, 1, false, false);
  assert.ok(land(st, l));
  assert.ok(!land(st, l));
  assert.equal(st.km, 9941);
});
test('durées, vitesse et atterrissage après reprise', () => {
  const st = read();
  begin(st, 'air-FR', 'air-KH');
  tick(st.leg, 80, 3, 1, false, false);
  assert.equal(st.leg.phase, 'takeoff');
  tick(st.leg, 80, 1, 1, false, false);
  tick(st.leg, 80, 1, 10, false, false);
  assert.equal(st.leg.t, 0.125);
  for (let i = 0; i < 3; i++) {
    tick(st.leg, 80, 12, 10, false, false);
    assert.equal(st.leg.phase, 'exercise');
    assert.equal(st.leg.t, (i + 1) / 4);
    assert(validate(st.leg));
  }
  tick(st.leg, 80, 2, 10, false, false);
  tick(st.leg, 80, 3, 1, false, false);
  const next = read(st);
  assert.equal(next.leg.phase, 'landing');
  assert(!land(next, next.leg));
  tick(next.leg, 80, 1, 1, false, false);
  assert(land(next, next.leg));
});
test('balade et album sans doublon', () => {
  const st = read({ cards: ['air-KH'] });
  begin(st, 'air-FR', 'air-KH');
  tick(st.leg, 80, 0, 1, true, true);
  assert(land(st, st.leg, true));
  assert.deepEqual(st.cards, ['air-KH']);
});
