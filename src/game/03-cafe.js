/* ================= Café Ida: Ida, a host who remembers you (hroom 5, Sisi, 5 Dec 2026) =================
   A small café on the map. Behind the counter stands Ida: her own character (warm, curious, a little cheeky, famous
   for her cardamom buns). You talk to her by typing; on a phone the keyboard's microphone key works too. She answers
   in character and remembers you between visits: short notes about what you told her and how you treat her, kept in
   your own private row (data/users/<you>/npc/ida) that only you can read. "What she remembers" shows the notes,
   "Forget me" empties them. She knows a few facts from your own game (coins, fish, forest bag, your projects' names
   and when you last watered them), nothing about other players.
   Her lines come from the agents function, kind 'npc': only with Sisi's Anthropic key, never the free Gemini tier,
   40 lines per player a day. Without the key she's "out on a break". Others in the café see you, not your chat. */
const CF_IDA={x:106,y:93};   // where Ida stands behind the counter: it hides her up to the waist
const CF_LOOK={skin:'#eab892',hair:'bun',hairColor:'#b9b4c4',top:'#6f8f4a',shirt:'tee',bottom:'pants',bottomColor:'#5a4a3a',acc:'none',hat:'none',feet:'shoes',coat:'none'};
const CF_TABLES=[[44,142],[168,142],[50,188],[162,188]];
const CF_PLANTS=[[13,108],[199,108]];
const CF_OBJ=[
  {k:'exit',x:RW/2,y:RH-8,label:'Back to the garden',act:()=>{av.target={x:RW/2,y:RH+4};},box:[RW/2-16,RH-16,RW/2+16,RH]},
  {k:'ida',x:CF_IDA.x,y:114,label:'Talk to Ida',sub:'She remembers you',act:()=>openIda(),box:[86,60,126,100],hl:[90,64,122,98]},
  {k:'menu',x:174,y:106,label:'The menu',sub:'Coffee, matcha, acai bowl, banana bread',act:()=>openCafeMenu(),box:[150,8,198,36]},
];
let cfEmote=null,cfSteam=0;
function enterCafe(){
  if(scene!=='house')enterHouse();
  hroom=5;kSeat=null;napping=false;deskSit=false;tLie=false;
  av.x=RW/2;av.y=RH-4;av.back=true;av.target={x:RW/2,y:RH-30};lastPres='';camR=-1;setPrompt(null);
  idaReset();try{Sfx.door(.4);}catch(e){}
}
function exitCafe(){closeIda();idaReset();exitHouse();}
function cafeBlocked(x,y){
  if(y>RH-2)return Math.abs(x-RW/2)>14;   // the door
  if(x<9||x>RW-9||y<102)return true;   // behind the counter is Ida's
  if(CF_TABLES.some(([tx,ty])=>((x-tx)/21)**2+((y-ty)/6)**2<1))return true;
  if(CF_PLANTS.some(([px,py])=>Math.abs(x-px)<8&&Math.abs(y-py)<5))return true;
  return false;
}
const CF_STOPS=[[106,118],[106,164],[60,166],[150,166],[106,200],[30,124],[182,124]];
function cafePointer(lx,ly){
  for(const o of CF_OBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
    if(o.k==='exit'){roomGo(cafeBlocked,CF_STOPS,RW/2,RH-6,()=>{av.target={x:RW/2,y:RH+4};});return;}
    roomGo(cafeBlocked,CF_STOPS,o.x,o.y,()=>{av.back=true;o.act();});return;}}
  roomGo(cafeBlocked,CF_STOPS,clamp(lx,10,RW-10),clamp(ly,104,RH-4));
}
function cafeUpdate(dt,t){
  if(av.y>RH+1){exitCafe();return;}
  cfSteam+=dt;if(cfEmote){cfEmote.t+=dt;if(cfEmote.t>2.6)cfEmote=null;}
  houseNear=null;let bd=1e9;
  for(const o of CF_OBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<26&&d<bd){bd=d;houseNear=o;}}
  if(!idaP.hidden)setPrompt(null);
  else if(houseNear)setPrompt(houseNear.label,houseNear.k==='exit'?'↓':'E');else setPrompt(null);
}

