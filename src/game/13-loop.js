/* ================= loop ================= */
// hit by a water balloon: clothes and hair turn darker and a little blue, like soaked fabric
const wetCache=new WeakMap();
function wetLook(look){if(!look)return look;let w=wetCache.get(look);if(!w){const d=c=>/^#[0-9a-f]{6}$/i.test(c||'')?mix(c,'#1d3557',.3):c;
  w=Object.assign({},look,{hairColor:d(look.hairColor),top:d(look.top),bottomColor:d(look.bottomColor)});wetCache.set(look,w);}return w;}
function wetL(p){const gh=ghosts[p.id];return gh&&gh.wetUntil>performance.now()&&!p.swim?wetLook(p.look):p.look;}
let last=performance.now(),uiTick=0;
let mySay=null, sayN=0;
const chatIn=document.getElementById('chatIn'), bubBox=document.getElementById('bubbles');let typingAt=0;
chatIn.addEventListener('input',()=>{typingAt=performance.now();});chatIn.addEventListener('blur',()=>{typingAt=0;});
document.getElementById('chatbar').addEventListener('submit',e=>{e.preventDefault();const t=cleanText(chatIn.value.trim().slice(0,80));if(!t)return;
  sayN++;mySay={n:sayN,t,until:performance.now()+6000+t.length*60};chatIn.value='';   // the field keeps focus: you can write on
  logChat({t:Date.now(),n:me().name||'Me',text:t,me:true});Voice.say(t);});
/* a spot in a place, in CSS px on the page (without the slide while you type, `chatShift`) */
/* up = game pixels above that spot (a head, a bubble) */
function scrXY(sc,x,y,up){y-=up||0;return sc==='group'?[(grpOX+x)*S,(grpOY+y)*S]:sc==='thought'?[(gxOX+x)*S,(gxOY+y)*S]:sc==='island'?[(IX+x)*S,(IY+y)*S]:sc==='house'?[(RX+x)*S,(RY+y)*S]:[(VX+x)*S,(OY+y-camR)*S];}
function drawBubbles(){
  const now=performance.now(), items=[];
  const sc=scene==='house'?'house':scene==='island'?'island':scene==='thought'?'thought':scene==='group'?'group':'garden';
  const toS=(x,y,up)=>scrXY(sc,x,y,up);
  /* sitting at the desk: the bubble goes above the computer, not over the chair */
  const myLift=deskSit&&sc==='house'?34:potLift(myPot());
  if(mySay&&mySay.until>now) items.push({id:'me',x:av.x,y:av.y,t:mySay.t,lift:myLift});
  else if(fishSay&&fishSay.until>now&&(sc==='garden'||sc==='house'&&hroom===4)) items.push({id:'me',x:av.x,y:av.y-(av.kh||0)-(fish&&fish.ph==='show'?22:0),t:fishSay.t});
  else if(document.activeElement===chatIn&&chatIn.value.trim()&&now-typingAt<5000) items.push({id:'me~ty',x:av.x,y:av.y,ty:true,lift:myLift});
  livePeers().forEach(p=>{if(p.scene!==sc)return;const py=p.y,lift=p.dk?34:potLift(p.pt);if(p.say)items.push({id:p.id,x:p.x,y:py,t:p.say,lift});else if(p.typing)items.push({id:p.id+'~ty',x:p.x,y:py,ty:true,lift});});
  if(sc==='garden')porchBubbles(items);   /* the neighbour on your porch bench */
  if(sc==='house'&&hroom===5)cafeBubbles(items);   // Ida, when she takes your order
  if(sc==='house'&&(hroom===5||hroom===4))townBubbles(items,hroom===5?'cafe':'forest');   // the residents speak
  if(sc==='house'&&hroom===4){caveBubbles(items);elfBubbles(items);}   // and the Neanderthals, and an elf
  const keep=new Set(),laid=[];
  (sc==='house'&&hroom===4?wdOneBubble(items):items).forEach(it=>{keep.add(it.id);let el=bubBox.querySelector(`[data-b="${it.id}"]`);
    if(!el){el=document.createElement('div');el.className=it.ty?'bub bty':'bub';el.dataset.b=it.id;if(it.ty){el.innerHTML=PENCIL+'<i></i><i></i><i></i>';el.setAttribute('aria-label','is typing');}bubBox.appendChild(el);}
    if(!it.ty&&el.textContent!==it.t){el.textContent=it.t;el._w=0;}
    if(!el._w){el._w=el.offsetWidth/2+6;el._ow=el.offsetWidth;el._oh=el.offsetHeight;}
    // anchored at its bottom centre, on whole pixels (a -50% transform would leave half pixels and blur the text)
    const [x,y]=toS(it.x,it.y,(it.id==='me'?30:36)+(it.lift||0));const lx=Math.round(clamp(x,el._w,Math.max(el._w,innerWidth-el._w))-el._ow/2);let ty=Math.round(y-el._oh+chatShift);
    // the box is kept on screen, the tail stays above whoever speaks (Vera, 8 Dec 2026: it pointed at a plant)
    el.style.setProperty('--tx',Math.round(clamp(x-lx,12,el._ow-12))+'px');
    // never on top of the little prompt bubble: a speech bubble moves up above it (at least 4 game pixels apart)
    if(promptEl.classList.contains('pin')&&!promptEl.hidden&&!chatOpen()){const pl=parseFloat(promptEl.style.left)||0,pt=parseFloat(promptEl.style.top)||0,pw=promptEl.offsetWidth,gap=Math.round(4*S);
      if(lx<pl+pw+gap&&lx+el._ow>pl-gap&&ty<pt+promptEl.offsetHeight+gap&&ty+el._oh+20>pt-gap)ty=Math.round(pt-gap-20-el._oh);}
    // two people side by side: the second bubble stands above the first, so both can be read (Sisi, 25 Dec 2026)
    for(const q of laid)if(!it.ty&&lx<q[2]+4&&lx+el._ow>q[0]-4&&ty<q[3]+14&&ty+el._oh+14>q[1])ty=q[1]-14-el._oh;
    if(!it.ty){laid.push([lx,ty,lx+el._ow,ty+el._oh]);laid.sort((a,b)=>b[1]-a[1]);}
    el.style.left=lx+'px';el.style.top=ty+'px';});
  [...bubBox.children].forEach(el=>{if(!keep.has(el.dataset.b))el.remove();});
}
function frame(now){
  if(zoomN&&zoomWhere()!==zoomFor)zoomN=0;   // each place (garden, forest) starts unzoomed
  if(started&&scaledFor!==scaleKey())resize(); // entering or leaving the cottage: its own scale
  flBtnTick();rmTick();
  {const fo=scene==='house'&&hroom===4;if(fo!==document.body.classList.contains('inforest'))document.body.classList.toggle('inforest',fo);}
  {const ic=scene==='house'&&hroom===5;if(ic!==document.body.classList.contains('incafe'))document.body.classList.toggle('incafe',ic);if(!ic)promptPin(null);}   // the café dresses the buttons in its own wood
  const dt=Math.min(.05,(now-last)/1000);last=now;tapBufTick();const t=Math.max(0,(now-t0)/1000);   // the first frame can come a moment before t0: never negative
  frameT=t;
  // while a book is being dragged the garden behind the bookshelf stays still, so the drag runs smoothly
  bigApply();abedTick();bakeTick();gpTick();gpAskTick();vbTick();pthTick();gsTick();update(dt,t);dgTick(dt);dvTick(dt);travelTick();   /* the big garden things where you dragged them (10-coins.js) */updateAlpaca(dt);potTick(now);if(!bkDragged&&!(arcM.classList.contains('show')&&arcM.classList.contains('full'))&&!dvOn()){render(t);drawVoyFade();juiceFrame(t);present();}chatViewTick(dt);drawBubbles();whTick(now);hovFrame();reelCardFrame();processActs();sendPresence(now);tickLive(now);
  uiTick+=dt;if(waterFx)refreshLabels();if(uiTick>.5){uiTick=0;refreshLabels();paintCoins();edgeTint();markSeen();if(!editing)updateDialog(false);}
  requestAnimationFrame(frame);
}
function isWater(x,y){if(poolIce())return false;if(!av.swim&&x>BOARD.x0-2&&Math.abs(y-BOARD.y)<4)return false;return x>POOL.x0+3&&x<POOL.x1-3&&y>POOL.y0+5&&y<POOL.y1-2;}
function startHop(tx,ty,o){const d=Math.hypot(tx-av.x,ty-av.y);if(d<4&&!o)return;   /* o = a jump with its own height and time (jumpTo, 10-leap.js) */
  av.hop=hopLast=Object.assign({n:hopN=hopN%999+1,at:performance.now(),t:0,fx:av.x,fy:av.y,tx,ty,h:Math.min(34,9+d*.13),d:Math.min(.85,.32+d/420),in:jumpPlace()},o);av.target=null;av.run=false;av.moving=false;av.back=ty<av.y-Math.abs(tx-av.x);if(Math.abs(tx-av.x)>2)av.dir=tx>av.x?1:-1;
  if(scene==='garden')for(let i=0;i<5;i++)spawn({kind:'puff',x:av.x+(Math.random()*8-4),y:av.y-1,vy:-5,life:.35});try{Sfx.hop(o?.3:1);}catch(e){}}
