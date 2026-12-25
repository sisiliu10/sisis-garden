/* ================= Duck Dive: the little game behind the pool's duck (Sisi, 25 Dec 2026) =================
   Tap the duck in the garden pool and the game opens in its own window over the whole screen (Sisi: "als separate Mini Game
   Fenster"): a big pool, behind it a giant flower. A mark glides up and down the stalk; a tap throws one of twelve seeds
   there and a leaf grows. The duck hops from leaf to leaf (only as far as `DV_REACH`, the light part of the stalk), and from
   the flower it jumps into the pool, best into the swim ring (frozen pool: a heap of snow). After every dive the mark is
   faster and the day moves on. The world behind comes from Bee Flight (`beeWorld`).
   With a friend: who opened the window runs the round (`dv.own`) and sends it in presence `dv`. A friend in the same garden
   sees the bubble over the duck; a tap opens the same round on their screen and you throw in turns, their throws come back in
   presence `dj`. Nothing is stored. */
const DV_SEEDS=12,DV_REACH=25,DV_H=140,DV_DAY=3,DV_PH=['grow','up','top','fall','end'],DV_AMP=26,DV_HIT=9;
let dv=null,dvJ=null,dvLv=0,dvMood=0,dvFly=[],dvBits=[],dvMarkT=0,dvLeap=0;   /* dvJ: the round I help with {peer,id,k,h,wait} */
let dvV={W:130,H:282,k:3,sat:0,cx:65,base:200,x0:6,x1:124,y0:206,y1:244,key:''};   /* the window: its size, the flower's foot, the pool */
const dvX=y=>dvV.cx+Math.round(Math.sin((dvV.base-y)/26)*4),dvRingY=()=>Math.round((dvV.y0+dvV.y1)/2)+5;
const dvOn=()=>dvM.classList.contains('show');
const dvSnd=(k,a)=>{try{Sfx[k](a);}catch(e){}};

/* ---------- sprites: painted once, one ink outline ---------- */
const DV_CV={};
function dvCv(k,w,h,fn){if(DV_CV[k])return DV_CV[k];const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');
  fn((a,b,m,n,col)=>{x.fillStyle=col;x.fillRect(a,b,m,n);});
  const q=x.getImageData(0,0,w,h).data,at=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&q[(j*w+i)*4+3]>0;x.fillStyle='#2a2430';
  for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!at(i,j)&&(at(i+1,j)||at(i-1,j)||at(i,j+1)||at(i,j-1)))x.fillRect(i,j,1,1);
  return DV_CV[k]=c;}
const DV_TOPH=26;   /* the flower's height above the end of the stalk */
function dvStalkCv(H0){return dvCv('st'+H0,44,H0+DV_TOPH+2,P=>{const w=h=>18+4+Math.round(Math.sin(h/26)*4);   /* h: height over the ground */
  for(let h=0;h<=H0;h++){const b=h<46?5:4,x=w(h)-2,y=DV_TOPH+H0-h;P(x,y,b,1,'#4f9e43');P(x,y,1,1,'#84bc52');P(x+b-1,y,1,1,'#2f7a3a');}
  const fx=w(H0),fy=DV_TOPH-1,p='#f4a7b9',q='#eba3bb',l='#fde4d0';
  P(fx-4,fy-2,9,3,'#4f9e43');P(fx-4,fy-2,3,2,'#84bc52');
  const pet=(x,y,rx,ry,c,hi)=>{for(let j=-ry;j<=ry;j++){const m=Math.round(rx*Math.sqrt(Math.max(0,1-j*j/((ry+.5)*(ry+.5)))));P(x-m,y+j,2*m+1,1,c);}P(x-rx+2,y-1,2,2,hi);};
  pet(fx-9,fy-11,4,5,q,l);pet(fx+9,fy-11,4,5,q,p);pet(fx,fy-13,5,5,q,p);
  pet(fx-12,fy-6,6,3,p,l);pet(fx+12,fy-6,6,3,p,l);pet(fx,fy-8,8,3,'#ffd23f','#f6ead2');P(fx-6,fy-6,13,1,'#f2a03a');
  pet(fx-6,fy-4,6,3,p,l);pet(fx+6,fy-4,6,3,p,l);P(fx,fy-5,1,4,'#b97a8c');});}
/* a leaf to stand on, for the right side; k 0 = just sprouting */
const dvLeafCv=(k,s)=>dvCv('lf'+k+s,22,9,P=>{const r=(a,b,w,c)=>P(s>0?a+1:21-a-w,b+3,w,1,c);
  if(!k){r(0,1,5,'#4f9e43');r(3,0,6,'#8fd17c');r(3,-1,4,'#b8e0a8');return;}
  r(4,-2,10,'#b8e0a8');r(1,-1,15,'#8fd17c');r(0,0,18,'#8fd17c');r(2,1,16,'#7dc46c');r(2,0,12,'#4f9e43');r(5,2,11,'#4f9e43');r(8,3,5,'#4f9e43');});
