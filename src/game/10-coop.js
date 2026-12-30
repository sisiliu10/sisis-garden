/* ================= Sun & Rain: a puzzle platformer for two ================= */
// Sunny (a little sun) and Drip (a raindrop) cross a garden together. Sunny must not touch water, Drip must not touch hot
// embers, sticky jam ('m') stops both. Gems for each, pressure plates, a lever and lifts, both have to stand at their own door.
// Since 25 Dec 2026 (Sisi: "stretch the whole screen", "more fun to play"): the whole screen is the game, on a phone the view
// follows you; every gem lets a rainbow grow across the sky, grass blooms where both have walked, a jump on the other one's
// head throws you high up (that is how you reach the rainbow star), mushrooms ('b') too, and a fall only costs a second.
// Play: online with someone at the same place (each on their own phone or laptop), two at one keyboard (WASD + arrows),
// two on one tablet (two sets of buttons), or alone (Sisi, 30 Dec 2026: only one of them to move): you are Sunny, Drip runs
// after you in your steps, nothing hurts Drip, Sunny takes both kinds of gems, a plate stays down, lifts and rafts go to and
// fro by themselves, either door will do. Online, each player moves their own
// character and sends it on a small channel of its own (bridge: window.__co); plates follow both characters on every
// screen, levers and gems travel as events, a fall restarts the level for both.
const CO_T=8,CO_C=30,CO_R=20,CO_LW=240,CO_LH=160;
const CO_G=560,CO_JUMP=-164,CO_HEAD=-215,CO_SHROOM=-232,CO_RUN=64,CO_FALL=260,CO_CW=8,CO_CH=11;
const CO_NAME={sun:'Sunny',rain:'Drip'};
// (one = the hint when you play alone, oneg = alone, which plate or lever starts which lift)
// levels: a grid filled with rectangles (# solid, f embers, w water, m mud), then the things in it (tile coordinates)
const CO_LEVELS=[
  {n:'Morning Dew',m:0,star:[3,5],
   fill:[['#',1,18,28,18],['f',7,18,8,18],['w',12,18,13,18],['m',18,18,19,18],['#',23,16,24,17],['#',25,14,27,17],
     ['#',1,13,22,13],['w',6,13,7,13],['f',14,13,15,13],['#',5,11,6,12],['#',2,9,4,12],
     ['#',7,8,21,8],['m',13,8,14,8],['#',26,8,28,8],['#',1,3,21,3],['#',26,3,28,3]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[3,2],rain:[6,2]},
   gem:[['sun',10,17],['sun',21,16],['sun',9,12],['sun',11,7],['sun',17,2],['rain',15,17],['rain',22,17],['rain',17,12],['rain',18,7],['rain',19,2]],
   btn:[[19,12,1]],lev:[[13,2,1]],plat:[{c:22,r:8,w:4,h:1,tc:22,tr:3,g:1}],
   tip:'Stand on the plate: the lift goes up',one:'The plate starts the lift'},
  {n:'The Long Pond',m:0,star:[16,6],
   fill:[['#',1,18,28,18],['m',9,18,20,18],['#',24,16,25,17],['#',26,14,28,17],['#',12,13,23,13],['f',19,13,20,13],['w',15,13,16,13]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[13,12],rain:[17,12]},
   gem:[['rain',11,16],['sun',16,16],['sun',21,17],['rain',22,17],['sun',20,12],['rain',15,12]],
   btn:[[3,17,1],[23,17,1]],lev:[],plat:[{c:6,r:17,w:3,h:1,tc:18,tr:17,g:1}],
   tip:'One holds the plate, one rides',one:'The plate starts the raft'},
  {n:'Root Cellar',m:1,star:[14,3],
   fill:[['#',1,18,28,18],['#',14,10,15,17],['#',1,9,9,9],['#',14,9,15,9],['#',20,9,28,9],['w',4,9,5,9],['f',24,9,25,9],['m',7,18,8,18],['m',21,18,22,18]],
   start:{sun:[2,17],rain:[27,17]},door:{sun:[6,8],rain:[23,8]},
   gem:[['sun',5,17],['sun',11,13],['sun',9,8],['sun',27,8],['rain',24,17],['rain',18,13],['rain',20,8],['rain',2,8]],
   btn:[[20,17,1],[6,17,2]],lev:[[3,8,2],[26,8,1]],plat:[{c:10,r:17,w:4,h:1,tc:10,tr:9,g:1},{c:16,r:17,w:4,h:1,tc:16,tr:9,g:2}],
   tip:'You lift each other up',one:'The plate starts the lift',oneg:[2,1]},
  // levels 4 to 8 (2 Dec 2026): each was checked with the game's own physics (every gem and both doors reachable, no
  // step can be skipped without the other one's help)
  {n:'Stepping Stones',m:0,star:[15,3],
   fill:[['#',15,10,16,12],['#',1,12,7,12],['w',8,12,9,12],['f',10,12,11,12],['#',12,12,12,12],['m',13,12,14,12],['w',17,12,18,12],['#',19,12,20,12],['f',21,12,22,12],['#',23,12,25,12],['#',27,14,28,18],['#',26,16,26,18],['#',1,18,5,18],['w',6,18,7,18],['#',8,18,9,18],['f',10,18,11,18],['#',12,18,13,18],['m',14,18,15,18],['#',16,18,17,18],['w',18,18,19,18],['f',20,18,21,18],['#',22,18,25,18]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[3,11],rain:[5,11]},
   gem:[['sun',7,15],['rain',11,15],['sun',14,16],['rain',15,16],['rain',18,17],['sun',21,17],['rain',22,9],['sun',18,9],['sun',15,9],['rain',16,9],['sun',9,9],['rain',10,9]],
   btn:[],lev:[],plat:[],
   tip:'Sunny likes embers, Drip likes water',one:'Embers are cosy, water is not'},
  {n:'Drawbridge',m:2,star:[9,2],
   fill:[['#',8,9,9,11],['#',1,11,5,11],['m',6,11,7,11],['f',10,11,11,11],['#',12,11,13,11],['w',14,11,15,11],['#',16,11,21,11],['#',1,18,9,18],['m',10,18,17,18],['#',18,18,28,18]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[2,10],rain:[4,10]},
   gem:[['sun',5,15],['rain',3,15],['sun',12,15],['rain',15,15],['sun',25,13],['rain',24,13],['rain',11,8],['sun',15,8],['sun',8,7],['rain',9,7],['rain',6,9]],
   btn:[[7,17,1],[21,17,2]],lev:[[19,17,1],[18,10,2]],plat:[{c:10,r:15,w:8,h:1,tc:10,tr:18,g:1},{c:23,r:17,w:4,h:1,tc:23,tr:11,g:2}],
   tip:'The plate lowers the bridge',one:'The plate starts the bridge'},
  {n:'Raft Ride',m:1,star:[14,10],
   fill:[['#',26,16,28,18],['#',1,18,3,18],['m',4,18,12,18],['#',13,18,15,18],['m',16,18,23,18],['w',24,18,24,18],['#',25,18,25,18]],
   start:{sun:[1,17],rain:[2,17]},door:{sun:[26,15],rain:[28,15]},
   gem:[['sun',1,14],['sun',6,14],['rain',9,14],['rain',14,13],['sun',13,15],['sun',18,14],['rain',21,14],['rain',24,17],['sun',27,13],['rain',3,14]],
   btn:[[14,17,2],[25,17,2]],lev:[[3,17,1]],plat:[{c:4,r:18,w:3,h:1,tc:10,tr:18,g:1},{c:16,r:18,w:2,h:1,tc:22,tr:18,g:2}],
   tip:'The lever sends the raft'},
  {n:'Two Towers',m:2,star:[3,1],
   fill:[['#',12,4,17,4],['#',14,5,15,18],['#',9,6,11,8],['#',18,6,20,8],['#',5,8,8,8],['#',12,8,13,8],['#',16,8,17,8],['#',21,8,24,8],['#',5,13,9,13],['#',20,13,24,13],['#',1,18,4,18],['f',5,18,6,18],['#',7,18,7,18],['m',8,18,9,18],['#',10,18,13,18],['#',16,18,19,18],['m',20,18,21,18],['#',22,18,22,18],['w',23,18,24,18],['#',25,18,28,18]],
   start:{sun:[2,17],rain:[27,17]},door:{sun:[13,3],rain:[16,3]},
   gem:[['sun',5,17],['sun',8,15],['sun',6,11],['sun',6,6],['sun',10,4],['sun',2,5],['rain',24,17],['rain',21,15],['rain',23,11],['rain',23,6],['rain',19,4],['rain',27,5]],
   btn:[[3,17,1],[22,12,2],[7,12,3],[22,7,4]],lev:[],plat:[{c:10,r:17,w:4,h:1,tc:10,tr:13,g:2},{c:1,r:13,w:4,h:1,tc:1,tr:8,g:4},{c:16,r:17,w:4,h:1,tc:16,tr:13,g:1},{c:25,r:13,w:4,h:1,tc:25,tr:8,g:3}],
   tip:'Every plate moves a lift',oneg:[1,3,2,4]},
  {n:'The Long Way Up',m:3,star:[24,6],
   fill:[['#',4,5,7,5],['w',8,5,9,5],['#',10,5,11,5],['f',12,5,13,5],['#',14,5,15,5],['m',16,5,17,5],['#',18,5,19,5],['w',20,5,21,5],['f',22,5,23,5],['#',24,5,28,5],['#',1,6,2,12],['#',3,8,3,12],['#',4,10,4,12],['f',5,12,5,12],['w',6,12,6,12],['#',7,12,7,12],['m',8,12,13,12],['#',14,12,14,12],['w',15,12,16,12],['#',17,12,17,12],['f',18,12,19,12],['#',20,12,22,12],['#',1,18,7,18],['m',8,18,19,18],['#',20,18,28,18]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[26,4],rain:[28,4]},
   gem:[['sun',11,15],['rain',14,15],['sun',17,15],['rain',22,16],['sun',26,14],['rain',18,10],['sun',15,10],['sun',9,10],['rain',12,10],['rain',2,4],['sun',6,10],['rain',5,10],['sun',8,3],['rain',12,3],['sun',16,3],['rain',17,3],['sun',22,4],['rain',21,4]],
   btn:[[21,17,2],[21,11,2],[14,11,3],[7,11,3]],lev:[[7,17,1]],plat:[{c:8,r:18,w:3,h:1,tc:17,tr:18,g:1},{c:24,r:17,w:4,h:1,tc:24,tr:12,g:2},{c:8,r:8,w:6,h:1,tc:8,tr:12,g:3}],
   tip:'Raft, lift, bridge'},
  // 25 Dec 2026: mushrooms and head jumps
  {n:'First Drops',m:0,star:[4,11],
   fill:[['#',1,18,28,18],['w',7,18,8,18],['f',12,18,13,18],['b',18,17,18,17],['#',21,13,28,13]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[24,12],rain:[27,12]},
   gem:[['rain',7,16],['sun',10,15],['sun',12,16],['rain',15,15],['sun',18,12],['rain',20,11]],
   btn:[],lev:[],plat:[],
   tip:'Hop on a head and fly',one:'Hop on Drip and fly'},
  {n:'Mushroom Lane',m:1,star:[5,3],
   fill:[['#',1,18,6,18],['m',7,18,10,18],['#',11,18,12,18],['b',11,17,12,17],['m',13,18,17,18],['#',18,18,19,18],['b',18,17,19,17],['m',20,18,22,18],['#',23,18,28,18],
     ['b',24,17,24,17],['#',26,12,28,12],['#',18,10,23,10],['f',20,10,21,10],['#',2,10,7,10]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[3,9],rain:[5,9]},
   gem:[['sun',9,13],['rain',11,12],['sun',15,12],['rain',18,13],['rain',22,14],['sun',27,16],['sun',20,8],['rain',21,7],['sun',13,8],['rain',10,8]],
   btn:[[28,11,1]],lev:[[7,9,1]],plat:[{c:15,r:10,w:3,h:1,tc:8,tr:10,g:1}],
   tip:'Bounce across the jam'},
  {n:'Piggyback',m:2,star:[25,2],
   fill:[['#',1,18,28,18],['#',10,13,28,17],['w',13,13,14,13],['#',21,8,28,12]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[25,7],rain:[27,7]},
   gem:[['sun',3,12],['rain',5,12],['rain',13,11],['sun',14,10],['sun',19,7],['rain',18,7],['sun',22,5],['rain',23,5]],
   btn:[],lev:[[11,12,1],[22,7,2]],plat:[{c:6,r:17,w:4,h:1,tc:6,tr:13,g:1},{c:17,r:12,w:4,h:1,tc:17,tr:8,g:2}],
   tip:'Too high? Hop on a head',one:'Too high? Hop on Drip'},
  {n:'Rainbow Hill',m:3,star:[20,1],
   fill:[['#',1,18,6,18],['m',7,18,9,18],['#',10,18,11,18],['b',10,17,11,17],['m',12,18,14,18],['#',15,18,16,18],['b',15,17,16,17],['m',17,18,18,18],['#',19,18,28,18],
     ['#',24,13,28,17],['b',28,12,28,12],['#',16,7,25,7],['w',18,7,19,7],['f',21,7,22,7],['#',1,7,6,7]],
   start:{sun:[2,17],rain:[4,17]},door:{sun:[2,6],rain:[4,6]},
   gem:[['sun',8,13],['rain',10,12],['sun',13,13],['rain',15,12],['sun',20,12],['rain',22,12],['rain',26,8],['sun',27,6],['rain',18,5],['sun',22,5],['sun',12,5],['rain',9,5]],
   btn:[[24,6,3]],lev:[[25,12,2],[6,6,3]],plat:[{c:20,r:17,w:4,h:1,tc:20,tr:13,g:2},{c:13,r:7,w:3,h:1,tc:7,tr:7,g:3}],
   tip:'Everything at once'},
];
// the order you play them in; a level keeps its number here for good (records and online partners go by it)
const CO_ORD=[8,3,10,0,9,1,4,2,5,6,7,11];
const CO_GCOL={1:'#6a3aa0',2:'#52a3b4',3:'#f2a03a',4:'#e8506c'};

