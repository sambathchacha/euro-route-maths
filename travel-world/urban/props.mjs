import * as T from "three";
import { random } from "./plan.mjs";
import { FALLBACK } from "../arrivals/templates.mjs";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";

/* V7.4.1 · habillage des rues fourni par l'hôte au moteur urbain (option `props`).
 * - Arbres : végétation V7 (feuillus tree_small_02, épicéas et pins aux abords), plantée une fois par secteur
 *   du jeu et libérée avec lui (v7.drop). Sans V7 prête, le moteur garde ses volumes.
 * - Voitures garées : les six modèles GLB de la circulation (Low Poly Cars Pack, CC BY), instanciés par pièce,
 *   avec une ombre de contact douce. Géométries et matériaux restent ceux du trafic : rien n'est dupliqué.
 * Toute erreur renvoie au moteur, qui dessine alors ses volumes de repli. */
export function createUrbanProps({ v7, fleet, roots, profile = "high" }) {
  const planted = new Set();
  let models = null;
  const owned = [];
  let vertexLambert = null;
  let disposed = false;
  // Modèles déjà chargés : préparés tout de suite, avant le premier montage de secteur.
  if (roots) {
    models = roots.filter(Boolean).map(prepare).filter((m) => m.parts.length).map(lighten);
    if (!models.length) models = null;
  }
  if (!models) fleet
    ?.then((roots) => {
      if (disposed) return;
      models = roots.filter(Boolean).map(prepare).filter((m) => m.parts.length).map(lighten);
      if (!models.length) models = null;
    })
    .catch(() => {});
  const canvas = typeof document !== "undefined" ? document.createElement("canvas") : null;
  let shade = null;
  if (canvas) {
    canvas.width = 64;
    canvas.height = 128;
    const c = canvas.getContext("2d");
    if (c) {
      // Empreinte arrondie et floue : sombre sous la caisse, nulle au bord.
      c.filter = "blur(9px)";
      c.fillStyle = "rgba(0,0,0,0.85)";
      c.beginPath();
      c.roundRect?.(14, 16, 36, 96, 14);
      if (!c.roundRect) c.rect(14, 16, 36, 96);
      c.fill();
      const map = new T.CanvasTexture(canvas);
      shade = new T.MeshBasicMaterial({ map, transparent: true, depthWrite: false, color: 0x000000, opacity: 0.62, polygonOffset: true, polygonOffsetFactor: -2 });
      map.colorSpace = T.SRGBColorSpace;
    }
  }
  const plate = new T.PlaneGeometry(2.5, 5.2).rotateX(-Math.PI / 2);

  // Copie non indexée en flottants : les GLB quantifiés (entiers 16 bits normalisés) seraient
  // arrondis par applyMatrix4.
  function plain(src) {
    const g = new T.BufferGeometry(), idx = src.index;
    const n = idx ? idx.count : src.attributes.position.count;
    for (const [k, a] of Object.entries(src.attributes)) {
      const out = new Float32Array(n * a.itemSize);
      for (let i = 0; i < n; i++) {
        const j = idx ? idx.getX(i) : i;
        for (let c = 0; c < a.itemSize; c++) out[i * a.itemSize + c] = a.getComponent(j, c);
      }
      g.setAttribute(k, new T.BufferAttribute(out, a.itemSize));
    }
    return g;
  }
  function pixels(map) {
    const img = map?.image;
    if (!img || typeof document === "undefined") return null;
    try {
      const c = document.createElement("canvas");
      c.width = Math.min(img.width, 256);
      c.height = Math.min(img.height, 256);
      const x = c.getContext("2d", { willReadFrequently: true });
      x.drawImage(img, 0, 0, c.width, c.height);
      return { w: c.width, h: c.height, d: x.getImageData(0, 0, c.width, c.height).data, flipY: map.flipY };
    } catch {
      return null;
    }
  }
  function bake(parts) {
    try {
      const geos = [];
      for (const x of parts) {
        const g = plain(x.geometry).applyMatrix4(x.matrix);
        const n = g.attributes.position.count, a = new Float32Array(n * 3), base = x.material.color;
        const px = x.material.map ? pixels(x.material.map) : null, uv = g.attributes.uv, own = g.attributes.color;
        if (x.material.map && (!px || !uv)) return null;
        for (let i = 0; i < n; i++) {
          let r = base.r, gg = base.g, b = base.b;
          if (own) { r *= own.getX(i); gg *= own.getY(i); b *= own.getZ(i); }
          if (px) {
            let u = uv.getX(i) % 1, v = uv.getY(i) % 1;
            if (u < 0) u += 1;
            if (v < 0) v += 1;
            const X = Math.min(px.w - 1, Math.floor(u * px.w)), Y = Math.min(px.h - 1, Math.floor((px.flipY ? 1 - v : v) * px.h)), k = (Y * px.w + X) * 4;
            // sRGB → linéaire, comme une carte de couleur.
            const lin = (c) => Math.pow(c / 255, 2.2);
            r *= lin(px.d[k]); gg *= lin(px.d[k + 1]); b *= lin(px.d[k + 2]);
          }
          a[i * 3] = r; a[i * 3 + 1] = gg; a[i * 3 + 2] = b;
        }
        for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal") g.deleteAttribute(k);
        g.setAttribute("color", new T.BufferAttribute(a, 3));
        geos.push(g);
      }
      const merged = mergeGeometries(geos, false);
      geos.forEach((g) => g.dispose());
      merged?.computeBoundingBox();
      return merged;
    } catch {
      return null;
    }
  }
  function prepare(root) {
    root.updateMatrixWorld(true);
    const inv = root.matrixWorld.clone().invert(),
      parts = [],
      box = new T.Box3();
    root.traverse((o) => {
      if (!o.isMesh || !o.material?.isMeshLambertMaterial) return;
      parts.push({ geometry: o.geometry, material: o.material, matrix: inv.clone().multiply(o.matrixWorld) });
      o.geometry.computeBoundingBox();
      box.union(o.geometry.boundingBox.clone().applyMatrix4(parts.at(-1).matrix));
    });
    // Carrosserie = pièce la plus volumineuse et claire : seule elle reçoit une teinte par instance.
    let body = null, best = 0;
    for (const part of parts) {
      const b = part.geometry.boundingBox, s = new T.Vector3();
      b.getSize(s);
      const c = part.material.color, lum = c ? 0.3 * c.r + 0.59 * c.g + 0.11 * c.b : 0;
      const v = s.x * s.y * s.z * (lum > 0.45 ? 1 : 0);
      if (v > best) { best = v; body = part; }
    }
    // Pièces unies restantes (vitres, pneus, feux…) fusionnées en une, couleur par sommet.
    const flat = parts.filter((x) => x !== body && !x.material.map);
    if (flat.length > 1) {
      try {
        const merged = mergeGeometries(
          flat.map((x) => {
            const g = plain(x.geometry).applyMatrix4(x.matrix);
            for (const k of Object.keys(g.attributes)) if (k !== "position" && k !== "normal") g.deleteAttribute(k);
            const c = x.material.color, n = g.attributes.position.count, a = new Float32Array(n * 3);
            for (let i = 0; i < n; i++) a.set([c.r, c.g, c.b], i * 3);
            g.setAttribute("color", new T.BufferAttribute(a, 3));
            return g;
          }),
          false,
        );
        if (merged) {
          merged.computeBoundingBox();
          owned.push(merged);
          parts.splice(0, parts.length, ...parts.filter((x) => !flat.includes(x)),
            { geometry: merged, material: (vertexLambert ||= new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide })), matrix: new T.Matrix4() });
        }
      } catch {
        // Repli : pièces gardées séparées.
      }
    }
    // Pièces texturées partageant la même carte : une seule (la teinte de carrosserie s'applique à l'ensemble).
    const byMap = new Map();
    for (const x of parts) if (x.material.map) byMap.set(x.material.map, [...(byMap.get(x.material.map) || []), x]);
    for (const [, same] of byMap) {
      if (same.length < 2) continue;
      try {
        const geos = same.map((x) => {
          const g = plain(x.geometry).applyMatrix4(x.matrix);
          for (const k of Object.keys(g.attributes)) if (!["position", "normal", "uv"].includes(k)) g.deleteAttribute(k);
          return g;
        });
        const merged = mergeGeometries(geos, false);
        geos.forEach((g) => g.dispose());
        if (!merged) continue;
        merged.computeBoundingBox();
        owned.push(merged);
        const one = { geometry: merged, material: same[0].material, matrix: new T.Matrix4() };
        if (same.includes(body)) body = one;
        parts.splice(0, parts.length, ...parts.filter((x) => !same.includes(x)), one);
      } catch {
        // Repli : pièces gardées séparées.
      }
    }
    // Low : la carte est échantillonnée par sommet et le modèle entier devient une seule pièce
    // à couleurs de sommets (un appel de dessin par modèle et par secteur, détails de texture perdus).
    const vc = () => (vertexLambert ||= new T.MeshLambertMaterial({ vertexColors: true, side: T.DoubleSide }));
    const baked = profile === "low" ? bake(parts) : null;
    if (baked) {
      owned.push(baked);
      const one = { geometry: baked, material: vc(), matrix: new T.Matrix4() };
      return { parts: [one], body: one, lift: -box.min.y };
    }
    // High / Ultra : la carrosserie (plus grande carte) reste texturée ; roues, feux et vitres
    // (cartes de 256 px ou couleurs unies) sont cuits ensemble : deux appels par modèle.
    const main = parts.filter((x) => x.material.map).sort((p, q) => (q.material.map.image?.width || 0) * q.geometry.attributes.position.count - (p.material.map.image?.width || 0) * p.geometry.attributes.position.count)[0];
    const rest = parts.filter((x) => x !== main && x.material.map !== main?.material.map);
    if (main && rest.length > 1) {
      const small = bake(rest);
      if (small) {
        owned.push(small);
        const keep = parts.filter((x) => !rest.includes(x));
        return { parts: [...keep, { geometry: small, material: vc(), matrix: new T.Matrix4() }], body: body && !rest.includes(body) ? body : null, lift: -box.min.y };
      }
    }
    return { parts, body, lift: -box.min.y };
  }

  // Route finale : carrosseries déjà sombres (berline bordeaux, monospace vert foncé) : gain mesuré sur les
  // pixels peints de la carte (fond noir ignoré), appliqué à la teinte par instance (couleurs > 1 permises).
  function lighten(model) {
    model.gain = 1;
    const im = model.body?.material?.map?.image;
    if (!im?.width || typeof document === "undefined") return model;
    try {
      const c = document.createElement("canvas");
      c.width = c.height = 32;
      const g = c.getContext("2d");
      g.drawImage(im, 0, 0, 32, 32);
      const d = g.getImageData(0, 0, 32, 32).data, lin = (v) => Math.pow(v / 255, 2.2);
      let sum = 0, n = 0;
      for (let i = 0; i < d.length; i += 4) {
        if (Math.max(d[i], d[i + 1], d[i + 2]) < 24) continue;
        sum += 0.2126 * lin(d[i]) + 0.7152 * lin(d[i + 1]) + 0.0722 * lin(d[i + 2]);
        n++;
      }
      if (n > 20) model.gain = Math.min(4, Math.max(1, 0.2 / (sum / n)));
    } catch {
      // Carte illisible (origine, contexte) : teinte d'origine.
    }
    return model;
  }

  function trees(spots, start) {
    if (!v7?.ready) return false;
    if (planted.has(start)) return true;
    let any = false;
    for (const p of spots) {
      const k = p.seed | 0,
        { x, y, z } = p.position;
      // Feuillus en ville ; conifères mêlés aux abords (Z1), comme les lisières V7.
      // Oslo mêle déjà quelques conifères aux quartiers résidentiels (Z3).
      const conifer = p.zone === "Z1" ? 0.45 : p.zone === "Z3" && p.city === "Oslo" ? 0.3 : 0;
      // V7.7 : essence demandée par une arrivée (palmier, pin parasol, cyprès, olivier…) : silhouette de repli
      // (arrivals/templates.mjs FALLBACK) tant que le modèle attendu n'est pas intégré.
      const sp = p.species && FALLBACK[p.species];
      if (sp) {
        any = v7.tree(sp.kind, x, y - 0.05, z, sp.h[0] + random(k + 6) * sp.h[1], random(k + 7) * 6.28, start, sp.slim) || any;
        continue;
      }
      const kind = random(k + 5) < conifer ? "pine" : "birch";
      const h = kind === "pine" ? 9 + random(k + 6) * 3 : p.height;
      any = v7.tree(kind, x, y - 0.05, z, h, random(k + 7) * 6.28, start) || any;
    }
    if (any) planted.add(start);
    return any;
  }

  // Teintes sobres de parc automobile nordique (multipliées par la couleur claire du modèle).
  // Route finale : la teinte multiplie une carrosserie déjà peinte ; les teintes sombres donnaient des silhouettes
  // noires (Lambert, sans reflet). Palette claire : blanc, gris, bleu, rouge et vert doux, sable.
  const PAINTS = [0xffffff, 0xf2f2f0, 0xd5dade, 0xb3bac2, 0x949ca6, 0x8a9fc4, 0xd99a94, 0xb4c7a8, 0xe6dcc6, 0xaab6cc];
  const tint = new T.Color();
  function cars(spots, detail) {
    if (!models || !detail) return null;
    const root = new T.Group(),
      meshes = [],
      // Ultra : deux modèles par secteur (≈ 8 appels), sinon un ; la variété vient des teintes et d'un secteur à l'autre.
      first = Math.floor(random(spots[0].s | 0) * models.length),
      pick = (p) => models[(first + (profile === "ultra" && random(p.seed + 11) < 0.5 ? 1 : 0)) % models.length];
    const byModel = new Map();
    for (const p of spots) {
      const m = pick(p);
      if (!byModel.has(m)) byModel.set(m, []);
      byModel.get(m).push(p);
    }
    const m4 = new T.Matrix4(),
      lift = new T.Matrix4();
    for (const [model, list] of byModel) {
      lift.makeTranslation(0, model.lift + 0.16, 0);
      for (const part of model.parts) {
        const mesh = new T.InstancedMesh(part.geometry, part.material, list.length);
        list.forEach((p, i) => mesh.setMatrixAt(i, m4.copy(p.matrix).multiply(lift).multiply(part.matrix)));
        if (part === model.body)
          // Carrosserie sombre : seulement les teintes claires, la couleur du modèle reste lisible.
          list.forEach((p, i) => mesh.setColorAt(i, tint.set(PAINTS[Math.floor(random(p.seed + 17) * (model.gain > 1.5 ? 3 : PAINTS.length))]).multiplyScalar(model.gain || 1)));
        mesh.castShadow = profile === "ultra";
        mesh.receiveShadow = true;
        mesh.computeBoundingSphere();
        meshes.push(mesh);
        root.add(mesh);
      }
    }
    if (shade && profile !== "low") {
      const mesh = new T.InstancedMesh(plate, shade, spots.length);
      spots.forEach((p, i) => mesh.setMatrixAt(i, m4.copy(p.matrix).multiply(lift.makeTranslation(0, 0.172, 0))));
      mesh.renderOrder = 1;
      mesh.computeBoundingSphere();
      meshes.push(mesh);
      root.add(mesh);
    }
    return { root, meshes };
  }

  return {
    build({ spots, start, detail }) {
      if (disposed) return null;
      const handled = [];
      const t = spots.filter((p) => p.kind === "tree");
      if (t.length && trees(t, start)) handled.push("tree");
      const c = spots.filter((p) => p.kind === "car");
      const parked = c.length ? cars(c, detail) : null;
      if (parked) handled.push("car");
      // Les secteurs lointains n'affichent pas de voitures (comme les volumes d'origine).
      else if (c.length && models && !detail) handled.push("car");
      return {
        handled,
        root: parked?.root,
        release() {
          parked?.root.removeFromParent();
          for (const m of parked?.meshes || []) m.dispose();
        },
      };
    },
    drop(start) {
      planted.delete(start);
    },
    clear() {
      planted.clear();
    },
    get ready() {
      return { trees: !!v7?.ready, cars: !!models };
    },
    dispose() {
      disposed = true;
      planted.clear();
      plate.dispose();
      shade?.map.dispose();
      shade?.dispose();
      owned.forEach((g) => g.dispose());
      vertexLambert?.dispose();
    },
  };
}
