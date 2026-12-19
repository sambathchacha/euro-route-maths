/* V9.1 · avions procéduraux (4 modèles, récompenses inchangées) et adaptateur de modèles GLB futurs.
 * AIRCRAFT_MODELS reste vide : tant qu'aucun modèle validé (licence, poids, échelle) n'y est déclaré,
 * le modèle procédural sert de repli. Voir docs/v9-1/README.md, « Modèles GLB d'avions ». */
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
  function mesh(unlit = false) {
    const geo = new T.BufferGeometry();
    geo.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
    geo.setAttribute('color', new T.Float32BufferAttribute(rgb, 3));
    geo.computeVertexNormals();
    return new T.Mesh(
      geo,
      unlit
        ? new T.MeshBasicMaterial({ vertexColors: true })
        : new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.42, metalness: 0.08 }),
    );
  }
  return { box, tube, quad, solid, mesh, tri };
}
export function airplane(T, i) {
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
  // Feux de navigation : rouge à gauche, vert à droite, blanc en queue et anticollision rouge sous le fuselage.
  const nav = batch(T);
  const tip = -1.62 + sweep + 0.5;
  nav.box(0xff2020, -span, jet ? 1.2 : 0.5, tip, 0.22, 0.22, 0.3);
  nav.box(0x20ff50, span, jet ? 1.2 : 0.5, tip, 0.22, 0.22, 0.3);
  nav.box(0xffffff, 0, 0.55, len + 0.1, 0.22, 0.22, 0.22);
  nav.box(0xff3020, 0, -r - 0.05, 0, 0.3, 0.16, 0.3);
  const lights = nav.mesh(true);
  body.add(lights);
  return { body, wheels, props, span, lights };
}
/* Adaptateur GLB : nom de l'avion → { url, scale, offset, licence }. Vide par défaut (repli procédural).
 * Un modèle déclaré ici devra être chargé hors du jeu (aucune dépendance à Drive ni au réseau pendant le vol). */
export const AIRCRAFT_MODELS = Object.freeze({});
export function aircraft(T, index, name) {
  const model = AIRCRAFT_MODELS[name];
  if (model?.object) {
    const body = model.object.clone();
    return { body, wheels: new T.Group(), props: [], span: model.span || 9, lights: null, source: 'glb' };
  }
  return { ...airplane(T, index), source: 'procedural' };
}
