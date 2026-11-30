/* ================= thought experiments: small worlds you can walk into from the island ================= */
// Each experiment has rooms (232x200 like the island). The island shows a door for each one.
// scene==='thought', gxK = which experiment, gxR = which room inside it.
const GX_W=232,GX_H=200;
let gxK=null,gxR='in',gxT=0,gxStep=0,gxLine='',gxBlind=0,gxColor=1,gxFact=0,gxAsked=false,gxOX=0,gxOY=0,gxSaid=0;
function gxOrigin(){gxOX=Math.floor((W-GX_W)/2);gxOY=Math.max(46,Math.floor((H-GX_H)/2));}
// doors on the island
const GX_DOOR={cave:{x:46,y:84,n:'Platons Höhle'},mary:{x:164,y:88,n:'Marys Zimmer'}};
function gxDoorNear(){for(const k in GX_DOOR){const d=GX_DOOR[k];if(Math.abs(av.x-d.x)<11&&av.y>d.y-2&&av.y<d.y+14)return k;}return null;}
function gxDoorAt(lx,ly){for(const k in GX_DOOR){const d=GX_DOOR[k];if(Math.abs(lx-d.x)<14&&ly>d.y-22&&ly<d.y+6)return k;}return null;}
function gxDoorBlocked(x,y){for(const k in GX_DOOR){const d=GX_DOOR[k];if(Math.abs(x-d.x)<(k==='cave'?15:10)&&y>d.y-6&&y<d.y+2)return true;}return false;}
function drawGxDoor(k,t){
  const d=GX_DOOR[k],x=d.x,y=d.y;
  if(k==='cave'){ // a pile of rock with a dark mouth
    ell(x,y+1,16,4,'rgba(30,58,30,.3)');ell(x,y-4,15,8,'#7a7f88');ell(x-4,y-8,9,6,'#8f949c');ell(x+5,y-9,8,6,'#9aa0a8');ell(x,y-13,7,4,'#a7abb3');
    R(x-4,y-9,9,9,'#17121a');R(x-5,y-6,11,6,'#17121a');R(x-3,y-10,7,1,'#17121a');R(x-2,y-8,5,8,'#241b26');
    const f=Math.floor(t*6)%2;R(x-1,y-3,2,2,f?'#ff9a3c':'#f2c94c');R(x,y-4,1,1,'#ffe08a');
  }else{ // a box with no colour at all
    ell(x,y+1,12,3,'rgba(30,58,30,.3)');R(x-10,y-15,20,15,'#d6d6d6');R(x-10,y-15,20,1,'#f2f2f2');R(x-11,y-18,22,3,'#7c7c7c');R(x-9,y-19,18,1,'#9a9a9a');
    R(x-3,y-9,6,9,'#4a4a4a');R(x+2,y-5,1,1,'#bdbdbd');R(x-8,y-12,4,4,'#a8a8a8');R(x+4,y-12,4,4,'#a8a8a8');R(x-8,y-10,4,1,'#8a8a8a');R(x+4,y-10,4,1,'#8a8a8a');
  }
}
// little shapes: the puppets in the cave and the real things outside
const GX_BMP={
  bird:['#.....#','.#...#.','..###..','...#...'],
  horse:['......##','.....###','#######.','########','.######.','.#.#.#.#','.#.#.#.#'],
  tree:['..###..','.#####.','#######','.#####.','...#...','...#...'],
  vase:['..##..','.####.','..##..','.####.','######','.####.','..##..'],
};
function bmp(k,x,y,s,col){const rows=GX_BMP[k],w=rows[0].length,h=rows.length,x0=Math.round(x-w*s/2),y0=Math.round(y-h*s);
  rows.forEach((r,j)=>{for(let i=0;i<w;i++)if(r[i]==='#')R(x0+i*s,y0+j*s,s,s,col);});}

