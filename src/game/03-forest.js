/* ================= the forest: hunting and gathering (hroom 4, Sisi, 4 Dec 2026) =================
   A path at the right edge of the garden, between the seesaw and the pond, leads into a forest clearing. Berry bushes grow back
   every day; wild boar (big, slow, more meat) and rabbits (small, quick) wander across and run off when you come
   close. Tap one to throw a spear: 3 spears a day. A hit animal turns into a piece of meat with a puff (never bloody).
   Carry it home and grill it at the grill by the dock. What you carry is saved in your own row
   gardens/<you>/x/forest (counts only). Animals are your own, friends see you walking about. Team brief: docs/TEAM.md. */
const WD_GATE={x:218,y:498};
const WD_BUSH=[{x:40,y:98},{x:34,y:154},{x:178,y:170}], WD_LOG={x:156,y:92}, WD_SPEARS=3, WD_BERRIES=6;
const WD_MEAT={boar:{n:'Boar ham',coin:12},rabbit:{n:'Rabbit leg',coin:8}};
let wdAnimals=[],wdSpear=null,wdParts=[],wdSpawnT=0,wdCalm=false;

/* ---------- what you carry: counts, today's spears and bushes ---------- */
const wdDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function wdClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));const m=o.m&&typeof o.m==='object'?o.m:{};
  return {m:{boar:n(m.boar,9999),rabbit:n(m.rabbit,9999)},b:n(o.b,99999),d:typeof o.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.d)?o.d:'',
    sp:n(o.sp,WD_SPEARS),bu:WD_BUSH.map((_,i)=>Array.isArray(o.bu)&&o.bu[i]?1:0),v:n(o.v,1e9)};}
let wdMe=null;
const wdKey=()=>'garden-forest-'+(myId||'me');
function wdBag(){
  if(!wdMe){try{wdMe=wdClean(JSON.parse(localStorage.getItem(wdKey())));}catch(e){wdMe=wdClean(null);}
    if(window.__forest&&myId)window.__forest.load().then(d=>{if(!d)return;const s=wdClean(d);
      if(s.v>wdMe.v){wdMe=s;try{localStorage.setItem(wdKey(),JSON.stringify(s));}catch(e){}}else if(wdMe.v>s.v)window.__forest.save(wdMe);}).catch(()=>{});}
  if(wdMe.d!==wdDay()){wdMe.d=wdDay();wdMe.sp=0;wdMe.bu=WD_BUSH.map(()=>0);}   // a new day: spears back, berries grown again
  return wdMe;
}
function wdSave(){const b=wdBag();b.v++;try{localStorage.setItem(wdKey(),JSON.stringify(b));}catch(e){}if(window.__forest&&myId)window.__forest.save(b);}
const wdSpearsLeft=()=>WD_SPEARS-wdBag().sp;

/* ---------- getting there and back ---------- */
function onForestGate(lx,ly){return lx>WD_GATE.x-12&&lx<WD_GATE.x+22&&ly>WD_GATE.y-34&&ly<WD_GATE.y+10;}
function forestGateBlocked(x,y){return Math.hypot(x-(WD_GATE.x+14),(y-(WD_GATE.y-14))*2)<5||Math.hypot(x-(WD_GATE.x-6),(y-(WD_GATE.y+10))*2)<4;}
function goForest(){if(typeof toyBusy==='function'&&toyBusy())return;if(riding)dismount();if(fireSeat!==null)fireOff();if(gun)gunPut();
  av.run=false;gGo(WD_GATE.x,WD_GATE.y,()=>enterForest());}
function enterForest(){
  if(scene!=='house')enterHouse();
  hroom=4;kSeat=null;napping=false;deskSit=false;tLie=false;wdSpear=null;wdParts=[];wdAnimals=[];wdSpawnT=0;
  av.x=RW/2;av.y=RH-6;av.back=true;av.target={x:RW/2,y:RH-30};lastPres='';camR=-1;setPrompt(null);
  wdBag();wdSpawn('boar');wdSpawn('rabbit');
}
function exitForest(){
  wdSpear=null;wdAnimals=[];exitHouse();
  av.x=WD_GATE.x-10;av.y=WD_GATE.y;av.back=false;av.target=null;camY=camFor(av.y);camR=-1;lastPres='';
}

