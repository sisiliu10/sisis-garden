/* ================= Sun & Rain: a puzzle platformer for two ================= */
// Sunny (a little sun) and Drip (a raindrop) cross a root cellar together. Sunny must not touch water, Drip must not touch
// hot embers, mud stops both. Gems for each, pressure plates, a lever and lifts, and both have to stand at their own door.
// Play: online with someone at the same place (each on their own phone or laptop), two at one keyboard (WASD + arrows),
// two on one tablet (two sets of buttons), or alone (switch between the two). Online, each player moves their own
// character and sends it on a small channel of its own (bridge: window.__co); plates follow both characters on every
// screen, levers and gems travel as events, a fall restarts the level for both.
const CO_T=8,CO_C=30,CO_R=20,CO_LW=240,CO_LH=160,CO_HUD=12,CO_VW=240,CO_VH=CO_LH+CO_HUD;
const CO_G=560,CO_JUMP=-164,CO_RUN=64,CO_FALL=260,CO_CW=8,CO_CH=11;
const CO_NAME={sun:'Sunny',rain:'Drip'};
// levels: a grid filled with rectangles (# solid, f embers, w water, m mud), then the things in it (tile coordinates)
const CO_LEVELS=[
  {n:'Morning Dew',par:120,
   fill:[['#',1,18,28,18],['f',7,18,8,18],['w',12,18,13,18],['m',18,18,19,18],['#',23,16,24,17],['#',25,14,27,17],
     ['#',1,13,22,13],['w',6,13,7,13],['f',14,13,15,13],['#',5,11,6,12],['#',2,9,4,12],
     ['#',7,8,21,8],['m',13,8,14,8],['#',26,8,28,8],['#',1,3,21,3],['#',26,3,28,3]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[3,2],rain:[6,2]},
   gem:[['sun',10,17],['sun',21,16],['sun',9,12],['sun',11,7],['sun',17,2],['rain',15,17],['rain',22,17],['rain',17,12],['rain',18,7],['rain',19,2]],
   btn:[[19,12,1]],lev:[[13,2,1]],plat:[{c:22,r:8,w:4,h:1,tc:22,tr:3,g:1}],
   tip:'Up on the second floor: one of you on the purple plate sends the lift up. The lever at the top holds it.'},
  {n:'The Long Pond',par:90,
   fill:[['#',1,18,28,18],['m',9,18,20,18],['#',24,16,25,17],['#',26,14,28,17],['#',12,13,23,13],['f',19,13,20,13],['w',15,13,16,13]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[13,12],rain:[17,12]},
   gem:[['rain',11,16],['sun',16,16],['sun',21,17],['rain',22,17],['sun',20,12],['rain',15,12]],
   btn:[[3,17,1],[23,17,1]],lev:[],plat:[{c:6,r:17,w:3,h:1,tc:18,tr:17,g:1}],
   tip:'One of you stands on a plate, the other rides the raft across the mud. Then swap.'},
  {n:'Root Cellar',par:110,
   fill:[['#',1,18,28,18],['#',14,10,15,17],['#',1,9,9,9],['#',14,9,15,9],['#',20,9,28,9],['w',4,9,5,9],['f',24,9,25,9],['m',7,18,8,18],['m',21,18,22,18]],
   start:{sun:[2,17],rain:[27,17]},door:{sun:[6,8],rain:[23,8]},
   gem:[['sun',5,17],['sun',11,13],['sun',9,8],['sun',27,8],['rain',24,17],['rain',18,13],['rain',20,8],['rain',2,8]],
   btn:[[20,17,1],[6,17,2]],lev:[[3,8,2],[26,8,1]],plat:[{c:10,r:17,w:4,h:1,tc:10,tr:9,g:1},{c:16,r:17,w:4,h:1,tc:16,tr:9,g:2}],
   tip:'Each of you works the other one\'s lift. Up top, the levers keep them raised.'},
  // levels 4 to 8 (2 Dec 2026): each was checked with the game's own physics (every gem and both doors reachable, no
  // step can be skipped without the other one's help)
  {n:'Stepping Stones',par:70,
   fill:[['#',15,10,16,12],['#',1,12,7,12],['w',8,12,9,12],['f',10,12,11,12],['#',12,12,12,12],['m',13,12,14,12],['w',17,12,18,12],['#',19,12,20,12],['f',21,12,22,12],['#',23,12,25,12],['#',27,14,28,18],['#',26,16,26,18],['#',1,18,5,18],['w',6,18,7,18],['#',8,18,9,18],['f',10,18,11,18],['#',12,18,13,18],['m',14,18,15,18],['#',16,18,17,18],['w',18,18,19,18],['f',20,18,21,18],['#',22,18,25,18]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[3,11],rain:[5,11]},
   gem:[['sun',7,15],['rain',11,15],['sun',14,16],['rain',15,16],['rain',18,17],['sun',21,17],['rain',22,9],['sun',18,9],['sun',15,9],['rain',16,9],['sun',9,9],['rain',10,9]],
   btn:[],lev:[],plat:[],
   tip:"Sunny may wade through embers, Drip through water. Jump everything else."},
  {n:'Drawbridge',par:100,
   fill:[['#',8,9,9,11],['#',1,11,5,11],['m',6,11,7,11],['f',10,11,11,11],['#',12,11,13,11],['w',14,11,15,11],['#',16,11,21,11],['#',1,18,9,18],['m',10,18,17,18],['#',18,18,28,18]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[2,10],rain:[4,10]},
   gem:[['sun',5,15],['rain',3,15],['sun',12,15],['rain',15,15],['sun',25,13],['rain',24,13],['rain',11,8],['sun',15,8],['sun',8,7],['rain',9,7],['rain',6,9]],
   btn:[[7,17,1],[21,17,2]],lev:[[19,17,1],[18,10,2]],plat:[{c:10,r:15,w:8,h:1,tc:10,tr:18,g:1},{c:23,r:17,w:4,h:1,tc:23,tr:11,g:2}],
   tip:"The purple plate lowers the bridge. Over there a lever keeps it down."},
  {n:'Raft Ride',par:110,
   fill:[['#',26,16,28,18],['#',1,18,3,18],['m',4,18,12,18],['#',13,18,15,18],['m',16,18,23,18],['w',24,18,24,18],['#',25,18,25,18]],
   start:{sun:[1,17],rain:[2,17]},door:{sun:[26,15],rain:[28,15]},
   gem:[['sun',1,14],['sun',6,14],['rain',9,14],['rain',14,13],['sun',13,15],['sun',18,14],['rain',21,14],['rain',24,17],['sun',27,13],['rain',3,14]],
   btn:[[14,17,2],[25,17,2]],lev:[[3,17,1]],plat:[{c:4,r:18,w:3,h:1,tc:10,tr:18,g:1},{c:16,r:18,w:2,h:1,tc:22,tr:18,g:2}],
   tip:"The lever sends the raft to the island. The second raft goes while someone stands on a teal plate."},
  {n:'Two Towers',par:120,
   fill:[['#',12,4,17,4],['#',14,5,15,18],['#',9,6,11,8],['#',18,6,20,8],['#',5,8,8,8],['#',12,8,13,8],['#',16,8,17,8],['#',21,8,24,8],['#',5,13,9,13],['#',20,13,24,13],['#',1,18,4,18],['f',5,18,6,18],['#',7,18,7,18],['m',8,18,9,18],['#',10,18,13,18],['#',16,18,19,18],['m',20,18,21,18],['#',22,18,22,18],['w',23,18,24,18],['#',25,18,28,18]],
   start:{sun:[2,17],rain:[27,17]},door:{sun:[13,3],rain:[16,3]},
   gem:[['sun',5,17],['sun',8,15],['sun',6,11],['sun',6,6],['sun',10,4],['sun',2,5],['rain',24,17],['rain',21,15],['rain',23,11],['rain',23,6],['rain',19,4],['rain',27,5]],
   btn:[[3,17,1],[22,12,2],[7,12,3],[22,7,4]],lev:[],plat:[{c:10,r:17,w:4,h:1,tc:10,tr:13,g:2},{c:1,r:13,w:4,h:1,tc:1,tr:8,g:4},{c:16,r:17,w:4,h:1,tc:16,tr:13,g:1},{c:25,r:13,w:4,h:1,tc:25,tr:8,g:3}],
   tip:"Every plate moves the other one's lift. Meet at the top."},
  {n:'The Long Way Up',par:150,
   fill:[['#',4,5,7,5],['w',8,5,9,5],['#',10,5,11,5],['f',12,5,13,5],['#',14,5,15,5],['m',16,5,17,5],['#',18,5,19,5],['w',20,5,21,5],['f',22,5,23,5],['#',24,5,28,5],['#',1,6,2,12],['#',3,8,3,12],['#',4,10,4,12],['f',5,12,5,12],['w',6,12,6,12],['#',7,12,7,12],['m',8,12,13,12],['#',14,12,14,12],['w',15,12,16,12],['#',17,12,17,12],['f',18,12,19,12],['#',20,12,22,12],['#',1,18,7,18],['m',8,18,19,18],['#',20,18,28,18]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[26,4],rain:[28,4]},
   gem:[['sun',11,15],['rain',14,15],['sun',17,15],['rain',22,16],['sun',26,14],['rain',18,10],['sun',15,10],['sun',9,10],['rain',12,10],['rain',2,4],['sun',6,10],['rain',5,10],['sun',8,3],['rain',12,3],['sun',16,3],['rain',17,3],['sun',22,4],['rain',21,4]],
   btn:[[21,17,2],[21,11,2],[14,11,3],[7,11,3]],lev:[[7,17,1]],plat:[{c:8,r:18,w:3,h:1,tc:17,tr:18,g:1},{c:24,r:17,w:4,h:1,tc:24,tr:12,g:2},{c:8,r:8,w:6,h:1,tc:8,tr:12,g:3}],
   tip:"Raft, lift, bridge: every step needs the two of you."},
];
const CO_GCOL={1:'#b35ad6',2:'#2fb5a8',3:'#f08a3c',4:'#e8508a'};

