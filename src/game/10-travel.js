// Camera and travel belong to the outdoor map, independently of walking.
const FARM_TOP=627,FARM_TOP_NEED=FARM_START-FARM_TOP+60;   /* the weathervane's tip; room down to below where you stand */
const outdoorStops={farm:[120,FARM_START],garden:[120,216],meadow:[120,397]};
let browseY=null, travelTouch=null, lastOutdoor='farm';
function outdoorArea(y){return y>600?'farm':y>333?'meadow':'garden';}
function travelKey(){return 'garden-area:'+(myId||'local');}
function returnOutdoors(){
  if(visiting){focusArea('garden');return;}   /* a visit opens at the host's cottage and title: you see whose garden it is */
  let key=lastOutdoor;
  if(!visiting)try{key=localStorage.getItem(travelKey())||key;}catch(e){}
  focusArea(Object.hasOwn(outdoorStops,key)?key:'farm');
}
/* a brand-new gardener first sees the house, the fountain and Mochi (28 Dec 2026), later on home opens on the farm as always */
function firstLook(){if(visiting||scene!=='garden')return;focusArea('garden');lastOutdoor='farm';try{localStorage.removeItem(travelKey());}catch(e){}}
function focusArea(key){
  browseY=null;travelTouch=null;
  const [x,y]=outdoorStops[key];
  av.x=x;av.y=y;av.back=false;av.target=null;av.water=0;
  camXf=Math.max(0,(CW-W)/2);camR=-1;
  camY=key==='garden'?0:clamp(y+OY-H*(key==='farm'?.47:.42),0,Math.max(0,TH-H));
  /* a tall view shows the whole farm: the barn's weathervane and the catalogue stand stay in, the empty lawn below gives way (15 Dec 2026) */
  if(key==='farm'&&H>=FARM_TOP_NEED+satR())camY=clamp(Math.min(camY,FARM_TOP-8+OY-satR()),0,Math.max(0,TH-H));
  if(!visiting){lastOutdoor=key;try{localStorage.setItem(travelKey(),key);}catch(e){}}   /* a visit never moves where you come home to */
}
function travelTo(key){
  if(voy||tapBusy()||av.jump||av.hop||knock||arr||moving)return;
  browseY=null;travelTouch=null;tapBuf=null;
  if(scene==='garden'){
    if(fish)fish=null;
    if(drive)carExit();
    if(passOf)hopOff();
    if(riding)dismount();
    if(hamOn)hamOff();
    if(tramp)trampOff();
    if(mySeat!==null)standUp();
    if(wsSeat!==null)wsStandUp();
    if(fireSeat!==null)fireOff();
    if(gun)gunPut();
    av.swim=false;av.target=null;
    pendAct=null;pendSit=null;pendRide=false;pendSlide=false;pendWs=null;pendTramp=false;pendDrive=false;pendGun=false;pendFire=null;
    closePanel();
  }
  if(key==='home'||key==='village'){
    farmDoor=false;   /* one house: you always come out of the cottage's door */
    goScene(key==='home'?'house':'cafe');return;
  }
  if(scene!=='garden')goScene('garden');
  if(scene==='garden')focusArea(key);
}
/* No tab bar (Sisi, 14 Dec 2026: "do what u think is good looking and improves user flow"): you swipe to look around and walk; the map goes to the other places. */
function travelTick(){
  gkTick();scrollFlingTick();ownTick();comeAlongTick();
  if(scene!=='garden'){browseY=null;if(!inCafeScroll()&&!inArcSwipe()&&!(scene==='house'&&hroom===4))travelTouch=null;return;}
  const area=outdoorArea(av.y);
  if(!visiting&&area!==lastOutdoor){
    lastOutdoor=area;try{localStorage.setItem(travelKey(),area);}catch(e){}
  }
}
/* The garden's view, up and down. A calm camera with a dead zone: it only moves when you walk out of the middle of the
   screen, so the garden's name stays in view at the top (resting at the very top it waits until you are in the lowest
   fifth). It starts and stops softly (a critically damped spring, CAM_T = how far it trails, in seconds).
   After a swipe the view stays where you look (`browseY`), also when you tap (Sisi, 24 Dec 2026: "dann bewegt sich meine
   Ansicht, wenn ich meinen Charakter bewegen will"): it follows you again once you are back in the middle or walk out of
   the picture. */
