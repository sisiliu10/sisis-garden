/*d60ec0be69*/


const GX_W=232,GX_H=200;
let gxK=null,gxR='in',gxT=0,gxStep=0,gxLine='',gxBlind=0,gxColor=1,gxFact=0,gxAsked=false,gxOX=0,gxOY=0,gxSaid=0;
function gxOrigin(){gxOX=Math.floor((W-GX_W)/2);gxOY=Math.max(46+satR(),Math.floor((H-GX_H)/2));}

const GX_DOOR={phil:{x:80,y:140,n:'To the Island of Thought Experiments',f:'#c9a6e8',b:'paper'},econ:{x:152,y:140,n:'To Economics Island',f:'#ffd23f',b:'leaf'}};
function gxDoorNear(){for(const k in GX_DOOR){const d=GX_DOOR[k];if(Math.abs(av.x-d.x)<10&&av.y>d.y-6&&av.y<d.y+10)return k;}return null;}
function gxDoorAt(lx,ly){for(const k in GX_DOOR){const d=GX_DOOR[k];if(Math.abs(lx-d.x)<12&&ly>d.y-4&&ly<d.y+26)return k;}return null;}
function gxDoorBlocked(x,y){return false;}


function drawBoat(x,y,f,t,kind){
if(kind==='paper')return drawPaperBoat(x,y,f,t);if(kind==='leaf')return drawLeafBoat(x,y,f,t);if(kind==='raft')return drawRaft(x,y,f,t);
x=Math.round(x);y=Math.round(y)+Math.round(Math.sin(t*2+x)*.6);
ell(x,y+2,14,2,'rgba(20,60,100,.35)');
const fo=Math.floor(t*3+x)%3;R(x-13+fo,y+1,4,1,'#cfd6da');R(x+9-fo,y+2,4,1,'#cfd6da');

R(x-11,y-6,23,1,'#5a3420');R(x+12,y-8,1,3,'#5a3420');R(x-12,y-7,1,2,'#5a3420');
R(x-11,y-5,23,1,'#cf9670');R(x-10,y-4,22,1,f);R(x-10,y-3,21,1,'#8a5a36');R(x-9,y-2,19,1,'#8a5a36');R(x-7,y-1,15,1,'#6e4632');R(x-5,y,11,1,'#5a3420');
R(x+11,y-5,1,1,'#8a5a36');R(x-11,y-4,1,1,shade(f,-.25));

R(x-1,y-24,1,18,'#6b4430');
for(let i=0;i<15;i++){const w=Math.max(1,Math.round(i*.62));R(x,y-22+i,w,1,i%5===4?'#f6ead2':'#fffdf7');R(x+w-1,y-22+i,1,1,'#f6ead2');}
for(let i=0;i<10;i++){const w=Math.round(i*.45);if(w)R(x-1-w,y-17+i,w,1,'#f6ead2');}

const wv=Math.floor(t*5+x)%2;R(x,y-26,5,2,f);R(x+5,y-26+wv,2,1,f);R(x,y-25,5,1,shade(f,-.2));
}

function boatWater(x,y,t,w){ell(x,y+2,w,2,'rgba(20,60,100,.35)');const fo=Math.floor(t*3+x)%3;R(x-w+fo,y+1,4,1,'#cfd6da');R(x+w-4-fo,y+2,4,1,'#cfd6da');}

function drawPaperBoat(x,y,f,t){x=Math.round(x);y=Math.round(y)+Math.round(Math.sin(t*2.2+x)*.7);boatWater(x,y,t,14);
const O='#7a90c2',L='#ffffff',M='#cfd6da',D='#9fc4ef';
for(let i=0;i<6;i++){const w=25-i*2;R(x-12+i,y-6+i,w,1,i===0?O:i<3?L:M);R(x-12+i,y-6+i,1,1,O);R(x+12-i,y-6+i,1,1,O);}
R(x-7,y,15,1,O);
for(let r=0;r<10;r++){const hw=Math.round(r*.8);R(x-hw,y-16+r,hw,1,D);R(x,y-16+r,hw+1,1,L);R(x-hw-1,y-16+r,1,1,O);R(x+hw+1,y-16+r,1,1,O);}
R(x,y-17,1,1,O);R(x+2,y-11,3,3,f);R(x+2,y-11,3,1,shade(f,.3));
}

function drawLeafBoat(x,y,f,t){x=Math.round(x);y=Math.round(y)+Math.round(Math.sin(t*1.8+x)*.8);boatWater(x,y,t,15);
const G='#5c9a3c',Gl='#84bc52',Gd='#4a7a32';
ell(x,y-2,13,3,G);ell(x,y-3,11,2,Gl);R(x-11,y-3,23,1,Gd);
for(let i=-8;i<=8;i+=4){R(x+i,y-4,1,1,Gd);R(x+i+1,y-5,1,1,Gd);R(x+i,y-2,1,1,Gd);R(x+i+1,y-1,1,1,Gd);}
R(x-15,y-6,2,2,G);R(x-14,y-5,2,2,G);R(x+13,y-7,2,3,G);R(x+12,y-5,2,2,G);R(x+14,y-8,1,1,Gl);R(x-17,y-4,3,1,'#8a5a36');
R(x,y-17,1,13,'#8a5a36');R(x+1,y-16,4,6,f);R(x+2,y-17,3,1,f);R(x+5,y-15,1,4,f);R(x+2,y-15,2,2,shade(f,.35));R(x+1,y-11,3,1,shade(f,-.2));
}

function drawRaft(x,y,f,t){x=Math.round(x);y=Math.round(y)+Math.round(Math.sin(t*1.6+x)*.5);boatWater(x,y,t,15);
for(let i=0;i<3;i++){const yy=y-6+i*2;R(x-12,yy,25,2,i%2?'#8a5a36':'#8a5a36');R(x-12,yy,25,1,i%2?'#a06c48':'#cf9670');R(x-13,yy,1,2,'#caa476');R(x+13,yy,1,2,'#caa476');}
R(x-12,y,25,1,'#5a3420');[-7,6].forEach(a=>{R(x+a,y-7,1,7,'#d9c4a3');R(x+a+1,y-7,1,7,'#dab78c');});
R(x-1,y-22,1,16,'#6b4430');R(x,y-21,10,9,shade(f,.45));R(x,y-21,10,1,f);R(x,y-13,10,1,shade(f,.1));R(x+6,y-18,3,3,shade(f,.2));R(x+9,y-21,1,9,shade(f,.25));
}
function drawGxDoor(k,t){const d=GX_DOOR[k];drawBoat(d.x,d.y+22,d.f,t,d.b);}

function drawPlace(k,x,y,t){
if(drawPlace2(k,x,y,t))return;
if(k==='cave'){
ell(x,y+1,16,4,'rgba(30,58,30,.3)');ell(x,y-4,15,8,'#9f9ca2');ell(x-4,y-8,9,6,'#9f9ca2');ell(x+5,y-9,8,6,'#9f9ca2');ell(x,y-13,7,4,'#9f9ca2');
R(x-4,y-9,9,9,'#1d1a22');R(x-5,y-6,11,6,'#1d1a22');R(x-3,y-10,7,1,'#1d1a22');R(x-2,y-8,5,8,'#1d1924');
const f=Math.floor(t*6)%2;R(x-1,y-3,2,2,f?'#f2a03a':'#ffd23f');R(x,y-4,1,1,'#f2d16b');}
else if(k==='mary'){
ell(x,y+1,12,3,'rgba(30,58,30,.3)');R(x-10,y-15,20,15,'#cfd6da');R(x-10,y-15,20,1,'#eef3f2');R(x-11,y-18,22,3,'#9f9ca2');R(x-9,y-19,18,1,'#b5aa93');
R(x-3,y-9,6,9,'#4a3830');R(x+2,y-5,1,1,'#9f9ca2');R(x-8,y-12,4,4,'#9f9ca2');R(x+4,y-12,4,4,'#9f9ca2');R(x-8,y-10,4,1,'#6f9474');R(x+4,y-10,4,1,'#6f9474');}
else if(k==='pd'){
ell(x,y+1,14,3,'rgba(30,58,30,.3)');R(x-12,y-16,24,16,'#9f9ca2');R(x-12,y-16,24,2,'#cfd6da');R(x-1,y-14,2,14,'#9f9ca2');
[x-9,x+3].forEach(cx=>{R(cx,y-11,6,6,'#2a2430');for(let i=0;i<3;i++)R(cx+1+i*2,y-11,1,6,'#cfd6da');});R(x-3,y-4,6,4,'#2d2d35');}
else if(k==='sunk'){
ell(x,y+1,14,3,'rgba(30,58,30,.3)');R(x-12,y-15,24,15,'#6e4632');R(x-13,y-20,26,6,'#2a2430');const on=Math.floor(t*3)%2;
for(let i=0;i<6;i++)R(x-11+i*4,y-19+(i%2),2,2,(i%2)===on?'#f2d16b':'#f2a03a');R(x-4,y-9,8,9,'#1d1a22');R(x-10,y-12,4,6,'#f2d16b');R(x+6,y-12,4,6,'#f2d16b');}
else if(k==='pa'){
ell(x,y+1,14,3,'rgba(30,58,30,.3)');R(x-4,y-14,14,14,'#bc966c');R(x-5,y-17,16,4,'#6e4632');R(x+1,y-8,4,8,'#5a3420');
[[-12,-1],[-8,1],[-12,3]].forEach(([dx,dy])=>{R(x+dx,y+dy-5,1,5,'#4f9e43');R(x+dx-1,y+dy-7,3,2,'#e8506c');});}
}


