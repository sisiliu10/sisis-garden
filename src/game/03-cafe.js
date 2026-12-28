/* ================= Café Ida: Ida, a host who remembers you (hroom 5, Sisi, 5 Dec 2026) =================
   A small café on the map. Behind the counter stands Ida: her own character (warm, curious, a little cheeky, famous
   for her cardamom buns). You talk to her by typing; on a phone the keyboard's microphone key works too. She answers
   in character and remembers you between visits: short notes about what you told her and how you treat her, kept in
   your own private row (data/users/<you>/npc/ida) that only you can read. "What she remembers" shows the notes,
   "Forget me" empties them. She knows a few facts from your own game (coins, fish, forest bag, your projects' names
   and when you last watered them), nothing about other players.
   Her lines come from the agents function, kind 'npc': only with Sisi's Anthropic key, never the free Gemini tier,
   40 lines per player a day. Without the key she's "out on a break". Others in the café see you, not your chat. */
// the room (Sisi, 7 Dec 2026: "the huge walls, the empty foreground and the small furniture make the room unnatural",
// no zoom, the vibe of her garden, real walls): a little café house standing in the garden, as wide as a phone screen,
// its front just above the buttons (on short screens the view follows you up and down, like in the arcade hall). Every
// bit of floor you see is floor you can walk on. Fewer, bigger things: the window seat under the big window (top left),
// the coffee bar (top right), the community table (left), the table for two (right), a little round table (bottom left,
// Sisi: "only things typical for a café", no bookshelf or armchair), the record player and the cat's basket, the door in
// the front wall. Around the house: lawn, a hedge, a few trees and, far behind, the garden's own horizon.
const CFW=232,CFH=322,CFWALL=56;   // portrait since the evening of 8 Dec 2026 (Sisi: "not as user friendly as the garden on a phone"): as narrow as the garden, rows from the bar down to the door   // 8 Dec 2026 (Sisi: one room that fills the screen, zones instead of furniture on the walls)   // inside the walls, and where the back wall meets the floor
const CF_BX=56;   // the bar's art was drawn for x 104-224; it now stands at 160-280 (everything of the bar is shifted by this)
const CF_IDA={x:134,y:93};
const CF_GBENCH=[214,CFH+20],CF_ROSES=[[226,CFH+36],[190,CFH+24]];   // (11 Dec: two roses; no arch, bird bath or stepping stones: Sisi wanted the terrace calmer)
   // the garden: bench, bird bath, rose arch (x of its posts), rose bushes
const CF_BAR=[30,CFW],CF_MACH=112,CF_BOOTH=[6,96],CF_BTAB={x0:12,x1:92,y:188},CF_STAGE=[126,206],CF_BARGAP=CF_BAR[0]+6;   // CF_BARGAP: the way round the bar's left end, behind it   // the bar along the back on the right, the booth under the window   // where Ida stands behind the counter: it hides her below the shoulders
const CF_LOOK={skin:'#eab892',hair:'bun',hairColor:'#b9b4c4',top:'#6f8f4a',shirt:'tee',bottom:'pants',bottomColor:'#5a4a3a',acc:'none',hat:'none',feet:'shoes',coat:'none'};
const CF_LONG={x0:64,x1:168,y:244},CF_LOVE=[174,266],CF_T2=[174,178],CF_TA=[58,178],CF_TC=[58,266],CF_RUG=[116,222],CF_POTS=[[14,134],[218,312]],CF_T3=[84,CFH+30],CF_REC={x:190,y:248},CF_CAT=[118,150],CF_LIE=[30,165],CF_STOOLS=[[100,114],[166,114],[198,114]];   // pushed up to the bar (9 Dec evening: a sitter's head and shoulders now rise above the counter); none right in front of Ida, so a sitter never hides her face
// not a box any more (Sisi, 7 Dec 2026 evening: "not a rectangle, like an indie dev built it"): an L-shaped house. The hall
// runs across the back; on the right a wing comes forward; in the corner on the left lies the terrace, where the door is.
// The walls facing you are cut low, so you see in, with flower boxes on top.
const CF_FA=CFH,CF_FX=CFW+8,CF_DX=26,CF_WR=CFW;   // (the L-shaped house is gone: these now mean the front wall's foot, the door)   // the terrace wall's foot, the wing's left wall, the door, the wing's right wall
// (Sisi, evening: "I don't like that it's this rectangle"): the outline breaks out everywhere: a bay window juts out of
// the left wall, the wing steps back on the right, a sign and a chimney stand on the roof, the terrace spreads round into the lawn
const CF_TB=CFH+52,CF_HB=CFH+14;   // the terrace's foot: the terrace and the little garden are back in front of the café (Sisi, 9 Dec 2026: "the terrace was cute"). CF_HB, the doorstep's foot, still sets the scale and where the house sits on a computer, so nothing got smaller
function cfBayX(y){return 0;}   // the bay is gone (Sisi, 8 Dec 2026: it read like a fault in the wall): the left wall runs straight   // the inner face of the left wall
function cfTerr(x,y){return y>=CFH&&y<=CF_TB&&x>=-6&&x<=CFW+6;}   // the terrace: in front of the café, as wide as it   // the house's corner, and a round patio spilling out of it
const CF_PLANTS=[],CF_PLANT3=null,   /* no house plants (Sisi, 9 Dec 2026: "Zimmerpflanzen entfernen"); Gerald is the bay tree by the door */CF_COAT=[52,306],CF_LAMP2=[102,194],CF_WATER=[212,222];   // 9 Dec: a floor lamp by the settee, a water station on the right   // a leafy plant between the booth and the long table, a coat stand by the door (Sisi: fewer lonely pieces)   // a fiddle-leaf fig by the bar's end (Gerald), a monstera by the door
// the seats (Sisi: "you should be able to sit down"): x, y of the sitter's feet, the kind of seat, and where you stand
// when you get up. Everyone sits facing the room. Window seat 0-2, community table 3-6, table for two 7-8, round table 9-10,
// the bistro table on the terrace 11-12.
/* 15 Dec 2026 (Sisi: "Café umdesignen, simpler, mehr nach Referenz-Look"): four round tables round one rug; booth, settee
   and long table are gone. Their seat numbers stay as 'gone' so saved and live seat numbers keep their meaning. */
const CF_GONE=[-999,-999,'gone',-999,-999],cfTwo=([tx,ty])=>[[tx-23,ty+1,'chair',tx-23,ty+11],[tx+23,ty+1,'chair',tx+23,ty+11]];
const CF_SEATS=[...cfTwo(CF_TA),CF_GONE,...cfTwo(CF_TC),CF_GONE,CF_GONE,
  ...cfTwo(CF_LOVE),...cfTwo(CF_T2),
  [CF_T3[0]-21,CF_T3[1]+1,'bistro',CF_T3[0]-21,CF_T3[1]+11],[CF_T3[0]+21,CF_T3[1]+1,'bistro',CF_T3[0]+21,CF_T3[1]+11],
  [CF_GBENCH[0],CF_GBENCH[1],'gbench',CF_GBENCH[0]-14,CF_GBENCH[1]+10],
  ...CF_STOOLS.map(([x,y])=>[x+1,y,'stool',x+1,y+11]),
  CF_GONE,CF_GONE,CF_GONE];   /* 0-1 table top left, 3-4 bottom left, 7-8 bottom right, 9-10 top right, 11-13 terrace, 14-16 bar stools */
// the chairs at the two round tables: x, the seat's index
const CF_CHAIRS=[[CF_TA[0]-23,CF_TA[1],0],[CF_TA[0]+23,CF_TA[1],1],[CF_TC[0]-23,CF_TC[1],3],[CF_TC[0]+23,CF_TC[1],4],[CF_LOVE[0]-23,CF_LOVE[1],7],[CF_LOVE[0]+23,CF_LOVE[1],8],[CF_T2[0]-23,CF_T2[1],9],[CF_T2[0]+23,CF_T2[1],10],[CF_T3[0]-21,CF_T3[1],11,1],[CF_T3[0]+21,CF_T3[1],12,1]];
let cSeat=null;
const CF_SIGN=[110,CFH+46],CF_BAYS=[[CF_DX+20,CFH+18]];   // the chalkboard on the terrace, two bay trees flanking the door
const CF_OBJ=[
  {k:'exit',x:CF_DX,y:CF_TB-6,label:'Back to the garden',act:()=>exitCafe(),box:[CF_DX-14,CFH-30,CF_DX+14,CFH+16]},   // the door itself and the mat in front of it
  {k:'ida',x:CF_IDA.x,y:122,get label(){return idaState().away?'Read the note':'Talk to Ida';},get sub(){return idaState().away?'She is out':'She remembers you';},act:()=>openIda(),   // her box follows her when she's out at a table; while she's away, the note on the counter
    get box(){const s=idaState();if(s.away)return [IDA_NOTE.x-6,76,IDA_NOTE.x+16,100];return s.out?[s.x-9,s.y-31,s.x+9,s.y]:[CF_IDA.x-16,60,CF_IDA.x+16,100];},get hl(){const s=idaState();return s.out?[s.x-8,s.y-30,s.x+8,s.y-1]:[CF_IDA.x-13,62,CF_IDA.x+13,98];}},
  {k:'menu',x:55,y:122,label:'The menu',sub:'Coffee, tea, pastries, sandwiches',act:()=>openCafeMenu(),box:[34,4,76,37]},
  {k:'cakes',x:64,y:122,label:'The cake case',sub:'Tarts, rolls and slices',act:()=>openCafeMenu(),box:[44,56,84,86]},
  ...CF_SEATS.map(([x,y,k,ux,uy],i)=>k==='couch'||k==='gone'?{k:'seat'+i,seat:i,quiet:true,x:-999,y:-999,act:()=>{},box:[-99,-99,-98,-98]}:({k:'seat'+i,seat:i,x:ux,y:uy,quiet:true,get label(){return cSeat===i?'Get up':'Sit down';},act:()=>cafeSit(i),box:k==='long'?[x-8,y-24,x+8,y-6]:[x-7,y-20,x+7,y-1]})),
  ...[0].map(()=>({k:'sign',x:CF_SIGN[0],y:CF_SIGN[1]-6,label:'The menu',sub:'Coffee, tea, pastries, sandwiches',act:()=>openCafeMenu(),box:[CF_SIGN[0]-8,CF_SIGN[1]-17,CF_SIGN[0]+8,CF_SIGN[1]+1]})),
];
function cfBenchSat(){return cSeat===13||livePeers().some(p=>p.scene==='house'&&p.hr===5&&p.cs===14);}
function cSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs){s.add(p.cs-1);if(p.cs===18){s.add(0);s.add(1);}}});townSeats().forEach(i=>s.add(i));return s;}   // someone lying on the settee takes its first two places
// stretching out on the settee: from sitting on it, when its first two places are free
let cfLieT=0;
function cafeLie(){const tk=cSeatsTaken();if(tk.has(0)&&cSeat!==0||tk.has(1)&&cSeat!==1||tk.has(17)){try{Sfx.err();}catch(e){}return;}
  const [x,y]=CF_SEATS[17];cSeat=17;cfLieT=0;av.x=x;av.y=y;av.target=null;av.moving=false;lastPres='';try{Sfx.sit(.4);}catch(e){}}   // the residents' seats too
function cafeSit(i){
  if(cSeat===i){if(i<=2)cafeLie();else cafeStand();return;}   // on the settee: once more and you lie down
  if(cSeatsTaken().has(i)){try{Sfx.err();}catch(e){}return;}
  const [x,y]=CF_SEATS[i];cSeat=i;av.x=x;av.y=y;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}
}
// getting up: you step onto the floor beside your seat
function cafeStand(){if(cSeat===null)return;const s=CF_SEATS[cSeat];av.x=s[3];av.y=s[4];cSeat=null;lastPres='';}
let cfEmote=null,cfSteam=0;
function enterCafe(){
  if(scene!=='house')enterHouse();
  hroom=5;kSeat=null;cSeat=null;napping=false;deskSit=false;tLie=false;
  // like the garden (Sisi, 10 Dec 2026): you start up by the bar's end, the view begins with the sky and the café's name over
  // the roof, and walking down it glides after you to the terrace (the door out stays down there)
  av.x=60;av.y=124;av.back=false;av.target=null;lastPres='';camR=-1;cfCam=null;cfCamTop=true;setPrompt(null);
  idaReset();try{Sfx.door(.4);}catch(e){}
}
function exitCafe(){cSeat=null;closeIda();idaReset();exitHouse();}
function cafeBlocked(x,y){
  if(cSeat!==null)return false;   // seated: the first step (keys or stick) gets you up, see cafeUpdate
  if(y>CF_TB-10)return Math.abs(x-CF_DX)>8;   // the way off the terrace, down into the garden
  if(y>CFH-12&&y<CFH+3)return Math.abs(x-CF_DX)>7;   // the front wall: only the doorway
  if(y>=CFH+3){   // the terrace
    if(x<2||x>CFW-4)return true;
    if(x>CF_TR-4){   // the garden: you walk on its stepping stones and the grass between the plants
      if(y>CF_TB-10||y<CFH+8)return true;
      if(Math.abs(x-CF_GBENCH[0])<14&&y>CF_GBENCH[1]-8&&y<CF_GBENCH[1]+2)return true;
      if(CF_ROSES.some(([rx,ry])=>((x-rx)/9)**2+((y-ry)/4)**2<1))return true;
      return false;}
    if(CF_BAYS.some(([bx,by])=>Math.abs(x-bx)<6&&Math.abs(y-by)<4))return true;
    if(Math.abs(x-CF_SIGN[0])<8&&Math.abs(y-CF_SIGN[1]+1)<4)return true;
    if(((x-CF_T3[0])/15)**2+((y-CF_T3[1])/6)**2<1)return true;
    if(CF_CHAIRS.some(([cx,ty])=>Math.abs(x-cx)<7&&y>ty-6&&y<ty+4))return true;
    return false;}
  if(x<5||x>CFW-5||y<80)return true;   // the walls
  if(x>CF_BARGAP&&y<114)return true;   // the coffee bar: behind it is Ida's
  if(CF_STOOLS.some(([sx,sy])=>Math.abs(x-sx)<6&&Math.abs(y-sy)<3))return true;
  if(CF_POTS.some(([px,py])=>Math.abs(x-px)<8&&y>py-5&&y<py+3))return true;   /* the big pots */
  if([CF_LOVE,CF_T2,CF_TA,CF_TC].some(([tx,ty])=>((x-tx)/19)**2+((y-ty)/6)**2<1))return true;   // the round tables
  if(CF_CHAIRS.some(([cx,ty])=>Math.abs(x-cx)<8&&y>ty-6&&y<ty+4))return true;   // and their chairs
  return false;
}
// a real path on a 4 px grid (the room has corners), straightened, like in the arcade hall
const CF_STOPS=[[CF_BARGAP,124],[100,136],[100,208],[40,214],[CF_DX,CFH+14],[214,284],[214,208],[126,206],[CF_DX,CF_TB-6],[10,CFH+14],[100,CFH+14],[40,280]];
function cGo(tx,ty,cb){
  if((av.y<CFH-4)===(ty<CFH-4)&&jumpWay(tx,ty,cb))return;   /* in and out only through the door */
  const C=4,x0=-18,y0=82,nx=Math.ceil((CFW+12)/C)+1,ny=Math.ceil((CF_TB-y0)/C)+1,blk=cafeBlocked;
  const ci=(x,y)=>[clamp(Math.round((x-x0)/C),0,nx-1),clamp(Math.round((y-y0)/C),0,ny-1)],P=(i,j)=>[x0+i*C,y0+j*C];
  const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
  const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n,x=ax+(bx-ax)*u,y=ay+(by-ay)*u;if(blk(x,y)||(k>1&&k<n-1&&!ok(x,y)))return false;}return true;};   // a straight stretch keeps a pixel of room on each side (it got stuck at the door's edge)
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
/* ---- little things to find (Sisi, 8 Dec 2026: "whimsical worldbuilding: not just a pretty pixel world, a place with its
   own personality where you keep discovering small things"). They have no label and no hover: you find them by looking.
   Tap one and a short line appears above it; the first time, it also says how many of them you have found. Some change
   with the day or the hour, the same for everyone. What you found stays on this device. ---- */
const CF_LOST=[['a guitar pick','Probably Leon\'s. Again.'],['a fishing fly','Otto says it isn\'t his. It is his.'],['a drawing of a frog','Signed "Pia + Gustav".'],
  ['one red mitten','The other one turned up last winter. In the flour.'],['a library card','Due back in 1987.'],['a rubber duck','Nobody knows. Ida keeps it anyway.'],['a tiny brass key','It fits nothing in the café. Yet.']];
const CF_FINDS=[
  {k:'mouse',box:[10,44,22,57],x:16,y:56,say:()=>cfMouseOut()?'A mouse peeks out. Ida calls him Herr Krümel and pretends not to know.':'A tiny door in the wall. Someone has put a crumb in front of it.'},
  {k:'lost',box:[CF_TA[0]-14,CF_TA[1]-26,CF_TA[0]-4,CF_TA[1]-12],x:CF_TA[0]-9,y:CF_TA[1]-16,say:()=>{const L=CF_LOST[cfDayN()%CF_LOST.length];return 'Lost and found today: '+L[0]+'. '+L[1];}},
  {k:'gerald',box:[CF_BAYS[0][0]-8,CF_BAYS[0][1]-26,CF_BAYS[0][0]+8,CF_BAYS[0][1]+1],x:CF_BAYS[0][0],y:CF_BAYS[0][1]-10,say:()=>'This is Gerald. Ida talks to him every morning. He has grown '+(2+cfDayN()%5)+' new leaves this month.'},
  {k:'coin',box:[CF_TC[0]-7,CF_TC[1]+2,CF_TC[0]+7,CF_TC[1]+12],x:CF_TC[0],y:CF_TC[1]+2,say:()=>cfCoinHere()?(cfCoinTake(),'A coin under the table! Finders keepers, says Ida.'):'Crumbs. And a button. No coin today.'},
  {k:'machine',box:[CF_MACH-2,8,CF_MACH+44,38],x:CF_MACH+20,y:60,say:()=>{cfHeart=performance.now();try{Sfx.pour();}catch(e){}return 'The machine sighs a little heart of steam. Ida swears it only does that for regulars.';}},
];
let cfCuckoo=0,cfHeart=0,cfThing=null;
function cfLineOn(){const n=performance.now();return !!((cfThing&&cfThing.until>n)||(cfIdaSay&&cfIdaSay.until>n));}   // a speech bubble is up: prompts and labels wait
const cfTap={cat:0};
function cfDayN(){return Math.floor((Date.now()/864e5));}
function cfMouseOut(){return (Date.now()/1000)%41<4;}
function cfFound(){try{return JSON.parse(localStorage.getItem('garden-cafe-found'))||[];}catch(e){return [];}}
function cfCoinKey(){return 'garden-cafe-coin-'+(myId||'me');}
function cfCoinHere(){try{return localStorage.getItem(cfCoinKey())!==String(cfDayN());}catch(e){return false;}}
function cfCoinTake(){try{localStorage.setItem(cfCoinKey(),String(cfDayN()));}catch(e){}earnCoins(1);}
function cafeFindAt(lx,ly){const f=CF_FINDS.find(q=>lx>=q.box[0]&&lx<=q.box[2]&&ly>=q.box[1]&&ly<=q.box[3]);if(!f)return false;
  let t=f.say();const got=cfFound();if(!got.includes(f.k)){got.push(f.k);try{localStorage.setItem('garden-cafe-found',JSON.stringify(got));}catch(e){}t+=' ('+got.filter(k=>CF_FINDS.some(q=>q.k===k)).length+' of '+CF_FINDS.length+' little things found)';}
  cfThing={t,x:f.x,y:f.y,until:performance.now()+5200+t.length*30};try{Sfx.paper(.3);}catch(e){}return true;}
function drawCafeFinds(t,part){if(part==='jar'){cfJar();return;}if(part==='coin'){if(cfCoinHere()&&Math.floor(t*1.2)%3===0){const cx=CF_TC[0],cy=CF_TC[1]+6;R(cx,cy,2,2,'#f2c94c');R(cx+1,cy-1,1,1,'#fff6c8');}return;}
  // the mouse's door in the skirting: an arch, a crumb in front, now and then a grey head with a pink ear
  {const x=16,y=56;R(x-3,y-6,7,6,CF_INK);R(x-2,y-7,5,1,CF_INK);R(x-2,y-6,5,6,'#3a2a2a');R(x-1,y-7,3,1,'#3a2a2a');R(x-2,y-1,5,1,'#5a4040');R(x+4,y-1,1,1,'#f3e4c6');
   if(cfMouseOut()){R(x-1,y-4,4,3,'#9a96a4');R(x-1,y-5,2,1,'#9a96a4');R(x-1,y-5,1,1,'#f4a7b9');R(x,y-3,1,1,CF_INK);R(x+2,y-2,1,1,'#f4a7b9');R(x+3,y-2,2,1,'#c9c4d0');}}
}
// the lost-and-found jar on the end of the window seat, with today's odd thing inside
function cfJar(){{const x=CF_TA[0]-9,y=CF_TA[1]-16;R(x-3,y-8,7,9,CF_INK);R(x-2,y-7,5,7,'#d8eef4');R(x-2,y-7,5,1,'#ffffff');R(x-3,y-9,7,2,CF_INK);R(x-2,y-9,5,1,'#c9714f');
   const c=['#e8b84a','#4f9e43','#8fd17c','#d9483b','#f4a7b9','#f2c94c','#c8a050'][cfDayN()%CF_LOST.length];R(x-1,y-4,3,3,c);R(x-1,y-4,1,1,'#ffffff');}}
function cfFindsTop(t){
  // a heart of steam from the machine
  if(performance.now()-cfHeart<2200){const p=(performance.now()-cfHeart)/2200,x=CF_MACH-6,y=56-Math.round(p*14);X.globalAlpha=.9*(1-p);
    [[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>R(x+a,y+b,1,1,'#ffffff'));X.globalAlpha=1;}
  // Gerald's name on a little stake in his pot
  {const x=CF_BAYS[0][0]+4,y=CF_BAYS[0][1]-4;R(x,y-6,1,6,'#7a4a2a');R(x-3,y-10,7,5,CF_INK);R(x-2,y-9,5,3,'#fffdf7');R(x-1,y-8,3,1,'#8a8478');}
}
function cafePointer(lx,ly){
  if(srvPinTap(lx,ly))return;   /* the Serve sticker over the machine (10-serve.js) */
  if(cafeFindAt(lx,ly))return;   // a little thing to discover
  if(cfHeldK()){   // holding a treat: tap someone to give it to them
    const st=townAt('cafe',lx,ly);if(st){townGive(st,cfHeld.k);cfHeld=null;cfIdaSay=null;return;}
    const p=livePeers().find(q=>q.scene==='house'&&q.hr===5&&lx>=q.x-8&&lx<=q.x+8&&ly>=(q.cs?q.y-40:q.y-30)&&ly<=q.y+2);
    if(p){cafeGiftTo(p);return;}}
  if(townTap('cafe',lx,ly))return;   // a resident: they say something
  if(cSeat===17){cafeStand();if(lx>=CF_BOOTH[0]&&lx<=CF_BOOTH[1]&&ly>=CF_BTAB.y-44&&ly<=CF_BTAB.y-11)return;}   // lying: a tap on the settee gets you up; anywhere else you get up and go there
  else if(cSeat!==null){const b=CF_OBJ.find(o=>o.seat===cSeat).box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){{openCafeMenu();cfSeatAsked=true;}return;}cafeStand();}   // your own seat: order from where you sit (Sisi, 9 Dec 2026: easier to use)
  let hit=null,hd=1e9;for(const o of CF_OBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){const d=Math.hypot(lx-(b[0]+b[2])/2,ly-(b[1]+b[3])/2)-(o.k==='ida'?6:0);if(d<hd){hd=d;hit=o;}}}   // the nearest thing under the finger wins (Ida a little more)
  for(const o of hit?[hit]:[]){const b=o.box;{
    if(!(o.seat!==undefined&&cSeatsTaken().has(o.seat)))cfSparkOn(o);   // it sparkles: yes, this does something
    if(o.k==='exit'){try{Sfx.paper(.25);}catch(e){}exitCafe();return;}   // the door (and its mat): straight back to the garden
    if(o.seat!==undefined){if(cSeatsTaken().has(o.seat)){try{Sfx.err();}catch(e){}return;}cGo(o.x,o.y,()=>o.act());return;}
    if(o.k==='ida'&&idaState().out){openIda();return;}   // she's out at a table: you talk to her right there
    cGo(o.x,o.y,()=>{av.back=true;o.act();});return;}}
  if(Math.abs(lx-av.x)<=9&&ly>=av.y-30&&ly<=av.y+3){   // yourself (not on a seat, a table, Ida...): a double tap brings the view back to you; one tap does nothing
    const now=performance.now();if(cfMeTap&&now-cfMeTap.t<350){cfMeTap=null;cafeRecenter();return;}
    cfMeTap={t:now,id:0};return;}
  let tx=clamp(lx,4,CFW-4),ty=clamp(ly,82,CF_TB-4);
  if(cafeBlocked(tx,ty)){let best=null,bd=1e9;for(let dy=-26;dy<=26;dy+=2)for(let dx=-26;dx<=26;dx+=2){const x=tx+dx,y=ty+dy,d=dx*dx+dy*dy;if(d<bd&&!cafeBlocked(x,y)&&y<CF_TB-4){bd=d;best=[x,y];}}if(best)[tx,ty]=best;}
  cGo(tx,ty);
}
function cafeUpdate(dt,t){
  if(av.y>CF_TB+3){exitCafe();return;}
  cafeCamTick(dt);
  cfSteam+=dt;dateTick(dt);cafeOrderTick();cafeGiftsIn();if(cfEmote){cfEmote.t+=dt;if(cfEmote.t>2.6)cfEmote=null;}
  if(cSeat===17)cfLieT+=dt;
  if(cSeat!==null&&cSeat!==17&&!cfSeatAsked&&!cfHeld&&!cfOrd){cfSitT+=dt;if(cfSitT>4){cfSeatAsked=true;cfIda('Comfy? Tap your seat and I\'ll bring you something.',5500);}}else if(cSeat===null)cfSitT=0;
  if(cSeat!==null){if(av.moving||av.hop||av.target&&!av.target.onArrive)cafeStand();else{const [x,y]=CF_SEATS[cSeat];av.x=x;av.y=y;}}
  houseNear=null;let bd=1e9;
  for(const o of CF_OBJ){if(cSeat!==null&&o.seat!==undefined&&o.seat!==cSeat)continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<(o.seat!==undefined?12:26)&&d<bd){bd=d;houseNear=o;}}
  {const nk=houseNear&&cSeat===null&&idaP.hidden&&houseNear.k!=='exit'&&houseNear.k!=='ida'?houseNear.k:null;if(nk&&nk!==cfNearWas)cfSparkOn(houseNear,true);cfNearWas=nk;}   // walking up to something: one small twinkle
  if(!idaP.hidden||cfLineOn())setPrompt(null);   // a line is being read: the prompt waits (Vera, 10 Dec)
  // only Ida gets a bubble (Sisi, 9 Dec 2026: the "Sit down" boxes and the rest popping up as you walk by were annoying);
  // seats, the menu and the door still work with a tap or E, they just don't announce themselves
  else if(houseNear&&houseNear.k==='ida')setPrompt(houseNear.label,'E');else setPrompt(null);
}
// where the room sits on the screen: in the middle, its front just above the buttons; on a short screen the view follows you
// The view (Sisi, 8 Dec 2026, on her phone: the gliding view with a calm middle zone felt bumpy, "do what is most user
// friendly"): the view keeps you in the middle and glides after you; it moves in step with you (cfCamDraw), so you never
// shake by a pixel against the room while walking. It stops at the edge of the café's little garden (CF_VIEW).
// null: it starts right on you (arriving, tests putting you somewhere).
let cfCam=null,cfCamHome=false,cfMeTap=null,cfBrowse=false,cfAvY=0;   /* cfBrowse: you swiped the view (10-travel.js) */
// what you can tap, without boxes (Sisi, 9 Dec 2026): a tiny pixel sparkle on the thing you tapped, and a smaller twinkle
// once when you walk up to something you can use (a seat, the menu, the cake case). Whole game pixels, gone in half a second.
let cfSparks=[],cfNearWas=null;
function cfSparkOn(o,small){const b=o.box;cfSparks.push({x:Math.round((b[0]+b[2])/2),y:Math.round(b[1]+(b[3]-b[1])*.35),t0:performance.now(),small:!!small});if(cfSparks.length>6)cfSparks.shift();}
function drawCfSparks(){const now=performance.now(),W0='#fffdf7',G0='#f2c94c',G1='#d8962e';cfSparks=cfSparks.filter(s=>now-s.t0<(s.small?420:560));
  cfSparks.forEach(s=>{const a=(now-s.t0)/(s.small?420:560),f=Math.min(3,Math.floor(a*4)),x=s.x,y=s.y,dot=(dx,dy,c)=>R(x+dx,y+dy,1,1,c);
    if(s.small){if(f<2){dot(0,-1,G0);dot(0,1,G0);dot(-1,0,G0);dot(1,0,G0);dot(0,0,W0);}else dot(0,0,G0);return;}   // a little twinkle
    if(f===0){[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>dot(dx,dy,G1));dot(0,0,W0);return;}   // a spark...
    const d=f+1;[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{dot(dx*d,dy*d,f===3?G1:W0);if(f<3)dot(dx*(d-1),dy*(d-1),G0);});   // ...that opens into four rays
    if(f===1)dot(0,0,W0);if(f===2)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([dx,dy])=>dot(dx*2,dy*2,G0));});}
