/* ================= the kitchen: a second room in the cottage, through the door on the right (Sisi, 2 Dec 2026) ===========
   Same size as the living room. Along the back wall: counter with a cutting board, jars and bottles, the stove (a pot that
   always simmers, the kettle, a frying pan), the sink under a window, and the fridge. In the middle a little table with
   two chairs. Fry an egg at the stove, make tea with the kettle, open the fridge, sit at the table, wash up at the sink.
   Everything here is only on your screen, except where you stand and whether you sit (friends see that). */
let hroom=0;   // 0 living room, 1 kitchen, 2 arcade hall, 3 treehouse
const KDOOR={y0:100,y1:122,y:111};   // the doorway between the rooms: right wall of the living room, left wall of the kitchen
const KCOL=[[0,0,158,84],[158,0,212,88],[86,132,126,149],[70,138,86,151],[126,138,142,151],[182,188,206,204]];
const KCHAIR=[[78,152],[134,152]];   // where a sitter's feet are
let kSeat=null,kEgg=null,kTea=null,kFridge=false,kWash=0,kPlate=false,kMug=0;
function kitchenBlocked(x,y){
  if(x<8&&!(y>KDOOR.y0&&y<KDOOR.y1))return true;
  if(x>RW-8||y<WALL+10||y>RH-3)return true;
  for(const [a,b,c,d] of KCOL)if(x>a&&x<c&&y>b&&y<d)return true;
  return false;
}
const KOBJ=[
  {x:12,y:KDOOR.y,label:'Living room',act:()=>{kSeat=null;av.target={x:-8,y:KDOOR.y};},box:[-6,94,16,128]},
  {x:84,y:92,get label(){return ovenOn()&&!visiting?'Cook':kEgg?'Frying…':'Fry an egg';},act:()=>{if(ovenOn()&&!visiting)openCookCard();else kFry();},box:[60,40,92,84]},   /* with the oven upgrade (10-house.js): cook what you grew */
  {x:106,y:92,get label(){return kTea?'Kettle is on':'Make tea';},act:()=>kMakeTea(),box:[92,22,114,84]},
  {x:136,y:92,label:'Wash up',act:()=>kWashUp(),box:[114,6,156,84]},
  {x:182,y:94,get label(){return kFridge?'Close fridge':'Open fridge';},act:()=>{kFridge=!kFridge;try{Sfx.click();}catch(e){}},box:[158,2,208,88]},
  {x:106,y:160,get label(){return kSeat!==null?'Get up':'Sit down';},act:()=>{if(kSeat!==null)kStand();else kSit();},box:[70,126,142,156]},
];
function enterKitchen(){hroom=1;kSeat=null;av.x=6;av.y=KDOOR.y;av.target={x:26,y:KDOOR.y};av.back=false;lastPres='';try{Sfx.door(.35);}catch(e){}setPrompt(null);}
function leaveKitchen(){hroom=0;kSeat=null;kFridge=false;av.x=RW-6;av.y=KDOOR.y;av.target={x:RW-26,y:KDOOR.y};av.back=false;lastPres='';try{Sfx.door(.35);}catch(e){}setPrompt(null);}
// walk there; if the table is in the way, go around it (one stop in between)
function kGo(tx,ty,cb){
  const clear=(ax,ay,bx,by)=>{for(let i=1;i<=24;i++){const k=i/24;if(kitchenBlocked(ax+(bx-ax)*k,ay+(by-ay)*k))return false;}return true;};
  if(!clear(av.x,av.y,tx,ty))for(const [wx,wy] of [[av.x,172],[56,172],[156,172],[56,116],[156,116],[106,116],[106,180]])
    if(clear(av.x,av.y,wx,wy)&&clear(wx,wy,tx,ty)){av.target={x:wx,y:wy,onArrive:()=>{av.target={x:tx,y:ty,onArrive:cb};}};return;}
  av.target={x:tx,y:ty,onArrive:cb};
}
function kSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===1&&p.ks)s.add(p.ks-1);});return s;}
function kSit(){const taken=kSeatsTaken();let s=[0,1].filter(i=>!taken.has(i));if(!s.length){try{Sfx.err();}catch(e){}return;}
  if(s.length>1&&av.x>106)s=[1];const [x,y]=KCHAIR[s[0]];
  kGo(x+(s[0]?14:-14),y+2,()=>{if(kSeatsTaken().has(s[0]))return;kSeat=s[0];av.x=x;av.y=y;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}});}
