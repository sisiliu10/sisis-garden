/* ================= more thought experiments: Chinese room, brain in a vat, veil of ignorance, beetle in a box ================= */
const SKY_OUT={sky:[120,190,255,200,230,255,90],gy:70,gc:'#86c96f'};
function drawSkyGrass(t){for(let y=0;y<90;y++){const k=y/90;g.fillStyle='rgb('+Math.round(120+80*k)+','+Math.round(190+40*k)+',255)';g.fillRect(0,y,GX_W,1);}
  R(0,70,GX_W,130,'#86c96f');const r=rng(12);for(let i=0;i<80;i++){const x=Math.floor(r()*GX_W),y=80+Math.floor(r()*110);R(x,y,1,2,'#73b85e');}
  R(-gxOX,178,gxOX+70,H,'#4b9bd6');for(let i=0;i<6;i++)R(6+i*11,184+(i%2)*6,5,1,'#7cc4ea');}
const GX_BOAT={x:40,y:172,r:16,p:'Zurück zur Insel',k:'E',a:()=>gxBack()};
function drawPlace2(k,x,y,t){
  if(k==='ci'){ell(x,y+1,12,3,'rgba(30,58,30,.3)');R(x-6,y-7,12,7,'#a8462c');R(x-7,y-8,14,2,'#d9744c');R(x-1,y-16,2,9,'#8a5a36');
    disc(x,y-21,9,'#3c8a3a');disc(x-5,y-18,5,'#4f9e43');disc(x+5,y-19,5,'#4f9e43');
    [[-5,-24],[3,-26],[6,-19],[-2,-18],[-7,-17]].forEach(([a,b],i)=>{R(x+a,y+b,3,3,'#f2c94c');R(x+a,y+b,3,1,'#fff0a8');if((Math.floor(t*2)+i)%5===0)R(x+a+2,y+b,1,1,'#ffffff');});return true;}
  if(k==='swan'){ell(x,y-4,15,6,'#4f9fd8');ell(x,y-5,12,4,'#6fb5e6');drawSwan(x-5,y-4,false,t,1);drawSwan(x+6,y-6,true,t,-1);
    R(x-15,y-12,1,8,'#3f8f3a');R(x-13,y-10,1,6,'#3f8f3a');R(x+14,y-11,1,7,'#3f8f3a');return true;}
  if(k==='cat'){ell(x,y+1,13,3,'rgba(30,58,30,.3)');R(x-12,y-18,24,18,'#a0682e');R(x-12,y-18,24,1,'#c98a5a');for(let i=0;i<3;i++)R(x-12,y-13+i*5,24,1,'#7a4a2c');
    R(x-12,y-18,1,18,'#7a4a2c');R(x+11,y-18,1,18,'#7a4a2c');R(x-2,y-12,4,1,'#fffdf7');R(x+1,y-11,1,2,'#fffdf7');R(x-1,y-9,2,1,'#fffdf7');R(x-1,y-7,2,1,'#fffdf7');
    // two ears peeking over the edge, now and then
    if(Math.sin(t*1.3)>-.2){R(x-6,y-21,2,3,'#e8964a');R(x-1,y-21,2,3,'#e8964a');R(x-6,y-21,1,1,'#b8662a');R(x,y-21,1,1,'#b8662a');}return true;}
  if(k==='room'){ell(x,y+1,13,3,'rgba(30,58,30,.3)');R(x-11,y-16,22,16,'#c9a26e');R(x-11,y-16,22,1,'#e0bf8a');R(x-14,y-20,28,4,'#8a2a2a');R(x-12,y-22,24,2,'#a8403a');
    R(x-3,y-9,6,9,'#5a3420');R(x-9,y-11,5,1,'#17121a');R(x+6,y-13,3,5,'#e8443a');R(x+7,y-14,1,1,'#f2c94c');return true;}
  if(k==='tank'){ell(x,y+1,9,3,'rgba(30,58,30,.3)');R(x-7,y-4,14,4,'#6f737c');R(x-6,y-20,12,16,'#9fe0cf');R(x-6,y-20,12,1,'#d6f3ff');R(x-6,y-20,1,16,'#d6f3ff');
    ell(x,y-12,3,3,'#f4a0b4');R(x-1,y-13,2,1,'#d87a94');const b=Math.floor(t*3)%3;R(x+2,y-17+b,1,1,'#ffffff');R(x+6,y-8,6,1,'#2a2430');R(x+11,y-8,1,7,'#2a2430');return true;}
  if(k==='veil'){ell(x,y+1,12,3,'rgba(30,58,30,.3)');R(x-11,y-20,2,20,'#b9a2d8');R(x+9,y-20,2,20,'#b9a2d8');R(x-11,y-21,22,2,'#8f74c0');
    const w=Math.sin(t*2);for(let i=0;i<18;i++)R(x-9+i,y-19,1,16+Math.round(Math.sin(i*.8+t*2)*1.5),'rgba(233,228,245,.85)');R(x-2,y-12+Math.round(w),4,1,'#c9b8e8');return true;}
  if(k==='ship'){ell(x,y+1,14,3,'rgba(30,58,30,.3)');for(let i=0;i<8;i++)R(x-12+i*3,y-6+(i===0||i===7?1:0),3,6-(i===0||i===7?1:0),i%3?'#d9a86a':'#7a6a58');R(x-12,y-6,24,1,'#5a3420');R(x,y-18,1,12,'#5a4636');R(x+1,y-17,7,6,'#fffdf6');return true;}
  if(k==='beetle'){ell(x,y+1,13,3,'rgba(30,58,30,.3)');R(x-11,y-7,22,3,'#a8714a');R(x-10,y-4,2,4,'#7a4a2c');R(x+8,y-4,2,4,'#7a4a2c');
    [[-9,0],[-3,1],[3,0]].forEach(([dx,c])=>{R(x+dx,y-12,6,5,c?'#d9b27a':'#c9a26e');R(x+dx,y-12,6,1,'#e8c896');});R(x-1,y-15,2,1,'#3f8f3a');return true;}
  return false;
}

