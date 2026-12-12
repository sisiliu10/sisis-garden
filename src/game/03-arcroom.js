/* ================= the arcade hall: a neon room full of games, reached from the map (Sisi, 2 Dec 2026) =================
   One hall for everyone (live key 'arc'), so friends meet here. Machines of different shapes along the walls, a Four in a
   Row table in the middle, a doodle easel on the left and the quiz podium on the right. Walk up to one and press E or tap it to play.
   It lives inside the cottage machinery as a third room (hroom 2): same scale, prompt, chat and walking as the cottage. */
// every machine has its own shape and place: a hooded upright turned toward the room, a wide two-player cabinet with stools,
// a tall love tester, a white candy cabinet, a capsule machine on the left wall and an upright seen from the side on the right
const AR_M=[
  {k:'bee',d:84,spot:[24,50],stand:[24,92],box:[4,4,38,86],draw:drawBeeCab},
  {k:'coop',d:86,spot:[66,50],stand:[66,108],box:[44,10,88,104],draw:drawCoopCab},
  {k:'crush',d:84,spot:[156,50],stand:[156,92],box:[142,0,170,86],draw:(t,l)=>arShift(16,0,()=>drawLoveTester(t,l))},
  {k:'rain',d:284,spot:[186,254],stand:[164,282],box:[170,222,202,284],draw:(t,l)=>arShift(8,198,()=>drawCandyCab(t,l))},   // moved off the crowded back wall to the right wall (Sisi, 12 Dec: "too tight")
  {k:'egg',d:134,spot:[16,106],stand:[32,136],box:[2,84,30,136],draw:drawGacha},
  {k:'hang',d:128,spot:[198,104],stand:[174,118],box:[182,84,210,130],draw:drawSideCab},
  {k:'c4',d:130,spot:[106,110],stand:[106,140],box:[86,90,136,134],draw:t=>drawC4Table(t)},
  {k:'draw',d:176,spot:[46,158],stand:[46,186],box:[32,140,62,180],draw:t=>drawEasel(t)},
  {k:'quiz',d:178,spot:[160,162],stand:[160,190],box:[146,144,176,182],draw:t=>drawPodium(t)}];
