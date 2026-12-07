/* ================= Café Ida: Ida, a host who remembers you (hroom 5, Sisi, 5 Dec 2026) =================
   A small café on the map. Behind the counter stands Ida: her own character (warm, curious, a little cheeky, famous
   for her cardamom buns). You talk to her by typing; on a phone the keyboard's microphone key works too. She answers
   in character and remembers you between visits: short notes about what you told her and how you treat her, kept in
   your own private row (data/users/<you>/npc/ida) that only you can read. "What she remembers" shows the notes,
   "Forget me" empties them. She knows a few facts from your own game (coins, fish, forest bag, your projects' names
   and when you last watered them), nothing about other players.
   Her lines come from the agents function, kind 'npc': only with Sisi's Anthropic key, never the free Gemini tier,
   40 lines per player a day. Without the key she's "out on a break". Others in the café see you, not your chat. */
// the room (Sisi, 6 Dec 2026: "cosy, lived-in, slightly whimsical", less symmetric, less floor, five corners): window seats
// under the big window (top left), the coffee bar with cake case and espresso machine (top right), the community table
// (middle left), the reading corner with the cat (bottom left), a table for two with a rose and a candle (bottom right),
// the record player on its cabinet (right). You walk on the floor between them.
const CF_IDA={x:152,y:91};   // where Ida stands behind the counter: it hides her up to the waist
const CF_LOOK={skin:'#eab892',hair:'bun',hairColor:'#b9b4c4',top:'#6f8f4a',shirt:'tee',bottom:'pants',bottomColor:'#5a4a3a',acc:'none',hat:'none',feet:'shoes',coat:'none'};
const CF_WTABLE=[38,94],CF_LONG={x0:24,x1:100,y:126},CF_LOVE=[178,192],CF_ARM=[36,196],CF_REC={x:192,y:140},CF_CAT=[17,207];
const CF_LCANDLE=[49,85],CF_STOOLS=[[108,114],[126,114]],CF_PLANTS=[];   // no plants in the café (Sisi, 6 Dec 2026)
// the seats (Sisi: "you should be able to sit down"): x, y of the sitter's feet, the kind of seat, and where you stand
// when you get up. Everyone sits facing the room. Window bench 0-2, community table 3-6, table for two 7-8, armchair 9.
const CF_SEATS=[[18,66,'bench',18,75],[38,66,'bench',38,75],[58,66,'bench',58,75],
  [36,123,'long',36,108],[54,123,'long',54,108],[72,123,'long',72,108],[90,123,'long',84,108],
  [CF_LOVE[0]-15,CF_LOVE[1]+1,'chair',CF_LOVE[0]-15,CF_LOVE[1]+8],[CF_LOVE[0]+15,CF_LOVE[1]+1,'chair',CF_LOVE[0]+15,CF_LOVE[1]+8],
  [CF_ARM[0],CF_ARM[1],'arm',76,CF_ARM[1]+3]];   // the reading chair: you come round the side table
let cSeat=null;
const CF_OBJ=[
  {k:'exit',x:RW/2,y:RH-8,label:'Back to the garden',act:()=>{av.target={x:RW/2,y:RH+4};},box:[RW/2-16,RH-16,RW/2+16,RH]},
  {k:'ida',x:CF_IDA.x,y:110,label:'Talk to Ida',sub:'She remembers you',act:()=>openIda(),box:[134,60,170,100],hl:[138,64,166,98]},
  {k:'menu',x:184,y:108,label:'The menu',sub:'Coffee, matcha, acai bowl, banana bread',act:()=>openCafeMenu(),box:[163,6,211,36]},
  {k:'cakes',x:112,y:108,label:'The cake case',sub:'Tarts, rolls and slices',act:()=>openCafeMenu(),box:[94,56,130,84]},
  {k:'rec',x:174,y:148,label:'The record player',sub:'Put on a record',act:()=>openCafeRecords(),box:[176,108,210,142]},
  ...CF_SEATS.map(([x,y,k,ux,uy],i)=>({k:'seat'+i,seat:i,x:ux,y:uy,get label(){return cSeat===i?'Get up':'Sit down';},act:()=>cafeSit(i),box:k==='arm'?[x-12,y-24,x+12,y-2]:[x-6,y-18,x+6,y-1]})),
];
function cSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs)s.add(p.cs-1);});return s;}
function cafeSit(i){
  if(cSeat===i){cafeStand();return;}
  if(cSeatsTaken().has(i)){try{Sfx.err();}catch(e){}return;}
  const [x,y]=CF_SEATS[i];cSeat=i;av.x=x;av.y=y;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}
}
// getting up: you step onto the floor beside your seat
function cafeStand(){if(cSeat===null)return;const s=CF_SEATS[cSeat];av.x=s[3];av.y=s[4];cSeat=null;lastPres='';}
let cfEmote=null,cfSteam=0;
function enterCafe(){
  if(scene!=='house')enterHouse();
  hroom=5;kSeat=null;cSeat=null;napping=false;deskSit=false;tLie=false;
  av.x=RW/2;av.y=RH-4;av.back=true;av.target={x:RW/2,y:RH-30};lastPres='';camR=-1;setPrompt(null);
  idaReset();try{Sfx.door(.4);}catch(e){}
}
function exitCafe(){cSeat=null;closeIda();idaReset();exitHouse();}
function cafeBlocked(x,y){
  if(cSeat!==null)return false;   // seated: the first step (keys or stick) gets you up, see cafeUpdate
  if(y>RH-2)return Math.abs(x-RW/2)>14;   // the door
  if(x<8||x>204||y<73)return true;   // the window seat is against the wall
  if(x>88&&y<104)return true;   // the coffee bar: behind it is Ida's
  if(CF_STOOLS.some(([sx,sy])=>Math.abs(x-sx)<5&&Math.abs(y-sy)<3))return true;
  if(((x-CF_WTABLE[0])/12)**2+((y-CF_WTABLE[1])/4)**2<1)return true;
  if(x>CF_LONG.x0-2&&x<CF_LONG.x1+2&&y>112&&y<CF_LONG.y+15)return true;   // the community table and its bench
  if(x<26&&y>170&&y<184)return true;   // the bookshelf
  if(Math.abs(x-CF_ARM[0])<15&&y>184&&y<199)return true;   // the reading chair
  if(x>50&&x<70&&y>188&&y<206)return true;   // the floor lamp and the side table
  if(x<30&&y>201)return true;   // the cat's basket
  if(x>164&&y>124&&y<146)return true;   // the record cabinet and the crate of records
  if(((x-CF_LOVE[0])/11)**2+((y-CF_LOVE[1])/5)**2<1)return true;   // the table for two
  if([CF_LOVE[0]-15,CF_LOVE[0]+15].some(cx=>Math.abs(x-cx)<5&&y>CF_LOVE[1]-4&&y<CF_LOVE[1]+3))return true;
  if(CF_PLANTS.some(([px,py])=>Math.abs(x-px)<7&&Math.abs(y-py)<4))return true;
  return false;
}
// a real path on a 4 px grid (the room has corners now), straightened, like in the arcade hall
const CF_STOPS=[[118,110],[118,160],[106,200],[60,108],[60,160],[150,160],[176,170]];
function cGo(tx,ty,cb){
  const C=4,x0=8,y0=74,nx=Math.ceil((RW-16)/C)+1,ny=Math.ceil((RH-y0)/C)+1,blk=cafeBlocked;
  const ci=(x,y)=>[clamp(Math.round((x-x0)/C),0,nx-1),clamp(Math.round((y-y0)/C),0,ny-1)],P=(i,j)=>[x0+i*C,y0+j*C];
  const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
  const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n;if(blk(ax+(bx-ax)*u,ay+(by-ay)*u))return false;}return true;};
  const done=()=>{av.target={x:tx,y:ty,onArrive:cb};};
  if(clear(av.x,av.y,tx,ty)){done();return;}
  const [si,sj]=ci(av.x,av.y),[ti,tj]=ci(tx,ty),prev=new Int32Array(nx*ny).fill(-1),Q=[si+sj*nx];prev[si+sj*nx]=si+sj*nx;let found=false;
  for(let h=0;h<Q.length&&!found;h++){const c=Q[h],i=c%nx,j=(c-i)/nx;
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;const k=a+b*nx;if(prev[k]>=0)continue;
      if(!(a===ti&&b===tj)&&!ok(...P(a,b)))continue;prev[k]=c;if(a===ti&&b===tj){found=true;break;}Q.push(k);}}
  if(!found){roomGo(cafeBlocked,CF_STOPS,tx,ty,cb);return;}
  const path=[];for(let k=ti+tj*nx;k!==si+sj*nx;k=prev[k])path.unshift(P(k%nx,(k-k%nx)/nx));path[path.length-1]=[tx,ty];
  const pts=[];let fx=av.x,fy=av.y,i=0;
  while(i<path.length){let far=i;for(let k=path.length-1;k>i;k--)if(clear(fx,fy,path[k][0],path[k][1])){far=k;break;}pts.push(path[far]);[fx,fy]=path[far];i=far+1;}
  const step=k=>{const [x,y]=pts[k];av.target=k===pts.length-1?{x,y,onArrive:cb}:{x,y,onArrive:()=>step(k+1)};};
  step(0);
}
function cafePointer(lx,ly){
  if(cSeat!==null){const b=CF_OBJ.find(o=>o.seat===cSeat).box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){cafeStand();return;}cafeStand();}
  for(const o of CF_OBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
    if(o.k==='exit'){cGo(RW/2,RH-6,()=>{av.target={x:RW/2,y:RH+4};});return;}
    if(o.seat!==undefined){if(cSeatsTaken().has(o.seat)){try{Sfx.err();}catch(e){}return;}cGo(o.x,o.y,()=>o.act());return;}
    cGo(o.x,o.y,()=>{av.back=true;o.act();});return;}}
  let tx=clamp(lx,10,RW-10),ty=clamp(ly,76,RH-4);
  if(cafeBlocked(tx,ty)){let best=null,bd=1e9;for(let dy=-24;dy<=24;dy+=2)for(let dx=-24;dx<=24;dx+=2){const x=tx+dx,y=ty+dy,d=dx*dx+dy*dy;if(d<bd&&!cafeBlocked(x,y)&&y<RH-1){bd=d;best=[x,y];}}if(best)[tx,ty]=best;}
  cGo(tx,ty);
}
function cafeUpdate(dt,t){
  if(av.y>RH+1){exitCafe();return;}
  cfSteam+=dt;if(cfEmote){cfEmote.t+=dt;if(cfEmote.t>2.6)cfEmote=null;}
  if(cSeat!==null){if(av.moving||av.target&&!av.target.onArrive)cafeStand();else{const [x,y]=CF_SEATS[cSeat];av.x=x;av.y=y;}}
  houseNear=null;let bd=1e9;
  for(const o of CF_OBJ){if(cSeat!==null&&o.seat!==undefined&&o.seat!==cSeat)continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<(o.seat!==undefined?12:26)&&d<bd){bd=d;houseNear=o;}}
  if(!idaP.hidden)setPrompt(null);
  else if(houseNear)setPrompt(houseNear.label,houseNear.k==='exit'?'↓':'E');else setPrompt(null);
}

