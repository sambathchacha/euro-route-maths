/* V9.1 · textures procédurales (canvas), aucune ressource réseau. Toutes sont générées une fois par scène. */
import { rng, fbm } from './geo.mjs';

export function paint(w, h, fn) {
  const img = document.createElement('canvas');
  img.width = w;
  img.height = h;
  fn(img.getContext('2d'), w, h);
  return img;
}
const hex = (n) => '#' + n.toString(16).padStart(6, '0');
function grain(c, w, h, amount, seed) {
  const d = c.getImageData(0, 0, w, h),
    r = rng(seed);
  for (let i = 0; i < d.data.length; i += 4) {
    const k = (r() - 0.5) * amount;
    d.data[i] += k;
    d.data[i + 1] += k;
    d.data[i + 2] += k;
  }
  c.putImageData(d, 0, 0);
}
function noiseFill(c, w, h, scale, lo, hi, seed, tint = [1, 1, 1]) {
  const d = c.createImageData(w, h),
    o = seed * 97;
  for (let y = 0; y < h; y++)
    for (let x = 0; x < w; x++) {
      // Bruit périodique : on mélange les quatre coins pour que la texture se répète sans couture.
      const fx = x / w,
        fy = y / h,
        n =
          fbm(x / scale + o, y / scale) * (1 - fx) * (1 - fy) +
          fbm((x - w) / scale + o, y / scale) * fx * (1 - fy) +
          fbm(x / scale + o, (y - h) / scale) * (1 - fx) * fy +
          fbm((x - w) / scale + o, (y - h) / scale) * fx * fy;
      const v = lo + (hi - lo) * n,
        i = 4 * (x + y * w);
      d.data[i] = v * tint[0];
      d.data[i + 1] = v * tint[1];
      d.data[i + 2] = v * tint[2];
      d.data[i + 3] = 255;
    }
  c.putImageData(d, 0, 0);
}
/* Parcellaire : champs rectangulaires de cultures variées, haies et chemins. Couleurs presque neutres,
 * multipliées ensuite par la teinte du biome (vert tempéré, jaune sec…). */
