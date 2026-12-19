const clamp = (x) => Math.min(1, Math.max(0, x));
function motion(l) {
  const depart = l.phase === 'takeoff',
    arrive = l.phase === 'landing' || l.phase === 'arrival',
    p = l.phase === 'arrival' ? 1 : l.elapsed / 4;
  const a = depart ? p : arrive ? 1 - p : 1;
  return {
    alt: clamp((a - 0.42) / 0.58) ** 2,
    gear: clamp((0.84 - a) * 5),
    pitch: Math.sin(clamp((a - 0.37) / 0.63) * Math.PI) * 0.17,
    travel: depart ? p * p * 200 : arrive ? 200 + 200 * (1 - a * a) : 200 + l.t * 2300,
  };
}
function flat(canvas, i) {
  const c = canvas.getContext('2d');
  canvas.dataset.mode = '2d';
  return {
    dispose() {
      canvas.width = 0;
    },
    draw(l, waiting) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight,
        { alt, travel, pitch, gear } = motion(l);
      if (canvas.width !== w || canvas.height !== h) {
        canvas.width = w;
        canvas.height = h;
      }
      c.resetTransform();
      const g = c.createLinearGradient(0, 0, 0, h);
      ['#236bb7', '#65c5ef', '#ffdfae', '#6387af'].forEach((col, i) => g.addColorStop(i / 3, col));
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      for (let k = 0; k < 70; k++) {
        const x = ((k * 373 + travel * ((k % 5) + 1) * 0.25) % (w + 300)) - 150,
          y = h * (0.25 + ((k * 71) % 100) * 0.008);
        c.fillStyle = '#fffbec96';
        c.beginPath();
        c.ellipse(x, y, 50 + (k % 6) * 20, 15 + (k % 7) * 4, 0, 0, 7);
        c.fill();
      }
      if (alt < 0.6) {
        c.save();
        c.translate(w / 2, h * (0.45 + alt));
        c.fillStyle = '#628555';
        c.fillRect(-w, 0, w * 2, h);
        c.fillStyle = '#53627b';
        c.fill(new Path2D('M-25 0H25L850 1000H-850Z'));
        c.fillStyle = 'white';
        for (let k = 0; k < 10; k++) {
          const y = ((k + travel / 20) % 10) ** 3;
          c.fillRect(-2 - y * 0.01, y, 4 + y * 0.02, 6 + y * 0.12);
        }
        c.fillRect(w * 0.27, -90, 26, 105);
        c.fillStyle = '#22445f';
        c.fillRect(w * 0.27 - 14, -98, 54, 24);
        c.restore();
      }
      const small = waiting && w > h && h <= 520;
      c.translate(w * (small ? 0.19 : 0.47), h * (waiting && !small ? 0.3 : 0.5));
      const s = Math.min(w / (small ? 1150 : 440), h / 400);
      c.scale(s, s);
      c.rotate(-pitch);
      if (gear > 0.4) {
        c.fillStyle = '#173151';
        c.fillRect(-28, 14, 12, 24);
        c.fillRect(28, 14, 12, 24);
      }
      c.fillStyle = '#f9f8ec';
      c.fill(new Path2D('M-175 -8L21 -15L170 -55L186 -48L34 -1L-155 9Z'));
      c.beginPath();
      c.ellipse(0, 0, 75 + i * 7, 20 + i * 2, -0.12, 0, 7);
      c.fill();
      c.fillStyle = '#115293';
      c.fill(new Path2D('M-70 5L-90 -48H-75L-44 0L70 -12L-55 12Z'));
      c.fillStyle = '#ffc030';
      c.fillRect(-80, -38, 15, 7);
      c.fillStyle = '#123357';
      for (let j = 0; j < 3 + i * 2; j++) {
        c.beginPath();
        c.arc(-27 + 10 * j, -6 - j, 2.8, 0, 7);
        c.fill();
      }
      if (!i) {
        c.save();
        c.translate(76, -12);
        c.rotate(travel);
        c.fillRect(-2, -30, 4, 60);
        c.restore();
      } else
        for (let j = 0; j < (i === 3 ? 4 : 2); j++) {
          const x = (j % 2 ? 1 : -1) * (83 + Math.floor(j / 2) * 45);
          c.beginPath();
          c.ellipse(x, -8 - x * 0.13, 15, 8, 0, 0, 7);
          c.fill();
        }
    },
  };
}
const navy = 0x104479,
  blue = 0x197fc3,
  white = 0xf6faff,
  gold = 0xffae19,
  glass = 0x15344f;
