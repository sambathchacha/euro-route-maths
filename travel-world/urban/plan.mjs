// Canonical road coordinates: s increases from the first city to the second.
// Lots occupy half-open longitudinal intervals, never owned by two sectors.
export const profiles = {
  low: { range: 290, near: 80, pixels: 750000, calls: 120, triangles: 180000 },
  high: {
    range: 390,
    near: 125,
    pixels: 1500000,
    calls: 190,
    triangles: 420000,
  },
  ultra: {
    range: 490,
    near: 180,
    pixels: 2100000,
    calls: 280,
    triangles: 850000,
  },
};
export const cities = {
  stockholm: {
    name: "Stockholm",
    water: -1,
    quay: [0, 52],
    bridge: [52, 68],
    landmark: [72, 89, -1],
    colors: [0xd99854, 0xecc88d, 0xc96a50, 0xeca46b, 0xf5dfb6],
    core: ["H1", "H2", "H3"],
    floors: [4, 6],
    paving: 0xeae4da,
  },
  oslo: {
    name: "Oslo",
    water: -1,
    quay: [20, 96],
    landmark: [2, 18, -1],
    colors: [0xeee7d6, 0xb6cbd0, 0x9ca99e, 0xeee1cb, 0x677c8a],
    core: ["M1", "M2", "R3"],
    floors: [5, 9],
    paving: 0xdfe3e4,
  },
};
export const zones = [
  { id: "Z4", end: 90, density: 1, setback: 6, width: 17, depth: 14 },
  {
    id: "Z3",
    end: 180,
    density: 0.9,
    setback: 9,
    width: 16,
    depth: 13,
    types: ["R1", "R2", "R3"],
    floors: [3, 6],
  },
  {
    id: "Z2",
    end: 260,
    density: 0.86,
    setback: 13,
    width: 18,
    depth: 24,
    types: ["C1", "C2", "C3", "I1"],
    floors: [1, 3],
  },
  {
    id: "Z1",
    end: 340,
    density: 0.5,
    setback: 21,
    width: 16,
    depth: 18,
    types: ["I1", "C2"],
    floors: [1, 2],
  },
];
export function random(n) {
  let x = Math.imul(n | 0, 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}
const hit = (a, b, [l, r]) => a < r && b > l;
export function createPlan({
  layout,
  ends = [cities.stockholm, cities.oslo],
  bands = zones,
  exclusions = [],
  reserve,
  seed = 74,
  streets = [30, 110, 230],
  adjust = (x) => x,
}) {
  const length = layout.length;
  if (
    ends.length !== 2 ||
    !bands.length ||
    bands.at(-1).end * 2 > length ||
    bands.some(
      (z, i) =>
        !(z.end > (bands[i - 1]?.end ?? 0)) || z.density < 0 || z.density > 1,
    )
  )
    throw Error("Invalid urban bands");
  const limits = [...exclusions];
  for (const c of layout.crossings ?? [])
    limits.push([c.s - c.width / 2 - 3, c.s + c.width / 2 + 3]);
  for (const a of [...layout.accesses, ...layout.pads])
    limits.push([a.from - 8, a.to + 8, a.side ?? a.dir]);
  for (const r of layout.ramps) {
    const a = r.at(0).s,
      b = r.at(r.length).s;
    limits.push([Math.min(a, b) - 6, Math.max(a, b) + 6, r.dir]);
  }
  const clear = (a, b, d) =>
    !limits.some(
      (range) => (!range[2] || !d || d === range[2]) && hit(a, b, range),
    );
  const edge = (s, d) =>
    Math.max(layout.extent(s)[d < 0 ? 0 : 1], reserve?.(s, d) ?? 0);
  const districts=ends.map(city=>city.identity?bands.map((band,i)=>{
    const z=city.identity.zones[i];
    return {...band,end:z.end,types:z.templates,density:z.density};
  }):bands);
  const at = (s) => {
    const start = s < length / 2,
      city = ends[start ? 0 : 1],
      distance = start ? s : length - s;
    const zone = districts[start?0:1].find((z) => distance < z.end);
    return {
      city,
      distance,
      zone,
      bridge: !!city.bridge && hit(distance, distance + 0.001, city.bridge),
      quay: hit(distance, distance + 0.001, city.quay),
    };
  };
  const landmarks = [],
    junctions = [];
  ends.forEach((city, i) => {
    const pos = (t) => (i ? length - t : t);
    const [l, r, d] = city.landmark;
    landmarks.push([Math.min(pos(l), pos(r)), Math.max(pos(l), pos(r)), d]);
    for (const t of streets) {
      const s = pos(t),
        sec = layout.section(s);
      if (
        !at(s).zone ||
        !clear(s - 9, s + 9) ||
        sec.median > 0 ||
        sec.auxF ||
        sec.auxB ||
        (city.bridge && hit(t - 9, t + 9, city.bridge))
      )
        continue;
      junctions.push(s);
    }
  });
  const street = (a, b, r = 5) =>
    junctions.some((s) => hit(a, b, [s - r, s + r]));
  const plots = [];
  for (let s = 10; s < length; s += 20)
    for (const d of [-1, 1]) {
      const { zone: z, city, distance } = at(s);
      if (!z) continue;
      const n = seed + s * 31 + d * 127,
        pick = (arr, k) => arr[Math.floor(random(n + k) * arr.length)];
      const floors = z.floors ?? city.floors;
      const count =
        floors[0] + Math.floor(random(n + 1) * (floors[1] - floors[0] + 1));
      const lot = adjust({
        id: city.name + "-" + s + "-" + d,
        s,
        d,
        zone: z.id,
        city: city.name,
        style: city.style,
        type: pick(z.types ?? city.core, 2),
        variant: Math.floor(random(n + 3) * 4),
        color: pick(city.colors, 4),
        width: z.width,
        depth: z.depth,
        floors: count,
        height: count * 3.1 + 1,
        setback: z.setback,
        rotation: 0,
      });
      if (!lot || random(n) >= z.density) continue;
      // Shorten the waterfront frontage at the edge of a canal, never over water.
      if (
        city.bridge &&
        distance < city.bridge[0] &&
        distance + lot.width / 2 > city.bridge[0] &&
        lot.rotation === 0
      ) {
        lot.width = Math.min(lot.width, city.bridge[0] - distance + 9);
        lot.s = s + (s < length / 2 ? 1 : -1) * (lot.width / 2 - 9.5);
      }
      const { width: w, depth: h, rotation: r } = lot;
      if (
        Math.abs(lot.s - s) + w / 2 > 10 ||
        lot.d !== d ||
        ![w, h, lot.height, lot.floors, lot.setback].every(
          (x) => Number.isFinite(x) && x > 0,
        ) ||
        !Number.isFinite(r)
      )
        throw Error("Invalid lot");
      const span = Math.abs(w * Math.cos(r)) + Math.abs(h * Math.sin(r));
      const depth = Math.abs(h * Math.cos(r)) + Math.abs(w * Math.sin(r));
      if (Math.abs(lot.s - s) + span / 2 > 10 || span > 19.9 || lot.setback < 5)
        throw Error("Lot outside parcel");
      const a = lot.s - span / 2,
        b = lot.s + span / 2;
      if (
        !clear(a, b, d) ||
        street(a, b, 6) ||
        landmarks.some((v) => v[2] === d && hit(a, b, v)) ||
        (city.bridge &&
          hit(
            at(lot.s).distance - span / 2,
            at(lot.s).distance + span / 2,
            city.bridge,
          )) ||
        (city.water === d &&
          hit(distance - span / 2, distance + span / 2, city.quay))
      )
        continue;
      let outer = 0;
      for (let t = Math.floor(a); t <= Math.ceil(b); t++)
        outer = Math.max(outer, edge(t, d));
      plots.push({ ...lot, a, b, u: d * (outer + lot.setback + depth / 2) });
    }
  // The host may reserve a pedestrian square beyond each playable end.
  const plazas = [];
  ends.forEach((city, i) => {
    const sign = i ? 1 : -1,
      stop = i ? length : 0;
    if (
      !clear(stop - 2, stop + 2) ||
      !clear(stop + Math.min(0, sign * 60), stop + Math.max(0, sign * 60))
    )
      return;
    const blocks = [];
    function add(offset, u, turn, k) {
      const floors = city.floors[0] + (k % 3);
      blocks.push({
        id: city.name + "-square-" + k,
        city: city.name,
        style: city.style,
        zone: "Z4",
        type: city.core[k % city.core.length],
        s: stop + offset * sign,
        u,
        turn,
        variant: k % 4,
        color: city.colors[k % city.colors.length],
        floors,
        height: floors * 3.1 + 1,
        width: 16.5,
        depth: 12,
      });
    }
    for (const d of [-1, 1])
      for (let j = 0; j < 2; j++)
        add(10 + j * 17, d * 22, (-d * Math.PI) / 2, j + (d > 0 ? 2 : 0));
    for (let j = -3; j <= 3; j++)
      add(44, j * 17, sign === 1 ? 0 : Math.PI, j + 7);
    plazas.push({ city, stop, sign, blocks });
  });
  return {
    length,
    at,
    plots,
    edge,
    clear,
    street,
    junctions,
    landmarks,
    limits,
    plazas,
  };
}
