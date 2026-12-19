/* V9.1 · bandeau illustré des cartes postales : paysage régional générique (ciel, relief, eau, végétation,
 * silhouettes d'architecture du profil). Illustration d'ambiance, jamais un monument ni un fait culturel.
 * POSTCARD_ART : emplacement des illustrations validées à venir (Gemini ou autres), par code pays ; vide par défaut. */
import { profileOf } from './profiles.mjs';
import { dominant, land, rng, hash } from './geo.mjs';

export const POSTCARD_ART = Object.freeze({});
const css = (n, a = 1) => `rgba(${(n >> 16) & 255},${(n >> 8) & 255},${n & 255},${a})`;

function tree(c, kind, x, y, s) {
  c.fillStyle = kind === 'birch' ? '#e9e5dc' : '#5b4632';
  if (kind === 'palm') {
    c.strokeStyle = '#7d6648';
    c.lineWidth = 2 * s;
    c.beginPath();
    c.moveTo(x, y);
    c.quadraticCurveTo(x + 4 * s, y - 14 * s, x + 2 * s, y - 26 * s);
    c.stroke();
    c.fillStyle = '#2f6b35';
    for (let k = 0; k < 6; k++) {
      c.beginPath();
      c.ellipse(x + 2 * s + Math.cos(k) * 7 * s, y - 26 * s + Math.sin(k * 2) * 2 * s, 9 * s, 2.6 * s, k - 0.4, 0, 7);
      c.fill();
    }
    return;
  }
  c.fillRect(x - s, y - 8 * s, 2 * s, 8 * s);
  c.fillStyle = { conifer: '#2b4c30', pine: '#3b5c33', cypress: '#27452a', birch: '#7d9d4a', olive: '#7d8d60', acacia: '#5f7a38', shrub: '#7c8455' }[kind] || '#3f6b35';
  c.beginPath();
  if (kind === 'conifer' || kind === 'cypress') {
    const w = kind === 'cypress' ? 3 : 6;
    c.moveTo(x - w * s, y - 6 * s);
    c.lineTo(x, y - 26 * s);
    c.lineTo(x + w * s, y - 6 * s);
  } else if (kind === 'acacia' || kind === 'pine') c.ellipse(x, y - 11 * s, 11 * s, 3.5 * s, 0, 0, 7);
  else c.ellipse(x, y - 13 * s, 7 * s, 7 * s, 0, 0, 7);
  c.fill();
}

function building(c, style, P, x, y, s, r) {
  const p = P.palette;
  c.fillStyle = css(p.facade);
  const w = (16 + r() * 18) * s,
    h = (12 + r() * 16) * s;
  switch (style) {
    case 'glass':
      c.fillRect(x, y - h * 1.8, w, h * 1.8);
      c.fillStyle = 'rgba(70,110,140,0.55)';
      for (let k = 2; k < h * 1.8 - 2; k += 4 * s) c.fillRect(x + 2, y - h * 1.8 + k, w - 4, 2 * s);
      break;
    case 'timber':
    case 'pavilion':
      c.fillRect(x, y - h, w, h);
      c.fillStyle = css(p.roof);
      c.beginPath();
      c.moveTo(x - 4 * s, y - h);
      c.lineTo(x + w / 2, y - h - (style === 'pavilion' ? 14 : 9) * s);
      c.lineTo(x + w + 4 * s, y - h);
      c.fill();
      if (style === 'pavilion') {
        c.beginPath();
        c.moveTo(x + w * 0.2, y - h - 8 * s);
        c.lineTo(x + w / 2, y - h - 20 * s);
        c.lineTo(x + w * 0.8, y - h - 8 * s);
        c.fill();
      }
      break;
    case 'wave':
      c.fillRect(x, y - h, w, h);
      c.fillStyle = css(p.roof);
      c.beginPath();
      c.ellipse(x + w / 2, y - h, w * 0.62, 6 * s, 0, Math.PI, 0);
      c.fill();
      break;
    case 'canopy':
      c.fillRect(x, y - h, w, h);
      c.fillStyle = css(p.roof);
      c.beginPath();
      c.moveTo(x - 3 * s, y - h);
      c.lineTo(x + w / 2, y - h - 10 * s);
      c.lineTo(x + w + 3 * s, y - h);
      c.fill();
      break;
    default:
      // Terrasses et bâtiments bas : toits plats, ombre de débord.
      c.fillRect(x, y - h, w, h);
      c.fillStyle = css(p.roof);
      c.fillRect(x - 2 * s, y - h - 2 * s, w + 4 * s, 2.5 * s);
  }
  c.fillStyle = 'rgba(40,50,60,0.35)';
  for (let k = 0; k < 3; k++) c.fillRect(x + 3 * s + k * (w / 3), y - h * 0.55, 3 * s, 4 * s);
}

