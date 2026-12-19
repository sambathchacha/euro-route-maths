import * as T from "three";
import { canvas } from "./mesh.js";
import { random } from "./route.mjs";
// Each bough has a woody centre, hanging branchlets and sunlit needle tips.
// Keep the cutout planes in the shadow pass without thousands of alpha meshes.
export function spruce(type) {
  const r = random(813714 + type);
  const map = canvas(512, 1024, (c) => {
    function line(x, y, u, v, size, color) {
      c.strokeStyle = color;
      c.lineWidth = size;
      c.beginPath();
      c.moveTo(x, y);
      c.lineTo(u, v);
      c.stroke();
    }
    line(256, 1024, 256, 331, 11, "#443531");
    line(256, 497, 256, 10, 5, "#473c31");
    for (let j = 104; j >= 0; j--) {
      let y = 10 + j * (type ? 7.2 : 7.85) + 9 * r();
      for (let dir of [-1, 1]) {
        let len =
          (0.1 + 0.86 * r()) * Math.pow(y / 970, type ? 1.26 : 0.87) * 234;
        const ex = 256 + len * dir,
          ey = y + len * (0.08 + r() * 0.44);
        let tint = 41 + r() * 22 + 13 * (1 - y / 930);
        line(256, y, ex, ey, 2, "#242721");
        for (let n = 0; n < 56; n++) {
          let t = n / 56,
            x = mix(256, ex, t),
            b = mix(y, ey, t) + Math.sin(t * Math.PI) * len * 0.084;
          let size = Math.min(1, y / 140) * (6 + r() * (9 + len * 0.122)),
            dx = dir * size * (0.15 + r()),
            dy = size * (r() - 0.31);
          let l = tint * 1.41 + 53 * t + r() * 18 - (dy > 0 ? 16 : 0);
          const color = "rgb(" + l * 0.77 + "," + l + "," + l * 0.69 + ")";
          line(x, b, x + dx, b + dy, 2.4, color);
          for (let k = 0; k < 8; k++) {
            let a = r();
            line(
              x + dx * a,
              b + dy * a,
              x + dx * a + dir * r() * 8,
              b + dy * a + 12 * (r() - 0.43),
              1.6,
              color,
            );
          }
        }
      }
    }
    function mix(a, b, t) {
      return a + (b - a) * t;
    }
  });
  map.anisotropy = 2;
  const m = new T.MeshBasicMaterial({
    map,
    side: T.DoubleSide,
    alphaTest: 0.43,
    color: 0xb0b9c9,
  });
  function cards(count) {
    let verts = [],
      uv = [];
    for (let a = 0; a < count; a++) {
      let x = 0.25 * Math.cos((Math.PI * a) / count),
        z = 0.25 * Math.sin((Math.PI * a) / count);
      verts.push(-x, 0, -z, x, 0, z, x, 1, z, -x, 0, -z, x, 1, z, -x, 1, -z);
      uv.push(0, 0, 1, 0, 1, 1, 0, 0, 1, 1, 0, 1);
    }
    let g = new T.BufferGeometry();
    g.setAttribute("position", new T.Float32BufferAttribute(verts, 3));
    g.setAttribute("uv", new T.Float32BufferAttribute(uv, 2));
    g.setAttribute(
      "normal",
      new T.Float32BufferAttribute(
        verts.map((n, i) => (i % 3 === 1 ? 1 : 0)),
        3,
      ),
    );
    return [{ g, m }];
  }
  return { lod: cards(2), full: cards(3) };
}

export function scrub() {
  let r = random(173);
  let map = canvas(512, 256, (c) => {
    for (let i = 0; i < 75; i++) {
      let x = 40 + r() * 432,
        y = 212 - r() * Math.sin((Math.PI * x) / 512) * 153;
      let l = 28 + r() * 37;
      c.fillStyle = "#59422d";
      c.fillRect(x, y, 3, 256 - y);
      for (let j = 0; j < 90; j++) {
        let a = r() * 6.28,
          d = r() * 42;
        let value = l + 23 * (1 - Math.sin(a)) + r() * 24;
        c.fillStyle =
          "rgb(" + value * 0.88 + "," + value + "," + value * 0.43 + ")";
        c.beginPath();
        c.arc(x + Math.cos(a) * d, y + Math.sin(a) * d, 2 + r() * 5, 0, 6.29);
        c.fill();
      }
    }
  });
  const m = new T.MeshBasicMaterial({
    map,
    alphaTest: 0.49,
    side: T.DoubleSide,
  });
  return [{ g: new T.PlaneGeometry(2, 1).translate(0, 0.5, 0), m }];
}
