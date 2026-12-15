"""Use the local HTTP server on port 3000 and Chromium."""
from pathlib import Path
Path(".cache").mkdir(exist_ok=True)
from playwright.sync_api import sync_playwright
from time import monotonic

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':960,'height':540})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.goto('http://localhost:3000/')
    def wait(selector):
        page.wait_for_selector(selector, timeout=22000)
    def progress():
        return page.locator('#track').evaluate('e=>e.style.transform')
    t=monotonic()
    wait('#quiz[open]')
    print('First stop',monotonic()-t,flush=True)
    frozen=progress()
    page.keyboard.press('8')
    page.keyboard.press('Enter')
    assert 'Ajoute' in page.inner_text('#message')
    page.wait_for_timeout(500)
    assert frozen==progress()
    page.screenshot(path='.cache/quiz.jpg')
    for key in ['1','2','OK']:
        page.get_by_text(key,exact=True).filter(visible=True).last.click()
    wait('body:not(:has(dialog[open]))')
    page.keyboard.press('Space')
    page.wait_for_timeout(500)
    frozen=progress()
    page.wait_for_timeout(400)
    assert frozen==progress()
    page.keyboard.press('Space')
    page.click('#skip')
    wait('#quiz[open]')
    page.set_viewport_size(dict(width=390,height=700))
    page.wait_for_timeout(500)
    page.screenshot(path='.cache/mobile.jpg')
    page.keyboard.press('9')
    page.keyboard.press('Enter')
    wait('body:not(:has(dialog[open]))')
    page.click('#skip')
    wait('#quiz[open]')
    assert page.inner_text('#question') == '8 + 7 ='
    page.keyboard.type('15')
    page.keyboard.press('Enter')
    wait('body:not(:has(dialog[open]))')
    page.click('#skip')
    wait('#finish[open]')
    assert page.inner_text('#km')=='0 km'
    page.click('#again')
    page.wait_for_timeout(400)
    assert not page.locator('dialog[open]').count()
    page.screenshot(path='.cache/hud.jpg')
    assert not errors,errors
    print('Journey OK')
    browser.close()