/* ---------- drawing (Bob): warm wood, a window, the chalkboard, the counter with the espresso machine ---------- */
// the café fills the whole screen (Sisi, 6 Dec 2026: no box, and no stepped dark rectangles): a wooden ceiling, a cream
// wall with a sage wainscot, a warm wooden floor, and beyond the room more of the same café: windows and pictures on the
// wall, lamps, more tables and plants (they're scenery: you walk in the middle part)
function cafeHall(nt){
  const L=-RX-2,T=-RY-2,Rt=W-RX+2,B=H-RY+2,sh=c=>nt>.05?mix(c,'#2a160e',nt*.3):c;
  // the floor: warm grey stone in big slabs, joints soft, here and there a lighter fleck (Café Dukatz in Lehel, Sisi's model)
  R(L,WALL,Rt-L,B-WALL,sh('#8a7c70'));
  for(let row=0,y=WALL;y<B;y+=16,row++){R(L,y+15,Rt-L,1,sh('#7a6c61'));
    for(let x=Math.floor(L/32)*32-32+(row%2)*16;x<Rt;x+=32){R(x,y,1,15,sh('#7f7166'));const v=Math.abs(x*5+row*11)%5;
      if(v===1)R(x+1,y,31,15,sh('#8f8175'));}}
  // the wall: warm cream, a chocolate-brown band at knee height with a thin light edge
  R(L,T,Rt-L,WALL-T,sh('#ece2d0'));
  R(L,WALL-14,Rt-L,14,sh('#3e2a22'));R(L,WALL-14,Rt-L,1,sh('#6a4a3a'));R(L,WALL-13,Rt-L,1,sh('#4e3629'));R(L,WALL,Rt-L,1,sh('#2a1c16'));
  // high up the wall ends in a beam; on very tall screens (phones) a short wooden ceiling above it
  // the walls end at a dark top edge, like a room in a diorama; above them it is dark (Vera: walls with a top)
  const CT=Math.max(T,CF_WALLTOP);
  if(T<CF_WALLTOP)R(L,T,Rt-L,CF_WALLTOP-T,'#21160f');R(0,CF_WALLTOP,RW,3,sh('#3a2820'));R(0,CF_WALLTOP+3,RW,1,sh('#5a4434'));
  CF_LAMPX.forEach(x=>R(x,CF_WALLTOP,1,CF_LAMPY-CF_WALLTOP,sh('#2a2430')));   // the lamps' cords
  // on a tall screen the wall above the room gets her name, painted large
  // the side walls, in perspective like a little diorama (Sisi, 7 Dec 2026: "eher in die Richtung", Animal Crossing rooms):
  // they leave the back corners and run towards you, one pixel down for every pixel out, so the floor between them widens
  if(L<0)drawSideWall(-1,L,nt);if(Rt>RW)drawSideWall(1,Rt,nt);
  R(-1,CF_WALLTOP+4,1,WALL-CF_WALLTOP-4,sh('#cfc2ac'));R(RW,CF_WALLTOP+4,1,WALL-CF_WALLTOP-4,sh('#cfc2ac'));   // the back corners, from the top edge down
}
const CF_END_L=-260,CF_END_R=RW+260;   // only for the front fade's width
// a side wall: drawn flat into its own little canvas (u = how far from the back corner, v = the same height as on the back
// wall), then copied one pixel column at a time, each column one pixel lower than the last: a clean pixel shear, no blur
const CF_WALLV0=-900,CF_WALLU=300,CF_WALLTOP=-4;let cfWallCache={};   // walls about two figures tall (Sisi: the huge walls made it unnatural)
function cfWallCanvas(side,nt,win){const key=side+':'+Math.round(nt*10)+':'+(win?1:0);if(cfWallCache[key])return cfWallCache[key];
  const cv=document.createElement('canvas');cv.width=CF_WALLU;cv.height=WALL-CF_WALLV0+1;const c=cv.getContext('2d'),keep=X;X=c;
  try{c.translate(0,-CF_WALLV0);const sh=q=>nt>.05?mix(q,'#2a160e',nt*.3):q,lit=nt>.4,sky=nt>.5?'#26305a':nt>.2?'#d9a08f':'#cfe6f0';
    R(0,CF_WALLV0,CF_WALLU,CF_WALLTOP-CF_WALLV0,'#21160f');   // the dark above the walls
    R(0,CF_WALLTOP,CF_WALLU,WALL-CF_WALLTOP,sh(side<0?'#d4c6ae':'#dccfb9'));   // darker than the back wall, the left a touch more: they turn from the light
    R(41,CF_WALLTOP,CF_WALLU-41,WALL-CF_WALLTOP,sh(side<0?'#c8b99f':'#d0c2aa'));
    R(0,CF_WALLTOP,CF_WALLU,3,sh('#3a2820'));R(0,CF_WALLTOP+3,CF_WALLU,1,sh('#5a4434'));   // the top edge
    R(0,WALL-14,CF_WALLU,14,sh('#3e2a22'));R(0,WALL-14,CF_WALLU,1,sh('#6a4a3a'));R(0,WALL-13,CF_WALLU,1,sh('#4e3629'));R(0,WALL,CF_WALLU,1,sh('#2a1c16'));
    // a tall window with a deep white reveal and the street outside
    const wx=5,ww=30;   // a tall window with a dark outline, a white reveal, flat glass and one mullion
    if(win){R(wx-3,0,ww+6,44,sh(CF_INK));R(wx-2,2,ww+4,40,sh('#f6f1e8'));R(wx,5,ww,34,sky);   // lines two rows thick: the wall shears two down per column (Vera)
      R(wx,26,ww,13,sh(lit?'#4a4458':'#d9ccb2'));
      R(wx+ww/2-1,5,2,34,sh('#f6f1e8'));R(wx-4,41,ww+8,4,sh(CF_INK));R(wx-3,41,ww+6,2,sh('#fffdf7'));}
  }finally{X=keep;}
  cfWallCache={...cfWallCache,[key]:cv};return cv;}
function drawSideWall(side,edge,nt){const vis=Math.abs(edge-(side<0?0:RW)),cv=cfWallCanvas(side,nt,vis>=56),n=Math.min(CF_WALLU,vis+2);   // the window only where it shows whole (Vera)
  X.save();X.beginPath();X.rect(side<0?-1-n:RW,-2000,n+1,2000+RH+3);X.clip();
  for(let u=0;u<n;u++){const x=side<0?-1-u:RW+u;X.drawImage(cv,u,0,1,cv.height,x,CF_WALLV0+u*2,1,cv.height);}   // two down per one out
  X.restore();
}
function cafeSides(){return [];}
// a little travertine table with two bentwood chairs on the floor near each side wall, where the screen is wide enough
function cafeSideTables(){const L=-RX,Rt=W-RX,out=[];if(L<-50)out.push(-26);if(Rt>RW+50)out.push(RW+26);return out;}
function drawSideTable2(x,t){const y=168;X.globalAlpha=.2;ell(x,y+1,14,2,'#2a1a10');X.globalAlpha=1;
  drawCafeChairs(x,y);
  R(x-8,y-12,17,6,CF_INK);R(x-7,y-11,15,4,'#d6c3a0');R(x-7,y-11,15,1,'#e8d9bc');R(x-1,y-6,3,6,CF_INK);R(x-3,y-1,7,1,CF_INK);
  cfCup(x-3,y-10);cfSteamAt(x-3,y-13,t,13);R(x+3,y-14,3,4,CF_INK);R(x+4,y-13,1,3,'#fffdf7');}
// ---------- the room's things (Bob, 6 Dec 2026, from Sisi's brief: Stardew, Ghibli and a little Paris corner café) ----------
const CF_INK='#2a2430',CF_LAMPX=[111,147],CF_LAMPY=14;   // high over the bar, clear of the sign and the pictures (Vera)
function cfCup(x,y){R(x-2,y-3,5,4,CF_INK);R(x-1,y-2,3,2,'#fffdf7');R(x-1,y-2,3,1,'#a8744a');R(x+2,y-2,2,1,CF_INK);R(x+3,y-1,1,1,CF_INK);}
// steam from a cup: two soft wisps that rise, sway and fade
function cfSteamAt(x,y,t,s){for(let k=0;k<2;k++){const p=(t*.45+s*.37+k*.5)%1;X.globalAlpha=.5*(1-p);R(x+Math.round(Math.sin(p*5+s+k*2)),y-Math.round(p*6),1,3,'#ffffff');}X.globalAlpha=1;}   // a short curl rising from the cup
// the big window: the street across (a cream house with a slate roof, a blue-grey one with a red awning, a street lamp),
// rain running down the glass when it rains, snow, lit windows in the evening; ivy over the frame, rose curtains tied back
function drawCafeWindow(t,nt,sh,wx){
  const x0=10,y0=4,w=56,h=40,lit=nt>.4,sky=nt>.5?'#26305a':nt>.2?'#d9a08f':'#cfe6f0';
  R(x0-4,y0-4,w+8,h+6,sh('#d8cebe'));R(x0-3,y0-3,w+6,h+4,sh('#f6f1e8'));R(x0-3,y0-3,w+6,1,sh('#fffdf7'));   // the deep white reveal
  R(x0,y0,w,h,sky);
  R(x0,y0+12,w,22,sh(lit?'#5a5468':'#e6dcc4'));R(x0,y0+12,w,1,sh(lit?'#6a6478':'#f2ead6'));   // the house across the street
  [[14,18],[24,18],[34,18],[44,18],[54,18],[14,26],[24,26],[34,26],[44,26],[54,26]].forEach(([x,y],i)=>{R(x,y,5,6,sh(lit?'#3e3a4a':'#a89a84'));R(x+1,y+1,3,4,lit&&i%3!==1?'#ffd27a':sh('#c9d8e0'));});
  R(x0,y0+34,w,6,sh(nt>.4?'#3a4a3a':'#7fa06a'));   // the green across the road
  [[18,0],[36,1]].forEach(([bx,k])=>{const c=k?'#c9563a':'#3a5a8a',W=sh('#4a4448');[bx-4,bx+4].forEach(wx=>{R(wx-1,y0+36,3,1,W);R(wx-1,y0+39,3,1,W);R(wx-2,y0+37,1,2,W);R(wx+2,y0+37,1,2,W);});R(bx-3,y0+36,7,1,sh(c));R(bx,y0+34,1,3,sh(c));R(bx+3,y0+34,1,2,sh(c));});   // two bikes   // two bikes
  for(let x=x0;x<x0+w;x++){const c=((x-x0)>>2)%2?'#e8e0d0':'#2e4a3a';R(x,y0,1,7,sh(c));if(((x-x0)&3)!==3)R(x,y0+7,1,((x-x0)&3)===1?2:1,sh(c));}   // a striped awning with a scalloped edge
  if(0)for(let x=x0+2;x<x0+w-2;x+=3)R(x,y0+8,2,1,sh('#3a3436'));   // the dark awning outside
  [[18,'#d8c8a0'],[22,'#d8c8a0'],[26,'#d8c8a0'],[34,'#d8c8a0'],[38,'#d8c8a0'],[44,'#d8c8a0'],[48,'#d8c8a0']].forEach(([x,c])=>R(x,y0+4,2,1,sh(c)));   // its lettering, back to front
  if(wx==='rain'||wx==='storm')for(let i=0;i<11;i++){const x=x0+2+(i*17)%w,yy=y0+(t*(8+(i%3)*3)+i*9)%h;X.globalAlpha=.3;R(x,Math.max(y0,yy-5),1,Math.min(5,yy-y0),'#e8f6fc');X.globalAlpha=.85;R(x,yy,1,2,'#e8f6fc');X.globalAlpha=1;}
  if(wx==='snow')for(let i=0;i<12;i++){const x=x0+((i*13+Math.floor(t*3+i))%w),yy=y0+((t*7+i*7)%h);R(x,yy,1,1,'#ffffff');}
  X.globalAlpha=.2;for(let k=0;k<9;k++)R(x0+40+k,y0+20-k,1,2,'#ffffff');X.globalAlpha=1;
  R(x0+27,y0,2,h,sh('#f6f1e8'));   // the mullion
  // two thin crooked driftwood branches on threads in the top of the window, turning a little (Vera: sand with an ink outline)
  const sw=Math.round(Math.sin(t*.6)*.6),S='#d8c7a4';
  [[[14,22],[20,20],[27,21],[34,18],[42,17]],[[24,30],[31,27],[37,28],[45,25],[52,24]]].forEach((pts,k)=>{const o=k?sw:0;
    [pts[1],pts[3]].forEach(([px,py])=>R(px,y0+8,1,py+o-y0-9,sh('#efe9de')));
    const line=(c,w)=>{for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],n=bx-ax;for(let q=0;q<=n;q++){const yy=Math.round(ay+(by-ay)*q/n)+o;R(ax+q-(w>>1),yy-(w>>1),w,w,c);}}};
    line(sh(CF_INK),3);line(sh(S),1);
    [[pts[1][0],-1],[pts[2][0]+1,1],[pts[3][0]+2,-1]].forEach(([tx,d])=>{const ty=pts.find(p=>p[0]>=tx)?.[1]??pts[2][1];R(tx,ty+o+d*2-(d<0?0:0),1,2,sh(CF_INK));R(tx+1,ty+o+d*3,1,1,sh(S));});});
}
// a puffy cushion (Vera): rounded corners, light top-left edge, a darker crescent at the bottom, a tuft dimple
function cfCushion(x,y,w,h,c){const hl=shade(c,.22),dk=shade(c,-.22);
  R(x+1,y,w-2,1,CF_INK);R(x,y+1,w,h-2,CF_INK);R(x+1,y+h-1,w-2,1,CF_INK);R(x+1,y+1,w-2,h-2,c);
  [[1,1],[w-2,1],[1,h-2],[w-2,h-2]].forEach(([a,b])=>R(x+a,y+b,1,1,CF_INK));
  R(x+2,y+1,w-5,1,hl);R(x+1,y+2,1,h-5,hl);R(x+2,y+h-2,w-4,1,dk);R(x+w-2,y+3,1,h-5,dk);R(x+(w>>1),y+(h>>1),1,1,dk);R(x+(w>>1)-1,y+(h>>1)-1,1,1,shade(c,-.1));}
