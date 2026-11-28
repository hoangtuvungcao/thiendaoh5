import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';
import test from 'node:test';

const source=readFileSync(new URL('../src/game/windows/NpcDialogAndSmithWindow.js',import.meta.url),'utf8');
const net=readFileSync(new URL('../src/game/network/net.js',import.meta.url),'utf8');
function method(marker) {
  const start=source.indexOf(marker);assert.notEqual(start,-1);
  const open=source.indexOf('{',start);let depth=0;
  for(let i=open;i<source.length;i++){if(source[i]==='{')depth++;if(source[i]==='}'&&--depth===0)return source.slice(start,i+1);}
  assert.fail('unterminated native smith method');
}
function native(hq=false,special=false) {
  const character={};const sends=[];const waits=[];
  const context={M:character,T:character,Ee:()=>special,F:(kind,data)=>sends.push({kind,data}),
    wr:(key,value)=>`${key}:${value}`,b:(_slot,value)=>value,g:{wp_thaiHu_3:{slot:'weapon'}}};
  const pending=net.match(/Df = ([\s\S]+?), Of =/);assert.ok(pending);
  vm.runInNewContext(`globalThis.Ln=${pending[1]};globalThis.roll=function ${method('reforge(e2)')};globalThis.pick=function ${method('pickRf(e2, t2)')};`,context);
  const item={id:'wp_thaiHu_3',uid:'gear',aff:[['patk',30],['maxHp',100]]};
  const run=(send,options)=>{waits.push(options);send();};
  const model={cur:{item},picking:{on:false,run},busy:{on:false,run},c:{st:{hq},npc:'luuThietThu'},actionKey:uid=>`reforge:${uid}`};
  return {context,character,sends,waits,item,model};
}

test('native reforge waits for the matching me.rfPend then takes its server proposal',()=>{
  const f=native(true);f.context.roll.call(f.model,0);
  assert.equal(f.sends[0].kind,'reforge');assert.equal(f.sends[0].data.npc,'luuThietThu');
  assert.equal(f.sends[0].data.uid,'gear');assert.equal(f.sends[0].data.line,0);assert.equal(f.sends[0].data.hq,true);
  assert.equal(f.waits[0].until(),false);f.character.rfPend={uid:'other',line:0,aff:['patk',14]};assert.equal(f.waits[0].until(),false);
  f.character.rfPend={uid:'gear',at:7,line:0,aff:['patk',16]};assert.equal(f.waits[0].until(),true);
  f.context.pick.call(f.model,f.item,true);assert.equal(f.sends[1].kind,'reforgePick');
  assert.equal(f.sends[1].data.take,true);assert.equal(f.sends[1].data.at,7);assert.equal(f.sends[1].data.aff,undefined);
  assert.equal(f.waits[1].until(),false);f.character.rfPend=null;assert.equal(f.waits[1].until(),true);
});
test('native keep sends false, and special reforge never requests the ordinary HQ catalyst',()=>{
  const f=native(true,true);f.context.roll.call(f.model,1);assert.equal(f.sends[0].data.hq,undefined);
  f.character.rfPend={uid:'gear',at:8,line:1,aff:['maxHp',90]};f.context.pick.call(f.model,f.item,false);
  assert.equal(f.sends[1].data.take,false);assert.equal(f.sends[1].data.at,8);assert.equal(f.model.taking,null);
});
test('native reforge ignores a missing line and refuses to pick another item pending result',()=>{
  const f=native();f.context.roll.call(f.model,99);assert.equal(f.sends.length,0);
  f.character.rfPend={uid:'other',line:0,aff:['patk',14]};f.context.pick.call(f.model,f.item,true);assert.equal(f.sends.length,0);
});
