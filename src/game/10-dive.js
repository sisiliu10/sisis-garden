/* ================= Duck Dive: the little game behind the pool's duck (Sisi, 25 Dec 2026) =================
   Tap the duck in the garden pool and the game opens in its own window over the whole screen (Sisi: "als separate Mini Game
   Fenster", "mehr wie Panfu Spiel", "Sprungbrett statt Blume"; 26 Dec: "nicer aussieht und mehr Spaß macht").
   Built the way Bolly Hop really plays (Sisi, 26 Dec: "better designed in Panfu, pls redo", "Konzentrier dich wirklich aufs Spiel und
   wie es bei panfu ist"; the original was looked at and played): a high plain tower at the left edge, you beside it from the side
   on a big trampoline. Every arrow you throw makes the bounces higher, the picture flies along with you (`dvCam`) into the sky.
   A tap throws one of twelve sucker arrows, it sticks where your hand is right then, on the way up or down, as many in one jump as
   you like. They are the duck's ladder: it climbs by itself and hops at most `DV_REACH`; if the next arrow is too far it flaps,
   and you can fill the gap when you come past. On top it walks along the springboard and dives in by itself. Nothing else hangs
   on the tower, no marks, no targets. Every round is a little faster and at another time of day.
   With a friend: who opened the window runs the round (`dv.own`) and sends it in presence `dv`. A friend in the same garden
   sees the bubble over the duck; a tap opens the same round on their screen and you bounce and throw in turns, their throws
   come back in presence `dj`. Nothing is stored. */
const DV_SEEDS=12,DV_REACH=38,DV_DAY=3,DV_PH=['grow','up','top','fall','end'],DV_H=340,DV_LV=6,DV_G=300,DV_UP=60,DV_WALK=1.7;
let dv=null,dvJ=null,dvLv=0,dvMood=0,dvFly=[],dvBits=[],dvLeap=0;   /* dvJ: the round I help with {peer,id,k,h,wait} */
let dvShake=0,dvWave=9;   /* the ripples since the splash */
let dvV={W:98,H:211,k:4,sat:0,cx:49,gx:0,base:147,x0:3,x1:95,y0:163,y1:211,key:''};   /* the window: its size, the scene's left edge, the ground, the pool */
let dvCam=0,dvBn={t:0,pk:28,h:0};   /* how far the picture has flown up; the bounce: its time, its height, where your feet are */
const dvTx=()=>dvV.gx+26,dvLx=()=>dvV.gx+64,dvBx=()=>dvV.gx+72,dvRingY=()=>dvV.base+38;
/* dvTx: the tower's right side; dvLx: where the duck comes down; dvBx: the trampoline */
const dvOn=()=>dvM.classList.contains('show');
const dvSnd=(k,...a)=>{try{Sfx[k](...a);}catch(e){}};

/* ---------- sprites: painted once, one ink outline ---------- */
const DV_CV={};
function dvCv(k,w,h,fn){if(DV_CV[k])return DV_CV[k];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  fn((a,b,m,n,col)=>{x.fillStyle=col;x.fillRect(a,b,m,n);});
  const q=x.getImageData(0,0,w,h).data,at=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&q[(j*w+i)*4+3]>0;x.fillStyle='#2a2430';
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!at(i,j)&&(at(i+1,j)||at(i-1,j)||at(i,j+1)||at(i,j-1)))x.fillRect(i,j,1,1);
  return DV_CV[k]=c;}
/* an ellipse from rows of pixels, for the painter P */
const dvO=(P,cx,cy,rx,ry,c)=>{for(let y=Math.ceil(cy-ry);y<=cy+ry;y++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(y-cy)*(y-cy)/((ry+.4)*(ry+.4)))));if(w>0)P(Math.round(cx)-w,y,2*w+1,1,c);}};
/* Big calm areas, a light and a dark edge, nothing that has no job (Sisi, 26 Dec 2026: "soll aber simpler aussehen"). */
/* the diving tower: a plain wall with a side in the shade and its height painted on it (Sisi, 26 Dec 2026: "Blümchen Muster unnötig");
   at the foot the step where the duck waits, on top the platform with a rail */
const DV_TOPH=20,DV_FOOT=9;
const dvTowerCv=()=>dvCv('tower',52,DV_TOPH+DV_H+DV_FOOT+2,P=>{const y0=DV_TOPH,b=y0+DV_H,A='#fffdf7',S='#d9c4a3',D='#2a2430';
  P(1,y0+4,20,DV_H+DV_FOOT-4,A);P(21,y0+4,1,DV_H+DV_FOOT-4,D);P(22,y0+4,8,DV_H+DV_FOOT-4,S);
  for(let m=1;m*30<DV_H-20;m++){const y=b-m*30;P(18,y,3,1,D);[...String(m)].forEach((d,j,N)=>[...DV_DIG[+d]].forEach((v,i)=>v==='1'&&P(18-(N.length-j)*4+i%3,y-6+Math.floor(i/3),1,1,D)));}
  P(22,b+1,24,8,A);P(44,b+3,2,6,S);P(21,b+1,1,8,D);   /* the step */
  for(const a of [3,16]){P(a,y0-13,2,13,'#ffffff');P(a+11,y0-13,2,13,'#ffffff');P(a+1,y0-15,11,2,'#ffffff');P(a+2,y0-7,9,1,S);}
  P(0,y0,34,4,'#ffffff');P(0,y0+4,34,4,S);P(0,y0+3,34,1,'#cfd6da');});
/* the springboard: long and slim, its back end held on the platform, a roller under it; low = how far the tip hangs down */
function dvBoard(x,tx,y,low){const a0=tx-12,n=44,at=i=>y-4+(i<13?0:Math.round(low*((i-13)/(n-13))*((i-13)/(n-13))));
  beeR(x,tx+2,y-1,5,3,'#2a2430');beeR(x,tx+3,y-1,3,1,'#cfd6da');
  for(let i=-1;i<=n;i++)beeR(x,a0+i,at(clamp(i,0,n-1))-(i<0||i===n?0:1),1,i<0||i===n?3:5,'#2a2430');
  for(let i=0;i<n;i++){const q=at(i),tip=i>n-6;beeR(x,a0+i,q,1,3,tip?'#d9483b':'#1f3fa8');beeR(x,a0+i,q,1,2,tip?'#e8506c':'#4b9bd6');if(!tip&&i>13&&i%4<2)beeR(x,a0+i,q,1,1,'#ffffff');}
  beeR(x,a0+3,y-5,3,4,'#cfd6da');}
