"""Bundle only the textures used by Next and the current Three.js build."""
from base64 import b64encode
from pathlib import Path
import json

root = Path(__file__).resolve().parent
world = root.parent / "travel-world"
maps = {}

def embed(key):
    path = world / "library/v7" / key
    kind = "image/webp" if path.suffix == ".webp" else "application/octet-stream"
    maps[key] = "data:" + kind + ";base64," + b64encode(path.read_bytes()).decode("ascii")

for size in (512, 1024):
    for surface in ("asphalt_02", "Grass004", "mossy_rock"):
        embed(f"surfaces/{surface}/{size}/diff.webp")
    for layer in ("nor", "orm"):
        embed(f"surfaces/asphalt_02/{size}/{layer}.webp")
    embed(f"sky/grasslands_sunset/bg_{size*2}.webp")
    embed(f"sky/grasslands_sunset/env_{size//2}.hdr")

for surface in ("Concrete034", "WoodSiding001", "Plaster001"):
    embed(f"../v74/surfaces/{surface}/512/diff.webp")

def read(path):
    return (root / path).read_text(encoding="utf-8")

html = read("index.html")
html = html.replace('<link rel="stylesheet" href="style.css" />',
                    '<style>' + read("style.css") + '</style>')
bundle = read("drive.js").replace("</script", r"<\/script")
license_text = (world / "public/THREE-LICENSE.txt").read_text(encoding="utf-8")
html = html.replace('<script src="drive.js"></script>',
                    "<!--\n" + license_text + "\nTextures CC0 • Poly Haven, ambientCG\n-->\n"
                    "<script>window.nextTextures=" + json.dumps(maps) + ";</script>\n"
                    "<script>" + bundle + "</script>")
assert 'src="drive.js"' not in html and 'href="style.css"' not in html
(root / "Euro-Route-Next.html").write_text(html, encoding="utf-8")