// draw a machine somewhere else than it was first drawn: shift the whole picture
function arShift(dx,dy,f){X.save();X.translate(dx,dy);try{f();}finally{X.restore();}}
const AR_EASEL={x:46,y:174},AR_POD={x:160,y:176};
const ACOL=[[46,84,86,88],[54,93,62,101],[70,93,78,101],[4,110,28,135],[184,90,210,129],[78,106,134,130],[34,160,58,178],[148,162,172,180],[10,196,38,231],[176,176,207,215],[170,224,202,284]];
const AR_CLAW={x:24,y:230},AR_VEND={x:192,y:214};
// the hall is taller than the cottage's rooms, so it fills a phone from the top buttons to the bottom ones (Sisi, 3 Dec 2026).
// The lower half: two pinball machines, a sofa corner, a dance machine, plants; the way out at the very bottom.
const ARH=360;   // 60 px taller since 12 Dec 2026, so the machines have room between them (Sisi: "too tight")
const AR_PIN=[{x:22,y:290,c:'#ff5fa8'},{x:50,y:290,c:'#4fd8ff'}],AR_SOFA={x:36,y:346},AR_SEATS=[[20,342],[36,342],[52,342]];
const AR_DANCE={x:112,y:284},AR_PAD_Y=302,AR_PLANTS=[[76,350]],BOOTH={x:189,y:346};   // bottom right: the photo booth (10-booth.js)
ACOL.push([10,264,62,290],[8,326,64,344],[70,340,82,349],[AR_DANCE.x-20,252,AR_DANCE.x+20,284],[168,296,210,344]);
function arcadeBlocked(x,y){
  if(y>ARH-3&&!(Math.abs(x-RW/2)<12))return true;
  if(x<8||x>RW-8||y<84)return true;
  for(const [a,b,c,d] of ACOL)if(x>a&&x<c&&y>b&&y<d)return true;
  return false;
}
const arGame=k=>GAMES.find(g=>g.k===k);
function arPlay(k){const g=arGame(k);if(!g)return;try{Sfx.click();}catch(e){}g.open();}
function arLabel(k){const g=arGame(k);if(!g)return '';let lv='';try{lv=g.live()||'';}catch(e){}return lv?g.n+': '+lv:g.n;}
const arLive=k=>{try{const g=arGame(k);return !!(g&&g.live());}catch(e){return false;}};
const AOBJ=[
  // g: the game it opens (for the card when you point at it); hl: how to draw it once more, lit up
  ...AR_M.map(m=>({g:m.k,hl:t=>m.draw(t,false),x:m.stand[0],y:m.stand[1],get label(){return arLabel(m.k);},act:()=>arPlay(m.k),box:m.box})),
  {g:'claw',hl:t=>drawClaw(t),x:48,y:220,get label(){return arLabel('claw');},act:()=>arPlay('claw'),box:[8,178,40,232]},
  {g:'two',hl:t=>tfScreen(90,17,36,26,t),x:108,y:92,get label(){return arLabel('two');},act:()=>arPlay('two'),box:[88,14,128,46]},
  ...AR_PIN.map((p,i)=>({hl:t=>drawPinball(i,t,false),x:p.x,y:p.y+8,label:'Pinball',act:()=>pinPlay(i),box:[p.x-11,p.y-46,p.x+11,p.y+2]})),
  {k:'sofa',hl:()=>{drawSofaBack();drawSofaFront();},x:AR_SOFA.x,y:AR_SOFA.y+9,get label(){return aSeat!==null?'Get up':'Sit down';},act:()=>{if(aSeat!==null)aStand();else aSit();},box:[6,322,66,346]},
  {k:'dance',hl:t=>{drawDancePad(t,aDance);drawDanceCab(t,aDance,false);},x:AR_DANCE.x,y:AR_PAD_Y,get label(){return aDance?'Stop dancing':'Dance';},act:()=>{if(aDance)aDanceStop();else aDanceGo();},box:[AR_DANCE.x-22,244,AR_DANCE.x+22,310]},
  {k:'booth',hl:t=>drawBooth(t,boothPeers().length+(inBooth?1:0)),sub:'Take a photo strip',x:BOOTH.x,y:BOOTH.y+10,get label(){return inBooth?'Open the booth':boothFull()?'The booth is full':'Photo booth';},act:()=>{if(inBooth)openBooth();else enterBooth();},box:[168,292,210,348]},
  {x:RW/2,y:ARH-10,label:'Exit',act:()=>{av.target={x:RW/2,y:ARH+4};},box:[RW/2-16,ARH-18,RW/2+16,ARH+6]},
];
// walk there; when something stands in the way, go round it with one stop in between
function roomGo(blocked,stops,tx,ty,cb){
  const clear=(ax,ay,bx,by)=>{for(let i=1;i<=24;i++){const k=i/24;if(blocked(ax+(bx-ax)*k,ay+(by-ay)*k))return false;}return true;};
  if(!clear(av.x,av.y,tx,ty))for(const [wx,wy] of [[av.x,stops[0][1]],...stops])
    if(!blocked(wx,wy)&&clear(av.x,av.y,wx,wy)&&clear(wx,wy,tx,ty)){av.target={x:wx,y:wy,onArrive:()=>{av.target={x:tx,y:ty,onArrive:cb};}};return;}
  av.target={x:tx,y:ty,onArrive:cb};
}
const AR_STOPS=[[106,196],[60,196],[152,206],[40,124],[106,96],[150,104],[176,140],[30,130],[106,220],[92,140],[124,150],[90,240],[96,318],[80,318],[150,318],[106,354],[60,246],[150,226],[150,300]];
// in the hall: a real path (search on a 4 px grid, then straightened), keeping a pixel or two from every edge,
// because the lower half has more things standing close together than one stop in between can get round
function aGo(tx,ty,cb){
  const C=4,x0=8,y0=86,nx=Math.ceil((RW-16)/C)+1,ny=Math.ceil((ARH-2-y0)/C)+1,blk=arcadeBlocked;
  const ci=(x,y)=>[clamp(Math.round((x-x0)/C),0,nx-1),clamp(Math.round((y-y0)/C),0,ny-1)],P=(i,j)=>[x0+i*C,y0+j*C];
  const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
  const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n;if(!ok(ax+(bx-ax)*u,ay+(by-ay)*u))return false;}return true;};
  const done=()=>{av.target={x:tx,y:ty,onArrive:cb};};
  if(clear(av.x,av.y,tx,ty)){done();return;}
  const [si,sj]=ci(av.x,av.y),[ti,tj]=ci(tx,ty),prev=new Int32Array(nx*ny).fill(-1),Q=[si+sj*nx];prev[si+sj*nx]=si+sj*nx;let found=false;
  for(let h=0;h<Q.length&&!found;h++){const c=Q[h],i=c%nx,j=(c-i)/nx;
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;const k=a+b*nx;if(prev[k]>=0)continue;
      if(!(a===ti&&b===tj)&&!ok(...P(a,b)))continue;prev[k]=c;if(a===ti&&b===tj){found=true;break;}Q.push(k);}}
  if(!found){roomGo(arcadeBlocked,AR_STOPS,tx,ty,cb);return;}
  const path=[];for(let k=ti+tj*nx;k!==si+sj*nx;k=prev[k])path.unshift(P(k%nx,(k-k%nx)/nx));path[path.length-1]=[tx,ty];
  const pts=[];let fx=av.x,fy=av.y,i=0;
  while(i<path.length){let far=i;for(let k=path.length-1;k>i;k--)if(clear(fx,fy,path[k][0],path[k][1])){far=k;break;}pts.push(path[far]);[fx,fy]=path[far];i=far+1;}
  const step=k=>{const [x,y]=pts[k];av.target=k===pts.length-1?{x,y,onArrive:cb}:{x,y,onArrive:()=>step(k+1)};};
  step(0);
}
function enterArcade(){hroom=2;kSeat=null;napping=false;deskSit=false;aSeat=null;aDance=false;av.x=RW/2;av.y=ARH-4;av.back=true;av.target={x:RW/2,y:ARH-30};lastPres='';camR=-1;setPrompt(null);try{Sfx.door(.4);}catch(e){}}
function arcadePointer(lx,ly){
  for(const o of AOBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
    if(o.k==='sofa'&&aSeat!==null||o.k==='dance'&&aDance){o.act();return;}   // the same thing again: get up, stop dancing
    aLeave();aGo(o.x,o.y,o.act);return;}}
  aLeave();aGo(clamp(lx,9,RW-9),clamp(ly,86,ARH-4));
}
/* ---------- the sofa, the dance machine and the pinball machines ---------- */
let aSeat=null,aDance=false;
function aLeave(){if(aSeat!==null)aStand();if(aDance)aDanceStop();if(inBooth)leaveBooth();}
function aSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===2&&p.as)s.add(p.as-1);});return s;}
function aSit(){
  const tk=aSeatsTaken(),free=[0,1,2].filter(i=>!tk.has(i)).sort((a,b)=>Math.abs(AR_SEATS[a][0]-av.x)-Math.abs(AR_SEATS[b][0]-av.x));
  if(!free.length){try{Sfx.err();}catch(e){}return;}const i=free[0];
  aGo(AR_SEATS[i][0],AR_SOFA.y+9,()=>{if(aSeatsTaken().has(i))return;aSeat=i;av.x=AR_SEATS[i][0];av.y=AR_SEATS[i][1];av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}});
}
function aStand(){if(aSeat===null)return;av.x=AR_SEATS[aSeat][0];av.y=AR_SOFA.y+9;aSeat=null;lastPres='';}
function aDanceGo(){aGo(AR_DANCE.x,AR_PAD_Y,()=>{aDance=true;av.x=AR_DANCE.x;av.y=AR_PAD_Y;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.hop();}catch(e){}});}
function aDanceStop(){if(!aDance)return;aDance=false;lastPres='';}
// a dancer: a little hop on every beat, turning left, front, right, front
function drawDancer(x,y,look,t,blink){const b=Math.floor(t*4),ph=b%4,up=b%2?2:0;
  if(ph===1)drawAvatar(g,x,y-up,look,{side:true,dir:1,frame:1,t,blink});else if(ph===3)drawAvatar(g,x,y-up,look,{side:true,dir:-1,frame:2,t,blink});
  else drawAvatar(g,x,y-up,look,{frame:ph?2:1,t,blink});}
