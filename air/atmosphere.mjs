/* V9.1 · atmosphère : ciel en dôme (soleil calculé par direction, donc jamais étiré en portrait), heure solaire,
 * météo déterministe par trajet, couches de nuages en billboards instanciés (1 appel) et pluie légère.
 * Aucun effet volumétrique coûteux, aucun éclair. */
import { puff, paint } from './textures.mjs';
import { rng, hash, fbm, smooth, clamp } from './geo.mjs';

const SKY_VERT = /* glsl */ `
varying vec3 vDir;
void main(){ vDir=normalize((modelMatrix*vec4(position,1.0)).xyz-cameraPosition);
  gl_Position=(projectionMatrix*modelViewMatrix*vec4(position,1.0)).xyww; }`;
const SKY_FRAG = /* glsl */ `
uniform vec3 sunPos,zenith,horizon,fogColor,sunColor; uniform float night,glow,haze;
varying vec3 vDir;
float h3(vec3 p){ return fract(sin(dot(p,vec3(12.9898,78.233,37.719)))*43758.5453); }
void main(){
  vec3 d=normalize(vDir);
  float e=d.y;
  vec3 col=mix(horizon,zenith,pow(clamp(e,0.0,1.0),0.55));
  // Brume d'horizon : se fond dans le brouillard du terrain.
  col=mix(col,fogColor,exp(-max(e,0.0)*(9.0-5.0*haze)));
  if(e<0.0) col=fogColor;
  float s=max(dot(d,sunPos),0.0);
  col+=sunColor*(pow(s,8.0)*0.22*glow+pow(s,90.0)*0.35);
  col=mix(col,vec3(1.0,0.98,0.92),smoothstep(0.99955,0.99975,s)*(1.0-haze*0.6)*step(-0.02,sunPos.y));
  // Étoiles discrètes la nuit.
  vec3 q=floor(d*360.0);
  float st=step(0.9975,h3(q))*smoothstep(0.02,0.25,e)*night;
  col+=vec3(st)*0.85;
  gl_FragColor=vec4(col,1.0);
  #include <colorspace_fragment>
}`;
const CLOUD_VERT = /* glsl */ `
attribute vec2 cv; varying vec2 vUv; varying float vA; varying float vDist; varying float vShade;
uniform float fade;
void main(){
  vec4 c=modelViewMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0);
  float sx=length(instanceMatrix[0].xyz), sy=length(instanceMatrix[1].xyz);
  vDist=length(c.xyz);
  c.xy+=position.xy*vec2(sx,sy);
  vUv=vec2(uv.x,(uv.y+cv.x)*0.25);
  vShade=cv.y;
  // S'efface quand la caméra traverse le nuage, plutôt qu'un aplat plein écran.
  vA=smoothstep(sx*0.35,sx*0.9,vDist)*fade;
  // Vu de dessus, un billboard n'a pas d'épaisseur : on l'allège pour laisser voir le paysage.
  vec3 wc=(modelMatrix*instanceMatrix*vec4(0.0,0.0,0.0,1.0)).xyz;
  float dy=abs(cameraPosition.y-wc.y)/max(length(cameraPosition-wc),1.0);
  vA*=1.0-0.7*smoothstep(0.3,0.8,dy);
  gl_Position=projectionMatrix*c;
}`;
const CLOUD_FRAG = /* glsl */ `
uniform sampler2D map; uniform vec3 sunColor,skyColor,fogColor; uniform float night,fogDensity;
varying vec2 vUv; varying float vA; varying float vDist; varying float vShade;
void main(){
  vec4 t=texture2D(map,vUv);
  vec3 lit=mix(skyColor*1.15,sunColor,0.62)*vShade;
  vec3 col=t.rgb*(0.32+0.78*lit);
  float f=1.0-exp(-fogDensity*fogDensity*vDist*vDist*0.45);
  col=mix(col,fogColor,f);
  gl_FragColor=vec4(col,t.a*vA*(1.0-f*0.6));
  #include <colorspace_fragment>
}`;