/* ---------- sprites (11 x 12), drawn from little maps ---------- */
const CO_SPR={
  sun:["...O.O.O...","..OYOYOYO..",".OYYYYYYYO.","OYLLYYYYYYO","OYLYYYYYYYO","OYYEYYYEYYO","OYYEYYYEYYO","OYCYYYYYCYO","OYYYYMYYYYO",".OYYYYYYYO.","..OOOOOOO..","..F.....F.."],
  rain:[".....O.....","....OBO....","...OBBBO...","..OBLBBBO..",".OBLBBBBBO.","OBBBBBBBBBO","OBBEBBBEBBO","OBBEBBBEBBO","OBCBBBBBCBO",".OBBBMBBBO.","..OOOOOOO..","..F.....F.."],
};
const CO_PAL={sun:{O:'#9a4a12',Y:'#ffc93a',L:'#fff2a8',E:'#2a2430',C:'#ff8a5c',M:'#9a4a12',F:'#9a4a12'},rain:{O:'#1f4f9a',B:'#5cb8f2',L:'#d6f0ff',E:'#14233f',C:'#ff9ab8',M:'#1f4f9a',F:'#1f4f9a'}};

/* ---------- state ---------- */
const coM=document.getElementById('coM'),coCv=document.getElementById('coCv'),coX=coCv.getContext('2d'),coOv=document.getElementById('coOv'),coCtl=document.getElementById('coCtl'),coHint=document.getElementById('coHint');
let coK=4,co=null,coLink=null,coHostId=null,coPartner='',coWaitT=0,coHiT=0,coLast=0,coBg=null,coBgLv=-1,coIn={sun:{l:0,r:0,j:0},rain:{l:0,r:0,j:0}},coPend=null;
const coTouch=()=>matchMedia('(pointer:coarse)').matches;
let coBest={};try{coBest=JSON.parse(localStorage.getItem('garden-co-best')||'{}')||{};}catch(e){}

function coFit(){
  const st=coCv.closest('.costage'),aw=st.clientWidth;if(aw<80)return;
  const ah=Math.max(150,innerHeight-(coM.querySelector('.cop').offsetHeight-st.clientHeight)-28);
  const dpr=devicePixelRatio||1,k=Math.max(1,Math.floor(Math.min(aw*dpr/CO_VW,ah*dpr/CO_VH)+.001));
  if(coCv.width!==CO_VW*k){coK=k;coCv.width=CO_VW*k;coCv.height=CO_VH*k;}
  coCv.style.width=(CO_VW*k/dpr)+'px';coCv.style.height=(CO_VH*k/dpr)+'px';
  coX.setTransform(k,0,0,k,0,0);coX.imageSmoothingEnabled=false;
}
addEventListener('resize',()=>{if(coM.classList.contains('show'))coFit();});

// a fresh level: the grid, the things in it, both characters at their start
function coGrid(n){const g=[...Array(CO_R)].map((_,r)=>[...Array(CO_C)].map((_,c)=>(r===0||r===CO_R-1||c===0||c===CO_C-1)?'#':' '));
  CO_LEVELS[n].fill.forEach(([ch,c0,r0,c1,r1])=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)g[r][c]=ch;});return g;}
