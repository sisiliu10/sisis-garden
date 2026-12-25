/*69a596c9a0*/
const SKY_OUT={sky:[120,190,255,200,230,255,90],gy:70,gc:'#7dc46c'};
function drawSkyGrass(t){for(let y=0;y<90;y++){const k=y/90;g.fillStyle='rgb('+Math.round(120+80*k)+','+Math.round(190+40*k)+',255)';g.fillRect(0,y,GX_W,1);}
R(0,70,GX_W,130,'#7dc46c');const r=rng(12);for(let i=0;i<80;i++){const x=Math.floor(r()*GX_W),y=80+Math.floor(r()*110);R(x,y,1,2,'#82b05a');}
R(-gxOX,178,gxOX+70,H,'#4b9bd6');for(let i=0;i<6;i++)R(6+i*11,184+(i%2)*6,5,1,'#7fb2e8');}
const GX_BOAT={x:40,y:172,r:16,p:'Back to the island',k:'E',a:()=>gxBack()};
function drawPlace2(k,x,y,t){
if(k==='ci'){ell(x,y+1,12,3,'rgba(30,58,30,.3)');R(x-6,y-7,12,7,'#d9483b');R(x-7,y-8,14,2,'#cf7652');R(x-1,y-16,2,9,'#8a5a36');
disc(x,y-21,9,'#3c8a3a');disc(x-5,y-18,5,'#4f9e43');disc(x+5,y-19,5,'#4f9e43');
[[-5,-24],[3,-26],[6,-19],[-2,-18],[-7,-17]].forEach(([a,b],i)=>{R(x+a,y+b,3,3,'#ffd23f');R(x+a,y+b,3,1,'#f2d16b');if((Math.floor(t*2)+i)%5===0)R(x+a+2,y+b,1,1,'#ffffff');});return true;}
if(k==='swan'){ell(x,y-4,15,6,'#4b9bd6');ell(x,y-5,12,4,'#7fb2e8');drawSwan(x-5,y-4,false,t,1);drawSwan(x+6,y-6,true,t,-1);
R(x-15,y-12,1,8,'#3c8a3a');R(x-13,y-10,1,6,'#3c8a3a');R(x+14,y-11,1,7,'#3c8a3a');return true;}
if(k==='cat'){ell(x,y+1,13,3,'rgba(30,58,30,.3)');R(x-12,y-18,24,18,'#a06c48');R(x-12,y-18,24,1,'#cf9670');for(let i=0;i<3;i++)R(x-12,y-13+i*5,24,1,'#6e4632');
R(x-12,y-18,1,18,'#6e4632');R(x+11,y-18,1,18,'#6e4632');R(x-2,y-12,4,1,'#fffdf7');R(x+1,y-11,1,2,'#fffdf7');R(x-1,y-9,2,1,'#fffdf7');R(x-1,y-7,2,1,'#fffdf7');

if(Math.sin(t*1.3)>-.2){R(x-6,y-21,2,3,'#f2a03a');R(x-1,y-21,2,3,'#f2a03a');R(x-6,y-21,1,1,'#cf7652');R(x,y-21,1,1,'#cf7652');}return true;}
if(k==='room'){ell(x,y+1,13,3,'rgba(30,58,30,.3)');R(x-11,y-16,22,16,'#caa476');R(x-11,y-16,22,1,'#dab78c');R(x-14,y-20,28,4,'#6e4632');R(x-12,y-22,24,2,'#c96f6f');
R(x-3,y-9,6,9,'#5a3420');R(x-9,y-11,5,1,'#1d1a22');R(x+6,y-13,3,5,'#d9483b');R(x+7,y-14,1,1,'#ffd23f');return true;}
if(k==='tank'){ell(x,y+1,9,3,'rgba(30,58,30,.3)');R(x-7,y-4,14,4,'#9f9ca2');R(x-6,y-20,12,16,'#a8e0da');R(x-6,y-20,12,1,'#eef3f2');R(x-6,y-20,1,16,'#eef3f2');
ell(x,y-12,3,3,'#f4a7b9');R(x-1,y-13,2,1,'#b97a8c');const b=Math.floor(t*3)%3;R(x+2,y-17+b,1,1,'#ffffff');R(x+6,y-8,6,1,'#2a2430');R(x+11,y-8,1,7,'#2a2430');return true;}
if(k==='veil'){ell(x,y+1,12,3,'rgba(30,58,30,.3)');R(x-11,y-20,2,20,'#c9a6e8');R(x+9,y-20,2,20,'#c9a6e8');R(x-11,y-21,22,2,'#c9a6e8');
const w=Math.sin(t*2);for(let i=0;i<18;i++)R(x-9+i,y-19,1,16+Math.round(Math.sin(i*.8+t*2)*1.5),'rgba(233,228,245,.85)');R(x-2,y-12+Math.round(w),4,1,'#c9a6e8');return true;}
if(k==='ship'){ell(x,y+1,14,3,'rgba(30,58,30,.3)');for(let i=0;i<8;i++)R(x-12+i*3,y-6+(i===0||i===7?1:0),3,6-(i===0||i===7?1:0),i%3?'#dfa868':'#6e4632');R(x-12,y-6,24,1,'#5a3420');R(x,y-18,1,12,'#4a3830');R(x+1,y-17,7,6,'#fffdf7');return true;}
if(k==='beetle'){ell(x,y+1,13,3,'rgba(30,58,30,.3)');R(x-11,y-7,22,3,'#8a5a36');R(x-10,y-4,2,4,'#6e4632');R(x+8,y-4,2,4,'#6e4632');
[[-9,0],[-3,1],[3,0]].forEach(([dx,c])=>{R(x+dx,y-12,6,5,c?'#caa476':'#caa476');R(x+dx,y-12,6,1,'#dab78c');});R(x-1,y-15,2,1,'#3c8a3a');return true;}
return false;
}