/* ---------- sprites (11 x 12), drawn from little maps ---------- */
/* the first drawing of the two, still on the machine in the arcade list */
const CO_SPR={
  sun:["...O.O.O...","..OYOYOYO..",".OYYYYYYYO.","OYLLYYYYYYO","OYLYYYYYYYO","OYYEYYYEYYO","OYYEYYYEYYO","OYCYYYYYCYO","OYYYYMYYYYO",".OYYYYYYYO.","..OOOOOOO..","..F.....F.."],
  rain:[".....O.....","....OBO....","...OBBBO...","..OBLBBBO..",".OBLBBBBBO.","OBBBBBBBBBO","OBBEBBBEBBO","OBBEBBBEBBO","OBCBBBBBCBO",".OBBBMBBBO.","..OOOOOOO..","..F.....F.."],
};
const CO_PAL={sun:{O:'#9a4a12',Y:'#ffc93a',L:'#fff2a8',E:'#2a2430',C:'#ff8a5c',M:'#9a4a12',F:'#9a4a12'},rain:{O:'#1f4f9a',B:'#5cb8f2',L:'#d6f0ff',E:'#14233f',C:'#ff9ab8',M:'#1f4f9a',F:'#1f4f9a'}};

/* ---------- state ---------- */
const coM=document.getElementById('coM'),coCv=document.getElementById('coCv'),coX=coCv.getContext('2d'),coOv=document.getElementById('coOv'),coCtl=document.getElementById('coCtl'),coHint=document.getElementById('coHint');
let co=null,coLink=null,coHostId=null,coPartner='',coWaitT=0,coHiT=0,coLast=0,coIn={sun:{l:0,r:0,j:0},rain:{l:0,r:0,j:0}},coPend=null;
const coTouch=()=>matchMedia('(pointer:coarse)').matches;
let coBest={};try{coBest=JSON.parse(localStorage.getItem('garden-co-best')||'{}')||{};}catch(e){}

// a fresh level: the grid, the things in it, both characters at their start
function coGrid(n){const g=[...Array(CO_R)].map((_,r)=>[...Array(CO_C)].map((_,c)=>(r===0||r===CO_R-1||c===0||c===CO_C-1)?'#':' '));
  CO_LEVELS[n].fill.forEach(([ch,c0,r0,c1,r1])=>{for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++)g[r][c]=ch;});return g;}
function coLevel(n,mode,role){
  n=Math.max(0,Math.min(CO_LEVELS.length-1,n|0));   // a partner on an older version may send a level we do not have
  const L=CO_LEVELS[n],g=coGrid(n);
  const ch=k=>({k,x:L.start[k][0]*CO_T,y:(L.start[k][1]+1)*CO_T-CO_CH,vx:0,vy:0,f:k==='sun'?1:-1,g:true,coy:0,buf:0,on:null,door:false,dead:false,rt:0,anim:0,sq:0,sx0:0,safe:[L.start[k][0]*CO_T,(L.start[k][1]+1)*CO_T-CO_CH],calm:0,back:0,fell:0});
  co={n,L,g,mode,role:role||'sun',t:0,ph:'play',winT:0,bow:0,star:{x:L.star[0]*CO_T+4,y:L.star[1]*CO_T+4,got:false,gt:0},grass:{},row:0,rowT:0,
    ch:{sun:ch('sun'),rain:ch('rain')},
    gems:L.gem.map(([k,c,r])=>({k,x:c*CO_T+4,y:r*CO_T+4,got:false,gt:0})),
    btns:L.btn.map(([c,r,gr])=>({c,r,g:gr,on:false})),levs:L.lev.map(([c,r,gr])=>({c,r,g:gr,v:0})),
    plats:L.plat.map((p,i)=>({x0:p.c*CO_T,y0:p.r*CO_T,x1:p.tc*CO_T,y1:p.tr*CO_T,w:p.w*CO_T,h:p.h*CO_T,g:mode==='solo'&&L.oneg?L.oneg[i]:p.g,k:0,x:p.c*CO_T,y:p.r*CO_T,dx:0,dy:0,dir:1,rest:0})),
    boing:{},parts:[],sendT:0,sent:''};
  if(mode==='solo')coTrailNew();
  coCam=null;coShowOv(null);coPaintCtl();coHud();coSay(coBest[n]?'':mode==='solo'&&L.one||L.tip,5);
}
const coMine=k=>!co||co.mode!=='online'||co.role===k;   // characters this screen moves itself

