"""Contrôle du véritable index exporté et des replis. URL locale de l’export puis URL de référence."""
from playwright.sync_api import sync_playwright
from urllib.parse import urlparse
import sys

def local(url):
    assert urlparse(url).hostname in ['localhost','127.0.0.1']
    return url.rstrip('/')+'/'

root,reference=map(local,sys.argv[1:])
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',
        args=['--no-sandbox','--enable-unsafe-swiftshader'])
    def trial(url,profile,blocked=None,other=False):
        page=browser.new_page(viewport={'width':640,'height':360})
        errors=[]
        page.on('pageerror',lambda error:errors.append(str(error)))
        page.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
        page.route('**/*',lambda route:route.continue_() if route.request.url.startswith(url) else route.abort())
        if blocked:
            page.route(blocked,lambda r:r.abort())
        page.goto(url+'?v7='+profile)
        page.wait_for_function('window.ERM?.App && window.TravelWorld')
        page.evaluate("""other=>{
          let c=document.createElement('canvas');
          c.style='position:fixed;inset:0;width:640px;height:360px;z-index:99999';
          c.id='v7-control'; document.body.appendChild(c);
          window.world=TravelWorld.createTravelWorld(c);
          world.startJourney(other?{from:'copenhague',to:'stockholm'}:{from:'oslo',to:'stockholm'});
          world.setVehicle('city');
        }""",other)
        if profile!='off' and not other:
            page.wait_for_function('world.snapshot().v7.ready || world.snapshot().v7.failed',timeout=90000)
            if not blocked or 'Asphalt001' in blocked:
                expected='webp' if profile=='low' else 'hdr'
                page.wait_for_function('m=>world.snapshot().v7.sky===m',arg=expected,timeout=60000)
        page.wait_for_load_state('networkidle')
        snap=page.evaluate("""()=>{
          performance.now=()=>12345;
          world.driveToCheckpoint(.1);world.skip();
          return world.snapshot();
        }""")
        v=snap['v7']
        assert abs(snap['progress']-.1)<1e-6 and not errors, errors
        if profile=='off' or other:
            assert not page.evaluate("performance.getEntriesByType('resource').some(r=>r.name.includes('/library/v7/'))")
        else:
            assert v['profile']==profile and v['active']
            if blocked and 'Asphalt001' in blocked:
                assert v['ready'] and not v['road']
            elif blocked and 'models' in blocked:
                assert v['failed'] and not v['ready']
            else:
                assert v['ready'] and v['road'] and not v['failed']
                assert v['sky']==('gradient' if blocked else 'webp' if profile=='low' else 'hdr'),v
        frame=page.locator('#v7-control').screenshot()
        page.evaluate('world.dispose()')
        page.close()
        print(profile,blocked or 'ok','hors pilote' if other else 'pilote',flush=True)
        return frame

    assert trial(root,'off')==trial(reference,'off'), 'pixels V6'
    assert trial(root,'high',other=True)==trial(reference,'off',other=True), 'pixels hors pilote'
    for mode in ('low','high','ultra'):
        trial(root,mode)
    for missing in ('**/sky/**','**/Asphalt001/**','**/library/v7/models/**'):
        trial(root,'high',missing)
    browser.close()
