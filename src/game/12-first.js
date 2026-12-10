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
frTip.innerHTML='<span class="frt"></span><button type="button" class="frx" aria-label="Skip the first steps">×</button>';
document.body.appendChild(frTip);
const frTxt=frTip.querySelector('.frt');
frTip.querySelector('.frx').onclick=e=>{e.stopPropagation();frSet(FR_DONE);};
function frStep(){return home&&home.created?(home.fr1|0):0;}
function frSet(n){if(!home)return;home.fr1=n;persist();frTipK='';
  if(n===3)fnStep('sow');if(n===5)fnStep('harvest');}
function frOn(){const s=frStep();return s>0&&s<FR_DONE;}
// the first radish is free (vgPlant and the seed card ask)
function frFreeSeed(k){return k==='radish'&&frStep()===2;}
// what the round needs from the patch
function frRadishPlot(){const m=vgMine();return m.p.findIndex(q=>q&&q.c==='radish');}
function frEmptyPlot(){const m=vgMine();return m.p.findIndex(q=>!q);}
// the tip: over a spot in the garden (x,y in game pixels) or beside a button
function frShow(text,at){
  if(frTxt.textContent!==text)frTxt.textContent=text;
  frTip.hidden=false;frTip.dataset.at=at.el?'el':'world';
  const w=frTip.offsetWidth,h=frTip.offsetHeight;let x,y,down=true,ax;
  if(at.el){const r=at.el.getBoundingClientRect();if(!r.width){frTip.hidden=true;return;}
    const cx=r.left+r.width/2;down=r.top>innerHeight/2;   // a button low on the screen: the tip sits above it
    x=clamp(cx-w/2,6,innerWidth-w-6);y=down?r.top-h-12:r.bottom+12;ax=cx-x;}
  else{const cx=(VX+at.x)*S,cy=(at.y+OY-camR)*S;x=clamp(cx-w/2,6,innerWidth-w-6);y=cy-h-12;ax=cx-x;
    if(y<6){y=cy+12+(at.below||0)*S;down=false;}}
  frTip.classList.toggle('dn',down);frTip.style.left=Math.round(x)+'px';frTip.style.top=Math.round(y)+'px';
  frTip.style.setProperty('--ax',Math.round(clamp(ax,12,w-12)-6)+'px');}
function frHide(){frTip.hidden=true;}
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
    const e=frEmptyPlot();if(e<0){frSet(3);return;}   // every plot is busy: nothing to show here
    const [cx,cy]=VPLOTS[e];frShow('Sow a radish here. The first seeds are free.',{x:cx,y:cy-6});return;}
  if(s===3||s===4){
    if(ri<0){frSet((m.b.radish|0)>0?5:2);return;}   // harvested: on to Ida; gone some other way: sow again
    const q=m.p[ri],ripe=vgProg(q)>=1;if(ripe&&s===3){frSet(4);return;}
    if(scene!=='garden'){frHide();return;}
    const [cx,cy]=VPLOTS[ri];frShow(ripe?'It’s ripe! Tap it to harvest.':'Ripe in '+vgLeft(q)+'. Watch it grow.',{x:cx,y:cy-10});return;}
  if(s===5){
    if(SOLO){   // no café in the portal build: the crate buys it
      if((m.b.radish|0)<1){frFinish();return;}
      if(scene!=='garden'){frHide();return;}
      frShow('Sell your radish in the crate.',{x:VCRATE.x,y:VCRATE.y-12});return;}
    if((m.b.radish|0)<1){if(ri>=0||frEmptyPlot()>=0){frSet(2);return;}frHide();return;}   // sold it after all: grow another
    if(scene==='garden'){frShow('Ida at the café loves fresh radishes. Bring her one.',{el:mapBtn});return;}
    if(scene==='house'&&hroom===5){frHide();frCafe();return;}
    frHide();return;}
  frHide();
}
// in the café: Ida calls you over once, then takes the radish when you stand next to her
function frCafe(){
  if(!frCafeCalled){frCafeCalled=true;cfIda('Is that a radish? Come over here, dear!',6000);}
  const near=houseNear&&houseNear.k==='ida';
  if(near&&cSeat===null)frDeliver();}
function frDeliver(){const m=vgMine();if((m.b.radish|0)<1)return;
  av.target=null;av.moving=false;   // you stop where you are: the moment is hers, no panel opening over it
  m.b.radish--;if(!m.b.radish)delete m.b.radish;vgSave();
  const nm=(me().name||'').trim().split(/\s+/)[0]||'dear';
  try{localStorage.setItem('garden-ida-met',nm);}catch(e){}
  earnCoins(FR_GIFT);cfHeld={k:'cappuccino',until:performance.now()+CF_KEEP};try{Sfx.yay();}catch(e){}
  cfIda('A radish from your own garden, '+nm+'? I’ll remember you. Coffee’s on the house, and here are '+FR_GIFT+' coins for seeds.',9000);
  setTimeout(()=>{if(scene==='house'&&hroom===5)cfIda('Grow, bring, come back. That’s how it goes around here.',6000);},9500);
  fnStep('deliver');frSet(FR_DONE);}
function frFinish(){fnStep('deliver');frSet(FR_DONE);try{vgSayAt(VCRATE.x,VCRATE.y,'Coins buy more seeds. Grow, sell, repeat.');}catch(e){}}
// Ida's first words for someone she met over a radish (when the AI can't be reached)
function frIdaName(){try{return localStorage.getItem('garden-ida-met')||'';}catch(e){return '';}}
setInterval(()=>{if(!(scene==='house'&&hroom===5))frCafeCalled=false;},500);
requestAnimationFrame(frTick);
// for the automated checks
window.__first=()=>({step:frStep(),tip:frTip.hidden?'':frTxt.textContent});
window.__firstSet=n=>frSet(n);
