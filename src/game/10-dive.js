/* ================= Duck Dive: the little game at the pool (Sisi, 25 Dec 2026) =================
   Tap the pool's duck: a giant flower grows behind the pool. A mark glides up and down its stalk; a tap throws one of twelve
   seeds there and a leaf grows. The duck hops from leaf to leaf (only as far as `DV_REACH`, the light part of the stalk),
   and from the flower it jumps into the pool, best into the swim ring (frozen pool: a heap of snow). Then the flower goes
   away again. It is played in the garden itself, everything stands relative to POOL (you can drag the pool).
   With a friend: whoever tapped the duck runs the round (`dv.own`) and sends it in presence `dv`; everybody in the garden
   sees it. A friend who taps the flower throws every second seed, their throws come back in presence `dj`. Nothing is stored. */
const DV_SEEDS=12,DV_REACH=25,DV_H=140,DV_DAY=3,DV_PH=['grow','up','top','fall','end'];
let dv=null,dvJ=null,dvGo=null,dvLv=0,dvFly=[],dvMarkT=0,dvEnd=0;   /* dvJ: the round I help with {id,k,h}; dvGo: on my way to play */
const dvBase=()=>POOL.y0-8,dvX=y=>POOL.x0+28+Math.round(Math.sin((dvBase()-y)/26)*4),dvRingY=()=>POOL.y1-11,dvLandX=()=>Math.round((POOL.x0+POOL.x1)/2);
const dvOn=()=>!!dv,dvPlays=()=>!!(dv&&dv.own||dvJ&&dv&&dv.id===dvJ.id);
const dvSnd=(k,a)=>{try{Sfx[k](a);}catch(e){}};
const dvStandX=()=>POOL.x0-(dvJ?46:30),dvStandY=()=>gsty().fence==='lattice'?POOL.y0-6:POOL.y1-6;   /* the moon gate's roof would cover you */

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
function dvDuckPut(x,y,fly,s){if(skyState().night>.3)nightLight(x,y-8,14);X.drawImage(dvDuckCv(fly?1:0,poolIce()?1:0,s),Math.round(x)-9,Math.round(y)-17);}
/* styles whose pool has no duck of its own get the same little one */
const dvBare=()=>['gsneon','gsgoth','gszh','gssafari','gswinter'].includes(gsty().id)||['savanna','neon'].includes(gsty().deck);
const dvIdleAt=()=>poolIce()&&!dvBare()&&pdk?[Math.round(pdk.x)+3,POOL.y1-12]:[POOL.x0+18,POOL.y1-10];
function dvIdleDuck(t){if(dv||!dvBare())return;const x=POOL.x0+14,y=POOL.y1-10-(poolIce()||Math.sin(t*2)>0?0:1);
  R(x,y,6,3,'#ffd23f');R(x+5,y-2,3,3,'#ffd23f');R(x+8,y-1,2,1,'#f2a03a');R(x+6,y-2,1,1,'#2a2430');}

/* ---------- starting, joining, stopping ---------- */
const dvNear=(lx,ly)=>{const [x,y]=dvIdleAt();return Math.abs(lx-x)<11&&ly>y-10&&ly<y+7;};
const dvOnFlower=(lx,ly)=>dv&&Math.abs(lx-dvX(ly))<20&&ly<dvBase()+4&&ly>dvBase()-dv.H-DV_TOPH;
const dvCan=()=>!(av.jump||av.hop||knock||fling||slide||passOf||tramp||drive||wsSeat!==null||mySeat!==null||fish||arr||hamOn||climb||fireSeat!==null);
function dvTap(lx,ly){   /* gardenDown: true = the tap was for the game */
  if(dv?!(!dv.own&&!dv.mate&&!dvJ&&dv.ph==='up'&&(dvOnFlower(lx,ly)||dvNear(lx,ly))):!dvNear(lx,ly))return false;
  if(!dvCan())return false;if(riding)dismount();if(gun)gunPut();dvSnd('quack',.5);buzz('tap');
  const join=dv?dv.id:null;dvGo={join,at:performance.now()};if(join)dvJ={id:join,k:0,h:0,walk:true};
  const x=dvStandX(),y=dvStandY();if(join)dvJ=null;
  const there=()=>{if(!dvGo)return;dvGo=null;if(join){if(dv&&dv.id===join&&!dv.mate){dvJ={id:join,k:0,h:0};dvStart2();}}else if(!dv)dvStart();};
  if(av.swim)av.target={x,y,onArrive:there};else gGo(x,y,there);return true;}
