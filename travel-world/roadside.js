import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

// Moving scenery uses travelled metres as its clock. A stopped car freezes everything.
export function traffic({
  scene,
  mesh,
  box,
  batch,
  lit,
  basic,
  X,
  Y,
  yaw,
  shade,
}) {
  const rubber = lit(0x192331),
    window = basic(0x354858),
    lamp = basic(0xfff6bf),
    tail = basic(0xff3229);
  const cars = [0xd3dadf, 0x235699, 0xffbd36, 0xb52238, 0x2a5453, 0xe5e6db].map(
    (tint, i) => {
      const g = new T.Group(),
        paint = lit(tint),
        van = i === 5 || i === 0;
      const round = (m, y, z, w, h, d, r) =>
        mesh(new RoundedBoxGeometry(w, h, d, 1, r), m, g, 0, y, z);
      round(paint, 0.66, 0, 1.88, 0.82, 4.2, 0.19);
      round(
        window,
        1.19,
        0.18,
        1.72,
        van ? 1.06 : 0.68,
        van ? 3.62 : 2.81,
        0.29,
      );
      round(paint, van ? 1.8 : 1.52, 0.23, 1.67, 0.18, van ? 3.4 : 2.23, 0.09);
      if (van) round(paint, 1.38, 0.88, 1.8, 1.13, 2.4, 0.11);
      for (const d of [-1, 1]) {
        for (const z of [-1.34, 1.34])
          mesh(
            new T.CylinderGeometry(0.34, 0.34, 0.23, 12),
            rubber,
            g,
            d * 0.87,
            0.34,
            z,
          ).rotation.z = Math.PI / 2;
        box(g, lamp, d * 0.61, 0.75, -2.1, 0.48, 0.14, 0.05);
        box(g, tail, d * 0.61, 0.75, 2.1, 0.48, 0.17, 0.05);
      }
      box(g, rubber, 0, 0.49, -2.11, 0.94, 0.18, 0.04);
      mesh(new T.PlaneGeometry(5, 8), shade, g, 0, 0.09, 0).rotation.x =
        -Math.PI / 2;
      batch(g);
      scene.add(g);
      return g;
    },
  );
  return (s, journey) => {
    cars.forEach((g, i) => {
      const opposite = i < 4;
      const t = opposite
        ? s +
          ((((i * 104 + (journey.seed % 83) + 52 - 1.83 * s) % 416) + 416) %
            416) -
          20
        : s + 58 + (i - 4) * 105 + 19 * Math.sin(s / 115 + i);
      g.visible = journey.map !== "alsace" && t - s < 235 && t < 1490;
      if (!g.visible) return;
      g.position.set(X(t) + (opposite ? -1.84 : 1.82), Y(t) + 0.05, -t);
      g.rotation.set(
        (Y(t + 1) - Y(t - 1)) * (opposite ? -0.5 : 0.5),
        yaw(t) + (opposite ? Math.PI : 0),
        0,
        "YXZ",
      );
    });
  };
}

