import * as T from "three";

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
  const loader = new T.TextureLoader();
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
  const loader = new T.TextureLoader(),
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
export function architectureMaterials(anisotropy = 2) {
  if (arch) return arch;
  const loader = new T.TextureLoader();
  function wood(file, average, tint = 0xffffff) {
    const m = new T.MeshLambertMaterial({ color: average });
    loader.load(new URL(file + ".webp", abase).href, (t) => {
      t.colorSpace = T.SRGBColorSpace;
      t.wrapS = t.wrapT = T.RepeatWrapping;
      t.anisotropy = anisotropy;
      m.map = t;
      m.color.setHex(tint);
      m.needsUpdate = true;
    });
    return m;
  }
  const plain = (c) => new T.MeshLambertMaterial({ color: c });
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
    trim: plain(0xf2efe6),
    glass: plain(0x2b3a48),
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
