import test from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import { SCANDINAVIA, biomeFor, brightness } from "./biomes.mjs";
import { patchGround, patchLawn } from "./ground.mjs";

const library = new URL("../library/v7/surfaces/", import.meta.url);

test("biome scandinave réservé au trajet pilote", () => {
  assert.equal(biomeFor({}, true), SCANDINAVIA);
  assert.equal(biomeFor({}, false), null);
});

test("configuration déclarative complète et ressources déjà présentes", () => {
  const g = SCANDINAVIA.ground;
  for (const profile of ["low", "high", "ultra"]) {
    for (const [k, size] of Object.entries(g.sizes[profile])) {
      const file = new URL(`${g.layers[k]}/${size}/diff.webp`, library);
      assert.ok(existsSync(file), `${profile} ${k} : ${file.pathname}`);
    }
    assert.ok(SCANDINAVIA.edges[profile], profile);
  }
  assert.equal(SCANDINAVIA.grass.low, null, "Low : pas d'herbe 3D");
  for (const profile of ["high", "ultra"]) {
    const s = SCANDINAVIA.grass[profile];
    assert.ok(s.perCell > 0 && s.band[1] > s.band[0] && s.height[1] > s.height[0]);
  }
  assert.ok(SCANDINAVIA.grass.ultra.perCell > SCANDINAVIA.grass.high.perCell, "Ultra plus dense");
  // Fichiers exportés pour la démonstration (liste explicite).
  const exportList = readFileSync(new URL("../export-demo.py", import.meta.url), "utf8");
  for (const profile of ["low", "high", "ultra"])
    for (const [k, size] of Object.entries(g.sizes[profile]))
      assert.ok(exportList.includes(`${g.layers[k]}/${size}/diff`) || exportList.includes(`"${g.layers[k]}/"`), `${g.layers[k]}/${size} absent de l'export`);
});

test("luminosité des surfaces non éclairées : nuit, nuages et tunnel plus sombres", () => {
  const day = brightness(SCANDINAVIA, {});
  assert.equal(day, 1);
  const night = brightness(SCANDINAVIA, { darkness: 1 }),
    cloud = brightness(SCANDINAVIA, { cloud: 1 }),
    tunnel = brightness(SCANDINAVIA, { shelter: 1 });
  for (const k of [night, cloud, tunnel]) assert.ok(k > 0 && k < day);
  assert.ok(night < 0.25, "nuit : végétation sombre comme le sol éclairé");
});

function fakeShader(kind) {
  return {
    uniforms: {},
    vertexShader: "void main(){\n#include <fog_vertex>\n}",
    fragmentShader:
      kind === "road"
        ? "uniform sampler2D grass;\nvoid main(){\n vec3 x=lawn*vec3(1.23,1.19,1.03);\n float a=1.-.23*tracks; float r=.5-.08*tracks;\n}"
        : "void main(){\n#include <map_fragment>\n diffuseColor.rgb *= clamp(1.0 + v7Relief * (x), 0.55, 1.35);\n#include <fog_fragment>\n}",
  };
}

test("nuanceur du sol : couches, attribut et clé de programme propres", () => {
  const material = { onBeforeCompile: null, customProgramCacheKey: () => "v7-ground-relief", needsUpdate: false };
  patchGround(material, { maps: { dry: 1, soil: 2, rock: 3 }, biome: SCANDINAVIA, profile: "high", wet: { value: 0 } });
  const sh = fakeShader("ground");
  material.onBeforeCompile(sh);
  assert.match(sh.vertexShader, /attribute vec3 land;/);
  assert.match(sh.fragmentShader, /landDry/);
  assert.match(sh.fragmentShader, /landSoil/);
  assert.match(sh.fragmentShader, /landRock/);
  // V7.5 : teintes et dosages en uniformes partagés (TONE), fondus entre régions.
  assert.deepEqual(Object.keys(sh.uniforms).sort(), ["landDry", "landLush", "landMix", "landRock", "landSlope", "landSoil", "landSun", "landTintDry", "landTintRock", "landTintSoil", "landVeil", "landWet"]);
  assert.match(sh.fragmentShader, /uniform vec4 landMix, landSlope;/);
  assert.equal(material.customProgramCacheKey(), "v7-ground-relief-land75-high");
  // V7.3.1 : lecture lointaine, désaturation et brouillard progressif (complet à la limite : pas de plafond).
  assert.match(sh.fragmentShader, /distance\(cameraPosition, vLandWorld\)/);
  assert.match(sh.fragmentShader, /pow\(smoothstep\(fogNear, fogFar, vFogDepth\), 1\.60\)/);
  assert.doesNotMatch(sh.fragmentShader, /#include <fog_fragment>/);
  assert.match(sh.fragmentShader, /v7Relief \* \(1\.0 - 0\.85 \* smoothstep/);
  assert.ok(material.needsUpdate);
});

test("pelouse de la route : modifiée une seule fois, sans effet sur un nuanceur inattendu", () => {
  const material = { onBeforeCompile: null, userData: {}, needsUpdate: false };
  patchLawn(material, { dry: 1, biome: SCANDINAVIA, profile: "low" });
  patchLawn(material, { dry: 1, biome: SCANDINAVIA, profile: "low" });
  const sh = fakeShader("road");
  material.onBeforeCompile(sh);
  assert.equal(sh.fragmentShader.match(/landLawn\(lawn,p\)/g).length, 1);
  assert.match(sh.fragmentShader, /-0\.104\*tracks/); // traces de roulement atténuées (0,23 × 0,45)
  assert.match(sh.fragmentShader, /-0\.036\*tracks/);
  const other = fakeShader("ground");
  material.onBeforeCompile(other);
  assert.doesNotMatch(other.fragmentShader, /landLawn/);
});

test("V7.5 : teintes du sol de la Scandinavie identiques au biome V7.4 ; fondu entre deux régions", async () => {
  const { TONE, tone } = await import("./ground.mjs");
  const { REGIONS } = await import("../biomes/regions.mjs");
  tone([[SCANDINAVIA, 1]]);
  assert.deepEqual(TONE.landLush.value, SCANDINAVIA.ground.palette.lush);
  assert.deepEqual(TONE.landMix.value, [SCANDINAVIA.ground.mix.dry, SCANDINAVIA.ground.mix.soil, SCANDINAVIA.ground.mix.wet, SCANDINAVIA.saturation]);
  const med = REGIONS.mediterranean.landscape;
  tone([[SCANDINAVIA, 0.5], [med, 0.5]]);
  for (let i = 0; i < 3; i++)
    assert.ok(Math.abs(TONE.landLush.value[i] - (SCANDINAVIA.ground.palette.lush[i] + med.ground.palette.lush[i]) / 2) < 1e-9);
});