/* ---------- the room ---------- */
function forestBlocked(x,y){
  if(y>RH-3&&!(Math.abs(x-RW/2)<12))return true;
  if(x<16||x>RW-16||y<60)return true;
  if(y>188&&Math.abs(x-RW/2)>16)return true;   // trees on both sides of the path out
  for(const b of WD_BUSH)if(Math.hypot((x-b.x)/13,(y-b.y)/7)<1)return true;
  if(Math.abs(x-WD_LOG.x)<20&&Math.abs(y-WD_LOG.y)<4)return true;
  return false;
}
const WD_OBJ=[
  {x:RW/2,y:RH-12,label:'Back to the garden',act:()=>{av.target={x:RW/2,y:RH+4};},box:[92,190,120,212]},
  ...WD_BUSH.map((b,i)=>({x:b.x+(b.x<RW/2?18:-18),y:b.y+2,bush:i,get label(){return wdBag().bu[i]?'Picked today':'Pick berries';},
    get sub(){return wdBag().bu[i]?'They grow back tomorrow':WD_BERRIES+' berries';},act:()=>wdPick(i),box:[b.x-14,b.y-14,b.x+14,b.y+8]})),
];
function wdPick(i){const b=wdBag();if(b.bu[i]){wdSayAt('Picked today. They grow back tomorrow',WD_BUSH[i].x,WD_BUSH[i].y-16);try{Sfx.err();}catch(e){}return;}
  b.bu[i]=1;b.b+=WD_BERRIES;wdSave();try{Sfx.pop?Sfx.pop():Sfx.bub(.5);}catch(e){}
  for(let k=0;k<WD_BERRIES;k++)wdParts.push({kind:'berry',x:WD_BUSH[i].x-6+Math.random()*12,y:WD_BUSH[i].y-6,vx:(av.x-WD_BUSH[i].x)*1.4+(Math.random()-.5)*10,vy:-26-Math.random()*10,age:0,life:.7+k*.04});
  wdSayAt('+'+WD_BERRIES+' berries',WD_BUSH[i].x,WD_BUSH[i].y-16);}
function wdSayAt(t){sayFish(t,1800);}   // the speech bubble over you (sharp DOM text)

/* ---------- animals ---------- */
function wdSpawn(k){const left=Math.random()<.5,y=k==='boar'?80+Math.random()*70:76+Math.random()*100;
  wdAnimals.push({k,x:left?18:RW-18,y,vx:(left?1:-1)*(k==='boar'?14:18),vy:0,face:left?1:-1,hop:0,flee:0,wait:0,r:k==='boar'?9:6});}
function animalUpdate(a,dt){
  const d=Math.hypot(a.x-av.x,a.y-av.y),run=a.k==='boar'?44:58,walk=a.k==='boar'?14:18;
  if(wdCalm){a.vx=0;a.vy=0;return;}
  if(d<38){const ux=(a.x-av.x)/(d||1),uy=(a.y-av.y)/(d||1);a.vx=ux*run;a.vy=uy*run*.6;a.flee=1.2;}
  else if(a.flee>0){a.flee-=dt;}
  else{a.wait-=dt;if(a.wait<=0){a.wait=1.5+Math.random()*2.5;const ang=Math.random()*Math.PI*2;a.vx=Math.cos(ang)*walk;a.vy=Math.sin(ang)*walk*.5;if(Math.random()<.25){a.vx=0;a.vy=0;}}}
  const nx=a.x+a.vx*dt,ny=a.y+a.vy*dt;
  if(ny<66||ny>184||WD_BUSH.some(b=>Math.hypot((nx-b.x)/15,(ny-b.y)/9)<1)||Math.abs(nx-WD_LOG.x)<22&&Math.abs(ny-WD_LOG.y)<6){a.vy=-a.vy;a.vx=a.flee>0?a.vx:-a.vx;}
  else{a.x=nx;a.y=ny;}
  if(a.vx)a.face=a.vx>0?1:-1;
  a.hop=(a.vx||a.vy)?a.hop+dt*(a.k==='rabbit'?10:7):0;
  if(a.x<6||a.x>RW-6)a.gone=true;   // ran off into the trees
}