const CAM_T=.24;
let camV=0,camAvY=0,camTap=false;   /* camTap: a tap came after the swipe */
function gardenCam(dt){
  if(vgTrayCam(dt)){camV=0;camAvY=av.y;return;}   /* the seed tray is open (10-veg.js) */
  const sy=av.y+OY-camY,zt=H*.3,zb=H*(camY<1?.8:.62),dy=av.y-camAvY;camAvY=av.y;
  if(browseY!==null&&camTap&&!travelTouch&&(sy>=zt&&sy<=zb||dy<0&&sy<zt||dy>0&&sy>zb))browseY=null;
  if(browseY!==null){camV=0;return;}
  const max=Math.max(0,TH-H),goal=clamp(sy<zt?av.y+OY-zt:sy>zb?av.y+OY-zb:camY,0,max);
  const w=2/CAM_T,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),d=camY-goal,k=(camV+w*d)*dt;
  camV=(camV-w*k)*e;camY=goal+(d+k)*e;
  if(camY<0||camY>max){camY=clamp(camY,0,max);camV=0;}
}
/* You come along (Sisi, 24 Dec 2026: "es nervt, dass ich meine Figur nicht sehe, wenn ich oben bin"): when the swiped view
   comes to rest without you in it, you run in from the edge nearest to you. A tap before that puts you at that edge, so
   you never walk the whole garden first. */
let comeAt=0;
function travelBusy(){return !!(moving||arr||drive||fish||slide||riding||av.jump||av.swim||gun||voy||tapBusy()&&!(av.hop&&av.hop.go)||tramp||mySeat!==null||wsSeat!==null);}
function comeBusy(){return !!(travelBusy()||av.hop||av.water>0||knock||climb||hamOn||passOf||fireSeat!==null||pth||vgPull||bigDrag||decoDrag||vbDrag||document.querySelector('.modal.show'));}
function outOfView(){const sy=av.y+OY-camY;return sy<H*.1||sy>H*.94;}
/* a free straight way in: [x, y at the edge, y in the view], the column nearest to you; null where water or a fence is in the way */
function comeWay(){
  const top=camY-OY,up=av.y>top+H/2,y0=up?Math.min(av.y,top+H+28,WORLD_H-8):Math.max(av.y,top-2);
  const free=(x,y)=>!blocked(x-1,y)&&!blocked(x+1,y)&&!isWater(x,y);
  for(const f of up?[.6,.7,.8]:[.34,.26,.2]){const y1=top+H*f;
    for(let i=0;i<=CW/2;i++){const x=clamp(av.x,12,CW-12)+(i%2?1:-1)*Math.ceil(i/2)*4;if(x<12||x>CW-12)continue;
      let ok=true;for(let y=y0;ok&&(up?y>y1:y<y1);y+=up?-3:3)ok=free(x,y);
      if(ok&&free(x,y1))return [x,y0,y1];}}
  return null;}
function comePut(w){if(Math.abs(av.y-w[1])>1){av.x=w[0];av.y=w[1];av.target=null;}}
function tapInView(){camTap=true;
  if(browseY===null||!outOfView()||comeBusy())return;
  const w=comeWay();if(w)comePut(w);else browseY=null;}   /* no way in: the view goes to you */
function comeAlongTick(){
  if(scene!=='garden'||browseY===null||travelTouch||scrollFling||!outOfView()||av.target||comeBusy()){comeAt=0;return;}
  const now=performance.now();if(!comeAt)comeAt=now+200;if(now<comeAt)return;
  comeAt=now+1500;   /* nowhere to come in: look again later */
  const w=comeWay();if(!w)return;
  comePut(w);gGo(w[0],w[2]);av.run=true;}