const RM_Q=[['你好吗？','我很好，谢谢！'],['你喜欢下雨吗？','喜欢，雨天很安静。'],['你懂中文吗？','当然懂！']];
const RM_OUT=['Someone outside calls: “She speaks fluent Chinese!”','Outside: “And so poetic!”','Outside: “Of course she understands Chinese.”'];
let rmStep=0,rmQ=0;
Object.assign(GX,{
room:{t:'The Chinese Room',in:'phil',
env(){return {c:'#6e4632'};},
start(){gxR='in';rmStep=0;rmQ=0;gxSaid=0;av.x=116;av.y=164;av.back=true;gxSay('You sit in a room and don’t know a word of Chinese.\n\nNotes come in through the slot on the left. For every question there is a rule in the big book.');},
blocked(x,y){return !(x>32&&x<200&&y>78&&y<180)||(x>86&&x<146&&y>78&&y<90);},
things(){const out=[{x:116,y:178,r:9,p:'Back to the island',k:'↓',a:()=>gxBack()}];
if(rmQ<3){if(rmStep===0)out.push({x:40,y:116,r:14,p:'Take the note',k:'E',a:()=>{rmStep=1;try{Sfx.click();}catch(e){}gxSay('The note says: '+RM_Q[rmQ][0]+' To you, it’s just strokes.');}});
if(rmStep===1)out.push({x:116,y:94,r:14,p:'Look it up in the rule book',k:'E',a:()=>{rmStep=2;try{Sfx.click();}catch(e){}gxSay('Rule '+(412+rmQ*73)+': If '+RM_Q[rmQ][0]+' comes in, write '+RM_Q[rmQ][1]+' You copy the characters.');}});
if(rmStep===2)out.push({x:40,y:116,r:14,p:'Push the answer out',k:'E',a:()=>{gxSay(RM_OUT[rmQ]);rmQ++;rmStep=0;gxT=0;try{Sfx.coin(false);}catch(e){}}});}
return out;},
update(){if(av.y>178)gxBack();
if(rmQ>=3&&gxT>4&&!gxSaid){gxSaid=1;gxSayEnd('room','You answered everything correctly and understood nothing.\n\nJohn Searle, 1980: a computer only follows rules too. Does it understand anything?\n\nMany push back: the whole system of person, book and room understands.');}},
draw(t){
R(0,0,GX_W,GX_H,'#6e4632');R(32,24,168,56,'#d9c4a3');R(32,78,168,2,'#d9c4a3');R(32,80,168,100,'#bc966c');for(let y=86;y<180;y+=7)R(32,y,168,1,'#a06c48');
for(let s=0;s<2;s++){const x=s?150:40;R(x,30,42,40,'#6e4632');for(let r=0;r<3;r++){R(x+2,33+r*12,38,10,'#5a3420');for(let b=0;b<8;b++)R(x+3+b*5,34+r*12,4,9,['#6e4632','#221a42','#f2a03a','#1f5a2e'][(b+r+s)%4]);}}
R(86,78,60,12,'#6e4632');R(86,78,60,2,'#8a5a36');R(100,70,32,9,'#fffdf7');R(115,70,2,9,'#d9c4a3');for(let i=0;i<4;i++){R(102,72+i*2,11,1,'#9f9ca2');R(119,72+i*2,11,1,'#9f9ca2');}
R(138,66,2,12,'#2a2430');R(134,64,10,3,'#ffd23f');
R(26,104,6,16,'#1d1a22');if(rmQ<3&&rmStep===0){const b=Math.floor(t*3)%2;R(30+b,108,8,7,'#fffdf7');R(32+b,110,3,1,'#2a2430');R(32+b,112,4,1,'#2a2430');}
if(rmQ<3&&rmStep===2){R(30,108,3,7,'#fffdf7');}
const list=[];if(rmStep>=1&&rmQ<3)list.push({y:av.y+.1,d:()=>{R(Math.round(av.x)+5,Math.round(av.y)-14,5,6,'#fffdf7');R(Math.round(av.x)+6,Math.round(av.y)-12,3,1,'#2a2430');}});
gxPeople(t,list);
g.globalCompositeOperation='lighter';g.globalAlpha=.18;disc(139,72,26,'#5a3420');g.globalCompositeOperation='source-over';g.globalAlpha=1;}
},


tank:{t:'Brain in a Vat',in:'phil',
env(){return gxR==='in'?SKY_OUT:{c:'#1d1a22'};},
start(){gxR='in';gxStep=0;gxHideMe=false;tankSeen=false;av.x=116;av.y=150;av.back=true;gxSay('A perfectly normal meadow. The sun is shining, the grass is moving. All real. Or is it? Stay still for a moment and look closely.');},
blocked(x,y){if(gxR==='out')return true;return x<8||x>GX_W-8||y<76||y>194||(x<70&&y>176)||(Math.abs(x-60)<5&&y>92&&y<100);},
things(){if(gxR==='out')return [{x:av.x,y:av.y,r:999,p:'Back into the world',k:'E',a:()=>tankIn()}];
const out=[{x:60,y:104,r:12,p:'Touch the tree',k:'E',a:()=>gxSay('The bark feels rough. But feeling, too, is just a signal that reaches your brain.')},GX_BOAT];
if(gxStep>=3)out.push({x:212,y:132,r:14,p:'Look behind the world',k:'E',a:()=>tankOut()});return out;},
update(){if(gxR!=='in')return;
if(gxStep===0&&gxT>6){gxStep=1;gxSay('Did you see that? The tree flickered for a moment.');}
if(gxStep===1&&gxT>13){gxStep=2;gxSay('Up there a piece of sky is missing. Like a glitch.');}
if(gxStep===2&&gxT>20){gxStep=3;gxSay('At the right edge, a crack in the world has opened.');}},
draw(t){gxR==='in'?drawTankIn(t):drawTankOut(t);},
},
});
function tankOut(){tankSeen=true;gxR='out';gxT=0;gxHideMe=true;av.target=null;try{Sfx.door(.4);}catch(e){}gxSay('That is you: a brain in a vat. Everything you saw and felt came through these cables.');gxSaid=0;}
function tankIn(){gxR='in';gxT=21;gxStep=3;gxHideMe=false;av.x=196;av.y=132;try{Sfx.door(.4);}catch(e){}gxSay('Back on the meadow. It feels real. How would you know?');}
function drawTankIn(t){
drawSkyGrass(t);disc(186,26,8,'#f2d16b');
for(let i=0;i<3;i++){const x=((t*4+i*80)%(GX_W+40))-20;R(Math.round(x),18+i*9,18,4,'#ffffff');R(Math.round(x)+4,15+i*9,9,3,'#ffffff');}
const r=rng(6);for(let i=0;i<14;i++){const x=Math.floor(r()*GX_W),y=90+Math.floor(r()*80);if(x<70&&y>170)continue;R(x,y,2,2,['#e8506c','#ffd23f','#ffffff'][i%3]);}
const list=[];
const flick=gxStep>=1&&Math.floor(t*7)%9===0;
if(!flick)list.push({y:98,d:()=>{bmp('tree',60,92,5,'#3c8a3a');R(58,72,5,24,'#6e4632');}});
list.push({y:174,d:()=>drawBoat(40,180,'#c9a6e8',t,'leaf')});
gxPeople(t,list);
if(gxStep>=1&&Math.sin(t*2.3)>.93){const y0=96+Math.floor((t*40)%80);g.drawImage(g.canvas,gxOX*HD,(gxOY+y0)*HD,GX_W*HD,5*HD,5,y0,GX_W,5);}
if(gxStep>=2){for(let y=0;y<4;y++)for(let x=0;x<4;x++)R(140+x*4,10+y*4,4,4,(x+y)%2?'#ff5fa8':'#1d1a22');}
if(gxStep>=3){const gl=.6+.4*Math.sin(t*5);for(let y=108;y<156;y+=2){const x=212+Math.round(Math.sin(y*.7)*2);R(x,y,3,2,'#1d1a22');g.globalAlpha=gl;R(x-1,y,1,2,'#a8e0da');R(x+3,y,1,2,'#a8e0da');g.globalAlpha=1;}}
}
function drawTankOut(t){
R(0,0,GX_W,GX_H,'#1d1a22');R(0,150,GX_W,50,'#1d1a22');for(let x=0;x<GX_W;x+=16)R(x,150,1,50,'#2a2430');

R(96,140,40,12,'#2d2d35');R(94,138,44,3,'#9f9ca2');R(100,64,32,76,'#1f5a2e');R(100,64,32,76,'rgba(124,240,200,.25)');R(100,64,2,76,'#a8e0da');R(96,60,40,5,'#9f9ca2');
const bob=Math.round(Math.sin(t*1.5)*2);ell(116,98+bob,11,9,'#f4a7b9');ell(116,98+bob,8,6,'#eba3bb');R(115,90+bob,2,16,'#b97a8c');for(let i=0;i<5;i++)R(108+i*4,94+bob+(i%2)*3,3,1,'#b97a8c');
for(let i=0;i<6;i++){const y=136-((t*14+i*13)%70);R(104+(i*7)%24,Math.round(y),1,1,'#eef3f2');}

[[40,'#7fb2e8'],[192,'#7dc46c']].forEach(([x],i)=>{const dir=i?1:-1;for(let k=0;k<28;k++)R(116+dir*(16+k*((Math.abs(x-116)-30)/28)),70+Math.round(Math.sin(k*.4)*3)-k*0.4,1,1,'#2a2430');
R(x-22,40,44,30,'#2a2430');R(x-20,42,40,26,'#9fc4ef');R(x-20,56,40,12,'#7dc46c');bmp('tree',x-10,62,1,'#3c8a3a');R(x+6,57,2,4,'#2a2430');R(x+6,55,2,2,'#f7d3b5');
if(Math.floor(t*4+i)%7===0)R(x-20,42+Math.floor((t*30)%26),40,1,'#ffffff');});
g.globalCompositeOperation='lighter';g.globalAlpha=.25;disc(116,100,30,'#1f5a2e');g.globalCompositeOperation='source-over';g.globalAlpha=1;
if(gxT>7&&!gxSaid){gxSaid=1;gxSayEnd('tank','Descartes asked: what if a demon is faking all of it for me? The only certainty left is that I doubt, so I think.\n\nHilary Putnam turned this into the brain in a vat.');}
}


