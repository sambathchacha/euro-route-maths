"""Run against the isolated local demo with Playwright and Chromium."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import sys, json, shutil
out=Path('captures')
out.mkdir(exist_ok=True)
with sync_playwright() as pw:
 b=pw.chromium.launch(executable_path=shutil.which("chromium"),args=['--no-sandbox','--enable-unsafe-swiftshader'])
 for profile in sys.argv[1:] or ['low','high','ultra']:
  errors=[]
  p=b.new_page(viewport={'width':1024,'height':576})
  p.on('pageerror',lambda e:errors.append(str(e)))
  p.on('console',lambda m:errors.append(m.text[:300]) if m.type=='error' else None)
  p.on('response',lambda r:errors.append(r.url) if r.status>=400 else None)
  p.goto('http://127.0.0.1:8174/travel-world/urban/demo.html?profile='+profile)
  try:p.wait_for_function('window.pilot!==undefined',timeout=45000)
  except Exception:print(errors);raise
  views=[('stockholm',6,1,'day'),('oslo',1442,1,'day'),('residence',163,-1,'dusk'),('commerce',244,-1,'day'),('approche',333,-1,'day'),('pluie',1322,1,'rain'),('nuit',63,-1,'night'),('arrivee',1493,1,'day')]
  rows=[]
  for name,s,d,w in views:
   row=p.evaluate('args=>pilot.seek(...args)',[s,d,w]);rows.append(row)
   if profile=='high':p.screenshot(path=str(out/(name+'.jpg')),quality=89)
  print(profile,rows[0],errors[:2],flush=True)
  print('maxima',max(x['calls'] for x in rows),max(x['triangles'] for x in rows))
  print('released',p.evaluate('pilot.dispose()'))
  assert not errors
  p.close()
