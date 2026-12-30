/* ================= Tiny Trail: as small as a ladybird through your own vegetable bed (Sisi, 30 Dec 2026) =================
   Her wish: "so bissel Mario Luigi Nintendo style mit Levels", then "Ja, erst 3 Level bauen". Our own art and characters. A run-and-jump game
   with one finger: you run by yourself, a tap jumps, holding jumps higher (arcHold). It lives in the arcade window (`full:true`) and is always
   in its state 'play'; its own phases are `ph`: map (the beanstalk), run, back (after a splash), fly (hanging on a dandelion seed, the way out).
   Nobody dies: a puddle carries you back a few steps, a bump makes you drop up to five seeds. Three ladybirds hide in each level.
   Closer to the games she means (Sisi, same night: "Nah dran an Mario?", "Jo" to two more things): clods of earth hanging from bent shoots, knocked open with
   your head, seeds fall out; the one with a sprout holds a leaf: you carry it on your back, hold in the air = glide. A bump costs the leaf instead of seeds.
   Levels are plain data (TY_LV). `tyStep` is all the physics and only touches the state it is given, in fixed steps of 1/60 s, so
   `node test/tiny_levels.js` can prove with the game's own rules that every level can be finished and every ladybird reached. Run it after any change to
   a level or to a number below. Kept: per level one number in the arcade row (`tya`, `tyb`, ...): 8 = finished, plus one bit per ladybird. */
const TY_RUN=80,TY_UP=205,TY_G=800,TY_GH=420,TY_HOP=225,TY_CARROT=322,TY_WATER=-13,TY_GLIDE=-46,TY_HEAD=30,TY_CLOD=[14,17];   // speeds and gravity in game pixels; GH = while you hold on the way up, HEAD = your height, CLOD = half its width and its height
const TY_PROP={pot:[34,26],pump:[72,38]};   // things to step on: width, height
/* w = time of day (BEE_SKIES), end = the big dandelion, g ground from..to (puddles between), p props, l leaves on stems [middle, height, width, sway up and down],
   c carrots (their green throws you up), m moles with a flowerpot on, k caterpillars [middle, how far], b ladybirds, s seeds [from x, h, to x, h, how many, bow], t signs,
   e clods of earth [middle, height of its underside, seeds inside; 0 = the leaf] */
const TY_LV=[
 {w:0,end:1800,g:[[0,430],[472,860],[906,1240],[1290,1920]],p:[['pot',290],['pump',610],['pot',1370],['pump',1450]],
  l:[[716,76,54],[1040,84,56],[1140,104,52],[1560,74,54]],c:[975],m:[1190,1680],k:[],b:[[722,96],[1150,126],[1722,98]],
  s:[[96,12,166,12,6,0],[262,40,318,40,4,0],[424,20,480,20,5,24],[590,54,630,54,4,0],[770,12,840,12,6,0],[855,20,912,20,5,24],[1018,98,1062,98,4,0],[1236,20,1296,20,5,26],[1362,42,1378,42,2,0],[1428,54,1472,54,4,0],[1540,90,1580,90,4,0],[1182,124,1312,52,8,0]],t:[[60,'Tap'],[226,'Hold']],e:[[140,54,3],[186,54,3],[530,54,4],[806,54,0]]},
 {w:1,end:2000,g:[[0,260],[590,850],[1130,1330],[1610,2120]],p:[['pot',650],['pump',1790]],
  l:[[292,12,46],[366,26,46],[440,38,46],[520,18,54],[800,84,54],[905,98,54],[1000,104,50],[885,10,48],[966,24,48],[1056,16,56],[1366,22,48,12],[1452,34,48,14],[1546,22,54,10],[1880,76,54]],
  c:[728],m:[1200,1270,1700],k:[],b:[[446,102],[1004,146],[1886,120]],
  s:[[110,12,200,12,7,0],[276,28,308,28,3,0],[350,42,382,42,3,0],[424,54,456,54,3,0],[504,34,536,34,3,0],[642,42,658,42,2,0],[784,98,816,98,3,0],[889,112,921,112,3,0],[870,26,900,26,3,0],[951,40,981,40,3,0],[1040,32,1072,32,3,0],[1190,64,1280,64,6,8],[1350,54,1382,54,3,0],[1436,68,1468,68,3,0],[1530,52,1562,52,3,0],[1768,54,1812,54,4,0]],t:[],e:[[136,54,3],[182,54,3],[1158,54,0],[1650,54,4],[1945,54,4]]},
 {w:2,end:2420,g:[[0,440],[490,880],[1210,1580],[1636,2540]],p:[['pump',760],['pump',1760],['pot',2010]],
  l:[[700,82,50],[920,34,46],[1000,50,46,16],[1084,62,46,14],[1166,34,54],[1340,84,52],[1430,106,50],[1520,122,46],[1850,72,56],[1940,96,50]],
  c:[1276],m:[560,630,1500,2230],k:[[250,26],[370,26],[1400,24],[2100,30],[2290,24]],b:[[706,128],[1090,132],[1526,144]],
  s:[[90,12,170,12,6,0],[230,46,390,46,8,10],[436,20,496,20,5,26],[545,62,645,62,6,8],[738,54,782,54,4,0],[906,50,934,50,3,0],[985,82,1015,82,3,0],[1069,94,1099,94,3,0],[1150,50,1182,50,3,0],[1322,98,1358,98,3,0],[1414,120,1446,120,3,0],[1574,20,1642,20,5,26],[1738,54,1782,54,4,0],[1834,88,1866,88,3,0],[1924,112,1956,112,3,0],[2080,46,2310,46,10,10],[1986,126,2060,85,5,0]],t:[],e:[[130,54,3],[176,54,3],[836,54,0],[1680,54,4],[2176,60,4]]}];