const VL_RULES=[['Bread','Those with a lot share','Everyone keeps what they have'],['School','School for everyone','Only for those who can pay'],['Houses','All the same size','Those who do more get more']];
const VL_ROLES=[['a princess',2],['a merchant',1],['a farmer',0],['an orphan',0],['a sick blacksmith',0]];
const VL_PED=[[64,104],[116,94],[168,104]];
let vlR=[0,0,0],vlRole=null;
GX.veil={t:'Veil of Ignorance',in:'phil',
env(){return gxR==='in'?{c:'#cfd6da'}:SKY_OUT;},
start(){gxR='in';gxSaid=0;vlRole=null;vlSeen=[0,0,0];av.x=116;av.y=168;av.back=true;gxSay('You are not born yet.\n\nSet the rules for your village.\nThen a draw decides who you will be there.');},
blocked(x,y){if(gxR==='in')return !(x>16&&x<216&&y>76&&y<186)||VL_PED.some(([px,py])=>Math.abs(x-px)<7&&y>py-6&&y<py+2)||(Math.abs(x-116)<8&&y>126&&y<134);
return x<8||x>GX_W-8||y<84||y>194||(x<70&&y>176);},
things(){if(gxR==='in')return VL_PED.map(([x,y],i)=>({x,y:y+9,r:12,p:VL_RULES[i][0]+': '+VL_RULES[i][1+vlR[i]]+'. Switch',k:'E',a:()=>{try{Sfx.click();}catch(e){}if(!vlSeen[i]){vlSeen[i]=1;gxSay(VL_RULES[i][0]+': '+VL_RULES[i][1+vlR[i]]+'. Tap the sign again to change the rule. Otherwise just carry on.');return;}vlR[i]=1-vlR[i];gxSay(VL_RULES[i][0]+' now: '+VL_RULES[i][1+vlR[i]]+'.');}}))
.concat([{x:116,y:142,r:12,p:'Draw your role',k:'E',a:()=>vlDraw()}]);
return [{x:116,y:168,r:12,p:'Again from the start',k:'E',a:()=>GX.veil.start()},GX_BOAT];},
update(){if(gxR!=='out'||!vlRole)return;
if(gxT>3&&gxSaid===0){gxSaid=1;gxSay(vlOutcome());}
if(gxT>12&&gxSaid===1){gxSaid=2;gxSayEnd('veil','John Rawls: fair rules are the ones you would choose without knowing who you will be.\n\nTake that seriously and you usually protect the weakest.');}},
draw(t){gxR==='in'?drawVeilIn(t):drawVeilOut(t);},
};
function vlDraw(){vlRole=VL_ROLES[Math.floor(Math.random()*VL_ROLES.length)];gxR='out';gxT=0;gxSaid=0;try{Sfx.door(.5);}catch(e){}
const w=vlRole[1];av.x=w===2?150:w===1?96:44;av.y=w===2?136:w===1?140:150;av.back=false;av.target=null;gxSay('You are born. You are '+vlRole[0]+'.');}
function vlOutcome(){const w=vlRole[1],s=[];
s.push(vlR[0]===0?(w===0?'You get bread from those who have a lot.':'You share some of your bread.'):(w===0?'You are often hungry.':'You keep everything for yourself.'));
s.push(vlR[1]===0?'You can learn to read and write.':(w===0?'You can’t afford school.':'You go to a good school.'));
s.push(vlR[2]===0?'Your house is as big as everyone else’s.':(w===2?'You live in the biggest house.':w===1?'Your house is decent.':'You live in a small hut.'));return s.join('\n');}
function drawVeilIn(t){
R(0,0,GX_W,GX_H,'#cfd6da');for(let i=0;i<7;i++){const x=((t*5+i*47)%(GX_W+60))-30;ell(Math.round(x),40+i*22,30,6,'rgba(255,255,255,.6)');}
for(let i=-gxOX-2;i<W-gxOX;i+=2)R(i,-gxOY,2,gxOY+60+Math.round(Math.sin(i*.12+t*1.5)*4),'rgba(201,184,232,.55)');R(-gxOX,-gxOY,W,gxOY+21,'rgba(185,162,216,.35)');
const list=VL_PED.map(([x,y],i)=>({y,d:()=>{ell(x,y+1,8,2,'rgba(80,60,120,.2)');R(x-2,y-8,4,9,'#c9a6e8');R(x-8,y-20,16,12,'#c9a6e8');R(x-7,y-19,14,10,'#fffdf7');R(x-5,y-17,10,6,vlR[i]?'#f2a03a':'#4f9e43');}}));
list.push({y:132,d:()=>{ell(116,134,9,3,'rgba(80,60,120,.2)');R(110,120,12,12,'#c9a6e8');R(108,118,16,3,'#c9a6e8');R(114,123,4,4,'#ffd23f');}});
gxPeople(t,list);
}
function drawVeilOut(t){
drawSkyGrass(t);const eq=vlR[2]===0,school=vlR[1]===0,share=vlR[0]===0;
const house=(x,y,w,h,c)=>{R(x,y-h,w,h,'#f7d3b5');R(x-2,y-h-4,w+4,5,c);R(x+Math.floor(w/2)-2,y-7,4,7,'#6e4632');};
const list=[];
const hs=eq?[[30,124,16,14],[66,124,16,14],[150,124,16,14],[186,124,16,14]]:[[24,130,10,9],[48,130,10,9],[84,126,18,15],[140,124,40,26]];
hs.forEach(([x,y,w,h],i)=>list.push({y,d:()=>house(x,y,w,h,['#cf7652','#6fa6e3','#8a5a36','#3c8a3a'][i])}));
list.push({y:100,d:()=>{R(96,72,40,28,school?'#f6ead2':'#b5aa93');R(94,68,44,5,'#6e4632');R(112,88,8,12,'#5a3420');R(114,62,4,6,'#ffd23f');if(!school){R(104,86,24,6,'#fffdf7');R(106,88,20,1,'#d9483b');}}});
list.push({y:160,d:()=>{R(150,154,22,4,'#8a5a36');R(151,158,2,4,'#6e4632');R(169,158,2,4,'#6e4632');const n=share?5:1;for(let i=0;i<n;i++)R(152+i*4,151,3,3,'#dfa868');}});
list.push({y:174,d:()=>drawBoat(40,180,'#c9a6e8',t,'raft')});
gxPeople(t,list);
if(vlRole&&vlRole[1]===0&&!share){R(Math.round(av.x)+6,Math.round(av.y)-4,5,3,'#8a5a36');}
}