function hubIsle(){return gxK==='phil'?{cx:116,cy:96,rx:96,ry:76,jy:156}:{cx:116,cy:94,rx:98,ry:62,jy:143};}

function hubShape(x,y,f){const I=hubIsle(),ddx=x-I.cx,ddy=y-I.cy,a=Math.atan2(ddy/I.ry,ddx/I.rx),m=1+.07*Math.sin(3*a+1)+.05*Math.sin(5*a+2)+.03*Math.sin(8*a+.5)+(gxK==='phil'?.02*Math.sin(11*a):0),dx=ddx/(I.rx*f*m),dy=ddy/(I.ry*f*m);return dx*dx+dy*dy<1;}
function hubBlocked(x,y,places){const jy=hubIsle().jy;if(x>110&&x<122&&y>jy-2&&y<jy+32)return false;if(!hubShape(x,y,gxK==='phil'?.88:.95))return true;if(volcBlocked(x,y))return true;return places.some(([k,px,py])=>Math.abs(x-px)<14&&y>py-8&&y<py+2);}

const GX_VOLC={x:116,y:50};
function volcBlocked(x,y){if(gxK!=='phil')return false;const dx=(x-GX_VOLC.x)/50,dy=(y-(GX_VOLC.y-6))/12;return dx*dx+dy*dy<1||y<GX_VOLC.y-4;}

const hubBg={};
function buildHubBg(k,col){
const c=document.createElement('canvas');c.width=GX_W+120;c.height=GX_H+30;const x0=c.getContext('2d'),keep=X;X=x0;x0.translate(60,10);const r=rng(k==='phil'?77:21);
try{
const lush=k==='phil',G1=lush?'#84bc52':col,G2=lush?'#4f9e43':shade(col,-.12),G3=lush?'#84bc52':shade(col,.1);
for(let y=-10;y<GX_H+20;y++)for(let x=-60;x<GX_W+60;x++){
if(hubShape(x,y,1)){let c1=G1;if(lush){const n=Math.sin(x*.31+y*.17)+Math.sin(x*.07-y*.23)*1.3+(r()-.5)*.8;c1=n>1.1?G3:n<-1.2?G2:(Math.floor((x*2+y)/3)%7===0?'#4f9e43':G1);}R(x,y,1,1,c1);}
else if(hubShape(x,y,1.1)){R(x,y,1,1,hubShape(x,y-2,1)?(lush?'#4f9e43':shade(col,-.12)):hubShape(x,y,1.06)?'#d9c4a3':'#dab78c');}
else if(hubShape(x,y,1.2))R(x,y,1,1,hubShape(x,y,1.15)?(lush?'#a8e0da':'#7fb2e8'):'#7fb2e8');
}
if(lush){

for(let i=0;i<120;i++){const a=i/120*6.283,f=.9+r()*.05,I=hubIsle(),m=1+.07*Math.sin(3*a+1)+.05*Math.sin(5*a+2)+.03*Math.sin(8*a+.5)+.02*Math.sin(11*a);
const x=Math.round(I.cx+Math.cos(a)*I.rx*f*m),y=Math.round(I.cy+Math.sin(a)*I.ry*f*m);if(y>I.cy+20&&Math.abs(x-116)<26)continue;if(y<I.cy-30&&Math.abs(x-116)<56)continue;
const s=2+Math.floor(r()*3);disc(x,y,s+1,'#2f7a3a');disc(x-1,y-1,s,r()<.5?'#4f9e43':'#4f9e43');R(x-1,y-s,2,1,'#7dc46c');
if(r()<.18){R(x,y-9,1,8,'#8a5a36');R(x-3,y-10,7,1,'#4f9e43');R(x-4,y-9,2,1,'#4f9e43');R(x+3,y-9,2,1,'#4f9e43');R(x-1,y-11,3,1,'#84bc52');}}

const hill=(cx,by,h,w,light,dark)=>{for(let y=by-h;y<=by;y++){const k2=(y-(by-h))/h,hw=Math.round(w*Math.pow(k2,.8));for(let x=cx-hw;x<=cx+hw;x++){const st=(Math.floor((x-cx)*1.5+y*.6)%6+6)%6;R(x,y,1,1,x<cx?(st===0?dark:light):(st===0?light:dark));}}};
hill(72,52,22,30,'#84bc52','#3c8a3a');hill(160,52,20,28,'#84bc52','#2f7a3a');
const vx=GX_VOLC.x,vb=GX_VOLC.y,vh=44;
for(let y=vb-vh;y<=vb;y++){const k2=(y-(vb-vh))/vh,hw=Math.round(8+52*Math.pow(k2,1.05));for(let x=vx-hw;x<=vx+hw;x++){
const st=(Math.floor((x-vx)*1.2+y*.5)%7+7)%7,rock=k2<.45+.08*Math.sin(x*.7),left=x<vx;
let c2=rock?(left?(st===0?'#9f9ca2':'#9f9ca2'):(st===0?'#9f9ca2':'#9f9ca2')):(left?(st===0?'#3c8a3a':st===3?'#84bc52':'#84bc52'):(st===0?'#84bc52':st===3?'#6f9474':'#3c8a3a'));R(x,y,1,1,c2);}}
R(vx-8,vb-vh,17,3,'#2d2d35');R(vx-6,vb-vh+1,13,1,'#5a3420');R(vx-3,vb-vh+1,6,1,'#d9483b');R(vx-4,vb-vh,9,1,'#2a2430');

for(let x=34;x<200;x+=5){const y=vb-1+Math.round(Math.sin(x*.5)*1.5);disc(x,y,3,'#2f7a3a');disc(x-1,y-1,2,'#4f9e43');}
}
}finally{X=keep;}
return c;
}
function drawHub(t,places,col){
if(!hubBg[gxK])hubBg[gxK]=buildHubBg(gxK,col);g.drawImage(hubBg[gxK],-60,-10);
if(gxK==='phil'){
for(let i=0;i<4;i++){const k=((t*.25+i/4)%1),x=GX_VOLC.x+Math.sin(t+i*2)*3+k*10,y=GX_VOLC.y-46-k*22;g.globalAlpha=.55*(1-k);disc(Math.round(x),Math.round(y),2+Math.round(k*4),'#eef3f2');}g.globalAlpha=1;}
{const I=hubIsle();for(let i=0;i<46;i++){const a=i/46*6.283+t*.04,m=1+.07*Math.sin(3*a+1)+.05*Math.sin(5*a+2)+.03*Math.sin(8*a+.5)+(gxK==='phil'?.02*Math.sin(11*a):0),f=1.11+.012*Math.sin(t*1.7+i*2.1);
const fx=I.cx+Math.cos(a)*I.rx*f*m,fy=I.cy+Math.sin(a)*I.ry*f*m;if(Math.abs(fx-116)<10&&fy>I.cy)continue;R(Math.round(fx),Math.round(fy),2,1,'#eef3f2');}}
const jy=hubIsle().jy;R(110,jy,12,34,'#bc966c');for(let y=jy+3;y<jy+34;y+=4)R(110,y,12,1,'#a06c48');if(!voyHidesBoat('hub',gxK))drawBoat(132,jy+32,col==='#8fd17c'?'#c9a6e8':'#ffd23f',t,col==='#8fd17c'?'raft':'sail');
const list=places.map(([k,x,y])=>({y,d:()=>drawPlace(k,x,y,t)}));if(voy)list.push({y:Math.max(av.y,voy.by),d:()=>drawVoyage(t)});gxPeople(t,list);
}

