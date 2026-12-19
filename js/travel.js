/* Adaptateur visuel uniquement. Le jeu reste propriétaire du trajet et des validations. */
(() => {
  'use strict';
  let session;
  const canvas = document.getElementById('travel-canvas');
  function stop() {
    const old = session;
    old?.flush?.();
    session = null;
    window.ERM.TravelUI?.screen(null);
    if (old) old.controller.abort();
  }
  function fail(s, error) {
    if (s !== session) return;
    console.warn('Retour au parcours classique', error);
    const done = s.done;
    const pumping = document.body?.classList?.contains?.('refilling');
    const preview = pumping && document.getElementById('travel-tank').value;
    stop();
    session = { disabled: true, controller: new AbortController() };
    if (done) done();
    else if (pumping) window.ERM.TravelUI?.refilling(true, preview);
  }
  function command(fn) {
    const s = session;
    if (!s?.world) return;
    try { fn(s.world); } catch (error) { fail(s, error); }
  }
  window.addEventListener?.('pagehide', () => session?.flush?.());
  document.addEventListener?.('visibilitychange', () => { if (document.hidden) session?.flush?.(); });
  document.getElementById('travel-skip').onclick = () => command(w => w.skip());
  // V7.4.1 · changement de qualité graphique en plein trajet : le monde est recréé au même point
  // (véhicule, carburant, allure, pause) ; la conduite en cours reprend sur le nouveau monde.
  // Pendant l’arrivée, le choix est seulement mémorisé pour le trajet suivant.
  function mount(s) {
    // Three.js réutilise le contexte du canvas entre deux mondes.
    // Le chargement de textures 3D exige les valeurs initiales WebGL.
    const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
    if (!gl || gl.isContextLost()) throw Error('WebGL 2 indisponible');
    gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
    gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
    const world = TravelWorld.createTravelWorld(canvas);
    // Ne pas conserver une fermeture vers chaque ancien monde jusqu'à la fin du trajet.
    s.world = world;
    world.startJourney(s.route);
    return world;
  }
  function regraphics() {
    const s = session, old = s?.world;
    if (!old || s.swapping) return false;
    const snap = old.snapshot();
    if (!['driving', 'paused', 'stopped', 'ready'].includes(snap.state)) return false;
    s.swapping = true;
    s.paused = snap.state === 'paused';
    try {
      old.dispose();
      const w = mount(s);
      s.prepare?.(w);
      if (s.pace) w.setPace(s.pace);
      const leg = s.leg, progress = snap.progress;
      const restore = progress > 0 ? w.driveToCheckpoint(Math.min(1, progress)) : null;
      if (restore) w.skip();
      s.motion = (async () => {
        await restore;
        if (s.world !== w || !leg || leg.target <= progress + 1e-9 || snap.state === 'stopped' || snap.state === 'ready') return;
        const left = Math.max(0.05, (leg.target - progress) / Math.max(1e-6, leg.target - leg.start));
        const motion = w.driveToCheckpoint(leg.target, Math.max(1, leg.seconds * left));
        // Reprise demandée pendant la restauration : ne pas remettre en pause.
        if (s.paused) w.pause();
        return motion;
      })();
      return true;
    } catch (error) { fail(s, error); return false; }
    finally { s.swapping = false; }
  }
  const activeProfile = () => session?.world?.snapshot?.().v7?.profile ?? null;
  const progress = () => session?.world?.snapshot?.().progress ?? null;
  async function drive(route, vehicle, q, total, done, plan, save, seconds) {
    const s = session ||= { controller: new AbortController() };
    const { signal } = s.controller;
    s.done = done;
    try {
      if (!s.world) {
        s.route = route;
        signal.addEventListener('abort', () => s.world?.dispose(), { once: true });
        mount(s);
        canvas.addEventListener('webglcontextlost', e => {
          e.preventDefault();
          fail(s, 'WebGL');
        }, { signal });
      }
      let w = s.world;
      s.equipped = vehicle.id;
      const start = plan ? plan.position : q / (total + 1);
      const target = plan ? plan.target : (q + 1) / (total + 1);
      s.vehicle = vehicle;
      s.prepare = x => {
        x.setVehicle(s.vehicle.id || s.vehicle, s.vehicle.color);
        if (plan) x.bindFuel(p => plan.sample(p).fuel);
        if (plan && (plan.stop || start === plan.bay)) x.serviceAt(plan.bay);
      };
      s.prepare(w);
      if (start > 0 && w.snapshot().progress + 1e-8 < start) {
        const restore = w.driveToCheckpoint(start);
        w.skip();
        await restore;
        if (signal.aborted) return;
      }
      if (target > start) {
        // Balade libre (V6.5.3) : durée du trajet entier fournie par l’appelant.
        const legSeconds = seconds || Math.max(2, 10 * (target - start) * (total + 1));
        s.leg = { start: w.snapshot?.().progress ?? start, target, seconds: legSeconds };
        let motion = w.driveToCheckpoint(target, legSeconds);
        if (plan) s.flush = () => { plan.commit(s.world.snapshot().progress); save(); };
        window.ERM.TravelUI?.track(w, signal, plan);
        for (;;) {
          await motion;
          if (signal.aborted) return;
          if (s.world === w) break;
          // Monde recréé (changement de qualité graphique) : suivre la fin de l’étape sur le nouveau.
          w = s.world;
          motion = s.motion;
          window.ERM.TravelUI?.track(w, signal, plan);
        }
        s.leg = null;
        s.flush = null;
        if (signal.aborted) return;
      }
      if (target === 1) await s.world.arrive();
    } catch (error) { return fail(s, error); }
    if (!signal.aborted) {
      s.flush = null;
      s.done = null;
      done();
    }
  }
  window.ERM.Travel = {
    available: () => !!(window.TravelWorld && window.WebGL2RenderingContext && !session?.disabled),
    drive, stop,
    changed: id => !!session?.flush && session.equipped !== id,
    showFuel: value => command(w => w.bindFuel(() => value)),
    pause: () => command(w => { if (session) session.paused = true; w.pause(); }),
    pace: value => command(w => { w.setPace(value); if (session) session.pace = value; }),
    resume: vehicle => command(w => { if (session) { session.vehicle = vehicle; session.paused = false; } w.setVehicle(vehicle.id || vehicle, vehicle.color); w.resume(); }),
    regraphics, activeProfile, progress
  };
})();
