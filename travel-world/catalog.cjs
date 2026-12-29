// Extract public map metadata only. Run against reviewed source snapshots.
const fs = require("node:fs"),
  vm = require("node:vm");
const maps = {},
  vehicles = new Set(), colors = {};
for (const path of process.argv.slice(2)) {
  const window = {};
  vm.runInNewContext(
    fs.readFileSync(path, "utf8"),
    { window },
    { timeout: 2000 },
  );
  const { MAPS, VEHICLES } = window.ERM.Data;
  for (const { id, color } of VEHICLES) { vehicles.add(id); colors[id] = color; }
  for (const [id, m] of Object.entries(MAPS)) {
    const dst = (maps[id] ??= { travel: m.travel, cities: {}, routes: [] });
    for (const { id, name, lon, lat, code } of m.cities)
      dst.cities[id] = { name, lon, lat, code };
    for (const { a, b, km, roads, euro, path } of m.routes) {
      const route = { a, b, km, road: [...roads, ...euro].join(" · ") || path };
      const index = dst.routes.findIndex(
        (r) => [r.a, r.b].includes(a) && [r.a, r.b].includes(b),
      );
      if (index < 0) dst.routes.push(route);
      else dst.routes[index] = route;
    }
  }
}
if (!maps.alsace || !maps.france || !maps.europe) throw Error("Missing map");
fs.writeFileSync(
  "catalog.json",
  JSON.stringify({ maps, vehicles: [...vehicles], colors }, null, 2) + "\n",
);
