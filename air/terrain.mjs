/* V9.1 · terrain aérien en bandes chargées progressivement devant l'avion.
 * Chaque bande lit la géographie sous l'orthodromie (terre/mer, biomes, capitales proches) sur une grille grossière,
 * puis ajoute le relief et les détails en coordonnées de piste. Un seul matériau shader pour toutes les bandes,
 * un plan d'océan qui suit la caméra. Paysages approximatifs, pas une cartographie exacte. */
import { land, biomes, BIOMES, fbm, noise, smooth, clamp } from './geo.mjs';

// Teinte multipliée à la texture, motifs (champs, forêt, roche | ville, rizière, neige), relief, lacs, rivières.
const BT = {
  farm: { tint: [1, 1, 0.95], a: [0.86, 0.14, 0], b: [0, 0, 0], amp: 30, ridge: 0, lake: 0.6, river: 1 },
  forest: { tint: [0.86, 0.96, 0.88], a: [0.08, 0.92, 0], b: [0, 0, 0], amp: 70, ridge: 0.2, lake: 1, river: 1 },
  alpine: { tint: [0.92, 0.92, 0.94], a: [0, 0.32, 0.68], b: [0, 0, 0], amp: 760, ridge: 1, lake: 0.12, river: 0.4 },
  desert: { tint: [1.13, 0.95, 0.72], a: [0, 0, 1], b: [0, 0, 0], amp: 70, ridge: 0.1, lake: 0, river: 0 },
  savanna: { tint: [1.12, 1.02, 0.72], a: [0.34, 0.22, 0.44], b: [0, 0, 0], amp: 45, ridge: 0, lake: 0.15, river: 0.5 },
  tropical: { tint: [0.78, 1.06, 0.74], a: [0, 1, 0], b: [0, 0, 0], amp: 90, ridge: 0.3, lake: 0.3, river: 1 },
  rice: { tint: [1, 1, 1], a: [0, 0.14, 0], b: [0, 0.86, 0], amp: 8, ridge: 0, lake: 0.4, river: 1 },
  plateau: { tint: [1.02, 0.93, 0.8], a: [0.28, 0, 0.72], b: [0, 0, 0], amp: 220, ridge: 0.5, lake: 0.1, river: 0.3 },
  snow: { tint: [1, 1, 1], a: [0, 0.1, 0.2], b: [0, 0, 0.7], amp: 150, ridge: 0.4, lake: 0.3, river: 0 },
};
export const ROW_SETTINGS = {
  low: { depth: 2000, ahead: 4, half: 4500, cell: 125 },
  high: { depth: 1000, ahead: 9, half: 6000, cell: 100 },
  ultra: { depth: 1050, ahead: 11, half: 7500, cell: 75 },
};