function coLevel(n,mode,role){
  n=Math.max(0,Math.min(CO_LEVELS.length-1,n|0));   // a partner on an older version may send a level we do not have
  const L=CO_LEVELS[n],g=coGrid(n);
  const ch=k=>({k,x:L.start[k][0]*CO_T,y:(L.start[k][1]+1)*CO_T-CO_CH,vx:0,vy:0,f:k==='sun'?1:-1,g:true,coy:0,buf:0,on:null,door:false,dead:false,rx:0,ry:0,rt:0,anim:0});
  co={n,L,g,mode,role:role||'sun',act:'sun',t:0,ph:'play',msg:'',msgT:0,winT:0,deadT:0,
    ch:{sun:ch('sun'),rain:ch('rain')},
    gems:L.gem.map(([k,c,r])=>({k,x:c*CO_T+4,y:r*CO_T+4,got:false,gt:0})),
    btns:L.btn.map(([c,r,gr])=>({c,r,g:gr,on:false})),levs:L.lev.map(([c,r,gr])=>({c,r,g:gr,v:0})),
    plats:L.plat.map(p=>({x0:p.c*CO_T,y0:p.r*CO_T,x1:p.tc*CO_T,y1:p.tr*CO_T,w:p.w*CO_T,h:p.h*CO_T,g:p.g,k:0,x:p.c*CO_T,y:p.r*CO_T,dx:0,dy:0})),
    parts:[],sendT:0,sent:''};
  for(const k in co.ch){const c=co.ch[k];c.rx=c.x;c.ry=c.y;}
  if(coBgLv!==n){coBg=coDrawBg(co);coBgLv=n;}
  coShowOv(null);coPaintCtl();coHint.textContent=L.tip||'';
}
const coMine=k=>!co||co.mode!=='online'||co.role===k;   // characters this screen moves itself

/* ---------- physics ---------- */
function coTile(c,r){return (c<0||r<0||c>=CO_C||r>=CO_R)?'#':co.g[r][c];}
// solid rectangles near a box: full tiles, the floor under a pool (its top 5 px are liquid), the platforms
function coSolids(x,y,w,h,out){
  out.length=0;
  const c0=Math.floor(x/CO_T)-1,c1=Math.floor((x+w)/CO_T)+1,r0=Math.floor(y/CO_T)-1,r1=Math.floor((y+h)/CO_T)+1;
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const t=coTile(c,r);
    if(t==='#')out.push([c*CO_T,r*CO_T,CO_T,CO_T,null]);else if(t==='f'||t==='w'||t==='m')out.push([c*CO_T,r*CO_T+5,CO_T,3,null]);}
  co.plats.forEach(p=>out.push([p.x,p.y,p.w,p.h,p]));
  return out;
}
const coHit=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
const CO_TMP=[];
function coMove(c,inp,dt){
  if(c.dead)return;
  const want=(inp.r?1:0)-(inp.l?1:0);
  c.vx+=(want*CO_RUN-c.vx)*Math.min(1,dt*(c.g?20:12));if(Math.abs(c.vx)<.5)c.vx=0;
  if(want)c.f=want;
  // jump: a little forgiveness both ways (just after leaving an edge, just before landing)
  if(inp.j&&!inp.jl)c.buf=.12;inp.jl=inp.j;
  c.buf=Math.max(0,c.buf-dt);c.coy=c.g?.08:Math.max(0,c.coy-dt);
  if(c.buf>0&&c.coy>0){c.vy=CO_JUMP;c.buf=0;c.coy=0;c.g=false;c.on=null;coSfx('jump',c.k);}
  if(!inp.j&&c.vy<-60)c.vy+=CO_G*dt*1.4;  // let go early: a shorter hop
  c.vy=Math.min(CO_FALL,c.vy+CO_G*dt);
  // across, with a small step up (out of a pool, onto a plank)
  let nx=c.x+c.vx*dt;
  for(const s of coSolids(nx,c.y,CO_CW,CO_CH,CO_TMP)){const b=[nx,c.y,CO_CW,CO_CH];if(!coHit(b,s))continue;
    const top=s[1],feet=c.y+CO_CH;
    if(c.g&&feet-top<=6&&feet-top>0&&!coSolids(nx,top-CO_CH,CO_CW,CO_CH,[]).some(q=>q!==s&&coHit([nx,top-CO_CH,CO_CW,CO_CH],q))){c.y=top-CO_CH;continue;}
    nx=c.vx>0?s[0]-CO_CW:s[0]+s[2];c.vx=0;}
  c.x=clamp(nx,CO_T,CO_LW-CO_T-CO_CW);
  // up and down
  let ny=c.y+c.vy*dt;c.g=false;c.on=null;
  for(const s of coSolids(c.x,ny,CO_CW,CO_CH,CO_TMP)){const b=[c.x,ny,CO_CW,CO_CH];if(!coHit(b,s))continue;
    if(c.vy>=0&&c.y+CO_CH<=s[1]+2+Math.max(0,c.vy*dt)){ny=s[1]-CO_CH;if(c.vy>120)coSfx('land',c.k);c.vy=0;c.g=true;c.on=s[4];}
    else if(c.vy<0){ny=s[1]+s[3];c.vy=0;}}
  c.y=ny;
  if(!c.g){for(const s of coSolids(c.x,c.y+1,CO_CW,CO_CH,CO_TMP))if(coHit([c.x,c.y+1,CO_CW,CO_CH],s)&&c.y+CO_CH<=s[1]+.5){c.g=true;c.on=s[4];break;}}
  c.anim+=dt*(Math.abs(c.vx)>8?1:0);
}
function coPlatStep(dt){
  const act={};co.btns.forEach(b=>{if(b.on)act[b.g]=1;});co.levs.forEach(l=>{if(l.v)act[l.g]=1;});
  co.plats.forEach(p=>{const len=Math.hypot(p.x1-p.x0,p.y1-p.y0)||1,want=act[p.g]?1:0,k0=p.k;
    p.k=want>p.k?Math.min(1,p.k+30/len*dt):Math.max(0,p.k-30/len*dt);
    const nx=Math.round(p.x0+(p.x1-p.x0)*p.k),ny=Math.round(p.y0+(p.y1-p.y0)*p.k);p.dx=nx-p.x;p.dy=ny-p.y;p.x=nx;p.y=ny;
    if(p.k!==k0&&!p.hum){p.hum=1;coSfx('lift');}if(p.k===k0)p.hum=0;});
  // riders go along; anyone the platform runs into is pushed out of its way
  for(const k in co.ch){const c=co.ch[k];if(c.dead)continue;
    const p=c.on;if(p&&(p.dx||p.dy)){c.x+=p.dx;c.y+=p.dy;}
    co.plats.forEach(q=>{if(!coHit([c.x,c.y,CO_CW,CO_CH],[q.x,q.y,q.w,q.h]))return;
      if(c.y+CO_CH/2<q.y+q.h/2){c.y=q.y-CO_CH;c.vy=Math.min(c.vy,0);c.g=true;c.on=q;}else if(q.dy>0){c.y=q.y+q.h;}else{c.x=c.x+CO_CW/2<q.x+q.w/2?q.x-CO_CW:q.x+q.w;}});}
}
// what a character touches after moving: pools, gems, plates, levers, doors
function coTouchStep(c,own){
  if(c.dead)return;
  const b=[c.x+1,c.y+1,CO_CW-2,CO_CH-1];
  const c0=Math.floor(c.x/CO_T),c1=Math.floor((c.x+CO_CW)/CO_T),r0=Math.floor(c.y/CO_T),r1=Math.floor((c.y+CO_CH)/CO_T);
  if(own)for(let r=r0;r<=r1;r++)for(let cc=c0;cc<=c1;cc++){const t=coTile(cc,r);if(t!=='f'&&t!=='w'&&t!=='m')continue;
    if(!coHit(b,[cc*CO_T,r*CO_T+3,CO_T,5]))continue;
    if(t==='m'||(t==='w'&&c.k==='sun')||(t==='f'&&c.k==='rain')){coDie(c,t,true);return;}}
  if(own)co.gems.forEach((gm,i)=>{if(gm.got||gm.k!==c.k)return;if(Math.abs(c.x+CO_CW/2-gm.x)<7&&Math.abs(c.y+CO_CH/2-gm.y)<8){coGem(i,true);}});
  if(own)co.levs.forEach((l,i)=>{if(!coHit([c.x,c.y,CO_CW,CO_CH],[l.c*CO_T,l.r*CO_T,CO_T,CO_T]))return;
    const v=c.vx>15?1:c.vx<-15?0:l.v;if(v!==l.v){l.v=v;coSfx('lever');coSend({t:'lev',i,v});}});
  const d=co.L.door[c.k],dr=[d[0]*CO_T-2,(d[1]-1)*CO_T,CO_T+4,CO_T*2];
  c.door=c.g&&coHit([c.x+2,c.y,CO_CW-4,CO_CH],dr);
}
function coDie(c,t,own){
  if(c.dead||co.ph!=='play')return;c.dead=true;co.ph='dead';co.deadT=1.5;try{Sfx.err(true);}catch(e){}
  co.msg=t==='m'?CO_NAME[c.k].toUpperCase()+' GOT STUCK IN THE MUD':c.k==='sun'?'SUNNY FELL INTO THE WATER':'DRIP TOUCHED THE EMBERS';
  for(let i=0;i<14;i++)co.parts.push({x:c.x+4,y:c.y+6,vx:(Math.random()-.5)*70,vy:-30-Math.random()*60,t:0,l:.8,c:c.k==='sun'?'#ffc93a':'#5cb8f2'});
  coSfx('die');if(own)coSend({t:'die',k:c.k,w:t});
}
function coGem(i,own){const gm=co.gems[i];if(!gm||gm.got)return;gm.got=true;gm.gt=0;coSfx('gem',gm.k);
  for(let j=0;j<6;j++)co.parts.push({x:gm.x,y:gm.y,vx:(Math.random()-.5)*40,vy:-20-Math.random()*30,t:0,l:.5,c:gm.k==='sun'?'#fff2a8':'#d6f0ff'});
  if(own)coSend({t:'gem',i});}

