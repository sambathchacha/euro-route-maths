const assert=require('node:assert/strict'), D=require('./world-data.json'), F=require('./flight.js');
const get=id=>D.find(x=>x.id===id);
assert.equal(D.length,195);assert.equal(new Set(D.map(x=>x.id)).size,195);
assert.equal(new Set(D.map(x=>x.region)).size,6);
let count=0;
for(const a of D){
 assert(/^[A-Z]{2}$/.test(a.id)&&a.city&&a.country&&a.region&&Math.abs(a.lon)<=180&&Math.abs(a.lat)<=90);
 assert.throws(()=>F.route(a,a));
 for(const b of D)if(a!==b){
  const r=F.route(a,b);
  assert(r.km>0&&r.km===Math.round(F.distance(b,a))&&r.seconds>=35&&r.seconds<=130);
  assert.equal(r.points[0],a);assert.equal(r.points.at(-1),b);
  for(const part of r.parts)part.forEach((p,i)=>assert(Number.isFinite(p.lat+p.lon)&&(!i||Math.abs(part[i-1].lon-p.lon)<=180)));
  count++;
 }
}
assert(F.route(get('FJ'),get('WS')).parts.length===2);
for(const speed of [1,2,5,10])for(let q=0;q<4;q++)assert.deepEqual(F.advance(q/4,200,speed,50,q),{progress:(q+1)/4,phase:q===3?'arrival':'exercise'});
for(const id of ['KH','JP','GB','US','AU'])console.log('FR',id,F.route(get('FR'),get(id)).km);
console.log(count,'routes OK');
