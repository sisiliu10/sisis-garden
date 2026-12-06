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
  {k:'menu',x:184,y:108,label:'The menu',sub:'Coffee, matcha, acai bowl, banana bread',act:()=>openCafeMenu(),box:[160,6,206,36]},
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
  // the floor: walnut planks, each a touch lighter or darker, a light top edge and dark joints (Sisi: warmer, cosier)
  R(L,WALL,Rt-L,B-WALL,sh('#7a5038'));
  // long boards (Vera: short ones read as bricks), their ends staggered unevenly, the end joints softer than the long seams
  for(let row=0,y=WALL;y<B;y+=10,row++){R(L,y,Rt-L,1,sh('#8a5d42'));R(L,y+9,Rt-L,1,sh('#5a3826'));
    const off=(row*67+(row%3)*29)%160;
    for(let x=Math.floor(L/160)*160-160+off;x<Rt;x+=160){const v=Math.abs(x*7+row*13)%4;
      if(v===1)R(x+1,y+1,159,8,sh('#82573e'));else if(v===2)R(x+1,y+1,159,8,sh('#714a33'));
      R(x,y+1,1,8,sh('#664230'));if(v===3)R(x+52,y+4,5,1,sh('#6c4630'));}}   // here and there a knot
  // the wall: warm cream, a dark green wooden wainscot and, high up, the wooden ceiling
  R(L,T,Rt-L,WALL-T,sh('#efdcb6'));
  R(L,WALL-16,Rt-L,16,sh('#4f6a4a'));for(let x=Math.floor(L/16)*16+8;x<Rt;x+=16){R(x,WALL-13,1,11,sh('#3f5a3c'));R(x+1,WALL-13,1,11,sh('#64805c'));}
  R(L,WALL-17,Rt-L,2,sh('#7a4a2a'));R(L,WALL-17,Rt-L,1,sh('#a06a42'));R(L,WALL-2,Rt-L,2,sh('#3f5a3c'));R(L,WALL,Rt-L,1,sh('#4a2e1e'));
  // high up the wall ends in a beam; on very tall screens (phones) a short wooden ceiling above it
  const CT=Math.max(T,-104);
  if(T<CT){R(L,T,Rt-L,CT-T,sh('#9a6a44'));for(let y=CT-8;y>T;y-=8)R(L,y,Rt-L,1,sh('#8a5a36'));for(let x=Math.floor(L/64)*64+20;x<Rt;x+=64)R(x,T,3,CT-T,sh('#7a4a2a'));}
  if(T<-8){R(L,CT,Rt-L,7,sh('#7a4a2a'));R(L,CT+6,Rt-L,1,sh('#5a3420'));R(L,CT+7,Rt-L,1,sh('#e6d2ae'));CF_LAMPX.forEach(x=>R(x,CT+7,1,CF_LAMPY-6-CT-7,sh('#2a2430')));}
  // on a tall screen the wall above the room gets her name, painted large
  if(T<-30){const bw=74,bx=RW/2-bw/2,by=-27;R(bx,by,bw,19,sh('#2a2430'));R(bx+1,by+1,bw-2,17,sh('#4f6b3d'));R(bx+1,by+1,bw-2,1,sh('#6f8f4a'));
    const F={C:['###','#..','#..','#..','#..','#..','###'],A:['.#.','#.#','#.#','###','#.#','#.#','#.#'],F:['###','#..','#..','##.','#..','#..','#..'],E:['###','#..','#..','##.','#..','#..','###'],I:['#','#','#','#','#','#','#'],D:['##.','#.#','#.#','#.#','#.#','#.#','##.']};
    [[31,-26,'a'],[168,-24,'b']].forEach(([x,y,k])=>{R(x,y,14,14,sh('#2a2430'));R(x+1,y+1,12,12,sh('#fffdf7'));if(k==='a'){R(x+3,y+3,8,8,sh('#bfe3f2'));R(x+3,y+8,8,3,sh('#7dc46c'));R(x+7,y+4,2,2,sh('#f2d16b'));}else{disc(x+7,y+7,3,sh('#e07a5a'));R(x+6,y+4,2,1,sh('#4f9a44'));R(x+5,y+9,1,1,sh('#fffdf7'));}});
    let cx=bx+8;for(const ch of 'CAFE IDA'){if(ch===' '){cx+=5;continue;}const f=F[ch];f.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')R(cx+x*2,by+3+y*2,2,2,sh('#f3e4c6'));}));cx+=f[0].length*2+2;}}
  // beside the room, one big arched window on each side (Sisi's brief: fewer, larger windows); a timber post a little
  // further out is where the café ends, and past it the corner lies in shade, so the room feels small and close
  cafeWallSpots(L,Rt).forEach(([x])=>drawSideWindow(x,nt,sh));
  [CF_END_L,CF_END_R].forEach((ex,i)=>{if(ex<L-6||ex>Rt+6)return;
    X.globalAlpha=.62;R(i?ex:L,T,i?Rt-ex:ex-L,B-T,'#1e120c');X.globalAlpha=1;   // the shaded corner
    R(ex-5,T,10,B-T,sh(CF_INK));R(ex-4,T,8,WALL+4-T,sh('#7a4a2a'));R(ex-4,T,2,WALL+4-T,sh('#a06a42'));R(ex+2,T,2,WALL+4-T,sh('#5a3420'));   // a timber post
    R(ex-4,WALL+4,8,B-WALL-4,sh('#3a2418'));});
}
const CF_END_L=-122,CF_END_R=RW+122;
// the wall outside the room: one big window each side, only where it fits whole on the screen
function cafeWallSpots(L,Rt){const out=[];
  if(-62-30>L+4)out.push([-62,-1]);
  if(RW+62+30<Rt-4)out.push([RW+62,1]);
  return out;}
// a big arched window with a deep sill, tied-back curtains that stir a little, a candle jar on the sill
function drawSideWindow(x,nt,sh){const t=performance.now()/1000,sky=nt>.5?'#26305a':nt>.2?'#d9a08f':'#bfe3f2',F=sh('#6a4428');
  R(x-24,-2,48,42,F);R(x-22,-6,44,4,F);R(x-18,-9,36,3,F);R(x-12,-11,24,2,F);   // the arched frame
  R(x-22,0,44,38,sky);R(x-20,-4,40,4,sky);R(x-16,-7,32,3,sky);R(x-10,-9,20,2,sky);
  if(nt>.5)[[-14,4],[-4,1],[9,6],[15,-2]].forEach(([dx,dy])=>R(x+dx,dy,1,1,'#fffdf7'));
  else{R(x-14,6,10,2,'#ffffff');R(x-12,5,6,1,'#ffffff');}
  R(x-22,24,44,14,sh(nt>.4?'#3a3a52':'#9fb8a0'));R(x-22,24,44,1,sh(nt>.4?'#4a4a66':'#b8ceb4'));   // a rooftop across the street
  if(nt>.4){R(x-14,28,3,3,'#ffd27a');R(x+8,29,3,3,'#ffd27a');}
  R(x-1,-9,2,47,F);R(x-22,16,44,2,F);   // the mullions
  X.globalAlpha=.2;for(let k=0;k<10;k++)R(x-18+k,12-k,1,2,'#ffffff');X.globalAlpha=1;
  R(x-27,38,54,4,sh('#8f5f38'));R(x-27,38,54,1,sh('#b07a4a'));R(x-27,42,54,1,sh('#5a3420'));   // the sill
  R(x+12,33,5,5,sh(CF_INK));R(x+13,34,3,4,sh('#e8b06a'));R(x+14,32-(Math.floor(t*6)%3===1?1:0),1,2,'#ffb347');   // a candle in an amber jar
  [[x-27,1],[x+27,-1]].forEach(([cx,d])=>{for(let y=-6;y<38;y++){let wd=y<20?Math.round(7-(y+6)/26*3):Math.round(4+(y-20)/4);
      if(y>20)wd+=Math.round(Math.sin(t*.8+y*.2+d)*.7);   // the hem stirs, as if the door had just opened
      const xx=d>0?cx:cx-wd;R(xx,y,wd,1,sh('#c98a6a'));R(xx,y,1,1,sh(CF_INK));R(xx+wd-1,y,1,1,sh(CF_INK));for(let k=2;k<wd-1;k+=3)R(d>0?xx+k:xx+wd-1-k,y,1,1,sh('#a86a50'));
      if(y===37)R(xx,y,wd,1,sh(CF_INK));}
    R(d>0?cx:cx-5,19,5,2,sh('#e8b84a'));});
  R(x-30,-12,60,2,sh('#5a3420'));}
// under each side window a bench with cushions (scenery)
function drawSideNook(x,t){const y=96;
  R(x-30,77,60,30,'#4a2620');R(x-29,78,58,28,'#8a3e2e');R(x-26,81,52,22,'#a8543f');R(x-26,84,52,1,'#c9963a');R(x-26,99,52,1,'#c9963a');
  for(let k=x-22;k<x+22;k+=9){R(k+2,89,3,3,'#c9963a');R(k+3,88,1,5,'#c9963a');R(k+1,90,5,1,'#c9963a');R(k+3,90,1,1,'#4a2620');}
  for(let k=x-29;k<x+30;k+=2){R(k,76,1,1,'#e8d3a8');R(k,107,1,1,'#e8d3a8');}   // a terracotta rug with mustard diamonds and fringes
  X.globalAlpha=.2;ell(x,y+1,9,2,'#2a1a10');X.globalAlpha=1;
  R(x-1,y-6,3,6,CF_INK);R(x-3,y-1,7,1,CF_INK);ell(x,y-8,9,3,CF_INK);ell(x,y-9,8,2,'#a8744a');R(x-5,y-11,7,1,'#c99a6a');
  cfCup(x-4,y-9);cfCup(x+5,y-9);cfSteamAt(x-4,y-12,t,11);R(x,y-14,3,4,CF_INK);R(x+1,y-13,1,3,'#fffdf7');R(x+1,y-15-(Math.floor(t*6)%3===2?1:0),1,2,'#ffb347');}
function cafeSides(){
  const L=-RX,Rt=W-RX;
  return cafeWallSpots(L,Rt).map(([x,side])=>[x,72,'bench',side]);}
// ---------- the room's things (Bob, 6 Dec 2026, from Sisi's brief: Stardew, Ghibli and a little Paris corner café) ----------
const CF_INK='#2a2430',CF_LAMPX=[154,187],CF_LAMPY=-12;   // high over the bar, clear of the sign and the pictures (Vera)
function cfCup(x,y){R(x-2,y-3,5,4,CF_INK);R(x-1,y-2,3,2,'#fffdf7');R(x-1,y-2,3,1,'#a8744a');R(x+2,y-2,2,1,CF_INK);R(x+3,y-1,1,1,CF_INK);}
// steam from a cup: two soft wisps that rise, sway and fade
function cfSteamAt(x,y,t,s){for(let k=0;k<2;k++){const p=(t*.45+s*.37+k*.5)%1;X.globalAlpha=.5*(1-p);R(x+Math.round(Math.sin(p*5+s+k*2)),y-Math.round(p*6),1,3,'#ffffff');}X.globalAlpha=1;}   // a short curl rising from the cup
// the big window: the street across (a cream house with a slate roof, a blue-grey one with a red awning, a street lamp),
// rain running down the glass when it rains, snow, lit windows in the evening; ivy over the frame, rose curtains tied back
function drawCafeWindow(t,nt,sh,wx){
  const x0=10,y0=6,w=56,h=36,lit=nt>.4;
  R(x0,y0,w,h,nt>.5?'#26305a':nt>.2?'#d9a08f':'#bfe3f2');
  if(nt>.5)[[14,8],[26,7],[45,7],[60,9]].forEach(([x,y])=>R(x,y,1,1,'#fffdf7'));else if(nt<.2){R(46,8,8,1,'#ffffff');R(48,7,4,1,'#ffffff');}
  R(10,14,27,28,sh('#e9dcc0'));R(10,10,27,5,sh('#5a6478'));R(10,10,27,1,sh('#3e4658'));R(15,8,3,3,sh('#7a4a3a'));   // the cream house, its roof and chimney
  [[13,18],[21,18],[29,18],[13,27],[21,27],[29,27]].forEach(([x,y],i)=>{R(x,y,5,6,sh('#6a5a4a'));R(x+1,y+1,3,4,lit&&i%3!==1?'#ffd27a':sh('#9fb8c8'));R(x-1,y+6,7,1,sh('#c9b48e'));});
  R(37,12,29,30,sh('#c9d4dc'));R(37,9,29,4,sh('#4a5468'));R(37,9,29,1,sh('#3e4658'));   // the blue-grey house
  [[40,16],[48,16],[56,16],[40,24],[48,24],[56,24]].forEach(([x,y],i)=>{R(x,y,5,5,sh('#5a6478'));R(x+1,y+1,3,3,lit&&i%2===0?'#ffd27a':sh('#a8c0d0'));});
  for(let x=37;x<66;x+=3){R(x,32,2,3,sh('#d9483b'));R(x+2,32,1,3,sh('#f3e4c6'));}R(37,35,29,1,sh('#a8352a'));R(39,36,25,5,lit?'#f2c46a':sh('#e8dcc0'));   // a shop with a striped awning
  R(33,22,1,19,sh('#2a2430'));R(31,20,5,3,sh('#2a2430'));R(32,21,3,1,nt>.3?'#ffe08a':sh('#c9d4dc'));R(10,41,56,1,sh('#9a9488'));   // the street lamp, the pavement
  if(nt>.3){X.globalCompositeOperation='lighter';X.globalAlpha=nt*.18;disc(33,22,5,'#ffd27a');X.globalAlpha=1;X.globalCompositeOperation='source-over';}
  if(wx==='rain'||wx==='storm')for(let i=0;i<11;i++){const x=x0+2+(i*17)%w,yy=y0+(t*(8+(i%3)*3)+i*9)%h;X.globalAlpha=.3;R(x,Math.max(y0,yy-5),1,Math.min(5,yy-y0),'#e8f6fc');X.globalAlpha=.85;R(x,yy,1,2,'#e8f6fc');X.globalAlpha=1;}   // drops run down the glass
  if(wx==='snow')for(let i=0;i<12;i++){const x=x0+((i*13+Math.floor(t*3+i))%w),yy=y0+((t*7+i*7)%h);R(x,yy,1,1,'#ffffff');}
  X.globalAlpha=.22;for(let k=0;k<8;k++)R(x0+3+k,y0+11-k,1,2,'#ffffff');X.globalAlpha=1;   // a glint on the glass
  const F=sh('#6a4428');R(8,4,60,2,F);R(8,42,60,2,F);R(8,4,2,40,F);R(66,4,2,40,F);R(37,6,2,36,F);R(10,22,56,1,F);   // the frame
  R(4,44,68,3,sh('#8f5f38'));R(4,44,68,1,sh('#b07a4a'));R(4,47,68,1,sh('#5a3420'));   // the sill: herbs and a jar of flowers
  R(19,39,8,5,sh(CF_INK));R(20,40,6,3,sh('#f3efe8'));R(20,40,6,1,sh('#fffdf7'));R(27,40,2,2,sh(CF_INK));R(22,38,2,1,sh(CF_INK));   // a little teapot
  R(50,38,5,6,sh('#2a2430'));R(51,39,3,5,sh('#cfe8f0'));R(50,36,2,2,sh('#f4a7b9'));R(53,35,2,2,sh('#fffdf7'));
  [[1,1],[75,-1]].forEach(([cx,d])=>{   // the curtains, dusty rose, tied back with a gold band
    for(let y=2;y<47;y++){const wd=y<28?Math.round(10-y/28*4):Math.round(6+(y-28)/3),x=d>0?cx:cx-wd;
      R(x,y,wd,1,sh('#d98f8f'));R(x,y,1,1,sh(CF_INK));R(x+wd-1,y,1,1,sh(CF_INK));for(let k=2;k<wd-1;k+=3)R(d>0?x+k:x+wd-1-k,y,1,1,sh('#b86f72'));R(d>0?x+1:x+wd-2,y,1,1,sh('#eab0ae'));
      if(y===46)R(x,y,wd,1,sh(CF_INK));}
    R(d>0?cx:cx-7,27,7,2,sh('#e8b84a'));R(d>0?cx:cx-7,27,7,1,sh('#f2d16b'));});
  R(0,1,76,2,sh('#5a3420'));R(-1,0,3,4,sh(CF_INK));R(74,0,3,4,sh(CF_INK));   // the rod
}
// a puffy cushion (Vera): rounded corners, light top-left edge, a darker crescent at the bottom, a tuft dimple
function cfCushion(x,y,w,h,c){const hl=shade(c,.22),dk=shade(c,-.22);
  R(x+1,y,w-2,1,CF_INK);R(x,y+1,w,h-2,CF_INK);R(x+1,y+h-1,w-2,1,CF_INK);R(x+1,y+1,w-2,h-2,c);
  [[1,1],[w-2,1],[1,h-2],[w-2,h-2]].forEach(([a,b])=>R(x+a,y+b,1,1,CF_INK));
  R(x+2,y+1,w-5,1,hl);R(x+1,y+2,1,h-5,hl);R(x+2,y+h-2,w-4,1,dk);R(x+w-2,y+3,1,h-5,dk);R(x+(w>>1),y+(h>>1),1,1,dk);R(x+(w>>1)-1,y+(h>>1)-1,1,1,shade(c,-.1));}
// the window seat: three cushions leaning on the wainscot, a long seat cushion on a box of wooden slats
function drawWinBenchSeat(){R(5,57,66,6,CF_INK);R(6,58,64,4,'#c96f4a');R(6,58,64,1,'#e08a62');[27,49].forEach(x=>R(x,58,1,4,'#a8543f'));
  R(5,62,66,9,CF_INK);R(6,62,64,8,'#a8744a');for(let x=11;x<70;x+=6)R(x,62,1,7,'#8f5f38');R(6,62,64,1,'#c99a6a');R(6,69,64,1,'#7a4a2a');}
function drawWinBench(){
  X.globalAlpha=.2;R(6,71,64,2,'#2a1a10');X.globalAlpha=1;
  cfCushion(10,46,17,12,'#e0b04a');cfCushion(30,48,15,10,'#e09aa0');cfCushion(48,45,17,13,'#7fa6c9');
  drawWinBenchSeat();}
function drawBenchFront(x){g.save();g.beginPath();g.rect(x-7,57,15,14);g.clip();drawWinBenchSeat();g.restore();}   // over a sitter's lap
// the community table: a long wooden table, a bench behind it; cups, a jar of flowers, a cake, a book on it
function drawLongBench(){const {x0,x1,y}=CF_LONG;R(x0+2,y-12,x1-x0-4,4,CF_INK);R(x0+3,y-11,x1-x0-6,2,'#a8744a');R(x0+3,y-11,x1-x0-6,1,'#c99a6a');}
function drawLongTable(t){const {x0,x1,y}=CF_LONG;
  X.globalAlpha=.2;ell((x0+x1)/2,y+13,(x1-x0)/2,3,'#2a1a10');X.globalAlpha=1;
  [x0+3,x1-6].forEach(x=>{R(x,y+2,3,11,CF_INK);R(x+1,y+2,1,10,'#7a4a2a');});
  R(x0,y-10,x1-x0,11,CF_INK);R(x0+1,y-9,x1-x0-2,9,'#c48a58');for(let yy=y-6;yy<y;yy+=3)R(x0+1,yy,x1-x0-2,1,'#b07a4a');R(x0+1,y-9,x1-x0-2,1,'#dca878');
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
  R(95,73,34,8,'#f3e4c6');R(95,73,34,1,'#fffdf7');R(95,80,34,1,'#d9c9ad');}   // its cream base
function drawCafeCounter(t,nt){
  const x0=88,x1=210;
  R(x0,80,x1-x0,4,CF_INK);R(x0+1,81,x1-x0-2,3,'#d2a070');R(x0+1,81,x1-x0-2,1,'#ecc792');
  R(x0+2,84,x1-x0-4,15,CF_INK);R(x0+3,84,x1-x0-6,14,'#8f5f38');for(let x=x0+8;x<x1-6;x+=10){R(x,86,1,10,'#7a4a2a');R(x+1,86,1,10,'#a8744a');}R(x0+3,96,x1-x0-6,2,'#5a3420');
  // her name on a little green board, under her
  R(130,87,44,9,CF_INK);R(131,88,42,7,'#4f6b3d');R(131,88,42,1,'#6f8f4a');
  {const F={C:['###','#..','#..','#..','###'],A:['.#.','#.#','###','#.#','#.#'],F:['###','#..','##.','#..','#..'],E:['###','#..','##.','#..','###'],I:['#','#','#','#','#'],D:['##.','#.#','#.#','#.#','##.']};
   let cx=134;for(const ch of 'CAFE IDA'){if(ch===' '){cx+=3;continue;}const f=F[ch];f.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')R(cx+x,89+y,1,1,'#f3e4c6');}));cx+=f[0].length+1;}}
  drawCakeCase();
  R(132,77,15,5,CF_INK);R(133,78,13,3,'#a8744a');for(let x=134;x<146;x+=3)R(x,78,1,3,'#8a5a36');   // a basket of croissants
  [[134,74,'#e8a84a'],[138,73,'#d8943a'],[142,74,'#e8a84a']].forEach(([x,y,c])=>{R(x,y,5,3,CF_INK);R(x+1,y+1,3,1,c);R(x+1,y,3,1,shade(c,.2));});
  // the espresso machine (Vera: half the size, one group head with its handle sticking out, a steam wand, one cup)
  R(170,63,17,19,CF_INK);R(171,64,15,17,'#b9bcc6');R(171,64,15,2,'#dfe2ea');R(185,66,1,14,'#8f92a0');R(172,67,3,2,'#fffdf7');
  R(176,70,5,3,CF_INK);R(181,71,7,2,CF_INK);R(186,70,2,1,'#5a4a3a');R(177,76,4,4,CF_INK);R(178,77,2,2,'#fffdf7');R(178,77,2,1,'#a8744a');R(172,80,13,1,'#6f7180');
  R(168,68,1,8,'#c9ccd6');R(167,75,2,1,'#c9ccd6');R(172,60,4,3,CF_INK);R(173,61,2,1,'#fffdf7');R(180,61,3,2,'#d8a84a');   // the steam wand, a cup warming on top, the bean hopper's lid
  const p=cfSteam%3.2;if(p<1.4){X.globalAlpha=Math.max(0,.7-p*.5);R(166,73-Math.round(p*8),2,2,'#ffffff');R(166+Math.round(Math.sin(p*5)),70-Math.round(p*9),2,2,'#ffffff');X.globalAlpha=1;}
  R(189,76,5,6,CF_INK);R(190,77,3,5,'#fffdf7');R(190,77,3,1,'#cfe8f0');   // a milk jug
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
  R(77,8,12,14,sh(CF_INK));R(78,9,10,12,sh('#fffdf7'));R(79,10,8,7,sh('#9fc4e0'));R(79,14,8,3,sh('#5f8fb0'));R(81,12,1,3,sh('#5a4a3a'));R(84,12,1,3,sh('#7a5a4a'));R(81,11,1,1,sh('#eab892'));R(84,11,1,1,sh('#eab892'));R(82,8,2,1,sh('#c9a24a'));   // a photo: two people by the sea
  R(90,14,11,10,sh(CF_INK));R(91,15,9,8,sh('#fffdf7'));R(92,16,7,5,sh('#e8d6b0'));R(93,18,4,3,sh('#e8913a'));R(93,17,1,1,sh('#e8913a'));R(96,17,1,1,sh('#e8913a'));R(95,13,1,2,sh('#c9a24a'));   // a photo of a ginger cat
  R(76,25,14,10,sh(CF_INK));R(77,26,12,8,sh('#f6eed8'));[27,29,31].forEach((y,k)=>R(78,y,[9,7,8][k],1,sh('#7a6a8a')));R(86,31,2,2,sh('#e05a6a'));R(82,24,2,1,sh('#c9a24a'));   // a note in her handwriting, a little heart

  // shelves behind the bar with jars, cups and a bag of beans
  [14,26].forEach(y=>{R(94,y,62,2,sh('#7a4a2a'));R(94,y+2,62,1,sh('#5a3420'));});
  [[96,'#d9c4a3'],[104,'#9fc4ef'],[112,'#f4a7b9'],[120,'#fffdf7'],[128,'#b8e0a8'],[138,'#f2d16b'],[148,'#c9a6e8']].forEach(([x,c],i)=>{const h=6+(i%3);R(x,14-h,6,h,sh(CF_INK));R(x+1,15-h,4,h-2,sh(c));R(x+1,15-h,1,h-2,sh('#ffffff'));});
  [[98,'#fffdf7'],[108,'#e9b9a9'],[118,'#fffdf7'],[130,'#9fc4ef'],[142,'#fffdf7']].forEach(([x,c])=>{R(x,21,6,5,sh(CF_INK));R(x+1,22,4,3,sh(c));R(x+5,22,2,2,sh(CF_INK));});
  R(150,20,6,6,sh('#c96f4a'));R(150,20,6,1,sh('#e08a62'));
  [[100,'#e0b04a'],[110,'#7fa6c9'],[120,'#e09aa0'],[130,'#6f8f4a']].forEach(([x,c])=>{R(x+2,29,1,2,sh(CF_INK));R(x,31,6,5,sh(CF_INK));R(x+1,32,4,3,sh(c));R(x+1,32,4,1,sh(shade(c,.2)));R(x+5,32,2,1,sh(CF_INK));R(x+6,33,1,1,sh(CF_INK));});   // her favourite mugs on hooks
  // the chalkboard menu
  const o=9;R(150+o,6,48,30,sh('#7a4a2a'));R(152+o,8,44,26,sh('#2f3a32'));
  // Ida's menu (Sisi, 6 Dec 2026): five drinks under a little cup on the left, the acai bowl, pain au chocolat and banana bread on the right
  const ch=sh('#efe9dc');R(162+o,10,24,2,ch);
  R(156+o,15,4,3,ch);R(160+o,16,1,1,ch);R(157+o,15,2,1,sh('#a8744a'));R(155+o,18,6,1,sh('#d8a066'));
  [13,10,12,9,7].forEach((w,i)=>R(155+o,21+i*2,w,1,ch));
  R(177+o,14,7,1,sh('#8e3f8e'));R(178+o,13,2,1,sh('#ffd84a'));R(181+o,13,1,1,sh('#e8506c'));R(178+o,15,5,1,ch);R(176+o,17,14,1,ch);
  R(177+o,20,7,2,sh('#d8a066'));R(177+o,20,1,2,sh('#4a2e20'));R(183+o,20,1,2,sh('#4a2e20'));R(176+o,23,16,1,ch);
  R(177+o,26,7,2,sh('#9a6438'));R(179+o,25,3,1,sh('#ffe27a'));R(176+o,29,12,1,ch);
  // a garland of little flags over the bar
  for(let x=84;x<RW-2;x++){const y=-2+Math.round(Math.sin((x-84)/(RW-86)*Math.PI*2)**2*3);R(x,y,1,1,sh('#5a3420'));
    if(x%9===4){const c=['#e05a5a','#f4e6cc','#6f8f4a','#e8b84a'][(x/9|0)%4];R(x-2,y+1,5,2,sh(c));R(x-1,y+3,3,1,sh(c));R(x,y+4,1,1,sh(c));}
    if(x%9===0){R(x,y+1,1,2,nt>.2?'#ffe08a':sh('#f2e2b0'));if(nt>.2){X.globalCompositeOperation='lighter';X.globalAlpha=nt*.18;R(x-1,y,3,4,'#ffb860');X.globalAlpha=1;X.globalCompositeOperation='source-over';}}}   // little bulbs between the flags
  // two warm lamps hanging over the bar
  CF_LAMPX.forEach(x=>{const y=CF_LAMPY;R(x,y-6,1,5,sh(CF_INK));R(x-1,y-2,3,1,sh(CF_INK));R(x-3,y-1,7,1,sh(CF_INK));R(x-4,y,9,4,sh(CF_INK));R(x-2,y-1+1,5,1,sh('#6f9a7a'));R(x-3,y+1,7,2,sh('#4f7a5a'));R(x-3,y+1,2,1,sh('#6f9a7a'));R(x-4,y+4,9,1,sh('#3e6248'));R(x-2,y+5,5,1,nt>.2?'#fff3b0':'#f2e2b0');});   // a little green dome, its lit rim underneath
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
  CF_LAMPX.forEach(x=>cfGlow(x,90,16,5,lamp));   // the bar lamps on the counter
  cfGlow(56,196,18,6,lamp);   // the reading lamp, a pool on the rug
  cfGlow(CF_LOVE[0]+3,CF_LOVE[1]-11,8,3,lamp+fl);   // the candle on the table for two
  CF_LCANDLE.forEach(x=>cfGlow(x,CF_LONG.y-9,8,3,lamp*.9+fl));}   // the candles on the long table
function renderCafe(t){
  const inC=livePeers().filter(p=>p.scene==='house'&&p.hr===5),nt=skyState().night,blink=(t%4)<.12;
  setTimeout(()=>placeTags(inC,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#1a120c';g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  cafeHall(nt);drawCafeWall(t,nt);drawCafeRug();drawCafeRunner();
  R(RW/2-17,RH-8,34,7,CF_INK);R(RW/2-16,RH-7,32,5,'#b08a50');for(let x=RW/2-14;x<RW/2+15;x+=3)R(x,RH-6,1,3,'#8a6a3a');R(RW/2-16,RH-7,32,1,'#c9a466');   // a coir doormat
  drawIda(t,(t%5)<.12);drawCafeCounter(t,nt);
  const armUsed=cSeat===9||inC.some(p=>p.cs===10);
  const list=[{y:60,d:drawWinBench},{y:CF_WTABLE[1],d:()=>{drawCafeTable(CF_WTABLE[0],CF_WTABLE[1]);cfSteamAt(CF_WTABLE[0]-3,CF_WTABLE[1]-14,t,1);}},
    {y:CF_LONG.y-9,d:drawLongBench},{y:CF_LONG.y+13,d:()=>drawLongTable(t)},...CF_STOOLS.map(([x,y])=>({y,d:()=>drawStool(x,y)})),
    {y:184,d:()=>drawCafeShelf(14,184)},{y:CF_ARM[1]-1,d:()=>drawArmchair(CF_ARM[0],CF_ARM[1],false)},...(armUsed?[]:[{y:CF_ARM[1]-.5,d:()=>drawArmchair(CF_ARM[0],CF_ARM[1],true)}]),
    {y:194,d:()=>drawCafeLamp(66,194,nt)},{y:206,d:()=>drawSideTable(57,206,t)},{y:CF_CAT[1],d:()=>drawCatBed(CF_CAT[0],CF_CAT[1],t)},
    {y:CF_REC.y,d:()=>drawRecord(t)},{y:145,d:drawRecCrate},
    {y:CF_LOVE[1],d:()=>drawCafeChairs(CF_LOVE[0],CF_LOVE[1])},{y:CF_LOVE[1]+1.5,d:()=>drawLoveTable(CF_LOVE[0],CF_LOVE[1],t,nt)},
    ...cafeSides().map(([x])=>({y:72,d:()=>drawSideBench(x)})),...cafeSides().map(([x])=>({y:96,d:()=>drawSideNook(x,t)}))];
  const sitter=(i,look,bl)=>({y:CF_SEATS[i][1],d:()=>{const [x,y,k]=CF_SEATS[i];
    // the sitter is cut off at the seat's lower edge, so only the seat's own front shows below it (Vera)
    g.save();g.beginPath();g.rect(x-24,y-48,48,39);g.rect(x-4,y-48,9,43);g.clip();   // above the seat everything, beside it nothing (a hand would peek out)
    drawAvatar(g,x,y,look,{sit:true,ride:true,shadow:false,t,blink:bl});g.restore();
    if(k==='chair')drawSeatFront(x,y-1);else if(k==='bench')drawBenchFront(x);else if(k==='arm')drawArmchair(x,y,true);}});
  if(cSeat!==null)list.push(sitter(cSeat,me().look,blink));
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
    list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
  inC.forEach(p=>{const bl=((t+p.x)%4)<.12;if(p.cs&&p.cs-1!==cSeat){list.push(sitter(p.cs-1,p.look,bl));return;}if(p.cs)return;
    list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  cafeLight(t,nt);
  {const B=H-RY;if(B>RH+8){const gr=X.createLinearGradient(0,RH,0,B);gr.addColorStop(0,'rgba(30,18,12,0)');gr.addColorStop(1,'rgba(30,18,12,.55)');X.fillStyle=gr;X.fillRect(CF_END_L,RH,CF_END_R-CF_END_L,B-RH);}}   // the front of the café recedes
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
   tap one and you ask Ida for it. Everything is on the house. ---- */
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
  '<p class="cfmn">All on the house.</p><p class="cfmn sm">Tap one to ask Ida for it.</p></div>';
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
