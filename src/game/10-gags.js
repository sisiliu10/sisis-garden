/* ================= little surprises (Sisi, 30 Dec 2026: "noch mehr unerwartete Gimmicks, worüber man schmunzelt", like Mochi's spit, 10-car.js) =================
   Nothing announces them, no words, no coins, nothing stored; only on your own screen. One at a time per kind, and the ones that come by themselves are rare (GAG).
   bees:  tractor or car into the beehive: they come after you; in the pool you are rid of them, otherwise your nose is red for a while
   nest:  tractor or car into a tree: a nest lands on your head, somebody is at home
   hat:   stand still beside Mochi with a hat on: he takes it and wears it himself; a tap on him gets it back (or he throws it back)
   mole:  pops out of a plot you have just harvested, a tuft of leaves on his head; tapped he comes up somewhere else, the third time with a white flag
   ice:   a robin takes the top scoop off your cone
   frog:  the old boot you fish out is somebody's home
   bush:  in the forest a bush walks behind you, and is just a bush whenever you stop */
const GAG={hat:[.6,12],mole:[.07,6],ice:[.35,3],frog:[.7,0],bush:[.4,8]};   /* how likely, and at least how many minutes apart */
const gagLast={};
/* tests never meet one by accident: they set __gagLuck (the names that shall happen) */
function gagLuck(k){const now=performance.now(),[p,m]=GAG[k],L=window.__gagLuck;if(L)return L.includes(k);if(navigator.webdriver)return false;
  if(gagLast[k]&&now-gagLast[k]<m*6e4||Math.random()>=p)return false;gagLast[k]=now;return true;}
const GAG_PAL={k:'#2a2430',b:'#7a5434',l:'#a06c48',d:'#5e3f26',p:'#f4a7b9',P:'#e8506c',c:'#c69f72',e:'#1d1a22',g:'#84bc52',G:'#4f9e43',w:'#fffdf7',W:'#cfd6da',s:'#d29a3e',S:'#f2c14e',T:'#a8702c',f:'#7dc46c',F:'#4f9e43',o:'#b8e0a8'};
const gagArt=(rows,x,y,n,pal)=>{const P=pal||GAG_PAL;for(let j=0;j<Math.min(rows.length,n===undefined?99:n);j++)for(let i=0;i<rows[j].length;i++){const c=P[rows[j][i]];if(c)R(x+i,y+j,1,1,c);}};
let gBee=null,gSore=0,gNest=null,gHat=null,gMole=null,gThief=null,gFrog=null,gBush=null,gWant=null,gagSeen=0;

/* where the middle of your face is, or null when you are somewhere it can't be told (slide, swing, asleep, under a potion) */
function gagFace(){
  if(meLook().chick||myPot()||slide||climb||hamOn||tramp||fling||knock||passOf||av.jump||mySeat!==null||wsSeat!==null||fireSeat!==null||vgPullDrawing()||loveHas(null)||duIn(null))return null;
  if(drive)return alpGagFace();
  const x=Math.round(av.x),y=Math.round(av.y-(av.kh||0)-(av.hop?Math.sin(Math.PI*Math.min(1,av.hop.t))*av.hop.h:0));
  return riding?[x-(av.dir||1),y-26]:av.swim?null:[x,y-18];}
/* what you look like meanwhile; the same object as long as nothing changes */
let gagLookOf=null,gagLookKey='',gagLookIs=null;
function gagLook(l){const bare=gHat&&(gHat.ph==='take'||gHat.ph==='worn'||gHat.ph==='back'),sore=gSore>performance.now();if(!bare&&!sore||!l||l.chick)return l;
  const key=(bare?'b':'')+(sore?'s':'');if(gagLookOf===l&&gagLookKey===key)return gagLookIs;
  gagLookOf=l;gagLookKey=key;gagLookIs=Object.assign({},l,bare?gHat.l.hat?{hat:'none'}:{acc:'none'}:{},sore?{sore:1}:{});return gagLookIs;}