/* the duck: 0 standing, 1 wing up in the air; b: a red scarf when it freezes; s: which way it looks */
const dvDuckCv=(fly,b,s)=>dvCv('dk'+fly+b+s,18,19,P0=>{const P=(x,y,w,h,c)=>P0(s>0?x:18-x-w,y,w,h,c),y='#ffd23f',d='#f2a03a',l='#f6ead2',m='#f2d16b';
  if(fly){P(9,3,5,1,y);P(8,4,7,5,y);P(14,6,2,2,d);P(12,5,1,2,'#2a2430');P(9,4,2,1,l);P(4,10,11,4,y);P(5,14,9,1,m);P(2,9,2,3,y);P(7,9,8,1,y);
    P(4,5,2,2,m);P(4,7,3,2,m);P(5,9,3,2,m);P(6,11,3,1,m);P(6,15,1,2,d);P(11,15,1,2,d);if(b)P(8,9,7,1,'#e8506c');}
  else{P(8,3,5,1,y);P(7,4,7,5,y);P(13,6,3,2,d);P(11,5,1,2,'#2a2430');P(8,4,2,1,l);P(3,10,11,4,y);P(4,14,9,1,m);P(2,9,2,3,y);P(6,9,8,2,y);
    P(5,11,5,2,m);P(6,15,1,2,d);P(10,15,1,2,d);if(b){P(7,9,7,1,'#e8506c');P(6,10,2,3,'#e8506c');}}});
const dvSeedCv=()=>dvCv('seed',7,7,P=>{P(3,1,1,1,'#dfa868');P(2,2,3,1,'#dfa868');P(1,3,5,2,'#cf7652');P(2,3,1,2,'#f6ead2');P(4,3,2,2,'#8a5a36');P(2,5,3,1,'#8a5a36');});
const dvMarkCv=()=>dvCv('mark',10,9,P=>{P(1,1,2,7,'#ffd23f');P(3,2,2,5,'#ffd23f');P(5,3,2,3,'#ffd23f');P(7,4,1,1,'#ffd23f');P(1,1,1,6,'#f6ead2');});
const dvHeapCv=()=>dvCv('heap',33,18,P=>{P(8,4,14,2,'#ffffff');P(5,6,21,3,'#ffffff');P(2,9,28,4,'#ffffff');P(1,13,30,3,'#eef3f2');P(3,16,26,1,'#cfd6da');P(20,6,6,3,'#eef3f2');P(24,9,6,4,'#eef3f2');P(18,13,12,3,'#cfd6da');});
const dvHeartCv=()=>dvCv('heart',9,8,P=>{P(1,2,7,2,'#e8506c');P(2,1,2,1,'#e8506c');P(5,1,2,1,'#e8506c');P(2,4,5,1,'#e8506c');P(3,5,3,1,'#e8506c');P(4,6,1,1,'#e8506c');P(2,2,1,1,'#fde4d0');});
/* styles whose pool has no duck of its own get the same little one */
const dvBare=()=>['gsneon','gsgoth','gszh','gssafari','gswinter'].includes(gsty().id)||['savanna','neon'].includes(gsty().deck);
const dvIdleAt=()=>poolIce()&&!dvBare()&&pdk?[Math.round(pdk.x)+3,POOL.y1-12]:[POOL.x0+18,POOL.y1-10];
function dvIdleDuck(t){if(!dvBare())return;const x=POOL.x0+14,y=POOL.y1-10-(poolIce()||Math.sin(t*2)>0?0:1);
  R(x,y,6,3,'#ffd23f');R(x+5,y-2,3,3,'#ffd23f');R(x+8,y-1,2,1,'#f2a03a');R(x+6,y-2,1,1,'#2a2430');}

/* ---------- in the garden: the duck opens the window ---------- */
const dvNear=(lx,ly)=>{const [x,y]=dvIdleAt();return Math.abs(lx-x)<11&&ly>y-10&&ly<y+7;};
const dvCan=()=>!(av.jump||av.hop||knock||fling||slide||passOf||tramp||drive||wsSeat!==null||mySeat!==null||fish||arr||hamOn||climb||fireSeat!==null);
/* a friend in this garden who plays and has nobody yet */
const dvHost=()=>livePeers().find(p=>p.scene==='garden'&&p.dv&&!p.dv[7]);
function dvTap(lx,ly){if(!dvNear(lx,ly)||!dvCan())return false;dvOpen();return true;}   /* gardenDown: true = the tap was for the game */
function dvItems(t){if(!dvOn()&&dvCan()&&!moving){const [x,y]=dvIdleAt();if(Math.hypot(av.x-x,av.y-y)<(dvHost()?170:62))ACTB.push([x+3,y-3,'dive',t]);}return [];}

