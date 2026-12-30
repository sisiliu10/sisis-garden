/* ================= the gardener mode (André's wish, 27 Dec 2026: "ein Gärtnermodus, wo man Sachen verschieben / löschen kann, vs immer bei jedem Klick") =================
   "+ Add" -> "Gardener". Only here is anything dug up, and only here do plants move; an ordinary tap in the garden never picks up
   or digs out. A plant held for a moment opens the mode too, picked and in your hand (Sisi, 28 Dec 2026: André didn't find it). The bars are away. Drag a thing to move it; tap it and yellow corners show it is picked, with one button beside it:
   "Dig up" for a plant, "Store" for a bought thing. A swipe looks around; big ground things (beds, pool...) are held or picked
   first, so a swipe over them scrolls. Undo takes back every step since you came in, Done (Escape) ends it.
   arr: {sel, undo:[snapshots], last}. A thing: {k:'fl',t} plant, {k:'deco',h}, {k:'pet',id}, {k:'big',id}, {k:'bed',id}. */
const gkBar=document.createElement('div');gkBar.id='gkBar';gkBar.hidden=true;document.body.appendChild(gkBar);
const gkAsk=document.createElement('div');gkAsk.id='gkAsk';gkAsk.hidden=true;document.body.appendChild(gkAsk);
const GK_DIG=P=>{   /* a spade */
  P(5,0,6,1,'#d9644a');P(5,1,1,2,'#d9644a');P(10,1,1,2,'#d9644a');P(5,3,6,1,'#c0573a');P(7,4,2,5,'#c9925e');P(7,4,1,5,'#dfa868');
  P(4,8,8,1,'#8b8490');P(4,9,8,4,'#cfd6da');P(4,9,2,4,'#fffdf7');P(5,13,6,1,'#cfd6da');P(6,14,4,1,'#a9b4bd');P(11,9,1,4,'#a9b4bd');};
const gkOff=()=>JSON.stringify(wallet().off||{});   /* how many of what lie in the store */
let flDrag=null,gkAskKey='',gkLook=0;
function gkStart(held){if(arr||!arrCanStart())return;if(pth)pthStop();if(fish)fish=null;av.target=null;scrollFling=null;browseY=camY;
  arr={sel:null,undo:[],last:gkSnap(),had:held?gkOff():''};document.body.classList.add('gardening');gkPaint();}
function gkStop(){if(!arr)return;gkCheck();arr=null;gkBar.hidden=gkAsk.hidden=true;document.body.classList.remove('gardening');}
addEventListener('keydown',e=>{if(e.key==='Escape'&&arr&&!document.querySelector('.modal.show'))gkStop();});
const gkSame=(a,b)=>!!a&&!!b&&a.k===b.k&&a.t===b.t&&a.id===b.id&&(!a.h||a.h.id===b.h.id&&(a.h.id==='lant'||a.h.i===b.h.i));
/* the thing under the finger: the one standing in front; the ground things (pool, beds) last */
function gkAt(x,y){const L=[],i=floraGrab(x,y),h=arrDecoAt(x,y),P=petAt(x,y),b=vbAt(x,y);
  if(i>=0){const q=flMine().p[i];L.push([q.y,{k:'fl',t:q.t}]);}
  if(h)L.push([decoSpots(h.id)[h.i][1],{k:'deco',h}]);
  if(P)L.push([P.y,{k:'pet',id:P.id}]);
  bigHits(x,y).forEach(id=>L.push([id==='pool'?0:bigAnchor(id)[1],{k:'big',id}]));
  if(!L.length){const j=floraGrab(x,y,true);if(j>=0)return {k:'fl',t:flMine().p[j].t};}   /* beside a plant */
  if(b>=0)L.push([-1,{k:'bed',id:b}]);
  return L.length?L.sort((a,c)=>c[0]-a[0])[0][1]:null;}