function startJump(tx,ty,high){av.jump={t:0,fx:av.x,fy:av.y,tx:clamp(tx,POOL.x0+8,POOL.x1-8),ty:clamp(ty,POOL.y0+9,POOL.y1-5),h:high?22:10,d:high?.75:.45};av.target=null;av.run=false;}
function splash(x,y,n,vol,big){Sfx.splash(big===undefined?n>=20:big,vol===undefined?(n<10?.35:1):vol);for(let i=0;i<n;i++)spawn({kind:'splash',x:x+(Math.random()*10-5),y:y-2,vx:(Math.random()-.5)*50,vy:-30-Math.random()*30,floor:y,life:.8});}
function update(dt,t){
  if(voy){updateVoyage(dt);if(scene==='island'||scene==='thought')islandSparkTick(dt);return;}
  toysTick(dt);
  zooTick(dt);iceSim();
  /* in the air first: whatever you were on your way to (seesaw, slide ...) waits until you have landed */
  if(av.hop&&(av.hop.in!==jumpPlace()||av.jump||riding&&!av.hop.leap||slide))av.hop=null;
  if(av.hop){const J=av.hop;J.t+=dt/J.d;const k=Math.min(1,J.t);av.x=J.fx+(J.tx-J.fx)*k;av.y=J.fy+(J.ty-J.fy)*k;av.moving=false;
    if(k>=1){if(J.leap&&!J.go)leapLand();av.hop=null;av.land=.14;if(scene==='garden')for(let i=0;i<7;i++)spawn({kind:'puff',x:av.x+(Math.random()*12-6),y:av.y-1,vy:-4,life:.4});}
    updateCat(dt);return updateRest(dt,t);}
  if(pendSlide&&!slide){const [bx,by]=slBase();if(Math.hypot(av.x-bx,av.y-by)<8){pendSlide=false;av.target=null;slide={ph:'climb',t:0};}else if(!av.target)pendSlide=false;}
  if(slide&&scene==='garden'){updateSlide(dt);updateCat(dt);return updateRest(dt,t);}
  if(scene==='garden'&&updateSwing(dt)){updateCat(dt);return updateRest(dt,t);}
  if(wsSim(dt)){updateCat(dt);return updateRest(dt,t);}
  if(knock&&scene==='garden'){updateKnock(dt);updateCat(dt);return updateRest(dt,t);}
  if(fling&&scene!=='garden'){fling=null;av.kh=0;}
  if(fling){updateFling(dt);updateCat(dt);return updateRest(dt,t);}
  if(carSim(dt)){updateCat(dt);return updateRest(dt,t);}
  if(trampSim(dt)){updateCat(dt);return updateRest(dt,t);}
  if(fireSim(dt)){updateCat(dt);return updateRest(dt,t);}
  if(hamSim(dt)||climbSim(dt)){updateCat(dt);return updateRest(dt,t);}
  if(scene==='garden'&&vgPullSim(dt)){updateCat(dt);return updateRest(dt,t);}   // pulling a crop out of the bed
  if(av.land>0)av.land=Math.max(0,av.land-dt);
  if(av.jump&&scene==='garden'){const J=av.jump;J.t+=dt/J.d;const k=Math.min(1,J.t);av.x=J.fx+(J.tx-J.fx)*k;av.y=J.fy+(J.ty-J.fy)*k;av.moving=false;
    if(k>=1){av.jump=null;av.swim=true;splash(av.x,av.y-6,riding?28:J.h>15?22:12,undefined,riding||undefined);}
    updateCat(dt);return updateRest(dt,t);}
  leapCheck();jumpCheck();if(av.hop){updateCat(dt);return updateRest(dt,t);}
  {const q=av.target;if(q&&!drive&&scene==='garden'){const d=Math.hypot(q.x-av.x,q.y-av.y);if(!(d>q.bd-1)){q.bd=d;q.bt=0;}else if((q.bt+=dt)>.8)av.target=null;}}   // no nearer for a while: something is in the way, stop shuffling in front of it
  let dx=0,dy=0;
  if(keys.arrowleft||keys.a)dx-=1;if(keys.arrowright||keys.d)dx+=1;if(keys.arrowup||keys.w)dy-=1;if(keys.arrowdown||keys.s)dy+=1;
  if(av.water>0){dx=dy=0;}
  else if(!dx&&!dy&&av.target){const tx=av.target.x-av.x,ty=av.target.y-av.y,dd=Math.hypot(tx,ty);if(dd<1.2){const cb=av.target.onArrive;av.target=null;av.run=false;if(cb)cb();if(!av.target){av.vx=av.vy=0;}}/* at the end of the way: stand still (waypoints keep the pace) */else{dx=tx/dd;dy=ty/dd;}}
  const len=Math.hypot(dx,dy); av.moving=false;
  // standing still: face the viewer (the back view is only for walking away, watering or throwing upwards)
  if(len===0&&av.water<=0&&performance.now()>(av.backHold||0)&&!slide)av.back=false;
  /* acceleration and friction (Sisi, 12 Dec 2026, gamedev-cheatsheet "acceleration and friction"): the velocity moves toward
     input x top speed: full speed in about 0.15 s, to a stop in about 0.1 s when nothing is held, braking twice as hard when
     the input turns against the way you are going, and both rates halved where you have no ground under your feet (here:
     swimming; hops, jumps and flings are steered by their own curves). Tap-to-walk brakes in time to stop on its target.
     Anything that puts the avatar somewhere else (sitting down, a door, a seesaw) also stops it dead. */
  if(av.vx===undefined||Math.abs(av.x-(av.lx??av.x))>3||Math.abs(av.y-(av.ly??av.y))>3){av.vx=0;av.vy=0;}   // a jump of more than 3 px between frames: put somewhere else
  const top=(av.swim?38:drive?88:riding?(av.run?185:112):(av.run?150:70)*potSpd(av.run)),air=av.swim?.5:1,ice=!av.swim&&onIce(av.x,av.y),acc=top/.15*air*(ice?.35:1),fric=top/.10*air*(ice?.16:1);   // on the frozen pool you glide
  if(len>0&&!av.target&&leapPush(dt,dx/len,dy/len)){updateCat(dt);return updateRest(dt,t);}
  const held=!!(keys.arrowleft||keys.a||keys.arrowright||keys.d||keys.arrowup||keys.w||keys.arrowdown||keys.s);
  let ux=0,uy=0,want=0;if(len>0){ux=dx/len;uy=dy/len;want=top;
    if(!held&&av.target){const dd=Math.hypot(av.target.x-av.x,av.target.y-av.y);want=Math.min(top,Math.sqrt(2*fric*dd)+6);}}
  if(!held&&av.target&&len>0){   // walking to a tapped spot: the path is planned for sharp turns, so only the speed ramps,
    const cur=Math.hypot(av.vx,av.vy),ns=want>cur?Math.min(want,cur+acc*dt):Math.max(want,cur-fric*dt);av.vx=ux*ns;av.vy=uy*ns;}   // the heading follows the path
  else{const wx=ux*want,wy=uy*want,ddx=wx-av.vx,ddy=wy-av.vy,dl=Math.hypot(ddx,ddy),against=len>0&&(av.vx*ux+av.vy*uy)<0;
    const step=(len===0?fric:against?acc*2:acc)*dt;if(dl<=step){av.vx=wx;av.vy=wy;}else{av.vx+=ddx/dl*step;av.vy+=ddy/dl*step;}}
  const spd=Math.hypot(av.vx,av.vy);
  if(spd>.5){
    const mx0=av.vx/spd,my0=av.vy/spd,fx=len>0?ux:mx0,fy=len>0?uy:my0;if(Math.abs(fx)>.2)av.dir=fx>0?1:-1;
    const nx=av.x+av.vx*dt,ny=av.y+av.vy*dt;let mx=false,my=false;
    if(drive&&!drive.tr&&isWater(nx,ny)){av.vx=av.vy=0;av.target=null;av.lx=av.x;av.ly=av.y;updateCat(dt);return updateRest(dt,t);}   /* the tractor stops at the water */
    if(scene==='garden'&&!av.swim&&isWater(nx,ny)){av.vx=av.vy=0;startJump(nx+fx*10,ny+fy*10,false);return updateRest(dt,t);}
    if(scene==='garden'&&av.swim&&!isWater(nx,ny)){av.swim=false;splash(av.x,av.y-4,6);}
    // standing inside something (it can happen when a scene changes around you): let the avatar walk out
    const rig=drive&&drive.tr&&scene==='garden',stuck=!rig&&blocked(av.x,av.y),blocked1=(x,y)=>rig?rigWorse(av.x,av.y,x,y):blocked(x,y),ox=av.x,oy=av.y;
    if(stuck||!blocked1(nx,av.y)){av.x=nx;mx=true;}else av.vx=0; if(stuck||!blocked1(av.x,ny)){av.y=ny;my=true;}else av.vy=0;
    if(rig&&spd>25&&!(mx&&my))gagBump(av.x,av.y);   /* the hive, a tree (10-gags.js) */
    if(rig&&mx&&my)drive.stk=Math.max(0,(drive.stk||0)-dt*.2);   // a tractor edges past a corner, but not for ever
    if(!mx&&!my&&av.target&&len>0){const sp=spd*dt,sx=av.x+uy*sp,sy=av.y-ux*sp;const aside=rig?(drive.stk=(drive.stk||0)+dt)<1.2&&[[sx,sy],[av.x-uy*sp,av.y+ux*sp]].find(p=>!blocked1(...p)):!blocked(sx,sy)&&[sx,sy];
      if(aside){[av.x,av.y]=aside;}
      else{const tg=av.target;av.target=null;av.vx=av.vy=0;if(Math.hypot(tg.x-av.x,tg.y-av.y)<3&&tg.onArrive)tg.onArrive();}}   // right in front of it: that counts as there
    if(!mx&&!my&&!av.target&&len>0&&scene==='house'&&hroom===0)mx=rmSlide(ux,uy,spd*dt);   // the room's walls are slanted (03-room.js)
    if(drive&&drive.tr&&scene==='garden'&&!alpGagHold())alpSolid(ox,oy,26,av.vx,av.vy);   // Mochi is solid (10-car.js)
    av.moving=(mx||my)&&spd>4&&!(ice&&len===0);   // gliding on the ice with nothing held: standing still, feet together
    if(Math.abs(fy)>.3&&len>0)av.back=fy<0;
    if(av.run&&av.moving&&Math.random()<dt*14&&scene==='garden')spawn({kind:'puff',x:av.x-fx*4+(Math.random()*4-2),y:av.y-1,vy:-4,life:.35});
  }else{av.vx=0;av.vy=0;}
  av.lx=av.x;av.ly=av.y;
  window.__avPos=()=>[Math.round(av.x*10)/10,Math.round(av.y*10)/10,Math.round(av.vx||0),Math.round(av.vy||0),av.target?[Math.round(av.target.x),Math.round(av.target.y)]:null,scene];   // tests: where you are and how fast
  if(av.swim&&av.moving&&Math.random()<dt*10)spawn({kind:'splash',x:av.x+(Math.random()*12-6),y:av.y-8,vx:(Math.random()-.5)*16,vy:-14,floor:av.y-7,life:.4});
  if(scene==='garden'&&av.moving&&!av.swim&&grAt(av.x,av.y)===2&&Math.random()<dt*9)spawn({kind:'splash',x:av.x+(Math.random()*8-4),y:av.y-1,vx:(Math.random()-.5)*16,vy:-14,floor:av.y,life:.35});   /* wading through water you laid */
  updateCat(dt);
  return updateRest(dt,t);
}
function updateRest(dt,t){
  lawnUpdate();   // the mower cuts what's under it (10-lawn.js)
  if(scene==='house'){houseUpdate(dt,t);shibaUpdate(dt);return;}
  if(scene==='island'){isleUpdate(dt,t);islandSparkTick(dt);return;}
  if(scene==='thought'){gxUpdate(dt,t);islandSparkTick(dt);return;}
  if(scene==='group'){grpUpdate(dt);islandSparkTick(dt);return;}
  if(av.x>55&&av.x<65&&av.y<(gsty().house==='pavilion'&&!houseKind()?160:150.5)){if(riding)dismount();enterHouse();return;}
  fishUpdate(dt);coinsUpdate(dt);petsUpdate(dt);gagTick(dt);   /* little surprises (10-gags.js) */
  setPrompt(av.x>46&&av.x<74&&av.y<172&&!editing?'Go inside':null,'↑');
  smokeT+=dt;const smk=houseSmokeAt();if(smk&&smokeT>.45){smokeT=0;spawn({kind:'smoke',x:smk[0]+Math.random()*2,y:smk[1],vx:3+Math.random()*3,vy:-6-Math.random()*3,life:2.2});}
  let best=null,bd=1e9;
  for(const p of projects()){const [px,py]=posOf(p),s=scaleOf(p),d=Math.hypot(av.x-px,(av.y-py)*1.1),lim=(p.kind==='tree'?24:21)+(s-1)*8;if(d<lim&&d<bd){bd=d;best=p;}}
  for(const b of skills()){const [bx,by]=posOf(b),qx=clamp(av.x,bx-BED_W/2,bx+BED_W/2),qy=clamp(av.y,by-BED_H/2,by+BED_H/2),d=Math.hypot(av.x-qx,av.y-qy)*2;if(d<20&&d<bd){bd=d;best=b;}}
  gardenCam(dt);   // up and down (10-travel.js)
  {const cxT=compactFarm()?Math.max(0,(CW-W)/2):W<CW?clamp(av.x-W/2,0,CW-W):0;camXf+=(cxT-camXf)*Math.min(1,dt*5);}   // zoomed in: the view follows you sideways
  active=moving?null:best;
  if(active!==lastActive){
    lastActive=active; if(active)placeDialog(); dlg.classList.toggle('show',!!active);
    document.getElementById('title').style.opacity=active?0:1;
    if(active){ if(logPlant===active&&dDidIn.value.trim()){/* same plant came back while you are typing: keep your text */} else {logPlant=null;updateDialog(true);} if(pendingEdit===active.id){pendingEdit=null;openEdit(active);}}
    else if(document.activeElement!==dDidIn) editing=false;
    refreshLabels();
  }
  if(av.water>0){
    av.water-=dt;const p=av.pourFor;
    if(p&&waterFx&&waterFx.p===p){const c=canPose(waterFx);
      if(c.pouring){let n=dt*75;while(n>0){if(Math.random()<n)spawn({kind:'drop',x:c.tip[0]+(Math.random()*2-1),y:c.tip[1]+Math.random()*2,vx:c.m*(6+Math.random()*10)+(Math.random()*8-4),vy:6+Math.random()*14,floor:c.py-1+Math.round(Math.random()*3-1),life:2});n-=1;}}
      if(!waterFx.done&&c.e>=1.9){waterFx.done=true;if(waterFx.grow>p.progress){p.progress=waterFx.grow;burst(p,8);persist();}bounceAt[p.id]=performance.now();Sfx.grow();
        const base=p.bed?c.py+BED_H/2-2:c.py;
        spawn({kind:'ring',x:c.px,y:base,r:p.bed?16:11,life:.7});spawn({kind:'ring',x:c.px,y:base,r:p.bed?10:7,life:.5});
        for(let i=0;i<14;i++)spawn({kind:'spark',x:c.px+(Math.random()*26-13),y:c.top+Math.random()*(base-c.top)-2,vy:-10-Math.random()*10,life:.8+Math.random()*.5});
        for(let i=0;i<3;i++)spawn({kind:'pop',x:c.px-6+i*6,y:c.top-2-(i%2)*3,vy:-9-i*2,life:1.1});}}
    if(av.water<=0){av.water=0;av.pourFor=null;waterFx=null;refreshLabels();}
  }
  sprayT+=dt;if(sprayT>.07&&!iceOn()&&!gsty().well&&!gsty().basin&&!gsty().birdbath&&!gsty().waterFeature){sprayT=0;spawn({kind:'spray',x:FOUNT.x,y:FOUNT.y-25,vx:(Math.random()-.5)*16,vy:-10-Math.random()*8,floor:FOUNT.y-17,life:2});}
  petalT+=dt;
  if(petalT>.8){petalT=0;projects().filter(p=>p.kind==='plum'&&stageOf(p)===4&&waterOf(p)>=35).forEach(p=>{const [px,py]=posOf(p),s=scaleOf(p);spawn({kind:'petal',x:px+(Math.random()*16-8)*s,y:py-(18+Math.random()*8)*s,vx:4+Math.random()*4,vy:5,floor:py+6,life:6});});}
  parts.forEach(q=>{
    q.age+=dt;
    if(q.kind==='drop'){q.vy+=200*dt;q.y+=q.vy*dt;if(q.vx)q.x+=q.vx*dt;if(q.y>=q.floor){q.age=q.life;for(let i=0;i<2;i++)spawn({kind:'splash',x:q.x,y:q.floor,vx:(Math.random()-.5)*30,vy:-20,floor:q.floor+1,life:.3});}}
    else if(q.kind==='spray'||q.kind==='splash'){q.vy+=70*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>=q.floor)q.age=q.life;}
    else if(q.kind==='spark'||q.kind==='puff'||q.kind==='pop'){q.y+=q.vy*dt;}
    else if(q.kind==='clip'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=70*dt;}
    else if(q.kind==='heart'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vx*=.97;}
    else if(q.kind==='cloth'){q.vy+=170*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}
    else if(q.kind==='clod'){if(q.y<q.floor){q.vy+=320*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;if(q.y>=q.floor){q.y=q.floor;q.vx=0;q.vy=0;}}}   /* soil thrown up by a pulled crop: it lands and lies there a moment */
    else if(q.kind==='leaf'){q.vy=Math.min(q.vy+90*dt,22);q.x+=(q.vx+Math.sin(q.age*9)*14)*dt;q.y+=q.vy*dt;if(q.y>=q.floor)q.age=q.life;}
    else if(q.kind==='powder'){q.vy+=84*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}
    else if(q.kind==='balloon'){const k=Math.min(1,q.age/q.life);q.x=q.sx+(q.tx-q.sx)*k;q.y=q.sy+(q.ty-q.sy)*k-Math.sin(Math.PI*k)*22;if(k>=1&&!q.done){q.done=1;q.age=q.life;q.onHit&&q.onHit();}}
    else if(q.kind==='smoke'){q.x+=q.vx*dt;q.y+=q.vy*dt;}
    else if(q.kind==='coin'){q.vy+=46*dt;q.x+=q.vx*dt;q.y+=q.vy*dt;}
    else if(q.kind==='petal'){q.x+=q.vx*dt+Math.sin(q.age*3)*.15;q.y+=q.vy*dt;if(q.y>=q.floor)q.age=q.life;}
  });
  parts=parts.filter(q=>q.age<q.life);
  flies.forEach(f=>{
    f.next-=dt;
    // each little flier belongs to one plant and only circles that plant; it never crosses the garden
    const all=items();let p=all.find(q=>q.id===f.pid);
    if(!p){const ok=all.filter(q=>stageOf(q)>=3&&waterOf(q)>=35&&!weedsOf(q)),pool=ok.length?ok:all;p=pool.length?pick(pool):null;f.pid=p?p.id:null;f.next=0;
      if(p){const [px,py]=posOf(p);f.x=px;f.y=py-plantTop(p)-6;}}
    f.hide=!p;if(!p)return;
    if(f.next<=0){const [px,py]=posOf(p);f.tx=px+(Math.random()*20-10);f.ty=py-plantTop(p)-4-Math.random()*8;f.next=1.5+Math.random()*2.5;}
    f.x+=(f.tx-f.x)*dt*.8;f.y+=(f.ty-f.y)*dt*.8+Math.sin(t*4+f.ph)*.25;
  });
  clouds.forEach(cl=>{cl.x+=cl.v*dt;if(cl.x>W+30)cl.x=-30;});
}
function render(t){
  X=g;
  if(scene==='house'){renderHouse(t);return;}
  if(scene==='island'){renderIsland(t);return;}
  if(scene==='thought'){renderGx(t);return;}
  if(scene==='group'){renderGrp(t);return;}
  // the view moves in step with you (Sisi, 8 Dec 2026: "it flickers", "bumpy"): rounding the view and you each on their own let
  // you shake by a pixel against the world while walking; rounding the view's offset from you keeps you both on the same pixels
  const cr=clamp(camRound(camY,av.y,'gy'),0,Math.max(0,TH-H)),cxr=W<CW?clamp(camRound(camXf,av.x,'gx'),0,CW-W):0; if(cr!==camR||cxr!==camXr){camR=cr;camXr=cxr;VX=OX-camXr;worldEl.dataset.cam=`translate(${snapPx(-camXr*S)},${snapPx(-camR*S)})`;if(!zoomBusy)worldEl.style.transform=worldEl.dataset.cam;updateJump();
    // the garden's name never shows cut in half: once the view has scrolled into it, it waits above until you are back at the top
    const tt=document.getElementById('title');tt.classList.toggle('cut',zoomN>0||camR*S>(parseFloat(tt.style.top)||0)+2);   /* zoomed in: the name waits (it would crowd the treehouse, Vera) */}
  g.fillStyle='#7dc46c';g.fillRect(0,0,W,H);   // never draw on top of the last frame: if the background went missing, no trails
  g.drawImage(bg,-camXr,-camR);
  if(!['neon','fairy','gothic','savanna'].includes(gsty().back)){clouds.forEach(cl=>drawCloud(cl.x,cl.y-camR,cl.s));
  drawRainbow(t,skyState().night);}
  g.save();g.translate(VX,OY-camR);
  if(moving&&moveHover){const ok=canPlace(moving,moveHover.x,moveHover.y),x=Math.round(moveHover.x),y=Math.round(moveHover.y);g.globalAlpha=.5;
    if(moving.bed){R(x-BED_W/2,y-BED_H/2,BED_W,BED_H,ok?'#8f5a38':'#e8506c');}else{ell(x,y,9,3,ok?'#ffffff':'#e8506c');R(x,y-10,1,10,ok?'#ffffff':'#e8506c');}g.globalAlpha=1;}
  if(av.target&&!av.target.plant){const tx=Math.round(av.target.x),ty=Math.round(av.target.y);R(tx-2,ty,1,1,'#fff');R(tx+2,ty,1,1,'#fff');R(tx,ty-1,1,1,'#fff');R(tx,ty+1,1,1,'#fff');}
  const list=projects().map(p=>({y:posOf(p)[1],d:()=>withBounce(p,posOf(p)[1],()=>drawPlant(p,t))})).concat(skills().map(b=>({y:posOf(b)[1]+BED_H/2-2,d:()=>withBounce(b,posOf(b)[1]+BED_H/2,()=>drawBed(b,t))})));
  drawPool(t);drawPond(t);gsLife(t);drawVegSoil(t);drawLawn();drawGroundCoins(t);
  decoItems(t).forEach(o=>list.push(o));
  lvItems(t).forEach(o=>list.push(o));   /* level rewards (12-levels.js) */
  toyItems(t,skyState().night>.3).forEach(o=>list.push(o));
  zooItems(t,skyState().night>.3).forEach(o=>list.push(o));
  whimItems(t,skyState().night>.3).forEach(o=>list.push(o));
  dvIdleDuck(t);dvItems(t).forEach(o=>list.push(o));   /* Duck Dive at the pool (10-dive.js) */
  pbItems(t).forEach(o=>list.push(o));   /* the robin with an envelope (10-postbird.js) */
  REEDS.forEach(([x,y,i])=>list.push({y,d:()=>drawReeds(x,y,i,t)}));
  list.push({y:BUCKET.y,d:()=>drawBucket(t)});
  list.push({y:GRILL.y,d:()=>drawGrill(t)});
  vegItems(t).forEach(o=>list.push(o));
  treeItems().forEach(o=>list.push(o));   /* the farm's trees and bushes: in front of whoever stands behind them (10-veg.js) */
  fwFold();giftLook();ltrLook();floraItems(t).forEach(o=>list.push(o));   // the plants you sowed (10-flora.js)
  lawnItems(t).forEach(o=>list.push(o));
  digItems(t).forEach(o=>list.push(o));   /* the shovel's dig spot (03-barn.js) */   // the wild patches (10-lawn.js)
  list.push({y:FOUNT.y,d:()=>drawFountain(t)});
  list.push({y:SL.y,d:()=>drawSlide(t)});
  list.push({y:WS.y,d:()=>drawSeesaw(t)});
  if(!lineOff()){for(let r0=0;r0<lineRows();r0++)list.push({y:CLN.rows[r0],d:()=>drawLineRow(r0,t)});
  list.push({y:CLN.by,d:()=>drawBasket()});}
  list.push({y:COMP.y,d:()=>drawCompost(t)});
  if(alpIdle())list.push({y:alp.y,d:()=>alpDrawHere(t)});
  rdPondItems(t).forEach(o=>list.push(o));   /* the duckling on the pond (10-ride.js) */
  abedItems().concat(ownMark(t)).forEach(o=>list.push(o));   /* Mochi's bed; the frame round a thing you were led to (10-coins.js) */
  gpItems(t).forEach(o=>list.push(o));   /* the games in the garden (10-places.js) */
  bakeItems(t).forEach(o=>list.push(o));   /* the bakehouse (10-bake.js) */
  gagItems(t).forEach(o=>list.push(o));   /* little surprises (10-gags.js) */
  petItems(t).forEach(o=>list.push(o));   /* your animals (10-pets.js) */
  alpFeedItems(t).forEach(o=>list.push(o));   /* a vegetable pulled from the crate for Mochi (10-alpaca.js) */
  list.push({y:HB,d:()=>drawHome(t)});porchItems(t).forEach(o=>list.push(o));   /* your house and its porch (10-house.js) */
  const myLook=meLook(), blink=(t%4)<.12;
  loveTick();loveItems().forEach(o=>list.push(o));   /* two in a hug or a kiss are drawn together (10-love.js) */
  duScene();duItems().forEach(o=>list.push(o));   /* rock, paper, scissors (10-duel.js) */
  if(loveHas(null)||duIn(null)){}
  else if(av.jump){const J=av.jump,k=Math.min(1,J.t);list.push({y:gsty().fence==='lattice'?av.y:9999,d:()=>riding?drawRider(av.x,av.y-Math.sin(Math.PI*k)*J.h,av.dir||1,myLook,true,t,null,passengerOf(myPeer())):drawAvatar(g,av.x,av.y-Math.sin(Math.PI*k)*J.h,myLook,{frame:1,back:false,blink:false,t,shadow:false})});}
  else if(av.hop){const J=av.hop,k=Math.min(1,J.t),lift=Math.sin(Math.PI*k)*J.h;
    list.push({y:av.y,d:()=>hopShadow(av.x,av.y,lift,J.h,riding)});
    list.push({y:gsty().fence==='lattice'?av.y:9999,d:()=>riding?drawRider(av.x,av.y-lift,av.dir||1,myLook,true,t,null,passengerOf(myPeer()),rdDuckOn):drawAvatar(g,av.x,av.y-lift,myLook,{pk:'me',pot:myPot(),frame:k<.5?2:1,back:av.back,blink:false,t,shadow:false})});}
  else if(passOf&&peerById(passOf)){}
  else if(av.swim&&riding) list.push({y:av.y,d:()=>drawRiderSwim(av.x,av.y,av.dir||1,myLook,av.moving,t,null,passengerOf(myPeer()))});
  else if(av.swim) list.push({y:av.y,d:()=>drawSwimmer(av.x,av.y,myLook,{t,moving:av.moving,back:av.back,blink})});
  else if(slide){}
  else if(wsSeat!==null){}   // drawn on the seesaw
  else if(mySeat===null&&riding) list.push({y:av.y,d:()=>drawRider(av.x,av.y,av.dir||1,myLook,av.moving,t,null,passengerOf(myPeer()),rdDuckOn)});
  else if(drive) list.push({y:av.y,d:()=>drawCarDriven(av.x,av.y,carDir(),meLook(),t,skyState().night>.3,blink||!!alpGag&&alpGag.ph>1)}),list.push(...fldMine()),alpGag&&list.push({y:Math.max(av.y,alp.y)+.3,d:()=>alpGagDraw(t)});
  else if(fireSeat!==null){}   // drawn on the log by the campfire
  else if(hamOn||climb){}   // in the hammock, on the treehouse ladder
  else if(vgPullDrawing()) list.push(vgPullAvatar(t,myLook));   // pulling a crop, then on your bottom
  else if(mySeat===null&&myFlip()) list.push({y:av.y,d:()=>trDraw(av.x,av.y-av.kh,myWetUntil>performance.now()?wetLook(myLook):myLook,myFlip(),'me',myPot(),t)});   // a somersault on the trampoline
  else if(mySeat===null) list.push({y:av.y,d:()=>withTurn(myFl(),av.x,av.y-(av.kh||0),()=>{const kn=knock||fling,up=tramp&&tramp.t>.12&&tramp.t<.88,rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):up?1:0;
    // squash a little on landing after a leap
    const sq=av.land>0?av.land/.14:0;if(sq){g.save();g.translate(av.x,av.y);g.scale(1+sq*.22,1-sq*.22);g.translate(-av.x,-av.y);}
    drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0)-(av.kh||0),myWetUntil>performance.now()&&!av.swim?wetLook(myLook):myLook,{pk:'me',pot:kn?'':myPot(),run:rn||!!kn,frame:kn?1:fr,back:av.back,blink:blink||!!kn,can:!gun&&!rn&&!kn&&!tramp&&!visiting&&!!active&&av.water<=0,pour:false,happy:av.water>0&&av.water<.7||!!tramp,heart:visiting?null:moodColor(gardenAvg(home)),t,shadow:!kn&&!tramp});if(sq)g.restore();})});
  if(fling&&fling.ph==='head')list.push({y:av.y+.2,d:()=>dizzyStars(av.x,av.y,t)});
  if(hasCat()) list.push({y:cat.y,d:()=>drawCat(t)});
  livePeers().forEach(p=>{if(p.scene==='garden'&&p.cr>32&&p.tl)list.push(...fldItems(p.x,p.y,p.cr===33?1:-1,p.tl,false));});   /* a friend's tractor tool */
  livePeers().filter(p=>p.scene==='garden'&&!loveHas(p.id)&&!duIn(p.id)&&!p.sg&&!p.ws&&!p.cf&&!p.hm&&!(p.pl&&(p.pl===myPeer()?riding:(peerById(p.pl)||{}).ride))).forEach(p=>list.push({y:p.sl?SL.y+1:p.hop&&gsty().fence!=='lattice'?9999:trSortY(p),d:()=>p.sl?drawAvatar(g,p.x,p.y,wetL(p),p.sl===1?{back:true,frame:Math.floor((SL.y-1-p.y)/4.9)%2,shadow:false,t}:{sit:true,kick:1,shadow:false,t}):p.ride&&p.swim?drawRiderSwim(p.x,p.y,(ghosts[p.id]&&ghosts[p.id].dir)||1,wetL(p),p.moving,t,null,passengerOf(p.id)):p.ride&&!p.swim?drawRider(p.x,p.y,(ghosts[p.id]&&ghosts[p.id].dir)||1,wetL(p),p.moving,t,null,passengerOf(p.id),p.rdk):p.swim?drawSwimmer(p.x,p.y,wetL(p),{t,moving:p.moving,back:p.back}):p.hop?(hopShadow(p.x,p.hop.y,p.hop.lift,p.hop.h),drawAvatar(g,p.x,p.y,wetL(p),{pk:p.id,pot:p.pt,frame:p.hop.k<.5?2:1,back:p.back,t,shadow:false})):p.tf?trDraw(p.x,p.y,wetL(p),p.tf,p.id,p.pt,t):p.cr?drawCarDriven(p.x,p.y,p.cr-1,wetL(p),t,skyState().night>.3,false):withTurn(p.fl,p.x,p.y,()=>drawAvatar(g,p.x,p.y,wetL(p),{pk:p.id,pot:p.fl?'':p.pt,shadow:!p.fl,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:((t+p.x)%4)<.12,can:p.water,pour:p.water,heart:null,t}))}));
  livePeers().forEach(p=>{if(p.scene==='garden'&&p.fl===4)list.push({y:p.y+.2,d:()=>dizzyStars(p.x,p.y,t)});});
  {const nowp=performance.now(),drip=(x,y)=>{if(Math.random()<.6)spawn({kind:'drop',x:x+Math.round(Math.random()*10-5),y:y-20+Math.random()*10,vy:10,floor:y,life:1});};
   // soaked by a water balloon: darker wet clothes and hair (wetLook), shiny drops on the head, a puddle at the feet
   const wetFx=(x,y,until)=>{const k=clamp((until-nowp)/1000,0,1);list.push({y:y-.5,d:()=>{g.globalAlpha=.75*k;ell(Math.round(x),Math.round(y)+1,8,2,'#7cc4ea');R(Math.round(x)-3,Math.round(y),3,1,'#cfeefc');g.globalAlpha=1;}});
     list.push({y:y+.2,d:()=>{const X=Math.round(x)-7,Y=Math.round(y)-25,b=Math.floor(t*4)%2;R(X+4,Y+2,1,1,'#dff4ff');R(X+8,Y+1+b,1,1,'#dff4ff');R(X+10,Y+4,1,1,'#bfe8ff');R(X+2,Y+12,1,1,'#bfe8ff');R(X+11,Y+13-b,1,1,'#bfe8ff');}});};
   if(myWetUntil>nowp&&!av.swim){drip(av.x,av.y);if(!knock&&mySeat===null&&wsSeat===null)wetFx(av.x,av.y,myWetUntil);}
   livePeers().forEach(p=>{const gh=ghosts[p.id];if(gh&&gh.wetUntil>nowp&&p.scene==='garden'&&!p.swim){drip(p.x,p.y);if(!p.sg&&!p.sl&&!p.ws)wetFx(p.x,p.y,gh.wetUntil);}});}
  const sleeping=visiting&&!hostLive();
  if(sleeping) list.push({y:host.y+6,d:()=>drawSleeper(t)});
  if(gsty().fence==='lattice')zhGateDepth(list);if(gsty().ground==='savanna')svItems(t,list);
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  // tall grass rooted in front of her feet covers her (10-lawn.js)
  if(!av.swim&&!av.jump&&!av.hop&&!drive&&!slide&&mySeat===null&&wsSeat===null)lawnFront(av.x,av.y);
  livePeers().forEach(p=>{if(p.scene==='garden'&&!p.swim&&!p.sg&&!p.ws)lawnFront(p.x,p.y);});
  drawMyFishing(t);if(gFrog)gagFrogDraw(t);livePeers().forEach(p=>{if(p.scene==='garden'&&p.fi)drawPeerFishing(p,t);});
  items().forEach(p=>{const s=scaleOf(p);drawFlies(p,fliesOf(p),t,s);drawThirst(p,t);});
  drawCan();
  parts.forEach(q=>{
    const x=Math.round(q.x),y=Math.round(q.y);
    if(q.kind==='drop'){R(x,y,1,2,'#4fb3e8');R(x,y,1,1,'#bfe9ff');}
    else if(q.kind==='spray'||q.kind==='splash')R(x,y,1,1,'#bfe9ff');
    else if(q.kind==='spark'){const k=q.age/q.life;if(k<.45){R(x,y-1,1,3,'#fff6b0');R(x-1,y,3,1,'#fff6b0');R(x,y,1,1,'#ffffff');}else if(k<.75)R(x,y,1,1,'#fff6b0');else if(k<.92)R(x,y,1,1,'#f2c94c');}   // shrinks and cools in palette steps
    else if(q.kind==='puff')RD(x,y,2,2,'#e9e2d4',q.age/q.life);
    else if(q.kind==='petal')R(x,y,2,1,'#f9b8cc');
    else if(q.kind==='clod'){if(q.age/q.life<.8||Math.floor(q.age*20)%2)R(x,y,q.s||1,q.s||1,q.c||'#8a5a36');}
    else if(q.kind==='leaf'){R(x,y,2,1,'#5c9a3c');R(x,y,1,1,'#84bc52');}
    else if(q.kind==='clip'){const k=Math.max(0,2*(q.age/q.life)-1);RD(x,y,1,2,'#6bb35c',k);RD(x,y,1,1,'#a6dc8f',k);}
    else if(q.kind==='coin'&&(q.age/q.life<.7||Math.floor(q.age*20)%2)){const rx=[2,1,1,1][Math.floor(q.age*14)%4];ell(x,y,rx,2,'#c9962a');if(rx>1)ell(x,y,rx-1,1,'#f2c94c');R(x-1,y-1,1,1,'#fff6c8');g.globalAlpha=1;}
    else if(q.kind==='ring'){const k=q.age/q.life,rx=2+k*q.r,ry=Math.max(1,rx/3);for(let a=0;a<6.283;a+=.3)RD(Math.round(q.x+Math.cos(a)*rx),Math.round(q.y+Math.sin(a)*ry),1,1,'#bfe9ff',k);}
    else if(q.kind==='pop'){const k=Math.max(0,1.6*(q.age/q.life)-.6);RD(x,y,1,1,'#4fb3e8',k);RD(x-1,y+1,3,2,'#4fb3e8',k);RD(x,y+3,1,1,'#2f78b8',k);RD(x-1,y+1,1,1,'#bfe9ff',k);}
    else if(q.kind==='cloth'){const k=q.age/q.life;if(k<.6||(k<.9&&Math.floor(q.age*16)%2))g.drawImage(q.img,x,y);}   // blinks out instead of fading
    else if(q.kind==='powder'){const d=q.age<q.life*.5?2:1;R(x,y,d,d,q.vx<0?'#ffffff':'#eef3f2');}
    else if(q.kind==='balloon'&&q.flask)chkFlask(x,y,q.flask);
    else if(q.kind==='balloon'&&q.snow){ell(x,y,3,3,'#7a90c2');ell(x,y-1,3,2,'#eef3f2');R(x-2,y-2,3,2,'#ffffff');R(x+1,y,2,2,'#9fc4ef');}
    else if(q.kind==='balloon'){R(x-2,y-2,4,4,'#4fb3e8');R(x-1,y-3,2,1,'#4fb3e8');R(x-3,y-1,1,2,'#4fb3e8');R(x+2,y-1,1,2,'#2f7fc0');R(x-1,y+2,2,1,'#2f7fc0');R(x-1,y-2,1,1,'#bfe9ff');R(x,y+3,1,1,'#2a2430');}
    else if(q.kind==='heart'){const k=Math.max(0,2*(q.age/q.life)-1);[[0,0],[2,0],[-1,1],[0,1],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[1,3]].forEach(([a,b])=>RD(x+a-1,y+b,1,1,'#e8506c',k));RD(x-1,y+1,1,1,'#ffb3c4',k);}
    else if(q.kind==='smoke'){const k=q.age/q.life;if(k<.85){const r=k<.35?2:k<.6?1:0;R(x-r,y-r,r*2+1,r*2+1,k<.35?'#eef2f6':'#cfd6da');}}   // puffs shrink and grey out in steps, never see-through
  });
  drawSoap();
  flies.forEach(f=>{if(f.hide)return;const x=Math.round(f.x),y=Math.round(f.y),fl=Math.floor(t*10+f.ph*3)%2;if(fl){R(x-2,y-1,2,2,f.c);R(x+1,y-1,2,2,f.c);}else{R(x-1,y,1,1,f.c);R(x+1,y,1,1,f.c);}R(x,y-1,1,2,'#3a2a2a');});
  g.restore();
  drawAtmosphere(t);
  nyeDraw(t);   /* New Year's Eve: fireworks in the sky (10-nye.js) */
  rdGlowDraw();   /* moon mushrooms shine through the night (10-ride.js) */
  if(ACTB.length){g.save();g.translate(VX,OY-camR);ACTB.forEach(b=>actBubbleDraw(...b));g.restore();ACTB=[];}
  g.save();g.translate(VX,OY-camR);loveHearts();duBubbles(t);g.restore();   /* a hug, a kiss (10-love.js) */   /* action bubbles stay bright at night, like UI */
  placeTags(livePeers().filter(p=>p.scene==='garden'&&!loveHas(p.id)&&!duTag(p.id)).map(p=>p.pl?Object.assign({},p,{y:p.y-9}):p).concat(sleeping?[{id:'host-zz',name:roomLive()?visiting.data.name+' is asleep':visiting.data.name,x:host.x,y:host.y+19}]:[]).concat(porchTags()),(x,y)=>[(VX+x)*S,(OY+y-camR)*S]);
}
function previewLoop(now){
  if(creator.classList.contains('show')){
    const t=now/1000;drawMirror(pvc,t);
  }
  requestAnimationFrame(previewLoop);
}