function coStep(dt){
  if(!co)return;
  co.parts.forEach(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=200*dt;});co.parts=co.parts.filter(p=>p.t<p.l);
  co.gems.forEach(gm=>{if(gm.got)gm.gt+=dt;});
  if(co.msgT>0)co.msgT-=dt;
  if(co.ph==='dead'){co.deadT-=dt;if(co.deadT<=0&&(co.mode!=='online'||co.role==='sun'||co.deadT<-2.5)){coRestart(true);}return;}
  if(co.ph!=='play')return;
  co.t+=dt;
  // the other player's character (online): carried on from the last thing they sent
  if(co.mode==='online'){const o=co.ch[co.role==='sun'?'rain':'sun'],age=Math.min(.25,(performance.now()-o.rt)/1000);
    if(o.rt){const px=o.sx+o.svx*age,py=o.sy+(o.sg?0:o.svy*age+.5*CO_G*age*age);o.x+=(px-o.x)*Math.min(1,dt*14);o.y+=(py-o.y)*Math.min(1,dt*14);o.vx=o.svx;o.g=o.sg;if(Math.abs(o.svx)>8)o.anim+=dt;}}
  // plates follow whoever stands on them, on every screen
  co.btns.forEach(b=>{const was=b.on;b.on=Object.values(co.ch).some(c=>!c.dead&&c.g&&coHit([c.x,c.y,CO_CW,CO_CH],[b.c*CO_T+1,b.r*CO_T+3,CO_T-2,CO_T-3]));if(b.on&&!was)coSfx('plate');});
  coPlatStep(dt);
  for(const k of ['sun','rain']){const c=co.ch[k];if(!coMine(k))continue;
    const inp=co.mode==='solo'?(co.act===k?coIn.any:CO_IDLE):co.mode==='local'?coIn[k]:coIn.any;
    let left=dt;while(left>0){const s=Math.min(left,1/120);coMove(c,inp,s);left-=s;}
    coTouchStep(c,true);}
  if(co.mode==='online'){const o=co.ch[co.role==='sun'?'rain':'sun'];coTouchStep(o,false);coSendMe(dt);}
  // both at their doors: done
  if(co.ch.sun.door&&co.ch.rain.door){co.winT+=dt;if(co.winT>.5&&(co.mode!=='online'||co.role==='sun')){coWin(true);}}else co.winT=0;
}
const CO_IDLE={l:0,r:0,j:0};