const C = (h) => [((h >> 16) & 255) / 255, ((h >> 8) & 255) / 255, (h & 255) / 255];
const mix3 = (a, b, k) => a.map((x, i) => x + (b[i] - x) * k);
// Palettes du ciel (sRGB) : jour, lumière dorée, crépuscule, nuit.
const SKY = {
  day: { zen: C(0x2e6cc0), hor: C(0xaed2ec), sun: C(0xfff3df), fog: C(0xc4d8e8) },
  gold: { zen: C(0x3b6aa8), hor: C(0xffc891), sun: C(0xffb066), fog: C(0xe8c9a8) },
  dusk: { zen: C(0x1c2b58), hor: C(0xd8825e), sun: C(0xff8a4a), fog: C(0x7a6a78) },
  night: { zen: C(0x040a1c), hor: C(0x13203e), sun: C(0x30406a), fog: C(0x0e1830) },
};
export const WEATHERS = ['clear', 'overcast', 'rain', 'mist'];
/* Météo d'un trajet : déterministe (même vol, même ciel), forçable par ?weather= pour les captures. */
export function weatherOf(from, to) {
  const forced = new URLSearchParams(globalThis.location?.search || '').get('weather');
  if (WEATHERS.includes(forced)) return forced;
  const r = rng(hash(from + '>' + to))();
  return r < 0.5 ? 'clear' : r < 0.75 ? 'overcast' : r < 0.88 ? 'mist' : 'rain';
}