/* ================= start-up ================= */
function start(){
  if(started) return; started=true;
  document.getElementById('loading').hidden=true;
  if(home) localSave();
  resize(); if(scene==='garden')returnOutdoors(); refreshChrome();
  if(home&&!home.created) openCreator();
  fnStart(); if(PLAT)PLAT.start();
  requestAnimationFrame(frame); requestAnimationFrame(previewLoop);
}
addEventListener('resize',()=>{if(started)resize();});
// moving the window to another screen (or zooming) changes the pixel density without always resizing: lay out again
(function dprWatch(){try{const m=matchMedia('(resolution: '+(devicePixelRatio||1)+'dppx)');m.addEventListener('change',()=>{if(started)resize();dprWatch();},{once:true});}catch(e){}})();
function adoptHome(h){
  home=h; localSave();
  if(started){ if(!visiting)closePanel(); rebuildLabels(); refreshChrome(); if(!home.created)openCreator(); }
}
const OWNER_ID=window.__OWNER_ID||'__none__';
// ---- gardens list: never the whole table, only what this player needs (scales to many players) ----
const gExtra=new Map(); // gardens found through search this session (so the friend book can show them)
let gLoadT=0,gLoading=null,gAgain=false;
function gardenIds(){return [myId,OWNER_ID!=='__none__'?OWNER_ID:null,visiting&&visiting.id,inviteId].concat((home&&home.fr)||[]);}
function setGardens(list){
  const m=new Map();list.forEach(g=>m.set(g.id,g));gExtra.forEach((g,id)=>{if(!m.has(id))m.set(id,g);});
  gardensList=[...m.values()].map(x=>({id:x.id,data:cleanGarden(x.data)})).filter(x=>x.data&&!isBlocked(x.id));
  if(OWNER_ID!=='__none__')gardensList.forEach(x=>{x.data.owner=x.id===OWNER_ID;});
  handleInvite();updateReqBadge();
  if(visiting){const v=gardensList.find(x=>x.id===visiting.id);if(v){visiting.data=v.data;rebuildLabels();refreshChrome();}}
  if(gardensM.classList.contains('show')) renderGardens(true);
  maybeAutoVisit();
  autoVisitOwner();
}
async function refreshGardens(){
  if(!window.__gardens||!myId)return;
  if(gLoading){gAgain=true;return gLoading;}
  gLoading=(async()=>{try{const list=await window.__gardens.relevant(gardenIds());gLoadT=Date.now();setGardens(list);}catch(e){}})();
  await gLoading;gLoading=null;if(gAgain){gAgain=false;refreshGardens();}
}
// one garden changed (its owner saved while I am there): reload just that one
const gOneT={};
function refreshGarden(id){clearTimeout(gOneT[id]);gOneT[id]=setTimeout(async()=>{const g=window.__gardens&&await window.__gardens.one(id);if(!g)return;
  const i=gardensList.findIndex(x=>x.id===id),cg=cleanGarden(g.data);if(!cg)return;if(OWNER_ID!=='__none__')cg.owner=id===OWNER_ID;
  if(i>=0)gardensList[i]={id,data:cg};else gardensList.push({id,data:cg});if(gExtra.has(id))gExtra.set(id,{id,data:g.data});
  updateReqBadge();if(visiting&&visiting.id===id){visiting.data=cg;rebuildLabels();refreshChrome();}if(gardensM.classList.contains('show'))renderGardens(true);},300);}
