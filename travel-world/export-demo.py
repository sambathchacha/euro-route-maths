"""Build the isolated Pages tree from one committed revision. No network access."""
import argparse
import re
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
FILES = {
    "css/atlas.css", "js/atlas.js", "js/postcards.js", "css/journal.css", "css/menus.css", "css/style.css", "css/travel.css", "travel-world/public/travel.js",
    *("js/" + name + ".js" for name in (
        "app", "menus", "fuel", "arith", "formats", "europeData", "mathGenerator", "problems", "progression",
        "soundEngine", "travel-ui", "travel",
    )),
}


def git(*args):
    return subprocess.check_output(["git", "-C", ROOT, *args])


def export(dest, ref):
    rev = git("rev-parse", "--verify", "--end-of-options", ref + "^{commit}").decode().strip()
    prefix = "v-" + git("rev-parse", "--short", rev).decode().strip()

    def read(name):
        return git("show", rev + ":" + name)

    html = read("index.html").decode()
    if set(re.findall(r'(?:src|href)="([^"]+\.(?:css|js))"', html)) != FILES:
        raise ValueError("Revoir la liste des ressources du jeu")
    assets = set(re.findall(r"'(assets/(?:vehicules|cockpits)/[a-zA-Z0-9_]+\.(?:png|jpg))'",
                            read("js/europeData.js").decode()))
    if len(assets) != 32:
        raise ValueError("Revoir les images du garage")
    assets.update("assets/maps/" + region + ".webp" for region in ("alsace", "france", "europe"))
    assets.update("assets/postcards/" + key + ".webp" for key in
                  re.findall(r'^  "([a-z0-9-]+)": \[', read("js/postcards.js").decode(), re.M))
    models = "travel-world/public/models/"
    assets.update(models + name for name in ("citadine.glb", "course.glb", "poidslourd.glb", "CREDITS.txt"))
    assets.update(models + "trafic/" + name + ".glb" for name in ("citadine", "monospace", "berline", "camionnette", "fourgon", "pickup"))
    html = html.replace('href="' + models, 'href="' + prefix + '/' + models)
    assets.update("assets/accueil/home_" + key + ".webp" for key in ("background","aventure","libre","creatif"))
    assets.update({"assets/accueil/BarlowCondensed-ExtraBoldItalic.ttf","assets/accueil/OFL.txt"})
    assets.update("assets/scenes/" + key + ".webp" for key in ("station","parking","peage"))
    assets.update("assets/elements/" + key + ".webp" for key in ("borne","piece1","piece2","billet5","billet10","billet20"))
    assets.update("assets/vegetation/" + key + ".webp" for key in ("veg_sapin_01","veg_bouleau_01","veg_fleurs_sauvages_01"))
    assets.update("assets/terrain/" + key + ".webp" for key in ("herbe","gravier","beton","roche","lisiere","bord","touffes"))
    assets.update("assets/architecture/" + key + ".webp" for key in ("falun","blanc","ocre","naturel","toit_noir","toit_rouge","pierre","enduit"))
    assets.update("assets/water/" + key + ".webp" for key in ("eau_lac","sable_humide","berge_gravier","berge_roche","roseaux"))
    dest.mkdir(parents=True, exist_ok=False)
    for name in sorted(FILES | assets):
        data = read(name)
        if name in FILES:
            html = html.replace('"'+name+'"', '"'+prefix+'/'+name+'"')
            if name in ("js/app.js", "js/menus.js", "js/soundEngine.js"):
                data = data.replace(b'euroRouteMaths.', b'euroRouteMathsDemo.')
            if b'euroRouteMaths.' in data:
                raise ValueError("Stockage non isolé dans " + name)
            if name == "js/app.js":
                data = data.replace(b'assets/elements/', (prefix+'/assets/elements/').encode())
            if name == "js/europeData.js":
                for asset in assets:
                    data = data.replace(asset.encode(), (prefix+'/'+asset).encode())
        file = dest / prefix / name
        file.parent.mkdir(parents=True, exist_ok=True)
        file.write_bytes(data)
    (dest / "index.html").write_text(html, encoding="utf-8")
    (dest / "THREE-LICENSE.txt").write_bytes(read("travel-world/public/THREE-LICENSE.txt"))
    (dest / ".nojekyll").touch()
    print(prefix)


if __name__ == "__main__":
    parser = argparse.ArgumentParser()
    parser.add_argument("destination", type=Path)
    parser.add_argument("--ref", default="HEAD")
    args = parser.parse_args()
    export(args.destination, args.ref)
