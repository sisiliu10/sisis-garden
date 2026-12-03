/* ================= the arcade hall: a neon room full of games, reached from the map (Sisi, 2 Dec 2026) =================
   One hall for everyone (live key 'arc'), so friends meet here. Machines of different shapes along the walls, a Four in a
   Row table in the middle, a doodle easel on the left and the quiz podium on the right. Walk up to one and press E or tap it to play.
   It lives inside the cottage machinery as a third room (hroom 2): same scale, prompt, chat and walking as the cottage. */
// every machine has its own shape and place: a hooded upright turned toward the room, a wide two-player cabinet with stools,
// a tall love tester, a white candy cabinet, a capsule machine on the left wall and an upright seen from the side on the right
const AR_M=[
  {k:'bee',d:84,spot:[24,50],stand:[24,92],box:[4,4,38,86],draw:drawBeeCab},
  {k:'coop',d:86,spot:[66,50],stand:[66,108],box:[44,10,88,104],draw:drawCoopCab},
  {k:'crush',d:84,spot:[140,50],stand:[140,92],box:[126,0,154,86],draw:drawLoveTester},
  {k:'rain',d:84,spot:[178,56],stand:[178,92],box:[162,24,194,86],draw:drawCandyCab},
  {k:'egg',d:134,spot:[16,106],stand:[32,136],box:[2,84,30,136],draw:drawGacha},
  {k:'hang',d:128,spot:[198,104],stand:[174,118],box:[182,84,210,130],draw:drawSideCab},
  {k:'c4',d:130,spot:[106,110],stand:[106,140],box:[86,90,136,134],draw:t=>drawC4Table(t)},
  {k:'draw',d:160,spot:[46,142],stand:[46,170],box:[32,124,62,164],draw:t=>drawEasel(t)},
  {k:'quiz',d:162,spot:[160,146],stand:[160,174],box:[146,128,176,166],draw:t=>drawPodium(t)}];
