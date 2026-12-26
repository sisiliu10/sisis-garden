/* ================= Duck Dive: the little game behind the pool's duck (Sisi, 25 Dec 2026) =================
   Tap the duck in the garden pool and the game opens in its own window over the whole screen (Sisi: "als separate Mini Game
   Fenster", "mehr wie Panfu Spiel", "Sprungbrett statt Blume"; 26 Dec: "nicer aussieht und mehr Spaß macht").
   You bounce on a trampoline that stands on a cloud; a tap throws one of twelve sucker arrows, it sticks to the diving tower as
   high as your hand is right then. The arrows are the duck's ladder: it hops at most `DV_REACH` (yellow on the tower). In the
   bright part on top (`DV_GOLD`) the throw is perfect, three in a row bring an arrow back. Cloud and view climb along.
   On the tower hang a balloon (carries the duck up) and arrows in a bubble (+2), and from the second tower on foam, where
   nothing sticks (`dvPlan`). On the springboard a tap jumps, best when the board is bent (it shines); every tap in the air is a
   somersault, but it must be over before the water. Kitty, hen and bunny hold up their marks. Every tower is higher, faster and
   at another time of day; without arrows it starts at the first one again. The world behind comes from Bee Flight (`beeWorld`).
   With a friend: who opened the window runs the round (`dv.own`) and sends it in presence `dv`. A friend in the same garden
   sees the bubble over the duck; a tap opens the same round on their screen and you bounce and throw in turns, their throws
   come back in presence `dj`. Nothing is stored. */
const DV_SEEDS=12,DV_REACH=34,DV_GOLD=25,DV_AMP=68,DV_DAY=3,DV_PH=['grow','up','top','fall','end'],DV_HS=[150,185,215,245,275,300],DV_SPIN=.36,DV_BAL=48;
let dv=null,dvJ=null,dvLv=0,dvMood=0,dvFly=[],dvBits=[],dvMarkT=0,dvLeap=0;   /* dvJ: the round I help with {peer,id,k,h,wait} */
let dvCam=0,dvCld=6,dvShake=0,dvWave=9;   /* how far the view climbed, how high the cloud floats, the ripples since the splash */
let dvV={W:130,H:282,k:3,sat:0,cx:65,base:200,x0:6,x1:124,y0:206,y1:244,key:''};   /* the window: its size, the tower's foot, the pool */
const dvTx=()=>dvV.cx-3,dvLx=()=>dvV.cx+38,dvBx=()=>dvV.cx-45,dvRingY=()=>Math.round((dvV.y0+dvV.y1)/2)+5;
/* dvTx: the tower's left side; dvLx: where the duck comes down; dvBx: the trampoline */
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
/* the diving tower: a round column with curved bands, a colour per tower, little lit windows; platform and parasol on top */
const DV_TOPH=34,DV_COL=[['#b8e0a8','#8fd17c','#5c9a3c'],['#fde4d0','#f4a7b9','#e8506c'],['#9fc4ef','#7fb2e8','#4b9bd6'],['#f6ead2','#ffd23f','#f2a03a'],['#eef3f2','#c9a6e8','#7a90c2'],['#fde4d0','#f2a03a','#d9483b']];
const dvTowerCv=(lv,H)=>dvCv('tower'+lv,54,H+DV_TOPH+3,P=>{const y0=DV_TOPH,b=y0+H,C=DV_COL[lv%DV_COL.length],W=['#ffffff','#eef3f2','#cfd6da'];
  for(let i=0;i<20;i++){const bow=[3,2,1,1,0,0,0,0,0,0,0,0,0,0,0,0,1,1,2,3][i],q=i<4?0:i<14?1:2;
    for(let y=y0+4;y<b;y++)P(17+i,y,1,1,(Math.floor((b-y+bow)/15)%2?C:W)[q]);}
  for(let y=b-38;y>y0+18;y-=60){P(24,y-4,9,10,'#8a5a36');P(25,y-5,7,1,'#8a5a36');P(25,y-3,7,8,'#7fb2e8');P(26,y-4,5,1,'#7fb2e8');P(25,y-3,3,3,'#eef3f2');P(28,y-4,1,9,'#8a5a36');P(25,y,7,1,'#8a5a36');P(23,y+5,11,2,'#dfa868');P(23,y+7,11,1,'#8a5a36');for(const [a,c] of [[24,'#e8506c'],[27,'#ffd23f'],[30,'#e8506c']]){P(a,y+3,2,2,c);P(a+2,y+4,1,1,'#5c9a3c');}}
  P(13,b-4,28,4,'#cfd6da');P(13,b-4,28,1,'#ffffff');P(35,b-3,6,3,'#9f9ca2');
  P(10,y0,34,5,'#dfa868');P(10,y0,34,1,'#f6ead2');P(10,y0+4,34,1,'#8a5a36');for(let a=16;a<44;a+=7)P(a,y0+1,1,3,'#8a5a36');
  P(20,y0-26,2,26,'#cfd6da');P(20,y0-26,1,26,'#ffffff');
  for(let r=0;r<9;r++){const w=[2,6,9,11,13,14,15,16,16][r];for(let a=-w;a<=w;a++){const k=Math.floor((a/w+1)*2.49);P(21+a,y0-33+r,1,1,k%2?'#fffdf7':a>w*.6?C[2]:C[2]==='#5c9a3c'?'#7dc46c':C[1]);}}
  for(let a=-15;a<=15;a+=6)P(20+a,y0-24,3,1,C[2]);});
