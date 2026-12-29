/* Réservoir commun au voyageur. Les distances du jeu sont compressées, les litres
   de la pompe sont rapportés à la capacité de l'exercice. Aucun tirage pédagogique. */
(() => {
  const reserve = 15;
  const rates = {
    citadine: 1, course: 1.24, police: 1.08, pompiers: 1.36, depanneuse: 1.19,
    bus: 1.28, citerne: 1.38, poidslourd: 1.42, ambulance: 1.17, taxi: 1.04,
    campingcar: 1.21, quatrequatre: 1.16, tracteur: 1.32, livraison: 1.13,
    chasseneige: 1.4, porsche: .8
  };
  const clean = n => Number.isFinite(n) ? Math.min(100, Math.max(reserve, n)) : 100;
  // Coût de départ sur les petits trajets, puis coût kilométrique. Le plafond
  // garantit qu'un ravitaillement de 7 L sur 20 suffit pour finir le tronçon.
  function cost(km, id) {
    const raw = (26 + .30 * km) * (rates[id] || 1);
    // Amortir les longues distances sans effacer les écarts entre véhicules.
    return raw <= 85 ? raw : 85 + 43 * (raw - 85) / (raw - 85 + 43);
  }
  function plan(state, leg, km, vehicle, count) {
    const start = leg.q / count, end = (leg.q + 1) / count;
    const saved = leg.motion;
    const valid = saved && saved.q === leg.q && Number.isFinite(saved.position) &&
      saved.position >= start && saved.position <= end &&
      Number.isFinite(saved.distance) && saved.distance >= start && saved.distance <= end;
    const position = valid ? saved.position : start;
    const distance = valid ? saved.distance : start;
    const fuel = clean(state.fuel);
    const rate = cost(km, vehicle);
    const bay = (leg.q + .64) / count;
    const waiting = valid && saved.waiting === true && position === bay && fuel === reserve;
    const stop = waiting || (position < bay && fuel - rate * (end - distance) <= reserve);
    const target = stop ? bay : end;
    const destination = waiting ? distance : stop ? Math.min(end, distance + (fuel - reserve) / rate) : end;
    let last = position;
    function sample(progress) {
      const t = target === position ? 1 : Math.max(0, Math.min(1, (progress - position) / (target - position)));
      const travelled = t === 1 ? destination : distance + t * (destination - distance);
      return {
        fuel: clean(fuel - (travelled - distance) * rate),
        progress: travelled,
        remainingKm: Math.ceil(km * (1 - travelled))
      };
    }
    function commit(progress) {
      if (progress < last || state.leg !== leg) return;
      last = Math.min(progress, target);
      const value = sample(last);
      state.fuel = stop && last === target ? reserve : value.fuel;
      leg.motion = {q: leg.q, position: last, distance: value.progress, waiting: stop && last === target};
    }
    return { position, target, stop, bay, sample, commit };
  }
  // seq est local au document. Le niveau du problème est fictif, seul le delta est transféré.
  function receiver(state, creative, display) {
    let last = 0;
    return ev => {
      const {seq, capacity, litres, before, after, added, consumed} = ev;
      if (ev.creative !== creative() || !Number.isSafeInteger(seq) || seq <= last ||
          ![20, 50, 100].includes(capacity) || ![before, after, litres, added, consumed].every(Number.isFinite) ||
          Math.min(before, after) < 0 || Math.max(before, after) > capacity ||
          after - before !== litres || added !== Math.max(0, litres) || consumed !== Math.max(0, -litres)) return;
      last = seq;
      const s = state();
      s.fuel = clean(s.fuel + 100 * litres / capacity);
      display(s.fuel);
    };
  }
  window.ERM.Fuel = { reserve, clean, cost, plan, receiver };
})();
