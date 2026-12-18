"""Scène locale uniquement. Les captures sont écrites dans le dossier courant."""
from playwright.sync_api import sync_playwright
import sys

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',
        args=['--no-sandbox','--enable-unsafe-swiftshader','--use-angle=swiftshader'])
    errors = []

    def check(profile, extra='', expected=True, capture=False):
        page = browser.new_page(viewport={'width':1120,'height':630})
        page.on('pageerror', lambda e: errors.append(str(e)))
        page.on('console', lambda m: errors.append(m.text) if 'Shader Error' in m.text else None)
        if 'broken' in extra:
            page.route('**/Grass004/**', lambda route: route.abort())
        page.goto('http://127.0.0.1:8154/road-realism/demo.html?profile='+profile+extra)
        page.wait_for_function('!!window.ready',timeout=60000)
        stats = page.evaluate('window.ready')
        print(profile, extra, stats, flush=True)
        assert not errors and stats, errors
        assert stats['road'] == expected and stats['old'] != expected
        calls, triangles = {'low':(120,180000),'high':(190,420000),'ultra':(280,850000)}[profile]
        assert stats['calls'] <= calls and stats['triangles'] <= triangles
        assert stats['bytes'] <= 1.5*1024**2
        if expected:
            assert stats['bytes'] == {'low':84968,'high':508950,'ultra':1251860}[profile]
            assert stats['gpuRoad'] < {'low':48,'high':96,'ultra':192}[profile]*1024**2
            assert stats['calls'] == page.evaluate('before.calls')
        if 'budget' in extra:
            assert stats['bytes'] == 0
        if capture:
            name = profile if expected else 'before'
            for view in ['road','access','bend']:
                page.evaluate('v=>draw(v)', view)
                page.screenshot(path=f'{name}-{view}.jpg', quality=93)
        restored = page.evaluate('restore()')
        assert restored['old']
        if expected:
            assert stats['textures']-restored['textures'] == (6 if profile=='low' else 7)
        page.close()

    check('high','&reference',False,True)
    for p in ['high','low','ultra']:
        check(p,capture=True)
    for reason in ['&budget=0','&broken','&cancel']:
        check('high',reason,False)
    if '--atmosphere' in sys.argv:
        check('high','&atmosphere')
    browser.close()