const AR_EASEL={x:46,y:158},AR_POD={x:160,y:160};
const ACOL=[[46,84,86,88],[54,93,62,101],[70,93,78,101],[4,110,28,135],[184,90,210,129],[78,106,134,130],[34,144,58,162],[148,146,172,164],[10,168,38,203],[176,164,207,203]];
const AR_CLAW={x:24,y:202},AR_VEND={x:192,y:202};
function arcadeBlocked(x,y){
  if(y>RH-3&&!(Math.abs(x-RW/2)<12))return true;
  if(x<8||x>RW-8||y<84)return true;
  for(const [a,b,c,d] of ACOL)if(x>a&&x<c&&y>b&&y<d)return true;
  return false;
}
const arGame=k=>GAMES.find(g=>g.k===k);
function arPlay(k){const g=arGame(k);if(!g)return;try{Sfx.click();}catch(e){}g.open();}
function arLabel(k){const g=arGame(k);if(!g)return '';let lv='';try{lv=g.live()||'';}catch(e){}return lv?g.n+': '+lv:g.n;}
const arLive=k=>{try{const g=arGame(k);return !!(g&&g.live());}catch(e){return false;}};
const AOBJ=[
  ...AR_M.map(m=>({x:m.stand[0],y:m.stand[1],get label(){return arLabel(m.k);},act:()=>arPlay(m.k),box:m.box})),
  {x:48,y:192,get label(){return claw.ph==='idle'?'Claw machine':'…';},act:()=>clawTry(),box:[8,150,40,204]},
  {x:108,y:92,get label(){return arLabel('two');},act:()=>arPlay('two'),box:[88,14,128,46]},
  {x:RW/2,y:RH-10,label:'Exit',act:()=>{av.target={x:RW/2,y:RH+4};},box:[RW/2-16,RH-18,RW/2+16,RH+6]},
];
// walk there; when something stands in the way, go round it with one stop in between
function roomGo(blocked,stops,tx,ty,cb){
  const clear=(ax,ay,bx,by)=>{for(let i=1;i<=24;i++){const k=i/24;if(blocked(ax+(bx-ax)*k,ay+(by-ay)*k))return false;}return true;};
  if(!clear(av.x,av.y,tx,ty))for(const [wx,wy] of [[av.x,stops[0][1]],...stops])
    if(!blocked(wx,wy)&&clear(av.x,av.y,wx,wy)&&clear(wx,wy,tx,ty)){av.target={x:wx,y:wy,onArrive:()=>{av.target={x:tx,y:ty,onArrive:cb};}};return;}
  av.target={x:tx,y:ty,onArrive:cb};
}
const AR_STOPS=[[106,182],[60,182],[152,182],[40,124],[106,96],[150,104],[176,140],[30,130],[106,196],[92,140],[124,150]];
const aGo=(x,y,cb)=>roomGo(arcadeBlocked,AR_STOPS,x,y,cb);
function enterArcade(){hroom=2;kSeat=null;napping=false;deskSit=false;av.x=RW/2;av.y=RH-4;av.back=true;av.target={x:RW/2,y:RH-30};lastPres='';camR=-1;setPrompt(null);try{Sfx.door(.4);}catch(e){}}
function arcadePointer(lx,ly){
  for(const o of AOBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){aGo(o.x,o.y,o.act);return;}}
  aGo(clamp(lx,9,RW-9),clamp(ly,86,RH-4));
}
// the claw machine: about one try in four brings a plush to the chute, the others slip (and the error sound fits)
let claw={ph:'idle',t:0,x:0,k:-1,win:false,gone:-1,goneT:0};
const CLAW_PL=[[-7,'#ffd23f'],[-2,'#ff8fc0'],[3,'#7fc8ff'],[8,'#c9f26a']];
function clawTry(){if(claw.ph!=='idle')return;const k=Math.floor(Math.random()*4);if(k===claw.gone)return clawTry();claw={...claw,ph:'move',t:0,k,win:Math.random()<.28};try{Sfx.click();}catch(e){}}
function clawTick(dt){const c=claw;c.t+=dt;if(c.gone>=0&&(c.goneT-=dt)<=0)c.gone=-1;
  const tx=c.k>=0?CLAW_PL[c.k][0]:0;
  if(c.ph==='idle')c.x=Math.sin(performance.now()/900)*6;
  else if(c.ph==='move'){c.x+=(tx-c.x)*Math.min(1,dt*6);if(c.t>.7){c.ph='drop';c.t=0;}}
  else if(c.ph==='drop'&&c.t>.6){c.ph='lift';c.t=0;}
  else if(c.ph==='lift'){if(!c.win&&c.t>.35&&!c.slip){c.slip=1;try{Sfx.err();}catch(e){}}if(c.t>.6){c.ph=c.win?'carry':'back';c.t=0;}}
  else if(c.ph==='carry'){c.x+=(-9-c.x)*Math.min(1,dt*5);if(c.t>.8){c.ph='back';c.t=0;c.gone=c.k;c.goneT=6;try{Sfx.yay(.4);}catch(e){}}}
  else if(c.ph==='back'&&c.t>.5){c.ph='idle';c.t=0;c.k=-1;c.slip=0;}
}
function drawClaw(t){const {x,y}=AR_CLAW,c=claw;
  X.globalCompositeOperation='lighter';X.globalAlpha=.12;ell(x,y+2,16,4,'#ff5fa8');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(x-13,y-44,26,45,'#0a0816');R(x-12,y-43,24,6,'#ff5fa8');R(x-12,y-43,24,1,'#ffd1ea');R(x-8,y-41,16,2,'#c8346c');
  R(x-12,y-37,24,24,'#1c2a4a');X.globalAlpha=.25;R(x-11,y-36,3,22,'#bfefff');X.globalAlpha=1;R(x-12,y-37,1,24,'#ff8fc0');R(x+11,y-37,1,24,'#ff8fc0');
  CLAW_PL.forEach(([dx,col],i)=>{if(i===c.gone||(i===c.k&&(c.ph==='lift'&&c.win||c.ph==='carry')))return;R(x+dx-2,y-18,4,4,col);R(x+dx-2,y-20,1,2,col);R(x+dx+1,y-20,1,2,col);R(x+dx-1,y-17,1,1,'#2a2430');R(x+dx+1,y-17,1,1,'#2a2430');});
  R(x-12,y-14,24,1,'#3a3170');R(x-11,y-36,22,1,'#5a5a66');
  const drop=c.ph==='drop'?Math.min(1,c.t/.4):c.ph==='lift'?Math.max(0,1-c.t/.6):0,len=3+Math.round(drop*12),cx=Math.round(x+c.x);
  R(cx,y-35,1,len,'#cfd6da');const cy=y-35+len,open=c.ph==='move'||c.ph==='idle'||c.ph==='drop'&&c.t<.45;
  R(cx-1,cy,3,1,'#cfd6da');R(cx-(open?3:2),cy+1,1,3,'#cfd6da');R(cx+(open?3:2),cy+1,1,3,'#cfd6da');
  if(c.k>=0&&((c.ph==='lift'&&(c.win||c.t<.35))||c.ph==='carry')){const col=CLAW_PL[c.k][1];R(cx-2,cy+2,4,4,col);R(cx-1,cy+3,1,1,'#2a2430');R(cx+1,cy+3,1,1,'#2a2430');}
  R(x-13,y-13,26,14,'#c8346c');R(x-13,y-13,26,1,'#ff8fc0');R(x-10,y-10,6,6,'#120f24');R(x+5,y-9,2,3,'#ffd23f');R(x+3,y-4,8,2,'#7a1f4a');   // chute, coin slot
  if(c.gone>=0&&c.goneT>4.5){const col=CLAW_PL[c.gone][1];R(x-9,y-8,4,4,col);}
}
function drawVend(t){const {x,y}=AR_VEND;
  X.globalCompositeOperation='lighter';X.globalAlpha=.12;ell(x,y+2,16,4,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(x-14,y-46,28,47,'#0a0816');R(x-13,y-45,26,45,'#24365e');R(x-13,y-45,26,5,'#4fd8ff');R(x-13,y-45,26,1,'#bfefff');
  R(x-11,y-38,16,28,'#101a30');const cols=['#e8506c','#ffd23f','#7cf08a','#ff9a3c','#b78bff','#4fd8ff'];
  for(let r=0;r<4;r++)for(let q=0;q<3;q++){R(x-10+q*5,y-36+r*7,4,5,cols[(r*3+q)%6]);R(x-10+q*5,y-36+r*7,4,1,'#ffffff');R(x-10+q*5,y-31+r*7,4,1,'#5a5a66');}
  X.globalAlpha=.2;R(x-11,y-38,3,28,'#bfefff');X.globalAlpha=1;
  R(x+7,y-38,4,10,'#1a1530');R(x+8,y-36,2,1,'#7cf08a');R(x+8,y-33,2,2,(Math.floor(t*2)%2)?'#ff5fa8':'#5a2a4a');R(x-11,y-8,16,5,'#120f24');R(x+7,y-24,4,3,'#cfd6da');
}
function arcadeUpdate(dt,t){
  clawTick(dt);
  if(av.y>RH+1){exitHouse();return;}
  houseNear=null;let bd=1e9;
  for(const o of AOBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<24&&d<bd){bd=d;houseNear=o;}}
  if(houseNear)setPrompt(houseNear.label,houseNear===AOBJ[AOBJ.length-1]?'↓':'E');else setPrompt(null);
}

