import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";
import { grid, mesh, pbr, canvas, paint } from "./mesh.js";
import { mix, smooth, frame } from "./route.mjs";
const styles = [
  // length, half-width, belt, roof, rear glass rake, paint
  [4.71, 0.931, 0.98, 1.446, 1.59, 0x3461a1],
  [4.14, 0.873, 0.997, 1.52, 0.62, 0x962112],
  [4.86, 0.978, 1.11, 1.75, 0.65, 0xe6e1d7],
  [5.26, 1.008, 1.184, 2.184, 0.27, 0xd1d4de],
  [4.55, 0.911, 0.957, 1.39, 1.28, 0x566270],
  [4.93, 0.949, 1.068, 1.61, 0.71, 0x192132],
];
function vehicle(style, shade, m, lights, id, far) {
  const [length, w, belt, height, rake, color] = style,
    z = length / 2,
    van = id === 3,
    r = height > 1.55 ? 0.356 : 0.311;
  const root = new T.Group(),
    parts = [],
    lamps = [];
  const dark = 0x141920,
    steel = 0xa8afb8,
    glass = 0x172334;
  function add(g, c, x = 0, y = 0, z = 0, rz = 0) {
    g.rotateZ(rz).translate(x, y, z);
    const a = new T.Color(c),
      v = [];
    for (let i = 0; i < g.attributes.position.count; i++) v.push(a.r, a.g, a.b);
    g.setAttribute("color", new T.Float32BufferAttribute(v, 3));
    (c === 0xff1614 || c === 0xfffce1 ? lamps : parts).push(
      g.index ? g.toNonIndexed() : g,
    );
  }
  function box(c, w, h, l, ...args) {
    add(new T.BoxGeometry(w, h, l), c, ...args);
  }
  function round(c, w, h, l, rad, ...args) {
    add(new RoundedBoxGeometry(w, h, l, 2, rad), c, ...args);
  }
  round(color, w * 2, belt - 0.19, length, 0.193, 0, belt / 2 + 0.102, 0);
  round(dark, 2 * w - 0.057, 0.177, length + 0.008, 0.079, 0, 0.245, 0);
  const a = -z + (van ? 0.62 : 1.04),
    b = z - (rake > 1 ? 0.66 : 0.093);
  const from = a + (van ? 0.63 : 0.94),
    to = z - rake;
  function body(t, u) {
    let x = w * (0.961 - (van ? 0.068 : 0.165) * u);
    let front = mix(a, from, u),
      back = mix(b, to, u);
    let y = mix(belt - 0.035, height - 0.039, u);
    return [x, t, y, front, back];
  }
  for (let s of [-1, 1]) {
    const black = van ? color : glass;
    add(
      grid(8, 3, (i, j) => {
        let [x, , y, l, h] = body(0, j / 3);
        return [[s * x, y, mix(l, h, i / 8)]];
      }),
      black,
    );
    for (let t of [0, 0.48, 1])
      add(
        grid(1, 1, (i, j) => {
          let [x, , y, l, h] = body(0, j);
          return [[s * (x + 0.009), y, mix(l, h, t) + (i - 0.5) * 0.117]];
        }),
        t === 0.48 ? dark : color,
      );
    if (van) box(glass, 0.03, 0.591, 0.87, s * 0.931, 1.546, -0.777);
    for (let f of [-1, 1]) {
      let axle = f * (z - 0.793);
      add(
        new T.CylinderGeometry(r, r, 0.234, far ? 8 : 24),
        0x111117,
        s * (w - 0.094),
        r,
        axle,
        Math.PI / 2,
      );
      if (far) continue;
      add(
        new T.CylinderGeometry(r * 0.719, r * 0.719, 0.02, 20),
        steel,
        s * (w + 0.027),
        r,
        axle,
        Math.PI / 2,
      );
      add(
        new T.CylinderGeometry(r * 0.59, r * 0.59, 0.022, 20),
        dark,
        s * (w + 0.031),
        r,
        axle,
        Math.PI / 2,
      );
      for (let i = 0; i < 8; i++) {
        let theta = (i * Math.PI) / 4;
        add(
          new T.BoxGeometry(0.012, 0.036, 0.189).rotateX(theta),
          steel,
          s * (w + 0.045),
          r + 0.094 * Math.sin(-theta),
          axle + 0.094 * Math.cos(theta),
        );
      }
    }
    round(
      color,
      0.248,
      0.135,
      0.234,
      0.056,
      s * (w + 0.071),
      belt + 0.066,
      a + 0.36,
    );
    for (let t of [0, 1])
      box(steel, 0.018, 0.036, 0.176, s * w, belt - 0.17, a + 0.812 + t * 0.97);
    box(steel, 0.026, 0.027, b - a, s * w * 0.965, belt, a + (b - a) * 0.5);
    round(
      dark,
      0.542,
      0.172,
      0.122,
      0.043,
      s * (w - 0.331),
      belt - 0.226,
      z - 0.044,
    );
    box(
      0xff1614,
      0.447,
      0.055,
      0.048,
      s * (w - 0.331),
      belt - 0.196,
      z + 0.008,
    );
    box(0xff1614, 0.064, 0.13, 0.048, s * (w - 0.53), belt - 0.232, z + 0.01);
    box(0xff1614, 0.18, 0.046, 0.054, s * (w - 0.248), 0.36, z - 0.009);
    box(0xfffce1, 0.419, 0.101, 0.085, s * (w - 0.31), belt - 0.223, -z + 0.02);
    box(steel, 0.127, 0.07, 0.092, s * (w - 0.319), 0.23, z + 0.009);
    add(
      grid(4, 4, (i, j) => {
        let [x, , y, l, h] = body(0, j / 4);
        return [[(i / 2 - 1) * x, y, s > 0 ? h : l]];
      }),
      glass,
    );
  }
  round(
    color,
    w * (van ? 1.89 : 1.681),
    0.123,
    to - from + 0.09,
    0.061,
    0,
    height - 0.051,
    (from + to) / 2,
  );
  box(dark, 0.848, 0.221, 0.044, 0, belt - 0.278, -z);
  for (let i = 0; i < 4; i++)
    box(steel, 0.806, 0.018, 0.055, 0, belt - 0.361 + i * 0.052, -z);
  box(
    0xff1614,
    0.418,
    0.028,
    0.044,
    0,
    height - 0.135,
    to + 0.09 * (rake > 0.9 ? 2 : 1),
  );
  box(steel, 0.116, 0.067, 0.039, 0, belt - 0.195, z + 0.012);
  if (!far) {
    const plate = canvas(256, 64, (c) => {
      c.fillStyle = "#efece6";
      c.fillRect(0, 0, 256, 64);
      c.fillStyle = "#101522";
      c.font = "bold 43px Arial";
      c.fillText("TI " + (42311 + id * 3257), 33, 49);
      c.fillStyle = "#b91721";
      c.fillRect(7, 15, 19, 30);
    });
    mesh(
      root,
      new T.PlaneGeometry(0.479, 0.12),
      paint(0xffffff, { map: plate }),
      false,
    ).position.set(0, 0.503, z + 0.026);
  }
  mesh(root, mergeGeometries(parts), m, !far);
  mesh(root, mergeGeometries(lamps), lights, false, false);
  mesh(
    root,
    new T.PlaneGeometry(w * 3.4, length * 1.41).rotateX(-Math.PI / 2),
    shade,
    false,
    false,
  ).position.y = 0.045;
  return root;
}
export function fleet(scene, sim, shade) {
  const body = pbr(0xffffff, 0.34, 0.264, {
    vertexColors: true,
    side: T.DoubleSide,
  });
  const lights = paint(0xffffff, { vertexColors: true, toneMapped: false });
  const models = [false, true].flatMap((far) =>
    styles.map((style, id) => vehicle(style, shade, body, lights, id, far)),
  );
  const active = new Map(),
    pool = models.map(() => []);
  return () => {
    for (let a of sim.traffic) {
      const ds = a.s - sim.car.s;
      let o = active.get(a);
      const visible = ds <= 310 && ds >= -16;
      const index = a.model + (ds > 82 ? styles.length : 0);
      if (!visible || (o && o.userData.slot !== index)) {
        if (o) {
          active.delete(a);
          o.visible = false;
          pool[o.userData.slot].push(o);
          o = null;
        }
        if (!visible) continue;
      }
      if (!o) {
        o = pool[index].pop() || models[index].clone();
        o.userData.slot = index;
        o.visible = true;
        scene.add(o);
        active.set(a, o);
      }
      const f = frame(a.s);
      o.position.set(...f.point(a.lane, 0.012));
      o.rotation.set(f.pitch, f.yaw, 0, "YXZ");
      if (a.lane < 0) o.rotateY(Math.PI);
    }
  };
}