/* ---------- bumping into things at the wheel ---------- */
const gagHive=()=>{const o=GP_SPOT.ghive;return o.hid?null:o;};
/* a tree with a crown (no bush, no street lamp) */
function gagTall(q){if(q.top===undefined)q.top=Math.floor(q.px.indexOf(1)/TREE_W);return q.foot[2]-(q.y+q.top)>32;}
const gagTrees=()=>gsty().lamps||gsty().city?[]:TREES.filter(gagTall);
/* what the tractor or car at (x,y) touches: the hive, or a tree */
function gagTouch(x,y,m=0){const h=gagHive();if(h&&Math.abs(h.x-x)<46+m&&y-h.y<15+m/2&&h.y-y<14+m/2)return {hive:h,x:h.x,y:h.y};
  const q=gagTrees().find(({foot:[a,b,f]})=>x>a-32-m&&x<b+32+m&&y-f<13+m/2&&f-y<10+m/2);return q?{tree:q,x:(q.foot[0]+q.foot[1])/2,y:q.foot[2]}:null;}
function gagBump(x,y,m){if(scene!=='garden')return false;const T=gagTouch(x,y,m);if(!T)return false;
  if(T.hive){if(gBee)return false;gBee={t:0,x:T.x,y:T.y-20,hx:T.x,hy:T.y-16,ph:0};sqHit('gpghive',1.1);try{Sfx.drop();Sfx.swarm();}catch(e){}buzz('drop');}
  else{if(gNest||T.tree.jolt>performance.now())return false;const n=performance.now(),q=T.tree;q.jolt=n+9000;q.shake=n+450;
    const w=Math.round((q.foot[0]+q.foot[1])/2),top=q.y+q.top;
    for(let i=0;i<12;i++)spawn({kind:winterOn()&&i%2?'powder':'leaf',x:w+(Math.random()*40-20),y:top+12+Math.random()*16,vx:(Math.random()-.5)*14,vy:6+Math.random()*8,floor:T.y+Math.random()*6,life:3});
    if(gagFace())gNest={t:0,x:w,y:top+10,ph:0,d:1};try{Sfx.drop();}catch(e){}buzz('drop');}
  gWant=null;av.target=null;const s=x<T.x?-1:1;if(Math.abs(x-T.x)>12&&!blocked(x+s*4,y)&&!isWater(x+s*4,y)){av.x=x+s*4;av.vx=av.vy=0;if(drive&&!drive.tr)drive.x=av.x;}
  return true;}
/* tapped from the seat: you drive up to it, and that is close enough */
function gagAim(lx,ly){const t=gpHits('ghive',lx,ly)&&gagHive()||gagTrees().some(q=>treeOver1(q,lx,ly));gWant=t?{at:performance.now()+9000,x:av.x,y:av.y}:null;}
function gagWantTick(){if(!gWant)return;if(!drive||performance.now()>gWant.at){gWant=null;return;}
  if(Math.hypot(av.x-gWant.x,av.y-gWant.y)<5&&av.target)return;const still=drive.tr?!av.target:drive.tx===null;if(still&&(gagBump(av.x,av.y,14)||performance.now()>gWant.at-8500))gWant=null;}

/* ---------- bees ---------- */
const BEE_MAD=8;
function gagBeeTick(dt){const B=gBee;if(!B)return;B.t+=dt;const f=gagFace();
  if(B.ph===0){const tx=f?f[0]:av.x,ty=f?f[1]:av.y-16,k=1-Math.exp(-dt*(B.t<.5?2:5));B.x+=(tx-B.x)*k;B.y+=(ty-B.y)*k;
    if(Math.random()<dt*1.6)buzz('tick');
    if(av.swim&&B.t>.6){B.ph=1;B.t=0;}
    else if(B.t>BEE_MAD){B.ph=2;B.t=0;gSore=performance.now()+22000;try{Sfx.hop(.8);}catch(e){}buzz('double');if(f)for(let i=0;i<5;i++)spawn({kind:'spark',x:f[0]+(Math.random()*12-6),y:f[1]-Math.random()*6,vy:-12,life:.5});}}
  else if(B.ph===1){B.y+=(av.y-34-B.y)*Math.min(1,dt*4);B.x+=(av.x-B.x)*Math.min(1,dt*2);if(B.t>2.6){B.ph=2;B.t=0;}}   /* under water? they look for you a moment */
  else{const h=gagHive()||{x:B.hx,y:B.hy+16},dx=h.x-B.x,dy=h.y-16-B.y,d=Math.hypot(dx,dy),s=Math.min(d,95*dt);if(d<4||B.t>9){gBee=null;return;}B.x+=dx/d*s;B.y+=dy/d*s;}}
