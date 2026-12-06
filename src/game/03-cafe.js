/* ================= Café Moss: Ida, a host who remembers you (hroom 5, Sisi, 5 Dec 2026) =================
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
  {k:'ida',x:CF_IDA.x,y:106,label:'Talk to Ida',sub:'She remembers you',act:()=>openIda(),box:[86,60,126,100],hl:[90,64,122,98]},
  {k:'menu',x:174,y:106,label:'The menu',sub:'Oat latte, cardamom bun, hot chocolate, mint tea',act:()=>openIda("What's good today?"),box:[150,8,198,36]},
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
  const ch=sh('#efe9dc');R(162,11,24,2,ch);R(158,17,4,3,sh('#f4a7b9'));R(164,18,20,1,ch);R(158,23,4,3,sh('#d8a066'));R(164,24,16,1,ch);R(158,29,4,3,sh('#7a4a2a'));R(164,30,18,1,ch);R(186,30,4,1,ch);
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
  drawAvatar(g,x,y+bob,CF_LOOK,{blink,t,shadow:false});
  // her apron, cream with a pocket
  R(x-3,y-12+bob,6,7,'#f4ead8');R(x-3,y-12+bob,6,1,'#e2d4bc');R(x-1,y-9+bob,3,2,'#e2d4bc');R(x-4,y-13+bob,1,2,'#e2d4bc');R(x+3,y-13+bob,1,2,'#e2d4bc');
  const hy=y-34+bob;
  if(idaBusy){   // thinking: a little bubble with three dots
    R(x+5,hy-1,15,9,'#2a2430');R(x+6,hy,13,7,'#fffdf7');R(x+6,hy+7,2,2,'#2a2430');
    for(let i=0;i<3;i++)if(Math.floor(t*3)%3>=i)R(x+8+i*4,hy+3,2,2,'#2a2430');}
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

/* ---------- talking to Ida: a panel at the bottom, the room stays in view ---------- */
const idaP=document.createElement('div');idaP.className='idap';idaP.id='idaP';idaP.hidden=true;idaP.setAttribute('role','dialog');idaP.setAttribute('aria-label','Talking to Ida');
idaP.innerHTML='<div class="idah"><canvas id="idaFace" width="14" height="14" aria-hidden="true"></canvas><b>Ida</b><span class="idas">Café Moss</span><button class="btn" id="idaX" type="button" aria-label="Close">×</button></div>'+
  '<div class="idalog" id="idaLog" aria-live="polite"></div>'+
  '<form class="idaf" id="idaF"><input id="idaIn" maxlength="200" autocomplete="off" autocapitalize="sentences" enterkeyhint="send" placeholder="Talk to Ida" aria-label="Talk to Ida"><button class="btn dark" id="idaGo" type="submit">Send</button></form>'+
  '<div class="idan">Ida is an AI character: what you type goes to Anthropic so she can answer. Only you can see her notes about you.<span><button class="blink" id="idaMem" type="button">What she remembers</button><button class="blink" id="idaFor" type="button">Forget me</button></span></div>';
