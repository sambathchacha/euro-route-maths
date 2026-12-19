import contours from './contours.json' with { type: 'json' };
import { cities } from './state.mjs';
const wrap = (x) => x - 360 * Math.round(x / 360),
  clamp = (x, a, b) => Math.max(a, Math.min(x, b));
function poly(c, rings, proj) {
  c.beginPath();
  for (const ring of rings) {
    ring.forEach((p, i) => c[i ? 'lineTo' : 'moveTo'](...proj(...p)));
    c.closePath();
  }
  c.fill('evenodd');
  c.stroke();
}
export function earth() {
  const img = document.createElement('canvas'),
    s = 7;
  img.width = 360 * s;
  img.height = 180 * s;
  const c = img.getContext('2d');
  function gradient(colors) {
    const g = c.createLinearGradient(0, 0, 0, img.height);
    colors.split(' ').forEach((col, i, list) => g.addColorStop(i / (list.length - 1), '#' + col));
    return g;
  }
  c.fillStyle = gradient('16578d 187fbb 22aec9 168bbe 11538a');
  c.fillRect(0, 0, img.width, img.height);
  c.fillStyle = gradient(
    'ebf3e7 9fc2ad 6ba075 a6ba68 edc586 94b65b 509962 b8ba6e 88b479 719f85 cbddd6 eef4e9',
  );
  c.strokeStyle = '#fffee5ae';
  c.lineWidth = 1.35;
  for (const [, polys] of contours)
    for (const rings of polys) poly(c, rings, (x, y) => [(x + 180) * s, (90 - y) * s]);
  let seed = 5;
  const noise = document.createElement('canvas');
  for (const w of [48, 180, 630, 2520]) {
    noise.width = w;
    noise.height = w / 2;
    const n = noise.getContext('2d'),
      d = n.createImageData(w, w / 2);
    for (let i = 0; i < d.data.length; i += 4) {
      const v = (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 16777216;
      d.data[i] = d.data[i + 1] = d.data[i + 2] = v;
      d.data[i + 3] = 255;
    }
    n.putImageData(d, 0, 0);
    c.globalCompositeOperation = 'overlay';
    c.globalAlpha = 0.13;
    c.drawImage(noise, 0, 0, img.width, img.height);
  }
  c.globalCompositeOperation = 'source-over';
  c.globalAlpha = 0.13;
  c.strokeStyle = '#defeff';
  for (let i = 0; i < 360; i += 15) {
    c.strokeRect(i * s, 0, 0, img.height);
    c.strokeRect(0, i * s, img.width, 0);
  }
  return img;
}
export function chart(canvas, img, a, b, path, fraction, pick) {
  const c = canvas.getContext('2d'),
    events = new AbortController(),
    pointers = new Map();
  const on = (k, f) => canvas.addEventListener(k, f, { signal: events.signal, passive: false });
  const xs = [a.lon];
  for (const p of path.points.slice(1)) xs.push(xs.at(-1) + wrap(p.lon - xs.at(-1)));
  const west = Math.min(...xs),
    east = Math.max(...xs),
    ys = path.points.map((p) => p.lat),
    south = Math.min(...ys),
    north = Math.max(...ys);
  let lon, lat, s, w, h, X, Y, groups, drag;
  const px = (x) => X + (x - lon) * s,
    py = (y) => Y + (lat - y) * s;
  function fit() {
    w = canvas.clientWidth;
    h = canvas.clientHeight;
    const d = Math.min(2, devicePixelRatio);
    canvas.width = w * d;
    canvas.height = h * d;
    c.setTransform(d, 0, 0, d, 0, 0);
    X = w / 2;
    Y = h / 2 + (w < 600 ? 18 : 0);
    lon = (west + east) / 2;
    lat = (north + south) / 2;
    s = Math.min(
      Math.max(w / 146, h / 110),
      Math.max(1, w - Math.min(w * 0.37, 210)) / Math.max(0.01, east - west),
      (h * 0.63) / Math.max(0.01, north - south),
    );
    draw();
  }
  function draw() {
    if (!w || !h) return;
    lat = clamp(lat, -Math.max(0, 90 - Y / s), Math.max(0, 90 - Y / s));
    c.fillStyle = '#175789';
    c.fillRect(0, 0, w, h);
    for (let i = Math.floor((lon - X / s + 180) / 360); px(360 * i - 180) < w; i++)
      c.drawImage(img, px(360 * i - 180), py(90), 360 * s + 0.5, 180 * s);
    c.textAlign = 'center';
    c.textBaseline = 'middle';
    c.font = 'bold 12px system-ui';
    groups = [];
    for (const p of cities) {
      if (p === a || p === b) continue;
      const x = X + wrap(p.lon - lon) * s,
        y = py(p.lat);
      if (
        x < 0 ||
        x > w ||
        y < 0 ||
        y > h ||
        [a, b].some((q) => Math.hypot(wrap(q.lon - p.lon) * s, (q.lat - p.lat) * s) < 33)
      )
        continue;
      let near = groups.find((g) => Math.hypot(g.x - x, g.y - y) < 30);
      if (near) near.list.push(p);
      else groups.push({ x, y, list: [p] });
    }
    function dot(x, y, r, col, border = '#fff', line = 1.5) {
      c.fillStyle = col;
      c.strokeStyle = border;
      c.lineWidth = line;
      c.beginPath();
      c.arc(x, y, r, 0, 7);
      c.fill();
      c.stroke();
    }
    for (const { x, y, list } of groups) {
      dot(x, y, list.length > 1 ? 12 : 4, '#084170ca', '#f5ffffda');
      if (list.length > 1) {
        c.fillStyle = 'white';
        c.fillText(list.length, x, y);
      }
    }
    const shift = Math.round((lon - (east + west) / 2) / 360) * 360;
    c.lineCap = c.lineJoin = 'round';
    let prev = xs[0] + shift;
    for (const part of path.parts) {
      c.beginPath();
      for (const p of part) {
        prev += wrap(p.lon - prev);
        c.lineTo(px(prev), py(p.lat));
      }
      c.strokeStyle = '#623f1dc9';
      c.lineWidth = 7;
      c.stroke();
      c.strokeStyle = '#ffd350';
      c.lineWidth = 4;
      c.stroke();
    }
    const index = Math.min(xs.length - 2, Math.floor((fraction ?? 0.54) * (xs.length - 1)));
    const pos = (i) => [px(xs[i] + shift), py(path.points[i].lat)];
    const [x, y] = pos(index),
      [u, v] = pos(index + 1);
    c.save();
    c.translate(x, y);
    c.rotate(Math.atan2(v - y, u - x));
    c.shadowColor = '#103249';
    c.shadowBlur = 6;
    c.shadowOffsetY = 3;
    c.fillStyle = 'white';
    c.fill(
      new Path2D(
        'M21 0Q20 3 12 3L6 3L-5 19H-9L-4 3L-13 2L-17 8H-20L-18 0L-20 -8H-17L-13 -2L-4 -3L-9 -19H-5L6 -3L12 -3Q20 -3 21 0',
      ),
    );
    c.restore();
    [a, b].forEach((p, i) => {
      let [x, y] = pos(i ? xs.length - 1 : 0);
      if (x < 0 || x > w || y < 0 || y > h) return;
      if (Math.hypot((east - west) * s, (north - south) * s) < 45) x += i ? 24 : -24;
      const color = i ? '#ffd24a' : '#38ead6';
      dot(x, y, 10, color, '#09294c', 3);
      dot(x, y, 3, '#09294c', color);
      c.font = '800 16px system-ui';
      const width = Math.min(w * 0.66, c.measureText(p.city).width + 26),
        cx = clamp(x, width / 2 + 4, w - width / 2 - 4),
        cy = clamp(y + (i ? 39 : -39), 22, h - 22);
      c.fillStyle = '#09294cef';
      c.strokeStyle = color;
      c.lineWidth = 2;
      c.beginPath();
      c.roundRect(cx - width / 2, cy - 18, width, 36, 14);
      c.fill();
      c.stroke();
      c.fillStyle = '#fff';
      c.fillText(p.city, cx, cy, width - 18);
    });
  }
  function zoom(f, x = X, y = Y) {
    const next = clamp(s * f, Math.max(w / 360, h / 180), 640);
    lon += (x - X) * (1 / s - 1 / next);
    lat -= (y - Y) * (1 / s - 1 / next);
    s = next;
    draw();
  }
  on('wheel', (e) => {
    e.preventDefault();
    zoom(e.deltaY < 0 ? 1.3 : 1 / 1.3, e.offsetX, e.offsetY);
  });
  const span = () => {
    const [a, b] = pointers.values();
    return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  };
  on('pointerdown', (e) => {
    canvas.setPointerCapture(e.pointerId);
    pointers.set(e.pointerId, { x: e.offsetX, y: e.offsetY });
    drag = pointers.size > 1 ? 20 : 0;
  });
  on('pointermove', (e) => {
    const p = pointers.get(e.pointerId);
    if (!p) return;
    const before = span(),
      dx = e.offsetX - p.x,
      dy = e.offsetY - p.y;
    drag += Math.hypot(dx, dy);
    p.x = e.offsetX;
    p.y = e.offsetY;
    if (before) zoom(span() / before);
    else {
      lon -= dx / s;
      lat += dy / s;
      draw();
    }
  });
  on('pointercancel', (e) => pointers.delete(e.pointerId));
  on('pointerup', (e) => {
    pointers.delete(e.pointerId);
    if (drag > 7) return;
    const hit = groups.find((g) => Math.hypot(g.x - e.offsetX, g.y - e.offsetY) < 17);
    if (hit) pick(hit.list);
  });
  const obs = new ResizeObserver(fit);
  obs.observe(canvas);
  fit();
  return {
    zoom,
    fit,
    dispose() {
      obs.disconnect();
      events.abort();
    },
  };
}
export function stamp(canvas, city) {
  const ctx = canvas.getContext('2d'),
    polys = contours.find((x) => x[0] === city.iso)?.[1];
  const coords = polys?.flat(2) ?? [],
    xs = coords.map((p) => wrap(p[0] - city.lon)),
    ys = coords.map((p) => p[1] - city.lat);
  const scale = 92 / Math.max(0.01, ...xs.map(Math.abs), ...ys.map(Math.abs));
  const proj = (x, y) => [120 + wrap(x - city.lon) * scale, 120 - (y - city.lat) * scale];
  ctx.fillStyle = '#c9e6de';
  ctx.strokeStyle = '#20777c';
  ctx.lineWidth = 4;
  ctx.beginPath();
  ctx.arc(120, 120, 112, 0, 7);
  ctx.fill();
  ctx.stroke();
  ctx.clip();
  ctx.fillStyle = '#338e89';
  ctx.lineWidth = 1;
  if (polys) for (const rings of polys) poly(ctx, rings, proj);
  else
    for (const [, land] of contours)
      for (const rings of land)
        poly(ctx, rings, (x, y) => [120 + (x - city.lon) * 2.5, 120 - (y - city.lat) * 2.5]);
  ctx.beginPath();
  ctx.arc(120, 120, 10, 0, 7);
  ctx.fillStyle = '#f36938';
  ctx.strokeStyle = 'white';
  ctx.lineWidth = 4;
  ctx.fill();
  ctx.stroke();
}
