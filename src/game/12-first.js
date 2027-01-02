/* ================= the first round (Sisi, 10 Dec 2026: "die ersten 5 Minuten") =================
   A new player goes once round the loop (concept doc "Sisi's Garden: der Kreislauf"), with no text tutorial: one small
   dark tip at a time, pointing at the next thing.
     1 home     you landed in someone else's garden: the tip points at the little house (Home)
     2 sow      the tip sits over an empty plot: sow a radish, the first seeds are free
     3 grow     it counts down the minute
     4 harvest  ripe: tap it
     5 bring    a radish in the crate: take it to Ida (the tip points at the map; in the café Ida calls you over and
                takes it when you walk up to her: she says your name, gives you a coffee and 10 coins, and remembers you)
                In the portal build there is no café (Ida needs an account): you sell the radish from the crate instead.
     9 done
   Only players who make their avatar after this shipped get it (home.fr1 is set in closeCreator). The step lives in your
   garden (fr1), so it carries to another device. The × on the tip ends the round. The steps sow, harvest and deliver are
   counted like the other first steps (fnStep, no id). */
const FR_DONE=9,FR_GIFT=10;
let frTipK='',frCafeCalled=false,frDoneT=0;
const frTip=document.createElement('div');frTip.className='frtip';frTip.hidden=true;
frTip.innerHTML='<span class="frc"><span class="frt"></span><span class="frg"></span></span><button type="button" class="frx" aria-label="Skip the first steps">×</button>';
document.body.appendChild(frTip);
const frTxt=frTip.querySelector('.frt');
frTip.querySelector('.frg').textContent=(matchMedia('(pointer:coarse)').matches?'Tap':'Click')+' here to walk there.';   // Vera: a mouse clicks
frTip.querySelector('.frx').onclick=e=>{e.stopPropagation();frSet(FR_DONE);};
// A spot in the garden that is off screen (the bed lies below the first view on a computer or in Safari on a phone, 10 Dec
// 2026): the tip waits at the screen's edge above the buttons, its arrow towards the spot, and a tap on it walks you there.
let frGo=null;
frTip.onclick=e=>{if(!frGo||e.target.closest('.frx'))return;e.stopPropagation();const [x,y]=frGo;
  if(av.y>600){vegTap(x,y);return;}
  /* from up by the house: walk down first, sowing and picking happen in view (28 Dec 2026) */
  const i=vgPlotAt(x,y);browseY=null;gGo(x,i>=0?VBEDS[vgBedOf(i)].y1+11:y+14,()=>{av.back=true;});};
// the lowest screen y a tip may point at: the top of the buttons along the bottom (CSS px)
function frFloor(){let f=innerHeight;for(const el of [mapBtn,flBtn,chatBtn,document.getElementById('chatbar'),document.getElementById('bHome'),document.getElementById('bShop')]){
    if(!el)continue;const r=el.getBoundingClientRect();if(r.width>1&&r.height>1&&r.top>innerHeight*.5)f=Math.min(f,r.top);}
  return f;}
function frStep(){return home&&home.created?(home.fr1|0):0;}
function frSet(n){if(!home)return;home.fr1=n;persist();frTipK='';
  if(n===3)fnStep('sow');if(n===5)fnStep('harvest');}
function frOn(){const s=frStep();return s>0&&s<FR_DONE;}
// the first radish is free (vgPlant and the seed card ask)
function frFreeSeed(k){return k==='radish'&&frStep()===2;}
// what the round needs from the patch
function frRadishPlot(){const m=vgMine();return m.p.findIndex(q=>q&&q.c==='radish');}
function frEmptyPlot(){const m=vgMine();return m.p.findIndex((q,i)=>!q&&vgOwnedPlot(i));}
/* where the sow tip points: a plot in a bed's lower row first, so on a phone the tip sits over the empty top row and leaves
   the crate above the bed in view (23 Dec 2026) */
function frSowPlot(){const m=vgMine(),free=i=>!m.p[i]&&vgOwnedPlot(i);
  for(let k=0;k<VBEDS.length;k++)for(const j of [4,3,5])if(free(k*6+j))return k*6+j;
  return frEmptyPlot();}
