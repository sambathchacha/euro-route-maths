import {createUrban} from "./index.mjs";
import {cities,zones} from "./plan.mjs";
import {lotConfig} from "./provider.mjs";
import {composeArrival,arrivalKind} from "../arrivals/templates.mjs";

// Coordinates in the physical Stockholm → Oslo spec, before createLayout mirrors it.
// Keep all interchanges, the middle of E18 and the rest area. Finish the last
// auxiliary tapers before the local 40 km/h connector.
// V7.5 : L = textes d'un trajet européen (biomes/route.mjs labels) ; absent = Stockholm–Oslo d'origine.
export function cityRoute(spec,L=null) {
  return {...spec,segments:[
    {from:0,type:"1x1",label:L?L.from:"Gamla stan"},
    {...spec.segments[0],from:130},
    {...spec.segments[1],from:212},
    ...spec.segments.slice(2,-1),
    {from:1410,type:"1x1",label:L?L.to:"Oslo sentrum"}
  ],aux:spec.aux.map(a=>a.from===1355?{...a,to:1394,taper:30}:a),
  signs:[...spec.signs.filter(a=>a.s!==1450),
    {s:82,dir:-1,text:L?L.from:"Gamla stan",sub:L?L.road:"E4",kind:"exit"},
    {s:1418,dir:1,text:L?L.to:"Sentrum",sub:L?L.road:"E18",kind:"exit"}]};
}

/* V7.5 : ville d'arrivée ou de départ au format de plan.mjs, depuis biomes/route.mjs (from / to). Port ou fleuve :
 * quai côté gauche ; repère (stèle, drapeaux) au même endroit qu'à Oslo. */
export function urbanCity(c) {
  if (!c.identity && c.urban && cities[c.urban]) return c.urban==="oslo"?{...cities.oslo,core:["C2","R2","C3"]}:cities[c.urban];
  return {identity:c.identity,name:c.local,style:c.style,flag:c.flag,water:c.water?-1:0,quay:c.water?[20,96]:[0,0],landmark:[2,18,-1],
    colors:c.colors,core:c.core,floors:c.floors,paving:c.paving};
}

export function cityOptions(journey,route,biomes=null) {
 const reverse=journey.from==="oslo"&&journey.to==="stockholm";
 const ends=biomes&&biomes.labels?[urbanCity(biomes.from),urbanCity(biomes.to)]:[cities.stockholm,{...cities.oslo,core:["C2","R2","C3"]}];
 if(reverse&&!(biomes&&biomes.labels))ends.reverse();
 // V7.4.1 : fronts bâtis plus continus au centre et en résidentiel (moins de vides entre les immeubles).
 const bands=zones.map(z=>({...z,
   setback:z.setback+(z.id==="Z4"?3:z.id==="Z3"?0.5:4),
   width:z.id==="Z4"?19:z.id==="Z3"?18:Math.min(z.width,16)}));
 const exclusions=[[812,884],[356,402],[1088,1154]];
 if(journey.pump!=null)exclusions.push([journey.pump-54,journey.pump+54,biomes?.corridor?.side(journey.pump)??1]);
 ends.forEach((city,i)=>{
   const slot=city.identity?.reserved[0];
   if(slot)exclusions.push(i?[1500-slot.end,1500-slot.start,-slot.side]:[slot.start,slot.end,slot.side]);
 });
 return {ends,bands,layout:route.layout,exclusions,streets:[30,90],
   reserve:route.reserve,plazas:true,
   adjust(l){
     const dist=Math.min(l.s,1500-l.s);
     if(l.zone==="Z3"&&dist===130&&l.d===1){
       l.type="R3"; l.depth=14; l.floors=2; l.external=true;
     }
     if(l.type==="M2")l.type="C2"; // no decorative fuel stations
     return l;
   }};
}

/* V7.7 : composition de l'arrivée (arrivals/templates.mjs) pour la ville d'arrivée du plan ; les bâtiments deviennent des
 * lots de la bibliothèque V7.4 (même conversion que les lots du plan, ci-dessous). */
export function arrivalScene(journey,biomes,provider=null){
 return city=>{
  const to=biomes?.to||{id:journey.to,name:city.name,region:"scandinavia",water:!!city.water};
  // V7.7 : sens de circulation à l'arrivée (corridor V7.6 : -1 à gauche au Royaume-Uni et en Irlande).
  const drive=(biomes?.corridor?.side?.(1500)??1)<0?"left":"right";
  const cfg={...to,drive,name:city.name,colors:city.colors||to.colors,core:city.core||to.core,floors:city.floors||to.floors,paving:city.paving??to.paving};
  const scene=composeArrival(cfg,arrivalKind(to.id,cfg));
  scene.lots=scene.blocks.map(b=>{
   const lot={id:city.name+"-arr-"+b.k,city:city.name,style:city.style,zone:"Z4",type:b.type,a:b.a,u:b.u,turn:b.turn,
    variant:b.variant,color:b.color,floors:b.floors,height:b.height,width:b.width,depth:b.depth,facade:b.facade};
   if(provider){
    const c=lotConfig(lot);
    if(c){lot.type=c.template;lot.height=provider.externalHeight(lot)??c.height;lot.floors=c.params.floors??1}
   }
   return lot;
  });
  return scene;
 };
}

export function mountCity(parent,journey,route,sample,provider,props,biomes=null){
 const city=createUrban({...cityOptions(journey,route,biomes),parent,sample,arrival:arrivalScene(journey,biomes,provider),
    near:{low:48,high:80,ultra:140}[provider.library.profile],profile:provider.library.profile,buildings:provider.buildSector,props,
    // V7.4.1 : pavés sur le parvis (et les trottoirs du centre en Ultra), dalles de béton ailleurs ;
    // teinte par ville (cities.*.paving). Un seul matériau de trottoir en High, aucun en Low (sol d’origine) pour tenir les appels.
    pavement:provider.library.ground&&provider.library.profile!=="low"?(zone=>{
      const stones=zone==="plaza"||(zone==="Z4"&&provider.library.profile==="ultra");
      return provider.library.ground(stones?"PavingStones150":"Concrete034",stones?"#d6d2ca":"#ffffff");
    }):undefined});
 for(const lot of [...city.plan.plots,...city.plan.plazas.flatMap(p=>p.blocks)]){
   if(lot.turn!=null)lot.width=15.9;
   // Casa H3 requires at least 14 m. A narrow, undistorted H2 fits the canal corner.
   if(lot.type==="H3"&&lot.width<14)lot.type="H2";
   const cfg=lotConfig(lot);
   if(!cfg)continue;
   lot.type=cfg.template;
   lot.height=provider.externalHeight(lot)??cfg.height;
   lot.floors=cfg.params.floors??1;
 }
 return city;
}
