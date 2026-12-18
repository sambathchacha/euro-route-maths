"""Synthèse des points du monde complet, plafonds de PLAN_GRAPHIQUE_V7."""
from pathlib import Path
from statistics import median
import json

root = Path(__file__).resolve().parents[2] / "docs/v7-4"
limits = {
    "low": (120, 180000, 48, 96, 4),
    "high": (190, 420000, 96, 192, 9),
    "ultra": (280, 850000, 192, 384, 18),
}
mib = 1024 ** 2
errors = []
print("| Profil | Points | Appels | Triangles | Textures Mio | GPU Mio | Réseau Mio | Médiane ms |")
print("|---|---:|---:|---:|---:|---:|---:|---:|")
for name, caps in limits.items():
    data = json.loads((root / (name + ".json")).read_text())
    rows = data["samples"]
    assert not data["errors"] and data["width"]
    for origin in ("stockholm", "oslo"):
        samples = [r for r in rows if r["from"] == origin]
        assert {8, 100, 200, 300, 615, 838, 1198, 1484, 1500} <= {r["s"] for r in samples}
        assert all(r["profile"] == name for r in samples)
    calls, tri, textures, gpu = (max(r[k] for r in rows) for k in ("calls", "tri", "textures", "gpu"))
    values = calls, tri, textures / mib, gpu / mib, data["bytes"] / mib
    labels = ("appels", "triangles", "textures", "GPU", "réseau")
    for label, value, cap in zip(labels, values, caps):
        if value > cap:
            errors.append(f"{name} {label} {value:.2f} > {cap}")
    ms = median(r["ms"] for r in rows)
    print(f"| [{name}]({name}.json) | {len(rows)} | {calls} | {tri} | {textures/mib:.2f} | {gpu/mib:.2f} | {values[-1]:.2f} | {ms:g} |")
if errors:
    raise SystemExit(", ".join(errors))
