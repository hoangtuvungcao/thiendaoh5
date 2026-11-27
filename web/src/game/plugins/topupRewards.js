// Thiên Kiếp Lục — src/game/plugins/topupRewards.js
import {o as token,a as target} from '../network/api.js';
import {r as Column,n as Text,i as Panel} from '../ui/canvasFlexLayoutNode.js';
import {v as viewport} from '../core/i18nTranslator.js';
const listeners=new Set();
let offers=new Map(),identity='',pending=null,timer;
function publish(){for(const update of listeners)update();}
async function refresh(){
 const bearer=token.get()||'',key=(target.url||'')+'|'+bearer;
 if(identity!==key){identity=key;offers.clear();publish();}
 if(!bearer)return;
 if(pending)return;
 pending=(async()=>{
  try{
   const response=await fetch((target.url||'')+'/api/payments/sepay/offers',{cache:'no-store',credentials:'omit',redirect:'error',signal:AbortSignal.timeout(10e3),headers:{Authorization:'Bearer '+bearer}});
   if(!response.ok)throw Error('Offers unavailable');
   const data=await response.json();
   if(identity!==key)return;
   offers=new Map(data.method==='sepay'&&data.enabled!==false?data.packs.map(pack=>[pack.id,pack]):[]);publish();
  }catch{if(identity===key){offers.clear();publish();}}
 })();
 try{await pending;}finally{pending=null;}
}
export function mountTopupRewards(root,card,art,pack){
 const small=viewport.narrow,px=root.fs(small?'micro':'xs');
 const skin={r:4,fill:[[0,'#ed5d66'],[1,'#c82938']],border:[1,'#ef9b93'],drop:[[1,2,'rgba(100,35,40,0.18)']]};
 function badge(parent,lay,text){const panel=parent.add(new Panel(root,{dir:'row',align:'center',justify:'center',pad:[2,5],...lay},'kp-reward',skin));const label=panel.add(new Text(root,{},{px,weight:800,color:'#ffffff'},text));panel.shown=false;return {panel,label};}
 const first=badge(art,{abs:{x:4,y:4}},'Lần đầu');
 const rate=badge(art,{abs:{r:4,y:4}},'');
 const line=card.add(new Column(root,{dir:'col',align:'center',gap:3,minH:Math.ceil(px/root.k*2+12)}));line.shown=false;
 const bonus=badge(line,{},'');
 const total=line.add(new Text(root,{},{px,weight:800,color:'#ce526f'},''));
 const fmt=n=>n.toLocaleString('vi-VN');
 const update=()=>{
  const offer=offers.get(pack.id),active=!!offer;
  first.panel.shown=active&&offer.first;
  rate.panel.shown=active;
  line.shown=active;
  if(!active)return;
  rate.label.text='x'+offer.multiplier;
  bonus.panel.shown=offer.bonusPhieu>0;
  bonus.label.text='+ '+fmt(offer.bonusPhieu)+' Kim Phiếu thưởng';
  total.text='Tổng nhận: '+fmt(offer.totalPhieu)+' Kim Phiếu';
 };
 listeners.add(update);update();refresh();
 if(!timer)timer=setInterval(refresh,5000);
 card.c.once('destroy',()=>{listeners.delete(update);if(!listeners.size){clearInterval(timer);timer=null;}});
}