// pinball: tap it and a ball runs for a few seconds, the bumpers light up and ring
const pin=AR_PIN.map(()=>({on:0,x:0,y:0,vx:0,vy:0,hit:[0,0,0],sc:0}));
const PIN_B=[[-4,-27],[3,-25],[-1,-21]];
function pinPlay(i){const P=pin[i];if(P.on>0)return;Object.assign(P,{on:5,x:6,y:-16,vx:-14-Math.random()*8,vy:-70,sc:0});try{Sfx.click();}catch(e){}}
function pinTick(dt){pin.forEach(P=>{if(P.on<=0)return;P.on-=dt;P.hit=P.hit.map(h=>Math.max(0,h-dt));
  P.vy+=60*dt;P.x+=P.vx*dt;P.y+=P.vy*dt;
  if(P.x<-7){P.x=-7;P.vx=Math.abs(P.vx);}if(P.x>7){P.x=7;P.vx=-Math.abs(P.vx);}if(P.y<-31){P.y=-31;P.vy=Math.abs(P.vy);}
  if(P.y>-16){P.y=-16;P.vy=-60-Math.random()*25;P.vx=(Math.random()-.5)*50;}   // the flippers send it back up
  PIN_B.forEach(([bx,by],k)=>{const dx=P.x-bx,dy=P.y-by,d=Math.hypot(dx,dy);if(d<2.6&&P.hit[k]<.15){const sp=Math.max(40,Math.hypot(P.vx,P.vy));P.vx=dx/d*sp;P.vy=dy/d*sp;P.hit[k]=.3;P.sc+=100;
    try{crTone(1180+k*160,1700+k*160,.06,.03,'square');}catch(e){}}});});}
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
  X.globalCompositeOperation='lighter';X.globalAlpha=.22;ell(x,y+2,16,4,'#ff5fa8');X.globalCompositeOperation='source-over';X.globalAlpha=1;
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
  X.globalCompositeOperation='lighter';X.globalAlpha=.22;ell(x,y+2,16,4,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(x-14,y-46,28,47,'#0a0816');R(x-13,y-45,26,45,'#24365e');R(x-13,y-45,26,5,'#4fd8ff');R(x-13,y-45,26,1,'#bfefff');
  R(x-11,y-38,16,28,'#101a30');const cols=['#e8506c','#ffd23f','#7cf08a','#ff9a3c','#b78bff','#4fd8ff'];
  for(let r=0;r<4;r++)for(let q=0;q<3;q++){R(x-10+q*5,y-36+r*7,4,5,cols[(r*3+q)%6]);R(x-10+q*5,y-36+r*7,4,1,'#ffffff');R(x-10+q*5,y-31+r*7,4,1,'#5a5a66');}
  X.globalAlpha=.2;R(x-11,y-38,3,28,'#bfefff');X.globalAlpha=1;
  R(x+7,y-38,4,10,'#1a1530');R(x+8,y-36,2,1,'#7cf08a');R(x+8,y-33,2,2,(Math.floor(t*2)%2)?'#ff5fa8':'#5a2a4a');R(x-11,y-8,16,5,'#120f24');R(x+7,y-24,4,3,'#cfd6da');
}
function arcadeUpdate(dt,t){
  clawTick(dt);pinTick(dt);
  if((aSeat!==null||aDance||inBooth)&&(av.moving||av.target))aLeave();
  if(av.y>ARH+1){aLeave();exitHouse();return;}
  houseNear=null;let bd=1e9;
  for(const o of AOBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<24&&d<bd){bd=d;houseNear=o;}}
  if(houseNear&&houseNear!==AOBJ[AOBJ.length-1])setPrompt(houseNear.label,'E');else setPrompt(null);   // the way out has its mat and neon EXIT, no box (Vera)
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
  // string lights along the top
  const m4=n=>((n%4)+4)%4;
  for(let x=4;x<RW;x+=8){if(x>78&&x<136)continue;const yy=3+Math.round(Math.sin(x*.35)*1);R(x,yy,4,1,'#3a2f5a');const n8=Math.floor(x/8),on=m4(Math.floor(t*2.5)+n8);
    const c=['#ff5fa8','#4fd8ff','#ffd23f','#7cf08a'][m4(n8)];X.globalAlpha=on<3?.3:.12;R(x+1,yy,3,3,c);X.globalAlpha=1;R(x+2,yy+1,1,1,on<3?c:'#5a4a7a');}
  // the big neon PLAY at the top of the wall, one colour per letter (Sisi liked it more than ARCADE), and neon pictures
  [...'PLAY'].forEach((ch,i)=>neonBig(glyphPts(AR_BIG[ch]),85+i*12,1,['#ff4fa8','#ffd23f','#4fd8ff','#7cf08a'][i],t,i*1.3));
  const board=(x,y,w,h)=>{R(x-3,y-3,w+6,h+6,'#0a0816');R(x-2,y-2,w+4,h+4,'#1a1238');R(x-2,y-2,1,1,'#5a5a76');R(x+w+1,y-2,1,1,'#5a5a76');R(x-2,y+h+1,1,1,'#5a5a76');R(x+w+1,y+h+1,1,1,'#5a5a76');};   // each neon picture hangs on a dark board
  board(37,30,7,7);board(155,36,5,7);board(193,62,11,7);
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
const glow=(x,y,rx,ry,c,a=.22)=>{X.globalCompositeOperation='lighter';X.globalAlpha=a;ell(x,y,rx,ry,c);X.globalAlpha=a/2;ell(x,y+1,rx+8,ry+3,c);X.globalCompositeOperation='source-over';X.globalAlpha=1;};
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
const AH_N=10,AH_STEP=12;
// the floor: dark and calm, large tiles you only just see (Sisi, 3 Dec: the patterned carpet was too busy)
const AR_FLOOR='#17132e',AR_TILE='#1b1636';
// wall and carpet run across the whole screen; outside the hall they get darker in many small steps, so no edge shows
function arcadeHall(){
  const L=-RX-2,T=-RY-2,Rt=W-RX+2,B=H-RY+2,top=WALL+30;
  R(L,T,Rt-L,top-T,'#221a42');for(let x=Math.ceil(L/16)*16;x<Rt;x+=16)R(x,T,1,top-T,'#2a2150');
  R(L,top,Rt-L,B-top,AR_FLOOR);for(let y=top+24;y<B;y+=24)R(L,y,Rt-L,1,AR_TILE);for(let x=Math.ceil(L/24)*24;x<Rt;x+=24)R(x,top,1,B-top,AR_TILE);
  R(L,top,Rt-L,1,'#120d26');
  // the room itself (Sisi, 12 Dec 2026: "like a storage room"): a lit back wall with panels and a wainscot, a neon trim,
  // neon skirting where it meets the carpet, and side walls down both edges, so the machines stand against walls
  R(0,0,RW,top,'#2e2456');for(let x=8;x<RW;x+=24)R(x,0,1,top-18,'#3a2f6e');
  R(0,top-18,RW,16,'#3a2f6e');for(let x=4;x<RW;x+=12)R(x,top-16,8,12,'#43377e');R(0,top-19,RW,1,'#ff5fa8');X.globalAlpha=.25;R(0,top-21,RW,2,'#ff5fa8');X.globalAlpha=1;
  R(0,top-2,RW,2,'#14102a');X.globalCompositeOperation='lighter';X.globalAlpha=.35;R(0,top,RW,1,'#4fd8ff');X.globalAlpha=.12;R(0,top+1,RW,3,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  // side walls out to the screen's edges (Vera: no box in the dark on a wide screen), a little dimmer, a neon line along each
  [[L,0],[RW,Rt]].forEach(([a,b])=>{if(b-a<1)return;R(a,top-20,b-a,B-top+20,'#251d4a');const ed=a===L?-1:RW;R(ed,top-20,1,B-top+20,'#14102a');
    for(let y=top+16;y<B;y+=32)R(a===L?b-10:a+4,y,6,10,'#2e2456');   // panels
    X.globalCompositeOperation='lighter';X.globalAlpha=.3;R(a===L?-3:RW+2,top-20,1,B-top+20,'#b78bff');X.globalCompositeOperation='source-over';X.globalAlpha=1;});
  // no carpet shapes: Sisi, 12 Dec 2026 ("the dots on the floor look odd"); the calm tiled floor stays
  g.fillStyle='rgba(8,5,18,.13)';
  for(let k=0;k<AH_N;k++){const e=AH_STEP*k;g.beginPath();g.rect(L,T,Rt-L,B-T);g.rect(-e,-e,RW+2*e,ARH+2*e);g.fill('evenodd');}
  // above the room the back wall goes on up to the top of the screen (no dark void), darker towards the ceiling, with a row
  // of hanging lights and two more neon signs
  if(T<0){const cy=Math.max(T+6,-40);   // the wall goes up 40 px, then a beam and the dark ceiling
    R(L,T,Rt-L,cy-T,'#14102a');R(L,cy,Rt-L,-cy,'#2e2456');for(let x=Math.ceil(L/24)*24+8;x<Rt;x+=24)R(x,cy+4,1,-cy-4,'#3a2f6e');
    R(L,cy,Rt-L,4,'#0a0816');R(L,cy+1,Rt-L,2,'#3a2f5a');R(L,cy+1,Rt-L,1,'#5a4a7a');   // the beam
    for(let by=cy-34;by>T+4;by-=34){R(L,by,Rt-L,3,'#0a0816');R(L,by+1,Rt-L,1,'#251d4a');   // more beams up in the dark, and a vent now and then
      for(let vx=30+((by/34|0)%2)*90;vx<RW;vx+=150){R(vx,by+8,20,10,'#0a0816');R(vx+1,by+9,18,8,'#1d1838');for(let k=0;k<4;k++)R(vx+2,by+10+k*2,16,1,'#2e2456');}}
    for(let x=6;x<RW;x+=14){const c=['#ff5fa8','#4fd8ff','#ffd23f','#7cf08a'][(x/14|0)%4],on=(Math.floor(arT*2)+(x/14|0))%4<3,ly=cy+8+((x/14|0)%2)*3;
      R(x,cy+4,1,ly-cy-4,'#0a0816');R(x-1,ly,3,3,'#0a0816');R(x,ly+1,1,1,on?c:'#3a2f5a');   // a wire and a bulb
      if(on){X.globalCompositeOperation='lighter';X.globalAlpha=.25;R(x-2,ly-1,5,5,c);X.globalCompositeOperation='source-over';X.globalAlpha=1;}}}
}
let arT=0;
// big neon letters for the PLAY sign on the wall
const AR_BIG={P:['####.','#...#','#...#','####.','#....','#....','#....'],L:['#....','#....','#....','#....','#....','#....','#####'],
  A:['.###.','#...#','#...#','#####','#...#','#...#','#...#'],Y:['#...#','#...#','.#.#.','..#..','..#..','..#..','..#..']};
function neonBig(pts,x,y,c,t,ph){   // a neon tube twice as thick: each point 2 x 2
  const fl=(Math.sin(t*17+ph)>.985)?.35:1;
  X.globalCompositeOperation='lighter';X.globalAlpha=.2*fl;pts.forEach(([a,b])=>R(x+a*2-1,y+b*2-1,4,4,c));X.globalCompositeOperation='source-over';
  X.globalAlpha=.9*fl;pts.forEach(([a,b])=>R(x+a*2,y+b*2,2,2,c));X.globalAlpha=.6*fl;pts.forEach(([a,b],k)=>{if(k%3===0)R(x+a*2,y+b*2,1,1,'#ffffff');});X.globalAlpha=1;}
// pinball: the backbox stands up at the far end, the glass playfield with three bumpers slopes toward you
function drawPinball(i,t,live){const P=AR_PIN[i],x=P.x,y=P.y,c=P.c,st=pin[i],on=st.on>0;
  glow(x,y+1,12,3,c,.12);
  R(x-9,y-9,2,9,'#14102a');R(x+7,y-9,2,9,'#14102a');R(x-9,y-1,3,1,'#5a5a76');R(x+6,y-1,3,1,'#5a5a76');
  R(x-10,y-34,20,26,'#0a0816');R(x-9,y-33,18,24,'#3a2a6e');R(x-9,y-33,1,24,c);R(x+8,y-33,1,24,c);
  R(x-8,y-32,16,20,'#13213f');X.globalAlpha=.25;R(x-7,y-31,2,18,'#bfefff');X.globalAlpha=1;
  [-4,0,4].forEach(lx=>R(x+lx,y-31,1,3,'#5a6a9a'));                                  // the lanes at the top
  PIN_B.forEach(([bx,by],k)=>{const lit=on&&st.hit[k]>0||!on&&Math.floor(t*2+k)%3===0,cc=lit?'#ffffff':c;   // small round bumpers
    R(x+bx-1,y+by,3,1,cc);R(x+bx,y+by-1,1,3,cc);});
  [[-7,-20],[-6,-19],[-5,-18]].forEach(([a,b])=>{R(x+a,y+b,1,1,'#7a6ab0');R(x-a-1,y+b,1,1,'#7a6ab0');});   // slingshots
  R(x-6,y-15,4,1,'#ffd23f');R(x+3,y-15,4,1,'#ffd23f');
  if(on)R(x+Math.round(st.x),y+Math.round(st.y)-0,1,1,'#ffffff');
  R(x-9,y-12,18,4,'#2a2048');R(x-9,y-12,18,1,'#5a4a9a');R(x-9,y-11,2,2,'#ffd23f');R(x+7,y-11,2,2,'#ffd23f');
  R(x-10,y-47,20,14,'#0a0816');R(x-9,y-46,18,12,c);R(x-8,y-45,16,7,'#1d1238');
  const bl=Math.floor(t*(on?10:3));for(let k=0;k<5;k++)R(x-7+k*3,y-42,2,2,(bl+k)%2?'#ffffff':on?'#ffd23f':c);   // chasing lights, fast while a ball runs
  R(x-8,y-37,16,2,mix(c,'#ffffff',.4));liveDot(x+7,y-46,t,live);
}
// the sofa: purple velvet, three places, facing the room; drawn in two parts so people sit in it
function drawSofaBack(){const {x,y}=AR_SOFA;
  X.globalAlpha=.3;ell(x,y+1,30,3,'#000000');X.globalAlpha=1;
  R(x-28,y-21,56,11,'#0a0816');R(x-27,y-20,54,10,'#2a2048');for(let i=0;i<3;i++){R(x-26+i*18,y-19,16,8,'#3a3170');R(x-26+i*18,y-19,16,1,'#5a5a9a');}   // a padded bench, three seats
  R(x-27,y-21,54,1,'#4fd8ff');X.globalAlpha=.3;R(x-27,y-23,54,2,'#4fd8ff');X.globalAlpha=1;
  R(x-27,y-11,54,8,'#3a3170');R(x-27,y-11,54,1,'#6a6ab0');R(x-9,y-10,1,7,'#22204a');R(x+9,y-10,1,7,'#22204a');}
function drawSofaFront(){const {x,y}=AR_SOFA;
  R(x-27,y-3,54,3,'#22204a');X.globalCompositeOperation='lighter';X.globalAlpha=.4;R(x-27,y-1,54,1,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  [-1,1].forEach(sd=>{const ax=sd<0?x-30:x+26;R(ax,y-14,4,14,'#0a0816');R(ax+1,y-13,2,12,'#2a2048');R(ax+1,y-13,2,1,'#5a5a9a');});}
function drawArcPlant(x,y,t){
  X.globalAlpha=.3;ell(x,y+1,7,2,'#000000');X.globalAlpha=1;R(x-5,y-8,10,8,'#2a2048');R(x-5,y-8,10,2,'#4a3a7a');
  const sw=Math.round(Math.sin(t*.8+x)*.6);[[-5,-17,'#2f7a4a'],[1,-20,'#3a9a5a'],[-2,-24,'#4ab06a'],[3,-14,'#2f7a4a'],[-7,-12,'#3a9a5a']].forEach(([a,b,c])=>{R(x+a+sw,y+b,6,4,c);R(x+a+1+sw,y+b+1,4,1,mix(c,'#ffffff',.25));});
  R(x,y-14,1,6,'#2f6a3a');}
// the dance machine: a cabinet with speakers and arrows scrolling up its screen, the pad in front lights up under a dancer
function drawDancePad(t,on){const {x,y}=AR_DANCE,b=Math.floor(t*4)%4,lit=['u','r','d','l'][b];
  X.globalCompositeOperation='lighter';X.globalAlpha=on?.18:.08;ell(x,y+13,24,9,'#ff5fa8');X.globalCompositeOperation='source-over';X.globalAlpha=1;
  R(x-20,y+1,40,24,'#0a0816');R(x-19,y+2,38,22,'#3a3170');R(x-19,y+2,38,1,'#6a6ab0');R(x-19,y+23,38,1,'#22204a');
  const arrow=(ax,ay,d,c)=>{const pts={u:[[2,0],[1,1],[2,1],[3,1],[0,2],[1,2],[2,2],[3,2],[4,2],[1,3],[2,3],[3,3]],d:[[1,0],[2,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]],
    l:[[0,2],[1,1],[1,2],[1,3],[2,0],[2,1],[2,2],[2,3],[2,4],[3,1],[3,2],[3,3]],r:[[3,2],[2,1],[2,2],[2,3],[1,0],[1,1],[1,2],[1,3],[1,4],[0,1],[0,2],[0,3]]}[d];
    R(ax-3,ay-3,7,7,'#22204a');pts.forEach(([a,c2])=>R(ax-2+a,ay-2+c2,1,1,c));};
  [['u',x,y+7],['d',x,y+19],['l',x-10,y+13],['r',x+10,y+13]].forEach(([d,ax,ay])=>arrow(ax,ay,d,on&&d===lit?'#ffffff':['#ff5fa8','#4fd8ff','#ffd23f','#7cf08a'][['u','r','d','l'].indexOf(d)]));
  R(x-3,y+10,7,7,'#2a2858');}
function drawDanceCab(t,on,live){const {x,y}=AR_DANCE;
  glow(x,y-2,22,4,'#ff5fa8');
  R(x-20,y-32,40,32,'#0a0816');R(x-19,y-31,38,31,'#2a2048');R(x-19,y-31,38,3,'#ff5fa8');R(x-19,y-31,38,1,'#ffd1ea');
  [-1,1].forEach(sd=>{const sx=sd<0?x-18:x+12;R(sx,y-26,6,20,'#14102a');const pump=on&&Math.floor(t*8)%2?1:0;disc(sx+3,y-21,2+pump,'#3a3170');disc(sx+3,y-12,2+pump,'#3a3170');R(sx+3,y-21,1,1,'#7a7ab0');R(sx+3,y-12,1,1,'#7a7ab0');});
  R(x-11,y-26,22,18,'#120f24');const sp=on?14:5;
  for(let k=0;k<4;k++){const ly=y-9-Math.floor((t*sp+k*4.5)%17);R(x-9+k*5,ly,3,2,['#ff5fa8','#4fd8ff','#ffd23f','#7cf08a'][k]);}
  R(x-10,y-24,20,1,'#5a5a9a');X.globalAlpha=.12;for(let yy=y-25;yy<y-8;yy+=2)R(x-11,yy,22,1,'#000000');X.globalAlpha=1;
  R(x-14,y-38,28,7,'#0a0816');for(let k=0;k<6;k++)R(x-12+k*4,y-36,3,3,(Math.floor(t*(on?8:3))+k)%3?['#ff5fa8','#ffd23f','#4fd8ff'][k%3]:'#3a2a5a');
  R(x-19,y-4,38,3,'#1a1530');liveDot(x+16,y-30,t,live);}
function renderArcade(t){arT=t;
  const inA=livePeers().filter(p=>p.scene==='house'&&p.hr===2),seatOf=p=>p.as?AR_SEATS[p.as-1]:null;
  setTimeout(()=>placeTags(inA.filter(p=>!p.bo).map(p=>p.as?Object.assign({},p,{x:seatOf(p)[0],y:seatOf(p)[1]}):p),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#0d0b1a';g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  // no frame: wall and floor run on to the screen's edges and get darker in steps, like a lit hall in the dark (Sisi, 3 Dec 2026)
  arcadeHall();

  drawArcadeWall(t);
  // the way out: a mat in the floor's front edge with a short neon threshold
  X.globalCompositeOperation='lighter';X.globalAlpha=.25;R(RW/2-18,ARH-6,36,4,'#4fd8ff');X.globalCompositeOperation='source-over';X.globalAlpha=.8;R(RW/2-18,ARH-4,36,1,'#4fd8ff');X.globalAlpha=1;
  R(RW/2-13,ARH-8,26,7,'#0a0816');R(RW/2-12,ARH-7,24,5,'#1f5a2e');for(let i=0;i<6;i++)R(RW/2-11+i*4,ARH-6,2,3,'#3c8a3a');   // a doormat
  {const ex=RW/2-9,ey=ARH-18;R(ex-1,ey-1,21,9,'#0a0816');R(ex,ey,19,7,'#14301e');   // a small dark board with EXIT in clear block letters (Vera)
    const EXT=['###.#.#.###.###','#...#.#..#...#.','##...#...#...#.','#...#.#..#...#.','###.#.#.###..#.'];
    EXT.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')R(ex+2+i,ey+1+j,1,1,'#7cf08a');}));
    X.globalCompositeOperation='lighter';X.globalAlpha=.18;R(ex-1,ey-1,21,9,'#7cf08a');X.globalCompositeOperation='source-over';X.globalAlpha=1;}
  const danceOn=aDance||inA.some(p=>p.dn);
  drawDancePad(t,danceOn);
  const blink=(t%4)<.12,list=[
    ...AR_M.map(m=>({y:m.d,d:()=>m.draw(t,arLive(m.k))})),{y:100,d:drawStools},{y:AR_CLAW.y,d:()=>drawClaw(t)},{y:AR_VEND.y,d:()=>drawVend(t)},
    ...AR_PIN.map((p,i)=>({y:p.y,d:()=>drawPinball(i,t,false)})),{y:AR_SOFA.y-14,d:drawSofaBack},{y:AR_SOFA.y+.5,d:drawSofaFront},
    {y:AR_DANCE.y,d:()=>drawDanceCab(t,danceOn,false)},...AR_PLANTS.map(([x,y])=>({y,d:()=>drawArcPlant(x,y,t)})),
    {y:BOOTH.y,d:()=>drawBooth(t,inA.filter(p=>p.bo).length+(inBooth?1:0))},
  ];
  const sitter=(i,look,bl)=>({y:AR_SEATS[i][1],d:()=>drawAvatar(g,AR_SEATS[i][0],AR_SEATS[i][1],look,{sit:true,ride:true,shadow:false,t,blink:bl})});
  if(inBooth){}   // in the photo booth: behind the curtain, only the shoes show
  else if(aSeat!==null)list.push(sitter(aSeat,me().look,blink));
  else if(aDance)list.push({y:av.y,d:()=>drawDancer(av.x,av.y,me().look,t,blink)});
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
  inA.forEach(p=>{const bl=((t+p.x)%4)<.12;if(p.bo)return;
    if(p.as&&p.as-1!==aSeat)list.push(sitter(p.as-1,p.look,bl));
    else if(p.dn)list.push({y:p.y,d:()=>drawDancer(p.x,p.y,p.look,t+.13,bl)});
    else if(!p.as)list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(houseHover&&houseHover.hl&&AOBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
  g.restore();
}
window.__arcRoom=()=>scene==='house'&&hroom===2?{x:Math.round(av.x),y:Math.round(av.y),cabs:[...AR_M.map(m=>m.k),'two'],seat:aSeat,dance:aDance,pin:pin.map(p=>p.on>0)}:null;   // automated checks
window.__arcAt=(x,y)=>{av.x=x;av.y=y;av.target=null;};   // tests: stand somewhere in the hall (the view follows you where the hall is taller than the screen)
window.__arcView=()=>({top:Math.round(RY*S),bottom:Math.round((RY+ARH)*S),h:innerHeight});
window.__arcSpot=k=>{const m=AR_M.find(q=>q.k===k);const p=m?m.spot:{claw:[24,208],two:[108,30],sofa:[36,332],dance:[AR_DANCE.x,264],pin0:[22,264],pin1:[50,264],booth:[BOOTH.x,BOOTH.y-30],floor:[90,200]}[k]||null;return p&&[(RX+p[0])*S,(RY+p[1])*S];};
