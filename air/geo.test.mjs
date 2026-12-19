// V9.1 · géographie, profils régionaux et trajectoire : node --test air/geo.test.mjs
import test from 'node:test';
import assert from 'node:assert/strict';
import { cities, byId } from './state.mjs';
import { PROFILES, profileId, FALLBACK } from './profiles.mjs';
import { dominant, arc, clock, land } from './geo.mjs';
import { track, ROLL } from './track.mjs';
import { weatherOf } from './atmosphere.mjs';
import flight from './flight.js';

test('les 195 destinations ont un profil régional (8 profils, repli connu)', () => {
  assert.equal(cities.length, 195);
  assert.equal(Object.keys(PROFILES).length, 8);
  const used = new Set();
  for (const c of cities) {
    const id = profileId(c.id);
    assert.ok(PROFILES[id], c.id);
    used.add(id);
  }
  assert.equal(used.size, 8);
  assert.equal(profileId('air-ZZ'), FALLBACK);
  assert.equal(profileId('air-KH'), 'sea');
  assert.equal(profileId('air-FR'), 'west');
  assert.equal(profileId('air-NO'), 'nordic');
});

test('biomes plausibles en des points connus (approximatifs, pas une cartographie)', () => {
  const at = (lat, lon) => dominant(lat, lon);
  assert.equal(at(48.9, 2.4), 'farm'); // Bassin parisien
  assert.equal(at(23, 12), 'desert'); // Sahara
  assert.equal(at(46.5, 9.5), 'alpine'); // Alpes
  assert.equal(at(12, 105), 'rice'); // Cambodge
  assert.equal(at(-5, -62), 'tropical'); // Amazonie
  assert.equal(at(40, -40), 'ocean'); // Atlantique
  assert.ok(land(48.9, 2.4) > 0.5 && land(0, -140) < 0.5);
});

test('arc : extrémités, antiméridien et cap', () => {
  const [pa, kh, jp, us] = ['air-FR', 'air-KH', 'air-JP', 'air-US'].map((id) => byId.get(id));
  const a = arc(pa, kh);
  assert.ok(Math.abs(a.at(0).lat - pa.lat) < 1e-6 && Math.abs(a.at(1).lon - kh.lon) < 1e-6);
  assert.ok(Math.abs(a.km - flight.distance(pa, kh)) < 2);
  const p = arc(jp, us);
  const lons = Array.from({ length: 11 }, (_, i) => p.at(i / 10).lon);
  assert.ok(lons.some((x, i) => i && lons[i - 1] > 150 && x < -150), 'traverse l’antiméridien');
  const h = a.heading(0);
  assert.ok(h > 40 && h < 100, 'Paris → Phnom Penh part vers l’est : ' + h);
});

test('trajectoire déterministe : reprise exacte et altitudes sûres', () => {
  const [pa, kh, rm, va] = ['air-FR', 'air-KH', 'air-IT', 'air-VA'].map((id) => byId.get(id));
  for (const [x, y] of [
    [pa, kh],
    [rm, va],
  ]) {
    const r = flight.route(x, y),
      t = track(r.seconds, r.km);
    const legs = [
      { phase: 'takeoff', elapsed: 0, t: 0 },
      { phase: 'takeoff', elapsed: 4, t: 0 },
      { phase: 'flight', elapsed: 0, t: 0 },
      { phase: 'flight', elapsed: 0, t: 0.5 },
      { phase: 'exercise', elapsed: 0, t: 0.75 },
      { phase: 'flight', elapsed: 0, t: 1 },
      { phase: 'landing', elapsed: 0, t: 1 },
      { phase: 'landing', elapsed: 4, t: 1 },
    ];
    let last = -Infinity;
    for (const l of legs) {
      const a = t.pose(l),
        b = t.pose({ ...l });
      assert.deepEqual(a, b);
      assert.ok(a.v >= last - 1e-6, 'jamais en arrière');
      last = a.v;
      assert.ok(a.h >= 0 && a.h <= t.H + 1);
    }
    assert.ok(Math.abs(t.pose(legs[1]).v - ROLL) < 1e-6, 'fin du décollage = début du vol');
    assert.ok(Math.abs(t.pose(legs[5]).v - t.pose(legs[6]).v) < 1e-6, 'fin du vol = début de l’atterrissage');
    assert.equal(t.pose(legs[7]).h, 0);
  }
});

test('heure solaire : le long vol Paris → Phnom Penh arrive le matin', () => {
  const [pa, kh] = ['air-FR', 'air-KH'].map((id) => byId.get(id));
  const c = clock(pa, kh, arc(pa, kh).km);
  const s = c.sun(1, kh.lat, kh.lon);
  assert.ok(s.solar > 7 && s.solar < 11, 'heure solaire ' + s.solar);
  assert.ok(s.alt > 0, 'soleil levé à l’arrivée');
});

test('météo déterministe par trajet', () => {
  assert.equal(weatherOf('air-FR', 'air-KH'), weatherOf('air-FR', 'air-KH'));
  const all = new Set(cities.slice(0, 60).map((c) => weatherOf('air-FR', c.id)));
  assert.ok(all.has('clear') && all.size >= 3);
});