document.body.appendChild(idaP);
const idaLogEl=idaP.querySelector('#idaLog'),idaIn=idaP.querySelector('#idaIn'),idaFor=idaP.querySelector('#idaFor');
let idaLog=[],idaBusy=false,idaHello=false,idaForArm=0;
const IDA_ERR={off:'Ida is out on a break today.',limit:'Ida needs a breather. Come back tomorrow.',auth:'Sign in, and Ida will remember you next time.'};
const IDA_MISS="Ida didn't catch that. Try again?";
// her face for the panel, drawn once
(()=>{const c=idaP.querySelector('#idaFace'),x=c.getContext('2d'),old=X;try{X=x;drawAvatar(x,7,26,CF_LOOK,{shadow:false,t:0});}catch(e){}finally{X=old;}})();
function idaReset(){idaLog=[];idaHello=false;idaBusy=false;cfEmote=null;idaLogEl.textContent='';}
function idaLine(who,text){
  if(who!=='sys')idaLog.push({who,t:text});
  const p=document.createElement('p');p.className='il '+who;
  if(who!=='sys'){const b=document.createElement('b');b.textContent=who==='ida'?'Ida':'You';p.appendChild(b);}
  const s=document.createElement('span');s.textContent=text;p.appendChild(s);   // her words and yours only ever as text
  idaLogEl.appendChild(p);while(idaLogEl.children.length>40)idaLogEl.firstChild.remove();
  idaLogEl.scrollTop=idaLogEl.scrollHeight;
}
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
  const hist=idaLog.slice(-8);if(line)idaLine('you',line);
  idaBusy=true;idaP.classList.add('busy');
  let r;try{r=await window.__npc.talk({line,hello:!!hello,hist,facts:idaFacts()});}catch(e){r={error:'net'};}
  idaBusy=false;idaP.classList.remove('busy');
  if(r&&Array.isArray(r.agents))r={error:'off'};   // the server function hasn't been updated yet
  if(r&&typeof r.reply==='string'&&r.reply){idaLine('ida',r.reply.slice(0,260));cfEmote={m:r.mood,t:0};try{Sfx.bub(.35);}catch(e){}}
  else{idaLine('sys',IDA_ERR[r&&r.error]||IDA_MISS);if(hello&&!(r&&(r.error==='off'||r.error==='limit')))idaHello=false;}
}
function openIda(pre){
  if(!(scene==='house'&&hroom===5))return;
  idaP.hidden=false;setPrompt(null);
  if(pre&&!idaIn.value)idaIn.value=pre;
  if(!myId||!window.__npc){if(!idaLogEl.children.length)idaLine('sys',IDA_ERR.auth);return;}
  if(!idaHello){idaHello=true;idaSend('',true);}   // she greets you, and remembers you if you've been here before
  if(!matchMedia('(pointer:coarse)').matches)setTimeout(()=>idaIn.focus(),30);
}
function closeIda(){idaP.hidden=true;if(document.activeElement===idaIn)idaIn.blur();}
idaP.querySelector('#idaX').onclick=closeIda;
idaP.querySelector('#idaF').onsubmit=e=>{e.preventDefault();const v=idaIn.value;idaIn.value='';idaSend(v,false);};
idaIn.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeIda();}});
idaP.querySelector('#idaMem').onclick=async()=>{if(!window.__npc)return;const m=await window.__npc.memory();
  idaLine('sys',m&&m.notes?"Ida's notes about you: "+String(m.notes).slice(0,700):"Ida hasn't noted anything about you yet.");};
idaFor.onclick=async()=>{if(!window.__npc)return;
  if(Date.now()-idaForArm>4000){idaForArm=Date.now();idaFor.textContent='Sure? Tap again';setTimeout(()=>{idaFor.textContent='Forget me';},4000);return;}
  idaForArm=0;idaFor.textContent='Forget me';const ok=await window.__npc.forget();
  idaLine('sys',ok?'Ida has forgotten everything you told her.':IDA_MISS);if(ok)idaHello=false;};
window.__cafe=()=>({room:scene==='house'&&hroom===5,open:!idaP.hidden,busy:idaBusy,log:idaLog.slice(),near:houseNear&&houseNear.k||null});
window.__cafeSpot=k=>{const o=CF_OBJ.find(q=>q.k===k);if(!o)return null;const b=o.box;return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
// leaving the café any way (the door, the map, another place): the panel closes and the visit's talk starts fresh
let cfWas=false;setInterval(()=>{const on=scene==='house'&&hroom===5;if(cfWas&&!on){closeIda();idaReset();}cfWas=on;},300);
// on a phone the keyboard covers the bottom of the screen: the panel moves up above it
if(window.visualViewport){const vv=window.visualViewport,fit=()=>{const kb=Math.max(0,innerHeight-vv.height-vv.offsetTop);idaP.style.bottom=kb>60?(kb+8)+'px':'';};
  vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}
