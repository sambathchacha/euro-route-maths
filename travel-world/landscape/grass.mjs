import * as T from "three";

/* V7.3 : touffes d'herbe 3D près de la route (High et Ultra). Un seul InstancedMesh, trois plans croisés par touffe,
 * texture « touffes » déjà chargée par le décor V6. Les touffes sont tirées par tranches de 2 m le long du trajet,
 * avec une graine propre à la tranche : la même tranche donne toujours les mêmes touffes, dans les deux profils.
 * Seules les tranches qui entrent dans la fenêtre autour de la caméra sont calculées ; les autres sont recyclées. */
const CELL = 2;

function tuftGeometry() {
  const g = new T.BufferGeometry(),
    pos = [],
    uv = [],
    idx = [];
  for (let k = 0; k < 3; k++) {
    const a = (k * Math.PI) / 3,
      c = Math.cos(a) * 0.5,
      s = Math.sin(a) * 0.5,
      i = pos.length / 3;
    // Base resserrée, sommet évasé : une gerbe plutôt qu'un panneau droit.
    pos.push(-c * 0.62, 0, -s * 0.62, c * 0.62, 0, s * 0.62, c * 1.22, 1, s * 1.22, -c * 1.22, 1, -s * 1.22);
    uv.push(0, 0, 1, 0, 1, 1, 0, 1);
    idx.push(i, i + 1, i + 2, i, i + 2, i + 3);
  }
  g.setAttribute("position", new T.Float32BufferAttribute(pos, 3));
  g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
  g.setIndex(idx);
  return g;
}

