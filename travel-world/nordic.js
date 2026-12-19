import * as T from "three";

/* V6.5.2 : toutes les textures du décor nordique passent par ce gestionnaire. Le trafic GLB (roadside.js) attend
 * qu'il soit inactif avant de partir : en HTTP/2 lent, les six fetch() prioritaires des véhicules passaient avant les
 * images du décor (restées « Pending » sur Chrome PC en V6.5.1), dont les matériaux restaient invisibles. */
const decor = new T.LoadingManager();
let decorBusy = false;
const decorWaiting = [];
decor.onStart = () => (decorBusy = true);
decor.onLoad = () => {
  decorBusy = false; // aussi après un échec : l'image manquante garde son repli
  decorWaiting.splice(0).forEach((done) => done());
};
export const afterDecor = () => new Promise((done) => (decorBusy ? decorWaiting.push(done) : done()));

/* V6, phase 1 : végétation photographique du trajet Stockholm–Oslo (sapin, bouleau, fleurs sauvages).
 * Trois textures (assets/vegetation, 19 à 85 Ko) chargées une seule fois, au premier trajet concerné, puis partagées
 * par tous les secteurs. Le matériau reste invisible tant que l'image n'est pas prête ; en cas d'échec, il reprend la
 * texture dessinée habituelle (aucun trou dans le paysage). */
const base = new URL(
  "../../assets/vegetation/",
  document.currentScript?.src || document.baseURI,
);
export const NORDIC = {
  pine: { file: "veg_sapin_01", ratio: 327 / 512, alpha: 0.5 },
  birch: { file: "veg_bouleau_01", ratio: 292 / 512, alpha: 0.45 },
  flowers: { file: "veg_fleurs_sauvages_01", ratio: 256 / 130, alpha: 0.4 },
};
export const isNordicRoute = (j) =>
  !!j &&
  j.map === "europe" &&
  ((j.from === "stockholm" && j.to === "oslo") ||
    (j.from === "oslo" && j.to === "stockholm"));

let mats = null;
export function nordicMaterials(fallback, anisotropy = 4) {
  if (mats) return mats;
  const loader = new T.TextureLoader(decor);
  mats = {};
  for (const [key, v] of Object.entries(NORDIC)) {
    const m = new T.MeshBasicMaterial({
      color: 0xffffff,
      side: T.DoubleSide,
      alphaTest: v.alpha,
      visible: false,
    });
    loader.load(
      new URL(v.file + ".webp", base).href,
      (t) => {
        t.colorSpace = T.SRGBColorSpace;
        t.anisotropy = anisotropy;
        m.map = t;
        m.visible = true;
        m.needsUpdate = true;
      },
      undefined,
      () => {
        const f = fallback[key];
        if (f && f.map) {
          m.map = f.map;
          m.alphaTest = f.alphaTest || 0.5;
          m.visible = true;
          m.needsUpdate = true;
        }
      },
    );
    mats[key] = m;
  }
  return mats;
}

/* Densité de la forêt le long du trajet (0 = clairière, 1 = forêt serrée) : bosquets de 150 à 400 m, différents de
 * chaque côté de la route, toujours les mêmes pour un même trajet. */
export function density(t, side, seed) {
  const a = Math.sin(t * 0.017 + side * 1.9 + (seed % 97)),
    b = Math.sin(t * 0.0061 + side * 0.7 + (seed % 13));
  return Math.min(1, Math.max(0, 0.5 + 0.38 * a + 0.3 * b));
}

/* V6.2 : sols, transitions et infrastructures du trajet pilote (textures Drive optimisées dans assets/terrain, 12 à 97 Ko).
 * Chaque image est chargée une seule fois et partagée ; les sols opaques s'affichent d'abord dans une couleur moyenne,
 * les recouvrements (bords irréguliers, touffes) n'apparaissent qu'une fois l'image prête. */