const CF_VIEW_OUT={x0:-160,x1:CFW+160,y0:-200,y1:CF_TB+70};
/* inside, edge to edge (Sisi, 14 Dec 2026: "don't like the rectangular box"): while you are indoors the view never leaves
   the room, no outer walls, roof, sky or lawn; it fills the screen and follows you. Out on the terrace it opens up again. */
/* on a phone (Sisi, 14 Dec 2026: "not too close, not too far"): the garden's own scale, but no box: the view stays between
   the side walls, and above the counter the café's wall simply goes on up (shelf, pictures, lamps) instead of roof and sky;
   below, the door opens onto the terrace and the lawn */
const CF_VIEW_IN={x0:0,x1:CFW,y0:-150,y1:CF_TB+70};
const cfTall=()=>true;   /* phone and computer alike (Sisi, 14 Dec 2026: the computer like the phone) */
let CF_VIEW=CF_VIEW_OUT;   // like the garden: sky and the café's name above, lawn round it   // below the door a strip of lawn, so the bottom buttons never cover the door or the table for two   // the walls' outer edge and the roof: on a phone the view never shows past them   // how far the view may show past the walls: a strip of lawn, no wood
function cafeFoot(){return cafeDesk()?CF_HB:CF_TB;}   // where the house sits on a computer: as before the terrace came back
function cafeView(top,bot){CF_VIEW=cfTall()?CF_VIEW_IN:CF_VIEW_OUT;if(innerWidth<=560)bot=Math.ceil((64+SAB)/S);if(cafeCover()){top=0;bot=0;}   // on a phone only one low row of buttons at the bottom
  const avail=H-top-bot,cy=top+avail*.5,V=CF_VIEW,fx=cfTall()?W>=CFW:W>=CFW-6,fy=cfTall()?avail>=CF_VIEW.y1-CF_VIEW.y0:avail>=cafeFoot()+6+(cafeDesk()?0:-CF_TOPY);   // as wide as the garden: a phone shows it whole, like the garden   // more than fits: the café sits in the middle
  // where the middle of the view can be (in room pixels): the view's edges stay inside CF_VIEW
  return {avail,top,bot,cy,fx,fy,x0:V.x0+W/2,x1:V.x1-W/2,y0:V.y0+(cy-top),y1:V.y1-(H-bot-cy)};}
function cafeCamAim(V){return {x:av.x,y:av.y-12};}
function cafeCamClamp(V,c){if(!V.fx)c.x=clamp(c.x,V.x0,V.x1);if(!V.fy)c.y=clamp(c.y,V.y0,V.y1);return c;}
let cfCamTop=false;const CF_TOPY=-118;   // entering: the room's y at the top of the view (below the buttons), so the name and a strip of sky show
function cafeCamTick(dt){const V=cafeView(Math.ceil((56+SAT)/S),Math.ceil((112+SAB)/S)),a=cafeCamAim(V);
  if(!cfCam){cfBrowse=false;cfCam=cafeCamClamp(V,{x:a.x,y:cfCamTop&&!V.fy?CF_TOPY+(V.cy-V.top):a.y});cfCamTop=false;cfCamHome=false;return;}   // starts on you, or at the top with the sky and the name (entering)
  if(cfBrowse&&camTap&&!travelTouch){   /* after a tap the view stays where you look until you are back in the middle or walk out of the picture, like in the garden (gardenCam) */
    const off=a.y-cfCam.y,dy=a.y-cfAvY;if(Math.abs(off)<=V.avail*.35||dy*off>0)cfBrowse=false;}
  cfAvY=a.y;
  if(cfBrowse){cafeCamClamp(V,cfCam);return;}
  // still, like the garden (Sisi, 8 Dec 2026): the view only slides once you walk into the outer fifth of the screen
  let gx=cfCam.x,gy=cfCam.y;const zx=W*.4,zy=V.avail*.35;
  if(a.x>gx+zx)gx=a.x-zx;else if(a.x<gx-zx)gx=a.x+zx;
  if(a.y>gy+zy)gy=a.y-zy;else if(a.y<gy-zy)gy=a.y+zy;
  const goal=cafeCamClamp(V,{x:gx,y:gy}),k=Math.min(1,dt*4);
  cfCam.x+=(goal.x-cfCam.x)*k;cfCam.y+=(goal.y-cfCam.y)*k;cfCamHome=false;}
function cafeRecenter(){cfCamHome=true;}
function cafeOrigin(top,bot){const V=cafeView(top,bot);if(!cfCam)cafeCamTick(0);
  // in step with you: the view's offset from you is rounded on its own, so you and the room move by the same whole pixels
  RX=V.fx?Math.round(W/2-CFW/2):Math.round(W/2)-camRound(cfCam.x,av.x,'cx');
  RY=V.fy?Math.round(H-V.bot-cafeFoot()-4):Math.round(V.cy)-camRound(cfCam.y,av.y,'cy');
  if(!V.fx)RX=clamp(RX,Math.ceil(W-CF_VIEW.x1),Math.floor(-CF_VIEW.x0));if(!V.fy)RY=clamp(RY,Math.ceil(H-V.bot-CF_VIEW.y1),Math.floor(V.top-CF_VIEW.y0));}

/* ---------- drawing (Bob): a little house in the garden, the same bright colours and dark outlines as the garden ---------- */
let CF_INK='#4a3830';const CF_BACK='#2f2522';
/* the café's colours (Sisi, 16 Dec 2026: "more clean", "farblich schöner"): one small set of calm colours (she picked cream
   and mint over strawberry milk and sage); the big areas (walls, wainscot, floor, rug, chairs, stools, counter) take them from here */
const CF_THEMES={
  A:{ink:'#4a3830',wall:'#f8edd3',wain:'#a8e0da',wainHi:'#fffdf7',trim:'#c69f72',floor:'#dab78c',seam:'#caa476',bar:'#d9c4a3',rug:['#f6ead2','#f4a7b9','#fde4d0','#a8e0da'],chair:['#a8e0da','#eef3f2'],stool:['#f4a7b9','#eba3bb','#fde4d0'],front:'#f6ead2',panel:'#fffdf7',kick:'#eba3bb'}};
function cfTh(){return CF_THEMES.A;}   // the furniture's outline: a warm dark brown, a step softer than the people's ink (Sisi, 8 Dec 2026: everything had the same weight)
// the lawn around the house: the garden's own greens, tufts and tiny flowers, as one repeating tile
let cfLawnTile=null;
function cfLawn(){if(cfLawnTile)return cfLawnTile;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),r=rng(77),L=['#7dc46c','#6bb35c','#74bd64','#6bb35c','#8fd17c'];
  const P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};P(0,0,96,96,L[0]);
  for(let i=0;i<100;i++){const a=Math.floor(r()*91),b=2+Math.floor(r()*92),col=r()<.5?L[3]:L[4];P(a,b,1,2,col);P(a+2,b,1,2,col);P(a+1,b+1,1,1,col);}
  // (no single-pixel flowers since 11 Dec: Vera, they read as crumbs; the grass tufts are the garden's own)
  cfLawnTile=c;return c;}
/* Sisi, 8 Dec 2026: "too cramped, squeezed into the rectangle: when you're in the café you should only see the café".
   Inside, the room fills the screen (scaled to its height, the view follows you sideways on a phone) and everything
   outside its walls is a calm dark backdrop: no roof, no lawn, no street. The patio's stones lie on the dark too.
   cafeOutside / cafeTown / cafeRoof stay for a view from outside. */
const CF_INSIDE=true;
function cafeOutside(L,T,Rt,B){const win=winterOn();
  X.save();X.fillStyle=X.createPattern(cfLawn(),'repeat');X.fillRect(L,T,Rt-L,B-T);X.restore();
  // a sandy path from the door down into the garden
  const px=CF_DX-9;R(px,CF_TB,18,B-CF_TB,'#d8c08f');R(px,CF_TB,1,B-CF_TB,'#c4a978');R(px+17,CF_TB,1,B-CF_TB,'#c4a978');
  for(let y=CF_TB+3,k=0;y<B;y+=5,k++)R(px+3+(k*7)%11,y,2,1,'#bfa577');
  cafeHorizon(L,T,Rt);
  cafeTown(L,T,Rt,B);
  CF_TREES.forEach(([x,y,r])=>{if(x+r<L||x-r>Rt||y+4<T||y-r*2-8>B)return;X.globalAlpha=.2;ell(x+2,y+1,r,3,'#1f4a1c');X.globalAlpha=1;
    R(x-2,y-9,4,10,'#7a4f33');R(x-2,y-9,1,10,'#9a6a46');disc(x,y-12-r*.6,r,'#3c8a3a');disc(x-1,y-13-r*.6,r-1,'#4f9e43');disc(x-r*.35,y-15-r*.8,r*.4,'#6cbc58');
    if(winterOn())snowCap(x,y-12-r*.6,r);});
  // a hedge along the back of the house (snow on it in winter, like the garden's)
  const r=rng(5);
  for(let x=Math.floor(L/6)*6-6;x<Rt+8;x+=6){const y=-14-((x*7)%3),rr=4+((x*5)%3);disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-1,y-rr+1,2,1,'#6cbc58');if(win)snowCap(x,y,rr);
    if(!win&&((x*13)%7)===0)R(x+1,y-1,1,1,'#e2483c');}
  // the house's shadow on the lawn, to the right and below
  X.globalAlpha=.2;R(CFW+7,-4,4,CF_FA-10,'#1f4a1c');R(CF_WR+8,CF_FA-8,4,CFH-CF_FA+2,'#1f4a1c');R(CF_FX+3,CFH-6,CF_WR-CF_FX+9,3,'#1f4a1c');X.globalAlpha=1;
  // round bushes growing against the walls outside, like at the cottage: the house sits in the garden, not on a card
  const bush=(x,y,rr)=>{X.globalAlpha=.2;ell(x+2,y+2,rr,2,'#1f4a1c');X.globalAlpha=1;disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-2,y-rr+1,2,1,'#6cbc58');
    if(win)snowCap(x,y,rr);else if(((x*13+y)%5)===0)R(x+1,y-1,1,1,'#f4a7b9');};
  [[CFW+14,18,7],[CFW+12,34,5],[CFW+15,120,6],[CFW+13,134,7],[CFW+12,176,5],[CF_WR+16,214,6],[CF_WR+14,232,5],[CF_WR+17,262,7],
   [-14,24,6],[-12,40,5],[-30,88,5],[-29,146,6],[-31,116,4],[-14,160,7],[-12,176,5],[150,CFH+12,5],[166,CFH+14,6],[196,CFH+11,5]].forEach(([x,y,rr])=>bush(x,y,rr));
}
/* ---- the town around the café (Sisi, 8 Dec 2026: "no surroundings: SimCity lives from everything lying in a town: a
   street, neighbouring houses, the way to the market"): a cobbled street runs past below the terrace, Marta's bakery stands
   to the left, the market stalls to the right, street lamps along the kerb. Seen from above like the garden's cottage:
   mostly roof, the front wall with door and windows at its foot. ---- */
const CF_STREET=[314,332],CF_BAKERY={x0:-128,x1:-46,y0:150,y1:232},CF_STALLS=[[CFW+44,'#d9483b'],[CFW+96,'#4f9e43']],CF_LAMPS=[-150,-20,94,226,384];
const CF_FONT={B:['##.','#.#','##.','#.#','##.'],A:['.#.','#.#','###','#.#','#.#'],K:['#.#','#.#','##.','#.#','#.#'],E:['###','#..','##.','#..','###'],
  R:['##.','#.#','##.','#.#','#.#'],Y:['#.#','#.#','.#.','.#.','.#.'],M:['#.#','###','###','#.#','#.#'],T:['###','.#.','.#.','.#.','.#.']};
