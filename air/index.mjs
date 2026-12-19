import { read, begin, tick, land, validate, search, planes, byId, cities, flight } from './state.mjs';
import { chart, stamp, earth } from './map.mjs';
import { scene } from './scene.mjs';
import { scenery } from './postcard.mjs';
import css from './style.css';
const style = document.createElement('style');
style.textContent = css;
document.head.append(style);
const { Sound } = window.ERM;
const labels = ['Petit avion à hélice', 'Bimoteur', 'Avion de ligne', 'Gros-porteur'];
const km = (n) => n.toLocaleString('fr-FR') + ' km';
function badge(c, local) {
  if (local) return local.replace('class="flag"', 'class="air-flag"');
  const flag = {
    FR: '<rect width="20" height="40" fill="#002395"/><rect x="40" width="20" height="40" fill="#ed2939"/>',
    JP: '<circle cx="30" cy="20" r="12" fill="#bc002d"/>',
    KH: '<rect width="60" height="40" fill="#032ea1"/><rect y="10" width="60" height="20" fill="#e00025"/><path fill="white" d="M16 28v-2h2v-2h2v-4h1l2-5 2 5h2l3-9 3 9h2l2-5 2 5h1v4h2v2h2v2Z"/><path stroke="#b2102d" d="M19 25h22M23 21v3m4-3v3m3-4v4m3-3v3m4-3v3"/>',
  }[c.iso];
  return flag
    ? '<svg class="air-flag" aria-hidden="true" viewBox="0 0 60 40">' + flag + '</svg>'
    : '<b class="air-iso">' + c.iso + '</b>';
}
function planeIcon(i) {
  return `<svg viewBox="0 0 100 74" aria-hidden="true"><g transform="rotate(-25 50 37)" fill="currentColor">
 <path d="M38 35L${i < 2 ? '32 3h12l13' : '19 3h8l35'} 30v8L${i < 2 ? '44 71H32' : '27 71H19'}Z"/>
 <path d="M9 35L5 22h7l12 12v6L12 52H5l4-13Z"/>
 ${Array.from({ length: [0, 2, 2, 4][i] }, (_, j) => `<rect x="${i === 1 ? 41 : j < 2 ? 46 : 32}" y="${(j % 2 ? 47 : 21) + (j < 2 ? 0 : j % 2 ? 10 : -10)}" rx="3" width="15" height="6"/>`).join('')}
 <ellipse cx="46" cy="37" rx="43" ry="${[5, 5, 6, 8][i]}"/><path stroke="#058ebc" stroke-width="3" d="M19 37h45m10 -4v8"/>
 ${i ? '' : '<ellipse cx="90" cy="37" rx="2" ry="15"/>'}</g></svg>`;
}
function wind() {
  let ctx, gain;
  return {
    start() {
      if (ctx || Sound.isMuted()) return;
      try {
        ctx = new AudioContext();
        const source = ctx.createBufferSource(),
          filter = ctx.createBiquadFilter(),
          buf = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
        const data = buf.getChannelData(0);
        for (let i = 0; i < data.length; i++) data[i] = Math.random() * 2 - 1;
        filter.frequency.value = 550;
        gain = ctx.createGain();
        gain.gain.value = 0;
        source.buffer = buf;
        source.loop = true;
        source.connect(filter).connect(gain).connect(ctx.destination);
        source.start();
      } catch {}
    },
    volume(v) {
      if (gain) gain.gain.setTargetAtTime(Sound.isMuted() ? 0 : v, ctx.currentTime, 0.08);
    },
    close() {
      ctx?.close();
      ctx = gain = null;
    },
  };
}
function create(host) {
  const { root, state, free } = host,
    $ = (id) => root.querySelector('#air-' + id);
  const globe = earth(),
    events = new AbortController(),
    audio = wind(),
    g = window.TravelWorld?.graphics;
  const param = new URLSearchParams(location.search).get('v7');
  let profile = g?.options.includes(param) ? param : g?.choice() || 'auto';
  let from = byId.get(state.leg?.from || host.origin || state.current),
    to = byId.get(state.leg?.to || (from.iso === 'KH' ? 'air-JP' : 'air-KH'));
  let route,
    atlas,
    view,
    frame,
    waiting = false,
    paused = false,
    previous = 0,
    lastSave = 0,
    speed = 1,
    dead = false,
    lost = false,
    opened = false;
  const calc = () => (route = flight.route(from, to, 480));
  const listen = (target, type, f) => target.addEventListener(type, f, { signal: events.signal });
  const btn = (id, text, cls = '') =>
    `<button id="air-${id}" class="${cls}" type="button">${text}</button>`;
  const click = (id, fn) =>
    ($(id).onclick = () => {
      if (!dead) fn();
    });
  const options = (arr, selected) =>
    arr.map((v) => `<option value="${v}" ${v === selected ? 'selected' : ''}>${v}</option>`).join('');
  const subtitle = () => (free ? 'Balade libre' : host.creative ? 'Créatif' : 'Mode Libre');
  const muteText = () => (Sound.isMuted() ? 'Son coupé' : 'Son actif');
  function header(map) {
    return `<div class="air-bar"><div class="air-dark air-brand">${btn('home', '⌂ <span>Accueil</span>')} <b>✈ Monde <small>${subtitle()}</small></b></div>
   <div class="air-dark air-tools">${map ? btn('album', '▤ Album · ' + state.cards.length) : btn('map', 'Carte')}
   ${btn('mute', muteText())}<select id="air-quality" aria-label="Graphismes">${options(['auto', 'low', 'high', 'ultra'], profile)}</select></div></div>`;
  }
  function actions() {
    click('home', host.home);
    $('home').ariaLabel = 'Accueil';
    click('mute', () => {
      host.mute();
      if (view) audio.start();
      $('mute').textContent = muteText();
      volume();
    });
    $('quality').onchange = (e) => {
      profile = e.target.value;
      try {
        localStorage.setItem(g.key, profile);
      } catch {}
      if (view && state.leg) {
        makeScene();
        previous = 0;
      }
    };
  }
  function cleanup() {
    atlas?.dispose();
    atlas = null;
    view?.dispose();
    view = null;
    cancelAnimationFrame(frame);
    audio.close();
    Sound.stopSpeak();
  }
  function map() {
    cleanup();
    host.screen();
    calc();
    paused = false;
    const resume = !!state.leg;
    root.innerHTML = `<div class="air-map"><canvas id="air-earth" aria-label="Planisphère"></canvas>
  <div class="air-zoom air-dark">${btn('plus', '+')}${btn('minus', '−')}${btn('fit', '◎')}</div>
  <small class="air-source">Natural Earth · contours indicatifs</small></div>
  ${header(true)}
  <aside class="air-dark air-panel">
  <button id="air-fold" aria-expanded="true">${from.city} → ${to.city} ⌄</button>
  <div class="air-scroll">
  <div class="air-row"><b>MON VOL</b>${btn('speak', '▷ Écouter')}</div>
  ${[from, to].map((c, i) => `<button class="air-city" id="air-${i ? 'to' : 'from'}" ${resume ? 'disabled' : ''}>${badge(c, host.flag(c.iso))}<span><small>${i ? 'Destination' : 'Départ'} · ${c.country}</small><strong>${c.city}</strong></span>${resume ? '' : '<b>⌕</b>'}</button>${c.note ? `<small class="air-note">${c.note}</small>` : ''}`).join('')}
  <div class="air-distance"><div>Distance à vol d’oiseau<strong>${km(route.km)}</strong></div><div>Temps de jeu<strong>${Math.floor((route.seconds + 8) / 60)} min ${(route.seconds + 8) % 60} s</strong></div></div>
  <small>À ×1, hors pauses · ${free ? 'Sans défis' : resume ? state.leg.q + ' / 3 défis réussis' : '3 défis de maths'}</small>
  <h3>Choisis ton avion</h3><div class="air-hangar">${planes.map((p, i) => `<button aria-label="${p} · ${labels[i]}" aria-pressed="${p === state.plane}" ${resume ? 'disabled' : ''}>${planeIcon(i)}${p}</button>`).join('')}</div>
  <small id="air-plane">${labels[planes.indexOf(state.plane)]}</small>
  </div>
  ${btn('go', resume ? 'Reprendre le vol' : 'Décoller ✈', 'air-gold')}
  ${btn('back', free ? 'Quitter la balade' : 'Reprendre la route')}
  </aside>`;
    actions();
    $('speak').hidden = !Sound.canSpeak();
    click('back', host.back);
    click('album', () => album());
    click('speak', () =>
      Sound.speak(
        `De ${from.city}, ${from.country}, à ${to.city}, ${to.country}. ${to.note || ''} ${km(route.km)} à vol d’oiseau. ${free ? 'Sans défi.' : 'Trois défis de maths.'}`,
      ),
    );
    click('fold', () => {
      const folded = root.querySelector('aside').classList.toggle('folded');
      $('fold').ariaExpanded = String(!folded);
    });
    click('from', () => picker(true));
    click('to', () => picker(false));
    root.querySelectorAll('.air-hangar button').forEach(
      (el, i) =>
        (el.onclick = () => {
          if (resume) return;
          state.plane = planes[i];
          host.save();
          $('plane').textContent = labels[i];
          for (const button of el.parentNode.children)
            button.setAttribute('aria-pressed', String(el === button));
        }),
    );
    atlas = chart($('earth'), globe, from, to, route, state.leg?.t, (list) => {
      if (!resume) picker(false, list);
    });
    for (const [id, title, f] of [
      ['plus', 'Zoom avant', () => atlas.zoom(1.5)],
      ['minus', 'Zoom arrière', () => atlas.zoom(2 / 3)],
      ['fit', 'Recentrer', () => atlas.fit()],
    ]) {
      $(id).ariaLabel = title;
      click(id, f);
    }
    click('go', () => {
      if (opened) return;
      if (!resume && !begin(state, from.id, to.id)) return;
      opened = true;
      host.save();
      host.startLeg();
    });
  }
  function modal(html, close) {
    const el = document.createElement('dialog');
    el.className = 'air-dialog air-dark';
    el.innerHTML = html;
    root.append(el);
    el.onclose = () => {
      el.remove();
      if (!dead) close?.();
    };
    el.showModal();
    return el;
  }
  function picker(start, list) {
    const other = start ? to : from;
    const choose = (c) => {
      if (c === other) return;
      if (start) from = c;
      else to = c;
      map();
      $(start ? 'from' : 'to').focus({ preventScroll: true });
    };
    if (list?.length === 1) return choose(list[0]);
    const dlg =
      modal(`<div class="air-row"><h2>${start ? 'Départ' : 'Destination'}</h2>${btn('close', 'Fermer')}</div>
   <input type="search" id="air-search" aria-label="Pays ou capitale" placeholder="Cherche un pays ou une capitale…" autofocus>
   <select id="air-region" aria-label="Région">${options([...(list ? ['Sur la carte'] : []), 'Monde', ...new Set(cities.map((c) => c.region))])}</select>
   <div id="air-results"></div>`);
    click('close', () => dlg.close());
    function results() {
      const region = $('region').value;
      const filtered = search(
        $('search').value,
        ['Monde', 'Sur la carte'].includes(region) ? '' : region,
      ).filter((c) => region !== 'Sur la carte' || list.includes(c));
      $('results').innerHTML =
        filtered
          .map(
            (c) =>
              `<button class="air-city" data-id="${c.id}" ${c === other ? 'disabled' : ''}>${badge(c, host.flag(c.iso))}<span>${c.country}<small>${c.city}</small></span>${state.cards.includes(c.id) ? '✓' : ''}</button>`,
          )
          .join('') || 'Aucun résultat';
      $('results').scrollTop = 0;
      for (const button of $('results').children)
        button.onclick = () => choose(byId.get(button.dataset.id));
    }
    $('search').oninput = () => {
      if ($('region').value === 'Sur la carte') $('region').value = 'Monde';
      results();
    };
    $('region').onchange = results;
    results();
  }
  function album() {
    const dlg = modal(`<div class="air-row"><h2>Album Monde</h2>${btn('close', 'Fermer')}</div>
    <p>${state.cards.length} / 195 pays · ${km(state.km)} en avion</p>
    <div id="air-results">${
      state.cards
        .map((id) => {
          const c = byId.get(id);
          return `<button data-id="${id}" class="air-city">${badge(c, host.flag(c.iso))}${c.country} · ${c.city}</button>`;
        })
        .join('') || 'Ta première carte t’attend à l’arrivée !'
    }</div>`);
    click('close', () => dlg.close());
    for (const el of $('results').children)
      el.onclick = () => {
        const c = byId.get(el.dataset.id);
        const detail = modal(card(c) + btn('return', 'Retour à l’album'));
        stamp(detail.querySelector('canvas:not(.air-scene)'), c);
        scenery(detail.querySelector('.air-scene'), c);
        click('return', () => detail.close());
      };
  }
  function card(c, arrival = false) {
    return `<article class="air-card"><div class="air-row">${badge(c, host.flag(c.iso))} <b>TOUR DU MONDE</b></div>
    <canvas class="air-scene" width="480" height="150" aria-hidden="true"></canvas>
    <canvas width="240" height="240"></canvas><h2>${c.city}</h2><strong>${c.country}</strong>
    <p>${c.city} se trouve en ${c.region}. ${c.note || ''}</p>
    ${arrival ? `<b>${from.city} → ${c.city} · ${km(route.km)}</b>` : ''}
    <div class="air-stamp">✈ VISITÉ · ${c.iso}</div></article>`;
  }
  function postcard() {
    host.screen();
    waiting = true;
    audio.close();
    opened = false;
    $('controls').hidden = true;
    const dlg = modal(
      `${card(to, true)}${btn('continue', 'Continuer', 'air-gold')}${btn('album', 'Voir l’album')}`,
      () => {
        if (!dead) {
          from = to;
          to = byId.get(from.iso === 'JP' ? 'air-FR' : 'air-JP');
          map();
        }
      },
    );
    stamp(dlg.querySelector('canvas:not(.air-scene)'), to);
    scenery(dlg.querySelector('.air-scene'), to);
    click('continue', () => dlg.close());
    click('album', album);
  }
  function makeScene() {
    view?.dispose();
    view = null;
    const canvas = document.createElement('canvas');
    canvas.id = 'air-sky';
    $('sky').replaceWith(canvas);
    const quality = lost || ['off', '0'].includes(param) ? null : profile === 'auto' ? g?.auto() : profile;
    const fallback = () => {
      if (dead || !canvas.isConnected || !state.leg) return;
      lost = true;
      pause(true);
      makeScene();
      $('status').textContent = 'Mode 2D · ' + $('status').textContent;
    };
    try {
      view = scene(canvas, quality, planes.indexOf(state.plane), fallback, { from, to, route, cities, plane: state.plane });
    } catch (e) {
      if (!quality) throw e;
      console.warn('Vol en 2D', e);
      lost = true;
      return makeScene();
    }
    if ($('view')) $('view').hidden = !view.setView;
    draw();
  }
  function draw() {
    const l = state.leg;
    if (!view || !l) return;
    view.draw(l, waiting);
    $('progress').value = l.t;
    // Phase précise de la scène 3D (montée, croisière, descente…), sinon la phase du vol.
    const fine = { roll: 'Décollage', climb: 'Montée', cruise: 'Croisière', descent: 'Descente', final: 'Approche', rollout: 'Atterrissage' };
    const phase =
      l.phase === 'exercise'
        ? 'Défi ' + (l.q + 1) + ' / 3'
        : l.phase === 'arrival'
          ? 'Bienvenue !'
          : fine[view.phase?.()] || { takeoff: 'Décollage', landing: 'Atterrissage', flight: 'En vol' }[l.phase];
    const left = Math.round(route.km * (1 - l.t));
    $('status').textContent = phase + ' · ' + (left > 0 ? left.toLocaleString('fr-FR') + ' km restants' : 'arrivé') + ' · ' + Math.floor(l.t * 100) + ' %';
  }
  function volume() {
    audio.volume(
      paused || document.hidden || waiting ? 0 : window.speechSynthesis?.speaking ? 0.015 : 0.135,
    );
  }
  function pause(v) {
    paused = v;
    previous = 0;
    volume();
    $('pause').textContent = paused ? 'Reprendre' : 'Pause';
    $('skip').disabled = paused;
  }
  function step(now, skip = false) {
    cancelAnimationFrame(frame);
    if (dead || waiting || !state.leg) return;
    if (!paused && !document.hidden) {
      tick(state.leg, route.seconds, previous ? (now - previous) / 1000 : 0, speed, skip, free);
      previous = now;
      if (state.leg.phase !== 'exercise') draw();
      if (state.leg.phase === 'arrival') return host.arrive();
      if (now - lastSave > 1000 || state.leg.phase === 'exercise') {
        lastSave = now;
        host.save();
        volume();
      }
      if (state.leg.phase === 'exercise') {
        waiting = true;
        volume();
        $('controls').hidden = true;
        $('map').disabled = true;
        draw();
        host.challenge();
        return;
      }
    }
    if (!paused && !document.hidden) frame = requestAnimationFrame(step);
  }
  function present() {
    host.screen();
    waiting = false;
    previous = 0;
    if (!view) {
      atlas?.dispose();
      atlas = null;
      root.innerHTML = `<canvas id="air-sky"></canvas>${header(false)}
    <div class="air-dark air-track"><b>${from.city} → ${to.city}</b><progress id="air-progress" max="1"></progress><span id="air-status"></span></div>
    <div id="air-controls" class="air-dark">${btn('pause', 'Pause')}<select id="air-speed" aria-label="Vitesse">${[1, 2, 5, 10].map((v) => `<option value="${v}">×${v}</option>`).join('')}</select>${btn('skip', 'Passer ▸')}${btn('view', '◉ Arrière')}</div>`;
      actions();
      makeScene();
      audio.start();
      click('pause', () => {
        pause(!paused);
        if (!paused) step(performance.now());
      });
      click('skip', () => step(performance.now(), true));
      // Trois angles de caméra (3D uniquement), changement en douceur.
      const names = { rear: 'Arrière', side: 'Côté', pano: 'Panorama' };
      const label = () => {
        $('view').textContent = '◉ ' + names[view?.view?.() || 'rear'];
        $('view').ariaLabel = 'Changer de vue de caméra (' + $('view').textContent.slice(2) + ')';
      };
      $('view').hidden = !view?.setView;
      label();
      click('view', () => {
        const order = Object.keys(names),
          next = order[(order.indexOf(view.view()) + 1) % order.length];
        view.setView(next);
        label();
        if (paused) draw();
      });
      $('speed').value = speed;
      $('speed').onchange = (e) => {
        speed = Number(e.target.value);
        previous = 0;
      };
      click('map', () => {
        if (waiting) return;
        opened = false;
        host.save();
        map();
      });
    }
    $('controls').hidden = false;
    $('map').disabled = false;
    pause(false);
    step(performance.now());
  }
  function open() {
    document.body.classList.add('air-open');
    document.querySelector('header')?.setAttribute('inert', '');
    listen(document, 'visibilitychange', () => {
      previous = 0;
      volume();
      if (document.hidden) {
        cancelAnimationFrame(frame);
        host.save();
      } else if (view && !paused && !waiting) step(performance.now());
    });
    listen(window, 'pagehide', () => {
      previous = 0;
      host.save();
    });
    listen(window, 'resize', draw);
    map();
  }
  return {
    open,
    free,
    present,
    postcard,
    leg: () => state.leg,
    validated: () => validate(state.leg),
    land: () => land(state, state.leg, free),
    dispose() {
      dead = true;
      globe.width = 0;
      host.save();
      events.abort();
      cleanup();
      root.replaceChildren();
      document.querySelector('header')?.removeAttribute('inert');
      document.body.classList.remove('air-open');
    },
  };
}
window.ERM.Air = { create, read };
