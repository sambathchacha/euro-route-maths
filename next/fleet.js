import * as T from 'three'
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {grid,mesh,pbr,canvas,paint} from './mesh.js'
import {mix,smooth,frame} from './route.mjs'
const styles=[
 // length, half-width, belt, roof, rear glass rake, paint
 [4.71,.931,.98,1.446,1.59,0x3461a1],
 [4.14,.873,.997,1.52,.62,0x962112],
 [4.86,.978,1.11,1.75,.65,0xe6e1d7],
 [5.26,1.008,1.184,2.184,.27,0xd1d4de],
 [4.55,.911,.957,1.39,1.28,0x566270],
 [4.93,.949,1.068,1.61,.71,0x192132]
]
function vehicle(style,shade,m,lights,id){
 const [length,w,belt,height,rake,color]=style,z=length/2,van=id===3,r=height>1.55?.356:.311
 const root=new T.Group(),parts=[],lamps=[]
 const dark=0x141920,steel=0xa8afb8,glass=0x172334
 function add(g,c,x=0,y=0,z=0,rz=0){
 g.rotateZ(rz).translate(x,y,z)
 const a=new T.Color(c),v=[]
 for(let i=0;i<g.attributes.position.count;i++)v.push(a.r,a.g,a.b)
 g.setAttribute('color',new T.Float32BufferAttribute(v,3))
 ;(c===0xff1614||c===0xfffce1?lamps:parts).push(g.index?g.toNonIndexed():g)
 }
 function box(c,w,h,l,...args){add(new T.BoxGeometry(w,h,l),c,...args)}
 function round(c,w,h,l,rad,...args){add(new RoundedBoxGeometry(w,h,l,2,rad),c,...args)}
 round(color,w*2,belt-.19,length,.193,0,belt/2+.102,0)
 round(dark,2*w-.057,.177,length+.008,.079,0,.245,0)
 const a=-z+(van?.62:1.04),b=z-(rake>1?.66:.093)
 const from=a+(van?.63:.94),to=z-rake
 function body(t,u){
 let x=w*(.961-(van?.068:.165)*u)
 let front=mix(a,from,u),back=mix(b,to,u)
 let y=mix(belt-.035,height-.039,u)
 return [x,t,y,front,back]
 }
 for(let s of [-1,1]){
 const black=van?color:glass
 add(grid(8,3,(i,j)=>{let [x,,y,l,h]=body(0,j/3);return [[s*x,y,mix(l,h,i/8)]]}),black)
 for(let t of [0,.48,1])add(grid(1,1,(i,j)=>{let [x,,y,l,h]=body(0,j);return [[s*(x+.009),y,mix(l,h,t)+(i-.5)*.117]]}),t===.48?dark:color)
 if(van)box(glass,.03,.591,.87,s*.931,1.546,-.777)
 for(let f of [-1,1]){
 let axle=f*(z-.793)
 add(new T.CylinderGeometry(r,r,.234,24),0x111117,s*(w-.094),r,axle,Math.PI/2)
 add(new T.CylinderGeometry(r*.719,r*.719,.02,20),steel,s*(w+.027),r,axle,Math.PI/2)
 add(new T.CylinderGeometry(r*.59,r*.59,.022,20),dark,s*(w+.031),r,axle,Math.PI/2)
 for(let i=0;i<8;i++){let theta=i*Math.PI/4;add(new T.BoxGeometry(.012,.036,.189).rotateX(theta),steel,s*(w+.045),r+.094*Math.sin(-theta),axle+.094*Math.cos(theta))}
 }
 round(color,.248,.135,.234,.056,s*(w+.071),belt+.066,a+.36)
 for(let t of [0,1])box(steel,.018,.036,.176,s*w,belt-.17,a+.812+t*.97)
 box(steel,.026,.027,b-a,s*w*.965,belt,a+(b-a)*.5)
 round(dark,.542,.172,.122,.043,s*(w-.331),belt-.226,z-.044)
 box(0xff1614,.447,.055,.048,s*(w-.331),belt-.196,z+.008)
 box(0xff1614,.064,.13,.048,s*(w-.53),belt-.232,z+.01)
 box(0xff1614,.18,.046,.054,s*(w-.248),.36,z-.009)
 box(0xfffce1,.419,.101,.085,s*(w-.31),belt-.223,-z+.02)
 box(steel,.127,.07,.092,s*(w-.319),.23,z+.009)
 add(grid(4,4,(i,j)=>{let [x,,y,l,h]=body(0,j/4);return [[(i/2-1)*x,y,s>0?h:l]]}),glass)
 }
 round(color,w*(van?1.89:1.681),.123,to-from+.09,.061,0,height-.051,(from+to)/2)
 box(dark,.848,.221,.044,0,belt-.278,-z)
 for(let i=0;i<4;i++)box(steel,.806,.018,.055,0,belt-.361+i*.052,-z)
 box(0xff1614,.418,.028,.044,0,height-.135,to+.09*(rake>.9?2:1))
 box(steel,.116,.067,.039,0,belt-.195,z+.012)
 const plate=canvas(256,64,c=>{c.fillStyle='#efece6';c.fillRect(0,0,256,64);c.fillStyle='#101522';c.font='bold 43px Arial';c.fillText('TI '+(42311+id*3257),33,49);c.fillStyle='#b91721';c.fillRect(7,15,19,30)})
 mesh(root,new T.PlaneGeometry(.479,.12),paint(0xffffff,{map:plate}),false).position.set(0,.503,z+.026)
 mesh(root,mergeGeometries(parts),m)
 mesh(root,mergeGeometries(lamps),lights,false,false)
 mesh(root,new T.PlaneGeometry(w*3.4,length*1.41).rotateX(-Math.PI/2),shade,false,false).position.y=.045
 return root
}
export function fleet(scene,sim,shade){
 const body=pbr(0xffffff,.34,.264,{vertexColors:true,side:T.DoubleSide})
 const lights=paint(0xffffff,{vertexColors:true,toneMapped:false})
 const models=styles.map((style,id)=>vehicle(style,shade,body,lights,id))
 const active=new Map(),pool=models.map(()=>[])
 return ()=>{
 for(let a of sim.traffic){
 const ds=a.s-sim.car.s
 let o=active.get(a)
 if(ds>310||ds< -16){
 if(o){active.delete(a);o.visible=false;pool[a.model].push(o)}
 continue
 }
 if(!o){
 o=pool[a.model].pop()||models[a.model].clone()
 o.visible=true;scene.add(o);active.set(a,o)
 }
 const f=frame(a.s)
 o.position.set(...f.point(a.lane,.012));o.rotation.set(f.pitch,f.yaw,0,'YXZ')
 if(a.lane<0)o.rotateY(Math.PI)
 }
 }
}
