import data from "./catalog.json" with { type: "json" };
export const { maps, vehicles } = data;
export const landscapes = {
  country: { name: "Campagne", height: 1, trees: 32, fields: [0, 1, 3, 4, 5] },
  vines: { name: "Vignobles", height: 1.2, trees: 18, fields: [0, 2, 3] },
  forest: { name: "Forêt", height: 1.15, trees: 72, fields: [2, 5] },
  mountain: { name: "Montagnes", height: 2.1, trees: 42, fields: [2, 5] },
  plain: { name: "Plaine", height: 0.23, trees: 11, fields: [1, 3, 4] },
  coast: { name: "Littoral", height: 0.34, trees: 12, fields: [0, 1, 4] },
  village: { name: "Village", height: 0.68, trees: 21, fields: [0, 1, 5] },
  urban: { name: "Ville", height: 0.15, trees: 9, fields: [5] },
};
const ports = new Set(
  "nice marseille barcelone naples palerme athenes biarritz brest porto lisbonne copenhague oslo stockholm dublin edimbourg montpellier perpignan".split(
    " ",
  ),
);
const small = new Set(
  "kehl colmar orleans annecy nancy caen metz reims dijon saverne molsheim".split(
    " ",
  ),
);
function region(lon, lat) {
  if (lat >= 55) return "nord";
  if (lon > 14 && lat < 46) return "balkans";
  if (lat < 44.1) return "sud";
  if (lon > 5.3 && lon < 14.8 && lat < 47.7) return "alpes";
  if (lon > 6.7 && lon < 8.5 && lat < 49.2) return "rhin";
  if (lon < 0.5 || (lat > 51 && lon < 1)) return "ouest";
  return "centre";
}
function biome(x, y, zone) {
  if (
    zone === "alpes" ||
    (y < 43.4 && y > 42.1 && x > -1.9 && x < 2.8) ||
    (x > 2 && x < 3.6 && y > 44 && y < 46.2)
  )
    return "mountain";
  if (
    zone === "rhin" ||
    (x > 3.7 && x < 5.4 && y > 45 && y < 49.4) ||
    (x > -1.3 && x < 0.3 && y > 44.5 && y < 45.6) ||
    (y < 44 && x < -6)
  )
    return "vines";
  if (
    zone === "nord" ||
    (x > 5.5 && x < 10 && y < 51) ||
    (x > 12 && y > 48 && y < 51) ||
    (x < 0 && y < 44.5 && y > 43.6)
  )
    return "forest";
  if (
    y > 49.8 ||
    (x > 15 && y > 44) ||
    (y < 42 && x < 1) ||
    (x > 1 && x < 3 && y > 47)
  )
    return "plain";
  return "country";
}
export function plan({
  map = "europe",
  mode = "car",
  from = "strasbourg",
  to = "zurich",
} = {}) {
  const m = Object.hasOwn(maps, map) && maps[map];
  const r = m?.routes?.find(
    (r) => (r.a === from && r.b === to) || (r.b === from && r.a === to),
  );
  if (
    !r ||
    (m.travel === "local" ? !["walk", "bike"].includes(mode) : mode !== "car")
  )
    throw RangeError("Invalid route or travel mode");
  const a = m.cities[from],
    b = m.cities[to];
  let seed = 1;
  for (const c of [map, from, to].join("/"))
    seed = (seed * 131 + c.charCodeAt(0)) % 2147483647;
  const parts = Array.from({ length: 15 }, (_, i) => {
    const f = (i + 0.5) / 15,
      x = a.lon + (b.lon - a.lon) * f,
      y = a.lat + (b.lat - a.lat) * f;
    const zone = region(x, y),
      city = i < 7 ? from : to;
    let kind = biome(x, y, zone);
    if (
      ports.has(city) &&
      ((ports.has(from) &&
        ports.has(to) &&
        zone !== "nord" &&
        zone !== "ouest") ||
        i < 3 ||
        i > 11)
    )
      kind = "coast";
    else if (i === 14 || (i === 0 && !["rhin", "alpes", "nord"].includes(zone)))
      kind = small.has(city) ? "village" : "urban";
    else if (i === 4 || i === 10) kind = "village";
    if (map === "alsace") {
      const centre = ["sxb-gare", "sxb-centre", "kehl"].includes(city);
      kind = centre
        ? "urban"
        : city === "orangerie"
          ? "forest"
          : ["obernai", "molsheim"].includes(city)
            ? "vines"
            : i % 5 === 0
              ? "village"
              : "country";
    }
    const code = f < 0.5 ? a.code : b.code;
    return { ...landscapes[kind], kind, zone, code };
  });
  const side = (a.lat > b.lat ? 1 : -1) * (a.lon < 0 && b.lon < 0 ? 1 : -1);
  return {
    map,
    mode,
    from,
    to,
    a,
    b,
    km: r.km,
    road: r.road,
    parts,
    seed,
    side,
  };
}
