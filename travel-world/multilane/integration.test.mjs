import test from "node:test";
import assert from "node:assert/strict";
import { Group, MeshStandardMaterial, Vector3 } from "three";
import { createE18 } from "./integration.mjs";

for (const from of ["stockholm", "oslo"]) {
  test("E18 intégrée depuis " + from, () => {
    const surface = new MeshStandardMaterial();
    const road = createE18({ from, seed: 1, pump: 1260 }, "high", surface,
      (s, u) => new Vector3(u, s / 20, -s));
    const tunnel = from === "oslo" ? 616 : 812;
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
