import * as T from "three";

// Static architecture, moving turntable. No shadow maps or reflection passes.
export function studioSet({
  garage,
  scene,
  car,
  mesh,
  tex,
  basic,
  lit,
  batch,
}) {
  const turn = new T.Group(),
    room = new T.Group();
  scene.add(room, turn);
  const mount = new T.Group();
  turn.add(mount);
  mount.add(car);
  const floor = (parent, m, w, h, y) => {
    const o = mesh(new T.PlaneGeometry(w, h), m, parent, 0, y, 0);
    o.rotation.x = -Math.PI / 2;
    return o;
  };
  const dusk = basic(
    0xffffff,
    tex(256, 256, (c) => {
      const g = c.createRadialGradient(128, 128, 34, 128, 128, 128);
      for (const [a, b] of [
        [0, "#020611fa"],
        [0.58, "#020611ba"],
        [1, "#02061100"],
      ])
        g.addColorStop(a, b);
      c.fillStyle = g;
      c.fillRect(0, 0, 256, 256);
    }),
  );
  dusk.transparent = true;
  dusk.depthWrite = false;
  floor(turn, dusk, 3.55, 6.35, 0.014);
  const asphalt = basic(
    0xffffff,
    tex(768, 768, (c) => {
      c.fillStyle = garage ? "#37495b" : "#676969";
      c.fillRect(0, 0, 768, 768);
      let s = 29;
      const random = () => (s = (s * 16807) % 2147483647) / 2147483647;
      for (let i = 0; i < 85000; i++) {
        c.fillStyle = i % 2 ? "#ffffff1c" : "#00000023";
        c.fillRect(random() * 768, random() * 768, 2, 1.4);
      }
      if (!garage) {
        for (const x of [256, 504]) {
          c.fillStyle = "#ece7cf";
          c.fillRect(x, 141, 8, 486);
          c.fillStyle = "#edb948";
          c.fillRect(x - 16, 141, 40, 9);
        }
        const g = c.createRadialGradient(384, 384, 220, 384, 384, 380);
        g.addColorStop(0, "#000");
        g.addColorStop(1, "#0000");
        c.globalCompositeOperation = "destination-in";
        c.fillStyle = g;
        c.fillRect(0, 0, 768, 768);
      }
    }),
  );
  if (!garage) {
    asphalt.transparent = true;
    floor(turn, asphalt, 10, 10, 0).renderOrder = -3;
  } else {
    const strip = basic(0xc5efff),
      gold = basic(0xffc343),
      steel = lit(0x1e3046);
    scene.background = new T.Color(0x152334);
    floor(room, steel, 28, 28, -0.19);
    const wall = basic(
      0xffffff,
      tex(512, 512, (c) => {
        const g = c.createLinearGradient(0, 0, 0, 512);
        for (const [p, v] of [
          [0, "#07152b"],
          [0.32, "#456285"],
          [0.9, "#15263b"],
          [1, "#657f96"],
        ])
          g.addColorStop(p, v);
        c.fillStyle = g;
        c.fillRect(0, 0, 512, 512);
        for (let x = 0; x < 512; x += 64) {
          c.fillStyle = "#081623";
          c.fillRect(x, 0, 3, 512);
        }
        c.fillStyle = "#fff";
        c.fillRect(0, 453, 512, 3);
        c.fillStyle = "#d2edff";
        c.fillRect(10, 45, 5, 337);
      }),
    );
    wall.map.repeat.x = 8;
    mesh(new T.CylinderGeometry(10, 10, 6, 64, 1, true), wall, room, 0, 2.8);
    mesh(new T.CylinderGeometry(3.43, 3.51, 0.18, 80), steel, turn, 0, -0.1);
    mesh(new T.CircleGeometry(3.42, 80), asphalt, turn).rotation.x =
      -Math.PI / 2;
    for (const [r, y, m] of [
      [3.46, -0.07, strip],
      [3.22, 0.005, gold],
      [3.1, 0.005, strip],
      [4.4, -0.18, strip],
      [6, -0.18, strip],
    ])
      mesh(
        new T.RingGeometry(r - 0.026, r, 100),
        m,
        r > 4 ? room : turn,
        0,
        y,
      ).rotation.x = -Math.PI / 2;
    for (let i = 0; i < 48; i++) {
      const a = (i * Math.PI) / 24;
      mesh(
        new T.BoxGeometry(0.035, 0.01, 0.12),
        i % 4 ? strip : gold,
        turn,
        3.3 * Math.sin(a),
        0,
        3.3 * Math.cos(a),
      ).rotation.y = a;
    }
    batch(room);
    const rim = new T.DirectionalLight(0xbde3ff, 1.6);
    rim.position.set(-4, 3, -4);
    scene.add(rim);
  }
  return { turn, mount };
}