/* ---------- the spear ---------- */
function wdThrow(tx,ty){
  if(wdSpear)return;
  if(wdSpearsLeft()<=0){wdSayAt('No spears left today',av.x,av.y-30);try{Sfx.err();}catch(e){}return;}
  const b=wdBag();b.sp++;wdSave();
  const sx=av.x,sy=av.y-10,d=Math.hypot(tx-sx,ty-sy)||1,rng=Math.min(120,d+10);
  wdSpear={x:sx,y:sy,ux:(tx-sx)/d,uy:(ty-sy)/d,left:rng,stuck:0};av.target=null;av.moving=false;av.back=ty<av.y;
  try{Sfx.cast?Sfx.cast(.4):Sfx.hop(.4);}catch(e){}
}
function spearUpdate(dt){
  const s=wdSpear;if(!s)return;
  if(s.stuck>0){s.stuck-=dt;if(s.stuck<=0)wdSpear=null;return;}
  const step=190*dt;s.x+=s.ux*step;s.y+=s.uy*step;s.left-=step;
  const hit=wdAnimals.find(a=>!a.gone&&Math.hypot(s.x-a.x,(s.y-(a.y-4))*1.2)<a.r);
  if(hit){hit.gone=true;wdSpear=null;const b=wdBag();b.m[hit.k]++;wdSave();
    for(let k=0;k<10;k++)wdParts.push({kind:'puff',x:hit.x,y:hit.y-4,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*30-6,age:0,life:.5+Math.random()*.3});
    wdParts.push({kind:'meat',m:hit.k,x:hit.x,y:hit.y-6,age:0,life:1});
    wdSayAt('+1 '+WD_MEAT[hit.k].n,hit.x,hit.y-18);try{Sfx.yay(.35);}catch(e){}
    wdSpawnT=4+Math.random()*4;return;}
  if(s.left<=0||forestBlocked(s.x,s.y+8)&&s.y<64){s.stuck=1.2;try{Sfx.plop(.3);}catch(e){}}
}

/* ---------- input and update ---------- */
// too far for a throw: walk up to about 70 px first (not so close that it runs off), then throw where it is now
function wdAim(a){const d=Math.hypot(a.x-av.x,a.y-av.y);if(d<=90){wdThrow(a.x,a.y-4);return;}
  const k=70/d,tx=clamp(a.x+(av.x-a.x)*k,17,RW-17),ty=clamp(a.y+(av.y-a.y)*k,61,RH-4);
  roomGo(forestBlocked,[[RW/2,130],[RW/2,170]],tx,ty,()=>{if(!a.gone)wdThrow(a.x,a.y-4);});}