/* ---------- online: my character out, theirs in ---------- */
function coSend(m){if(coLink&&co&&co.mode==='online')coLink.send(m);}
function coSendMe(dt){
  const c=co.ch[co.role];co.sendT-=dt;
  const sig=[coIn.any.l,coIn.any.r,coIn.any.j,c.g?1:0,c.dead?1:0,c.door?1:0].join('');
  const moving=Math.abs(c.vx)>1||!c.g;
  if(sig!==co.sent||co.sendT<=0){co.sent=sig;co.sendT=moving?.12:1;
    coSend({t:'s',x:Math.round(c.x*10)/10,y:Math.round(c.y*10)/10,vx:Math.round(c.vx),vy:Math.round(c.vy),f:c.f,g:c.g?1:0,d:c.door?1:0});}
}
function coOnMsg(m){
  if(!m||typeof m!=='object')return;
  if(m.t==='hi'&&coHostId&&!coPartner){coPartner=str(m.n,14)||'Friend';coLink.send({t:'go',lv:coPend||0,n:(me().name||'Me').slice(0,14)});
    if(room)room.presence({co:{id:coHostId,n:(me().name||'Me').slice(0,14),ph:'play'}}).catch(()=>{});coLevel(coPend||0,'online','sun');coSay('Playing with '+coPartner+'. You are Sunny.');return;}
  if(m.t==='go'&&!coHostId){coPartner=str(m.n,14)||coPartner||'Friend';coLevel(num(m.lv,0)|0,'online','rain');coSay('Playing with '+coPartner+'. You are Drip.');return;}
  if(m.t==='bye'){coSay((coPartner||'Your partner')+' left the game.');coEndOnline(false);coMenu();return;}
  if(!co||co.mode!=='online')return;
  const o=co.ch[co.role==='sun'?'rain':'sun'];
  if(m.t==='s'){o.sx=num(m.x,o.x);o.sy=num(m.y,o.y);o.svx=num(m.vx,0);o.svy=num(m.vy,0);o.sg=!!m.g;o.f=m.f<0?-1:1;o.door=!!m.d;o.rt=performance.now();
    if(Math.hypot(o.sx-o.x,o.sy-o.y)>40){o.x=o.sx;o.y=o.sy;}}
  else if(m.t==='gem')coGem(m.i|0,false);
  else if(m.t==='lev'){const l=co.levs[m.i|0];if(l&&l.v!==(m.v?1:0)){l.v=m.v?1:0;coSfx('lever');}}
  else if(m.t==='die'&&co.ph==='play')coDie(o,m.w,false);
  else if(m.t==='restart')coRestart(false);
  else if(m.t==='win'&&co.ph==='play')coWin(false);
}
function coEndOnline(tell){
  if(tell&&coLink)coLink.send({t:'bye'});
  if(coLink){const l=coLink;setTimeout(()=>l.close(),300);}coLink=null;coPartner='';
  if(coHostId&&room)room.presence({co:null}).catch(()=>{});coHostId=null;
}
// someone at my place is waiting for a partner
function coOffers(){try{return roomPeers().filter(p=>!p.isMe&&p.presence&&p.presence.co&&p.presence.co.ph==='wait'&&/^[\w-]{4,40}$/.test(p.presence.co.id||'')).map(p=>({id:p.presence.co.id,n:str(p.presence.co.n,14)||'Friend'}));}catch(e){return [];}}
function coHost(lv){
  if(!window.__co||!room){coSay('Online play needs a connection. Try two at one keyboard or alone.');return;}
  coEndOnline(false);coPend=lv;coHostId='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  coLink=window.__co.open(coHostId,coOnMsg);room.presence({co:{id:coHostId,n:(me().name||'Me').slice(0,14),ph:'wait'}}).catch(()=>{});
  co=null;coShowOv('wait');
}
function coJoin(of){
  if(!window.__co)return;coEndOnline(false);coPartner=of.n;coLink=window.__co.open(of.id,coOnMsg);co=null;coShowOv('join');coHiT=0;
  // say hello until the host answers (their channel may still be connecting)
  const hello=()=>{if(!coLink||co||!coM.classList.contains('show'))return;coLink.send({t:'hi',n:(me().name||'Me').slice(0,14)});if(++coHiT<12)setTimeout(hello,900);else{coSay('Could not reach '+of.n+'.');coEndOnline(false);coMenu();}};
  setTimeout(hello,300);
}

/* ---------- restart, win, the end of a level ---------- */
function coRestart(tell){if(!co)return;const n=co.n,mode=co.mode,role=co.role,act=co.act;coLevel(n,mode,role);co.act=act;if(tell)coSend({t:'restart'});}
function coWin(tell){
  if(!co||co.ph!=='play')return;co.ph='win';if(tell)coSend({t:'win'});try{Sfx.yay();}catch(e){}
  const got=co.gems.filter(g=>g.got).length,all=co.gems.length,stars=1+(got===all?1:0)+(co.t<=co.L.par?1:0);
  const b=coBest[co.n]||{};if(!b.s||stars>b.s||(stars===b.s&&co.t<b.t)){coBest[co.n]={s:stars,t:Math.round(co.t*10)/10};try{localStorage.setItem('garden-co-best',JSON.stringify(coBest));}catch(e){}}
  const coins=typeof arcCoins==='function'?arcCoins(4*stars):0;
  co.res={got,all,stars,coins};coShowOv('win');
}

