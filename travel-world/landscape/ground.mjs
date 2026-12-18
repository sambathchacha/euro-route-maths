/* V7.3 : sol naturel de la prairie. Le nuanceur mélange progressivement herbe (deux échelles), herbe sèche, sous-bois
 * et roche à partir de la position monde, sans nouvelle géométrie ni appel de dessin. Les masques viennent :
 * - d'un bruit de valeur (plaques de 5 à 50 m, couleur et densité) ;
 * - de l'attribut `land` des bandes : ombre des arbres, densité de la forêt, pente analytique du relief.
 * La couleur du matériau porte la luminosité commune (jour, nuit, nuages, tunnel), comme en V7.2. */

const v3 = (a) => `vec3(${a.map((x) => x.toFixed(3)).join(",")})`;

/* V7.5 : teintes et dosages du sol en uniformes partagés (prairie et pelouse des abords), et non plus en constantes du
 * nuanceur : un même matériau sert plusieurs régions, et la région change en douceur le long du trajet (tone()). */
export const TONE = {
  landLush: { value: [1, 1, 1] },
  landSun: { value: [1, 1, 1] },
  landTintDry: { value: [1, 1, 1] },
  landTintSoil: { value: [1, 1, 1] },
  landTintRock: { value: [1, 1, 1] },
  landVeil: { value: [1, 1, 1] },
  landMix: { value: [0, 0, 0, 1] }, // herbe sèche, sous-bois, pluie, saturation
  landSlope: { value: [0.5, 0.85, 0.66, 0.76] }, // roche : pente (début, fin), affleurements (début, fin)
};
const set = (u, v) => {
  for (let i = 0; i < v.length; i++) u.value[i] = v[i];
};
/* Teintes d'un biome, ou moyenne pondérée de plusieurs : [[biome, poids], …]. */
export function tone(list) {
  const acc = (get, n) => {
    const out = Array(n).fill(0);
    for (const [b, w] of list) get(b).forEach((x, i) => (out[i] += x * w));
    return out;
  };
  set(TONE.landLush, acc((b) => b.ground.palette.lush, 3));
  set(TONE.landSun, acc((b) => b.ground.palette.sun, 3));
  set(TONE.landTintDry, acc((b) => b.ground.palette.dry, 3));
  set(TONE.landTintSoil, acc((b) => b.ground.palette.soil, 3));
  set(TONE.landTintRock, acc((b) => b.ground.palette.rock, 3));
  set(TONE.landVeil, acc((b) => b.veil, 3));
  set(TONE.landMix, acc((b) => [b.ground.mix.dry, b.ground.mix.soil, b.ground.mix.wet, b.saturation ?? 1], 4));
  set(TONE.landSlope, acc((b) => [...b.ground.mix.rockSlope, ...b.ground.mix.outcrop], 4));
}
const TONE_GLSL = "uniform vec3 landLush, landSun, landTintDry, landTintSoil, landTintRock, landVeil;\nuniform vec4 landMix, landSlope;\n";

