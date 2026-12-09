/* Euro-Route Maths — application principale.
 * Règles : .claude/skills/pedagogie-ce1-tdah (3 questions par étape, pas de chrono,
 * erreur = aide sans pénalité) et .claude/skills/game-feel-vehicules (signalétique, sons). */
(function () {
  'use strict';
  const { CITIES, LEGS, VEHICLES, FLAGS } = ERM.Data;
  const MathGen = ERM.Math;
  const Sound = ERM.Sound;

  const QUESTIONS_PER_LEG = 3;
  const STARS_PER_CITY = 2;
  const STORE_KEY = 'euroRouteMaths.v1';

  /* ================= État & sauvegarde ================= */
  function defaults() {
    return {
      cityIndex: 0,
      stars: 0,
      badges: ['paris'],
      vehicle: 'citadine',
      seenVehicles: ['citadine'],
      legCount: 0,
      leg: null, // { game, q } : étape en cours (reprise possible)
      mentorNotion: null,
      stats: {},
      tours: 0
    };
  }
  function load() {
    try {
      const raw = localStorage.getItem(STORE_KEY);
      if (raw) return Object.assign(defaults(), JSON.parse(raw));
    } catch (e) { /* stockage indisponible ou corrompu */ }
    return defaults();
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
  function highwaySign(leg, dest) {
    return h('div', { class: 'sign-highway' },
      h('div', { class: 'shields' },
        h('span', { class: 'shield-a', text: leg.road }),
        leg.euro.map((e) => h('span', { class: 'shield-e', text: e }))),
      h('div', { class: 'sign-dest', text: dest }),
      h('div', { class: 'sign-km', text: leg.km + ' km' }));
  }
  function speedSign(leg) {
    return leg.advisory
      ? h('div', { class: 'sign-advisory', title: 'Vitesse conseillée', text: leg.speed })
      : h('div', { class: 'sign-speed', title: 'Vitesse maximale', text: leg.speed });
  }
  function kmMarker(km, state) {
    return h('div', { class: 'km-marker ' + (state || '') }, h('span', { class: 'km-top' }), h('b', { text: km }), h('small', { text: 'km' }));
  }

  const currentVehicle = () => VEHICLES.find((v) => v.id === S.vehicle) || VEHICLES[0];

  /* ================= Écran : carte ================= */
  function renderHome() {
    if (S.cityIndex >= CITIES.length - 1) return renderFinish();
    let m = '<svg class="map" viewBox="0 0 920 760" role="img" aria-label="Carte du voyage en Europe">';
    m += '<rect width="920" height="760" rx="24" fill="#e8f4ea"/>';
    for (let i = 0; i < CITIES.length - 1; i++) {
      const a = CITIES[i], b = CITIES[i + 1];
      const done = i < S.cityIndex, next = i === S.cityIndex;
      m += `<line x1="${a.x}" y1="${a.y}" x2="${b.x}" y2="${b.y}" stroke="${done ? '#0055a4' : next ? '#f4a261' : '#b8c4bb'}" stroke-width="${next ? 14 : 10}" stroke-linecap="round" ${done ? '' : 'stroke-dasharray="2 18"'}/>`;
      if (next) {
        const mx = (a.x + b.x) / 2, my = (a.y + b.y) / 2;
        m += `<g transform="translate(${mx - 22},${my - 14})"><rect width="44" height="28" rx="5" fill="#d0021b" stroke="#fff" stroke-width="3"/><text x="22" y="20" font-size="17" font-weight="bold" fill="#fff" text-anchor="middle" font-family="Arial">${LEGS[i].road}</text></g>`;
      }
    }
    CITIES.forEach((c, i) => {
      const reached = i <= S.cityIndex;
      m += `<circle cx="${c.x}" cy="${c.y}" r="${i === S.cityIndex ? 16 : 11}" fill="${reached ? '#0055a4' : '#fff'}" stroke="#1d3557" stroke-width="4"/>`;
      const above = ['berlin', 'amsterdam', 'zurich', 'madrid'].includes(c.id);
      m += `<text x="${c.x}" y="${c.y + (above ? -24 : 38)}" font-size="24" font-weight="bold" text-anchor="middle" font-family="Arial" fill="${reached ? '#1d3557' : '#6c757d'}" paint-order="stroke" stroke="#e8f4ea" stroke-width="6">${c.name}</text>`;
    });
    const here = CITIES[S.cityIndex];
    m += `<g transform="translate(${here.x - 18},${here.y - 70}) rotate(0)">${vehicleTop(currentVehicle()).replace('<svg', '<svg width="36" height="81"')}</g>`;
    m += '</svg>';
    $('map').innerHTML = m;

    const leg = LEGS[S.cityIndex];
    const next = CITIES[S.cityIndex + 1];
    const box = $('next-leg');
    box.innerHTML = '';
    box.append(highwaySign(leg, next.name), speedSign(leg), kmMarker(0, 'done'));
    $('btn-go').textContent = S.leg ? '🚗 Continuer la route !' : '🚗 En route vers ' + next.name + ' !';
    show('home');
  }

  /* ================= Étape & questions ================= */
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
    if (S.cityIndex >= CITIES.length - 1) return renderFinish();
    if (!S.leg) S.leg = { game: chooseGame(), q: 0 };
    save();
    Sound.engine();
    show('game');
    nextQuestion();
  }

  function nextQuestion() {
    attempts = 0;
    locked = false;
    revealFn = null;
    cur = MathGen.question(S.leg.game, S.mentorNotion, S.cityIndex);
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
    const leg = LEGS[S.cityIndex];
    const box = $('leg-header');
    box.innerHTML = '';
    const markers = h('div', { class: 'markers', 'aria-label': `Question ${S.leg.q + 1} sur ${QUESTIONS_PER_LEG}` });
    for (let i = 0; i < QUESTIONS_PER_LEG; i++) {
      const km = Math.round((leg.km * (i + 1)) / QUESTIONS_PER_LEG);
      markers.append(kmMarker(km, i < S.leg.q ? 'done' : i === S.leg.q ? 'current' : ''));
    }
    box.append(highwaySign(leg, CITIES[S.cityIndex + 1].name), markers);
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
    setTimeout(advance, 1300);
  }

  function advance() {
    S.leg.q++;
    if (S.leg.q >= QUESTIONS_PER_LEG) arrive();
    else { save(); nextQuestion(); }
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

  function arrive() {
    S.cityIndex++;
    S.leg = null;
    S.stars += STARS_PER_CITY;
    const city = CITIES[S.cityIndex];
    if (!S.badges.includes(city.id)) S.badges.push(city.id);
    const fresh = newlyUnlocked();
    save();
    updateStars(true);
    Sound.badge();
    const scr = $('screen-arrival');
    scr.innerHTML = '';
    scr.append(
      h('p', { class: 'arrival-sub', text: 'Tu es arrivé à' }),
      h('h1', { class: 'arrival-city', text: city.name }),
      h('div', { class: 'badge-big', html: flagSVG(city.code) }),
      h('p', { class: 'arrival-badge', text: 'Badge ' + city.country + ' gagné !' }),
      h('p', { class: 'arrival-fact', text: city.fact }),
      h('p', { class: 'arrival-stars', text: '+' + STARS_PER_CITY + ' ★' }),
      fresh.length ? h('div', { class: 'unlock' },
        h('p', { text: '🎉 Nouveau véhicule au garage !' }),
        fresh.map((v) => h('div', { class: 'unlock-veh' }, svgEl(vehicleSide(v)), h('b', { text: v.name })))) : null,
      h('button', { type: 'button', class: 'big-btn', text: 'Continuer 🚗', onclick: () => { Sound.click(); renderHome(); } }));
    show('arrival');
  }

  function renderFinish() {
    const total = LEGS.reduce((s, l) => s + l.km, 0);
    const scr = $('screen-finish');
    scr.innerHTML = '';
    scr.append(
      h('h1', { class: 'arrival-city', text: 'Bravo, champion de la route !' }),
      h('p', { class: 'arrival-fact', text: `Tu as roulé ${total} km en Europe !` }),
      h('div', { class: 'badge-row' }, CITIES.map((c) => h('span', { class: 'badge-sm', title: c.name, html: flagSVG(c.code) }))),
      h('p', { class: 'arrival-stars', text: S.stars + ' ★' }),
      h('button', { type: 'button', class: 'big-btn', text: '🔁 Refaire le voyage', onclick: () => {
        S.cityIndex = 0; S.leg = null; S.tours++; save(); Sound.engine(); renderHome();
      } }));
    show('finish');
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
      h('button', { type: 'button', class: 'big-btn', text: '🗺️ Retour à la carte', onclick: renderHome }));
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
      h('p', { class: 'mentor-info', text: `Ville : ${CITIES[S.cityIndex].name} · Étoiles : ${S.stars} · Voyages finis : ${S.tours}` }),
      table,
      h('button', { type: 'button', class: 'danger-btn', text: 'Effacer toute la progression', onclick: (e) => {
        // Confirmation en deux clics (window.confirm est bloqué dans certains cadres).
        const btn = e.currentTarget;
        if (!btn.dataset.armed) { btn.dataset.armed = '1'; btn.textContent = 'Sûr ? Cliquer encore pour tout effacer'; return; }
        const muted = Sound.isMuted();
        S = defaults(); save(); Sound.setMuted(muted); updateStars(); closeMentor(); renderHome();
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

  $('btn-go').addEventListener('click', startLeg);
  $('btn-home').addEventListener('click', () => { Sound.click(); renderHome(); });
  $('btn-garage').addEventListener('click', () => { Sound.click(); renderGarage(); });
  $('btn-mute').addEventListener('click', () => { Sound.toggle(); refreshMute(); Sound.click(); });
  $('btn-mentor').addEventListener('click', openMentor);
  $('mentor-close').addEventListener('click', closeMentor);
  $('mentor').addEventListener('click', (e) => { if (e.target.id === 'mentor') closeMentor(); });

  document.addEventListener('keydown', (e) => {
    if (mentorOpen) { if (e.key === 'Escape') closeMentor(); return; }
    if (currentScreen !== 'game' || !S.leg || S.leg.game !== 'route' || !routeKeys) return;
    const onButton = e.target && e.target.tagName === 'BUTTON';
    if (e.key === 'ArrowLeft') { e.preventDefault(); routeKeys.move(-1); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); routeKeys.move(1); }
    else if (e.key === 'ArrowUp' || ((e.key === 'Enter' || e.key === ' ') && !onButton)) { e.preventDefault(); routeKeys.validate(); }
  });

  /* Démarrage */
  updateStars();
  refreshMute();
  renderHome();

  // Exposé pour les tests automatisés.
  ERM.App = { state: () => S, current: () => cur, renderHome, startLeg };
})();
