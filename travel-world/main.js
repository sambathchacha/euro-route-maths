import {createBuildingProvider} from "./urban/provider.mjs";
import {regionalRoad} from "./biomes/corridor.mjs";
import {cityRoute,mountCity} from "./urban/pilot.mjs";
import {createUrbanProps} from "./urban/props.mjs";
const urbanBase=new URL("../library/v74/",document.currentScript?.src||document.baseURI);
import { createE18 } from "./multilane/integration.mjs";
import { modelSlot } from "./models.js";
import { studioSet } from "./studio.js";
import { traveller } from "./mobility.js";
import { traffic, roadside, pilotModels } from "./roadside.js";
import { climate } from "./climate.js";
import { coachwork } from "./fleet.js";
import catalog from "./catalog.json" with { type: "json" };
import { maps, vehicles, plan, landscapes } from "./regions.mjs";
import { createV7, v7Profile, graphicsChoice, autoProfile, GRAPHICS_KEY } from "./v7.js";
import { createLandscape, landscapeEnabled, brightness } from "./landscape/index.mjs";
import { isV7Route, routeBiomes, hash as spotHash } from "./biomes/route.mjs";
import { REGIONS } from "./biomes/regions.mjs";
import { localize } from "./multilane/integration.mjs";
import { DURATION as ARRIVAL, arrivalPose, arrivalCamera, arrivalOverlay } from "./arrivals/cinematic.mjs";
import { nordicMaterials, density, NORDIC, terrainMaterials, TUNNEL as originalTunnel, mound as originalMound, tileBox, architectureMaterials, releaseVillageMaps, scaleUV, shoreMaterials } from "./nordic.js";
export { maps, vehicles, plan };
// V7.3.1 : sélecteur graphique des Paramètres (lecture du choix mémorisé et du profil automatique de l'appareil).
export const graphics = { key: GRAPHICS_KEY, choice: graphicsChoice, auto: autoProfile, options: ["auto", "low", "high", "ultra"] };
import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function createTravelWorld(canvas, showroom = false) {
  const gl = canvas.getContext("webgl2", {
    antialias: true,
    alpha: !!showroom,
  });
  if (!gl) {
    throw Error("WebGL 2");
  }
  const renderer = new T.WebGLRenderer({ canvas, context: gl }),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(51, 1, 0.12, 1150);
  const { sin, cos, PI, atan, abs } = Math,
    V = T.Vector3;
  let seed = 247;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function tex(w, h, draw) {
    if (showroom && w >= 1024) return new T.Texture();
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }
  // Sector eviction removes meshes. Keep shared materials reachable until final disposal.
  const sharedMaterials = new Set();
  function shared(m) {
    sharedMaterials.add(m);
    return m;
  }
  const basic = (color, map = null) =>
    shared(new T.MeshBasicMaterial({ color, map, side: T.DoubleSide }));
  const lit = (color, map = null) =>
    shared(new T.MeshLambertMaterial({ color, map, side: T.DoubleSide }));
  function mesh(g, m, parent = scene, x = 0, y = 0, z = 0) {
    const o = new T.Mesh(g, m);
    parent.add(o);
    o.position.set(x, y, z);
    return o;
  }
  function box(p, m, x, y, z, w, h, d) {
    return mesh(new T.BoxGeometry(w, h, d), m, p, x, y, z);
  }
  scene.fog = new T.FogExp2(0xabbab0, 0.0056);
  const ambient = new T.HemisphereLight(0xfffaff, 0xaaa19b, 1.94);
  scene.add(ambient);
  const sun = new T.DirectionalLight(0xffedc4, 2.1);
  sun.position.set(-5, 7, -4);
  scene.add(sun);
  // Painted skyline around the route
  const skyTex = tex(4096, 1024, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, 550);
    for (const [k, col] of [
      [0, "#2c78bd"],
      [0.56, "#72b7e5"],
      [0.91, "#ffecc7"],
      [1, "#eeddb9"],
    ])
      grad.addColorStop(k, col);
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 100; i++) {
      let x = rnd() * w,
        y = 220 + rnd() * 245,
        r = 10 + rnd() * 45;
      for (let j = 0; j < 90; j++) {
        const f = rnd() - 0.5;
        c.fillStyle = "rgba(255,253,241,.12)";
        c.beginPath();
        c.ellipse(
          x + f * r * 5,
          y - r * rnd() * (1 - abs(f) * 2),
          r * (0.2 + rnd() * 0.6),
          r * 0.24,
          0,
          0,
          7,
        );
        c.fill();
      }
    }
    for (let j = 0; j < 4; j++) {
      c.fillStyle = ["#a8b7c1", "#90a7ae", "#728e94", "#617d76"][j];
      for (let x = 0; x < w; x++) {
        let a = (x * 2 * PI) / w;
        let y =
          432 +
          j * 17 +
          24 * sin(9 * a + j * 5) +
          11 * sin(26 * a + j * 7) +
          4 * sin(71 * a) +
          3 * rnd();
        c.fillRect(x, y, 1, 600);
      }
    }
    const haze = c.createLinearGradient(0, 414, 0, 505);
    haze.addColorStop(0, "#84999b00");
    haze.addColorStop(1, "#84999b");
    c.fillStyle = haze;
    c.fillRect(0, 414, w, 610);
  });
  const sky = mesh(
    new T.CylinderGeometry(600, 600, 942, 100, 1, true),
    basic(0xffffff, skyTex),
  );
  sky.material.fog = false;
  // Horizon and fog must converge to the same colour, including at dusk.
  if (!showroom)
    sky.material.onBeforeCompile = (shader) => {
      shader.uniforms.hazeTint = { value: scene.fog.color };
      shader.fragmentShader =
        "uniform vec3 hazeTint;\n" +
        shader.fragmentShader.replace(
          "#include <map_fragment>",
          `#include <map_fragment>
       diffuseColor.rgb = mix(hazeTint, diffuseColor.rgb, smoothstep(.50, .618, vMapUv.y));`,
        );
    };
  sky.material.depthWrite = false;
  sky.renderOrder = -2;

  let journey = plan(),
    phase = (journey.seed % 628) / 100;
  const part = (i) => journey.parts[Math.max(0, Math.min(14, i))];
  function relief(s) {
    const t = s / 100 - 0.5,
      i = Math.floor(t),
      u = t - i;
    return (
      part(i).height +
      (part(i + 1).height - part(i).height) * u * u * (3 - 2 * u)
    );
  }
  let town=null, catalogue=null, loading=null, urbanFailed=false, pendingRedraw=null, urbanProps=null, parkedRoots=null;
  const urbanEnabled=new URLSearchParams(location.search).get("urban")!=="off";
  const distanceToCity=t=>Math.min(t,1500-t);
  const cityBlend=t=>town?T.MathUtils.smoothstep(distanceToCity(t),255,460):1;
  const X = (s) =>
    journey.map === "alsace"
      ? 5 * sin(s / 22 + phase)
      : (27 * sin(s / 85 + phase) + 10 * sin(s / 48 - phase))*cityBlend(s);
  const Y = (s) =>
    journey.map === "alsace"
      ? 0.47 * sin(s / 23 + phase)
      : (3 * cos(s / 81 + phase) + 1.2 * sin(s / 44)) * relief(s)*cityBlend(s) + (multi?.path?.altitude(s)??0);
  const yaw = (s) => -atan((X(s + 1) - X(s - 1)) / 2);
  let multi=null, tunnelShift=0, TUNNEL=originalTunnel;
  const mound=t=>originalMound(t-tunnelShift);
  const allowMulti=new URLSearchParams(location.search).get("multilane")!=="off";
  function resetRoad(enable=false){
    town?.dispose();
    town=null;
    multi?.dispose();
    multi=null;
    if(enable && allowMulti && v7?.paved && pilot()){
      try {
        const sample=(t,u=0)=>new V(X(t)+u,ground(t,u),-t);
        const useCity=urbanEnabled&&!urbanFailed&&catalogue;
        const L=bio()?.labels, path=bio()?.corridor;
        multi=createE18(journey,profile,v7.multiMaterial,sample,path?spec=>regionalRoad(localize(useCity?cityRoute(spec,L):spec,L),path):useCity?spec=>localize(cityRoute(spec,L),L):L?spec=>localize(spec,L):undefined,path);
        if(useCity){
          urbanProps ||= createUrbanProps({v7,profile,roots:parkedRoots,fleet:pilotModels({low:320,high:384,ultra:480}[profile])});
          town=mountCity(scene,journey,multi,sample,catalogue,urbanProps.build,bio());
        }
        else if(urbanEnabled&&!urbanFailed&&!loading) loadCity();
      } catch(error){
        if(catalogue&&!urbanFailed){urbanFailed=true;console.warn("Repli urbain",error);return resetRoad(true)}
        console.warn("Repli E18",error)
      }
    }
    // Le tunnel reste à 812–884 du trajet dans les deux sens : la 1×1 de l'E18 couvre les deux emplacements
    // physiques, et la station du jeu (615 au retour) ne tombe plus contre un portail.
    tunnelShift=0;
    TUNNEL={...originalTunnel,from:originalTunnel.from+tunnelShift,to:originalTunnel.to+tunnelShift};
  }
  function loadCity(){
    const token=loading={};
    createBuildingProvider({renderer,profile,baseURL:urbanBase,cityBudget:true}).then(async provider=>{
      if(token!==loading){provider.dispose();return}
      token.provider=provider;
      await provider.preload();
      // V7.4.1 : voitures garées prêtes avant le premier montage (sinon volumes de repli jusqu'au secteur suivant).
      if(token!==loading)return;
      const roots=await pilotModels({low:320,high:384,ultra:480}[profile]).catch(()=>null);
      if(token!==loading)return;
      parkedRoots=roots;
      loading=null;
      catalogue=provider;
      clearSectors();
      resetRoad(true);
      if(!job || state==="paused")refresh();
    }).catch(error=>{
      if(token!==loading)return;
      loading=null;token.provider?.dispose();
      urbanFailed=true;
      console.warn("Repli urbain",error);
    });
  }
  function releaseCity(){
    town?.dispose();town=null;
    urbanProps?.dispose();urbanProps=null;
    loading?.provider?.dispose();loading=null;
    catalogue?.dispose();catalogue=null;parkedRoots=null;
    urbanFailed=false;
  }
  const pilot = () => isV7Route(journey);
  /* V7.5 : biomes du trajet courant (régions par tronçon, transitions, villes), recalculés au changement de trajet.
   * Scandinavie sur tout Stockholm–Oslo : mêmes valeurs qu'en V7.4.1, mêmes tirages aléatoires. */
  let biomeCache = null;
  const bio = () => (biomeCache?.j === journey ? biomeCache.b : (biomeCache = { j: journey, b: pilot() ? routeBiomes(journey) : null }).b);
  // Région d'un objet en t : tirée selon les poids dans une transition (hachage, sans consommer rnd).
  const regionAt = (t, salt = 0) => {
    const b = bio();
    if (!b) return REGIONS.scandinavia;
    const c = Math.max(0, Math.min(1499.9, t));
    return REGIONS[b.pick(c, salt)];
  };
  // Le sens de circulation appartient au trajet, y compris pendant le chargement
  // des matériaux V7 et en cas de repli sur la route à deux voies.
  const corridor = () => v7 ? bio()?.corridor : null;
  const drivingSide = t => corridor()?.side(t) ?? 1;
  const nearPump = (t) => journey.pump != null && abs(t - journey.pump) < 52;
  const atSite = (t) =>
    nearPump(t) ||
    (journey.map !== "alsace" &&
      ["station", "parking", "peage"].includes(journey.game) &&
      [383, 758, 1133, 1508].some((n) => abs(n - t) < 15));
  /* V6.2.1 : amplitude des collines par secteur, raccordée sur 60 m (villages plus plats, aucune colline côté eau près du littoral). */
  function hillScale(s, waterSide) {
    const v = (i) => {
      const k = part(i).kind;
      if (k === "coast") return waterSide ? 0 : i % 3 === 1 ? 0.3 : 1;
      return k === "village" || k === "urban" ? 0.3 : 1;
    };
    const i = Math.floor(s / 100),
      x = s - i * 100,
      // V7.5 : amplitude régionale (plaines 0,45 à 0,75, Alpes 1,75), fondue aux frontières de région.
      k = bio() ? bio().mix(Math.max(0, Math.min(1499.9, s)), (r) => r.relief.hills) : 1;
    if (x >= 30 && x <= 70) return v(i) * k;
    const [a, b, t] = x < 30 ? [v(i - 1), v(i), (x + 30) / 60] : [v(i), v(i + 1), (x - 70) / 60];
    return (a + (b - a) * t * t * (3 - 2 * t)) * k;
  }
  /* V6.4 (trajet pilote) : poids du littoral, nul aux extrémités voisines d'un autre paysage (raccord sur 30 m, sans
   * décrochement) ; rive irrégulière qui s'écarte de la route en baie à ces extrémités ; niveau d'eau. */
  function coastWeight(s) {
    const i = Math.floor(s / 100),
      x = s - i * 100,
      coast = (j) => part(j).kind === "coast",
      ease = (v) => (v >= 1 ? 1 : v * v * (3 - 2 * v));
    if (!coast(i)) return 0;
    return (coast(i - 1) ? 1 : ease(x / 30)) * (coast(i + 1) ? 1 : ease((100 - x) / 30));
  }
  const shoreline = (s) => {
    const edge = 20 + 3.2 * sin(s / 23 + 1.3) + 2.1 * sin(s / 9.7 + 4) + (1 - coastWeight(s)) * 35;
    if (!v7?.paved) return edge;
    const reserve = journey.pump != null && journey.side === drivingSide(journey.pump) ? 1-T.MathUtils.smoothstep(abs(s-journey.pump),40,66) : 0;
    if (natural()) {
      // V7.3 : rive sinueuse (baies de 4 à 70 m), toujours au-delà de la réserve de la chaussée, jamais plus près.
      const b = scenery.biome.shore,
        lo = Math.max(16 + (1 - coastWeight(s)) * 35, 26 * reserve, multi ? multi.reserve(s, journey.side) + 7 : 0);
      let w = 0;
      for (const [a, period] of b.bays) w += a * (0.5 + 0.5 * sin(s / period + period));
      return lo >= b.max ? lo : Math.min(b.max, lo + w);
    }
    return Math.max(edge, 26*reserve, multi ? multi.reserve(s,journey.side)+8 : 0);
  };
  const waterLevel = (s) => Y(s) - 0.5;
  /* Côté eau d'un secteur littoral : ni arbre, ni fleur, ni touffe (rien ne flotte). */
  const wet = (t, u) =>
    u * journey.side >= 8 && [Math.floor(t / 100), Math.floor((t + 3) / 100), Math.floor((t - 3) / 100)].some((i) => part(i).kind === "coast");
  function ground(s,u) {
    if(!multi) return naturalGround(s,u);
    if(town&&distanceToCity(s)<340){
      const blend=T.MathUtils.smoothstep(distanceToCity(s),260,340);
      if(!blend||abs(u)<58)return Y(s);
    }
    const width=multi.reserve(s,u);
    if(abs(u)<=width) return Y(s);
    return T.MathUtils.lerp(Y(s),naturalGround(s,u),T.MathUtils.smoothstep(abs(u),width,width+4));
  }
  /* V7.7 : pied d'un arbre ou d'un objet, au plus bas du terrain autour de lui. Le sol dessiné est interpolé entre des
   * sommets espacés de 2 m (long de la route) et jusqu'à 6 m (en travers) : sur une pente, le point exact du relief
   * peut se trouver au-dessus du maillage, et l'arbre flotter. Le minimum voisin garde le pied dans le sol. */
  function anchor(t, u, r = 3) {
    let y = ground(t, u);
    for (const [a, b] of [[r, 0], [-r, 0], [0, r], [0, -r]]) y = Math.min(y, ground(t + a * 0.34, u + b));
    return y;
  }
  // V7.3 : 0 au droit du viaduc (548) et des ponts de l'échangeur, 1 au-delà de 45 à 60 m (sans allocation).
  function worksFade(s) {
    let k = Math.min(1, abs(s - 548) / 45);
    if (multi) for (const c of multi.layout.crossings) k = Math.min(k, abs(s - c.s) / 60);
    return k;
  }
  function naturalGround(s, u) {
    if (atSite(s) && u * drivingSide(s) > 0 && abs(u) < 18) return Y(s);
    const hill = relief(s);
    let bank = 0,
      flat = 0;
    if (pilot() && u * journey.side >= 8) {
      // V6.4 : berge creusée en pente douce sous le plan d'eau, raccordée au relief voisin.
      const c = coastWeight(s);
      if (c > 0) {
        flat = c;
        const x = Math.min(1, Math.max(0, (abs(u) - shoreline(s) + 9) / 13)),
          near = Math.min(1, (abs(u) - 8) / 4);
        bank = c * near * near * 1.9 * x * x * (3 - 2 * x);
      }
    } else if (u * journey.side >= 9) {
      const i = Math.floor(s / 100);
      const coast = (j) => part(j).kind === "coast";
      if (coast(i) || (s % 100 === 0 && coast(i - 1))) return Y(s) - 0.55;
    }
    let extra = 0;
    if (pilot()) {
      // V6.2 : collines douces loin de la route, colline du tunnel (la voûte est enterrée).
      const a = abs(u),
        m = mound(s),
        far = Math.min(1, Math.max(0, (a - 11) / 35));
      extra =
        far *
        (1 - m) *
        hillScale(s, u * journey.side > 0) *
        (6 * sin(s / 173 + u / 97 + phase) * sin(s / 61 - phase) +
          4 * sin(s / 89 - u / 53) +
          4);
      if (natural() && far > 0) {
        // V7.3 : ruptures de pente (paliers) et plis, loin de la route ; rien près du viaduc ni des portails du tunnel.
        const r = scenery.biome.relief,
          k = T.MathUtils.smoothstep(a, r.from, r.to) * (1 - m) * hillScale(s, u * journey.side > 0) * worksFade(s),
          step = 3.2,
          q = extra / step,
          bench = (Math.floor(q) + T.MathUtils.smoothstep(Math.floor(q) + 0.62, Math.floor(q) + 1, q) - q) * step,
          fold = 1 - abs(sin(s / 37 + u / 29 + phase));
        extra += k * (bench * r.terrace / step + fold * fold * r.crease);
      }
      if (m > 0 && a > 6.6) {
        // V6.2.1 : talus du tunnel au-delà du gravier, raide sous la voûte, adouci à l'approche des portails.
        const fade = 1 - Math.min(1, Math.max(0, (a - 25) / 55)),
          inside = s >= TUNNEL.from && s <= TUNNEL.to,
          rise = Math.min(1, (a - 6.6) / (inside ? 1 : 4 + 22 * (1 - m)));
        extra += m * TUNNEL.top * rise * rise * (3 - 2 * rise) * fade * fade * (3 - 2 * fade);
      }
    }
    return (
      extra +
      Y(s) -
      bank +
      Math.max(0, abs(u) - 6) *
        (1 - flat) *
        hill *
        (0.081 +
          0.075 * sin(s / 59 + u / 53 + phase) +
          0.045 * cos(u / 15) +
          (hill > 1.3 ? 0.105 * (hill - 1.3) : 0))
    );
  }
  function grain(c, w, h, n) {
    for (let i = 0; i < n; i++) {
      c.fillStyle = rnd() > 0.5 ? "#ffffff20" : "#00000026";
      c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
    }
  }
  const asphalt = tex(512, 1024, (c, w, h) => {
    c.fillStyle = "#575858";
    c.fillRect(0, 0, w, h);
    for (let x of [65, 187, 325, 447]) {
      let g = c.createLinearGradient(x - 45, 0, x + 45, 0);
      g.addColorStop(0, "#16161700");
      g.addColorStop(0.5, "#16161730");
      g.addColorStop(1, "#16161700");
      c.fillStyle = g;
      c.fillRect(x - 45, 0, 90, h);
    }
    c.fillStyle = "#fffcde";
    for (let x of [15, 489]) c.fillRect(x, 0, 8, h);
    c.fillRect(251, 0, 10, 340);
    for (let i = 0; i < 23; i++) {
      c.beginPath();
      c.strokeStyle = i % 3 ? "#171f232b" : "#ffffff12";
      let x = rnd() * w,
        y = rnd() * h;
      c.moveTo(x, y);
      for (let j = 0; j < 12; j++)
        c.lineTo((x += rnd() * 10 - 4), (y += rnd() * 14));
      c.stroke();
    }
    grain(c, w, h, 190000);
  });
  const fields = [
    "#9ca849",
    "#d2ad54",
    "#809142",
    "#b5bb52",
    "#a99351",
    "#759447",
  ].map((col) =>
    basic(
      0xffffff,
      tex(256, 256, (c, w, h) => {
        c.fillStyle = col;
        c.fillRect(0, 0, w, h);
        for (let i = 0; i < 256; i += 8) {
          c.fillStyle = "#30270925";
          c.fillRect(i, 0, 3, h);
        }
        for (let i = 0; i < 550; i++) {
          c.fillStyle = i % 2 ? "#24351f12" : "#f4df831c";
          c.fillRect(rnd() * w, rnd() * h, 2 + rnd() * 6, 3 + rnd() * 18);
        }
        grain(c, w, h, 30000);
      }),
    ),
  );
  const footpath = basic(
    0xffffff,
    tex(256, 256, (c, w, h) => {
      c.fillStyle = "#837868";
      c.fillRect(0, 0, w, h);
      for (let i = 0; i < 16; i++)
        for (let j = -1; j < 8; j++) {
          c.fillStyle = ["#c8b296", "#c2ad92", "#d1bc9f", "#bda98f"][
            Math.floor(rnd() * 4)
          ];
          c.fillRect(j * 32 + (i % 2) * 16, 16 * i, 31, 15);
        }
      grain(c, w, h, 13000);
    }),
  );
  const road = basic(0xffffff, asphalt),
    gravel = basic(0xb9ac8e),
    grass = fields[0];
  let sector, shadows;
  function strip(s0, s1, a, b, m, repeat, width = 1, lift = 0, height = ground, tint = [1, 1, 1]) {
    const pts = [],
      uv = [],
      idx = [],
      colors = [],
      A = typeof a === "function" ? a : () => a,
      B = typeof b === "function" ? b : () => b,
      cols = v7?.paved && height === waterLevel ? 4 : Math.ceil(abs(B(s0) - A(s0)) / (abs(A(s0)) < 12 ? 1.6 : 6)) || 2;
    const arc = pilot();
    for (let s = s0, i = 0; s <= s1; s += 2, i++) {
      let run = 0,
        prev = 0;
      // V6.4 : bornes variables (rive irrégulière) ; la texture garde la largeur nominale de la bande.
      const a = A(s),
        b = B(s);
      for (let j = 0; j <= cols; j++) {
        const u = a + ((b - a) * j) / cols,
          y = height(s, u);
        // V6.2.1 : abscisse de texture le long de la pente (pas d'étirement sur les talus).
        if (j) run += Math.hypot((b - a) / cols, y - prev);
        prev = y;
        pts.push(X(s) + u, y + lift, -s);
        uv.push(arc ? (abs(b - a) > 1e-3 ? (width * run) / abs(b - a) : 0) : (width * j) / cols, s / repeat);
        let light =
          height === ground && journey.map !== "alsace" && s > 810+tunnelShift && s < 883+tunnelShift && abs(u) < 6
            ? 0.43
            : 1;
        for (const [t, v, r] of shadows) {
          if (abs(t - s) > r) continue;
          const q = ((t - s) ** 2 + (u - v) ** 2) / (r * r);
          if (q < 1) light = Math.min(light, 0.42 + 0.58 * q * q);
        }
        const c = typeof tint === "function" ? tint(s, u) : tint;
        colors.push(light * c[0], light * c[1], light * c[2]);
        let k = i * (cols + 1) + j;
        if (i && j)
          idx.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1);
      }
    }
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    if (natural() && m === landGround) g.setAttribute("land", landAttribute(pts, colors, cols, s0, A, B, tint));
    g.setIndex(idx);
    m.vertexColors = true;
    // V7 : les sols éclairés (Lambert, Standard) ont besoin de normales. Sans V7 (?v7=off), rendu V6 inchangé.
    if (v7 && !m.isMeshBasicMaterial) g.computeVertexNormals();
    mesh(g, m, sector);
  }
  /* V7.3 : attribut du sol naturel par sommet : ombre des arbres, densité de la forêt, pente (différences finies
   * sur la grille de la bande elle-même : aucun appel supplémentaire au relief). */
  let landGround = null;
  function landAttribute(pts, colors, cols, s0, A, B, tint) {
    const n = pts.length / 3,
      rows = n / (cols + 1),
      out = new Float32Array(n * 3),
      P = (i, j) => 3 * (Math.min(rows - 1, Math.max(0, i)) * (cols + 1) + Math.min(cols, Math.max(0, j)));
    for (let i = 0; i < rows; i++)
      for (let j = 0; j <= cols; j++) {
        const k = i * (cols + 1) + j,
          s = s0 + 2 * i,
          a = A(s),
          u = a + ((B(s) - a) * j) / cols,
          c = typeof tint === "function" ? tint(s, u) : tint;
        const x0 = P(i, j - 1), x1 = P(i, j + 1), z0 = P(i - 1, j), z1 = P(i + 1, j);
        const gu = (pts[x1 + 1] - pts[x0 + 1]) / Math.max(1e-3, Math.hypot(pts[x1] - pts[x0], pts[x1 + 2] - pts[x0 + 2])),
          gs = (pts[z1 + 1] - pts[z0 + 1]) / Math.max(1e-3, Math.hypot(pts[z1] - pts[z0], pts[z1 + 2] - pts[z0 + 2]));
        out[3 * k] = colors[3 * k] / Math.max(0.01, c[0]);
        out[3 * k + 1] = density(s, u < 0 ? -1 : 1, journey.seed);
        out[3 * k + 2] = Math.min(2, Math.hypot(gu, gs)); // tangente de la pente
      }
    return new T.Float32BufferAttribute(out, 3);
  }
  const bark = tex(384, 512, (c, w, h) => {
    c.fillStyle = "#544130";
    c.beginPath();
    c.moveTo(180, 512);
    c.lineTo(193, 100);
    c.lineTo(202, 512);
    c.fill();
    for (let i = 0; i < 85; i++) {
      let a = rnd() * 6.28,
        r = Math.sqrt(rnd()),
        x = 192 + 138 * cos(a) * r,
        y = 211 + 140 * sin(a) * r;
      c.strokeStyle = "#4c412a";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(192, 390);
      c.lineTo(x, y);
      c.stroke();
      for (let j = 0; j < 230; j++) {
        let t = rnd() * 6.28,
          d = rnd() * 45;
        c.fillStyle = ["#263d23", "#3b5727", "#56722c", "#829738", "#acb842"][
          Math.max(
            0,
            Math.min(
              4,
              Math.floor(
                1.7 + (190 - x - y + 200) / 145 - (sin(t) * d) / 31 + rnd(),
              ),
            ),
          )
        ];
        c.beginPath();
        c.arc(x + cos(t) * d, y + sin(t) * d, 2 + rnd() * 8, 0, 7);
        c.fill();
      }
    }
  });
  const foliage = basic(0xffffff, bark);
  foliage.alphaTest = 0.43;
  const shade = basic(
    0xffffff,
    tex(128, 128, (c) => {
      let g = c.createRadialGradient(64, 64, 5, 64, 64, 64);
      g.addColorStop(0, "#201707a0");
      g.addColorStop(1, "#20170700");
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  );
  shade.transparent = true;
  shade.depthWrite = false;
  /* V7.3 : ombre de contact des véhicules (joueur et trafic) : empreinte rectangulaire arrondie sous la caisse et
   * quatre appuis plus sombres sous les roues, au lieu d'une tache ronde de 5 × 8 m. Même plan, même passe. */
  const vehicleShade = showroom ? null : (() => {
    const m = basic(
      0xffffff,
      tex(160, 256, (c, w, h) => {
        const img = c.createImageData(w, h),
          box = (x, y, hx, hy, r) => {
            const qx = Math.max(Math.abs(x) - hx + r, 0), qy = Math.max(Math.abs(y) - hy + r, 0);
            return Math.hypot(qx, qy) - r;
          };
        for (let y = 0; y < h; y++)
          for (let x = 0; x < w; x++) {
            const px = (x + 0.5) / w - 0.5, py = (y + 0.5) / h - 0.5;
            // Unités : fraction du plan (5 m × 8 m). Caisse ≈ 1,9 × 4,3 m.
            const body = box(px * 5, py * 8, 0.98, 2.2, 0.45),
              core = 0.5 * (1 - T.MathUtils.smoothstep(body, -0.25, 0.75)),
              halo = 0.16 * (1 - T.MathUtils.smoothstep(body, 0, 1.6));
            let wheel = 0;
            for (const sx of [-0.82, 0.82])
              for (const sy of [-1.34, 1.34]) wheel = Math.max(wheel, 0.42 * (1 - T.MathUtils.smoothstep(Math.hypot((px * 5 - sx) / 0.7, (py * 8 - sy) / 1.1), 0.2, 1)));
            const a = Math.min(0.8, Math.max(core, halo) + wheel * (1 - core));
            img.data.set([18, 14, 8, Math.round(a * 255)], 4 * (y * w + x));
          }
        c.putImageData(img, 0, 0);
      }),
    );
    m.transparent = true;
    m.depthWrite = false;
    m.map.wrapS = m.map.wrapT = T.ClampToEdgeWrapping;
    return m;
  })();
  const verge = basic(
    0xffffff,
    tex(256, 64, (c) => {
      for (let i = 0; i < 900; i++) {
        let x = rnd() * 256;
        c.strokeStyle = ["#7b8324", "#abb13a", "#c1ac48", "#727527"][i % 4];
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(x, 64);
        c.lineTo(x + rnd() * 14 - 7, 18 + 46 * rnd());
        c.stroke();
        if (i % 30 === 0) {
          c.fillStyle = i % 60 ? "#f8eaca" : "#c4451a";
          c.fillRect(x, rnd() * 36 + 6, 3, 4);
        }
      }
    }),
  );
  verge.alphaTest = 0.42;
  const vines = basic(
    0xffffff,
    tex(256, 128, (c) => {
      for (let i = 0; i < 256; i += 4) {
        c.fillStyle = "#594425";
        c.fillRect(i, 32, 4, 96);
        for (let j = 0; j < 20; j++) {
          c.fillStyle = ["#486120", "#78962b", "#8f9e32", "#384b17"][j % 4];
          c.fillRect(i, 16 + 63 * rnd(), 6, 13);
        }
      }
    }),
  );
  vines.alphaTest = 0.5;
  const beam = lit(0x593a2a),
    tile = lit(0xb54825),
    cream = lit(0xffe6b5),
    white = lit(0xffffff);
  const walls = ["#ffe2ac", "#e9a160", "#edc6a9", "#d9e5d6"].map((col) =>
    lit(
      0xffffff,
      tex(256, 256, (c) => {
        c.fillStyle = col;
        c.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 2; i++)
          for (let j = 0; j < 3; j++) {
            let x = j * 85,
              y = i * 128;
            c.fillStyle = "#573425";
            c.fillRect(x, y, 7, 128);
            c.fillRect(x, y, 86, 9);
            c.fillStyle = "#375349";
            c.fillRect(x + 16, y + 34, 60, 55);
            c.fillStyle = "#fff8e0";
            c.fillRect(x + 28, y + 30, 36, 64);
            c.fillStyle = "#375058";
            for (let k = 0; k < 4; k++)
              c.fillRect(
                x + 31 + (k % 2) * 16,
                y + 34 + Math.floor(k / 2) * 28,
                13,
                25,
              );
            c.fillStyle = "#792c20";
            c.fillRect(x + 26, y + 93, 40, 9);
          }
        grain(c, 256, 256, 4000);
      }),
    ),
  );
  function house(p, x, y, z, church, style) {
    let q = new T.Group();
    p.add(q);
    q.position.set(x, y, z);
    q.rotation.y = rnd() * 0.6 - 0.3;
    const warm = ["sud", "balkans"].includes(style.zone);
    if (style.kind === "urban") {
      const floors = 2 + Math.floor(rnd() * 5);
      for (let j = 0; j < floors; j++)
        box(
          q,
          facades[(floors + (warm ? 0 : 1)) % 3],
          0,
          2 + j * 4,
          0,
          10,
          4.05,
          10,
        );
      box(q, slate, 0, 4 * floors + 0.2, 0, 10.5, 0.4, 10.5);
      box(q, cream, 2, 4 * floors + 1, 0, 3, 1.5, 2);
      return;
    }
    if (style.zone !== "rhin") {
      box(q, warm ? facades[0] : facades[1], 0, 2.4, 0, 7, 7.2, 9);
      if (warm) {
        box(q, tile, 0, 6, 0, 7.8, 0.4, 9.7);
        box(q, cream, 1, 6.6, 0, 2, 1.2, 3);
        return;
      }
    } else box(q, walls[Math.floor(rnd() * 4)], 0, 2.75, 0, 7, 6.5, 9);
    box(q, beam, 0, 1.32, 4.55, 1.22, 2.77, 0.16);
    for (const d of [-1, 1]) {
      box(q, beam, 2.2 * d, 3.54, 4.61, 1.7, 0.16, 0.41);
      box(q, tile, 2.2 * d, 3.72, 4.69, 1.13, 0.21, 0.23);
      box(q, slate, d * 3.54, 2.7, 0.4, 0.15, 5.6, 0.15);
    }
    if (style.zone === "alpes") {
      box(q, beam, 0, 3.34, 4.91, 7, 0.2, 1.13);
      for (let k = -8; k <= 8; k++)
        box(q, beam, k * 0.4, 3.85, 5.37, 0.19, 1, 0.12);
    }
    const gable = new T.Shape();
    gable.moveTo(-3.5, 6);
    gable.lineTo(0, 10);
    gable.lineTo(3.5, 6);
    mesh(
      new T.ExtrudeGeometry(gable, { depth: 9, bevelEnabled: false }),
      cream,
      q,
      0,
      0,
      -4.5,
    );
    for (let d of [-1, 1]) {
      box(
        q,
        style.zone === "ouest" || style.zone === "nord" ? slate : tile,
        d * 1.95,
        7.85,
        0,
        6,
        0.28,
        10,
      ).rotation.z = -d * 0.85;
      box(q, beam, d * 1.3, 7, 4.52, 0.17, 2.1, 0.12);
    }
    box(q, beam, 0, 7.9, 4.53, 0.22, 4, 0.1);
    box(q, beam, 0, 7, 4.52, 5.5, 0.18, 0.1);
    box(q, cream, 2, 8, -2, 0.67, 3, 0.78);
    if (church) {
      box(q, cream, 0, 9, 3, 4, 19, 4);
      box(q, beam, 0, 16, 5.02, 1.4, 2.4, 0.15);
      mesh(new T.ConeGeometry(3.4, 12, 8), slate, q, 0, 24, 3);
    }
  }
  /* V6.3 (trajet pilote) : bâtiments scandinaves modélisés. Maisons en bois (rouge de Falun, blanc, ocre, brun), granges,
   * église blanche à clocher. Soubassement de pierre qui suit la pente : posé sous le point le plus bas de l'emprise,
   * plancher au-dessus du point le plus haut (ni flottant ni enterré). Matériaux et textures partagés ; tout est fusionné
   * par secteur comme le reste du décor. Retourne le rayon occupé (dégagement des arbres). */
  function nordicHouse(p, t, u, type, palette = [0, 1, 2, 3]) {
    const A = architectureMaterials(2),
      pick = (a) => a[Math.floor(rnd() * a.length)],
      church = type === "church",
      barn = type === "barn",
      W = church ? 8.5 : barn ? 9 + rnd() * 3 : 5.6 + rnd() * 3.4,
      D = church ? 15 : barn ? 13 + rnd() * 5 : 7 + rnd() * 3.5,
      storeys = church || barn ? 1 : rnd() < 0.4 ? 2 : 1,
      H = church ? 6.4 : barn ? 4.6 + rnd() : storeys === 2 ? 5.7 : 3.1 + rnd() * 0.4,
      slope = barn ? 0.62 : 0.68 + rnd() * 0.12,
      // V7.5 : murs et toits de la région (Scandinavie : matériaux d'origine, mêmes tirages).
      R = regionAt(t, 11).architecture.rural,
      nordicMats = R === REGIONS.scandinavia.architecture.rural,
      wallOf = (i) => (nordicMats ? A.walls[i] : A.tinted(R.walls[i])),
      roofOf = (i) => (nordicMats ? A.roofs[i] : A.tinted({ tex: R.roofs[i] })),
      wall = church ? (R.church === "stone" ? A.stone : A.render) : barn ? wallOf(R.barn[rnd() < 0.7 ? 0 : 1]) : wallOf(pick(palette)),
      roof = church || barn ? roofOf(R.roof) : roofOf(palette.roof ? 1 - R.roof : R.roof),
      turn = yaw(t) + (church ? 0 : rnd() < 0.45 ? PI / 2 : 0) + (rnd() - 0.5) * 0.5,
      c = Math.cos(turn),
      sn = Math.sin(turn);
    // Emprise au sol (avec débord du soubassement), dans le repère du terrain.
    let lo = Infinity,
      hi = -Infinity;
    for (const a of [-1, -0.33, 0.33, 1])
      for (const b of [-1, -0.33, 0.33, 1]) {
        const lx = (a * (W + 0.6)) / 2,
          lz = (b * (D + 0.6 + (church ? 9 : 0))) / 2 - (church ? 2.2 : 0),
          g = ground(t - (-lx * sn + lz * c), u + (lx * c + lz * sn));
        lo = Math.min(lo, g);
        hi = Math.max(hi, g);
      }
    const floor = hi + 0.35,
      q = new T.Group();
    p.add(q);
    q.position.set(X(t) + u, floor, -t);
    q.rotation.y = turn;
    const tiled = (mat, x, y, z, w, h, d) => tileBox(box(q, mat.m, x, y, z, w, h, d), w, h, d, mat.size);
    // Soubassement de pierre, de 0,4 m sous le point bas jusqu'au plancher.
    const plinth = floor - lo + 0.4;
    tiled(A.stone, 0, -plinth / 2 + 0.05, 0, W + 0.3, plinth, D + 0.3);
    tiled(wall, 0, H / 2, 0, W, H, D);
    // Pignons (triangles) et toit à deux pans avec débord.
    const rise = (W / 2) * Math.tan(slope),
      gable = new T.Shape();
    gable.moveTo(-W / 2, 0);
    gable.lineTo(W / 2, 0);
    gable.lineTo(0, rise);
    for (const k of [-1, 1]) {
      const g = mesh(scaleUV(new T.ShapeGeometry(gable), wall.size), wall.m, q, 0, H, (k * D) / 2);
      if (k < 0) g.rotation.y = PI;
      const run = W / 2 / Math.cos(slope) + 0.55,
        r = tiled(roof, (k * W) / 4 + k * 0.05, H + rise / 2 + 0.12, 0, run, 0.18, D + 0.9);
      r.rotation.z = -k * slope;
      // Planches de rive blanches et planches d'angle.
      for (const z of [-1, 1]) {
        const b = box(q, A.trim, (k * W) / 4, H + rise / 2 + 0.05, z * (D / 2 + 0.47), run, 0.22, 0.06);
        b.rotation.z = -k * slope;
        box(q, A.trim, (k * W) / 2, H / 2, (z * D) / 2, 0.2, H, 0.2);
      }
    }
    // Fenêtres à encadrement blanc sur les longs pans et les pignons ; porte sur un long pan.
    const pane = (x, y, z, ry, w, h) => {
      const g = new T.Group();
      q.add(g);
      g.position.set(x, y, z);
      g.rotation.y = ry;
      box(g, A.trim, 0, 0, 0.03, w + 0.24, h + 0.24, 0.08);
      box(g, A.glass, 0, 0, 0.06, w, h, 0.05);
    };
    const rows = church ? [3.2] : barn ? [] : storeys === 2 ? [1.6, 4.2] : [1.65],
      wh = church ? [1.1, 2.6] : [0.95, 1.15],
      doorAt = (rnd() - 0.5) * (D - 3);
    /* V7.7 : façades régionales (atlas Drive) sur les maisons hors Scandinavie : brique (circulation à gauche, côte
     * atlantique), colombages (centre), chalet (Alpes), volets méditerranéens. Une tuile par maison, une travée
     * (mur et fenêtre) par étage et par tranche de 2,6 à 3,6 m ; la travée de la porte reste au mur de la région. */
    const region = regionAt(t, 11).id,
      atlas = church || barn || nordicMats ? null
        : region === "atlantic" ? ((bio()?.corridor?.side?.(t) ?? 1) < 0 ? A.facades.brick : null)
        : { central: A.facades.fachwerk, alpine: A.facades.chalet, mediterranean: A.facades.mediterranean }[region];
    if (atlas) {
      const tile = Math.floor(rnd() * 4), e = 1 / 512,
        u0 = (tile % 2) * 0.5 + e, v0 = (tile < 2 ? 0.5 : 0) + e, sz = 0.5 - 2 * e,
        bay = (x, y, z, ry, w, h) => {
          const g = new T.PlaneGeometry(w, h), uv = g.attributes.uv;
          for (let i = 0; i < uv.count; i++) uv.setXY(i, u0 + uv.getX(i) * sz, v0 + uv.getY(i) * sz);
          mesh(g, atlas.m, q, x, y, z).rotation.y = ry;
        };
      for (const k of [-1, 1]) {
        const n = Math.max(1, Math.round(D / 3)), bw = D / n, bh = H / storeys;
        for (let f = 0; f < storeys; f++)
          for (let i = 0; i < n; i++) {
            const z = -D / 2 + bw * (i + 0.5);
            if (k > 0 && f === 0 && Math.abs(z - doorAt) < bw / 2 + 0.8) continue;
            bay((k * (W + 0.03)) / 2, bh * (f + 0.5), z, (k * PI) / 2, bw, bh);
          }
        const m = Math.max(1, Math.round(W / 3));
        for (let f = 0; f < storeys; f++)
          for (let i = 0; i < m; i++) bay(-W / 2 + (W / m) * (i + 0.5), (H / storeys) * (f + 0.5), (k * (D + 0.03)) / 2, k > 0 ? 0 : PI, W / m, H / storeys);
      }
    }
    for (const k of [-1, 1]) {
      if (atlas) break;
      const n = Math.max(1, Math.floor((D - 1.5) / 2.6));
      for (const y of rows)
        for (let i = 0; i < n; i++) {
          const z = -D / 2 + (D / n) * (i + 0.5);
          if (k > 0 && y === rows[0] && Math.abs(z - doorAt) < 1.4) continue;
          pane((k * W) / 2, y, z, (k * PI) / 2, wh[0], wh[1]);
        }
      if (!church && !barn) pane(0, storeys === 2 ? 4.2 : H + rise * 0.35, (k * D) / 2, k > 0 ? 0 : PI, 0.8, 0.9);
    }
    if (barn) {
      // Grande porte de grange à croix blanche au milieu d'un long pan.
      const g = new T.Group();
      q.add(g);
      g.position.set(W / 2, 1.6, 0);
      g.rotation.y = PI / 2;
      box(g, A.trim, 0, 0, 0.03, 3.8, 3.4, 0.08);
      tiled({ m: wall.m, size: wall.size }, 0, 0, 0.06, 3.4, 3.1, 0.05);
      for (const k of [-1, 1]) box(g, A.trim, 0, 0, 0.1, 4.4, 0.16, 0.04).rotation.z = k * 0.74;
    } else {
      const g = new T.Group();
      q.add(g);
      g.position.set(W / 2, church ? 1.3 : 1.12, church ? D / 2 - 1.6 : doorAt);
      g.rotation.y = PI / 2;
      box(g, A.trim, 0, 0, 0.03, church ? 1.9 : 1.3, church ? 2.8 : 2.35, 0.08);
      box(g, A.glass, 0, -0.06, 0.06, church ? 1.5 : 1.0, church ? 2.6 : 2.15, 0.05);
      if (rnd() < 0.5 && !church) box(q, A.stone.m, W * 0.18, H + rise * 0.7, -D * 0.2, 0.6, 1.6, 0.6); // cheminée
    }
    if (church) {
      // Clocher : tour enduite, beffroi sombre et flèche noire à quatre pans, à l'extrémité côté route.
      const z = -D / 2 - 2.1;
      tiled(R.church === "stone" ? A.stone : A.render, 0, 6.5, z, 4.2, 13, 4.2);
      box(q, A.glass, 0, 11.3, z, 4.26, 1.4, 1.2);
      box(q, A.glass, 0, 11.3, z, 1.2, 1.4, 4.26);
      const spire = mesh(new T.ConeGeometry(3.2, 9, 4), roofOf(R.roof).m, q, 0, 17.5, z);
      spire.rotation.y = PI / 4;
      box(q, A.trim, 0, 22.4, z, 0.12, 1.4, 0.12);
      box(q, A.trim, 0, 22.6, z, 0.7, 0.12, 0.12);
    }
    contactShadow(p, X(t) + u, t, u, Math.max(W, D) + 3);
    return Math.max(W, D) / 2 + (church ? 6 : 2);
  }
  /* Grange isolée : position déterministe par secteur et par côté, hors des stations, sites, panneaux, tunnel et eau. */
  function barnSpot(s, d) {
    const h = (v) => {
      const x = Math.sin(v) * 43758.5453;
      return x - Math.floor(x);
    };
    const a = h(s * 12.9898 + d * 78.233 + journey.seed);
    if (a > 0.38) return null;
    const t = s + 22 + h(a * 91.7) * 56,
      u = d * (30 + h(a * 37.1) * 24);
    if (
      (nearPump(t) && u * drivingSide(t) > 0 && abs(u) < 40) ||
      (d === drivingSide(t) && atSite(t)) ||
      [383, 758, 1133, 1508, 156, 1056, 548].some((n) => abs(n - t) < 30) ||
      wet(t, u) ||
      nearTunnel(t, u, 30) ||
      mound(t) > 0
    )
      return null;
    return [t, u];
  }
  /* Stockholm–Oslo : sapins et bouleaux photographiques, fleurs dans les clairières. Même budget d'arbres que le paysage
   * habituel (style.trees par côté et par secteur de 100 m), réparti en forêts serrées et en clairières. Chaque arbre est
   * gardé hors de la chaussée, des accotements et des bornes : son bord le plus proche reste à plus de 6 m de l'axe. */
  function nordicForest(p, s, d, style, kind, village, keep = []) {
    const m = nordicMaterials({ pine, birch: foliage, flowers: null }, 4);
    const blocked = (t, u) =>
      (town&&distanceToCity(t)<340&&abs(u)<60)||
      multi?.blocked(t,u,4) ||
      (nearPump(t) && u * drivingSide(t) > 0 && abs(u) < 21) ||
      (village && abs(u) < 64) ||
      (d === drivingSide(t) && atSite(t) && abs(u) < 26) ||
      (abs(u) < 21 && [383, 758, 1133, 1508, 156, 1056, 548].some((n) => abs(n - t) < 19)) ||
      (d === 1 && s % 300 === 0 && abs(t - s - 42) < 11 && abs(u) < 13) ||
      keep.some(([a, b, r]) => (a - t) ** 2 + (b - u) ** 2 < r * r);
    const n = Math.round(style.trees * 1.15);
    for (let i = 0; i < n; i++) {
      const t = s + rnd() * 100,
        dens = density(t, d, journey.seed),
        r = rnd();
      // V7.5 : essences, hauteurs et densité de la région (Scandinavie : valeurs et tirages d'origine).
      const V = regionAt(t, i).vegetation;
      if (r > (0.12 + 0.88 * dens) * V.forest) continue;          // clairières : la plupart des arbres sautent
      const birch = rnd() < V.broadleaf[dens < 0.45 ? 0 : 1],      // bouleaux plus nombreux en lisière et dans les clairières
        accent = V.accent && spotHash(Math.round(t * 8) * 7 + i) < V.accent.share ? V.accent : null,
        sp = accent || (birch ? V.leaf : V.conifer),
        spec = birch ? NORDIC.birch : NORDIC.pine,
        h = sp.h[0] + rnd() * sp.h[1] * (0.7 + 0.5 * dens),
        w = h * spec.ratio * sp.slim,
        near = 6.2 + w / 2,
        u = d * (near + (dens > 0.6 && i % 3 ? rnd() * 14 : rnd() * 120)),
        x = X(t) + u,
        y = anchor(t, u, Math.min(3, abs(u) < 12 ? 0.8 : 3));
      if (blocked(t, u) || (kind === "coast" && abs(u) > 90) || wet(t, u) || nearTunnel(t, u, w)) continue;
      shadows.push([t - 1, u + 2, h * 0.4]);
      if (abs(u) < 48) contactShadow(p, x, t, u, w * 0.75);
      const turn = rnd() * PI;
      // V7 : arbre instancié à LOD si la bibliothèque est prête ; sinon l'arbre photographique V6 (même tirage aléatoire).
      if (natural()) obstacle(s, t, u, 0.9);
      if (v7?.tree(sp.kind, x, y - 0.15, -t, h, turn, s, sp.slim)) continue;
      for (const a of [0, 1.57])
        mesh(new T.PlaneGeometry(w, h), birch ? m.birch : m.pine, p, x, y + h * 0.5 - 0.15, -t).rotation.y = a + turn;
    }
    if (v7?.ready) undergrowth(s, d, kind, blocked);
    if (natural()) edges(s, d, kind, blocked);
    // Fleurs sauvages : touffes basses au bord des clairières et des accotements, jamais sur la chaussée.
    for (let i = 0; i < 14; i++) {
      const t = s + rnd() * 100, dens = density(t, d, journey.seed);
      if (dens > 0.55 && rnd() > 0.25) continue;
      const w = 1.4 + rnd() * 1.6, h = w / NORDIC.flowers.ratio,
        u = d * (6.8 + w / 2 + rnd() * (i < 5 ? 4 : 40)),
        x = X(t) + u;
      if (blocked(t, u) || wet(t, u) || nearTunnel(t, u, w)) continue;
      if (spotHash(Math.round(t * 8) * 5 + i) >= regionAt(t, 3).vegetation.flowers) continue; // V7.5 : moins de fleurs en zone sèche
      mesh(new T.PlaneGeometry(w, h), m.flowers, p, x, ground(t, u) + h * 0.5 - 0.05, -t).rotation.y = rnd() * PI;
    }
  }
  /* V7 : fougères, blocs erratiques et affleurements rocheux (falaises). Tirage séparé, dérivé du trajet et du secteur :
   * le décor V6 (arbres, maisons, fleurs) garde exactement le même placement. Mêmes zones interdites que les arbres. */
  function undergrowth(s, d, kind, blocked) {
    let q = ((journey.seed * 7919 + s * 131 + (d > 0 ? 17 : 0)) % 2147483646) + 1;
    const r = () => (q = (q * 48271) % 2147483647) / 2147483647;
    const free = (t, u, w) => !blocked(t, u) && !wet(t, u) && !nearTunnel(t, u, w) && !(kind === "coast" && abs(u) > 90);
    for (let i = 0; i < 34; i++) {
      const t = s + r() * 100,
        dens = density(t, d, journey.seed),
        u = d * (7.2 + r() * (i < 12 ? 6 : 40)),
        sc = 0.9 + r() * 1.1,
        rot = r() * PI * 2,
        v = Math.floor(r() * 4);
      if (dens < 0.35 || r() > dens || !free(t, u, 1.2) || spotHash(Math.round(t * 8) + i) >= regionAt(t, 5).vegetation.ferns) continue;
      v7.prop("fern", X(t) + u, ground(t, u) - 0.04, -t, rot, sc, s, v);
    }
    for (let i = 0; i < 4; i++) {
      const t = s + r() * 100,
        sc = 0.5 + r() * 1.3,
        u = d * (7.6 + sc + r() * 70),
        rot = r() * PI * 2;
      if (r() < 0.35 || !free(t, u, 2 * sc) || spotHash(Math.round(t * 8) * 3 + i) >= regionAt(t, 6).vegetation.boulders) continue;
      v7.prop("boulder", X(t) + u, ground(t, u) - 0.25 * sc, -t, rot, sc, s);
    }
    // Falaises : un affleurement de temps en temps, loin de la route, enfoncé dans la pente.
    if (kind !== "coast" && r() < 0.55) {
      const t = s + 10 + r() * 80,
        sc = 1.3 + r() * 1.4,
        u = d * (26 + r() * 80),
        rot = (d > 0 ? -PI / 2 : PI / 2) + (r() - 0.5) * 1.2;
      if (free(t, u, 6 * sc) && spotHash(Math.round(t * 8) * 9) < regionAt(t, 8).vegetation.cliffs) {
        if (natural()) {
          // V7.3 : le panneau rocheux se lisait comme une dalle posée sur la pente ; un amas de blocs enfoncés dans le
          // sol le remplace (mêmes tirages aléatoires que la V7.2, positions dérivées de sc et rot).
          for (let k = 0; k < 3; k++) {
            const a = rot + k * 2.1,
              q = sc * (1.25 - k * 0.28),
              tt = t + Math.cos(a) * sc * 1.3 * (k > 0),
              uu = u + Math.sin(a) * sc * 1.3 * (k > 0);
            v7.prop("boulder", X(tt) + uu, ground(tt, uu) - 0.42 * q, -tt, a * 1.7, q, s);
          }
          obstacle(s, t, u, 3.2 * sc);
        } else v7.prop("cliff", X(t) + u, ground(t, u) - 1.1 * sc, -t, rot, sc, s);
      }
    }
  }
  /* V7.3 : lisières enrichies (buissons, fougères, petites pierres) entre la route et la forêt, plus denses là où la
   * forêt est proche. Tirage séparé : le décor V7.2 garde son placement. Mêmes zones interdites que les arbres. */
  function edges(s, d, kind, blocked) {
    const spec = scenery.biome.edges[profile] ?? scenery.biome.edges.low,
      sp = scenery.biome.species;
    let q = ((journey.seed * 6007 + s * 211 + (d > 0 ? 29 : 0)) % 2147483646) + 1;
    const r = () => (q = (q * 48271) % 2147483647) / 2147483647,
      near = (t) => (multi ? multi.reserve(t, d) : 6.2) + 1.2,
      free = (t, u, w) => !blocked(t, u) && !multi?.blocked(t, u, w) && !wet(t, u) && !nearTunnel(t, u, w) && !hit(s, t, u, w) &&
        !(kind === "coast" && d === journey.side && abs(u) > shoreline(t) - 6);
    for (let i = 0; i < spec.bushes; i++) {
      const t = s + r() * 100,
        dens = density(t, d, journey.seed),
        u = d * (near(t) + 2 + r() * (5 + 20 * dens)),
        b = sp.bush[r() < 0.55 ? 0 : 1],
        h = b.height[0] + (b.height[1] - b.height[0]) * r(),
        rot = r() * PI * 2;
      if (r() > 0.35 + 0.65 * dens || !free(t, u, 1.2)) continue;
      if (v7.bush(b.asset, X(t) + u, anchor(t, u, abs(u) < 12 ? 0.8 : 3) - 0.1, -t, h, rot, s)) obstacle(s, t, u, 0.9), shadows.push([t, u, h * 0.6]);
    }
    for (let i = 0; i < spec.ferns; i++) {
      const t = s + r() * 100,
        dens = density(t, d, journey.seed),
        u = d * (near(t) + 1 + r() * 9),
        sc = sp.fern.scale[0] + (sp.fern.scale[1] - sp.fern.scale[0]) * r(),
        rot = r() * PI * 2,
        v = Math.floor(r() * 4);
      if (r() > 0.25 + 0.75 * dens || !free(t, u, 1)) continue;
      v7.prop("fern", X(t) + u, ground(t, u) - 0.04, -t, rot, sc, s, v);
    }
    for (let i = 0; i < spec.stones; i++) {
      const t = s + r() * 100,
        sc = sp.stone.scale[0] + (sp.stone.scale[1] - sp.stone.scale[0]) * r(),
        u = d * (near(t) + 0.6 + r() * 16),
        rot = r() * PI * 2;
      if (!free(t, u, 1.2 * sc)) continue;
      if (v7.prop("boulder", X(t) + u, ground(t, u) - 0.3 * sc, -t, rot, sc, s)) obstacle(s, t, u, 1.1 * sc);
    }
  }
  // V7.3 : emprises (arbres, maisons, pierres) que l'herbe 3D et les lisières évitent, par secteur.
  const obstacles = new Map();
  function obstacle(s, t, u, r) {
    if (!obstacles.has(s)) obstacles.set(s, []);
    obstacles.get(s).push([t, u, r]);
  }
  const hit = (s, t, u, w = 0) =>
    [s - 100, s, s + 100].some((k) => obstacles.get(k)?.some(([a, b, r]) => (a - t) ** 2 + (b - u) ** 2 < (r + w) ** 2));
  /* V7.3 : emplacement d'une touffe d'herbe 3D (null si interdit) : au-delà de l'accotement, hors de l'eau, des
   * ouvrages, des haltes et des emprises ; parfois dans le terre-plein central herbeux de l'autoroute. */
  function placeGrass(t, d, off) {
    if(town&&distanceToCity(t)<340)return null;
    if (t < 3 || t > length - 3 || !natural()) return null;
    let u;
    const sec = multi?.layout.section(t),
      median = sec && sec.median > 1.6 && (sec.dividers?.rail || 0) >= 0.5;
    if (median && abs(sin(t * 12.9898 + off * 78.233)) < 0.16) u = d * (0.5 + (off / 18) * (sec.median - 1.3));
    else {
      u = d * ((multi ? multi.reserve(t, d) : 6.2) + 0.3 + off);
      if (multi?.blocked(t, u, 0.3)) return null;
    }
    const s = Math.floor(t / 100) * 100,
      coast = part(Math.floor(t / 100)).kind === "coast" && d === journey.side;
    if ((coast ? abs(u) > shoreline(t) - 6.5 : wet(t, u)) || nearTunnel(t, u, 1) || (atSite(t) && abs(u) < 26) ||
        abs(t - 548) < 8 || [156, 1056].some((n) => abs(t - n) < 5 && u < 0) || hit(s, t, u, 0.4)) return null;
    return new V(X(t) + u, ground(t, u), -t);
  }
  /* V6.2 (trajet pilote) : accotement de gravier, herbe, prairies de trois teintes, et des recouvrements à bord irrégulier
   * qui cassent les lignes droites (asphalte → gravier, gravier → herbe, entre les parcelles). Mêmes textures pour tout le trajet. */
  /* Voies d'accès asphaltées du côté de la conduite (roadside.js, site) : station ±38 m, péage et parking ±12 m. */
  const aprons = (d) => [
    ...(journey.pump != null ? [[journey.pump - 40, journey.pump + 40]] : []),
    ...(["peage", "parking"].includes(journey.game) ? [383, 758, 1133, 1508].map((t) => [t - 14, t + 14]) : []),
  ].filter(([a,b]) => drivingSide((a+b)/2) === d);
  // Parties de [a, b] hors des intervalles donnés (bornes paires, pas de 2 m des bandes).
  function clearOf(a, b, cuts) {
    let out = [[a, b]];
    for (const [c0, c1] of cuts) {
      const lo = Math.floor(c0 / 2) * 2,
        hi = Math.ceil(c1 / 2) * 2;
      out = out.flatMap(([x, y]) => (hi <= x || lo >= y ? [[x, y]] : [[x, lo], [hi, y]].filter(([m, n]) => n - m >= 2)));
    }
    return out;
  }
  const MEADOW = [[1, 1, 1], [0.87, 0.9, 0.79], [0.79, 0.83, 0.68]];
  const meadowTint = (s, u) => {
    const k = Math.min(1, Math.max(0, 0.5 + 0.55 * sin(s / 57 + u / 31 + phase) * sin(u / 23 - s / 91))) * 2,
      a = MEADOW[Math.floor(k) > 1 ? 1 : Math.floor(k)],
      b = MEADOW[Math.min(2, Math.floor(k) + 1)],
      f = k - Math.floor(k);
    return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
  };
  function pavedSector(p, s) {
    // Les accès suivent les mêmes limites que roadside.site. Le viaduc traverse la route à 548.
    const accesses = [156, 1056].map(t => ({from:t-2.9,to:t+2.9,side:-1}));
    if (journey.pump != null) accesses.push({from:journey.pump-38,to:journey.pump+38,side:drivingSide(journey.pump)});
    if (["peage","parking"].includes(journey.game))
      for (const t of [383,758,1133,1508]) accesses.push({from:t-12,to:t+12,side:drivingSide(t)});
    const options={
      accesses,
      sample(t,u) {
        let y=ground(t,u);
        if (!multi && u < -4 && accesses.some(a=>a.side===-1 && t>=a.from-1 && t<=a.to+1))
          y=T.MathUtils.lerp(Y(t),y,T.MathUtils.smoothstep(-u,18,20));
        // La prairie adjacente est échantillonnée tous les deux mètres.
        if (abs(u) >= (multi ? 32 : 20)) {
          const a=Math.floor(t/2)*2;
          y=T.MathUtils.lerp(ground(a,u),ground(a+2,u),(t-a)/2);
        }
        return new V(X(t)+u,y,-t);
      },
      shore(t,u) {
        return u*journey.side - shoreline(t) + 4.3;
      },
      shade(t,u) {
        let k = t>810+tunnelShift && t<883+tunnelShift && abs(u)<6.6 ? .73 : 1;
        for (const [a,b,r] of shadows) {
          if (abs(t-a)>r) continue;
          const q=((t-a)**2+(u-b)**2)/(r*r);
          if(q<1) k=Math.min(k,.42+.58*q*q);
        }
        return k;
      }
    };
    if (!multi?.mount(p,s,options)) v7.road(p,s,options);
  }
  function urbanGround(p,start){
    // A flat, non-drivable apron carries sidewalks and building foundations.
    const tm=terrainMaterials(2), water=shoreMaterials(2).water;
    const end=start+100, inner=start===1500&&town.arrival?(town.arrival.kind==="panorama"?8:50):105;
    for(const d of [-1,1]){
      const curb=t=>d*(multi.layout.side(multi.layout.section(t),d).paved+.03);
      strip(start,end,curb,d*inner,tm.concrete,5,20,.022,ground);
      const {city}=town.plan.at(start+50);
      for(const [range,width] of [[city.water===d&&city.quay,6],[city.bridge,3]]){
        if(!range)continue;
        const a=Math.max(start,start<750?range[0]:1500-range[1]);
        const b=Math.min(end,start<750?range[1]:1500-range[0]);
        if(b>a)strip(a,b,t=>d*(town.plan.edge(t,d)+width-.08),d*105,water,14,7,.55,waterLevel);
      }
    }
    if(start===-100||start===1500){

      strip(start,end,-8,8,tm.concrete,5,3.2,-.01,ground);

    }
    // V7.7 : sol de l'arrivée composée jusqu'à 400 m au-delà : dalle sous le quartier, prairie au-delà (moins de béton nu).
    if(inner<105){
      for(const d of [-1,1]){
        strip(1600,1900,d*4,d*inner,tm.concrete,5,20,.022,ground);
        strip(1500,1900,d*inner,d*170,tm.meadow,8,2.8/8,.026,ground);
      }
    }
  }
  function pilotGround(p, s, kind) {
    const tm = v7 ? v7.terrain(terrainMaterials(2)) : terrainMaterials(2);
    landGround = natural() ? tm.meadow : null;
    if (landGround) scenery.ground(landGround);
    if (s === Math.floor(TUNNEL.from/100)*100) tunnelShell(p);
    for (const d of [-1, 1]) {
      if (!v7?.paved) {
        strip(s, s + 100, d * 4, d * 6.2, tm.gravel, 3, 2.2 / 3);
        // V6.3 : pas de bord irrégulier sous une voie d'accès (station, péage, parking) : avec leur décalage de profondeur,
        // ces bandes passaient devant l'asphalte et le détachaient de la route (rectangle gris isolé dans l'herbe).
        for (const [a, b] of clearOf(s, s + 100, aprons(d)))
          strip(a, b, d * 3.92, d * 4.9, tm.edgeGravel, 3, 1, 0.012);
        strip(s, s + 100, d * 6.2, d * 9, tm.meadow, 8, 2.8 / 8);
        for (const [a, b] of clearOf(s, s + 100, aprons(d)))
          strip(a, b, d * 5.1, d * 7.6, tm.edgeGrass, 4, 1, 0.02);
      }
      if (kind === "coast" && d === journey.side) {
        shoreGround(p, s, d, tm);
        continue;
      }
      // Une seule bande de prairie : la teinte varie doucement par sommet (pas de limite de parcelle ni de matériau en plus).
      strip(s, s + 100, d * (multi ? 32 : v7?.paved ? 20 : 9), d * 209, tm.meadow, 9, (v7?.paved ? 189 : 200) / 9, 0, ground, meadowTint);
    }
  }
  /* V6.4 (trajet pilote) : prairie creusée jusqu'au lac, bandes de berge irrégulières (sable humide au ras de l'eau,
   * gravier, affleurements rocheux par endroits), plan d'eau partagé et quelques bouquets de roseaux. Les largeurs
   * suivent le poids du littoral : tout s'efface en douceur aux extrémités du secteur. */
  function shoreGround(p, s, d, tm) {
    const w = shoreMaterials(2),
      c = coastWeight,
      edge = (t) => shoreline(t) - 4.3,
      n = (t, k) => 0.6 * sin(t / 7.3 + k) + 0.4 * sin(t / 3.1 + 2 * k),
      rocky = (t) => Math.max(0, Math.min(1, (sin(t / 31 + phase) - 0.15) / 0.45)) * c(t);
    strip(s, s + 100, d * (multi ? 32 : v7?.paved ? 20 : 9), d * 209, tm.meadow, 9, (v7?.paved ? 189 : 200) / 9, 0, ground, meadowTint);
    if (!v7?.paved) {
      strip(s, s + 100, (t) => d * (edge(t) - (2 + 0.7 * n(t, 1)) * c(t)), (t) => d * (edge(t) + 3.5 * c(t)), w.wetSand, 4, 1.2);
      strip(s, s + 100, (t) => d * (edge(t) - (5.2 + 1.6 * n(t, 2)) * c(t)), (t) => d * (edge(t) - (0.7 - 0.4 * n(t, 3)) * c(t)), w.gravel, 3, 1.6);
      strip(s, s + 100, (t) => d * (edge(t) - (6.4 + 1.4 * n(t, 4)) * rocky(t)), (t) => d * (edge(t) + (1.2 + 0.6 * n(t, 5)) * rocky(t)), w.rock, 5, 1.4);
    }
    // Eau : plan semi-opaque au niveau du lac, que le relief coupe ; légèrement plus clair vers le large.
    strip(s, s + 100, d * 9, d * 209, w.water, 14, 200 / 14, 0, waterLevel, (t, u) => {
      const k = 0.9 + 0.18 * Math.min(1, abs(u) / 160);
      return [k, k, k];
    });
    // Roseaux : trois ou quatre bouquets serrés au ras de l'eau, loin des extrémités.
    for (let g = 0, groups = 3 + Math.floor(rnd() * 2); g < groups; g++) {
      const t0 = s + 12 + rnd() * 76;
      if (c(t0) < 0.8) continue;
      for (let k = 0, stems = 4 + Math.floor(rnd() * 4); k < stems; k++) {
        const t = t0 + (rnd() - 0.5) * 5,
          u = d * (edge(t) + 0.3 + rnd() * 1.8),
          h = 1.3 + rnd() * 0.9,
          wd = h * (287 / 320),
          y = Math.max(ground(t, u), waterLevel(t)) - 0.12,
          a = rnd() * PI;
        if (v7?.paved && d === drivingSide(t) && atSite(t) && abs(u) < 18) continue;
        if (natural()) {
          // V7.3 : tige plantée dans le fond (jamais posée sur l'eau), plus haute de la profondeur ; pas au large.
          const bed = ground(t, u), depth = waterLevel(t) - bed;
          if (depth > scenery.biome.shore.reedDepth) continue;
          const tall = h + Math.max(0, depth);
          for (const r of [a, a + PI / 2]) mesh(new T.PlaneGeometry(tall * (287 / 320), tall), w.reeds, p, X(t) + u, bed - 0.08 + tall / 2, -t).rotation.y = r;
          continue;
        }
        for (const r of [a, a + PI / 2]) mesh(new T.PlaneGeometry(wd, h), w.reeds, p, X(t) + u, y + h / 2, -t).rotation.y = r;
      }
    }
  }
  /* V6.2 (trajet pilote) : ni arbre ni fleur dans le tunnel, devant les portails ou à travers la voûte. */
  function nearTunnel(t, u, w = 0) {
    const a = abs(u) - w / 2;
    if (t > TUNNEL.from - 6 && t < TUNNEL.to + 6 && a < 9) return true;
    return [TUNNEL.from, TUNNEL.to].some((n) => abs(t - n) < 5 + w / 2) && abs(u) < 34;
  }
  /* Ombre de contact économique : un carré au dégradé radial (matériau partagé, fusionné par secteur), posé sur la pente. */
  function contactShadow(p, x, t, u, size) {
    const slope = abs(ground(t, u + 1) - ground(t, u - 1)) + abs(ground(t + 1, u) - ground(t - 1, u));
    mesh(new T.PlaneGeometry(size, size), shade, p, x, ground(t, u) + 0.06 + (slope * size) / 4, -t).rotation.x = -PI / 2;
  }
  /* Végétation basse : touffes d'herbe irrégulières au bord de l'accotement et quelques-unes dans la prairie (remplace les bandes jaunes). */
  function lowGrowth(p, s, d) {
    const tm = terrainMaterials(2);
    for (let i = 0; i < 70; i++) {
      const t = s + rnd() * 100,
        near = i < 50,
        w = 0.7 + rnd() * (near ? 1.1 : 1.6),
        u = d * (near ? 6.7 + rnd() * 2.4 : 9 + rnd() * 22),
        h = w * (0.26 + rnd() * 0.14),
        turn = near ? yaw(t) + (rnd() - 0.5) * 0.5 : rnd() * PI;
      // Plan presque parallèle à la route près de l'accotement : la touffe ne déborde jamais sur le gravier.
      if (rnd() < 0.28 || (town&&distanceToCity(t)<340) || multi?.blocked(t,u,1) || wet(t, u) || nearTunnel(t, u, w) || (atSite(t) && abs(u) < 26)) continue;
      mesh(new T.PlaneGeometry(w, h), tm.tufts, p, X(t) + u, ground(t, u) + h / 2 - 0.06, -t).rotation.y = turn;
    }
  }
  /* Tunnel du trajet pilote : voûte recouverte d'herbe, portails de roche taillée avec un cadre de béton. */
  function tunnelShell(p) {
    const tm = v7 ? v7.terrain(terrainMaterials(2)) : terrainMaterials(2);
    landGround = natural() ? tm.meadow : null;
    strip(TUNNEL.from, TUNNEL.to, -7.6, 7.6, tm.meadow, 8, 2, 0, (t, u) => naturalGround(t, 7.6 * Math.sign(u || 1)) + 0.1, MEADOW[1]);
    for (const t of [TUNNEL.from, TUNNEL.to]) {
      const face = new T.Shape();
      face.moveTo(-34, -1.5);
      face.lineTo(34, -1.5);
      face.lineTo(34, TUNNEL.top + 1.2);
      face.lineTo(-34, TUNNEL.top + 1.2);
      const arch = new T.Path();
      arch.moveTo(-5.05, -0.2);
      arch.lineTo(5.05, -0.2);
      arch.lineTo(5.05, 5);
      arch.quadraticCurveTo(5.05, 6.9, 0, 6.9);
      arch.quadraticCurveTo(-5.05, 6.9, -5.05, 5);
      face.holes.push(arch);
      const g = new T.ShapeGeometry(face, 8),
        uv = g.attributes.uv;
      for (let i = 0; i < uv.count; i++) uv.setXY(i, uv.getX(i) / 6, uv.getY(i) / 6);
      const q = new T.Group();
      p.add(q);
      q.position.set(X(t), Y(t), -t);
      q.rotation.y = yaw(t);
      mesh(g, tm.rock, q);
      tileBox(box(q, tm.concrete, 0, 7.55, 0.25, 13.4, 1.3, 0.7), 13.4, 1.3, 0.7, 3);
      for (const k of [-1, 1]) tileBox(box(q, tm.concrete, k * 6.1, 3.2, 0.25, 1.3, 7.4, 0.7), 1.3, 7.4, 0.7, 3);
    }
  }
  // Merge static scenery per sector to limit draw calls
  const sectors = [],
    black = lit(0x171b22);
  // Décor statique uniquement. Les aplats de même éclairage partagent une passe.
  const solids = new Map();
  function batch(p, combine = false) {
    let groups = new Map();
    p.updateMatrixWorld();
    p.traverse((o) => {
      if (!o.isMesh) return;
      let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      g.applyMatrix4(o.matrixWorld);
      let m = o.material;
      if (combine && sharedMaterials.has(m) && !m.map && !m.vertexColors &&
          !m.transparent && !m.alphaTest && !m.polygonOffset && m.side === T.DoubleSide &&
          (m.isMeshBasicMaterial || m.isMeshLambertMaterial) && !m.emissive?.getHex() &&
          g.attributes.uv && g.attributes.normal && !g.attributes.color) {
        const color = new Float32Array(g.attributes.position.count * 3);
        for (let i=0; i<color.length; i+=3) m.color.toArray(color,i);
        g.setAttribute("color",new T.BufferAttribute(color,3));
        if (!solids.has(m.type)) {
          const flat = shared(m.clone());
          flat.color.set(0xffffff);
          flat.vertexColors = true;
          solids.set(m.type,flat);
        }
        m = solids.get(m.type);
      }
      if (!groups.has(m)) groups.set(m, []);
      groups.get(m).push(g);
    });
    p.clear();
    for (let [m, gs] of groups) {
      const g = mergeGeometries(gs);
      if (m.isMeshBasicMaterial) g.deleteAttribute("normal");
      mesh(g, m, p);
    }
  }
  let length = 1500;

  const slate = lit(0x465161);
  const facades = ["#f5c087", "#ebdfce", "#a0b7bc"].map((col) =>
    lit(
      0xffffff,
      tex(256, 128, (c) => {
        c.fillStyle = col;
        c.fillRect(0, 0, 256, 128);
        for (let x = 14; x < 256; x += 61) {
          c.fillStyle = "#fffbec";
          c.fillRect(x, 18, 38, 77);
          c.fillStyle = "#394e5b";
          c.fillRect(x + 4, 22, 30, 67);
          c.fillStyle = "#b8d0d5";
          c.fillRect(x + 6, 25, 25, 25);
          c.fillStyle = "#634f44";
          c.fillRect(x - 4, 94, 46, 6);
        }
      }),
    ),
  );
  const pine = basic(
    0xffffff,
    tex(256, 512, (c) => {
      c.fillStyle = "#594432";
      c.fillRect(122, 156, 12, 356);
      for (let j = 450; j >= 12; j -= 7) {
        const w = j * 0.24;
        for (let d of [-1, 1]) {
          c.fillStyle = ["#203f38", "#2d5342", "#356148", "#4b754b"][
            Math.floor(rnd() * 4)
          ];
          c.beginPath();
          c.moveTo(128, j - 64);
          for (let i = 12; i >= 0; i--)
            c.lineTo(128 + (d * i * w) / 12, j - 30 + i * 3 + rnd() * 14);
          c.fill();
        }
      }
    }),
  );
  pine.alphaTest = 0.45;
  const water = basic(
    0xffffff,
    tex(256, 256, (c) => {
      c.fillStyle = "#409eaf";
      c.fillRect(0, 0, 256, 256);
      for (let i = 0; i < 460; i++) {
        c.fillStyle = i % 2 ? "#ffffff36" : "#133f5c22";
        c.fillRect(rnd() * 256, rnd() * 256, rnd() * 26, 1);
      }
    }),
  );
  const sand = basic(0xe4c786);
  const pavement = basic(0xa6a198);
  const rock = basic(0xffffff);
  // Separate bands of shaded rock and snow, continuous across sector edges.
  function ridge(start, d) {
    const coords = [],
      colors = [],
      indices = [];
    for (let i = 0; i <= 20; i++) {
      const t = start + 5 * i;
      const h = relief(t);
      const jagged =
        sin(t / 32 + d + phase) * 21 + sin(t / 11) * 6 + sin(t * 3) * 2;
      const peak = 35 + Math.max(0, h - 1) * (73 + jagged);
      const snow = Math.max(0, peak - 105);
      const bands = [
        [115, -18, 0x617b73],
        [166, peak * 0.58, 0x637886],
        [195, peak - snow * 0.88, 0x9caab5],
        [202, peak - snow * 0.8, 0xe3e7ed],
        [209, peak, 0xfffcf4],
      ];
      bands.forEach(([u, y, col], j) => {
        const color = new T.Color(col).multiplyScalar(
          0.88 + 0.12 * sin(t / 10 + j),
        );
        coords.push(X(t) * 0.18 + u * d, y, -t);
        colors.push(color.r, color.g, color.b);
        const k = 5 * i + j;
        if (i && j) indices.push(k - 6, k - 5, k, k - 6, k, k - 1);
      });
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(coords, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.setAttribute(
      "uv",
      new T.Float32BufferAttribute(
        new Float32Array((coords.length / 3) * 2),
        2,
      ),
    );
    g.setIndex(indices);
    rock.vertexColors = true;
    mesh(g, rock, sector);
  }
  const signs = new Set();
  function sign(p, t, style) {
    const surface = basic(
      0xffffff,
      tex(512, 192, (c) => {
        c.fillStyle = "white";
        c.fillRect(0, 0, 512, 192);
        c.fillStyle = ["CH", "IT", "PT", "SE"].includes(style.code)
          ? "#00664b"
          : "#124998";
        c.fillRect(6, 6, 500, 180);
        c.fillStyle = "white";
        c.textAlign = "center";
        c.font = "bold 54px sans-serif";
        c.fillText("↑  " + journey.b.name, 256, 83, 468);
        c.font = "bold 35px sans-serif";
        c.fillStyle = "#ffe697";
        c.fillText(
          style.code +
            "   " +
            (journey.road || "") +
            "   " +
            (journey.map === "alsace"
              ? t > length
                ? "Arrivée"
                : Math.round(journey.km * 1000 * (1 - t / length)) + " m"
              : Math.ceil(journey.km * (1 - t / length)) + " km"),
          256,
          150,
          470,
        );
      }),
    );
    signs.add(surface);
    const u = journey.map === "alsace" ? 4.6 : 7 * drivingSide(t), x = X(t) + u,
      y = ground(t, u);
    for (let d of [-1, 1])
      box(p, white, x + d * 1.35, y + 1.35, -t, 0.09, 2.8, 0.1);
    mesh(
      new T.PlaneGeometry(4.5, 1.69),
      surface,
      p,
      x,
      y + 2.7,
      -t,
    ).rotation.y = yaw(t);
  }
  function clearSectors() {
    v7?.clear();
    urbanProps?.clear();
    obstacles.clear();
    scenery?.reset();
    for (const [p] of sectors) {
      scene.remove(p);
      p.traverse((o) => o.geometry?.dispose());
    }
    sectors.length = 0;
    for (const m of signs) {
      sharedMaterials.delete(m);
      m.map.dispose();
      m.dispose();
    }
    signs.clear();
  }
  const decorate = roadside({
    mesh,
    box,
    basic,
    lit,
    tex,
    signs,
    X,
    Y,
    ground,
    waterLevel: (t) => (pilot() ? waterLevel(t) : null),
    yaw,
    plaza: () => !!town?.plan.plazas.some(q=>q.stop===1500),
    lanes: () => multi,
    corridor,
    tunnelStart: () => TUNNEL.from,
    paved: () => !!v7?.paved,
    pilotInfra: (j) => (isV7Route(j) ? { ...terrainMaterials(2), tile: tileBox } : null),
  });
  const moveTraffic = traffic({
    disposed: () => state === "disposed",
    corridor,
    textureLimit: () => urbanEnabled && allowMulti ? ({low:320,high:384,ultra:480}[profile]??0) : profile === "low" ? 512 : profile === "high" ? 768 : 0,
    // Low : quatre véhicules affichés (les plus proches), pour tenir 120 appels de dessin sur l'E18.
    visibleCars: () => profile === "low" ? 4 : Infinity,
    contact: () => (natural() ? vehicleShade : null),
    scene,
    mesh,
    box,
    batch,
    lit,
    basic,
    X,
    Y,
    yaw,
    shade,
  });
  const illuminate = climate({
    scene,
    sky,
    sun,
    ambient,
    road,
    terrain: [
      ...fields,
      footpath,
      water,
      gravel,
      pavement,
      sand,
      rock,
      foliage,
      pine,
    ],
    rnd,
  });
  // V7.0 : décor du trajet pilote (bibliothèque optimisée), jamais dans les vues de présentation.
  const profile = showroom ? null : v7Profile(),
    v7 = profile ? createV7({ renderer, scene, camera, profile, sky, ambient, sun, cityBudget:urbanEnabled && allowMulti }) : null;
  // V7.3 : activation du paysage naturel pour le trajet courant (V7 prêt, trajet pilote).
  function naturalJourney() {
    // V7.7 : essences régionales des régions traversées (et palmiers d'un boulevard maritime), chargées en fond.
    const b = bio();
    if (b && v7?.regional) {
      const kinds = new Set();
      for (const r of b.regions) for (const k of ["leaf", "conifer", "accent"]) if (r.vegetation[k]?.kind) kinds.add(r.vegetation[k].kind);
      if (b.to?.region === "mediterranean" && b.to?.water) kinds.add("palm");
      v7.regional([...kinds], journey.seed);
    }
    if (!scenery) return;
    scenery.journey(journey, bio() || false, placeGrass);
    if (!natural()) return;
    const tm = terrainMaterials(2), nm = nordicMaterials({ pine, birch: foliage, flowers: null }, 4);
    scenery.dim(tm.tufts, tm.edgeGrass, tm.edgeGravel, nm.flowers);
    if (vehicleShade) contact.material = vehicleShade;
  }
  // V7.3 : paysages naturels du trajet pilote (?landscape=off : rendu V7.2).
  const scenery = v7 && landscapeEnabled() ? createLandscape({ scene, profile, v7, redraw: () => state !== "disposed" && (!job || state === "paused") && draw() }) : null;
  const natural = () => !!scenery?.active;

  let conditions = {};
  function generate(s) {
    const local = journey.map === "alsace";
    const style = part(local ? Math.floor(((s + 30) * 15) / length) : s / 100),
      kind = style.kind;
    seed = ((journey.seed + s * 337 + 50001) % 2147483646) + 1;
    const p = new T.Group();
    scene.add(p);
    sectors.push([p, s]);
    sector = new T.Group();
    p.add(sector);
    shadows = [];
    obstacles.delete(s);
    const district=town&&distanceToCity(s+50)<300;
    if(town&&(s< -100||s>1500))return;
    decorate(p,s,district?{...style,kind:"urban"}:style,journey);
    if(district){
      urbanGround(p,s);
      batch(p,true);
      if((s===-100||s===1500)&&town.plan.plazas.some(q=>q.stop===(s<0?0:1500))){
        const start=s<0?-12:1500;
        // V7.7 : à l'arrivée composée, la chaussée continue au-delà du point d'arrivée (190 m, arrivals/templates.mjs).
        v7.road(p,start,{end:start+(s>0&&town.arrival?190:12),extent:s>0&&town.arrival?4.5:8,sample:(t,u)=>new V(X(t)+u,Y(t),-t)});
      }else pavedSector(p,s);
      return;
    }
    if (s === 500) for (let d = -5; d <= 5; d += 2) shadows.push([548, d, 7]);
    if (local) {
      if (s === 0) sign(p, 18, style);
      if (s === Math.floor((length + 5) / 100) * 100)
        sign(p, length + 5, style);
      for (let t = s + 6; t < s + 100; t += 18) {
        for (const d of [-1, 1]) {
          const x = X(t) + d * 3.23;
          box(p, beam, x, Y(t) + 0.51, -t, 0.13, 1.14, 0.13);
          box(p, cream, x, Y(t) + 1.08, -t, 0.15, 0.11, 0.15);
          if (d === 1) {
            box(p, slate, x, Y(t) + 2, -t, 0.09, 4, 0.09);
            box(p, white, x, Y(t) + 4, -t, 0.38, 0.53, 0.38);
            mesh(
              new T.ConeGeometry(0.38, 0.47, 4),
              slate,
              p,
              x,
              Y(t) + 4.49,
              -t,
            );
          }
        }
      }
    } else if (!multi && s >= 0 && s < length && s % 300 === 0) sign(p, s + 42, style);
    for (let d of [-1, 1]) {
      if (
        kind === "mountain" ||
        part(s / 100 + 1).kind === "mountain" ||
        part(s / 100 - 1).kind === "mountain"
      )
        ridge(s, d);
      if (pilot()) lowGrowth(p, s, d);
      for (let i = 0; kind !== "urban" && !pilot() && i < 100; i++) {
        let t = s + i,
          u = d * (5.1 + 1.6 * abs(sin(t * 374.37)));
        if (d === drivingSide(t) && atSite(t)) continue;
        mesh(
          new T.PlaneGeometry(0.84, 0.275),
          verge,
          p,
          X(t) + u,
          ground(t, u) + 0.09,
          -t,
        ).rotation.y = sin(t * 53);
      }
      for (let i = 0; !local && !multi && i < 100; i += 25) {
        let t = i + s + 8,
          x = X(t) + d * 4.75;
        if (d === drivingSide(t) && atSite(t)) continue;
        box(p, white, x, Y(t) + 0.46, -t, 0.14, 0.95, 0.15);
        box(p, black, x, Y(t) + 0.78, -t, 0.15, 0.23, 0.16);
      }
      if (kind === "coast" && d === journey.side) continue;
      const village =
        kind === "urban" ||
        kind === "village" ||
        (kind === "coast" && s % 300 === 100);
      const keep = [];
      if (village && pilot() && !(town&&distanceToCity(s+50)<400))
        // V6.3 : maisons scandinaves, alignement cassé (décalages, orientations, lacunes), église au centre.
        // Deux couleurs de façade par village et par côté (variété d'un village à l'autre, peu de matériaux par secteur).
        // V7.7 : secteur avant le départ (s < 0) : indice ramené modulo 60 (multiple de 3, 4 et 5 : mêmes teintes pour s ≥ 0) (palette négative = maison sans matériau).
        for (let i = 0, f = (((Math.floor(s / 100) * 7 + (d > 0 ? 3 : 0)) % 60) + 60) % 60, palette = Object.assign([f % 4, (f + 1 + (f % 3)) % 4], { roof: f % 5 < 2 ? 1 : 0 }); i < 15; i++) {
          // V7.7 : les deux côtés d'un village ne se répondent plus (pas, recul et lacunes propres à chaque côté) ;
          // une seule église par village, d'un seul côté, et au plus une tous les 300 m.
          const g = spotHash(Math.floor(s / 100) * 31 + (d > 0 ? 7 : 3) + journey.seed),
            step = 16 + g * 8,
            t = s + 6 + g * 10 + (i % 5) * step + (rnd() - 0.5) * 9,
            u = d * (20 + g * 9 + Math.floor(i / 5) * (15 + g * 6) + rnd() * 6),
            church = i === 8 && Math.floor(s / 100) % 3 === journey.seed % 3 && d === (spotHash(Math.floor(s / 300) + journey.seed) < 0.5 ? 1 : -1);
          if (t > s + 100 || multi?.blocked(t,u,10) || (!church && rnd() < 0.18 + 0.2 * (d > 0 ? g : 1 - g)) || (nearPump(t) && u * drivingSide(t) > 0 && abs(u) < 26) || nearTunnel(t, u, 12)) continue;
          shadows.push([t - 1, u + 2, 9]);
          keep.push([t, u, nordicHouse(p, t, u, church ? "church" : "house", palette)]);
          if (natural()) obstacle(s, t, u, keep.at(-1)[2] + 1);
        }
      else if (pilot() && !local && kind !== "urban") {
        const spot = barnSpot(s, d);
        if (spot && !(town&&distanceToCity(spot[0])<350) && !multi?.blocked(...spot,12)) {
          shadows.push([spot[0] - 1, spot[1] + 2, 10]);
          keep.push([...spot, nordicHouse(p, spot[0], spot[1], "barn")]);
          if (natural()) obstacle(s, spot[0], spot[1], keep.at(-1)[2] + 1);
        }
      }
      if (village && !pilot())
        for (let i = 0; i < 15; i++) {
          let t = s + 8 + (i % 5) * 18,
            u = d * (19 + Math.floor(i / 5) * 17 + rnd() * 3);
          if (nearPump(t) && u * drivingSide(t) > 0 && abs(u) < 26) continue;
          shadows.push([t - 1, u + 2, 9]);
          house(p, X(t) + u, ground(t, u), -t, i === 8, style);
        }
      if (kind === "vines" && d === (s % 200 ? 1 : -1)) {
        for (let row = 0; row < 12; row++)
          for (let j = 0; j < 25; j++) {
            // V7.7 : rangs calés au-delà de l'emprise réelle de la route (2 × 2 voies, bretelles, accès), jamais dessus.
            const t = s + row * 8 + 4,
              u = d * (Math.max(10, (multi ? multi.reserve(t, d) : 6.2) + 4) + j * 1.52);
            if (nearPump(t) && u * drivingSide(t) > 0 && abs(u) < 21) continue;
            if (multi?.blocked(t, u, 1.2) || wet(t, u) || nearTunnel(t, u, 1) || (atSite(t) && abs(u) < 26) || (town && distanceToCity(t) < 340)) continue;
            const vine = mesh(
              new T.PlaneGeometry(1.6, 1.48),
              vines,
              p,
              X(t) + u,
              ground(t, u) + 0.66,
              -t,
            );
            vine.rotation.z = atan(ground(t, u + 0.5) - ground(t, u - 0.5));
          }
      }
      if (isV7Route(journey) && !local) {
        nordicForest(p, s, d, style, kind, village, keep);
        continue;
      }
      for (let i = 0; i < style.trees; i++) {
        let t = s + rnd() * 100,
          u =
            d *
            (i < (kind === "forest" ? 17 : 3) && !village
              ? 7 + rnd() * 5
              : 16 + rnd() * 124),
          x = X(t) + u,
          y = ground(t, u),
          h = 5 + rnd() * 8;
        if (nearPump(t) && u * drivingSide(t) > 0 && abs(u) < 21) continue;
        if (village && abs(u) < 64) continue;
        if (
          abs(u) < 21 &&
          [383, 758, 1133, 1508, 156, 1056, 548].some((n) => abs(n - t) < 19)
        )
          continue;
        if (d === 1 && s % 300 === 0 && abs(t - s - 42) < 11 && abs(u) < 13)
          continue;
        if (kind === "vines" && abs(u) < 50) continue;
        h *= style.zone === "nord" ? 1.22 : style.zone === "sud" ? 0.86 : 1;
        const evergreen =
          kind === "mountain" ||
          style.zone === "nord" ||
          (kind === "forest" && i % 3);
        const slim = style.zone === "sud" && i % 2;
        shadows.push([t - 1, u + 2, h * 0.45]);
        for (let a of [0, 1.57])
          mesh(
            new T.PlaneGeometry(h * (slim ? 0.22 : evergreen ? 0.57 : 0.75), h),
            evergreen ? pine : foliage,
            p,
            x,
            y + h * 0.47,
            -t,
          ).rotation.y = a + sin(t) * 0.67;
      }
    }
    if (local) {
      strip(s, s + 100, -2.36, 2.36, footpath, 4.72);
      for (const d of [-1, 1]) strip(s, s + 100, 2.36 * d, 4 * d, grass, 5);
    } else if (!v7?.paved) strip(s, s + 100, -4, 4, road, 12);
    if (pilot() && !local) {
      pilotGround(p, s, kind);
      batch(p, v7?.paved);
      if (v7?.paved) pavedSector(p,s);
      return;
    }
    for (let d of [-1, 1]) {
      strip(s, s + 100, d * 4, d * 4.5, gravel, 10);
      strip(s, s + 100, d * 4.5, d * 9, kind === "urban" ? pavement : grass, 5);
      if (kind === "coast" && d === journey.side) {
        strip(s, s + 100, d * 9, d * 14, sand, 12);
        strip(s, s + 100, d * 14, d * 330, water, 16, 14);
        continue;
      }
      for (let a of [9, 49, 89, 129, 169])
        strip(
          s,
          s + 100,
          d * a,
          d * (a + 40),
          kind === "urban" && a === 9
            ? pavement
            : fields[style.fields[Math.floor(rnd() * style.fields.length)]],
          14,
          3,
        );
    }
    batch(p);
  }
  // Coachwork lofted across curved transverse sections
  const car = new T.Group();
  scene.add(car);
  const red = new T.MeshPhongMaterial({
    color: catalog.colors.citadine,
    specular: 0xffe6cc,
    shininess: 34,
    side: T.DoubleSide,
  });
  const trim = lit(0x252731),
    chrome = lit(0xdce1df),
    led = basic(0xff4432);
  const glass = basic(
    0xffffff,
    tex(256, 256, (c) => {
      let g = c.createLinearGradient(0, 0, 50, 256);
      g.addColorStop(0, "#87a5bc");
      g.addColorStop(0.52, "#304052");
      g.addColorStop(1, "#101823");
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    }),
  );
  function loft(rows, mat) {
    const g = new T.BufferGeometry(),
      pts = [],
      uv = [],
      idx = [];
    rows.forEach(([y, w, front, rear], i) => {
      for (let j = 0; j <= 64; j++) {
        let a = (j * PI) / 32,
          sp = (v) => Math.sign(v) * Math.pow(abs(v), 0.48);
        pts.push(
          w * sp(sin(a)),
          y,
          (rear + front) / 2 + ((rear - front) / 2) * sp(cos(a)),
        );
        uv.push(j / 64, 1 - i / (rows.length - 1));
        let k = i * 65 + j;
        if (i && j) idx.push(k - 66, k - 65, k, k - 66, k, k - 1);
      }
    });
    g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    mesh(g, mat, car);
  }
  loft(
    [
      [0.16, 0.83, -1.96, 2],
      [0.24, 0.94, -2.14, 2.14],
      [0.42, 0.97, -2.14, 2.16],
    ],
    trim,
  );
  loft(
    [
      [0.31, 0.94, -2.12, 2.15],
      [0.4, 0.986, -2.17, 2.22],
      [0.55, 0.996, -2.21, 2.24],
      [0.61, 0.987, -2.2, 2.22],
      [0.69, 0.99, -2.18, 2.17],
      [0.91, 1, -2.15, 2.14],
      [1.02, 0.97, -2.04, 2.13],
      [1.06, 0.92, -1.95, 2.08],
      [1.09, 0.83, -0.93, 1.74],
    ],
    red,
  );
  loft(
    [
      [1.06, 0.91, -1.26, 1.99],
      [1.32, 0.81, -0.65, 1.58],
      [1.49, 0.72, -0.34, 1.23],
    ],
    glass,
  );
  loft(
    [
      [1.47, 0.74, -0.39, 1.29],
      [1.51, 0.74, -0.38, 1.31],
      [1.56, 0.63, -0.24, 1.18],
      [1.58, 0.001, 0.3, 0.31],
    ],
    red,
  );
  function line(points, r, m) {
    mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((a) => new V(...a))),
        20,
        r,
        8,
      ),
      m,
      car,
    );
  }
  const wheels = [];
  // Rear hatch seam and fog lights
  for (let d of [-1, 1]) {
    line(
      [
        [d * 0.59, 0.84, 2.137],
        [d * 0.63, 0.68, 2.132],
        [d * 0.56, 0.553, 2.203],
        [0, 0.54, 2.257],
      ],
      0.007,
      trim,
    );
    box(car, chrome, d * 0.578, 0.787, 2.157, 0.112, 0.021, 0.015);
  }

  line(
    [
      [-0.48, 1.13, 1.91],
      [0, 1.105, 1.958],
      [0.23, 1.11, 1.93],
    ],
    0.013,
    black,
  );
  line(
    [
      [-0.85, 0.558, 2.12],
      [0, 0.54, 2.26],
      [0.85, 0.558, 2.12],
    ],
    0.011,
    trim,
  );

  for (let d of [-1, 1]) {
    line(
      [
        [d * 0.68, 1.46, 1.18],
        [d * 0.78, 1.29, 1.54],
        [d * 0.84, 1.045, 1.87],
      ],
      0.062,
      red,
    );
    line(
      [
        [d * 0.88, 1.1, -0.54],
        [d * 1.07, 1.14, -0.51],
      ],
      0.033,
      black,
    );
    mesh(
      new T.SphereGeometry(1, 20, 12),
      red,
      car,
      d * 1.11,
      1.16,
      -0.51,
    ).scale.set(0.127, 0.079, 0.12);
    for (let z of [-1.4, 1.42]) {
      const wheel = new T.Group();
      car.add(wheel);
      wheel.position.set(d * 0.914, 0.35, z);
      wheels.push(wheel);
      mesh(new T.TorusGeometry(0.259, 0.095, 14, 36), black, wheel).rotation.y =
        PI / 2;
      mesh(
        new T.CylinderGeometry(0.225, 0.225, 0.185, 32),
        trim,
        wheel,
      ).rotation.z = PI / 2;
      mesh(
        new T.TorusGeometry(0.212, 0.016, 6, 32),
        chrome,
        wheel,
        d * 0.101,
        0,
        0,
      ).rotation.y = PI / 2;
      for (let k = 0; k < 5; k++)
        for (const t of [-1, 1])
          box(wheel, chrome, d * 0.106, 0, 0, 0.018, 0.408, 0.017).rotation.x =
            (k * PI) / 5 + t * 0.071;
      mesh(
        new T.CylinderGeometry(0.062, 0.062, 0.025, 16),
        black,
        wheel,
        d * 0.117,
        0,
        0,
      ).rotation.z = PI / 2;
      const anchor = wheel.position.clone();
      wheel.position.set(0, 0, 0);
      batch(wheel);
      wheel.position.copy(anchor);
    }
    let path = [
      [d * 0.31, 0.89, 2.154],
      [d * 0.7, 0.91, 2.103],
      [d * 0.91, 0.95, 1.924],
      [d * 0.984, 0.985, 1.44],
    ];
    line(path, 0.081, black);
    line(
      path.map(([x, y, z]) => [x * 1.035, y + 0.018, z + 0.063]),
      0.026,
      led,
    );
    line(
      [
        [d * 0.68, 0.87, 2.18],
        [d * 0.81, 0.883, 2.11],
        [d * 0.91, 0.916, 2.015],
      ],
      0.015,
      led,
    );
    box(car, led, d * 0.76, 0.45, 2.195, 0.22, 0.025, 0.025);
    mesh(
      new T.CylinderGeometry(0.062, 0.062, 0.1, 24),
      black,
      car,
      d * 0.67,
      0.303,
      2.123,
    ).rotation.x = PI / 2;
    mesh(
      new T.TorusGeometry(0.061, 0.014, 8, 24),
      chrome,
      car,
      d * 0.67,
      0.303,
      2.155,
    );
  }
  line(
    [
      [-0.87, 1.027, 1.938],
      [0, 1.05, 2.14],
      [0.87, 1.027, 1.938],
    ],
    0.023,
    trim,
  );
  line(
    [
      [-0.68, 1.49, 1.19],
      [0, 1.5, 1.42],
      [0.68, 1.49, 1.19],
    ],
    0.036,
    red,
  );
  box(car, led, 0, 1.496, 1.456, 0.41, 0.019, 0.016);
  mesh(new T.TorusGeometry(0.051, 0.012, 8, 4), chrome, car, 0, 0.916, 2.157);
  const plate = basic(
    0xffffff,
    tex(512, 112, (c) => {
      c.fillStyle = "white";
      c.fillRect(0, 0, 512, 112);
      c.fillStyle = "#1750a1";
      for (let x of [0, 462]) c.fillRect(x, 0, 50, 112);
      c.fillStyle = "white";
      c.font = "bold 34px sans-serif";
      c.fillText("F", 15, 91);
      c.fillText("67", 464, 91);
      c.fillStyle = "#15202a";
      c.font = "bold 74px sans-serif";
      c.fillText("ER-067-ZH", 62, 83);
    }),
  );
  box(car, trim, 0, 0.694, 2.208, 0.68, 0.175, 0.064);
  mesh(new T.PlaneGeometry(0.641, 0.139), plate, car, 0, 0.694, 2.242);
  mesh(
    new T.PlaneGeometry(6.1, 9.7),
    shade,
    car,
    0.24,
    0.077,
    0.63,
  ).rotation.x = -PI / 2;
  const body = new T.Group();
  for (let item of [...car.children])
    if (!wheels.includes(item)) body.add(item);
  batch(body);
  car.add(body);
  let aspect,
    quality = navigator.hardwareConcurrency <= 4 ? 0.8 : 1;
  function resize() {
    aspect = canvas.clientWidth / canvas.clientHeight;
    camera.aspect = aspect;
    camera.fov = aspect < 1 ? 68 : 50;
    camera.updateProjectionMatrix();
    const scale =
      quality *
      Math.min(
        devicePixelRatio,
        1.5,
        Math.sqrt((v7?.active && profile==="low" ? 750000 : 1500000) / (canvas.clientWidth * canvas.clientHeight)),
      );
    renderer.setSize(
      canvas.clientWidth * scale,
      canvas.clientHeight * scale,
      false,
    );
  }

  let s = 0,
    slow = 0,
    arrival = 0,
    // V7.7 : progression brute de l'arrivée composée (0..1) et incrustation du nom de la ville.
    arrivalT = 0,
    arrivalUI = null;
  const cinematic = () => (length === 1500 && s === length && town?.arrival) || null;
  const closeArrival = () => {
    arrivalUI?.remove();
    arrivalUI = null;
  };
  const variants = new Map();
  const contact = mesh(new T.PlaneGeometry(5, 8), shade, car, 0, 0.052, 0);
  contact.rotation.x = -PI / 2;
  contact.visible = false;
  const slot = modelSlot();
  let active, fuelReading;
  // Studio transparent. La route et le trafic ne sont jamais générés ici.
  const garage = showroom === "garage";
  let angle = 2.26,
    bounds,
    turn,
    mount;
  function studio() {
    if (!active || !canvas.clientWidth || !canvas.clientHeight) return;
    if (!bounds) {
      turn.rotation.y = 0;
      mount.scale.setScalar(1);
      car.position.set(0, 0, 0);
      turn.updateMatrixWorld(true);
      bounds = new T.Box3();
      car.updateMatrixWorld(true);
      car.traverseVisible((o) => {
        if (!o.isMesh || o.material === shade) return;
        o.geometry.computeBoundingBox();
        bounds.union(
          o.geometry.boundingBox.clone().applyMatrix4(o.matrixWorld),
        );
      });
    }
    const size = bounds.getSize(new V()),
      center = bounds.getCenter(new V());
    const scale = 4.5 / size.z;
    mount.scale.setScalar(scale);
    car.position.set(-center.x, -bounds.min.y, -center.z);
    turn.rotation.y = -angle;
    const height = size.y * scale,
      width = size.x * scale;
    const half = Math.max(
      0.56 * height + (garage ? 0.48 : 0.39),
      ((garage ? 0.545 : 0.582) * Math.hypot(width, 4.5)) / camera.aspect,
    );
    const d = garage ? 8.85 : 10;
    camera.fov = (2 * Math.atan(half / d) * 180) / PI;
    camera.updateProjectionMatrix();
    camera.position.set(0, height * 0.425 + d * (garage ? 0.19 : 0.24), d);
    camera.lookAt(0, height * 0.425, 0);
    renderer.render(scene, camera);
  }
  function draw(dt=0) {
    if(!multi) return renderFrame(dt);
    try { return renderFrame(dt); }
    catch(error){
      if(town){
        console.warn("Repli urbain",error);clearSectors();urbanFailed=true;resetRoad(true);return renderFrame(0);
      }
      console.warn("Repli E18",error);
      clearSectors();
      resetRoad();
      return renderFrame(0);
    }
  }
  function renderFrame(dt) {
    if (showroom) return studio();
    const yawNow = yaw(s),
      slope = (Y(s + 2) - Y(s - 2)) / 4;
    const local = active?.local,
      bike = active?.bike;
    active?.pose?.(s);
    slot.spin(s);
    const turnout = (t) =>
      journey.pump == null
        ? 0
        : 1 - T.MathUtils.smoothstep(abs(t - journey.pump), 6, 43);
    const lane = (t) => {
      if(!multi) return X(t) + (local ? 0.34 : (corridor()?.direction(t) ?? 1) * (1.88 + 5.18 * turnout(t)));
      return X(t)+T.MathUtils.lerp(multi.layout.playerU(t),(multi.path?.side(t)??1)*(multi.edge(t)+3.06),turnout(t));
    };
    const heading = (t) => -atan((lane(t + 1) - lane(t - 1)) / 2);
    car.position.set(lane(s), Y(s) + 0.015 + 0.075 * turnout(s), -s);
    car.rotation.set(
      atan(slope * cos(yawNow)),
      heading(s),
      (yaw(s + 5) - yaw(s - 5)) * 0.23,
      "YXZ",
    );
    // V7.7 : la voiture quitte sa voie et se range dans la baie d'arrêt de la composition (s reste à la destination).
    const cine = cinematic(), pose = cine && arrivalPose(cine, arrivalT);
    if (pose) {
      const t = s + pose.ahead, x0 = lane(s), x1 = X(s) + cine.bay.u;
      car.position.set(x0 + (x1 - x0) * pose.side, Y(t) + 0.015, -t);
      car.rotation.y = -atan((x1 - x0) * pose.slope);
    }
    for (let w of wheels) w.rotation.x = -(s + (pose?.ahead || 0)) / 0.35;
    const heavy = active?.long;
    const dist = local
        ? (bike ? 4.85 : 4.48) * (aspect < 1 ? 1.18 : 1)
        : (aspect < 1 ? 8.2 : 6.95) + (heavy ? active.half + 1.45 : 0),
      a = heading(s - 4) + (cine ? 0 : arrival * 0.47) - drivingSide(s) * turnout(s) * 0.18;
    camera.position.set(
      car.position.x + sin(a) * dist,
      Y(s - dist * cos(a)) +
        (local ? 2.24 : heavy ? 4.65 : 3.05) +
        (cine ? 0 : arrival * 0.75),
      -s + cos(a) * dist,
    );
    const b = heading(s + 3);
    const halt =
      journey.map !== "alsace" && journey.game === "parking" && s > 200
        ? 1 -
          T.MathUtils.smoothstep(Math.abs(s - 375 * Math.round(s / 375)), 0, 42)
        : 0;
    camera.lookAt(
      car.position.x - sin(b) * 9 + drivingSide(s) * halt * 4.5,
      Y(s + 9) + (local ? 0.24 : heavy ? 1.12 : -0.45),
      -s - cos(b) * 9,
    );
    if (pose) {
      // Grue : la caméra suit d'abord la voiture, puis s'élève derrière elle et pivote vers le point de vue (monument,
      // quai, lac) en dévoilant la destination ; léger arc latéral à mi-parcours.
      const { p, arc } = arrivalCamera(arrivalT), f = cine.focus, side = Math.sign(f.u) || 1;
      const t = s + pose.ahead, focus = new V(X(s) + f.u, Y(s + f.a) + f.y, -(s + f.a));
      const chase = new V(car.position.x - sin(b) * 9, Y(s + 9) - 0.45, -t - cos(b) * 9);
      const crane = new V(X(s) - Math.sign(cine.bay.u) * 1.6 - arc * side * 2.5, Y(t) + 9.5, -t + 12);
      camera.position.add(new V(0, 0, -pose.ahead)).lerp(crane, p);
      camera.lookAt(chase.lerp(new V().copy(car.position).lerp(focus, 0.55), p));
    }
    sky.position.copy(camera.position);
    sky.scale.y = Math.max(0.85, 0.61 + relief(s) * 0.47);
    // Build visible sectors on demand. A journey contains at most 21 sectors.
    const horizon = local ? 190 : quality < 0.7 || (v7?.active && profile==="low") ? 290 : 390;
    for (let t = Math.floor((s - 16) / 100) * 100; t < s + horizon; t += 100)
      if (!sectors.some(([, start]) => start === t)) generate(t);
    for (let i = sectors.length - 1; i >= 0; i--) {
      const [p, t] = sectors[i];
      if (t + 100 <= s - 16 || t >= s + horizon) {
        scene.remove(p);
        p.traverse((o) => {
          o.geometry?.dispose();
          if (signs.delete(o.material)) {
            sharedMaterials.delete(o.material);
            o.material.map.dispose();
            o.material.dispose();
          }
        });
        sectors.splice(i, 1);
        v7?.drop(t);
        urbanProps?.drop(t);
        obstacles.delete(t);
      }
    }

    const vehicles=multi?.traffic.update(s,dt);
    moveTraffic(s, journey, conditions, multi?.path?.transfer?
      vehicles.filter(a=>multi.path.at(a.s).mode==="car"):vehicles);
    conditions = illuminate(s, journey, camera, tunnelShift);
    // V7.5 : eau, relief de l'horizon et brume de la région, fondus aux frontières (Scandinavie : valeurs neutres).
    const here = bio() && Math.max(0, Math.min(1499.9, s));
    if (pilot()) shoreMaterials(2).update(performance.now() / 1000, illuminate.light, here === null ? null : bio().mix(here, (r) => r.water));
    if (bio()) v7?.region(bio().mix(here, (r) => r.relief.crest), bio().mix(here, (r) => r.atmosphere.mist));
    if (illuminate.light) illuminate.light.clear = town ? 1 - T.MathUtils.smoothstep(distanceToCity(s), 320, 440) : 0;
    v7?.update(quality, illuminate.light, horizon, X(s+10), Y(s+10), -s-10);
    if (natural()) {
      scenery.update(s, illuminate.light, performance.now() / 1000, terrainMaterials(2).tufts.map, quality);
      // Roseaux : même luminosité que les autres végétaux non éclairés (la teinte V6.4 suit une autre courbe).
      const l = illuminate.light;
      shoreMaterials(2).reeds.color.multiplyScalar(brightness(scenery.biome, l) / Math.max(0.05, 1 - 0.5 * l.darkness - 0.18 * l.cloud));
    }
    if(town){
      town.update(s,illuminate.light);
      catalogue.update(illuminate.light);
      // A stopped car has no animation loop to display the final texture tier.
      if((!job || state==="paused") && pendingRedraw!==catalogue && catalogue.library.busy()){
        const owner=pendingRedraw=catalogue;
        owner.library.whenIdle().then(()=>{
          if(pendingRedraw===owner)pendingRedraw=null;
          if(catalogue===owner && town && (!job || state==="paused") && state!=="disposed") draw();
        });
      }
    }
    // Inclure les passes d'ombres dans les compteurs du moteur.
    renderer.info.autoReset = false;
    renderer.info.reset();
    renderer.render(scene, camera);
    renderer.info.autoReset = true;
  }
  let state = "idle",
    job = null,
    last = null,
    frame = 0,
    km = 220,
    vehicle = "city";
  const ensure = () => {
    if (state === "disposed") throw Error("TravelWorld disposed");
  };
  function snapshot() {
    const progress = s / length;
    return {
      state,
      map: journey.map,
      from: journey.from,
      to: journey.to,
      ...conditions,
      speed:
        job && state === "driving"
          ? Math.min(
              1,
              job.elapsed / job.seconds / 0.18,
              (1 - job.elapsed / job.seconds) / 0.18,
            )
          : 0,
      site: journey.game || "route",
      landscape: part(Math.floor(s / 100)).name,
      progress,
      vehicle,
      model: {
        ...slot.stats(),
        triangles: renderer.info.render.triangles,
        calls: renderer.info.render.calls,
      },
      pump: journey.pump,
      v7: v7?.snapshot() ?? null,
      urban: town?{...catalogue.stats(),zone:town.plan.at(s).zone?.id??null,active:town.count}:null,
      multilane: multi?.layout.section(s).type ?? null,
      natural: scenery?.snapshot() ?? null,
      region:bio()?.at(s), crossing:multi?.path?.at(s).mode,
      offset: car.position.x - X(s),
      color: "#" + red.color.getHexString(),
      remainingMeters: Math.round(km * 1000 * (1 - progress)),
      remainingKm: Math.ceil(km * (1 - progress)),
      fuel: fuelReading?.(progress) ?? 100,
      turn: yaw(s + 38) - yaw(s),
    };
  }
  function refresh() {
    if (canvas.clientWidth && canvas.clientHeight) {
      resize();
      draw();
    }
  }
  const observer = new ResizeObserver(refresh);
  observer.observe(canvas);
  const visible = () => {
    last = null;
  };
  document.addEventListener("visibilitychange", visible);
  function stop(next) {
    cancelAnimationFrame(frame);
    last = null;
    state = next;
    const old = job;
    job = null;
    old?.resolve(
      next === "stopped" || next === "arrived" ? "completed" : "cancelled",
    );
  }
  // V6.5.3 · vitesse de la Balade libre : accélère l'horloge du trajet (position, roues et décor suivent s).
  let pace = 1;
  function tick() {
    const t = performance.now();
    if (!job || state === "paused") return;
    const dt = last === null ? 0 : (t - last) / 1000;
    last = t;
    if (dt <= 0.04) slow = Math.max(0, slow - 1);
    else if (quality > 0.65 && ++slow > 32) {
      quality *= 0.8;
      resize();
      slow = 0;
    }
    job.elapsed += job.kind === "arriving" ? dt : dt * pace;
    const u = Math.min(1, job.elapsed / job.seconds);
    if (job.kind === "arriving") (arrival = u * u * (3 - 2 * u)), (arrivalT = u);
    else {
      // Integrate a trapezoidal speed profile, including braking over the last 18%.
      const ramp = 0.18;
      const f =
        u < ramp
          ? (u * u) / (2 * ramp)
          : u > 1 - ramp
            ? 1 - ramp - (1 - u) ** 2 / (2 * ramp)
            : u - ramp / 2;
      s = u === 1 ? job.to : job.from + ((job.to - job.from) * f) / (1 - ramp);
      led.color.setHex(u > 1 - ramp ? 0xff9273 : 0xff4432);
    }
    draw(job.kind==="arriving"?0:dt*pace);
    if (u === 1) stop(job.kind === "arriving" ? "arrived" : "stopped");
    else frame = requestAnimationFrame(tick);
  }
  function finishJob() {
    if (job) {
      cancelAnimationFrame(frame);
      state = job.kind;
      job.elapsed = job.seconds;
      last = null;
      tick();
    }
  }
  function run(kind, to, seconds) {
    ensure();
    if (job || !["ready", "stopped"].includes(state))
      throw Error("TravelWorld unavailable");
    if (!Number.isFinite(seconds) || seconds <= 0) throw RangeError("seconds");
    state = kind;
    return new Promise((resolve) => {
      job = { kind, from: s, to, seconds, elapsed: 0, resolve };
      frame = requestAnimationFrame(tick);
    });
  }
  function setVehicle(id, color) {
    ensure();
    if (!["city", "sport", "pieton", "velo", ...vehicles].includes(id))
      throw RangeError("vehicle");
    const model = id === "city" ? "citadine" : id === "sport" ? "course" : id;
    const paint =
      color || catalog.colors[model] || (id === "velo" ? "#e63946" : "#2b6cb0");
    if (active && vehicle === id && "#" + red.color.getHexString() === paint)
      return;
    if (active) active.root.visible = false;
    vehicle = id;
    red.color.set(paint);
    if (!variants.has(model)) {
      const item = ["pieton", "velo"].includes(model)
        ? traveller(model === "velo", { mesh, lit, shade, batch })
        : coachwork(model, {
            paint: red,
            glass,
            black,
            chrome,
            led,
            plate,
            shade,
            mesh,
            batch,
            basic,
            tex,
          });
      variants.set(model, item);
      car.add(item.root);
    }
    bounds = null;
    active = variants.get(model);
    active.root.visible = true;
    body.visible = model === "citadine";
    for (const w of wheels) {
      w.visible = !active.long && !active.local;
      w.position.x =
        Math.sign(w.position.x) * (model === "citadine" ? 0.939 : 0.965);
      const r = model === "quatrequatre" ? 1.22 : 1;
      w.scale.setScalar(r);
      w.position.y = 0.35 * r;
    }
    contact.visible = false;
    slot.select(model, paint, (root) => {
      contact.visible = !showroom;
      contact.scale.set(active.long ? 1.35 : 1, active.long ? 1.48 : 1, 1);
      active.root.visible = false;
      body.visible = false;
      for (const wheel of wheels) wheel.visible = false;
      if (v7 && profile !== "low") root.traverse(o => {
        if (o.isMesh && !o.material.transparent) o.castShadow = true;
      });
      car.add(root);
      bounds = null;
      draw();
    });
    draw();
  }
  if (showroom) {
    for (const child of scene.children)
      child.visible = child === car || !!child.isLight;
    scene.background = scene.fog = null;
    ({ turn, mount } = studioSet({
      garage,
      scene,
      car,
      mesh,
      tex,
      basic,
      lit,
      batch,
    }));
    sun.position.set(4, 6, 2);
    renderer.setClearColor(0, 0);
    resize();
  }
  return {
    // A decoded local image is borrowed. The generated canvas stays the fallback.
    setBackdrop(image) {
      ensure();
      if (showroom || !image?.width || image.width !== 4 * image.height)
        return false;
      skyTex.image.getContext("2d").drawImage(image, 0, 0, 4096, 1024);
      skyTex.needsUpdate = true;
      draw();
      return true;
    },
    studioAngle(value) {
      if (showroom) {
        angle = value;
        studio();
      }
    },
    snapshot,
    startJourney(distanceKm = 220) {
      ensure();
      const game = distanceKm?.game || "route";
      const next = typeof distanceKm === "object" ? plan(distanceKm) : plan();
      if (typeof distanceKm === "object") distanceKm = next.km;
      if (!Number.isFinite(distanceKm) || distanceKm <= 0)
        throw RangeError("distanceKm");
      stop("ready");
      pace = 1;
      next.game = game;
      if (
        v7?.active ||
        journey.pump != null ||
        next.seed !== journey.seed ||
        km !== distanceKm ||
        next.game !== journey.game ||
        next.mode !== journey.mode
      )
        clearSectors();
      if (v7?.active && next.seed !== journey.seed) releaseVillageMaps();
      if(!isV7Route(next))releaseCity();
      journey = next;
      const path=v7 && bio()?.corridor;
      if(path)journey.parts=journey.parts.map((part,i)=>{
        const kind=path.kind(i,part.kind);
        return {...part,...landscapes[kind],kind};
      });
      // V7 : actif sur le trajet pilote ; une fois prêt, le décor visible est reconstruit avec la bibliothèque.
      scenery?.clear();
      contact.material = shade;
      v7?.journey(isV7Route(next), () => {
        if (state === "disposed" || !isV7Route(journey)) return;
        clearSectors();
        resetRoad(true);
        naturalJourney();
        if (v7.paved) {
          const tm = terrainMaterials(2);
          for (const m of [road,tm.meadow,tm.rock,tm.gravel,tm.edgeGrass,tm.edgeGravel]) {
            if (m.map) { m.map.dispose(); m.map.needsUpdate = true; }
          }
        }
        if (!job || state === "paused") refresh();
      });
      resetRoad(true);
      // V7.3 : V7 déjà prêt (trajet suivant) : son rappel ne revient pas, le paysage s'active ici.
      if (v7?.paved && isV7Route(next)) naturalJourney();
      length = next.mode === "walk" ? 64 : next.mode === "bike" ? 216 : 1500;
      journey.km = km = distanceKm;
      phase = (next.seed % 628) / 100;
      s = arrival = arrivalT = 0;
      closeArrival();
      led.color.setHex(0xff4432);
      refresh();
    },
    bindFuel(read) {
      ensure();
      fuelReading = read;
    },
    serviceAt(fraction) {
      ensure();
      if (job || journey.map === "alsace" || !(fraction > 0 && fraction < 1))
        throw RangeError("station");
      const pump = Math.round(length * fraction);
      if (journey.pump !== pump) {
        journey.pump = pump;
        resetRoad(true);
        clearSectors();
        refresh();
      }
    },
    driveToCheckpoint(fraction, seconds = 10) {
      if (!Number.isFinite(fraction) || fraction * length <= s || fraction > 1)
        throw RangeError("fraction");
      return run("driving", fraction * length, seconds);
    },
    setPace(value) {
      ensure();
      if (![1, 2, 5, 10].includes(value)) throw RangeError("pace");
      pace = value;
    },
    pause() {
      ensure();
      if (job) {
        cancelAnimationFrame(frame);
        state = "paused";
        last = null;
      }
    },
    resume() {
      ensure();
      if (state === "paused") {
        state = job.kind;
        frame = requestAnimationFrame(tick);
      }
    },
    skip() {
      ensure();
      finishJob();
    },
    setVehicle,
    // V7.7 : arrivée composée (ville du moteur urbain) : séquence de 5 s, nom de la ville dans l'interface.
    arrive(seconds) {
      if (s !== length) throw Error("Destination not reached");
      const cine = cinematic(), to = bio()?.to;
      const done = run("arriving", length, seconds ?? (cine ? ARRIVAL : 1.35));
      if (cine && to) {
        closeArrival();
        arrivalUI = arrivalOverlay(canvas, { name: to.name, local: to.local, flag: to.flag }, () => {
          if (job?.kind === "arriving") finishJob();
        });
      }
      return done.finally(closeArrival);
    },
    dispose() {
      if (state === "disposed") return;
      closeArrival();
      stop("disposed");
      resetRoad();
      releaseCity();
      v7?.dispose();
      slot.dispose();
      observer.disconnect();
      document.removeEventListener("visibilitychange", visible);
      const resources = new Set(sharedMaterials);
      for (const m of sharedMaterials) if (m.map) resources.add(m.map);
      sharedMaterials.clear();
      scene.traverse((o) => {
        if (o.isMesh || o.isLineSegments) {
          if (o.isInstancedMesh) resources.add(o);
          resources.add(o.geometry);
          resources.add(o.material);
          if (o.material.map) resources.add(o.material.map);
        }
      });
      resources.forEach((r) => r.dispose());
      fuelReading = null;
      variants.clear();
      signs.clear();
      sectors.length = 0;
      scene.clear();
      renderer.dispose();
      if (showroom) renderer.forceContextLoss();
    },
  };
}