/* ---------- physics ---------- */
function coTile(c,r){return (c<0||r<0||c>=CO_C||r>=CO_R)?'#':co.g[r][c];}
// solid rectangles near a box: full tiles, the floor under a pool (its top 5 px are liquid), the platforms
function coSolids(x,y,w,h,out){
  out.length=0;
  const c0=Math.floor(x/CO_T)-1,c1=Math.floor((x+w)/CO_T)+1,r0=Math.floor(y/CO_T)-1,r1=Math.floor((y+h)/CO_T)+1;
  for(let r=r0;r<=r1;r++)for(let c=c0;c<=c1;c++){const t=coTile(c,r);
    if(t==='#'||t==='b')out.push([c*CO_T,r*CO_T,CO_T,CO_T,null,t==='b']);else if(t==='f'||t==='w'||t==='m')out.push([c*CO_T,r*CO_T+5,CO_T,3,null]);}
  co.plats.forEach(p=>out.push([p.x,p.y,p.w,p.h,p]));
  return out;
}
const coHit=(a,b)=>a[0]<b[0]+b[2]&&a[0]+a[2]>b[0]&&a[1]<b[1]+b[3]&&a[1]+a[3]>b[1];
const CO_TMP=[];
// thrown up by a mushroom or the other one's head: always the same height, a held button changes nothing
function coFling(c,v){c.vy=v;c.g=false;c.on=null;c.coy=0;c.buf=0;c.fling=true;c.sq=-1;coSfx('boing',c.k);coBuzz(c,'tap');}
function coBuzz(c,k){if(coMine(c.k))try{buzzLive(k);}catch(e){}}
function coMove(c,inp,dt){
  if(c.dead)return;
  const want=(inp.r?1:0)-(inp.l?1:0);
  c.vx+=(want*CO_RUN-c.vx)*Math.min(1,dt*(c.g?20:12));if(Math.abs(c.vx)<.5)c.vx=0;
  if(want)c.f=want;
  // jump: a little forgiveness both ways (just after leaving an edge, just before landing)
  if(inp.j&&!inp.jl)c.buf=.12;inp.jl=inp.j;
  c.buf=Math.max(0,c.buf-dt);c.coy=c.g?.08:Math.max(0,c.coy-dt);
  if(c.buf>0&&c.coy>0){c.vy=CO_JUMP;c.buf=0;c.coy=0;c.g=false;c.on=null;c.fling=false;c.sq=-1;coSfx('jump',c.k);}
  if(!inp.j&&c.vy<-60&&!c.fling)c.vy+=CO_G*dt*1.4;  // let go early: a shorter hop
  c.vy=Math.min(CO_FALL,c.vy+CO_G*dt);
  // across, with a small step up (out of a pool, onto a plank)
  let nx=c.x+c.vx*dt;
  for(const s of coSolids(nx,c.y,CO_CW,CO_CH,CO_TMP)){const b=[nx,c.y,CO_CW,CO_CH];if(!coHit(b,s))continue;
    const top=s[1],feet=c.y+CO_CH;
    if(c.g&&feet-top<=6&&feet-top>0&&!coSolids(nx,top-CO_CH,CO_CW,CO_CH,[]).some(q=>q!==s&&coHit([nx,top-CO_CH,CO_CW,CO_CH],q))){c.y=top-CO_CH;continue;}
    nx=c.vx>0?s[0]-CO_CW:s[0]+s[2];c.vx=0;}
  c.x=clamp(nx,CO_T,CO_LW-CO_T-CO_CW);
  // up and down
  let ny=c.y+c.vy*dt,shroom=false;const fall=c.vy;c.g=false;c.on=null;
  for(const s of coSolids(c.x,ny,CO_CW,CO_CH,CO_TMP)){const b=[c.x,ny,CO_CW,CO_CH];if(!coHit(b,s))continue;
    if(c.vy>=0&&c.y+CO_CH<=s[1]+2+Math.max(0,c.vy*dt)){ny=s[1]-CO_CH;if(c.vy>120){coSfx('land',c.k);c.sq=1;}c.vy=0;c.g=true;c.on=s[4];if(s[5]&&Math.min(c.x+CO_CW,s[0]+CO_T)-Math.max(c.x,s[0])>=3)shroom=s;}
    else if(c.vy<0){ny=s[1]+s[3];c.vy=0;}}
  const o=co.ch[c.k==='sun'?'rain':'sun'],y0=c.y;c.y=ny;
  if(shroom&&fall>40){coFling(c,CO_SHROOM);co.boing[shroom[0]+'_'+shroom[1]]=co.t;return;}
  if(fall>40&&!c.g&&!o.dead&&(o.g||co.mode!=='solo')&&Math.abs(o.x-c.x)<(co.mode==='solo'?CO_CW+2:CO_CW-1)&&y0+CO_CH<=o.y+4&&ny+CO_CH>=o.y){coFling(c,CO_HEAD);o.sq=1;return;}
  if(!c.g){for(const s of coSolids(c.x,c.y+1,CO_CW,CO_CH,CO_TMP))if(coHit([c.x,c.y+1,CO_CW,CO_CH],s)&&c.y+CO_CH<=s[1]+.5){c.g=true;c.on=s[4];break;}}
  c.anim+=dt*(Math.abs(c.vx)>8?1:0);
}
// alone: once started, a lift goes to and fro and rests at both ends; it never comes down on you
const CO_REST=1.3;
function coShuttle(p,len,dt){
  if(p.rest>0){p.rest-=dt;return p.k;}
  let k=clamp(p.k+p.dir*30/len*dt,0,1);const c=co.ch.sun,at=q=>[Math.round(p.x0+(p.x1-p.x0)*q),Math.round(p.y0+(p.y1-p.y0)*q),p.w,p.h],b=at(k);
  if(b[1]>p.y&&!c.dead&&c.on!==p&&c.y>p.y&&coHit([c.x,c.y-1,CO_CW,CO_CH],b)){p.dir=-p.dir;return p.k;}
  if(k===0||k===1){p.dir=k?-1:1;p.rest=CO_REST;}return k;}
function coPlatStep(dt){
  const act={};co.btns.forEach(b=>{if(b.on)act[b.g]=1;});co.levs.forEach(l=>{if(l.v)act[l.g]=1;});
  co.plats.forEach(p=>{const len=Math.hypot(p.x1-p.x0,p.y1-p.y0)||1,want=act[p.g]?1:0,k0=p.k;
    p.k=co.mode==='solo'?(want?coShuttle(p,len,dt):p.k):want>p.k?Math.min(1,p.k+30/len*dt):Math.max(0,p.k-30/len*dt);
    const nx=Math.round(p.x0+(p.x1-p.x0)*p.k),ny=Math.round(p.y0+(p.y1-p.y0)*p.k);p.dx=nx-p.x;p.dy=ny-p.y;p.x=nx;p.y=ny;
    if(p.k!==k0&&!p.hum){p.hum=1;coSfx('lift');}if(p.k===k0)p.hum=0;});
  // riders go along; anyone the platform runs into is pushed out of its way
  for(const k in co.ch){const c=co.ch[k];if(c.dead||(k==='rain'&&co.mode==='solo'))continue;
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
  if(own)co.gems.forEach((gm,i)=>{if(gm.got||(gm.k!==c.k&&co.mode!=='solo'))return;if(Math.abs(c.x+CO_CW/2-gm.x)<7&&Math.abs(c.y+CO_CH/2-gm.y)<8){coGem(i,true);}});
  if(own&&!co.star.got&&Math.abs(c.x+CO_CW/2-co.star.x)<8&&Math.abs(c.y+CO_CH/2-co.star.y)<9){coStar(true);}
  if(own)co.levs.forEach((l,i)=>{if(!coHit([c.x,c.y,CO_CW,CO_CH],[l.c*CO_T,l.r*CO_T,CO_T,CO_T]))return;
    const v=co.mode==='solo'?1:c.vx>15?1:c.vx<-15?0:l.v;if(v!==l.v){l.v=v;coSfx('lever');coSend({t:'lev',i,v});}});
  const at=k=>{const d=co.L.door[k];return c.g&&coHit([c.x+2,c.y,CO_CW-4,CO_CH],[d[0]*CO_T-2,(d[1]-1)*CO_T,CO_T+4,CO_T*2]);};
  if(co.mode==='solo'){const on=(at('sun')||at('rain'))&&Math.abs(c.vx)<5;co.ch.sun.door=co.ch.rain.door=on;}   // stop at a door; running past is fine
  else c.door=at(c.k);
}
/* ---------- alone: Drip runs after you in your own steps ---------- */
// The trail holds where Sunny was; a point on a lift is kept relative to the lift. While Sunny is in the air Drip waits,
// so you can turn round and hop on Drip's head.
const CO_LAG=13;
function coTrailNew(){const s=co.ch.sun,d=co.ch.rain;d.x=s.x;d.y=s.y;co.trail=[{p:null,x:s.x-CO_LAG,y:s.y,g:true,d:0}];if(s.x-CO_LAG<CO_T)co.trail[0].x=s.x+CO_LAG;coTrailAdd();coFriendTo(co.trail[0],0);}
const coTrailAt=q=>q.p?[q.p.x+q.x,q.p.y+q.y]:[q.x,q.y];
function coTrailAdd(){const T=co.trail,s=co.ch.sun,p=s.on||null,q={p,x:s.x-(p?p.x:0),y:s.y-(p?p.y:0),g:s.g,d:0},l=T[T.length-1],a=coTrailAt(l),b=coTrailAt(q);
  if(l.p===p&&l.g===q.g&&Math.abs(l.x-q.x)+Math.abs(l.y-q.y)<.3)return;q.d=Math.hypot(a[0]-b[0],a[1]-b[1]);T.push(q);}
function coFriendTo(q,dt){const d=co.ch.rain,[x0,y]=coTrailAt(q),x=x0+(co.off||0),on=q.g?q.p:null,mx=x-d.x-(on&&on===d.on?on.dx:0);
  if(dt){d.vx=mx/dt;d.vy=q.g?0:(y-d.y)/dt;if(Math.abs(mx)>.2)d.f=mx>0?1:-1;else if(q.g)d.f=co.ch.sun.x<x?-1:1;if(Math.abs(d.vx)>8)d.anim+=dt;}
  d.x=x;d.y=y;d.g=q.g;d.on=on;}
function coFriend(dt){
  const T=co.trail,s=co.ch.sun;if(!s.dead)coTrailAdd();let lag=0;for(let i=1;i<T.length;i++)lag+=T[i].d;
  const step0=Math.max(CO_RUN*1.1,(lag-CO_LAG)*5)*dt;let step=step0;
  while(T.length>1){const q=T[0],far=s.g&&!s.dead?lag>CO_LAG||q.p!==(s.on||null):lag>60;
    if((q.g&&!far)||step<=0)break;step-=T[1].d;lag-=T[1].d;T.shift();}
  // your steps ended right where you stand (a jump onto a ledge, a fall): Drip makes room beside you, where there is ground
  const q=T[0];let want=0;co.off=co.off||0;
  if(q.g&&!s.g&&!s.dead)want=co.off;else if(q.g&&!s.dead&&q.p===(s.on||null)&&lag<CO_LAG){
    const ok=e=>{const x=coTrailAt(q)[0]+e*CO_LAG;if(q.p)return x>=q.p.x-2&&x+CO_CW<=q.p.x+q.p.w+2;const n=Math.floor((q.y+CO_CH+2)/CO_T);return [x,x+CO_CW-1].every(a=>coTile(Math.floor(a/CO_T),n)==='#'&&coTile(Math.floor(a/CO_T),n-1)===' ');};
    const e=co.off?Math.sign(co.off):-s.f;want=(ok(e)?e:ok(-e)?-e:0)*(CO_LAG-lag);}
  co.off+=clamp(want-co.off,-CO_RUN*dt,CO_RUN*dt);
  coFriendTo(T[0],dt);}
function coDie(c,t,own){
  if(c.dead||co.ph!=='play')return;c.dead=true;c.back=.65;coBuzz(c,'double');
  coPuff(c.x+4,c.y+6,c.k==='sun'?['#ffd23f','#f2a03a','#fffdf7']:['#7fb2e8','#9fc4ef','#ffffff'],14);
  coSfx('die');if(own)coSend({t:'die',k:c.k,w:t});
}
// back on the last firm ground, a moment later
function coBack(c){c.x=c.safe[0];c.y=c.safe[1];c.vx=c.vy=0;c.dead=false;c.g=true;c.on=null;c.fling=false;c.sq=-1;c.fell=0;co.sent='';coPuff(c.x+4,c.y+8,['#ffffff','#eef3f2'],8);}
function coSafe(c,dt){   // firm ground: no lift, no pool or mushroom right beside it
  if(!c.g||c.on){c.calm=0;return;}const r=Math.floor((c.y+CO_CH+2)/CO_T),c0=Math.floor(c.x/CO_T),c1=Math.floor((c.x+CO_CW-1)/CO_T);
  for(let q=c0;q<=c1;q++)if(coTile(q,r)!=='#')return;
  c.calm+=dt;if(c.calm>.12)c.safe=[c.x,r*CO_T-CO_CH];}
function coPuff(x,y,C,n){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+Math.random();co.parts.push({x,y,vx:Math.cos(a)*(14+Math.random()*34),vy:Math.sin(a)*(14+Math.random()*30)-22,t:0,l:.45+Math.random()*.35,c:C[i%C.length]});}}
const CO_BOW=['#e8506c','#f2a03a','#ffd23f','#7dc46c','#7fb2e8','#c9a6e8'];
function coStar(own){if(co.star.got)return;co.star.got=true;co.star.gt=0;coSfx('star');coPuff(co.star.x,co.star.y,CO_BOW,24);try{buzzLive('win');}catch(e){}coHud('star');if(own)coSend({t:'star'});}
function coGem(i,own){const gm=co.gems[i];if(!gm||gm.got)return;gm.got=true;gm.gt=0;
  co.row=co.t-co.rowT<2.5?co.row+1:0;co.rowT=co.t;coSfx('gem',gm.k);   // one after the other: each sounds a step higher
  coPuff(gm.x,gm.y,gm.k==='sun'?['#ffd23f','#fffdf7']:['#9fc4ef','#ffffff'],7);coHud(gm.k);
  if(own){try{buzzLive('tick');}catch(e){}coSend({t:'gem',i});}}