function cfWord(w,x,y,c){for(const ch of w){const f=CF_FONT[ch];if(!f){x+=3;continue;}f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')R(x+i,y+j,1,1,c);}));x+=4;}}
function cafeTown(L,T,Rt,B){const win=winterOn(),[s0,s1]=CF_STREET;
  // the street: a kerb on each side, cobbles in offset rows
  if(s0<B&&s1>T){R(L,s0-2,Rt-L,2,'#d8ccb4');R(L,s0,Rt-L,s1-s0,'#b3a58e');
    for(let y=s0,row=0;y<s1;y+=4,row++)for(let x=Math.floor(L/7)*7-7+(row%2?3:0);x<Rt;x+=7){R(x,y,6,3,(x*3+row)%5===0?'#c1b49c':'#bbad95');R(x,y+3,7,1,'#998c76');R(x+6,y,1,3,'#998c76');}
    R(L,s1,Rt-L,2,'#8a7e6a');if(win)for(let x=Math.floor(L);x<Rt;x+=3)R(x,s0-2,2,1,'#ffffff');}
  // the bakery (Marta's): a terracotta roof, a cream front, a pink awning over the window, BAKERY over the door
  const b=CF_BAKERY,bw=b.x1-b.x0,fy=b.y1-24;
  if(b.x1>L&&b.x0<Rt){X.globalAlpha=.2;R(b.x0+4,b.y0+4,bw,b.y1-b.y0,'#1f4a1c');X.globalAlpha=1;
    R(b.x0-2,b.y0,bw+4,fy-b.y0+2,CF_INK);for(let y=b.y0+1,k=0;y<fy;y+=4,k++){R(b.x0-1,y,bw+2,4,k%2?'#c9714f':'#d8845e');R(b.x0-1,y+3,bw+2,1,'#a85a3c');}
    R(b.x0-1,b.y0+1,bw+2,1,'#f0a07a');if(win){R(b.x0-1,b.y0+1,bw+2,Math.round((fy-b.y0)*.5),'#f4f8fc');R(b.x0-1,b.y0+Math.round((fy-b.y0)*.5),bw+2,1,'#c9d4e0');}
    R(b.x0+bw-20,b.y0-10,8,14,CF_INK);R(b.x0+bw-19,b.y0-9,6,12,'#a85a3c');R(b.x0+bw-19,b.y0-9,6,1,'#d8845e');   // the oven's chimney
    R(b.x0,fy,bw,24,CF_INK);R(b.x0+1,fy+1,bw-2,22,'#f6e6d4');R(b.x0+1,fy+1,bw-2,1,'#fff6ea');R(b.x0+1,fy+20,bw-2,2,'#e2cdb4');
    const dx=b.x0+bw-26;R(dx,fy+7,11,17,CF_INK);R(dx+1,fy+8,9,16,'#8a5a36');R(dx+2,fy+9,7,6,'#cfe8f0');R(dx+8,fy+16,1,2,'#f2c94c');   // the door, a glass pane
    R(b.x0+6,fy+5,34,13,CF_INK);R(b.x0+7,fy+6,32,11,'#cfe8f0');R(b.x0+7,fy+6,32,1,'#ffffff');   // the shop window: loaves on a shelf
    [[10,'#d8a066'],[17,'#c98a4a'],[24,'#e8b878'],[31,'#d8a066']].forEach(([o,c])=>{R(b.x0+o,fy+12,5,3,c);R(b.x0+o,fy+12,5,1,mix(c,'#ffffff',.3));});R(b.x0+7,fy+15,32,1,'#a8744a');
    for(let i=0;i<9;i++){R(b.x0+4+i*4,fy+1,4,5,i%2?'#fffdf7':'#f4a7b9');}R(b.x0+4,fy+6,36,1,CF_INK);   // the striped awning
    R(dx-9,fy-1,29,8,CF_INK);R(dx-8,fy,27,6,'#4a2e20');cfWord('BAKERY',dx-7,fy+1,'#f3e4c6');
    R(dx+2,b.y1,7,CF_STREET[0]-2-b.y1,'#d8c08f');R(dx+2,b.y1,1,CF_STREET[0]-2-b.y1,'#c4a978');}   // a path down to the street
  // the market: two stalls with striped awnings and crates of the garden's vegetables
  CF_STALLS.forEach(([x,c],k)=>{if(x+44<L||x-4>Rt)return;const y=CF_STREET[0]-6;
    X.globalAlpha=.2;R(x+3,y-1,40,4,'#1f4a1c');X.globalAlpha=1;
    R(x+2,y-26,2,24,CF_INK);R(x+38,y-26,2,24,CF_INK);
    R(x,y-12,42,10,CF_INK);R(x+1,y-11,40,8,'#a8744a');R(x+1,y-11,40,1,'#c99a6a');   // the counter
    [['#f39a1e','#4f9e43'],['#e0402e','#4f9e43'],['#8fd17c','#4f9e43'],['#c04a6e','#4f9e43']].forEach(([cc,g2],i)=>{const cx=x+3+i*9;R(cx,y-16,8,5,CF_INK);R(cx+1,y-15,6,3,cc);R(cx+1,y-15,6,1,mix(cc,'#ffffff',.3));R(cx+2,y-17,1,1,g2);R(cx+5,y-17,1,1,g2);});
    R(x-3,y-34,48,10,CF_INK);for(let i=0;i<8;i++)R(x-2+i*6,y-33,6,8,i%2?'#fffdf7':c);R(x-2,y-33,46,1,'#ffffff');if(win)R(x-2,y-34,46,2,'#ffffff');
    for(let i=0;i<8;i++)R(x-2+i*6+1,y-25,4,2,CF_INK),R(x-2+i*6+2,y-25,2,1,i%2?'#fffdf7':c);   // the scalloped edge
    if(k===0){R(x+8,y-44,26,9,CF_INK);R(x+9,y-43,24,7,'#4a2e20');cfWord('MARKET',x+10,y-42,'#f3e4c6');R(x+20,y-35,1,1,CF_INK);}});
  // street lamps on the kerb
  CF_LAMPS.forEach(x=>{if(x<L-4||x>Rt+4)return;const y=CF_STREET[0]-2;R(x-1,y-26,3,26,CF_INK);R(x,y-25,1,24,'#4a4a56');R(x-3,y-1,7,2,CF_INK);
    R(x-3,y-32,7,7,CF_INK);R(x-2,y-31,5,5,'#fff3b0');R(x-2,y-31,5,1,'#4a4a56');R(x-1,y-34,3,2,CF_INK);});
}
// the empty middle of the wing (Sisi's list): a stand of coffee to take home, kraft bags on a light wooden crate, a price card
const CF_SHOP={x:186,y:214};
function drawCoffeeStand(){const {x,y}=CF_SHOP;X.globalAlpha=.2;ell(x+2,y+1,13,2,'#3a2418');X.globalAlpha=1;
  R(x-13,y-9,26,10,CF_INK);R(x-12,y-8,24,8,'#e6c08a');R(x-12,y-8,24,1,'#f6dcaa');R(x-12,y-4,24,1,'#c99a6a');R(x-1,y-8,1,8,'#c99a6a');   // the crate
  [[-11,'#c9a06a','#4f8a44'],[-4,'#d8b07a','#c9714f'],[3,'#c9a06a','#4a2e20']].forEach(([o,c,lb])=>{const bx=x+o;R(bx,y-19,8,11,CF_INK);R(bx+1,y-18,6,10,c);R(bx+1,y-18,6,1,mix(c,'#ffffff',.25));
    R(bx+1,y-19,6,1,CF_INK);R(bx+2,y-20,4,1,CF_INK);R(bx+2,y-14,4,3,lb);R(bx+3,y-13,2,1,'#fffdf7');});   // three bags, folded at the top, a label on each
  R(x+11,y-17,6,6,CF_INK);R(x+12,y-16,4,4,'#fffdf7');R(x+13,y-15,2,1,'#8a8478');R(x+13,y-13,1,1,'#8a8478');R(x+13,y-11,1,2,CF_INK);}   // the price card on a stick
// beside the house a few round trees, like the garden's (you only see them on a wide screen)
const CF_TREES=[[-46,40,10],[-190,70,11],[-196,236,10],[-150,372,11],[CFW+52,90,11],[CFW+130,172,12],[CFW+190,40,10],[CFW+214,262,11],[CFW+120,380,10]];
// the floor: light honey planks like the cottage's, each a touch lighter or darker, staggered ends
function cafeFloor(){
  X.save();X.beginPath();X.rect(0,CFWALL,CFW,CFH-CFWALL);X.clip();   // only inside the house
  X.fillStyle=X.createPattern(cf4FloorTile(),'repeat');X.fillRect(0,CFWALL,CFW,CFH-CFWALL);   /* wide walnut planks with grain (15 Dec 2026) */
  cf3BarTiles(CF_BAR[0]+4,CFWALL,CFW,124);   // cream tiles where Ida works and where the queue stands
  cf4Rug(CF_RUG[0],CF_RUG[1]);   /* a faded vintage rug, centred under the long table (Sisi, 14 Dec 2026: tidier layout) */
  // (no round rugs since 11 Dec: Sisi wanted the café simpler; one rug, under the long table)
  X.globalAlpha=.16;R(0,CFWALL,CFW,4,'#2a1a10');R(0,CFWALL,3,CFH-CFWALL,'#2a1a10');R(CFW-5,CFWALL,5,CFH-CFWALL,'#2a1a10');   // shade along the walls
  X.globalAlpha=.07;R(0,CFWALL+4,CFW,4,'#2a1a10');R(CFW-12,CFWALL,7,CFH-CFWALL,'#2a1a10');X.globalAlpha=1;
  X.restore();
}
// daylight falling in through the big window and the bay, a soft warm patch on the floor (gone at night)
function cafeDaylight(nt){return;   // off since 11 Dec (Sisi: simpler; Vera: the pale wedges read as glitches)
  const a=.13*(1-nt);if(a<=.01)return;X.save();X.globalAlpha=a;X.fillStyle='#fff6d8';
  X.beginPath();X.moveTo(150,CFWALL);X.lineTo(218,CFWALL);X.lineTo(196,118);X.lineTo(128,118);X.closePath();X.fill();   // from the window behind the bar
  CF_SIDEWIN.forEach(([x,y,h])=>{X.beginPath();if(x<0){X.moveTo(0,y);X.lineTo(0,y+h);X.lineTo(26,y+h+10);X.lineTo(26,y+10);}else{X.moveTo(CFW,y);X.lineTo(CFW,y+h);X.lineTo(CFW-26,y+h+10);X.lineTo(CFW-26,y+10);}X.closePath();X.fill();});   // and from the side windows
  X.restore();}
// the bay window's nook: a cushioned seat along the glass and a little round table with a cup (to look at, too small to sit in)
function drawBayNook(t){for(let y=100;y<=132;y++){R(-12,y,8,1,CF_INK);R(-11,y,6,1,y%7<3?'#e8825a':'#f09a72');}
  cfCushion(-12,103,7,9,'#8fc4e8');cfCushion(-12,121,7,9,'#f4a7b9');
  X.globalAlpha=.2;ell(2,124,7,1,'#7a4a2a');X.globalAlpha=1;R(1,116,2,8,CF_INK);ell(2,115,8,3,CF_INK);ell(2,114,7,2,'#f6f1e8');cfCup(0,114);cfSteamAt(0,111,t,11);R(4,110,3,4,CF_INK);R(5,111,1,3,'#cfe8f0');R(5,108,1,2,'#e86a6a');}
// the terrace in the corner: big pale flagstones, moss in the joints, a coir mat at the door
// its outer edge is not a straight line: the stones stop unevenly and the lawn grows in between (Sisi: not a box)
function cafeTerrace(nt){const n=c=>nt>.05?mix(c,'#0e1832',nt*.45):c;
  // 11 Dec (Sisi: the terrace looked busy): one pale stone, big slabs, soft joints; no three shades, no moss
  R(-6,CFH-2,CF_TR+6,CF_TB+4-CFH,n('#e4dac4'));
  for(let row=0,y=CFH+8;y<CF_TB;y+=14,row++){R(-6,y,CF_TR+6,1,n('#d4c7ab'));for(let x=-6+(row%2)*12;x<CF_TR;x+=24)R(x,y+1,1,Math.min(13,CF_TB-y),n('#d4c7ab'));}
  // its rim: a kerb of darker stone with flower boxes on it, open where the path leads down
  R(-6,CF_TB+1,CF_TR+6,3,n('#9a8e76'));R(-6,CF_TB+1,CF_TR+6,1,n('#c4b89e'));
  cf3GardenGround(nt);{const [x,y]=CF_GBENCH;ell(x,y-2,18,5,n('#d8ceb6'));}   // beside the terrace: a little overgrown garden (Sisi, 8 Dec 2026)
  R(CF_DX-9,CFH+1,19,7,CF_INK);R(CF_DX-8,CFH+2,17,5,n('#c9a466'));for(let x=CF_DX-6;x<CF_DX+8;x+=3)R(x,CFH+3,1,3,'#a8844a');R(CF_DX-8,CFH+2,17,1,'#dcbc80');}   // the coir mat
// the back wall: warm cream, a mint wainscot with a wooden rail (the garden's fresh green), a dark skirting
function cafeBackWall(){
  const T=cfTh();R(0,0,CFW,CFWALL,T.wall);
  R(0,39,CFW,2,T.trim);R(0,41,CFW,CFWALL-41,T.wain);R(0,41,CFW,1,T.wainHi);
  R(0,CFWALL-2,CFW,2,T.trim);
}
// the walls facing you are cut low: a strip of plaster on a brick plinth, a cream top, flower boxes standing on it
function cfFlowers(x0,x1,y,seed){const r=rng(seed),col=['#f4a7b9','#fffdf7','#f2c94c','#e86a6a','#b7a6ef'];
  R(x0,y-4,x1-x0,5,CF_INK);R(x0+1,y-3,x1-x0-2,3,'#a86a44');R(x0+1,y-3,x1-x0-2,1,'#c8885a');
  for(let x=x0+1;x<x1-1;x+=2){const h=2+Math.floor(r()*3);R(x,y-4-h,1,h,'#4f9e43');if(r()<.6){const c=col[Math.floor(r()*col.length)];R(x-1,y-5-h,2,2,c);R(x-1,y-5-h,1,1,shade(c,.25));}else R(x+1,y-5-h+1,1,2,'#6cbc58');}}
function cfLowWall(x0,x1,yb,gaps){const C='#efe0c0',hi='#fff6e2';
  const seg=(a,b)=>{if(b<=a)return;R(a,yb-11,b-a,11,CF_INK);R(a+1,yb-10,b-a-2,5,'#f3e4c4');
    R(a+1,yb-5,b-a-2,4,'#b8735a');for(let x=a+2;x<b-1;x+=5)R(x,yb-3,1,2,'#9a5a46');R(a+1,yb-3,b-a-2,1,'#9a5a46');R(a+1,yb-5,b-a-2,1,'#c98a6a');   // a brick plinth
    R(a,yb-16,b-a,6,CF_INK);R(a+1,yb-15,b-a-2,4,C);R(a+1,yb-15,b-a-2,1,hi);R(a+1,yb-12,b-a-2,1,'#c9b08a');};
  let a=x0;(gaps||[]).forEach(([g0,g1])=>{seg(a,g0);a=g1;});seg(a,x1);}
let cfDoorOpen=false,cfDoorWas=false;
// the front: one low wall across the café with flower boxes, the door to the terrace, glass where the room looks out
function cafeWallA(){cfLowWall(-7,CFW+7,CFH,[[CF_DX-8,CF_DX+8]]);
  R(CF_DX-8,CFH-6,16,6,'#cfc5b4');R(CF_DX-8,CFH-6,16,1,'#e4dccd');R(CF_DX-8,CFH-1,16,1,'#a89e8e');   // a stone threshold in the doorway
  const d0=CF_DX-8;if(!cfDoorOpen){R(d0,CFH-16,16,16,CF_INK);R(d0+1,CFH-15,14,14,'#4f8a5a');R(d0+1,CFH-15,14,1,'#6fae7c');R(d0+3,CFH-13,10,5,'#cfe8f0');R(d0+3,CFH-13,10,1,'#ffffff');R(d0+12,CFH-7,2,2,'#e8c44a');}
  else{R(d0,CFH-20,4,20,CF_INK);R(d0+1,CFH-19,2,18,'#4f8a5a');R(d0+1,CFH-19,1,18,'#6fae7c');}
  [[CF_DX+16,CF_DX+58],[150,200]].forEach(([a,b])=>{R(a,CFH-15,b-a,4,'#cfe8f0');R(a,CFH-15,b-a,1,'#ffffff');for(let x=a+11;x<b;x+=12)R(x,CFH-15,1,4,'#efe0c0');});
  cf3FlowerBox(CF_DX+64,144,CFH-15,23,0);cf3FlowerBox(206,228,CFH-15,5,1);}
// the house (Sisi, 9 Dec 2026: "the house looks like a box"): one roofline with deep terracotta eaves along the back (no
// step any more), a chimney, timber posts at the corners, windows in both side walls with light falling in, ivy outside
const CF_SIDEWIN=[[-1,148,30],[CFW,104,26],[CFW,226,26]];   // x of the wall, top, height
function cfDoorMat(){const x=CF_DX-9,y=CFH+2;R(x,y,19,8,CF_INK);R(x+1,y+1,17,6,'#b88a50');for(let k=x+2;k<x+17;k+=2)R(k,y+1,1,6,'#a07440');
  R(x+7,y+2,5,1,'#5f8f74');R(x+6,y+3,7,1,'#5f8f74');R(x+7,y+4,5,2,'#f4ead2');R(x+9,y+5,1,1,'#7a4a2c');}   // the way out: a coir mat with a little house
function cafeWallTops(){const C='#efe0c0',D='#c9b08a',hi='#fff6e2',post='#6a4a32';
  const cap=(x,y,w,h)=>{R(x,y,w,h,CF_INK);R(x+1,y+1,w-2,h-2,C);};
  R(-2,-10,CFW+4,10,'#f8edd3');R(-2,-10,CFW+4,1,'#fff6e2');   // the top of the back wall under the eaves
  /* no tiled roof band any more (Sisi, 14 Dec 2026: "don't like the brick beam on top"): a slim wooden cornice along the
     back wall, lit on top, little blocks under it, snow on it in winter */
  R(-10,-17,CFW+20,8,CF_INK);R(-9,-16,CFW+18,6,'#8a5a36');R(-9,-16,CFW+18,1,'#cf9670');R(-9,-12,CFW+18,2,'#6b4430');
  for(let x=-6;x<CFW+8;x+=7)R(x,-9,3,2,'#6b4430');
  if(winterOn()){R(-10,-18,CFW+20,2,'#ffffff');for(let x=-8;x<CFW+8;x+=9)R(x,-16,2,1,'#eef3f2');}
  X.globalAlpha=.2;R(-2,-7,CFW+4,2,'#3a2418');X.globalAlpha=1;
  // the chimney on the right, a lazy curl of smoke when it's cold or late
  {const cx=CFW-46;R(cx,-48,12,32,CF_INK);R(cx+1,-47,10,31,'#b8604a');for(let y=-45;y<-18;y+=4){R(cx+1,y,10,1,'#8a4a36');R(cx+5+((y/4)%2?3:0),y-3,1,3,'#8a4a36');}R(cx-1,-50,14,3,CF_INK);R(cx,-49,12,1,'#9a5a46');
   const tt=performance.now()/1000;if(winterOn()||skyState().night>.3)for(let k=0;k<3;k++){const p=((tt*.35+k/3)%1);X.globalAlpha=.5*(1-p);disc(cx+6+Math.round(Math.sin(p*5+k)*3),-52-Math.round(p*22),2+Math.round(p*2),'#f4f2ee');X.globalAlpha=1;}}
  // the side walls: plaster caps with timber posts at the corners and windows
  cap(-8,-7,8,CFH-9);R(-7,-6,6,1,hi);R(-1,0,1,CFH-18,D);
  cap(CFW,-7,8,CFH-9);R(CFW+1,-6,6,1,hi);R(CFW,0,1,CFH-18,D);
  [[-9,-8],[CFW-1,-8],[-9,CFH-24],[CFW-1,CFH-24]].forEach(([x,y])=>{R(x,y,10,14,CF_INK);R(x+1,y+1,8,12,post);R(x+1,y+1,8,1,'#8a6a4a');R(x+3,y+3,4,1,'#5a3a24');});
  if(0)CF_SIDEWIN.forEach(([x,y,h])=>{const x0=x<0?-8:CFW;R(x0,y-2,8,h+4,CF_INK);R(x0+1,y,6,h,'#cfe8f0');R(x0+1,y,6,2,'#ffffff');R(x0+1,y+Math.floor(h/2),6,1,'#efe0c0');R(x0+3,y,1,h,'#efe0c0');
    R(x<0?x0-2:x0+7,y-3,3,h+6,'#b07a4a');});   // glass, a mullion, the sill outside
  // ivy climbing the outside of the walls
  const ivy=(x,y0,y1,dir,seed)=>{const r=rng(seed);for(let y=y0;y<y1;y+=2){const xx=x+dir*Math.floor(r()*3);R(xx,y,1,2,'#3c7a34');if(r()<.55){R(xx+dir,y,2,2,r()<.5?'#4f9e43':'#3c8a3a');if(r()<.3)R(xx+dir*2,y-1,1,1,'#6cbc58');}}};
}
// on the roof: the café's sign on two posts above the bar, and a brick chimney with a curl of smoke
/* a computer sees more than the room's width: there the café's own walls go on to the screen's edges, plaster with timber
   framing and a window each side with the day outside, down to the front wall; the terrace and lawn stay below */
function cfWainscot(a,b,x0){const T=cfTh();R(a,-40,b-a,34,T.wain);R(a,-40,b-a,2,T.wainHi);R(a,-7,b-a,1,T.trim);}   /* one plain band, no panels (Sisi, 16 Dec 2026: cleaner) */
function cafeSideWalls(L,Rt,nt){const top=-160,bot=CFH-12,T=cfTh(),P=T.wall,Tm=T.trim;
  /* 15 Dec 2026 (Sisi: "Café sieht im Browser komisch aus"): on a computer the room simply goes on to the screen's edges:
     the same plaster and sage panels above, dark green boards behind, the same walnut floor; no posts, no lone windows */
  [[Math.floor(L)-2,-8],[CFW+8,Math.ceil(Rt)+2]].forEach(([a,b],side)=>{if(b<=a)return;R(a,top,b-a,bot-top,P);
    cfWainscot(a,b,side?CFW+14:6-28*Math.ceil((6-a)/28));R(a,top,b-a,6,Tm);
    R(a,-6,b-a,CFWALL+6,T.wain);R(a,-6,b-a,2,Tm);
    X.fillStyle=X.createPattern(cf4FloorTile(),'repeat');X.fillRect(a,CFWALL,b-a,bot-CFWALL);
    X.globalAlpha=.25;R(a,CFWALL,b-a,4,'#1d1a22');X.globalAlpha=1;
    const px=side?CFW+70:-70;if(px>a+10&&px<b-10)cf4Pot(px,CFWALL+18,side);
    const qx=side?CFW+70:-70,qy=CFWALL+150;if(qx>a+10&&qx<b-10)cf4Pot(qx,qy,1-side);});
}
/* the café's wall going on up above the counter (phone, see CF_VIEW_IN): plaster, a picture rail, the name painted large,
   a long shelf with cups and little plants, two framed prints, pendant lamps on long cords, a beam along the top */
/* the walls hide everything above the room (cafeUpperWall reaches the screen's top edge, cafeSideWalls from -160): sky, hills
   and night stars behind them are not drawn at all (25 Dec 2026: they cost about a quarter of the cafe's frame on a slow phone) */
const cfSkyHidden=T=>cfTall()&&T>=Math.min(-160,-RY-8);
window.__cafeSky=()=>({hidden:cfSkyHidden(-RY-1),top:-RY-1});   /* tests */
function cafeUpperWall(t,nt){const top=Math.min(-160,-RY-8),P=cfTh().wall,ink=CF_INK;   /* up to the screen's top edge (25 Dec 2026: where the whole room fits, a strip of sky showed above the beam) */
  R(-10,top,CFW+20,top*-1+2,P);if(top<-160)R(-RX-2,top,W+4,-154-top,P);   /* plain plaster (Sisi, 16 Dec 2026: cleaner) */
  R(-10,-6,CFW+20,2,cfTh().trim);R(-10,-4,CFW+20,4,P);   /* the picture rail where the old roof was */
  R(-10,top,CFW+20,6,cfTh().trim);   /* a beam along the top */
  /* a sage wainscot under the shelf, panelled, with a cream rail on top (14 Dec 2026: the café's colours) */
  cfWainscot(-10,CFW+10,6);
  /* (no shelf under the name: Sisi, 15 Dec 2026, picked a free wall) */
  /* two framed prints (on a computer they hang on the side walls, the name is bigger there) */
  const py=cfTitle.hidden?-112:Math.round((cfTitle.getBoundingClientRect().top+cfTitle.offsetHeight/2)/S-RY-13);   /* the prints beside the name, centred on it */
  cfPrints(cafeDesk()?[[-60,py],[CFW+28,py]]:[[38,py],[CFW-70,py]]);cafeUpperWall2(t,nt);}
/* a rounded box on the pixel grid (Sisi, 15 Dec 2026: "weniger eckige Kanten"): r = how round, rows cut at the corners;
   top/bot false keeps those corners square */
const CF_RRC={1:[1],2:[2,1],3:[3,1,1],4:[4,2,1,1],5:[5,3,2,1,1]};
function cfRR(x,y,w,h,c,r,top,bot){const k=CF_RRC[r]||[];X.fillStyle=c;for(let i=0;i<h;i++){let n=0;
    if(top!==false&&i<k.length)n=k[i];if(bot!==false&&h-1-i<k.length)n=Math.max(n,k[h-1-i]);X.fillRect(x+n,y+i,w-2*n,1);}}
function cfPrints(at){const ink=CF_INK;   /* round frames (Sisi, 15 Dec 2026, picked them over arches and a bare wall) */
  at.forEach(([x,y],i)=>{const cx=x+16,cy=y+13;
    if(cfFine()){const c=cx+.5,d=cy+.5;fEll(c,d,14,14,ink);fEll(c,d,13.5,13.5,i?'#a8e0da':'#f4a7b9');fEll(c,d,11.5,11.5,'#fffdf7');fEll(c,d,11,11,'#fffdf7');if(i===0){fEll(c-.5,d+3.5,7,1.5,'#f4a7b9');fRRo(c-5,d-2,9,6.5,'#c69f72',2.5,'#a06c48',false,true);fRR(c-4.5,d-1.5,8,1,'#f6ead2',0);fRRo(c+3.5,d-.5,3,3,'#c69f72',1.5,'#a06c48');for(let k=0;k<3;k++)fRR(c-3+k*2.5,d-7+(k%2),.5,3,'#d9c4a3',.25);}else{fEll(c,d+4,9,1.5,'#a8e0da');fRRo(c-7,d-3,14,7,'#f6ead2',2,'#c69f72',true,false);fRR(c-6.5,d,13,1.5,'#f4a7b9',0);[c-4,c,c+4].forEach(px=>fEll(px,d-3.5,1.25,1.25,'#e8506c'));}return;}
    disc(cx,cy,14,ink);disc(cx,cy,13,i?'#a8e0da':'#f4a7b9');disc(cx,cy,11,'#fffdf7');
    if(i===0){const ux=cx-6,uy=cy-2;cfRR(ux,uy,10,8,'#c69f72',2,false,true);R(ux,uy,10,1,'#f6ead2');R(ux+10,uy+2,2,1,'#c69f72');R(ux+11,uy+2,1,3,'#c69f72');R(ux+10,uy+4,2,1,'#c69f72');
      ell(cx-1,uy+9,8,1,'#f4a7b9');for(let k=0;k<3;k++)R(ux+2+k*3,uy-5+(k%2),1,3,'#d9c4a3');}   /* a cup of coffee on a pink saucer */
    else{const kx=cx-8,ky=cy-2;cfRR(kx,ky,16,9,'#f6ead2',2,true,false);R(kx,ky+4,16,2,'#f4a7b9');R(kx,ky,16,2,'#fffdf7');ell(cx,ky+9,10,1,'#a8e0da');
      [kx+3,kx+8,kx+13].forEach(px=>{disc(px,ky-1,1,'#e8506c');});}});}   /* a strawberry cake on a mint plate */
function cafeUpperWall2(t,nt){const top=Math.min(-160,-RY-8),ink=CF_INK;
  /* (the two pendant lamps went on 15 Dec 2026: Sisi didn't like them) */
  if(nt>.05){X.globalAlpha=nt*.1;R(-10,top,CFW+20,-top,'#1e2440');X.globalAlpha=1;}
}
function cafeRoof(t){const sx=124,sw=84,sy=-30;   // the sign stands on the gable's roof edge
  R(sx,sy,sw,16,CF_INK);R(sx+1,sy+1,sw-2,14,'#a8744a');R(sx+3,sy+3,sw-6,10,'#3f6a46');R(sx+1,sy+1,sw-2,1,'#d29c68');
  const F={C:['###','#..','#..','#..','###'],O:['###','#.#','#.#','#.#','###'],F:['###','#..','##.','#..','#..'],E:['###','#..','##.','#..','###']};
  const ngt=skyState().night,lit=ngt>.2?'#ffe6a0':'#fff6e2';if(ngt>.2)cfGlow(sx+sw/2,sy+8,48,12,ngt*.28);   // at night the sign is lit
  let cx=sx+sw/2-13;for(const ch of 'COFFEE'){F[ch].forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')R(cx+x,sy+6+y,1,1,lit);}));cx+=4;}
  [[sx+8,sy+8],[sx+sw-12,sy+8]].forEach(([x,y])=>{R(x,y-1,4,3,'#fff6e2');R(x+4,y,1,1,'#fff6e2');});   // two little cups
  const cx0=30,cy0=-24;R(cx0,cy0,12,18,CF_INK);R(cx0+1,cy0+1,10,17,'#b8735a');for(let y=cy0+3;y<cy0+18;y+=3){R(cx0+1,y,10,1,'#9a5a46');R(cx0+((y/3)%2?3:7),y-2,1,2,'#9a5a46');}
  R(cx0-1,cy0-2,14,3,CF_INK);R(cx0,cy0-1,12,1,'#d8c8b0');
  for(let k=0;k<3;k++){const p=(t*.25+k/3)%1;X.globalAlpha=.55*(1-p);disc(cx0+6+Math.round(Math.sin(p*6+k)*3),cy0-4-Math.round(p*22),2+Math.round(p*3),'#ffffff');}X.globalAlpha=1;
}
function cafeWallC(){cfLowWall(CF_WR+7,CFW+7,CF_FA);}   // where the wing steps back: a short low wall facing you
// two little bay trees in pots by the door, the chalkboard sign by the steps, lavender along the edge, flower boxes at the foot
function drawBayTree(x,y){X.globalAlpha=.2;ell(x,y+1,6,1,'#5a4a3a');X.globalAlpha=1;
  R(x-4,y-7,9,8,CF_INK);R(x-3,y-6,7,6,'#c9714f');R(x-3,y-6,7,1,'#e08a62');R(x-4,y-8,9,2,CF_INK);R(x-3,y-8,7,1,'#a85a3e');R(x,y-14,1,6,'#7a4f33');
  disc(x,y-19,6,CF_INK);disc(x,y-19,5,'#3c8a3a');disc(x-1,y-20,4,'#4f9e43');disc(x-2,y-22,2,'#6cbc58');}
function drawSign(x,y){X.globalAlpha=.2;ell(x,y+1,8,1,'#5a4a3a');X.globalAlpha=1;
  R(x-7,y-16,15,16,CF_INK);R(x-6,y-15,13,14,'#2f3a32');R(x-6,y-15,13,1,'#a8744a');R(x-7,y-1,2,1,CF_INK);R(x+6,y-1,2,1,CF_INK);
  const ch='#efe9dc';R(x-3,y-12,7,1,ch);R(x-4,y-9,5,1,ch);R(x+2,y-9,2,2,'#d8a066');R(x-4,y-6,7,1,ch);R(x-4,y-4,4,1,'#f4a7b9');R(x+1,y-4,3,1,ch);}
function drawLavender(){const r=rng(9);R(-7,CF_FA+4,8,CFH-CF_FA-8,CF_INK);R(-6,CF_FA+5,6,CFH-CF_FA-10,'#a86a44');
  for(let y=CF_FA+4;y<CFH-6;y+=3){R(-5+Math.floor(r()*4),y-3,1,4,'#6f9e5a');R(-4+Math.floor(r()*4),y-4,1,2,r()<.5?'#9a82d8':'#b7a6ef');}}
function drawBistroTable(x,y,t){X.globalAlpha=.2;ell(x,y+1,11,2,'#5a4a3a');X.globalAlpha=1;
  R(x-1,y-9,3,9,CF_INK);R(x,y-9,1,8,'#6a8a6a');R(x-5,y-1,11,1,CF_INK);ell(x,y-11,13,4,CF_INK);ell(x,y-12,12,3,'#4f7a5a');ell(x,y-12,10,2,'#6f9e7a');R(x-7,y-14,8,1,'#9fc8a8');
  R(x+2,y-17,4,5,CF_INK);R(x+3,y-16,2,3,'#f2c94c');const f=Math.floor(t*6)%3;R(x+3,y-18-(f===1?1:0),2,2,'#fff3b0');   // a little lantern
  cfCup(x-6,y-12);cfSteamAt(x-6,y-15,t,9);}
// the parasol over it: cream and mint panels, a scalloped rim, seen a little from above; it stands above everyone's heads
function drawParasol(x,y,t){const cy=y-44,rx=25,ry=9;
  R(x,cy,1,30,'#d8d2c4');R(x+1,cy,1,30,'#a8a296');

  ell(x,cy+1,rx+1,ry+1,CF_INK);
  for(let k=0;k<8;k++){const a0=k/8*Math.PI*2,a1=(k+1)/8*Math.PI*2,c=k%2?'#fff6e2':'#7fbf8f';X.beginPath();X.moveTo(x+.5,cy-3);
    for(let u=a0;u<=a1+1e-6;u+=(a1-a0)/6)X.lineTo(Math.round(x+Math.cos(u)*rx),Math.round(cy+Math.sin(u)*ry));X.closePath();X.fillStyle=c;X.fill();}
  for(let k=0;k<16;k++){const u=k/16*Math.PI*2,px=Math.round(x+Math.cos(u)*rx),py=Math.round(cy+Math.sin(u)*ry);if(Math.sin(u)>-.2){R(px-1,py,3,2,CF_INK);R(px,py,1,1,k%2?'#7fbf8f':'#fff6e2');}}
  if(winterOn()){ell(x,cy-2,rx-9,ry-5,'#eef3f2');ell(x,cy-3,rx-10,ry-6,'#ffffff');}   /* December (18 Dec 2026): snow lies on it; it still stands above everyone's heads */
  R(x-1,cy-6,3,3,CF_INK);R(x,cy-5,1,1,'#f2c94c');}
// green metal bistro chairs on the terrace, the same shapes as the wooden ones inside
function drawBistroBack(cx,y){X.globalAlpha=.2;ell(cx,y+1,6,1,'#5a4a3a');X.globalAlpha=1;   // the terrace's rattan chairs (11 Dec): the same bistro chair, its own weave
  cf3RattanBack(cx,y-25,CF3_WEAVE_OUT,15);
  if(cx<CF_T3[0]){R(cx-7,y-25,15,4,CF_INK);for(let k=-6;k<7;k++)R(cx+k,y-24,1,2,k%4<2?'#d9483b':'#fff6e2');R(cx+5,y-22,3,8,CF_INK);R(cx+6,y-22,1,7,'#d9483b');}}   // a scarf someone forgot
function drawBistroFront(cx,y){cf3SeatFrontW(cx,y+1,CF3_WEAVE_OUT);}
// big leafy plants in terracotta pots (a café has a few)
function drawCafePlant(x,y){X.globalAlpha=.2;ell(x,y+1,7,1,'#5a4a3a');X.globalAlpha=1;
  R(x-5,y-9,11,10,CF_INK);R(x-4,y-8,9,8,'#c9714f');R(x-4,y-8,9,1,'#e08a62');R(x-5,y-10,11,2,CF_INK);
  [[-6,-18,'#3c8a3a'],[5,-17,'#3c8a3a'],[-2,-24,'#4f9e43'],[3,-26,'#4f9e43'],[-7,-26,'#4f9e43'],[0,-31,'#6cbc58'],[7,-23,'#4f9e43']].forEach(([dx,dy,c])=>{
    ell(x+dx,y+dy,5,3,CF_INK);ell(x+dx,y+dy,4,2,c);R(x+dx-2,y+dy-1,2,1,shade(c,.25));R(x+dx,y+dy,1,1,shade(c,-.25));});
  R(x,y-22,1,12,'#3c7a34');}
function cafeWindows(t,nt,wx){X.save();X.translate(136,0);cafeWindow(t,nt,wx);X.restore();}   // the window now sits in the bar's back wall, on the right
function cafeWindow(t,nt,wx){if(cfFine())return cf5Window(t,nt,wx);
  const x0=14,y0=6,w=68,h=29,night=nt>.5,dusk=nt>.2&&!night;
  R(x0,y0,w,h,night?'#26305a':dusk?'#f0b39a':'#a9daf2');R(x0,y0,w,8,night?'#1e2650':dusk?'#e8a090':'#98d0ee');
  if(night)[[20,9],[33,8],[52,10],[70,8],[76,12]].forEach(([x,y])=>R(x,y,1,1,'#fffdf7'));
  else{disc(64,11,3,'#ffffff');disc(68,12,3,'#ffffff');disc(60,13,2,'#ffffff');R(58,14,13,2,'#ffffff');}
  const tr=night?'#2f5a3a':'#4f9e43',tl=night?'#3c6a46':'#6cbc58',hd=night?'#24462c':'#3c8a3a';
  R(34,22,3,10,night?'#4a3a30':'#7a4f33');disc(35,18,7,hd);disc(34,17,6,tr);disc(32,15,3,tl);   // a round tree
  for(let x=x0;x<x0+w;x+=5){disc(x+2,29,3,hd);disc(x+1,28,2,tr);}   // the hedge
  R(x0,30,w,h-24,night?'#2f5a38':'#7dc46c');R(x0,30,w,1,night?'#3a6a44':'#8fd17c');
  if(winterOn()){const sn=night?'#9f9ca2':'#cfd6da';   /* December: snow outside too (window snow grey-white, so it doesn't read as the frame) */
    R(x0,30,w,h-24,sn);R(32,11,5,1,sn);R(31,12,7,1,sn);for(let x=x0;x<x0+w;x+=5)R(x,26+((x*3)%2),4-((x>>2)%2),1,sn);}
  if(wx==='rain'||wx==='storm')for(let i=0;i<12;i++){const x=x0+2+(i*17)%w,yy=y0+(t*(8+(i%3)*3)+i*9)%h;X.globalAlpha=.3;R(x,Math.max(y0,yy-5),1,Math.min(5,yy-y0),'#e8f6fc');X.globalAlpha=.85;R(x,yy,1,2,'#e8f6fc');X.globalAlpha=1;}
  if(wx==='snow')for(let i=0;i<14;i++){const x=x0+((i*13+Math.floor(t*3+i))%w),yy=y0+((t*7+i*7)%h);R(x,yy,1,1,'#ffffff');}
  X.globalAlpha=.25;for(let k=0;k<9;k++)R(x0+4+k,y0+12-k,1,2,'#ffffff');X.globalAlpha=1;   // a glint on the glass
  // the white frame with its cross, the sill
  R(x0-3,y0-3,w+6,3,CF_INK);R(x0-3,y0+h,w+6,3,CF_INK);R(x0-3,y0-3,3,h+6,CF_INK);R(x0+w,y0-3,3,h+6,CF_INK);
  R(x0-2,y0-2,w+4,1,'#ffffff');R(x0-2,y0+h+1,w+4,1,'#ffffff');R(x0-2,y0-2,1,h+4,'#ffffff');R(x0+w+1,y0-2,1,h+4,'#ffffff');
  R(x0+w/2-1,y0,3,h,CF_INK);R(x0+w/2,y0,1,h,'#ffffff');R(x0,y0+12,w,3,CF_INK);R(x0,y0+13,w,1,'#ffffff');
  R(x0-5,y0+h+3,w+10,3,CF_INK);R(x0-4,y0+h+3,w+8,2,'#ffffff');R(x0-4,y0+h+4,w+8,1,'#e4dccd');
  // pink curtains, tied back with a yellow band
  [[x0-9,1],[x0+w+9,-1]].forEach(([cx,d])=>{for(let y=y0-4;y<y0+h+2;y++){const wd=y<y0+16?Math.round(9-(y-y0+4)/20*4):Math.round(5+(y-y0-16)/3),x=d>0?cx:cx-wd;
      R(x,y,wd,1,'#f4b3bb');R(x,y,1,1,CF_INK);R(x+wd-1,y,1,1,CF_INK);for(let k=2;k<wd-1;k+=3)R(d>0?x+k:x+wd-1-k,y,1,1,'#e091a0');R(d>0?x+1:x+wd-2,y,1,1,'#fbd3d8');
      if(y===y0+h+1)R(x,y,wd,1,CF_INK);}
    R(d>0?cx:cx-6,y0+15,6,2,'#f2c94c');R(d>0?cx:cx-6,y0+15,6,1,'#ffe08a');});
  R(x0-10,y0-6,w+20,2,'#8a5a36');R(x0-11,y0-7,3,4,CF_INK);R(x0+w+8,y0-7,3,4,CF_INK);   // the rod
}
// the wall behind the bar: the chalkboard menu, one shelf of jars and one of cups, two lamps over the counter
const CF_LAMPX=[76,140];
function cafeBarWall(){X.save();X.beginPath();X.rect(34,3,43,35);X.clip();X.translate(-72,0);cafeBarWall0();X.restore();}   // the chalkboard menu, left of the machine
function cafeBarWall0(){if(cfFine())return cf5BarWall0();
  const bx=106,by=4,T=cfTh();cfRR(bx,by,42,32,CF_INK,4);cfRR(bx+1,by+1,40,30,T.trim,3);cfRR(bx+3,by+3,36,26,'#fffdf7',2);   /* a light menu board (Sisi, 16 Dec 2026: cleaner, no dark slate) */
  const ch=T.ink;R(bx+11,by+6,20,2,ch);   // MENU
  R(bx+6,by+12,5,4,ch);R(bx+11,by+13,1,2,ch);R(bx+7,by+12,3,1,'#a8744a');R(bx+5,by+16,7,1,'#d8a066');   // a cup
  [11,8,10].forEach((w,i)=>R(bx+15,by+12+i*3,w,1,ch));
  R(bx+6,by+22,5,2,'#8e3f8e');R(bx+7,by+21,2,1,'#ffd84a');R(bx+15,by+22,9,1,ch);   // the acai bowl
  R(bx+28,by+12,7,3,'#d8a066');R(bx+28,by+12,1,3,'#4a2e20');R(bx+34,by+12,1,3,'#4a2e20');R(bx+27,by+17,9,1,ch);   // pain au chocolat
  R(bx+28,by+21,7,3,'#9a6438');R(bx+30,by+20,3,1,'#ffe27a');R(bx+27,by+26,8,1,ch);   // banana bread
  // two shelves
  [17,31].forEach(y=>{R(160,y,44,3,CF_INK);R(161,y,42,2,'#b07a4a');R(161,y,42,1,'#d29c68');});
  [[162,'#f4a7b9',8],[171,'#fffdf7',7],[180,'#9fc4ef',9],[190,'#f2d16b',7],[198,'#b8e0a8',6]].forEach(([x,c,h])=>{R(x,17-h,7,h,CF_INK);R(x+1,18-h,5,h-2,c);R(x+1,18-h,1,h-2,'#ffffff');R(x,16-h,7,1,CF_INK);});
  [[163,'#fffdf7'],[174,'#f4a7b9'],[185,'#fffdf7'],[196,'#9fc4ef']].forEach(([x,c])=>{R(x,25,7,6,CF_INK);R(x+1,26,5,4,c);R(x+7,26,2,3,CF_INK);});
}
function cafeLamps(nt){CF_LAMPX.forEach(x=>{const y=54;R(x,-7,1,y-5+7,CF_INK);
  R(x-5,y-3,11,1,CF_INK);R(x-6,y-2,13,5,CF_INK);R(x-5,y-2,11,4,'#6cbc8a');R(x-5,y-2,11,1,'#9fdcb0');R(x-3,y-3,7,1,CF_INK);
  R(x-4,y+3,9,1,nt>.2?'#fff3b0':'#f2e2b0');});}
// two brass wall lamps with cream shades: one between the window and the menu, one beside the cup shelf
const CF_SCONCE=[];
function cafeClock(){const x=16,y=12,d=new Date(),h=(d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,m=d.getMinutes()/60*Math.PI*2;
  disc(x,y,6,CF_INK);disc(x,y,5,'#fffdf7');R(x,y-4,1,1,CF_INK);R(x+4,y,1,1,CF_INK);R(x,y+4,1,1,CF_INK);R(x-4,y,1,1,CF_INK);
  for(let i=1;i<=4;i++)R(Math.round(x+Math.sin(m)*i),Math.round(y-Math.cos(m)*i),1,1,CF_INK);for(let i=1;i<=2;i++)R(Math.round(x+Math.sin(h)*i),Math.round(y-Math.cos(h)*i),1,1,'#c9714f');R(x,y,1,1,CF_INK);}
function cafeSconces(nt){CF_SCONCE.forEach(([x,y])=>{R(x-1,y,3,5,CF_INK);R(x,y+1,1,3,'#d8b05a');R(x,y-2,1,2,CF_INK);
  R(x-4,y-6,9,5,CF_INK);R(x-3,y-5,7,3,nt>.2?'#ffe6a8':'#f6ecd4');R(x-3,y-5,7,1,'#fffdf7');R(x-2,y-1,5,1,nt>.2?'#ffd37a':'#e8dcc0');});}
// fairy lights round the patio's rim: little wooden posts along the edge of the stones, a sagging string between them
const CF_TR=120;   // the terrace's right edge: beyond it a planted bed runs along the café's front
// a puffy cushion: rounded corners, light top-left edge, a darker crescent at the bottom, a tuft dimple
function cfCushion(x,y,w,h,c){const hl=shade(c,.22),dk=shade(c,-.22);
  R(x+1,y,w-2,1,CF_INK);R(x,y+1,w,h-2,CF_INK);R(x+1,y+h-1,w-2,1,CF_INK);R(x+1,y+1,w-2,h-2,c);
  [[1,1],[w-2,1],[1,h-2],[w-2,h-2]].forEach(([a,b])=>R(x+a,y+b,1,1,CF_INK));
  R(x+2,y+1,w-5,1,hl);R(x+1,y+2,1,h-5,hl);R(x+2,y+h-2,w-4,1,dk);R(x+w-2,y+3,1,h-5,dk);R(x+(w>>1),y+(h>>1),1,1,dk);R(x+(w>>1)-1,y+(h>>1)-1,1,1,shade(c,-.1));}
function cfCup(x,y){R(x-4,y+2,9,2,'#9a7a64');R(x-3,y+2,7,1,'#f1ece0');   // small things get a light outline, so they step back (Sisi, 8 Dec 2026). A cup on its saucer, big enough to read next to a figure
  R(x-3,y-3,7,6,'#9a7a64');R(x-2,y-2,5,4,'#fffdf7');R(x-2,y-2,5,1,'#8a5a36');R(x+1,y-1,2,3,'#d9c4a3');R(x+4,y-2,2,1,'#9a7a64');R(x+5,y-1,1,2,'#9a7a64');R(x+4,y+1,1,1,'#9a7a64');}
// steam from a cup: two soft wisps that rise, sway and fade
function cfSteamAt(x,y,t,s){for(let k=0;k<2;k++){const p=(t*.45+s*.37+k*.5)%1;X.globalAlpha=.5*(1-p);R(x+Math.round(Math.sin(p*5+s+k*2)),y-Math.round(p*6),1,3,'#ffffff');}X.globalAlpha=1;}
// the window seat: three cushions leaning on the wainscot, a long seat cushion on a box of white-painted slats
function drawWinBenchSeat(x0,x1){R(x0,60,x1-x0,7,CF_INK);R(x0+1,61,x1-x0-2,5,'#e8825a');R(x0+1,61,x1-x0-2,1,'#f6a47c');R(x0+1,65,x1-x0-2,1,'#c9673f');
  R(x0,66,x1-x0,11,CF_INK);R(x0+1,66,x1-x0-2,10,'#c99a6a');for(let x=x0+12;x<x1-4;x+=13){R(x,67,1,8,'#a8744a');R(x+1,67,1,8,'#dcb282');}R(x0+1,66,x1-x0-2,1,'#e0b888');R(x0+1,75,x1-x0-2,1,'#9a6638');}
// the snug's window seat under the right window: the same bench, cushions in sage, terracotta and cream
function drawWinBench2(){X.globalAlpha=.2;R(307,77,74,2,'#7a4a2a');X.globalAlpha=1;
  cfCushion(311,46,20,15,'#a6d38f');cfCushion(334,44,20,17,'#d8845e');cfCushion(356,46,21,15,'#f6e7c8');drawWinBenchSeat(306,382);}
function drawWinBench(){
  X.globalAlpha=.2;R(11,77,74,2,'#7a4a2a');X.globalAlpha=1;
  cfCushion(15,45,20,16,'#f2c94c');cfCushion(38,47,19,14,'#f4a7b9');cfCushion(59,44,21,17,'#8fc4e8');
  drawWinBenchSeat(10,86);}
function drawBenchFront(x){g.save();g.beginPath();g.rect(x-9,60,19,17);g.clip();if(x>200)drawWinBenchSeat(306,382);else drawWinBenchSeat(10,86);g.restore();}   // over a sitter's lap
// the community table: a long wooden table, a bench behind it; two cups, a jar of flowers, a slice of cake, a candle
function drawLongBench(){const {x0,x1,y}=CF_LONG;   // the bench behind the long table: a thick plank on four legs
  R(x0+3,y-19,x1-x0-6,6,CF_INK);R(x0+4,y-18,x1-x0-8,4,'#d8ae78');R(x0+4,y-18,x1-x0-8,1,'#f0d0a0');R(x0+4,y-15,x1-x0-8,1,'#c0915e');
  for(let x=x0+30;x<x1-10;x+=34)R(x,y-17,1,2,'#c0915e');
  [x0+6,x1-9].forEach(x=>{R(x,y-13,3,3,CF_INK);R(x+1,y-13,1,2,'#a8744a');});}
// the long community table (Sisi: a centrepiece, not furniture against the wall): light oak, three planks along it with
// staggered joints and a little grain, a thick front edge, four square legs with a stretcher; its shadow falls down-right
function drawLongTable(t){const {x0,x1,y}=CF_LONG,w=x1-x0;   // a farmhouse table: rounded corners, a linen runner, turned legs
  X.globalAlpha=.2;R(x0+5,y+12,w,3,'#3a2418');X.globalAlpha=1;
  // 11 Dec (Sisi: "doesn't look finished"): three light oak planks with seams and staggered joints instead of loose grain
  // dashes, a lit far edge, end grain, turned legs outlined and shaded on both sides
  [x0+4,x1-9].forEach(x=>{R(x,y+1,5,12,CF_INK);R(x+1,y+1,3,11,'#caa476');R(x+1,y+1,1,11,'#dab78c');R(x+3,y+1,1,11,'#bc966c');R(x,y+5,5,1,CF_INK);R(x,y+9,5,1,CF_INK);});   // turned legs with two beads
  R(x0+1,y-12,w-2,1,CF_INK);R(x0,y-11,w,11,CF_INK);R(x0+1,y-11,w-2,11,'#dab78c');
  R(x0+2,y-11,w-4,1,'#f6ead2');R(x0+1,y-10,1,9,'#f6ead2');R(x1-2,y-10,1,9,'#caa476');
  R(x0+2,y-8,w-4,1,'#c69f72');R(x0+2,y-3,w-4,1,'#c69f72');R(x0+38,y-10,1,2,'#c69f72');R(x0+71,y-2,1,2,'#c69f72');R(x0+20,y-2,1,2,'#c69f72');   // seams and joints
  R(x0+10,y-8,w-20,5,'#c96f6f');R(x0+11,y-7,w-22,3,'#f6ead2');R(x0+11,y-7,w-22,1,'#fffdf7');   // the linen runner: one strip with a red border (Vera: the stitch read as dashes)
  R(x0,y,w,3,CF_INK);R(x0+1,y,w-2,2,'#caa476');R(x0+1,y,w-2,1,'#dab78c');R(x0+1,y,1,2,'#bc966c');R(x1-2,y,1,2,'#bc966c');
  [[x0+16,y-5],[x0+66,y-6],[x0+94,y-5]].forEach(([x,yy],i)=>{cfCup(x,yy);cfSteamAt(x,yy-3,t,i+3);});
  {const jx=x0+41;[[jx-1,-17,'#f4a7b9'],[jx+3,-18,'#fffdf7'],[jx+5,-15,'#f2d16b']].forEach(([x,dy,c])=>cf3Spr(x,y+dy,['.c.','cdc','.c.','.g.','.g.'],{c,d:c==='#f2d16b'?'#c99b5c':'#f2d16b',g:'#4f9e43'}));
   cf3Spr(jx,y-12,['kkkkkk','kwaask','kwaask','kwaask','kwaask','kwaask','.kkkk.'],{k:CF_INK,w:'#ffffff',a:'#a8e0da',s:'#cfd6da'});}   // a jar of flowers (11 Dec: real little flowers, not dark blobs)
  {const px=x0+50;R(px,y-11,11,6,CF_INK);R(px+1,y-10,9,4,'#f1ece0');R(px+2,y-9,5,1,'#8a8478');R(px+2,y-7,7,1,'#b8b2a4');R(px+8,y-9,1,1,'#8a8478');}   // today's paper
  cf3Spr(x0+76,y-10,['...r...','..kkk..','.kFFFk.','.kCCCk.','kkkkkkk','kwwwwwk','.kkkkk.'],{k:CF_INK,r:'#d9483b',F:'#f6ead2',C:'#8a5a36',w:'#fffdf7'});   // a slice of cake on a plate
  const f=Math.floor(t*6)%3;const kx=x0+26;R(kx,y-9,5,6,CF_INK);R(kx+1,y-8,3,4,'#e8b06a');R(kx+1,y-8,3,1,'#f4d29a');R(kx+2,y-11-(f===1?1:0),1,2,'#ffb347');R(kx+2,y-10,1,1,'#fff3b0');   // a candle in an amber jar
}
// the coffee bar against the right wall: the cake case, Ida, the espresso machine, a milk jug and the bell
function drawCakeCase(){const x=106,y=60;
  R(x+1,y,32,1,CF_INK);R(x,y+1,34,26,CF_INK);R(x+1,y+1,32,17,'#e6f4f8');R(x+1,y+9,32,1,'#c9d4dc');   // glass, a shelf
  R(x+3,y+4,9,4,'#fffdf7');R(x+3,y+4,9,1,'#f3efe6');R(x+4,y+5,2,2,'#e8a0b0');R(x+8,y+5,2,2,'#e8a0b0');   // a roll cake
  R(x+14,y+3,8,5,'#6a3a24');R(x+14,y+3,8,1,'#f3e4c6');R(x+17,y+2,2,1,'#d9483b');   // chocolate cake with a cherry
  R(x+24,y+5,8,3,'#d8a066');R(x+24,y+4,8,1,'#d9483b');   // a berry tart
  [[x+3,'#f2d16b'],[x+8,'#f2d16b']].forEach(([cx,c])=>{R(cx,y+13,4,4,c);R(cx,y+12,2,1,c);R(cx,y+16,4,1,'#d8a066');});   // cheesecake
  R(x+15,y+13,4,4,'#c98a4a');R(x+15,y+11,4,2,'#f4a7b9');R(x+21,y+13,4,4,'#c98a4a');R(x+21,y+11,4,2,'#fffdf7');   // cupcakes
  [[x+27,y+13,'#e8a84a'],[x+28,y+15,'#d8943a']].forEach(([cx,cy,c])=>{R(cx,cy,5,2,c);R(cx,cy,5,1,shade(c,.2));});   // croissants
  X.globalAlpha=.5;R(x+2,y+2,1,6,'#ffffff');R(x+3,y+2,1,2,'#ffffff');X.globalAlpha=1;
  R(x+1,y+18,32,8,'#f3e4c6');R(x+1,y+18,32,1,'#fffdf7');R(x+1,y+25,32,1,'#d9c9ad');}
function drawCafeCounter(t){X.save();X.translate(CF_BX,0);drawCafeCounter0(t);X.restore();}
function drawCafeCounter0(t){
  const x0=104,x1=224;
  R(x0,84,x1-x0,6,CF_INK);R(x0+1,85,x1-x0-1,4,'#e8c48e');R(x0+1,85,x1-x0-1,1,'#f6dcaa');R(x0+1,88,x1-x0-1,1,'#cfa46c');
  R(x0+1,90,x1-x0-1,21,CF_INK);R(x0+2,90,x1-x0-3,20,'#c99a6a');for(let x=x0+9;x<x1-4;x+=11){R(x,92,1,16,'#b07a4a');R(x+1,92,1,16,'#dcb282');}R(x0+2,108,x1-x0-3,2,'#9a6638');
  R(x0+2,90,x1-x0-3,2,'#a6d38f');R(x0+2,90,x1-x0-3,1,'#c0e4ac');   // a mint band under the top
  // her name on a little green board, under her
  R(136,95,44,9,CF_INK);R(137,96,42,7,'#4f8a44');R(137,96,42,1,'#6cbc58');
  {const F={C:['###','#..','#..','#..','###'],A:['.#.','#.#','###','#.#','#.#'],F:['###','#..','##.','#..','#..'],E:['###','#..','##.','#..','###'],I:['#','#','#','#','#'],D:['##.','#.#','#.#','#.#','##.']};
   let cx=140;for(const ch of 'CAFE IDA'){if(ch===' '){cx+=3;continue;}const f=F[ch];f.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')R(cx+x,97+y,1,1,'#fff6e2');}));cx+=f[0].length+1;}}
  drawCakeCase();
  // the espresso machine: one group head with its handle, a steam wand, a cup warming on top
  const ex=184,ey=64;R(ex,ey,21,22,CF_INK);R(ex+1,ey+1,19,20,'#c9ccd6');R(ex+1,ey+1,19,2,'#eceef4');R(ex+18,ey+3,2,17,'#9a9eac');R(ex+3,ey+5,4,3,'#fffdf7');
  R(ex+7,ey+9,6,3,CF_INK);R(ex+12,ey+10,8,2,CF_INK);R(ex+18,ey+9,2,1,'#5a4a3a');R(ex+8,ey+15,5,5,CF_INK);R(ex+9,ey+16,3,3,'#fffdf7');R(ex+9,ey+16,3,1,'#a8744a');R(ex+2,ey+19,17,1,'#7a7e8c');
  R(ex-2,ey+6,1,10,'#c9ccd6');R(ex-3,ey+15,2,1,'#c9ccd6');R(ex+4,ey-4,5,4,CF_INK);R(ex+5,ey-3,3,2,'#fffdf7');R(ex+13,ey-3,4,3,'#d8a84a');R(ex+13,ey-3,4,1,CF_INK);
  if(cfOrd)for(let k=0;k<3;k++){const q=(t*1.6+k*.33)%1;X.globalAlpha=.75*(1-q);R(ex+9+Math.round(Math.sin(q*6+k)*2),ey+12-Math.round(q*14),2,2,'#ffffff');}X.globalAlpha=1;   // making your order
  const p=cfSteam%3.2;if(p<1.4){X.globalAlpha=Math.max(0,.7-p*.5);R(ex-4,ey+10-Math.round(p*8),2,2,'#ffffff');R(ex-4+Math.round(Math.sin(p*5)),ey+7-Math.round(p*9),2,2,'#ffffff');X.globalAlpha=1;}
  R(208,78,6,7,CF_INK);R(209,79,4,6,'#fffdf7');R(209,79,4,1,'#cfe8f0');   // a milk jug
  R(216,81,6,4,CF_INK);R(217,81,4,3,'#e8b84a');R(218,80,2,1,CF_INK);   // the bell
  R(142,77,7,9,CF_INK);R(143,78,5,7,'#cfe8f0');R(144,81,3,3,'#f2c94c');R(143,78,5,1,'#ffffff');R(144,80,1,1,'#e8b84a');   // a tip jar with a few coins
  R(166,70,7,15,CF_INK);R(167,71,5,13,'#4a4a56');R(167,71,1,13,'#6a6a78');R(165,64,9,7,CF_INK);R(166,65,7,5,'#d8eef4');R(166,67,7,3,'#6a3a22');R(167,67,1,1,'#8a5a36');R(169,78,3,2,'#c9ccd6');   // the grinder
  [0,3,6].forEach(k=>{R(173,82-k,8,4,CF_INK);R(174,83-k,6,2,'#fffdf7');});   // cups stacked by the machine
}
function drawStool(x,y){if(cfFine())return cf5Stool(x,y);X.globalAlpha=.2;ell(x,y+1,6,1,'#7a4a2a');X.globalAlpha=1;
  R(x,y-12,2,12,'#3a3440');R(x-4,y-5,10,1,'#6a6476');R(x-4,y-1,10,1,CF_INK);ell(x+1,y-13,6,2,CF_INK);ell(x+1,y-14,5,1,'#f4a7b9');R(x-3,y-15,6,1,'#fde4d0');}
// the café cat asleep in her basket by the door
// the cat, curled up asleep: pixel art on whole pixels (Vera: half-pixel ellipses blurred her into a roast); orange with
// darker stripes, her head on her paws at the left, her tail round the front
const CF_CAT_ART=['..k..k............','.kOkkOk..kkkkkk...','.kOOOOk.kOOoOOOkk.','kOOOOOOkOOOoOOoOOk','kOkkOOOOOoOOOoOOOk','kOOOpOOOOoOOOoOOOk','.kOOOOkLLLLLLLLLLk','..kkkkkkkkkkkkkkk.'];
const CF_CAT_PAL={k:'#2a2430',O:'#f39a3a',o:'#c8651e',L:'#ffc27a',p:'#e8506c'};
function drawCatBed(x,y,t){X.globalAlpha=.2;ell(x,y+1,14,2,'#7a4a2a');X.globalAlpha=1;
  ell(x,y-3,14,5,CF_INK);ell(x,y-3,13,4,'#7a4a2a');ell(x,y-4,11,3,'#f6e7c8');for(let k=-11;k<=11;k+=3)R(x+k,y,1,1,'#5a3420');   // a walnut basket with a cream cushion
  CF_CAT_ART.forEach((r,yy)=>[...r].forEach((ch,xx)=>{if(CF_CAT_PAL[ch])R(x-9+xx,y-12+yy,1,1,CF_CAT_PAL[ch]);}));
  if(Math.sin(t*1.6)>0)R(x+1,y-10,4,1,CF_CAT_PAL.L);   // she breathes: now and then a soft light along her back
  if((t%5)<.5){R(x+8,y-12,3,3,CF_INK);R(x+9,y-11,1,2,CF_CAT_PAL.O);R(x+9,y-12,1,1,CF_CAT_PAL.o);}   // and flicks her tail
  const z=(t*.5)%2;if(z<1){X.globalAlpha=1-z;const a=x-14,c=y-18-Math.round(z*5);R(a,c,4,1,'#6a6476');R(a+2,c+1,1,1,'#6a6476');R(a+1,c+2,1,1,'#6a6476');R(a,c+3,4,1,'#6a6476');X.globalAlpha=1;}}   // a sleepy Z, drifting up
function drawRoundTable(x,y,t){if(cfFine())return cf5RoundTable(x,y,t);
  X.globalAlpha=.2;ell(x,y+1,12,2,'#7a4a2a');X.globalAlpha=1;
  cf3RoundTop(x,y);
  cf3Spr(x-11,y-22,['....kk.....','...kbbk....','..kkkkkk.k.','.kbwbbbbkbk','kbwbbbbbkk.','kbbbbbbbk..','.kbbbbbk...','..kkkkk....'],{k:CF_INK,b:'#7fb2e8',w:'#eef3f2'});   // a teapot: lid knob, spout on the right (Vera: it read as a tablet)
  cf3Spr(x+5,y-17,['...r...','..kkk..','.kFFFk.','.kCCCk.','kkkkkkk','kwwwwwk','.kkkkk.'],{k:CF_INK,r:'#d9483b',F:'#f6ead2',C:'#8a5a36',w:'#fffdf7'});   // a slice of cake on a closed plate
  cfSteamAt(x-1,y-21,t,8);}
// the table for two: a round marble table, a rose in a bud vase, a candle, two cups; two wooden chairs
function drawLoveTable(x,y,t){if(cfFine())return cf5LoveTable(x,y,t);
  X.globalAlpha=.2;ell(x,y+1,12,2,'#7a4a2a');X.globalAlpha=1;
  cf3RoundTop(x,y);
  R(x-2,y-21,3,7,CF_INK);R(x-1,y-20,1,6,'#cfe8f0');R(x-1,y-25,1,4,'#4f9e43');R(x,y-23,2,1,'#4f9e43');R(x-2,y-28,3,3,'#d9483b');R(x-1,y-28,1,1,'#ff8a8a');
  R(x+4,y-20,3,6,CF_INK);R(x+5,y-19,1,5,'#fffdf7');const f=Math.floor(t*7)%3;R(x+5,y-22-(f===1?1:0),1,2,'#ffb347');R(x+5,y-21,1,1,'#fff3b0');
  [x-13,x+7].forEach(cx=>cf3Spr(cx,y-18,['kkkkkk..','kwwwdkkk','kwwwdk.k','kwwwdkkk','.kkkk...','kSSSSSk.','.kkkkk..'],{k:'#8a5a36',w:'#fffdf7',d:'#d9c4a3',S:'#eef3f2'}));   // two small cups on saucers, well inside the rim (Vera: the big ones looked like toys)
  cfSteamAt(x-9,y-20,t,5);cfSteamAt(x+11,y-20,t,6);}
// the café chairs (Sisi: the big wooden boxes had to go): classic bentwood chairs, dark wood, a round back with a little
// ring in it, a woven cane seat, thin legs with a ring between them
const CF_CH_BACK=['...kkkkk...','..kwwwwwk..','.kwkkkkkwk.','.kwk...kwk.','.kwk.k.kwk.','.kwkkwkkwk.','.kwk.k.kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.'];
const CF_CH_PAL={k:'#2a2430',w:'#b8824e'};
function drawCafeChairBack(cx,y){X.globalAlpha=.2;ell(cx,y+1,6,1,'#5a3a2a');X.globalAlpha=1;
  CF_CH_BACK.forEach((r,j)=>[...r].forEach((c,i)=>{if(CF_CH_PAL[c])R(cx-5+i,y-25+j,1,1,CF_CH_PAL[c]);}));R(cx-3,y-24,3,1,'#dca870');
  if(cx===CF_LOVE[0]-23){R(cx-5,y-26,11,4,CF_INK);R(cx-4,y-25,9,2,'#c98a4a');R(cx-4,y-25,9,1,'#e0aa6a');R(cx-5,y-22,4,10,CF_INK);R(cx-4,y-22,2,9,'#b87a3e');R(cx+2,y-22,4,7,CF_INK);R(cx+3,y-22,2,6,'#b87a3e');}}   // someone's coat over the back
function drawCafeChair(cx,y){drawCafeChairBack(cx,y);drawSeatFront(cx,y);}   // y: the sitter's feet; the back, the seat and the legs, seen from the front
// someone on a chair: the seat's front edge and the two front legs go over their lap, so you see them sitting on it
function drawSeatFront(cx,y){R(cx-6,y-10,13,4,CF_INK);for(let k=-5;k<=5;k++){R(cx+k,y-9,1,2,(k+cx)%2?'#d8b46a':'#c49a50');}R(cx-5,y-9,11,1,'#e8c884');   // the cane seat
  R(cx-5,y-6,1,6,CF_INK);R(cx+5,y-6,1,6,CF_INK);R(cx-3,y-6,1,5,'#8a5a34');R(cx+3,y-6,1,5,'#8a5a34');R(cx-5,y-3,11,1,'#8a5a34');}
// the record player on a low cabinet against the right wall, two little speakers, a crate of records; it turns while music plays
function cfRecCol(){return (CF_RECS.find(r=>r[0]===cfRec)||CF_RECS[0])[2];}
function drawRecord(t){const x=CF_REC.x,y=CF_REC.y,on=typeof Lofi!=='undefined'&&Lofi.on;
  X.globalAlpha=.2;R(x-17,y,34,2,'#7a4a2a');X.globalAlpha=1;
  R(x-16,y-20,33,20,CF_INK);R(x-15,y-19,31,18,'#c99a6a');R(x-15,y-19,31,1,'#e0b888');R(x-15,y-11,31,1,'#a8744a');[[-8,-15],[7,-15],[-8,-6],[7,-6]].forEach(([a,b])=>R(x+a,y+b,3,1,'#7a4a2a'));R(x-14,y,2,1,CF_INK);R(x+12,y,2,1,CF_INK);
  [x-15,x+9].forEach(sx=>{R(sx,y-33,7,13,CF_INK);R(sx+1,y-32,5,11,'#e0b888');R(sx+1,y-30,5,5,'#5a4a3a');R(sx+2,y-24,3,1,'#5a4a3a');});
  R(x-8,y-26,17,6,CF_INK);R(x-7,y-25,15,4,'#3a3440');R(x-6,y-26,10,2,'#1d1a22');R(x-2,y-26,2,1,cfRecCol());
  if(on){const a=Math.floor(t*6)%4;R(x-6+[1,8,8,1][a],y-26+[0,0,1,1][a],1,1,'#6a6476');}
  R(x+5,y-29,1,4,'#c9ccd6');R(x+3,y-27,3,1,'#c9ccd6');
  if(on){const k=(t*.8)%1;X.globalAlpha=1-k;const nx=x+Math.round(Math.sin(t*2)*2),ny=y-37-Math.round(k*10);R(nx,ny,1,3,CF_INK);R(nx-2,ny+2,2,2,CF_INK);X.globalAlpha=1;}}
function drawRecCrate(){const x=205,y=265;R(x-8,y-13,17,13,CF_INK);
  [['#e8a060',-6],['#4fb3e8',-3],['#58a84a',1],['#c98a4a',4]].forEach(([c,dx],i)=>{R(x+dx,y-18+(i%2),4,6,CF_INK);R(x+dx,y-17+(i%2),3,5,c);});
  R(x-7,y-12,15,11,'#b07a4a');R(x-7,y-12,15,1,'#d29c68');R(x-7,y-7,15,1,'#8a5a36');}
// Ida's day (Sisi, 7 Dec 2026: "Ida should move now and then, e.g. clean a table"): by the clock, so everyone in the café
// sees the same: every 90 s she wipes the counter once, and once she comes out from behind it, walks to one of the
// tables (a different one each time), wipes it and goes back.
// She stands right behind the table, the top hides her legs, and her right hand on the cloth goes round in small circles
// (Sisi, 8 Dec 2026: a lone rectangle sliding to and fro looked odd).
// `w` is the middle of the spot her cloth goes round on, on the table's top, `a` how far it goes to and fro (Sisi, 12 Dec 2026:
// at the long table the cloth hung in the air beside the table: the cloth now always lies on a table top, her arm reaches it).
const IDA_TRIPS=[{to:[CF_TA[0]+4,CF_TA[1]-6],w:[CF_TA[0]+3,CF_TA[1]-11],a:3,via:[[100,136],[62,150]]},   // the long table: she wipes it from its end, not standing on it (Sisi)
  {to:[CF_LOVE[0]+4,CF_LOVE[1]-6],w:[CF_LOVE[0]+3,CF_LOVE[1]-11],a:3,via:[[150,136],[150,222],[178,236]]},
  {to:[CF_T2[0]+4,CF_T2[1]-6],w:[CF_T2[0]+3,CF_T2[1]-11],a:3,via:[[150,138]]},
  {to:[CF_T3[0]+5,CF_T3[1]-6],w:[CF_T3[0]+3,CF_T3[1]-10],a:2,via:[[100,136],[116,222],[116,300],[CF_DX,CFH-10],[CF_DX,CFH+14]]}];
const IDA_CYC=90,IDA_SP=24,IDA_WIPE=7;
function idaPath(k){return [[CF_IDA.x,CF_IDA.y],[CF_BARGAP,CF_IDA.y],[CF_BARGAP,124],...IDA_TRIPS[k].via,IDA_TRIPS[k].to];}
function idaAlong(P,d){for(let i=1;i<P.length;i++){const [ax,ay]=P[i-1],[bx,by]=P[i],l=Math.hypot(bx-ax,by-ay);
  if(d<=l||i===P.length-1){const u=l?clamp(d/l,0,1):1;return {x:ax+(bx-ax)*u,y:ay+(by-ay)*u,dx:bx-ax,dy:by-ay};}d-=l;}return {x:P[0][0],y:P[0][1],dx:0,dy:0};}
// While you talk to her she stays right where she is (Sisi, 7 Dec: no hopping back to the bar); afterwards she walks back
// to the bar herself and takes up her rounds again with the next one.
let idaHold=null,idaRet=null,idaSkip=false;
function idaRetState(){const P=idaRet.P;let len=0;for(let i=1;i<P.length;i++)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
  const d=(Date.now()/1000-idaRet.t0)*IDA_SP;if(d>=len)return null;const p=idaAlong(P,d),x=Math.round(p.x),y=Math.round(p.y);
  return {x,y,out:x<CF_BARGAP||y>CF_IDA.y,walk:true,back:p.dy<-.5};}
function idaState(){
  if(!idaP.hidden||idaBusy){if(!idaHold){const c=(idaRet&&idaRetState())||idaClock();idaHold={x:c.x,y:c.y,out:c.out,walk:false,back:false,wipe:null,sit:c.sit,away:c.away};idaRet=null;}return idaHold;}
  if(idaHold){if(idaHold.out&&idaHold.sit===undefined&&!idaHold.away&&idaNow().a.act==='serve'){const {x,y}=idaHold;let k=0,bd=1e9;IDA_TRIPS.forEach((T,i)=>{const d=Math.hypot(T.to[0]-x,T.to[1]-y);if(d<bd){bd=d;k=i;}});   // back the way she came
    idaRet={t0:Date.now()/1000,P:[[x,y],...IDA_TRIPS[k].via.slice().reverse(),[CF_BARGAP,124],[CF_BARGAP,CF_IDA.y],[CF_IDA.x,CF_IDA.y]]};idaSkip=true;}idaHold=null;}
  if(idaRet){const r=idaRetState();if(r)return r;idaRet=null;}
  const c=idaClock();if(idaSkip&&idaNow().a.act!=='serve')idaSkip=false;if(idaSkip){if(!c.out&&!c.walk)idaSkip=false;else return {x:CF_IDA.x,y:CF_IDA.y,out:false,walk:false,back:false,wipe:null};}
  return c;}
/* ---- Ida's day (Sisi, 10 Dec 2026, "Living NPCs" phase 1): on the town clock like the neighbours (10-folk.js), the same
   for everyone. She bakes at the back first thing, serves (her rounds below), takes a tea break at a table, goes for a
   walk in the afternoon and sleeps upstairs at night; then a note lies on the counter. ---- */
function idaNow(){const now=townNow(),s=((now%TOWN_DAY)+TOWN_DAY)%TOWN_DAY,h=s/TOWN_H;
  for(const a of FOLK_IDA.day){const h0=a.from,h1=a.to,hh=h1>24&&h<h0?h+24:h;if(hh>=h0&&hh<h1)return {a,e:(hh-h0)*TOWN_H,len:(h1-h0)*TOWN_H};}
  return {a:FOLK_IDA.day[1],e:0,len:TOWN_DAY};}
function idaTalkNow(){const st=idaState();if(st.away)return 'none';if(st.walk&&st.trip)return 'brief';return idaNow().a.talk;}
const idaAwayNow=()=>!!idaState().away;
function idaBreakSeat(){const A=idaNow().a,taken=new Set();if(typeof cSeat==='number'&&cSeat!==null)taken.add(cSeat);
  try{livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs)taken.add(p.cs-1);});}catch(e){}
  const L=A.seats||[10];return L.find(q=>!taken.has(q))??L[0];}
// the ways she walks: to her break seat, and out of the door (to her walk, to bed)
function idaWayTo(seat){const [sx,sy]=CF_SEATS[seat],head=[[CF_IDA.x,CF_IDA.y],[CF_BARGAP,CF_IDA.y],[CF_BARGAP,124]];
  return seat===10?head.concat([[150,136],[150,206],[sx,206],[sx,sy]]):head.concat([[150,138],[sx,sy+6],[sx,sy]]);}
const IDA_OUT=()=>[[CF_IDA.x,CF_IDA.y],[CF_BARGAP,CF_IDA.y],[CF_BARGAP,124],[100,136],[100,208],[40,214],[CF_DX,CFH-10],[CF_DX,CFH+14],[CF_DX,CF_TB+12],[CF_DX,CF_TB+40]];
// behind the bar she is drawn behind the front counter, out in the room among the guests (Sisi, 10 Dec: she walked on the counter)
const idaOutAt=(x,y)=>x<CF_BARGAP||y>CF_IDA.y;
function idaTrip(P,e,len,end){const L=tLen(P),tw=L/IDA_SP;
  if(e<tw){const p=idaAlong(P,e*IDA_SP),x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back:p.dy<-.5,wipe:null,trip:1};}
  if(e>len-tw){const p=idaAlong(P,L-(e-(len-tw))*IDA_SP),x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back:p.dy>.5,wipe:null,trip:1};}
  return end;}
// while she is away: a folded note on the counter (tap it to read it)
const IDA_NOTE={x:CF_IDA.x-5,y:83};   // lying flat on the counter top (Vera, 10 Dec: not stuck to the front panel)
function idaNote(t){const x=IDA_NOTE.x,y=IDA_NOTE.y;X.globalAlpha=.25;R(x,y+5,11,1,'#3a2418');X.globalAlpha=1;R(x-1,y,12,5,CF_INK);R(x,y+1,10,3,'#fffdf7');R(x,y+1,10,1,'#efe6d2');R(x+1,y+2,6,1,'#b5aa93');R(x+8,y+2,1,1,'#e8506c');R(x+3,y-1,3,2,'#8a8478');R(x+4,y-1,1,1,'#b5aea0');}   // a pebble holds it down
// her baking tray on the counter top: golden rolls (no steam: at phone size it read as dust, Vera)
function idaTray(t){const x=CF_IDA.x+10,y=81;R(x-1,y+3,20,3,CF_INK);R(x,y+3,18,2,'#9aa0a8');R(x,y+3,18,1,'#c8ccd2');
  for(let i=0;i<4;i++){const rx=x+1+i*4;R(rx,y,4,4,CF_INK);R(rx+1,y+1,2,2,'#d8963e');R(rx+1,y+1,2,1,'#f0c070');}}
function idaNoteSay(){const A=idaNow().a;cfThing={t:'A note on the counter: "'+(A.note||'Back soon. Ida')+'"',x:IDA_NOTE.x+5,y:IDA_NOTE.y-2,until:performance.now()+6500};try{Sfx.paper(.3);}catch(e){}}
function idaClock(){
  const D=idaNow(),A=D.a;
  if(A.act==='bake')return {x:CF_IDA.x,y:CF_IDA.y,out:false,walk:false,back:false,wipe:null,bake:true};   // behind the bar, facing you, a tray of fresh rolls beside her (Vera, 10 Dec: her back read as a kettle)
  if(A.act==='break'){const seat=idaBreakSeat(),[sx,sy]=CF_SEATS[seat];return idaTrip(idaWayTo(seat),D.e,D.len,{x:sx,y:sy,out:true,walk:false,back:false,wipe:null,sit:seat});}
  if(A.act==='walk'||A.act==='night')return idaTrip(IDA_OUT(),D.e,D.len,{x:-999,y:-999,out:true,walk:false,back:false,wipe:null,away:A.act});
  const now=Date.now()/1000,ph=now%IDA_CYC,k=Math.floor(now/IDA_CYC)%IDA_TRIPS.length;
  const home={x:CF_IDA.x,y:CF_IDA.y,out:false,walk:false,back:false,wipe:ph>20&&ph<26?'bar':null};
  if(ph<55)return home;
  const P=idaPath(k);let len=0;for(let i=1;i<P.length;i++)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
  const tw=len/IDA_SP,e=ph-55,at=(p,back)=>{const x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back};};
  if(e<tw){const p=idaAlong(P,e*IDA_SP);return at(p,p.dy<-.5);}
  if(e<tw+IDA_WIPE){const T=IDA_TRIPS[k];return {x:T.to[0],y:T.to[1],out:true,walk:false,back:false,wipe:k};}
  if(e<2*tw+IDA_WIPE){const p=idaAlong(P,len-(e-tw-IDA_WIPE)*IDA_SP);return at(p,p.dy>.5);}
  return home;}
