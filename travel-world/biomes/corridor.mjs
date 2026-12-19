// Adaptation des secteurs de l'atlas aux contraintes physiques du monde V7.
export function corridor(data) {
  const {sectors}=data
  const at=s=>sectors[Math.max(0,Math.min(14,Math.floor(s/100)))]
  const first=sectors.findIndex(x=>x.mode!=='car')
  const last=sectors.findLastIndex(x=>x.mode!=='car')
  const start=first*100, end=(last+1)*100
  const sign=x=>x.side==='left'?-1:1
  const a=sign(sectors[0]), b=sign(sectors[14])
  const smooth=x=>x<=0?0:x>=1?1:x*x*(3-2*x)
  // Le changement de côté doit se terminer hors des séparateurs et des accès.
  // Garder le même tracé quel que soit le niveau du réservoir à la reprise.
  let lo=start+35, hi=end-35 // demi-longueur du raccord multivoie
  if(a!==b){
    for(const [centre,radius] of [[240,46],[615,46],[990,46],[1365,46],[383,22],[758,22],[1133,22]]){
      if(centre+radius<=lo||centre-radius>=hi)continue
      if(centre-lo>hi-centre)hi=centre-radius
      else lo=centre+radius
    }
    if(hi<=lo)throw new RangeError("Traversée trop courte pour changer de côté")
  }
  const direction=s=>a===b?a:a+(b-a)*smooth((s-lo)/(hi-lo))
  const side=s=>direction(s)<0?-1:1
  const country=s=>s<(first<0?750:(start+end)/2)?data.departure.code:data.arrival.code
  function altitude(s){
    const x=Math.max(0,Math.min(14,(s-50)/100)), i=Math.floor(x)
    const h=k=>sectors[k].elevation
    return (h(i)+(h(Math.min(i+1,14))-h(i))*smooth(x-i))*.009
  }
  return {at,side,direction,country,altitude,start,end,kind:(i,fallback)=>terrainKind(data,i,fallback),transfer:first<0?null:sectors[first].works[0]}
}

export function regionalRoad(spec,path){
  const segments=[]
  // Préserver les carrefours urbains et le gabarit fixe des portails (812–884).
  for(const s of [0,135,210,300,400,500,600,700,765,930,1000,1100,1200,1290,1365]){
    const type=s===0||s===1365||s===765?'1x1':path.at(s).road??'1x1'
    if(segments.at(-1)?.type!==type)segments.push({from:s,type})
  }
  // Le modèle de bretelles existant est à droite. Sur un autre profil,
  // conserver l'accès direct au site sans voie auxiliaire fictive.
  const usable=s=>path.at(s).side==='right'&&path.at(s).road==='2x2'
  const rest=usable(350)&&usable(450)
  const exit=usable(1250)&&usable(1350)&&path.at(1250).works.some(w=>w.type==='interchange')
  const keep=s=>s<750?rest:exit
  const accesses=[383,758,1133].filter(s=>s!==383||!rest)
    .map(s=>({from:s-14,to:s+14,side:path.side(s),kind:'stop'}))
  if(exit)segments.at(-1).from=1430
  return {...spec,segments,accesses,taper:70,
    ramps:spec.ramps.filter(r=>keep(r.gore)),
    aux:spec.aux.filter(r=>keep(r.from)).map(r=>r.from===1355?{...r,to:1394,taper:30}:r),
    crossings:exit?spec.crossings:[],pads:rest?spec.pads:[],
    signs:spec.signs.filter(g=>g.kind==='rest'?rest:g.kind==='exit'&&[1190,1450].includes(g.s)?exit:true)}
}

// Les types existants pilotent champs, eau et lisières. Ne modifier que le
// plan visuel éphémère, jamais le catalogue, les codes pays ni les distances.
export function terrainKind(data,i,fallback){
  if(i<3||i>11)return fallback
  const sector=data.sectors[i]
  if(sector.mode==='ferry')return 'coast'
  if(sector.mode==='rail')return 'plain'
  if((data.water.lake||data.water.coast)&&[5,6].includes(i))return 'coast'
  if(data.water.river&&sector.works.some(w=>w.type==='bridge'))return 'coast'
  if(fallback==='village')return fallback
  if(sector.biome==='alpine')return 'mountain'
  if(sector.biome==='steppe')return 'plain'
  if(sector.biome==='mediterranean'&&i%3===0)return 'vines'
  if(sector.biome==='scandinavia')return 'forest'
  return fallback
}
