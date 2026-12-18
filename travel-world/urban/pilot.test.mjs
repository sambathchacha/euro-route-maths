import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from 'three';
import {readFileSync} from 'node:fs';
import {createE18} from '../multilane/integration.mjs';
import {cityRoute,cityOptions,mountCity} from './pilot.mjs';
import {createPlan} from './plan.mjs';
import {lotConfig,lotBounds,createBuildingProvider} from './provider.mjs';

const sample=(s,u=0)=>new T.Vector3(u,0,-s);
const manifest=JSON.parse(readFileSync(new URL('../library/v74/manifest.json',import.meta.url)));
for(const from of ['stockholm','oslo']){
 test(from+' • envelopes, street corners, quay, stops and buildings',()=>{
 const j={from,seed:1};
 const provider={library:{profile:'high'},externalHeight:()=>null};
 const r=createE18(j,'high',{},sample,cityRoute);
 const urban=mountCity(new T.Group(),j,r,sample,provider);
 const {plazas,plots,junctions,street}=urban.plan;
 assert.equal(plazas.length,2);
 assert.ok(junctions.length>=2);
 for(const t of junctions)assert.equal(r.layout.section(t).median,0);
 const boxes=[];
 for(const l of [...plots,...plazas.flatMap(p=>p.blocks)]){
   const cfg=lotConfig(l);
   assert.equal(cfg.style,l.city.toLowerCase());
   const b=lotBounds(cfg);
   if(!l.external)assert.equal(l.height,b.max[1]);
   const bounds=new T.Box3(new T.Vector3(...b.min),new T.Vector3(...b.max))
     .applyMatrix4(new T.Matrix4().makeRotationY(l.turn??(-l.d*Math.PI/2)).setPosition(l.u,0,-l.s));
   if(l.d){
    const a=-bounds.max.z,b=-bounds.min.z;
    assert.ok(!street(a,b,5));
    for(let t=Math.floor(a);t<=Math.ceil(b);t++)
      assert.ok((l.d>0?bounds.min.x:-bounds.max.x)>=r.reserve(t,l.d)+4.8,l.id);
   }
   for(const [id,other] of boxes){
    const overlap=bounds.clone().intersect(other).getSize(new T.Vector3());
    assert.ok(Math.min(overlap.x,overlap.z)<.01,id+' / '+l.id+' overlap '+overlap.toArray());
   }
   boxes.push([l.id,bounds]);
 }
 urban.dispose();r.dispose();
 });
 test(from+' • serviceAt, parking and toll keep their space',()=>{
 for(const pump of [615,1240,210,130,1480])for(const game of ['parking','peage']){
  const j={from,game,pump,seed:1};
  const r=createE18(j,'low',{},sample,cityRoute);
  const p=createPlan(cityOptions(j,r));
  assert.ok(!p.plazas.some(q=>q.stop===1500));
  assert.equal(p.clear(pump-38,pump+38,1),false);
  assert.ok(!p.plots.some(x=>x.d>0&&x.a<pump+54&&x.b>pump-54));
  assert.ok(r.layout.section(850).type==='1x1');
  r.dispose();
 }
 });
}
test('weather uniforms, profile mismatch and repeated release',async()=>{
 const p=await createBuildingProvider({profile:'low',fetchJSON:async()=>manifest});
 await p.preload();
 p.update({darkness:1,rain:.6,shelter:.5});
 assert.equal(p.stats().night,.5);assert.equal(p.stats().wet,.3);
 assert.equal(p.buildSector({lots:[],profile:'high'}),null);
 p.dispose();
});