// her cloth: a little blue rag going to and fro on the counter or on the table's top
function idaCloth(st,t){const x=st.x,y=st.y,top=CF_LOOK.top,skin=CF_LOOK.skin,T=typeof st.wipe==='number'?IDA_TRIPS[st.wipe]:null;
  const [wx,wy]=T&&T.w?[T.w[0]-1,T.w[1]-2]:[x+4,y-9],amp=T&&T.a||3;   // on a table: round its spot on the top; at the bar as before
  const hx=wx+Math.round(Math.sin(t*3.2)*amp),hy=wy+Math.round(Math.sin(t*6.4)*.8);
  X.globalAlpha=.55;R(hx-4+Math.round(Math.sin(t*3.2+2.2)*2),hy+2,3,1,'#ffffff');X.globalAlpha=1;   // a wet shine behind the cloth
  R(hx-3,hy,8,4,CF_INK);R(hx-2,hy+1,6,2,'#9fd4e8');R(hx-2,hy+1,3,1,'#c4e6f2');R(hx+3,hy+2,1,1,'#7ab8d0');   // the cloth
  // her arm: from the shoulder down to the hand, a sleeve two pixels wide with an ink outline
  const sx=x+3,sy=y-13,n=Math.max(Math.abs(hx-sx),Math.abs(hy-1-sy),1),P=[];
  for(let i=0;i<=n;i++)P.push([Math.round(sx+(hx-sx)*i/n),Math.round(sy+(hy-1-sy)*i/n)]);
  P.forEach(([a,b])=>R(a-1,b-1,4,4,CF_INK));P.forEach(([a,b],i)=>R(a,b,2,2,i<n-1?top:skin));}