/* ---------- the experiments ---------- */
const GX={
 cave:{t:'Platons Höhlengleichnis',
  start(){gxR='in';gxStep=0;av.x=98;av.y=118;av.back=true;gxSay('Du sitzt seit deiner Geburt gefesselt in einer Höhle. Vor dir tanzen Schatten an der Wand. Für dich ist das die ganze Welt.');},
  blocked(x,y){
    if(gxR==='in'){if(gxStep===0)return true;
      const floor=(x>14&&x<170&&y>90&&y<192)||(x>178&&x<206&&y>14&&y<192)||(x>160&&x<206&&y>150&&y<192);if(!floor)return true;
      if(x>22&&x<166&&y>129&&y<140)return true;if(Math.hypot(x-94,(y-176)*1.4)<9)return true;
      return [50,74,122,146].some(px=>Math.abs(x-px)<5&&y>112&&y<120);}
    return x<8||x>GX_W-8||y<70||y>194||(x<70&&y>176);},
  things(){return gxR==='in'?(gxStep===0?[{x:98,y:118,r:40,p:'Umdrehen',k:'E',a:()=>gxCaveTurn()}]:[{x:98,y:116,r:40,p:'Mit den anderen reden',k:'E',a:()=>gxCaveTalk()}])
    :[{x:116,y:190,r:12,p:'Zurück in die Höhle',k:'↓',a:()=>gxCaveIn()},{x:40,y:172,r:16,p:'Mit dem Boot zur Insel',k:'E',a:()=>exitGx()}];},
  update(dt){
    if(gxR==='in'){if(gxStep===0){av.back=true;av.target=null;}
      if(gxStep===1&&gxT>7&&!gxSaid){gxSaid=1;gxSay('Rechts führt ein Gang nach oben. Von dort kommt Licht.');}
      if(av.y<22&&av.x>176)gxCaveOut();}
    else{if(gxBlind>0)gxBlind=Math.max(0,gxBlind-dt/5);
      if(gxStep===2&&gxT>9){gxStep=3;gxSay('Zuletzt kannst du sogar in die Sonne sehen. Sie macht alles andere erst sichtbar. Bei Platon steht sie für das Gute.');}}},
  draw(t){gxR==='in'?drawCaveIn(t):drawCaveOut(t);},
 },
 mary:{t:'Marys Zimmer',
  start(){gxR='in';gxStep=0;gxFact=0;gxColor=0;av.x=116;av.y=150;av.back=true;gxSay('Du bist Mary. Du hast noch nie eine Farbe gesehen. Aber du weißt alles, was die Physik über Farben weiß.');},
  blocked(x,y){
    if(gxR==='in'){if(!(x>30&&x<202&&y>62&&y<172))return !(x>108&&x<124&&y>=172&&y<186);
      if(x>34&&x<66&&y>118&&y<160)return true;if(x>146&&x<196&&y>62&&y<74)return true;return false;}
    return x<8||x>GX_W-8||y<84||y>194||(x<70&&y>176)||(Math.abs(x-116)<20&&y<100);},
  things(){return gxR==='in'?[{x:66,y:66,r:18,p:'Ein Buch lesen',k:'E',a:()=>gxMaryRead()},{x:170,y:78,r:16,p:'Auf den Bildschirm schauen',k:'E',a:()=>gxSay('Eine Tomate auf dem Bildschirm. Natürlich grau, wie alles hier.')},{x:116,y:178,r:10,p:'Tür öffnen',k:'↓',a:()=>gxMaryOut()}]
    :[{x:116,y:102,r:10,p:'Zurück ins Zimmer',k:'↑',a:()=>gxMaryIn()},{x:40,y:172,r:16,p:'Mit dem Boot zur Insel',k:'E',a:()=>exitGx()}];},
  update(dt){
    if(gxR==='in'){if(av.y>181)gxMaryOut();}
    else{gxColor=Math.min(1,gxColor+dt/2.5);if(gxColor>=1&&!gxAsked&&gxT>4){gxAsked=true;gxSay('Hast du gerade etwas Neues gelernt? Frank Jackson meinte 1982: ja. Dann wäre nicht alles Wissen physikalisch.');}
      if(gxAsked===true&&gxT>12){gxAsked=2;gxSay('Physikalisten wie Daniel Dennett sagen: Wer wirklich alles wüsste, wäre nicht überrascht. Und Jackson hat seine Meinung später selbst geändert.');}}},
  draw(t){gxR==='in'?drawMaryIn(t):drawMaryOut(t);},
 },
};
function gxSay(s){gxLine=s;const el=document.getElementById('gxL');if(el)el.textContent=s;}
function gxCaveTurn(){gxStep=1;gxT=0;gxSaid=0;av.back=false;try{Sfx.click();}catch(e){}gxSay('Hinter dir brennt ein Feuer. Leute tragen Figuren vorbei. Die Schatten waren nur Abbilder davon.');}
function gxCaveOut(){gxR='out';gxStep=2;gxT=0;gxBlind=1;av.x=116;av.y=180;av.back=true;av.target={x:116,y:160};try{Sfx.door(.5);}catch(e){}gxSay('Das Licht blendet. Erst nach und nach erkennst du die Dinge selbst, nicht nur ihre Schatten.');}
function gxCaveIn(){gxR='in';gxStep=4;gxT=0;gxBlind=0;av.x=192;av.y=30;av.target={x:190,y:60};try{Sfx.door(.4);}catch(e){}gxSay('Hier unten siehst du jetzt fast nichts mehr. Deine Augen sind ans Licht gewöhnt.');}
function gxCaveTalk(){const L=gxStep>=4?['„Draußen soll es schöner sein? Du bist doch blind zurückgekommen.“','„Die Schatten sind echt. Was willst du?“','„Bleib hier. Draußen tut es nur weh.“']:['„Psst. Gleich kommt wieder der Vogel.“','„Ich wette, als Nächstes kommt das Pferd.“'];
  gxSay(L[(gxSaid++)%L.length]+(gxStep>=4?' Platon meint: Wer zurückkommt, dem glaubt man nicht.':''));}