const GX_BMP={
bird:['#.....#','.#...#.','..###..','...#...'],
horse:['......##','.....###','#######.','########','.######.','.#.#.#.#','.#.#.#.#'],
tree:['..###..','.#####.','#######','.#####.','...#...','...#...'],
vase:['..##..','.####.','..##..','.####.','######','.####.','..##..'],
};
function bmp(k,x,y,s,col){const rows=GX_BMP[k],w=rows[0].length,h=rows.length,x0=Math.round(x-w*s/2),y0=Math.round(y-h*s);
rows.forEach((r,j)=>{for(let i=0;i<w;i++)if(r[i]==='#')R(x0+i*s,y0+j*s,s,s,col);});}


const GX={
phil:{t:'Island of Thought Experiments',hub:1,places:[['cave',58,90],['room',96,80],['cat',136,80],['mary',174,90],['tank',46,122],['veil',186,122],['ship',74,146],['beetle',158,146]],col:'#8fd17c',
start(){gxR='in';gxSay('Eight thought experiments. Walk in and try them out.');},
blocked(x,y){return hubBlocked(x,y,this.places);},
things(){return this.places.map(([k,x,y])=>({x,y:y+8,r:14,box:[x-16,y-26,x+16,y+12],p:'Enter '+GX[k].t,k:'E',a:()=>enterGx(k)})).concat([{x:116,y:hubIsle().jy+28,r:10,p:'Back to the big island',k:'↓',a:()=>gxSailHome()}]);},
update(){if(!voy&&av.y>hubIsle().jy+27)gxSailHome();},draw(t){drawHub(t,this.places,'#8fd17c');}},
econ:{t:'Economics Island',hub:1,places:[['pd',54,90],['sunk',116,72],['pa',178,90],['ci',78,128],['swan',154,128]],
start(){gxR='in';gxSay('Five ideas from economics that help in life too.');},
blocked(x,y){return hubBlocked(x,y,this.places);},
things(){return this.places.map(([k,x,y])=>({x,y:y+8,r:14,box:[x-16,y-26,x+16,y+12],p:'Enter '+GX[k].t,k:'E',a:()=>enterGx(k)})).concat([{x:116,y:hubIsle().jy+28,r:10,p:'Back to the big island',k:'↓',a:()=>gxSailHome()}]);},
update(){if(!voy&&av.y>hubIsle().jy+27)gxSailHome();},draw(t){drawHub(t,this.places,'#8fd17c');}},
cave:{t:'Plato’s Cave',in:'phil',
start(){gxR='in';gxStep=0;av.x=98;av.y=118;av.back=true;gxSay('Since birth you have sat chained in a cave. Shadows dance on the wall in front of you. To you, that is the whole world.\n\nTap anywhere or press E to turn around.');},
blocked(x,y){
if(gxR==='in'){if(gxStep===0)return true;
const floor=(x>14&&x<180&&y>90&&y<192)||(x>178&&x<206&&y>14&&y<192)||(x>160&&x<206&&y>150&&y<192);if(!floor)return true;
if(x>22&&x<166&&y>129&&y<140)return true;if(Math.hypot(x-94,(y-176)*1.4)<9)return true;
return [50,74,122,146].some(px=>Math.abs(x-px)<5&&y>112&&y<120);}
return x<8||x>GX_W-8||y<70||y>194||(x<70&&y>176);},
things(){if(gxR==='in'){if(gxStep===0)return [{x:98,y:118,r:40,p:'Turn around',k:'E',a:()=>gxCaveTurn()}];

const up={x:190,y:122,r:14,box:[172,10,210,192],p:'Follow the light',k:'↑',a:()=>{av.target={x:192,y:16,onArrive:()=>{if(gxR==='in')gxCaveOut();}};}};
return [{x:98,y:116,r:40,p:'Talk to the others',k:'E',a:()=>gxCaveTalk()},up];}
return [{x:116,y:190,r:12,p:'Back into the cave',k:'↓',a:()=>gxCaveIn()},{x:40,y:172,r:16,p:'Back to the island',k:'E',a:()=>gxBack()}];},
update(dt){
if(gxR==='in'){if(gxStep===0){av.back=true;av.target=null;}
if(gxStep===1&&gxT>5&&!gxSaid){gxSaid=1;gxSay('See the light at the top right? Follow the arrow through the passage outside.');}
if(gxStep===4&&gxSaid>=1&&gxT>3.5){gxStep=5;gxSayEnd('cave','Plato says: whoever comes back is not believed by the others.\n\nFollow the arrow up, the raft back to the island waits outside.');}
if(av.y<22&&av.x>176)gxCaveOut();}
else{if(gxBlind>0)gxBlind=Math.max(0,gxBlind-dt/5);
if(gxStep===2&&gxT>9){gxStep=3;gxT=0;gxSay('In the end you can even look at the sun. It is what makes everything else visible.\n\nFor Plato, it stands for the Good.');}
if(gxStep===3&&gxT>8){gxStep=3.5;gxSay('And the others down there? Go back into the cave (arrow) and tell them.');}}
},
draw(t){gxR==='in'?drawCaveIn(t):drawCaveOut(t);},
},
mary:{t:'Mary’s Room',in:'phil',
start(){gxR='in';gxStep=0;gxFact=0;gxColor=0;av.x=116;av.y=150;av.back=true;gxSay('You are Mary. You have never seen a colour. But you know everything physics knows about colour.');},
blocked(x,y){
if(gxR==='in'){if(!(x>30&&x<202&&y>62&&y<172))return !(x>108&&x<124&&y>=172&&y<186);
if(x>34&&x<66&&y>118&&y<160)return true;if(x>146&&x<196&&y>62&&y<74)return true;return false;}
return x<8||x>GX_W-8||y<84||y>194||(x<70&&y>176)||(Math.abs(x-116)<20&&y<100);},
things(){return gxR==='in'?[{x:66,y:66,r:18,p:'Read a book',k:'E',a:()=>gxMaryRead()},{x:170,y:78,r:16,p:'Look at the screen',k:'E',a:()=>gxSay('A tomato on the screen. Grey, of course, like everything here.')},{x:116,y:178,r:10,p:'Open the door',k:'↓',a:()=>gxMaryOut()}]
:[{x:116,y:102,r:10,p:'Back into the room',k:'↑',a:()=>gxMaryIn()},{x:40,y:172,r:16,p:'Back to the island',k:'E',a:()=>gxBack()}];},
update(dt){
if(gxR==='in'){if(av.y>181)gxMaryOut();}
else{gxColor=Math.min(1,gxColor+dt/2.5);if(gxColor>=1&&!gxAsked&&gxT>4){gxAsked=true;gxSay('Did you just learn something new?\n\nFrank Jackson said yes, in 1982. Then not all knowledge would be physical.');}
if(gxAsked===true&&gxT>12){gxAsked=2;gxSayEnd('mary','Physicalists like Daniel Dennett say: someone who truly knew everything would not be surprised.\n\nAnd Jackson later changed his own mind.');}}},
draw(t){gxR==='in'?drawMaryIn(t):drawMaryOut(t);},
},
pd:{t:'Prisoner’s Dilemma',in:'econ',
start(){gxR='in';pdRound=0;pdMe=0;pdKim=0;pdLast=null;pdShow=0;av.x=60;av.y=150;av.back=true;
gxSay('You and Kim got caught together. You sit in separate cells.\n\nBoth stay silent: 1 year each.\nOnly one betrays: they go free, the other gets 3.\nBoth betray: 2 each.\n\nTap the green button (stay silent) or the red one (betray).');},
blocked(x,y){return !(x>20&&x<104&&y>96&&y<180);},
things(){if(pdRound>=5)return [{x:84,y:174,r:12,p:'Again',k:'E',a:()=>GX.pd.start()},{x:40,y:174,r:10,p:'Back to the island',k:'↓',a:()=>gxBack()}];
return [{x:40,y:112,r:12,p:'Stay silent',k:'E',a:()=>pdPlay(0)},{x:84,y:112,r:12,p:'Betray Kim',k:'E',a:()=>pdPlay(1)},{x:40,y:174,r:10,p:'Back to the island',k:'↓',a:()=>gxBack()}];},
update(dt){if(pdShow>0)pdShow-=dt;},
draw(t){drawPd(t);},
},
sunk:{t:'Sunk Costs',in:'econ',
start(){gxR='in';gxStep=0;av.x=116;av.y=150;av.back=true;gxSay('You paid €15 for this film. After 20 minutes you realise: it is terribly boring.\n\nDo you stay in your seat or walk out?');},
blocked(x,y){if(gxR==='in')return !(x>24&&x<208&&y>96&&y<184)||(y>118&&y<124&&x>40&&x<192)||(y>146&&y<152&&x>40&&x<192);
return x<8||x>GX_W-8||y<84||y>194||(x<70&&y>176);},
things(){return gxR==='in'?[{x:116,y:132,r:12,p:'Stay seated',k:'E',a:()=>sunkStay()},{x:204,y:178,r:14,p:'Leave the cinema',k:'→',a:()=>sunkLeave()}]
:[{x:40,y:172,r:16,p:'Back to the island',k:'E',a:()=>gxBack()}];},
update(dt){if(gxR==='in'&&av.x>203&&av.y>170)sunkLeave();
if(gxStep===1&&gxT>6){gxStep=2;gxSay('The €15 is gone whether you stay or go. Now you are paying with your time as well.');}
if(gxR==='out'&&gxStep===3&&gxT>8){gxStep=4;gxSayEnd('sunk','The same goes for life: a degree, a job, a project.\n\nWhat you have already put in is no reason to keep going.');}},
draw(t){gxR==='in'?drawSunkIn(t):drawSunkOut(t);},
},
pa:{t:'Principal–Agent',in:'econ',
start(){gxR='in';gxStep=0;paPay='fix';paPl=[.9,.8,.7,.85,.75,.95];paA={x:110,y:120,tx:110,ty:120,nap:0};av.x=116;av.y=176;av.back=true;
gxSay('You hired a gardener. He gets a fixed wage, no matter how the flowers do.\n\nWatch him, then walk away.');},
blocked(x,y){return !(x>14&&x<218&&y>78&&y<192)||PA_PL.some(([px,py])=>Math.abs(x-px)<6&&Math.abs(y-py)<3);},
things(){return (gxStep===0?[{x:200,y:178,r:12,p:'Walk away',k:'E',a:()=>{av.target={x:206,y:184};}}]:[]).concat([{x:40,y:92,r:14,p:paPay==='fix'?'Change the contract: pay per bloom':'Change the contract: fixed wage',k:'E',a:()=>paSwitch()},{x:116,y:188,r:10,p:'Back to the island',k:'↓',a:()=>gxBack()}]);},
update(dt){paUpdate(dt);if(av.y>189)gxBack();},
draw(t){drawPa(t);},
},
};