function dvStart(){const H1=Math.round(clamp(Math.min(dvBase()-70,H-104),84,DV_H));
  dv={own:true,id:Math.random().toString(36).slice(2,8),H:H1,ph:'grow',t:0,n:DV_SEEDS,st:[],dh:0,hop:null,tn:0,mate:null,rp:0,win:-1,idle:0};dvStart2();dvSnd('grow');}
function dvStart2(){av.target=null;av.moving=false;av.run=false;av.dir=1;dvMarkT=0;dvFly=[];scrollFling=null;lastPres='';dvHud();}
function dvStop(){if(dvJ){dvJ=null;}else if(dv&&dv.own){dv=null;dvEnd=0;}dvGo=null;dvFly=[];lastPres='';browseY=null;dvHud();}

/* ---------- the bar with the seeds, and the × ---------- */
const dvBar=document.createElement('canvas'),dvXB=document.createElement('button');let dvBarK='';
dvBar.id='dvBar';dvBar.setAttribute('role','img');dvXB.id='dvX';dvXB.type='button';dvXB.setAttribute('aria-label','Close');
dvXB.appendChild(dvCv('x',11,11,P=>{for(let i=0;i<7;i++){P(1+i,1+i,2,2,'#fffdf7');P(7-i,1+i,2,2,'#fffdf7');}}));
dvBar.hidden=dvXB.hidden=true;document.body.append(dvBar,dvXB);dvXB.onclick=()=>{dvSnd('tick',.3);dvStop();};
function dvHud(){const on=dvPlays(),n=on?dv.n:0,key=on?n+'/'+S:'';if(key===dvBarK)return;dvBarK=key;document.body.classList.toggle('dvplay',on);dvBar.hidden=dvXB.hidden=!on;if(!on)return;
  const w=DV_SEEDS*9+9,h=17,x=dvBar.getContext('2d');dvBar.width=w;dvBar.height=h;x.fillStyle='#2a2430';x.fillRect(1,0,w-2,h);x.fillRect(0,1,w,h-2);x.fillStyle='#fffdf7';x.fillRect(2,1,w-4,h-2);x.fillRect(1,2,w-2,h-4);
  for(let i=0;i<DV_SEEDS;i++)if(i<n)x.drawImage(dvSeedCv(),5+i*9,5);else{x.fillStyle='#d9c4a3';x.fillRect(7+i*9,8,3,2);}
  dvBar.setAttribute('aria-label',n+(n===1?' seed left':' seeds left'));dvBar.style.width=w*S+'px';dvBar.style.height=h*S+'px';dvBar.style.left=Math.round((innerWidth-w*S)/2)+'px';
  const c=dvXB.firstChild;c.style.width=c.style.height=11*S+'px';}

/* ---------- playing ---------- */
const dvPace=()=>Math.max(.75,1.3-.11*dvLv);   /* seconds for the mark from one end to the other: faster after every dive */
function dvMark(){const lo=8,hi=dv.H-6,k=(dvMarkT/dvPace())%2;return Math.round(lo+(hi-lo)*(k<1?k:2-k));}
const dvMyTurn=()=>dvPlays()&&(dv.own?!dv.mate||dv.tn===0:dv.tn===1);
function dvAct(){   /* a tap or space: throw, or jump off the flower */
  if(!dvPlays()||!dvMyTurn()||dvJ&&dvJ.wait)return;
  if(dv.ph==='up'&&dv.n>0&&!dvFly.some(f=>f.me)){const h=dvMark();av.back=true;av.backHold=performance.now()+260;dvSnd('hop',.3);buzz('tap');
    if(dv.own)dvThrow(h,av.x,av.y,true);else{dvJ.k++;dvJ.h=h;dvJ.wait=performance.now();dvFly.push({x:av.x+5,y:av.y-16,h,t:0,me:true,show:true});lastPres='';}}
  else if(dv.ph==='top'&&dv.t>.25){buzz('tap');if(dv.own)dvJump();else{dvJ.k++;dvJ.h=-1;dvJ.wait=performance.now();lastPres='';}}}
