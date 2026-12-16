/* The atlas owns only the view and a proposed destination. App owns the trip. */
(() => {
  const tiles = new URL('../assets/maps/', document.currentScript.src);
  function navigation(svg, h) {
    const view = svg.viewBox.baseVal;
    const initial = [view.x,view.y,view.width,view.height];
    const extent = svg.querySelector(".terrain");
    const bounds=[0,0,extent.width.baseVal.value,extent.height.baseVal.value];
    const pointers = new Map();
    const tools = document.getElementById('atlas-tools');
    let dragged = false, previous;
    const clamp=(v,lo,hi)=>Math.max(lo,Math.min(hi,v));
    function set(x,y,w,h){
      const [left,top,width,height]=bounds;
      view.width=w; view.height=h;
      view.x=clamp(x,left-.06*width,left+1.06*width-w);
      view.y=clamp(y,top-.06*height,top+1.06*height-h);
    }
    function zoom(factor, point){
      const ratio=clamp(view.width/factor,initial[2]/5,bounds[2])/view.width;
      const p=point ? new DOMPoint(point.x,point.y).matrixTransform(svg.getScreenCTM().inverse()) :
        {x:view.x+view.width/2,y:view.y+view.height/2};
      set(p.x+(view.x-p.x)*ratio,p.y+(view.y-p.y)*ratio,view.width*ratio,view.height*ratio);
    }
    const button=(text,label,onclick)=>h('button',{type:'button',text,title:label,'aria-label':label,onclick});
    tools.replaceChildren(button('+','Agrandir',()=>zoom(1.45)),button('−','Réduire',()=>zoom(1/1.45)),button('⤢','Recentrer',()=>set(...initial)));
    svg.addEventListener('wheel',e=>{
      e.preventDefault();zoom(Math.exp(clamp(-e.deltaY*.002,-.5,.5)),e);
    },{passive:false});
    function gesture(){
      const [a,b=a]=pointers.values();
      return a && {x:(a.x+b.x)/2,y:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y)};
    }
    svg.addEventListener('pointerdown',e=>{
      if(e.button!==0)return;
      if(!pointers.size)dragged=false;
      pointers.set(e.pointerId,e);previous=gesture();
      if(pointers.size>1)dragged=true;
      e.target.setPointerCapture(e.pointerId);
    });
    svg.addEventListener('pointermove',e=>{
      if(!pointers.has(e.pointerId))return;
      pointers.set(e.pointerId,e);
      const cur=gesture(),dx=cur.x-previous.x,dy=cur.y-previous.y;
      if(!dragged && Math.hypot(dx,dy)<6)return;
      dragged=true;
      const k=svg.getScreenCTM().a;
      set(view.x-dx/k,view.y-dy/k,view.width,view.height);
      if(previous.d && cur.d)zoom(cur.d/previous.d,cur);
      previous=cur;
    });
    for(const event of ['pointerup','pointercancel','lostpointercapture'])svg.addEventListener(event,e=>{
      pointers.delete(e.pointerId);previous=gesture();
    });
    svg.addEventListener('click',e=>{
      if(dragged && e.detail){e.stopImmediatePropagation();e.preventDefault();}
    },true);
    svg.addEventListener('focusin',e=>{
      if(!e.target.matches(':focus-visible') || view.width >= bounds[2]-1)return;
      const dot=e.target.querySelector('circle');
      if(dot)set(dot.cx.baseVal.value-view.width/2,dot.cy.baseVal.value-view.height/2,view.width,view.height);
    });
  }

  function mount({h,map,panel,options,origin,resume,fuel,transport,distText,routeName,pickStart,chooseDestination,startLeg}){
    const svg=map.querySelector('svg.map');
    navigation(svg,h);
    const select=h('select',{'aria-label':origin?'Destination':'Point de départ',class:'atlas-select'});
    if(!origin)options.sort((a,b)=>a.city.name.localeCompare(b.city.name,'fr'));
    for(const {city} of options)select.append(h('option',{value:city.id,text:city.name}));
    const facts=h('div',{class:'atlas-facts','aria-live':'polite'});
    const caption=h('label',{class:'atlas-label'},origin?'Depuis '+origin.name:'Point de départ',select);
    const launch=panel.querySelector('#btn-continue')||h('button',{type:'button',onclick:()=>origin?chooseDestination(select.value):pickStart(select.value)});
    launch.classList.add('atlas-go');
    launch.textContent=resume?'Continuer le trajet':!origin?'Choisir ce départ':transport==='car'?'Prendre la route':transport==='walk'?'Partir à pied':'Partir à vélo';
    if(resume)select.disabled=true;
    const list=panel.querySelector('.dest-list');
    const actions=h('div',{class:'atlas-actions'});
    for(const btn of panel.querySelectorAll('.album-btn,.change-start')){
      btn.title=btn.textContent;
      btn.textContent=btn.id==='btn-album'?'Album '+(btn.textContent.match(/\(\d+\)/)?.[0] || ''):'Changer de départ';
      actions.append(btn);
    }
    const legend=h('div',{class:'atlas-key'},h('span',{text:'● Accessible'}),h('span',{text:'✓ Visitée'}));
    if(svg.querySelector('.locked'))legend.append(h('span',{text:'▣ Bloquée'}));
    const trip=h('section',{class:'atlas-trip'},caption,facts,launch);
    panel.prepend(trip);
    if(list)list.prepend(h('strong',{text:'Départs directs'}));
    panel.append(legend,actions);
    const preview=id=>{
      const choice=options.find(o=>o.city.id===id);
      if(!choice)return;
      const {city,route}=choice;
      select.value=id;
      facts.replaceChildren(h('span',{text:city.country==='Alsace'?'France':city.country}));
      if(route)facts.append(h('strong',{text:distText(route.km),title:routeName(route)}));
      if(fuel!==null) facts.append(h('span',{class:'atlas-fuel'+(fuel<25?' low':''),text:'⛽ '+fuel+' %','aria-label':'Carburant '+fuel+' %'}));
      svg.querySelectorAll('.town,.route-lit').forEach(el=>el.classList.toggle('picked',(el.dataset.id||el.dataset.target)===id));
      list?.querySelectorAll('button').forEach(b=>b.classList.toggle('picked',b.dataset.city===id));
    };
    select.onchange=()=>preview(select.value);
    for(const btn of list?.querySelectorAll('button')||[]){
      btn.onfocus=()=>preview(btn.dataset.city);
      btn.onmouseenter=()=>preview(btn.dataset.city);
    }
    for(const label of svg.querySelectorAll('.reachable .city-label')){
      label.addEventListener('click',()=>svg.querySelector('.city-btn[data-city="'+label.dataset.city+'"]').dispatchEvent(new MouseEvent('click')));
    }
    preview(select.value);
    return preview;
  }
  window.ERM.Atlas={mount,background:id=>navigator.onLine===false ? 'data:image/svg+xml,%3Csvg xmlns=%22http://www.w3.org/2000/svg%22/%3E' : new URL(id+'.webp',tiles).href};
})();
