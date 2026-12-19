/* V9.1 · caméra de vol : arrière (défaut), latérale ou panoramique. Elle suit exactement la position de l'avion
 * (stable à ×5 et ×10) ; seuls ses angles et sa distance ont de l'inertie, amortie sur le temps réel. */
import { clamp, smooth } from './geo.mjs';

export const VIEWS = ['rear', 'side', 'pano'];

export function createFlightCamera(T, camera) {
  const off = new T.Vector3(),
    want = new T.Vector3(),
    look = new T.Vector3();
  let first = true,
    clockT = 0;
  const reduced = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
  return {
    /* p : position de l'avion (Vector3) ; span : envergure ; air : 0 au sol … 1 en croisière ;
     * view : angle choisi ; dt : temps réel écoulé (s) ; ground : altitude du sol sous la caméra. */
    update({ p, span, air, view, dt, aspect, short, waiting, ground = 2 }) {
      clockT += dt;
      const D = span * (short && waiting ? 4.7 : Math.max(2.28, 3.25 / aspect));
      // Lente respiration cinématique (±6° en lacet, ±4 % de distance), coupée si l'animation est réduite.
      const sway = reduced ? 0 : Math.sin(clockT * 0.11) * 0.1 * air,
        breathe = reduced ? 1 : 1 + 0.04 * Math.sin(clockT * 0.07);
      if (view === 'side') want.set(D * 1.25, D * (0.12 + 0.1 * air), -D * 0.05);
      else if (view === 'pano') want.set(D * (0.9 + sway), D * (0.55 + 0.5 * air), D * 2.1);
      else want.set(D * (0.19 + 0.3 * air + sway), D * (0.16 + 0.15 * air), D);
      want.multiplyScalar(breathe);
      if (first) off.copy(want);
      else off.lerp(want, 1 - Math.exp(-dt * 1.6));
      first = false;
      camera.position.copy(p).add(off);
      camera.position.y = Math.max(camera.position.y, ground + 2.5);
      // Regard légèrement en avant de l'avion pendant la croisière : plus de paysage, avion toujours visible.
      look.copy(p);
      look.z -= span * 0.6 * smooth(0.2, 1, air) * (view === 'pano' ? 3 : 1);
      look.y -= span * 0.25 * air * (view === 'pano' ? 2 : 1);
      camera.lookAt(look);
      return clamp(off.length() / D, 0, 4);
    },
    reset() {
      first = true;
    },
  };
}
