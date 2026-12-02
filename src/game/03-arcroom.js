/* ================= the arcade hall: a neon room full of games, reached from the map (Sisi, 2 Dec 2026) =================
   One hall for everyone (live key 'arc'), so friends meet here. Six cabinets along the back wall, a Four in a Row table in
   the middle, a doodle easel on the left and the quiz podium on the right. Walk up to one and press E or tap it to play.
   It lives inside the cottage machinery as a third room (hroom 2): same scale, prompt, chat and walking as the cottage. */
const AR_CABS=[   // back wall, left to right: game, neon colour, colour of the cabinet
  {k:'bee',x:20,c:'#ffd23f',b:'#3a2f6e'},{k:'rain',x:54,c:'#4fd8ff',b:'#24365e'},{k:'crush',x:88,c:'#ff5fa8',b:'#4a2456'},
  {k:'coop',x:124,c:'#ff9a3c',b:'#3a2a52'},{k:'egg',x:158,c:'#c9f26a',b:'#2a3a52'},{k:'hang',x:192,c:'#b78bff',b:'#33285e'}];
const AR_TABLE={x:106,y:124},AR_EASEL={x:34,y:154},AR_POD={x:178,y:154};
const ACOL=[[78,106,134,130],[22,140,46,158],[166,140,190,158],[10,168,38,203],[176,164,207,203]];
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
const AOBJ=[
  ...AR_CABS.map(c=>({x:c.x,y:92,get label(){return arLabel(c.k);},act:()=>arPlay(c.k),box:[c.x-13,8,c.x+13,84]})),
  {x:106,y:140,get label(){return arLabel('c4');},act:()=>arPlay('c4'),box:[76,90,136,134]},
  {x:34,y:168,get label(){return arLabel('draw');},act:()=>arPlay('draw'),box:[18,118,50,160]},
  {x:178,y:168,get label(){return arLabel('quiz');},act:()=>arPlay('quiz'),box:[162,118,194,160]},
  {x:48,y:192,get label(){return claw.ph==='idle'?'Claw machine':'…';},act:()=>clawTry(),box:[8,150,40,204]},
  {x:RW/2,y:RH-10,label:'Exit',act:()=>{av.target={x:RW/2,y:RH+4};},box:[RW/2-16,RH-18,RW/2+16,RH+6]},
];
// walk there; when something stands in the way, go round it with one stop in between
function roomGo(blocked,stops,tx,ty,cb){
  const clear=(ax,ay,bx,by)=>{for(let i=1;i<=24;i++){const k=i/24;if(blocked(ax+(bx-ax)*k,ay+(by-ay)*k))return false;}return true;};
  if(!clear(av.x,av.y,tx,ty))for(const [wx,wy] of [[av.x,stops[0][1]],...stops])
    if(!blocked(wx,wy)&&clear(av.x,av.y,wx,wy)&&clear(wx,wy,tx,ty)){av.target={x:wx,y:wy,onArrive:()=>{av.target={x:tx,y:ty,onArrive:cb};}};return;}
  av.target={x:tx,y:ty,onArrive:cb};
}
const AR_STOPS=[[106,182],[60,182],[152,182],[60,96],[152,96],[106,94],[14,124],[198,124],[106,196]];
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
  R(0,0,RW,WALL+30,'#221a42');for(let x=0;x<RW;x+=16)R(x,0,1,WALL+30,'#2a2150');R(0,0,RW,2,'#160f2e');
  // string lights along the top
  for(let x=4;x<RW;x+=8){const yy=3+Math.round(Math.sin(x*.35)*1);R(x,yy,4,1,'#3a2f5a');const on=(Math.floor(t*2.5)+x/8)%4;
    const c=['#ff5fa8','#4fd8ff','#ffd23f','#7cf08a'][(x/8)%4];X.globalAlpha=on<3?.3:.12;R(x+1,yy,3,3,c);X.globalAlpha=1;R(x+2,yy+1,1,1,on<3?c:'#5a4a7a');}
  // the big sign and neon pictures above the cabinets
  let lx=RW/2-20;'ARCADE'.split('').forEach((ch,i)=>{neonPx(glyphPts(AR_FONT[ch]),lx+i*7,7,'#ff4fa8',t,i*.7);});
  neonPx(AR_ICONS.star,22,7,'#ffd23f',t,1.1);neonPx(AR_ICONS.heart,55,8,'#ff5fa8',t,2.3);
  neonPx(AR_ICONS.bolt,146,7,'#4fd8ff',t,3.1);neonPx(AR_ICONS.planet,175,7,'#b78bff',t,4.2);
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
function drawCab(c,t,live){
  const x0=c.x-12,col=c.c;
  X.globalCompositeOperation='lighter';X.globalAlpha=.14;ell(c.x,87,14,4,col);X.globalAlpha=.07;ell(c.x,88,22,7,col);X.globalCompositeOperation='source-over';X.globalAlpha=1;   // light on the floor
  R(x0-1,15,26,67,'#0a0816');R(x0,16,24,65,shade(c.b,.25));R(x0+2,16,20,65,c.b);
  R(x0+2,16,20,6,col);R(x0+2,16,20,1,'#ffffff');R(x0+5,18,14,2,shade(col,.35));X.globalCompositeOperation='lighter';X.globalAlpha=.12;R(x0+2,14,20,2,col);X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(x0+3,23,18,16,'#0a0816');arScreen(c.k,x0+4,25,t+c.x*.13);
  R(x0+2,40,20,5,shade(c.b,-.25));R(x0+2,40,20,1,col);R(x0+6,37,1,4,'#2a2430');R(x0+5,36,3,2,'#ff4a5a');R(x0+12,42,2,1,'#4fd8ff');R(x0+16,42,2,1,'#ffd23f');
  R(x0+2,45,20,36,shade(c.b,.12));R(x0+8,54,8,11,'#1a1530');R(x0+10,57,1,3,'#ff6f6f');R(x0+13,57,1,3,'#ff6f6f');R(x0+2,77,20,4,'#1a1530');
  X.globalAlpha=.85;R(x0,16,1,65,col);R(x0+23,16,1,65,col);X.globalAlpha=1;
  if(live&&Math.floor(t*3)%2){R(x0+19,17,2,2,'#7cf08a');}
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
function renderArcade(t){
  const inA=livePeers().filter(p=>p.scene==='house'&&p.hr===2);
  setTimeout(()=>placeTags(inA,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#0d0b1a';g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  R(-4,-4,RW+8,RH+8,'#120f24');
  R(0,WALL,RW,RH-WALL,'#17132e');for(let y=WALL;y<RH;y+=12)R(0,y,RW,1,'#211b42');for(let x=0;x<RW;x+=12)R(x,WALL,1,RH-WALL,'#211b42');
  drawArcadeWall(t);
  // neon strips along the floor's edge and the way out
  X.globalCompositeOperation='lighter';X.globalAlpha=.2;R(2,RH-6,RW-4,4,'#4fd8ff');R(2,86,3,RH-90,'#ff5fa8');R(RW-5,86,3,RH-90,'#ff5fa8');X.globalCompositeOperation='source-over';X.globalAlpha=.8;R(2,RH-4,RW-4,1,'#4fd8ff');R(3,86,1,RH-90,'#ff5fa8');R(RW-4,86,1,RH-90,'#ff5fa8');X.globalAlpha=1;
  R(RW/2-12,RH,24,4,'#2a2350');R(RW/2-12,RH+3,24,1,'#7cf08a');R(RW/2-9,RH-7,18,6,'#2a6a4a');R(RW/2-8,RH-6,16,4,'#3a8a5a');
  const blink=(t%4)<.12,list=[
    ...AR_CABS.map(c=>({y:82,d:()=>{let lv='';try{lv=arGame(c.k)&&arGame(c.k).live();}catch(e){}drawCab(c,t,!!lv);}})),
    {y:130,d:()=>drawC4Table(t)},{y:AR_CLAW.y,d:()=>drawClaw(t)},{y:AR_VEND.y,d:()=>drawVend(t)},{y:AR_EASEL.y+2,d:()=>drawEasel(t)},{y:AR_POD.y+2,d:()=>drawPodium(t)},
  ];
  {const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{frame:fr,back:av.back,blink,t,run:rn})});}
  inA.forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  for(let i=0;i<14;i++){const s=Math.sin(t*1.7+i*2.1);if(s>.7){const x=(i*37+11)%RW,y=WALL+20+(i*61)%(RH-WALL-40);R(x,y,1,1,['#ffffff','#ffd1ea','#bfefff'][i%3]);if(s>.93){R(x-1,y,1,1,'#7fdcff');R(x+1,y,1,1,'#7fdcff');R(x,y-1,1,1,'#7fdcff');R(x,y+1,1,1,'#7fdcff');}}}
  g.restore();
}
window.__arcRoom=()=>scene==='house'&&hroom===2?{x:Math.round(av.x),y:Math.round(av.y),cabs:AR_CABS.map(c=>c.k).concat(['c4','draw','quiz'])}:null;   // automated checks
window.__arcSpot=k=>{const c=AR_CABS.find(q=>q.k===k);const p=c?[c.x,50]:k==='claw'?[24,180]:k==='c4'?[106,110]:k==='draw'?[34,140]:k==='quiz'?[178,140]:null;return p&&[(RX+p[0])*S,(RY+p[1])*S];};
