import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import regionalManifest from "./library/v77/manifest.json" with { type: "json" };
import { createAtmosphere } from "./atmosphere/index.mjs";
import { createRoad } from "./road-realism/index.mjs";
import { afterDecor } from "./nordic.js";

/* V7.0, phase 2 : décor « immersion totale » du trajet pilote Stockholm–Oslo, dans les deux sens.
 * Ressources de la bibliothèque optimisée (travel-world/library/v7, voir son README et manifest.json).
 * - Purement visuel : aucune donnée de progression, de sauvegarde ou de question ne passe par ce module.
 * - Repli : tant que les ressources ne sont pas prêtes, ou si une seule échoue, le décor V6 reste affiché tel quel.
 *   `?v7=off` dans l'URL garde exactement le rendu V6 (comparaison, diagnostic).
 * - Profils : faible, élevé, ultra. Automatique : faible si 4 cœurs ou moins ou ≤ 4 Go annoncés, sinon élevé.
 *   L'ultra ne s'active que par `?v7=ultra` ou par le choix « Ultra » des Paramètres (V7.3.1, mémorisé localement).
 * - LOD par taille projetée à l'écran, hystérésis de 15 % : maillage > 100 px, plans croisés 25–100 px, imposteur
 *   en dessous. Pas de maillage d'arbre en profil faible, ni quand le moteur a réduit sa résolution (quality < 0,7). */
const base = new URL(
  "../library/v7/",
  document.currentScript?.src || document.baseURI,
);
const PROFILES = ["low", "high", "ultra"];
// V7.3.1 : choix du joueur dans Paramètres (« auto », « low », « high », « ultra »), hors sauvegarde de partie.
// L'adresse (`?v7=`) reste prioritaire pour les essais et les comparaisons.
export const GRAPHICS_KEY = "euroRouteMaths.graphics";
export function graphicsChoice() {
  try {
    const v = localStorage.getItem(GRAPHICS_KEY);
    return PROFILES.includes(v) ? v : "auto";
  } catch {
    return "auto";
  }
}
export function v7Profile() {
  const q = new URLSearchParams(location.search).get("v7");
  if (q === "off" || q === "0") return null;
  if (PROFILES.includes(q)) return q;
  const chosen = graphicsChoice();
  if (chosen !== "auto") return chosen;
  return autoProfile();
}
export function autoProfile() {
  const cores = navigator.hardwareConcurrency || 4,
    mem = navigator.deviceMemory;
  return cores <= 4 || (mem && mem <= 4) ? "low" : "high";
}

// Essences : hauteur du modèle (m) et imposteur (manifest.json, cellules 4×2, élévation 10°).
const TREES = {
  pine: { glb: "pine_tree_01/pine_tree_01_a", h: 20.35, imp: { file: "pine_tree_01_a", w: 9.109, h: 21.371, cy: 10.097 } },
  fir: { glb: "fir_sapling_medium/fir_sapling_medium_a", h: 8.82, imp: { file: "fir_sapling_medium_a", w: 5.548, h: 9.262, cy: 4.327 } },
  leaf: { glb: "tree_small_02/tree_small_02", h: 4.55, imp: { file: "tree_small_02", w: 5.936, h: 4.783, cy: 2.253 } },
};
const SILHOUETTES = { leaf: "leaf", olive: "leaf", poplar: "leaf", fir: "fir", cypress: "fir", stonepine: "pine" };
/* V7.7 · arbres régionaux (library/v77, 7 variantes × 3 LOD) : chargés à la demande, essence par essence, dès qu'un
 * trajet en plante (jamais les 21 fichiers d'avance). Niveaux selon le profil : faible = plans croisés (LOD2) ;
 * élevé = LOD1 de près, LOD2 au-delà ; ultra = LOD0, LOD1, LOD2. Une variante par essence et par trajet (tirée de la
 * graine du trajet : la variété vient d'un trajet à l'autre). Tant qu'une essence n'est pas prête (ou en cas d'échec,
 * ou avec `?v77=off`), la silhouette V7 ci-dessus la remplace. */
