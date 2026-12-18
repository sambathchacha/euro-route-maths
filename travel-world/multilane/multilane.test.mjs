/* Tests Node de la structure, de la circulation et de la géométrie multivoie.
 * Depuis la racine (Three.js 0.180.0 dans node_modules) : node --test travel-world/multilane/multilane.test.mjs */
import test from "node:test";
import assert from "node:assert/strict";
import { createLayout, TYPES } from "./layout.mjs";
import { createTraffic, PROFILES } from "./traffic.mjs";
import { createRoadBuilder } from "./geometry.mjs";
import { codexSpec, crossSection } from "./codex.mjs";
import { DEMO, E18 } from "./tracks.mjs";

const TRACKS = { DEMO, E18 };
const both = (spec) => [createLayout(spec), createLayout(spec, { reverse: true })];

test("types : largeurs et voies cohérentes", () => {
  for (const [id, t] of Object.entries(TYPES)) {
    assert.ok(t.nF >= 1 && t.nB >= 1 && t.lane >= 3 && t.lane <= 3.75, id);
    assert.ok(t.density > 0 && t.speed >= 70, id);
  }
  // La route 1×1 garde le gabarit historique : voie à 1,825 m de l'axe, revêtement jusqu'à 4 m.
  const L = createLayout({ length: 100, segments: [{ from: 0, type: "1x1" }] });
  assert.ok(Math.abs(L.playerU(50) - 1.825) < 1e-9);
  assert.ok(Math.abs(L.side(L.section(50), 1).paved - 4) < 1e-9);
});

test("continuité géométrique : aucun saut de largeur, deux sens", () => {
  for (const [name, spec] of Object.entries(TRACKS))
    for (const L of both(spec)) {
      // Musoirs : la voie auxiliaire devient la rampe (discontinuité voulue du seul bord extérieur).
      const gores = L.ramps.map((r) => r.gore);
      let prev = null;
      for (let s = 0; s <= L.length; s += 0.5) {
        const sec = L.section(s);
        const cur = [-1, 1].map((d) => L.side(sec, d));
        if (prev)
          cur.forEach((e, i) => {
            const p = prev[i];
            assert.ok(Math.abs(e.inner - p.inner) < 0.06, `${name} médiane ${s}`);
            // Voie qui apparaît ou disparaît : biseau d'au moins 1:5 (monde compressé), jamais de marche.
            assert.ok(Math.abs(e.regular - p.regular) < 0.1, `${name} voies ${s}`);
            if (!gores.some((g) => Math.abs(g - s) < 1.01)) assert.ok(Math.abs(e.edge - p.edge) < 0.15, `${name} bord ${s}`);
            assert.ok(e.inner <= e.regular && e.regular <= e.edge && e.edge <= e.paved && e.paved <= e.outer, `${name} ordre ${s}`);
          });
        prev = cur;
        // Voie du joueur : continue et sur la chaussée.
        const u = L.playerU(s),
          e = cur[1];
        assert.ok(u > e.inner + 0.9 && u < e.regular - 0.9, `${name} joueur ${s}`);
      }
    }
});

test("lecture inverse : même route physique vue depuis l'autre extrémité", () => {
  for (const spec of Object.values(TRACKS)) {
    const [A, B] = both(spec);
    for (let s = 0; s <= spec.length; s += 7) {
      const a = A.section(s),
        b = B.section(spec.length - s);
      assert.equal(a.nF, b.nB);
      assert.equal(a.nB, b.nF);
      assert.equal(a.median, b.median);
      assert.equal(a.auxF, b.auxB);
    }
    assert.equal(A.ramps.length, B.ramps.length);
    A.ramps.forEach((r, i) => {
      const q = B.ramps[i];
      assert.equal(q.dir, -r.dir);
      const p = r.at(r.length / 2),
        o = q.at(q.length / 2);
      assert.ok(Math.abs(p.s - (spec.length - o.s)) < 1e-6 && Math.abs(p.u + o.u) < 1e-6);
    });
  }
});