function dvThrow(h,x,y,me){dv.n--;dv.idle=0;if(dv.mate)dv.tn=1-dv.tn;dvFly.push({x:x+5,y:y-16,h,t:0,me});lastPres='';dvHud();}
function dvJump(){dv.ph='fall';dv.t=0;dv.idle=0;dv.win=0;dvSnd('whee',.4);
  /* where the ring is when the duck gets there decides */
  if(Math.abs(dvRingAt(dv.rp+DV_FALL*DV_RING)-dvLandX())<=5)dv.win=1;lastPres='';}
const DV_FALL=.95,DV_RING=1.7,dvRingAt=p=>dvLandX()+Math.round(Math.sin(p)*11);
/* the leaf the duck hops to next: the highest one in reach, or the flower */
function dvNext(d){if(d.H-d.dh<=DV_REACH)return d.H;let b=0;for(const s of d.st){const h=Math.abs(s);if(h>d.dh+3&&h<=d.dh+DV_REACH&&h>b)b=h;}return b;}
function dvPos(h){   /* where the duck stands at height h */
  if(!h)return [dvX(dvBase())+11,dvBase()+1,-1];if(h>=dv.H)return [dvX(dvBase()-dv.H),dvBase()-dv.H-8,1];
  const s=dv.st.find(v=>Math.abs(v)===h)||h,d=s>0?1:-1;return [dvX(dvBase()-h)+d*11,dvBase()-h-1,-d];}
function dvPay(){const pts=4+dv.n+(dv.win===1?4:0);   /* seeds left count; three paid dives a day, like Serve */
  const k='garden-dive-'+(myId||'me');let o=null;try{o=JSON.parse(localStorage.getItem(k));}catch(e){}const n=o&&o.d===srvToday()?o.n|0:0;
  if(n<DV_DAY){try{localStorage.setItem(k,JSON.stringify({d:srvToday(),n:n+1}));}catch(e){}earnCoins(pts,dvLandX(),dvRingY()-12);}}
function dvLand(){const x=dvLandX(),y=dvRingY(),ice=poolIce();dv.ph='end';dv.t=0;lastPres='';
  if(ice){dvSnd('drop');for(let i=0;i<(dv.win===1?22:8);i++)spawn({kind:'powder',x:x+Math.random()*16-8,y:y-4,vx:(Math.random()-.5)*60,vy:-20-Math.random()*34,floor:y+4,life:.8});}
  else splash(x,y,dv.win===1?30:20);
  if(dv.win===1)for(let i=0;i<4;i++)spawn({kind:'heart',x:x-10+i*7,y:y-14-Math.random()*6,vy:-12,life:1.3});
  if(dvPlays()){dvLv=dvLv<5?dvLv+1:5;dvSnd('yay',.8);buzz('double');dvPay();}}
function dvTick(dt){
  if(scene!=='garden'){if(dv||dvJ||dvGo){dv=null;dvJ=null;dvGo=null;dvFly=[];lastPres='';dvHud();}return;}
  if(dvGo&&(performance.now()-dvGo.at>15000||!av.target&&performance.now()-dvGo.at>400))dvGo=null;
  const L=livePeers();dvFollow(L);if(!dv){dvHud();return;}
  dv.t+=dt;dvMarkT+=dt;dv.rp+=dt*DV_RING;
  dvFly=dvFly.filter(f=>{f.t+=dt/.3;if(f.t<1)return true;if(dv.own){let h=f.h;while(dv.st.some(s=>Math.abs(s)===h))h++;
      dv.st.push((dv.st.length%2?1:-1)*h);lastPres='';}
    dvSnd('pluck');for(let i=0;i<4;i++)spawn({kind:'leaf',x:dvX(dvBase()-f.h)+Math.random()*10-5,y:dvBase()-f.h,vy:6,vx:(Math.random()-.5)*20,life:.6});return false;});
  /* the duck on its way */
  if(dv.hop){dv.hop.t+=dt/.34;if(dv.hop.t>=1){dv.hop=null;if(dv.dh>=dv.H&&dv.ph==='up'){dv.ph='top';dv.t=0;dvSnd('quack',.6);}}}
  else if(dv.own&&dv.ph==='up'){const n=dvNext(dv);if(n>dv.dh)dvHop(n);}
  if(dv.ph==='grow'&&dv.t>.9){dv.ph='up';dv.t=0;dvMarkT=0;}
  if(dv.ph==='fall'&&dv.t>=DV_FALL)dvLand();
  if(dv.own)dvOwnTick(dt,L);
  if(dvPlays()){av.target=null;av.moving=false;av.vx=av.vy=0;for(const k in keys)keys[k]=false;
    if(!dvCan()||Math.hypot(av.x-dvStandX(),av.y-dvStandY())>60){dvStop();return;}
    const mid=dvBase()-dv.H-DV_TOPH,goal=clamp((mid+POOL.y1+26)/2+OY-H/2,0,Math.max(0,TH-H));browseY=camY+=Math.abs(goal-camY)<.5?goal-camY:(goal-camY)*Math.min(1,dt*7);}
  dvHud();}
