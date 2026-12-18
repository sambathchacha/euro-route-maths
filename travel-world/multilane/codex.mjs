/* Pont vers le module de chaussée réaliste de Codex (commit 8726007, travel-world/road-realism).
 *
 * Le ruban Codex `ribbon({ start, end, sample, extent, accesses })` suppose aujourd'hui une route 1×1 centrée :
 * colonnes fixes (0, ±2, ±4, ±4,5…), bord revêtu à |u| = 4, ligne axiale à u = 0, rives à 3,68 m. Il convient donc
 * tel quel aux secteurs entièrement 1×1, accès latéraux compris. Pour les autres profils, ce module décrit ce que
 * le ruban devra recevoir (voir INTEGRATION.md, « Adaptations du module Codex »). */

/* Spécification Codex d'un secteur, ou { supported: false, reason } quand le profil dépasse le ruban actuel. */
export function codexSpec(layout, start, end, sample, extent = 9) {
  for (let s = start; s <= end; s += 2) {
    const sec = layout.section(Math.min(end, s));
    if (sec.type !== "1x1" || sec.k > 0.001 && sec.k < 0.999)
      return { supported: false, reason: `profil ${sec.type}${sec.k > 0.001 && sec.k < 0.999 ? " (transition)" : ""} à s = ${Math.round(s)}` };
    if (sec.auxF > 0 || sec.auxB > 0) return { supported: false, reason: `voie auxiliaire à s = ${Math.round(s)}` };
  }
  for (const r of layout.ramps) {
    const a = Math.min(r.at(0).s, r.at(r.length).s),
      b = Math.max(r.at(0).s, r.at(r.length).s);
    if (b > start && a < end) return { supported: false, reason: "rampe d'échangeur" };
  }
  const accesses = layout.accesses.filter((a) => a.to > start && a.from < end).map(({ from, to, side }) => ({ from, to, side }));
  return { supported: true, start, end, extent, sample, accesses };
}

/* Profil en travers à transmettre à un ruban généralisé : bornes des bandes et lignes, en u signé. */
export function crossSection(layout, s) {
  const sec = layout.section(s),
    L = layout.side(sec, -1),
    R = layout.side(sec, 1);
  return {
    s,
    type: sec.type,
    lanes: { forward: sec.nF, backward: sec.nB, width: sec.lane },
    median: { half: sec.median, dividers: sec.dividers },
    left: { inner: -L.inner, regular: -L.regular, edge: -L.edge, paved: -L.paved, outer: -L.outer, aux: L.aux },
    right: { inner: R.inner, regular: R.regular, edge: R.edge, paved: R.paved, outer: R.outer, aux: R.aux },
  };
}
