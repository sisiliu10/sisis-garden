/* ================= Duck Dive: the little game behind the pool's duck (Sisi, 25 Dec 2026) =================
   Tap the duck in the garden pool and the game opens in its own window over the whole screen (Sisi: "als separate Mini Game
   Fenster", "mehr wie Panfu Spiel", "Sprungbrett statt Blume"; 26 Dec: "nicer aussieht und mehr Spaß macht").
   Since the evening of 26 Dec it is built like Bolly Hop really plays (Sisi: "better designed in Panfu, pls redo"; I looked at the
   original this time): a huge painted tower at the left edge, you beside it from the side on a big trampoline, mountains, trees
   and the pool behind and below. Every bounce is a real jump, a little higher than the duck can climb, and the picture flies along
   with you (`dvCam`), away from the ground into the sky. A tap throws one of twelve sucker arrows, it sticks where your hand is
   right then. The arrows are the duck's ladder: it hops at most `DV_REACH` (marked on the tower's side). In the golden part on top
   (`DV_GOLD`) the throw is perfect, three in a row bring an arrow back. On the tower hang a balloon (carries the duck up) and
   arrows in a bubble (+2), and from the second round on foam, where nothing sticks (`dvPlan`). On the springboard a tap jumps,
   best when the board is bent (it shines); every tap in the air is a somersault, but it must be over before the water. Kitty,
   hen and bunny hold up their marks. Every round is faster, with another tower and at another time of day.
   With a friend: who opened the window runs the round (`dv.own`) and sends it in presence `dv`. A friend in the same garden
   sees the bubble over the duck; a tap opens the same round on their screen and you bounce and throw in turns, their throws
   come back in presence `dj`. Nothing is stored. */
const DV_SEEDS=12,DV_REACH=34,DV_GOLD=25,DV_DAY=3,DV_PH=['grow','up','top','fall','end'],DV_H=230,DV_LV=6,DV_SPIN=.36,DV_BAL=40;
let dv=null,dvJ=null,dvLv=0,dvMood=0,dvFly=[],dvBits=[],dvLeap=0;   /* dvJ: the round I help with {peer,id,k,h,wait} */
let dvShake=0,dvWave=9;   /* the ripples since the splash */
let dvV={W:98,H:211,k:4,sat:0,cx:49,gx:0,base:147,x0:3,x1:95,y0:163,y1:211,key:''};   /* the window: its size, the scene's left edge, the ground, the pool */
let dvCam=0,dvBn={t:0,pk:46,h:0};   /* how far the picture has flown up; the bounce: its time, its height, where your feet are */
const dvTx=()=>dvV.gx+26,dvLx=()=>dvV.gx+64,dvBx=()=>dvV.gx+72,dvRingY=()=>dvV.base+38;
/* dvTx: the tower's right side; dvLx: where the duck comes down; dvBx: the trampoline */
const dvOn=()=>dvM.classList.contains('show');
const dvSnd=(k,a)=>{try{Sfx[k](a);}catch(e){}};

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
/* the diving tower: a wall with a side in the shade, its height painted on it, and up the front a vine with big blossoms (another
   colour every round); at the foot the step where the duck waits, on top the platform with a rail */
const DV_TOPH=20,DV_FOOT=9,DV_COL=[   /* front, its light edge, side, blossom, its shade */
  ['#eef3f2','#ffffff','#9fb0c4','#e8506c','#f4a7b9'],['#f6ead2','#fffdf7','#dab78c','#4b9bd6','#9fc4ef'],['#9fc4ef','#eef3f2','#7a90c2','#ffd23f','#f6ead2'],
  ['#fde4d0','#fffdf7','#eba3bb','#6a3aa0','#c9a6e8'],['#b8e0a8','#eef3f2','#6f9f4a','#e8506c','#f4a7b9'],['#c9a6e8','#fde4d0','#7a90c2','#ffd23f','#f6ead2']];
const dvBloom=(P,x,y,a,b)=>{for(const [i,j] of [[0,-4],[4,-1],[2,3],[-3,3],[-4,-1]])dvO(P,x+i,y+j,2.4,2.4,a);for(const [i,j] of [[0,-5],[4,-2],[-4,-2]])P(x+i,y+j,1,1,b);dvO(P,x,y,2,2,b==='#f6ead2'?'#f2a03a':'#ffd23f');P(x,y+2,1,1,'#f2a03a');};
const dvTowerCv=lv=>dvCv('tower'+lv,52,DV_TOPH+DV_H+DV_FOOT+2,P=>{const y0=DV_TOPH,b=y0+DV_H,[A,L,S,F,G]=DV_COL[lv%DV_COL.length],D='#2a2430';
  P(1,y0+4,20,DV_H+DV_FOOT-4,A);P(1,y0+4,1,DV_H+DV_FOOT-4,L);P(21,y0+4,1,DV_H+DV_FOOT-4,D);P(22,y0+4,8,DV_H+DV_FOOT-4,S);
  const vx=y=>9+Math.round(4*Math.sin((b-y)/17));
  for(let y=b-6;y>y0+26;y--){P(vx(y),y,2,1,'#5c9a3c');P(vx(y),y,1,1,'#8fd17c');}
  for(let y=b-14,i=0;y>y0+30;y-=11,i++){const r=i%2,x=vx(y);for(const [a,q,w] of [[2,-2,4],[2,-1,5],[3,0,4],[4,1,2]])P(r?x+a:x+2-a-w,y+q,w,1,q<0?'#8fd17c':'#5c9a3c');}
  for(let y=b-44,i=0;y>y0+24;y-=60,i++)dvBloom(P,vx(y)+1,y,F,G);
  for(let m=1;m*30<DV_H-8;m++){const y=b-m*30;P(18,y,3,1,D);[...DV_DIG[m]].forEach((v,i)=>v==='1'&&P(14+i%3,y-6+Math.floor(i/3),1,1,D));}
  P(1,y0+13,20,4,F);P(1,y0+13,20,1,G);P(22,y0+13,8,4,G);   /* a painted band under the platform */
  P(22,b+1,24,8,A);P(22,b+1,24,2,L);P(44,b+3,2,6,S);P(21,b+1,1,8,D);   /* the step */
  for(const a of [3,16]){P(a,y0-13,2,13,'#ffffff');P(a+11,y0-13,2,13,'#ffffff');P(a+1,y0-15,11,2,'#ffffff');P(a+2,y0-7,9,1,S);}
  P(0,y0,34,4,'#ffffff');P(0,y0+4,34,4,S);P(0,y0+3,34,1,'#cfd6da');});
/* the springboard: long and slim, its back end held on the platform, a roller under it; low = how far the tip hangs down */
function dvBoard(x,tx,y,low,hot){const a0=tx-12,n=44,at=i=>y-4+(i<13?0:Math.round(low*((i-13)/(n-13))*((i-13)/(n-13))));
  beeR(x,tx+2,y-1,5,3,'#2a2430');beeR(x,tx+3,y-1,3,1,'#cfd6da');
  for(let i=-1;i<=n;i++)beeR(x,a0+i,at(clamp(i,0,n-1))-(i<0||i===n?0:1),1,i<0||i===n?3:5,'#2a2430');
  for(let i=0;i<n;i++){const q=at(i),tip=i>n-6;beeR(x,a0+i,q,1,3,hot?'#f2a03a':tip?'#d9483b':'#1f3fa8');beeR(x,a0+i,q,1,2,hot?'#ffd23f':tip?'#e8506c':'#4b9bd6');if(!tip&&i>13&&i%4<2)beeR(x,a0+i,q,1,1,'#ffffff');}
  beeR(x,a0+3,y-5,3,4,'#cfd6da');}