function drawIda(t,blink,st){
  st=st||idaState();const x=st.x,y=st.y,bob=st.walk?0:Math.round(Math.sin(t*1.3)*.4);
  if(st.walk||st.back){drawAvatar(g,x,y,CF_LOOK,{blink,t,shadow:st.out,frame:st.walk?[1,0,2,0][Math.floor(t*8)%4]:0,back:st.back});
    if(!st.back){R(x-3,y-12,6,7,'#f4ead8');R(x-3,y-12,6,1,'#e2d4bc');R(x-1,y-9,3,2,'#e2d4bc');}return;}
  drawAvatar(g,x,y+bob,CF_LOOK,{blink,t,shadow:st.out&&st.wipe===null,sip:idaBusy||st.wipe!==null&&st.wipe!==undefined});   // wiping: idaCloth draws that arm
  // her apron, cream with a pocket
  R(x-3,y-12+bob,6,7,'#f4ead8');R(x-3,y-12+bob,6,1,'#e2d4bc');R(x-1,y-9+bob,3,2,'#e2d4bc');R(x-4,y-13+bob,1,2,'#e2d4bc');R(x+3,y-13+bob,1,2,'#e2d4bc');
  if(st.bake){R(x-2,y-11+bob,1,1,'#ffffff');R(x+1,y-8+bob,1,1,'#ffffff');R(x-1,y-6+bob,1,1,'#ffffff');}   // flour on the apron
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
// warm light where the lamps and candles are: one soft fade each, only in the evening
// light in pixel steps, not smooth gradients (Sisi, 8 Dec 2026: the gradients were another style): three flat rings
// lamp light (Sisi, 9 Dec 2026: "the yellow looks unnatural, it doesn't fit the rest"): no added orange blooms any more,
// just a pale warm cream laid over the colours in two quiet, hard-edged steps, small and close to the lamp
function cfGlow(x,y,rx,ry,a){if(a<=0)return;x=Math.round(x);y=Math.round(y);a=Math.min(1,a);
  X.globalAlpha=a*.16;ell(x,y,Math.max(1,Math.round(rx*.8)),Math.max(1,Math.round(ry*.8)),'#fff1d6');X.globalAlpha=a*.14;ell(x,y,Math.max(1,Math.round(rx*.45)),Math.max(1,Math.round(ry*.45)),'#fff1d6');X.globalAlpha=1;}
// one light logic (Sisi, 8 Dec 2026: "the same everywhere, no hard islands, corners a touch darker, the bar warmer"):
// by day the window at the top left lights the room and the far corners fall off softly; the bar always has a warm glow
// from its lamps; at night the lamps and candles carry it, every pool of light soft-edged
function cafeAmbient(nt){X.save();X.beginPath();X.rect(0,0,CFW,CFH);X.clip();
   // (no vignette any more: smooth gradients were a style of their own)
  cfGlow((CF_BAR[0]+CFW)/2+8,88,95,34,.07+nt*.1);   // the bar: always a little warmer
  X.restore();}
function cafeLight(t,nt){const lamp=nt*.28,fl=0;   // no candle flicker: with stepped light it popped (Sisi: "Bild flackert")
 if(lamp<=0)return;
  cfGlow(CF_T3[0]+4,CF_T3[1]-6,14,6,lamp*1.6);   // the lantern on the terrace table
  cfGlow(CF_DX,CFH+6,10,4,lamp*1.2);   // light falling out of the door
  // the town at night: the street lamps burn, the bakery's window glows (its bulbs drawn bright again over the dark)
  if(!CF_INSIDE)CF_LAMPS.forEach(x=>{const y=CF_STREET[0]-2;R(x-2,y-31,5,5,'#fff3b0');cfGlow(x,y-28,16,16,lamp*1.8);cfGlow(x,y+2,22,8,lamp*1.2);});
  if(!CF_INSIDE){const b=CF_BAKERY,fy=b.y1-24;R(b.x0+7,fy+6,32,9,mix('#ffd88a','#cfe8f0',.2));[[10,'#d8a066'],[17,'#c98a4a'],[24,'#e8b878'],[31,'#d8a066']].forEach(([o,c])=>R(b.x0+o,fy+12,5,3,c));
   cfGlow(b.x0+23,fy+14,26,12,lamp*1.4);cfGlow(b.x0+23,b.y1+6,22,6,lamp);}
  X.save();X.beginPath();X.rect(-8,0,CFW+16,CFH);X.clip();   // the light stays inside the walls (Vera)
  CF_SCONCE.forEach(([x,y])=>cfGlow(x,y-2,13,13,lamp*1.1));   // the wall lamps
     // (no orange wash over everything: it made the colours muddy)
  cfGlow(CF_LOVE[0]+5,CF_LOVE[1]-14,10,4,lamp+fl);   // the candle on the table for two
  cfGlow(CF_TA[0],CF_TA[1]-12,14,5,lamp*.6);cfGlow(CF_TC[0],CF_TC[1]-12,14,5,lamp*.6);cfGlow(CF_T2[0],CF_T2[1]-12,14,5,lamp*.6);   // the candles
  X.restore();}
function renderCafe(t){CF_INK=cfTh().ink;
  const inC=livePeers().filter(p=>p.scene==='house'&&p.hr===5),nt=skyState().night,blink=(t%4)<.12,wx=WX&&typeof wxKind==='function'?wxKind(WX.c):'';
  const town=townIn('cafe'),townSeat=new Set(town.filter(r=>r.seat!==undefined).map(r=>r.seat));
  {const s0=idaState();if(s0.sit!==undefined)townSeat.add(s0.sit);}   // her break chair is taken
  {const near=(x,y)=>Math.abs(x-CF_DX)<10&&y>CFH-30&&y<CFH+16,is=idaState();   // the door opens for whoever comes through (and rings)
   cfDoorOpen=near(av.x,av.y)||inC.some(p=>near(p.x,p.y))||town.some(r=>near(r.x,r.y))||near(is.x,is.y);
   if(cfDoorOpen&&!cfDoorWas){try{Sfx.paper(.25);}catch(e){}}cfDoorWas=cfDoorOpen;}
  setTimeout(()=>placeTags(inC.concat(townTags('cafe')),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  roomOrigin();g.save();g.translate(RX,RY);
  if(houseNear&&!promptEl.hidden){const b=houseNear.box||[houseNear.x-8,houseNear.y-24,houseNear.x+8,houseNear.y];   // the bubble sits on what you can use
    promptPin((RX+(b[0]+b[2])/2)*S,(RY+Math.max(b[1],houseNear.k==='exit'?b[1]:b[1]))*S);}else promptPin(null);
  const L=-RX-1,T=-RY-1,Rt=W-RX+1,B=H-RY+1;
  const ywin=winterOn(),skyHid=cfSkyHidden(T);cf3Nature(L,T,Rt,B);cf3YardLife(t,ywin,nt);if(!skyHid)cafeHorizon(L,T,Rt);if(nt>.05){X.globalAlpha=Math.min(.5,nt*.55);R(L,T,Rt-L,B-T,'#0e1832');X.globalAlpha=1;
    if(nt>.5&&!skyHid){const r=rng(31);for(let i=0;i<90;i++){const x=Math.round(L+r()*(Rt-L)),y=Math.round(T+r()*(-90-T));if(y<-84){X.globalAlpha=.5+.5*Math.abs(Math.sin(t*.7+i));R(x,y,1,1,'#ffffff');}}X.globalAlpha=1;}}
  cf3YardLights(nt,ywin);
  cafeTerrace(nt);cfDoorMat();   // after the night: its stones have their own, warmer night   // stars, like the garden's night
  cafeTitlePlace();   // a phone sees only the café; a wide screen sees lawn beside it, never a brown backdrop (Sisi)   // around the room: lawn, hedge, the path, trees (03-cafe-art.js)
   // (Sisi, 8 Dec 2026: stars in the window but a bright lawn outside: darker now)   // the garden at night: cool and dark, so the café glows
  {const n=nt>.05?mix('#cfc5b4','#5a5060',nt*.4):'#cfc5b4';R(CF_DX-9,CFH,19,10,n);R(CF_DX-9,CFH,19,1,'#e4dccd');}   // the doorstep
  cafeBackWall();cafeFloor();cafeDaylight(nt);cafeWindows(t,nt,wx);cf3BackBar(t,nt);cafeBarWall();   // no wall clock any more (Sisi, 11 Dec 2026: "Uhr im Hintergrund weg"), so no Fritz either

  const ist=idaState(),iblink=(t%5)<.12;
  if(!ist.out){drawIda(t,iblink,ist);cf3FrontCounter(t);if(ist.bake)idaTray(t);if(ist.wipe==='bar')idaCloth(ist,t);}else{cf3FrontCounter(t);if(ist.away)idaNote(t);}
  const list=[...CF_STOOLS.map(([x,y],j)=>({y,d:()=>{const i=14+j;if(cSeat===i||inC.some(p=>p.cs===i+1)||townSeat.has(i))return;cf3Stool(x,y);}})),   // a taken stool is drawn with its sitter
    {y:57,d:()=>{drawCafeFinds(t);cfFindsTop(t);}},{y:CF_TA[1]+2,d:()=>drawCafeFinds(t,'jar')},{y:CF_TC[1]-16,d:()=>drawCafeFinds(t,'coin')},...CF_POTS.map(([x,y],i)=>({y,d:()=>cf4Pot(x,y,i)})),
    {y:CFH,d:cafeWallA},{y:CF_GBENCH[1]-.5,d:()=>{if(!cfBenchSat())cf3GBench();else cf3GBenchBack();}},...CF_ROSES.map(([x,y],i)=>({y,d:()=>cf3RoseBush(x,y,i)})),{y:CF_TB-1,d:()=>cf3GardenFront(t)},
    ...CF_BAYS.map(([x,y])=>({y,d:()=>drawBayTree(x,y)})),{y:CF_SIGN[1],d:()=>drawSign(CF_SIGN[0],CF_SIGN[1])},
    {y:CF_T3[1]+1.5,d:()=>drawBistroTable(CF_T3[0],CF_T3[1],t)},{y:CF_T3[1]+2,d:()=>drawParasol(CF_T3[0],CF_T3[1],t)},
    ...CF_CHAIRS.map(([cx,ty,i,b])=>({y:ty+.5,d:()=>{const sat=cSeat===i||inC.some(p=>p.cs===i+1)||townSeat.has(i);if(b){drawBistroBack(cx,ty+1);if(!sat)drawBistroFront(cx,ty+1);return;}
      if(!sat)cf3Chair(cx,ty+1);else cf3ChairBack(cx,ty+1);}})),
    {y:CF_LOVE[1]+1.5,d:()=>drawLoveTable(CF_LOVE[0],CF_LOVE[1],t)},{y:CF_TA[1]+1.5,d:()=>drawRoundTable(CF_TA[0],CF_TA[1],t)},{y:CF_TC[1]+1.5,d:()=>cf4CakeTable(CF_TC[0],CF_TC[1],t)},{y:CF_T2[1]+1.5,d:()=>drawRoundTable(CF_T2[0],CF_T2[1],t)},
    ...(ist.out&&!ist.away&&ist.sit===undefined?[{y:ist.y,d:()=>drawIda(t,iblink,ist)}]:[])];
  const sip=(x,by,i)=>{if(((t+i*1.7)%7)>1.3)return;const cy=by-17;R(x+2,cy,6,5,CF_INK);R(x+3,cy+1,4,3,'#fffdf7');R(x+3,cy+1,4,1,'#a8744a');R(x+7,cy+1,2,2,CF_INK);};   // a sip, now and then
  const sitter=(i,look,bl,sp)=>({y:CF_SEATS[i][1],d:()=>{const [x,y,k]=CF_SEATS[i];
    if(k==='stool'){   // on a bar stool, turned to Ida (Sisi, 9 Dec 2026 evening: the old one "looks weird"): the stool stands right at the
      // bar, so a sitter's head and shoulders rise above the counter like an adult's. Seen from behind: the calves hang down in
      // front of the stool (further away, so the column covers them) to the foot ring; the hips rest on the cushion, whose round
      // rim shows on both sides and below; no lap (it is in front of the body, out of sight)
      const lc=legColor(look),fr=y-6,hip=y-19;
      if(!look.chick)[[-4],[3]].forEach(([dx])=>{R(x+dx,y-15,3,fr-y+15,CF_INK);R(x+dx+1,y-15,1,fr-y+14,shade(lc,-.18));R(x+dx,fr-1,3,2,CF_INK);});   // calves and heels on the ring
      cf3Stool(x-1,y);
      g.save();g.beginPath();g.rect(x-24,hip-46,48,46);g.clip();drawAvatar(g,x,hip+5,look,{shadow:false,t,blink:bl,back:true});g.restore();
      return;}
    if(k==='couch'){drawLying(g,CF_LIE[0],CF_LIE[1],look,bl,t);return;}   // stretched out on the settee, head on its left arm
    if(k==='back'){   // on the near chair at the long table, facing the table: the back and the back of the head, the chair's back in front
      const hip=y-11;g.save();g.beginPath();g.rect(x-24,hip-46,48,46);g.clip();drawAvatar(g,x,hip+5,look,{shadow:false,t,blink:bl,back:true});g.restore();
      cf3ChairFromBehind(x,y,1);return;}
    if(k==='long'){   // behind the long table: the table hides everything below the chest
      // the whole upper body, cut cleanly at the table's top edge (a narrow strip below it left broken outlines: Sisi)
      const tt=i<=2?y-10:y-9;   // the table's top edge: the body goes right down to it, sitting low (Sisi, 8 Dec 2026: he looked like he sat on the backrest)
      g.save();g.beginPath();g.rect(x-24,tt-44,48,44);g.clip();drawAvatar(g,x,y+1,look,{shadow:false,t,blink:bl});g.restore();if(sp)sip(x,y+1,i);return;}
    // really sitting (Sisi, 7 Dec 2026: "doesn't look realistic"): the hips rest on the seat, so the body sits lower than
    // standing; the thighs come forward over the seat as the lap, the shins hang down in front of the seat's edge and the
    // feet stand on the floor in front of the chair
    const top=k==='chair'||k==='bistro'||k==='gbench'?y-10:61,lapC=look.bottom==='swim'?look.skin:look.bottomColor;
    if(look.chick){if(k==='chair')cf3SeatFront(x,y);else if(k==='bistro')drawBistroFront(x,y);else if(k==='gbench')cf3GBenchFront(x,y);else drawBenchFront(x);drawAvatar(g,x,top+6,look,{sit:true,t,blink:bl});return;}   /* a chick sits on the seat, no legs hanging down (10-chick.js) */
    g.save();g.beginPath();g.rect(x-24,top-44,48,45);g.clip();drawAvatar(g,x,top+6,look,{shadow:false,t,blink:bl});g.restore();if(sp)sip(x,top+6,i);   // hips on the seat
    if(k==='chair')cf3SeatFront(x,y);else if(k==='bistro')drawBistroFront(x,y);else if(k==='gbench')cf3GBenchFront(x,y);else drawBenchFront(x);
    g.save();g.beginPath();g.rect(x-7,top+4,15,y-top-2);g.clip();drawAvatar(g,x,y,look,{shadow:false,t,blink:bl});g.restore();   // shins and feet
    {const lc=legColor(look),h=y-2-(top+4);if(h>0){R(x-4,top+4,4,h,CF_INK);R(x+1,top+4,4,h,CF_INK);R(x-3,top+4,2,h,lc);R(x+2,top+4,2,h,lc);}}   // the shins
    R(x-5,top-1,11,6,CF_INK);R(x-4,top,9,4,lapC);R(x-4,top,9,1,shade(lapC,.18));R(x,top+1,1,3,shade(lapC,-.25));}});   // the lap
  if(cSeat!==null){const st=sitter(cSeat,meLook(),cSeat===17&&cfLieT>5?true:blink),d=st.d;st.d=()=>{d();const [x,y,k]=CF_SEATS[cSeat];if(k!=='stool'&&k!=='back')cfHeldDraw(x,k==='long'?y-4:k==='bench'?67:y-4,t,true);};list.push(st);}
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
    list.push({y:av.y,d:()=>{drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn});if(!av.back&&!magicBy(myPot()))cfHeldDraw(Math.round(av.x),Math.round(av.y)-jumpUp('me'),t,false);}});}
  const cuK=p=>p.cu&&CF_MENU[p.cu-1]?CF_MENU[p.cu-1].k:null,cuE=p=>{const id=p.id+':'+p.cu,now=performance.now();if(!cfPeerAt[id])cfPeerAt[id]=now;return (now-cfPeerAt[id])/1000;};
  inC.forEach(p=>{const bl=((t+p.x)%4)<.12;if(p.cs&&p.cs-1!==cSeat){const sv=sitter(p.cs-1,p.look,bl),d=sv.d,k=cuK(p);
      if(k)sv.d=()=>{d();const [x,y,kk]=CF_SEATS[p.cs-1];if(kk!=='back'&&kk!=='stool')cfHand(k,x,kk==='bench'?67:y-4,t+p.x,true,cuE(p));};list.push(sv);return;}if(p.cs)return;
    list.push({y:p.y,d:()=>{drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t});const k=cuK(p);if(k&&!p.back&&!magicBy(p.pt))cfHand(k,Math.round(p.x),Math.round(p.y)-jumpUp(p.id),t,false,cuE(p));}});});
  town.forEach(st=>{if(st.seat!==undefined){const h=townHeld(st.R.k),sv=sitter(st.seat,st.R.look,((t+st.x)%4)<.12,!h);
      if(h){const d=sv.d;sv.d=()=>{d();const [x,y,kk]=CF_SEATS[st.seat];if(kk!=='back'&&kk!=='stool'&&kk!=='couch')cfHand(h,x,kk==='bench'?67:y-4,t+st.x,true);};}list.push(sv);}else list.push({y:st.y,d:()=>townDraw(st,t)});});   // the residents
  if(ist.sit!==undefined){const sv=sitter(ist.sit,CF_LOOK,iblink),d=sv.d;sv.d=()=>{d();const [x,y]=CF_SEATS[ist.sit];cfHand('flat white',x,y-4,t,true);};list.push(sv);}   // Ida on her break, a cup in her hands
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(ist.out&&ist.wipe!==undefined&&ist.wipe!==null)idaCloth(ist,t);   // on the table top, in front of her
  cafeWallTops();if(!CF_INSIDE)cafeRoof(t);if(cfTall()){cafeSideWalls(L,Rt,nt);cafeUpperWall(t,nt);}
  if(nt>.05){X.globalAlpha=nt*.1;R(-8,-7,CFW+16,CFH+7,'#1e2440');X.globalAlpha=1;}   // the evening inside: a touch cooler and dimmer, so the lamps' warm pools stand out   // the evening inside: warm and dim
  cafeAmbient(nt);cafeLight(t,nt);
  if(houseHover&&houseHover.hl&&CF_OBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
  srvPinDraw(t);drawCfSparks();dateDraw();
  g.restore();
}

