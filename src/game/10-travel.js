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
  if(scene!=='garden'){browseY=null;travelTouch=null;return;}
  const area=outdoorArea(av.y);
  if(!visiting&&area!==lastOutdoor){
    lastOutdoor=area;try{localStorage.setItem(travelKey(),area);}catch(e){}
  }
}
function beginTravelTouch(e){
  if(scene==='house'&&hfDragDown(e))return;   /* press on the sofa, lamp...: drag it (10-coins.js) */
  if(scene!=='garden'||moving||arr||drive||fish||slide||riding||av.jump||av.swim||gun||voy||tapBusy()||tramp||mySeat!==null||wsSeat!==null){
    gardenDown(e);return;
  }
  if(!e.isPrimary){travelTouch=null;return;}
  if(decoDragDown(e)){travelTouch=null;return;}
  if(bigDragDown(e)){travelTouch=null;return;}
  vbDown(e);   /* hold a vegetable bed to lift and drag it; a swipe still scrolls (10-coins.js) */
  travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false};
  try{cvs.setPointerCapture(e.pointerId);}catch(err){}
}
cvs.addEventListener('pointermove',e=>{
  const p=travelTouch;if(!p||p.id!==e.pointerId)return;
  const dy=e.clientY-p.y;
  if(!p.drag&&Math.abs(dy)<8)return;
  p.drag=true;
  camY=browseY=clamp(p.start-dy/S,0,Math.max(0,TH-H));
});
cvs.addEventListener('pointerup',e=>{
  const p=travelTouch;if(!p||p.id!==e.pointerId)return;
  travelTouch=null;
  if(p.drag||Math.abs(e.clientX-p.x)>12)return;
  gardenDown(e);
  if(!document.querySelector('.modal.show'))browseY=null;
});
for(const evt of ['pointercancel','lostpointercapture'])cvs.addEventListener(evt,()=>{travelTouch=null;});
window.addEventListener('keydown',e=>{if(/^(Arrow|[wasd]$)/i.test(e.key))browseY=null;});
window.__area=k=>focusArea(k);
window.__cam=()=>({camY,H,OY,S,top:Math.round(camY-OY),bottom:Math.round(camY-OY+H)});   /* the tests: look at farm, meadow or garden (the cottage) */
