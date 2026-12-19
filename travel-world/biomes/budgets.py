"""Contrôle des pics des sept scènes selon le plan graphique V7."""
import json
from pathlib import Path

root = Path(__file__).resolve().parents[2] / "docs/v7-6"
limits = {"low": (120,180000,48,96,4), "high": (190,420000,96,192,9), "ultra": (280,850000,192,384,18)}
expected = {"scandinavia","temperate","central","mediterranean","alpine","steppe","atlantic"}

if __name__ == "__main__":
    print("| Profil | Appels | Triangles | Textures Mio | GPU Mio | Réseau Mio |")
    print("|---|---:|---:|---:|---:|---:|")
    for name, caps in limits.items():
        data = json.loads((root / (name + ".json")).read_text())
        rows = data["samples"]
        assert not data["errors"] and len(rows)==9
        assert {s["region"] for s in rows} == expected
        assert all(s["profile"]==name for s in rows)
        calls,tri,tex,gpu = [max(r[k] for r in rows) for k in ("calls","tri","textures","gpu")]
        values = calls,tri,tex/2**20,gpu/2**20,data["bytes"]/2**20
        print(f"| [{name}]({name}.json) | {calls} | {tri} | {values[2]:.2f} | {values[3]:.2f} | {values[4]:.2f} |")
        assert all(0<x<=cap for x,cap in zip(values,caps)), (name,values,caps)