// the window bar (Dukatz): a long dark ledge under the window, a white radiator below it, a wicker basket and a menu card on it
function drawWindowBar(t){
  R(6,46,64,6,CF_INK);R(7,46,62,3,'#4a3226');R(7,46,62,1,'#6a4a3a');R(7,49,62,2,'#2e1f18');   // the ledge
  R(10,52,56,10,CF_INK);R(11,52,54,9,'#f2ede4');for(let x=13;x<64;x+=3)R(x,53,1,7,'#d6cfc2');R(11,60,54,1,'#d6cfc2');   // the radiator
  R(11,39,13,7,CF_INK);R(12,40,11,5,'#c9a066');for(let x=13;x<23;x+=2)R(x,40,1,5,'#a8804a');R(12,40,11,1,'#e0bc84');R(13,36,9,1,CF_INK);R(12,37,1,3,CF_INK);R(22,37,1,3,CF_INK);   // a wicker basket with a handle
  R(15,37,2,3,'#3a5a3a');R(19,38,2,2,'#fffdf7');   // a bottle and a napkin in it
  R(40,44,10,2,'#fffdf7');R(41,44,8,1,'#e8dcc8');R(56,41,5,5,CF_INK);R(57,42,3,3,'#cfe8f0');R(58,40,1,1,CF_INK);}   // a menu card, a little glass jar
// a bentwood bar stool, seen from the front: a round dark seat, curved legs, a ring between them
function drawBarStool(x,y,front){
  if(!front){X.globalAlpha=.2;ell(x,y+4,6,1,'#2a1a10');X.globalAlpha=1;}
  R(x-5,y-9,11,3,CF_INK);R(x-4,y-9,9,1,'#8a5a3a');R(x-4,y-8,9,1,'#5a3a28');   // the seat
  R(x-4,y-6,1,9,CF_INK);R(x+4,y-6,1,9,CF_INK);R(x-5,y+3,1,1,CF_INK);R(x+5,y+3,1,1,CF_INK);R(x-1,y-6,1,8,CF_INK);R(x+1,y-6,1,8,CF_INK);   // the legs, curving out at the foot
  R(x-4,y-1,9,1,CF_INK);}   // the ring
// the community table: a long wooden table, a bench behind it; cups, a jar of flowers, a cake, a book on it
function drawLongBench(){const {x0,x1,y}=CF_LONG;R(x0+2,y-12,x1-x0-4,4,CF_INK);R(x0+3,y-11,x1-x0-6,2,'#a8744a');R(x0+3,y-11,x1-x0-6,1,'#c99a6a');}
function drawLongTable(t){const {x0,x1,y}=CF_LONG;
  X.globalAlpha=.2;ell((x0+x1)/2,y+13,(x1-x0)/2,3,'#2a1a10');X.globalAlpha=1;
  [x0+3,x1-6].forEach(x=>{R(x,y+2,3,11,CF_INK);R(x+1,y+2,1,10,'#7a4a2a');});
  R(x0,y-10,x1-x0,11,CF_INK);R(x0+1,y-9,x1-x0-2,9,'#d6c3a0');for(let k=x0+3;k<x1-3;k+=5)R(k,y-7+(k*3)%6,1,1,'#bfa882');R(x0+1,y-9,x1-x0-2,1,'#e8d9bc');   // travertine
  R(x0,y+1,x1-x0,3,CF_INK);R(x0+1,y+1,x1-x0-2,2,'#8f5f38');
  [[41,y-3],[59,y-4],[77,y-3]].forEach(([x,yy],i)=>{cfCup(x,yy);cfSteamAt(x,yy-3,t,i+3);});
  R(64,y-9,5,6,CF_INK);R(65,y-8,3,5,'#cfe8f0');[[63,-12,'#f2d16b'],[66,-13,'#fffdf7'],[68,-11,'#f4a7b9']].forEach(([x,dy,c])=>{R(x,y+dy,2,2,c);R(x+1,y+dy+2,1,2,'#4f9e43');});   // a jar of flowers
  ell(92,y-4,5,2,CF_INK);ell(92,y-4,4,1,'#fffdf7');R(90,y-7,5,3,'#9a6438');R(90,y-7,5,1,'#f3e4c6');R(92,y-8,1,1,'#d9483b');   // a slice of cake
  R(26,y-6,9,4,CF_INK);R(27,y-5,3,2,'#fffdf7');R(31,y-5,3,2,'#f3efe6');R(30,y-6,1,4,'#c9c4d6');   // an open book
  const f=Math.floor(t*6)%3;CF_LCANDLE.forEach((x,i)=>{R(x-2,y-8,5,5,CF_INK);R(x-1,y-7,3,3,'#e8b06a');R(x-1,y-7,3,1,'#f4d29a');R(x,y-10-((f+i)%3===1?1:0),1,2,'#ffb347');R(x,y-9,1,1,'#fff3b0');});   // candles in amber jars
}
// the coffee bar: a long counter; on it the cake case, a basket of croissants, the espresso machine, a tip jar and the bell
function drawCakeCase(){
  R(95,56,34,1,CF_INK);R(94,57,36,25,CF_INK);R(95,57,34,16,'#e6f4f8');R(95,65,34,1,'#c9d4dc');   // glass, a shelf
  R(97,60,9,4,'#fffdf7');R(97,60,9,1,'#f3efe6');R(98,61,2,2,'#e8a0b0');R(102,61,2,2,'#e8a0b0');   // a roll cake
  R(108,59,8,5,'#6a3a24');R(108,59,8,1,'#f3e4c6');R(111,58,2,1,'#d9483b');   // chocolate cake with a cherry
  R(118,61,10,3,'#d8a066');R(118,60,10,1,'#d9483b');[[119,59],[122,59],[125,59]].forEach(([x,y])=>R(x,y,2,1,'#e8506c'));   // a berry tart
  [[97,'#f2d16b'],[102,'#f2d16b']].forEach(([x,c])=>{R(x,69,4,3,c);R(x,68,2,1,c);R(x,72,4,1,'#d8a066');});   // cheesecake slices
  R(108,69,4,3,'#c98a4a');R(108,67,4,2,'#f4a7b9');R(113,69,4,3,'#c98a4a');R(113,67,4,2,'#fffdf7');   // cupcakes
  R(119,70,8,2,'#d8a066');R(119,69,8,1,'#5a3420');[[124,66,'#9fd9b0'],[127,66,'#f4a7b9']].forEach(([x,y,c])=>{R(x,y+3,2,1,c);});   // an éclair, macarons
  X.globalAlpha=.45;R(96,58,1,5,'#ffffff');R(97,58,1,2,'#ffffff');X.globalAlpha=1;
  R(95,73,34,8,'#3a2620');R(95,73,34,1,'#5a3e30');R(95,80,34,1,'#2a1c16');
  R(95,58,34,1,'#ffe7a8');R(95,66,34,1,'#ffe7a8');}   // its dark base; warm light along each glass shelf