/* ---------- drawing ---------- */
// neon: a soft halo first, then the tube itself, a pale core on top
function neonPx(pts,x,y,c,t,ph){
  const fl=(Math.sin(t*23+ph)>.985)?.35:1;   // now and then a tube flickers
  X.globalCompositeOperation='lighter';X.globalAlpha=.22*fl;pts.forEach(([a,b])=>R(x+a-1,y+b-1,3,3,c));X.globalCompositeOperation='source-over';X.globalAlpha=.9*fl;pts.forEach(([a,b])=>R(x+a,y+b,1,1,c));
  X.globalAlpha=.55*fl;pts.forEach(([a,b],i)=>{if(i%3===0)R(x+a,y+b,1,1,'#ffffff');});X.globalAlpha=1;
}
const glyphPts=rows=>{const L=[];rows.forEach((r,j)=>{for(let i=0;i<r.length;i++)if(r[i]==='#')L.push([i,j]);});return L;};
const AR_FONT={A:['.###.','#...#','#...#','#####','#...#','#...#','#...#'],R:['####.','#...#','#...#','####.','#.#..','#..#.','#...#'],
  C:['.####','#....','#....','#....','#....','#....','.####'],D:['####.','#...#','#...#','#...#','#...#','#...#','####.'],E:['#####','#....','#....','####.','#....','#....','#####']};
const AR_ICONS={
  star:glyphPts(['...#...','...#...','#######','.#####.','..###..','.##.##.','##...##']),
  heart:glyphPts(['.##.##.','#######','#######','.#####.','..###..','...#...']),
  bolt:glyphPts(['...##','..##.','.##..','####.','..##.','.##..','##...']),
  planet:glyphPts(['....###....','...#...#...','#.#.....#.#','.#########.','..#.....#..','...#...#...','....###....'])};