/* a toy arrow: wooden shaft, a red sucker in front, leaves for feathers; f: it flies or is in your hand, without squeezed sucker */
const dvArrowCv=f=>dvCv('arr'+f,24,9,P=>{P(4,4,15,1,'#dfa868');P(4,5,15,1,'#8a5a36');P(1,2,5,2,'#8fd17c');P(1,5,5,2,'#5c9a3c');P(2,2,2,1,'#b8e0a8');
  if(f){P(18,3,2,3,'#e8506c');P(20,2,2,5,'#e8506c');P(20,2,1,2,'#f4a7b9');}else{P(19,3,2,3,'#e8506c');P(21,1,2,7,'#e8506c');P(21,1,1,3,'#f4a7b9');}});
/* a cloud with a trampoline on it */
const dvCloudCv=()=>dvCv('cloud',50,20,P=>{for(const [x,y,r,c] of [[10,11,7,'#cfd6da'],[24,12,7,'#cfd6da'],[38,11,7,'#cfd6da'],[10,9,7,'#eef3f2'],[23,10,8,'#eef3f2'],[38,9,7,'#eef3f2'],[9,8,5,'#ffffff'],[21,8,6,'#ffffff'],[36,8,5,'#ffffff']])dvO(P,x,y,r,Math.min(r,7),c);P(5,16,39,2,'#cfd6da');});
const dvTrampCv=d=>dvCv('tr'+d,38,12,P=>{P(4,5,2,5,'#cfd6da');P(32,5,2,5,'#8fa0d6');P(12,6,2,5,'#cfd6da');P(24,6,2,5,'#8fa0d6');
  P(1,3,36,3,'#e8506c');P(1,3,36,1,'#f4a7b9');for(let a=4;a<35;a+=8)P(a,4,3,2,'#fffdf7');P(5,2,28,2,'#7a90c2');if(d){P(8,4,22,2,'#7a90c2');P(12,5,14,2,'#6a3aa0');}else P(6,2,26,1,'#8fa0d6');});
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
const dvPipCv=()=>dvCv('pip',9,11,P=>{P(4,3,1,5,'#dfa868');P(3,1,3,2,'#e8506c');P(3,1,1,1,'#f4a7b9');P(3,7,1,2,'#8fd17c');P(5,7,1,2,'#5c9a3c');});   /* an arrow in the bar */
const dvBalCv=()=>dvCv('bal',17,30,P=>{dvO(P,8,9,7,8,'#e8506c');dvO(P,7,8,5,6,'#ff5fa8');dvO(P,6,6,2.4,3,'#f4a7b9');P(5,4,2,2,'#ffffff');P(7,18,3,2,'#e8506c');});
const dvBagCv=()=>dvCv('bag',21,21,P=>{dvO(P,10,10,9,9,'#9fc4ef');dvO(P,10,10,8,8,'#eef3f2');dvO(P,10,11,7,7,'#fffdf7');P(5,4,3,2,'#ffffff');for(const a of [7,12]){P(a+1,7,1,7,'#8a5a36');P(a,5,3,2,'#e8506c');P(a,13,1,2,'#5c9a3c');P(a+2,13,1,2,'#5c9a3c');}});
const dvHeapCv=()=>dvCv('heap',33,18,P=>{P(8,4,14,2,'#ffffff');P(5,6,21,3,'#ffffff');P(2,9,28,4,'#ffffff');P(1,13,30,3,'#eef3f2');P(3,16,26,1,'#cfd6da');P(20,6,6,3,'#eef3f2');P(24,9,6,4,'#eef3f2');P(18,13,12,3,'#cfd6da');});
const dvStarCv=()=>dvCv('star',11,11,P=>{P(5,1,1,9,'#ffd23f');P(4,3,3,5,'#ffd23f');P(1,4,9,2,'#ffd23f');P(2,6,7,1,'#ffd23f');P(3,7,2,2,'#f2a03a');P(6,7,2,2,'#f2a03a');P(4,4,2,2,'#f6ead2');});
/* the marks: a paper card with a small number */
const DV_DIG=['111101101101111','010110010010111','111001111100111','111001111001111','101101111001001','111100111001111','111100111101111','111001010010010','111101111101111','111101111001111'];
const dvCardCv=n=>dvCv('card'+n,17,15,P=>{P(1,1,15,13,'#fffdf7');P(1,12,15,2,'#d9c4a3');const B=(d,a)=>[...DV_DIG[d]].forEach((v,i)=>v==='1'&&P(a+i%3*2,2+Math.floor(i/3)*2,2,2,n>8?'#e8506c':'#2a2430'));if(n>9){[...DV_DIG[1]].forEach((v,i)=>v==='1'&&P(2+i%3*2,2+Math.floor(i/3)*2,2,2,'#e8506c'));B(0,9);}else B(n,6);});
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
  dvLv=0;dvCam=0;dvMood=skyState().night>.5?3:0;dvLeap=0;dvBits=[];dvM.classList.add('show');dvFit();dvSnd('quack',.5);buzz('tap');
  if(h){dv=null;dvFly=[];dvJ={peer:h.id,id:h.dv[0],k:0,h:0,wait:0,at:performance.now()};dvFollow(livePeers());}else dvStart();}
function dvClose(){dv=null;dvJ=null;dvFly=[];dvBits=[];lastPres='';dvM.classList.remove('show');}
const dvNew=(own,id,lv)=>({own,id,lv,H:DV_HS[lv],plan:dvPlan(id,lv),ph:'grow',t:0,n:DV_SEEDS,st:[],dh:0,hop:null,tn:0,mate:null,win:-1,idle:0,pay:0,pw:0,fl:0,sp:0,more:false,gold:0,used:{}});
/* what hangs on this tower, the same on both screens: bal = balloon, bag = two arrows, foam = nothing sticks there */
function dvPlan(id,lv){const r=rng([...id].reduce((a,c)=>(a*31+c.charCodeAt(0))%99991,7+lv)),H=DV_HS[lv],o={bal:[],bag:[],foam:[]};
  o.bal.push(Math.round(H*.28+r()*H*.2));if(lv>2)o.bal.push(Math.round(H*.62+r()*20));
  if(lv)o.bag.push(Math.round(H*.56+r()*12));
  const free=h=>h>34&&h<H-22&&o.bal.concat(o.bag).every(v=>Math.abs(v-h)>17)&&o.foam.every(v=>Math.abs(v-h)>38);
  for(let i=0,n=Math.min(4,lv);i<60&&o.foam.length<n;i++){const h=Math.round(30+r()*(H-50));if(free(h))o.foam.push(h);}
  return o;}
