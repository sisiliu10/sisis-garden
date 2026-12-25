/* ================= players' signals and the portal (CrazyGames tips, Sisi 5 Dec 2026) =================
   1. Where new players stop: each new player sends every step of the way once (opened, named, walked, planted...,
      3/10/30 minutes, came back the next day). Only the step, web or portal, phone or computer: no id, no name, nothing
      else. The server function `play` adds them up per day; the team reads the totals every day and fixes the step
      where most players stop. Players who started before this existed send nothing.
   2. The portal (window.__plat, src/solo.js): when play starts, when a panel is a break, a short ad at a natural break
      (after a round, before "Again"), a video for coins in the shop. Ads only when the portal switched them on. */
const FN_STEPS=['open','name','move','sow','harvest','deliver','plant','water','cottage','map','place','fish','coin','min3','min10','min30','d1','back','d7'];
const fnKey='garden-fn';
function fnRead(){try{const o=JSON.parse(localStorage.getItem(fnKey)||'null');if(o&&typeof o==='object'&&o.first)return o;}catch(e){}return null;}
function fnWrite(o){try{localStorage.setItem(fnKey,JSON.stringify(o));}catch(e){}}
const fnDay=t=>{const d=new Date(t||Date.now());return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
let fn=fnRead(),fnQ=[],fnT=0;
function fnSend(){fnT=0;const s=fnQ.splice(0);if(s.length&&window.__play)window.__play.ev(s);}
function fnStep(k){if(!fn||!FN_STEPS.includes(k)||fn.done[k])return;fn.done[k]=1;fnWrite(fn);fnQ.push(k);if(!fnT)fnT=setTimeout(fnSend,2500);}
addEventListener('pagehide',fnSend);
// at start: a brand-new player (no garden made yet) begins the record; a player coming back on another day counts as back
function fnStart(){
  if(!fn&&home&&!home.created){fn={first:Date.now(),day:fnDay(),done:{},act:0};fnWrite(fn);}
  if(!fn)return;
  fnStep('open');
  const days=Math.round((new Date(fnDay()+'T12:00')-new Date(fn.day+'T12:00'))/DAY);
  if(days===1)fnStep('d1');if(days>=1)fnStep('back');if(days>=7)fnStep('d7');
}
// what the player has done so far, looked at once a second (cheap, and needs no hooks all over the game)
setInterval(()=>{
  if(!started||document.hidden)return;
  if(fn&&fn.day===fnDay()&&!fn.done.min30){fn.act=(fn.act||0)+1;if(fn.act%15===0)fnWrite(fn);if(fn.act>=180)fnStep('min3');if(fn.act>=600)fnStep('min10');if(fn.act>=1800)fnStep('min30');}
  if(fn){
    if(home&&home.created)fnStep('name');
    if(av&&av.moving)fnStep('move');
    if(home&&home.projects&&home.projects.length)fnStep('plant');
    if(home&&home.projects&&home.projects.some(p=>p.last>0))fnStep('water');
    if(scene==='house'&&hroom!==4&&hroom!==2&&hroom!==5&&hroom!==7)fnStep('cottage');
    if(wmM.classList.contains('show'))fnStep('map');
    if(scene==='island'||scene==='thought'||(scene==='house'&&(hroom===2||hroom===4||hroom===5||hroom===7)))fnStep('place');
    try{if(wallet().n>0||wallet().v>0)fnStep('coin');}catch(e){}
    try{if(Object.values((myFish()||{}).c||{}).some(v=>v>0))fnStep('fish');}catch(e){}
  }
  plTick();
  portalTick();
},1000);

/* ---------- which places get used (Sisi, 10 Dec 2026: "keine neuen Orte mehr", three core places; what hardly anyone
   uses goes behind the map or out, and for that we need the numbers). Every player, new or not, sends each place once a
   day when they first spend 5 seconds there: only the place's name, web or portal, phone or computer. No id, no name.
   The `play` function counts players per place per day; admin.html and ?stats=1 show it. ---------- */
const PL_KEYS=['garden','visit','home','kitchen','arcade','booth','treehouse','forest','cafe','desk','island','thought','group','safari'];
function plWhere(){
  if(scene==='garden')return visiting&&visiting.id!==OWNER_ID?'visit':'garden';   // new players start in the keeper's garden: that counts as the garden
  if(scene==='island'||scene==='thought'||scene==='group')return scene;
  if(scene!=='house')return '';
  if(hroom===2)return typeof inBooth!=='undefined'&&inBooth?'booth':'arcade';
  if(hroom===0&&typeof deskSit!=='undefined'&&deskSit)return 'desk';
  return ['home','kitchen','arcade','treehouse','forest','cafe','','safari'][hroom]||'';
}
let plSt=null,plQ=[],plT=0,plAt='',plN=0;
function plRead(){if(plSt&&plSt.day===fnDay())return plSt;try{const o=JSON.parse(localStorage.getItem('garden-pl')||'null');if(o&&o.day===fnDay()&&o.done)return plSt=o;}catch(e){}return plSt={day:fnDay(),done:{}};}
function plSend(){plT=0;const s=plQ.splice(0);if(s.length&&window.__play&&window.__play.pl)window.__play.pl(s);}
function plTick(){
  const k=plWhere();if(k!==plAt){plAt=k;plN=0;}if(!k||!PL_KEYS.includes(k))return;
  if(++plN<5)return;
  const o=plRead();if(o.done[k])return;o.done[k]=1;try{localStorage.setItem('garden-pl',JSON.stringify(o));}catch(e){}
  plQ.push(k);if(!plT)plT=setTimeout(plSend,4000);
}
addEventListener('pagehide',plSend);

/* ---------- the portal ---------- */
// panels that are a break from playing (the portal counts play time and shows ads only outside play)
const BREAK_PANELS=['help','shopM','creator','addM','dashM','booksM','ideasM','gardens','repM','mailM','pinM','focusM','askM','stillM'];
function portalTick(){if(!PLAT)return;const brk=BREAK_PANELS.some(id=>{const m=document.getElementById(id);return m&&m.classList.contains('show');})||!!document.querySelector('#wmM.show');PLAT.play(!brk);}
// a natural break (a round is over and the player asked for the next one): maybe a short ad, then go on
function adBreak(go){if(!PLAT||!PLAT.ads){go();return;}PLAT.play(false);PLAT.breakTime(()=>{go();});}
// the shop's free coins: a video the player chose to watch, at most every 10 minutes and 6 times a day
const AD_COINS=25,AD_GAP=600000,AD_DAY=6;
function adCoinsState(){let o={};try{o=JSON.parse(localStorage.getItem('garden-adc')||'{}')||{};}catch(e){}if(o.day!==fnDay())o={day:fnDay(),n:0,t:0};return o;}
function adCoinsReady(){const o=adCoinsState();return !!(PLAT&&PLAT.ads)&&o.n<AD_DAY&&Date.now()-o.t>=AD_GAP;}
function adCoinsRow(){
  if(!PLAT||!PLAT.ads)return null;
  const o=adCoinsState(),row=document.createElement('div');row.className='shad';
  const t=document.createElement('span');t.className='n';
  const b=document.createElement('button');b.type='button';b.className='btn shadb';
  const vid='<svg viewBox="0 0 9 7" aria-hidden="true"><path d="M0 0h6v2l3-2v7l-3-2v2h-6z"/></svg>';
  if(adCoinsReady()){t.textContent='Free coins for a short video';b.innerHTML=vid+'Watch <i class="ci"></i>+'+AD_COINS;b.setAttribute('aria-label','Watch a short video ad for '+AD_COINS+' coins');
    b.onclick=()=>{b.disabled=true;PLAT.play(false);PLAT.rewarded(()=>{const s=adCoinsState();s.n++;s.t=Date.now();try{localStorage.setItem('garden-adc',JSON.stringify(s));}catch(e){}earnCoins(AD_COINS);toast('+'+AD_COINS+' coins. Thanks for watching!',2400);renderShop();},
      ()=>{toast('No video right now. Try again later.',2400);renderShop();});};}
  else{t.textContent=o.n>=AD_DAY?'Free coins are back tomorrow':'More free coins in '+Math.max(1,Math.ceil((AD_GAP-(Date.now()-o.t))/60000))+' min';b.innerHTML=vid+'Watch';b.disabled=true;}
  row.append(t,b);return row;
}
