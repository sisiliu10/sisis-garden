/* ================= the forest: hunting, gathering and swinging (hroom 4, Sisi, 4 Dec 2026) =================
   Along the right edge of the garden a row of trees begins; between the seesaw and the pond a path leads into the
   forest. The forest is far bigger than the screen (Sisi: it should feel wide) and the view follows you. A stream runs
   through it from the top to the bottom. On the west bank: an old grove with two giant trees, a fairy ring of fly
   agarics, and a liana hanging from a giant branch over the water: tap it and you swing across. On the east side: a
   berry clearing and a meadow where wild boar and rabbits graze. At the top the trees fade into hazy rows far away;
   the stepping stones further down cross the stream on foot.
   Berries grow back every day; tap an animal to throw a spear (3 a day). Animals notice you (sooner when you run),
   rabbits zigzag, and when a spear flies the one you aim at may jump aside while the others bolt, so not every throw
   hits (Sisi: "it shouldn't be always successful"). A hit turns into a piece of meat with a puff (never bloody);
   grill it at home. What you carry is saved in your own row gardens/<you>/x/forest (counts only). Animals are your own;
   friends see you walking and swinging. Team brief: docs/TEAM.md. */
// the way in sits at the right edge of the garden you can see (wider screens show more garden), so the forest really
// starts where the garden ends
const WD_GATE={get x(){return Math.round(CW+OX-16);},y:612};   // below the vegetable garden (11 Dec 2026), moved down with it when the garden grew
const WD_W=640,WD_H=560,WD_M=160;   /* 160 since 7 Dec 2026: room to zoom out */   // the forest; WD_M: thick forest drawn all around it, for screens wider than it
const wdStreamX=y=>Math.round(176+16*Math.sin(y/58)+6*Math.sin(y/23));
const wdStreamHW=y=>13+Math.round(3*Math.sin(y/41));
const wdPathX=y=>Math.round(318+8*Math.sin(y/50));
// the liana: ground line under it, its length, how far back you swing (rad), the height of the branch it hangs from
const WD_FORD=468,WD_VG=262,WD_L=56,WD_TH=.84,WD_HV=WD_L+35;
const WD_PV={x:wdStreamX(WD_VG),y:WD_VG-WD_HV};
const WD_VX=[Math.round(WD_PV.x-Math.sin(WD_TH)*WD_L),Math.round(WD_PV.x+Math.sin(WD_TH)*WD_L)];   // where you grab it: west bank, east bank
const WD_BUSH=[{x:276,y:356},{x:352,y:320},{x:392,y:410}], WD_LOG={x:458,y:346}, WD_ROCK={x:502,y:236}, WD_SPEARS=3, WD_BERRIES=6;
const WD_CLEAR={x:340,y:366,rx:108,ry:70}, WD_MEAD={x:432,y:176,rx:172,ry:62};
const WD_GTR=[[wdStreamX(WD_FORD)-30,WD_FORD-1],[100,384],[WD_VX[0]-2,WD_VG+10]];   // the trail through the grove
const WD_MEAT={boar:{n:'Boar ham',coin:12},rabbit:{n:'Rabbit leg',coin:8}};
let wdAnimals=[],wdSpear=null,wdParts=[],wdSpawnT=0,wdCalm=false,wdSw=null,wdVine={a:0,va:0},wdCam=null;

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
function goForest(){if(typeof toyBusy==='function'&&toyBusy())return;if(riding)dismount();if(fireSeat!==null)fireOff();if(gun)gunPut();
  av.run=false;gGo(WD_GATE.x,WD_GATE.y,()=>enterForest());}
function enterForest(){
  if(scene!=='house')enterHouse();
  hroom=4;kSeat=null;napping=false;deskSit=false;tLie=false;wdSpear=null;wdParts=[];wdAnimals=[];wdSpawnT=0;wdSw=null;av.kh=0;
  av.x=wdPathX(WD_H-6);av.y=WD_H-6;av.back=true;av.target={x:wdPathX(WD_H-40),y:WD_H-40};lastPres='';camR=-1;wdCam=null;setPrompt(null);
  wdBag();wdWorld();wdBirdsInit();wdSpawn('boar',true);wdSpawn('rabbit',true);wdSpawn('rabbit',true);
}
function exitForest(){
  wdSpear=null;wdAnimals=[];wdSw=null;av.kh=0;exitHouse();
  av.x=WD_GATE.x-10;av.y=WD_GATE.y;av.back=false;av.target=null;camY=camFor(av.y);camR=-1;lastPres='';
}
// the view: the forest fills the screen and follows you; where the screen is bigger than the forest, it sits in the middle
const wdLead=()=>10+Math.round(Math.max(0,H-160)*.12);   // you sit a little below the middle: more clearing and meadow ahead, less dense wood behind (Sisi, 12 Dec 2026)
function forestOrigin(){const top=Math.ceil((56+SAT)/S),bot=Math.ceil((112+SAB)/S);if(!wdCam)wdCam={x:av.x,y:av.y-wdLead()};
  RX=W>=WD_W?Math.floor((W-WD_W)/2):clamp(Math.round(W/2)-camRound(wdCam.x,av.x,'fx'),W-WD_W,0);   // in step with you (no shaking by a pixel)
  RY=WD_H<=H-bot?Math.floor((H-bot-WD_H)/2):clamp(Math.round(top+(H-top-bot)*.5)-camRound(wdCam.y,av.y,'fy'),H-bot-WD_H,0);}

/* ---------- the land: where trees grow, what you can walk on ---------- */
const wdInEll=(x,y,e,pad)=>((x-e.x)/(e.rx+pad))**2+((y-e.y)/(e.ry+pad))**2<1;
function wdSegD(x,y,P){let d=1e9;for(let i=0;i<P.length-1;i++){const [ax,ay]=P[i],[bx,by]=P[i+1],dx=bx-ax,dy=by-ay,k=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1);d=Math.min(d,Math.hypot(x-ax-dx*k,y-ay-dy*k));}return d;}
function wdWater(x,y){return Math.abs(x-wdStreamX(y))<wdStreamHW(y)+1&&Math.abs(y-WD_FORD)>=7;}
// kept free of trees: the water, the clearing, the meadow, the paths and trails, the swing, the fairy ring
function wdOpen(x,y,pad){
  if(Math.abs(x-wdStreamX(y))<wdStreamHW(y)+8+pad)return true;
  if(wdInEll(x,y,WD_CLEAR,6+pad)||wdInEll(x,y,WD_MEAD,4+pad))return true;
  if(y>400&&Math.abs(x-wdPathX(y))<16+pad)return true;
  if(Math.abs(y-WD_FORD-4)<14+pad&&x>wdStreamX(y)-40&&x<wdPathX(y)+8)return true;
  if(y>WD_VG-36&&y<WD_VG+14&&x>WD_VX[0]-14&&x<WD_VX[1]+14)return true;
  if(y>226&&y<304&&Math.abs(x-(392+4*Math.sin(y/14)))<12+pad)return true;
  if(wdSegD(x,y,WD_GTR)<9+pad||Math.hypot(x-70,(y-318)*1.6)<26)return true;
  return false;}
let WDW=null;
function wdWorld(){if(WDW)return WDW;
  const r=rng(4021),T=[],add=(k,x,y,h,p)=>T.push({k,x:Math.round(x),y:Math.round(y),h:wdH(h||0),s:(T.length%6)*7+13,p:p||0});   // 6 looks per kind and size, shared
  add('giant',86,236);add('giant',58,420);   // the liana hangs from the first one
  WD_OLD.forEach(([k,x,y,h,p])=>add(k,x,y,h,p));
  const old=T.slice(),far=(x,y,d)=>T.every(t=>Math.hypot(t.x-x,(t.y-y)*1.25)>=(t.k==='giant'?46:t.k==='aoak'?34:d))&&WD_BUSH.every(b=>Math.hypot(b.x-x,b.y-y)>22)
    &&Math.hypot(WD_LOG.x-x,(WD_LOG.y-y)*2)>30&&Math.hypot(WD_ROCK.x-x,WD_ROCK.y-y)>24;
  for(let gy=114;gy<WD_H-30;gy+=20)for(let gx=36;gx<WD_W-34;gx+=22){
    const x=gx+(r()-.5)*16+((gy/20)%2)*11,y=gy+(r()-.5)*10;
    if(x<34||x>WD_W-34||r()<.36||wdOpen(x,y,0)||!far(x,y,24))continue;
    const west=x<wdStreamX(y),q=r(),z=r();let k,p=Math.floor(r()*3);
    if(q<.07)k='stump';
    else if(west)k=q<.4?'fir':q<.52?'crook':q<.72?'birch':'oak';   // the old grove
    else k=q<.45?'fir':q<.6?'crook':q<.76?'birch':q<.88?'oak':'pine';
    if(k==='crook')p=Math.floor(z*4);
    const h=k==='fir'?28+Math.floor(z*48):k==='oak'?36+Math.floor(z*20):k==='birch'?40+Math.floor(z*20):k==='crook'?44+Math.floor(r()*20):k==='pine'?88+Math.floor(z*32):0;
    if(k==='pine'&&[WD_MEAD,WD_CLEAR].some(e=>wdInEll(x,y-h*.7,e,24)))continue;   // no high crown over the camp or the clearing
    if(y>400&&Math.abs(x-wdPathX(y))<WD_KIND[k].hw(h)+10)continue;   // nor over the path in
    if([WD_LOG,WD_ROCK,...WD_BUSH].some(b=>Math.abs(b.x-x)<WD_KIND[k].hw(h)+16&&b.y<y&&b.y>y-h))continue;
    if(old.some(t=>Math.abs(t.x-x)<WD_KIND[k].hw(h)+(t.k==='giant'?16:8)&&t.y<y&&t.y>y-h))continue;   // nothing hides an old tree's trunk
    add(k,x,y,h,p);}
  // no tree right behind or in front of the fallen log (a birch grew through it, Sisi 12 Dec 2026); taken out afterwards, so the rest stays put
  for(let i=T.length-1;i>=0;i--){const t=T[i];if(t.k!=='giant'&&Math.abs(t.x-WD_LOG.x)<34&&t.y>WD_LOG.y-24&&t.y<WD_LOG.y+t.h*.75)T.splice(i,1);}
  // fly agarics: clusters here and there, more by the giant roots, a fairy ring in the grove
  const M=[],mush=(x,y,n)=>{for(let i=0;i<n;i++)M.push({x:Math.round(x+(r()-.5)*14),y:Math.round(y+(r()-.5)*6),v:Math.floor(r()*4),s:M.length%5+3});};
  for(let i=0;i<30;i++){const x=40+r()*(WD_W-80),y=116+r()*(WD_H-150);
    if(Math.abs(x-wdStreamX(y))<wdStreamHW(y)+6||y>400&&Math.abs(x-wdPathX(y))<12||wdInEll(x,y,WD_CLEAR,-24)||wdInEll(x,y,WD_MEAD,-10))continue;mush(x,y,1+Math.floor(r()*3));}
  mush(114,242,3);mush(66,248,2);mush(86,432,3);mush(30+12,330,2);
  for(let i=0;i<9;i++){const a=i/9*Math.PI*2;M.push({x:Math.round(70+Math.cos(a)*15),y:Math.round(318+Math.sin(a)*8),v:3,s:3+i%5});}
  // no toadstool half hidden in a trunk or under a crown (Sisi, 12 Dec 2026)
  for(let i=M.length-1;i>=0;i--){const m=M[i];if(m.y>WD_H-48||T.some(t=>{const K=WD_KIND[t.k];return m.y<t.y+2&&m.y>t.y-K.up(t.h)&&Math.abs(m.x-t.x)<Math.max(6,K.hw(t.h));}))M.splice(i,1);}
  // the ground you can't walk through (2 px cells): trunks, bushes, the log, the rock
  const GW=WD_W>>1,G=new Uint8Array(GW*(WD_H>>1)),mark=(cx,cy,rx,ry)=>{
    for(let y=Math.floor((cy-ry)/2);y<=Math.ceil((cy+ry)/2);y++)for(let x=Math.floor((cx-rx)/2);x<=Math.ceil((cx+rx)/2);x++){
      if(x<0||y<0||x>=GW||y>=WD_H>>1)continue;if(((x*2-cx)/rx)**2+((y*2-cy)/ry)**2<=1)G[y*GW+x]=1;}};
  T.forEach(t=>{const [rx,ry]=WD_KIND[t.k].foot;mark(t.x,t.y-1,rx,ry);});
  WD_BUSH.forEach(b=>mark(b.x,b.y-1,13,7));mark(WD_LOG.x,WD_LOG.y-2,21,4);mark(WD_ROCK.x,WD_ROCK.y-2,14,5);
  return WDW={T,M,G,GW};}
function forestBlocked(x,y){
  if(y>WD_H-3)return Math.abs(x-wdPathX(y))>10;   // only the path leads out
  if(x<30||x>WD_W-30||y<108)return true;
  if(y>WD_H-24&&Math.abs(x-wdPathX(y))>13)return true;   // the trees along the bottom edge
  if(wdWater(x,y))return true;
  if(caveBlocked(x,y))return true;
  const w=wdWorld();return !!w.G[(y>>1)*w.GW+(x>>1)];
}
const WD_OBJ=[
  {x:wdPathX(WD_H-12),y:WD_H-12,label:'Back to the garden',act:()=>{av.target={x:wdPathX(WD_H),y:WD_H+4};},box:[wdPathX(WD_H)-14,WD_H-24,wdPathX(WD_H)+14,WD_H]},
  {vine:true,get x(){return WD_VX[wdSideOf(av.x,av.y)];},y:WD_VG,label:'Swing across',sub:'Hold on tight',act:()=>wdSwingGo(),box:[WD_PV.x-9,WD_PV.y+4,WD_PV.x+9,WD_PV.y+WD_L+8]},
  ...WD_BUSH.map((b,i)=>({x:b.x+(b.x<WD_CLEAR.x?-18:18),y:b.y+2,bush:i,get label(){return wdBag().bu[i]?'Picked today':'Pick berries';},
    get sub(){return wdBag().bu[i]?'They grow back tomorrow':WD_BERRIES+' berries';},act:()=>wdPick(i),box:[b.x-14,b.y-14,b.x+14,b.y+8]})),
];
function wdPick(i){const b=wdBag();if(b.bu[i]){wdSayAt('Picked today. They grow back tomorrow');try{Sfx.err();}catch(e){}return;}
  b.bu[i]=1;b.b+=WD_BERRIES;wdSave();try{Sfx.pop?Sfx.pop():Sfx.bub(.5);}catch(e){}
  for(let k=0;k<WD_BERRIES;k++)wdParts.push({kind:'berry',x:WD_BUSH[i].x-6+Math.random()*12,y:WD_BUSH[i].y-6,vx:(av.x-WD_BUSH[i].x)*1.4+(Math.random()-.5)*10,vy:-26-Math.random()*10,age:0,life:.7+k*.04});
  wdSayAt('+'+WD_BERRIES+' berries\nfor your crate');}   // two lines, the bubble as wide as the longer one (Vera)