/* ---------- Das Chinesische Zimmer ---------- */
const RM_Q=[['你好吗？','我很好，谢谢！'],['你喜欢下雨吗？','喜欢，雨天很安静。'],['你懂中文吗？','当然懂！']];
const RM_OUT=['Draußen ruft jemand: „Die spricht ja fließend Chinesisch!“','Draußen: „Und so poetisch!“','Draußen: „Natürlich versteht sie Chinesisch.“'];
let rmStep=0,rmQ=0;
Object.assign(GX,{
 room:{t:'Das Chinesische Zimmer',in:'phil',
  env(){return {c:'#6a4a30'};},
  start(){gxR='in';rmStep=0;rmQ=0;gxSaid=0;av.x=116;av.y=164;av.back=true;gxSay('Du sitzt in einem Zimmer und kannst kein Wort Chinesisch.\n\nDurch den Schlitz links kommen Zettel. Für jede Frage gibt es eine Regel im großen Buch.');},
  blocked(x,y){return !(x>32&&x<200&&y>78&&y<180)||(x>86&&x<146&&y>78&&y<90);},
  things(){const out=[{x:116,y:178,r:9,p:'Zurück zur Insel',k:'↓',a:()=>gxBack()}];
    if(rmQ<3){if(rmStep===0)out.push({x:40,y:116,r:14,p:'Zettel nehmen',k:'E',a:()=>{rmStep=1;try{Sfx.click();}catch(e){}gxSay('Auf dem Zettel steht: '+RM_Q[rmQ][0]+' Für dich sind das nur Striche.');}});
      if(rmStep===1)out.push({x:116,y:94,r:14,p:'Im Regelbuch nachsehen',k:'E',a:()=>{rmStep=2;try{Sfx.click();}catch(e){}gxSay('Regel '+(412+rmQ*73)+': Kommt '+RM_Q[rmQ][0]+', dann schreib '+RM_Q[rmQ][1]+' Du malst die Zeichen ab.');}});
      if(rmStep===2)out.push({x:40,y:116,r:14,p:'Antwort rausschieben',k:'E',a:()=>{gxSay(RM_OUT[rmQ]);rmQ++;rmStep=0;gxT=0;try{Sfx.coin(false);}catch(e){}}});}
    return out;},
  update(){if(av.y>178)gxBack();
    if(rmQ>=3&&gxT>4&&!gxSaid){gxSaid=1;gxSayEnd('room','Du hast alles richtig beantwortet und nichts verstanden.\n\nJohn Searle, 1980: Ein Computer folgt auch nur Regeln. Versteht er dann etwas?\n\nViele halten dagegen: Das ganze System aus Mensch, Buch und Zimmer versteht.');}},
  draw(t){
    R(0,0,GX_W,GX_H,'#6a4a30');R(32,24,168,56,'#e8d9b8');R(32,78,168,2,'#c8b898');R(32,80,168,100,'#b98a5a');for(let y=86;y<180;y+=7)R(32,y,168,1,'#a8794a');
    for(let s=0;s<2;s++){const x=s?150:40;R(x,30,42,40,'#7a4a2c');for(let r=0;r<3;r++){R(x+2,33+r*12,38,10,'#5a3420');for(let b=0;b<8;b++)R(x+3+b*5,34+r*12,4,9,['#8a2a2a','#2a4a7a','#c9962a','#3a6a3a'][(b+r+s)%4]);}}
    R(86,78,60,12,'#7a4a2c');R(86,78,60,2,'#9a6a46');R(100,70,32,9,'#fffdf6');R(115,70,2,9,'#c8b898');for(let i=0;i<4;i++){R(102,72+i*2,11,1,'#6d6472');R(119,72+i*2,11,1,'#6d6472');}
    R(138,66,2,12,'#2a2430');R(134,64,10,3,'#f2c94c');
    R(26,104,6,16,'#17121a');if(rmQ<3&&rmStep===0){const b=Math.floor(t*3)%2;R(30+b,108,8,7,'#fffdf6');R(32+b,110,3,1,'#2a2430');R(32+b,112,4,1,'#2a2430');}
    if(rmQ<3&&rmStep===2){R(30,108,3,7,'#fffdf6');}
    const list=[];if(rmStep>=1&&rmQ<3)list.push({y:av.y+.1,d:()=>{R(Math.round(av.x)+5,Math.round(av.y)-14,5,6,'#fffdf6');R(Math.round(av.x)+6,Math.round(av.y)-12,3,1,'#2a2430');}});
    gxPeople(t,list);
    g.globalCompositeOperation='lighter';g.globalAlpha=.18;disc(139,72,26,'#5a4010');g.globalCompositeOperation='source-over';g.globalAlpha=1;}
 },

/* ---------- Gehirn im Tank ---------- */
 tank:{t:'Gehirn im Tank',in:'phil',
  env(){return gxR==='in'?SKY_OUT:{c:'#0d1118'};},
  start(){gxR='in';gxStep=0;gxHideMe=false;tankSeen=false;av.x=116;av.y=150;av.back=true;gxSay('Eine ganz normale Wiese. Die Sonne scheint, das Gras bewegt sich. Alles echt. Oder? Bleib kurz stehen und schau genau hin.');},
  blocked(x,y){if(gxR==='out')return true;return x<8||x>GX_W-8||y<76||y>194||(x<70&&y>176)||(Math.abs(x-60)<5&&y>92&&y<100);},
  things(){if(gxR==='out')return [{x:av.x,y:av.y,r:999,p:'Zurück in die Welt',k:'E',a:()=>tankIn()}];
    const out=[{x:60,y:104,r:12,p:'Den Baum anfassen',k:'E',a:()=>gxSay('Die Rinde fühlt sich rau an. Aber auch Fühlen ist nur ein Signal, das in deinem Gehirn ankommt.')},GX_BOAT];
    if(gxStep>=3)out.push({x:212,y:132,r:14,p:'Hinter die Welt schauen',k:'E',a:()=>tankOut()});return out;},
  update(){if(gxR!=='in')return;
    if(gxStep===0&&gxT>6){gxStep=1;gxSay('Hast du das gesehen? Der Baum hat kurz geflackert.');}
    if(gxStep===1&&gxT>13){gxStep=2;gxSay('Da oben fehlt ein Stück Himmel. Wie ein Bildfehler.');}
    if(gxStep===2&&gxT>20){gxStep=3;gxSay('Am rechten Rand ist ein Riss in der Welt aufgegangen.');}},
  draw(t){gxR==='in'?drawTankIn(t):drawTankOut(t);},
 },
});
function tankOut(){tankSeen=true;gxR='out';gxT=0;gxHideMe=true;av.target=null;try{Sfx.door(.4);}catch(e){}gxSay('Das bist du: ein Gehirn in einem Tank. Alles, was du gesehen und gefühlt hast, kam über diese Kabel.');gxSaid=0;}
function tankIn(){gxR='in';gxT=21;gxStep=3;gxHideMe=false;av.x=196;av.y=132;try{Sfx.door(.4);}catch(e){}gxSay('Wieder auf der Wiese. Fühlt sich echt an. Woher willst du es wissen?');}
function drawTankIn(t){
  drawSkyGrass(t);disc(186,26,8,'#ffe066');
  for(let i=0;i<3;i++){const x=((t*4+i*80)%(GX_W+40))-20;R(Math.round(x),18+i*9,18,4,'#ffffff');R(Math.round(x)+4,15+i*9,9,3,'#ffffff');}
  const r=rng(6);for(let i=0;i<14;i++){const x=Math.floor(r()*GX_W),y=90+Math.floor(r()*80);if(x<70&&y>170)continue;R(x,y,2,2,['#e8506c','#f2c94c','#ffffff'][i%3]);}
  const list=[];
  const flick=gxStep>=1&&Math.floor(t*7)%9===0;
  if(!flick)list.push({y:98,d:()=>{bmp('tree',60,92,5,'#3f8f3a');R(58,72,5,24,'#7a4a2c');}});
  list.push({y:174,d:()=>drawBoat(40,180,'#c98aff',t,'leaf')});
  gxPeople(t,list);
  if(gxStep>=1&&Math.sin(t*2.3)>.93){const y0=96+Math.floor((t*40)%80);g.drawImage(g.canvas,gxOX,gxOY+y0,GX_W,5,5,y0,GX_W,5);}
  if(gxStep>=2){for(let y=0;y<4;y++)for(let x=0;x<4;x++)R(140+x*4,10+y*4,4,4,(x+y)%2?'#ff00cc':'#111111');}
  if(gxStep>=3){const gl=.6+.4*Math.sin(t*5);for(let y=108;y<156;y+=2){const x=212+Math.round(Math.sin(y*.7)*2);R(x,y,3,2,'#0a0a10');g.globalAlpha=gl;R(x-1,y,1,2,'#7cf0ff');R(x+3,y,1,2,'#7cf0ff');g.globalAlpha=1;}}
}
function drawTankOut(t){
  R(0,0,GX_W,GX_H,'#0d1118');R(0,150,GX_W,50,'#161b24');for(let x=0;x<GX_W;x+=16)R(x,150,1,50,'#1e2430');
  // the tank
  R(96,140,40,12,'#3a3f48');R(94,138,44,3,'#6f737c');R(100,64,32,76,'#2a6a5a');R(100,64,32,76,'rgba(124,240,200,.25)');R(100,64,2,76,'#9fe0cf');R(96,60,40,5,'#6f737c');
  const bob=Math.round(Math.sin(t*1.5)*2);ell(116,98+bob,11,9,'#f4a0b4');ell(116,98+bob,8,6,'#e88aa4');R(115,90+bob,2,16,'#d87a94');for(let i=0;i<5;i++)R(108+i*4,94+bob+(i%2)*3,3,1,'#d87a94');
  for(let i=0;i<6;i++){const y=136-((t*14+i*13)%70);R(104+(i*7)%24,Math.round(y),1,1,'#d6f3ff');}
  // cables to the screens that show the meadow
  [[40,'#4fb3e8'],[192,'#86c96f']].forEach(([x],i)=>{const dir=i?1:-1;for(let k=0;k<28;k++)R(116+dir*(16+k*((Math.abs(x-116)-30)/28)),70+Math.round(Math.sin(k*.4)*3)-k*0.4,1,1,'#2a2430');
    R(x-22,40,44,30,'#2a2430');R(x-20,42,40,26,'#9cc8f1');R(x-20,56,40,12,'#86c96f');bmp('tree',x-10,62,1,'#3f8f3a');R(x+6,57,2,4,'#2a2430');R(x+6,55,2,2,'#f7d3b5');
    if(Math.floor(t*4+i)%7===0)R(x-20,42+Math.floor((t*30)%26),40,1,'#ffffff');});
  g.globalCompositeOperation='lighter';g.globalAlpha=.25;disc(116,100,30,'#1a5a4a');g.globalCompositeOperation='source-over';g.globalAlpha=1;
  if(gxT>7&&!gxSaid){gxSaid=1;gxSayEnd('tank','Descartes fragte: Was, wenn mir ein Dämon alles nur vorgaukelt? Sicher bleibt nur, dass ich zweifle, also denke.\n\nHilary Putnam machte daraus das Gehirn im Tank.');}
}