const GX_FACTS=['Rotes Licht hat eine Wellenlänge um 700 Nanometer.','In der Netzhaut reagieren vor allem die L-Zapfen darauf.','Das Signal läuft über den Sehnerv bis in den visuellen Kortex.','Du kennst jede physikalische Tatsache über Farbe. Alles.'];
function gxMaryRead(){gxSay(GX_FACTS[gxFact%GX_FACTS.length]);gxFact++;try{Sfx.click();}catch(e){}}
function gxMaryOut(){if(gxR!=='in')return;gxR='out';gxT=0;gxColor=0;av.x=116;av.y=108;av.back=false;av.target={x:116,y:130};try{Sfx.door(.5);}catch(e){}gxSay('Zum ersten Mal siehst du Rot.');}
function gxMaryIn(){gxR='in';gxT=0;av.x=116;av.y=166;av.back=true;av.target={x:116,y:150};try{Sfx.door(.4);}catch(e){}gxSay('Wieder grau. Aber jetzt weißt du, wie Rot aussieht.');}

/* title and the current sentence at the top */
const gxHud=document.createElement('div');gxHud.id='gxHud';gxHud.hidden=true;gxHud.innerHTML='<div class="gx1" id="gxT"></div><div class="gx2" id="gxL"></div>';document.body.appendChild(gxHud);

/* ---------- entering and leaving ---------- */
function enterGx(k){
  if(!GX[k])return;gxK=k;gxT=0;gxSaid=0;gxBlind=0;gxColor=1;gxAsked=false;
  scene='thought';gxOrigin();isleHud.hidden=true;isleM.classList.remove('show');setPrompt(null);av.target=null;av.moving=false;
  document.getElementById('gxT').textContent=GX[k].t;gxHud.hidden=false;GX[k].start();syncRoom();try{Sfx.door(.5);}catch(e){}
}
function exitGx(){
  const k=gxK;gxHud.hidden=true;gxK=null;
  scene='island';enterIsland();const d=GX_DOOR[k];if(d){av.x=d.x;av.y=d.y+9;av.target=null;av.back=false;}
}
function gxBlocked(x,y){return !gxK||GX[gxK].blocked(x,y);}
function gxNear(){if(!gxK)return null;let best=null,bd=1e9;for(const o of GX[gxK].things()){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<o.r&&d<bd){bd=d;best=o;}}return best;}
function gxUpdate(dt,t){
  if(!gxK)return;gxT+=dt;GX[gxK].update(dt);
  const o=gxNear();if(o&&!av.moving)setPrompt(o.p,o.k);else setPrompt(null);
  {const ty=Math.max(gxHud.offsetHeight+48,Math.round(gxOY*S-10))+'px';if(gxHud.style.top!==ty)gxHud.style.top=ty;}
}
function gxAct(){const o=gxNear();if(o)o.a();else if(gxK==='cave'&&gxR==='in'&&gxStep===0)gxCaveTurn();}
function gxPointer(lx,ly){
  if(!gxK)return;
  if(gxK==='cave'&&gxR==='in'&&gxStep===0){gxCaveTurn();return;}
  for(const o of GX[gxK].things()){if(Math.hypot(lx-o.x,ly-o.y)<Math.max(10,o.r*.7)){const near=Math.hypot(av.x-o.x,av.y-o.y)<o.r;if(near){o.a();return;}av.target={x:o.x,y:o.y,onArrive:()=>o.a()};return;}}
  let tx=lx,ty=ly;if(gxBlocked(tx,ty)){for(let k=1;k<=14;k++){const x=av.x+(lx-av.x)*(1-k/15),y=av.y+(ly-av.y)*(1-k/15);if(!gxBlocked(x,y)){tx=x;ty=y;break;}}}
  av.target={x:tx,y:ty};
}

