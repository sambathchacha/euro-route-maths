"""Offline and input smoke test with Chromium, using a local HTML file."""
from pathlib import Path
from playwright.sync_api import sync_playwright

root = Path(__file__).resolve().parent
url = "http://127.0.0.1:9127/Euro-Route-Next.html"
with sync_playwright() as p:
    browser = p.chromium.launch(executable_path="/usr/bin/chromium",
                                args=["--enable-unsafe-swiftshader"])
    page = browser.new_page(viewport={"width":390, "height":844},
                            has_touch=True, is_mobile=True, offline=True)
    # The managed Chromium build disallows file:// navigation. Supply only the
    # document to an offline browser context. Reject any network dependency.
    page.route(url+"*", lambda route: route.fulfill(
        path=root/"Euro-Route-Next.html", content_type="text/html; charset=utf-8"))
    errors = []
    page.on("console", lambda m: errors.append(m.text[:600]) if m.type=="error" else None)
    page.on("pageerror", lambda e: errors.append(str(e)))
    page.on("request", lambda r: errors.append(r.url) if r.url.startswith("http") and not r.url.startswith(url+"?") else None)
    for profile in ["high", "ultra", "low"]:
        page.goto(url + "?pause" + ("&q="+profile if profile!="low" else ""))
        page.wait_for_function("window.nextDrive || !document.querySelector('#loading').textContent.includes('Chargement des Alpes')", timeout=90000)
        assert not errors, errors
        assert page.evaluate("nextDrive.profile")==profile
        print(profile, "offline OK", flush=True)
    page.tap("#go")
    session=page.context.new_cdp_session(page)
    def touch(kind, keys):
        points=[]
        for i,key in enumerate(keys):
            v=page.locator('[data-key="Arrow'+key+'"]').bounding_box()
            points.append({"x":v["x"]+10,"y":v["y"]+12,"id":i})
        session.send("Input.dispatchTouchEvent",{"type":kind,"touchPoints":points})
    touch("touchStart",["Right","Up"])
    page.wait_for_function("nextDrive.car.x>5.5 && nextDrive.car.v>32", timeout=30000)
    touch("touchEnd",[])
    page.keyboard.press("p")
    page.keyboard.press("r")
    page.keyboard.down("ArrowDown")
    page.wait_for_function("nextDrive.car.v<26")
    page.keyboard.up("ArrowDown")
    page.keyboard.press("Space")
    page.add_style_tag(content="#banner{display:none!important}")
    page.evaluate("nextDrive.seek(30)")
    page.screenshot(path=root/"shots/portrait.jpg",quality=92)
    page.set_viewport_size({"width":844,"height":390})
    page.evaluate("nextDrive.seek(4210)")
    page.screenshot(path=root/"shots/paysage.jpg",quality=92)
    page.evaluate("nextDrive.seek(4799)")
    page.keyboard.press("p")
    page.wait_for_function("nextDrive.car.s==4800")
    assert "Milan" in page.locator("#state").text_content()
    page.keyboard.press("r")
    page.wait_for_function("nextDrive.car.s<100")
    assert not errors,errors
    print("Touch, keyboard, finish and restart OK")
    browser.close()
