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
function focusArea(key){
  browseY=null;travelTouch=null;
  const [x,y]=outdoorStops[key];
  av.x=x;av.y=y;av.back=false;av.target=null;av.water=0;
  camXf=Math.max(0,(CW-W)/2);camR=-1;
  camY=key==='garden'?0:clamp(y+OY-H*(key==='farm'?.47:.42),0,Math.max(0,TH-H));
  /* a tall view shows the whole farm: the barn's weathervane and the catalogue stand stay in, the empty lawn below gives way (15 Dec 2026) */
  if(key==='farm'&&H>=FARM_TOP_NEED)camY=clamp(Math.min(camY,FARM_TOP-8+OY),0,Math.max(0,TH-H));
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
  scrollFlingTick();
  if(scene!=='garden'){browseY=null;if(!inCafeScroll()&&!inArcSwipe())travelTouch=null;return;}
  const area=outdoorArea(av.y);
  if(!visiting&&area!==lastOutdoor){
    lastOutdoor=area;try{localStorage.setItem(travelKey(),area);}catch(e){}
  }
}
/* Swiping up and down, garden and café (Sisi, 15 Dec 2026: "das hoch und runter wischen sollte smoother sein"): the view
   follows the finger from where it is (no jump once the swipe starts), and when you let go it keeps the swipe's speed and
   glides out softly, like a phone list. A touch while it glides only stops it (no walking there). */
let scrollFling=null;
const SCR_FRICTION=3.2,SCR_MAXV=5200;   /* how fast the glide fades (per second), the fastest swipe in CSS px per second */
function inCafeScroll(){return scene==='house'&&hroom===5;}
function inArcSwipe(){return scene==='house'&&hroom===2&&aSeat===null&&(typeof inBooth==='undefined'||!inBooth);}
function scrollGetY(){return inCafeScroll()?(cfCam?cfCam.y:0):camY;}
function scrollSetY(y){   /* returns false at an edge */
  if(inCafeScroll()){if(!cfCam)return false;const V=cafeView(Math.ceil(56/S),Math.ceil(112/S));if(V.fy)return false;
    const c=clamp(y,V.y0,V.y1);cfCam.y=c;cfBrowse=true;return c===y;}
  if(scene!=='garden')return false;
  const c=clamp(y,0,Math.max(0,TH-H));camY=browseY=c;return c===y;}
function scrollStop(){const f=scrollFling;scrollFling=null;return !!f&&Math.abs(f.v)*S>60;}
function scrollFlingTick(){const f=scrollFling;if(!f)return;
  if(f.where!==(inCafeScroll()?'cafe':scene)){scrollFling=null;return;}
  const now=performance.now(),dt=Math.min(.05,(now-f.t)/1000);f.t=now;
  const y=scrollGetY()+f.v*dt;f.v*=Math.exp(-SCR_FRICTION*dt);
  if(!scrollSetY(y)||Math.abs(f.v)*S<14)scrollFling=null;}
function scrollTrack(p,e){const now=performance.now();p.ts.push([now,e.clientY]);while(p.ts.length>2&&now-p.ts[0][0]>100)p.ts.shift();}
function scrollRelease(p){const now=performance.now(),q=p.ts;if(q.length<2)return;const a=q[0],b=q[q.length-1];
  if(now-b[0]>80||b[0]-a[0]<8)return;   /* the finger rested before letting go: no glide */
  const v=clamp((b[1]-a[1])/((b[0]-a[0])/1000),-SCR_MAXV,SCR_MAXV);if(Math.abs(v)<120)return;
  scrollFling={v:-v/S,t:now,where:inCafeScroll()?'cafe':scene};}
/* Swipe right in the garden: into the arcade hall; swipe left there: back to the garden (Sisi, 15 Dec 2026: "wenn ich nach
   rechts swipe will ich im arcade landen"). A clear, quick sideways swipe only; holds and drags never count. */
