/*15dddfd418*/






const TH_MAT=[14,62,82,102], TH_BEAN={x:172,y:122}, TH_LIE=[48,66];
let tLie=false,tLieT=0,thFlies=null,thBirds=[];
const TH_SHELF=[8,14,86,50];let thPlush=null,thWig=0;

function thPlushes(){if(!visiting)return plushMine().c;const id=visiting.id;
if(!thPlush||thPlush.id!==id){thPlush={id,c:{}};if(window.__plush)window.__plush.load(id).then(d=>{if(d&&thPlush&&thPlush.id===id)thPlush.c=plushClean(d).c;}).catch(()=>{});}
return thPlush.c;}
function thPlushN(){const c=thPlushes();return PLUSH.filter(p=>c[p.k]).length;}
function treeBlocked(x,y){
if(y>RH-3&&!(Math.abs(x-RW/2)<12))return true;
if(x<8||x>RW-8||y<WALL+8)return true;
if(x>TH_MAT[0]&&x<TH_MAT[2]&&y>TH_MAT[1]&&y<TH_MAT[3])return true;
if(Math.hypot((x-TH_BEAN.x)/13,(y-TH_BEAN.y)/7)<1)return true;
return false;
}
const TH_OBJ=[
{x:RW/2,y:RH-12,label:'Climb down',act:()=>{tLie=false;av.target={x:RW/2,y:RH+4};},box:[90,184,122,214]},
{x:90,y:84,get label(){return tLie?'Get up':'Lie down';},act:()=>{if(tLie)thUp();else thLie();},box:[10,58,86,106]},
{x:RW/2,y:66,get label(){return skyState().night>.5?'Look at the stars':'Look out';},act:()=>thLook(),box:[84,4,128,50]},
{x:162,y:66,get label(){return thFlies?'The fireflies are out':'Let the fireflies out';},act:()=>thRelease(),box:[150,10,172,38]},

{x:47,y:32,shelf:true,get label(){const n=thPlushN();return n===1?'1 plushie':n+' plushies';},
act:()=>{thWig=1.4;try{Sfx.bub(.4);}catch(e){}},get box(){return thPlushN()?TH_SHELF:[0,0,-1,-1];}},
];
function enterTree(){
if(scene!=='house')enterHouse();
hroom=3;kSeat=null;napping=false;deskSit=false;tLie=false;thFlies=null;thBirds=[];
av.x=RW/2;av.y=RH-6;av.back=true;av.target={x:RW/2,y:RH-34};lastPres='';camR=-1;setPrompt(null);
}
function exitTree(){
tLie=false;thFlies=null;exitHouse();
av.x=TREE.x;av.y=TREE.y+4-42;av.back=true;climb={t:0,up:false};camY=camFor(TREE.y);camR=-1;lastPres='';
}
function thLie(){roomGo(treeBlocked,[[90,84],[106,120]],90,84,()=>{tLie=true;tLieT=0;av.target=null;av.moving=false;lastPres='';try{Sfx.sit(.4);}catch(e){}});}
function thUp(){if(!tLie)return;tLie=false;av.x=90;av.y=84;lastPres='';}
function thLook(){
if(skyState().night>.5){openSky();return;}
try{Sfx.paper();}catch(e){}for(let i=0;i<3;i++)thBirds.push({x:86-i*7,y:18+i*4+Math.random()*3,v:26+Math.random()*10,a:0});
}
function thRelease(){if(thFlies)return;thFlies={t:0,L:[...Array(9)].map((_,i)=>({x:161,y:24,vx:(Math.random()-.5)*30,vy:-10-Math.random()*20,ph:i*1.3}))};try{Sfx.bub(.6);}catch(e){}}
function treePointer(lx,ly){
if(tLie){const b=TH_OBJ[1].box;if(!(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]))thUp();}
for(const o of TH_OBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){if(o.shelf){o.act();return;}if(o===TH_OBJ[1]){if(tLie)thUp();else thLie();return;}if(o===TH_OBJ[0]){tLie=false;roomGo(treeBlocked,[[106,170]],RW/2,RH+4);return;}roomGo(treeBlocked,[[106,120],[60,120],[150,120]],o.x,o.y,o.act);return;}}
roomGo(treeBlocked,[[106,120],[60,120],[150,120],[106,170]],clamp(lx,9,RW-9),clamp(ly,WALL+9,RH-4));
}
function treeUpdate(dt,t){
if(av.y>RH+1){exitTree();return;}
if(tLie){if(av.moving||av.hop||av.target&&!av.target.onArrive)thUp();else{av.x=TH_LIE[0];av.y=TH_LIE[1];tLieT+=dt;if(tLieT>6&&Math.random()<dt*1.4)spawn({kind:'z',x:TH_LIE[0]-18+Math.random()*3,y:TH_LIE[1]-14,vy:-9,life:1.6});}}
houseNear=null;let bd=1e9;
for(const o of TH_OBJ){if(o.shelf)continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<28&&d<bd){bd=d;houseNear=o;}}
thWig=Math.max(0,thWig-dt);
if(houseNear)setPrompt(houseNear.label,houseNear===TH_OBJ[0]?'↓':'E');else setPrompt(null);
if(thFlies){thFlies.t+=dt;const home=thFlies.t>22;
thFlies.L.forEach(f=>{if(home){f.vx+=(161-f.x)*dt*2;f.vy+=(24-f.y)*dt*2;f.vx*=.96;f.vy*=.96;}
else{f.vx+=(Math.random()-.5)*60*dt;f.vy+=(Math.random()-.5)*60*dt;f.vx=clamp(f.vx,-22,22);f.vy=clamp(f.vy,-16,16);if(f.x<14||f.x>RW-14)f.vx*=-1;if(f.y<8||f.y>RH-20)f.vy*=-1;}
f.x+=f.vx*dt;f.y+=f.vy*dt;});
if(home&&thFlies.L.every(f=>Math.hypot(f.x-161,f.y-24)<4)||thFlies.t>32)thFlies=null;}
thBirds.forEach(b=>{b.a+=dt;b.x+=b.v*dt;b.y+=Math.sin(b.a*5)*.2;});thBirds=thBirds.filter(b=>b.x<132);
parts.forEach(q=>{if(q.kind==='z'){q.age+=dt;q.y+=q.vy*dt;q.x+=Math.sin(q.age*4)*.3;}});parts=parts.filter(q=>q.kind!=='z'||q.age<q.life);
}


