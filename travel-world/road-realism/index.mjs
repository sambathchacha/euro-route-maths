import * as T from 'three';
import { pavement } from './material.mjs';

// Dimensions et octets du lot local V7. Les profils partagent le même tracé.
const levels = {
  low: [256, 256, 1, 2],
  high: [512, 512, 4, 1],
  ultra: [1024, 512, 8, 0.5],
};
const sizes = {
  Asphalt001: { 256: [17742, 3906, 8158], 512: [87362, 67838, 51826], 1024: [345382, 390914, 213640] },
  Gravel018: { 256: [18300], 512: [65268] },
  brown_mud_leaves_01: { 256: [18208], 512: [80662] },
  Grass004: { 256: [18654], 512: [85026] },
  asphalt_02: { 512: [70968] },
};

export function plan(profile = 'low') {
  const [road, side, anisotropy, step] = levels[profile] ?? levels.low;
  const files = [];
  function add(name, size, channel = 0) {
    const path = name + '/' + size + '/' + ['diff', 'nor', 'orm'][channel] + '.webp';
    files.push({ path, size, bytes: sizes[name][size][channel], color: channel === 0 });
  }
  for (let i = 0; i < 3; i++) add('Asphalt001', road, i);
  for (const name of ['Gravel018', 'brown_mud_leaves_01', 'Grass004']) add(name, side);
  if (road > 256) add('asphalt_02', 512);
  return { files, anisotropy, step, bytes: files.reduce((n, f) => n + f.bytes, 0) };
}

// s suit l'axe du trajet, u est positif à droite. Même échantillonneur que les voisins.
// Les bornes et milieux des accès restent des sommets, même sur un secteur tronqué.
export function ribbon({
  start,
  end,
  sample,
  extent = 9,
  step = 2,
  accesses = [],
  deck = false,
  shade = () => 1,
  shore = () => -100,
}) {
  if (!(end > start && step > 0 && extent > 4)) throw RangeError('Dimensions de route');
  const rows = new Set([start, end]);
  for (let s = start + step; s < end; s += step) rows.add(s);
  for (const { from, to } of accesses) {
    if (!(to > from)) throw RangeError('Accès inversé');
    for (const s of [from - 4, from, (from + to) / 2, to, to + 4]) if (s > start && s < end) rows.add(s);
  }
  const offsets = [0, 2, 4];
  for (let u = 4.5; u < extent; u += u < 7 ? 1 : 2) offsets.push(u);
  offsets.push(extent);
  const cols = offsets
    .slice(1)
    .reverse()
    .map((x) => -x)
    .concat(offsets);
  const positions = [],
    normals = [],
    uv = [],
    masks = [],
    indices = [];
  const across = new T.Vector3(),
    along = new T.Vector3();
  for (const s of [...rows].sort((a, b) => a - b)) {
    for (const u of cols) {
      const i = positions.length / 3;
      const p = sample(s, u);
      positions.push(p.x, p.y, p.z);
      // Dérivées centrées pour partager les normales entre deux secteurs.
      across.subVectors(sample(s, u + 0.05), sample(s, u - 0.05));
      along.subVectors(sample(s + 0.05, u), sample(s - 0.05, u));
      across.cross(along).normalize();
      normals.push(across.x, across.y, across.z);
      uv.push(u, s);
      let distance = 10000;
      if (!deck)
        for (const { from, to, side = 1 } of accesses) {
          if (u * side > 0) distance = Math.min(distance, Math.max(from - s, s - to));
        }
      masks.push(distance, deck ? 1 : 0, shade(s, u), shore(s,u));
      if (i >= cols.length && u !== -extent) {
        const a = i - cols.length - 1;
        indices.push(a, a + 1, i, a, i, i - 1);
      }
    }
  }
  const g = new T.BufferGeometry();
  for (const [name, data, n] of [
    ['position', positions, 3],
    ['normal', normals, 3],
    ['uv', uv, 2],
    ['roadMask', masks, 4],
  ])
    g.setAttribute(name, new T.Float32BufferAttribute(data, n));
  g.setIndex(indices);
  return g;
}

// Le décor historique reste visible jusqu'à la disponibilité de tout le lot.
// Une instance par trajet, un matériau partagé par tous les secteurs.
export function createRoad({ baseURL, profile = 'low', meadow, maxBytes = 1572864 }) {
  const spec = plan(profile);
  const controller = new AbortController();
  const textures = [],
    parts = new Map();
  let material, multi, pending;
  function freeTextures() {
    for (const t of textures) {
      if (t.userData.sharedMeadow) continue;
      t.dispose();
      t.image.close();
    }
    textures.length = 0;
  }
  async function load() {
    const { signal } = controller;
    if (!baseURL || spec.bytes > maxBytes || signal.aborted) return false;
    try {
      for (const f of spec.files) {
        if (meadow && f.path.startsWith('Grass004/')) {
          const shared = await meadow();
          if (signal.aborted) return false;
          textures.push(shared);
          continue;
        }
        const response = await fetch(new URL(f.path, baseURL), { signal });
        if (!response.ok) throw Error(f.path);
        const blob = await response.blob();
        if (blob.size !== f.bytes) throw Error(f.path);
        const bitmap = await createImageBitmap(blob, {
          imageOrientation: 'flipY',
          colorSpaceConversion: 'none',
        });
        if (signal.aborted || bitmap.width !== f.size || bitmap.height !== f.size) {
          bitmap.close();
          throw Error(f.path);
        }
        const t = new T.Texture(bitmap);
        textures.push(t);
        if (f.color) t.colorSpace = T.SRGBColorSpace;
        t.wrapS = t.wrapT = T.RepeatWrapping;
        t.anisotropy = spec.anisotropy;
        t.needsUpdate = true;
      }
      material = pavement(textures);
      return true;
    } catch {
      freeTextures();
      return false;
    }
  }
  function remove(mesh) {
    const old = parts.get(mesh);
    if (!old) return;
    mesh.removeFromParent();
    mesh.geometry.dispose();
    for (const [object, visible] of old) object.visible = visible;
    parts.delete(mesh);
  }
  return {
    get gpuBytes() {
      return textures.reduce((n,t)=>n+(t.userData.sharedMeadow?0:t.image.width**2*16/3),0);
    },
    get multi() { return multi ??= pavement(textures, material); },
    get material() { return material; },
    load: () => (pending ??= load()),
    mount(parent, options, previous = []) {
      if (!material || controller.signal.aborted) return null;
      const mesh = new T.Mesh(ribbon({ step: spec.step, ...options }), material);
      mesh.receiveShadow = true;
      parent.add(mesh);
      parts.set(
        mesh,
        previous.map((o) => [o, o.visible]),
      );
      for (const o of previous) o.visible = false;
      return mesh;
    },
    remove,
    dispose() {
      if (controller.signal.aborted) return;
      controller.abort();
      for (const mesh of parts.keys()) remove(mesh);
      multi?.dispose();
      material?.dispose();
      freeTextures();
    },
  };
}