const BT_IN=['a green beetle','a ladybird','a shiny stone','nothing at all','a small flower'];
const BT_NPC=[{n:'Mia',x:64,y:116,l:{skin:'#f7d3b5',hair:'bob',hairColor:'#cf7652',top:'#f4a7b9',bottom:'skirt',bottomColor:'#7a90c2',acc:'none'},say:['“My beetle is beautiful.”','“No, you can’t look inside. Only I can see my beetle.”']},
{n:'Ben',x:168,y:116,l:{skin:'#cf9670',hair:'short',hairColor:'#1d1a22',top:'#9fc4ef',bottom:'pants',bottomColor:'#2d2d35',acc:'none'},say:['“Mine too. A perfectly normal beetle.”','“How would I know what yours looks like?”']},
{n:'Kim',x:116,y:96,l:{skin:'#eab892',hair:'bun',hairColor:'#1d1a22',top:'#b8e0a8',bottom:'pants',bottomColor:'#c96f6f',acc:'none'},say:['“I don’t know if my beetle looks like yours. But we all call it a beetle.”','“As long as we’re talking about the same thing. Right?”']}];
let btOpen=0,btTalk=[0,0,0],btLooked=false;
function btMine(){return hashStr(String(myId||me().name||'ich'))%BT_IN.length;}
GX.beetle={t:'The Beetle in a Box',in:'phil',
env(){return SKY_OUT;},
start(){gxR='in';gxSaid=0;btOpen=0;btTalk=[0,0,0];btLooked=false;av.x=116;av.y=156;av.back=true;
gxSay('Everyone here has a box. Inside is something everyone calls a “beetle”.\n\nOnly the owner can look into each box.');},
blocked(x,y){return x<8||x>GX_W-8||y<84||y>194||(x<70&&y>176)||BT_NPC.some(n=>Math.abs(x-n.x)<5&&Math.abs(y-n.y)<3);},
things(){const out=BT_NPC.map((n,i)=>({x:n.x,y:n.y+8,r:14,p:'Talk to '+n.n,k:'E',a:()=>{gxSay(n.n+': '+n.say[Math.min(1,btTalk[i])]);btTalk[i]++;}}));
out.push(GX_BOAT);
if(!out.some(o=>Math.hypot(av.x-o.x,av.y-o.y)<o.r))out.push({x:av.x,y:av.y,r:3,p:'Look in your box',k:'E',a:()=>{btOpen=4;btLooked=true;gxSay('In your box there is '+BT_IN[btMine()]+'. That is your “beetle”. Nobody else can see it.');}});
return out;},
update(dt){if(btOpen>0)btOpen-=dt;
if(!gxSaid&&btLooked&&btTalk.filter(x=>x>0).length>=2&&btOpen<=0){gxSaid=1;gxSayEnd('beetle','Everyone says “beetle”, but nobody can look into the other boxes. Some may hold nothing at all.\n\nWittgenstein: a word gets its meaning from how we use it together.\n\nThe same goes for “pain” or “red”.');}},
draw(t){drawBeetle(t);},
};
function btBox(x,y,open,k){x=Math.round(x);y=Math.round(y);R(x-6,y-1,12,8,'#5a3420');R(x-5,y,10,6,'#caa476');R(x-5,y,10,1,'#dab78c');R(x-5,y+5,10,1,'#bc966c');
if(!open){R(x-6,y-2,12,2,'#dab78c');return;}
R(x-6,y-6,12,2,'#dab78c');R(x-4,y+1,8,4,'#5a3420');
if(k===0){R(x-1,y+1,3,2,'#3c8a3a');R(x,y+1,1,1,'#8fd17c');}else if(k===1){R(x-1,y+1,3,2,'#d9483b');R(x,y+2,1,1,'#2a2430');}
else if(k===2){R(x-1,y+1,3,2,'#9f9ca2');R(x-1,y+1,1,1,'#ffffff');}else if(k===4){R(x,y+1,1,1,'#ffd23f');R(x-1,y+2,3,1,'#e8506c');}}
function drawBeetle(t){
drawSkyGrass(t);ell(116,132,44,14,'#8fd17c');R(98,124,36,8,'#8a5a36');R(98,124,36,2,'#cf9670');R(100,132,2,6,'#6e4632');R(130,132,2,6,'#6e4632');
const list=BT_NPC.map(n=>({y:n.y,d:()=>{drawAvatar(g,n.x,n.y,n.l,{t,blink:((t+n.x)%4)<.12});btBox(n.x,n.y-13,false);}}));
list.push({y:174,d:()=>drawBoat(40,180,'#c9a6e8',t,'paper')});
list.push({y:av.y+.1,d:()=>btBox(av.x,btOpen>0?av.y-38:av.y-14,btOpen>0,btMine())});
gxPeople(t,list);
gxPeers().forEach(p=>btBox(p.x,p.y-13,false));
}