function wdSayAt(t){sayFish(t,1800);}   // the speech bubble over you (sharp DOM text)

/* ---------- walking: a real path on a 4 px grid (round trees, along the stream, over the stones) ---------- */
function wdGo(tx,ty,cb,walk){
  const C=4,nx=Math.ceil(WD_W/C)+1,ny=Math.ceil((WD_H+4)/C)+1,blk=forestBlocked,run0=av.run;
  const ci=(x,y)=>[clamp(Math.round(x/C),0,nx-1),clamp(Math.round(y/C),0,ny-1)],P=(i,j)=>[i*C,j*C];
  const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
  const clear=(ax,ay,bx,by,f)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n;if(!f(ax+(bx-ax)*u,ay+(by-ay)*u))return false;}return true;};
  // long walks become a run (the forest is big); walking up to an animal never does, it would hear you
  const go=pts=>{const [lx,ly]=pts[pts.length-1],rn=!walk&&(run0||Math.hypot(lx-av.x,ly-av.y)>150);
    const step=k=>{const [x,y]=pts[k];av.run=rn;av.target=k===pts.length-1?{x,y,onArrive:cb}:{x,y,onArrive:()=>step(k+1)};};step(0);};
  if(clear(av.x,av.y,tx,ty,(x,y)=>!blk(x,y))){go([[tx,ty]]);return;}
  const [si,sj]=ci(av.x,av.y),[ti,tj]=ci(tx,ty),prev=new Int32Array(nx*ny).fill(-1),Q=[si+sj*nx];prev[si+sj*nx]=si+sj*nx;let found=false;
  for(let h=0;h<Q.length&&!found;h++){const c=Q[h],i=c%nx,j=(c-i)/nx;
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;const k=a+b*nx;if(prev[k]>=0)continue;
      if(!(a===ti&&b===tj)&&!ok(...P(a,b)))continue;prev[k]=c;if(a===ti&&b===tj){found=true;break;}Q.push(k);}}
  if(!found){go([[tx,ty]]);return;}
  const path=[];for(let k=ti+tj*nx;k!==si+sj*nx;k=prev[k])path.unshift(P(k%nx,(k-k%nx)/nx));path[path.length-1]=[tx,ty];
  const pts=[];let fx=av.x,fy=av.y,i=0;
  while(i<path.length){let far=i;for(let k=path.length-1;k>i;k--)if(clear(fx,fy,path[k][0],path[k][1],ok)){far=k;break;}pts.push(path[far]);[fx,fy]=path[far];i=far+1;}
  go(pts);
}

/* ---------- the liana ---------- */
// Sisi, 4 Dec 2026: "like Tarzan, hang on and swing". Walk to the bank, the liana swings over to you, you jump up, grab
// it, swing over the stream and let go on the other bank. On its own it swings back and settles.
const wdVineEnd=a=>[WD_PV.x+Math.sin(a)*WD_L,WD_PV.y+Math.cos(a)*WD_L];   // the hand: 3 px right of your middle, 29 px above your feet
const wdHang=a=>WD_VG-(WD_PV.y+Math.cos(a)*WD_L)-29;   // how high your feet are while you hold on (hands 30 px above them)
const wdSideOf=(x,y)=>x<wdStreamX(y)?0:1;
function wdSwingGo(){if(wdSw)return;const sd=wdSideOf(av.x,av.y);wdGo(WD_VX[sd],WD_VG,()=>wdSwingStart(sd));}
function wdSwingStart(sd){if(wdSw)return;for(const k in keys)keys[k]=false;
  av.target=null;av.moving=false;av.back=false;av.run=false;av.x=WD_VX[sd];av.y=WD_VG;wdSw={sd,ph:'reach',t:0,a0:wdVine.a,kick:0};setPrompt(null);lastPres='';}
function wdSwingUpdate(dt){
  const s=wdSw,A=s?(s.sd?1:-1)*WD_TH:0;
  if(!s||s.ph==='drop'){wdVine.va+=(-8.2*Math.sin(wdVine.a)-.5*wdVine.va)*dt;wdVine.a+=wdVine.va*dt;}   // a free pendulum, slowly settling
  if(!s)return;
  s.t+=dt;av.target=null;av.moving=false;
  if(s.ph==='reach'){const k=Math.min(1,s.t/.4),e=k*k*(3-2*k);wdVine.a=s.a0+(A-s.a0)*e;wdVine.va=0;
    if(k>=1){s.ph='jump';s.t=0;try{Sfx.hop(.4);}catch(e){}}}
  else if(s.ph==='jump'){const k=Math.min(1,s.t/.16);av.kh=wdHang(A)*(1-(1-k)*(1-k));
    if(k>=1){s.ph='swing';s.t=0;try{Sfx.whee?Sfx.whee(.5):Sfx.hop(.5);}catch(e){}sayFish('Wheee!',1300);}}
  else if(s.ph==='swing'){const k=Math.min(1,s.t/1.05),a=A*Math.cos(Math.PI*k);wdVine.a=a;av.x=wdVineEnd(a)[0]-3;av.kh=wdHang(a);
    s.kick=Math.round(Math.sin(Math.PI*k)*(s.sd?1:-1));   // the legs trail behind
    if(k>=1){s.ph='drop';s.t=0;s.h0=av.kh;wdVine.a=-A;wdVine.va=0;lastPres='';}}
  else{const k=Math.min(1,s.t/.3);av.x+=(s.sd?-1:1)*24*dt;av.kh=s.h0*(1-k*k);
    if(k>=1){av.kh=0;wdSw=null;lastPres='';try{Sfx.hop(.3);}catch(e){}
      for(let i=0;i<6;i++)wdParts.push({kind:'puff',x:av.x+(Math.random()-.5)*10,y:av.y-1,vx:(Math.random()-.5)*20,vy:-6-Math.random()*6,age:0,life:.4});}}
}

/* ---------- animals ---------- */
// they live on the east side (meadow and clearing) and come out of the trees at the edges
const wdAnimalFree=(x,y)=>!forestBlocked(x,y)&&x>wdStreamX(y)+20&&y<444&&Math.hypot(x-CV_FIRE.x,(y-CV_FIRE.y)*1.6)>36;   // animals keep clear of the camp fire
function wdSpawn(k,inside){for(let n=0;n<30;n++){let x,y;
    if(inside){const e=Math.random()<.6?WD_MEAD:WD_CLEAR,a=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*.8;x=e.x+Math.cos(a)*e.rx*d;y=e.y+Math.sin(a)*e.ry*d;}
    else if(Math.random()<.6){x=WD_W-38;y=120+Math.random()*300;}else{x=250+Math.random()*(WD_W-300);y=112;}
    if(!wdAnimalFree(x,y))continue;
    wdAnimals.push({k,x,y,vx:0,vy:0,face:x>WD_W/2?-1:1,hop:0,flee:0,wait:Math.random()*2,zig:0,r:k==='boar'?8:5,react:0,dodge:0});return;}}
function animalUpdate(a,dt){
  if(wdCalm){a.vx=0;a.vy=0;a.hop=0;a.react=0;return;}
  const boar=a.k==='boar',d=Math.hypot(a.x-av.x,a.y-av.y),run=boar?54:72,walk=boar?14:18,near=(boar?46:58)*(av.run?1.6:1);
  if(a.react>0){a.react-=dt;if(a.react<=0){a.vx=a.dx;a.vy=a.dy;a.dodge=.38;a.flee=1.5;}}   // the jump aside, a moment after the throw
  if(a.dodge>0)a.dodge-=dt;
  else{
    if(d<near&&!(wdSw&&wdSw.ph!=='reach')){const ux=(a.x-av.x)/(d||1),uy=(a.y-av.y)/(d||1),sp=Math.hypot(a.vx,a.vy),dot=sp?(a.vx*ux+a.vy*uy)/sp:-1;
      if(a.flee<=0||dot<.2){a.vx=ux*run;a.vy=uy*run*.7;}a.flee=1.4;}
    if(a.flee>0){a.flee-=dt;
      if(!boar){a.zig-=dt;if(a.zig<=0){a.zig=.2+Math.random()*.25;const sp=Math.hypot(a.vx,a.vy)||run,ang=Math.atan2(a.vy,a.vx)+(Math.random()<.5?-1:1)*(.45+Math.random()*.5);a.vx=Math.cos(ang)*sp;a.vy=Math.sin(ang)*sp;}}}   // rabbits zigzag
    else{a.wait-=dt;if(a.wait<=0){a.wait=1.5+Math.random()*2.5;const ang=Math.random()*Math.PI*2;a.vx=Math.cos(ang)*walk;a.vy=Math.sin(ang)*walk*.5;if(Math.random()<.3){a.vx=0;a.vy=0;}}}
  }
  const mul=boar?1:(a.hop%1)<.6?1.45:.32,nx=a.x+a.vx*dt*mul,ny=a.y+a.vy*dt*mul;   // rabbits cover ground in the air, not while sitting
  if(!wdAnimalFree(nx,ny)){
    if(a.flee>0&&(nx>WD_W-34||ny<110)){a.gone=true;return;}   // ran off into the trees
    a.vy=-a.vy;a.vx=a.flee>0?a.vx:-a.vx;if(!wdAnimalFree(a.x+a.vx*dt,a.y+a.vy*dt))a.vx=-a.vx;}
  else{a.x=nx;a.y=ny;}
  if(a.vx)a.face=a.vx>0?1:-1;
  if(boar)a.hop=(a.vx||a.vy)?a.hop+dt*7:0;
  else{const rate=a.flee>0?3.2:2.2;a.hop=(a.vx||a.vy)?a.hop+dt*rate:Math.min(Math.ceil(a.hop),a.hop+dt*rate);}   // a hop that has started always lands
}

/* ---------- the spear ---------- */
function wdThrow(tx,ty){
  if(wdSpear)return;
  if(wdSpearsLeft()<=0){wdSayAt('No spears left today');try{Sfx.err();}catch(e){}return;}
  const b=wdBag();b.sp++;wdSave();
  const sx=av.x,sy=av.y-10,d=Math.hypot(tx-sx,ty-sy)||1,ux=(tx-sx)/d,uy=(ty-sy)/d;
  wdSpear={x:sx,y:sy,ux,uy,left:Math.min(110,d+10),stuck:0};av.target=null;av.moving=false;av.back=ty<av.y;
  try{Sfx.cast?Sfx.cast(.4):Sfx.hop(.4);}catch(e){}
  // they hear it: the one you aim at may jump aside (rabbits often, boar less), the others nearby bolt
  if(!wdCalm)wdAnimals.forEach(a=>{if(a.gone)return;const dTo=Math.hypot(a.x-tx,a.y-4-ty),dMe=Math.hypot(a.x-av.x,a.y-av.y),run=a.k==='boar'?54:72;
    if(dTo<16){if(Math.random()<(a.k==='rabbit'?.55:.32)){const s=Math.random()<.5?-1:1,sp=a.k==='rabbit'?125:85;a.react=.05+Math.random()*.12;a.dx=-uy*s*sp;a.dy=ux*s*sp*.8;a.dodged=1;}}
    else if(dMe<110){a.flee=1.4;a.vx=(a.x-av.x)/(dMe||1)*run;a.vy=(a.y-av.y)/(dMe||1)*run*.7;}});
}
function spearUpdate(dt){
  const s=wdSpear;if(!s)return;
  if(s.stuck>0){s.stuck-=dt;if(s.stuck<=0)wdSpear=null;return;}
  const step=175*dt;s.x+=s.ux*step;s.y+=s.uy*step;s.left-=step;
  const hit=wdAnimals.find(a=>!a.gone&&Math.hypot(s.x-a.x,(s.y-(a.y-4))*1.2)<a.r);
  if(hit){hit.gone=true;wdSpear=null;const b=wdBag();b.m[hit.k]++;wdSave();wdAnimals.forEach(a=>{a.dodged=0;});
    for(let k=0;k<10;k++)wdParts.push({kind:'puff',x:hit.x,y:hit.y-4,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*30-6,age:0,life:.5+Math.random()*.3});
    wdParts.push({kind:'meat',m:hit.k,x:hit.x,y:hit.y-6,age:0,life:1});
    wdSayAt('+1 '+WD_MEAT[hit.k].n);try{Sfx.yay(.35);}catch(e){}
    wdSpawnT=4+Math.random()*4;return;}
  if(s.left<=0||s.x<0||s.x>WD_W||s.y<100||s.y>WD_H){s.stuck=1.2;try{Sfx.plop(.3);}catch(e){}
    wdSayAt(wdAnimals.some(a=>a.dodged)?'It jumped aside!':'Missed');wdAnimals.forEach(a=>{a.dodged=0;});}
}

/* ---------- input and update ---------- */
// too far for a throw: walk (never run) up to about 84 px first, then throw where it is now
function wdAim(a){const d=Math.hypot(a.x-av.x,a.y-av.y);av.run=false;if(d<=100){wdThrow(a.x,a.y-4);return;}
  const k=84/d;wdGo(a.x+(av.x-a.x)*k,a.y+(av.y-a.y)*k,()=>{if(!a.gone&&Math.hypot(a.x-av.x,a.y-av.y)<=112)wdThrow(a.x,a.y-4);},true);}