/* ---------- Schleier des Nichtwissens ---------- */
const VL_RULES=[['Brot','Wer viel hat, gibt ab','Jeder behält, was er hat'],['Schule','Schule für alle','Nur wer zahlen kann'],['Häuser','Alle gleich groß','Wer mehr leistet, bekommt mehr']];
const VL_ROLES=[['eine Fürstin',2],['ein Händler',1],['eine Bäuerin',0],['ein Kind ohne Eltern',0],['ein kranker Schmied',0]];
const VL_PED=[[64,104],[116,94],[168,104]];
let vlR=[0,0,0],vlRole=null;
GX.veil={t:'Schleier des Nichtwissens',in:'phil',
  env(){return gxR==='in'?{c:'#e9e4f5'}:SKY_OUT;},
  start(){gxR='in';gxSaid=0;vlRole=null;vlSeen=[0,0,0];av.x=116;av.y=168;av.back=true;gxSay('Du bist noch nicht geboren.\n\nLeg die Regeln für dein Dorf fest.\nDanach wird ausgelost, wer du dort bist.');},
  blocked(x,y){if(gxR==='in')return !(x>16&&x<216&&y>76&&y<186)||VL_PED.some(([px,py])=>Math.abs(x-px)<7&&y>py-6&&y<py+2)||(Math.abs(x-116)<8&&y>126&&y<134);
    return x<8||x>GX_W-8||y<84||y>194||(x<70&&y>176);},
  things(){if(gxR==='in')return VL_PED.map(([x,y],i)=>({x,y:y+9,r:12,p:VL_RULES[i][0]+': '+VL_RULES[i][1+vlR[i]]+'. Umschalten',k:'E',a:()=>{try{Sfx.click();}catch(e){}if(!vlSeen[i]){vlSeen[i]=1;gxSay(VL_RULES[i][0]+': '+VL_RULES[i][1+vlR[i]]+'. Tipp das Schild nochmal an, um die Regel zu ändern. Sonst einfach weiter.');return;}vlR[i]=1-vlR[i];gxSay(VL_RULES[i][0]+' jetzt: '+VL_RULES[i][1+vlR[i]]+'.');}}))
      .concat([{x:116,y:142,r:12,p:'Rolle auslosen',k:'E',a:()=>vlDraw()}]);
    return [{x:116,y:168,r:12,p:'Noch mal von vorn',k:'E',a:()=>GX.veil.start()},GX_BOAT];},
  update(){if(gxR!=='out'||!vlRole)return;
    if(gxT>3&&gxSaid===0){gxSaid=1;gxSay(vlOutcome());}
    if(gxT>12&&gxSaid===1){gxSaid=2;gxSayEnd('veil','John Rawls: Gerecht sind die Regeln, die du wählen würdest, ohne zu wissen, wer du sein wirst.\n\nWer das ernst nimmt, schützt meistens die Schwächsten.');}},
  draw(t){gxR==='in'?drawVeilIn(t):drawVeilOut(t);},
};
function vlDraw(){vlRole=VL_ROLES[Math.floor(Math.random()*VL_ROLES.length)];gxR='out';gxT=0;gxSaid=0;try{Sfx.door(.5);}catch(e){}
  const w=vlRole[1];av.x=w===2?150:w===1?96:44;av.y=w===2?136:w===1?140:150;av.back=false;av.target=null;gxSay('Du wirst geboren. Du bist '+vlRole[0]+'.');}
function vlOutcome(){const w=vlRole[1],s=[];
  s.push(vlR[0]===0?(w===0?'Du bekommst Brot von denen, die viel haben.':'Du gibst etwas von deinem Brot ab.'):(w===0?'Du hast oft Hunger.':'Du behältst alles für dich.'));
  s.push(vlR[1]===0?'Du kannst lesen und schreiben lernen.':(w===0?'Die Schule kannst du dir nicht leisten.':'Du gehst auf eine gute Schule.'));
  s.push(vlR[2]===0?'Dein Haus ist so groß wie alle anderen.':(w===2?'Du wohnst im größten Haus.':w===1?'Dein Haus ist ordentlich.':'Du wohnst in einer kleinen Hütte.'));return s.join('\n');}
