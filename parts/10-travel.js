/*0f7370f311*/
const FARM_TOP=627,FARM_TOP_NEED=FARM_START-FARM_TOP+60;
const outdoorStops={farm:[120,FARM_START],garden:[120,216],meadow:[120,397]};
let browseY=null, travelTouch=null, lastOutdoor='farm';
function outdoorArea(y){return y>600?'farm':y>333?'meadow':'garden';}
function travelKey(){return 'garden-area:'+(myId||'local');}
function returnOutdoors(){
if(visiting){focusArea('garden');return;}
let key=lastOutdoor;
if(!visiting)try{key=localStorage.getItem(travelKey())||key;}catch(e){}
focusArea(Object.hasOwn(outdoorStops,key)?key:'farm');
}

function firstLook(){if(visiting||scene!=='garden')return;focusArea('garden');lastOutdoor='farm';try{localStorage.removeItem(travelKey());}catch(e){}}
function focusArea(key){
browseY=null;travelTouch=null;
const [x,y]=outdoorStops[key];
av.x=x;av.y=y;av.back=false;av.target=null;av.water=0;
camXf=Math.max(0,(CW-W)/2);camR=-1;
camY=key==='garden'?0:clamp(y+OY-H*(key==='farm'?.47:.42),0,Math.max(0,TH-H));

if(key==='farm'&&H>=FARM_TOP_NEED+satR())camY=clamp(Math.min(camY,FARM_TOP-8+OY-satR()),0,Math.max(0,TH-H));
if(!visiting){lastOutdoor=key;try{localStorage.setItem(travelKey(),key);}catch(e){}}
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
farmDoor=false;
goScene(key==='home'?'house':'cafe');return;
}
if(scene!=='garden')goScene('garden');
if(scene==='garden')focusArea(key);
}

function travelTick(){
gkTick();scrollFlingTick();ownTick();comeAlongTick();
if(scene!=='garden'){browseY=null;if(!inCafeScroll()&&!inArcSwipe()&&!(scene==='house'&&hroom===4))travelTouch=null;return;}
const area=outdoorArea(av.y);
if(!visiting&&area!==lastOutdoor){
lastOutdoor=area;try{localStorage.setItem(travelKey(),area);}catch(e){}
}
}






const CAM_T=.24;
let camV=0,camAvY=0,camTap=false;
function gardenCam(dt){
if(vgTrayCam(dt)){camV=0;camAvY=av.y;return;}
const sy=av.y+OY-camY,zt=H*.3,zb=H*(camY<1?.8:.62),dy=av.y-camAvY;camAvY=av.y;
if(browseY!==null&&camTap&&!travelTouch&&(sy>=zt&&sy<=zb||dy<0&&sy<zt||dy>0&&sy>zb))browseY=null;
if(browseY!==null){camV=0;return;}
const max=Math.max(0,TH-H),goal=clamp(sy<zt?av.y+OY-zt:sy>zb?av.y+OY-zb:camY,0,max);
const w=2/CAM_T,x=w*dt,e=1/(1+x+.48*x*x+.235*x*x*x),d=camY-goal,k=(camV+w*d)*dt;
camV=(camV-w*k)*e;camY=goal+(d+k)*e;
if(camY<0||camY>max){camY=clamp(camY,0,max);camV=0;}
}



let comeAt=0;
function travelBusy(){return !!(moving||arr||drive||fish||slide||riding||av.jump||av.swim||gun||voy||tapBusy()&&!(av.hop&&av.hop.go)||tramp||mySeat!==null||wsSeat!==null);}
function comeBusy(){return !!(travelBusy()||av.hop||av.water>0||knock||climb||hamOn||passOf||fireSeat!==null||pth||vgPull||bigDrag||decoDrag||vbDrag||document.querySelector('.modal.show'));}
function outOfView(){const sy=av.y+OY-camY;return sy<H*.1||sy>H*.94;}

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
const w=comeWay();if(w)comePut(w);else browseY=null;}
function comeAlongTick(){
if(scene!=='garden'||browseY===null||travelTouch||scrollFling||!outOfView()||av.target||comeBusy()){comeAt=0;return;}
const now=performance.now();if(!comeAt)comeAt=now+200;if(now<comeAt)return;
comeAt=now+1500;
const w=comeWay();if(!w)return;
comePut(w);gGo(w[0],w[2]);av.run=true;}