function wdAnimalAt(lx,ly){return wdAnimals.find(a=>!a.gone&&Math.hypot(lx-a.x,(ly-(a.y-4))*1.1)<a.r+8);}
function forestPointer(lx,ly){
  if(wdSw)return;
  const a=wdAnimalAt(lx,ly);if(a){wdAim(a);return;}
  if(elfTap(lx,ly))return;   // an elf, if one is out: it is small and in front, so it goes before the bush or liana behind it
  if(townTap('forest',lx,ly))return;   /* a resident: small and in front of the bush they pick or the stream they fish, so before those (22 Dec 2026: a tap on Pia picked the bush behind her) */
  for(const o of WD_OBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
    if(o.vine){wdSwingGo();return;}
    if(o===WD_OBJ[0]){wdGo(o.x,WD_H-6,()=>{av.target={x:wdPathX(WD_H),y:WD_H+4};});return;}
    wdGo(o.x,o.y,o.act);return;}}
  if(caveTap(lx,ly))return;   // a Neanderthal
  wdGo(clamp(lx,31,WD_W-31),clamp(ly,109,WD_H-4));
}
// E or space: what you stand at (bush, liana), otherwise throw at the nearest animal in reach
function forestAct(){
  if(wdSw)return;
  if(houseNear&&houseNear.act){houseNear.act();return;}
  const a=wdAnimals.filter(q=>!q.gone).sort((p,q)=>Math.hypot(p.x-av.x,p.y-av.y)-Math.hypot(q.x-av.x,q.y-av.y))[0];
  if(a)wdAim(a);
}
function forestUpdate(dt,t){
  if(av.y>WD_H+1){exitForest();return;}
  wdSwingUpdate(dt);elfTick();   // shy elves vanish when you come near
  houseNear=null;
  if(wdSw)setPrompt(null);
  else{let bd=1e9;for(const o of WD_OBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<24&&d<bd){bd=d;houseNear=o;}}
    if(houseNear)setPrompt(houseNear.label,houseNear===WD_OBJ[0]?'↓':'E');else setPrompt(null);}
  wdAnimals.forEach(a=>animalUpdate(a,dt));wdAnimals=wdAnimals.filter(a=>!a.gone);
  if(wdAnimals.length<3){wdSpawnT-=dt;if(wdSpawnT<=0){wdSpawn(wdAnimals.some(a=>a.k==='boar')?'rabbit':Math.random()<.5?'boar':'rabbit');wdSpawnT=5+Math.random()*5;}}
  spearUpdate(dt);wdBirdsUpdate(dt);
  wdParts.forEach(q=>{q.age+=dt;if(q.kind==='puff'||q.kind==='berry'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.kind==='berry'?90*dt:-8*dt;}if(q.kind==='meat'){q.x+=(av.x-q.x)*Math.min(1,dt*4);q.y+=(av.y-14-q.y)*Math.min(1,dt*4);}});
  wdParts=wdParts.filter(q=>q.age<q.life);
  // the view follows you, a little behind
  const tx=av.x,ty=av.y-(av.kh||0)-wdLead();if(!wdCam)wdCam={x:tx,y:ty};else{const k=Math.min(1,dt*5);wdCam.x+=(tx-wdCam.x)*k;wdCam.y+=(ty-wdCam.y)*k;}
}

/* ---------- where the trails go (Sisi, 12 Dec 2026: "the paths lead nowhere"): little wooden signs, a picture and an arrow, no words ---------- */
const WD_SIGNS=[{x:406,y:312,ic:'fire',ar:'u'},{x:300,y:464,ic:'wave',ar:'l'}];   // the camp up in the meadow, the stream and the grove to the west (the path down is the way you came)
function drawWdSign(o,nt){const sh=c=>mix(c,'#16214a',nt*.55),{x,y}=o,bx=x-8,by=y-19;
  X.globalAlpha=.22;ell(x,y+1,4,1,'#13240f');X.globalAlpha=1;
  R(x-1,y-11,3,11,sh('#2a2430'));R(x,y-11,1,11,sh('#7a5434'));   // the post
  R(bx,by,17,10,sh('#2a2430'));R(bx+1,by+1,15,8,sh('#c9a46a'));R(bx+1,by+1,15,1,sh('#e0c288'));R(bx+1,by+8,15,1,sh('#a8844e'));R(bx+2,by+4,1,1,sh('#a8844e'));R(bx+14,by+6,1,1,sh('#a8844e'));
  if(winterOn()){R(bx+1,by+1,15,1,sh(SNW.b));R(bx+2,by+1,7,1,sh(SNW.hi));}   // a line of snow along the board's top, inside the outline (Vera)
  const ix=bx+2,iy=by+2,P=(a,b2,w,h,c)=>R(ix+a,iy+b2,w,h,sh(c));
  if(o.ic==='fire'){P(1,4,5,1,'#5e3f26');P(2,1,3,3,'#e87a2a');P(3,0,1,1,'#e87a2a');P(3,2,1,2,'#f6c84a');}
  else if(o.ic==='home'){P(0,2,7,1,'#b8443a');P(1,1,5,1,'#b8443a');P(2,0,3,1,'#b8443a');P(1,3,5,3,'#fff6e0');P(3,4,1,2,'#5e3f26');}
  else{P(0,1,2,1,'#3a86a2');P(2,0,2,1,'#3a86a2');P(4,1,2,1,'#3a86a2');P(0,4,2,1,'#2f7590');P(2,3,2,1,'#2f7590');P(4,4,2,1,'#2f7590');}
  const ax=bx+11,ay=by+2,A=(a,b2)=>R(ax+a,ay+b2,1,1,sh('#2a2430'));
  if(o.ar==='u'){A(1,0);A(0,1);A(1,1);A(2,1);for(let k=2;k<6;k++)A(1,k);}
  else if(o.ar==='d'){for(let k=0;k<4;k++)A(1,k);A(0,4);A(1,4);A(2,4);A(1,5);}
  else{A(0,2);A(1,1);A(1,2);A(1,3);for(let k=2;k<4;k++)A(k,2);A(2,0);A(2,4);}}
/* ---------- robins in the clearing (Sisi, 12 Dec 2026: "the clearing is empty"): they hop and peck, fly up when you come close, land elsewhere ---------- */
let wdBirds=[];
function wdBirdSpot(fx,fy){for(let n=0;n<20;n++){const a=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*.8,x=Math.round(WD_CLEAR.x+Math.cos(a)*WD_CLEAR.rx*d),y=Math.round(WD_CLEAR.y+Math.sin(a)*WD_CLEAR.ry*d);
  if(!forestBlocked(x,y)&&Math.hypot(x-fx,y-fy)>60)return {x,y};}return {x:WD_CLEAR.x,y:WD_CLEAR.y-30};}
function wdBirdsInit(){wdBirds=[0,1,2].map(i=>{const p=wdBirdSpot(-999,-999);return {x:p.x,y:p.y,z:0,ph:'g',t:Math.random()*2,face:Math.random()<.5?1:-1,peck:0,hop:0,tx:0,ty:0,fl:0};});}
function wdBirdsUpdate(dt){if(wdCalm)return;
  const near=(b,x,y,r)=>Math.hypot(b.x-x,b.y-y)<r;
  wdBirds.forEach((b,i)=>{
    if(b.ph==='g'){b.t-=dt;b.peck=Math.max(0,b.peck-dt);if(b.hop>0){b.hop=Math.max(0,b.hop-dt);b.x+=b.face*18*dt;}
      if(b.t<=0){const q=Math.random();if(q<.55)b.peck=.25;else if(q<.85){b.hop=.18;if(Math.random()<.3)b.face=-b.face;if(forestBlocked(Math.round(b.x+b.face*6),Math.round(b.y)))b.face=-b.face;}else b.face=-b.face;b.t=.4+Math.random()*1.4;}
      const scare=near(b,av.x,av.y,34)||wdAnimals.some(a=>!a.gone&&near(b,a.x,a.y,22))||(wdSpear&&near(b,wdSpear.x,wdSpear.y,30));
      if(scare){const p=wdBirdSpot(av.x,av.y);b.ph='f';b.sx=b.x;b.sy=b.y;b.tx=p.x+(i-1)*6;b.ty=p.y+(i%2)*4;b.fl=0;b.face=b.tx>b.x?1:-1;b.dur=Math.max(.9,Math.hypot(b.tx-b.x,b.ty-b.y)/80);try{if(i===0)Sfx.flap&&Sfx.flap();}catch(e){}}}
    else{b.fl+=dt;const k=Math.min(1,b.fl/b.dur);b.x=b.sx+(b.tx-b.sx)*k;b.y=b.sy+(b.ty-b.sy)*k;b.z=Math.round(Math.sin(k*Math.PI)*22);if(k>=1){b.ph='g';b.z=0;b.t=.6+Math.random();}}});}
function drawWdBird(b,nt){const sh=c=>mix(c,'#16214a',nt*.55),x=Math.round(b.x),y=Math.round(b.y),f=b.face,px=(a,yy,w,h,c)=>R(f>0?x+a:x-a-w+1,yy,w,h,sh(c));
  X.globalAlpha=b.z?.14:.22;ell(x,y+1,b.z?2:3,1,'#13240f');X.globalAlpha=1;
  const yy=y-b.z,fl=b.ph==='f',wing=fl&&Math.floor(b.fl*14)%2===0,pk=b.peck>0?1:0;
  // a round brown body, an orange-red breast, a little dark head with a white eye-ring dot, legs
  if(!fl){R(x-1,y-1,1,1,sh('#5e3f26'));R(x+1,y-1,1,1,sh('#5e3f26'));}
  px(-3,yy-5,6,4,'#2a2430');px(-2,yy-6,4,1,'#2a2430');px(1+pk,yy-8+pk*2,4,4,'#2a2430');
  px(-2,yy-5,4,3,'#8a6444');px(-2,yy-5,4,1,'#a07a50');px(0,yy-4,2,2,'#e0703a');px(1,yy-3,1,1,'#f09050');
  px(2+pk,yy-7+pk*2,2,2,'#6a4a30');px(3+pk,yy-7+pk*2,1,1,'#1a1418');px(4+pk,yy-6+pk*2,1,1,'#e8b04a');
  px(-4,yy-4,1,1,'#5e3f26');
  if(fl){if(wing){px(-2,yy-9,3,3,'#2a2430');px(-1,yy-8,2,2,'#7a5a3c');}else{px(-2,yy-3,3,2,'#2a2430');px(-1,yy-3,2,1,'#7a5a3c');}}}
/* ---------- drawing (Bob) ---------- */
// Sisi, 4 Dec 2026: lush like a cosy pixel forest, not the same tree over and over. Firs in three greens, round
// broadleaf trees made of leaf clumps (light from the top left), birches, stumps, two giant old trees with lianas,
// fly agarics. Every sprite is drawn once and kept; night copies are tinted from the day ones.
const WDC={floor:'#4e7f34',floorD:'#43702c',floorL:'#5e8f3c',clear:'#79a852',clearL:'#86b45c',trunk:'#5e3f26',trunkD:'#3f2a18',trunkL:'#7a5434',
  can:'#2f6b34',canD:'#1f4a26',canM:'#3f8a40',canL:'#58a84a',path:'#c9a46a',pathD:'#a8844e',fern:'#4f9e43',fernL:'#7cc05a'};
const FIR_PALS=[['#163a22','#1f5a2e','#2e7a36','#4a9a40','#7cc05a','#a8dc6a'],['#112c26','#1a4638','#245e48','#367a58','#5a9e78','#86c49c'],
  ['#1f3618','#2c5222','#3e6e2a','#588c34','#86b04a','#b0d06a']];
const OAK_PALS=[['#24552a','#357a34','#4f9a3e','#7cc05a'],['#21482e','#2f6640','#448552','#6aa86e'],['#3a5f24','#517f30','#6c9c3a','#97c058']];
const cR=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
function cDisc(c,cx,cy,r,col){c.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy+r*.6)));c.fillRect(cx-w,cy+dy,2*w+1,1);}}
// a sprite canvas; ol: a 1 px outline drawn round everything afterwards
function wdPaint(w,h,fn,ol){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');fn(c);c.setTransform(1,0,0,1,0,0);
  if(ol){const d=c.getImageData(0,0,w,h).data,a=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>0;c.fillStyle=ol;
    for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))c.fillRect(x,y,1,1);}
  return cv;}
function wdTint(cv,k){if(!k)return cv;const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d');
  c.drawImage(cv,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=k;c.fillStyle='#16214a';c.fillRect(0,0,o.width,o.height);return o;}
// one clump of leaves: a shaded crescent bottom right, the body, a lit crescent top left with a few highlight strokes,
// little bumps on the edge so it never reads as a perfect circle
function wdClump(c,x,y,rr,P,r){
  cDisc(c,x+1,y+2,rr,P[0]);
  for(let i=0;i<3;i++){const a=-2.6+i*.9+(r()-.5)*.3;cDisc(c,Math.round(x+Math.cos(a)*rr),Math.round(y+Math.sin(a)*rr),rr>5?2:1,a<-1.4?P[2]:P[1]);}
  cDisc(c,x,y,rr,P[1]);
  const o=Math.max(1,Math.round(rr*.14));   // the lit edge grows with the clump
  if(rr>2){cDisc(c,x-o,y-o,rr-o,P[2]);cDisc(c,x+o,y+o,rr-2*o,P[1]);}
  if(rr>3)for(let i=0;i<2+Math.floor(rr/6);i++){const a=-2.6+i*.5+(r()-.5)*.3,px=Math.round(x-o+Math.cos(a)*(rr-o-1)),py=Math.round(y-o+Math.sin(a)*(rr-o-1));cR(c,px,py,2,1,P[3]);}
  for(let i=0;i<Math.floor(rr/2);i++){const a=(r()-.2)*1.6,d=rr*(.35+r()*.4);cR(c,Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d),1,1,P[0]);}}
// winter (December, like the garden's hedges): snow lies along the top of each tier of a fir, two rows where the
// tier is flat near the trunk, one along the slopes, a ragged shaded edge below; lit white on the left, blue-grey right.
// No r() here, so the summer and winter trees share the same shape.
let wdSnowNow=false;
function wdFirSnow(c,w,cx,k,t0,t1,maxHalf){
  for(let dx=-maxHalf;dx<=maxHalf;dx++){const x=cx+dx;if(x<1||x>=w-1)continue;
    let y=t0;while(y<t1&&Math.max(1,Math.round(maxHalf*(.22+.78*(y-t0)/Math.max(1,t1-t0))))<Math.abs(dx))y++;
    if(y>=t1-1)continue;   // the very tips stay green: snow slides off them
    const lit=dx<0,inner=Math.abs(dx)<=maxHalf*.45;
    cR(c,x,y,1,1,lit?SNW.hi:dx>maxHalf*.35?SNW.lo:SNW.b);
    if(inner&&((dx+k)&3)!==3)cR(c,x,y+1,1,1,lit?SNW.b:SNW.sh);}}
// snow on a round crown (oaks, birches, giant trees): only along its top edge, where snow would really lie, never on the
// clumps inside (Bob: caps on every clump read as white dashes all over the tree). Two rows where the top is flat, one on
// the shoulders, none down the steep sides; lit white on the left, blue-grey on the right.
function wdTopSnow(c,w,h,maxY){const d=c.getImageData(0,0,w,h).data,top=[];
  for(let x=0;x<w;x++){let y=0;while(y<maxY&&d[(y*w+x)*4+3]===0)y++;top.push(y<maxY?y:-1);}
  for(let x=1;x<w-1;x++){const y=top[x];if(y<0||top[x-1]<0||top[x+1]<0)continue;const sl=Math.abs(top[x+1]-top[x-1]);if(sl>=4)continue;
    const lit=x<w*.45,rt=x>w*.62;cR(c,x,y,1,1,lit?SNW.hi:rt?SNW.lo:SNW.b);
    if(sl<=1){cR(c,x,y+1,1,1,lit?SNW.b:rt?SNW.sh:SNW.b);if((x*7)%5<2)cR(c,x,y+2,1,1,rt?SNW.sh:SNW.lo);}
    else if(sl<=2&&(x*3)%4<2)cR(c,x,y+1,1,1,rt?SNW.sh:SNW.lo);}}