function drawVeilIn(t){
  R(0,0,GX_W,GX_H,'#e9e4f5');for(let i=0;i<7;i++){const x=((t*5+i*47)%(GX_W+60))-30;ell(Math.round(x),40+i*22,30,6,'rgba(255,255,255,.6)');}
  for(let i=-gxOX-2;i<W-gxOX;i+=2)R(i,-gxOY,2,gxOY+60+Math.round(Math.sin(i*.12+t*1.5)*4),'rgba(201,184,232,.55)');R(-gxOX,-gxOY,W,gxOY+21,'rgba(185,162,216,.35)');
  const list=VL_PED.map(([x,y],i)=>({y,d:()=>{ell(x,y+1,8,2,'rgba(80,60,120,.2)');R(x-2,y-8,4,9,'#8f74c0');R(x-8,y-20,16,12,'#8f74c0');R(x-7,y-19,14,10,'#fffdf6');R(x-5,y-17,10,6,vlR[i]?'#ff9a3c':'#4f9e3f');}}));
  list.push({y:132,d:()=>{ell(116,134,9,3,'rgba(80,60,120,.2)');R(110,120,12,12,'#8f74c0');R(108,118,16,3,'#b9a2d8');R(114,123,4,4,'#f2c94c');}});
  gxPeople(t,list);
}
function drawVeilOut(t){
  drawSkyGrass(t);const eq=vlR[2]===0,school=vlR[1]===0,share=vlR[0]===0;
  const house=(x,y,w,h,c)=>{R(x,y-h,w,h,'#f1dfb4');R(x-2,y-h-4,w+4,5,c);R(x+Math.floor(w/2)-2,y-7,4,7,'#7a4a2c');};
  const list=[];
  const hs=eq?[[30,124,16,14],[66,124,16,14],[150,124,16,14],[186,124,16,14]]:[[24,130,10,9],[48,130,10,9],[84,126,18,15],[140,124,40,26]];
  hs.forEach(([x,y,w,h],i)=>list.push({y,d:()=>house(x,y,w,h,['#c55a3c','#4f7fe0','#8a5a34','#3f8f3a'][i])}));
  list.push({y:100,d:()=>{R(96,72,40,28,school?'#fff6e0':'#c8c0b0');R(94,68,44,5,'#8a2a2a');R(112,88,8,12,'#5a3420');R(114,62,4,6,'#f2c94c');if(!school){R(104,86,24,6,'#fffdf6');R(106,88,20,1,'#e8443a');}}});
  list.push({y:160,d:()=>{R(150,154,22,4,'#a8714a');R(151,158,2,4,'#7a4a2c');R(169,158,2,4,'#7a4a2c');const n=share?5:1;for(let i=0;i<n;i++)R(152+i*4,151,3,3,'#d9a24a');}});
  list.push({y:174,d:()=>drawBoat(40,180,'#c98aff',t,'raft')});
  gxPeople(t,list);
  if(vlRole&&vlRole[1]===0&&!share){R(Math.round(av.x)+6,Math.round(av.y)-4,5,3,'#a8714a');}
}

/* ---------- Wittgensteins Käfer in der Schachtel ---------- */
const BT_IN=['ein grüner Käfer','ein Marienkäfer','ein glänzender Stein','gar nichts','eine kleine Blume'];
const BT_NPC=[{n:'Mia',x:64,y:116,l:{skin:'#f7d3b5',hair:'bob',hairColor:'#c27a42',top:'#f4a7b9',bottom:'skirt',bottomColor:'#7a90c2',acc:'none'},say:['„Mein Käfer ist wunderschön.“','„Nein, reinschauen darfst du nicht. Nur ich sehe meinen Käfer.“']},
  {n:'Ben',x:168,y:116,l:{skin:'#cf9670',hair:'short',hairColor:'#1d1a22',top:'#9fc4ef',bottom:'pants',bottomColor:'#2d2d35',acc:'none'},say:['„Meiner auch. Ein ganz normaler Käfer.“','„Woher soll ich wissen, wie deiner aussieht?“']},
  {n:'Kim',x:116,y:96,l:{skin:'#eab892',hair:'bun',hairColor:'#1d1a22',top:'#b8e0a8',bottom:'pants',bottomColor:'#c96f6f',acc:'none'},say:['„Ich weiß nicht, ob mein Käfer so aussieht wie eurer. Aber wir nennen ihn alle Käfer.“','„Hauptsache, wir reden vom Gleichen. Oder?“']}];
let btOpen=0,btTalk=[0,0,0],btLooked=false;
function btMine(){return hashStr(String(myId||me().name||'ich'))%BT_IN.length;}
GX.beetle={t:'Der Käfer in der Schachtel',in:'phil',
  env(){return SKY_OUT;},
  start(){gxR='in';gxSaid=0;btOpen=0;btTalk=[0,0,0];btLooked=false;av.x=116;av.y=156;av.back=true;
    gxSay('Alle hier haben eine Schachtel. Darin ist etwas, das alle „Käfer“ nennen.\n\nIn jede Schachtel kann nur die Person selbst schauen.');},
  blocked(x,y){return x<8||x>GX_W-8||y<84||y>194||(x<70&&y>176)||BT_NPC.some(n=>Math.abs(x-n.x)<5&&Math.abs(y-n.y)<3);},
  things(){const out=BT_NPC.map((n,i)=>({x:n.x,y:n.y+8,r:14,p:'Mit '+n.n+' reden',k:'E',a:()=>{gxSay(n.n+': '+n.say[Math.min(1,btTalk[i])]);btTalk[i]++;}}));
    out.push(GX_BOAT);
    if(!out.some(o=>Math.hypot(av.x-o.x,av.y-o.y)<o.r))out.push({x:av.x,y:av.y,r:3,p:'In deine Schachtel schauen',k:'E',a:()=>{btOpen=4;btLooked=true;gxSay('In deiner Schachtel ist '+BT_IN[btMine()]+'. Das ist dein „Käfer“. Niemand sonst kann es sehen.');}});
    return out;},
  update(dt){if(btOpen>0)btOpen-=dt;
    if(!gxSaid&&btLooked&&btTalk.filter(x=>x>0).length>=2&&btOpen<=0){gxSaid=1;gxSayEnd('beetle','Alle sagen „Käfer“, aber niemand kann in die anderen Schachteln schauen. Vielleicht ist bei manchen gar nichts drin.\n\nWittgenstein: Ein Wort bekommt seine Bedeutung daraus, wie wir es gemeinsam benutzen.\n\nSo ist es auch mit „Schmerz“ oder „Rot“.');}},
  draw(t){drawBeetle(t);},
};
function btBox(x,y,open,k){x=Math.round(x);y=Math.round(y);R(x-6,y-1,12,8,'#5a3420');R(x-5,y,10,6,'#c9a26e');R(x-5,y,10,1,'#e8c896');R(x-5,y+5,10,1,'#a8814e');
  if(!open){R(x-6,y-2,12,2,'#e0bc84');return;}
  R(x-6,y-6,12,2,'#e0bc84');R(x-4,y+1,8,4,'#5a3a22');
  if(k===0){R(x-1,y+1,3,2,'#3f8f3a');R(x,y+1,1,1,'#7cf08a');}else if(k===1){R(x-1,y+1,3,2,'#e8443a');R(x,y+2,1,1,'#2a2430');}
  else if(k===2){R(x-1,y+1,3,2,'#9aa0a8');R(x-1,y+1,1,1,'#ffffff');}else if(k===4){R(x,y+1,1,1,'#f2c94c');R(x-1,y+2,3,1,'#e8506c');}}