function wdAnimalAt(lx,ly){return wdAnimals.find(a=>!a.gone&&Math.hypot(lx-a.x,(ly-(a.y-4))*1.1)<a.r+7);}
function forestPointer(lx,ly){
  const a=wdAnimalAt(lx,ly);if(a){wdAim(a);return;}
  for(const o of WD_OBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
    if(o===WD_OBJ[0]){roomGo(forestBlocked,[[RW/2,170]],RW/2,RH+4);return;}
    roomGo(forestBlocked,[[RW/2,130],[RW/2,170]],o.x,o.y,o.act);return;}}
  roomGo(forestBlocked,[[RW/2,130],[RW/2,170]],clamp(lx,17,RW-17),clamp(ly,61,RH-4));
}
// E or space: pick the bush you stand at, otherwise throw at the nearest animal in reach
function forestAct(){
  if(houseNear&&houseNear.act){houseNear.act();return;}
  const a=wdAnimals.filter(q=>!q.gone).sort((p,q)=>Math.hypot(p.x-av.x,p.y-av.y)-Math.hypot(q.x-av.x,q.y-av.y))[0];
  if(a)wdAim(a);
}
function forestUpdate(dt,t){
  if(av.y>RH+1){exitForest();return;}
  houseNear=null;let bd=1e9;
  for(const o of WD_OBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<24&&d<bd){bd=d;houseNear=o;}}
  if(houseNear)setPrompt(houseNear.label,houseNear===WD_OBJ[0]?'↓':'E');else setPrompt(null);
  wdAnimals.forEach(a=>animalUpdate(a,dt));wdAnimals=wdAnimals.filter(a=>!a.gone);
  if(wdAnimals.length<3){wdSpawnT-=dt;if(wdSpawnT<=0){wdSpawn(wdAnimals.some(a=>a.k==='boar')?'rabbit':Math.random()<.5?'boar':'rabbit');wdSpawnT=5+Math.random()*5;}}
  spearUpdate(dt);
  wdParts.forEach(q=>{q.age+=dt;if(q.kind==='puff'||q.kind==='berry'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.kind==='berry'?90*dt:-8*dt;}if(q.kind==='meat'){q.x+=(av.x-q.x)*Math.min(1,dt*4);q.y+=(av.y-14-q.y)*Math.min(1,dt*4);}});
  wdParts=wdParts.filter(q=>q.age<q.life);
}

/* ---------- drawing (Bob) ---------- */
const WDC={floor:'#5d8a3c',floorD:'#4e7a32',floorL:'#6f9c48',clear:'#7cab55',clearL:'#8cba62',trunk:'#5e3f26',trunkD:'#3f2a18',trunkL:'#7a5434',
  can:'#2f6b34',canD:'#1f4a26',canM:'#3f8a40',canL:'#58a84a',path:'#c9a46a',pathD:'#a8844e',fern:'#4f9e43'};
function wdTree(x,y,r,nt){const sh=c=>mix(c,'#16214a',nt*.6);R(x-3,y-16,6,16,sh(WDC.trunk));R(x-3,y-16,1,16,sh(WDC.trunkL));R(x+2,y-16,1,16,sh(WDC.trunkD));R(x-5,y-1,10,2,sh(WDC.trunkD));
  disc(x,y-22,r,sh(WDC.canD));disc(x-2,y-24,r-2,sh(WDC.can));disc(x-4,y-27,r-6,sh(WDC.canM));R(x-6,y-31,3,2,sh(WDC.canL));}