/* ---------- the window ---------- */
const dvM=document.getElementById('dvM'),dvCan0=document.getElementById('dvCv'),dvG=dvCan0.getContext('2d'),dvTitle=document.getElementById('dvT'),dvEndEl=document.getElementById('dvEnd'),dvPts=document.getElementById('dvPts'),dvAgain=document.getElementById('dvAgain'),dvSeeds=document.getElementById('dvBar');
function dvOpen(){const h=dvHost();if(riding)dismount();if(gun)gunPut();av.target=null;for(const k in keys)keys[k]=false;
  dvLv=0;dvMood=skyState().night>.5?3:0;dvLeap=0;dvBits=[];dvM.classList.add('show');dvFit();dvSnd('quack',.5);buzz('tap');
  if(h){dv=null;dvFly=[];dvJ={peer:h.id,id:h.dv[0],k:0,h:0,wait:0,at:performance.now()};dvFollow(livePeers());}else dvStart();}
function dvClose(){dv=null;dvJ=null;dvFly=[];dvBits=[];lastPres='';dvM.classList.remove('show');}
const dvNew=(own,id)=>({own,id,ph:'grow',t:0,n:DV_SEEDS,st:[],lt:[],dh:0,hop:null,tn:0,mate:null,rp:0,win:-1,idle:0,pay:0});
function dvStart(){dv=dvNew(true,Math.random().toString(36).slice(2,8));dvFly=[];dvMarkT=0;lastPres='';dvSnd('grow');dvHud();}
function dvFit(){const dpr=devicePixelRatio||1,w=dvM.clientWidth,h=dvM.clientHeight;if(w<80)return;
  const k=Math.max(1,Math.floor(Math.min(w*dpr/130,h*dpr/270)+.001)),W=Math.ceil(w*dpr/k),H=Math.ceil(h*dpr/k),sat=Math.ceil(SAT*dpr/k),sab=Math.ceil(SAB*dpr/k);
  if(dvCan0.width!==W||dvCan0.height!==H){dvCan0.width=W;dvCan0.height=H;}dvCan0.style.width=W*k/dpr+'px';dvCan0.style.height=H*k/dpr+'px';dvG.imageSmoothingEnabled=false;
  const y1=H-sab-24,y0=y1-40,hw=Math.min(Math.floor(W/2)-5,96),cx=Math.floor(W/2);
  dvV={W,H,k:k/dpr,sat,cx,base:y0-7,x0:cx-hw,x1:cx+hw,y0,y1,key:W+'x'+H};dvArt={};dvSeeds.style.width=(DV_SEEDS*9+9)*dvV.k+'px';dvSeeds.style.height=17*dvV.k+'px';dvSeeds.style.bottom=(sab+3)*dvV.k+'px';}
addEventListener('resize',()=>{if(dvOn())dvFit();});
/* the seeds you still have, and what stands on the paper after a round */
let dvHudK='';
function dvHud(){if(!dv)return;const end=dv.ph==='end'&&dv.t>(dv.win<0?.7:1.1),key=[dv.n,dv.ph==='grow',end,dv.pay,dv.own].join();if(key===dvHudK)return;dvHudK=key;
  const w=DV_SEEDS*9+9,h=17,x=dvSeeds.getContext('2d');dvSeeds.width=w;dvSeeds.height=h;x.fillStyle='#2a2430';x.fillRect(1,0,w-2,h);x.fillRect(0,1,w,h-2);x.fillStyle='#fffdf7';x.fillRect(2,1,w-4,h-2);x.fillRect(1,2,w-2,h-4);
  for(let i=0;i<DV_SEEDS;i++)if(i<dv.n)x.drawImage(dvSeedCv(),5+i*9,5);else{x.fillStyle='#d9c4a3';x.fillRect(7+i*9,8,3,2);}
  dvSeeds.setAttribute('aria-label',dv.n+(dv.n===1?' seed left':' seeds left'));
  dvTitle.hidden=!(dv.ph==='grow'&&!dvLeap);dvEndEl.hidden=!end;dvPts.hidden=!dv.pay;dvPts.textContent='+'+dv.pay;dvAgain.hidden=!dv.own;}
dvAgain.onclick=()=>{if(!dv||!dv.own||dv.ph!=='end')return;dvSnd('tick',.3);dvStart();};
document.getElementById('dvX').onclick=()=>dvClose();