export function patchGround(material, { maps, biome, profile, wet }) {
  const g = biome.ground,
    p = g.palette,
    m = g.mix,
    s = g.scale,
    d = biome.distance ?? { fogCurve: 1, tint: 0, from: 1e5, to: 2e5, scale: 1 },
    sat = biome.saturation ?? 1;
  const previous = material.onBeforeCompile;
  const uniforms = {
    landDry: { value: maps.dry },
    landSoil: { value: maps.soil },
    landRock: { value: maps.rock },
    landWet: wet,
    ...TONE,
  };
  material.onBeforeCompile = (sh, renderer) => {
    previous?.call(material, sh, renderer);
    Object.assign(sh.uniforms, uniforms);
    sh.vertexShader =
      "attribute vec3 land;\nvarying vec3 vLandWorld;\nvarying vec3 vLand;\n" +
      sh.vertexShader.replace(
        "#include <fog_vertex>",
        "#include <fog_vertex>\n vLandWorld = (modelMatrix * vec4(transformed, 1.0)).xyz;\n vLand = land;",
      );
    sh.fragmentShader =
      (profile === "low" ? "#define LAND_LEAN\n" : "") +
      `uniform sampler2D landDry, landSoil, landRock;
uniform float landWet;
${TONE_GLSL}varying vec3 vLandWorld;
varying vec3 vLand;
float landHash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float landNoise(vec2 q){
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(landHash(i), landHash(i + vec2(1, 0)), f.x), mix(landHash(i + vec2(0, 1)), landHash(i + 1.0), f.x), f.y);
}
` +
      sh.fragmentShader.replace(
        "#include <map_fragment>",
        `#include <map_fragment>
        #ifdef USE_MAP
        {
          vec2 w = vLandWorld.xz;
          float macro = landNoise(w * 0.031) * 0.6 + landNoise(w * 0.083 + 3.1) * 0.4;
          float meso = landNoise(w * 0.19 + 7.3);
          // Herbe : seconde lecture tournée à une autre échelle, mêlée par plaques (répétition cassée).
          #ifdef LAND_LEAN
          vec3 col = sampledDiffuseColor.rgb;
          #else
          vec3 second = texture2D(map, mat2(0.8, -0.6, 0.6, 0.8) * w / ${s.grass2.toFixed(2)}).rgb;
          vec3 col = mix(sampledDiffuseColor.rgb, second, 0.3 + 0.4 * smoothstep(0.3, 0.7, meso));
          #endif
          col *= mix(landLush, landSun, smoothstep(0.25, 0.8, macro));
          col *= 0.9 + 0.2 * landNoise(w * 0.73 + 1.7);
          // Herbe sèche en plaques claires.
          vec3 dry = texture2D(landDry, w / ${s.dry.toFixed(2)}).rgb * landTintDry;
          col = mix(col, dry, smoothstep(0.5, 0.78, macro * 0.7 + meso * 0.3) * landMix.x);
          // Sous-bois : sous les arbres et par plaques dans la forêt dense, bord irrégulier.
          vec3 soil = texture2D(landSoil, w / ${s.soil.toFixed(2)}).rgb * landTintSoil;
          float under = 1.0 - smoothstep(0.5, 0.97, vLand.x + (meso - 0.5) * 0.18);
          float forest = smoothstep(0.55, 0.95, vLand.y) * smoothstep(0.32, 0.7, meso + macro * 0.3);
          col = mix(col, soil, clamp(under * 1.25 + forest * 0.6, 0.0, 1.0) * landMix.y);
          // Roche : pentes raides et affleurements sur pente moyenne.
          float slope = vLand.z + (meso - 0.5) * 0.2;
          float rocky = smoothstep(landSlope.x, landSlope.y, slope);
          rocky = max(rocky, smoothstep(landSlope.z, landSlope.w, landNoise(w * 0.085 + 11.0)) * smoothstep(0.16, 0.36, slope));
          // V7.3.1 : au loin, la roche (texture très contrastée) dessinait un quadrillage sur les collines : elle
          // s'efface et ne reste que sur les affleurements proches.
          float far = smoothstep(${d.from.toFixed(1)}, ${d.to.toFixed(1)}, distance(cameraPosition, vLandWorld));
          rocky *= 1.0 - 0.85 * far;
          vec3 rock = texture2D(landRock, w / ${s.rock.toFixed(2)}).rgb * landTintRock;
          col = mix(col, rock, rocky);
          // Pluie : sol plus sombre et plus saturé.
          col *= 1.0 - landMix.z * landWet;
          // V7.3.1 : au loin (collines), relecture tournée à grande échelle et teinte lente : le motif de l'herbe ne
          // se répète plus en damier sur les pentes. Low : teinte seule, sans lecture supplémentaire.
          #ifndef LAND_LEAN
          vec3 wide = texture2D(map, mat2(0.6, 0.8, -0.8, 0.6) * w / ${(s.grass2 * d.scale).toFixed(2)}).rgb * landLush;
          col = mix(col, mix(col, wide, 1.0 - rocky), far * 0.55);
          #endif
          col *= mix(1.0, 0.84 + 0.32 * landNoise(w * 0.011 + 5.0), far);
          col = mix(vec3(dot(col, vec3(0.2126, 0.7152, 0.0722))), col, landMix.w);
          diffuseColor.rgb = diffuse * col;
        }
        #endif`,
      )
      // V7.3.1 : le relief V7 (carte de normales répétée) dessinait un quadrillage sur les collines : il s'efface au
      // loin. Sans effet si le nuanceur V7 change.
      .replace(
        "diffuseColor.rgb *= clamp(1.0 + v7Relief *",
        `diffuseColor.rgb *= clamp(1.0 + v7Relief * (1.0 - 0.85 * smoothstep(${(d.from * 0.8).toFixed(1)}, ${(d.to * 0.8).toFixed(1)}, distance(cameraPosition, vLandWorld))) *`,
      )
      .replace(
        "#include <fog_fragment>",
        `#ifdef USE_FOG
          float fogFactor = pow(smoothstep(fogNear, fogFar, vFogDepth), ${d.fogCurve.toFixed(2)});
          gl_FragColor.rgb = mix(gl_FragColor.rgb, fogColor * mix(vec3(1.0), landVeil, ${d.tint.toFixed(2)}), fogFactor);
        #endif`,
      );
  };
  const key = material.customProgramCacheKey?.() ?? "";
  material.customProgramCacheKey = () => key + "-land75-" + profile;
  material.needsUpdate = true;
  return uniforms;
}

