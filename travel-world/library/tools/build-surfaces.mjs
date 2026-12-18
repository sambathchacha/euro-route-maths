// Surfaces PBR tuilables : couleur, normale OpenGL, ORM (R=1 occlusion neutre, G=rugosité, B=0 métal).
// Usage : node build-surfaces.mjs <racine_maitres> <bibliotheque>
//   racine_maitres contient raw/ (arborescence Drive Commun|Scandinavie) et acg/<id>/ (ZIP ambientCG extraits).
// Occlusion : canal R de l'ORM si la source fournit une carte AO, sinon 255.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
const [SRC, OUT] = process.argv.slice(2);
const T_ROAD = { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 1024, nor: 1024, orm: 512 }, low: { diff: 512, nor: 512, orm: 256 } };
const T_MID = { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 512, nor: 512, orm: 256 }, low: { diff: 256, nor: 256, orm: 256 } };
const T_GROUND = { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 1024, nor: 512, orm: 256 }, low: { diff: 512, nor: 256, orm: 256 } };
const ph = (dir, id) => ({ diff: `raw/${dir}/${id}/${id}_diff_2k.png`, nor: `raw/${dir}/${id}/${id}_nor_gl_2k.png`, rough: `raw/${dir}/${id}/${id}_rough_2k.png` });
const acg = (id, ao = true) => ({ diff: `acg/${id}/${id}_2K-JPG_Color.jpg`, nor: `acg/${id}/${id}_2K-JPG_NormalGL.jpg`, rough: `acg/${id}/${id}_2K-JPG_Roughness.jpg`, ...(ao ? { ao: `acg/${id}/${id}_2K-JPG_AmbientOcclusion.jpg` } : {}) });
const SURF = [
  // route au plus près de la caméra : couleur et normale 1024 en profil élevé
  { id: 'asphalt_02', files: ph('Commun', 'asphalt_02'), lot: 'route_sol_roche', tiers: { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 1024, nor: 1024, orm: 512 }, low: { diff: 512, nor: 512, orm: 256 } } },
  // accotement, sol et roche : détail à mi-distance, normale et ORM réduites
  { id: 'gravel_road', files: ph('Commun', 'gravel_road'), lot: 'route_sol_roche', tiers: { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 512, nor: 512, orm: 256 }, low: { diff: 256, nor: 256, orm: 256 } } },
  { id: 'grass_ground', files: ph('Commun', 'grass_ground'), lot: 'route_sol_roche', tiers: { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 1024, nor: 512, orm: 256 }, low: { diff: 512, nor: 256, orm: 256 } } },
  { id: 'rock_face', files: ph('Scandinavie', 'rock_face'), lot: 'route_sol_roche', tiers: { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 512, nor: 512, orm: 256 }, low: { diff: 256, nor: 256, orm: 256 } } },
  // variantes facultatives (sous-bois, roche moussue) : hors lot de départ
  { id: 'brown_mud_leaves_01', files: ph('Commun', 'brown_mud_leaves_01'), lot: 'option', tiers: { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 512, nor: 512, orm: 256 }, low: { diff: 256, nor: 256, orm: 256 } } },
  { id: 'RoofingTiles012C', files: acg('RoofingTiles012C'), lot: 'batiments', tiers: T_MID, license: 'CC0 ambientCG' },
  // alternatives ambientCG aux familles Poly Haven, pour d'autres régions
  { id: 'Asphalt001', files: acg('Asphalt001', false), lot: 'option', tiers: T_ROAD, license: 'CC0 ambientCG' },
  { id: 'Grass004', files: acg('Grass004'), lot: 'option', tiers: T_GROUND, license: 'CC0 ambientCG' },
  { id: 'Gravel018', files: acg('Gravel018'), lot: 'option', tiers: T_MID, license: 'CC0 ambientCG' },
  { id: 'mossy_rock', files: ph('Scandinavie', 'mossy_rock'), lot: 'option', tiers: { ultra: { diff: 1024, nor: 1024, orm: 512 }, high: { diff: 1024, nor: 512, orm: 256 }, low: { diff: 512, nor: 256, orm: 256 } } },
];
const report = [];
for (const s of SURF) {
  const f = k => path.join(SRC, s.files[k]);
  const e = { id: s.id, lot: s.lot, tiers: s.tiers, license: s.license || 'CC0 Poly Haven', source: { files: s.files, bytes: Object.keys(s.files).reduce((a, k) => a + fs.statSync(f(k)).size, 0) }, sizes: {} };
  const ao = s.files.ao ? await sharp(f('ao')).greyscale().raw().toBuffer({ resolveWithObject: true }) : null;
  const rough = await sharp(f('rough')).greyscale().raw().toBuffer({ resolveWithObject: true });
  const { width: w, height: h } = rough.info;
  const orm = Buffer.alloc(w * h * 3);
  for (let i = 0; i < w * h; i++) { orm[3*i] = ao ? ao.data[i * ao.info.channels] : 255; orm[3*i+1] = rough.data[i * rough.info.channels]; orm[3*i+2] = 0; }
  for (const size of [1024, 512, 256]) {
    const dir = path.join(OUT, 'surfaces', s.id, String(size)); fs.mkdirSync(dir, { recursive: true });
    await sharp(f('diff')).removeAlpha().resize(size, size, { kernel: 'lanczos3' }).webp({ quality: 78, effort: 6 }).toFile(path.join(dir, 'diff.webp'));
    await sharp(f('nor')).removeAlpha().resize(size, size, { kernel: 'lanczos3' }).webp({ quality: 80, effort: 6 }).toFile(path.join(dir, 'nor.webp'));
    await sharp(orm, { raw: { width: w, height: h, channels: 3 } }).resize(size, size, { kernel: 'lanczos3' }).webp({ quality: 72, effort: 6 }).toFile(path.join(dir, 'orm.webp'));
    e.sizes[size] = ['diff', 'nor', 'orm'].reduce((a, k) => a + fs.statSync(path.join(dir, k + '.webp')).size, 0);
  }
  report.push(e); console.log(s.id, e.source.bytes, '→', e.sizes);
}
fs.writeFileSync(path.join(OUT, 'build-surfaces.report.json'), JSON.stringify(report, null, 1));