let shN=0,shBuilt=0;
GX.ship={t:'The Ship of Theseus',in:'phil',
env(){return {c:'#4b9bd6',water:1};},
start(){gxR='in';shN=0;shBuilt=0;gxSaid=0;gxStep=0;av.x=116;av.y=178;av.back=true;gxSay('This is the Ship of Theseus. Its planks are old and rotten.\n\nSwap them for new ones, one by one.');},
blocked(x,y){return !(x>20&&x<212&&y>122&&y<192);},
things(){const out=[{x:116,y:188,r:9,p:'Back to the island',k:'↓',a:()=>gxBack()}];
if(shN<10)out.push({x:80,y:130,r:16,p:'Swap a plank ('+shN+'/10)',k:'E',a:()=>shSwap()});return out;},
update(dt){if(av.y>190)gxBack();
if(shN>=10&&gxStep===1&&gxT>3){gxStep=2;gxT=0;gxSay('A shipbuilder collects the old planks and puts the ship back together from them.');}
if(gxStep===2){shBuilt=Math.min(1,gxT/5);if(shBuilt>=1){gxStep=3;gxT=0;gxSay('Now there are two ships in the harbour. Which one is the Ship of Theseus?\nThe one with the new planks or the one made of the old?');}}
if(gxStep===3&&gxT>9){gxStep=4;gxSayEnd('ship','Plutarch told the story, Thomas Hobbes added the second ship.\n\nThe question is about you too: your cells keep renewing themselves. What makes you you?');}},
draw(t){drawShip(t);},
};
function shSwap(){if(shN>=10)return;shN++;try{Sfx.click();}catch(e){}for(let i=0;i<4;i++)spawn({kind:'spark',x:53+shN*6,y:100,vy:-8,life:.4});
if(shN===1)gxSay('One new plank. Of course it is still the same ship.');else if(shN===5)gxSay('Half of it is new. Still the same ship?');else if(shN===9)gxSay('Only one old plank left.');
else if(shN===10){gxStep=1;gxT=0;gxSay('Not a single old plank left. Is this still the Ship of Theseus?');}}
function drawHull(cx,y,cols,t){const bob=Math.round(Math.sin(t*1.6+cx)*.8);y+=bob;
ell(cx,y+8,36,4,'rgba(20,60,100,.35)');
for(let i=0;i<10;i++){const x=cx-30+i*6,d=i===0||i===9?2:i===1||i===8?1:0;R(x,y-10+d,6,16-d*2,cols[i]);R(x,y-10+d,1,16-d*2,'rgba(0,0,0,.18)');}
R(cx-30,y-11,60,2,'#5a3420');R(cx-1,y-44,2,34,'#4a3830');R(cx+1,y-42,20,22,'#fffdf7');R(cx+1,y-42,20,2,'#f6ead2');R(cx-24,y-40,22,18,'#f6ead2');}
function drawShip(t){

R(14,116,204,80,'#bc966c');for(let y=120;y<196;y+=5)R(14,y,204,1,'#a06c48');R(14,116,204,2,'#c69f72');
[[16,192],[214,192],[16,118],[214,118],[110,192],[122,192]].forEach(([x,y])=>R(x-2,y-2,4,6,'#6b4430'));
const OLD='#6e4632',NEW='#dfa868';
const a=[];for(let i=0;i<10;i++)a.push(i<shN?NEW:OLD);drawHull(80,100,a,t);
if(shBuilt>0){const b=[];for(let i=0;i<10;i++)b.push(i<Math.round(shBuilt*10)?OLD:'rgba(0,0,0,0)');g.globalAlpha=Math.min(1,.3+shBuilt);drawHull(170,100,b,t);g.globalAlpha=1;}
const list=[];
list.push({y:150,d:()=>{for(let i=0;i<10-shN;i++)R(26,150-i*2,22,2,i%2?'#dfa868':NEW);}});
const oldLeft=shN-Math.round(shBuilt*10);list.push({y:160,d:()=>{for(let i=0;i<oldLeft;i++)R(184,160-i*2,22,2,i%2?'#6e4632':OLD);}});
if(gxStep>=2)list.push({y:146,d:()=>drawAvatar(g,170,146,{skin:'#a06c48',hair:'short',hairColor:'#9f9ca2',top:'#6fa6e3',bottom:'pants',bottomColor:'#4a3830',acc:'cap'},{t,frame:gxStep===2?[1,0,2,0][Math.floor(t*6)%4]:0,blink:((t)%4)<.12})});
gxPeople(t,list);
parts.forEach(q=>{if(q.kind==='spark'){q.age=(q.age||0);const x=Math.round(q.x),y=Math.round(q.y);g.globalAlpha=Math.max(0,1-q.age/q.life);R(x,y-1,1,3,'#b8e0a8');R(x-1,y,3,1,'#b8e0a8');g.globalAlpha=1;}});
}