const tbase = new URL(
  "../../assets/terrain/",
  document.currentScript?.src || document.baseURI,
);
let terr = null;
export function terrainMaterials(anisotropy = 4) {
  if (terr) return terr;
  const loader = new T.TextureLoader(decor),
    cache = new Map();
  function texture(file, done) {
    if (!cache.has(file)) {
      const waiting = [];
      cache.set(file, waiting);
      loader.load(
        new URL(file + ".webp", tbase).href,
        (t) => {
          t.colorSpace = T.SRGBColorSpace;
          t.wrapS = t.wrapT = T.RepeatWrapping;
          t.anisotropy = anisotropy;
          cache.set(file, t);
          waiting.forEach((f) => f(t));
        },
        undefined,
        () => waiting.forEach((f) => f(null)),
      );
    }
    const c = cache.get(file);
    if (Array.isArray(c)) c.push(done);
    else done(c);
  }
  // Sol opaque : couleur moyenne tout de suite, texture teintée ensuite (repli sur la couleur si l'image manque).
  function solid(file, tint, average, lit = false) {
    const m = new (lit ? T.MeshLambertMaterial : T.MeshBasicMaterial)({
      color: average,
      side: T.DoubleSide,
    });
    texture(file, (t) => {
      if (!t) return;
      m.map = t;
      m.color.setHex(tint);
      m.needsUpdate = true;
    });
    return m;
  }
  // Recouvrement découpé (alphaTest, sans tri de transparence), légèrement avancé pour éviter le scintillement.
  function cutout(file, alphaTest, offset = true, tint = 0xffffff) {
    const m = new T.MeshBasicMaterial({
      color: tint,
      side: T.DoubleSide,
      alphaTest,
      visible: false,
      polygonOffset: offset,
      polygonOffsetFactor: -1,
      polygonOffsetUnits: -4,
    });
    texture(file, (t) => {
      if (!t) return;
      m.map = t;
      m.visible = true;
      m.needsUpdate = true;
    });
    return m;
  }
  terr = {
    meadow: solid("herbe", 0xffffff, 0x5f8a34), // teintes de prairie : couleurs de sommet
    gravel: solid("gravier", 0xb1a894, 0x8a8273), // V6.2.1 : gravier assombri et réchauffé (moins blanc)
    concrete: solid("beton", 0xffffff, 0x8d8d8a, true),
    concreteDark: solid("beton", 0x8c8c90, 0x5e5e60, true),
    rock: solid("roche", 0xffffff, 0x7d7871, true),
    edgeGravel: cutout("bord", 0.35, true, 0xb1a894),
    edgeGrass: cutout("lisiere", 0.35),
    tufts: cutout("touffes", 0.4, false),
  };
  return terr;
}
/* Tunnel du trajet (même portion que l'éclairage de climate.js) : entrée, sortie et voûte enterrée sous une colline. */
export const TUNNEL = { from: 812, to: 884, top: 10 };
export function mound(s) {
  const out =
    s < TUNNEL.from ? TUNNEL.from - s : s > TUNNEL.to ? s - TUNNEL.to : 0;
  if (out >= 44) return 0;
  const k = 1 - out / 44;
  return k * k * (3 - 2 * k);
}
/* Contact : répète une texture tous les `size` mètres sur chaque face d'une boîte (au lieu d'une image étirée). */
export function tileBox(m, w, h, d, size = 4) {
  const uv = m.geometry.attributes.uv,
    faces = [
      [d, h],
      [d, h],
      [w, d],
      [w, d],
      [w, h],
      [w, h],
    ];
  for (let f = 0; f < 6; f++)
    for (let i = 0; i < 4; i++) {
      const k = f * 4 + i;
      uv.setXY(
        k,
        (uv.getX(k) * faces[f][0]) / size,
        (uv.getY(k) * faces[f][1]) / size,
      );
    }
  return m;
}

/* V6.3 : architecture scandinave du trajet pilote (textures Drive V6.3_Architecture_Scandinave, assets/architecture,
 * 1 à 87 Ko). Chargées au premier village ou à la première grange du trajet, une seule fois, puis partagées.
 * Matériaux Lambert (jour et nuit) : couleur moyenne dès la construction, texture ensuite ; si l'image manque,
 * la couleur reste (rendu de secours). Les surfaces non texturées (encadrements, vitres, portes) sont des couleurs. */