/* ---------- drawing (Bob): warm wood, a window, the chalkboard, the counter with the espresso machine ---------- */
function cafeHall(nt){
  const L=-RX-2,T=-RY-2,Rt=W-RX+2,B=H-RY+2,sh=c=>nt>.05?mix(c,'#1d1932',nt*.35):c;
  R(L,T,Rt-L,WALL-T,sh('#efe0c2'));for(let x=Math.ceil(L/12)*12;x<Rt;x+=12)R(x,T,1,WALL-T,sh('#e6d4b2'));
  R(L,WALL-16,Rt-L,16,sh('#a8744a'));for(let x=Math.ceil(L/10)*10;x<Rt;x+=10)R(x,WALL-15,1,14,sh('#8f5f38'));R(L,WALL-17,Rt-L,2,sh('#7a4a2a'));
  R(L,WALL,Rt-L,B-WALL,sh('#b47e50'));
  for(let y=WALL+7;y<B;y+=7){R(L,y,Rt-L,1,sh('#9a6a40'));for(let x=Math.floor(L/40)*40+((y/7)%2)*20;x<Rt;x+=40)R(x,y-6,1,6,sh('#9a6a40'));}
  R(L,WALL,Rt-L,1,sh('#6a4428'));
  // further from the room it gets darker in steps, like a lit room in the evening
  g.fillStyle='rgba(20,12,8,.07)';for(let k=0;k<4;k++){const e=10*k;g.beginPath();g.rect(L,T,Rt-L,B-T);g.rect(-e,-e,RW+2*e,RH+2*e);g.fill('evenodd');}
}
function drawCafeWall(t,nt){
  const sh=c=>nt>.05?mix(c,'#1d1932',nt*.35):c,wx=WX&&typeof wxKind==='function'?wxKind(WX.c):'';
  // the window: the sky outside, rain when it rains
  R(12,6,52,32,sh('#6a4428'));const sky=nt>.5?'#2a2f5a':nt>.2?'#c98a8a':'#bfe3f2';R(14,8,48,28,sky);
  if(nt>.5)[[18,12],[30,10],[44,15],[56,11],[38,20]].forEach(([x,y])=>R(x,y,1,1,'#fffdf7'));
  else{R(22,14,10,3,'#ffffff');R(24,12,6,2,'#ffffff');R(44,20,12,3,'#ffffff');R(46,18,7,2,'#ffffff');}
  if(wx==='rain'||wx==='storm'){X.globalAlpha=.6;for(let i=0;i<14;i++){const x=14+(i*7+Math.floor(t*40))%48,y=8+(i*11+Math.floor(t*90))%26;R(x,y,1,2,'#7ab8d8');}X.globalAlpha=1;}
  R(37,8,2,28,sh('#6a4428'));R(14,21,48,2,sh('#6a4428'));R(10,37,56,3,sh('#8f5f38'));
  // a plant on the sill
  R(52,31,7,6,sh('#c96f4a'));R(53,32,5,1,sh('#e08a62'));[[51,27],[55,24],[58,28],[54,29]].forEach(([x,y])=>{R(x,y,3,2,sh('#4f9a44'));R(x,y,1,1,sh('#7cc05a'));});
  // shelves with jars, cups and a bag of beans
  [14,26].forEach(y=>{R(74,y,66,2,sh('#7a4a2a'));R(74,y+2,66,1,sh('#5a3420'));});
  [[76,'#d9c4a3'],[84,'#9fc4ef'],[92,'#f4a7b9'],[100,'#fffdf7'],[108,'#b8e0a8'],[118,'#f2d16b'],[128,'#c9a6e8']].forEach(([x,c],i)=>{const h=6+(i%3);R(x,14-h,6,h,sh('#2a2430'));R(x+1,15-h,4,h-2,sh(c));R(x+1,15-h,1,h-2,sh('#ffffff'));});
  [[78,'#fffdf7'],[88,'#e9b9a9'],[98,'#fffdf7'],[110,'#9fc4ef'],[122,'#fffdf7'],[132,'#f2d16b']].forEach(([x,c])=>{R(x,21,6,5,sh('#2a2430'));R(x+1,22,4,3,sh(c));R(x+5,22,2,2,sh('#2a2430'));});
  // the chalkboard menu
  R(150,6,48,30,sh('#7a4a2a'));R(152,8,44,26,sh('#2f3a32'));
  // Ida's menu (Sisi, 6 Dec 2026): five drinks under a little cup on the left, the acai bowl, pain au chocolat and banana bread on the right
  const ch=sh('#efe9dc');R(162,10,24,2,ch);
  R(156,15,4,3,sh('#efe9dc'));R(160,16,1,1,sh('#efe9dc'));R(157,15,2,1,sh('#a8744a'));R(155,18,6,1,sh('#d8a066'));
  [13,10,12,9,7].forEach((w,i)=>R(155,21+i*2,w,1,ch));
  R(177,14,7,1,sh('#8e3f8e'));R(178,13,2,1,sh('#ffd84a'));R(181,13,1,1,sh('#e8506c'));R(178,15,5,1,sh('#efe9dc'));R(176,17,14,1,ch);
  R(177,20,7,2,sh('#d8a066'));R(177,20,1,2,sh('#4a2e20'));R(183,20,1,2,sh('#4a2e20'));R(176,23,16,1,ch);
  R(177,26,7,2,sh('#9a6438'));R(179,25,3,1,sh('#ffe27a'));R(176,29,12,1,ch);
  // a garland of little flags along the top of the wall
  for(let x=2;x<RW-2;x++){const y=2+Math.round(Math.sin((x-2)/(RW-4)*Math.PI*3)**2*3);R(x,y,1,1,sh('#5a3420'));
    if(x%9===4){const c=['#e05a5a','#f4e6cc','#6f8f4a','#e8b84a'][(x/9|0)%4];R(x-2,y+1,5,2,sh(c));R(x-1,y+3,3,1,sh(c));R(x,y+4,1,1,sh(c));}}
  // two warm lamps hanging from the ceiling
  [60,152].forEach(x=>{R(x,0,1,6,sh('#2a2430'));R(x-4,6,9,3,sh('#2a2430'));R(x-3,7,7,2,'#e8b84a');
    X.globalCompositeOperation='lighter';X.globalAlpha=.12+nt*.18;disc(x,13,12,'#ffd27a');X.globalAlpha=1;X.globalCompositeOperation='source-over';});
}
function drawCounter(t){
  // the top and the front
  R(40,82,132,4,'#2a2430');R(41,83,130,3,'#d2a070');R(41,83,130,1,'#ecc792');
  R(42,86,128,12,'#2a2430');R(43,86,126,11,'#8f5f38');for(let x=50;x<168;x+=16){R(x,88,1,7,'#7a4a2a');R(x+1,88,1,7,'#a8744a');}R(43,95,126,2,'#5a3420');
  // the cake dome with buns
  R(52,72,22,11,'#2a2430');R(53,73,20,10,'#dff3fa');R(54,74,4,8,'#ffffff');R(58,78,5,4,'#c98a4a');R(64,77,6,5,'#b8743a');R(59,78,2,1,'#f0d0a0');R(65,77,2,1,'#f0d0a0');R(51,82,24,1,'#6f7180');
  // the espresso machine with a puff of steam now and then
  R(136,64,24,19,'#2a2430');R(137,65,22,17,'#b9bcc6');R(137,65,22,3,'#dfe2ea');R(140,70,16,6,'#6f7180');R(142,76,3,3,'#2a2430');R(151,76,3,3,'#2a2430');
  R(145,62,6,3,'#d8a84a');R(141,79,4,3,'#fffdf7');
  const p=cfSteam%3.2;if(p<1.4){X.globalAlpha=Math.max(0,.7-p*.5);R(142,74-Math.round(p*8),2,2,'#ffffff');R(144+Math.round(Math.sin(p*5)),71-Math.round(p*9),2,2,'#ffffff');X.globalAlpha=1;}
  // a little bell and a jar of flowers
  R(100,79,7,4,'#2a2430');R(101,80,5,3,'#d8a84a');R(103,78,1,1,'#2a2430');
  R(118,75,6,8,'#2a2430');R(119,77,4,5,'#cfe8f0');R(118,72,2,3,'#f4a7b9');R(121,71,2,3,'#ffffff');R(123,73,2,2,'#f2d16b');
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
function drawCafeTable(x,y){
  X.globalAlpha=.2;ell(x,y+2,18,3,'#2a1a10');X.globalAlpha=1;
  // two little wooden chairs, back rest towards the wall side, seen from the front
  [-1,1].forEach(sd=>{const cx=x+sd*15;
    R(cx-3,y-15,7,9,'#2a2430');R(cx-2,y-14,5,7,'#a8744a');R(cx-2,y-14,5,1,'#c99a6a');R(cx-1,y-12,3,1,'#8f5f38');R(cx-1,y-10,3,1,'#8f5f38');   // the back
    R(cx-4,y-7,9,4,'#2a2430');R(cx-3,y-6,7,2,'#c48a58');R(cx-3,y-6,7,1,'#dca878');   // the seat
    R(cx-3,y-3,1,3,'#2a2430');R(cx+3,y-3,1,3,'#2a2430');});
  // the round table with a cup and a slice of tart
  R(x-1,y-6,3,6,'#2a2430');R(x-3,y-1,7,1,'#2a2430');
  ell(x,y-9,11,4,'#2a2430');ell(x,y-10,10,3,'#e8d6b8');R(x-7,y-12,9,1,'#f6ead4');
  R(x-5,y-13,4,3,'#2a2430');R(x-4,y-12,2,1,'#fffdf7');R(x-1,y-12,1,1,'#2a2430');
  R(x+2,y-12,6,2,'#2a2430');R(x+3,y-12,4,1,'#fffdf7');R(x+4,y-13,2,1,'#c98a4a');R(x+4,y-14,1,1,'#e05a5a');
}
function drawCafePlant(x,y){R(x-4,y-7,9,7,'#2a2430');R(x-3,y-6,7,5,'#c96f4a');R(x-3,y-6,7,1,'#e08a62');
  [[-6,-14],[0,-19],[5,-13],[-3,-10],[3,-9]].forEach(([dx,dy],i)=>{disc(x+dx,y+dy,4,'#2a2430');disc(x+dx,y+dy,3,i%2?'#3f8a40':'#4f9a44');R(x+dx-1,y+dy-2,2,1,'#7cc05a');});}
function renderCafe(t){
  const inC=livePeers().filter(p=>p.scene==='house'&&p.hr===5),nt=skyState().night,blink=(t%4)<.12;
  setTimeout(()=>placeTags(inC,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#1a120c';g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);
  cafeHall(nt);drawCafeWall(t,nt);
  X.globalAlpha=.9;ell(RW/2,164,52,20,'#6f8f4a');ell(RW/2,164,48,17,'#7fa058');X.globalAlpha=1;   // a moss-green rug
  R(RW/2-16,RH-6,32,5,'#5a7a3a');R(RW/2-15,RH-5,30,3,'#6f8f4a');   // the doormat
  drawIda(t,(t%5)<.12);drawCounter(t);
  const list=[...CF_TABLES.map(([x,y])=>({y,d:()=>drawCafeTable(x,y)})),...CF_PLANTS.map(([x,y])=>({y,d:()=>drawCafePlant(x,y)}))];
  const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
  list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});
  inC.forEach(p=>{const bl=((t+p.x)%4)<.12;list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(houseHover&&houseHover.hl&&CF_OBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
  g.restore();
  if(nt>.2){g.globalAlpha=nt*.22;g.fillStyle='#1d1932';g.fillRect(0,0,W,H);g.globalAlpha=1;}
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
window.__cafe=()=>({room:scene==='house'&&hroom===5,open:!idaP.hidden,busy:idaBusy,log:idaLog.slice(),near:houseNear&&houseNear.k||null,view:idaP.dataset.view||'talk',mood:idaMood});
window.__cafeSpot=k=>{const o=CF_OBJ.find(q=>q.k===k);if(!o)return null;const b=o.box;return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
// leaving the café any way (the door, the map, another place): the panel closes and the visit's talk starts fresh
let cfWas=false;setInterval(()=>{const on=scene==='house'&&hroom===5;if(cfWas&&!on){closeIda();idaReset();}cfWas=on;},300);
// on a phone the keyboard covers the bottom of the screen: the panel moves up above it
if(window.visualViewport){const vv=window.visualViewport,fit=()=>{const kb=Math.max(0,innerHeight-vv.height-vv.offsetTop);idaP.style.bottom=kb>60?(kb+8)+'px':'';};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}