TY_LV.forEach(L=>{const on=x=>{const g=L.g.find(q=>x>=q[0]&&x<=q[1]);return g?0:TY_WATER;};
  L.sol=L.g.map(([a,b])=>({a,b,h:0,g:1})).concat(L.p.map(([k,x])=>({a:x-TY_PROP[k][0]/2+4,b:x+TY_PROP[k][0]/2-4,h:TY_PROP[k][1]})));
  L.seeds=L.s.flatMap(([a,h,b,k,n,up])=>Array.from({length:n},(_,i)=>{const f=n>1?i/(n-1):0;return [Math.round(a+(b-a)*f),Math.round(h+(k-h)*f+up*4*f*(1-f))];}));L.on=on;});
const tyLeafH=(l,t)=>l[1]+(l[3]?Math.sin(t*1.9+l[0])*l[3]:0),tyCatX=(k,t)=>k[0]+Math.sin(t*.9+k[0])*k[1];
const tyMoleUp=(s,x)=>s.x>x-125&&!(s.t<(s.duck[x]||0));
const tyNew=()=>({x:30,h:0,vy:0,t:0,on:1,coy:0,buf:0,free:0,kn:0,inv:0,safe:30,duck:{},br:0,wing:0,gl:0,ev:[]});
/* one step of 1/60 s: s = the runner (h = feet above the ground), press = just tapped, hold = finger down. What happened goes into s.ev */
function tyStep(L,s,press,hold){
  const dt=1/60,ev=s.ev=[],was=s.h;s.t+=dt;s.buf=press?.13:Math.max(0,s.buf-dt);s.coy=s.on?.09:Math.max(0,s.coy-dt);s.inv=Math.max(0,s.inv-dt);s.kn=Math.max(0,s.kn-dt);
  let v=s.kn>0?-70:TY_RUN,x=s.x+v*dt;s.wall=0;
  for(const q of L.sol){if(s.h>=q.h-4||x+5<=q.a||x-5>=q.b)continue;if(v>0&&s.x+5<=q.a+3){x=q.a-5;s.wall=1;}else if(v<0&&s.x-5>=q.b-3)x=q.b+5;}
  s.x=Math.max(8,x);
  if(s.buf>0&&s.coy>0&&s.kn<=0){s.vy=TY_UP;s.on=0;s.coy=s.buf=0;s.free=0;ev.push('jump');}
  s.vy=Math.max(-330,s.vy-(s.vy>0&&(s.free||hold)?s.free||TY_GH:TY_G)*dt);if(s.vy<=0)s.free=0;
  s.gl=s.wing&&hold&&s.vy<TY_GLIDE&&s.kn<=0?1:0;if(s.gl)s.vy=TY_GLIDE;
  s.h+=s.vy*dt;s.on=0;
  if(s.vy<=0){let top=-99;
    for(const q of L.sol)if(s.x+4>q.a&&s.x-4<q.b&&was>=q.h-4&&s.h<=q.h&&q.h>top){top=q.h;if(q.g&&s.x>q.a+14&&s.x<q.b-40)s.safe=s.x;}
    for(const l of L.l){const h=tyLeafH(l,s.t);if(Math.abs(s.x-l[0])<l[2]/2+2&&was>=h-3-(l[3]?1.5:0)&&s.h<=h+(l[3]&&s.leaf===l?1.5:0)&&h>top){top=h;s.leaf=l;}}
    L.e.forEach(([a,u],i)=>{const h=u+TY_CLOD[1];if(!(s.br>>i&1)&&Math.abs(s.x-a)<TY_CLOD[0]+3&&was>=h-3&&s.h<=h&&h>top)top=h;});
    if(top>-99){if(s.vy<-120)ev.push('land');s.h=top;s.vy=0;s.on=1;}else s.leaf=null;}
  L.e.forEach(([a,u,n],i)=>{if(s.br>>i&1||Math.abs(s.x-a)>TY_CLOD[0]+4||s.h+TY_HEAD<u||s.h>=u+TY_CLOD[1]-1)return;s.br|=1<<i;if(s.vy>0)s.vy=-20;s.free=0;if(!n)s.wing=1;ev.push('clod',i);});
  for(const c of L.c)if(Math.abs(s.x-c)<9&&s.h<12&&s.vy<=0){s.vy=TY_CARROT;s.free=520;s.on=0;ev.push('carrot',c);}
  const foe=(fx,r,top,id)=>{if(Math.abs(s.x-fx)>r||s.h>top+2)return;
    if(s.vy<0&&s.h>top-11){s.h=top;s.vy=TY_HOP;s.free=hold?420:640;s.on=0;s.duck[id]=s.t+1.4;ev.push('hop',id);}
    else if(s.inv<=0){s.inv=1.5;s.kn=.3;s.vy=110;s.free=0;s.on=0;ev.push(s.wing?'lose':'bump');s.wing=0;}};
  for(const m of L.m)if(tyMoleUp(s,m))foe(m,13,33,m);
  for(const k of L.k)if(!(s.t<(s.duck[k[0]]||0)))foe(tyCatX(k,s.t),13,13,k[0]);
  if(s.h<TY_WATER)ev.push('splash');
  if(s.x>=L.end-4)ev.push('end');
  return s;}