export function fields(size = 512) {
  return paint(size, size, (c, w, h) => {
    const r = rng(0.31),
      crops = ['#b9c27a', '#9fb46a', '#d6c98a', '#8fa35c', '#c7b37a', '#a7b878', '#e0d49a', '#87995a', '#b0a56f'];
    c.fillStyle = '#9eaa6c';
    c.fillRect(0, 0, w, h);
    const cut = (x, y, cw, ch, depth) => {
      if (depth > 4 || cw * ch < (w * h) / 220) {
        c.fillStyle = crops[Math.floor(r() * crops.length)];
        c.fillRect(x + 1, y + 1, cw - 2, ch - 2);
        // Sillons parallèles à un côté.
        c.strokeStyle = 'rgba(60,50,30,0.13)';
        c.lineWidth = 1;
        const along = r() < 0.5;
        for (let k = 3; k < (along ? cw : ch); k += 4) {
          c.beginPath();
          if (along) c.moveTo(x + k, y + 1), c.lineTo(x + k, y + ch - 1);
          else c.moveTo(x + 1, y + k), c.lineTo(x + cw - 1, y + k);
          c.stroke();
        }
        return;
      }
      if (cw > ch ? r() < 0.8 : r() < 0.2) {
        const a = cw * (0.3 + r() * 0.4);
        cut(x, y, a, ch, depth + 1);
        cut(x + a, y, cw - a, ch, depth + 1);
      } else {
        const a = ch * (0.3 + r() * 0.4);
        cut(x, y, cw, a, depth + 1);
        cut(x, y + a, cw, ch - a, depth + 1);
      }
    };
    for (let i = 0; i < 4; i++) for (let j = 0; j < 4; j++) cut((i * w) / 4, (j * h) / 4, w / 4, h / 4, 0);
    // Haies sombres et chemins clairs sur les limites de quart.
    c.strokeStyle = 'rgba(45,70,35,0.55)';
    c.lineWidth = 2;
    for (let i = 0; i <= 4; i++) {
      c.beginPath();
      c.moveTo((i * w) / 4, 0);
      c.lineTo((i * w) / 4, h);
      c.moveTo(0, (i * h) / 4);
      c.lineTo(w, (i * h) / 4);
      c.stroke();
    }
    c.strokeStyle = 'rgba(214,205,180,0.9)';
    c.lineWidth = 2.2;
    c.beginPath();
    c.moveTo(0, h * 0.5);
    c.bezierCurveTo(w * 0.3, h * 0.42, w * 0.7, h * 0.6, w, h * 0.5);
    c.moveTo(w * 0.25, 0);
    c.bezierCurveTo(w * 0.2, h * 0.4, w * 0.32, h * 0.7, w * 0.25, h);
    c.stroke();
    // Bosquets.
    for (let k = 0; k < 14; k++) {
      c.fillStyle = 'rgba(52,78,40,0.85)';
      const x = r() * w,
        y = r() * h;
      for (let j = 0; j < 7; j++) {
        c.beginPath();
        c.arc(x + (r() - 0.5) * 14, y + (r() - 0.5) * 10, 2 + r() * 4, 0, 7);
        c.fill();
      }
    }
    // Hameaux : quelques toits.
    for (let k = 0; k < 6; k++) {
      const x = r() * w,
        y = r() * h;
      for (let j = 0; j < 6; j++) {
        c.fillStyle = r() < 0.5 ? '#a8593e' : '#cfc9bd';
        c.fillRect(x + (r() - 0.5) * 18, y + (r() - 0.5) * 18, 3 + r() * 2, 3 + r() * 2);
      }
    }
    grain(c, w, h, 14, 3);
  });
}
/* Canopée : houppiers ronds ombrés. */
export function canopy(size = 512) {
  return paint(size, size, (c, w, h) => {
    noiseFill(c, w, h, 22, 70, 120, 2, [0.62, 0.9, 0.55]);
    const r = rng(0.77);
    for (let k = 0; k < (w * h) / 60; k++) {
      const x = r() * w,
        y = r() * h,
        s = 2 + r() * 4.5,
        g = c.createRadialGradient(x - s * 0.3, y - s * 0.3, 0.5, x, y, s);
      const l = 0.7 + r() * 0.5;
      g.addColorStop(0, `rgb(${120 * l},${160 * l},${95 * l})`);
      g.addColorStop(1, `rgba(${30 * l},${55 * l},${30 * l},0.9)`);
      c.fillStyle = g;
      for (const dx of [-w, 0, w])
        for (const dy of [-h, 0, h]) {
          if (x + dx < -s || x + dx > w + s || y + dy < -s || y + dy > h + s) continue;
          c.beginPath();
          c.arc(x + dx, y + dy, s, 0, 7);
          c.fill();
        }
    }
  });
}
/* Roche et sable : strates, ravines et dunes douces. */
export function rock(size = 512) {
  return paint(size, size, (c, w, h) => {
    noiseFill(c, w, h, 40, 120, 210, 5);
    const r = rng(0.12);
    c.globalAlpha = 0.18;
    for (let k = 0; k < 60; k++) {
      c.strokeStyle = r() < 0.5 ? '#3b3430' : '#fff4e0';
      c.lineWidth = 1 + r() * 2;
      const y = r() * h;
      c.beginPath();
      c.moveTo(0, y);
      for (let x = 0; x <= w; x += 32) c.lineTo(x, y + Math.sin(x / 40 + k) * 6 + (r() - 0.5) * 4);
      c.stroke();
    }
    c.globalAlpha = 1;
    grain(c, w, h, 18, 9);
  });
}
/* Ville vue du ciel : îlots, rues, toits et parcs. Le canal alpha porte les fenêtres éclairées la nuit. */
export function urban(size = 512) {
  return paint(size, size, (c, w, h) => {
    const r = rng(0.58);
    c.fillStyle = '#6f6d69';
    c.fillRect(0, 0, w, h);
    const step = w / 16;
    for (let i = 0; i < 16; i++)
      for (let j = 0; j < 16; j++) {
        const x = i * step + 2,
          y = j * step + 2,
          s = step - 4;
        if (r() < 0.08) {
          c.fillStyle = '#5f7f4a';
          c.fillRect(x, y, s, s);
          continue;
        }
        for (let k = 0; k < 4; k++) {
          const l = 110 + r() * 110;
          c.fillStyle = r() < 0.3 ? `rgb(${l * 0.95},${l * 0.6},${l * 0.48})` : `rgb(${l},${l},${l * 0.97})`;
          const bx = x + (k % 2) * (s / 2),
            by = y + Math.floor(k / 2) * (s / 2);
          c.fillRect(bx + 1, by + 1, s / 2 - 2, s / 2 - 2);
        }
      }
    grain(c, w, h, 12, 4);
  });
}
/* Lumières nocturnes de la ville (texture additive séparée). */
export function lights(size = 256) {
  return paint(size, size, (c, w, h) => {
    c.fillStyle = '#000';
    c.fillRect(0, 0, w, h);
    const r = rng(0.44);
    // Grappes de lumières le long de rues irrégulières, pas une grille.
    for (let k = 0; k < 40; k++) {
      let x = r() * w,
        y = r() * h,
        a = r() * 6.3;
      for (let j = 0; j < 40; j++) {
        a += (r() - 0.5) * 0.6;
        x = (x + Math.cos(a) * 3 + w) % w;
        y = (y + Math.sin(a) * 3 + h) % h;
        c.globalAlpha = 0.45 + r() * 0.55;
        c.fillStyle = r() < 0.75 ? '#ffc874' : '#eaf2ff';
        c.fillRect(x, y, 1.3, 1.3);
      }
    }
    c.globalAlpha = 1;
  });
}
/* Rizières : casiers inondés, diguettes claires, reflets du ciel. */
export function paddies(size = 512) {
  return paint(size, size, (c, w, h) => {
    const r = rng(0.91);
    c.fillStyle = '#cdbf8e';
    c.fillRect(0, 0, w, h);
    const rows = 14;
    for (let j = 0; j < rows; j++) {
      let x = 0;
      const y = (j * h) / rows;
      while (x < w) {
        const cw = 18 + r() * 40,
          wet = r();
        c.fillStyle =
          wet < 0.35 ? '#7fa7a6' : wet < 0.55 ? '#9cbf86' : wet < 0.85 ? '#7caa52' : '#c4b96f';
        c.fillRect(x + 1.5, y + 1.5, Math.min(cw, w - x) - 3, h / rows - 3);
        x += cw;
      }
    }
    grain(c, w, h, 10, 7);
  });
}
/* Neige et glace. */
export function snow(size = 256) {
  return paint(size, size, (c, w, h) => noiseFill(c, w, h, 30, 205, 250, 8, [0.97, 0.985, 1]));
}
/* Grand bruit doux pour casser la répétition (canal unique, utilisé en multiplication). */
export function macro(size = 256) {
  return paint(size, size, (c, w, h) => noiseFill(c, w, h, 48, 60, 255, 11));
}
/* Nuage : champ de densité cuit, éclairé par le haut (repris de la V9.0, quatre formes). */
export function puff(random, variant = 0) {
  return paint(512, 256, (c) => {
    const grid = Float32Array.from({ length: 65536 }, random);
    const lerp = (a, b, t) => a + (b - a) * t * t * (3 - 2 * t);
    function noise(x, y) {
      const a = Math.floor(x),
        b = Math.floor(y),
        t = x - a;
      const at = (u, v) => grid[(u & 255) + 256 * (v & 255)];
      return lerp(lerp(at(a, b), at(a + 1, b), t), lerp(at(a, b + 1), at(a + 1, b + 1), t), y - b);
    }
    const shapes = [
      [[110, 155, 57], [172, 136, 68], [238, 128, 95], [305, 148, 62], [372, 158, 50], [272, 171, 68]],
      [[90, 170, 40], [150, 150, 60], [230, 110, 80], [300, 120, 75], [380, 150, 55], [440, 175, 35]],
      [[180, 150, 70], [256, 100, 92], [330, 150, 70], [256, 170, 60]],
      [[60, 185, 30], [140, 175, 45], [230, 165, 52], [320, 170, 48], [410, 182, 34]],
    ][variant % 4];
    const field = new Float32Array(512 * 256),
      img = c.createImageData(512, 256);
    for (let y = 0; y < 256; y++)
      for (let x = 0; x < 512; x++) {
        let f = -1000;
        for (const [u, v, r] of shapes) f = Math.max(f, r - Math.sqrt((x - u) ** 2 + 1.4 * (y - v) ** 2));
        let d = 0;
        for (let k = 64; k >= 1; k /= 2) d += (noise(x / k, y / k) - 0.5) * k ** 0.78;
        field[x + y * 512] = Math.min(f, 205 - y) + d * 2.35;
      }
    const cl = (x) => Math.min(1, Math.max(0, x));
    for (let i = 0; i < field.length; i++) {
      const v = field[i],
        top = field[i - 512 * 14 + 12] || 0,
        high = field[i - 512 * 36 + 25] || 0;
      const a = cl(0.78 + (v - top) / 90 - high / 140);
      img.data[4 * i] = 139 + 116 * a;
      img.data[4 * i + 1] = 158 + 97 * a;
      img.data[4 * i + 2] = 190 + 65 * a;
      img.data[4 * i + 3] = 255 * cl((v + 10) / 24) * cl((256 - (i >> 9)) / 25);
    }
    c.putImageData(img, 0, 0);
  });
}
export { hex };
