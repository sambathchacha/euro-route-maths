import test from "node:test";
import assert from "node:assert/strict";
import {
  simulation,
  frame,
  random,
  length,
  section,
  profiles,
} from "./route.mjs";

test("Corridor continu, pente et largeur de voie", () => {
  for (let s = 0; s <= length; s++) {
    const a = frame(s),
      b = frame(s + 1);
    assert.ok(Math.abs(a.pitch) < 0.08 && Math.abs(a.yaw - b.yaw) < 0.006);
    const left = a.point(2.95),
      right = a.point(6.55);
    assert.ok(
      Math.abs(Math.hypot(...left.map((n, k) => n - right[k])) - 3.6) < 1e-6,
    );
    assert.ok(
      b.point(-10)[2] < a.point(-10)[2] && b.point(10)[2] < a.point(10)[2],
    );
  }
  assert.equal(section(0)[1], "Urnersee");
  assert.equal(section(length)[1], "Lac de Lugano");
});
test("Les trois profils partagent le même tracé et le même trafic", () => {
  assert.deepEqual(Object.keys(profiles), ["low", "high", "ultra"]);
  const a = simulation(),
    b = simulation();
  a.step(1, 1, 1);
  assert.ok(a.car.v > 32);
  a.step(2, 1, 1);
  for (let i = 0; i < 180; i++) b.step(1 / 60, 1, 1);
  assert.ok(Math.abs(a.car.s - b.car.s) < 0.001);
  assert.ok(a.car.x > 6 && a.car.v === 21);
  a.reset();
  assert.deepEqual(a.car, simulation().car);
  assert.deepEqual(a.traffic, simulation().traffic);
});
function safety({ car, traffic }) {
  const lanes = new Map();
  for (const a of traffic) {
    if (lanes.has(a.lane))
      assert.ok(lanes.get(a.lane) - a.s > 5.5, "file de véhicules");
    lanes.set(a.lane, a.s);
    if (a.lane > 0 && Math.abs(a.lane - car.x) < 2.06)
      assert.ok(Math.abs(a.s - car.s) > 5.5, "espace du coupé");
  }
  assert.ok(car.x >= 1.98 && car.x <= 7.72 && car.v >= 0 && car.v <= 72);
}
test("Freinage, arrêt et file derrière le joueur", () => {
  let sim = simulation();
  sim.step(4, 0, -1);
  assert.equal(sim.car.v, 0);
  const s = sim.car.s;
  sim.step(28);
  assert.equal(sim.car.s, s);
  safety(sim);
  sim.step(2, 0, 1);
  assert.ok(sim.car.s > s);
});
test("Parcours intégral avec dépassements, changements de file et reprise", () => {
  const sim = simulation(),
    rand = random(2813);
  let steer = 0,
    lanes = new Set();
  for (let n = 0; n < 3100 && sim.car.s < length; n++) {
    if (n % 14 === 0) steer = Math.floor(rand() * 3) - 1;
    sim.step(0.1, steer, 1);
    safety(sim);
    lanes.add(sim.car.x > 4.75);
  }
  assert.equal(lanes.size, 2);
  assert.equal(sim.car.s, length);
  assert.equal(sim.car.v, 0);
  sim.reset(1850);
  assert.equal(section(sim.car.s)[1], "Saint-Gothard");
  safety(sim);
});
