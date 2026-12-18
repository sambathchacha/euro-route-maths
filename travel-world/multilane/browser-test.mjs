/* Test navigateur de la scène multivoie : budgets V7, erreurs de page, captures.
 * Depuis la racine : node travel-world/multilane/browser-test.mjs [--shots dossier]
 * Sert le dépôt sur un port local, ouvre demo.html (Chromium + SwiftShader : rendu logiciel, les durées ne
 * représentent PAS un GPU mobile ; seuls appels de dessin, triangles et mémoire sont comparables). */
import http from "node:http";
import fs from "node:fs";
import path from "node:path";
import { createRequire } from "node:module";

const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const root = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const shots = process.argv.includes("--shots") ? process.argv[process.argv.indexOf("--shots") + 1] : null;
const BUDGET = { low: { calls: 120, triangles: 180e3 }, high: { calls: 190, triangles: 420e3 }, ultra: { calls: 280, triangles: 850e3 } };
const TYPES = { ".html": "text/html", ".mjs": "text/javascript", ".js": "text/javascript", ".glb": "model/gltf-binary", ".png": "image/png", ".jpg": "image/jpeg", ".json": "application/json" };

const server = http.createServer((req, res) => {
  const file = path.join(root, decodeURIComponent(new URL(req.url, "http://x").pathname));
  if (!file.startsWith(root) || !fs.existsSync(file) || fs.statSync(file).isDirectory()) return res.writeHead(404).end();
  res.writeHead(200, { "content-type": TYPES[path.extname(file)] || "application/octet-stream" });
  fs.createReadStream(file).pipe(res);
});
await new Promise((r) => server.listen(0, "127.0.0.1", r));
const base = `http://127.0.0.1:${server.address().port}/travel-world/multilane/demo.html?auto=0&hud=0`;

// Points de contrôle : un par profil de route, plus l'échangeur et l'aire de repos.
const CASES = [
  { track: "demo", s: 150, label: "1x1-acces" },
  { track: "demo", s: 420, label: "2+1" },
  { track: "demo", s: 860, label: "2x2-sortie" },
  { track: "demo", s: 1000, label: "echangeur" },
  { track: "demo", s: 1450, label: "2x3" },
  { track: "demo", s: 1860, label: "aire" },
  { track: "e18", s: 40, label: "e18-stockholm" },
  { track: "e18", s: 383, label: "e18-arret-383" },
  { track: "e18", s: 790, label: "e18-tunnel-1x1" },
  { track: "e18", s: 1320, label: "e18-askim" },
];
const browser = await chromium.launch({ args: ["--enable-unsafe-swiftshader", "--use-gl=angle", "--use-angle=swiftshader"] });
const rows = [],
  failures = [];
for (const profile of ["low", "high", "ultra"])
  for (const variant of ["", "&reverse=1", "&classic=1"]) {
    if (variant === "&classic=1" && profile !== "high") continue;
    for (const track of ["demo", "e18"]) {
      const page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
      const errors = [];
      page.on("pageerror", (e) => errors.push(e.message));
      page.on("console", (m) => m.type() === "error" && errors.push(m.text()));
      await page.goto(`${base}&profile=${profile}&track=${track}${variant}`);
      await page.waitForFunction(() => window.ML, null, { timeout: 90000 });
      await page.evaluate(() => ML.ready);
      for (const c of CASES.filter((c) => c.track === track)) {
        const st = await page.evaluate(async (x) => {
          ML.seek(x);
          ML.advance(3);
          return ML.stats();
        }, c.s);
        const row = { profile, variant: variant.slice(1) || "aller", label: c.label, ...st };
        rows.push(row);
        const b = BUDGET[profile];
        if (st.calls > b.calls) failures.push(`${profile} ${c.label} : ${st.calls} appels > ${b.calls}`);
        if (st.triangles > b.triangles) failures.push(`${profile} ${c.label} : ${st.triangles} triangles > ${b.triangles}`);
        if (shots && (profile === "high" || c.label === "echangeur"))
          await page.screenshot({ path: path.join(shots, `${c.label}-${profile}${variant.replace(/[&=]/g, "-")}.png`) });
      }
      if (errors.length) failures.push(`${profile} ${track}${variant} : ${errors.slice(0, 3).join(" | ")}`);
      await page.close();
    }
  }
await browser.close();
server.close();

const fmt = (r) =>
  [r.profile, r.variant, r.label, r.type, r.calls, Math.round(r.triangles / 1000) + "k", r.vehicles, (r.roadBytes / 1048576).toFixed(2) + " Mo", r.simMsPerFrame?.toFixed(2)].join("\t");
console.log("profil\tvariante\tpoint\ttype\tappels\ttriangles\tvéhicules\tchaussée\tsim ms/image");
rows.forEach((r) => console.log(fmt(r)));
if (failures.length) {
  console.error("ÉCHECS :\n" + failures.join("\n"));
  process.exit(1);
}
console.log(`OK : ${rows.length} mesures, budgets V7 respectés, aucune erreur de page.`);