/* Dessine le bandeau (canvas 480 × 150) pour une destination. */
export function scenery(canvas, city) {
  if (!canvas) return;
  const c = canvas.getContext('2d'),
    W = canvas.width,
    H = canvas.height,
    P = profileOf(city.iso),
    r = rng(hash(city.id + ':carte'));
  const biome = dominant(city.lat, city.lon),
    coast = [-1.5, 1.5].some((d) => land(city.lat + d, city.lon) < 0.5 || land(city.lat, city.lon + d) < 0.5);
  // Ciel selon la latitude (plus pâle vers les pôles) et la lumière du profil.
  const g = c.createLinearGradient(0, 0, 0, H);
  const warm = P.light.warmth;
  g.addColorStop(0, Math.abs(city.lat) > 50 ? '#6f9fcf' : '#4f8fd8');
  g.addColorStop(0.7, css(P.light.haze));
  g.addColorStop(1, warm > 0.2 ? '#ffe0b0' : '#e8eef2');
  c.fillStyle = g;
  c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(255,246,220,0.9)';
  c.beginPath();
  c.arc(W * (0.7 + r() * 0.2), H * 0.22, 14, 0, 7);
  c.fill();
  // Relief lointain.
  const hills = ['alpine', 'plateau', 'snow'].includes(biome) ? 0.55 : P.relief;
  c.fillStyle = biome === 'snow' ? '#dfe6ee' : 'rgba(110,130,140,0.6)';
  c.beginPath();
  c.moveTo(0, H * 0.62);
  for (let x = 0; x <= W; x += 20) c.lineTo(x, H * (0.62 - hills * (0.2 + 0.25 * Math.abs(Math.sin(x * 0.013 + r() * 0.6)))));
  c.lineTo(W, H);
  c.lineTo(0, H);
  c.fill();
  // Sol régional et eau.
  const ground = biome === 'desert' ? P.ground.dry : biome === 'snow' ? 0xe8edf2 : P.ground.grass;
  c.fillStyle = css(ground);
  c.fillRect(0, H * 0.66, W, H);
  if (biome === 'rice') {
    c.fillStyle = 'rgba(140,190,190,0.55)';
    for (let k = 0; k < 6; k++) c.fillRect(0, H * (0.74 + k * 0.045), W, 2);
  }
  if (coast) {
    c.fillStyle = '#2f7ea0';
    c.fillRect(0, H * 0.66, W * 0.38, H * 0.12);
    c.fillStyle = 'rgba(255,255,255,0.4)';
    c.fillRect(0, H * 0.66, W * 0.38, 2);
  }
  // Silhouettes d'architecture du profil, puis végétation au premier plan.
  const s = H / 150;
  for (let k = 0; k < 7; k++) building(c, P.architecture, P, W * (0.42 + k * 0.08) + r() * 8, H * 0.7, s, r);
  for (let k = 0; k < 9; k++) tree(c, P.vegetation[k % P.vegetation.length], r() * W, H * (0.84 + r() * 0.14), s * (1 + r() * 0.4));
  c.fillStyle = 'rgba(255,255,255,0.82)';
  c.font = `600 ${Math.round(11 * s)}px sans-serif`;
  c.fillText('Paysage régional · illustration', 8, H - 6);
}
