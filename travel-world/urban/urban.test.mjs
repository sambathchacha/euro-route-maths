// V7.4 · tests ciblés de la bibliothèque urbaine : node --test travel-world/urban/urban.test.mjs
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import * as T from "three";
import { buildShape, triangles, CELL_SLOTS, GROUPS } from "./geometry.mjs";
import { TEMPLATES, MODEL_VARIANTS, STYLES, identityFor, paramsFor } from "./catalog.mjs";
import { createUrbanLibrary, setFiles, TIERS } from "./library.mjs";

const V74 = new URL("../library/v74/", import.meta.url);
const manifest = JSON.parse(readFileSync(new URL("manifest.json", V74), "utf8"));
const MiB = 1048576;

test("12 gabarits, 3 LOD, géométrie finie, sous les plafonds et décroissante", () => {
  assert.deepEqual(Object.keys(TEMPLATES), ["H1", "H2", "H3", "R1", "R2", "R3", "C1", "C2", "C3", "M1", "M2", "I1"]);
  for (const [k, t] of Object.entries(TEMPLATES)) for (const seed of [1, 2, 3, 7]) {
    const shape = t.shape(paramsFor(k, seed));
    const tris = [0, 1, 2].map(lod => {
      const r = buildShape(shape, lod);
      for (const [g, geo] of Object.entries(r.groups)) {
        assert.ok(GROUPS.includes(g), g);
        for (const v of geo.attributes.position.array) assert.ok(Number.isFinite(v), `${k} ${g} NaN`);
        for (const a of ["normal", "uv", "uv1", "aCell", "aLit"]) assert.ok(geo.attributes[a], `${k} ${g} ${a}`);
      }
      return triangles(r);
    });
    tris.forEach((n, lod) => assert.ok(n <= t.tri[lod], `${k}#${seed} LOD${lod} ${n} > ${t.tri[lod]}`));
    assert.ok(tris[0] >= tris[1] && tris[1] >= tris[2], `${k}#${seed} ${tris}`);
  }
});

test("faces orientées comme leurs normales (aucune face invisible, toits plats compris)", () => {
  const a = new T.Vector3(), b = new T.Vector3(), c = new T.Vector3(), n = new T.Vector3();
  for (const [k, t] of Object.entries(TEMPLATES)) for (let lod = 0; lod < 3; lod++) {
    const r = buildShape(t.shape(paramsFor(k, 1)), lod);
    for (const [g, geo] of Object.entries(r.groups)) {
      const p = geo.attributes.position, nn = geo.attributes.normal, ix = geo.index.array;
      let bad = 0;
      for (let i = 0; i < ix.length; i += 3) {
        a.fromBufferAttribute(p, ix[i]); b.fromBufferAttribute(p, ix[i + 1]); c.fromBufferAttribute(p, ix[i + 2]);
        const f = b.sub(a).cross(c.sub(a));
        if (f.lengthSq() < 1e-12) continue;
        if (f.dot(n.fromBufferAttribute(nn, ix[i])) < 0) bad++;
      }
      assert.equal(bad, 0, `${k} LOD${lod} ${g} : ${bad} faces inversées`);
    }
  }
});

test("identités déclaratives : cellules et surfaces existantes, recadrage limité", () => {
  let worst = 1;
  for (const style of Object.keys(STYLES)) for (const k of Object.keys(TEMPLATES)) {
    const ident = identityFor(style, k, 1);
    for (const [g, spec] of Object.entries(ident)) {
      if (spec.surface) {
        const s = spec.surface.startsWith("v7:") ? manifest.reuse[spec.surface.slice(3)] : manifest.surfaces[spec.surface];
        assert.ok(s, `${style}/${k}/${g} : ${spec.surface}`);
      }
      if (spec.atlas) {
        const at = manifest.atlases[spec.atlas];
        assert.ok(at, spec.atlas);
        CELL_SLOTS[g].forEach((slot, i) => {
          const c = at.cells[spec.cells[i] ?? spec.cells[0]];
          assert.ok(c, `${style}/${k}/${g} : ${spec.cells[i]}`);
          if (slot.aspect) worst = Math.min(worst, Math.min(c.h / c.w / slot.aspect, slot.aspect / (c.h / c.w)));
        });
      }
    }
  }
  // part de la cellule conservée par le recadrage centré (jamais d'étirement)
  assert.ok(worst >= 0.6, `recadrage ${worst}`);
});