function drawBeetle(t){
  drawSkyGrass(t);ell(116,132,44,14,'#c9e07a');R(98,124,36,8,'#a8714a');R(98,124,36,2,'#c98a5a');R(100,132,2,6,'#7a4a2c');R(130,132,2,6,'#7a4a2c');
  const list=BT_NPC.map(n=>({y:n.y,d:()=>{drawAvatar(g,n.x,n.y,n.l,{t,blink:((t+n.x)%4)<.12});btBox(n.x,n.y-13,false);}}));
  list.push({y:174,d:()=>drawBoat(40,180,'#c98aff',t,'paper')});
  list.push({y:av.y+.1,d:()=>btBox(av.x,btOpen>0?av.y-38:av.y-14,btOpen>0,btMine())});
  gxPeople(t,list);
  gxPeers().forEach(p=>btBox(p.x,p.y-13,false));
}

/* ---------- Das Schiff des Theseus ---------- */
let shN=0,shBuilt=0;
GX.ship={t:'Das Schiff des Theseus',in:'phil',
  env(){return {c:'#4b9bd6',water:1};},
  start(){gxR='in';shN=0;shBuilt=0;gxSaid=0;gxStep=0;av.x=116;av.y=178;av.back=true;gxSay('Das ist das Schiff des Theseus. Seine Planken sind alt und morsch.\n\nTausch sie nach und nach gegen neue aus.');},
  blocked(x,y){return !(x>20&&x<212&&y>122&&y<192);},
  things(){const out=[{x:116,y:188,r:9,p:'Zurück zur Insel',k:'↓',a:()=>gxBack()}];
    if(shN<10)out.push({x:80,y:130,r:16,p:'Eine Planke austauschen ('+shN+'/10)',k:'E',a:()=>shSwap()});return out;},
  update(dt){if(av.y>190)gxBack();
    if(shN>=10&&gxStep===1&&gxT>3){gxStep=2;gxT=0;gxSay('Ein Schiffsbauer sammelt die alten Planken ein und baut daraus das Schiff wieder zusammen.');}
    if(gxStep===2){shBuilt=Math.min(1,gxT/5);if(shBuilt>=1){gxStep=3;gxT=0;gxSay('Jetzt liegen zwei Schiffe im Hafen. Welches ist das Schiff des Theseus?\nDas mit den neuen Planken oder das aus den alten?');}}
    if(gxStep===3&&gxT>9){gxStep=4;gxSayEnd('ship','Plutarch hat die Geschichte erzählt, Thomas Hobbes das zweite Schiff dazuerfunden.\n\nDie Frage betrifft auch dich: Deine Zellen erneuern sich ständig. Was macht dich zu dir?');}},
  draw(t){drawShip(t);},
};
function shSwap(){if(shN>=10)return;shN++;try{Sfx.click();}catch(e){}for(let i=0;i<4;i++)spawn({kind:'spark',x:53+shN*6,y:100,vy:-8,life:.4});
  if(shN===1)gxSay('Eine neue Planke. Natürlich ist es noch dasselbe Schiff.');else if(shN===5)gxSay('Die Hälfte ist neu. Immer noch dasselbe Schiff?');else if(shN===9)gxSay('Nur noch eine alte Planke.');
  else if(shN===10){gxStep=1;gxT=0;gxSay('Keine einzige alte Planke mehr. Ist das noch das Schiff des Theseus?');}}
function drawHull(cx,y,cols,t){const bob=Math.round(Math.sin(t*1.6+cx)*.8);y+=bob;
  ell(cx,y+8,36,4,'rgba(20,60,100,.35)');
  for(let i=0;i<10;i++){const x=cx-30+i*6,d=i===0||i===9?2:i===1||i===8?1:0;R(x,y-10+d,6,16-d*2,cols[i]);R(x,y-10+d,1,16-d*2,'rgba(0,0,0,.18)');}
  R(cx-30,y-11,60,2,'#4a2c1a');R(cx-1,y-44,2,34,'#5a4636');R(cx+1,y-42,20,22,'#fffdf6');R(cx+1,y-42,20,2,'#e8e2d6');R(cx-24,y-40,22,18,'#f4ecdc');}
function drawShip(t){
  // dock
  R(14,116,204,80,'#b98a5a');for(let y=120;y<196;y+=5)R(14,y,204,1,'#93673f');R(14,116,204,2,'#d0a070');
  [[16,192],[214,192],[16,118],[214,118],[110,192],[122,192]].forEach(([x,y])=>R(x-2,y-2,4,6,'#6b4a2e'));
  const OLD='#7a6a58',NEW='#d9a86a';
  const a=[];for(let i=0;i<10;i++)a.push(i<shN?NEW:OLD);drawHull(80,100,a,t);
  if(shBuilt>0){const b=[];for(let i=0;i<10;i++)b.push(i<Math.round(shBuilt*10)?OLD:'rgba(0,0,0,0)');g.globalAlpha=Math.min(1,.3+shBuilt);drawHull(170,100,b,t);g.globalAlpha=1;}
  const list=[];
  list.push({y:150,d:()=>{for(let i=0;i<10-shN;i++)R(26,150-i*2,22,2,i%2?'#e0b070':NEW);}});
  const oldLeft=shN-Math.round(shBuilt*10);list.push({y:160,d:()=>{for(let i=0;i<oldLeft;i++)R(184,160-i*2,22,2,i%2?'#6a5a48':OLD);}});
  if(gxStep>=2)list.push({y:146,d:()=>drawAvatar(g,170,146,{skin:'#a06c48',hair:'short',hairColor:'#8a8a90',top:'#4f7fe0',bottom:'pants',bottomColor:'#5a4a3a',acc:'cap'},{t,frame:gxStep===2?[1,0,2,0][Math.floor(t*6)%4]:0,blink:((t)%4)<.12})});
  gxPeople(t,list);
  parts.forEach(q=>{if(q.kind==='spark'){q.age=(q.age||0);const x=Math.round(q.x),y=Math.round(q.y);g.globalAlpha=Math.max(0,1-q.age/q.life);R(x,y-1,1,3,'#fff6b0');R(x-1,y,3,1,'#fff6b0');g.globalAlpha=1;}});
}

/* ---------- what comes next in each experiment (arrow, space bar, tap) ---------- */
let tankSeen=false,vlSeen=[0,0,0];
GX.cave.next=()=>{if(gxR==='in'){if(gxStep===0)return ['Umdrehen'];if(gxStep===1||gxStep>=5)return ['Dem Licht folgen'];if(gxStep===4)return gxSaid>=1?[]:['Mit den anderen reden'];return [];}
  if(gxStep===3.5)return ['Zurück in die Höhle'];if(gxStep>=6)return ['Zurück zur Insel'];return [];};