const DV_FOAM=6,dvFoamAt=h=>dv.plan.foam.some(f=>Math.abs(f-h)<=DV_FOAM);
function dvStart(){dv=dvNew(true,Math.random().toString(36).slice(2,8),dvLv);dvFresh();dvSnd('hop',.4);dvHud();}
function dvFresh(){dvFly=[];dvMarkT=0;dvCld=6;dvWave=9;lastPres='';dvCam=dvCamTop();}   /* the view starts up at the springboard and comes down */
const dvCamTop=()=>Math.max(0,dv.H-(dvV.base-Math.round(dvV.H*.5)));
function dvFit(){const dpr=devicePixelRatio||1,w=dvM.clientWidth,h=dvM.clientHeight;if(w<80)return;
  const k=Math.max(1,Math.floor(Math.min(w*dpr/130,h*dpr/270)+.001)),W=Math.ceil(w*dpr/k),H=Math.ceil(h*dpr/k),sat=Math.ceil(SAT*dpr/k),sab=Math.ceil(SAB*dpr/k);
  if(dvCan0.width!==W||dvCan0.height!==H){dvCan0.width=W;dvCan0.height=H;}dvCan0.style.width=W*k/dpr+'px';dvCan0.style.height=H*k/dpr+'px';dvG.imageSmoothingEnabled=false;
  const y1=H-sab-24,y0=y1-40,hw=Math.min(Math.floor(W/2)-5,96),cx=Math.floor(W/2);
  dvV={W,H,k:k/dpr,sat,cx,base:y0-7,x0:cx-hw,x1:cx+hw,y0,y1,key:W+'x'+H};dvArt={};dvSeeds.style.width=(DV_SEEDS*9+9)*dvV.k+'px';dvSeeds.style.height=17*dvV.k+'px';dvSeeds.style.bottom=(sab+3)*dvV.k+'px';}
addEventListener('resize',()=>{if(dvOn())dvFit();});
/* the arrows you still have, and what stands there after a round */
let dvHudK='';
function dvHud(){if(!dv)return;const end=dv.ph==='end'&&dv.t>(dv.win<0?1:2.4),key=[dv.n,dv.ph==='grow',end,dv.pay,dv.own,dv.win,dv.lv].join();if(key===dvHudK)return;dvHudK=key;
  const w=DV_SEEDS*9+9,h=17,x=dvSeeds.getContext('2d');dvSeeds.width=w;dvSeeds.height=h;x.fillStyle='#2a2430';x.fillRect(1,0,w-2,h);x.fillRect(0,1,w,h-2);x.fillStyle='#fffdf7';x.fillRect(2,1,w-4,h-2);x.fillRect(1,2,w-2,h-4);
  for(let i=0;i<DV_SEEDS;i++)if(i<dv.n)x.drawImage(dvPipCv(),4+i*9,3);else{x.fillStyle='#d9c4a3';x.fillRect(7+i*9,8,3,2);}
  dvSeeds.setAttribute('aria-label',dv.n+(dv.n===1?' arrow left':' arrows left'));
  dvTitle.hidden=dv.ph!=='grow';dvTitle.textContent=dv.lv?'Tower '+(dv.lv+1):'Duck Dive';dvEndEl.hidden=!end;dvPts.hidden=!dv.pay;dvPts.textContent='+'+dv.pay;dvAgain.textContent=dv.win<0?'Again':'Higher';dvAgain.hidden=!dv.own;}
dvAgain.onclick=()=>{if(!dv||!dv.own||dv.ph!=='end')return;dvSnd('tick',.3);dvStart();};
document.getElementById('dvX').onclick=()=>dvClose();

/* ---------- playing ---------- */
const dvPace=()=>2.3-.14*dv.lv;   /* seconds from the trampoline up to the top and back: faster on every tower */
const dvUp=()=>(1-Math.cos(dvMarkT/dvPace()*Math.PI*2))/2,dvBounce=()=>dvUp()*DV_AMP,dvFloor=()=>Math.max(6,dv.dh-30);
const dvMark=()=>Math.round(clamp(dvFloor()+18+dvBounce(),8,dv.H-6));   /* the height of your hand: there the arrow sticks */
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
function dvThrow(h,me){dv.n--;dv.idle=0;if(dv.mate){dv.tn=1-dv.tn;dvMarkT=0;}dvFly.push({h,t:0,me});lastPres='';dvHud();}
const dvFallT=()=>1.15+dv.lv*.07+dv.pw*.22;
function dvJump(b){dv.pw=b>.8?2:b>.4?1:0;dv.ph='fall';dv.t=0;dv.idle=0;dv.fl=0;dv.sp=0;dv.more=false;dvLeapGo();lastPres='';}
function dvLeapGo(){dvSnd('whee',.4);if(dv.pw===2){dvStars(dvPos(dv.H),6);dvSnd('pluck',.6);}}
function dvSpin(){if(!dv.sp){dv.sp=.001;dvSnd('hop',.35);buzz('tap');}else if(dv.sp>.55)dv.more=true;}   /* a tap a little early counts for the next one */
const dvGrab=(b,h)=>h>=b-4&&h<=b+22;   /* a duck that stands beside a balloon takes hold of it */
/* where the duck hops to next: the highest arrow in reach, or the platform */
function dvNext(d){if(d.H-d.dh<=DV_REACH)return d.H;let b=0;for(const h of d.st)if(h>d.dh+2&&h<=d.dh+DV_REACH&&h>b)b=h;return b;}
const dvPos=h=>h>=dv.H?[dvTx()+34,dvV.base-dv.H-1,1]:[dvTx()-11,dvV.base-h+(h?0:2),1];   /* where the duck stands at height h, without the view */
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
  dvLv=Math.min(DV_HS.length-1,dv.lv+1);dvLeap++;buzz('double');dvPay();}