function drawForestRoom(t,nt){
  const sh=c=>mix(c,'#16214a',nt*.55);
  // forest floor with a sunny clearing in the middle
  R(0,0,RW,RH,sh(WDC.floor));
  for(let i=0;i<70;i++){const x=(i*53)%RW,y=(i*97)%RH;R(x,y,2,1,sh(i%3?WDC.floorD:WDC.floorL));}
  ell(RW/2,128,74,46,sh(WDC.clear));ell(RW/2,126,60,36,sh(WDC.clearL));
  for(let i=0;i<26;i++){const x=40+(i*37)%132,y=96+(i*23)%62;R(x,y,1,2,sh(WDC.floorL));R(x+1,y+1,1,1,sh(WDC.floorL));}
  // the path back to the garden
  R(RW/2-10,150,20,RH-150,sh(WDC.path));for(let y=154;y<RH;y+=9)R(RW/2-7+(y%3),y,4,1,sh(WDC.pathD));ell(RW/2,152,12,5,sh(WDC.path));
  // the tree line at the back and along the sides
  for(let x=-6;x<RW+10;x+=18)wdTree(x,40+(x%36?4:0),16,nt);
  for(let x=4;x<RW;x+=22)wdTree(x,58+(x%44?2:6),13,nt);
  for(let y=86;y<RH;y+=26){wdTree(6,y,11,nt);wdTree(RW-6,y+10,11,nt);}
  [[30,206],[60,210],[150,208],[182,206]].forEach(([x,y])=>wdTree(x,y,14,nt));
  // ferns and mushrooms
  [[70,74],[128,70],[24,120],[190,128],[86,178],[140,186]].forEach(([x,y],i)=>{const c=sh(WDC.fern);R(x,y-5,1,5,c);R(x-3,y-4,3,1,c);R(x+1,y-6,3,1,c);R(x-2,y-2,2,1,c);R(x+1,y-3,3,1,c);});
  [[58,140],[170,110],[120,180]].forEach(([x,y])=>{R(x-2,y-3,5,2,'#e8443a');R(x-1,y-4,3,1,'#e8443a');R(x-1,y-3,1,1,'#ffffff');R(x+1,y-2,1,1,'#ffffff');R(x,y-1,1,2,'#f2e6d0');});
}
function drawFoLog(nt){const {x,y}=WD_LOG,sh=c=>mix(c,'#16214a',nt*.55);R(x-20,y-7,40,7,sh(WDC.trunkD));R(x-19,y-6,38,5,sh(WDC.trunk));R(x-19,y-6,38,1,sh(WDC.trunkL));
  disc(x+19,y-4,3,sh('#c9a46a'));R(x+18,y-4,2,1,sh(WDC.trunkD));R(x-8,y-8,3,1,sh(WDC.fern));R(x+4,y-8,2,1,sh(WDC.canL));}
function drawBush(i,nt){const b=WD_BUSH[i],sh=c=>mix(c,'#16214a',nt*.55),picked=wdBag().bu[i];
  X.globalAlpha=.2;ell(b.x,b.y+2,13,3,'#1a2a14');X.globalAlpha=1;
  disc(b.x,b.y-6,10,sh(WDC.canD));disc(b.x-6,b.y-3,7,sh(WDC.can));disc(b.x+6,b.y-3,7,sh(WDC.can));disc(b.x,b.y-9,6,sh(WDC.canM));R(b.x-4,b.y-14,3,1,sh(WDC.canL));
  if(!picked)[[-6,-6],[-1,-11],[4,-7],[7,-2],[-3,-2],[1,-5]].forEach(([dx,dy],k)=>{const c=i===2?'#5a6fe0':'#e8443a';R(b.x+dx,b.y+dy,2,2,sh(c));R(b.x+dx,b.y+dy,1,1,sh(shade(c,.45)));});}
function drawBoar(x,y,f,hop){const o='#2a2430',b='#6a4a3a',d='#4a3226',l='#8a6a54',sn='#d99a8a',st=Math.floor(hop)%2;
  const r=(a,c,w,h,col)=>R(f>0?x+a:x-a-w+1,y+c,w,h,col);
  X.globalAlpha=.25;ell(x,y+1,9,2,'#1a2a14');X.globalAlpha=1;
  r(-8,-10,15,8,o);r(-7,-9,13,6,b);r(-6,-11,9,2,o);r(-5,-11,7,1,d);r(-6,-9,10,1,l);r(-7,-4,13,1,d);
  r(5,-8,5,5,o);r(6,-7,3,3,b);r(9,-6,2,2,sn);r(10,-6,1,1,o);r(6,-8,1,1,o);r(7,-6,1,1,o);r(8,-4,1,2,'#fff6e0');
  r(-6,-2,2,2+st,o);r(-2,-2,2,2+(1-st),o);r(2,-2,2,2+st,o);r(4,-2,2,2+(1-st),o);r(-9,-9,1,2,o);}