/* a toy arrow: a wooden shaft, a red sucker in front, green at the end; f: it flies or is in your hand, without squeezed sucker */
const dvArrowCv=f=>dvCv('arr'+f,24,9,P0=>{const P=(x,y,w,h,c)=>P0(24-x-w,y,w,h,c);P(4,4,15,1,'#dfa868');P(1,2,4,2,'#fffdf7');P(1,5,4,2,'#fffdf7');P(3,4,3,1,'#dfa868');if(f){P(17,3,2,3,'#d9483b');P(19,1,3,7,'#e8506c');P(21,1,1,7,'#f4a7b9');}else{P(18,3,2,3,'#d9483b');P(20,1,3,7,'#e8506c');}});
/* the trampoline; d: somebody lands on it */
const dvTrampCv=d=>dvCv('tr'+d,54,28,P=>{for(const [a,h] of [[4,13],[17,17],[34,17],[47,13]]){P(a,9,3,h,'#9f9ca2');P(a,9,1,h,'#eef3f2');P(a,8+h,3,2,'#2a2430');}
  dvO(P,26,11,25,7,'#d9483b');dvO(P,26,9,25,7,'#e8506c');dvO(P,26,8,24,6,'#f4a7b9');dvO(P,26,9,24,6,'#e8506c');dvO(P,26,9,20,4.4,'#2a2430');dvO(P,26,d?11:9,19,d?3.4:4,'#4b9bd6');dvO(P,26,d?12:10,16,2.4,'#7fb2e8');dvO(P,26,d?12:10,6,1.2,'#eef3f2');});
/* the duck, 24 x 24, looking right. 0 standing, 1 wings up, 2 rolled up for a somersault; b: a red scarf when it freezes; s: which way it looks */
const dvDuckCv=(f,b,s)=>dvCv('dk'+f+b+s,24,24,P0=>{const P=(x,y,w,h,c)=>P0(s>0?x:24-x-w,y,w,h,c),Y='#ffd23f',D='#f2a03a',L='#f6ead2',M='#f2d16b';
  if(f===2){dvO(P,11,12,9,8,D);dvO(P,11,11,8.6,7.4,Y);dvO(P,14,9,5,4,M);dvO(P,14,9,4,3,Y);P(15,7,2,3,'#2a2430');P(15,7,1,1,'#ffffff');P(19,9,4,2,D);P(19,11,3,1,'#cf7652');dvO(P,8,13,4.4,3.4,D);dvO(P,8,12,4,3,M);P(4,19,3,3,D);P(9,20,3,3,D);P(13,11,3,2,'#f4a7b9');return;}
  P(8,20,2,2,'#cf7652');P(13,20,2,2,'#cf7652');P(7,22,4,1,D);P(12,22,4,1,D);
  dvO(P,10,15,8,5.6,D);dvO(P,10,14,8,5.4,Y);P(1,9,2,4,Y);P(2,11,3,4,Y);P(1,9,1,2,M);   /* body and tail */
  dvO(P,14,7,6,5.6,Y);dvO(P,12.6,4.6,3,2,M);P(12,3,2,1,L);P(12,0,1,2,Y);P(14,0,2,1,Y);P(13,1,2,1,Y);   /* head with a tuft */
  P(19,7,4,2,D);P(19,9,3,1,'#cf7652');if(f){P(15,6,1,1,'#2a2430');P(16,5,2,1,'#2a2430');P(18,6,1,1,'#2a2430');}else{P(16,5,2,3,'#2a2430');P(16,5,1,1,'#ffffff');}P(14,9,3,1,'#f4a7b9');P(14,10,2,1,'#f4a7b9');
  if(f){P(3,4,3,3,M);P(4,6,4,4,M);P(5,9,6,4,M);P(3,4,1,2,L);P(6,12,5,1,D);P(3,7,1,2,D);}else{dvO(P,8,15,4.4,3.2,D);dvO(P,8,14,4.2,2.8,M);P(5,13,3,1,L);}
  if(b){P(9,12,10,2,'#e8506c');P(9,12,10,1,'#f4a7b9');P(8,14,3,4,'#e8506c');}});
/* rolled up it turns a quarter at a time, so every pixel stays on the grid */
const dvRollCv=(q,b)=>{const k='roll'+q+b;if(DV_CV[k])return DV_CV[k];const c=beeCv(24,24),x=c.getContext('2d');x.translate(12,12);x.rotate(q*Math.PI/2);x.drawImage(dvDuckCv(2,b,1),-12,-12);return DV_CV[k]=c;};
const dvHeapCv=()=>dvCv('heap',33,18,P=>{P(8,4,14,2,'#ffffff');P(5,6,21,3,'#ffffff');P(2,9,28,4,'#ffffff');P(1,13,30,3,'#eef3f2');P(3,16,26,1,'#cfd6da');P(20,6,6,3,'#eef3f2');P(24,9,6,4,'#eef3f2');P(18,13,12,3,'#cfd6da');});
const dvStarCv=()=>dvCv('star',11,11,P=>{P(5,1,1,9,'#ffd23f');P(4,3,3,5,'#ffd23f');P(1,4,9,2,'#ffd23f');P(2,6,7,1,'#ffd23f');P(3,7,2,2,'#f2a03a');P(6,7,2,2,'#f2a03a');P(4,4,2,2,'#f6ead2');});
/* small digits, 3 x 5 */
const DV_DIG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
/* the duck on the pool, the same one in every style: big enough to see and to hit (Sisi, 30 Dec 2026: "nicht so einfach die Ente zu
   klicken"), the little one of tools/pet_sprites.py. dvIdleAt = its middle; on the ice it slides (drawPoolIce) */
const dvSlides=()=>poolIce()&&pdk&&gsty().id!=='gswinter';   /* the winter style's rink has it standing still */
const dvIdleAt=()=>dvSlides()?[Math.round(pdk.x)+3,POOL.y1-14]:[POOL.x0+18,POOL.y1-11];
function dvIdleDuck(t){const [x,y]=dvIdleAt(),ice=poolIce(),b=ice||Math.sin(t*2)>0?0:1;
  if(ice)R(x-4,y+5,8,1,'#7fb2e8');else R(x-6,y+4,13,1,'#9fc4ef');rdPut(petCv('baby',0,t%4.3<.14),x,y+4+b,dvSlides()?pdk.dir:1);}

/* ---------- looking after the pool ----------
   (Sisi, 28 Dec 2026: "Der Pool soll grün werden, wenn man ihn nicht oft genug pflegt. Pflegen durch das Mini Game".)
   The day it was last clean is kept with the presents of the animals (coins row, pg.pool), so friends see the same water. After two
   days the first algae grow in from the rim, after three it is half green, after five all green. A dive makes it clean, a round
   without one a step cleaner. Under the ice nothing shows. */
