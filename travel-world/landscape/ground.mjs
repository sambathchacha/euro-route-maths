/* V7.3 : sol naturel de la prairie. Le nuanceur mélange progressivement herbe (deux échelles), herbe sèche, sous-bois
 * et roche à partir de la position monde, sans nouvelle géométrie ni appel de dessin. Les masques viennent :
 * - d'un bruit de valeur (plaques de 5 à 50 m, couleur et densité) ;
 * - de l'attribut `land` des bandes : ombre des arbres, densité de la forêt, pente analytique du relief.
 * La couleur du matériau porte la luminosité commune (jour, nuit, nuages, tunnel), comme en V7.2. */

const v3 = (a) => `vec3(${a.map((x) => x.toFixed(3)).join(",")})`;

export function patchGround(material, { maps, biome, profile, wet }) {
  const g = biome.ground,
    p = g.palette,
    m = g.mix,
    s = g.scale;
  const previous = material.onBeforeCompile;
  const uniforms = {
    landDry: { value: maps.dry },
    landSoil: { value: maps.soil },
    landRock: { value: maps.rock },
    landWet: wet,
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
varying vec3 vLandWorld;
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
          col *= mix(${v3(p.lush)}, ${v3(p.sun)}, smoothstep(0.25, 0.8, macro));
          col *= 0.9 + 0.2 * landNoise(w * 0.73 + 1.7);
          // Herbe sèche en plaques claires.
          vec3 dry = texture2D(landDry, w / ${s.dry.toFixed(2)}).rgb * ${v3(p.dry)};
          col = mix(col, dry, smoothstep(0.5, 0.78, macro * 0.7 + meso * 0.3) * ${m.dry.toFixed(2)});
          // Sous-bois : sous les arbres et par plaques dans la forêt dense, bord irrégulier.
          vec3 soil = texture2D(landSoil, w / ${s.soil.toFixed(2)}).rgb * ${v3(p.soil)};
          float under = 1.0 - smoothstep(0.5, 0.97, vLand.x + (meso - 0.5) * 0.18);
          float forest = smoothstep(0.55, 0.95, vLand.y) * smoothstep(0.32, 0.7, meso + macro * 0.3);
          col = mix(col, soil, clamp(under * 1.25 + forest * 0.6, 0.0, 1.0) * ${m.soil.toFixed(2)});
          // Roche : pentes raides et affleurements sur pente moyenne.
          float slope = vLand.z + (meso - 0.5) * 0.2;
          float rocky = smoothstep(${m.rockSlope[0].toFixed(2)}, ${m.rockSlope[1].toFixed(2)}, slope);
          rocky = max(rocky, smoothstep(${m.outcrop[0].toFixed(2)}, ${m.outcrop[1].toFixed(2)}, landNoise(w * 0.085 + 11.0)) * smoothstep(0.16, 0.36, slope));
          vec3 rock = texture2D(landRock, w / ${s.rock.toFixed(2)}).rgb * ${v3(p.rock)};
          col = mix(col, rock, rocky);
          // Pluie : sol plus sombre et plus saturé.
          col *= 1.0 - ${m.wet.toFixed(2)} * landWet;
          diffuseColor.rgb = diffuse * col;
        }
        #endif`,
      );
  };
  const key = material.customProgramCacheKey?.() ?? "";
  material.customProgramCacheKey = () => key + "-land-" + profile;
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
    s = g.scale;
  const previous = material.onBeforeCompile;
  material.onBeforeCompile = (sh, renderer) => {
    previous?.call(material, sh, renderer);
    if (!sh.fragmentShader.includes("lawn*vec3(1.23,1.19,1.03)")) return; // nuanceur inattendu : pelouse V7.2
    sh.uniforms.landDry = { value: dry };
    sh.fragmentShader = sh.fragmentShader
      .replace(
        "void main()",
        `uniform sampler2D landDry;
float landHash(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5453); }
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
  c *= mix(${v3(p.lush)}, ${v3(p.sun)}, smoothstep(0.25, 0.8, macro)) * (0.9 + 0.2 * landNoise(q * 0.73 + 1.7));
  vec3 dry = texture2D(landDry, q / ${s.dry.toFixed(2)}).rgb * ${v3(p.dry)};
  return mix(c, dry, smoothstep(0.5, 0.78, macro * 0.7 + meso * 0.3) * ${g.mix.dry.toFixed(2)});
}
void main()`,
      )
      .replace("lawn*vec3(1.23,1.19,1.03)", "landLawn(lawn,p)*vec3(1.23,1.19,1.03)");
  };
  const key = material.customProgramCacheKey?.() ?? "";
  material.customProgramCacheKey = () => key + "-lawn-" + profile;
  material.needsUpdate = true;
}
