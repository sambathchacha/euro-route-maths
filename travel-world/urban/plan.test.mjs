import test from 'node:test';
import assert from 'node:assert/strict';
import {createLayout} from '../multilane/layout.mjs';
import {E18} from '../multilane/tracks.mjs';
import {createPlan} from './plan.mjs';
const layout=createLayout(E18);
test('symmetry, deterministic transitions and rural gap',()=>{
 const p=createPlan({layout});
 assert.deepEqual(p.plots,createPlan({layout}).plots);
 for(const dir of [1,-1])assert.deepEqual([0,105,205,300,370].map(t=>p.at(dir===1?t:1500-t).zone?.id),['Z4','Z3','Z2','Z1',undefined]);
});
test('road envelopes, reserved sites and neighbouring parcels',()=>{
 for(const reverse of [false,true]){
 const p=createPlan({layout:createLayout(E18,{reverse}),exclusions:[[90,143]]});
 assert.ok(p.plots.length>8);
 for(const x of p.plots){
 assert.ok(p.clear(x.a,x.b,x.d)&&!p.street(x.a,x.b,6));
 assert.ok(!p.landmarks.some(([a,b,d])=>d===x.d&&x.a<b&&x.b>a));
 assert.ok(!p.plots.some(y=>y!==x&&x.d===y.d&&x.a<y.b&&x.b>y.a));
 for(let s=x.a;s<x.b;s+=.5)assert.ok(Math.abs(x.u)-x.depth/2>=p.edge(s,x.d)+x.setback-.1);
 }
 }
});
test('reject oversize and overlap',()=>{
 assert.throws(()=>createPlan({layout,adjust:x=>({...x,width:22})}));
 assert.throws(()=>createPlan({layout,bands:[{end:900}]}));
});
import * as T from 'three';
import {createUrban} from './index.mjs';
import {profiles} from './plan.mjs';
const sample=(s,u)=>new T.Vector3(u+.001*s,.01*s,-s);
for(const [profile,budget] of Object.entries(profiles))test(profile+' • bounded sectors, LOD and teardown',()=>{
 const parent=new T.Group();
 const engine=createUrban({parent,layout,profile,sample});
 for(const direction of [1,-1])for(let i=0;i<=1500;i+=50){
 engine.update(direction===1?i:1500-i,{direction,darkness:.95,rain:.6});
 assert.ok(engine.count<=Math.ceil((budget.range+32)/100)+1);
 let triangles=0,calls=0;
 parent.traverse(o=>{if(o.isMesh){
 calls++;triangles+=(o.geometry.index?.count??o.geometry.attributes.position.count)/3*(o.count??1);
 if(o.isInstancedMesh)assert.ok(o.instanceMatrix.array.every(Number.isFinite));
 }});
 assert.ok(triangles<budget.triangles&&calls<budget.calls);
 }
 engine.dispose();engine.dispose();assert.equal(parent.children.length,0);
});
test('replacement batches released once, camera jumps do not leak',()=>{
 let mounts=0,releases=0;
 const parent=new T.Group();
 const engine=createUrban({parent,sample,layout,buildings({lots}){
 mounts++;assert.ok(lots.every(l=>l.matrix.isMatrix4));
 return {root:new T.Group(),release(){releases++}};
 }});
 for(const s of [0,0,320,750,1498,0])engine.update(s);
 engine.dispose();assert.ok(mounts>0);assert.equal(mounts,releases);
});