function dvHop(h){dv.hop={from:dv.dh,t:0};dv.dh=h;dvSnd('hop',.45);lastPres='';}
function dvOwnTick(dt,L){
  /* the friend who throws with me */
  const m=L.find(p=>p.scene==='garden'&&p.dj&&p.dj[0]===dv.id&&(!dv.mate||p.id===dv.mate));
  if(m&&!dv.mate){dv.mate=m.id;dv.mk=m.dj[1];lastPres='';}else if(!m&&dv.mate){dv.mate=null;dv.tn=0;lastPres='';}
  if(m&&m.dj[1]!==dv.mk){dv.mk=m.dj[1];if(dv.tn===1){if(dv.ph==='up'&&dv.n>0&&m.dj[2]>=0)dvThrow(clamp(m.dj[2],8,dv.H-6),m.x,m.y,false);else if(dv.ph==='top')dvJump();}}
  dv.idle+=dt;if(dv.mate&&dv.idle>8&&(dv.ph==='up'||dv.ph==='top')){dv.tn=1-dv.tn;dv.idle=0;lastPres='';}   /* somebody dreams: the other one goes on */
  if(dv.ph==='up'&&!dv.n&&!dvFly.length&&!dv.hop&&dvNext(dv)<=dv.dh){dv.ph='end';dv.t=0;dvLv=0;dvHop(0);dvSnd('quack',.4);}
  if(dv.ph==='end'&&dv.t>(dv.win<0?1.2:2.1)){dvStop();}}

/* ---------- a friend's round ---------- */
const dvSend=()=>dv&&dv.own&&scene==='garden'?[dv.id,DV_PH.indexOf(dv.ph),dv.n,dv.dh,dv.tn,Math.round(dv.rp*100)%628,dv.win,dv.H,dv.mate?1:0].concat(dv.st):undefined;
const dvSendJ=()=>dvJ&&scene==='garden'?[dvJ.id,dvJ.k,dvJ.h]:undefined;
/* what another player sends is checked before it is used (livePeers) */
function dvRead(o,q){const I=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b,id=v=>typeof v==='string'&&/^[a-z0-9]{1,8}$/.test(v),g0=q.s==='g',a=q.dv,j=q.dj;
  o.dv=g0&&Array.isArray(a)&&a.length>=9&&a.length<=9+DV_SEEDS&&id(a[0])&&I(a[1],0,4)&&I(a[2],0,DV_SEEDS)&&I(a[3],0,DV_H)&&I(a[4],0,1)&&I(a[5],0,628)&&I(a[6],-1,1)&&I(a[7],84,DV_H)&&I(a[8],0,1)&&a.slice(9).every(v=>I(v,-DV_H-12,DV_H+12)&&v)?a:null;
  o.dj=g0&&Array.isArray(j)&&j.length===3&&id(j[0])&&I(j[1],0,9999)&&I(j[2],-1,DV_H)?j:null;}
