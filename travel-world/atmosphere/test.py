"""Depuis travel-world, lancer python -m http.server 8153 --bind 127.0.0.1."""
from pathlib import Path
from playwright.sync_api import sync_playwright

url = 'http://127.0.0.1:8153/atmosphere/demo.html?'
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path='/usr/bin/chromium',
        args=['--no-sandbox', '--enable-unsafe-swiftshader', '--use-angle=swiftshader'])
    page = browser.new_page(viewport={'width': 1120, 'height': 630})
    errors = []
    page.on('pageerror', lambda e: errors.append(str(e)))
    page.on('console', lambda m: errors.append(m.text) if 'Shader Error' in m.text else None)

    def check(profile, mood, expected, extra='', save=False):
        page.goto(url + f'profile={profile}&mood={mood}' + extra)
        assert page.evaluate('!!window.first'), errors
        result = page.evaluate('window.ready')
        print(profile, mood, result, flush=True)
        assert not errors, errors
        assert result['mode'] == expected
        calls, triangles, budget = {'low': (120, 180000, 23000),
            'high': (190, 420000, 496000), 'ultra': (280, 850000, 693000)}[profile]
        assert result['calls'] <= calls and result['triangles'] <= triangles
        assert result['bytes'] <= budget
        if save:
            page.screenshot(path=Path(f'{profile}-{mood}.jpg'), quality=91)
        if mood != 'reference':
            state = page.evaluate('release()')
            assert state['restored'] and state['textures'] == 2, state
        return result

    check('high', 'reference', 'reference', save=True)
    for profile in ('high', 'low', 'ultra'):
        for mood in ('day', 'sunset', 'overcast'):
            check(profile, mood, 'webp' if profile == 'low' else 'hdr', save=True)
    assert check('high', 'day', 'gradient', '&budget=0')['bytes'] == 0
    check('ultra', 'sunset', 'disposed', '&cancel')
    check('high', 'day', 'webp', '&budget=80000')
    page.route('**/*.hdr', lambda route: route.abort())
    check('high', 'day', 'webp')
    page.route('**/sky/**', lambda route: route.abort())
    check('high', 'day', 'gradient')
    browser.close()