function gagBeeDraw(t){const B=gBee,r=B.ph===2?6:B.ph===1?13:B.t<.5?8:11;
  for(let i=0;i<8;i++){const a=t*(5+i%3)*(i%2?1:-1)+i*2.4,x=Math.round(B.x+Math.cos(a)*(r+i%4*1.5)),y=Math.round(B.y+Math.sin(a*1.3+i)*(r*.7)),up=Math.floor(t*18+i)%2;
    R(x-1,y-1,5,4,'#2a2430');R(x,y,3,2,'#ffd23f');R(x+1,y,1,2,'#2a2430');R(x+(up?0:1),y-2,2,1,'#fffdf7');}}

/* ---------- the nest on your head ---------- */
const GAG_NEST=['..s.SsS.sSs.s..','.kSsTSsSTsSSTk.','kTSsSTSsSTsSsTk','.kTTsTTsTTsTTk.','..kkkkkkkkkkk..'];
function gagNestTick(dt){const N=gNest;if(!N)return;N.t+=dt;const f=gagFace();
  if(N.ph===0){if(!f){gNest=null;return;}const k=Math.min(1,N.t/.45);N.px=N.x+(f[0]-N.x)*k;N.py=N.y+(f[1]-7-N.y)*k*k;if(k>=1){N.ph=1;N.t=0;try{Sfx.plop();}catch(e){}buzz('double');}}
  else if(N.ph===1){if(N.t>.9&&!N.sang){N.sang=1;try{Sfx.peep();}catch(e){}}if(N.t>7&&N.sang<2){N.sang=2;try{Sfx.peep();}catch(e){}}
    if(f){N.px=f[0];N.py=f[1]-7;}
    if(!f||N.t>14){N.ph=2;N.t=0;N.d=av.dir<0?1:-1;try{Sfx.peep(.6);}catch(e){}for(let i=0;i<6;i++)spawn({kind:'clod',x:N.px+(Math.random()*12-6),y:N.py,vx:(Math.random()-.5)*40,vy:-20-Math.random()*20,floor:av.y+1,life:.9,c:i%2?'#d29a3e':'#f2c14e'});}}
  else if(N.t>1.8)gNest=null;}
function gagNestDraw(t){const N=gNest,x=Math.round(N.px),y=Math.round(N.py);
  if(N.ph===2){const e=N.t*N.t,cv=wdBirdCv(Math.floor(N.t*14)%2?'u':'n',N.d);X.drawImage(cv,Math.round(x-7+N.d*N.t*70),Math.round(y-12-e*50));return;}
  if(N.ph===1&&N.t>.5){const up=Math.min(6,Math.round((N.t-.5)*22)),look=Math.floor(N.t/1.7)%2?-1:1,cv=wdBirdCv('g',look);   /* somebody looks out, left and right */
    X.drawImage(cv,0,0,14,up+2,x-7,y-3-up,14,up+2);}
  gagArt(GAG_NEST,x-7,y-3);}

/* ---------- Mochi and your hat ---------- */
const GAG_HATS=['straw','cap','bow','sunhat','crown'];
const gagHatOf=l=>l.hat&&l.hat!=='none'?{hat:l.hat}:GAG_HATS.includes(l.acc)?{acc:l.acc}:null;
function gagHatDraw(l,x,y,t){const r=(a,b,w,h,c)=>R(Math.round(x)-7+a,Math.round(y)+b,w,h,c);if(l.hat)drawHat2(r,l.hat,t,'#2a2430');else drawHat(r,l.acc,false);}
const gagMochi=()=>alpIdle()&&alpSpits()&&!alpNapping(alpHere())&&!alpGag&&!abedWant&&!pendRide&&alpLeader().me;
const alpCrown=()=>[Math.round(alp.x)+alp.dir*8,Math.round(alp.y)-29-alpHopY()];   /* where a hat sits on him */
const gagStill=()=>!av.moving&&!av.target&&!av.hop&&!drive&&!riding&&!fish&&!av.swim&&!gun&&!!gagFace();
let gagIdle=0;
function gagHatTick(dt){let G=gHat;
  if(!G){gagIdle=gagStill()&&gagMochi()&&Math.hypot(alp.x-av.x,(alp.y-av.y)*1.3)<62&&gagHatOf(me().look)&&!document.querySelector('.modal.show')?gagIdle+dt:0;
    if(gagIdle<4)return;gagIdle=-20;if(!gagLuck('hat'))return;G=gHat={ph:'come',t:0,l:gagHatOf(me().look),d:alp.x<av.x?-1:1};}
  G.t+=dt;
  if(G.ph==='come'){if(!gagStill()||!gagMochi()||G.t>9){gHat=null;return;}
    alp.next=performance.now()+3000;alp.tx=av.x+G.d*19;alp.ty=av.y+1;
    if(Math.hypot(alp.tx-alp.x,alp.ty-alp.y)<2){alp.dir=-G.d;G.ph='near';G.t=0;}}
  else if(G.ph==='near'){if(!gagStill()||!gagMochi()){gHat=null;return;}alp.dir=-G.d;if(G.t>.7){G.ph='take';G.t=0;const f=gagFace();G.x=f[0];G.y=f[1]-7;try{Sfx.munch();}catch(e){}buzz('double');}}
  else if(G.ph==='take'){if(G.t>.4){G.ph='worn';G.t=0;try{Sfx.plop();}catch(e){}alp.next=0;
      for(const [a,b] of [[G.d*30,14],[G.d*30,-14],[0,26],[0,-26]])if(!blocked(alp.x+a,alp.y+b)&&!isWater(alp.x+a,alp.y+b)){alp.tx=alp.x+a;alp.ty=alp.y+b;alp.next=performance.now()+3500;break;}}}
  else if(G.ph==='worn'){if(G.t>24||!gagMochi())gagHatBack();}
  else if(G.ph==='back'&&G.t>.55){gHat=null;try{Sfx.plop();}catch(e){}buzz('tap');}}
