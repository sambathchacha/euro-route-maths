/* V9.1 · géométrie fusionnée à couleurs de sommets : un appel de rendu par matériau, quel que soit le nombre de pièces. */
export function builder(T, uv = false) {
  const pos = [],
    nor = [],
    col = [],
    uvs = [];
  const m = new T.Matrix4(),
    q = new T.Quaternion(),
    e = new T.Euler(),
    s = new T.Vector3(),
    p = new T.Vector3(),
    c = new T.Color(),
    nm = new T.Matrix3();
  const cache = new Map();
  const proto = (key, make) => {
    if (!cache.has(key)) {
      const g = make();
      cache.set(key, g.index ? g.toNonIndexed() : g);
    }
    return cache.get(key);
  };
  /* Ajoute une géométrie Three transformée (position, rotation Euler, échelle) avec une couleur. */
  function add(g, color, x, y, z, sx = 1, sy = 1, sz = 1, rx = 0, ry = 0, rz = 0) {
    e.set(rx, ry, rz);
    q.setFromEuler(e);
    m.compose(p.set(x, y, z), q, s.set(sx, sy, sz));
    nm.getNormalMatrix(m);
    const P = g.attributes.position,
      N = g.attributes.normal,
      U = g.attributes.uv;
    c.set(color);
    const v = new T.Vector3();
    for (let i = 0; i < P.count; i++) {
      v.fromBufferAttribute(P, i).applyMatrix4(m);
      pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(N, i).applyMatrix3(nm).normalize();
      nor.push(v.x, v.y, v.z);
      col.push(c.r, c.g, c.b);
      if (uv) uvs.push(U ? U.getX(i) : 0, U ? U.getY(i) : 0);
    }
  }
  const api = {
    add,
    box(color, x, y, z, w, h, d, ry = 0) {
      add(proto('box', () => new T.BoxGeometry(1, 1, 1)), color, x, y, z, w, h, d, 0, ry, 0);
    },
    cyl(color, x, y, z, r, h, n = 10, top = 1, rx = 0, ry = 0, rz = 0) {
      add(proto('cyl' + n + ':' + top, () => new T.CylinderGeometry(top, 1, 1, n)), color, x, y, z, r, h, r, rx, ry, rz);
    },
    cone(color, x, y, z, r, h, n = 7) {
      add(proto('cone' + n, () => new T.ConeGeometry(1, 1, n)), color, x, y, z, r, h, r);
    },
    blob(color, x, y, z, rx, ry, rz, d = 1) {
      add(proto('ico' + d, () => new T.IcosahedronGeometry(1, d)), color, x, y, z, rx, ry, rz);
    },
    /* Arc de hangar : demi-cylindre couché le long de z. */
    vault(color, x, y, z, w, h, d, ry = 0) {
      add(proto('vault', () => new T.CylinderGeometry(1, 1, 1, 14, 1, false, -Math.PI / 2, Math.PI)), color, x, y, z, w / 2, d, h, -Math.PI / 2, ry, 0);
    },
    /* Toit en pyramide à base rectangulaire (w × d). */
    roof(color, x, y, z, w, h, d) {
      add(proto('cone4', () => new T.ConeGeometry(1, 1, 4).rotateY(Math.PI / 4)), color, x, y, z, w / Math.SQRT2, h, d / Math.SQRT2);
    },
    /* Quadrilatère texturé (uv 0..1) posé à plat ou vertical. */
    plane(color, x, y, z, w, d, rx = -Math.PI / 2, ry = 0, rz = 0) {
      add(proto('plane', () => new T.PlaneGeometry(1, 1)), color, x, y, z, w, d, 1, rx, ry, rz);
    },
    protoBox: () => proto('box', () => new T.BoxGeometry(1, 1, 1)),
    count: () => pos.length / 3,
    geometry() {
      const g = new T.BufferGeometry();
      g.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
      g.setAttribute('normal', new T.Float32BufferAttribute(nor, 3));
      g.setAttribute('color', new T.Float32BufferAttribute(col, 3));
      if (uv) g.setAttribute('uv', new T.Float32BufferAttribute(uvs, 2));
      g.computeBoundingSphere();
      for (const x of cache.values()) x.dispose();
      return g;
    },
  };
  return api;
}
