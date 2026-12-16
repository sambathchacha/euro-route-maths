import * as T from "three";

// Profiles are longitudinal stations [z, half width, shoulder, bonnet centre].
// Glass uses separate roof stations [z, half width, height].
const profiles = {
  course: {
    body: [
      [-2.25, 0.68, 0.44, 0.49],
      [-2.08, 0.91, 0.59, 0.56],
      [-1.42, 1.02, 0.81, 0.65],
      [-0.9, 0.97, 0.72, 0.72],
      [0.18, 0.92, 0.72, 0.75],
      [0.86, 1.01, 0.8, 0.82],
      [1.44, 1.06, 0.92, 0.83],
      [2.06, 1, 0.85, 0.82],
      [2.22, 0.91, 0.76, 0.76],
    ],
    roof: [
      [-1.14, 0.83, 0.68],
      [-0.37, 0.7, 1.17],
      [-0.12, 0.69, 1.23],
      [0.52, 0.68, 1.22],
      [1.34, 0.74, 0.85],
    ],
    belt: 0.71,
  },
  porsche: {
    body: [
      [-2.24, 0.68, 0.45, 0.48],
      [-2.04, 0.91, 0.71, 0.56],
      [-1.52, 1, 0.88, 0.62],
      [-0.95, 0.94, 0.79, 0.78],
      [0.25, 0.93, 0.8, 0.79],
      [1.38, 1.04, 0.93, 0.87],
      [1.85, 0.99, 0.86, 0.85],
      [2.2, 0.83, 0.72, 0.76],
    ],
    roof: [
      [-1.05, 0.82, 0.74],
      [-0.45, 0.73, 1.19],
      [0.04, 0.7, 1.34],
      [0.49, 0.71, 1.33],
      [0.91, 0.73, 1.24],
      [1.69, 0.79, 0.83],
    ],
    belt: 0.77,
  },
  police: {
    body: [
      [-2.17, 0.82, 0.83, 0.86],
      [-1.98, 0.96, 0.93, 0.92],
      [-1.18, 0.99, 1, 0.99],
      [0.65, 0.98, 1.03, 1.02],
      [1.61, 1, 1.13, 1.1],
      [2.16, 0.9, 1.02, 1.01],
    ],
    roof: [
      [-1.24, 0.86, 0.98],
      [-0.42, 0.77, 1.53],
      [-0.17, 0.76, 1.56],
      [1.25, 0.77, 1.54],
      [1.86, 0.88, 1.05],
    ],
    belt: 1,
  },
  taxi: {
    body: [
      [-2.23, 0.81, 0.76, 0.83],
      [-1.97, 0.94, 0.91, 0.91],
      [-1, 0.97, 0.98, 0.98],
      [1.07, 0.97, 1, 1],
      [1.68, 0.97, 1.02, 1.02],
      [2.22, 0.86, 0.94, 0.96],
    ],
    roof: [
      [-1.17, 0.85, 0.98],
      [-0.43, 0.74, 1.49],
      [0.01, 0.73, 1.54],
      [0.87, 0.74, 1.51],
      [1.63, 0.85, 1],
    ],
    belt: 0.97,
  },
  quatrequatre: {
    body: [
      [-2.1, 0.94, 1.12, 1.12],
      [-1.9, 1, 1.16, 1.2],
      [-0.81, 1, 1.18, 1.19],
      [1.84, 1, 1.18, 1.19],
      [2.05, 0.95, 1.18, 1.17],
    ],
    roof: [
      [-0.93, 0.89, 1.18],
      [-0.54, 0.87, 1.83],
      [1.8, 0.87, 1.83],
      [2, 0.89, 1.18],
    ],
    belt: 1.16,
  },
};
export function passenger(id, k) {
  const {
    paint,
    glass,
    black,
    chrome,
    led,
    mesh,
    root,
    piece,
    tube,
    color,
    blue,
    amber,
    ivory,
    label,
    plate,
    shade,
    basic,
    tex,
  } = k;
  const race = id === "course",
    coupe = id === "porsche",
    sport = race || coupe,
    suv = id === "quatrequatre",
    police = id === "police",
    taxi = id === "taxi";
  const lamp = basic(0xfffbe0),
    graphite = color(0x303743);
  const line = (m, r, ...pts) =>
    mesh(
      new T.TubeGeometry(
        new T.CatmullRomCurve3(pts.map((p) => new T.Vector3(...p))),
        Math.max(4, pts.length * 3),
        r,
        5,
      ),
      m,
      root,
    );
  const oval = (m, x, y, z, w, h, d) => {
    const a = mesh(new T.SphereGeometry(1, 16, 10), m, root, x, y, z);
    a.scale.set(w, h, d);
    return a;
  };
  const { body, roof, belt } = profiles[id] || { belt: 1.05 };
  const front = body?.[0][0] ?? -2.2,
    rear = body?.at(-1)[0] ?? 2.23;
  // Loft a closed cross-section with recessed flanks and crowned wheel shoulders.
  function shell(rows, m) {
    const g = new T.BufferGeometry(),
      p = [],
      idx = [],
      uv = [],
      n = rows[0].length;
    rows.forEach((row, i) =>
      row.forEach(([x, y, z], j) => {
        p.push(x, y, z);
        uv.push(i / (rows.length - 1), (y - belt) / 0.65);
        const a = i * n + j,
          b = i * n + ((j + 1) % n);
        if (i) idx.push(a - n, a, b, b, b - n, a - n);
      }),
    );
    for (let i = 1; i < n - 1; i++) {
      let b = p.length / 3 - n;
      idx.push(0, i, i + 1, b, b + i + 1, b + i);
    }
    g.setAttribute("position", new T.Float32BufferAttribute(p, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setIndex(idx);
    g.computeVertexNormals();
    mesh(g, m, root);
  }
  if (body) {
    shell(
      body.map(([z, w, y, c]) => {
        const half = [
          [0, c],
          [w * 0.67, c],
          [w * 0.88, y],
          [w * 0.98, y - 0.045],
          [w, y - 0.14],
          [w * 0.978, 0.35],
          [w * 0.91, 0.2],
          [0, 0.2],
        ];
        return half
          .concat(
            half
              .slice(1, -1)
              .reverse()
              .map(([x, y]) => [-x, y]),
          )
          .map(([x, y]) => [x, y, z]);
      }),
      paint,
    );
    shell(
      roof.map(([z, w, y]) => [
        [-0.882, belt - 0.08, z],
        [-w, y - 0.05, z],
        [0, y, z],
        [w, y - 0.05, z],
        [0.882, belt - 0.08, z],
      ]),
      glass,
    );
    const top = roof.slice(1, -1);
    shell(
      top.map(([z, w, y]) => [
        [-w - 0.02, y - 0.065, z],
        [-w, y + 0.006, z],
        [0, y + 0.045, z],
        [w, y + 0.006, z],
        [w + 0.02, y - 0.065, z],
        [0, y - 0.045, z],
      ]),
      paint,
    );
    mesh(new T.PlaneGeometry(5, 8), shade, root, 0, 0.035, 0).rotation.x =
      -Math.PI / 2;
    mesh(new T.PlaneGeometry(0.56, 0.13), plate, root, 0, 0.43, rear + 0.014);
    piece(black, 0, 0.245, rear, 1.75, 0.12, 0.1);
    for (const d of [-1, 1]) {
      const path = roof.map(([z, w, y]) => [d * w, y - 0.045, z]);
      line(paint, 0.046, ...path);
      line(paint, sport ? 0.06 : 0.095, path.at(-2), [
        d * 0.87,
        belt + 0.04,
        roof.at(-1)[0],
      ]);
      piece(led, d * 0.64, belt - 0.135, rear, 0.43, 0.105, 0.065);
      line(
        black,
        0.032,
        [d * 0.84, belt + 0.08, -0.64],
        [d * 1.1, belt + 0.14, -0.59],
      );
      oval(paint, d * 1.11, belt + 0.16, -0.59, 0.145, 0.075, 0.096);
    }
  }
  const face = race
    ? 0.33
    : coupe
      ? 0.36
      : suv
        ? 0.86
        : police
          ? 0.62
          : taxi
            ? 0.63
            : 0.65;
  piece(black, 0, 0.235, front, 1.77, 0.092, 0.13);
  piece(
    black,
    0,
    face,
    front,
    race
      ? 1.18
      : coupe
        ? 0.84
        : suv
          ? 1.06
          : police
            ? 1.23
            : taxi
              ? 0.86
              : 0.99,
    sport ? 0.18 : 0.39,
    0.085,
  );
  if (suv) {
    for (let i = -3; i <= 3; i++)
      piece(paint, i * 0.145, 0.86, front - 0.05, 0.055, 0.39, 0.026);
    tube(black, 0, 1.03, 2.2, 0.45, 0.32).rotation.x = Math.PI / 2;
    tube(chrome, 0, 1.03, 2.37, 0.27, 0.04).rotation.x = Math.PI / 2;
    for (const z of [-0.35, 0.61, 1.58])
      piece(black, 0, 1.92, z, 1.87, 0.075, 0.085);
  } else {
    for (let i = -1; i <= 1; i++)
      piece(
        sport ? graphite : chrome,
        0,
        face + i * (sport ? 0.04 : 0.088),
        front - 0.048,
        sport ? 0.72 : 0.81,
        0.015,
        0.017,
      );
    if (!sport)
      piece(chrome, 0, face, front - 0.075, 0.151, 0.151, 0.049).rotation.z =
        taxi ? 0 : Math.PI / 4;
  }
  if (race) {
    piece(black, 0, 0.64, 2.23, 1.81, 0.22, 0.05);
    for (let j = 0; j < 6; j++)
      piece(black, 0, 0.85, 1.43 + j * 0.085, 0.99, 0.055, 0.04);
    piece(paint, 0, 0.85, 2.1, 1.97, 0.052, 0.17);
  }
  if (coupe) piece(led, 0, 0.69, 2.22, 1.62, 0.052, 0.035);
  if (taxi) {
    piece(amber, 0, 1.69, 0.12, 0.68, 0.22, 0.28);
    label("TAXI", 0, 1.69, 0.265, 0.61, 0.17, "#a56508");
    label("TAXI", 0, 1.69, -0.025, 0.61, 0.17, "#a56508").rotation.y = Math.PI;
  }
  if (police) {
    piece(black, 0, 1.64, 0.11, 1.45, 0.06, 0.26);
    for (const d of [-1, 1])
      piece(blue, d * 0.47, 1.725, 0.11, 0.48, 0.14, 0.24);
    label("POLICE", 0, 0.83, 2.2, 1.1, 0.23, "#133877");
    piece(blue, 0, 0.976, -1.62, 1.26, 0.017, 0.61).rotation.x = -0.082;
    const mark = label("POLICE", 0, 1.006, -1.62, 1.08, 0.32, "#133877");
    mark.rotation.order = "YXZ";
    mark.rotation.y = Math.PI;
    mark.rotation.x = -1.49;
  }
  for (const d of [-1, 1]) {
    if (coupe || suv) {
      const z = coupe ? -2.045 : front;
      if (coupe)
        oval(
          paint,
          d * 0.723,
          0.687,
          z + 0.235,
          0.211,
          0.139,
          0.318,
        ).rotation.x = 0.29;
      oval(
        black,
        d * 0.73,
        0.85 - (coupe ? 0.114 : 0),
        z,
        0.174,
        0.154,
        0.086,
      ).rotation.x = coupe ? 0.62 : 0;
      oval(
        lamp,
        d * 0.73,
        0.85 - (coupe ? 0.091 : 0),
        z - 0.043,
        0.141,
        0.129,
        0.072,
      ).rotation.x = coupe ? 0.62 : 0;
    } else if (race) {
      oval(black, d * 0.75, 0.59, -1.95, 0.122, 0.07, 0.35).rotation.x = -0.32;
      line(
        lamp,
        0.026,
        [d * 0.66, 0.55, -2.16],
        [d * 0.79, 0.645, -1.94],
        [d * 0.84, 0.71, -1.74],
      );
      for (const x of [0.58, 0.83])
        oval(led, d * x, 0.665, 2.264, 0.098, 0.094, 0.035);
      oval(black, d * 0.963, 0.595, 0.72, 0.066, 0.148, 0.315).rotation.x =
        -0.39;
      line(
        paint,
        0.032,
        [d * 0.965, 0.395, 0.38],
        [d * 1.011, 0.545, 0.77],
        [d * 1.025, 0.755, 0.992],
      );
    } else {
      line(
        black,
        0.086,
        [d * 0.39, 0.79, front - 0.042],
        [d * 0.768, 0.806, front + 0.012],
        [d * 0.945, 0.87, front + 0.244],
      );
      line(
        lamp,
        0.038,
        [d * 0.398, 0.79, front - 0.124],
        [d * 0.758, 0.815, front - 0.062],
        [d * 0.93, 0.898, front + 0.157],
      );
      if (police)
        for (let i = 0; i < 3; i++) {
          piece(
            lamp,
            d * (0.63 + i * 0.075),
            0.653,
            front - 0.063,
            0.031,
            0.27,
            0.027,
          ).rotation.z = -d * 0.19;
          piece(
            led,
            d * (0.59 + i * 0.096),
            0.912,
            rear + 0.047,
            0.058,
            0.176,
            0.039,
          ).rotation.z = -d * 0.2;
        }
    }
    piece(black, d * 0.718, 0.394, front + 0.016, 0.322, 0.194, 0.11);
    if (sport) oval(black, d * 0.72, 0.305, rear + 0.053, 0.143, 0.078, 0.073);
    const x = body
      ? suv
        ? 1.008
        : race
          ? 0.946
          : coupe
            ? 0.95
            : 0.987
      : 1.002;
    piece(black, d * x, 0.287, 0, 0.088, 0.093, 2.12);
    const mid = sport ? 0.54 : 0.17;
    line(
      black,
      0.035,
      [d * 0.89, belt, mid],
      [d * (suv ? 0.88 : 0.747), suv ? 1.82 : sport ? 1.205 : 1.5, mid - 0.095],
    );
    for (const z of sport ? [0.53] : [0.16, 1]) {
      piece(chrome, d * x, belt - 0.16, z - 0.17, 0.057, 0.046, 0.2);
      line(
        graphite,
        0.009,
        [d * x, belt - 0.094, z],
        [d * x, 0.598, z],
        [d * (x - 0.02), 0.34, z - 0.09],
      );
    }
    if (police || taxi) {
      const decal = basic(
        0xffffff,
        tex(512, 96, (c) => {
          c.fillStyle = police ? "#123776" : "#f5bb18";
          c.fillRect(0, 0, 512, 96);
          c.fillStyle = police ? "white" : "#15191f";
          c.font = "900 italic 71px sans-serif";
          c.textAlign = "center";
          c.fillText(police ? "POLICE" : "TAXI", 256, 74);
          for (let i = 0; i < 4; i++) {
            c.fillStyle = police
              ? ["#0c69b6", "white", "#ea2538", "#0c69b6"][i]
              : "#15191f";
            c.fillRect(10 + i * 22, 0, 21, 96);
            c.fillRect(411 + i * 22, 0, 21, 96);
          }
        }),
      );
      mesh(
        new T.PlaneGeometry(2.07, 0.367),
        decal,
        root,
        d * 1.004,
        0.692,
        0,
      ).rotation.y = (d * Math.PI) / 2;
    }
  }
}
