import {test} from 'node:test'
import assert from 'node:assert/strict'
import {readFileSync} from 'node:fs'
import {createHash} from 'node:crypto'
import {regionalTree} from './index.mjs'
import manifest from './manifest.json' with {type:'json'}
import sources from './sources.json' with {type:'json'}
import selection from './selection.json' with {type:'json'}

const base=new URL('./',import.meta.url)
const credits=readFileSync(new URL('CREDITS.txt',base),'utf8')
test('allowlist and fallback',()=>{
  assert.equal(sources.length,6)
  assert.deepEqual(Object.keys(manifest.trees).sort(),sources.flatMap(row=>row[2]).sort())
  assert.equal(regionalTree('unknown',1,base),null)
  assert.equal(regionalTree('date_palm_a',3,base),null)
})
for(const [uid,title,keys] of sources)for(const id of keys)test(id,()=>{
  const tree=manifest.trees[id]
  assert.equal(tree.uid,uid)
  assert.equal(tree.sourceSha256,selection[uid].sha256)
  assert.equal(tree.credit.title,title)
  for(const field of Object.values(tree.credit))assert.ok(credits.includes(field))
  assert.equal(tree.levels.length,3)
  for(const lod of [0,1,2]){
    const record=regionalTree(id,lod,base)
    const glb=readFileSync(new URL(record.url))
    assert.equal(glb.length,record.bytes)
    assert.equal(createHash('sha256').update(glb).digest('hex'),record.sha256)
    assert.equal(glb.readUInt32LE(8),glb.length)
    const n=glb.readUInt32LE(12)
    const doc=JSON.parse(glb.toString('utf8',20,20+n))
    assert.ok(doc.asset.copyright.includes(uid))
    assert.equal(doc.nodes.length,1)
    const primitives=doc.meshes[0].primitives
    assert.equal(primitives.length,record.primitives)
    const tri=primitives.reduce((t,p)=>t+doc.accessors[p.indices].count/3,0)
    assert.equal(tri,record.triangles)
    assert.ok(tri>=[4000,1000,4][lod]&&tri<=[8000,2000,4][lod])
    const positions=primitives.map(p=>doc.accessors[p.attributes.POSITION])
    assert.ok(Math.abs(Math.min(...positions.map(a=>a.min[1])))<.001)
    assert.ok(Math.abs(Math.max(...positions.map(a=>a.max[1]))-tree.height)<.001)
    for(const m of doc.materials){
      const texture=doc.textures[m.pbrMetallicRoughness.baseColorTexture.index]
      const img=doc.images[texture.extensions.EXT_texture_webp.source]
      const view=doc.bufferViews[img.bufferView]
      const start=28+n+view.byteOffset
      assert.equal(glb.toString('ascii',start+8,start+12),'WEBP')
      assert.notEqual(m.alphaMode,'BLEND')
      if(lod===2||selection[uid].variants[id].mask.includes(m.name)){
        assert.ok(m.doubleSided&&m.alphaMode==='MASK')
        assert.ok(glb.subarray(start,start+view.byteLength).includes(Buffer.from('ALPH')))
      }
    }
  }
})
