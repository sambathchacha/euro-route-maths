/* V9.1 · profil de vol en coordonnées de piste. Unité de scène ≈ 2 m. v : distance le long du trajet (vers l'avant),
 * u : écart latéral (à droite), h : hauteur. Tout dépend uniquement de l'état du vol (phase, elapsed, t) :
 * la reprise après rechargement, la pause et l'accélération retombent exactement au même endroit. */
import { clamp, smooth } from './geo.mjs';

export const RUNWAY = 1300; // longueur de piste (≈ 2,6 km)
export const ROLL = 340; // distance parcourue pendant la séquence de décollage
export const FINAL = 250; // distance parcourue pendant la séquence d'atterrissage

export function track(seconds, km) {
  // Vitesse visuelle moyenne de 200 unités/s à ×1 : le paysage défile sans donner l'impression d'une fusée.
  const Vtot = Math.max(3000, seconds * 200);
  const H = Math.min(1150, Math.max(420, Vtot * 0.1));
  const climb = clamp(4200 / Vtot, 0.08, 0.34);
  const alt = (x) => 40 + (H - 40) * smooth(0, climb, x) * (1 - smooth(1 - climb, 1, x));
  // Vitesse sol réduite près du sol : la distance parcourue est l'intégrale d'une vitesse qui suit l'altitude.
  const N = 512,
    cum = new Float32Array(N + 1);
  for (let i = 1; i <= N; i++) {
    const x = (i - 0.5) / N;
    cum[i] = cum[i - 1] + 0.32 + 0.68 * ((alt(x) - 40) / (H - 40));
  }
  const g = (t) => {
    const k = clamp(t) * N,
      i = Math.min(N - 1, Math.floor(k));
    return (cum[i] + (cum[i + 1] - cum[i]) * (k - i)) / cum[N];
  };
  const vEnd = ROLL + Vtot,
    arrThreshold = vEnd + 60;
  // Échelle géographique : le long du trajet, la distance réelle ; en travers, une échelle locale bornée.
  const along = km / Vtot,
    lateral = clamp(along * 0.45, 0.012, 0.22);
  const self = {
    Vtot,
    H,
    km,
    along,
    lateral,
    vEnd,
    dep: { threshold: 0 },
    arr: { threshold: arrThreshold },
    /* Fraction géographique (0 départ, 1 arrivée) d'une distance v. */
    s: (v) => clamp((v - ROLL) / Vtot),
    /* Hauteur de vol au droit de v (sert à dégager le relief sous la trajectoire). */
    altAt(v) {
      if (v < ROLL) return Math.max(0, ((v - 150) / 190) * 40);
      if (v > vEnd) return Math.max(0, 40 * (1 - (v - vEnd) / 140));
      return alt((v - ROLL) / Vtot);
    },
    /* Pose de l'avion pour un état de vol. */
    pose(l) {
      const p = clamp((l.phase === 'arrival' ? 4 : l.elapsed) / 4);
      if (l.phase === 'takeoff') {
        const v = 40 + 300 * p * p,
          lift = smooth(0.58, 1, p);
        return {
          v,
          h: 40 * lift * lift,
          pitch: 0.16 * smooth(0.5, 0.66, p) * (1 - 0.35 * smooth(0.85, 1, p)),
          gear: 1 - smooth(0.82, 1, p) * 0.4,
          speed: p,
          roll: 0,
          phase: p < 0.58 ? 'roll' : 'climb',
        };
      }
      if (l.phase === 'landing' || l.phase === 'arrival') {
        const touch = 0.55,
          q = clamp((p - touch) / (1 - touch));
        const v = vEnd + (p < touch ? (140 * p) / touch : 140 + 110 * (1 - (1 - q) ** 2));
        return {
          v,
          h: p < touch ? 40 * (1 - p / touch) ** 1.25 : 0,
          pitch: p < touch ? 0.05 + 0.04 * smooth(0.3, touch, p) : 0.09 * (1 - smooth(touch, touch + 0.12, p)),
          gear: 1,
          speed: 1 - q * 0.85,
          roll: 0,
          phase: p < touch ? 'final' : 'rollout',
        };
      }
      const t = clamp(l.t),
        x = g(t),
        v = ROLL + Vtot * x,
        h = alt(x),
        dh = (alt(Math.min(1, x + 0.002)) - alt(Math.max(0, x - 0.002))) / (0.004 * Vtot);
      return {
        v,
        h,
        pitch: clamp(dh * 0.9, -0.12, 0.16),
        // Train rentré en croisière, sorti à l'approche (dernière minute de vol).
        gear: smooth(1 - climb * 0.25, 1 - climb * 0.08, x) * 1 + (1 - smooth(0, climb * 0.1, x)) * 0.6,
        speed: 1,
        roll: 0,
        phase: x < climb * 0.9 ? 'climb' : x > 1 - climb * 0.9 ? 'descent' : 'cruise',
      };
    },
  };
  return self;
}
