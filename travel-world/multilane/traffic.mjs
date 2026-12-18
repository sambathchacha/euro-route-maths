/* Sortie par véhicule : s, u (signé), rise (élévation des rampes), ts/tu (tangente dans le plan s, u),
 * dir, model (0–5), len, lane, target, state ("road" | "ramp").
 *
 * Circulation multivoie légère (sans Three.js, sans physique).
 *
 * Chaque véhicule a une abscisse s, une vitesse, une voie (0 = droite, −1 = voie auxiliaire) et, pendant un
 * changement de voie, une voie cible et une progression x ∈ [0, 1]. Suivi de véhicule IDM simplifié,
 * décisions de dépassement et de rabattement par écarts de sécurité, changement de voie lissé sur 3 s.
 * Le joueur est un obstacle sur la voie 0 du sens +1 : il ne change jamais de voie et garde sa vitesse.
 * Garanties : aucun recouvrement de deux véhicules sur une même voie (y compris le joueur) et aucun véhicule
 * hors d'une voie entière ou d'une rampe. Coût : O(n²) avec n ≤ 24 véhicules, sous-pas de 0,05 s. */
import { smooth } from "./layout.mjs";

export const PROFILES = {
  low: { factor: 0.5, cap: 8 },
  high: { factor: 1, cap: 16 },
  ultra: { factor: 1.3, cap: 20 },
};
const AHEAD = 420,
  BEHIND = 160,
  STEP = 0.05,
  // Longueurs des six modèles de trafic (citadine, monospace, berline, camionnette, fourgon, pickup).
  LENGTHS = [4.1, 4.6, 4.8, 5.2, 5.6, 5.4];