/* ---------- playing ---------- */
const dvPace=()=>Math.max(.75,1.3-.11*dvLv);   /* seconds for the mark from one end to the other: faster after every dive */
function dvMark(){const lo=8,hi=DV_H-6,k=(dvMarkT/dvPace())%2;return Math.round(lo+(hi-lo)*(k<1?k:2-k));}
const dvMyTurn=()=>!!dv&&(dv.own?!dv.mate||dv.tn===0:dv.tn===1&&!!dv.mate);
const dvSide=mine=>{const d=Math.min(Math.floor(dvV.W/2)-13,62);return [dvV.cx+(mine===dv.own?-d:d),dvV.base+2];};   /* the host stands left, the friend right */
const dvThrown=[0,0];   /* when each of the two threw last: they turn to the flower */
function dvAct(){   /* a tap or space: throw, or jump off the flower */
  if(!dvMyTurn()||dvJ&&dvJ.wait)return;
  if(dv.ph==='up'&&dv.n>0&&!dvFly.some(f=>f.me)){const h=dvMark();dvThrown[0]=performance.now();dvSnd('hop',.3);buzz('tap');
    if(dv.own)dvThrow(h,true);else{dvJ.k++;dvJ.h=h;dvJ.wait=performance.now();dvFly.push({h,t:0,me:true});lastPres='';}}
  else if(dv.ph==='top'&&dv.t>.25){buzz('tap');if(dv.own)dvJump();else{dvJ.k++;dvJ.h=-1;dvJ.wait=performance.now();lastPres='';}}}
function dvThrow(h,me){dv.n--;dv.idle=0;if(!me)dvThrown[1]=performance.now();if(dv.mate)dv.tn=1-dv.tn;dvFly.push({h,t:0,me});lastPres='';dvHud();}
const DV_FALL=.95,DV_RING=1.7,dvRingAt=p=>dvV.cx+Math.round(Math.sin(p)*DV_AMP);
function dvJump(){dv.ph='fall';dv.t=0;dv.idle=0;dvSnd('whee',.4);   /* where the ring is when the duck gets there decides */
  dv.win=Math.abs(dvRingAt(dv.rp+DV_FALL*DV_RING)-dvV.cx)<=DV_HIT?1:0;lastPres='';}
/* the leaf the duck hops to next: the highest one in reach, or the flower */
function dvNext(d){if(DV_H-d.dh<=DV_REACH)return DV_H;let b=0;for(const s of d.st){const h=Math.abs(s);if(h>d.dh+3&&h<=d.dh+DV_REACH&&h>b)b=h;}return b;}
function dvPos(h){const b=dvV.base;   /* where the duck stands at height h */
  if(!h)return [dvX(b)+13,b+2,-1];if(h>=DV_H)return [dvX(b-DV_H),b-DV_H-8,1];
  const s=dv.st.find(v=>Math.abs(v)===h)||h,d=s>0?1:-1;return [dvX(b-h)+d*11,b-h-1,-d];}
function dvPay(){const pts=4+dv.n+(dv.win===1?4:0);   /* seeds left count; three paid dives a day, like Serve */
  const k='garden-dive-'+(myId||'me');let o=null;try{o=JSON.parse(localStorage.getItem(k));}catch(e){}const n=o&&o.d===srvToday()?o.n|0:0;
  if(n<DV_DAY){try{localStorage.setItem(k,JSON.stringify({d:srvToday(),n:n+1}));}catch(e){}earnCoins(pts);dv.pay=pts;}}
const dvPuff=(n,x,y,C,v,up)=>{for(let i=0;i<n;i++)dvBits.push({x:x+Math.random()*16-8,y,vx:(Math.random()-.5)*v,vy:-up*(.4+Math.random()*.6),t:.5+Math.random()*.4,c:C[i%C.length]});};
function dvLand(){const x=dvV.cx,y=dvRingY(),ice=poolIce();dv.ph='end';dv.t=0;dv.rx=dvRingAt(dv.rp);lastPres='';
  dvPuff(dv.win===1?34:18,x,y,ice?['#ffffff','#eef3f2']:['#ffffff','#9fc4ef','#7fb2e8'],ice?70:90,ice?60:110);dvSnd(ice?'drop':'splash');
  if(dv.win===1)for(let i=0;i<5;i++)dvBits.push({x:x-16+i*8,y:y-14-Math.random()*8,vx:0,vy:-16-Math.random()*8,t:1.5,heart:true});
  dvLv=Math.min(5,dvLv+1);dvLeap++;dvSnd('yay',.8);buzz('double');dvPay();}
