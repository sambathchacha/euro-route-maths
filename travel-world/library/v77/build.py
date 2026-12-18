"""Blender 4.3+, background, --disable-autoexec. Builds a staging folder only."""
import hashlib
import json
from pathlib import Path
import struct
import sys
import bpy
from mathutils import Vector

sys.path.insert(0,str(Path(__file__).resolve().parent))
from collect import SOURCES,review

def digest(file):
    return hashlib.sha256(file.read_bytes()).hexdigest()

def header(file):
    with file.open('rb') as f:
        magic,version,length,n,kind=struct.unpack('<4sIII4s',f.read(20))
        if (magic,version,length,kind)!=(b'glTF',2,file.stat().st_size,b'JSON'):
            raise ValueError('GLB invalide')
        doc=json.loads(f.read(n))
    if any('uri' in item for k in ('buffers','images') for item in doc.get(k,[])):
        raise ValueError('GLB autonome requis')
    return doc

def foliage(file, doc, masks, limit):
    # Blender 4.3 peut réexporter CLIP en BLEND. Imposer MASK dans le GLB
    # seulement pour les matériaux explicitement identifiés et vérifier le PNG.
    raw=file.read_bytes()
    end=20+struct.unpack_from('<I',raw,12)[0]
    images=[]
    for image in doc.get('images',[]):
        view=doc['bufferViews'][image['bufferView']]
        start=end+8+view.get('byteOffset',0)
        data=raw[start:start+view['byteLength']]
        if image['mimeType']!='image/png':
            raise ValueError('Texture non PNG')
        w,h=struct.unpack_from('>II',data,16)
        if max(w,h)>limit:raise ValueError('Texture trop grande')
        images.append(data[25] in (4,6))
    for mat in doc.get('materials',[]):
        if mat.get('name') not in masks:continue
        idx=mat['pbrMetallicRoughness']['baseColorTexture']['index']
        if not images[doc['textures'][idx]['source']]:raise ValueError('Alpha absent')
        mat.update(alphaMode='MASK',alphaCutoff=.45,doubleSided=True)
    js=json.dumps(doc,separators=(',',':')).encode()
    js+=b' '*(-len(js)%4)
    content=js+raw[end:]
    file.write_bytes(raw[:8]+struct.pack('<II',20+len(content),len(js))+b'JSON'+content)

def triangles(doc):
    return sum(doc['accessors'][p['indices']]['count']//3
               for mesh in doc['meshes'] for p in mesh['primitives'])

