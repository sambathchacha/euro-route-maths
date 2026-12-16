'use strict';
const {chromium}=require('playwright');
const assert=require('node:assert/strict');
const {typeAnswer}=require('./helpers');
(async()=>{
 const b=await chromium.launch({executablePath:process.env.CHROMIUM,args:['--enable-unsafe-swiftshader']});
 try{
 for(const fallback of [false,true]){
 const p=await b.newPage({viewport:fallback?{width:768,height:1024}:{width:960,height:600},hasTouch:true,ignoreHTTPSErrors:!!process.env.PROXY_TEST});
 const errors=[];
 p.on('pageerror',e=>errors.push(e.message));
 if(fallback)await p.addInitScript(()=>{window.WebGL2RenderingContext=undefined});
 await p.goto(process.env.TEST_URL||'http://localhost:3000/');
 const start=()=>p.evaluate(()=>{
   const app=ERM.App;
   app.enterFree('europe');
   app.state().fuel=23;app.skills().focus='add';
   Object.assign(app.world(),{current:'strasbourg',leg:{from:'strasbourg',to:'zurich',q:0,game:'route'}});
   const track=ERM.TravelUI.track;
   ERM.TravelUI.track=(w,...rest)=>{window.observe=()=>w.snapshot();track(w,...rest)};
   app.startLeg();ERM.Travel.pause();
 });
 const state=()=>p.evaluate(()=>[+ERM.App.state().fuel.toFixed(3),ERM.App.state().stars,ERM.App.world().leg.q,ERM.App.skills().tracks.add.win.length]);
 const skip=()=>p.evaluate(()=>document.querySelector('#travel-skip').click());
 const press=label=>p.getByRole('button',{name:label,exact:true}).tap();
 const validate=()=>p.tap('.fuel-validate');
 await start();
 if(!fallback){
   assert(await p.isVisible('#fuel-warning'));
   await skip();
   await p.waitForSelector('.fuel-validate');
   assert(await p.evaluate(()=>observe().offset>6 && observe().state==='stopped'));
   if(process.env.SHOTS){
     await p.waitForTimeout(500);await p.screenshot({path:process.env.SHOTS+'/pump.jpg'});
     await p.addStyleTag({content:'#screen-game,#screen-drive::after{display:none!important}'});
     await p.screenshot({path:process.env.SHOTS+'/bay.jpg'});
     await p.evaluate(()=>document.querySelector('style:last-child')?.remove());
   }
 }
 await p.waitForSelector('.fuel-validate');
 assert.deepEqual(await state(),[15,0,0,0]);
 await press('Ajouter 5 litres');
 assert.equal(await p.textContent('#travel-percent'),'40 %');
 if(!fallback){
   await p.evaluate(()=>document.querySelector('#travel-canvas').dispatchEvent(new Event('webglcontextlost')));
   assert(await p.isVisible('#travel-tank'));
   assert.equal(await p.textContent('#travel-percent'),'40 %');
 }
 await validate();
 await skip();
 assert(await p.isVisible('.fuel-validate'));
 assert.deepEqual(await state(),[15,0,0,0]);
 await p.reload();
 await p.click('#btn-free'); await p.tap('.free-card[data-map="europe"]');
 await p.tap('#btn-continue');
 await p.waitForSelector('.fuel-validate');
 assert.equal(await p.textContent('#travel-percent'),'15 %');
 await press('Ajouter 5 litres');await press('Ajouter 1 litre');await press('Ajouter 1 litre');
 await p.evaluate(()=>{window.events=[];ERM.App.onRefuel(e=>events.push(e));const v=document.querySelector('.fuel-validate');v.click();v.click()});
 assert.deepEqual(await state(),[50,0,0,0]);
 assert.deepEqual(await p.evaluate(()=>events.map(e=>[e.litres,e.before,e.after,e.capacity])),[[7,3,10,20]]);
 if(!fallback){await p.waitForSelector('#travel-skip');await skip()}
 await p.waitForSelector('.keypad');
 assert.deepEqual(await state(),[35.245,0,0,0]);
 await typeAnswer(p,await p.evaluate(()=>ERM.App.current()));
 assert.deepEqual(await state(),[35.245,1,1,1]);
 assert.deepEqual(errors,[]);
 console.log(fallback?'Classique':'3D','réserve, pompe, erreur, reprise, double validation, exercice V4 OK');
 await p.close();
 }
 }finally{await b.close()}
})().catch(e=>{console.error(e);process.exitCode=1});