function drawCafeCounter(t,nt){
  const x0=88,x1=210;
  R(x0,80,x1-x0,4,CF_INK);R(x0+1,81,x1-x0-2,3,'#d8cbb6');R(x0+1,81,x1-x0-2,1,'#efe6d6');
  R(x0+2,84,x1-x0-4,15,CF_INK);R(x0+3,84,x1-x0-6,14,'#3a2620');R(x0+3,84,x1-x0-6,1,'#5a3e30');for(let x=x0+14;x<x1-8;x+=26){R(x,86,1,10,'#54382c');R(x+2,87,1,6,'#4a3026');}R(x0+3,97,x1-x0-6,1,'#a88a5a');   // glossy chocolate, a brass foot rail
  // her name on a little green board, under her
  R(130,87,44,9,'#2a1c16');R(131,88,42,7,'#3a2620');
  {const F={C:['###','#..','#..','#..','###'],A:['.#.','#.#','###','#.#','#.#'],F:['###','#..','##.','#..','#..'],E:['###','#..','##.','#..','###'],I:['#','#','#','#','#'],D:['##.','#.#','#.#','#.#','##.']};
   let cx=134;for(const ch of 'CAFE IDA'){if(ch===' '){cx+=3;continue;}const f=F[ch];f.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')R(cx+x,89+y,1,1,'#d9b26a');}));cx+=f[0].length+1;}}
  drawCakeCase();
  R(132,77,15,5,CF_INK);R(133,78,13,3,'#c9a066');for(let x=134;x<146;x+=2)R(x,78,1,3,'#a8804a');   // a wicker basket of croissants
  [[134,74,'#e8a84a'],[138,73,'#d8943a'],[142,74,'#e8a84a']].forEach(([x,y,c])=>{R(x,y,5,3,CF_INK);R(x+1,y+1,3,1,c);R(x+1,y,3,1,shade(c,.2));});
  // the espresso machine (Vera: half the size, one group head with its handle sticking out, a steam wand, one cup)
  R(170,63,17,19,CF_INK);R(171,64,15,17,'#b9bcc6');R(171,64,15,2,'#dfe2ea');R(185,66,1,14,'#8f92a0');R(172,67,3,2,'#fffdf7');
  R(176,70,5,3,CF_INK);R(181,71,7,2,CF_INK);R(186,70,2,1,'#5a4a3a');R(177,76,4,4,CF_INK);R(178,77,2,2,'#fffdf7');R(178,77,2,1,'#a8744a');R(172,80,13,1,'#6f7180');
  R(168,68,1,8,'#c9ccd6');R(167,75,2,1,'#c9ccd6');R(172,60,4,3,CF_INK);R(173,61,2,1,'#fffdf7');R(180,61,3,2,'#d8a84a');   // the steam wand, a cup warming on top, the bean hopper's lid
  const p=cfSteam%3.2;if(p<1.4){X.globalAlpha=Math.max(0,.7-p*.5);R(166,73-Math.round(p*8),2,2,'#ffffff');R(166+Math.round(Math.sin(p*5)),70-Math.round(p*9),2,2,'#ffffff');X.globalAlpha=1;}
  R(189,76,5,6,CF_INK);R(190,77,3,5,'#fffdf7');R(190,77,3,1,'#cfe8f0');   // a milk jug
  R(158,70,9,11,CF_INK);R(159,71,7,9,'#c9a066');for(let x=160;x<165;x+=2)R(x,71,1,9,'#a8804a');[[160,62],[162,60],[164,63]].forEach(([x,y])=>{R(x,y,2,9,CF_INK);R(x,y+1,1,7,'#d8a066');});   // baguettes standing in a tall basket
  R(196,73,6,8,CF_INK);R(197,74,4,7,'#cfe8f0');R(197,78,4,3,'#f2c94c');R(203,78,5,3,CF_INK);R(204,78,3,2,'#d8a84a');R(205,77,1,1,CF_INK);   // a tip jar, the bell
}
function drawStool(x,y){X.globalAlpha=.2;ell(x,y+1,5,1,'#2a1a10');X.globalAlpha=1;
  R(x,y-10,1,10,'#3a3440');R(x-3,y-4,7,1,'#6a6476');R(x-3,y-1,7,1,CF_INK);ell(x,y-11,5,2,CF_INK);ell(x,y-12,4,1,'#c96f4a');R(x-3,y-13,5,1,'#e08a62');}
// the reading corner: a woven rug, the bookshelf, a deep green armchair, a floor lamp, a side table with tea, the cat's basket
// a long runner from the door up to the bar
function drawCafeRunner(){const x0=105,x1=127,y0=112,y1=205;R(x0,y0,x1-x0,y1-y0,'#7f9c6a');R(x0+2,y0+2,x1-x0-4,y1-y0-4,'#e8d3a8');R(x0+4,y0+2,1,y1-y0-4,'#c96f4a');R(x1-5,y0+2,1,y1-y0-4,'#c96f4a');
  for(let y=y0+8;y<y1-6;y+=10){R(x0+9,y,4,1,'#7f9c6a');R(x0+10,y-1,2,3,'#7f9c6a');}for(let x=x0+1;x<x1;x+=2){R(x,y0-1,1,1,'#e8d3a8');R(x,y1,1,1,'#e8d3a8');}}
function drawCafeRug(){const x0=4,y0=182,w=72,h=26;
  R(x0+2,y0,w-4,h,'#a8543f');R(x0,y0+2,w,h-4,'#a8543f');R(x0+3,y0+2,w-6,h-4,'#e8d3a8');R(x0+2,y0+3,w-4,h-6,'#e8d3a8');
  R(x0+5,y0+5,w-10,1,'#7f9c6a');R(x0+5,y0+h-6,w-10,1,'#7f9c6a');for(let x=x0+9;x<x0+w-8;x+=8){R(x,y0+11,3,3,'#c96f4a');R(x+1,y0+10,1,5,'#c96f4a');R(x-1,y0+12,5,1,'#c96f4a');}
  for(let y=y0+3;y<y0+h-3;y+=2){R(x0-1,y,1,1,'#e8d3a8');R(x0+w,y,1,1,'#e8d3a8');}}
function drawArmchair(x,y,front){const G='#5f8a5a',GH='#7aa872',GD='#4a6e46';
  if(!front){X.globalAlpha=.22;ell(x,y+2,16,3,'#2a1a10');X.globalAlpha=1;
    R(x-10,y-27,20,1,CF_INK);R(x-11,y-26,22,17,CF_INK);R(x-10,y-26,20,16,G);R(x-9,y-26,18,1,GH);R(x-10,y-25,1,14,GH);
    [[-5,-20],[4,-20],[-1,-16]].forEach(([dx,dy])=>R(x+dx,y+dy,1,1,GD));}   // the tall back with buttons
  R(x-15,y-16,7,14,CF_INK);R(x-14,y-15,5,12,G);R(x-14,y-15,5,1,GH);R(x-14,y-4,5,1,GD);   // the arms
  R(x+8,y-16,7,14,CF_INK);R(x+9,y-15,5,12,G);R(x+9,y-15,5,1,GH);R(x+9,y-4,5,1,GD);
  R(x-8,y-9,16,6,CF_INK);R(x-8,y-8,16,4,GH);R(x-8,y-8,16,1,'#9cc492');R(x-8,y-4,16,1,GD);   // the seat cushion's front
  R(x-13,y-2,2,2,CF_INK);R(x+11,y-2,2,2,CF_INK);}
function drawCafeLamp(x,y,nt){X.globalAlpha=.2;ell(x,y+1,4,1,'#2a1a10');X.globalAlpha=1;
  R(x,y-40,1,40,CF_INK);R(x-3,y-1,7,1,CF_INK);R(x-2,y-2,5,1,'#3a3440');
  R(x-5,y-48,11,1,CF_INK);R(x-6,y-47,13,7,CF_INK);R(x-5,y-47,11,6,'#f3e4c6');R(x-5,y-47,11,1,'#fffdf7');R(x-5,y-42,11,1,'#d9c9ad');
  if(nt>.2){R(x-5,y-41,11,1,'#fff0c0');}}   // the lit rim under the shade
function drawSideTable(x,y,t){X.globalAlpha=.2;ell(x,y+1,5,1,'#2a1a10');X.globalAlpha=1;
  R(x,y-8,1,8,CF_INK);R(x-2,y-1,5,1,CF_INK);ell(x,y-9,6,2,CF_INK);ell(x,y-10,5,1,'#a8744a');
  R(x-5,y-13,6,2,CF_INK);R(x-4,y-14,5,1,'#d9483b');R(x-4,y-16,5,2,CF_INK);R(x-3,y-16,4,1,'#7fa6c9');   // two books
  cfCup(x+3,y-10);cfSteamAt(x+3,y-13,t,9);}
function drawCatBed(x,y,t){X.globalAlpha=.22;ell(x,y+1,11,2,'#2a1a10');X.globalAlpha=1;
  ell(x,y-2,11,4,CF_INK);ell(x,y-2,10,3,'#a8744a');ell(x,y-3,8,2,'#e8d3a8');for(let k=-8;k<=8;k+=3)R(x+k,y,1,1,'#8a5a36');
  const b=Math.sin(t*1.6)>0?1:0,O='#e8913a',S='#c06a20';   // she breathes
  ell(x+2,y-5,6,3+b*.5,CF_INK);ell(x+2,y-5,5,2+b*.5,O);R(x+1,y-7-b,1,2,S);R(x+4,y-7-b,1,2,S);R(x+6,y-6,1,2,S);
  disc(x-4,y-5,3,CF_INK);disc(x-4,y-5,2,O);R(x-6,y-9,1,2,CF_INK);R(x-3,y-9,1,2,CF_INK);R(x-6,y-8,1,1,O);R(x-3,y-8,1,1,O);
  R(x-5,y-5,2,1,CF_INK);R(x-4,y-4,1,1,'#e8506c');R(x-1,y-3,9,1,S);R(x-1,y-2,9,1,CF_INK);   // a closed eye, her nose, the tail round the front
  const z=(t*.5)%2;if(z<1){X.globalAlpha=1-z;const a=x-9,c=y-13-Math.round(z*5);R(a,c,3,1,'#6a6476');R(a+1,c+1,1,1,'#6a6476');R(a,c+2,3,1,'#6a6476');X.globalAlpha=1;}}
// the table for two: a little marble table, a rose in a bud vase, a candle, two cups
function drawLoveTable(x,y,t,nt){
  R(x-1,y-6,3,6,CF_INK);R(x-3,y-1,7,1,CF_INK);ell(x,y-9,10,4,CF_INK);ell(x,y-10,9,3,'#f3efe8');R(x-6,y-12,8,1,'#ffffff');
  R(x-2,y-17,3,6,CF_INK);R(x-1,y-16,1,5,'#cfe8f0');R(x-1,y-21,1,4,'#4f9e43');R(x,y-19,2,1,'#4f9e43');R(x-2,y-24,3,3,'#d9483b');R(x-1,y-24,1,1,'#ff8a8a');
  R(x+3,y-16,3,5,CF_INK);R(x+4,y-15,1,4,'#fffdf7');const f=Math.floor(t*7)%3;R(x+4,y-18-(f===1?1:0),1,2,'#ffb347');R(x+4,y-17,1,1,'#fff3b0');
  cfCup(x-7,y-10);cfCup(x+9,y-9);cfSteamAt(x-7,y-13,t,5);cfSteamAt(x+9,y-12,t,6);}
// the record player on a low cabinet, two little speakers, a crate of records beside it; it turns while music plays
function cfRecCol(){return (CF_RECS.find(r=>r[0]===cfRec)||CF_RECS[0])[2];}
function drawRecord(t){const x=CF_REC.x,y=CF_REC.y,on=typeof Lofi!=='undefined'&&Lofi.on;
  X.globalAlpha=.22;R(x-15,y,30,2,'#2a1a10');X.globalAlpha=1;
  R(x-14,y-16,28,16,CF_INK);R(x-13,y-15,26,14,'#a8744a');R(x-13,y-15,26,1,'#c99a6a');R(x-13,y-9,26,1,'#8f5f38');R(x-6,y-12,2,1,'#5a3420');R(x+5,y-12,2,1,'#5a3420');R(x-6,y-5,2,1,'#5a3420');R(x+5,y-5,2,1,'#5a3420');R(x-12,y,2,1,CF_INK);R(x+10,y,2,1,CF_INK);
  [x-13,x+8].forEach(sx=>{R(sx,y-27,6,11,CF_INK);R(sx+1,y-26,4,9,'#c99a6a');R(sx+1,y-24,4,4,'#5a4a3a');R(sx+2,y-19,2,1,'#5a4a3a');});
  R(x-7,y-21,13,5,CF_INK);R(x-6,y-20,11,3,'#3a3440');R(x-5,y-21,8,2,'#1d1a22');R(x-2,y-21,2,1,cfRecCol());
  if(on){const a=Math.floor(t*6)%4;R(x-5+[1,6,6,1][a],y-21+[0,0,1,1][a],1,1,'#6a6476');}
  R(x+3,y-24,1,3,'#c9ccd6');R(x+2,y-22,2,1,'#c9ccd6');
  if(on){const k=(t*.8)%1;X.globalAlpha=1-k;const nx=x+Math.round(Math.sin(t*2)*2),ny=y-30-Math.round(k*10);R(nx,ny,1,3,CF_INK);R(nx-2,ny+2,2,2,CF_INK);X.globalAlpha=1;}}
function drawRecCrate(){const x=171,y=145;R(x-6,y-10,13,10,CF_INK);
  [['#e8a060',-5],['#4fb3e8',-2],['#58a84a',1],['#c98a4a',3]].forEach(([c,dx],i)=>{R(x+dx,y-14+(i%2),3,5,CF_INK);R(x+dx,y-13+(i%2),2,4,c);});
  R(x-5,y-9,11,8,'#8f5f38');R(x-5,y-9,11,1,'#a8744a');R(x-5,y-5,11,1,'#6a3f27');}
// beside the room, under each window: a bench with cushions (scenery)
function drawSideBench(x){cfCushion(x-21,47,14,11,'#e0b04a');cfCushion(x-6,48,13,10,'#e09aa0');cfCushion(x+8,46,14,12,'#7fa6c9');
  R(x-23,57,46,6,CF_INK);R(x-22,58,44,4,'#c96f4a');R(x-22,58,44,1,'#e08a62');R(x-23,62,46,9,CF_INK);R(x-22,62,44,8,'#a8744a');for(let k=x-17;k<x+22;k+=6)R(k,62,1,7,'#8f5f38');R(x-22,62,44,1,'#c99a6a');R(x-22,69,44,1,'#7a4a2a');
  X.globalAlpha=.2;R(x-22,71,44,2,'#2a1a10');X.globalAlpha=1;}
function drawCafeWall(t,nt){
  const sh=c=>nt>.05?mix(c,'#2a160e',nt*.3):c,wx=WX&&typeof wxKind==='function'?wxKind(WX.c):'';
  drawCafeWindow(t,nt,sh,wx);
  // Ida's corner of the wall between the window and the shelves: two old photos (her and her late husband by the sea,
  // a cat on a windowsill), a postcard from Lisbon and a handwritten note with a heart, pinned up with brass tacks
  X.save();X.translate(-6,0);
  R(77,8,12,14,sh(CF_INK));R(78,9,10,12,sh('#fffdf7'));R(79,10,8,7,sh('#9fc4e0'));R(79,14,8,3,sh('#5f8fb0'));R(81,12,1,3,sh('#5a4a3a'));R(84,12,1,3,sh('#7a5a4a'));R(81,11,1,1,sh('#eab892'));R(84,11,1,1,sh('#eab892'));R(82,8,2,1,sh('#c9a24a'));   // a photo: two people by the sea
  R(90,14,11,10,sh(CF_INK));R(91,15,9,8,sh('#fffdf7'));R(92,16,7,5,sh('#e8d6b0'));R(93,18,4,3,sh('#e8913a'));R(93,17,1,1,sh('#e8913a'));R(96,17,1,1,sh('#e8913a'));R(95,13,1,2,sh('#c9a24a'));   // a photo of a ginger cat
  R(76,25,14,10,sh(CF_INK));R(77,26,12,8,sh('#f6eed8'));[27,29,31].forEach((y,k)=>R(78,y,[9,7,8][k],1,sh('#7a6a8a')));R(86,31,2,2,sh('#e05a6a'));R(82,24,2,1,sh('#c9a24a'));   // a note in her handwriting, a little heart
  X.restore();

  // shelves behind the bar with jars, cups and a bag of beans
  [8].forEach(y=>{R(94,y,62,2,sh('#fbf8f2'));R(94,y+2,62,1,sh('#cfc4b2'));});   // white shelves
  [[96,'#d9c4a3'],[104,'#9fc4ef'],[112,'#f4a7b9'],[120,'#fffdf7'],[128,'#b8e0a8'],[138,'#f2d16b'],[148,'#c9a6e8']].forEach(([x,c],i)=>{const h=5+(i%2);R(x,8-h,6,h,sh(CF_INK));R(x+1,9-h,4,h-2,sh(c));R(x+1,9-h,1,h-2,sh('#ffffff'));});
  // the chalkboard menu
  const o=13;R(150+o,6,48,30,sh('#7a4a2a'));R(152+o,8,44,26,sh('#2f3a32'));
  // Ida's menu (Sisi, 6 Dec 2026): five drinks under a little cup on the left, the acai bowl, pain au chocolat and banana bread on the right
  const ch=sh('#efe9dc');R(162+o,10,24,2,ch);
  R(156+o,15,4,3,ch);R(160+o,16,1,1,ch);R(157+o,15,2,1,sh('#a8744a'));R(155+o,18,6,1,sh('#d8a066'));
  [13,10,12,9,7].forEach((w,i)=>R(155+o,21+i*2,w,1,ch));
  R(177+o,14,7,1,sh('#8e3f8e'));R(178+o,13,2,1,sh('#ffd84a'));R(181+o,13,1,1,sh('#e8506c'));R(178+o,15,5,1,ch);R(176+o,17,14,1,ch);
  R(177+o,20,7,2,sh('#d8a066'));R(177+o,20,1,2,sh('#4a2e20'));R(183+o,20,1,2,sh('#4a2e20'));R(176+o,23,16,1,ch);
  R(177+o,26,7,2,sh('#9a6438'));R(179+o,25,3,1,sh('#ffe27a'));R(176+o,29,12,1,ch);
  // three big pleated drum lamps over the bar (the Dukatz lamps): fabric with fine pleats, the bright inside showing underneath
  CF_LAMPX.forEach(x=>{const y=CF_LAMPY,lit=nt>.2,f=lit?'#f6e2aa':sh('#ece0c4'),p=lit?'#e6c886':sh('#dccdae'),O=sh(CF_INK);
    // a big drum of pleated fabric, a little wider at the bottom, outlined; underneath its bright inside shows as an oval (Dukatz)
    for(let r=0;r<17;r++){const hw=12+Math.round(r/8);R(x-hw,y+r,hw*2+1,1,f);R(x-hw-1,y+r,1,1,O);R(x+hw+1,y+r,1,1,O);for(let k=x-hw+2;k<x+hw;k+=3)R(k,y+r,1,1,p);}
    R(x-11,y-1,23,1,O);R(x-11,y,23,1,lit?'#fff2c8':sh('#f6eedc'));R(x-12,y,1,1,sh('#ece2d0'));R(x+12,y,1,1,sh('#ece2d0'));R(x-13,y,1,1,O);R(x+13,y,1,1,O);
    R(x-15,y+17,31,1,O);R(x-14,y+18,29,2,lit?'#fff6d6':sh('#f4ead6'));R(x-9,y+18,19,2,lit?'#ffe6a0':sh('#e6d8bc'));R(x-15,y+18,1,2,O);R(x+15,y+18,1,2,O);R(x-14,y+20,29,1,O);});
}
function drawIda(t,blink){
  const {x,y}=CF_IDA,bob=Math.round(Math.sin(t*1.3)*.4);
  drawAvatar(g,x,y+bob,CF_LOOK,{blink,t,shadow:false,sip:idaBusy});
  // her apron, cream with a pocket
  R(x-3,y-12+bob,6,7,'#f4ead8');R(x-3,y-12+bob,6,1,'#e2d4bc');R(x-1,y-9+bob,3,2,'#e2d4bc');R(x-4,y-13+bob,1,2,'#e2d4bc');R(x+3,y-13+bob,1,2,'#e2d4bc');
  const hy=y-34+bob;
  if(idaBusy){   // thinking: she holds her mint tea up beside her chin (right hand, drawAvatar leaves that arm out), steam rising
    const ox=x-7,oy=y-25+bob,px=(a,b2,c)=>R(ox+a,oy+b2,1,1,c);
    const rim=[[12,10],[13,10],[14,10],[15,10]],cup=[[12,11],[13,11],[14,11],[15,11],[12,12],[13,12],[14,12],[15,12],[13,13],[14,13]],hand=[[11,11],[11,12]],arm=[[10,12],[10,13],[11,13],[10,14]];
    const all=rim.concat(cup,hand,arm),on=new Set(all.map(([a,b2])=>a+','+b2));
    for(let b2=9;b2<=15;b2++)for(let a=10;a<=17;a++)if(!on.has(a+','+b2)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>on.has((a+p)+','+(b2+q)))&&!(a<12&&b2<12)&&!(a<11))px(a,b2,'#2a2430');
    rim.forEach(([a,b2])=>px(a,b2,'#8fd9a8'));cup.forEach(([a,b2])=>px(a,b2,'#fffdf7'));px(15,12,'#d9e2ea');px(14,13,'#d9e2ea');   // shade on the right
    px(16,11,'#2a2430');px(17,11,'#2a2430');px(17,12,'#2a2430');px(16,13,'#2a2430');   // the handle
    hand.forEach(([a,b2])=>px(a,b2,'#eab892'));arm.forEach(([a,b2])=>px(a,b2,'#6f8f4a'));
    const st=Math.floor(t*2.5)%2;X.globalAlpha=.9;px(13+st,8,'#ffffff');px(14-st,7,'#ffffff');px(14-st,6,'#ffffff');X.globalAlpha=1;}
  else if(cfEmote){const m=cfEmote.m,up=Math.round(cfEmote.t*3);X.globalAlpha=Math.min(1,(2.6-cfEmote.t)*2);
    if(m==='happy'||m==='warm'){const c=m==='happy'?'#ff5fa8':'#f4a7b9';[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>R(x+8+a,hy+2-up+b,1,1,c));}
    else if(m==='laugh'){R(x+8,hy-up,2,2,'#2a2430');R(x+12,hy-2-up,2,2,'#2a2430');R(x+9,hy+2-up,1,3,'#2a2430');R(x+13,hy-up,1,3,'#2a2430');}
    else if(m==='think'){R(x+9,hy-up,4,1,'#2a2430');R(x+12,hy+1-up,1,2,'#2a2430');R(x+10,hy+3-up,2,1,'#2a2430');R(x+10,hy+5-up,1,1,'#2a2430');}
    X.globalAlpha=1;}
}
// the bookshelf in the reading corner, with cups and a stack of books on top
function drawCafeShelf(x,y){const x0=x-9,y0=y-34;
  X.globalAlpha=.2;ell(x,y+1,10,2,'#2a1a10');X.globalAlpha=1;
  R(x0,y0,19,35,'#2a2430');R(x0+1,y0+1,17,33,'#8f5f38');R(x0+1,y0+1,17,1,'#b07a4a');R(x0+2,y0+3,15,30,'#5a3420');
  [y0+11,y0+20,y0+29].forEach(sy=>R(x0+2,sy,15,2,'#a8744a'));
  [['#d9483b',2,6],['#f2d16b',4,7],['#6f8f4a',6,5],['#9fc4ef',8,7],['#e8b06a',10,6]].forEach(([c,dx,hh])=>{R(x0+1+dx,y0+11-hh,2,hh,c);R(x0+1+dx,y0+11-hh,1,hh,'#ffffff40');});
  [[3,'#fffdf7'],[8,'#f4a7b9'],[13,'#fffdf7']].forEach(([dx,c])=>{R(x0+dx,y0+16,4,4,'#2a2430');R(x0+dx+1,y0+17,2,2,c);});
  R(x0+4,y0+24,10,5,'#c96f4a');R(x0+4,y0+24,10,1,'#e08a62');   // a bag of beans
  R(x0+3,y0-4,12,4,CF_INK);R(x0+4,y0-3,10,1,'#c96f4a');R(x0+4,y0-2,10,1,'#7fa6c9');R(x0+5,y0-6,7,2,CF_INK);R(x0+6,y0-6,5,1,'#e8b84a');}   // a stack of books on top
function drawCafeChairs(x,y){
  X.globalAlpha=.2;ell(x,y+2,18,3,'#2a1a10');X.globalAlpha=1;
  // two little wooden chairs, back rest towards the wall side, seen from the front
  [-1,1].forEach(sd=>{const cx=x+sd*15;
    R(cx-3,y-15,7,9,'#2a2430');R(cx-2,y-14,5,7,'#a8744a');R(cx-2,y-14,5,1,'#c99a6a');R(cx-1,y-12,3,1,'#8f5f38');R(cx-1,y-10,3,1,'#8f5f38');   // the back
    R(cx-4,y-7,9,4,'#2a2430');R(cx-3,y-6,7,2,'#c48a58');R(cx-3,y-6,7,1,'#dca878');   // the seat
    R(cx-3,y-3,1,3,'#2a2430');R(cx+3,y-3,1,3,'#2a2430');});
}
// someone on a chair: the seat's front edge and the two front legs go over their lap, so you see them sitting on it
function drawSeatFront(cx,y){   // y: the table line, the same seat and legs as an empty chair (Vera: one language)
  R(cx-4,y-7,9,4,'#2a2430');R(cx-3,y-6,7,2,'#c48a58');R(cx-3,y-6,7,1,'#dca878');
  R(cx-3,y-3,1,3,'#2a2430');R(cx+3,y-3,1,3,'#2a2430');
}
function drawCafeTable(x,y){
  // the round table with a cup and a slice of tart
  R(x-1,y-6,3,6,'#2a2430');R(x-3,y-1,7,1,'#2a2430');
  ell(x,y-9,11,4,'#2a2430');ell(x,y-10,10,3,'#e8d6b8');R(x-7,y-12,9,1,'#f6ead4');
  R(x-5,y-13,4,3,'#2a2430');R(x-4,y-12,2,1,'#fffdf7');R(x-1,y-12,1,1,'#2a2430');
  R(x+2,y-12,6,2,'#2a2430');R(x+3,y-12,4,1,'#fffdf7');R(x+4,y-13,2,1,'#c98a4a');R(x+4,y-14,1,1,'#e05a5a');
}
// warm light where the lamps and candles are (Sisi's brief: subtle and local, no big circles): one soft fade each
function cfGlow(x,y,rx,ry,a){if(a<=0)return;X.save();X.translate(x,y);X.scale(1,ry/rx);
  const gr=X.createRadialGradient(0,0,0,0,0,rx);gr.addColorStop(0,'rgba(255,180,96,'+a.toFixed(3)+')');gr.addColorStop(.6,'rgba(255,170,90,'+(a*.35).toFixed(3)+')');gr.addColorStop(1,'rgba(255,170,90,0)');
  X.globalCompositeOperation='lighter';X.fillStyle=gr;X.fillRect(-rx,-rx,rx*2,rx*2);X.restore();}
function cafeLight(t,nt){const lamp=.03+nt*.2,fl=(Math.sin(t*9)+Math.sin(t*3.7))*.008;
  CF_LAMPX.forEach(x=>{const y0=CF_LAMPY+21,gr=X.createLinearGradient(0,y0,0,82);gr.addColorStop(0,'rgba(255,214,140,'+(lamp*1.4).toFixed(3)+')');gr.addColorStop(1,'rgba(255,214,140,0)');
    X.save();X.globalCompositeOperation='lighter';X.fillStyle=gr;X.beginPath();X.moveTo(x-10,y0);X.lineTo(x+11,y0);X.lineTo(x+19,82);X.lineTo(x-18,82);X.closePath();X.fill();X.restore();   // a soft cone of light down to the counter
    cfGlow(x,82,18,4,lamp*1.3);cfGlow(x,106,18,5,lamp*.6);});   // under the drum lamps: the counter, the floor in front
  cfGlow(56,196,18,6,lamp);   // the reading lamp, a pool on the rug
  cfGlow(CF_LOVE[0]+3,CF_LOVE[1]-11,8,3,lamp+fl);   // the candle on the table for two
  CF_LCANDLE.forEach(x=>cfGlow(x,CF_LONG.y-9,8,3,lamp*.9+fl));}   // the candles on the long table
function renderCafe(t){
  const inC=livePeers().filter(p=>p.scene==='house'&&p.hr===5),nt=skyState().night,blink=(t%4)<.12;
  setTimeout(()=>placeTags(inC,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#1a120c';g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  cafeHall(nt);drawCafeWall(t,nt);drawCafeRug();
  R(RW/2-17,RH-8,34,7,CF_INK);R(RW/2-16,RH-7,32,5,'#b08a50');for(let x=RW/2-14;x<RW/2+15;x+=3)R(x,RH-6,1,3,'#8a6a3a');R(RW/2-16,RH-7,32,1,'#c9a466');   // a coir doormat
  drawIda(t,(t%5)<.12);drawCafeCounter(t,nt);
  const armUsed=cSeat===9||inC.some(p=>p.cs===10);
  const list=[{y:52,d:()=>drawWindowBar(t)},...[0,1,2].filter(i=>!(cSeat===i||inC.some(p=>p.cs===i+1))).map(i=>({y:CF_SEATS[i][1]-.5,d:()=>drawBarStool(CF_SEATS[i][0],CF_SEATS[i][1],false)})),{y:CF_WTABLE[1],d:()=>{drawCafeTable(CF_WTABLE[0],CF_WTABLE[1]);cfSteamAt(CF_WTABLE[0]-3,CF_WTABLE[1]-14,t,1);}},
    {y:CF_LONG.y-9,d:drawLongBench},{y:CF_LONG.y+13,d:()=>drawLongTable(t)},...CF_STOOLS.map(([x,y])=>({y,d:()=>drawBarStool(x,y-4,false)})),
    {y:184,d:()=>drawCafeShelf(14,184)},{y:CF_ARM[1]-1,d:()=>drawArmchair(CF_ARM[0],CF_ARM[1],false)},...(armUsed?[]:[{y:CF_ARM[1]-.5,d:()=>drawArmchair(CF_ARM[0],CF_ARM[1],true)}]),
    {y:194,d:()=>drawCafeLamp(66,194,nt)},{y:206,d:()=>drawSideTable(57,206,t)},{y:CF_CAT[1],d:()=>drawCatBed(CF_CAT[0],CF_CAT[1],t)},
    {y:CF_REC.y,d:()=>drawRecord(t)},{y:145,d:drawRecCrate},
    {y:CF_LOVE[1],d:()=>drawCafeChairs(CF_LOVE[0],CF_LOVE[1])},{y:CF_LOVE[1]+1.5,d:()=>drawLoveTable(CF_LOVE[0],CF_LOVE[1],t,nt)},
    ...cafeSideTables().map(x=>({y:168,d:()=>drawSideTable2(x,t)}))];
  const sitter=(i,look,bl)=>({y:CF_SEATS[i][1],d:()=>{const [x,y,k]=CF_SEATS[i];
    // the sitter is cut off at the seat's lower edge, so only the seat's own front shows below it (Vera)
    g.save();g.beginPath();g.rect(x-24,y-48,48,39);g.rect(x-4,y-48,9,43);g.clip();   // above the seat everything, beside it nothing (a hand would peek out)
    drawAvatar(g,x,y,look,{sit:true,ride:true,shadow:false,t,blink:bl});g.restore();
    if(k==='chair')drawSeatFront(x,y-1);else if(k==='bench')drawBarStool(x,y,true);else if(k==='arm')drawArmchair(x,y,true);}});
  if(cSeat!==null)list.push(sitter(cSeat,me().look,blink));
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
    list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
  inC.forEach(p=>{const bl=((t+p.x)%4)<.12;if(p.cs&&p.cs-1!==cSeat){list.push(sitter(p.cs-1,p.look,bl));return;}if(p.cs)return;
    list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  cafeLight(t,nt);
  // the floor ends at the front like a diorama: a thick wooden edge, and below it the dark (no wide empty floor any more)
  {const B=H-RY,L=-RX,Rt=W-RX,fy=RH+3;if(B>fy){R(L,fy,Rt-L,B-fy,'#21160f');
    const wb=((fy-CF_WALLTOP)>>1)+2,x0=Math.max(L,-wb),x1=Math.min(Rt,RW+wb);R(x0,fy,x1-x0,3,'#5a3a28');R(x0,fy,x1-x0,1,'#7a5238');R(x0,fy+3,x1-x0,1,CF_INK);}}
  if(houseHover&&houseHover.hl&&CF_OBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
  g.restore();
}

/* ---------- talking to Ida: a visit, not a chat window (Sisi, 6 Dec 2026) ----------
   Warm paper in a thin wood frame with her portrait taped to it. Her words come as speech, letter by letter, and her face
   changes with her mood. While she thinks she does little things (tea, the counter, her fern). Her notes about you live
   in "Ida's little notebook"; her story is in a little green book (tap it or her photo), and from there "A note on conversations"
   says plainly that she is an AI and what goes to Anthropic (Sisi: the story first, the honest note one tap deeper).
   The chat bar of the room hides while you talk to her. */
// her portrait: 24 x 24 pixels, head and shoulders in front of the café wall (Bob)
const IDA_PAL={k:'#2a2430',h:'#b9b4c4',H:'#938ea6',l:'#dcd8e4',s:'#eab892',S:'#cf9670',g:'#6f8f4a',G:'#56703a',a:'#f4ead8',A:'#d9c9ad',w:'#efe0c2',v:'#e6d4b2',b:'#ee9a86',m:'#a8433f'};
const IDA_BASE=[
'wvwwwwwwwwwwwwwwwwwwwwvw',
'wvwwwwwwwkkkkkkwwwwwwwvw',
'wvwwwwwwkhllhhhkwwwwwwvw',
'wvwwwwwwklhhhhHkwwwwwwvw',
'wvwwwwwwkhhhhHHkwwwwwwvw',
'wvwwwwkkkgGggGgkkkwwwwvw',
'wvwwwkhhhhhhhhhhhhkwwwvw',
'wvwwkhllhhhhhhhhhHhkwwvw',
'wvwkhllhhhhhhhhhhhHhkwvw',
'wvwkhlhhhhhhhhhhhhhHkwvw',
'wvkhhhhhhhhhhhhhhhhHHkvw',
'wvkhhhhhsssssssshhhhHkvw',
'wvkhhsssssssssssssshHkvw',
'wvkhhsssssssssssssshHkvw',
'wvkhsssssssssssssssSHkvw',
'wvkhsssssssssssssssSHkvw',
'wvwksssssssssssssssSkwvw',
'wvwksssssssssssssssSkwvw',
'wvwwksssssssssssssSkwwvw',
'wvwwwkksssssssssSkkwwwvw',
'wvwwwwwkkksssSkkkwwwwwvw',
'wvwwkkkkkkSSSSkkkkkkwwvw',
'wvwkggggggaaaaggggggkwvw',
'wvkgggggggaaaaggggGggkvw'];
// what changes with her mood: eyes, brows, cheeks, mouth (talking opens it)
function idaFace(mood,talk,blink){const P=[],p=(x,y,c)=>P.push([x,y+1,c]);
  const brows=dy=>{p(7,11+dy,'H');p(8,11+dy,'H');p(15,11+dy,'H');p(16,11+dy,'H');};
  const open=()=>{p(8,13,'k');p(8,14,'k');p(15,13,'k');p(15,14,'k');};
  const shut=()=>{p(7,14,'k');p(8,13,'k');p(9,14,'k');p(14,14,'k');p(15,13,'k');p(16,14,'k');};   // smiling eyes
  const line=()=>{p(7,14,'k');p(8,14,'k');p(15,14,'k');p(16,14,'k');};
  const cheeks=()=>{p(6,15,'b');p(7,15,'b');p(16,15,'b');p(17,15,'b');};
  if(mood==='happy'||mood==='laugh'){brows(-1);shut();cheeks();}
  else if(mood==='think'){p(7,11,'H');p(8,10,'H');p(15,11,'H');p(16,11,'H');if(blink)line();else{p(9,13,'k');p(9,14,'k');p(16,13,'k');p(16,14,'k');}}
  else if(mood==='cool'){brows(0);p(8,14,'k');p(15,14,'k');p(7,13,'S');p(8,13,'S');p(15,13,'S');p(16,13,'S');}
  else{brows(0);if(blink)line();else open();if(mood==='warm')cheeks();}
  p(12,15,'S');   // her nose, lit from the left
  if(talk||mood==='laugh'){p(10,16,'k');p(11,16,'k');p(12,16,'k');p(13,16,'k');p(10,17,'k');p(11,17,'m');p(12,17,'m');p(13,17,'k');p(11,18,'k');p(12,18,'k');}
  else if(mood==='think'){p(12,17,'k');p(13,17,'k');}
  else if(mood==='cool'){p(10,17,'k');p(11,17,'k');p(12,17,'k');p(13,17,'k');}
  else{p(9,16,'k');p(10,17,'k');p(11,17,'k');p(12,17,'k');p(13,17,'k');p(14,16,'k');}
  return P;}
function idaPortrait(x,mood,talk,blink){
  for(let r=0;r<24;r++)for(let c=0;c<24;c++){x.fillStyle=IDA_PAL[IDA_BASE[r][c]];x.fillRect(c,r,1,1);}
  idaFace(mood,talk,blink).forEach(([a,b,c])=>{x.fillStyle=IDA_PAL[c];x.fillRect(a,b,1,1);});}
// small hand-drawn pictures for the panel. Every one is shown at the portrait's resolution: 3 screen pixels per art
// pixel, so nothing looks finer or coarser than Ida's face (Sisi: one pixel size for all, no emojis, no stock icons).
const IDA_PX=3;
function pxArt(rows,pal,cut){const w=rows[0].length,h=rows.length,o=cut?1:0,c=document.createElement('canvas');c.width=w+(cut?3:0);c.height=h+(cut?3:0);const x=c.getContext('2d');
  const on=(i,y)=>y>=0&&y<h&&i>=0&&i<w&&!!pal[rows[y][i]];
  if(cut){   // a die-cut sticker: a white edge one pixel wide and a soft shadow below right
    const edge=(i,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(on(i+dx,y+dy))return true;return false;};
    for(const [col,d] of [['#d9c4a0',1],['#fffdf7',0]])for(let y=-1;y<=h;y++)for(let i=-1;i<=w;i++)if(edge(i,y)){x.fillStyle=col;x.fillRect(i+1+d,y+1+d,1,1);}}
  rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i+o,y+o,1,1);}}));
  c.style.width=c.width*IDA_PX+'px';c.style.height=c.height*IDA_PX+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
const IDA_ART={
  // her notebook (your notes) and her storybook (her story), the arrow, the close cross, a heart
  book:[['k.k.k.k.k.','kkkkkkkkk.','kpppppppk.','kpqqqqqpk.','kpppppppk.','kpqqqqppk.','kpppppppk.','kpqqqqqpk.','kpppppppk.','kkkkkkkkk.'],{k:'#2a2430',p:'#fffdf7',q:'#9fb8d8'}],
  story:[['.kkkkkkkk.','kGkgggggkk','kGkgggggkp','kGkgYYYgkp','kGkgggggkp','kGkgggggkp','kGkgggggkp','kGkgggggkp','kkkkkkrkkp','..kppprpkk'],{k:'#2a2430',g:'#6f8f4a',G:'#4f6a36',Y:'#f2d16b',p:'#fffdf7',r:'#e05a5a'}],
  go:[['...p...','...pp..','pppppp.','ppppppp','pppppp.','...pp..','...p...'],{p:'#fffdf7'}],
  x:[['k...k','.k.k.','..k..','.k.k.','k...k'],{k:'#2a2430'}],
  heart:[['.k.k.','krkrk','krrrk','.krk.','..k..'],{k:'#2a2430',r:'#e8506c'}],
  // the scrapbook in her story: things that are her
  bun:[['....kkkkk.....','..kkwllwlkk...','.kllllllwllk..','kYlllYlllYllk.','kyYllyYllyYlk.','kyyYyyyYyyyYk.','kAAAAAAAAAAAk.','.kkkkkkkkkkk..'],{k:'#2a2430',l:'#f0c890',y:'#dfa868',Y:'#a8744a',w:'#fffdf7',A:'#e5d2ae'}],
  fern:[['......g......','.....gGg.....','..g...G...g..','.gGg.gGg.gGg.','gG..g.G.g..Gg','G..gGgGgGg..G','..gG..G..Gg..','.gG...G...Gg.','.G....G....G.','....kkkkk....','....koooOk...','.....kooOk...','.....kkkk....'],{G:'#3f8a40',g:'#8fd17c',k:'#2a2430',o:'#c96f4a',O:'#a0553a'}],
  cup:[['...s..s.....','...s..s.....','.kkkkkkkk...','.kqqqqqqkkk.','.kppppppk.k.','.kppppppkkk.','..kppppk....','kkkkkkkkkk..','.kAAAAAAk...','..kkkkkk....'],{s:'#b9c8d6',k:'#2a2430',q:'#8fd9a8',p:'#fffdf7',A:'#e5d2ae'}],
  flower:[['...kkk.....','..kpppk....','.kkpPpkkk..','kppkcckppk.','kpPcyycPpk.','kppkcckppk.','.kkpPpkkk..','..kpppk....','...kgk.....','..kgkkkk...','.kgkLLLk...','.kgkkkk....'],{k:'#4a3a40',p:'#e8a0b0',P:'#c97a8c',c:'#d9a84a',y:'#f2d16b',g:'#6f8f4a',L:'#8fb86a'}],
  wave:[['......k.....','......kk....','......kwk...','......kwwk..','......kwwwk.','......kkkkk.','kkkkkkkkkkkk','.kRRRRRRRRk.','..kkkkkkkk..','bbbbbbbbbbbb'],{k:'#2a2430',w:'#fffdf7',R:'#c96f6f',b:'#7cb0e7'}],
  bee:[['....kkk.kkk..','...kwwwkwwwk.','....kkkkkkk..','..kkkyykyykk.','.kHekyykyykyk','.kHHkyykyykkk','..kkkyykyykk.','....kkkkkk...'],{k:'#2a2430',w:'#dcefff',y:'#f2d16b',H:'#4a3a40',e:'#fffdf7'}],
};
const idaArt=(k,cut)=>pxArt(IDA_ART[k][0],IDA_ART[k][1],cut);
const idaP=document.createElement('div');idaP.className='idap';idaP.id='idaP';idaP.hidden=true;idaP.setAttribute('role','dialog');idaP.setAttribute('aria-label','Talking to Ida');
idaP.innerHTML='<div class="idain"><div class="idaph" id="idaPh" title="Ida\'s story"><canvas id="idaFace" width="24" height="24" aria-hidden="true"></canvas></div>'+
  '<div class="idah"><div class="idanm"><b>Ida</b><span class="idafr" id="idaFr" hidden></span></div>'+
  '<div class="idatools"><button class="idab" id="idaBook" type="button" aria-label="Ida\'s little notebook" title="Ida\'s little notebook"></button>'+
  '<button class="idab" id="idaInfo" type="button" aria-label="Ida\'s story" title="Ida\'s story"></button>'+
  '<button class="idab idax" id="idaX" type="button" aria-label="Close"></button></div></div>'+
  '<div class="idav" id="idaTalk"><div class="idalog" id="idaLog" aria-live="polite"></div>'+
  '<form class="idaf" id="idaF"><input id="idaIn" maxlength="200" autocomplete="off" autocapitalize="sentences" enterkeyhint="send" placeholder="Tell Ida something…" aria-label="Tell Ida something"><button class="idago" id="idaGo" type="submit" aria-label="Say it"></button></form></div>'+
  '<div class="idav" id="idaNote" hidden><h3>Ida\'s little notebook</h3><div class="idanb" id="idaNotes"></div><p class="idasm">Only you can read this.</p>'+
  '<div class="idarow"><button class="blink" id="idaFor" type="button">Ask her to forget me</button><button class="blink" id="idaBack1" type="button">Back to Ida</button></div></div>'+
  '<div class="idav idaabout" id="idaAbout" hidden><div class="idapress" id="idaPress"></div><h3>Ida\'s story</h3><div class="idascr" id="idaScr"></div>'+
  '<p class="idavis" id="idaVis" hidden></p>'+
  '<div class="idarow"><button class="blink" id="idaHow" type="button">A note on conversations</button><button class="blink" id="idaBack2" type="button">Back to Ida</button></div></div>'+
  '<div class="idav idaabout" id="idaHowV" hidden><h3>A note on conversations</h3><ul class="idahow">'+
  '<li>Her words are written live by an AI (Claude, by Anthropic).</li>'+
  '<li>To answer, she gets your message, this visit\'s talk and a few things from your garden, like your name, coins and plant names.</li>'+
  '<li>Her notes about you are yours alone. Tear them out any time in her notebook.</li>'+
  '<li>She knows nothing about other players.</li></ul>'+
  '<div class="idarow"><span></span><button class="blink" id="idaBack3" type="button">Back to her story</button></div></div></div>';
document.body.appendChild(idaP);
// the scrapbook: little stickers of the things that are her, set a bit off the line like a real page (no tilting: hard pixels)
[['wave','Grew up by the sea. Her aunt taught her to bake.','l'],['bun','Cardamom beats cinnamon. Any day.','r'],['cup','Always a pot of mint tea going.','l'],
 ['fern','Talks to Herbert, the stubborn fern on the windowsill.','r'],['bee',"Won't talk about the bees.",'l']].forEach(([k,t,side])=>{
  // three columns: a sticker on the left or the right, the words always on the same left edge in the middle
  const row=document.createElement('div');row.className='isc';const a=document.createElement('span'),b=document.createElement('span');a.className=b.className='iss';
  (side==='l'?a:b).appendChild(idaArt(k,true));const p=document.createElement('p');p.textContent=t;row.append(a,p,b);idaP.querySelector('#idaScr').appendChild(row);});
idaP.querySelector('#idaPress').appendChild(idaArt('flower',true));
const idaLogEl=idaP.querySelector('#idaLog'),idaIn=idaP.querySelector('#idaIn'),idaFor=idaP.querySelector('#idaFor'),idaFr=idaP.querySelector('#idaFr');
idaP.querySelector('#idaBook').appendChild(idaArt('book'));idaP.querySelector('#idaInfo').appendChild(idaArt('story'));idaP.querySelector('#idaGo').appendChild(idaArt('go'));idaP.querySelector('#idaX').appendChild(idaArt('x'));
const idaFaceCv=pxCanvas(idaP.querySelector('#idaFace'),{live:true});
let idaLog=[],idaBusy=false,idaHello=false,idaForArm=0,idaMem=null,idaMood='warm',idaType=null,idaWait=null,idaLastAct=-1;
// what she does while she thinks, and her own words when something goes wrong
const IDA_ACTS=['Ida pours herself a cup of tea…','Ida wipes the same spot on the counter…','Ida hums a little tune…','Ida glances at the fern on the windowsill…','Ida dusts some flour off her apron…','Ida takes a sip of mint tea…'];
const IDA_LOST="Oh dear, I lost my train of thought. What were you saying?";
const IDA_BUSY="She's busy with a big order right now. Come back a little later.";
const IDA_TIRED="That's enough chatter for one day, dear. Come back tomorrow?";
const IDA_SIGNIN='Sign in, and Ida will remember you next time.';
function idaGreet(){const v=idaMem?(idaMem.visits|0):-1;
  return v===0?"A new face! Welcome to my little café.":v>0?["There you are! I was wondering when you'd stop by.","Oh, you're back! Come, sit for a while."][v%2]:"Oh, hello there! Come in, come in.";}
function idaReset(){idaLog=[];idaHello=false;idaBusy=false;cfEmote=null;idaType=null;idaWait=null;idaMood='warm';idaLogEl.textContent='';idaView('talk');}
// one line in the talk: hers (letter by letter), yours, or a small line about what happens
function idaLine(who,text,local){
  if(who!=='act'&&!local)idaLog.push({who,t:text});
  const p=document.createElement('p');p.className='il '+who;
  if(who==='ida'){const a=document.createElement('span'),b=document.createElement('span');b.className='hid';b.textContent=text;p.append(a,b);
    if(idaType)idaTypeEnd();idaType={a,b,full:text,n:0,t0:performance.now()};requestAnimationFrame(idaTypeStep);}
  else p.textContent=text;   // everything only ever as text
  idaLogEl.appendChild(p);while(idaLogEl.children.length>40)idaLogEl.firstChild.remove();
  idaLogEl.scrollTop=idaLogEl.scrollHeight;return p;
}
// letter by letter, about 40 a second; the whole line is in the page from the start (the rest invisible), so nothing jumps
function idaTypeStep(now){const T=idaType;if(!T)return;
  const n=Math.min(T.full.length,Math.floor((now-T.t0)/25));
  if(n!==T.n){T.n=n;T.a.textContent=T.full.slice(0,n);T.b.textContent=T.full.slice(n);}
  if(n>=T.full.length){idaType=null;return;}requestAnimationFrame(idaTypeStep);}
function idaTypeEnd(){const T=idaType;if(!T)return;T.a.textContent=T.full;T.b.textContent='';idaType=null;}
idaLogEl.addEventListener('pointerdown',idaTypeEnd);
function idaActLine(list){let i;do{i=Math.floor(Math.random()*list.length);}while(list.length>1&&i===idaLastAct);idaLastAct=i;return idaLine('act',list[i]);}
// her face: talks while her words appear, blinks now and then
setInterval(()=>{if(idaP.hidden)return;const t=performance.now()/1000;
  try{idaPortrait(idaFaceCv.getContext('2d'),idaBusy?'think':idaMood,!!idaType&&Math.floor(t*7)%2===0,(t%4.3)<.15);}catch(e){}},70);
// a little heart for regulars: it grows with your visits and how she feels about you
function idaFriend(){const m=idaMem||{},v=m.visits|0,r=m.regard|0;
  const t=r>=3&&v>=6?'Dear friend':r>=2&&v>=3?'Good friends':r>=0&&v>=3?'Regular':'';
  idaFr.textContent='';idaFr.hidden=!t;if(t){idaFr.appendChild(idaArt('heart'));idaFr.appendChild(document.createTextNode(t));}}
// a few facts from your own game, so she can talk about it: never anything about other players
function idaFacts(){const f={};
  try{f.name=String(me().name||'').slice(0,30);}catch(e){}
  try{f.coins=wallet().n;}catch(e){}
  try{const b=myFish();f.fish=FISH.reduce((a,x)=>a+(b.c[x.id]||0),0);}catch(e){}
  try{const b=wdBag();f.berries=b.b;f.boar=b.m.boar;f.rabbit=b.m.rabbit;}catch(e){}
  try{f.friends=myFr().length;}catch(e){}
  try{const h=hourNow();f.time=h<5?'night':h<11?'morning':h<14?'midday':h<18?'afternoon':h<22?'evening':'night';}catch(e){}
  try{f.weather=wxKind(WX.c)||'';}catch(e){}
  try{f.projects=(me().projects||[]).filter(p=>p&&p.name).slice(0,4).map(p=>({name:p.name,days:p.last?Math.floor((Date.now()-p.last)/864e5):99}));}catch(e){}
  return f;}
async function idaSend(line,hello){
  if(idaBusy)return;line=String(line||'').replace(/\s+/g,' ').trim().slice(0,200);if(!line&&!hello)return;
  idaTypeEnd();const hist=idaLog.slice(-8);if(line)idaLine('you',line);
  idaBusy=true;idaP.classList.add('busy');idaWait=hello?idaLine('act','Ida looks up from the counter…'):idaActLine(IDA_ACTS);
  let r;try{r=await window.__npc.talk({line,hello:!!hello,hist,facts:idaFacts()});}catch(e){r={error:'net'};}
  idaBusy=false;idaP.classList.remove('busy');if(idaWait){idaWait.remove();idaWait=null;}
  if(r&&Array.isArray(r.agents))r={error:'off'};   // the server function hasn't been updated yet
  if(r&&typeof r.reply==='string'&&r.reply){
    idaMood=['happy','warm','neutral','cool','laugh','think'].includes(r.mood)?r.mood:'warm';
    idaLine('ida',r.reply.slice(0,260));cfEmote={m:r.mood,t:0};try{Sfx.bub(.35);}catch(e){}
    if(idaMem){if(hello)idaMem.visits=(idaMem.visits|0)+1;if(typeof r.regard==='number')idaMem.regard=r.regard;idaFriend();}
    return;}
  const e=r&&r.error;idaMood='warm';
  // no error messages: she greets you anyway, and says in her own words what's up
  if(hello)idaLine('ida',idaGreet(),true);
  if(e==='off')idaLine('act',IDA_BUSY);
  else if(e==='limit')idaLine('ida',IDA_TIRED,true);
  else if(e==='auth')idaLine('act',IDA_SIGNIN);
  else if(!hello)idaLine('ida',IDA_LOST,true);
}
// the three views of the panel: talking, her notebook, about her
function idaView(k){idaP.querySelector('#idaTalk').hidden=k!=='talk';idaP.querySelector('#idaNote').hidden=k!=='note';idaP.querySelector('#idaAbout').hidden=k!=='about';idaP.querySelector('#idaHowV').hidden=k!=='how';
  idaP.dataset.view=k;if(k==='talk')idaLogEl.scrollTop=idaLogEl.scrollHeight;}
async function idaNotebook(){idaView('note');const box=idaP.querySelector('#idaNotes');box.textContent='…';
  const m=window.__npc?await window.__npc.memory():null;if(m)idaMem=m;
  box.textContent=m&&m.notes?String(m.notes).slice(0,700):'Nothing here yet. Ida jots down little things as you chat.';}
async function openIda(pre){
  if(!(scene==='house'&&hroom===5))return;
  idaP.hidden=false;document.body.classList.add('idaon');setPrompt(null);idaFit();
  if(pre&&!idaIn.value)idaIn.value=pre;
  if(!myId||!window.__npc){if(!idaLogEl.children.length)idaLine('act',IDA_SIGNIN);return;}
  if(!matchMedia('(pointer:coarse)').matches)setTimeout(()=>idaIn.focus(),30);
  if(!idaHello){idaHello=true;
    // what she remembers decides her greeting if the AI can't be reached, and the little heart
    try{idaMem=await Promise.race([window.__npc.memory(),new Promise(r=>setTimeout(()=>r(null),1500))])||idaMem||{visits:0,regard:0};}catch(e){idaMem=idaMem||{visits:0,regard:0};}
    idaFriend();idaSend('',true);}   // she greets you, and remembers you if you've been here before
}
function idaFit(){
  if(innerWidth<700||!(scene==='house'&&hroom===5)){idaP.style.width='';return;}
  const want=Math.min(480,innerWidth-20),cx=(RX+RW/2)*S,FUR=[[26,80],[138,192]];   // the lower tables with their chairs, in game pixels
  const edge=w=>(cx-w/2)/S-RX,bad=w=>{const L=edge(w),Rr=RW-L;return FUR.some(([a,b])=>(L>a-3&&L<b+3)||(Rr>a-3&&Rr<b+3));};
  let best=want;if(bad(want)){for(let d=4;d<240;d+=2){if(want+d<=Math.min(600,innerWidth-20)&&!bad(want+d)){best=want+d;break;}if(want-d>=340&&!bad(want-d)){best=want-d;break;}}}
  idaP.style.width=Math.round(best)+'px';}
addEventListener('resize',()=>{if(!idaP.hidden)idaFit();});
function closeIda(){idaP.hidden=true;document.body.classList.remove('idaon');idaTypeEnd();if(document.activeElement===idaIn)idaIn.blur();idaView('talk');}
idaP.querySelector('#idaX').onclick=closeIda;
idaP.querySelector('#idaF').onsubmit=e=>{e.preventDefault();const v=idaIn.value;idaIn.value='';idaSend(v,false);};
idaIn.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeIda();}});
idaP.addEventListener('keydown',e=>{if(e.key==='Escape'&&idaP.dataset.view!=='talk'){e.preventDefault();idaView('talk');}});
idaP.querySelector('#idaBook').onclick=()=>{idaP.dataset.view==='note'?idaView('talk'):idaNotebook();};
function idaStory(){const v=idaMem?(idaMem.visits|0):0,el=idaP.querySelector('#idaVis');
  el.hidden=v<1;   // no counting: a line that grows with your visits (Sisi: "You've stopped by once" felt like a system)
  el.textContent=v<=1?'Your story with Ida has just begun.':v<5?'A familiar face, almost.':'You first met over a cup of coffee.';idaView('about');}