// a fir: tiers of branches whose tips hang down in even teeth, lit from the left, a clean dark outline
function firCv(h,seed,p){const PAL=FIR_PALS[p||0],w=(Math.round(h*[.68,.5,.6][seed%3])|1)+2,cx=(w-1)>>1,r=rng(seed*97+h);
  return wdPaint(w,h+1,c=>{const P=(x,y,i)=>{if(x<1||x>=w-1)return;cR(c,x,y,1,1,PAL[i]);};
    const th=Math.max(3,Math.round(h*.1));for(let y=h-th;y<h;y++){cR(c,cx-1,y,1,1,'#6a4a30');cR(c,cx,y,1,1,'#4a2e1a');cR(c,cx+1,y,1,1,'#3a2414');}
    const tiers=Math.max(3,Math.round(h/10)),top=1,bot=h-th+1;
    for(let k=0;k<tiers;k++){
      const t0=Math.round(top+(bot-top)*k/(tiers+.4)),t1=Math.round(top+(bot-top)*(k+1.4)/(tiers+.4)),
        maxHalf=Math.min(cx-1,Math.max(2,Math.round((cx-1)*(.3+.7*(k+1)/tiers)*(.92+.1*r()))));
      for(let y=t0;y<=t1;y++){const f=(y-t0)/Math.max(1,t1-t0),half=Math.max(1,Math.round(maxHalf*(.22+.78*f)));
        for(let dx=-half;dx<=half;dx++){
          if(y===t1&&((dx+half+k)&3)>1)continue;   // the tips: two pixels down, two up, all along the bottom of the tier
          let col=dx<-half*.3?3:dx>half*.35?1:2;
          if(f<.34&&dx<=0)col=Math.min(4,col+1);   // the top of each tier catches the light
          if(y>=t1-1)col=Math.min(col,y===t1?1:2);   // the underside of a tier is in shade
          P(cx+dx,y,col);}}
      // needle strokes: short slants on the lit side, a few dark ones on the shaded side
      for(let i=0;i<3;i++){const y=t0+2+Math.floor(r()*Math.max(1,t1-t0-3)),x=cx-1-Math.floor(r()*maxHalf*.6);P(x,y,4);P(x+1,y-1,4);if(PAL[5])P(x+1,y-2,5);}
      for(let i=0;i<2;i++){const y=t0+3+Math.floor(r()*Math.max(1,t1-t0-3)),x=cx+1+Math.floor(r()*maxHalf*.5);P(x,y,0);P(x+1,y+1,0);}
      if(wdSnowNow)wdFirSnow(c,w,cx,k,t0,t1,maxHalf);
    }
    P(cx,0,4);P(cx,1,3);if(wdSnowNow){cR(c,cx,0,1,1,SNW.hi);cR(c,cx,1,1,1,SNW.b);}
  },'#10241a');}
// a round broadleaf tree: a short trunk with roots, a crown of leaf clumps
function oakCv(h,seed,p){const P=OAK_PALS[p||0],w=(Math.round(h*.9)|1)+2,cx=(w-1)>>1,r=rng(seed*131+h);
  return wdPaint(w,h+1,c=>{const th=Math.round(h*.42),ty=h-th;
    cR(c,cx-2,ty,5,th,'#5e3f26');cR(c,cx-2,ty,1,th,'#7a5434');cR(c,cx+2,ty,1,th,'#3f2a18');
    cR(c,cx-4,h-2,9,2,'#5e3f26');cR(c,cx-3,h-3,7,1,'#5e3f26');cR(c,cx-4,h-2,1,2,'#7a5434');cR(c,cx+4,h-2,1,2,'#3f2a18');
    for(let i=0;i<6;i++){cR(c,cx-2-(i>>1),ty-i,2,1,'#5e3f26');cR(c,cx+1+(i>>1),ty-i,2,1,'#4a3220');}
    const R0=Math.round((w-2)*.42),cy=Math.round(h*.38),bl=[[0,0,R0*.6]],n=6+Math.floor(r()*3);
    for(let i=0;i<n;i++){const a=-Math.PI/2+i/n*Math.PI*2+r()*.4,d=R0*(.42+r()*.18);bl.push([Math.cos(a)*d,Math.sin(a)*d*.82,R0*(.36+r()*.14)]);}
    bl.sort((a,b)=>a[1]-b[1]).forEach(([dx,dy,rr])=>wdClump(c,cx+Math.round(dx),cy+Math.round(dy),Math.max(3,Math.round(rr)),P,r));
    if(wdSnowNow)wdTopSnow(c,w,h+1,ty);
  },'#14281a');}
// a birch: a long white trunk with black marks that runs up into an upright, airy oval crown (it never pokes out on top)
function birchCv(h,seed){const P=['#3f7a2e','#5c9a3c','#84bc52','#b4dc78'],w=(Math.round(h*.6)|1)+2,cx=(w-1)>>1,r=rng(seed*53+h);
  return wdPaint(w,h+1,c=>{const ct=1,cb=Math.round(h*.64),ccy=Math.round((ct+cb)/2),crx=(w-2)/2-4,cry=(cb-ct)/2-3,top=Math.round(ccy-cry*.4);
    for(let y=top;y<h;y++){cR(c,cx-1,y,3,1,'#e6e0d4');cR(c,cx-1,y,1,1,'#ffffff');cR(c,cx+1,y,1,1,'#b4ac9e');}
    for(let y=top+2;y<h-3;y+=3+Math.floor(r()*3))cR(c,cx-(r()<.5?1:0),y,2,1,'#2a2430');
    cR(c,cx-1,h-2,3,2,'#6a5f52');cR(c,cx-2,h-1,5,1,'#6a5f52');
    for(let i=0;i<4;i++){const y=ccy+Math.floor(r()*cry*.8),s=i%2?1:-1;for(let k=1;k<5;k++)cR(c,cx+s*(1+k),y-k,1,1,'#4a4038');}   // thin twigs between the clumps
    // clumps spread evenly round the oval (left and right in turn), one on top of the trunk, one in the middle
    const cl=[[0,ct+4-ccy,4],[0,0,4]],n=8+Math.floor(r()*3);
    for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2+(r()-.5)*.5,d=.55+r()*.35;cl.push([Math.cos(a)*crx*d,Math.sin(a)*cry*d,3+Math.floor(r()*2)]);}
    cl.sort((p,q)=>p[1]-q[1]).forEach(([dx,dy,rr])=>wdClump(c,cx+Math.round(dx),ccy+Math.round(dy),rr,P,r));
    if(wdSnowNow)wdTopSnow(c,w,h+1,cb);
  },'#24381a');}
// a giant old tree: buttress roots, moss, a hollow, a huge crown with lianas hanging from it
function giantCv(seed){const w=118,h=134,cx=58,r=rng(seed*7+3),bark='#5e4030',bd='#3f2a1c',bl='#7d5a3c';
  return wdPaint(w,h,c=>{const base=h-2;
    for(let y=62;y<=base;y++){const k=(y-62)/(base-62),hw=Math.round(8+Math.pow(Math.max(0,k-.5)/.5,2)*13);cR(c,cx-hw,y,hw*2+1,1,bark);cR(c,cx-hw,y,2,1,bl);cR(c,cx+hw-1,y,2,1,bd);}
    [-1,1].forEach(s=>{for(let i=0;i<12;i++)cR(c,cx+s*(21+i)-(s<0?1:0),base-Math.floor(i/5),2,1,i%4===3?bd:bark);});
    for(let x=cx-6;x<=cx+6;x+=3)for(let y=70+(x&1)*4;y<base-6;y+=7)cR(c,x,y,1,4,bd);
    for(let i=0;i<16;i++)cR(c,cx-8+Math.floor(r()*5),78+Math.floor(r()*44),2,2,'#5e9a40');
    cR(c,cx-2,96,5,9,'#2a1c14');cR(c,cx-1,97,3,7,'#160e0a');
    for(let i=0;i<18;i++){cR(c,cx-5-i,70-Math.round(i*.9),4,3,bark);cR(c,cx-5-i,70-Math.round(i*.9),4,1,bl);cR(c,cx+2+i,72-Math.round(i*.85),4,3,bark);cR(c,cx+2+i,74-Math.round(i*.85),4,1,bd);}
    const cy=46,G=PAD_PALS.oak[0];[[0,-20,30,18],[-28,-12,24,15],[28,-10,24,15]].forEach(([dx,dy,a,b])=>wdPad(c,cx+dx,cy+dy,a,b,G,r));
    [[-48,18,10,40],[-26,24,8,24],[20,24,8,28],[38,18,10,44]].forEach(([dx,dy,n,l])=>wdMoss(c,cx+dx,cy+dy,n,l,r));
    [[-42,10,15,12],[42,12,15,12],[-19,14,20,13],[19,16,20,13],[0,2,24,14],[-22,-22,16,11],[20,-24,18,11],[-2,-32,18,11]].forEach(([dx,dy,a,b])=>wdPad(c,cx+dx,cy+dy,a,b,G,r));
    if(wdSnowNow)wdTopSnow(c,w,h,cy+10);
  },'#10241a');}
/* ---------- the old forest (Sisi, 24 Dec 2026: "too repetitive, similar silhouettes": ancient oaks, towering pines,
   crooked trunks, hanging moss). Every kind has its own outline; few details per tree: calm crowns of leaf pads, lit top left,
   shaded below. ---------- */
const PAD_PALS={oak:[['#1f5a2e','#2f7a3a','#4f9e43','#7dc46c'],['#1f5a2e','#4a7a32','#6f9f4a','#84bc52']],
  pine:['#1f5a2e','#2f7a3a','#3c8a3a','#7dc46c'],crook:[['#2f7a3a','#5c9a3c','#84bc52','#b8e0a8'],['#1f5a2e','#4a7a32','#5f9a50','#8fd17c']]};
const BARK={oak:['#3b2a22','#6b4430','#8a5a36'],pine:['#6b4430','#a06c48','#cf9670'],crook:['#3b2a22','#5a3420','#8a5a36']};
function cEll(c,cx,cy,rx,ry,col){c.fillStyle=col;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-dy*dy/((ry+.4)*(ry+.4)))));c.fillRect(cx-w,cy+dy,2*w+1,1);}}
// one flat pad of leaves: a bumpy edge, shade below, body, a lit patch top left
function wdPad(c,x,y,rx,ry,P,r){x=Math.round(x);y=Math.round(y);const n=Math.max(5,Math.round(rx/2.6)),b=Math.max(2,Math.round(ry*.42)),B=[];
  for(let i=0;i<n;i++){const a=(i+.5+(r()-.5)*.5)/n*Math.PI*2;B.push([Math.round(Math.cos(a)*(rx-b*.7)),Math.round(Math.sin(a)*(ry-b*.7)),b]);}
  const lay=(dx,dy,k,col)=>{cEll(c,x+dx,y+dy,Math.max(1,Math.round(rx*k)-1),Math.max(1,Math.round(ry*k)-1),col);B.forEach(([p,q,s])=>cDisc(c,x+dx+Math.round(p*k),y+dy+Math.round(q*k),Math.max(1,Math.round(s*k)),col));};
  lay(0,1,1,P[0]);lay(-1,-1,.9,P[1]);lay(-Math.round(rx*.2),-Math.round(ry*.32),.58,P[2]);
  for(let i=0;i<Math.max(1,Math.round(rx/7));i++)cR(c,x-Math.round(rx*(.62-i*.3)),y-Math.round(ry*(.5+(i%2)*.18)),2+(rx>10?1:0),1,P[3]);}
// a trunk or a limb along points, w0 thick at the start, w1 at the end: dark right edge, body, lit left edge
function wdLimb(c,pts,w0,w1,K){const L=[];for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],n=Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay)));for(let k=0;k<n;k++)L.push([ax+(bx-ax)*k/n,ay+(by-ay)*k/n]);}
  L.push(pts[pts.length-1]);const st=(f,col)=>L.forEach(([x,y],i)=>{const w=Math.max(1,Math.round(w0+(w1-w0)*i/L.length)),[a,b,s,t]=f(w);if(s>0)cR(c,Math.round(x-w/2)+a,Math.round(y-w/4)+b,s,t,col);});
  st(w=>[0,0,w,Math.max(1,w>>1)+1],K[0]);st(w=>[0,0,w-(w>5?2:1),Math.max(1,w>>1)],K[1]);st(w=>[0,0,w>8?2:w>2?1:0,1],K[2]);}
// a smooth curve through a few points, so trunks bend instead of breaking
function wdCurve(P,n){const o=[],q=i=>P[clamp(i,0,P.length-1)];for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,d,e]=[q(i-1),q(i),q(i+1),q(i+2)];
  o.push([0,1].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t)));}o.push(P[P.length-1]);return o;}
// hanging moss: thin strands of different lengths side by side, each fading out in a single pixel
function wdMoss(c,x,y,w,len,r){x=Math.round(x);y=Math.round(y);for(let i=0;i<w;i+=2){const l=Math.max(4,Math.round(len*(.45+r()*.55)));
  cR(c,x+i,y,2,Math.round(l*.7),'#6f9474');cR(c,x+i,y,1,l,i%4?'#6f9474':'#8fd17c');if(l>9)cR(c,x+i+1,y+Math.round(l*.35),1,Math.round(l*.3),'#5f9a50');}}