/* ---------- drawing ---------- */
function coDrawBg(s){
  const cv=document.createElement('canvas');cv.width=CO_LW;cv.height=CO_LH;const x=cv.getContext('2d'),r=rng(7+s.n*13);
  const P=(a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);};
  // the cellar wall: dark earth in rough rows, a few roots and pebbles
  P(0,0,CO_LW,CO_LH,'#2c2233');
  for(let y=0;y<CO_LH;y+=6)for(let xx=(y/6%2)*7-7;xx<CO_LW;xx+=14){P(xx,y,13,5,r()<.5?'#33283c':'#30253a');}
  for(let i=0;i<14;i++){let px=Math.floor(r()*CO_LW),py=Math.floor(r()*30);for(let k=0;k<18;k++){P(px,py,1,1,'#4a3a2c');py++;px+=r()<.33?-1:r()<.5?1:0;}}
  for(let i=0;i<40;i++)P(Math.floor(r()*CO_LW),Math.floor(r()*CO_LH),1,1,'#463852');
  // solid ground: soil blocks, grass on top where there is air above
  for(let rr=0;rr<CO_R;rr++)for(let c=0;c<CO_C;c++){const t=s.g[rr][c],X0=c*CO_T,Y0=rr*CO_T;
    if(t==='#'){P(X0,Y0,CO_T,CO_T,'#6e4d33');P(X0,Y0+CO_T-1,CO_T,1,'#5a3c26');if((c+rr)%3===0)P(X0+2+((c*5)%4),Y0+3,2,1,'#86603f');if((c*7+rr)%5===0)P(X0+5,Y0+5,1,1,'#4a3020');
      const up=rr>0?s.g[rr-1][c]:'#';if(up!=='#'){P(X0,Y0,CO_T,2,'#5aa84a');P(X0,Y0,CO_T,1,'#7cc85e');if((c*3+rr)%4===0)P(X0+3,Y0-1,1,1,'#7cc85e');if((c+rr*3)%6===0){P(X0+5,Y0-2,1,2,'#5aa84a');P(X0+4,Y0-3,3,1,(c%2)?'#f4a7b9':'#fff2a8');}}
      const lf=c>0?s.g[rr][c-1]:'#',rt=c<CO_C-1?s.g[rr][c+1]:'#';if(lf===' ')P(X0,Y0,1,CO_T,'#5a3c26');if(rt===' ')P(X0+CO_T-1,Y0,1,CO_T,'#4a3020');}
    else if(t==='f'||t==='w'||t==='m'){P(X0,Y0+5,CO_T,3,'#5a3c26');P(X0,Y0+7,CO_T,1,'#4a3020');}}
  return cv;
}
function coSprite(k,x,y,f,frame,squash){
  const rows=CO_SPR[k],pal=CO_PAL[k],X=coX;
  rows.forEach((row,j)=>{if(squash&&j===0)return;[...row].forEach((ch,i)=>{if(ch==='.')return;let col=pal[ch];if(!col)return;
    if(ch==='F'){if(frame===1&&i<5)return;if(frame===2&&i>5)return;}
    const xx=f<0?10-i:i;X.fillStyle=col;X.fillRect(x+xx,y+j+(squash&&j>0?0:0),1,1);});});
}
function coDraw(){
  const X=coX,t=performance.now()/1000;
  X.fillStyle='#14101a';X.fillRect(0,0,CO_VW,CO_VH);
  if(!co){coDrawIdle(t);coHud();return;}
  X.save();X.translate(0,CO_HUD);
  X.drawImage(coBg,0,0);
  const R2=(a,b,w,h,c)=>{X.fillStyle=c;X.fillRect(Math.round(a),Math.round(b),w,h);};
  // doors: wood, a sun or a drop on top, glowing when its character stands there
  for(const k of ['sun','rain']){const d=co.L.door[k],dx=d[0]*CO_T-2,dy=(d[1]-1)*CO_T,on=co.ch[k].door;
    R2(dx,dy,12,16,'#3a2416');R2(dx+1,dy+1,10,15,on?'#ffe9a8':'#8a5a36');if(!on){R2(dx+2,dy+2,8,13,'#a8714a');R2(dx+5,dy+2,1,13,'#8a5a36');R2(dx+8,dy+9,1,2,'#ffd34d');}
    if(k==='sun'){R2(dx+4,dy-5,4,4,'#ffc93a');R2(dx+3,dy-4,6,2,'#ffc93a');R2(dx+5,dy-6,2,1,'#ffc93a');R2(dx+5,dy-1,2,1,'#ffc93a');}
    else{R2(dx+5,dy-6,2,1,'#5cb8f2');R2(dx+4,dy-5,4,2,'#5cb8f2');R2(dx+3,dy-3,6,2,'#5cb8f2');R2(dx+4,dy-1,4,1,'#5cb8f2');}
    if(on){X.globalAlpha=.25+.15*Math.sin(t*6);R2(dx-2,dy-2,16,20,k==='sun'?'#ffd34d':'#9fd8ff');X.globalAlpha=1;}}
  // plates and levers in the colour of what they move
  co.btns.forEach(b=>{const x0=b.c*CO_T,y0=b.r*CO_T,col=CO_GCOL[b.g]||'#b35ad6';R2(x0,y0+6,8,2,'#3a2a40');R2(x0+1,y0+(b.on?6:4),6,b.on?1:2,col);});
  co.levs.forEach(l=>{const x0=l.c*CO_T,y0=l.r*CO_T,col=CO_GCOL[l.g]||'#b35ad6';R2(x0+1,y0+5,6,3,'#5a4630');R2(x0+2,y0+5,4,1,col);
    const dir=l.v?1:-1;for(let k=0;k<5;k++)R2(x0+4+dir*Math.round(k*.6),y0+5-k,1,1,'#c9b880');R2(x0+3+dir*3,y0-1,2,2,'#ffd34d');});
  // platforms: planks with a coloured stripe
  co.plats.forEach(p=>{const col=CO_GCOL[p.g]||'#b35ad6';R2(p.x,p.y,p.w,p.h,'#8a5a36');R2(p.x,p.y,p.w,1,'#c99260');R2(p.x,p.y+p.h-1,p.w,1,'#5a3420');
    for(let xx=p.x+3;xx<p.x+p.w-2;xx+=8)R2(xx,p.y+3,2,2,col);});
  // gems
  co.gems.forEach(gm=>{if(gm.got)return;const by=Math.round(Math.sin(t*3+gm.x)*1),x0=gm.x-3,y0=gm.y-3+by,c1=gm.k==='sun'?'#ffc93a':'#5cb8f2',c2=gm.k==='sun'?'#e08a14':'#2f78c8',c3=gm.k==='sun'?'#fff2a8':'#d6f0ff';
    R2(x0+2,y0,3,1,c1);R2(x0+1,y0+1,5,1,c1);R2(x0,y0+2,7,2,c1);R2(x0+1,y0+4,5,1,c2);R2(x0+2,y0+5,3,1,c2);R2(x0+3,y0+6,1,1,c2);R2(x0+2,y0+1,1,1,c3);R2(x0+1,y0+2,1,1,c3);
    if((t*1.3+gm.x/30)%3<.12)R2(x0+5,y0,1,1,'#ffffff');});
  // pools: embers glow and spark, water ripples, mud bubbles
  for(let r=0;r<CO_R;r++)for(let c=0;c<CO_C;c++){const ty=co.g[r][c];if(ty!=='f'&&ty!=='w'&&ty!=='m')continue;const x0=c*CO_T,y0=r*CO_T;
    if(ty==='f'){R2(x0,y0+2,8,4,'#e0561e');R2(x0,y0+2,8,1,((c+Math.floor(t*6))%2)?'#ffd34d':'#ffb03a');R2(x0,y0+3,8,1,'#ff7a2a');R2(x0+((c*3+Math.floor(t*5))%7),y0+4,1,1,'#fff2a8');
      if(Math.random()<.02)co.parts.push({x:x0+Math.random()*8,y:y0+3,vx:(Math.random()-.5)*6,vy:-18,t:0,l:.6,c:'#ffb03a'});}
    else if(ty==='w'){R2(x0,y0+2,8,4,'#2f7fc8');R2(x0,y0+2,8,1,'#5cb8f2');const w=Math.floor(t*4+c)%4;R2(x0+w,y0+2,3,1,'#d6f0ff');R2(x0+((c*5+3)%7),y0+4,1,1,'#5cb8f2');}
    else{R2(x0,y0+2,8,4,'#5d5528');R2(x0,y0+2,8,1,'#8f8444');R2(x0+((c*5)%6),y0+4,2,1,'#4a431e');
      const ph=(t*1.4+c*.37)%2;if(ph<1){const bx=x0+((c*3)%5)+1,by=y0+4-Math.floor(ph*2);R2(bx,by,2,1,'#c9b870');if(ph>.8)R2(bx-1,by-1,1,1,'#c9b870');}}}
  // the two of you
  for(const k of ['sun','rain']){const c=co.ch[k];if(c.dead)continue;const run=Math.abs(c.vx)>8&&c.g,frame=run?1+Math.floor(c.anim*10)%2:0,bob=!run&&c.g&&Math.floor(t*2)%2?1:0;
    const sx=Math.round(c.x+CO_CW/2-5.5),sy=Math.round(c.y+CO_CH-12)+bob;
    if(co.mode==='solo'&&co.act===k){R2(sx+4,sy-5,3,1,'#ffffff');R2(sx+5,sy-4,1,1,'#ffffff');}
    coSprite(k,sx,sy,c.f,c.g?frame:2,!c.g&&c.vy<0);}
  co.parts.forEach(p=>{X.globalAlpha=Math.max(0,1-p.t/p.l);R2(p.x,p.y,1,1,p.c);X.globalAlpha=1;});
  X.restore();
  coHud();
  if(co.ph==='dead'){X.fillStyle='rgba(20,16,26,.78)';X.fillRect(0,CO_VH/2-8,CO_VW,16);coTxt(co.msg,CO_VW/2,CO_VH/2+3,'#ff8fc8');}
}
function coDrawIdle(t){const X=coX;X.save();X.translate(0,CO_HUD);if(!coBg||coBgLv!==0){coBg=coDrawBg({g:coGrid(0),n:0});coBgLv=0;}X.drawImage(coBg,0,0);X.fillStyle='rgba(20,16,26,.55)';X.fillRect(0,0,CO_LW,CO_LH);
  coSprite('sun',96,70+(Math.floor(t*2)%2),1,0);coSprite('rain',133,70+(Math.floor(t*2+1)%2),-1,0);X.restore();}
