import catalog from '../catalog.json' with {type:'json'}
import test from 'node:test'
import assert from 'node:assert/strict'
import {execFileSync} from 'node:child_process'
import {inventory} from './inventory.mjs'
import maps from './network.json' with {type:'json'}
import {route,city} from './index.mjs'
import {identities,regions} from './cities.mjs'
import {corridors,lakes,coasts,rivers,transfers,bridgeSector,tunnelSector} from './corridors.mjs'
import {TEMPLATES} from '../urban/catalog.mjs'

const ids=new Set(), keys=new Set(), countries=new Set(), used=new Set()
const biomes=['scandinavia','temperate','central','mediterranean','alpine','steppe','atlantic']
test('inventaire exact, données pédagogiques en lecture seule',()=>{
  assert.deepEqual(maps,inventory())
  assert.deepEqual(Object.keys(regions),biomes)
  assert.equal(route({map:'europe',from:'paris',to:'oslo'}),null)
  assert.equal(city('france','oslo'),null)
})

for(const [map,m] of Object.entries(maps)){
  test(map+' • '+m.cities.length+' destinations, '+m.routes.length+' connexions',()=>{
    const seen=new Set()
    const graph=catalog.maps[map]
    assert.deepEqual(new Set(Object.keys(graph.cities)),new Set(m.cities.map(c=>c.id)))
    assert.deepEqual(graph.routes.map(({a,b,km})=>[a,b,km]),m.routes.map(({a,b,km})=>[a,b,km]))
    for(const src of m.cities){
      const c=city(map,src.id)
      ids.add(c.id)
      countries.add(c.code)
      assert.ok(c.monument && c.landscape && c.trees && c.reserved[0].name===src.monument)
      assert.ok(c.palette.every(x=>/^#[a-f0-9]{6}$/.test(x)))
      assert.deepEqual(c.zones.map(z=>z.id),['Z4','Z3','Z2','Z1'])
      let end=0
      for(const z of c.zones){
        assert.ok(z.start===end && z.end>end && z.density>0 && z.density<=1 && z.templates.length)
        end=z.end
        z.templates.forEach(id=>used.add(id))
      }
      c.serviceOnly.forEach(id=>used.add(id))
    }
    for(const r of m.routes){
      const {a,b}=r
      const k=a+'/'+b
      keys.add(k)
      assert.ok(!seen.has(k)&&!seen.has(b+'/'+a)&&a!==b&&r.km>0,k)
      seen.add(k)
      const f=route({map,from:a,to:b}), rev=route({map,from:b,to:a})
      assert.deepEqual(f.source,r)
      assert.equal(f.km,r.km)
      assert.equal(rev.km,r.km)
      assert.deepEqual(f.arrival,rev.departure)
      assert.deepEqual(f.departure,rev.arrival)
      assert.deepEqual(f.parts,rev.parts.toReversed())
      assert.equal(f.parts.length,15)
      assert.ok(f.landscape && f.parts.every(x=>biomes.includes(x)))
      assert.equal(f.parts[0],f.departure.region)
      assert.equal(f.parts[14],f.arrival.region)
      assert.equal(f.sectors[0].elevation,f.departure.elevation)
      assert.equal(f.sectors[14].elevation,f.arrival.elevation)
      for(const [i,s] of f.sectors.entries()){
        assert.deepEqual(rev.sectors[14-i],{...s,road:s.road==='2+1'?'1+2':s.road})
        assert.ok(s.vegetation && s.agriculture && Number.isFinite(s.elevation))
        if(s.mode==='car'){
          assert.ok(['1x1','2x2','2+1','2x3'].includes(s.road))
          assert.equal(s.side,['GB','IE'].includes(f.sectors.slice(0,i).some(x=>x.mode!=='car')?f.arrival.code:f.departure.code)?'left':'right',k)
        }else{
          assert.equal(s.mode,m.travel==='local'?'local':r.ferry?'ferry':'rail')
          assert.equal(s.road,null)
        }
      }
      const works=f.sectors.flatMap(s=>s.works)
      for(const name of [r.ferry,r.bridge,r.tunnel].filter(Boolean))
        assert.ok(works.some(w=>w.name===name),k)
      assert.equal(!!transfers[k],!!(r.ferry||r.tunnel))
      for(const [code,type] of [['t','tunnel'],['p','bridge']])
        if(corridors[k].works.includes(code))assert.ok(works.some(w=>w.type===type),k)
    }
  })
}

test('couverture sans orphelins et catalogue complet',()=>{
  assert.deepEqual(ids,new Set(Object.keys(identities)))
  assert.deepEqual(keys,new Set(Object.keys(corridors)))
  assert.deepEqual(used,new Set(Object.keys(TEMPLATES)))
  assert.equal(countries.size,22)
  for(const key of [...coasts,...[lakes,rivers,transfers,bridgeSector,tunnelSector].flatMap(Object.keys)])
    assert.ok(keys.has(key),key)
})

test('contrat V7.5 externe en lecture seule',{skip:!process.env.BIOMES_REF},async()=>{
  const read=file=>execFileSync('git',['show',process.env.BIOMES_REF+':travel-world/biomes/'+file+'.mjs'],{encoding:'utf8'})
  assert.deepEqual(JSON.parse(read('regions').match(/REGION_IDS = (\[.*?\])/)[1]),biomes)
  const {CITIES}=await import('data:text/javascript,'+encodeURIComponent(read('cities')))
  const roadCities=[...maps.france.cities,...maps.europe.cities]
  for(const c of roadCities){
    assert.equal(CITIES[c.id].region,identities[c.id].region)
    assert.equal(CITIES[c.id].country,c.code)
  }
})
