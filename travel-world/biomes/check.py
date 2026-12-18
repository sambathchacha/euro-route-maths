"""Full local export, served at 127.0.0.1. No user data."""
import sys,json,time,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
out=base.parent/'docs/v7-6'
instrument=(base/'v7-check.py').read_text().split('instrument = """')[1].split('"""')[0]
url='http://127.0.0.1:'+str(int(sys.argv[1]))+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for profile in sys.argv[2:]:
  errors=[]
  width=768 if profile=='high' else 512
  p=b.new_page(viewport={'width':width,'height':width*9//16})
  p.on('console',lambda m:errors.append(m.text[:550]) if m.type=='error' or 'Repli' in m.text else None)
  p.on('pageerror',lambda m:errors.append(str(m)))
  p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)

  p.goto(url+'?v7='+profile)
  p.wait_for_function('window.ERM?.App && window.TravelWorld')
  p.evaluate("window.canvas=document.createElement('canvas');canvas.style='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999';document.body.appendChild(canvas);void 0")
  p.evaluate(instrument+';void 0')
  p.evaluate("window.bundleBytes=performance.getEntriesByType('resource').find(r=>r.name.endsWith('/travel.js')&&r.name.includes('/public/'))?.encodedBodySize||0;performance.clearResourceTimings();window.world=TravelWorld.createTravelWorld(canvas);world.setVehicle('city');void 0")
  rows=[]
  cases=[
    ('europe','stockholm','oslo',100,'scandinavia'),
    ('france','paris','reims',25,'temperate'),
    ('europe','berlin','prague',310,'central'),
    ('europe','nice','milan',80,'mediterranean'),
    ('france','grenoble','annecy',440,'alpine'),
    ('europe','budapest','belgrade',620,'steppe'),
    ('europe','londres','paris',75,'atlantic')]
  for m,a,z,s,region in cases:
   p.evaluate('j=>{world.startJourney(j);void 0}',{'map':m,'from':a,'to':z})
   p.wait_for_function('world.snapshot().urban?.lots>0',timeout=135000)
   def sample(t):
    p.evaluate('s=>{world.driveToCheckpoint((s-.2)/1500);world.skip()}',t)
    p.wait_for_function('!world.snapshot().urban.pending',timeout=60000)
    p.wait_for_load_state('networkidle')
    row=p.evaluate('''s=>{const ms=advance(s),q=world.snapshot();return {s,from:q.from,to:q.to,region:q.region,crossing:q.crossing,offset:q.offset,profile:q.v7?.profile,calls:q.model.calls,tri:q.model.triangles,gpu:gpu(),textures:texBytes(),ms:Math.round(ms)}}''',t)
    assert row['profile']==profile
    rows.append(row)
    print(row,flush=True)
    return row
   row=sample(s)
   assert row['region']==region
   if profile=='high':p.screenshot(path=str(out/(region+'.jpg')),quality=88)
   if a=='londres':
    assert row['offset']<0
    assert sample(550)['crossing']=='rail'
    assert sample(1480)['offset']>0
  net=p.evaluate("bundleBytes+performance.getEntriesByType('resource').reduce((n,r)=>n+(r.transferSize?r.encodedBodySize:0),0)")
  p.evaluate('world.dispose()')
  p.close()
  print(errors)
  (out/(profile+'.json')).write_text(json.dumps(dict(width=width,samples=rows,bytes=net,errors=errors),indent=1)+'\n')
  assert not errors
