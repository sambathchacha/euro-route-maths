"""Pack Blender geometry with compact attributes, embedded WebP and crossed impostors."""
from prepare import unpack,write
from pathlib import Path
from PIL import Image
import io,json,sys,hashlib
import numpy as np

def load(d,b,i):
    a=d['accessors'][i]
    v=d['bufferViews'][a['bufferView']]
    assert 'byteStride' not in v
    dim={'SCALAR':1,'VEC2':2,'VEC3':3}[a['type']]
    start=v.get('byteOffset',0)+a.get('byteOffset',0)
    return np.frombuffer(b,dtype={5123:'<u2',5125:'<u4',5126:'<f4'}[a['componentType']],
                         offset=start,count=a['count']*dim).reshape(-1,dim)

def pack(file,stage,views,level):
    src=file.name.replace('-2.glb','-0.glb')
    d,raw=unpack(stage/src)
    out=dict(asset=d['asset'],scene=0,scenes=[{'nodes':[0]}],nodes=[{'mesh':0}],
             meshes=[{'primitives':[]}],accessors=[],bufferViews=[],materials=[],textures=[],images=[],
             extensionsRequired=['EXT_texture_webp','KHR_mesh_quantization'])
    out['extensionsUsed']=out['extensionsRequired']
    data=bytearray()
    tex=0
    tri=0
    geo=0
    def view(blob,**options):
        data.extend(bytes(-len(data)%4))
        out['bufferViews'].append(dict(buffer=0,byteOffset=len(data),byteLength=len(blob),**options))
        data.extend(blob)
        return len(out['bufferViews'])-1
    def attribute(a,kind,component,**kw):
        nonlocal geo
        geo+=a.nbytes
        target=34963 if kind=='SCALAR' else 34962
        stride={'byteStride':4} if component==5120 else {}
        out['accessors'].append(dict(bufferView=view(a.tobytes(),target=target,**stride),
            componentType=component,type=kind,count=len(a),**kw))
        return len(out['accessors'])-1
    def primitive(pos,normal,uv,indices,img,material):
        nonlocal tex,tri
        tri+=indices.size//3
        assert indices.max()<len(pos)<65536
        n=np.pad(np.round(np.clip(normal,-1,1)*127).astype('i1'),((0,0),(0,1)))
        if uv.min()>=0 and uv.max()<=1:
            uv_id=attribute(np.round(uv*65535).astype('<u2'),'VEC2',5123,normalized=True)
        else:
            uv_id=attribute(uv.astype('<f4'),'VEC2',5126)
        attrs=dict(POSITION=attribute(pos.astype('<f4'),'VEC3',5126,min=pos.min(0).tolist(),max=pos.max(0).tolist()),
                   NORMAL=attribute(n,'VEC3',5120,normalized=True),TEXCOORD_0=uv_id)
        buffer=io.BytesIO()
        img.save(buffer,format='WEBP',quality=[86,79,80][level],method=5)
        tex+=round(img.width*img.height*4*4/3)
        idx=len(out['materials'])
        out['images'].append(dict(bufferView=view(buffer.getvalue()),mimeType='image/webp'))
        out['textures'].append(dict(extensions={'EXT_texture_webp':dict(source=idx)}))
        material['pbrMetallicRoughness']['baseColorTexture']={'index':idx}
        out['materials'].append(material)
        out['meshes'][0]['primitives'].append(dict(attributes=attrs,indices=attribute(indices.astype('<u2').flatten(),'SCALAR',5123),material=idx))
    if level<2:
        for prim in d['meshes'][0]['primitives']:
            m=d['materials'][prim['material']]
            idx=m['pbrMetallicRoughness']['baseColorTexture']['index']
            v=d['bufferViews'][d['images'][d['textures'][idx]['source']]['bufferView']]
            offset=v.get('byteOffset',0)
            img=Image.open(io.BytesIO(raw[offset:offset+v['byteLength']]))
            arrays=[load(d,raw,prim['attributes'][k]) for k in ('POSITION','NORMAL','TEXCOORD_0')]
            primitive(*arrays,load(d,raw,prim['indices']),img,m)
    else:
        meta=json.loads((views/(src+'.json')).read_text())
        x,y,z=meta['center']
        r=meta['span']/2
        atlas=Image.new('RGBA',(512,256))
        pos=[];uv=[]
        for i in [0,1]:
            image=Image.open(views/(src+f'-{i}.png')).convert('RGBA')
            atlas.paste(image.resize((256,256),Image.Resampling.LANCZOS),(i*256,0))
            for u,v in [(0,1),(1,1),(1,0),(0,0)]:
                w=(2*u-1)*r
                pos.append([x+(1-i)*w,y+(1-2*v)*r,z-i*w])
                uv.append([(u+i)/2,v])
        # Clip transparent margins to place the bounds at ground level.
        for point,coord in zip(pos,uv):
            if point[1]<0:
                coord[1]+=point[1]/(2*r)
                point[1]=0
            elif point[1]>2*y:
                coord[1]+=(point[1]-2*y)/(2*r)
                point[1]=2*y
        primitive(np.array(pos),np.array([[0,1,0]]*8),np.array(uv),
            np.array([0,1,2,0,2,3,4,5,6,4,6,7]),atlas,
            dict(alphaMode='MASK',alphaCutoff=.32,doubleSided=True,pbrMetallicRoughness=dict(metallicFactor=0,roughnessFactor=1)))
    write(file,out,data)
    return dict(file=file.name,bytes=file.stat().st_size,sha256=hashlib.sha256(file.read_bytes()).hexdigest(),
                triangles=tri,primitives=len(out['materials']),geometryBytes=geo,textureBytes=tex)

if __name__=='__main__':
    stage,views,dest=map(Path,sys.argv[1:])
    dest.mkdir(exist_ok=True)
    m=json.loads((stage/'manifest.json').read_text())
    for name,t in m['trees'].items():
        t['levels']=[pack(dest/f'{name}-{i}.glb',stage,views,i) for i in range(3)]
    (dest/'manifest.json').write_text(json.dumps(m,indent=2)+'\n')
    (dest/'CREDITS.txt').write_text((stage/'CREDITS.txt').read_text().strip()+
        ' Occlusion intégrée selon la source, WebP, attributs quantifiés et imposteurs croisés.\n')