const wdFlip=cv=>{const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d');c.translate(cv.width,0);c.scale(-1,1);c.drawImage(cv,0,0);return o;};
// an ancient oak: wider than tall, a stout trunk, heavy limbs that show between the pads, moss below
function aoakCv(h,seed,p){const w=Math.round(h*1.22)|1,cx=w>>1,r=rng(seed*61+h),P=PAD_PALS.oak[p%2],K=BARK.oak,u=h/84,q=(x,y)=>[cx+x*u,h+y*u];
  const cv=wdPaint(w,h+1,c=>{
    wdPad(c,...q(-6,-66),24*u,13*u,P,r);wdPad(c,...q(18,-60),20*u,12*u,P,r);   /* the far side of the crown */
    wdLimb(c,wdCurve([q(-2,-30),q(-14,-42),q(-30,-45),q(-40,-50)],8),9*u,4*u,K);wdLimb(c,wdCurve([q(3,-30),q(14,-39),q(28,-40),q(38,-47)],8),9*u,4*u,K);
    wdLimb(c,wdCurve([q(0,-28),q(-3,-46),q(4,-60)],8),10*u,5*u,K);
    for(let y=0;y<34*u;y++){const k=y/(34*u),hw=Math.round((8+Math.pow(1-k,4)*9+Math.pow(k,4)*3)*u),yy=h-1-y;cR(c,cx-hw,yy,2*hw+1,1,K[1]);cR(c,cx-hw,yy,2,1,K[2]);cR(c,cx+hw-2,yy,3,1,K[0]);}
    cR(c,cx-2,h-Math.round(20*u),4,6,'#1d1a22');cR(c,cx-1,h-Math.round(20*u)-1,2,1,'#1d1a22');cR(c,cx-6,h-Math.round(12*u),1,7,K[0]);cR(c,cx+5,h-Math.round(28*u),1,9,K[0]);
    [[-38,-44,8,27],[-22,-40,8,17],[15,-38,8,21],[33,-42,8,29]].forEach(([x,y,n,l],i)=>{if((seed+i)%4)wdMoss(c,...q(x,y),Math.round(n*u),l*u,r);});
    [[-36,-52,13,9],[37,-50,13,9],[-20,-57,16,10],[21,-52,16,9],[0,-66,19,12]].forEach(([x,y,a,b])=>wdPad(c,...q(x+(r()-.5)*4,y+(r()-.5)*3),Math.round(a*u),Math.round(b*u),P,r));
    if(wdSnowNow)wdTopSnow(c,w,h+1,h-Math.round(40*u));
  },'#10241a');return seed%2?wdFlip(cv):cv;}
// a towering pine: a long bare trunk, warm bark, a few flat pads far up, one lonely low branch
function pineCv(h,seed){const w=49,cx=24,r=rng(seed*83+h),P=PAD_PALS.pine,K=BARK.pine,b=(r()-.5)*8,X0=k=>cx+Math.sin(k*2.6)*b;
  const cv=wdPaint(w,h+1,c=>{const T=[];for(let k=0;k<=12;k++)T.push([X0(k/12),h-1-(h-12)*k/12]);
    const arm=(k,s,l,rx,ry)=>{const x=X0(k),y=h-1-(h-12)*k;wdLimb(c,[[x,y],[x+s*l*.6,y-3],[x+s*l,y-6]],3,2,K);wdPad(c,x+s*l,y-8,rx,ry,P,r);};
    arm(.62,1,11,9,4);
    wdLimb(c,T,6,3,K);cR(c,cx-5,h-2,3,2,K[1]);cR(c,cx+3,h-2,3,2,K[0]);
    cR(c,Math.round(X0(.36))+3,h-1-Math.round((h-12)*.36),5,1,K[0]);cR(c,Math.round(X0(.46))-7,h-1-Math.round((h-12)*.46),5,1,K[1]);   /* dead stubs */
    arm(.72,-1,11,11,5);arm(.82,1,9,12,5);arm(.88,-1,8,12,6);wdPad(c,X0(1)+1,11,12,8,P,r);
    if(wdSnowNow)wdTopSnow(c,w,h+1,Math.round(h*.5));
  },'#10241a');return seed%2?wdFlip(cv):cv;}
// crooked old trees: leaning, twisted like an S, bent over like an arch, or bare with nothing but moss
function crookCv(h,seed,p){const w=Math.round(h*1.6)|1,r=rng(seed*41+h),v=p%4,ox=[14,0,18,4][v],P=PAD_PALS.crook[seed%3?0:1],K=BARK.crook,q=(x,y)=>[(w>>1)+(x+ox)*h/64,h-1+y*h/64],u=h/64;
  const cv=wdPaint(w,h+1,c=>{const limb=(A,a,b)=>wdLimb(c,wdCurve(A.map(o=>q(...o)),8),a*u,b*u,K),pad=(x,y,a,b)=>wdPad(c,...q(x,y),Math.round(a*u),Math.round(b*u),P,r),moss=(x,y,n,l)=>wdMoss(c,...q(x,y),n,l*u,r);
    if(v===0){limb([[8,-26],[0,-34],[-10,-36]],4,2);limb([[-14,0],[-8,-12],[8,-24],[16,-42]],8,4);moss(-17,-34,8,17);moss(19,-41,8,23);pad(-13,-38,9,6);pad(8,-52,14,9);pad(19,-45,12,8);}   /* leaning */
    else if(v===1){limb([[4,-36],[14,-38],[20,-42]],4,2);limb([[0,0],[-9,-12],[-6,-23],[7,-31],[5,-42],[-4,-50]],8,4);moss(17,-39,6,18);moss(-18,-46,8,21);pad(20,-43,9,6);pad(-9,-50,14,8);pad(3,-55,11,7);}   /* an S */
    else if(v===2){limb([[-18,0],[-20,-18],[-12,-36],[4,-42],[18,-34]],8,3);moss(1,-39,8,24);moss(14,-33,10,23);pad(-10,-44,12,7);pad(18,-37,11,7);pad(5,-47,14,8);}   /* bent over */
    else{limb([[1,-28],[14,-34],[20,-46]],5,1);limb([[-2,-22],[-14,-30],[-22,-29]],4,1);limb([[2,-34],[-6,-46],[-14,-52]],4,1);limb([[13,-34],[24,-35]],3,1);limb([[-4,0],[0,-14],[-3,-26],[4,-40],[2,-56]],9,2);
      moss(-23,-28,8,18);moss(-14,-50,4,12);moss(17,-34,8,20);}   /* bare */
    cR(c,...q(-ox-6,0).map(Math.round),Math.round(13*u),1,K[1]);
    if(wdSnowNow)wdTopSnow(c,w,h+1,h-Math.round(30*u));
  },'#10241a');return (seed>>1)%2?wdFlip(cv):cv;}
// the big old ones have their places (kind, x, y, height, look); smaller trees fill the gaps between them
const WD_OLD=[['aoak',560,332,84,0],['aoak',288,270,76,1],['aoak',476,484,76,0],['aoak',118,516,64,1],
  ['pine',208,146,128],['pine',238,186,112],['pine',212,214,136],['pine',602,470,128],['pine',578,488,112],['pine',604,506,136],['pine',604,200,120],
  ['pine',352,520,96],['pine',384,530,104],['pine',222,512,112],['pine',44,168,128],['pine',130,140,112],['pine',44,504,120],
  ['crook',216,330,64,0],['crook',116,366,60,2],['crook',218,424,64,1],['crook',528,392,60,3],['crook',428,472,60,1],['crook',44,310,64,1],['crook',128,428,56,3],['crook',250,514,60,2],['crook',598,268,64,0],['crook',330,264,56,3],['crook',540,512,64,2]];
/* half the crown's width and how far up it hides what stands behind, for placing things; the trunk's footprint */
const WD_KIND={giant:{hw:()=>34,up:()=>90,foot:[17,6]},aoak:{hw:h=>h*.55,up:h=>h*.8,foot:[12,5]},pine:{hw:()=>20,up:h=>h,foot:[4,2]},crook:{hw:h=>h*.6,up:h=>h*.8,foot:[6,3]},
  stump:{hw:()=>9,up:()=>12,foot:[7,3]},oak:{hw:h=>h*.46,up:h=>h*.85,foot:[5,3]},birch:{hw:h=>h*.46,up:h=>h*.85,foot:[3,2]},fir:{hw:h=>h*.46,up:h=>h*.85,foot:[4,2]}};
function stumpCv(){return wdPaint(18,15,c=>{cR(c,3,6,12,7,'#6a4a30');cR(c,3,6,2,7,'#8a6a44');cR(c,13,6,2,7,'#4a3220');cR(c,2,12,14,2,'#5e4030');cR(c,1,13,3,1,'#5e4030');cR(c,14,13,3,1,'#4a3220');
  cR(c,4,3,10,1,'#c9a46a');cR(c,3,4,12,2,'#c9a46a');cR(c,4,6,10,1,'#b8935c');cR(c,6,4,6,1,'#a8844e');cR(c,8,4,2,1,'#c9a46a');cR(c,5,5,1,1,'#a8844e');cR(c,12,5,1,1,'#a8844e');
  cR(c,3,7,2,3,'#5e9a40');cR(c,4,3,3,1,'#5e9a40');
  if(wdSnowNow){cR(c,4,2,10,1,SNW.hi);cR(c,3,3,12,1,SNW.hi);cR(c,3,4,12,1,SNW.b);cR(c,12,3,3,2,SNW.b);for(let x=3;x<15;x++)if(x%3)cR(c,x,5,1,1,SNW.sh);}},'#2a1c14');}
// fly agarics (Sisi: "Fliegenpilze sollten da auch sein"): a red cap with white flecks, a cream stem with a little
// skirt and a bulb at the foot. Sizes: big dome, medium, wide and flat (older), small.
const WD_FLY=[[5,5,5],[4,4,4],[6,3,4],[3,3,3]];
function flyCv(v,seed){const [a,b,sl]=WD_FLY[v]||WD_FLY[1],sw=a>=5?4:a>=4?3:2,w=2*a+5,h=b+sl+4,cx=a+2,r=rng(seed*29+v);
  return wdPaint(w,h,c=>{const y0=1,sx=cx-(sw>>1);
    for(let y=y0+b+1;y<h-1;y++){cR(c,sx,y,sw,1,'#f2e6d0');cR(c,sx+sw-1,y,1,1,'#d2bfa2');}
    cR(c,sx-1,h-2,sw+2,1,'#f2e6d0');cR(c,sx+sw,h-2,1,1,'#d2bfa2');
    if(sl>=5){const ry=y0+b+2;cR(c,sx-1,ry,sw+2,1,'#fffaf0');cR(c,sx-1,ry+1,1,1,'#e2d4bc');cR(c,sx+sw,ry+1,1,1,'#e2d4bc');}
    for(let y=0;y<=b;y++){const k=(b-y)/(b+.5),hw=Math.max(1,Math.round(a*Math.sqrt(Math.max(0,1-k*k))));
      cR(c,cx-hw,y0+y,2*hw+1,1,'#d8322a');cR(c,cx+hw-1,y0+y,2,1,'#a82020');if(y<=b*.5&&hw>1)cR(c,cx-hw+1,y0+y,hw,1,'#ec4a3a');}
    cR(c,cx-a+1,y0+b+1,2*a-1,1,'#efe0c8');cR(c,cx-a+2,y0+b+1,1,1,'#d2bfa2');cR(c,cx+a-2,y0+b+1,1,1,'#d2bfa2');
    for(let i=0;i<a+1;i++){const y=y0+1+Math.floor(r()*Math.max(1,b-1)),k=(b-(y-y0))/(b+.5),hw=Math.round(a*Math.sqrt(Math.max(0,1-k*k)))-1;if(hw<1)continue;
      const x=cx-hw+Math.floor(r()*(2*hw));if(a>=5&&i%2===0){cR(c,x,y,2,2,'#fff6ea');cR(c,x+1,y+1,1,1,'#e6d2c0');}else cR(c,x,y,a>=4?2:1,1,'#fff6ea');}
    if(wdSnowNow)for(let y=0;y<(b>=4?2:1);y++){const k=(b-y)/(b+.5),hw=Math.max(1,Math.round(a*Math.sqrt(Math.max(0,1-k*k))))-(y?1:0);cR(c,cx-hw,y0+y,2*hw+1,1,SNW.b);cR(c,cx-hw,y0+y,hw,1,SNW.hi);if(y)cR(c,cx+hw,y0+y,1,1,SNW.sh);}
  },'#4a1e18');}
// sprite caches by tint level: the day pictures stay, of the night tints only the one in use (iPhones drop pictures
// when there are too many, Sisi saw the garden turn black, 5 Dec 2026)
const wdH=h=>h>8?Math.round(h/4)*4:h;   // sizes in steps of 4, so trees share pictures
let wdSprC={0:{}},wdNbNow=0;
function wdNbUse(nb){if(nb!==wdNbNow){for(const k in wdSprC)if(+k!==0&&+k!==nb)delete wdSprC[k];for(const k in wdAniC)if(!k.endsWith('|0')&&!k.endsWith('|'+nb))delete wdAniC[k];
  for(const k in wdLay)if(+k!==0&&+k!==nb&&+k!==nb-1&&+k!==nb-2)delete wdLay[k];   /* nb-1, nb-2: the light pools' two steps */wdNbNow=nb;}}
function wdSpr(k,h,s,p,nb){const wn=winterOn(),key=k+'|'+h+'|'+s+'|'+p+(wn?'|w':''),C=wdSprC[nb]||(wdSprC[nb]={});if(C[key])return C[key];
  if(nb)return C[key]=wdTint(wdSpr(k,h,s,p,0),nb*.1375);
  const was=wdSnowNow;wdSnowNow=wn;
  try{return C[key]=k==='fir'?firCv(h,s,p):k==='oak'?oakCv(h,s,p):k==='birch'?birchCv(h,s):k==='giant'?giantCv(s):k==='aoak'?aoakCv(h,s,p):k==='pine'?pineCv(h,s):k==='crook'?crookCv(h,s,p):k==='stump'?stumpCv(s):flyCv(p,s);}finally{wdSnowNow=was;}}
// iOS may also throw these away: when the baked forest is empty, bake it again and forget the sprites
function wdHeal(){if(!wdBase)return;let lost=false;try{lost=wdBase.bg.getContext('2d').getImageData(WD_M,WD_M,1,1).data[3]===0;}catch(e){lost=true;}
  if(lost){wdBase=null;for(const k in wdLay)delete wdLay[k];wdSprC={0:{}};for(const k in wdAniC)delete wdAniC[k];}}
function drawWdTree(t,nb){const cv=wdSpr(t.k,t.h,t.s,t.p,nb);
  if(t.k!=='fly'){X.globalAlpha=.22;ell(t.x,t.y,t.k==='pine'?9:t.k==='crook'?14:Math.max(3,Math.round(cv.width*.3)),2,'#13240f');X.globalAlpha=1;}
  X.drawImage(cv,t.x-((cv.width-1)>>1),t.y-cv.height+1);}
function drawFir(x,y,h,seed,nb){drawWdTree({k:'fir',x,y,h:wdH(h),s:13+(seed%6)*7,p:(seed>>2)%3},nb);}
// the giant branch over the stream, and the liana
function drawVineBranch(nb){const sh=c=>nb?mix(c,'#16214a',nb*.1375):c,x0=118,x1=WD_PV.x+28,by=x=>Math.round(WD_PV.y-1+Math.sin((x-x0)/11)*1.5-(x-WD_PV.x)*.04);
  for(let x=x0;x<=x1;x++){const y=by(x),th=x<x0+20?5:x>x1-10?2:4;R(x,y-1,1,th+2,sh('#2a1c14'));R(x,y,1,th,sh('#6a4a30'));R(x,y,1,1,sh('#8a6a44'));if((x*7)%11<4)R(x,y-1,1,1,sh('#5e9a40'));}
  for(let i=0;i<16;i++){R(x0+16,by(x0+16)+3+i,1,1,sh('#3f6a26'));if(i%4===2)R(x0+15,by(x0+16)+3+i,1,1,sh('#6aa844'));}
  [[x0+4,0,6],[x0+30,-1,4],[WD_PV.x+12,-1,3],[x1-1,0,3]].forEach(([x,dy,rr])=>{const y=by(x)+dy-2;disc(x,y,rr,sh('#1f4a26'));disc(x-1,y-1,rr-1,sh('#2c6532'));R(x-2,y-2,2,1,sh('#5ea24c'));});}
function wdVineLine(x0,y0,x1,y1,sh){const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)));
  for(let i=0;i<=n;i++){const k=i/n,x=Math.round(x0+(x1-x0)*k),y=Math.round(y0+(y1-y0)*k);R(x-1,y,4,1,sh('#24300f'));R(x,y,2,1,sh('#5a7a2a'));R(x,y,1,1,sh('#9aba4a'));
    if(i%6===3){const s=(i/6|0)%2?3:-3;R(x+s-(s>0?0:1),y,3,1,sh('#24300f'));R(x+s,y,2,1,sh('#6aae48'));R(x+(s>0?s+1:s),y-1,1,1,sh('#9ccc6a'));}}}