function sideSwipe(p,e){const dx=e.clientX-p.x,dy=e.clientY-p.y;
  if(Math.abs(dx)<70||Math.abs(dx)<Math.abs(dy)*1.6||performance.now()-p.t0>1000)return;
  if(dx>0&&scene==='garden'){swipeSlide(1);goScene('arcade');return;}
  if(dx<0&&inArcSwipe()){swipeSlide(-1);goScene('garden');return;}
  /* the other way (Sisi, 15 Dec 2026): finger left in the garden: into the café; finger right there: back out */
  if(dx<0&&scene==='garden'){swipeSlide(-1);goScene('cafe');return;}
  if(dx>0&&inCafeScroll()){swipeSlide(1);goScene('garden');}}
/* the place you leave slides away with the finger and shows the next one under it (a copy of the last picture, moved by
   whole CSS pixels, gone after a quarter second) */
function swipeSlide(dir){try{
  const out=document.getElementById('cOut'),src=out&&getComputedStyle(cvs).opacity==='0'?out:cvs,r=src.getBoundingClientRect();
  const c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);
  c.setAttribute('aria-hidden','true');c.style.cssText=`position:fixed;left:${r.left}px;top:${r.top}px;width:${r.width}px;height:${r.height}px;pointer-events:none;image-rendering:pixelated`;
  (out||cvs).after(c);const t0=performance.now(),D=260;
  (function step(now){const k=Math.min(1,(now-t0)/D),e=1-Math.pow(1-k,3);c.style.transform=`translateX(${Math.round(dir*e*innerWidth)}px)`;
    if(k<1)requestAnimationFrame(step);else c.remove();})(t0);
}catch(e){}}
window.__scrollFling=()=>scrollFling&&{v:Math.round(scrollFling.v*S)};
function beginTravelTouch(e){
  alpTools.hidden=true;
  const flung=scrollStop();   /* a touch while the view glides stops it */
  if(scene==='house'&&hfDragDown(e))return;   /* press on the sofa, lamp...: drag it (10-coins.js) */
  if((inCafeScroll()||inArcSwipe())&&e.isPrimary){   /* the café: a swipe scrolls, a tap walks (on letting go); the arcade: a swipe left goes back out */
    travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:scrollGetY(),drag:false,ts:[],noTap:flung,t0:performance.now()};scrollTrack(travelTouch,e);
    try{cvs.setPointerCapture(e.pointerId);}catch(err){}return;}
  if(scene!=='garden'||moving||arr||drive||fish||slide||riding||av.jump||av.swim||gun||voy||tapBusy()||tramp||mySeat!==null||wsSeat!==null){
    gardenDown(e);return;
  }
  if(!e.isPrimary){travelTouch=null;return;}
  if(pth){pthDown(e);travelTouch=null;return;}   /* laying paths (10-paths.js): the finger draws or rubs out */
  // Capture a moving companion on press. The same swipe rules still scroll the garden.
  if(!flung&&alpHit(e.clientX/S-VX,e.clientY/S+camR-OY)&&!alpBehindTap(e.clientX/S-VX,e.clientY/S+camR-OY)&&!passOf&&fireSeat===null){
    const p=travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],animal:true,t0:performance.now()};
    scrollTrack(p,e);
    try{cvs.setPointerCapture(e.pointerId);}catch(err){}
    /* holding it opens nothing any more (Sisi, 23 Dec 2026: "man kann nur auf ihm reiten", no extra card) */
    return;
  }
  if(!flung&&decoDragDown(e)){travelTouch=null;return;}   /* a touch that stops the glide never grabs a decoration */
  if(bigDragDown(e)){travelTouch=null;return;}
  vbDown(e);pthHoldDown(e);   /* hold a path: path mode (10-paths.js) */   /* hold a vegetable bed to lift and drag it; a swipe still scrolls (10-coins.js) */
  travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],noTap:flung,t0:performance.now()};scrollTrack(travelTouch,e);
  {const vi=vgPlotAt(e.clientX/S-VX,e.clientY/S+camR-OY);if(!flung&&vgSelOk(vi))travelTouch.vg=vi;}
  if(!flung&&!visiting&&vgCrateAt(e.clientX/S-VX,e.clientY/S+camR-OY)&&alpFood())travelTouch.crate=true;   /* pull a vegetable out for Mochi (10-alpaca.js) */   /* starts on an empty plot: a sideways swipe chooses plots (10-veg.js) */
  try{cvs.setPointerCapture(e.pointerId);}catch(err){}
}
cvs.addEventListener('pointermove',e=>{
  const p=travelTouch;if(!p||p.id!==e.pointerId)return;
  if(p.feed){alpFeedMove(e);return;}
  scrollTrack(p,e);
  const dy=e.clientY-p.y,dx=e.clientX-p.x;
  if(p.crate&&!p.drag&&Math.hypot(dx,dy)>8){p.crate=false;if(bigDrag&&!bigDrag.on)bigDrag=null;if(alpFeedBegin(p,e))return;}
  /* swipe across empty plots (Sisi, 16 Dec 2026): starting on one and moving sideways marks every empty plot the finger
     passes, in any direction after that; moving up or down first still scrolls */
  if(p.sel||p.vg!==undefined&&!p.drag&&!p.side&&Math.hypot(dx,dy)>8&&Math.abs(dx)>=Math.abs(dy)*.6){
    if(!p.sel){p.sel=true;vbDrag&&clearTimeout(vbDrag.tm);vbDrag=null;vgSel=[];vgSelAdd(p.vg);}
    vgSelAdd(vgPlotAt(e.clientX/S-VX,e.clientY/S+camR-OY));return;}
  if(p.side||!p.drag&&Math.abs(dx)>8&&Math.abs(dx)>Math.abs(dy)){p.side=true;return;}   /* sideways: a swipe to another place, no scrolling */
  if(!p.drag&&Math.abs(dy)<8)return;
  if(!p.drag){p.drag=true;p.y+=Math.sign(dy)*8;p.start=scrollGetY();}   /* starts from where it is: no jump of the first 8 px */
  scrollSetY(p.start-(e.clientY-p.y)/S);
});
cvs.addEventListener('pointerup',e=>{
  const p=travelTouch;if(!p||p.id!==e.pointerId)return;
  travelTouch=null;
  if(p.feed){alpFeedDrop(e);return;}
  if(p.sel){if(vgSel.length){const [cx,cy]=VPLOTS[vgSel[0]],bed=VBEDS[vgBedOf(vgSel[0])],front=vgSel[0]%6>=3;openVegSeeds(vgSel);if(av.y>600)gGo(cx,front?bed.y1+11:bed.y0-9,()=>{av.back=front;});}return;}
  if(p.drag){scrollTrack(p,e);scrollRelease(p);return;}
  if(p.side){sideSwipe(p,e);return;}
  if(p.noTap||Math.abs(e.clientX-p.x)>12)return;
  if(p.animal){if(scene==='garden'&&alpIdle()){browseY=null;alpTap();}return;}
  if(inCafeScroll())cfBrowse=false;   /* a tap: the view goes back to following you */
  gardenDown(e);
  if(!document.querySelector('.modal.show'))browseY=null;
});
for(const evt of ['pointercancel','lostpointercapture'])cvs.addEventListener(evt,()=>{if(travelTouch&&travelTouch.sel&&!vgM.classList.contains('show'))vgSel=[];travelTouch=null;alpCarry=null;});
window.addEventListener('keydown',e=>{if(/^(Arrow|[wasd]$)/i.test(e.key))browseY=null;});
window.__area=k=>focusArea(k);
window.__cam=()=>({camY,H,OY,S,top:Math.round(camY-OY),bottom:Math.round(camY-OY+H)});   /* the tests: look at farm, meadow or garden (the cottage) */