const VERT = /* glsl */ `
attribute vec3 tint; attribute vec3 wa; attribute vec3 wb; attribute vec2 wx;
varying vec3 vTint; varying vec3 vA; varying vec3 vB; varying vec2 vX; varying vec2 vTrack;
varying vec3 vN; varying float vDist; varying float vH;
void main(){
  vTint=tint; vA=wa; vB=wb; vX=wx; vTrack=vec2(position.x,-position.z); vH=position.y;
  vN=normalize(mat3(modelMatrix)*normal);
  vec4 mv=modelViewMatrix*vec4(position,1.0); vDist=length(mv.xyz);
  gl_Position=projectionMatrix*mv;
}`;
const FRAG = /* glsl */ `
uniform sampler2D tFields,tForest,tRock,tUrban,tRice,tSnow,tMacro,tLights;
uniform vec3 sunDir,sunColor,skyColor,groundColor,fogColor; uniform float fogDensity,night,detail;
varying vec3 vTint; varying vec3 vA; varying vec3 vB; varying vec2 vX; varying vec2 vTrack;
varying vec3 vN; varying float vDist; varying float vH;
vec3 tex(sampler2D t,float s){
  // Deux échelles mêlées : la répétition d'une tuile ne se voit plus depuis l'altitude.
  vec3 a=texture2D(t,vTrack/s).rgb, b=texture2D(t,vTrack/(s*3.7)+0.37).rgb;
  return mix(a,b,0.35*detail+0.15);
}
void main(){
  vec3 n=normalize(vN);
  float m=texture2D(tMacro,vTrack/7000.0).r, m2=texture2D(tMacro,vTrack/1900.0+0.5).r;
  vec3 c=vec3(0.0);
  float ws=vA.x+vA.y+vA.z+vB.x+vB.y+vB.z+1e-4;
  if(vA.x>0.01) c+=vA.x*tex(tFields,2200.0);
  if(vA.y>0.01) c+=vA.y*tex(tForest,900.0);
  if(vA.z>0.01) c+=vA.z*tex(tRock,1600.0);
  if(vB.x>0.01) c+=vB.x*tex(tUrban,900.0);
  if(vB.y>0.01) c+=vB.y*tex(tRice,1100.0);
  if(vB.z>0.01) c+=vB.z*tex(tSnow,1400.0);
  c=c/ws*vTint*(0.82+0.36*m)*(0.9+0.2*m2);
  // Plage et sol humide près de l'eau.
  c=mix(c,vec3(0.83,0.76,0.6),smoothstep(10.0,2.0,vH)*vX.y);
  // Rivières : lignes de niveau d'un grand bruit, seulement là où le biome le permet.
  float r=texture2D(tMacro,vTrack/12000.0+vec2(0.21,0.0)).r;
  float bank=abs(r-0.5);
  float w=0.006+0.004*m2;
  float river=vX.x*(1.0-smoothstep(w,w*1.7,bank))*smoothstep(4.0,14.0,vH)*(1.0-smoothstep(220.0,380.0,vH));
  vec3 water=mix(vec3(0.16,0.31,0.38),skyColor*0.55,0.35);
  c=mix(c,water,river);
  // Éclairage : soleil diffus, ciel et sol ambiants, légère occlusion en creux.
  float diff=max(dot(n,sunDir),0.0);
  vec3 amb=mix(groundColor,skyColor,n.y*0.5+0.5);
  vec3 col=c*(amb+sunColor*diff)+river*sunColor*pow(max(dot(reflect(-sunDir,n),vec3(0.0,1.0,0.0)),0.0),40.0)*0.3;
  // Lumières des villes la nuit.
  col+=night*smoothstep(0.25,0.7,vB.x)*texture2D(tLights,vTrack/520.0).rgb*1.6;
  float f=1.0-exp(-fogDensity*fogDensity*vDist*vDist);
  gl_FragColor=vec4(mix(col,fogColor,f),1.0);
  #include <colorspace_fragment>
}`;
const OCEAN_VERT = /* glsl */ `
uniform float shift; varying vec2 vP; varying vec3 vW; varying float vDist;
void main(){
  vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; vP=vec2(w.x,-w.z+shift);
  vec4 mv=viewMatrix*w; vDist=length(mv.xyz); gl_Position=projectionMatrix*mv;
}`;
const OCEAN_FRAG = /* glsl */ `
uniform sampler2D tMacro; uniform vec3 sunDir,sunColor,skyColor,fogColor,deep,shallow; uniform float fogDensity,time,night;
varying vec2 vP; varying vec3 vW; varying float vDist;
void main(){
  vec2 p=vP;
  float a=texture2D(tMacro,p/310.0+vec2(time*0.004,0.0)).r, b=texture2D(tMacro,p/170.0-vec2(0.0,time*0.006)).r,
        c=texture2D(tMacro,p/2600.0).r;
  vec3 n=normalize(vec3((a-0.5)*0.5+(c-0.5)*0.2,1.0,(b-0.5)*0.5));
  vec3 v=normalize(cameraPosition-vW);
  float fres=pow(1.0-max(dot(n,v),0.0),4.0);
  vec3 base=mix(deep,shallow,0.25+0.35*c);
  vec3 col=mix(base*(0.55+0.45*max(sunDir.y,0.0))*(1.0-0.78*night),skyColor,fres*0.75);
  float spec=pow(max(dot(reflect(-sunDir,n),v),0.0),180.0);
  col+=sunColor*spec*1.6*(1.0-night);
  float d=length(vW-cameraPosition); // par fragment : le plan n'a que 4 sommets
  float f=1.0-exp(-fogDensity*fogDensity*d*d);
  gl_FragColor=vec4(mix(col,fogColor,f),1.0);
  #include <colorspace_fragment>
}`;