GX.mary.next=()=>gxR==='in'?(gxFact<2?['Ein Buch lesen']:['Tür öffnen']):(gxAsked===2?['Zurück zur Insel']:[]);
GX.room.next=()=>rmQ<3?[['Zettel nehmen','Im Regelbuch','Antwort rausschieben'][rmStep]]:(gxSaid?['Zurück zur Insel']:[]);
GX.tank.next=()=>gxR==='out'?(gxSaid?['Zurück in die Welt']:[]):(gxStep<3?[]:tankSeen?['Zurück zur Insel']:['Hinter die Welt']);
GX.veil.next=()=>{if(gxR==='in'){const i=vlSeen.findIndex(v=>!v);return i>=0?[VL_RULES[i][0]+':']:['Rolle auslosen'];}return gxSaid>=2?['Noch mal','Zurück zur Insel']:[];};
GX.beetle.next=()=>{if(!btLooked)return ['In deine Schachtel'];const i=btTalk.findIndex(v=>!v);if(btTalk.filter(v=>v).length<2&&i>=0)return ['Mit '+BT_NPC[i].n];return gxSaid?['Zurück zur Insel']:[];};
GX.ship.next=()=>shN<10?['Eine Planke']:(gxStep>=4?['Zurück zur Insel']:[]);
GX.pd.next=()=>pdRound<5?['Schweigen','Kim verraten']:['Noch mal','Zurück zur Insel'];
GX.sunk.next=()=>gxR==='in'?(gxStep===0?['Sitzen bleiben','Kino verlassen']:['Kino verlassen']):(gxStep>=4?['Zurück zur Insel']:[]);
GX.pa.next=()=>gxStep===0?['Weggehen']:gxStep===1?[]:(paPay==='fix'?['Vertrag ändern']:['Zurück zur Insel']);

/* ---------- Schrödingers Katze ---------- */
let catSt='in',catX=116,catY=118,catTx=116,catTy=150,catOpen=0;
function drawCatPx(x,y,pose,t,dir){x=Math.round(x);y=Math.round(y);const c='#e8964a',d='#b8662a',k='#17121a',f=dir||1;
  const r=(a,b,w,h,col)=>R(f>0?x+a:x-a-w+1,y+b,w,h,col);
  if(pose==='lie'){r(-6,-3,11,3,c);r(-4,-3,1,3,d);r(-1,-3,1,3,d);r(4,-6,5,4,c);r(4,-7,1,1,c);r(8,-7,1,1,c);r(5,-5,1,1,k);r(7,-5,1,1,k);r(-8,-2,2,1,c);return;}
  const step=pose==='walk'?Math.floor(t*8)%2:0;
  r(-4,-6,8,5,c);r(-2,-6,1,3,d);r(1,-6,1,3,d);r(-6,-5,2,1,c);r(-7,-8,1,3,c);
  r(1,-11,6,5,c);r(1,-12,1,1,c);r(6,-12,1,1,c);r(2,-9,1,1,k);r(5,-9,1,1,k);r(4,-8,1,1,'#e8506c');
  r(-3,-1,1,1+step,d);r(2,-1,1,2-step,d);}
function drawCatLab(t){
  R(0,0,GX_W,GX_H,'#2e2a38');R(32,24,168,56,'#cfd6e0');R(32,78,168,2,'#a8b0bc');R(32,80,168,100,'#8a8f9a');
  for(let y=86;y<180;y+=10)R(32,y,168,1,'#7c818c');for(let x=42;x<200;x+=14)R(x,80,1,100,'#7c818c');
  // the chain of events on the wall: atom → counter → hammer → vial
  R(40,32,96,34,'#fffdf7');R(40,32,96,1,'#2a2430');R(40,65,96,1,'#2a2430');R(40,32,1,34,'#2a2430');R(135,32,1,34,'#2a2430');
  disc(52,49,4,'#f2c94c');R(51,48,2,2,'#e8443a');R(47,44,1,1,'#4fb3e8');R(57,53,1,1,'#4fb3e8');
  [[60,49],[84,49],[106,49]].forEach(([a,b])=>{R(a,b,6,1,'#2a2430');R(a+5,b-1,1,3,'#2a2430');});
  R(70,43,12,12,'#6f737c');R(72,45,8,5,'#d6f3ff');R(75,46,1,3,'#e8443a');R(94,44,8,3,'#8a8f9a');R(97,47,2,8,'#a0682e');
  R(116,42,5,3,'#6f737c');R(115,45,7,10,'#9fe0cf');R(115,45,7,1,'#d6f3ff');R(117,48,3,3,'#3f8f3a');
  R(160,34,24,20,'#9fd0f0');R(160,34,24,1,'#e8eef4');R(171,34,1,20,'#e8eef4');R(160,43,24,1,'#e8eef4');
  // the box
  const bx=94,by=98;ell(116,128,26,4,'rgba(20,18,30,.3)');
  if(catOpen>0){const a=Math.min(1,catOpen);R(bx,by-8-Math.round(a*10),44,6,'#9aa0a8');R(bx,by-8-Math.round(a*10),44,1,'#c8ccd4');}
  R(bx,by,44,30,'#7c818c');R(bx,by,44,2,'#a8b0bc');R(bx+2,by+4,40,1,'#6a6f78');R(bx+2,by+24,40,1,'#6a6f78');
  R(bx+3,by+8,2,2,'#c8ccd4');R(bx+39,by+8,2,2,'#c8ccd4');R(bx+3,by+20,2,2,'#c8ccd4');R(bx+39,by+20,2,2,'#c8ccd4');
  if(catOpen<=0){R(bx,by-3,44,4,'#9aa0a8');R(bx,by-3,44,1,'#c8ccd4');R(bx+19,by+10,6,8,'#f2c94c');R(bx+21,by+12,2,4,'#2a2430');}
  else{R(bx+2,by+1,40,6,'#3a3640');if(catSt==='dead'){drawCatPx(116,by+7,'lie',t);
      const k=(t*.5)%1;g.globalAlpha=.6*(1-k);R(118,by-4-Math.round(k*18),5,4,'#ffffff');R(119,by-5-Math.round(k*18),3,1,'#ffffff');g.globalAlpha=1;
      R(106,by+4,3,2,'#9fe0cf');R(110,by+5,2,1,'#9fe0cf');}}
  // closed and looked at: both cats at once
  if(gxStep===1&&catOpen<=0){const a=.35+.3*Math.sin(t*3);R(96,58,40,24,'#fffdf7');R(96,58,40,1,'#2a2430');R(96,81,40,1,'#2a2430');R(96,58,1,24,'#2a2430');R(135,58,1,24,'#2a2430');R(112,82,3,3,'#fffdf7');R(108,86,2,2,'#fffdf7');
    g.globalAlpha=a;drawCatPx(106,78,'sit',t);g.globalAlpha=1-a;drawCatPx(124,76,'lie',t,-1);g.globalAlpha=1;}
  const list=[{y:178,d:()=>{R(110,176,12,4,'#5a5f68');}}];
  if(catSt==='alive')list.push({y:catY,d:()=>drawCatPx(catX,catY,Math.hypot(catTx-catX,catTy-catY)>1?'walk':'sit',t,catTx<catX?-1:1)});
  gxPeople(t,list);
}
function catOpenBox(){if(catOpen>0)return;catOpen=.01;shake(1,.35);gxStep=2;gxT=0;gxSaid=0;catSt=Math.random()<.5?'alive':'dead';catX=116;catY=120;catTx=150;catTy=146;try{Sfx.door(.4);}catch(e){}
  gxSay(catSt==='alive'?'Die Katze lebt! Sie springt aus der Kiste und schaut dich vorwurfsvoll an.':'Das Fläschchen ist zerbrochen. Diesmal hat es die Katze nicht geschafft.');}