test("aucun modèle en quarantaine ou exclu, crédits CC BY complets", () => {
  const banned = ["supermarket-building", "low-poly-pbr-city-house", "european-building-facades", "oslo-opera-house"];
  const text = readFileSync(new URL("manifest.json", V74), "utf8") + readFileSync(new URL("catalog.mjs", import.meta.url), "utf8");
  for (const b of banned) assert.ok(!text.includes(b), b);
  assert.deepEqual(Object.keys(manifest.models).sort(), ["facade_brick_bay", "panel_block", "sawtooth_sheds", "townhouse_quoins"]);
  for (const [id, m] of Object.entries(manifest.models)) {
    assert.equal(m.source.license, "CC BY 4.0", id);
    assert.ok(m.source.author && m.source.modifications, id);
  }
  for (const v of Object.values(MODEL_VARIANTS)) assert.ok(manifest.models[v.model], v.model);
  const lic = readFileSync(new URL("LICENCES.md", V74), "utf8");
  for (const m of Object.values(manifest.models)) for (const part of [m.source.author.split(" (")[0], m.source.page]) assert.ok(lic.includes(part), part);
});

test("manifeste : chaque fichier livré existe, taille et empreinte exactes", () => {
  for (const [rel, f] of Object.entries(manifest.files)) {
    const url = new URL(rel, V74);
    assert.ok(existsSync(url), rel);
    const buf = readFileSync(url);
    assert.equal(buf.length, f.bytes, rel);
    assert.equal(createHash("sha256").update(buf).digest("hex"), f.sha256, rel);
  }
  // aucun fichier v74 hors manifeste (hors rapports et documentation)
  const walk = d => readdirSync(d, { withFileTypes: true }).flatMap(e => (e.isDirectory() ? walk(new URL(e.name + "/", d)) : [new URL(e.name, d)]));
  for (const u of walk(V74)) {
    const rel = u.href.slice(V74.href.length);
    if (/\.(webp|glb)$/.test(rel)) assert.ok(manifest.files[rel], rel);
  }
});

test("budgets V7 : jeu nordique par défaut sous le lot « batiments », sans hausse des plafonds", () => {
  const lot = { low: 1.2 * 4 / 9, high: 1.2, ultra: 2.4 };
  for (const p of ["low", "high", "ultra"]) {
    const { bytes, files } = setFiles(manifest, p);
    assert.ok(files.every(f => manifest.files[f]), p);
    assert.ok(bytes / MiB <= lot[p], `${p} ${(bytes / MiB).toFixed(3)} Mio > ${lot[p]}`);
  }
  // textures résidentes estimées pour la bibliothèque complète (toutes identités) : au plus 60 % du plafond V7
  const cap = { low: 48, high: 96, ultra: 192 };
  const all = { surfaces: Object.keys(manifest.surfaces), reuse: ["RoofingTiles012C", "Grass004"], atlases: Object.keys(manifest.atlases), models: [] };
  for (const p of ["low", "high", "ultra"]) {
    const final = new Map();
    for (const f of setFiles(manifest, p, all).files) {
      const m = f.match(/^(.*?)(?:\/(\d+)\/(\w+)|\/(\w+)_(\d+))\.webp$/);
      if (!m) continue;
      const key = m[2] ? m[1] + "/" + m[3] : m[1] + "/" + m[4];
      const size = +(m[2] || m[5]);
      if (!final.has(key) || final.get(key) < size) final.set(key, size);
    }
    let gpu = 0;
    for (const [key, s] of final) gpu += s * s * (/retail|docks/.test(key) ? 0.5 : 1) * 4 * 4 / 3;
    console.log(`  textures résidentes, bibliothèque complète ${p} : ${(gpu / MiB).toFixed(1)} Mio / ${cap[p]}`);
    assert.ok(gpu / MiB <= cap[p] * 0.6, `${p} ${(gpu / MiB).toFixed(1)} Mio`);
  }
  assert.deepEqual(Object.keys(TIERS), ["low", "high", "ultra"]);
});

