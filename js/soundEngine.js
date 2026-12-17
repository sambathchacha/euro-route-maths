/* Euro-Route Maths — sons synthétisés avec l'API Web Audio (aucun fichier audio).
 * Voir .claude/skills/game-feel-vehicules §2. */
(function () {
  'use strict';
  const ERM = (window.ERM = window.ERM || {});
  const KEY = 'euroRouteMaths.muted';

  let ctx = null;
  let master = null;
  let muted = false;
  try { muted = localStorage.getItem(KEY) === '1'; } catch (e) { /* stockage indisponible */ }

  /* Création paresseuse : uniquement après un geste de l'utilisateur (politique autoplay). */
  function ensure() {
    if (muted) return null;
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    if (!ctx) {
      ctx = new AC();
      master = ctx.createGain();
      master.gain.value = 0.22;
      master.connect(ctx.destination);
    }
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }

  /* Une note avec enveloppe attaque/relâche (évite les clics). */
  function tone({ type = 'sine', freq = 440, to = null, start = 0, dur = 0.2, vol = 0.6, filter = null }) {
    const c = ensure();
    if (!c) return;
    const t0 = c.currentTime + start;
    const osc = c.createOscillator();
    const g = c.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t0);
    if (to) osc.frequency.exponentialRampToValueAtTime(to, t0 + dur);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(vol, t0 + 0.02);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + dur);
    let node = osc;
    if (filter) {
      const f = c.createBiquadFilter();
      f.type = 'lowpass';
      f.frequency.value = filter;
      osc.connect(f);
      node = f;
    }
    node.connect(g);
    g.connect(master);
    osc.start(t0);
    osc.stop(t0 + dur + 0.05);
  }

  /* Synthèse vocale : absente sur certains navigateurs, auquel cas les boutons « Écouter » sont masqués. */
  const synth = (typeof window !== 'undefined' && 'speechSynthesis' in window && typeof window.SpeechSynthesisUtterance === 'function') ? window.speechSynthesis : null;
  let reading = null;
  // Le catalogue peut changer après le chargement ou en cours de séance.
  function frenchVoices() {
    const score = v => (/^fr[-_]FR\b/i.test(v.lang) ? 8 : 0)
      + (/natural|naturel|neural|premium|enhanced|amélior|haute qualité/i.test(v.name) ? 4 : 0)
      + (v.localService ? 2 : 0) + (v.default ? 1 : 0);
    try {
      return synth.getVoices().filter(v => /^fr(?:[-_]|$)/i.test(v.lang))
        .sort((a, b) => score(b) - score(a));
    } catch { return []; }
  }
  if (synth) frenchVoices(); // Déclenche le chargement asynchrone du navigateur.

  const Sound = {
    // Circuit commun au bouton Son. Une seule boucle par tronçon, silencieuse aux haltes.
    ambience() {
      const c = ensure();
      if (!c) return null;
      const bus = c.createGain(), motor = c.createOscillator(), level = c.createGain();
      const air = c.createBufferSource(), filter = c.createBiquadFilter(), wind = c.createGain();
      const noise = c.createBuffer(1, c.sampleRate * 2, c.sampleRate);
      const samples = noise.getChannelData(0);
      let seed = 41;
      for (let i = 0; i < samples.length; i++) {
        seed = seed * 16807 % 2147483647;
        samples[i] = seed / 1073741824 - 1;
      }
      bus.gain.value = 0;
      bus.connect(master);
      motor.connect(level).connect(bus);
      air.buffer = noise;
      air.loop = true;
      air.connect(filter).connect(wind).connect(bus);
      motor.start();
      air.start();
      let ended = false;
      const ramp = (param, v) => param.setTargetAtTime(v, c.currentTime, .065);
      return {
        update({vehicle, weather, landscape, speed, state, tunnel}) {
          if (ended) return;
          const heavy = ['citerne','bus','poidslourd','pompiers','tracteur','chasseneige'].includes(vehicle);
          const ev = vehicle === 'porsche', local = vehicle === 'velo' || vehicle === 'pieton';
          const rain = weather === 'pluie' && !tunnel;
          motor.type = ev ? 'sine' : 'triangle';
          ramp(motor.frequency, (heavy ? 47 : ev ? 205 : vehicle === 'course' ? 99 : 68) * (.8 + .73 * speed));
          ramp(level.gain, local ? 0 : ev ? .027 : .095);
          ramp(filter.frequency, (rain ? 3600 : landscape === 'Littoral' ? 1250 : 680) + speed * 530);
          ramp(wind.gain, (rain ? .29 : .13) + speed * .09);
          ramp(bus.gain, state === 'driving' && !document.hidden && !synth?.speaking ? (tunnel ? 1.15 : 1) : 0);
        },
        stop() {
          if (ended) return;
          ended = true;
          ramp(bus.gain, 0);
          air.onended = () => bus.disconnect();
          air.stop(c.currentTime + .22);
          motor.stop(c.currentTime + .22);
        }
      };
    },

    engine() {
      tone({ type: 'sawtooth', freq: 55, to: 140, dur: 0.7, vol: 0.5, filter: 700 });
      tone({ type: 'sawtooth', freq: 58, to: 150, dur: 0.7, vol: 0.3, filter: 500 });
    },
    horn() {
      tone({ type: 'square', freq: 400, dur: 0.32, vol: 0.25, filter: 2000 });
      tone({ type: 'square', freq: 500, dur: 0.32, vol: 0.25, filter: 2000 });
    },
    success() {
      [523, 659, 784].forEach((f, i) => tone({ type: 'triangle', freq: f, start: i * 0.09, dur: 0.22, vol: 0.5 }));
    },
    toll() {
      tone({ type: 'sine', freq: 1200, dur: 0.12, vol: 0.4 });
      tone({ type: 'sine', freq: 1500, start: 0.1, dur: 0.16, vol: 0.35 });
    },
    /* La voiture avance d'un tiers du trajet sur la carte : court « vroum » montant. */
    drive() {
      tone({ type: 'sawtooth', freq: 70, to: 180, dur: 0.55, vol: 0.35, filter: 600 });
      tone({ type: 'triangle', freq: 140, to: 260, dur: 0.5, vol: 0.15 });
    },
    /* Choix d'une ville sur la carte : « bip-bip » clair. */
    pick() {
      tone({ type: 'triangle', freq: 660, dur: 0.1, vol: 0.35 });
      tone({ type: 'triangle', freq: 880, start: 0.09, dur: 0.14, vol: 0.35 });
    },
    coin() {
      tone({ type: 'sine', freq: 1800, dur: 0.08, vol: 0.3 });
    },
    soft() {
      tone({ type: 'sine', freq: 300, to: 250, dur: 0.3, vol: 0.25 });
    },
    badge() {
      [523, 659, 784, 1047].forEach((f, i) => tone({ type: 'triangle', freq: f, start: i * 0.12, dur: 0.3, vol: 0.5 }));
    },
    /* Sirène douce (ambulance, police) : deux notes qui alternent, volume bas, sans stridence. */
    siren() {
      for (let i = 0; i < 4; i++) tone({ type: 'triangle', freq: i % 2 ? 587 : 784, start: i * 0.22, dur: 0.24, vol: 0.28 });
    },
    /* Klaxon grave (poids lourds, 4x4, tracteur…) : deux notes basses filtrées. */
    deepHorn() {
      tone({ type: 'sawtooth', freq: 147, dur: 0.55, vol: 0.32, filter: 900 });
      tone({ type: 'sawtooth', freq: 185, dur: 0.55, vol: 0.26, filter: 900 });
    },
    /* Son électrique futuriste (Porsche) : montée douce et scintillement aigu, sans bruit de moteur. */
    electric() {
      tone({ type: 'sine', freq: 220, to: 1320, dur: 0.7, vol: 0.32 });
      tone({ type: 'triangle', freq: 440, to: 2640, start: 0.05, dur: 0.6, vol: 0.12 });
      tone({ type: 'sine', freq: 1760, start: 0.55, dur: 0.2, vol: 0.12 });
    },
    /* Sonnette de vélo « dring-dring » : deux coups métalliques (partiels inharmoniques, décroissance rapide). */
    bell() {
      [0, 0.2].forEach((t) => {
        tone({ type: 'sine', freq: 2093, start: t, dur: 0.35, vol: 0.3 });
        tone({ type: 'sine', freq: 2637, start: t, dur: 0.28, vol: 0.18 });
        tone({ type: 'triangle', freq: 4186, start: t, dur: 0.12, vol: 0.06 });
      });
    },
    /* Petits pas feutrés (piéton). */
    steps() {
      [0, 0.18, 0.36].forEach((t, i) => tone({ type: 'sine', freq: i % 2 ? 150 : 130, to: 70, start: t, dur: 0.12, vol: 0.4 }));
    },
    /* Roue libre du vélo : léger cliquetis montant. */
    pedal() {
      for (let i = 0; i < 6; i++) tone({ type: 'triangle', freq: 900 + i * 60, start: i * 0.06, dur: 0.04, vol: 0.08 });
    },
    /* Fanfare de nouveau chapitre (courte, joyeuse, sans stridence). */
    fanfare() {
      [523, 659, 784, 1047, 784, 1047].forEach((f, i) => tone({ type: 'triangle', freq: f, start: i * 0.11, dur: i === 5 ? 0.45 : 0.18, vol: 0.45 }));
      tone({ type: 'sine', freq: 262, start: 0.55, dur: 0.5, vol: 0.25 });
    },
    /* Coup de tampon sur le passeport : choc sourd. */
    stamp() {
      tone({ type: 'sine', freq: 160, to: 55, dur: 0.18, vol: 0.6 });
      tone({ type: 'triangle', freq: 320, to: 120, dur: 0.08, vol: 0.2 });
    },
    /* Départ d'un trajet selon la façon de voyager. */
    go(kind) {
      if (kind === 'walk') Sound.steps();
      else if (kind === 'bike') Sound.bell();
      else Sound.engine();
    },
    /* Le voyageur avance d'un tiers du trajet. */
    move(kind) {
      if (kind === 'walk') Sound.steps();
      else if (kind === 'bike') Sound.pedal();
      else Sound.drive();
    },
    /* Bruitage d'un véhicule choisi ou débloqué (v.sound : 'siren', 'deep', 'electric', 'bell', 'steps', sinon moteur). */
    vehicle(v) {
      const kind = v && v.sound;
      if (kind === 'siren') Sound.siren();
      else if (kind === 'deep') Sound.deepHorn();
      else if (kind === 'electric') Sound.electric();
      else if (kind === 'bell') Sound.bell();
      else if (kind === 'steps') Sound.steps();
      else Sound.engine();
    },
    /* Borne de la station-service : petit « tic » qui monte quand on ajoute, descend quand on enlève (plus long pour +5). */
    pump(up, big) {
      tone({ type: 'triangle', freq: up ? 520 : 400, to: up ? 700 : 300, dur: 0.1, vol: 0.3 });
      if (big) tone({ type: 'triangle', freq: up ? 700 : 300, to: up ? 900 : 220, start: 0.09, dur: 0.12, vol: 0.28 });
    },
    /* Klaxon, sonnette ou sirène du véhicule (clic sur le volant ou la sonnette) : sons courts et doux. */
    honk(v) {
      const kind = v && v.sound;
      if (kind === 'siren') Sound.siren();
      else if (kind === 'deep') Sound.deepHorn();
      else if (kind === 'electric') Sound.electric();
      else if (kind === 'bell') Sound.bell();
      else if (kind === 'steps') Sound.steps();
      else Sound.horn();
    },
    click() {
      tone({ type: 'sine', freq: 660, dur: 0.06, vol: 0.2 });
    },
    /* ---------- Lecture vocale (API native du navigateur, aucune dépendance) ---------- */
    canSpeak: () => !!synth,
    /* Texte prêt à être prononcé : signes lus comme à l'école, unités en toutes lettres (« 7 L » → « 7 litres »), pluriels justes. Fonction pure. */
    speakable(text) {
      const plural = (n, one, many) => `${n} ${Number(n) > 1 ? many : one}`;
      return String(text)
        .replace(/(\d+)\s*km\b/g, (_, n) => plural(n, 'kilomètre', 'kilomètres'))
        .replace(/(\d+)\s*L\b/g, (_, n) => plural(n, 'litre', 'litres'))
        .replace(/(\d+)\s*m\b/g, (_, n) => plural(n, 'mètre', 'mètres'))
        .replace(/(\d+)\s*(?:€|EUR)/g, (_, n) => plural(n, 'euro', 'euros'))
        .replace(/([+−=])\s*\?/g, '$1 combien').replace(/\?\s*(?=[+−=])/g, 'combien ')
        .replace(/\s*\+\s*/g, ' plus ').replace(/\s*[−–]\s*/g, ' moins ').replace(/\s*[×x]\s*(?=\d)/g, ' fois ')
        .replace(/\s*=\s*/g, ' égale ').replace(/[()]/g, ' ').replace(/\s+([,.])/g, '$1').replace(/\s+/g, ' ').trim();
    },
    /* Lit le texte en français, posément. onState('start' | 'end') permet d'éclairer le bouton. Sans synthèse vocale : ne fait rien. */
    speak(text, onState) {
      if (!synth || !text) return false;
      Sound.stopSpeak();
      const parts = Sound.speakable(text).replace(/([.!?])\s+/g, '$1\n').split('\n');
      const voices = frenchVoices();
      const tell = state => { try { onState?.(state); } catch { /* interface facultative */ } };
      const job = { timer: null, started: false, tell };
      reading = job;
      let index = 0, voiceIndex = 0;
      function finish() {
        reading = null;
        tell('end');
      }
      function say() {
        if (reading !== job) return false;
        const voice = voices[voiceIndex];
        function retry(error) {
          if (reading !== job) return false;
          if (!voice || error === 'canceled' || error === 'interrupted') {
            finish();
            return false;
          }
          // Dernier essai sans voix imposée, en laissant le moteur choisir en français.
          voiceIndex++;
          return say();
        }
        try {
          const u = new window.SpeechSynthesisUtterance(parts[index]);
          u.lang = voice?.lang.replace('_', '-') || 'fr-FR';
          u.rate = 0.85;
          if (voice) u.voice = voice;
          u.onstart = () => {
            if (reading === job && !job.started) { job.started = true; tell('start'); }
          };
          u.onerror = e => retry(e?.error);
          u.onend = () => {
            if (reading !== job) return;
            if (++index === parts.length) return finish();
            job.timer = setTimeout(say, 300);
          };
          synth.speak(u);
          return true;
        } catch { return retry(); }
      }
      return say();
    },
    stopSpeak() {
      if (!synth) return;
      const job = reading;
      reading = null;
      if (job) { clearTimeout(job.timer); job.tell('end'); }
      try { synth.cancel(); } catch { /* moteur déjà arrêté */ }
    },
    isMuted: () => muted,
    setMuted(v) {
      muted = !!v;
      try { localStorage.setItem(KEY, muted ? '1' : '0'); } catch (e) { /* ignoré */ }
      if (master) master.gain.value = muted ? 0 : 0.22;
    },
    toggle() { Sound.setMuted(!muted); return muted; }
  };

  ERM.Sound = Sound;
})();
