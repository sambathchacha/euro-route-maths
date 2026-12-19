import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { buildShape, CELL_SLOTS, AO_METERS, footprint as fpPoints } from "./geometry.mjs";
import { TEMPLATES, MODEL_VARIANTS, identityFor, paramsFor } from "./catalog.mjs";

// Valeur pseudo-aléatoire stable dans [0, 1[ (nuances par immeuble).
function hash01(n) {
  let x = Math.imul(n | 0, 0x45d9f3b);
  x = Math.imul(x ^ (x >>> 16), 0x45d9f3b);
  return ((x ^ (x >>> 16)) >>> 0) / 4294967296;
}

/* V7.4 · bibliothèque urbaine modulaire (hors trajets : rien ici n'est branché sur le jeu).
 * createUrbanLibrary({ renderer, profile, baseURL }) → { ready, building(), instanced(), setNight(), setWet(), stats(), dispose() }
 * - Profils : low, high, ultra (mêmes noms et même logique que v7.js) ; paliers de texture ci-dessous.
 * - Chargement progressif : chaque texture s'affiche d'abord au palier 256/512, puis monte au palier du profil
 *   (même objet Texture, aucune recompilation) ; au plus 2 transferts décoratifs simultanés.
 * - Matériaux partagés : un matériau par groupe et par identité ; teintes, cellules d'atlas et réglages jour, nuit,
 *   pluie passent par des uniformes communs. Éclairage nocturne : émissif masqué (aucune lumière dynamique).
 * - LOD : 0 complet, 1 sans reliefs fins, 2 volumes ; distances relevées pour les grands bâtiments ; hystérésis 10 %.
 * - Libération : building.dispose() rend ses géométries (compteur de références) ; library.dispose() libère tout. */

// Paliers mesurés pour rester sous un tiers à la moitié du budget « textures résidentes » V7 (48 / 96 / 192 Mio),
// même quand les 12 gabarits et toutes leurs identités sont affichés ensemble (scène « gabarits »).
export const TIERS = {
  low: { surf: { diff: 256, orm: 256 }, atlas: { diff: 256, emi: 256 }, rail: 256, model: 256, lod: [0, 45, 140], shadows: false, aniso: 2 },
  high: { surf: { diff: 512, nor: 256, orm: 256 }, atlas: { diff: 512, nor: 256, orm: 256, emi: 256 }, rail: 512, model: 512, lod: [0, 70, 220], shadows: true, aniso: 4 },
  ultra: { surf: { diff: 512, nor: 512, orm: 256 }, atlas: { diff: "max", nor: 512, orm: 512, emi: 512 }, rail: 1024, model: 1024, lod: [0, 110, 320], shadows: true, aniso: 8 },
};
const FIRST = { surf: 256, atlas: 256, rail: 256 }; // premier affichage, puis montée au palier du profil
const SRGB = new Set(["diff"]);

// ------------------------------------------------------------------ choix des fichiers (fonctions pures, testées)
export const surfaceMeta = (manifest, id) => (id.startsWith("v7:") ? manifest.reuse[id.slice(3)] : manifest.surfaces[id]);
function surfacePath(manifest, id, size, map) {
  const s = surfaceMeta(manifest, id);
  if (!s) throw new Error("surface inconnue " + id);
  const sizes = s.sizes[map];
  if (!sizes) return null;
  const pick = sizes.includes(size) ? size : sizes.filter(x => x <= size).sort((a, b) => b - a)[0] ?? sizes[sizes.length - 1];
  return `${s.dir}/${pick}/${map}.webp`;
}
function atlasPath(manifest, id, map, size) {
  const sizes = (manifest.atlases[id].sizes[map] || []).slice().sort((x, y) => y - x);
  if (!sizes.length) return null;
  const s = size === "max" ? sizes[0] : sizes.find(x => x <= size) ?? sizes[sizes.length - 1];
  return `atlases/${id}/${map}_${s}.webp`;
}
/** Fichiers chargés pour une texture : palier de premier affichage puis palier du profil (sans doublon). */
export function textureSteps(manifest, profile, kind, id, map) {
  const tier = TIERS[profile] || TIERS.high;
  let steps;
  if (kind === "surface") {
    const target = tier.surf[map];
    if (!target) return [];
    steps = [surfacePath(manifest, id, Math.min(FIRST.surf, target), map), surfacePath(manifest, id, target, map)];
  } else {
    const rail = id === "balcony_railing";
    if (map === "emi" && !manifest.atlases[id].sizes.emi) return [];
    const target = rail ? (map === "diff" ? tier.rail : 0) : tier.atlas[map];
    if (!target) return [];
    const first = Math.min(rail ? FIRST.rail : FIRST.atlas, target === "max" ? 1e9 : target);
    steps = [atlasPath(manifest, id, map, first), atlasPath(manifest, id, map, target)];
  }
  return steps.filter((p, i) => p && steps.indexOf(p) === i && manifest.files[p]);
}
/** Fichiers et octets d'un jeu (surfaces, atlas, modèles) pour un profil : base des contrôles de budget. */
export function setFiles(manifest, profile, set = manifest.defaultSet) {
  const out = new Set();
  const maps = ["diff", "nor", "orm", "emi"];
  for (const id of set.surfaces || []) for (const m of maps) textureSteps(manifest, profile, "surface", id, m).forEach(f => out.add(f));
  for (const id of set.reuse || []) for (const m of maps) textureSteps(manifest, profile, "surface", "v7:" + id, m).forEach(f => out.add(f));
  for (const id of set.atlases || []) for (const m of maps) textureSteps(manifest, profile, "atlas", id, m).forEach(f => out.add(f));
  out.add(manifest.masks.ao_ground.file);
  for (const id of set.models || []) {
    const mdl = manifest.models[id], size = (TIERS[profile] || TIERS.high).model;
    mdl.lods.forEach(l => out.add(l.file));
    for (const [slot, tiers] of Object.entries(mdl.textures)) {
      const avail = Object.keys(tiers).map(Number).sort((a, b) => b - a);
      for (const want of [size, Math.max(256, size / 2)]) { // LOD0 au palier du profil, LOD1 un palier en dessous
        const s = avail.find(x => x <= want) ?? avail[avail.length - 1];
        out.add(`models/${id}/tex/${s}/${slot}.webp`);
      }
    }
  }
  const files = [...out];
  return { files, bytes: files.reduce((a, f) => a + (manifest.files[f]?.bytes || 0), 0) };
}