// the tip: over a spot in the garden (x,y in game pixels) or beside a button
const FR_PATH=120;   /* the path through the hedge gate (08-garden.js: open from x 105 to 135) */
const FR_FW=26;   /* half the fountain's width (drawFountain's rim) */
function frShow(text,at){
  let off=0,cx=0,cy=0,side=0;   // off: the world spot lies below (1) or above (-1) what you see
  if(!at.el){cx=(VX+at.x)*S;cy=(at.y+OY-camR)*S;const fl=frFloor();off=cy>fl-8?1:cy<8?-1:0;}
  frGo=off&&at.go?at.go:null;frTip.classList.toggle('go',!!frGo);
  if(off>0&&frGo&&at.far)text=at.far;   // "here" would point at nothing
  if(frTxt.textContent!==text)frTxt.textContent=text;
  frTip.hidden=false;frTip.dataset.at=at.el?'el':off?'edge':'world';
  const w=frTip.offsetWidth,h=frTip.offsetHeight;let x,y,down=true,ax;
  if(at.el){const r=at.el.getBoundingClientRect();if(!r.width){frTip.hidden=true;return;}
    const ex=r.left+r.width/2;down=r.top>innerHeight/2;   // a button low on the screen: the tip sits above it
    x=clamp(ex-w/2,6,innerWidth-w-6);y=down?r.top-h-12:r.bottom+12;ax=ex-x;}
  else if(off){
    /* the farm lies down the path: the card stands over the path and its arrow points down it, not at a button below (29 Dec 2026:
       it aimed at the shop); not where the card would then cover the fountain (a computer's view ends above the hedge) */
    if(off>0&&frGo&&at.far&&scene==='garden'){
      if((FOUNT.y+12+OY-camR)*S<frFloor()-h-20)cx=(VX+FR_PATH)*S;
      /* no room under the fountain (1460 x 890): the card stands beside it, its arrow at the end nearest the path; it used to keep the plot's
         x and point at the hive (2 Jan 2027). Left first, the right if the left is off the screen. */
      else{const l=(VX+FOUNT.x-FR_FW)*S-8-w;side=l>=6?-1:1;x=side<0?l:Math.min(innerWidth-w-6,(VX+FOUNT.x+FR_FW)*S+8);ax=side<0?w-18:18;}}
    if(!side){x=clamp(cx-w/2,6,innerWidth-w-6);ax=cx-x;}down=off>0;
    y=down?frFloor()-h-20:Math.max(6,(document.getElementById('title')?.getBoundingClientRect().bottom||0)+8);}
  else{x=clamp(cx-w/2,6,innerWidth-w-6);y=cy-h-12;ax=cx-x;
    if(y<6){y=cy+12+(at.below||0)*S;down=false;}}
  frTip.classList.toggle('sd',!!side);frTip.classList.toggle('dn',down);frTip.style.left=Math.round(x)+'px';frTip.style.top=Math.round(y)+'px';
  frTip.style.setProperty('--ax',Math.round(clamp(ax,12,w-12)-6)+'px');}