/* a toy arrow: a wooden shaft, a red sucker in front, green at the end; f: it flies or is in your hand, without squeezed sucker */
const dvArrowCv=f=>dvCv('arr'+f,24,9,P0=>{const P=(x,y,w,h,c)=>P0(24-x-w,y,w,h,c);P(4,4,15,1,'#dfa868');P(1,2,4,2,'#8fd17c');P(1,5,4,2,'#5c9a3c');P(3,4,3,1,'#8fd17c');if(f){P(17,3,2,3,'#d9483b');P(19,1,3,7,'#e8506c');P(21,1,1,7,'#f4a7b9');}else{P(18,3,2,3,'#d9483b');P(20,1,3,7,'#e8506c');}});
const dvDartCv=()=>dvCv('dart',5,12,P=>{P(1,1,3,3,'#e8506c');P(1,1,3,1,'#f4a7b9');P(2,4,1,4,'#dfa868');P(1,8,3,3,'#8fd17c');P(3,8,1,3,'#5c9a3c');});   /* the same, standing, for the row at the top */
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
const dvBalCv=()=>dvCv('bal',17,30,P=>{dvO(P,8,9,7,8,'#e8506c');P(4,5,2,3,'#f4a7b9');P(7,18,3,2,'#e8506c');});
const dvBagCv=()=>dvCv('bag',21,21,P=>{dvO(P,10,10,9,9,'#fffdf7');for(const a of [6,12]){P(a+1,7,1,7,'#dfa868');P(a,5,3,3,'#e8506c');P(a,12,3,3,'#8fd17c');}});
const dvHeapCv=()=>dvCv('heap',33,18,P=>{P(8,4,14,2,'#ffffff');P(5,6,21,3,'#ffffff');P(2,9,28,4,'#ffffff');P(1,13,30,3,'#eef3f2');P(3,16,26,1,'#cfd6da');P(20,6,6,3,'#eef3f2');P(24,9,6,4,'#eef3f2');P(18,13,12,3,'#cfd6da');});
const dvStarCv=()=>dvCv('star',11,11,P=>{P(5,1,1,9,'#ffd23f');P(4,3,3,5,'#ffd23f');P(1,4,9,2,'#ffd23f');P(2,6,7,1,'#ffd23f');P(3,7,2,2,'#f2a03a');P(6,7,2,2,'#f2a03a');P(4,4,2,2,'#f6ead2');});
/* the marks: a paper card with a small number */
const DV_DIG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
const dvCardCv=n=>dvCv('card'+n,17,15,P=>{P(1,1,15,13,'#fffdf7');const B=(d,a)=>[...DV_DIG[d]].forEach((v,i)=>v==='1'&&P(a+i%3*2,2+Math.floor(i/3)*2,2,2,n>8?'#e8506c':'#2a2430'));if(n>9){[...DV_DIG[1]].forEach((v,i)=>v==='1'&&P(2+i%3*2,2+Math.floor(i/3)*2,2,2,'#e8506c'));B(0,9);}else B(n,6);});
/* styles whose pool has no duck of its own get the same little one */
const dvBare=()=>['gsneon','gsgoth','gszh','gssafari','gswinter'].includes(gsty().id)||['savanna','neon'].includes(gsty().deck);
const dvIdleAt=()=>poolIce()&&!dvBare()&&pdk?[Math.round(pdk.x)+3,POOL.y1-12]:[POOL.x0+18,POOL.y1-10];
function dvIdleDuck(t){if(!dvBare())return;const x=POOL.x0+14,y=POOL.y1-10-(poolIce()||Math.sin(t*2)>0?0:1);
  R(x,y,6,3,'#ffd23f');R(x+5,y-2,3,3,'#ffd23f');R(x+8,y-1,2,1,'#f2a03a');R(x+6,y-2,1,1,'#2a2430');}

/* ---------- in the garden: the duck opens the window ---------- */
/* the duck and the bubble above it, with room for a finger */
const dvNear=(lx,ly)=>{const [x,y]=dvIdleAt();return Math.abs(lx-x-1)<14&&ly>y-17&&ly<y+9;};
/* from anywhere in the garden, whatever you are doing (Sisi, 26 Dec 2026): not in mid-air, on someone's back or while you arrange things */
const dvCan=()=>!(av.jump||av.hop||knock||fling||slide||passOf||arr||climb);
/* a friend in this garden who plays and has nobody yet */
const dvHost=()=>livePeers().find(p=>p.scene==='garden'&&p.dv&&!p.dv[7]);
function dvTap(lx,ly){if(moving||!dvNear(lx,ly)||!dvCan()||peerAt(lx,ly))return false;dvOpen();return true;}   /* gardenDown: true = the tap was for the game */
function dvItems(t){if(!dvOn()&&dvCan()&&!moving){const [x,y]=dvIdleAt();if(Math.hypot(av.x-x,av.y-y)<(dvHost()?170:62))ACTB.push([x+3,y-3,'dive',t]);}return [];}

/* ---------- the window ---------- */
const dvM=document.getElementById('dvM'),dvCan0=document.getElementById('dvCv'),dvG=dvCan0.getContext('2d'),dvTitle=document.getElementById('dvT'),dvEndEl=document.getElementById('dvEnd'),dvPts=document.getElementById('dvPts'),dvAgain=document.getElementById('dvAgain'),dvSeeds=document.getElementById('dvBar');
function dvOpen(){const h=dvHost();if(riding)dismount();if(gun)gunPut();av.target=null;fish=null;for(const k in keys)keys[k]=false;
  dvLv=0;dvMood=skyState().night>.5?3:0;dvLeap=0;dvBits=[];dvM.classList.add('show');dvFit();dvSnd('quack',.5);buzz('tap');
  if(h){dv=null;dvFly=[];dvJ={peer:h.id,id:h.dv[0],k:0,h:0,wait:0,at:performance.now()};dvFollow(livePeers());}else dvStart();}
function dvClose(){dv=null;dvJ=null;dvFly=[];dvBits=[];lastPres='';dvM.classList.remove('show');}
const dvNew=(own,id,lv)=>({own,id,lv,H:DV_H,plan:dvPlan(id,lv),ph:'grow',t:0,n:DV_SEEDS,st:[],dh:0,hop:null,tn:0,mate:null,win:-1,idle:0,pay:0,pw:0,fl:0,sp:0,more:false,gold:0,used:{}});
/* what hangs on this tower, the same on both screens: bal = balloon, bag = two arrows, foam = nothing sticks there */
function dvPlan(id,lv){const r=rng([...id].reduce((a,c)=>(a*31+c.charCodeAt(0))%99991,7+lv)),H=DV_H,o={bal:[],bag:[],foam:[]};
  o.bal.push(Math.round(H*.24+r()*H*.13));
  if(lv)o.bag.push(Math.round(H*.62+r()*12));
  const free=h=>h>34&&h<H-22&&o.bal.concat(o.bag).every(v=>Math.abs(v-h)>17)&&o.foam.every(v=>Math.abs(v-h)>38);
  for(let i=0,n=Math.min(4,lv);i<60&&o.foam.length<n;i++){const h=Math.round(30+r()*(H-50));if(free(h))o.foam.push(h);}
  return o;}
