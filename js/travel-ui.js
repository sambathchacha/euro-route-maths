/* Affichage seul. Aucune lecture des réponses ou de la sauvegarde. */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const full = byId('travel-full');
  const root = document.documentElement;
  let active = false;
  function syncFull() {
    const expanded = !!document.fullscreenElement;
    full.hidden = !active || !document.fullscreenEnabled;
    full.title = expanded ? 'Quitter le plein écran' : 'Plein écran';
    full.setAttribute('aria-label', full.title);
    full.querySelector('path').setAttribute('d', expanded
      ? 'M9 3V9H3 M15 3V9H21 M3 15H9V21 M21 15H15V21'
      : 'M3 9V3H9 M15 3H21V9 M21 15V21H15 M9 21H3V15');
  }
  document.addEventListener('fullscreenchange', syncFull);
  full.onclick = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen();
      else await root.requestFullscreen();
    } catch { full.title = 'Plein écran indisponible dans ce navigateur'; }
  };
  const meter = byId('travel-tank').parentElement;
  const warning = byId('fuel-warning');
  function gauge(value, preview = false) {
    byId('travel-tank').value = value;
    byId('travel-percent').textContent = Math.floor(value + 1e-7) + ' %';
    meter.classList.toggle('low', value < 25);
    warning.hidden = value >= 25 || preview;
  }
  function refilling(on, fuel) {
    document.body.classList.toggle('refilling', on);
    if (on) {
      byId('screen-game').prepend(meter);
      meter.hidden = false;
      gauge(fuel, true);
    } else if (meter.parentElement !== byId('screen-drive')) {
      byId('screen-drive').append(meter);
    }
  }
  function screen(name) {
    if (name !== 'game') refilling(false);
    if (active && name !== 'game' && name !== 'drive' && document.fullscreenElement === root) {
      document.exitFullscreen().catch(() => {});
    }
    if (name !== 'game') active = name === 'drive';
    const stopped = active && name === 'game';
    document.body.classList.toggle('immersive', active);
    document.body.classList.toggle('at-stop', stopped);
    byId('screen-drive').hidden = !active;
    byId('travel-skip').hidden = stopped;
    if (stopped) byId('screen-game').scrollTop = 0;
    syncFull();
  }
  function track(world, signal, plan) {
    // Une lecture par dixième de seconde suffit pour les instruments.
    const local = world.snapshot().map === 'alsace';
    byId('travel-skip').firstChild.nodeValue = local ? 'Passer le trajet ' : 'Passer la conduite ';
    byId('travel-tank').parentElement.hidden = local;
    let last = -Infinity, sound;
    const silence = () => sound?.stop();
    signal.addEventListener('abort', silence, { once: true });
    function frame(time) {
      if (signal.aborted) return;
      if (time - last >= 100) {
        last = time;
        const snap = world.snapshot();
        const { state } = snap;
        const { progress, remainingKm, fuel } = plan ? plan.sample(snap.progress) : snap;
        try {
          if (!sound && !ERM.Sound.isMuted()) sound = ERM.Sound.ambience();
          sound?.update(snap);
        } catch { /* L’audio est facultatif. */ }
        byId('travel-progress').value = progress;
        byId('travel-km').textContent = !local ? remainingKm + ' km' :
          snap.remainingMeters < 1000 ? snap.remainingMeters + ' m' :
          (Math.ceil(snap.remainingMeters / 100) / 10).toLocaleString('fr-FR') + ' km';
        if (plan && !document.body.classList.contains('refilling')) gauge(fuel);
        if (state !== 'driving' && state !== 'paused') {
          signal.removeEventListener('abort', silence);
          silence();
          return;
        }
      }
      requestAnimationFrame(frame);
    }
    frame(performance.now());
  }
  window.ERM.TravelUI = { screen, track, gauge, refilling };
})();
