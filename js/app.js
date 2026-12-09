/* Euro-Route Maths — application principale.
 * Règles : .claude/skills/pedagogie-ce1-tdah (3 questions par étape, pas de chrono,
 * erreur = aide sans pénalité) et .claude/skills/game-feel-vehicules (signalétique, sons). */
(function () {
  'use strict';
  const { CITIES, ROUTES, LAND, VEHICLES, FLAGS, SPEED, MAP_RATIO, cityById, neighbors, routeBetween } = ERM.Data;
  const MathGen = ERM.Math;
  const Sound = ERM.Sound;

  const QUESTIONS_PER_LEG = 3;
  const STARS_PER_CITY = 2;
  const STORE_KEY = 'euroRouteMaths.v1';

  /* ================= État & sauvegarde ================= */
  function defaults() {
    return {
      version: 2,
      current: null,      // ville où la voiture est garée (null = à choisir)
      visited: [],        // villes déjà visitées (coche verte sur la carte)
      badges: [],         // badges souvenirs gagnés
      trips: 0,           // trajets terminés (sert aussi à doser la difficulté)
      km: 0,
      stars: 0,
      vehicle: 'citadine',
      seenVehicles: ['citadine'],
      legCount: 0,
      leg: null,          // { from, to, game, q } : trajet en cours (reprise possible)
      mentorNotion: null,
      stats: {},
      allDone: false
    };
  }
  /* Convertit une sauvegarde de la version 1 (parcours linéaire) sans rien perdre. */
  function migrate(d) {
    if (d.version === 2) return d;
    const OLD = ['paris', 'bruxelles', 'amsterdam', 'berlin', 'prague', 'vienne', 'zurich', 'milan', 'barcelone', 'madrid'];
    if (typeof d.cityIndex === 'number') {
      d.current = OLD[Math.max(0, Math.min(OLD.length - 1, d.cityIndex))];
      d.visited = (d.badges || []).slice();
      d.trips = d.cityIndex + (d.tours || 0) * (OLD.length - 1);
    }
    delete d.cityIndex; delete d.tours;
    d.leg = null;
    d.version = 2;
    return d;
  }
  function load() {
    let d = defaults();
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) d = Object.assign(defaults(), migrate(JSON.parse(raw)));
    } catch (e) { /* stockage indisponible ou corrompu */ }
    const ok = (id) => !!cityById(id);
    if (!ok(d.current)) d.current = null;
    d.visited = d.visited.filter(ok);
    d.badges = d.badges.filter(ok);
    if (d.leg && (!routeBetween(d.leg.from, d.leg.to) || d.leg.from !== d.current)) d.leg = null;
    return d;
  }
  let S = load();
  function save() {
    try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { /* ignoré */ }
  }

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
  function show(name) {
    document.querySelectorAll('.screen').forEach((s) => { s.hidden = s.id !== 'screen-' + name; });
    currentScreen = name;
    window.scrollTo(0, 0);
  }

  function updateStars(bump) {
    $('star-count').textContent = S.stars;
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

  /* Véhicule vu de dessus (route, parking). L'avant est en haut. */
  function vehicleTop(v, extraClass) {
    const long = ['bus', 'truck', 'camper', 'fire'].includes(v.kind);
    const y0 = long ? 2 : 12, y1 = long ? 88 : 78;
    let s = `<svg class="veh-top ${extraClass || ''}" viewBox="0 0 40 90" aria-hidden="true">`;
    // roues
    [[y0 + 8], [y1 - 16]].forEach(([y]) => {
      s += `<rect x="1" y="${y}" width="5" height="11" rx="2" fill="#222"/><rect x="34" y="${y}" width="5" height="11" rx="2" fill="#222"/>`;
    });
    if (v.kind === 'truck') {
      s += `<rect x="4" y="2" width="32" height="20" rx="6" fill="${v.color}" stroke="#222" stroke-width="1.5"/>`;
      s += '<rect x="8" y="5" width="24" height="7" rx="2" fill="#9ad1f5"/>';
      s += '<rect x="3" y="24" width="34" height="64" rx="3" fill="#dfe6ea" stroke="#222" stroke-width="1.5"/>';
      s += '<rect x="8" y="30" width="24" height="52" fill="none" stroke="#b0bec5" stroke-width="1"/>';
      return s + '</svg>';
    }
    s += `<rect x="4" y="${y0}" width="32" height="${y1 - y0}" rx="8" fill="${v.color}" stroke="#222" stroke-width="1.5"/>`;
    s += `<rect x="8" y="${y0 + 9}" width="24" height="10" rx="3" fill="#9ad1f5"/>`;
    s += `<rect x="9" y="${y1 - 14}" width="22" height="7" rx="2" fill="#9ad1f5"/>`;
    switch (v.kind) {
      case 'taxi':
        s += `<rect x="13" y="${(y0 + y1) / 2 - 4}" width="14" height="8" rx="2" fill="#222"/><text x="20" y="${(y0 + y1) / 2 + 2.5}" font-size="5.5" text-anchor="middle" fill="#ffd60a" font-family="Arial" font-weight="bold">TAXI</text>`;
        break;
      case 'race':
        s += `<rect x="15" y="${y0}" width="3" height="${y1 - y0}" fill="#fff"/><rect x="22" y="${y0}" width="3" height="${y1 - y0}" fill="#fff"/>`;
        s += `<rect x="2" y="${y1 - 4}" width="36" height="5" rx="1" fill="#222"/>`;
        break;
      case 'police':
        s += `<rect x="4" y="${(y0 + y1) / 2 + 6}" width="32" height="5" fill="#fff"/>`;
        s += `<rect x="10" y="${(y0 + y1) / 2 - 4}" width="9" height="5" rx="1" fill="#3a86ff"/><rect x="21" y="${(y0 + y1) / 2 - 4}" width="9" height="5" rx="1" fill="#3a86ff"/>`;
        break;
      case 'fire':
        s += '<rect x="10" y="22" width="9" height="4" rx="1" fill="#3a86ff"/><rect x="21" y="22" width="9" height="4" rx="1" fill="#3a86ff"/>';
        s += '<rect x="13" y="30" width="14" height="52" fill="none" stroke="#ddd" stroke-width="1.5"/>';
        for (let y = 34; y < 82; y += 6) s += `<line x1="13" y1="${y}" x2="27" y2="${y}" stroke="#ddd" stroke-width="1.2"/>`;
        break;
      case 'bus':
        for (let y = 24; y < 78; y += 10) {
          s += `<rect x="5" y="${y}" width="3" height="7" fill="#9ad1f5"/><rect x="32" y="${y}" width="3" height="7" fill="#9ad1f5"/>`;
        }
        break;
      case 'camper':
        s += '<rect x="7" y="26" width="26" height="40" rx="3" fill="#e9ecef" stroke="#adb5bd"/>';
        s += '<rect x="4" y="50" width="32" height="4" fill="#2a9d8f"/>';
        break;
      default:
        break;
    }
    s += `<rect x="7" y="${y0 + 1}" width="6" height="3" rx="1" fill="#fff59d"/><rect x="27" y="${y0 + 1}" width="6" height="3" rx="1" fill="#fff59d"/>`;
    return s + '</svg>';
  }

  /* Véhicule vu de profil (garage). */
  function vehicleSide(v) {
    const wheels = (xs) => xs.map((x) => `<circle cx="${x}" cy="46" r="8" fill="#222"/><circle cx="${x}" cy="46" r="3.5" fill="#ccc"/>`).join('');
    const c = v.color;
    let body = '';
    switch (v.kind) {
      case 'bus':
        body = `<rect x="6" y="8" width="108" height="36" rx="6" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        for (let x = 14; x < 100; x += 17) body += `<rect x="${x}" y="14" width="13" height="12" rx="2" fill="#9ad1f5"/>`;
        body += '<rect x="100" y="14" width="10" height="20" rx="2" fill="#9ad1f5"/>' + wheels([26, 94]);
        break;
      case 'truck':
        body = '<rect x="4" y="4" width="80" height="38" rx="3" fill="#dfe6ea" stroke="#222" stroke-width="1.5"/>';
        body += `<path d="M86 42 V16 Q86 10 92 10 H104 Q110 10 113 20 L116 30 V42 Z" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        body += '<path d="M96 14 H105 Q108 14 110 22 H96 Z" fill="#9ad1f5"/>' + wheels([18, 40, 100]);
        break;
      case 'fire':
        body = `<rect x="6" y="14" width="80" height="30" rx="3" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        body += `<path d="M88 44 V18 Q88 12 94 12 H106 Q112 12 114 22 L116 30 V44 Z" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        body += '<path d="M98 16 H106 Q109 16 111 24 H98 Z" fill="#9ad1f5"/>';
        body += '<rect x="8" y="8" width="76" height="5" fill="#ccc"/>';
        for (let x = 12; x < 84; x += 8) body += `<line x1="${x}" y1="8" x2="${x}" y2="13" stroke="#888"/>`;
        body += '<rect x="96" y="8" width="10" height="4" rx="1" fill="#3a86ff"/>' + wheels([24, 98]);
        break;
      case 'camper':
        body = `<path d="M6 44 V12 Q6 6 12 6 H96 Q104 6 104 14 V20 L114 28 V44 Z" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        body += '<rect x="16" y="14" width="20" height="12" rx="2" fill="#9ad1f5"/><rect x="44" y="14" width="14" height="12" rx="2" fill="#9ad1f5"/>';
        body += '<path d="M104 22 L112 29 H104 Z" fill="#9ad1f5"/><rect x="6" y="30" width="98" height="4" fill="#2a9d8f"/>' + wheels([26, 92]);
        break;
      case 'race':
        body = `<path d="M6 42 V34 Q8 28 20 28 L40 22 Q48 18 60 18 H70 Q80 18 90 26 L112 32 Q116 34 116 42 Z" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        body += '<path d="M46 24 Q52 21 60 21 H68 Q74 21 80 26 Z" fill="#9ad1f5"/><rect x="4" y="22" width="12" height="4" fill="#222"/>';
        body += '<rect x="6" y="33" width="110" height="3" fill="#fff"/>' + wheels([28, 96]);
        break;
      default: {
        body = `<path d="M8 44 V30 Q10 24 24 24 L38 13 Q42 10 50 10 H74 Q82 10 88 20 L106 25 Q113 27 113 34 V44 Z" fill="${c}" stroke="#222" stroke-width="1.5"/>`;
        body += '<path d="M42 15 Q45 13 50 13 H60 V23 H32 Z" fill="#9ad1f5"/><path d="M64 13 H74 Q79 13 83 22 H64 Z" fill="#9ad1f5"/>';
        if (v.kind === 'taxi') body += '<rect x="54" y="4" width="14" height="6" rx="1" fill="#222"/><text x="61" y="9" font-size="5" text-anchor="middle" fill="#ffd60a" font-family="Arial" font-weight="bold">TAXI</text>';
        if (v.kind === 'police') body += '<rect x="8" y="30" width="105" height="5" fill="#fff"/><rect x="54" y="5" width="14" height="5" rx="1" fill="#3a86ff"/>';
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

  function moneyEl(value, props) {
    const isBill = value >= 5;
    return h('span', Object.assign({ class: `money ${isBill ? 'bill' : 'coin'} m${value}`, 'aria-label': value + ' euros' }, props || {}),
      h('span', { class: 'money-val', text: value + ' €' }));
  }

  /* Signalétique européenne (skill game-feel-vehicules §1). */
  function highwaySign(route, dest) {
    return h('div', { class: 'sign-highway' },
      h('div', { class: 'shields' },
        route.roads.map((r) => h('span', { class: 'shield-a', text: r })),
        route.euro.map((e) => h('span', { class: 'shield-e', text: e }))),
      h('div', { class: 'sign-dest', text: dest }),
      h('div', { class: 'sign-km', text: route.km + ' km' }));
  }
  function speedSign(code) {
    const sp = SPEED[code];
    return sp.advisory
      ? h('div', { class: 'sign-advisory', title: 'Vitesse conseillée', text: sp.speed })
      : h('div', { class: 'sign-speed', title: 'Vitesse maximale', text: sp.speed });
  }
  function kmMarker(km, state) {
    return h('div', { class: 'km-marker ' + (state || '') }, h('span', { class: 'km-top' }), h('b', { text: km }), h('small', { text: 'km' }));
  }

  const currentVehicle = () => VEHICLES.find((v) => v.id === S.vehicle) || VEHICLES[0];

  /* ================= Carte interactive de l'Europe ================= */
  /* Repère SVG : les % des données sont convertis en unités (largeur = MAP_RATIO × hauteur). */
  const VB_H = 1000;
  const VB_W = Math.round(VB_H * MAP_RATIO);
  const pt = (c) => ({ x: (c.x * VB_W) / 100, y: (c.y * VB_H) / 100 });
  const lerp = (a, b, t) => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
  const f1 = (n) => n.toFixed(1);

  /* Tracé d'une autoroute : courbe quadratique, orientée de la ville `fromId` vers l'autre. */
  function routeGeom(route, fromId) {
    const A = pt(cityById(route.a)), B = pt(cityById(route.b));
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
  function carMarkup(p, angle, w) {
    const hgt = w * 2.25;
    const inner = vehicleTop(currentVehicle()).replace('<svg ', `<svg x="${f1(-w / 2)}" y="${f1(-hgt / 2)}" width="${w}" height="${f1(hgt)}" `);
    return `<g class="map-car" transform="translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(angle)})">${inner}</g>`;
  }

  /* opts.mode : 'start' (choisir le départ), 'choose' (choisir la destination),
   * 'travel' (trajet en cours), 'mini' (petite carte du trajet pendant les questions). */
  function mapSVG(opts) {
    const { mode } = opts;
    const here = S.current;
    const near = mode === 'choose' ? neighbors(here) : [];
    const nearIds = new Set(near.map((n) => n.city.id));
    const legRoute = S.leg ? routeBetween(S.leg.from, S.leg.to) : null;
    const legGeom = legRoute ? routeGeom(legRoute, S.leg.from) : null;
    let vb = `0 0 ${VB_W} ${VB_H}`;
    let miniFont = 38, miniCar = 46; // tailles adaptées à la zone affichée sur la petite carte
    if (mode === 'mini' && legGeom) {
      const xs = [legGeom.p0.x, legGeom.p1.x, legGeom.c.x], ys = [legGeom.p0.y, legGeom.p1.y, legGeom.c.y];
      // Bandeau très large et bas : la petite carte ne doit pas voler la place de la question.
      const padX = 210, padY = 80, ratio = 3.2;
      const bw = Math.max(...xs) - Math.min(...xs) + padX * 2, bh = Math.max(...ys) - Math.min(...ys) + padY * 2;
      const w = Math.max(bw, bh * ratio), hh = w / ratio;
      const cx = (Math.max(...xs) + Math.min(...xs)) / 2, cy = (Math.max(...ys) + Math.min(...ys)) / 2;
      vb = `${f1(cx - w / 2)} ${f1(cy - hh / 2)} ${f1(w)} ${f1(hh)}`;
      miniFont = Math.round(Math.max(38, w / 20));
      miniCar = Math.round(Math.max(46, w / 16));
    }
    let m = `<svg class="map map-${mode}" viewBox="${vb}" preserveAspectRatio="xMidYMid meet"><title>Carte de l'Europe</title>`;
    m += `<rect x="-2000" y="-2000" width="${VB_W + 4000}" height="${VB_H + 4000}" fill="#d6ebf7"/>`;
    LAND.forEach((poly) => {
      m += `<polygon points="${poly.map((c) => { const q = pt(c); return f1(q.x) + ',' + f1(q.y); }).join(' ')}" fill="#f3f0e4" stroke="#c9c1a3" stroke-width="3" stroke-linejoin="round"/>`;
    });
    // Toutes les autoroutes, discrètes.
    ROUTES.forEach((r) => {
      if (r === legRoute && (mode === 'travel' || mode === 'mini')) return;
      if (mode === 'choose' && (r.a === here || r.b === here)) return;
      m += `<path d="${qPath(routeGeom(r, r.a))}" fill="none" stroke="#a7afb8" stroke-width="7" stroke-linecap="round" opacity="${mode === 'choose' ? 0.45 : 0.7}"/>`;
    });
    // Autoroutes qui partent de la ville actuelle : elles s'illuminent.
    near.forEach(({ route }) => {
      const g = routeGeom(route, here);
      m += `<path d="${qPath(g)}" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>`;
      m += `<path class="route-lit" d="${qPath(g)}" fill="none" stroke="#f4a261" stroke-width="14" stroke-linecap="round"/>`;
    });
    near.forEach(({ route }) => {
      const mid = qAt(routeGeom(route, here), 0.5);
      const label = route.roads[0];
      const w = 22 + label.length * 16;
      m += `<g transform="translate(${f1(mid.x - w / 2)} ${f1(mid.y - 19)})"><rect width="${w}" height="38" rx="7" fill="#d0021b" stroke="#fff" stroke-width="4"/><text x="${w / 2}" y="28" font-size="26" font-weight="bold" fill="#fff" text-anchor="middle" font-family="Arial, sans-serif">${label}</text></g>`;
    });
    // Trajet en cours : partie parcourue en bleu.
    if (legGeom && (mode === 'travel' || mode === 'mini')) {
      m += `<path d="${qPath(legGeom)}" fill="none" stroke="#fff" stroke-width="24" stroke-linecap="round"/>`;
      m += `<path d="${qPath(legGeom)}" fill="none" stroke="#f4a261" stroke-width="14" stroke-linecap="round"/>`;
      m += `<path class="route-done" d="${qPart(legGeom, opts.t || 0)}" fill="none" stroke="#0055a4" stroke-width="14" stroke-linecap="round"/>`;
    }
    // Villes.
    CITIES.forEach((c) => {
      const p = pt(c);
      const visited = S.visited.includes(c.id);
      const isHere = c.id === here && mode !== 'start';
      const onLeg = S.leg && (c.id === S.leg.from || c.id === S.leg.to);
      const dim = (mode === 'choose' && !nearIds.has(c.id) && !isHere) || (mode === 'mini' && !onLeg);
      const selectable = mode === 'start' || (mode === 'choose' && nearIds.has(c.id)) || (mode === 'travel' && S.leg && c.id === S.leg.to);
      let g = `<g opacity="${dim ? 0.45 : 1}">`;
      g += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${isHere ? 20 : 14}" fill="${visited ? '#0055a4' : '#fff'}" stroke="#1d3557" stroke-width="5"/>`;
      if (visited) {
        g += `<g transform="translate(${f1(p.x + 17)} ${f1(p.y - 17)})"><circle r="13" fill="#2a9d8f" stroke="#fff" stroke-width="3"/><path d="M-6 0 l4 5 l8 -10" fill="none" stroke="#fff" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></g>`;
      }
      if (mode !== 'mini' || onLeg) {
        const side = c.label;
        const off = mode === 'mini' ? miniFont * 0.9 : 30;
        const lx = side === 'left' ? p.x - off : side === 'right' ? p.x + off : p.x;
        const ly = side === 'above' ? p.y - off - 6 : side === 'below' ? p.y + off + 22 : p.y + 10;
        const anchor = side === 'left' ? 'end' : side === 'right' ? 'start' : 'middle';
        g += `<text x="${f1(lx)}" y="${f1(ly)}" font-size="${mode === 'mini' ? miniFont : 31}" font-weight="bold" text-anchor="${anchor}" font-family="Trebuchet MS, Arial, sans-serif" fill="#1d3557" paint-order="stroke" stroke="#fff" stroke-width="8" stroke-linejoin="round">${c.name}</text>`;
      }
      g += '</g>';
      if (selectable) {
        const near1 = near.find((n) => n.city.id === c.id);
        const aria = mode === 'start' ? `Partir de ${c.name}`
          : near1 ? `Aller à ${c.name} par ${near1.route.roads.join(' ')} ${near1.route.euro.join(' ')}, ${near1.route.km} km`
            : `Continuer vers ${c.name}`;
        g += `<g class="city-btn" data-city="${c.id}" tabindex="0" role="button" aria-label="${aria}">` +
          `<circle class="ring" cx="${f1(p.x)}" cy="${f1(p.y)}" r="28" fill="none" stroke="#ffb703" stroke-width="7"/>` +
          `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="50" fill="transparent"/></g>`;
      }
      m += g;
    });
    // La voiture : garée en ville, ou sur l'autoroute pendant un trajet.
    if (legGeom && (mode === 'travel' || mode === 'mini')) {
      const t = opts.t || 0;
      m += carMarkup(qAt(legGeom, t), qAngle(legGeom, t), mode === 'mini' ? miniCar : 38);
    } else if (here && mode !== 'start') {
      m += carMarkup(pt(cityById(here)), 0, 34);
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

  function renderMap() {
    const map = $('map'), panel = $('map-panel'), consigne = $('map-consigne');
    panel.innerHTML = '';
    if (!S.current) {
      consigne.textContent = 'Choisis ta ville de départ !';
      map.innerHTML = mapSVG({ mode: 'start' });
      bindCityButtons(map, pickStart);
      panel.append(h('p', { class: 'map-tip', text: 'Clique sur une ville pour garer ta voiture.' }));
    } else if (S.leg) {
      const route = routeBetween(S.leg.from, S.leg.to);
      const dest = cityById(S.leg.to);
      consigne.textContent = 'Continue ta route vers ' + dest.name + ' !';
      map.innerHTML = mapSVG({ mode: 'travel', t: S.leg.q / QUESTIONS_PER_LEG });
      bindCityButtons(map, () => startLeg());
      panel.append(h('div', { class: 'next-leg' }, highwaySign(route, dest.name), speedSign(cityById(S.leg.from).code)),
        h('button', { type: 'button', class: 'big-btn', id: 'btn-continue', text: '🚗 Continuer la route !', onclick: () => startLeg() }));
    } else {
      const here = cityById(S.current);
      consigne.textContent = 'Choisis ta prochaine ville !';
      map.innerHTML = mapSVG({ mode: 'choose' });
      bindCityButtons(map, chooseDestination);
      const list = h('div', { class: 'dest-list' });
      neighbors(S.current).forEach(({ city, route }) => {
        list.append(h('button', { type: 'button', class: 'dest-btn', 'data-city': city.id, 'aria-label': `Aller à ${city.name}, ${route.km} km, 3 étapes`, onclick: () => chooseDestination(city.id) },
          highwaySign(route, city.name),
          h('span', { class: 'steps', 'aria-hidden': 'true' }, h('span', { class: 'step-dot' }), h('span', { class: 'step-dot' }), h('span', { class: 'step-dot' }), ' 3 étapes')));
      });
      panel.append(h('p', { class: 'map-here' }, 'Ta voiture est à ', h('b', { text: here.name }), ' ', speedSign(here.code)),
        list,
        h('button', { type: 'button', class: 'change-start', text: '📍 Changer de ville de départ', onclick: () => { S.current = null; save(); Sound.click(); renderMap(); } }));
    }
    show('home');
  }

  function pickStart(id) {
    S.current = id;
    if (!S.visited.includes(id)) S.visited.push(id);
    if (!S.badges.includes(id)) S.badges.push(id);
    save();
    Sound.pick();
    renderMap();
    const first = document.querySelector('.dest-btn');
    if (first && document.activeElement && document.activeElement.closest && document.activeElement.closest('#map')) first.focus();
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

  function chooseGame() {
    const games = MathGen.gamesFor(S.mentorNotion);
    const g = games[S.legCount % games.length];
    S.legCount++;
    return g;
  }

  function startLeg() {
    if (!S.leg) return renderMap();
    clearTimeout(pendingAdvance);
    if (S.leg.q >= QUESTIONS_PER_LEG) return arrive();
    Sound.engine();
    show('game');
    nextQuestion();
  }

  function nextQuestion() {
    attempts = 0;
    locked = false;
    revealFn = null;
    cur = MathGen.question(S.leg.game, S.mentorNotion, S.trips);
    $('feedback').textContent = '';
    $('feedback').className = 'feedback';
    $('hint').hidden = true;
    $('hint').innerHTML = '';
    renderLegHeader();
    $('consigne').textContent = cur.consigne;
    const play = $('play');
    play.innerHTML = '';
    play.className = 'play play-' + S.leg.game;
    ({ route: renderRoute, station: renderStation, peage: renderPeage, parking: renderParking })[S.leg.game](play);
  }

  function renderLegHeader() {
    const route = routeBetween(S.leg.from, S.leg.to);
    const box = $('leg-header');
    box.innerHTML = '';
    const markers = h('div', { class: 'markers', 'aria-label': `Étape ${S.leg.q + 1} sur ${QUESTIONS_PER_LEG}` });
    for (let i = 0; i < QUESTIONS_PER_LEG; i++) {
      const km = Math.round((route.km * (i + 1)) / QUESTIONS_PER_LEG);
      markers.append(kmMarker(km, i < S.leg.q ? 'done' : i === S.leg.q ? 'current' : ''));
    }
    const mini = h('div', { class: 'leg-map', id: 'leg-map', html: mapSVG({ mode: 'mini', t: S.leg.q / QUESTIONS_PER_LEG }) });
    box.append(highwaySign(route, cityById(S.leg.to).name), mini, markers);
  }

  /* Fait avancer la voiture le long de l'autoroute sur la petite carte (≤ 800 ms, ease-out). */
  function animateLegCar(fromT, toT) {
    const svg = document.querySelector('#leg-map svg');
    if (!svg || !S.leg) return;
    const g = routeGeom(routeBetween(S.leg.from, S.leg.to), S.leg.from);
    const car = svg.querySelector('.map-car'), done = svg.querySelector('.route-done');
    const paint = (t) => {
      const p = qAt(g, t);
      car.setAttribute('transform', `translate(${f1(p.x)} ${f1(p.y)}) rotate(${f1(qAngle(g, t))})`);
      done.setAttribute('d', qPart(g, t));
    };
    const reduce = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduce) { paint(toT); return; }
    const dur = 800, t0 = performance.now();
    const step = (now) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = 1 - Math.pow(1 - k, 3);
      paint(fromT + (toT - fromT) * e);
      if (k < 1) requestAnimationFrame(step);
    };
    requestAnimationFrame(step);
  }

  function stat(notion, ok) {
    const st = (S.stats[notion] = S.stats[notion] || { ok: 0, ko: 0 });
    if (ok) st.ok++; else st.ko++;
  }

  function onCorrect(explain) {
    if (locked) return;
    locked = true;
    Sound.success();
    S.stars++;
    stat(cur.notion, true);
    save();
    updateStars(true);
    const fb = $('feedback');
    fb.className = 'feedback ok';
    fb.textContent = 'Bravo ! ' + (explain || '');
    $('hint').hidden = true;
    // La progression est enregistrée tout de suite : quitter l'écran ne fait jamais reculer la voiture.
    const fromQ = S.leg.q;
    S.leg.q++;
    save();
    animateLegCar(fromQ / QUESTIONS_PER_LEG, S.leg.q / QUESTIONS_PER_LEG);
    setTimeout(() => Sound.drive(), 280);
    clearTimeout(pendingAdvance);
    pendingAdvance = setTimeout(advance, 1300);
  }

  let pendingAdvance = null;
  function advance() {
    pendingAdvance = null;
    if (currentScreen !== 'game' || !S.leg) return; // l'enfant a quitté l'écran : on reprendra plus tard
    if (S.leg.q >= QUESTIONS_PER_LEG) arrive();
    else nextQuestion();
  }

  /* Erreur : aucune étoile perdue, la voiture ne recule pas. Aide visuelle automatique. */
  function onWrong(msg) {
    if (locked) return;
    attempts++;
    Sound.soft();
    stat(cur.notion, false);
    save();
    const fb = $('feedback');
    fb.className = 'feedback ko';
    fb.textContent = msg || 'Presque ! Regarde l’aide.';
    renderHint(cur.hint, attempts);
    if (attempts >= 2 && revealFn) revealFn();
  }

  /* ---------- Mini-jeu 1 : La Route à 3 Voies ---------- */
  function renderRoute(play) {
    let lane = 1;
    const card = h('div', { class: 'question-card' });
    if (cur.visual && cur.visual.type === 'clock') card.append(svgEl(clockSVG(cur.visual.h, cur.visual.m)));
    else if (cur.visual && cur.visual.type === 'coins') card.append(h('div', { class: 'money-line' }, cur.visual.items.map((v) => moneyEl(v))));
    else card.append(h('div', { class: 'prompt', text: cur.prompt }));

    const road = h('div', { class: 'road' });
    const signs = cur.options.map((opt, i) => {
      const b = h('button', { type: 'button', class: 'lane-sign', 'data-i': i, text: opt, 'aria-label': 'Voie ' + (i + 1) + ' : ' + opt });
      b.addEventListener('click', () => { if (lane === i) validate(); else move(i); });
      return b;
    });
    const laneEls = signs.map((b, i) => h('div', { class: 'lane', 'data-i': i }, b));
    laneEls.forEach((l, i) => l.addEventListener('click', (e) => { if (e.target === l) { if (lane === i) validate(); else move(i); } }));
    const car = h('div', { class: 'player-car', html: vehicleTop(currentVehicle()) });
    road.append(...laneEls, car);

    function move(i) {
      if (locked) return;
      lane = Math.max(0, Math.min(2, i));
      car.style.left = `calc(${lane * 33.333 + 16.666}% )`;
      laneEls.forEach((l, j) => l.classList.toggle('selected', j === lane));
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
      h('button', { type: 'button', class: 'ctrl go', onclick: validate, text: 'Rouler ✓' }),
      h('button', { type: 'button', class: 'ctrl', 'aria-label': 'Voie de droite', onclick: () => move(lane + 1), text: '▶' }));
    play.append(card, road, controls);
    move(1);
    routeKeys = { move: (d) => move(lane + d), validate };
  }
  let routeKeys = null;

  /* ---------- Mini-jeu 2 : La Station-Service ---------- */
  function renderStation(play) {
    let added = 0;
    const segs = cur.target / cur.unit;
    const knownSegs = cur.known / cur.unit;
    const tank = h('div', { class: 'tank', 'aria-label': `Réservoir : ${cur.known} litres sur ${cur.target}` });
    const cells = [];
    for (let i = 0; i < segs; i++) {
      const c = h('div', { class: 'tank-cell' + (i < knownSegs ? ' full' : '') });
      cells.push(c);
      tank.append(c);
    }
    tank.append(h('div', { class: 'tank-line' }, h('span', { text: cur.target + ' L' })));
    const level = h('div', { class: 'tank-level', style: `left:${(knownSegs / segs) * 100}%` }, h('span', { text: cur.known + ' L' }));
    tank.append(level);

    const pumpVal = h('b', { text: '0' });
    const pump = h('div', { class: 'pump' }, h('div', { class: 'pump-head', text: '⛽' }), h('div', { class: 'pump-screen' }, 'Pompe : ', pumpVal, ' L'));
    const setAdded = (v) => {
      added = Math.max(0, Math.min(cur.target, v));
      pumpVal.textContent = added;
      Sound.click();
    };
    const steps = cur.steps.map((st) => h('button', { type: 'button', class: 'ctrl', onclick: () => !locked && setAdded(added + st), text: `+${st} L` }));
    const minusStep = cur.target === 100 ? 5 : 1;
    const minus = h('button', { type: 'button', class: 'ctrl', onclick: () => !locked && setAdded(added - minusStep), text: `−${minusStep} L` });
    const ok = h('button', { type: 'button', class: 'ctrl go', text: 'Valider ✓', onclick: () => {
      if (locked) return;
      if (added === cur.answer) {
        cells.forEach((c, i) => { if (i >= knownSegs) setTimeout(() => c.classList.add('added'), (i - knownSegs) * 40); });
        onCorrect(`${cur.known} + ${cur.answer} = ${cur.target}`);
      } else if (added > cur.answer) onWrong('Ça déborde ! Regarde l’aide.');
      else onWrong('Pas encore plein ! Regarde l’aide.');
    } });
    revealFn = () => {
      let n = 0;
      cells.forEach((c, i) => { if (i >= knownSegs) { n++; c.classList.add('count'); c.textContent = cur.unit === 1 ? n : n * cur.unit; } });
    };
    play.append(h('div', { class: 'station' }, pump, tank), h('div', { class: 'controls' }, minus, ...steps, ok));
  }

  /* ---------- Mini-jeu 3 : Le Péage Euro ---------- */
  function renderPeage(play) {
    const given = [];
    const barrier = h('div', { class: 'barrier' });
    const booth = h('div', { class: 'toll-booth' },
      h('div', { class: 'sign-toll' }, h('span', { text: 'PÉAGE' }), h('span', { class: 'euro', text: '€' })),
      h('div', { class: 'ticket' }, 'Ticket : ', h('b', { text: cur.price + ' €' })),
      h('div', { class: 'barrier-wrap' }, h('div', { class: 'barrier-post' }), barrier));
    const tray = h('div', { class: 'tray', 'aria-label': 'Ta monnaie' });
    const renderTray = () => {
      tray.innerHTML = '';
      if (!given.length) tray.append(h('span', { class: 'tray-empty', text: 'Clique sur les pièces ↓' }));
      given.forEach((v, i) => tray.append(moneyEl(v, { role: 'button', tabindex: '0', title: 'Reprendre', onclick: () => { if (!locked) { given.splice(i, 1); renderTray(); } } })));
    };
    const money = h('div', { class: 'money-row' }, cur.money.map((v) => {
      const b = h('button', { type: 'button', class: 'money-btn', 'aria-label': 'Donner ' + v + ' euros' }, moneyEl(v));
      b.addEventListener('click', () => {
        if (locked || given.length >= 15) return;
        given.push(v); given.sort((a, b2) => b2 - a); Sound.coin(); renderTray();
      });
      return b;
    }));
    const pay = () => {
      if (locked) return;
      const sum = given.reduce((s, v) => s + v, 0);
      cur.hint.given = sum;
      if (sum === cur.price) {
        barrier.classList.add('open');
        Sound.toll();
        onCorrect(given.join(' € + ') + ' € = ' + cur.price + ' €');
      } else if (sum > cur.price) onWrong('Trop d’euros ! Regarde l’aide.');
      else onWrong('Il manque des euros. Regarde l’aide.');
    };
    play.append(booth, tray, money, h('div', { class: 'controls' },
      h('button', { type: 'button', class: 'ctrl', text: '↺ Vider', onclick: () => { if (!locked) { given.length = 0; renderTray(); } } }),
      h('button', { type: 'button', class: 'ctrl go', text: 'Payer ✓', onclick: pay })));
    renderTray();
  }

  /* ---------- Mini-jeu 4 : Le Parking Géométrique ---------- */
  function renderParking(play) {
    const palette = ['#e63946', '#457b9d', '#ffd60a', '#2a9d8f', '#f4a261', '#8d99ae'];
    if (cur.mode === 'tables') {
      const lot = h('div', { class: 'lot', style: `grid-template-columns: repeat(${cur.cols}, 1fr)` });
      for (let r = 0; r < cur.rows; r++) {
        for (let c = 0; c < cur.cols; c++) {
          lot.append(h('div', { class: 'spot', html: vehicleTop({ kind: 'car', color: palette[(r + c) % palette.length] }) }));
        }
      }
      const label = h('p', { class: 'lot-label', text: `${cur.rows} rangées de ${cur.cols} voitures` });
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
    const sign = h('div', { class: 'park-target' }, h('span', { class: 'p-sign', text: 'P' }), h('b', { text: cur.target }),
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
          grid.append(h('div', { class: 'cell taken', 'data-col': c, 'data-row': r, html: vehicleTop({ kind: 'car', color: palette[(r + ci) % palette.length] }) }));
        } else {
          const b = h('button', { type: 'button', class: 'cell', 'data-col': c, 'data-row': r, 'aria-label': 'Case ' + code });
          b.addEventListener('click', () => {
            if (locked) return;
            if (code === cur.target) {
              b.innerHTML = vehicleTop(currentVehicle());
              b.classList.add('parked');
              Sound.horn();
              onCorrect('Bien garé en ' + code + ' !');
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

  /* ================= Aides visuelles ================= */
  function blocks(n) {
    const wrap = h('span', { class: 'blocks', 'aria-label': String(n) });
    for (let i = 0; i < Math.floor(n / 10); i++) wrap.append(h('span', { class: 'ten' }));
    const units = h('span', { class: 'units' });
    for (let i = 0; i < n % 10; i++) units.append(h('span', { class: 'dot' }));
    wrap.append(units);
    return h('span', { class: 'block-num' }, wrap, h('small', { text: String(n) }));
  }
  function dots(n, cls) {
    const w = h('span', { class: 'dots ' + (cls || '') });
    for (let i = 0; i < n; i++) w.append(h('span', { class: 'dot' }));
    return w;
  }
  const line = (t) => h('p', { class: 'hint-text', text: t });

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
        body.append(line('Une barre = 10. Un point = 1.'));
        break;
      case 'double':
        body.append(h('div', { class: 'row' }, dots(hint.n, 'a'), h('b', { class: 'op', text: '+' }), dots(hint.n, 'b')));
        body.append(line(`Le double de ${hint.n}, c’est ${hint.n} + ${hint.n}.`));
        break;
      case 'half':
        body.append(h('div', { class: 'row' }, dots(hint.result, 'a'), h('b', { class: 'op', text: '|' }), dots(hint.result, 'b')));
        body.append(line('Partage en deux groupes égaux.'));
        break;
      case 'rows': {
        const g = h('div', { class: 'rows' });
        for (let r = 0; r < hint.rows; r++) g.append(dots(hint.cols, r % 2 ? 'b' : 'a'));
        body.append(g, line(Array(hint.rows).fill(hint.cols).join(' + ')));
        break;
      }
      case 'compare':
        body.append(h('div', { class: 'row' }, blocks(hint.lv), h('b', { class: 'op', text: '?' }), blocks(hint.rv)));
        if (/\+/.test(hint.left)) body.append(line(`${hint.left} = ${hint.lv}`));
        body.append(line('La pointe montre le plus petit.'), line('Pareil ? Alors c’est =.'));
        break;
      case 'gauge': {
        const unit = hint.target === 100 ? 10 : 1;
        const g = h('div', { class: 'gauge' });
        let k = 0;
        for (let i = 0; i < hint.target / unit; i++) {
          const full = (i + 1) * unit <= hint.known;
          const part = !full && i * unit < hint.known;
          const c = h('span', { class: 'g-cell' + (full ? ' full' : part ? ' part' : '') });
          if (!full && !part) { k++; c.textContent = unit === 1 ? k : ''; }
          g.append(c);
        }
        body.append(g, line(unit === 1 ? 'Compte les cases vides.' : 'Une case = 10. Compte jusqu’à 100.'));
        if (n >= 2) body.append(line(`${hint.known} + ${hint.target - hint.known} = ${hint.target}`));
        break;
      }
      case 'clock':
        body.append(h('div', { class: 'row' }, svgEl(clockSVG(hint.h, hint.m, true))));
        body.append(line('Petite aiguille : les heures.'), line('Grande sur 12 : heure pile.'), line('Grande sur 6 : et demie.'));
        break;
      case 'coins': {
        let sum = 0;
        const r = h('div', { class: 'row' });
        hint.items.forEach((v) => { sum += v; r.append(h('span', { class: 'coin-step' }, moneyEl(v), h('small', { text: '= ' + sum })) ); });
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
  function newlyUnlocked() {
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
    S.km += route.km;
    S.stars += STARS_PER_CITY;
    if (firstVisit) S.visited.push(city.id);
    if (!S.badges.includes(city.id)) S.badges.push(city.id);
    const allNow = !S.allDone && S.visited.length === CITIES.length;
    if (allNow) S.allDone = true;
    const fresh = newlyUnlocked();
    save();
    updateStars(true);
    Sound.badge();
    renderMap(); // la carte propose déjà les prochaines destinations, sous le panneau d'arrivée
    const box = $('arrival-body');
    box.innerHTML = '';
    box.append(...[
      h('p', { class: 'arrival-sub', text: 'Tu es arrivé à' }),
      h('h2', { class: 'arrival-city', id: 'arrival-title', text: city.name }),
      h('div', { class: 'badge-big', html: flagSVG(city.code) }),
      h('p', { class: 'arrival-badge', text: firstVisit ? 'Badge ' + city.country + ' gagné !' : 'Te revoilà à ' + city.name + ' !' }),
      h('p', { class: 'arrival-fact', text: city.fact }),
      h('p', { class: 'arrival-stars', text: '+' + STARS_PER_CITY + ' ★' }),
      h('p', { class: 'arrival-count', text: `Villes visitées : ${S.visited.length} / ${CITIES.length}` }),
      allNow ? h('p', { class: 'arrival-all', text: '🏆 Tu as visité toutes les villes !' }) : null,
      fresh.length ? h('div', { class: 'unlock' },
        h('p', { text: '🎉 Nouveau véhicule au garage !' }),
        fresh.map((v) => h('div', { class: 'unlock-veh' }, svgEl(vehicleSide(v)), h('b', { text: v.name })))) : null,
      h('button', { type: 'button', class: 'big-btn', id: 'btn-next-dest', text: '🗺️ Choisir ma prochaine ville', onclick: closeArrival })
    ].filter(Boolean));
    $('arrival').hidden = false;
    arrivalOpen = true;
    $('btn-next-dest').focus();
  }
  function closeArrival() {
    if (!arrivalOpen) return;
    arrivalOpen = false;
    $('arrival').hidden = true;
    Sound.click();
    const first = document.querySelector('.dest-btn');
    if (first) first.focus();
  }

  /* ================= Garage ================= */
  function renderGarage() {
    newlyUnlocked();
    save();
    const scr = $('screen-garage');
    scr.innerHTML = '';
    const grid = h('div', { class: 'garage-grid' });
    VEHICLES.forEach((v) => {
      const unlocked = S.stars >= v.unlock;
      const selected = S.vehicle === v.id;
      const card = h('button', {
        type: 'button',
        class: 'veh-card' + (unlocked ? '' : ' locked') + (selected ? ' selected' : ''),
        disabled: !unlocked,
        'aria-label': v.name + (unlocked ? '' : ` : bloqué, ${v.unlock} étoiles`)
      }, svgEl(vehicleSide(v)), h('b', { text: v.name }),
        h('small', { text: selected ? '✓ Au volant' : unlocked ? 'Choisir' : `🔒 ${v.unlock} ★` }));
      if (unlocked) card.addEventListener('click', () => { S.vehicle = v.id; save(); Sound.horn(); renderGarage(); });
      grid.append(card);
    });
    const badges = h('div', { class: 'badge-row' }, CITIES.map((c) => {
      const got = S.badges.includes(c.id);
      return h('span', { class: 'badge-sm' + (got ? '' : ' missing'), title: c.name },
        got ? svgEl(flagSVG(c.code)) : h('span', { class: 'flag-missing', text: '?' }),
        h('small', { text: c.name }));
    }));
    scr.append(h('h2', { text: '🚗 Mon garage' }), grid, h('h2', { text: '🏅 Mes badges' }), badges,
      h('button', { type: 'button', class: 'big-btn', text: '🗺️ Retour à la carte', onclick: () => { Sound.click(); renderMap(); } }));
    show('garage');
  }

  /* ================= Mode Mentor (adulte) ================= */
  let mentorOpen = false;
  let mentorUnlocked = false;
  function openMentor() {
    mentorOpen = true;
    $('mentor').hidden = false;
    renderMentor();
  }
  function closeMentor() {
    mentorOpen = false;
    $('mentor').hidden = true;
  }
  function renderMentor() {
    const body = $('mentor-body');
    body.innerHTML = '';
    if (!mentorUnlocked) {
      const a = 6 + Math.floor(Math.random() * 4), b = 6 + Math.floor(Math.random() * 4);
      const input = h('input', { type: 'number', inputmode: 'numeric', id: 'mentor-gate', 'aria-label': 'Réponse' });
      const err = h('p', { class: 'mentor-err' });
      const check = () => {
        if (Number(input.value) === a * b) { mentorUnlocked = true; renderMentor(); }
        else { err.textContent = 'Réponse incorrecte.'; input.value = ''; input.focus(); }
      };
      input.addEventListener('keydown', (e) => { if (e.key === 'Enter') check(); });
      body.append(h('p', { text: `Accès réservé à l’adulte : combien font ${a} × ${b} ?` }),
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
      h('h3', { text: 'Notion à travailler' }), list,
      h('h3', { text: 'Suivi' }),
      h('p', { class: 'mentor-info', text: `Ville : ${S.current ? cityById(S.current).name : '—'} · Villes visitées : ${S.visited.length} / ${CITIES.length} · Trajets : ${S.trips} · ${S.km} km · Étoiles : ${S.stars}` }),
      table,
      h('button', { type: 'button', class: 'danger-btn', text: 'Effacer toute la progression', onclick: (e) => {
        // Confirmation en deux clics (window.confirm est bloqué dans certains cadres).
        const btn = e.currentTarget;
        if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Sûr ? Cliquer encore pour tout effacer'; return; }
        const muted = Sound.isMuted();
        S = defaults(); save(); Sound.setMuted(muted); updateStars(); closeMentor(); renderMap();
      } }));
  }
  function setNotion(key) {
    S.mentorNotion = key;
    // Si l'étape en cours n'est pas compatible, on change de mini-jeu sans perdre la progression.
    if (S.leg && !MathGen.gamesFor(key).includes(S.leg.game)) {
      S.leg.game = MathGen.gamesFor(key)[0];
      if (currentScreen === 'game') nextQuestion();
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

  $('btn-home').addEventListener('click', () => { Sound.click(); renderMap(); });
  $('btn-garage').addEventListener('click', () => { Sound.click(); renderGarage(); });
  $('btn-mute').addEventListener('click', () => { Sound.toggle(); refreshMute(); Sound.click(); });
  $('btn-mentor').addEventListener('click', openMentor);
  $('mentor-close').addEventListener('click', closeMentor);
  $('mentor').addEventListener('click', (e) => { if (e.target.id === 'mentor') closeMentor(); });

  document.addEventListener('keydown', (e) => {
    if (mentorOpen) { if (e.key === 'Escape') closeMentor(); return; }
    if (arrivalOpen) { if (e.key === 'Escape') closeArrival(); return; }
    if (currentScreen !== 'game' || !S.leg || S.leg.game !== 'route' || !routeKeys) return;
    const onButton = e.target && e.target.tagName === 'BUTTON';
    if (e.key === 'ArrowLeft') { e.preventDefault(); routeKeys.move(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); routeKeys.move(1); }
    else if (e.key === 'ArrowUp' || ((e.key === 'Enter' || e.key === ' ') && !onButton)) { e.preventDefault(); routeKeys.validate(); }
  });

  /* Démarrage */
  updateStars();
  refreshMute();
  renderMap();

  // Exposé pour les tests automatisés.
  ERM.App = { state: () => S, current: () => cur, renderMap, startLeg };
})();
