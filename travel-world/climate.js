import * as T from "three";

// No post-processing buffers. The same distance yields the same conditions after resume.
export function climate({ scene, sky, sun, ambient, road, terrain, rnd }) {
  const drops = [];
  for (let i = 0; i < 460; i++) {
    const x = rnd() * 26 - 13,
      y = rnd() * 26,
      z = 3 - rnd() * 28;
    drops.push(x, y, z, x + 0.034, y - 0.42, z + 0.05);
  }
  const geometry = new T.BufferGeometry();
  geometry.setAttribute("position", new T.Float32BufferAttribute(drops, 3));
  const rain = new T.LineSegments(
    geometry,
    new T.LineBasicMaterial({
      color: 0xe1ecff,
      transparent: true,
      opacity: 0.46,
      depthWrite: false,
    }),
  );
  scene.add(rain);
  const dawn = new T.Color(0xffaf7d),
    night = new T.Color(0x293d68),
    day = new T.Color(0xffffff);
  const clear = new T.Color(0x84999b),
    mist = new T.Color(0x909fa7);
  const lamp = { value: 0 };
  road.onBeforeCompile = (shader) => {
    shader.uniforms.beam = lamp;
    shader.fragmentShader =
      "uniform float beam;\n" +
      shader.fragmentShader.replace(
        "#include <opaque_fragment>",
        `
      float cone = smoothstep(0.06,0.22,vMapUv.x)*(1.0-smoothstep(0.9,1.0,vMapUv.x));
      outgoingLight += vec3(.105,.092,.066)*cone*beam*(1.0-smoothstep(6.0,45.0,gl_FragCoord.z/gl_FragCoord.w));
      #include <opaque_fragment>
    `,
      );
  };
  // Route finale : nuit « clair de lune » pour un enfant. Les surfaces et lumières ne s'assombrissent qu'à
  // NIGHT_SHADE de la nuit complète ; lampadaires, phares et fenêtres suivent la nuit réelle (light.lamps).
  const NIGHT_SHADE = 0.6;
  // V6.4 : intensités brutes (teinte de l'eau du trajet pilote), hors de l'état public renvoyé.
  const light = { darkness: 0, cloud: 0, rain: 0 };
  const update = (s, journey, camera, shift=0) => {
    const phase = s / 1500,
      local = journey.map === "alsace";
    const daylight = Math.cos(phase * Math.PI * 2);
    const lamps = T.MathUtils.smoothstep(-daylight, 0.06, 0.93),
      darkness = lamps * NIGHT_SHADE;
    const dusk =
      1 - T.MathUtils.smoothstep(Math.abs(daylight + 0.15), 0.01, 0.57);
    const zone = journey.parts[Math.min(14, Math.floor(s / 100))].zone;
    const weather = ((journey.seed % 4) + Math.floor((s + 85) / 475)) % 4;
    const intensity = Math.min(
      1,
      Math.abs(((s + 85) % 475) - 237.5) < 157
        ? 1
        : (237.5 - Math.abs(((s + 85) % 475) - 237.5)) / 80,
    );
    const cloud = weather ? intensity : 0;
    const tunnel = !local && s-shift >= 810 && s-shift < 883;
    const fog = weather === 3 ? intensity : 0;
    rain.visible = weather === 2 && !tunnel && intensity > 0.02;
    rain.material.opacity = 0.45 * intensity;
    rain.position.copy(camera.position);
    rain.position.y -= 8 + ((s * 0.64) % 8);
    const shadow = tunnel ? 0.73 : 0;
    sun.intensity =
      2.1 * (1 - 0.83 * darkness) * (1 - 0.66 * cloud) * (1 - shadow);
    sun.color.setHex(0xffedc4).lerp(dawn, dusk);
    sun.position.x = -6 + phase * 12;
    ambient.intensity = 1.94 - 0.84 * darkness - 0.22 * cloud;
    ambient.color.copy(day).lerp(night, darkness * 0.56);
    sky.material.color
      .copy(day)
      .lerp(dawn, dusk * 0.69)
      .lerp(mist, cloud * 0.65)
      .lerp(night, darkness);
    scene.fog.color
      .copy(clear)
      .lerp(dawn, dusk * 0.38)
      .lerp(mist, cloud)
      .lerp(night, darkness);
    scene.fog.density =
      0.0044 + 0.0016 * cloud + 0.005 * fog + (zone === "alpes" ? 0.0007 : 0);
    for (const m of terrain)
      m.color
        .copy((m.userData.dayColor ||= m.color.clone()))
        .multiplyScalar(1 - 0.55 * darkness - 0.2 * cloud);
    road.color.copy(day).multiplyScalar(1 - 0.58 * darkness - 0.31 * cloud);
    lamp.value = Math.max(lamps, shadow);
    light.darkness = darkness;
    light.lamps = lamps;
    light.cloud = cloud;
    light.dusk = dusk;
    light.fog = fog;
    light.shelter = local ? 0 : T.MathUtils.smoothstep(s-shift,805,814) * (1-T.MathUtils.smoothstep(s-shift,878,888));
    light.rain = weather === 2 ? intensity : 0;
    return {
      weather: ["soleil", "nuages", "pluie", "brouillard"][weather],
      night: lamps > 0.5,
      tunnel,
    };
  };
  update.light = light;
  return update;
}