const abase = new URL(
  "../../assets/architecture/",
  document.currentScript?.src || document.baseURI,
);
let arch = null;
const TINT = new T.Color();
// Les secteurs du trajet précédent ont été retirés. Garder les images décodées
// et les teintes partagées, libérer les cartes GPU de ses villages. Three.js
// remet en mémoire les seules cartes effectivement dessinées au trajet suivant.
export function releaseVillageMaps() {
  if (!arch) return;
  for (const { m } of [...arch.walls, ...arch.roofs, arch.stone, arch.render, ...Object.values(arch.facades)]) {
    if (m.map) {
      m.map.dispose();
      m.map.needsUpdate = true;
    }
  }
}
export function architectureMaterials(anisotropy = 2) {
  if (arch) return arch;
  const loader = new T.TextureLoader(decor);
  function wood(file, average, tint = 0xffffff) {
    const m = new T.MeshLambertMaterial({ color: average });
    loader.load(new URL(file + ".webp", abase).href, (t) => {
      t.colorSpace = T.SRGBColorSpace;
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = anisotropy;
      m.map = t;
      m.color.setHex(tint);
      m.needsUpdate = true;
      // V7.5 : copies teintées (régions) partageant la même texture.
      for (const [c, k] of m.userData.copies || []) (c.map = t), c.color.setHex(k), (c.needsUpdate = true);
    });
    return m;
  }
  const plain = (c) => new T.MeshLambertMaterial({ color: c });
  const tints = new Map();
  arch = {
    // Taille réelle d'une répétition de texture (m) : lames de 20 à 25 cm, tuiles de 35 cm, moellons de 30 à 60 cm.
    walls: [
      { m: wood("falun", 0x843c2f), size: 2.6 },
      { m: wood("blanc", 0xd7d4c8), size: 2.2 },
      { m: wood("ocre", 0xca9b52), size: 2.6 },
      { m: wood("naturel", 0x77624d), size: 2.4 },
    ],
    roofs: [
      { m: wood("toit_noir", 0x424344), size: 2.4 },
      { m: wood("toit_rouge", 0x89523d), size: 2.4 },
    ],
    stone: { m: wood("pierre", 0x848077), size: 2.2 },
    render: { m: wood("enduit", 0xe6e3db), size: 3 },
    /* V7.7 : atlas de façades régionales (dossier Drive des atlas architecturaux, 4 tuiles de 256² par atlas 512²,
     * gouttières retirées) : une tuile = une travée (mur et fenêtre) d'une maison. Chargés à la première maison. */
    facades: {
      brick: { m: wood("atlas_british_brick", 0x816b5b) },
      fachwerk: { m: wood("atlas_fachwerk", 0x907a66) },
      chalet: { m: wood("atlas_alpine_chalet", 0x716356) },
      mediterranean: { m: wood("atlas_mediterranean_windows", 0x8b7c6c) },
    },
    trim: plain(0xf2efe6),
    glass: plain(0x2b3a48),
    /* V7.5 : mur ou toit régional { tex, tint } : texture du décor (falun, blanc, ocre, naturel, pierre, enduit,
     * toit_noir, toit_rouge) multipliée par une teinte. Un matériau par couple, partagé ; texture chargée une fois. */
    tinted({ tex, tint = 0xffffff }) {
      const base = { falun: arch.walls[0], blanc: arch.walls[1], ocre: arch.walls[2], naturel: arch.walls[3], toit_noir: arch.roofs[0], toit_rouge: arch.roofs[1], pierre: arch.stone, enduit: arch.render }[tex] || arch.render;
      if (tint === 0xffffff) return base;
      const key = tex + ":" + tint;
      if (!tints.has(key)) {
        const m = base.m.clone();
        if (m.map) m.color.setHex(tint);
        else {
          m.color.multiply(new T.Color(tint));
          (base.m.userData.copies ||= []).push([m, tint]);
        }
        tints.set(key, { m, size: base.size });
      }
      return tints.get(key);
    },
  };
  return arch;
}
/* Mise à l'échelle des UV d'une géométrie dont les UV sont en mètres (ShapeGeometry, ExtrudeGeometry). */
export function scaleUV(g, size) {
  const uv = g.attributes.uv;
  for (let i = 0; i < uv.count; i++)
    uv.setXY(i, uv.getX(i) / size, uv.getY(i) / size);
  return g;
}
/* V6.4 : rives du trajet pilote (assets/water, 250 Ko). Eau bleu-gris semi-opaque coupée par le relief (le rivage naît
 * de l'intersection, sans reflet calculé) ; une seule texture d'eau partagée dont on décale les coordonnées à chaque image
 * (ondulation économique). Sable humide, gravier et roche de berge : sols opaques posés en bandes irrégulières.
 * Roseaux : découpe partagée, en petits groupes. Couleur moyenne tout de suite, image ensuite (repli si elle manque). */