export function createTerrain(T, { quality, track, arc, cities, airports, tex, env }) {
  const S = ROW_SETTINGS[quality] || ROW_SETTINGS.high;
  const cols = Math.round((2 * S.half) / S.cell),
    rows = Math.round(S.depth / S.cell),
    nx = cols + 1,
    ny = rows + 1,
    COARSE = 4,
    cx = Math.ceil(cols / COARSE) + 1,
    cy = Math.ceil(rows / COARSE) + 1;
  const uniforms = {
    tFields: { value: tex.fields },
    tForest: { value: tex.canopy },
    tRock: { value: tex.rock },
    tUrban: { value: tex.urban },
    tRice: { value: tex.paddies },
    tSnow: { value: tex.snow },
    tMacro: { value: tex.macro },
    tLights: { value: tex.lights },
    detail: { value: quality === 'low' ? 0 : 1 },
    ...env.uniforms,
  };
  const material = new T.ShaderMaterial({ uniforms, vertexShader: VERT, fragmentShader: FRAG });
  const group = new T.Group();
  // Indices partagés par toutes les bandes.
  const index = [];
  for (let j = 0; j < rows; j++)
    for (let i = 0; i < cols; i++) {
      const a = j * nx + i;
      index.push(a, a + 1, a + nx, a + 1, a + nx + 1, a + nx);
    }
  const indexAttr = new T.BufferAttribute(nx * ny > 65535 ? new Uint32Array(index) : new Uint16Array(index), 1);
  const pool = [],
    live = new Map();
  function makeRow() {
    const g = new T.BufferGeometry();
    const attr = (k) => new T.BufferAttribute(new Float32Array(nx * ny * k), k);
    g.setAttribute('position', attr(3));
    g.setAttribute('normal', attr(3));
    g.setAttribute('tint', attr(3));
    g.setAttribute('wa', attr(3));
    g.setAttribute('wb', attr(3));
    g.setAttribute('wx', attr(2));
    g.setIndex(indexAttr);
    const mesh = new T.Mesh(g, material);
    mesh.frustumCulled = true;
    mesh.matrixAutoUpdate = false;
    group.add(mesh);
    return mesh;
  }
  // Grille grossière de la géographie (réutilisée).
  const C = {
    L: new Float32Array(cx * cy),
    amp: new Float32Array(cx * cy),
    ridge: new Float32Array(cx * cy),
    lake: new Float32Array(cx * cy),
    river: new Float32Array(cx * cy),
    tint: new Float32Array(cx * cy * 3),
    a: new Float32Array(cx * cy * 3),
    b: new Float32Array(cx * cy * 3),
    lat: new Float32Array(cx * cy),
  };
  const airportK = (u, v) => {
    let k = 0;
    for (const z of airports) {
      const dv = Math.max(z.v0 - v, 0, v - z.v1),
        du = Math.max(z.u0 - u, 0, u - z.u1);
      k = Math.max(k, 1 - smooth(0, 700, Math.hypot(du, dv)));
    }
    return k;
  };
  function coarse(v0) {
    for (let j = 0; j < cy; j++)
      for (let i = 0; i < cx; i++) {
        const u = -S.half + Math.min(cols, i * COARSE) * S.cell,
          v = v0 + Math.min(rows, j * COARSE) * S.cell,
          k = j * cx + i;
        const g = arc.at(track.s(v), u * track.lateral);
        const L = land(g.lat, g.lon),
          w = biomes(g.lat, g.lon);
        let amp = 0,
          ridge = 0,
          lake = 0,
          river = 0;
        const t = [0, 0, 0],
          a = [0, 0, 0],
          b = [0, 0, 0];
        for (const name of BIOMES) {
          const x = w[name];
          if (!x) continue;
          const d = BT[name];
          amp += x * d.amp;
          ridge += x * d.ridge;
          lake += x * d.lake;
          river += x * d.river;
          for (let q = 0; q < 3; q++) (t[q] += x * d.tint[q]), (a[q] += x * d.a[q]), (b[q] += x * d.b[q]);
        }
        // Villes : capitales proches de la trajectoire, puis villages épars dans les campagnes.
        let urb = 0;
        for (const c of cities) urb = Math.max(urb, Math.exp(-(((u - c.u) / c.r) ** 2) - ((v - c.v) / c.r) ** 2));
        const k2 = airportK(u, v);
        C.L[k] = Math.max(L, k2);
        C.amp[k] = amp * (1 - k2);
        C.ridge[k] = ridge;
        C.lake[k] = lake * (1 - k2);
        C.river[k] = river * (1 - k2) * (1 - urb);
        C.lat[k] = g.lat;
        for (let q = 0; q < 3; q++) {
          C.tint[3 * k + q] = t[q];
          C.a[3 * k + q] = a[q] * (1 - urb);
          C.b[3 * k + q] = b[q] * (1 - urb) + (q === 0 ? urb : 0);
        }
      }
  }
  function lerpC(arr, k, fx, fy, i, j, stride = 1, o = 0) {
    const a = arr[(j * cx + i) * stride + o],
      b = arr[(j * cx + Math.min(cx - 1, i + 1)) * stride + o],
      c = arr[(Math.min(cy - 1, j + 1) * cx + i) * stride + o],
      d = arr[(Math.min(cy - 1, j + 1) * cx + Math.min(cx - 1, i + 1)) * stride + o];
    return (a * (1 - fx) + b * fx) * (1 - fy) + (c * (1 - fx) + d * fx) * fy;
  }
  const heights = new Float32Array(nx * ny);
  function build(mesh, j) {
    const v0 = j * S.depth;
    coarse(v0);
    const g = mesh.geometry,
      P = g.attributes.position.array,
      N = g.attributes.normal.array,
      Ti = g.attributes.tint.array,
      A = g.attributes.wa.array,
      B = g.attributes.wb.array,
      X = g.attributes.wx.array;
    let lo = Infinity,
      hi = -Infinity;
    for (let y = 0; y < ny; y++)
      for (let x = 0; x < nx; x++) {
        const k = y * nx + x,
          u = -S.half + x * S.cell,
          v = v0 + y * S.cell,
          ci = Math.floor(x / COARSE),
          cj = Math.floor(y / COARSE),
          fx = (x - ci * COARSE) / COARSE,
          fy = (y - cj * COARSE) / COARSE;
        const L = lerpC(C.L, 0, fx, fy, ci, cj),
          amp = lerpC(C.amp, 0, fx, fy, ci, cj),
          ridge = lerpC(C.ridge, 0, fx, fy, ci, cj),
          lakeOk = lerpC(C.lake, 0, fx, fy, ci, cj),
          riverOk = lerpC(C.river, 0, fx, fy, ci, cj),
          lat = lerpC(C.lat, 0, fx, fy, ci, cj);
        const ap = airportK(u, v);
        // Côtes : le masque au demi-degré est découpé par un bruit, pour éviter les escaliers.
        const coast = L + (fbm(u / 1700 + 3.1, v / 1700) - 0.5) * 0.55 + (fbm(u / 520 - 2.3, v / 520 + 1.7, 3) - 0.5) * 0.3 + (noise(u / 160, v / 160) - 0.5) * 0.08;
        const landness = Math.max(smooth(0.44, 0.56, coast), ap);
        const n1 = fbm(u / 2600, v / 2600, 5),
          rg = 1 - Math.abs(2 * fbm(u / 1500 + 7, v / 1500, 5) - 1);
        let hl = 6 + amp * ((1 - ridge) * n1 + ridge * rg * rg * 1.25);
        // Lacs.
        const lake = smooth(0.3, 0.22, fbm(u / 3100 + 11, v / 3100 - 4, 3)) * lakeOk;
        hl = hl * (1 - lake) - 12 * lake;
        let h = -40 + (hl + 40) * landness;
        // Relief dégagé sous la trajectoire (les plaines ne sont pas touchées), puis aéroports à plat.
        const cap = Math.max(45, track.altAt(v) - 110) + Math.max(0, Math.abs(u) - 1300) * 0.9;
        if (h > cap) h = cap + (h - cap) * 0.15;
        h = h * (1 - ap) + 2 * ap;
        heights[k] = h;
        if (h < lo) lo = h;
        if (h > hi) hi = h;
        P[3 * k] = u;
        P[3 * k + 1] = h;
        P[3 * k + 2] = -v;
        // Neige au-dessus d'une limite qui baisse avec la latitude.
        const line = 420 + 380 * (1 - smooth(25, 65, Math.abs(lat)));
        const snowy = smooth(line, line + 140, h + (noise(u / 300, v / 300) - 0.5) * 120);
        for (let q = 0; q < 3; q++) {
          Ti[3 * k + q] = lerpC(C.tint, 0, fx, fy, ci, cj, 3, q);
          A[3 * k + q] = lerpC(C.a, 0, fx, fy, ci, cj, 3, q) * (1 - snowy);
          B[3 * k + q] = lerpC(C.b, 0, fx, fy, ci, cj, 3, q) * (1 - snowy) + (q === 2 ? snowy : 0);
        }
        // Aéroport : prairie rase autour des pistes.
        if (ap > 0) {
          A[3 * k] = A[3 * k] * (1 - ap) + ap * 0.7;
          A[3 * k + 1] *= 1 - ap;
          A[3 * k + 2] *= 1 - ap;
          B[3 * k] *= 1 - ap;
          B[3 * k + 1] *= 1 - ap;
        }
        X[2 * k] = riverOk * landness * (1 - ap);
        X[2 * k + 1] = 1 - smooth(0.56, 0.62, coast) * (1 - lake);
      }
    // Normales depuis la grille (différences centrées).
    for (let y = 0; y < ny; y++)
      for (let x = 0; x < nx; x++) {
        const k = y * nx + x,
          l = heights[y * nx + Math.max(0, x - 1)],
          r = heights[y * nx + Math.min(nx - 1, x + 1)],
          d = heights[Math.max(0, y - 1) * nx + x],
          u = heights[Math.min(ny - 1, y + 1) * nx + x];
        const ex = (r - l) / (2 * S.cell),
          ez = (u - d) / (2 * S.cell),
          len = Math.hypot(ex, 1, ez);
        N[3 * k] = -ex / len;
        N[3 * k + 1] = 1 / len;
        N[3 * k + 2] = ez / len;
      }
    for (const name of ['position', 'normal', 'tint', 'wa', 'wb', 'wx']) g.attributes[name].needsUpdate = true;
    g.computeBoundingSphere();
    mesh.userData.row = j;
    // Bande entièrement sous la mer : seul l'océan est dessiné (un appel de moins).
    mesh.userData.wet = lo < 0.5;
    mesh.visible = hi > -1;
  }
  // Océan : grand plan suivant la caméra.
  const oceanU = {
    tMacro: { value: tex.macro },
    shift: { value: 0 },
    time: { value: 0 },
    deep: { value: new T.Color(0x123f5c) },
    shallow: { value: new T.Color(0x2a7d96) },
    ...env.uniforms,
  };
  const ocean = new T.Mesh(
    new T.PlaneGeometry(40000, 40000, 1, 1),
    new T.ShaderMaterial({ uniforms: oceanU, vertexShader: OCEAN_VERT, fragmentShader: OCEAN_FRAG }),
  );
  ocean.rotation.x = -Math.PI / 2;
  ocean.frustumCulled = false;
  let pending = [];
  return {
    group,
    ocean,
    settings: S,
    rows: () => live.size,
    /* Faut-il dessiner l'océan ? (au moins une bande chargée touche l'eau) */
    wet: () => [...live.values()].some((m) => m.userData.wet),
    /* Met à jour les bandes autour de v ; « budget » = nombre maximal de bandes reconstruites ce tour. */
    update(v, budget = 1) {
      const first = Math.floor((v - 1500) / S.depth),
        last = Math.floor((v + S.ahead * S.depth) / S.depth);
      for (const [j, mesh] of live)
        if (j < first || j > last) {
          live.delete(j);
          mesh.visible = false;
          pool.push(mesh);
        }
      pending = [];
      for (let j = first; j <= last; j++) if (!live.has(j)) pending.push(j);
      // Les bandes proches d'abord.
      pending.sort((a, b) => Math.abs(a * S.depth - v) - Math.abs(b * S.depth - v));
      for (let n = 0; n < budget && pending.length; n++) {
        const j = pending.shift(),
          mesh = pool.pop() || makeRow();
        build(mesh, j);
        live.set(j, mesh);
      }
      return pending.length;
    },
    /* Couleur de l'océan selon la latitude (eaux froides plus sombres). */
    water(lat, time, shift) {
      const tropic = 1 - smooth(18, 45, Math.abs(lat));
      oceanU.deep.value.setRGB(0.06 + 0.02 * tropic, 0.2 + 0.12 * tropic, 0.3 + 0.1 * tropic);
      oceanU.shallow.value.setRGB(0.13 + 0.05 * tropic, 0.42 + 0.2 * tropic, 0.5 + 0.1 * tropic);
      oceanU.time.value = time;
      oceanU.shift.value = shift;
    },
    dispose() {
      for (const m of [...live.values(), ...pool]) m.geometry.dispose();
      material.dispose();
      ocean.geometry.dispose();
      ocean.material.dispose();
    },
  };
}
export { clamp };