function frHide(){if(!frTip.hidden)frTip.hidden=true;frGo=null;}   /* only when it changes: every write wakes the pixel canvases' watcher (01-core.js) */
function frTick(){
  requestAnimationFrame(frTick);
  const s=frStep();if(!s||s>=FR_DONE||!started){frHide();return;}
  if(document.querySelector('.modal.show')||(typeof creator!=='undefined'&&creator.classList.contains('show'))){frHide();return;}
  if(s===1){if(!visiting){frSet(2);return;}const b=document.getElementById('bHome');if(scene==='garden'&&b&&!b.hidden)frShow('Your own garden is waiting. Tap the little house.',{el:b});else frHide();return;}
  if(visiting){frHide();return;}   // in someone else's garden the round waits
  const m=vgMine(),ri=frRadishPlot(),crate=m.b.radish|0;
  // where the round stands follows the patch, whatever order things happened in (sown and harvested between two looks)
  if(s===2&&ri>=0){frSet(3);return;}
  if(s>=2&&s<=4&&ri<0&&crate>0){frSet(5);return;}
  if((s===3||s===4)&&ri<0&&crate<1){frSet(2);return;}
  if(typeof vgLabel!=='undefined'&&vgLabel&&scene==='garden'){frHide();return;}   // a plot's own little tag is talking: don't cover it
  if(s===2){
    if(ri>=0){frSet(3);return;}
    if(scene!=='garden'){frHide();return;}
    const e=frSowPlot();if(e<0){frSet(3);return;}   // every plot is busy: nothing to show here
    /* the farm lies below the garden (14 Dec 2026), so a far tip always points down the path */
    const [cx,cy]=VPLOTS[e];frShow('Sow a radish here. The first seeds are free.',{x:cx,y:cy-6,go:[cx,cy],far:'Your farm is down the path. The first seeds are free.'});return;}
  if(s===3||s===4){
    if(ri<0){frSet((m.b.radish|0)>0?5:2);return;}   // harvested: on to Ida; gone some other way: sow again
    const q=m.p[ri],ripe=vgProg(q)>=1;if(ripe&&s===3){frSet(4);return;}
    if(scene!=='garden'){frHide();return;}
    const [cx,cy]=VPLOTS[ri];frShow(ripe?'It’s ripe! Tap it to harvest.':'Ripe in '+vgLeft(q)+'. Watch it grow.',{x:cx,y:cy-10,go:[cx,cy],far:ripe?'Your radish is ripe! It’s down on your farm.':null});return;}
  if(s===5){
    if(SOLO){   // no café in the portal build: the crate buys it
      if((m.b.radish|0)<1){frFinish();return;}
      if(scene!=='garden'){frHide();return;}
      frShow(gsty().bed==='iron'?'Sell your radish at the stand.':'Sell your radish in the crate.',{x:VCRATE.x,y:VCRATE.y-12,go:[VCRATE.x,VCRATE.y-4]});return;}
    if((m.b.radish|0)<1){if(ri>=0||frEmptyPlot()>=0){frSet(2);return;}frHide();return;}   // sold it after all: grow another
    if(scene==='garden'){frShow('Ida at the café loves fresh radishes. Bring her one.',{el:mapBtn});return;}
    if(scene==='house'&&hroom===5){frHide();frCafe();return;}
    frHide();return;}
  frHide();
}
// in the café: Ida calls you over once, then takes the radish when you stand next to her
function frCafe(){
  if(!frCafeCalled){frCafeCalled=true;if(idaAwayNow())cfThing={t:'Ida is out. There is a basket on the counter for deliveries.',x:CF_IDA.x,y:112,until:performance.now()+6000};else cfIda('Is that a radish? Come over here, dear!',6000);}
  const near=houseNear&&houseNear.k==='ida';
  if(near&&cSeat===null)frDeliver();}
function frDeliver(){const m=vgMine();if((m.b.radish|0)<1)return;
  av.target=null;av.moving=false;   // you stop where you are: the moment is hers, no panel opening over it
  m.b.radish--;if(!m.b.radish)delete m.b.radish;vgSave();
  const nm=(me().name||'').trim().split(/\s+/)[0]||'dear';
  try{localStorage.setItem('garden-ida-met',nm);}catch(e){}
  if(idaAwayNow()){   // she is out: the radish goes into her basket, and she left an envelope for whoever brings one
    earnCoins(FR_GIFT);try{Sfx.yay();}catch(e){}
    cfThing={t:'You leave the radish in Ida\u2019s basket. An envelope says: "For the first radish. Thank you! Ida". Inside: '+FR_GIFT+' coins.',x:CF_IDA.x,y:112,until:performance.now()+9000};
    npcEvent('ida','deliver',{item:'radish'});fnStep('deliver');frSet(FR_DONE);return;}
  npcEvent('ida','deliver',{item:'radish'});
  earnCoins(FR_GIFT);cfHeld={k:'cappuccino',at:performance.now(),until:performance.now()+CF_KEEP};try{Sfx.yay();}catch(e){}
  cfIda('A radish from your own garden, '+nm+'? I’ll remember you. Coffee’s on the house, and here are '+FR_GIFT+' coins for seeds.',9000);
  setTimeout(()=>{if(scene==='house'&&hroom===5)cfIda('Grow, bring, come back. That’s how it goes around here.',6000);},9500);
  fnStep('deliver');frSet(FR_DONE);}
function frFinish(){fnStep('deliver');frSet(FR_DONE);try{vgSayAt(VCRATE.x,VCRATE.y,'Coins buy more seeds. Grow, sell, repeat.');}catch(e){}}
// Ida's first words for someone she met over a radish (when the AI can't be reached)
function frIdaName(){try{return localStorage.getItem('garden-ida-met')||'';}catch(e){return '';}}
setInterval(()=>{if(!(scene==='house'&&hroom===5))frCafeCalled=false;},500);
requestAnimationFrame(frTick);
// for the automated checks
window.__first=()=>({step:frStep(),tip:frTip.hidden?'':frTxt.textContent,edge:!frTip.hidden&&!!frGo});
window.__firstSet=n=>frSet(n);