let scrollFling=null;
const SCR_FRICTION=3.2,SCR_MAXV=5200;
function inCafeScroll(){return scene==='house'&&hroom===5;}
function inArcSwipe(){return scene==='house'&&hroom===2&&aSeat===null&&(typeof inBooth==='undefined'||!inBooth);}
function inForestScroll(){return scene==='house'&&hroom===4&&!wdSw;}
function scrollWhere(){return inCafeScroll()?'cafe':inForestScroll()?'forest':inArcSwipe()?'arc':scene;}
function scrollGetY(){if(inArcSwipe())return -(arCam||0);if(inForestScroll())return wdCam?clamp(wdCam.y,...wdCamSpan()):0;return inCafeScroll()?(cfCam?cfCam.y:0):camY;}
function scrollSetY(y){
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
if(now-b[0]>80||b[0]-a[0]<8)return;
const v=clamp((b[1]-a[1])/((b[0]-a[0])/1000),-SCR_MAXV,SCR_MAXV);if(Math.abs(v)<120)return;
scrollFling={v:-v/S,t:now,where:scrollWhere()};}
window.__scrollFling=()=>scrollFling&&{v:Math.round(scrollFling.v*S)};
function beginTravelTouch(e){
alpTools.hidden=true;
if(scene==='garden'&&flPutDown(e)){travelTouch=null;return;}
if(bqM&&scene==='garden'){bqDown(e);return;}
if(arr&&scene==='garden'&&!visiting){gkDown(e);return;}
const flung=scrollStop();
if(scene==='house'&&hfDragDown(e))return;
if(scene==='house'&&hroom===4){
if(!e.isPrimary)return;
travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,cx:e.clientX,cy:e.clientY,t0:performance.now(),steer:true,mv:false,ts:[],noTap:flung};scrollTrack(travelTouch,e);
try{cvs.setPointerCapture(e.pointerId);}catch(err){}return;}
if((inCafeScroll()||inArcSwipe())&&e.isPrimary){
travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:scrollGetY(),drag:false,ts:[],noTap:flung};scrollTrack(travelTouch,e);
try{cvs.setPointerCapture(e.pointerId);}catch(err){}return;}
if(scene!=='garden'||travelBusy()){
gardenDown(e);return;
}
if(!e.isPrimary){if(pth)pthTwo();travelTouch=null;return;}
if(pth){pthDown(e);travelTouch=null;return;}

if(!flung&&alpHit(e.clientX/S-VX,e.clientY/S+camR-OY)&&!alpBehindTap(e.clientX/S-VX,e.clientY/S+camR-OY)&&!passOf&&fireSeat===null){
const p=travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],animal:true};
scrollTrack(p,e);
try{cvs.setPointerCapture(e.pointerId);}catch(err){}

return;
}

const hx=e.clientX/S-VX,hy=e.clientY/S+camR-OY,onPet=!flung&&!arr&&petHold(e,petHit(hx,hy));
if(!onPet&&!flung&&!pbHit(hx,hy)&&!peerAt(hx,hy)&&!flHoldDown(e,hx,hy)&&!decoDragDown(e,arrDecoAt(hx,hy))&&!bigDragDown(e,bigHits(hx,hy)[0])&&!vbDown(e))pthHoldDown(e);
travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],noTap:flung};scrollTrack(travelTouch,e);
{const vi=vgPlotAt(e.clientX/S-VX,e.clientY/S+camR-OY);if(onPet){}else if(!flung&&vgSelOk(vi))travelTouch.vg=vi;else if(!flung&&!visiting&&!moving&&vgRipeAt(vi))travelTouch.rip=[e.clientX,e.clientY];}
try{cvs.setPointerCapture(e.pointerId);}catch(err){}
}
cvs.addEventListener('pointermove',e=>{
const p=travelTouch;if(!p||p.id!==e.pointerId)return;
scrollTrack(p,e);
if(p.steer){const dx=e.clientX-p.x,dy=e.clientY-p.y;p.cx=e.clientX;p.cy=e.clientY;
if(!wdSteerOn&&!p.mv&&performance.now()-p.t0<260&&Math.abs(dy)>8&&Math.abs(dy)>Math.abs(dx)&&inForestScroll()){p.steer=false;p.drag=true;p.y+=Math.sign(dy)*8;p.start=scrollGetY();}
else{if(Math.hypot(dx,dy)>14)p.mv=true;return;}}
const dy=e.clientY-p.y,dx=e.clientX-p.x;


if(p.sel||p.vg!==undefined&&!p.drag&&Math.hypot(dx,dy)>8&&Math.abs(dx)>=Math.abs(dy)*.6){
if(!p.sel){p.sel=true;vbDrag&&clearTimeout(vbDrag.tm);vbDrag=null;vgSel=[];vgSelAdd(p.vg);}
vgSelAdd(vgPlotAt(e.clientX/S-VX,e.clientY/S+camR-OY));return;}

if(p.rip&&(p.pick||!p.drag&&Math.hypot(dx,dy)>8&&Math.abs(dx)>=Math.abs(dy)*.6)){
if(!p.pick){p.pick=true;vbDrag&&clearTimeout(vbDrag.tm);vbDrag=null;vgPullStop();}
const w=(a,b)=>[a/S-VX,b/S+camR-OY];vgSwipePick(...w(...p.rip),...w(e.clientX,e.clientY));p.rip=[e.clientX,e.clientY];return;}
if(!p.drag&&Math.abs(dy)<8)return;
if(!p.drag){p.drag=true;p.y+=Math.sign(dy)*8;p.start=scrollGetY();}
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
if(inCafeScroll())camTap=true;
if(scene==='garden')tapInView();
gardenDown(e);
});
for(const evt of ['pointercancel','lostpointercapture'])cvs.addEventListener(evt,()=>{if(travelTouch&&travelTouch.sel&&!vgM.classList.contains('show'))vgSel=[];travelTouch=null;});
window.addEventListener('keydown',e=>{if(browseY!==null&&scene==='garden'&&/^(Arrow|[wasd]$)/i.test(e.key)&&!/^(INPUT|TEXTAREA)$/.test(e.target.tagName))tapInView();});
window.__comeWay=(y,cam)=>{const k=[av.y,camY];av.y=y;camY=clamp(cam,0,Math.max(0,TH-H));const w=comeWay();[av.y,camY]=k;return w;};
window.__area=k=>focusArea(k);
window.__cam=()=>({camY,H,OY,S,top:Math.round(camY-OY),bottom:Math.round(camY-OY+H)});