function drawRabbit(x,y,f,hop){const o='#2a2430',b='#b8a089',l='#d8c4ac',up=Math.round(Math.abs(Math.sin(hop*Math.PI/2))*2);
  const r=(a,c,w,h,col)=>R(f>0?x+a:x-a-w+1,y+c-up,w,h,col);
  X.globalAlpha=.25;ell(x,y+1,5,1,'#1a2a14');X.globalAlpha=1;
  r(-4,-6,8,5,o);r(-3,-5,6,3,b);r(-3,-5,5,1,l);r(2,-8,4,4,o);r(3,-7,2,2,b);r(4,-7,1,1,o);r(2,-12,1,4,o);r(4,-12,1,4,o);r(3,-11,1,3,l);
  r(-5,-5,2,2,'#ffffff');r(-3,-1,2,1,o);r(1,-1,2,1,o);}
function drawSpear(s){const x=Math.round(s.x),y=Math.round(s.y),a=Math.atan2(s.uy,s.ux);X.save();X.translate(x,y);X.rotate(Math.round(a/(Math.PI/4))*(Math.PI/4));
  R(-10,0,10,1,'#8a5a36');R(-10,1,10,1,'#5e3f26');R(0,-1,3,3,'#b9b4be');R(3,0,1,1,'#e8e8ee');X.restore();}
function meatImg(k,cooked){const cv=document.createElement('canvas'),big=k==='boar';cv.width=big?10:8;cv.height=big?7:6;const c=cv.getContext('2d'),r=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h);};
  const m=cooked?'#a8582a':'#e89a8a',md=cooked?'#7a3a18':'#c9726a',ml=cooked?'#d08a4a':'#f6c0b0';
  if(big){r(0,1,7,5,'#2a2430');r(1,2,5,3,m);r(1,2,3,1,ml);r(1,4,5,1,md);r(6,3,3,1,'#fff6e0');r(8,2,2,1,'#fff6e0');r(8,4,2,1,'#fff6e0');}
  else{r(0,1,5,4,'#2a2430');r(1,2,3,2,m);r(1,2,2,1,ml);r(4,2,3,1,'#fff6e0');r(6,1,2,1,'#fff6e0');r(6,3,2,1,'#fff6e0');}
  return cv;}
const wdMeatCache={};function wdMeat(k,cooked){const key=k+(cooked?'+':'');return wdMeatCache[key]||(wdMeatCache[key]=meatImg(k,cooked));}
// a small bar at the top: spears left today, berries and meat you carry
function drawForestHud(){const b=wdBag();let x=6;const y=4;R(2,1,96,12,'rgba(26,18,12,.55)');
  for(let i=0;i<WD_SPEARS;i++){const on=i<wdSpearsLeft();R(x,y+3,8,1,on?'#a8743e':'#5a4a3a');R(x+8,y+2,2,3,on?'#d8d4de':'#6a6570');x+=12;}
  x+=2;R(x,y+2,3,3,'#e8443a');R(x+1,y+2,1,1,'#ff9a8a');x+=5;wdNum(b.b,x,y+1);x+=4*String(b.b).length+6;
  X.drawImage(wdMeat('boar',false),x,y);x+=12;wdNum(b.m.boar,x,y+1);x+=4*String(b.m.boar).length+6;
  X.drawImage(wdMeat('rabbit',false),x,y+1);x+=10;wdNum(b.m.rabbit,x,y+1);}