function kStand(){if(kSeat===null)return;const [x,y]=KCHAIR[kSeat];av.x=x+(kSeat?14:-14);av.y=y+2;kSeat=null;lastPres='';}
function kFry(){if(kEgg)return;kEgg={t:0};try{Sfx.plop();Sfx.sizzle(4.2);}catch(e){}}
function kMakeTea(){if(kTea)return;kTea={t:0};}
function kWashUp(){kWash=2;kPlate=false;kMug=0;try{Sfx.pour(0,.6);}catch(e){}}
function kitchenPointer(lx,ly){
  if(kSeat!==null){const b=KOBJ[5].box;if(!(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]))kStand();}
  if(lx<16&&ly>94&&ly<128){kGo(-8,KDOOR.y);return;}
  for(const o of KOBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){if(o===KOBJ[5]){if(kSeat!==null)kStand();else kSit();return;}kGo(o.x,o.y,o.act);return;}}
  kGo(clamp(lx,9,RW-9),clamp(ly,WALL+11,RH-4));
}
function kitchenUpdate(dt,t){
  if(av.x<-3){leaveKitchen();return;}
  if(kSeat!==null){if(av.moving||av.hop||av.target&&!av.target.onArrive)kStand();else{const [x,y]=KCHAIR[kSeat];av.x=x;av.y=y;}}
  houseNear=null;let bd=1e9;
  for(const o of KOBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<26&&d<bd){bd=d;houseNear=o;}}
  if(houseNear)setPrompt(houseNear.label,'E');else setPrompt(null);
  if(kFridge&&Math.hypot(av.x-182,av.y-94)>46)kFridge=false;
  if(kEgg){kEgg.t+=dt;if(kEgg.t>4.4){kEgg=null;kPlate=true;try{Sfx.yay(.3);}catch(e){}}}
  if(kTea){kTea.t+=dt;if(kTea.t>1.1&&!kTea.w){kTea.w=1;try{Sfx.kettle();}catch(e){}}if(kTea.t>3){kTea=null;kMug=performance.now();}}
  if(kWash>0)kWash=Math.max(0,kWash-dt);
  if(Math.random()<dt*3)spawn({kind:'ksteam',x:80+Math.random()*6,y:28,vx:(Math.random()-.5)*3,vy:-7-Math.random()*4,life:1.6});   // the pot simmers
  if(kTea&&Math.random()<dt*(kTea.t>1.1?14:4))spawn({kind:'ksteam',x:111,y:33,vx:4+Math.random()*4,vy:-9-Math.random()*6,life:1.2});
  if(kMug&&performance.now()-kMug<40000&&Math.random()<dt*2)spawn({kind:'ksteam',x:118,y:132,vx:(Math.random()-.5)*2,vy:-5,life:1.3});
  parts.forEach(q=>{if(q.kind==='ksteam'){q.age+=dt;q.x+=q.vx*dt+Math.sin(q.age*5+q.y)*.08;q.y+=q.vy*dt;}});
  parts=parts.filter(q=>q.kind!=='ksteam'||q.age<q.life);
}