function dvTick(dt){if(!dvOn())return;
  if(scene!=='garden'){dvClose();return;}
  const L=livePeers();if(dvJ)dvFollow(L);if(!dv){if(!dvOn())return;dvDraw(0);return;}
  dv.t+=dt;dvMarkT+=dt;dv.rp+=dt*DV_RING;
  dvBits=dvBits.filter(b=>{b.t-=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;if(!b.heart)b.vy+=220*dt;return b.t>0;});
  dvFly=dvFly.filter(f=>{f.t+=dt/.3;if(f.t<1)return true;if(dv.own){let h=f.h;while(dv.st.some(s=>Math.abs(s)===h))h++;dv.st.push((dv.st.length%2?1:-1)*h);lastPres='';}
    dvSnd('pluck');dvPuff(5,dvX(dvV.base-f.h),dvV.base-f.h,['#8fd17c','#4f9e43'],50,40);return false;});
  /* the duck on its way */
  if(dv.hop){dv.hop.t+=dt/.34;if(dv.hop.t>=1){dv.hop=null;if(dv.dh>=DV_H&&dv.ph==='up'){dv.ph='top';dv.t=0;dvSnd('quack',.6);}}}
  else if(dv.own&&dv.ph==='up'){const n=dvNext(dv);if(n>dv.dh)dvHop(n);}
  if(dv.ph==='grow'&&dv.t>.9){dv.ph='up';dv.t=0;dvMarkT=0;}
  if(dv.ph==='fall'&&dv.t>=DV_FALL)dvLand();
  if(dv.own)dvOwnTick(dt,L);
  dvHud();dvDraw(performance.now()/1000);}
function dvHop(h){dv.hop={from:dv.dh,t:0};dv.dh=h;dvSnd('hop',.45);lastPres='';}
function dvOwnTick(dt,L){
  /* the friend who throws with me */
  const m=L.find(p=>p.scene==='garden'&&p.dj&&p.dj[0]===dv.id&&(!dv.mate||p.id===dv.mate));
  if(m&&!dv.mate){dv.mate=m.id;dv.mk=m.dj[1];lastPres='';}else if(!m&&dv.mate){dv.mate=null;dv.tn=0;lastPres='';}
  if(m&&m.dj[1]!==dv.mk){dv.mk=m.dj[1];if(dv.tn===1){if(dv.ph==='up'&&dv.n>0&&m.dj[2]>=0)dvThrow(clamp(m.dj[2],8,DV_H-6),false);else if(dv.ph==='top')dvJump();}}
  dv.idle+=dt;if(dv.mate&&dv.idle>8&&(dv.ph==='up'||dv.ph==='top')){dv.tn=1-dv.tn;dv.idle=0;lastPres='';}   /* somebody dreams: the other one goes on */
  if(dv.ph==='up'&&!dv.n&&!dvFly.length&&!dv.hop&&dvNext(dv)<=dv.dh){dv.ph='end';dv.t=0;dvLv=0;dvHop(0);dvSnd('quack',.4);}}

/* ---------- a friend's round ---------- */
const dvSend=()=>dv&&dv.own&&scene==='garden'?[dv.id,DV_PH.indexOf(dv.ph),dv.n,dv.dh,dv.tn,Math.round(dv.rp*100)%628,dv.win,dv.mate?String(dv.mate):''].concat(dv.st):undefined;
const dvSendJ=()=>dvJ&&scene==='garden'?[dvJ.id,dvJ.k,dvJ.h]:undefined;
/* what another player sends is checked before it is used (livePeers) */
function dvRead(o,q){const I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,id=v=>typeof v==='string'&&/^[a-z0-9]{1,8}$/.test(v),g0=q.s==='g',a=q.dv,j=q.dj;
  o.dv=g0&&Array.isArray(a)&&a.length>=8&&a.length<=8+DV_SEEDS&&id(a[0])&&I(a[1],0,4)&&I(a[2],0,DV_SEEDS)&&I(a[3],0,DV_H)&&I(a[4],0,1)&&I(a[5],0,628)&&I(a[6],-1,1)&&typeof a[7]==='string'&&a[7].length<=80&&a.slice(8).every(v=>I(v,-DV_H-12,DV_H+12)&&v)?a:null;
  o.dj=g0&&Array.isArray(j)&&j.length===3&&id(j[0])&&I(j[1],0,9999)&&I(j[2],-1,DV_H)?j:null;}
