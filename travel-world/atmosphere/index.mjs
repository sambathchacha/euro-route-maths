import * as T from 'three';
import { HDRLoader } from 'three/addons/loaders/HDRLoader.js';

// Pic lumineux mesuré dans env_256 (colonne 153). SH0 RGB du manifeste V7.
const skies = {
  day: { id: 'rural_asphalt_road', row: 31, sh: [2.983, 2.626, 2.455],
    top: 0x437db7, mist: 0xc3daeb, sun: 0xfff1d8, power: 2.45, haze: .19, ibl: .19 },
  sunset: { id: 'grasslands_sunset', row: 61, sh: [2.376, 2.459, 2.805],
    top: 0x63689e, mist: 0xffb180, sun: 0xff9a52, power: 3.2, haze: .12, ibl: .32 },
  overcast: { id: 'kloofendal_38d_partly_cloudy', row: 37, sh: [1.779, 1.756, 1.722],
    top: 0x748393, mist: 0xc0c9d0, sun: 0xe7eeff, power: .36, haze: .06, ibl: .38 }
};
const profiles = {
  low: { width: 512, shadow: 0, range: 290 },
  high: { width: 1024, shadow: 1024, range: 390 },
  ultra: { width: 2048, shadow: 1536, range: 490 }
};

function dome(weather, direction, mist, cloudy) {
  const material = new T.ShaderMaterial({
    side: T.BackSide, depthWrite: false, toneMapped: false,
    uniforms: {
      zenith: { value: new T.Color(weather.top) }, mist: { value: mist },
      sun: { value: direction }, clouds: { value: null },
      loaded: { value: 0 }, grey: { value: Number(cloudy) }
    },
    vertexShader: `
      varying vec3 ray;
      void main(){
        ray = position;
        gl_Position = (projectionMatrix * modelViewMatrix * vec4(position,1.)).xyww;
      }`,
    fragmentShader: `
      varying vec3 ray;
      uniform vec3 zenith, mist, sun;
      uniform float loaded, grey;
      uniform sampler2D clouds;
      void main(){
        vec3 d = normalize(ray);
        float h = max(0.,d.y);
        vec3 sky = mix(mist,zenith,sqrt(h));
        if(loaded > .5){
          vec2 uv = vec2(fract(atan(d.z,d.x)*0.15915494+.5),asin(d.y)*0.31830989+.5);
          vec3 photo = texture2D(clouds,uv).rgb;
          photo = mix(photo, vec3(dot(photo,vec3(.21,.72,.07))),grey*.85);
          sky = mix(sky,photo*mix(zenith,vec3(1.),.65),smoothstep(.025,.19,h)*.86);
        }
        float r = length(d-sun);
        sky += (1.-grey)*(vec3(1.,.63,.32)*exp(-9.*r)*.72 + 1.-smoothstep(.008,.012,r));
        gl_FragColor = vec4(mix(mist,sky,smoothstep(0.,.055,h)),1.);
        #include <colorspace_fragment>
      }`
  });
  const mesh = new T.Mesh(new T.SphereGeometry(1, 32, 16), material);
  mesh.frustumCulled = false;
  mesh.renderOrder = 10000;
  return mesh;
}

