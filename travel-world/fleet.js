import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// All dimensions in metres. +Z points towards the rear bumper.
export function coachwork(id, kit) {
  const {
    paint,
    glass,
    black,
    chrome,
    led,
    plate,
    shade,
    mesh,
    batch,
    basic,
    tex,
  } = kit;
  const root = new T.Group();
  const colors = new Map();
  function color(hex) {
    if (!colors.has(hex))
      colors.set(hex, new T.MeshPhongMaterial({ color: hex }));
    return colors.get(hex);
  }
  const ivory = color(0xf6f4ea),
    amber = color(0xffaf10),
    blue = color(0x0757b7);
  const piece = (m, x, y, z, w, h, d, r = 0.045) =>
    mesh(new RoundedBoxGeometry(w, h, d, 1, r), m, root, x, y, z);
  const tube = (m, x, y, z, r, h) =>
    mesh(new T.CylinderGeometry(r, r, h, 24), m, root, x, y, z);
  function label(text, x, y, z, w, h, bg = "#16304f") {
    const m = basic(
      0xffffff,
      tex(512, 96, (c) => {
        c.fillStyle = bg;
        c.fillRect(0, 0, 512, 96);
        c.fillStyle = "white";
        c.textAlign = "center";
        c.font = "bold 72px sans-serif";
        c.fillText(text, 256, 74, 485);
      }),
    );
    mesh(new T.PlaneGeometry(w, h), m, root, x, y, z);
  }
  function lights(y, z, w, m) {
    piece(black, 0, y, z, w, 0.06, 0.24);
    for (const d of [-1, 1])
      piece(m, d * w * 0.34, y + 0.085, z, w * 0.3, 0.14, 0.21);
  }
  function axle(z, r, x) {
    for (const d of [-1, 1]) {
      tube(black, d * x, r, z, r, 0.32).rotation.z = Math.PI / 2;
      tube(chrome, d * (x + 0.17), r, z, r * 0.57, 0.04).rotation.z =
        Math.PI / 2;
      tube(paint, d * (x + 0.2), r, z, r * 0.3, 0.04).rotation.z = Math.PI / 2;
    }
  }
  const long = [
    "pompiers",
    "depanneuse",
    "bus",
    "citerne",
    "poidslourd",
    "ambulance",
    "campingcar",
    "tracteur",
    "livraison",
    "chasseneige",
  ].includes(id);
  const tractor = id === "tracteur",
    bus = id === "bus",
    plow = id === "chasseneige";
  const half = bus
    ? 4.7
    : tractor
      ? 1.95
      : plow
        ? 2.45
        : id === "poidslourd"
          ? 4.15
          : 3.1;
  if (!long) {
    if (id === "police") {
      lights(1.59, 0, 1.31, blue);
      label("POLICE", 0, 0.93, 2.185, 1, 0.19, "#174391");
      for (const d of [-1, 1]) piece(blue, d * 0.973, 0.79, 0, 0.03, 0.19, 2.4);
    }
    if (id === "taxi" || id === "quatrequatre") {
      piece(paint, 0, 1.36, 0.41, 1.8, 0.89, 2.83, 0.21);
      piece(glass, 0, 1.4, 0.42, 1.82, 0.54, 2.86, 0.13);
      for (const d of [-1, 1])
        piece(paint, d * 0.91, 1.4, 0.53, 0.06, 0.61, 0.09);
      if (id === "taxi") {
        piece(amber, 0, 1.91, 0.1, 0.79, 0.24, 0.31);
        label("TAXI", 0, 1.91, 0.261, 0.68, 0.19, "#b57108");
      } else {
        for (const z of [-0.6, 0.6, 1.42])
          piece(black, 0, 1.84, z, 1.84, 0.085, 0.12);
        tube(black, 0, 1.02, 2.26, 0.46, 0.32).rotation.x = Math.PI / 2;
        tube(chrome, 0, 1.02, 2.43, 0.28, 0.05).rotation.x = Math.PI / 2;
      }
    }
    if (id === "porsche") piece(led, 0, 0.909, 2.17, 1.46, 0.055, 0.022);
    if (id === "course")
      for (const d of [-1, 1])
        piece(black, d * 0.51, 0.32, 2.14, 0.24, 0.11, 0.14);
  } else {
    const z = half,
      cab = 1 - half;
    piece(black, 0, 0.63, 0, 1.99, 0.41, 2 * z, 0.11);
    axle(0.98 - z, 0.43, 0.98);
    axle(z - 0.95, tractor ? 0.83 : 0.49, 1);
    if (z > 3.5 || id === "citerne") axle(z - 2.03, 0.49, 1);
    mesh(
      new T.PlaneGeometry(6, 2 * z + 5),
      shade,
      root,
      0.14,
      0.088,
      0.36,
    ).rotation.x = -Math.PI / 2;
    if (bus) {
      piece(paint, 0, 1.91, 0, 2.46, 2.86, 2 * z, 0.27);
      piece(glass, 0, 2.27, 0, 2.49, 1.38, 2 * z + 0.02, 0.21);
      for (let k = -4; k <= 4; k++) piece(black, 0, 2.3, k, 2.51, 1.4, 0.063);
      piece(ivory, 0, 3.38, -1, 1.7, 0.25, 3, 0.1);
      label("EURO EXPRESS", 0, 2.7, z + 0.03, 1.82, 0.31);
      for (let k = 0; k < 4; k++)
        piece(black, 0, 1.11 + k * 0.09, z, 1.45, 0.035, 0.04);
    } else if (tractor) {
      piece(paint, 0, 1.13, -0.86, 1.43, 0.93, 2.12, 0.14);
      piece(glass, 0, 1.99, 0.69, 1.46, 1.64, 1.64, 0.12);
      piece(paint, 0, 2.83, 0.69, 1.76, 0.17, 1.88);
      for (const d of [-1, 1]) {
        piece(paint, d * 0.69, 1.94, 1.48, 0.1, 1.64, 0.1);
        piece(paint, d, 1.71, 1, 0.65, 0.14, 1.68);
        for (let i = 0; i < 16; i++) {
          const a = (Math.PI * i) / 8;
          piece(
            black,
            d,
            0.83 + 0.825 * Math.cos(a),
            1 + 0.825 * Math.sin(a),
            0.41,
            0.065,
            0.11,
          ).rotation.x = a;
        }
      }
      tube(amber, 0.58, 3, 0.82, 0.1, 0.2);
      piece(black, 0, 1.12, 1.59, 0.48, 0.71, 0.35);
    } else {
      piece(paint, 0, 1.53, cab, 2.26, 2.14, 2, 0.19);
      piece(glass, 0, 2.06, cab - 0.1, 2.28, 0.77, 1.88, 0.14);
      for (const d of [-1, 1])
        piece(black, 1.26 * d, 2, cab - 0.65, 0.24, 0.43, 0.17);
      const depth = 2 * z - 2.1,
        mid = 1.05;
      if (id === "citerne") {
        tube(chrome, 0, 1.96, mid, 1.12, depth).rotation.x = Math.PI / 2;
        for (let i = 0; i < 4; i++)
          tube(paint, 0, 1.96, z - 0.13 - i * 1.22, 1.14, 0.08).rotation.x =
            Math.PI / 2;
        piece(paint, 0, 1.89, z, 2.1, 0.33, 0.06);
        label("EAU", 0, 1.89, z + 0.05, 0.78, 0.26);
      } else if (id === "depanneuse" || plow) {
        lights(2.64, cab, 1.42, amber);
        piece(paint, 0, 0.98, mid, 2.32, 0.27, depth);
        if (plow) {
          piece(chrome, 0, 1.53, mid, 2, 1.03, depth - 0.3, 0.2);
          piece(amber, 0, 0.58, -z - 0.42, 3.14, 0.96, 0.29).rotation.y = 0.26;
          for (const d of [-1, 1])
            piece(amber, d * 1.45, 1.33, -z - 0.42, 0.07, 1.6, 0.07);
        } else {
          piece(black, 0, 1.21, 0.26, 0.88, 0.33, 1.2);
          piece(paint, 0, 1.77, 1.2, 0.32, 0.32, 2.6).rotation.x = -0.49;
          tube(black, 0, 1.97, 2.3, 0.032, 0.77);
          mesh(
            new T.TorusGeometry(0.12, 0.04, 8, 18),
            chrome,
            root,
            0,
            1.54,
            2.3,
          );
        }
      } else {
        const fire = id === "pompiers",
          ambulance = id === "ambulance",
          camper = id === "campingcar";
        const height = fire ? 2.78 : id === "poidslourd" ? 3.57 : 3.04;
        piece(
          camper ? ivory : paint,
          0,
          (height + 0.78) / 2,
          mid,
          2.38,
          height - 0.78,
          depth,
          0.115,
        );
        piece(chrome, 0, 1.93, z, 0.047, 2.1, 0.05);
        if (fire) {
          piece(chrome, 0, 1.85, z, 1.8, 1.57, 0.05);
          for (let k = 0; k < 13; k++)
            piece(black, 0, 1.15 + k * 0.114, z + 0.026, 1.77, 0.013, 0.012);
          for (const d of [-1, 1])
            piece(chrome, d * 0.37, 2.92, 0, 0.095, 0.16, 2 * z - 0.3);
          for (let i = -6; i <= 6; i++)
            piece(chrome, 0, 2.92, i * 0.41, 0.74, 0.06, 0.08);
          label("POMPIERS", 0, 1.57, z + 0.06, 1.5, 0.28, "#af1414");
        } else if (ambulance || camper) {
          for (const d of [-1, 1])
            piece(glass, d * 0.54, 2.22, z, 0.88, 0.74, 0.093);
          piece(camper ? paint : blue, 0, 1.44, mid, 2.4, 0.3, depth + 0.07);
          if (camper) piece(ivory, 0, 2.69, cab, 2.37, 0.78, 2.42, 0.27);
          else label("✚  AMBULANCE", 0, 1.45, z + 0.06, 1.86, 0.26, "#0757b7");
        } else {
          for (const d of [-1, 1]) {
            piece(chrome, d * 0.73, 1.94, z, 0.05, 2, 0.05);
            piece(black, d * 0.6, 1.3, z + 0.045, 0.31, 0.06, 0.06);
          }
          label(
            id === "livraison" ? "EXPRESS" : "EURO ROUTE",
            0,
            2.46,
            z + 0.06,
            1.36,
            0.26,
          );
        }
        if (fire || ambulance) lights(height + 0.04, z - 0.24, 2.14, blue);
      }
    }
    piece(chrome, 0, 0.49, z, 2.31, 0.2, 0.16);
    for (const d of [-1, 1]) {
      piece(led, d * 0.89, 0.79, z + 0.06, 0.4, 0.15, 0.08);
      piece(amber, d * 0.91, 0.94, z + 0.05, 0.33, 0.09, 0.07);
    }
    mesh(new T.PlaneGeometry(0.69, 0.15), plate, root, 0, 0.535, z + 0.09);
  }
  batch(root);
  return { root, long, half };
}