const GX_HINT=/^(Tap|Follow|Go |Press|Watch|Look|Stay|Swap|Pick|Otherwise|Use the sign|Open)/;
function gxParas(s){const out=[];String(s).split('\n\n').forEach(p=>{
const lines=p.split('\n');const last=lines[lines.length-1];const sn=last.match(/[^.!?]+[.!?]+[“"]?\s*|[^.!?]+$/g)||[last];
let i=sn.length;while(i>0&&GX_HINT.test(sn[i-1].trim()))i--;
if(i<sn.length&&(i>0||lines.length>1)){lines[lines.length-1]=sn.slice(0,i).join('').trim();out.push({l:lines.filter(Boolean)});out.push({l:[sn.slice(i).join('').trim()],h:1});}
else out.push({l:lines,h:i===0&&sn.length&&GX_HINT.test(sn[0].trim())&&lines.length===1?1:0});});return out;}


const GX_PAGE=150;
let gxPages=[],gxPage=0;
function gxPaginate(s){const P=String(s).split('\n\n').filter(Boolean),out=[];let cur=[],n=0;
const flush=()=>{if(cur.length){out.push(cur.join('\n\n'));cur=[];n=0;}};
P.forEach(p=>{const L=p.replace(/\n/g,' ').length;
if(GX_HINT.test(p.trim())&&cur.length){cur.push(p);return;}
if(L>GX_PAGE+40&&!p.includes('\n')){flush();const sn=p.match(/[^.!?]+[.!?]+[“"]?\s*|[^.!?]+$/g)||[p];let c='';
sn.forEach(x=>{if(c&&(c+x).length>GX_PAGE){out.push(c.trim());c='';}c+=x;});if(c.trim())cur=[c.trim()],n=c.length;return;}
if(cur.length&&(n+L>GX_PAGE||cur.length>=2))flush();cur.push(p);n+=L;});
flush();return out.length?out:[''];}
function gxMoreLeft(){return gxPage<gxPages.length-1;}
function gxMore(){if(gxTyping){gxTypeFinish();return true;}if(!gxMoreLeft())return false;gxPage++;gxShow();try{Sfx.click(false);}catch(e){}return true;}
function gxShow(){const el=document.getElementById('gxL');if(!el)return;el.textContent='';
const pg=gxPages[gxPage];el.classList.toggle('ess',!!(pg&&typeof pg==='object'));
if(pg&&typeof pg==='object'){const lab=document.createElement('p');lab.className='lab';lab.textContent=pg.q?'Quintessence':'Context';el.appendChild(lab);
if(pg.q){const q=document.createElement('p');q.className='qs';q.textContent=pg.q;el.appendChild(q);}
else{const tl=document.createElement('div');tl.className='tl';const pos=gxEraPos(pg.yr),on=Math.min(GX_ERAS.length-1,Math.floor(pos*GX_ERAS.length));GX_ERAS.forEach(([n],i)=>{const s=document.createElement('span');s.textContent=n;if(i===on)s.className='on';tl.appendChild(s);});
const mk=document.createElement('i');mk.style.left=Math.round(pos*100)+'%';tl.appendChild(mk);el.appendChild(tl);
const w=document.createElement('p');w.className='who';w.textContent=pg.who;el.appendChild(w);const e=document.createElement('p');e.textContent=pg.e;el.appendChild(e);}
el.classList.toggle('more',gxMoreLeft());if(gxMoreLeft()){const m=document.createElement('p');m.className='mr';m.textContent='next '+(gxPage+1)+'/'+gxPages.length;el.appendChild(m);}gxDecorate(el,pg);return;}
gxParas(gxPages[gxPage]||'').forEach(p=>{const d=document.createElement('p');if(p.h)d.className='h';p.l.forEach((t,j)=>{if(j)d.appendChild(document.createElement('br'));d.appendChild(document.createTextNode(t));});el.appendChild(d);});
el.classList.toggle('more',gxMoreLeft());
if(gxMoreLeft()){const m=document.createElement('p');m.className='mr';m.textContent='next '+(gxPage+1)+'/'+gxPages.length;el.appendChild(m);}gxDecorate(el,gxPages[gxPage]);}

function gxDecorate(el,pg){const old=el.querySelector('canvas.pt');if(old)old.remove();const c=ptCanvas(ptFor(pg)),cv=document.createElement('canvas');cv.className='pt';cv.width=16;cv.height=16;cv.getContext('2d').drawImage(c,0,0);el.prepend(pxCanvas(cv));gxTypeStart(el);}
function gxSay(s){gxLine=s;gxPages=gxPaginate(s);gxPage=0;gxShow();}

const GX_ESS={
cave:{q:'What we take for reality may only be its shadow.',yr:-375,who:'Plato, The Republic, around 375 BC',e:'A cornerstone of Western philosophy: the difference between appearance and reality. It grew into Plato’s theory of Forms.'},
room:{q:'Following rules is not the same as understanding.',yr:1980,who:'John Searle, 1980',e:'Philosophy of mind in the computer age. A reply to the Turing test of 1950, and central to the debate about AI today.'},
mary:{q:'Knowing everything about something is not the same as experiencing it.',yr:1982,who:'Frank Jackson, 1982',e:'An argument against physicalism, the idea that everything is physics. Part of the great debate about consciousness.'},
tank:{q:'Only this is certain: whoever doubts is thinking. And whoever thinks exists.',yr:1641,who:'René Descartes, 1641; Hilary Putnam, 1981',e:'Modern philosophy begins with Descartes: first doubt, then certainty. Putnam brought the question into the age of brain science.'},
veil:{q:'Fair is what you would choose without knowing who you will be.',yr:1971,who:'John Rawls, A Theory of Justice, 1971',e:'It revived political philosophy. It stands in the social contract tradition of Hobbes, Locke and Rousseau.'},
ship:{q:'What makes you you may lie not in the material, but in how it hangs together.',yr:100,who:'Plutarch, around AD 100; Thomas Hobbes, 1655',e:'One of the oldest questions about identity. Today it is about us: does a person stay the same when everything about them is renewed?'},
beetle:{q:'Words mean what we use them for together, not what each of us has in our head.',yr:1953,who:'Ludwig Wittgenstein, Philosophical Investigations, 1953',e:'A turning point in the philosophy of language: meaning comes from use. A language only one person understands cannot exist.'},
cat:{q:'When many possibilities turn into one reality is still an open question.',yr:1935,who:'Erwin Schrödinger, 1935',e:'Physics meets philosophy: the dispute over how to interpret quantum mechanics. Einstein was on Schrödinger’s side.'},
pd:{q:'What is smart for each person alone can be bad for everyone together.',yr:1950,who:'Flood, Dresher and Tucker, 1950',e:'Where game theory meets everyday life. It explains arms races, price wars and why fighting climate change is so hard.'},
sunk:{q:'What is already gone should not decide. Only what is still to come.',yr:1980,who:'Richard Thaler and Daniel Kahneman, around 1980',e:'Behavioural economics: people often decide differently than classical economics assumes. Kahneman won the Nobel Prize for it in 2002.'},
ci:{q:'What grows on itself becomes huge over time. The key ingredient is time.',yr:1683,who:'Jacob Bernoulli, 1683',e:'Babylonian clay tablets from around 1700 BC already work with compound interest. Bernoulli found the number e this way. Today the idea is in every pension plan.'},
swan:{q:'Many confirmations prove nothing. A single counterexample can overturn everything.',yr:2007,who:'Nassim Taleb, The Black Swan, 2007',e:'The question is old: in 1748 David Hume doubted reasoning from the known to the unknown. Karl Popper turned it into the idea of falsification.'},
pa:{q:'Whoever works for you pursues their own goals, unless the incentives line up.',yr:1976,who:'Michael Jensen and William Meckling, 1976',e:'A basis of modern corporate governance. Adam Smith had the thought back in 1776: hired managers take less care of other people’s money.'},
};
const GX_ERAS=[['Ancient',-800,500],['Medieval',500,1500],['Early modern',1500,1800],['Modern',1800,1950],['Today',1950,2030]];
function gxSayEnd(k,s){gxSay(s);const E=GX_ESS[k];if(!E)return;

let tail=null;const last=gxPages[gxPages.length-1],ps=String(last).split('\n\n');
if(ps.length>1&&GX_HINT.test(ps[ps.length-1].trim())){tail=ps.pop();gxPages[gxPages.length-1]=ps.join('\n\n');}
gxPages.push({q:E.q},{e:E.e,yr:E.yr,who:E.who});if(tail)gxPages.push(tail);gxShow();}
function gxEraPos(y){for(let i=0;i<GX_ERAS.length;i++){const [,a,b]=GX_ERAS[i];if(y<b||i===GX_ERAS.length-1)return (i+clamp((y-a)/(b-a),0,1))/GX_ERAS.length;}return 1;}
function gxCaveTurn(){gxStep=1;gxT=0;gxSaid=0;av.back=false;try{Sfx.click();}catch(e){}gxSay('Behind you a fire is burning. People carry figures past it. The shadows were only images of them.');}
function drawGuide(x,y,t){const b=Math.round(Math.sin(t*5)*2.5);x=Math.round(x);y=Math.round(y)+b;

g.globalCompositeOperation='lighter';g.globalAlpha=.35+.15*Math.sin(t*5);disc(x,y-10,9,'#8a5a36');g.globalCompositeOperation='source-over';g.globalAlpha=1;
const rows=['..###..','..#a#..','..#a#..','..#a#..','###a###','#aaaaa#','.#aaa#.','..#a#..','...#...'];
rows.forEach((r,j)=>{for(let i=0;i<7;i++){const c=r[i];if(c==='.')continue;R(x-7+i*2,y-19+j*2,2,2,c==='a'?'#ffd23f':'#2a2430');}});
R(x-1,y-17,2,6,'#f6ead2');}
function gxCaveOut(){const again=gxStep>=5;gxR='out';gxStep=again?6:2;gxT=0;gxBlind=again?.4:1;av.x=116;av.y=180;av.back=true;av.target={x:116,y:160};try{Sfx.door(.5);}catch(e){}
gxSay(again?'Back in the light. The raft on the left takes you back to the island.':'The light is blinding. Bit by bit you make out the things themselves, not just their shadows.');}
function gxCaveIn(){gxR='in';gxStep=4;gxT=0;gxBlind=0;gxSaid=0;av.x=192;av.y=30;av.target={x:190,y:60};try{Sfx.door(.4);}catch(e){}gxSay('Down here you can hardly see a thing now. Your eyes are used to the light.');}
function gxCaveTalk(){const L=gxStep>=4?['“Nicer outside? You came back blind.”','“The shadows are real. What do you want?”','“Stay here. Outside it only hurts.”']:['“Shh. The bird is coming round again.”','“I bet the horse comes next.”'];
gxSay(L[(gxSaid++)%L.length]);if(gxSaid===1)gxT=0;}
const GX_FACTS=['Red light has a wavelength of around 700 nanometres.','In the retina, mostly the L-cones respond to it.','The signal travels along the optic nerve to the visual cortex.','You know every physical fact about colour. All of them.'];
function gxMaryRead(){gxSay(GX_FACTS[gxFact%GX_FACTS.length]);gxFact++;try{Sfx.click();}catch(e){}}
function gxMaryOut(){if(gxR!=='in')return;gxR='out';gxT=0;gxColor=0;av.x=116;av.y=108;av.back=false;av.target={x:116,y:130};try{Sfx.door(.5);}catch(e){}gxSay('For the first time, you see red.');}
function gxMaryIn(){gxR='in';gxT=0;av.x=116;av.y=166;av.back=true;av.target={x:116,y:150};try{Sfx.door(.4);}catch(e){}gxSay('Grey again. But now you know what red looks like.');}


const gxHud=document.createElement('div');gxHud.id='gxHud';gxHud.hidden=true;gxHud.innerHTML='<div class="gx1" id="gxT"></div><div class="gx2" id="gxL"></div>';document.body.appendChild(gxHud);
document.getElementById('gxL').addEventListener('pointerdown',e=>{if(gxTyping||gxMoreLeft()){e.stopPropagation();gxMore();}});


function enterGx(k){
if(!GX[k])return;const from=gxK;gxK=k;gxT=0;gxSaid=0;gxBlind=0;gxColor=1;gxAsked=false;gxStep=0;
scene='thought';gxOrigin();isleHud.hidden=true;worldEl.style.visibility='hidden';bJump.hidden=true;isleM.classList.remove('show');setPrompt(null);av.target=null;av.moving=false;
document.getElementById('gxT').textContent=GX[k].t;gxHud.hidden=false;GX[k].start(from);syncRoom();try{Sfx.door(.5);}catch(e){}
if(GX[k].hub){const pl=from&&GX[k].places.find(q=>q[0]===from);if(pl){av.x=pl[1];av.y=pl[2]+9;}else{const jy=hubIsle().jy;av.x=116;av.y=jy+22;av.target={x:116,y:jy-8};}av.back=!pl;}
}

function gxSailHome(){const k=gxK;if(!k||!GX[k].hub||voy)return;startVoyage({s:'hub',k},{s:'isle',k},()=>exitGx());}
function gxBack(){const h=gxK&&GX[gxK].in;if(h)enterGx(h);else exitGx();}
function exitGx(){
if(gxK&&GX[gxK].in){gxBack();return;}
const k=gxK;gxLeave();
scene='island';enterIsland();const d=GX_DOOR[k];if(d){av.x=d.x;av.y=d.y;av.target=null;av.back=false;}
}

function gxLeave(){gxHud.hidden=true;gxK=null;}
function exitGxAll(){const k=gxK&&(GX[gxK].in||gxK);gxLeave();scene='island';enterIsland();const d=GX_DOOR[k];if(d){av.x=d.x;av.y=d.y;av.target=null;}
}
function gxBlocked(x,y){return !gxK||GX[gxK].blocked(x,y);}
function gxNear(){if(!gxK)return null;let best=null,bd=1e9;for(const o of GX[gxK].things()){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<o.r&&d<bd){bd=d;best=o;}}return best;}
function gxUpdate(dt,t){
if(!gxK)return;if(!gxMoreLeft()&&!gxTyping)gxT+=dt;GX[gxK].update(dt);
const o=gxNear(),n=gxNext();
const tapKey=matchMedia('(pointer:coarse)').matches?'tap':'space';
if(gxMoreLeft()&&!av.moving)setPrompt('Read on',tapKey);else if(o&&!av.moving)setPrompt(o.p,o.k);else if(n.length===1&&!av.moving&&!av.target)setPrompt('Next: '+n[0].p,tapKey);else setPrompt(null);
{const ty=Math.round(innerHeight-Math.max(gxHud.offsetHeight+48,Math.round(gxOY*S-10)))+'px';if(gxHud.style.bottom!==ty)gxHud.style.bottom=ty;const lx=Math.round((innerWidth-gxHud.offsetWidth)/2)+'px';if(gxHud.style.left!==lx)gxHud.style.left=lx;}
}
function gxAct(){if(voy)return;if(gxMore())return;const o=gxNear(),n=gxNext();if(gxK==='cave'&&gxR==='in'&&gxStep===0){gxCaveTurn();return;}

if(n.length===1&&(!o||o.p!==n[0].p)){gxGoNext();return;}if(o)o.a();}

function gxNext(){const G=gxK&&GX[gxK];if(!G||!G.next)return [];const want=G.next()||[],ths=G.things();return want.map(w=>ths.find(o=>o.p.startsWith(w))).filter(Boolean);}
function gxGoNext(){const n=gxNext();if(n.length!==1)return false;if(av.target&&av.moving)return true;const o=n[0];if(Math.hypot(av.x-o.x,av.y-o.y)<o.r||o.r>200){o.a();return true;}av.target={x:o.x,y:o.y,onArrive:()=>o.a()};return true;}
function gxPointer(lx,ly){
if(!gxK)return;if(gxMore())return;
if(gxK==='cave'&&gxR==='in'&&gxStep===0){gxCaveTurn();return;}

for(const o of GX[gxK].things()){const b=o.box,hit=b?(lx>b[0]&&lx<b[2]&&ly>b[1]&&ly<b[3]):Math.hypot(lx-o.x,ly-o.y)<Math.max(12,o.r*.9);if(hit){const near=Math.hypot(av.x-o.x,av.y-o.y)<o.r;if(near){o.a();return;}av.target={x:o.x,y:o.y,onArrive:()=>o.a()};return;}}
if(gxGoNext())return;
let tx=lx,ty=ly;if(gxBlocked(tx,ty)){for(let k=1;k<=14;k++){const x=av.x+(lx-av.x)*(1-k/15),y=av.y+(ly-av.y)*(1-k/15);if(!gxBlocked(x,y)){tx=x;ty=y;break;}}}
av.target={x:tx,y:ty};
}


function gxPeers(){return livePeers().filter(p=>p.scene==='thought'&&(p.gr||'in')===gxR);}
let gxHideMe=false;
function gxPeople(t,list){
if(!gxHideMe&&!voy)list.push({y:av.y,d:()=>{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;drawAvatar(g,av.x,av.y,me().look,{pk:'me',pot:myPot(),run:rn,frame:fr,back:av.back,blink:(t%4)<.12,t});}});
gxPeers().forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?[1,0,2,0][Math.floor(t*8+p.x)%4]:0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
}
const GX_PRIS=[{x:50,l:{skin:'#eab892',hair:'short',hairColor:'#3b2a22',top:'#b5aa93',bottom:'pants',bottomColor:'#6e4632',acc:'none'}},{x:74,l:{skin:'#f7d3b5',hair:'long',hairColor:'#1d1a22',top:'#b5aa93',bottom:'skirt',bottomColor:'#6e4632',acc:'none'}},{x:122,l:{skin:'#cf9670',hair:'bun',hairColor:'#1d1a22',top:'#b5aa93',bottom:'pants',bottomColor:'#4a3830',acc:'none'}},{x:146,l:{skin:'#fde4d0',hair:'bob',hairColor:'#6b4430',top:'#b5aa93',bottom:'skirt',bottomColor:'#4a3830',acc:'none'}}];
const GX_CARRY=['bird','horse','tree','vase'];
function drawCaveIn(t){
R(0,0,GX_W,GX_H,'#1d1a22');
R(14,88,166,104,'#4a3830');R(178,14,28,178,'#4a3830');R(160,150,46,42,'#4a3830');
const r=rng(5);for(let i=0;i<120;i++){const x=Math.floor(r()*GX_W),y=Math.floor(r()*GX_H);R(x,y,2,1,'#3b2a22');}

R(16,28,150,56,'#6e4632');R(16,28,150,2,'#a06c48');R(16,82,150,2,'#4a3830');
g.save();g.beginPath();g.rect(16,30,150,52);g.clip();
const ph=(t*14)%180;GX_CARRY.forEach((k,i)=>{const cx=8+((ph+i*45)%180),sx=94+(cx-94)*1.05;bmp(k,sx,74,3,'rgba(26,18,16,.82)');});
g.restore();

for(let y=14;y<60;y++){const a=(1-(y-14)/46)*.9;g.globalAlpha=a;R(178,y,28,1,'#f7d3b5');}g.globalAlpha=1;
const list=[];
GX_PRIS.forEach(p=>list.push({y:118,d:()=>{drawAvatar(g,p.x,118,p.l,{back:true,t,shadow:false});R(p.x-4,117,9,1,'#9f9ca2');}}));

list.push({y:139,d:()=>{R(22,130,144,9,'#4a3830');R(22,130,144,2,'#6e4632');}});
GX_CARRY.forEach((k,i)=>{const cx=8+((ph+i*45)%180);if(cx<22||cx>166)return;const y=154;
list.push({y,d:()=>{drawAvatar(g,cx,y,{skin:'#cf9670',hair:'short',hairColor:'#2a2430',top:'#6e4632',bottom:'pants',bottomColor:'#4a3830',acc:'none'},{back:true,t,shadow:false,frame:[1,0,2,0][Math.floor(t*8+i)%4]});R(cx,y-44,1,18,'#6b4430');bmp(k,cx,y-42,1,'#c69f72');}});});
list.push({y:178,d:()=>{const f=Math.sin(t*12)*1.2;R(86,176,16,3,'#3b2a22');R(88,174,12,3,'#6b4430');
R(89,166-f,10,9+f,'#d9483b');R(91,162-f,6,8,'#f2a03a');R(93,160+f,3,6,'#f2d16b');}});
gxPeople(t,list);

g.globalCompositeOperation='multiply';g.fillStyle=gxStep>=4?'#2a2430':'#7a90c2';g.fillRect(-gxOX,-gxOY,W,H);
g.globalCompositeOperation='lighter';const fl=.85+.15*Math.sin(t*9);g.globalAlpha=.35*fl;disc(94,168,40,'#5a3420');g.globalAlpha=.3*fl;disc(94,168,22,'#8a5a36');g.globalAlpha=.25;disc(94,56,46,'#5a3420');
g.globalAlpha=.4;disc(192,18,16,'#8a5a36');g.globalCompositeOperation='source-over';g.globalAlpha=1;
}
function drawCaveOut(t){
for(let y=0;y<90;y++){const k=y/90;g.fillStyle='rgb('+Math.round(120+80*k)+','+Math.round(190+40*k)+',255)';g.fillRect(0,y,GX_W,1);}

const sx=190,sy=26;g.globalAlpha=.25;disc(sx,sy,18,'#f6ead2');g.globalAlpha=.5;disc(sx,sy,12,'#b8e0a8');g.globalAlpha=1;disc(sx,sy,8,'#f2d16b');disc(sx-2,sy-2,4,'#f6ead2');
R(0,70,GX_W,130,'#7dc46c');ell(60,72,70,8,'#8fd17c');ell(170,74,80,7,'#8fd17c');
const r=rng(9);for(let i=0;i<90;i++){const x=Math.floor(r()*GX_W),y=80+Math.floor(r()*110);R(x,y,1,2,'#82b05a');}
for(let i=0;i<14;i++){const x=Math.floor(r()*GX_W),y=90+Math.floor(r()*80);R(x,y,2,2,['#e8506c','#ffd23f','#ffffff'][i%3]);}
R(-gxOX,178,gxOX+70,H,'#4b9bd6');for(let i=0;i<6;i++)R(6+i*11,184+(i%2)*6,5,1,'#7fb2e8');
const list=[];
list.push({y:96,d:()=>{bmp('tree',60,96,5,'#3c8a3a');R(58,76,5,20,'#6e4632');}});
{const hx=150+Math.sin(t*.3)*20;list.push({y:132,d:()=>{bmp('horse',hx,132,3,'#8a5a36');R(Math.round(hx)+9,111,3,3,'#5a3420');}});}
list.push({y:190,d:()=>{ell(116,190,16,5,'#9f9ca2');ell(116,186,12,7,'#9f9ca2');R(110,182,12,9,'#1d1a22');}});
list.push({y:174,d:()=>drawBoat(40,180,'#c9a6e8',t,'raft')});
gxPeople(t,list);
[[0,40],[70,30],[130,46]].forEach(([o,y],i)=>{const x=((t*18+o)%(GX_W+20))-10;bmp('bird',x,y+Math.sin(t*3+i)*2,1+(i%2),'#2a2430');});
if(gxBlind>0){g.globalAlpha=Math.min(1,gxBlind*1.15);g.fillStyle='#fffdf7';g.fillRect(-gxOX,-gxOY,W,H);g.globalAlpha=1;}
}
function drawMaryIn(t){
R(0,0,GX_W,GX_H,'#b5aa93');
R(26,20,180,44,'#f6ead2');R(26,62,180,2,'#b5aa93');R(30,64,172,108,'#d9c4a3');for(let y=68;y<172;y+=8)R(30,y,172,1,'#b5aa93');

[[36,24],[66,24]].forEach(([x,y])=>{R(x,y,28,38,'#6e4632');for(let s=0;s<4;s++){R(x+2,y+3+s*9,24,7,'#5a3420');for(let b=0;b<6;b++)R(x+3+b*4,y+4+s*9,3,6,['#e8506c','#6fa6e3','#ffd23f','#4f9e43','#c9a6e8','#f2a03a'][(b+s)%6]);}});

R(146,62,50,12,'#a06c48');R(146,62,50,2,'#bc966c');R(160,40,26,20,'#2a2430');R(162,42,22,16,'#f6ead2');disc(173,51,5,'#d9483b');R(172,45,2,2,'#4f9e43');

R(34,118,32,42,'#eef3f2');R(34,118,32,8,'#ffffff');R(34,140,32,20,'#6fa6e3');ell(116,120,30,12,'#c9a6e8');ell(116,120,24,9,'#c9a6e8');
R(184,140,10,10,'#cf7652');disc(189,134,6,'#3c8a3a');
R(108,170,16,6,'#6e4632');R(110,171,12,4,'#5a3420');
const list=[];gxPeople(t,list);

g.globalCompositeOperation='saturation';g.fillStyle='#9f9ca2';g.fillRect(-gxOX,-gxOY,W,H);g.globalCompositeOperation='source-over';
}
function drawMaryOut(t){
for(let y=0;y<80;y++){const k=y/80;g.fillStyle='rgb('+Math.round(110+90*k)+','+Math.round(180+50*k)+',250)';g.fillRect(0,y,GX_W,1);}
R(0,76,GX_W,124,'#7dc46c');R(-gxOX,178,gxOX+70,H,'#4b9bd6');for(let i=0;i<6;i++)R(6+i*11,184+(i%2)*6,5,1,'#7fb2e8');

R(92,54,48,42,'#cfd6da');R(88,48,56,7,'#9f9ca2');R(108,74,16,22,'#4a3830');

const r=rng(4);for(let i=0;i<26;i++){const x=10+Math.floor(r()*212),y=110+Math.floor(r()*60);if(x<70&&y>168)continue;if(Math.abs(x-116)<14&&y<130)continue;R(x,y-3,1,3,'#4f9e43');R(x-1,y-5,3,2,'#d9483b');R(x,y-6,1,1,'#c96f6f');}
disc(190,74,18,'#3c8a3a');disc(180,66,10,'#7dc46c');R(188,88,4,14,'#6e4632');[[182,70],[194,64],[198,78],[186,80],[176,76]].forEach(([x,y])=>{R(x,y,3,3,'#d9483b');R(x,y,1,1,'#c96f6f');});
const list=[];
list.push({y:174,d:()=>drawBoat(40,180,'#c9a6e8',t,'paper')});
gxPeople(t,list);
if(gxColor<1){g.globalCompositeOperation='saturation';g.globalAlpha=1-gxColor;g.fillStyle='#9f9ca2';g.fillRect(-gxOX,-gxOY,W,H);g.globalCompositeOperation='source-over';g.globalAlpha=1;}
}


let pdRound=0,pdMe=0,pdKim=0,pdLast=null,pdShow=0,pdKimMove=0,pdMyMove=0;
const PD_Y=[[1,1],[3,0],[0,3],[2,2]];
function pdPlay(me){if(pdRound>=5)return;const kim=pdLast===null?0:pdLast;const y=PD_Y[me*2+kim];pdMe+=y[0];pdKim+=y[1];pdLast=me;pdRound++;pdShow=2.2;pdKimMove=kim;pdMyMove=me;try{Sfx.click();}catch(e){}
const w=['stay silent','betray'],wk=['stays silent','betrays'];
let s='Round '+pdRound+': You '+w[me]+', Kim '+wk[kim]+'. You get '+y[0]+(y[0]===1?' year':' years')+', Kim '+y[1]+'.';
if(pdRound>=5)s='Done. In total you got '+pdMe+' years, Kim '+pdKim+'.\n\nPlayed once, betrayal always pays. If you meet again, trust does better.\n\nKim simply does what you did the round before.';
if(pdRound>=5)gxSayEnd('pd',s);else gxSay(s);}
function drawPd(t){
R(0,0,GX_W,GX_H,'#2d2d35');
[[16,'#b5aa93'],[124,'#b5aa93']].forEach(([x,c])=>{R(x,92,92,92,c);for(let y=96;y<184;y+=8)R(x,y,92,1,shade(c,-.06));R(x,86,92,8,'#9f9ca2');});
R(108,86,16,98,'#2d2d35');for(let y=92;y<184;y+=6)R(110,y,12,1,'#4a3830');

[[40,'#4f9e43','Stay silent'],[84,'#d9483b','Betray']].forEach(([x,c],i)=>{R(x-6,98,12,10,'#2d2d35');R(x-4,100,8,6,c);if(pdShow>0&&pdMyMove===i)R(x-5,99,10,8,'rgba(255,255,255,.35)');});

if(pdShow>0){const c=pdKimMove?'#d9483b':'#4f9e43';R(158,98,24,10,'#2d2d35');R(160,100,20,6,c);}

for(let i=0;i<pdMe;i++)R(22+i*5,186,3,8,'#f6ead2');for(let i=0;i<pdKim;i++)R(130+i*5,186,3,8,'#f6ead2');
const list=[{y:150,d:()=>drawAvatar(g,170,150,{skin:'#cf9670',hair:'bun',hairColor:'#1d1a22',top:'#f2a03a',bottom:'pants',bottomColor:'#f2a03a',acc:'none'},{t,blink:(t%4)<.12})}];
gxPeople(t,list);
g.globalAlpha=.9;R(124,92,92,92,'rgba(20,17,26,.25)');g.globalAlpha=1;
}

function sunkStay(){if(gxStep>0)return;gxStep=1;gxT=0;av.x=116;av.y=134;av.back=true;gxSay('You stay in your seat, because otherwise the €15 would be wasted. The snail on the screen needs another 90 minutes.');}
function sunkLeave(){if(gxR!=='in')return;gxR='out';gxStep=3;gxT=0;av.x=116;av.y=120;av.back=false;av.target={x:116,y:140};try{Sfx.door(.5);}catch(e){}
gxSay('Outside the sun is shining. The money is spent; that is called a sunk cost.\n\nOnly what comes from now on should count.');}
function drawSunkIn(t){
R(0,0,GX_W,GX_H,'#1d1a22');R(24,96,184,88,'#2a2430');
R(30,14,172,70,'#2a2430');R(34,18,164,62,'#f6ead2');

const sx=50+((t*1.5)%120);R(34,64,164,16,'#b5aa93');ell(sx,62,6,5,'#8a5a36');ell(sx,62,3,2,'#6e4632');R(sx+4,64,8,3,'#dab78c');R(sx+10,58,1,6,'#dab78c');R(sx+12,58,1,6,'#dab78c');
for(let i=0;i<3;i++)R(40+i*60,24,30,1,'#b5aa93');
[120,148].forEach(y=>{for(let x=42;x<192;x+=12){R(x,y-4,10,6,'#c96f6f');R(x,y-6,10,2,'#c96f6f');}});
R(198,166,10,18,'#2f7a3a');R(200,168,6,4,'#8fd17c');
const list=[];[[54,120],[90,148],[150,120],[174,148]].forEach(([x,y],i)=>list.push({y,d:()=>drawAvatar(g,x,y,{skin:['#eab892','#f7d3b5','#cf9670','#fde4d0'][i],hair:['short','bob','bun','long'][i],hairColor:'#2a2430',top:'#2d2d35',bottom:'pants',bottomColor:'#2d2d35',acc:'none'},{back:true,t,shadow:false,blink:true})}));
gxPeople(t,list);
g.globalCompositeOperation='multiply';g.fillStyle='#7a90c2';g.fillRect(-gxOX,-gxOY,W,H);g.globalCompositeOperation='source-over';
}
function drawSunkOut(t){
for(let y=0;y<80;y++){const k=y/80;g.fillStyle='rgb('+Math.round(110+90*k)+','+Math.round(180+50*k)+',250)';g.fillRect(0,y,GX_W,1);}
disc(196,24,9,'#f2d16b');R(0,76,GX_W,124,'#7dc46c');R(-gxOX,178,gxOX+70,H,'#4b9bd6');
R(86,52,60,40,'#6e4632');R(84,46,64,8,'#2a2430');R(108,72,16,20,'#1d1a22');
R(170,110,26,4,'#6e4632');R(172,114,2,8,'#5a3420');R(192,114,2,8,'#5a3420');
R(30,100,20,16,'#ffd23f');R(28,96,24,5,'#e8506c');R(36,104,8,6,'#ffffff');
const list=[{y:174,d:()=>drawBoat(40,180,'#ffd23f',t,'raft')}];gxPeople(t,list);
}

const PA_PL=[[50,120],[82,120],[114,120],[146,120],[178,120],[82,152]];
let paPay='fix',paPl=[],paA={x:110,y:120,tx:110,ty:120,nap:0};
function paSwitch(){paPay=paPay==='fix'?'bloom':'fix';try{Sfx.click();}catch(e){}
(paPay==='bloom'?(x=>gxSayEnd('pa',x)):gxSay)(paPay==='bloom'?'Now he only earns when things bloom. His goals are your goals.\n\nIn life, notice what people are really rewarded for: bosses, consultants, agents.':'Fixed wage again. Let’s see what happens when you’re not looking.');}
function paUpdate(dt){
for(let i=0;i<paPl.length;i++)paPl[i]=Math.max(0,paPl[i]-dt*.035);
const watched=Math.hypot(av.x-paA.x,av.y-paA.y)<64,work=paPay==='bloom'||watched;
if(!work){paA.tx=196;paA.ty=96;}else{let k=0;paPl.forEach((v,i)=>{if(v<paPl[k])k=i;});paA.tx=PA_PL[k][0]+8;paA.ty=PA_PL[k][1]+2;
if(Math.hypot(paA.x-paA.tx,paA.y-paA.ty)<3)paPl[k]=Math.min(1,paPl[k]+dt*.6);}
const dx=paA.tx-paA.x,dy=paA.ty-paA.y,d=Math.hypot(dx,dy);paA.moving=d>1.5;if(paA.moving){paA.x+=dx/d*42*dt;paA.y+=dy/d*42*dt;}
paA.nap=!work&&!paA.moving;
if(gxStep===0&&paA.nap&&!watched){gxStep=1;gxT=0;}
if(gxStep===1&&gxT>2.5){gxStep=2;gxSay('As soon as you look away, he lies down. He knows more than you and wants something else than you.\n\nThat is the principal–agent problem.\n\nUse the sign on the left to change the contract.');}
}
function drawPa(t){
R(0,0,GX_W,GX_H,'#7dc46c');const r=rng(3);for(let i=0;i<80;i++){const x=Math.floor(r()*GX_W),y=Math.floor(r()*GX_H);R(x,y,1,2,'#7dc46c');}
R(0,0,GX_W,72,'#8fd17c');R(0,70,GX_W,4,'#4a7a32');R(110,186,12,14,'#dab78c');

R(39,74,2,18,'#6e4632');R(28,74,24,12,'#fffdf7');R(30,77,20,1,'#9f9ca2');R(30,80,14,1,'#9f9ca2');R(44,82,6,3,paPay==='fix'?'#9f9ca2':'#e8506c');

R(186,84,2,14,'#6e4632');R(212,84,2,14,'#6e4632');R(188,92,24,3,'#f2a03a');
const list=[];
PA_PL.forEach(([x,y],i)=>list.push({y,d:()=>{const v=paPl[i],h=Math.round(4+v*8),wilt=v<.3;R(x-4,y-1,9,3,'#6e4632');R(x,y-h,1,h,wilt?'#caa476':'#4f9e43');
if(v>.55){R(x-2,y-h-3,5,3,'#e8506c');R(x,y-h-2,1,1,'#ffd23f');}else if(!wilt)R(x-1,y-h-2,3,2,'#7dc46c');else R(x+1,y-h+1,2,1,'#caa476');
R(x-4,y+3,9,1,'#1f5a2e');R(x-4,y+3,Math.round(9*v),1,'#7fb2e8');}}));
list.push({y:paA.nap?93:paA.y,d:()=>{const L={skin:'#a06c48',hair:'short',hairColor:'#1d1a22',top:'#6fa6e3',bottom:'pants',bottomColor:'#6b4430',acc:'straw'};
if(paA.nap){drawAvatar(g,200,94,L,{sit:true,ride:true,shadow:false,blink:true,t});const z=Math.floor(t*2)%3;R(206+z*2,72-z*3,3,1,'#fffdf7');R(208+z*2,70-z*3,1,1,'#fffdf7');}
else drawAvatar(g,paA.x,paA.y,L,{frame:paA.moving?[1,0,2,0][Math.floor(t*8)%4]:0,can:!paA.moving,pour:!paA.moving,t});}});
gxPeople(t,list);
}

function gxEnv(){const k=gxK,r=gxR;
if(GX[k]&&GX[k].env)return GX[k].env();
if(GX[k]&&GX[k].hub)return {c:'#4b9bd6',water:1};
if(k==='cave'&&r==='in')return {c:'#1d1a22'};
if((k==='cave'||k==='mary'||k==='sunk')&&r==='out')return k==='cave'?{sky:[120,190,255,200,230,255,90],gy:70,gc:'#7dc46c'}:{sky:[110,180,250,200,230,250,80],gy:76,gc:'#7dc46c'};
if(k==='mary')return {c:'#b5aa93'};if(k==='pd')return {c:'#2d2d35'};if(k==='sunk')return {c:'#1d1a22'};
if(k==='pa')return {c:'#8fd17c',gy:72,gc:'#7dc46c'};return {c:'#1d1a22'};}
function paintEnv(e,ox,oy,t){
if(e.sky){const [a0,a1,a2,b0,b1,b2,hh]=e.sky;for(let y=0;y<H;y++){const ly=y-oy;if(e.gy!==undefined&&ly>=e.gy)break;const k=clamp(ly/hh,0,1);g.fillStyle='rgb('+Math.round(a0+(b0-a0)*k)+','+Math.round(a1+(b1-a1)*k)+','+Math.round(a2+(b2-a2)*k)+')';g.fillRect(0,y,W,1);}}
else{g.fillStyle=e.c;g.fillRect(0,0,W,H);}
if(e.gy!==undefined){g.fillStyle=e.gc;g.fillRect(0,oy+e.gy,W,H);}
if(e.water)for(let i=0;i<Math.floor(W*H/450);i++){const x=Math.floor((i*61.3+t*(3+i%3))%(W+8))-4,y=Math.floor((i*37.9)%H);if(Math.sin(t*1.3+i)>.2){g.fillStyle='#7fb2e8';g.fillRect(x,y,3,1);}}
}
function renderGx(t){
gxOrigin();
if(!gxK){g.fillStyle='#1d1a22';g.fillRect(0,0,W,H);return;}
paintEnv(gxEnv(),gxOX,gxOY,t);
g.save();g.translate(gxOX,gxOY);
GX[gxK].draw(t);

gxNext().forEach(o=>{if(Math.hypot(av.x-o.x,av.y-o.y)>=o.r||o.r>200)drawGuide(o.gx!==undefined?o.gx:o.x,o.gy!==undefined?o.gy:o.y-12,t);});
if(av.target){const tx=Math.round(av.target.x),ty=Math.round(av.target.y);R(tx-2,ty,1,1,'#ffffff');R(tx+2,ty,1,1,'#ffffff');R(tx,ty-1,1,1,'#ffffff');R(tx,ty+1,1,1,'#ffffff');}
g.restore();
placeTags(gxPeers(),(x,y)=>[(gxOX+x)*S,(gxOY+y)*S]);
}
