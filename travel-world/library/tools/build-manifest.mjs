// Manifeste versionné de la bibliothèque V7 : fichiers, empreintes, licences, LOD, profils, replis.
// Usage : node build-manifest.mjs <bibliotheque> <rapport_collecte.json>
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [LIB, COLLECT] = process.argv.slice(2);
const R = f => JSON.parse(fs.readFileSync(path.join(LIB, f)));
const collect = JSON.parse(fs.readFileSync(COLLECT));
const sha = f => crypto.createHash('sha256').update(fs.readFileSync(path.join(LIB, f))).digest('hex');
const file = f => { if (!fs.existsSync(path.join(LIB, f))) throw new Error('absent : ' + f); return f; };
const masters = prefix => collect.filter(e => e.path.includes(prefix)).map(e => ({ path: e.path, url: e.url, bytes: e.bytes, sha256: e.sha256 }));
const PH = id => ({ provider: 'Poly Haven', page: `https://polyhaven.com/a/${id}`, license: 'CC0 1.0' });
const ACG = id => ({ provider: 'ambientCG', page: `https://ambientcg.com/view?id=${id}`, license: 'CC0 1.0' });
const glbTex = f => { // URI des textures externes d'un GLB
  const b = fs.readFileSync(path.join(LIB, f)); const len = b.readUInt32LE(12); const j = JSON.parse(b.subarray(20, 20 + len));
  return (j.images || []).filter(i => i.uri).map(i => path.normalize(path.join(path.dirname(f), i.uri)));
};
// une liste de fichiers par profil ; les GLB tirent leurs textures, remappées selon le profil
const withTex = (glbs, remap = x => x) => [...new Set(glbs.flatMap(g => [g, ...glbTex(g).map(remap)]))].map(file);
const tierRemap = (id, tiers, from, to) => u => { // tex/<id>/<taille>/<slot>.webp : taille du palier « from » → palier « to »
  const m = u.match(new RegExp(`^tex/${id}/(\\d+)/(.+)\\.webp$`)); if (!m) return u;
  const slot = m[2].split('_').pop(); const fromSize = tiers[from][slot] ?? tiers[from]; const toSize = tiers[to][slot] ?? tiers[to];
  return +m[1] === fromSize ? `tex/${id}/${toSize}/${m[2]}.webp` : u;
};