const DV_FOAM=6,dvFoamAt=h=>dv.plan.foam.some(f=>Math.abs(f-h)<=DV_FOAM);
function dvStart(){dv=dvNew(true,Math.random().toString(36).slice(2,8),dvLv);dvFresh();dvSnd('hop',.4);dvHud();}
function dvFresh(){dvFly=[];dvBn={t:0,pk:46,h:0};dvWave=9;dvCam=dvV.H*.5-(dvV.base-dv.H);lastPres='';}
function dvFit(){const dpr=devicePixelRatio||1,w=dvM.clientWidth,h=dvM.clientHeight;if(w<80)return;
  const k=Math.max(1,Math.floor(Math.min(w*dpr/97,h*dpr/190)+.001)),W=Math.ceil(w*dpr/k),H=Math.ceil(h*dpr/k),sat=Math.ceil(SAT*dpr/k),sab=Math.ceil(SAB*dpr/k);
  if(dvCan0.width!==W||dvCan0.height!==H){dvCan0.width=W;dvCan0.height=H;}dvCan0.style.width=W*k/dpr+'px';dvCan0.style.height=H*k/dpr+'px';dvG.imageSmoothingEnabled=false;
  const base=H-sab-64,cx=Math.floor(W/2),gx=W<120?0:cx-54,hw=Math.min(cx-2,100);
  dvV={W,H,k:k/dpr,sat,cx,gx,base,x0:cx-hw,x1:cx+hw,y0:base+17,y1:H-sab,key:W+'x'+H};dvArt={};dvSeeds.style.width=DV_BW*dvV.k+'px';dvSeeds.style.height=13*dvV.k+'px';dvSeeds.style.top=(sat+3)*dvV.k+'px';}
addEventListener('resize',()=>{if(dvOn())dvFit();});
/* the arrows you still have in a row at the top left, and what stands there after a round */
let dvHudK='';const DV_BW=76;
function dvHud(){if(!dv)return;const end=dv.ph==='end'&&dv.t>(dv.win<0?1:2.4),key=[dv.n,dv.ph==='grow',end,dv.pay,dv.own,dv.win,dv.lv].join();if(key===dvHudK)return;dvHudK=key;
  const x=dvSeeds.getContext('2d');dvSeeds.width=DV_BW;dvSeeds.height=13;for(let i=0;i<dv.n;i++)x.drawImage(dvDartCv(),2+i*6,0);
  dvSeeds.setAttribute('aria-label',dv.n+(dv.n===1?' arrow left':' arrows left'));
  dvTitle.hidden=dv.ph!=='grow';dvTitle.textContent=dv.lv?'Tower '+(dv.lv+1):'Duck Dive';dvEndEl.hidden=!end;dvPts.hidden=!dv.pay;dvPts.textContent='+'+dv.pay;dvAgain.textContent=dv.win<0?'Again':'Next';dvAgain.hidden=!dv.own;}
dvAgain.onclick=()=>{if(!dv||!dv.own||dv.ph!=='end')return;dvSnd('tick',.3);dvStart();};
document.getElementById('dvX').onclick=()=>dvClose();

/* ---------- playing ---------- */
/* a bounce: thrown up and pulled down like a real one, each a little higher than the duck can climb from where it is */
const dvPeak=()=>clamp(dv.dh+52,60,dv.H-4)-14;
function dvBounce(dt){if(dv.ph!=='up'){dvBn={t:0,pk:dvPeak(),h:0};return;}
  const T=2*Math.sqrt(2*dvBn.pk/(300+dv.lv*24));dvBn.t+=dt;if(dvBn.t>=T){dvBn={t:Math.min(.1,dvBn.t-T),pk:dvPeak(),h:0};dvSnd('hop',.18);buzz('tap');return;}
  const q=2*dvBn.t/T-1;dvBn.h=dvBn.pk*(1-q*q);}
const dvMark=()=>Math.round(14+dvBn.h);   /* the height of your hand: there the arrow sticks */
const dvBend=()=>dv.t<.2?0:(1-Math.cos((dv.t-.2)/1.15*Math.PI*2))/2;   /* the springboard under the duck, 1 = bent as far as it goes */
const dvMyTurn=()=>!!dv&&(dv.own?!dv.mate||dv.tn===0:dv.tn===1&&!!dv.mate);
function dvTell(h){dvJ.k++;dvJ.h=h;dvJ.wait=performance.now();lastPres='';}
function dvAct(){   /* a tap or space: throw, off the springboard, a somersault */
  if(!dv)return;if(dv.ph==='end'&&!dvEndEl.hidden&&dv.own&&dv.t>3)return;
  if(dv.ph==='fall'){dvSpin();if(dvJ)dvTell(-2);return;}   /* in the air both of you may */
  if(!dvMyTurn()||dvJ&&dvJ.wait)return;
  if(dv.ph==='up'&&dv.n>0&&!dvFly.some(f=>f.me&&!f.off)){const h=dvMark();dvSnd('hop',.3);buzz('tap');
    if(dv.own)dvThrow(h,true);else{dvTell(h);dvFly.push({h,t:0,me:true});}}
  else if(dv.ph==='top'&&dv.t>.3){buzz('tap');if(dv.own)dvJump(dvBend());else dvTell(-1);}}
function dvThrow(h,me){dv.n--;dv.idle=0;if(dv.mate){dv.tn=1-dv.tn;dvBn.t=9;}dvFly.push({h,t:0,me});lastPres='';dvHud();}
const dvFallT=()=>1.5+dv.lv*.07+dv.pw*.22;
function dvJump(b){dv.pw=b>.8?2:b>.4?1:0;dv.ph='fall';dv.t=0;dv.idle=0;dv.fl=0;dv.sp=0;dv.more=false;dvLeapGo();lastPres='';}
function dvLeapGo(){dvSnd('whee',.4);if(dv.pw===2){dvStars(dvPos(dv.H),6);dvSnd('pluck',.6);}}
function dvSpin(){if(!dv.sp){dv.sp=.001;dvSnd('hop',.35);buzz('tap');}else if(dv.sp>.55)dv.more=true;}   /* a tap a little early counts for the next one */
const dvGrab=(b,h)=>h>=b-4&&h<=b+22;   /* a duck that stands beside a balloon takes hold of it */
/* where the duck hops to next: the highest arrow in reach, or the platform */
function dvNext(d){if(d.H-d.dh<=DV_REACH)return d.H;let b=0;for(const h of d.st)if(h>d.dh+2&&h<=d.dh+DV_REACH&&h>b)b=h;return b;}
const dvPos=h=>h>=dv.H?[dvTx()+20,dvV.base-dv.H-4,1]:[dvTx()+12,dvV.base-h,1];   /* where the duck stands at height h, without the view */
function dvPay(){const pts=4+Math.min(8,dv.n)+(dv.win===1?4:0);   /* arrows left count; three paid dives a day, like Serve */
  const k='garden-dive-'+(myId||'me');let o=null;try{o=JSON.parse(localStorage.getItem(k));}catch(e){}const n=o&&o.d===srvToday()?o.n|0:0;
  if(n<DV_DAY){try{localStorage.setItem(k,JSON.stringify({d:srvToday(),n:n+1}));}catch(e){}earnCoins(pts);dv.pay=pts;}}