// search: puts matching gardens into the list (friend book preview, adding by username)
async function findGardens(q){if(!window.__gardens)return [];const r=await window.__gardens.find(q).catch(()=>[]);
  r.forEach(g=>{gExtra.set(g.id,g);});if(gExtra.size>80)[...gExtra.keys()].slice(0,gExtra.size-80).forEach(k=>gExtra.delete(k));
  r.forEach(g=>{const cg=cleanGarden(g.data);if(!cg)return;if(OWNER_ID!=='__none__')cg.owner=g.id===OWNER_ID;const i=gardensList.findIndex(x=>x.id===g.id);if(i>=0)gardensList[i]={id:g.id,data:cg};else gardensList.push({id:g.id,data:cg});});
  return r;}
if(window.__gardens){window.__gardens.onPing(()=>setTimeout(refreshGardens,800));window.__gardens.onDoc(id=>refreshGarden(id));}
setInterval(()=>{if(!document.hidden&&started)refreshGardens();},60000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&started&&Date.now()-gLoadT>20000)refreshGardens();});
let ownerVisited=false;
window.__visitKeeper=()=>{window.__keeperFirst=1;ownerVisited=false;forceOwnerVisit();};
function forceOwnerVisit(){
  if(!window.__keeperFirst)return;   /* everyone starts in their own garden (Sisi, 15 Dec 2026: simpler first screen); the keeper's garden is in Friends. Tests: __visitKeeper() */
  if(stayHome||(home&&home.hs)) return;
  if(ownerVisited||isOwner||visiting||myId===OWNER_ID||OWNER_ID==='__none__'||(home&&home.owner)) return;
  const o=gardensList.find(g=>g.id===OWNER_ID);
  if(!o) return;
  const data=o.data;
  ownerVisited=true; visiting={id:OWNER_ID,data}; visBooksFor=null; if(started)enterGarden();
}
function autoVisitOwner(){
  if(!window.__keeperFirst)return;
  if(ownerVisited||stayHome||isOwner||visiting||!myId||(home&&home.hs)) return;
  const o=gardensList.find(g=>g.data.owner&&g.id!==myId); if(!o) return;
  ownerVisited=true; visiting={id:o.id,data:o.data}; visBooksFor=null; if(started)enterGarden();
}
function localSeen(){try{return !!localStorage.getItem(MEKEY);}catch(e){return true;}}
function maybeAutoVisit(){
  if(home||visiting) return;
  const o=gardensList.find(g=>g.data.owner)||gardensList[0];
  if(o){visiting={id:o.id,data:o.data}; visBooksFor=null; if(started)enterGarden(); start(); if(!localSeen()&&!loadFailed)openCreator();}
}
(async()=>{
  let fallbackTimer=setTimeout(()=>{ bootSynced=true; if(!home&&!visiting){ home=preset(STARTER,'Me'); } forceOwnerVisit(); start(); initRoom(); },10000);
  if(home) start();
  try{
    if(!window.claude||!window.claude.use){ throw 0; }
    const [d,u]=await Promise.all([window.claude.use('db'),window.claude.use('user')]);
    if(!d||!u) throw 0;
    myId=await u.id(); if(!myId) throw 0;
    try{ isOwner=!!(await u.isOwner()); }catch(e){}
    try{ const cw=await u.can('data.write'); canWrite=cw===null?true:!!cw; }catch(e){}
    db=d;
    let remote=null;
    try{ const snap=await Promise.race([db.doc('data/users/'+myId+'/garden').get(),new Promise((_,r)=>setTimeout(()=>r(0),10000))]); if(snap&&snap.exists) remote=migrate(snap.data()); }catch(e){ loadFailed=true; }
    if(loadFailed&&!home){ toast('Could not load your garden. Check your connection and reload the page.',9000); }
    bootSynced=true;
    // this device's copy only wins if the server still has the stamp the copy is based on (it was not saved elsewhere
    // since) and the copy has changes the server lacks; otherwise the server's garden is the one (see makeWriter)
    {const base=baseOf('garden-base'),mineNewer=home&&remote&&base!==null&&(remote.saved||0)===base&&(home.saved||0)!==base;
     if(remote&&!mineNewer){gBase=remote.saved||0;adoptHome(remote);setGBase(remote.saved||0);}else if(remote)gBase=base;}
    if(!home&&!loadFailed){
      if(isOwner) adoptHome(preset(SISI,'Sisi',SISI_SKILLS));
      else if(canWrite) adoptHome(preset(STARTER,'Me'));
    }
    if(home&&home.name==='Sisi'&&isOwner) home.owner=true;
    // the gardens that matter to me (friends, requests, the owner, listed ones, the one I visit), refreshed by small notes
    refreshGardens();
    // Sisi's plants carry philosophers' names again (one-time rename of the descriptive labels)
    if(isOwner&&home&&Array.isArray(home.projects)){const PH={SANOVIO:'HIPPOCRATES',RECRUITING:'PLATO',EDUCATION:'SOCRATES',EVENTS:'EPICURUS',TEA:'LAOZI',SUBSTACK:'MONTAIGNE',WEBSITE:'NIETZSCHE',BABYSITTER:'ROUSSEAU',CHINESE:'CONFUCIUS'};let ch=false;
      home.projects.concat(home.skills||[]).forEach(q=>{const n=q&&PH[q.code];if(n&&!home.projects.concat(home.skills||[]).some(o=>o.code===n)){q.code=n;q.name=n.charAt(0)+n.slice(1).toLowerCase();ch=true;}});
      if(ch){home.saved=Date.now();localSave();if(started)rebuildLabels();}}
    if(home&&home.created&&!loadFailed) flushSave();
    loadRemoteBooks().then(()=>{if(home&&home.created)writePubBooks();});
    if((isOwner||myId===OWNER_ID)&&ownerVisited&&visiting&&home){visiting=null;if(started)enterGarden();}
    if(!handleInvite())forceOwnerVisit();
    initRoom();
    clearTimeout(fallbackTimer);
    if(home||visiting){ start(); if(!home&&!localSeen()&&!loadFailed) openCreator(); } else setTimeout(()=>{ if(!home&&!visiting){ localMe.name='Visitor'; } start(); },4000);
  }catch(e){
    clearTimeout(fallbackTimer);bootSynced=true;
    if(!home) home=preset(STARTER,'Me');
    forceOwnerVisit(); initRoom();
    start();
  }
})();