export async function createUrbanLibrary({ renderer, profile = "high", baseURL, cityBudget=false, fetchJSON } = {}) {
  const base = new URL(baseURL || "../library/v74/", typeof document !== "undefined" ? document.baseURI : "file:///");
  const manifest = fetchJSON ? await fetchJSON(new URL("manifest.json", base).href) : await (await fetch(new URL("manifest.json", base))).json();
  const tier = TIERS[profile] || TIERS.high;
  const shared = { uNight: { value: 0 }, uWet: { value: 0 }, uNightFill: { value: 0.55 } };
  const textures = new Map(); // url logique → { tex, bytes, size, users }
  const texRec = new Map(); // Texture → enregistrement (pour l'échange de palier)
  const materials = new Map();
  const geometries = new Map(); // clé de forme + LOD → { groups, refs }
  const models = new Map();
  const stats = { profile, bytes: 0, files: 0, upgrades: 0, pending: 0 };
  const queue = [];
  let active = 0, disposed = false;
  const MAX_ACTIVE = 2;

  // ------------------------------------------------------------------ fichiers et textures
  const fileInfo = rel => manifest.files[rel];
  function pump() {
    while (active < MAX_ACTIVE && queue.length && !disposed) {
      const job = queue.shift();
      active++;
      const img = new Image();
      img.decoding = "async";
      img.onload = () => { active--; stats.files++; stats.bytes += fileInfo(job.rel)?.bytes || 0; job.done(img); pump(); };
      img.onerror = () => { active--; job.fail?.(); pump(); };
      img.src = new URL(job.rel, base).href;
    }
  }
  function load(rel, priority) {
    return new Promise((done, fail) => { const j = { rel, done, fail }; priority ? queue.unshift(j) : queue.push(j); pump(); });
  }
  // Texture progressive : palier de départ puis palier du profil (même objet, aucune recompilation)
  // Route finale : teinte neutre provisoire (1 px) au lieu d'une texture vide, rendue noire jusqu'au
  // chargement (façades et sols noirs en entrée de ville). Remplacée comme un palier supérieur.
  const WAIT = { diff: [176, 176, 176], nor: [128, 128, 255], orm: [255, 230, 0], emi: [0, 0, 0] };
  function waiting(key) {
    const rgb = WAIT[key.slice(key.lastIndexOf(":") + 1)] || [255, 255, 255];
    if (typeof document === "undefined") return null;
    const c = document.createElement("canvas");
    c.width = c.height = 1;
    const g = c.getContext("2d");
    if (!g) return null;
    g.fillStyle = `rgb(${rgb})`;
    g.fillRect(0, 0, 1, 1);
    return c;
  }
  function texture(key, steps, opts) {
    if (textures.has(key)) return textures.get(key).tex;
    const tex = new T.Texture();
    const hold = waiting(key);
    if (hold) { tex.image = hold; tex.needsUpdate = true; }
    tex.colorSpace = opts.srgb ? T.SRGBColorSpace : T.NoColorSpace;
    tex.wrapS = tex.wrapT = opts.repeat ? T.RepeatWrapping : T.ClampToEdgeWrapping;
    tex.anisotropy = Math.min(tier.aniso, renderer?.capabilities?.getMaxAnisotropy?.() || 1);
    tex.generateMipmaps = true;
    tex.minFilter = T.LinearMipmapLinearFilter;
    const rec = { tex, steps: steps.filter((s, i) => s && steps.indexOf(s) === i && fileInfo(s)), size: null, bytes: 0 };
    textures.set(key, rec);
    texRec.set(tex, rec);
    stats.pending++;
    rec.users = [];
    (async () => {
      for (let i = 0; i < rec.steps.length; i++) {
        const img = await load(rec.steps[i], i === 0).catch(() => null);
        if (!img || disposed) break;
        if (i === 0 && !hold) rec.tex.image = img;
        else {
          // Palier supérieur : nouvel objet Texture (les textures WebGL2 sont immuables en taille), échangé dans
          // les matériaux qui l'utilisent, puis libération de l'ancien. Aucun programme n'est recompilé.
          const old = rec.tex, nt = old.clone();
          nt.source = new T.Source(img);
          for (const [m, k] of rec.users) if (m[k] === old) m[k] = nt;
          rec.tex = nt;
          texRec.delete(old); texRec.set(nt, rec);
          old.dispose();
          if (i) stats.upgrades++;
        }
        rec.tex.needsUpdate = true;
        rec.size = [img.width, img.height];
        rec.bytes = fileInfo(rec.steps[i]).bytes;
      }
      stats.pending--;
    })();
    return tex;
  }
  function surfaceTex(id, map) {
    const steps = textureSteps(manifest, profile, "surface", id, map);
    if(cityBudget && (profile!=="ultra" || map!=="diff"))steps.splice(1);
    return steps.length ? texture(`s:${id}:${map}`, steps, { srgb: SRGB.has(map), repeat: true }) : null;
  }
  const surfMeta = id => surfaceMeta(manifest, id);
  function atlasTex(id, map) {
    const steps = textureSteps(manifest, profile, "atlas", id, map);
    if(cityBudget && profile==="ultra" && map!=="diff")steps.splice(1);
    return steps.length ? texture(`a:${id}:${map}`, steps, { srgb: SRGB.has(map), repeat: false }) : null;
  }
  const aoTex = () => texture("mask:ao", [manifest.masks.ao_ground.file], { srgb: false, repeat: false });

  // ------------------------------------------------------------------ matériaux partagés
  function patch(m, { cells, wrap, tile, paint, meanLum, lit }) {
    m.defines = Object.assign(m.defines || {}, cells ? { URBAN_CELLS: "" } : {}, wrap ? { URBAN_WRAP: "" } : {}, paint ? { URBAN_PAINT: "" } : {}, lit ? { URBAN_LIT: "" } : {});
    const u = {
      uCells: { value: cells?.rects || [new T.Vector4(0, 0, 1, 1)] },
      uCellAspect: { value: cells?.aspects || [1] },
      uTileScale: { value: tile || new T.Vector2(1, 1) },
      uMeanLum: { value: meanLum || 0.5 },
      uAoDirect: { value: 0.45 },
    };
    m.userData.urban = u;
    const n = cells ? cells.rects.length : 1;
    m.onBeforeCompile = sh => {
      Object.assign(sh.uniforms, shared, u);
      sh.vertexShader = sh.vertexShader
        .replace("#include <common>", `#include <common>
attribute float aCell; attribute float aLit;
varying vec2 vLocalUv; varying vec4 vCellRect; varying float vLit; varying float vCellAspect;
uniform vec4 uCells[${n}]; uniform float uCellAspect[${n}];`)
        .replace("#include <uv_vertex>", `#include <uv_vertex>
vLocalUv = uv; vLit = aLit;
#ifdef URBAN_CELLS
  int ci = int(aCell + 0.5); vCellRect = uCells[ci]; vCellAspect = uCellAspect[ci];
#else
  vCellRect = vec4(0.0, 0.0, 1.0, 1.0); vCellAspect = 1.0;
#endif`);
      const remap = s => s.replace(/v(Map|NormalMap|RoughnessMap|MetalnessMap|EmissiveMap)Uv/g, "urbanUv");
      let fs = sh.fragmentShader;
      for (const c of ["map_fragment", "normal_fragment_begin", "normal_fragment_maps", "roughnessmap_fragment", "metalnessmap_fragment", "emissivemap_fragment"])
        fs = fs.replace(`#include <${c}>`, remap(T.ShaderChunk[c]));
      fs = fs.replace("#include <common>", `#include <common>
varying vec2 vLocalUv; varying vec4 vCellRect; varying float vLit; varying float vCellAspect;
uniform vec2 uTileScale; uniform float uMeanLum, uAoDirect, uNight, uWet, uNightFill;
vec2 urbanCoord() {
#ifdef URBAN_CELLS
  vec2 l = vLocalUv;
  #ifdef URBAN_WRAP
    l.x = fract(l.x * vCellAspect);
  #endif
  return vCellRect.xy + clamp(l, 0.002, 0.998) * vCellRect.zw;
#else
  return vLocalUv * uTileScale;
#endif
}`)
        .replace("void main() {", "void main() {\n\tvec2 urbanUv = urbanCoord();")
        .replace("#include <color_fragment>", `#include <color_fragment>
#if defined( URBAN_PAINT ) && defined( USE_MAP )
  { vec4 tc = texture2D( map, urbanUv ); diffuseColor.rgb = diffuse * clamp( dot( tc.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) / uMeanLum, 0.55, 1.45 ); }
  #ifdef USE_COLOR
    diffuseColor.rgb *= vColor.rgb; // teinte par sommet (lots fusionnés d'un secteur)
  #endif
#endif
#ifdef USE_AOMAP
  diffuseColor.rgb *= mix( 1.0, min( 1.0, texture2D( aoMap, vAoMapUv ).r * 1.25 ), uAoDirect );
#endif
  diffuseColor.rgb *= 1.0 - 0.25 * uWet;`)
        .replace("#include <roughnessmap_fragment>", "") // déjà développé plus haut : on ajoute la pluie après
        .replace("#include <metalnessmap_fragment>", "");
      fs = fs.replace(/(float metalnessFactor = metalness;[\s\S]*?#endif\s*)/, `$1\n\troughnessFactor = mix( roughnessFactor, 0.1, uWet * 0.8 );\n`);
      // V7.4.1 : la rampe ao_ground plafonne à 0,8 ; normalisée à 1 hors du pied de mur (plus de voile gris).
      fs = fs.replace("#include <aomap_fragment>", T.ShaderChunk.aomap_fragment.replace("texture2D( aoMap, vAoMapUv ).r", "min( 1.0, texture2D( aoMap, vAoMapUv ).r * 1.25 )"));
      fs = fs.replace("#include <emissivemap_fragment>", "");
      fs = fs.replace(/(vec3 totalEmissiveRadiance = emissive;)/, "$1");
      fs = fs.replace("#include <lights_physical_fragment>", `
#ifdef URBAN_LIT
  totalEmissiveRadiance *= uNight * step( 1.0 - uNightFill, vLit ) * ( 0.55 + 0.45 * fract( vLit * 17.0 ) );
#else
  totalEmissiveRadiance *= uNight;
#endif
#include <lights_physical_fragment>`);
      sh.fragmentShader = fs;
    };
    m.customProgramCacheKey = () => "urban:" + Object.keys(m.defines).sort().join(",") + ":" + n;
    return m;
  }
  function cellRects(spec, group) {
    const a = manifest.atlases[spec.atlas];
    const slots = CELL_SLOTS[group];
    const rects = [], aspects = [];
    slots.forEach((slot, i) => {
      const id = spec.cells[i] ?? spec.cells[0];
      const c = a.cells[id];
      if (!c) throw new Error(`cellule ${id} absente de ${spec.atlas}`);
      let [u0, v0, du, dv] = c.uv;
      const ca = c.h / c.w;
      if (!slot.wrap && slot.aspect) { // recadrage centré, proportions exactes, jamais d'étirement
        if (ca > slot.aspect) { const n = dv * slot.aspect / ca; v0 += (dv - n) / 2; dv = n; }
        else { const n = du * ca / slot.aspect; u0 += (du - n) / 2; du = n; }
      }
      rects.push(new T.Vector4(u0, v0, du, dv));
      aspects.push(ca);
    });
    return { rects, aspects };
  }
  function material(group, spec, vertexColors = false) {
    const key = group + ":" + JSON.stringify(spec) + (vertexColors ? ":vc" : "");
    if (materials.has(key)) return materials.get(key);
    let m;
    if (spec.atlas) {
      const wrap = !!CELL_SLOTS[group]?.[0]?.wrap, A = spec.atlas, meta = manifest.atlases[A];
      m = new T.MeshStandardMaterial({ map: atlasTex(A, "diff"), roughness: 1, metalness: 0.5 });
      if (A === "balcony_railing") Object.assign(m, { alphaTest: 0.5, side: T.DoubleSide, roughness: 0.5, metalness: meta.metal ?? 0.85 });
      else {
        const nor = atlasTex(A, "nor"), orm = atlasTex(A, "orm"), emi = meta.emissive ? atlasTex(A, "emi") : null;
        if (nor) { m.normalMap = nor; m.normalScale.set(0.8, 0.8); }
        if (orm) { m.roughnessMap = m.metalnessMap = orm; } else { m.roughness = 0.6; m.metalness = 0.1; }
        if (emi) { m.emissiveMap = emi; m.emissive.set(group === "CURTAIN" ? "#cfd9ea" : "#ffcf8f"); m.emissiveIntensity = group === "CURTAIN" ? 0.9 : 1.8; }
        if (group === "PLINTH") { m.aoMap = aoTex(); m.aoMap.channel = 1; m.aoMapIntensity = 0.5; m.color.setScalar(1.3); }
      }
      patch(m, { cells: cellRects(spec, group), wrap, lit: !["PLINTH", "RAIL"].includes(group) });
    } else if (spec.surface) {
      const s = surfMeta(spec.surface);
      // bardages et toitures métalliques peints : diélectriques (métal plafonné), sinon noirs sans reflet d'environnement
      m = new T.MeshStandardMaterial({ color: spec.tint || "#ffffff", map: surfaceTex(spec.surface, "diff"), roughness: 1, metalness: spec.metalness ?? (spec.paint ? 0.12 : 0.45) });
      const nor = surfaceTex(spec.surface, "nor"), orm = surfaceTex(spec.surface, "orm");
      if (nor) m.normalMap = nor;
      if (orm) m.roughnessMap = m.metalnessMap = orm; else { m.roughness = 0.85; m.metalness = 0; }
      if (spec.night) { m.emissiveMap = surfaceTex(spec.night, "diff"); m.emissive.set("#ffe2b0"); m.emissiveIntensity = 1.4; }
      m.aoMap = aoTex(); m.aoMap.channel = 1; m.aoMapIntensity = 0.8;
      patch(m, { tile: new T.Vector2(1 / s.tile, 1 / (s.tile * (s.aspect || 1))), paint: !!spec.paint, meanLum: s.meanLum });
    } else {
      m = new T.MeshStandardMaterial({ color: spec.color, roughness: spec.rough ?? 0.1, metalness: spec.metal ?? 0.3, emissive: new T.Color(spec.emissive || "#000000"), emissiveIntensity: 1.2 });
      patch(m, { lit: true });
    }
    m.vertexColors = vertexColors;
    m.name = "urban:" + key.slice(0, 80);
    for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap", "emissiveMap", "aoMap"]) {
      const r = m[k] && texRec.get(m[k]);
      if (r && !r.users.some(([mm, kk]) => mm === m && kk === k)) r.users.push([m, k]);
    }
    materials.set(key, m);
    return m;
  }

  // V7.4.1 · sols du moteur urbain (trottoirs, parvis) : surface PBR teintée par sommet, UV en mètres.
  function ground(surface, tint = "#ffffff") {
    const key = "GROUND:" + surface + ":" + tint;
    if (materials.has(key)) return materials.get(key);
    const s = surfMeta(surface);
    const m = new T.MeshStandardMaterial({ color: tint, map: surfaceTex(surface, "diff"), roughness: 1, metalness: 0, vertexColors: true });
    const nor = surfaceTex(surface, "nor"), orm = surfaceTex(surface, "orm");
    if (nor) { m.normalMap = nor; m.normalScale.set(0.7, 0.7); }
    if (orm) m.roughnessMap = orm; else m.roughness = 0.9;
    patch(m, { tile: new T.Vector2(1 / s.tile, 1 / (s.tile * (s.aspect || 1))), paint: true, meanLum: s.meanLum });
    m.name = "urban:" + key;
    for (const k of ["map", "normalMap", "roughnessMap"]) {
      const r = m[k] && texRec.get(m[k]);
      if (r && !r.users.some(([mm, kk]) => mm === m && kk === k)) r.users.push([m, k]);
    }
    materials.set(key, m);
    return m;
  }

  // ------------------------------------------------------------------ géométrie partagée
  function shapeGeometry(shapeKey, shape, lod) {
    const key = shapeKey + "@" + lod;
    let rec = geometries.get(key);
    if (!rec) { rec = { res: buildShape(shape, lod), refs: 0 }; geometries.set(key, rec); }
    rec.refs++;
    return { rec, key };
  }
  function release(key) {
    const rec = geometries.get(key);
    if (!rec || --rec.refs > 0) return;
    for (const g of Object.values(rec.res.groups)) g.dispose();
    geometries.delete(key);
  }

  // ------------------------------------------------------------------ modèles hybrides (GLB optimisés)
  const gltf = new GLTFLoader(new T.LoadingManager());
  const remapModel = u => {
    if (profile === "low") return u.replace("/tex/512/", "/tex/256/");
    if (profile === "ultra") return /\/orm_/.test(u) ? u.replace("/tex/256/", "/tex/512/") : u.replace("/tex/512/", "/tex/1024/").replace("/tex/256/", "/tex/512/");
    return u;
  };
  gltf.manager.setURLModifier(u => remapModel(u));
  async function model(id) {
    if (models.has(id)) return models.get(id);
    const meta = manifest.models[id];
    const p = Promise.all(meta.lods.map(async l => {
      const g = await gltf.loadAsync(new URL(l.file, base).href);
      stats.files++; stats.bytes += l.bytes;
      g.scene.traverse(o => {
        if (!o.isMesh) return;
        const pos = o.geometry.attributes.position, uv1 = new Float32Array(pos.count * 2);
        for (let i = 0; i < pos.count; i++) uv1[2 * i + 1] = pos.getY(i) / AO_METERS; // rampe d'occlusion universelle
        o.geometry.setAttribute("uv1", new T.BufferAttribute(uv1, 2));
      });
      return g.scene;
    }));
    p.catch(()=>models.delete(id));
    models.set(id, p);
    return p;
  }

  // ------------------------------------------------------------------ bâtiments
  function lodDistances(radius) {
    const [, a, b] = tier.lod;
    return [0, a + radius * 1.2, b + radius * 3];
  }
  function meshesFor(res, ident, lod) {
    const grp = new T.Group();
    for (const [g, geo] of Object.entries(res.groups)) {
      const spec = ident[g];
      if (!spec) continue;
      const mesh = new T.Mesh(geo, material(g, spec));
      mesh.userData.group = g;
      mesh.castShadow = tier.shadows && lod < 2 && !["RAIL", "WIN", "SHOP", "CURTAIN", "ENTRY", "DOCK", "PLINTH"].includes(g);
      mesh.receiveShadow = tier.shadows && lod < 2;
      mesh.matrixAutoUpdate = false;
      grp.add(mesh);
    }
    return grp;
  }

  /** building({ template, style, seed, params, identity, variant }) → Building */
  function building(cfg) {
    const template = cfg.variant ? MODEL_VARIANTS[cfg.variant].template : cfg.template;
    const t = TEMPLATES[template];
    if (!t) throw new Error("gabarit inconnu " + template);
    const params = paramsFor(template, cfg.seed ?? 1, cfg.params);
    const variant = cfg.variant && MODEL_VARIANTS[cfg.variant];
    if (variant?.bays) Object.assign(params, { floors: 3 });
    let shape = t.shape(params);
    if (variant?.bays) shape = Object.assign({}, shape, { groundH: 3.0, floorH: 2.68, roles: ["blind", "corner", "blind", "back", "blind"], bands: [], roof: { type: "flat", parapet: 0.3 } });
    const shapeKey = template + ":" + JSON.stringify(params) + (variant?.bays ? ":bays" : "");
    let ident = identityFor(cfg.style || "base", template, cfg.seed ?? 1, { identity: cfg.identity, recolor: cfg.recolor });
    if (variant?.bays) ident = { ...ident, WALL: { surface: "Bricks051", tint: "#a8553f", paint: true } };
    const root = new T.LOD();
    root.name = cfg.name || `${template}${cfg.variant ? "/" + cfg.variant : ""}#${cfg.seed ?? 1}`;
    const keys = [];
    const levels = [];
    let radius = 10;
    if (!variant || variant.bays) {
      for (let l = 0; l < 3; l++) {
        const { rec, key } = shapeGeometry(shapeKey, shape, l);
        keys.push(key);
        const g = meshesFor(rec.res, ident, l);
        levels.push(g);
        if (l === 0) {
          const box = new T.Box3();
          for (const geo of Object.values(rec.res.groups)) box.union(geo.boundingBox);
          radius = box.getBoundingSphere(new T.Sphere()).radius;
        }
      }
    }
    const b = { object: root, template, params, identity: ident, shapeKey, ready: Promise.resolve(), radius };
    if (variant) {
      // modèle optimisé (LOD0/LOD1 de la bibliothèque) + LOD2 volumique généré depuis l'emprise
      b.ready = model(variant.model).then(scenes => {
        if (disposed || b.disposed) return;
        const meta = manifest.models[variant.model];
        const own = scenes.map(s => s.clone());
        for (const sc of own) sc.traverse(o => {
          if (!o.isMesh) return;
          if (o.material.name === "urban:wall") o.material = material("WALL", ident.WALL);
          else if (o.material.name === "urban:glass") o.material = material("GLASS", ident.GLASS);
          o.castShadow = tier.shadows; o.receiveShadow = tier.shadows;
        });
        if (variant.bays) {
          // travées brique posées sur les façades rue (arêtes 0 et 2 du volume H3), échelle X ajustée ≤ 10 %
          const E = fpPoints(shape.footprint), bw = meta.lods[0].size[0];
          for (let l = 0; l < 2; l++) for (const ei of [0, 2]) {
            const A = E[ei], B = E[(ei + 1) % E.length], L = Math.hypot(B[0] - A[0], B[1] - A[1]);
            const n = Math.max(1, Math.round(L / bw)), sx = L / (n * bw), ang = Math.atan2(-(B[1] - A[1]), B[0] - A[0]);
            for (let k = 0; k < n; k++) {
              const s = (k + 0.5) * L / n, o = own[Math.min(l, own.length - 1)].clone();
              o.scale.set(sx, 1, 1);
              o.rotation.y = ang;
              const out = meta.lods[0].size[2] / 2; // dos de la travée posé sur le mur, fenêtres en retrait visibles
              o.position.set(A[0] + (B[0] - A[0]) * s / L + Math.sin(ang) * out, 0, A[1] + (B[1] - A[1]) * s / L + Math.cos(ang) * out);
              levels[l].add(o);
            }
          }
        } else {
          const size = meta.lods[0].size;
          const box = buildShape({ footprint: { w: size[0], d: size[2] }, floors: 1, groundH: size[1] * 0.92, roof: { type: "flat", parapet: 0 } }, 2);
          const far = meshesFor(box, ident, 2);
          b.ownGeometries = Object.values(box.groups); // volume propre à ce bâtiment : libéré avec lui
          levels.push(own[0], own[1] || own[0].clone(), far); // sans LOD1 d'auteur : clone (géométrie partagée), jamais le même objet deux fois
          radius = Math.hypot(size[0], size[1], size[2]) / 2;
          b.radius = radius;
          addLevels();
        }
      });
    }
    function addLevels() {
      const d = lodDistances(b.radius);
      levels.forEach((g, i) => root.addLevel(g, d[i], 0.1));
    }
    if (!variant || variant.bays) addLevels();
    b.levels = levels;
    /** Change l'identité (matériaux, teintes, cellules) sans reconstruire la géométrie. */
    b.setIdentity = (style, over) => {
      const ni = typeof style === "object" ? style : identityFor(style, template, cfg.seed ?? 1, over || {});
      b.identity = ni;
      root.traverse(o => { if (o.isMesh && o.userData.group && ni[o.userData.group]) o.material = material(o.userData.group, ni[o.userData.group]); });
    };
    b.dispose = () => {
      if (b.disposed) return;
      b.disposed = true;
      root.removeFromParent();
      keys.forEach(release);
      b.ownGeometries?.forEach(g => g.dispose());
    };
    b.triangles = lod => {
      let n = 0;
      levels[lod]?.traverse(o => { if (o.isMesh) n += (o.geometry.index ? o.geometry.index.count : o.geometry.attributes.position.count) / 3; });
      return n;
    };
    return b;
  }

  /** Instances d'un même bâtiment (forme + identité) : un InstancedMesh par groupe et par LOD, tri par distance. */
  function instanced(cfg, transforms) {
    const proto = building(cfg);
    const root = new T.Group();
    root.name = "instanced:" + proto.object.name;
    const levels = proto.levels.map(g => g.children.map(m => {
      const im = new T.InstancedMesh(m.geometry, m.material, transforms.length);
      im.castShadow = m.castShadow; im.receiveShadow = m.receiveShadow;
      im.count = 0; im.frustumCulled = false;
      im.userData.group = m.userData.group;
      root.add(im);
      return im;
    }));
    const mats = transforms.map(t => (t.isMatrix4 ? t : new T.Matrix4().compose(new T.Vector3(t.x, 0, t.z), new T.Quaternion().setFromAxisAngle(new T.Vector3(0, 1, 0), t.ry || 0), new T.Vector3(1, 1, 1))));
    const pos = mats.map(m => new T.Vector3().setFromMatrixPosition(m));
    const d = lodDistances(proto.radius);
    const cur = new Int8Array(mats.length).fill(-1), v = new T.Vector3();
    const set = {
      object: root, count: mats.length, proto,
      update(camera) {
        camera.getWorldPosition(v);
        const counts = levels.map(() => 0);
        for (let i = 0; i < mats.length; i++) {
          const dist = v.distanceTo(pos[i].clone().applyMatrix4(root.matrixWorld));
          let l = d[2] <= dist ? 2 : d[1] <= dist ? 1 : 0;
          if (cur[i] >= 0 && l !== cur[i] && Math.abs(dist - d[Math.max(l, cur[i])]) < d[Math.max(l, cur[i])] * 0.1) l = cur[i]; // hystérésis
          cur[i] = l;
          for (const im of levels[l]) im.setMatrixAt(counts[l], mats[i]);
          counts[l]++;
        }
        levels.forEach((ims, l) => ims.forEach(im => { im.count = counts[l]; im.instanceMatrix.needsUpdate = true; }));
      },
      setIdentity: (style, over) => { proto.setIdentity(style, over); levels.forEach((ims, l) => ims.forEach((im, k) => (im.material = proto.levels[l].children[k].material))); },
      dispose() { root.removeFromParent(); levels.flat().forEach(im => im.dispose()); proto.dispose(); },
    };
    return set;
  }

  function gpuEstimate() {
    let tex = 0, geo = 0;
    for (const r of textures.values()) if (r.size) tex += r.size[0] * r.size[1] * 4 * (4 / 3);
    for (const r of geometries.values()) for (const g of Object.values(r.res.groups)) {
      for (const a of Object.values(g.attributes)) geo += a.array.byteLength;
      geo += g.index.array.byteLength;
    }
    return { textures: tex, geometry: geo, total: tex + geo };
  }

  /** Fusion d'un secteur : un maillage par matériau partagé pour tous les lots (teintes par sommet).
   *  entries : [{ template, style, seed, params, identity, tint, matrix }] ; lod 0, 1 ou 2. Synchrone. */
  // Jupe d'ombre : anneau de 1,6 m autour du pied, opaque au mur et nulle au bord (couleur RGBA par sommet).
  let skirtMat = null;
  function skirtMaterial() {
    return (skirtMat ||= Object.assign(new T.MeshBasicMaterial({ color: 0x000000, transparent: true, vertexColors: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), { name: "urban:skirt" }));
  }
  function skirt(box, matrix) {
    const x0 = box.min.x, x1 = box.max.x, z0 = box.min.z, z1 = box.max.z, o = 1.6, y = 0.14;
    const inner = [[x0, z0], [x1, z0], [x1, z1], [x0, z1]], outer = [[x0 - o, z0 - o], [x1 + o, z0 - o], [x1 + o, z1 + o], [x0 - o, z1 + o]];
    const pos = [], col = [], idx = [];
    for (let i = 0; i < 4; i++) {
      pos.push(inner[i][0], y, inner[i][1], outer[i][0], y, outer[i][1]);
      col.push(0, 0, 0, 0.42, 0, 0, 0, 0);
    }
    for (let i = 0; i < 4; i++) {
      const a = i * 2, b = ((i + 1) % 4) * 2;
      idx.push(a, b, a + 1, b, b + 1, a + 1);
    }
    const g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
    g.setAttribute("color", new T.Float32BufferAttribute(col, 4));
    g.setIndex(idx);
    g.applyMatrix4(matrix);
    return g;
  }

  function batch(entries, lod) {
    const parts = new Map(), white = new T.Color(1, 1, 1), c = new T.Color();
    const skirts = [];
    let tris = 0;
    for (const e of entries) {
      const t = TEMPLATES[e.template];
      if (!t) throw new Error("gabarit inconnu " + e.template);
      const res = buildShape(t.shape(paramsFor(e.template, e.seed ?? 1, e.params)), lod);
      const ident = identityFor(e.style || "base", e.template, e.seed ?? 1, { identity: e.identity, recolor: false });
      // V7.4.1 : chaque immeuble garde sa nuance (±7 %) et un léger encrassement au pied des murs.
      const jitter = 0.93 + 0.14 * hash01((e.seed ?? 1) * 31 + 7);
      const foot = new T.Box3();
      for (const geo of Object.values(res.groups)) { geo.computeBoundingBox(); foot.union(geo.boundingBox); }
      if (lod < 2 && profile !== "low" && !foot.isEmpty()) skirts.push(skirt(foot, e.matrix));
      for (const [g, geo] of Object.entries(res.groups)) {
        let spec = ident[g];
        if (!spec) { geo.dispose(); continue; }
        const vc = !!spec.surface;
        if (vc) {
          c.copy(spec.tint ? new T.Color(spec.tint) : white);
          if (g === "WALL" && e.tint != null && spec.paint) c.set(e.tint);
          spec = { ...spec, tint: "#ffffff" };
          const n = geo.attributes.position.count, col = new Float32Array(n * 3), pos = geo.attributes.position;
          const walls = g === "WALL" || g === "WALL2";
          for (let i = 0; i < n; i++) {
            const k = jitter * (walls ? 0.86 + 0.14 * Math.min(1, Math.max(0, pos.getY(i) / 3.5)) : 1);
            col.set([c.r * k, c.g * k, c.b * k], i * 3);
          }
          geo.setAttribute("color", new T.BufferAttribute(col, 3));
        }
        geo.applyMatrix4(e.matrix);
        const key = g + ":" + JSON.stringify(spec);
        if (!parts.has(key)) parts.set(key, { group: g, material: material(g, spec, vc), geos: [] });
        parts.get(key).geos.push(geo);
      }
    }
    const root = new T.Group();
    root.name = "urban:secteur";
    if (skirts.length) {
      // Ombre de contact au sol autour des emprises (une passe par secteur, sans écriture de profondeur).
      const g = mergeGeometries(skirts, false);
      skirts.forEach(x => x.dispose());
      g.computeBoundingSphere();
      const mesh = new T.Mesh(g, skirtMaterial());
      mesh.renderOrder = 1;
      mesh.userData.group = "SKIRT";
      mesh.matrixAutoUpdate = false;
      root.add(mesh);
    }
    for (const { group, material: m, geos } of parts.values()) {
      const geo = geos.length === 1 ? geos[0] : mergeGeometries(geos, false);
      if (geos.length > 1) geos.forEach(x => x.dispose());
      geo.computeBoundingSphere();
      tris += geo.index.count / 3;
      const mesh = new T.Mesh(geo, m);
      mesh.userData.group = group;
      mesh.castShadow = tier.shadows && lod < 2 && !["RAIL", "WIN", "SHOP", "CURTAIN", "ENTRY", "DOCK", "PLINTH", "GLASS"].includes(group);
      mesh.receiveShadow = tier.shadows && lod < 2;
      mesh.matrixAutoUpdate = false;
      root.add(mesh);
    }
    let released = false;
    return {
      root, triangles: tris, calls: root.children.length,
      release() {
        if (released) return;
        released = true;
        root.removeFromParent();
        for (const m of root.children) m.geometry?.dispose();
      },
    };
  }

  return {
    manifest, profile, tier, shared, building, instanced, model, batch, ground,
    setNight(v) { shared.uNight.value = v; },
    setWet(v) { shared.uWet.value = v; },
    setNightFill(v) { shared.uNightFill.value = v; },
    busy: () => stats.pending>0,
    whenIdle: () => new Promise(r => { const t = () => (stats.pending === 0 && !queue.length && !active ? r() : setTimeout(t, 50)); t(); }),
    stats: () => ({ ...stats, textures: textures.size, materials: materials.size, geometries: geometries.size, gpu: gpuEstimate() }),
    dispose() {
      disposed = true;
      for(const task of queue.splice(0))task.fail();
      for (const r of textures.values()) r.tex.dispose();
      for (const m of materials.values()) m.dispose();
      skirtMat?.dispose();
      for (const r of geometries.values()) for (const g of Object.values(r.res.groups)) g.dispose();
      for (const p of models.values()) p.then(sc => sc.forEach(s => s.traverse(o => { if (o.isMesh) { o.geometry.dispose(); [].concat(o.material).forEach(m => { for (const k in m) if (m[k]?.isTexture) m[k].dispose(); m.dispose(); }); } })));
      textures.clear(); texRec.clear(); materials.clear(); geometries.clear(); models.clear();
    },
  };
}

export { TEMPLATES, MODEL_VARIANTS } from "./catalog.mjs";
export { STYLES, identityFor, paramsFor } from "./catalog.mjs";
