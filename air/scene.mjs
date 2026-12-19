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
export function scene(canvas,quality,index,onLoss){
 return flat(canvas,index)
}