/* bits fly in the tower's world: y is a height over the ground picture, the view is added when they are drawn */
const dvPuff=(n,x,y,C,v,up)=>{for(let i=0;i<n;i++)dvBits.push({x:x+Math.random()*16-8,y,vx:(Math.random()-.5)*v,vy:-up*(.4+Math.random()*.6),t:.5+Math.random()*.4,c:C[i%C.length]});};
const dvStars=([x,y],n)=>{for(let i=0;i<n;i++){const a=i/n*Math.PI*2;dvBits.push({x:x+Math.cos(a)*8,y:y-10+Math.sin(a)*8,vx:Math.cos(a)*46,vy:Math.sin(a)*46-30,t:.55,star:i%2===0,c:'#ffd23f'});}};
/* the three marks: somersaults, the jump off the board, and above all how it comes down */
const dvMarks=()=>{const s=(dv.win===1?5:2)+dv.fl*(dv.win===1?1:.6)+dv.pw*.7;return [0,1,2].map(i=>clamp(Math.round(s+[-.4,.3,.1][i]),1,10));};
function dvLand(){const x=dvLx(),y=dvRingY(),ice=poolIce(),good=dv.own||dv.win<0?(!dv.sp||dv.sp>.7?1:0):dv.win;if(dv.sp>.7)dv.fl++;
  dv.win=good;dv.ph='end';dv.t=0;dv.sp=0;lastPres='';dvWave=0;dvShake=good?.12:.3;dv.said=0;
  dvPuff(good?36:60,x,y,ice?['#ffffff','#eef3f2']:['#ffffff','#9fc4ef','#7fb2e8'],ice?70:good?80:150,ice?60:good?150:120);dvSnd(ice?'drop':'splash');
  dvLv=Math.min(DV_LV-1,dv.lv+1);dvLeap++;buzz('double');dvPay();}
/* the picture flies along: at first from the springboard down to you, then with every bounce, with the duck on the board and down into the pool */
function dvView(dt){const V=dvV,at=y=>Math.max(0,V.H*.55-y),c=dv.ph==='up'?at(V.base-4-dvBn.h):dv.ph==='top'?at(V.base-dv.H-8):dv.ph==='fall'?at(dvFallY()-6):0;
  if(dv.ph==='grow'){const y=V.H*.5-(V.base-dv.H);dvCam=y*(1-ease01((dv.t-.5)/1.2));return;}
  dvCam+=(c-dvCam)*(1-Math.exp(-dt*(dv.ph==='up'?20:dv.ph==='fall'?14:4)));}
function dvTick(dt){if(!dvOn())return;
  if(scene!=='garden'){dvClose();return;}
  const L=livePeers();if(dvJ)dvFollow(L);if(!dv){if(!dvOn())return;dvDraw(0);return;}
  dv.t+=dt;dvBounce(dt);dvView(dt);dvWave+=dt;dvShake=Math.max(0,dvShake-dt);
  dvBits=dvBits.filter(b=>{b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(!b.pap)b.vy+=220*dt;return b.t>0;});
  dvFly=dvFly.filter(f=>{if(f.off){f.t+=dt;f.vy+=300*dt;f.y+=f.vy*dt;f.x+=30*dt;return f.t<1.2;}f.t+=dt/.15;if(f.t<1)return true;return dvStick(f);});
  /* the duck on its way */
  if(dv.hop){dv.hop.t+=dt/(dv.hop.fly?.9:dv.hop.down?.7:.32);if(dv.hop.t>=1){dv.hop=null;if(dv.dh>=dv.H&&dv.ph==='up'){dv.ph='top';dv.t=0;dvSnd('quack',.6);dvStars(dvPos(dv.H),8);}}}
  else if(dv.own&&dv.ph==='up'){const b=dv.plan.bal.find(h=>!dv.used[h]&&dvGrab(h,dv.dh));
    if(b){dv.used[b]=1;dvHop(Math.min(dv.H,dv.dh+DV_BAL));}else{const n=dvNext(dv);if(n>dv.dh)dvHop(n);}}
  if(dv.ph==='grow'&&dv.t>1.9){dv.ph='up';dv.t=0;}
  if(dv.ph==='fall'){if(dv.sp){dv.sp+=dt/DV_SPIN;if(dv.sp>=1){dv.fl++;dv.sp=dv.more?.001:0;dv.more=false;dvSnd('tick',.3);}}if(dv.t>=dvFallT())dvLand();}
  if(dv.ph==='end'&&dv.win>=0){const m=dvMarks(),n=Math.min(3,Math.floor((dv.t-.7)/.42)+1);   /* one card after the other */
    if(n>dv.said){dv.said=n;try{Sfx.harvest(Math.round(m[n-1]*.6));}catch(e){}if(n===3&&m[0]+m[1]+m[2]>=24){dvSnd('yay',.8);for(let i=0;i<20;i++)dvBits.push({x:Math.random()*dvV.W,y:dvV.sat-Math.random()*70,vx:Math.random()*16-8,vy:46+Math.random()*34,t:3.4,pap:1,c:['#e8506c','#ffd23f','#7fb2e8','#8fd17c','#c9a6e8'][i%5]});}}}
  if(dv.own)dvOwnTick(dt,L);
  dvHud();dvDraw(performance.now()/1000);}
const ease01=k=>{k=clamp(k,0,1);return k*k*(3-2*k);};
/* an arrow arrives: it sticks, slips off the foam, or takes what hangs there */
function dvStick(f){const y=dvV.base-f.h,x=dvTx();
  if(dvFoamAt(f.h)){Object.assign(f,{off:true,t:0,x,y:y-4,vy:-50});dvPuff(7,x+4,y,['#ffffff','#9fc4ef'],50,40);dvSnd('bub');if(dv.own)dv.gold=0;return true;}
  dvPuff(4,x+3,y,['#fffdf7','#f4a7b9'],50,30);
  if(!dv.own){dvSnd('pluck');return false;}
  let h=f.h;while(dv.st.includes(h))h++;dv.st.push(h);lastPres='';
  const g=dv.plan.bag.find(v=>!dv.used[v]&&Math.abs(v-h)<=9);if(g){dv.used[g]=1;dv.n=Math.min(DV_SEEDS,dv.n+2);dvStars([x+12,dvV.base-g+8],6);dvSnd('coin');}
  const d=h-dv.dh;
  if(!dv.hop&&d>=DV_GOLD&&d<=DV_REACH){dv.gold++;dvStars([x+8,y+10],5);try{Sfx.harvest(Math.min(6,dv.gold));}catch(e){}buzz('double');if(dv.gold%3===0&&dv.n<DV_SEEDS){dv.n++;dvSnd('coin',.5);}}   /* perfect */
  else{dvSnd('pluck');if(!dv.hop)dv.gold=0;}
  return false;}