/* ---------- the drawings, made when the game is opened for the first time ---------- */
let TYA=null;
function tyArt(){if(TYA)return TYA;const r=beeR,IN=BEE_INK,A={};
  const bl=(x,cx,cy,rx,ry,T,cut)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++){const a=i/(rx+.35),b=j/(ry+.35),q=a*a+b*b;if(q>1||cut&&!cut(i,j))continue;const v=-a*.5-b*.62+Math.sqrt(1-q)*.42;r(x,cx+i,cy+j,1,1,T[v>.78?3:v>.18?2:v>-.34?1:0]);}};
  const LF=['#2f7a3a','#3c8a3a','#5c9a3c','#84bc52'],LL=['#3c8a3a','#5c9a3c','#7dc46c','#b8e0a8'],TER=['#8a5a36','#cf7652','#dfa868','#e9b9a9'],EA=['#5a3420','#6b4430','#8a5a36','#a06c48'],PK=['#eba3bb','#f4a7b9','#f7d3b5','#fde4d0'];
  A.bl=bl;A.TER=TER;A.LL=LL;A.LF=LF;
  A.seed=beeArt(9,11,x=>{bl(x,4,6,2,3,['#c69f72','#f2a03a','#ffd23f','#fffdf7']);r(x,4,1,1,2,'#ffd23f');});
  A.bug=[0,1].map(w=>beeArt(17,15,x=>{bl(x,7,8,5,4,['#b97a8c','#d9483b','#d9483b','#e8506c'],(i,j)=>j<=2);r(x,7,4,1,7,IN);r(x,4,6,2,2,IN);r(x,9,6,2,2,IN);r(x,5,9,1,1,IN);r(x,9,9,1,1,IN);bl(x,12,8,2,2,[IN,IN,IN,IN]);r(x,13,7,1,1,'#ffffff');[4,7,10].forEach(a=>r(x,a,11,1,1,IN));
    if(w)bl(x,4,3,3,2,['#cfd6da','#eef3f2','#ffffff','#ffffff']);}));
  const cv=beeCv(17,15),c=cv.getContext('2d');c.drawImage(A.bug[0],0,0);c.globalCompositeOperation='source-atop';r(c,0,0,17,15,'#d9c4a3');A.bugNo=cv;
  A.mound=beeArt(40,14,x=>bl(x,19,9,17,6,EA,(i,j)=>j<3));
  A.mole=beeArt(30,34,x=>{bl(x,14,23,9,10,['#3b2a22','#4a3830','#6b4430','#8a5a36']);
    r(x,8,22,2,2,IN);r(x,18,22,2,2,IN);r(x,8,22,1,1,'#ffffff');r(x,18,22,1,1,'#ffffff');bl(x,14,25,3,2,PK);r(x,13,28,3,1,IN);r(x,6,25,2,1,'#eba3bb');r(x,21,25,2,1,'#eba3bb');bl(x,4,30,3,3,PK);bl(x,24,30,3,3,PK);
    for(let j=0;j<12;j++){const w=6+Math.round(j*.3);r(x,14-w,3+j,w*2+1,1,TER[1]);r(x,14-w,3+j,3,1,TER[2]);r(x,12+w,3+j,3,1,TER[0]);}r(x,3,14,23,4,TER[1]);r(x,3,14,23,1,TER[3]);r(x,3,17,23,1,TER[0]);r(x,12,2,5,1,TER[0]);});
  A.cat=[0,1].map(f=>beeArt(38,20,x=>{const T=['#5c9a3c','#84bc52','#8fd17c','#b8e0a8'];[4,10,16,22].forEach((a,i)=>bl(x,a,12-((i+f)%2?2:0),4,4,T));bl(x,29,9,5,5,['#cf7652','#f2a03a','#ffd23f','#f6ead2']);[4,10,16,22].forEach((a,i)=>r(x,a,17-((i+f)%2?2:0),1,1+((i+f)%2?1:0),IN));
    r(x,28,8,2,2,IN);r(x,32,8,1,2,IN);r(x,28,8,1,1,'#ffffff');r(x,30,12,2,1,IN);r(x,27,2,1,2,IN);r(x,31,2,1,2,IN);}));
  A.catFlat=beeArt(38,10,x=>{[4,10,16,22].forEach(a=>bl(x,a,6,4,2,['#5c9a3c','#84bc52','#8fd17c','#b8e0a8']));bl(x,29,5,5,3,['#cf7652','#f2a03a','#ffd23f','#f6ead2']);r(x,27,5,2,1,IN);r(x,31,5,2,1,IN);});
  A.pump=beeArt(76,58,x=>{[[12,11],[63,11],[23,14],[52,14],[37,16]].forEach(([a,w])=>{bl(x,a,35,w,20,['#cf7652','#f2a03a','#f2a03a','#f2d16b']);for(let j=-19;j<=19;j++){const q=Math.round(w*Math.sqrt(1-(j/20.4)**2));r(x,a+q,35+j,1,1,'#cf7652');r(x,a-q,35+j,1,1,'#cf7652');}});
    r(x,35,5,6,11,'#5c9a3c');r(x,35,5,2,11,'#84bc52');r(x,39,5,2,11,'#3c8a3a');r(x,40,4,5,4,'#5c9a3c');r(x,32,14,12,3,'#3c8a3a');});
  A.pot=beeArt(38,30,x=>{for(let j=0;j<19;j++){const w=11+Math.round(j*.2);r(x,18-w,2+j,w*2+1,1,TER[1]);r(x,18-w,2+j,5,1,TER[2]);r(x,16+w,2+j,3,1,TER[0]);}r(x,7,1,23,2,TER[3]);r(x,2,20,33,7,TER[1]);r(x,2,20,33,2,TER[3]);r(x,2,25,33,2,TER[0]);r(x,2,22,6,3,TER[2]);});
  A.leaf=w=>A['l'+w]||(A['l'+w]=beeArt(w+4,16,x=>{const m=w/2;for(let i=0;i<w;i++){const k=Math.sqrt(Math.max(0,1-((i-m+.5)/m)**2)),h=Math.round(k*9);r(x,2+i,2,1,1+h,LL[1]);r(x,2+i,2,1,Math.min(3,1+h),LL[2]);r(x,2+i,2,1,1,LL[3]);if(h>4)r(x,2+i,h+1,1,2,LL[0]);}r(x,8,6,w-12,1,LL[0]);}));
  A.stem=beeArt(9,250,x=>{for(let y=0;y<248;y++){const a=3+Math.round(1.4*Math.sin(y/17));r(x,a,1+y,3,1,'#5c9a3c');r(x,a,1+y,1,1,'#8fd17c');r(x,a+2,1+y,1,1,'#3c8a3a');}});
  A.tuft=beeArt(36,34,x=>{[[-12,14],[-6,6],[0,2],[7,7],[12,15]].forEach(([a,t])=>{for(let k=0;k<=1;k+=.04)r(x,17+a*k*k**.3,32-(32-t)*k,2,2,'#3c8a3a');bl(x,17+a,t+2,4,4,LL);bl(x,17+Math.round(a*.7),t+9,3,3,LF);});});
  A.carrot=beeArt(26,64,x=>{for(let j=0;j<60;j++){const w=Math.max(0,Math.round(10*Math.sqrt(1-(j/61)**1.7)));r(x,12-w,2+j,w*2+1,1,'#f2a03a');r(x,12-w,2+j,Math.max(1,w*.6),1,j<38?'#f2d16b':'#f2a03a');r(x,12+Math.round(w*.5),2+j,w-Math.round(w*.5)+1,1,'#cf7652');}[12,22,33,45].forEach((j,i)=>r(x,i%2?13:5,j,6,1,'#cf7652'));});
  A.worm=beeArt(30,16,x=>{for(let i=0;i<24;i++){const y=8+Math.round(Math.sin(i/24*6.28)*3);r(x,2+i,y,2,4,'#eba3bb');r(x,2+i,y,2,1,'#f7d3b5');if(i%5===4)r(x,2+i,y,1,4,'#b97a8c');}r(x,25,6,1,2,IN);});
  A.clod=[0,1].map(l=>beeArt(34,46,x=>{r(x,15,20,2,8,'#a06c48');[9,22].forEach((a,i)=>{r(x,a,39,1,5,'#a06c48');r(x,a+(i?1:-1),42,1,2,'#a06c48');});bl(x,16,33,13,8,EA);bl(x,8,34,6,6,EA);bl(x,24,34,6,6,EA);bl(x,16,31,9,5,EA);r(x,10,37,2,2,'#5a3420');r(x,21,38,3,2,'#5a3420');
    if(l){bl(x,10,34,4,2,LL);bl(x,22,34,4,2,LL);bl(x,16,30,2,3,LL);r(x,15,33,2,8,'#5c9a3c');}else [[8,33],[16,30],[23,35]].forEach(([a,b])=>{r(x,a,b,2,3,'#ffd23f');r(x,a,b,1,1,'#fffdf7');});}));
  A.hook=u=>A['h'+u]||(A['h'+u]=beeArt(44,u+38,x=>{const H=u+36;for(let k=0;k<=1;k+=.004){const e=k<.72?k/.72:1,q=k<.72?0:(k-.72)/.28,a=4+e*e*6+Math.sin(q*1.57)*18+(q>.8?(q-.8)*15:0),y=H-e*(H-14)-Math.sin(q*2.5)*11;r(x,a,y,3-(q>.5),3-(q>.5),'#5c9a3c');r(x,a,y,1,1,'#8fd17c');}bl(x,8,Math.round(H*.55),5,2,LL);}));   // a bent shoot, the clod hangs from its tip
  A.glide=beeArt(48,20,x=>{for(let i=0;i<42;i++){const k=i/41,h=Math.round(Math.sin(Math.min(1,k*1.03)*3.05)**.7*7),y=12-Math.round(Math.sin(k*3.14)*4);r(x,3+i,y-h,1,h+3,LL[1]);r(x,3+i,y-h,1,Math.max(1,Math.round(h*.6)),LL[2]);r(x,3+i,y-h,1,1,LL[3]);r(x,3+i,y+2,1,1,LL[0]);if(i%8===6&&h>3)r(x,3+i,y-h+2,1,h-1,LL[1]);}});
  A.back=beeArt(15,24,x=>{bl(x,7,10,5,8,LL);r(x,7,4,1,17,LL[0]);});
  A.stones=[[6,4],[8,5],[4,3]].map(([w,h])=>beeArt(w*2+5,h*2+5,x=>bl(x,w+2,h+2,w,h,['#9f9ca2','#b5aa93','#cfd6da','#eef3f2'])));
  A.umb=beeArt(41,24,x=>{const s=17;for(let i=-s;i<=s;i++){const h=Math.round(Math.sqrt(s*s-i*i)*.72);if(h<1)continue;r(x,20+i,20-h,1,h,i<-3?'#ffffff':'#eef3f2');if((i+s)%5===4&&h>3)r(x,20+i,22-h,1,h-2,'#cfd6da');}});
  /* the big dandelion at the end */
  {const c=beeCv(80,190),x=c.getContext('2d');for(let y=0;y<150;y++){const a=39+Math.round(2*Math.sin(y/30));r(x,a-1,40+y,5,1,IN);r(x,a,40+y,3,1,'#5c9a3c');r(x,a,40+y,1,1,'#8fd17c');}
    const pts=Array.from({length:44},(_,k)=>{const a=k*2.4,R0=9+Math.sqrt(k)*4;return [40+Math.cos(a)*R0,38+Math.sin(a)*R0,a,R0];});
    pts.forEach(([,,a,R0])=>{for(let d=6;d<R0;d+=2)r(x,40+Math.cos(a)*d,38+Math.sin(a)*d,1,1,'#cfd6da');});pts.forEach(([a,b])=>{a=Math.round(a);b=Math.round(b);r(x,a-2,b,5,1,'#fffdf7');r(x,a,b-2,1,5,'#fffdf7');r(x,a-1,b-1,3,3,'#ffffff');});
    x.drawImage(beeArt(17,17,q=>bl(q,8,8,6,6,['#6b4430','#8a5a36','#a06c48','#c69f72'])),32,30);A.clock=c;}
  /* far behind: the bed's log fence and huge leaves, as they look from down here */
  A.fence=beeStrip(184,110,x=>{[20,112].forEach(a=>{r(x,a-9,4,18,106,'#bc966c');r(x,a-9,4,5,106,'#caa476');r(x,a+6,4,3,106,'#a06c48');r(x,a-9,2,18,3,'#dab78c');});[20,60].forEach(y=>{r(x,0,y,184,15,'#caa476');r(x,0,y,184,4,'#dab78c');r(x,0,y+12,184,3,'#a06c48');});});
  A.big=BEE_SKIES.map(P=>beeStrip(260,112,x=>{const C=[P.tree[1],P.tree[0]];[[60,1.15],[190,.85]].forEach(([a,s])=>{for(const [d,l,w] of [[-1,.8,9],[-.45,1.1,11],[.1,1.25,12],[.6,1,10],[1.05,.7,8]])for(let k=0;k<=1;k+=.008){const q=Math.sin(k*3.05)**.7*w*s*(.4+k*.6),X0=a+d*34*s*k**1.4,Y=112-l*78*s*k+k**3*18*s*Math.abs(d);r(x,X0-q/2,Y,q,2,C[0]);r(x,X0-1,Y,2,2,C[1]);}});}));
  /* the beanstalk's things */
  A.mapPot=beeArt(56,40,x=>{for(let j=0;j<26;j++){const q=21-Math.round(j*.28);r(x,27-q,11+j,q*2+1,1,TER[1]);r(x,27-q,11+j,8,1,TER[2]);r(x,21+q,11+j,7,1,TER[0]);}r(x,3,3,49,9,TER[1]);r(x,3,3,49,2,TER[3]);r(x,3,10,49,2,TER[0]);r(x,3,3,10,9,TER[2]);});
  A.mapLeaf=beeArt(74,40,x=>{for(let i=0;i<68;i++){const k=i/67,h=Math.round(Math.sin(Math.min(1,k*1.02)*3.1)**.62*16),y=20-Math.round(Math.sin(k*2.2)*3);r(x,3+i,y-h,1,h*2+1,LL[1]);r(x,3+i,y-h,1,Math.round(h*.9),LL[2]);if(h>2)r(x,3+i,y-h,1,2,LL[3]);r(x,3+i,y+h-1,1,2,LL[0]);}});
  A.bud=beeArt(26,30,x=>{bl(x,12,13,6,9,LL);r(x,12,5,1,17,'#5c9a3c');bl(x,6,20,4,4,LF);bl(x,19,20,4,4,LF);});
  A.sign=w=>beeArt(w+4,34,x=>{r(x,w/2,16,4,16,'#8a5a36');r(x,w/2,16,1,16,'#a06c48');r(x,2,2,w,15,'#dab78c');r(x,2,2,w,2,'#f6ead2');r(x,2,15,w,2,'#bc966c');});
  return TYA=A;}