// phone browsers paint the strip under the status bar and around the toolbar themselves: give them the colour
// the game shows at its top and bottom edge, so there is no blue band above the sky or under the grass
/* reading pixels back from the canvas stalls a phone's graphics chip (27 Dec 2026), so it reads only when the view could have
   changed: another place, the view moved, a new size, or a minute later (dusk, weather) */
const themeMeta=document.querySelector('meta[name="theme-color"]');let edgeKey='',edgeView='',edgeN=0;window.__edgeView=()=>[edgeView,edgeN];   /* tests */
function edgeTint(){
  const v=[scene,hroom,camR,RX,RY,OY,VX,W,H,cvs.width,cvs.height,Math.floor(Date.now()/60000)].join();if(v!==edgeView){edgeView=v;edgeN=0;}
  if(++edgeN>4)return;   /* a few reads after each change (about 2 s), so a fade or a banner has passed */
  try{const a=g.getImageData(0,0,1,1).data,b=g.getImageData(0,Math.max(0,cvs.height-1),1,1).data;
    const hex=d=>'#'+[d[0],d[1],d[2]].map(v=>v.toString(16).padStart(2,'0')).join(''),top=hex(a),bot=hex(b),k=top+bot;
    if(k===edgeKey)return;edgeKey=k;
    if(themeMeta)themeMeta.setAttribute('content',top);
    document.documentElement.style.background='linear-gradient('+top+' 50%,'+bot+' 50%)';document.body.style.background='transparent';
  }catch(e){}
}

