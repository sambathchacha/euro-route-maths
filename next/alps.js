import * as T from 'three'
import {grid,mesh,pbr} from './mesh.js'
import {mix,smooth,clamp,random} from './route.mjs'
const gen=random(120),table=Float32Array.from({length:65536},gen)
function noise(x,y){
 let a=Math.floor(x),b=Math.floor(y),u=smooth(0,1,x-a),v=smooth(0,1,y-b)
 function row(n){const k=(n&255)*256;return mix(table[k+(a&255)],table[k+((a+1)&255)],u)}
 return mix(row(b),row(b+1),v)
}
function ridge(x,y,oct){
 let a=1,f=0
 for(let k=0;k<oct;k++){
 f+=a*(.5-Math.abs(2*noise(x,y)-1));a*=.526
 let t=1.89*x+.81*y;y=1.89*y-.81*x;x=t
 }
 return f
}
export function landscape(scene,opt,assets){
 const sky=mesh(scene,new T.SphereGeometry(6400,48,30),new T.ShaderMaterial({
 side:T.BackSide,depthWrite:false,uniforms:{clouds:{value:assets.sky}},
 vertexShader:'varying vec3 dir;void main(){dir=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec3 dir;uniform sampler2D clouds;
 void main(){
 vec3 d=normalize(dir);float y=max(0.,d.y);
 vec3 c=texture2D(clouds,vec2(.5+atan(d.x,-d.z)/6.283,.502+asin(min(1.,y*1.65))/3.1416)).rgb;
 vec3 horizon=mix(vec3(1.0,.62,.48),vec3(.39,.54,.88),smoothstep(.06,.41,y));
 vec3 tint=mix(vec3(1.24,.81,.65),vec3(.45,.65,1.),smoothstep(.08,.44,y));
 float r=distance(d,normalize(vec3(.39,.226,-1.)));
 vec3 col=mix(horizon,c*tint,.75)+vec3(1.,.51,.18)*(.032/(r+.015)+1.4*exp(-r*r*500.));
 gl_FragColor=vec4(col,1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
 }),false,false)
 sky.renderOrder=-5
 // Relief by ridged multifractals. Split horizons retain parallax without a moving seam.
 const layers=[]
 for(let k=0;k<3;k++){
 const [cols,rows]=opt.shadow?[420,84]:[210,46]
 const R=[3400,2130,1290][k],h=[.395,.266,.16][k]
 const g=grid(cols,rows,(i,j)=>{
 let a=(i/cols-.5)*2.65,t=j/rows,u=a*5.7+14*k,v=t*2.35
 let n=ridge(u+.21*ridge(u,v,3),v+18*k,7)
 let ht=(.53+.67*noise(u*.46,9+k)+.47*n)
 if(k>0)ht*=.39+.72*smooth(.01,.63,Math.abs(a-.13))
 let rad=R*(.53+.53*t+.076*n)
 let y=R*(h*ht*Math.pow(t,1.48)-.032+.018*n)
 return [[rad*Math.sin(a),y,-rad*Math.cos(a)],[u*2,v*3],[n,t,y/R]]
 })
 const c=g.attributes.color,normal=g.attributes.normal
 for(let i=0;i<c.count;i++){
 let n=c.getX(i),t=c.getY(i),e=c.getZ(i),ny=normal.getY(i)
 const snow=smooth(.147,.257,e+n*.075)*smooth(.06,.71,ny+n*.6)
 let base=new T.Color(k===2?0x314231:0x514b55).lerp(new T.Color(0xfff9f4),snow)
 const light=clamp(normal.getX(i)*.83+ny*.54+normal.getZ(i)*.19)
 base.multiplyScalar((.54+n*.39+light*1.21)).multiply(new T.Color().setRGB(.76+light*.57,.88+light*.12,1.18-light*.38))
 const haze=new T.Color(k===0?0xc1b3c4:k===1?0x938da5:0x8693a4)
 base.lerp(haze,[.44,.32,.18][k]+.42*(1-smooth(.002,.18,e)))
 c.setXYZ(i,base.r,base.g,base.b)
 }
 let m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false})
 const layer=mesh(scene,g,m,false,false);layers.push(layer)
 }
 const lake=mesh(scene,new T.PlaneGeometry(3400,8100).rotateX(-Math.PI/2),new T.ShaderMaterial({
 uniforms:{ripples:{value:assets.rock}},vertexShader:`varying vec3 world;void main(){world=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(world,1.);}`,
 fragmentShader:`varying vec3 world;uniform sampler2D ripples;
 void main(){vec3 v=normalize(cameraPosition-world);
 vec3 n=texture2D(ripples,world.xz*vec2(.03,.24)).rgb;
 float l=texture2D(ripples,world.xz*.011).r;
 float wave=(n.r-.19)*.22+(l-.22)*.151;
 vec3 col=mix(vec3(.016,.16,.18),vec3(.46,.61,.72),pow(max(0.,1.-v.y+wave),6.));
 float g=pow(max(0.,dot(normalize(v+vec3(wave,0.,0.)),normalize(vec3(-.39,.12,1.)))),40.);
 gl_FragColor=vec4(col+vec3(1.,.56,.33)*g*(.45+wave*4.),1.);
 #include <tonemapping_fragment>
 #include <colorspace_fragment>
 }`
 }),false,false)
 lake.position.set(0,4,-2400)
 return (cam)=>{
 sky.position.copy(cam.position)
 layers.forEach((m,k)=>{m.position.set(0,10,cam.position.z*(.982-.026*k));m.rotation.y=.035*k*Math.sin(cam.position.z/830)})
 }
}
export function ground(s,d){
 const u=Math.abs(d)-10.35
 if(u<=0)return -.11
 const lake=d>0?(1-smooth(445,870,s)+smooth(3680,4170,s)):0
 const cliff=d<0?.16+.74*smooth(.33,.79,noise(s*.0036,3)):.29*smooth(.2,.8,noise(s*.005,1))
 const rough=ridge(d*.032,s*.021,5)
 const h=(.13+cliff)*u+(2.6+.23*u)*rough
 return mix(-.18,mix(h,-u*1.14,lake),smooth(0,6,u))
}