const gkFl=T=>flMine().p.findIndex(q=>q.t===T.t);
/* [middle, foot, width, height] of a thing, or null when it is gone */
function gkBox(T){if(T.k==='fl'){const i=gkFl(T),q=flMine().p[i];if(!q)return null;const h=plantTop(flObj(q,i))+3;return [q.x,q.y+2,flSmall(q.k)?14:h>45?38:20,h];}
  if(T.k==='deco'){const p=decoSpots(T.h.id)[T.h.i];return p&&[p[0],p[1]+1,T.h.id==='bench'?28:22,OWN_H[T.h.id]];}
  if(T.k==='bed'){const b=VBEDS[T.id];return b&&[(b.x0+b.x1)/2,b.y1+1,b.x1-b.x0,b.y1-b.y0];}
  if(T.k==='pet'||T.id!=='abed'&&!BIG_FIX[T.id])return ownBox(T.id);
  const f=BIG_FOOT[T.id],a=bigAnchor(T.id),up={slide:44,ws:18,mail:24,comp:24,line:f[3]-f[1]+4,pool:f[3]-f[1],tractor:28,scare:26,hive:26,ggnome:24,bake:bhStage(bhHere())>1?68:40}[T.id]||GP_SPOT[T.id]&&GP_SPOT[T.id].h||22;
  return [a[0]+(f[0]+f[2])/2,a[1]+f[3],f[2]-f[0],up];}
/* every touch while the mode is on */
function gkDown(e){if(!e.isPrimary)return;const x=e.clientX/S-VX,y=e.clientY/S+camR-OY,flung=scrollStop(),T=flung?null:gkAt(x,y);
  if(T){const now=e.pointerType==='mouse'||gkSame(T,arr.sel)||T.k!=='bed'&&!(T.k==='big'&&BIG_FIX[T.id]);
    const on=T.k==='fl'?flDragDown(e,T):T.k==='deco'?decoDragDown(e,T.h,now):T.k==='pet'?petHold(e,petSt[T.id],now):T.k==='bed'?vbDown(e,now):bigDragDown(e,T.id,now);
    if(on&&now)return;}
  travelTouch={id:e.pointerId,x:e.clientX,y:e.clientY,start:camY,drag:false,ts:[],noTap:flung,gk:T};scrollTrack(travelTouch,e);
  try{cvs.setPointerCapture(e.pointerId);}catch(er){}}
function gkTap(T){if(!arr)return;arr.sel=T&&!gkSame(T,arr.sel)?T:null;if(arr.sel){buzz('tap');try{Sfx.click();}catch(e){}
  const q=T.k==='fl'&&flMine().p[gkFl(T)];if(q)sqHit('fl'+q.x+','+q.y,.5);}}
/* a plant in your hand: it slides from free spot to free spot, like when you plant it. Outside the mode (now = false) it is held first */
const FL_HOLD=450;   /* longer than VB_HOLD: a finger often rests on the meadow before it swipes */
const FL_LIFT=30;    /* a low plant is carried this many screen px above the finger, so you see where it goes */
function flDragDown(e,T,now=true){const q=flMine().p[gkFl(T)];if(!q||!e.isPrimary)return false;
  const d=flDrag={pid:e.pointerId,id:T.t,q,now,slack:now?6:8,cx:e.clientX,cy:e.clientY,on:false,x0:q.x,y0:q.y,ox:q.x-(e.clientX/S-VX),oy:q.y-(e.clientY/S+camR-OY)};
  d.lift=()=>{if(flDrag!==d)return;if(!now){if(!flMine().p.includes(q)){flDrag=null;return;}gkStart(true);if(!arr){flDrag=null;return;}sqHit('fl'+q.x+','+q.y,1);}dragLift(d);};
  dragHold(d,e,FL_HOLD);return true;}
const flHoldDown=(e,x,y)=>{const T=arrCanStart()&&gkAt(x,y);return !!T&&T.k==='fl'&&flDragDown(e,T,false);};   /* the plant in front, held in the ordinary garden */
cvs.addEventListener('pointermove',e=>{const d=flDrag;if(!d||d.pid!==e.pointerId)return;const go=dragGo(d,e);if(go===null)flDrag=null;if(!go||!d.on)return;
  if(!d.mv&&Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<=6)return;
  if(!d.mv){d.mv=true;if(e.pointerType!=='mouse'&&plantTop(flObj(d.q,0))<24)d.oy=Math.min(d.oy,-FL_LIFT/S);}d.px=e.clientX;d.py=e.clientY;flDragMove(d);});
