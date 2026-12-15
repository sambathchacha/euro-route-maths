"""Regression tests for the route button, overlays and cache versions."""
import sys
from playwright.sync_api import sync_playwright
site = sys.argv[1] if len(sys.argv)>1 else 'http://localhost:3000/'
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium', args=['--no-sandbox','--enable-unsafe-swiftshader'])
    for touch in [False,True]:
        p=browser.new_page(viewport=dict(width=360 if touch else 850,height=680 if touch else 540),has_touch=touch)
        errors=[]
        p.on('pageerror',lambda e: errors.append(str(e)))
        p.on('console',lambda m: errors.append(m.text) if m.type=='error' else None)
        p.set_default_timeout(25000)
        p.goto(site)
        assert p.locator('[src$="v=0.3.1"],[href$="v=0.3.1"]').count()==3
        def hit(selector):
            button=p.locator(selector)
            if selector=='#choose':
                assert button.evaluate('''e=>{const r=e.getBoundingClientRect();return r.width>=92&&r.height>=48&&r.right<=innerWidth&&e.scrollWidth<=e.clientWidth&&document.elementFromPoint(r.x+r.width/2,r.y+r.height/2)===e}''')
            if touch: button.tap()
            else: button.click()
        hit('#choose')
        p.select_option('#map','france')
        p.select_option('#from','marseille')
        p.select_option('#to','nice')
        hit('#go')
        hit('#stay')
        hit('#cancel')
        assert 'Zurich' in p.text_content('#cities')
        p.wait_for_selector('#quiz[open]')
        hit('#choose')
        p.select_option('#map','france')
        p.select_option('#from','marseille')
        p.select_option('#to','nice')
        hit('#go')
        hit('#leave')
        assert 'Nice' in p.text_content('#cities')
        assert 'Littoral' in p.text_content('#region')
        assert not errors,errors
        print('touch' if touch else 'mouse','OK',flush=True)
        p.close()
    browser.close()