const POOL_DAYS=[2,3,5];
const poolStage=()=>{const p=(hereW().pg||{}).pool;if(!p)return 0;const d=petDay()-p;return POOL_DAYS.filter(n=>d>=n).length;};
const poolGreen=()=>poolIce()?0:poolStage();
/* a round is over in your own garden; the first time it only starts to count */
function poolCare(all){if(visiting)return;const s=poolStage(),w=wallet(),day=petDay()-(all||s<2?0:POOL_DAYS[s-2]);w.pg=w.pg||{};if(day>(w.pg.pool||0)){w.pg.pool=day;saveWallet();}}
function poolFirst(){if(visiting||(wallet().pg||{}).pool||!(SOLO||walReady[walletKey()]))return;poolCare(true);}
/* the algae: a carpet that grows in from the rim; room(u,v) = 0 at the rim to 1 in open water, seen from the middle cx,cy */
const poolCvs={};
function poolAlgae(st,cx,cy,room){if(!st)return;const k=gsty().id+st+(POOL.y1>=380?'s':'');let c=poolCvs[k];
  if(!c){c=poolCvs[k]=beeCv(100,72);const x=c.getContext('2d'),T=[.3,.52,.9][st-1],
    on=(i,j)=>{const r=room(i,j);return r>0&&svNoise(i*.13+40,j*.24+9)*.75+Math.min(1,r)*.5-.12<T;};
    for(let j=-36;j<36;j++)for(let i=-50;i<50;i++){const r=room(i,j);if(r<=0)continue;
      if(on(i,j))beeR(x,i+50,j+36,1,1,!on(i,j-1)?'#84bc52':!on(i,j+1)?'#4f9e43':svHash(i>>1,j)>.88?'#84bc52':'#5f9a50');
      else if(st>1&&!['gsgoth','gsneon'].includes(gsty().id))beeR(x,i+50,j+36,1,1,st>2?'#6f9474':'#52a3b4');}}   /* the open water gets cloudy too */
  X.drawImage(c,cx-50,cy-36);}

/* ---------- in the garden: the duck opens the window ---------- */
/* only the duck itself with room for a finger (about 44 px on a phone), the rest of the pool is for jumping in (Sisi, 28 Dec 2026) */
const dvNear=(lx,ly)=>{const [x,y]=dvIdleAt();return Math.abs(lx-x)<12.5&&ly>y-12&&ly<y+10;};
/* from anywhere in the garden, whatever you are doing (Sisi, 26 Dec 2026): not in mid-air, on someone's back or while you arrange things */
const dvCan=()=>!(av.jump||av.hop||knock||fling||slide||passOf||arr||climb);
/* a friend in this garden who plays and has nobody yet */
const dvHost=()=>livePeers().find(p=>p.scene==='garden'&&p.dv&&!p.dv[6]);
/* a friend's open round shows a bubble over the duck, the only time there is one; it can be tapped too */
const dvCall=()=>{const [x,y]=dvIdleAt();return !!dvHost()&&Math.hypot(av.x-x,av.y-y)<170;};
const dvCallHit=(lx,ly)=>{const [x,y]=dvIdleAt();return Math.abs(lx-x-3)<8&&ly>y-22&&ly<=y-7&&dvCall();};
function dvTap(lx,ly){if(moving||!(dvNear(lx,ly)||dvCallHit(lx,ly))||!dvCan()||peerAt(lx,ly))return false;dvAsk();return true;}   /* gardenDown: true = the tap was for the game */
/* the question before the game (Sisi, 28 Dec 2026). It stops nothing: a tap beside closes it and still does what it always does */
let dvAskEl=null;
const dvAsking=()=>!!dvAskEl&&dvAskEl.isConnected&&giftCard.classList.contains('show');
function dvAsk(){const h=dvHost(),c=document.createElement('canvas');c.width=c.height=24;c.style.width=c.style.height='48px';c.getContext('2d').drawImage(dvDuckCv(0,poolIce(),1),0,0);
  dvAskEl=document.createElement('div');dvAskEl.className='gto';dvAskEl.textContent='Wanna play'+(h&&h.name?' with '+h.name:'')+'?';
  giftCard.textContent='';giftCard.append(dvAskEl,giftCell('Play',c,()=>{giftClose();if(scene==='garden'&&!moving&&dvCan())dvOpen();}));giftCard.classList.add('show');dvAskPut();dvSnd('quack',.3);buzz('tap');}
/* it stands under the pool, so the water stays free */
function dvAskPut(){const [sx,sy]=window.__garden(dvIdleAt()[0]+1,POOL.y1+10),up=window.__garden(0,POOL.y0-10)[1],w=giftCard.offsetWidth,h=giftCard.offsetHeight;
  giftCard.style.left=Math.round(clamp(sx-w/2,6,innerWidth-w-6))+'px';giftCard.style.top=Math.round(sy+h+90<innerHeight?sy:Math.max(6,up-h))+'px';}
function dvItems(t){poolFirst();if(dvAsking())dvAskPut();if(!dvOn()&&dvCan()&&!moving&&dvCall()){const [x,y]=dvIdleAt();ACTB.push([x+3,y-7,'dive',t]);}return [];}

/* ---------- the window ---------- */
const dvM=document.getElementById('dvM'),dvCan0=document.getElementById('dvCv'),dvG=dvCan0.getContext('2d'),dvTitle=document.getElementById('dvT'),dvEndEl=document.getElementById('dvEnd'),dvPts=document.getElementById('dvPts'),dvAgain=document.getElementById('dvAgain'),dvSeeds=document.getElementById('dvBar');
function dvOpen(){const h=dvHost();if(riding)dismount();if(gun)gunPut();av.target=null;fish=null;for(const k in keys)keys[k]=false;
  dvGreen=poolGreen();dvLv=0;dvMood=skyState().night>.5?3:0;dvLeap=0;dvBits=[];dvM.classList.add('show');dvFit();dvSnd('quack',.5);buzz('tap');
  if(h){dv=null;dvFly=[];dvJ={peer:h.id,id:h.dv[0],k:0,h:0,wait:0,at:performance.now()};dvFollow(livePeers());}else dvStart();}
function dvClose(){dv=null;dvJ=null;dvFly=[];dvBits=[];lastPres='';dvM.classList.remove('show');}
const dvNew=(own,id,lv)=>({own,id,lv,H:DV_H,ph:'grow',t:0,n:DV_SEEDS,st:[],dh:0,hop:null,tn:0,mate:null,win:-1,idle:0,pay:0});
function dvStart(){dv=dvNew(true,Math.random().toString(36).slice(2,8),dvLv);dvFresh();dvSnd('hop',.4);dvHud();}
function dvFresh(){dvFly=[];dvBn={t:0,pk:28,h:0};dvWave=9;dvCam=dvV.H*.5-(dvV.base-dv.H);lastPres='';}
function dvFit(){const dpr=devicePixelRatio||1,w=dvM.clientWidth,h=dvM.clientHeight;if(w<80)return;
  const k=Math.max(1,Math.floor(Math.min(w*dpr/97,h*dpr/190)+.001)),W=Math.ceil(w*dpr/k),H=Math.ceil(h*dpr/k),sat=Math.ceil(SAT*dpr/k),sab=Math.ceil(SAB*dpr/k);
  if(dvCan0.width!==W||dvCan0.height!==H){dvCan0.width=W;dvCan0.height=H;}dvCan0.style.width=W*k/dpr+'px';dvCan0.style.height=H*k/dpr+'px';dvG.imageSmoothingEnabled=false;
  const base=H-sab-64,cx=Math.floor(W/2),gx=W<120?0:cx-54,hw=Math.min(cx-2,100);
  dvV={W,H,k:k/dpr,sat,cx,gx,base,x0:cx-hw,x1:cx+hw,y0:base+17,y1:H-sab,key:W+'x'+H};dvArt={};dvSeeds.style.width=DV_BW*dvV.k+'px';dvSeeds.style.height=15*dvV.k+'px';dvSeeds.style.top=(sat+2)*dvV.k+'px';}