// Constructeurs déjà embarqués, partagés avec le vol chargé à la demande.
export const airKit = {
 Scene:T.Scene,PerspectiveCamera:T.PerspectiveCamera,WebGLRenderer:T.WebGLRenderer,
 BufferGeometry:T.BufferGeometry,Float32BufferAttribute:T.Float32BufferAttribute,
 Mesh:T.Mesh,MeshStandardMaterial:T.MeshStandardMaterial,MeshBasicMaterial:T.MeshBasicMaterial,
 CanvasTexture:T.CanvasTexture,SRGBColorSpace:T.SRGBColorSpace,Color:T.Color,
 DoubleSide:T.DoubleSide,Group:T.Group,PlaneGeometry:T.PlaneGeometry,
 InstancedMesh:T.InstancedMesh,Matrix4:T.Matrix4,Fog:T.Fog,
 DirectionalLight:T.DirectionalLight,HemisphereLight:T.HemisphereLight,
 // V9.1 · immersion aérienne : terrain, aéroports, ciel et nuages.
 ShaderMaterial:T.ShaderMaterial,MeshLambertMaterial:T.MeshLambertMaterial,MeshPhongMaterial:T.MeshPhongMaterial,
 BufferAttribute:T.BufferAttribute,InstancedBufferAttribute:T.InstancedBufferAttribute,
 Vector3:T.Vector3,Quaternion:T.Quaternion,Euler:T.Euler,Matrix3:T.Matrix3,
 BoxGeometry:T.BoxGeometry,CylinderGeometry:T.CylinderGeometry,ConeGeometry:T.ConeGeometry,
 IcosahedronGeometry:T.IcosahedronGeometry,SphereGeometry:T.SphereGeometry,
 RepeatWrapping:T.RepeatWrapping,BackSide:T.BackSide,FogExp2:T.FogExp2,
 LineSegments:T.LineSegments,LineBasicMaterial:T.LineBasicMaterial,
 LinearMipmapLinearFilter:T.LinearMipmapLinearFilter
};