function dvFollow(L){
  const P=L.filter(p=>p.scene==='garden'&&p.dv).sort((a,b)=>String(a.id)<String(b.id)?-1:1)[0];
  if(dv&&dv.own){if(P&&String(P.id)<String(myPeer())){dvStop();}else return;}   /* two started at once: the lower id keeps it */
  if(!P){if(dv){dv=null;dvFly=[];if(dvJ){dvJ=null;browseY=null;}lastPres='';}return;}
  const a=P.dv;if(!dv||dv.id!==a[0]){dv={own:false,id:a[0],H:a[7],ph:DV_PH[a[1]],t:a[1]?1:0,n:a[2],st:[],dh:a[3],hop:null,tn:a[4],mate:null,rp:a[5]/100,win:a[6]};if(dvJ&&dvJ.id!==a[0])dvJ=null;}
  const ph=DV_PH[a[1]];dv.n=a[2];if(dv.tn!==a[4]){dv.tn=a[4];dvMarkT=0;}dv.st=a.slice(9);dv.mate=a[8]?1:null;
  if(dvJ&&dvJ.wait&&(dv.tn===0||performance.now()-dvJ.wait>2500))dvJ.wait=0;
  if(a[3]!==dv.dh&&!dv.hop&&ph!=='fall')dvHop(a[3]);
  if(ph==='fall'&&dv.ph!=='fall'&&dv.ph!=='end'){dv.ph='fall';dv.t=0;dv.rp=a[5]/100;dv.win=a[6];dv.hop=null;dv.dh=dv.H;}
  else if(ph==='end'&&a[6]<0&&dv.ph!=='end'){dv.ph='end';dv.t=0;if(dvJ)dvLv=0;}
  else if(ph==='up'&&dv.ph==='grow'){dv.ph='up';dv.t=0;}
  else if(ph==='top'&&dv.ph==='up'&&!dv.hop&&dv.dh>=dv.H){dv.ph='top';dv.t=0;}}

/* ---------- drawing ---------- */
function dvItems(t){const L=[];if(!dv){   /* you stand close to the pool: a bubble over the duck */
    if(dvCan()&&!dvGo&&!moving){const [x,y]=dvIdleAt();if(Math.hypot(av.x-x,av.y-y)<62)ACTB.push([x+3,y-3,'dive',t]);}
    return L;}
  const b=dvBase(),out=dv.ph==='end'?clamp((dv.t-(dv.win<0?.75:1.65))/.45,0,1):0,k=dv.ph==='grow'?1-Math.pow(1-clamp(dv.t/.8,0,1),3):1-out,Hn=Math.round(dv.H*k),ice=poolIce();
  if(!dv.own&&!dvJ&&!dv.mate&&dv.ph==='up'&&dvCan()&&Math.hypot(av.x-dvX(b),av.y-b)<150)ACTB.push([dvX(b-30),b-34,'dive',t]);
  /* the ring in the water, or the heap of snow on the ice */
  const rx=dv.ph==='end'&&dv.win>=0?dv.rx:dv.rx=dvRingAt(dv.rp),ry=dvRingY();
  L.push({y:POOL.y0,d:()=>{if(ice){X.drawImage(dvHeapCv(),rx-16,ry-9);return;}
    ell(rx,ry+1,9,4,'#e8506c');ell(rx,ry,9,4,'#f4a7b9');ell(rx,ry+1,5,2,'#4b9bd6');for(const [a,c] of [[-9,-1],[6,-1],[-2,-4],[-2,3]])R(rx+a,ry+c,4,2,'#fffdf7');}});
  if(skyState().night>.3&&Hn>20)nightLight(dvX(b-Hn),b-Hn-8,30);   /* the giant flower glows at night, and the duck stays easy to see */
  L.push({y:b,d:()=>{if(Hn<3)return;
    ell(dvX(b),b+1,9,2,'#5f9a50');
    dv.st.forEach((s,i)=>{const h=Math.abs(s),d=s>0?1:-1;if(h>Hn-4)return;const born=(dv.lt=dv.lt||[])[i]=dv.lt[i]||t;X.drawImage(dvLeafCv(t-born<.1?0:1,d),d>0?dvX(b-h):dvX(b-h)-21,b-h-4);});
    const cv=dvStalkCv(dv.H);X.drawImage(cv,0,0,44,DV_TOPH+Hn+1,dvX(b)-22,b-Hn-DV_TOPH,44,DV_TOPH+Hn+1);
    ell(dvX(b),b,6,2,'#5f9a50');}});
  /* the duck, the mark and the seeds in the air: in front of everything */
  L.push({y:dv.ph==='fall'||dv.ph==='up'||dv.ph==='top'?9998:POOL.y1,d:()=>{
    dvDraw(t);
    dvFly.forEach(f=>{const x1=dvX(b-f.h),y1=b-f.h,k=f.t;X.drawImage(dvSeedCv(),Math.round(f.x+(x1-f.x)*k)-3,Math.round(f.y+(y1-f.y)*k-Math.sin(Math.PI*k)*10)-3);});}});
  return L;}