addEventListener('resize',()=>{if(dvOn())dvFit();});
/* how many arrows you still have, on a paper sign like the coins, and what stands there after a round */
let dvHudK='';const DV_BW=44;
function dvHud(){if(!dv)return;const end=dv.ph==='end'&&dv.t>1.1,key=[dv.n,dv.ph==='grow',end,dv.pay,dv.own,dv.win,dv.lv].join();if(key===dvHudK)return;dvHudK=key;
  const x=dvSeeds.getContext('2d');const N=String(dv.n),w=33+N.length*4;dvSeeds.width=DV_BW;dvSeeds.height=15;for(const [q,c] of [[0,'#2a2430'],[1,'#fffdf7']]){beeR(x,q,q+1,w-q*2,13-q*2,c);beeR(x,q+1,q,w-2-q*2,15-q*2,c);}x.save();x.translate(27,3);x.scale(-1,1);x.drawImage(dvArrowCv(0),0,0);x.restore();
  [...N].forEach((d,a)=>[...DV_DIG[+d]].forEach((v,i)=>v==='1'&&beeR(x,30+a*4+i%3,5+Math.floor(i/3),1,1,'#2a2430')));
  dvSeeds.setAttribute('aria-label',dv.n+(dv.n===1?' arrow left':' arrows left'));
  dvTitle.hidden=dv.ph!=='grow';dvTitle.textContent=dv.lv?'Tower '+(dv.lv+1):'Duck Dive';dvEndEl.hidden=!end;dvPts.hidden=!dv.pay;dvPts.textContent='+'+dv.pay;dvAgain.textContent=dv.win<0?'Again':'Next';dvAgain.hidden=!dv.own;}
dvAgain.onclick=()=>{if(!dv||!dv.own||dv.ph!=='end')return;dvSnd('tick',.3);dvStart();};
document.getElementById('dvX').onclick=()=>dvClose();

/* ---------- playing ---------- */
/* a bounce: thrown up and pulled down like a real one. It carries you `DV_UP` over the highest arrow, well past what the duck can
   climb, so the right moment is short, on the way up and down (measured in the original; Sisi, 27 Dec 2026: ours was too easy) */
const dvPeak=()=>{const h=Math.max(0,...dv.st,...dvFly.map(f=>f.h));return h?Math.min(h+DV_UP-14,dv.H-18):28;};
function dvBounce(dt){if(dv.ph!=='up'){dvBn={t:0,pk:dvPeak(),h:0};return;}
  const T=2*Math.sqrt(2*dvBn.pk/(DV_G+dv.lv*26));dvBn.t+=dt;if(dvBn.t>=T){dvBn={t:Math.min(.1,dvBn.t-T),pk:dvPeak(),h:0};dvSnd('boing',.6,dvBn.pk/dv.H);buzz('tap');return;}
  const q=2*dvBn.t/T-1;dvBn.h=dvBn.pk*(1-q*q);}
const dvMark=()=>Math.round(14+dvBn.h);   /* the height of your hand: there the arrow sticks */
const dvStuck=()=>dv.ph==='up'&&!dv.hop&&dvNext(dv)<=dv.dh&&dv.st.some(h=>h>dv.dh+2);   /* the next arrow is too far: it flaps */
const dvMyTurn=()=>!!dv&&(dv.own?!dv.mate||dv.tn===0:dv.tn===1&&!!dv.mate);
function dvTell(h){dvJ.k++;dvJ.h=h;dvJ.wait=performance.now();lastPres='';}
function dvAct(){   /* a tap or space: throw */
  if(!dv||!dvMyTurn()||dvJ&&dvJ.wait)return;
  if(dv.ph==='up'&&dv.n>0&&!dvFly.some(f=>f.me)){const h=dvMark();dvSnd('hop',.3);buzz('tap');
    if(dv.own)dvThrow(h,true);else{dvTell(h);dvFly.push({h,t:0,me:true});}}}
function dvThrow(h,me){dv.n--;dv.idle=0;if(dv.mate){dv.tn=1-dv.tn;dvBn.t=9;}dvFly.push({h,t:0,me});lastPres='';dvHud();}
const dvFallT=()=>1.85;
function dvLeapGo(){dv.ph='fall';dv.t=0;dv.hop=null;dv.dh=dv.H;dvSnd('whee',.4);lastPres='';}
/* where the duck hops to next: the highest arrow in reach, or the platform */
function dvNext(d){if(d.H-d.dh<=DV_REACH)return d.H;let b=0;for(const h of d.st)if(h>d.dh+2&&h<=d.dh+DV_REACH&&h>b)b=h;return b;}
const dvPos=h=>h>=dv.H?[dvTx()+20,dvV.base-dv.H-4,1]:[dvTx()+12,dvV.base-h,1];   /* where the duck stands at height h, without the view */
function dvPay(){const pts=8+Math.min(8,dv.n);   /* arrows left count; three paid dives a day, like Serve */
  const k='garden-dive-'+(myId||'me');let o=null;try{o=JSON.parse(localStorage.getItem(k));}catch(e){}const n=o&&o.d===srvToday()?o.n|0:0;
  if(n<DV_DAY){try{localStorage.setItem(k,JSON.stringify({d:srvToday(),n:n+1}));}catch(e){}earnCoins(pts);dv.pay=pts;}}
/* bits fly in the tower's world: y is a height over the ground picture, the view is added when they are drawn */
const dvPuff=(n,x,y,C,v,up)=>{for(let i=0;i<n;i++)dvBits.push({x:x+Math.random()*16-8,y,vx:(Math.random()-.5)*v,vy:-up*(.4+Math.random()*.6),t:.5+Math.random()*.4,c:C[i%C.length]});};
const dvStars=([x,y],n)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;dvBits.push({x:x+Math.cos(a)*8,y:y-10+Math.sin(a)*8,vx:Math.cos(a)*46,vy:Math.sin(a)*46-30,t:.55,star:i%2===0,c:'#ffd23f'});}};
let dvGreen=0;   /* how green the water in the window still is */
function dvLand(){const x=dvLx(),y=dvRingY(),ice=poolIce();
  dv.win=1;dv.ph='end';dv.t=0;lastPres='';dvWave=0;dvShake=.12;
  dvPuff(40,x,y,ice?['#ffffff','#eef3f2']:['#ffffff','#9fc4ef','#7fb2e8'],80,ice?60:150);dvSnd(ice?'drop':'splash');dvSnd('yay',.6);
  dvLv=Math.min(DV_LV-1,dv.lv+1);dvLeap++;buzz('double');dvPay();poolCare(true);}
