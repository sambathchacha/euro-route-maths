import test from 'node:test'
import assert from 'node:assert/strict'
import maps from '../catalog.json' with {type:'json'}
import {route} from '../atlas/index.mjs'
import {routeBiomes} from './route.mjs'
import {regionalRoad} from './corridor.mjs'
import {createE18,localize} from '../multilane/integration.mjs'
import {cityOptions,cityRoute} from '../urban/pilot.mjs'
import {createPlan} from '../urban/plan.mjs'
import {Vector3} from 'three'

test('117 connexions, 234 sens, 60 villes routières et 14 traversées',()=>{
  let count=0,local=0,transfers=0
  const cities=new Set()
  for(const [map,m] of Object.entries(maps.maps))for(const {a,b} of m.routes){
    for(const [from,to] of [[a,b],[b,a]]){
      const j={map,from,to,mode:map==='alsace'?'bike':'car',seed:42,pump:615,game:'parking'}
      const bio=routeBiomes(j)
      count++
      if(map==='alsace'){
        assert.equal(bio,null)
        local++
        continue
      }
      const data=route(j),path=bio.corridor
      const road=createE18(j,'low',{},(s,u)=>new Vector3(u,0,-s),spec=>
        path?regionalRoad(localize(cityRoute(spec,bio.labels),bio.labels),path):cityRoute(spec),path)
      const town=createPlan(cityOptions(j,road,bio))
      assert.equal(town.at(0).city.name,bio.from.local)
      assert.equal(town.at(1500).city.name,bio.to.local)
      cities.add(from)
      assert.ok(town.plots.length)
      assert.equal(road.layout.section(850).type,'1x1')
      if(path){
        assert.deepEqual(bio.ids,data.parts)
        if(path.transfer)transfers++
        for(const [i,z] of data.departure.zones.entries()){
          const zone=town.at(z.end-1).zone
          assert.equal(zone.id,z.id)
          assert.deepEqual(zone.types,z.templates)
        }
        for(let i=0;i<15;i++){
          const s=i*100+50, sec=road.layout.section(s), x=data.sectors[i]
          assert.equal(path.altitude(s),x.elevation*.009)
          if(x.mode!=='car')continue
          const sign=x.side==='left'?-1:1
          assert.ok(road.layout.playerU(s)*sign>0)
          assert.ok(road.layout.laneU(sec,-1,0)*sign<0)
          if(![7,8,13].includes(i))assert.equal(sec.type,x.road,from+'/'+to+'/'+i)
        }
        assert.ok(road.layout.accesses.some(x=>x.from===577&&x.side===path.side(615)))
      }else assert.ok(['stockholm','oslo'].includes(from))
      road.dispose()
    }
  }
  assert.deepEqual([count,local,cities.size,transfers],[234,32,60,14])
})