let tankSeen=false,vlSeen=[0,0,0];
GX.cave.next=()=>{if(gxR==='in'){if(gxStep===0)return ['Turn around'];if(gxStep===1||gxStep>=5)return ['Follow the light'];if(gxStep===4)return gxSaid>=1?[]:['Talk to the others'];return [];}
if(gxStep===3.5)return ['Back into the cave'];if(gxStep>=6)return ['Back to the island'];return [];};
GX.mary.next=()=>gxR==='in'?(gxFact<2?['Read a book']:['Open the door']):(gxAsked===2?['Back to the island']:[]);
GX.room.next=()=>rmQ<3?[['Take the note','Look it up','Push the answer out'][rmStep]]:(gxSaid?['Back to the island']:[]);
GX.tank.next=()=>gxR==='out'?(gxSaid?['Back into the world']:[]):(gxStep<3?[]:tankSeen?['Back to the island']:['Look behind']);
GX.veil.next=()=>{if(gxR==='in'){const i=vlSeen.findIndex(v=>!v);return i>=0?[VL_RULES[i][0]+':']:['Draw your role'];}return gxSaid>=2?['Again','Back to the island']:[];};
GX.beetle.next=()=>{if(!btLooked)return ['Look in your box'];const i=btTalk.findIndex(v=>!v);if(btTalk.filter(v=>v).length<2&&i>=0)return ['Talk to '+BT_NPC[i].n];return gxSaid?['Back to the island']:[];};
GX.ship.next=()=>shN<10?['Swap a plank']:(gxStep>=4?['Back to the island']:[]);
GX.pd.next=()=>pdRound<5?['Stay silent','Betray Kim']:['Again','Back to the island'];
GX.sunk.next=()=>gxR==='in'?(gxStep===0?['Stay seated','Leave the cinema']:['Leave the cinema']):(gxStep>=4?['Back to the island']:[]);
GX.pa.next=()=>gxStep===0?['Walk away']:gxStep===1?[]:(paPay==='fix'?['Change the contract']:['Back to the island']);


let catSt='in',catX=116,catY=118,catTx=116,catTy=150,catOpen=0;
function drawCatPx(x,y,pose,t,dir){x=Math.round(x);y=Math.round(y);const c='#f2a03a',d='#cf7652',k='#1d1a22',f=dir||1;
const r=(a,b,w,h,col)=>R(f>0?x+a:x-a-w+1,y+b,w,h,col);
if(pose==='lie'){r(-6,-3,11,3,c);r(-4,-3,1,3,d);r(-1,-3,1,3,d);r(4,-6,5,4,c);r(4,-7,1,1,c);r(8,-7,1,1,c);r(5,-5,1,1,k);r(7,-5,1,1,k);r(-8,-2,2,1,c);return;}
const step=pose==='walk'?Math.floor(t*8)%2:0;
r(-4,-6,8,5,c);r(-2,-6,1,3,d);r(1,-6,1,3,d);r(-6,-5,2,1,c);r(-7,-8,1,3,c);
r(1,-11,6,5,c);r(1,-12,1,1,c);r(6,-12,1,1,c);r(2,-9,1,1,k);r(5,-9,1,1,k);r(4,-8,1,1,'#e8506c');
r(-3,-1,1,1+step,d);r(2,-1,1,2-step,d);}
function drawCatLab(t){
R(0,0,GX_W,GX_H,'#2a2430');R(32,24,168,56,'#cfd6da');R(32,78,168,2,'#9f9ca2');R(32,80,168,100,'#9f9ca2');
for(let y=86;y<180;y+=10)R(32,y,168,1,'#9f9ca2');for(let x=42;x<200;x+=14)R(x,80,1,100,'#9f9ca2');

R(40,32,96,34,'#fffdf7');R(40,32,96,1,'#2a2430');R(40,65,96,1,'#2a2430');R(40,32,1,34,'#2a2430');R(135,32,1,34,'#2a2430');
disc(52,49,4,'#ffd23f');R(51,48,2,2,'#d9483b');R(47,44,1,1,'#7fb2e8');R(57,53,1,1,'#7fb2e8');
[[60,49],[84,49],[106,49]].forEach(([a,b])=>{R(a,b,6,1,'#2a2430');R(a+5,b-1,1,3,'#2a2430');});
R(70,43,12,12,'#9f9ca2');R(72,45,8,5,'#eef3f2');R(75,46,1,3,'#d9483b');R(94,44,8,3,'#9f9ca2');R(97,47,2,8,'#a06c48');
R(116,42,5,3,'#9f9ca2');R(115,45,7,10,'#a8e0da');R(115,45,7,1,'#eef3f2');R(117,48,3,3,'#3c8a3a');
R(160,34,24,20,'#9fc4ef');R(160,34,24,1,'#eef3f2');R(171,34,1,20,'#eef3f2');R(160,43,24,1,'#eef3f2');

const bx=94,by=98;ell(116,128,26,4,'rgba(20,18,30,.3)');
if(catOpen>0){const a=Math.min(1,catOpen);R(bx,by-8-Math.round(a*10),44,6,'#9f9ca2');R(bx,by-8-Math.round(a*10),44,1,'#cfd6da');}
R(bx,by,44,30,'#9f9ca2');R(bx,by,44,2,'#9f9ca2');R(bx+2,by+4,40,1,'#9f9ca2');R(bx+2,by+24,40,1,'#9f9ca2');
R(bx+3,by+8,2,2,'#cfd6da');R(bx+39,by+8,2,2,'#cfd6da');R(bx+3,by+20,2,2,'#cfd6da');R(bx+39,by+20,2,2,'#cfd6da');
if(catOpen<=0){R(bx,by-3,44,4,'#9f9ca2');R(bx,by-3,44,1,'#cfd6da');R(bx+19,by+10,6,8,'#ffd23f');R(bx+21,by+12,2,4,'#2a2430');}
else{R(bx+2,by+1,40,6,'#2d2d35');if(catSt==='dead'){drawCatPx(116,by+7,'lie',t);
const k=(t*.5)%1;g.globalAlpha=.6*(1-k);R(118,by-4-Math.round(k*18),5,4,'#ffffff');R(119,by-5-Math.round(k*18),3,1,'#ffffff');g.globalAlpha=1;
R(106,by+4,3,2,'#a8e0da');R(110,by+5,2,1,'#a8e0da');}}

if(gxStep===1&&catOpen<=0){const a=.35+.3*Math.sin(t*3);R(96,58,40,24,'#fffdf7');R(96,58,40,1,'#2a2430');R(96,81,40,1,'#2a2430');R(96,58,1,24,'#2a2430');R(135,58,1,24,'#2a2430');R(112,82,3,3,'#fffdf7');R(108,86,2,2,'#fffdf7');
g.globalAlpha=a;drawCatPx(106,78,'sit',t);g.globalAlpha=1-a;drawCatPx(124,76,'lie',t,-1);g.globalAlpha=1;}
const list=[{y:178,d:()=>{R(110,176,12,4,'#2f7590');}}];
if(catSt==='alive')list.push({y:catY,d:()=>drawCatPx(catX,catY,Math.hypot(catTx-catX,catTy-catY)>1?'walk':'sit',t,catTx<catX?-1:1)});
gxPeople(t,list);
}
function catOpenBox(){if(catOpen>0)return;catOpen=.01;shake(1,.35);gxStep=2;gxT=0;gxSaid=0;catSt=Math.random()<.5?'alive':'dead';catX=116;catY=120;catTx=150;catTy=146;try{Sfx.door(.4);}catch(e){}
gxSay(catSt==='alive'?'The cat is alive! It jumps out of the box and gives you a reproachful look.':'The vial has broken. This time the cat didn’t make it.');}
GX.cat={t:'Schrödinger’s Cat',in:'phil',
env(){return {c:'#2a2430'};},
start(){gxR='in';gxStep=0;gxSaid=0;catSt='in';catOpen=0;av.x=116;av.y=166;av.back=true;
gxSay('A cat sits in the box. With it: a single atom, a Geiger counter and a vial of poison.\n\nIf the atom decays, the counter clicks and the vial breaks. The chance of that: exactly half.\n\nGo to the box.');},
blocked(x,y){return !(x>34&&x<198&&y>84&&y<182)||(x>90&&x<142&&y>94&&y<131);},
things(){const out=[{x:116,y:178,r:9,p:'Back to the island',k:'↓',a:()=>gxBack()}];
if(gxStep===0)out.push({x:116,y:140,r:14,p:'Go to the box',k:'E',a:()=>{gxStep=1;gxT=0;try{Sfx.click();}catch(e){}
gxSay('The box is shut. According to quantum mechanics, the atom has now decayed and not decayed at the same time.\n\nThen the cat would be dead and alive at once. Only looking gives you a result.\n\nOpen the box.');}});
if(gxStep===1)out.push({x:116,y:140,r:14,p:'Open the box',k:'E',a:()=>catOpenBox()});
if(gxStep>=3)out.push({x:150,y:150,r:12,p:'Again',k:'E',a:()=>{GX.cat.start();av.x=150;av.y=150;}});
return out;},
update(dt){if(av.y>179)gxBack();if(catOpen>0&&catOpen<1)catOpen=Math.min(1,catOpen+dt*3);
if(catSt==='alive'){const dx=catTx-catX,dy=catTy-catY,d=Math.hypot(dx,dy);if(d>1){const sp=Math.min(d,40*dt);catX+=dx/d*sp;catY+=dy/d*sp;}
else if(Math.random()<dt*.5){catTx=clamp(av.x+(Math.random()*60-30),40,192);catTy=clamp(av.y+(Math.random()*30-10),134,176);}}
if(gxStep===2&&gxT>4.5){gxStep=3;gxSayEnd('cat','Erwin Schrödinger invented the box in 1935. He wanted to show how strange it sounds to apply the rules for tiny particles to a cat.\n\nWhat exactly happens when you look is still disputed. In the many-worlds interpretation, both cats exist, just in different worlds.');}},
draw(t){drawCatLab(t);},
};
GX.cat.next=()=>gxStep===0?['Go to the box']:gxStep===1?['Open the box']:gxStep>=3?['Again','Back to the island']:[];