function coStep(dt){
  if(!co)return;
  co.parts.forEach(p=>{p.t+=dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.vy+=(p.slow?12:200)*dt;});co.parts=co.parts.filter(p=>p.t<p.l);
  co.gems.forEach(gm=>{if(gm.got)gm.gt+=dt;});
  if(co.star.got)co.star.gt+=dt;for(const k in co.ch){const c=co.ch[k];c.sq+=(0-c.sq)*Math.min(1,dt*9);}
  {const w=co.ph==='win'?1:.92*co.gems.filter(g=>g.got).length/co.gems.length;co.bow+=clamp(w-co.bow,-dt*.5,dt*(co.ph==='win'?.7:.22));}
  if(co.ph==='win'){co.winT+=dt;if(!co.carded&&co.winT>1.7){co.carded=1;coShowOv('win');}else if(!co.carded&&Math.random()<dt*26)co.parts.push({x:Math.random()*CO_LW,y:-20,vx:(Math.random()-.5)*20,vy:20+Math.random()*30,t:0,l:2.6,slow:1,c:CO_BOW[Math.floor(Math.random()*6)]});return;}
  if(co.ph!=='play')return;
  co.t+=dt;
  // the other player's character (online): carried on from the last thing they sent
  if(co.mode==='online'){const o=co.ch[co.role==='sun'?'rain':'sun'],age=Math.min(.25,(performance.now()-o.rt)/1000);
    if(o.rt){const px=o.sx+o.svx*age,py=o.sy+(o.sg?0:o.svy*age+.5*CO_G*age*age);o.x+=(px-o.x)*Math.min(1,dt*14);o.y+=(py-o.y)*Math.min(1,dt*14);o.vx=o.svx;o.g=o.sg;if(Math.abs(o.svx)>8)o.anim+=dt;}}
  // plates follow whoever stands on them, on every screen
  co.btns.forEach(b=>{const was=b.on;b.on=(was&&co.mode==='solo')||Object.values(co.ch).some(c=>!c.dead&&c.g&&coHit([c.x,c.y,CO_CW,CO_CH],[b.c*CO_T+1,b.r*CO_T+3,CO_T-2,CO_T-3]));if(b.on&&!was)coSfx('plate');});
  coPlatStep(dt);
  for(const k of ['sun','rain']){const c=co.ch[k];if(!coMine(k)||(k==='rain'&&co.mode==='solo'))continue;
    const inp=co.mode==='local'?coIn[k]:coIn.any;
    if(c.dead){if((c.back-=dt)<=0)coBack(c);else continue;}
    let left=dt;while(left>0){const s=Math.min(left,1/120);coMove(c,inp,s);left-=s;}
    coTouchStep(c,true);coSafe(c,dt);}
  if(co.mode==='solo')coFriend(dt);
  for(const k in co.ch)coWalked(co.ch[k]);
  if(co.mode==='online'){const o=co.ch[co.role==='sun'?'rain':'sun'];if(!o.dead)coTouchStep(o,false);else if((o.back-=dt)<-6)o.dead=false;if(!co.ch[co.role].dead)coSendMe(dt);}
  // both at their doors: done
  if(co.ch.sun.door&&co.ch.rain.door){co.winT+=dt;if(co.winT>.5&&(co.mode!=='online'||co.role==='sun')){coWin(true);}}else co.winT=0;
}
// sun and rain make things grow: a tuft of grass remembers who walked over it, after both it blooms
function coWalked(c){if(c.dead||!c.g||c.on)return;const r=Math.floor((c.y+CO_CH+2)/CO_T),q=Math.floor((c.x+CO_CW/2)/CO_T);if(coTile(q,r)!=='#'||q<1||q>CO_C-2)return;
  const k=q+'_'+r,G=co.grass,w=G[k]||(G[k]={c:q,r,b:0,t:0}),b=w.b|(c.k==='sun'?1:2);if(b===w.b)return;w.b=b;w.t=co.t;if(b===3){coPuff(q*CO_T+4,r*CO_T-3,['#f4a7b9','#ffd23f'],3);coSfx('bloom');}}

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
    if(room)room.presence({co:{id:coHostId,n:(me().name||'Me').slice(0,14),ph:'play'}}).catch(()=>{});coLevel(coPend||0,'online','sun');coSay('You are Sunny',4);return;}
  if(m.t==='go'&&!coHostId){coPartner=str(m.n,14)||coPartner||'Friend';coLevel(num(m.lv,0)|0,'online','rain');coSay('You are Drip',4);return;}
  if(m.t==='bye'){const who=coPartner||'Your friend';coEndOnline(false);coMenu();coSay(who+' left',5);return;}
  if(!co||co.mode!=='online')return;
  const o=co.ch[co.role==='sun'?'rain':'sun'];
  if(m.t==='s'){o.sx=num(m.x,o.x);o.sy=num(m.y,o.y);o.svx=num(m.vx,0);o.svy=num(m.vy,0);o.sg=!!m.g;o.f=m.f<0?-1:1;o.door=!!m.d;o.rt=performance.now();if(o.dead){o.dead=false;o.x=o.sx;o.y=o.sy;}
    if(Math.hypot(o.sx-o.x,o.sy-o.y)>40){o.x=o.sx;o.y=o.sy;}}
  else if(m.t==='gem')coGem(m.i|0,false);
  else if(m.t==='star')coStar(false);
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
function coOffers(){try{return playPeers().filter(p=>!p.isMe&&p.presence&&p.presence.co&&p.presence.co.ph==='wait'&&/^[\w-]{4,40}$/.test(p.presence.co.id||'')).map(p=>({id:p.presence.co.id,n:str(p.presence.co.n,14)||'Friend'}));}catch(e){return [];}}
function coHost(lv){
  if(!window.__co||!room){coSay('No connection right now',4);return;}
  coEndOnline(false);coPend=lv;coHostId='s'+Date.now().toString(36)+Math.random().toString(36).slice(2,6);
  coLink=window.__co.open(coHostId,coOnMsg);room.presence({co:{id:coHostId,n:(me().name||'Me').slice(0,14),ph:'wait'}}).catch(()=>{});
  co=null;coShowOv('wait');
}
function coJoin(of){
  if(!window.__co)return;coEndOnline(false);coPartner=of.n;coLink=window.__co.open(of.id,coOnMsg);co=null;coShowOv('join');coHiT=0;
  // say hello until the host answers (their channel may still be connecting)
  const hello=()=>{if(!coLink||co||!coM.classList.contains('show'))return;coLink.send({t:'hi',n:(me().name||'Me').slice(0,14)});if(++coHiT<12)setTimeout(hello,900);else{coEndOnline(false);coMenu();coSay('Could not reach '+of.n,5);}};
  setTimeout(hello,300);
}

/* ---------- restart, win, the end of a level ---------- */
function coRestart(tell){if(!co)return;const n=co.n,mode=co.mode,role=co.role;coLevel(n,mode,role);if(tell)coSend({t:'restart'});}
function coWin(tell){
  if(!co||co.ph!=='play')return;co.ph='win';co.winT=0;if(tell)coSend({t:'win'});try{Sfx.yay();buzzLive('win');}catch(e){}
  const got=co.gems.filter(g=>g.got).length,all=co.gems.length,stars=1+(got===all?1:0)+(co.star.got?1:0),b=coBest[co.n],rec=!b||!b.t||co.t<b.t;
  coBest[co.n]={s:Math.max(stars,b&&b.s||0),t:rec?Math.round(co.t*10)/10:b.t};try{localStorage.setItem('garden-co-best',JSON.stringify(coBest));}catch(e){}
  const coins=typeof arcCoins==='function'?arcCoins(4*stars):0;
  co.res={got,all,stars,coins,rec,star:co.star.got,old:!!b};coCtl.hidden=true;coHud();coSay('');
}