/* a word in hard pixels, kept; ol = with an ink rim */
let tyWords={};
function tyWord(s,size,col,ol){const k=s+size+col+ol;if(tyWords[k])return tyWords[k];const c=beeCv(size*s.length+12,size*2),q=c.getContext('2d',{willReadFrequently:true});q.font=/^[+\d]+$/.test(s)?size+'px Silkscreen':'600 '+size+'px "Pixelify Sans"';q.textBaseline='top';q.fillStyle='#000000';q.fillText(s,4,4);
  const w=Math.ceil(q.measureText(s).width)+8,h=size*2,d=q.getImageData(0,0,w,h).data,on=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&d[(b*w+a)*4+3]>120,o=beeCv(w,h),x=o.getContext('2d');
  for(let b=0;b<h;b++)for(let a=0;a<w;a++)if(on(a,b))beeR(x,a,b,1,1,col);else if(ol&&(on(a-1,b)||on(a+1,b)||on(a,b-1)||on(a,b+1)||on(a,b-2)))beeR(x,a,b,1,1,BEE_INK);
  return tyWords[k]=o;}
const tyPut=(x,s,cx,y,size,col,ol)=>{const c=tyWord(s,size,col,ol);x.drawImage(c,Math.round(cx-c.width/2),Math.round(y));};