idaP.querySelector('#idaInfo').onclick=()=>{idaP.dataset.view==='about'?idaView('talk'):idaStory();};
idaP.querySelector('#idaPh').onclick=()=>{idaP.dataset.view==='about'?idaView('talk'):idaStory();};   // tap her photo for her story
idaP.querySelector('#idaHow').onclick=()=>idaView('how');idaP.querySelector('#idaBack3').onclick=()=>idaView('about');
idaP.querySelector('#idaBack1').onclick=()=>idaView('talk');idaP.querySelector('#idaBack2').onclick=()=>idaView('talk');
idaFor.onclick=async()=>{if(!window.__npc)return;
  if(Date.now()-idaForArm>4000){idaForArm=Date.now();idaFor.textContent='Sure? Tap again';setTimeout(()=>{idaFor.textContent='Ask her to forget me';},4000);return;}
  idaForArm=0;idaFor.textContent='Ask her to forget me';const ok=await window.__npc.forget();
  const box=idaP.querySelector('#idaNotes');
  if(ok){box.textContent='Ida tears out your page. Next time she meets you, it is like the first time.';idaMem={visits:0,regard:0};idaFriend();idaHello=false;}
  else box.textContent=IDA_LOST;};
/* ---- Ida's menu (Sisi, 6 Dec 2026): a chalkboard card with her eight things, each with its own little picture (Bob);
   tap one and you ask Ida for it. ---- */
