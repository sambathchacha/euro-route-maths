from playwright.sync_api import sync_playwright
import sys,shutil
root='http://127.0.0.1:'+str(int(sys.argv[1]))+'/'
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for mode in ('auto','villa','manifest','other'):
  p=b.new_page(viewport={'width':480,'height':270})
  errors=[]
  p.on('pageerror',lambda e: errors.append(str(e)))
  if mode=='manifest':p.route('**/v74/manifest.json',lambda r:r.abort())
  if mode=='villa':p.route('**/v74/models/**/*.glb',lambda r:r.abort())
  p.goto(root+('' if mode=='auto' else '?v7=high'))
  p.wait_for_function('window.ERM?.App && window.TravelWorld')
  p.evaluate("""m=>{
   const c=document.createElement('canvas');c.style='position:fixed;inset:0;width:480px;height:270px;z-index:99999';document.body.appendChild(c);
   window.w=TravelWorld.createTravelWorld(c);
   w.startJourney({from:'oslo',to:m==='other'?'copenhague':'stockholm',game:'parking'});
   w.setVehicle('city');
   if(m==='auto')w.serviceAt(615/1500);
  }""",mode)
  if mode in ('villa','auto'):
   p.wait_for_function("w.snapshot().urban?.lots>0",timeout=90000)
   assert p.evaluate('w.snapshot().v7.profile===w.snapshot().urban.profile')
   if mode=='auto':
    for s in [615,1493,1500]:
     values=p.evaluate('''s=>{w.driveToCheckpoint(s/1500);w.skip();const q=w.snapshot();return [q.offset,q.pump,q.site,q.urban.zone,q.urban.active]}''',s)
     assert values[1]==615 and values[2]=='parking'
     if s==615:assert values[0]>6 and values[4]==0
     else:assert values[3]=='Z4'
     print(s,values)
   else:assert not p.evaluate('w.snapshot().urban.villa')
  elif mode=='manifest':p.wait_for_function("w.snapshot().v7.ready&&w.snapshot().multilane",timeout=90000)
  p.wait_for_load_state('networkidle')
  print(mode,p.evaluate('''()=>{let q=w.snapshot();return [q.v7?.profile,q.urban?.profile,q.multilane,performance.getEntriesByType('resource').filter(r=>r.name.includes('/v74/')).length]}'''),errors)
  if mode in ('manifest','other'):assert p.evaluate('!w.snapshot().urban')
  if mode=='other':assert not p.evaluate("performance.getEntriesByType('resource').some(r=>r.name.includes('/v74/'))")
  assert not errors
  p.evaluate('w.dispose()');p.close()