/* the picture flies along: at first from the springboard down to you, then with every bounce, with the duck on the board and down into the pool */
function dvView(dt){const V=dvV,at=y=>Math.max(0,V.H*.55-y),c=dv.ph==='up'?at(V.base-4-dvBn.h):dv.ph==='top'?at(V.base-dv.H-8):dv.ph==='fall'?at(dvFallY()-6):0;
  if(dv.ph==='grow'){const y=V.H*.5-(V.base-dv.H);dvCam=y*(1-ease01((dv.t-.5)/1.2));return;}
  dvCam+=(c-dvCam)*(1-Math.exp(-dt*(dv.ph==='up'?20:dv.ph==='fall'?14:4)));}
function dvTick(dt){if(!dvOn())return;
  if(scene!=='garden'){dvClose();return;}
  const L=livePeers();if(dvJ)dvFollow(L);if(!dv){if(!dvOn())return;dvDraw(0);return;}
  dv.t+=dt;if(dvGreen&&!visiting&&dv.ph==='end'&&dv.win>=0&&dv.t>.35){const n=Math.max(0,3-Math.floor((dv.t-.35)/.3));if(n<dvGreen)dvGreen=n;}   /* the splash clears the water */
  dvBounce(dt);dvView(dt);dvWave+=dt;dvShake=Math.max(0,dvShake-dt);
  dvBits=dvBits.filter(b=>{b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=220*dt;return b.t>0;});
  dvFly=dvFly.filter(f=>{f.t+=dt/.15;if(f.t<1)return true;return dvStick(f);});
  /* the duck on its way */
  if(dv.hop){dv.hop.t+=dt/(dv.hop.down?.7:.36);if(dv.hop.t>=1){dv.hop=null;if(dv.dh>=dv.H&&dv.ph==='up'){dv.ph='top';dv.t=0;dvSnd('quack',.6);dvStars(dvPos(dv.H),8);}}}
  else if(dv.own&&dv.ph==='up'){const n=dvNext(dv);if(n>dv.dh)dvHop(n);}
  if(dv.ph==='grow'&&dv.t>1.9){dv.ph='up';dv.t=0;}
  if(dv.ph==='top'&&dv.own&&dv.t>DV_WALK)dvLeapGo();
  if(dv.ph==='fall'&&dv.t>=dvFallT())dvLand();
  if(dv.own)dvOwnTick(dt,L);
  dvHud();dvDraw(performance.now()/1000);}
const ease01=k=>{k=clamp(k,0,1);return k*k*(3-2*k);};
/* an arrow arrives and sticks */
function dvStick(f){dvPuff(4,dvTx()+3,dvV.base-f.h,['#fffdf7','#f4a7b9'],50,30);dvSnd('pluck');
  if(dv.own){let h=f.h;while(dv.st.includes(h))h++;dv.st.push(h);lastPres='';}
  return false;}
function dvHop(h){dv.hop={from:dv.dh,t:0,down:h<dv.dh};dv.dh=h;dvSnd('hop',.45);lastPres='';}
function dvOwnTick(dt,L){
  /* the friend who throws with me */
  const m=L.find(p=>p.scene==='garden'&&p.dj&&p.dj[0]===dv.id&&(!dv.mate||p.id===dv.mate));
  if(m&&!dv.mate){dv.mate=m.id;dv.mk=m.dj[1];lastPres='';}else if(!m&&dv.mate){dv.mate=null;dv.tn=0;lastPres='';}
  if(m&&m.dj[1]!==dv.mk){dv.mk=m.dj[1];if(dv.tn===1&&dv.ph==='up'&&dv.n>0)dvThrow(clamp(m.dj[2],8,dv.H-6),false);}
  dv.idle+=dt;if(dv.mate&&dv.idle>8&&dv.ph==='up'){dv.tn=1-dv.tn;dvBn.t=9;dv.idle=0;lastPres='';}   /* somebody dreams: the other one goes on */
  if(dv.ph==='up'&&!dv.n&&!dvFly.length&&!dv.hop&&dvNext(dv)<=dv.dh){dv.ph='end';dv.t=0;dvLv=0;poolCare(false);dvGreen=poolGreen();if(dv.dh)dvHop(0);dvSnd('quack',.4);}}

/* ---------- a friend's round ---------- */
const dvSend=()=>dv&&dv.own&&scene==='garden'?[dv.id,DV_PH.indexOf(dv.ph),dv.n,dv.dh,dv.tn,dv.win,dv.mate?String(dv.mate):'',dv.lv].concat(dv.st):undefined;
const dvSendJ=()=>dvJ&&scene==='garden'?[dvJ.id,dvJ.k,dvJ.h]:undefined;
/* what another player sends is checked before it is used (livePeers) */
function dvRead(o,q){const I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,id=v=>typeof v==='string'&&/^[a-z0-9]{1,8}$/.test(v),g0=q.s==='g',a=q.dv,j=q.dj;
  o.dv=g0&&Array.isArray(a)&&a.length>=8&&a.length<=20&&id(a[0])&&I(a[1],0,4)&&I(a[2],0,DV_SEEDS)&&I(a[3],0,DV_H)&&I(a[4],0,1)&&I(a[5],-1,1)&&typeof a[6]==='string'&&a[6].length<=80&&I(a[7],0,DV_LV-1)&&a.slice(8).every(v=>I(v,1,DV_H))?a:null;
  o.dj=g0&&Array.isArray(j)&&j.length===3&&id(j[0])&&I(j[1],0,9999)&&I(j[2],0,DV_H)?j:null;}
function dvFollow(L){const p=L.find(q=>q.id===dvJ.peer&&q.scene==='garden'),a=p&&p.dv;
  if(!a||a[6]&&a[6]!==String(myPeer())){dvClose();return;}   /* the friend stopped, or somebody else was quicker */
  const ph=DV_PH[a[1]];
  if(!dv||dv.id!==a[0]){const s=dvNew(false,a[0],a[7]);s.ph=ph==='end'||ph==='fall'?'end':a[1]?'up':'grow';s.dh=a[3];s.win=ph==='fall'?1:a[5];dv=s;dvFresh();dvJ.id=a[0];dvJ.wait=0;}
  dv.n=a[2];if(dv.tn!==a[4]){dv.tn=a[4];dvBn.t=9;}dv.st=a.slice(8);dv.mate=a[6]?p.id:null;
  if(dvJ.wait&&(dv.tn===0||performance.now()-dvJ.wait>2500))dvJ.wait=0;
  if(a[3]!==dv.dh&&!dv.hop&&dv.ph!=='fall'&&ph!=='fall')dvHop(a[3]);
  if(ph==='fall'&&dv.ph!=='fall'&&dv.ph!=='end')dvLeapGo();
  else if(ph==='end'&&a[5]<0&&dv.ph!=='end'){dv.ph='end';dv.t=0;dvLv=0;poolCare(false);dvGreen=poolGreen();}
  else if(ph==='up'&&dv.ph==='grow'&&dv.t>1.1){dv.ph='up';dv.t=0;}
  else if(ph==='top'&&dv.ph==='up'&&!dv.hop&&dv.dh>=dv.H){dv.ph='top';dv.t=0;}}