/* ---------- drawing ---------- */
const kFlame=(x,y,t,k)=>{const f=Math.floor(t*10+k)%3;[[-4,0],[-2,-1],[0,0],[2,-1],[4,0]].forEach(([dx,dy],i)=>{const h=1+((i+f)%3===0?1:0);R(x+dx,y+dy-h,1,h,(i+f)%2?'#ffb33c':'#ff7a2a');R(x+dx,y+dy,1,1,'#5aa8ff');});};
function drawKitchenBack(t,nt){
  // back wall: cream above, white tiles behind the counter
  R(0,0,RW,WALL,'#f6ead2');R(0,0,RW,3,'#e8d6b2');
  R(0,16,158,WALL-16,'#eef3f2');for(let y=16;y<WALL;y+=7)R(0,y,158,1,'#d5e0df');for(let r=0,y=16;y<WALL;y+=7,r++)for(let x=(r%2)*5;x<158;x+=10)R(x,y,1,7,'#d5e0df');
  // window over the sink (the same sky as in the living room)
  R(118,4,32,26,'#ffffff');R(120,6,28,22,mix('#8fc8f0','#1f2a5a',nt));R(120,21,28,7,mix('#7dc46c','#2a4a3a',nt));R(120,20,28,1,mix('#5aa84a','#22402f',nt));
  if(nt>.3){[[123,9],[131,12],[142,8],[138,15]].forEach(([a,b])=>R(a,b,1,1,'#ffffff'));}else{R(124,10,6,2,'#ffffff');R(126,9,3,1,'#ffffff');}
  R(133,6,2,22,'#ffffff');R(116,30,36,2,'#e2d0ac');
  R(140,25,6,5,'#c0573a');R(140,25,6,1,'#d9744c');R(141,21,1,4,'#4f9e43');R(143,19,1,6,'#58a84a');R(145,22,1,3,'#4f9e43');R(140,20,2,1,'#78c65e');R(144,18,2,1,'#78c65e');   // herbs on the sill
  // spice shelf with four jars
  R(8,26,32,2,'#a8714a');R(8,28,32,1,'#7a4a2c');
  [['#c0573a',10],['#e2a35c',17],['#7a9a3a',24],['#8a5a36',31]].forEach(([c,x])=>{R(x,19,5,7,'#e9f1f4');R(x,22,5,4,c);R(x,18,5,1,'#2a2430');R(x,19,1,7,'#ffffff');});
  // range hood over the stove
  R(70,4,40,3,'#9aa3a8');R(66,7,48,10,'#cfd6da');R(66,7,48,1,'#e8eef0');R(66,16,48,2,'#9aa3a8');R(74,10,32,1,'#b5bec3');R(74,13,32,1,'#b5bec3');
  g.globalAlpha=.35;R(70,18,40,2,'#fff3c8');g.globalAlpha=1;
}
function drawCounter(x0,x1){R(x0,42,x1-x0,14,'#efe7da');R(x0,42,x1-x0,1,'#ffffff');R(x0,55,x1-x0,2,'#c9bfae');
  R(x0,57,x1-x0,26,'#8fc2ae');R(x0,82,x1-x0,2,'#5e8f7c');for(let x=x0;x<x1;x+=22){R(x,57,1,25,'#6f9f8b');const m=Math.min(x+22,x1);if(m-x>8){R(x+3,60,m-x-6,19,'#9fcfbb');R(Math.round((x+m)/2)-2,63,4,1,'#e8d6b2');}}}
