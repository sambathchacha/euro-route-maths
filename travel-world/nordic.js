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