def compress(source, selection, dest, target, credit):
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.import_scene.gltf(filepath=str(source))
    objects={o.name:o for o in bpy.context.scene.objects if o.type=='MESH'}
    names=selection['objects']
    if not names or not set(names)<=objects.keys():
        raise ValueError('Objets absents : '+str(list(objects)))
    bpy.ops.object.select_all(action='DESELECT')
    for name in names:
        obj=objects[name]
        matrix=obj.matrix_world.copy()
        obj.parent=None
        obj.matrix_world=matrix
        obj.data=obj.data.copy()
        obj.select_set(True)
    ctx=bpy.context
    ctx.view_layer.objects.active=objects[names[0]]
    if len(names)>1:
        # Keep the leaf cards separate during collapse, otherwise Blender drops
        # the complete canopy of the umbrella pine at LOD1.
        for name,quota in zip(names,[860,1050] if target==1700 else [4936,2064]):
            obj=objects[name]
            ctx.view_layer.objects.active=obj
            if name==names[0]:
                import bmesh
                bm=bmesh.new()
                bm.from_mesh(obj.data)
                bmesh.ops.remove_doubles(bm,verts=bm.verts[:],dist=.0001)
                bm.to_mesh(obj.data)
                bm.free()
            if len(obj.data.polygons)>quota:
                mod=obj.modifiers.new('Part','DECIMATE')
                mod.ratio=quota/len(obj.data.polygons)
                bpy.ops.object.modifier_apply(modifier=mod.name)
        ctx.view_layer.objects.active=objects[names[0]]
        bpy.ops.object.join()
    tree=ctx.object
    bpy.ops.object.transform_apply(location=True,rotation=True,scale=True)
    bpy.ops.object.mode_set(mode='EDIT')
    bpy.ops.mesh.select_all(action='SELECT')
    if not selection['mask']:
        bpy.ops.mesh.remove_doubles(threshold=0.00001)
    bpy.ops.mesh.quads_convert_to_tris()
    bpy.ops.object.mode_set(mode='OBJECT')
    count=len(tree.data.polygons)
    if count>target and len(names)==1:
        mod=tree.modifiers.new('Regional LOD','DECIMATE')
        mod.ratio=target/count
        mod.use_collapse_triangulate=True
        bpy.ops.object.modifier_apply(modifier=mod.name)
    if len(tree.data.polygons)>target*1.1:
        # Detached fragments that cannot collapse further.
        import bmesh
        bm=bmesh.new()
        bm.from_mesh(tree.data)
        small=sorted(bm.faces,key=lambda f:f.calc_area())[:-target]
        bmesh.ops.delete(bm,geom=small,context='FACES')
        bm.to_mesh(tree.data)
        bm.free()
        tree.data.update()
    used={i for face in tree.data.polygons for i in face.vertices}
    bounds=[tree.data.vertices[i].co.copy() for i in used]
    low=Vector(map(min,zip(*bounds)))
    high=Vector(map(max,zip(*bounds)))
    base=[v for v in bounds if v.z-low.z < .045*(high.z-low.z)]
    pivot=(Vector(map(min,zip(*base)))+Vector(map(max,zip(*base))))*.5
    pivot.z=low.z
    scale=selection['height']/(high.z-low.z)
    if not 0<scale<1e6:
        raise ValueError('Échelle incorrecte')
    for v in tree.data.vertices:
        v.co=(v.co-pivot)*scale
    tree.data.update()
    masks=set(selection['mask'])
    found=set()
    for mat in tree.data.materials:
        if not mat: continue
        if mat.name in masks:
            mat.use_backface_culling=False
            mat.alpha_threshold=.45
            mat.blend_method='CLIP'
            found.add(mat.name)
    if found!=masks:
        raise ValueError('Matériau de feuillage absent')
    limit=1024 if target==7000 else 512 if target==1700 else 256
    for img in bpy.data.images:
        w,h=img.size
        if max(w,h)>limit:
            ratio=limit/max(w,h)
            img.scale(max(1,round(w*ratio)),max(1,round(h*ratio)))
            img.file_format='PNG'
            img.pack()
        elif w and h and img.file_format!='PNG':
            img.file_format='PNG'
            img.update()
            img.pack()
    bpy.ops.export_scene.gltf(filepath=str(dest),export_format='GLB',use_selection=True,
        export_yup=True,export_animations=False,export_skins=False,export_morph=False,
        export_copyright=credit,export_image_format='AUTO')
    doc=header(dest)
    foliage(dest,doc,masks,limit)
    mats=doc.get('materials',[])
    if any(m.get('alphaMode')=='BLEND' for m in mats):
        raise ValueError('Transparence à corriger')
    for name in masks:
        if not any(m.get('name')==name and m.get('doubleSided') and m.get('alphaMode')=='MASK'
                   and 'baseColorTexture' in m.get('pbrMetallicRoughness',{}) for m in mats):
            raise ValueError('Contrôler le canal alpha de '+name)
    tri=triangles(doc)
    if not 0<tri<={7000:8000,1700:2000,240:350}[target]:
        raise ValueError('Décimation à revoir')
    return dict(file=dest.name,bytes=dest.stat().st_size,sha256=digest(dest),
                triangles=tri,primitives=sum(len(m['primitives']) for m in doc['meshes']))

def build(root,out):
    queue=[]
    for row in SOURCES:
        folder=root/row[0]
        if not (folder/'review.json').exists():continue
        credit,proof=review(row,folder)
        src=folder/'source.glb'
        if digest(src)!=proof['sha256']:raise ValueError('Empreinte invalide')
        header(src)
        queue.append((row,credit,proof,src))
    if not queue:raise ValueError('Aucune source approuvée')
    out.mkdir(parents=True,exist_ok=False)
    trees={}
    for (uid,title,variants),credit,proof,src in queue:
        for name in variants:
            levels=[compress(src.with_name('working.glb'),proof['variants'][name],out/f'{name}-{i}.glb',target,
                             ' · '.join(credit.values())+' · LOD, pivot, textures')
                    for i,target in enumerate((7000,1700))]
            trees[name]=dict(uid=uid,credit=credit,height=proof['variants'][name]['height'],sourceBytes=src.stat().st_size,
                             sourceSha256=proof['sha256'],levels=levels)
    (out/'manifest.json').write_text(json.dumps(dict(version='7.7',units='m',up='Y',trees=trees),indent=2))
    (out/'CREDITS.txt').write_text('\n'.join(' · '.join(credit.values()) for _,credit,_,_ in queue)+
        '\nTransformations : sélection, fusion, pivot au pied, normalisation, décimation, textures et transparence.\n')

if __name__=='__main__':
    build(*map(Path,sys.argv[sys.argv.index('--')+1:]))