let ciYear=0,ciShow=0,ciSaid=0;
const ciSimple=y=>1000+70*y,ciComp=y=>1000*Math.pow(1.07,y);
const CI_SAY={10:'10 years: €1,700 on the left, €1,967 on the right. Hardly a difference yet.',
20:'20 years: €2,400 against €3,870. On the right, the interest on the interest now earns interest too.',
30:'30 years: €3,100 against €7,612.\n\nRule of 72: at 7 %, money doubles about every 10 years, because 72 divided by 7 is roughly 10.'};
function drawCoinStack(x,y,val,gold,t){const h=Math.round(val/15000*96);const c1=gold?'#ffd23f':'#cfd6da',c2=gold?'#f2a03a':'#9f9ca2',c3=gold?'#f2d16b':'#eef3f2';
ell(x,y+1,11,2,'rgba(30,58,30,.3)');for(let i=0;i<h;i+=2){R(x-8,y-i-2,16,2,i%4?c1:c2);R(x-8,y-i-2,16,1,c3);}
if(gold&&h>2&&Math.sin(t*4)>.6)R(x+4,y-h-1,1,1,'#ffffff');}
GX.ci={t:'Compound Interest',in:'econ',
env(){return {c:'#7dc46c'};},
start(){gxR='in';ciYear=0;ciShow=0;ciSaid=0;av.x=116;av.y=168;av.back=true;
gxSay('You invest €1,000 at 7 % interest a year.\n\nLeft: simple interest, €70 every year. Right: compound interest, the interest earns interest too.\n\nTap the hourglass.');},
blocked(x,y){return !(x>24&&x<208&&y>92&&y<186)||(Math.abs(x-60)<9&&y>136&&y<152)||(x>118&&x<186&&y>136&&y<152);},
things(){const out=[GX_BOAT];if(ciYear<40)out.push({x:60,y:160,r:14,p:'Let time run',k:'E',a:()=>{if(ciShow<ciYear-.5)return;ciYear+=10;try{Sfx.coin(false);}catch(e){}}});return out;},
update(dt){if(ciShow<ciYear){ciShow=Math.min(ciYear,ciShow+dt*8);if(ciShow>=ciYear&&ciSaid<ciYear){ciSaid=ciYear;
if(ciYear<40)gxSay(CI_SAY[ciYear]);else gxSayEnd('ci','40 years: €3,800 against almost €15,000. Nearly half of it came in the last ten years.\n\nThe same goes for life: knowledge, habits and friendships grow on themselves.');}}},
draw(t){const yr=Math.floor(ciShow);
R(0,0,GX_W,GX_H,'#7dc46c');const r=rng(5);for(let i=0;i<90;i++)R(Math.floor(r()*GX_W),Math.floor(r()*GX_H),1,2,'#7dc46c');
R(24,92,184,94,'#8fd17c');R(24,92,184,1,'#b8e0a8');

R(108,98,2,16,'#8a5a36');R(122,98,2,16,'#8a5a36');R(102,92,28,10,'#fffdf7');R(102,92,28,1,'#2a2430');R(102,101,28,1,'#2a2430');R(102,92,1,10,'#2a2430');R(129,92,1,10,'#2a2430');
for(let i=0;i<4;i++)R(106+i*6,95,4,4,i<yr/10?'#ffd23f':'#dab78c');

const flip=(ciShow<ciYear)?Math.sin(t*10)*1:0;R(52,136,16,2,'#8a5a36');R(52,150,16,2,'#8a5a36');R(53,138,1,12,'#8a5a36');R(66,138,1,12,'#8a5a36');
R(55,138,10,2,'#f6ead2');R(56,140,8,2,'#f6ead2');R(58,142,4,2,'#f6ead2');R(56,146,8,2,'#f6ead2');R(55,148,10,2,'#f6ead2');
R(56,140,8,1,'#ffd23f');R(58,142,4,1,'#ffd23f');R(59+Math.round(flip),144,2,2,'#ffd23f');R(56,148,8,2,'#ffd23f');
gxPeople(t,[{y:150,d:()=>{drawCoinStack(136,150,ciSimple(ciShow),false,t);drawCoinStack(170,150,ciComp(ciShow),true,t);
R(132,154,8,3,'#9f9ca2');R(166,154,8,3,'#f2a03a');}},{y:174,d:()=>drawBoat(40,180,'#ffd23f',t,'leaf')}]);}
};
GX.ci.next=()=>ciShow<ciYear?[]:ciYear<40?['Let time run']:ciSaid>=40?['Back to the island']:[];