/* ---------- the view: whole screen, one canvas pixel per game pixel, enlarged by CSS ---------- */
// On a phone held upright the view is about 130 pixels wide and follows whoever you move; everywhere else (computer, phone held
// sideways, two on one screen) the whole level shows. x of the level on screen = V.lx (or minus the camera), y = V.ly.
let coV={k:3,W:240,H:180,lx:0,ly:0,follow:false,key:''},coCam=null,coArt=null;
function coFit(){
  const dpr=devicePixelRatio||1,w=coM.clientWidth,h=coM.clientHeight;if(w<80||!coM.classList.contains('show'))return;
  const up=w<h&&w<600,follow=up&&!(co&&co.mode==='local'),k=Math.max(1,Math.floor((follow?Math.min(w*dpr/124,h*dpr/205):Math.min(w*dpr/226,h*dpr/168))+.001));
  const W=Math.ceil(w*dpr/k),H=Math.ceil(h*dpr/k),sat=Math.ceil(SAT*dpr/k),sab=Math.ceil(SAB*dpr/k);
  const low=!coOv.hidden&&coOv.dataset.k!=='win'?Math.ceil(coOv.offsetHeight*dpr/k)+4:!coCtl.hidden&&up?Math.ceil(106*dpr/k):0;   // what lies over the soil at the bottom
  const ly=Math.round(low?Math.min(H-sab-low-148,H*.5):Math.min(H-154-(H-168)*.25,H*.5));
  if(coCv.width!==W||coCv.height!==H){coCv.width=W;coCv.height=H;coX.imageSmoothingEnabled=false;}
  coCv.style.width=W*k/dpr+'px';coCv.style.height=H*k/dpr+'px';
  coV={k,W,H,sat,sab,ly,follow:W<CO_LW-8,lx:Math.round((W-CO_LW)/2),px:k/dpr};
}
addEventListener('resize',()=>{if(coM.classList.contains('show'))coFit();});

/* ---------- drawing: everything that stands still is painted once per level and size ---------- */
const CO_SOIL=[['#a06c48','#8a5a36','#6b4430'],['#6b4430','#5a3420','#3b2a22']];
function coOval(x,cx,cy,rx,ry,c){x.fillStyle=c;for(let y=-Math.floor(ry);y<=Math.floor(ry);y++){const w=Math.floor(rx*Math.sqrt(Math.max(0,1-(y*y)/((ry+.4)*(ry+.4))))+.3);x.fillRect(Math.round(cx)-w,Math.round(cy)+y,w*2+1,1);}}
function coWorld(n){   // the ground, ledges and hedges of level n, from 20 px above the level down to the screen's bottom edge
  const V=coV,g=coGrid(n),L=CO_LEVELS[n],P=BEE_SKIES[L.m],G=P.gr,S0=CO_SOIL[L.m===3?1:0],M=Math.max(10,V.lx+4),w=CO_LW+M*2,h=Math.max(180,V.H-V.ly+22),r=rng(31+n*7);
  const at=(c,q)=>q>=CO_R-1?'#':q<0?' ':c<=0||c>=CO_C-1?(q>=18?'#':' '):q===0?' ':g[q][c];
  const land=beeArt(w,h,x=>{
    const R=(a,b,c,d,e)=>beeR(x,a+M,b+20,c,d,e),c0=-Math.ceil(M/CO_T),c1=CO_C+Math.ceil(M/CO_T);
    for(let q=1;q<CO_R;q++)for(let c=c0;c<c1;c++){const t=at(c,q),X=c*CO_T,Y=q*CO_T;
      if(t==='#'){const deep=!' b'.includes(at(c,q-1))&&!' b'.includes(at(c,q-2));R(X,Y,CO_T,CO_T,deep?S0[1]:S0[0]);if(at(c,q+1)!=='#')R(X,Y+6,CO_T,2,S0[1]);}
      else if(t==='f'||t==='w'||t==='m'){R(X,Y+2,CO_T,6,t==='f'?'#d9483b':t==='w'?'#4b9bd6':'#6a3aa0');R(X,Y+6,CO_T,2,S0[1]);}}
    R(-M,CO_LH,w,h,S0[1]);R(-M,CO_LH+14,w,h,S0[2]);
    for(let a=-M;a<CO_LW+M;){const z=9+Math.floor(r()*16);R(a,CO_LH+13,Math.ceil(z*.6),1,S0[2]);a+=z;}
    for(let i=0;i<w*h/2600;i++){const a=Math.floor(r()*w)-M,b=CO_LH+4+Math.floor(r()*(h-CO_LH-20));R(a,b,5,3,'#b5aa93');R(a+1,b-1,3,1,'#d9c4a3');R(a+1,b,2,1,'#d9c4a3');}   // a few stones deep down
    for(let q=1;q<CO_R;q++)for(let c=c0;c<c1;c++){if(at(c,q)!=='#'||!' b'.includes(at(c,q-1)))continue;const X=c*CO_T,Y=q*CO_T;   // grass on top, hanging over in tufts
      R(X,Y,CO_T,3,G[1]);R(X,Y,CO_T,1,G[0]);let z=0;while(z<8){const l=1+Math.floor(r()*3),d=Math.floor(r()*3);R(X+z,Y+3,Math.min(l,8-z),d,G[2]);z+=l;}
      const le=at(c-1,q)!=='#',ri=at(c+1,q)!=='#',pool=z=>'fwm'.includes(z)&&z!==' ';if(le&&!pool(at(c-1,q)))x.clearRect(X+M,Y+20,1,1);if(ri&&!pool(at(c+1,q)))x.clearRect(X+M+7,Y+20,1,1);}
  });
  const x=land.getContext('2d');
  // hedges to the left and right, as high as the level
  const hedge=beeArt(w,h,x=>{const T=P.tree;[[1,0],[-1,CO_LW]].forEach(([d,e])=>{const X=a=>e+d*a+M+(d<0?-1:0),B=[];const wide=Math.min(20,M-6);for(let y=CO_LH-20,i=0;y>-2;y-=10,i++){B.push([1-Math.floor(r()*2),y,6]);if(wide>8)B.push([-wide+1+Math.floor(r()*2),y+4,6]);}
    beeR(x,Math.min(X(1),X(-wide+1)),18,Math.abs(wide)+1,CO_LH-10,T[1]);if(wide>8)B.push([-wide/2,-3,7]);
    [[T[2],0,0],[T[1],-1,1.2]].forEach(([c,o,s])=>B.forEach(b=>beeDisc(x,X(b[0]),b[1]+20+o,b[2]-s,c)));B.forEach((b,i)=>{if(i%3===0){beeR(x,X(b[0])-2,b[1]+16,3,1,T[0]);beeR(x,X(b[0])-3,b[1]+17,2,2,T[0]);}});});x.clearRect(0,CO_LH+6,w,h);});
  const o=document.createElement('canvas');o.width=w;o.height=h;const q=o.getContext('2d');q.drawImage(hedge,0,0);q.drawImage(land,0,0);
  return {cv:o,M};
}
function coScene(n){
  const V=coV,key=[n,V.W,V.H,V.ly].join();if(coArt&&coArt.key===key)return coArt;
  const m=CO_LEVELS[n].m,gy=V.ly+144;coArt={key,m,gy,back:beeWorld(m,V.W,gy+BEE_GROUND,V.sat),land:coWorld(n),bow:null,bowN:-1};return coArt;
}
// the rainbow: six bands from the left foot to the right one, as far as you got
function coBowDraw(A,p){
  const V=coV,R=Math.floor(Math.min(V.W*.5-5,A.gy-52-V.sat-22)),top=A.gy-52-R,st=Math.round(p*90);if(R<20||!st)return;
  if(A.bowN!==st){A.bowN=st;const w=R*2+1,h=A.gy-20-top,c=A.bow||(A.bow=beeCv(w,h)),x=c.getContext('2d'),im=x.createImageData(w,h),C=CO_BOW.map(c=>hex(mix(c,A.m===3?'#8fa0d6':BEE_SKIES[A.m].sky[1],.35))),b=V.W>200?4:3,leg=h-R,len=leg*2+Math.PI*R,s=st/90*len;
    for(let y=0;y<h;y++)for(let a=0;a<w;a++){const dx=a-R,dy=y-R,d=dy>0?Math.abs(dx):Math.hypot(dx,dy),i=Math.floor((R+.5-d)/b);if(i<0||i>5)continue;
      const at=dy>0?(dx<0?leg-dy:leg+Math.PI*R+dy):leg+(dy||dx>0?Math.atan2(dy,dx)+Math.PI:0)*R;if(at>s)continue;const k=(y*w+a)*4;im.data[k]=C[i][0];im.data[k+1]=C[i][1];im.data[k+2]=C[i][2];im.data[k+3]=255;}
    x.putImageData(im,0,0);}
  coX.drawImage(A.bow,Math.round(V.W/2)-R,top);
}
/* the two of you: a little sun with turning rays, a raindrop. q: -1 stretched, 0, 1 squashed; step 0 standing, 1, 2 walking */
const coFigs={};
function coFig(k,q,step,blink,ray){
  const key=k+q+step+(blink?1:0)+ray;if(coFigs[key])return coFigs[key];
  return coFigs[key]=beeArt(23,23,x=>{const cx=11,rx=q>0?6:q<0?4:5,ry=q>0?4:q<0?6:5,cy=19-ry-(q?0:0),F=k==='sun';
    beeR(x,cx-3,19+(step===1?0:1),2,step===1?1:1,'#8a5a36');beeR(x,cx+2,19+(step===2?0:1),2,1,'#8a5a36');
    if(F){for(let i=0;i<8;i++){const a=(i+(ray?.5:0))*Math.PI/4,c=Math.round(cx+Math.cos(a)*(rx+2.6)),d=Math.round(cy+Math.sin(a)*(ry+2.6));if(d<19)beeR(x,c-(Math.cos(a)<-.3?1:0),d-(Math.sin(a)<-.3?1:0),2,2,'#f2a03a');}
      coOval(x,cx,cy,rx,ry,'#f2a03a');coOval(x,cx,cy-1,rx,ry-1,'#ffd23f');beeR(x,cx-3,cy-ry+1,3,1,'#f6ead2');beeR(x,cx-4,cy-ry+2,2,1,'#f6ead2');}
    else{const tip=cy-ry-4;beeR(x,cx,tip,1,2,'#7fb2e8');beeR(x,cx-1,tip+2,3,2,'#7fb2e8');beeR(x,cx-2,tip+3,5,2,'#7fb2e8');
      coOval(x,cx,cy,rx,ry,'#4b9bd6');coOval(x,cx,cy-1,rx,ry-1,'#7fb2e8');beeR(x,cx-3,cy-ry+2,1,3,'#ffffff');beeR(x,cx-2,cy-ry+1,1,1,'#ffffff');}
    const e=cy-1;if(blink){beeR(x,cx-1,e+1,2,1,BEE_INK);beeR(x,cx+3,e+1,2,1,BEE_INK);}else{beeR(x,cx-1,e,1,2,BEE_INK);beeR(x,cx+3,e,1,2,BEE_INK);}
    beeR(x,cx-3,e+2,2,1,F?'#e8506c':'#f4a7b9');beeR(x,cx+4,e+2,1,1,F?'#e8506c':'#f4a7b9');beeR(x,cx+1,e+2,1,1,BEE_INK);});
}
function coBlit(x,cv,a,b,flip){if(!flip){x.drawImage(cv,a,b);return;}x.save();x.translate(a+cv.width,b);x.scale(-1,1);x.drawImage(cv,0,0);x.restore();}
function coDrawFig(k,x0,y0,f,o){const t=o.t,b=(t+(k==='sun'?0:1.7))%3.7<.13;coBlit(coX,coFig(k,o.q||0,o.step||0,b,Math.floor(t*2.5)%2),x0-11,y0-21,f<0);}
/* small things, each with its ink rim */
const coGemCv={sun:beeArt(11,11,x=>{coOval(x,5,5,3,3,'#f2a03a');[[5,1],[5,9],[1,5],[9,5]].forEach(q=>beeR(x,q[0],q[1],1,1,'#f2a03a'));beeR(x,3,3,4,4,'#ffd23f');beeR(x,3,3,2,2,'#fffdf7');}),
  rain:beeArt(11,11,x=>{beeR(x,5,1,1,2,'#7fb2e8');beeR(x,4,3,3,1,'#7fb2e8');coOval(x,5,6,3,3,'#4b9bd6');beeR(x,3,4,4,4,'#7fb2e8');beeR(x,3,5,1,2,'#ffffff');})};