test("bibliothèque : identité changée sans reconstruire la géométrie, partage et libération", async () => {
  globalThis.Image = class { set src(v) { setTimeout(() => this.onerror?.(), 0); } };
  const lib = await createUrbanLibrary({ profile: "high", baseURL: V74.href, fetchJSON: async () => manifest });
  const a = lib.building({ template: "H1", style: "stockholm", seed: 4 });
  const b = lib.building({ template: "H1", style: "oslo", seed: 4 });
  const geos = o => { const out = []; o.traverse(x => x.isMesh && out.push(x.geometry)); return out; };
  // même forme : géométries partagées entre deux identités différentes
  assert.deepEqual(geos(a.object), geos(b.object));
  const before = geos(a.object), mats = [];
  a.object.traverse(x => x.isMesh && mats.push(x.material));
  a.setIdentity("oslo");
  assert.deepEqual(geos(a.object), before);
  const after = [];
  a.object.traverse(x => x.isMesh && after.push(x.material));
  assert.notDeepEqual(after, mats);
  // matériaux mutualisés : mêmes objets pour la même identité
  const bm = [];
  b.object.traverse(x => x.isMesh && bm.push(x.material));
  assert.deepEqual(after, bm);
  assert.equal(lib.stats().geometries, 3);
  a.dispose();
  assert.equal(lib.stats().geometries, 3);
  b.dispose();
  assert.equal(lib.stats().geometries, 0);
  // instances : un InstancedMesh par groupe et par LOD, sélection selon la distance
  const set = lib.instanced({ template: "R3", style: "stockholm", seed: 5 }, [{ x: 0, z: 0 }, { x: 400, z: 0 }]);
  const cam = new T.PerspectiveCamera();
  set.object.updateMatrixWorld();
  set.update(cam);
  const counts = {};
  set.object.children.forEach(im => (counts[im.count] = (counts[im.count] || 0) + 1));
  assert.ok(counts[1] > 0, "chaque instance tombe dans un seul LOD");
  set.dispose();
  lib.dispose();
  assert.equal(lib.stats().materials, 0);
});

test("fournisseur du moteur urbain : lots tenus dans leur emprise, secteur fusionné et libéré", async () => {
  const { lotConfig, lotBounds, createBuildingProvider, LIMITS } = await import("./provider.mjs");
  // dimensions des bandes du plan V7.4 de Codex (Z1–Z4, parvis) et lots raccourcis près d'un pont
  const sizes = [[17, 14], [16, 13], [18, 24], [16, 18], [16.5, 12], [11, 14]];
  const lots = [];
  let id = 0;
  for (const type of Object.keys(TEMPLATES)) for (const [w, d] of sizes) for (const floors of [1, 4, 9])
    lots.push({ id: "l" + id++, city: id % 2 ? "stockholm" : "oslo", zone: "Z4", type, variant: id % 4, color: 0xd99854, floors, width: w, depth: d, height: floors * 3.1 + 1, s: 0, u: 0, matrix: new T.Matrix4() });
  let fallback = 0;
  for (const lot of lots) {
    const c = lotConfig(lot);
    assert.ok(c, lot.type);
    if (c.fallback) fallback++;
    else if (lot.width >= 16 && !(lot.type === "M2" && lot.depth < 14) && !(/^C[12]$/.test(lot.type) && lot.depth < 13)) assert.equal(c.template, lot.type);
    const b = lotBounds(c);
    assert.ok(b.max[0] - b.min[0] <= lot.width + LIMITS.MARGIN + 1e-6, `${lot.type} ${lot.width} largeur`);
    assert.ok(b.min[2] >= -lot.depth / 2 - 1e-6, `${lot.type} arrière`);
    assert.ok(b.max[2] <= lot.depth / 2 + LIMITS.FRONT + 1e-6, `${lot.type} saillie`);
    assert.deepEqual(lotConfig(lot).params, c.params, "déterministe");
  }
  assert.ok(fallback / lots.length < 0.25, `replis ${fallback}`);
  globalThis.Image = class { set src(v) { setTimeout(() => this.onerror?.(), 0); } };
  const provider = await createBuildingProvider({ profile: "high", baseURL: V74.href, fetchJSON: async () => manifest });
  const sector = lots.filter(l => l.width === 17).slice(0, 12);
  const near = provider.buildSector({ lots: sector, profile: "high", detail: true });
  const far = provider.buildSector({ lots: sector, profile: "high", detail: false });
  // 12 gabarits différents et 2 villes dans un même secteur (pire cas) : un maillage par matériau partagé,
  // contre une dizaine par bâtiment sans fusion
  assert.ok(near.root.children.length <= 30, `appels ${near.root.children.length}`);
  assert.ok(far.root.children.length < near.root.children.length);
  assert.equal(provider.buildSector({ lots: sector, profile: "low", detail: true }), null, "profil différent → volumes du moteur");
  near.release(); near.release(); far.release();
  assert.equal(provider.stats().sectors, 0);
  provider.dispose();
});