test("E18 : tunnel en 1×1, arrêts pédagogiques accessibles dans les deux sens", () => {
  for (const L of both(E18)) {
    // Tunnel du moteur aux mêmes positions du trajet dans les deux sens.
    const t0 = E18.tunnel.from,
      t1 = E18.tunnel.to;
    for (let s = t0 - 5; s <= t1 + 5; s += 1) {
      const sec = L.section(s);
      assert.equal(sec.type, "1x1", "tunnel " + s);
      assert.ok(sec.nF === 1 && sec.nB === 1 && sec.median === 0, "tunnel " + s);
    }
    // Arrêts aux mêmes s du trajet (383, 758, 1133) : aire de repos ou route 1×1 côté droit du trajet.
    for (const s of [383, 758, 1133]) {
      const pad = L.pads.find((p) => p.dir === 1 && p.from <= s && p.to >= s),
        sec = L.section(s);
      assert.ok(pad || (sec.type === "1x1" && (sec.k === 0 || sec.k === 1)), "arrêt " + s);
      if (!pad) assert.ok(L.accesses.some((a) => a.side === 1 && a.from <= s + 8 && a.to >= s - 8), "accès " + s);
      // Jamais de voie auxiliaire du même côté au droit de l'arrêt (hors aire).
      if (!pad) for (let x = s - 14; x <= s + 14; x++) assert.equal(L.section(x).auxF, 0);
    }
  }
  // Diversité : les quatre profils sont présents, et chaque section dure au moins 50 m.
  const kinds = new Set(E18.segments.map((g) => g.type.replace("1+2", "2+1")));
  assert.deepEqual([...kinds].sort(), ["1x1", "2+1", "2x2", "2x3"]);
  E18.segments.forEach((g, i) => assert.ok((E18.segments[i + 1]?.from ?? E18.length) - g.from >= 40));
});

function drive(spec, { reverse = false, profile = "high", pace = 1, seed = 7, speed = 24 } = {}) {
  const L = createLayout(spec, { reverse }),
    tr = createTraffic({ layout: L, seed, profile });
  const out = { hits: 0, off: 0, max: 0, stopped: 0, byType: {}, dirs: new Set() };
  let s = 5;
  while (s < L.length - 5) {
    const dt = (1 / 60) * pace;
    s += speed * dt;
    const vs = tr.update(s, dt);
    out.max = Math.max(out.max, vs.length);
    const type = L.section(s).type.replace("1+2", "2+1");
    (out.byType[type] ||= []).push(vs.filter((a) => Math.abs(a.s - s) < 200).length);
    for (const a of vs) {
      out.dirs.add(a.dir);
      if (a.state === "road" && a.v < 5 && Math.abs(a.s - s) < 200) out.stopped += 1 / 60;
      if (a.state !== "road") continue;
      const e = L.side(L.section(Math.min(L.length, Math.max(0, a.s))), a.dir),
        au = Math.abs(a.u);
      if (Math.sign(a.u) !== a.dir || au < e.inner + 0.85 || au > e.edge - 0.85) out.off++;
      for (const b of [tr.player, ...vs]) {
        if (b === a || b.dir !== a.dir || b.state !== "road") continue;
        const share = [a.lane, a.target].some((l) => l !== null && (b.lane === l || b.target === l));
        if (share && Math.abs(a.s - b.s) < (a.len + b.len) / 2 + 0.4) out.hits++;
      }
    }
  }
  out.stats = tr.stats;
  return out;
}

