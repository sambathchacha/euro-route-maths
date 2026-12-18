"""Adapter les GLB Sketchfab officiels sans modifier les originaux."""
import hashlib,io,json,struct,sys
from pathlib import Path
from PIL import Image,ImageChops
from collect import SOURCES

def unpack(file):
    b=file.read_bytes()
    magic,v,size,n,kind=struct.unpack_from('<4sIII4s',b)
    if (magic,v,size,kind)!=(b'glTF',2,len(b),b'JSON'):raise ValueError(file)
    return json.loads(b[20:20+n]),b[28+n:]

def write(file,d,b):
    b+=b'\0'*(-len(b)%4)
    d['buffers']=[{'byteLength':len(b)}]
    j=json.dumps(d,separators=(',',':')).encode()
    j+=b' '*(-len(j)%4)
    file.write_bytes(struct.pack('<4sIII4s',b'glTF',2,28+len(j)+len(b),len(j),b'JSON')+j+struct.pack('<I4s',len(b),b'BIN\0')+b)

def bake(src,folder):
    d,b=unpack(src)
    meta=d['asset']['extras']
    uid=meta['source'].split('-')[-1]
    row=next(r for r in SOURCES if r[0]==uid)
    if meta['title']!=row[1] or not meta['source'].startswith('https://sketchfab.com/3d-models/'):
        raise ValueError(meta)
    license_url=meta['license'].split('(')[1].rstrip(')').replace('http:','https:')
    sha=hashlib.sha256(src.read_bytes()).hexdigest()
    proof=json.loads((Path(__file__).parent/'selection.json').read_text())[uid]
    if proof['sha256']!=sha: raise ValueError('Source non contrôlée')
    out=folder/uid
    out.mkdir(parents=True,exist_ok=True)
    (out/'metadata.json').write_text(json.dumps(dict(uid=uid,name=meta['title'],user=dict(displayName=meta['author']),
        license=dict(url=license_url),isDownloadable=True,extras=meta)))
    (out/'review.json').write_text(json.dumps(dict(proof,uid=uid)))
    # Diffuse uniquement, avec conversion specular-glossiness du pin.
    d.pop('extensionsRequired',None)
    d.pop('extensionsUsed',None)
    pictures=[]
    for i,m in enumerate(d['materials']):
        spec=m.get('extensions',{}).get('KHR_materials_pbrSpecularGlossiness')
        p=m.get('pbrMetallicRoughness',{})
        idx=(spec['diffuseTexture'] if spec else p['baseColorTexture'])['index']
        view=d['bufferViews'][d['images'][d['textures'][idx]['source']]['bufferView']]
        off=view.get('byteOffset',0)
        img=Image.open(io.BytesIO(b[off:off+view['byteLength']]))
        if 'occlusionTexture' in m:
            ao=d['images'][d['textures'][m['occlusionTexture']['index']]['source']]
            av=d['bufferViews'][ao['bufferView']]
            x=av.get('byteOffset',0)
            channel=Image.open(io.BytesIO(b[x:x+av['byteLength']])).getchannel(0)
            occlusion=channel.point(lambda v:round(85+.67*v)).convert('RGB')
            img=ImageChops.multiply(img,occlusion)
        img.thumbnail((1024,1024),Image.Resampling.LANCZOS)
        buf=io.BytesIO()
        img.save(buf,format='PNG')
        b+=b'\0'*(-len(b)%4)
        pictures.append({'bufferView':len(d['bufferViews']),'mimeType':'image/png'})
        d['bufferViews'].append(dict(buffer=0,byteOffset=len(b),byteLength=buf.tell()))
        b+=buf.getvalue()
        masked=m.get('alphaMode','OPAQUE')!='OPAQUE'
        factor=spec.get('diffuseFactor',[1]*4) if spec else p.get('baseColorFactor',[1]*4)
        d['materials'][i]=dict(name=m['name'],doubleSided=True,alphaMode='MASK' if masked else 'OPAQUE',
            pbrMetallicRoughness=dict(baseColorTexture=dict(index=i),baseColorFactor=factor,metallicFactor=0,roughnessFactor=.9))
    d['images']=pictures
    d['textures']=[dict(source=i) for i in range(len(pictures))]
    write(out/'working.glb',d,b)
    (out/'source.glb').write_bytes(src.read_bytes())

if __name__=='__main__':
    for file in Path(sys.argv[1]).glob('*.glb'):bake(file,Path(sys.argv[2]))