function dvHop(h){const fly=h-dv.dh>DV_REACH;dv.hop={from:dv.dh,t:0,fly,down:h<dv.dh};dv.dh=h;dvSnd(fly?'whee':'hop',.45);lastPres='';}
function dvOwnTick(dt,L){
  /* the friend who throws with me */
  const m=L.find(p=>p.scene==='garden'&&p.dj&&p.dj[0]===dv.id&&(!dv.mate||p.id===dv.mate));
  if(m&&!dv.mate){dv.mate=m.id;dv.mk=m.dj[1];lastPres='';}else if(!m&&dv.mate){dv.mate=null;dv.tn=0;lastPres='';}
  if(m&&m.dj[1]!==dv.mk){dv.mk=m.dj[1];const h=m.dj[2];if(dv.ph==='fall'){if(h===-2)dvSpin();}
    else if(dv.tn===1){if(dv.ph==='up'&&dv.n>0&&h>=0)dvThrow(clamp(h,8,dv.H-6),false);else if(dv.ph==='top')dvJump(dvBend());}}
  dv.idle+=dt;if(dv.mate&&dv.idle>8&&(dv.ph==='up'||dv.ph==='top')){dv.tn=1-dv.tn;dvBn.t=9;dv.idle=0;lastPres='';}   /* somebody dreams: the other one goes on */
  if(dv.ph==='up'&&!dv.n&&!dvFly.length&&!dv.hop&&dvNext(dv)<=dv.dh){dv.ph='end';dv.t=0;dvLv=0;if(dv.dh)dvHop(0);dvSnd('quack',.4);}}

/* ---------- a friend's round ---------- */
const dvSend=()=>dv&&dv.own&&scene==='garden'?[dv.id,DV_PH.indexOf(dv.ph),dv.n,dv.dh,dv.tn,dv.pw+dv.fl*3,dv.win,dv.mate?String(dv.mate):'',dv.lv].concat(dv.st):undefined;
const dvSendJ=()=>dvJ&&scene==='garden'?[dvJ.id,dvJ.k,dvJ.h]:undefined;
/* what another player sends is checked before it is used (livePeers) */
function dvRead(o,q){const I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,id=v=>typeof v==='string'&&/^[a-z0-9]{1,8}$/.test(v),g0=q.s==='g',a=q.dv,j=q.dj;
  o.dv=g0&&Array.isArray(a)&&a.length>=9&&a.length<=39&&id(a[0])&&I(a[1],0,4)&&I(a[2],0,DV_SEEDS)&&I(a[3],0,300)&&I(a[4],0,1)&&I(a[5],0,60)&&I(a[6],-1,1)&&typeof a[7]==='string'&&a[7].length<=80&&I(a[8],0,DV_LV-1)&&a[3]<=DV_H&&a.slice(9).every(v=>I(v,1,330))?a:null;
  o.dj=g0&&Array.isArray(j)&&j.length===3&&id(j[0])&&I(j[1],0,9999)&&I(j[2],-2,300)?j:null;}
function dvFollow(L){const p=L.find(q=>q.id===dvJ.peer&&q.scene==='garden'),a=p&&p.dv;
  if(!a||a[7]&&a[7]!==String(myPeer())){dvClose();return;}   /* the friend stopped, or somebody else was quicker */
  const ph=DV_PH[a[1]];
  if(!dv||dv.id!==a[0]){const s=dvNew(false,a[0],a[8]);s.ph=ph==='end'||ph==='fall'?'end':a[1]?'up':'grow';s.dh=a[3];s.win=ph==='fall'?-1:a[6];s.said=3;dv=s;dvFresh();dvJ.id=a[0];dvJ.wait=0;}
  dv.n=a[2];if(dv.tn!==a[4]){dv.tn=a[4];dvBn.t=9;}dv.st=a.slice(9);dv.mate=a[7]?p.id:null;
  dv.plan.bag.forEach(v=>{if(dv.st.some(h=>Math.abs(h-v)<=9))dv.used[v]=1;});dv.plan.bal.forEach(v=>{if(a[3]-dv.dh>DV_REACH&&dvGrab(v,dv.dh))dv.used[v]=1;});
  if(dvJ.wait&&(dv.tn===0||ph==='fall'||performance.now()-dvJ.wait>2500))dvJ.wait=0;
  if(a[3]!==dv.dh&&!dv.hop&&dv.ph!=='fall'&&ph!=='fall')dvHop(a[3]);
  if(ph==='fall'&&dv.ph!=='fall'&&dv.ph!=='end'){dv.ph='fall';dv.t=0;dv.win=-1;dv.pw=a[5]%3;dv.fl=0;dv.hop=null;dv.dh=dv.H;dvLeapGo();}
  else if(ph==='fall'&&dv.ph==='fall'&&Math.floor(a[5]/3)>dv.fl&&!dv.sp)dv.fl=Math.floor(a[5]/3);
  else if(ph==='end'){if(a[6]<0&&dv.ph!=='end'){dv.ph='end';dv.t=0;dvLv=0;}else if(a[6]>=0){dv.win=a[6];dv.pw=a[5]%3;if(dv.ph==='end')dv.fl=Math.floor(a[5]/3);}}
  else if(ph==='up'&&dv.ph==='grow'&&dv.t>1.1){dv.ph='up';dv.t=0;}
  else if(ph==='top'&&dv.ph==='up'&&!dv.hop&&dv.dh>=dv.H){dv.ph='top';dv.t=0;}}

/* ---------- drawing ---------- */
let dvArt={};
function dvEll(x,cx,cy,rx,ry,c){x.fillStyle=c;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));x.fillRect(Math.round(cx)-w,Math.round(cy)+dy,2*w+1,1);}}
/* The place behind the tower, painted once per time of day and window, in layers that pass at different speeds while you fly:
   a tall sky, mountains, a thick wood with palms, the lawn with the changing hut, and the pool with its stone rim. */
