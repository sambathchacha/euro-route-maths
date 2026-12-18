#!/usr/bin/env python3
"""V7.4 · atlas urbains (Gemini) → bibliothèque v74.

Usage : python3 -I build-urban-atlases.py <dossier_atlas_maitres> <bibliotheque_v74>

Pour chaque atlas décrit dans urban-cells.json :
- diff  : couleur, cellules intactes, gouttières grises remplacées par un prolongement flou des cellules (push-pull),
          pour qu'aucun fond gris ne bave dans les mipmaps autour des fenêtres ;
- nor   : normale OpenGL dérivée de la luminance de la même image (vitrages plats) ;
- orm   : R occlusion de cavité, G rugosité (vitrage 0,1), B métal (cadres métalliques selon la cellule) ;
- emi   : masque émissif limité aux vitrages (montants et traverses fins exclus), modulé par la luminance ;
- garde-corps : alpha nettoyé (poussières supprimées), couleurs des bords recalculées depuis le métal opaque
          (plus de halo béton gris), aucune autre carte (constantes de matériau) ;
- soubassements : quatre bandes, mêmes cartes que les atlas ;
- masks/ao_ground : rampe d'occlusion universelle de pied de mur, dérivée de la moyenne des quatre bandes mais
          distincte d'elles (aucune texture de soubassement n'est requise pour l'utiliser).
Écrit aussi <bibliotheque>/reports/atlases.json : UV normalisées exactes, tailles réelles, empreintes des maîtres.
"""
import hashlib
import json
import os
import sys

import numpy as np
from PIL import Image, ImageFilter

SRC, OUT = sys.argv[1], sys.argv[2]
HERE = os.path.dirname(os.path.abspath(__file__))
CELLS = json.load(open(os.path.join(HERE, "urban-cells.json")))
SIZES = {"square": [1024, 512, 256], "wide": [1408, 1024, 512, 256]}


