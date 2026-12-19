import * as T from "three";
import { mergeGeometries } from "three/addons/utils/BufferGeometryUtils.js";
export function grid(u, v, f) {
  const p = [],
    uv = [],
    idx = [],
    colors = [];
  for (let j = 0; j <= v; j++)
    for (let i = 0; i <= u; i++) {
      const [pos, tex, col] = f(i, j);
      p.push(...pos);
      uv.push(...(tex || [i / u, j / v]));
      if (col) colors.push(...col);
      let k = p.length / 3 - 1;
      if (i && j) idx.push(k - u - 2, k - u - 1, k, k - u - 2, k, k - 1);
    }
  let g = new T.BufferGeometry();
  for (const [name, data, size] of [
    ["position", p, 3],
    ["uv", uv, 2],
    ["color", colors, 3],
  ])
    if (data.length)
      g.setAttribute(name, new T.Float32BufferAttribute(data, size));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
export function mesh(parent, g, m, cast = true, receive = true) {
  let obj = new T.Mesh(g, m);
  parent.add(obj);
  obj.castShadow = cast;
  obj.receiveShadow = receive;
  return obj;
}
export const pbr = (color, metalness = 0, roughness = 0.7, extra = {}) =>
  new T.MeshStandardMaterial({ color, metalness, roughness, ...extra });
export const paint = (color, opt = {}) =>
  new T.MeshBasicMaterial({ color, ...opt });
export function canvas(w, h, draw) {
  let el = document.createElement("canvas");
  el.width = w;
  el.height = h;
  draw(el.getContext("2d"), w, h);
  let tex = new T.CanvasTexture(el);
  tex.colorSpace = T.SRGBColorSpace;
  tex.anisotropy = 4;
  return tex;
}
export function batch(parent) {
  let groups = new Map();
  function add(g, m, x = 0, y = 0, z = 0, ry = 0, rx = 0, rz = 0) {
    if (!groups.has(m)) groups.set(m, []);
    g.rotateZ(rz).rotateX(rx).rotateY(ry).translate(x, y, z);
    groups.get(m).push(g);
  }
  return {
    add,
    box: (m, w, h, d, ...args) => add(new T.BoxGeometry(w, h, d), m, ...args),
    finish() {
      for (let [m, gs] of groups) {
        let arr = gs.some((g) => !g.index)
          ? gs.map((g) => (g.index ? g.toNonIndexed() : g))
          : gs;
        mesh(parent, mergeGeometries(arr), m);
      }
      groups.clear();
    },
  };
}
export function instances(parent, g, m, transforms, shadows = true) {
  if (!transforms.length) return;
  let obj = new T.InstancedMesh(g, m, transforms.length);
  transforms.forEach(([matrix, color], i) => {
    obj.setMatrixAt(i, matrix);
    if (color) obj.setColorAt(i, color);
  });
  obj.castShadow = shadows;
  obj.receiveShadow = true;
  parent.add(obj);
  return obj;
}
export function contact() {
  const map = canvas(128, 128, (c) => {
    for (let i = 0; i < 36; i++) {
      c.fillStyle = "rgba(0,0,0,.066)";
      c.beginPath();
      c.roundRect(2 + i, 2 + i, 124 - i * 2, 124 - i * 2, 19);
      c.fill();
    }
  });
  return paint(0x040411, {
    map,
    transparent: true,
    opacity: 0.93,
    depthWrite: false,
  });
}