function dvTick(dt){if(!dvOn())return;
  if(scene!=='garden'){dvClose();return;}
  const L=livePeers();if(dvJ)dvFollow(L);if(!dv){if(!dvOn())return;dvDraw(0);return;}
  dv.t+=dt;dvMarkT+=dt;dvWave+=dt;dvShake=Math.max(0,dvShake-dt);
  dvBits=dvBits.filter(b=>{b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(!b.pap)b.vy+=220*dt;return b.t>0;});
  dvFly=dvFly.filter(f=>{if(f.off){f.t+=dt;f.vy+=300*dt;f.y+=f.vy*dt;f.x-=26*dt;return f.t<1.2;}f.t+=dt/.15;if(f.t<1)return true;return dvStick(f);});
  /* the duck on its way */
  if(dv.hop){dv.hop.t+=dt/(dv.hop.fly?.9:dv.hop.down?.7:.32);if(dv.hop.t>=1){dv.hop=null;if(dv.dh>=dv.H&&dv.ph==='up'){dv.ph='top';dv.t=0;dvSnd('quack',.6);dvStars(dvPos(dv.H),8);}}}
  else if(dv.own&&dv.ph==='up'){const b=dv.plan.bal.find(h=>!dv.used[h]&&dvGrab(h,dv.dh));
    if(b){dv.used[b]=1;dvHop(Math.min(dv.H,dv.dh+DV_BAL));}else{const n=dvNext(dv);if(n>dv.dh)dvHop(n);}}
  if(dv.ph==='grow'&&dv.t>1.5){dv.ph='up';dv.t=0;dvMarkT=0;}
  if(dv.ph==='fall'){if(dv.sp){dv.sp+=dt/DV_SPIN;if(dv.sp>=1){dv.fl++;dv.sp=dv.more?.001:0;dv.more=false;dvSnd('tick',.3);}}if(dv.t>=dvFallT())dvLand();}
  if(dv.ph==='end'&&dv.win>=0){const m=dvMarks(),n=Math.min(3,Math.floor((dv.t-.7)/.42)+1);   /* one card after the other */
    if(n>dv.said){dv.said=n;try{Sfx.harvest(Math.round(m[n-1]*.6));}catch(e){}if(n===3&&m[0]+m[1]+m[2]>=24){dvSnd('yay',.8);for(let i=0;i<46;i++)dvBits.push({x:Math.random()*dvV.W,y:dvV.sat-Math.random()*70,vx:Math.random()*16-8,vy:46+Math.random()*34,t:3.4,pap:1,c:['#e8506c','#ffd23f','#7fb2e8','#8fd17c','#c9a6e8'][i%5]});}}}
  if(dv.own)dvOwnTick(dt,L);
  /* the cloud and the view climb along */
  dvCld+=((dv.ph==='end'?6:dvFloor())-dvCld)*Math.min(1,dt*3.2);
  const lim=dvV.base-Math.round(dvV.H*.56),to=dv.ph==='fall'?Math.max(0,dvV.base-dvFallY()-(dvV.base-Math.round(dvV.H*.42))):dv.ph==='end'?0:dv.ph==='grow'?0:Math.max(0,dv.dh-lim);
  if(dv.ph==='grow')dvCam=dvCamTop()*(1-ease01((dv.t-.35)/1.05));else dvCam+=(to-dvCam)*Math.min(1,dt*(dv.ph==='fall'?14:dv.ph==='end'?9:3.6));
  dvHud();dvDraw(performance.now()/1000);}
const ease01=k=>{k=clamp(k,0,1);return k*k*(3-2*k);};
/* an arrow arrives: it sticks, slips off the foam, or takes what hangs there */
function dvStick(f){const y=dvV.base-f.h,x=dvTx();
  if(dvFoamAt(f.h)){Object.assign(f,{off:true,t:0,x:x-24,y:y-4,vy:-50});dvPuff(7,x-2,y,['#ffffff','#9fc4ef'],50,40);dvSnd('bub');if(dv.own)dv.gold=0;return true;}
  dvPuff(4,x-3,y,['#fffdf7','#f4a7b9'],50,30);
  if(!dv.own){dvSnd('pluck');return false;}
  let h=f.h;while(dv.st.includes(h))h++;dv.st.push(h);lastPres='';
  const g=dv.plan.bag.find(v=>!dv.used[v]&&Math.abs(v-h)<=9);if(g){dv.used[g]=1;dv.n=Math.min(DV_SEEDS,dv.n+2);dvStars([x-10,dvV.base-g+8],6);dvSnd('coin');}
  const d=h-dv.dh;
  if(!dv.hop&&d>=DV_GOLD&&d<=DV_REACH){dv.gold++;dvStars([x-6,y+10],5);try{Sfx.harvest(Math.min(6,dv.gold));}catch(e){}buzz('double');if(dv.gold%3===0&&dv.n<DV_SEEDS){dv.n++;dvSnd('coin',.5);}}   /* perfect */
  else{dvSnd('pluck');if(!dv.hop)dv.gold=0;}
  return false;}