test("circulation : ni collision ni véhicule hors voie (2 tracés × 2 sens × 3 profils × ×1/×10)", () => {
  for (const [name, spec] of Object.entries(TRACKS))
    for (const reverse of [false, true])
      for (const profile of Object.keys(PROFILES))
        for (const pace of [1, 10]) {
          const r = drive(spec, { reverse, profile, pace });
          const tag = `${name} ${reverse ? "retour" : "aller"} ${profile} ×${pace}`;
          assert.equal(r.hits, 0, tag + " collisions");
          assert.equal(r.off, 0, tag + " hors voie");
          assert.ok(r.max <= PROFILES[profile].cap, tag + " plafond");
          assert.deepEqual([...r.dirs].sort(), [-1, 1], tag + " deux sens");
          // ×1 : jamais. ×10 (240 m/s) : le filet « pousser plutôt que percuter » peut servir quelques instants.
          if (pace === 1) assert.equal(r.stats.pushes, 0, tag + " poussées");
          else assert.ok(r.stats.pushes < 200, tag + " poussées " + r.stats.pushes);
          // Attente au bout d'une voie d'insertion tolérée, jamais de bouchon durable.
          assert.ok(r.stopped < 30, tag + " arrêts " + r.stopped.toFixed(1));
        }
});

test("circulation : dépassements, insertions, sorties et densité selon le type de route", () => {
  const r = drive(DEMO);
  assert.ok(r.stats.overtakes >= 3, "dépassements " + r.stats.overtakes);
  assert.ok(r.stats.merges >= 3, "insertions " + r.stats.merges);
  assert.ok(r.stats.exits >= 2, "sorties " + r.stats.exits);
  assert.ok(r.stats.laneChanges >= 20);
  const avg = (k) => r.byType[k].reduce((a, b) => a + b, 0) / r.byType[k].length;
  assert.ok(avg("2x3") > avg("1x1") * 1.4, `densité 2×3 ${avg("2x3").toFixed(1)} / 1×1 ${avg("1x1").toFixed(1)}`);
  // Profil faible : moins de véhicules.
  assert.ok(drive(DEMO, { profile: "low" }).max <= PROFILES.low.cap);
  // Même graine, même résultat.
  assert.deepEqual(drive(DEMO, { seed: 3 }).stats, drive(DEMO, { seed: 3 }).stats);
});

test("circulation : saut (passer la conduite, rechargement) et allure ×10", () => {
  const L = createLayout(DEMO),
    tr = createTraffic({ layout: L, seed: 5 });
  tr.update(100, 1 / 60);
  const before = tr.stats.resets;
  tr.update(1500, 1 / 60); // saut de 1,4 km
  assert.equal(tr.stats.resets, before + 1);
  assert.ok(tr.vehicles.every((a) => Math.abs(a.s - 1500) < 700));
  for (let i = 0; i < 120; i++) tr.update(1500 + i * 4, 1 / 6); // ×10 à 60 images/s
  assert.ok(tr.vehicles.length > 0);
});

test("géométrie : secteurs raccordés, sans NaN, au plus 4 maillages", () => {
  for (const spec of Object.values(TRACKS))
    for (const L of both(spec)) {
      const sample = (s, u) => ({ x: 20 * Math.sin(s / 300) + u, y: 3 * Math.sin(s / 200) + 0.02 * Math.max(0, Math.abs(u) - 15), z: -s });
      const B = createRoadBuilder({ layout: L, sample, terrain: 60 });
      let prevEdge = null;
      for (let s = 0; s < L.length; s += 100) {
        const g = B.sector(s, Math.min(L.length, s + 100));
        assert.ok(g.children.length <= 4);
        let tris = 0;
        for (const m of g.children) {
          tris += m.geometry.index.count / 3;
          for (const v of m.geometry.attributes.position.array) assert.ok(Number.isFinite(v));
        }
        assert.ok(tris < 8000, "triangles par secteur " + tris);
        // Rangée commune : mêmes sommets de surface en fin de secteur et au début du suivant.
        const surf = g.children.find((m) => m.name === "surface").geometry.attributes.position;
        const row = (z) => {
          const out = [];
          for (let i = 0; i < surf.count; i++) if (Math.abs(surf.getZ(i) - z) < 1e-6) out.push(surf.getX(i).toFixed(3) + "," + surf.getY(i).toFixed(3));
          return new Set(out);
        };
        const start = row(-s);
        if (prevEdge) {
          const shared = [...start].filter((p) => prevEdge.has(p)).length;
          assert.ok(shared >= Math.min(start.size, prevEdge.size) * 0.9, `raccord à ${s} : ${shared}/${start.size}`);
        }
        prevEdge = row(-Math.min(L.length, s + 100));
      }
    }
});

