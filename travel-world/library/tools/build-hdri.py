"""Dérivés HDRI V7 : Radiance .hdr RLE 512×256 et 256×128 (éclairage PMREM ; 1024×512 pèse 1,6 Mio, hors budget),
fond LDR WebP 2048 / 1024 / 512 tonemappé, et 9 coefficients SH d'irradiance.
Usage : python3 -I build-hdri.py <dossier_maitres> <bibliotheque>"""
import json, os, sys
import numpy as np
from PIL import Image

SRC, OUT = sys.argv[1:3]
HDRI = [('kloofendal_38d_partly_cloudy', 'Commun/kloofendal_38d_partly_cloudy'),
        ('grasslands_sunset', 'Commun/grasslands_sunset'),
        ('rural_asphalt_road', 'Commun/rural_asphalt_road')]

def read_hdr(path):
    data = open(path, 'rb').read(); pos = 0
    while True:
        end = data.index(b'\n', pos); line = data[pos:end]; pos = end + 1
        if line.startswith(b'-Y') or line.startswith(b'+Y'): break
    h, w = int(line.split()[1]), int(line.split()[3])
    img = np.zeros((h, w, 4), np.uint8); buf = np.frombuffer(data, np.uint8)
    for y in range(h):
        if not (buf[pos] == 2 and buf[pos + 1] == 2 and (int(buf[pos + 2]) << 8 | int(buf[pos + 3])) == w):
            img[y] = buf[pos:pos + 4 * w].reshape(w, 4); pos += 4 * w; continue
        pos += 4
        for c in range(4):
            x = 0
            while x < w:
                n = int(buf[pos]); pos += 1
                if n > 128: n -= 128; img[y, x:x + n, c] = buf[pos]; pos += 1
                else: img[y, x:x + n, c] = buf[pos:pos + n]; pos += n
                x += n
    e = img[..., 3].astype(np.int32)
    f = np.where(e > 0, np.ldexp(1.0, e - 136), 0.0)
    return img[..., :3].astype(np.float64) * f[..., None]

def write_hdr(path, rgb):
    h, w, _ = rgb.shape; m = rgb.max(axis=2)
    mant, ex = np.frexp(m); scale = np.where(m > 1e-32, mant * 256.0 / np.maximum(m, 1e-32), 0)
    rgbe = np.zeros((h, w, 4), np.uint8)
    rgbe[..., :3] = np.clip(rgb * scale[..., None], 0, 255).astype(np.uint8)
    rgbe[..., 3] = np.where(m > 1e-32, ex + 128, 0).astype(np.uint8)
    out = bytearray(b'#?RADIANCE\nFORMAT=32-bit_rle_rgbe\n\n-Y %d +X %d\n' % (h, w))
    for y in range(h):
        out += bytes([2, 2, w >> 8, w & 255])
        for c in range(4):
            row = rgbe[y, :, c]; x = 0
            while x < w:
                r = 1
                while x + r < w and r < 127 and row[x + r] == row[x]: r += 1
                if r >= 4: out += bytes([128 + r, row[x]]); x += r; continue
                s = x
                while x < w and x - s < 128:
                    if x + 3 < w and row[x] == row[x + 1] == row[x + 2] == row[x + 3]: break
                    x += 1
                out += bytes([x - s]) + row[s:x].tobytes()
    open(path, 'wb').write(out)

def down(rgb, f):
    h, w, _ = rgb.shape
    return rgb.reshape(h // f, f, w // f, f, 3).mean(axis=(1, 3))

def sh9(rgb):
    h, w, _ = rgb.shape
    th = (np.arange(h) + 0.5) / h * np.pi; ph = (np.arange(w) + 0.5) / w * 2 * np.pi
    T, P = np.meshgrid(th, ph, indexing='ij')
    x, y, z = np.sin(T) * np.sin(P), np.cos(T), np.sin(T) * np.cos(P)
    dw = np.sin(T) * (np.pi / h) * (2 * np.pi / w)
    basis = [0.282095 * np.ones_like(x), 0.488603 * y, 0.488603 * z, 0.488603 * x, 1.092548 * x * y,
             1.092548 * y * z, 0.315392 * (3 * z * z - 1), 1.092548 * x * z, 0.546274 * (x * x - y * y)]
    return [[round(float((rgb[..., c] * b * dw).sum()), 5) for c in range(3)] for b in basis]

def tonemap(rgb):  # ACES approché + sRGB, exposition normalisée sur la luminance médiane
    lum = rgb @ [0.2126, 0.7152, 0.0722]; x = rgb * (0.18 / max(np.median(lum), 1e-4))
    a = (x * (2.51 * x + 0.03)) / (x * (2.43 * x + 0.59) + 0.14)
    a = np.clip(a, 0, 1); s = np.where(a <= 0.0031308, 12.92 * a, 1.055 * a ** (1 / 2.4) - 0.055)
    return (s * 255 + 0.5).astype(np.uint8)

rep = []
for hid, d in HDRI:
    src = os.path.join(SRC, d, hid + '_2k.hdr'); rgb = read_hdr(src)
    dst = os.path.join(OUT, 'sky', hid); os.makedirs(dst, exist_ok=True)
    e = {'id': hid, 'source': {'bytes': os.path.getsize(src), 'size': [rgb.shape[1], rgb.shape[0]]}, 'files': {}}
    for name, img in (('env_512.hdr', down(rgb, 4)), ('env_256.hdr', down(rgb, 8))):
        write_hdr(os.path.join(dst, name), img); e['files'][name] = os.path.getsize(os.path.join(dst, name))
    ldr = Image.fromarray(tonemap(rgb))
    for name, size, q in (('bg_2048.webp', (2048, 1024), 80), ('bg_1024.webp', (1024, 512), 80), ('bg_512.webp', (512, 256), 80)):
        ldr.resize(size, Image.LANCZOS).save(os.path.join(dst, name), quality=q, method=6)
        e['files'][name] = os.path.getsize(os.path.join(dst, name))
    e['sh9'] = sh9(down(rgb, 8))
    # contrôle : relecture du dérivé, écart d'énergie moyenne
    back = read_hdr(os.path.join(dst, 'env_512.hdr'))
    e['energy_delta'] = round(float(abs(back.mean() - rgb.mean()) / rgb.mean()), 5)
    rep.append(e); print(hid, e['source']['bytes'], '→', e['files'], 'Δénergie', e['energy_delta'])
json.dump(rep, open(os.path.join(OUT, 'build-hdri.report.json'), 'w'), indent=1)