/* a tap on him while he wears it: thrown back; true = the tap is used up */
function gagHatBack(){const G=gHat;if(!G||G.ph==='come'||G.ph==='near')return false;if(G.ph==='worn'){[G.x,G.y]=alpCrown();G.ph='back';G.t=0;try{Sfx.hop(.5);}catch(e){}}return true;}
function gagHatItems(t){const G=gHat;if(!G||G.ph==='come'||G.ph==='near')return [];
  if(G.ph==='worn')return [{y:alp.y+.1,d:()=>gagHatDraw(G.l,...alpCrown(),t)}];
  const k=Math.min(1,G.t/(G.ph==='take'?.4:.55)),f=gagFace()||[av.x,av.y-18],to=G.ph==='take'?alpCrown():[f[0],f[1]-7],up=Math.sin(k*Math.PI)*(G.ph==='take'?9:26);
  return [{y:Math.max(av.y,alp.y)+.4,d:()=>gagHatDraw(G.l,G.x+(to[0]-G.x)*k,G.y+(to[1]-G.y)*k-up,t)}];}

/* ---------- the mole ---------- */
const GAG_MOLE=['....g..g.g.....','....gGgGgG.....','.....GgGG......','....kkGkkk.....','...kllbbbbk....','..klbbbbbbdk...','..kbebbbbedk...','..kbbbppbbdk...','.kkbbcPPcbdkk..','kpkkbcccccdkpk.','kppkbbcccbdppk.','.kkkbbbbbddkk..','...kbbbbbdk....','...kbbbbbdk....'];
const GAG_MOLE_AT=i=>[VPLOTS[i][0],VPLOTS[i][1]+VG_ROOT];
const gagFreePlots=()=>VPLOTS.map((_,i)=>i).filter(i=>vgOwnedPlot(i)&&!vgMine().p[i]);
/* called for every crop you harvest */
function gagMole(i){if(gMole||visiting||frOn()||drive||!gagLuck('mole'))return;gMole={i,n:0,ph:'wait',t:0};}
function gagMoleTick(dt){const M=gMole;if(!M)return;M.t+=dt;
  if(visiting||vgMine().p[M.i]&&M.ph!=='gone'){gMole=null;return;}   /* something was sown there */
  if(M.ph==='wait'&&M.t>(M.n?.45:1.1)&&!(vgPull&&vgPull.i===M.i)){M.ph='up';M.t=0;try{Sfx.plop();}catch(e){}const [x,y]=GAG_MOLE_AT(M.i);for(let k=0;k<5;k++)spawn({kind:'clod',x:x+(Math.random()*8-4),y:y-2,vx:(Math.random()-.5)*40,vy:-40-Math.random()*30,floor:y+2,life:.8});}
  else if(M.ph==='up'&&M.t>(M.n>2?3.4:5)){M.ph='gone';M.t=0;}
  else if(M.ph==='duck'&&M.t>.18){const F=gagFreePlots().filter(k=>k!==M.i),last=GAG_MOLE_AT(M.i);
    if(F.length){F.sort((a,b)=>Math.hypot(VPLOTS[a][0]-last[0],VPLOTS[a][1]-last[1])-Math.hypot(VPLOTS[b][0]-last[0],VPLOTS[b][1]-last[1]));M.i=F[Math.floor(Math.random()*Math.min(4,F.length))];}M.ph='wait';M.t=0;}
  else if(M.ph==='gone'&&M.t>.2)gMole=null;}
