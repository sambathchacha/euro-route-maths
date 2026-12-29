import * as T from "three";

// Limbs are solved between hip, knee and moving pedal (or heel).
export function traveller(bike, { mesh, lit, shade, batch }) {
  const root = new T.Group(),
    frame = new T.Group(),
    upper = new T.Group();
  const navy = lit(0x22334b),
    blue = lit(0x286cb6),
    skin = lit(0xc9895e),
    red = lit(0xe83e42),
    ivory = lit(0xfff6df),
    gold = lit(0xffbe38),
    metal = lit(0xb9c6d2);
  const ball = (p, m, x, y, z, w, h, d) => {
    const part = mesh(new T.SphereGeometry(1, 16, 12), m, p, x, y, z);
    part.scale.set(w, h, d);
    return part;
  };
  const vec = (x, y, z) => new T.Vector3(x, y, z),
    vertical = vec(0, 1, 0);
  function place(o, a, b) {
    o.position.lerpVectors(a, b, 0.5);
    o.scale.y = a.distanceTo(b);
    o.quaternion.setFromUnitVectors(vertical, b.clone().sub(a).normalize());
  }
  function rod(p, m, r, a, b) {
    const o = mesh(new T.CylinderGeometry(r * 0.88, r, 1, 10), m, p);
    if (a) place(o, vec(...a), vec(...b));
    return o;
  }
  if (bike) {
    for (const z of [-0.57, 0.57]) {
      mesh(
        new T.TorusGeometry(0.322, 0.029, 9, 36),
        navy,
        frame,
        0,
        0.35,
        z,
      ).rotation.y = Math.PI / 2;
      for (let i = 0; i < 8; i++) {
        const a = (i * Math.PI) / 4;
        rod(
          frame,
          metal,
          0.006,
          [0, 0.35, z],
          [0, 0.35 + Math.sin(a) * 0.32, z + Math.cos(a) * 0.32],
        );
      }
    }
    const a = [0, 0.35, 0.57],
      b = [0, 0.88, 0.13],
      c = [0, 0.34, 0],
      d = [0, 0.85, -0.44];
    for (const [u, v] of [
      [a, b],
      [a, c],
      [b, c],
      [b, d],
      [c, d],
      [d, [0, 0.35, -0.57]],
      [d, [0, 1.02, -0.48]],
    ])
      rod(frame, red, 0.028, u, v);
    rod(frame, navy, 0.027, [-0.34, 1.02, -0.48], [0.34, 1.02, -0.48]);
    ball(frame, navy, 0, 0.89, 0.13, 0.14, 0.05, 0.17);
    ball(frame, red, 0, 0.78, 0.42, 0.06, 0.045, 0.04);
  }
  mesh(
    new T.PlaneGeometry(2.4, bike ? 3.8 : 2.1),
    shade,
    frame,
    0.07,
    0.057,
    0.16,
  ).rotation.x = -Math.PI / 2;
  batch(frame);
  root.add(frame);
  // Torso, neck, hair, cap or helmet and rucksack.
  ball(upper, blue, 0, 0.26, 0, 0.207, 0.335, 0.15);
  ball(upper, skin, 0, 0.6, 0, 0.08, 0.105, 0.08);
  ball(upper, skin, 0, 0.74, 0, 0.148, 0.173, 0.155);
  ball(upper, navy, 0, 0.783, 0.045, 0.154, 0.147, 0.14);
  ball(upper, bike ? gold : red, 0, 0.86, 0, 0.176, 0.107, 0.194);
  ball(upper, bike ? gold : red, 0, 0.83, -0.129, 0.161, 0.025, 0.128);
  ball(upper, red, 0, 0.285, 0.148, 0.175, 0.229, 0.095);
  ball(upper, gold, 0, 0.219, 0.204, 0.145, 0.116, 0.058);
  ball(upper, ivory, 0, 0.245, 0.262, 0.074, 0.013, 0.008);
  for (const x of [-0.137, 0.137])
    ball(upper, navy, x, 0.34, 0.102, 0.018, 0.196, 0.042);
  batch(upper);
  root.add(upper);
  const limbs = [-1, 1].map((side) => ({
    side,
    thigh: rod(root, navy, 0.094),
    shin: rod(root, blue, 0.068),
    foot: ball(root, ivory, 0, 0, 0, 0.081, 0.061, 0.14),
    sleeve: rod(root, blue, 0.072),
    arm: rod(root, skin, 0.049),
    hand: ball(root, skin, 0, 0, 0, 0.056, 0.06, 0.057),
  }));
  function pose(s) {
    const phase = s * (bike ? 1.42 : 4.65),
      hip = (bike ? 0.98 : 0.89) + 0.024 * Math.sin(2 * phase);
    upper.position.set(0, hip, bike ? 0.13 : 0);
    upper.rotation.x = bike ? -0.49 : -0.04;
    upper.rotation.y = 0.07 * Math.cos(phase);
    for (const l of limbs) {
      const d = l.side,
        a = phase + (d < 0 ? Math.PI : 0),
        x = d * 0.116;
      const ankle = bike
        ? vec(x, 0.416 + 0.17 * Math.sin(a), 0.17 * Math.cos(a))
        : vec(x, 0.091 + 0.16 * Math.max(0, Math.sin(a)), 0.3 * Math.cos(a));
      const origin = vec(x, hip, bike ? 0.13 : 0);
      const knee = origin.clone().lerp(ankle, 0.5);
      const bend = Math.sqrt(
        Math.max(0.003, 0.438 ** 2 - origin.distanceToSquared(ankle) / 4),
      );
      knee.addScaledVector(
        vec(0, origin.z - ankle.z, ankle.y - hip).normalize(),
        bend,
      );
      place(l.thigh, origin, knee);
      place(l.shin, knee, ankle);
      l.foot.position.copy(ankle);
      l.foot.position.z -= 0.055;
      const shoulder = vec(d * 0.18, hip + 0.416, bike ? -0.09 : 0);
      const elbow = vec(
        d * 0.269,
        hip + 0.175,
        bike ? -0.23 : -0.16 * Math.cos(a),
      );
      const wrist = bike
        ? vec(d * 0.291, 1.02, -0.48)
        : vec(d * 0.236, hip - 0.041, -0.11 - 0.27 * Math.cos(a));
      place(l.sleeve, shoulder, elbow);
      place(l.arm, elbow, wrist);
      l.hand.position.copy(wrist);
    }
  }
  return { root, pose, bike, local: true };
}