/* V7.3 : pelouse des abords dessinée par le nuanceur de la chaussée (road-realism) : mêmes variations que la prairie
 * (deux échelles, teinte, herbe sèche), calculées dans le repère de la route. Aucune autre partie de la route ne change. */
export function patchLawn(material, { dry, biome, profile }) {
  if (!material || material.userData.v73Lawn) return;
  material.userData.v73Lawn = true;
  const g = biome.ground,
    p = g.palette,
    s = g.scale,
    tracks = biome.road?.tracks ?? 1;
  const previous = material.onBeforeCompile;
  material.onBeforeCompile = (sh, renderer) => {
    previous?.call(material, sh, renderer);
    if (!sh.fragmentShader.includes("lawn*vec3(1.23,1.19,1.03)")) return; // nuanceur inattendu : pelouse V7.2
    sh.uniforms.landDry = { value: dry };
    Object.assign(sh.uniforms, TONE);
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "void main()",
        `uniform sampler2D landDry;
${TONE_GLSL}float landHash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
float landNoise(vec2 q){
  vec2 i = floor(q), f = fract(q);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(landHash(i), landHash(i + vec2(1, 0)), f.x), mix(landHash(i + vec2(0, 1)), landHash(i + 1.0), f.x), f.y);
}
vec3 landLawn(vec3 lawn, vec2 q){
  float macro = landNoise(q * 0.031) * 0.6 + landNoise(q * 0.083 + 3.1) * 0.4;
  float meso = landNoise(q * 0.19 + 7.3);
  vec3 second = texture2D(grass, mat2(0.8, -0.6, 0.6, 0.8) * q / ${s.grass2.toFixed(2)}).rgb;
  vec3 c = mix(lawn, second, 0.3 + 0.4 * smoothstep(0.3, 0.7, meso));
  c *= mix(landLush, landSun, smoothstep(0.25, 0.8, macro)) * (0.9 + 0.2 * landNoise(q * 0.73 + 1.7));
  vec3 dry = texture2D(landDry, q / ${s.dry.toFixed(2)}).rgb * landTintDry;
  c = mix(c, dry, smoothstep(0.5, 0.78, macro * 0.7 + meso * 0.3) * landMix.x);
  return mix(vec3(dot(c, vec3(0.2126, 0.7152, 0.0722))), c, landMix.w);
}
void main()`,
      )
      .replace("lawn*vec3(1.23,1.19,1.03)", "landLawn(lawn,p)*vec3(1.23,1.19,1.03)")
      // V7.3.1 : traces de roulement atténuées (teinte et brillance).
      .replace("-.23*tracks", `-${(0.23 * tracks).toFixed(3)}*tracks`)
      .replace("-.08*tracks", `-${(0.08 * tracks).toFixed(3)}*tracks`);
  };
  const key = material.customProgramCacheKey?.() ?? "";
  material.customProgramCacheKey = () => key + "-lawn75-" + profile;
  material.needsUpdate = true;
}