const assets = [];
// --- objets (rochers, barrière, fougère)
const LOT = { concrete_road_barrier: 'batiments', fern_02: 'vegetation', boulder_01: 'route_sol_roche', rock_face_01: 'route_sol_roche' };
const imp = R('impostors.report.json');
for (const m of R('build-models.report.json')) {
  const lods = m.lods.map(l => ({ lod: l.lod, file: file(l.file), tris: l.tris, bytes: l.bytes, texTier: l.texTier }));
  const keys = Object.keys(imp).filter(k => k === m.id || k.startsWith(m.id + '.'));
  const cross = keys.map(k => file(`models/${m.id}/${k}_cross.glb`));
  const atl = s => keys.map(k => file(`impostors/${k}_imp_${s}.webp`));
  const high = withTex(lods.map(l => l.file).concat(cross));
  const ultra = withTex(lods.map(l => l.file).concat(cross), tierRemap(m.id, m.tiers, 'high', 'ultra'));
  const low = withTex(lods.slice(1).map(l => l.file).concat(cross)); // pas de LOD0 en profil faible
  assets.push({ id: m.id, kind: m.id === 'fern_02' ? 'vegetation' : 'prop', lot: m.lot ?? LOT[m.id], source: { ...PH(m.id), masters: masters(`/${m.id}/`), tris: m.source.tris, bytes: m.source.bytes },
    variants: keys.map(k => k.split('.').pop()), lods, crossPlanes: cross, impostor: Object.fromEntries(keys.map(k => [k, { ...imp[k], atlas: { ultra: `impostors/${k}_imp_512.webp`, high: `impostors/${k}_imp_512.webp`, low: `impostors/${k}_imp_512.webp` } }])),
    textureTiers: m.tiers, profiles: { low: [...low, ...atl(512)], high: [...high, ...atl(512)], ultra: [...ultra, ...atl(512)] }, // imposteur < 25 px : cellules 128 suffisent
    fallback: m.id === 'fern_02' ? 'assets/vegetation (sprites existants)' : 'géométrie procédurale existante' });
}
// --- arbres
for (const t of R('build-trees.report.json')) {
  // Les GLB référencent : LOD0 → écorce 256, cartes diff 512 / nor 256 ; LOD1 → croisés diff 256 / nor 128.
  const cardsUltra = u => u.replace(/_cards_diff_512\.webp$/, '_cards_diff_1024.webp').replace(/_cards_nor_256\.webp$/, '_cards_nor_512.webp');
  const crossUltra = u => u.replace(/_cross_diff_256\.webp$/, '_cross_diff_512.webp').replace(/_cross_nor_128\.webp$/, '_cross_nor_256.webp');
  const trunkUltra = u => u.replace(new RegExp(`^tex/${t.id}/256/`), `tex/${t.id}/512/`);
  const prof = x => ({ // une variante
    low: [...withTex([x.lods[1].file]), file(x.atlases.imp['256'].file)], // profil faible : pas de maillage d'arbre
    high: [...withTex([x.lods[0].file]), ...withTex([x.lods[1].file]), file(x.atlases.imp['256'].file)],
    ultra: [...withTex([x.lods[0].file], u => trunkUltra(cardsUltra(u))), ...withTex([x.lods[1].file], crossUltra), file(x.atlases.imp['512'].file)],
  });
  const merge = vs => Object.fromEntries(['low', 'high', 'ultra'].map(p => [p, [...new Set(vs.flatMap(x => prof(x)[p]))]]));
  const v = t.variants, def = v.slice(0, 1), opt = v.slice(1);
  assets.push({ id: t.id, kind: 'tree', lot: 'vegetation', source: { ...PH(t.id), masters: masters(`/${t.id}/`), tris: t.source.tris, bytes: t.source.bytes },
    variants: v.map((x, i) => ({ name: x.name, default: i === 0, size: x.size, lods: x.lods.map(l => ({ lod: l.lod, file: l.file, tris: l.tris, bytes: l.bytes })), impostor: { ...x.impostor, atlas: { low: x.atlases.imp['256'].file, high: x.atlases.imp['256'].file, ultra: x.atlases.imp['512'].file } } })),
    lodPolicy: { meshAbovePx: 100, crossBetweenPx: [25, 100], impostorBelowPx: 25, hysteresis: 0.15, lowProfileMesh: false },
    textureTiers: { trunk: { ultra: 512, high: 256 }, cardsDiff: { ultra: 1024, high: 512 }, cardsNor: { ultra: 512, high: 256 }, crossDiff: { ultra: 512, high: 256, low: 256 }, crossNor: { ultra: 256, high: 128, low: 128 }, impostor: { ultra: 512, high: 256, low: 256 } },
    profiles: merge(def), optionProfiles: opt.length ? merge(opt) : undefined,
    fallback: 'assets/vegetation/veg_sapin_01.webp, veg_bouleau_01.webp (sprites existants)' });
}
// --- surfaces
for (const s of R('build-surfaces.report.json')) {
  const prof = p => ['diff', 'nor', 'orm'].map(k => file(`surfaces/${s.id}/${s.tiers[p][k]}/${k}.webp`));
  const acg = /^[A-Z]/.test(s.id);
  assets.push({ id: s.id, kind: 'surface', lot: s.lot, source: { ...(acg ? ACG(s.id) : PH(s.id)), masters: masters(`/${s.id}/`), bytes: s.source.bytes },
    channels: { orm: 'R occlusion (255 si absente), G rugosité, B métal = 0', nor: 'OpenGL +Y' }, tiling: true, textureTiers: s.tiers,
    profiles: { low: prof('low'), high: prof('high'), ultra: prof('ultra') }, fallback: 'assets/terrain (WebP existants)' });
}
// --- ciels
const SKYLOT = { kloofendal_38d_partly_cloudy: 'ciel', grasslands_sunset: 'option', rural_asphalt_road: 'option' };
for (const h of R('build-hdri.report.json')) {
  const f = n => file(`sky/${h.id}/${n}`);
  assets.push({ id: h.id, kind: 'sky', lot: SKYLOT[h.id], source: { ...PH(h.id), masters: masters(`/${h.id}/`), bytes: h.source.bytes },
    note: h.id === 'kloofendal_38d_partly_cloudy' ? 'Habitations visibles sous l’horizon : utiliser au-dessus du relief ou masquer par le terrain.' : undefined,
    irradianceSH9: h.sh9, energyDelta: h.energy_delta,
    // le crépuscule ne sert qu'en profil élevé ou ultra : environnement 256 suffit à l'irradiance en élevé
    profiles: { low: [f('env_256.hdr'), f('bg_512.webp')], high: [f(h.id === 'grasslands_sunset' ? 'env_256.hdr' : 'env_512.hdr'), f('bg_1024.webp')], ultra: [f('env_512.hdr'), f('bg_2048.webp')] },
    fallback: 'ciel procédural existant' });
}
// --- tableau des fichiers
const files = {};
for (const a of assets) for (const p of [...Object.values(a.profiles), ...Object.values(a.optionProfiles || {})]) for (const f of p) files[f] ??= { bytes: fs.statSync(path.join(LIB, f)).size, sha256: sha(f) };
for (const f of fs.readdirSync(LIB, { recursive: true }).filter(f => /\.(glb|webp|hdr)$/.test(f))) files[f] ??= { bytes: fs.statSync(path.join(LIB, f)).size, sha256: sha(f), note: 'variante non référencée par défaut' };
const manifest = {
  name: 'Euro-Route V7 · bibliothèque graphique', version: '7.0.0-prep.1', generated: new Date().toISOString().slice(0, 10),
  conventions: { units: 'mètre, Y vers le haut, pivot au pied', glb: 'KHR_mesh_quantization, EXT_texture_webp, textures externes partagées', profiles: ['low', 'high', 'ultra'],
    textureRemap: 'Les GLB référencent le palier « high » (LOD0) ou « low » (LOD suivants). Pour un autre profil, remapper les URI selon profiles.<p>.' },
  budgetsRef: 'docs/PLAN_GRAPHIQUE_V7.md#budgets-proposés-pour-une-seule-v70',
  defaultSet: { region: 'Scandinavie', lots: ['route_sol_roche', 'vegetation', 'ciel', 'batiments'], dusk: 'grasslands_sunset (profil élevé)' },
  assets, files: Object.fromEntries(Object.entries(files).sort()),
};
fs.writeFileSync(path.join(LIB, 'manifest.json'), JSON.stringify(manifest, null, 1) + '\n');
console.log('assets', assets.length, 'files', Object.keys(files).length);