const CF_MENU_PAL={k:'#2a2430',w:'#fffdf7',W:'#e5d2ae',f:'#f3e2c2',h:'#8a5a36',c:'#4a2e20',C:'#a8744a',v:'#9cb88a',g:'#5f9a44',G:'#a8d08d',
  a:'#5a2a5e',A:'#8e3f8e',y:'#ffe27a',n:'#9a6438',N:'#6b4430',Y:'#c98a4a',T:'#c8a27a',r:'#e8506c',O:'#d98a5a',b:'#d8a066',B:'#f0c890',d:'#4a2e20',S:'#d9c4a3',s:'#c9d3dd'};
const CF_MENU=[
  {k:'cappuccino',n:'Cappuccino',g:0,art:['...s..s.....','.kkkkkkkkk..','.kffhfhffk..','.kfffhfffkkk','.kwwwwwwwk.k','.kwwwwwwWkkk','..kwwwwWk...','kkkkkkkkkkk.','.kSSSSSSSk..','..kkkkkkk...']},
  {k:'flat white',n:'Flat white',g:0,art:['..s..s....','.kkkkkkk..','.kfffffk..','.kTTwTTkkk','.kwwwwwk.k','.kwwwwWkkk','..kwwwk...','kkkkkkkkk.','.kSSSSSk..','..kkkkk...']},
  {k:'matcha latte',n:'Matcha latte',g:0,art:['.kkkkkk.','.kwfffk.','.kwGGGk.','.kwGGGk.','.kwgggk.','.kwgggk.','.kwgggk.','.kwgggk.','..kkkk..']},
  {k:'americano',n:'Americano',g:0,art:['..s..s....','.kkkkkkk..','.kcccCck..','.kwwwwwkkk','.kwwwwwk.k','.kwwwwwk.k','.kwwwwwkkk','.kwwwwWk..','..kkkkk...']},
  {k:'espresso',n:'Espresso',g:0,art:['..s.s....','.........','..kkkkk..','..kCcCk..','..kwwwkkk','..kwwWk.k','...kwkkkk','kkkkkkkk.','.kSSSSk..','..kkkk...']},
  {k:'acai bowl',n:'Acai bowl',g:1,art:['...kkkkkk...','.kkyyAArrkk.','kAAyyAArrAAk','kAaAAAAaAAak','kkkkkkkkkkkk','.kOOOOOOOOk.','..kOOOOOOk..','...kkkkkk...']},
  {k:'pain au chocolat',n:'Pain au chocolat',g:1,art:['.kkkkkkkkkk.','kdBBBBBBBBdk','kdbBbbBbbbdk','kdbbbbbbbbdk','.kkkkkkkkkk.']},
  {k:'banana bread',n:'Banana bread',g:1,art:['..kkkkkkkk..','.kNNNNNNNNk.','kNNYYYYYYNNk','knnnnnnnnnnk','knnnnnnnnnnk','.kkkkkkkkkk.']},
];
const cfmM=document.createElement('div');cfmM.className='modal';cfmM.id='cfmM';
cfmM.innerHTML='<div class="panel cfmp" role="dialog" aria-label="Ida\'s menu"><h2 class="cfmh">Café Ida</h2>'+
  '<h3 class="cfmt">Drinks</h3><div class="cfml" id="cfmD"></div><h3 class="cfmt eat">To eat</h3><div class="cfml" id="cfmE"></div>'+
  '<p class="cfmn sm">Tap one to ask Ida for it.</p></div>';
