/* V7.7 · séquence d'arrivée (4 à 6 s) : la voiture ralentit et se range dans la baie, la caméra s'élève et pivote vers
 * le point de vue de la composition, le nom de la ville s'affiche dans l'interface (pas de panneau dans le décor),
 * courte célébration. Passable à tout moment (bouton, Échap, Entrée, Espace, ou le bouton « Passer » du jeu).
 * Les fonctions de pose sont pures (testées sous Node) ; l'incrustation n'existe que dans un navigateur. */
import { drawFlag } from "../biomes/flags.mjs";

export const DURATION = 5; // secondes
const clamp = (x) => Math.max(0, Math.min(1, x));
const smooth = (x) => (x = clamp(x)) * x * (3 - 2 * x);

/* Pose de la voiture à l'instant t (0..1) : avance (m), part du déplacement latéral vers la baie (0..1), et dérivée
 * latérale par mètre (pour orienter les roues). Avancée lissée : la voiture repart doucement puis freine jusqu'à l'arrêt. */
export function arrivalPose(scene, t) {
  const g = smooth(t / 0.56);
  const lat = (x) => smooth((x - 0.12) / 0.72);
  const ahead = scene.bay.a * g;
  const e = 0.01, slope = (lat(g + e) - lat(g - e)) / (2 * e * Math.max(1e-6, scene.bay.a));
  return { ahead, side: lat(g), slope, moving: t < 0.56 };
}

/* Mélange caméra : 0 = caméra de poursuite, 1 = plan large tourné vers le point de vue. Arc latéral au milieu. */
export function arrivalCamera(t) {
  const p = smooth((t - 0.06) / 0.8);
  return { p, arc: Math.sin(p * Math.PI) };
}

/* Incrustation dans le conteneur du canevas : nom français, nom local, drapeau, confettis brefs, bouton « Passer ». */
export function arrivalOverlay(canvas, { name, local, flag }, onSkip) {
  if (typeof document === "undefined" || !canvas?.parentElement) return { remove() {} };
  const still = matchMedia?.("(prefers-reduced-motion: reduce)")?.matches;
  const root = document.createElement("div");
  root.className = "tw-arrival";
  root.setAttribute("role", "status");
  root.setAttribute("aria-live", "polite");
  root.style.cssText = `position:${getComputedStyle(canvas).position === "fixed" ? "fixed" : "absolute"};left:${canvas.offsetLeft}px;top:${canvas.offsetTop}px;width:${canvas.offsetWidth}px;height:${canvas.offsetHeight}px;pointer-events:none;overflow:hidden;z-index:${(parseInt(getComputedStyle(canvas).zIndex) || 0) + 1};font-family:system-ui,sans-serif`;
  // Animations déclarées une fois dans <head> (hors de la zone lue par les lecteurs d'écran).
  const style = document.getElementById("tw-arrival-style") || document.head.appendChild(document.createElement("style"));
  style.id = "tw-arrival-style";
  style.textContent = `@keyframes twArrIn{from{opacity:0;transform:translate(-50%,14px)}to{opacity:1;transform:translate(-50%,0)}}
@keyframes twArrFall{0%{opacity:0;transform:translateY(-10px) rotate(0)}12%{opacity:1}100%{opacity:0;transform:translateY(46vh) rotate(540deg)}}`;
  const card = document.createElement("div");
  card.style.cssText = `position:absolute;left:50%;top:12%;transform:translate(-50%,0);display:flex;align-items:center;gap:14px;padding:12px 22px;border-radius:16px;background:rgba(15,40,60,.78);color:#fff;box-shadow:0 6px 24px rgba(0,0,0,.25);opacity:0;animation:twArrIn .6s ease-out ${still ? 0.2 : 1.7}s forwards`;
  if (flag) {
    const c = document.createElement("canvas");
    c.width = 72;
    c.height = 48;
    c.style.cssText = "width:54px;height:36px;border-radius:4px;box-shadow:0 0 0 2px rgba(255,255,255,.7)";
    try {
      drawFlag(c.getContext("2d"), flag, 72, 48);
      card.append(c);
    } catch {
      /* drapeau inconnu : nom seul */
    }
  }
  const text = document.createElement("div");
  const hello = document.createElement("div");
  hello.textContent = "Bienvenue à";
  hello.style.cssText = "font-size:15px;opacity:.85";
  const big = document.createElement("div");
  big.textContent = name + "\u00a0!";
  big.style.cssText = "font-size:clamp(26px,4.4vw,44px);font-weight:800;line-height:1.05";
  text.append(hello, big);
  if (local && local !== name) {
    const sub = document.createElement("div");
    sub.textContent = local;
    sub.lang = "";
    sub.style.cssText = "font-size:16px;opacity:.85;font-style:italic";
    text.append(sub);
  }
  card.append(text);
  root.append(card);
  if (!still) {
    const tones = ["#ffd166", "#ef476f", "#06d6a0", "#118ab2", "#ffffff", "#f78c6b"];
    for (let i = 0; i < 26; i++) {
      const bit = document.createElement("i");
      bit.style.cssText = `position:absolute;top:4%;left:${8 + ((i * 37) % 84)}%;width:8px;height:12px;border-radius:2px;background:${tones[i % tones.length]};opacity:0;animation:twArrFall ${1.8 + (i % 5) * 0.25}s ease-in ${2 + (i % 7) * 0.12}s forwards`;
      root.append(bit);
    }
  }
  const skip = document.createElement("button");
  skip.type = "button";
  skip.textContent = "Passer ⏭";
  skip.setAttribute("aria-label", "Passer l'animation d'arrivée");
  skip.style.cssText = "position:absolute;right:14px;bottom:14px;min-width:56px;min-height:48px;padding:8px 16px;border:2px solid #fff;border-radius:12px;background:rgba(0,85,164,.9);color:#fff;font-size:17px;font-weight:700;cursor:pointer;pointer-events:auto";
  skip.onclick = () => onSkip?.();
  root.append(skip);
  const keys = (e) => {
    if (["Escape", "Enter", " "].includes(e.key)) {
      e.preventDefault();
      onSkip?.();
    }
  };
  document.addEventListener("keydown", keys);
  canvas.parentElement.append(root);
  return {
    remove() {
      document.removeEventListener("keydown", keys);
      root.remove();
    },
  };
}