const DV_LAND=[   /* sky from high up to the horizon; mountains light, shade, top; leaves dark to light; lawn; stone; hut */
  {sky:['#4b9bd6','#7fb2e8','#9fc4ef','#9fc4ef'],mt:['#8fa0d6','#7a90c2','#ffffff'],lf:['#1f5a2e','#2f7a3a','#4f9e43','#8fd17c'],gr:['#8fd17c','#7dc46c','#5c9a3c'],st:['#f6ead2','#dab78c'],cl:['#ffffff','#cfd6da']},
  {sky:['#7fb2e8','#9fc4ef','#f6ead2','#f2d16b'],mt:['#eba3bb','#c9a6e8','#fffdf7'],lf:['#2f7a3a','#4a7a32','#6f9f4a','#b8e0a8'],gr:['#b8e0a8','#84bc52','#6f9f4a'],st:['#f6ead2','#dab78c'],cl:['#fffdf7','#f7d3b5']},
  {sky:['#7a90c2','#c9a6e8','#f4a7b9','#f7d3b5'],mt:['#b97a8c','#7a90c2','#f7d3b5'],lf:['#10241a','#1f5a2e','#3c8a3a','#6f9474'],gr:['#6f9f4a','#5c9a3c','#3c8a3a'],st:['#f7d3b5','#dfa868'],cl:['#fde4d0','#eba3bb']},
  {sky:['#17132e','#221a42','#1f3fa8','#7a90c2'],mt:['#1f3fa8','#221a42','#8fa0d6'],lf:['#17132e','#10241a','#1f5a2e','#2f7a3a'],gr:['#2f7a3a','#1f5a2e','#10241a'],st:['#8fa0d6','#7a90c2'],cl:['#8fa0d6','#7a90c2']}];
const dvPalmCv=()=>dvCv('palm',52,94,P=>{const h=78;
  for(let i=0;i<h;i++)P(12+Math.round(9*(i/h)*(i/h)),93-i,5,1,i%7?'#caa476':'#8a5a36');
  for(const [a,b,g] of [[-20,8,1],[20,8,1],[-21,-3,0],[21,-3,0],[-12,-11,0],[12,-11,0],[0,14,1]])for(let i=0;i<=26;i++){const t=i/26,x=Math.round(23+a*t),w=Math.max(1,Math.round((1-Math.abs(t-.4)*1.5)*3.2)+1),y=Math.round(16+b*t-Math.sin(t*Math.PI)*8+t*t*6)-(w>>1);P(x,y,2,w,g?'#3c8a3a':'#5f9a50');if(!g)P(x,y,2,1,'#8fd17c');}
  dvO(P,20,20,2,2,'#8a5a36');dvO(P,26,21,2,2,'#8a5a36');});
/* a round bush: dark rim, body, light side, a few leaves */
function dvBush(x,a,b,r,C){beeDisc(x,a,b,r+1,C[0]);beeDisc(x,a,b,r,C[1]);beeDisc(x,a-1,b-2,r-2,C[2]);for(const [p,q,w] of [[-.5,-.55,4],[.05,-.7,3],[-.1,-.2,4],[.45,-.3,3],[-.65,.05,3]]){beeR(x,a+p*r,b+q*r,w,1,C[3]);beeR(x,a+p*r+1,b+q*r+1,w-1,1,C[3]);}}
function dvMount(x,a,b,h,C){for(let y=0;y<h;y++){const w=y*.82,j=Math.round(Math.sin(y*.9)*1.2),l=Math.round(a-w)+j,r=Math.round(a+w)+j,m=Math.round(a+Math.sin(y*.5)*2+y*.12),Y=b-h+y,top=y<h*.3+Math.round(Math.sin(y*2.1));
  beeR(x,l,Y,m-l,1,top?C[2]:C[0]);beeR(x,m,Y,r-m,1,C[1]);beeR(x,l-1,Y,1,1,'#7a90c2');beeR(x,r,Y,1,1,'#7a90c2');}}
/* the changing hut: planks, a little tilted roof, a curtain */
const dvHutCv=()=>dvCv('hut',34,36,P=>{P(4,11,26,23,'#cf7652');for(let i=4;i<30;i+=5){P(i,11,1,23,'#8a5a36');P(i+1,11,1,23,'#dfa868');}
  P(11,16,12,18,'#5a3420');for(let i=0;i<4;i++){P(12+i*3,17,2,14,'#ffffff');P(13+i*3,17,1,14,'#7fb2e8');}P(11,16,12,1,'#ffd23f');
  P(1,6,32,5,'#e8506c');P(3,3,28,3,'#e8506c');P(3,3,28,1,'#f4a7b9');for(let i=3;i<31;i+=8)P(i,3,4,8,'#fffdf7');P(1,10,32,1,'#d9483b');});
const dvBallCv=()=>dvCv('ball',13,13,P=>{dvO(P,6,6,5,5,'#fffdf7');dvO(P,3,6,2,3,'#e8506c');dvO(P,9,5,2,3,'#4b9bd6');P(5,1,3,2,'#ffd23f');P(4,10,5,1,'#cfd6da');});
function dvBack(m,ice){const key=m+(ice?'i':'');if(dvArt[key])return dvArt[key];
  const V=dvV,{W,H,cx,gx,base:b,x0,x1,y0}=V,N=m===3,L=DV_LAND[m],up=Math.ceil(dv.H*.32),mk=h=>{const c=beeCv(W,h),x=c.getContext('2d');return [c,x];};
  /* the sky, taller than the window: steps of colour melting into each other */
  const [sky,s]=mk(H+up),end=b-60+up,B=[...Array(4)].map((_,i)=>end*[.0,.42,.72,1][i]);
  for(let y=0;y<H+up;y+=1){let i=0;while(i<2&&y>B[i+1])i++;const f=clamp((y-B[i])/(B[i+1]-B[i]),0,1),g=clamp((f-.8)/.2,0,1)*16;beeR(s,0,y,W,1,L.sky[i]);if(g>0)for(let a=0;a<W;a++)if(BEE_BAY[(y%4)*4+a%4]<g)s.fillStyle=L.sky[i+1],s.fillRect(a,y,1,1);}
  if(N)for(let i=0;i<W*H/420;i++)beeR(s,(i*61+17)%W,(i*37+5)%(end*.7),1,1,i%3?'#8fa0d6':'#fffdf7');
  const sx=gx+(W<120?48:96),sy=up+V.sat+50;beeDisc(s,sx,sy,10,N||m===2?'#f6ead2':'#ffd23f');if(N)beeDisc(s,sx+5,sy-4,8,L.sky[1]);
  /* the mountains */
  const [mt,q]=mk(H);for(let a=gx-180;a<W+60;a+=74){dvMount(q,a+38,b-34,40,L.mt);dvMount(q,a+76,b-34,54,L.mt);}
  for(let a=0;a<W;a++){const y=b-46+Math.round(5*Math.sin((a-gx)/11)+3*Math.sin((a-gx)/5.3));beeR(q,a,y,1,H,L.lf[2]);beeR(q,a,y,1,2,L.lf[3]);}   /* far hills at their feet */
  /* the wood: palms look out over round bushes */
  const [wood,w]=mk(H);for(const [a,y,f] of W<120?[[56,-106,1],[18,-90,0]]:[[-130,-96,0],[-84,-108,1],[56,-106,1],[18,-90,0],[116,-98,0],[160,-108,1]]){w.save();w.translate(gx+a+(f?52:0),b+y);w.scale(f?-1:1,1);w.drawImage(dvPalmCv(),0,0);w.restore();}
  for(let a=gx%19-19,n=0;a<W+16;a+=19,n++)dvBush(w,a,b-40-[2,7,0,5][n%4],12,L.lf);
  for(let a=gx%16-20,n=0;a<W+16;a+=16,n++)dvBush(w,a+6,b-28-[0,4,2][n%3],10,L.lf);beeR(w,0,b-26,W,H,L.lf[1]);
  /* the lawn, the hut, the stone round the pool */
  const [land,x]=mk(H),R=(p,r,a,h,k)=>beeR(x,p,r,a,h,k);
  for(let a=0;a<W;a++){const y=b-22+Math.round(2*Math.sin((a-gx)/13));R(a,y,1,H,L.gr[0]);R(a,y,1,1,L.gr[2]);}
  for(let i=0;i<W*.3;i++){const a=(i*47+9)%W,y=b-14+(i*31)%25;R(a,y,3,1,L.gr[1]);R(a+1,y-1,1,1,L.gr[1]);}
  const things=W<120?[[dvHutCv(),76,-46]]:[[dvHutCv(),112,-46],[dvBallCv(),100,-6],[dvBallCv(),-52,-9]];for(const [c,a,y] of things){R(gx+a+2,b+y+c.height-1,c.width-2,2,L.gr[2]);x.drawImage(c,gx+a,b+y);}
  const wa=ice?['#9fc4ef','#ffffff','#7fb2e8']:N?['#1f3fa8','#7a90c2','#221a42']:['#4b9bd6','#9fc4ef','#2f7590'],
    box=(d,r0,k,top)=>{for(let y=y0+d;y<(top||H);y++){const e=y-y0-d,r=e<r0?Math.round(r0-Math.sqrt(r0*r0-(r0-e)*(r0-e))):0;R(x0+d+r,y,x1-x0-2*(d+r),1,k);}};
  box(-6,15,'#2a2430');box(-5,14,L.st[0]);
  for(let a=(cx%13)-13;a<W;a+=13)if(a>x0+6&&a<x1-6){R(a,y0-5,1,6,L.st[1]);}
  for(let y=y0+12;y<H;y+=11){R(x0-5,y,6,1,L.st[1]);R(x1-1,y,6,1,L.st[1]);}
  box(0,10,'#2a2430');box(1,9,wa[2]);box(1,9,wa[2],y0+6);for(let y=y0+6;y<H;y++)R(x0+1+(y<y0+10?10-y+y0:0)*.5,y,x1-x0-2-(y<y0+10?10-y+y0:0),1,wa[0]);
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
  const h=up?Math.round(dvBn.h):Math.round(Math.abs(Math.sin(t*4))*(joy?14:dv.ph==='top'||dv.ph==='fall'?3:6)),X=dvBx(),y=b-4-h+(h<4?2:0),has=up&&dv.n>0&&!dvFly.some(f=>!f.off)&&!(dvJ&&dvJ.wait);o.shadow=false;
  x.drawImage(dvTrampCv(h<4?1:0),X-26,b-13);
  if(!joy){o.side=true;o.dir=-1;o.hold=has;}drawAvatar(x,X,y,look,o);
  if(up&&h>30)for(const [i,l] of [[-9,7],[0,11],[9,7]])beeR(x,X+i,dvBn.t<Math.sqrt(2*dvBn.pk/(300+dv.lv*24))?y+5+(i?0:3):y-44-l,1,l,'#ffffff');
  if(has)x.drawImage(dvArrowCv(1),X-24,y-15);}   /* the next arrow in your hand */