/* ---------- talking to Ida: a visit, not a chat window (Sisi, 6 Dec 2026) ----------
   Warm paper in a thin wood frame with her portrait taped to it. Her words come as speech, letter by letter, and her face
   changes with her mood, and she says them out loud (Sisi, 7 Dec: ElevenLabs, a warm voice; the speaker sticker turns it
   off). While she thinks she does little things (tea, the counter, the rose). Her notes about you stay hidden (Sisi, 7 Dec:
   no notebook); her story is in a little green book (tap it or her photo), and from there "A note on conversations"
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
  // her voice (on and off) and her storybook (her story), the arrow, the close cross, a heart
  voice:[['....k.....','...kk..k..','..kpk...k.','kkkpk.k.k.','kppppk.k.k','kppppk.k.k','kkkpk.k.k.','..kpk...k.','...kk..k..','....k.....'],{k:'#2a2430',p:'#fffdf7'}],
  mute:[['....k.....','...kk.....','..kpk.....','kkkpk.k..k','kppppk.kk.','kppppk.kk.','kkkpk.k..k','..kpk.....','...kk.....','....k.....'],{k:'#2a2430',p:'#fffdf7'}],
  story:[['.kkkkkkkk.','kGkgggggkk','kGkgggggkp','kGkgYYYgkp','kGkgggggkp','kGkgggggkp','kGkgggggkp','kGkgggggkp','kkkkkkrkkp','..kppprpkk'],{k:'#2a2430',g:'#6f8f4a',G:'#4f6a36',Y:'#f2d16b',p:'#fffdf7',r:'#e05a5a'}],
  mic:[['..ppp..','.ppppp.','.ppppp.','.ppppp.','p.ppp.p','p.....p','.ppppp.','...p...','.ppppp.'],{p:'#fffdf7'}],
  go:[['...p...','...pp..','pppppp.','ppppppp','pppppp.','...pp..','...p...'],{p:'#fffdf7'}],
  x:[['k...k','.k.k.','..k..','.k.k.','k...k'],{k:'#2a2430'}],
  heart:[['.k.k.','krkrk','krrrk','.krk.','..k..'],{k:'#2a2430',r:'#e8506c'}],
  // the scrapbook in her story: things that are her
  cat:[['.k.......k.','kOk.....kOk','kOOkkkkkOOk','kOOoOoOoOOk','kOOOOOOOOOk','kOkkOOOkkOk','kOOOOpOOOOk','kwwOOkOOwwk','.kwwwwwwwk.','..kkkkkkk..'],{k:'#2a2430',O:'#f39a3a',o:'#c8651e',p:'#e8506c',w:'#fbeed4'}],
  record:[['...kkkkk...','.kkdddddkk.','.kdddddddk.','kddgggggddk','kdgdrrrdgdk','kdgdrwrdgdk','kdgdrrrdgdk','kddgggggddk','.kdddddddk.','.kkdddddkk.','...kkkkk...'],{k:'#2a2430',d:'#3a3440',g:'#5a5466',r:'#e8825a',w:'#fffdf7'}],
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
  '<div class="idatools"><button class="idab" id="idaVoice" type="button"></button>'+
  '<button class="idab" id="idaInfo" type="button" aria-label="Ida\'s story" title="Ida\'s story"></button>'+
  '<button class="idab idax" id="idaX" type="button" aria-label="Close"></button></div></div>'+
  '<div class="idav" id="idaTalk"><div class="idalog" id="idaLog" aria-live="polite"></div>'+
  '<form class="idaf" id="idaF"><input id="idaIn" maxlength="200" autocomplete="off" autocapitalize="sentences" enterkeyhint="send" placeholder="Tell Ida something…" aria-label="Tell Ida something"><button class="idamic" id="idaMic" type="button" aria-label="Talk to Ida" aria-pressed="false" hidden></button><button class="idago" id="idaGo" type="submit" aria-label="Say it"></button></form></div>'+
  '<div class="idav idaabout" id="idaAbout" hidden><div class="idapress" id="idaPress"></div><h3>Ida\'s story</h3><div class="idascr" id="idaScr"></div>'+
  '<p class="idavis" id="idaVis" hidden></p>'+
  '<div class="idarow"><button class="blink" id="idaHow" type="button">A note on conversations</button><button class="blink" id="idaBack2" type="button">Back to Ida</button></div></div>'+
  '<div class="idav idaabout" id="idaHowV" hidden><h3>A note on conversations</h3><ul class="idahow">'+
  '<li>Her words are written live by an AI (Claude, by Anthropic).</li>'+
  '<li>To answer, she gets your message, this visit\'s talk and a few things from your garden, like your name, coins and plant names.</li>'+
  '<li>Her voice is made from her words by ElevenLabs. Nothing else goes there.</li>'+
  '<li>If you talk instead of typing, your browser turns your voice into text (Safari through Apple, Chrome through Google). Only the text reaches Ida.</li>'+
  '<li>She keeps a few notes about you, for you alone. She can forget them any time.</li>'+
  '<li>She knows nothing about other players.</li></ul><p class="idasm" id="idaForMsg" hidden></p>'+
  '<div class="idarow"><button class="blink" id="idaFor" type="button">Ask her to forget me</button><button class="blink" id="idaBack3" type="button">Back to her story</button></div></div></div>';
document.body.appendChild(idaP);
// the scrapbook: little stickers of the things that are her, set a bit off the line like a real page (no tilting: hard pixels)
// her story (Sisi, 7 Dec 2026: other facts): things you can see in her café
[['bun','Up at five every morning to bake the buns herself.','l'],['cat','Mochi, her cat, stays at home now and still decides who counts as a regular.','r'],['cup',"Knows every regular's order by heart.",'l'],
 ['flower','A fresh rose on the table for two, every morning.','r'],['record','Plays old jazz records while she bakes.','l']].forEach(([k,t,side])=>{
  // three columns: a sticker on the left or the right, the words always on the same left edge in the middle
  const row=document.createElement('div');row.className='isc';const a=document.createElement('span'),b=document.createElement('span');a.className=b.className='iss';
  (side==='l'?a:b).appendChild(idaArt(k,true));const p=document.createElement('p');p.textContent=t;row.append(a,p,b);idaP.querySelector('#idaScr').appendChild(row);});
idaP.querySelector('#idaPress').appendChild(idaArt('flower',true));
const idaLogEl=idaP.querySelector('#idaLog'),idaIn=idaP.querySelector('#idaIn'),idaFor=idaP.querySelector('#idaFor'),idaFr=idaP.querySelector('#idaFr');
idaIn.addEventListener('focus',()=>document.body.classList.add('idaKb'));idaIn.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==idaIn)document.body.classList.remove('idaKb');},150));
idaP.querySelector('#idaInfo').appendChild(idaArt('story'));idaP.querySelector('#idaGo').appendChild(idaArt('go'));idaP.querySelector('#idaX').appendChild(idaArt('x'));
const idaFaceCv=pxCanvas(idaP.querySelector('#idaFace'),{live:true});
let idaLog=[],idaBusy=false,idaHello=false,idaForArm=0,idaMem=null,idaMood='warm',idaType=null,idaWait=null,idaLastAct=-1;
// what she does while she thinks, and her own words when something goes wrong
const IDA_ACTS=['Ida pours herself a cup of tea…','Ida wipes the same spot on the counter…','Ida hums a little tune…','Ida straightens the rose on the little table…','Ida dusts some flour off her apron…','Ida takes a sip of mint tea…'];
const IDA_LOST="Oh dear, I lost my train of thought. What were you saying?";
const IDA_BUSY="She's busy with a big order right now. Come back a little later.";
const IDA_TIRED="That's enough chatter for one day, dear. Come back tomorrow?";
const IDA_SIGNIN='Sign in, and Ida will remember you next time.';
// her greeting comes from the game, not the AI (Living NPCs phase 1, Sisi 10 Dec 2026): how well she knows you, and the
// newest thing that happened between you (from the server: your first radish, your usual order). The AI only joins when
// you say something.
const IDA_HI={stranger:["A new face! Welcome to my little café.","Oh, hello there! Come in, come in."],
  guest:["Oh, you're back! Come, sit for a while.","There you are. Nice to see you again."],
  regular:["There you are! I was wondering when you'd stop by.","Ah, my regular. Your corner is free."],
  friend:["There you are, dear. The day just got better.","Ah! I saved you the good cup."]};
function idaStageOf(m){if(!m)return 'stranger';if(m.stage)return m.stage;
  const r=m.rel||{},f=r.fam!==undefined?r.fam|0:m.visits|0,a=r.aff!==undefined?r.aff|0:m.regard|0;   // the private row as it is (new or old shape)
  return f>=6&&a>=3?'friend':f>=3?'regular':f>=1?'guest':'stranger';}
function idaGreet(){const st=idaStageOf(idaMem),nm=townNm(),L=IDA_HI[st]||IDA_HI.stranger,d=Math.floor(Date.now()/864e5);
  const fn1=frIdaName();if(fn1&&st==='stranger')return "There's my radish gardener! Hello, "+fn1+".";
  const rc=idaMem&&idaMem.recent,fresh=rc&&Date.now()-(rc.at||0)<3*864e5;
  if(fresh&&rc.key==='deliver-radish')return 'My radish gardener'+(nm?', '+nm:'')+"! How's the patch doing?";
  if(rc&&/^order-/.test(rc.key||'')&&st!=='stranger'&&d%2===0){const it=cfName(rc.key.slice(6));return (nm?nm+'! ':'')+'The usual '+it+'?';}
  const h=L[d%L.length];return nm&&st!=='stranger'?h.replace(/^(There you are|Ah|Oh)([,!.]?)/,(x,a,b)=>a+', '+nm+(b||'!')):h;}
function idaReset(){idaLog=[];idaHello=false;idaBusy=false;cfEmote=null;idaType=null;idaWait=null;idaMood='warm';idaLogEl.textContent='';idaView('talk');}
// one line in the talk: hers (letter by letter), yours, or a small line about what happens
function idaLine(who,text,local){
  if(who!=='act'&&!local)idaLog.push({who,t:text});
  const p=document.createElement('p');p.className='il '+who;
  if(who==='ida'){const a=document.createElement('span'),b=document.createElement('span');b.className='hid';b.textContent=text;p.append(a,b);
    if(idaType)idaTypeEnd();idaType={a,b,full:text,n:0,t0:performance.now()};requestAnimationFrame(idaTypeStep);idaSpeak(text);}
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
  try{idaPortrait(idaFaceCv.getContext('2d'),idaBusy?'think':idaMood,!!(idaType||idaSrc)&&Math.floor(t*7)%2===0,(t%4.3)<.15);}catch(e){}},70);
// a little heart for regulars: it grows with your visits and how she feels about you
function idaFriend(){const st=idaStageOf(idaMem);
  const t=st==='friend'?'Dear friend':st==='regular'?'Regular':'';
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
  return f;}
async function idaSend(line,hello){
  if(idaBusy)return;line=String(line||'').replace(/\s+/g,' ').trim().slice(0,200);if(!line&&!hello)return;
  idaTypeEnd();idaHush();try{Snd.unlock();}catch(e){}const hist=idaLog.slice(-14);if(line)idaLine('you',line);
  idaBusy=true;idaP.classList.add('busy');idaWait=hello?idaLine('act','Ida looks up from the counter…'):idaActLine(IDA_ACTS);
  let r;try{r=await window.__npc.talk({line,hello:!!hello,hist,facts:idaFacts()});}catch(e){r={error:'net'};}
  idaBusy=false;idaP.classList.remove('busy');if(idaWait){idaWait.remove();idaWait=null;}
  if(r&&Array.isArray(r.agents))r={error:'off'};   // the server function hasn't been updated yet
  if(r&&typeof r.reply==='string'&&r.reply){
    idaMood=['happy','warm','neutral','cool','laugh','think'].includes(r.mood)?r.mood:'warm';
    idaLine('ida',r.reply.slice(0,360));cfEmote={m:r.mood,t:0};try{Sfx.bub(.35);}catch(e){}
    if(r.stage){idaMem=Object.assign(idaMem||{},{stage:r.stage},r.days!==undefined?{visits:r.days|0}:{},r.recent!==undefined?{recent:r.recent}:{});idaFriend();}
    return;}
  const e=r&&r.error;idaMood='warm';
  // no error messages: she greets you anyway, and says in her own words what's up
  if(hello)idaLine('ida',idaGreet(),true);
  if(e==='off')idaLine('act',IDA_BUSY);
  else if(e==='limit')idaLine('ida',IDA_TIRED,true);
  else if(e==='auth')idaLine('act',IDA_SIGNIN);
  else if(!hello)idaLine('ida',IDA_LOST,true);
}
// the views of the panel: talking, her story, and one tap deeper the note on conversations
function idaView(k){if(k!=='talk')document.body.classList.remove('idaKb');   // her story: the panel takes its full shape at once, not 150 ms later under your finger
  idaP.querySelector('#idaTalk').hidden=k!=='talk';idaP.querySelector('#idaAbout').hidden=k!=='about';idaP.querySelector('#idaHowV').hidden=k!=='how';
  idaP.dataset.view=k;if(k==='talk')idaLogEl.scrollTop=idaLogEl.scrollHeight;}
async function openIda(pre){
  if(!(scene==='house'&&hroom===5))return;
  if(frStep()===5&&!SOLO&&(vgMine().b.radish|0)>0){frDeliver();return;}
  if(!idaAwayNow()&&idaTalkNow()!=='none'&&idaDishTake())return;   /* once a day she takes your best home-cooked dish (10-house.js) */   // the first round: she takes the radish first (12-first.js)
  // her day decides: away, a note; busy (baking, on her way), a short line; otherwise a real conversation
  {const tk=idaTalkNow();if(tk==='none'){idaNoteSay();return;}
   if(tk==='brief'){const L=idaNow().a.say||['Back in a moment, dear!'];cfIda(L[Math.floor(townNow()/37)%L.length],4500);return;}}
  idaP.hidden=false;idaOpenAt=performance.now();document.body.classList.add('idaon');setPrompt(null);idaFit();
  if(pre&&!idaIn.value)idaIn.value=pre;
  if(!myId||!window.__npc){if(!idaLogEl.children.length)idaLine('act',IDA_SIGNIN);return;}
  if(!matchMedia('(pointer:coarse)').matches)setTimeout(()=>idaIn.focus(),30);
  if(!idaHello){idaHello=true;
    // the visit is told to the server (it counts once a day) and comes back with how well she knows you; no AI for a hello
    const w0=idaLine('act','Ida looks up from the counter…');
    let v=null;try{v=await Promise.race([window.__npc.event({npc:'ida',ev:'visit'}),new Promise(r=>setTimeout(()=>r(null),1500))]);}catch(e){}
    if(v&&v.stage)idaMem={stage:v.stage,visits:v.days|0,recent:v.recent||null};
    else{try{const m=await Promise.race([window.__npc.memory(),new Promise(r=>setTimeout(()=>r(null),1200))]);if(m)idaMem={stage:idaStageOf(m),visits:(m.rel?m.rel.fam:m.visits)|0,recent:null};}catch(e){}}
    idaMem=idaMem||{stage:'stranger',visits:0};
    try{w0.remove();}catch(e){}if(idaP.hidden)return;
    idaFriend();idaMood=idaStageOf(idaMem)==='stranger'?'happy':'warm';idaLine('ida',idaGreet());}
}
function idaFit(){
  if(innerWidth<700||!(scene==='house'&&hroom===5)){idaP.style.width='';return;}
  const want=Math.min(480,innerWidth-20),cx=(RX+RW/2)*S,FUR=[[26,80],[138,192]];   // the lower tables with their chairs, in game pixels
  const edge=w=>(cx-w/2)/S-RX,bad=w=>{const L=edge(w),Rr=RW-L;return FUR.some(([a,b])=>(L>a-3&&L<b+3)||(Rr>a-3&&Rr<b+3));};
  let best=want;if(bad(want)){for(let d=4;d<240;d+=2){if(want+d<=Math.min(600,innerWidth-20)&&!bad(want+d)){best=want+d;break;}if(want-d>=340&&!bad(want-d)){best=want-d;break;}}}
  idaP.style.width=Math.round(best)+'px';}
