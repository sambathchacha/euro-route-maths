import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function createTravelWorld(canvas) {
  const gl = canvas.getContext("webgl2", { antialias: true, alpha: false });
  if (!gl) {
    throw Error("WebGL 2");
  }
  const renderer = new T.WebGLRenderer({ canvas, context: gl }),
    scene = new T.Scene(),
    camera = new T.PerspectiveCamera(51, 1, 0.12, 1150);
  const { sin, cos, PI, atan, abs } = Math,
    V = T.Vector3;
  let seed = 247;
  function rnd() {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  }
  function tex(w, h, draw) {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    draw(c.getContext("2d"), w, h);
    const t = new T.CanvasTexture(c);
    t.colorSpace = T.SRGBColorSpace;
    t.wrapS = t.wrapT = T.RepeatWrapping;
    t.anisotropy = 4;
    return t;
  }
  const basic = (color, map = null) =>
    new T.MeshBasicMaterial({ color, map, side: T.DoubleSide });
  const lit = (color, map = null) =>
    new T.MeshLambertMaterial({ color, map, side: T.DoubleSide });
  function mesh(g, m, parent = scene, x = 0, y = 0, z = 0) {
    const o = new T.Mesh(g, m);
    parent.add(o);
    o.position.set(x, y, z);
    return o;
  }
  function box(p, m, x, y, z, w, h, d) {
    return mesh(new T.BoxGeometry(w, h, d), m, p, x, y, z);
  }
  scene.fog = new T.FogExp2(0xabbab0, 0.0056);
  scene.add(new T.HemisphereLight(0xfffaff, 0xaaa19b, 1.94));
  const sun = new T.DirectionalLight(0xffedc4, 2.1);
  sun.position.set(-5, 7, -4);
  scene.add(sun);
  // Painted skyline around the route
  const skyTex = tex(4096, 1024, (c, w, h) => {
    const grad = c.createLinearGradient(0, 0, 0, 550);
    for (const [k, col] of [
      [0, "#2c78bd"],
      [0.56, "#72b7e5"],
      [0.91, "#ffecc7"],
      [1, "#eeddb9"],
    ])
      grad.addColorStop(k, col);
    c.fillStyle = grad;
    c.fillRect(0, 0, w, h);
    for (let i = 0; i < 100; i++) {
      let x = rnd() * w,
        y = 220 + rnd() * 245,
        r = 10 + rnd() * 45;
      for (let j = 0; j < 90; j++) {
        const f = rnd() - 0.5;
        c.fillStyle = "rgba(255,253,241,.12)";
        c.beginPath();
        c.ellipse(
          x + f * r * 5,
          y - r * rnd() * (1 - abs(f) * 2),
          r * (0.2 + rnd() * 0.6),
          r * 0.24,
          0,
          0,
          7,
        );
        c.fill();
      }
    }
    for (let j = 0; j < 4; j++) {
      c.fillStyle = ["#a8b7c1", "#90a7ae", "#728e94", "#617d76"][j];
      for (let x = 0; x < w; x++) {
        let a = (x * 2 * PI) / w;
        let y =
          432 +
          j * 17 +
          24 * sin(9 * a + j * 5) +
          11 * sin(26 * a + j * 7) +
          4 * sin(71 * a) +
          3 * rnd();
        c.fillRect(x, y, 1, 600);
      }
    }
    const haze = c.createLinearGradient(0, 414, 0, 521);
    haze.addColorStop(0, "#abbab000");
    haze.addColorStop(1, "#abbab0");
    c.fillStyle = haze;
    c.fillRect(0, 414, w, 610);
  });
  const sky = mesh(
    new T.CylinderGeometry(600, 600, 942, 100, 1, true),
    basic(0xffffff, skyTex),
  );
  sky.material.fog = false;
  sky.material.depthWrite = false;
  sky.renderOrder = -2;
  const X = (s) => 28 * sin(s / 85) + 11 * sin(s / 48),
    Y = (s) => 3.9 * cos(s / 81) + 1.4 * sin(s / 44);
  const yaw = (s) => -atan((X(s + 1) - X(s - 1)) / 2);
  const ground = (s, u) =>
    Y(s) +
    Math.max(0, abs(u) - 6) *
      (0.073 + 0.088 * sin(s / 59 + u / 53) + 0.045 * cos(u / 15));
  function grain(c, w, h, n) {
    for (let i = 0; i < n; i++) {
      c.fillStyle = rnd() > 0.5 ? "#ffffff20" : "#00000026";
      c.fillRect(rnd() * w, rnd() * h, 1 + rnd() * 2, 1 + rnd() * 2);
    }
  }
  const asphalt = tex(512, 1024, (c, w, h) => {
    c.fillStyle = "#575858";
    c.fillRect(0, 0, w, h);
    for (let x of [65, 187, 325, 447]) {
      let g = c.createLinearGradient(x - 45, 0, x + 45, 0);
      g.addColorStop(0, "#16161700");
      g.addColorStop(0.5, "#16161730");
      g.addColorStop(1, "#16161700");
      c.fillStyle = g;
      c.fillRect(x - 45, 0, 90, h);
    }
    c.fillStyle = "#fffcde";
    for (let x of [15, 489]) c.fillRect(x, 0, 8, h);
    c.fillRect(251, 0, 10, 340);
    grain(c, w, h, 190000);
  });
  const fields = [
    "#9ca849",
    "#d2ad54",
    "#809142",
    "#b5bb52",
    "#a99351",
    "#759447",
  ].map((col) =>
    basic(
      0xffffff,
      tex(256, 256, (c, w, h) => {
        c.fillStyle = col;
        c.fillRect(0, 0, w, h);
        for (let i = 0; i < 256; i += 8) {
          c.fillStyle = "#30270925";
          c.fillRect(i, 0, 3, h);
        }
        grain(c, w, h, 30000);
      }),
    ),
  );
  const road = basic(0xffffff, asphalt),
    gravel = basic(0xb9ac8e),
    grass = fields[0];
  let sector, shadows;
  function strip(s0, s1, a, b, m, repeat, width = 1) {
    const pts = [],
      uv = [],
      idx = [],
      colors = [],
      cols = Math.ceil(abs(b - a) / (abs(a) < 12 ? 1.6 : 6));
    for (let s = s0, i = 0; s <= s1; s += 2, i++) {
      for (let j = 0; j <= cols; j++) {
        const u = a + ((b - a) * j) / cols;
        pts.push(X(s) + u, ground(s, u), -s);
        uv.push((width * j) / cols, s / repeat);
        let light = 1;
        for (const [t, v, r] of shadows) {
          if (abs(t - s) > r) continue;
          const q = ((t - s) ** 2 + (u - v) ** 2) / (r * r);
          if (q < 1) light = Math.min(light, 0.42 + 0.58 * q * q);
        }
        colors.push(light, light, light);
        let k = i * (cols + 1) + j;
        if (i && j)
          idx.push(k - cols - 2, k - cols - 1, k, k - cols - 2, k, k - 1);
      }
    }
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute("color", new T.Float32BufferAttribute(colors, 3));
    g.setIndex(idx);
    m.vertexColors = true;
    mesh(g, m, sector);
  }
  const bark = tex(384, 512, (c, w, h) => {
    c.fillStyle = "#544130";
    c.beginPath();
    c.moveTo(180, 512);
    c.lineTo(193, 100);
    c.lineTo(202, 512);
    c.fill();
    for (let i = 0; i < 85; i++) {
      let a = rnd() * 6.28,
        r = Math.sqrt(rnd()),
        x = 192 + 138 * cos(a) * r,
        y = 211 + 140 * sin(a) * r;
      c.strokeStyle = "#4c412a";
      c.lineWidth = 4;
      c.beginPath();
      c.moveTo(192, 390);
      c.lineTo(x, y);
      c.stroke();
      for (let j = 0; j < 230; j++) {
        let t = rnd() * 6.28,
          d = rnd() * 45;
        c.fillStyle = ["#263d23", "#3b5727", "#56722c", "#829738", "#acb842"][
          Math.max(
            0,
            Math.min(
              4,
              Math.floor(
                1.7 + (190 - x - y + 200) / 145 - (sin(t) * d) / 31 + rnd(),
              ),
            ),
          )
        ];
        c.beginPath();
        c.arc(x + cos(t) * d, y + sin(t) * d, 2 + rnd() * 8, 0, 7);
        c.fill();
      }
    }
  });
  const foliage = basic(0xffffff, bark);
  foliage.alphaTest = 0.43;
  const shade = basic(
    0xffffff,
    tex(128, 128, (c) => {
      let g = c.createRadialGradient(64, 64, 5, 64, 64, 64);
      g.addColorStop(0, "#201707a0");
      g.addColorStop(1, "#20170700");
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  );
  shade.transparent = true;
  shade.depthWrite = false;
  const verge = basic(
    0xffffff,
    tex(256, 64, (c) => {
      for (let i = 0; i < 900; i++) {
        let x = rnd() * 256;
        c.strokeStyle = ["#7b8324", "#abb13a", "#c1ac48", "#727527"][i % 4];
        c.lineWidth = 1.6;
        c.beginPath();
        c.moveTo(x, 64);
        c.lineTo(x + rnd() * 14 - 7, 18 + 46 * rnd());
        c.stroke();
        if (i % 30 === 0) {
          c.fillStyle = i % 60 ? "#f8eaca" : "#c4451a";
          c.fillRect(x, rnd() * 36 + 6, 3, 4);
        }
      }
    }),
  );
  verge.alphaTest = 0.42;
  const vines = basic(
    0xffffff,
    tex(256, 128, (c) => {
      for (let i = 0; i < 256; i += 4) {
        c.fillStyle = "#594425";
        c.fillRect(i, 32, 4, 96);
        for (let j = 0; j < 20; j++) {
          c.fillStyle = ["#486120", "#78962b", "#8f9e32", "#384b17"][j % 4];
          c.fillRect(i, 16 + 63 * rnd(), 6, 13);
        }
      }
    }),
  );
  vines.alphaTest = 0.5;
  const beam = lit(0x593a2a),
    tile = lit(0xb54825),
    cream = lit(0xffe6b5),
    white = lit(0xffffff);
  const walls = ["#ffe2ac", "#e9a160", "#edc6a9", "#d9e5d6"].map((col) =>
    lit(
      0xffffff,
      tex(256, 256, (c) => {
        c.fillStyle = col;
        c.fillRect(0, 0, 256, 256);
        for (let i = 0; i < 2; i++)
          for (let j = 0; j < 3; j++) {
            let x = j * 85,
              y = i * 128;
            c.fillStyle = "#573425";
            c.fillRect(x, y, 7, 128);
            c.fillRect(x, y, 86, 9);
            c.fillStyle = "#375349";
            c.fillRect(x + 16, y + 34, 60, 55);
            c.fillStyle = "#fff8e0";
            c.fillRect(x + 28, y + 30, 36, 64);
            c.fillStyle = "#375058";
            for (let k = 0; k < 4; k++)
              c.fillRect(
                x + 31 + (k % 2) * 16,
                y + 34 + Math.floor(k / 2) * 28,
                13,
                25,
              );
            c.fillStyle = "#792c20";
            c.fillRect(x + 26, y + 93, 40, 9);
          }
        grain(c, 256, 256, 4000);
      }),
    ),
  );
  function house(p, x, y, z, church) {
    let q = new T.Group();
    p.add(q);
    q.position.set(x, y, z);
    q.rotation.y = rnd() * 0.6 - 0.3;
    box(q, walls[Math.floor(rnd() * 4)], 0, 2.75, 0, 7, 6.5, 9);
    const gable = new T.Shape();
    gable.moveTo(-3.5, 6);
    gable.lineTo(0, 10);
    gable.lineTo(3.5, 6);
    mesh(
      new T.ExtrudeGeometry(gable, { depth: 9, bevelEnabled: false }),
      cream,
      q,
      0,
      0,
      -4.5,
    );
    for (let d of [-1, 1]) {
      box(q, tile, d * 1.95, 7.85, 0, 6, 0.28, 10).rotation.z = -d * 0.85;
      box(q, beam, d * 1.3, 7, 4.52, 0.17, 2.1, 0.12);
    }
    box(q, beam, 0, 7.9, 4.53, 0.22, 4, 0.1);
    box(q, beam, 0, 7, 4.52, 5.5, 0.18, 0.1);
    box(q, cream, 2, 8, -2, 0.67, 3, 0.78);
    if (church) {
      box(q, cream, 0, 9, 3, 4, 19, 4);
      box(q, beam, 0, 16, 5.02, 1.4, 2.4, 0.15);
      mesh(new T.ConeGeometry(3.4, 12, 8), lit(0x394751), q, 0, 24, 3);
    }
  }
  // Merge static scenery per sector to limit draw calls
  const sectors = [],
    black = lit(0x171b22);
  function batch(p) {
    let groups = new Map();
    p.updateMatrixWorld();
    p.traverse((o) => {
      if (!o.isMesh) return;
      let g = o.geometry.index ? o.geometry.toNonIndexed() : o.geometry.clone();
      g.applyMatrix4(o.matrixWorld);
      if (!groups.has(o.material)) groups.set(o.material, []);
      groups.get(o.material).push(g);
    });
    p.clear();
    for (let [m, gs] of groups) {
      const g = mergeGeometries(gs);
      if (m.isMeshBasicMaterial) g.deleteAttribute("normal");
      mesh(g, m, p);
    }
  }
  const length = 1500;
  for (let s = -100; s < 2000; s += 100) {
    const p = new T.Group();
    scene.add(p);
    sectors.push([p, s]);
    sector = new T.Group();
    p.add(sector);
    shadows = [];
    for (let d of [-1, 1]) {
      for (let i = 0; i < 100; i++) {
        let t = s + i,
          u = d * (5.1 + 1.6 * abs(sin(t * 374.37)));
        mesh(
          new T.PlaneGeometry(0.84, 0.275),
          verge,
          p,
          X(t) + u,
          ground(t, u) + 0.09,
          -t,
        ).rotation.y = sin(t * 53);
      }
      for (let i = 0; i < 100; i += 25) {
        let t = i + s + 8,
          x = X(t) + d * 4.75;
        box(p, white, x, Y(t) + 0.46, -t, 0.14, 0.95, 0.15);
        box(p, black, x, Y(t) + 0.78, -t, 0.15, 0.23, 0.16);
      }
      const village = s % 300 === 100 && d === (s % 600 === 100 ? 1 : -1);
      if (village)
        for (let i = 0; i < 15; i++) {
          let t = s + (i % 5) * 18,
            u = d * (19 + Math.floor(i / 5) * 17 + rnd() * 3);
          shadows.push([t - 1, u + 2, 9]);
          house(p, X(t) + u, ground(t, u), -t, i === 8);
        }
      if (!village && (s / 100 + d) % 3 === 0) {
        for (let row = 0; row < 12; row++)
          for (let j = 0; j < 25; j++) {
            const t = s + row * 8 + 4,
              u = d * (10 + j * 1.52);
            const vine = mesh(
              new T.PlaneGeometry(1.6, 1.48),
              vines,
              p,
              X(t) + u,
              ground(t, u) + 0.66,
              -t,
            );
            vine.rotation.z = atan(ground(t, u + 0.5) - ground(t, u - 0.5));
          }
      }
      for (let i = 0; i < 39; i++) {
        let t = s + rnd() * 100,
          u = d * (i < 4 && !village ? 7 + rnd() * 5 : 16 + rnd() * 124),
          x = X(t) + u,
          y = ground(t, u),
          h = 5 + rnd() * 8;
        if (village && abs(u) < 64) continue;
        shadows.push([t - 1, u + 2, h * 0.45]);
        for (let a of [0, 1.57])
          mesh(
            new T.PlaneGeometry(h * 0.75, h),
            foliage,
            p,
            x,
            y + h * 0.47,
            -t,
          ).rotation.y = a + 0.18;
      }
    }
    strip(s, s + 100, -4, 4, road, 12);
    for (let d of [-1, 1]) {
      strip(s, s + 100, d * 4, d * 4.5, gravel, 10);
      strip(s, s + 100, d * 4.5, d * 9, grass, 5);
      for (let a of [9, 49, 89, 129, 169])
        strip(
          s,
          s + 100,
          d * a,
          d * (a + 40),
          fields[Math.floor(rnd() * 6)],
          14,
          3,
        );
    }
    batch(p);
  }
  // Coachwork lofted across curved transverse sections
  const car = new T.Group();
  scene.add(car);
  const red = new T.MeshPhongMaterial({
    color: 0xc7131a,
    specular: 0xffe6cc,
    shininess: 34,
    side: T.DoubleSide,
  });
  const trim = lit(0x252731),
    chrome = lit(0xdce1df),
    led = basic(0xff4432);
  const glass = basic(
    0xffffff,
    tex(256, 256, (c) => {
      let g = c.createLinearGradient(0, 0, 50, 256);
      g.addColorStop(0, "#87a5bc");
      g.addColorStop(0.52, "#304052");
      g.addColorStop(1, "#101823");
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    }),
  );
  function loft(rows, mat) {
    const g = new T.BufferGeometry(),
      pts = [],
      uv = [],
      idx = [];
    rows.forEach(([y, w, front, rear], i) => {
      for (let j = 0; j <= 64; j++) {
        let a = (j * PI) / 32,
          sp = (v) => Math.sign(v) * Math.pow(abs(v), 0.48);
        pts.push(
          w * sp(sin(a)),
          y,
          (rear + front) / 2 + ((rear - front) / 2) * sp(cos(a)),
        );
        uv.push(j / 64, 1 - i / (rows.length - 1));
        let k = i * 65 + j;
        if (i && j) idx.push(k - 66, k - 65, k, k - 66, k, k - 1);
      }
    });
    g.setAttribute("position", new T.Float32BufferAttribute(pts, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    mesh(g, mat, car);
  }
  loft(
    [
      [0.16, 0.83, -1.96, 2],
      [0.24, 0.94, -2.14, 2.14],
      [0.42, 0.97, -2.14, 2.16],
    ],
    trim,
  );
  loft(
    [
      [0.31, 0.94, -2.12, 2.15],
      [0.4, 0.986, -2.17, 2.22],
      [0.55, 0.996, -2.21, 2.24],
      [0.61, 0.987, -2.2, 2.22],
      [0.69, 0.99, -2.18, 2.17],
      [0.91, 1, -2.15, 2.14],
      [1.02, 0.97, -2.04, 2.13],
      [1.06, 0.92, -1.95, 2.08],
      [1.09, 0.83, -0.93, 1.74],
    ],
    red,
  );
  loft(
    [
      [1.06, 0.91, -1.26, 1.99],
      [1.32, 0.81, -0.65, 1.58],
      [1.49, 0.72, -0.34, 1.23],
    ],
    glass,
  );
  loft(
    [
      [1.47, 0.74, -0.39, 1.29],
      [1.51, 0.74, -0.38, 1.31],
      [1.56, 0.63, -0.24, 1.18],
      [1.58, 0.001, 0.3, 0.31],
    ],
    red,
  );
  function line(points, r, m) {
    mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(points.map((a) => new V(...a))),
        20,
        r,
        8,
      ),
      m,
      car,
    );
  }
  const wheels = [];
  // Rear hatch seam and fog lights
  for (let d of [-1, 1]) {
    line(
      [
        [d * 0.59, 0.84, 2.137],
        [d * 0.63, 0.68, 2.132],
        [d * 0.56, 0.553, 2.203],
        [0, 0.54, 2.257],
      ],
      0.007,
      trim,
    );
    box(car, chrome, d * 0.578, 0.787, 2.157, 0.112, 0.021, 0.015);
  }

  line(
    [
      [-0.48, 1.13, 1.91],
      [0, 1.105, 1.958],
      [0.23, 1.11, 1.93],
    ],
    0.013,
    black,
  );
  line(
    [
      [-0.85, 0.558, 2.12],
      [0, 0.54, 2.26],
      [0.85, 0.558, 2.12],
    ],
    0.011,
    trim,
  );

  for (let d of [-1, 1]) {
    line(
      [
        [d * 0.68, 1.46, 1.18],
        [d * 0.78, 1.29, 1.54],
        [d * 0.84, 1.045, 1.87],
      ],
      0.062,
      red,
    );
    line(
      [
        [d * 0.88, 1.1, -0.54],
        [d * 1.07, 1.14, -0.51],
      ],
      0.033,
      black,
    );
    mesh(
      new T.SphereGeometry(1, 20, 12),
      red,
      car,
      d * 1.11,
      1.16,
      -0.51,
    ).scale.set(0.127, 0.079, 0.12);
    for (let z of [-1.4, 1.42]) {
      const wheel = new T.Group();
      car.add(wheel);
      wheel.position.set(d * 0.914, 0.35, z);
      wheels.push(wheel);
      mesh(new T.TorusGeometry(0.259, 0.095, 14, 36), black, wheel).rotation.y =
        PI / 2;
      mesh(
        new T.CylinderGeometry(0.225, 0.225, 0.185, 32),
        trim,
        wheel,
      ).rotation.z = PI / 2;
      for (let k = 0; k < 5; k++)
        box(wheel, chrome, d * 0.096, 0, 0, 0.01, 0.41, 0.026).rotation.x =
          (k * PI) / 5;
    }
    let path = [
      [d * 0.31, 0.89, 2.154],
      [d * 0.7, 0.91, 2.103],
      [d * 0.91, 0.95, 1.924],
      [d * 0.984, 0.985, 1.44],
    ];
    line(path, 0.081, black);
    line(
      path.map(([x, y, z]) => [x * 1.035, y + 0.018, z + 0.063]),
      0.026,
      led,
    );
    line(
      [
        [d * 0.68, 0.87, 2.18],
        [d * 0.81, 0.883, 2.11],
        [d * 0.91, 0.916, 2.015],
      ],
      0.015,
      led,
    );
    box(car, led, d * 0.76, 0.45, 2.195, 0.22, 0.025, 0.025);
    mesh(
      new T.CylinderGeometry(0.062, 0.062, 0.1, 24),
      black,
      car,
      d * 0.67,
      0.303,
      2.123,
    ).rotation.x = PI / 2;
    mesh(
      new T.TorusGeometry(0.061, 0.014, 8, 24),
      chrome,
      car,
      d * 0.67,
      0.303,
      2.155,
    );
  }
  line(
    [
      [-0.87, 1.027, 1.938],
      [0, 1.05, 2.14],
      [0.87, 1.027, 1.938],
    ],
    0.023,
    trim,
  );
  line(
    [
      [-0.68, 1.49, 1.19],
      [0, 1.5, 1.42],
      [0.68, 1.49, 1.19],
    ],
    0.036,
    red,
  );
  box(car, led, 0, 1.496, 1.456, 0.41, 0.019, 0.016);
  mesh(new T.TorusGeometry(0.051, 0.012, 8, 4), chrome, car, 0, 0.916, 2.157);
  const plate = basic(
    0xffffff,
    tex(512, 112, (c) => {
      c.fillStyle = "white";
      c.fillRect(0, 0, 512, 112);
      c.fillStyle = "#1750a1";
      for (let x of [0, 462]) c.fillRect(x, 0, 50, 112);
      c.fillStyle = "white";
      c.font = "bold 34px sans-serif";
      c.fillText("F", 15, 91);
      c.fillText("67", 464, 91);
      c.fillStyle = "#15202a";
      c.font = "bold 74px sans-serif";
      c.fillText("ER-067-ZH", 62, 83);
    }),
  );
  box(car, trim, 0, 0.694, 2.208, 0.68, 0.175, 0.064);
  mesh(new T.PlaneGeometry(0.641, 0.139), plate, car, 0, 0.694, 2.242);
  mesh(
    new T.PlaneGeometry(6.1, 9.7),
    shade,
    car,
    0.24,
    0.077,
    0.63,
  ).rotation.x = -PI / 2;
  const body = new T.Group();
  for (let item of [...car.children])
    if (!wheels.includes(item)) body.add(item);
  batch(body);
  car.add(body);
  let aspect,
    quality = 1;
  function resize() {
    aspect = canvas.clientWidth / canvas.clientHeight;
    camera.aspect = aspect;
    camera.fov = aspect < 1 ? 68 : 50;
    camera.updateProjectionMatrix();
    const scale =
      quality *
      Math.min(
        devicePixelRatio,
        1.5,
        Math.sqrt(1500000 / (canvas.clientWidth * canvas.clientHeight)),
      );
    renderer.setSize(
      canvas.clientWidth * scale,
      canvas.clientHeight * scale,
      false,
    );
  }

  let s = 0,
    slow = 0,
    arrival = 0;
  const spoiler = new T.Group();
  box(spoiler, trim, 0, 1.21, 2.02, 1.88, 0.055, 0.22);
  for (const x of [-0.61, 0.61])
    box(spoiler, trim, x, 1.125, 2.02, 0.054, 0.17, 0.13);
  car.add(spoiler);
  spoiler.visible = false;
  function draw() {
    const yawNow = yaw(s),
      slope = (Y(s + 2) - Y(s - 2)) / 4;
    car.position.set(X(s) + 1.88, Y(s) + 0.015, -s);
    car.rotation.set(
      atan(slope * cos(yawNow)),
      yawNow,
      (yaw(s + 5) - yaw(s - 5)) * 0.23,
      "YXZ",
    );
    for (let w of wheels) w.rotation.x = -s / 0.35;
    const dist = aspect < 1 ? 8.2 : 6.95,
      a = yaw(s - 4) + arrival * 0.47;
    camera.position.set(
      car.position.x + sin(a) * dist,
      Y(s - dist * cos(a)) + 3.05 + arrival * 0.75,
      -s + cos(a) * dist,
    );
    const b = yaw(s + 3);
    camera.lookAt(
      car.position.x - sin(b) * 9,
      Y(s + 9) - 0.45,
      -s - cos(b) * 9,
    );
    sky.position.copy(camera.position);
    for (let [p, t] of sectors) p.visible = t + 100 > s - 16 && t < s + 390;

    renderer.render(scene, camera);
  }
  let state = "idle",
    job = null,
    last = null,
    frame = 0,
    km = 220,
    vehicle = "city";
  const ensure = () => {
    if (state === "disposed") throw Error("TravelWorld disposed");
  };
  function snapshot() {
    const progress = s / length;
    return {
      state,
      progress,
      vehicle,
      remainingKm: Math.ceil(km * (1 - progress)),
      fuel: Math.round(100 - 68 * progress),
      turn: yaw(s + 38) - yaw(s),
    };
  }
  function refresh() {
    if (canvas.clientWidth && canvas.clientHeight) {
      resize();
      draw();
    }
  }
  const observer = new ResizeObserver(refresh);
  observer.observe(canvas);
  const visible = () => {
    last = null;
  };
  document.addEventListener("visibilitychange", visible);
  function stop(next) {
    cancelAnimationFrame(frame);
    last = null;
    state = next;
    const old = job;
    job = null;
    old?.resolve(
      next === "stopped" || next === "arrived" ? "completed" : "cancelled",
    );
  }
  function tick() {
    const t = performance.now();
    if (!job || state === "paused") return;
    const dt = last === null ? 0 : (t - last) / 1000;
    last = t;
    if (dt <= 0.04) slow = Math.max(0, slow - 1);
    else if (quality > 0.65 && ++slow > 32) {
      quality *= 0.8;
      resize();
      slow = 0;
    }
    job.elapsed += dt;
    const u = Math.min(1, job.elapsed / job.seconds);
    if (job.kind === "arriving") arrival = u * u * (3 - 2 * u);
    else {
      // Integrate a trapezoidal speed profile, including braking over the last 18%.
      const ramp = 0.18;
      const f =
        u < ramp
          ? (u * u) / (2 * ramp)
          : u > 1 - ramp
            ? 1 - ramp - (1 - u) ** 2 / (2 * ramp)
            : u - ramp / 2;
      s = u === 1 ? job.to : job.from + ((job.to - job.from) * f) / (1 - ramp);
      led.color.setHex(u > 1 - ramp ? 0xff9273 : 0xff4432);
    }
    draw();
    if (u === 1) stop(job.kind === "arriving" ? "arrived" : "stopped");
    else frame = requestAnimationFrame(tick);
  }
  function run(kind, to, seconds) {
    ensure();
    if (job || !["ready", "stopped"].includes(state))
      throw Error("TravelWorld unavailable");
    if (!Number.isFinite(seconds) || seconds <= 0) throw RangeError("seconds");
    state = kind;
    return new Promise((resolve) => {
      job = { kind, from: s, to, seconds, elapsed: 0, resolve };
      frame = requestAnimationFrame(tick);
    });
  }
  function setVehicle(id) {
    ensure();
    if (!["city", "sport"].includes(id)) throw RangeError("vehicle");
    vehicle = id;
    spoiler.visible = id === "sport";
    red.color.setHex(spoiler.visible ? 0x1354bb : 0xc7131a);
    draw();
  }
  return {
    snapshot,
    startJourney(distanceKm = 220) {
      ensure();
      if (!Number.isFinite(distanceKm) || distanceKm <= 0)
        throw RangeError("distanceKm");
      stop("ready");
      km = distanceKm;
      s = arrival = 0;
      led.color.setHex(0xff4432);
      refresh();
    },
    driveToCheckpoint(fraction, seconds = 10) {
      if (!Number.isFinite(fraction) || fraction * length <= s || fraction > 1)
        throw RangeError("fraction");
      return run("driving", fraction * length, seconds);
    },
    pause() {
      ensure();
      if (job) {
        cancelAnimationFrame(frame);
        state = "paused";
        last = null;
      }
    },
    resume() {
      ensure();
      if (state === "paused") {
        state = job.kind;
        frame = requestAnimationFrame(tick);
      }
    },
    skip() {
      ensure();
      if (job) {
        cancelAnimationFrame(frame);
        state = job.kind;
        job.elapsed = job.seconds;
        last = null;
        tick();
      }
    },
    setVehicle,
    arrive(seconds = 1.35) {
      if (s !== length) throw Error("Destination not reached");
      return run("arriving", length, seconds);
    },
    dispose() {
      if (state === "disposed") return;
      stop("disposed");
      observer.disconnect();
      document.removeEventListener("visibilitychange", visible);
      const resources = new Set();
      scene.traverse((o) => {
        if (o.isMesh) {
          resources.add(o.geometry);
          resources.add(o.material);
          if (o.material.map) resources.add(o.material.map);
        }
      });
      resources.forEach((r) => r.dispose());
      scene.clear();
      renderer.dispose();
    },
  };
}