export function roadside({
  mesh,
  box,
  basic,
  lit,
  tex,
  signs,
  X,
  Y,
  ground,
  waterLevel,
  yaw,
  pilotInfra = () => null,
}) {
  const steel = lit(0x82919c),
    wall = lit(0xbab5a8),
    dark = lit(0x374557),
    light = basic(0xfff5bc),
    blue = lit(0x155383),
    red = lit(0xc73527),
    stripe = basic(0xfaf2d7),
    asphalt = lit(0x686966);
  function panel(p, title, x, y, z, w, h, bg) {
    const m = basic(
      0xffffff,
      tex(512, 128, (c) => {
        c.fillStyle = bg;
        c.fillRect(0, 0, 512, 128);
        c.strokeStyle = "#fff";
        c.lineWidth = 7;
        c.strokeRect(7, 7, 498, 114);
        c.fillStyle = "#fff";
        c.font = "bold 80px sans-serif";
        c.textAlign = "center";
        c.fillText(title, 256, 92, 470);
      }),
    );
    signs.add(m);
    mesh(new T.PlaneGeometry(w, h), m, p, x, y, z);
  }
  function site(p, t, game, final, service = false) {
    const g = new T.Group();
    p.add(g);
    g.position.set(X(t), Y(t), -t);
    g.rotation.y = service ? 0 : yaw(t);
    g.rotation.x = (Y(t + 2) - Y(t - 2)) / 4;
    const station = game === "station",
      toll = game === "peage";
    const title = station ? "STATION" : toll ? "PÉAGE" : "P   PARKING";
    const extent = service ? 38 : 12;
    // Continuous apron following the road edges, including through bends.
    const vertices=[], indices=[], uv=[];
    for (let i = -extent; i <= extent; i+=2) {
      const n = vertices.length / 3;
      for (const edge of [4,16]) {
        vertices.push(X(t+i)+edge,Y(t+i)+.052,-t-i);
        uv.push(edge,i);
      }
      if(n) indices.push(n-2,n-1,n,n-1,n+1,n);
    }
    const pad = new T.BufferGeometry();
    pad.setAttribute("position",new T.Float32BufferAttribute(vertices,3));
    pad.setAttribute("uv",new T.Float32BufferAttribute(uv,2));
    pad.setIndex(indices); pad.computeVertexNormals();
    mesh(pad,asphalt,p);
    for (let i = 0; i < 6; i++)
      box(g, stripe, 12, 0.07, 10 - i * 4, 6, 0.02, 0.1);
    if (station || toll) {
      const x = toll ? 0 : 10,
        w = toll ? 11 : 10;
      box(g, station ? red : blue, x, 5.95, 0, w, 0.64, 9);
      box(g, stripe, x, 5.67, 0, w + 0.03, 0.09, 9.04);
      for (const d of [-1, 1]) {
        const u = toll ? d * 4.85 : 10;
        box(g, wall, u, 2.8, d * 3, 0.38, 5.6, 0.38);
        box(g, light, x + d * 2, 5.6, 0, 1.3, 0.07, 5);
        box(g, station ? red : blue, u, 1, d * 3, toll ? 1.32 : 1.1, 2, 1.5);
        box(g, dark, u, 1.54, d * 3, toll ? 1.35 : 1.14, 0.63, 1.52);
        box(g, stripe, u, 1.56, d * 3 + 0.78, 0.77, 0.34, 0.05);
      }
      panel(g, title, x, 6.3, 4.55, 5, 1.16, station ? "#b32c20" : "#11558b");
    } else {
      for (const d of [-1, 1]) {
        box(g, blue, 12, 0.69, d * 6, 4, 0.83, 1.94);
        box(g, dark, 12, 1.3, d * 6, 2.61, 0.62, 1.81);
        for (const x of [10.7, 13.3])
          mesh(
            new T.CylinderGeometry(0.38, 0.38, 2, 12),
            dark,
            g,
            x,
            0.4,
            d * 6,
          ).rotation.x = Math.PI / 2;
      }
    }
    if (service) {
      // Keep bollards and signs clear of the entry lane and the chase camera.
      box(g,steel,13.8,1.55,10,.12,3.1,.12);
      panel(g,title,13.8,3.2,10,3.2,.9,"#12548c");
      return;
    }
    box(g, steel, 5.6, 1.55, 8, 0.12, 3.1, 0.12);
    panel(g, final ? "ARRIVÉE" : title, 5.6, 3.2, 8, 2.85, 0.85, "#12548c");
  }
  return function decorate(p, start, style, journey) {
    const local = journey.map === "alsace";
    if (journey.pump != null && start === Math.floor(journey.pump / 100) * 100)
      site(p, journey.pump, "station", false, true);
    for (const t of [375, 750, 1125, 1500]) {
      if (start !== Math.floor((t + 8) / 100) * 100) continue;
      if (!local && ["peage", "parking"].includes(journey.game))
        site(p, t + 8, journey.game, t === 1500);
      else if (t === 1500)
        panel(
          p,
          journey.b.name,
          X(t + 8) + 3.6,
          Y(t + 8) + 2.5,
          -t - 8,
          3.8,
          1,
          "#117057",
        );
    }
    if (start === 100 || start === 1000) {
      const t = start + 56,
        g = new T.Group();
      p.add(g);
      g.position.set(X(t), Y(t), -t);
      g.rotation.y = yaw(t);
      box(g, asphalt, -12, 0.014, 0, 16, 0.05, 5.8);
      for (let i = 0; i < 4; i++)
        box(g, stripe, -5.7, 0.055, i * 1.3 - 2, 0.35, 0.03, 0.69);
      box(g, steel, -5, 1.48, 5, 0.12, 3, 0.12);
      panel(g, local ? "← Parc" : "← Centre", -5, 3, 5, 2.76, 0.81, "#155185");
    }
    // V6.2 : béton texturé partagé sur le trajet pilote (null ailleurs : rendu inchangé).
    const infra = pilotInfra(journey),
      slab = (q, m, x, y, z, w, hh, dd) => {
        const b = box(q, infra ? (m === dark ? infra.concreteDark : infra.concrete) : m, x, y, z, w, hh, dd);
        if (infra) infra.tile(b, w, hh, dd, 3);
        return b;
      };
    if (start === 500) {
      // A viaduct across the route, with beams and railings.
      const t = start + 48,
        h = Y(t);
      for (const d of [-1, 1]) {
        slab(p, wall, X(t) + d * 7, h + 2, -t, 2.5, 10, 7);
        box(p, steel, X(t), h + 9, -t + d * 4.4, 108, 0.18, 0.19);
        for (let i = -43; i < 44; i += 3)
          box(p, steel, X(t) + i, h + 8.37, -t + d * 4.4, 0.13, 1.29, 0.13);
      }
      slab(p, wall, X(t), h + 7, -t, 108, 1.5, 9);
      slab(p, dark, X(t), h + 6.32, -t, 95, 0.5, 6);
      panel(
        p,
        journey.road || "↑",
        X(t),
        h + 7,
        -t + 4.54,
        5.7,
        1.37,
        "#12684f",
      );
    }
    if (start === 800 && !local) {
      // Curved masonry gallery following the actual road grade.
      for (let t = start + 12; t < start + 84; t += 4) {
        const g = new T.Group();
        p.add(g);
        g.position.set(X(t), Y(t), -t);
        g.rotation.order = "YXZ";
        g.rotation.y = yaw(t);
        g.rotation.x = (Y(t + 2) - Y(t - 2)) / 4;
        for (const d of [-1, 1]) {
          slab(g, wall, d * 5.61, 1.45, 0, 1, 6, 5.6);
          box(g, stripe, d * 5.08, 1.26, 0, 0.08, 0.19, 5.6);
          slab(g, dark, d * 4.46, 5.45, 0, 1.4, 4, 5.6).rotation.z = d * 0.72;
          if (t % 12 === 0) box(g, light, d * 3.22, 5.57, 0, 0.26, 0.23, 2.4);
        }
        slab(g, wall, 0, 7.24, 0, 8.5, 1.88, 5.6);
      }
    }
    if (style.kind === "coast") {
      for (let k = 0; k < 3; k++) {
        const t = start + 18 + k * 28,
          x = X(t) + journey.side * (38 + k * 22),
          y = waterLevel?.(t) ?? ground(t, journey.side * 40); // V6.4 : à flot sur le lac du trajet pilote
        box(p, blue, x, y + 0.48, -t, 5, 1, 1.6);
        box(p, steel, x, y + 4, -t, 0.08, 8, 0.08);
        const sail = new T.Shape();
        sail.moveTo(0, 1);
        sail.lineTo(0, 8);
        sail.lineTo(3, 1);
        mesh(new T.ShapeGeometry(sail), stripe, p, x, y, -t);
      }
    }
  };
}