const coStarCv=CO_BOW.map((_,n)=>beeArt(17,17,x=>{const C=i=>CO_BOW[(i+n)%6];["......##......","......##......",".....####.....",".....####.....","##############",".############.","..##########..","...########...","...########...","..##########..","..####..####..","..##......##.."].forEach((l,j)=>[...l].forEach((c,i)=>{if(c==='#')beeR(x,i+1,j+2,1,1,C(Math.floor(j/2)));}));beeR(x,7,5,1,3,'#fffdf7');}));
const coDoors={};
function coDoor(k,on){const key=k+on;return coDoors[key]||(coDoors[key]=beeArt(20,28,x=>{const S=k==='sun';
  beeR(x,4,10,12,17,'#cf7652');beeR(x,5,9,10,1,'#cf7652');beeR(x,6,8,8,1,'#cf7652');beeR(x,4,10,1,17,'#e9b9a9');
  if(on){beeR(x,6,11,8,16,'#ffd23f');beeR(x,7,10,6,1,'#ffd23f');beeR(x,7,12,6,15,'#fffdf7');}
  else{beeR(x,6,11,8,16,'#8a5a36');beeR(x,7,10,6,1,'#8a5a36');beeR(x,8,11,1,16,'#6b4430');beeR(x,11,11,1,16,'#6b4430');beeR(x,12,19,1,2,'#ffd23f');}
  if(S){coOval(x,10,4,2,2,'#ffd23f');[[10,1],[7,4],[13,4],[8,2],[12,2]].forEach(q=>beeR(x,q[0],q[1],1,1,'#f2a03a'));}else{beeR(x,10,1,1,2,'#7fb2e8');coOval(x,10,5,2,2,'#4b9bd6');beeR(x,9,3,2,3,'#7fb2e8');beeR(x,9,4,1,1,'#ffffff');}}));}
const coPlatCv={};
function coPlat(w,g){const key=w+'_'+g;return coPlatCv[key]||(coPlatCv[key]=beeArt(w+2,10,x=>{beeR(x,1,1,w,8,'#c69f72');beeR(x,1,1,w,2,'#e9b9a9');beeR(x,1,7,w,2,'#8a5a36');for(let a=8;a<w;a+=8)beeR(x,a,1,1,8,'#8a5a36');beeR(x,1,4,w,2,CO_GCOL[g]);}));}
const coShroomCv=[0,1].map(q=>beeArt(12,12,x=>{beeR(x,4,q?8:7,4,q?3:4,'#f6ead2');beeR(x,7,q?8:7,1,q?3:4,'#d9c4a3');const y=q?4:2;beeR(x,3,y,6,1,'#e8506c');beeR(x,2,y+1,8,2,'#e8506c');beeR(x,1,y+3,10,2,'#e8506c');beeR(x,1,y+5,10,1,'#b97a8c');beeR(x,3,y+1,2,2,'#fffdf7');beeR(x,7,y+3,2,2,'#fffdf7');}));
const CO_BLOOM=[['#f4a7b9','#ffd23f'],['#ffffff','#ffd23f'],['#ffd23f','#8a5a36'],['#c9a6e8','#fffdf7'],['#e8506c','#ffd23f']];