const gagMoleUp=()=>!!gMole&&gMole.ph==='up';
function gagMoleItems(t){const M=gMole;if(!M||M.ph==='wait')return [];const [x,y]=GAG_MOLE_AT(M.i),flag=M.n>2,H=GAG_MOLE.length,up=M.ph==='up'?Math.min(1,M.t/.14):1-Math.min(1,M.t/.18),h=Math.max(0,Math.round(H*up));
  return [{y:VPLOTS[M.i][1]+6.2,d:()=>{const s=M.ph==='up'&&M.t>.5&&!flag?[0,-1,0,1][Math.floor(M.t*1.3)%4]:0;   /* he looks left and right */
    if(h){gagArt(GAG_MOLE,x-7+s,y-h,h);if(flag&&h===H){const w=Math.floor(M.t*7)%2,fx=x+6;R(fx,y-19,1,15,'#8a5a36');R(fx+1,y-20+w,9,7,'#2a2430');R(fx+1,y-19+w,8,5,'#fffdf7');}}
    ell(x,y+1,9,2,'#5e3f26');ell(x-1,y,7,1,'#8a5a36');R(x-8,y-1,3,2,'#8a5a36');R(x+5,y-1,3,2,'#5e3f26');}}];}
/* a tap in the garden that belongs to one of them */
function gagTap(lx,ly){if(!gagMoleUp())return false;const M=gMole,[x,y]=GAG_MOLE_AT(M.i);if(Math.abs(lx-x)>11||ly<y-19||ly>y+4)return false;
  if(M.n>2)return true;M.n++;M.ph='duck';M.t=0;try{Sfx.hop(.4);}catch(e){}buzz('tap');return true;}

/* ---------- the ice cream thief ---------- */
let gagCone=0,gagConeT=0;
function gagIceTick(dt){const T=gThief;
  if(!T){if(!ice){gagConeT=0;return;}if(gagCone!==iceN){gagCone=iceN;gagConeT=gagLuck('ice')?.001:0;}
    if(!gagConeT||ice.s<2||av.swim||scene!=='garden')return;gagConeT+=dt;if(gagConeT>3.2){gagConeT=0;gThief={t:0,d:av.dir<0?-1:1,c:ice.g};try{Sfx.peep(.7);}catch(e){}}return;}
  T.t+=dt;if(!T.got){const x=av.x+(av.dir||1)*6,y=av.y-(av.kh||0)-17;T.x=x;T.y=y;if(T.t>=.8){if(!ice||ice.s<2){gThief=null;return;}T.got=1;ice.s=1;lastPres='';try{Sfx.plop();}catch(e){}buzz('double');}}
  else if(T.t>2.4)gThief=null;}
function gagIceDraw(){const T=gThief,q=Math.abs(T.t-.8)/(T.t<.8?.8:1.5),x=Math.round(T.x+T.d*(T.t<.8?-1:1)*q*130),y=Math.round(T.y-11-q*q*120-q*14);
  if(T.got){const [c,d]=ICE_F[T.c];R(x-3,y+5,7,5,'#2a2430');R(x-2,y+4,5,7,'#2a2430');R(x-2,y+5,5,5,c);R(x-2,y+9,5,1,d);R(x-1,y+6,1,1,'#fffdf7');R(x,y+3,2,2,'#d9483b');}
  X.drawImage(wdBirdCv(Math.floor(T.t*15)%2?'u':'n',T.d),x-7,y-6);}

