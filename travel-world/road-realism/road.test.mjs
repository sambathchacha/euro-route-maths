import test from 'node:test';
import assert from 'node:assert/strict';
import { statSync } from 'node:fs';
import { Vector3 } from 'three';
import { plan, ribbon, createRoad } from './index.mjs';

const sample = (s, u) => new Vector3(u + 8 * Math.sin(s / 20), 0.08 * s + 0.02 * u, -s);
const options = { sample, start: 0, end: 100, accesses: [{ from: 94.5, to: 107.5, side: -1 }] };
function row(g, s) {
  const { uv, position, normal, roadMask } = g.attributes;
  const values = [];
  for (let i = 0; i < uv.count; i++)
    if (uv.getY(i) === s)
      values.push([
        uv.getX(i),
        ...[position, normal, roadMask].flatMap((a) => [a.getX(i), a.getY(i), a.getZ(i)]),
      ]);
  return values;
}

for (const profile of ['low', 'high', 'ultra']) {
  test(profile + ' · lot V7 et limites physiques', async () => {
    const { files, bytes } = plan(profile);
    assert.ok(bytes <= 1.5 * 1024 ** 2);
    const max = { low: 512, high: 1024, ultra: 2048 }[profile];
    for (const f of files) {
      assert.ok(f.size <= max);
      assert.equal(statSync(new URL('../library/v7/surfaces/' + f.path, import.meta.url)).size, f.bytes);
    }
    const road = createRoad({ profile, baseURL: 'https://invalid.invalid/', maxBytes: bytes - 1 });
    assert.equal(await road.load(), false);
    assert.equal(road.mount(null, options), null);
    road.dispose();
  });
  test(profile + ' · pente, virage, raccord et accès à gauche', () => {
    const step = plan(profile).step;
    const a = ribbon({ ...options, step });
    const b = ribbon({ ...options, start: 100, end: 200, step });
    const joint = row(a, 100);
    assert.ok(joint.length > 0);
    assert.deepEqual(joint, row(b, 100));
    assert.equal(row(a, 94.5)[0][7], 0);
    assert.ok(joint[0][7] < 0 && joint.at(-1)[7] > 0);
    const p = a.attributes.position;
    for (let i = 0; i < a.index.count; i += 3) {
      const [x, y, z] = [0, 1, 2].map((j) => new Vector3().fromBufferAttribute(p, a.index.getX(i + j)));
      assert.ok(y.sub(x).cross(z.sub(x)).y > 0);
    }
  });
}
test('Ouvrage · tablier borné, accès neutralisé, ombre de tunnel', () => {
  const deck = ribbon({ ...options, extent: 4.5, deck: true, shade: () => 0.43 });
  const section = row(deck, 100);
  assert.equal(section[0][0], -4.5);
  assert.equal(section.at(-1)[0], 4.5);
  for (const point of section) {
    assert.equal(point[8], 1);
    assert.ok(point[7] > 0 && Math.abs(point[9] - 0.43) < 1e-6);
  }
});
