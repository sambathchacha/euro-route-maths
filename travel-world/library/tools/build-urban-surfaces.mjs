// V7.4 · surfaces PBR urbaines (15 maîtres 1K collectés) → bibliothèque v74.
// Usage : node build-urban-surfaces.mjs <dossier_PBR_maitres> <bibliotheque_v74>
// Mêmes conventions que build-surfaces.mjs (V7) : diff, nor (OpenGL +Y), orm (R occlusion, G rugosité, B métal).
// Les maîtres sont en 1K : aucun agrandissement, l'ultra plafonne à 1024. Facade011 (façade nocturne) ne sert
// que d'émissif lointain : couleur seule.
import sharp from 'sharp';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

const [SRC, OUT] = process.argv.slice(2);
// mètres couverts par la largeur de la texture (mesurés par période : briques 14 assises, bardage 8 lames, etc.)
export const SURF = [
  { id: 'Plaster001', src: 'acg', use: 'enduit', tile: 3.0 },
  { id: 'Bricks051', src: 'acg', use: 'brique', tile: 1.1 },
  { id: 'Concrete034', src: 'acg', use: 'béton lisse', tile: 2.4 },
  { id: 'CorrugatedSteel005', src: 'acg', use: 'panneau béton préfabriqué / tôle plane rivetée', tile: 2.4, metal: true },
  { id: 'CorrugatedSteel009', src: 'acg', use: 'bardage ondulé horizontal', tile: 4.6, metal: true },
  { id: 'Metal032', src: 'acg', use: 'zinc, couvertines, auvents', tile: 2.0, metal: true },
  { id: 'WoodSiding001', src: 'acg', use: 'bardage bois (peint par teinte)', tile: 1.4 },
  { id: 'RoofingTiles014A', src: 'acg', use: 'tuiles terre cuite', tile: 2.5 },
  { id: 'PavingStones150', src: 'acg', use: 'pavés (sol de démonstration)', tile: 2.0 },
  { id: 'Facade021C', src: 'acg', use: 'mur-rideau lointain (LOD1/LOD2 des tours)', tile: 43.2 },
  { id: 'Facade022C', src: 'acg', use: 'mur-rideau lointain, variante brique', tile: 40.0 },
  { id: 'Facade011', src: 'acg', use: 'émissif nocturne lointain', tile: 43.2, only: ['diff'] },
  { id: 'roof_slates_02', src: 'ph', use: 'ardoise', tile: 2.5 },
  { id: 'corrugated_iron', src: 'ph', use: 'tôle ondulée verticale', tile: 2.25, metal: true },
  { id: 'wood_inlaid_concrete_wall', src: 'ph', use: 'béton et bois (écoquartier)', tile: 3.0 },
];
const TIERS = { diff: [1024, 512, 256], nor: [1024, 512, 256], orm: [512, 256] };
const files = s => s.src === 'acg'
  ? { diff: `${s.id}/${s.id}_1K-JPG_Color.jpg`, nor: `${s.id}/${s.id}_1K-JPG_NormalGL.jpg`, rough: `${s.id}/${s.id}_1K-JPG_Roughness.jpg`, metal: `${s.id}/${s.id}_1K-JPG_Metalness.jpg` }
  : { diff: `${s.id}/${s.id}_diff_1k.jpg`, nor: `${s.id}/${s.id}_nor_gl_1k.jpg`, rough: `${s.id}/${s.id}_rough_1k.jpg`, arm: `${s.id}/${s.id}_arm_1k.jpg`, metal: `${s.id}/${s.id}_metal_1k.jpg` };

if (SRC && OUT) {
  const report = [];
  for (const s of SURF) {
    const f = files(s), has = k => f[k] && fs.existsSync(path.join(SRC, f[k])), p = k => path.join(SRC, f[k]);
    const meta = await sharp(p('diff')).metadata(), W = meta.width, H = meta.height;
    const e = { id: s.id, use: s.use, tile: s.tile, aspect: H / W, masters: {}, files: {} };
    for (const k of Object.keys(f)) if (has(k)) e.masters[k] = { file: f[k], bytes: fs.statSync(p(k)).size, sha256: crypto.createHash('sha256').update(fs.readFileSync(p(k))).digest('hex') };
    const maps = s.only || ['diff', 'nor', 'orm'];
    let orm = null;
    if (maps.includes('orm')) {
      const g = async k => (await sharp(p(k)).resize(W, H).greyscale().raw().toBuffer({ resolveWithObject: true }));
      const rough = await g('rough'), ao = has('arm') ? await g('arm') : null, met = has('metal') ? await g('metal') : null;
      orm = Buffer.alloc(W * H * 3);
      for (let i = 0; i < W * H; i++) {
        orm[3 * i] = ao ? ao.data[i * ao.info.channels] : 255;
        orm[3 * i + 1] = rough.data[i * rough.info.channels];
        orm[3 * i + 2] = met ? met.data[i * met.info.channels] : 0;
      }
    }
    for (const m of maps) for (const size of TIERS[m]) {
      const dir = path.join(OUT, 'surfaces', s.id, String(size)); fs.mkdirSync(dir, { recursive: true });
      const h = Math.round(size * H / W), out = path.join(dir, m + '.webp');
      const img = m === 'orm' ? sharp(orm, { raw: { width: W, height: H, channels: 3 } }) : sharp(p(m)).removeAlpha();
      await img.resize(size, h, { kernel: 'lanczos3' }).webp({ quality: m === 'nor' ? 82 : m === 'orm' ? 72 : 78, effort: 6 }).toFile(out);
      e.files[`${size}/${m}.webp`] = fs.statSync(out).size;
    }
    report.push(e);
    console.log(s.id, Object.values(e.files).reduce((a, b) => a + b, 0), 'octets');
  }
  fs.mkdirSync(path.join(OUT, 'reports'), { recursive: true });
  fs.writeFileSync(path.join(OUT, 'reports', 'surfaces.json'), JSON.stringify(report, null, 1));
}