function coTxt(s,x,y,c,small){const X=coX;X.font=(small?'8px':'8px')+' Silkscreen, monospace';X.textAlign='center';X.fillStyle='#000';X.fillText(s,x+1,y+1);X.fillStyle=c;X.fillText(s,x,y);}
// the timer in the same gold as the arcade score (digits from Office Crush), drawn on this canvas
function coGold(s,right,y){const X=coX,x0=right-(s.length*6-1),px=[];[...s].forEach((ch,n)=>{const d=CR_DIG[+ch];if(!d)return;for(let q=0;q<35;q++)if(d[q]==='1')px.push([x0+n*6+q%5,y+Math.floor(q/5),Math.floor(q/5)]);});
  X.fillStyle='#7a1414';px.forEach(([a,b])=>{X.fillRect(a-1,b,3,1);X.fillRect(a,b-1,1,3);X.fillRect(a+1,b+1,1,1);});px.forEach(([a,b,j])=>{X.fillStyle=CR_GOLD[j];X.fillRect(a,b,1,1);});}
function coHud(){
  const X=coX;X.fillStyle='#000000';X.fillRect(0,0,CO_VW,CO_HUD);
  const t=co?Math.floor(co.t):0,mm=String(Math.floor(t/60)).padStart(2,'0'),ss=String(t%60).padStart(2,'0');
  coGold(mm,CO_VW/2-3,2);X.fillStyle='#ffd034';X.fillRect(CO_VW/2-1,4,1,1);X.fillRect(CO_VW/2-1,7,1,1);coGold(ss,CO_VW/2+13,2);
  if(co){const n=k=>co.gems.filter(g=>g.k===k&&g.got).length+'/'+co.gems.filter(g=>g.k===k).length;
    X.fillStyle='#ffc93a';X.fillRect(5,4,4,4);X.fillRect(4,5,6,2);X.font='8px Silkscreen, monospace';X.textAlign='left';X.fillStyle='#fff2a8';X.fillText(n('sun'),13,9);
    X.fillStyle='#5cb8f2';X.fillRect(CO_VW-9,3,2,1);X.fillRect(CO_VW-10,4,4,2);X.fillRect(CO_VW-11,6,6,2);X.textAlign='right';X.fillStyle='#d6f0ff';X.fillText(n('rain'),CO_VW-14,9);
}
}

/* ---------- sounds ---------- */
function coSfx(k,who){try{const c=Snd.started()&&!document.hidden&&Snd.get();if(!c||c.state!=='running')return;const t=c.currentTime+.01;
  const tone=(f1,f2,d,v,ty,at)=>{const o=c.createOscillator(),g2=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f1,t+(at||0));o.frequency.exponentialRampToValueAtTime(f2,t+(at||0)+d);
    g2.gain.setValueAtTime(.0001,t+(at||0));g2.gain.linearRampToValueAtTime(v,t+(at||0)+.005);g2.gain.exponentialRampToValueAtTime(.0004,t+(at||0)+d);o.connect(g2);g2.connect(c.destination);o.start(t+(at||0));o.stop(t+(at||0)+d+.02);};
  if(k==='jump')tone(who==='sun'?420:360,who==='sun'?840:720,.09,.035);
  else if(k==='land')tone(160,90,.05,.03,'triangle');
  else if(k==='gem'){tone(who==='sun'?988:880,who==='sun'?1319:1175,.06,.04);tone(who==='sun'?1319:1175,who==='sun'?1976:1760,.12,.035,'square',.06);}
  else if(k==='plate')tone(220,180,.06,.04,'triangle');
  else if(k==='lever')tone(600,300,.05,.04);
  else if(k==='lift')tone(110,140,.25,.02,'sawtooth');
  else if(k==='die'){tone(500,120,.4,.06);tone(250,60,.45,.05,'triangle',.05);}
}catch(e){}}

/* ---------- menus on top of the game ---------- */
function coSay(s){coHint.textContent=s;}
function coBtn(txt,fn,cls){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=txt;b.onclick=e=>{e.stopPropagation();fn();};return b;}
function coShowOv(k){
  coOv.textContent='';coOv.hidden=!k;coOv.dataset.k=k||'';coM.classList.toggle('comenu',!!k&&k!=='win');if(!k)return;
  const h=t=>{const e=document.createElement('div');e.className='coh';e.textContent=t;coOv.appendChild(e);},p=t=>{const e=document.createElement('div');e.className='cop2';e.textContent=t;coOv.appendChild(e);};
  const row=()=>{const e=document.createElement('div');e.className='corow';coOv.appendChild(e);return e;};
  if(k==='menu'){
    {const cv=document.createElement('canvas');cv.className='copair';cv.width=26;cv.height=13;const x=cv.getContext('2d');
      [['sun',1,1],['rain',14,0]].forEach(([kk,ox,oy])=>CO_SPR[kk].forEach((row,j)=>[...row].forEach((ch,i)=>{const c=CO_PAL[kk][ch];if(c){x.fillStyle=c;x.fillRect(ox+(kk==='rain'?10-i:i),oy+j,1,1);}})));coOv.appendChild(pxCanvas(cv));}
    h('SUN & RAIN');
    const offers=coOffers(),r1=row();
    offers.slice(0,2).forEach(of=>r1.appendChild(coBtn('Join '+of.n,()=>coJoin(of),'dark')));
    if(!offers.length)r1.appendChild(coBtn('Play online',()=>coHost(coPick),'dark'));
    r1.appendChild(coBtn(coTouch()?'Two on this screen':'Two at one keyboard',()=>coLocal('local')));
    r1.appendChild(coBtn('Alone',()=>coLocal('solo')));
    // one level at a time: small arrows step through them (the first one you have not finished is picked)
    const r2=row();r2.classList.add('colv');const N=CO_LEVELS.length,best=coBest[coPick];
    const step=d=>coBtn(d<0?'‹':'›',()=>{coPick=(coPick+d+N)%N;coShowOv('menu');},'lvs');
    const a=step(-1),z=step(1);a.setAttribute('aria-label','Previous level');z.setAttribute('aria-label','Next level');
    const lab=document.createElement('span');lab.className='lvn';lab.textContent=(coPick+1)+' '+CO_LEVELS[coPick].n;
    const st=document.createElement('span');st.className='lvst';st.textContent=best?'★'.repeat(best.s)+'☆'.repeat(3-best.s):'';
    r2.append(a,lab,st,z);
  }else if(k==='wait'){h('WAITING FOR A PARTNER');p('Ask a friend at your place (your garden or cottage) to open Arcade, then Sun & Rain, and tap Join. You will be Sunny.');row().appendChild(coBtn('Cancel',()=>{coEndOnline(false);coMenu();}));}
  else if(k==='join'){h('JOINING');p('Saying hello to '+(coPartner||'your friend')+' ...');}
  else if(k==='win'&&co&&co.res){const R3=co.res;h('LEVEL DONE');p(coClock(co.t)+'   gems '+R3.got+'/'+R3.all+'   '+'★'.repeat(R3.stars)+'☆'.repeat(3-R3.stars)+(R3.coins?'   +'+R3.coins+' coins':''));
    const r=row(),host=co.mode!=='online'||co.role==='sun';
    if(host){if(co.n<CO_LEVELS.length-1)r.appendChild(coBtn('Next level',()=>coGo(co.n+1),'dark'));r.appendChild(coBtn('Again',()=>coGo(co.n)));}
    else p('Waiting for '+(coPartner||'your partner')+' to pick the next level ...');
    r.appendChild(coBtn('Menu',()=>{if(co&&co.mode==='online')coEndOnline(true);coMenu();}));}
}
let coPick=0;
function coClock(s){s=Math.floor(s||0);return String(Math.floor(s/60)).padStart(2,'0')+':'+String(s%60).padStart(2,'0');}
function coGo(n){if(!co)return;const mode=co.mode,role=co.role;coLevel(n,mode,role);if(mode==='online')coSend({t:'go',lv:n,n:(me().name||'Me').slice(0,14)});}
function coLocal(mode){coEndOnline(true);coIn.sun={l:0,r:0,j:0};coIn.rain={l:0,r:0,j:0};coIn.any={l:0,r:0,j:0};coLevel(coPick,mode,'sun');coSay(mode==='solo'?(coTouch()?'Tap the switch button to swap between Sunny and Drip.':'Tab switches between Sunny and Drip.'):coTouch()?'Sunny plays on the left buttons, Drip on the right.':'Sunny: W A D.   Drip: arrow keys.');}
function coMenu(){co=null;coShowOv('menu');coPaintCtl();coHint.textContent='';}