// Une seule géométrie par groupe rigide. Les anneaux suivent l'axe du fuselage.
function batch(T) {
  const pos = [],
    rgb = [];
  const color = new T.Color();
  function tri(col, a, b, c) {
    pos.push(...a, ...b, ...c);
    color.setHex(col);
    for (let i = 0; i < 3; i++) rgb.push(color.r, color.g, color.b);
  }
  function quad(col, a, b, c, d) {
    tri(col, a, b, c);
    tri(col, c, d, a);
  }
  function solid(col, bot, top) {
    quad(col, ...bot);
    quad(col, ...top);
    bot.forEach((v, i) => {
      const j = (i + 1) % 4;
      quad(col, v, bot[j], top[j], top[i]);
    });
  }
  function box(col, x, y, z, w, h, d) {
    const ring = (y) => [
      [x - w / 2, y, z - d / 2],
      [x + w / 2, y, z - d / 2],
      [x + w / 2, y, z + d / 2],
      [x - w / 2, y, z + d / 2],
    ];
    solid(col, ring(y - h / 2), ring(y + h / 2));
  }
  function tube(x, y, rows, paint, n = 32) {
    let last;
    rows.forEach(([z, r, h = r, up = 0], k) => {
      const ring = Array.from({ length: n }, (_, i) => [
        x + r * Math.cos((i * 2 * Math.PI) / n),
        y + up + h * Math.sin((i * 2 * Math.PI) / n),
        z,
      ]);
      if (k)
        ring.forEach((p, i) => {
          const col = typeof paint === 'function' ? paint(i, k, n) : paint;
          quad(col, last[i], last[(i + 1) % n], ring[(i + 1) % n], p);
        });
      last = ring;
    });
  }
  function mesh() {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
    geo.computeVertexNormals();
    return new T.Mesh(
      geo,
      new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.5 }),
    );
  }
  return { box, tube, quad, solid, mesh, tri };
}
function airplane(T, i) {
  const body = new T.Group(),
    m = batch(T),
    gear = batch(T),
    props = [];
  const jet = i >= 2,
    r = [0.82, 0.91, 1, 1.15][i],
    len = [5.2, 6, 8, 9.3][i],
    span = [7.3, 8.2, 9, 10.8][i],
    sweep = [0.65, 0.95, 3.8, 4.35][i];
  const hull = [
    [-len, 0, 0, -0.09],
    [-len * 0.97, 0.34, 0.31, -0.1],
    [-len * 0.89, 0.64, 0.59, -0.09],
    [-len * 0.77, 0.85, 0.85],
    [-len * 0.65, 1, 1],
    [-len * 0.46, 1, 1],
    [0, 1, 1],
    [len * 0.29, 0.97, 0.96],
    [len * 0.56, 0.76, 0.72, 0.13],
    [len * 0.82, 0.42, 0.4, 0.36],
    [len, 0.1, 0.1, 0.51],
    [len + 0.04, 0, 0, 0.51],
  ];
  m.tube(
    0,
    0,
    hull.map(([z, w, h, u]) => [z, w * r, h * r, u]),
    (j, k) => {
      if (k === 1) return navy;
      if (k === 4 && j >= 2 && j <= 13 && j !== 7 && j !== 8) return glass;
      if (!jet && k === 5 && (j < 6 || (j > 9 && j < 16))) return glass;
      if (j === 17 || j === 30) return gold;
      return j > 17 && j < 30 ? navy : white;
    },
  );
  function prop(x, y, z) {
    const p = batch(T);
    p.box(0x203147, 0, 0, 0, 0.16, 2.7, 0.06);
    for (const s of [-1, 1]) p.box(gold, 0, s * 1.25, 0, 0.17, 0.23, 0.07);
    p.tube(
      0,
      0,
      [
        [-0.38, 0],
        [-0.15, 0.21],
        [0.09, 0.22],
      ],
      white,
    );
    const blade = p.mesh();
    blade.position.set(x, y, z);
    props.push(blade);
    body.add(blade);
  }
  if (!i) prop(0, 0, -len - 0.06);
  for (const s of [-1, 1]) {
    const wing = (x, end, y, h, z, tip, w, d, col) => {
      const outline = [
        [x * s, y, z],
        [end * s, h, tip],
        [end * s, h, tip + d],
        [x * s, y, z + w],
      ];
      m.solid(
        col,
        outline,
        outline.map(([a, b, c], j) => [a, b + (j > 1 ? 0.045 : 0.15), c]),
      );
    };
    wing(0.36, span * 0.88, -0.25, 0.18, -1.7, -1.7 + sweep, jet ? 3.7 : 2.55, 1.25, white);
    wing(0.36, span * 0.88, -0.235, 0.195, -1.5, -1.5 + sweep, 0.12, 0.1, blue);
    wing(span * 0.88, span * 0.94, 0.18, 0.23, -1.7 + sweep, -1.62 + sweep, 1.25, 1.16, gold);
    wing(span * 0.94, span, 0.23, jet ? 1.16 : 0.48, -1.62 + sweep, -1.26 + sweep, 1.16, 0.85, navy);
    wing(0.07, span * 0.38, 0.44, 0.74, len * 0.62, len * 0.84, 1.58, 0.78, white);
    wing(span * 0.35, span * 0.38, 0.73, 0.75, len * 0.82, len * 0.84, 0.88, 0.8, blue);
    for (let j = 0; j < (jet ? 16 : 3); j++) {
      const z = -len * 0.45 + j * (jet ? 0.089 : 0.28) * len;
      m.tube(
        s * r,
        0.26,
        [
          [z - 0.125, 0],
          [z - 0.1, 0.05, 0.15],
          [z + 0.1, 0.05, 0.15],
          [z + 0.125, 0],
        ],
        glass,
        10,
      );
    }
    for (let j = 0; j < (i === 3 ? 2 : i ? 1 : 0); j++) {
      const x = s * span * (0.36 + j * 0.29),
        z = -1.9 + (jet ? j * 1.45 : 0),
        y = jet ? -0.56 : 0;
      m.tube(
        x,
        y,
        [
          [z - 0.75, 0],
          [z - 0.75, 0.5],
          [z - 0.66, 0.57],
          [z - 0.35, 0.58],
          [z - 0.26, 0.58],
          [z + 1.35, 0.49],
          [z + 1.65, 0.34],
          [z + 1.65, 0],
        ],
        (_, k) => [0, glass, white, blue, gold, navy, glass, 0x151d27][k],
      );
      if (!jet) prop(x, y, z - 0.8);
    }
    gear.box(0x808598, s * 0.95, -0.98, 0.65, 0.11, 1.15, 0.15);
    gear.box(0x1b2533, s * 0.95, -1.54, 0.65, 0.3, 0.49, 0.5);
  }
  gear.box(0xb8c3ce, 0, -1.05, -len * 0.63, 0.12, 1, 0.15);
  gear.box(glass, 0, -1.55, -len * 0.63, 0.21, 0.45, 0.46);
  const fin = (a, b, c, d, col) =>
    m.solid(col, ...[-0.075, 0.075].map((x) => [a, b, c, d].map(([y, z]) => [x, y, z * len])));
  fin([0.33, 0.51], [3.1, 0.94], [3.1, 1.03], [0.42, 0.98], navy);
  fin([1.02, 0.588], [1.56, 0.68], [2.58, 1.022], [2.04, 1.012], blue);
  for (const s of [-0.079, 0.079]) {
    m.quad(
      gold,
      [s, 1.55, len * 0.69],
      [s, 1.7, len * 0.716],
      [s, 2.8, len * 1.018],
      [s, 2.58, len * 1.02],
    );
    m.tri(white, [s, 1.15, len * 0.73], [s, 1.78, len * 0.958], [s, 1.06, len * 0.87]);
  }
  const wheels = gear.mesh();
  body.add(m.mesh(), wheels);
  return { body, wheels, props, span };
}
function airport(T, random) {
  const m = batch(T);
  m.box(0x8caa61, 0, -0.22, 0, 1400, 0.3, 1800);
  m.box(0x424e62, 0, -0.05, -140, 34, 0.1, 640);
  for (let z = 160; z > -460; z -= 12) {
    m.box(white, 0, 0.015, z, 0.46, 0.02, 6);
    for (const s of [-1, 1]) {
      m.box(white, s * 15, 0.015, z, 0.25, 0.02, 12);
      m.box(gold, s * 16, 0.14, z, 0.3, 0.28, 0.3);
      if (z % 120 === 4)
        for (let k = 0; k < 6; k++) m.box(white, s * (3 + k * 1.9), 0.015, z, 1.24, 0.02, 6);
    }
  }
  m.box(0x737f83, 78, 0, -170, 104, 0.02, 540);
  for (let j = 0; j < 5; j++) {
    const z = -46 - j * 112,
      x = 85;
    m.box(0x43657a, x, 6, z, 30, 12, 100);
    m.box(white, x, 12, z, 37, 1, 109);
    for (let k = 0; k < 24; k++) m.box(0xc9d2d7, 69, 6, z - 46 + k * 4, 0.6, 12, 0.44);
    for (let k = 0; k < 3; k++) {
      m.box(white, 57, 4, z - 32 + k * 32, 26, 3.6, 4);
      m.box(navy, 57, 4, z - 32 + k * 32, 26, 1.2, 4.1);
    }
    m.box(0xacb7bf, -87, 6, z, 45, 12, 66);
    m.box(blue, -87, 12, z, 47, 1.3, 68);
    m.box(0x607a8d, -64, 4, z, 1, 8, 56);
    for (let k = 0; k < 19; k++) {
      m.box(0x304f72, -63.4, 6, z - 27 + 3 * k, 0.16, 1.8, 2.7);
      m.box(0x93afba, -63.4, 3, z - 27 + 3 * k, 0.13, 5, 0.06);
    }
    for (const s of [-1, 1]) {
      m.box(0x4a5565, s * 24, 5, z, 0.18, 10, 0.18);
      m.box(0xfff9cd, s * 24, 10, z, 1.1, 0.24, 2.9);
    }
  }
  for (const z of [-164, -528]) {
    m.box(white, -53, 14, z, 6, 28, 6);
    m.box(navy, -53, 26, z, 12, 2, 12);
    m.box(0x326383, -53, 29, z, 11, 5, 11);
    m.box(white, -53, 32, z, 13, 1, 13);
    m.box(gold, -53, 33, z, 11, 0.8, 11);
    for (let k = 0; k < 5; k++) m.box(white, -47.4, 29, z - 5 + k * 2.5, 0.4, 5, 0.3);
    m.box(white, -53, 37, z, 0.3, 10, 0.3);
    m.box(0xfc3522, -53, 42, z, 0.6, 0.7, 0.6);
  }
  for (let j = 0; j < 155; j++) {
    const x = random() * 1050 - 525,
      z = -720 - random() * 145,
      h = random() * 31 + 14;
    m.solid(
      j % 2 ? 0x476879 : 0x53817b,
      [
        [x - 88, 0, z],
        [x, 0, z - 90],
        [x + 88, 0, z],
        [x, 0, z + 88],
      ],
      [
        [x - 9, h, z],
        [x, h, z - 6],
        [x + 10, h, z],
        [x, h, z + 9],
      ],
    );
    const a = -40 - random() * 18,
      b = 150 - random() * 580;
    const top = 3 + random() * 5;
    m.solid(
      j % 2 ? 0x23604d : 0x466834,
      [
        [a - 2, 1, b],
        [a, 1, b - 2],
        [a + 2, 1, b],
        [a, 1, b + 2],
      ],
      [
        [a - 0.2, top, b],
        [a, top, b - 0.2],
        [a + 0.2, top, b],
        [a, top, b + 0.2],
      ],
    );
    m.box(0x634737, a, 0.65, b, 0.3, 1.3, 0.3);
  }
  return m.mesh();
}
function paint(w, h, fn) {
  const img = document.createElement('canvas');
  img.width = w;
  img.height = h;
  fn(img.getContext('2d'));
  return img;
}
function sky(c) {
  const g = c.createLinearGradient(0, 0, 0, 1024);
  ['#1658a5', '#408fdb', '#8acdf3', '#ffdfb6', '#f9d1ab', '#86a5c1', '#577caa'].forEach((col, i) =>
    g.addColorStop(i / 6, col),
  );
  c.fillStyle = g;
  c.fillRect(0, 0, 1024, 1024);
  c.save();
  c.scale(0.7, 1);
  const sun = c.createRadialGradient(1140, 238, 2, 1140, 238, 410);
  [
    [0, '#fffff8'],
    [0.065, '#ffffef'],
    [0.075, '#fff5cef0'],
    [0.2, '#ffdea4a0'],
    [1, '#ffbd5200'],
  ].forEach(([s, col]) => sun.addColorStop(s, col));
  c.fillStyle = sun;
  c.fillRect(0, 0, 1500, 1024);
  c.restore();
}
function cloud(c, random) {
  // Baked density field. Light from above right samples the same field at two distances.
  const grid = Float32Array.from({ length: 65536 }, random);
  const lerp = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
  function noise(x, y) {
    let a = Math.floor(x),
      b = Math.floor(y),
      t = x - a;
    const at = (u, v) => grid[(u & 255) + 256 * (v & 255)];
    return lerp(lerp(at(a, b), at(a + 1, b), t), lerp(at(a, b + 1), at(a + 1, b + 1), t), y - b);
  }
  const lobes = [
    [110, 155, 57],
    [172, 136, 68],
    [238, 128, 95],
    [305, 148, 62],
    [372, 158, 50],
    [272, 171, 68],
  ];
  const field = new Float32Array(512 * 256),
    img = c.createImageData(512, 256);
  for (let y = 0; y < 256; y++)
    for (let x = 0; x < 512; x++) {
      let f = -1000;
      for (const [u, v, r] of lobes) f = Math.max(f, r - Math.sqrt((x - u) ** 2 + 1.4 * (y - v) ** 2));
      let d = 0;
      for (let k = 64; k >= 1; k /= 2) d += (noise(x / k, y / k) - 0.5) * k ** 0.78;
      field[x + y * 512] = Math.min(f, 205 - y) + d * 2.35;
    }
  for (let i = 0; i < field.length; i++) {
    const v = field[i],
      top = field[i - 512 * 14 + 12] || 0,
      high = field[i - 512 * 36 + 25] || 0;
    const a = clamp(0.78 + (v - top) / 90 - high / 140);
    img.data[4 * i] = 139 + 120 * a;
    img.data[4 * i + 1] = 163 + 85 * a;
    img.data[4 * i + 2] = 197 + 29 * a;
    img.data[4 * i + 3] = 255 * clamp((v + 10) / 24) * clamp((256 - (i >> 9)) / 25);
  }
  c.putImageData(img, 0, 0);
}
export function scene(canvas, quality, index, onLoss) {
  const T = window.TravelWorld?.airKit;
  if (!quality || !T || !canvas.getContext('webgl2', { antialias: true })) return flat(canvas, index);
  const renderer = new T.WebGLRenderer({ canvas, antialias: true });
  const scene = new T.Scene(),
    camera = new T.PerspectiveCamera(42, 1, 0.25, 1600);
  let seed = 94;
  const random = () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
  const texture = (img) => {
    const t = new T.CanvasTexture(img);
    t.colorSpace = T.SRGBColorSpace;
    return t;
  };
  const bg = texture(paint(1024, 1024, sky)),
    puff = texture(paint(512, 256, (c) => cloud(c, random)));
  scene.background = bg;
  scene.fog = new T.Fog(0xffdfbc, 80, 610);
  const sun = new T.DirectionalLight(0xffdfad, 2.3);
  sun.position.set(6, 4, -3);
  const { body, wheels, props, span } = airplane(T, index),
    ground = airport(T, random);
  scene.add(body, sun, new T.HemisphereLight(0xfff9f0, 0xb7d1ff, 1.82), ground);
  const shadowMap = texture(
    paint(128, 128, (c) => {
      const g = c.createRadialGradient(64, 64, 5, 64, 64, 64);
      g.addColorStop(0, '#02122b99');
      g.addColorStop(1, '#02122b00');
      c.fillStyle = g;
      c.fillRect(0, 0, 128, 128);
    }),
  );
  const shadow = new T.Mesh(
    new T.PlaneGeometry(22, 16),
    new T.MeshBasicMaterial({ map: shadowMap, transparent: true, depthWrite: false }),
  );
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = 0.045;
  scene.add(shadow);
  const count = { low: 30, high: 43, ultra: 62 }[quality] || 47;
  const clouds = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1),
    new T.MeshBasicMaterial({ map: puff, transparent: true, depthWrite: false, fog: false }),
    count,
  );
  clouds.frustumCulled = false;
  scene.add(clouds);
  const field = Array.from({ length: count }, () => [random() - 0.5, random(), random(), random()]);
  const matrix = new T.Matrix4(),
    reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let width, height;
  renderer.setPixelRatio(Math.min(devicePixelRatio, { low: 1, high: 1.5, ultra: 2 }[quality] || 1));
  canvas.dataset.mode = quality;
  canvas.addEventListener('webglcontextlost', onLoss);
  return {
    draw(l, waiting) {
      const w = canvas.clientWidth,
        h = canvas.clientHeight;
      if (width !== w || height !== h) {
        width = w;
        height = h;
        renderer.setSize(w, h, false);
        camera.aspect = w / h;
        camera.updateProjectionMatrix();
      }
      const { alt, gear, pitch, travel } = motion(l),
        anim = reduced ? 0 : travel;
      ground.position.z = Math.min(400, travel);
      ground.visible = alt < 0.96;
      scene.fog.far = 610 - 480 * alt;
      shadow.visible = alt < 0.04;
      shadow.material.opacity = clamp(1 - alt * 28);
      body.position.y = 1.79 + alt * 100;
      body.rotation.x = pitch;
      body.rotation.z = Math.sin(anim * 0.007) * alt * 0.064;
      wheels.scale.y = Math.max(0.001, gear);
      wheels.visible = gear > 0.01;
      for (const p of props) p.rotation.z = anim * 0.84;
      const short = w > h && h <= 520;
      const distance = span * (short && waiting ? 4.7 : Math.max(2.28, 3.25 / camera.aspect));
      camera.position.set(
        distance * (0.19 + alt * 0.35),
        body.position.y + distance * (0.16 + alt * 0.15),
        distance,
      );
      camera.lookAt(0, body.position.y, 0);
      camera.setViewOffset(
        w,
        h,
        waiting && short ? w * 0.31 : 0,
        waiting && !short ? h * (w < h ? 0.181 : 0.194) : 0,
        w,
        h,
      );
      clouds.material.opacity = 0.96;
      for (let j = 0; j < count; j++) {
        const [x, y, z, t] = field[j],
          far = j < count * 0.34;
        const depth = far ? 230 + z * 210 : 60 + ((z * 210 + 210 - (anim % 210)) % 210);
        const size = far ? 62 + alt * 65 + t * 77 : 72 + t * 72;
        matrix.makeScale(size, size * (0.32 + 0.14 * y), 1);
        const base = far ? 40 + y * 40 - alt * (112 + 48 * z) : -35 - y * 45;
        matrix.setPosition(x * depth * 2.1 - depth * 0.44, body.position.y + base, -depth + 16);
        // Banc au premier plan sous les ailes, distant du centre de la caméra.
        if (j >= count - 5) {
          matrix.makeScale(126, 46 + 14 * y, 1);
          matrix.setPosition(
            (j - count + 2.5) * 53 - 71,
            body.position.y - 77 - y * 18,
            -106 + 18 * Math.sin(anim * 0.008 + j),
          );
        }
        clouds.setMatrixAt(j, matrix);
      }
      clouds.instanceMatrix.needsUpdate = true;
      renderer.render(scene, camera);
      const info = renderer.info.render;
      canvas.dataset.calls = info.calls;
      canvas.dataset.triangles = info.triangles;
    },
    dispose() {
      canvas.removeEventListener('webglcontextlost', onLoss);
      scene.traverse((o) => {
        o.geometry?.dispose();
        o.material?.dispose();
      });
      clouds.dispose();
      for (const t of [bg, puff, shadowMap]) t.dispose();
      renderer.dispose();
      renderer.forceContextLoss();
    },
  };
}