function drawTreeRoom(t,nt){
const PL='#cf9670',PD='#a06c48',PH='#c99b5c',FL='#cf9670',FD='#c99b5c';

R(0,0,RW,WALL,PL);for(let y=6;y<WALL;y+=7)R(0,y,RW,1,PD);for(let r=0,y=0;y<WALL;y+=7,r++)for(let x=(r*23)%38;x<RW;x+=38)R(x,y,1,7,PD);R(0,0,RW,2,'#6e4632');R(0,WALL-2,RW,2,'#8a5a36');
drawPlushShelf(t);

const sky=mix('#9fc4ef','#221a42',nt);
disc(RW/2,27,20,'#6e4632');disc(RW/2,27,18,sky);
for(let dy=-18;dy<=18;dy++){const w=Math.round(Math.sqrt(Math.max(0,18*18-dy*dy)));if(dy>8)R(RW/2-w,27+dy,2*w+1,1,mix(mix('#7dc46c','#10241a',nt),sky,(18-dy)/14));}
if(nt>.3){[[96,16],[112,12],[120,22],[100,30],[116,32],[108,20]].forEach(([a,b],i)=>{if(Math.sin(t*2+i)>-.4)R(a,b,1,1,'#ffffff');});R(113,15,3,3,'#f6ead2');R(114,15,2,1,'#221a42');}
else{R(92,16,7,2,'#ffffff');R(94,15,4,1,'#ffffff');R(112,22,6,2,'#ffffff');}
[[-17,-6,5],[-15,8,4],[16,-9,5],[17,6,4],[-6,-18,4],[8,-17,4]].forEach(([dx,dy,r])=>disc(RW/2+dx,27+dy,r,mix('#4f9e43','#1f5a2e',nt)));
R(RW/2-1,9,2,36,'#6e4632');R(RW/2-18,26,36,2,'#6e4632');
thBirds.forEach(b=>{const x=Math.round(b.x),y=Math.round(b.y),u=Math.floor(b.a*8)%2?-1:1;R(x-2,y+u,1,1,'#2a2430');R(x-1,y,3,1,'#2a2430');R(x+2,y+u,1,1,'#2a2430');});

R(148,36,54,2,'#6e4632');R(148,38,54,1,'#6b4430');
R(155,24,12,12,'#eef3f2');R(155,24,12,1,'#ffffff');R(154,22,14,2,'#a06c48');R(155,35,12,1,'#cfd6da');
if(!thFlies)for(let i=0;i<5;i++){const on=Math.sin(t*2.2+i*1.7)>-.2;if(on)R(157+(i*3)%9,26+(i*5)%8,1,1,'#f2d16b');}
[[172,'#7a90c2',12],[175,'#e8506c',11],[178,'#ffd23f',12],[181,'#52a3b4',10]].forEach(([x,c,h])=>{R(x,36-h,3,h,c);R(x,36-h,3,1,shade(c,.2));});
R(190,30,8,6,'#cf7652');R(191,24,1,6,'#4f9e43');R(194,22,1,8,'#7dc46c');R(196,26,1,4,'#4f9e43');R(189,23,3,1,'#84bc52');R(194,21,2,1,'#84bc52');

for(let x=6;x<RW-4;x+=2){const y=Math.round(6+4*Math.sin((x-6)/(RW-10)*Math.PI*3)**2);R(x,y,2,1,'#4a3830');}
for(let i=0;i<20;i++){const x=10+i*10,y=Math.round(7+4*Math.sin((x-6)/(RW-10)*Math.PI*3)**2),c=['#ffd23f','#c96f6f','#9fc4ef','#8fd17c'][i%4],on=Math.sin(t*1.8+i*.9)>-.3;
R(x,y+1,2,2,on?c:shade(c,-.35));if(on&&nt>.2){X.globalAlpha=.25;disc(x,y+2,3,c);X.globalAlpha=1;}}

for(let i=0;i<30;i++)R(RW-4-i,40-Math.round(i*.45),3,2,'#8a5a36');R(RW-34,26,10,1,'#8a5a36');
[[RW-14,34,5],[RW-26,28,4],[RW-36,24,5],[RW-20,40,3]].forEach(([x,y,r])=>{disc(x,y,r,mix('#4f9e43','#1f5a2e',nt));R(x-1,y-r+1,2,1,mix('#7dc46c','#1f5a2e',nt));});

R(0,WALL,RW,RH-WALL,FL);for(let x=0;x<RW;x+=12)R(x,WALL,1,RH-WALL,FD);for(let c=0,x=0;x<RW;x+=12,c++)for(let y=WALL+((c*29)%40);y<RH;y+=46)R(x,y,12,1,FD);
R(0,WALL,4,RH-WALL,'#8a5a36');R(RW-4,WALL,4,RH-WALL,'#8a5a36');R(4,WALL,1,RH-WALL,PH);

ell(RW/2+4,134,36,15,'#cf7652');ell(RW/2+4,134,32,13,'#dfa868');ell(RW/2+4,134,22,9,'#cf7652');ell(RW/2+4,134,18,7,'#dab78c');ell(RW/2+4,134,8,3,'#52a3b4');

R(RW/2-12,RH-22,24,22,'#3b2a22');R(RW/2-12,RH-22,24,2,'#4a3830');for(let y=RH-18;y<RH;y+=5)R(RW/2-6,y,12,1,'#a06c48');R(RW/2-7,RH-22,1,22,'#8a5a36');R(RW/2+6,RH-22,1,22,'#8a5a36');
R(RW/2+12,RH-24,6,24,'#a06c48');R(RW/2+12,RH-24,1,24,'#c99b5c');R(RW/2+13,RH-14,4,1,'#6b4430');
}

