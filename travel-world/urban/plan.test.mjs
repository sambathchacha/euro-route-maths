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