function coDraw(){
  const X=coX,V=coV,t=performance.now()/1000,n=co?co.n:CO_ORD[coPick],A=coScene(n),B=A.back,L=CO_LEVELS[n],gy=A.gy;
  // where to look: with you (or whoever moves), before a round slowly along the level
  let lx=V.lx;
  if(V.follow){const max=CO_LW-V.W,want=!co?max*(.5-.5*Math.cos(t*.22)):co.ph==='win'?(co.ch.sun.x+co.ch.rain.x)/2+4-V.W/2:(c=>c.x+4+c.f*10-V.W/2)(co.ch[co.role]),w=clamp(want,-2,max+2);
    coCam=coCam===null?w:coCam+(w-coCam)*Math.min(1,coDt*(co?5.5:2));lx=-Math.round(coCam);}
  const ly=V.ly,far=V.follow?coCam:0,run=(c,s,y)=>{for(let a=-(((Math.floor(s))%c.width+c.width)%c.width);a<V.W;a+=c.width)X.drawImage(c,a,y);};
  X.drawImage(B.sky,0,0);if(co)coBowDraw(A,co.bow);
  for(let i=0;i<4;i++){const sp=V.W+60;X.drawImage(B.clouds[i%2],Math.round(((i*71+t*1.5-far*.08)%sp+sp)%sp-50),V.sat+26+[8,52,30,78][i]);}
  run(B.far,far*.12,gy-66);run(B.hill,far*.25+130,gy-52);run(B.bush,far*.5,gy-20);
  X.save();X.translate(lx,ly);
  X.drawImage(A.land.cv,-A.land.M,-20);
  const R2=(a,b,w,h,c)=>{X.fillStyle=c;X.fillRect(Math.round(a),Math.round(b),w,h);},g=co?co.g:coArt.grid||(coArt.grid=coGrid(n));
  // where only one has walked a sprout shows, where both have a flower
  if(co)for(const k in co.grass){const w=co.grass[k],h=(w.c*7+w.r*5)%9,a=w.c*CO_T+1+h%5,b=w.r*CO_T,p=P0(co.t-w.t);
    if(w.b<3){R2(a,b-2,1,2,'#3c8a3a');R2(a+1,b-3,1,1,'#7dc46c');continue;}if(h%3===2){R2(a,b-3,1,3,'#3c8a3a');R2(a+2,b-4,1,4,'#5c9a3c');continue;}
    const C=CO_BLOOM[(w.c+w.r*3)%5],H=Math.round((h%2?7:5)*p);R2(a+1,b-H,1,H,'#3c8a3a');if(p>.5){R2(a,b-H-2,3,3,C[0]);R2(a+1,b-H-3,1,5,C[0]);R2(a-1,b-H-1,5,1,C[0]);R2(a+1,b-H-1,1,1,C[1]);}}
  for(const k of ['sun','rain']){const d=L.door[k];X.drawImage(coDoor(k,co&&(co.ch[k].door||co.ph==='win')?1:0),d[0]*CO_T-6,(d[1]+1)*CO_T-27);}
  (co?co.btns:L.btn.map(([c,r,g2])=>({c,r,g:g2}))).forEach(b=>{const a=b.c*CO_T,y=b.r*CO_T,h=b.on?2:4;R2(a-1,y+8-h-1,10,h+1,BEE_INK);R2(a,y+8-h,8,h,CO_GCOL[b.g]);if(!b.on)R2(a+1,y+4,5,1,'#fffdf7');});
  (co?co.levs:L.lev.map(([c,r,g2])=>({c,r,g:g2,v:0}))).forEach(l=>{const a=l.c*CO_T,y=l.r*CO_T,d=l.v?1:-1;R2(a,y+4,8,4,BEE_INK);R2(a+1,y+5,6,3,CO_GCOL[l.g]);
    for(let k=0;k<6;k++)R2(a+3+Math.round(d*k*.6),y+4-k,2,1,BEE_INK);R2(a+2+d*4,y-5,4,4,BEE_INK);R2(a+3+d*4,y-4,2,2,'#ffd23f');});
  (co?co.plats:L.plat.map(p=>({x:p.c*CO_T,y:p.r*CO_T,w:p.w*CO_T,g:p.g}))).forEach(p=>X.drawImage(coPlat(p.w,p.g),p.x-1,p.y-1));
  // pools: embers glow, water ripples, jam bubbles; mushrooms
  for(let r=1;r<CO_R-1;r++)for(let c=1;c<CO_C-1;c++){const ty=g[r][c],a=c*CO_T,y=r*CO_T;
    if(ty==='b'){const q=co&&co.t-(co.boing[a+'_'+y]||-9)<.16?1:0;X.drawImage(coShroomCv[q],a-2,y-2);}
    else if(ty==='f'){R2(a,y+2,8,1,(c+Math.floor(t*5))%2?'#ffd23f':'#f2a03a');R2(a,y+3,8,1,'#f2a03a');R2(a+(c*3+Math.floor(t*4))%7,y+4,2,1,'#f2a03a');const p=(t*.8+c*.41)%1;if(c%2)R2(a+3+Math.round(Math.sin(p*6+c)),y-Math.round(p*9),1,1,p<.6?'#ffd23f':'#f2a03a');}
    else if(ty==='w'){R2(a,y+2,8,1,'#9fc4ef');const w=Math.floor(t*4+c*3)%8;R2(a+w,y+2,Math.min(3,8-w),1,'#ffffff');R2(a+(c*5+3)%6,y+4,2,1,'#7fb2e8');}
    else if(ty==='m'){R2(a,y+2,8,1,'#c9a6e8');R2(a+(c*5)%5,y+4,3,1,'#8fa0d6');const p=(t*.7+c*.37)%2;if(p<1){const b=a+2+(c*3)%4,z=p<.5?1:2;R2(b,y+2-z,z+1,z,'#c9a6e8');}}}
  const gems=co?co.gems:L.gem.map(([k,c,r])=>({k,x:c*CO_T+4,y:r*CO_T+4}));
  gems.forEach(q=>{if(!q.got)X.drawImage(coGemCv[q.k],q.x-5,q.y-5+Math.round(Math.sin(t*3+q.x*.4)));});
  if(!co||!co.star.got)X.drawImage(coStarCv[Math.floor(t*5)%6],L.star[0]*CO_T-4,L.star[1]*CO_T-4+Math.round(Math.sin(t*2)*1.5));
  // the two of you
  const L0=co?null:L.start;
  for(const k of ['sun','rain']){
    if(!co){coDrawFig(k,L0[k][0]*CO_T+4,(L0[k][1]+1)*CO_T,k==='sun'?1:-1,{t,q:0});continue;}
    const c=co.ch[k];if(c.dead)continue;const run=Math.abs(c.vx)>8&&c.g,glad=co.ph==='win',hop=glad?Math.abs(Math.sin(co.winT*7+(k==='sun'?0:1.2)))*7:0;
    coDrawFig(k,Math.round(c.x+CO_CW/2),Math.round(c.y+CO_CH-hop),c.f,{t,q:c.sq>.35?1:c.sq<-.35||(!c.g&&c.vy<-90)?-1:0,step:run?1+Math.floor(c.anim*10)%2:0});
    if(co.mode==='solo'&&co.ph==='play'&&k==='sun'&&co.t<4){const a=Math.round(c.x+4),y=Math.round(c.y)-13+Math.round(Math.sin(t*5));R2(a-3,y-1,7,3,BEE_INK);R2(a-2,y+1,5,2,BEE_INK);R2(a-1,y+3,3,1,BEE_INK);R2(a-2,y,5,1,'#fffdf7');R2(a-1,y+1,3,1,'#fffdf7');R2(a,y+2,1,1,'#fffdf7');}}
  if(co)co.parts.forEach(p=>R2(p.x,p.y,p.t<p.l*.6?2:1,p.t<p.l*.6?2:1,p.c));
  X.restore();
  // the other one is out of the picture: a round window at the edge
  if(co&&V.follow&&co.ph==='play'){const k=(co.role)==='sun'?'rain':'sun',c=co.ch[k],a=c.x+4+lx;if(!c.dead&&(a<-3||a>V.W+3)){const s=a<0?-1:1,cx=s<0?14:V.W-15,cy=clamp(Math.round(c.y+6+ly),V.sat+50,V.H-60);
      beeDisc(X,cx,cy,12,BEE_INK);beeR(X,cx+s*12,cy-2,s>0?3:-3,5,BEE_INK);beeDisc(X,cx,cy,11,'#fffdf7');coDrawFig(k,cx,cy+8,-s,{t});}}
}
const P0=t=>t<=0?0:Math.min(1,t*4);
/* ---------- sounds ---------- */
function coSfx(k,who){try{const c=Snd.started()&&!document.hidden&&Snd.get();if(!c||c.state!=='running')return;const t=c.currentTime+.01;
  const tone=(f1,f2,d,v,ty,at)=>{const o=c.createOscillator(),g2=c.createGain();o.type=ty||'square';o.frequency.setValueAtTime(f1,t+(at||0));o.frequency.exponentialRampToValueAtTime(f2,t+(at||0)+d);
    g2.gain.setValueAtTime(.0001,t+(at||0));g2.gain.linearRampToValueAtTime(v,t+(at||0)+.005);g2.gain.exponentialRampToValueAtTime(.0004,t+(at||0)+d);o.connect(g2);g2.connect(c.destination);o.start(t+(at||0));o.stop(t+(at||0)+d+.02);};
  if(k==='jump')tone(who==='sun'?420:360,who==='sun'?840:720,.09,.035);
  else if(k==='land')tone(160,90,.05,.03,'triangle');
  else if(k==='gem'){const q=[0,2,4,7,9,12,14,16][Math.min(7,co?co.row:0)],f=(who==='sun'?784:659)*Math.pow(2,q/12);tone(f,f,.07,.035);tone(f*1.5,f*1.5,.14,.03,'square',.07);}
  else if(k==='boing'){tone(180,620,.16,.05,'triangle');tone(360,900,.12,.02,'square',.03);}
  else if(k==='bloom'){tone(1319,1568,.05,.012,'triangle');}
  else if(k==='star')[523,659,784,1047,1319,1568].forEach((f,n)=>tone(f,f,.13,.035,'square',n*.07));
  else if(k==='plate')tone(220,180,.06,.04,'triangle');
  else if(k==='lever')tone(600,300,.05,.04);
  else if(k==='lift')tone(110,140,.25,.02,'sawtooth');
  else if(k==='die'){tone(500,120,.4,.06);tone(250,60,.45,.05,'triangle',.05);}
}catch(e){}}

/* ---------- words and buttons on top of the game ---------- */
let coSayT=0;
function coSay(s,sec){clearTimeout(coSayT);coHint.textContent=s||'';if(s)coSayT=setTimeout(()=>{coHint.textContent='';},(sec||4)*1000);}
const coEl=(cls,txt)=>{const e=document.createElement('div');e.className=cls;if(txt)e.textContent=txt;return e;};
function coBtn(txt,fn,cls,lab){const b=document.createElement('button');b.type='button';b.className='btn '+(cls||'');b.textContent=txt;if(lab)b.setAttribute('aria-label',lab);b.onclick=e=>{e.stopPropagation();fn();};return b;}
// a small picture at 3 (or 2) CSS px per pixel
function coPic(src,z){const c=document.createElement('canvas');c.width=src.width;c.height=src.height;c.getContext('2d').drawImage(src,0,0);c.style.width=src.width*(z||3)+'px';c.style.height=src.height*(z||3)+'px';c.className='copic';return c;}
// what you collected, top left: suns, drops, the rainbow star
const coHudEl=document.getElementById('coHud');
function coHud(pop){
  coHudEl.hidden=!co||co.ph!=='play';if(coHudEl.hidden)return;coHudEl.textContent='';
  const add=(k,pic,txt)=>{const e=coEl('coh1'+(pop===k?' pop':''));e.appendChild(coPic(pic,2));if(txt)e.appendChild(document.createTextNode(txt));coHudEl.appendChild(e);},n=k=>co.gems.filter(g=>g.k===k&&g.got).length+'/'+co.gems.filter(g=>g.k===k).length;
  add('sun',coGemCv.sun,n('sun'));add('rain',coGemCv.rain,n('rain'));if(co.star.got)add('star',coStarCv[0]);
}
const coStarOff=beeArt(17,17,x=>{x.drawImage(coStarCv[0],0,0);x.globalCompositeOperation='source-in';beeR(x,0,0,17,17,'#d9c4a3');x.globalCompositeOperation='source-over';});
const coGold=beeArt(17,17,x=>{x.drawImage(coStarCv[0],0,0);x.globalCompositeOperation='source-in';beeR(x,0,0,17,17,'#f2a03a');x.globalCompositeOperation='source-atop';beeR(x,0,0,17,10,'#ffd23f');x.globalCompositeOperation='source-over';beeR(x,6,4,1,3,'#fffdf7');});
const coPair=(k)=>{const c=beeCv(k===1?23:40,23),x=c.getContext('2d');if(k===1)x.drawImage(coFig('sun',0,0,false,0),0,0);else{x.drawImage(coFig('sun',0,0,false,0),0,0);coBlit(x,coFig('rain',0,0,false,0),17,0,true);}
  if(k===3){beeR(x,17,2,2,2,'#e8506c');beeR(x,20,2,2,2,'#e8506c');beeR(x,16,3,7,2,'#e8506c');beeR(x,17,5,5,1,'#e8506c');beeR(x,18,6,3,1,'#e8506c');beeR(x,19,7,1,1,'#e8506c');}return c;};