/* ---------- controls: keys on a laptop, big buttons on a phone ---------- */
const CO_KEYS={a:['sun','l'],d:['sun','r'],w:['sun','j'],arrowleft:['rain','l'],arrowright:['rain','r'],arrowup:['rain','j'],' ':['any','j']};
coIn.any={l:0,r:0,j:0};
function coKey(e,down){
  if(!coM.classList.contains('show'))return;
  const k=e.key.toLowerCase();
  if(k==='escape'&&down){coClose();return;}
  if(k==='tab'||k==='q'){e.preventDefault();if(down&&co&&co.mode==='solo'){co.act=co.act==='sun'?'rain':'sun';coIn.any={l:0,r:0,j:0};coSfx('lever');}return;}
  const m=CO_KEYS[k];if(!m)return;e.preventDefault();
  if(co&&co.mode==='local'){if(m[0]!=='any')coIn[m[0]][m[1]]=down?1:0;return;}
  coIn.any[m[1]]=down?1:0;
}
addEventListener('keydown',e=>coKey(e,true));addEventListener('keyup',e=>coKey(e,false));
addEventListener('blur',()=>{coIn.any={l:0,r:0,j:0};coIn.sun={l:0,r:0,j:0};coIn.rain={l:0,r:0,j:0};});
function coPaintCtl(){
  coCtl.textContent='';const touch=coTouch();coCtl.hidden=!touch||!co;if(coCtl.hidden){coFit();return;}
  const set=(who,lab)=>{const g=document.createElement('div');g.className='coset '+(who==='any'?'':who);
    [['l','◀'],['r','▶'],['j','▲']].forEach(([k,t])=>{const b=document.createElement('button');b.type='button';b.className='cob cob-'+k;b.textContent=t;b.setAttribute('aria-label',{l:'Left',r:'Right',j:'Jump'}[k]+(lab?' '+lab:''));
      const set1=v=>{coIn[who][k]=v;if(who!=='any'&&co&&co.mode!=='local')coIn.any[k]=v;};
      b.addEventListener('pointerdown',e=>{e.preventDefault();try{b.setPointerCapture(e.pointerId);}catch(_){}set1(1);b.classList.add('on');});
      ['pointerup','pointercancel','lostpointercapture'].forEach(ev=>b.addEventListener(ev,()=>{set1(0);b.classList.remove('on');}));
      b.addEventListener('contextmenu',e=>e.preventDefault());g.appendChild(b);});
    return g;};
  if(co.mode==='local'){coCtl.appendChild(set('sun','Sunny'));coCtl.appendChild(set('rain','Drip'));}
  else{const g=set('any');if(co.mode==='solo'){const sw=document.createElement('button');sw.type='button';sw.className='cob cob-sw';sw.textContent='⇄';sw.setAttribute('aria-label','Switch character');
      sw.onclick=()=>{if(co){co.act=co.act==='sun'?'rain':'sun';coSfx('lever');}};g.insertBefore(sw,g.lastChild);}coCtl.appendChild(g);}
  coFit();
}

/* ---------- the window ---------- */
function openCoop(){coM.classList.add('show');coPick=Math.max(0,CO_LEVELS.findIndex((L,i)=>!coBest[i]));coMenu();coFit();coLast=performance.now();}
function coClose(){if(co&&co.mode==='online')coEndOnline(true);else coEndOnline(false);co=null;coM.classList.remove('show');}
document.getElementById('coClose').onclick=()=>coClose();
(function coFrame(now){requestAnimationFrame(coFrame);if(!coM.classList.contains('show'))return;
  const dt=Math.min(.05,(now-coLast)/1000);coLast=now;coStep(dt);coDraw();
  if(!co&&coOv.dataset.k==='menu'&&now-coWaitT>1500){coWaitT=now;const sig=coOffers().map(o=>o.id).join();if(sig!==coOv._sig){coOv._sig=sig;coShowOv('menu');}}
})(performance.now());

/* ---------- into the arcade menu ---------- */
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'coop',n:'Sun & Rain',s:'Jump together to both doors',open:()=>openCoop(),
  live:()=>{const o=coOffers();return o.length?o[0].n+' is waiting for a partner':'';}});
GART.coop=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};
  r(0,0,48,30,'#2c2233');for(let y=0;y<30;y+=6)for(let x=(y/6%2)*7-7;x<48;x+=14)r(x,y,13,5,'#33283c');
  r(0,24,48,6,'#6e4d33');r(0,24,48,2,'#5aa84a');r(0,24,48,1,'#7cc85e');r(20,25,8,2,'#3f9fe0');r(20,25,3,1,'#a8dcfa');
  r(31,14,12,2,'#8a5a36');r(31,14,12,1,'#c99260');r(34,15,2,1,'#b35ad6');r(39,15,2,1,'#b35ad6');
  const spr=(k,x,y,f)=>CO_SPR[k].forEach((row,j)=>[...row].forEach((ch,i)=>{const c=CO_PAL[k][ch];if(c)r(x+(f<0?10-i:i),y+j,1,1,c);}));
  spr('sun',7,12,1);spr('rain',32,2,-1);r(24,6,3,1,'#ffc93a');r(23,7,5,2,'#ffc93a');r(25,9,1,1,'#e08a14');};