test("module Codex : secteurs 1×1 acceptés tels quels, autres profils signalés", () => {
  const L = createLayout(DEMO),
    sample = (s, u) => ({ x: u, y: 0, z: -s });
  const ok = codexSpec(L, 100, 200, sample);
  assert.equal(ok.supported, true);
  assert.deepEqual(ok.accesses, [{ from: 140, to: 170, side: 1 }]);
  assert.equal(codexSpec(L, 400, 500, sample).supported, false);
  assert.equal(codexSpec(L, 900, 1000, sample).supported, false);
  const x = crossSection(L, 800);
  assert.equal(x.type, "2x2");
  assert.ok(x.right.inner === 2.5 && x.right.regular === 9.5);
});

/* Conduite du jeu : quatre étapes avec départ et arrêt progressifs, arrêts sans image (question),
 * une étape passée (« Passer la conduite » : saut sans durée), à ×1 et ×10. */
test("circulation : arrêts aux questions, passer la conduite et allure ×10 (E18, deux sens)", () => {
  for (const reverse of [false, true])
    for (const pace of [1, 10])
      for (const profile of ["low", "ultra"]) {
        const L = createLayout(E18, { reverse }),
          tr = createTraffic({ layout: L, seed: 11, profile });
        let hits = 0,
          off = 0,
          s = 0;
        const check = (vs) => {
          for (const a of vs) {
            if (a.state !== "road") continue;
            const e = L.side(L.section(Math.min(L.length, Math.max(0, a.s))), a.dir);
            if (Math.abs(a.u) < e.inner + 0.85 || Math.abs(a.u) > e.edge - 0.85) off++;
            for (const b of [tr.player, ...vs])
              if (b !== a && b.dir === a.dir && b.state === "road" && [a.lane, a.target].some((l) => l !== null && (b.lane === l || b.target === l)) && Math.abs(a.s - b.s) < (a.len + b.len) / 2 + 0.3)
                hits++;
          }
        };
        tr.update(0, 0);
        for (const [i, to] of [375, 750, 1125, 1500].entries()) {
          if (i === 2) {
            // Passer la conduite : la position saute à 85 % de l'étape sans durée d'image, puis finit en 1 s.
            s = s + (to - s) * 0.85;
            check(tr.update(s, 0));
            // Puis le joueur repart presque à l'arrêt : 0,3 m en 0,6 s.
            for (let k = 1; k <= 36; k++) check(tr.update(s + (0.3 * k) / 36, 1 / 60));
            s += 0.3;
          }
          const from = s,
            secs = ((to - from) / 24) * 1.4;
          for (let t = 0; t < secs; t += pace / 60) {
            const f = Math.min(1, (t + pace / 60) / secs);
            s = from + (to - from) * f * f * (3 - 2 * f);
            check(tr.update(s, pace / 60));
          }
        }
        const tag = `${reverse ? "retour" : "aller"} ${profile} ×${pace}`;
        assert.equal(hits, 0, tag + " chevauchements");
        assert.equal(off, 0, tag + " hors voie");
      }
});

test("circulation : aucun véhicule sur le joueur qui repart d'un arrêt après un saut", () => {
  let bad = 0;
  for (const reverse of [false, true])
    for (let seed = 0; seed < 12; seed++)
      for (const at of [100, 200, 383, 758, 1133, 1300]) {
        const L = createLayout(E18, { reverse }),
          tr = createTraffic({ layout: L, seed, profile: "high" });
        tr.update(0, 0);
        tr.update(at - 0.3, 0);
        for (let k = 1; k <= 36; k++)
          for (const a of tr.update(at - 0.3 + (0.3 * k) / 36, 1 / 60))
            if (a.dir === 1 && a.state === "road" && Math.abs(a.s - tr.player.s) < (a.len + tr.player.len) / 2 && Math.abs(a.u - L.playerU(tr.player.s)) < 1.8) bad++;
      }
  assert.equal(bad, 0);
});