function drawRock(nt){const {x,y}=WD_ROCK,sh=c=>mix(c,'#16214a',nt*.55);
  X.globalAlpha=.25;ell(x,y+1,15,3,'#13240f');X.globalAlpha=1;
  R(x-14,y-12,28,12,sh('#2a2430'));R(x-12,y-16,22,4,sh('#2a2430'));R(x-8,y-19,14,3,sh('#2a2430'));
  R(x-13,y-11,26,10,sh('#6f7180'));R(x-11,y-15,20,4,sh('#80828f'));R(x-7,y-18,12,3,sh('#8f919e'));
  R(x+3,y-15,1,13,sh('#54566a'));R(x-5,y-10,1,9,sh('#54566a'));R(x+8,y-8,5,1,sh('#54566a'));R(x-11,y-6,6,1,sh('#9a9ca8'));
  R(x-7,y-19,9,2,sh('#5e9a40'));R(x-11,y-16,6,1,sh('#5e9a40'));R(x-4,y-20,4,1,sh('#7cc05a'));R(x+5,y-17,3,1,sh('#5e9a40'));
  if(winterOn()){R(x-7,y-19,9,2,sh(SNW.b));R(x-7,y-19,5,1,sh(SNW.hi));R(x-4,y-20,4,1,sh(SNW.hi));R(x+2,y-18,4,1,sh(SNW.b));R(x+5,y-18,1,1,sh(SNW.sh));
    R(x-11,y-16,6,1,sh(SNW.b));R(x-11,y-16,3,1,sh(SNW.hi));R(x-10,y-15,5,1,sh(SNW.sh));R(x+5,y-17,3,1,sh(SNW.b));}}
function drawFern(x,y,nt){const c=mix(WDC.fern,'#16214a',nt*.55),l=mix(WDC.fernL,'#16214a',nt*.55);
  [[-6,-3],[-4,-6],[-1,-8],[2,-7],[5,-4]].forEach(([dx,dy])=>{const sx=Math.sign(dx)||1;for(let k=0;k<4;k++){R(x+Math.round(dx*k/3),y+Math.round(dy*k/3),1,1,c);if(k%2)R(x+Math.round(dx*k/3)+sx,y+Math.round(dy*k/3)+1,1,1,l);}});}
function drawFlowers(x,y,nt,seed){const r=rng(seed),sh=c=>mix(c,'#16214a',nt*.55);
  for(let i=0;i<9;i++){const fx=x+Math.round((r()-.5)*16),fy=y+Math.round((r()-.5)*8),col=['#ffffff','#bfe0ff','#fff2a8'][i%3];R(fx,fy,1,1,sh(col));if(i%3===0){R(fx-1,fy,1,1,sh(col));R(fx+1,fy,1,1,sh(col));R(fx,fy-1,1,1,sh(col));R(fx,fy,1,1,sh('#f2c94c'));}}}
function drawWdLog(nt){const {x,y}=WD_LOG,sh=c=>mix(c,'#16214a',nt*.55);
  X.globalAlpha=.22;ell(x,y+1,21,3,'#13240f');X.globalAlpha=1;
  R(x-21,y-9,42,9,sh('#2a2430'));R(x-20,y-8,40,7,sh(WDC.trunk));R(x-20,y-8,40,2,sh(WDC.trunkL));R(x-20,y-2,40,1,sh(WDC.trunkD));
  for(let i=-16;i<18;i+=6)R(x+i,y-6,3,1,sh(WDC.trunkD));
  disc(x+20,y-5,4,sh('#2a2430'));disc(x+20,y-5,3,sh('#c9a46a'));R(x+19,y-5,2,1,sh(WDC.trunkD));
  R(x-14,y-10,12,2,sh('#5e9a40'));R(x-12,y-11,6,1,sh('#7cc05a'));R(x+2,y-10,7,1,sh('#5e9a40'));
  R(x-6,y-3,5,2,sh('#e89a3a'));R(x-6,y-3,5,1,sh('#f6c06a'));R(x+6,y-4,4,2,sh('#e89a3a'));R(x+6,y-4,4,1,sh('#f6c06a'));
  if(winterOn()){R(x-20,y-8,37,1,sh(SNW.hi));for(let i=-20;i<17;i++)if((i*7)%5<3)R(x+i,y-7,1,1,sh(i>4?SNW.sh:SNW.b));   // snow along the top, the moss under a little cushion of it
    R(x-14,y-10,12,2,sh(SNW.b));R(x-12,y-11,6,1,sh(SNW.hi));R(x-14,y-10,5,1,sh(SNW.hi));R(x+2,y-10,7,1,sh(SNW.b));R(x+2,y-10,3,1,sh(SNW.hi));}}
function drawBush(i,nt){const b=WD_BUSH[i],sh=c=>mix(c,'#16214a',nt*.55),picked=wdBag().bu[i];
  X.globalAlpha=.2;ell(b.x,b.y+2,13,3,'#1a2a14');X.globalAlpha=1;
  disc(b.x,b.y-6,10,sh(WDC.canD));disc(b.x-6,b.y-3,7,sh(WDC.can));disc(b.x+6,b.y-3,7,sh(WDC.can));disc(b.x,b.y-9,6,sh(WDC.canM));R(b.x-4,b.y-14,3,1,sh(WDC.canL));
  if(winterOn()){snowCap(b.x,b.y-6,10);snowCap(b.x-6,b.y-3,7);snowCap(b.x+6,b.y-3,7);}
  if(!picked)[[-6,-6],[-1,-11],[4,-7],[7,-2],[-3,-2],[1,-5]].forEach(([dx,dy],k)=>{const c=i===2?'#5a6fe0':'#e8443a';R(b.x+dx,b.y+dy,2,2,sh(c));R(b.x+dx,b.y+dy,1,1,sh(shade(c,.45)));});
  if(!picked&&nt<.5){const tt=performance.now()/1000+i*1.7,ph=tt%3.4;if(ph<.4){const k=Math.floor(tt/3.4)%6,[dx,dy]=[[-6,-6],[-1,-11],[4,-7],[7,-2],[-3,-2],[1,-5]][k],a=ph<.2?1:0;   // a glint: ripe, come and pick
    R(b.x+dx+1,b.y+dy-1-a,1,1,'#ffffff');R(b.x+dx,b.y+dy-a,1,1,'#ffffff');R(b.x+dx+2,b.y+dy-a,1,1,'#ffffff');if(a){R(b.x+dx+1,b.y+dy-3,1,1,'#ffffff');R(b.x+dx-2,b.y+dy,1,1,'#fff6c8');R(b.x+dx+4,b.y+dy,1,1,'#fff6c8');}}}}
// the animals (Bob, Sisi: "make the animals prettier", the rabbit looked odd): drawn from soft shapes with the same dark
// outline as the trees, light on the back, a lighter belly, side view facing right (mirrored when they run left).
// Rabbit: a round body, a big hind leg, a round head with two long ears, a white cotton tail. Frames: sitting, stretched.
// Boar: a heavy body with a bristly mane, a long head with a pink snout and a little tusk, short dark legs. Two steps.
const wdEll=(c,cx,cy,rx,ry,col)=>{c.fillStyle=col;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));c.fillRect(cx-w,cy+dy,2*w+1,1);}};
function rabbitCv(fr){return wdPaint(22,19,c=>{c.translate(0,2);const B='#a8876a',D='#80634c',L='#c9ab8c',W='#f4eee3',WD='#d8cfc2',P='#e8a8a0',E='#1a1418';
  if(fr===0){   // sitting up: round body, big hind leg, round head, ears up
    wdEll(c,9,11,5,4,B);wdEll(c,8,9,4,2,L);
    wdEll(c,7,13,3,2,D);wdEll(c,7,12,2,1,B);cR(c,5,15,5,1,D);   // the hind leg
    wdEll(c,14,7,3,3,B);cR(c,13,5,3,1,L);cR(c,15,9,2,1,L);   // the head, a light cheek
    cR(c,12,1,2,4,D);cR(c,12,0,1,1,D);cR(c,12,2,1,2,B);cR(c,15,1,2,4,B);cR(c,16,0,1,1,B);cR(c,15,2,1,2,P);   // ears with rounded tips
    cDisc(c,4,10,2,W);cR(c,3,11,3,1,WD);   // the cotton tail
    cR(c,13,14,2,1,L);cR(c,15,14,1,1,L);   // front paws
    cR(c,15,6,1,2,E);cR(c,17,8,1,1,'#c96a6a');}
  else{   // mid-hop: stretched and arched, hind legs kicked back, front paws reaching, ears laid back
    wdEll(c,9,9,6,3,B);wdEll(c,8,8,4,1,L);
    cR(c,1,11,4,2,D);cR(c,0,12,2,1,D);cR(c,3,10,3,2,D);   // hind legs
    wdEll(c,16,7,3,3,B);cR(c,15,5,3,1,L);
    cR(c,10,3,4,1,D);cR(c,11,2,3,1,D);cR(c,12,4,5,1,B);cR(c,13,3,3,1,B);cR(c,13,4,3,1,P);   // ears laid back
    cR(c,16,11,3,1,L);cR(c,18,12,1,1,L);   // front paws reaching
    cDisc(c,4,8,2,W);cR(c,3,9,3,1,WD);
    cR(c,17,6,1,2,E);cR(c,19,8,1,1,'#c96a6a');}
},'#3a2a22');}
function boarCv(fr){return wdPaint(28,18,c=>{const B='#6a4a3a',D='#4a3226',L='#8a6a54',M='#3a2620',S='#d99a8a';
  wdEll(c,12,10,9,5,B);wdEll(c,11,8,7,2,L);cR(c,5,14,14,1,D);   // body: light back, dark belly
  for(let x=6;x<18;x+=2)cR(c,x,4+(x%4?0:1),1,2,M);cR(c,6,5,12,1,M);   // the bristly mane along the back
  wdEll(c,20,10,4,4,B);cR(c,18,8,3,1,L);cR(c,17,6,2,2,M);cR(c,18,5,1,1,M);   // head and ear
  cR(c,23,10,3,3,S);cR(c,25,10,1,3,'#b8786a');cR(c,24,11,1,1,'#5a3a30');   // the snout
  cR(c,22,13,1,1,'#fff6e0');cR(c,23,12,1,1,'#fff6e0');   // a little tusk
  cR(c,20,8,1,2,'#1a1418');
  cR(c,2,7,2,1,D);cR(c,2,6,1,1,D);   // the curly tail
  const st=fr?1:0;[[6,st],[9,1-st],[15,st],[18,1-st]].forEach(([x,u])=>{cR(c,x,14,2,3-u,M);cR(c,x,17-u,2,1,'#2a1c14');});
},'#24160e');}
const wdAniC={};
function wdAni(k,fr,face,nb){const key=k+fr+face+'|'+nb;if(wdAniC[key])return wdAniC[key];
  let cv=nb?wdTint(wdAni(k,fr,1,0),nb*.1375):k==='boar'?boarCv(fr):rabbitCv(fr);
  if(face<0){const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d');c.translate(cv.width,0);c.scale(-1,1);c.drawImage(cv,0,0);cv=o;}
  return wdAniC[key]=cv;}
function drawBoar(x,y,f,hop,nb){const fr=Math.floor(hop)%2,cv=wdAni('boar',fr,f,nb||0);
  X.globalAlpha=.25;ell(x,y+1,9,2,'#1a2a14');X.globalAlpha=1;X.drawImage(cv,x-14,y-cv.height+1);}
function drawRabbit(x,y,f,hop,nb){const u=hop%1,air=hop>0&&u<.6,au=u/.6,up=air?Math.round(16*au*(1-au)):0,fr=air&&au>.12&&au<.88?1:0,cv=wdAni('rabbit',fr,f,nb||0);
  X.globalAlpha=.25;ell(x,y+1,up>2?4:5,1,'#1a2a14');X.globalAlpha=1;X.drawImage(cv,x-11,y-cv.height+1-up);}
function drawSpear(s){const x=Math.round(s.x),y=Math.round(s.y),a=Math.atan2(s.uy,s.ux);X.save();X.translate(x,y);X.rotate(Math.round(a/(Math.PI/4))*(Math.PI/4));
  R(-10,0,10,1,'#8a5a36');R(-10,1,10,1,'#5e3f26');R(0,-1,3,3,'#b9b4be');R(3,0,1,1,'#e8e8ee');X.restore();}
function meatImg(k,cooked){const cv=document.createElement('canvas'),big=k==='boar';cv.width=big?10:8;cv.height=big?7:6;const c=cv.getContext('2d'),r=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h);};
  const m=cooked?'#a8582a':'#e89a8a',md=cooked?'#7a3a18':'#c9726a',ml=cooked?'#d08a4a':'#f6c0b0';
  if(big){r(0,1,7,5,'#2a2430');r(1,2,5,3,m);r(1,2,3,1,ml);r(1,4,5,1,md);r(6,3,3,1,'#fff6e0');r(8,2,2,1,'#fff6e0');r(8,4,2,1,'#fff6e0');}
  else{r(0,1,5,4,'#2a2430');r(1,2,3,2,m);r(1,2,2,1,ml);r(4,2,3,1,'#fff6e0');r(6,1,2,1,'#fff6e0');r(6,3,2,1,'#fff6e0');}
  return cv;}
