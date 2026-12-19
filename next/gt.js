import * as T from 'three'
import {RoundedBoxGeometry} from 'three/addons/geometries/RoundedBoxGeometry.js'
import {grid,mesh,batch,canvas,pbr,paint} from './mesh.js'
import {mix,smooth} from './route.mjs'
// Aster GT. Longitudinal stations run towards +Z, the rear of the car.
export function coupe(scene,shade,low){
 const root=new T.Group();scene.add(root)
 const {add,box,finish}=batch(root)
 const red=new T.MeshPhysicalMaterial({color:0xeb2108,roughness:.22,metalness:.48,clearcoat:low?0:1,clearcoatRoughness:.12,side:T.DoubleSide})
 const carbon=pbr(0x151723,.38,.35,{side:T.DoubleSide}), rubber=pbr(0x12121a,0,.91),steel=pbr(0xb9c3cf,.84,.19),glass=pbr(0x0a1424,.45,.085,{side:T.DoubleSide,envMapIntensity:1.55})
 const light=paint(0xff3816,{toneMapped:false}), core=paint(0xffae76,{toneMapped:false}), dark=pbr(0x440311,.4,.16)
 function soft(m,w,h,d,r,...args){add(new RoundedBoxGeometry(w,h,d,3,r),m,...args)}
 // Smooth shoulder line with raised haunches, tapered nose and inset sill
 const width=z=>.965+.084*Math.exp(-((z-1.42)**2)/.39)+.048*Math.exp(-((z+1.4)**2)/.35)-.24*smooth(1.81,2.38,Math.abs(z))
 const height=z=>.812+.155*Math.exp(-((z-1.41)**2)/.56)+.093*Math.exp(-((z+1.39)**2)/.26)+.049*z-.2*smooth(1.73,2.34,-z)
 const shell=[[0,.19],[.83,.18],[.94,.24],[.985,.54],[1,.77],[.995,.91],[.969,.975],[.92,1],[.85,.991],[.77,.968],[.63,.93],[.38,.925],[0,.928]]
 for(let side of [-1,1]){
 add(grid(shell.length-1,84,(i,j)=>{
 let z=mix(-2.28,2.14,j/84),[x,y]=shell[i], arch=Math.hypot((Math.abs(z)-1.4)/.43,Math.max(0,y-.38)/.46)
 return [[side*x*(width(z)-.085*(1-smooth(.94,1.08,arch))),y*height(z),z]]
 }),red)
 for(let z of [-1.4,1.4]){
 const tire=new T.Group();root.add(tire);tire.position.set(side*(z>0?.924:.89),.37,z)
 const w=batch(tire)
 function disk(m,r,h,x){w.add(new T.CylinderGeometry(r,r,h,40),m,side*x,0,0,0,0,Math.PI/2)}
 disk(rubber,.371,.305,0);disk(steel,.283,.025,.151);disk(carbon,.267,.026,.153);disk(steel,.066,.047,.16)
 for(let i=0;i<10;i++){let a=i*Math.PI/5;w.box(steel,.028,.04,.235,side*.174,.15*Math.sin(a),.15*Math.cos(a),0,-a+.13)}
 w.finish();tire.name='wheel'
 }
 soft(carbon,.12,.105,2.04,.024,side*.933,.173,0)
 soft(red,.047,.04,1.88,.018,side*.995,.21,0)
 soft(carbon,.24,.046,.09,.019,side*.995,.93,-.62,0,0,side*.36)
 soft(red,.212,.118,.226,.055,side*1.117,.99,-.61)
 soft(glass,.179,.077,.031,.015,side*1.117,.985,-.50)
 }
 soft(red,1.72,.38,.29,.12,0,.442,-2.16)
 soft(carbon,1.875,.094,.36,.033,0,.179,-2.16)
 // Curved glass canopy, pillars and solid roof
 function cabin(z,t){
 const hump=Math.pow(Math.max(.0001,Math.sin((z+1.42)/3.12*Math.PI)),1.28)
 return [t*(.86-.11*hump),.77+.046*z+.025*t*t+.524*hump*Math.pow(1-t*t,.42),z]
 }
 function panel(m,z0,z1,a,b,raise){
 add(grid(36,24,(i,j)=>{let pt=cabin(mix(z0,z1,j/24),mix(a,b,i/36));pt[1]+=raise;return [pt]}),m)
 }
 panel(glass,-1.42,1.70,-1,1,0);panel(red,-.42,.59,-.84,.84,.012)
 for(let s of [-1,1]){
 panel(red,-1.24,1.58,s*.77,s*.865,.016)
 panel(carbon,.449,.54,s*.82,s*.999,.01)
 for(let i=0;i<5;i++)box(carbon,.16,.022,.042,s*.758,height(1.12+i*.092)*.985,1.12+i*.092,s*.27)
 }
 // Rear fascia follows a shallow chevron across the width
 soft(red,1.88,.597,.422,.128,0,.586,1.968)
 soft(carbon,1.87,.348,.32,.073,0,.339,2.04)
 soft(carbon,1.902,.064,.43,.028,0,.156,2.017)
 soft(carbon,1.822,.234,.235,.061,0,.706,2.079)
 for(let i=-21;i<=21;i++)if(Math.abs(i)>7&&Math.abs(i)<14)box(steel,.007,.13,.006,i*.035,.363,2.203,0,0,.226)
 for(let s of [-1,1]){
 box(light,.176,.027,.02,s*.724,.521,2.187)
 for(let j=0;j<5;j++)box(carbon,.389,.021,.036,s*.52,.913+j*.017,2.041-j*.073,0,.19)
 }
 soft(red,1.87,.076,.26,.038,0,.86,2.087)
 for(let s of [-1,1]){
 soft(dark,.828,.137,.064,.032,s*.476,.711,2.192,s*.052,0,s*.064)
 soft(light,.825,.041,.045,.02,s*.475,.75,2.219,s*.049,0,s*.069)
 soft(core,.80,.009,.048,.004,s*.48,.756,2.22,s*.049,0,s*.069)
 for(let i=0;i<9;i++)box(light,.047,.068,.017,s*(.234+i*.072),.664+i*.005,2.231-i*.003,0,0,-s*.54)
 for(let x of [.576,.761]){
 const pipe=(m,r,d,z)=>add(new T.CylinderGeometry(r,r,d,32),m,s*x,.347,z,0,Math.PI/2)
 pipe(steel,.093,.162,2.18);pipe(rubber,.076,.167,2.181)
 }
 for(let i=0;i<3;i++)box(carbon,.023,.123,.36,s*(.122+i*.155),.155,2.13,0,.117)
 box(steel,.022,.112,.024,s*.032,.716,2.213,0,0,s*.62)
 box(carbon,.043,.249,.133,s*.563,1.007,1.893,0,-.28)
 box(carbon,.027,.11,.31,s*1.006,1.126,1.97,0,.10)
 }
 soft(carbon,2.023,.053,.225,.025,0,1.117,1.944,0,-.062)
 box(red,1.99,.013,.024,0,1.132,2.055)
 const plate=canvas(384,94,c=>{c.fillStyle='#101321';c.fillRect(0,0,384,94);c.strokeStyle='#c1c6cb';c.lineWidth=7;c.strokeRect(0,0,384,94);c.fillStyle='white';c.font='italic 900 68px Arial';c.textAlign='center';c.fillText('A S T E R',192,72)})
 box(paint(0xffffff,{map:plate}),.476,.119,.024,0,.365,2.203)
 finish()
 const halo=canvas(128,64,c=>{c.scale(2,1);const g=c.createRadialGradient(32,32,1,32,32,32);g.addColorStop(0,'#ff310ed0');g.addColorStop(.4,'#ff160660');g.addColorStop(1,'#ff000000');c.fillStyle=g;c.fillRect(0,0,64,64)})
 const glow=paint(0xffffff,{map:halo,transparent:true,blending:T.AdditiveBlending,depthWrite:false})
 for(let s of [-1,1])mesh(root,new T.PlaneGeometry(1.56,.54),glow,false,false).position.set(s*.53,.716,2.272)
 const ao=mesh(root,new T.PlaneGeometry(3.43,6.7).rotateX(-Math.PI/2),shade,false,false)
 ao.position.y=.044
 const wheels=root.children.filter(c=>c.name==='wheel')
 return {root,update(car){for(let wheel of wheels)wheel.rotation.x=-car.s/.37;glow.opacity=car.brake?1:.48;light.color.set(car.brake?0xff6844:0xff2711)}}
}