// tiny 3x5 digits so the bar stays in pixels
const WD_DIG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001001001001','111101111101111','111101111001111'];
function wdNum(n,x,y){String(n).split('').forEach((ch,i)=>{const p=WD_DIG[+ch]||WD_DIG[0];for(let k=0;k<15;k++)if(p[k]==='1')R(x+i*4+k%3,y+Math.floor(k/3),1,1,'#fff6e0');});}
function renderForest(t){
  const inF=livePeers().filter(p=>p.scene==='house'&&p.hr===4),nt=skyState().night;
  setTimeout(()=>placeTags(inF,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle=mix('#16261a','#0a0f1a',nt);g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  drawForestRoom(t,nt);
  const blink=(t%4)<.12,list=[{y:WD_LOG.y,d:()=>drawFoLog(nt)}];
  WD_BUSH.forEach((b,i)=>list.push({y:b.y,d:()=>drawBush(i,nt)}));
  wdAnimals.forEach(a=>list.push({y:a.y,d:()=>a.k==='boar'?drawBoar(Math.round(a.x),Math.round(a.y),a.face,a.hop):drawRabbit(Math.round(a.x),Math.round(a.y),a.face,a.hop)}));
  const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
  list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{frame:fr,back:av.back,blink,t,run:rn})});
  inF.forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,back:p.back,blink,t})}));
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(wdSpear)drawSpear(wdSpear);
  wdParts.forEach(q=>{const k=1-q.age/q.life,x=Math.round(q.x),y=Math.round(q.y);
    if(q.kind==='puff'){g.globalAlpha=k;R(x-1,y-1,3,3,'#ffffff');g.globalAlpha=1;}
    if(q.kind==='berry')R(x,y,2,2,'#e8443a');
    if(q.kind==='meat')g.drawImage(wdMeat(q.m,false),x-4,y-3);});
  if(nt>.2){g.globalAlpha=nt*.3;R(-RX,-RY,W,H,'#1d1932');g.globalAlpha=1;}
  drawForestHud();
  g.restore();
}

/* ---------- in the garden: the way into the forest, at the right edge between the seesaw and the pond ---------- */
function drawForestGate(t,night){const x=WD_GATE.x,y=WD_GATE.y,sh=c=>mix(c,'#16214a',night*.5);
  // the dirt path running off to the right, into the trees
  R(x-10,y-3,40,6,sh(WDC.path));R(x-6,y-1,3,1,sh(WDC.pathD));R(x+8,y+1,4,1,sh(WDC.pathD));R(x+20,y-2,3,1,sh(WDC.pathD));
  // two trees making a gate, the dark forest behind
  disc(x+24,y-20,14,sh(WDC.canD));disc(x+30,y-6,12,sh(WDC.canD));
  R(x+12,y-28,4,16,sh(WDC.trunk));R(x+12,y-28,1,16,sh(WDC.trunkL));disc(x+14,y-34,10,sh(WDC.can));disc(x+12,y-36,7,sh(WDC.canM));R(x+9,y-40,3,1,sh(WDC.canL));
  R(x-8,y+3,3,9,sh(WDC.trunk));R(x-8,y+3,1,9,sh(WDC.trunkL));disc(x-7,y-2,8,sh(WDC.can));disc(x-8,y-4,5,sh(WDC.canM));
  // a little wooden sign with a pine tree on it
  R(x+2,y-16,1,10,sh('#5e3f26'));R(x-3,y-21,11,7,sh('#7a4a2c'));R(x-2,y-20,9,5,sh('#c08a54'));R(x+2,y-20,1,1,sh(WDC.canD));R(x+1,y-19,3,1,sh(WDC.canD));R(x,y-18,5,1,sh(WDC.canD));R(x+2,y-17,1,1,sh(WDC.trunkD));
}

window.__forest_t=()=>{const b=wdBag();return {room:scene==='house'&&hroom===4,spears:wdSpearsLeft(),berries:b.b,boar:b.m.boar,rabbit:b.m.rabbit,
  animals:wdAnimals.map(a=>({k:a.k,x:a.x,y:a.y})),picked:b.bu.slice(),spear:!!wdSpear};};
window.__forestSpot=k=>{
  if(k==='gate')return window.__garden(WD_GATE.x+4,WD_GATE.y-12);
  if(k==='grill')return window.__garden(GRILL.x,GRILL.y-6);
  if(k==='animal'){const a=wdAnimals.find(q=>!q.gone);return a?[(RX+a.x)*S,(RY+a.y-4)*S]:null;}
  const o=k==='exit'?WD_OBJ[0]:WD_OBJ[1+(+String(k).replace('bush','')||0)],b=o.box;return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
window.__forestCalm=v=>{wdCalm=!!v;};