// Une instance exclusive par scène. Le trajet reste maître de la caméra et du temps.
export function createAtmosphere(scene, renderer, {
  profile = 'low', mood = 'day', azimuth = -2.02, horizon, baseURL,
  maxBytes = Infinity
} = {}) {
  const quality = profiles[profile] ?? profiles.low;
  const weather = skies[mood] ?? skies.day;
  const cloudy = mood === 'overcast';
  const range = Math.min(horizon ?? quality.range, quality.range);
  const old = {
    fog: scene.fog, environment: scene.environment, intensity: scene.environmentIntensity,
    rotation: scene.environmentRotation.clone(), shadows: renderer.shadowMap.enabled,
    type: renderer.shadowMap.type, tone: renderer.toneMapping, exposure: renderer.toneMappingExposure
  };
  renderer.toneMapping = T.ACESFilmicToneMapping;
  renderer.toneMappingExposure = mood === 'sunset' ? 1.08 : 1;
  scene.environment = null;
  scene.fog = new T.Fog(weather.mist, range * weather.haze, range * (cloudy ? .69 : .98));
  const yaw = (153.5 / 256 - .5) * 2 * Math.PI - azimuth;
  const direction = new T.Vector3().setFromSphericalCoords(1,
    (weather.row + .5) * Math.PI / 128, Math.PI / 2 - azimuth);
  const sky = dome(weather, direction.clone().applyAxisAngle(new T.Vector3(0,1,0), -yaw),
    scene.fog.color, cloudy);
  sky.rotation.y = yaw;
  const tint = new T.Color().fromArray(weather.sh).multiplyScalar(1 / weather.sh[1]);
  const fill = new T.HemisphereLight(tint.lerp(new T.Color(weather.top), .48),
    mood === 'sunset' ? 0xb37f68 : 0xaba598, cloudy ? 2 : mood === 'sunset' ? .92 : 1.47);
  const sun = new T.DirectionalLight(weather.sun, weather.power);
  scene.add(sky, fill, sun, sun.target);
  const size = renderer.capabilities.maxTextureSize >= quality.shadow ? quality.shadow : 0;
  renderer.shadowMap.enabled = sun.castShadow = !!size;
  if (size) {
    renderer.shadowMap.type = T.PCFSoftShadowMap;
    const shadow = sun.shadow;
    shadow.mapSize.set(size, size);
    shadow.bias = -.00022;
    shadow.normalBias = .035;
    shadow.intensity = cloudy ? .32 : .88;
    Object.assign(shadow.camera, { left: -24, right: 24, bottom: -24, top: 24, near: 1, far: 145 });
    shadow.camera.updateProjectionMatrix();
  }
  // Stabiliser le centre dans le plan de la carte, même sur une pente.
  const right = new T.Vector3(direction.z, 0, -direction.x).normalize();
  const up = new T.Vector3().crossVectors(direction, right);
  function update(camera, focus = camera.position) {
    camera.getWorldPosition(sky.position);
    const center = sun.target.position.copy(focus);
    if (size) {
      const step = 48 / size;
      for (const axis of [right, up]) {
        const d = center.dot(axis);
        center.addScaledVector(axis, Math.round(d / step) * step - d);
      }
    }
    sun.position.copy(center).addScaledVector(direction, 72);
  }
  sun.position.copy(direction).multiplyScalar(72);

  const controller = new AbortController();
  const { signal } = controller;
  let panorama, environment, pending;
  let remaining = maxBytes;
  async function get(name, limit) {
    if (remaining < limit || signal.aborted) return;
    remaining -= limit;
    const response = await fetch(new URL(weather.id + '/' + name, baseURL), { signal });
    if (!response.ok || +response.headers.get('Content-Length') > limit) return;
    const bytes = await response.arrayBuffer();
    if (!signal.aborted && bytes.byteLength <= limit) return bytes;
  }
  async function load() {
    // Réserver les maxima des fichiers locaux, un seul transfert à la fois.
    const width = Math.min(quality.width, renderer.capabilities.maxTextureSize);
    if (signal.aborted) return 'disposed';
    if (!baseURL || width < 512) return 'gradient';
    try {
      const data = await get('bg_' + width + '.webp', width === 512 ? 23000 : width === 1024 ? 80000 : 277000);
      if (data && !signal.aborted) {
        const bitmap = await createImageBitmap(new Blob([data]), { imageOrientation: 'flipY' });
        if (signal.aborted || bitmap.width !== width || bitmap.height !== width / 2) bitmap.close();
        else {
          panorama = new T.Texture(bitmap);
          panorama.colorSpace = T.SRGBColorSpace;
          panorama.wrapS = T.RepeatWrapping;
          panorama.generateMipmaps = false;
          panorama.minFilter = T.LinearFilter;
          panorama.needsUpdate = true;
          sky.material.uniforms.clouds.value = panorama;
          sky.material.uniforms.loaded.value = 1;
        }
      }
    } catch { /* Le dégradé reste disponible. */ }
    if (!signal.aborted && size && renderer.extensions.has('EXT_color_buffer_float')) {
      let source, generator;
      try {
        const data = await get('env_512.hdr', 416000);
        if (data && !signal.aborted) {
          const hdr = new HDRLoader().parse(data);
          if (hdr.width !== 512 || hdr.height !== 256) throw Error('HDR V7');
          source = new T.DataTexture(hdr.data, hdr.width, hdr.height, T.RGBAFormat, hdr.type);
          source.colorSpace = T.LinearSRGBColorSpace;
          source.flipY = true;
          source.minFilter = source.magFilter = T.LinearFilter;
          source.needsUpdate = true;
          generator = new T.PMREMGenerator(renderer);
          environment = generator.fromEquirectangular(source);
          scene.environmentRotation.set(0, yaw, 0);
          scene.environmentIntensity = weather.ibl;
          scene.environment = environment.texture;
          fill.intensity *= .8;
        }
      } catch { /* Diffus SH0 et soleil restent actifs. */ }
      finally { source?.dispose(); generator?.dispose(); }
    }
    return signal.aborted ? 'disposed' : environment ? 'hdr' : panorama ? 'webp' : 'gradient';
  }
  function dispose() {
    if (signal.aborted) return;
    controller.abort();
    scene.remove(sky, fill, sun, sun.target);
    scene.fog = old.fog;
    scene.environment = old.environment;
    scene.environmentRotation.copy(old.rotation);
    scene.environmentIntensity = old.intensity;
    renderer.shadowMap.enabled = old.shadows;
    renderer.shadowMap.type = old.type;
    renderer.toneMapping = old.tone;
    renderer.toneMappingExposure = old.exposure;
    sun.dispose();
    sky.geometry.dispose();
    sky.material.dispose();
    panorama?.image.close();
    panorama?.dispose();
    environment?.dispose();
  }
  return { update, load: () => pending ??= load(), dispose };
}