def push_pull(img, w):
    """Remplit les pixels de poids nul par prolongement lissé des pixels connus (img H×W×C float, w H×W)."""
    h0, w0 = w.shape
    H, W = 1 << int(np.ceil(np.log2(h0))), 1 << int(np.ceil(np.log2(w0)))
    I = np.zeros((H, W, img.shape[2]))
    M = np.zeros((H, W))
    I[:h0, :w0] = img * w[..., None]
    M[:h0, :w0] = w
    levels = [(I, M)]
    while I.shape[0] > 1 and I.shape[1] > 1:
        I = I.reshape(I.shape[0] // 2, 2, I.shape[1] // 2, 2, -1).sum((1, 3))
        M = M.reshape(M.shape[0] // 2, 2, M.shape[1] // 2, 2).sum((1, 3))
        levels.append((I, M))
    I, M = levels[-1]
    cur = I / np.maximum(M, 1e-6)[..., None]
    for I, M in reversed(levels[:-1]):
        up = cur.repeat(2, 0).repeat(2, 1)[: I.shape[0], : I.shape[1]]
        known = I / np.maximum(M, 1e-6)[..., None]
        a = np.clip(M, 0, 1)[..., None]
        cur = known * a + up * (1 - a)
    return cur[:h0, :w0]


def blur(a, r):
    if r <= 0:
        return a
    im = Image.fromarray(np.clip(a * 255, 0, 255).astype(np.uint8))
    return np.asarray(im.filter(ImageFilter.GaussianBlur(r))).astype(float) / 255


def morph(mask, size, op):
    im = Image.fromarray((mask * 255).astype(np.uint8))
    f = ImageFilter.MinFilter(size) if op == "erode" else ImageFilter.MaxFilter(size)
    return np.asarray(im.filter(f)) > 127


def thin_runs(m, k):
    """Ne garde que les suites de vrais d'au plus k éléments (barres fines, pas un intérieur sombre)."""
    out = np.zeros_like(m)
    i = 0
    while i < len(m):
        if m[i]:
            j = i
            while j < len(m) and m[j]:
                j += 1
            if j - i <= k:
                out[i:j] = True
            i = j
        else:
            i += 1
    return out


def sha(p):
    return hashlib.sha256(open(p, "rb").read()).hexdigest()


def save(arr, path, size, mode="RGB", q=80, lossless=False):
    H, W = arr.shape[:2]
    h = round(size * H / W)
    im = Image.fromarray(np.clip(arr * 255 + 0.5, 0, 255).astype(np.uint8), mode)
    if (W, h) != (size, h) or W != size:
        im = im.resize((size, h), Image.LANCZOS)
    os.makedirs(os.path.dirname(path), exist_ok=True)
    im.save(path, "WEBP", quality=q, method=6, lossless=lossless, exact=mode == "RGBA")
    return os.path.getsize(path), [size, h]


report = {"atlases": {}, "masks": {}}
for aid, spec in CELLS.items():
    if aid.startswith("_"):
        continue
    src = os.path.join(SRC, spec["file"])
    im = Image.open(src)
    W, H = im.size
    rgba = np.asarray(im.convert("RGBA")).astype(float) / 255
    rgb = rgba[..., :3]
    lum = rgb @ np.array([0.2126, 0.7152, 0.0722])
    own = np.zeros((H, W), bool)  # pixels appartenant à une cellule
    glass = np.zeros((H, W))
    metal = np.zeros((H, W))
    for cid, c in spec["cells"].items():
        x0, y0, x1, y1 = c["rect"]
        own[y0:y1, x0:x1] = True
        metal[y0:y1, x0:x1] = c.get("metal", spec["metal"])
        for gx0, gy0, gx1, gy1 in c.get("glass", []):
            glass[gy0:gy1, gx0:gx1] = 1
    out = {"file": spec["file"], "sha256": sha(src), "bytes": os.path.getsize(src), "size": [W, H], "cells": {}, "files": {}}
    kind = "wide" if W > H else "square"
    sizes = SIZES[kind] if aid not in ("balcony_railing", "plinth") else SIZES["square"]
    base = os.path.join(OUT, "atlases", aid)

    if aid == "balcony_railing":
        a = rgba[..., 3]
        solid = a > 24 / 255
        opened = morph(morph(solid, 3, "erode"), 3, "dilate")  # supprime les poussières isolées
        keep = morph(opened, 5, "dilate") & solid
        removed = int((solid & ~keep).sum())
        a2 = np.where(keep, a, 0)
        # couleurs : seul le métal quasi opaque fait foi, tout le reste (bords, fond béton masqué) est recalculé
        col = push_pull(rgb, (a2 > 0.85).astype(float))
        col = np.where((a2 > 0.85)[..., None], rgb, col)
        arr = np.concatenate([col, a2[..., None]], 2)
        out["clean"] = {"dust_pixels_removed": removed, "alpha_transparent_share": round(float((a2 == 0).mean()), 4),
                        "semi_transparent_px": int(((a2 > 0) & (a2 < 1)).sum())}
        for s in sizes:
            b, dim = save(arr, os.path.join(base, f"diff_{s}.webp"), s, "RGBA", q=88)
            out["files"][f"diff_{s}.webp"] = {"bytes": b, "size": dim}
    else:
        # couleur : cellules intactes, le reste prolongé depuis les cellules (plus de gouttière grise)
        col = push_pull(rgb, own.astype(float))
        col = np.where(own[..., None], rgb, col)
        L = col @ np.array([0.2126, 0.7152, 0.0722])
        # normale OpenGL depuis la luminance (relief doux), vitrages plats
        h = blur(L, 1.2)
        s = 2.2
        nx = -(np.roll(h, -1, 1) - np.roll(h, 1, 1)) * 0.5 * s * 255 / 32
        ny = (np.roll(h, -1, 0) - np.roll(h, 1, 0)) * 0.5 * s * 255 / 32
        gl = blur(glass, 1)
        nx *= 1 - gl
        ny *= 1 - gl
        n = np.stack([nx, ny, np.ones_like(nx)], 2)
        n /= np.linalg.norm(n, axis=2, keepdims=True)
        nor = n * 0.5 + 0.5
        # ORM
        ao = np.clip(1 - np.maximum(0, blur(L, 6) - L) * 2.5, 0.35, 1)
        rough = np.clip(0.86 - (L - blur(L, 10)) * 0.9, 0.4, 0.95)
        rough = np.where(metal > 0.3, np.minimum(rough, 0.5), rough)
        rough = rough * (1 - gl) + 0.1 * gl
        met = metal * (1 - gl)
        orm = np.stack([ao, rough, met], 2)
        # émissif : vitrages uniquement, montants et traverses fins exclus (couleur du cadre et structure fine)
        emi = np.zeros((H, W))
        for cid, c in spec["cells"].items():
            for gx0, gy0, gx1, gy1 in c.get("glass", []):
                x0, y0, x1, y1 = c["rect"]
                ring = np.concatenate([
                    rgb[max(y0, gy0 - 5):gy0, gx0:gx1].reshape(-1, 3), rgb[gy1:min(y1, gy1 + 5), gx0:gx1].reshape(-1, 3),
                    rgb[gy0:gy1, max(x0, gx0 - 5):gx0].reshape(-1, 3), rgb[gy0:gy1, gx1:min(x1, gx1 + 5)].reshape(-1, 3)])
                frame = np.median(ring, 0) if len(ring) else rgb[gy0, gx0]
                sub = rgb[gy0:gy1, gx0:gx1]
                near = np.abs(sub - frame).sum(2) < 0.18
                # montants et traverses : colonnes / lignes entières proches de la couleur du cadre (droites, fines)
                colm = thin_runs(near.mean(0) > 0.55, 14)
                rowm = thin_runs(near.mean(1) > 0.55, 14)
                bars = np.zeros_like(near)
                bars[:, colm] = True
                bars[rowm, :] = True
                sl = L[gy0:gy1, gx0:gx1]
                lo, hi = np.percentile(sl, 5), np.percentile(sl, 95)
                v = 0.5 + 0.5 * np.clip((sl - lo) / max(1e-3, hi - lo), 0, 1)
                emi[gy0:gy1, gx0:gx1] = np.where(bars, 0, v)
        emi = blur(emi, 0.8)
        out["emissive_share"] = round(float((emi > 0.1).mean()), 4)
        for s_ in sizes:
            b, dim = save(col, os.path.join(base, f"diff_{s_}.webp"), s_, q=80)
            out["files"][f"diff_{s_}.webp"] = {"bytes": b, "size": dim}
        for s_ in [x for x in sizes if x <= 1024]:
            for name, arr, q in (("nor", nor, 85), ("orm", orm, 80)):
                b, dim = save(arr, os.path.join(base, f"{name}_{s_}.webp"), s_, q=q)
                out["files"][f"{name}_{s_}.webp"] = {"bytes": b, "size": dim}
            if glass.any():
                b, dim = save(np.repeat(emi[..., None], 3, 2), os.path.join(base, f"emi_{s_}.webp"), s_, q=75)
                out["files"][f"emi_{s_}.webp"] = {"bytes": b, "size": dim}

    for cid, c in spec["cells"].items():
        x0, y0, x1, y1 = c["rect"]
        # UV exactes (origine en bas à gauche, flipY de three.js) : [u0, v0, du, dv]
        uv = [x0 / W, 1 - y1 / H, (x1 - x0) / W, (y1 - y0) / H]
        e = {"kind": c["kind"], "uv": [round(v, 6) for v in uv], "w": c["w"],
             "h": round(c["w"] * (y1 - y0) / (x1 - x0), 3), "px": c["rect"]}
        if c.get("glass"):
            e["glass"] = [[round((g[0] - x0) / (x1 - x0), 4), round(1 - (g[3] - y0) / (y1 - y0), 4),
                           round((g[2] - g[0]) / (x1 - x0), 4), round((g[3] - g[1]) / (y1 - y0), 4)] for g in c["glass"]]
        out["cells"][cid] = e
    report["atlases"][aid] = out
    print(aid, W, H, len(spec["cells"]), "cellules", sum(f["bytes"] for f in out["files"].values()), "octets")

# rampe d'occlusion universelle (pied de mur) : moyenne des quatre bandes, normalisée, monotone
pl = CELLS["plinth"]
im = np.asarray(Image.open(os.path.join(SRC, pl["file"])).convert("L")).astype(float) / 255
ramps = []
for c in pl["cells"].values():
    x0, y0, x1, y1 = c["rect"]
    prof = im[y0:y1, x0:x1].mean(1)
    ref = np.median(prof[int(0.15 * len(prof)): int(0.55 * len(prof))])
    r = np.clip(prof / ref, 0, 1)
    ramps.append(np.interp(np.linspace(0, 1, 64), np.linspace(0, 1, len(r)), r))
ramp = np.mean(ramps, 0)
ramp = np.minimum.accumulate(np.convolve(np.pad(ramp, 3, mode="edge"), np.ones(7) / 7, "valid"))  # haut → bas
ramp = np.clip((ramp - ramp.min()) / (1 - ramp.min()) * (1 - 0.35) + 0.35, 0.35, 1)  # 0,35 au contact du sol
arr = np.repeat(ramp[:, None], 4, 1)
os.makedirs(os.path.join(OUT, "masks"), exist_ok=True)
p = os.path.join(OUT, "masks", "ao_ground.webp")
Image.fromarray((arr * 255 + 0.5).astype(np.uint8), "L").convert("RGB").save(p, "WEBP", lossless=True)
h_m = pl["cells"]["p_stone"]["w"] * (240 / 1006)
report["masks"]["ao_ground"] = {"file": "masks/ao_ground.webp", "bytes": os.path.getsize(p), "size": [4, 64],
                                "meters": round(h_m, 3), "min": 0.35,
                                "doc": "v = 1 en haut de la rampe, 0 au sol ; échantillonner v = clamp(hauteur / meters)"}
os.makedirs(os.path.join(OUT, "reports"), exist_ok=True)
json.dump(report, open(os.path.join(OUT, "reports", "atlases.json"), "w"), indent=1, ensure_ascii=False)
print("ao_ground", report["masks"]["ao_ground"])