const wdMeatCache={};function wdMeat(k,cooked){const key=k+(cooked?'+':'');return wdMeatCache[key]||(wdMeatCache[key]=meatImg(k,cooked));}
// what you carry (Sisi, 12 Dec 2026: "resources in one place", the box and the three thin spears read like sliders): outlined
// text without a box like the coins, in the same row right after them (bottom left on phones, top left on computers).
// One spear with how many are left today, berries, boar ham, rabbit legs. Only in the forest.
const wdChip=document.createElement('div');wdChip.id='wdBag';wdChip.className='wdbag';wdChip.hidden=true;wdChip.setAttribute('role','status');
(()=>{const ic=(fn,w,h,cls)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');fn(c);cv.className='wbi '+cls;cv.style.width=w*2+'px';cv.style.height=h*2+'px';return cv;};
  // a spear on the slant: a stone tip top right, a wooden shaft, a binding (ink rim one pixel round it)
  const spear=ic(c=>{[[0,9],[1,8],[2,7],[3,6],[4,5]].forEach(([x,y])=>cR(c,x,y,1,1,'#b07a46'));cR(c,5,4,1,1,'#e0c288');   // shaft and binding
    cR(c,9,0,1,1,'#c4c6d0');cR(c,7,1,3,1,'#a4a6b2');cR(c,8,1,1,1,'#c4c6d0');cR(c,6,2,3,1,'#8f919e');cR(c,6,3,2,1,'#6f7180');},10,10,'sp');   // a flint tip, pointed
  const berry=ic(c=>{const ink='#2a2430';[[1,2],[4,2],[2,5]].forEach(([x,y])=>{cR(c,x-1,y-1,4,4,ink);});[[1,2],[4,2],[2,5]].forEach(([x,y])=>{cR(c,x,y,2,2,'#d8322a');cR(c,x,y,1,1,'#ff8a7a');});cR(c,3,0,1,2,'#4f8a34');},7,8,'be');
  const num=()=>{const s=document.createElement('span');s.className='wbn';return s;};
  const ns=num(),nb=num(),nm=num(),nr=num();
  const cell=(...els)=>{const s=document.createElement('span');s.className='wbc';els.forEach(e=>s.appendChild(e));return s;};
  const cs=cell(spear,ns);
  // the bag's own pictures (Vera, 12 Dec 2026: the two drumsticks looked the same): the ham a big round haunch with a dark rind and a bone knob,
  // the rabbit leg thin, small and pale
  const ham=ic(c=>{cR(c,1,1,6,6,'#7a3a18');cR(c,0,2,8,4,'#7a3a18');cR(c,2,0,4,8,'#7a3a18');cR(c,1,2,6,4,'#c96f6f');cR(c,2,1,4,6,'#c96f6f');cR(c,2,2,3,2,'#e9b9a9');cR(c,5,5,2,1,'#a8582a');
    cR(c,8,3,2,2,'#fff6e0');cR(c,9,2,1,1,'#fff6e0');cR(c,9,5,1,1,'#fff6e0');},10,8,'me');
  const leg=ic(c=>{cR(c,0,1,4,3,'#e9b9a9');cR(c,1,0,2,1,'#e9b9a9');cR(c,1,1,2,1,'#fde4d0');cR(c,4,2,3,1,'#fff6e0');cR(c,6,1,1,1,'#fff6e0');cR(c,6,3,1,1,'#fff6e0');},7,4,'me');
  wdChip.append(cs,cell(berry,nb),cell(ham,nm),cell(leg,nr));
  const put=()=>{const row=document.querySelector('.hud.l'),at=document.getElementById('ripe');if(!row||wdChip.parentNode===row)return;
    if(at&&at.parentNode===row)at.after(wdChip);else row.appendChild(wdChip);};
  put();if(!wdChip.parentNode)document.body.appendChild(wdChip);let last='';
  setInterval(()=>{put();const on=started&&scene==='house'&&hroom===4;if(wdChip.hidden===on)wdChip.hidden=!on;if(!on)return;
    const b=wdBag(),left=wdSpearsLeft(),key=[left,b.b,b.m.boar,b.m.rabbit].join(',');if(key===last)return;last=key;
    ns.textContent=left;cs.classList.toggle('out',left<=0);nb.textContent=b.b;nm.textContent=b.m.boar;nr.textContent=b.m.rabbit;
    wdChip.setAttribute('aria-label',left+' spears left today, '+b.b+' berries, '+b.m.boar+' boar ham, '+b.m.rabbit+' rabbit legs');},250);})();
/* ---------- the still parts, drawn once: ground, stream, paths, the hazy rows far back, the trees round the edge ---------- */
// bg lies under everything, fg (the trees along the bottom) over everything; both in day colours, night copies tinted
function wdBake(){
  const M=WD_M,BW=WD_W+2*M,BH=WD_H+2*M,r=rng(77),win=winterOn(),mk=()=>{const c=document.createElement('canvas');c.width=BW;c.height=BH;return c;},bg=mk(),fg=mk(),old=X;
  try{
    X=bg.getContext('2d');X.translate(M,M);
    // the forest floor: needles, moss, light specks
    R(-M,-M,BW,BH,'#4a7a32');
    const spk=['#43702c','#548a38','#3f6a28','#5a8f3a','#4e7f34'];
    for(let i=0;i<Math.round(7000*BW*BH/(832*752));i++)R(Math.floor(r()*BW)-M,Math.floor(r()*BH)-M,r()<.4?2:1,1,spk[i%5]);
    for(let i=0;i<70;i++){X.globalAlpha=.35;ell(Math.floor(r()*WD_W),110+Math.floor(r()*(WD_H-110)),8+Math.floor(r()*14),3+Math.floor(r()*4),r()<.5?'#3f6a28':'#5b8f3c');X.globalAlpha=1;}
    // the clearing and the meadow, lighter, with ragged edges
    const blob=(e,col,j)=>{ell(e.x,e.y,e.rx,e.ry,col);for(let i=0;i<e.rx*1.4;i++){const a=r()*Math.PI*2;R(Math.round(e.x+Math.cos(a)*(e.rx+1))-Math.floor(r()*j),Math.round(e.y+Math.sin(a)*(e.ry+1)),1+Math.floor(r()*j),1,col);}};
    const sub=(e,dx,dy)=>({x:e.x,y:e.y,rx:e.rx-dx,ry:e.ry-dy});
    blob(WD_CLEAR,'#6f9f4a',6);blob(sub(WD_CLEAR,14,10),'#79a852',4);blob(sub(WD_CLEAR,42,28),'#82b05a',3);
    blob(WD_MEAD,'#6c9c48',6);blob(sub(WD_MEAD,16,10),'#76a650',4);blob(sub(WD_MEAD,60,26),'#7eae56',3);
    for(let i=0;i<14;i++){const e=i<6?WD_CLEAR:WD_MEAD,a=r()*Math.PI*2,d=r()*.7;X.globalAlpha=.45;ell(Math.round(e.x+Math.cos(a)*e.rx*d),Math.round(e.y+Math.sin(a)*e.ry*d),6+Math.floor(r()*8),2+Math.floor(r()*2),'#93c06a');X.globalAlpha=1;}
    // December: small patches of snow on the floor too (snow on the trees over a fully green floor looked wrong, Sisi 12 Dec 2026);
    // own random, so the rest of the forest stays as it is; paths and the stream are drawn over them
    if(win){const q=rng(919),done=[];for(let i=0;i<110;i++){const x=24+Math.floor(q()*(WD_W-48)),y=104+Math.floor(q()*(WD_H-100)),open=wdInEll(x,y,WD_CLEAR,0)||wdInEll(x,y,WD_MEAD,0),sz=q();
      if(Math.abs(x-wdStreamX(y))<wdStreamHW(y)+8||open&&q()<.6||done.some(([dx,dy])=>Math.abs(dx-x)<26&&Math.abs(dy-y)<10))continue;done.push([x,y]);   // fewer on the open grass, never two side by side
      // a flat ragged oval, 2-3 px tall, a grey-blue rim along the bottom only (Vera)
      const w=sz<.5?2+Math.floor(q()*2):sz<.85?4+Math.floor(q()*2):6+Math.floor(q()*3),tall=w>=5,j=Math.floor(q()*3)-1;
      if(tall)R(x-w+2+j,y-1,2*w-4,1,SNW.hi);R(x-w,y,2*w,1,SNW.b);R(x-w+1+(j>0?1:0),y+1,2*w-2-(j>0?1:0),1,SNW.lo);}}
    // the path from the garden (ragged edges, it fades out into the clearing), the trails
    const dirt=(x,y,wv,wl,wr)=>{R(x-wv-wl,y,2*wv+wl+wr,1,'#9a7648');R(x-wv-wl+1,y,2*wv+wl+wr-2,1,'#b8935c');if(r()<.3)R(x-wv+Math.floor(r()*2*wv),y,2,1,r()<.5?'#a8844e':'#cfae78');};
    for(let y=410;y<WD_H+M;y++){const k=clamp((y-410)/20,0,1),x=wdPathX(y),wv=Math.max(2,Math.round((9+Math.sin(y/7)*1.2)*(.3+.7*k)));
      dirt(x,y,wv,Math.floor(r()*2),Math.floor(r()*2));}
    for(let i=0;i<14;i++)R(wdPathX(404)-5+Math.floor(r()*10),398+Math.floor(r()*12),1+Math.floor(r()*2),1,'#a8844e');   // where it peters out
    const trail=(P,wv)=>{for(let i=0;i<P.length-1;i++){const [ax,ay]=P[i],[bx,by]=P[i+1],n=Math.ceil(Math.hypot(bx-ax,by-ay));
      for(let k=0;k<=n;k++){const x=Math.round(ax+(bx-ax)*k/n),y=Math.round(ay+(by-ay)*k/n),w2=wv+(r()<.3?1:0);R(x-w2,y-1,w2*2,3,'#a8875a');R(x-w2+1,y,w2*2-2,1,'#b39262');if(r()<.2)R(x-w2+Math.floor(r()*w2*2),y,1,1,'#94744a');}}};
    trail([[wdPathX(470)-8,470],[262,477],[226,474],[wdStreamX(WD_FORD)+12,WD_FORD]],3);trail(WD_GTR,3);trail([[392,302],[386,272],[398,248],[392,232]],3);
    // grass growing over the edges of the path and the trails
    for(let i=0;i<90;i++){const y=432+Math.floor(r()*(WD_H-432)),x=wdPathX(y)+(r()<.5?-1:1)*(6+Math.floor(r()*7));R(x,y-2,1,2,'#3f7a2a');R(x+1,y-3,1,3,'#6aa848');}
    // the stream: muddy banks, sand, deep water in the middle, ripples, rocks with foam, reeds
    for(let y=-M;y<WD_H+M;y++){const sx=wdStreamX(y),hw=wdStreamHW(y);
      R(sx-hw-3,y,2*hw+6,1,'#6b5236');R(sx-hw-2,y,2*hw+4,1,'#8f7550');R(sx-hw,y,2*hw,1,'#3a86a2');R(sx-hw+3,y,2*hw-6,1,'#2f7590');R(sx-hw,y,2,1,'#2a6680');R(sx+hw-1,y,1,1,'#58a6c0');}
    for(let i=0;i<140;i++){const y=Math.floor(r()*(WD_H+2*M))-M,sx=wdStreamX(y),hw=wdStreamHW(y);R(sx-hw+3+Math.floor(r()*(2*hw-8)),y,2+Math.floor(r()*3),1,'#5aa8c4');}
    for(let i=0;i<12;i++){const y=110+Math.floor(r()*(WD_H-140));if(Math.abs(y-WD_FORD)<20||Math.abs(y-WD_VG)<12)continue;const x=wdStreamX(y)+Math.round((r()-.5)*12);
      ell(x,y+1,4,2,'#24576c');ell(x,y,3,2,'#7a7c88');R(x-2,y-1,2,1,'#a4a6b2');R(x-5,y+2,2,1,'#e8f6fa');R(x+4,y+2,2,1,'#e8f6fa');}
    for(let i=0;i<54;i++){const y=104+Math.floor(r()*(WD_H-120)),s=r()<.5?-1:1;if(Math.abs(y-WD_FORD)<14||Math.abs(y-WD_VG)<16)continue;const x=wdStreamX(y)+s*(wdStreamHW(y)+2+Math.floor(r()*3));
      for(let k=0;k<3;k++){const hh=5+Math.floor(r()*5),xx=x+k*2-2;R(xx,y-hh,1,hh,'#4f8a34');if(k===1&&r()<.6)R(xx,y-hh-3,1,3,'#7a4a2c');}}
    {const sx=wdStreamX(WD_FORD),hw=wdStreamHW(WD_FORD);for(let i=0;i<4;i++){const x=Math.round(sx-hw+4+i*(2*hw-8)/3),y=WD_FORD+(i%2?2:-2);
      ell(x,y+2,5,3,'#24576c');ell(x,y,5,3,'#2a2430');ell(x,y,4,2,'#8f919e');R(x-3,y-1,4,1,'#b9bcc6');R(x+2,y+1,2,1,'#6f7180');}}
    // grass tufts everywhere, taller ones and flowers in the meadow and the clearing, ferns and pebbles in the woods
    const tuft=(x,y,a,b)=>{R(x,y-2,1,2,a);R(x-1,y-1,1,1,a);R(x+1,y-3,1,3,b);R(x+2,y-1,1,1,a);};
    for(let i=0;i<520;i++){const x=20+Math.floor(r()*(WD_W-40)),y=100+Math.floor(r()*(WD_H-96));if(Math.abs(x-wdStreamX(y))<wdStreamHW(y)+4)continue;tuft(x,y,'#3f7a2a','#6aa848');}
    for(let i=0;i<200;i++){const e=i%3?WD_MEAD:WD_CLEAR,a=r()*Math.PI*2,d=Math.sqrt(r())*.95,x=Math.round(e.x+Math.cos(a)*e.rx*d),y=Math.round(e.y+Math.sin(a)*e.ry*d);
      if(i%2)tuft(x,y,'#5e9a3c','#9ccc6a');else if(win)tuft(x,y,'#5e9a3c','#9ccc6a');else{const col=['#ffffff','#fff2a8','#bfe0ff','#ffc4d6'][i%4];R(x,y,1,1,col);if(i%8===0){R(x-1,y,1,1,col);R(x+1,y,1,1,col);R(x,y-1,1,1,col);R(x,y,1,1,'#f2c94c');}R(x,y+1,1,1,'#4f8a34');}}
    if(!win)[[300,150,3],[470,200,5],[560,160,8],[360,214,11],[300,330,13],[410,392,15],[250,380,17]].forEach(([x,y,k])=>drawFlowers(x,y,0,k));   // no flowers in the snow (Vera)
    for(let i=0;i<90;i++){const x=40+Math.floor(r()*(WD_W-80)),y=116+Math.floor(r()*(WD_H-150));if(wdOpen(x,y,-4))continue;drawFern(x,y,0);}
    for(let i=0;i<70;i++){const x=30+Math.floor(r()*(WD_W-60)),y=110+Math.floor(r()*(WD_H-130));if(wdWater(x,y))continue;R(x,y,2,1,'#7a7c88');R(x,y-1,1,1,'#a4a6b2');}
    // far back: two hazy rows of tree tops, then the first real rows
    R(-M,-M,BW,M+30,'#a2c8b6');
    const sil=(x,y,h,col,hi)=>{for(let i=0;i<h;i++){const hw=Math.max(0,Math.round(i*.38)-(i%7>4?1:0));R(x-hw,y-h+i,hw*2+1,1,win&&i<3?mix(col,'#ffffff',.55):col);if(hw>0)R(x-hw,y-h+i,1,1,win&&i<3?mix(hi,'#ffffff',.6):hi);}};
    for(let x=-M;x<WD_W+M;x+=5+Math.floor(r()*4))sil(x,22+Math.floor(r()*6),14+Math.floor(r()*12),'#86b09c','#98c0aa');
    R(-M,26,BW,40,'#6e9c84');
    for(let x=-M;x<WD_W+M;x+=7+Math.floor(r()*5))sil(x,50+Math.floor(r()*6),22+Math.floor(r()*12),'#5e8c72','#6e9e84');
    R(-M,54,BW,44,'#4a7a5c');R(-M,96,BW,10,'#43702c');
    const rows=[],tree=(x,y,max)=>{const q=r(),z=r(),k=q<.44?'fir':q<.54&&max>90?'pine':q<.64?'crook':q<.8?'oak':q<.89||max<80?'birch':'aoak';   // max: how tall it may be there
      return {k,x,y,h:k==='pine'?Math.min(max,88+Math.floor(z*48)):k==='fir'?30+Math.floor(z*(Math.min(max,84)-30)):k==='aoak'?64+Math.floor(z*16):38+Math.floor(z*18),p:Math.floor(r()*(k==='crook'?4:3))};};
    for(let x=-M;x<WD_W+M;x+=11+Math.floor(r()*6)){const y=68+Math.floor(r()*10),z=r();rows.push(z<.2?{k:'pine',x,y,h:72+Math.floor(r()*16),p:0}:{k:'fir',x,y,h:34+Math.floor(r()*34),p:Math.floor(r()*3)});}
    for(let x=-M+6;x<WD_W+M;x+=17+Math.floor(r()*10))rows.push(tree(x,92+Math.floor(r()*11),104));
    for(let y=110;y<WD_H;y+=13+Math.floor(r()*6)){
      for(let x=-M+4;x<=10;x+=18+Math.floor(r()*10))rows.push(tree(x,y+Math.floor(r()*8),136));
      for(let x=WD_W-10;x<WD_W+M;x+=18+Math.floor(r()*10))rows.push(tree(x,y+Math.floor(r()*8),136));}
    rows.sort((a,b)=>a.y-b.y).forEach((t,i)=>{t.s=13+(i%3)*7;t.h=wdH(t.h);drawWdTree(t,0);});
    // in front of everything: the trees along the bottom, with a gap where the path leads out
    X=fg.getContext('2d');X.translate(M,M);const fr=[];
    for(let y=WD_H-14;y<WD_H+M;y+=13+Math.floor(r()*4))for(let x=-M+Math.floor(r()*14);x<WD_W+M;x+=17+Math.floor(r()*9)){
      const t=tree(x,y+Math.floor(r()*5),clamp(56+(y-WD_H)*.7,56,136)),gap=Math.abs(x-wdPathX(y));if(gap<24||gap<WD_KIND[t.k].hw(t.h)+10)continue;fr.push(t);}
    fr.sort((a,b)=>a.y-b.y).forEach((t,i)=>{t.s=13+(i%3)*7;t.h=wdH(t.h);drawWdTree(t,0);});
  }finally{X=old;wdSprC={0:{}};}   // the edge's many tree pictures are in the baked layers now: let them go (iPhones)
  return {bg,fg};}