export const REGIONAL = {
  stonepine: ["umbrella_pine"],
  cypress: ["slender_cypress", "provence_cypress"],
  /* Oliviers (olive_ancient, olive_twisted) écartés à l'intégration : tronc conique démesuré et feuillage en éclats,
   * noirs la nuit (imposteur LOD2 : RVB moyen 37/44/30). Les fichiers restent dans la bibliothèque ; la silhouette
   * V7 de l'olivier reste en place, sans téléchargement. */
  palm: ["date_palm_a", "date_palm_b"],
};
export const REGIONAL_LEVELS = { low: [[2, 0]], high: [[1, 55], [2, 0]], ultra: [[0, 130], [1, 40], [2, 0]] };
export const regionalVariant = (kind, seed = 0) => REGIONAL[kind][Math.abs(seed | 0) % REGIONAL[kind].length];
export function regionalPlan(profile, kinds, seed = 0) {
  const files = [];
  for (const kind of kinds)
    if (REGIONAL[kind]) for (const [lod] of REGIONAL_LEVELS[profile]) files.push(regionalManifest.trees[regionalVariant(kind, seed)].levels[lod].file);
  return files;
}
// Objets : taille de référence pour la mesure en pixels, imposteur (rayon, centre) et seuils propres.
const PROPS = {
  boulder: { id: "boulder_01", size: 1.8, lods: [100, 25], imp: { r: 1.126, c: [-0.119, 0.43, -0.034] } },
  cliff: { id: "rock_face_01", size: 4.9, lods: [150, 50, 15], imp: null },
  fern: { id: "fern_02", size: 0.9, lods: [80, 15], imp: null, variants: ["fern_02_a", "fern_02_b", "fern_02_c", "fern_02_d"] },
};
// Surfaces (taille [couleur, normale, ORM] par profil ; 0 = carte non chargée). Familles retenues en jeu :
// Grass004 et Gravel018 (ambientCG) plutôt que grass_ground (herbe sèche) et gravel_road (terre rouge), hors teinte
// d'une prairie et d'un accotement scandinaves ; mossy_rock pour la roche. Lot route/sol/roche ≤ 1,5 Mio en élevé.
const SURFACES = {
  Grass004: { low: [512, 0, 0], high: [1024, 512, 0], ultra: [1024, 1024, 0], tile: 3.2, relief: 0.9 },
  mossy_rock: { low: [256, 256, 0], high: [512, 512, 256], ultra: [1024, 512, 512], tile: 3 },
};
// Les GLB référencent le palier « élevé » (LOD0) ou « faible » (LOD suivants) ; l'ultra relève certaines cartes.
const ULTRA = [
  [/_cards_diff_512\.webp$/, "_cards_diff_1024.webp"],
  [/_cards_nor_256\.webp$/, "_cards_nor_512.webp"],
  [/_cross_diff_256\.webp$/, "_cross_diff_512.webp"],
  [/_cross_nor_128\.webp$/, "_cross_nor_256.webp"],
  [/tex\/(pine_tree_01|fir_sapling_medium|tree_small_02)\/256\//, "tex/$1/512/"],
  [/tex\/(boulder_01|rock_face_01)\/512\/(diff|nor)\.webp$/, "tex/$1/1024/$2.webp"],
  [/tex\/(boulder_01|rock_face_01|fern_02)\/256\/orm\.webp$/, "tex/$1/512/orm.webp"],
];

export function createV7({ renderer, scene, camera, profile, sky, ambient, sun, cityBudget=false }) {
  const manager = new T.LoadingManager();
  if (profile === "ultra" && !cityBudget)
    manager.setURLModifier((u) => ULTRA.reduce((a, [re, to]) => a.replace(re, to), u));
  const gltf = new GLTFLoader(manager),
    images = new T.TextureLoader(manager);
  // Les GLB de plusieurs LOD référencent parfois exactement la même image.
  // Cache local au monde. Les clones partagent Source (et donc le stockage WebGL).
  // Reserve GPU space for the city without changing road or vehicle detail.
  // Resize the shared Source only once, before GLTFLoader starts cloning it.
  function fitSource(texture){
    if(!cityBudget)return texture;
    const max={low:256,high:256,ultra:384}[profile], im=texture.image;
    const ratio=max/Math.max(im.width,im.height);
    if(ratio>=1)return texture;
    const canvas=document.createElement("canvas");
    canvas.width=Math.round(im.width*ratio);canvas.height=Math.round(im.height*ratio);
    canvas.getContext("2d").drawImage(im,0,0,canvas.width,canvas.height);
    texture.image=canvas;
    return texture;
  }
  const sources = new Map();
  manager.addHandler(/\.webp$/i, {
    load(url, done, progress, fail) {
      const key = manager.resolveURL(new URL(url,base).href);
      if (!sources.has(key)) sources.set(key,images.loadAsync(url).then(fitSource));
      sources.get(key).then(t => done(t.clone()), fail);
    },
  });
  const owned = { textures: new Set(), materials: new Set(), geometries: new Set(), meshes: [] };
  const stats = { profile, ready: false, failed: null, bytes: 0, files: 0, gpuTextures: 0, instances: {}, frame: [] };
  let atmosphere = null,
    ready = false,
    disposed = false,
    onReady = null,
    started = false,
    active = false;
  const assets = {}; // nom → { levels:[{px, parts:[{mesh, local}]}], imp, list:[] }
  // V7.3 : brouillard de la végétation teinté vers les crêtes du ciel (plus d'arbres blancs à l'horizon) et
  // luminosité commune des imposteurs. Inactif (0) hors paysage V7.3 : rendu V7.2 identique.
  const veil = { on: { value: 0 }, color: { value: new T.Color(1, 1, 1) }, sat: { value: 1 }, cap: { value: 1 } };
  let scenery = null;
  function veiled(m) {
    const before = m.onBeforeCompile;
    m.onBeforeCompile = (sh, r) => {
      before?.call(m, sh, r);
      sh.uniforms.v7VeilOn = veil.on;
      sh.uniforms.v7Veil = veil.color;
      sh.uniforms.v7Sat = veil.sat;
      sh.uniforms.v7FogCap = veil.cap;
      sh.fragmentShader = "uniform float v7VeilOn, v7Sat, v7FogCap;\nuniform vec3 v7Veil;\n" + sh.fragmentShader.replace(
        "#include <fog_fragment>",
        `#ifdef USE_FOG
          #ifdef FOG_EXP2
            float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
          #else
            float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
          #endif
          // V7.3.1 : feuillage un peu désaturé, brouillard plus progressif mais complet à la limite (sat = 1, exposant 1
          // hors paysage : V7.2 identique).
          gl_FragColor.rgb = mix( vec3( dot( gl_FragColor.rgb, vec3( 0.2126, 0.7152, 0.0722 ) ) ), gl_FragColor.rgb, v7Sat );
          gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor * mix( vec3( 1.0 ), v7Veil, v7VeilOn ), pow( fogFactor, v7FogCap ) );
        #endif`,
      );
    };
    const key = m.customProgramCacheKey?.call(m);
    m.customProgramCacheKey = () => (key ?? "") + "-veil";
  }

  // Matériaux : faible → Lambert (moins coûteux), sinon Standard avec environnement HDRI atténué.
  // Les niveaux éloignés (far) passent aussi en Lambert hors ultra : le PBR n'y est pas perceptible.
  const adapted = new Map();
  function adapt(src, far) {
    if (adapted.has(src)) return adapted.get(src);
    let m = src;
    if ((profile === "low" || (far && profile !== "ultra")) && m.isMeshStandardMaterial) {
      const l = new T.MeshLambertMaterial({
        map: m.map,
        normalMap: m.normalMap,
        alphaTest: m.alphaTest,
        side: m.side,
        color: m.color,
        vertexColors: m.vertexColors,
      });
      owned.materials.add(l);
      m.dispose();
      m = l;
    }
    m.fog = true;
    // Feuillage découpé : seuil abaissé, sinon les mipmaps érodent la couronne au loin (forêt clairsemée).
    if (m.alphaTest > 0) {
      m.alphaTest = 0.22;
      m.color.multiplyScalar(1.34);
      m.toneMapped = false;
      veiled(m);
    }
    if (m.map) m.map.anisotropy = profile === "low" ? 2 : 4;
    owned.materials.add(m);
    for (const k of ["map", "normalMap", "roughnessMap", "metalnessMap", "aoMap"]) if (m[k]) owned.textures.add(m[k]);
    adapted.set(src, m);
    return m;
  }
  function instanced(geometry, material, cap) {
    const im = new T.InstancedMesh(geometry, material, cap);
    im.count = 0;
    im.frustumCulled = false;
    im.instanceMatrix.setUsage(T.DynamicDrawUsage);
    scene.add(im);
    owned.meshes.push(im);
    return im;
  }
  // Un niveau de détail = liste de (géométrie, matériau, matrice locale) extraite d'un GLB, filtrée par variante.
  function partsOf(root, variant, far = false) {
    const parts = [];
    if (disposed) return parts;
    root.updateMatrixWorld(true);
    root.traverse((o) => {
      if (!o.isMesh) return;
      if (variant) {
        let n = o, hit = false;
        while (n) (hit ||= n.name === variant), (n = n.parent);
        if (!hit) return;
      }
      owned.geometries.add(o.geometry);
      parts.push({ geometry: o.geometry, material: adapt(o.material, far), local: o.matrixWorld.clone() });
    });
    return parts;
  }
  function addAsset(name, levels, imp = null) {
    if (disposed) return;
    const a = { name, levels: levels.map((l) => ({ px: l.px, parts: l.parts.map((p) => ({ ...p, mesh: instanced(p.geometry, p.material, 64) })) })), imp, list: [] };
    if (imp) {
      const g = new T.PlaneGeometry(1, 1);
      g.setAttribute("cell", new T.InstancedBufferAttribute(new Float32Array(64), 1).setUsage(T.DynamicDrawUsage));
      owned.geometries.add(g);
      imp.mesh = instanced(g, imp.material, 64);
    }
    assets[name] = a;
    stats.instances[name] = [0, 0, 0, 0];
  }
  function impostorMaterial(map) {
    owned.textures.add(map);
    const m = new T.MeshBasicMaterial({ map, toneMapped:false, alphaTest: 0.3, side: T.DoubleSide });
    m.onBeforeCompile = (sh) => {
      sh.vertexShader = "attribute float cell;\n" + sh.vertexShader.replace(
        "#include <uv_vertex>",
        "#include <uv_vertex>\n vMapUv = vec2((mod(cell, 4.0) + vMapUv.x) / 4.0, 1.0 - (floor(cell / 4.0) + 1.0 - vMapUv.y) / 2.0);",
      );
    };
    m.customProgramCacheKey = () => "v7-impostor";
    veiled(m);
    owned.materials.add(m);
    return m;
  }
  const fetchTexture = (url, color = true) =>
    new Promise((done, fail) =>
      images.load(new URL(url, base).href, (t) => {
        if (disposed) { t.dispose(); fail(new Error("disposed")); return; }
        if (color) t.colorSpace = T.SRGBColorSpace;
        owned.textures.add(t);
        done(t);
      }, undefined, fail),
    );
  const cache = new Map();
  function texture(url, color = true) {
    if (!cache.has(url)) cache.set(url, fetchTexture(url, color));
    return cache.get(url);
  }
  const model = (url) => new Promise((done, fail) => gltf.load(new URL(url, base).href, done, undefined, fail));

  async function load() {
    const low = profile === "low";
    const jobs = [];
    for (const [k, t] of Object.entries(TREES))
      jobs.push((async () => {
        const [l0, l1, atlas] = await Promise.all([
          low ? null : model("models/" + t.glb + "_lod0.glb"),
          model("models/" + t.glb + "_lod1.glb"),
          texture("impostors/" + t.imp.file + (profile === "ultra" ? "_imp_512.webp" : "_imp_256.webp")),
        ]);
        if (disposed) return;
        const levels = [];
        if (l0) levels.push({ px: 100, parts: partsOf(l0.scene) });
        levels.push({ px: 25, parts: partsOf(l1.scene, null, true) });
        addAsset(k, levels, { ...t.imp, material: impostorMaterial(atlas) });
        assets[k].height = t.h;
        assets[k].tree = true;
      })());
    for (const [k, p] of Object.entries(PROPS))
      jobs.push((async () => {
        const files = p.lods.map((_, i) => "models/" + p.id + "/" + p.id + "_lod" + i + ".glb");
        const loaded = await Promise.all(files.map((f, i) => (low && i === 0 ? null : model(f))));
        const atlas = p.imp ? await texture("impostors/" + p.id + "_imp_512.webp") : null;
        if (disposed) return;
        for (const v of p.variants || [null]) {
          const levels = [];
          loaded.forEach((g, i) => g && levels.push({ px: p.lods[i], parts: partsOf(g.scene, v, i > 0) }));
          addAsset(v ? k + ":" + v : k, levels, atlas ? { r: p.imp.r, c: p.imp.c, w: 2 * p.imp.r, h: 2 * p.imp.r, cy: p.imp.c[1], material: impostorMaterial(atlas), prop: true } : null);
          assets[v ? k + ":" + v : k].height = p.size;
        }
      })());
    await Promise.all(jobs);
  }

  // Surfaces du sol. Prairie et accotement restent non éclairés, comme en V6 (même exposition que les bords, touffes et
  // arbres V6 voisins) : la normale module seulement la couleur selon une lumière fixe. La roche reste éclairée (V6 : Lambert).
  // Couleur moyenne d'abord, textures après celles du décor V6 ; en cas d'échec, texture V6.
  let surfaces = null;
  function surface(id, average, fallback, lit) {
    const spec = SURFACES[id],
      [d, n, o] = spec[profile];
    const m = !lit
      ? new T.MeshBasicMaterial({ color: average, side: T.DoubleSide })
      : profile === "low"
        ? new T.MeshLambertMaterial({ color: average, side: T.DoubleSide })
        : new T.MeshStandardMaterial({ color: average, side: T.DoubleSide, roughness: 1, metalness: 0 });
    owned.materials.add(m);
    const relief = { value: null };
    if (!lit) {
      m.toneMapped = false;
      m.onBeforeCompile = (sh) => {
        sh.uniforms.v7Nor = relief;
        sh.uniforms.v7Relief = { value: spec.relief };
        sh.fragmentShader = "uniform sampler2D v7Nor;\nuniform float v7Relief;\n" + sh.fragmentShader.replace(
          "#include <map_fragment>",
          `#include <map_fragment>
          #ifdef USE_MAP
          vec3 v7n = texture2D(v7Nor, vMapUv).xyz * 2.0 - 1.0;
          const vec3 v7L = vec3(-0.35, 0.45, 0.82);
          diffuseColor.rgb *= clamp(1.0 + v7Relief * (dot(normalize(v7n), normalize(v7L)) - normalize(v7L).z), 0.55, 1.35);
          #endif`,
        );
      };
      m.customProgramCacheKey = () => "v7-ground-" + (n ? "relief" : "flat");
    }
    const slot = (key, size, color) =>
      size
        ? texture(`surfaces/${id}/${size}/${key}.webp`, color).then((t) => {
            t.wrapS = t.wrapT = T.RepeatWrapping;
            t.anisotropy = profile === "low" ? 2 : 4;
            return t;
          })
        : null;
    afterDecor()
      .then(() => Promise.all([slot("diff", d, true), slot("nor", n, false), slot("orm", o, false)]))
      .then(([map, nor, orm]) => {
        if (disposed) return;
        m.map = map;
        if (lit) {
          m.normalMap = nor;
          if (orm) (m.roughnessMap = orm), (m.aoMap = orm), (m.aoMapIntensity = 0.6);
        } else if (nor) relief.value = nor;
        else m.onBeforeCompile = () => {};
        m.color.setHex(fallback.tint ?? 0xffffff);
        m.needsUpdate = true;
        applyTile(m);
      })
      .catch(() => {
        if (fallback.map && !disposed) (m.map = fallback.map), m.color.copy(fallback.color), (m.needsUpdate = true);
      });
    return m;
  }
  // Les bandes du moteur portent des UV en « répétitions V6 » ; on rapporte la texture à sa taille réelle.
  const repeats = new Map();
  function applyTile(m) {
    const r = repeats.get(m) || 1;
    for (const k of ["map", "normalMap", "roughnessMap", "aoMap"]) if (m[k]) m[k].repeat.set(r, r);
    // la normale du sol non éclairé est lue avec les UV de la couleur (même répétition)
  }
  function terrain(tm) {
    if (!active || !ready) return tm;
    if (!surfaces) {
      surfaces = {
        ...tm,
        meadow: surface("Grass004", 0x5f8a34, tm.meadow, false),
        rock: surface("mossy_rock", 0x7d7871, tm.rock, true),
      };
      repeats.set(surfaces.meadow, 9 / SURFACES.Grass004.tile);
      repeats.set(surfaces.rock, 6 / SURFACES.mossy_rock.tile);
    }
    return surfaces;
  }
  // L'herbe des abords et la prairie utilisent le même objet Texture.
  const pavement = createRoad({
    baseURL: new URL("surfaces/",base), profile,
    async meadow() {
      const t = await texture("surfaces/Grass004/" + SURFACES.Grass004[profile][0] + "/diff.webp");
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = profile === "low" ? 2 : 4;
      t.userData.sharedMeadow = true;
      return t;
    },
  });
  const ribbons = new Map(), focus = new T.Vector3();
  function lighting(enable) {
    if (!!atmosphere === enable) return;
    if (!enable) {
      atmosphere.dispose();
      atmosphere = null;
      scene.add(sky,ambient,sun);
      sky.material.map.needsUpdate = true;
      return;
    }
    scene.remove(sky,ambient,sun);
    sky.material.map.dispose();
    atmosphere = createAtmosphere(scene,renderer,{
      profile, baseURL:new URL("sky/",base), azimuth:-1.84,
    });
    const current = atmosphere;
    stats.sky = "gradient";
    current.load().then(mode => {
      if (current === atmosphere) stats.sky = mode;
    });
  }
  function road(p, start, options) {
    const mesh = pavement.mount(p,{start,end:start+100,extent:20,...options});
    if (mesh) ribbons.set(Math.floor(start/100)*100,mesh);
  }

  // Instances : position, rotation, échelle, secteur (évincé avec lui).
  function add(name, x, y, z, rot, scale, sector, slim = 1) {
    const a = assets[name];
    if (!a) return false;
    const item = { x, y, z, rot, scale, sector, level: -1, slim };
    a.list.push(item);
    return item;
  }
  // V7.7 · arbres régionaux : chargement par essence, partagé par toutes les instances, libéré avec le monde.
  const regionalBase = new URL("../v77/", base), regionalLoader = new GLTFLoader(), regionalState = new Map();
  const regionalOff = typeof location !== "undefined" && new URLSearchParams(location.search).get("v77") === "off";
  let regionalSeed = 0;
  const waiting = []; // silhouettes de repli en attente d'un modèle régional
  function regionalLoad(kind) {
    if (regionalOff || regionalState.has(kind) || !REGIONAL[kind] || disposed) return;
    const ids = [regionalVariant(kind, regionalSeed)];
    regionalState.set(kind, "loading");
    Promise.all(ids.map((id) => Promise.all(REGIONAL_LEVELS[profile].map(([lod]) =>
      regionalLoader.loadAsync(new URL(regionalManifest.trees[id].levels[lod].file, regionalBase).href)))))
      .then((byId) => {
        if (disposed) return;
        byId.forEach((scenes, n) => {
          const id = ids[n], levels = REGIONAL_LEVELS[profile].map(([lod, px], j) => ({ px, parts: partsOf(scenes[j].scene, null, lod > 0) }));
          addAsset("v77:" + id, levels);
          assets["v77:" + id].height = regionalManifest.trees[id].height;
          assets["v77:" + id].tree = true;
        });
        regionalState.set(kind, ids);
        // Les silhouettes posées pendant le chargement cèdent la place au modèle, au même endroit (secteurs encore actifs).
        const mine = waiting.filter((w) => w.kind === kind);
        waiting.splice(0, waiting.length, ...waiting.filter((w) => w.kind !== kind));
        for (const w of mine) {
          const list = assets[w.fallback]?.list, at = list ? list.indexOf(w.item) : -1;
          if (at < 0) continue;
          list.splice(at, 1);
          tree(kind, w.item.x, w.item.y, w.item.z, w.h, w.item.rot, w.item.sector);
        }
      })
      .catch((e) => {
        regionalState.set(kind, "failed");
        waiting.splice(0, waiting.length, ...waiting.filter((w) => w.kind !== kind)); // silhouettes conservées
        stats.regionalFailed = String(e?.message || e);
      });
  }
  function tree(kind, x, y, z, h, rot, sector, slim = 1) {
    if (!ready) return false;
    if (REGIONAL[kind]) {
      const ids = regionalState.get(kind);
      if (Array.isArray(ids)) {
        // Variante tirée de la position (stable d'un passage à l'autre) ; silhouette réelle, sans étirement « slim ».
        const id = ids[Math.abs(Math.floor(x * 7.3 + z * 3.1)) % ids.length];
        return add("v77:" + id, x, y, z, rot, h / assets["v77:" + id].height, sector);
      }
      regionalLoad(kind);
    }
    // Épicéa (fir_sapling) pour la plupart des conifères, pin sylvestre pour les plus grands : forêt dense comme en V6.
    // V7.5 : silhouettes régionales tirées des trois modèles existants (échelle horizontale « slim ») : cyprès et
    // sapin = fir, peuplier, olivier et feuillus larges = leaf, pin parasol = pine.
    const k = SILHOUETTES[kind] || (kind === "birch" ? "leaf" : h < 14 ? "fir" : "pine");
    const item = add(k, x, y, z, rot, h / TREES[k].h, sector, slim);
    if (item && regionalState.get(kind) === "loading") waiting.push({ kind, fallback: k, item, h });
    return item;
  }
  function prop(kind, x, y, z, rot, scale, sector, variant = 0) {
    if (!ready) return false;
    const p = PROPS[kind];
    return add(p.variants ? kind + ":" + p.variants[variant % p.variants.length] : kind, x, y, z, rot, scale, sector);
  }
  function drop(sector) {
    for (let i = waiting.length - 1; i >= 0; i--) if (waiting[i].item.sector === sector) waiting.splice(i, 1);
    pavement.remove(ribbons.get(sector));
    ribbons.delete(sector);
    for (const a of Object.values(assets)) a.list = a.list.filter((i) => i.sector !== sector);
  }
  function clear() {
    waiting.length = 0;
    for (const mesh of ribbons.values()) pavement.remove(mesh);
    ribbons.clear();
    for (const mesh of owned.meshes) mesh.count = 0;
    for (const a of Object.values(assets)) a.list.length = 0;
  }

  const M = new T.Matrix4(),
    R = new T.Matrix4(),
    Q = new T.Quaternion(),
    P = new T.Vector3(),
    S = new T.Vector3(),
    UP = new T.Vector3(0, 1, 0),
    frustum = new T.Frustum(),
    sphere = new T.Sphere(),
    size = new T.Vector2();
  function grow(im, n) {
    if (im.instanceMatrix.count >= n) return im;
    const cap = 2 ** Math.ceil(Math.log2(n));
    const fresh = new T.InstancedMesh(im.geometry, im.material, cap);
    fresh.frustumCulled = false;
    fresh.instanceMatrix.setUsage(T.DynamicDrawUsage);
    if (im.geometry.attributes.cell && im.geometry.attributes.cell.count < cap)
      im.geometry.setAttribute("cell", new T.InstancedBufferAttribute(new Float32Array(cap), 1).setUsage(T.DynamicDrawUsage));
    scene.remove(im);
    im.dispose();
    scene.add(fresh);
    owned.meshes[owned.meshes.indexOf(im)] = fresh;
    return fresh;
  }
  // Niveau de détail (0 = le plus fin ; levels.length = imposteur ou rien) avec hystérésis de 15 %.
  function pick(px, levels, cur, skipMesh) {
    let raw = levels.length;
    for (let j = skipMesh ? 1 : 0; j < levels.length; j++)
      if (px >= levels[j].px) {
        raw = j;
        break;
      }
    if (cur < 0 || raw === cur || (skipMesh && cur === 0)) return raw;
    if (raw < cur) return px >= levels[cur - 1].px * 1.15 ? raw : cur; // vers plus de détail
    return px < levels[cur].px * 0.85 ? raw : cur; // vers moins de détail
  }
  let lastFrame = 0;
  // V7.5 : relief de l'horizon et teinte de la brume de la région courante (scenery.region).
  const region = { crest: 1, mist: [1, 1, 1] };
  // Appelé à chaque image, avant le rendu.
  function update(quality, light, horizon, x, y, z) {
    if (!active || !ready) return;
    atmosphere.update(camera,focus.set(x,y,z),light,horizon);
    atmosphere.region?.(region.crest, region.mist);
    if (pavement.material) {
      pavement.material.userData.beam.value = Math.max(light.lamps ?? light.darkness,light.shelter);
      pavement.material.userData.rain.value = light.rain*(1-light.shelter);
    }
    if (surfaces?.meadow.map) surfaces.meadow.color.setScalar(scenery ? scenery.brightness(light) : 1-.66*light.darkness-.17*light.cloud);
    const now = performance.now();
    if (lastFrame) {
      stats.frame.push(now - lastFrame);
      if (stats.frame.length > 240) stats.frame.shift();
    }
    lastFrame = now;
    renderer.getDrawingBufferSize(size);
    const K = size.y / (2 * Math.tan((camera.fov * Math.PI) / 360));
    camera.updateMatrixWorld();
    frustum.setFromProjectionMatrix(M.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse));
    const cam = camera.position,
      noMesh = profile === "low" || quality < 0.7,
      dark = light.darkness || 0,
      cloud = light.cloud || 0,
      k = scenery ? scenery.brightness(light) : 1 - 0.55 * dark - 0.2 * cloud,
      // V7.3 : au-delà du brouillard, un arbre n'est plus qu'une tache de la couleur du voile : non dessiné.
      far = scenery && scene.fog?.far ? scene.fog.far * 1.02 : Infinity;
    for (const a of Object.values(assets)) {
      const counts = a.levels.map(() => 0);
      let imps = 0;
      const n = a.list.length;
      for (const p of a.levels) for (const part of p.parts) part.mesh = grow(part.mesh, n);
      if (a.imp) a.imp.mesh = grow(a.imp.mesh, n);
      const cells = a.imp?.mesh.geometry.attributes.cell;
      for (const i of a.list) {
        const h = a.height * i.scale;
        sphere.center.set(i.x, i.y + h * 0.5, i.z);
        sphere.radius = h * 0.75;
        if (!frustum.intersectsSphere(sphere)) continue;
        if (far < Infinity && cam.distanceTo(sphere.center) - sphere.radius > far) continue;
        const px = (h * K) / Math.max(1, cam.distanceTo(sphere.center));
        const lvl = pick(px, a.levels, i.level, noMesh && a.tree && a.levels.length > 1);
        i.level = lvl;
        if (lvl < a.levels.length) {
          M.compose(P.set(i.x, i.y, i.z), Q.setFromAxisAngle(UP, i.rot), S.set(i.scale * i.slim, i.scale, i.scale * i.slim));
          for (const part of a.levels[lvl].parts) part.mesh.setMatrixAt(counts[lvl], R.multiplyMatrices(M, part.local));
          counts[lvl]++;
        } else if (a.imp) {
          const dx = cam.x - i.x,
            dz = cam.z - i.z,
            face = Math.atan2(dx, dz);
          let view = Math.round((face - i.rot) / (Math.PI / 4)) % 8;
          if (view < 0) view += 8;
          // Centre de l'imposteur : décalage du modèle tourné avec l'instance.
          const cx = a.imp.c ? a.imp.c[0] : 0,
            cz = a.imp.c ? a.imp.c[2] : 0,
            c = Math.cos(i.rot),
            s = Math.sin(i.rot);
          M.compose(
            P.set(i.x + (cx * c + cz * s) * i.scale, i.y + a.imp.cy * i.scale, i.z + (-cx * s + cz * c) * i.scale),
            Q.setFromAxisAngle(UP, face),
            S.set(a.imp.w * i.scale * i.slim, a.imp.h * i.scale, 1),
          );
          a.imp.mesh.setMatrixAt(imps, M);
          cells.setX(imps, view);
          imps++;
        }
      }
      a.levels.forEach((p, j) => {
        for (const part of p.parts) {
          part.mesh.count = counts[j];
          part.mesh.instanceMatrix.needsUpdate = true;
          // Une passe uniquement pour les arbres de premier plan.
          part.mesh.castShadow = profile !== "low" && a.tree && j === 0 && counts[j] > 0;
        }
      });
      if (a.imp) {
        a.imp.mesh.count = imps;
        a.imp.mesh.instanceMatrix.needsUpdate = true;
        cells.needsUpdate = true;
        a.imp.material.color.setScalar(k);
      }
      stats.instances[a.name] = [...counts, imps];
    }
  }
  function measure() {
    const lib = performance.getEntriesByType("resource").filter((r) => /\/library\/v77?\//.test(r.name));
    stats.files = lib.length;
    stats.bytes = lib.reduce((a, r) => a + (r.transferSize || r.encodedBodySize || 0), 0);
    let gpu = 0;
    const counted = new Set();
    for (const t of owned.textures) {
      if (counted.has(t.source)) continue;
      counted.add(t.source);
      const im = t.image;
      if (im?.width) gpu += im.width * im.height * 4 * (4 / 3);
    }
    stats.gpuTextures = gpu + pavement.gpuBytes + (atmosphere?.gpuBytes || 0);
    const f = [...stats.frame].sort((a, b) => a - b);
    stats.frameP50 = f.length ? f[Math.floor(f.length * 0.5)] : null;
    stats.frameP95 = f.length ? f[Math.floor(f.length * 0.95)] : null;
  }

  return {
    get active() {
      return active;
    },
    get ready() {
      return ready;
    },
    // Début d'un trajet : active V7 seulement sur le trajet pilote ; charge une fois, après les textures V6.
    journey(pilot, whenReady) {
      active = !!pilot && !disposed;
      lighting(active && ready);
      clear();
      if (!active || started) return;
      started = true;

      onReady = whenReady;
      afterDecor()
        .then(async () => {
          if (disposed) return;
          await load();
          if (!disposed) stats.road = await pavement.load();
        })
        .then(() => {
          if (disposed) return;
          ready = stats.ready = true;
          if (active) {
            lighting(true);
            onReady?.();
          }
        })
        .catch((e) => {
          if (disposed) return;
          stats.failed = String(e?.message || e);
          ready = stats.ready = false;
          lighting(false);
          clear();
          // Repli : rien n'est affiché par V7, le décor V6 reste en place.
          for (const a of Object.values(assets)) a.list.length = 0;
        });
    },
    get multiMaterial() { return pavement.multi; },
    get roadMaterials() { return [pavement.material, pavement.multi].filter(Boolean); },
    // V7.3 : textures de surface partagées (même objet que la prairie et la roche quand l'URL coïncide).
    surfaceTexture(id, size) {
      return texture(`surfaces/${id}/${size}/diff.webp`).then((t) => {
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.anisotropy = profile === "low" ? 2 : 4;
        return t;
      });
    },
    region(crest = 1, mist = [1, 1, 1]) {
      region.crest = crest;
      region.mist = mist;
    },
    landscape(options) {
      scenery = options;
      veil.on.value = options ? 1 : 0;
      if (options) veil.color.value.copy(options.veil);
      veil.sat.value = options?.saturation ?? 1;
      veil.cap.value = options?.fogCurve ?? 1;
    },
    // V7.7 : essences régionales du trajet (chargées en tâche de fond ; aucune attente).
    regional(kinds, seed = 0) {
      if (!regionalState.size) regionalSeed = seed; // première essence : variante fixée pour la session
      if (!disposed && profile) for (const k of kinds) regionalLoad(k);
    },
    get regionalState() { return Object.fromEntries(regionalState); },
    bush(kind, x, y, z, h, rot, sector) {
      if (!ready) return false;
      return add(kind, x, y, z, rot, h / TREES[kind].h, sector);
    },
    get paved() { return active && ready && !!pavement.material; },
    terrain,
    road,
    tree,
    prop,
    drop,
    clear,
    update,
    snapshot() {
      measure();
      return { ...stats, frame: undefined, active, instances: JSON.parse(JSON.stringify(stats.instances)) };
    },
    dispose() {
      lighting(false);
      pavement.dispose();
      disposed = true;
      active = false;
      for (const m of owned.meshes) scene.remove(m), m.dispose();
      for (const g of owned.geometries) g.dispose();
      for (const m of owned.materials) m.dispose();
      for (const t of owned.textures) t.dispose();
      cache.clear();
      sources.clear();

    },
  };
}