/* ---------- somebody lives in the old boot ---------- */
const GAG_FROG=['.kkk.kkk.','kwekfkwek','kwefffwek','kfffffffk','kPkfffkPk','kffkkkffk','.kooooFk.','..kkkkk..'];
function gagBoot(){if(!gFrog&&gagLuck('frog'))gFrog={t:0,ph:0};}
function gagFrogTick(dt){const F=gFrog;if(!F)return;F.t+=dt;
  if(F.ph===0){F.x=av.x-1;F.y=av.y-51;if(F.t>.7&&!F.said){F.said=1;try{Sfx.ribbit();}catch(e){}}
    if(F.t>1.9||F.said&&!fish){F.ph=1;F.t=0;const s=av.x<120?-1:1;F.tx=clamp(av.x+s*32,POND.x-POND.rx+12,POND.x+POND.rx-12);F.ty=POND.y+4;try{Sfx.hop(.5);}catch(e){}}}
  else if(F.t>.75){gFrog=null;splash(F.tx,F.ty,12,.5,false);spawn({kind:'ring',x:F.tx,y:F.ty,r:10,life:.8});}}
function gagFrogDraw(t){const F=gFrog,b=Math.round(Math.sin(t*5));
  if(F.ph===0){const n=clamp(Math.round((F.t-.5)*22),0,6);if(n)gagArt(GAG_FROG,Math.round(F.x)-5,Math.round(F.y)+3-n+b,n);return;}   /* only as much of it as looks out of the boot */
  const k=F.t/.75;gagArt(GAG_FROG,Math.round(F.x+(F.tx-F.x)*k)-5,Math.round(F.y+(F.ty-F.y)*k-Math.sin(k*Math.PI)*16)-4);}

/* ---------- each frame in the garden ---------- */
function gagTick(dt){const n=performance.now();if(n-gagSeen>1500)gBee=gNest=gHat=gMole=gThief=gFrog=gWant=null;gagSeen=n;   /* you were somewhere else */
  gagWantTick();gagBeeTick(dt);gagNestTick(dt);gagHatTick(dt);gagMoleTick(dt);gagIceTick(dt);gagFrogTick(dt);}
function gagItems(t){const L=gagMoleItems(t).concat(gagHatItems(t));
  if(gNest)L.push({y:gNest.ph===1?av.y+.3:9998,d:()=>gagNestDraw(t)});
  if(gBee)L.push({y:Math.max(av.y,gBee.y)+30,d:()=>gagBeeDraw(t)});
  if(gThief)L.push({y:9998,d:gagIceDraw});return L;}

/* ---------- the bush that follows you in the forest ---------- */
let gagWoodSeen=0,gagWoodOn=false;
/* it stands there like any other bush when you come in, close to your way, clear of everything else */
function gagBushSpot(){const w=wdWorld();for(let n=0;n<80;n++){const x=Math.round(av.x+(n%2?1:-1)*(28+Math.random()*50)),y=Math.round(av.y-12-Math.random()*110);
  if([-13,0,13].every(a=>!forestBlocked(x+a,y)&&!forestBlocked(x+a,y-6))&&!w.T.concat(w.U).some(q=>Math.abs(q.x-x)<26&&Math.abs(q.y-y)<14)&&!WD_OBJ.some(o=>Math.hypot(o.x-x,o.y-y)<30))return [x,y];}return null;}
const gagInView=(x,y,m)=>y+RY>-m&&y+RY-22<H+m&&x+RX>-m-16&&x+RX<W+m+16;
function gagBushTick(dt){const now=performance.now();if(now-gagWoodSeen>1500){gBush=null;gagWoodOn=gagLuck('bush');}gagWoodSeen=now;
  let B=gBush;const v=Math.hypot(av.vx||0,av.vy||0),going=av.moving&&!riding&&!wdSw&&!(av.kh>0);
  if(!B){if(!gagWoodOn||skyState().night>.5||riding)return;gagWoodOn=false;const p=gagBushSpot();if(p)gBush={x:p[0],y:p[1],st:'sneak',t:0,mv:0,on:false,d:1};return;}
  B.t+=dt;const dx=av.x-B.x,dy=av.y-B.y,d=Math.hypot(dx,dy),seen=gagInView(B.x,B.y,0);
  if(B.st==='run'){B.mv=1;B.x+=B.d*(B.t<.35?0:150)*dt;if(B.t>.35&&!gagInView(B.x,B.y,12)||B.t>4)gBush=null;return;}
  if(riding||wdSw){B.mv=0;if(!seen)gBush=null;return;}
  if(going&&d<26&&(av.vx*dx+av.vy*dy)<0){gagBushRun();return;}   /* you walk right up to it */
  const away=going&&(av.vx*dx+av.vy*dy)>-.2*v*d;B.mv=0;
  if(!B.on){B.on=going&&B.t>2&&d>58;return;}
  if((away||!seen)&&d>36){const s=Math.min(d-34,(seen?84:130)*dt),nx=B.x+dx/d*s,ny=B.y+dy/d*s,ok=(a,b)=>!forestBlocked(a,b)&&!wdWater(a,b)||wdOnBridge(a,b,0);
    const x0=B.x,y0=B.y;if(ok(nx,B.y))B.x=nx;if(ok(B.x,ny))B.y=ny;B.mv=Math.hypot(B.x-x0,B.y-y0)>.1?1:0;}
  if(!seen&&(d>330||B.t>50))gBush=null;}