GX.cat={t:'Schrödingers Katze',in:'phil',
  env(){return {c:'#2e2a38'};},
  start(){gxR='in';gxStep=0;gxSaid=0;catSt='in';catOpen=0;av.x=116;av.y=166;av.back=true;
    gxSay('In der Kiste sitzt eine Katze. Dazu ein einzelnes Atom, ein Geigerzähler und ein Fläschchen Gift.\n\nZerfällt das Atom, schlägt der Zähler aus und das Fläschchen zerbricht. Die Chance dafür: genau die Hälfte.\n\nGeh zur Kiste.');},
  blocked(x,y){return !(x>34&&x<198&&y>84&&y<182)||(x>90&&x<142&&y>94&&y<131);},
  things(){const out=[{x:116,y:178,r:9,p:'Zurück zur Insel',k:'↓',a:()=>gxBack()}];
    if(gxStep===0)out.push({x:116,y:140,r:14,p:'Zur Kiste gehen',k:'E',a:()=>{gxStep=1;gxT=0;try{Sfx.click();}catch(e){}
      gxSay('Die Kiste ist zu. Nach der Quantenmechanik ist das Atom jetzt zerfallen und nicht zerfallen zugleich.\n\nDann wäre auch die Katze tot und lebendig zugleich. Erst wer hinschaut, bekommt ein Ergebnis.\n\nÖffne die Kiste.');}});
    if(gxStep===1)out.push({x:116,y:140,r:14,p:'Die Kiste öffnen',k:'E',a:()=>catOpenBox()});
    if(gxStep>=3)out.push({x:150,y:150,r:12,p:'Noch mal',k:'E',a:()=>{GX.cat.start();av.x=150;av.y=150;}});
    return out;},
  update(dt){if(av.y>179)gxBack();if(catOpen>0&&catOpen<1)catOpen=Math.min(1,catOpen+dt*3);
    if(catSt==='alive'){const dx=catTx-catX,dy=catTy-catY,d=Math.hypot(dx,dy);if(d>1){const sp=Math.min(d,40*dt);catX+=dx/d*sp;catY+=dy/d*sp;}
      else if(Math.random()<dt*.5){catTx=clamp(av.x+(Math.random()*60-30),40,192);catTy=clamp(av.y+(Math.random()*30-10),134,176);}}
    if(gxStep===2&&gxT>4.5){gxStep=3;gxSayEnd('cat','Erwin Schrödinger erfand die Kiste 1935. Er wollte zeigen, wie seltsam es klingt, die Regeln für winzige Teilchen auf eine Katze zu übertragen.\n\nWas beim Hinschauen genau passiert, ist bis heute umstritten. In der Viele-Welten-Deutung gibt es beide Katzen, nur in verschiedenen Welten.');}},
  draw(t){drawCatLab(t);},
};
GX.cat.next=()=>gxStep===0?['Zur Kiste']:gxStep===1?['Die Kiste öffnen']:gxStep>=3?['Noch mal','Zurück zur Insel']:[];

/* ---------- Zinseszins: 1.000 € at 7 %, simple interest on the left, compound on the right ---------- */
let ciYear=0,ciShow=0,ciSaid=0;
const ciSimple=y=>1000+70*y,ciComp=y=>1000*Math.pow(1.07,y);
const CI_SAY={10:'10 Jahre: links 1.700 €, rechts 1.967 €. Noch kaum ein Unterschied.',
  20:'20 Jahre: 2.400 € gegen 3.870 €. Rechts bekommen jetzt auch die Zinsen der Zinsen Zinsen.',
  30:'30 Jahre: 3.100 € gegen 7.612 €.\n\nFaustregel 72: Bei 7 % verdoppelt sich Geld etwa alle 10 Jahre, denn 72 geteilt durch 7 ist ungefähr 10.'};
function drawCoinStack(x,y,val,gold,t){const h=Math.round(val/15000*96);const c1=gold?'#f2c94c':'#c8ccd4',c2=gold?'#c98a1e':'#9aa0a8',c3=gold?'#fff0a8':'#eef1f5';
  ell(x,y+1,11,2,'rgba(30,58,30,.3)');for(let i=0;i<h;i+=2){R(x-8,y-i-2,16,2,i%4?c1:c2);R(x-8,y-i-2,16,1,c3);}
  if(gold&&h>2&&Math.sin(t*4)>.6)R(x+4,y-h-1,1,1,'#ffffff');}