// "last around": while the game is open and visible, note the time in your garden about every 10 minutes
// the last time you were around before this visit (the lawn grows from there when it has no record of its own)
const SESSION_T0=Date.now();let SEEN0=0;
function markSeen(){if(!started||loadFailed||!home||!home.created||!db||!myId||document.hidden)return;
  if(home.seen&&home.seen<SESSION_T0&&home.seen>SEEN0)SEEN0=home.seen;
  if(Date.now()-(home.seen||0)>10*60e3){home.seen=Date.now();persist();}}
// and once more when you leave (tab hidden or closed), so "last online" is the real time, not up to 10 minutes old
function markLeft(){if(!started||loadFailed||!home||!home.created||!db||!myId)return;
  if(Date.now()-(home.seen||0)>60e3){home.seen=Date.now();persist();flushSave();}}
document.addEventListener('visibilitychange',()=>{if(document.hidden)markLeft();});
addEventListener('pagehide',markLeft);

// the wardrobe mirror: a wooden standing mirror (48x74), soft reflection, the avatar with a small floor shadow
function drawMirror(c,t){
  // the mirror shows you twice as big as in the garden, so a new top or hat is easy to see (52 x 92 canvas)
  const r=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h);};
  c.clearRect(0,0,52,92);
  // legs and foot
  r(11,84,4,6,'#6a4228');r(37,84,4,6,'#6a4228');r(7,89,12,2,'#5a3420');r(33,89,12,2,'#5a3420');
  // frame with a rounded top
  const W0=5,W1=47,top=[5,3,2,1,1,0];
  for(let y=2;y<86;y++){const inset=y<8?top[y-2]:0;r(W0+inset,y,W1-W0-inset*2,1,'#a8744a');r(W0+inset,y,1,1,'#c99260');}
  r(W0,85,W1-W0,1,'#6a4228');r(25,0,2,3,'#c99260');
  // glass: soft bands like a reflection
  const G=[['#dfeef2',0],['#d3e7ee',18],['#c8e0ea',36],['#bcd7e5',54]];
  for(let y=6;y<82;y++){const inset=y<11?[4,2,1,1,0][y-6]:0;const col=G.filter(g=>y-6>=g[1]).pop()[0];r(9+inset,y,34-inset*2,1,col);}
  // floor reflection and shadow
  r(9,74,34,8,'#cfe2e6');r(9,74,34,1,'#b9d2d9');
  c.globalAlpha=.25;r(15,78,22,3,'#4a5a62');c.globalAlpha=1;
  // you, at twice the size, kept inside the glass
  c.save();c.beginPath();c.rect(9,6,34,76);c.clip();c.translate(26,80);c.scale(2,2);
  drawAvatar(c,0,0,me().look,{blink:(t%3.5)<.12,t,shadow:false});c.restore();
  // light sheen across the glass
  c.globalAlpha=.4;for(let i=0;i<9;i++){r(11+i,34-i*2,2,2,'#ffffff');}for(let i=0;i<5;i++){r(36+i,24-i*2,1,2,'#ffffff');}c.globalAlpha=1;
  // small carved top ornament
  r(23,3,6,1,'#8a5a36');r(25,2,2,1,'#e8c08a');
}