const tyKey=i=>'ty'+'abcdefghijkl'[i],tyGot=i=>arcBest(tyKey(i)),tyDone=i=>tyGot(i)>=8;
const tyOpenTo=()=>{let n=0;while(n<TY_LV.length&&tyDone(n))n++;return Math.min(n,TY_LV.length-1);};   // the newest leaf

const TINY={
  full:true,ownHud:true,quiet:true,minW:195,minH:300,W:195,H:422,sat:0,sab:0,ph:'map',lv:0,hud(){},board(){},
  size(W,H,sat,sab){if(W===this.W&&H===this.H&&sat===this.sat&&this.gy)return;this.W=W;this.H=H;this.sat=sat;this.sab=sab||0;this.gy=H-clamp(Math.round(H*.24),64,110);this.worlds={};this.base={};},
  reset(){this.clock=0;this.acc=0;this.bits=[];},
  opened(){arcMe();this.ph='map';this.lv=tyOpenTo();this.grow=1;tyWords={};if(document.fonts&&document.fonts.load)Promise.all([document.fonts.load('600 30px "Pixelify Sans"'),document.fonts.load('16px Silkscreen')]).then(()=>{tyWords={};this.base={};}).catch(()=>{});arcStart();},
  leave(){if(this.ph==='map')return false;this.toMap();return true;},   // the × leads out of a level first, then out of the game
  toMap(){this.ph='map';this.phT=0;arcHold=false;},
  start(i){this.lv=i;this.ph='run';this.phT=0;this.s=tyNew();this.L=TY_LV[i];this.got=new Set();this.bugs=0;this.n=0;this.follow=[];this.bits=[];this.press=false;this.acc=0;this.squash={};arcHold=false;try{Sfx.pluck();}catch(e){}},
  /* ---------- input ---------- */
  tap(x,y){if(this.ph==='map'){if(x===undefined){this.start(this.lv);return;}
      const i=this.leaves().findIndex(q=>Math.abs(x-q.cx)<42&&Math.abs(y-q.y)<24);if(i>=0)this.start(i);return;}
    if(this.ph==='run')this.press=true;else if(this.ph==='fly'&&this.phT>1.4)this.landed();},
  key(e){if(this.ph==='map'){const d={ArrowUp:1,ArrowRight:1,w:1,d:1,ArrowDown:-1,ArrowLeft:-1,s:-1,a:-1}[e.key];if(d){this.lv=clamp(this.lv+d,0,tyOpenTo());return true;}if(e.key==='Enter'){this.start(this.lv);return true;}}return false;},
  /* ---------- playing ---------- */
  step(dt){this.clock+=dt;this.phT=(this.phT||0)+dt;this.bits=this.bits.filter(b=>{b.t-=dt;b.vy+=(b.g===undefined?160:b.g)*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;return b.t>0;});
    if(this.ph==='map'){this.grow=Math.min(1,(this.grow===undefined?1:this.grow)+dt/1.1);return true;}
    if(this.ph==='back'){if(this.phT>.75){this.ph='run';this.s.inv=1.2;}return true;}
    if(this.ph==='fly'){this.s.x+=22*dt;this.s.h+=Math.min(46,this.phT*60)*dt;if(this.phT>3.6)this.landed();return true;}
    this.acc=Math.min(.1,this.acc+dt);while(this.acc>=1/60&&this.ph==='run'){this.acc-=1/60;tyStep(this.L,this.s,this.press,arcHold);this.press=false;this.after();}
    return true;},
  after(){const s=this.s,L=this.L,E=s.ev;
    E.forEach((e,i)=>{
      if(e==='jump'){this.puff(s.x-4,2,['#dab78c','#c69f72'],3,s.h);this.snd('hop');}
      if(e==='land')this.puff(s.x,2,['#dab78c','#c69f72'],3,s.h);
      if(e==='carrot'){this.squash[E[i+1]]=this.clock;this.puff(s.x,16,['#8fd17c','#5c9a3c'],7,0);buzz('tap');this.snd('boing',1);}
      if(e==='hop'){this.puff(s.x,4,['#ffd23f','#fffdf7'],6,s.h);buzz('tap');this.snd('boing',.6);}
      if(e==='bump')this.spill();
      if(e==='lose'){this.bits.push({x:s.x,y:-(s.h+20),vx:-40,vy:-60,t:.9,g:60,c:'#7dc46c',b:5});buzz('double');this.snd('drop');}
      if(e==='clod'){const [a,u,n]=L.e[E[i+1]];this.puff(a,8,['#8a5a36','#6b4430','#a06c48'],12,u);buzz('tap');
        if(n){this.n+=n;for(let k=0;k<n;k++)this.bits.push({x:a,y:-(u+14),vx:(k-(n-1)/2)*20,vy:-85-k%2*14,t:.65,c:'#ffd23f',b:3});this.snd('drop');try{Sfx.harvest(3);}catch(q){}}
        else{this.puff(a,10,['#7dc46c','#b8e0a8'],8,u);this.snd('magic');}}
      if(e==='splash'){this.puff(s.x,4,['#9fc4ef','#ffffff','#4b9bd6'],12,TY_WATER);this.snd('splash');this.spill(1);this.ph='back';this.phT=0;s.x=s.safe;s.h=0;s.vy=0;s.on=1;s.kn=0;s.buf=0;s.leaf=null;arcHold=false;}
      if(e==='end')this.finish();});
    if(this.ph!=='run')return;
    L.seeds.forEach(([a,h],i)=>{if(!this.got.has(i)&&Math.abs(a-s.x)<11&&h>s.h-7&&h<s.h+29){this.got.add(i);this.n++;this.puff(a,0,['#ffd23f','#fffdf7'],4,h);try{Sfx.harvest(Math.min(6,this.n%7));}catch(e){}}});
    L.b.forEach(([a,h],i)=>{if(!(this.bugs>>i&1)&&Math.abs(a-s.x)<15&&h>s.h-9&&h<s.h+32){this.bugs|=1<<i;this.follow.push({x:a,h});this.puff(a,0,['#e8506c','#f4a7b9','#ffffff'],10,h);buzz('win');this.snd('yay',.6);}});
    this.follow.forEach((f,i)=>{const p=i?this.follow[i-1]:{x:s.x,h:s.h+16},k=.13;f.x+=(p.x-14-f.x)*k;f.h+=(p.h+(i?0:4)-f.h)*k;});},
  spill(quiet){const n=Math.min(5,this.n),s=this.s;this.n-=n;for(let i=0;i<n;i++)this.bits.push({x:s.x,y:-(s.h+14),vx:(i-2)*26,vy:-90-i*7,t:.8,c:'#ffd23f',b:3});if(!quiet){buzz('double');this.snd('drop');}},
  snd(k,v){try{Sfx[k](v);}catch(e){}},
  puff(x,y,C,n,h){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+i;this.bits.push({x,y:-(h||0)-y,vx:Math.cos(a)*34,vy:Math.sin(a)*30-18,t:.3+(i%3)*.08,c:C[i%C.length],b:2});}},
  finish(){this.ph='fly';this.phT=0;arcHold=false;const i=this.lv,old=tyGot(i),v=8|old|this.bugs;this.first=old<8;if(v>old)arcRecord(tyKey(i),v);this.coins=arcCoins(this.n);buzz('win');this.snd('yay');this.puff(this.L.end,20,['#ffffff','#fffdf7','#eef3f2'],16,90);},
  landed(){const was=this.lv;this.toMap();if(this.first&&was<TY_LV.length-1){this.lv=was+1;this.grow=0;this.snd('magic');}},

  /* ---------- drawing ---------- */
  world(m){return this.worlds[m]||(this.worlds[m]=beeWorld(m,this.W,this.gy+BEE_GROUND,this.sat));},
  /* everything in a level that never moves, painted once: soil, puddles, props, carrots in the earth, grass */
  ground(i){if(this.base[i])return this.base[i];const L=TY_LV[i],A=tyArt(),dep=this.H-this.gy,W0=Math.max(L.end+120,this.W),up=60,r=beeR;
    const c=beeStrip(W0,up+dep,x=>{x.translate(0,up);const q=rng(i*7+4),G=L.g.map(g=>g.slice());G[G.length-1][1]=W0;
      r(x,0,TY_WATER*-1,W0,dep,'#4b9bd6');r(x,0,-TY_WATER+12,W0,dep,'#4796a8');r(x,0,-TY_WATER+34,W0,dep,'#2f7590');r(x,0,-TY_WATER,W0,1,'#9fc4ef');
      G.forEach(([a,b],n)=>{r(x,a,0,b-a,dep,'#6b4430');for(let u=a;u<b;){const w=9+Math.floor(q()*12);r(x,u,0,Math.min(w,b-u),6+Math.floor(q()*3),'#8a5a36');u+=w;}
        for(let u=a;u<b;u++){r(x,u,38+Math.round(3*Math.sin(u/11)+2*Math.sin(u/5+1)),1,dep,'#5a3420');r(x,u,74+Math.round(3*Math.sin(u/13+2)),1,dep,'#4a3830');}
        r(x,a,-2,b-a,5,'#5c9a3c');r(x,a,-2,b-a,2,'#8fd17c');r(x,a,-3,b-a,1,BEE_INK);for(let u=a;u<b-3;u+=5+Math.floor(q()*6))r(x,u,3,3,2,'#5c9a3c');
        if(n)r(x,a-1,-2,1,dep+2,BEE_INK);if(n<G.length-1)r(x,b,-2,1,dep+2,BEE_INK);
        for(let u=a+30+q()*40;u<b-40;u+=60+q()*70){const y=20+Math.floor(q()*(dep-40));if(L.c.some(k=>Math.abs(k-u)<34))continue;if(q()<.2)x.drawImage(A.worm,Math.round(u),y);else x.drawImage(A.stones[Math.floor(q()*3)],Math.round(u),y);}});
      L.c.forEach(a=>x.drawImage(A.carrot,a-13,3));L.p.forEach(([k,a])=>k==='pot'?x.drawImage(A.pot,a-18,-28):x.drawImage(A.pump,a-38,-55));
      L.t.forEach(([a,s])=>{const w=s.length*8+12;x.drawImage(A.sign(w),a-w/2-2,-35);tyPut(x,s,a,-37,14,'#2a2430');});});
    return this.base[i]={c,up};},
  scenery(x,m,cam){const w=this.world(m),W=this.W,gy=this.gy,A=tyArt(),run=(c,s,y)=>{for(let a=-(Math.floor(s)%c.width);a<W;a+=c.width)x.drawImage(c,a,y);};
    x.drawImage(w.sky,0,0);const span=W+60,n=Math.ceil(span/110);for(let i=0;i<n;i++){const a=((i*110+30-cam*.06-this.clock*1.5)%span+span)%span-50;x.drawImage(w.clouds[i%2],Math.round(a),Math.round(this.sat+48+[0,46,20][i%3]));}
    run(w.far,cam*.08,gy-150);run(w.hill,cam*.16+88,gy-116);beeR(x,0,gy-(m===1?80:56),W,82,m===1?'#84bc52':BEE_SKIES[m].hill[1]);run(A.fence,cam*.32,gy-106);run(A.big[m],cam*.5,gy-110);beeR(x,0,gy-6,W,24,BEE_SKIES[m].tree[1]);},
  me(x,a,b,o){drawAvatarSide(x,a,b,me().look,Object.assign({dir:1,t:this.clock},o));},
  draw(){const x=arcX;if(this.ph==='map')this.map(x);else this.level(x);},
  level(x){const A=tyArt(),L=this.L,s=this.s,W=this.W,gy=this.gy,fly=this.ph==='fly',G=this.ground(this.lv);
    const cam=Math.round(clamp((fly?L.end:s.x)-Math.min(W*.3,190),0,Math.max(0,G.c.width-W))),X0=a=>Math.round(a-cam),see=(a,w)=>a-cam>-w&&a-cam<W+w;
    this.scenery(x,L.w,cam);
    L.l.forEach(l=>{if(!see(l[0],60))return;const sink=s.leaf===l&&s.on?2:0,y=Math.round(gy-tyLeafH(l,s.t))+sink;x.drawImage(A.stem,X0(l[0])-4,y+6);x.drawImage(A.leaf(l[2]),X0(l[0]-l[2]/2)-2,y-2);});
    if(see(L.end,90))x.drawImage(A.clock,X0(L.end)-40,gy-188);
    x.drawImage(G.c,-cam,gy-G.up);
    L.e.forEach(([a,u,n],i)=>{if(!see(a,24))return;const k=s.br>>i&1;x.drawImage(A.hook(u),X0(a)-33,gy-u-36-(k?4:0));if(!k)x.drawImage(A.clod[n?0:1],X0(a)-16,gy-u-43);});
    L.c.forEach(c=>{if(!see(c,30))return;const k=this.clock-(this.squash[c]===undefined?-9:this.squash[c]),d=k<.1?-9:k<.22?5:k<.32?-3:0;x.drawImage(A.tuft,X0(c)-18,gy-31-d,36,34+d);});
    L.m.forEach(m=>{if(!see(m,30))return;this.up=this.up||{};const want=this.ph!=='map'&&tyMoleUp(s,m)?1:0,o=this.up[this.lv+'_'+m]||0,n=clamp(o+(want?1:-1)*.12,0,1);this.up[this.lv+'_'+m]=n;const h=Math.round(n*33);
      if(h>2)x.drawImage(A.mole,0,0,30,h,X0(m)-14,gy-h-2,30,h);x.drawImage(A.mound,X0(m)-19,gy-10);});
    L.k.forEach(k=>{const a=tyCatX(k,s.t);if(!see(a,30))return;const flat=s.t<(s.duck[k[0]]||0),left=Math.cos(s.t*.9+k[0])<0,c=flat?A.catFlat:A.cat[Math.floor(this.clock*5)%2];x.save();x.translate(X0(a),0);if(left)x.scale(-1,1);x.drawImage(c,-19,gy-(flat?10:19));x.restore();});
    L.seeds.forEach(([a,h],i)=>{if(!this.got.has(i)&&see(a,8))x.drawImage(A.seed,X0(a)-4,Math.round(gy-h-6+Math.sin(this.clock*4+a*.05)));});
    L.b.forEach(([a,h],i)=>{if(!(this.bugs>>i&1)&&see(a,12))x.drawImage(A.bug[Math.floor(this.clock*12)%2],X0(a)-8,Math.round(gy-h-8+Math.sin(this.clock*3+i)*2));});
    this.follow.forEach((f,i)=>x.drawImage(A.bug[Math.floor(this.clock*14+i)%2],X0(f.x)-8,Math.round(gy-f.h-8+Math.sin(this.clock*5+i*2)*2)));
    let hx=X0(s.x),hy=Math.round(gy-s.h);
    if(this.ph==='back'){const k=clamp(this.phT/.75,0,1),y=Math.round(hy-70*(1-k)*(1-k));x.drawImage(A.umb,hx-14,y-68);beeR(x,hx+6,y-48,2,34,'#fffdf7');this.me(x,hx,y,{hold:true});}
    else if(fly){hy-=6;x.drawImage(A.umb,hx-14,hy-68);beeR(x,hx+6,hy-48,2,34,'#fffdf7');this.me(x,hx,hy,{hold:true,happy:true});}
    else if(s.gl){x.drawImage(A.glide,hx-22,hy-43+Math.round(Math.sin(this.clock*7)));this.me(x,hx,hy,{hold:true,happy:true});}
    else if(!(s.inv>0&&Math.floor(this.clock*14)%2)||s.kn>0){if(s.wing)x.drawImage(A.back,hx-15,hy-27);this.me(x,hx,hy,{frame:s.on?[1,0,2,0][Math.floor(s.t*10)%4]:2,happy:s.vy>120||s.kn>0});}
    this.bits.forEach(b=>beeR(x,b.x-cam,gy+b.y,b.b,b.b,b.c));
    /* on top: seeds and the three ladybirds */
    const y=this.sat+10;x.drawImage(A.seed,7,y);x.drawImage(tyWord(String(this.n),16,'#fffdf7',true),16,y-6);[0,1,2].forEach(i=>x.drawImage(this.bugs>>i&1?A.bug[0]:A.bugNo,Math.round(W/2)-27+i*19,y-1));
    if(fly&&this.phT>.5){const cy=Math.round(this.sat+Math.min(this.H*.2,90));tyPut(x,'Level '+(this.lv+1),W/2,cy-6,28,'#ffd23f',true);if(this.coins)tyPut(x,'+'+this.coins+(this.coins===1?' coin':' coins'),W/2,cy+28,16,'#fffdf7',true);}},
  /* the beanstalk: one leaf per level, a new one grows when the last is done */
  leaves(){const n=tyOpenTo()+1,y0=this.H-this.sab-112,d=clamp((y0-this.sat-150)/(TY_LV.length-1),44,88);return Array.from({length:n},(_,i)=>{const y=Math.round(y0-i*d),a=this.stalk(y);return {y,a,right:i%2===0,cx:i%2===0?a+39:a-39};});},
  stalk(y){return Math.round(this.W/2+12*Math.sin((this.H-y)/30)+3*Math.sin((this.H-y)/13));},
  map(x){const A=tyArt(),W=this.W,H=this.H,w=this.world(0),g0=H-this.sab-52,V=this.leaves(),last=V[V.length-1],prev=V[V.length-2],gr=this.grow===undefined?1:this.grow,e=gr*gr*(3-2*gr);
    x.drawImage(w.sky,0,0,W,this.gy,0,0,W,this.gy);const run=(c,y,o)=>{for(let a=-o;a<W;a+=c.width)x.drawImage(c,a,y);};
    beeR(x,0,this.gy-40,W,H,'#eef3f2');x.drawImage(w.clouds[0],Math.round(W*.06),this.sat+112);x.drawImage(w.clouds[1],Math.round(W*.8),this.sat+90);
    run(w.far,g0-66,20);run(w.hill,g0-46,90);beeR(x,0,g0,W,H,'#7dc46c');beeR(x,0,g0,W,2,'#8fd17c');
    const full=last.y-40,from=prev?prev.y-40:g0,tip=Math.round(from+(full-from)*e);
    for(const [d,c] of [[1,BEE_INK],[0,'']])for(let y=g0+8;y>tip;y--){const a=this.stalk(y);if(d)beeR(x,a-4,y,8,1,c);else{beeR(x,a-3,y,6,1,'#5c9a3c');beeR(x,a-3,y,2,1,'#8fd17c');beeR(x,a+2,y,1,1,'#3c8a3a');}}
    x.drawImage(A.bud,this.stalk(tip)-13,tip-24);x.drawImage(A.mapPot,this.stalk(g0)-29,g0-2);
    V.forEach((q,i)=>{const k=i===V.length-1?gr>=1?1:clamp((e-.55)/.45,0,.99):1;if(k<=0)return;const lw=Math.round(74*k),lh=Math.round(40*k),nod=this.lv===i&&k===1?Math.round(Math.sin(this.clock*3)):0,y=q.y+nod;
      x.save();x.translate(q.a+(q.right?2:-2),y);if(!q.right)x.scale(-1,1);x.drawImage(A.mapLeaf,0,-Math.round(lh/2),lw,lh);x.restore();if(k<1)return;
      tyPut(x,String(i+1),q.cx,y-20,16,'#fffdf7');const got=tyGot(i);[0,1,2].forEach(j=>x.drawImage(got>>j&1?A.bug[0]:A.bugNo,q.cx-27+j*18,y+11));
      if(this.lv===i)this.me(x,q.cx+(q.right?26:-26),y-12,{dir:q.right?-1:1});});
    tyPut(x,'Tiny Trail',W/2,this.sat+34,W>300?44:32,'#ffd23f',true);},
};
ARC_GAMES.tiny=TINY;
ARC.tiny={n:'Tiny Trail',s:'Run and jump'};
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'tiny',n:'Tiny Trail',s:'Run and jump',open:()=>openArcade('tiny'),live:()=>arcLiveLabel('tiny')});
/* tests */
window.__tiny=()=>({open:arcK==='tiny',ph:TINY.ph,lv:TINY.lv,leaves:tyOpenTo()+1,got:TY_LV.map((_,i)=>tyGot(i)),n:TINY.n,bugs:TINY.bugs,x:TINY.s&&TINY.s.x,h:TINY.s&&TINY.s.h,wing:TINY.s&&TINY.s.wing,gl:TINY.s&&TINY.s.gl,br:TINY.s&&TINY.s.br,w:TINY.W,ht:TINY.H,k:arcCv.getBoundingClientRect().width/TINY.W,at:TINY.leaves().map(q=>[q.cx,q.y])});
window.__tinyPut=(x,h,b)=>{Object.assign(TINY.s,{x,h:h||0,vy:0});if(b!==undefined)TINY.bugs=b;};
window.__tinyG=()=>({TY_LV,tyStep,tyNew,TINY});
