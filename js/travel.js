/* Adaptateur visuel uniquement. Le jeu reste propriétaire du trajet et des validations. */
(() => {
  'use strict';
  let session;
  const canvas = document.getElementById('travel-canvas');
  function stop() {
    const old = session;
    session = null;
    window.ERM.TravelUI?.screen(null);
    if (old) old.controller.abort();
  }
  function fail(s, error) {
    if (s !== session) return;
    console.warn('Retour au parcours classique', error);
    const done = s.done;
    stop();
    session = { disabled: true, controller: new AbortController() };
    if (done) done();
  }
  function command(fn) {
    const s = session;
    if (!s?.world) return;
    try { fn(s.world); } catch (error) { fail(s, error); }
  }
  document.getElementById('travel-skip').onclick = () => command(w => w.skip());
  async function drive(route, vehicle, q, total, done) {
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
        if (q) {
          const restore = world.driveToCheckpoint(q / (total + 1));
          world.skip();
          await restore;
          if (signal.aborted) return;
        }
      }
      const w = s.world;
      w.setVehicle(vehicle.id || vehicle, vehicle.color);
      const motion = w.driveToCheckpoint((q + 1) / (total + 1));
      window.ERM.TravelUI?.track(w, signal);
      await motion;
      if (signal.aborted) return;
      if (q === total) await w.arrive();
    } catch (error) { return fail(s, error); }
    if (!signal.aborted) {
      s.done = null;
      done();
    }
  }
  window.ERM.Travel = {
    available: () => !!(window.TravelWorld && window.WebGL2RenderingContext && !session?.disabled),
    drive, stop,
    pause: () => command(w => w.pause()),
    resume: vehicle => command(w => { w.setVehicle(vehicle.id || vehicle, vehicle.color); w.resume(); })
  };
})();
