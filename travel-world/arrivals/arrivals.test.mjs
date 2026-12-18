import test from "node:test";
import assert from "node:assert/strict";
import { composeArrival, arrivalKind, checkArrival, KINDS, FALLBACK, CITY_KINDS } from "./templates.mjs";
import { CITIES } from "../biomes/cities.mjs";
import { REGIONS } from "../biomes/regions.mjs";
import { DURATION, arrivalPose, arrivalCamera } from "./cinematic.mjs";

const cfg = (id) => {
  const c = CITIES[id], st = REGIONS[c.style || c.region].architecture.urban;
  return { id, name: c.local, region: c.region, style: c.style || c.region, water: !!c.water, colors: st.colors, core: st.core, floors: c.floors || st.floors };
};

test("six gabarits, exemples de la mission", () => {
  assert.deepEqual(KINDS.length, 6);
  const want = { copenhague: "quay", amsterdam: "quay", nice: "seafront", marseille: "seafront", paris: "monument", milan: "monument", rome: "monument", oslo: "modern", francfort: "modern", strasbourg: "oldtown", prague: "oldtown", vienne: "oldtown", annecy: "panorama", grenoble: "panorama" };
  for (const [id, k] of Object.entries(want)) assert.equal(arrivalKind(id, cfg(id)), k, id);
  for (const k of KINDS) assert.ok(Object.values(CITY_KINDS).includes(k));
});

test("60 villes : route prolongée, axe libre, rien sur la chaussée ni sur l'eau ; composition déterministe", () => {
  for (const id of Object.keys(CITIES)) {
    const c = composeArrival(cfg(id));
    assert.deepEqual(checkArrival(c), [], id);
    assert.ok(c.blocks.length <= 26, `${id} : ${c.blocks.length} bâtiments`);
    assert.ok(c.items.length <= 120, `${id} : ${c.items.length} objets`);
    assert.deepEqual(composeArrival(cfg(id)), c);
  }
});

test("asymétrie : les deux côtés de la route diffèrent", () => {
  for (const id of ["copenhague", "nice", "paris", "oslo", "strasbourg", "annecy"]) {
    const c = composeArrival(cfg(id));
    const left = c.blocks.filter((b) => b.u < 0).length, right = c.blocks.filter((b) => b.u > 0).length;
    assert.notEqual(left, right, id);
  }
});

test("emplacements des ressources attendues : essences et colombages avec repli existant", () => {
  const med = composeArrival(cfg("nice"));
  assert.ok(med.trees.some((t) => t.species === "palm"));
  assert.ok(composeArrival(cfg("strasbourg")).blocks.some((b) => b.facade === "halftimber"));
  for (const sp of ["palm", "stonepine", "cypress", "olive"]) assert.ok(FALLBACK[sp], sp);
  for (const id of Object.keys(CITIES)) for (const t of composeArrival(cfg(id)).trees) assert.ok(FALLBACK[t.species], `${id} ${t.species}`);
});

test("séquence d'arrivée : 4 à 6 s, rangement progressif dans une baie libre à droite", () => {
  assert.ok(DURATION >= 4 && DURATION <= 6);
  for (const id of Object.keys(CITIES)) {
    const c = composeArrival(cfg(id));
    assert.ok(c.bay.u > 3.6 && c.bay.u < 6.2, id);
    // Circulation à gauche : baie miroir, libre elle aussi.
    const l = composeArrival({ ...cfg(id), drive: "left" });
    assert.ok(l.bay.u < -3.6 && l.bay.u > -6.2 && l.drive === "left", id);
    assert.ok(l.items.every((x) => !(x.a > l.bay.a - 7 && x.a < l.bay.a + 7 && x.u < -3.9 && x.u > -6.1)), id);
    assert.deepEqual(checkArrival(l), [], id);
    const free = (x) => !(x.a > c.bay.a - 7 && x.a < c.bay.a + 7 && x.u > 3.9 && x.u < 6.1);
    assert.ok(c.items.every(free) && c.trees.every(free) && c.cars.every(free), id);
  }
  const scene = composeArrival(cfg("nice"));
  let prev = -1;
  for (let t = 0; t <= 1.0001; t += 0.05) {
    const p = arrivalPose(scene, t);
    assert.ok(p.ahead >= prev - 1e-9);
    prev = p.ahead;
  }
  assert.equal(arrivalPose(scene, 0).ahead, 0);
  assert.ok(Math.abs(arrivalPose(scene, 1).ahead - scene.bay.a) < 1e-9 && arrivalPose(scene, 1).side === 1);
  assert.equal(arrivalCamera(0).p, 0);
  assert.equal(arrivalCamera(1).p, 1);
});