/* what hangs on the tower */
function dvThings(t,b){const x=dvG,tx=dvTx();
  dv.plan.foam.forEach(h=>{for(const [r,c] of [[6,'#2a2430'],[5,'#ffffff']])for(const a of [-8,-2,3])dvEll(x,tx+a,b-h,r,r,c);});
  dv.plan.bag.forEach(h=>{if(!dv.used[h])x.drawImage(dvBagCv(),tx+2,b-h-10+Math.round(Math.sin(t*2.2)*1.4));});
  dv.plan.bal.forEach(h=>{if(dv.used[h])return;const s=Math.round(Math.sin(t*1.7+h)*1.5);for(let i=0;i<9;i++)beeR(x,tx+i,b-h+3-i,1,1,'#2a2430');x.drawImage(dvBalCv(),tx+1+s,b-h-26);});}
function dvDraw(t){const x=dvG,V=dvV,ice=poolIce(),A=dvBack(dvMoodNow(),ice);
  if(!dv)return;
  const cam=Math.round(dvCam),cy=cam+(dvShake?Math.round(Math.sin(t*70)*dvShake*9):0),b=V.base+cy;
  x.drawImage(A.sky,0,-A.up+Math.min(A.up,Math.round(cam*.32)));x.drawImage(A.mt,0,Math.round(cam*.5));
  for(let i=0;i<Math.ceil(V.W/50)+2;i++){const y=V.sat+34-i%3*62-i%2*17+Math.round(cam*.62);if(y<V.H)x.drawImage(A.cloud,Math.round((V.gx+48+i*67+t*(2+i%2))%(V.W+44))-40,y);}   /* you fly past them */
  x.drawImage(A.wood,0,Math.round(cam*.8));x.drawImage(A.land,0,cy);
  const tx=dvTx(),yb=b-dv.H,low=dv.ph==='top'&&!dv.hop?Math.round(dvBend()*7):dv.ph==='fall'&&dv.t<.3?Math.round(-4*Math.cos(dv.t*30)*(1-dv.t/.3)):0,hot=dv.ph==='top'&&dvBend()>.8;
  x.drawImage(dvTowerCv(dv.lv),tx-30,yb-DV_TOPH);
  dvBoard(x,tx,yb,low,hot);   /* it bends, and shines when a tap throws the duck highest */
  if(dv.ph==='up'&&!dv.hop&&dv.dh<dv.H-DV_REACH){const g=b-dv.dh-DV_REACH,z=DV_REACH-DV_GOLD;beeR(x,tx-9,g-1,10,DV_REACH-6,'#2a2430');beeR(x,tx-8,g,8,z,'#ffd23f');beeR(x,tx-8,g,8,2,'#f6ead2');beeR(x,tx-8,g+z+1,8,DV_GOLD-9,'#8fd17c');}   /* as far as the duck can hop, the best part golden */
  dvThings(t,b);dv.st.forEach(h=>x.drawImage(dvArrowCv(0),tx-1,b-h-4));
  dvJury(t,cy);if(dv.mate)dvPerson(false,t,cy);
  dvWater(A,t,false,cy);dvRingDraw(t,cy);dvWater(A,t,true,cy);dvPerson(true,t,cy);if(!(dv.ph==='end'&&dv.win>=0))dvDuck(t,cy,low);
  dvFly.forEach(f=>{const x0=dvBx()-24;if(f.off)x.drawImage(dvArrowCv(1),Math.round(f.x),Math.round(f.y+cy));else x.drawImage(dvArrowCv(1),Math.round(x0+(tx-1-x0)*f.t),b-f.h-4);});
  dvBits.forEach(q=>{const y=q.y+(q.pap?0:cy);if(q.star)x.drawImage(dvStarCv(),Math.round(q.x)-5,Math.round(y)-5);else if(q.pap)beeR(x,q.x+Math.sin(t*5+q.vx)*3,y,Math.sin(t*9+q.vx*3)>0?3:1,2,q.c);else beeR(x,q.x,y,q.t>.35?2:1,q.t>.35?2:1,q.c);});}