document.body.appendChild(cfmM);
CF_MENU.forEach(it=>{const b=document.createElement('button');b.type='button';b.className='cfmi';b.dataset.k=it.k;
  const pic=document.createElement('span');pic.className='cfmp2';pic.appendChild(pxArt(it.art,CF_MENU_PAL,true));
  b.append(pic,pgEl('span','',it.n));b.onclick=()=>{closeCafeMenu();openIda((/^[aeiou]/i.test(it.n)?'An ':'A ')+it.k+', please.');};
  cfmM.querySelector(it.g?'#cfmE':'#cfmD').appendChild(b);});
function openCafeMenu(){cfmM.classList.add('show');}
function closeCafeMenu(){cfmM.classList.remove('show');}
addEventListener('keydown',e=>{if(e.key==='Escape'&&cfmM.classList.contains('show'))closeCafeMenu();});
/* ---------- the café's record player (Sisi, 6 Dec 2026: "an interactive record player"): tap it, pick a record, and the
   café plays that tune for you (café jazz unless you choose another). The choice stays on this device. ---------- */
const CF_RECS=[['cafe','Café jazz','#c98a4a'],['kitchen','Breakfast','#f2c94c'],['tree','Treehouse','#58a84a'],['home','Cottage','#e8a060'],['sea','Seaside','#4fb3e8'],['forest','Forest','#3d7a34']];
let cfRec='cafe';try{const v=localStorage.getItem('garden-cafe-record');if(CF_RECS.some(r=>r[0]===v))cfRec=v;}catch(e){}
const cfrM=document.createElement('div');cfrM.className='modal';cfrM.id='cfrM';
cfrM.innerHTML='<div class="panel ipanel"><div class="askt">Put on a record</div><div class="ipick recs" id="cfrPick"></div><button class="gclose" id="cfrX" type="button">Close</button></div>';
document.body.appendChild(cfrM);
function openCafeRecords(){const box=cfrM.querySelector('#cfrPick');box.textContent='';
  CF_RECS.forEach(([k,n,c])=>{const b=document.createElement('button');b.type='button';b.dataset.k=k;b.setAttribute('aria-label',n);if(k===cfRec)b.className='on';
    b.append(recSleeve(k,c),pgEl('span','',n));
    b.onclick=()=>{cfRec=k;try{localStorage.setItem('garden-cafe-record',k);}catch(e){}if(!musicWanted)bMusic.click();try{Sfx.click();}catch(e){}cfrM.classList.remove('show');};box.appendChild(b);});
  cfrM.classList.add('show');}