/* Swiping up and down, garden and café (Sisi, 15 Dec 2026: "das hoch und runter wischen sollte smoother sein"): the view
   follows the finger from where it is (no jump once the swipe starts), and when you let go it keeps the swipe's speed and
   glides out softly, like a phone list. A touch while it glides only stops it (no walking there). */
let scrollFling=null;
const SCR_FRICTION=3.2,SCR_MAXV=5200;   /* how fast the glide fades (per second), the fastest swipe in CSS px per second */
function inCafeScroll(){return scene==='house'&&hroom===5;}
function inArcSwipe(){return scene==='house'&&hroom===2&&aSeat===null&&(typeof inBooth==='undefined'||!inBooth);}
function inForestScroll(){return scene==='house'&&hroom===4&&!wdSw;}
function scrollWhere(){return inCafeScroll()?'cafe':inForestScroll()?'forest':inArcSwipe()?'arc':scene;}
function scrollGetY(){if(inArcSwipe())return -(arCam||0);if(inForestScroll())return wdCam?clamp(wdCam.y,...wdCamSpan()):0;return inCafeScroll()?(cfCam?cfCam.y:0):camY;}
function scrollSetY(y){   /* returns false at an edge */
  if(inCafeScroll()){if(!cfCam)return false;const V=cafeView(Math.ceil(56/S),Math.ceil(112/S));if(V.fy)return false;
    const c=clamp(y,V.y0,V.y1);cfCam.y=c;cfBrowse=true;camTap=false;return c===y;}
  if(inForestScroll()){if(!wdCam)return false;const c=clamp(y,...wdCamSpan());wdCam.y=c;wdBrowse=true;camTap=false;return c===y;}
  if(inArcSwipe())return arScrollTo(y);
  if(scene!=='garden')return false;
  const c=clamp(y,0,Math.max(0,TH-H));camY=browseY=c;camTap=false;return c===y;}
function scrollStop(){const f=scrollFling;scrollFling=null;return !!f&&Math.abs(f.v)*S>60;}
function scrollFlingTick(){const f=scrollFling;if(!f)return;
  if(f.where!==scrollWhere()){scrollFling=null;return;}
  const now=performance.now(),dt=Math.min(.05,(now-f.t)/1000);f.t=now;
  const y=scrollGetY()+f.v*dt;f.v*=Math.exp(-SCR_FRICTION*dt);
  if(!scrollSetY(y)||Math.abs(f.v)*S<14)scrollFling=null;}
function scrollTrack(p,e){const now=performance.now();p.ts.push([now,e.clientY]);while(p.ts.length>2&&now-p.ts[0][0]>100)p.ts.shift();}
function scrollRelease(p){const now=performance.now(),q=p.ts;if(q.length<2)return;const a=q[0],b=q[q.length-1];
  if(now-b[0]>80||b[0]-a[0]<8)return;   /* the finger rested before letting go: no glide */
  const v=clamp((b[1]-a[1])/((b[0]-a[0])/1000),-SCR_MAXV,SCR_MAXV);if(Math.abs(v)<120)return;
  scrollFling={v:-v/S,t:now,where:scrollWhere()};}