function flDragMove(d){const m=flMine(),q=d.q,x=q.x,y=q.y;
  q.x=q.y=-9999;const s=flSnap(m,d.px/S-VX+d.ox,d.py/S+camR-OY+d.oy,q.k);[q.x,q.y]=s||[x,y];flClick(d,q.x,q.y,q);   /* itself out of the way while we look */
  if(Math.hypot(q.x-(d.lx||d.x0),q.y-(d.ly||d.y0))>=10){d.lx=q.x;d.ly=q.y;try{Sfx.tick(.2);}catch(er){}}}
function flDragEnd(e,back){const d=flDrag;if(!d||d.pid!==e.pointerId)return;flDrag=null;clearTimeout(d.tm);const q=d.q;
  if(back){q.x=d.x0;q.y=d.y0;return;}if(!d.mv){gkTap({k:'fl',t:q.t});return;}
  flSave();try{Sfx.drop();}catch(er){}buzz('drop');sqHit('fl'+q.x+','+q.y,1);for(let k=0;k<4;k++)spawn({kind:'puff',x:q.x+(Math.random()*12-6),y:q.y,vy:-5,life:.4});
  for(let r=4;blocked(av.x,av.y)&&r<40;r+=4){if(!blocked(av.x,av.y+r))av.y+=r;else if(!blocked(av.x,av.y-r))av.y-=r;}}
cvs.addEventListener('pointerup',e=>flDragEnd(e));cvs.addEventListener('pointercancel',e=>flDragEnd(e,true));
/* the one button beside the picked thing */
function gkAct(){const T=arr&&arr.sel;if(!T)return;arr.sel=null;
  if(T.k==='fl')flPullUp(gkFl(T));
  else if(T.k==='deco')arrPutAway(T.h.id,T.h.i);
  else{const w=wallet(),b=gkBox(T);w.off=w.off||{};w.off[T.id]=T.k==='pet'||T.id==='line'?1:(w.off[T.id]||0)+1;if(T.k==='pet')delete petSt[T.id];saveWallet();try{Sfx.lift();}catch(e){}if(b)storeFly(T.id,b[0],b[1]);}
  buzz('drop');gkCheck();}
/* a stored thing comes out again, picked, and the view glides to it */
function gkOut(id){const w=wallet();if(!arr||!w.off||!w.off[id])return;w.off[id]--;if(!w.off[id])delete w.off[id];if(id==='line'&&w.bg)delete w.bg.line;saveWallet();petRoom(id);
  arr.sel=DECO_MOVE.includes(id)?{k:'deco',h:{id,i:id==='lant'?0:hereCount(id)-1,fixed:false}}:{k:PETS[id]?'pet':'big',id};arr.glide=true;try{Sfx.yay(.4);}catch(e){}gkCheck();}
/* Undo: how things stood before each step. Dug up plants come back, nothing you sowed or watered meanwhile is touched */
const GK_ROW=['pl','bg','vb','off'];
function gkSnap(){const w=wallet(),s={p:flMine().p.map(q=>Object.assign({},q))};GK_ROW.forEach(k=>{if(w[k])s[k]=JSON.parse(JSON.stringify(w[k]));});
  s.key=JSON.stringify([GK_ROW.map(k=>Object.entries(s[k]||{}).filter(v=>v[1]&&v[1].length!==0).sort()),s.p.map(q=>[q.t,q.x,q.y])]);return s;}
function gkCheck(){const s=gkSnap();if(s.key===arr.last.key){arr.last=s;return;}arr.undo.push(arr.last);if(arr.undo.length>50)arr.undo.shift();arr.last=s;gkPaint();}
function gkUndo(){if(!arr)return;gkCheck();const s=arr.undo.pop();if(!s)return;const w=wallet(),m=flMine(),was=JSON.stringify(w.pl||{});arr.sel=null;
  GK_ROW.forEach(k=>{if(s[k])w[k]=s[k];else delete w[k];});saveWallet();
  Object.keys(PETS).forEach(id=>{if(JSON.stringify((w.pl||{})[id])!==JSON.stringify(JSON.parse(was)[id]))delete petSt[id];});
  s.p.forEach(o=>{const q=m.p.find(v=>v.t===o.t);if(q){q.x=o.x;q.y=o.y;}else if(m.p.length<FL_MAX)m.p.push(o);});flSave();
  arr.last=gkSnap();try{Sfx.lift();}catch(e){}buzz('tap');gkPaint();}
