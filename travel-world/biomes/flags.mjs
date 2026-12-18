/* V7.5 · drapeaux simplifiés des parvis d'arrivée, dessinés dans un canvas (aucune image, aucun blason).
 * spec = COUNTRIES[code].flag : bandes verticales (v) ou horizontales (h), croix nordique, croix suisse, Tchéquie,
 * Grèce, Royaume-Uni. Proportion 3:2 (canvas w × h). */
export function drawFlag(ctx, spec, w, h) {
  const [a, b, c] = spec.colors;
  const fill = (color, x, y, ww, hh) => {
    ctx.fillStyle = color;
    ctx.fillRect(x, y, ww, hh);
  };
  switch (spec.kind) {
    case "v":
      spec.colors.forEach((col, i) => fill(col, (i * w) / spec.colors.length, 0, w / spec.colors.length + 1, h));
      return;
    case "h":
      spec.colors.forEach((col, i) => fill(col, 0, (i * h) / spec.colors.length, w, h / spec.colors.length + 1));
      return;
    case "cross": {
      // Croix nordique décalée vers la hampe ; troisième couleur = croix intérieure (Norvège).
      fill(a, 0, 0, w, h);
      const x = w * 0.31, t = h * (c ? 0.25 : 0.2);
      fill(b, x, 0, t, h);
      fill(b, 0, (h - t) / 2, w, t);
      if (c) {
        const i = t * 0.5;
        fill(c, x + (t - i) / 2, 0, i, h);
        fill(c, 0, (h - i) / 2, w, i);
      }
      return;
    }
    case "swiss":
      fill(a, 0, 0, w, h);
      fill(b, w / 2 - h * 0.1, h * 0.2, h * 0.2, h * 0.6);
      fill(b, w / 2 - h * 0.3, h * 0.4, h * 0.6, h * 0.2);
      return;
    case "cz":
      fill(a, 0, 0, w, h / 2);
      fill(b, 0, h / 2, w, h / 2);
      ctx.fillStyle = c;
      ctx.beginPath();
      ctx.moveTo(0, 0);
      ctx.lineTo(w / 2, h / 2);
      ctx.lineTo(0, h);
      ctx.fill();
      return;
    case "gr": {
      for (let i = 0; i < 9; i++) fill(i % 2 ? b : a, 0, (i * h) / 9, w, h / 9 + 1);
      const s = (5 * h) / 9;
      fill(a, 0, 0, s, s);
      fill(b, s * 0.4, 0, s * 0.2, s);
      fill(b, 0, s * 0.4, s, s * 0.2);
      return;
    }
    case "uk": {
      fill(a, 0, 0, w, h);
      ctx.lineCap = "butt";
      for (const [col, lw] of [[b, h * 0.2], [c, h * 0.07]]) {
        ctx.strokeStyle = col;
        ctx.lineWidth = lw;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.lineTo(w, h);
        ctx.moveTo(w, 0);
        ctx.lineTo(0, h);
        ctx.stroke();
      }
      fill(b, w / 2 - h / 6, 0, h / 3, h);
      fill(b, 0, h / 3, w, h / 3);
      fill(c, w / 2 - h / 10, 0, h / 5, h);
      fill(c, 0, h * 0.4, w, h / 5);
      return;
    }
    default:
      fill(a || "#ffffff", 0, 0, w, h);
  }
}