function drawKitchenStuff(t){
  drawCounter(0,66);drawCounter(112,158);
  // cutting board with a halved red onion and a knife
  R(10,45,24,8,'#d9b07a');R(10,45,24,1,'#ecc993');R(10,52,24,1,'#b5884e');
  ell(17,48,4,2,'#9a4a8a');ell(17,48,3,1,'#e7c6e4');R(16,48,2,1,'#c58ac0');ell(25,49,3,2,'#7a3a6e');R(24,47,2,1,'#b06aa4');
  R(28,46,5,1,'#cfd6da');R(28,47,5,1,'#9aa3a8');R(33,46,2,2,'#2a2430');
  // flour jars and two bottles
  R(40,30,10,13,'#f4f6f8');R(40,30,10,1,'#ffffff');R(40,36,10,1,'#cfd6da');R(41,28,8,2,'#cfd6da');R(40,42,10,1,'#b5bec3');
  R(53,30,4,13,'#3a5a2a');R(54,26,2,4,'#3a5a2a');R(54,25,2,1,'#c9962a');R(53,33,4,4,'#e8d6b2');R(53,30,1,13,'#5a8a4a');
  R(59,32,4,11,'#c9a24e');R(60,28,2,4,'#c9a24e');R(60,27,2,1,'#7a4a2c');R(59,32,1,11,'#f2d27a');
  // the stove: cooktop, four burners, oven below with knobs
  R(66,42,46,14,'#3a3440');R(66,42,46,1,'#5a5462');R(66,55,46,2,'#2a2430');
  [[78,46],[100,46],[78,52],[100,52]].forEach(([x,y])=>{ell(x,y,7,2,'#2a2430');ell(x,y,5,1,'#4a4452');});
  R(66,57,46,26,'#e6e9ec');R(66,82,46,2,'#9aa3a8');R(70,58,38,4,'#cfd6da');[74,83,95,104].forEach(x=>{R(x,59,3,2,'#2a2430');R(x+1,59,1,1,'#9aa3a8');});
  R(71,64,36,14,'#3a3440');R(72,65,34,12,kEgg?'#6a3a2a':'#4a4452');R(73,66,10,1,'#6a6472');R(70,63,38,1,'#b5bec3');
  if(kEgg){g.globalAlpha=.4+.1*Math.sin(t*9);R(72,73,34,4,'#ff9a3a');g.globalAlpha=1;}
  if(typeof ovenOn==='function'&&ovenOn()&&!visiting){R(72,65,34,12,'#cf7652');R(72,74,34,3,'#f2a03a');R(80,70,18,4,'#3b2a22');R(81,70,16,3,'#dfa868');R(83,70,3,1,'#f2d16b');R(90,70,3,1,'#f2d16b');}   /* the oven is on: a warm window and a pie inside */
  // the pot on the back left: always simmering
  kFlame(78,47,t,0);
  R(70,33,17,13,'#9aa3a8');R(70,33,17,1,'#e8eef0');R(71,34,2,11,'#cfd6da');R(84,34,2,11,'#7d868b');R(70,45,17,1,'#5e676c');
  R(67,35,3,2,'#5e676c');R(87,35,3,2,'#5e676c');ell(78,33,8,2,'#cfd6da');ell(78,33,7,1,'#7cc0e0');
  {const b=Math.floor(t*6)%3;R(74+b*2,32,1,1,'#e8f6ff');R(81-b,33,1,1,'#e8f6ff');}
  // the kettle on the back right
  if(kTea)kFlame(100,47,t,2);
  R(94,36,13,10,'#e8506c');R(94,36,13,1,'#ff8aa0');R(95,37,2,8,'#ff8aa0');R(94,45,13,1,'#a8384c');ell(100,36,5,1,'#c94058');R(99,33,3,2,'#2a2430');
  R(96,30,1,5,'#2a2430');R(104,30,1,5,'#2a2430');R(96,30,9,1,'#2a2430');R(107,37,2,2,'#e8506c');R(109,35,2,2,'#e8506c');R(110,34,1,1,'#c94058');
  // the frying pan on the front left, with an egg when you cook
  R(58,53,9,2,'#2a2430');ell(78,53,8,3,'#2a2430');ell(78,53,7,2,'#4a4452');
  if(kEgg){kFlame(78,56,t,1);const k=kEgg.t;
    if(k<.25){R(76,48-Math.round((.25-k)*24),4,5,'#f6ead2');R(77,47-Math.round((.25-k)*24),2,1,'#fff6e8');}
    else{const w=Math.min(1,(k-.25)/2.8);g.globalAlpha=.45+.55*w;ell(78,53,5,2,'#ffffff');g.globalAlpha=1;R(77,52,3,2,'#ffb52e');R(77,52,1,1,'#ffe39a');
      if(w>.8)R(74,54,2,1,'#e6c48a');
      if(Math.floor(t*12)%2){R(72+Math.floor(t*37)%12,49-Math.floor(t*23)%3,1,1,'#ffffff');}}}
  // the sink with a tap; water runs while you wash up
  R(118,44,28,10,'#9aa3a8');R(119,45,26,8,'#cfd6da');R(119,45,26,1,'#7d868b');R(130,36,3,8,'#b5bec3');R(130,35,7,2,'#b5bec3');R(136,37,1,2,'#9aa3a8');
  if(kWash>0){R(136,39,1,9,'#7cc0e0');R(135,46,3,2,'#bfe9ff');if(Math.floor(t*14)%2)R(133,47,1,1,'#ffffff');}
  R(148,46,8,7,'#f4a7b9');R(148,46,8,1,'#ffc8d4');R(149,48,6,1,'#e8506c');   // a sponge and a dish towel
}
function drawFridge(t){
  R(160,4,44,80,'#c9c2b4');R(161,5,42,78,'#f3efe6');R(161,5,42,1,'#ffffff');R(161,82,42,1,'#d8d0c0');R(160,84,44,2,'#9a9384');
  if(kFridge){   // open: the light is on, shelves full
    R(162,30,38,52,'#fbfdf6');R(162,30,38,1,'#e8eef0');[44,58,70].forEach(y=>R(162,y,38,1,'#cfd6da'));
    R(165,34,5,10,'#ffffff');R(165,34,5,2,'#4f7fe0');R(166,37,3,2,'#9fc4ef');   // milk
    [0,1,2].forEach(i=>ell(176+i*5,42,2,2,'#fff6e8'));R(174,43,15,1,'#e8d6b2');   // eggs
    R(191,37,6,7,'#f2c94c');R(191,37,6,1,'#ffe39a');R(193,40,1,1,'#e2a35c');   // cheese
    disc(167,54,3,'#e8443a');R(167,50,1,2,'#5a3a22');R(168,51,2,1,'#5aa84a');disc(175,55,3,'#7cc46c');   // apple, lime
    R(182,50,14,7,'#f4a7b9');R(182,50,14,2,'#fff6e8');R(186,48,2,2,'#e8443a');   // cake
    R(166,62,26,7,'#5aa84a');R(168,63,4,5,'#e98a3c');R(174,63,4,5,'#e98a3c');R(181,62,8,6,'#7cc46c');   // vegetables
    R(200,28,6,56,'#e8e2d4');R(200,28,1,56,'#c9c2b4');R(201,40,4,2,'#cfd6da');R(201,60,4,2,'#cfd6da');   // the door swung open
  }else{
    R(161,28,42,1,'#d8d0c0');R(197,12,2,12,'#9aa3a8');R(197,34,2,22,'#9aa3a8');
    R(168,40,10,12,'#ffffff');R(168,40,10,1,'#e8506c');R(170,43,2,2,'#f2c94c');R(173,45,3,3,'#4fb3e8');R(169,49,7,1,'#7cc46c');R(172,39,2,2,'#e8443a');   // a drawing held by a magnet
    disc(184,14,1,'#e8443a');disc(188,18,1,'#4f7fe0');disc(182,62,1,'#f2c94c');
  }
}
function drawKitchenTable(t){
  g.globalAlpha=.2;ell(106,151,24,3,'#3a2416');g.globalAlpha=1;
  R(103,140,6,11,'#8a5a36');R(99,150,14,2,'#6a3f27');
  ell(106,138,22,9,'#8a5a36');ell(106,137,22,9,'#c99260');ell(106,137,19,7,'#fff6ea');
  for(let a=0;a<6.28;a+=.52)R(Math.round(106+Math.cos(a)*19),Math.round(137+Math.sin(a)*7),1,1,'#e8506c');
  // a bowl of fruit
  ell(106,136,6,2,'#4f7fe0');disc(104,133,2,'#e8443a');disc(108,133,2,'#f2c94c');disc(106,131,2,'#7cc46c');R(105,129,1,1,'#5a3a22');
  if(kPlate){ell(93,138,5,2,'#ffffff');ell(93,138,4,1,'#eef3f7');ell(93,138,3,1,'#ffffff');R(93,137,2,2,'#ffb52e');}
  if(kMug){R(116,134,5,5,'#9fc4ef');R(116,134,5,1,'#c7defa');R(121,135,2,3,'#9fc4ef');R(117,134,3,1,'#b07a4a');}
}
function drawKChair(i,front){const [x,y]=KCHAIR[i],s=i?1:-1;
  if(!front){R(x+s*6-1,y-22,2,18,'#8a5a36');R(x+s*6-1,y-22,2,1,'#b07a4a');return;}   // the backrest, behind the sitter
  R(x-6,y-8,12,3,'#b07a4a');R(x-6,y-8,12,1,'#c99260');R(x-5,y-5,2,5,'#8a5a36');R(x+3,y-5,2,5,'#8a5a36');
}
function renderKitchen(t){
  const nt=skyState().night,inK=livePeers().filter(p=>p.scene==='house'&&p.hr===1);
  setTimeout(()=>placeTags(inK,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#1d1924';g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  R(-4,-4,RW+8,RH+8,'#2e2734');
  // floor: big cream and sand tiles
  R(0,WALL,RW,RH-WALL,'#efe1c6');for(let y=WALL,r=0;y<RH;y+=12,r++)for(let x=(r%2)*12;x<RW;x+=24)R(x,y,Math.min(12,RW-x),Math.min(12,RH-y),'#e5d2ae');
  R(-4,KDOOR.y0-2,5,KDOOR.y1-KDOOR.y0+4,'#dfa868');R(-4,KDOOR.y0+8,5,1,'#d39b5e');R(-4,KDOOR.y0-5,6,4,'#8a5a36');R(-4,KDOOR.y1+1,6,4,'#8a5a36');R(-4,KDOOR.y0-5,6,1,'#b07a4a');R(-4,KDOOR.y1+1,6,1,'#b07a4a');   // the doorway to the living room
  R(2,KDOOR.y0+1,9,KDOOR.y1-KDOOR.y0-2,'#b95a5a');R(3,KDOOR.y0+2,7,KDOOR.y1-KDOOR.y0-4,'#d47c6a');for(let y=KDOOR.y0+4;y<KDOOR.y1-3;y+=4)R(3,y,7,1,'#b95a5a');   // a mat
  drawKitchenBack(t,nt);
  ell(106,146,44,15,'#c7d9c4');ell(106,146,41,13,'#dfe9d6');ell(106,146,30,9,'#c7d9c4');ell(106,146,28,8,'#dfe9d6');   // a round rug under the table
  const myLook=me().look,blink=(t%4)<.12,list=[
    {y:84,d:()=>drawKitchenStuff(t)},
    {y:86,d:()=>drawFridge(t)},
    {y:150,d:()=>drawKitchenTable(t)},
    {y:203,d:()=>{const sw=Math.round(Math.sin(t*1.1)*.7);g.globalAlpha=.2;ell(194,204,9,2,'#3a2416');g.globalAlpha=1;   // a big plant in the corner
      R(186,190,16,13,'#4f7fe0');R(185,190,18,3,'#7fa6f0');R(187,193,14,1,'#3a5fb0');
      disc(194,182,6,'#3c8a3a');disc(189+Math.min(0,sw),184,4,'#4f9e43');disc(199+Math.max(0,sw),183,4,'#4f9e43');disc(194+sw,177,4,'#58a84a');R(192+sw,175,2,1,'#78c65e');R(197,180,2,1,'#78c65e');}},
    ...[0,1].map(i=>({y:KCHAIR[i][1]-2,d:()=>drawKChair(i,false)})),
    ...[0,1].map(i=>({y:KCHAIR[i][1]-1,d:()=>drawKChair(i,true)})),
  ];
  const sitter=(i,look,bl)=>({y:KCHAIR[i][1],d:()=>drawAvatar(g,KCHAIR[i][0],KCHAIR[i][1],look,{sit:true,ride:true,shadow:false,t,blink:bl})});
  if(kSeat!==null)list.push(sitter(kSeat,myLook,blink));
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),myLook,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
  inK.forEach(p=>{if(p.ks&&p.ks-1!==kSeat)list.push(sitter(p.ks-1,p.look,false));
    else if(!p.ks)list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:((t+p.x)%4)<.12,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  parts.forEach(q=>{if(q.kind==='ksteam'){const k=q.age/q.life,r=k<.3?1:2;g.globalAlpha=.5*(1-k);R(Math.round(q.x),Math.round(q.y),r,r,'#ffffff');g.globalAlpha=1;}});
  if(nt>0){g.globalCompositeOperation='multiply';g.globalAlpha=nt*.45;R(-4,-4,RW+8,RH+8,'#4a5296');g.globalCompositeOperation='lighter';g.globalAlpha=nt*.2;disc(90,24,12,'#3a2a08');g.globalCompositeOperation='source-over';g.globalAlpha=1;}
  g.restore();
}
// the doorway as seen from the living room: a gap in the right wall with a peek at the kitchen tiles
function drawKitchenDoor(){R(RW-1,KDOOR.y0-2,5,KDOOR.y1-KDOOR.y0+4,'#efe1c6');R(RW+1,KDOOR.y0+4,3,6,'#e5d2ae');R(RW+1,KDOOR.y0+16,3,6,'#e5d2ae');
  R(RW-2,KDOOR.y0-5,6,4,'#8a5a36');R(RW-2,KDOOR.y1+1,6,4,'#8a5a36');R(RW-2,KDOOR.y0-5,6,1,'#b07a4a');R(RW-2,KDOOR.y1+1,6,1,'#b07a4a');
  R(RW-11,KDOOR.y0+1,9,KDOOR.y1-KDOOR.y0-2,'#5f8a6a');R(RW-10,KDOOR.y0+2,7,KDOOR.y1-KDOOR.y0-4,'#7fae88');for(let y=KDOOR.y0+4;y<KDOOR.y1-3;y+=4)R(RW-10,y,7,1,'#5f8a6a');}
window.__kitchen=()=>scene==='house'?{room:hroom,x:Math.round(av.x),y:Math.round(av.y),seat:kSeat,egg:!!kEgg,plate:kPlate,fridge:kFridge,tea:!!kTea,mug:!!kMug}:null;   // automated checks
