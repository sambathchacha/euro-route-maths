import * as T from 'three';
import {createPlan,profiles,random} from './plan.mjs';

const steel=0x30414a,white=0xf6f3df,stone=0xbcb8a9,glass=0x355468;
const trees=[0x65894b,0x537846,0x7d994d,0x446446];
const cars=[0x9d3e2d,0xe6e1d4,0x3f6478,0x2d3e48,0xb0b9bd];
const sides=[-1,1];

// Local +Z points towards the street. Bases use the host's world-space frame.
function volume(lot,base,detail,put){
 const {width:w,depth:d,height:h,color,floors:n,type}=lot;
 const block=(x,y,z,a,b,c,t,kind='box')=>put(kind,base,x,y,z,a,b,c,t);
 block(0,h/2,0,w,h,d,color);
 block(0,h+.25,0,w+.3,.5,d+.3,type[0]==='H'?0x883a29:0x48515a);
 if(!detail)return;
 block(0,1.42,d/2,w,2.84,.12,0x6a6258);
 block(0,1.35,d/2+.1,1.6,2.7,.16,steel);
 for(let f=0;f<n;f++){
 const y=f*3.1+1.65;
 if(type[0]==='M'||type[0]==='C'){
 block(0,y,d/2,w-.5,1.96,.21,glass);
 for(let i=-1;i<=1;i++)block(i*w*.27,y,d/2+.13,.14,2,.14,stone);
 }else{
 for(let i=-2;i<=2;i++){
 if(!i&&!f)continue;
 const x=i*w*.18;
 block(x,y,d/2+.08,1.43,1.8,.18,white);
 block(x,y,d/2+.17,1.17,1.55,.08,glass,(i+f+lot.variant)%4===0?'glow':'box');
 }
 }
 }
 if(type[0]==='H'){
 block(0,h-.3,d/2,w+.18,.32,.5,white);
 block(w*.26,h+.9,-2,.8,2,.9,0x854535);
 }
}

