import * as T from "three";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

/* Autocar longue distance (vert et orange, 3 essieux) — modèle 3D construit en volumes, livrée peinte sur des panneaux
 * propres à chaque côté pour que les textes ne soient jamais en miroir.
 * Repère : mètres, +Z vers l'arrière, avant en -Z, +X côté droit (côté porte), y vers le haut. */
export const COACH_HALF = 4.7;

const GREEN = "#73d700",
  GREEN_DARK = "#5aa800",
  GREEN_ROOF = "#86e01f",
  ORANGE = "#ff6900";

export function buildCoach(kit, root, color) {
  const { paint: bodyPaint, glass, black, chrome, led, plate, shade, mesh, basic, tex } = kit;
  const z = COACH_HALF;
  const W = 2.46, // largeur hors tout de la caisse
    X = W / 2;
  const front = -z,
    rear = z;
  // Essieux : 1 à l'avant, 2 rapprochés à l'arrière (porte-à-faux avant pour loger la porte devant la roue).
  const R = 0.5,
    ARCH = 0.62;
  const AXLES = [front + 2.05, rear - 2.35, rear - 1.2];
  const BOTTOM = 0.42,
    BELT = 1.12, // haut des passages de roue
    WIN_LO = 2.02,
    WIN_HI = 3.14,
    TOP = 3.45;

  const sideGlass = basic(
    0xffffff,
    tex(256, 64, (c, w, h) => {
      const g = c.createLinearGradient(0, 0, 0, h);
      g.addColorStop(0, "#2a3540");
      g.addColorStop(0.35, "#0d1319");
      g.addColorStop(1, "#06090c");
      c.fillStyle = g;
      c.fillRect(0, 0, w, h);
      c.fillStyle = "rgba(255,255,255,0.06)";
      for (let x = 20; x < w; x += 90) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x + 30, 0); c.lineTo(x + 10, h); c.lineTo(x - 20, h); c.closePath(); c.fill(); }
    }),
  );
  const paint = bodyPaint,
    roofPaint = color(0x86e01f),
    tinted = color(0x0c1218),
    rubber = color(0x111317),
    metal = color(0xc7ccd1),
    darkMetal = color(0x5d656d),
    orange = color(0xff6900),
    lamp = basic(0xf4f8ff),
    amberLamp = basic(0xffa21a);
  const piece = (m, x, y, zz, w, h, d, r = 0.04, parent = root) =>
    mesh(new RoundedBoxGeometry(w, h, d, 2, r), m, parent, x, y, zz);
  const plane = (m, x, y, zz, w, h, ry = 0) => {
    const o = mesh(new T.PlaneGeometry(w, h), m, root, x, y, zz);
    o.rotation.y = ry;
    return o;
  };
  const cyl = (m, x, y, zz, r, h, seg = 32) => {
    const o = mesh(new T.CylinderGeometry(r, r, h, seg), m, root, x, y, zz);
    o.rotation.z = Math.PI / 2;
    return o;
  };

  /* ---------- Caisse ---------- */
  // Partie haute, d'un seul tenant, aux angles bien arrondis.
  piece(paint, 0, (BELT + TOP) / 2, 0, W, TOP - BELT, 2 * z, 0.3);
  // Partie basse entre les passages de roue (soutes).
  const lowH = BELT - BOTTOM + 0.04,
    lowY = (BELT + BOTTOM) / 2 - 0.02;
  const gaps = [
    [front, AXLES[0] - ARCH],
    [AXLES[0] + ARCH, AXLES[1] - ARCH],
    [AXLES[2] + ARCH, rear],
  ];
  for (const [a, b] of gaps) piece(paint, 0, lowY, (a + b) / 2, W - 0.02, lowH, b - a, 0.12);
  // Fond des passages de roue et châssis (sombre).
  piece(black, 0, 0.78, 0, W - 0.3, 0.72, 2 * z - 0.4, 0.05);
  // Carénage de toit (climatisation), plus clair, et casquette avant.
  piece(roofPaint, 0, TOP + 0.1, 0.35, 2.04, 0.26, 2 * z - 2.2, 0.12);
  piece(roofPaint, 0, TOP - 0.02, front + 0.55, 2.2, 0.16, 0.9, 0.08);

  /* ---------- Livrée des flancs (une texture par côté, texte toujours à l'endroit) ---------- */
  const SZ = 4.45, // demi-longueur de la partie plate des flancs
    SIDE_LO = BOTTOM,
    SIDE_HI = WIN_LO,
    PXM = 1000 / (2 * SZ),
    CH = Math.round((SIDE_HI - SIDE_LO) * PXM);
  function sideTexture(frontOnRight, withDoor) {
    return tex(1000, CH, (c, w, h) => {
      // u = 0 → bord gauche de l'image. frontOnRight : l'avant du car est à droite de l'image.
      const u = (Z) => (frontOnRight ? (SZ - Z) : (Z + SZ)) * PXM;
      const v = (y) => (SIDE_HI - y) * PXM;
      c.fillStyle = GREEN;
      c.fillRect(0, 0, w, h);
      // Bas de caisse légèrement plus sombre.
      c.fillStyle = GREEN_DARK;
      c.fillRect(0, v(BOTTOM + 0.09), w, h);
      // Trappes de soute entre les essieux.
      c.strokeStyle = "rgba(20,60,0,0.55)";
      c.lineWidth = 3;
      const hatches = 3,
        a = AXLES[0] + ARCH + 0.25,
        b = AXLES[1] - ARCH - 0.25,
        step = (b - a) / hatches;
      for (let i = 0; i < hatches; i++) {
        const z0 = a + i * step + 0.06,
          z1 = a + (i + 1) * step - 0.06,
          x0 = Math.min(u(z0), u(z1));
        c.beginPath();
        c.roundRect(x0, v(1.32), Math.abs(u(z1) - u(z0)), v(BOTTOM + 0.14) - v(1.32), 10);
        c.stroke();
        c.fillStyle = "rgba(20,60,0,0.5)";
        c.fillRect(x0 + Math.abs(u(z1) - u(z0)) / 2 - 14, v(0.78), 28, 6);
      }
      // Orange : grand aplat incurvé à l'avant (sous la porte et le phare).
      c.fillStyle = ORANGE;
      c.beginPath();
      c.moveTo(u(front + 0.1), v(1.3));
      c.quadraticCurveTo(u(front + 1.3), v(1.05), u(AXLES[0] - ARCH - 0.05), v(0.5));
      c.lineTo(u(AXLES[0] - ARCH - 0.05), v(BOTTOM));
      c.lineTo(u(front + 0.1), v(BOTTOM));
      c.closePath();
      c.fill();
      // Orange : deux grandes flèches inclinées au-dessus des roues arrière, pointées vers le bas.
      const arrow = (zc, s) => {
        const p = (dz, y) => [u(zc + dz), v(y)];
        const pts = [p(-0.6 * s, 2.0), p(-0.05 * s, 2.0), p(0.42 * s, 1.3), p(0.66 * s, 1.5), p(0.7 * s, 0.84), p(0.04 * s, 0.9), p(0.22 * s, 1.1), p(-0.28 * s, 1.72)];
        c.beginPath();
        pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
        c.closePath();
        c.fill();
      };
      arrow(AXLES[1] - 0.15, -1);
      arrow(AXLES[1] + 0.75, -1);
      // Liseré blanc qui remonte de la roue avant vers la ceinture de caisse.
      c.strokeStyle = "#ffffff";
      c.lineWidth = 6;
      c.beginPath();
      c.moveTo(u(AXLES[0] + ARCH + 0.35), v(BOTTOM + 0.12));
      c.quadraticCurveTo(u(AXLES[0] + 0.1), v(1.62), u(front + 1.42), v(1.96));
      c.stroke();
      // Porte avant (côté droit seulement) : devant la roue avant, intégrée à la caisse.
      if (withDoor) {
        const d0 = front + 0.32,
          d1 = front + 1.27,
          x0 = Math.min(u(d0), u(d1)),
          dw = Math.abs(u(d1) - u(d0));
        c.fillStyle = GREEN;
        c.fillRect(x0, v(1.45), dw, v(BOTTOM + 0.12) - v(1.45));
        c.fillStyle = ORANGE;
        c.beginPath();
        c.moveTo(x0, v(BOTTOM + 0.12));
        c.lineTo(x0 + dw, v(BOTTOM + 0.12));
        c.lineTo(x0 + dw, v(0.8));
        c.quadraticCurveTo(x0 + dw * 0.5, v(0.92), x0, v(1.22));
        c.closePath();
        c.fill();
        c.strokeStyle = "rgba(10,25,0,0.8)";
        c.lineWidth = 4;
        c.strokeRect(x0, 2, dw, v(BOTTOM + 0.12) - 2);
        c.beginPath();
        c.moveTo(x0 + dw / 2, 2);
        c.lineTo(x0 + dw / 2, v(BOTTOM + 0.12));
        c.stroke();
      }
      // Nom de la compagnie, en blanc, sous les vitres, au milieu avant.
      c.fillStyle = "#ffffff";
      c.font = "900 92px Arial, Helvetica, sans-serif";
      c.textBaseline = "alphabetic";
      c.textAlign = "center";
      c.fillText("FLIXBUS", u(-0.65), v(1.36), 440);
      // Passages de roue : découpés (transparents) pour laisser voir les roues.
      c.globalCompositeOperation = "destination-out";
      for (const az of AXLES) {
        c.beginPath();
        c.arc(u(az), v(R), ARCH * PXM, 0, Math.PI * 2);
        c.fill();
      }
      if (AXLES[2] - AXLES[1] < 2 * ARCH + 0.4) c.fillRect(u(AXLES[1]) < u(AXLES[2]) ? u(AXLES[1]) : u(AXLES[2]), v(R), Math.abs(u(AXLES[2]) - u(AXLES[1])), h);
      c.globalCompositeOperation = "source-over";
    });
  }
  const livery = (frontOnRight, withDoor) => {
    const m = basic(0xffffff, sideTexture(frontOnRight, withDoor));
    m.transparent = false;
    m.alphaTest = 0.5;
    return m;
  };
  const sideH = SIDE_HI - SIDE_LO,
    sideY = (SIDE_HI + SIDE_LO) / 2;
  // Côté droit (+X, côté porte) : l'avant est à droite de qui regarde ce flanc.
  plane(livery(true, true), X + 0.012, sideY, 0, 2 * SZ, sideH, Math.PI / 2);
  // Côté gauche (-X) : l'avant est à gauche de qui regarde ce flanc.
  plane(livery(false, false), -X - 0.012, sideY, 0, 2 * SZ, sideH, -Math.PI / 2);

  /* ---------- Vitres latérales noires continues ---------- */
  for (const d of [-1, 1]) {
    const x = d * (X + 0.014);
    plane(sideGlass, x, (WIN_LO + WIN_HI) / 2, 0.02, 2 * SZ - 0.12, WIN_HI - WIN_LO, (d * Math.PI) / 2);
    // Fin joint chromé sous les vitres.
    piece(metal, d * (X + 0.012), WIN_LO - 0.015, 0.02, 0.012, 0.03, 2 * SZ - 0.12, 0.005);
  }
  // Partie vitrée de la porte (côté droit), jusqu'à mi-hauteur.
  plane(tinted, X + 0.016, (1.45 + WIN_LO) / 2, front + 0.795, 0.9, WIN_LO - 1.45, Math.PI / 2);

  /* ---------- Face avant : pare-brise panoramique, girouette, phares intégrés ---------- */
  const NOSE = front - 0.012;
  const ws = plane(glass, 0, 2.38, NOSE - 0.05, W - 0.16, 1.66, Math.PI);
  ws.rotation.x = 0.05; // légèrement incliné vers l'arrière (le haut recule)
  piece(black, 0, 1.53, NOSE + 0.01, W - 0.1, 0.06, 0.06, 0.02); // joint bas du pare-brise
  // Girouette « PARIS » en orange, en haut du pare-brise.
  const board = basic(
    0xffffff,
    tex(512, 96, (c) => {
      c.fillStyle = "#06090d";
      c.fillRect(0, 0, 512, 96);
      c.fillStyle = "#ff8a1c";
      c.font = "bold 70px 'Courier New', monospace";
      c.textAlign = "center";
      c.fillText("PARIS", 256, 74, 480);
    }),
  );
  plane(board, 0, 3.04, NOSE - 0.075, 1.25, 0.24, Math.PI);
  // Bas de face : texture peinte (vert, orange aux coins, nom) vue de face, texte à l'endroit.
  const face = basic(
    0xffffff,
    tex(512, 256, (c, w, h) => {
      c.fillStyle = GREEN;
      c.fillRect(0, 0, w, h);
      c.fillStyle = ORANGE;
      for (const s of [0, 1]) {
        c.beginPath();
        const x0 = s ? w : 0,
          k = s ? -1 : 1;
        c.moveTo(x0, h * 0.25);
        c.quadraticCurveTo(x0 + k * w * 0.08, h * 0.8, x0 + k * w * 0.26, h);
        c.lineTo(x0, h);
        c.closePath();
        c.fill();
      }
      c.fillStyle = "#ffffff";
      c.font = "900 54px Arial, Helvetica, sans-serif";
      c.textAlign = "center";
      c.fillText("FLIXBUS", w / 2, h * 0.3, 300);
      // Entrée d'air basse, discrète (pas de calandre de camion).
      c.fillStyle = "#141a20";
      c.beginPath();
      c.roundRect(w * 0.3, h * 0.6, w * 0.4, h * 0.16, 14);
      c.fill();
      c.fillStyle = "#2b333b";
      for (let i = 0; i < 3; i++) c.fillRect(w * 0.32, h * (0.63 + i * 0.04), w * 0.36, 4);
    }),
  );
  plane(face, 0, (1.5 + BOTTOM) / 2, NOSE, W - 0.22, 1.5 - BOTTOM, Math.PI);
  // Phares modernes intégrés (bloc sombre effilé + bande de LED) et clignotants.
  for (const d of [-1, 1]) {
    piece(black, d * 0.86, 0.93, NOSE - 0.02, 0.56, 0.2, 0.06, 0.07);
    piece(lamp, d * 0.88, 0.95, NOSE - 0.05, 0.42, 0.07, 0.02, 0.02);
    piece(lamp, d * 0.7, 0.9, NOSE - 0.05, 0.12, 0.09, 0.02, 0.03);
    piece(amberLamp, d * 1.07, 0.92, NOSE - 0.05, 0.08, 0.12, 0.02, 0.02);
  }
  // Pare-chocs avant et plaque.
  piece(black, 0, 0.52, NOSE - 0.03, W - 0.12, 0.2, 0.1, 0.06);
  mesh(new T.PlaneGeometry(0.6, 0.13), plate, root, 0, 0.66, NOSE - 0.04).rotation.y = Math.PI;

  /* ---------- Grands rétroviseurs verts « en antennes », qui descendent devant le pare-brise ---------- */
  for (const d of [-1, 1]) {
    const curve = new T.CatmullRomCurve3([
      new T.Vector3(d * (X - 0.05), 3.08, front + 0.25),
      new T.Vector3(d * (X + 0.14), 3.2, front - 0.12),
      new T.Vector3(d * (X + 0.2), 3.02, front - 0.42),
      new T.Vector3(d * (X + 0.2), 2.78, front - 0.5),
    ]);
    mesh(new T.TubeGeometry(curve, 24, 0.045, 10, false), roofPaint, root);
    piece(roofPaint, d * (X + 0.2), 2.52, front - 0.5, 0.2, 0.52, 0.16, 0.07);
    piece(black, d * (X + 0.2), 2.52, front - 0.585, 0.16, 0.44, 0.012, 0.02);
  }

  /* ---------- Arrière ---------- */
  const back = basic(
    0xffffff,
    tex(512, 512, (c, w, h) => {
      c.fillStyle = GREEN;
      c.fillRect(0, 0, w, h);
      c.fillStyle = "#0c1218"; // lunette arrière
      c.beginPath();
      c.roundRect(w * 0.08, h * 0.06, w * 0.84, h * 0.3, 24);
      c.fill();
      c.fillStyle = ORANGE;
      c.beginPath();
      c.moveTo(0, h * 0.62);
      c.quadraticCurveTo(w * 0.5, h * 0.78, w, h * 0.62);
      c.lineTo(w, h);
      c.lineTo(0, h);
      c.closePath();
      c.fill();
      c.fillStyle = "#ffffff";
      c.font = "900 64px Arial, Helvetica, sans-serif";
      c.textAlign = "center";
      c.fillText("FLIXBUS", w / 2, h * 0.52, 340);
      c.fillStyle = "#1d252d"; // grille du moteur
      for (let i = 0; i < 6; i++) c.fillRect(w * 0.22, h * (0.8 + i * 0.025), w * 0.56, 5);
    }),
  );
  plane(back, 0, (TOP - 0.1 + BOTTOM) / 2, rear + 0.012, W - 0.24, TOP - 0.1 - BOTTOM, 0);
  for (const d of [-1, 1]) {
    piece(led, d * 1.0, 1.25, rear + 0.03, 0.16, 0.62, 0.05, 0.04);
    piece(amberLamp, d * 1.0, 0.86, rear + 0.03, 0.14, 0.12, 0.04, 0.03);
  }
  piece(black, 0, 0.5, rear + 0.04, W - 0.12, 0.18, 0.1, 0.06);
  mesh(new T.PlaneGeometry(0.6, 0.13), plate, root, 0, 0.66, rear + 0.1);

  /* ---------- Roues : pneus, jantes métal, moyeux ---------- */
  for (const az of AXLES)
    for (const d of [-1, 1]) {
      const x = d * (X - 0.17);
      cyl(rubber, x, R, az, R, 0.34, 40);
      cyl(metal, d * (X - 0.002), R, az, R * 0.66, 0.02, 40); // disque de jante
      cyl(darkMetal, d * (X + 0.004), R, az, R * 0.24, 0.02, 24); // moyeu
      for (let j = 0; j < 10; j++) {
        const a = (j * Math.PI) / 5;
        cyl(darkMetal, d * (X + 0.003), R + Math.cos(a) * R * 0.45, az + Math.sin(a) * R * 0.45, 0.04, 0.02, 12);
      }
      cyl(chrome, d * (X + 0.006), R, az, 0.06, 0.02, 16);
    }

  // Ombre portée.
  mesh(new T.PlaneGeometry(3.4, 2 * z + 1.2), shade, root, 0, 0.02, 0).rotation.x = -Math.PI / 2;
  return { half: z };
}
