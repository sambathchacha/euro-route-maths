const clamp=x=>Math.min(1,Math.max(0,x))
function motion(l){
 const depart=l.phase==='takeoff',arrive=l.phase==='landing'||l.phase==='arrival',p=l.phase==='arrival'?1:l.elapsed/4
 const a=depart?p:arrive?1-p:1
 return {alt:clamp((a-.42)/.58)**2,gear:clamp((.84-a)*5),pitch:Math.sin(clamp((a-.37)/.63)*Math.PI)*.17,travel:depart?p*p*200:arrive?200+200*(1-a*a):200+l.t*2300}
}
function flat(canvas,i){
 const c=canvas.getContext('2d')
 canvas.dataset.mode='2d'
 return {dispose(){canvas.width=0},draw(l,waiting){
  const w=canvas.width=canvas.clientWidth,h=canvas.height=canvas.clientHeight,{alt,travel,pitch,gear}=motion(l)
  const g=c.createLinearGradient(0,0,0,h)
  ;['#236bb7','#65c5ef','#ffdfae','#6387af'].forEach((col,i)=>g.addColorStop(i/3,col))
  c.fillStyle=g;c.fillRect(0,0,w,h)
  for(let k=0;k<70;k++){
    const x=(k*373+travel*(k%5+1)*.25)%(w+300)-150,y=h*(.25+(k*71%100)*.008)
    c.fillStyle='#fffbec96';c.beginPath();c.ellipse(x,y,50+k%6*20,15+k%7*4,0,0,7);c.fill()
  }
  if(alt<.6){
    c.save();c.translate(w/2,h*(.45+alt));c.fillStyle='#628555';c.fillRect(-w,0,w*2,h)
    c.fillStyle='#53627b';c.fill(new Path2D('M-25 0H25L850 1000H-850Z'));c.fillStyle='white'
    for(let k=0;k<10;k++){const y=((k+travel/20)%10)**3;c.fillRect(-2-y*.01,y,4+y*.02,6+y*.12)}
    c.fillRect(w*.27,-90,26,105);c.fillStyle='#22445f';c.fillRect(w*.27-14,-98,54,24);c.restore()
  }
  c.translate(w*.47,h*(waiting?.3:.5));const s=Math.min(w/440,h/400);c.scale(s,s);c.rotate(-pitch)
  if(gear>.4){c.fillStyle='#173151';c.fillRect(-28,14,12,24);c.fillRect(28,14,12,24)}
  c.fillStyle='#f9f8ec';c.fill(new Path2D('M-175 -8L21 -15L170 -55L186 -48L34 -1L-155 9Z'))
  c.beginPath();c.ellipse(0,0,75+i*7,20+i*2,-.12,0,7);c.fill()
  c.fillStyle='#115293';c.fill(new Path2D('M-70 5L-90 -48H-75L-44 0L70 -12L-55 12Z'))
  c.fillStyle='#ffc030';c.fillRect(-80,-38,15,7)
 }}
}
const navy=0x104479,blue=0x197fc3,white=0xf6faff,gold=0xffae19,glass=0x15344f
// Une seule géométrie par groupe rigide. Les anneaux suivent l'axe du fuselage.
function batch(T){
 const pos=[],rgb=[]
 const color=new T.Color()
 function tri(col,a,b,c){
  pos.push(...a,...b,...c);color.setHex(col)
  for(let i=0;i<3;i++)rgb.push(color.r,color.g,color.b)
 }
 function quad(col,a,b,c,d){tri(col,a,b,c);tri(col,c,d,a)}
 function solid(col,bot,top){
   quad(col,...bot);quad(col,...top)
   bot.forEach((v,i)=>{const j=(i+1)%4;quad(col,v,bot[j],top[j],top[i])})
 }
 function box(col,x,y,z,w,h,d){
  const ring=y=>[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]]
  solid(col,ring(y-h/2),ring(y+h/2))
 }
 function tube(x,y,rows,paint,n=32){
  let last
  rows.forEach(([z,r,h=r,up=0],k)=>{
   const ring=Array.from({length:n},(_,i)=>[x+r*Math.cos(i*2*Math.PI/n),y+up+h*Math.sin(i*2*Math.PI/n),z])
   if(k)ring.forEach((p,i)=>{
    const col=typeof paint==='function'?paint(i,k,n):paint
    quad(col,last[i],last[(i+1)%n],ring[(i+1)%n],p)
   })
   last=ring
  })
 }
 function mesh(){
   const geo=new T.BufferGeometry()
   geo.setAttribute('position',new T.Float32BufferAttribute(pos,3));geo.setAttribute('color',new T.Float32BufferAttribute(rgb,3));geo.computeVertexNormals()
   return new T.Mesh(geo,new T.MeshStandardMaterial({vertexColors:true,side:T.DoubleSide,roughness:.5}))
 }
 return {box,tube,quad,solid,mesh,tri}
}
function airplane(T,i){
 const body=new T.Group(),m=batch(T),gear=batch(T),props=[]
 const jet=i>=2,r=[.82,.91,1,1.15][i],len=[5.2,6,8,9.3][i],span=[7.3,8.2,9,10.8][i],sweep=[.65,.95,3.8,4.35][i]
 const hull=[[-len,0,0,-.09],[-len*.97,.34,.31,-.1],[-len*.89,.64,.59,-.09],[-len*.77,.85,.85],[-len*.65,1,1],[-len*.46,1,1],[0,1,1],[len*.29,.97,.96],[len*.56,.76,.72,.13],[len*.82,.42,.4,.36],[len,.1,.1,.51],[len+.04,0,0,.51]]
 m.tube(0,0,hull.map(([z,w,h,u])=>[z,w*r,h*r,u]),(j,k)=>{
  if(k===1)return navy
  if(k===4&&j>=2&&j<=13&&j!==7&&j!==8)return glass
  if(!jet&&k===5&&(j<6||j>9&&j<16))return glass
  if(j===17||j===30)return gold
  return j>17&&j<30?navy:white
 })
 function prop(x,y,z){
  const p=batch(T)
  p.box(0x203147,0,0,0,.16,2.7,.06)
  for(const s of [-1,1])p.box(gold,0,s*1.25,0,.17,.23,.07)
  p.tube(0,0,[[-.38,0],[-.15,.21],[.09,.22]],white)
  const blade=p.mesh();blade.position.set(x,y,z);props.push(blade);body.add(blade)
 }
 if(!i)prop(0,0,-len-.06)
 for(const s of [-1,1]){
  const wing=(x,end,y,h,z,tip,w,d,col)=>{
    const outline=[[x*s,y,z], [end*s,h,tip],[end*s,h,tip+d],[x*s,y,z+w]]
    m.solid(col,outline,outline.map(([a,b,c],j)=>[a,b+(j>1?.045:.15),c]))
  }
  wing(.36,span*.88,-.25,.18,-1.7,-1.7+sweep,jet?3.7:2.55,1.25,white)
  wing(.36,span*.88,-.235,.195,-1.5,-1.5+sweep,.12,.1,blue)
  wing(span*.88,span*.94,.18,.23,-1.7+sweep,-1.62+sweep,1.25,1.16,gold)
  wing(span*.94,span,.23,jet?1.16:.48,-1.62+sweep,-1.26+sweep,1.16,.85,navy)
  wing(.07,span*.38,.44,.74,len*.62,len*.84,1.58,.78,white)
  wing(span*.35,span*.38,.73,.75,len*.82,len*.84,.88,.8,blue)
  for(let j=0;j<(jet?16:3);j++){
   const z=-len*.45+j*(jet?.089:.28)*len
   m.tube(s*r,.26,[[z-.125,0],[z-.1,.05,.15],[z+.1,.05,.15],[z+.125,0]],glass,10)
  }
  for(let j=0;j<(i===3?2:i?1:0);j++){
   const x=s*span*(.36+j*.29),z=-1.9+(jet?j*1.45:0),y=jet?-.56:0
   m.tube(x,y,[[z-.75,0],[z-.75,.5],[z-.66,.57],[z-.35,.58],[z-.26,.58],[z+1.35,.49],[z+1.65,.34],[z+1.65,0]],(_,k)=>[0,glass,white,blue,gold,navy,glass,0x151d27][k])
   if(!jet)prop(x,y,z-.8)
  }
  gear.box(0x808598,s*.95,-.98,.65,.11,1.15,.15)
  gear.box(0x1b2533,s*.95,-1.54,.65,.3,.49,.5)
 }
 gear.box(0xb8c3ce,0,-1.05,-len*.63,.12,1,.15);gear.box(glass,0,-1.55,-len*.63,.21,.45,.46)
 const fin=(a,b,c,d,col)=>m.solid(col,...[-.075,.075].map(x=>[a,b,c,d].map(([y,z])=>[x,y,z*len])))
 fin([.33,.51],[3.1,.94],[3.1,1.03],[.42,.98],navy)
 fin([1.02,.588],[1.56,.68],[2.58,1.022],[2.04,1.012],blue)
 for(const s of [-.079,.079]){
  m.quad(gold,[s,1.55,len*.69],[s,1.7,len*.716],[s,2.8,len*1.018],[s,2.58,len*1.02])
  m.tri(white,[s,1.15,len*.73],[s,1.78,len*.958],[s,1.06,len*.87])
 }
 const wheels=gear.mesh()
 body.add(m.mesh(),wheels)
 return {body,wheels,props,span}
}
function airport(T,random){
 const m=batch(T)
 m.box(0x8caa61,0,-.22,0,1400,.3,1800)
 m.box(0x424e62,0,-.05,-140,34,.1,640)
 for(let z=160;z>-460;z-=12){
  m.box(white,0,.015,z,.46,.02,6)
  for(const s of [-1,1]){
    m.box(white,s*15,.015,z,.25,.02,12)
    m.box(gold,s*16,.14,z,.3,.28,.3)
    if(z%120===4)for(let k=0;k<6;k++)m.box(white,s*(3+k*1.9),.015,z,1.24,.02,6)
  }
 }
 m.box(0x737f83,78,0,-170,104,.02,540)
 for(let j=0;j<4;j++){
  const z=-48-j*112,x=85
  m.box(0x43657a,x,6,z,30,12,100);m.box(white,x,12,z,37,1,109)
  for(let k=0;k<24;k++)m.box(0xc9d2d7,69,6,z-46+k*4,.6,12,.44)
  for(let k=0;k<3;k++){
   m.box(white,57,4,z-32+k*32,26,3.6,4)
   m.box(navy,57,4,z-32+k*32,26,1.2,4.1)
  }
  m.box(0xacb7bf,-87,6,z,45,12,66);m.box(blue,-87,12,z,47,1.3,68)
  m.box(0x607a8d,-64,4,z,1,8,56)
 }
 for(const z of [-97,-345]){
  m.box(white,48,14,z,6,28,6)
  m.box(navy,48,26,z,12,2,12);m.box(0x326383,48,29,z,11,5,11)
  m.box(white,48,32,z,13,1,13);m.box(gold,48,33,z,11,.8,11)
  for(let k=0;k<5;k++)m.box(white,42.4,29,z-5+k*2.5,.4,5,.3)
  m.box(white,48,37,z,.3,10,.3);m.box(0xfc3522,48,42,z,.6,.7,.6)
 }
 for(let j=0;j<155;j++){
  const x=random()*1050-525,z=-485-random()*220,h=random()*100+26
  m.solid(j%2?0x476879:0x53817b,[[x-88,0,z],[x,0,z-90],[x+88,0,z],[x,0,z+88]],[[x-9,h,z],[x,h,z-6],[x+10,h,z],[x,h,z+9]])
  const a=-40-random()*18,b=150-random()*580
  m.box(j%2?0x23604d:0x466834,a,2,b,3,2+random()*5,3)
 }
 return m.mesh()
}
function paint(w,h,fn){
 const img=document.createElement('canvas');img.width=w;img.height=h;fn(img.getContext('2d'));return img
}
function sky(c){
 const g=c.createLinearGradient(0,0,0,1024)
 ;['#1658a5','#408fdb','#8acdf3','#ffdfb6','#f9d1ab','#86a5c1','#577caa'].forEach((col,i)=>g.addColorStop(i/6,col))
 c.fillStyle=g;c.fillRect(0,0,1024,1024)
 c.save();c.scale(.7,1)
 const sun=c.createRadialGradient(1140,238,2,1140,238,410)
 ;[[0,'#fffff8'],[.065,'#ffffef'],[.075,'#fff5cef0'],[.2,'#ffdea4a0'],[1,'#ffbd5200']].forEach(([s,col])=>sun.addColorStop(s,col))
 c.fillStyle=sun;c.fillRect(0,0,1500,1024);c.restore()
}
function cloud(c,random){
 // Baked density field. Light from above right samples the same field at two distances.
 const grid=Float32Array.from({length:65536},random)
 const lerp=(a,b,t)=>a+(b-a)*t*t*(3-2*t)
 function noise(x,y){
  let a=Math.floor(x),b=Math.floor(y),t=x-a
  const at=(u,v)=>grid[(u&255)+256*(v&255)]
  return lerp(lerp(at(a,b),at(a+1,b),t),lerp(at(a,b+1),at(a+1,b+1),t),y-b)
 }
 const lobes=[[110,155,57],[172,136,68],[238,128,95],[305,148,62],[372,158,50],[272,171,68]]
 const field=new Float32Array(512*256),img=c.createImageData(512,256)
 for(let y=0;y<256;y++)for(let x=0;x<512;x++){
   let f=-1000
   for(const [u,v,r] of lobes)f=Math.max(f,r-Math.sqrt((x-u)**2+1.4*(y-v)**2))
   let d=0
   for(let k=64;k>=1;k/=2)d+=(noise(x/k,y/k)-.5)*k**.78
   field[x+y*512]=Math.min(f,205-y)+d*2.35
 }
 for(let i=0;i<field.length;i++){
   const v=field[i],top=field[i-512*14+12]||0,high=field[i-512*36+25]||0
   const a=clamp(.78+(v-top)/90-high/140)
   img.data[4*i]=139+120*a;img.data[4*i+1]=163+85*a;img.data[4*i+2]=197+29*a
   img.data[4*i+3]=255*clamp((v+10)/24)*clamp((256-(i>>9))/25)
 }
 c.putImageData(img,0,0)
}
export function scene(canvas,quality,index,onLoss){
 const T=window.TravelWorld?.airKit
 if(!quality||!T||!canvas.getContext('webgl2',{antialias:true}))return flat(canvas,index)
 const renderer=new T.WebGLRenderer({canvas,antialias:true})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(42,1,.25,1600)
 let seed=94
 const random=()=>((seed=Math.imul(seed,1664525)+1013904223>>>0)/4294967296)
 const texture=img=>{const t=new T.CanvasTexture(img);t.colorSpace=T.SRGBColorSpace;return t}
 const bg=texture(paint(1024,1024,sky)),puff=texture(paint(512,256,c=>cloud(c,random)))
 scene.background=bg;scene.fog=new T.Fog(0xffdfbc,80,610)
 const sun=new T.DirectionalLight(0xffdfad,2.3)
 sun.position.set(6,4,-3)
 const {body,wheels,props,span}=airplane(T,index),ground=airport(T,random)
 scene.add(body,sun,new T.HemisphereLight(0xfff9f0,0xb7d1ff,1.82),ground)
 const shadowMap=texture(paint(128,128,c=>{const g=c.createRadialGradient(64,64,5,64,64,64);g.addColorStop(0,'#02122b99');g.addColorStop(1,'#02122b00');c.fillStyle=g;c.fillRect(0,0,128,128)}))
 const shadow=new T.Mesh(new T.PlaneGeometry(22,16),new T.MeshBasicMaterial({map:shadowMap,transparent:true,depthWrite:false}))
 shadow.rotation.x=-Math.PI/2;shadow.position.y=.045;scene.add(shadow)
 const count={low:30,high:43,ultra:62}[quality]||47
 const clouds=new T.InstancedMesh(new T.PlaneGeometry(1,1),new T.MeshBasicMaterial({map:puff,transparent:true,depthWrite:false,fog:false}),count)
 clouds.frustumCulled=false;scene.add(clouds)
 const field=Array.from({length:count},()=>[random()-.5,random(),random(),random()])
 const matrix=new T.Matrix4(),reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let width,height
 renderer.setPixelRatio(Math.min(devicePixelRatio,{low:1,high:1.5,ultra:2}[quality]||1))
 canvas.dataset.mode=quality
 canvas.addEventListener('webglcontextlost',onLoss)
 return {draw(l,waiting){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(width!==w||height!==h){width=w;height=h;renderer.setSize(w,h,false);camera.aspect=w/h;camera.updateProjectionMatrix()}
  const {alt,gear,pitch,travel}=motion(l),anim=reduced?0:travel
  ground.position.z=Math.min(400,travel);ground.visible=alt<.96
  shadow.visible=alt<.04;shadow.material.opacity=clamp(1-alt*28)
  body.position.y=1.79+alt*100;body.rotation.x=pitch;body.rotation.z=Math.sin(anim*.007)*alt*.064
  wheels.scale.y=Math.max(.001,gear);wheels.visible=gear>.01
  for(const p of props)p.rotation.z=anim*.84
  const short=w>h&&h<=520
  const distance=span*(short&&waiting?4.7:Math.max(2.28,3.25/camera.aspect))
  camera.position.set(distance*(.19+alt*.35),body.position.y+distance*(.16+alt*.15),distance)
  camera.lookAt(0,body.position.y,0)
  camera.setViewOffset(w,h,waiting&&short?w*.29:0,waiting&&!short?h*(w<h?.181:.194):0,w,h)
  clouds.material.opacity=.96
  for(let j=0;j<count;j++){
    const [x,y,z,t]=field[j],far=j<count*.34
    const depth=far?230+z*210:60+(z*210+210-anim%210)%210
    const size=far?134+t*120:55+t*60
    matrix.makeScale(size,size*(.32+.14*y),1)
    const base=far?14+y*18-alt*(78+28*z):-26-y*30
    matrix.setPosition(x*depth*2.15-depth*.44,body.position.y+base,-depth+16)
    clouds.setMatrixAt(j,matrix)
  }
  clouds.instanceMatrix.needsUpdate=true
  renderer.render(scene,camera)
  const info=renderer.info.render
  canvas.dataset.calls=info.calls;canvas.dataset.triangles=info.triangles
 },dispose(){
  canvas.removeEventListener('webglcontextlost',onLoss)
  scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose()});clouds.dispose()
  for(const t of [bg,puff,shadowMap])t.dispose()
  renderer.dispose();renderer.forceContextLoss()
 }}
}
