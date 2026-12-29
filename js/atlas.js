/* The atlas owns only the view and a proposed destination. App owns the trip. */
(() => {
  const tiles = new URL('../assets/maps/', document.currentScript.src);
  const views = new WeakMap();
  const observers = new Map();
  // Le cadrage appartient à la vue, jamais aux données enregistrées du voyage.
  function connect(container, h, leg) {
    const svg = container.querySelector('svg.map');
    const schedule = labels(svg, container.id);
    navigation(svg, h, schedule, leg);
    schedule();
    return schedule;
  }
  // Étiquettes en pixels écran, même quand le repère du SVG change.
  function labels(svg, slot) {
    let frame;
    const compact = svg.classList.contains('map-mini');
    const ctx = document.createElement('canvas').getContext('2d');
    const car = svg.querySelector('.map-car');
    const carTransform = car?.getAttribute('transform');
    const initialWidth = svg.viewBox.baseVal.width;
    // Le groupe extérieur reste piloté par l'animation de progression.
    const marker = compact && car && document.createElementNS(svg.namespaceURI, 'g');
    if (marker) {
      marker.append(...car.childNodes);
      car.append(marker);
    }
    if (compact && initialWidth < 65) svg.classList.add('local-detail');
    const rows = Array.from(svg.querySelectorAll('.town'), (town) => {
      const id = town.dataset.id,
        text = town.querySelector('text');
      const dot = town.querySelector('circle:not(.start-ring)');
      const x = dot.cx.baseVal.value,
        y = dot.cy.baseVal.value;
      const button = svg.querySelector('[data-city="' + id + '"]:is(.city-btn,.pc-btn)');
      const line = document.createElementNS(svg.namespaceURI, 'line');
      line.classList.add('leader');
      const guide = line.cloneNode();
      guide.classList.add('guide');
      town.prepend(line, guide);
      const name = text.textContent;
      const visited = town.classList.contains('visited');
      if (visited && !compact) text.textContent = '✓ ' + name;
      dot.setAttribute('aria-label', name);
      const title = document.createElementNS(svg.namespaceURI, 'title');
      title.textContent = name;
      town.prepend(title);
      if (button?.matches('.pc-btn'))
        text.addEventListener('click', () => button.dispatchEvent(new MouseEvent('click')));
      return {
        id,
        town,
        text,
        dot,
        x,
        y,
        button,
        line,
        guide,
        visited,
        current: town.classList.contains('current'),
      };
    });
    let focus;
    function draw() {
      if (!svg.isConnected || !svg.clientWidth) return;
      const { a: k, e, f } = svg.getScreenCTM(),
        box = svg.getBoundingClientRect();
      const left = e - box.left,
        top = f - box.top,
        W = box.width,
        H = box.height;
      const font = compact
        ? Math.min(15, Math.max(11, W / 22))
        : Math.min(17, Math.max(13, Math.round(Math.min(W, H) / 39)));
      ctx.font = 'bold ' + font + 'px Arial';
      if (marker) marker.setAttribute('transform', 'scale(' + svg.viewBox.baseVal.width / initialWidth + ')');
      const occupied = [];
      const overlaps = (x, y, w, h) =>
        occupied.some((b) => Math.abs(b.x - x) < b.w + w + 3 && Math.abs(b.y - y) < b.h + h + 2);
      const parked = car && !compact && !svg.matches('.map-travel');
      if (car && !compact)
        car.setAttribute('transform', carTransform + ' scale(' + Math.min(1.05, Math.max(0.49, k)) / k + ')');
      // Sur les cartes denses, réserver aussi le contour réel du véhicule à l’arrêt.
      if (parked) {
        const rect = car.getBoundingClientRect();
        occupied.push({ x: rect.left - box.left + rect.width / 2, y: rect.top - box.top + rect.height / 2,
          w: rect.width / 2, h: rect.height / 2 });
      }
      for (const row of rows) {
        row.picked = row.town.classList.contains('picked');
        row.priority =
          row === focus
            ? 6
            : row.current
              ? 5
              : row.picked
                ? 4
                : row.town.matches('.reachable')
                  ? 3
                  : row.visited
                    ? 2
                    : 1;
      }
      const ordered = [...rows].sort((a, b) => Number(b.current) - Number(a.current));
      for (const row of ordered) {
        const { id, x, y, button, town, text, dot, line, current, picked } = row;
        const ax = left + x * k,
          ay = top + y * k;
        if (compact) {
          // Réserver le centre de la carte au véhicule pendant toute l’animation.
          const width = Math.min(W - 8, ctx.measureText(text.textContent).width);
          const cx = Math.max(width / 2 + 4, Math.min(W - width / 2 - 4, ax));
          const above = rows[0].y === rows[1].y ? current : y === Math.min(...rows.map((r) => r.y));
          text.setAttribute('x', x + (cx - ax) / k);
          text.setAttribute('y', y + ((above ? font + 4 : H - 5) - ay) / k);
          text.setAttribute('textLength', width / k);
          text.setAttribute('lengthAdjust', 'spacingAndGlyphs');
          text.style.fontSize = font / k + 'px';
          text.style.display = ax < 0 || ax > W || ay < 0 || ay > H ? 'none' : '';
          dot.setAttribute('r', 5 / k);
          continue;
        }
        const vehicle = current && parked;
        const w = vehicle ? Math.min(38, Math.max(18, 36 * k)) : picked ? 9 : 6;
        const h = vehicle ? Math.min(21, Math.max(10, 18 * k)) : w;
        let dx = 0,
          dy = 0;
        // Ancre réelle conservée. Décaler seulement la pastille dans les groupes serrés.
        if (!current && overlaps(ax, ay, w, h)) {
          const side = id === 'strasbourg' ? -1 : 1;
          outer: for (let r = 12; r <= 60; r += 6)
            for (const angle of [0, 0.8, -0.8, 1.57, -1.57, 2.4, -2.4, 3.14]) {
              const u = side * r * Math.cos(angle),
                v = r * Math.sin(angle);
              if (!overlaps(ax + u, ay + v, w, h)) {
                dx = u;
                dy = v;
                break outer;
              }
            }
        }
        row.px = ax + dx;
        row.py = ay + dy;
        row.w = w;
        row.h = h;
        const translate = 'translate(' + dx / k + ' ' + dy / k + ')';
        town.setAttribute('transform', translate);
        const scale = 'translate(' + x + ' ' + y + ') scale(' + 1 / k + ') translate(' + -x + ' ' + -y + ')';
        dot.setAttribute('r', (picked ? 7 : current ? 8 : 4.5) / k);
        const lock = town.querySelector('.padlock');
        if (lock) lock.setAttribute('transform', 'translate(' + x + ' ' + y + ') scale(' + 0.7 / k + ')');
        if (button) {
          button.setAttribute('transform', translate + ' ' + scale);
          button.lastElementChild.setAttribute('r', current ? 12 : picked ? 12 : 9);
          button.querySelector('.ring')?.setAttribute('r', picked ? 10 : 7);
          button.classList.toggle('picked', picked);
        }
        line.setAttribute('x1', x - dx / k);
        line.setAttribute('y1', y - dy / k);
        line.setAttribute('x2', x);
        line.setAttribute('y2', y);
        line.classList.toggle('selected', picked);
        occupied.push({ x: row.px, y: row.py, w, h });
        row.guide.style.display = 'none';
        text.style.display = 'none';
      }
      if (compact) return;
      ordered.sort((a, b) => b.priority - a.priority);
      for (const row of ordered) {
        const { px, py, text, id } = row;
        if (px < 0 || py < 0 || px > W || py > H) continue;
        const w = ctx.measureText(text.textContent).width / 2 + 3,
          h = font * 0.57 + 2;
        const side = id === 'strasbourg' || px > W * 0.76 ? -1 : 1;
        const dirs = [
          [side, 0],
          [-side, 0],
          [0, -1],
          [0, 1],
          [side, -1],
          [side, 1],
          [-side, -1],
          [-side, 1],
        ];
        function place(x, y) {
          if (x < w + 2 || x > W - w - 2 || y < h + 2 || y > H - h - 2 || overlaps(x, y, w, h)) return false;
          const tx = row.x + (x - px) / k,
            ty = row.y + (y - py) / k;
          text.setAttribute('x', tx);
          text.setAttribute('y', ty + (font * 0.35) / k);
          text.style.fontSize = font / k + 'px';
          text.style.display = '';
          occupied.push({ x, y, w, h });
          const dx = Math.max(0, Math.abs(x - px) - w),
            dy = Math.max(0, Math.abs(y - py) - h);
          if (Math.hypot(dx, dy) > 14) {
            const guide = row.guide;
            guide.setAttribute('x1', row.x);
            guide.setAttribute('y1', row.y);
            guide.setAttribute('x2', row.x + (Math.sign(x - px) * dx) / k);
            guide.setAttribute('y2', row.y + (Math.sign(y - py) * dy) / k);
            guide.style.display = '';
          }
          return true;
        }
        if (dirs.some(([u, v]) => place(px + u * (row.w + w + 4), py + v * (row.h + h + 3)))) continue;
        // Dans une zone dense, le nom prioritaire peut être relié par un trait.
        const reach = row.priority >= 4 ? 130 : row.priority === 3 ? 45 : 22;
        outer: for (let r = 12; r <= reach; r += 6) {
          for (let offset = 0; offset <= r; offset += 6)
            for (const sign of [-1, 1]) {
              const x = Math.min(W - w - 3, Math.max(w + 3, px + sign * offset));
              if (
                place(x, py - r) ||
                place(x, py + r) ||
                place(px + sign * r, py + offset) ||
                place(px + sign * r, py - offset)
              )
                break outer;
            }
        }
      }
    }
    const schedule = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(draw);
    };
    for (const row of compact ? [] : rows) {
      const target = row.button || row.dot;
      if (!row.button) {
        target.setAttribute('tabindex', '0');
        target.addEventListener('click', () => {
          focus = row;
          schedule();
        });
      }
      for (const event of ['focus', 'pointerenter'])
        target.addEventListener(event, () => {
          if (row.text.style.display === 'none') {
            focus = row;
            schedule();
          }
        });
    }
    svg.addEventListener('click', (event) => {
      if (event.target.closest('.city-btn,.pc-btn,.city-label')) return;
      const box = svg.getBoundingClientRect();
      let nearest = null,
        distance = 19;
      for (const row of rows) {
        const d = Math.hypot(event.clientX - box.left - row.px, event.clientY - box.top - row.py);
        if (d < distance) {
          nearest = row;
          distance = d;
        }
      }
      focus = nearest;
      schedule();
    });
    observers.get(slot)?.disconnect();
    const observer = new ResizeObserver(schedule);
    observers.set(slot, observer);
    observer.observe(svg);
    return (reset = false) => {
      if (reset) focus = null;
      schedule();
    };
  }

  function navigation(svg, h, schedule, leg) {
    const view = svg.viewBox.baseVal;
    const initial = [view.x, view.y, view.width, view.height];
    const bounds = initial;
    const pointers = new Map();
    const tools = leg ? null : document.getElementById('atlas-tools');
    let dragged = false,
      previous;
    const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
    function set(x, y, w, h) {
      const [left, top, width, height] = bounds;
      schedule();
      view.width = w;
      view.height = h;
      if (w >= width - 0.01) {
        if (leg) views.delete(leg);
        view.x = left;
        view.y = top;
        return;
      }
      view.x = clamp(x, left - 0.06 * width, left + 1.06 * width - w);
      view.y = clamp(y, top - 0.06 * height, top + 1.06 * height - h);
      if (leg) views.set(leg, [view.x, view.y, w, h]);
    }
    if (leg) {
      if (views.has(leg)) set(...views.get(leg));
      svg.addEventListener('dblclick', () => set(...initial));
    }
    function zoom(factor, point) {
      const ratio = clamp(view.width / factor, initial[2] / 5, bounds[2]) / view.width;
      const p = point
        ? new DOMPoint(point.x, point.y).matrixTransform(svg.getScreenCTM().inverse())
        : { x: view.x + view.width / 2, y: view.y + view.height / 2 };
      set(
        p.x + (view.x - p.x) * ratio,
        p.y + (view.y - p.y) * ratio,
        view.width * ratio,
        view.height * ratio,
      );
    }
    const button = (text, label, onclick) =>
      h('button', { type: 'button', text, title: label, 'aria-label': label, onclick });
    tools?.replaceChildren(
      button('+', 'Agrandir', () => zoom(1.45)),
      button('−', 'Réduire', () => zoom(1 / 1.45)),
      button('⤢', 'Recentrer', () => set(...initial)),
    );
    svg.addEventListener(
      'wheel',
      (e) => {
        e.preventDefault();
        zoom(Math.exp(clamp(-e.deltaY * 0.002, -0.5, 0.5)), e);
      },
      { passive: false },
    );
    function gesture() {
      const [a, b = a] = pointers.values();
      return a && { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2, d: Math.hypot(a.x - b.x, a.y - b.y) };
    }
    svg.addEventListener('pointerdown', (e) => {
      if (e.button !== 0) return;
      if (!pointers.size) dragged = false;
      pointers.set(e.pointerId, e);
      previous = gesture();
      if (pointers.size > 1) dragged = true;
      e.target.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove', (e) => {
      if (!pointers.has(e.pointerId)) return;
      pointers.set(e.pointerId, e);
      const cur = gesture(),
        dx = cur.x - previous.x,
        dy = cur.y - previous.y;
      if (!dragged && Math.hypot(dx, dy) < 6) return;
      dragged = true;
      const k = svg.getScreenCTM().a;
      set(view.x - dx / k, view.y - dy / k, view.width, view.height);
      if (previous.d && cur.d) zoom(cur.d / previous.d, cur);
      previous = cur;
    });
    for (const event of ['pointerup', 'pointercancel', 'lostpointercapture'])
      svg.addEventListener(event, (e) => {
        pointers.delete(e.pointerId);
        previous = gesture();
      });
    svg.addEventListener(
      'click',
      (e) => {
        if (dragged && e.detail) {
          e.stopImmediatePropagation();
          e.preventDefault();
        }
      },
      true,
    );
    svg.addEventListener('focusin', (e) => {
      if (!e.target.matches(':focus-visible') || view.width >= bounds[2] - 1) return;
      const dot = e.target.matches('circle') ? e.target : e.target.querySelector('circle');
      if (dot)
        set(
          dot.cx.baseVal.value - view.width / 2,
          dot.cy.baseVal.value - view.height / 2,
          view.width,
          view.height,
        );
    });
  }

  function mount({
    h,
    map,
    panel,
    options,
    previousView,
    origin,
    resume,
    fuel,
    transport,
    distText,
    routeName,
    pickStart,
    chooseDestination,
    startLeg,
  }) {
    const svg = map.querySelector('svg.map');
    const schedule = connect(map, h);
    const select = h('select', {
      'aria-label': origin ? 'Destination' : 'Point de départ',
      class: 'atlas-select',
    });
    if (!origin) options.sort((a, b) => a.city.name.localeCompare(b.city.name, 'fr'));
    for (const { city } of options) select.append(h('option', { value: city.id, text: city.name }));
    const facts = h('div', { class: 'atlas-facts', 'aria-live': 'polite' });
    const caption = h(
      'label',
      { class: 'atlas-label' },
      origin ? 'Depuis ' + origin.name : 'Point de départ',
      select,
    );
    const launch =
      panel.querySelector('#btn-continue') ||
      h('button', {
        type: 'button',
        onclick: () => (origin ? chooseDestination(select.value) : pickStart(select.value)),
      });
    launch.classList.add('atlas-go');
    launch.textContent = resume
      ? 'Continuer le trajet'
      : !origin
        ? 'Choisir ce départ'
        : transport === 'car'
          ? 'Prendre la route'
          : transport === 'walk'
            ? 'Partir à pied'
            : 'Partir à vélo';
    if (resume) select.disabled = true;
    const list = panel.querySelector('.dest-list');
    const actions = h('div', { class: 'atlas-actions' });
    for (const btn of panel.querySelectorAll('.album-btn,.change-start')) {
      btn.title = btn.textContent;
      btn.textContent =
        btn.id === 'btn-album'
          ? 'Album ' + (btn.textContent.match(/\(\d+\)/)?.[0] || '')
          : btn.id === 'btn-progress' ? 'Mes progrès' : 'Changer de départ';
      actions.append(btn);
    }
    const legend = h(
      'div',
      { class: 'atlas-key' },
      h('span', { text: '● Accessible' }),
      h('span', { text: '✓ Visitée' }),
    );
    if (svg.querySelector('.locked')) legend.append(h('span', { text: '▣ Bloquée' }));
    const trip = h('section', { class: 'atlas-trip' }, caption, facts, launch);
    panel.prepend(trip);
    if (list) list.prepend(h('strong', { text: 'Départs directs' }));
    panel.append(legend, actions);
    const preview = (id) => {
      const choice = options.find((o) => o.city.id === id);
      if (!choice) return;
      const { city, route } = choice;
      select.value = id;
      schedule(true);
      facts.replaceChildren(h('span', { text: city.country === 'Alsace' ? 'France' : city.country }));
      if (route) facts.append(h('strong', { text: distText(route.km), title: routeName(route) }));
      if (fuel !== null)
        facts.append(
          h('span', {
            class: 'atlas-fuel' + (fuel < 25 ? ' low' : ''),
            text: '⛽ ' + fuel + ' %',
            'aria-label': 'Carburant ' + fuel + ' %',
          }),
        );
      svg
        .querySelectorAll('.town,.route-lit')
        .forEach((el) => el.classList.toggle('picked', (el.dataset.id || el.dataset.target) === id));
      list?.querySelectorAll('button').forEach((b) => b.classList.toggle('picked', b.dataset.city === id));
    };
    select.onchange = () => preview(select.value);
    for (const btn of list?.querySelectorAll('button') || []) {
      btn.onfocus = () => preview(btn.dataset.city);
    }
    for (const label of svg.querySelectorAll('.reachable .city-label')) {
      label.addEventListener('click', () =>
        svg
          .querySelector('.city-btn[data-city="' + label.dataset.city + '"]')
          .dispatchEvent(new MouseEvent('click')),
      );
    }
    if (previousView?.frame) svg.setAttribute('viewBox', previousView.frame);
    preview(previousView?.city || select.value);
    return preview;
  }
  window.ERM.Atlas = {
    mount,
    connect,
    background: (id) =>
      navigator.onLine === false
        ? 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E'
        : new URL(id + '.webp', tiles).href,
  };
})();