/* ---------- drawing ---------- */
let dvArt={};
function dvEll(x,cx,cy,rx,ry,c){x.fillStyle=c;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));x.fillRect(Math.round(cx)-w,Math.round(cy)+dy,2*w+1,1);}}
/* The place behind the tower, painted once per time of day and window, in layers that pass at different speeds while you fly:
   a calm sky, mountains, a thick wood with palms, the lawn with the changing hut, and the pool with its stone rim. */
const DV_LAND=[   /* sky from high up to the horizon; mountains light, shade, top; leaves dark to light; lawn; stone; clouds. Few, close tones, so that
     only the duck, you, the arrows and the ring stand out (Sisi, 26 Dec 2026: "bisschen farblich zu wild") */
  {sky:['#7fb2e8','#9fc4ef'],mt:['#8fa0d6','#7fb2e8','#eef3f2'],lf:['#4f9e43','#5f9a50','#79a852','#8fd17c'],gr:['#8fd17c','#7dc46c','#5f9a50'],st:['#f6ead2','#d9c4a3'],cl:['#ffffff','#eef3f2']},
  {sky:['#9fc4ef','#f6ead2'],mt:['#c9a6e8','#9fc4ef','#fffdf7'],lf:['#4f9e43','#5f9a50','#79a852','#8fd17c'],gr:['#8fd17c','#7dc46c','#5f9a50'],st:['#f6ead2','#d9c4a3'],cl:['#ffffff','#fffdf7']},
  {sky:['#f4a7b9','#fde4d0'],mt:['#c9a6e8','#eba3bb','#fde4d0'],lf:['#3c8a3a','#5c9a3c','#5f9a50','#7dc46c'],gr:['#7dc46c','#79a852','#5c9a3c'],st:['#f6ead2','#d9c4a3'],cl:['#fffdf7','#fde4d0']},
  {sky:['#17132e','#221a42'],mt:['#2a2430','#1f3fa8','#8fa0d6'],lf:['#10241a','#1f5a2e','#1f5a2e','#2f7a3a'],gr:['#2f7a3a','#1f5a2e','#10241a'],st:['#8fa0d6','#7a90c2'],cl:['#7a90c2','#7a90c2']}];
/* a round bush: dark rim, body, light side, a few leaves */
function dvBush(x,a,b,r,C){beeDisc(x,a,b,r+1,C[0]);beeDisc(x,a,b,r,C[1]);beeDisc(x,a-1,b-2,r-2,C[2]);for(const [p,q,w] of [[-.45,-.5,4],[.2,-.25,3]])beeR(x,a+p*r,b+q*r,w,1,C[3]);}
/* the garden's own farm trees (10-veg.js), so the pool belongs to it; by night in the night's greens */
function dvTree(x,a,b,r,night,shape){const c=beeCv(r*4,r*4),k=X;X=c.getContext('2d');try{farmTree(r*2,r*2,r,false,{shape});}finally{X=k;}
  if(night){const z=c.getContext('2d'),d=z.getImageData(0,0,c.width,c.height),q=d.data;for(let i=0;i<q.length;i+=4){q[i]*=.42;q[i+1]*=.55;q[i+2]=Math.min(255,q[i+2]*.7+26);}z.putImageData(d,0,0);}
  x.drawImage(c,a-r*2,b-r*3-3);}
/* the changing hut: planks, a little tilted roof, a curtain */
const dvHutCv=()=>dvCv('hut',34,36,P=>{P(4,11,26,23,'#dfa868');for(let i=9;i<30;i+=5)P(i,11,1,23,'#caa476');
  P(11,16,12,18,'#8a5a36');P(12,17,10,14,'#fffdf7');for(let i=0;i<3;i++)P(14+i*3,17,1,14,'#cfd6da');
  P(1,6,32,5,'#fffdf7');P(3,3,28,3,'#fffdf7');P(1,10,32,1,'#d9c4a3');});
