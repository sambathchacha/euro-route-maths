import * as T from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";

// Resolve from the versioned script, even when the game is served in a subfolder.
const base = new URL(
  "models/",
  document.currentScript?.src || document.baseURI,
);
const fleet = new Set(["citadine", "course", "poidslourd"]);
function release(root) {
  const resources = new Set();
  root?.traverse((o) => {
    if (o.isMesh) {
      resources.add(o.geometry);
      resources.add(o.material);
    }
  });
  root?.removeFromParent();
  resources.forEach((r) => r.dispose());
}

// Analytical reflection of the sky and the studio light strips. No environment
// cubemap or PMREM generation on each visit to the garage.
function finish(source, paint) {
  const name = source.name;
  const glossy = ["Steel", "Paint", "Glass"].includes(name);
  const m = new T.MeshPhongMaterial({
    name,
    side: source.side,
    color: name === "Paint" ? paint : source.color,
    specular: glossy ? 0x777777 : 0x171717,
    shininess: glossy ? 58 : 14,
    emissive: name === "Tail" ? 0xc10a08 : name === "Light" ? 0x181a1b : 0,
  });
  if (glossy) {
    m.onBeforeCompile = (shader) => {
      shader.uniforms.coat = {
        value: name === "Glass" ? 0.29 : name === "Steel" ? 0.32 : 0.135,
      };
      shader.fragmentShader =
        "uniform float coat;\n" +
        shader.fragmentShader.replace(
          "#include <opaque_fragment>",
          `
     vec3 r=reflect(-normalize(vViewPosition),normal);
     float skyline=smoothstep(-.09,.22,r.y);
     float panel=smoothstep(.88,.97,cos(11.*r.x+2.*r.y))*smoothstep(.2,.48,r.y);
     vec3 sky=mix(vec3(.015,.021,.033),vec3(.29,.44,.62),skyline);
     float edge=1.-abs(dot(normalize(vViewPosition),normal));
     outgoingLight=mix(outgoingLight,sky+vec3(panel)*.43,coat*(.42+.5*edge));
     #include <opaque_fragment>
   `,
        );
    };
  }
  return m;
}

const BEAM = new T.Color(0xfff1c8), GLOW = new T.Color(0xff2a1a);
export function modelSlot() {
  let lit = 0,
    current,
    abort,
    axles = [],
    start,
    elapsed;
  function clear() {
    abort?.abort();
    abort = null;
    release(current);
    current = null;
    axles = [];
    elapsed = null;
    lit = 0;
  }
  async function select(id, paint, attach) {
    clear();
    if (!fleet.has(id)) return;
    const controller = (abort = new AbortController());
    start = performance.now();
    let root;
    try {
      const response = await fetch(new URL(id + ".glb", base), {
        signal: controller.signal,
      });
      if (!response.ok) throw Error(response.status);
      const data = await response.arrayBuffer();
      if (controller.signal.aborted) return;
      root = (await new GLTFLoader().parseAsync(data, "")).scene;
      if (controller.signal.aborted) {
        release(root);
        return;
      }
      const wheels = root.children.filter((o) => o.name.startsWith("Wheel"));
      if (wheels.length !== (id === "poidslourd" ? 6 : 4))
        throw Error("Essieux incomplets");
      const palette = new Map();
      root.traverse((o) => {
        if (!o.isMesh) return;
        const m = o.material;
        if (!palette.has(m)) palette.set(m, finish(m, paint));
        o.material = palette.get(m);
      });
      palette.forEach((value, source) => source.dispose());
      current = root;
      axles = wheels;
      elapsed = performance.now() - start;
      attach(root);
    } catch (error) {
      if (controller.signal.aborted) return;
      release(root);
      current = null;
      axles = [];
      console.warn("Modèle de repli", id, error);
    }
  }
  return {
    select,
    spin(s) {
      for (const w of axles) w.rotation.x = -s / w.position.y;
    },
    // Route finale : phares et feux arrière allumés la nuit et sous le tunnel (k de 0 à 1).
    lights(k) {
      if (!current || k === lit) return;
      lit = k;
      current.traverse((o) => {
        const m = o.isMesh && o.material;
        if (m?.name === "Light") m.emissive.setHex(0x181a1b).lerp(BEAM, k);
        else if (m?.name === "Tail") m.emissive.setHex(0xc10a08).lerp(GLOW, k);
      });
    },
    stats: () => ({
      format: current ? "glb" : "procedural",
      loadMs: elapsed,
      wheels: axles.length,
      rotation: axles[0]?.rotation.x,
    }),
    dispose() {
      clear();
    },
  };
}
