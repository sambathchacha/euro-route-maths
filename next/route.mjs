export const length = 4800;
export const clamp = (n, a = 0, b = 1) => Math.max(a, Math.min(b, n));
export const mix = (a, b, t) => a + (b - a) * t;
export function smooth(a, b, n) {
  const u = clamp((n - a) / (b - a));
  return u * u * (3 - 2 * u);
}
export function random(seed) {
  return () =>
    (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
export const profiles = {
  low: {
    pixels: 1,
    aa: false,
    shadow: 0,
    texture: 512,
    range: 430,
    detail: 48,
    forest: 0.5,
  },
  high: {
    pixels: 1.55,
    aa: true,
    shadow: 2048,
    texture: 1024,
    range: 660,
    detail: 88,
    forest: 0.8,
  },
  ultra: {
    pixels: 2.25,
    aa: true,
    shadow: 4096,
    texture: 1024,
    range: 900,
    detail: 145,
    forest: 1,
  },
};
export const sections = [
  [0, "Urnersee", "Altdorf"],
  [860, "Vallée de la Reuss", "Göschenen"],
  [1850, "Saint-Gothard", "Airolo"],
  [2900, "Léventine", "Bellinzone"],
  [3940, "Lac de Lugano", "Lugano"],
];
export const section = (s) => sections.filter((a) => a[0] <= s).at(-1);
const bend = (s) =>
  52 * Math.sin(s / 193 + 0.42) +
  19 * Math.sin(s / 104 + 1.5) +
  9 * Math.sin(s / 82 - 0.5);
const height = (s) =>
  18 +
  6 * Math.cos(s / 244 + 0.4) +
  24 * smooth(810, 2010, s) -
  26 * smooth(2400, 3700, s) +
  2.4 * Math.cos(s / 105 + 0.68);
export function frame(s) {
  let x = bend(s),
    y = height(s),
    dx = bend(s + 0.5) - bend(s - 0.5),
    dy = height(s + 0.5) - height(s - 0.5),
    c = 1 / Math.hypot(1, dx);
  return {
    x,
    y,
    c,
    sn: dx * c,
    yaw: -Math.atan(dx),
    pitch: Math.atan(dy * c),
    point: (d, h = 0) => [x + c * d, y + h, -s + dx * c * d],
  };
}
export function simulation() {
  const seed = random(515),
    traffic = [];
  for (const [lane, speed, start] of [
    [2.95, 29, 53],
    [6.55, 21, 29],
    [-2.95, -32, 83],
    [-6.55, -25, 19],
  ]) {
    let previous = -1;
    for (let base = start - 3600, i = 0; base < 6100; base += 120, i++) {
      let at = base + (i % 3 === 0 ? 0 : seed() * 64 - 32);
      let model = Math.floor(seed() * 6);
      if (i === 30) model = lane > 5 ? 1 : lane < -5 ? 4 : lane > 0 ? 2 : 0;
      if (previous === model && i !== 30) model = (model + 2) % 6;
      previous = model;
      traffic.push({ lane, speed, at, s: at, model });
    }
  }
  traffic.reverse(); // Process the lead car first so a stopped player creates a queue.
  const car = { s: 0, x: 2.95, v: 32, side: 0, clock: 0, brake: false };
  function reset(s = 0) {
    Object.assign(car, {
      s: clamp(s, 0, length),
      x: 2.95,
      v: 32,
      side: 0,
      clock: 0,
      brake: false,
    });
    for (const a of traffic) {
      a.s = a.at;
      if (Math.abs(a.s - car.s) < 12 && a.lane === car.x) a.s += 24;
    }
  }
  function tick(dt, steer, power) {
    if (car.s >= length) return;
    car.clock += dt;
    car.v = clamp(
      car.v +
        dt *
          (power > 0
            ? 8.6 - 0.085 * car.v
            : power < 0
              ? -14
              : car.v > 32
                ? -1.5
                : 0),
      0,
      72,
    );
    car.brake = power < 0;
    const target = steer
      ? steer * 6.6
      : clamp(((car.x < 4.75 ? 2.95 : 6.55) - car.x) * 4, -3, 3);
    car.side = mix(
      car.side,
      clamp(target, -car.v * 0.45, car.v * 0.45),
      1 - Math.exp(-dt * 9),
    );
    let x = clamp(car.x + car.side * dt, 1.98, 7.72);
    let s = car.s + car.v * dt * frame(car.s).c;
    let ahead = Infinity,
      lane = 0;
    for (const a of traffic) {
      if (lane !== a.lane) {
        ahead = Infinity;
        lane = a.lane;
      }
      const before = a.s;
      a.s = Math.min(ahead - 7, a.s + a.speed * dt * frame(a.s).c);
      if (a.lane > 0 && before < car.s && Math.abs(car.x - a.lane) < 2.13)
        a.s = Math.min(a.s, car.s - 6.65);
      ahead = a.s;
      if (a.lane < 0 || Math.abs(a.s - s) > 7.8 || Math.abs(x - a.lane) > 2.13)
        continue;
      if (Math.abs(car.x - a.lane) > 2.13) {
        x = car.x;
        car.side = 0;
      } else if (before > car.s) {
        s = Math.min(s, a.s - 6.65);
        car.brake ||= car.v > a.speed + 0.6;
        car.v = Math.min(car.v, a.speed);
      } else a.s = Math.min(a.s, s - 6);
    }
    car.s = clamp(s, car.s, length);
    car.x = x;
    if (car.s === length) car.v = 0;
  }
  return {
    car,
    traffic,
    reset,
    step(dt, steer = 0, power = 0) {
      for (let left = dt; left > 1e-8; left -= 1 / 60)
        tick(Math.min(left, 1 / 60), steer, power);
    },
  };
}