const dvBallCv=()=>dvCv('ball',13,13,P=>{dvO(P,6,6,5,5,'#fffdf7');dvO(P,3,6,2,3,'#e8506c');dvO(P,9,5,2,3,'#4b9bd6');P(5,1,3,2,'#ffd23f');P(4,10,5,1,'#cfd6da');});
function dvBack(m,ice){const key=m+(ice?'i':'g'+dvGreen);if(dvArt[key])return dvArt[key];
  const V=dvV,{W,H,cx,gx,base:b,x0,x1,y0}=V,N=m===3,L=DV_LAND[m],up=Math.ceil(dv.H*.32),mk=h=>{const c=beeCv(W,h),x=c.getContext('2d');return [c,x];};
  /* the sky, taller than the window: steps of colour melting into each other */
  const [sky,s]=mk(H+up),end=b-60+up;beeR(s,0,0,W,H+up,L.sky[1]);for(let a=0;a<W;a++)beeR(s,a,0,1,Math.round(end*.55+5*Math.sin((a-gx)/17)),L.sky[0]);
  if(N)for(let i=0;i<W*H/420;i++)beeR(s,(i*61+17)%W,(i*37+5)%(end*.7),1,1,i%3?'#8fa0d6':'#fffdf7');
  const sx=gx+(W<120?52:96),sy=up+V.sat+34;beeDisc(s,sx,sy,10,N?'#f6ead2':'#ffd23f');if(N)beeDisc(s,sx+5,sy-4,8,L.sky[1]);
  /* the mountains */
  const [mt,q]=mk(H),range=(f,y0,c)=>{for(let a=0;a<W;a++)beeR(q,a,y0-Math.round(f(a-gx)),1,H,c);},peak=(p,w,h)=>v=>Math.max(...[-3,-2,-1,0,1,2,3].map(i=>h-Math.sqrt(9+Math.pow(((v-p)-i*w)*1.05,2))));
  range(peak(58,92,46),b-32,L.mt[1]);range(peak(14,92,34),b-32,L.mt[0]);   /* two soft ranges, one behind the other */
  for(let a=0;a<W;a++){const y=b-46+Math.round(5*Math.sin((a-gx)/11)+3*Math.sin((a-gx)/5.3));beeR(q,a,y,1,H,L.lf[2]);beeR(q,a,y,1,2,L.lf[3]);}   /* far hills at their feet */
  /* the wood: round bushes */
  const [wood,w]=mk(H);
  for(let a=gx%19-19,n=0;a<W+16;a+=19,n++)dvBush(w,a,b-40-[2,7,0,5][n%4],12,L.lf);
  for(let a=gx%16-20,n=0;a<W+16;a+=16,n++)dvBush(w,a+6,b-28-[0,4,2][n%3],10,L.lf);beeR(w,0,b-26,W,H,L.lf[1]);
  /* the lawn, the hut, the stone round the pool */
  const [land,x]=mk(H),R=(p,r,a,h,k)=>beeR(x,p,r,a,h,k);
  for(let a=0;a<W;a++){const y=b-22+Math.round(2*Math.sin((a-gx)/13));R(a,y,1,H,L.gr[0]);R(a,y,1,1,L.gr[2]);}
  for(let i=0;i<W*.3;i++){const a=(i*47+9)%W,y=b-14+(i*31)%25;R(a,y,3,1,L.gr[1]);R(a+1,y-1,1,1,L.gr[1]);}
  for(const [a,y,r,k] of W<120?[[95,-20,17,'tall']]:[[-126,-18,17,'round'],[-88,-12,14,'wide'],[-30,-20,15,'tall'],[122,-18,18,'tall'],[196,-14,16,'round'],[236,-18,18,'wide']])dvTree(x,gx+a,b+y,r,N,k);
  if(W>=120){const c=dvHutCv();R(gx+154,b-46+c.height-1,c.width-2,2,L.gr[2]);x.drawImage(c,gx+152,b-46);x.drawImage(dvBallCv(),gx-52,b-9);}
  const wa=ice?['#9fc4ef','#ffffff','#7fb2e8']:N?['#1f3fa8','#7a90c2','#221a42']:['#4b9bd6','#9fc4ef','#2f7590'],GW=[0,'#52a3b4','#6f9474','#5f9a50'],
    box=(d,r0,k,top)=>{for(let y=y0+d;y<(top||H);y++){const e=y-y0-d,r=e<r0?Math.round(r0-Math.sqrt(r0*r0-(r0-e)*(r0-e))):0;R(x0+d+r,y,x1-x0-2*(d+r),1,k);}};
  if(!ice&&dvGreen){if(!N)wa.splice(0,3,GW[dvGreen],dvGreen<2?'#a8e0da':'#84bc52',dvGreen<2?'#2f7590':'#3c8a3a');else wa.splice(0,3,'#1f5a2e','#3c8a3a','#10241a');}
  box(-6,15,'#2a2430');box(-5,14,L.st[0]);
  for(let a=(cx%13)-13;a<W;a+=13)if(a>x0+6&&a<x1-6){R(a,y0-5,1,6,L.st[1]);}
  for(let y=y0+12;y<H;y+=11){R(x0-5,y,6,1,L.st[1]);R(x1-1,y,6,1,L.st[1]);}
  box(0,10,'#2a2430');box(1,9,wa[2]);box(1,9,wa[2],y0+6);for(let y=y0+6;y<H;y++)R(x0+1+(y<y0+10?10-y+y0:0)*.5,y,x1-x0-2-(y<y0+10?10-y+y0:0),1,wa[0]);
  /* algae: cushions on the water, more of them the greener it is */
  if(!ice&&dvGreen)for(let i=0;i<[0,5,11,20][dvGreen];i++){const p=x0+9+(i*.618%1)*(x1-x0-18),q=y0+13+(i*17)%Math.max(8,H-y0-22),r=5+i*7%6;dvEll(x,p,q+1,r,2,N?'#10241a':'#3c8a3a');dvEll(x,p,q,r,2,N?'#2f7a3a':'#4f9e43');R(p-r+3,q-2,r,1,N?'#4a7a32':'#84bc52');}
  if(ice)for(const [p,r] of [[.2,20],[.42,34],[.12,42]])for(let i=0;i<14;i+=2)R(x0+(x1-x0)*p+i,y0+r-(i>>1),2,1,wa[1]);
  const cloud=beeCv(40,20),z=cloud.getContext('2d');for(const [c,d] of [[L.cl[1],1],[L.cl[0],-1]]){for(const [p,r,e] of [[7,13,5],[17,9,7],[27,11,6],[33,14,4]])beeDisc(z,p,r+d,e,c);}
  return dvArt[key]={sky,mt,wood,land,up,cloud,wa,x0:x0+4,x1:x1-4};}
function dvDuckPut(x,y,f,s){dvG.drawImage(dvDuckCv(f?1:0,poolIce()?1:0,s),Math.round(x)-11,Math.round(y)-23);}
/* a few glints that drift over the water, and rings running out from the splash */
function dvWater(A,t,front,cy){if(poolIce())return;const x=dvG,y0=dvV.y0+cy,w=A.x1-A.x0-14;
  for(let j=0;j<6;j++){const b=11+j*8;if((dvV.y0+b>dvRingY()+3)!==front)continue;beeR(x,A.x0+2+(j*.37*w+t*3)%w,y0+b,9+j%3*2,2,A.wa[1]);}
  if(!front&&dvWave<1.6)for(const q of [0,.28,.56]){const r=(dvWave-q)*46;if(r<4||r>58)continue;for(let i=0;i<48;i++){const a=i/48*Math.PI*2,X=dvLx()+Math.cos(a)*r,Y=dvRingY()+Math.sin(a)*r*.36;if(X>A.x0&&X<A.x1&&Y>dvV.y0+7&&Y<dvV.y1-7)beeR(x,X,Y+cy,2,1,'#eef3f2');}}}
/* whoever throws bounces on the trampoline, the other one stands on the right of the tower and waits */
function dvPerson(mine,t,cy){const p=mine?null:livePeers().find(q=>q.id===(dvJ?dvJ.peer:dv.mate));if(!mine&&!p)return;
  const x=dvG,host=mine===dv.own,on=host===(dv.tn===0),up=dv.ph==='up',joy=dv.ph==='end'&&dv.win>=0&&dv.t>.3,look=mine?me().look:p.look,o={frame:0,t,cheer:joy,blink:(t+(mine?0:1.7))%4<.12},b=dvV.base+cy;
  if(!on){drawAvatar(x,dvV.gx+(dvV.W<120?90:106),b-6-(joy?Math.round(Math.abs(Math.sin(t*9))*4):0),look,o);return;}
  const h=up?Math.round(dvBn.h):Math.round(Math.abs(Math.sin(t*4))*(joy?14:dv.ph==='top'||dv.ph==='fall'?3:6)),X=dvBx(),y=b-4-h+(h<4?2:0),has=up&&dv.n>0&&!dvFly.length&&!(dvJ&&dvJ.wait);o.shadow=false;
  x.drawImage(dvTrampCv(h<4?1:0),X-26,b-13);
  if(!joy){o.side=true;o.dir=-1;o.hold=has;}drawAvatar(x,X,y,look,o);
  if(up&&h>30)for(const [i,l] of [[-9,7],[0,11],[9,7]])beeR(x,X+i,dvBn.t<Math.sqrt(2*dvBn.pk/(DV_G+dv.lv*26))?y+5+(i?0:3):y-44-l,1,l,'#ffffff');
  if(has)x.drawImage(dvArrowCv(1),X-24,y-15);}   /* the next arrow in your hand */