/* ---------- drawing ---------- */
function gxPeers(){return livePeers().filter(p=>p.scene==='thought'&&(p.gr||'in')===gxR);}
function gxPeople(t,list){
  list.push({y:av.y,d:()=>{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;drawAvatar(g,av.x,av.y,me().look,{run:rn,frame:fr,back:av.back,blink:(t%4)<.12,t});}});
  gxPeers().forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{run:p.run&&p.moving,frame:p.moving?[1,0,2,0][Math.floor(t*8+p.x)%4]:0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
}
const GX_PRIS=[{x:50,l:{skin:'#eab892',hair:'short',hairColor:'#3b2a22',top:'#9a8a7a',bottom:'pants',bottomColor:'#6a5a4a',acc:'none'}},{x:74,l:{skin:'#f7d3b5',hair:'long',hairColor:'#1d1a22',top:'#a89580',bottom:'skirt',bottomColor:'#6a5a4a',acc:'none'}},{x:122,l:{skin:'#cf9670',hair:'bun',hairColor:'#1d1a22',top:'#9a8a7a',bottom:'pants',bottomColor:'#5a4a3a',acc:'none'}},{x:146,l:{skin:'#fde4d0',hair:'bob',hairColor:'#6b4430',top:'#a89580',bottom:'skirt',bottomColor:'#5a4a3a',acc:'none'}}];
const GX_CARRY=['bird','horse','tree','vase'];
function drawCaveIn(t){
  R(0,0,GX_W,GX_H,'#1a1418');
  R(14,88,156,104,'#4a3a34');R(178,14,28,178,'#4a3a34');R(160,150,46,42,'#4a3a34');
  const r=rng(5);for(let i=0;i<120;i++){const x=Math.floor(r()*GX_W),y=Math.floor(r()*GX_H);R(x,y,2,1,'#3a2e2c');}
  // the wall the prisoners stare at, lit by the fire
  R(16,28,150,56,'#7a6250');R(16,28,150,2,'#8f775f');R(16,82,150,2,'#5e4a3e');
  g.save();g.beginPath();g.rect(16,30,150,52);g.clip();
  const ph=(t*14)%180;GX_CARRY.forEach((k,i)=>{const cx=8+((ph+i*45)%180),sx=94+(cx-94)*1.05;bmp(k,sx,74,3,'rgba(26,18,16,.82)');});
  g.restore();
  // the passage up to the light
  for(let y=14;y<60;y++){const a=(1-(y-14)/46)*.9;g.globalAlpha=a;R(178,y,28,1,'#ffe9b0');}g.globalAlpha=1;
  const list=[];
  GX_PRIS.forEach(p=>list.push({y:118,d:()=>{drawAvatar(g,p.x,118,p.l,{back:true,t,shadow:false});R(p.x-4,117,9,1,'#8a8a90');}}));
  // low wall, the people carrying the figures, the fire
  list.push({y:139,d:()=>{R(22,130,144,9,'#5e4a3e');R(22,130,144,2,'#7a6250');}});
  GX_CARRY.forEach((k,i)=>{const cx=8+((ph+i*45)%180);if(cx<22||cx>166)return;const y=154;
    list.push({y,d:()=>{drawAvatar(g,cx,y,{skin:'#cf9670',hair:'short',hairColor:'#2a2430',top:'#7a5a44',bottom:'pants',bottomColor:'#4a3a30',acc:'none'},{back:true,t,shadow:false,frame:[1,0,2,0][Math.floor(t*8+i)%4]});R(cx,y-44,1,18,'#6b4a2e');bmp(k,cx,y-42,1,'#c9a074');}});});
  list.push({y:178,d:()=>{const f=Math.sin(t*12)*1.2;R(86,176,16,3,'#3a2a20');R(88,174,12,3,'#6b4a2e');
    R(89,166-f,10,9+f,'#e8443a');R(91,162-f,6,8,'#ff9a3c');R(93,160+f,3,6,'#ffe08a');}});
  gxPeople(t,list);
  // darkness, warm light around the fire
  g.globalCompositeOperation='multiply';g.fillStyle=gxStep>=4?'#3a3048':'#6a5878';g.fillRect(0,0,GX_W,GX_H);
  g.globalCompositeOperation='lighter';const fl=.85+.15*Math.sin(t*9);g.globalAlpha=.35*fl;disc(94,168,40,'#5a3010');g.globalAlpha=.3*fl;disc(94,168,22,'#7a4a14');g.globalAlpha=.25;disc(94,56,46,'#3a2408');
  g.globalAlpha=.4;disc(192,18,16,'#6a5a30');g.globalCompositeOperation='source-over';g.globalAlpha=1;
}
function drawCaveOut(t){
  for(let y=0;y<90;y++){const k=y/90;g.fillStyle='rgb('+Math.round(120+80*k)+','+Math.round(190+40*k)+',255)';g.fillRect(0,y,GX_W,1);}
  // the sun
  const sx=190,sy=26;g.globalAlpha=.25;disc(sx,sy,18,'#fff6c0');g.globalAlpha=.5;disc(sx,sy,12,'#fff0a0');g.globalAlpha=1;disc(sx,sy,8,'#ffe066');disc(sx-2,sy-2,4,'#fff6c0');
  R(0,70,GX_W,130,'#86c96f');ell(60,72,70,8,'#9bd67f');ell(170,74,80,7,'#9bd67f');
  const r=rng(9);for(let i=0;i<90;i++){const x=Math.floor(r()*GX_W),y=80+Math.floor(r()*110);R(x,y,1,2,'#73b85e');}
  for(let i=0;i<14;i++){const x=Math.floor(r()*GX_W),y=90+Math.floor(r()*80);R(x,y,2,2,['#e8506c','#f2c94c','#ffffff'][i%3]);}
  R(0,178,70,22,'#4b9bd6');for(let i=0;i<6;i++)R(6+i*11,184+(i%2)*6,5,1,'#7cc4ea');
  const list=[];
  list.push({y:96,d:()=>{bmp('tree',60,96,5,'#3f8f3a');R(58,76,5,20,'#7a4a2c');}});
  {const hx=150+Math.sin(t*.3)*20;list.push({y:132,d:()=>{bmp('horse',hx,132,3,'#8a5a34');R(Math.round(hx)+9,111,3,3,'#5a3a22');}});}
  list.push({y:190,d:()=>{ell(116,190,16,5,'#6f737c');ell(116,186,12,7,'#8f949c');R(110,182,12,9,'#17121a');}});
  list.push({y:174,d:()=>{R(28,176,24,2,'#7a4a2c');R(30,178,20,4,'#a8714a');R(32,182,16,2,'#7a4a2c');R(39,166,1,10,'#6b4a2e');R(40,167,6,6,'#fffdf6');}});
  gxPeople(t,list);
  [[0,40],[70,30],[130,46]].forEach(([o,y],i)=>{const x=((t*18+o)%(GX_W+20))-10;bmp('bird',x,y+Math.sin(t*3+i)*2,1+(i%2),'#2a2430');});
  if(gxBlind>0){g.globalAlpha=Math.min(1,gxBlind*1.15);g.fillStyle='#fffdf2';g.fillRect(0,0,GX_W,GX_H);g.globalAlpha=1;}
}
function drawMaryIn(t){
  R(0,0,GX_W,GX_H,'#1d1924');
  R(26,20,180,44,'#e8e2d6');R(26,62,180,2,'#c8c0b0');R(30,64,172,108,'#cdbb9c');for(let y=68;y<172;y+=8)R(30,y,172,1,'#bba98a');
  // bookshelves full of books about colour
  [[36,24],[66,24]].forEach(([x,y])=>{R(x,y,28,38,'#7a4a2c');for(let s=0;s<4;s++){R(x+2,y+3+s*9,24,7,'#5a3420');for(let b=0;b<6;b++)R(x+3+b*4,y+4+s*9,3,6,['#e8506c','#4f7fe0','#f2c94c','#4f9e3f','#c98aff','#ff9a3c'][(b+s)%6]);}});
  // desk with a screen showing a tomato
  R(146,62,50,12,'#8a6a4a');R(146,62,50,2,'#a8875a');R(160,40,26,20,'#2a2430');R(162,42,22,16,'#ddd8cc');disc(173,51,5,'#e8443a');R(172,45,2,2,'#4f9e3f');
  // a bed, a rug, a plant
  R(34,118,32,42,'#eae6dd');R(34,118,32,8,'#ffffff');R(34,140,32,20,'#4f7fe0');ell(116,120,30,12,'#c98aff');ell(116,120,24,9,'#e2b8ff');
  R(184,140,10,10,'#c0573a');disc(189,134,6,'#3c8a3a');
  R(108,170,16,6,'#7a4a2c');R(110,171,12,4,'#5a3420');
  const list=[];gxPeople(t,list);
  // nothing in here has colour
  g.globalCompositeOperation='saturation';g.fillStyle='#808080';g.fillRect(0,0,GX_W,GX_H);g.globalCompositeOperation='source-over';
}
function drawMaryOut(t){
  for(let y=0;y<80;y++){const k=y/80;g.fillStyle='rgb('+Math.round(110+90*k)+','+Math.round(180+50*k)+',250)';g.fillRect(0,y,GX_W,1);}
  R(0,76,GX_W,124,'#86c96f');R(0,178,70,22,'#4b9bd6');for(let i=0;i<6;i++)R(6+i*11,184+(i%2)*6,5,1,'#7cc4ea');
  // the grey house she came from
  R(92,54,48,42,'#d6d6d6');R(88,48,56,7,'#7c7c7c');R(108,74,16,22,'#4a4a4a');
  // red everywhere: roses, tomatoes, a big apple tree
  const r=rng(4);for(let i=0;i<26;i++){const x=10+Math.floor(r()*212),y=110+Math.floor(r()*60);if(x<70&&y>168)continue;if(Math.abs(x-116)<14&&y<130)continue;R(x,y-3,1,3,'#4f9e3f');R(x-1,y-5,3,2,'#e8443a');R(x,y-6,1,1,'#ff8a80');}
  disc(190,74,18,'#3f8f3a');disc(180,66,10,'#58a84a');R(188,88,4,14,'#7a4a2c');[[182,70],[194,64],[198,78],[186,80],[176,76]].forEach(([x,y])=>{R(x,y,3,3,'#e8443a');R(x,y,1,1,'#ff9a90');});
  const list=[];
  list.push({y:174,d:()=>{R(28,176,24,2,'#7a4a2c');R(30,178,20,4,'#a8714a');R(32,182,16,2,'#7a4a2c');R(39,166,1,10,'#6b4a2e');R(40,167,6,6,'#fffdf6');}});
  gxPeople(t,list);
  if(gxColor<1){g.globalCompositeOperation='saturation';g.globalAlpha=1-gxColor;g.fillStyle='#808080';g.fillRect(0,0,GX_W,GX_H);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
}
function renderGx(t){
  gxOrigin();g.fillStyle='#14111a';g.fillRect(0,0,W,H);
  if(!gxK)return;
  g.save();g.translate(gxOX,gxOY);g.beginPath();g.rect(0,0,GX_W,GX_H);g.clip();
  GX[gxK].draw(t);
  if(av.target){const tx=Math.round(av.target.x),ty=Math.round(av.target.y);R(tx-2,ty,1,1,'#fff');R(tx+2,ty,1,1,'#fff');R(tx,ty-1,1,1,'#fff');R(tx,ty+1,1,1,'#fff');}
  g.restore();
  placeTags(gxPeers(),(x,y)=>[(gxOX+x)*S,(gxOY+y)*S]);
}
