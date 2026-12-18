// V7.4 · manifeste de la bibliothèque urbaine (travel-world/library/v74/manifest.json)
// Usage : node build-urban-manifest.mjs <v74>
// Rassemble les rapports des trois étapes (surfaces, atlas, modèles), les empreintes de chaque fichier livré,
// les réutilisations V7, les licences et le jeu nordique par défaut.
import fs from "node:fs";
import path from "node:path";
import crypto from "node:crypto";
import sharp from "sharp";

const V74 = path.resolve(process.argv[2] || "../v74");
const V7 = path.resolve(V74, "../v7");
const read = f => JSON.parse(fs.readFileSync(path.join(V74, "reports", f), "utf8"));
const sha = f => crypto.createHash("sha256").update(fs.readFileSync(f)).digest("hex");
const files = {};
const add = (rel, abs = path.join(V74, rel)) => (files[rel] = { bytes: fs.statSync(abs).size, sha256: sha(abs) });
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(path.join(d, e.name)) : [path.join(d, e.name)]));
for (const f of walk(V74)) {
  const rel = path.relative(V74, f).split(path.sep).join("/");
  if (/\.(webp|glb)$/.test(rel)) add(rel);
}
async function meanLum(abs) {
  const { data, info } = await sharp(abs).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  let s = 0;
  for (let i = 0; i < data.length; i += info.channels) s += 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2];
  return +(s / (data.length / info.channels) / 255).toFixed(4);
}
const sizesOf = dir => {
  const out = {};
  for (const s of fs.readdirSync(dir)) for (const f of fs.readdirSync(path.join(dir, s))) (out[f.replace(".webp", "")] ||= []).push(+s);
  for (const k in out) out[k].sort((a, b) => b - a);
  return out;
};

const SOURCES = {
  ambientCG: { provider: "ambientCG", license: "CC0 1.0", url: id => `https://ambientcg.com/view?id=${id}` },
  polyhaven: { provider: "Poly Haven", license: "CC0 1.0", url: id => `https://polyhaven.com/a/${id}` },
};
const surfaces = {};
for (const s of read("surfaces.json")) {
  const dir = `surfaces/${s.id}`;
  const src = /^[A-Z]/.test(s.id) ? SOURCES.ambientCG : SOURCES.polyhaven;
  surfaces[s.id] = {
    dir, use: s.use, tile: s.tile, aspect: s.aspect || 1, metal: !!s.metal, sizes: sizesOf(path.join(V74, dir)),
    meanLum: await meanLum(path.join(V74, dir, "256/diff.webp")),
    source: { provider: src.provider, page: src.url(s.id), license: src.license, masters: s.masters },
  };
}
// Réutilisation des surfaces V7 (aucune copie) : chemins relatifs à v74/
const reuse = {};
for (const [id, tile, use] of [["RoofingTiles012C", 2.5, "tuiles rouges (lot V7 batiments)"], ["Grass004", 2.0, "toiture végétalisée"], ["asphalt_02", 4.0, "chaussée (scène de démonstration)"], ["PavingStones150", 2.0, ""]]) {
  const dir7 = path.join(V7, "surfaces", id);
  if (!fs.existsSync(dir7)) continue;
  const dir = `../v7/surfaces/${id}`;
  for (const f of walk(dir7)) add(path.relative(V74, f).split(path.sep).join("/"), f);
  reuse[id] = { dir, tile, aspect: 1, use, sizes: sizesOf(dir7), meanLum: await meanLum(path.join(dir7, "256/diff.webp")), source: "library/v7/manifest.json" };
}
const at = read("atlases.json");
const atlases = {};
const cellsDef = JSON.parse(fs.readFileSync(new URL("./urban-cells.json", import.meta.url), "utf8"));
for (const [id, a] of Object.entries(at.atlases)) {
  const sizes = {};
  for (const f of Object.keys(a.files)) { const [, m, s] = f.match(/^(\w+?)_(\d+)\.webp$/); (sizes[m] ||= []).push(+s); }
  for (const k in sizes) sizes[k].sort((x, y) => y - x);
  const cells = {};
  for (const [cid, c] of Object.entries(a.cells || {})) cells[cid] = { kind: c.kind, uv: c.uv, w: c.w, h: c.h, glass: c.glass };
  atlases[id] = {
    sizes, cells, master: { file: a.file, bytes: a.bytes, sha256: a.sha256, size: a.size },
    emissive: !!sizes.emi, metal: cellsDef[id]?.metal ?? (id === "balcony_railing" ? 0.85 : undefined),
    alpha: id === "balcony_railing" ? "alphaTest 0,5, double face" : undefined,
    clean: a.clean,
    source: { provider: "Gemini (Google), images générées pour Euro-Route Maths", license: "Ressource du projet, voir LICENCES.md", drive: "EuroRoute-V7/V7.4_Urbain/Atlas" },
  };
}
const models = {};
// modifications apportées (exigence CC BY) ; titre, auteur et page viennent des métadonnées du maître
const CHANGES = {
  facade_brick_bay: "deux travées extraites (LOD0 et LOD1 de l'auteur), pièce de corniche flottante retirée, recentrage, textures WebP",
  townhouse_quoins: "échelle 0,65, verre réaffecté au matériau urbain partagé, textures WebP",
  panel_block: "mur réaffecté au matériau urbain repeint (UV en mètres), LOD1 simplifié, textures WebP",
  sawtooth_sheds: "échelle 0,181, simplification, textures WebP",
};
for (const m of read("models.json")) {
  models[m.id] = {
    lods: m.lods.map(l => ({ file: l.file, bytes: l.bytes, tris: l.tris, size: l.size })),
    textures: m.textures,
    source: { provider: "Sketchfab", author: m.author, title: m.title, page: m.page, license: m.license, master: m.master, modifications: CHANGES[m.id] },
  };
  // les textures des GLB sont externes : leurs paliers sont déjà dans files[]
}
add("masks/ao_ground.webp");
const masks = { ao_ground: { ...at.masks.ao_ground, file: "masks/ao_ground.webp", derivedFrom: "atlas plinth (decal_ground_ao.jpg)" } };