export function createAtmosphere(T, { quality, seed = 1, weather = 'clear' }) {
  const color = (a) => new T.Color().setRGB(...a, T.SRGBColorSpace);
  const env = {
    uniforms: {
      sunDir: { value: new T.Vector3(0.3, 0.8, -0.4).normalize() },
      sunColor: { value: new T.Color(1, 1, 1) },
      skyColor: { value: new T.Color(0.5, 0.6, 0.7) },
      groundColor: { value: new T.Color(0.3, 0.3, 0.25) },
      fogColor: { value: new T.Color(0.7, 0.8, 0.9) },
      fogDensity: { value: 0.0002 },
      night: { value: 0 },
    },
  };
  const U = env.uniforms;
  // Dôme du ciel.
  const skyU = {
    sunPos: { value: new T.Vector3() },
    zenith: { value: new T.Color() },
    horizon: { value: new T.Color() },
    fogColor: U.fogColor,
    sunColor: U.sunColor,
    night: U.night,
    glow: { value: 1 },
    haze: { value: 0 },
  };
  const dome = new T.Mesh(
    new T.SphereGeometry(1, 32, 16),
    new T.ShaderMaterial({ uniforms: skyU, vertexShader: SKY_VERT, fragmentShader: SKY_FRAG, side: T.BackSide, depthWrite: false }),
  );
  dome.frustumCulled = false;
  dome.renderOrder = -10;
  // Nuages : 4 silhouettes dans un atlas vertical, un seul appel de rendu.
  const random = rng(seed * 31 + 7);
  const atlas = paint(512, 1024, (c) => {
    for (let k = 0; k < 4; k++) c.drawImage(puff(random, 3 - k), 0, k * 256);
  });
  const cloudTex = new T.CanvasTexture(atlas);
  cloudTex.colorSpace = T.SRGBColorSpace;
  const count = { low: 42, high: 72, ultra: 110 }[quality] || 72;
  const geo = new T.PlaneGeometry(1, 1);
  const cv = new T.InstancedBufferAttribute(new Float32Array(count * 2), 2);
  geo.setAttribute('cv', cv);
  const cloudU = {
    map: { value: cloudTex },
    fade: { value: 1 },
    sunColor: U.sunColor,
    skyColor: U.skyColor,
    fogColor: U.fogColor,
    night: U.night,
    fogDensity: U.fogDensity,
  };
  const clouds = new T.InstancedMesh(
    geo,
    new T.ShaderMaterial({ uniforms: cloudU, vertexShader: CLOUD_VERT, fragmentShader: CLOUD_FRAG, transparent: true, depthWrite: false }),
    count,
  );
  clouds.frustumCulled = false;
  clouds.renderOrder = 5;
  // Pluie légère : traits courts autour de la caméra, seulement sous les nuages.
  const drops = quality === 'low' ? 160 : 360,
    rainPos = new Float32Array(drops * 6),
    rr = rng(seed + 3);
  for (let i = 0; i < drops; i++) {
    const x = (rr() - 0.5) * 80,
      y = rr() * 60,
      z = (rr() - 0.5) * 80;
    rainPos.set([x, y, z, x + 0.15, y + 2.6, z - 0.4], i * 6);
  }
  const rainGeo = new T.BufferGeometry();
  rainGeo.setAttribute('position', new T.BufferAttribute(rainPos, 3));
  const rain = new T.LineSegments(rainGeo, new T.LineBasicMaterial({ color: 0xc8d4e0, transparent: true, opacity: 0.35, fog: false }));
  rain.frustumCulled = false;
  rain.visible = false;
  const group = new T.Group();
  group.add(dome, clouds, rain);

  const cover = { clear: 0.36, overcast: 0.72, rain: 0.66, mist: 0.48 }[weather];
  const m = new T.Matrix4(),
    zero = new T.Matrix4().makeScale(0, 0, 0);
  const tmp = new T.Vector3();
  /* Couches de nuages en coordonnées de piste : la même cellule donne toujours les mêmes nuages (parallaxe réelle). */
  function layout(v, base, H) {
    const CELL = 700;
    let n = 0;
    const first = Math.floor((v - 1800) / CELL),
      last = Math.floor((v + 12000) / CELL);
    for (let j = first; j <= last && n < count; j++) {
      const r = rng(hash('c' + j + ':' + seed)),
        local = clamp(cover + (fbm(j * 0.21, seed * 0.37) - 0.5) * 0.9, 0, 1),
        k = Math.round(local * 4.4);
      for (let i = 0; i < k && n < count; i++) {
        const hi = r() < 0.16,
          size = hi ? 900 + r() * 900 : 260 + r() * 520,
          u = (r() - 0.5) * (hi ? 16000 : 11000),
          z = j * CELL + r() * CELL,
          y = hi ? H + 520 + r() * 420 : base + r() * 140;
        // Couloir dégagé devant la caméra à basse altitude : pas de nuage collé à l'avion.
        if (!hi && Math.abs(u) < 220 && Math.abs(y - H) < 140) continue;
        m.makeScale(size, size * (hi ? 0.22 : 0.42 + r() * 0.18), 1);
        m.setPosition(u, y, -z);
        clouds.setMatrixAt(n, m);
        cv.setXY(n, (j + i) & 3, hi ? 1.08 : 0.86 + r() * 0.2);
        n++;
      }
    }
    for (let i = n; i < count; i++) clouds.setMatrixAt(i, zero);
    clouds.instanceMatrix.needsUpdate = true;
    cv.needsUpdate = true;
  }
  let lastCell = null;
  const forcedSun = new URLSearchParams(globalThis.location?.search || '').get('sun');
  return {
    env,
    group,
    weather,
    /* Met à jour ciel, lumière et nuages.
     * sun = {alt (rad), az (°)} ; heading = cap vrai de la route ; v = position ; H = altitude de croisière ;
     * h = hauteur de l'avion ; near = proximité de l'arrivée (0..1). */
    update({ sun, heading, v, H, h, near, camera, time }) {
      let alt = sun.alt,
        az = sun.az;
      if (forcedSun) {
        alt = { day: 0.9, morning: 0.25, sunset: 0.04, night: -0.5 }[forcedSun] ?? alt;
        if (forcedSun === 'sunset' || forcedSun === 'morning') az = heading + 25;
      }
      const k = (alt * 180) / Math.PI;
      const night = 1 - smooth(-10, -1.5, k),
        dusk = smooth(-10, -1, k) * (1 - smooth(-1, 5, k)),
        gold = smooth(-1, 4, k) * (1 - smooth(6, 22, k)),
        day = smooth(6, 22, k);
      const blend = (key) => {
        const w = day + gold + dusk + night + 1e-6;
        return [0, 1, 2].map((i) => (SKY.day[key][i] * day + SKY.gold[key][i] * gold + SKY.dusk[key][i] * dusk + SKY.night[key][i] * night) / w);
      };
      // Couvert : ciel plus gris, soleil voilé.
      // Couvert sur tout le trajet ; pluie et brume seulement en approche.
      const grey = weather === 'overcast' ? 0.45 : weather === 'rain' ? 0.08 + 0.4 * near : weather === 'mist' ? 0.3 * near : 0;
      const greyed = (c) => mix3(c, [0.62, 0.66, 0.7].map((x) => x * (1 - night * 0.85)), grey);
      const zen = greyed(blend('zen')),
        hor = greyed(blend('hor')),
        sc = greyed(blend('sun')),
        fog = greyed(blend('fog'));
      skyU.zenith.value.copy(color(zen));
      skyU.horizon.value.copy(color(hor));
      U.fogColor.value.copy(color(fog));
      const sunLight = mix3(sc, [0, 0, 0], grey * 0.35);
      // La nuit, clair de lune bleuté : le paysage reste lisible.
      U.sunColor.value.copy(color(sunLight)).multiplyScalar(1.6 - 0.7 * night);
      U.skyColor.value
        .copy(color(mix3(zen, hor, 0.5)))
        .multiplyScalar(0.95 + 0.3 * grey)
        .add(new T.Color(0.09, 0.12, 0.2).multiplyScalar(night));
      U.groundColor.value.copy(color(mix3(fog, [0.3, 0.27, 0.22], 0.5))).multiplyScalar(0.55);
      U.night.value = night;
      skyU.glow.value = 0.6 + 1.6 * (gold + dusk);
      skyU.haze.value = grey;
      // Soleil : azimut relatif au cap (avant = −z, droite = +x).
      const a = ((az - heading) * Math.PI) / 180;
      skyU.sunPos.value.set(Math.cos(alt) * Math.sin(a), Math.sin(alt), -Math.cos(alt) * Math.cos(a));
      tmp.copy(skyU.sunPos.value);
      tmp.y = Math.max(tmp.y, 0.14);
      U.sunDir.value.copy(tmp.normalize());
      // Brume : visibilité plus courte près du sol, et brouillard d'approche par temps brumeux.
      const low = 1 - smooth(60, 600, h),
        mist = weather === 'mist' ? near : weather === 'rain' ? near * 0.5 : 0;
      U.fogDensity.value = (0.000105 + 0.00009 * grey + 0.00012 * low + 0.0005 * mist) * (1 + 0.15 * night);
      // Dôme centré sur la caméra.
      dome.position.copy(camera.position);
      dome.scale.setScalar(camera.far * 0.9);
      const base = Math.max(180, H * 0.48);
      const cell = Math.floor(v / 350);
      if (cell !== lastCell) {
        lastCell = cell;
        layout(v, base, H);
      }
      cloudU.fade.value = 1 - night * 0.55;
      // Pluie : seulement sous la couche nuageuse, à l'approche.
      const raining = quality === 'ultra' && weather === 'rain' && h < base && near > 0.2; // un appel de plus : Ultra seulement
      rain.visible = raining;
      if (raining) {
        rain.position.copy(camera.position);
        rain.position.y -= 10 + ((time * 120) % 60);
        rain.material.opacity = 0.3 * near;
      }
      return { night, gold, dusk, day };
    },
    dispose() {
      dome.geometry.dispose();
      dome.material.dispose();
      geo.dispose();
      clouds.material.dispose();
      clouds.dispose();
      cloudTex.dispose();
      rainGeo.dispose();
      rain.material.dispose();
    },
  };
}