addEventListener('resize',()=>{if(!idaP.hidden)idaFit();});
// the tap that opened her panel must not land on it too (on phones the click came after the panel appeared under the finger
// and opened her story)
let idaOpenAt=0;idaP.addEventListener('click',e=>{if(performance.now()-idaOpenAt<400){e.stopPropagation();e.preventDefault();}},true);
function closeIda(){if(idaRec){try{idaRec.abort();}catch(e){}}idaHush();idaP.hidden=true;document.body.classList.remove('idaon');idaTypeEnd();if(document.activeElement===idaIn)idaIn.blur();idaView('talk');}
idaP.querySelector('#idaX').onclick=closeIda;
/* talking instead of typing (Sisi, 13 Dec 2026: "no need to type, I can talk into the microphone"): the browser's own speech
   recognition (Safari through Apple, Chrome through Google; the note on conversations says so). Tap the mic, speak, and
   when you stop, what you said goes to Ida; her voice hushes while you talk. Tap again to stop. No mic support: no button. */
const IdaSR=window.SpeechRecognition||window.webkitSpeechRecognition,idaMicB=idaP.querySelector('#idaMic');let idaRec=null,idaHeard='';
if(IdaSR&&!SOLO){idaMicB.hidden=false;idaMicB.appendChild(idaArt('mic'));idaMicB.onclick=()=>{if(idaRec){try{idaRec.stop();}catch(e){}}else idaListen();};}
function idaListen(){if(idaBusy||idaRec||!IdaSR)return;idaHush();let r;try{r=new IdaSR();}catch(e){return;}idaRec=r;idaHeard='';
  r.lang=navigator.language||'en-US';r.interimResults=true;r.continuous=false;r.maxAlternatives=1;
  idaP.classList.add('listening');idaMicB.setAttribute('aria-pressed','true');idaIn.placeholder='Listening…';
  r.onresult=e=>{let t='';for(let i=0;i<e.results.length;i++)t+=e.results[i][0].transcript;idaHeard=t;idaIn.value=t;};
  r.onerror=e=>{if(e&&(e.error==='not-allowed'||e.error==='service-not-allowed'))idaLine('act','Ida can\u2019t hear you. Allow the microphone for this page.');};
  r.onend=()=>{idaRec=null;idaP.classList.remove('listening');idaMicB.setAttribute('aria-pressed','false');idaIn.placeholder='Tell Ida something…';
    const v=idaHeard.trim();idaHeard='';if(v){idaIn.value='';idaSend(v,false);}};
  try{r.start();}catch(e){idaRec=null;idaP.classList.remove('listening');idaMicB.setAttribute('aria-pressed','false');}}
window.__idaListen=()=>{idaListen();return !!idaRec;};
idaP.querySelector('#idaF').onsubmit=e=>{e.preventDefault();if(idaBusy)return;   /* she is still thinking: your next line stays in the field (27 Dec 2026: it was lost) */
  const v=idaIn.value;idaIn.value='';idaSend(v,false);};
idaIn.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeIda();}});
idaP.addEventListener('keydown',e=>{if(e.key==='Escape'&&idaP.dataset.view!=='talk'){e.preventDefault();idaView('talk');}});
// her voice (Sisi, 7 Dec 2026): what she says is read out by ElevenLabs in a warm voice, through our edge function with
// its limits; only her own words go there. Over the limit or without the key she just stays quiet. On by default, the
// speaker sticker turns it off (remembered on this device).
let idaVoiceOn=true;try{idaVoiceOn=localStorage.getItem('garden-ida-voice')!=='off';}catch(e){}
let idaSrc=null,idaVSeq=0;
function idaHush(){idaVSeq++;try{if(idaSrc)idaSrc.stop();}catch(e){}idaSrc=null;}
function idaSpeak(text){if(!idaVoiceOn||!window.__tts||document.hidden||!text)return;const my=++idaVSeq,c=Snd.unlock();
  window.__tts.say(text,'en','ida').then(r=>{if(my!==idaVSeq||idaP.hidden||!r||!r.audio||!c)return;
    try{const bin=atob(r.audio),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
      c.decodeAudioData(a.buffer).then(buf=>{if(my!==idaVSeq||idaP.hidden)return;try{if(idaSrc)idaSrc.stop();}catch(e){}
        const src=c.createBufferSource(),gn=c.createGain();gn.gain.value=.95;src.buffer=buf;src.connect(gn);gn.connect(c.destination);
        src.onended=()=>{if(idaSrc===src)idaSrc=null;};src.start();idaSrc=src;}).catch(()=>{});}catch(e){}}).catch(()=>{});}
function idaVoicePaint(){const b=idaP.querySelector('#idaVoice');b.textContent='';b.appendChild(idaArt(idaVoiceOn?'voice':'mute'));
  const l=idaVoiceOn?"Ida's voice off":"Ida's voice on";b.setAttribute('aria-label',l);b.title=l;b.setAttribute('aria-pressed',idaVoiceOn?'true':'false');}
idaVoicePaint();
idaP.querySelector('#idaVoice').onclick=()=>{idaVoiceOn=!idaVoiceOn;try{localStorage.setItem('garden-ida-voice',idaVoiceOn?'on':'off');}catch(e){}if(!idaVoiceOn)idaHush();idaVoicePaint();};
function idaStory(){const v=idaMem?(idaMem.visits|0):0,el=idaP.querySelector('#idaVis');
  el.hidden=v<1;   // no counting: a line that grows with your visits (Sisi: "You've stopped by once" felt like a system)
  el.textContent=v<=1?'Your story with Ida has just begun.':v<5?'A familiar face, almost.':'You first met over a cup of coffee.';idaView('about');}
idaP.querySelector('#idaInfo').onclick=()=>{idaP.dataset.view==='about'?idaView('talk'):idaStory();};
idaP.querySelector('#idaPh').onclick=()=>{idaP.dataset.view==='about'?idaView('talk'):idaStory();};   // tap her photo for her story
idaP.querySelector('#idaHow').onclick=()=>idaView('how');idaP.querySelector('#idaBack3').onclick=()=>idaView('about');
idaP.querySelector('#idaBack2').onclick=()=>idaView('talk');
idaFor.onclick=async()=>{if(!window.__npc)return;
  if(Date.now()-idaForArm>4000){idaForArm=Date.now();idaFor.textContent='Sure? Tap again';setTimeout(()=>{idaFor.textContent='Ask her to forget me';},4000);return;}
  idaForArm=0;idaFor.textContent='Ask her to forget me';const ok=await window.__npc.forget();
  const box=idaP.querySelector('#idaForMsg');box.hidden=false;
  if(ok){box.textContent='Ida tears out your page. Next time she meets you, it is like the first time.';idaMem={stage:'stranger',visits:0};idaFriend();idaHello=false;}
  else box.textContent=IDA_LOST;};
/* ---- the menu (Sisi, 10 Dec 2026: "this should be the menu", a real Pâtisserie-Café card; before: eight things, 6 Dec):
   six tabs on the chalkboard, each thing with its own little picture (one shape per kind, its own colours) and a price
   in coins (the card's euros, rounded). Tap one and Ida makes it. Brand names are plain names here. ---- */
const CF_MENU=[
  {k:'espresso',n:'Espresso',t:'coffee',a:'esp',p:2,h:['e','#6a3a22']},
  {k:'espresso doppio',n:'Espresso doppio',t:'coffee',a:'esp2',p:4,h:['e','#6a3a22']},
  {k:'cappuccino',n:'Cappuccino, small',t:'coffee',a:'cup',p:4,h:['c','#e5d2ae']},
  {k:'large cappuccino',n:'Cappuccino, large',t:'coffee',a:'cup',p:5,h:['c','#e5d2ae']},
  {k:'flat white',n:'Flat white',t:'coffee',a:'flat',p:5,h:['c','#d9b98a']},
  {k:'latte macchiato',n:'Latte macchiato',t:'coffee',a:'glass',p:4,c:{X:'#fffdf7',x:'#d9b98a'},h:['g','#d9b98a']},
  {k:'cafe au lait',n:'Café au lait',t:'coffee',a:'mug',p:4,c:{x:'#c8a27a'},h:['c','#c8a27a']},
  {k:'filter coffee',n:'Cup of coffee',t:'coffee',a:'mug',p:3,c:{x:'#4a2e20'},h:['c','#4a2e20']},
  {k:'iced latte',n:'Iced latte',t:'coffee',a:'ice',p:5,c:{X:'#fffdf7',x:'#c8a27a'},h:['g','#c8a27a']},
  {k:'frappe',n:'Frappé',t:'coffee',a:'glass',p:5,c:{X:'#fffdf7',x:'#a8744a'},h:['g','#a8744a']},
  {k:'tea',n:'Tea',s:'Verbena, chamomile, rooibos, green, peppermint, fruit or black',t:'tea',a:'tea',p:4,c:{x:'#c98a4a',Z:'#c98a4a'},h:['g','#c98a4a']},
  {k:'mint tea',n:'Fresh mint tea',t:'tea',a:'tea',p:4,c:{x:'#c8d88a',Z:'#5f9a44'},h:['g','#c8d88a']},
  {k:'ginger tea',n:'Ginger tea with lemon',t:'tea',a:'tea',p:4,c:{x:'#e8c060',Z:'#ffe27a'},h:['g','#e8c060']},
  {k:'milk',n:'Milk, hot or cold',t:'tea',a:'glass',p:3,c:{X:'#ffffff',x:'#fffdf7'},h:['g','#fffdf7']},
  {k:'almond milk',n:'Hot milk with almond syrup',t:'tea',a:'mug',p:4,c:{x:'#f3e2c2'},h:['c','#f3e2c2']},
  {k:'cola',n:'Cola',t:'cold',a:'bottle',p:4,c:{x:'#3a2418',X:'#e8506c'},h:['o','#3a2418']},
  {k:'orange soda',n:'Orange soda',t:'cold',a:'bottle',p:4,c:{x:'#f2a03a',X:'#3a5f96'},h:['o','#f2a03a']},
  {k:'lemonade',n:'Lemonade',t:'cold',a:'bottle',p:5,c:{x:'#f2e27a',X:'#fffdf7'},h:['o','#f2e27a']},
  {k:'iced tea',n:'Iced tea',t:'cold',a:'bottle',p:5,c:{x:'#c97a3a',X:'#8fd17c'},h:['o','#c97a3a']},
  {k:'herbal soda',n:'Elderflower soda',t:'cold',a:'bottle',p:5,c:{x:'#e8e0b0',X:'#9a6ad6'},h:['o','#e8e0b0']},
  {k:'water',n:'Mineral water, still or sparkling',t:'cold',a:'bottle',p:4,c:{x:'#cfe8f0',X:'#4b9bd6'},h:['o','#cfe8f0']},
  {k:'nectar',n:'Nectar',s:'Cloudy apple, rhubarb, blackcurrant or orange',t:'cold',a:'juice',p:4,c:{x:'#e8b84a',X:'#f6dc8a'},h:['g','#e8b84a']},
  {k:'spritzer',n:'Nectar spritzer',t:'cold',a:'juice',p:4,c:{x:'#f0d070',X:'#fffdf7'},h:['g','#f0d070']},
  {k:'fresh juice',n:'Fresh juice',s:'Orange, apple, carrot, ginger, any mix',t:'cold',a:'juice',p:5,c:{x:'#f2a03a',X:'#f6c46a'},h:['g','#f2a03a']},
  {k:'hot lemon',n:'Lemon, hot or cold',t:'cold',a:'juice',p:4,c:{x:'#f6e9a0',X:'#fffdf7',z:'#ffe27a'},h:['g','#f6e9a0']},
  {k:'bitter soda',n:'Bitter soda (no alcohol)',t:'cold',a:'bottle',p:4,c:{x:'#d9483b',X:'#fffdf7'},h:['o','#d9483b']},
  {k:'brioche',n:'Brioche',t:'pastry',a:'brioche',p:3,h:['p','#e8b86a']},
  {k:'croissant',n:'Croissant',t:'pastry',a:'croissant',p:3,h:['p','#e8a84a']},
  {k:'pain au chocolat',n:'Pain au chocolat',t:'pastry',a:'pain',p:3,h:['p','#e8a84a']},
  {k:'raisin swirl',n:'Raisin swirl',t:'pastry',a:'swirl',p:4,c:{z:'#5a2a5e'},h:['p','#d8a066']},
  {k:'apple tart',n:'Apple tart',t:'pastry',a:'tart',p:4,c:{X:'#f2d16b',z:'#e8506c'},h:['p','#f2d16b']},
  {k:'pear tart',n:'Pear tart',t:'pastry',a:'tart',p:5,c:{X:'#e8e0a0',z:'#8fb04a'},h:['p','#e8e0a0']},
  {k:'cake',n:'Chocolate or lemon cake',t:'pastry',a:'cake',p:4,c:{X:'#6a3a24',x:'#f2d16b',z:'#ffe27a'},h:['p','#6a3a24']},
  {k:'mukatz au chocolat',n:'Puck au chocolat',s:'The house cake',t:'pastry',a:'cake',p:5,c:{X:'#4a2e20',x:'#8a5a36',z:'#e8506c'},h:['p','#4a2e20']},
  {k:'eclair',n:'Éclair',t:'pastry',a:'eclair',p:4,c:{X:'#5a3420'},h:['p','#5a3420']},
  {k:'gateau au chocolat',n:'Gâteau au chocolat',t:'pastry',a:'cake',p:4,c:{X:'#5a3420',x:'#6a3a24',z:'#fffdf7'},h:['p','#5a3420']},
  {k:'cheesecake',n:'Cheesecake',t:'pastry',a:'cake',p:4,c:{X:'#fff6dc',x:'#fff0c8',z:'#e8506c'},h:['p','#fff0c8']},
  {k:'petit four',n:'Petit four',t:'pastry',a:'small',p:3,c:{X:'#f4a7b9',x:'#fffdf7',z:'#e8506c'},h:['p','#f4a7b9']},
  {k:'tarte au citron',n:'Tarte au citron',t:'pastry',a:'tart',p:6,c:{X:'#ffe27a',z:'#fffdf7'},h:['p','#ffe27a']},
  {k:'macaron',n:'Macaron',t:'pastry',a:'macaron',p:2,c:{X:'#c9a6e8'},h:['p','#c9a6e8']},
  {k:'florentine',n:'Florentine',t:'pastry',a:'small',p:2,c:{X:'#c99b5c',x:'#4a2e20',z:'#e8b86a'},h:['p','#c99b5c']},
  {k:'financier',n:'Financier',t:'pastry',a:'small',p:4,c:{X:'#e8b86a',x:'#d8a066',z:'#f0c890'},h:['p','#e8b86a']},
  {k:'fruit crumble',n:'Fruit crumble (vegan)',t:'pastry',a:'bowl',p:4,c:{X:'#d8a066',x:'#c96f6f',z:'#f0c890',Z:'#e8506c'},h:['b','#c96f6f']},
  {k:'fruit salad',n:'Fresh fruit salad',t:'breakfast',a:'bowl',p:5,c:{X:'#f2a03a',x:'#ffe27a',z:'#e8506c',Z:'#8fd17c'},h:['b','#f2a03a']},
  {k:'fruit salad with yogurt',n:'Fruit salad with yogurt',t:'breakfast',a:'bowl',p:6,c:{X:'#fffdf7',x:'#f2a03a',z:'#e8506c',Z:'#8fd17c'},h:['b','#fffdf7']},
  {k:'fruit salad with muesli',n:'Fruit salad with muesli and yogurt',t:'breakfast',a:'bowl',p:6,c:{X:'#c99b5c',x:'#fffdf7',z:'#e8506c',Z:'#f2a03a'},h:['b','#c99b5c']},
  {k:'bircher muesli',n:'Bircher muesli',s:'Homemade, also with fruit',t:'breakfast',a:'bowl',p:6,c:{X:'#e5d2ae',x:'#d8c090',z:'#e8506c',Z:'#c99b5c'},h:['b','#e5d2ae']},
  {k:'yogurt with honey',n:'Natural yogurt with honey',t:'breakfast',a:'bowl',p:4,c:{X:'#fffdf7',x:'#fff6e2',z:'#f2c94c',Z:'#f2c94c'},h:['b','#fffdf7']},
  {k:'ham baguette',n:'Baguette, rosemary ham and gruyère',t:'sandwich',a:'baguette',p:4,c:{X:'#e8a0a0',z:'#c97a7a',Z:'#8fd17c'},h:['s','#e8a0a0']},
  {k:'salami baguette',n:'Baguette, salami, parmesan and Dijon',t:'sandwich',a:'bagsal',p:4,c:{X:'#c96f6f',z:'#7a2a2a'},h:['s','#c96f6f']},
  {k:'goat cheese baguette',n:'Baguette, goat cheese, truffle cream and honey',t:'sandwich',a:'baggoat',p:4,c:{z:'#f2c94c',Z:'#6a7a4a'},h:['s','#fffdf7']},
  {k:'ham mozzarella sandwich',n:'Wholegrain, ham and mozzarella',t:'sandwich',a:'bread',p:5,c:{X:'#e8a0a0',z:'#fffdf7',Z:'#fffdf7'},h:['s','#e8a0a0']},
  {k:'brie sandwich',n:'Wholegrain, brie, fig mustard and rocket',t:'sandwich',a:'bread',p:5,c:{X:'#f6ead2',z:'#8a4a6a',Z:'#5f9a44'},h:['s','#f6ead2']},
  {k:'herb cheese sandwich',n:'Wholegrain, herb cream cheese and paprika',t:'sandwich',a:'bread',p:5,c:{X:'#f6ead2',z:'#d9483b',Z:'#8fd17c'},h:['s','#f6ead2']},
  {k:'bruschetta',n:'Bruschetta, mozzarella, tomato and pesto',t:'sandwich',a:'bruschetta',p:5,c:{X:'#fffdf7',z:'#d9483b',Z:'#5f9a44'},h:['s','#d9483b']},
  {k:'chorizo bruschetta',n:'Bruschetta, chorizo, fennel salami and mozzarella',t:'sandwich',a:'bruschetta',p:5,c:{X:'#fffdf7',z:'#b5552a',Z:'#c96f6f'},h:['s','#b5552a']},
  {k:'piadina',n:'Piadina',t:'sandwich',a:'piadina',p:4,c:{X:'#e8a0a0',z:'#fffdf7',Z:'#8fd17c'},h:['s','#f0c890']},
  {k:'toast',n:'Toast with gruyère and ham',t:'sandwich',a:'toast',p:4,h:['s','#f0c890']},
];
const CF_PRICE={};CF_MENU.forEach(it=>CF_PRICE[it.k]=it.p);
/* the card (Sisi, 11 Dec 2026: "like the Dukatz card, leaf through it instead of boxes"): printed paper, sections with a
   rule under the heading, a little sticker, the name and the price on the right (the stickers came back the same morning). On a phone four pages to leaf
   through (arrows, a swipe, the arrow keys); on a computer it lies open like the real card, drinks left and food right,
   two spreads. A tap on a line orders it. */
const CF_MENU_PAL={k:'#2a2430',w:'#fffdf7',W:'#e5d2ae',f:'#f3e2c2',h:'#8a5a36',c:'#4a2e20',C:'#a8744a',v:'#9cb88a',g:'#5f9a44',G:'#a8d08d',
  a:'#5a2a5e',A:'#8e3f8e',y:'#ffe27a',n:'#9a6438',N:'#6b4430',Y:'#c98a4a',T:'#c8a27a',r:'#e8506c',O:'#d98a5a',b:'#d8a066',B:'#f0c890',d:'#4a2e20',S:'#d9c4a3',s:'#c9d3dd',
  x:'#e5d2ae',X:'#f3e2c2',z:'#e8506c',Z:'#5f9a44'};
// the shapes: x and X are each thing's own colours, z and Z its toppings
const CF_ART={
  cup:['...s..s.....','.kkkkkkkkk..','.kffhfhffk..','.kfffhfffkkk','.kwwwwwwwk.k','.kwwwwwwWkkk','..kwwwwWk...','kkkkkkkkkkk.','.kSSSSSSSk..','..kkkkkkk...'],
  flat:['..s..s....','.kkkkkkk..','.kXXXXXk..','.kTTwTTkkk','.kwwwwwk.k','.kwwwwWkkk','..kwwwk...','kkkkkkkkk.','.kSSSSSk..','..kkkkk...'],
  mug:['..s..s....','.kkkkkkk..','.kxxxxxk..','.kwwwwwkkk','.kwwwwwk.k','.kwwwwwk.k','.kwwwwwkkk','.kwwwwWk..','..kkkkk...'],
  esp:['..s.s....','.........','..kkkkk..','..kCcCk..','..kwwwkkk','..kwwWk.k','...kwkkkk','kkkkkkkk.','.kSSSSk..','..kkkk...'],
  esp2:['..s..s....','.kkkkkkk..','.kCcCcCkkk','.kcCcCck.k','.kwwwwwkkk','..kwwwk...','kkkkkkkkk.','.kSSSSSk..','..kkkkk...'],   // one wider cup, a double crema
  glass:['.kkkkkk.','.kXXXXk.','.kXXXXk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
  ice:['.kkkkkk.','.kXXXXk.','.kxwxxk.','.kxxxwk.','.kwxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
  tea:['.s..s....','.........','kkkkkk...','kZZxxkkk.','kxxxxk.k.','kxxxxk.k.','kxxxxkkk.','.kxxk....','..kk.....'],
  bottle:['...kk...','...kk...','..kxxk..','.kxxxxk.','.kxxxxk.','.kXXXXk.','.kXXXXk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
  juice:['.....kz.','....kz..','.kkkkkk.','.kXxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
  croissant:['...kkkkkk...','.kkBbBbBbkk.','kBbBbBbBbBbk','kbBbkkkkbBbk','kbBk....kBbk','.kk......kk.'],   // a crescent, its horns bent down (Vera)
  brioche:['....kkk....','...kBBBk...','..kkbbbkk..','.kBBBBBBBk.','kBBbBBBbBBk','kbbbbbbbbbk','.kYkYkYkYk.','..kkkkkkk..'],   // domed, a top knot, a fluted case
  pain:['.kkkkkkkkkk.','kdBBBBBBBBdk','kdbBbbBbbbdk','kdbbbbbbbbdk','.kkkkkkkkkk.'],
  swirl:['..kkkkkk..','.kBBBBBBk.','kBbkkkkbBk','kBkBBBBkBk','kBkBkkzkBk','kBkBzkBkBk','kBbkkkBbBk','.kBBBBBBk.','..kkkkkk..'],   // a spiral from above
  tart:['k.........','kkk.......','kXXkk.....','kXzXXkk...','kXXXXzXkk.','kbbbbbbbbk','kkkkkkkkkk'],
  cake:['..kkkkkkk.','.kzXXXXXk.','kkkkkkkkk.','kXXXXXXXk.','kxxxxxxxk.','kXXXXXXXk.','kxxxxxxxk.','kkkkkkkkk.'],
  eclair:['.kkkkkkkkk.','kXXXXXXXXXk','kbbbbbbbbbk','.kkkkkkkkk.'],
  macaron:['.kkkkk.','kXXXXXk','kwwwwwk','kXXXXXk','.kkkkk.'],
  small:['.kkkkkk.','kzXXXXXk','kxxxxxxk','kxxxxxxk','.kkkkkk.'],
  bowl:['...kkkkkk...','.kkXXzzXXkk.','kXXzXXZXXzXk','kxxxxxxxxxxk','kkkkkkkkkkkk','.kSSSSSSSSk.','..kSSSSSSk..','...kkkkkk...'],
  baguette:['..kkkkkkkkkk..','.kBBBBBBBBBBk.','kZZZZZZZZZZZZk','kXXXXXXXXXXXXk','kXzXXzXXzXXzXk','.kbbbbbbbbbbk.','..kkkkkkkkkk..'],   // ham folded under lettuce
  bagsal:['..kkkkkkkkkk..','.kBBBBBBBBBBk.','kXzXXzXXzXXzXk','kXXXXXXXXXXXXk','kyyyyyyyyyyyyk','.kbbbbbbbbbbk.','..kkkkkkkkkk..'],   // salami slices over parmesan
  baggoat:['..kkkkkkkkkk..','.kBzBBzBBzBBk.','kwwwwwwwwwwwwk','kwZwwwZwwwZwwk','.kbbbbbbbbbbk.','..kkkkkkkkkk..'],   // goat cheese, honey on the crust
  bread:['.kkkkkkkk.','kNNNNNNNNk','kZzZzZzZzk','kXXXXXXXXk','kNNNNNNNNk','.kkkkkkkk.'],
  bruschetta:['kkkkkkkkkk','kzZzXzZzXk','kbbbbbbbbk','kkkkkkkkkk'],
  piadina:['....kkkkk.','..kkBBBBk.','.kBzZXXBk.','kBBBBBBk..','kkkkkkk...'],
  toast:['.kkkkkkkk.','kBbBbBbBBk','kyyyyyyyyk','kBBBBBBBBk','.kkkkkkkk.'],
};
const CF_SECT={coffee:'Café',tea:'Tea and milk',cold:'Cold drinks',pastry:'Pâtisserie, baked here',breakfast:'Petits déjeuners',sandwich:'Sandwiches'};
const CF_PAGES=[['coffee','tea'],['pastry'],['cold'],['breakfast','sandwich']];   // a computer shows 0+1, then 2+3
const cfmM=document.createElement('div');cfmM.className='modal';cfmM.id='cfmM';
cfmM.innerHTML='<div class="panel cfmp" role="dialog" aria-label="The menu of Café Puck"><div class="cfmhd"><span class="cfmk">Pâtisserie | Café</span><h2 class="cfmh">Puck</h2></div>'+
  '<div class="cfmpg" id="cfmPg"></div>'+
  '<div class="cfmnav"><button type="button" class="cfmprev" aria-label="Previous page"></button><span class="cfmpn" id="cfmPn"></span><button type="button" class="cfmnext" aria-label="Next page"></button></div>'+
  '<p class="cfmn" id="cfmN">Tap a line to order.</p><p class="cfmn sm">Oat or soy milk? Just ask Ida.</p></div>';
document.body.appendChild(cfmM);
CF_PAGES.forEach((secs,i)=>{const pg=document.createElement('div');pg.className='cfmpage';pg.dataset.p=i;
  secs.forEach((t,j)=>{const hd=document.createElement('div');hd.className='cfmsec';hd.appendChild(pgEl('h3','',CF_SECT[t]));if(j===0)hd.appendChild(pgEl('span','cfmcoin','coins'));pg.appendChild(hd);
    CF_MENU.filter(it=>it.t===t).forEach(it=>{const b=document.createElement('button');b.type='button';b.className='cfmi';b.dataset.k=it.k;b.dataset.t=it.t;
      const nm=pgEl('span','cfmnm',it.n);if(it.s)nm.appendChild(pgEl('small','',it.s));
      const pic=document.createElement('span');pic.className='cfmst';if(CF_ART[it.a])pic.appendChild(pxArt(CF_ART[it.a],Object.assign({},CF_MENU_PAL,it.c||{}),true));   // its little sticker (Sisi, 11 Dec: she liked them)
      b.append(pic,nm,pgEl('span','cfmc',String(it.p)));b.setAttribute('aria-label',it.n+', '+it.p+' coins');
      b.onclick=()=>{closeCafeMenu();cafePay(it.k);};pg.appendChild(b);});});
  cfmM.querySelector('#cfmPg').appendChild(pg);});
let cfmAt=0;
const cfmWide=()=>innerWidth>=720;   // room for the open card, two pages side by side
const cfmCount=()=>cfmWide()?Math.ceil(CF_PAGES.length/2):CF_PAGES.length;
function cfmShow(i,dir){const n=cfmCount();cfmAt=Math.max(0,Math.min(n-1,i));const w=cfmWide(),P=cfmM.querySelector('#cfmPg');
  P.classList.toggle('wide',w);
  cfmM.querySelectorAll('.cfmpage').forEach(pg=>{const p=+pg.dataset.p;pg.hidden=w?Math.floor(p/2)!==cfmAt:p!==cfmAt;});
  cfmM.querySelector('#cfmPn').textContent=(cfmAt+1)+' / '+n;
  cfmM.querySelector('.cfmprev').disabled=cfmAt===0;cfmM.querySelector('.cfmnext').disabled=cfmAt===n-1;
  P.scrollTop=0;if(dir){P.classList.remove('flipL','flipR');void P.offsetWidth;P.classList.add(dir>0?'flipR':'flipL');}}
const cfmFlip=d=>{const i=cfmAt+d;if(i<0||i>=cfmCount())return;cfmShow(i,d);try{Sfx.paper(.25);}catch(e){}};
cfmM.querySelector('.cfmprev').onclick=()=>cfmFlip(-1);cfmM.querySelector('.cfmnext').onclick=()=>cfmFlip(1);
// a swipe leafs through, like a real card
{let sx=null,sy=0;const P=cfmM.querySelector('#cfmPg');
  P.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;},{passive:true});
  P.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)cfmFlip(dx<0?1:-1);},{passive:true});}