function drawPlushShelf(t){
if(!thPlushN())return;
const c=thPlushes(),P=(a,b,w,h,col)=>R(a,b,w,h,col);
R(8,15,2,36,'#6e4632');R(84,15,2,36,'#6e4632');R(10,15,1,36,'#a06c48');
[29,47].forEach(y=>{R(8,y,78,2,'#a06c48');R(8,y,78,1,'#c99b5c');R(8,y+2,78,1,'#6b4430');});
PLUSH.forEach((p,i)=>{const x=20+(i%4)*18,y=(i<4?29:47)-1,hop=thWig>0?Math.round(Math.abs(Math.sin(t*14+i*1.3))*2*thWig):0,have=!!c[p.k];
if(have)plushDraw(P,p.k,x,y-hop);});
}
function drawMattress(){
const [a,b,c,d]=TH_MAT;
R(a,b+2,c-a,d-b,'#d9c4a3');R(a,b,c-a,d-b,'#f6ead2');for(let x=a+6;x<c;x+=8)R(x,b,1,d-b,'#d9c4a3');
R(a+3,b+4,18,12,'#ffffff');R(a+3,b+15,18,1,'#cfd6da');R(a+5,b+6,6,1,'#eef3f2');
R(a+24,b+3,c-a-26,d-b-6,'#6fa6e3');for(let y=b+3;y<d-3;y+=6)for(let x=a+24;x<c-2;x+=6)R(x,y,3,3,((x+y)/6)%2?'#e8506c':'#ffd23f');R(a+24,d-4,c-a-26,1,'#7a90c2');
}
function drawBeanbag(){const {x,y}=TH_BEAN;X.globalAlpha=.2;ell(x,y+2,14,3,'#3b2a22');X.globalAlpha=1;ell(x,y-4,13,8,'#52a3b4');ell(x-2,y-6,9,5,'#a8e0da');R(x-4,y-9,4,1,'#a8e0da');ell(x+4,y-1,6,3,'#52a3b4');}
function renderTree(t){
const inT=livePeers().filter(p=>p.scene==='house'&&p.hr===3),nt=skyState().night;
setTimeout(()=>placeTags(inT.map(p=>p.tn?Object.assign({},p,{x:TH_LIE[0]+6,y:TH_LIE[1]-12}):p),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
g.fillStyle='#1d1a22';g.fillRect(0,0,W,H);
roomOrigin();g.save();g.translate(RX,RY);
R(-4,-4,RW+8,RH+8,'#6b4430');
drawTreeRoom(t,nt);
const blink=(t%4)<.12,list=[{y:TH_MAT[3],d:drawMattress},{y:TH_BEAN.y,d:drawBeanbag}];
if(tLie)list.push({y:TH_MAT[3]+.2,d:()=>drawLying(g,TH_LIE[0],TH_LIE[1],meLook(),tLieT>6||blink,t)});
else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
inT.forEach(p=>list.push(p.tn?{y:TH_MAT[3]+.1,d:()=>drawLying(g,TH_LIE[0]+(tLie?10:0),TH_LIE[1]+(tLie?8:0),p.look,true,t)}:{y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
if(thFlies)thFlies.L.forEach(f=>{const on=Math.sin(t*6+f.ph)>-.3;if(!on)return;const x=Math.round(f.x),y=Math.round(f.y);R(x,y,1,1,'#f2d16b');X.globalAlpha=.3;R(x-1,y,3,1,'#f2d16b');R(x,y-1,1,3,'#f2d16b');X.globalAlpha=1;});
parts.forEach(q=>{if(q.kind==='z'){const x=Math.round(q.x),y=Math.round(q.y);g.globalAlpha=Math.max(0,1-q.age/q.life);R(x,y,3,1,'#ffffff');R(x+1,y+1,1,1,'#ffffff');R(x,y+2,3,1,'#ffffff');g.globalAlpha=1;}});
if(nt>.2){g.globalAlpha=nt*.28;R(-4,-4,RW+8,RH+8,'#17132e');g.globalAlpha=1;}
if(tLie&&tLieT>2){g.globalAlpha=Math.min(.3,(tLieT-2)*.1);R(-RX-4,-RY-4,W+8,H+8,'#17132e');g.globalAlpha=1;}
g.restore();
}
window.__treeSpot=k=>{const o=k==='mat'?TH_OBJ[1]:k==='window'?TH_OBJ[2]:k==='jar'?TH_OBJ[3]:k==='shelf'?TH_OBJ[4]:TH_OBJ[0];const b=o.box;return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
window.__treeLie=()=>tLie;
window.__treeWig=()=>thWig;
