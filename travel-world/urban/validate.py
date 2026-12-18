"""Full local export, served at 127.0.0.1. No user data."""
import sys,json,time,shutil
from pathlib import Path
from playwright.sync_api import sync_playwright
base=Path(__file__).resolve().parents[1]
out=base.parent/'docs/v7-4'
instrument=(base/'v7-check.py').read_text().split('instrument = """')[1].split('"""')[0]
url='http://127.0.0.1:'+str(int(sys.argv[1]))+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for profile in sys.argv[2:]:
  errors=[]
  width=960 if profile=='high' else 640
  p=b.new_page(viewport={'width':width,'height':width*9//16})
  p.on('console',lambda m:errors.append(m.text[:550]) if m.type=='error' or 'Repli' in m.text else None)
  p.on('pageerror',lambda m:errors.append(str(m)))
  p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)

  p.goto(url+'?v7='+profile)
  p.wait_for_function('window.ERM?.App && window.TravelWorld')
  p.evaluate("window.canvas=document.createElement('canvas');canvas.style='position:fixed;inset:0;width:100vw;height:100vh;z-index:99999';document.body.appendChild(canvas);void 0")
  p.evaluate(instrument+';void 0')
  p.evaluate("window.bundleBytes=performance.getEntriesByType('resource').find(r=>r.name.endsWith('/travel.js')&&r.name.includes('/public/'))?.encodedBodySize||0;performance.clearResourceTimings();window.world=TravelWorld.createTravelWorld(canvas);world.startJourney({from:'stockholm',to:'oslo'});world.setVehicle('city');void 0")
  enabled='off' not in profile
  if enabled:p.wait_for_function('world.snapshot().urban?.lots>0',timeout=65000)
  results=[]
  if not enabled:
   p.wait_for_load_state('networkidle')
   assert not p.evaluate("world.snapshot().urban || performance.getEntriesByType('resource').some(r=>r.name.includes('/v74/'))")
  for reverse in [False,True]:
   if reverse:p.evaluate("world.startJourney({from:'oslo',to:'stockholm'});void 0")
   city='oslo' if reverse else 'stockholm'
   if not enabled:points=[8]
   elif profile!='high':points=[8,100,200,300,615,838,1198,1484,1500]
   else:points=[8,100,200,300,615,838,1198,1298,1395,1484,1500]
   for s in points:
    p.evaluate('s=>{world.driveToCheckpoint((s-.2)/1500);world.skip()}',s)
    if enabled:p.wait_for_function('!world.snapshot().urban.pending',timeout=45000)
    if s==8:p.wait_for_load_state('networkidle')
    row=p.evaluate('''s=>{const ms=advance(s),q=world.snapshot(),u=q.urban;return {s,from:q.from,zone:u?.zone,active:u?.active,lots:u?.lots,ms:Math.round(ms),night:u?.night,wet:u?.wet,profile:q.v7?.profile,calls:q.model.calls,tri:q.model.triangles,gpu:gpu(),textures:texBytes(),villa:u?.villa}}''',s)
    print(profile,city,s,*[row.get(k) for k in ('zone','calls','tri','textures','ms','villa','night','wet')],flush=True)
    results.append(row)
    if enabled:
     assert row['profile']==profile and row['active']<=6
     if s==615:assert row['night']>.9 and row['active']<=(1 if profile=='ultra' else 0)
     if s==1198:assert row['wet']>.8
    if profile=='high' and (s<340 or s==1484):
     name=city+'-'+row['zone'] if s<340 else 'arrival-'+('stockholm' if reverse else 'oslo')
     p.screenshot(path=str(out/(name+'.jpg')),quality=89)

  transfers=p.evaluate("performance.getEntriesByType('resource').filter(x=>x.name.startsWith(location.origin)).map(x=>[new URL(x.name).pathname,x.transferSize?x.encodedBodySize:0])")
  net=p.evaluate("bundleBytes")+sum(n for k,n in transfers)
  print('bytes',net,'errors',errors[:4])
  p.evaluate("world.startJourney({from:'stockholm',to:'copenhague'});void 0")
  assert p.evaluate("world.snapshot().urban===null")
  p.evaluate('world.dispose()')
  p.close()
  if enabled:(out/(profile+'.json')).write_text(json.dumps(dict(samples=results,bytes=net,errors=errors,width=width),indent=1)+'\n')
  assert not errors
