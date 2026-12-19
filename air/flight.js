(function(root){
  'use strict';
  const rad=Math.PI/180, clamp=(x,a,b)=>Math.max(a,Math.min(x,b));
  const vec=({lat,lon})=>[Math.cos(lat*rad)*Math.cos(lon*rad),Math.cos(lat*rad)*Math.sin(lon*rad),Math.sin(lat*rad)];
  function distance(a,b){
    const h=Math.sin((b.lat-a.lat)*rad/2)**2+Math.cos(a.lat*rad)*Math.cos(b.lat*rad)*Math.sin((b.lon-a.lon)*rad/2)**2;
    return 12742*Math.asin(Math.sqrt(clamp(h,0,1)));
  }
  function route(a,b,n=96){
    if(a.id===b.id)throw Error('Choisis une autre destination');
    const u=vec(a), v=vec(b), km=distance(a,b), angle=km/6371;
    const w=v.map((x,i)=>x-u[i]*Math.cos(angle));
    if(Math.hypot(...w)<1e-10)w.splice(0,3,-Math.sin(a.lon*rad),Math.cos(a.lon*rad),0);
    const length=Math.hypot(...w), points=[a], parts=[[a]];
    for(let i=1;i<=n;i++){
      const t=angle*i/n;
      const [x,y,z]=u.map((q,j)=>q*Math.cos(t)+w[j]*Math.sin(t)/length);
      const p=i===n?b:{lon:Math.atan2(y,x)/rad,lat:Math.atan2(z,Math.hypot(x,y))/rad};
      const prev=points.at(-1),delta=p.lon-prev.lon;
      if(Math.abs(delta)>180){
        const edge=delta<0?180:-180;
        const lat=prev.lat+(p.lat-prev.lat)*(edge-prev.lon)/(delta+2*edge);
        parts.at(-1).push({lon:edge,lat});
        parts.push([{lon:-edge,lat}]);
      }
      parts.at(-1).push(p);points.push(p);
    }
    return {km:Math.round(km),seconds:Math.round(clamp(30+Math.sqrt(Math.max(100,km))*.85,35,130)),points,parts};
  }
  function advance(t,dt,speed,seconds,q){
    const end=[.25,.5,.75,1][q];
    if(end===undefined||![1,2,5,10].includes(speed)||!(seconds>0))throw Error('État de vol invalide');
    const progress=Math.min(end,t+Math.max(0,dt)*speed/seconds);
    return {progress,phase:progress<end?'flight':q===3?'arrival':'exercise'};
  }
  const api={route,distance,advance};
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else (root.ERM=root.ERM||{}).WorldFlight=api;
})(globalThis);
