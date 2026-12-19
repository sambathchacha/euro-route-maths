import * as T from "three";
import { createRoadBuilder, defaultMaterials, ZONE } from "./geometry.mjs";
import { createLayout } from "./layout.mjs";
import { E18 } from "./tracks.mjs";
import { createTraffic } from "./traffic.mjs";
import { codexSpec } from "./codex.mjs";

/* La station du jeu (journey.pump, à droite du trajet) peut tomber sur une bretelle : on retire alors les voies
 * auxiliaires et bretelles de ce côté qui la chevauchent (à ±50 m), avec leur partenaire. */
export function e18For(journey) {
  const reverse = journey.from === "oslo" && journey.to === "stockholm"; // V7.5 : miroir réservé au pilote
  if (journey.pump == null) return E18;
  const dir = reverse ? -1 : 1,
    at = reverse ? E18.length - journey.pump : journey.pump,
    hit = (a, b) => a < at + 50 && b > at - 50;
  const rampSpan = (r) => [r.gore - (r.kind === "exit" ? 0 : r.length), r.gore + (r.kind === "exit" ? r.length : 0)].map((x, i, l) => (r.dir > 0 ? x : 2 * r.gore - l[1 - i]));
  const gore = (a) => (a.kind === "exit") === a.dir > 0 ? a.to : a.from;
  let aux = E18.aux.filter((a) => !(a.dir === dir && hit(a.from, a.to)));
  let ramps = E18.ramps.filter((r) => !(r.dir === dir && hit(...rampSpan(r))));
  // Une bretelle sans sa voie auxiliaire (et inversement) disparaît aussi.
  ramps = ramps.filter((r) => aux.some((a) => a.dir === r.dir && a.kind === r.kind && gore(a) === r.gore));
  aux = aux.filter((a) => ramps.some((r) => r.dir === a.dir && r.kind === a.kind && gore(a) === r.gore));
  // Ne pas annoncer une sortie supprimée pour dégager la pompe.
  const signs = E18.signs.filter(g => ramps.some(r =>
    r.dir === g.dir && r.kind === "exit" && (r.gore < 750) === (g.kind === "rest")));
  return { ...E18, aux, ramps, signs };
}

/* V7.5 : textes des panneaux d'un trajet européen (sens physique = sens du trajet, sans miroir) : sorties vers la ville
 * d'arrivée (sens +1) ou de départ (sens −1), numéro de route du trajet, aires dans la langue du pays le plus proche. */
export function localize(spec, L) {
  if (!L) return spec;
  const rest = (s) => (s < L.length / 2 ? L.rest[0] : L.rest[1]),
    exit = (dir) => (dir > 0 ? L.to : L.from);
  return {
    ...spec,
    pads: spec.pads.map((p) => (p.kind === "rest" ? { ...p, label: rest(p.from) } : p)),
    crossings: spec.crossings.map((c) => ({ ...c, label: L.road || c.label })),
    signs: spec.signs.map((g) =>
      g.kind === "rest" ? { ...g, text: rest(g.s) } : g.kind === "exit" ? { ...g, text: exit(g.dir), sub: L.road || g.sub } : g),
  };
}

export function createE18(journey, profile, surface, sample, transform = spec => spec, path=null) {
  const reverse = journey.from === "oslo" && journey.to === "stockholm"; // V7.5 : miroir réservé au pilote
  const spec=e18For(journey), effective=transform(spec);
  const layout = createLayout(effective, { reverse });
  if(path){
    // Les voies britanniques et irlandaises sont symétriques, sans bretelles latérales.
    layout.path=path;
    const {laneU,playerU}=layout;
    layout.playerU=s=>playerU(s)*path.direction(s);
    layout.laneU=(sec,d,k)=>laneU(sec,d,k)*path.direction(sec.s);
  }
  if (journey.pump != null)
    layout.accesses.push({
      from: journey.pump - 38,
      to: journey.pump + 38,
      side: path?.side(journey.pump)??1,
    });
  if (["peage", "parking"].includes(journey.game))
    layout.accesses.push({ from: 1496, to: 1520, side: path?.side(1500)??1 });
  const traffic = createTraffic({ layout, profile, seed: journey.seed });
  const materials = defaultMaterials();
  materials.surface.dispose();
  materials.surface = surface;
  // Ouvrages du moteur (coordonnées du trajet) : viaduc à 548, sites des arrêts et station à droite, portails.
  const tunnel = [E18.tunnel.from, E18.tunnel.to];
  const avoid = (s, u) =>
    Math.abs(s - 548) < 10 ||
    (s > tunnel[0] - 12 && s < tunnel[1] + 12) ||
    (u*(path?.side(s)??1) > 0 && [383, 758, 1133, 1508].some((t) => Math.abs(s - t - 8) < 22)) ||
    (u*(path?.side(s)??1) > 0 && journey.pump != null && Math.abs(s - journey.pump) < 46);
  const builder = createRoadBuilder({
    layout,
    profile,
    materials,
    sample,
    terrain: 32,
    signSize: effective!==spec && profile==="low" ? 512 : path && profile==="high" ? 768 : 1024,
    avoid,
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
    layout,path,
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