cfrM.querySelector('#cfrX').onclick=()=>cfrM.classList.remove('show');
cfrM.addEventListener('click',e=>{if(e.target===cfrM)cfrM.classList.remove('show');});
window.__cafeSeats=()=>CF_SEATS.map(q=>[q[0],q[1]]);
window.__cafe=()=>({room:scene==='house'&&hroom===5,seat:cSeat,x:Math.round(av.x),y:Math.round(av.y),open:!idaP.hidden,busy:idaBusy,log:idaLog.slice(),near:houseNear&&houseNear.k||null,view:idaP.dataset.view||'talk',mood:idaMood});
window.__cafeSpot=k=>{const o=CF_OBJ.find(q=>q.k===k);if(!o)return null;const b=o.box;return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
// leaving the café any way (the door, the map, another place): the panel closes and the visit's talk starts fresh
let cfWas=false;setInterval(()=>{const on=scene==='house'&&hroom===5;if(cfWas&&!on){closeIda();idaReset();}cfWas=on;},300);
// on a phone the keyboard covers the bottom of the screen: the panel moves up above it
if(window.visualViewport){const vv=window.visualViewport,fit=()=>{const kb=Math.max(0,innerHeight-vv.height-vv.offsetTop);idaP.style.bottom=kb>60?(kb+8)+'px':'';};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}