GX.ci={t:'Zinseszins',in:'econ',
  env(){return {c:'#7dc46c'};},
  start(){gxR='in';ciYear=0;ciShow=0;ciSaid=0;av.x=116;av.y=168;av.back=true;
    gxSay('Du legst 1.000 € an, mit 7 % Zinsen im Jahr.\n\nLinks: einfache Zinsen, jedes Jahr 70 €. Rechts: Zinseszins, auch die Zinsen bekommen Zinsen.\n\nTipp auf die Sanduhr.');},
  blocked(x,y){return !(x>24&&x<208&&y>92&&y<186)||(Math.abs(x-60)<9&&y>136&&y<152)||(x>118&&x<186&&y>136&&y<152);},
  things(){const out=[GX_BOAT];if(ciYear<40)out.push({x:60,y:160,r:14,p:'Die Zeit laufen lassen',k:'E',a:()=>{if(ciShow<ciYear-.5)return;ciYear+=10;try{Sfx.coin(false);}catch(e){}}});return out;},
  update(dt){if(ciShow<ciYear){ciShow=Math.min(ciYear,ciShow+dt*8);if(ciShow>=ciYear&&ciSaid<ciYear){ciSaid=ciYear;
      if(ciYear<40)gxSay(CI_SAY[ciYear]);else gxSayEnd('ci','40 Jahre: 3.800 € gegen fast 15.000 €. Fast die Hälfte davon kam erst in den letzten zehn Jahren.\n\nDas gilt auch fürs Leben: Wissen, Gewohnheiten und Freundschaften wachsen auf sich selbst.');}}},
  draw(t){const yr=Math.floor(ciShow);
    R(0,0,GX_W,GX_H,'#7dc46c');const r=rng(5);for(let i=0;i<90;i++)R(Math.floor(r()*GX_W),Math.floor(r()*GX_H),1,2,'#6bb35c');
    R(24,92,184,94,'#8fd07c');R(24,92,184,1,'#a8dc94');
    // the sign with the year
    R(108,98,2,16,'#8a5a36');R(122,98,2,16,'#8a5a36');R(102,92,28,10,'#fffdf7');R(102,92,28,1,'#2a2430');R(102,101,28,1,'#2a2430');R(102,92,1,10,'#2a2430');R(129,92,1,10,'#2a2430');
    for(let i=0;i<4;i++)R(106+i*6,95,4,4,i<yr/10?'#f2c94c':'#e2d39a');
    // hourglass
    const flip=(ciShow<ciYear)?Math.sin(t*10)*1:0;R(52,136,16,2,'#8a5a36');R(52,150,16,2,'#8a5a36');R(53,138,1,12,'#8a5a36');R(66,138,1,12,'#8a5a36');
    R(55,138,10,2,'#fff6d8');R(56,140,8,2,'#fff6d8');R(58,142,4,2,'#fff6d8');R(56,146,8,2,'#fff6d8');R(55,148,10,2,'#fff6d8');
    R(56,140,8,1,'#e8b830');R(58,142,4,1,'#e8b830');R(59+Math.round(flip),144,2,2,'#e8b830');R(56,148,8,2,'#e8b830');
    gxPeople(t,[{y:150,d:()=>{drawCoinStack(136,150,ciSimple(ciShow),false,t);drawCoinStack(170,150,ciComp(ciShow),true,t);
      R(132,154,8,3,'#9aa0a8');R(166,154,8,3,'#c98a1e');}},{y:174,d:()=>drawBoat(40,180,'#f2c94c',t,'leaf')}]);}
};
GX.ci.next=()=>ciShow<ciYear?[]:ciYear<40?['Die Zeit laufen lassen']:ciSaid>=40?['Zurück zur Insel']:[];

/* ---------- Schwarzer Schwan: a thousand white swans prove nothing ---------- */
let swN=0,swBlack=0,swStep=0;
function drawSwan(x,y,black,t,dir){x=Math.round(x);y=Math.round(y+Math.sin(t*2+x)*.5);const b=black?'#1d1a22':'#ffffff',s=black?'#3a3440':'#d8dde6',f=dir||1;
  const r=(a,c,w,h,col)=>R(f>0?x+a:x-a-w+1,y+c,w,h,col);
  r(-5,-3,9,3,b);r(-6,-2,1,1,b);r(-3,-4,5,1,s);r(2,-8,2,5,b);r(2,-9,4,2,b);r(5,-8,2,1,black?'#e8443a':'#f2a03a');r(3,-9,1,1,black?'#e8443a':'#2a2430');
  R(x-6,y,13,1,'rgba(255,255,255,.35)');}
GX.swan={t:'Schwarzer Schwan',in:'econ',
  env(){return {c:'#7dc46c'};},
  start(){gxR='in';swN=0;swBlack=0;swStep=0;gxSaid=0;av.x=116;av.y=170;av.back=true;
    gxSay('Du hast in deinem Leben viele Schwäne gesehen. Alle waren weiß.\n\nAlso sind alle Schwäne weiß, oder? Zähl nach: Tipp auf das Schild am See.');},
  blocked(x,y){const dx=(x-116)/62,dy=(y-118)/26;return !(x>24&&x<208&&y>86&&y<186)||dx*dx+dy*dy<1||(Math.abs(x-184)<6&&y>146&&y<156);},
  things(){const out=[GX_BOAT];if(swStep===0)out.push({x:184,y:162,r:14,p:'Schwäne zählen',k:'E',a:()=>{swN++;try{Sfx.click();}catch(e){}
      if(swN<3)gxSay(swN===1?'1.000 weiße Schwäne. Je mehr du siehst, desto sicherer wirst du.':'2.000 weiße Schwäne. Die Regel scheint bombenfest.');
      else{swStep=1;gxT=0;swBlack=.01;shake(1.5,.5);try{Sfx.splash(false,.3);}catch(e){}gxSay('3.000 … Moment. Da hinten schwimmt ein schwarzer Schwan.\n\nEin einziger reicht, und die Regel ist widerlegt. So ging es Europäern 1697 in Australien.');}}});
    return out;},
  update(dt){if(swBlack>0&&swBlack<1)swBlack=Math.min(1,swBlack+dt*.25);
    if(swStep===1&&gxT>3){swStep=2;gxT=0;gxSay('Nassim Taleb nennt das einen Schwarzen Schwan: selten, von niemandem erwartet, mit riesiger Wirkung. Hinterher hält man es für vorhersehbar.\n\nBeispiele: das Internet, die Finanzkrise 2008, Corona.');}
    if(swStep===2&&gxT>3){swStep=3;gxSayEnd('swan','Im Leben heißt das: Plane nicht nur für den Normalfall. Halte Reserven, und lass Raum für unerwartete Chancen.');}},
  draw(t){R(0,0,GX_W,GX_H,'#7dc46c');const r=rng(9);for(let i=0;i<90;i++)R(Math.floor(r()*GX_W),Math.floor(r()*GX_H),1,2,'#6bb35c');
    ell(116,118,66,30,'#5aa84a');ell(116,118,62,26,'#4f9fd8');ell(116,116,56,20,'#6fb5e6');
    for(let i=0;i<8;i++){const x=70+((i*23+Math.floor(t*6))%92),y=106+(i*7)%22;if(Math.sin(t*1.5+i)>.3)R(x,y,3,1,'#9fd0f0');}
    // reeds
    [[56,104],[60,128],[172,102],[178,126]].forEach(([x,y])=>{R(x,y-8,1,8,'#3f8f3a');R(x+2,y-6,1,6,'#3f8f3a');R(x,y-10,1,2,'#8a5a36');});
    const list=[];
    const n=Math.min(7,3+swN*2);for(let i=0;i<n;i++){const ph=t*.15+i*.9,x=116+Math.cos(ph)*(38-i%3*8),y=118+Math.sin(ph)*(12-i%3*3);list.push({y,d:()=>drawSwan(x,y,false,t,Math.sin(ph)>0?-1:1)});}
    if(swBlack>0){const k=swBlack,x=190-k*84,y=112;g.globalAlpha=Math.min(1,k*3);drawSwan(x,y,true,t,-1);g.globalAlpha=1;}
    // the counting sign
    list.push({y:156,d:()=>{R(183,146,2,10,'#8a5a36');R(176,138,16,9,'#fffdf7');R(176,138,16,1,'#2a2430');R(176,146,16,1,'#2a2430');R(176,138,1,9,'#2a2430');R(191,138,1,9,'#2a2430');
      for(let i=0;i<3;i++)R(179+i*4,141,3,3,i<swN?'#ffffff':'#e2e6ee');if(swN>=3)R(179+8,141,3,3,'#1d1a22');}});
    list.push({y:174,d:()=>drawBoat(40,180,'#f2c94c',t,'leaf')});
    gxPeople(t,list);}
};
GX.swan.next=()=>swStep===0?['Schwäne zählen']:swStep>=3?['Zurück zur Insel']:[];
