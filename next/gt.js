import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { grid, mesh, batch, canvas, pbr, paint } from "./mesh.js";
import { mix, smooth } from "./route.mjs";
// Aster GT. Longitudinal stations run towards +Z, the rear of the car.
export function coupe(scene, shade, low) {
  const root = new T.Group();
  scene.add(root);
  const { add, box, finish } = batch(root);
  const red = new T.MeshPhysicalMaterial({
    color: 0xeb2108,
    roughness: 0.22,
    metalness: 0.48,
    clearcoat: low ? 0 : 1,
    clearcoatRoughness: 0.12,
    side: T.DoubleSide,
  });
  const carbon = pbr(0x151723, 0.38, 0.35, { side: T.DoubleSide }),
    rubber = pbr(0x12121a, 0, 0.91),
    steel = pbr(0xb9c3cf, 0.84, 0.19),
    glass = pbr(0x0a1424, 0.45, 0.085, {
      side: T.DoubleSide,
      envMapIntensity: 1.55,
    });
  const light = paint(0xff3816, { toneMapped: false }),
    core = paint(0xffae76, { toneMapped: false }),
    dark = pbr(0x440311, 0.4, 0.16);
  function soft(m, w, h, d, r, ...args) {
    add(new RoundedBoxGeometry(w, h, d, 3, r), m, ...args);
  }
  // Smooth shoulder line with raised haunches, tapered nose and inset sill
  const width = (z) =>
    0.965 +
    0.084 * Math.exp(-((z - 1.42) ** 2) / 0.39) +
    0.048 * Math.exp(-((z + 1.4) ** 2) / 0.35) -
    0.24 * smooth(1.81, 2.38, Math.abs(z));
  const height = (z) =>
    0.812 +
    0.155 * Math.exp(-((z - 1.41) ** 2) / 0.56) +
    0.093 * Math.exp(-((z + 1.39) ** 2) / 0.26) +
    0.049 * z -
    0.2 * smooth(1.73, 2.34, -z);
  const shell = [
    [0, 0.19],
    [0.83, 0.18],
    [0.94, 0.24],
    [0.985, 0.54],
    [1, 0.77],
    [0.995, 0.91],
    [0.969, 0.975],
    [0.92, 1],
    [0.85, 0.991],
    [0.77, 0.968],
    [0.63, 0.93],
    [0.38, 0.925],
    [0, 0.928],
  ];
  for (let side of [-1, 1]) {
    add(
      grid(shell.length - 1, 84, (i, j) => {
        let z = mix(-2.28, 2.14, j / 84),
          [x, y] = shell[i],
          arch = Math.hypot(
            (Math.abs(z) - 1.4) / 0.43,
            Math.max(0, y - 0.38) / 0.46,
          );
        return [
          [
            side * x * (width(z) - 0.085 * (1 - smooth(0.94, 1.08, arch))),
            y * height(z),
            z,
          ],
        ];
      }),
      red,
    );
    for (let z of [-1.4, 1.4]) {
      const tire = new T.Group();
      root.add(tire);
      tire.position.set(side * (z > 0 ? 0.924 : 0.89), 0.37, z);
      const w = batch(tire);
      function disk(m, r, h, x) {
        w.add(
          new T.CylinderGeometry(r, r, h, 40),
          m,
          side * x,
          0,
          0,
          0,
          0,
          Math.PI / 2,
        );
      }
      disk(rubber, 0.371, 0.305, 0);
      disk(steel, 0.283, 0.025, 0.151);
      disk(carbon, 0.267, 0.026, 0.153);
      disk(steel, 0.066, 0.047, 0.16);
      for (let i = 0; i < 10; i++) {
        let a = (i * Math.PI) / 5;
        w.box(
          steel,
          0.028,
          0.04,
          0.235,
          side * 0.174,
          0.15 * Math.sin(a),
          0.15 * Math.cos(a),
          0,
          -a + 0.13,
        );
      }
      w.finish();
      tire.name = "wheel";
    }
    soft(carbon, 0.12, 0.105, 2.04, 0.024, side * 0.933, 0.173, 0);
    soft(red, 0.047, 0.04, 1.88, 0.018, side * 0.995, 0.21, 0);
    soft(
      carbon,
      0.24,
      0.046,
      0.09,
      0.019,
      side * 0.995,
      0.93,
      -0.62,
      0,
      0,
      side * 0.36,
    );
    soft(red, 0.212, 0.118, 0.226, 0.055, side * 1.117, 0.99, -0.61);
    soft(glass, 0.179, 0.077, 0.031, 0.015, side * 1.117, 0.985, -0.5);
  }
  soft(red, 1.72, 0.38, 0.29, 0.12, 0, 0.442, -2.16);
  soft(carbon, 1.875, 0.094, 0.36, 0.033, 0, 0.179, -2.16);
  // Curved glass canopy, pillars and solid roof
  function cabin(z, t) {
    const hump = Math.pow(
      Math.max(0.0001, Math.sin(((z + 1.42) / 3.12) * Math.PI)),
      1.28,
    );
    return [
      t * (0.86 - 0.11 * hump),
      0.77 +
        0.046 * z +
        0.025 * t * t +
        0.524 * hump * Math.pow(1 - t * t, 0.42),
      z,
    ];
  }
  function panel(m, z0, z1, a, b, raise) {
    add(
      grid(36, 24, (i, j) => {
        let pt = cabin(mix(z0, z1, j / 24), mix(a, b, i / 36));
        pt[1] += raise;
        return [pt];
      }),
      m,
    );
  }
  panel(glass, -1.42, 1.7, -1, 1, 0);
  panel(red, -0.42, 0.59, -0.84, 0.84, 0.012);
  for (let s of [-1, 1]) {
    panel(red, -1.24, 1.58, s * 0.77, s * 0.865, 0.016);
    panel(carbon, 0.449, 0.54, s * 0.82, s * 0.999, 0.01);
    for (let i = 0; i < 5; i++)
      box(
        carbon,
        0.16,
        0.022,
        0.042,
        s * 0.758,
        height(1.12 + i * 0.092) * 0.985,
        1.12 + i * 0.092,
        s * 0.27,
      );
  }
  // Rear fascia follows a shallow chevron across the width
  soft(red, 1.88, 0.597, 0.422, 0.128, 0, 0.586, 1.968);
  soft(carbon, 1.87, 0.348, 0.32, 0.073, 0, 0.339, 2.04);
  soft(carbon, 1.902, 0.064, 0.43, 0.028, 0, 0.156, 2.017);
  soft(carbon, 1.822, 0.234, 0.235, 0.061, 0, 0.706, 2.079);
  for (let i = -21; i <= 21; i++)
    if (Math.abs(i) > 7 && Math.abs(i) < 14)
      box(steel, 0.007, 0.13, 0.006, i * 0.035, 0.363, 2.203, 0, 0, 0.226);
  for (let s of [-1, 1]) {
    box(light, 0.176, 0.027, 0.02, s * 0.724, 0.521, 2.187);
    for (let j = 0; j < 5; j++)
      box(
        carbon,
        0.389,
        0.021,
        0.036,
        s * 0.52,
        0.913 + j * 0.017,
        2.041 - j * 0.073,
        0,
        0.19,
      );
  }
  soft(red, 1.87, 0.076, 0.26, 0.038, 0, 0.86, 2.087);
  for (let s of [-1, 1]) {
    soft(
      dark,
      0.828,
      0.137,
      0.064,
      0.032,
      s * 0.476,
      0.711,
      2.192,
      s * 0.052,
      0,
      s * 0.064,
    );
    soft(
      light,
      0.825,
      0.041,
      0.045,
      0.02,
      s * 0.475,
      0.75,
      2.219,
      s * 0.049,
      0,
      s * 0.069,
    );
    soft(
      core,
      0.8,
      0.009,
      0.048,
      0.004,
      s * 0.48,
      0.756,
      2.22,
      s * 0.049,
      0,
      s * 0.069,
    );
    for (let i = 0; i < 9; i++)
      box(
        light,
        0.047,
        0.068,
        0.017,
        s * (0.234 + i * 0.072),
        0.664 + i * 0.005,
        2.231 - i * 0.003,
        0,
        0,
        -s * 0.54,
      );
    for (let x of [0.576, 0.761]) {
      const pipe = (m, r, d, z) =>
        add(
          new T.CylinderGeometry(r, r, d, 32),
          m,
          s * x,
          0.347,
          z,
          0,
          Math.PI / 2,
        );
      pipe(steel, 0.093, 0.162, 2.18);
      pipe(rubber, 0.076, 0.167, 2.181);
    }
    for (let i = 0; i < 3; i++)
      box(
        carbon,
        0.023,
        0.123,
        0.36,
        s * (0.122 + i * 0.155),
        0.155,
        2.13,
        0,
        0.117,
      );
    box(steel, 0.022, 0.112, 0.024, s * 0.032, 0.716, 2.213, 0, 0, s * 0.62);
    box(carbon, 0.043, 0.249, 0.133, s * 0.563, 1.007, 1.893, 0, -0.28);
    box(carbon, 0.027, 0.11, 0.31, s * 1.006, 1.126, 1.97, 0, 0.1);
  }
  soft(carbon, 2.023, 0.053, 0.225, 0.025, 0, 1.117, 1.944, 0, -0.062);
  box(red, 1.99, 0.013, 0.024, 0, 1.132, 2.055);
  const plate = canvas(384, 94, (c) => {
    c.fillStyle = "#101321";
    c.fillRect(0, 0, 384, 94);
    c.strokeStyle = "#c1c6cb";
    c.lineWidth = 7;
    c.strokeRect(0, 0, 384, 94);
    c.fillStyle = "white";
    c.font = "italic 900 68px Arial";
    c.textAlign = "center";
    c.fillText("A S T E R", 192, 72);
  });
  box(paint(0xffffff, { map: plate }), 0.476, 0.119, 0.024, 0, 0.365, 2.203);
  finish();
  const halo = canvas(128, 64, (c) => {
    c.scale(2, 1);
    const g = c.createRadialGradient(32, 32, 1, 32, 32, 32);
    g.addColorStop(0, "#ff310ed0");
    g.addColorStop(0.4, "#ff160660");
    g.addColorStop(1, "#ff000000");
    c.fillStyle = g;
    c.fillRect(0, 0, 64, 64);
  });
  const glow = paint(0xffffff, {
    map: halo,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
  });
  for (let s of [-1, 1])
    mesh(
      root,
      new T.PlaneGeometry(1.56, 0.54),
      glow,
      false,
      false,
    ).position.set(s * 0.53, 0.716, 2.272);
  const ao = mesh(
    root,
    new T.PlaneGeometry(3.43, 6.7).rotateX(-Math.PI / 2),
    shade,
    false,
    false,
  );
  ao.position.y = 0.044;
  const wheels = root.children.filter((c) => c.name === "wheel");
  return {
    root,
    update(car) {
      for (let wheel of wheels) wheel.rotation.x = -car.s / 0.37;
      glow.opacity = car.brake ? 1 : 0.48;
      light.color.set(car.brake ? 0xff6844 : 0xff2711);
    },
  };
}