/* ================= every view can be left the same way: a × in its top-right corner, Escape, a tap beside it ================= */
// each view closes through its own function, so games end cleanly and the desk lets you get up
const MX_CLOSE={mailM:()=>mailBack(),dvM:()=>dvClose(),coM:()=>coClose(),arcM:()=>arcClose(),fishM:()=>closeAquarium(),quizM:()=>closeQuiz(),c4M:()=>closeC4(),creator:()=>closeCreator(),
  wmM:()=>closeWorldMap(),focusM:()=>{closeFocus();if(!foRun())standDesk();},eggM:()=>closeEgg()};
// games: a tap next to the board would end them by accident, so there only the × and Escape close
const MX_NOTAP=new Set(['dvM','arcM','coM','quizM','c4M','creator','eggM']);
function mxCan(m){return !(m.id==='creator'&&!(home&&home.created));}   // the very first avatar has to be made
function closeModal(m){if(!m||!m.classList.contains('show')||!mxCan(m))return;
  if(m.classList.contains('pgm')&&m._close)return m._close();
  const f=MX_CLOSE[m.id];if(f)return f();
  const own=[...m.querySelectorAll('button')].find(b=>b.offsetParent&&!b.classList.contains('mx')&&(/^(close|cancel|not now|done)$/i.test(b.textContent.trim())||b.getAttribute('aria-label')==='Close'));
  if(own)return own.click();
  m.classList.remove('show');}
