"""Run with Playwright for Python and system Chromium."""

from playwright.sync_api import sync_playwright
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page = browser.new_page(viewport={'width':960,'height':540})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if m.type == 'error' else None)
    page.goto('http://localhost:3000/')
    page.wait_for_function("parseFloat(track.style.transform.slice(7)) > .002")
    page.keyboard.press('Space')
    page.wait_for_timeout(500)
    def progress():
        return page.eval_on_selector('#track','e=> e.style.transform')
    frozen = progress()
    page.wait_for_timeout(400)
    assert frozen == progress()
    page.set_viewport_size(dict(width=390,height=700))
    page.wait_for_timeout(500)
    assert page.locator('canvas').evaluate('e=>e.width<e.height')
    page.locator('#pause').click()
    page.wait_for_function('v=>track.style.transform!==v', arg=frozen)
    page.locator('#restart').click()
    page.wait_for_function("parseFloat(track.style.transform.slice(7))<.003")
    assert not errors, errors
    print('Local HTTP, autoplay, keyboard, pause, resize, resume and restart OK')
    browser.close()