function dvHop(h){const fly=h-dv.dh>DV_REACH;dv.hop={from:dv.dh,t:0,fly,down:h<dv.dh};dv.dh=h;dvSnd(fly?'whee':'hop',.45);lastPres='';}
function dvOwnTick(dt,L){
  /* the friend who throws with me */
  const m=L.find(p=>p.scene==='garden'&&p.dj&&p.dj[0]===dv.id&&(!dv.mate||p.id===dv.mate));
  if(m&&!dv.mate){dv.mate=m.id;dv.mk=m.dj[1];lastPres='';}else if(!m&&dv.mate){dv.mate=null;dv.tn=0;lastPres='';}
  if(m&&m.dj[1]!==dv.mk){dv.mk=m.dj[1];const h=m.dj[2];if(dv.ph==='fall'){if(h===-2)dvSpin();}
    else if(dv.tn===1){if(dv.ph==='up'&&dv.n>0&&h>=0)dvThrow(clamp(h,8,dv.H-6),false);else if(dv.ph==='top')dvJump(dvBend());}}
  dv.idle+=dt;if(dv.mate&&dv.idle>8&&(dv.ph==='up'||dv.ph==='top')){dv.tn=1-dv.tn;dvMarkT=0;dv.idle=0;lastPres='';}   /* somebody dreams: the other one goes on */
  if(dv.ph==='up'&&!dv.n&&!dvFly.length&&!dv.hop&&dvNext(dv)<=dv.dh){dv.ph='end';dv.t=0;dvLv=0;if(dv.dh)dvHop(0);dvSnd('quack',.4);}}

/* ---------- a friend's round ---------- */
const dvSend=()=>dv&&dv.own&&scene==='garden'?[dv.id,DV_PH.indexOf(dv.ph),dv.n,dv.dh,dv.tn,dv.pw+dv.fl*3,dv.win,dv.mate?String(dv.mate):'',dv.lv].concat(dv.st):undefined;
const dvSendJ=()=>dvJ&&scene==='garden'?[dvJ.id,dvJ.k,dvJ.h]:undefined;
/* what another player sends is checked before it is used (livePeers) */
function dvRead(o,q){const I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,id=v=>typeof v==='string'&&/^[a-z0-9]{1,8}$/.test(v),g0=q.s==='g',a=q.dv,j=q.dj;
  o.dv=g0&&Array.isArray(a)&&a.length>=9&&a.length<=39&&id(a[0])&&I(a[1],0,4)&&I(a[2],0,DV_SEEDS)&&I(a[3],0,300)&&I(a[4],0,1)&&I(a[5],0,60)&&I(a[6],-1,1)&&typeof a[7]==='string'&&a[7].length<=80&&I(a[8],0,DV_HS.length-1)&&a[3]<=DV_HS[a[8]]&&a.slice(9).every(v=>I(v,1,330))?a:null;
  o.dj=g0&&Array.isArray(j)&&j.length===3&&id(j[0])&&I(j[1],0,9999)&&I(j[2],-2,300)?j:null;}
function dvFollow(L){const p=L.find(q=>q.id===dvJ.peer&&q.scene==='garden'),a=p&&p.dv;
  if(!a||a[7]&&a[7]!==String(myPeer())){dvClose();return;}   /* the friend stopped, or somebody else was quicker */
  const ph=DV_PH[a[1]];
  if(!dv||dv.id!==a[0]){const s=dvNew(false,a[0],a[8]);s.ph=ph==='end'||ph==='fall'?'end':a[1]?'up':'grow';s.dh=a[3];s.win=ph==='fall'?-1:a[6];s.said=3;dv=s;dvFresh();if(s.ph!=='grow')dvCam=0;dvJ.id=a[0];dvJ.wait=0;}
  dv.n=a[2];if(dv.tn!==a[4]){dv.tn=a[4];dvMarkT=0;}dv.st=a.slice(9);dv.mate=a[7]?p.id:null;
  dv.plan.bag.forEach(v=>{if(dv.st.some(h=>Math.abs(h-v)<=9))dv.used[v]=1;});dv.plan.bal.forEach(v=>{if(a[3]-dv.dh>DV_REACH&&dvGrab(v,dv.dh))dv.used[v]=1;});
  if(dvJ.wait&&(dv.tn===0||ph==='fall'||performance.now()-dvJ.wait>2500))dvJ.wait=0;
  if(a[3]!==dv.dh&&!dv.hop&&dv.ph!=='fall'&&ph!=='fall')dvHop(a[3]);
  if(ph==='fall'&&dv.ph!=='fall'&&dv.ph!=='end'){dv.ph='fall';dv.t=0;dv.win=-1;dv.pw=a[5]%3;dv.fl=0;dv.hop=null;dv.dh=dv.H;dvLeapGo();}
  else if(ph==='fall'&&dv.ph==='fall'&&Math.floor(a[5]/3)>dv.fl&&!dv.sp)dv.fl=Math.floor(a[5]/3);
  else if(ph==='end'){if(a[6]<0&&dv.ph!=='end'){dv.ph='end';dv.t=0;dvLv=0;}else if(a[6]>=0){dv.win=a[6];dv.pw=a[5]%3;if(dv.ph==='end')dv.fl=Math.floor(a[5]/3);}}
  else if(ph==='up'&&dv.ph==='grow'&&dv.t>1.4){dv.ph='up';dv.t=0;}
  else if(ph==='top'&&dv.ph==='up'&&!dv.hop&&dv.dh>=dv.H){dv.ph='top';dv.t=0;}}