let swN=0,swBlack=0,swStep=0;
function drawSwan(x,y,black,t,dir){x=Math.round(x);y=Math.round(y+Math.sin(t*2+x)*.5);const b=black?'#1d1a22':'#ffffff',s=black?'#2d2d35':'#cfd6da',f=dir||1;
const r=(a,c,w,h,col)=>R(f>0?x+a:x-a-w+1,y+c,w,h,col);
r(-5,-3,9,3,b);r(-6,-2,1,1,b);r(-3,-4,5,1,s);r(2,-8,2,5,b);r(2,-9,4,2,b);r(5,-8,2,1,black?'#d9483b':'#f2a03a');r(3,-9,1,1,black?'#d9483b':'#2a2430');
R(x-6,y,13,1,'rgba(255,255,255,.35)');}
GX.swan={t:'Black Swan',in:'econ',
env(){return {c:'#7dc46c'};},
start(){gxR='in';swN=0;swBlack=0;swStep=0;gxSaid=0;av.x=116;av.y=170;av.back=true;
gxSay('You have seen lots of swans in your life. All of them were white.\n\nSo all swans are white, right? Count them: tap the sign by the lake.');},
blocked(x,y){const dx=(x-116)/62,dy=(y-118)/26;return !(x>24&&x<208&&y>86&&y<186)||dx*dx+dy*dy<1||(Math.abs(x-184)<6&&y>146&&y<156);},
things(){const out=[GX_BOAT];if(swStep===0)out.push({x:184,y:162,r:14,p:'Count swans',k:'E',a:()=>{swN++;try{Sfx.click();}catch(e){}
if(swN<3)gxSay(swN===1?'1,000 white swans. The more you see, the surer you get.':'2,000 white swans. The rule seems rock solid.');
else{swStep=1;gxT=0;swBlack=.01;shake(1.5,.5);try{Sfx.splash(false,.3);}catch(e){}gxSay('3,000 … wait. There’s a black swan swimming back there.\n\nA single one is enough to disprove the rule. That is what happened to Europeans in Australia in 1697.');}}});
return out;},
update(dt){if(swBlack>0&&swBlack<1)swBlack=Math.min(1,swBlack+dt*.25);
if(swStep===1&&gxT>3){swStep=2;gxT=0;gxSay('Nassim Taleb calls this a Black Swan: rare, expected by no one, with a huge impact. Afterwards it seems predictable.\n\nExamples: the internet, the 2008 financial crisis, Covid.');}
if(swStep===2&&gxT>3){swStep=3;gxSayEnd('swan','In life that means: don’t just plan for the usual. Keep reserves, and leave room for unexpected chances.');}},
draw(t){R(0,0,GX_W,GX_H,'#7dc46c');const r=rng(9);for(let i=0;i<90;i++)R(Math.floor(r()*GX_W),Math.floor(r()*GX_H),1,2,'#7dc46c');
ell(116,118,66,30,'#6f9f4a');ell(116,118,62,26,'#4b9bd6');ell(116,116,56,20,'#7fb2e8');
for(let i=0;i<8;i++){const x=70+((i*23+Math.floor(t*6))%92),y=106+(i*7)%22;if(Math.sin(t*1.5+i)>.3)R(x,y,3,1,'#9fc4ef');}

[[56,104],[60,128],[172,102],[178,126]].forEach(([x,y])=>{R(x,y-8,1,8,'#3c8a3a');R(x+2,y-6,1,6,'#3c8a3a');R(x,y-10,1,2,'#8a5a36');});
const list=[];
const n=Math.min(7,3+swN*2);for(let i=0;i<n;i++){const ph=t*.15+i*.9,x=116+Math.cos(ph)*(38-i%3*8),y=118+Math.sin(ph)*(12-i%3*3);list.push({y,d:()=>drawSwan(x,y,false,t,Math.sin(ph)>0?-1:1)});}
if(swBlack>0){const k=swBlack,x=190-k*84,y=112;g.globalAlpha=Math.min(1,k*3);drawSwan(x,y,true,t,-1);g.globalAlpha=1;}

list.push({y:156,d:()=>{R(183,146,2,10,'#8a5a36');R(176,138,16,9,'#fffdf7');R(176,138,16,1,'#2a2430');R(176,146,16,1,'#2a2430');R(176,138,1,9,'#2a2430');R(191,138,1,9,'#2a2430');
for(let i=0;i<3;i++)R(179+i*4,141,3,3,i<swN?'#ffffff':'#eef3f2');if(swN>=3)R(179+8,141,3,3,'#1d1a22');}});
list.push({y:174,d:()=>drawBoat(40,180,'#ffd23f',t,'leaf')});
gxPeople(t,list);}
};
GX.swan.next=()=>swStep===0?['Count swans']:swStep>=3?['Back to the island']:[];
