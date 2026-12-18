import test from "node:test";
import assert from "node:assert/strict";
import { Group, MeshStandardMaterial, Vector3 } from "three";
import { createE18 } from "./integration.mjs";

for (const from of ["stockholm", "oslo"]) {
  test("E18 intégrée depuis " + from, () => {
    const surface = new MeshStandardMaterial();
    const road = createE18({ from, seed: 1, pump: 1260 }, "high", surface,
      (s, u) => new Vector3(u, s / 20, -s));
    const tunnel = 812;
    for (let s = tunnel; s <= tunnel + 72; s++)
      assert.equal(road.layout.section(s).type, "1x1");
    assert.ok(road.blocked(1260, road.edge(1260) + 10));
    for (const ramp of road.layout.ramps) {
      const q = ramp.at(ramp.length / 2);
      assert.ok(road.blocked(q.s, q.u));
    }
    for (let start = -100; start <= 1500; start += 100) {
      const parent = new Group();
      const options = { shade: () => 1, shore: () => -10 };
      if (!road.mount(parent, start, options)) {
        assert.equal(options.extent, 32);
        continue;
      }
      const mesh = parent.getObjectByName("surface");
      assert.equal(mesh.material, surface);
      const { roadMask, roadInfo, position } = mesh.geometry.attributes;
      for (const attr of [roadMask, roadInfo, position]) {
        assert.equal(attr.count, position.count);
        assert.ok(attr.array.every(Number.isFinite));
      }
      parent.traverse(o => o.geometry?.dispose());
    }
    road.dispose();
    surface.dispose();
  });
}

// Stations du jeu : (q + 0,64) / 4 du trajet, soit 240, 615, 990 et 1365, dans les deux sens.
test("E18 : station libre de toute bretelle et tunnel du moteur en 1×1", () => {
  for (const from of ["stockholm", "oslo"])
    for (const pump of [240, 615, 990, 1365]) {
      const road = createE18({ from, seed: 3, pump }, "low", new MeshStandardMaterial(), (s, u) => new Vector3(u, 0, -s));
      const L = road.layout;
      for (let s = pump - 45; s <= pump + 45; s++) assert.equal(L.section(s).auxF, 0, `${from} ${pump} voie auxiliaire à ${s}`);
      for (const r of L.ramps)
        for (let p = 0; p <= r.length; p += 2) {
          const q = r.at(p);
          assert.ok(!(q.u > 0 && Math.abs(q.s - pump) < 45), `${from} ${pump} bretelle à ${q.s}`);
        }
      for (let s = 806; s <= 890; s++) assert.equal(L.section(s).type, "1x1", `${from} tunnel ${s}`);
      road.dispose();
    }
});
