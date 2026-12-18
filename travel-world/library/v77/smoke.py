"""Ephemeral test only. No project assets written."""
import bpy,sys,tempfile
from pathlib import Path
sys.path.insert(0,str(Path(__file__).resolve().parent))
from build import compress
with tempfile.TemporaryDirectory() as tmp:
    root=Path(tmp)
    bpy.ops.wm.read_factory_settings(use_empty=True)
    bpy.ops.mesh.primitive_ico_sphere_add(subdivisions=6)
    obj=bpy.context.object
    mat=bpy.data.materials.new('Leaf')
    mat.use_nodes=True
    mat.blend_method='CLIP'
    im=bpy.data.images.new('Test',width=2048,height=32,alpha=True)
    im.generated_color=(0.2,0.3,0.1,0.65)
    im.pack()
    tree=mat.node_tree
    tex=tree.nodes.new('ShaderNodeTexImage')
    tex.image=im
    shader=tree.nodes.get('Principled BSDF')
    for slot,inp in [('Color','Base Color'),('Alpha','Alpha')]:
        tree.links.new(tex.outputs[slot],shader.inputs[inp])
    obj.data.materials.append(mat)
    name=obj.name
    src=root/'fixture.glb'
    bpy.ops.export_scene.gltf(filepath=str(src),export_format='GLB')
    for target in [7000,1700,240]:
        print('TEST',compress(src,dict(objects=[name],height=6,mask=['Leaf']),root/'out.glb',target,'Test'))
