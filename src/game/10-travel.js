// Camera and travel belong to the outdoor map, independently of walking.
const outdoorStops={farm:[120,FARM_START],garden:[120,216],meadow:[120,397]};
let browseY=null, travelTouch=null, lastOutdoor='farm';
function outdoorArea(y){return y>700?'farm':y>333?'meadow':'garden';}
function travelKey(){return 'garden-area:'+(myId||'local');}
function returnOutdoors(){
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
  lastOutdoor=key;
  if(!visiting)try{localStorage.setItem(travelKey(),key);}catch(e){}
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
    farmDoor=lastOutdoor==='farm';
    goScene(key==='home'?'house':'cafe');return;
  }
  if(scene!=='garden')goScene('garden');
  if(scene==='garden')focusArea(key);
}
const travelBar=document.createElement('nav');
travelBar.id='travelBar';travelBar.setAttribute('aria-label','Travel');travelBar.hidden=true;
const travelArt=[
  ['....ooo..','oo.oLLo..','oLooMo...','.oMMo....','...o.....','..www....','.wbbbw...','wwwwwww..'],
  ['...oo....','..oLLo...','.oLLMMo..','oLLLMMMo.','oMMMMMMo.','.oooooo..','...bb....','..wbbw...'],
  ['...yy....','..yWWy...','..yWWy...','...yy....','.oo.o.oo.','.oLoOoLo.','..ooooo..','....o....'],
  ['....r....','...rYr...','..rYYrr..','.rYYrrrr.','rrrrrrrrr','.WwwwWWw.','.WbboLLw.','.Wbbwwwb.'],
  ['...b.b...','..b.b....','.........','WWWWWWW..','WrWrWrWWW','WrrrWrW.W','.WWWWWww.','bbbbbbbb.']
];
['Farm','Garden','Meadow','Home','Village'].forEach((label,i)=>{
  const key=label.toLowerCase(),btn=document.createElement('button');
  btn.type='button';btn.dataset.place=key;
  const icon=document.createElement('canvas');icon.width=10;icon.height=9;
  const c=icon.getContext('2d'),colors={o:'#1f5a2e',O:'#3c8a3a',M:'#4f9e43',L:'#84bc52',b:'#6e4632',w:'#c99b5c',W:'#fffdf7',y:'#ffd23f',r:'#d9483b',Y:'#cf7652'};
  travelArt[i].forEach((row,y)=>[...row].forEach((p,x)=>{if(colors[p]){c.fillStyle=colors[p];c.fillRect(x,y,1,1);}}));
  btn.append(icon,document.createTextNode(label));btn.onclick=()=>travelTo(key);travelBar.append(btn);
});
document.body.append(travelBar);
function travelTick(){
  const show=scene==='garden'&&!voy&&!moving&&!arr&&!drive&&!fish&&!slide&&!av.swim&&!editing&&!document.body.classList.contains('chatOn');
  if(travelBar.hidden===show){travelBar.hidden=!show;document.body.classList.toggle('travelOn',show);}
  if(scene!=='garden'){browseY=null;travelTouch=null;return;}
  const area=outdoorArea(av.y);
  if(!visiting&&area!==lastOutdoor){
    lastOutdoor=area;try{localStorage.setItem(travelKey(),area);}catch(e){}
  }
  const visible=browseY===null?area:outdoorArea(camY+H*.47-OY);
  if(travelBar.dataset.active!==visible){
    travelBar.dataset.active=visible;
    for(const b of travelBar.children)b.setAttribute('aria-current',b.dataset.place===visible?'location':'false');
  }
}
function beginTravelTouch(e){
  if(scene!=='garden'||moving||arr||drive||fish||slide||riding||av.jump||av.swim||gun||voy||tapBusy()||tramp||mySeat!==null||wsSeat!==null){
    gardenDown(e);return;
  }
  if(!e.isPrimary){travelTouch=null;return;}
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