export function createGrass({ scene, spec, palette, place, seed }) {
  const geometry = tuftGeometry(),
    cells = Math.ceil((spec.behind + spec.ahead) / CELL) + 1,
    cap = cells * spec.perCell;
  // Fenêtre de texture (40 % de la largeur) choisie par touffe.
  const window = new Float32Array(cap);
  geometry.setAttribute("tuft", new T.InstancedBufferAttribute(window, 1));
  const time = { value: 0 },
    saturation = { value: spec.saturation ?? 1 };
  const material = new T.MeshBasicMaterial({ color: 0xffffff, side: T.DoubleSide, alphaTest: 0.42, visible: false });
  material.onBeforeCompile = (sh) => {
    sh.uniforms.grassTime = time;
    sh.vertexShader =
      "attribute float tuft;\nuniform float grassTime;\nvarying vec2 vTuft;\n" +
      sh.vertexShader
        .replace("#include <uv_vertex>", "#include <uv_vertex>\n vTuft = uv; vMapUv.x = tuft + vMapUv.x * 0.4;")
        .replace(
          "#include <begin_vertex>",
          `#include <begin_vertex>
          vec3 base = vec3(instanceMatrix[3][0], 0.0, instanceMatrix[3][2]);
          transformed.x += uv.y * uv.y * 0.07 * sin(grassTime * 1.6 + base.x * 0.31 + base.z * 0.23);`,
        );
    // Silhouette en dôme (bords et coins supérieurs effacés), pied assombri : la fenêtre de texture ne se lit plus
    // comme un rectangle. Désaturation légère commune au biome.
    sh.uniforms.grassSat = saturation;
    sh.fragmentShader =
      "varying vec2 vTuft;\nuniform float grassSat;\n" +
      sh.fragmentShader.replace(
        "#include <alphatest_fragment>",
        `float edge = abs(vTuft.x - 0.5) * 2.0;
        diffuseColor.a *= (1.0 - smoothstep(0.42, 0.98, vTuft.y + edge * edge * 0.62)) * (1.0 - smoothstep(0.72, 1.0, edge));
        diffuseColor.rgb *= mix(0.58, 1.0, smoothstep(0.0, 0.55, vTuft.y));
        diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(0.2126, 0.7152, 0.0722))), diffuseColor.rgb, grassSat);
        #include <alphatest_fragment>`,
      );
  };
  material.customProgramCacheKey = () => "v731-grass";
  const mesh = new T.InstancedMesh(geometry, material, cap);
  mesh.count = 0;
  mesh.frustumCulled = false; // la fenêtre suit toujours la caméra
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  mesh.setColorAt(0, new T.Color());
  mesh.instanceColor.setUsage(T.DynamicDrawUsage);
  scene.add(mesh);

  const cache = new Map(), // tranche → { n, matrices, colors, windows }
    M = new T.Matrix4(),
    Q = new T.Quaternion(),
    P = new T.Vector3(),
    S = new T.Vector3(),
    UP = new T.Vector3(0, 1, 0),
    C = new T.Color(),
    lush = new T.Color().setRGB(...palette.lush),
    sun = new T.Color().setRGB(...palette.sun);
  function build(c) {
    let q = ((seed * 9973 + c * 7919) % 2147483646) + 1;
    const r = () => (q = (q * 48271) % 2147483647) / 2147483647;
    const out = { n: 0, matrices: new Float32Array(spec.perCell * 16), colors: new Float32Array(spec.perCell * 3), windows: new Float32Array(spec.perCell) };
    for (let i = 0; i < spec.perCell; i++) {
      const t = c * CELL + r() * CELL,
        side = r() < 0.5 ? -1 : 1,
        off = spec.band[0] + (spec.band[1] - spec.band[0]) * r() ** 1.7, // plus dense au bord de la route
        h = spec.height[0] + (spec.height[1] - spec.height[0]) * r(),
        w = spec.width[0] + (spec.width[1] - spec.width[0]) * r(),
        turn = r() * Math.PI,
        tone = r(),
        cell = r() * 0.6;
      const spot = place(t, side, off);
      if (!spot) continue;
      const flip = cell > 0.3 ? -1 : 1; // une touffe sur deux en miroir, sans tirage supplémentaire
      M.compose(P.set(spot.x, spot.y - 0.05, spot.z), Q.setFromAxisAngle(UP, turn), S.set(flip * w * h, h, w * h));
      M.toArray(out.matrices, out.n * 16);
      C.copy(lush).lerp(sun, tone).multiplyScalar(spec.tone * (0.85 + 0.3 * r()));
      C.toArray(out.colors, out.n * 3);
      out.windows[out.n] = cell;
      out.n++;
    }
    return out;
  }
  let first = null,
    dirty = true;
  return {
    mesh,
    get count() {
      return mesh.count;
    },
    ready(map) {
      if (material.map === map) return;
      material.map = map;
      material.visible = !!map;
      material.needsUpdate = true;
    },
    // Appelé à chaque image : s = position du joueur sur le trajet.
    update(s, brightness, seconds, visible = true) {
      mesh.visible = visible;
      if (!visible) return;
      time.value = seconds;
      material.color.setScalar(brightness);
      const from = Math.floor((s - spec.behind) / CELL),
        to = from + cells - 1;
      if (from === first && !dirty) return;
      first = from;
      dirty = false;
      for (const c of cache.keys()) if (c < from || c > to) cache.delete(c);
      let n = 0;
      for (let c = from; c <= to; c++) {
        if (!cache.has(c)) cache.set(c, build(c));
        const b = cache.get(c);
        mesh.instanceMatrix.array.set(b.matrices.subarray(0, b.n * 16), n * 16);
        mesh.instanceColor.array.set(b.colors.subarray(0, b.n * 3), n * 3);
        window.set(b.windows.subarray(0, b.n), n);
        n += b.n;
      }
      mesh.count = n;
      mesh.instanceMatrix.needsUpdate = true;
      mesh.instanceColor.needsUpdate = true;
      geometry.attributes.tuft.needsUpdate = true;
    },
    // Décor reconstruit (nouveau trajet, station, saut) : tout est retiré puis recalculé à la prochaine image.
    reset() {
      cache.clear();
      dirty = true;
      mesh.count = 0;
    },
    dispose() {
      scene.remove(mesh);
      mesh.dispose();
      geometry.dispose();
      material.dispose();
    },
  };
}
