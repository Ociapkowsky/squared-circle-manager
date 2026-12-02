function PCOL(a,v){return typeof v==='string'&&v.charAt(0)==='#'?v:a[(v||0)%a.length]}
function PCOL2(l){return typeof l.o2==='string'&&l.o2.charAt(0)==='#'?l.o2:OUTC[(l.o2==null?((typeof l.outC==='number'?l.outC:0)+3):l.o2)%OUTC.length]}
/* ---- belt creator: colour swatches for plates + free colour wheel for strap, accent and plate (and prize plates) ---- */
(function(){
const HEX=/^#[0-9a-f]{6}$/i;
const mixK=(h,f)=>{const n=parseInt(h.slice(1),16),c=x=>Math.round(x*f).toString(16).padStart(2,'0');return '#'+c(n>>16&255)+c(n>>8&255)+c(n&255)};
try{Object.setPrototypeOf(PLATE,new Proxy({},{get(_,k){return typeof k==='string'&&HEX.test(k)?[k.toLowerCase(),mixK(k,.45)]:undefined}}))}catch(e){}
try{const st=document.createElement('style');st.textContent='.wheel{position:relative;display:inline-block;width:30px;height:30px;border-radius:50%;background:conic-gradient(#f00,#ff0,#0f0,#0ff,#00f,#f0f,#f00);border:2px solid var(--line,#555);overflow:hidden;cursor:pointer;vertical-align:middle}.wheel:hover{border-color:var(--gold,#f2c94c)}.wheel input{position:absolute;left:-8px;top:-8px;width:44px;height:44px;opacity:0;cursor:pointer;padding:0;border:0}';document.head.appendChild(st)}catch(e){}
const reEsc=s=>s.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
const wheel=(chg,k,cur,title)=>'<label class="wheel" title="'+esc(title)+'"><input type="color" data-chg="'+chg+'" data-k="'+k+'" value="'+(HEX.test(cur||'')?cur.toLowerCase():'#cccccc')+'" aria-label="'+esc(title)+'"></label>';
const wTitle=()=>lang==='pl'?'Dowolny kolor':'Any colour';
function plateRow(h,d,act,chg){
 const lbl=t('t.plate'),re=new RegExp('(<div class="px">'+reEsc(lbl)+'</div><div class="sw">)((?:<button class="txt[^>]*data-k="plate"[^>]*>[^<]*</button>)+)(</div>)');
 return h.replace(re,(m,a,mid,z)=>{
  const keys=Object.keys(PLATE).filter(k=>!HEX.test(k));
  let s=keys.map(k=>'<button class="sq'+(d.plate===k?' on':'')+'" style="background:linear-gradient(135deg,'+PLATE[k][0]+','+PLATE[k][1]+')" data-act="'+act+'" data-k="plate" data-v="'+k+'" title="'+esc(t('pl.'+k))+'" aria-label="'+esc(t('pl.'+k))+'"></button>').join('');
  if(HEX.test(d.plate||''))s+='<button class="sq on" style="background:linear-gradient(135deg,'+PLATE[d.plate][0]+','+PLATE[d.plate][1]+')" data-act="'+act+'" data-k="plate" data-v="'+d.plate+'" title="'+d.plate+'" aria-label="'+d.plate+'"></button>';
  return a+s+wheel(chg,'plate',d.plate,wTitle())+z});
}
function strapWheel(h,d,k,lbl,chg){
 const re=new RegExp('(<div class="px">'+reEsc(lbl)+'</div><div class="sw">(?:<button class="sq[^>]*data-k="'+k+'"[^>]*></button>)+)(</div>)');
 return h.replace(re,(m,a,z)=>a+wheel(chg,k,d[k],wTitle())+z);
}
if(typeof tdCreator==='function'){const _o=tdCreator;tdCreator=function(){let h=_o.apply(this,arguments);try{if(typeof h!=='string')return h;const d=tdraft();h=plateRow(h,d,'tdset','tdcolor');h=strapWheel(h,d,'strap',t('t.strap'),'tdcolor');h=strapWheel(h,d,'strap2',t('t.o.strap2'),'tdcolor')}catch(e){}return h}}
if(typeof vPrizes==='function'){const _p=vPrizes;vPrizes=function(){let h=_p.apply(this,arguments);try{if(typeof h!=='string')return h;h=plateRow(h,pzd(),'pzset','pzcolor')}catch(e){}return h}}

/* ---- avatar colours: palette index OR any hex colour ---- */
const AVK=[['skin','av.skin',SKIN],['hairC','av.hairc',HAIRC],['beardC','av.beardc',HAIRC],['outC','av.outc',OUTC],['o2','av.o2',OUTC],['maskC','av.maskc',OUTC]];
function avWheels(h,l){
 AVK.forEach(([k,lb,pal])=>{
  const re=new RegExp('(<div class="px">'+reEsc(t(lb))+'</div><div class="sw">)((?:<button[^>]*data-k="'+k+'"[^>]*></button>)+)(</div>)');
  h=h.replace(re,(m,a,mid,z)=>{const mm=mid.match(/data-act="(\w+)" data-id="([^"]*)"/);if(!mm)return m;
   const cur=l?l[k]:null,isHex=typeof cur==='string'&&HEX.test(cur);
   const extra=isHex?'<button style="background:'+cur+'" class="on" data-act="'+mm[1]+'" data-id="'+mm[2]+'" data-k="'+k+'" data-v="'+cur+'" aria-label="'+cur+'" title="'+cur+'"></button>':'';
   const base=isHex?cur:(k==='o2'&&cur==null?PCOL2(l||{}):PCOL(pal,cur==null&&k==='beardC'&&l?l.hairC:cur));
   return a+mid+extra+'<label class="wheel" title="'+esc(wTitle())+'"><input type="color" data-chg="lookcolor" data-act="'+mm[1]+'" data-id="'+mm[2]+'" data-k="'+k+'" value="'+(HEX.test(base||'')?base.toLowerCase():'#cccccc')+'" aria-label="'+esc(wTitle())+'"></label>'+z});
 });
 return h}
if(typeof avEditor==='function'){const _ae=avEditor;avEditor=function(id){let h=_ae.apply(this,arguments);try{if(typeof h==='string')h=avWheels(h,W(id).look)}catch(e){}return h}}
if(typeof meEditor==='function'){const _me=meEditor;meEditor=function(){let h=_me.apply(this,arguments);try{if(typeof h==='string')h=avWheels(h,START_ME.look)}catch(e){}return h}}
Object.assign(CHG,{
 lookcolor(e){if(HEX.test(e.value)&&typeof ACT[e.dataset.act]==='function')ACT[e.dataset.act]({dataset:{id:e.dataset.id,k:e.dataset.k,v:e.value.toLowerCase()}})},
 tdcolor(e){const d=tdraft();if(HEX.test(e.value)){d[e.dataset.k]=e.value.toLowerCase();render()}},
 pzcolor(e){if(HEX.test(e.value)){pzd()[e.dataset.k]=e.value.toLowerCase();render()}}
});
})();
