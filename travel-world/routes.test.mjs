import assert from "node:assert/strict";
import { maps, plan, landscapes, vehicles } from "./regions.mjs";
let count = 0;
const styles = new Set(),
  seeds = new Set();
for (const [map, { cities, routes, travel }] of Object.entries(maps)) {
  const reached = new Set([Object.keys(cities)[0]]);
  for (const city of reached)
    for (const { a, b } of routes) {
      if (city === a) reached.add(b);
      if (city === b) reached.add(a);
    }
  assert.equal(reached.size, Object.keys(cities).length);
  console.log(map, reached.size, "cities", routes.length, "links");
  for (const { a, b, km } of routes) {
    assert(cities[a] && cities[b] && a !== b && km > 0);
    for (const [from, to] of [
      [a, b],
      [b, a],
    ]) {
      const args = { map, from, to };
      if (travel === "local") {
        assert.throws(() => plan(args), RangeError);
        for (const mode of ["walk", "bike"]) {
          const route = plan({ ...args, mode });
          assert.equal(route.km, km);
          assert.equal(route.mode, mode);
          assert.deepEqual(route, plan({ ...args, mode }));
        }
        continue;
      }
      const r = plan(args);
      assert.deepEqual(r, plan(args));
      assert.equal(r.km, km);
      assert.equal(r.b.name, cities[to].name);
      assert(!seeds.has(r.seed));
      seeds.add(r.seed);
      assert.equal(r.parts.length, 15);
      for (const p of r.parts) {
        assert(p.height > 0 && p.fields.length && p.code);
        styles.add(p.kind);
      }
      count++;
    }
  }
}
assert.deepEqual(styles, new Set(Object.keys(landscapes)));
assert.equal(vehicles.length, 16);
assert.throws(() => plan({ map: "france", from: "paris", to: "zurich" }));
console.log(
  count,
  "directions",
  styles.size,
  "landscapes",
  vehicles.length,
  "vehicles",
);
