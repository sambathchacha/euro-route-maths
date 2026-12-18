"""Local Three.js validation and orthographic views for far impostors."""
from pathlib import Path
import base64,sys,shutil,json
from playwright.sync_api import sync_playwright

root,three,out=map(lambda x:Path(x).resolve(),sys.argv[1:])
out.mkdir(exist_ok=True)
manifest=json.loads((root/'manifest.json').read_text())
def serve(route):
    key=route.request.url.split('http://localhost/')[1]
    if not key:
        return route.fulfill(content_type='text/html',body='<script type="importmap">{"imports":{"three":"/three/build/three.module.js"}}</script>')
    folder,_,path=key.partition('/')
    home=three if folder=='three' else root
    file=(home/path).resolve()
    assert file.is_relative_to(home)
    route.fulfill(path=file,content_type='text/javascript' if path.endswith('.js') else 'model/gltf-binary')

with sync_playwright() as pw:
    browser=pw.chromium.launch(executable_path=shutil.which('chromium'),args=['--no-sandbox','--enable-unsafe-swiftshader'])
    page=browser.new_page()
    page.route('http://localhost/**',serve)
    page.goto('http://localhost/')
    page.evaluate("""async()=>{
      const T=await import('three')
      if(T.REVISION!=='180')throw Error(T.REVISION)
      const {GLTFLoader}=await import('/three/examples/jsm/loaders/GLTFLoader.js')
      const r=new T.WebGLRenderer({alpha:true,antialias:true,preserveDrawingBuffer:true})
      r.setSize(512,512)
      window.capture=async file=>{
        const {scene}=await new GLTFLoader().loadAsync('/models/'+file)
        const box=new T.Box3().setFromObject(scene)
        const size=box.getSize(new T.Vector3()), span=Math.max(...size.toArray())*1.04
        if(Math.abs(box.min.y)>.01)throw Error('pivot '+box.min.y)
        const camera=new T.OrthographicCamera(-span/2,span/2,span/2,-span/2,.01,100)
        const center=box.getCenter(new T.Vector3())
        const group=new T.Scene()
        let triangles=0,count=0
        scene.traverse(m=>{
          if(!m.isMesh)return
          const batch=new T.InstancedMesh(m.geometry,m.material,3)
          for(let i=0;i<3;i++)batch.setMatrixAt(i,new T.Matrix4().makeTranslation(i*50,0,0))
          group.add(batch)
          triangles+=m.geometry.index.count/3
          count++
        })
        group.add(new T.HemisphereLight(0xffffff,0xaaaabb,2.1))
        const sun=new T.DirectionalLight(0xfff7e3,1.8)
        sun.position.set(6,10,7);group.add(sun)
        const views=[]
        for(const angle of [0,Math.PI/2,.62]){
          camera.position.copy(center).add(new T.Vector3(Math.sin(angle)*20,0,Math.cos(angle)*20))
          camera.lookAt(center)
          r.render(group,camera)
          if(r.info.render.triangles!==triangles*3||r.info.render.calls!==count||r.getContext().getError())throw Error(file)
          views.push(r.domElement.toDataURL().split(',')[1])
        }
        group.traverse(o=>{if(o.isMesh){o.geometry.dispose();o.material.map.dispose();o.material.dispose();o.dispose()}})
        return {span,center:center.toArray(),views,triangles,count}
      }
    }""")
    for tree in manifest['trees'].values():
        for level in tree['levels']:
            name=level['file']
            row=page.evaluate('file=>capture(file)',name)
            for i,data in enumerate(row.pop('views')):
                (out/f'{name}-{i}.png').write_bytes(base64.b64decode(data))
            assert row['triangles']==level['triangles'] and row['count']==level['primitives']
            (out/f'{name}.json').write_text(json.dumps(row))
    browser.close()