/* ---------- drawing ---------- */
let dvArt={};
function dvEll(x,cx,cy,rx,ry,c){x.fillStyle=c;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));x.fillRect(Math.round(cx)-w,Math.round(cy)+dy,2*w+1,1);}}
/* everything that stands still, painted once per time of day and window: the sky, the land far behind (it sinks slower when the
   view climbs) and the ground with the pool */
function dvBack(m,ice){const key=m+(ice?'i':'');if(dvArt[key])return dvArt[key];
  const V=dvV,gy=V.base-26,w=beeWorld(m,V.W,gy+BEE_GROUND,V.sat),P=BEE_SKIES[m],G=P.gr,r=rng(17),run=(x,s,o,y)=>{for(let a=-(o%s.width);a<V.W;a+=s.width)x.drawImage(s,a,y);};
  const far=beeCv(V.W,180),f=far.getContext('2d');run(f,w.far,30,0);run(f,w.hill,190-V.cx+300,14);beeR(f,0,74,V.W,110,P.hill[1]);
  const c=beeCv(V.W,V.H+20),x=c.getContext('2d');x.translate(0,20);
  run(x,w.bush,40,gy-20);beeR(x,0,gy,V.W,V.H-gy,G[1]);run(x,w.ground,60,gy-6);beeR(x,0,gy+8,V.W,V.H-gy,G[1]);beeR(x,0,V.y1+10,V.W,V.H,G[2]);
  for(let a=0;a<V.W;a+=3+Math.floor(r()*7))beeR(x,a,V.y1+9-Math.floor(r()*2),2,3,r()<.5?G[1]:G[2]);
  for(let i=0;i<V.W*(V.H-gy)/420;i++){const a=Math.floor(r()*V.W),b=gy+14+Math.floor(r()*(V.H-gy-16)),d=b>V.y1+9;beeR(x,a,b,1,2,G[d?3:2]);beeR(x,a+2,b-1,1,3,G[d?3:2]);}
  /* a wooden deck round the pool */
  const {x0,x1,y0,y1}=V,pw=x1-x0,N=m===3,D=N?['#8a5a36','#6b4430','#5a3420']:m===2?['#dfa868','#cf9670','#8a5a36']:['#f6ead2','#dab78c','#c69f72'],dx=Math.max(-2,x0-14),dw=V.W-2*dx,dy=V.base-9;
  beeR(x,dx-1,dy-1,dw+2,y1+10-dy,'#2a2430');for(let y=dy,i=0;y<y1+6;y+=6,i++){beeR(x,dx,y,dw,6,D[1]);beeR(x,dx,y,dw,1,D[0]);beeR(x,dx,y+5,dw,1,D[2]);for(let a=dx+10+i*23%37;a<dx+dw-3;a+=37)beeR(x,a,y+1,1,4,D[2]);}beeR(x,dx,y1+6,dw,2,D[2]);
  /* a string of little flags over the deck */
  const B=['#e8506c','#ffd23f','#7fb2e8','#8fd17c','#c9a6e8'],l=Math.max(2,x0-8),e=Math.min(V.W-3,x1+8),fy=dy-34;
  for(const a of [l,e]){beeR(x,a-1,fy-3,3,dy-fy+4,'#2a2430');beeR(x,a,fy-2,1,dy-fy+2,'#dfa868');beeR(x,a-1,fy-5,3,3,'#e8506c');}
  for(let a=l+1;a<e;a++){const q=((a-l)/(e-l)*2)%1,y=Math.round(fy+Math.sin(q*Math.PI)*9);beeR(x,a,y,1,1,'#2a2430');const k=(a-l)%10;if(k>1&&k<8){const hh=[0,0,2,4,6,6,4,2][k];beeR(x,a,y+1,1,hh,B[Math.floor((a-l)/10)%5]);if(k===5)beeR(x,a,y+1,1,hh,'#fffdf7');}}
  /* the pool: a light stone rim with stepped corners, tiles, water or ice */
  const box=(d,col)=>{const h=y1-y0-2*d;beeR(x,x0+d+3,y0+d,pw-2*d-6,h,col);beeR(x,x0+d+1,y0+d+1,pw-2*d-2,h-2,col);beeR(x,x0+d,y0+d+3,pw-2*d,h-6,col);},rim=N?['#8fa0d6','#7a90c2']:['#ffffff','#cfd6da'],wa=ice?['#cfd6da','#eef3f2','#9fc4ef']:N?['#1f3fa8','#2f7590','#7a90c2']:['#4b9bd6','#7fb2e8','#9fc4ef'];
  box(-1,'#2a2430');box(0,rim[1]);beeR(x,x0+3,y0+1,pw-6,4,rim[0]);beeR(x,x0+1,y0+3,4,y1-y0-6,rim[0]);
  for(let a=x0+14;a<x1-8;a+=14){beeR(x,a,y0+1,1,4,rim[1]);beeR(x,a,y1-5,1,4,rim[0]);}
  box(6,'#2a2430');box(7,wa[0]);beeR(x,x0+9,y0+8,pw-18,4,N?'#17132e':ice?'#9fc4ef':'#1f3fa8');for(let a=x0+13;a<x1-10;a+=8)beeR(x,a,y0+8,1,4,wa[0]);beeR(x,x0+9,y0+12,pw-18,1,wa[2]);
  if(ice)for(const [a,b,l] of [[.16,17,16],[.62,15,22],[.3,28,12],[.74,27,14]]){for(let i=0;i<l;i+=2)beeR(x,x0+pw*a+i,y0+b+((l-i)>>2),2,1,'#ffffff');}
  return dvArt[key]={sky:w.sky,far,c,clouds:w.clouds,wa,gy,x0:x0+10,x1:x1-10};}