function gagBushRun(){const B=gBush;if(!B||B.st==='run')return;B.st='run';B.t=0;B.d=B.x<av.x?-1:1;try{Sfx.peep();Sfx.hop(.6);}catch(e){}buzz('double');
  for(let i=0;i<5;i++)wdParts.push({kind:'puff',x:B.x+(i%2?15:-15)+(Math.random()*6-3),y:B.y-3,vx:(Math.random()-.5)*14,vy:-10,age:0,life:.5});}
function gagBushTap(lx,ly){const B=gBush;if(!B||B.st==='run'||Math.abs(lx-B.x)>15||ly>B.y+4||ly<B.y-20||WD_OBJ.some(({box:b})=>b&&lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]))return false;   /* berries and the rest keep their taps */
  gagBushRun();return true;}
function gagBushItems(t){const B=gBush;if(!B)return [];return [{y:B.y,d:()=>{const run=B.st==='run',scared=run&&B.t<.35,m=B.mv&&!scared,x=Math.round(B.x),f=Math.floor(t*(run?16:9))%2,up=m?3+f:scared?5:0,y=Math.round(B.y)-up;
  if(up){wdFoot(x,Math.round(B.y),11,3);for(const [a,q] of [[-5,f],[4,1-f]]){R(x+a,y-2,2,up+1-q,'#2a2430');R(x+a-1,Math.round(B.y)-1-q,4,2,'#2a2430');R(x+a,Math.round(B.y)-1-q,2,1,'#a06c48');}}
  const cv=wdSpr('shrub',0,2,0,0),c=cv.cv||cv;X.drawImage(c,x-(c.width>>1),y-c.height+2);
  if(m||scared){const w=scared?4:3,l=run?B.d:Math.sign(av.x-B.x)||1,e=y-11;for(const a of [-5,2]){R(x+a-1,e-1,w+1,w+1,'#10241a');R(x+a,e,w-1,w-1,'#fffdf7');R(x+a+(scared||l<0?0:1),e+1,1,1,'#1d1a22');}}}}];}   /* eyes only while you look the other way */

/* tests: start one, or see what is on */
window.__gag=k=>{const n=performance.now();
  if(k==='mole'){const F=gagFreePlots();if(F.length)gMole={i:F[0],n:0,ph:'wait',t:9};}
  if(k==='ice'){ice={f:0,g:1,s:2};gagCone=iceN;gagConeT=9;}
  if(k==='boot'){gFrog={t:0,ph:0};}
  if(k==='bush'){const p=gagBushSpot();if(p)gBush={x:p[0],y:p[1],st:'sneak',t:0,mv:0,on:false,d:1};}
  if(k==='bump')gagBump(av.x,av.y);
  const at=(x,y)=>window.__garden(x,y);
  return {bee:gBee&&gBee.ph,sore:gSore>n,nest:gNest&&gNest.ph,hat:gHat&&gHat.ph,wears:gagHatOf(meLook()),mole:gMole&&{ph:gMole.ph,n:gMole.n,at:at(GAG_MOLE_AT(gMole.i)[0],GAG_MOLE_AT(gMole.i)[1]-7)},ice:ice?ice.s:-1,thief:!!gThief,frog:gFrog&&gFrog.ph,
    bush:gBush&&{x:gBush.x,y:gBush.y,st:gBush.st,mv:gBush.mv,at:window.__forestAt(gBush.x,gBush.y-8)},hive:gagHive()&&[gagHive().x,gagHive().y],tree:gagTrees().map(q=>q.foot),mochi:at(alp.x,alp.y-14)};};
window.__rigPut=(x,y)=>{av.x=x;av.y=y;av.vx=av.vy=0;av.target=null;if(drive&&!drive.tr){drive.x=x;drive.y=y;}};
