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
  async function drive(route, vehicle, q, total, done, plan, save, seconds) {
    const s = session ||= { controller: new AbortController() };
    const { signal } = s.controller;
    s.done = done;
    try {
      if (!s.world) {
        // Three.js réutilise le contexte du canvas entre deux trajets.
        // Le chargement de textures 3D exige les valeurs initiales WebGL.
        const gl = canvas.getContext('webgl2', { antialias: true, alpha: false });
        if (!gl || gl.isContextLost()) throw Error('WebGL 2 indisponible');
        gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, false);
        gl.pixelStorei(gl.UNPACK_PREMULTIPLY_ALPHA_WEBGL, false);
        const world = s.world = TravelWorld.createTravelWorld(canvas);
        signal.addEventListener('abort', () => world.dispose(), { once: true });
        canvas.addEventListener('webglcontextlost', e => {
          e.preventDefault();
          fail(s, 'WebGL');
        }, { signal });
        world.startJourney(route);
      }
      const w = s.world;
      s.equipped = vehicle.id;
      const start = plan ? plan.position : q / (total + 1);
      const target = plan ? plan.target : (q + 1) / (total + 1);
      w.setVehicle(vehicle.id || vehicle, vehicle.color);
      if (plan) w.bindFuel(p => plan.sample(p).fuel);
      if (plan && (plan.stop || start === plan.bay)) w.serviceAt(plan.bay);
      if (start > 0 && w.snapshot().progress + 1e-8 < start) {
        const restore = w.driveToCheckpoint(start);
        w.skip();
        await restore;
        if (signal.aborted) return;
      }
      if (target > start) {
        // Balade libre (V6.5.3) : durée du trajet entier fournie par l’appelant.
        const motion = w.driveToCheckpoint(target, seconds || Math.max(2, 10 * (target - start) * (total + 1)));
        if (plan) s.flush = () => { plan.commit(w.snapshot().progress); save(); };
        window.ERM.TravelUI?.track(w, signal, plan);
        await motion;
        s.flush = null;
        if (signal.aborted) return;
      }
      if (target === 1) await w.arrive();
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
    pause: () => command(w => w.pause()),
    pace: value => command(w => w.setPace(value)),
    resume: vehicle => command(w => { w.setVehicle(vehicle.id || vehicle, vehicle.color); w.resume(); })
  };
})();