function dvFollow(L){const p=L.find(q=>q.id===dvJ.peer&&q.scene==='garden'),a=p&&p.dv;
  if(!a||a[7]&&a[7]!==String(myPeer())){dvClose();return;}   /* the friend stopped, or somebody else was quicker */
  if(!dv||dv.id!==a[0]){const s=dvNew(false,a[0]);s.ph=DV_PH[a[1]]==='end'?'end':a[1]?'up':'grow';s.dh=a[3];s.rp=a[5]/100;s.win=a[6];s.rx=dvRingAt(s.rp);dv=s;dvFly=[];dvJ.id=a[0];dvJ.wait=0;lastPres='';if(s.ph==='grow')dvSnd('grow');}
  const ph=DV_PH[a[1]];dv.n=a[2];if(dv.tn!==a[4]){dv.tn=a[4];dvMarkT=0;if(dv.tn===1)dvThrown[1]=performance.now();}dv.st=a.slice(8);dv.mate=a[7]?p.id:null;
  if(dvJ.wait&&(dv.tn===0||performance.now()-dvJ.wait>2500))dvJ.wait=0;
  if(a[3]!==dv.dh&&!dv.hop&&ph!=='fall')dvHop(a[3]);
  if(ph==='fall'&&dv.ph!=='fall'&&dv.ph!=='end'){dv.ph='fall';dv.t=0;dv.rp=a[5]/100;dv.win=a[6];dv.hop=null;dv.dh=DV_H;}
  else if(ph==='end'&&a[6]<0&&dv.ph!=='end'){dv.ph='end';dv.t=0;dvLv=0;}
  else if(ph==='up'&&dv.ph==='grow'){dv.ph='up';dv.t=0;}
  else if(ph==='top'&&dv.ph==='up'&&!dv.hop&&dv.dh>=DV_H){dv.ph='top';dv.t=0;}}

/* ---------- drawing ---------- */
let dvArt={};
function dvEll(x,cx,cy,rx,ry,c){x.fillStyle=c;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));x.fillRect(Math.round(cx)-w,Math.round(cy)+dy,2*w+1,1);}}
/* everything that stands still, painted once per time of day and window */
function dvBack(m,ice){const key=m+(ice?'i':'');if(dvArt[key])return dvArt[key];
  const V=dvV,gy=V.base-26,w=beeWorld(m,V.W,gy+BEE_GROUND,V.sat),G=BEE_SKIES[m].gr,c=beeCv(V.W,V.H),x=c.getContext('2d'),r=rng(17),run=(s,o,y)=>{for(let a=-(o%s.width);a<V.W;a+=s.width)x.drawImage(s,a,y);};
  x.drawImage(w.sky,0,0);run(w.far,30,gy-66);run(w.hill,190-V.cx+300,gy-52);run(w.bush,40,gy-20);
  beeR(x,0,gy,V.W,V.H-gy,G[1]);run(w.ground,60,gy-6);beeR(x,0,gy+8,V.W,V.H-gy,G[1]);beeR(x,0,V.y1+10,V.W,V.H,G[2]);
  for(let a=0;a<V.W;a+=3+Math.floor(r()*7))beeR(x,a,V.y1+9-Math.floor(r()*2),2,3,r()<.5?G[1]:G[2]);
  for(let i=0;i<V.W*(V.H-gy)/420;i++){const a=Math.floor(r()*V.W),b=gy+14+Math.floor(r()*(V.H-gy-16)),d=b>V.y1+9;beeR(x,a,b,1,2,G[d?3:2]);beeR(x,a+2,b-1,1,3,G[d?3:2]);}
  /* the pool: a light stone rim with stepped corners, tiles, water or ice */
  const {x0,x1,y0,y1}=V,pw=x1-x0,box=(d,col)=>{const h=y1-y0-2*d;beeR(x,x0+d+3,y0+d,pw-2*d-6,h,col);beeR(x,x0+d+1,y0+d+1,pw-2*d-2,h-2,col);beeR(x,x0+d,y0+d+3,pw-2*d,h-6,col);},N=m===3,rim=N?['#8fa0d6','#7a90c2']:['#eef3f2','#cfd6da'],wa=ice?['#cfd6da','#eef3f2','#9fc4ef']:N?['#1f3fa8','#2f7590','#7a90c2']:['#4b9bd6','#7fb2e8','#9fc4ef'];
  beeR(x,x0+3,y1,pw-6,3,G[3]);box(-1,'#2a2430');box(0,rim[1]);beeR(x,x0+3,y0+1,pw-6,4,rim[0]);beeR(x,x0+1,y0+3,4,y1-y0-6,rim[0]);
  for(let a=x0+14;a<x1-8;a+=14){beeR(x,a,y0+1,1,4,rim[1]);beeR(x,a,y1-5,1,4,rim[0]);}
  box(6,'#2a2430');box(7,wa[0]);beeR(x,x0+9,y0+8,pw-18,4,N?'#17132e':ice?'#9fc4ef':'#1f3fa8');for(let a=x0+13;a<x1-10;a+=8)beeR(x,a,y0+8,1,4,wa[0]);beeR(x,x0+9,y0+12,pw-18,1,wa[2]);
  if(ice)for(const [a,b,l] of [[.16,17,16],[.62,15,22],[.3,28,12],[.74,27,14]]){for(let i=0;i<l;i+=2)beeR(x,x0+pw*a+i,y0+b+((l-i)>>2),2,1,'#ffffff');}
  return dvArt[key]={c,clouds:w.clouds,wa,x0:x0+10,x1:x1-10};}
