'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const {loadGame} = require('./helpers/load-game');
const {ERM:{Fuel,Data,Math:Generator}} = loadGame();
const close = (x,y) => assert(Math.abs(x-y)<1e-8, x+' ≠ '+y);

test('Coût croissant selon la distance et le véhicule',()=>{
  close(Fuel.cost(220,'citadine'),91.02);
  assert(Fuel.cost(60,'bus')>Fuel.cost(60,'citadine'));
  assert(Fuel.cost(60,'porsche')<Fuel.cost(60,'citadine'));
  for(const {id} of Data.VEHICLES) {
    for(const km of [1,100,300,650]) assert(Fuel.cost(km,id)<Fuel.cost(km+1,id));
  }
});

test('Tous les trajets et véhicules : pas de panne, pas de kilomètres gratuits, même après un saut',()=>{
  for(const map of [Data.MAPS.france,Data.MAPS.europe])for(const {km} of map.routes)
    for(const {id} of Data.VEHICLES) for(const initial of [15,23,54,100]) {
      const state={fuel:initial,leg:{q:0}};
      let added=0;
      for(;state.leg.q<4;state.leg.q++){
        let plan=Fuel.plan(state,state.leg,km,id,4);
        plan.commit(plan.target);
        if(plan.stop) {
          assert.equal(state.fuel,15);
          const resumed=Fuel.plan(state,state.leg,km,id,4);
          assert(resumed.stop);
          assert.equal(resumed.position,resumed.target);
          state.leg.motion.waiting=false;
          state.fuel=50;
          added+=35;
          plan=Fuel.plan(state,state.leg,km,id,4);
          assert(!plan.stop);
          plan.commit(plan.target);
        }
        assert(state.fuel>=15);
      }
      close(initial+added-state.fuel,Fuel.cost(km,id));
    }
});

test('Rechargement en marche, même débit et aucun double débit à la halte',()=>{
  for (const fuel of [21,100]) {
    const state={fuel,leg:{q:0}};
    const first=Fuel.plan(state,state.leg,220,'citadine',4);
    first.commit(first.target/2);
    close(state.fuel,first.sample(first.target/2).fuel);
    const copy=JSON.parse(JSON.stringify(state));
    const resumed=Fuel.plan(copy,copy.leg,220,'citadine',4);
    resumed.commit(resumed.target);
    resumed.commit(resumed.target);
    first.commit(first.target);
    close(copy.fuel,state.fuel);
    assert.deepEqual(copy.leg,state.leg);
  }
});

test('Petits trajets successifs : plusieurs voyages sans arrêt et service obligatoire à la réserve',()=>{
  const state={fuel:100};
  const stops=[];
  for(let i=0;i<8;i++){
    state.leg={q:0};
    for(;state.leg.q<4;state.leg.q++){
      let m=Fuel.plan(state,state.leg,10,'citadine',4);
      m.commit(m.target);
      if(m.stop){
        stops.push(i);state.fuel=100;state.leg.motion.waiting=false;
        m=Fuel.plan(state,state.leg,10,'citadine',4);m.commit(m.target);
      }
    }
  }
  assert.deepEqual(stops,[2,5]);
});

test('Pompe de Claude : quantités réalisables et échelle cohérente au palier courant',()=>{
  for(let i=0;i<50;i++){
    const q=Generator.question('station','complements',i,'car',{refill:true});
    close(100*q.known/q.capacity,15);
    assert.equal(q.known+q.answer,q.target);
    assert.equal(q.answer%q.unit,0);
    assert(q.target<=q.capacity);
    assert.equal(q.hint.known,q.known);
  }
});

test('Anciennes sauvegardes et valeurs corrompues : migration sans perte',()=>{
  for(const [fuel,expected] of [[undefined,100],[123,100],[-7,15],['abc',100],[23.25,23.25]]){
    const storage={'euroRouteMaths.v1':JSON.stringify({version:4,stars:45,fuel})};
    const s=loadGame({storage}).ERM.App.state();
    assert.equal(s.fuel,expected);
    assert.equal(s.stars,45);
  }
});

test('Passerelle station : litres signés, capacité, isolation et rejeu', () => {
  for (const capacity of [20, 50, 100]) {
    const s = {fuel: 50};
    const levels = [];
    const receive = Fuel.receiver(() => s, () => false, value => levels.push(value));
    const ev = {seq:1, capacity, before:3, after:10, litres:7, added:7, consumed:0, creative:false};
    receive({...ev, creative:true});
    receive({...ev, capacity:0});
    receive({...ev, after:9});
    receive(ev);
    receive(ev);
    receive({...ev, seq:2, before:10, after:3, litres:-7, added:0, consumed:7});
    receive(ev);
    assert.deepEqual(levels, [50 + 700/capacity, 50]);
  }
});

test('Sauvegarde V4 pré-V5 : m facultatif, résultats et garage inchangés à la reprise', () => {
  const key = 'euroRouteMaths.v1';
  const base = loadGame().ERM.App.state();
  Object.assign(base, {stars:85, vehicle:'bus', fuel:37.5});
  const old = base.skills.tracks.add.stat[0];
  Object.assign(old, {n:4,f:3,h:1,e:2});
  assert.equal(old.m, undefined);
  const restore = state => loadGame({storage:{[key]:JSON.stringify(state)}}).ERM;
  const game = restore(base);
  const state = game.App.state();
  assert.equal(game.App.skillsStatus(), 'ok');
  assert.deepEqual([state.stars,state.vehicle,state.fuel],[85,'bus',37.5]);
  game.Progress.recordMain(state.skills, 'add', 'H', {manip:true, errors:0});
  const back = restore(state);
  const stat = back.App.skills().tracks.add.stat[0];
  assert.deepEqual([stat.n,stat.f,stat.h,stat.e,stat.m],[5,3,2,2,1]);
  assert.equal(back.App.skillsStatus(), 'ok');
});