function dvDuckPut(x,y,f,s){dvG.drawImage(dvDuckCv(f?1:0,poolIce()?1:0,s),Math.round(x)-11,Math.round(y)-23);}
/* light nets that drift over the water, and rings running out from the splash */
function dvWater(A,t,front,cy){if(poolIce())return;const x=dvG,y0=dvV.y0+cy;
  for(let j=0;j<5;j++){const b=15+j*5,off=Math.floor(t*(3+j%2*2))*(j%2?1:-1);if((dvV.y0+b>dvRingY()+3)!==front)continue;
    for(let a=A.x0;a<A.x1;a++){const k=((a+off+j*9)%22+22)%22;if(k<9)beeR(x,a,y0+b+(k<2||k>6?0:-1),1,1,A.wa[k>2&&k<6?2:1]);}}
  if(!front&&dvWave<1.6)for(const q of [0,.28,.56]){const r=(dvWave-q)*46;if(r<4||r>58)continue;for(let i=0;i<48;i++){const a=i/48*Math.PI*2,X=dvLx()+Math.cos(a)*r,Y=dvRingY()+Math.sin(a)*r*.36;if(X>A.x0&&X<A.x1&&Y>dvV.y0+13&&Y<dvV.y1-8)beeR(x,X,Y+cy,2,1,'#eef3f2');}}}
/* whoever throws bounces on the cloud, the other one stands on the deck and waits */
function dvPerson(mine,t,cy){const p=mine?null:livePeers().find(q=>q.id===(dvJ?dvJ.peer:dv.mate));if(!mine&&!p)return;
  const x=dvG,host=mine===dv.own,on=host===(dv.tn===0),joy=dv.ph==='end'&&dv.win>=0&&dv.t>.3,look=mine?me().look:p.look,o={frame:0,t,cheer:joy,blink:(t+(mine?0:1.7))%4<.12};
  const b=dvV.base+cy;
  if(!on){drawAvatar(x,dvV.cx+Math.min(54,Math.floor(dvV.W/2)-11),b-1-(joy?Math.round(Math.abs(Math.sin(t*9))*4):0),look,o);return;}
  const up=dv.ph==='up',c=Math.round(b-dvCld+Math.sin(t*1.6)*1.4),h=up?Math.round(dvBounce()):Math.round(Math.abs(Math.sin(t*4))*6),lift=dv.ph==='end'?Math.round(46*ease01(dv.t/1.2)):0,y=c-lift;
  o.shadow=false;o.cheer=joy||up&&dvUp()>.9;
  x.drawImage(dvCloudCv(),dvBx()-25,y-5);x.drawImage(dvTrampCv(h<4?1:0),dvBx()-19,y-11);drawAvatar(x,dvBx(),y-9-h+(h<4?2:0),look,o);
  if(up&&dv.n>0&&!dvFly.some(f=>!f.off)&&!(dvJ&&dvJ.wait))x.drawImage(dvArrowCv(1),dvBx()+4,Math.round(b-dvMark()-4));}   /* the next arrow in your hand */
/* what hangs on the tower */
function dvThings(t,b){const x=dvG,tx=dvTx();
  dv.plan.foam.forEach((h,i)=>{for(let a=-1;a<21;a+=3){const k=(a*7+i*5)%4;dvEll(x,tx+a,b-h+(k-1.5),4,DV_FOAM-1,'#9fc4ef');}for(let a=-1;a<21;a+=3){const k=(a*7+i*5)%4;dvEll(x,tx+a,b-h+(k-2.5),3,DV_FOAM-2,'#ffffff');}const q=(t*.5+i*.4)%1;beeR(x,tx+4+i*3%12,b-h-6-q*9,2,2,'#ffffff');});
  dv.plan.bag.forEach(h=>{if(!dv.used[h])x.drawImage(dvBagCv(),tx-20,b-h-10+Math.round(Math.sin(t*2.2)*1.4));});
  dv.plan.bal.forEach(h=>{if(dv.used[h])return;const s=Math.round(Math.sin(t*1.7+h)*1.5);for(let i=0;i<9;i++)beeR(x,tx-1-i,b-h+3-i,1,1,'#2a2430');x.drawImage(dvBalCv(),tx-18+s,b-h-26);});}