window.__scrollFling=()=>scrollFling&&{v:Math.round(scrollFling.v*S)};
function beginTravelTouch(e){
  alpTools.hidden=true;
  if(scene==='garden'&&flPutDown(e)){travelTouch=null;return;}   /* choosing a spot for a plant (10-flora.js) */
  if(bqM&&scene==='garden'){bqDown(e);return;}   /* picking flowers (10-bouquet.js) */
  if(arr&&scene==='garden'&&!visiting){gkDown(e);return;}   /* the gardener mode (10-gardener.js) */
  const flung=scrollStop();   /* a touch while the view glides stops it */
  if(scene==='house'&&hfDragDown(e))return;   /* press on the sofa, lamp...: drag it (03-room.js) */
  if(scene==='house'&&hroom===4){   /* the forest: a tap acts on letting go, a quick swipe up or down looks around, a resting finger steers (wdSteerTick, 03-forest.js) */
    if(!e.isPrimary)return;
    travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,t0:performance.now(),steer:true,mv:false,ts:[],noTap:flung};scrollTrack(travelTouch,e);
    try{cvs.setPointerCapture(e.pointerId);}catch(err){}return;}
  if((inCafeScroll()||inArcSwipe())&&e.isPrimary){   /* the café: a swipe scrolls, a tap walks (on letting go); the arcade: a tap acts on letting go too, so a swipe opens nothing */
    travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:scrollGetY(),drag:false,ts:[],noTap:flung};scrollTrack(travelTouch,e);
    try{cvs.setPointerCapture(e.pointerId);}catch(err){}return;}
  if(scene!=='garden'||travelBusy()){
    gardenDown(e);return;
  }
  if(!e.isPrimary){if(pth)pthTwo();travelTouch=null;return;}   /* a second finger while you dig moves the view (10-paths.js) */
  if(pth){pthDown(e);travelTouch=null;return;}   /* laying paths (10-paths.js): the finger draws or rubs out */
  // Capture a moving companion on press. The same swipe rules still scroll the garden.
  if(!flung&&alpHit(e.clientX/S-VX,e.clientY/S+camR-OY)&&!alpBehindTap(e.clientX/S-VX,e.clientY/S+camR-OY)&&!passOf&&fireSeat===null){
    const p=travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],animal:true};
    scrollTrack(p,e);
    try{cvs.setPointerCapture(e.pointerId);}catch(err){}
    /* holding it opens nothing any more (Sisi, 23 Dec 2026: "man kann nur auf ihm reiten", no extra card) */
    return;
  }
  /* hold a thing of yours to lift and drag it; a tap stays a tap, a swipe scrolls (10-coins.js). A touch that stops the glide grabs nothing */
  const hx=e.clientX/S-VX,hy=e.clientY/S+camR-OY,onPet=!flung&&!arr&&petHold(e,petHit(hx,hy));   /* 10-pets.js */
  if(!onPet&&!flung&&!pbHit(hx,hy)&&!peerAt(hx,hy)&&!flHoldDown(e,hx,hy)&&!decoDragDown(e,arrDecoAt(hx,hy))&&!bigDragDown(e,bigHits(hx,hy)[0])&&!vbDown(e))pthHoldDown(e);   /* hold a path: path mode (10-paths.js) */
  travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],noTap:flung};scrollTrack(travelTouch,e);
  {const vi=vgPlotAt(e.clientX/S-VX,e.clientY/S+camR-OY);if(onPet){}else if(!flung&&vgSelOk(vi))travelTouch.vg=vi;else if(!flung&&!visiting&&!moving&&vgRipeAt(vi))travelTouch.rip=[e.clientX,e.clientY];}   /* starts on an empty plot: a sideways swipe chooses plots (10-veg.js) */
  try{cvs.setPointerCapture(e.pointerId);}catch(err){}
}
cvs.addEventListener('pointermove',e=>{
  const p=travelTouch;if(!p||p.id!==e.pointerId)return;
  scrollTrack(p,e);
  if(p.steer){const dx=e.clientX-p.x,dy=e.clientY-p.y;p.cx=e.clientX;p.cy=e.clientY;
    if(!wdSteerOn&&!p.mv&&performance.now()-p.t0<260&&Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)&&inForestScroll()){p.steer=false;p.drag=true;p.y+=Math.sign(dy)*8;p.start=scrollGetY();}   /* moved before it rested: a swipe */
    else{if(Math.hypot(dx,dy)>14)p.mv=true;return;}}
  const dy=e.clientY-p.y,dx=e.clientX-p.x;
  /* swipe across empty plots (Sisi, 16 Dec 2026): starting on one and moving sideways marks every empty plot the finger
     passes, in any direction after that; moving up or down first still scrolls */
  if(p.sel||p.vg!==undefined&&!p.drag&&Math.hypot(dx,dy)>8&&Math.abs(dx)>=Math.abs(dy)*.6){
    if(!p.sel){p.sel=true;vbDrag&&clearTimeout(vbDrag.tm);vbDrag=null;vgSel=[];vgSelAdd(p.vg);}
    vgSelAdd(vgPlotAt(e.clientX/S-VX,e.clientY/S+camR-OY));return;}
  /* the same swipe starting on a ripe plot harvests every ripe one it crosses (Sisi, 25 Dec 2026) */
  if(p.rip&&(p.pick||!p.drag&&Math.hypot(dx,dy)>8&&Math.abs(dx)>=Math.abs(dy)*.6)){
    if(!p.pick){p.pick=true;vbDrag&&clearTimeout(vbDrag.tm);vbDrag=null;vgPullStop();}
    const w=(a,b)=>[a/S-VX,b/S+camR-OY];vgSwipePick(...w(...p.rip),...w(e.clientX,e.clientY));p.rip=[e.clientX,e.clientY];return;}
  if(!p.drag&&Math.abs(dy)<8)return;
  if(!p.drag){p.drag=true;p.y+=Math.sign(dy)*8;p.start=scrollGetY();}   /* starts from where it is: no jump of the first 8 px */
  scrollSetY(p.start-(e.clientY-p.y)/S);
});
cvs.addEventListener('pointerup',e=>{
  const p=travelTouch;if(!p||p.id!==e.pointerId)return;
  travelTouch=null;
  if(p.steer){if(p.noTap&&!wdSteerOn)return;camTap=true;if(wdSteerTap(p)||performance.now()-p.t0<350&&!wdSteerOn){wdSteerOn=false;gardenDown(e);}else wdSteerStop();return;}
  if(p.sel){if(vgSel.length){const [cx,cy]=VPLOTS[vgSel[0]],bed=VBEDS[vgBedOf(vgSel[0])],front=vgSel[0]%6>=3;openVegSeeds(vgSel);if(av.y>600)gGo(cx,front?bed.y1+11:bed.y0-9,()=>{av.back=front;});}return;}
  if(p.pick)return;
  if(p.drag){scrollTrack(p,e);scrollRelease(p);return;}
  if(p.noTap||Math.abs(e.clientX-p.x)>12)return;
  if(p.gk!==undefined){gkTap(p.gk);return;}
  if(p.bq){bqTap(e.clientX/S-VX,e.clientY/S+camR-OY);return;}
  if(p.animal){if(scene==='garden'&&alpIdle()){tapInView();alpTap();}return;}
  if(inCafeScroll())camTap=true;   /* the view stays, like in the garden (cafeCamTick) */
  if(scene==='garden')tapInView();
  gardenDown(e);
});
for(const evt of ['pointercancel','lostpointercapture'])cvs.addEventListener(evt,()=>{if(travelTouch&&travelTouch.sel&&!vgM.classList.contains('show'))vgSel=[];travelTouch=null;});
window.addEventListener('keydown',e=>{if(browseY!==null&&scene==='garden'&&/^(Arrow|[wasd]$)/i.test(e.key)&&!/^(INPUT|TEXTAREA)$/.test(e.target.tagName))tapInView();});
window.__comeWay=(y,cam)=>{const k=[av.y,camY];av.y=y;camY=clamp(cam,0,Math.max(0,TH-H));const w=comeWay();[av.y,camY]=k;return w;};   /* tests: the way in from y when the view is at cam */
window.__area=k=>focusArea(k);
window.__cam=()=>({camY,H,OY,S,top:Math.round(camY-OY),bottom:Math.round(camY-OY+H)});   /* the tests: look at farm, meadow or garden (the cottage) */