function drawArcadeWall(t){
  R(0,0,RW,WALL+30,'#221a42');for(let x=0;x<RW;x+=16)R(x,0,1,WALL+30,'#2a2150');
  // string lights along the top, across the whole screen
  const m4=n=>((n%4)+4)%4;
  for(let x=4-Math.ceil((RX+8)/8)*8;x<W-RX+8;x+=8){const yy=3+Math.round(Math.sin(x*.35)*1);R(x,yy,4,1,'#3a2f5a');const n8=Math.floor(x/8),on=m4(Math.floor(t*2.5)+n8);
    const c=['#ff5fa8','#4fd8ff','#ffd23f','#7cf08a'][m4(n8)];X.globalAlpha=on<3?.3:.12;R(x+1,yy,3,3,c);X.globalAlpha=1;R(x+2,yy+1,1,1,on<3?c:'#5a4a7a');}
  // the big sign and neon pictures above the cabinets
  let lx=88;'ARCADE'.split('').forEach((ch,i)=>{neonPx(glyphPts(AR_FONT[ch]),lx+i*7,6,'#ff4fa8',t,i*.7);});
  neonPx(AR_ICONS.star,37,30,'#ffd23f',t,1.1);neonPx(AR_ICONS.bolt,155,36,'#4fd8ff',t,3.1);neonPx(AR_ICONS.planet,193,62,'#b78bff',t,4.2);
  // the big screen on the wall: today's Twofold board, the same for everyone (tap it to play)
  R(89,16,38,28,'#0a0816');tfScreen(90,17,36,26,t);
  X.globalAlpha=.12;for(let y=18;y<43;y+=2)R(90,y,36,1,'#000000');X.globalAlpha=1;liveDot(123,18,t,arLive('two'));
  X.globalCompositeOperation='lighter';X.globalAlpha=.25;R(89,15,38,1,'#4fd8ff');R(89,44,38,1,'#4fd8ff');R(88,16,1,28,'#4fd8ff');R(127,16,1,28,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=1;
}
function arScreen(k,x,y,t){   // 16 x 13 pixels of the game, always running
  const P=(a,b,w,h,c)=>R(x+a,y+b,w,h,c);
  if(k==='bee'){P(0,0,16,13,'#7fc8ff');P(0,11,16,2,'#4f9e43');for(let i=0;i<3;i++){const fx=15-Math.floor((t*9+i*6)%18);if(fx>=0&&fx<16){P(fx,9,1,2,'#3c8a3a');P(fx,8,1,1,'#ff6fae');}}
    const by=4+Math.round(Math.sin(t*4)*2);P(4,by,3,2,'#ffd23f');P(5,by,1,2,'#2a2430');P(4,by-1,2,1,'#ffffff');}
  else if(k==='rain'){P(0,0,16,13,'#1e2a5a');for(let i=0;i<5;i++)P(1+i*3,Math.floor((t*12+i*5)%11),1,2,'#7fdcff');const bx=6+Math.round(Math.sin(t*1.5)*3);P(bx,10,5,3,'#a8714a');P(bx,10,5,1,'#c98a52');}
  else if(k==='crush'){P(0,0,16,13,'#f3e6d0');P(0,9,16,4,'#c9b08a');P(3,4,3,5,'#4f7fe0');P(3,3,3,2,'#f2c6a0');P(10,4,3,5,'#e8506c');P(10,3,3,2,'#f2c6a0');
    if(Math.floor(t*2)%2){P(7,2,1,1,'#ff5fa8');P(8,2,1,1,'#ff5fa8');P(6,3,4,1,'#ff5fa8');P(7,4,2,1,'#ff5fa8');}}
  else if(k==='coop'){P(0,0,16,13,'#2a2048');P(0,11,16,2,'#5a4a7a');P(2,7,5,1,'#8a7ab0');P(9,5,5,1,'#8a7ab0');const j=Math.abs(Math.round(Math.sin(t*5)*2));
    P(3,4-j,2,3,'#ffc93a');P(11,2,2,3,'#5cb8f2');P(14,8,2,3,'#ffd23f');}
  else if(k==='egg'){P(0,0,16,13,'#3a2a5a');const w=Math.round(Math.sin(t*6)*.6);P(5+w,2,6,9,'#fff6e8');P(4+w,4,8,5,'#fff6e8');P(6+w,3,2,2,'#ffffff');P(8+w,6,1,1,'#8a7a6a');P(9+w,7,1,1,'#8a7a6a');P(8+w,8,1,1,'#8a7a6a');}
  else if(k==='hang'){P(0,0,16,13,'#2f5a3a');P(3,1,1,9,'#e8f0e0');P(3,1,6,1,'#e8f0e0');P(8,1,1,2,'#e8f0e0');if(Math.floor(t)%3)P(7,3,3,2,'#e8f0e0');[2,5,8,11].forEach(a=>P(a,11,2,1,'#e8f0e0'));}
  X.globalAlpha=.12;for(let i=1;i<13;i+=2)P(0,i,16,1,'#000000');X.globalAlpha=1;   // scanlines
}
const glow=(x,y,rx,ry,c,a=.14)=>{X.globalCompositeOperation='lighter';X.globalAlpha=a;ell(x,y,rx,ry,c);X.globalAlpha=a/2;ell(x,y+1,rx+8,ry+3,c);X.globalCompositeOperation='source-over';X.globalAlpha=1;};
const liveDot=(x,y,t,live)=>{if(live&&Math.floor(t*3)%2)R(x,y,2,2,'#7cf08a');};
// Bee Flight: a classic upright with a hood, turned a little toward the room (its left side shows)
function drawBeeCab(t,live){const x0=14,col='#ffd23f',b='#3a2f6e',sd='#2a2150';
  glow(22,88,16,4,col);
  R(x0-7,20,7,64,'#0a0816');R(x0-6,22,6,62,sd);for(let i=0;i<6;i++)R(x0-6+i,22-Math.ceil(i/2),1,Math.ceil(i/2),sd);
  X.globalAlpha=.7;R(x0-4,26,1,54,col);X.globalAlpha=1;
  R(x0-1,10,22,75,'#0a0816');R(x0,13,20,71,b);
  R(x0,11,20,9,'#2a2048');R(x0,11,20,1,col);R(x0,19,20,1,col);   // the marquee: a little bee
  R(x0+7,14,6,4,col);R(x0+9,14,1,4,'#2a2430');R(x0+11,14,1,4,'#2a2430');R(x0+13,15,2,2,'#2a2430');R(x0+6,15,1,2,'#2a2430');R(x0+8,12,2,2,'#ffffff');R(x0+11,12,2,2,'#ffffff');
  R(x0,20,20,2,'#120f24');
  R(x0+1,23,18,15,'#0a0816');arScreen('bee',x0+2,24,t);
  R(x0-1,39,22,7,shade(b,-.25));R(x0-1,39,22,1,col);R(x0+4,36,1,4,'#2a2430');R(x0+3,35,3,2,'#ff4a5a');R(x0+11,41,2,1,'#4fd8ff');R(x0+15,41,2,1,'#ff5fa8');
  R(x0,46,20,38,shade(b,.12));R(x0+6,54,8,11,'#1a1530');R(x0+8,57,1,3,'#ff6f6f');R(x0+11,57,1,3,'#ff6f6f');R(x0,80,20,4,'#1a1530');
  X.globalAlpha=.85;R(x0+19,11,1,73,col);X.globalAlpha=1;liveDot(x0+16,13,t,live);
}
// Sun & Rain: a wide cabinet for two, two sticks, and two stools in front
function drawCoopCab(t,live){const b='#3a2a52',col='#ff9a3c';
  glow(66,90,24,5,col);
  R(46,20,40,67,'#0a0816');R(47,21,38,65,b);
  R(47,21,38,8,col);R(47,21,38,1,'#ffe0b0');R(53,23,4,4,'#ffc93a');R(54,22,2,1,'#ffc93a');R(54,27,2,1,'#ffc93a');R(52,24,1,2,'#ffc93a');R(57,24,1,2,'#ffc93a');R(54,24,1,1,'#2a2430');
  R(76,23,4,4,'#5cb8f2');R(77,22,2,1,'#5cb8f2');R(77,21,1,1,'#5cb8f2');R(77,25,1,1,'#2a2430');R(64,24,4,2,'#fff6e0');R(65,23,2,1,'#fff6e0');
  R(47,29,38,2,'#120f24');
  R(49,31,34,20,'#0a0816');
  {const P=(a,c,w,h,cl)=>R(50+a,32+c,w,h,cl);P(0,0,32,18,'#2a2048');P(0,16,32,2,'#5a4a7a');P(3,11,9,1,'#8a7ab0');P(17,8,9,1,'#8a7ab0');P(12,16,5,2,'#4fa8e8');P(22,16,4,2,'#ff7a2a');
    const j=Math.abs(Math.round(Math.sin(t*5)*3)),k=Math.abs(Math.round(Math.sin(t*5+1.6)*3));P(5,7-j,3,4,'#ffc93a');P(6,7-j,1,1,'#2a2430');P(20,4-k,3,4,'#5cb8f2');P(21,4-k,1,1,'#2a2430');
    P(28,11,3,5,'#ffd23f');P(29,12,1,4,'#2a2048');P(24,11,3,5,'#5cb8f2');P(25,12,1,4,'#2a2048');if(Math.floor(t*3)%2)P(14,5,1,1,'#ff5fa8');
    X.globalAlpha=.12;for(let y=1;y<18;y+=2)P(0,y,32,1,'#000000');X.globalAlpha=1;}
  R(46,52,40,7,'#2a1f40');R(46,52,40,1,col);R(53,49,1,4,'#2a2430');R(52,48,3,2,'#ffc93a');R(77,49,1,4,'#2a2430');R(76,48,3,2,'#5cb8f2');
  R(57,54,2,1,'#ff5fa8');R(60,54,2,1,'#7cf08a');R(70,54,2,1,'#ff5fa8');R(73,54,2,1,'#7cf08a');
  R(47,59,38,27,shade(b,.12));R(52,64,8,10,'#1a1530');R(54,67,1,3,'#ff6f6f');R(57,67,1,3,'#ff6f6f');R(72,64,8,10,'#1a1530');R(74,67,1,3,'#ff6f6f');R(77,67,1,3,'#ff6f6f');R(47,82,38,4,'#1a1530');
  X.globalAlpha=.85;R(47,21,1,65,col);R(84,21,1,65,col);X.globalAlpha=1;liveDot(81,23,t,live);
}
function drawStools(){[[58,100],[74,100]].forEach(([x,y])=>{X.globalAlpha=.25;ell(x,y,4,1,'#000000');X.globalAlpha=1;R(x,y-6,1,6,'#5a5a66');R(x-2,y-1,5,1,'#3a3a46');ell(x,y-7,4,2,'#c8344c');ell(x,y-8,4,1,'#ff5f7a');});}
// Office Crush: a tall love tester with a heart on top and a meter that never sits still
function drawLoveTester(t,live){const b='#4a2456',col='#ff5fa8';
  glow(140,88,14,4,col);
  neonPx(glyphPts(['.###...###.','#####.#####','###########','###########','.#########.','..#######..','...#####...','....###....','.....#.....']),135,3,col,t,5.3);
  R(130,14,20,71,'#0a0816');R(131,15,18,69,b);R(131,15,18,3,col);R(131,15,18,1,'#ffd1ea');
  R(135,20,10,40,'#0a0816');R(136,21,8,38,'#120f24');
  const lv=Math.max(1,Math.min(9,Math.round(5+Math.sin(t*1.3)*3+Math.sin(t*3.7)))),cl=['#4f7fe0','#4fd8ff','#7cf08a','#c9f26a','#ffd23f','#ffb33c','#ff7a2a','#ff4a5a','#ff5fa8'];
  for(let i=0;i<9;i++)R(137,55-i*4,6,3,i<lv?cl[i]:'#2a1830');
  R(137,20,1,1,'#ffffff');
  R(132,62,16,3,'#cfd6da');R(132,62,16,1,'#ffffff');R(138,65,4,3,'#9aa3a8');
  R(137,70,6,7,'#1a1530');R(139,72,2,3,'#ff6f6f');R(131,80,18,4,'#1a1530');
  X.globalAlpha=.85;R(131,15,1,69,col);R(148,15,1,69,col);X.globalAlpha=1;liveDot(145,17,t,live);
}
// Rain Catch: a white candy cabinet, lower and rounder than the others, with a wide flat control panel
function drawCandyCab(t,live){const w='#e8f0f8',sh='#c4d0dc',col='#4fd8ff';
  glow(178,88,18,4,col);
  R(167,27,22,2,'#0a0816');R(165,29,26,2,'#0a0816');R(164,31,28,54,'#0a0816');
  R(168,28,20,2,w);R(166,30,24,2,w);R(165,32,26,52,w);R(168,29,20,1,col);R(189,32,2,52,sh);
  R(167,34,22,17,'#1a2a40');R(167,34,22,1,'#0a0816');arScreen('rain',170,36,t);
  R(164,52,28,5,'#cfe2f0');R(164,52,28,1,'#ffffff');R(169,49,1,4,'#2a2430');R(168,48,3,2,'#e8443a');
  [['#e8506c',176],['#ffd23f',179],['#7cf08a',182],['#4fd8ff',185]].forEach(([c,x])=>R(x,54,2,1,c));
  R(165,57,26,27,'#dfe8f2');R(165,62,26,1,col);R(175,67,6,8,'#9aa8b8');R(177,69,2,3,'#ff6f6f');R(165,80,26,4,'#b8c4d0');
  liveDot(185,31,t,live);
}
// The Egg: a capsule machine on the left wall, a golden egg wobbling on top
function drawGacha(t,live){const col='#c9f26a';X.save();X.translate(0,14);
  glow(16,122,13,3,col);
  R(5,99,22,22,'#0a0816');R(6,100,20,20,'#e8506c');R(6,100,20,2,'#ff8fc0');R(6,118,20,2,'#a8344c');
  disc(16,108,3,'#cfd6da');{const a=t*1.5;R(Math.round(16+Math.cos(a)*2),Math.round(108+Math.sin(a)*2),1,1,'#5a5a66');}
  R(11,113,10,4,'#120f24');
  disc(16,89,11,'#0a0816');disc(16,89,10,'#24365e');
  [[10,93,'#ff5fa8'],[14,95,'#ffd23f'],[19,94,'#4fd8ff'],[22,90,'#c9f26a'],[11,88,'#b78bff'],[16,90,'#ff9a3c'],[20,86,'#ff5fa8'],[14,84,'#7cf08a'],[8,90,'#4fd8ff']].forEach(([a,b,c])=>{R(a-1,b-1,3,2,c);R(a-1,b+1,3,1,'#fff6e8');});
  X.globalAlpha=.45;R(9,82,2,5,'#bfefff');R(11,81,2,1,'#bfefff');X.globalAlpha=1;
  R(6,98,20,1,col);R(12,78,8,2,'#e8506c');
  {const wb=Math.round(Math.sin(t*3)*.7);R(13+wb,70,6,8,'#fff6e8');R(12+wb,72,8,4,'#fff6e8');R(14+wb,71,2,2,'#ffffff');R(13+wb,75,6,1,'#f2c94c');R(14+wb,77,4,1,'#e8d6b2');}
  liveDot(23,101,t,live);X.restore();
}
// Hangman: an upright against the right wall, seen from the side, its screen glowing green toward the room
function drawSideCab(t,live){const y0=86,y1=128,col='#b78bff',sd='#33285e';
  X.globalCompositeOperation='lighter';X.globalAlpha=.12;ell(180,104,10,6,'#7cf08a');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  glow(196,130,14,3,col);
  for(let y=y0;y<y1;y++){const f=y<y0+8?185:y<y0+22?186+Math.floor((y-y0-8)*4/14):y<y0+26?184:187;
    R(f-1,y,1,1,'#0a0816');R(f,y,208-f,1,sd);R(208,y,1,1,'#0a0816');
    const zone=y<y0+8?'#8a6ad8':y<y0+22?'#2f5a3a':y<y0+26?'#4a3a7a':'#2a2048';R(f,y,2,1,zone);}
  R(185,y0-1,24,1,'#0a0816');R(184,y1,25,1,'#0a0816');
  X.globalAlpha=.8;for(let y=y0+2;y<y1-2;y++){const f=y<y0+8?185:y<y0+22?186+Math.floor((y-y0-8)*4/14):y<y0+26?184:187;R(f+3,y,1,1,col);}X.globalAlpha=1;
  R(196,y0+12,1,14,'#e8f0e0');R(196,y0+12,6,1,'#e8f0e0');R(201,y0+12,1,3,'#e8f0e0');R(200,y0+15,3,3,'#e8f0e0');   // the side art: a chalk gallows
  R(182,y0+21,2,2,'#ff4a5a');R(183,y0+23,1,2,'#2a2430');
  X.globalCompositeOperation='lighter';X.globalAlpha=.3+.1*Math.sin(t*4);R(185,y0+9,2,12,'#7cf08a');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  liveDot(190,y0+2,t,live);
}
function drawC4Table(t){
  X.globalCompositeOperation='lighter';X.globalAlpha=.12;ell(106,130,34,8,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(84,124,3,7,'#1a1530');R(125,124,3,7,'#1a1530');R(80,116,52,9,'#2a2350');R(80,116,52,1,'#4fd8ff');R(80,124,52,1,'#4fd8ff');
  R(87,94,38,23,'#1f3fa8');R(87,94,38,1,'#5f8fff');R(86,116,40,2,'#16307e');
  const fall=(t*1.2)%7,col=Math.floor(t*1.2/7*7)%7;
  for(let r=0;r<5;r++)for(let q=0;q<7;q++){const hx=89+q*5,hy=96+r*4;let c='#0f1a4a';
    if(r>=3&&(q+r)%2===0)c=(q+r)%4===0?'#ff4a5a':'#ffd23f';else if(r===2&&q%3===1)c='#ff4a5a';R(hx,hy,4,3,c);}
  const dy=Math.min(4,Math.floor(fall*1.4));if(fall<4)R(89+((col*3)%7)*5,96+dy*4-(dy>1?0:0),4,3,'#ffd23f');
}
function drawEasel(t){const {x,y}=AR_EASEL;
  X.globalCompositeOperation='lighter';X.globalAlpha=.1;ell(x,y+4,16,5,'#ffd23f');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(x-9,y-26,2,30,'#8a5a36');R(x+7,y-26,2,30,'#8a5a36');R(x-1,y-30,2,32,'#6a3f27');R(x-11,y-12,22,2,'#a8714a');
  R(x-12,y-30,24,18,'#fffdf7');R(x-12,y-30,24,1,'#ffffff');X.globalAlpha=.6;R(x-13,y-31,26,1,'#ff5fa8');R(x-13,y-12,26,1,'#ff5fa8');R(x-13,y-31,1,20,'#ff5fa8');R(x+12,y-31,1,20,'#ff5fa8');X.globalAlpha=1;
  disc(x-5,y-24,3,'#ffd23f');[[0,-1],[1,0],[0,1],[-1,0]].forEach(([a,b])=>R(x-5+a*5,y-24+b*5,1,1,'#ffb33c'));   // a doodled sun
  R(x+1,y-18,9,1,'#4f9e43');R(x+4,y-23,1,5,'#3c8a3a');R(x+3,y-25,3,2,'#ff6fae');R(x+4,y-26,1,1,'#ffd23f');
}
function drawPodium(t){const {x,y}=AR_POD,bl=Math.floor(t*4);
  X.globalCompositeOperation='lighter';X.globalAlpha=.12;ell(x,y+4,18,5,'#ff5fa8');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(x-11,y-18,22,20,'#c8344c');R(x-11,y-18,22,2,'#ffd23f');R(x-11,y,22,2,'#8e2236');R(x-13,y-20,26,3,'#ffd23f');R(x-13,y-20,26,1,'#fff0a6');
  for(let i=0;i<5;i++){R(x-9+i*4,y-15,2,2,(bl+i)%2?'#fff0a6':'#a8742a');}
  R(x-2,y-11,4,1,'#ffffff');R(x+1,y-10,1,2,'#ffffff');R(x-1,y-8,2,1,'#ffffff');R(x-1,y-6,2,1,'#ffffff');   // a question mark
  R(x-4,y-24,8,4,'#ff3a3a');R(x-3,y-25,6,1,'#ff3a3a');R(x-3,y-24,2,1,'#ffb0b0');R(x-5,y-21,10,1,'#5a5a66');
}
// the hall's wall (above y 84) and floor in rings around the room, each ring one step darker; the room itself is ring 0.
// The rings start right at the room's edge, so there is no border line, and fade into the dark further out.
const AH_N=10,AH_STEP=12,ahFade=(a,b)=>Array.from({length:AH_N},(_,k)=>mix(a,b,k/(AH_N-1)));   // many small steps, so no edge shows
const AH_WALL=ahFade('#221a42','#100c20'),AH_WLN=ahFade('#2a2150','#120e25'),AH_FLOOR=ahFade('#17132e','#0e0b1c'),AH_FLN=ahFade('#211b42','#100d20');
function arcadeHall(){
  const L=-RX-2,T=-RY-2,Rt=W-RX+2,B=H-RY+2,STEP=AH_STEP,top=WALL+30,N=AH_N-1;
  for(let k=N;k>=0;k--){   // from the outside in: each smaller, lighter rectangle on top of the last
    let x0=k===N?L:-STEP*k,x1=k===N?Rt:RW+STEP*k,y0=k===N?T:-STEP*k,y1=k===N?B:RH+STEP*k;
    x0=Math.max(L,x0);x1=Math.min(Rt,x1);y0=Math.max(T,y0);y1=Math.min(B,y1);if(x1<=x0||y1<=y0)continue;
    if(y0<top){const h=Math.min(top,y1)-y0;R(x0,y0,x1-x0,h,AH_WALL[k]);for(let x=Math.ceil(x0/16)*16;x<x1;x+=16)R(x,y0,1,h,AH_WLN[k]);}
    if(y1>top){const f0=Math.max(top,y0);R(x0,f0,x1-x0,y1-f0,AH_FLOOR[k]);
      for(let y=WALL+Math.ceil((f0-WALL)/12)*12;y<y1;y+=12)R(x0,y,x1-x0,1,AH_FLN[k]);for(let x=Math.ceil(x0/12)*12;x<x1;x+=12)R(x,f0,1,y1-f0,AH_FLN[k]);}
  }
}
function renderArcade(t){
  const inA=livePeers().filter(p=>p.scene==='house'&&p.hr===2);
  setTimeout(()=>placeTags(inA,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#0d0b1a';g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  // no frame: wall and floor run on to the screen's edges and get darker in steps, like a lit hall in the dark (Sisi, 3 Dec 2026)
  arcadeHall();
  drawArcadeWall(t);
  // the way out: a mat in the floor's front edge with a short neon threshold
  X.globalCompositeOperation='lighter';X.globalAlpha=.25;R(RW/2-18,RH-6,36,4,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=.8;R(RW/2-18,RH-4,36,1,'#4fd8ff');X.globalAlpha=1;
  R(RW/2-9,RH-7,18,6,'#2a6a4a');R(RW/2-8,RH-6,16,4,'#3a8a5a');
  const blink=(t%4)<.12,list=[
    ...AR_M.map(m=>({y:m.d,d:()=>m.draw(t,arLive(m.k))})),{y:100,d:drawStools},{y:AR_CLAW.y,d:()=>drawClaw(t)},{y:AR_VEND.y,d:()=>drawVend(t)},
  ];
  {const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{frame:fr,back:av.back,blink,t,run:rn})});}
  inA.forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  for(let i=0;i<14;i++){const s=Math.sin(t*1.7+i*2.1);if(s>.7){const x=(i*37+11)%RW,y=WALL+20+(i*61)%(RH-WALL-40);R(x,y,1,1,['#ffffff','#ffd1ea','#bfefff'][i%3]);if(s>.93){R(x-1,y,1,1,'#7fdcff');R(x+1,y,1,1,'#7fdcff');R(x,y-1,1,1,'#7fdcff');R(x,y+1,1,1,'#7fdcff');}}}
  g.restore();
}
window.__arcRoom=()=>scene==='house'&&hroom===2?{x:Math.round(av.x),y:Math.round(av.y),cabs:[...AR_M.map(m=>m.k),'two']}:null;   // automated checks
window.__arcSpot=k=>{const m=AR_M.find(q=>q.k===k);const p=m?m.spot:k==='claw'?[24,180]:k==='two'?[108,30]:null;return p&&[(RX+p[0])*S,(RY+p[1])*S];};
