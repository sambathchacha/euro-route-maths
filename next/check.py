"""Run from the root of a locally served checkout. Python Playwright, Chromium."""
import argparse
import json
from pathlib import Path
from playwright.sync_api import sync_playwright

parser = argparse.ArgumentParser()
parser.add_argument("--url", default="http://127.0.0.1:9127/next/")
parser.add_argument("--dir", type=Path, default=Path("next/shots"))
parser.add_argument("--frames", type=int, default=12)
parser.add_argument("--profiles", nargs="+", default=["low","high","ultra"])
parser.add_argument("--chromium", default="/usr/bin/chromium")
args = parser.parse_args()
args.dir.mkdir(parents=True,exist_ok=True)
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=args.chromium,args=["--enable-unsafe-swiftshader"])
    for q in args.profiles:
        errors=[]
        page=browser.new_page(viewport={"width":800,"height":450})
        page.on("pageerror",lambda e: errors.append(str(e)))
        page.on("console",lambda m: errors.append(m.text[:550]) if m.type=="error" else None)
        page.on("response", lambda r: errors.append(r.url) if r.status>=400 else None)
        page.goto(args.url+"?pause&q="+q)
        page.wait_for_function("window.nextDrive",timeout=120000)
        assert not errors,errors
        print(page.evaluate("""()=>{const gl=document.querySelector('canvas').getContext('webgl2')
        return gl.getParameter(gl.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL)}"""),flush=True)
        if args.frames:
            metrics=page.evaluate("n=>nextDrive.benchmark(n)",args.frames)
            print(json.dumps(metrics),flush=True)
        # Keep the simulation frozen and remove only its pause dialog.
        page.add_style_tag(content="#banner{display:none!important}")
        def shot(name,s):
            page.evaluate("s=>nextDrive.seek(s)",s)
            page.screenshot(path=args.dir/(name+".jpg"),quality=93,timeout=90000)
            print(name,flush=True)
        page.set_viewport_size({"width":1280,"height":720})
        shot(q,0)
        if q=="ultra":
            page.keyboard.press("h")
            shot("village",351)
            shot("foret",1775)
            page.keyboard.press("c")
            shot("viaduc",1275)
            page.keyboard.press("c")
            shot("pare-brise",4210)
        assert not errors,errors
        page.close()
    browser.close()
