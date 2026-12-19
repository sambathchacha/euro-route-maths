import {test} from 'node:test'
import assert from 'node:assert/strict'
import {Vector3} from 'three'
import catalog from '../catalog.json' with {type:'json'}
import {routeBiomes} from './route.mjs'
import {regionalRoad} from './corridor.mjs'
import {createE18, localize} from '../multilane/integration.mjs'
import {cityRoute} from '../urban/pilot.mjs'

function* journeys(){
  for(const [map,network] of Object.entries(catalog.maps)){
    if(map==='alsace')continue
    for(const {a,b} of network.routes){
      yield {map,from:a,to:b}
      yield {map,from:b,to:a}
    }
  }
}

function build(j,pump){
  const bio=routeBiomes(j),path=bio.corridor
  return createE18({...j,pump,game:'parking',seed:42},'low',{},(s,u)=>new Vector3(u,0,-s),
    spec=>path?regionalRoad(localize(cityRoute(spec,bio.labels),bio.labels),path):cityRoute(spec),path)
}

test('Accès aux pompes et sens de circulation continus sur les traversées',()=>{
  let count=0
  for(const j of journeys()){
    const path=routeBiomes(j).corridor
    if(!path?.transfer)continue
    for(const pump of [240,615,990,1365]){
      const road=build(j,pump)
      for(let s=path.start;s<=path.end;s++){
        const key=j.from+' → '+j.to+' à '+s
        if(Math.abs(s-pump)<=43)assert.equal(path.side(s),path.side(pump),key)
        if(Math.abs(path.direction(s))<1) {
          assert.equal(road.layout.section(s).median,0,key)
          assert.ok(Math.abs(s-pump)>43,key)
        }
        assert.ok(Math.abs(path.direction(s)-path.direction(s-1))<.1,key)
      }
      road.dispose()
      count++
    }
  }
  assert.equal(count,56)
})

import {planSigns} from '../multilane/geometry.mjs'

test('Panneaux en retrait des voies, des accès et des traversées, unités locales',()=>{
  let uk=0,ie=0
  for(const j of journeys()){
    for(const pump of [240,615,990,1365]){
      const road=build(j,pump), L=road.layout
      for(const g of planSigns(L,undefined,{NL:{speed:100}})){
        const {s,u,dir}=g
        const sec=L.section(s)
        if(L.path)assert.equal(L.path.at(s).mode,'car')
        assert.ok(Math.abs(u)-(g.speed?.55:2.2)>L.side(sec,dir).paved)
        assert.equal(Math.sign(u),dir*(L.path?.side(s)??1))
        assert.ok(!L.accesses.some(a=>a.side===Math.sign(u)&&s>=a.from-8&&s<=a.to+8))
        if(g.speed){
          const country=L.path?.country(s)
          if(country==='GB'){
            uk++
            assert.equal(g.unit,'mph')
            assert.ok(g.speed<=70)
          }else{
            if(country==='IE')ie++
            if(country==='NL')assert.ok(g.speed<=100)
            assert.equal(g.unit,'km/h')
          }
        }
        if(g.kind==='rest')assert.ok(L.ramps.some(r=>r.dir===dir&&r.kind==='exit'&&Math.abs(r.gore-s)<300))
      }
      road.dispose()
    }
  }
  assert.ok(uk>0&&ie>0)
})