const dvMoodNow=()=>(dvMood+(dv&&dv.ph==='end'&&dv.win>=0?Math.max(0,dvLeap-1):dvLeap))%BEE_SKIES.length;   /* the next round starts at another time of day */
/* after the dive kitty, hen and bunny come in from the right and hold up their marks */
function dvJury(t,cy){if(dv.ph!=='end'||dv.win<0)return;const x=dvG,b=dvV.base+cy-9,m=dvMarks(),far=Math.round((dvV.W-dvV.gx-20)*(1-ease01(dv.t/.6)));
  ['kitty','hen','bunny'].forEach((id,i)=>{const c=petCv(id,0,(t+i*1.3)%4<.12),X=dvV.gx+[27,45,81][i]+far,up=dv.t>.7+i*.42,j=up||far?Math.round(Math.abs(Math.sin(t*8+i))*(far||m[i]>7?3:1)):0;
    x.drawImage(c,X,b-c.height-j);if(up){const k=clamp((dv.t-.7-i*.42)/.16,0,1);beeR(x,X+9,b-c.height-7-j,1,8,'#8a5a36');x.drawImage(dvCardCv(m[i]),X+1,Math.round(b-c.height-19-j+(1-k)*8));}});}
/* the ring in the water (or the heap of snow on the ice), and the duck once it is in */
function dvRingDraw(t,cy){const x=dvG,ice=poolIce(),end=dv.ph==='end'&&dv.win>=0,rx=dvLx()+(end&&!dv.win?-24:0),ry=dvRingY()+cy+(ice||Math.sin(t*2)>0?0:1);
  if(ice)x.drawImage(dvHeapCv(),rx-16,ry-9);
  else{dvEll(x,rx,ry,15,6,'#2a2430');dvEll(x,rx,ry,14,5,'#e8506c');for(const [a,c,w] of [[-14,-2,5],[10,-2,5],[-3,-5,6],[-3,3,6]])beeR(x,rx+a,ry+c,w,2,'#fffdf7');dvEll(x,rx,ry,8,2,'#2a2430');dvEll(x,rx,ry,7,1,dvMoodNow()===3?'#1f3fa8':'#4b9bd6');}
  if(!end)return;
  const swim=(a,y,bot,s,fly)=>{x.save();x.beginPath();x.rect(a-14,y-44,30,bot);x.clip();dvDuckPut(a,y,fly,s);x.restore();};
  if(dv.win===1){const y=ry+3+(Math.sin(t*4)>0?0:1);swim(rx,ice?ry-1:y,ice?44:39,1,dv.t<1);if(!ice){beeR(x,rx-9,ry+2,19,2,'#e8506c');beeR(x,rx-3,ry+2,6,2,'#fffdf7');}return;}
  const a=dvLx()+3;   /* beside it: up it comes, a little dizzy */
  if(dv.t<.35)return;if(ice)dvDuckPut(a,ry+5,false,-1);else{swim(a,ry+5,39,-1);beeR(x,a-9,ry,18,1,'#9fc4ef');}
  for(let i=0;i<3;i++){const q=t*4+i*2.1;beeR(x,a-3+Math.cos(q)*9,ry-20+Math.sin(q)*3,2,2,'#ffd23f');}}
const dvFallY=()=>{const T=dvFallT(),k=clamp(dv.t/T,0,1),y0=dvPos(dv.H)[1],y1=dvRingY(),A=90+dv.pw*40;return y0+(y1-y0)*k*k*(1.5-.5*k)-A*(k-k*k)*(1-k*.6);};
function dvDuck(t,cy,low){const x=dvG;
  if(dv.ph==='fall'){const k=clamp(dv.t/dvFallT(),0,1),x0=dvPos(dv.H)[0],X=x0+(dvLx()-x0)*k,y=dvFallY()+cy;
    if(dv.sp)x.drawImage(dvRollCv(Math.floor(dv.sp*4)%4,poolIce()?1:0),Math.round(X)-12,Math.round(y)-23);else dvDuckPut(X,y,true,1);
    for(let i=0;i<3&&k>.5;i++)beeR(x,X-7+i*7,y-30-i%2*5,1,7,'#ffffff');return;}
  const [x1,y1,s1]=dvPos(dv.dh),air=dv.dh>0&&dv.dh<dv.H&&!dv.st.includes(dv.dh),bal=(a,y)=>{x.drawImage(dvBalCv(),Math.round(a)-8,Math.round(y)-51);beeR(x,a,y-31,1,8,'#2a2430');};
  if(dv.hop){const [x0,y0]=dvPos(dv.hop.from),k=clamp(dv.hop.t,0,1),e=dv.hop.fly?ease01(k):k,X=x0+(x1-x0)*e+(dv.hop.down?-Math.sin(Math.PI*k)*16:0),Y=y0+(y1-y0)*e-(dv.hop.fly||dv.hop.down?0:Math.sin(Math.PI*k)*(dv.dh>=dv.H?18:11));if(dv.hop.fly&&!dv.hop.down)bal(X,Y+cy);
    if(dv.gold&&!dv.hop.fly&&!dv.hop.down&&dv.dh<dv.H)x.drawImage(dvRollCv(Math.floor(k*4)%4,poolIce()?1:0),Math.round(X)-12,Math.round(Y+cy)-23);else dvDuckPut(X,Y+cy,true,x1>=x0?1:-1);}
  else{if(air)bal(x1,y1+cy);dvDuckPut(x1,y1+cy+(dv.ph==='top'?Math.round(low*.7):dv.ph!=='end'&&Math.floor(t*3)%4===0?-1:0),air,s1);}}

/* taps and keys: anywhere on the picture */
dvM.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.target.closest('button'))return;e.preventDefault();dvAct();});
dvM.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(!dvOn())return;const k=e.key.toLowerCase();
  if(k===' '||k==='enter'||k==='e'){if(e.target.id==='dvX'&&k!=='e')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(!dvEndEl.hidden)dvAgain.onclick();else dvAct();}
  else if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();dvClose();}
  else if(/^arrow|^[wasd]$/.test(k)){e.preventDefault();e.stopImmediatePropagation();}},true);
/* tests: what is going on, and where the duck is on the screen */
window.__dive=()=>dvOn()&&dv?{own:dv.own,ph:dv.ph,n:dv.n,dh:dv.dh,H:dv.H,lv:dv.lv,st:dv.st.slice(),win:dv.win,tn:dv.tn,mate:!!dv.mate,mine:dvMyTurn(),mark:dvMark(),foam:dvFoamAt(dvMark()),bend:dvBend(),left:dvFallT()-dv.t,spin:!!dv.sp,fl:dv.fl,marks:dv.ph==='end'&&dv.win>=0?dvMarks():null,busy:!!(dvFly.some(f=>!f.off)||dv.hop),leaps:dvLeap,pay:dv.pay}:null;
window.__diveLv=n=>{dvLv=n;dvStart();};
window.__diveSpot=()=>{const [x,y]=dvIdleAt();return window.__garden(x,y-1);};
window.__diveMood=n=>{dvMood=n;dvLeap=0;};
