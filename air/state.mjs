import earth from './world-data.json' with { type: 'json' };
import flight from './flight.js';
export { flight };
export const cities = earth.map((x) => ({ ...x, iso: x.id, id: 'air-' + x.id }));
export const byId = new Map(cities.map((c) => [c.id, c]));
export const planes = ['Alizé', 'Boréal', 'Horizon', 'Atlas'];
const fold = (t) =>
  t
    .toLowerCase()
    .normalize('NFD')
    .replace(/\p{M}/gu, '')
    .replace(/œ/g, 'oe')
    .replace(/[^a-z0-9]/g, '');
export const search = (s, region = '') =>
  cities.filter(
    (x) => (!region || x.region === region) && fold(x.country + ' ' + x.city).includes(fold(s)),
  );
const distinct = (a) => [...new Set(Array.isArray(a) ? a.filter((id) => byId.has(id)) : [])];
export function read(raw) {
  if (raw && typeof raw === 'object' && raw.version !== undefined && raw.version !== 1) return null;
  const state = {
    ...raw,
    version: 1,
    current: byId.has(raw?.current) ? raw.current : 'air-FR',
    plane: planes.includes(raw?.plane) ? raw.plane : planes[0],
    visited: distinct(raw?.visited),
    cards: distinct(raw?.cards),
    km: Number.isSafeInteger(raw?.km) && raw.km >= 0 ? raw.km : 0,
    leg: null,
  };
  const l = raw?.leg;
  if (
    l &&
    l.from === state.current &&
    byId.has(l.to) &&
    l.from !== l.to &&
    typeof l.id === 'string' &&
    l.id.length > 0 &&
    l.id.length < 90 &&
    Number.isInteger(l.q) &&
    l.q >= 0 &&
    l.q <= 3 &&
    Number.isFinite(l.t) &&
    l.t >= l.q / 4 &&
    l.t <= (l.q + 1) / 4
  ) {
    const phase =
      l.t === (l.q + 1) / 4
        ? l.q < 3
          ? 'exercise'
          : 'landing'
        : l.t === 0 && l.phase === 'takeoff'
          ? 'takeoff'
          : 'flight';
    state.leg = { ...l, phase, elapsed: Math.min(4, Math.max(0, Number(l.elapsed) || 0)), game: 'route' };
  }
  return state;
}
export function begin(state, from, to) {
  if (!byId.has(from) || !byId.has(to) || from === to || state.leg) return false;
  state.current = from;
  state.leg = {
    id: Date.now().toString(36) + '-' + Math.random().toString(36).slice(2),
    from,
    to,
    phase: 'takeoff',
    elapsed: 0,
    t: 0,
    q: 0,
    game: 'route',
  };
  return true;
}
export function tick(l, seconds, dt, speed, skip, free) {
  if (l.phase === 'exercise' || l.phase === 'arrival') return;
  if (skip && free) {
    l.t = 1;
    l.phase = 'arrival';
    return;
  }
  if (l.phase === 'takeoff' || l.phase === 'landing') {
    l.elapsed = Math.min(4, l.elapsed + dt * speed);
    if (!skip && l.elapsed < 4) return;
    if (l.phase === 'landing') {
      l.phase = 'arrival';
      return;
    }
    l.phase = 'flight';
    l.elapsed = 0;
    if (!skip) return;
  }
  const next = flight.advance(l.t, skip ? seconds : dt, speed, seconds, free ? 3 : l.q);
  l.t = next.progress;
  l.phase = next.phase === 'arrival' ? (skip ? 'arrival' : 'landing') : next.phase;
}
export function validate(l) {
  if (l.phase !== 'exercise' || l.q >= 3) return false;
  l.q++;
  l.phase = 'flight';
  return true;
}
export function land(state, leg, free = false) {
  if (!leg || state.leg !== leg || leg.phase !== 'arrival' || (!free && leg.q !== 3)) return false;
  state.current = leg.to;
  state.km += flight.route(byId.get(leg.from), byId.get(leg.to)).km;
  for (const key of ['visited', 'cards']) if (!state[key].includes(leg.to)) state[key].push(leg.to);
  state.leg = null;
  return true;
}