// Jeu nordique par défaut (Stockholm, Oslo) : ce qu'il faut pour les 12 gabarits sans variante GLB
const defaultSet = {
  region: "Scandinavie (Stockholm, Oslo)",
  surfaces: ["Plaster001", "Bricks051", "Concrete034", "Metal032", "WoodSiding001", "roof_slates_02", "CorrugatedSteel005", "Facade021C", "Facade011"],
  reuse: ["RoofingTiles012C", "Grass004"],
  atlases: ["windows_historic", "windows_residential", "windows_commercial", "retail_front", "industrial_docks", "balcony_railing", "plinth"],
  models: [],
  note: "Variantes GLB, PavingStones150, Facade022C, Bricks, CorrugatedSteel009, corrugated_iron, wood_inlaid_concrete_wall : à la demande.",
};
const manifest = {
  name: "Euro-Route V7.4 · bibliothèque urbaine modulaire",
  version: "7.4.0-prep.1",
  generated: new Date().toISOString().slice(0, 10),
  conventions: {
    units: "mètre, Y vers le haut, pivot au pied, façade principale vers +Z",
    textures: "WebP ; diff sRGB ; nor OpenGL +Y ; orm = R occlusion, G rugosité, B métal ; emi = vitrages seuls",
    uv: "uv atlas [u0, v0, du, dv] avec flipY (v depuis le bas), glass relatif à la cellule",
    ao: "rampe universelle masks/ao_ground.webp sur uv1.y = hauteur / meters (distincte des soubassements)",
    profiles: ["low", "high", "ultra"],
  },
  budgetsRef: "docs/PLAN_GRAPHIQUE_V7.md (lot batiments)",
  defaultSet, surfaces, reuse, atlases, models, masks, files,
};
fs.writeFileSync(path.join(V74, "manifest.json"), JSON.stringify(manifest, null, 1) + "\n");
const tot = Object.values(files).reduce((s, f) => s + f.bytes, 0);
console.log(`manifest : ${Object.keys(files).length} fichiers, ${(tot / 1048576).toFixed(2)} Mio (dont réutilisation V7)`);