function coShowOv(k){
  coOv.textContent='';coOv.hidden=!k;coOv.dataset.k=k||'';coM.dataset.k=k||'play';if(k)coCtl.hidden=true;if(k&&k!=='win')coHudEl.hidden=true;
  const row=c=>{const e=coEl('corow '+(c||''));coOv.appendChild(e);return e;};
  if(k==='menu'){
    // one level at a time, you see it behind; the arrows step through
    const r2=row('colv'),N=CO_ORD.length,id=CO_ORD[coPick],best=coBest[id],step=d=>coBtn(d<0?'‹':'›',()=>{coPick=(coPick+d+N)%N;coCam=null;coShowOv('menu');},'lvs',d<0?'Previous level':'Next level');
    const mid=coEl('lvm');mid.appendChild(coEl('lvn',(coPick+1)+'   '+CO_LEVELS[id].n));
    const st=coEl('lvst');st.setAttribute('aria-label',(best?best.s:0)+' of 3 stars');for(let i=0;i<3;i++)st.appendChild(coPic(best&&i<best.s?coGold:coStarOff,1.5));mid.appendChild(st);
    r2.append(step(-1),mid,step(1));
    const r1=row('comodes'),offers=SOLO?[]:coOffers(),tile=(n,txt,fn,cls)=>{const b=coBtn('',fn,'cotile '+(cls||''),txt);b.append(coPic(coPair(n),2),coEl('',txt));r1.appendChild(b);};
    tile(1,'Alone',()=>coLocal('solo'),offers.length?'':'cogo');tile(2,'Two here',()=>coLocal('local'));
    if(offers.length)tile(3,'Join '+offers[0].n,()=>coJoin(offers[0]),'cogo');else if(!SOLO)tile(3,'Online',()=>coHost(id));
  }else if(k==='wait'){coOv.append(coEl('coh','Waiting for a friend'),coEl('cop2','They open Sun & Rain too, then Join.'));row().appendChild(coBtn('Back',()=>{coEndOnline(false);coMenu();}));}
  else if(k==='join'){coOv.append(coEl('coh','Saying hello'),coEl('cop2',coPartner||'your friend'));}
  else if(k==='win'&&co&&co.res){const R3=co.res,s=coEl('costars');
    [true,R3.got===R3.all,R3.star].forEach((on,i)=>{const p=coPic(on?(i===2?coStarCv[0]:coGold):coStarOff,4);p.style.animationDelay=i*.22+'s';s.appendChild(p);if(on&&i)setTimeout(()=>{if(co&&co.ph==='win'){co.row=i*3;coSfx('gem','sun');}},i*220);});coOv.appendChild(s);
    const g=coEl('cosum');g.append(coPic(coGemCv.sun,2),coPic(coGemCv.rain,2),coEl('',R3.got+'/'+R3.all),coEl('cotime',coClock(co.t)));coOv.appendChild(g);
    if(R3.rec&&R3.old)coOv.appendChild(coEl('conew','New record!'));if(R3.coins)coOv.appendChild(coEl('cocoin','+'+R3.coins+(R3.coins===1?' coin':' coins')));
    const r=row(),host=co.mode!=='online'||co.role==='sun',at=CO_ORD.indexOf(co.n);
    if(host){if(at<CO_ORD.length-1)r.appendChild(coBtn('Next',()=>coGo(CO_ORD[at+1]),'cogo'));r.appendChild(coBtn('Again',()=>coGo(co.n)));}
    else r.appendChild(coEl('cop2',(coPartner||'Your friend')+' picks the next level'));
    r.appendChild(coBtn('Levels',()=>{if(co&&co.mode==='online')coEndOnline(true);coMenu();}));}
  coFit();
}
let coPick=0;
function coClock(s){s=Math.floor(s||0);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');}
function coGo(n){if(!co)return;const mode=co.mode,role=co.role,go=()=>{coPick=Math.max(0,CO_ORD.indexOf(n));coLevel(n,mode,role);if(mode==='online')coSend({t:'go',lv:n,n:(me().name||'Me').slice(0,14)});};go();}
function coAgain(){if(co&&co.ph==='play')coRestart(true);}
function coLocal(mode){coEndOnline(true);coIn.sun={l:0,r:0,j:0};coIn.rain={l:0,r:0,j:0};coIn.any={l:0,r:0,j:0};const id=CO_ORD[coPick];coLevel(id,mode,'sun');
  if(!coTouch()&&!coBest[id])coSay(mode==='solo'?CO_LEVELS[id].one||CO_LEVELS[id].tip:'Sunny: W A D    Drip: arrows',6);}
function coMenu(){co=null;coCam=null;coShowOv('menu');coPaintCtl();coSay('');}

/* ---------- controls: keys on a laptop, big buttons on a phone ---------- */
const CO_KEYS={a:['sun','l'],d:['sun','r'],w:['sun','j'],arrowleft:['rain','l'],arrowright:['rain','r'],arrowup:['rain','j'],' ':['any','j']};
coIn.any={l:0,r:0,j:0};
function coKey(e,down){
  if(!coM.classList.contains('show'))return;
  const k=e.key.toLowerCase();
  if(k==='escape'&&down){coClose();return;}
  if(k==='r'&&down&&!e.repeat){coAgain();return;}
  if((k==='enter'||k===' ')&&down&&!coOv.hidden){const b=coOv.querySelector('.cogo');if(b&&document.activeElement!==b&&!e.repeat){e.preventDefault();b.click();}return;}
  const m=CO_KEYS[k];if(!m)return;e.preventDefault();
  if(co&&co.mode==='local'){if(m[0]!=='any')coIn[m[0]][m[1]]=down?1:0;return;}
  coIn.any[m[1]]=down?1:0;
}
addEventListener('keydown',e=>coKey(e,true));addEventListener('keyup',e=>coKey(e,false));
addEventListener('blur',()=>{coIn.any={l:0,r:0,j:0};coIn.sun={l:0,r:0,j:0};coIn.rain={l:0,r:0,j:0};});
/* round drawn buttons in the soil; a thumb may slide from one to the next, and beside a button counts too */
const CO_ARR={l:["....#..","...##..","..###..",".####..","..###..","...##..","....#.."],r:["..#....","..##...","..###..","..####.","..###..","..##...","..#...."],j:["...#...","..###..",".#####.","#######","..###..","..###..","..###.."]};
function coDisc(k,who,down){const r=k==='j'?13:11,C=who==='sun'?['#ffd23f','#f2a03a']:who==='rain'?['#9fc4ef','#6fa6e3']:k==='j'?['#ffd23f','#f2a03a']:['#f6ead2','#d9c4a3'];
  return beeArt(r*2+5,r*2+7,x=>{const c=r+2,y=c+(down?2:0);beeDisc(x,c,c+2,r,C[1]);beeDisc(x,c,y,r,C[0]);
    CO_ARR[k].forEach((l,j)=>[...l].forEach((q,i)=>{if(q==='#')beeR(x,c-3+i,y-3+j,1,1,BEE_INK);}));});}
let coKeys=[],coTouches=new Map();
function coPaintCtl(){
  coCtl.textContent='';coKeys=[];coTouches.clear();const touch=coTouch();coCtl.hidden=!touch||!co||co.ph!=='play';if(coCtl.hidden){coFit();return;}
  const small=co.mode==='local'&&Math.min(innerWidth,innerHeight)<600,z=small?2:3;
  const set=(who,lab,ks)=>{const g=coEl('coset '+who);ks.forEach(k=>{const b=document.createElement('button');b.type='button';b.className='cob cob-'+k;b.tabIndex=-1;b.setAttribute('aria-label',{l:'Left',r:'Right',j:'Jump'}[k]+(lab?' '+lab:''));
      const e={k,who,b,dn:0,pic:[coDisc(k,who,0),coDisc(k,who,1)],show(d){e.dn=d;const c=coPic(e.pic[d?1:0],z);b.textContent='';b.appendChild(c);}};e.show(0);coKeys.push(e);g.appendChild(b);});coCtl.appendChild(g);};
  if(co.mode==='local'){set('sun','Sunny',['l','r','j']);set('rain','Drip',['l','r','j']);}
  else{set('any','',['l','r']);set('any','',['j']);}
  coFit();
}
function coPress(){   // which buttons are down now, from all fingers together
  const on=new Set(coTouches.values());coKeys.forEach(e=>{const d=on.has(e)?1:0;if(d===e.dn)return;e.show(d);coIn[e.who][e.k]=d;});}
function coUnder(ev){let best=null,bd=1e9;coKeys.forEach(e=>{const r=e.b.getBoundingClientRect(),d=Math.hypot(ev.clientX-r.left-r.width/2,ev.clientY-r.top-r.height/2)/(r.width/2);if(d<bd){bd=d;best=e;}});return bd<1.7?best:null;}
coM.addEventListener('pointerdown',ev=>{if(coCtl.hidden||ev.target.closest('.arctop,.coov'))return;ev.preventDefault();const e=coUnder(ev);if(e){coTouches.set(ev.pointerId,e);coPress();}});
coM.addEventListener('pointermove',ev=>{if(!coTouches.has(ev.pointerId))return;const o=coTouches.get(ev.pointerId),e=coUnder(ev);if(e&&e!==o){coTouches.set(ev.pointerId,e);coPress();}});
['pointerup','pointercancel'].forEach(k=>addEventListener(k,ev=>{if(coTouches.delete(ev.pointerId))coPress();}));
coM.addEventListener('contextmenu',e=>e.preventDefault());

/* ---------- the window ---------- */
let coDt=0;
function openCoop(){coM.classList.add('show');coPick=Math.max(0,CO_ORD.findIndex(i=>!coBest[i]));coMenu();coLast=performance.now();}
function coClose(){if(co&&co.mode==='online')coEndOnline(true);else coEndOnline(false);co=null;coSay('');coM.classList.remove('show');}
document.getElementById('coClose').onclick=()=>coClose();
{const b=document.getElementById('coAgain');b.appendChild(coPic(beeStrip(13,13,x=>["....###..#...","..##...###...",".#......##...",".#.....###...","#............","#...........#","#...........#",".#.........#.",".#.........#.","..##.....##..","....#####...."].forEach((l,j)=>[...l].forEach((c,i)=>{if(c==='#')beeR(x,i,j+1,1,1,BEE_INK);}))),2));}
document.getElementById('coAgain').onclick=e=>{e.currentTarget.blur();coAgain();};
/* for the tests: what is going on; put someone somewhere (tile), which level */
window.__coop=()=>({open:coM.classList.contains('show'),mode:co&&co.mode,role:co&&co.role,n:co?co.n:CO_ORD[coPick],ph:co&&co.ph,star:!!(co&&co.star.got),got:co?co.gems.filter(g=>g.got).length:0,bow:co?co.bow:0,bloom:co?Object.values(co.grass).filter(w=>w.b===3).length:0,sun:co&&{x:co.ch.sun.x,y:co.ch.sun.y,dead:co.ch.sun.dead},rain:co&&{x:co.ch.rain.x,y:co.ch.rain.y,dead:co.ch.rain.dead}});
window.__coopPut=(k,c,r)=>{const q=co.ch[k];q.x=c*CO_T;q.y=(r+1)*CO_T-CO_CH;q.vx=q.vy=0;};
(function coFrame(now){requestAnimationFrame(coFrame);if(!coM.classList.contains('show'))return;
  const dt=Math.max(0,Math.min(.05,(now-coLast)/1000));coLast=now;coDt=dt;coStep(dt);coDraw();
  if(!co&&coOv.dataset.k==='menu'&&now-coWaitT>1500){coWaitT=now;const sig=coOffers().map(o=>o.id).join();if(sig!==coOv._sig){coOv._sig=sig;coShowOv('menu');}}
})(performance.now());

/* ---------- into the list of games ---------- */
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'coop',n:'Sun & Rain',s:'Jump together',open:()=>openCoop(),
  live:()=>{const o=coOffers();return o.length?o[0].n+' is waiting for a partner':'';}});