function dvDuckPut(x,y,fly,s){dvG.drawImage(dvDuckCv(fly?1:0,poolIce()?1:0,s),Math.round(x)-9,Math.round(y)-17);}
function dvWater(A,t,front){if(poolIce())return;for(let i=0;i<9;i++){const b=dvV.y0+15+(i*7)%15,w=A.x1-A.x0-14,a=A.x0+((i*37+Math.floor(t*(2+i%3)))%w);if((b>dvRingY()+3)===front)beeR(dvG,a,b,7+i%4*2,1,A.wa[1+i%2]);}}
function dvPerson(mine,t){const [x,y]=dvSide(mine),p=mine?null:livePeers().find(q=>q.id===(dvJ?dvJ.peer:dv.mate));if(!mine&&!p)return;
  const thr=performance.now()-dvThrown[mine?0:1]<260,joy=dv.ph==='end'&&dv.win>=0&&dv.t<1.6;
  drawAvatar(dvG,x,y-(joy?Math.round(Math.abs(Math.sin(t*9))*4):0),mine?me().look:p.look,{back:thr,cheer:joy,frame:0,t,blink:(t+(mine?0:1.7))%4<.12});
  if(dv.mate&&dvMyTurn()===mine&&(dv.ph==='up'||dv.ph==='top')){const b=y-38-(Math.sin(t*5)>0?1:0);dvG.drawImage(dvSeedCv(),x-3,b);}}   /* a seed over the head: this one throws */
function dvDraw(t){const x=dvG,V=dvV,b=V.base,ice=poolIce(),A=dvBack(dvMoodNow(),ice);x.drawImage(A.c,0,0);
  if(!dv)return;
  A.clouds.forEach((c,i)=>{const s=V.W+80;for(let q=0;q<Math.ceil(s/170);q++)x.drawImage(c,Math.round(((i*78+q*170+t*(2+i))%s)-50),V.sat+44+i*30+q%2*12);});
  const k=dv.ph==='grow'?1-Math.pow(1-clamp(dv.t/.8,0,1),3):1,Hn=Math.round(DV_H*k);
  dvEll(x,dvX(b),b+1,12,3,BEE_SKIES[dvMoodNow()].gr[2]);
  dv.st.forEach((s,i)=>{const h=Math.abs(s),d=s>0?1:-1,born=dv.lt[i]=dv.lt[i]||t;x.drawImage(dvLeafCv(t-born<.1?0:1,d),d>0?dvX(b-h):dvX(b-h)-21,b-h-4);});
  const cv=dvStalkCv(DV_H);x.drawImage(cv,0,0,44,DV_TOPH+Hn+1,V.cx-22,b-Hn-DV_TOPH,44,DV_TOPH+Hn+1);
  dvPerson(true,t);if(dv.mate)dvPerson(false,t);
  /* the light part of the stalk = as far as the duck can hop, and the mark */
  if(dv.ph==='up'){for(let h=dv.dh+4;h<=Math.min(DV_H-4,dv.dh+DV_REACH);h++)beeR(x,dvX(b-h)-1,b-h,2,1,'#f6ead2');
    if(dvMyTurn()&&dv.n>0&&!(dvJ&&dvJ.wait)&&!dvFly.some(f=>f.me)){const m=dvMark(),a=dvX(b-m);beeR(x,a-6,b-m,3,2,'#fffdf7');beeR(x,a+4,b-m,3,2,'#fffdf7');
      if(dvPos(dv.dh)[2]>0){x.save();x.translate(a+16,0);x.scale(-1,1);x.drawImage(dvMarkCv(),0,b-m-4);x.restore();}else x.drawImage(dvMarkCv(),a-15,b-m-4);}}   /* on the side where the duck isn't */
  dvWater(A,t,false);dvRingDraw(t);dvWater(A,t,true);if(!(dv.ph==='end'&&dv.win>=0))dvDuck(t);
  dvFly.forEach(f=>{const [px,py]=dvSide(f.me),x1=dvX(b-f.h),y1=b-f.h,q=f.t;x.drawImage(dvSeedCv(),Math.round(px+(x1-px)*q)-3,Math.round(py-16+(y1-py+16)*q-Math.sin(Math.PI*q)*12)-3);});
  dvBits.forEach(q=>{if(q.heart)x.drawImage(dvHeartCv(),Math.round(q.x)-4,Math.round(q.y)-4);else beeR(x,q.x,q.y,q.t>.35?2:1,q.t>.35?2:1,q.c);});}