function mulberry32(a) {
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function createTraffic({ layout, seed = 1, profile = "high" }) {
  const P = PROFILES[profile] || PROFILES.high;
  let rnd = mulberry32(seed),
    list = [],
    nextId = 1,
    player = { id: 0, dir: 1, s: 0, v: 0, len: 4.4, lane: 0, target: null, state: "road", player: true },
    last = null,
    clock = 0,
    spawnClock = { 1: 0, "-1": 0 },
    rampClock = new Map();
  const stats = { laneChanges: 0, overtakes: 0, merges: 0, exits: 0, spawned: 0, despawned: 0, clamps: 0, pushes: 0, rampHolds: 0, resets: 0 };

  const occupies = (a, lane) => a.state === "road" && (a.lane === lane || a.target === lane);
  const gap = (a, b) => (b.s - a.s) * a.dir - (a.len + b.len) / 2;
  const kmh = (x) => x / 3.6;

  // Voie k du sens d disponible entière en s (k = −1 : voie auxiliaire pleine largeur).
  function laneOK(s, d, k) {
    // Au-delà des extrémités, la route continue telle quelle (pas de fin de voie fictive).
    s = Math.min(layout.length, Math.max(0, s));
    // Voie auxiliaire : utilisable dès 55 % de sa largeur (une voiture de 1,8 m y tient).
    if (k < 0) return layout.auxAt(s, d) > 0.55;
    return layout.lanes(s, d) >= k + 1;
  }
  // Distance jusqu'à la fin de la voie k devant le véhicule (Infinity au-delà de 160 m).
  function laneEnd(a, k) {
    for (let x = 0; x <= 160; x += 8) if (!laneOK(a.s + a.dir * x, a.dir, k)) return x;
    return Infinity;
  }
  function leader(a, lane) {
    let best = null,
      g = Infinity;
    for (const b of [player, ...list]) {
      if (b === a || b.dir !== a.dir || !occupies(b, lane)) continue;
      const d = gap(a, b);
      if ((b.s - a.s) * a.dir > 0 && d < g) (g = d), (best = b);
    }
    return { b: best, g };
  }
  function follower(a, lane) {
    let best = null,
      g = Infinity;
    for (const b of [player, ...list]) {
      if (b === a || b.dir !== a.dir || !occupies(b, lane)) continue;
      const d = gap(b, a);
      if ((a.s - b.s) * a.dir > 0 && d < g) (g = d), (best = b);
    }
    return { b: best, g };
  }
  // Accélération IDM (a 1,4 m/s², b 2,5 m/s², s0 3 m, T 1,2 s).
  function idm(v, v0, g, dv) {
    const star = 3 + Math.max(0, v * 1.2 + (v * dv) / (2 * Math.sqrt(1.4 * 2.5)));
    return 1.4 * (1 - (v / Math.max(1, v0)) ** 4 - (star / Math.max(0.1, g)) ** 2);
  }
  function safe(a, lane, mandatory) {
    if (!laneOK(a.s, a.dir, lane)) return false;
    // Entrer sur la voie du joueur devant lui : seulement à une allure proche de la sienne.
    // (ou assez loin devant pour reprendre son allure à 4 m/s² avant qu'il n'arrive).
    if (lane === 0 && inFront(a) && a.v < player.v * 0.9) {
      // Écart mesuré au suivant sur la voie 0 : le joueur, ou un véhicule devant lui qui roule à son allure.
      const room = follower(a, 0).g,
        dv = player.v - a.v;
      if (room < 8 + (dv * dv) / 6) return false;
    }
    const f = leader(a, lane),
      r = follower(a, lane),
      ahead = mandatory ? 4 : Math.max(10, 0.7 * a.v),
      behind = !r.b
        ? 0
        : r.b.player // Le joueur ne freine jamais : marge selon l'écart de vitesse.
          ? 5 + 0.6 * r.b.v + Math.max(0, r.b.v - a.v) * 4
          : mandatory
            ? 3 + 0.5 * r.b.v
            : Math.max(10, r.b.v * 1.1 + (r.b.v - a.v) * 2);
    return f.g >= ahead && r.g >= behind;
  }
  // Insertion coopérative : le suivant sur la voie visée lève le pied 2 s (jamais le joueur).
  function yieldTo(a, lane) {
    const r = follower(a, lane);
    if (!r.b || r.b.player || r.g >= 40 || inFront(r.b)) return;
    r.b.yieldT = 2;
    r.b.yieldV = Math.max(8, a.v * 0.9);
  }
  // Devant le joueur, sur sa voie : ce véhicule ne doit jamais ralentir sous son allure.
  function inFront(b) {
    return b.dir > 0 && b.s > player.s && b.s - player.s < 250;
  }
  function startChange(a, lane, mandatory) {
    a.target = lane;
    a.x = 0;
    a.dur = mandatory ? 2.2 : 3.2;
    a.cool = 2;
    stats.laneChanges++;
  }

  function make(dir, s, lane, extra = {}) {
    const model = Math.floor(rnd() * 6),
      sec = layout.section(Math.min(layout.length, Math.max(0, s)));
    const a = { id: nextId++, dir, s, lane, target: null, x: 0, len: LENGTHS[model], model, state: "road", cool: rnd() * 2, u: 0, yaw: 0, rise: 0, ...extra };
    a.vScale = 0.88 + rnd() * 0.24;
    a.v = extra.v ?? kmh(sec.speed) * a.vScale;
    a.exitRamp = null;
    if (a.state === "road" && rnd() < 0.35) {
      const r = layout.ramps.find((r) => r.kind === "exit" && r.dir === dir && (r.gore - s) * dir > 120);
      if (r) a.exitRamp = r.id;
    }
    stats.spawned++;
    return a;
  }
  function free(dir, s, lane, room = 30) {
    for (const b of [player, ...list]) if (b.dir === dir && occupies(b, lane) && Math.abs(b.s - s) < room) return false;
    return true;
  }
  function target(dir) {
    let d = 0;
    for (let x = -BEHIND; x <= AHEAD; x += 60) d += layout.section(Math.min(layout.length, Math.max(0, player.s + x))).density;
    d /= Math.floor((AHEAD + BEHIND) / 60) + 1;
    return d * ((AHEAD + BEHIND) / 1000) * P.factor;
  }
  function spawn(dir, initial) {
    const n = list.filter((a) => a.dir === dir).length;
    if (list.length >= P.cap || n >= target(dir)) return;
    // Sens opposé : arrive de loin devant. Même sens : devant (rattrapé) ou derrière (dépasse le joueur).
    let s;
    if (initial) s = player.s - BEHIND + 20 + rnd() * (AHEAD + BEHIND - 40);
    else if (dir < 0 || rnd() < 0.25) s = player.s + AHEAD - 10 - rnd() * 30;
    else s = player.s - BEHIND + 10;
    if (s < 5 || s > layout.length - 5) return;
    // Seulement une voie qui reste entière sur 160 m dans le sens de marche.
    const ok = [];
    for (let k = 0; k < layout.lanes(s, dir); k++) if ([40, 80, 120, 160].every((x) => laneOK(s + dir * x, dir, k))) ok.push(k);
    if (!ok.length) return;
    const lane = ok[Math.floor(rnd() * ok.length)];
    if (!free(dir, s, lane, 35)) return;
    const a = make(dir, s, lane);
    // Un véhicule né derrière le joueur va plus vite que lui pour pouvoir dépasser.
    if (!initial && dir > 0 && s < player.s) a.v = Math.max(a.v, player.v * 1.15 + 2);
    if (dir > 0 && lane === 0 && s > player.s) a.v = Math.max(a.v, player.v);
    // Derrière le joueur sur sa voie (il peut être arrêté) : vitesse qui permet de s'arrêter derrière lui.
    if (dir > 0 && lane === 0 && s < player.s) a.v = Math.min(a.v, player.v + Math.sqrt(6 * Math.max(0, player.s - s - 12)));
    list.push(a);
  }
  function spawnRamps(dt) {
    for (const r of layout.ramps) {
      if (r.kind !== "entry") continue;
      const p0 = r.at(0);
      if (Math.abs(p0.s - player.s) > AHEAD) continue;
      const t = (rampClock.get(r.id) || 0) - dt;
      rampClock.set(r.id, t);
      if (t > 0 || list.length >= P.cap) continue;
      rampClock.set(r.id, (5 + rnd() * 6) / P.factor);
      if (list.some((a) => a.state === "ramp" && a.ramp === r.id && a.p < 25)) continue;
      list.push(make(r.dir, p0.s, -1, { state: "ramp", ramp: r.id, p: 0, v: 14 }));
    }
  }

  function reset(s, v) {
    list = [];
    rnd = mulberry32(seed + Math.round(s));
    player.s = s;
    player.v = v;
    stats.resets++;
    for (let i = 0; i < 60; i++) spawn(i % 2 ? 1 : -1, true);
    place();
  }

  function step(dt) {
    clock += dt;
    // 1. Décisions de voie.
    for (const a of list) {
      if (a.state !== "road") continue;
      if (a.target !== null) {
        a.x += dt / a.dur;
        if (a.x >= 1) (a.lane = a.target), (a.target = null), (a.x = 0);
        continue;
      }
      a.cool -= dt;
      if (a.cool > 0) continue;
      a.cool = 0.5;
      const k = a.lane,
        v0 = kmh(layout.section(a.s).speed) * a.vScale;
      const exit = a.exitRamp !== null ? layout.ramps[a.exitRamp] : null,
        toGore = exit ? (exit.gore - a.s) * a.dir : Infinity;
      if (exit && toGore < 0) a.exitRamp = null;
      // Obligatoire : voie qui finit, voie d'insertion, sortie demandée.
      if (k === -1 && !(exit && toGore > 0)) {
        if (safe(a, 0, true)) startChange(a, 0, true), stats.merges++;
        else yieldTo(a, 0);
        continue;
      }
      if (exit && toGore < 400 && toGore > 0) {
        if (k > 0 && safe(a, k - 1, true)) startChange(a, k - 1, true);
        else if (k === 0 && laneOK(a.s, a.dir, -1) && laneEnd(a, -1) > a.v * 2.2 + 6 && safe(a, -1, true)) startChange(a, -1, true);
        // Trop tard pour rejoindre la voie de décélération : la sortie est manquée, le véhicule continue.
        if (a.target === null && k >= 0 && toGore < a.v * 3 + 8) a.exitRamp = null;
        continue;
      }
      if (k > 0 && laneEnd(a, k) < 150) {
        if (safe(a, k - 1, true)) startChange(a, k - 1, true);
        else yieldTo(a, k - 1);
        continue;
      }
      // Facultatif : dépassement par la gauche, puis rabattement à droite.
      const f = leader(a, k),
        inner = k + 1;
      const slow = f.b && f.g < 60 && (f.b.player ? f.b.v < v0 - 1 : f.b.v < v0 - 1.5);
      if (slow && laneOK(a.s + a.dir * 120, a.dir, inner) && laneEnd(a, inner) > 150 && safe(a, inner, false)) {
        startChange(a, inner, false);
        stats.overtakes++;
        continue;
      }
      if (k > 0 && laneEnd(a, k - 1) > 150) {
        const g = leader(a, k - 1);
        if (g.g > Math.max(70, a.v * 3) && safe(a, k - 1, false)) startChange(a, k - 1, false);
      }
    }
    // 2. Vitesses (IDM) : meneur sur chaque voie occupée et fin de voie comme obstacle arrêté.
    for (const a of list) {
      let acc;
      if (a.state === "ramp") {
        const r = layout.ramps[a.ramp];
        let g = Infinity,
          dv = 0;
        for (const b of list)
          if (b !== a && b.state === "ramp" && b.ramp === a.ramp && b.p > a.p && b.p - a.p - (a.len + b.len) / 2 < g)
            (g = b.p - a.p - (a.len + b.len) / 2), (dv = a.v - b.v);
        // Fin de rampe d'entrée : céder le passage si la voie auxiliaire est occupée au musoir.
        if (r.kind === "entry" && !free(a.dir, r.gore, -1, 12)) {
          const e = r.length - a.p - a.len / 2;
          if (e < g) (g = e), (dv = a.v);
        }
        acc = idm(a.v, r.kind === "exit" ? 14 : 22, g, dv);
      } else {
        const v0 = kmh(layout.section(Math.min(layout.length, Math.max(0, a.s))).speed) * a.vScale;
        // Même sens que le joueur : au moins son allure (+5 à +17 %). Le joueur ne change jamais de voie : il ne
        // rattrape donc personne sur sa voie, et les écarts de vitesse produisent les dépassements du trafic.
        let want = a.dir > 0 ? Math.max(v0, player.v * (1.05 + 0.5 * (a.vScale - 0.88))) : v0;
        // Sur la voie de décélération, hors de la voie du joueur : ralentir pour la rampe.
        if (a.lane === -1 && a.target === null && a.exitRamp !== null) want = 16;
        if (a.yieldT > 0) (a.yieldT -= dt), (want = Math.min(want, a.yieldV));
        acc = 2;
        for (const lane of a.target === null ? [a.lane] : [a.lane, a.target]) {
          const f = leader(a, lane);
          if (f.b) acc = Math.min(acc, idm(a.v, want, f.g, a.v - f.b.v));
          else acc = Math.min(acc, idm(a.v, want, Infinity, 0));
          const exitHere = lane === -1 && a.exitRamp !== null,
            // La voie quittée ne freine plus le véhicule : il est déjà en train d'en sortir.
            leaving = a.target !== null && lane === a.lane;
          if (!exitHere && !leaving) {
            const e = laneEnd(a, lane);
            if (e < 160) acc = Math.min(acc, idm(a.v, want, Math.max(0.1, e - a.len / 2 - 2), a.v));
          }
        }
      }
      a.acc = Math.max(-8, Math.min(2, acc));
    }
    // 3. Intégration.
    for (const a of list) {
      a.v = Math.max(0, a.v + a.acc * dt);
      // Devant le joueur, sur sa voie : jamais plus lent que lui (il ne dépasse pas, il ne doit donc rattraper
      // personne). Tous les véhicules concernés ont le même plancher : l'ordre et les écarts sont conservés.
      if (a.dir > 0 && a.state === "road" && occupies(a, 0) && a.s > player.s && a.v < player.v * 1.02) {
        // À moins de 250 m : accélération franche (4 m/s²) jusqu'à son allure. Tout près : son allure.
        const room = a.s - player.s - (a.len + player.len) / 2,
          need = 6 + (player.v - a.v) ** 2 / 6;
        if (room < need) a.v = player.v * 1.02;
        else if (inFront(a)) {
          // Sans rattraper son propre meneur : celui-ci, s'il est aussi devant le joueur, accélère de même.
          const f = leader(a, 0),
            cap = f.b ? f.b.v + Math.max(0, f.g - 4) / 2 : Infinity;
          a.v = Math.max(a.v, Math.min(player.v * 1.02, a.v + 4 * dt, cap));
        }
      }
      if (a.state === "ramp") a.p += a.v * dt;
      else a.s += a.dir * a.v * dt;
    }
    // 4. Rampes : sortie au musoir, entrée en fin de rampe.
    for (const a of list) {
      if (a.state === "road" && a.exitRamp !== null && a.lane === -1 && a.target === null) {
        const r = layout.ramps[a.exitRamp];
        if ((a.s - r.gore) * a.dir >= 0) Object.assign(a, { state: "ramp", ramp: r.id, p: (a.s - r.gore) * a.dir }), stats.exits++;
      } else if (a.state === "ramp") {
        const r = layout.ramps[a.ramp];
        if (r.kind === "entry" && a.p >= r.length) {
          if (free(a.dir, r.gore, -1, a.len + 6)) Object.assign(a, { state: "road", s: r.gore, lane: -1, target: null, cool: 0.3 });
          else (a.p = r.length - 0.01), (a.v = 0);
        }
      }
    }
    // 5. Sûreté : aucun recouvrement (du premier au dernier véhicule de chaque sens).
    for (const d of [1, -1]) {
      const road = [player, ...list].filter((a) => a.dir === d && a.state === "road").sort((a, b) => (b.s - a.s) * d);
      for (const a of road) {
        if (a.player) continue;
        for (const b of road) {
          if (b === a || (b.s - a.s) * d < 0) continue;
          for (const lane of a.target === null ? [a.lane] : [a.lane, a.target])
            if (occupies(b, lane) && gap(a, b) < 1) {
              // Le joueur arrêté (question, arrêt) ou qui repart : le suivant reste derrière lui.
              if (b.player && a.dir > 0 && a.s < b.s) {
                a.s = b.s - d * ((a.len + b.len) / 2 + 1);
                a.v = Math.min(a.v, b.v);
                stats.clamps++;
                continue;
              }
              if (b.player) continue;
              a.s = b.s - d * ((a.len + b.len) / 2 + 1);
              a.v = Math.min(a.v, b.v);
              stats.clamps++;
            }
        }
      }
      // Devant le joueur sur la voie 0 : le véhicule est poussé, en cascade, plutôt que percuté.
      if (d > 0) {
        let prev = player;
        for (const a of road.filter((a) => !a.player && occupies(a, 0) && a.s >= player.s - 0.5).reverse()) {
          // Seulement la file qui part du joueur : plus loin, les écarts relèvent des règles ordinaires.
          if (gap(prev, a) >= 1.5) break;
          (a.s = prev.s + (a.len + prev.len) / 2 + 1.5), (a.v = Math.max(a.v, prev.v)), stats.pushes++;
          prev = a;
        }
      }
      // Rampes : même règle le long de chaque rampe.
      for (const r of layout.ramps) {
        const on = list.filter((a) => a.state === "ramp" && a.ramp === r.id).sort((a, b) => b.p - a.p);
        for (let i = 1; i < on.length; i++) {
          const g = on[i - 1].p - on[i].p - (on[i - 1].len + on[i].len) / 2;
          if (g < 1) (on[i].p = on[i - 1].p - (on[i - 1].len + on[i].len) / 2 - 1), (on[i].v = Math.min(on[i].v, on[i - 1].v)), stats.rampHolds++;
        }
      }
    }
    // 6. Retrait hors fenêtre ou en fin de rampe de sortie.
    list = list.filter((a) => {
      const out =
        a.state === "ramp"
          ? layout.ramps[a.ramp].kind === "exit" && a.p >= layout.ramps[a.ramp].length
          : a.s < player.s - BEHIND - 40 || a.s > player.s + AHEAD + 40 || a.s < 0 || a.s > layout.length;
      if (out) stats.despawned++;
      return !out;
    });
    // 7. Apparitions (au plus une par sens toutes les 0,4 s).
    for (const d of [1, -1]) {
      spawnClock[d] -= dt;
      if (spawnClock[d] <= 0) (spawnClock[d] = 0.4), spawn(d, false);
    }
    spawnRamps(dt);
  }

  // Position latérale et cap relatif (rad, 0 = parallèle à l'axe dans le sens de marche).
  function place() {
    for (const a of list) {
      if (a.state === "ramp") {
        const q = layout.ramps[a.ramp].at(Math.min(a.p, layout.ramps[a.ramp].length));
        const q2 = layout.ramps[a.ramp].at(Math.min(a.p + 1, layout.ramps[a.ramp].length));
        a.s = q.s;
        a.u = q.u;
        a.rise = q.rise;
        // Tangente dans le plan (s, u), orientée dans le sens de marche (rampe en bout : direction de l'axe).
        const ts = q2.s - q.s,
          tu = q2.u - q.u;
        if (Math.abs(ts) + Math.abs(tu) > 1e-3) (a.ts = ts), (a.tu = tu);
        else (a.ts = a.dir), (a.tu = 0);
        continue;
      }
      const sec = layout.section(Math.min(layout.length, Math.max(0, a.s)));
      const u0 = layout.laneU(sec, a.dir, a.lane);
      a.u = a.target === null ? u0 : u0 + (layout.laneU(sec, a.dir, a.target) - u0) * smooth(0, 1, a.x);
      a.rise = 0;
      // Tangente : un mètre d'avance et la dérivée latérale du changement de voie (m/s ÷ m/s).
      const du = a.target === null ? 0 : ((layout.laneU(sec, a.dir, a.target) - u0) * 6 * a.x * (1 - a.x)) / a.dur;
      a.ts = a.dir;
      a.tu = du / Math.max(3, a.v);
    }
  }

  return {
    stats,
    get vehicles() {
      return list;
    },
    get player() {
      return player;
    },
    /* Une image : position du joueur (s du trajet), durée écoulée (déjà multipliée par l'allure ×1 à ×10). */
    update(s, dt) {
      const v = last === null || dt <= 0 ? player.v : Math.max(0, (s - last) / dt);
      // Saut (passer la conduite, rechargement, image sans durée) : la circulation repart autour du joueur.
      // ×10 reste sous 400 m/s ; au-delà, ou sur un déplacement sans durée, c'est un saut.
      const jump = last !== null && (Math.abs(s - last) > 200 || dt > 5 || (dt <= 0 && Math.abs(s - last) > 0.5) || v > 400);
      if (last !== null && dt <= 0 && !jump) {
        place();
        return list;
      }
      if (last === null || jump) {
        last = s;
        reset(s, v || 20);
        return list;
      }
      const from = last;
      player.v = v;
      last = s;
      // Au plus 40 sous-pas par image (×10 à 60 images/s : 0,17 s → 4 sous-pas). Le joueur avance avec eux.
      const n = Math.min(40, Math.ceil(dt / STEP));
      for (let i = 0; i < n; i++) {
        player.s = from + ((s - from) * (i + 1)) / n;
        step(dt / n);
      }
      place();
      return list;
    },
    reset,
  };
}
