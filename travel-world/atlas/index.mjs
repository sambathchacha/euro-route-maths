import maps from './network.json' with {type:'json'}
import {describe,regions} from './cities.mjs'
import {corridors,transfers,lakes,coasts,rivers,bridgeSector,tunnelSector} from './corridors.mjs'

const codes={N:'scandinavia',T:'temperate',C:'central',M:'mediterranean',A:'alpine',S:'steppe',O:'atlantic'}
const lanes={'1':'1x1','2':'2x2','3':'2x3','+':'2+1','.':null}
const driving=code=>['GB','IE'].includes(code)?'left':'right'

export function city(map,id){
  const source=maps[map]?.cities?.find(c=>c.id===id)
  return source?describe(source):null
}

export function route({map,from,to}){
  const m=maps[map]
  const r=m?.routes?.find(({a,b})=>(a===from&&b===to)||(a===to&&b===from))
  if(!r)return null
  const key=r.a+'/'+r.b
  const c=corridors[key]
  const start=city(map,r.a), end=city(map,r.b)
  const local=m.travel==='local'
  const transfer=transfers[key]
  const sectors=Array.from({length:15},(_,i)=>{
    const crossing=transfer && i>=transfer[0] && i<=transfer[1]
    const mode=local?'local':crossing?(r.ferry?'ferry':'rail'):'car'
    const side=mode==='car'?driving(transfer && i>transfer[1]?end.code:start.code):null
    const biome=i<2?start.region:i>12?end.region:codes[c.regions[Math.floor((i-2)*c.regions.length/11)]]
    const [vegetation,agriculture]=regions[biome]
    const section=lanes[c.lanes[Math.floor(i/5)]]
    const road=mode!=='car'?null:i===0||i===14?'1x1':
      (i===1||i===13)&&section==='2x3'?'2x2':section
    const endpoint=i<7?start:end
    const elevation=crossing?0:Math.round(endpoint.elevation+(c.peak-endpoint.elevation)*
      (transfer? (i<transfer[0]?Math.min(i,transfer[0]-i)/Math.ceil(transfer[0]/2):
        Math.min(14-i,i-transfer[1])/Math.ceil((14-transfer[1])/2)) : Math.min(i,14-i)/7))
    const works=[]
    if(crossing) works.push({type:mode,name:r.ferry||r.tunnel,source:'game'})
    if(r.bridge && i===(r.a==='copenhague'?2:7)) works.push({type:'bridge',name:r.bridge,source:'game'})
    if(!crossing && !r.bridge && c.works.includes('p') && i===(bridgeSector[key]??5))
      works.push({type:'bridge',source:'estimate'})
    if(!crossing && c.works.includes('t') && i===(tunnelSector[key]??8))
      works.push({type:'tunnel',source:'estimate'})
    if((i===2||i===12)&&road?.startsWith('2x')&&r.km>30)
      works.push({type:'interchange',source:'estimate'})
    return {biome,vegetation,agriculture,elevation,mode,side,road,works}
  })
  if(from!==r.a){
    sectors.reverse()
    for(const s of sectors)if(s.road==='2+1')s.road='1+2'
  }
  return {map,from,to,km:r.km,source:structuredClone(r),estimated:true,
    departure:from===r.a?start:end,arrival:from===r.a?end:start,
    landscape:c.landscape,water:{river:rivers[key]??null,lake:lakes[key]??null,coast:coasts.has(key)||!!transfer},
    sectors,parts:sectors.map(s=>s.biome),blend:60}
}