/* the mark, drawn after the night so it stays bright, like the bubbles; the light part of the stalk = as far as the duck can hop */
function dvMarkDraw(){if(!dv||dv.ph!=='up'||!dvMyTurn())return;const b=dvBase();
  for(let h=dv.dh+4;h<=Math.min(dv.H-4,dv.dh+DV_REACH);h++)R(dvX(b-h)-1,b-h,2,1,'#b8e0a8');
  if(dv.n>0&&!(dvJ&&dvJ.wait)&&!dvFly.some(f=>f.me)){const m=dvMark(),x=dvX(b-m);R(x-6,b-m,3,2,'#fffdf7');R(x+4,b-m,3,2,'#fffdf7');
    if(dvPos(dv.dh)[2]>0){g.save();g.translate(x+16,0);g.scale(-1,1);X.drawImage(dvMarkCv(),0,b-m-4);g.restore();}else X.drawImage(dvMarkCv(),x-15,b-m-4);}}   /* on the side where the duck isn't */
function dvDraw(t){const lx=dvLandX(),ry=dvRingY();
  if(dv.ph==='end'&&dv.win>=0){   /* down in the pool */
    const ice=poolIce();
    if(dv.win===1){const x=dv.rx,y=ice?ry-1:ry+4+(Math.sin(t*4)>0?0:1);g.save();g.beginPath();g.rect(x-12,y-30,24,ice?25:26);g.clip();dvDuckPut(x,y,false,1);g.restore();return;}
    const x=lx+Math.round((ice?26:8)*(1-Math.exp(-dv.t*3)))*(dv.rx>lx?-1:1)*(ice?.6:1),s=dv.rx>lx?-1:1;
    if(ice)dvDuckPut(x,ry+2,dv.t<.7,s);else{g.save();g.beginPath();g.rect(x-12,ry-26,24,27);g.clip();dvDuckPut(x,ry+5,false,s);g.restore();ell(Math.round(x),ry+1,7,1,'#9fc4ef');}return;}
  if(dv.ph==='fall'){const k=clamp(dv.t/DV_FALL,0,1),[x0,y0]=dvPos(dv.H),y1=ry-(poolIce()&&dv.win===1?6:0),up=16;   /* a little hop up, then down */
    const c=(y1-y0),q=-4*up*(k-k*k)*.9;dvDuckPut(x0+(lx-x0)*k+Math.sin(Math.PI*k)*20,y0+c*k*k+q,true,1);return;}
  const [x1,y1,s1]=dvPos(dv.dh);
  if(dv.hop){const [x0,y0]=dvPos(dv.hop.from),k=clamp(dv.hop.t,0,1);dvDuckPut(x0+(x1-x0)*k,y0+(y1-y0)*k-Math.sin(Math.PI*k)*9,true,x1>=x0?1:-1);}
  else dvDuckPut(x1,y1-(dv.ph==='top'&&Math.floor(t*4)%2?1:0),false,s1);}

/* taps and keys while you play (beginTravelTouch asks first) */
function dvDown(e){if(!dvPlays())return false;if(e.isPrimary)dvAct();return true;}
addEventListener('keydown',e=>{if(!dvPlays()||/^(INPUT|TEXTAREA)$/.test(e.target.tagName)||document.querySelector('.modal.show'))return;const k=e.key.toLowerCase();
  if(k===' '||k==='enter'||k==='e'){if(e.target.id==='dvX'&&k!=='e')return;e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)dvAct();}
  else if(k==='escape'){e.preventDefault();e.stopImmediatePropagation();dvStop();}
  else if(/^arrow|^[wasd]$/.test(k)){e.preventDefault();e.stopImmediatePropagation();}},true);
/* tests: what is going on, and where the duck is on the screen */
window.__dive=()=>dv&&{own:dv.own,ph:dv.ph,n:dv.n,dh:dv.dh,H:dv.H,st:dv.st.slice(),win:dv.win,tn:dv.tn,mate:!!dv.mate,mine:dvMyTurn(),plays:dvPlays(),mark:dvMark(),ring:dvRingAt(dv.rp+DV_FALL*DV_RING)-dvLandX(),busy:!!(dvFly.length||dv.hop)};
window.__diveSpot=()=>{const [x,y]=dvIdleAt();return window.__garden(x,y-1);};window.__diveJoin=()=>window.__garden(dvX(dvBase()-20),dvBase()-20);