/* Undo and Done near the thumb; under them, on paper, what lies in the store. Not when you only came to move a plant
   (held it, arr.had): then the paper waits until you put something away or take it out (Sisi, 30 Dec 2026: "verwirrend") */
function gkPaint(){if(!arr)return;gkBar.hidden=false;gkBar.textContent='';const row=document.createElement('div');row.className='gkT';
  const btn=(k,f,off)=>{const b=document.createElement('button'),i=document.createElement('img'),t=document.createElement('b');b.type='button';b.className='acell'+(off?' off':'');b.setAttribute('aria-label',PTH_ART[k][0]);
    i.src=hudSticker(PTH_ART[k][1]);i.alt='';t.textContent=PTH_ART[k][0];b.append(i,t);b.onclick=e=>{e.stopPropagation();f();};row.appendChild(b);};
  btn('undo',gkUndo,!arr.undo.length);btn('done',()=>{buzz('tap');gkStop();});gkBar.appendChild(row);
  if(storedIds().length&&gkOff()!==arr.had){const p=document.createElement('div');p.className='gkP';p.appendChild(storedTiles(gkOut));gkBar.appendChild(p);}}
function gkTick(){if(!arr)return;if(scene!=='garden'||visiting||!home){gkStop();return;}
  const held=[decoDrag,bigDrag,vbDrag,petDrag,flDrag].some(d=>d&&d.on),now=performance.now();if(browseY===null)browseY=camY;
  if(flDrag&&flDrag.mv){const v=flDrag.py<SAT+90?-1:flDrag.py>innerHeight-SAB-90?1:0;if(v){scrollSetY(camY+v*3);flDragMove(flDrag);}}   /* at the screen's edge the view moves along */
  if(gkBar.hidden!==held)gkBar.hidden=held;if(!held&&now-gkLook>200){gkLook=now;gkCheck();}
  const T=arr.sel,b=T&&gkBox(T);if(T&&!b&&T.k!=='pet')arr.sel=null;
  if(b&&arr.glide){if(travelTouch)arr.glide=false;else{const goal=clamp(b[1]-b[3]/2+OY-H*.42,0,Math.max(0,TH-H)),d=goal-camY;scrollSetY(Math.abs(d)<1?goal:camY+d*.14);if(Math.abs(d)<1)arr.glide=false;}}
  const dig=T&&T.k==='fl',on=!!b&&!held&&(dig||T.k==='deco'||T.k==='pet'||T.k==='big'&&bigStorable(T.id));if(gkAsk.hidden===on)gkAsk.hidden=!on;if(!on)return;
  const key=dig?'Dig up':'Store';if(key!==gkAskKey){gkAskKey=key;gkAsk.textContent='';const q=document.createElement('button'),im=document.createElement('img');q.type='button';im.alt='';im.src=hudSticker(dig?GK_DIG:BIN_ART(false));q.append(im,key);q.onclick=gkAct;gkAsk.append(q);}
  /* over the thing, under it when the top of the screen is too near; never over the bar */
  const w=gkAsk.offsetWidth,h=gkAsk.offsetHeight,top=SAT+8,low=gkBar.getBoundingClientRect().top-h-6,[cx,y0]=scrXY('garden',b[0],b[1],b[3]),y1=scrXY('garden',b[0],b[1],0)[1];
  let y=y0-h-14;if(y<top)y=y1+14;gkAsk.style.left=Math.round(clamp(cx-w/2,8,innerWidth-w-8))+'px';gkAsk.style.top=Math.round(clamp(y,top,Math.max(top,low)))+'px';}
/* yellow corners round the picked thing; the footprint of a plant in your hand */
function gkMarks(t){if(!arr)return [];const d=flDrag;
  if(d&&d.on)return [{y:d.q.y-.1,d:()=>{dashEll(d.q.x,d.q.y+1,flSmall(d.q.k)?9:11,5,'#fffdf7');flLineDraw(d.q.x,d.q.y,d.q.k,d.q);}}];
  const b=arr.sel&&!(petDrag&&petDrag.on)&&gkBox(arr.sel);return b?ownCorners(b,t):[];}
window.__gk={start:()=>gkStart(),put:id=>{arr.sel={k:'big',id};gkAct();},stop:gkStop,undo:gkUndo,box:()=>arr&&arr.sel&&gkBox(arr.sel)};   /* tests */