let wdBase=null;const wdLay={};
function wdLayers(nb){const wn=winterOn();if(wdBase&&wdBase.win!==wn){wdBase=null;for(const k in wdLay)delete wdLay[k];wdSprC={0:{}};}
  if(wdLay[nb])return wdLay[nb];if(!wdBase){wdBase=wdBake();wdBase.win=wn;}
  return wdLay[nb]=nb?{bg:wdTint(wdBase.bg,nb*.1375),fg:wdTint(wdBase.fg,nb*.1375)}:wdBase;}

function wdLightPools(t){const nb=wdNbNow,half=wdLayers(Math.max(0,nb-1)).bg,day=wdLayers(Math.max(0,nb-2)).bg,L=[[CV_FIRE.x,CV_FIRE.y+2,30+(Math.sin(t*7)>.8?1:0),16]];
  if(elfOut())elfAll().forEach(e=>L.push([Math.round(e.x),Math.round(e.y)+1,9,4]));
  L.forEach(([x,y,rx,ry])=>{g.save();pxEllPath(g,x,y,rx,ry);g.clip();g.drawImage(half,-WD_M,-WD_M);g.restore();
    g.save();pxEllPath(g,x,y,Math.round(rx*.58),Math.round(ry*.58));g.clip();g.drawImage(day,-WD_M,-WD_M);if(rx>12){g.globalCompositeOperation='multiply';g.globalAlpha=.6;g.fillStyle='#f2d16b';g.fillRect(x-rx,y-ry,rx*2,ry*2);}g.restore();
    if(rx>12){g.save();pxEllPath(g,x,y,rx,ry);g.clip();g.globalCompositeOperation='multiply';g.globalAlpha=.35;g.fillStyle='#dab78c';g.fillRect(x-rx,y-ry,rx*2,ry*2);g.restore();}});}   /* the fire's inner step warm gold (Vera) */
function renderForest(t){
  const inF=livePeers().filter(p=>p.scene==='house'&&p.hr===4),nt=skyState().night,nb=Math.round(nt*4),sh=c=>nb?mix(c,'#16214a',nb*.1375):c,w=wdWorld();
  roomOrigin();
  setTimeout(()=>placeTags(inF.concat(townTags('forest'),caveTags()),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  wdNbUse(nb);const L=wdLayers(nb);
  g.fillStyle=sh('#2c5a3a');g.fillRect(0,0,W,H);
  g.save();g.translate(RX,RY);
  g.drawImage(L.bg,-WD_M,-WD_M);
  if(nb>=2)wdLightPools(t);   // the fire and the elves light the ground: the day's colours show through in two steps
  // the stream flows
  for(let i=0;i<64;i++){const y=Math.round(104+((i*37+t*14)%(WD_H-96)));if(Math.abs(y-WD_FORD)<7)continue;const sx=wdStreamX(y),hw=wdStreamHW(y);R(sx-hw+3+((i*13)%Math.max(1,2*hw-8)),y,3,1,sh('#8fd4e6'));}
  const x0=-RX-70,x1=-RX+W+70,y0=-RY-10,y1=-RY+H+150,vis=(x,y)=>x>x0&&x<x1&&y>y0&&y<y1,blink=(t%4)<.12,nt4=nb/4;
  const list=[{y:WD_LOG.y,d:()=>drawWdLog(nt4)},{y:WD_ROCK.y,d:()=>drawRock(nt4)}];
  w.T.forEach(tr=>{if(vis(tr.x,tr.y))list.push({y:tr.y,d:()=>{drawWdTree(tr,nb);if(tr===w.T[0])drawVineBranch(nb);}});});
  w.M.forEach(m=>{if(vis(m.x,m.y))list.push({y:m.y,d:()=>drawWdTree({k:'fly',x:m.x,y:m.y,h:0,s:m.s,p:m.v},nb)});});
  WD_BUSH.forEach((b,i)=>list.push({y:b.y,d:()=>drawBush(i,nt4)}));
  WD_SIGNS.forEach(o=>list.push({y:o.y,d:()=>drawWdSign(o,nt4)}));
  if(nt<.6)wdBirds.forEach(b=>list.push({y:b.y,d:()=>drawWdBird(b,nt4)}));   // robins sleep at night
  townIn('forest').forEach(st=>list.push({y:st.y,d:()=>townDraw(st,t)}));   // the residents
  caveItems(t,nb).forEach(o=>list.push(o));   // the Neanderthals' camp (10-cave.js)
  elfItems(t,nb).forEach(o=>list.push(o));   // now and then, the elves
  wdAnimals.forEach(a=>list.push({y:a.y,d:()=>a.k==='boar'?drawBoar(Math.round(a.x),Math.round(a.y),a.face,a.hop,nb):drawRabbit(Math.round(a.x),Math.round(a.y),a.face,a.hop,nb)}));
  // the liana: on its own it hangs and sways; while you hold on it goes down to your hands
  const s=wdSw,held=s&&(s.ph==='jump'||s.ph==='swing');
  if(!held)list.push({y:WD_VG-1,d:()=>{const [ex,ey]=wdVineEnd(wdVine.a+Math.sin(t*1.1)*.03);wdVineLine(WD_PV.x,WD_PV.y,ex,ey,sh);
    R(Math.round(ex)-1,Math.round(ey),3,2,sh('#3f5a22'));R(Math.round(ex),Math.round(ey)+2,1,2,sh('#3f5a22'));}});
  if(av.kh>0||held)list.push({y:WD_VG,d:()=>{X.globalAlpha=.25;ell(Math.round(av.x),Math.round(av.y),5,1,'#13240f');X.globalAlpha=1;
    if(held)wdVineLine(WD_PV.x,WD_PV.y,av.x+3,av.y-av.kh-29,sh);
    drawAvatar(g,av.x,av.y-av.kh,me().look,{hang:true,kick:s?s.kick:0,shadow:false,blink,t});}});
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
    list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
  inF.forEach(p=>{
    if(p.vn){list.push({y:WD_VG,d:()=>{if(Math.abs(p.x-WD_PV.x)<=WD_L+6)wdVineLine(WD_PV.x,WD_PV.y,p.x+3,p.y-29,sh);drawAvatar(g,p.x,p.y,p.look,{hang:true,shadow:false,blink,t});}});return;}
    list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,back:p.back,blink,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(wdSpear)drawSpear(wdSpear);
  wdParts.forEach(q=>{const k=1-q.age/q.life,x=Math.round(q.x),y=Math.round(q.y);
    if(q.kind==='puff')RD(x-1,y-1,3,3,'#ffffff',1-k);
    if(q.kind==='berry')R(x,y,2,2,'#e8443a');
    if(q.kind==='meat')g.drawImage(wdMeat(q.m,false),x-4,y-3);});
  g.drawImage(L.fg,-WD_M,-WD_M);
  g.restore();
  if(winterOn())drawFlakes(t,2,.7,true);   // December: the same light snowfall as in the garden
  if(nt>.2){g.globalAlpha=nt*.3;g.fillStyle='#1d1932';g.fillRect(0,0,W,H);g.globalAlpha=1;}
}

/* ---------- in the garden: the forest edge along the right side, a gap where the path goes in ---------- */
const WD_EDGE=[];   /* no firs along the garden's right side any more (Sisi, 15 Dec 2026: "tannen weg") */
function wdEdgeTree(tx,ty,r,night){drawFir(tx,ty,r*3+4,tx*7+ty,Math.round(night*4));}
// the drawings for the garden's y-sorted list: each tree on its own, plus the path and the sign
function wdGateList(t,night){const x=WD_GATE.x,y=WD_GATE.y,sh=c=>mix(c,'#16214a',night*.5),L=[];
  /* the path stub and its pine sign are gone (Sisi, 13 Dec 2026): the forest is reached from the map */
  WD_EDGE.forEach(([dx,ty,r])=>L.push({y:ty,d:()=>wdEdgeTree(x+dx,ty,r,night)}));
  return L;}
function forestGateBlocked(x,y){const gx=WD_GATE.x;return WD_EDGE.some(([dx,ty])=>Math.hypot(x-(gx+dx),(y-ty)*2)<5);}

window.__forestBerries=n=>{const b=wdBag();b.b=n;wdSave();};   // the tests fill the bag (selling them at the crate)
window.__forest_t=()=>{const b=wdBag();return {room:scene==='house'&&hroom===4,spears:wdSpearsLeft(),berries:b.b,boar:b.m.boar,rabbit:b.m.rabbit,
  animals:wdAnimals.map(a=>({k:a.k,x:a.x,y:a.y})),picked:b.bu.slice(),spear:!!wdSpear,x:av.x,y:av.y,side:wdSideOf(av.x,av.y),swing:wdSw?wdSw.ph:null,
  view:{rx:RX,ry:RY,w:W,h:H}};};
window.__forestSpot=k=>{
  if(k==='gate')return window.__garden(WD_GATE.x+4,WD_GATE.y-12);
  if(k==='grill')return window.__garden(GRILL.x,GRILL.y-6);
  const sc=(x,y)=>[(RX+x)*S,(RY+y)*S];
  if(k==='animal'){const a=wdAnimals.find(q=>!q.gone);return a?sc(a.x,a.y-4):null;}
  if(k==='vine')return sc(WD_PV.x,WD_PV.y+WD_L-8);
  const o=k==='exit'?WD_OBJ[0]:WD_OBJ[2+(+String(k).replace('bush','')||0)],b=o.box;return sc((b[0]+b[2])/2,(b[1]+b[3])/2);};
// tests only: stand next to a thing in the forest, the view jumps there
window.__forestNear=k=>{let p=null;
  if(k==='vine')p=[WD_VX[1]+12,WD_VG];else if(k==='exit')p=[wdPathX(WD_H-30),WD_H-30];
  else if(k==='animal'){const a=wdAnimals.find(q=>!q.gone);if(a)p=[a.x-60,a.y];}
  else{const b=WD_BUSH[+String(k).replace('bush','')||0];p=[b.x+(b.x<WD_CLEAR.x?-18:18),b.y+2];}
  if(!p)return false;av.x=p[0];av.y=p[1];av.target=null;wdCam=null;return true;};
window.__forestCalm=v=>{wdCalm=!!v;};
