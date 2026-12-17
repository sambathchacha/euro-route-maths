/* Euro-Route Maths — application principale.
 * Règles : .claude/skills/pedagogie-ce1-tdah (3 questions par étape, pas de chrono,
 * erreur = aide sans pénalité) et .claude/skills/game-feel-vehicules (signalétique, sons). */
(function () {
  'use strict';
  const { BONUS, MAPS, MOUNTS, BORDER_NAMES, EU, VEHICLES, FLAGS, SPEED } = ERM.Data;
  const MathGen = ERM.Math;
  const Sound = ERM.Sound;
  const Progress = ERM.Progress;
  const Arith = ERM.Arith;
  const Problems = ERM.Problems;
  const Formats = ERM.Formats;

  const QUESTIONS_PER_LEG = 3;
  const STARS_PER_CITY = 2;
  const STORE_KEY = 'euroRouteMaths.v1';
  const SKILLS_BACKUP_KEY = 'euroRouteMaths.skillsBackup';

  /* ================= Mode Histoire : chapitres =================
   * Les étoiles ne se dépensent jamais : chaque chapitre s'ouvre quand le total d'étoiles atteint son seuil.
   * Chapitres 1 et 2 sur la carte de l'Alsace (le 1 limité aux quartiers de Strasbourg), 3 = France, 4 = Europe. */
  const CHAPTERS = [null,
    { n: 1, map: 'alsace', mount: 'walk', zone: 'sxb', start: 'sxb-centre', icon: '🚶', title: 'À pied dans Strasbourg', unlock: 0 },
    { n: 2, map: 'alsace', mount: 'bike', start: 'sxb-centre', icon: '🚲', title: 'À vélo en Alsace', unlock: 15, reward: 'le Vélo' },
    { n: 3, map: 'france', mount: 'car', start: 'strasbourg', icon: '🚗', title: 'En voiture à travers la France', unlock: 35, reward: 'ta première voiture' },
    { n: 4, map: 'europe', mount: 'car', start: 'strasbourg', icon: '🛂', title: 'L’Europe avec ton passeport', unlock: 70, reward: 'le Passeport européen' }
  ];
  const chapterFor = (stars) => (stars >= CHAPTERS[4].unlock ? 4 : stars >= CHAPTERS[3].unlock ? 3 : stars >= CHAPTERS[2].unlock ? 2 : 1);
  const CAR_UNLOCK = CHAPTERS[3].unlock; // en Mode Histoire, le garage s'ouvre avec la première voiture

  /* ================= État & sauvegarde =================
   * Une « carte du monde » (position, villes visitées, badges, trajet en cours) par mode et par carte :
   * S.worlds.story.alsace, S.worlds.free.europe, etc. Le reste (étoiles, véhicules, statistiques) est commun. */
  const MAP_IDS = ['alsace', 'france', 'europe'];
  const emptyWorld = () => ({ current: null, visited: [], badges: [], leg: null, allDone: false });
  const emptyWorlds = () => ({ alsace: emptyWorld(), france: emptyWorld(), europe: emptyWorld() });
  function defaults() {
    return {
      version: 4,
      mode: 'free',       // 'story' (Mode Histoire) ou 'free' (Mode Libre)
      freeMap: 'europe',  // carte choisie en Mode Libre
      storyStarted: false,
      storyCh: 1,         // chapitre joué en Mode Histoire
      chapter: 1,         // plus haut chapitre débloqué (et déjà fêté)
      worlds: { story: emptyWorlds(), free: emptyWorlds() },
      trips: 0,           // trajets terminés (sert aussi à doser la difficulté)
      km: 0,
      stars: 0,
      vehicle: 'citadine',
      fuel: 100,
      seenVehicles: ['citadine'],
      legCount: 0,
      mentorNotion: null,
      disc: null,         // séance de découverte : réponses gardées à part (jamais dans `skills`) — voir Progress.cleanDisc
      notes: [],          // observations du Mentor, sur l'appareil seulement (jamais dans le code de transfert)
      plan: null,         // séance préparée par l'adulte (durée indicative, compétences) ; voir Progress.cleanPlan
      stats: {},
      skills: Progress.defaultSkills() // progression pédagogique (parcours, fenêtres, mélange) — voir js/progression.js
    };
  }
  /* Convertit les anciennes sauvegardes sans rien perdre :
   * v1 (parcours linéaire) → v2 (carte d'Europe) → v3 (3 cartes, Mode Histoire / Mode Libre) → v4 (bloc `skills`).
   * Une version plus récente que celle-ci n'est jamais abaissée. Le bloc `skills` est géré à part (voir load). */
  function migrate(d) {
    if (!d.version || d.version === 1) {
      const OLD = ['paris', 'bruxelles', 'amsterdam', 'berlin', 'prague', 'vienne', 'zurich', 'milan', 'barcelone', 'madrid'];
      if (typeof d.cityIndex === 'number') {
        d.current = OLD[Math.max(0, Math.min(OLD.length - 1, d.cityIndex))];
        d.visited = (d.badges || []).slice();
        d.trips = d.cityIndex + (d.tours || 0) * (OLD.length - 1);
      }
      delete d.cityIndex; delete d.tours;
      d.leg = null;
      d.version = 2;
    }
    if (d.version === 2) {
      // L'ancienne partie se trouvait sur la carte d'Europe : elle devient la carte d'Europe du Mode Libre.
      const w = emptyWorld();
      ['current', 'visited', 'badges', 'leg', 'allDone'].forEach((k) => { if (d[k] !== undefined) w[k] = d[k]; delete d[k]; });
      d.worlds = { story: emptyWorlds(), free: Object.assign(emptyWorlds(), { europe: w }) };
      d.mode = 'free';
      d.freeMap = 'europe';
      d.version = 3;
    }
    if (d.version === 3) d.version = 4;
    return d;
  }
  function cleanWorld(raw, map) {
    const w = Object.assign(emptyWorld(), raw || {});
    const ok = (id) => !!map.cityById(id);
    if (!ok(w.current)) w.current = null;
    w.visited = (Array.isArray(w.visited) ? w.visited : []).filter(ok);
    w.badges = (Array.isArray(w.badges) ? w.badges : []).filter(ok);
    if (w.leg && (!map.routeBetween(w.leg.from, w.leg.to) || w.leg.from !== w.current)) w.leg = null;
    // Le réseau a pu grandir : « toutes les villes » se mérite à nouveau sur la nouvelle carte.
    w.allDone = !!w.allDone && w.visited.length === map.cities.length;
    return w;
  }
  /* État du bloc `skills` au chargement : 'absent' | 'ok' | 'repaired' | 'future' | 'damaged'.
   * 'future' : bloc écrit par une version plus récente ; il est conservé tel quel, jamais lu ni modifié (S.skills est alors la copie brute). */
  let skillsStatus = 'absent';
  let creative = false;
  const storeKey = () => STORE_KEY + (creative ? '.creative' : '');
  function load() {
    let d = defaults();
    let rawSkills;
    skillsStatus = 'absent';
    try {
      const raw = localStorage.getItem(storeKey());
      if (raw) {
        const parsed = JSON.parse(raw);
        rawSkills = parsed && typeof parsed === 'object' ? parsed.skills : undefined;
        d = Object.assign(defaults(), migrate(parsed));
      }
    } catch (e) { /* stockage indisponible ou corrompu */ }
    const insp = Progress.inspect(rawSkills);
    skillsStatus = insp.status;
    if (insp.status === 'future') d.skills = rawSkills;
    else {
      d.skills = insp.skills;
      if (insp.status === 'damaged' || insp.status === 'repaired') { // copie brute avant réparation
        try { localStorage.setItem(SKILLS_BACKUP_KEY + (creative ? '.creative' : ''), JSON.stringify(rawSkills)); } catch (e) { /* ignoré */ }
      }
    }
    d.fuel = ERM.Fuel.clean(d.fuel);
    d.plan = Progress.cleanPlan(d.plan);
    d.disc = Progress.cleanDisc(d.disc);
    d.notes = Progress.cleanNotes(d.notes);
    if (d.plan && d.plan.disc && !d.disc) d.plan = null;   // séance de découverte sans ses réponses : on ne la reprend pas
    const worlds = d.worlds || {};
    d.worlds = {};
    ['story', 'free'].forEach((mode) => {
      d.worlds[mode] = {};
      MAP_IDS.forEach((id) => { d.worlds[mode][id] = cleanWorld(worlds[mode] && worlds[mode][id], MAPS[id]); });
    });
    if (d.mode !== 'story' && d.mode !== 'free') d.mode = 'free';
    if (!MAP_IDS.includes(d.freeMap)) d.freeMap = 'europe';
    d.stars = Math.max(0, Math.floor(Number(d.stars) || 0));
    d.chapter = Math.max(1, Math.min(chapterFor(d.stars), Math.floor(Number(d.chapter) || 1)));
    d.storyCh = Math.max(1, Math.min(d.chapter, Math.floor(Number(d.storyCh) || 1)));
    const veh = VEHICLES.find((v) => v.id === d.vehicle);
    if (!veh || (!creative && veh.unlock > d.stars)) d.vehicle = 'citadine';
    // Seuls les véhicules réellement débloqués comptent comme « déjà vus » (les seuils ont changé).
    d.seenVehicles = (Array.isArray(d.seenVehicles) ? d.seenVehicles : []).filter((id) => VEHICLES.some((v) => v.id === id && (creative || v.unlock <= d.stars)));
    if (!d.seenVehicles.includes('citadine')) d.seenVehicles.unshift('citadine');
    return bindWorld(d);
  }
  /* Carte jouée et « monde » actif. S.current, S.visited, S.badges, S.leg et S.allDone sont des raccourcis
   * (non enregistrés) vers le monde actif : tout le reste du jeu les utilise sans se soucier du mode. */
  const modeKey = () => (S.mode === 'story' ? 'story' : 'free');
  const mapId = () => (S.mode === 'story' ? CHAPTERS[S.storyCh].map : S.freeMap);
  const W = () => S.worlds[modeKey()][mapId()];
  const WORLD_KEYS = ['current', 'visited', 'badges', 'leg', 'allDone'];
  function bindWorld(d) {
    WORLD_KEYS.forEach((k) => {
      Object.defineProperty(d, k, { configurable: true, enumerable: true, get: () => W()[k], set: (v) => { W()[k] = v; } });
    });
    // Enregistrement : seulement les vraies données (les raccourcis sont déjà dans S.worlds).
    Object.defineProperty(d, 'toJSON', { configurable: true, enumerable: false, value() {
      const out = {};
      Object.keys(this).forEach((k) => { if (!WORLD_KEYS.includes(k)) out[k] = this[k]; });
      return out;
    } });
    return d;
  }
  let S = load();
  function save() {
    try { localStorage.setItem(storeKey(), JSON.stringify(S)); } catch (e) { /* ignoré */ }
  }

  /* ================= Carte active =================
   * Les fonctions de dessin et de jeu utilisent ces variables, rebranchées à chaque changement de carte. */
  const VB_H = 1000;
  let MAP, CITIES, ROUTES, LAND, COUNTRIES, MAP_RATIO, VB_W, cityById, routeBetween;
  /* Chapitre 1 : seuls les quartiers de Strasbourg sont accessibles à pied. */
  function allowed(id) {
    const zone = S.mode === 'story' ? CHAPTERS[S.storyCh].zone : null;
    if (!zone) return true;
    const c = cityById(id);
    return !!c && c.zone === zone;
  }
  const neighbors = (id) => MAP.neighbors(id).filter((n) => allowed(n.city.id));
  function useMap(id) {
    MAP = MAPS[id];
    CITIES = MAP.cities; ROUTES = MAP.routes; LAND = MAP.land; COUNTRIES = MAP.countries;
    MAP_RATIO = MAP.ratio; VB_W = Math.round(VB_H * MAP_RATIO);
    cityById = MAP.cityById; routeBetween = MAP.routeBetween;
  }
  useMap(mapId());
  /* Façon de voyager : à pied, à vélo ou avec le véhicule du garage. */
  const mountKind = () => (S.mode === 'story' ? CHAPTERS[S.storyCh].mount : S.freeMap === 'alsace' ? 'bike' : 'car');
  const MOUNT_TXT = {
    walk: { here: 'Tu es à', go: '🚶 Continuer à pied !', ok: 'Marcher ✓', icon: '🚶' },
    bike: { here: 'Ton vélo est à', go: '🚲 Continuer à vélo !', ok: 'Pédaler ✓', icon: '🚲' },
    car: { here: 'Ta voiture est à', go: '🚗 Continuer la route !', ok: 'Rouler ✓', icon: '🚗' }
  };
  /* Distances : en mètres pour les petits trajets à pied, sinon en kilomètres. */
  const groupThousands = (n) => (n >= 1000 ? Math.floor(n / 1000) + '\u202f' + String(n % 1000).padStart(3, '0') : String(n));
  const distText = (km) => (km < 5 ? groupThousands(Math.round(km * 1000)) + ' m' : Math.round(km) + ' km');

  /* ================= Utilitaires DOM ================= */
  const $ = (id) => document.getElementById(id);
  function h(tag, props, ...children) {
    const el = document.createElement(tag);
    if (props) {
      for (const [k, v] of Object.entries(props)) {
        if (v == null || v === false) continue;
        if (k === 'class') el.className = v;
        else if (k === 'text') el.textContent = v;
        else if (k === 'html') el.innerHTML = v;
        else if (k.startsWith('on')) el.addEventListener(k.slice(2), v);
        else if (k === 'style') el.setAttribute('style', v);
        else el.setAttribute(k, v === true ? '' : v);
      }
    }
    for (const c of children.flat()) {
      if (c == null || c === false) continue;
      el.appendChild(typeof c === 'string' || typeof c === 'number' ? document.createTextNode(String(c)) : c);
    }
    return el;
  }
  const svgEl = (markup) => h('span', { class: 'svg-wrap', html: markup });

  let currentScreen = 'home';
  function endLegView() {
    clearTimeout(pendingAdvance);
    clearTimeout(moveSound);
    deferredAdvance = false;
    ERM.Travel?.stop();
    finishPending();
    locked = true;
    cur = numericKeys = routeKeys = null;
  }

  function show(name) {
    document.body.classList.toggle('atlas', name === 'home');
    document.body.classList.toggle('lobby',name === 'welcome');
    if (currentScreen === 'welcome' && name !== 'welcome') ERM.Menus?.stop();
    if (name === 'home' || name === 'welcome') endLegView();
    document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== 'screen-' + name; });
    ERM.TravelUI?.screen(name);
    currentScreen = name;
    Sound.stopSpeak();
    window.scrollTo(0, 0);
    renderGoal();
  }

  function updateStars(bump) {
    $('star-count').textContent = S.stars;
    renderGoal();
    if (bump) {
      const s = document.querySelector('.stars');
      s.classList.remove('bump');
      void s.offsetWidth;
      s.classList.add('bump');
    }
  }

  /* ================= Dessins (SVG inline) ================= */
  function flagSVG(code) {
    const f = FLAGS[code];
    if (f.special === 'swiss') {
      return '<svg class="flag" viewBox="0 0 20 20" aria-hidden="true"><rect width="20" height="20" fill="#da291c"/>' +
        '<rect x="8" y="4" width="4" height="12" fill="#fff"/><rect x="4" y="8" width="12" height="4" fill="#fff"/></svg>';
    }
    const wrap = (inner) => `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${inner}<rect width="30" height="20" fill="none" stroke="#0003"/></svg>`;
    if (f.special === 'uk') {
      return wrap('<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/>' +
        '<path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.4"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/>' +
        '<path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/>');
    }
    if (f.special === 'portugal') {
      return wrap('<rect width="12" height="20" fill="#046a38"/><rect x="12" width="18" height="20" fill="#da291c"/>' +
        '<circle cx="12" cy="10" r="4.2" fill="#ffe900" stroke="#fff" stroke-width=".6"/><rect x="10.3" y="7.6" width="3.4" height="4.4" rx="1" fill="#da291c" stroke="#fff" stroke-width=".6"/>');
    }
    if (f.special === 'nordic') {
      return wrap(`<rect width="30" height="20" fill="${f.bg}"/><rect x="9" width="4" height="20" fill="${f.cross}"/><rect y="8" width="30" height="4" fill="${f.cross}"/>` +
        (f.inner ? `<rect x="10" width="2" height="20" fill="${f.inner}"/><rect y="9" width="30" height="2" fill="${f.inner}"/>` : ''));
    }
    if (f.special === 'greece') {
      let g = '';
      for (let i = 0; i < 9; i++) g += `<rect y="${(20 / 9) * i}" width="30" height="${20 / 9 + 0.05}" fill="${i % 2 ? '#fff' : '#0d5eaf'}"/>`;
      return wrap(g + '<rect width="11.1" height="11.1" fill="#0d5eaf"/><rect x="4.45" width="2.2" height="11.1" fill="#fff"/><rect y="4.45" width="11.1" height="2.2" fill="#fff"/>');
    }
    const n = f.colors.length;
    let r = '';
    f.colors.forEach((c, i) => {
      r += f.dir === 'v'
        ? `<rect x="${(30 / n) * i}" y="0" width="${30 / n + 0.1}" height="20" fill="${c}"/>`
        : `<rect x="0" y="${(20 / n) * i}" width="30" height="${20 / n + 0.1}" fill="${c}"/>`;
    });
    if (f.triangle) r += `<polygon points="0,0 15,10 0,20" fill="${f.triangle}"/>`;
    return `<svg class="flag" viewBox="0 0 30 20" aria-hidden="true">${r}<rect width="30" height="20" fill="none" stroke="#0003"/></svg>`;
  }

  /* Tracteur vu de dessus : petites roues avant, grosses roues arrière jaunes. */
  function tractorTop(v, extraClass) {
    let s = `<svg class="veh-top ${extraClass || ''}" viewBox="0 0 40 90" aria-hidden="true">`;
    s += '<rect x="6" y="10" width="6" height="14" rx="2" fill="#222"/><rect x="28" y="10" width="6" height="14" rx="2" fill="#222"/>';
    s += '<rect x="0" y="52" width="10" height="30" rx="3" fill="#222"/><rect x="30" y="52" width="10" height="30" rx="3" fill="#222"/>';
    s += `<rect x="2" y="62" width="6" height="10" rx="1" fill="${v.accent}"/><rect x="32" y="62" width="6" height="10" rx="1" fill="${v.accent}"/>`;
    s += `<rect x="13" y="4" width="14" height="38" rx="4" fill="${v.color}" stroke="#222" stroke-width="1.5"/><circle cx="20" cy="14" r="2" fill="#333"/>`;
    s += `<rect x="10" y="40" width="20" height="34" rx="3" fill="${v.color}" stroke="#222" stroke-width="1.5"/><rect x="13" y="44" width="14" height="18" rx="2" fill="#9ad1f5"/>`;
    s += `<rect x="12" y="76" width="16" height="6" rx="1" fill="${v.accent}"/>`;
    return s + '<rect x="15" y="5" width="4" height="2" fill="#fff59d"/><rect x="21" y="5" width="4" height="2" fill="#fff59d"/></svg>';
  }

  /* Piéton vu de dessus : épaules, sac à dos, tête ; un pied en avant (il marche vers le haut). */
  function walkerTop(v, extraClass) {
    let s = `<svg class="veh-top ${extraClass || ''}" viewBox="0 0 40 90" aria-hidden="true">`;
    s += '<ellipse cx="14" cy="30" rx="4.5" ry="7" fill="#3d405b"/><ellipse cx="26" cy="58" rx="4.5" ry="7" fill="#3d405b"/>';
    s += `<rect x="11" y="50" width="18" height="15" rx="5" fill="${v.accent}" stroke="#222" stroke-width="1.5"/>`;
    s += `<ellipse cx="20" cy="45" rx="16" ry="9" fill="${v.color}" stroke="#222" stroke-width="1.5"/>`;
    s += '<circle cx="20" cy="42" r="8.5" fill="#f1c27d" stroke="#222" stroke-width="1.5"/><path d="M12 42 a8 8 0 0 1 16 0 q-8 4 -16 0z" fill="#6b4226"/>';
    return s + '</svg>';
  }
  /* Vélo vu de dessus : deux roues fines, guidon, cycliste avec casque. */
  function bikeTop(v, extraClass) {
    let s = `<svg class="veh-top ${extraClass || ''}" viewBox="0 0 40 90" aria-hidden="true">`;
    s += '<rect x="17.5" y="4" width="5" height="24" rx="2.5" fill="#222"/><rect x="17.5" y="62" width="5" height="24" rx="2.5" fill="#222"/>';
    s += `<rect x="18.5" y="22" width="3" height="44" fill="${v.color}"/><rect x="6" y="24" width="28" height="3.5" rx="1.75" fill="#333"/>`;
    s += `<ellipse cx="20" cy="46" rx="13" ry="8" fill="${v.accent}" stroke="#222" stroke-width="1.5"/>`;
    s += `<circle cx="20" cy="40" r="7.5" fill="${v.color}" stroke="#222" stroke-width="1.5"/><path d="M14 40 h12" stroke="#fff" stroke-width="2"/>`;
    return s + '<rect x="18" y="2" width="4" height="3" rx="1" fill="#fff59d"/></svg>';
  }
  /* Véhicule vu de dessus (route, parking, carte). L'avant est en haut. viewBox 40 × 90. */
  const LONG_KINDS = ['fire', 'tow', 'bus', 'coach', 'tanker', 'truck', 'delivery'];
  function vehicleTop(v, extraClass) {
    if (v.kind === 'tractor') return tractorTop(v, extraClass);
    if (v.kind === 'walker') return walkerTop(v, extraClass);
    if (v.kind === 'bike') return bikeTop(v, extraClass);
    const long = LONG_KINDS.includes(v.kind);
    const y0 = long ? 2 : 12, y1 = long ? 88 : 78, mid = (y0 + y1) / 2;
    const S1 = 'stroke="#222" stroke-width="1.5"';
    let s = `<svg class="veh-top ${extraClass || ''}" viewBox="0 0 40 90" aria-hidden="true">`;
    [y0 + 8, y1 - 16].forEach((y) => {
      s += `<rect x="1" y="${y}" width="5" height="11" rx="2" fill="#222"/><rect x="34" y="${y}" width="5" height="11" rx="2" fill="#222"/>`;
    });
    if (long) s += '<rect x="1" y="50" width="5" height="11" rx="2" fill="#222"/><rect x="34" y="50" width="5" height="11" rx="2" fill="#222"/>';
    const cab = (c) => `<rect x="4" y="2" width="32" height="20" rx="6" fill="${c}" ${S1}/><rect x="8" y="5" width="24" height="7" rx="2" fill="#9ad1f5"/>`;
    const lights = '<rect x="7" y="3" width="6" height="3" rx="1" fill="#fff59d"/><rect x="27" y="3" width="6" height="3" rx="1" fill="#fff59d"/>';
    const front = '<rect x="7" y="3" width="6" height="3" rx="1" fill="#fff59d"/><rect x="27" y="3" width="6" height="3" rx="1" fill="#fff59d"/>';
    switch (v.kind) {
      case 'coach': // FlixBus : vert vif, bandes orange
        s += `<rect x="4" y="2" width="32" height="86" rx="7" fill="${v.color}" ${S1}/><rect x="8" y="5" width="24" height="8" rx="2" fill="#9ad1f5"/>`;
        for (let y = 18; y < 80; y += 10) s += `<rect x="5" y="${y}" width="3" height="7" fill="#9ad1f5"/><rect x="32" y="${y}" width="3" height="7" fill="#9ad1f5"/>`;
        s += `<rect x="4" y="15" width="32" height="3" fill="${v.accent}"/><rect x="10" y="58" width="20" height="5" rx="1" fill="${v.accent}"/>`;
        s += `<rect x="14" y="36" width="12" height="9" rx="1" fill="#ffffff66"/><rect x="4" y="83" width="32" height="3" fill="${v.accent}"/>`;
        return s + front + '</svg>';
      case 'delivery':
        s += cab(v.accent) + lights;
        s += `<rect x="3" y="24" width="34" height="64" rx="3" fill="${v.color}" ${S1}/><rect x="3" y="50" width="34" height="8" fill="${v.accent}"/>`;
        return s + '</svg>';
      case 'ambulance':
        s += `<rect x="4" y="8" width="32" height="76" rx="6" fill="${v.color}" ${S1}/><rect x="8" y="13" width="24" height="9" rx="2" fill="#9ad1f5"/>`;
        s += `<rect x="4" y="30" width="3" height="50" fill="${v.accent}"/><rect x="33" y="30" width="3" height="50" fill="${v.accent}"/>`;
        s += '<rect x="9" y="25" width="10" height="4" rx="1" fill="#3a86ff"/><rect x="21" y="25" width="10" height="4" rx="1" fill="#d0021b"/>';
        s += '<rect x="16.5" y="40" width="7" height="22" fill="#d0021b"/><rect x="9" y="47.5" width="22" height="7" fill="#d0021b"/>';
        return s + front + '</svg>';
      case 'cab': // taxi londonien noir
        s += `<rect x="5" y="10" width="30" height="70" rx="11" fill="${v.color}" ${S1}/><rect x="9" y="20" width="22" height="10" rx="3" fill="#9ad1f5"/>`;
        s += '<rect x="10" y="66" width="20" height="7" rx="2" fill="#9ad1f5"/><rect x="13" y="38" width="14" height="6" rx="1" fill="#ffd60a"/>';
        return s + '<rect x="8" y="11" width="6" height="3" rx="1" fill="#fff59d"/><rect x="26" y="11" width="6" height="3" rx="1" fill="#fff59d"/></svg>';
      case 'camper': // combi Volkswagen deux tons, toit relevable
        s += `<rect x="4" y="8" width="32" height="76" rx="9" fill="${v.color}" ${S1}/><rect x="8" y="12" width="24" height="9" rx="3" fill="#9ad1f5"/>`;
        s += `<rect x="7" y="27" width="26" height="48" rx="5" fill="${v.accent}" stroke="#bbb" stroke-width="1"/>`;
        for (let y = 33; y < 72; y += 8) s += `<line x1="9" y1="${y}" x2="31" y2="${y}" stroke="#ddd" stroke-width="1.2"/>`;
        return s + front.replace(/y="3"/g, 'y="9"') + '</svg>';
      case 'offroad': // Land Rover : carré, galerie de toit, roue de secours
        s += `<rect x="4" y="10" width="32" height="70" rx="4" fill="${v.color}" ${S1}/><rect x="8" y="16" width="24" height="9" rx="1" fill="#9ad1f5"/>`;
        for (let y = 32; y < 70; y += 7) s += `<line x1="8" y1="${y}" x2="32" y2="${y}" stroke="#222" stroke-width="1.4"/>`;
        s += '<rect x="7" y="30" width="26" height="42" fill="none" stroke="#222" stroke-width="1.6"/><circle cx="20" cy="82" r="6" fill="#222"/><circle cx="20" cy="82" r="2.5" fill="#888"/>';
        return s + front.replace(/y="3"/g, 'y="11"') + '</svg>';
      case 'plow': // Unimog chasse-neige : lame à l'avant
        s += '<polygon points="0,1 40,1 37,9 3,9" fill="#adb5bd" stroke="#222" stroke-width="1.5"/>';
        s += '<line x1="6" y1="3" x2="10" y2="8" stroke="#ff6b00" stroke-width="2"/><line x1="18" y1="3" x2="22" y2="8" stroke="#ff6b00" stroke-width="2"/><line x1="30" y1="3" x2="34" y2="8" stroke="#ff6b00" stroke-width="2"/>';
        s += `<rect x="5" y="11" width="30" height="22" rx="4" fill="${v.color}" ${S1}/><rect x="9" y="14" width="22" height="7" rx="2" fill="#9ad1f5"/><rect x="15" y="25" width="10" height="4" rx="1" fill="#ffb703"/>`;
        s += `<rect x="5" y="35" width="30" height="42" rx="2" fill="#495057" ${S1}/>`;
        for (let y = 40; y < 76; y += 7) s += `<line x1="7" y1="${y}" x2="33" y2="${y}" stroke="#6c757d" stroke-width="1.2"/>`;
        return s + '</svg>';
      case 'ev': // Porsche électrique : profil fuselé, toit vitré, éclair
        s += `<rect x="5" y="8" width="30" height="76" rx="14" fill="${v.color}" ${S1}/><rect x="9" y="24" width="22" height="36" rx="9" fill="#1d3557"/>`;
        s += '<polygon points="22,11 16,19 20,19 17,24 25,15 21,15" fill="#ffd60a"/><rect x="8" y="9" width="24" height="2" rx="1" fill="#e0fbfc"/><rect x="8" y="80" width="24" height="2" rx="1" fill="#ff006e"/>';
        return s + '</svg>';
      case 'truck':
        s += cab(v.color) + lights;
        s += `<rect x="3" y="24" width="34" height="64" rx="3" fill="#eef1f4" ${S1}/>`;
        s += `<rect x="3" y="40" width="34" height="6" fill="${v.color}"/><rect x="3" y="70" width="34" height="6" fill="${v.color}"/>`;
        return s + '</svg>';
      case 'tanker':
        s += cab(v.color) + lights;
        s += `<rect x="5" y="24" width="30" height="64" rx="14" fill="#cfd8dc" ${S1}/>`;
        for (let y = 34; y < 84; y += 12) s += `<line x1="6" y1="${y}" x2="34" y2="${y}" stroke="#90a4ae" stroke-width="1.5"/>`;
        s += '<rect x="17" y="26" width="6" height="60" fill="#eceff1"/>';
        return s + '</svg>';
      case 'tow':
        s += cab(v.color) + lights + '<rect x="12" y="14" width="16" height="4" rx="1" fill="#ffb703"/>';
        s += `<rect x="4" y="24" width="32" height="64" rx="2" fill="#6c757d" ${S1}/>`;
        s += '<line x1="20" y1="28" x2="20" y2="84" stroke="#ffb703" stroke-width="4"/><circle cx="20" cy="86" r="3" fill="#222"/>';
        for (let y = 32; y < 84; y += 8) s += `<line x1="6" y1="${y}" x2="34" y2="${y}" stroke="#868e96" stroke-width="1"/>`;
        return s + '</svg>';
      default:
        break;
    }
    s += `<rect x="4" y="${y0}" width="32" height="${y1 - y0}" rx="8" fill="${v.color}" ${S1}/>`;
    s += `<rect x="8" y="${y0 + 9}" width="24" height="10" rx="3" fill="#9ad1f5"/>`;
    s += `<rect x="9" y="${y1 - 14}" width="22" height="7" rx="2" fill="#9ad1f5"/>`;
    switch (v.kind) {
      case 'race':
        s += `<rect x="15" y="${y0}" width="3" height="${y1 - y0}" fill="#fff"/><rect x="22" y="${y0}" width="3" height="${y1 - y0}" fill="#fff"/>`;
        s += `<rect x="2" y="${y1 - 4}" width="36" height="5" rx="1" fill="#222"/>`;
        break;
      case 'police':
        s += `<rect x="4" y="${mid + 6}" width="32" height="5" fill="#1d4ed8"/><rect x="4" y="${mid + 11}" width="32" height="2" fill="#d0021b"/>`;
        s += `<rect x="10" y="${mid - 4}" width="9" height="5" rx="1" fill="#3a86ff"/><rect x="21" y="${mid - 4}" width="9" height="5" rx="1" fill="#3a86ff"/>`;
        break;
      case 'fire':
        s += '<rect x="10" y="22" width="9" height="4" rx="1" fill="#3a86ff"/><rect x="21" y="22" width="9" height="4" rx="1" fill="#3a86ff"/>';
        s += '<rect x="13" y="30" width="14" height="52" fill="none" stroke="#ddd" stroke-width="1.5"/>';
        for (let y = 34; y < 82; y += 6) s += `<line x1="13" y1="${y}" x2="27" y2="${y}" stroke="#ddd" stroke-width="1.2"/>`;
        break;
      case 'bus':
        for (let y = 24; y < 78; y += 10) s += `<rect x="5" y="${y}" width="3" height="7" fill="#9ad1f5"/><rect x="32" y="${y}" width="3" height="7" fill="#9ad1f5"/>`;
        s += '<rect x="14" y="36" width="12" height="8" rx="1" fill="#ffffff55"/><rect x="14" y="58" width="12" height="8" rx="1" fill="#ffffff55"/>';
        break;
      default:
        break;
    }
    s += `<rect x="7" y="${y0 + 1}" width="6" height="3" rx="1" fill="#fff59d"/><rect x="27" y="${y0 + 1}" width="6" height="3" rx="1" fill="#fff59d"/>`;
    return s + '</svg>';
  }

  /* ---------- Visuels 3D réalistes des véhicules (assets/vehicules/NN_type_marque.png) ----------
   * Profil tourné vers la droite, fond transparent. Présent : <img> (object-fit: contain, calé sur le sol) dans le garage,
   * le bandeau, la barre des étapes et le marqueur de la carte. Absent : dessin SVG, puis bascule dès que le fichier est trouvé.
   * Une demande par véhicule et par chargement de page ; les images déjà trouvées sont gardées par le navigateur. */
  const vehImgState = {}, vehImgPending = {}, vehImgDims = {};
  /* Adresse absolue : l'image est aussi utilisée dans le SVG de la carte. */
  const vehHref = (v) => new URL(v.img, document.baseURI).href;
  const vehImgReady = (v) => !!(v && v.img && vehImgState[v.id] === 'ok');
  let vehRefreshTimer = null;
  function probeVehImg(v) {
    if (!v || !v.img || vehImgState[v.id] || vehImgPending[v.id]) return;
    vehImgPending[v.id] = true;
    const img = new Image();
    img.onload = () => { vehImgDims[v.id] = { w: img.naturalWidth || 1000, h: img.naturalHeight || 450 }; vehImgState[v.id] = 'ok'; vehImgPending[v.id] = false; scheduleVehRefresh(); };
    img.onerror = () => { vehImgState[v.id] = 'no'; vehImgPending[v.id] = false; };
    img.src = vehHref(v);
  }
  /* Une image vient d'arriver : on redessine ce qui montre des véhicules (une seule fois pour plusieurs images). */
  function scheduleVehRefresh() {
    clearTimeout(vehRefreshTimer);
    vehRefreshTimer = setTimeout(() => {
      // Le redessin ne doit jamais voler le focus clavier : on le rend à l'élément qui l'avait (même ville ou même véhicule).
      const prev = document.activeElement;
      const first = prev && prev.classList && prev.classList[0];
      const sel = prev && prev !== document.body && prev.dataset && first
        ? (prev.dataset.city ? `.${first}[data-city="${prev.dataset.city}"]` : prev.dataset.vehicle ? `.${first}[data-vehicle="${prev.dataset.vehicle}"]` : prev.id ? '#' + prev.id : null)
        : (prev && prev.id ? '#' + prev.id : null);
      refreshVehicleViews();
      if (garageOpen) renderGarage();
      const next = sel && document.querySelector(sel);
      if (next && document.activeElement !== next) next.focus({ preventScroll: true });
    }, 60);
  }
  /* Promesse : l'image du véhicule est-elle (ou devient-elle) disponible ? Sert aux écrans déjà affichés qui veulent passer du dessin à l'image. */
  function vehImgWait(v) {
    return new Promise((resolve) => {
      if (vehImgReady(v)) return resolve(true);
      if (!v || !v.img || vehImgState[v.id] === 'no') return resolve(false);
      const img = new Image();
      img.onload = () => { vehImgDims[v.id] = { w: img.naturalWidth || 1000, h: img.naturalHeight || 450 }; vehImgState[v.id] = 'ok'; resolve(true); };
      img.onerror = () => { vehImgState[v.id] = 'no'; resolve(false); };
      img.src = vehHref(v);
    });
  }
  function vehicleSide(v) {
    if (vehImgReady(v)) return `<img class="veh-side veh-img" src="${vehHref(v)}" alt="" draggable="false" decoding="async">`;
    probeVehImg(v);
    return vehicleSideSVG(v);
  }
  /* Véhicule vu de profil (garage, bandeau). L'avant est à droite. viewBox 120 × 56. */
  function vehicleSideSVG(v) {
    const wheels = (xs) => xs.map((x) => `<circle cx="${x}" cy="46" r="8" fill="#222"/><circle cx="${x}" cy="46" r="3.5" fill="#ccc"/>`).join('');
    const c = v.color;
    const S1 = 'stroke="#222" stroke-width="1.5"';
    const cabR = (col) => `<path d="M86 42 V16 Q86 10 92 10 H104 Q110 10 113 20 L116 30 V42 Z" fill="${col}" ${S1}/><path d="M96 14 H105 Q108 14 110 22 H96 Z" fill="#9ad1f5"/>`;
    let body = '';
    const a = v.accent;
    switch (v.kind) {
      case 'walker': // petit randonneur avec sac à dos, en marche vers la droite
        body = `<rect x="44" y="14" width="13" height="20" rx="4" fill="${a}" stroke="#222" stroke-width="1.5"/>`;
        body += `<path d="M56 30 L49 52 M60 30 L70 51" stroke="#3d405b" stroke-width="6" stroke-linecap="round"/>`;
        body += `<path d="M47 53 h7 M69 52 h7" stroke="#222" stroke-width="4" stroke-linecap="round"/>`;
        body += `<rect x="52" y="12" width="14" height="22" rx="6" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        body += `<path d="M64 17 L73 27" stroke="${c}" stroke-width="5" stroke-linecap="round"/>`;
        body += '<circle cx="60" cy="7" r="6.5" fill="#f1c27d" stroke="#222" stroke-width="1.5"/><path d="M53.5 6 a6.5 6.5 0 0 1 13 0 z" fill="#6b4226"/>';
        break;
      case 'bike': { // vélo et cycliste casqué
        const wheel = (x) => `<circle cx="${x}" cy="40" r="13" fill="none" stroke="#222" stroke-width="3.5"/><circle cx="${x}" cy="40" r="2" fill="#666"/>`;
        body = wheel(34) + wheel(86);
        body += `<path d="M34 40 L52 22 L78 22 L86 40 M52 22 L60 40 L78 22 M60 40 L34 40" fill="none" stroke="${c}" stroke-width="4" stroke-linejoin="round"/>`;
        body += '<path d="M78 22 L76 12 h7" fill="none" stroke="#333" stroke-width="3" stroke-linecap="round"/><path d="M48 18 h9" stroke="#333" stroke-width="4" stroke-linecap="round"/>';
        body += `<path d="M54 17 L60 40" stroke="#3d405b" stroke-width="5" stroke-linecap="round"/><path d="M53 18 L64 2 L78 12" fill="none" stroke="${a}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`;
        body += `<circle cx="68" cy="-1" r="6" fill="#f1c27d" stroke="#222" stroke-width="1.5"/><path d="M61.5 -1 a6.5 6.5 0 0 1 13 0 z" fill="${c}"/>`;
        body = `<g transform="translate(0 7)">${body}</g>`;
        break;
      }
      case 'coach': // FlixBus
        body = `<rect x="4" y="6" width="112" height="38" rx="7" fill="${c}" ${S1}/>`;
        for (let x = 12; x < 96; x += 16) body += `<rect x="${x}" y="11" width="12" height="13" rx="2" fill="#9ad1f5"/>`;
        body += `<rect x="102" y="10" width="11" height="22" rx="2" fill="#9ad1f5"/><rect x="4" y="29" width="112" height="4" fill="${a}"/><rect x="4" y="40" width="112" height="4" fill="${a}"/>`;
        body += '<text x="52" y="39" font-size="7.5" font-family="Arial, sans-serif" font-weight="bold" fill="#fff" text-anchor="middle">FlixBus</text>' + wheels([24, 96]);
        break;
      case 'ambulance':
        body = `<path d="M6 44 V12 Q6 8 10 8 H88 Q94 8 98 14 L112 26 Q116 28 116 34 V44 Z" fill="${c}" ${S1}/><path d="M92 13 H96 L108 26 H92 Z" fill="#9ad1f5"/>`;
        body += `<rect x="6" y="31" width="110" height="5" fill="${a}"/><rect x="40" y="13" width="6" height="16" fill="#d0021b"/><rect x="35" y="18" width="16" height="6" fill="#d0021b"/>`;
        body += '<rect x="62" y="4" width="8" height="4" rx="1" fill="#3a86ff"/><rect x="71" y="4" width="8" height="4" rx="1" fill="#d0021b"/>' + wheels([26, 94]);
        break;
      case 'cab': // taxi londonien
        body = `<path d="M8 44 V30 Q8 22 18 22 L32 10 Q35 7 42 7 H78 Q86 7 90 14 L96 22 H104 Q112 22 112 32 V44 Z" fill="${c}" ${S1}/>`;
        body += '<path d="M36 12 H56 V22 H28 Z" fill="#9ad1f5"/><path d="M60 12 H78 Q83 12 86 22 H60 Z" fill="#9ad1f5"/>';
        body += '<rect x="50" y="1" width="16" height="6" rx="1" fill="#ffd60a" stroke="#222" stroke-width="1"/><text x="58" y="6" font-size="4.5" font-family="Arial" font-weight="bold" text-anchor="middle">TAXI</text>' + wheels([28, 92]);
        break;
      case 'camper': // combi Volkswagen
        body = `<path d="M6 44 V14 Q6 6 14 6 H102 Q110 6 113 16 L116 30 V44 Z" fill="${a}" ${S1}/><path d="M6 27 H116 V44 H6 Z" fill="${c}"/>`;
        body += `<path d="M98 27 L108 18 L116 27 Z" fill="${c}"/><rect x="20" y="1" width="60" height="5" rx="2" fill="${a}" ${S1}/>`;
        for (let x = 14; x < 90; x += 18) body += `<rect x="${x}" y="11" width="14" height="12" rx="2" fill="#9ad1f5"/>`;
        body += '<rect x="100" y="10" width="11" height="12" rx="2" fill="#9ad1f5"/><circle cx="111" cy="33" r="4" fill="#fff" stroke="#222"/>' + `<path d="M6 44 V27 H116 V44 Z" fill="none" ${S1}/>` + wheels([26, 94]);
        break;
      case 'offroad': { // Land Rover Defender
        const big = (xs) => xs.map((x) => `<circle cx="${x}" cy="44" r="10" fill="#222"/><circle cx="${x}" cy="44" r="4" fill="#aaa"/>`).join('');
        body = `<rect x="12" y="10" width="96" height="30" rx="3" fill="${c}" ${S1}/><rect x="16" y="6" width="86" height="3" fill="#333"/>`;
        body += '<rect x="24" y="14" width="22" height="12" rx="1" fill="#9ad1f5"/><rect x="50" y="14" width="22" height="12" rx="1" fill="#9ad1f5"/><path d="M80 14 H96 L102 26 H80 Z" fill="#9ad1f5"/>';
        body += '<circle cx="8" cy="25" r="9" fill="#222"/><circle cx="8" cy="25" r="4" fill="#666"/>' + big([32, 90]);
        break;
      }
      case 'tractor': // John Deere : grosse roue arrière, petite roue avant
        body = `<rect x="50" y="24" width="60" height="15" rx="4" fill="${c}" ${S1}/><rect x="84" y="6" width="4" height="18" fill="#333"/>`;
        body += `<rect x="22" y="3" width="34" height="27" rx="3" fill="${c}" ${S1}/><rect x="26" y="7" width="26" height="17" rx="2" fill="#9ad1f5"/>`;
        body += `<circle cx="32" cy="38" r="17" fill="#222"/><circle cx="32" cy="38" r="8" fill="${a}"/><circle cx="98" cy="45" r="10" fill="#222"/><circle cx="98" cy="45" r="4.5" fill="${a}"/>`;
        break;
      case 'delivery': // camion de livraison MAN
        body = `<rect x="4" y="4" width="80" height="38" rx="3" fill="${c}" ${S1}/><rect x="4" y="27" width="80" height="7" fill="${a}"/>`;
        body += `<path d="M12 12 h20 M12 18 h30" stroke="${a}" stroke-width="3" stroke-linecap="round"/>` + cabR(a) + wheels([20, 100]);
        break;
      case 'plow': { // Unimog chasse-neige
        const big = (xs) => xs.map((x) => `<circle cx="${x}" cy="44" r="10" fill="#222"/><circle cx="${x}" cy="44" r="4" fill="#ddd"/>`).join('');
        body = `<rect x="14" y="26" width="72" height="12" fill="#495057" ${S1}/>` + cabR(c).replace(/M86 42/, 'M84 40');
        body += '<path d="M112 22 L119 16 L119 47 L110 47 Z" fill="#adb5bd" stroke="#222" stroke-width="1.5"/><path d="M114 24 l4 -3 M114 32 l4 -3 M114 40 l4 -3" stroke="#ff6b00" stroke-width="2"/>';
        body += '<rect x="95" y="5" width="10" height="5" rx="1" fill="#ffb703"/>' + big([36, 94]);
        break;
      }
      case 'ev': // Porsche électrique
        body = `<path d="M6 40 V33 Q8 27 22 26 L42 16 Q48 13 58 13 H74 Q84 13 94 20 L112 27 Q117 29 117 36 V40 Z" fill="${c}" ${S1}/>`;
        body += '<path d="M46 18 Q52 16 58 16 H72 Q80 16 88 23 H40 Z" fill="#1d3557"/><polygon points="62,25 57,32 61,32 58,38 67,29 63,29 66,25" fill="#ffd60a"/>';
        body += '<rect x="104" y="30" width="12" height="2" rx="1" fill="#e0fbfc"/><rect x="6" y="32" width="6" height="2" rx="1" fill="#ff006e"/>' + wheels([28, 94]);
        break;
      case 'bus':
        body = `<rect x="6" y="8" width="108" height="36" rx="6" fill="${c}" ${S1}/>`;
        for (let x = 14; x < 100; x += 17) body += `<rect x="${x}" y="14" width="13" height="12" rx="2" fill="#9ad1f5"/>`;
        body += '<rect x="100" y="14" width="10" height="20" rx="2" fill="#9ad1f5"/><rect x="6" y="31" width="108" height="3" fill="#fff"/>' + wheels([26, 94]);
        break;
      case 'truck':
        body = `<rect x="4" y="4" width="80" height="38" rx="3" fill="#eef1f4" ${S1}/><rect x="4" y="30" width="80" height="5" fill="${c}"/>`;
        body += cabR(c) + wheels([18, 36, 100]);
        break;
      case 'tanker':
        body = `<rect x="4" y="12" width="80" height="28" rx="14" fill="#cfd8dc" ${S1}/>`;
        for (let x = 20; x < 80; x += 15) body += `<line x1="${x}" y1="13" x2="${x}" y2="39" stroke="#90a4ae" stroke-width="1.5"/>`;
        body += '<rect x="8" y="18" width="72" height="3" fill="#eceff1"/><rect x="40" y="8" width="10" height="5" fill="#90a4ae"/>';
        body += cabR(c) + wheels([20, 40, 100]);
        break;
      case 'tow':
        body = `<rect x="6" y="32" width="78" height="8" fill="#6c757d" ${S1}/>`;
        body += '<line x1="62" y1="32" x2="22" y2="10" stroke="#ffb703" stroke-width="4" stroke-linecap="round"/>';
        body += '<line x1="22" y1="10" x2="22" y2="24" stroke="#222" stroke-width="1.5"/><path d="M19 24 q3 5 6 0" fill="none" stroke="#222" stroke-width="2"/>';
        body += cabR(c) + '<rect x="94" y="6" width="12" height="4" rx="1" fill="#ffb703"/>' + wheels([30, 100]);
        break;
      case 'fire':
        body = `<rect x="6" y="14" width="80" height="30" rx="3" fill="${c}" ${S1}/>`;
        body += cabR(c) + '<rect x="8" y="8" width="76" height="5" fill="#ccc"/>';
        for (let x = 12; x < 84; x += 8) body += `<line x1="${x}" y1="8" x2="${x}" y2="13" stroke="#888"/>`;
        body += '<rect x="8" y="30" width="78" height="3" fill="#ffd60a"/><rect x="96" y="6" width="10" height="4" rx="1" fill="#3a86ff"/>' + wheels([24, 98]);
        break;
      case 'race':
        body = `<path d="M6 42 V34 Q8 28 20 28 L40 22 Q48 18 60 18 H70 Q80 18 90 26 L112 32 Q116 34 116 42 Z" fill="${c}" ${S1}/>`;
        body += '<path d="M46 24 Q52 21 60 21 H68 Q74 21 80 26 Z" fill="#9ad1f5"/><rect x="4" y="22" width="12" height="4" fill="#222"/>';
        body += '<rect x="6" y="33" width="110" height="3" fill="#ffd60a"/>' + wheels([28, 96]);
        break;
      default: {
        body = `<path d="M8 44 V30 Q10 24 24 24 L38 13 Q42 10 50 10 H74 Q82 10 88 20 L106 25 Q113 27 113 34 V44 Z" fill="${c}" ${S1}/>`;
        body += '<path d="M42 15 Q45 13 50 13 H60 V23 H32 Z" fill="#9ad1f5"/><path d="M64 13 H74 Q79 13 83 22 H64 Z" fill="#9ad1f5"/>';
        if (v.kind === 'police') {
          body += '<rect x="8" y="30" width="105" height="5" fill="#1d4ed8"/><rect x="8" y="35" width="105" height="2" fill="#d0021b"/><rect x="54" y="5" width="14" height="5" rx="1" fill="#3a86ff"/>';
          body += '<text x="66" y="29" font-size="5.5" font-family="Arial" font-weight="bold" fill="#1d4ed8" text-anchor="middle">POLICE</text>';
        }
        body += wheels([28, 92]);
      }
    }
    return `<svg class="veh-side" viewBox="0 0 120 56" aria-hidden="true">${body}</svg>`;
  }

  function clockSVG(hh, mm, annotated) {
    let s = '<svg class="clock" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56" fill="#fff" stroke="#1d3557" stroke-width="5"/>';
    for (let i = 1; i <= 12; i++) {
      const a = (i * Math.PI) / 6;
      const x = 60 + 44 * Math.sin(a), y = 60 - 44 * Math.cos(a) + 5;
      const strong = annotated && (i === 12 || i === 6);
      s += `<text x="${x.toFixed(1)}" y="${y.toFixed(1)}" font-size="${strong ? 15 : 13}" text-anchor="middle" font-family="Arial" font-weight="bold" fill="${strong ? '#d0021b' : '#1d3557'}">${i}</text>`;
    }
    const hourAngle = (((hh % 12) + mm / 60) * Math.PI) / 6;
    const minAngle = (mm * Math.PI) / 30;
    const hx = 60 + 26 * Math.sin(hourAngle), hy = 60 - 26 * Math.cos(hourAngle);
    const mx = 60 + 40 * Math.sin(minAngle), my = 60 - 40 * Math.cos(minAngle);
    s += `<line x1="60" y1="60" x2="${hx.toFixed(1)}" y2="${hy.toFixed(1)}" stroke="#1d3557" stroke-width="7" stroke-linecap="round"/>`;
    s += `<line x1="60" y1="60" x2="${mx.toFixed(1)}" y2="${my.toFixed(1)}" stroke="${annotated ? '#2a9d8f' : '#1d3557'}" stroke-width="4" stroke-linecap="round"/>`;
    return s + '<circle cx="60" cy="60" r="4" fill="#d0021b"/></svg>';
  }

  /* Billet stylisé (pas une reproduction) : 5 € gris-vert/bleu pâle avec pont, 10 € rouge-corail avec arche.
   * Formats réels proportionnels : 120 × 62 mm et 127 × 67 mm. Aucune id SVG (pas de conflit entre copies). */
  function billSVG(value) {
    const five = value === 5, twenty = value === 20;
    const W = five ? 120 : twenty ? 134 : 127, H = five ? 62 : twenty ? 72 : 67;
    const bg = five ? '#c4d3cf' : twenty ? '#a9c8ef' : '#f0a090', light = five ? '#dbe6e9' : twenty ? '#d3e4f9' : '#f8c3b6', deep = five ? '#7f9fae' : twenty ? '#3b6fb0' : '#c8553f', ink = five ? '#24465a' : twenty ? '#173e73' : '#7a1f14';
    let s = `<svg class="bill-svg" viewBox="0 0 ${W} ${H}" aria-hidden="true">`;
    s += `<rect x="0.5" y="0.5" width="${W - 1}" height="${H - 1}" rx="4" fill="${bg}" stroke="${deep}"/>`;
    s += `<rect x="0.5" y="${H * 0.55}" width="${W - 1}" height="${H * 0.45 - 1}" rx="4" fill="${light}" opacity=".6"/>`;
    s += `<rect x="4" y="4" width="${W - 8}" height="${H - 8}" rx="2" fill="none" stroke="${deep}" stroke-width=".6" opacity=".6"/>`;
    // Motif : pont à arches (5 €) ou grande arche romane (10 €).
    if (five) {
      s += `<rect x="12" y="30" width="54" height="5" fill="${deep}"/>`;
      for (let i = 0; i < 3; i++) {
        const x = 14 + i * 17;
        s += `<path d="M${x} 50 V38 Q${x + 7.5} 31 ${x + 15} 38 V50 Z" fill="${deep}" opacity=".75"/>`;
        s += `<path d="M${x + 3} 50 V40 Q${x + 7.5} 35 ${x + 12} 40 V50 Z" fill="${light}"/>`;
      }
      s += `<line x1="10" y1="51" x2="68" y2="51" stroke="${deep}" stroke-width="1.5"/>`;
    } else if (twenty) { // fenêtre gothique à deux lancettes
      s += `<path d="M16 62 V34 Q16 14 28 10 Q40 14 40 34 V62 Z" fill="${deep}" opacity=".8"/><path d="M42 62 V34 Q42 14 54 10 Q66 14 66 34 V62 Z" fill="${deep}" opacity=".8"/>`;
      s += `<path d="M20 62 V35 Q20 19 28 15 Q36 19 36 35 V62 Z" fill="${light}"/><path d="M46 62 V35 Q46 19 54 15 Q62 19 62 35 V62 Z" fill="${light}"/><circle cx="41" cy="12" r="5" fill="${light}" stroke="${deep}"/>`;
    } else {
      s += `<path d="M18 56 V30 Q36 10 54 30 V56 Z" fill="${deep}" opacity=".8"/>`;
      s += `<path d="M24 56 V32 Q36 18 48 32 V56 Z" fill="${light}"/>`;
      s += `<rect x="15" y="54" width="42" height="4" fill="${deep}"/><rect x="16" y="28" width="4" height="27" fill="${deep}"/><rect x="52" y="28" width="4" height="27" fill="${deep}"/>`;
    }
    // Bande argentée (hologramme) avec reflets.
    const sx = W * 0.62;
    s += `<rect x="${sx}" y="0.5" width="9" height="${H - 1}" fill="#c9ced4"/>`;
    s += `<rect x="${sx + 1.5}" y="0.5" width="2" height="${H - 1}" fill="#f4f6f8"/><rect x="${sx + 6}" y="0.5" width="1.5" height="${H - 1}" fill="#9aa1a9"/>`;
    for (let y = 10; y < H - 6; y += 14) s += `<ellipse cx="${sx + 4.5}" cy="${y}" rx="3" ry="4" fill="#e8f0ff" opacity=".8"/>`;
    // Cercle de 12 étoiles.
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      s += `<circle cx="${(W * 0.84 + 7 * Math.cos(a)).toFixed(1)}" cy="${(14 + 7 * Math.sin(a)).toFixed(1)}" r="1.1" fill="#ffcc00"/>`;
    }
    // Chiffres bien lisibles dans les coins + grand chiffre.
    s += `<text x="7" y="17" font-family="Arial, sans-serif" font-weight="bold" font-size="13" fill="${ink}">${value} €</text>`;
    s += `<text x="${W - 6}" y="${H - 6}" text-anchor="end" font-family="Arial, sans-serif" font-weight="bold" font-size="13" fill="${ink}">${value} €</text>`;
    s += `<text x="${W * 0.84}" y="${H * 0.68}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="${five ? 26 : 22}" fill="${ink}">${value}</text>`;
    s += `<text x="${W * 0.4}" y="${H - 5}" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="5" letter-spacing="1" fill="${ink}" opacity=".8">EURO</text>`;
    return s + '</svg>';
  }

  /* Pièces 1 € / 2 € rondes et métalliques ; billets 5 € / 10 € rectangulaires. */
  function moneyEl(value, props) {
    if (value >= 5) {
      return h('span', Object.assign({ class: `money bill m${value}`, role: 'img', 'aria-label': `Billet de ${value} euros`, html: billSVG(value) }, props || {}));
    }
    return h('span', Object.assign({ class: `money coin m${value}`, role: 'img', 'aria-label': `Pièce de ${value} euro${value > 1 ? 's' : ''}` }, props || {}),
      h('span', { class: 'money-val', text: value + ' €' }));
  }

  /* Signalétique européenne (skill game-feel-vehicules §1). */
  function highwaySign(route, dest) {
    return h('div', { class: 'sign-highway' },
      h('div', { class: 'shields' },
        route.roads.map((r) => h('span', { class: 'shield-a', text: r })),
        route.euro.map((e) => h('span', { class: 'shield-e', text: e }))),
      h('div', { class: 'sign-dest', text: dest }),
      route.tunnel ? h('div', { class: 'sign-tunnel', text: '🚆 ' + route.tunnel + ' (tunnel sous la Manche)' }) : null,
      route.ferry ? h('div', { class: 'sign-tunnel', text: '⛴️ ' + route.ferry }) : null,
      route.bridge ? h('div', { class: 'sign-tunnel', text: '🌉 ' + route.bridge }) : null,
      h('div', { class: 'sign-km', text: route.km + ' km' }));
  }
  /* Panneau de frontière : bleu, cercle de 12 étoiles de l'Union européenne (pays membres)
   * ou drapeau du pays (Suisse, Royaume-Uni), nom officiel dans la langue du pays, puis nom en français. */
  function euStars(size) {
    let s = `<svg class="eu-stars" viewBox="0 0 100 100" width="${size}" height="${size}" aria-hidden="true">`;
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6, x = 50 + 38 * Math.sin(a), y = 50 - 38 * Math.cos(a);
      let d = '';
      for (let k = 0; k < 10; k++) {
        const r = k % 2 ? 3.4 : 8.5, b = (k * Math.PI) / 5;
        d += (k ? 'L' : 'M') + (x + r * Math.sin(b)).toFixed(1) + ' ' + (y - r * Math.cos(b)).toFixed(1);
      }
      s += `<path d="${d}Z" fill="#ffcc00"/>`;
    }
    return s + '</svg>';
  }
  function borderSign(city) {
    const eu = EU.includes(city.code);
    return h('div', { class: 'sign-border', role: 'img', 'aria-label': `Frontière : bienvenue en ${city.country}` },
      h('div', { class: 'sign-border-emblem', html: eu ? euStars(64) : flagSVG(city.code) }),
      h('div', { class: 'sign-border-text' },
        h('span', { class: 'sign-border-local', text: BORDER_NAMES[city.code] || city.country.toUpperCase() }),
        h('b', { text: city.country })));
  }
  function speedSign(code) {
    const sp = SPEED[code];
    return sp.advisory
      ? h('div', { class: 'sign-advisory', title: 'Vitesse conseillée', text: sp.speed })
      : sp.unit
        ? h('div', { class: 'sign-speed mph', title: 'Vitesse maximale (en miles par heure)' }, h('span', { text: sp.speed }), h('small', { text: sp.unit }))
        : h('div', { class: 'sign-speed', title: 'Vitesse maximale', text: sp.speed });
  }
  function kmMarker(km, state, unit) {
    return h('div', { class: 'km-marker ' + (state || '') }, h('span', { class: 'km-top' }), h('b', { text: km }), h('small', { text: unit || 'km' }));
  }
  /* Pictogrammes blancs des panneaux ronds bleus français (chemin piéton, piste cyclable). */
  const PICTO = {
    walk: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="21" cy="7" r="3.6" fill="#fff"/><path d="M20 12 L17 23 L22 28 L21 36 M17 23 L13 35 M19 14 L26 20 M19 14 L13 20" fill="none" stroke="#fff" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    bike: '<svg viewBox="0 0 40 40" aria-hidden="true"><circle cx="10" cy="26" r="7" fill="none" stroke="#fff" stroke-width="2.8"/><circle cx="30" cy="26" r="7" fill="none" stroke="#fff" stroke-width="2.8"/><path d="M10 26 L16 15 H27 L30 26 M16 15 L20 26 L27 15 M14 11 h5 M27 15 L25 9 h4" fill="none" stroke="#fff" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'
  };
  /* Panneau rond bleu à la place de la limitation de vitesse quand on marche ou pédale. */
  function mountSign(code) {
    const k = mountKind();
    if (k === 'car') return speedSign(code);
    return h('div', { class: 'sign-round-blue', role: 'img', title: k === 'walk' ? 'Chemin pour piétons' : 'Piste cyclable', 'aria-label': k === 'walk' ? 'Chemin pour piétons' : 'Piste cyclable', html: PICTO[k] });
  }
  /* Jalonnement local (piétons, vélos) : panneau blanc à texte vert, comme les véloroutes françaises. */
  function localSign(route, dest) {
    const k = mountKind() === 'walk' ? 'walk' : 'bike';
    return h('div', { class: 'sign-local' },
      h('div', { class: 'sign-local-top' }, h('span', { class: 'sign-local-pic', html: PICTO[k] }), h('span', { class: 'sign-path', text: route.path })),
      h('div', { class: 'sign-dest', text: dest }),
      h('div', { class: 'sign-km', text: distText(route.km) }));
  }
  const destSign = (route, dest) => (MAP.travel === 'local' ? localSign(route, dest) : highwaySign(route, dest));
  const routeName = (route) => (route.path || route.roads.concat(route.euro).join(' '));

  const garageVehicle = () => VEHICLES.find((v) => v.id === S.vehicle) || VEHICLES[0];
  const currentVehicle = () => (mountKind() === 'car' ? garageVehicle() : MOUNTS[mountKind()]);

  /* ================= Carte interactive de l'Europe ================= */
  /* Repère SVG : les % des données sont convertis en unités (largeur = MAP_RATIO × hauteur). */
  const pt = (c) => ({ x: (c.x * VB_W) / 100, y: (c.y * VB_H) / 100 });
  const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const f1 = (n) => n.toFixed(1);

  /* Tracé d'une autoroute : courbe quadratique, orientée de la ville `fromId` vers l'autre. */
  function routeGeom(route, fromId, project = pt) {
    const A = project(cityById(route.a)), B = project(cityById(route.b));
    const dx = B.x - A.x, dy = B.y - A.y, len = Math.hypot(dx, dy);
    const c = { x: (A.x + B.x) / 2 - (dy / len) * route.bend * len, y: (A.y + B.y) / 2 + (dx / len) * route.bend * len };
    return fromId === route.b ? { p0: B, c, p1: A } : { p0: A, c, p1: B };
  }
  const qAt = (g, t) => lerp(lerp(g.p0, g.c, t), lerp(g.c, g.p1, t), t);
  function qAngle(g, t) {
    const d = { x: 2 * (1 - t) * (g.c.x - g.p0.x) + 2 * t * (g.p1.x - g.c.x), y: 2 * (1 - t) * (g.c.y - g.p0.y) + 2 * t * (g.p1.y - g.c.y) };
    return (Math.atan2(d.y, d.x) * 180) / Math.PI + 90; // la voiture dessinée regarde vers le haut
  }
  const qPath = (g) => `M${f1(g.p0.x)} ${f1(g.p0.y)} Q${f1(g.c.x)} ${f1(g.c.y)} ${f1(g.p1.x)} ${f1(g.p1.y)}`;
  /* Portion déjà parcourue [0, t] (algorithme de De Casteljau). */
  function qPart(g, t) {
    const q0 = lerp(g.p0, g.c, t), r = qAt(g, t);
    return `M${f1(g.p0.x)} ${f1(g.p0.y)} Q${f1(q0.x)} ${f1(q0.y)} ${f1(r.x)} ${f1(r.y)}`;
  }
  /* Marqueur en image : profil à plat sur ses roues, tourné vers la droite ; vers la gauche, on le retourne (jamais à l'envers)
   * et on n'incline que de ±28° pour suivre la route. */
  function markTf(p, angle) {
    const hd = ((angle - 90 + 540) % 360) - 180;          // cap en degrés, dans ]-180, 180]
    const left = Math.abs(hd) > 90;
    const rel = left ? hd - Math.sign(hd) * 180 : hd;      // écart par rapport à l'horizontale, dans [-90, 90]
    const tilt = Math.max(-28, Math.min(28, rel));
    return `translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(tilt)}) scale(${left ? -1 : 1} 1)`;
  }
  const carTf = (p, angle) => (vehImgReady(currentVehicle()) ? markTf(p, angle) : `translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(angle)})`);
  /* k = largeur de l'image en multiples de w : plus grande sur la carte de choix et de trajet que sur la petite carte. */
  function carMarkup(p, angle, w, still, k) {
    const veh = currentVehicle();
    if (vehImgReady(veh)) {
      const iw = w * (k || 3.4), ih = iw * 56 / 120;
      return `<g class="map-car" transform="${markTf(p, still ? 90 : angle)}"><ellipse cx="0" cy="${f1(ih / 2 - 0.5)}" rx="${f1(iw * 0.38)}" ry="${f1(ih * 0.09)}" fill="#0000002e"/>` +
        `<image href="${vehHref(veh)}" x="${f1(-iw / 2)}" y="${f1(-ih / 2)}" width="${f1(iw)}" height="${f1(ih)}" preserveAspectRatio="xMidYMax meet"/></g>`;
    }
    probeVehImg(veh);
    const hgt = w * 2.25;
    const inner = vehicleTop(currentVehicle()).replace('<svg ', `<svg x="${f1(-w / 2)}" y="${f1(-hgt / 2)}" width="${w}" height="${f1(hgt)}" `);
    return `<g class="map-car" transform="translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(angle)})">${inner}</g>`;
  }

  /* Zone cliquable d'une ville : la plus grande possible sans empiéter sur la voisine la plus proche. */
  function hitRadius(c) {
    const p = pt(c);
    let d = Infinity;
    CITIES.forEach((o) => { if (o !== c) { const q = pt(o); d = Math.min(d, Math.hypot(p.x - q.x, p.y - q.y)); } });
    return Math.max(20, Math.min(46, d / 2));
  }
  /* Boîtes [x, y, w, h] approximatives pour éviter les chevauchements sur la carte. */
  const hit = (a, b) => a[0] < b[0] + b[2] && b[0] < a[0] + a[2] && a[1] < b[1] + b[3] && b[1] < a[1] + a[3];
  function labelBox(c, side, font, extra) {
    const p = pt(c);
    const w = c.name.length * font * 0.6, off = font * 0.8 + extra;
    // Côtés : left, right, above, below, et en diagonale nw, ne, sw, se (zones denses).
    const up = side === 'above' || side === 'nw' || side === 'ne', down = side === 'below' || side === 'sw' || side === 'se';
    const toLeft = side === 'left' || side === 'nw' || side === 'sw', toRight = side === 'right' || side === 'ne' || side === 'se';
    const diag = (up || down) && (toLeft || toRight);
    const x = diag ? p.x + (toLeft ? 1 : -1) * font * 0.25 : toLeft ? p.x - off : toRight ? p.x + off : p.x;
    const y = up ? p.y - off - font * 0.2 : down ? p.y + off + font * 0.75 : p.y + font * 0.33;
    const anchor = toLeft ? 'end' : toRight ? 'start' : 'middle';
    const bx = anchor === 'end' ? x - w : anchor === 'start' ? x : x - w / 2;
    return { x, y, anchor, font, box: [bx - 4, y - font * 0.82, w + 8, font * 1.05] };
  }
  function layoutMap(mode, here, near, font, legGeom, t, frame) {
    const M = 5; // marge intérieure : le rendu du texte déborde un peu de la boîte estimée
    const outside = (b) => b[0] < frame[0] + M || b[1] < frame[1] + M || b[0] + b[2] > frame[0] + frame[2] - M || b[1] + b[3] > frame[1] + frame[3] - M;
    const startId = mode !== 'start' ? (S.leg ? S.leg.from : here) : null; // ville entourée de l'anneau bleu
    const obstacles = CITIES.map((c) => { const p = pt(c), r = c.id === startId ? 28 : 16; return { id: c.id, box: [p.x - r, p.y - r, 2 * r, 2 * r] }; });
    const carAt = (legGeom && (mode === 'travel' || mode === 'mini')) ? qAt(legGeom, t) : (here && mode !== 'start' ? pt(cityById(here)) : null);
    const carW = mode === 'mini' ? font * 1.2 : 30;
    // Sur la route, la voiture est tournée dans le sens du trajet : on réserve un carré autour d'elle.
    const moving = legGeom && (mode === 'travel' || mode === 'mini');
    if (carAt && vehImgReady(currentVehicle())) { // marqueur en image : large et plat
      const iw = (mode === 'mini' ? carW : moving ? 38 : 30) * (mode === 'mini' ? 1.9 : moving ? 3.4 : 2.3), ih = iw * 56 / 120;
      obstacles.push({ id: 'car', box: [carAt.x - iw / 2, carAt.y - ih / 2 - 2, iw, ih + 4] });
    } else if (carAt) obstacles.push({ id: 'car', box: moving ? [carAt.x - carW * 1.12, carAt.y - carW * 1.12, carW * 2.25, carW * 2.25] : [carAt.x - carW / 2, carAt.y - carW * 1.12, carW, carW * 2.25] });
    const shown = CITIES.filter((c) => mode !== 'mini' || (S.leg && (c.id === S.leg.from || c.id === S.leg.to)));
    // Ville actuelle et voisines d'abord : ce sont elles qu'il faut lire en priorité.
    const prio = (c) => (c.id === here ? 0 : near.some((n) => n.city.id === c.id) ? 1 : 2);
    shown.sort((a, b) => prio(a) - prio(b));
    const placed = [], labels = {}, owner = [];
    // Anti-distraction : en choix de destination ou en trajet, les villes hors jeu ont un nom plus petit,
    // et il disparaît plutôt que de chevaucher quoi que ce soit.
    const secondary = (c) => (mode === 'choose' || mode === 'travel') && prio(c) === 2 && !(S.leg && c.id === S.leg.to);
    shown.forEach((c) => {
      // Pousser l'étiquette hors de la voiture garée, ou hors du halo jaune d'une destination possible.
      const extra = c.id === here && mode !== 'start' ? 18 : prio(c) === 1 ? 12 : 0;
      const cf = secondary(c) ? Math.round(font * 0.78) : font;
      const sides = [c.label, 'right', 'left', 'above', 'below', 'nw', 'ne', 'sw', 'se'].filter((v, i, a) => a.indexOf(v) === i);
      // Côtés préférés, puis les mêmes un peu plus éloignés ; sinon le moins encombré.
      const tries = sides.map((sd) => [sd, extra]).concat(sides.map((sd) => [sd, extra + 16]));
      let best = null, bestScore = Infinity;
      for (const [side, ex] of tries) {
        const L = labelBox(c, side, cf, ex);
        const score = (outside(L.box) ? 5 : 0) + placed.filter((b) => hit(b, L.box)).length * 3 +
          obstacles.filter((o) => o.id !== c.id && hit(o.box, L.box)).length;
        if (score < bestScore) { best = L; bestScore = score; }
        if (!score) break;
      }
      if (bestScore > 0 && secondary(c)) return;
      labels[c.id] = best;
      placed.push(best.box);
      owner.push(c);
    });
    // Coches vertes des villes visitées : dans le coin libre le plus proche (en haut à droite si possible).
    const checks = {};
    CITIES.forEach((c) => {
      if (!S.visited.includes(c.id)) return;
      const p = pt(c), co = c.id === here && mode !== 'start' ? 24 : 13;
      let best = null, bestScore = Infinity;
      const spots = [[1, -1], [-1, -1], [1, 1], [-1, 1], [1.35, 0], [-1.35, 0], [0, -1.35], [0, 1.35]];
      for (const [sx, sy] of spots.concat(spots.map(([x, y]) => [x * 1.6, y * 1.6]))) {
        const box = [p.x + sx * co - 11, p.y + sy * co - 11, 22, 22];
        const score = placed.filter((b) => hit(b, box)).length * 3 + obstacles.filter((o) => o.id !== c.id && hit(o.box, box)).length;
        if (score < bestScore) { best = { x: p.x + sx * co, y: p.y + sy * co, box }; bestScore = score; }
        if (!score) break;
      }
      // Pas de coin libre : on retire plutôt le nom d'une ville hors jeu qui la gêne.
      if (bestScore > 0) {
        for (let i = placed.length - 1; i >= 0; i--) {
          if (hit(placed[i], best.box) && secondary(owner[i])) { delete labels[owner[i].id]; placed.splice(i, 1); owner.splice(i, 1); }
        }
      }
      checks[c.id] = best;
      obstacles.push({ id: 'check:' + c.id, box: best.box });
    });
    return { labels, checks };
  }

  /* opts.mode : 'start' (choisir le départ), 'choose' (choisir la destination),
   * 'travel' (trajet en cours), 'mini' (petite carte du trajet pendant les questions). */
  const mapPoint = c => pt((ERM.Atlas && c.geo) || c);
  function mapSVG(opts) {
    const { mode } = opts;
    const atlas = ERM.Atlas;
    const project = mapPoint;
    const here = S.current;
    const near = mode === 'choose' ? neighbors(here) : [];
    const nearIds = new Set(near.map((n) => n.city.id));
    const legRoute = S.leg ? routeBetween(S.leg.from, S.leg.to) : null;
    const legGeom = legRoute ? routeGeom(legRoute, S.leg.from, project) : null;
    let vb = `0 0 ${VB_W} ${VB_H}`;
    let miniFont = 38, miniCar = 46; // tailles adaptées à la zone affichée sur la petite carte
    let frame = [0, 0, VB_W, VB_H];
    if (mode === 'mini' && legGeom) {
      const xs = [legGeom.p0.x, legGeom.p1.x, legGeom.c.x], ys = [legGeom.p0.y, legGeom.p1.y, legGeom.c.y];
      // Bandeau très large et bas : la petite carte ne doit pas voler la place de la question.
      const padX = 210, padY = 80, ratio = 3.2;
      const dx = Math.max(...xs) - Math.min(...xs), dy = Math.max(...ys) - Math.min(...ys);
      const w = atlas ? Math.max(12, dx * 1.65, dy * ratio * 2.15)
        : Math.max(dx + padX * 2, (dy + padY * 2) * ratio, 760);
      const hh = w / ratio; // un minimum de largeur : les noms ne recouvrent pas le marcheur
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
      vb = `${f1(cx - w / 2)} ${f1(cy - hh / 2)} ${f1(w)} ${f1(hh)}`;
      frame = [cx - w / 2, cy - hh / 2, w, hh];
      miniFont = Math.round(Math.max(38, w / 20));
      miniCar = atlas ? w / 17 : Math.round(Math.max(46, w / 16));
    }
    let m = `<svg class="map map-${mode} map-of-${MAP.id}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><title>Carte : ${MAP.name}</title>`;
    m += `<rect x="-2000" y="-2000" width="${VB_W + 4000}" height="${VB_H + 4000}" fill="#d6ebf7"/>`;
    if (atlas) {
      // La marge de 20 % permet de fondre les bords hors du territoire utile.
      m += `<image class="terrain" href="${atlas.background(MAP.id)}" x="${-.2*VB_W}" y="-200" width="${1.4*VB_W}" height="1400" preserveAspectRatio="none"/>`;
      for (const river of MAP.decor?.rivers || []) {
        const points = river.points.map(c => project(c)).map(p => f1(p.x)+','+f1(p.y)).join(' ');
        m += `<polyline class="river" points="${points}" fill="none" stroke-width="${river.width/2}"/>`;
      }
    } else {
      // Pays : teintes douces et frontières fines, découpés par le contour des terres ; puis le trait de côte.
      const pts = (poly) => poly.map((c) => { const q = pt(c); return f1(q.x) + ',' + f1(q.y); }).join(' ');
      const clipId = 'land-clip-' + mode + '-' + MAP.id;
      if (MAP.clip) m += `<defs><clipPath id="${clipId}">${LAND.map((poly) => `<polygon points="${pts(poly)}"/>`).join('')}</clipPath></defs>`;
      if (MAP.landFill) m += `<g class="land">${LAND.map((poly) => `<polygon points="${pts(poly)}"/>`).join('')}</g>`;
      m += `<g class="countries"${MAP.clip ? ` clip-path="url(#${clipId})"` : ''}>`;
      COUNTRIES.forEach((c) => { m += `<polygon class="country" data-country="${c.code}" points="${pts(c.points)}" fill="${c.fill}"/>`; });
      m += '</g>';
      // Carte de France : la France, aux côtes détaillées, par-dessus ses voisins grisés.
      (MAP.overlay || []).forEach((c) => { m += `<polygon class="country main-country" data-country="${c.code}" points="${pts(c.points)}" fill="${c.fill}"/>`; });
      if (MAP.coast) m += `<g class="coast">${LAND.map((poly) => `<polygon points="${pts(poly)}"/>`).join('')}</g>`;
      // Décor calme (Alsace) : massif des Vosges, Rhin et Ill ; puis les noms des mers, pays et reliefs.
      const D = MAP.decor || {};
      (D.hills || []).forEach((hl) => { m += `<polygon class="hills" points="${pts(hl.points)}" fill="${hl.fill}"/>`; });
      (D.peaks || []).forEach((pk) => { const q = pt(pk); m += `<path class="peak" d="M${f1(q.x - 22)} ${f1(q.y + 14)} L${f1(q.x)} ${f1(q.y - 16)} L${f1(q.x + 22)} ${f1(q.y + 14)} Z"/>`; });
      (D.rivers || []).forEach((rv) => { m += `<polyline class="river" points="${pts(rv.points)}" fill="none" stroke="#9fcbe8" stroke-width="${rv.width}" stroke-linecap="round" stroke-linejoin="round"/>`; });
      (D.labels || []).forEach((lb) => { const q = pt(lb); m += `<text class="decor-label" x="${f1(q.x)}" y="${f1(q.y)}" text-anchor="middle">${lb.text}</text>`; });
    }
    // Les traversées en ferry sont en pointillés (la voiture monte sur un bateau).
    const dash = (r, w) => (r.ferry ? ` stroke-dasharray="${w * 1.6} ${w * 1.4}"` : '');
    // Toutes les autoroutes, discrètes.
    ROUTES.forEach((r) => {
      if (r === legRoute && (mode === 'travel' || mode === 'mini')) return;
      if (mode === 'choose' && near.some((n) => n.route === r)) return;
      // Chemins pas encore accessibles (chapitre 1) : très estompés.
      const open = allowed(r.a) && allowed(r.b);
      m += `<path d="${qPath(routeGeom(r, r.a, project))}" fill="none" stroke="#a7afb8" stroke-width="7" stroke-linecap="round"${dash(r, 7)} opacity="${!open ? 0.22 : mode === 'choose' ? 0.45 : 0.7}"/>`;
    });
    // Autoroutes qui partent de la ville actuelle : elles s'illuminent.
    near.forEach(({ route }) => {
      const g = routeGeom(route, here, project);
      m += `<path d="${qPath(g)}" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>`;
      m += `<path data-target="${route.a===here?route.b:route.a}" class="route-lit" d="${qPath(g)}" fill="none" stroke="#f4a261" stroke-width="14" stroke-linecap="round"${dash(route, 14)}/>`;
    });
    // Placement sans chevauchement des noms de villes et des coches. Pas de cartouches sur la carte :
    // les numéros d'autoroute sont sur les grands panneaux bleus sous la carte (anti-distraction).
    const layout = atlas ? null : layoutMap(mode, here, near, mode === 'mini' ? miniFont : 27, legGeom, opts.t || 0, frame);
    // Trajet en cours : partie parcourue en bleu.
    if (legGeom && (mode === 'travel' || mode === 'mini')) {
      m += `<path d="${qPath(legGeom)}" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>`;
      m += `<path d="${qPath(legGeom)}" fill="none" stroke="#f4a261" stroke-width="14" stroke-linecap="round"${dash(legRoute, 14)}/>`;
      m += `<path class="route-done" d="${qPart(legGeom, opts.t || 0)}" fill="none" stroke="#0055a4" stroke-width="14" stroke-linecap="round"/>`;
    }
    // Villes.
    CITIES.forEach((c) => {
      const p = project(c);
      const visited = S.visited.includes(c.id);
      const isHere = c.id === here && mode !== 'start';
      const onLeg = S.leg && (c.id === S.leg.from || c.id === S.leg.to);
      if (atlas && mode === 'mini' && !onLeg) return;
      const locked = !allowed(c.id);
      const dim = locked || (mode === 'choose' && !nearIds.has(c.id) && !isHere) || (mode === 'mini' && !onLeg);
      const selectable = (mode === 'start' && !locked) || (mode === 'choose' && nearIds.has(c.id)) || (mode === 'travel' && S.leg && c.id === S.leg.to);
      let g = `<g class="town ${mode === 'mini' && !isHere ? 'picked ' : ''}${isHere ? 'current ' : ''}${locked ? 'locked' : selectable ? 'reachable' : isHere ? 'origin' : 'distant'}${visited ? ' visited' : ''}" data-id="${c.id}" opacity="${locked ? 0.35 : dim ? 0.45 : 1}">`;
      // Ville de départ : anneau bleu fixe (le halo jaune pulsant est réservé aux voisines accessibles).
      const isStart = mode !== 'start' && c.id === (S.leg ? S.leg.from : here);
      if (isStart) g += `<circle class="start-ring" cx="${f1(p.x)}" cy="${f1(p.y)}" r="25" fill="none" stroke="#0055a4" stroke-width="6"/>`;
      g += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${isHere ? 16 : 11}" fill="${visited ? '#0055a4' : '#fff'}" stroke="#1d3557" stroke-width="4"/>`;
      if (visited && !atlas) {
        const ck = layout.checks[c.id]; // la coche reste visible à côté de la voiture garée
        g += `<g transform="translate(${f1(ck.x)} ${f1(ck.y)}) scale(.82)"><circle r="13" fill="#2a9d8f" stroke="#fff" stroke-width="3"/><path d="M-6 0 l4 5 l8 -10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      }
      if (locked && mode !== 'mini') g += `<path class="padlock" transform="translate(${f1(p.x)} ${f1(p.y)})" d="M-5 0v-4a5 5 0 0 1 10 0v4M-7 0h14v8h-14Z"/>`;
      const lab = atlas ? { x:p.x, y:p.y, font:14, anchor:'middle' } : layout.labels[c.id];
      if (lab) {
        g += `<text class="city-label" data-city="${c.id}" x="${f1(lab.x)}" y="${f1(lab.y)}" font-size="${lab.font}" font-weight="bold" text-anchor="${lab.anchor}" font-family="Trebuchet MS, Arial, sans-serif" fill="#1d3557" paint-order="stroke" stroke="#fff" stroke-width="8" stroke-linejoin="round">${c.name}</text>`;
      }
      g += '</g>';
      if (selectable) {
        const near1 = near.find((n) => n.city.id === c.id);
        const aria = mode === 'start' ? `Partir de ${c.name}`
          : near1 ? `Aller à ${c.name} par ${routeName(near1.route)}, ${distText(near1.route.km)}`
            : `Continuer vers ${c.name}`;
        // Pulsation lumineuse sur les destinations possibles (pas sur les 12 villes du choix de départ).
        const pulse = mode !== 'start';
        g += `<g class="city-btn${pulse ? ' pulse-city' : ''}" data-city="${c.id}" tabindex="0" role="button" aria-label="${aria}">` +
          (pulse ? `<circle class="halo" cx="${f1(p.x)}" cy="${f1(p.y)}" r="22" fill="#ffd60a"/>` : '') +
          `<circle class="ring" cx="${f1(p.x)}" cy="${f1(p.y)}" r="${pulse ? 23 : 19}" fill="none" stroke="#ffb703" stroke-width="${pulse ? 7 : 5}"/>` +
          `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(hitRadius(c))}" fill="transparent"/></g>`;
      }
      // Ville déjà explorée (hors destinations) : un clic rouvre sa carte postale.
      else if (mode === 'choose' && visited) {
        g += `<g class="pc-btn" data-city="${c.id}" tabindex="0" role="button" aria-label="Revoir la carte postale de ${c.name}">` +
          `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(hitRadius(c))}" fill="transparent"/></g>`;
      }
      m += g;
    });
    // La voiture : garée en ville, ou sur l'autoroute pendant un trajet.
    if (legGeom && (mode === 'travel' || mode === 'mini')) {
      const t = opts.t || 0;
      m += carMarkup(qAt(legGeom, t), qAngle(legGeom, t), mode === 'mini' ? miniCar : 38, false, mode === 'mini' ? 1.9 : 3.4);
    } else if (here && mode !== 'start') {
      m += carMarkup(project(cityById(here)), 0, 30, true, 2.3);
    }
    return m + '</svg>';
  }

  function bindCityButtons(root, onPick) {
    root.querySelectorAll('.city-btn').forEach((el) => {
      el.addEventListener('click', () => onPick(el.dataset.city));
      el.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPick(el.dataset.city); }
      });
    });
  }

  /* Compteur d'exploration de la carte active (au chapitre 1 : les 4 lieux de Strasbourg). */
  function exploredText() {
    const pool = CITIES.filter((c) => allowed(c.id));
    const n = S.visited.filter((id) => pool.some((c) => c.id === id)).length;
    return MAP.travel === 'local' ? `Lieux explorés : ${n} / ${pool.length}` : `Villes explorées : ${n} / ${pool.length}`;
  }
  /* Mode Histoire : la position doit être sur la carte du chapitre, et accessible (chapitre 1 = Strasbourg). */
  function ensureStoryPosition() {
    if (S.mode !== 'story') return;
    if (!S.current || !allowed(S.current)) {
      S.current = CHAPTERS[S.storyCh].start;
      S.leg = null;
    }
    if (S.leg && (!allowed(S.leg.to) || S.leg.from !== S.current)) S.leg = null;
    if (!S.visited.includes(S.current)) S.visited.push(S.current);
    if (!S.badges.includes(S.current)) S.badges.push(S.current);
  }

  /* Barre d'objectif du Mode Histoire (en haut de l'écran, sur la carte comme pendant les trajets). */
  function renderGoal() {
    const bar = $('story-goal');
    if (S.mode !== 'story' || currentScreen === 'welcome') { bar.hidden = true; return; }
    bar.hidden = false;
    bar.innerHTML = '';
    const ch = CHAPTERS[S.storyCh], next = CHAPTERS[S.storyCh + 1];
    const chip = h('span', { class: 'goal-chapter', text: `${ch.icon} Chapitre ${ch.n}` });
    if (next && S.stars < next.unlock) {
      const pct = Math.round(((S.stars - ch.unlock) / (next.unlock - ch.unlock)) * 100);
      const label = `Prochain objectif : débloquer ${next.reward} (${S.stars} / ${next.unlock} ⭐)`;
      bar.append(chip, h('span', { class: 'goal-text', text: label }),
        h('span', { class: 'goal-track', role: 'progressbar', 'aria-label': label, 'aria-valuemin': ch.unlock, 'aria-valuemax': next.unlock, 'aria-valuenow': S.stars },
          h('span', { class: 'goal-fill', style: `width:${Math.max(0, Math.min(100, pct))}%` })));
    } else if (next) {
      bar.append(chip, h('span', { class: 'goal-text', text: `${next.icon} ${next.reward[0].toUpperCase() + next.reward.slice(1)} : débloqué !` }),
        h('button', { type: 'button', class: 'goal-next', text: `Chapitre ${next.n} ▶`, onclick: () => { Sound.click(); goToChapter(next.n); } }));
    } else {
      bar.append(chip, h('span', { class: 'goal-text', text: `Objectif : explorer l’Europe. ${exploredText()}` }));
    }
  }

  function renderMap(previousView) {
    if (S.mode === 'story') ensureStoryPosition();
    const map = $('map'), panel = $('map-panel'), consigne = $('map-consigne');
    let preview = chooseDestination;
    panel.innerHTML = '';
    const counter = $('explored');
    counter.textContent = (MAP.travel === 'local' ? '📍 ' : '🗺️ ') + exploredText();
    counter.setAttribute('aria-label', exploredText());
    $('map-title').textContent = S.mode === 'story'
      ? `${CHAPTERS[S.storyCh].icon} Chapitre ${S.storyCh} : ${CHAPTERS[S.storyCh].title}`
      : `🗺️ ${creative ? 'Mode Créatif' : 'Mode Libre'} : ${MAP.name}`;
    const T = MOUNT_TXT[mountKind()];
    if (!S.current) {
      consigne.textContent = MAP.travel === 'local' ? 'Choisis ton point de départ !' : 'Choisis ta ville de départ !';
      map.innerHTML = mapSVG({ mode: 'start' });
      bindCityButtons(map, pickStart);
      panel.append(h('p', { class: 'map-tip', text: mountKind() === 'car' ? 'Clique sur une ville pour garer ta voiture.' : 'Clique sur un lieu pour commencer.' }));
    } else if (S.leg) {
      const route = routeBetween(S.leg.from, S.leg.to);
      const dest = cityById(S.leg.to);
      consigne.textContent = 'Continue ta route vers ' + dest.name + ' !';
      map.innerHTML = mapSVG({ mode: 'travel', t: S.leg.q / QUESTIONS_PER_LEG });
      bindCityButtons(map, () => startLeg());
      panel.append(h('div', { class: 'next-leg' }, destSign(route, dest.name), mountSign(cityById(S.leg.from).code)),
        h('button', { type: 'button', class: 'big-btn', id: 'btn-continue', text: T.go, onclick: () => startLeg() }));
    } else {
      const here = cityById(S.current);
      consigne.textContent = MAP.travel === 'local' ? 'Choisis ta prochaine étape !' : 'Choisis ta prochaine ville !';
      map.innerHTML = mapSVG({ mode: 'choose' });
      bindCityButtons(map, id => preview(id));
      map.querySelectorAll('.pc-btn').forEach((el) => {
        el.addEventListener('click', () => openAlbum(el.dataset.city));
        el.addEventListener('keydown', (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openAlbum(el.dataset.city); } });
      });
      const list = h('div', { class: 'dest-list' });
      neighbors(S.current).forEach(({ city, route }) => {
        list.append(h('button', { type: 'button', class: 'dest-btn', 'data-city': city.id, 'aria-label': `Aller à ${city.name}, ${distText(route.km)}, 3 étapes`, onclick: () => chooseDestination(city.id) },
          destSign(route, city.name),
          h('span', { class: 'steps', 'aria-hidden': 'true' }, h('span', { class: 'step-dot' }), h('span', { class: 'step-dot' }), h('span', { class: 'step-dot' }), ' 3 étapes')));
      });
      panel.append(h('p', { class: 'map-here' }, T.here + ' ', h('b', { text: here.name }), ' ', mountSign(here.code)), list);
      // Mode Libre : on peut repartir d'ailleurs. Mode Histoire : l'aventure continue depuis l'endroit atteint.
      const nCards = S.visited.filter((v) => cityById(v)).length;
      panel.append(h('button', { type: 'button', class: 'album-btn', id: 'btn-album', onclick: () => openAlbum(S.current) },
        `📮 Mes cartes postales (${nCards})`));
      panel.append(h('button', { type: 'button', class: 'album-btn progress-btn', id: 'btn-progress', onclick: openProgress }, '🌟 Mes progrès'));
      if (S.mode === 'free') {
        panel.append(h('button', { type: 'button', class: 'change-start', text: '📍 Changer de point de départ', onclick: () => { S.current = null; save(); Sound.click(); renderMap(); } }));
      }
    }
    show('home');
    refreshTopVehicle();
    if (!ERM.Atlas) return;
    const options = S.leg ? [{city:cityById(S.leg.to), route:routeBetween(S.leg.from,S.leg.to)}]
      : S.current ? neighbors(S.current) : CITIES.filter(c=>allowed(c.id)).map(city=>({city}));
    preview = ERM.Atlas.mount({
      h, map, panel, options, previousView, origin:S.current && cityById(S.current),
      resume:!!S.leg, fuel:mountKind()==='car' ? Math.round(S.fuel) : null,
      transport:mountKind(), distText, routeName, pickStart, chooseDestination, startLeg
    });

  }

  function pickStart(id) {
    if (!allowed(id)) return;
    S.current = id;
    if (!S.visited.includes(id)) S.visited.push(id);
    if (!S.badges.includes(id)) S.badges.push(id);
    save();
    Sound.pick();
    renderMap();
    const first = document.querySelector('.dest-btn');
    if (first && document.activeElement && document.activeElement.closest && document.activeElement.closest('#map')) first.focus();
  }

  /* ================= Écran d'accueil : Mode Histoire ou Mode Libre ================= */
  function renderWelcome() {
    if (creative) ERM.App.setCreative(false);
    show('welcome');
    refreshTopVehicle();
    ERM.Menus?.home({
      h, S, vehicle: garageVehicle, chapters: CHAPTERS,
      unlocked: Math.max(S.chapter,chapterFor(S.stars)),
      story: enterStory, free: enterFree, creative: enterCreative, album: () => openAlbum(),
      resume: S.current || S.leg ? () => {
        enterStoryOrFree();
        if (S.leg && !arrivalOpen) startLeg();
      } : null
    });
  }
  function enterStory(ch) {
    if (creative) ERM.App.setCreative(false);
    S.mode = 'story';
    if (!S.storyStarted) {
      // Première aventure : on part toujours de Strasbourg, à pied. Les chapitres déjà gagnés restent ouverts.
      S.storyStarted = true;
      S.storyCh = 1;
      S.chapter = chapterFor(S.stars);
    }
    if (ch) S.storyCh = Math.max(1, Math.min(Math.max(S.chapter, chapterFor(S.stars)), ch));
    useMap(mapId());
    ensureStoryPosition();
    save();
    refreshTopVehicle();
    renderMap();
    renderGoal();
    // Étoiles gagnées en Mode Libre : le nouveau chapitre est fêté en entrant dans l'aventure.
    if (chapterFor(S.stars) > S.chapter) openCelebration(chapterFor(S.stars));
    else focusFirstDest();
  }
  function enterCreative(id) {
    ERM.App.setCreative(true);
    openFreeMap(id || S.freeMap);
  }
  function enterFree(id) {
    if (creative) ERM.App.setCreative(false);
    openFreeMap(id);
  }
  function openFreeMap(id) {
    S.mode = 'free';
    S.freeMap = id;
    useMap(id);
    save();
    refreshTopVehicle();
    renderMap();
    renderGoal();
    focusFirstDest();
  }
  function focusFirstDest() {
    const first = document.querySelector('.dest-btn') || document.querySelector('#btn-continue') || document.querySelector('#map .city-btn');
    if (first) first.focus({ preventScroll: true });
  }
  /* Passer à un chapitre débloqué (bouton de la barre d'objectif ou de la fête de déblocage). */
  function goToChapter(n) {
    S.storyCh = n;
    if (n > S.chapter) S.chapter = n;
    if (CHAPTERS[n].mount === 'car' && garageVehicle().unlock > S.stars) S.vehicle = 'citadine';
    useMap(mapId());
    ensureStoryPosition();
    save();
    refreshTopVehicle();
    renderMap();
    renderGoal();
    focusFirstDest();
  }

  function chooseDestination(id) {
    if (!routeBetween(S.current, id)) return;
    S.leg = { from: S.current, to: id, game: chooseGame(), q: 0 };
    save();
    startLeg();
  }

  /* ================= Trajet & questions ================= */
  let cur = null; // question courante
  let attempts = 0;
  let locked = false;
  let revealFn = null; // aide renforcée propre au mini-jeu (2e erreur)
  let qState = null;   // suivi pédagogique de la question courante (parcours add / sub / prob), null pour les exercices hérités
  let numericKeys = null; // pavé numérique de la question courante (clavier physique)

  /* Difficulté : chapitre 1 = niveau facile, chapitre 2 = niveaux 1 et 2, ensuite selon les trajets faits. */
  function levelIndex() {
    if (S.mode === 'story' && S.storyCh === 1) return 0;
    if (S.mode === 'story' && S.storyCh === 2) return Math.min(S.trips, 5);
    return S.trips;
  }
  function chooseGame() {
    const sk = skillsNow();
    if (sk && S.mentorNotion === null) { S.legCount++; return Progress.pickGame(sk, Progress.planGames(S.plan, Progress.gameSources(ADAPTED))); } // poids 1 / 0,25 : voir progression.js
    const games = MathGen.gamesFor(S.mentorNotion);
    const g = games[S.legCount % games.length];
    S.legCount++;
    return g;
  }

  function startLeg() {
    if (!S.leg) return renderMap();
    endLegView();
    if (S.leg.q >= QUESTIONS_PER_LEG && mountKind() !== 'car') return arrive();
    Sound.go(mountKind());
    presentLeg();
  }

  function presentLeg() {
    ERM.TravelUI?.refilling(false);
    const leg = S.leg;
    const plan = mountKind() === 'car' ? ERM.Fuel.plan(S, leg, routeBetween(leg.from, leg.to).km, currentVehicle().id, QUESTIONS_PER_LEG + 1) : null;
    const checkpoint = () => {
      if (leg !== S.leg) return;
      if (plan) {
        plan.commit(plan.target);
        save();
        if (plan.stop) {
          show('game');
          nextQuestion(true);
          return;
        }
      }
      if (leg.q >= QUESTIONS_PER_LEG) return arrive();
      show('game');
      nextQuestion();
    };
    if (!ERM.Travel?.available()) return checkpoint();
    finishPending();
    cur = numericKeys = routeKeys = null;
    $('travel-title').textContent = cityById(leg.from).name + ' → ' + cityById(leg.to).name;
    show('drive');
    ERM.Travel.drive({ map: mapId(), from: leg.from, to: leg.to, mode: mountKind(), game: leg.game }, currentVehicle(), leg.q, QUESTIONS_PER_LEG, checkpoint, plan, save);
  }

  function nextQuestion(refill = false) {
    document.querySelector('.bonus-toast')?.remove();
    finishPending();
    attempts = 0;
    locked = false;
    revealFn = null;
    numericKeys = null;
    cur = refill ? MathGen.question('station', 'complements', levelIndex(), 'car', { refill: true }) : makeQuestion();
    const game = refill ? 'station' : S.leg.game;
    ERM.TravelUI?.refilling(refill, S.fuel);
    qState = cur.track ? { errors: 0, errType: null, interacted: false, done: false } : null;
    $('feedback').textContent = '';
    $('feedback').className = 'feedback';
    $('hint').hidden = true;
    $('hint').innerHTML = '';
    Sound.stopSpeak();
    // Cockpit : dans la route (3 voies) ou en version compacte en bas d'écran (station, péage, parking).
    liveCockpit = null;
    const slot = $('cockpit-slot');
    slot.innerHTML = '';
    slot.classList.toggle('fullbleed', game === 'station' || game === 'peage');
    stationKeys = null;
    const onRoad = game === 'route' && !cur.kind; // les questions à saisie numérique n'ont pas de voies
    if (!onRoad) { liveCockpit = makeCockpit(currentVehicle(), true); slot.append(liveCockpit.el); if (liveCockpit.type === 'photo') { liveCockpit.layout(); liveCockpit.watch(); } }
    $('screen-game').classList.toggle('with-cockpit', !onRoad);
    $('leg-header').hidden = $('step-bar').hidden = refill;
    if (!refill) { renderLegHeader(); renderStepBar(); }
    $('consigne').textContent = cur.consigne;
    const play = $('play');
    play.innerHTML = '';
    play.className = 'play play-' + (cur.kind ? 'typed' : game);
    if (cur.kind === 'fmt' || cur.kind === 'problem' || (cur.kind && game === 'station' && mountKind() !== 'car')) { const gb = gameBanner(); if (gb) play.append(gb); }
    if (cur.kind === 'arith') {
      const scene = { station: mountKind() === 'car' ? renderTankSum : null, peage: renderTollSum, parking: renderParkSum }[game];
      (scene || renderArith)(play);
    }
    else if (cur.kind === 'problem') renderProblem(play);
    else if (cur.kind === 'fmt') renderFmt(play);
    else ({ route: renderRoute, station: renderStation, peage: renderPeage, parking: renderParking })[game](play);
    play.classList.toggle('compact-land', !!play.querySelector(':scope > .fmt-card, :scope > .arith-card'));
    play.classList.toggle('has-choice', !!play.querySelector('.fmt-choice')); play.classList.toggle('has-line', !!play.querySelector('.fmt-linewrap'));
  }

  /* ================= Parcours additions / soustractions / problèmes =================
   * Les questions de parcours (kind 'arith' ou 'problem') se répondent au pavé numérique ; chaque question est enregistrée dans `skills`
   * (réussite seule F, réussite avec aide H, abandon). Les exercices hérités (QCM, station, péage, parking) ne comptent pas. */
  const skillsNow = () => (skillsStatus === 'future' ? null : S.skills);
  /* ---------- Passerelle avec le mode Créatif / le moteur 3D (aucun accès au moteur : événements seulement) ----------
   * En mode Créatif, les exercices se déroulent normalement mais ne touchent ni aux compétences, ni aux statistiques,
   * ni au bilan de séance (`skillsRec` remplace `skillsNow` partout où l'on ÉCRIT). L'état n'est pas sauvegardé : l'hôte le décide à chaque visite. */
  let normal;
  function setCreative(on) {
    if (!!on === creative) return;
    endLegView();
    if (on) {
      normal = { S, skillsStatus, session };
      creative = true;
      S = load();
      session = {};
      sessionReset();
    } else {
      save();
      creative = false;
      ({ S, skillsStatus, session } = normal);
      normal = null;
    }
    try { sessionStorage.setItem(STORE_KEY + '.sandbox', creative ? '1' : '0'); } catch {}
    useMap(mapId());
    updateStars();
    refreshTopVehicle();
    $('btn-mentor').hidden = creative;
    $('btn-welcome').classList.toggle('sandbox', creative);
  }
  /* Séance de découverte en cours : les exercices ne touchent ni aux fenêtres ni aux étapes (aucun changement de niveau d'après quelques réponses). */
  const discActive = () => !!(S.plan && S.plan.disc && S.disc && !S.disc.done);
  const skillsRec = () => (creative || discActive() ? null : skillsNow());
  const refuelListeners = [];
  let refuelSeq = 0;
  /* Après un ravitaillement réussi (exercice de la station), l'hôte reçoit la quantité de carburant ajoutée (ou consommée). */
  function emitRefuel(q, firstTry) {
    if (!q || !S.leg || mountKind() !== 'car') return;
    if (q.refill) q = { op: 'add', a: q.known, b: q.target - q.known, result: q.target, capacity: q.capacity };
    else if (q.kind !== 'arith' || S.leg.game !== 'station') return;
    const add = q.op === 'add';
    const ev = { type: 'refuel', seq: ++refuelSeq, capacity: q.capacity || tankScale(q), litres: add ? q.b : -q.b, added: add ? q.b : 0, consumed: add ? 0 : q.b, before: q.a, after: q.result, firstTry: !!firstTry, creative };
    refuelListeners.slice().forEach((fn) => { try { fn(Object.assign({}, ev)); } catch (e) { /* l'hôte ne doit jamais bloquer le jeu */ } });
  }
  const signOf = (op) => (op === 'add' ? '+' : '−');
  /* Mini-jeux déjà adaptés aux parcours (la station, le péage et le parking le seront à la phase 10) ; prob : les problèmes ne sont pas encore servis. */
  const ADAPTED = { station: true, peage: true, parking: true };
  const PROB_READY = true;
  const recentTemplates = []; // 6 derniers gabarits de problèmes (en mémoire seulement)
  /* Choisit la question suivante.
   * - Notion « Additions et soustractions » du Mentor : la route sert seulement les parcours additions / soustractions.
   * - Aucune notion (« Tout mélanger ») : mélange automatique des parcours (poids, garde-fous, détente ≈ 20 %, exercices hérités).
   * - Autre notion : exercices d'origine, inchangés. Les multiplications ne sortent jamais d'elles-mêmes tant que options.tables vaut 0. */
  // Mémoire de séance indépendante du décor. Ne jamais retirer la source ni le palier.
  const recentQuestions = [];
  function varied(generate) {
    let q, key, oldest = Infinity;
    for (let i = 0; i < 24; i++) {
      const item = generate();
      const id = JSON.stringify([item.prompt, item.visual, item.answer, item.price, item.known, item.target, item.rows, item.cols]);
      const age = recentQuestions.lastIndexOf(id);
      if (age < oldest) { oldest = age; q = item; key = id; }
      if (age < 0) break;
    }
    recentQuestions.push(key);
    if (recentQuestions.length > 6) recentQuestions.shift();
    return q;
  }
  /* Séance de découverte : scénario fixe de 16 exercices, du plus accessible au plus exigeant ; chaque réponse est notée à part (S.disc). */
  function discQuestion() {
    const st = Progress.discStep(S.disc);
    if (!st) return null;
    let q;
    if (st.k === 'prob') {
      q = Problems.build(st.pos, st.i % 2 ? 'sub' : 'add', Math.min(st.pos, 1), null, { recent: recentTemplates, addPos: 0, game: S.leg && S.leg.game });
      recentTemplates.push(q.templateId); if (recentTemplates.length > 6) recentTemplates.shift();
      q.notion = 'problemes'; q.stage = 'choose';
    } else {
      q = Arith.make(st.k, st.pos, null, recentPairs);
      recentPairs.push(`${q.op}:${q.a},${q.b}`); if (recentPairs.length > 10) recentPairs.shift();
      q.notion = 'addsub';
    }
    q.disc = { k: st.k, pos: st.pos };
    return q;
  }
  function makeQuestion() {
    const sk = skillsNow(), game = S.leg.game, theme = mountKind();
    if (sk && !creative && discActive() && S.mentorNotion === null) { const dq = discQuestion(); if (dq) return dq; }
    if (sk && game === 'route' && S.mentorNotion === 'addsub') return trackQuestion(Progress.pickSource(sk, { add: true, sub: true }) || 'add', sk);
    if (sk && S.mentorNotion === null) {
      const ps = Progress.planSources(S.plan, Object.assign({}, Progress.gameSources(ADAPTED)[game]));
      const avail = ps.mask;
      if (!PROB_READY) avail.prob = false;
      const source = Progress.pickSource(ps.formats && !sk.detente ? Object.assign({}, sk, { detente: true }) : sk, avail) || 'legacy';
      if (!creative) Progress.noteSource(sk, source);
      // Exercices variés : tous les « détente » d'une séance qui les demande ; sinon environ un « détente » sur deux.
      if (source === 'detente' && (ps.formats || Math.random() < 0.5)) return fmtQuestion(ps.formats, game);
      if (ps.formats && (source === 'add' || source === 'sub') && Math.random() < 0.35) return fmtQuestion(ps.formats, game);
      if (source === 'prob') {
        const t = sk.tracks.prob, served = t.stat.reduce((n, x) => n + x.n, 0) + 1;
        const recall = Progress.shouldRecall(sk, 'prob', served);
        const q = Problems.make(sk, null, { game: S.leg && S.leg.game, recent: recentTemplates, pos: recall ? t.pos - 1 : undefined });
        recentTemplates.push(q.templateId); if (recentTemplates.length > 6) recentTemplates.shift();
        q.notion = 'problemes'; q.recall = recall; q.stage = 'choose';
        return q;
      }
      if (source === 'add' || source === 'sub') {
        const t = sk.tracks[source], served = t.stat.reduce((n, x) => n + x.n, 0) + 1;
        return trackQuestion(source, sk, Progress.shouldRecall(sk, source, served));
      }
      const q = varied(() => MathGen.question(game, null, levelIndex(), theme, { source, tables: sk.options.tables }));
      q.source = source;
      return q;
    }
    return varied(() => MathGen.question(game, S.mentorNotion, levelIndex(), theme));
  }
  function trackQuestion(track, sk, recall) {
    const t = sk.tracks[track];
    if (!recall && S.plan && S.plan.obj === 'revoir' && t.pos > 0 && Math.random() < 0.35) recall = true;   // objectif « revoir » : plus de rappels (hors fenêtre)
    const q = Arith.make(track, recall && t.pos > 0 ? t.pos - 1 : t.pos, null, recentPairs);
    recentPairs.push(`${q.op}:${q.a},${q.b}`); if (recentPairs.length > 10) recentPairs.shift();
    q.notion = 'addsub';
    q.recall = !!(recall && t.pos > 0);
    return q;
  }
  /* Une question de parcours quittée après au moins une interaction : abandon, enregistré à part, sans aucune conséquence dans le jeu. */
  function finishPending() {
    const sk = skillsRec();
    if (sk && qState && cur && cur.track) {
      try {
        if (!qState.done && qState.interacted) { Progress.recordAbandon(sk, cur.track); session.ab++; save(); }
        else if (qState.done && qState.calc && qState.calc.pending && qState.calc.interacted) { // compréhension déjà enregistrée, calcul laissé en route
          Progress.recordAbandon(sk, qState.calc.complement ? 'complement' : 'calc' + qState.calc.op); save();
        }
      } catch (e) { /* ignoré */ }
    }
    qState = null;
  }
  function recordMainResult() {
    const sk = skillsRec();
    if (!sk || !qState || !cur.track) { if (qState) qState.done = true; return; } // même sans enregistrement : question terminée (jamais un « abandon » plus tard)
    if (qState.done) return;
    qState.done = true;
    const res = Progress.recordMain(sk, cur.track, attempts === 0 && !qState.manip ? 'F' : 'H', { errors: qState.errors, err: qState.errType, recall: cur.recall, manip: qState.manip });
    if (res.validated) { qState.reward = `${res.validated.track}:${res.validated.pos}`; session.validated.push(`${TRACK_TITLE[res.validated.track]} : étape ${Progress.LABELS[res.validated.track][res.validated.pos]}`); }
  }

  /* ---------- Cartes bonus : une par étape réussie (jamais bloquant, ≤ 1 s d'animation, un seul bouton facultatif) ---------- */
  const bonusOf = (id) => BONUS.find((b) => b.id === id);
  function showBonusToast(id) {
    const b = bonusOf(id);
    if (!b) return;
    const old = document.querySelector('.bonus-toast'); if (old) old.remove();
    const t = h('div', { class: 'bonus-toast', role: 'status' }, h('span', { class: 'bonus-ico', 'aria-hidden': 'true', text: b.icon }),
      h('span', { text: `Étape réussie ! Nouvelle carte : ${b.title}` }),
      h('button', { type: 'button', class: 'skill-btn', text: 'Voir', onclick: () => { t.remove(); openAlbum(null, id); } }));
    $('feedback').after(t);
    Sound.fanfare();
  }
  function bonusCardEl(b, earned) {
    return h('figure', { class: 'postcard bonus-card', 'data-bonus': b.id },
      h('div', { class: 'pc-picture bonus-pic', 'aria-hidden': 'true' }, h('span', { class: 'bonus-big', text: earned ? b.icon : '❔' })),
      h('figcaption', { class: 'pc-text' }, h('p', { class: 'pc-monument', text: earned ? `🎁 ${b.title}` : '🎁 Carte à gagner' }),
        h('p', { class: 'pc-fact', text: earned ? b.text : 'Réussis une étape pour la découvrir.' }), earned ? listenButton(() => `${b.title}. ${b.text}`) : null));
  }

  /* Bandeau du mini-jeu dans lequel la question de parcours est posée (la route n'en a pas : c'est l'écran par défaut). */
  const BANNERS = { station: ['⛽', 'À la station-service'], peage: ['🛂', 'Au péage'], parking: ['🅿️', 'Sur le parking'] };
  function gameBanner() {
    const b = S.leg && BANNERS[S.leg.game];
    return b ? h('div', { class: 'game-banner', 'aria-hidden': 'true' }, h('span', { text: b[0] }), h('span', { text: b[1] })) : null;
  }

  /* ---------- Pavé numérique ----------
   * 3 chiffres au plus ; un seul envoi à la fois (`busy`) : un double appui sur Valider ne compte jamais deux erreurs. */
  function buildKeypad(onSubmit) {
    let val = '', busy = false;
    const display = h('output', { class: 'kp-display', 'aria-live': 'polite', 'aria-label': 'Ta réponse' });
    const show = () => { display.textContent = val; display.classList.toggle('empty', !val); };
    const press = (d) => { if (busy || locked) return; if (qState) { qState.interacted = true; if (qState.calc) qState.calc.interacted = true; } if (val.length >= 3) return; val = val === '0' ? String(d) : val + d; show(); Sound.click(); };
    const back = () => { if (busy || locked) return; val = val.slice(0, -1); show(); };
    const clear = () => { val = ''; show(); };
    const submit = () => {
      if (busy || locked || !val) return;
      busy = true; setBusy();
      onSubmit(val);
    };
    const setBusy = () => keys.forEach((b) => { b.disabled = busy; });
    const release = () => { busy = false; setBusy(); };
    const mk = (label, cls, fn, aria) => h('button', { type: 'button', class: 'kp-key ' + cls, text: label, 'aria-label': aria, onclick: fn });
    const keys = [];
    const add = (b) => { keys.push(b); return b; };
    const grid = h('div', { class: 'kp-grid' },
      ...[1, 2, 3, 4, 5, 6, 7, 8, 9].map((d) => add(mk(String(d), 'num', () => press(d)))),
      add(mk('⌫', 'back', back, 'Effacer le dernier chiffre')), add(mk('0', 'num', () => press(0))), add(mk('✓', 'ok', submit, 'Valider')));
    show();
    return { el: h('div', { class: 'keypad' }, grid), display, press, back, submit, clear, release, get value() { return val; } };
  }

  /* ---------- Écran d'une opération à calculer ---------- */
  function renderArith(play) {
    const kp = buildKeypad(checkArith);
    numericKeys = kp;
    const card = h('div', { class: 'question-card arith-card' },
      h('div', { class: 'prompt arith-prompt' }, h('span', { text: `${cur.a} ${signOf(cur.op)} ${cur.b} =` }), kp.display));
    const mb = manipButton(() => ({ a: cur.a, b: cur.b, op: cur.op === 'add' ? '+' : '-' }), null);
    if (S.plan && S.plan.obj === 'decouvrir') mb.classList.add('invite');   // objectif « découvrir » : le matériel est mis en avant (jamais ouvert d'office)
    play.append(card, kp.el, h('div', { class: 'manip-row' }, mb, lineButton(() => ({ a: cur.a, b: cur.b, op: cur.op === 'add' ? '+' : '-', guide: true }))));
    revealFn = () => { if (attempts >= 3) showGuided(); };
  }
  function checkArith(typed) {
    if (locked) return;
    const kp = numericKeys;
    qState.interacted = true;
    if (typed === cur.answer) { onCorrect(`${cur.a} ${signOf(cur.op)} ${cur.b} = ${cur.answer}`); return; }
    const c = Arith.classify(cur.op, cur.a, cur.b, Number(typed));
    qState.errors++;
    if (!qState.errType && c) qState.errType = c.type;
    onWrong(c ? c.message : Arith.NEUTRAL);
    kp.clear();
    setTimeout(() => { if (numericKeys === kp) kp.release(); }, 450);
  }
  /* ---------- Exercices variés (détente) : trous, suite, décomposition, comparaison, droite numérique, problèmes du voyage ----------
   * Module pur : js/formats.js. Ces exercices ne passent jamais par les fenêtres de maîtrise (qState est null) ; ils comptent dans le bilan
   * de séance (catégorie « Exercices variés ») et peuvent être choisis un par un par le Mentor (séance préparée). */
  const recentFmt = [];
  function fmtQuestion(kinds, game) {
    const sk = skillsNow(), addPos = sk ? sk.tracks.add.pos : 0, subPos = sk ? sk.tracks.sub.pos : 0;
    const extra = { game, visited: (S.visited || []).length, total: MAP && MAP.cities ? MAP.cities.length : 0 };
    try { const r = S.leg && routeBetween(S.leg.from, S.leg.to), c = S.leg && cityById(S.leg.to); if (r) extra.km = r.km; if (c) extra.to = c.name; } catch (e) { /* contexte facultatif */ }
    const kind = Formats.pickKind(kinds, recentFmt);
    recentFmt.push(kind); if (recentFmt.length > 4) recentFmt.shift();
    return Formats.make(kind, Formats.levelFor(addPos, subPos), Formats.contextFor(addPos, subPos, extra));
  }
  /* Une icône par objet (≤ 24) : addition = deux groupes ; soustraction = ceux qui partent sont barrés. */
  function fmtIcons(q) {
    if (!q.icon || q.a === undefined || q.b === undefined) return null;
    const isAdd = q.hint && q.hint.op === '+', total = isAdd ? q.a + q.b : q.a;
    if (!q.hint || !['+', '-'].includes(q.hint.op) || total > 30) return null;
    const row = h('div', { class: 'fmt-icons', 'aria-hidden': 'true' });
    for (let i = 0; i < total; i++) row.append(h('span', { class: 'fmt-ico' + (isAdd ? (i >= q.a ? ' b' : '') : (i >= q.a - q.b ? ' gone' : '')), text: q.icon }));
    return row;
  }
  /* Phrase avec le trou remplacé par l'affichage du pavé : « 27 + [ ] = 35 ». */
  function holePrompt(q, display) {
    const parts = q.prompt.split('?'), p = h('div', { class: 'prompt arith-prompt fmt-prompt' });
    if (parts.length === 2) p.append(h('span', { text: parts[0] }), display, h('span', { text: parts[1] }));
    else p.append(h('span', { text: q.prompt + ' = ' }), display);
    return p;
  }
  function renderFmt(play) {
    const q = cur, card = h('div', { class: 'question-card fmt-card fmt-' + q.fmt });
    if (q.answerType === 'choice') return renderFmtChoice(play, card);
    if (q.answerType === 'line') return renderFmtLine(play, card);
    const kp = buildKeypad(checkFmt);
    numericKeys = kp;
    if (q.text) { const p = h('p', { class: 'fmt-story' }); p.append(withNumbers(q.text)); card.append(p); const ic = fmtIcons(q); if (ic) card.append(ic); }
    if (q.visual && q.visual.type === 'blocks') card.append(h('div', { class: 'row fmt-blocks' }, blocks(q.visual.n, { label: '' })));
    if (q.fmt === 'missing') {
      const row = h('div', { class: 'fmt-seq', role: 'img', 'aria-label': q.speech });
      q.seq.forEach((v) => row.append(v === null ? h('span', { class: 'fmt-cell hole' }, kp.display) : h('span', { class: 'fmt-cell', text: String(v) })));
      card.append(row);
    } else if (q.fmt === 'trip') card.append(h('div', { class: 'prompt arith-prompt fmt-prompt' }, h('span', { text: 'Réponse :' }), kp.display));
    else card.append(holePrompt(q, kp.display));
    const row = h('div', { class: 'manip-row' });
    if (q.a !== undefined && q.hint && ['+', '-'].includes(q.hint.op)) {
      row.append(manipButton(() => ({ a: q.a, b: q.b, op: q.hint.op }), q.icon || null), lineButton(() => ({ a: q.a, b: q.b, op: q.hint.op })));
    }
    play.append(card, kp.el, row);
    revealFn = () => { if (attempts >= 3) showGuided(); };
  }
  const fmtDone = (q) => (q.text ? `${q.text} ${q.answer}.` : String(q.prompt).replace('?', q.answer));
  function checkFmt(typed) {
    if (locked) return;
    const kp = numericKeys;
    if (typed === cur.answer) { onCorrect(fmtDone(cur)); return; }
    onWrong(fmtWrong());
    kp.clear();
    setTimeout(() => { if (numericKeys === kp) kp.release(); }, 450);
  }
  /* Comparaison : deux grosses cartes à toucher (quantités en icônes, nombres ou calculs). */
  function renderFmtChoice(play, card) {
    const q = cur, btns = [];
    const row = h('div', { class: 'fmt-choice' });
    q.options.forEach((o) => {
      const b = h('button', { type: 'button', class: 'fmt-pick', 'data-id': o.id, 'aria-label': (o.qty ? `${o.qty} objets` : o.label) },
        o.qty ? h('span', { class: 'fmt-pick-ico' }, ...Array.from({ length: o.qty }, () => h('span', { text: o.icon }))) : null,
        h('b', { class: 'fmt-pick-num', text: o.label }));
      b.addEventListener('click', () => {
        if (locked) return;
        if (o.id === q.answer) { b.classList.add('right'); onCorrect(`${q.options[0].label} et ${q.options[1].label} : c’est ${o.label}.`); }
        else { b.classList.add('tried', 'shake'); setTimeout(() => b.classList.remove('shake'), 400); onWrong(fmtWrong()); }
      });
      btns.push(b); row.append(b);
    });
    revealFn = () => { if (attempts >= 3) showFmtShow(); };
    play.append(row);
    function showFmtShow() { const w = btns.find((b) => b.dataset.id === q.answer); if (w) w.classList.add('pulse'); }
  }
  /* Droite numérique interactive : la voiture avance trait par trait jusqu'au nombre demandé. */
  function renderFmtLine(play, card) {
    const q = cur, { lo, hi, step, target } = q.line, n = Math.round((hi - lo) / step);
    let p = lo;
    const W = 640, X0 = 40, X1 = W - 40, Y = 70, x = (v) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);
    let svg = `<svg class="fmt-numline" viewBox="0 0 ${W} 110" role="img" aria-label="Droite numérique de ${lo} à ${hi}"><line x1="${X0 - 14}" y1="${Y}" x2="${X1 + 14}" y2="${Y}" stroke="#4a4e57" stroke-width="7" stroke-linecap="round"/>`;
    for (let i = 0; i <= n; i++) {
      const v = lo + i * step, big = step === 1 ? (v % 5 === 0 || i === 0 || i === n) : true;
      svg += `<line class="tk${v === target ? ' target' : ''}" data-v="${v}" x1="${x(v).toFixed(1)}" y1="${Y - (big ? 16 : 9)}" x2="${x(v).toFixed(1)}" y2="${Y + (big ? 16 : 9)}" stroke="#1d3557" stroke-width="${big ? 4 : 2}"/>`;
      if ((step === 1 && (i === 0 || i === n || v % 5 === 0)) || step === 10) if (v !== target) svg += `<text x="${x(v).toFixed(1)}" y="${Y + 40}" font-size="20" text-anchor="middle" font-family="Arial" font-weight="bold" fill="#1d3557">${v}</text>`;
    }
    svg += '</svg>';
    const car = h('span', { class: 'fmt-linecar', 'aria-hidden': 'true', text: '🚗' }), val = h('output', { class: 'fmt-lineval', 'aria-live': 'polite' });
    const track = h('div', { class: 'fmt-linewrap' }, svgEl(svg), car);
    const paint = () => { car.style.left = ((x(p) / W) * 100).toFixed(2) + '%'; val.textContent = String(p); };
    const move = (d) => { if (locked) return; p = Math.max(lo, Math.min(hi, p + d * step)); paint(); Sound.click(); };
    const ctl = h('div', { class: 'controls fmt-linectl' },
      h('button', { type: 'button', class: 'ctrl', 'aria-label': 'Reculer', text: '◀', onclick: () => move(-1) }), val,
      h('button', { type: 'button', class: 'ctrl', 'aria-label': 'Avancer', text: '▶', onclick: () => move(1) }),
      h('button', { type: 'button', class: 'ctrl go', text: 'Valider ✓', onclick: () => {
        if (locked) return;
        if (p === target) { onCorrect(`Tu es sur ${target}.`); return; }
        onWrong(p < target ? 'Un peu plus loin ?' : 'Un peu en arrière ?');
      } }));
    revealFn = () => { if (attempts >= 3) { const tk = track.querySelector('.tk.target'); if (tk) tk.classList.add('pulse'); } };
    play.append(card, track, ctl);
    card.append(h('b', { class: 'qn fmt-target', text: String(target) }));
    paint();
  }
  /* « 📏 Droite » : bonds interactifs sur la droite numérique à partir du départ (matériel facultatif, compté comme « Je manipule »). */
  function interactiveLine(hint) {
    const add = hint.op === '+', sg = add ? 1 : -1;
    let v = hint.a, path = [hint.a];
    /* Chaque bond est dessiné et noté (+10 +10 +1…) : l'enfant voit que le nombre ajouté ou enlevé se découpe en dizaines et en unités.
     * « Encore … » dit combien il reste à parcourir (jamais le point d'arrivée). */
    const wrap = h('div', { class: 'il' }), area = h('div', { class: 'il-area' }), total = h('b', { class: 'tb-total' }), ctl = h('div', { class: 'tb-ctl' });
    const trail = h('p', { class: 'il-trail', 'aria-live': 'polite' });
    const draw = () => {
      area.innerHTML = '';
      const hops = path.slice(1).map((x, i) => ({ from: path[i], to: x }));
      area.append(numberLine([hint.a, v], hops.length > 6 ? [{ from: hint.a, to: v }] : hops));
      total.textContent = String(v);
      const done = Math.abs(v - hint.a), left = hint.b - done, bonds = path.slice(1).map((x, i) => (add ? '+' : '−') + Math.abs(x - path[i])).join(' ');
      if (!hint.guide) trail.textContent = path.length < 2 ? '' : `Bonds : ${bonds}`;     // b peut être la réponse (calcul à trous) : rien à guider
      else trail.textContent = path.length < 2 ? `Il faut ${add ? 'avancer' : 'reculer'} de ${hint.b}.`
        : `Bonds : ${bonds}${left > 0 ? ` · encore ${left}` : left === 0 ? ' · c’est tout !' : ' · trop loin, recule'}`;
      ctl.querySelectorAll('.tb-btn[data-d]').forEach((bt) => { const nv = v + sg * Number(bt.dataset.d); bt.disabled = nv < 0 || nv > 100; });
    };
    [[10, '10'], [1, '1']].forEach(([d, t]) => ctl.append(h('button', { class: 'tb-btn', type: 'button', 'data-d': d, text: (add ? '+ ' : '− ') + t, onclick: () => { v += sg * d; path.push(v); draw(); } })));
    ctl.append(h('button', { class: 'tb-btn tb-reset', type: 'button', 'aria-label': 'Recommencer', text: '↺', onclick: () => { v = hint.a; path = [hint.a]; draw(); } }), total);
    wrap.append(area, ctl, trail); draw();
    return wrap;
  }
  function lineButton(getHint) {
    return h('button', { type: 'button', class: 'ctrl manip-btn line-btn', 'aria-expanded': 'false', text: '📏 Droite', onclick: (e) => {
      const box = $('hint'), btn = e.currentTarget;
      if (qState) { qState.interacted = true; qState.manip = true; }
      if (btn.getAttribute('aria-expanded') === 'true') { box.hidden = true; box.innerHTML = ''; btn.setAttribute('aria-expanded', 'false'); return; }
      const hi = getHint();
      box.innerHTML = ''; box.hidden = false; box.classList.add('manip');
      box.append(h('div', { class: 'hint-title', text: '📏 Droite numérique' }), h('div', { class: 'hint-body' }, line(`On part de ${hi.a}. Touche pour avancer par bonds.`), interactiveLine(hi)));
      btn.setAttribute('aria-expanded', 'true');
    } });
  }
  /* Messages d'encouragement variés après une erreur : bienveillants, jamais de verdict. */
  const ENCOURAGE = ['Presque ! Regarde l’aide.', 'Pas encore, mais tu y es presque.', 'On réessaie, doucement.', 'Bien essayé ! Regarde le dessin.', 'Tu peux y arriver, prends ton temps.', 'Essaie encore, l’aide est là.'];
  let lastEncourage = '';
  function fmtWrong() {
    const list = ENCOURAGE.filter((x) => x !== lastEncourage);
    lastEncourage = list[Math.floor(Math.random() * list.length)];
    return lastEncourage;
  }

  /* ---------- Écran d'un problème (étapes 5 et 6) ----------
   * Temps 1 : l'enfant touche les nombres utiles (dans l'ordre) puis le signe ; le jeu juge la démarche (plusieurs démarches sont acceptées).
   * Étape 5 (compréhension seule) : le jeu affiche lui-même le calcul et son résultat, rien à saisir.
   * Étape 6 : temps 2, l'enfant tape le résultat au pavé ; le calcul est enregistré à part (fenêtres calc.add / calc.sub). */
  const SIGNS = { '+': ['＋', 'Ajouter'], '−': ['−', 'Enlever'], '?': ['＋ ? =', 'Compléter'] };
  const fmtCalc = (sig, nums, res) => (sig === '+' ? `${nums[0]} + ${nums[1]}${res !== undefined ? ` = ${res}` : ''}`
    : sig === '−' ? `${nums[0]} − ${nums[1]}${res !== undefined ? ` = ${res}` : ''}`
      : `${nums[0]} + ${res !== undefined ? res : '?'} = ${nums[1]}`);
  function renderProblem(play) {
    cur.hint = { type: 'problem' };
    let sel = [], sig = null, busy = false;
    const chips = [];
    const textBox = h('div', { class: 'problem-text' });
    cur.sentences.forEach((sentence, si) => {
      const line = h('p', { class: 'problem-line' });
      sentence.split(/(\d+)/).forEach((part) => {
        if (/^\d+$/.test(part)) {
          const chip = h('button', { type: 'button', class: 'num-chip', 'data-v': part, 'aria-pressed': 'false', text: part, onclick: () => toggle(chip) });
          chips.push(chip); line.append(chip);
        } else if (part) line.append(document.createTextNode(part));
      });
      textBox.append(line);
    });
    const preview = h('output', { class: 'calc-preview', 'aria-live': 'polite' });
    const opBtns = Object.keys(SIGNS).map((k) => h('button', { type: 'button', class: 'op-btn', 'data-sig': k, 'aria-label': SIGNS[k][1], 'aria-pressed': 'false', text: SIGNS[k][0], onclick: () => { if (busy || locked) return; qState.interacted = true; sig = sig === k ? null : k; refresh(); } }));
    const okBtn = h('button', { type: 'button', class: 'ctrl go problem-go', text: '✓ Valider', onclick: validate });
    const clearBtn = h('button', { type: 'button', class: 'ctrl', text: 'Effacer', 'aria-label': 'Tout effacer', onclick: () => { if (busy || locked) return; sel = []; sig = null; refresh(); } });
    const card = h('div', { class: 'question-card problem-card' }, textBox);
    const ops = h('div', { class: 'op-row' }, ...opBtns);
    const actions = h('div', { class: 'controls' }, clearBtn, okBtn);
    const lines = textBox.querySelectorAll('.problem-line'), askLine = lines[lines.length - 1];
    /* « Que cherche-t-on ? » : relire la question puis dire ce qu'elle demande. Aide facultative : la réussite n'est alors plus « autonome » (sans pénalité). */
    const lookBtn = h('button', { type: 'button', class: 'ctrl manip-btn look-btn', 'aria-expanded': 'false', text: '🔍 Que cherche-t-on ?', onclick: (e) => {
      const box = $('hint'), btn = e.currentTarget;
      if (locked) return;
      qState.interacted = true; qState.manip = true;
      if (btn.getAttribute('aria-expanded') === 'true') { box.hidden = true; box.innerHTML = ''; btn.setAttribute('aria-expanded', 'false'); askLine.classList.remove('ask'); return; }
      askLine.classList.add('ask');
      box.innerHTML = ''; box.hidden = false;
      const say = `${askLine.textContent} ${cur.look}`;
      box.append(h('div', { class: 'hint-title', text: '🔍 Que cherche-t-on ?' }), h('div', { class: 'hint-body' }, h('p', { class: 'hint-text look-q', text: askLine.textContent }), h('p', { class: 'hint-text look-a', text: cur.look }), Sound.canSpeak() ? listenButton(() => say) : null));
      if (box.scrollIntoView) box.scrollIntoView({ block: 'nearest' });
      btn.setAttribute('aria-expanded', 'true');
    } });
    /* « Schéma » : la situation dessinée en barres (le tout et ses parties, ou deux quantités comparées). Ne donne jamais la réponse. */
    const schemaBtn = h('button', { type: 'button', class: 'ctrl manip-btn schema-btn', 'aria-expanded': 'false', text: '📊 Schéma', onclick: (e) => {
      const box = $('hint'), btn = e.currentTarget;
      if (locked) return;
      qState.interacted = true; qState.manip = true;
      if (btn.getAttribute('aria-expanded') === 'true') { box.hidden = true; box.innerHTML = ''; btn.setAttribute('aria-expanded', 'false'); return; }
      box.innerHTML = ''; box.hidden = false;
      box.append(h('div', { class: 'hint-title', text: '📊 Le schéma' }), h('div', { class: 'hint-body' }, schemaBox(Problems.schema(cur))));
      if (box.scrollIntoView) box.scrollIntoView({ block: 'nearest' });
      btn.setAttribute('aria-expanded', 'true');
    } });
    play.append(card, ops, preview, actions, h('div', { class: 'manip-row' }, lookBtn, schemaBtn, manipButton(() => ({ a: cur.a, b: cur.b, op: cur.main === '+' ? '+' : '-' }), iconFor(cur.text))));
    function toggle(chip) {
      if (busy || locked) return;
      qState.interacted = true;
      const k = sel.indexOf(chip);
      if (k >= 0) sel.splice(k, 1); else if (sel.length < 3) sel.push(chip);
      Sound.click();
      refresh();
    }
    function refresh() {
      chips.forEach((c) => { const k = sel.indexOf(c); c.classList.toggle('sel', k >= 0); c.setAttribute('aria-pressed', k >= 0 ? 'true' : 'false'); c.dataset.rank = k >= 0 ? String(k + 1) : ''; });
      opBtns.forEach((b) => { b.classList.toggle('sel', b.dataset.sig === sig); b.setAttribute('aria-pressed', b.dataset.sig === sig ? 'true' : 'false'); });
      const nums = sel.map((c) => Number(c.dataset.v));
      preview.textContent = nums.length === 0 && !sig ? '' : nums.length >= 2 && sig ? fmtCalc(sig, nums) : `${nums[0] !== undefined ? nums.join(' ') : '…'} ${sig ? SIGNS[sig][0] : ''}`.trim();
    }
    function validate() {
      if (busy || locked) return;
      const nums = sel.map((c) => Number(c.dataset.v));
      if (nums.length < 1 || !sig) { $('feedback').className = 'feedback'; $('feedback').textContent = 'Choisis les nombres et le signe.'; return; }
      busy = true; okBtn.disabled = true;
      qState.interacted = true;
      const j = Problems.judge(cur, { sig, nums });
      if (j.ok) { chosen(j.way, nums); return; }
      qState.errors++;
      if (!qState.errType) qState.errType = j.type;
      onWrong(Problems.MESSAGES[j.type] || Arith.NEUTRAL);
      askLine.classList.add('ask');                                  // dès la 1re erreur : la question est mise en valeur (« relis ce qu'on cherche »)
      setTimeout(() => { busy = false; okBtn.disabled = false; }, 450);
    }
    /* Démarche correcte. */
    function chosen(way, nums) {
      const res = cur.result, shown = way === 'complement' ? fmtCalc('?', [Math.min(...nums), Math.max(...nums)], res) : fmtCalc(cur.main, [cur.a, cur.b], res);
      if (cur.pos < 3) { onCorrect(shown); addCheckLine(); return; }              // étape 5 : le jeu affiche le calcul et le résultat
      recordMainResult();
      save(); // La compréhension est acquise, le résultat reste à valider.
      const calc = Problems.calcOf(cur, way);
      qState.calc = { op: calc.op, complement: calc.complement, errors: 0, errType: null, interacted: false, pending: true };
      resultStage(way);
    }
    function resultStage(way) {
      attempts = 0; revealFn = null;
      cur.hint = { type: 'blocks', a: cur.a, b: cur.b, op: cur.main === '+' ? '+' : '-', result: cur.result, hops: ERM.Math && ERM.Math.hops ? ERM.Math.hops(cur.a, cur.result) : [] };
      $('consigne').textContent = 'Écris le résultat !';
      $('feedback').className = 'feedback'; $('feedback').textContent = '';
      $('hint').hidden = true; $('hint').innerHTML = '';
      play.innerHTML = '';
      const gb = gameBanner(); if (gb) play.append(gb);
      const kp = buildKeypad((typed) => {
        if (locked) return;
        qState.calc.interacted = true;
        if (typed === cur.answer) { finishCalc(way); return; }
        const c = Arith.classify(cur.op, cur.a, cur.b, Number(typed));
        qState.calc.errors++;
        if (!qState.calc.errType && c) qState.calc.errType = c.type;
        // Réponse invraisemblable (plus petite qu'en ajoutant, plus grande qu'en enlevant) : on fait vérifier la cohérence plutôt que de corriger.
        const coh = (!c || c.type === 'ambigu' || c.type === 'other' || c.type === 'op_inverse') ? Problems.coherence(cur, typed) : '';
        onWrong(coh || (c ? c.message : Arith.NEUTRAL));
        kp.clear();
        setTimeout(() => { if (numericKeys === kp) kp.release(); }, 450);
      });
      numericKeys = kp;
      const expr = way === 'complement' ? [`${Math.min(cur.a, cur.b)} +`, `= ${Math.max(cur.a, cur.b)}`] : [`${cur.a} ${cur.main} ${cur.b} =`, ''];
      play.append(h('div', { class: 'question-card problem-card compact' }, (() => { const c = textBox.cloneNode(true); c.querySelectorAll('.num-chip').forEach((b) => { b.disabled = true; b.classList.remove('sel', 'hl'); }); return c; })()),
        h('div', { class: 'question-card arith-card' }, h('div', { class: 'prompt arith-prompt' }, h('span', { text: expr[0] }), kp.display, expr[1] ? h('span', { text: expr[1] }) : null)),
        kp.el);
      revealFn = () => { if (attempts >= 3) showGuided(); };
      cur.guided = Arith.guided(cur.op, cur.a, cur.b);
    }
    function finishCalc(way) {
      const sk = skillsRec(), c = qState.calc;
      c.pending = false;
      if (sk) Progress.recordCalc(sk, c.op, c.errors === 0 ? 'F' : 'H', { subtype: c.complement ? 'complement' : 'direct', classIdx: cur.classIdx, errors: c.errors, err: c.errType });
      onCorrect(way === 'complement' ? fmtCalc('?', [Math.min(cur.a, cur.b), Math.max(cur.a, cur.b)], cur.result) : fmtCalc(cur.main, [cur.a, cur.b], cur.result));
      addCheckLine();
    }
    /* Après la bonne réponse : l'opération inverse vérifie le résultat (habitude de contrôle, sans rien demander de plus). */
    function addCheckLine() {
      const fb = $('feedback');
      if (fb && fb.classList.contains('ok') && !fb.querySelector('.check-line')) fb.append(h('span', { class: 'check-line', text: Problems.checkLine(cur) }));
    }
    // Aide renforcée (2e erreur) : les nombres utiles sont soulignés ; 3e : le modèle de la démarche.
    revealFn = () => {
      chips.forEach((c) => c.classList.toggle('hl', Number(c.dataset.v) === cur.a || Number(c.dataset.v) === cur.b));
      if (cur.look && !$('hint').querySelector('.look-a')) $('hint').append(h('p', { class: 'hint-text look-a', text: '🔍 ' + cur.look }));
      if (attempts >= 3 && !$('hint').querySelector('.guided')) {
        const model = cur.main === '+' ? fmtCalc('+', [cur.a, cur.b]) : fmtCalc('−', [cur.a, cur.b]);
        $('hint').append(h('div', { class: 'guided' }, h('div', { class: 'hint-title', text: '👣 Le calcul' }), h('p', { class: 'hint-text big-calc', text: model })));
      }
    };
    refresh();
  }
  /* ---------- Scènes de calcul : la même opération posée dans un vrai décor, avec une manipulation propre à chaque lieu ----------
   * Station : réservoir et pompe (±10, ±1) ; Péage : pièces et billets, monnaie à rendre ; Parking : places numérotées, la voiture se déplace.
   * Toutes répondent par `answerScene(valeur)` : mêmes règles d'erreur, d'aides et d'enregistrement que le pavé numérique. */
  const litres = (n) => `${n} litre${n > 1 ? 's' : ''}`;
  const SCENES = {
    station: { add: (a, b) => [`Tu as ${litres(a)}.`, `Ajoute ${litres(b)} au réservoir.`], sub: (a, b) => [`Tu as ${litres(a)}.`, `Enlève ${litres(b)} du réservoir.`] },
    peage: { add: (a, b) => [`Deux tickets : ${a} € et ${b} €.`, 'Combien dans la caisse ?'], sub: (a, b) => [`Le ticket coûte ${b} €. Tu donnes ${a} €.`, 'Combien de monnaie rendre ?'] },
    parking: { add: (a, b) => [`Ta voiture est à la place ${a}.`, `Elle avance de ${b} places. Où se gare-t-elle ?`], sub: (a, b) => [`Ta voiture est à la place ${a}.`, `Elle recule de ${b} places. Où se gare-t-elle ?`] }
  };
  function sceneIntro(game) {
    const [l1, l2] = SCENES[game][cur.op](cur.a, cur.b);
    cur.sceneText = `${l1} ${l2}`;
    return h('div', { class: 'scene-text' }, h('p', { text: l1 }), h('p', { class: 'scene-q', text: l2 }));
  }
  /* Valeur proposée par la scène (nombre) → juste, ou erreur avec message prudent. Renvoie true si juste. */
  function answerScene(n, retry) {
    if (locked) return false;
    qState.interacted = true;
    if (String(n) === cur.answer) { celebrate(); onCorrect(`${cur.a} ${signOf(cur.op)} ${cur.b} = ${cur.answer}`); return true; }
    const c = Arith.classify(cur.op, cur.a, cur.b, Number(n));
    qState.errors++;
    if (!qState.errType && c) qState.errType = c.type;
    onWrong(c ? c.message : Arith.NEUTRAL);
    if (retry) setTimeout(retry, 450);
    return false;
  }
  const validateBtn = (fn) => h('button', { type: 'button', class: 'ctrl go scene-go', text: 'Valider ✓', onclick: fn });

  /* ----- Station-service : réservoir gradué et pompe d'essai ----- */
  function tankScale(q) {
    return q.a + q.b > 50 ? 100 : q.a + q.b > 20 ? 50 : 20;
  }
  /* ================= Mini-jeux immersifs (décors et éléments : assets/scenes, assets/elements) ================= */
  /* Décor : image en fond du `.stage` ; si elle manque, le dégradé du CSS prend le relais (jamais de blocage). */
  const stageEl = (game, ...kids) => h('div', { class: `stage stage-${game}` }, ...kids);
  /* Consigne en deux courtes lignes ; les nombres ressortent en gros pour qu'on voie tout de suite les quantités. */
  const withNumbers = (t) => { const f = document.createDocumentFragment(); t.split(/(\d+)/).forEach((x) => { if (/^\d+$/.test(x)) f.append(h('b', { class: 'qn', text: x })); else if (x) f.append(document.createTextNode(x)); }); return f; };
  const sceneBanner = (game, override) => {
    const [l1, l2] = override || SCENES[game][cur.op](cur.a, cur.b);
    cur.sceneText = `${l1} ${l2}`;
    const p1 = h('p'), p2 = h('p', { class: 'scene-q' });
    p1.append(withNumbers(l1)); p2.append(withNumbers(l2));
    return h('div', { class: 'scene-text' }, p1, p2);
  };
  /* Réussite : étoiles et étincelles qui jaillissent du décor, petit tampon ✓ ; rien de bloquant (≤ 1,2 s), immobile si le mouvement est réduit. */
  function celebrate(extra) {
    const st = document.querySelector('#play .stage') || document.querySelector('#play');
    if (!st) return;
    st.classList.add('win');
    if (extra) st.classList.add(extra);
    const layer = h('div', { class: 'win-layer', 'aria-hidden': 'true' });
    for (let i = 0; i < 18; i++) layer.append(h('span', { class: 'confetti', style: `--x:${Math.round((Math.random() - 0.5) * 520)}px;--y:${Math.round(120 + Math.random() * 160)}px;--d:${Math.round(Math.random() * 250)}ms;--r:${Math.round(Math.random() * 360)}deg`, text: ['⭐', '✨', '🎉', '🌟'][i % 4] }));
    layer.append(h('div', { class: 'win-stamp', text: '✓' }));
    st.append(layer);
    setTimeout(() => layer.remove(), 1500);
  }
  /* Pièces et billets : images découpées (assets/elements) ; élément dynamique si l'image manque. */
  const MONEY_FILE = { 1: 'piece1', 2: 'piece2', 5: 'billet5', 10: 'billet10', 20: 'billet20' };
  function moneyImg(v) {
    const wrap = h('span', { class: `mimg m${v}`, role: 'img', 'aria-label': v >= 5 ? `Billet de ${v} euros` : `Pièce de ${v} euro${v > 1 ? 's' : ''}` });
    const img = new Image(); img.alt = ''; img.draggable = false; img.src = `assets/elements/${MONEY_FILE[v]}.webp`;
    img.onerror = () => { wrap.innerHTML = ''; wrap.append(moneyEl(v)); };
    wrap.append(img);
    return wrap;
  }
  const pumpSVG = () => `<svg class="st-pump-svg" viewBox="0 0 190 300" aria-hidden="true">
    <ellipse cx="80" cy="288" rx="74" ry="9" fill="#0003"/>
    <rect x="18" y="26" width="124" height="258" rx="16" fill="#f4f6f9" stroke="#1d3557" stroke-width="4"/>
    <path d="M18 42a16 16 0 0 1 16-16h92a16 16 0 0 1 16 16v26H18z" fill="#e63946" stroke="#1d3557" stroke-width="4"/>
    <rect x="18" y="68" width="124" height="14" fill="#1d5fa8"/>
    <rect x="34" y="94" width="92" height="56" rx="8" fill="#0b3d2e" stroke="#1d3557" stroke-width="3"/>
    <text x="80" y="110" font-size="11" text-anchor="middle" fill="#7dffb2" font-family="Arial" font-weight="bold">LITRES</text>
    <text class="st-disp" x="80" y="140" font-size="28" text-anchor="middle" fill="#7dffb2" font-family="monospace" font-weight="bold">0</text>
    <rect x="34" y="164" width="92" height="26" rx="6" fill="#dfe6ee" stroke="#1d3557" stroke-width="2"/>
    <circle cx="52" cy="177" r="6" fill="#2a9d8f"/><circle cx="80" cy="177" r="6" fill="#f4a261"/><circle cx="108" cy="177" r="6" fill="#e63946"/>
    <rect x="30" y="208" width="100" height="62" rx="8" fill="#cfd8e3" stroke="#1d3557" stroke-width="3"/>
    <path d="M142 120 q40 6 36 70 t-18 60" fill="none" stroke="#222" stroke-width="7" stroke-linecap="round"/>
    <g class="st-nozzle"><rect x="146" y="236" width="30" height="14" rx="5" fill="#222" transform="rotate(-18 160 243)"/><rect x="132" y="238" width="22" height="8" rx="3" fill="#f77f00" transform="rotate(-18 143 242)"/></g>
  </svg>`;
  const barrierSVG = () => `<svg class="ps-barrier-svg" viewBox="0 0 240 150" aria-hidden="true">
    <ellipse cx="36" cy="140" rx="34" ry="7" fill="#0003"/>
    <rect x="10" y="40" width="52" height="98" rx="8" fill="#f77f00" stroke="#7a3b00" stroke-width="3"/>
    <rect x="42" y="40" width="20" height="98" rx="6" fill="#1d5fa8"/>
    <rect x="18" y="64" width="26" height="12" rx="3" fill="#0b3d2e"/>
    <g class="ps-arm" style="transform-origin:48px 54px"><rect x="48" y="46" width="188" height="16" rx="6" fill="#fff" stroke="#333" stroke-width="2.5"/>
      <path d="M72 46h18l-10 16H62zM112 46h18l-10 16h-18zM152 46h18l-10 16h-18zM192 46h18l-10 16h-18z" fill="#d62828"/><circle cx="48" cy="54" r="9" fill="#9aa5b1" stroke="#333" stroke-width="2"/></g>
    <rect x="76" y="20" width="6" height="118" fill="#9aa5b1"/><rect x="68" y="6" width="22" height="46" rx="6" fill="#222"/>
    <circle class="ps-lamp-r" cx="79" cy="18" r="7" fill="#e63946"/><circle class="ps-lamp-g" cx="79" cy="40" r="7" fill="#2a9d8f" opacity=".25"/>
  </svg>`;

  /* ----- Station-service : vraie pompe, grand réservoir qui se remplit, litres présents / ajoutés / restants ----- */
  function renderTankSum(play) {
    // Réservoir central et grand : l'enfant règle le niveau avec de gros boutons, puis valide. La réponse est le niveau final.
    const max = tankScale(cur), minor = max <= 20 ? 1 : 5;
    const tight = !!(window.matchMedia && window.matchMedia('(orientation:landscape) and (max-height:440px)').matches);   // petit écran en paysage : graduations plus espacées
    const step = max <= 20 ? 5 : max === 100 && tight ? 20 : 10;
    let level = cur.a, busy = false, flowTimer = null;
    const liq = h('div', { class: 'st2-liq' });
    const base = h('div', { class: 'mt-fill' }), plus = h('div', { class: 'mt-add' }), minus = h('div', { class: 'mt-drain' });
    const stream = h('div', { class: 'mt-stream', 'aria-hidden': 'true' });
    const startLine = h('div', { class: 'st2-startline', style: `bottom:${(cur.a / max) * 100}%` }), targetLine = h('div', { class: 'st2-targetline', hidden: true, style: `bottom:${(Number(cur.answer) / max) * 100}%` });
    liq.append(base, plus, minus, stream, startLine, targetLine);
    const glass = h('div', { class: 'st2-glass', role: 'img', 'aria-label': `Réservoir de ${max} litres` }, liq);
    const scale = h('div', { class: 'st2-scale', 'aria-hidden': 'true' }), marks = h('div', { class: 'st2-marks' });
    for (let v = 0; v <= max; v += minor) scale.append(h('div', { class: 'st2-tick' + (v % step === 0 ? ' major' : ''), style: `bottom:${(v / max) * 100}%` }, v % step === 0 ? h('span', { text: v }) : null));
    const startMark = h('div', { class: 'st2-start', style: `bottom:${(cur.a / max) * 100}%` }, h('span', { text: `${cur.a} L` }));
    const targetMark = h('div', { class: 'st2-target', hidden: true, style: `bottom:${(Number(cur.answer) / max) * 100}%` }, h('span', { text: `${cur.answer} L` }));
    marks.append(startMark, targetMark);
    const tank = h('div', { class: 'st2-tank' }, scale, glass, marks);
    const now = h('output', { class: 'st2-now', 'aria-live': 'polite' });
    const pumpEl = h('div', { class: 'st2-pump', html: pumpSVG(), 'aria-hidden': 'true' });
    const veh = h('div', { class: 'st2-veh', html: vehicleSide(currentVehicle()), 'aria-hidden': 'true' });
    const disp = pumpEl.querySelector('.st-disp');
    const refresh = (flow) => {
      const lo = Math.min(level, cur.a);
      base.style.height = `${(lo / max) * 100}%`;
      plus.style.bottom = `${(cur.a / max) * 100}%`; plus.style.height = `${(Math.max(0, level - cur.a) / max) * 100}%`;
      minus.style.bottom = `${(level / max) * 100}%`; minus.style.height = `${(Math.max(0, cur.a - level) / max) * 100}%`;
      now.textContent = `${level} L`;
      disp.textContent = String(Math.abs(level - cur.a));
      if (flow) { stream.style.height = `${100 - (level / max) * 100}%`; stage.classList.add('pumping'); clearTimeout(flowTimer); flowTimer = setTimeout(() => stage.classList.remove('pumping'), 800); }
    };
    const move = (d) => { if (locked || busy) return; qState.interacted = true; const n = Math.max(0, Math.min(max, level + d)); if (n === level) { Sound.soft(); return; } level = n; Sound.pump(d > 0, Math.abs(d) >= 10); refresh(d > 0); };
    const deltas = cur.op === 'add' ? (max <= 20 ? [-1, 1, 5] : [-1, 1, 5, 10]) : (max <= 20 ? [-5, -1, 1] : [-10, -5, -1, 1]);
    const keys = h('div', { class: 'st2-keys' }, deltas.map((d) => h('button', { type: 'button', class: 'ctrl st2-key ' + (d > 0 ? 'plus' : 'minus'), 'data-d': d, text: `${d > 0 ? '+' : '−'}${Math.abs(d)} L`, 'aria-label': `${d > 0 ? 'Ajouter' : 'Enlever'} ${Math.abs(d)} litre${Math.abs(d) > 1 ? 's' : ''}`, onclick: () => move(d) })));
    const validate = () => {
      if (locked || busy) return;
      busy = true;
      if (!answerScene(String(level), () => { busy = false; })) { setTimeout(() => { busy = false; }, 450); }
    };
    numericKeys = { press() {}, back() {}, clear() {}, release() { busy = false; }, submit: validate };
    const go = validateBtn(validate);
    const stage = stageEl('station', sceneBanner('station'),
      h('div', { class: 'st2' },
        h('div', { class: 'st2-deco' }, pumpEl, veh),
        h('div', { class: 'st2-mid' }, h('div', { class: 'st2-nowrow' }, h('span', { text: 'Maintenant' }), now), tank),
        h('div', { class: 'st2-ctl' }, keys, go)));
    play.append(stage);
    revealFn = () => {
      targetMark.hidden = false; targetLine.hidden = false;
      const sp = targetMark.firstChild, near = (Math.abs(Number(cur.answer) - cur.a) / max) * tank.clientHeight < 28;
      if (sp && near) sp.style.top = Number(cur.answer) >= cur.a ? '-1.9em' : '0.5em';
      if (attempts >= 3) showGuided();
    };   // le trait cible n'apparaît qu'en aide (il donnerait la réponse)
    refresh(false);
  }

  /* ----- Péage : borne, barrière, vraies pièces et billets à poser, tarif et sommes versées en direct ----- */
  function renderTollSum(play) {
    const PIECES = [20, 10, 5, 2, 1], tray = [];
    let busy = false;
    const total = () => tray.reduce((x, y) => x + y, 0);
    const add = cur.op === 'add';
    const led = h('div', { class: 'ps-led', role: 'status', 'aria-live': 'polite' });
    const zone = h('div', { class: 'tp-zone', 'aria-label': 'Ton paiement' });
    const ledLines = () => (add
      ? [['Ticket 1', `${cur.a} €`], ['Ticket 2', `${cur.b} €`], ['Dans la caisse', `${total()} €`]]
      : [['Tarif', `${cur.b} €`], ['Tu donnes', `${cur.a} €`], ['Monnaie rendue', `${total()} €`]]);
    const refresh = () => {
      zone.innerHTML = '';
      tray.forEach((v, i) => zone.append(h('button', { type: 'button', class: 'tp-piece', 'aria-label': `Reprendre ${v} euros`, onclick: () => { if (busy || locked) return; tray.splice(i, 1); refresh(); } }, moneyImg(v))));
      if (!tray.length) zone.append(h('span', { class: 'tp-hint', text: 'Touche les pièces et les billets' }));
      led.innerHTML = '';
      ledLines().forEach(([k, v], i) => led.append(h('p', { class: i === 2 ? 'last' : '' }, h('span', { text: k }), h('b', { text: v }))));
    };
    const addP = (v) => { if (busy || locked) return; qState.interacted = true; if (tray.length >= 24) { Sound.soft(); return; } tray.push(v); Sound.click(); refresh(); zone.lastElementChild && zone.lastElementChild.classList.add('drop'); };
    const bank = h('div', { class: 'tp-bank' }, PIECES.map((v) => h('button', { type: 'button', class: 'money-btn tp-src', 'aria-label': `Prendre ${v} euros`, onclick: () => addP(v) }, moneyImg(v))));
    const ok = validateBtn(() => {
      if (busy || locked) return;
      busy = true; ok.disabled = true;
      if (answerScene(total(), () => { busy = false; ok.disabled = false; })) {
        stage.classList.add('paid');                        // paiement + barrière qui s'ouvre + la voiture passe
        stage.querySelector('.ps-grid').append(h('div', { class: 'ps-car', html: vehicleSide(currentVehicle()) }));
        led.innerHTML = ''; led.append(h('p', { class: 'last' }, h('b', { text: add ? 'Merci ! Bonne route 🚗' : 'Monnaie rendue. Bonne route 🚗' })));
      } else { tray.length = 0; refresh(); }
    });
    const clear = h('button', { type: 'button', class: 'ctrl', text: 'Effacer ↺', onclick: () => { if (busy || locked) return; tray.length = 0; refresh(); } });
    const borne = h('div', { class: 'ps-borne' }, h('img', { src: 'assets/elements/borne.webp', alt: '', draggable: false, onerror: (e) => { e.target.replaceWith(h('div', { class: 'ps-borne-fallback', text: '🏧' })); } }));
    const stage = stageEl('peage', sceneBanner('peage'),
      h('div', { class: 'ps-grid' }, borne, h('div', { class: 'tp-machine' }, led, bank, zone, h('div', { class: 'controls' }, clear, ok)), h('div', { class: 'ps-barrier', html: barrierSVG() })));
    play.append(stage);
    revealFn = () => { if (attempts >= 3) showGuided(); };
    refresh();
  }

  /* ----- Parking : places numérotées, véhicules à déplacer, arrivées et départs animés ----- */
  const PK_COLORS = ['#e63946', '#2b6cb0', '#2a9d8f', '#f77f00', '#6c757d', '#8e44ad', '#f4d35e'];
  function renderParkSum(play) {
    const eligible = cur.a <= 30 && (cur.op === 'sub' || cur.a + cur.b <= 30);
    if (eligible && S.leg.q % 2 === 1) return renderParkCount(play);
    return renderParkMove(play);
  }
  function renderParkMove(play) {
    const cols = window.innerWidth < 560 ? 5 : 10, lo = Math.min(cur.a, cur.result), hi = Math.max(cur.a, cur.result);
    let r0 = Math.floor((lo - 1) / cols), r1 = Math.floor((hi - 1) / cols);
    if (r1 - r0 < 1) { if (r0 > 0) r0--; else r1++; }
    // Jamais plus de deux rangées : celle de départ et celle d'arrivée (un « ⋮ » marque les rangées sautées), pour que tout tienne à l'écran.
    const rows = r1 - r0 > 1 ? [r0, r1] : [r0, r1];
    let at = cur.a, busy = false;
    const grid = h('div', { class: 'pk-grid', style: `--cols:${cols}`, role: 'group', 'aria-label': 'Places du parking' });
    const cells = new Map();
    rows.forEach((r, ri) => {
      if (ri === 1 && r - rows[0] > 1) grid.append(h('div', { class: 'pk-gap', 'aria-hidden': 'true', text: '⋮' }));
      for (let c = 1; c <= cols; c++) {
        const v = r * cols + c;
        if (v > 100) continue;
        const b = h('button', { type: 'button', class: 'pk-spot', 'data-v': v, 'aria-label': `Place ${v}`, onclick: () => go(v) }, h('span', { class: 'pk-num', text: v }));
        cells.set(v, b); grid.append(b);
      }
    });
    const carHtml = () => vehicleTop(currentVehicle());
    const mark = (anim) => cells.forEach((b, v) => { b.classList.toggle('has-car', v === at); b.classList.toggle('start', v === cur.a && v !== at); let car = b.querySelector('.pk-car'); if (v === at) { if (!car) b.append(h('span', { class: 'pk-car' + (anim ? ' arrive' : ''), html: carHtml() })); } else if (car) car.remove(); });
    const go = (v) => { if (busy || locked) return; qState.interacted = true; if (v === at) return; at = v; Sound.move(mountKind()); mark(true); };
    const ok = validateBtn(() => {
      if (busy || locked) return;
      busy = true; ok.disabled = true;
      answerScene(at, () => { busy = false; ok.disabled = false; at = cur.a; mark(false); });
    });
    play.append(stageEl('parking', sceneBanner('parking'), h('div', { class: 'pk-lot' }, grid), h('div', { class: 'controls' }, ok)));
    revealFn = () => { if (attempts >= 3) showGuided(); };
    mark(false);
  }
  /* Arrivées / départs : on fait entrer ou sortir des voitures, puis on écrit combien il y en a. */
  function renderParkCount(play) {
    const add = cur.op === 'add', cars = [];
    let busy = false;
    const grid = h('div', { class: 'pk-grid pk-bays', style: '--cols:10', role: 'group', 'aria-label': 'Places du parking' });
    const bays = []; for (let v = 1; v <= 30; v++) { const b = h('div', { class: 'pk-bay' }, h('span', { class: 'pk-num', text: v })); bays.push(b); grid.append(b); }
    const count = h('output', { class: 'pk-count', 'aria-live': 'polite' });
    const park = (arrive, own) => {
      const i = cars.length;
      if (arrive) {
        if (i >= 30) return;
        const col = PK_COLORS[(i * 3 + cur.a) % PK_COLORS.length];
        const el = h('span', { class: 'pk-car arrive', html: own ? vehicleTop(currentVehicle()) : vehicleTop({ kind: 'car', color: col }) });
        if (own) el.dataset.own = '1';
        bays[i].append(el); cars.push(el);
      } else {
        if (!i) { Sound.soft(); return; }
        const el = cars.pop(); el.classList.add('leave'); setTimeout(() => el.remove(), 450);
      }
      count.textContent = `Voitures garées : ${cars.length}`;
    };
    for (let i = 0; i < cur.a; i++) { const col = PK_COLORS[(i * 3 + cur.a) % PK_COLORS.length]; const el = h('span', { class: 'pk-car', html: vehicleTop({ kind: 'car', color: col }) }); bays[i].append(el); cars.push(el); }
    count.textContent = `Voitures garées : ${cars.length}`;
    const act = (arrive) => { if (busy || locked) return; qState.interacted = true; Sound.move(mountKind()); park(arrive, arrive && !cars.some((c) => c.dataset.own)); };
    const inB = h('button', { type: 'button', class: 'ctrl pk-in-btn', text: '➕ Une voiture arrive', onclick: () => act(true) });
    const outB = h('button', { type: 'button', class: 'ctrl pk-out-btn', text: '➖ Une voiture part', onclick: () => act(false) });
    const kp = buildKeypad((typed) => { busy = true; if (!answerScene(typed, () => { busy = false; kp.clear(); kp.release(); })) kp.clear(); });
    numericKeys = kp;
    const movement = add ? (cur.b === 1 ? 'arrive' : 'arrivent') : (cur.b === 1 ? 'part' : 'partent');
    const override = [`Le parking a ${cur.a} voiture${cur.a > 1 ? "s" : ""}. ${cur.b} ${movement}.`, add ? "Combien de voitures en tout ?" : "Combien en reste-t-il ?"]; 
    const st = stageEl('parking', sceneBanner('parking', override),
      h('div', { class: 'pk-lot' }, grid, h('div', { class: 'pk-controls' }, inB, outB, count)),
      h('div', { class: 'pk-side' }, h('div', { class: 'arith-card question-card' }, h('div', { class: 'prompt arith-prompt' }, h('span', { text: `${cur.a} ${signOf(cur.op)} ${cur.b} =` }), kp.display)), kp.el));
    st.classList.add('count-mode');
    play.append(st);
    revealFn = () => { if (attempts >= 3) showGuided(); };
  }

  /* 3e erreur : le modèle pas à pas (1 à 4 petites étapes). */
  /* Pas à pas : chaque petit calcul est complété par l'enfant, un seul à la fois. Une erreur ne coûte rien (on réessaie). */
  function showGuided() {
    const box = $('hint');
    if (!cur.guided || box.querySelector('.guided')) return;
    if (qState) qState.guidedUsed = true;
    box.hidden = false;
    const list = h('ol', { class: 'guided-list' });
    const items = cur.guided.map((st, i) => {
      const m = /^(.*= )(-?\d+)$/.exec(st);
      const li = h('li', { class: 'guided-step' + (i === 0 ? ' open' : '') });
      if (!m) { li.textContent = st; return { li, done: true }; }
      const input = h('input', { class: 'guided-in', type: 'text', inputmode: 'numeric', maxlength: String(m[2].length), 'aria-label': 'Résultat de ' + m[1], autocomplete: 'off', disabled: i !== 0 });
      const state = { li, input, ans: m[2], done: false };
      li.append(h('span', { text: m[1] }), input, h('span', { class: 'guided-ok', 'aria-hidden': 'true' }));
      input.addEventListener('input', () => {
        if (input.value.length < m[2].length) { li.classList.remove('bad'); return; }
        if (input.value === m[2]) {
          state.done = true; input.disabled = true; li.classList.remove('bad'); li.classList.add('ok'); li.querySelector('.guided-ok').textContent = ' ✓'; Sound.success && Sound.success();
          const nxt = items[i + 1];
          if (nxt && nxt.input) { nxt.input.disabled = false; nxt.li.classList.add('open'); nxt.input.focus(); }
        } else { li.classList.add('bad'); input.value = ''; Sound.soft(); }
      });
      return state;
    });
    items.forEach((it) => list.append(it.li));
    box.append(h('div', { class: 'guided' }, h('div', { class: 'hint-title', text: '👣 Pas à pas : complète chaque étape' }), list));
    if (box.scrollIntoView) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    const first = items[0] && items[0].input; if (first && !first.disabled) setTimeout(() => first.focus(), 60);
  }

  function renderJourneyMap(container) {
    container.innerHTML = mapSVG({ mode: 'mini', t: S.leg.q / QUESTIONS_PER_LEG });
    ERM.Atlas?.connect(container, h, S.leg);
  }

  function renderLegHeader() {
    const route = routeBetween(S.leg.from, S.leg.to);
    const box = $('leg-header');
    box.innerHTML = '';
    const markers = h('div', { class: 'markers', 'aria-label': `Étape ${S.leg.q + 1} sur ${QUESTIONS_PER_LEG}` });
    const metres = route.km < 5; // petits trajets à pied : bornes en mètres
    for (let i = 0; i < QUESTIONS_PER_LEG; i++) {
      const v = metres ? Math.round((route.km * 1000 * (i + 1)) / QUESTIONS_PER_LEG / 10) * 10 : Math.round((route.km * (i + 1)) / QUESTIONS_PER_LEG);
      markers.append(kmMarker(metres ? groupThousands(v) : v, i < S.leg.q ? 'done' : i === S.leg.q ? 'current' : '', metres ? 'm' : 'km'));
    }
    const mini = h('div', { class: 'leg-map', id: 'leg-map' });
    renderJourneyMap(mini);
    const from = cityById(S.leg.from), to = cityById(S.leg.to);
    // Dernière étape d'un trajet entre deux pays : panneau de frontière du pays d'arrivée.
    const crossing = from.code !== to.code && S.leg.q === QUESTIONS_PER_LEG - 1;
    box.append(...[destSign(route, to.name), crossing ? borderSign(to) : null, mini, markers].filter(Boolean));
  }

  /* ---------- Barre des étapes : le véhicule choisi avance vers le drapeau à chaque étape réussie ----------
   * Calme : aucun chronomètre, aucune course ; le véhicule ne bouge que quand l'enfant a répondu juste. */
  const FLAG_SVG = '<svg viewBox="0 0 32 40" width="30" height="38" aria-hidden="true"><path d="M5 3 V38" stroke="#444" stroke-width="3" stroke-linecap="round"/>' +
    '<rect x="6" y="4" width="22" height="16" fill="#fff" stroke="#222" stroke-width="1.5"/>' +
    '<path d="M6 4h5.5v5.3H6zM17 4h5.5v5.3H17zM11.5 9.3H17v5.3h-5.5zM22.5 9.3H28v5.3h-5.5zM6 14.6h5.5V20H6zM17 14.6h5.5V20H17z" fill="#222"/></svg>';
  function stepBarState(q) {
    return { step: Math.min(q + 1, QUESTIONS_PER_LEG), p: q / QUESTIONS_PER_LEG };
  }
  function renderStepBar() {
    const box = $('step-bar');
    if (!box || !S.leg) return;
    const n = QUESTIONS_PER_LEG, q = S.leg.q;
    const st = stepBarState(q);
    box.innerHTML = '';
    box.setAttribute('role', 'progressbar');
    box.setAttribute('aria-valuemin', '0');
    box.setAttribute('aria-valuemax', String(n));
    box.setAttribute('aria-valuenow', String(q));
    box.setAttribute('aria-label', `Étape ${st.step} sur ${n}`);
    const dots = [];
    for (let k = 1; k < n; k++) dots.push(h('span', { class: 'sb-dot' + (k <= q ? ' done' : ''), style: `--d:${k / n}`, 'data-k': k }));
    const line = h('div', { class: 'sb-line', style: `--p:${st.p}` },
      h('div', { class: 'sb-rail' }, h('div', { class: 'sb-fill' })),
      ...dots,
      h('span', { class: 'sb-flag', html: FLAG_SVG }),
      h('span', { class: 'sb-veh', html: vehicleSide(currentVehicle()) }));
    box.append(h('b', { class: 'sb-label', text: `Étape ${st.step} / ${n}` }), line);
  }
  /* Étape réussie : le véhicule glisse jusqu'au point suivant (la barre garde son numéro d'étape jusqu'à la question suivante). */
  function advanceStepBar() {
    const box = $('step-bar');
    if (!box || !S.leg) return;
    const q = S.leg.q, n = QUESTIONS_PER_LEG;
    const line = box.querySelector('.sb-line');
    if (line) line.style.setProperty('--p', String(q / n));
    box.querySelectorAll('.sb-dot').forEach((d) => d.classList.toggle('done', Number(d.dataset.k) <= q));
    box.setAttribute('aria-valuenow', String(q));
    const lbl = box.querySelector('.sb-label');
    if (lbl) lbl.textContent = `Étape ${Math.min(q, n)} / ${n} ✓`;
  }

  /* ---------- Lecture vocale ---------- */
  /* Signes lus comme à l'école : « 7 plus combien égale 10 ». */
  function spokenMath(t) {
    return String(t).replace(/\s*\+\s*/g, ' plus ').replace(/\s*[−-]\s*/g, ' moins ').replace(/\s*×\s*/g, ' fois ')
      .replace(/\s*=\s*/g, ' égale ').replace(/\?/g, ' combien ').replace(/\s+/g, ' ').trim();
  }
  const euros = (n) => `${n} euro${n > 1 ? 's' : ''}`;
  /* Texte de la question courante : la consigne puis les données du problème (jamais la réponse). */
  function questionSpeech() {
    if (!cur) return '';
    let more = '';
    if (cur.notion === 'compare') more = `Compare ${spokenMath(cur.hint.left)} et ${spokenMath(cur.hint.right)}.`;
    else if (cur.notion === 'monnaie' && cur.visual && cur.visual.type === 'coins') more = 'Tu vois ' + cur.visual.items.map(euros).join(', ') + '.';
    else if (cur.notion === 'monnaie' && cur.price) more = `Le prix est de ${euros(cur.price)}.`;
    else if (cur.notion === 'complements' && cur.target) more = cur.basket ? `La gourde contient ${cur.known} litres. Il faut aller jusqu’à ${cur.target}.` : `Le réservoir contient ${cur.known} litres. Il faut aller jusqu’à ${cur.target}.`;
    else if (cur.notion === 'reperage' && cur.target) more = `Case ${cur.target[0]} ${cur.target.slice(1)}.`;
    else if (cur.kind === 'problem') more = cur.text;
    else if (cur.kind === 'fmt') more = cur.speech || cur.text || cur.prompt;
    else if (cur.sceneText) more = cur.sceneText;
    else if (cur.prompt) more = spokenMath(cur.prompt) + '.';
    return `${cur.consigne} ${more}`.replace(/\s+/g, ' ').trim();
  }
  /* Lit le texte ; le bouton s'éclaire pendant la lecture. Sans synthèse vocale, rien ne se passe. */
  function speakWith(btn, text) {
    document.querySelectorAll('.listen-btn.speaking').forEach((b) => b.classList.remove('speaking'));
    Sound.speak(text, (st) => { if (btn) btn.classList.toggle('speaking', st === 'start'); });
  }
  /* Bouton « 🔊 Écouter » d'une carte postale ; masqué si le navigateur ne sait pas parler. */
  function listenButton(getText) {
    const b = h('button', { type: 'button', class: 'listen-btn', 'aria-label': 'Écouter à voix haute', text: '🔊 Écouter' });
    if (!Sound.canSpeak()) b.hidden = true;
    b.addEventListener('click', () => speakWith(b, getText()));
    return b;
  }

  /* Fait avancer la voiture le long de l'autoroute sur la petite carte (≤ 800 ms, ease-out). */
  function animateLegCar(fromT, toT) {
    const svg = document.querySelector('#leg-map svg');
    if (!svg || !S.leg) return;
    const g = routeGeom(routeBetween(S.leg.from, S.leg.to), S.leg.from, mapPoint);
    const car = svg.querySelector('.map-car'), done = svg.querySelector('.route-done');
    const paint = (t) => {
      const p = qAt(g, t);
      car.setAttribute('transform', carTf(p, qAngle(g, t)));
      done.setAttribute('d', qPart(g, t));
    };
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { paint(toT); return; }
    const dur = 800, t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      paint(fromT + (toT - fromT) * e);
      if (svg.isConnected && k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function stat(notion, ok) {
    if (creative) return;
    const st = (S.stats[notion] = S.stats[notion] || { ok: 0, ko: 0 });
    if (ok) st.ok++; else st.ko++;
  }

  /* ---------- Bilan de la séance (Mode Mentor) ----------
   * Gardé seulement en mémoire pendant la séance (rien n'est écrit dans la sauvegarde) :
   * par grande compétence, questions menées à bout, réussites au premier essai et erreurs. */
  const SESSION_CATS = [['add', 'Additions'], ['sub', 'Soustractions / Compléments'], ['mul', 'Multiplications'], ['money', 'Monnaie & Péage'], ['prob', 'Problèmes'], ['fmt', 'Exercices variés']];
  let session = { trips: 0, cats: {}, t0: 0, t1: 0, ex: 0, first: 0, manip: 0, guided: 0, ab: 0, errs: {}, worked: {}, validated: [], fmts: {} };
  /* Séance « pédagogique » (bilan détaillé du Mentor) : exercices menés à bout, réussites seules / avec aide, abandons, erreurs probables, compétences travaillées et validées. */
  function sessionNote(q, firstTry) {
    if (creative || !q) return;
    const now = Date.now();
    if (!session.t0) session.t0 = now;
    session.t1 = now;
    const manip = !!(qState && qState.manip), guided = !!(qState && qState.guidedUsed);
    session.ex++;
    if (firstTry && !manip) session.first++;                  // réussi seul, sans matériel
    else if (firstTry && manip) session.manip++;              // réussi du premier coup avec le matériel à manipuler
    if (guided) session.guided++;                             // pas à pas guidé affiché
    const key = q.track || (q.kind === 'problem' ? 'prob' : null);
    if (key) { const w = (session.worked[key] = session.worked[key] || { done: 0, first: 0 }); w.done++; if (firstTry && !manip) w.first++; }
    if (q.kind === 'fmt') { const f = (session.fmts[q.fmt] = session.fmts[q.fmt] || { done: 0, first: 0 }); f.done++; if (firstTry) f.first++; }
    if (qState && qState.errType) session.errs[qState.errType] = (session.errs[qState.errType] || 0) + 1;
    if (S.plan) { S.plan.done = Math.min(999, (S.plan.done || 0) + 1); }
  }
  function sessionSummary() {
    return { ex: session.ex, first: session.first, manip: session.manip, guided: session.guided, ab: session.ab, errs: session.errs, worked: session.worked, validated: session.validated, fmts: session.fmts,
      minutes: session.t0 ? Math.max(1, Math.round((session.t1 - session.t0) / 60000)) : 0 };
  }
  function sessionCat(q) {
    if (q && q.kind === 'fmt') return 'fmt';
    switch (q && q.notion) {
      case 'addsub': return q.hint && q.hint.op === '+' ? 'add' : 'sub';
      case 'complements': return 'sub';
      case 'tables': case 'doubles': return 'mul';
      case 'monnaie': return 'money';
      case 'problemes': return 'prob';
      default: return null; // comparer, heure, repérage : hors des quatre grandes compétences du bilan
    }
  }
  function sessionRecord(q, kind, firstTry) {
    if (creative) return;
    const c = sessionCat(q);
    if (!c) return;
    const r = (session.cats[c] = session.cats[c] || { done: 0, first: 0, err: 0 });
    if (kind === 'err') r.err++;
    else { r.done++; if (firstTry) r.first++; }
  }
  function sessionReset() {
    session.trips = 0;
    session.cats = {};
    Object.assign(session, { t0: 0, t1: 0, ex: 0, first: 0, manip: 0, guided: 0, ab: 0, errs: {}, worked: {}, validated: [], fmts: {} });
  }

  /* Félicitations variées (jamais deux fois de suite la même) ; plus chaleureuses quand l'enfant a su persévérer. */
  const PRAISE_FIRST = ['Bravo !', 'Super !', 'Génial !', 'Excellent !', 'Tu es en forme !', 'Du premier coup !', 'Parfait !'];
  const PRAISE_RETRY = ['Bravo, tu as réussi !', 'Tu as persévéré, bravo !', 'Bien joué, tu as trouvé !', 'Voilà, tu l’as !'];
  let lastPraise = '';
  /* Après une erreur corrigée : on félicite ce que l'enfant a réussi à corriger (d'après l'hypothèse sur l'erreur, sans la nommer). */
  const FIXED_PRAISE = { comp: 'Tu as bien relu l’histoire !', calc: 'Tu as corrigé ton calcul !', repr: 'Dizaines et unités sont à leur place !' };
  function praise(first) {
    const list = (first ? PRAISE_FIRST : PRAISE_RETRY).filter((x) => x !== lastPraise);
    lastPraise = list[Math.floor(Math.random() * list.length)];
    return lastPraise;
  }

  const recentPairs = [];
  function onCorrect(explain) {
    if (locked) return;
    locked = true;
    if (cur.refill) {
      // Un service supplémentaire ne valide aucune des trois questions de parcours.
      emitRefuel(cur, attempts === 0);
      S.leg.motion.waiting = false;
      save();
      Sound.success();

      $('feedback').className = 'feedback ok';
      $('feedback').textContent = 'Bravo ! ' + explain + ' L. On repart !';
      $('hint').hidden = true;
      clearTimeout(pendingAdvance);
      pendingAdvance = setTimeout(advance, 1300);
      return;
    }
    recordMainResult();
    Sound.success();
    if (cur.kind && !document.querySelector('#play .win-layer')) celebrate();
    if (liveCockpit) liveCockpit.nudge();
    S.stars++;
    stat(cur.notion, true);
    // Du premier coup = aucune erreur depuis le début de la question (dans un problème, `attempts` repart à 0 à l'étape du calcul : on compte aussi les erreurs de compréhension).
    const firstTry = attempts === 0 && !(qState && qState.errors);
    if (cur.disc && !creative && S.disc && Progress.discNote(S.disc, { k: cur.disc.k, pos: cur.disc.pos, ok: firstTry && !(qState && qState.manip) ? 1 : 0, m: qState && qState.manip ? 1 : 0, e: qState ? qState.errors : 0 })) save();
    sessionRecord(cur, 'ok', firstTry);
    sessionNote(cur, firstTry);
    emitRefuel(cur, firstTry);
    save();
    updateStars(true);
    const fb = $('feedback');
    fb.className = 'feedback ok';
    fb.textContent = praise(firstTry) + ' ' + (explain || '');
    const fixed = !firstTry && qState && (qState.calc && qState.calc.errType || qState.errType);
    if (fixed && FIXED_PRAISE[Progress.ERR_FAMILY['h_' + String(fixed).replace(/^h_/, '')]]) fb.textContent += ' ' + FIXED_PRAISE[Progress.ERR_FAMILY['h_' + String(fixed).replace(/^h_/, '')]];
    $('hint').hidden = true;
    if (qState && qState.reward) {
      showBonusToast(qState.reward);
      celebrate('mastered');
      fb.textContent = `🏅 Compétence maîtrisée${session.validated.length ? ' : ' + session.validated[session.validated.length - 1] : ''} ! ${fb.textContent}`;
    }
    if (S.plan && !creative && !S.plan.notified && S.plan.done >= S.plan.target) {
      S.plan.notified = true; save();
      fb.textContent += ' 🎉 Belle séance ! Tu peux continuer ou t’arrêter.';
    }
    // La progression est enregistrée tout de suite : quitter l'écran ne fait jamais reculer la voiture.
    const fromQ = S.leg.q;
    S.leg.q++;
    save();
    animateLegCar(fromQ / QUESTIONS_PER_LEG, S.leg.q / QUESTIONS_PER_LEG);
    advanceStepBar();
    moveSound = setTimeout(() => Sound.move(mountKind()), 280);
    clearTimeout(pendingAdvance);
    pendingAdvance = setTimeout(advance, 1300);
  }

  let pendingAdvance = null, moveSound = null, deferredAdvance = false;
  function advance() {
    pendingAdvance = null;
    if (currentScreen !== 'game' || !S.leg) return; // l'enfant a quitté l'écran : on reprendra plus tard
    if (mentorOpen || garageOpen || albumOpen) { deferredAdvance = true; return; }
    presentLeg();
  }
  function resumeLegView() {
    if (mentorOpen || garageOpen || albumOpen) return;
    if (currentScreen === 'drive' && ERM.Travel?.changed(currentVehicle().id)) {
      // Débiter la distance déjà roulée avec l’ancien modèle, puis recalculer la suite.
      ERM.Travel.stop();
      return presentLeg();
    }
    if (currentScreen === 'drive' || currentScreen === 'game') ERM.Travel?.resume(currentVehicle());
    if (deferredAdvance) { deferredAdvance = false; advance(); }
  }

  /* Erreur : aucune étoile perdue, la voiture ne recule pas. Aide visuelle automatique. */
  function onWrong(msg) {
    if (locked) return;
    attempts++;
    Sound.soft();
    if (!cur.refill) { stat(cur.notion, false); sessionRecord(cur, 'err'); }
    save();
    const fb = $('feedback');
    fb.className = 'feedback ko';
    fb.textContent = !msg || msg === Arith.NEUTRAL ? fmtWrong() : msg;
    renderHint(cur.hint, attempts);
    if (attempts >= 2 && revealFn) revealFn();
    if (attempts >= 3) offerEasier();
  }

  /* ---------- Exemple plus simple (à partir de la 3ᵉ erreur) ----------
   * Même type d'exercice avec de petits nombres, sans pénalité ni enregistrement ; réussi, l'enfant revient à son exercice, qui reste en place. */
  function easierFor(q) {
    const r = Math.random;
    if (q.kind === 'problem') { const e = Problems.simpler(q, r); return { story: e.sentences, a: e.a, b: e.b, op: e.op === 'add' ? '+' : '-', answer: e.answer, speech: e.text }; }
    if (q.kind === 'fmt' && q.answerType === 'num' && q.prompt && q.fmt !== 'decomp') {
      const e = Formats.make(q.fmt, 0, { carry: false, borrow: false, game: S.leg && S.leg.game });
      if (e.answerType === 'num' && e.prompt) return { prompt: e.prompt, answer: e.answer, speech: e.speech || e.prompt, hint: e.hint && e.hint.type === 'blocks' ? e.hint : null };
    }
    const op = q.op === 'sub' ? 'sub' : 'add', e = Arith.make(op, 0, r);
    return { prompt: e.prompt, a: e.a, b: e.b, op: op === 'add' ? '+' : '-', answer: e.answer, speech: e.prompt, hint: e.hint };
  }
  function offerEasier() {
    const box = $('hint');
    if (!cur || !cur.kind || locked || box.querySelector('.easier, .easier-btn')) return;
    box.hidden = false;
    const btn = h('button', { type: 'button', class: 'ctrl manip-btn easier-btn', text: '🧩 Un exemple plus simple', onclick: () => { btn.remove(); showEasier(); } });
    box.append(btn);
  }
  function showEasier() {
    const box = $('hint'), e = easierFor(cur);
    if (qState) { qState.interacted = true; qState.guidedUsed = true; }
    const input = h('input', { class: 'guided-in easier-in', type: 'text', inputmode: 'numeric', maxlength: String(e.answer.length), 'aria-label': 'Ta réponse à l’exemple plus simple', autocomplete: 'off' });
    const msg = h('p', { class: 'hint-text easier-msg', 'aria-live': 'polite', text: 'Essaie avec de plus petits nombres.' });
    const body = h('div', { class: 'hint-body' });
    if (e.story) e.story.forEach((x, i) => body.append(h('p', { class: 'hint-text' + (i ? ' look-q' : ''), text: x })));
    else body.append(h('p', { class: 'hint-text big-calc', text: e.prompt }));
    if (e.a !== undefined && e.a <= 20) body.append(h('div', { class: 'row' }, blocks(e.a), h('b', { class: 'op', text: e.op === '+' ? '+' : '−' }), blocks(e.b)));
    body.append(h('div', { class: 'easier-row' }, e.story ? h('span', { text: 'Réponse :' }) : null, input), msg);
    if (Sound.canSpeak()) body.append(listenButton(() => (e.story ? e.speech + ' Combien ?' : e.speech)));
    const back = h('button', { type: 'button', class: 'ctrl go easier-back', text: '↩ Revenir à mon exercice', hidden: true, onclick: () => { box.hidden = true; box.innerHTML = ''; $('play').scrollIntoView && $('play').scrollIntoView({ block: 'nearest' }); } });
    body.append(back);
    box.innerHTML = '';   // l'exemple prend toute la place : les autres aides reviendront avec l'exercice initial
    box.hidden = false;
    const card = h('div', { class: 'easier' }, h('div', { class: 'hint-title', text: '🧩 Un exemple plus simple' }), body);
    box.append(card);
    if (card.scrollIntoView) card.scrollIntoView({ block: 'nearest' });
    input.addEventListener('input', () => {
      if (input.value.length < e.answer.length) return;
      if (input.value === e.answer) { input.disabled = true; msg.textContent = 'Bravo ! Maintenant, retourne à ton exercice. Tu peux le faire !'; msg.classList.add('ok'); back.hidden = false; Sound.success && Sound.success(); }
      else { input.value = ''; msg.textContent = e.hint ? 'Pas tout à fait. Regarde les dessins et compte.' : 'Pas tout à fait. Essaie encore, tu peux compter sur tes doigts.'; Sound.soft(); }
    });
    setTimeout(() => input.focus(), 60);
  }

  /* ---------- Vue intérieure : tableau de bord en vue subjective ----------
   * Route à 3 voies : grand bandeau bas de la fenêtre de route (≤ 22 % de sa hauteur).
   * Station-service, péage, parking : version compacte en bas d'écran (70 à 90 px), jamais sur les pièces ni les pompes.
   * viewBox 400 × 80 ; le centre du volant est en (200, 50). Tout est immobile sauf la direction, qui tourne
   * un peu selon la voie choisie. Le moyeu (ou la sonnette) est un vrai bouton : klaxon du véhicule. */
  const ST = (c, w) => `stroke="${c}" stroke-width="${w}" stroke-linecap="round"`;
  /* Planche de bord : bandeau très large (déborde du cadre) + matière (carbone, bois, surpiqûres). */
  function ckBand(c, top) {
    let s = `<rect x="-3000" y="${top}" width="6400" height="140" fill="${c.dash}"/>`;
    if (c.mat === 'carbon') s += `<defs><pattern id="ck-carbon" width="8" height="8" patternUnits="userSpaceOnUse"><rect width="8" height="8" fill="#16171a"/><path d="M0 0h4v4H0zM4 4h4v4H4z" fill="#2c2e34"/></pattern></defs><rect x="-3000" y="${top + 4}" width="6400" height="140" fill="url(#ck-carbon)"/>`;
    if (c.mat === 'wood') s += `<defs><pattern id="ck-wood" width="46" height="10" patternUnits="userSpaceOnUse"><rect width="46" height="10" fill="#9a6431"/><path d="M0 3 Q12 0 23 3 T46 3 M0 7 Q12 4 23 7 T46 7" stroke="#6f4423" stroke-width="1.2" fill="none"/></pattern></defs><rect x="-3000" y="${top + 10}" width="6400" height="10" fill="url(#ck-wood)"/>`;
    if (c.mat === 'stitch') s += `<path d="M-3000 ${top + 14} H3400" stroke="#ffffffb0" stroke-width="1.6" stroke-dasharray="6 5"/>`;
    return s + `<rect x="-3000" y="${top}" width="6400" height="4" fill="${c.trim}"/>`;
  }
  /* Cadran rond simple (compteur) vu à travers le haut du volant. */
  const ckDial = (cx, cy, r, needle) => `<circle cx="${cx}" cy="${cy}" r="${r}" fill="#f4f1e8" stroke="#111" stroke-width="2.5"/>` +
    [-60, -30, 0, 30, 60].map((a) => { const t = (a - 90) * Math.PI / 180; return `<path d="M${f1(cx + Math.cos(t) * (r - 5))} ${f1(cy + Math.sin(t) * (r - 5))} L${f1(cx + Math.cos(t) * (r - 1.5))} ${f1(cy + Math.sin(t) * (r - 1.5))}" stroke="#333" stroke-width="1.5"/>`; }).join('') +
    `<path d="M${cx} ${cy} L${f1(cx + Math.cos((needle - 90) * Math.PI / 180) * (r - 4))} ${f1(cy + Math.sin((needle - 90) * Math.PI / 180) * (r - 4))}" stroke="#d62828" stroke-width="2" stroke-linecap="round"/><circle cx="${cx}" cy="${cy}" r="2.5" fill="#222"/>`;
  /* Les parties qui tournent avec la direction (steer) et le petit coup de volant (nudge) sont imbriquées. */
  const ckSteer = (cx, cy, inner) => `<g class="ck-steer" style="transform-origin:${cx}px ${cy}px"><g class="ck-nudge" style="transform-origin:${cx}px ${cy}px">${inner}</g></g>`;
  const ckSpokes = (cx, cy, r, rim, w) => `<path d="M${cx - r} ${cy} H${cx + r} M${cx} ${cy} V${cy + r}" ${ST(rim, w)} fill="none"/>`;
  /* Emblème miniature : monogramme de la marque dans une forme et des couleurs propres (pas de logo officiel). */
  function ckEmblem(cx, cy, r, e, letter) {
    let shape;
    switch (e.shape) {
      case 'diamond': shape = `<path d="M${cx} ${cy - r * 1.15} L${cx + r * 0.85} ${cy} L${cx} ${cy + r * 1.15} L${cx - r * 0.85} ${cy}Z"`; break;
      case 'shield': shape = `<path d="M${cx - r * 0.85} ${cy - r} H${cx + r * 0.85} V${cy + r * 0.1} Q${cx + r * 0.85} ${cy + r * 0.8} ${cx} ${cy + r * 1.1} Q${cx - r * 0.85} ${cy + r * 0.8} ${cx - r * 0.85} ${cy + r * 0.1}Z"`; break;
      case 'square': shape = `<rect x="${cx - r}" y="${cy - r}" width="${r * 2}" height="${r * 2}" rx="${r * 0.35}"`; break;
      case 'oval': shape = `<ellipse cx="${cx}" cy="${cy}" rx="${r * 1.3}" ry="${r * 0.85}"`; break;
      default: shape = `<circle cx="${cx}" cy="${cy}" r="${r}"`;
    }
    return `${shape} fill="${e.bg}" stroke="${e.fg}" stroke-width="1.6"/><text x="${cx}" y="${f1(cy + r * 0.42)}" text-anchor="middle" font-size="${f1(r * 1.15)}" font-weight="bold" font-family="sans-serif" fill="${e.fg}">${letter}</text>`;
  }
  /* Moyeu du volant (zone cliquable) avec l'emblème de la marque au centre. */
  const ckHub = (cx, cy, rx, ry, fill, em, letter) => `<ellipse class="ck-hubshape" cx="${cx}" cy="${cy}" rx="${rx}" ry="${ry}" fill="${fill}" stroke="#111" stroke-width="2.5"/>` +
    (em ? ckEmblem(cx, cy, Math.min(rx, ry) - 3.5, em, letter) : '');

  function cockpitParts(v) {
    const c = v.cockpit || { type: 'round', dash: '#2f3b4c', trim: v.color || '#f4c20d', rim: '#1c1c1c', hub: v.color || '#f4c20d' };
    const letter = String(v.brand || '').charAt(0).toUpperCase();
    const em = c.emblem || null;
    const cx = 200, cy = 50;
    let svg = '', hit = [200, 50], ang = 14, label = 'Klaxon';
    switch (c.type) {
      case 'compass': { // À pied : boussole de randonnée tenue à la main
        const ccy = 44;
        hit = [200, ccy]; ang = 22; label = 'Boussole';
        svg += '<path d="M146 84 Q146 62 172 60 H228 Q254 62 254 84Z" fill="#f0c8a3" stroke="#b98a62" stroke-width="2"/>';
        svg += '<ellipse cx="160" cy="62" rx="14" ry="7" fill="#f0c8a3" stroke="#b98a62" stroke-width="2"/>';
        svg += `<circle cx="${cx}" cy="${ccy}" r="30" fill="#b08d57" stroke="#6b5430" stroke-width="2.5"/><circle cx="${cx}" cy="${ccy}" r="24.5" fill="#fffdf5" stroke="#6b5430" stroke-width="1.5"/>`;
        svg += [0, 90, 180, 270].map((a) => { const t = (a - 90) * Math.PI / 180; return `<path d="M${f1(cx + Math.cos(t) * 19)} ${f1(ccy + Math.sin(t) * 19)} L${f1(cx + Math.cos(t) * 24)} ${f1(ccy + Math.sin(t) * 24)}" stroke="#444" stroke-width="2"/>`; }).join('');
        svg += `<text x="${cx}" y="${ccy - 11}" text-anchor="middle" font-size="9" font-weight="bold" font-family="sans-serif" fill="#b5231c">N</text>`;
        svg += ckSteer(cx, ccy, `<path d="M${cx} ${ccy - 19} L${cx + 5} ${ccy} L${cx - 5} ${ccy}Z" fill="#d62828"/><path d="M${cx} ${ccy + 19} L${cx + 5} ${ccy} L${cx - 5} ${ccy}Z" fill="#dfe6ee" stroke="#8b97a5" stroke-width="1"/>`);
        svg += `<circle class="ck-hubshape" cx="${cx}" cy="${ccy}" r="3.5" fill="#444"/>`;
        break;
      }
      case 'handlebar': { // Vélo : guidon, poignées en caoutchouc et sonnette
        const color = v.color || '#e63946';
        hit = [158, 30]; ang = 9; label = 'Sonnette';
        svg += `<path d="M200 56 V90" ${ST(color, 11)} fill="none"/>`;
        svg += ckSteer(200, 54, `<rect x="194" y="46" width="12" height="16" rx="3" fill="#777" stroke="#333" stroke-width="2"/>` +
          '<path d="M86 46 Q200 22 314 46" stroke="#4a4f57" stroke-width="7" stroke-linecap="round" fill="none"/>' +
          [62, 292].map((x) => `<rect x="${x}" y="38" width="46" height="15" rx="7" fill="#1f2226" stroke="#000" stroke-width="1.5"/>` +
            [0, 1, 2, 3].map((i) => `<path d="M${x + 8 + i * 9} 40 v11" stroke="#3b4048" stroke-width="2"/>`).join('')).join('') +
          '<path d="M104 44 L124 56 M296 44 L276 56" stroke="#9aa0a8" stroke-width="3" stroke-linecap="round"/>' +
          `<path class="ck-hubshape" d="M143 38 a15 13 0 0 1 30 0 z" fill="#d6dae0" stroke="#6f7680" stroke-width="2"/><circle cx="158" cy="23" r="3" fill="#9aa0a8" stroke="#6f7680" stroke-width="1.5"/><rect x="153" y="38" width="10" height="5" rx="1" fill="#6f7680"/>`);
        break;
      }
      case 'truck': { // Poids lourd : grand volant quasi horizontal, planche de bord haute
        const ccy = 56;
        hit = [200, ccy]; ang = 7;
        svg += `<path d="M-3000 38 H116 L148 24 H252 L284 38 H3400 V160 H-3000Z" fill="${c.dash}"/><path d="M-3000 38 H116 L148 24 H252 L284 38 H3400" fill="none" stroke="${c.trim}" stroke-width="4"/>`;
        if (c.mat === 'stripe') svg += `<path d="M-3000 50 H3400" stroke="${c.hub}" stroke-width="5"/>`;
        svg += `<circle cx="84" cy="52" r="12" fill="#0e1116" stroke="${c.trim}" stroke-width="2.5"/><path d="M84 52 L90 45" stroke="#f4f1e8" stroke-width="2" stroke-linecap="round"/><circle cx="316" cy="52" r="12" fill="#0e1116" stroke="${c.trim}" stroke-width="2.5"/><path d="M316 52 L310 46" stroke="#f4f1e8" stroke-width="2" stroke-linecap="round"/>`;
        svg += `<rect x="168" y="28" width="64" height="9" rx="3" fill="#0e1116" stroke="${c.trim}" stroke-width="1.5"/><circle cx="182" cy="32.5" r="2" fill="${c.trim}"/><circle cx="192" cy="32.5" r="2" fill="${c.hub}"/>`;
        if (c.extra === 'ticket') // FlixBus : un billet posé sur le tableau de bord
          svg += `<g transform="rotate(-7 338 34)"><rect x="318" y="20" width="44" height="24" rx="3" fill="#fff" stroke="#8a8f98" stroke-width="1.5"/><rect x="318" y="20" width="44" height="7" rx="3" fill="#ff6900"/><path d="M324 33 h20 M324 38 h12" stroke="#73d700" stroke-width="2.5" stroke-linecap="round"/><path d="M349 31 v10 M352 31 v10 M355 31 v10 M357.5 31 v10" stroke="#333" stroke-width="1.4"/></g>`;
        svg += ckSteer(cx, ccy, `<ellipse cx="${cx}" cy="${ccy}" rx="82" ry="25" fill="none" stroke="${c.rim}" stroke-width="10"/><ellipse cx="${cx}" cy="${ccy}" rx="82" ry="25" fill="none" stroke="#ffffff22" stroke-width="2"/>` +
          `<path d="M${cx - 80} ${ccy} H${cx + 80} M${cx} ${ccy} V${ccy + 24}" ${ST(c.rim, 7)} fill="none"/>` + ckHub(cx, ccy, 24, 13, c.hub, em, letter));
        break;
      }
      case 'sport': { // Volant sport à méplat et palettes
        const ev = c.variant === 'ev';
        svg += ckBand(c, 46);
        if (ev) {
          svg += `<rect x="-3000" y="42" width="6400" height="8" fill="${c.trim}" opacity=".18"/>`;
          svg += `<rect x="138" y="10" width="124" height="30" rx="7" fill="#06101f" stroke="${c.trim}" stroke-width="2.5"/><rect x="134" y="6" width="132" height="38" rx="10" fill="none" stroke="${c.trim}" stroke-width="2" opacity=".35"/>` +
            `<text x="200" y="33" text-anchor="middle" font-size="15" font-weight="bold" font-family="monospace" fill="#5bc0eb">130</text><path d="M170 37 H230" stroke="#5bc0eb" stroke-width="2.5" stroke-linecap="round"/><circle cx="250" cy="17" r="2.5" fill="${c.trim}"/>`;
        } else {
          svg += `<rect x="-3000" y="46" width="6400" height="4" fill="#d40000"/>`;
          svg += `<circle cx="${cx}" cy="28" r="22" fill="#0d0d0f" stroke="#9a9a9a" stroke-width="3"/><path d="M181 40 A20 20 0 0 1 187 15" stroke="#f4d03f" stroke-width="4" fill="none"/><path d="M213 15 A20 20 0 0 1 219 40" stroke="#d40000" stroke-width="4" fill="none"/>` +
            [-50, -25, 0, 25, 50].map((a) => { const t = (a - 90) * Math.PI / 180; return `<path d="M${f1(cx + Math.cos(t) * 15)} ${f1(28 + Math.sin(t) * 15)} L${f1(cx + Math.cos(t) * 19)} ${f1(28 + Math.sin(t) * 19)}" stroke="#fff" stroke-width="1.6"/>`; }).join('') +
            `<path d="M${cx} 28 L${cx + 11} 14" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/><circle cx="${cx}" cy="28" r="3.5" fill="#ddd"/>`;
        }
        svg += `<rect x="137" y="24" width="9" height="34" rx="4" fill="${c.trim}"/><rect x="254" y="24" width="9" height="34" rx="4" fill="${c.trim}"/>`; // palettes
        svg += ckSteer(cx, cy, `<path d="M152 52 A48 48 0 0 1 248 52 V96 H152 Z" fill="none" stroke="${c.rim}" stroke-width="11" stroke-linejoin="round"/>` +
          `<rect x="193" y="2" width="14" height="9" rx="2" fill="${c.trim}"/><rect x="146" y="40" width="12" height="22" rx="5" fill="#000" opacity=".55"/><rect x="242" y="40" width="12" height="22" rx="5" fill="#000" opacity=".55"/>` +
          (ev ? '' : '<circle cx="238" cy="66" r="6.5" fill="#d40000" stroke="#111" stroke-width="2"/><circle cx="162" cy="66" r="5" fill="#f4d03f" stroke="#111" stroke-width="2"/>') +
          `<path d="M156 52 H244 M${cx} ${cy} V92" ${ST(c.rim, 7)} fill="none"/>` + ckHub(cx, cy, 15, 15, c.hub, em, letter));
        break;
      }
      case 'service': { // Police, pompiers, ambulance, dépanneuse : talkie-walkie et voyant
        svg += ckBand(c, 44);
        svg += `<circle cx="86" cy="42" r="22" fill="${c.beacon}" opacity=".2"/><path d="M72 44 a14 14 0 0 1 28 0 z" fill="${c.beacon}" stroke="#111" stroke-width="2"/><rect x="68" y="44" width="36" height="5" rx="2" fill="#2b2f36"/>`;
        svg += `<rect x="296" y="44" width="42" height="12" rx="3" fill="#15181d"/><rect x="306" y="12" width="22" height="46" rx="5" fill="#23262b" stroke="#000" stroke-width="2"/><rect x="321" y="3" width="4" height="10" rx="1.5" fill="#111"/>` +
          [20, 25, 30].map((y) => `<path d="M311 ${y} h12" stroke="#ffffff66" stroke-width="2" stroke-linecap="round"/>`).join('') + `<circle cx="317" cy="46" r="3.5" fill="${c.beacon}"/>`;
        svg += ckSteer(cx, cy, `<circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="${c.rim}" stroke-width="9"/>${ckSpokes(cx, cy, 44, c.rim, 7)}` + ckHub(cx, cy, 15, 15, c.hub, em, letter));
        break;
      }
      case 'offroad': { // 4x4 : volant robuste et inclinomètre
        svg += ckBand(c, 44);
        svg += `<circle cx="88" cy="38" r="19" fill="#1b1f24" stroke="#9aa3ad" stroke-width="3"/><g transform="rotate(-16 88 38)"><path d="M72 38 a16 16 0 0 1 32 0 z" fill="#6bb5e6"/><path d="M72 38 a16 16 0 0 0 32 0 z" fill="#8a5a36"/><path d="M72 38 H104" stroke="#fff" stroke-width="1.5"/></g><path d="M82 46 h12 l-3 -5 h-6z" fill="#fff" stroke="#222" stroke-width="1"/>`;
        svg += `<rect x="296" y="28" width="46" height="16" rx="3" fill="#15181d" stroke="${c.trim}" stroke-width="1.5"/><path d="M304 36 h14 M324 36 h12" stroke="${c.trim}" stroke-width="3" stroke-linecap="round"/>`;
        svg += ckSteer(cx, cy, `<circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="${c.rim}" stroke-width="12"/><path d="M${cx - 44} ${cy} H${cx + 44} M${cx} ${cy} V${cy + 44}" ${ST(c.rim, 10)} fill="none"/><circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="#ffffff1f" stroke-width="2"/>` + ckHub(cx, cy, 16, 16, c.hub, em, letter));
        break;
      }
      case 'cab': { // Taxi londonien : bois, taximètre allumé et enseigne TAXI
        svg += ckBand(c, 44);
        svg += `<rect x="62" y="14" width="64" height="32" rx="6" fill="#101214" stroke="#8d8d8d" stroke-width="2"/><rect x="68" y="20" width="40" height="16" rx="3" fill="#07110a"/><text x="88" y="33" text-anchor="middle" font-size="14" font-weight="bold" font-family="monospace" fill="#5dff7a">2,40</text><circle cx="116" cy="24" r="3.5" fill="#ff8a1e"/><circle cx="116" cy="24" r="7" fill="#ff8a1e" opacity=".25"/><path d="M70 41 h30" stroke="#5dff7a" stroke-width="2" stroke-linecap="round" opacity=".7"/>`;
        svg += `<rect x="280" y="10" width="82" height="40" rx="9" fill="#ffd54a" opacity=".25"/><rect x="288" y="18" width="66" height="26" rx="5" fill="#ffd54a" stroke="#a77f00" stroke-width="2"/><text x="321" y="37" text-anchor="middle" font-size="16" font-weight="bold" font-family="sans-serif" fill="#222">TAXI</text>`;
        svg += ckSteer(cx, cy, `<circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="${c.rim}" stroke-width="7"/><circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="#c9a227" stroke-width="1.5" opacity=".7"/>${ckSpokes(cx, cy, 44, c.rim, 5)}` + ckHub(cx, cy, 14, 14, c.hub, em, letter));
        break;
      }
      case 'tractor': { // Tracteur, chasse-neige : capot bien visible, leviers et boule de manœuvre
        svg += ckBand(c, 46);
        svg += `<path d="M96 46 Q96 14 128 14 H272 Q304 14 304 46Z" fill="${c.hood}" stroke="#111" stroke-width="2.5"/><path d="M116 24 H284" stroke="#ffffff66" stroke-width="3.5" stroke-linecap="round"/>` +
          [150, 172, 194, 216, 238].map((x) => `<path d="M${x} 32 V44" stroke="#00000055" stroke-width="3" stroke-linecap="round"/>`).join('') +
          `<rect x="96" y="40" width="208" height="6" fill="${c.trim === '#1c1c1c' ? '#1c1c1c' : c.trim}"/>`;
        svg += `<path d="M70 52 L84 10" stroke="#3a3d42" stroke-width="7" stroke-linecap="round"/><circle cx="85" cy="8" r="7" fill="${c.knob}" stroke="#111" stroke-width="2"/><path d="M330 52 L316 14" stroke="#3a3d42" stroke-width="7" stroke-linecap="round"/><circle cx="315" cy="12" r="7" fill="#d62828" stroke="#111" stroke-width="2"/>`;
        svg += ckSteer(cx, cy, `<circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="${c.rim}" stroke-width="8"/>${ckSpokes(cx, cy, 44, c.rim, 7)}<path d="M${cx} ${cy - 44} V${cy}" ${ST(c.rim, 7)} fill="none"/>` +
          `<path d="M169 21 L176 28" stroke="#444" stroke-width="4" stroke-linecap="round"/><circle cx="167" cy="19" r="7.5" fill="${c.knob}" stroke="#111" stroke-width="2"/>` + ckHub(cx, cy, 15, 15, c.hub, em, letter));
        break;
      }
      default: { // Voiture classique (citadine, camping-car) : volant rond et compteur simple
        svg += ckBand(c, 44);
        svg += ckDial(cx, 27, 16, 30);
        if (c.extra === 'mug') svg += '<path d="M318 38 h20 v-1 a3 3 0 0 1 3 3 v6 a3 3 0 0 1 -3 3 h-1" fill="none" stroke="#999" stroke-width="2"/><rect x="298" y="30" width="22" height="16" rx="3" fill="#fff" stroke="#999" stroke-width="2"/><path d="M303 26 q-3 -5 0 -9 M310 26 q-3 -5 0 -9" stroke="#ffffffaa" stroke-width="2" fill="none" stroke-linecap="round"/><rect x="298" y="36" width="22" height="4" fill="#e85d3f"/>';
        svg += ckSteer(cx, cy, `<circle cx="${cx}" cy="${cy}" r="44" fill="none" stroke="${c.rim}" stroke-width="9"/>${ckSpokes(cx, cy, 44, c.rim, 7)}` + ckHub(cx, cy, 15, 15, c.hub, em, letter));
      }
    }
    return { svg, hit, ang, label, type: c.type, light: c.light || null };
  }

  /* Construit la vue intérieure (compact : version basse de l'écran) ;
   * steer(voie 0-2) incline la direction, nudge() donne un petit coup de volant. */
  function buildCockpit(v, compact) {
    const part = cockpitParts(v);
    const el = h('div', { class: 'cockpit cockpit-' + part.type + (compact ? ' compact' : ''), 'data-cockpit': part.type },
      h('div', { class: 'cockpit-in' },
        h('div', { html: `<svg viewBox="0 0 400 80" preserveAspectRatio="xMidYMax meet" aria-hidden="true" focusable="false">${part.svg}</svg>`, class: 'ck-art' }),
        h('button', { type: 'button', class: 'ck-horn', 'aria-label': part.label + ' : ' + (v.name || 'véhicule'), style: `left:${(part.hit[0] / 400) * 100}%;top:${(part.hit[1] / 80) * 100}%`,
          onclick: (e) => { e.stopPropagation(); honk(); } })));
    const steerEl = el.querySelector('.ck-steer'), nudgeEl = el.querySelector('.ck-nudge');
    let lane = 1;
    function honk() {
      Sound.honk(v);
      el.classList.remove('honk'); void el.offsetWidth; el.classList.add('honk');
    }
    return {
      el, lane: () => lane, type: part.type,
      steer(l) { lane = l; if (steerEl) steerEl.style.transform = `rotate(${(l - 1) * part.ang}deg)`; },
      nudge() { if (nudgeEl) { nudgeEl.classList.remove('nudge'); void nudgeEl.getBoundingClientRect(); nudgeEl.classList.add('nudge'); } }
    };
  }
  /* Gyrophare éteint-allumé fixe, discret, en haut du pare-brise (police, pompiers, ambulance, dépanneuse). */
  function buildLightBar(v) {
    const l = v.cockpit && v.cockpit.light;
    if (!l) return null;
    return h('div', { class: 'ck-light', 'aria-hidden': 'true', style: `--l1:${l[0]};--l2:${l[1]}` }, h('i'), h('i'));
  }
  /* ---------- Illustrations de cockpit photoréalistes (assets/cockpits) ----------
   * Fichier présent : route = photo pleine largeur en arrière-plan de la fenêtre (object-fit: cover) avec les 3 panneaux posés
   * sur les 3 voies du pare-brise ; autres étapes = bande de la photo autour du volant et de la planche de bord (70 à 90 px)
   * en pied d'écran. Fichier absent : dessin SVG. Au premier fichier absent, plus aucune demande jusqu'au rechargement.
   * Les repères sont des fractions de l'image d'origine : photoHub = centre du volant (klaxon), photoRoad = [centre de la
   * route, haut des panneaux], photoBox = zone utile si l'image a des bandes unies en haut et en bas. */
  const photoState = {}, photoPending = {}, photoImgs = {};
  let photoFolderEmpty = false;
  /* Adresse absolue : une adresse relative dans une variable CSS se lirait depuis css/style.css. */
  const photoHref = (v) => new URL(v.photo, document.baseURI).href;
  const photoReady = (v) => !!(v && v.photo && photoState[v.id] === 'ok');
  function probePhoto(v) {
    if (!v || !v.photo) return Promise.resolve(false);
    if (photoState[v.id]) return Promise.resolve(photoState[v.id] === 'ok');
    if (photoFolderEmpty) return Promise.resolve(false);
    if (!photoPending[v.id]) {
      photoPending[v.id] = new Promise((resolve) => {
        const img = new Image();
        img.onload = () => { photoImgs[v.id] = { w: img.naturalWidth || 2048, h: img.naturalHeight || 2048 }; photoState[v.id] = 'ok'; resolve(true); };
        img.onerror = () => { photoState[v.id] = 'no'; photoFolderEmpty = true; resolve(false); };
        img.src = photoHref(v);
      });
    }
    return photoPending[v.id];
  }
  /* Place la photo (cover, cadrage vertical choisi), le klaxon sur le centre du volant et, sur la route, les 3 panneaux. */
  function layoutPhoto(ck, v) {
    const { el, img, compact } = ck;
    const box = compact ? el : el.closest('.road');
    if (!box || !img || !photoImgs[v.id] || !el.isConnected) return;
    const W = box.clientWidth, H = box.clientHeight;
    if (!W || !H) return;
    const nat = photoImgs[v.id];
    const [y0, y1] = v.photoBox || [0, 1];
    const [hx, hy] = v.photoHub || [0.5, 0.8];
    const [rx, ry] = v.photoRoad || [0.5, 0.4];
    const s = Math.max(W / nat.w, H / (nat.h * (y1 - y0)));       // cover, sur la zone utile
    const dw = nat.w * s, dh = nat.h * s, ox = (W - dw) / 2;
    const vis = H / dh;                                             // part de la hauteur de l'image visible
    let t;                                                          // haut de la fenêtre, en fraction de l'image
    if (compact) t = hy - 0.55 * vis;                               // bande centrée sur le volant
    else t = Math.min(hy - 0.9 * vis, ry - 0.06 * vis);            // volant visible en bas, panneaux sous le haut
    t = Math.max(y0, Math.min(t, y1 - vis));
    Object.assign(img.style, { width: dw + 'px', height: dh + 'px', left: ox + 'px', top: -t * dh + 'px' });
    const hornX = ox + hx * dw, hornY = (hy - t) * dh;
    const horn = el.querySelector('.ck-horn');
    const hs = horn.offsetWidth || 64;
    horn.style.left = Math.max(hs / 2, Math.min(W - hs / 2, hornX)) + 'px';
    horn.style.top = Math.max(hs / 2, Math.min(H - hs / 2, hornY)) + 'px';
    if (compact) return;
    // Les 3 panneaux : un par voie, centrés sur la route de la photo (écart adapté à la largeur des panneaux).
    const lanes = [...box.querySelectorAll('.lane')];
    const signs = lanes.map((l) => l.querySelector('.lane-sign'));
    const sw = Math.max(...signs.map((x) => x.offsetWidth)) || 110;
    let pitch = Math.max(0.19 * dw, sw + 12);
    pitch = Math.min(pitch, Math.max(sw + 4, (W - sw - 8) / 2));            // les trois panneaux tiennent toujours dans la fenêtre
    const mid = Math.max(4 + sw / 2 + pitch, Math.min(W - 4 - sw / 2 - pitch, ox + rx * dw)); // le groupe glisse d'un bloc, sans chevauchement
    lanes.forEach((l, i) => {
      const x = mid + (i - 1) * pitch - signs[i].offsetWidth / 2;
      Object.assign(signs[i].style, { left: x - l.offsetLeft + 'px', top: Math.max(6, (ry - t) * dh) + 'px' });
    });
  }
  /* Cockpit « photo » : même interface que le dessin SVG ; seul le klaxon (centre du volant) est interactif. */
  function buildPhotoCockpit(v, compact) {
    const img = h('img', { class: 'ck-photo', src: photoHref(v), alt: '', draggable: 'false', decoding: 'async' });
    const el = h('div', { class: 'cockpit photo' + (compact ? ' compact' : ''), 'data-cockpit': 'photo' },
      compact ? img : null,
      h('button', { type: 'button', class: 'ck-horn ck-horn-photo', 'aria-label': 'Klaxon : ' + (v.name || 'véhicule'),
        onclick: (e) => { e.stopPropagation(); Sound.honk(v); el.classList.remove('honk'); void el.offsetWidth; el.classList.add('honk'); } }));
    let lane = 1;
    const ck = { el, img, compact: !!compact, lane: () => lane, type: 'photo', steer(l) { lane = l; }, nudge() {} };
    ck.layout = () => layoutPhoto(ck, v);
    if (typeof ResizeObserver === 'function') {
      const ro = new ResizeObserver(() => { if (el.isConnected) ck.layout(); else ro.disconnect(); });
      ck.watch = () => { const box = compact ? el : el.closest('.road'); if (box) ro.observe(box); };
    } else ck.watch = () => { ck.layout(); };
    return ck;
  }
  /* Photo si elle est disponible (sinon SVG, puis bascule dès que le fichier est trouvé). */
  function makeCockpit(v, compact) {
    const ck = photoReady(v) ? buildPhotoCockpit(v, compact) : buildCockpit(v, compact);
    if (v.photo && !photoReady(v) && !photoState[v.id]) probePhoto(v).then((ok) => { if (ok && liveCockpit === ck) rebuildCockpit(); });
    return ck;
  }
  /* Habille la fenêtre de route selon le cockpit affiché (photo ou SVG) ; à appeler quand le cockpit est dans le document. */
  function syncRoadPhoto() {
    const road = liveCockpit && liveCockpit.el.closest('.road');
    if (!road) return;
    const v = currentVehicle(), photo = liveCockpit.type === 'photo';
    road.classList.toggle('has-photo', photo);
    road.classList.toggle('has-cockpit', !photo);
    road.querySelectorAll('.ck-photo').forEach((e) => e.remove());
    road.querySelectorAll('.lane-sign').forEach((s) => { s.style.left = ''; s.style.top = ''; });
    road.querySelectorAll('.ck-light').forEach((e) => e.remove());
    if (photo) { road.prepend(liveCockpit.img); liveCockpit.layout(); liveCockpit.watch(); }
    else { const lb = buildLightBar(v); if (lb) road.append(lb); }
  }
  /* Redessine le cockpit en place (changement de véhicule, ou photo qui vient d'être trouvée), en gardant la voie. */
  function rebuildCockpit() {
    if (!liveCockpit || !document.contains(liveCockpit.el)) return;
    const next = makeCockpit(currentVehicle(), liveCockpit.el.classList.contains('compact'));
    next.steer(liveCockpit.lane());
    liveCockpit.el.replaceWith(next.el);
    liveCockpit = next;
    if (next.compact) { next.layout(); next.watch(); } else syncRoadPhoto();
  }
  let liveCockpit = null; // le cockpit affiché (route : dans la fenêtre ; autres écrans : version compacte)

  /* ---------- Mini-jeu 1 : La Route à 3 Voies ---------- */
  function renderRoute(play) {
    let lane = 1;
    const card = h('div', { class: 'question-card' });
    if (cur.visual && cur.visual.type === 'clock') card.append(svgEl(clockSVG(cur.visual.h, cur.visual.m)));
    else if (cur.visual && cur.visual.type === 'coins') card.append(h('div', { class: 'money-line' }, cur.visual.items.map((v) => moneyEl(v))));
    else card.append(h('div', { class: 'prompt', text: cur.prompt }));

    const road = h('div', { class: 'road road-' + mountKind() });
    const signs = cur.options.map((opt, i) => {
      const b = h('button', { type: 'button', class: 'lane-sign', 'data-i': i, text: opt, 'aria-label': 'Voie ' + (i + 1) + ' : ' + opt });
      b.addEventListener('click', () => { if (lane === i) validate(); else move(i); });
      return b;
    });
    const laneEls = signs.map((b, i) => h('div', { class: 'lane', 'data-i': i }, b));
    laneEls.forEach((l, i) => l.addEventListener('click', (e) => { if (e.target === l) { if (lane === i) validate(); else move(i); } }));
    const car = h('div', { class: 'player-car', html: vehicleTop(currentVehicle()) });
    liveCockpit = makeCockpit(currentVehicle());
    road.append(...laneEls, car, liveCockpit.el);
    road.classList.add(liveCockpit.type === 'photo' ? 'has-photo' : 'has-cockpit');
    if (liveCockpit.type === 'photo') road.prepend(liveCockpit.img);
    else { const lb = buildLightBar(currentVehicle()); if (lb) road.append(lb); }
    function move(i) {
      if (locked) return;
      lane = Math.max(0, Math.min(2, i));
      car.style.left = `calc(${lane * 33.333 + 16.666}% )`;
      laneEls.forEach((l, j) => l.classList.toggle('selected', j === lane));
      if (liveCockpit) liveCockpit.steer(lane);
      Sound.click();
    }
    function validate() {
      if (locked) return;
      const chosen = cur.options[lane];
      if (chosen === cur.answer) {
        road.classList.add('moving');
        car.classList.add('drive');
        let explain;
        if (cur.visual && cur.visual.type === 'clock') explain = 'Il est ' + cur.answer + '.';
        else if (cur.visual && cur.visual.type === 'coins') explain = cur.visual.items.join(' € + ') + ' € = ' + cur.answer;
        else explain = cur.prompt.replace('?', cur.answer).replace(/\s+/g, ' ');
        onCorrect(explain);
      } else {
        signs[lane].classList.add('tried', 'shake');
        setTimeout(() => signs[lane] && signs[lane].classList.remove('shake'), 400);
        onWrong();
      }
    }
    revealFn = () => signs.forEach((b) => b.classList.toggle('pulse', b.textContent === cur.answer));

    const controls = h('div', { class: 'controls' },
      h('button', { type: 'button', class: 'ctrl', 'aria-label': 'Voie de gauche', onclick: () => move(lane - 1), text: '◀' }),
      h('button', { type: 'button', class: 'ctrl go', onclick: validate, text: MOUNT_TXT[mountKind()].ok }),
      h('button', { type: 'button', class: 'ctrl', 'aria-label': 'Voie de droite', onclick: () => move(lane + 1), text: '▶' }));
    play.append(card, road, controls);
    if (liveCockpit.type === 'photo') { const ck = liveCockpit; ck.layout(); ck.watch(); requestAnimationFrame(() => ck.layout()); } // 2e passage : mesures finales des panneaux
    move(1);
    routeKeys = { move: (d) => move(lane + d), validate };
  }
  let routeKeys = null;

  /* Station : la jauge reste indépendante du véhicule, même lors d’un changement au garage. */
  const fmtL = (n) => `${n} L`;
  /* Citerne graduée : verre transparent, liquide ambré (niveau de départ), liquide vif (ce que l'élève ajoute), ligne rouge sur la cible. */
  function buildFuelTank(known, target, scaleMax, tickStep, bottle) {
    const pct = (v) => `${(v / scaleMax) * 100}%`;
    const ticks = [];
    for (let v = 0; v <= scaleMax + 0.001; v += tickStep) ticks.push(v);
    const root = h('div', { class: 'fuel-tank' + (bottle ? ' bottle' : ''), role: 'img', 'aria-label': `Réservoir : ${known} litres, cible ${target} litres` },
      h('div', { class: 'ft-cap' }),
      h('div', { class: 'ft-glass' },
        h('div', { class: 'ft-plot' },
          h('div', { class: 'ft-lvl ft-known', style: `height:${pct(known)}` }),
          h('div', { class: 'ft-lvl ft-add', style: `bottom:${pct(known)};height:0%` }),
          h('div', { class: 'ft-lvl ft-over', style: `bottom:${pct(target)};height:0%` }),
          h('div', { class: 'ft-gap', hidden: true, style: `bottom:${pct(known)};height:${((target - known) / scaleMax) * 100}%` }, h('span', { text: '' })),
          ...ticks.map((v) => h('div', { class: 'ft-tick', style: `bottom:${pct(v)}` }, h('span', { text: fmtL(v) }))),
          h('div', { class: 'ft-target', style: `bottom:${pct(target)}` },
            h('span', { class: 'ft-target-lbl', text: `Objectif ${target} L` })))));
    const q = (s) => root.querySelector(s);
    const add = q('.ft-add'), over = q('.ft-over'), gap = q('.ft-gap');
    return {
      el: root,
      /* total = niveau en litres (départ + ajouté), plafonné à l'échelle. */
      set(addedL) {
        const total = Math.min(scaleMax, known + addedL);
        add.style.height = `${(Math.min(total, target) - known > 0 ? (Math.min(total, target) - known) / scaleMax : 0) * 100}%`;
        over.style.height = `${(total > target ? (total - target) / scaleMax : 0) * 100}%`;
        root.classList.toggle('is-over', total > target);
        root.setAttribute('aria-label', `Réservoir : ${known} litres, ${addedL} ajoutés, cible ${target} litres`);
      },
      /* Aide après deux erreurs : la zone à remplir porte le nombre de litres qui manquent. */
      reveal(missing) { gap.hidden = false; gap.firstChild.textContent = `+ ${missing} L`; },
      done() { root.classList.add('is-done'); }
    };
  }
  function buildFuelVehicle(veh, local) {
    let box;
    if (local) { // à pied / à vélo : la monture et, à côté, la gourde
      box = h('div', { class: 'fv-box fv-local', style: '--ratio:2.3' }, h('div', { class: 'fv-mount' }, svgEl(vehicleSide(veh))));
    } else if (veh.fuel && veh.fuel.trailer) { // tracteur : citerne remorquée à gauche
      box = h('div', { class: 'fv-box fv-trailer', style: `--ratio:${veh.fuel.ratio || 2.7}` },
        h('div', { class: 'fv-trailer-art', html: trailerSVG() }),
        vehImgReady(veh) ? h('img', { class: 'fv-img fv-tractor', src: vehHref(veh), alt: '', draggable: 'false' }) : h('div', { class: 'fv-tractor' }, svgEl(vehicleSide(veh))));
    } else {
      const dims = vehImgReady(veh) ? vehImgDims[veh.id] : null;
      box = h('div', { class: 'fv-box', style: `--ratio:${dims ? (dims.w / dims.h).toFixed(3) : 2.14}` },
        dims ? h('img', { class: 'fv-img', src: vehHref(veh), alt: '', draggable: 'false' }) : h('div', { class: 'fv-svg' }, svgEl(vehicleSide(veh))));
    }
    return box;
  }
  /* Petite remorque-citerne verte tirée par le tracteur (viewBox 300 × 190). */
  function trailerSVG() {
    return '<svg viewBox="0 0 300 190" preserveAspectRatio="xMinYMax meet" aria-hidden="true">' +
      '<path d="M268 126 H300" stroke="#444" stroke-width="7" stroke-linecap="round"/>' +
      '<rect x="6" y="10" width="262" height="122" rx="8" fill="#367c2b" stroke="#1d3a17" stroke-width="3"/>' +
      '<rect x="6" y="10" width="262" height="12" rx="6" fill="#4c9a3d"/><rect x="6" y="118" width="262" height="14" fill="#2b6322"/>' +
      '<rect x="18" y="130" width="236" height="10" rx="3" fill="#2a2a2a"/>' +
      '<circle cx="64" cy="146" r="38" fill="#1c1c1c"/><circle cx="64" cy="146" r="22" fill="#ffde00" stroke="#8a7400" stroke-width="3"/><circle cx="64" cy="146" r="6" fill="#8a7400"/>' +
      '<circle cx="204" cy="146" r="38" fill="#1c1c1c"/><circle cx="204" cy="146" r="22" fill="#ffde00" stroke="#8a7400" stroke-width="3"/><circle cx="204" cy="146" r="6" fill="#8a7400"/>' +
      '</svg>';
  }
  function renderStation(play, initial = 0) {
    const veh = currentVehicle();
    const local = !!cur.basket;
    const electric = !local && !!veh && veh.kind === 'ev';
    const target = cur.target, known = cur.known;
    const scaleMax = cur.capacity || (target <= 20 ? 20 : target);
    const tickStep = scaleMax <= 20 ? 5 : 20;
    const minusStep = 1;
    let added = initial;

    const tank = buildFuelTank(known, target, scaleMax, tickStep, local);
    const vbox = buildFuelVehicle(veh, local);
    const total = h('output', { class: 'station-total', 'aria-live': 'polite' });
    const refresh = () => {
      total.textContent = fmtL(known + added);
      total.classList.toggle('excess', known + added > target);
      tank.set(added);
      if (cur.refill) {
        const preview = Math.min(100, (known + added) * 100 / cur.capacity);
        ERM.TravelUI?.gauge(preview, true);
        ERM.Travel?.showFuel(preview);
      }
    };
    /* Un appui : ajoute ou enlève, avec un tic sonore (plus long pour +5) ; en butée, juste un son doux. */
    const press = (delta) => {
      if (locked) return;
      const next = Math.max(0, Math.min(target, added + delta));
      if (next === added) { Sound.soft(); return; }
      added = next;
      Sound.pump(delta > 0, Math.abs(delta) >= 5);
      refresh();
    };
    const key = (cls, delta, label, aria) => h('button', { type: 'button', class: 'ctrl pk ' + cls, 'aria-label': aria, onclick: () => press(delta), text: label });
    const keys = [
      key('minus', -1, '−1 L', 'Enlever 1 litre'),
      key('plus', 1, '+1 L', 'Ajouter 1 litre'),
      key('five', 5, '+5 L', 'Ajouter 5 litres')
    ];
    const scene = h('div', { class: 'fuel-scene' },
      tank.el,
      h('div', { class: 'pump-keys' }, ...keys),
      h('div', { class: 'station-info' },
        h('div', { class: 'station-task' }, `Tu pars de ${known} L.`, h('strong', { text: `Va jusqu’à ${target} L.` })),
        h('div', { class: 'station-reading' }, 'Maintenant', total),
        h('div', { class: 'fuel-veh', 'aria-hidden': 'true' },
          h('span', { text: electric ? '⚡' : local ? '💧' : '⛽' }), vbox)));
    if (!local && veh.img && !vehImgReady(veh)) vehImgWait(veh).then((ready) => {
      if (ready && vbox.isConnected) vbox.replaceWith(buildFuelVehicle(veh, local));
    });

    const ok = h('button', { type: 'button', class: 'ctrl go fuel-validate', text: 'Valider ✓', onclick: () => {
      if (locked || stationKeys?.press !== press) return;
      if (added === cur.answer) {
        tank.done();
        onCorrect(`${cur.known} + ${cur.answer} = ${cur.target}`);
      } else if (added > cur.answer) onWrong(local ? 'Trop d’eau ! Regarde l’aide.' : 'Ça déborde ! Regarde l’aide.');
      else onWrong(local ? 'Pas encore pleine ! Regarde l’aide.' : 'Pas encore plein ! Regarde l’aide.');
    } });
    revealFn = () => tank.reveal(cur.answer);
    // Un changement de véhicule remplace la carrosserie et la borne sans
    // relancer la question, ni créditer les litres encore en prévisualisation.
    const reEquip = () => {
      if (locked || local || !scene.isConnected) return;
      play.replaceChildren();
      renderStation(play, added);
      if (attempts >= 2) revealFn();
    };
    stationKeys = { press, reEquip, plus: () => press(1), minus: () => press(-minusStep), validate: () => ok.click() };
    scene.append(h('div', { class: 'fuel-actions' }, ok));
    play.append(h('div', { class: 'fuel-wrap station-stop' }, scene));
    refresh();
  }
  let stationKeys = null;
  /* ---------- Mini-jeu 3 : Le Péage Euro ----------
   * À gauche la borne à écran (Tarif, Payé, Il reste à payer) et son bac à monnaie ; au centre le plateau de paiement tactile
   * (billets et pièces à toucher, zone « Ton paiement » avec Effacer ↺) ; à droite le véhicule arrêté devant la barrière rayée d'une
   * gare de péage. Montant exact : le feu passe au vert et la barrière se lève. À pied : ticket de tram ; à vélo : boulangerie. */
  function tollPlazaSVG(shop) {
    const bakery = shop === 'boulangerie';
    const label = shop === 'tram' ? '🚋 TRAM' : bakery ? '🥐 BOULANGERIE' : 'PÉAGE / TOLL';
    let s = '<svg class="tp-art" viewBox="0 0 330 270" preserveAspectRatio="xMaxYMax meet" aria-hidden="true">';
    // Route et marquage au sol.
    s += '<path d="M0 232 H330" stroke="#ffffff88" stroke-width="3" stroke-dasharray="26 18"/><path d="M40 262 L120 226 M120 262 L200 226" stroke="#ffffffaa" stroke-width="5" stroke-linecap="round"/>';
    if (bakery) {
      s += '<rect x="170" y="70" width="150" height="160" rx="6" fill="#f3d9a8" stroke="#a8743f" stroke-width="3"/>';
      s += '<path d="M160 70 H330 V112 H160Z" fill="#fff"/>' + [0, 1, 2, 3, 4, 5].map((i) => `<rect x="${160 + i * 28.4}" y="70" width="14.2" height="42" fill="#d62828"/>`).join('');
      s += '<path d="M160 112 q14 14 28 0 q14 14 28 0 q14 14 28 0 q14 14 28 0 q14 14 28 0 q14 14 28 0" fill="#d62828"/>';
      s += '<rect x="186" y="124" width="62" height="106" rx="4" fill="#8ecae6" stroke="#a8743f" stroke-width="3"/><rect x="262" y="140" width="40" height="90" rx="4" fill="#fff8e1" stroke="#a8743f" stroke-width="3"/><text x="282" y="190" text-anchor="middle" font-size="22">🥖</text>';
      s += '<g class="tp-lamps"><circle class="lamp lamp-red" cx="304" cy="56" r="9" fill="#e53935"/><circle class="lamp lamp-green" cx="304" cy="80" r="9" fill="#43a047"/></g>';
      return s + '</svg>';
    }
    // Auvent bleu et blanc, poteaux, guérites.
    s += '<path d="M120 58 L330 34 V58 L120 82Z" fill="#fff" stroke="#9db4cc" stroke-width="2"/><path d="M120 58 L330 34 V44 L120 68Z" fill="#2b6cc4"/>';
    s += '<rect x="150" y="76" width="9" height="150" fill="#aeb8c2"/><rect x="296" y="52" width="9" height="174" fill="#aeb8c2"/>';
    s += '<rect x="206" y="152" width="40" height="74" rx="4" fill="#3b7ed8" stroke="#1f4f96" stroke-width="2"/><rect x="212" y="160" width="28" height="22" fill="#cde7ff"/>';
    s += '<rect x="168" y="76" width="92" height="26" rx="4" fill="#f4f6f8" stroke="#7d8a97" stroke-width="2"/><text x="214" y="94" text-anchor="middle" font-family="Arial, sans-serif" font-weight="bold" font-size="12" fill="#22303c">' + label + '</text>';
    s += '<rect x="258" y="22" width="62" height="34" rx="4" fill="#1d252c" stroke="#59646f" stroke-width="2"/><path class="tp-go" d="M268 46 L276 34 L284 46 M276 34 V50" stroke="#35d36b" stroke-width="3" fill="none" stroke-linecap="round"/><text class="tp-stop" x="302" y="42" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#ff6b57">Passage</text><text class="tp-stop" x="302" y="52" text-anchor="middle" font-family="Arial, sans-serif" font-size="8" font-weight="bold" fill="#ff6b57">interdit</text>';
    // Feu tricolore : rouge allumé jusqu'au paiement exact.
    s += '<rect x="268" y="100" width="6" height="126" fill="#555"/><rect x="258" y="92" width="26" height="62" rx="6" fill="#222" stroke="#000" stroke-width="2"/>';
    s += '<circle class="lamp lamp-red" cx="271" cy="106" r="8" fill="#e53935"/><circle class="lamp lamp-amber" cx="271" cy="123" r="8" fill="#f5a524"/><circle class="lamp lamp-green" cx="271" cy="140" r="8" fill="#43a047"/>';
    // Barrière rayée rouge et blanc, qui pivote autour de son poteau orange.
    s += '<rect x="292" y="160" width="22" height="66" rx="4" fill="#f08a24" stroke="#a85a0c" stroke-width="2"/>';
    s += '<g class="tp-arm"><rect x="214" y="172" width="90" height="12" rx="6" fill="#fff" stroke="#999" stroke-width="1.5"/>' +
      [0, 1, 2, 3].map((i) => `<rect x="${222 + i * 22}" y="172" width="11" height="12" fill="#d62828"/>`).join('') + '</g>';
    return s + '</svg>';
  }
  function renderPeage(play) {
    const shop = cur.shop || 'peage';
    const veh = currentVehicle();
    const local = shop !== 'peage';
    const price = cur.price;
    const given = [];
    const bakery = shop === 'boulangerie';
    const sum = () => given.reduce((a, v) => a + v, 0);

    /* --- Borne à écran --- */
    const tarif = h('b', { text: `${price} €` }), paye = h('b', { text: '0 €' }), reste = h('span', { class: 'tm-rest-txt' });
    const coinsBin = h('div', { class: 'tm-bin-coins' });
    const machine = h('div', { class: 'toll-machine', role: 'group', 'aria-label': 'Borne de paiement' },
      h('div', { class: 'tm-top' }),
      h('div', { class: 'tm-screen' },
        h('div', { class: 'tm-row tm-tarif' }, h('span', { text: bakery ? 'Goûter :' : 'Tarif :' }), tarif),
        h('div', { class: 'tm-row tm-paye' }, h('span', { text: 'Payé :' }), paye)),
      h('div', { class: 'tm-slots' },
        h('div', { class: 'tm-basket' }, h('b', { text: 'Panier' }), h('small', { text: 'Insérer la monnaie' }), h('div', { class: 'tm-bin' }, coinsBin)),
        h('div', { class: 'tm-right' }, h('i', { class: 'tm-slot-bill' }), h('i', { class: 'tm-cup' }))),
      h('div', { class: 'tm-rest' }, reste),
      h('div', { class: 'tm-base' }));

    /* --- Plateau de paiement --- */
    const pay = h('div', { class: 'pay-items' });
    const renderPay = () => {
      pay.innerHTML = '';
      if (!given.length) pay.append(h('span', { class: 'pay-empty', text: 'Dépose les pièces et billets ici' }));
      given.forEach((v, i) => pay.append(h('button', {
        type: 'button', class: 'tray-item', 'aria-label': `Reprendre ${v} euros`,
        onclick: () => { if (!locked) { given.splice(i, 1); Sound.click(); refresh(); } }
      }, moneyEl(v))));
    };
    const refresh = () => {
      const s = sum(), left = price - s;
      paye.textContent = `${s} €`;
      reste.textContent = left >= 0 ? `Il reste à payer : ${left} €` : `Trop payé : ${-left} €`;
      machine.classList.toggle('is-over', left < 0);
      machine.classList.toggle('is-exact', left === 0);
      coinsBin.innerHTML = '';
      given.filter((v) => v < 5).slice(0, 9).forEach((v) => coinsBin.append(h('i', { class: 'bc m' + v })));
      machine.classList.toggle('has-bill', given.some((v) => v >= 5));
      renderPay();
    };
    /* Le billet (ou la pièce) glisse du bouton jusqu'à la zone de paiement (≤ 800 ms). */
    const flyIn = (fromEl) => {
      const item = pay.lastElementChild;
      if (!item || !item.animate || !item.classList.contains('tray-item')) return;
      if (window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      const a = fromEl.getBoundingClientRect(), b = item.getBoundingClientRect();
      const dx = a.left + a.width / 2 - (b.left + b.width / 2), dy = a.top + a.height / 2 - (b.top + b.height / 2);
      item.animate([
        { transform: `translate(${dx}px, ${dy}px) rotate(-10deg) scale(1.2)` },
        { transform: `translate(${dx * 0.3}px, ${dy * 0.3 - 14}px) rotate(4deg) scale(1.05)`, offset: 0.6 },
        { transform: 'none' }
      ], { duration: 520, easing: 'cubic-bezier(.2,.8,.2,1)' });
    };
    const order = cur.money.slice().sort((a, b) => b - a);
    const btn = (v) => {
      const b = h('button', { type: 'button', class: 'money-btn', 'aria-label': 'Donner ' + v + ' euros' }, moneyEl(v), h('span', { class: 'mb-lbl', text: `+ ${v} €` }));
      b.addEventListener('click', () => {
        if (locked || given.length >= 15) return;
        given.push(v);
        if (v >= 5) Sound.click(); else Sound.coin();
        refresh();
        flyIn(b);
      });
      return b;
    };
    const clear = h('button', { type: 'button', class: 'ctrl pl-clear', onclick: () => { if (!locked) { given.length = 0; Sound.click(); refresh(); } } }, 'Effacer ', h('span', { 'aria-hidden': 'true', text: '↺' }));
    const plate = h('div', { class: 'toll-plate' },
      h('div', { class: 'pl-inner' },
        h('div', { class: 'pl-bills' }, order.filter((v) => v >= 5).map(btn)),
        h('div', { class: 'pl-low' },
          h('div', { class: 'pl-coins' }, order.filter((v) => v < 5).map(btn)),
          h('div', { class: 'pl-pay' }, h('b', { class: 'pl-title', text: 'Ton paiement :' }), h('div', { class: 'pay-zone', 'aria-label': 'Ton paiement' }, pay), clear))));

    /* --- Gare de péage, véhicule et barrière --- */
    const vimg = vehImgReady(veh) && !local ? h('img', { class: 'tp-veh', src: vehHref(veh), alt: '', draggable: 'false' }) : h('div', { class: 'tp-veh tp-veh-svg' }, svgEl(vehicleSide(veh)));
    const plaza = h('div', { class: 'toll-plaza' + (bakery ? ' is-bakery' : ''), 'aria-hidden': 'true' }, h('div', { class: 'tp-art-wrap', html: tollPlazaSVG(shop) }), vimg);
    if (!local && veh.img && !vehImgReady(veh)) vehImgWait(veh).then((ok) => {
      if (!ok || !plaza.isConnected) return;
      plaza.replaceChild(h('img', { class: 'tp-veh', src: vehHref(veh), alt: '', draggable: 'false' }), plaza.querySelector('.tp-veh'));
    });

    const ok = h('button', { type: 'button', class: 'ctrl go fuel-validate', text: 'Payer / Valider ✓', onclick: () => {
      if (locked) return;
      const s = sum();
      cur.hint.given = s;
      if (s === price) {
        plaza.classList.add('is-open');
        machine.classList.add('is-paid');
        Sound.toll();
        onCorrect(given.join(' € + ') + ' € = ' + price + ' €');
      } else if (s > price) onWrong('Trop d’euros ! Regarde l’aide.');
      else onWrong('Il manque des euros. Regarde l’aide.');
    } });
    const scene = h('div', { class: 'toll-scene fuel-scene' + (bakery ? ' is-bakery' : '') }, machine, plate, plaza);
    play.append(h('div', { class: 'fuel-wrap toll-wrap' }, scene, h('div', { class: 'fuel-actions' }, ok)));
    refresh();
  }

  /* ---------- Mini-jeu 4 : Le Parking Géométrique ---------- */
  function renderParking(play) {
    const palette = ['#e63946', '#457b9d', '#ffd60a', '#2a9d8f', '#f4a261', '#8d99ae'];
    if (cur.mode === 'tables') {
      const lot = h('div', { class: 'lot', style: `grid-template-columns: repeat(${cur.cols}, 1fr)` });
      for (let r = 0; r < cur.rows; r++) {
        for (let c = 0; c < cur.cols; c++) {
          lot.append(h('div', { class: 'spot', html: vehicleTop({ kind: cur.lotKind || 'car', color: palette[(r + c) % palette.length], accent: '#3d405b' }) }));
        }
      }
      const label = h('p', { class: 'lot-label', text: `${cur.rows} rangées de ${cur.cols} ${cur.lotKind === 'bike' ? 'vélos' : 'voitures'}` });
      const btns = cur.options.map((o) => h('button', { type: 'button', class: 'answer-btn', text: o, onclick: () => {
        if (locked) return;
        if (o === cur.answer) { Sound.horn(); onCorrect(`${cur.rows} × ${cur.cols} = ${cur.answer}`); }
        else { btnTried(o); onWrong(); }
      } }));
      const btnTried = (o) => btns.forEach((b) => { if (b.textContent === o) b.classList.add('tried'); });
      revealFn = () => btns.forEach((b) => b.classList.toggle('pulse', b.textContent === cur.answer));
      play.append(label, lot, h('div', { class: 'answers' }, btns));
      return;
    }
    // Repérage sur quadrillage
    const sign = h('div', { class: 'park-target' }, h('span', { class: 'p-sign', text: cur.place === 'chalet' ? '🎄' : cur.place === 'bike' ? '🚲' : 'P' }), h('b', { text: cur.target }),
      h('span', { class: 'park-car', html: vehicleTop(currentVehicle()) }));
    const grid = h('div', { class: 'park-grid', style: `grid-template-columns: 2.2em repeat(${cur.cols.length}, 1fr)` });
    grid.append(h('div', { class: 'gh' }));
    cur.cols.forEach((c) => grid.append(h('div', { class: 'gh col-h', 'data-col': c, text: c })));
    const cellBtns = [];
    for (let r = 1; r <= cur.nRows; r++) {
      grid.append(h('div', { class: 'gh row-h', 'data-row': r, text: r }));
      cur.cols.forEach((c, ci) => {
        const code = c + r;
        if (cur.taken.includes(code)) {
          const occupant = cur.place === 'chalet' ? chaletSVG(palette[(r + ci) % palette.length]) : vehicleTop({ kind: cur.place === 'bike' ? 'bike' : 'car', color: palette[(r + ci) % palette.length], accent: '#3d405b' });
          grid.append(h('div', { class: 'cell taken' + (cur.place === 'chalet' ? ' chalet' : ''), 'data-col': c, 'data-row': r, html: occupant }));
        } else {
          const b = h('button', { type: 'button', class: 'cell', 'data-col': c, 'data-row': r, 'aria-label': 'Case ' + code });
          b.addEventListener('click', () => {
            if (locked) return;
            if (code === cur.target) {
              b.innerHTML = vehicleTop(currentVehicle());
              b.classList.add('parked');
              Sound.horn();
              onCorrect((cur.place === 'chalet' ? 'Bravo, le chalet ' : cur.place === 'bike' ? 'Vélo rangé en ' : 'Bien garé en ') + code + ' !');
            } else {
              b.classList.add('tried');
              onWrong('Ça, c’est ' + code + '. Regarde l’aide.');
            }
          });
          cellBtns.push(b);
          grid.append(b);
        }
      });
    }
    revealFn = () => {
      grid.querySelectorAll(`[data-col="${cur.hint.col}"]`).forEach((e) => e.classList.add('hl'));
      grid.querySelectorAll(`[data-row="${cur.hint.row}"]`).forEach((e) => e.classList.add('hl'));
    };
    play.append(sign, grid);
  }

  /* Chalet du marché de Noël de Strasbourg (vu de face) pour le quadrillage à pied. */
  function chaletSVG(color) {
    return `<svg class="veh-top" viewBox="0 0 40 40" aria-hidden="true"><path d="M4 18 L20 5 L36 18 Z" fill="#8d5524" stroke="#222" stroke-width="1.5"/><path d="M4 18 L20 5 L36 18" fill="none" stroke="#fff" stroke-width="2.5"/>` +
      `<rect x="7" y="18" width="26" height="18" fill="${color}" stroke="#222" stroke-width="1.5"/><rect x="11" y="22" width="18" height="7" fill="#fff3c4"/><path d="M8 37 h24" stroke="#2a9d8f" stroke-width="3"/></svg>`;
  }

  /* ================= Aides visuelles ================= */
  /* Barres de dizaines (10 cubes empilés) et cubes d'unités. `ghost` = cubes en pointillés (ce qui manque). */
  function tenBar(ghost) {
    const b = h('span', { class: 'ten' + (ghost ? ' ghost' : '') });
    for (let i = 0; i < 10; i++) b.append(h('span', { class: 'cube' }));
    return b;
  }
  function blocks(n, opts) {
    const o = opts || {};
    const wrap = h('span', { class: 'blocks' });
    for (let i = 0; i < Math.floor(n / 10); i++) wrap.append(tenBar(o.ghost));
    const units = h('span', { class: 'units' });
    for (let i = 0; i < n % 10; i++) units.append(h('span', { class: 'cube' + (o.ghost ? ' ghost' : '') }));
    if (n % 10) wrap.append(units);
    return h('span', { class: 'block-num', role: 'img', 'aria-label': `${Math.floor(n / 10)} dizaines et ${n % 10} unités` },
      wrap, h('small', { text: o.label != null ? o.label : String(n) }));
  }
  /* Ce qui manque pour aller de `known` à `target` : d'abord les unités jusqu'à la dizaine, puis les dizaines. */
  function missingBlocks(known, target) {
    const wrap = h('span', { class: 'blocks' });
    const toTen = Math.min(target - known, (10 - (known % 10)) % 10);
    if (toTen) {
      const units = h('span', { class: 'units' });
      for (let i = 0; i < toTen; i++) units.append(h('span', { class: 'cube ghost' }));
      wrap.append(units);
    }
    const rest = target - known - toTen;
    for (let i = 0; i < Math.floor(rest / 10); i++) wrap.append(tenBar(true));
    if (rest % 10) {
      const units = h('span', { class: 'units' });
      for (let i = 0; i < rest % 10; i++) units.append(h('span', { class: 'cube ghost' }));
      wrap.append(units);
    }
    return h('span', { class: 'block-num', role: 'img', 'aria-label': 'Ce qui manque' }, wrap, h('small', { text: '?' }));
  }
  function dots(n, cls) {
    const w = h('span', { class: 'dots ' + (cls || '') });
    for (let i = 0; i < n; i++) w.append(h('span', { class: 'dot' }));
    return w;
  }
  /* Groupes de voitures pour les tables (×2 à ×5) : `groups` groupes de `per` voitures. */
  function carGroups(groups, per) {
    const colors = ['#e63946', '#2b6cb0', '#2a9d8f', '#f77f00', '#6c757d'];
    const w = h('div', { class: 'car-groups', role: 'img', 'aria-label': `${groups} groupes de ${per} voitures` });
    for (let g = 0; g < groups; g++) {
      const box = h('span', { class: 'car-group' });
      for (let i = 0; i < per; i++) box.append(svgEl(vehicleTop({ kind: 'car', color: colors[g % colors.length] }, 'mini-car')));
      w.append(box);
    }
    return w;
  }
  /* Droite numérique graduée, avec des bonds en arc et des bornes kilométriques aux arrivées. */
  function numberLine(values, hopList) {
    const all = values.concat(hopList.flatMap((hp) => [hp.from, hp.to]));
    let lo = Math.floor(Math.min(...all) / 10) * 10, hi = Math.ceil(Math.max(...all) / 10) * 10;
    if (hi - lo < 10) hi = lo + 10;
    const W = 640, X0 = 30, X1 = W - 30, Y = 92;
    const x = (v) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);
    const range = hi - lo;
    let svg = `<svg class="numline" viewBox="0 0 ${W} 140" role="img" aria-label="Droite numérique de ${lo} à ${hi}">`;
    svg += `<line x1="${X0 - 12}" y1="${Y}" x2="${X1 + 12}" y2="${Y}" stroke="#4a4e57" stroke-width="6" stroke-linecap="round"/>`;
    svg += `<line x1="${X0 - 12}" y1="${Y}" x2="${X1 + 12}" y2="${Y}" stroke="#fff" stroke-width="1.5" stroke-dasharray="8 8"/>`;
    const step = range <= 30 ? 1 : 5;
    for (let v = lo; v <= hi; v += step) {
      const big = v % 10 === 0;
      svg += `<line x1="${x(v).toFixed(1)}" y1="${Y - (big ? 12 : 6)}" x2="${x(v).toFixed(1)}" y2="${Y + (big ? 12 : 6)}" stroke="#1d3557" stroke-width="${big ? 3 : 1.5}"/>`;
      if (big || range <= 20) svg += `<text x="${x(v).toFixed(1)}" y="${Y + 32}" font-size="${big ? 17 : 13}" text-anchor="middle" font-family="Arial" font-weight="${big ? 'bold' : 'normal'}" fill="#1d3557">${v}</text>`;
    }
    hopList.forEach((hp) => {
      const a = x(hp.from), b = x(hp.to), mid = (a + b) / 2, up = Math.min(58, 18 + Math.abs(b - a) * 0.35);
      svg += `<path d="M${a.toFixed(1)} ${Y - 8} Q${mid.toFixed(1)} ${(Y - 8 - up * 2).toFixed(1)} ${b.toFixed(1)} ${Y - 8}" fill="none" stroke="#f77f00" stroke-width="3.5" stroke-linecap="round"/>`;
      svg += `<polygon points="${b.toFixed(1)},${Y - 6} ${(b - 5).toFixed(1)},${Y - 16} ${(b + 5).toFixed(1)},${Y - 16}" fill="#f77f00"/>`;
      const d = hp.to - hp.from;
      svg += `<text x="${mid.toFixed(1)}" y="${(Y - 14 - up).toFixed(1)}" font-size="15" text-anchor="middle" font-family="Arial" font-weight="bold" fill="#b35400" paint-order="stroke" stroke="#fffbe6" stroke-width="4">${d > 0 ? '+' : '−'}${Math.abs(d)} km</text>`;
    });
    // Bornes kilométriques (blanches au sommet rouge) sur les nombres importants.
    values.forEach((v) => {
      const cx = x(v);
      svg += `<g transform="translate(${(cx - 13).toFixed(1)} ${Y - 30})"><rect width="26" height="22" rx="6" fill="#fff" stroke="#999"/><rect width="26" height="8" rx="4" fill="#d0021b"/><text x="13" y="19" font-size="10" text-anchor="middle" font-family="Arial" font-weight="bold">${v}</text></g>`;
    });
    return svgEl(svg + '</svg>');
  }
  const line = (t) => h('p', { class: 'hint-text', text: t });

  /* Planche dizaines / unités à manipuler : addition = on pose des barres et des cubes ; soustraction = on touche pour enlever. */
  function tensBoard(hint, opts) {
    const o = opts || {};
    const add = hint.op === '+';
    const sg = add ? 1 : -1;
    const objects = !!o.icon && Math.max(hint.a, hint.a + hint.b) <= 30;   // petits nombres : de vrais objets plutôt que des cubes
    /* Barres (T) et cubes (U) sont tenus à part ; la valeur reste 10 × T + U. Aux étapes 2 (retenue) et 4 (échange) du calcul, le geste est obligatoire :
     * 10 cubes ne deviennent une barre, et une barre ne s'ouvre, que sur le geste de l'enfant. Ailleurs (étapes 1 et 3, problèmes, formats), l'échange se fait seul.
     * Décision du propriétaire (V4.1). */
    const explicit = hint.explicit !== undefined ? !!hint.explicit : !!(cur && cur.kind === 'arith' && cur.pos >= 3);
    let T = Math.floor(hint.a / 10), U = hint.a % 10, v = hint.a;
    const wrap = h('div', { class: 'tb' });
    const area = h('div', { class: 'tb-area', 'aria-live': 'polite' });
    const total = h('b', { class: 'tb-total' });
    const msg = h('p', { class: 'tb-msg', 'aria-live': 'polite' });
    const ctl = h('div', { class: 'tb-ctl' });
    const swap = h('button', { class: 'tb-btn tb-swap', type: 'button', hidden: true, onclick: () => {
      if (add && U >= 10) { U -= 10; T++; msg.textContent = '10 cubes = 1 barre. Bien joué !'; }
      else if (!add && U === 0 && T > 0) { T--; U += 10; msg.textContent = 'La barre est ouverte : 10 cubes.'; }
      Sound.click(); draw();
    } });
    const draw = () => {
      v = objects ? v : 10 * T + U;
      area.innerHTML = '';
      if (objects) { for (let i = 0; i < v; i++) area.append(h('span', { class: 'tb-obj', 'aria-hidden': 'true', text: o.icon })); }
      else {
        for (let i = 0; i < T; i++) area.append(tenBar());
        const us = h('span', { class: 'units' + (U >= 10 ? ' full' : '') });
        for (let i = 0; i < U; i++) us.append(h('span', { class: 'cube' }));
        if (U) area.append(us);
      }
      total.textContent = String(v);
      const needSwap = explicit && !objects && (add ? U >= 10 : U === 0 && T > 0);
      swap.hidden = !needSwap;
      swap.textContent = add ? '🔁 10 cubes → 1 barre' : '🔓 Ouvrir une barre';
      ctl.querySelectorAll('.tb-btn[data-d]').forEach((bt) => {
        const d = Number(bt.dataset.d), nv = v + sg * d;
        let off = nv < 0 || nv > 100;
        if (explicit && !objects && add && d === 1 && U >= 10) off = true;       // échanger d'abord les 10 cubes
        if (explicit && !objects && !add && d === 1 && U === 0) off = true;      // ouvrir d'abord une barre
        if (!objects && !add && d === 10 && T === 0) off = true;
        bt.disabled = off;
      });
    };
    const step = (d) => {
      msg.textContent = '';
      if (objects) v += sg * d;
      else if (d === 10) T += sg;
      else if (!explicit && !add && U === 0 && T > 0) { T--; U = 9; msg.textContent = 'Plus de cube : on ouvre une barre, elle donne 10 cubes.'; }
      else U += sg;
      if (!explicit && !objects && add && U >= 10) { U -= 10; T++; msg.textContent = '10 cubes = 1 barre ! Ils se regroupent.'; }
      if (explicit && !objects && add && U >= 10) msg.textContent = '10 cubes ! Échange-les contre 1 barre.';
      if (explicit && !objects && !add && U === 0 && T > 0) msg.textContent = 'Plus de cube : ouvre une barre pour avoir 10 cubes.';
      draw();
    };
    [[10, 'dizaine'], [1, o.icon ? o.word || 'unité' : 'unité']].forEach(([d, t]) => ctl.append(h('button', { class: 'tb-btn', type: 'button', 'data-d': d, text: (add ? '+ ' : '− ') + (d === 10 ? '10' : '1') + (d === 10 ? '' : ' ' + t), onclick: () => step(d) })));
    ctl.append(swap, h('button', { class: 'tb-btn tb-reset', type: 'button', 'aria-label': 'Recommencer', text: '↺', onclick: () => { T = Math.floor(hint.a / 10); U = hint.a % 10; v = hint.a; msg.textContent = ''; draw(); } }), total);
    wrap.append(area, ctl, msg);
    draw();
    return wrap;
  }
  /* Schéma en barres d'un problème : `null` = la quantité cherchée (« ? »). Les longueurs suivent les nombres (au moins 18 % pour rester lisibles). */
  function schemaBox(sc) {
    const seg = (v, w, cls) => h('div', { class: 'sb-seg' + (v === null ? ' sb-unknown' : '') + (cls ? ' ' + cls : ''), style: `flex-grow:${Math.max(w, 0.18)}`, text: v === null ? '?' : String(v) });
    const row = (label, ...segs) => h('div', { class: 'sb-row' }, h('span', { class: 'sb-label', text: label }), h('div', { class: 'sb-bar' }, ...segs));
    const wrap = h('div', { class: 'sb', role: 'img' });
    if (sc.kind === 'compare') {
      const r = sc.small / sc.big;
      wrap.append(row('le plus', seg(sc.big, 1)), row('le moins', seg(sc.small, r), seg(null, 1 - r, 'sb-gap')));
      wrap.append(h('p', { class: 'hint-text', text: 'L’écart entre les deux barres, c’est « ? ».' }));
      wrap.setAttribute('aria-label', `Deux barres : ${sc.big} et ${sc.small}. On cherche l’écart.`);
    } else {
      const known = sc.parts.filter((v) => v !== null), total = sc.whole !== null ? sc.whole : known.reduce((x, y) => x + y, 0);
      const missing = total - known.reduce((x, y) => x + y, 0);
      wrap.append(row('le tout', seg(sc.whole, 1)), row('les parties', ...sc.parts.map((v) => seg(v, (v === null ? missing : v) / total))));
      wrap.append(h('p', { class: 'hint-text', text: sc.whole === null ? 'On cherche le tout : les deux parties ensemble.' : 'On connaît le tout et une partie : on cherche l’autre partie.' }));
      wrap.setAttribute('aria-label', sc.whole === null ? `Deux parties, ${sc.parts.join(' et ')}. On cherche le tout.` : `Le tout vaut ${sc.whole}, une partie vaut ${known[0]}. On cherche l’autre partie.`);
    }
    return wrap;
  }
  /* L'objet de l'histoire (pour le matériel à manipuler), d'après le texte ; neutre sinon. */
  const ICONS = [[/voiture|auto|parking|place/i, '🚗'], [/camion/i, '🚚'], [/billet|ticket/i, '🎫'], [/euro|pièce|monnaie|caisse/i, '🪙'], [/litre| L\b|essence|gazole|plein|réservoir/i, '⛽'], [/voyageur|passager|bus|train|car /i, '🧍'], [/photo/i, '📷'], [/bille/i, '🔴'], [/autocollant/i, '⭐'], [/coquillage/i, '🐚'], [/carte/i, '💌'], [/bretzel|sandwich|gâteau/i, '🥨'], [/km|kilom/i, '📍']];
  const iconFor = (text) => { const f = ICONS.find(([re]) => re.test(text || '')); return f ? f[1] : '🔵'; };
  /* Aide adaptée à la NATURE probable de l'erreur (toujours formulée comme une piste, jamais comme un verdict). */
  const ERR_AID = {
    concat: 'Les nombres ne se mettent pas côte à côte : ajoute les quantités.',
    wrong_place: 'Les dizaines vont avec les dizaines, les unités avec les unités.',
    carry_forgot: 'Quand tu atteins 10 cubes, ils forment une barre de plus. Regarde.',
    carry_block: 'Quand tu atteins 10 cubes, ils forment une barre de plus. Regarde.',
    off1: 'Compte les cubes un par un, doucement.',
    op_inverse: 'À la fin, y en a-t-il plus ou moins qu’au début ?',
    swap_col: 'Quand il manque des cubes, on ouvre une barre : elle donne 10 cubes.',
    tens_not_reduced: 'Si tu ouvres une barre, il reste une barre de moins. Regarde.',
    one_digit: 'Enlève toute la quantité, les barres et les cubes.',
    stop_at_ten: 'Il reste peut-être encore des cubes à enlever après la barre.',
    op_wrong: 'Joue l’histoire avec les objets : tu en ajoutes ou tu en enlèves ?',
    num_unused: 'Tous les nombres sont-ils utiles pour la question ?',
    num_missing: 'Il manque peut-être un nombre : relis la question.',
    order_swapped: 'Pour enlever, on part du grand nombre.',
    keyword_trap: 'Attention : un mot peut tromper. Relis toute l’histoire et joue-la.'
  };
  const aidFor = () => (qState && qState.errType && ERR_AID[qState.errType]) || '';
  /* « Je manipule » : le matériel s'ouvre sans compter comme une erreur ni une aide. */
  function manipButton(getHint, icon) {
    return h('button', { type: 'button', class: 'ctrl manip-btn', id: 'manip-btn', 'aria-expanded': 'false', text: '🧱 Je manipule', onclick: (e) => {
      const box = $('hint'), btn = e.currentTarget;
      if (qState) { qState.interacted = true; qState.manip = true; }   // matériel utilisé : la réussite n'est plus « autonome » (sans aucune pénalité)
      if (btn.getAttribute('aria-expanded') === 'true') { box.hidden = true; box.innerHTML = ''; btn.setAttribute('aria-expanded', 'false'); return; }
      const hi = getHint();
      box.innerHTML = ''; box.hidden = false; box.classList.add('manip');
      box.append(h('div', { class: 'hint-title', text: '🧱 Je manipule' }), h('div', { class: 'hint-body' }, line(`Au départ : ${hi.a}.`), tensBoard(hi, { icon })));
      btn.setAttribute('aria-expanded', 'true');
    } });
  }

  function renderHint(hint, n) {
    const box = $('hint');
    box.innerHTML = '';
    box.hidden = false;
    box.append(h('div', { class: 'hint-title', text: '💡 Aide' }));
    const body = h('div', { class: 'hint-body' });
    switch (hint.type) {
      case 'blocks':
        body.append(h('div', { class: 'row' }, blocks(hint.a), h('b', { class: 'op', text: hint.op === '+' ? '+' : '−' }), blocks(hint.b)));
        body.append(line(hint.op === '+' ? 'Ajoute les dizaines, puis les unités.' : 'Enlève les dizaines, puis les unités.'));
        body.append(line('Une barre = 10. Un cube = 1.'));
        if (aidFor()) body.append(line(aidFor()));
        if (n >= 1 && hint.a <= 100) body.append(tensBoard(hint));
        if (n >= 2) body.append(h('div', { class: 'row' }, numberLine([hint.a], hint.hops)), line('Suis les bonds de la voiture !'));
        break;
      case 'problem':
        if (aidFor()) body.append(line(aidFor()));
        if (n < 2) body.append(line('Relis. De quoi parle l’histoire ?'), line('On ajoute ou on enlève ?'));
        else body.append(line('Les nombres utiles sont soulignés.'));
        if (cur && cur.a !== undefined && cur.b !== undefined && cur.a <= 100) body.append(tensBoard({ a: cur.a, b: cur.b, op: cur.main === '+' ? '+' : '-' }, { icon: iconFor(cur.text) }));
        break;
      case 'complement':
        body.append(h('div', { class: 'row' }, blocks(hint.known), h('b', { class: 'op', text: '+' }), missingBlocks(hint.known, hint.target), h('b', { class: 'op', text: '=' }), h('b', { class: 'big-num', text: hint.target })));
        body.append(line('Compte les cubes en pointillés.'));
        if (n >= 2) body.append(h('div', { class: 'row' }, numberLine([hint.known, hint.target], hint.hops)), line('Additionne les bonds.'));
        break;
      case 'seq':
        body.append(line(`On ${hint.down ? 'recule' : 'avance'} de ${hint.step} à chaque fois.`));
        body.append(h('div', { class: 'row' }, numberLine([hint.prev], [{ from: hint.prev, to: hint.result }])), line(`${hint.prev} ${hint.down ? '−' : '+'} ${hint.step} = ?`));
        break;
      case 'decomp':
        body.append(h('div', { class: 'row' }, blocks(hint.n)), line(`${Math.floor(hint.n / 10)} barre${hint.n >= 20 ? 's' : ''} = ${Math.floor(hint.n / 10) * 10}`), line(`${hint.n % 10} cube${hint.n % 10 > 1 ? 's' : ''} = ${hint.n % 10}`));
        break;
      case 'linepos':
        body.append(line(`Le premier trait est ${hint.lo}, le dernier ${hint.hi}.`), line(hint.step === 1 ? 'Compte les traits, un par un.' : 'Chaque trait fait 10 de plus.'));
        break;
      case 'double':
        body.append(h('div', { class: 'row' }, dots(hint.n, 'a'), h('b', { class: 'op', text: '+' }), dots(hint.n, 'b')));
        body.append(line(`Le double de ${hint.n}, c’est ${hint.n} + ${hint.n}.`));
        break;
      case 'half':
        body.append(h('div', { class: 'row' }, dots(hint.result, 'a'), h('b', { class: 'op', text: '|' }), dots(hint.result, 'b')));
        body.append(line('Partage en deux groupes égaux.'));
        break;
      case 'cars':
        body.append(carGroups(hint.groups, hint.per));
        body.append(line(`${hint.groups} groupe${hint.groups > 1 ? 's' : ''} de ${hint.per} voiture${hint.per > 1 ? 's' : ''}`), line(Array(hint.groups).fill(hint.per).join(' + ')));
        break;
      case 'line': {
        const same = hint.lv === hint.rv;
        const lo = Math.min(hint.lv, hint.rv), hi = Math.max(hint.lv, hint.rv);
        body.append(h('div', { class: 'row' }, numberLine(same ? [hint.lv] : [hint.lv, hint.rv], same ? [] : [{ from: lo, to: hi }])));
        if (/\+/.test(hint.left)) body.append(line(`${hint.left} = ${hint.lv}`));
        body.append(line(same ? 'Même borne : c’est =.' : 'Plus à droite = plus grand.'), line('La pointe montre le plus petit.'));
        break;
      }
      case 'clock':
        body.append(h('div', { class: 'row' }, svgEl(clockSVG(hint.h, hint.m, true))));
        body.append(line('Petite aiguille : les heures.'), line('Grande sur 12 : heure pile.'), line('Grande sur 6 : et demie.'));
        break;
      case 'coins': {
        let sum = 0;
        const r = h('div', { class: 'row' });
        hint.items.forEach((v) => { sum += v; r.append(h('span', { class: 'coin-step' }, moneyEl(v), h('small', { text: '= ' + sum }))); });
        body.append(r, line('Ajoute pièce après pièce.'));
        break;
      }
      case 'pay':
        body.append(line(`Ticket : ${hint.price} €. Tu as donné ${hint.given || 0} €.`));
        if (n >= 2) body.append(h('div', { class: 'row' }, h('span', { class: 'hint-text', text: 'Exemple :' }), hint.example.map((v) => moneyEl(v))));
        else body.append(line('Commence par le plus gros billet.'));
        break;
      case 'grid':
        body.append(line(`Lettre ${hint.col} = colonne ↓`), line(`Chiffre ${hint.row} = ligne →`));
        body.append(line('La place est où elles se croisent.'));
        break;
      default:
        break;
    }
    box.append(body);
    // L'aide doit être visible sans avoir à faire défiler (TDAH : un seul endroit où regarder).
    if (box.scrollIntoView) box.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  /* ================= Arrivée & fin ================= */
  /* En Mode Histoire, le garage n'ouvre qu'avec la première voiture (chapitre 3). */
  const garageLocked = () => S.mode === 'story' && S.stars < CAR_UNLOCK;
  function newlyUnlocked() {
    if (garageLocked()) return [];
    const fresh = VEHICLES.filter((v) => v.unlock <= S.stars && !S.seenVehicles.includes(v.id));
    fresh.forEach((v) => S.seenVehicles.push(v.id));
    return fresh;
  }

  let arrivalOpen = false;
  function arrive() {
    const route = routeBetween(S.leg.from, S.leg.to);
    const city = cityById(S.leg.to);
    const firstVisit = !S.visited.includes(city.id);
    S.current = city.id;
    S.leg = null;
    S.trips++;
    if (!creative) session.trips++;
    S.km = Math.round((S.km + route.km) * 10) / 10;
    S.stars += STARS_PER_CITY;
    if (firstVisit) S.visited.push(city.id);
    if (!S.badges.includes(city.id)) S.badges.push(city.id);
    const allNow = !S.allDone && S.visited.length === CITIES.length;
    if (allNow) S.allDone = true;
    // Mode Histoire : un nouveau chapitre s'ouvre-t-il avec ces étoiles ?
    const newCh = S.mode === 'story' && chapterFor(S.stars) > S.chapter ? chapterFor(S.stars) : 0;
    const fresh = newCh ? [] : newlyUnlocked(); // un nouveau chapitre a sa propre fête (un seul panneau)
    save();
    updateStars(true);
    Sound.badge();
    // Nouveau véhicule : son bruitage juste après la fanfare du badge.
    if (fresh.length) setTimeout(() => Sound.vehicle(fresh[fresh.length - 1]), 650);
    renderMap(); // la carte propose déjà les prochaines destinations, sous le panneau d'arrivée
    if (newCh) { openCelebration(newCh, city); return; }
    const box = $('arrival-body');
    box.innerHTML = '';
    box.append(...[
      countryLabel(city),
      h('h2', { class: 'arrival-city', id: 'arrival-title' }, h('small',{text:'Bienvenue à '}),city.name,' !'),
      // Carte postale souvenir : le badge gagné devient son timbre.
      postcardEl(city, true),
      h('p', { class: 'arrival-badge', text: firstVisit ? `Badge ${MAP.badge === 'city' ? city.name : city.country} gagné !` : 'Te revoilà à ' + city.name + ' !' }),
      h('p', { class: 'arrival-stars', text: '+' + STARS_PER_CITY + ' ★' }),
      h('p', { class: 'arrival-count', text: exploredText() }),
      allNow ? h('p', { class: 'arrival-all', text: MAP.travel === 'local' ? '🏆 Tu as visité tous les lieux !' : '🏆 Tu as visité toutes les villes !' }) : null,
      fresh.length ? h('div', { class: 'unlock' },
        h('p', { text: '🎉 Nouveau véhicule au garage !' }),
        fresh.map((v) => h('div', { class: 'unlock-veh' }, svgEl(vehicleSide(v)), h('b', { text: v.name })))) : null,
      h('button', { type: 'button', class: 'big-btn', id: 'btn-next-dest', text: 'Continuer mon aventure', onclick: closeArrival }),
      h('button', { type:'button', id:'arrival-collection', text:'Voir ma collection', onclick:()=>openAlbum(city.id) })
    ].filter(Boolean));
    $('arrival').hidden = false;
    arrivalOpen = true;
    $('btn-next-dest').focus();
  }
  /* Badge d'arrivée : drapeau du pays (Europe) ou pictogramme du lieu (Alsace, France). */
  function badgeArt(city) {
    return MAP.badge === 'city' && city.icon
      ? h('div', { class: 'badge-big badge-icon', 'aria-hidden': 'true', text: city.icon })
      : h('div', { class: 'badge-big', html: flagSVG(city.code) });
  }

  /* Dessins historiques conservés pour les utilisateurs de ERM.App.postcardArt.
   * L’arrivée et le carnet utilisent les photos de ERM.Postcards. */
  const PC_GROUND = (c) => `<rect y="168" width="300" height="32" fill="${c || '#9ccc65'}"/>`;
  const PC_WATER = (y) => `<rect y="${y}" width="300" height="${200 - y}" fill="#4f9bd9"/><path d="M24 ${y + 16} h30 M124 ${y + 28} h40 M224 ${y + 14} h34" stroke="#cfe8fa" stroke-width="3" stroke-linecap="round"/>`;
  const pcLoop = (n, f) => Array.from({ length: n }, (_, i) => f(i)).join('');
  const pcHouse = (x, w, top, col) => `<rect x="${x}" y="${top + 28}" width="${w}" height="${168 - top - 28}" fill="${col}" stroke="#5d4037" stroke-width="2"/>` +
    `<path d="M${x - 3} ${top + 28} L${x + w / 2} ${top} L${x + w + 3} ${top + 28}Z" fill="#b5523b" stroke="#5d4037" stroke-width="2"/>` +
    `<path d="M${x} ${top + 58} H${x + w} M${x + w / 2} ${top + 28} V168" stroke="#5d4037" stroke-width="2"/>` +
    `<rect x="${x + 7}" y="${top + 36}" width="${w / 2 - 13}" height="14" fill="#fffbe6"/><rect x="${x + w / 2 + 6}" y="${top + 36}" width="${w / 2 - 13}" height="14" fill="#fffbe6"/>`;
  const PC_ART = {
    strasbourg: () => PC_GROUND('#c8b89a') +
      '<rect x="108" y="76" width="100" height="94" fill="#d98a78" stroke="#8c4a3c" stroke-width="2"/>' +
      '<rect x="108" y="48" width="36" height="40" fill="#cf7d6b" stroke="#8c4a3c" stroke-width="2"/><rect x="172" y="58" width="36" height="30" fill="#cf7d6b" stroke="#8c4a3c" stroke-width="2"/>' +
      '<path d="M110 48 L126 4 L142 48Z" fill="#c26f5e" stroke="#8c4a3c" stroke-width="2"/><path d="M118 40 H134 M121 28 H131 M124 16 H128" stroke="#8c4a3c" stroke-width="2"/>' +
      '<circle cx="158" cy="106" r="16" fill="#f6d8a8" stroke="#8c4a3c" stroke-width="3"/><path d="M158 90 V122 M142 106 H174" stroke="#8c4a3c" stroke-width="2"/>' +
      '<path d="M146 170 v-24 a12 12 0 0 1 24 0 v24z" fill="#7a3b30"/><path d="M118 74 v-14 M134 74 v-14 M182 80 v-12 M198 80 v-12" stroke="#8c4a3c" stroke-width="4"/>',
    eiffel: () => PC_GROUND() +
      '<path d="M150 10 L156 10 L160 60 L172 112 L196 170 H180 Q168 138 153 138 Q138 138 126 170 H110 L134 112 L146 60 Z" fill="#8d5a3b"/>' +
      '<rect x="126" y="106" width="54" height="8" rx="2" fill="#6e4329"/><rect x="141" y="56" width="24" height="6" rx="2" fill="#6e4329"/><rect x="152" y="0" width="2" height="12" fill="#6e4329"/>' +
      '<path d="M141 70 L165 100 M165 70 L141 100 M130 124 L176 160 M176 124 L130 160" stroke="#6e4329" stroke-width="2"/>',
    colosseum: () => PC_GROUND('#d9c48f') +
      '<path d="M36 170 V82 Q150 56 264 82 V170 Z" fill="#d8b98a" stroke="#9c7b52" stroke-width="2"/><path d="M216 74 L264 82 V122 Q244 104 232 112 Q226 92 216 74Z" fill="#bfe3f7"/>' +
      '<path d="M36 114 H264 M36 142 H264" stroke="#b3936a" stroke-width="4"/>' +
      [92, 120, 148].map((y) => pcLoop(9, (i) => `<path d="M${46 + i * 24} ${y + 20} v-11 a7 7 0 0 1 14 0 v11z" fill="#8a6a45"/>`)).join(''),
    bigben: () => PC_GROUND() +
      '<rect x="40" y="122" width="220" height="48" fill="#c9a66b" stroke="#8a6d3b" stroke-width="2"/>' + pcLoop(10, (i) => `<rect x="${48 + i * 21}" y="132" width="9" height="18" fill="#7d6230"/>`) +
      '<rect x="128" y="40" width="44" height="130" fill="#d4b06a" stroke="#8a6d3b" stroke-width="2"/><rect x="123" y="50" width="54" height="54" fill="#b8913f" stroke="#8a6d3b" stroke-width="2"/>' +
      '<circle cx="150" cy="77" r="20" fill="#fff8e1" stroke="#5a4520" stroke-width="3"/><path d="M150 77 V63 M150 77 L160 81" stroke="#222" stroke-width="3" stroke-linecap="round"/>' +
      '<path d="M125 40 L150 4 L175 40Z" fill="#4a5a3a"/>',
    sagrada: () => PC_GROUND('#d9c48f') + '<rect x="58" y="118" width="184" height="52" fill="#b98f58" stroke="#8a6a3d" stroke-width="2"/>' +
      [[66, 26, 62], [98, 28, 36], [132, 32, 14], [168, 28, 36], [200, 26, 62]].map(([x, w, t]) =>
        `<path d="M${x} 170 V${t + w} Q${x} ${t} ${x + w / 2} ${t - 10} Q${x + w} ${t} ${x + w} ${t + w} V170 Z" fill="#c9a26b" stroke="#8a6a3d" stroke-width="2"/>` +
        pcLoop(3, (k) => `<circle cx="${x + w / 2}" cy="${t + w + 12 + k * 18}" r="3" fill="#6b4f2e"/>`)).join('') +
      '<path d="M262 170 V30 H214 M262 30 h20 M232 30 v26" stroke="#f4b400" stroke-width="4" fill="none"/>',
    atomium: () => {
      const pts = [[150, 28], [102, 66], [198, 66], [150, 96], [102, 126], [198, 126], [150, 158], [124, 96], [176, 96]];
      const links = [[0, 1], [0, 2], [1, 3], [2, 3], [3, 4], [3, 5], [4, 6], [5, 6], [0, 3], [3, 6], [1, 4], [2, 5]];
      return PC_GROUND() + '<path d="M150 158 L126 170 M150 158 L174 170" stroke="#90a4ae" stroke-width="6"/>' +
        links.map(([a, b]) => `<path d="M${pts[a][0]} ${pts[a][1]} L${pts[b][0]} ${pts[b][1]}" stroke="#90a4ae" stroke-width="7"/>`).join('') +
        pts.slice(0, 7).map(([x, y]) => `<circle cx="${x}" cy="${y}" r="15" fill="#cfd8dc" stroke="#78909c" stroke-width="2"/><circle cx="${x - 5}" cy="${y - 5}" r="4" fill="#fff"/>`).join('');
    },
    brandenburg: () => PC_GROUND('#cfd8dc') +
      '<rect x="58" y="70" width="184" height="22" fill="#e0cfa4" stroke="#a8956a" stroke-width="2"/><rect x="108" y="56" width="84" height="16" fill="#d9c592" stroke="#a8956a" stroke-width="2"/>' +
      pcLoop(6, (i) => `<rect x="${66 + i * 32}" y="92" width="13" height="76" fill="#e8d8b0" stroke="#a8956a" stroke-width="2"/>`) +
      '<path d="M128 56 l6 -14 h8 l2 -6 h6 l2 6 h8 l6 14z M146 42 v-20 h8 v20" fill="#4c8c6a"/>',
    elephant: () => PC_GROUND() +
      '<rect x="98" y="58" width="96" height="10" fill="#8d5a3b"/><path d="M104 58 v-14 M188 58 v-14 M104 46 H188" stroke="#5d4037" stroke-width="3"/>' +
      '<circle cx="124" cy="48" r="6" fill="#e63946"/><circle cx="148" cy="48" r="6" fill="#0055a4"/><circle cx="170" cy="48" r="6" fill="#f4a261"/>' +
      '<ellipse cx="148" cy="106" rx="68" ry="40" fill="#8d8d8d"/>' + [96, 124, 166, 192].map((x) => `<rect x="${x}" y="130" width="17" height="40" fill="#757575"/>`).join('') +
      '<circle cx="214" cy="94" r="28" fill="#9e9e9e"/><ellipse cx="198" cy="96" rx="13" ry="20" fill="#7d7d7d"/><circle cx="224" cy="86" r="3.5" fill="#222"/>' +
      '<path d="M236 104 q16 32 -2 58" stroke="#9e9e9e" stroke-width="12" fill="none" stroke-linecap="round"/><circle cx="120" cy="104" r="9" fill="none" stroke="#5d5d5d" stroke-width="3"/>',
    castle: () => PC_GROUND() + '<rect x="84" y="92" width="132" height="78" fill="#cdb79e" stroke="#8d7a62" stroke-width="2"/>' +
      pcLoop(8, (i) => `<rect x="${86 + i * 17}" y="82" width="10" height="11" fill="#cdb79e" stroke="#8d7a62" stroke-width="2"/>`) +
      '<rect x="58" y="70" width="38" height="100" fill="#bfa78c" stroke="#8d7a62" stroke-width="2"/><rect x="204" y="70" width="38" height="100" fill="#bfa78c" stroke="#8d7a62" stroke-width="2"/>' +
      '<path d="M54 70 L77 28 L100 70Z M200 70 L223 28 L246 70Z" fill="#3d5a99"/><path d="M77 28 V12 l15 5 -15 5" fill="#e63946" stroke="#555" stroke-width="2"/>' +
      '<path d="M136 170 v-30 a14 14 0 0 1 28 0 v30z" fill="#6b4f3a"/><rect x="71" y="96" width="12" height="16" fill="#5d4a36"/><rect x="217" y="96" width="12" height="16" fill="#5d4a36"/>',
    mountain: () => '<path d="M0 170 L80 62 L138 140 L200 40 L300 170Z" fill="#7a8f9e"/><path d="M80 62 L66 82 L80 76 L94 84Z M200 40 L182 66 L200 58 L218 68Z" fill="#fff"/>' + PC_GROUND('#8bc34a') +
      '<path d="M24 158 L214 50" stroke="#333" stroke-width="2"/>' + [[80, 126], [150, 87]].map(([x, y]) => `<path d="M${x} ${y - 14} v6" stroke="#333" stroke-width="2"/><circle cx="${x}" cy="${y}" r="10" fill="#d6f0ff" stroke="#333" stroke-width="2" opacity=".9"/>`).join(''),
    port: () => PC_WATER(130) + '<rect x="0" y="118" width="96" height="16" fill="#b0a18a"/>' +
      '<rect x="40" y="62" width="18" height="56" fill="#fff" stroke="#555" stroke-width="2"/><rect x="40" y="74" width="18" height="10" fill="#e63946"/><rect x="40" y="98" width="18" height="10" fill="#e63946"/>' +
      '<rect x="36" y="52" width="26" height="10" fill="#333"/><path d="M38 52 L49 40 L60 52Z" fill="#e63946"/><circle cx="49" cy="57" r="3" fill="#ffd166"/>' +
      '<path d="M150 142 h92 l-12 16 h-68z" fill="#e63946"/><rect x="194" y="72" width="3" height="70" fill="#5d4037"/><path d="M197 74 L232 138 H197Z" fill="#fff"/><path d="M194 82 L164 138 H194Z" fill="#f1faee"/>',
    oldtown: () => PC_GROUND('#c8b89a') + [['#f4a261', 70], ['#e9c46a', 52], ['#a8dadc', 64], ['#e5989b', 46], ['#b8e0a0', 66]].map(([c, t], i) => pcHouse(14 + i * 56, 50, t, c)).join(''),
    church: () => PC_GROUND() + '<rect x="104" y="100" width="112" height="70" fill="#e8dcc8" stroke="#9e8e72" stroke-width="2"/><path d="M100 100 L160 70 L220 100Z" fill="#8d6e63"/>' +
      '<rect x="66" y="62" width="42" height="108" fill="#ddd0b8" stroke="#9e8e72" stroke-width="2"/><path d="M62 62 L87 14 L112 62Z" fill="#6d8b74"/><path d="M87 14 V2 M82 7 H92" stroke="#6d5e48" stroke-width="3"/>' +
      '<circle cx="160" cy="124" r="13" fill="#90caf9" stroke="#9e8e72" stroke-width="3"/><path d="M78 170 v-22 a9 9 0 0 1 18 0 v22z" fill="#6b4f3a"/><rect x="80" y="80" width="14" height="22" rx="7" fill="#6b4f3a"/>',
    bridge: () => PC_WATER(140) + '<rect x="0" y="118" width="40" height="30" fill="#9ccc65"/><rect x="260" y="118" width="40" height="30" fill="#9ccc65"/>' +
      // Arche sous le tablier, reliée par des piliers (comme un pont de pierre).
      '<path d="M40 150 Q150 62 260 150" stroke="#8d6e63" stroke-width="12" fill="none"/>' +
      pcLoop(11, (i) => { const t = (i + 1) / 12, x = 40 + 220 * t, y = 150 * (1 - t) ** 2 + 124 * t * (1 - t) + 150 * t * t; return `<path d="M${x.toFixed(0)} 104 V${y.toFixed(0)}" stroke="#8d6e63" stroke-width="5"/>`; }) +
      '<rect x="16" y="94" width="268" height="12" fill="#a1887f" stroke="#6d4c41" stroke-width="2"/>',
    tower: () => PC_GROUND() + '<rect x="70" y="118" width="160" height="52" fill="#efe3c8" stroke="#b39f78" stroke-width="2"/>' +
      '<rect x="124" y="42" width="52" height="128" fill="#e6d3b3" stroke="#b39f78" stroke-width="2"/><rect x="117" y="34" width="66" height="14" fill="#d8c19a"/>' +
      pcLoop(5, (i) => `<rect x="${119 + i * 13}" y="26" width="8" height="9" fill="#d8c19a"/>`) + '<rect x="140" y="10" width="20" height="18" fill="#e6d3b3"/><path d="M136 10 L150 0 L164 10Z" fill="#c9a26b"/>' +
      '<rect x="143" y="60" width="14" height="24" rx="7" fill="#6b4f3a"/><rect x="143" y="100" width="14" height="24" rx="7" fill="#6b4f3a"/>',
    park: () => PC_GROUND('#8bc34a') + '<ellipse cx="82" cy="176" rx="62" ry="12" fill="#4f9bd9"/>' +
      '<rect x="192" y="88" width="16" height="82" fill="#795548"/><circle cx="200" cy="96" r="38" fill="#4caf50"/><circle cx="176" cy="112" r="22" fill="#43a047"/><circle cx="226" cy="110" r="22" fill="#43a047"/>' +
      '<ellipse cx="200" cy="58" rx="22" ry="7" fill="#8d6e63"/><ellipse cx="198" cy="47" rx="13" ry="7" fill="#fff" stroke="#999"/><path d="M188 47 q10 6 18 2" stroke="#222" stroke-width="4" fill="none"/>' +
      '<path d="M208 44 q8 -10 6 -20" stroke="#fff" stroke-width="4" fill="none"/><circle cx="214" cy="24" r="5" fill="#fff" stroke="#999"/><path d="M218 23 l12 3 -12 2z" fill="#e63946"/>',
    forest: () => PC_GROUND('#7cb342') + [[30, 70, '#2e7d32'], [80, 50, '#388e3c'], [130, 66, '#1b5e20'], [180, 44, '#2e7d32'], [230, 60, '#388e3c'], [262, 80, '#1b5e20']].map(([x, t, c]) =>
      `<rect x="${x + 16}" y="150" width="8" height="20" fill="#6d4c41"/><path d="M${x} 154 L${x + 20} ${t} L${x + 40} 154Z" fill="${c}"/><path d="M${x + 6} 120 L${x + 20} ${t - 14 + 40} L${x + 34} 120Z" fill="${c}" opacity=".85"/>`).join(''),
    station: () => PC_GROUND('#b0bec5') + '<rect x="56" y="92" width="188" height="78" fill="#e8d6b0" stroke="#a1887f" stroke-width="2"/>' +
      pcLoop(6, (i) => `<path d="M${70 + i * 30} 150 v-26 a8 8 0 0 1 16 0 v26z" fill="#8d6e63"/>`) +
      '<path d="M40 170 V118 Q150 36 260 118 V170Z" fill="#a8d8f0" opacity=".55" stroke="#5c7c8a" stroke-width="3"/><path d="M96 170 V84 M150 170 V76 M204 170 V84 M40 140 H260" stroke="#5c7c8a" stroke-width="2" fill="none" opacity=".7"/>' +
      '<circle cx="150" cy="104" r="11" fill="#fff" stroke="#333" stroke-width="2"/><path d="M150 104 V97 M150 104 h5" stroke="#333" stroke-width="2"/>',
    palace: () => PC_GROUND() + '<rect x="36" y="100" width="228" height="70" fill="#efe3c8" stroke="#b39f78" stroke-width="2"/><rect x="32" y="94" width="236" height="8" fill="#d7c39a"/>' +
      pcLoop(10, (i) => (i === 4 || i === 5 ? '' : `<rect x="${46 + i * 22}" y="112" width="10" height="20" fill="#8fb3c9"/>`)) + pcLoop(10, (i) => `<rect x="${46 + i * 22}" y="142" width="10" height="18" fill="#8fb3c9"/>`) +
      '<rect x="120" y="68" width="60" height="28" fill="#efe3c8" stroke="#b39f78" stroke-width="2"/><path d="M118 70 Q150 18 182 70Z" fill="#7aa6a0" stroke="#5b8580" stroke-width="2"/><rect x="146" y="22" width="8" height="12" fill="#7aa6a0"/>' +
      '<path d="M138 170 v-24 a12 12 0 0 1 24 0 v24z" fill="#6b4f3a"/>',
    beach: () => '<rect y="118" width="300" height="52" fill="#4f9bd9"/><path d="M0 166 Q150 140 300 166 V200 H0Z" fill="#f2d49b"/>' +
      '<path d="M206 142 Q216 92 248 100 Q276 106 270 142Z" fill="#9e8f80"/><path d="M160 130 H214" stroke="#6d6d6d" stroke-width="4"/><rect x="242" y="80" width="6" height="22" fill="#fff"/>' +
      '<path d="M60 168 V124" stroke="#555" stroke-width="3"/><path d="M32 128 Q60 98 88 128Z" fill="#e63946"/><path d="M98 172 l-4 -18 M98 160 h20 l4 12" stroke="#1e88e5" stroke-width="5" fill="none" stroke-linecap="round"/>',
    lake: () => '<path d="M0 132 L60 70 L120 132Z M90 132 L172 52 L254 132Z M200 132 L262 82 L300 116 V132Z" fill="#90a4ae"/><path d="M172 52 L158 70 L172 64 L186 72Z" fill="#fff"/>' + PC_WATER(130) +
      '<ellipse cx="150" cy="158" rx="46" ry="8" fill="#a1887f"/><rect x="124" y="118" width="52" height="40" fill="#e8dcc8" stroke="#8d7a62" stroke-width="2"/><path d="M120 118 L150 98 L180 118Z" fill="#b5523b"/><rect x="142" y="134" width="16" height="24" rx="8" fill="#6b4f3a"/>',
    jet: () => '<path d="M0 132 L60 70 L120 132Z M90 132 L172 52 L254 132Z M200 132 L262 82 L300 116 V132Z" fill="#90a4ae"/>' + PC_WATER(130) +
      '<path d="M146 132 C142 90 146 40 150 16 C154 40 158 90 154 132Z" fill="#e3f2fd" stroke="#90caf9" stroke-width="2"/><circle cx="160" cy="26" r="6" fill="#e3f2fd"/><circle cx="142" cy="34" r="5" fill="#e3f2fd"/>' +
      '<path d="M110 136 H190" stroke="#6d6d6d" stroke-width="5"/>',
    volcano: () => '<path d="M14 170 L120 62 H180 L286 170Z" fill="#8d6e63"/><path d="M120 62 Q150 76 180 62" fill="#5d4037"/><path d="M112 72 L130 98 L150 78 L170 98 L188 72" fill="none" stroke="#6d4c41" stroke-width="3"/>' + PC_GROUND('#8bc34a'),
    clock: () => PC_GROUND('#c8b89a') + pcHouse(20, 70, 70, '#f4a261') + pcHouse(210, 70, 76, '#a8dadc') +
      '<rect x="118" y="44" width="64" height="126" fill="#e6d3b3" stroke="#8d7a62" stroke-width="2"/><path d="M112 44 L150 8 L188 44Z" fill="#8d6e63"/>' +
      '<circle cx="150" cy="84" r="23" fill="#ffd166" stroke="#5d4037" stroke-width="4"/>' + pcLoop(12, (i) => { const a = i * Math.PI / 6; return `<circle cx="${(150 + 17 * Math.sin(a)).toFixed(1)}" cy="${(84 - 17 * Math.cos(a)).toFixed(1)}" r="1.8" fill="#5d4037"/>`; }) +
      '<path d="M150 84 V70 M150 84 L160 90" stroke="#222" stroke-width="3" stroke-linecap="round"/><path d="M136 170 v-30 a14 14 0 0 1 28 0 v30z" fill="#6b4f3a"/>',
    quai: () => PC_WATER(142) + '<rect y="128" width="300" height="14" fill="#a1887f"/>' +
      [['#f4a261', 58], ['#e9c46a', 44], ['#a8dadc', 62], ['#e5989b', 40], ['#b8e0a0', 54]].map(([c, t], i) => `<g transform="translate(0 -40)">${pcHouse(12 + i * 56, 50, t, c)}</g>`).join(''),
    temple: () => '<path d="M0 170 Q150 126 300 170 V200 H0Z" fill="#c5b48f"/>' + PC_GROUND('#c5b48f') +
      '<rect x="66" y="132" width="168" height="10" fill="#efe6d2" stroke="#b5a787" stroke-width="2"/>' + pcLoop(8, (i) => `<rect x="${74 + i * 20.5}" y="86" width="11" height="46" fill="#f5eedd" stroke="#b5a787" stroke-width="1.5"/>`) +
      '<rect x="62" y="74" width="176" height="13" fill="#efe6d2" stroke="#b5a787" stroke-width="2"/><path d="M62 74 L150 46 L238 74Z" fill="#e6dcc4" stroke="#b5a787" stroke-width="2"/>',
    rocket: () => PC_GROUND() + '<rect x="88" y="30" width="14" height="140" fill="#9e9e9e"/>' + pcLoop(6, (i) => `<path d="M88 ${40 + i * 22} L102 ${58 + i * 22} M102 ${40 + i * 22} L88 ${58 + i * 22}" stroke="#757575" stroke-width="2"/>`) +
      '<path d="M102 70 H135" stroke="#9e9e9e" stroke-width="4"/><rect x="120" y="92" width="14" height="72" rx="5" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/><rect x="166" y="92" width="14" height="72" rx="5" fill="#eceff1" stroke="#90a4ae" stroke-width="2"/>' +
      '<rect x="135" y="42" width="30" height="126" rx="4" fill="#fafafa" stroke="#90a4ae" stroke-width="2"/><path d="M135 44 Q150 2 165 44Z" fill="#e63946"/><rect x="135" y="82" width="30" height="8" fill="#0055a4"/>'
  };
  function postcardArt(city) {
    const draw = PC_ART[city.art] || PC_ART.oldtown;
    return `<svg class="pc-art" viewBox="0 0 300 200" role="img" aria-label="Dessin : ${city.monument}">` +
      '<rect width="300" height="200" fill="#bfe3f7"/><circle cx="262" cy="34" r="16" fill="#ffd166"/><path d="M22 42 q12 -14 26 -2 q12 -8 22 4z" fill="#fff" opacity=".9"/>' +
      draw() + '</svg>';
  }

  /* Photo de la ville : API publique Wikipédia (résumé de page → miniature).
   * Jamais dans un cadre (la page publiée sur claude.ai interdit tout accès au réseau) ni hors ligne ;
   * une adresse trouvée est gardée sur l'appareil, un échec n'est pas retenté pendant la partie. */
  const PHOTO_KEY = 'euroRouteMaths.photos';
  const photoCache = (() => { try { return JSON.parse(localStorage.getItem(PHOTO_KEY)) || {}; } catch (e) { return {}; } })();
  const photoMiss = new Set();
  let photoOffline = false; // Wikipédia injoignable : on n'insiste pas avant le prochain chargement de la page
  let photoQueue = Promise.resolve(); // une seule demande à la fois
  function photosAllowed() {
    try { if (window.self !== window.top) return false; } catch (e) { return false; }
    return !photoOffline && typeof fetch === 'function' && navigator.onLine !== false;
  }
  function photoUrl(title) {
    if (photoCache[title]) return Promise.resolve(photoCache[title]);
    const run = () => {
      if (!title || photoMiss.has(title) || !photosAllowed()) return Promise.resolve(null);
      if (photoCache[title]) return Promise.resolve(photoCache[title]);
      const ctl = typeof AbortController === 'function' ? new AbortController() : null;
      const timer = ctl ? setTimeout(() => ctl.abort(), 6000) : 0;
      return fetch('https://fr.wikipedia.org/api/rest_v1/page/summary/' + encodeURIComponent(title.replace(/ /g, '_')), ctl ? { signal: ctl.signal } : undefined)
        .then((r) => (r.ok ? r.json() : null))
        .then((j) => {
          const url = j && j.thumbnail && j.thumbnail.source;
          if (typeof url === 'string' && /^https:\/\/upload\.wikimedia\.org\//.test(url)) {
            photoCache[title] = url;
            try { localStorage.setItem(PHOTO_KEY, JSON.stringify(photoCache)); } catch (e) { /* stockage plein : tant pis */ }
            return url;
          }
          photoMiss.add(title);
          return null;
        })
        .catch(() => { photoOffline = true; return null; })
        .finally(() => clearTimeout(timer));
    };
    photoQueue = photoQueue.then(run, run);
    return photoQueue;
  }
  function countryLabel(city) {
    return h('div',{class:'journal-country'}, h('span',{html:flagSVG(city.code)}),
      city.country === 'Alsace' ? 'France' : city.country);
  }
  function postcardEl(city, welcome) {
    const pic = h('div', { class: 'pc-picture' });
    const credit = h('p', { class: 'pc-credit', hidden:true });
    const card = h('figure', { class: 'postcard', 'data-city': city.id }, pic,
      h('figcaption', { class: 'pc-text' },
        h('p', { class: 'pc-monument', text: city.monument || city.name }),
        h('p', { class: 'pc-fact', text: city.funFact || city.fact || '' }),
        listenButton(() => `${welcome ? `Bienvenue à ${city.name} ! ` : ''}${city.monument || city.name}. ${city.funFact || city.fact || ''}`),
        credit));
    const link = (href,text) => h('a',{href,text,target:'_blank',rel:'noopener noreferrer'});
    const local=ERM.Postcards?.get(city.id);
    const title = ERM.Postcards?.titles[city.id] || city.wikiTitle;
    const display = (url,credits,fail) => {
      const img = h('img', { class: 'pc-photo', alt:local || title!==city.wikiTitle ? city.monument : city.name, referrerpolicy:'no-referrer', decoding:'async' });
      img.onload = () => {
        pic.style.setProperty('--backdrop', 'url(' + JSON.stringify(img.src) + ')');
        pic.classList.add('has-photo');
        credit.replaceChildren(...credits);
        credit.hidden=false;
      };
      img.onerror = () => { img.remove(); fail(); };
      pic.append(img);
      img.src=url;
    };
    const remote = () => photoUrl(title).then(url=>{
      if(!url || !card.isConnected)return;
      display(url,[link('https://fr.wikipedia.org/wiki/'+encodeURIComponent(title),'Photo sur Wikipédia')],
        ()=>{delete photoCache[title];photoMiss.add(title);});
    });
    if(local && navigator.onLine !== false) display(local.src, [link(local.source,local.author),' · ',
      link(local.license,local.label),' · WebP optimisé'],remote);
    else remote();
    return card;
  }

  /* Album : revoir les cartes postales des lieux déjà explorés de la carte active (◀ ▶, flèches du clavier). */
  let albumOpen = false, albumIds = [], albumIdx = 0, albumReturnFocus = null;
  const earnedBonus = () => { const sk = skillsNow(); return sk ? BONUS.filter((b) => sk.rewards.includes(b.id)).map((b) => 'bonus:' + b.id) : []; };
  function openAlbum(id, bonusId) {
    albumIds = S.visited.filter((v) => cityById(v)).concat(earnedBonus());

    albumIdx = Math.max(0, albumIds.indexOf(bonusId ? 'bonus:' + bonusId : id));
    albumReturnFocus = document.activeElement;
    albumOpen = true;
    $('arrival').inert = arrivalOpen;
    $('album').hidden = false;
    Sound.click();
    if (albumIds.length) renderAlbum();
    else $('album-body').replaceChildren(h('h2',{id:'album-title',text:'Mon album'}),
      h('p',{text:'Choisis une ville de départ pour recevoir ta première carte postale !'}),
      h('button',{id:'album-close',class:'big-btn',text:'Retour',onclick:closeAlbum}));
    $('album-close').focus();
  }
  function renderAlbum() {
    Sound.stopSpeak();
    const isBonus = String(albumIds[albumIdx]).startsWith('bonus:');
    const city = isBonus ? null : cityById(albumIds[albumIdx]);
    const bonus = isBonus ? bonusOf(albumIds[albumIdx].slice(6)) : null;
    const body = $('album-body');
    body.innerHTML = '';
    const many = albumIds.length > 1;
    body.append(
      h('div',{class:'journal-label',text:'Carnet de voyage'}),
      ...(city ? [countryLabel(city)] : []),
      h('h2', { id: 'album-title', text: isBonus ? `🎁 Carte bonus ${earnedBonus().indexOf(albumIds[albumIdx]) + 1} / ${BONUS.length}` : city.name }),
      isBonus ? bonusCardEl(bonus, true) : postcardEl(city),
      h('div', { class: 'album-nav' },
        h('button', { type: 'button', class: 'ctrl album-prev', 'aria-label': 'Carte postale précédente', disabled: !many, onclick: () => stepAlbum(-1) }, '◀'),
        h('span', { class: 'album-pos', text: `${albumIdx + 1} / ${albumIds.length}` }),
        h('button', { type: 'button', class: 'ctrl album-next', 'aria-label': 'Carte postale suivante', disabled: !many, onclick: () => stepAlbum(1) }, '▶')),
      h('button', { type: 'button', class: 'link-btn', id: 'album-close', text: 'Fermer', onclick: closeAlbum }));
  }
  function stepAlbum(d) {
    if (albumIds.length < 2) return;
    albumIdx = (albumIdx + d + albumIds.length) % albumIds.length;
    Sound.pick();
    const keep = document.activeElement && document.activeElement.classList.contains('album-prev') ? '.album-prev' : '.album-next';
    renderAlbum();
    document.querySelector('#album ' + keep).focus();
  }
  function closeAlbum() {
    if (!albumOpen) return;
    albumOpen = false;
    resumeLegView();
    Sound.stopSpeak();
    $('album').hidden = true;
    $('arrival').inert = false;
    if (albumReturnFocus && albumReturnFocus.focus && document.contains(albumReturnFocus)) albumReturnFocus.focus();
  }

  /* Passeport européen stylisé (bordeaux, cercle d'étoiles) avec une vignette autoroutière collée. */
  function passportSVG() {
    let s = '<svg class="passport" viewBox="0 0 120 150" aria-hidden="true"><rect x="10" y="6" width="84" height="120" rx="8" fill="#7b1e3a" stroke="#4a1022" stroke-width="2"/>';
    for (let i = 0; i < 12; i++) {
      const a = (i * Math.PI) / 6;
      s += `<circle cx="${(52 + 17 * Math.sin(a)).toFixed(1)}" cy="${(56 - 17 * Math.cos(a)).toFixed(1)}" r="2.4" fill="#ffcc00"/>`;
    }
    s += '<text x="52" y="28" font-family="Arial, sans-serif" font-size="9" font-weight="bold" fill="#ffcc00" text-anchor="middle">UNION EUROPÉENNE</text>';
    s += '<text x="52" y="98" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#ffcc00" text-anchor="middle">PASSEPORT</text>';
    s += '<rect x="64" y="100" width="48" height="36" rx="5" fill="#ffd60a" stroke="#222" stroke-width="1.5" transform="rotate(-10 88 118)"/>';
    s += '<text x="88" y="116" font-family="Arial, sans-serif" font-size="9" font-weight="bold" text-anchor="middle" transform="rotate(-10 88 118)">VIGNETTE</text>';
    s += '<text x="88" y="128" font-family="Arial, sans-serif" font-size="11" font-weight="bold" fill="#0055a4" text-anchor="middle" transform="rotate(-10 88 118)">EU ★</text>';
    return s + '</svg>';
  }
  /* Fête de déblocage d'un chapitre (vélo, première voiture, passeport) : ≤ 1 s d'animation, un seul bouton. */
  /* ---------- « Mes progrès » : vue de l'enfant (étapes gagnées, persévérance), sans pourcentage ni fenêtre de maîtrise ---------- */
  function openProgress() {
    const sk = skillsNow();
    let m = document.getElementById('progress');
    if (!m) { m = h('div', { class: 'modal', id: 'progress', role: 'dialog', 'aria-modal': 'true', 'aria-labelledby': 'progress-title', hidden: true }); document.body.append(m); }
    const box = h('div', { class: 'modal-box progress-box' }, h('h2', { id: 'progress-title', text: '🌟 Mes progrès' }));
    if (!sk) box.append(h('p', { class: 'progress-note', text: 'Continue ton voyage !' }));
    else {
      const cp = Progress.childProgress(sk), TITLES = { add: '➕', sub: '➖', prob: '📖' };
      cp.tracks.forEach((t) => box.append(h('div', { class: 'pg-row' }, h('b', { class: 'pg-name', text: `${TITLES[t.track]} ${t.name}` }),
        h('span', { class: 'pg-steps', role: 'img', 'aria-label': `${t.done} étape${t.done > 1 ? 's' : ''} réussie${t.done > 1 ? 's' : ''} sur ${t.steps.length}` },
          ...t.steps.map((st) => h('span', { class: 'pg-step' + (st.done ? ' done' : st.current ? ' now' : ''), text: st.done ? '★' : st.current ? '🚗' : '○' }))))));
      box.append(h('p', { class: 'progress-note', text: cp.persevered ? `💪 Tu as continué et réussi après une aide : ${cp.persevered} fois. Bravo pour ta persévérance !` : 'Chaque essai te fait progresser.' }));
    }
    box.append(h('button', { type: 'button', class: 'big-btn', id: 'progress-close', text: '✓ Continuer', onclick: () => { m.hidden = true; } }));
    m.innerHTML = ''; m.append(box); m.hidden = false;
    const c = document.getElementById('progress-close'); if (c) c.focus();
  }
  function openCelebration(n, city) {
    const c = CHAPTERS[n];
    S.chapter = Math.max(S.chapter, n);
    if (n >= 3) newlyUnlocked(); // les véhicules déjà gagnés entrent au garage, sans pop-up de plus
    save();
    const art = n === 2 ? svgEl(vehicleSide(MOUNTS.bike)) : n === 3 ? svgEl(vehicleSide(VEHICLES[0])) : svgEl(passportSVG());
    const text = n === 2 ? 'Tu as débloqué le Vélo ! Toute l’Alsace s’ouvre à toi.'
      : n === 3 ? 'Ta première voiture : la Citadine Renault ! La carte de France s’ouvre.'
        : 'Ton Passeport et ta Vignette européenne ! La carte d’Europe s’ouvre.';
    const go = n === 2 ? '🚲 Partir à vélo en Alsace' : n === 3 ? '🇫🇷 Découvrir la carte de France' : '🇪🇺 Partir à travers l’Europe';
    const confetti = h('div', { class: 'confetti', 'aria-hidden': 'true' });
    for (let i = 0; i < 14; i++) confetti.append(h('span', { style: `--a:${i * 25.7}deg;--c:${['#ffd60a', '#e63946', '#2a9d8f', '#0055a4'][i % 4]}` }));
    const box = $('arrival-body');
    box.innerHTML = '';
    box.append(...[
      confetti,
      city ? h('p', { class: 'arrival-sub', text: `Tu es arrivé à ${city.name} : +${STARS_PER_CITY} ★` }) : null,
      h('h2', { class: 'arrival-city', id: 'arrival-title', text: `🎉 Chapitre ${n} débloqué !` }),
      h('div', { class: 'celebrate-art' + (n === 4 ? ' is-passport' : '') }, art),
      h('p', { class: 'arrival-badge', text: text }),
      h('p', { class: 'arrival-fact', text: `${c.icon} ${c.title}` }),
      h('button', { type: 'button', class: 'big-btn', id: 'btn-next-dest', text: go, onclick: () => { closeArrival(); goToChapter(n); } }),
      h('button', { type: 'button', class: 'link-btn', id: 'btn-stay', text: 'Rester encore ici', onclick: closeArrival })
    ].filter(Boolean));
    $('arrival').hidden = false;
    arrivalOpen = true;
    box.classList.remove('celebrate');
    void box.offsetWidth;
    box.classList.add('celebrate');
    if (n === 2) Sound.bell(); else if (n === 3) { Sound.fanfare(); setTimeout(() => Sound.engine(), 700); } else { Sound.stamp(); setTimeout(() => Sound.fanfare(), 350); }
    $('btn-next-dest').focus();
  }
  function closeArrival() {
    if (!arrivalOpen) return;
    arrivalOpen = false;
    Sound.stopSpeak();
    $('arrival').hidden = true;
    $('arrival-body').classList.remove('celebrate');
    Sound.click();
    const first = document.querySelector('.dest-btn');
    (first?.offsetWidth ? first : document.querySelector('.atlas-select'))?.focus();
  }

  /* ================= Garage (panneau accessible partout, même en plein trajet) ================= */
  let garageOpen = false;
  let garageReturnFocus = null;
  function openGarage() {
    newlyUnlocked();
    save();
    ERM.Travel?.pause();
    garageOpen = true;
    garageReturnFocus = document.activeElement;
    $('garage').hidden = false;
    renderGarage();
    $('garage-close').focus({preventScroll:true});
  }
  function closeGarage() {
    if (!garageOpen) return;
    garageOpen = false;
    ERM.Menus?.stop();
    $('garage').hidden = true;
    if (currentScreen === 'welcome') ERM.Menus?.studio($('home-car'),garageVehicle());
    resumeLegView();
    if (garageReturnFocus && garageReturnFocus.focus && document.contains(garageReturnFocus)) garageReturnFocus.focus();
  }
  function renderGarage() {
    const body = $('garage-body');
    body.innerHTML = '';
    const grid = h('div', { class: 'garage-grid' });
    const lockAll = garageLocked();
    // Mode Histoire à pied ou à vélo : on le rappelle en haut du garage.
    const mk = mountKind();
    if (mk !== 'car') {
      body.append(h('div', { class: 'garage-mount' }, svgEl(vehicleSide(MOUNTS[mk])),
        h('p', null, h('b', { text: mk === 'walk' ? '🚶 Tu voyages à pied.' : '🚲 Tu voyages à vélo.' }), ' ',
          lockAll ? `Ta première voiture arrive à ${CAR_UNLOCK} ★ (encore ${CAR_UNLOCK - S.stars} ★).` : 'Ta voiture t’attend pour la France et l’Europe.')));
    }
    const preview = h('div',{class:'garage-stage'});
    const info = h('div',{class:'garage-info'});
    const cards = [];
    let index = VEHICLES.indexOf(garageVehicle());
    const threshold = v => creative ? 0 : Math.max(v.unlock,lockAll ? CAR_UNLOCK : 0);
    function inspectVehicle(i) {
      index = (i+VEHICLES.length)%VEHICLES.length;
      const v = VEHICLES[index], price = threshold(v), locked = S.stars < price;
      const selected = v.id === S.vehicle;
      cards.forEach((card,j)=>card.setAttribute('aria-pressed',String(index === j)));
      const action = h('button',{type:'button',id:'equip',class:'gold-button',
        text:locked ? 'Encore '+(price-S.stars)+' ★' : selected ? '✓ Équipé' : 'Équiper',
        disabled:locked || selected,onclick:()=>selectVehicle(v.id)});
      info.replaceChildren(h('small',{text:(index+1)+' / 16   ·   '+v.brand}), h('h3',{text:v.name}),
        h('p',{text: creative ? 'Créatif · Accès libre' : (locked ? 'Verrouillé' : 'Débloqué')+' · '+price+' ★'}),action);
      ERM.Menus?.studio(preview,v,true);
      cards[index].scrollIntoView?.({block:'nearest',inline:'center'});
    }
    const arrow = d => h('button',{class:'garage-arrow','aria-label':d<0?'Précédent':'Suivant',text:d<0?'‹':'›',onclick:()=>{Sound.pick();inspectVehicle(index+d);}});
    body.append(h('section',{class:'showroom'},arrow(-1),preview,info,arrow(1)));
    VEHICLES.forEach((v,i)=>{
      const locked = S.stars < threshold(v);
      const card = h('button',{type:'button',class:'veh-card'+(locked?' locked':'')+(v.id===S.vehicle?' selected':''),
        'data-vehicle':v.id, 'data-brand':v.brand,'aria-label':v.name+' '+v.brand+(locked?' · '+threshold(v)+' étoiles':''),
        onclick:()=>{Sound.pick();inspectVehicle(i);}},h('img',{class:'veh-img',src:v.img,alt:''}),h('b',{text:v.name}),
        h('small',{text:locked?'🔒 '+threshold(v)+' ★':v.id===S.vehicle?'Équipé':v.brand}));
      cards.push(card);
      grid.append(card);
    });
    const badges = h('div', { class: 'badge-row' }, CITIES.map((c) => {
      const got = S.badges.includes(c.id);
      return h('span', { class: 'badge-sm' + (got ? '' : ' missing'), title: c.name },
        got ? (MAP.badge === 'city' && c.icon ? h('span', { class: 'badge-emoji', text: c.icon }) : svgEl(flagSVG(c.code))) : h('span', { class: 'flag-missing', text: '?' }),
        h('small', { text: c.name }));
    }));
    body.append(grid, h('h3', { text: `🏅 Mes badges : ${MAP.name}` }), badges);
    inspectVehicle(index);
  }
  /* Changement instantané : bruit de démarrage, mise à jour de la carte et de la route, sauvegarde. */
  function selectVehicle(id) {
    if (garageLocked() || (!creative && !VEHICLES.some(v=>v.id===id && v.unlock<=S.stars))) { Sound.soft(); return; }
    if (S.vehicle === id) { Sound.horn(); return; }
    S.vehicle = id;
    save();
    Sound.vehicle(VEHICLES.find((v) => v.id === id));
    refreshVehicleViews();
    renderGarage();
    const card = document.querySelector(`.veh-card[data-vehicle="${id}"]`);
    if (card) card.focus();
  }
  function refreshTopVehicle() {
    const v = currentScreen === 'welcome' ? garageVehicle() : currentVehicle();
    $('gb-car').innerHTML = vehicleSide(v);
    $('gb-brand').textContent = v.brand;
    probeVehImg(v);
    probePhoto(v); // précharge l'illustration du cockpit (pas de flash du dessin au début du trajet)
    $('btn-garage').setAttribute('aria-label', mountKind() === 'car' ? `Changer de voiture, garage. Au volant : ${v.name} ${v.brand}` : `Garage. Tu voyages : ${v.name}`);
  }
  function refreshVehicleViews() {
    refreshTopVehicle();
    if (currentScreen === 'home') {
      const svg = document.querySelector('#map svg.map');
      renderMap(svg && {
        frame: svg.getAttribute('viewBox'),
        city: document.querySelector('#map-panel .atlas-select')?.value
      });
    }
    if (currentScreen === 'welcome') return;
    if (currentScreen === 'game' && S.leg) {
      document.querySelectorAll('.pk-spot .pk-car, .pk-car[data-own]').forEach(node => {
        node.innerHTML = vehicleTop(currentVehicle());
      });
      const car = document.querySelector('.player-car');
      if (car) car.innerHTML = vehicleTop(currentVehicle());
      const sv = document.querySelector('.sb-veh');
      if (sv) sv.innerHTML = vehicleSide(currentVehicle());
      rebuildCockpit();
      stationKeys?.reEquip();
      if (cur?.refill) return;
      const mini = $('leg-map');
      if (mini) renderJourneyMap(mini);
      document.querySelectorAll('.park-car, .cell.parked').forEach((el) => { el.innerHTML = vehicleTop(currentVehicle()); });
    }
  }

  /* ================= Code de sauvegarde portable =================
   * Format actuel (v4), 6 caractères en base 32 (30 bits) : étoiles (≤ 1023, elles donnent le chapitre débloqué
   * du Mode Histoire), véhicule du garage (16) et position dans l'aventure sur la carte de ce chapitre (≤ 37 lieux),
   * empaquetés en base mixte, puis une somme de contrôle (1 771 valeurs : une faute de frappe est presque toujours
   * détectée) et un brassage réversible des bits.
   * Anciens formats toujours lisibles (CITIES et VEHICLES ne font que s'allonger, jamais réordonnés) :
   *  - 12 caractères (v3) : 37 villes d'Europe + étoiles + véhicule + contrôle 8 bits ;
   *  - 9 caractères (v2) : 26 villes + étoiles + véhicule sur 3 bits + contrôle 5 bits ;
   *  - 6 caractères (v1) : 12 villes + étoiles + véhicule sur 3 bits + contrôle 4 bits (essayé après le v4). */
  const CODE_ALPHABET = '23456789ABCDEFGHJKLMNPQRSTUVWXYZ'; // sans 0/O ni 1/I/L ambigus
  const CODE_MASK = 0x2a5f3c1;
  const CODE_MASK2 = 0x5a3c96e1b7n; // 40 bits
  const CODE_MASK3 = 0xb3a5c96e1d27fn; // 52 bits
  const CODE_CITY_BITS = 37;
  const V4_POS = 37, V4_VEH = 16, V4_STARS = 1024;
  const V4_DATA = V4_POS * V4_VEH * V4_STARS; // 606 208 combinaisons
  const V4_CHK = Math.floor(2 ** 30 / V4_DATA); // 1 771
  const V4_MOD = 1n << 30n, V4_A = 0x2c9277b5n, V4_B = 0x1f3d5a7n;
  const V4_AINV = (() => { let x = V4_A; for (let i = 0; i < 6; i++) x = (x * (2n - V4_A * x)) % V4_MOD; return ((x % V4_MOD) + V4_MOD) % V4_MOD; })();
  function codeChecksum(data) {
    let c = 7;
    for (let i = 0; i < 7; i++) c = (c * 5 + ((data >>> (4 * i)) & 15)) & 15;
    return c;
  }
  function codeChecksum2(data) {
    let c = 11;
    for (let i = 0n; i < 8n; i++) c = (c * 7 + Number((data >> (5n * i)) & 31n) + 3) % 31;
    return c;
  }
  function codeChecksum3(data) {
    let c = 91;
    for (let i = 0n; i < 13n; i++) c = (c * 31 + Number((data >> (4n * i)) & 15n) + 7) % 251;
    return c;
  }
  function codeChecksum4(n) {
    let x = (n ^ 0x5bd1e995) >>> 0;
    x = Math.imul(x ^ (x >>> 15), 0x2c1b3c6d) >>> 0;
    x = Math.imul(x ^ (x >>> 12), 0x297a2d39) >>> 0;
    return ((x ^ (x >>> 15)) >>> 0) % V4_CHK;
  }
  const toBase32 = (value, len) => { let out = ''; for (let i = 0; i < len; i++) { out = CODE_ALPHABET[Number(value & 31n)] + out; value >>= 5n; } return out; };
  /* Position dans l'aventure : sur la carte du plus haut chapitre débloqué (départ du chapitre par défaut). */
  function storyPosition(stars) {
    const ch = CHAPTERS[chapterFor(stars)], M = MAPS[ch.map];
    const w = S.worlds.story[ch.map];
    let pos = M.cities.findIndex((c) => c.id === w.current);
    if (pos < 0 || (ch.zone && M.cities[pos].zone !== ch.zone)) pos = M.cities.findIndex((c) => c.id === ch.start);
    // Le code n'a que 37 places par carte : une ville ajoutée après (Luxembourg, 38ᵉ d'Europe) est notée par sa voisine.
    if (pos >= V4_POS) {
      const near = M.neighbors(M.cities[pos].id).map((n) => M.cities.indexOf(n.city)).find((i) => i >= 0 && i < V4_POS);
      pos = near !== undefined ? near : M.cities.findIndex((c) => c.id === ch.start);
    }
    return pos;
  }
  function exportCode() {
    const stars = Math.min(V4_STARS - 1, S.stars);
    const veh = Math.max(0, VEHICLES.findIndex((v) => v.id === S.vehicle));
    const n = storyPosition(stars) + V4_POS * (veh + V4_VEH * stars);
    const value = BigInt(n * V4_CHK + codeChecksum4(n));
    return toBase32((value * V4_A + V4_B) % V4_MOD, 6);
  }
  const formatCode = (code) => code.match(/.{1,3}/g).join('-');
  function decodeV4(value) {
    const raw = Number((((value - V4_B) % V4_MOD + V4_MOD) % V4_MOD * V4_AINV) % V4_MOD);
    const n = Math.floor(raw / V4_CHK);
    if (n >= V4_DATA || codeChecksum4(n) !== raw % V4_CHK) return null;
    const pos = n % V4_POS, veh = Math.floor(n / V4_POS) % V4_VEH, stars = Math.floor(n / (V4_POS * V4_VEH));
    const chapter = chapterFor(stars), ch = CHAPTERS[chapter], M = MAPS[ch.map];
    const city = M.cities[pos];
    if (!city || (ch.zone && city.zone !== ch.zone)) return null;
    const v = VEHICLES[veh];
    return { format: 'v4', stars, chapter, map: ch.map, city: city.id, cityName: city.name, visited: [], vehicle: v && v.unlock <= stars ? v.id : 'citadine', legacy: false };
  }
  function decodeCode(raw) {
    const txt = String(raw || '').toUpperCase().replace(/[^0-9A-Z]/g, '');
    if (![6, 9, 12].includes(txt.length)) return null;
    let value = 0n;
    for (const ch of txt) {
      const k = CODE_ALPHABET.indexOf(ch);
      if (k < 0) return null;
      value = value * 32n + BigInt(k);
    }
    if (txt.length === 6) { const d4 = decodeV4(value); if (d4) return d4; }
    // Un ancien code v1 n'a qu'un petit contrôle (1 chance sur 16) : s'il est à une faute de frappe d'un code
    // récent valide, on prévient l'adulte au lieu de le charger sans rien dire.
    const nearV4 = () => {
      for (let i = 0; i < 6; i++) {
        for (const ch of CODE_ALPHABET) {
          if (ch === txt[i]) continue;
          let v = 0n;
          for (const c of txt.slice(0, i) + ch + txt.slice(i + 1)) v = v * 32n + BigInt(CODE_ALPHABET.indexOf(c));
          if (decodeV4(v)) return true;
        }
      }
      return false;
    };
    let visitedBits, stars, vehIdx, nCities;
    if (txt.length === 6) { // v1 : carte à 12 villes
      const v = Number(value);
      const data = ((v >>> 4) ^ CODE_MASK) >>> 0;
      if (data >>> 26 || codeChecksum(data) !== (v & 15)) return null;
      visitedBits = BigInt(data & 4095); stars = (data >>> 12) & 2047; vehIdx = (data >>> 23) & 7; nCities = 12;
      // Vraisemblance : véhicule débloqué avec les seuils de l'époque, au moins 5 étoiles par ville atteinte.
      let n = 0; for (let i = 0; i < 12; i++) if ((data >>> i) & 1) n++;
      if ([0, 4, 8, 12, 18, 25, 32, 40][vehIdx] > stars || stars < 5 * (n - 1)) return null;
    } else if (txt.length === 9) { // v2 : carte à 26 villes
      const data = (value >> 5n) ^ CODE_MASK2;
      if (data >> 40n || codeChecksum2(data) !== Number(value & 31n)) return null;
      visitedBits = data & ((1n << 26n) - 1n); stars = Number((data >> 26n) & 2047n); vehIdx = Number((data >> 37n) & 7n); nCities = 26;
    } else { // v3
      const data = (value >> 8n) ^ CODE_MASK3;
      if (data >> 52n || codeChecksum3(data) !== Number(value & 255n)) return null;
      visitedBits = data & ((1n << 37n) - 1n); stars = Number((data >> 37n) & 2047n); vehIdx = Number((data >> 48n) & 15n); nCities = CODE_CITY_BITS;
    }
    const EU_CITIES = MAPS.europe.cities;
    const visited = EU_CITIES.slice(0, nCities).filter((c, i) => (visitedBits >> BigInt(i)) & 1n).map((c) => c.id);
    const veh = VEHICLES[vehIdx];
    return { format: 'v' + (txt.length / 3 - 1), visited, stars, vehicle: veh && veh.unlock <= stars ? veh.id : 'citadine', legacy: true, doubt: txt.length === 6 && nearV4() };
  }
  /* Le code remplace la progression de cet appareil (les statistiques du Mentor et le son sont gardés). */
  function applyCode(d) {
    endLegView();
    S.stars = d.stars;
    S.vehicle = d.vehicle;
    S.seenVehicles = VEHICLES.filter((v) => v.unlock <= d.stars).map((v) => v.id);
    S.worlds = { story: emptyWorlds(), free: emptyWorlds() };
    S.chapter = chapterFor(d.stars);
    if (d.format === 'v4') {
      S.storyStarted = true;
      S.storyCh = d.chapter;
      const w = S.worlds.story[d.map];
      w.current = d.city; w.visited = [d.city]; w.badges = [d.city];
      S.mode = 'story';
    } else {
      // Anciens codes : la progression était sur la carte d'Europe (Mode Libre).
      const w = S.worlds.free.europe;
      w.visited = d.visited.slice(); w.badges = d.visited.slice(); w.allDone = d.visited.length === MAPS.europe.cities.length;
      S.storyStarted = false; S.storyCh = 1;
      S.mode = 'free'; S.freeMap = 'europe';
    }
    useMap(mapId());
    save();
    updateStars(true);
    refreshTopVehicle();
  }
  function saveCodeSection() {
    const code = exportCode();
    const shown = formatCode(code);
    const copyMsg = h('span', { class: 'code-msg', 'aria-live': 'polite' });
    const input = h('input', { type: 'text', id: 'code-input', maxlength: '16', autocomplete: 'off', spellcheck: 'false', 'aria-label': 'Code de sauvegarde à importer', placeholder: 'ABC-DEF' });
    const msg = h('div', { class: 'code-msg', id: 'code-msg', 'aria-live': 'polite' });
    const check = () => {
      msg.innerHTML = '';
      const d = decodeCode(input.value);
      if (!d) { msg.append(h('p', { class: 'mentor-err', text: 'Code incorrect. Vérifie les 6 caractères.' })); return; }
      const veh = VEHICLES.find((v) => v.id === d.vehicle);
      const what = d.format === 'v4'
        ? `${d.stars} ★, chapitre ${d.chapter} (${CHAPTERS[d.chapter].title}), position : ${d.cityName}, ${veh.name} ${veh.brand}`
        : `${d.stars} ★, ${d.visited.length} ville(s) d’Europe visitée(s), ${veh.name} ${veh.brand} (ancien code, toujours valable)`;
      if (d.doubt) msg.append(h('p', { class: 'mentor-err', text: 'Attention : ce code ressemble à un code récent avec une faute de frappe. Vérifie les 6 caractères avant de le charger.' }));
      msg.append(h('p', { text: `Ce code contient : ${what}. Il remplace la progression de cet appareil.` }),
        h('button', { type: 'button', class: 'ctrl go', id: 'code-apply', text: d.doubt ? 'Charger quand même cet ancien code' : 'Charger ce code', onclick: () => {
          applyCode(d); closeMentor(); renderWelcome();
        } }));
    };
    input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
    return h('details', { class: 'save-code' },
      h('summary', { text: 'Exporter / Importer un code de sauvegarde' }),
      h('p', { class: 'mentor-info', text: 'Transfère étoiles, chapitre et position du Mode Histoire et véhicule vers un autre appareil (6 caractères).' }),
      h('div', { class: 'code-export' }, h('span', { class: 'code-box', id: 'code-export', text: shown }),
        h('button', { type: 'button', class: 'link-btn small', text: 'Copier', onclick: () => {
          try {
            navigator.clipboard.writeText(code).then(() => { copyMsg.textContent = 'Copié !'; }, () => { copyMsg.textContent = 'Recopie le code à la main.'; });
          } catch (e) { copyMsg.textContent = 'Recopie le code à la main.'; }
        } }), copyMsg),
      h('div', { class: 'gate' }, input, h('button', { type: 'button', class: 'ctrl', id: 'code-check', text: 'Vérifier', onclick: check })),
      msg);
  }

  /* ================= Mode Mentor (adulte) ================= */
  let mentorOpen = false;
  let mentorUnlocked = false;
  // Le clavier mobile peut réduire la zone visible sans modifier la page.
  function fitMentor() {
    const viewport = window.visualViewport;
    if (!viewport) return;
    const style = $('mentor').style;
    style.setProperty('--mentor-top', viewport.offsetTop + 'px');
    style.setProperty('--mentor-height', viewport.height + 'px');
  }
  function openMentor() {
    ERM.Travel?.pause();
    mentorOpen = true;
    fitMentor();
    window.visualViewport?.addEventListener('resize', fitMentor);
    window.visualViewport?.addEventListener('scroll', fitMentor);
    $('mentor').hidden = false;
    renderMentor();
  }
  function closeMentor() {
    mentorOpen = false;
    window.visualViewport?.removeEventListener('resize', fitMentor);
    window.visualViewport?.removeEventListener('scroll', fitMentor);
    $('mentor').hidden = true;
    resumeLegView();
  }
  function renderMentor() {
    const body = $('mentor-body');
    body.innerHTML = '';
    if (!mentorUnlocked) {
      const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
      const input = h('input', { type: 'number', inputmode: 'numeric', id: 'mentor-gate', 'aria-label': 'Réponse', 'aria-describedby': 'mentor-instruction' });
      const err = h('p', { class: 'mentor-err', role: 'alert' });
      const check = () => {
        if (Number(input.value) === a * b) { mentorUnlocked = true; renderMentor(); }
        else { err.textContent = 'Réponse incorrecte.'; input.value = ''; input.focus(); }
      };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
      body.append(h('p', { id: 'mentor-instruction', text: `Accès adulte. Combien font ${a} × ${b} ?` }),
        h('div', { class: 'gate' }, input, h('button', { type: 'button', class: 'ctrl go', text: 'Entrer', onclick: check })), err);
      setTimeout(() => input.focus(), 50);
      return;
    }
    const list = h('div', { class: 'notion-list' });
    const opts = [[null, 'Tout mélanger (recommandé)']].concat(Object.entries(MathGen.NOTIONS));
    opts.forEach(([key, label]) => {
      const id = 'notion-' + (key || 'all');
      const games = MathGen.gamesFor(key).map((g) => ({ route: 'Route', station: 'Station', peage: 'Péage', parking: 'Parking' })[g]).join(', ');
      const radio = h('input', { type: 'radio', name: 'notion', id, checked: S.mentorNotion === key });
      radio.addEventListener('change', () => setNotion(key));
      list.append(h('label', { for: id, class: 'notion-item' }, radio, h('span', { text: label }), h('small', { text: games })));
    });
    const rows = Object.entries(MathGen.NOTIONS).map(([k, label]) => {
      const st = S.stats[k] || { ok: 0, ko: 0 };
      return h('tr', null, h('td', { text: label }), h('td', { text: st.ok }), h('td', { text: st.ko }));
    });
    const table = h('table', { class: 'stats' }, h('thead', null, h('tr', null, h('th', { text: 'Notion' }), h('th', { text: '✓' }), h('th', { text: 'Aides' }))), h('tbody', null, rows));
    body.append(
      skillsSection(),
      discSection(),
      followSection(),
      planSection(),
      h('h3', { text: 'Notion à travailler' }), list,
      bilanSection(),
      notesSection(),
      h('h3', { text: 'Suivi' }),
      h('p', { class: 'mentor-info', text: `${S.mode === 'story' ? `Mode Histoire, chapitre ${S.storyCh}` : 'Mode Libre'} · Carte : ${MAP.name} · Lieu : ${S.current ? cityById(S.current).name : '—'} · ${exploredText()} · Trajets : ${S.trips} · ${Math.round(S.km)} km · Étoiles : ${S.stars} · Chapitre débloqué : ${Math.max(S.chapter, chapterFor(S.stars))} / 4` }),
      table,
      h('button', { type: 'button', class: 'danger-btn', text: 'Effacer toute la progression', onclick: (e) => {
        // Confirmation en deux clics (window.confirm est bloqué dans certains cadres).
        const btn = e.currentTarget;
        if (!btn.dataset.armed) {
          btn.dataset.armed = '1';
          btn.textContent = skillsStatus === 'future'
            ? 'Sûr ? Cela efface aussi une progression de calcul d’une version plus récente. Cliquer encore pour tout effacer'
            : 'Sûr ? Cliquer encore pour tout effacer';
          return;
        }
        const muted = Sound.isMuted();
        sessionReset();
        endLegView();
        S = bindWorld(defaults()); skillsStatus = 'absent'; useMap(mapId()); save(); Sound.setMuted(muted); updateStars(); refreshTopVehicle(); closeMentor(); renderWelcome();
      } }),
      saveCodeSection());
  }
  /* 🧭 Progression pédagogique (Mentor) : vue par parcours, déblocage, retour, remise à zéro, parcours imposé, détente, tables, suggestions.
   * Aucune action automatique : tout changement est décidé ici par l'adulte, en deux touchers, et noté dans le journal. */
  const TRACK_TITLE = { add: 'Additions', sub: 'Soustractions', prob: 'Problèmes (compréhension)' };
  /* Semaine en un coup d'œil : par jour, réussites du premier coup / questions terminées, par compétence. */
  function weekTable(sk) {
    const cols = [['add', 'Additions'], ['sub', 'Soustr.'], ['comp', 'Problèmes'], ['cadd', 'Calc. +'], ['csub', 'Calc. −']];
    const days = Progress.weekSummary(sk);
    const tbl = h('table', { class: 'week-table' },
      h('thead', null, h('tr', null, h('th', { text: 'Jour' }), cols.map((c) => h('th', { text: c[1] })))),
      h('tbody', null, days.map((d) => h('tr', { class: d.played ? '' : 'off' },
        h('th', { text: d.date.slice(8) + '/' + d.date.slice(5, 7) }),
        cols.map((c) => { const v = d.cats[c[0]], n = v.F + v.H; return h('td', { class: n ? (v.F === n ? 'good' : v.F * 2 < n ? 'warn' : '') : 'none', text: n ? `${v.F}/${n}` : '–' }); })))));
    return h('div', { class: 'week-box' }, h('h4', { text: '7 derniers jours' }), h('div', { class: 'week-scroll' }, tbl),
      h('p', { class: 'skill-info', text: 'Réussites du premier coup / questions terminées.' }));
  }
  function topErrorsBlock(sk) {
    const top = Progress.topErrors(sk, null, 3);
    return h('div', { class: 'week-box' }, h('h4', { text: 'Erreurs les plus fréquentes (30 jours)' }),
      top.length ? h('ul', { class: 'skill-sug' }, top.map((x) => h('li', { text: `${x.where} : ${x.label}, ${x.n} fois (hypothèse)` }))) : h('p', { class: 'skill-info', text: 'Pas d’erreur récurrente repérée.' }));
  }
  function skillsSection() {
    const box = h('div', { class: 'skills-box' }, h('h3', { text: '🧭 Progression en calcul' }));
    const sk = skillsNow();
    if (!sk) {
      box.append(h('p', { class: 'mentor-info', text: 'La progression de calcul de cet appareil a été enregistrée par une version plus récente du jeu : elle est conservée telle quelle mais pas utilisée (les exercices d’origine sont proposés).' }));
      return box;
    }
    const redo = () => { save(); const y = $('mentor-body').scrollTop; renderMentor(); $('mentor-body').scrollTop = y; };
    /* Bouton en deux temps : le premier toucher demande confirmation. */
    const act = (label, sure, fn, cls) => h('button', { type: 'button', class: 'skill-btn ' + (cls || ''), text: label, onclick: (e) => {
      const b = e.currentTarget;
      if (!b.dataset.armed) { b.dataset.armed = '1'; b.textContent = sure; setTimeout(() => { if (b.isConnected) { delete b.dataset.armed; b.textContent = label; } }, 4000); return; }
      fn(); redo();
    } });
    const steps = (labels, t, calc, key) => h('div', { class: 'skill-steps' }, labels.map((lab, i) => {
      const ok = t.ok[i], cur = i === t.pos;
      const mark = ok === 1 ? '✓' : ok === 2 ? '⏩' : cur ? '●' : '';
      const conf = !calc && ok === 1 && Progress.needsConfirm(sk, key, i);
      return h('span', { class: 'skill-step' + (cur ? ' cur' : '') + (ok ? ' done' : ''), title: ok === 2 ? 'débloqué par l’adulte' : conf ? 'à confirmer' : '', text: `${lab} ${mark}` });
    }));
    const winText = (t, st) => {
      const F = t.win.filter((x) => x === 'F').length, H = t.win.length - F, ab = st.ab;
      return `${F} réussites seules sur ${t.win.length} (il en faut 8 sur 10)` + (H ? ` · ${H} avec aide ou matériel` : '') + (st.m ? ` · matériel utilisé ${st.m} fois` : '') + (ab ? ` · ${ab} abandon${ab > 1 ? 's' : ''}` : '');
    };
    Progress.TRACKS.forEach((k) => {
      const t = sk.tracks[k], labs = Progress.LABELS[k];
      const row = h('div', { class: 'skill-row' + (sk.focus === k ? ' focus' : '') },
        h('b', { text: `${TRACK_TITLE[k]} : étape ${labs[t.pos]}` }), steps(labs, t, false, k),
        h('p', { class: 'skill-info', text: winText(t, t.stat[t.pos]) + (labs.some((_, i) => Progress.needsConfirm(sk, k, i)) ? ' · à confirmer (beaucoup d’abandons)' : '') }),
        h('div', { class: 'skill-actions' },
          t.pos < 5 ? act('Débloquer la suite', 'Sûr ? Toucher encore', () => Progress.unlock(sk, k, t.pos + 1)) : null,
          t.pos > 0 ? act('Revenir en arrière', 'Sûr ? Toucher encore', () => Progress.revert(sk, k, t.pos - 1)) : null,
          act(sk.focus === k ? 'Arrêter de se concentrer' : 'Se concentrer ici', 'Sûr ? Toucher encore', () => Progress.setFocus(sk, sk.focus === k ? null : k)),
          act('Remettre à zéro', 'Sûr ? Tout effacer pour ce parcours', () => Progress.resetTrack(sk, k), 'danger')));
      box.append(row);
      if (k === 'prob') ['add', 'sub'].forEach((op) => {
        const c = t.calc[op];
        box.append(h('div', { class: 'skill-row sub' },
          h('b', { text: `Calcul dans les problèmes, ${op === 'add' ? 'additions' : 'soustractions'} : palier ${Progress.LABELS.calc[c.pos]}` }), steps(Progress.LABELS.calc, c, true),
          h('p', { class: 'skill-info', text: winText(c, c.stat[c.pos]) }),
          h('div', { class: 'skill-actions' },
            c.pos < 2 ? act('Débloquer la suite', 'Sûr ? Toucher encore', () => Progress.unlockCalc(sk, op, c.pos + 1)) : null,
            c.pos > 0 ? act('Revenir en arrière', 'Sûr ? Toucher encore', () => Progress.revertCalc(sk, op, c.pos - 1)) : null)));
      });
    });
    box.append(weekTable(sk), topErrorsBlock(sk));
    if (Progress.isComplete(sk)) box.append(h('p', { class: 'skill-done', text: '🏆 Résolution complète de problèmes maîtrisée.' }));
    // Réglages
    const tablesLabels = ['Désactivées', '×2 et ×5 (petits nombres)', '×2 à ×5'];
    const opts = h('div', { class: 'skill-opts' },
      h('label', { class: 'notion-item' }, h('input', { type: 'checkbox', id: 'skill-detente', checked: sk.detente, onchange: (e) => { Progress.setDetente(sk, e.target.checked); save(); } }), h('span', { text: 'Questions de détente (heure, repérage, comparer, doubles…)' })),
      h('p', { class: 'skill-info', text: 'Multiplications (tables) : facultatives, jamais comptées dans la maîtrise.' }),
      h('div', { class: 'skill-actions' }, tablesLabels.map((lab, i) => h('button', { type: 'button', class: 'skill-btn' + (sk.options.tables === i ? ' sel' : ''), 'aria-pressed': sk.options.tables === i ? 'true' : 'false', text: lab, onclick: () => { Progress.setTables(sk, i); redo(); } }))));
    box.append(opts);
    // Suggestions (jamais appliquées seules)
    const sug = Progress.suggestions(sk);
    box.append(h('h4', { text: 'Suggestions' }), sug.length ? h('ul', { class: 'skill-sug' }, sug.map((x) => h('li', { text: x.text }))) : h('p', { class: 'skill-info', text: 'Rien à signaler pour le moment.' }));
    if (sk.log.length) box.append(h('details', { class: 'skill-log' }, h('summary', { text: 'Dernières décisions' }), h('ul', null, sk.log.slice(-8).reverse().map((e) => h('li', { text: `${e.d} · ${e.t} : ${e.from} → ${e.to}` })))));
    return box;
  }
  /* 🌱 Séance de découverte (facultative) : 16 exercices du plus accessible au plus exigeant, sans aucun changement automatique de niveau. */
  function discSection() {
    const sk = skillsNow();
    const box = h('section', { class: 'plan-box disc-box', id: 'disc-box' }, h('h3', { text: '🌱 Séance de découverte (facultatif)' }));
    if (!sk) { box.append(h('p', { class: 'mentor-info', text: 'Indisponible : progression d’une version plus récente.' })); return box; }
    const redo = () => { save(); const y = $('mentor-body').scrollTop; renderMentor(); $('mentor-body').scrollTop = y; };
    const total = Progress.DISC_SCRIPT.length, d = S.disc;
    if (S.plan && S.plan.disc && d && !d.done) {
      box.append(h('p', { class: 'mentor-info', id: 'disc-state', text: `Découverte en cours : ${d.log.length} exercice${d.log.length > 1 ? 's' : ''} sur ${total} (environ 15 à 20 minutes, sans chronomètre pour l’enfant).` }),
        h('p', { class: 'skill-info', text: 'Aucune étape ni fenêtre de maîtrise n’est modifiée pendant la découverte.' }),
        h('button', { type: 'button', class: 'skill-btn', id: 'disc-stop', text: 'Arrêter la découverte', onclick: () => { S.plan = null; S.disc = null; redo(); } }));
      return box;
    }
    if (d && d.done) {
      const sm = Progress.discSummary(d), names = { add: 'Additions', sub: 'Soustractions', prob: 'Problèmes' };
      box.append(h('p', { class: 'mentor-info', text: `Découverte terminée le ${d.at.slice(8)}/${d.at.slice(5, 7)}. Résultats par étape (réussites seul / exercices) :` }));
      const list = h('ul', { class: 'bilan-list', id: 'disc-rows' });
      Progress.TRACKS.forEach((k) => {
        const t = sk.tracks[k], rows = sm.rows[k].map((r) => `${Progress.LABELS[k][r.pos]} : ${r.f}/${r.n}${r.m ? ` (matériel ${r.m})` : ''}`).join(' · ') || 'pas testé';
        const st = sm.start[k], lab = Progress.LABELS[k][st];
        const li = h('li', { class: 'bilan-row' }, h('b', { text: names[k] + ' : ' }), h('span', { text: rows }));
        li.append(h('p', { class: 'skill-info', text: `Départ suggéré : étape ${lab}${st > t.pos ? '' : st === t.pos ? ' (c’est déjà l’étape en cours)' : ' (l’enfant est déjà plus loin)'}.` }));
        if (st > t.pos) {
          const b = h('button', { type: 'button', class: 'skill-btn', 'data-track': k, text: `Commencer à l’étape ${lab}`, onclick: (e) => {
            const x = e.currentTarget;
            if (!x.dataset.armed) { x.dataset.armed = '1'; x.textContent = 'Sûr ? Toucher encore'; setTimeout(() => { if (x.isConnected) { delete x.dataset.armed; x.textContent = `Commencer à l’étape ${lab}`; } }, 4000); return; }
            Progress.unlock(sk, k, st); redo();
          } });
          li.append(b);
        }
        list.append(li);
      });
      box.append(list, h('p', { class: 'skill-info', text: 'Lecture indicative : 16 réponses ne suffisent pas à décider. Rien n’est appliqué sans ton accord ; la progression normale (8 réussites sur 10) reste la référence.' }),
        S.plan && S.plan.disc ? h('button', { type: 'button', class: 'skill-btn', id: 'disc-end', text: 'Terminer la découverte (garder le résultat)', onclick: () => { S.plan = null; redo(); } }) : null,
        h('button', { type: 'button', class: 'skill-btn', id: 'disc-redo', text: 'Effacer ce résultat', onclick: () => { S.disc = null; if (S.plan && S.plan.disc) S.plan = null; redo(); } }));
      return box;
    }
    box.append(h('p', { class: 'skill-info', text: 'Pour une première séance : 16 exercices (additions, soustractions, petits problèmes), en commençant très facilement. L’enfant peut s’arrêter quand il veut. Rien ne change dans ses niveaux ; tu lis le bilan ensuite.' }),
      h('button', { type: 'button', class: 'skill-btn go', id: 'disc-go', text: 'Lancer la découverte (15 à 20 min)', onclick: () => {
        S.disc = Progress.newDisc();
        S.plan = Progress.cleanPlan({ minutes: 20, skills: ['add', 'sub', 'prob'], disc: true, done: 0, at: Progress.todayStr() });
        sessionReset(); redo();
      } }));
    return box;
  }
  /* 🗓️ Préparer une séance : durée indicative (jamais de chronomètre pour l'enfant) et compétences à travailler. */
  const PLAN_LABELS = { add: 'Additions', sub: 'Soustractions', prob: 'Problèmes', detente: 'Détente' };
  const PLAN_OBJ_L = { decouvrir: 'Découvrir (matériel en avant)', consolider: 'S’entraîner', revoir: 'Revoir (plus de rappels)' };
  const PLAN_TYPE_L = { calcul: 'Calculs directs', trous: 'Calculs à trous', manquant: 'Nombre manquant', decomp: 'Décomposition', comparer: 'Comparer des quantités', droite: 'Droite numérique', voyage: 'Problèmes du voyage', probleme: 'Problèmes (parcours)' };
  const PLAN_GAME_L = { route: 'Route', station: 'Station-service', peage: 'Péage', parking: 'Parking' };
  /* Suivi dans le temps (lecture seule) : jours joués, réussites seules / accompagnées, difficultés récurrentes par famille, séance conseillée.
   * La séance conseillée n'est lancée que par l'adulte et ne change aucun palier. */
  function followSection() {
    const sk = skillsNow();
    const box = h('section', { class: 'follow-box', id: 'follow-box' }, h('h3', { text: '📈 Suivi dans le temps' }));
    if (!sk) { box.append(h('p', { class: 'mentor-info', text: 'Indisponible : progression d’une version plus récente.' })); return box; }
    const days = Progress.timeline(sk);
    if (!days.length) box.append(h('p', { class: 'skill-info', text: 'Pas encore de séance enregistrée sur les 30 derniers jours.' }));
    else {
      const max = Math.max(...days.map((d) => d.F + d.H + d.ab), 1), W = 300, H = 90, bw = Math.min(24, Math.floor(W / days.length) - 2);
      let svg = `<svg class="follow-chart" viewBox="0 0 ${W} ${H + 16}" role="img" aria-label="Réussites seules et accompagnées, par jour joué">`;
      days.forEach((d, i) => {
        const x = i * (bw + 2), hf = Math.round(H * d.F / max), hh = Math.round(H * d.H / max), ha = Math.round(H * d.ab / max);
        svg += `<rect x="${x}" y="${H - hf}" width="${bw}" height="${hf}" fill="#2fb37c"><title>${d.date} : ${d.F} seul</title></rect>`;
        svg += `<rect x="${x}" y="${H - hf - hh}" width="${bw}" height="${hh}" fill="#f2a33a"><title>${d.date} : ${d.H} avec aide</title></rect>`;
        if (ha) svg += `<rect x="${x}" y="${H - hf - hh - ha}" width="${bw}" height="${ha}" fill="#b9c0cc"><title>${d.date} : ${d.ab} laissés</title></rect>`;
      });
      svg += `<text x="0" y="${H + 13}" font-size="10" fill="#556">${days[0].date.slice(5)}</text><text x="${W}" y="${H + 13}" font-size="10" fill="#556" text-anchor="end">${days[days.length - 1].date.slice(5)}</text></svg>`;
      box.append(h('div', { html: svg }), h('p', { class: 'follow-legend' }, h('span', { class: 'lg lg-f', text: 'seul du premier coup' }), h('span', { class: 'lg lg-h', text: 'avec aide' }), h('span', { class: 'lg lg-a', text: 'laissé en route' })));
    }
    const au = Progress.autonomy(sk);
    const rows = Progress.TRACKS.map((t) => { const v = au[t]; return h('tr', null, h('td', { text: PLAN_LABELS[t] }), h('td', { text: v.n }), h('td', { text: v.f }), h('td', { text: v.h }), h('td', { text: v.m })); });
    box.append(h('table', { class: 'stats', id: 'follow-autonomy' }, h('thead', null, h('tr', null, h('th', { text: 'Parcours' }), h('th', { text: 'Questions' }), h('th', { text: 'Seul' }), h('th', { text: 'Avec aide' }), h('th', { text: 'Avec matériel' }))), h('tbody', null, rows)));
    const fams = Progress.errorFamilies(sk);
    box.append(h('h4', { text: 'Difficultés récurrentes (30 jours, hypothèses)' }));
    box.append(fams.length ? h('ul', { class: 'follow-fams', id: 'follow-fams' }, ...fams.map((f) => h('li', { text: `Peut-être : ${f.name} — ${f.top.join(', ')} (${f.n} fois, ${f.trend}).` })))
      : h('p', { class: 'skill-info', text: 'Aucune erreur répétée : rien à signaler.' }));
    const plan = Progress.cleanPlan(S.plan), np = Progress.nextPlan(sk);
    box.append(h('h4', { text: 'Prochaine séance conseillée' }), h('ul', { class: 'follow-why' }, ...np.why.map((t) => h('li', { text: t }))));
    if (!(plan && (plan.disc || plan.done <= plan.target * 3))) {
      box.append(h('button', { type: 'button', class: 'skill-btn go', id: 'follow-plan', text: 'Préparer cette séance (15 min)', onclick: () => {
        S.plan = Progress.cleanPlan({ minutes: 15, skills: np.skills, types: np.types, obj: np.obj, done: 0, at: Progress.todayStr() });
        sessionReset(); save(); renderMentor();
      } }), h('p', { class: 'skill-info', text: 'Le conseil ne change aucun niveau : il prépare seulement les exercices proposés. Vous pouvez l’ajuster ci-dessous.' }));
    }
    return box;
  }
  function planSection() {
    const sk = skillsNow();
    const box = h('section', { class: 'plan-box', id: 'plan-box' }, h('h3', { text: '🗓️ Préparer une séance' }));
    if (!sk) { box.append(h('p', { class: 'mentor-info', text: 'Indisponible : progression d’une version plus récente.' })); return box; }
    const plan = Progress.cleanPlan(S.plan);
    if (plan && plan.disc) { box.append(h('p', { class: 'skill-info', text: 'Une séance de découverte est en cours ou à clore (voir « Séance de découverte » ci-dessus).' })); return box; }
    if (plan && plan.done <= plan.target * 3) {
      const pct = Math.min(100, Math.round(100 * plan.done / plan.target));
      box.append(h('p', { class: 'mentor-info', id: 'plan-state', text: `Séance en cours : ${plan.minutes} min environ · ${plan.skills.map((k) => PLAN_LABELS[k]).join(', ')}${plan.obj ? ' · ' + PLAN_OBJ_L[plan.obj].split(' (')[0] : ''}${plan.types ? ' · ' + plan.types.map((k) => PLAN_TYPE_L[k]).join(', ') : ''}${plan.games ? ' · ' + plan.games.map((k) => PLAN_GAME_L[k]).join(', ') : ''}` }),
        h('div', { class: 'plan-bar', role: 'progressbar', 'aria-valuemin': '0', 'aria-valuemax': String(plan.target), 'aria-valuenow': String(Math.min(plan.done, plan.target)) }, h('span', { style: `width:${pct}%` })),
        h('p', { class: 'skill-info', text: `${plan.done} exercice${plan.done > 1 ? 's' : ''} sur environ ${plan.target}. Durée indicative : l’enfant ne voit aucun chronomètre.` + (plan.done >= plan.target ? ' Objectif atteint 🎉' : '') }),
        h('button', { type: 'button', class: 'skill-btn', id: 'plan-stop', text: 'Terminer cette séance', onclick: () => { S.plan = null; save(); renderMentor(); } }));
      return box;
    }
    let minutes = 15, obj = 'consolider'; const picked = { add: true, sub: true, prob: true, detente: false };
    const types = {}, games = {};
    const typesBox = h('div', { class: 'plan-skills', id: 'plan-types' }), gamesBox = h('div', { class: 'plan-skills', id: 'plan-games' }), objBox = h('div', { class: 'skill-actions', id: 'plan-obj' });
    const durs = h('div', { class: 'skill-actions' }), skills = h('div', { class: 'plan-skills' });
    const paint = () => {
      durs.innerHTML = ''; skills.innerHTML = '';
      Progress.PLAN_MINUTES.forEach((m) => durs.append(h('button', { type: 'button', class: 'skill-btn' + (m === minutes ? ' sel' : ''), 'data-min': m, 'aria-pressed': String(m === minutes), text: `${m} min`, onclick: () => { minutes = m; paint(); } })));
      objBox.innerHTML = ''; typesBox.innerHTML = ''; gamesBox.innerHTML = '';
      Object.keys(PLAN_OBJ_L).forEach((k) => objBox.append(h('button', { type: 'button', class: 'skill-btn' + (k === obj ? ' sel' : ''), 'data-obj': k, 'aria-pressed': String(k === obj), text: PLAN_OBJ_L[k], onclick: () => { obj = k; paint(); } })));
      Progress.PLAN_TYPES.forEach((k) => typesBox.append(h('label', { class: 'notion-item' }, h('input', { type: 'checkbox', 'data-type': k, checked: !!types[k], onchange: (e) => { types[k] = e.target.checked; } }), h('span', { text: PLAN_TYPE_L[k] }))));
      Progress.PLAN_GAMES.forEach((k) => gamesBox.append(h('label', { class: 'notion-item' }, h('input', { type: 'checkbox', 'data-game': k, checked: !!games[k], onchange: (e) => { games[k] = e.target.checked; } }), h('span', { text: PLAN_GAME_L[k] }))));
      Progress.PLAN_SKILLS.forEach((k) => skills.append(h('label', { class: 'notion-item' }, h('input', { type: 'checkbox', 'data-skill': k, checked: picked[k], onchange: (e) => { picked[k] = e.target.checked; go.disabled = !Progress.PLAN_SKILLS.some((x) => picked[x]); } }), h('span', { text: PLAN_LABELS[k] }))));
    };
    const go = h('button', { type: 'button', class: 'skill-btn go', id: 'plan-go', text: 'Lancer la séance', onclick: () => {
      S.plan = Progress.cleanPlan({ minutes, skills: Progress.PLAN_SKILLS.filter((k) => picked[k]), types: Progress.PLAN_TYPES.filter((k) => types[k]), games: Progress.PLAN_GAMES.filter((k) => games[k]), obj, done: 0, at: Progress.todayStr() });
      sessionReset(); save(); renderMentor();
    } });
    paint();
    box.append(h('p', { class: 'skill-info', text: 'Choisis une durée indicative et les compétences à travailler : seules ces compétences seront proposées (la concentration imposée plus haut reste prioritaire).' }), durs, skills,
      h('h4', { text: 'Objectif' }), objBox,
      h('h4', { text: 'Types d’exercices (facultatif : aucun coché = tout)' }), typesBox,
      h('h4', { text: 'Mini-jeux privilégiés (facultatif : aucun coché = tous)' }), gamesBox, go);
    return box;
  }
  /* Détail de la séance : durée, exercices, autonomie, difficultés, compétences, suggestions. */
  function sessionDetail() {
    const sm = sessionSummary(), sk = skillsNow();
    const box = h('div', { class: 'session-detail', id: 'session-detail' });
    if (!sm.ex) { box.append(h('p', { class: 'mentor-info', text: 'Aucun exercice terminé pour le moment dans cette séance.' })); return box; }
    box.append(h('ul', { class: 'bilan-list' },
      h('li', { text: `Durée : environ ${sm.minutes} min (du premier au dernier exercice)` }),
      h('li', { text: `Exercices terminés : ${sm.ex}` }),
      h('li', { text: `Réussis seul (sans matériel) : ${sm.first} · avec manipulation : ${sm.manip} · avec aide ou erreurs : ${Math.max(0, sm.ex - sm.first - sm.manip)}${sm.guided ? ` (dont pas à pas guidé : ${sm.guided})` : ''}${sm.ab ? ` · laissés en route : ${sm.ab}` : ''}` }),
      h('li', { text: 'Compétences travaillées : ' + (Object.keys(sm.worked).map((k) => `${PLAN_LABELS[k]} (${sm.worked[k].first}/${sm.worked[k].done})`).join(', ') || '—') }),
      h('li', { text: 'Exercices variés : ' + (Object.keys(sm.fmts || {}).map((k) => `${Formats.KINDS[k] || k} (${sm.fmts[k].first}/${sm.fmts[k].done})`).join(', ') || '—') }),
      h('li', { text: 'Compétences validées : ' + (sm.validated.length ? sm.validated.join(' ; ') : 'aucune étape validée aujourd’hui') })));
    if (sk) { const rv = Progress.sessionReview(sk, sm); box.append(h('p', { class: 'skill-info', id: 'review-line', text: `Réussites : ${rv.strong.join(', ') || 'pas encore assez d’exercices pour conclure'}. À retravailler : ${rv.weak.join(', ') || 'rien de particulier'}.` })); }
    const errs = Object.keys(sm.errs).filter((k) => sm.errs[k] >= 2).sort((a, b) => sm.errs[b] - sm.errs[a]);
    box.append(h('p', { class: 'skill-info', text: errs.length ? 'Difficultés qui reviennent (hypothèses) : ' + errs.map((k) => `${ERR_FR(k)} (${sm.errs[k]} fois)`).join(' ; ') : 'Pas de difficulté récurrente repérée (il faut au moins 2 fois la même erreur).' }));
    if (sk) box.append(h('h4', { text: 'Pistes pour la prochaine séance' }), h('ul', { class: 'skill-sug' }, Progress.sessionAdvice(sk, sm).map((t) => h('li', { text: t }))));
    if (sk) { const off = Progress.offlineActivities(sk, sm); if (off.length) box.append(h('h4', { text: '🎲 À faire ensemble, hors du jeu' }), h('ul', { class: 'skill-sug', id: 'offgame-list' }, off.map((t) => h('li', { text: t })))); }
    return box;
  }
  const ERR_FR = (k) => (Progress.errLabel ? Progress.errLabel(k) : k);
  /* 📝 Observations du Mentor : notes libres après une séance, gardées sur l'appareil seulement (jamais dans le code de transfert ni dans `skills`). */
  function notesSection() {
    const box = h('section', { class: 'notes-box', id: 'notes-box' }, h('h3', { text: '📝 Observations du mentor' }),
      h('p', { class: 'skill-info', text: 'Après la séance, note ce que tu as remarqué (ce qui l’a aidé, ce qui l’a bloqué). Ces notes restent sur cet appareil : elles ne sont ni envoyées, ni dans le code de transfert.' }));
    const input = h('textarea', { id: 'note-text', rows: '3', maxlength: '500', 'aria-label': 'Observation du mentor', placeholder: 'Ex. : a compté sur ses doigts pour 8 + 5, a bien aimé la droite numérique.' });
    const list = h('ul', { class: 'notes-list', id: 'notes-list' });
    const paint = () => {
      list.innerHTML = '';
      S.notes.slice().reverse().forEach((n, i) => {
        const idx = S.notes.length - 1 - i;
        list.append(h('li', { class: 'note-item' }, h('b', { text: n.d ? `${n.d.slice(8)}/${n.d.slice(5, 7)} · ` : '' }), h('span', { text: n.t }),
          h('button', { type: 'button', class: 'link-btn small note-del', 'aria-label': 'Supprimer cette observation', text: 'Supprimer', onclick: () => { S.notes.splice(idx, 1); save(); paint(); } })));
      });
      if (!S.notes.length) list.append(h('li', { class: 'skill-info', text: 'Aucune observation pour le moment.' }));
    };
    box.append(input, h('button', { type: 'button', class: 'skill-btn', id: 'note-add', text: 'Ajouter l’observation', onclick: () => { if (Progress.addNote(S.notes, input.value)) { input.value = ''; save(); paint(); } } }), list);
    paint();
    return box;
  }
  /* 📊 Bilan de la séance : réussites au premier essai / questions menées à bout, par grande compétence. */
  function bilanSection() {
    const rows = SESSION_CATS.map(([key, label]) => {
      const r = session.cats[key];
      if (!r || !r.done) return h('li', { class: 'bilan-row none' }, h('span', { text: `${label} : ` }), h('span', { class: 'bilan-none', text: 'pas encore joué' }));
      const good = r.first === r.done;
      return h('li', { class: 'bilan-row ' + (good ? 'good' : 'warn') },
        h('span', { text: `${label} : ` }),
        h('b', { text: `${r.first} / ${r.done}` }),
        h('span', { text: good ? ' ✅' : ' ⚠️', 'aria-label': good ? 'tout du premier coup' : 'à retravailler' }),
        r.err ? h('small', { class: 'bilan-err', text: ` · ${r.err} erreur${r.err > 1 ? 's' : ''}` }) : null);
    });
    return h('section', { class: 'bilan', id: 'bilan' },
      h('h3', { text: '📊 Bilan de la séance' }),
      h('ul', { class: 'bilan-list' }, rows),
      sessionDetail(),
      h('p', { class: 'mentor-info', id: 'bilan-trips', text: `Trajets terminés sur la séance : ${session.trips}` }),
      h('p', { class: 'bilan-note', text: 'Réussites au premier essai sur questions terminées.' }),
      h('button', { type: 'button', class: 'link-btn small', id: 'bilan-reset', text: 'Remettre à zéro le bilan de séance', onclick: () => { sessionReset(); renderMentor(); const b = document.getElementById('bilan-reset'); if (b) b.focus(); } }));
  }
  function setNotion(key) {
    S.mentorNotion = key;
    // Si l'étape en cours n'est pas compatible, on change de mini-jeu sans perdre la progression.
    if (S.leg && !MathGen.gamesFor(key).includes(S.leg.game)) {
      S.leg.game = MathGen.gamesFor(key)[0];
      if (currentScreen === 'game' && !locked && !cur?.refill) nextQuestion();
    }
    save();
  }

  /* ================= Événements globaux ================= */
  function refreshMute() {
    const m = Sound.isMuted();
    $('btn-mute').textContent = m ? '🔇' : '🔊';
    $('btn-mute').setAttribute('aria-label', m ? 'Remettre le son' : 'Couper le son');
    $('btn-mute').setAttribute('aria-pressed', String(m));
  }

  // Le logo ramène à la carte en cours ; le bouton 🏠 ramène à l'écran d'accueil (changer de mode ou de carte).
  $('btn-home').addEventListener('click', () => { Sound.click(); if (currentScreen === 'welcome') enterStoryOrFree(); else renderMap(); });
  $('btn-welcome').addEventListener('click', () => { Sound.click(); closeArrival(); renderWelcome(); });
  function enterStoryOrFree() { if (S.mode === 'story') enterStory(); else enterFree(S.freeMap); }
  $('btn-garage').addEventListener('click', () => { Sound.click(); openGarage(); });
  $('garage-close').addEventListener('click', closeGarage);
  $('garage').addEventListener('click', (e) => { if (e.target.id === 'garage') closeGarage(); });
  $('btn-mute').addEventListener('click', () => { Sound.toggle(); refreshMute(); Sound.click(); });
  $('btn-mentor').addEventListener('click', openMentor);
  // Lecture vocale : le bouton disparaît proprement si le navigateur ne sait pas parler.
  if (!Sound.canSpeak()) $('btn-listen').hidden = true;
  else $('btn-listen').addEventListener('click', () => speakWith($('btn-listen'), questionSpeech()));
  $('mentor-close').addEventListener('click', closeMentor);
  $('mentor').addEventListener('click', (e) => { if (e.target.id === 'mentor') closeMentor(); });
  $('album').addEventListener('click', (e) => { if (e.target.id === 'album') closeAlbum(); });

  document.addEventListener('keydown', (e) => {
    if (mentorOpen) { if (e.key === 'Escape') closeMentor(); return; }
    if (garageOpen) { if (e.key === 'Escape') closeGarage(); return; }
    if (albumOpen) {
      if (e.key === 'Escape') closeAlbum();
      else if (albumIds.length && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); stepAlbum(e.key === 'ArrowLeft' ? -1 : 1); }
      return;
    }
    if (currentScreen === 'welcome' && e.key === 'Escape') $('menu-back')?.click();
    if (arrivalOpen) { if (e.key === 'Escape') closeArrival(); return; }
    if (e.target && e.target.tagName === 'INPUT' && e.target.classList.contains('guided-in')) return;   // saisie du pas à pas : ne pas écrire aussi dans le pavé
    if (currentScreen === 'game' && S.leg && numericKeys && cur && cur.kind && !locked) {
      const onBtn = e.target && e.target.tagName === 'BUTTON';
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); numericKeys.press(Number(e.key)); }
      else if (e.key === 'Backspace') { e.preventDefault(); numericKeys.back(); }
      else if (e.key === 'Enter' && !onBtn) { e.preventDefault(); numericKeys.submit(); }
      return;
    }
    if (currentScreen === 'game' && S.leg && (S.leg.game === 'station' || cur?.refill) && stationKeys && !locked) {
      const onBtn = e.target && e.target.tagName === 'BUTTON';
      if (e.key === '+' || e.key === '=' || e.key === 'ArrowUp' || e.key === 'ArrowRight') { e.preventDefault(); stationKeys.plus(); }
      else if (e.key === '-' || e.key === '−' || e.key === 'ArrowDown' || e.key === 'ArrowLeft') { e.preventDefault(); stationKeys.minus(); }
      else if ((e.key === 'Enter' || e.key === ' ') && !onBtn) { e.preventDefault(); stationKeys.validate(); }
      return;
    }
    if (currentScreen !== 'game' || !S.leg || S.leg.game !== 'route' || !routeKeys) return;
    const onButton = e.target && e.target.tagName === 'BUTTON';
    if (e.key === 'ArrowLeft') { e.preventDefault(); routeKeys.move(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); routeKeys.move(1); }
    else if (e.key === 'ArrowUp' || ((e.key === 'Enter' || e.key === ' ') && !onButton)) { e.preventDefault(); routeKeys.validate(); }
  });

  /* Démarrage : toujours sur l'écran d'accueil (Mode Histoire ou Mode Libre). */
  updateStars();
  refreshMute();
  refreshTopVehicle();
  renderWelcome();

  // Exposé pour les tests automatisés.
  ERM.App = {
    onRefuel: (fn) => { if (typeof fn !== 'function') throw new TypeError('fonction attendue'); refuelListeners.push(fn); return () => { const i = refuelListeners.indexOf(fn); if (i >= 0) refuelListeners.splice(i, 1); }; },
    setCreative, isCreative: () => creative,
    chooseGame, session: () => session, questionSpeech, state: () => S, skills: () => (skillsStatus === 'future' ? null : S.skills), skillsStatus: () => skillsStatus, world: () => W(), mapId, current: () => cur, renderMap, renderWelcome, enterStory, enterFree, startLeg, exportCode, decodeCode, chapterFor, openAlbum, postcardArt };
  ERM.App.onRefuel(ERM.Fuel.receiver(() => S, () => creative, level => {
    ERM.TravelUI?.gauge(level);
    ERM.Travel?.showFuel(level);
  }));
  let resumeCreative = false;
  try { resumeCreative = sessionStorage.getItem(STORE_KEY + '.sandbox') === '1'; } catch {}
  if (resumeCreative) { enterCreative(); }
})();