function mxFit(m){const box=m.firstElementChild;if(!box)return;
  const has=box.querySelector('.mx,.catx,.qtop button[aria-label="Close"],.arctop .arcx,.wmh #wmClose,.fbx');
  if(!has){const b=document.createElement('button');b.type='button';b.className='mx';b.textContent='×';b.setAttribute('aria-label','Close');
    b.addEventListener('click',e=>{e.stopPropagation();closeModal(m);});box.prepend(b);}
  const x=box.querySelector('.mx');if(x)x.hidden=!mxCan(m);
  if(!m._mxTap){m._mxTap=1;m.addEventListener('pointerdown',e=>{if(e.target===m&&!MX_NOTAP.has(m.id)&&!m.classList.contains('pgm'))closeModal(m);});
    // the tap that opened a view is still going on: its click must not press a button that just appeared under the finger
    m.addEventListener('click',e=>{if(e.isTrusted&&mxDownT<(m._shownAt||0)&&performance.now()-(m._shownAt||0)<1000){e.stopPropagation();e.preventDefault();}},true);}}
let mxDownT=0;addEventListener('pointerdown',()=>{mxDownT=performance.now();},true);
document.querySelectorAll('.modal').forEach(mxFit);
new MutationObserver(ms=>{for(const r of ms){const t=r.target;
  if(r.type==='attributes'&&t.classList&&t.classList.contains('modal')){const on=t.classList.contains('show');if(on&&!t._wasOn)t._shownAt=performance.now();t._wasOn=on;if(on)mxFit(t);}
  if(r.type==='childList')r.addedNodes.forEach(n=>{if(n.nodeType===1&&n.classList.contains('modal'))mxFit(n);});}})
  .observe(document.body,{subtree:true,childList:true,attributes:true,attributeFilter:['class']});