function dvDraw(t){const x=dvG,V=dvV,ice=poolIce(),A=dvBack(dvMoodNow(),ice);x.drawImage(A.sky,0,0);{const k=BEE_SKIES[dvMoodNow()].sky;beeR(x,0,A.gy+6,V.W,V.H,k[k.length-1]);}
  if(!dv)return;
  const cy=Math.round(dvCam+(dvShake?Math.sin(t*70)*dvShake*9:0)),b=V.base+cy;
  A.clouds.forEach((c,i)=>{const s=V.W+80;for(let r=-2;r<2;r++)for(let q=0;q<Math.ceil(s/170);q++)x.drawImage(c,Math.round(((i*78+q*170+(r+2)*61+t*(2+i))%s)-50),V.sat+40+i*34+q%2*12+r*92+Math.round(cy*.5));});
  x.drawImage(A.far,0,A.gy-66+Math.round(cy*.45));x.drawImage(A.c,0,cy-20);
  const tx=dvTx(),yb=b-dv.H,low=dv.ph==='top'&&!dv.hop?Math.round(dvBend()*7):dv.ph==='fall'&&dv.t<.3?Math.round(-4*Math.cos(dv.t*30)*(1-dv.t/.3)):0,hot=dv.ph==='top'&&dvBend()>.8;
  dvEll(x,tx+10,b+1,17,3,'#8a5a36');x.drawImage(dvTowerCv(dv.lv,dv.H),tx-17,yb-DV_TOPH);
  for(let i=0;i<20;i++){const a=tx+25+i,y=yb+Math.round(low*(i/20)*(i/20));beeR(x,a,y-1,1,5,'#2a2430');beeR(x,a,y,1,3,hot?'#f2a03a':i>15?'#e8506c':'#7fb2e8');beeR(x,a,y,1,1,hot?'#ffd23f':i>15?'#f4a7b9':'#eef3f2');}beeR(x,tx+45,yb+low,1,3,'#2a2430');   /* the springboard bends; it shines when a tap throws the duck highest */
  if(dv.ph==='up'&&!dv.hop)for(let h=dv.dh+4;h<=Math.min(dv.H-6,dv.dh+DV_REACH);h++){const g=h>=dv.dh+DV_GOLD;beeR(x,tx,b-h,g?5:3,1,g?'#ffd23f':'#f2d16b');if(g)beeR(x,tx,b-h,1,1,'#fffdf7');}   /* as far as the duck can hop, the best part wider */
  dvThings(t,b);dv.st.forEach(h=>x.drawImage(dvArrowCv(0),tx-22,b-h-4));
  dvJury(t,cy);if(dv.mate)dvPerson(false,t,cy);
  dvWater(A,t,false,cy);dvRingDraw(t,cy);dvWater(A,t,true,cy);dvPerson(true,t,cy);if(!(dv.ph==='end'&&dv.win>=0))dvDuck(t,cy,low);
  dvFly.forEach(f=>{const x0=dvBx()+4;if(f.off)x.drawImage(dvArrowCv(1),Math.round(f.x),Math.round(f.y+cy));else x.drawImage(dvArrowCv(1),Math.round(x0+(tx-22-x0)*f.t),b-f.h-4);});
  dvBits.forEach(q=>{const y=q.y+(q.pap?0:cy);if(q.star)x.drawImage(dvStarCv(),Math.round(q.x)-5,Math.round(y)-5);else if(q.pap)beeR(x,q.x+Math.sin(t*5+q.vx)*3,y,Math.sin(t*9+q.vx*3)>0?3:1,2,q.c);else beeR(x,q.x,y,q.t>.35?2:1,q.t>.35?2:1,q.c);});}
const dvMoodNow=()=>(dvMood+(dv&&dv.ph==='end'&&dv.win>=0?Math.max(0,dvLeap-1):dvLeap))%BEE_SKIES.length;   /* the next round starts at another time of day */
/* kitty, hen and bunny sit in front of the pool's far edge and watch; after the dive they hold up their marks */
function dvJury(t,cy){if(cy>90)return;const x=dvG,b=dvV.base+cy+3,end=dv.ph==='end'&&dv.win>=0,m=end?dvMarks():null;
  ['kitty','hen','bunny'].forEach((id,i)=>{const c=petCv(id,0,(t+i*1.3)%4<.12),X=(dvV.cx>90?dvV.cx-78:3)+i*19,up=end&&dv.t>.7+i*.42,j=up?Math.round(Math.abs(Math.sin(t*8+i))*(m[i]>7?3:1)):0;
    x.drawImage(c,X,b-c.height-j);if(up){const k=clamp((dv.t-.7-i*.42)/.16,0,1);beeR(x,X+9,b-c.height-7-j,1,8,'#8a5a36');x.drawImage(dvCardCv(m[i]),X+1,Math.round(b-c.height-19-j+(1-k)*8));}});}
/* the ring in the water (or the heap of snow on the ice), and the duck once it is in */
function dvRingDraw(t,cy){const x=dvG,ice=poolIce(),end=dv.ph==='end'&&dv.win>=0,rx=dvLx()+(end&&!dv.win?-24:0),ry=dvRingY()+cy+(ice||Math.sin(t*2)>0?0:1);
  if(ice)x.drawImage(dvHeapCv(),rx-16,ry-9);
  else{dvEll(x,rx,ry+2,15,6,'#1f3fa8');dvEll(x,rx,ry,15,6,'#2a2430');dvEll(x,rx,ry,14,5,'#e8506c');dvEll(x,rx,ry-1,14,4,'#f4a7b9');for(const [a,c,w] of [[-14,-2,5],[10,-2,5],[-3,-5,6],[-3,3,6]])beeR(x,rx+a,ry+c,w,2,'#fffdf7');dvEll(x,rx,ry,8,2,'#2a2430');dvEll(x,rx,ry,7,1,'#4b9bd6');}
  if(!end)return;
  const swim=(a,y,bot,s,fly)=>{x.save();x.beginPath();x.rect(a-14,y-44,30,bot);x.clip();dvDuckPut(a,y,fly,s);x.restore();};
  if(dv.win===1){const y=ry+3+(Math.sin(t*4)>0?0:1);swim(rx,ice?ry-1:y,ice?44:39,1,dv.t<1);if(!ice){beeR(x,rx-9,ry+2,19,2,'#e8506c');beeR(x,rx-3,ry+2,6,2,'#fffdf7');}return;}
  const a=dvLx()+3;   /* beside it: up it comes, a little dizzy */
  if(dv.t<.35)return;if(ice)dvDuckPut(a,ry+5,false,-1);else{swim(a,ry+5,39,-1);beeR(x,a-9,ry,18,1,'#9fc4ef');}
  for(let i=0;i<3;i++){const q=t*4+i*2.1;beeR(x,a-3+Math.cos(q)*9,ry-20+Math.sin(q)*3,2,2,'#ffd23f');}}
const dvFallY=()=>{const T=dvFallT(),k=clamp(dv.t/T,0,1),y0=dvPos(dv.H)[1],y1=dvRingY(),A=120+dv.pw*62;return y0+(y1-y0)*k*k*(1.5-.5*k)-A*(k-k*k)*(1-k*.6);};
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