const wbase = new URL(
  "../../assets/water/",
  document.currentScript?.src || document.baseURI,
);
let shore = null;
const WHITE = new T.Color(0xffffff);
const WATER = {
  day: new T.Color(0xe4eef1),
  night: new T.Color(0x23324a),
  rain: new T.Color(0xaab4b8),
};
export function shoreMaterials(anisotropy = 4) {
  if (shore) return shore;
  const loader = new T.TextureLoader(decor);
  function load(file, m, tint, repeat = true) {
    loader.load(
      new URL(file + ".webp", wbase).href,
      (t) => {
        t.colorSpace = T.SRGBColorSpace;
        if (repeat) t.wrapS = t.wrapT = T.RepeatWrapping;
        t.anisotropy = anisotropy;
        m.map = t;
        if (tint != null) m.color.setHex(tint);
        m.visible = true;
        m.needsUpdate = true;
      },
      undefined,
      undefined, // échec : sols et eau gardent leur couleur moyenne, les roseaux restent masqués
    );
    return m;
  }
  const ground = (file, average, lift) =>
    load(
      file,
      new T.MeshBasicMaterial({
        color: average,
        side: T.DoubleSide,
        polygonOffset: true,
        polygonOffsetFactor: -1,
        polygonOffsetUnits: -lift,
      }),
      0xffffff,
    );
  const water = load(
    "eau_lac",
    new T.MeshBasicMaterial({
      color: 0x5d7680,
      transparent: true,
      opacity: 0.9,
      side: T.DoubleSide,
    }),
    null,
  );
  shore = {
    water,
    wetSand: ground("sable_humide", 0x9e917e, 2),
    gravel: ground("berge_gravier", 0x5b5650, 4),
    rock: ground("berge_roche", 0x6b6c64, 6),
    reeds: load(
      "roseaux",
      new T.MeshBasicMaterial({
        color: 0xd8dcc8,
        side: T.DoubleSide,
        alphaTest: 0.45,
        visible: false,
      }),
      null,
      false,
    ),
    // Appelé à chaque image : ondulation (décalage de la texture partagée) et teinte jour / nuit / pluie.
    update(time, light = {}, tint = null) {
      const dark = light.darkness || 0,
        cloud = light.cloud || 0,
        rain = light.rain || 0;
      if (water.map)
        water.map.offset.set(
          (time * 0.006) % 1,
          (time * (0.018 + 0.02 * rain)) % 1,
        );
      water.color
        .copy(WATER.day)
        .lerp(WATER.rain, Math.max(rain, cloud * 0.5))
        .lerp(WATER.night, dark * 0.85);
      if (tint) water.color.multiply(TINT.setRGB(...tint)); // V7.5 : teinte régionale (lagons turquoise, lacs sombres)
      const k = 1 - 0.5 * dark - 0.18 * cloud;
      for (const m of [shore.wetSand, shore.gravel, shore.rock, shore.reeds])
        m.color
          .copy(m.map ? WHITE : (m.userData.average ||= m.color.clone()))
          .multiplyScalar(m === shore.reeds ? 0.85 * k : k);
    },
  };
  return shore;
}