// A host can supply one batched replacement per sector. It owns its resources.
export function createUrban({parent,layout,sample,profile='high',buildings,...options}){
 const config=profiles[profile];
 if(!config)throw Error('Unknown urban profile');
 const plan=createPlan({layout,...options}),active=new Map();
 const cube=new T.BoxGeometry(),crown=new T.IcosahedronGeometry(1,profile==='low'?0:1);
 const solid=new T.MeshLambertMaterial(),glow=new T.MeshLambertMaterial(),stripe=new T.MeshLambertMaterial({vertexColors:true,side:T.DoubleSide});
 let disposed=false;
 const point=(s,u=0)=>new T.Vector3().copy(sample(s,u));
 function frame(s,u,turn=0){
 const dir=point(s+0.25).sub(point(s-0.25));
 return new T.Matrix4().makeRotationY(Math.atan2(-dir.x,-dir.z)+turn).setPosition(point(s,u));
 }
 function sector(start,detail){
 const group=new T.Group(),bins={box:[],tree:[],glow:[]},verts=[],colors=[];
 const end=start+100;
 const put=(kind,base,x,y,z,w,h,d,c)=>{
 const m=new T.Matrix4().makeScale(w,h,d).setPosition(x,y,z);
 bins[kind].push([m.premultiply(base),c]);
 };
 const box=(s,u,y,w,h,d,c,k='box')=>put(k,frame(s,u),0,y,0,w,h,d,c);
 const band=(s,t,d,a,b,h,c)=>{
 const v=[point(s,d*(plan.edge(s,d)+a)),point(s,d*(plan.edge(s,d)+b)),point(t,d*(plan.edge(t,d)+a)),point(t,d*(plan.edge(t,d)+b))];
 const color=new T.Color(c);
 for(const i of [0,1,2,2,1,3]){
 const p=v[i];verts.push(p.x,p.y+h,p.z);colors.push(color.r,color.g,color.b);
 }
 };
 const lots=plan.plots.filter(l=>l.s>=start&&l.s<end).map(l=>({...l,matrix:frame(l.s,l.u,l.rotation-l.d*Math.PI/2)}));
 let replacement;
 if(buildings&&lots.length){
 try{replacement=buildings({lots,profile,detail,start,end});}
 catch(e){console.warn('Urban buildings unavailable',e)}
 }
 if(replacement?.root)group.add(replacement.root);
 else for(const lot of lots)volume(lot,lot.matrix,detail,put);
 const tree=(s,u,k)=>{
 const h=4+random(k)*3;
 box(s,u,h*.35,.27,h*.7,.27,0x584732);
 box(s,u,h,3.8,h*.88,3.8,trees[Math.floor(random(k+10)*4)],'tree');
 };
 for(let s=start;s<end;s++){
 if(s<0||s>=plan.length)continue;
 const {zone,quay,bridge,city,distance}=plan.at(s+.5);
 if(!zone)continue;
 const core=zone.id==='Z4',urban=core||zone.id==='Z3';
 for(const d of sides){
 if(!plan.clear(s,s+1,d))continue;
 const e=plan.edge(s,d),u=x=>d*(e+x),water=quay&&city.water===d;
 if(zone.id==='Z1'){
 if(s%14===0&&plan.clear(s-2,s+2,d))tree(s,u(9),s*d);
 continue;
 }
 const sideRoad=plan.street(s,s+1,4)&&!water&&!bridge;
 if(sideRoad){
 band(s,s+1,d,-.42,50,.035,0x484c4e);
 if(s%2===0)band(s,s+1,d,.3,1.8,.05,white);
 continue;
 }
 band(s,s+1,d,0,bridge?3:water?6:5,.13,bridge?0x858785:stone);
 band(s,s+1,d,-.05,.23,.17,0xe1dfd5);
 if(water||bridge){
 const off=bridge?2.75:5.7;
 box(s+.5,u(off),.99,.1,.1,1.04,steel);
 if(s%2===0)box(s,u(off),.58,.12,1,.12,steel);
 if(bridge)box(s+.5,u(2.94),-.48,.26,1.24,1.03,0x777977);
 }
 if(plan.street(s-1,s+1,8)||bridge||!plan.clear(s-3,s+3,d))continue;
 const k=s*d;
 if(s%20===2){
 box(s,u(.84),3.7,.14,7.2,.14,steel);
 box(s,u(-.03),7.26,1.9,.13,.16,steel);
 box(s,u(-.92),7.18,.85,.14,.48,white,'glow');
 }
 if(s%20===7&&!water){
 band(s,s+1,d,3,4.9,.15,0x7b9858);
 tree(s+.5,u(3.9),k);
 }
 if(!detail)continue;
 if(s%20===12&&urban){
 for(const off of [-.75,.75])box(s+off,u(3),.4,.51,.5,.12,steel);
 box(s,u(3),.68,.64,.12,2,0x985e37);
 box(s,u(3.3),.95,.1,.6,2,0x985e37);
 box(s+1.6,u(3.5),.67,.54,1,.54,steel);
 }
 if(s%20===17&&!water&&distance>15&&plan.clear(s-3,s+3,d)&&!plan.street(s-3,s+3,5)){
 box(s,u(1.62),.146,2.48,.018,5.6,0x707372);
 for(const z of [-2.7,2.7])box(s+z,u(1.62),.16,2.48,.02,.1,white);
 if(random(k)>.18){
 const paint=cars[Math.floor(random(k+8)*cars.length)];
 box(s,u(1.65),.74,1.86,.77,4.16,paint);
 box(s,u(1.65),1.29,1.69,.67,2.6,glass);
 box(s,u(1.65),1.66,1.72,.1,2.63,paint);
 for(const z of [-1.34,1.34])box(s+z,u(1.65),.48,1.92,.56,.58,0x252932);
 }
 }
 }
 }
 for(const s of plan.junctions){
 if(s<start||s>=end)continue;
 for(const d of sides){
 const t=s-d*6,u=d*(plan.edge(t,d)+.64);
 box(t,u,1.9,.11,3.6,.11,steel);
 box(t,u,3.46,.43,1.16,.41,0x151f26);
 for(let i=0;i<3;i++)box(t+d*.22,u,3.83-i*.35,.21,.21,.08,i===2?0x46e7a4:0x452a24,i===2?'glow':'box');
 const w=Math.min(...layout.extent(t))-.45;
 for(let x=-w+.3;x<w;x+=.86)box(t,x,.045,.43,.018,2,white);
 }
 }
 if(verts.length){
 const g=new T.BufferGeometry();
 g.setAttribute('position',new T.Float32BufferAttribute(verts,3));
 g.setAttribute('color',new T.Float32BufferAttribute(colors,3));
 g.computeVertexNormals();
 const m=new T.Mesh(g,stripe);m.receiveShadow=true;group.add(m);
 }
 for(const [kind,items] of Object.entries(bins)){
 if(!items.length)continue;
 const mesh=new T.InstancedMesh(kind==='tree'?crown:cube,kind==='glow'?glow:solid,items.length);
 const color=new T.Color();
 items.forEach(([m,c],i)=>{mesh.setMatrixAt(i,m);mesh.setColorAt(i,color.setHex(c))});
 mesh.castShadow=detail&&profile!=='low'&&kind!=='glow';
 mesh.receiveShadow=true;
 group.add(mesh);
 }
 parent.add(group);
 return {detail,group,release(){
 group.removeFromParent();
 replacement?.root?.removeFromParent();
 replacement?.release?.();
 for(const child of group.children)if(child.isInstancedMesh)child.dispose();else child.geometry.dispose();
 }};
 }
 function update(s,{direction=1,darkness=0,rain=0,shelter=0}={}){
 if(disposed)throw Error('Disposed urban engine');
 glow.emissive.setRGB(1,.68,.26).multiplyScalar(darkness*(1-shelter));
 stripe.color.setScalar(1-.24*rain);
 const lo=Math.max(0,s-(direction>0?32:config.range)),hi=Math.min(plan.length,s+(direction>0?config.range:32));
 for(const [a,part] of active)if(a>=hi||a+100<=lo){part.release();active.delete(a)}
 for(let a=Math.floor(lo/100)*100;a<hi;a+=100){
 if(!plan.at(a).zone&&!plan.at(a+99).zone)continue;
 const prev=active.get(a);
 const detail=Math.max(a-s,s-a-100)<config.near+(prev?.detail?14:0);
 if(prev?.detail===detail)continue;
 prev?.release();active.set(a,sector(a,detail));
 }
 }
 return {plan,update,get count(){return active.size},dispose(){
 if(disposed)return;disposed=true;
 for(const part of active.values())part.release();
 active.clear();
 for(const res of [cube,crown,solid,glow,stripe])res.dispose();
 }};
}
