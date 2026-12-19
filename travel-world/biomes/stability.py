"""Parcours routier V7–V9.1 sur serveur local. Voir docs/ROAD_STABILITY.md."""
import json
import shutil
import sys
from pathlib import Path

from playwright.sync_api import sync_playwright

from budgets import expected, limits

# Même estimation des tampons et textures que check.py, sans écrire les relevés V7.6.
instrument = (Path(__file__).resolve().parents[1] / "v7-check.py").read_text().split('instrument = """')[1].split('"""')[0]
cases = [
    ("europe", "londres", "paris", 615, [60, 240, 599, 600, 615, 750, 850, 1130, 1480]),
    ("europe", "stockholm", "oslo", 1365, [240, 548, 850, 990, 1320, 1365, 1480]),
    ("europe", "marseille", "nice", 240, [35, 240, 500, 1180, 1470]),
    ("france", "paris", "reims", 240, [25]),
    ("europe", "berlin", "prague", 615, [310]),
    ("france", "grenoble", "annecy", 615, [440]),
    ("europe", "budapest", "belgrade", 615, [620]),
]


def measure(browser, url, profile):
    page = browser.new_page(viewport={"width": 640, "height": 360})
    page.set_default_timeout(135000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("response", lambda r: errors.append(r.url) if r.status >= 400 else None)
    page.on("console", lambda m: errors.append(m.text) if m.type == 'error' or 'Repli' in m.text else None)
    page.goto(url + "?v7=" + profile)
    page.evaluate("""ERM.App.enterFree('europe');
        window.canvas=document.createElement('canvas');
        canvas.style='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999';
        document.body.appendChild(canvas);void 0""")
    page.evaluate(instrument + ";void 0")
    bundle = page.evaluate("""performance.getEntriesByType('resource')
        .find(r=>r.name.endsWith('/public/travel.js')).encodedBodySize""")
    page.evaluate("""performance.clearResourceTimings();
        window.world=TravelWorld.createTravelWorld(canvas);world.setVehicle('citadine');void 0""")
    rows = []
    for atlas, start, end, pump, points in cases:
        page.evaluate("""([map,from,to,pump])=>{
            world.startJourney({map,from,to,game:'parking'});world.serviceAt(pump/1500)
        }""", [atlas, start, end, pump])
        page.wait_for_function("world.snapshot().urban?.lots>0")
        for t in points:
            page.evaluate("t=>{world.driveToCheckpoint((t-.05)/1500);world.skip()}", t)
            page.wait_for_function("!world.snapshot().urban.pending")
            page.wait_for_load_state("networkidle")
            row = page.evaluate("""s=>{
                advance(s);
                const q=world.snapshot();
                return {from:q.from,s,profile:q.v7?.profile,region:q.region,offset:q.offset,
                    calls:q.model.calls,tri:q.model.triangles,textures:texBytes(),gpu:gpu()}
            }""", t)
            assert row["profile"] == profile and row["from"] == start, row
            rows.append(row)
    size = bundle + page.evaluate("""performance.getEntriesByType('resource')
        .reduce((n,r)=>n+(r.transferSize?r.encodedBodySize:0),0)""")
    page.evaluate("world.dispose()")
    page.close()
    assert not errors, errors
    assert {r["region"] for r in rows} == expected
    london = {r["s"]: r["offset"] for r in rows if r["from"] == "londres"}
    assert london[240] < 0 < london[615] and abs(london[599] - london[600]) < 0.5
    return dict(profile=profile, samples=rows, bytes=size)


def check_budget(data):
    peaks = [max(r[k] for r in data["samples"]) for k in ("calls", "tri", "textures", "gpu")]
    values = peaks[:2] + [n / 2**20 for n in (*peaks[2:], data["bytes"])]
    caps = limits[data["profile"]]
    if not all(0 < x <= cap for x, cap in zip(values, caps)):
        raise AssertionError((data["profile"], values, caps))


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"), args=["--enable-unsafe-swiftshader"])
        for name in sys.argv[2:] or ("low", "high", "ultra"):
            result = measure(browser, f"http://127.0.0.1:{int(sys.argv[1])}/", name)
            print(json.dumps(result), flush=True)
            check_budget(result)
        browser.close()
