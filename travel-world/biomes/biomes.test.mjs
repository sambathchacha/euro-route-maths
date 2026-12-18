import test from "node:test";
import assert from "node:assert/strict";
import catalog from "../catalog.json" with { type: "json" };
import { REGIONS, REGION_IDS } from "./regions.mjs";
import { SCANDINAVIA } from "../landscape/biomes.mjs";
import { CITIES, COUNTRIES } from "./cities.mjs";
import { routeBiomes, isV7Route, partRegions, LENGTH } from "./route.mjs";

const J = (from, to, map = "europe") => ({ map, mode: "car", from, to });
const roads = ["europe", "france"].flatMap((m) => catalog.maps[m].routes.map((r) => J(r.a, r.b, m)));

test("sept régions complètes, Scandinavie = biome V7.4 inchangé", () => {
  assert.equal(REGION_IDS.length, 7);
  for (const id of REGION_IDS) {
    const r = REGIONS[id];
    for (const k of ["landscape", "vegetation", "relief", "architecture", "water", "atmosphere"]) assert.ok(r[k], `${id}.${k}`);
    assert.equal(r.water.length, 3);
  }
  assert.deepEqual(REGIONS.scandinavia.landscape, SCANDINAVIA);
});

test("toutes les villes routières sont configurées avec un pays connu", () => {
  for (const m of ["europe", "france"])
    for (const id of Object.keys(catalog.maps[m].cities)) {
      assert.ok(CITIES[id], id);
      assert.ok(COUNTRIES[CITIES[id].country], id);
      assert.ok(REGIONS[CITIES[id].region], id);
    }
  for (const j of roads) assert.ok(isV7Route(j, true), `${j.from}-${j.to}`);
});

test("Alsace, mode à pied et biomes désactivés restent en V6 ; le pilote reste V7", () => {
  assert.equal(isV7Route({ map: "alsace", mode: "walk", from: "sxb-centre", to: "kehl" }, true), false);
  assert.equal(isV7Route({ ...J("paris", "lyon"), mode: "walk" }, true), false);
  assert.equal(isV7Route(J("paris", "lyon"), false), false);
  assert.equal(isV7Route(J("stockholm", "oslo"), false), true);
  assert.equal(isV7Route(J("paris", "athenes"), true), false); // pas de route directe
});

test("Stockholm–Oslo : Scandinavie sur tout le trajet, sans transition", () => {
  for (const j of [J("stockholm", "oslo"), J("oslo", "stockholm")]) {
    const b = routeBiomes(j);
    assert.deepEqual(b.unique, ["scandinavia"]);
    for (let s = 0; s <= LENGTH; s += 25) assert.deepEqual(b.weights(s), [["scandinavia", 1]]);
  }
});

test("régions représentatives", () => {
  assert.deepEqual(routeBiomes(J("marseille", "nice")).unique, ["mediterranean"]);
  assert.ok(partRegions(J("zurich", "milan")).includes("alpine"));
  assert.equal(routeBiomes(J("munich", "vienne")).dominant, "central");
  assert.equal(routeBiomes(J("paris", "bruxelles")).dominant, "temperate");
  assert.equal(routeBiomes(J("londres", "edimbourg")).dominant, "atlantic");
  assert.equal(routeBiomes(J("seville", "madrid")).to.region, "steppe");
  const bm = routeBiomes(J("bordeaux", "madrid"));
  assert.equal(bm.at(0), "atlantic");
  assert.equal(bm.at(LENGTH - 1), "steppe");
});

test("transitions : poids continus, somme 1, au plus deux régions", () => {
  const b = routeBiomes(J("bordeaux", "madrid"));
  let prev = null;
  for (let s = 0; s < LENGTH; s += 1) {
    const w = b.weights(s);
    assert.ok(w.length <= 2);
    assert.ok(Math.abs(w.reduce((t, x) => t + x[1], 0) - 1) < 1e-9);
    const h = b.mix(s, (r) => r.relief.hills);
    if (prev !== null) assert.ok(Math.abs(h - prev) < 0.05, `saut à ${s}`);
    prev = h;
  }
  const picks = new Set();
  for (let s = 0; s < LENGTH; s += 3) picks.add(b.pick(s, 7));
  assert.ok(picks.size >= 2);
  assert.equal(b.pick(512.3, 4), b.pick(512.3, 4)); // déterministe
});

test("départs et arrivées : nom local, drapeau, langue des panneaux", () => {
  const b = routeBiomes(J("munich", "vienne"));
  assert.equal(b.from.local, "München");
  assert.equal(b.to.country, "AT");
  assert.equal(b.rest(LENGTH - 10), "Rastplatz");
  assert.equal(routeBiomes(J("lyon", "marseille", "france")).from.rest, "Aire de repos");
});

test("couches de sol de chaque région présentes dans la bibliothèque et l'export", async () => {
  const { readFileSync, existsSync } = await import("node:fs");
  const list = readFileSync(new URL("../export-demo.py", import.meta.url), "utf8");
  for (const id of REGION_IDS) {
    const g = REGIONS[id].landscape.ground;
    for (const p of ["low", "high", "ultra"])
      for (const [k, size] of Object.entries(g.sizes[p])) {
        const f = `${g.layers[k]}/${size}/diff`;
        assert.ok(existsSync(new URL(`../library/v7/surfaces/${f}.webp`, import.meta.url)), f);
        assert.ok(list.includes(f) || list.includes(`"${g.layers[k]}/"`), `${id} : ${f} absent de l'export`);
      }
  }
});
