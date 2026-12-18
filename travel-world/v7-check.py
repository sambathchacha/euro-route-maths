"""Comparer deux exports locaux servis sous la même origine, sans accès au profil du jeu."""
from playwright.sync_api import sync_playwright
from pathlib import Path
import json,sys

# La mémoire estime textures WebGL2, géométries, cibles et tampon MSAA. Hors surcoût pilote.
instrument = """
performance.setResourceTimingBufferSize(2000)
const gl=canvas.getContext('webgl2',{antialias:true}), sizes=new Map(), bindings={}, tex={}
let active=gl.TEXTURE0
function watch(k,f){const raw=gl[k].bind(gl);gl[k]=(...a)=>{f(...a);return raw(...a)}}
watch('activeTexture',n=>active=n)
watch('bindTexture',(t,x)=>tex[active+':'+t]=x)
watch('texStorage2D',(t,l,f,w,h)=>sizes.set(tex[active+':'+t],w*h*(f===gl.RGBA16F?8:4)*(l>1?4/3:1)*(t===gl.TEXTURE_CUBE_MAP?6:1)))
watch('bindBuffer',(t,x)=>bindings[t]=x)
watch('bufferData',(t,b)=>sizes.set(bindings[t],b.byteLength??b))
watch('bindRenderbuffer',(t,x)=>bindings[t]=x)
watch('renderbufferStorage',(t,f,w,h)=>sizes.set(bindings[t],w*h*4))
for(let k of ['Texture','Buffer','Renderbuffer'])watch('delete'+k,x=>sizes.delete(x))
window.texBytes=()=>Math.round([...sizes].reduce((n,[k,v])=>n+(k instanceof WebGLTexture?v:0),0))
window.gpu=()=>Math.round([...sizes.values()].reduce((a,b)=>a+b,0)+canvas.width*canvas.height*(4+8*Math.max(1,gl.getParameter(gl.SAMPLES))))
window.sync=()=>gl.readPixels(0,0,1,1,gl.RGBA,gl.UNSIGNED_BYTE,new Uint8Array(4))
window.advance=s=>{let t=performance.now();world.driveToCheckpoint(s/1500);world.skip();sync();return performance.now()-t}
"""
points={'jour':20,'littoral':115,'courbe':232,'foret':309,'soir':398,'village':444,'couvert':481,
        'pont':518,'tunnel':838,'station':1222,'brume':1370}
root, tag, *profiles=sys.argv[1:]
with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path='/usr/bin/chromium',args=['--no-sandbox','--enable-unsafe-swiftshader'])
    for profile in profiles:
        page=browser.new_page(viewport={'width':800,'height':450})
        errors=[]
        page.on('pageerror',lambda e: errors.append(str(e)))
        page.on('console',lambda m:errors.append(m.text[:600]) if m.type=='error' else None)
        page.route('**/bench.html*',lambda r:r.fulfill(content_type='text/html',body='<style>body{margin:0}canvas{width:800px;height:450px}</style><canvas id="canvas"></canvas><script src="travel-world/public/travel.js"></script>'))
        page.goto(root+'/bench.html?v7='+profile)
        page.evaluate(instrument+";void 0")
        first=page.evaluate("""()=>{window.t0=performance.now();window.world=TravelWorld.createTravelWorld(canvas);
          world.startJourney({from:'stockholm',to:'oslo'});world.setVehicle('city');sync();return performance.now()-t0}""")
        if profile!='off':
            page.wait_for_function('world.snapshot().v7.ready || world.snapshot().v7.failed',timeout=90000)
        page.wait_for_load_state('networkidle')
        load=page.evaluate('sync();performance.now()-t0')
        results={}
        for name,s in points.items():
            ms=page.evaluate('s=>{advance(s-.2);return advance(s)}',s)
            snap=page.evaluate('world.snapshot()')
            results[name]=[snap['model']['calls'],snap['model']['triangles'],page.evaluate('gpu()'),round(ms,1),snap['weather'],page.evaluate('texBytes()')]
            if profile in ('high','off'):
                page.screenshot(path=f'{tag}-{profile}-{name}.jpg',quality=90)
            if name=='tunnel':
                page.evaluate('world.serviceAt(1240/1500)')
        page.evaluate("world.startJourney({from:'oslo',to:'stockholm',game:'parking'})")
        for s in [0,375,755,1125,1420]:
            ms=page.evaluate('s=>{if(s)advance(s-.2);return advance(s||.1)}',s)
            snap=page.evaluate('world.snapshot()')
            results[str(s)]=[snap['model']['calls'],snap['model']['triangles'],page.evaluate('gpu()'),round(ms,1),snap['weather'],page.evaluate('texBytes()')]
            if profile in ('high','off') and s==375:
                page.screenshot(path=f'{tag}-{profile}-parking.jpg',quality=90)
        network=page.evaluate(r"""()=>performance.getEntriesByType('resource').filter(r=>r.name.includes('/travel-world/')||r.name.includes('/assets/')).map(r=>[r.name.split(/\/(?=travel-world\/|assets\/)/).pop(),r.encodedBodySize,r.responseEnd-t0])""")
        page.evaluate("world.startJourney({from:'copenhague',to:'stockholm'});sync()")
        assert not page.evaluate('world.snapshot().v7?.active')
        page.evaluate('world.dispose()')
        data=dict(first=first,load=load,results=results,network=network,errors=errors,v7=snap['v7'])
        Path(f'{tag}-{profile}.json').write_text(json.dumps(data,indent=2))
        print(tag,profile,round(load),len(network),errors[:2],flush=True)
        assert not errors and (profile=='off' or not snap['v7']['failed'])
        v7=[r[0] for r in network if '/library/v7/' in r[0]]
        if profile=='off':
            assert not v7
        elif 'road' in snap['v7']:
            assert snap['v7']['road'] and snap['v7']['sky']==('webp' if profile=='low' else 'hdr')
            assert len(v7)==len(set(v7))
            assert sum(n.endswith('.hdr') for n in v7)==int(profile!='low')
            assert sum(r[1] for r in network) <= {'low':4,'high':9,'ultra':18}[profile]*1048576
        page.close()
    browser.close()