function dvDraw(t){const x=dvG,V=dvV,ice=poolIce(),A=dvBack(dvMoodNow(),ice);
  if(!dv)return;
  const cam=Math.round(dvCam),cy=cam+(dvShake?Math.round(Math.sin(t*70)*dvShake*9):0),b=V.base+cy;
  x.drawImage(A.sky,0,-A.up+Math.min(A.up,Math.round(cam*.32)));x.drawImage(A.mt,0,Math.round(cam*.5));
  for(let i=0;i<Math.ceil(V.W/50)+5;i++){const y=V.sat+62-i%5*62-i%2*17+Math.round(cam*.62);if(y<V.H)x.drawImage(A.cloud,Math.round((V.gx+48+i*67+t*(2+i%2))%(V.W+44))-40,y);}   /* you fly past them */
  x.drawImage(A.wood,0,Math.round(cam*.8));x.drawImage(A.land,0,cy);
  const tx=dvTx(),yb=b-dv.H,low=dv.ph==='top'&&!dv.hop?dvDip():dv.ph==='fall'&&dv.t<.3?Math.round(-4*Math.cos(dv.t*30)*(1-dv.t/.3)):0;
  x.drawImage(dvTowerCv(),tx-30,yb-DV_TOPH);
  dvBoard(x,tx,yb,low);
  dv.st.forEach(h=>x.drawImage(dvArrowCv(0),tx-1,b-h-4));
    if(dv.mate)dvPerson(false,t,cy);
  dvWater(A,t,false,cy);dvRingDraw(t,cy);dvWater(A,t,true,cy);dvPerson(true,t,cy);if(!(dv.ph==='end'&&dv.win>=0))dvDuck(t,cy,low);
  dvFly.forEach(f=>{const x0=dvBx()-24;x.drawImage(dvArrowCv(1),Math.round(x0+(tx-1-x0)*f.t),b-f.h-4);});
  dvBits.forEach(q=>{const y=q.y+cy;if(q.star)x.drawImage(dvStarCv(),Math.round(q.x)-5,Math.round(y)-5);else beeR(x,q.x,y,q.t>.35?2:1,q.t>.35?2:1,q.c);});}
const dvMoodNow=()=>(dvMood+(dv&&dv.ph==='end'&&dv.win>=0?Math.max(0,dvLeap-1):dvLeap))%BEE_SKIES.length;   /* the next round starts at another time of day */
/* the ring in the water (or the heap of snow on the ice), and the duck once it is in */
function dvRingDraw(t,cy){const x=dvG,ice=poolIce(),end=dv.ph==='end'&&dv.win>=0,rx=dvLx(),ry=dvRingY()+cy+(ice||Math.sin(t*2)>0?0:1);
  if(ice)x.drawImage(dvHeapCv(),rx-16,ry-9);
  else{dvEll(x,rx,ry,15,6,'#2a2430');dvEll(x,rx,ry,14,5,'#e8506c');for(const [a,c,w] of [[-14,-2,5],[10,-2,5],[-3,-5,6],[-3,3,6]])beeR(x,rx+a,ry+c,w,2,'#fffdf7');dvEll(x,rx,ry,8,2,'#2a2430');dvEll(x,rx,ry,7,1,dvBack(dvMoodNow(),poolIce()).wa[0]);}
  if(!end)return;
  const swim=(a,y,bot,s,fly)=>{x.save();x.beginPath();x.rect(a-14,y-44,30,bot);x.clip();dvDuckPut(a,y,fly,s);x.restore();};
  const y=ry+3+(Math.sin(t*4)>0?0:1);swim(rx,ice?ry-1:y,ice?44:39,1,dv.t<1);if(!ice){beeR(x,rx-9,ry+2,19,2,'#e8506c');beeR(x,rx-3,ry+2,6,2,'#fffdf7');}}
/* on top: it walks along the board (`dvStep`, pixels), rocks twice at the tip and dives */
const dvStep=()=>dv.ph==='top'?Math.round(clamp((dv.t-.35)/.6,0,1)*14):14,dvDip=()=>dv.t<1?0:Math.round((1-Math.cos((dv.t-1)/(DV_WALK-1)*Math.PI*4))*3.5);
const dvFallY=()=>{const k=clamp(dv.t/dvFallT(),0,1),y0=dvPos(dv.H)[1],y1=dvRingY();return y0+(y1-y0)*k*k*(1.5-.5*k)-120*(k-k*k)*(1-k*.6);};
function dvDuck(t,cy,low){const x=dvG;
  if(dv.ph==='fall'){const k=clamp(dv.t/dvFallT(),0,1),x0=dvPos(dv.H)[0]+14,X=x0+(dvLx()-x0)*k,y=dvFallY()+cy;
    if(k>.1&&k<.72)x.drawImage(dvRollCv(Math.floor(dv.t/.1)%4,poolIce()?1:0),Math.round(X)-12,Math.round(y)-23);else dvDuckPut(X,y,true,1);   /* rolled up in the air, stretched before the water */
    for(let i=0;i<3&&k>.5;i++)beeR(x,X-7+i*7,y-30-i%2*5,1,7,'#ffffff');return;}
  const [x1,y1,s1]=dvPos(dv.dh);
  if(dv.hop){const [x0,y0]=dvPos(dv.hop.from),k=clamp(dv.hop.t,0,1),X=x0+(x1-x0)*k+(dv.hop.down?-Math.sin(Math.PI*k)*16:0),Y=y0+(y1-y0)*k-(dv.hop.down?0:Math.sin(Math.PI*k)*(dv.dh>=dv.H?18:11));dvDuckPut(X,Y+cy,true,x1>=x0?1:-1);return;}
  const top=dv.ph==='top',go=top&&dv.t>.35&&dv.t<.95,flap=dvStuck()&&Math.floor(t*6)%2===0;
  dvDuckPut(x1+(top?dvStep():0),y1+cy+(top?Math.round(low*.8)-(go&&Math.floor(t*10)%2?1:0):flap?-3:dv.ph!=='end'&&Math.floor(t*3)%4===0?-1:0),flap,s1);}

/* taps and keys: anywhere on the picture */
dvM.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.target.closest('button'))return;e.preventDefault();dvAct();});
dvM.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(!dvOn())return;const k=e.key.toLowerCase();
  if(k===' '||k==='enter'||k==='e'){if(e.target.id==='dvX'&&k!=='e')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(!dvEndEl.hidden)dvAgain.onclick();else dvAct();}
  else if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();dvClose();}
  else if(/^arrow|^[wasd]$/.test(k)){e.preventDefault();e.stopImmediatePropagation();}},true);
/* tests: what is going on, and where the duck is on the screen */
window.__dive=()=>dvOn()&&dv?{own:dv.own,ph:dv.ph,n:dv.n,dh:dv.dh,H:dv.H,lv:dv.lv,st:dv.st.slice(),win:dv.win,tn:dv.tn,mate:!!dv.mate,mine:dvMyTurn(),mark:dvMark(),stuck:dvStuck(),peak:Math.round(dvBn.pk),busy:!!(dvFly.length||dv.hop),leaps:dvLeap,pay:dv.pay}:null;
window.__diveLv=n=>{dvLv=n;dvStart();};
window.__diveSpot=()=>{const [x,y]=dvIdleAt();return window.__garden(x,y);};
window.__diveAsk=()=>dvAsking()?dvAskEl.textContent:'';
window.__poolCare=d=>{if(d!==undefined){const w=wallet();w.pg=w.pg||{};w.pg.pool=petDay()-d;saveWallet();}return {green:poolGreen(),stage:poolStage(),day:(wallet().pg||{}).pool,game:dvGreen};};   /* d: days since it was clean */
window.__diveMood=n=>{dvMood=n;dvLeap=0;};
