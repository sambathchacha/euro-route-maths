"""Build the isolated Pages tree from one committed revision. No network access."""
import argparse
import json
import hashlib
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
    assets.add("js/world.js")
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
    assets.update("assets/architecture/" + key + ".webp" for key in ("falun","blanc","ocre","naturel","toit_noir","toit_rouge","pierre","enduit","atlas_british_brick","atlas_fachwerk","atlas_alpine_chalet","atlas_mediterranean_windows"))
    assets.update("assets/water/" + key + ".webp" for key in ("eau_lac","sable_humide","berge_gravier","berge_roche","roseaux"))
    # V7.0 (trajet Stockholm–Oslo) : fichiers chargés par les profils low, high et ultra, vérifiés par v7-check.py.
    v7 = "travel-world/library/v7/"
    for tree in ("fir_sapling_medium_a", "pine_tree_01_a", "tree_small_02"):
        assets.update(v7 + "impostors/" + tree + "_" + key + ".webp" for key in (
            "cards_diff_512", "cards_diff_1024", "cards_nor_256", "cards_nor_512", "cross_diff_256", "cross_diff_512",
            "cross_nor_128", "cross_nor_256", "imp_256", "imp_512"))
    assets.add(v7 + "impostors/boulder_01_imp_512.webp")
    for folder, names in (("boulder_01", ("boulder_01",) * 2), ("fern_02", ("fern_02",) * 2), ("rock_face_01", ("rock_face_01",) * 3),
                          ("fir_sapling_medium", ("fir_sapling_medium_a",) * 2), ("pine_tree_01", ("pine_tree_01_a",) * 2),
                          ("tree_small_02", ("tree_small_02",) * 2)):
        assets.update(v7 + "models/" + folder + "/" + name + "_lod" + str(i) + ".glb" for i, name in enumerate(names))
    assets.update(v7 + "sky/rural_asphalt_road/" + name for name in (
        "bg_512.webp", "bg_1024.webp", "bg_2048.webp", "env_512.hdr"))
    assets.update(v7 + "surfaces/" + key + ".webp" for key in (
        "Grass004/512/diff", "Grass004/512/nor", "Grass004/1024/diff", "Grass004/1024/nor",
        "Gravel018/256/diff", "Gravel018/512/diff",
        "brown_mud_leaves_01/256/diff", "brown_mud_leaves_01/512/diff",
        "grass_ground/256/diff", "grass_ground/512/diff",  # V7.3 : herbe sèche du sol naturel
        "gravel_road/256/diff", "gravel_road/512/diff",  # V7.5 : terre rouge (Méditerranée, régions sèches)
        *("Asphalt001/" + size + "/" + key for size in ("256","512","1024") for key in ("diff","nor","orm")),
        "asphalt_02/512/diff",
        *("mossy_rock/" + size + "/" + map for size in ("256", "512") for map in ("diff", "nor", "orm")), "mossy_rock/1024/diff"))
    for prop in ("boulder_01", "rock_face_01"):
        assets.update(v7 + "tex/" + prop + "/" + key + ".webp" for key in (
            *(size + "/" + map for size in ("256", "512") for map in ("diff", "nor", "orm")), "1024/diff", "1024/nor"))
    for prop, maps in (("fern_02", ("diff", "nor", "orm")), ("fir_sapling_medium", ("branches_diff", "branches_nor", "branches_orm")),
                       ("pine_tree_01", ("bark_diff", "bark_nor", "bark_orm", "trunk_a_diff", "trunk_a_nor", "trunk_a_orm")),
                       ("tree_small_02", ("trunk_diff", "trunk_nor", "trunk_orm"))):
        assets.update(v7 + "tex/" + prop + "/" + size + "/" + map + ".webp" for size in ("256", "512") for map in maps)
    if sum(name.startswith(v7) for name in assets) != 123:
        raise ValueError("Revoir la liste V7")
    urban = "travel-world/library/v74/"
    manifest = json.loads(read(urban + "manifest.json"))
    assets.update([urban + "manifest.json", urban + "LICENCES.md"])
    for rel in manifest["files"]:
        if not re.fullmatch(r"(?:surfaces|atlases|masks|models/townhouse_quoins|\.\./v7/surfaces)/[A-Za-z0-9_/-]+\.(?:webp|glb)", rel):
            continue
        name = "travel-world/library/" + rel[3:] if rel.startswith("../") else urban + rel
        assets.add(name)
    # V7.7 : arbres régionaux (21 GLB chargés à la demande par essence), crédits CC BY / CC0 joints, empreintes vérifiées.
    regional = "travel-world/library/v77/"
    trees = json.loads(read(regional + "manifest.json"))["trees"]
    sums = {regional + level["file"]: level["sha256"] for tree in trees.values() for level in tree["levels"]}
    if len(sums) != 21:
        raise ValueError("Revoir la liste V7.7")
    assets.update([*sums, regional + "CREDITS.txt", regional + "LICENCES.md"])
    dest.mkdir(parents=True, exist_ok=False)
    for name in sorted(FILES | assets):
        data = read(name)
        if name.startswith(urban) and name[len(urban):] in manifest["files"]:
            if hashlib.sha256(data).hexdigest() != manifest["files"][name[len(urban):]]["sha256"]:
                raise ValueError("Empreinte V7.4 incorrecte " + name)
        if name in sums and hashlib.sha256(data).hexdigest() != sums[name]:
            raise ValueError("Empreinte V7.7 incorrecte " + name)
        if name in FILES:
            html = html.replace('"'+name+'"', '"'+prefix+'/'+name+'"')
            # V7.3.1 : le bundle lit le choix graphique (euroRouteMaths.graphics) ; même espace isolé que les menus.
            if name in ("js/app.js", "js/menus.js", "js/soundEngine.js", "travel-world/public/travel.js"):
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