addEventListener('keydown',e=>{if(!cfmM.classList.contains('show'))return;if(e.key==='ArrowRight'){cfmFlip(1);e.preventDefault();}else if(e.key==='ArrowLeft'){cfmFlip(-1);e.preventDefault();}},true);
addEventListener('resize',()=>{if(cfmM.classList.contains('show'))cfmShow(Math.min(cfmAt,cfmCount()-1));});
function cfmFit(){cfmShow(0);}
cfmShow(0);
function openCafeMenu(){if(idaAwayNow()){idaNoteSay();return;}   /* nobody behind the bar */cfmM.querySelector('#cfmN').textContent='Tap a line to order. You have '+wallet().n+' coins.';cfmM.classList.add('show');cfmFit();}
/* ---- ordering (Sisi, 8 Dec 2026: "real verbs", a café like SimCity's): everything on the menu has a price in coins. You
   pay, Ida makes it (the machine hisses and steams), and a few seconds later it is in your hands. Sit down and you sip
   it, now and then. It lasts a while, then it's finished; it stays in the café when you leave. Nothing is stored. ---- */
const CF_MAKE=4500,CF_KEEP=180000;
let cfOrd=null,cfHeld=null,cfIdaSay=null,cfSitT=0,cfSeatAsked=false;
function cfIda(t,ms){if(idaAwayNow())return;   // she isn't here to say it
  cfIdaSay={t,until:performance.now()+(ms||4500)};}
const CF_SAY={'cafe au lait':'café au lait',eclair:'éclair',frappe:'frappé','gateau au chocolat':'gâteau au chocolat','filter coffee':'cup of coffee',cake:'slice of cake',water:'water','hot lemon':'lemon'};
function cfName(k){return CF_SAY[k]||k;}   // how Ida says it
function cafeOrder(k,tip){const p=CF_PRICE[k];if(!p)return false;tip=Math.max(0,Math.min(3,tip|0));
  if(cfOrd){cfIda('One thing at a time, dear. Yours is nearly ready.');return false;}
  const w=wallet();if(w.n<p){try{Sfx.err();}catch(e){}cfIda("That's "+p+" coins, dear. The garden grass always has a few.",5500);return false;}
  if(w.n<p+tip)tip=0;w.n-=p+tip;saveWallet();try{Sfx.coin(false);}catch(e){}cfHeld=null;cfOrd={k,at:performance.now()+CF_MAKE};
  npcEvent('ida','order',{item:k});   // after two of the same it is "your usual" (on the server, in your own row)
  const n=cfName(k),a=/^[aeiou]/.test(n)?'An ':'A ';
  if(tip){const T=cfpTips();T.n=(T.n||0)+tip;T.times=(T.times||0)+1;try{localStorage.setItem('garden-ida-tips',JSON.stringify(T));}catch(e){}
    cfIda(T.times===1?'Oh, a tip! That goes in the jar. Thank you, dear. '+a+n+', coming right up.':
      [a+n+', and thank you for the tip.','You spoil me. '+a+n+', coming up.','The jar thanks you. '+a+n+' for you.'][Math.floor(Math.random()*3)]);
    setTimeout(()=>{try{Sfx.coin(true);}catch(e){}},250);setTimeout(()=>{try{Sfx.pour();}catch(e){}},700);return true;}
  cfIda([a+n+', coming right up.','One '+n+'. Give me a moment.',a+n+'. Good choice.'][Math.floor(Math.random()*3)]);
  setTimeout(()=>{try{Sfx.pour();}catch(e){}},500);return true;}
function cafeOrderTick(){if(!cfOrd||performance.now()<cfOrd.at)return;
  cfHeld={k:cfOrd.k,at:performance.now(),until:performance.now()+CF_KEEP};cfOrd=null;try{Sfx.paper(.3);}catch(e){}
  const nm=(me().name||'').trim().split(/\s+/)[0];let tip=0;try{tip=localStorage.getItem('garden-cafe-gifttip')?0:1;localStorage.setItem('garden-cafe-gifttip','1');}catch(e){}
  cfIda(tip?'Here you go'+(nm?', '+nm:'')+'. Or treat someone: just tap them.':'Here you go'+(nm?', '+nm:'')+'. Enjoy.',tip?6500:4500);}
// what you hold, small: a cup, a glass, a bowl or a pastry on a plate
const CF_ITEM={};CF_MENU.forEach(it=>CF_ITEM[it.k]=it.h);
function cfItem(k,x,y){const [f,c]=CF_ITEM[k]||['c','#e5d2ae'];
  if(f==='c'){R(x,y,6,6,CF_INK);R(x+1,y+1,4,4,'#fffdf7');R(x+1,y+1,4,1,c);R(x+6,y+2,2,1,CF_INK);R(x+7,y+2,1,2,CF_INK);R(x+6,y+3,1,1,CF_INK);return;}
  if(f==='e'){R(x+1,y+1,5,5,CF_INK);R(x+2,y+2,3,3,'#fffdf7');R(x+2,y+2,3,1,c);R(x+6,y+3,1,1,CF_INK);return;}
  if(f==='g'){R(x,y-1,5,7,CF_INK);R(x+1,y,3,5,c);R(x+1,y,3,1,'#cfe8a8');R(x+1,y+4,3,1,shade(c,-.15));return;}
  if(f==='o'){R(x+1,y-3,3,2,CF_INK);R(x,y-1,5,8,CF_INK);R(x+1,y,3,6,c);R(x+1,y+2,3,2,'#fffdf7');R(x+1,y,1,6,shade(c,.25));return;}   // a bottle
  if(f==='s'){R(x-1,y+1,10,5,CF_INK);R(x,y+2,8,1,'#f0c890');R(x,y+3,8,1,c);R(x,y+4,8,1,'#d8a066');return;}   // a sandwich
  if(f==='b'){R(x-1,y+2,8,4,CF_INK);R(x,y+3,6,2,'#d98a5a');R(x,y+2,6,1,c);R(x+1,y+2,1,1,'#ffe27a');R(x+4,y+2,1,1,'#e8506c');return;}
  R(x-1,y+4,9,2,CF_INK);R(x,y+4,7,1,'#e6eef2');R(x,y+1,6,3,CF_INK);R(x+1,y+2,4,1,c);R(x+1,y+1,4,1,shade(c,.2));}
function cfHeldK(){if(cfHeld&&(performance.now()>cfHeld.until||cfEatE(cfHeld)>CF_EAT_END))cfHeld=null;return cfHeld&&cfHeld.k;}
const cfEatE=h=>h&&h.at?(performance.now()-h.at)/1000:0;   // seconds since it came into your hands
// in your hand at the side while you stand; seated it rests at your chest and comes up to your mouth now and then
function cfHeldDraw(x,fy,t,seated){const k=cfHeldK();if(k)cfHand(k,x,fy,t,seated,cfEatE(cfHeld));}
/* eating and drinking (Sisi, 11 Dec 2026: "when you get your food you should see your character eat or drink it"): every few
   seconds a bite or a sip, the item up at the mouth; food gets smaller bite by bite, a drink goes down in the glass; after
   the last one an empty cup or plate for a moment, then it's gone. Sitting and standing, and others see it too (their
   game counts from when it saw the treat in their hands). e: seconds since it came; none for the residents (they loop). */
const CF_BITES=5,CF_BITE_EVERY=7,CF_BITE_LEN=1.4,CF_EAT_END=CF_BITES*CF_BITE_EVERY+3;
function cfEat(e){const n=Math.floor(e/CF_BITE_EVERY),ph=e-n*CF_BITE_EVERY;
  return {up:n<CF_BITES&&ph>CF_BITE_EVERY-CF_BITE_LEN,ph:(ph-(CF_BITE_EVERY-CF_BITE_LEN))/CF_BITE_LEN,left:Math.max(0,1-Math.min(n,CF_BITES)/CF_BITES),done:n>=CF_BITES};}
const cfDrinkK=k=>'ceog'.includes((CF_ITEM[k]||'c')[0]);
function cfHand(k,x,fy,t,seated,e){const loop=e===undefined,E=cfEat(loop?(t%(CF_BITES*CF_BITE_EVERY)):e),drink=cfDrinkK(k);
  if(loop)E.left=1,E.done=false;
  const hx=E.up?x+2:seated?x+3:x+5,hy=E.up?(seated?fy-15:fy-18):seated?fy-12:fy-15;   // up: against the mouth (the avatar's face row is fy-16)
  if(E.done){cfItemLeft(k,hx,hy,0,drink);return;}   // empty: the cup or the plate, a moment longer
  cfItemLeft(k,hx,hy,E.left,drink);
  if(E.up&&drink&&E.ph>.3&&E.ph<.8)R(hx-1,fy-21,1,1,'#fffdf7');}   // a little sip
// the item, with only part of it left: food bitten from the right, a drink lower in its cup
function cfItemLeft(k,x,y,left,drink){if(left>=1){cfItem(k,x,y);return;}
  if(drink){cfItem(k,x,y);const f=(CF_ITEM[k]||['c'])[0],ins=f==='g'||f==='o'?[x+1,y,3,f==='o'?6:5]:f==='e'?[x+2,y+2,3,3]:[x+1,y+1,4,4];
    const gone=Math.round(ins[3]*(1-left));if(gone>0)R(ins[0],ins[1],ins[2],gone,'#fffdf7');return;}   // the empty part of the cup
  X.save();X.beginPath();{const wl=2+Math.max(0,Math.round(10*left));X.rect(x-2,y-4,wl-1,14);X.rect(x-3+wl,y+1,1,9);}/* a bite notch at the top of the cut */X.rect(x-2,y+4,12,4);X.clip();cfItem(k,x,y);X.restore();}   // the plate stays, the food gets shorter
// giving a treat to another player: your presence says "to whom, what, which time" for a few seconds; their game takes it
// into their hands (once per gift) and Ida tells them who it's from
let cfGift=null,cfGiftN=0;const cfGiftSeen={},cfPeerAt={};
function cfHeldIdx(){const k=cfHeldK();return k?CF_MENU.findIndex(q=>q.k===k)+1:0;}
function cfGiftOut(){return cfGift&&cfGift.until>performance.now()?[cfGift.to,cfGift.i,cfGift.n]:null;}
function cafeGiftTo(p){const i=cfHeldIdx();if(!i)return;cfGift={to:p.id,i,n:++cfGiftN,until:performance.now()+8000};cfHeld=null;lastPres='';
  try{Sfx.yay();}catch(e){}cfIda('That was kind of you.',3500);}
function cafeGiftsIn(){const mine=myPeer();livePeers().forEach(p=>{if(p.scene!=='house'||p.hr!==5||!p.gf||p.gf[0]!==mine)return;const key=p.id+':'+p.gf[2];if(cfGiftSeen[key])return;cfGiftSeen[key]=1;
  const it=CF_MENU[p.gf[1]-1];if(!it)return;cfHeld={k:it.k,at:performance.now(),until:performance.now()+CF_KEEP};try{Sfx.paper(.3);}catch(e){}cfIda('From '+p.name+'. Enjoy.',5000);});}
function cafeBubbles(items){if(cfThing&&cfThing.until>performance.now())items.push({id:'cfthing',x:cfThing.x,y:cfThing.y,t:cfThing.t});if(!cfIdaSay||cfIdaSay.until<performance.now())return;const st=idaState();items.push({id:'ida',x:st.x,y:st.y,t:cfIdaSay.t});}
function closeCafeMenu(){cfmM.classList.remove('show');}
/* paying, the way it's done now (Sisi, 11 Dec 2026): the reader turns round to you and asks about a tip. No tip is a
   button like the others, never smaller or greyed out. A tip goes to Ida: she thanks you, and what you gave her over
   time stays in the browser (garden-ida-tips) for her later lines. */
const cfpM=document.createElement('div');cfpM.className='modal';cfpM.id='cfpM';
cfpM.innerHTML='<div class="panel cfpp" role="dialog" aria-label="Pay"><div class="cfpscr"><p class="cfpit" id="cfpIt"></p><p class="cfpq">Add a tip for Ida?</p>'+
  '<div class="cfpg" id="cfpG"></div><p class="cfpt" id="cfpT"></p></div><button type="button" class="cfpx">Cancel</button></div>';
document.body.appendChild(cfpM);
let cfpK=null;
function cfpTips(){try{return JSON.parse(localStorage.getItem('garden-ida-tips')||'{}');}catch(e){return {};}}
function cafePay(k){const p=CF_PRICE[k];if(!p)return;
  if(cfOrd||wallet().n<p){cafeOrder(k);return;}   // Ida says why: one thing at a time, or the price
  cfpK=k;const it=CF_MENU.find(q=>q.k===k),G=cfpM.querySelector('#cfpG');G.textContent='';
  cfpM.querySelector('#cfpIt').textContent=(it?it.n:k)+'  '+p+(p===1?' coin':' coins');
  [0,1,2,3].forEach(t=>{const b=document.createElement('button');b.type='button';b.className='cfpb';b.dataset.tip=t;
    b.textContent=t?'+'+t:'No tip';if(t)b.appendChild(pgEl('small','',t===1?'coin':'coins'));
    b.disabled=wallet().n<p+t;b.onclick=()=>{cfpM.classList.remove('show');cafeOrder(k,t);};G.appendChild(b);});
  cfpM.querySelector('#cfpT').textContent='You have '+wallet().n+' coins.';
  cfpM.classList.add('show');setTimeout(()=>{const b=G.querySelector('.cfpb');b&&b.focus();},30);}
cfpM.querySelector('.cfpx').onclick=()=>cfpM.classList.remove('show');
cfpM.addEventListener('click',e=>{if(e.target===cfpM)cfpM.classList.remove('show');});
addEventListener('keydown',e=>{if(!cfpM.classList.contains('show'))return;if(e.key==='Escape')cfpM.classList.remove('show');
  const n='0123'.indexOf(e.key);if(n>=0){const b=cfpM.querySelector('.cfpb[data-tip="'+n+'"]');if(b&&!b.disabled)b.click();}});
addEventListener('keydown',e=>{if(e.key==='Escape'&&cfmM.classList.contains('show'))closeCafeMenu();});
/* ---------- the café's record player (Sisi, 6 Dec 2026: "an interactive record player"): tap it, pick a record, and the
   café plays that tune for you (café jazz unless you choose another). The choice stays on this device. ---------- */
const CF_RECS=[['cafe','Café jazz','#c98a4a'],['kitchen','Breakfast','#f2c94c'],['tree','Treehouse','#58a84a'],['home','Cottage','#e8a060'],['sea','Seaside','#4fb3e8'],['forest','Forest','#3d7a34']];
let cfRec='cafe';   // no record player in the café any more (Sisi, 8 Dec 2026): it always plays its own jazz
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
window.__cafeSparks=()=>cfSparks.filter(q=>!q.small).length;
window.__cafeSeats=()=>CF_SEATS.map(q=>[q[0],q[1]]);
window.__idaWipe=k=>{const T=Math.floor(Date.now()/1000/IDA_CYC);for(let c=T;c<T+40;c++){const P=idaPath(c%IDA_TRIPS.length);if(k!=='bar'&&c%IDA_TRIPS.length!==k)continue;
  let len=0;for(let i=1;i<P.length;i++)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);const at=c*IDA_CYC+(k==='bar'?23:55+len/IDA_SP+3);
  const off=at*1000-Date.now();const n0=Date.now;Date.now=()=>n0()+off;return off;}};   // tests and screenshots: jump the clock to a wipe
window.__cafeFind=k=>{const f=CF_FINDS.find(q=>q.k===k);if(f)cafeFocus((f.box[0]+f.box[2])/2,(f.box[1]+f.box[3])/2);return f?[(RX+(f.box[0]+f.box[2])/2)*S,(RY+(f.box[1]+f.box[3])/2)*S]:null;};
window.__cafeThing=()=>cfThing&&cfThing.until>performance.now()?cfThing.t:null;
window.__cafeTips=()=>cfpTips();
window.__cafeEatSkip=sec=>{if(cfHeld&&cfHeld.at)cfHeld.at-=sec*1000;return cfHeldK();};
window.__cafeCoins=n=>{const w=wallet();w.n=n;saveWallet();return w.n;};
window.__cafe=()=>({order:cfOrd&&cfOrd.k,held:cfHeldK(),eat:cfHeld?cfEat(cfEatE(cfHeld)):null,say:cfIdaSay&&cfIdaSay.until>performance.now()?cfIdaSay.t:null,coins:wallet().n,room:scene==='house'&&hroom===5,seat:cSeat,x:Math.round(av.x),y:Math.round(av.y),open:!idaP.hidden,busy:idaBusy,log:idaLog.slice(),near:houseNear&&houseNear.k||null,view:idaP.dataset.view||'talk',mood:idaMood});
// the tests tap what a player would see: when the view (which follows you) doesn't show a spot, the avatar is first put on
// the floor next to it, as if they had walked there
function cafeFocus(x,y){const sx=(RX+x)*S,sy=(RY+y)*S;if(sx>30&&sx<innerWidth-30&&sy>70&&sy<innerHeight-90)return;
  let best=null,bd=1e9;for(let dy=-40;dy<=120;dy+=4)for(let dx=-40;dx<=40;dx+=4){const ax=x+dx,ay=y+dy;if(cafeBlocked(ax,ay)||ay>CF_TB-8)continue;const d=dx*dx+dy*dy;if(d<bd){bd=d;best=[ax,ay];}}
  if(best){cSeat=null;av.x=best[0];av.y=best[1];av.target=null;cfCam=null;roomOrigin();}}
window.__cafeBox=()=>{const x0=112,x1=144,y=CFH-15;cafeFocus((x0+x1)/2,y+20);return [(RX+x0)*S,(RY+y-12)*S,(RX+x1)*S,(RY+y)*S];};   /* tests: the big flower box on the front wall right of the parasol, in screen pixels */
window.__cafeFocus=(x,y)=>cafeFocus(x,y);window.__cafeWalk=(x,y)=>cGo(x,y);window.__cafeGo=(x,y)=>{cSeat=null;av.x=x;av.y=y;av.target=null;cfCam=null;roomOrigin();};
window.__cafeCam=()=>({cam:cfCam&&{x:Math.round(cfCam.x),y:Math.round(cfCam.y)},home:cfCamHome,me:[(RX+av.x)*S,(RY+av.y-12)*S],px:[RX+Math.round(av.x),RY+Math.round(av.y)]});
window.__cafeSpot=k=>{const o=CF_OBJ.find(q=>q.k===k);if(!o)return null;if(av.target&&!av.target.onArrive&&cSeat===null){av.x=av.target.x;av.y=av.target.y;av.target=null;av.hop=null;av.moving=false;}cfCam=null;roomOrigin();   // tests: the view rests before a spot is read (it glided on while you still walked in)
  const b=o.box;cafeFocus((b[0]+b[2])/2,(b[1]+b[3])/2);return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
// leaving the café any way (the door, the map, another place): the panel closes and the visit's talk starts fresh
let cfWas=false;setInterval(()=>{const on=scene==='house'&&hroom===5;if(cfWas&&!on){closeIda();idaReset();cfHeld=null;cfOrd=null;cfIdaSay=null;cfSeatAsked=false;cfSitT=0;}cfWas=on;},300);
// on a phone the keyboard covers the bottom of the screen: the panel moves up above it
if(window.visualViewport){const vv=window.visualViewport,fit=()=>{const kb=Math.max(0,innerHeight-vv.height-vv.offsetTop);idaP.style.bottom=kb>60?(kb+8)+'px':'';};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}

// a coat stand by the door: a dark wooden pole on three feet, a hat, a scarf and somebody's tote bag on its hooks
function cfCoatStand(x,y){X.globalAlpha=.2;ell(x+2,y+1,7,1,'#3a2418');X.globalAlpha=1;
  R(x-6,y-1,13,2,CF_INK);R(x-5,y-1,11,1,'#6a4228');R(x-1,y-34,3,34,CF_INK);R(x,y-34,1,33,'#8a5a36');
  R(x-5,y-33,11,2,CF_INK);R(x-4,y-33,9,1,'#a8744a');
  R(x-8,y-37,8,4,CF_INK);R(x-7,y-36,6,2,'#c9714f');R(x-9,y-33,10,1,CF_INK);   // a hat
  R(x+2,y-32,5,14,CF_INK);R(x+3,y-31,3,12,'#4f8a5a');for(let k=0;k<4;k++)R(x+3,y-29+k*3,3,1,'#f2c94c');   // a striped scarf
  R(x-8,y-30,6,10,CF_INK);R(x-7,y-29,4,8,'#e8dcc0');R(x-6,y-26,2,2,'#c9714f');}   // a tote bag

// the café's name in the sky above it, set like the garden's "Sisi's Garden" (Sisi, 8 Dec 2026: lay it out like the garden)
const cfTitle=document.createElement('div');cfTitle.className='title cftitle';cfTitle.innerHTML='<div class="t1">Caf\u00e9</div><div class="t2">Puck</div>';cfTitle.hidden=true;document.body.appendChild(cfTitle);
/* the name sits where the garden's title sits when you come in, then scrolls with the room */
let cfTitleW=null;function cfTitleWy(){if(cfTitleW===null){const g=parseFloat(document.getElementById('title')?.style.top)||0;   /* its resting place, not where the garden's scroll left it */if(g<=0)return 0;cfTitleW=g/S-RY;}return (RY+cfTitleW)*S;}
function cafeTitlePlace(){const h=cfTitle.offsetHeight||Math.round(48*(titleS||S)),roof=(RY-20)*S,y0=roof-h-10*(titleS||S),gt=cfTitleWy(),y=Math.round(gt>0?gt:cfTall()?(RY-66)*S-h:y0);   /* Sisi, 15 Dec 2026: the name at the same height as the garden's title */   /* phone: the name hangs on the tall wall above the shelf (Sisi: higher) */   /* phone (Sisi, 14 Dec 2026: "too far down"): halfway up the sky between the buttons and the roof */cfTitle.hidden=y<(cafeDesk()||gt>0?8:56);   // just above the roof's ridge, as big as the garden's title (11 Dec); no room above it: no name   // above the roof's ridge (9 Dec: the roof is taller now)   // no room above the roof (a phone with the terrace): no title on top of the bar
  cfTitle.style.setProperty('--s',titleS||S);cfTitle.style.top=Math.round(y)+'px';cfTitle.style.left=Math.round((RX+CFW/2)*S-innerWidth/2)+'px';}
setInterval(()=>{if(!(scene==='house'&&hroom===5)){if(!cfTitle.hidden)cfTitle.hidden=true;cfTitleW=null;}},250);
window.__cafeFree=(x,y)=>!cafeBlocked(x,y);   // tests: is this floor walkable
window.__idaNow=()=>{const s=idaState(),A=idaNow().a;return {act:A.act,talk:idaTalkNow(),x:s.x,y:s.y,sit:s.sit,away:s.away||null,walk:!!s.walk,out:!!s.out};};
