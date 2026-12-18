import * as T from "three";
import { createRoadBuilder, defaultMaterials, ZONE } from "./geometry.mjs";
import { createLayout } from "./layout.mjs";
import { E18 } from "./tracks.mjs";
import { createTraffic } from "./traffic.mjs";
import { codexSpec } from "./codex.mjs";

export function createE18(journey, profile, surface, sample) {
  const reverse = journey.from === "oslo";
  const layout = createLayout(E18, { reverse });
  if (journey.pump != null)
    layout.accesses.push({
      from: journey.pump - 38,
      to: journey.pump + 38,
      side: 1,
    });
  if (["peage", "parking"].includes(journey.game))
    layout.accesses.push({ from: 1496, to: 1520, side: 1 });
  const traffic = createTraffic({ layout, profile, seed: journey.seed });
  const materials = defaultMaterials();
  materials.surface.dispose();
  materials.surface = surface;
  const builder = createRoadBuilder({
    layout,
    profile,
    materials,
    sample,
    terrain: 32,
  });
  const edge = (s, d = 1) => layout.side(layout.section(s), d).paved;
  // Réservation continue pour les rampes et les plateformes, dans les deux sens.
  const ranges = layout.ramps.map((r) => {
    const a = r.at(0),
      b = r.at(r.length);
    return [Math.min(a.s, b.s) - 5, Math.max(a.s, b.s) + 5];
  });
  for (const pad of layout.pads) ranges.push([pad.from - 5, pad.to + 5]);
  function reserve(s, u) {
    if (ranges.some(([a, b]) => s >= a && s <= b)) return 31;
    for (const a of layout.accesses)
      if (a.side * u > 0 && s >= a.from - 8 && s <= a.to + 8)
        return edge(s, a.side) + 13;
    return layout.extent(s)[u < 0 ? 0 : 1];
  }
  return {
    layout,
    traffic,
    edge,
    reserve,
    blocked(s, u, r = 2) {
      return (
        Math.abs(u) < reserve(s, u) + r ||
        layout.crossings.some(
          (c) =>
            Math.abs(s - c.s) < c.width / 2 + r && Math.abs(u) < c.extent + r,
        )
      );
    },
    mount(p, start, options) {
      const spec = codexSpec(layout, start, start + 100, sample, 32);
      if (spec.supported) {
        options.extent = 32;
        options.accesses = spec.accesses;
        return false;
      }
      const group = builder.sector(start, start + 100);
      const mesh = group.getObjectByName("surface");
      const g = mesh.geometry,
        { uv, roadInfo } = g.attributes;
      const masks = new Float32Array(uv.count * 4);
      // Distance en voies depuis le bord régulier, continue même en rabattement.
      let last, sec;
      for (let i = 0; i < uv.count; i++) {
        const u = uv.getX(i),
          s = uv.getY(i);
        if (s !== last) {
          sec = layout.section(s);
          last = s;
        }
        const side = layout.side(sec, u < 0 ? -1 : 1);
        masks[4 * i] = (side.regular - Math.abs(u)) / sec.lane;
        masks[4 * i + 1] = sec.lane;
        masks[4 * i + 2] =
          roadInfo.getX(i) === ZONE.deck ? 1 : options.shade(s, u);
        masks[4 * i + 3] = options.shore(s, u);
      }
      g.setAttribute("roadMask", new T.BufferAttribute(masks, 4));
      g.deleteAttribute("color");
      mesh.receiveShadow = profile !== "low";
      const equipment = group.getObjectByName("equipment");
      if (equipment) equipment.castShadow = profile !== "low";
      p.add(group);
      return true;
    },
    dispose() {
      builder.dispose();
      materials.marking.dispose();
      materials.equipment.dispose();
    },
  };
}
