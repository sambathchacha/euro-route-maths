// V7.4 · contrôle des budgets de la bibliothèque urbaine (réseau et textures résidentes), sans navigateur.
// Usage : node check-urban-budgets.mjs [../v74]   (code de sortie 1 si un plafond est dépassé)
import fs from "node:fs";
import path from "node:path";
import { setFiles, TIERS } from "../../urban/library.mjs";
import { TEMPLATES } from "../../urban/catalog.mjs";

const V74 = path.resolve(process.argv[2] || new URL("../v74", import.meta.url).pathname);
const manifest = JSON.parse(fs.readFileSync(path.join(V74, "manifest.json"), "utf8"));
const MiB = 1048576;
// Lot « batiments » V7 (docs/PLAN_GRAPHIQUE_V7.md) : 1,2 Mio en High, ×4/9 en Low, ×2 en Ultra. Textures résidentes V7.
const LOT = { low: 1.2 * 4 / 9, high: 1.2, ultra: 2.4 };
const RESIDENT = { low: 48, high: 96, ultra: 192 };
const sets = {
  "jeu nordique par défaut": manifest.defaultSet,
  "bibliothèque complète (toutes identités)": { surfaces: Object.keys(manifest.surfaces), reuse: ["RoofingTiles012C", "Grass004"], atlases: Object.keys(manifest.atlases), models: [] },
  "variantes GLB (option)": { models: Object.keys(manifest.models) },
};
function resident(files) {
  const final = new Map();
  for (const f of files) {
    const m = f.match(/^(.*?)(?:\/(\d+)\/(\w+)|\/(\w+)_(\d+))\.webp$/);
    if (!m) continue;
    const key = m[2] ? m[1] + "/" + m[3] : m[1] + "/" + m[4], size = +(m[2] || m[5]);
    if (!final.has(key) || final.get(key) < size) final.set(key, size);
  }
  let b = 0;
  for (const [k, s] of final) b += s * s * (/retail|docks|Concrete034|CorrugatedSteel009|PavingStones150/.test(k) ? 0.5 : 1) * 4 * 4 / 3;
  return b;
}
let fail = false;
for (const p of Object.keys(TIERS)) {
  console.log(`\n${p}`);
  for (const [name, set] of Object.entries(sets)) {
    const { files, bytes } = setFiles(manifest, p, set);
    const missing = files.filter(f => !manifest.files[f]);
    const gpu = resident(files);
    const lotOk = name !== "jeu nordique par défaut" || bytes / MiB <= LOT[p];
    const gpuOk = gpu / MiB <= RESIDENT[p] * 0.6;
    if (!lotOk || !gpuOk || missing.length) fail = true;
    console.log(`  ${name.padEnd(42)} réseau ${(bytes / MiB).toFixed(3)} Mio${name === "jeu nordique par défaut" ? ` / lot ${LOT[p].toFixed(3)}` : ""} · textures ≈ ${(gpu / MiB).toFixed(1)} / ${RESIDENT[p]} Mio · ${files.length} fichiers${missing.length ? ` · ${missing.length} ABSENTS` : ""}${lotOk && gpuOk ? "" : " · DÉPASSEMENT"}`);
  }
}
console.log("\nTriangles plafonnés par gabarit (LOD0 / LOD1 / LOD2) :");
for (const [k, t] of Object.entries(TEMPLATES)) console.log(`  ${k} ${t.name.padEnd(36)} ${t.tri.join(" / ")}`);
process.exit(fail ? 1 : 0);