const dvMoodNow=()=>(dvMood+(dv&&dv.ph==='end'&&dv.win>=0?Math.max(0,dvLeap-1):dvLeap))%BEE_SKIES.length;   /* the next round starts at another time of day */
/* the ring in the water (or the heap of snow on the ice), and the duck once it is in */
function dvRingDraw(t){const x=dvG,ice=poolIce(),end=dv.ph==='end'&&dv.win>=0,rx=end?dv.rx:dvRingAt(dv.rp),ry=dvRingY()+(ice||Math.sin(t*2)>0?0:1);
  if(ice)x.drawImage(dvHeapCv(),rx-16,ry-9);
  else{dvEll(x,rx,ry+2,14,5,'#1f3fa8');dvEll(x,rx,ry,14,6,'#2a2430');dvEll(x,rx,ry,13,5,'#e8506c');dvEll(x,rx,ry-1,13,4,'#f4a7b9');for(const [a,c,w] of [[-13,-2,5],[9,-2,5],[-3,-5,6],[-3,3,6]])beeR(x,rx+a,ry+c,w,2,'#fffdf7');dvEll(x,rx,ry,7,2,'#2a2430');dvEll(x,rx,ry,6,1,'#4b9bd6');}
  if(!end)return;
  const swim=(a,y,bot,s,fly)=>{x.save();x.beginPath();x.rect(a-14,y-40,28,bot);x.clip();dvDuckPut(a,y,fly,s);x.restore();};
  if(dv.win===1){swim(rx,ice?ry-1:ry+3+(Math.sin(t*4)>0?0:1),ice?40:36,1);if(!ice){beeR(x,rx-8,ry+2,17,2,'#e8506c');beeR(x,rx-3,ry+2,6,2,'#fffdf7');}return;}
  const d=rx>dvV.cx?-1:1,a=dvV.cx+d*Math.round(16*(1-Math.exp(-dv.t*3)));   /* beside it: up it comes and paddles off */
  if(ice)dvDuckPut(a,ry+3,dv.t<.7,d);else if(dv.t>.25){swim(a,ry+5,37,d);beeR(x,a-8,ry+2,16,1,'#9fc4ef');}}
function dvDuck(t){const cx=dvV.cx,ry=dvRingY();
  if(dv.ph==='fall'){const k=clamp(dv.t/DV_FALL,0,1),[x0,y0]=dvPos(DV_H),y1=ry-(poolIce()&&dv.win===1?6:0);dvDuckPut(x0+(cx-x0)*k+Math.sin(Math.PI*k)*24,y0+(y1-y0)*k*k-58*(k-k*k),true,1);return;}   /* a little hop up, then down */
  const [x1,y1,s1]=dvPos(dv.dh);
  if(dv.hop){const [x0,y0]=dvPos(dv.hop.from),k=clamp(dv.hop.t,0,1);dvDuckPut(x0+(x1-x0)*k,y0+(y1-y0)*k-Math.sin(Math.PI*k)*9,true,x1>=x0?1:-1);}
  else dvDuckPut(x1,y1-(dv.ph==='top'&&Math.floor(t*4)%2?1:0),false,s1);}

/* taps and keys: anywhere on the picture */
dvM.addEventListener('pointerdown',e=>{if(!e.isPrimary||e.target.closest('button'))return;e.preventDefault();dvAct();});
dvM.addEventListener('contextmenu',e=>e.preventDefault());
addEventListener('keydown',e=>{if(!dvOn())return;const k=e.key.toLowerCase();
  if(k===' '||k==='enter'||k==='e'){if(e.target.id==='dvX'&&k!=='e')return;e.preventDefault();e.stopImmediatePropagation();if(e.repeat)return;if(!dvEndEl.hidden)dvAgain.onclick();else dvAct();}
  else if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();dvClose();}
  else if(/^arrow|^[wasd]$/.test(k)){e.preventDefault();e.stopImmediatePropagation();}},true);
/* tests: what is going on, and where the duck is on the screen */
window.__dive=()=>dvOn()&&dv?{own:dv.own,ph:dv.ph,n:dv.n,dh:dv.dh,H:DV_H,st:dv.st.slice(),win:dv.win,tn:dv.tn,mate:!!dv.mate,mine:dvMyTurn(),mark:dvMark(),ring:dvRingAt(dv.rp+DV_FALL*DV_RING)-dvV.cx,busy:!!(dvFly.length||dv.hop),leaps:dvLeap,pay:dv.pay}:null;
window.__diveSpot=()=>{const [x,y]=dvIdleAt();return window.__garden(x,y-1);};
window.__diveMood=n=>{dvMood=n;dvLeap=0;};
