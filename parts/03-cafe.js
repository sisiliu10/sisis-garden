/*29c5d0e885*/















const CFW=232,CFH=322,CFWALL=56;
const CF_BX=56;
const CF_IDA={x:134,y:93};
const CF_GBENCH=[214,CFH+20],CF_ROSES=[[226,CFH+36],[190,CFH+24]];

const CF_BAR=[30,CFW],CF_MACH=112,CF_BOOTH=[6,96],CF_BTAB={x0:12,x1:92,y:188},CF_STAGE=[126,206],CF_BARGAP=CF_BAR[0]+6;
const CF_LOOK={skin:'#eab892',hair:'bun',hairColor:'#9f9ca2',top:'#5f9a50',shirt:'tee',bottom:'pants',bottomColor:'#4a3830',acc:'none',hat:'none',feet:'shoes',coat:'none'};
const CF_LONG={x0:64,x1:168,y:244},CF_LOVE=[174,266],CF_T2=[174,178],CF_TA=[58,178],CF_TC=[58,266],CF_RUG=[116,222],CF_POTS=[[14,134],[218,312]],CF_T3=[84,CFH+30],CF_REC={x:190,y:248},CF_CAT=[118,150],CF_LIE=[30,165],CF_STOOLS=[[100,114],[166,114],[198,114]];



const CF_FA=CFH,CF_FX=CFW+8,CF_DX=26,CF_WR=CFW;


const CF_TB=CFH+52,CF_HB=CFH+14;
function cfBayX(y){return 0;}
function cfTerr(x,y){return y>=CFH&&y<=CF_TB&&x>=-6&&x<=CFW+6;}
const CF_PLANTS=[],CF_PLANT3=null, CF_COAT=[52,306],CF_LAMP2=[102,194],CF_WATER=[212,222];





const CF_GONE=[-999,-999,'gone',-999,-999],cfTwo=([tx,ty])=>[[tx-23,ty+1,'chair',tx-23,ty+11],[tx+23,ty+1,'chair',tx+23,ty+11]];
const CF_SEATS=[...cfTwo(CF_TA),CF_GONE,...cfTwo(CF_TC),CF_GONE,CF_GONE,
...cfTwo(CF_LOVE),...cfTwo(CF_T2),
[CF_T3[0]-21,CF_T3[1]+1,'bistro',CF_T3[0]-21,CF_T3[1]+11],[CF_T3[0]+21,CF_T3[1]+1,'bistro',CF_T3[0]+21,CF_T3[1]+11],
[CF_GBENCH[0],CF_GBENCH[1],'gbench',CF_GBENCH[0]-14,CF_GBENCH[1]+10],
...CF_STOOLS.map(([x,y])=>[x+1,y,'stool',x+1,y+11]),
CF_GONE,CF_GONE,CF_GONE];

const CF_CHAIRS=[[CF_TA[0]-23,CF_TA[1],0],[CF_TA[0]+23,CF_TA[1],1],[CF_TC[0]-23,CF_TC[1],3],[CF_TC[0]+23,CF_TC[1],4],[CF_LOVE[0]-23,CF_LOVE[1],7],[CF_LOVE[0]+23,CF_LOVE[1],8],[CF_T2[0]-23,CF_T2[1],9],[CF_T2[0]+23,CF_T2[1],10],[CF_T3[0]-21,CF_T3[1],11,1],[CF_T3[0]+21,CF_T3[1],12,1]];
let cSeat=null;
const CF_SIGN=[110,CFH+46],CF_BAYS=[[CF_DX+20,CFH+18]];
const CF_OBJ=[
{k:'exit',x:CF_DX,y:CF_TB-6,label:'Back to the garden',act:()=>exitCafe(),box:[CF_DX-14,CFH-30,CF_DX+14,CFH+16]},
{k:'ida',x:CF_IDA.x,y:122,get label(){return idaState().away?'Read the note':'Talk to Ida';},get sub(){return idaState().away?'She is out':'She remembers you';},act:()=>openIda(),
get box(){const s=idaState();if(s.away)return [IDA_NOTE.x-6,76,IDA_NOTE.x+16,100];return s.out?[s.x-9,s.y-31,s.x+9,s.y]:[CF_IDA.x-16,60,CF_IDA.x+16,100];},get hl(){const s=idaState();return s.out?[s.x-8,s.y-30,s.x+8,s.y-1]:[CF_IDA.x-13,62,CF_IDA.x+13,98];}},
{k:'menu',x:55,y:122,label:'The menu',sub:'Coffee, tea, pastries, sandwiches',act:()=>openCafeMenu(),box:[34,4,76,37]},
{k:'cakes',x:64,y:122,label:'The cake case',sub:'Tarts, rolls and slices',act:()=>openCafeMenu(),box:[44,56,84,86]},
...CF_SEATS.map(([x,y,k,ux,uy],i)=>k==='couch'||k==='gone'?{k:'seat'+i,seat:i,quiet:true,x:-999,y:-999,act:()=>{},box:[-99,-99,-98,-98]}:({k:'seat'+i,seat:i,x:ux,y:uy,quiet:true,get label(){return cSeat===i?'Get up':'Sit down';},act:()=>cafeSit(i),box:k==='long'?[x-8,y-24,x+8,y-6]:[x-7,y-20,x+7,y-1]})),
...[0].map(()=>({k:'sign',x:CF_SIGN[0],y:CF_SIGN[1]-6,label:'The menu',sub:'Coffee, tea, pastries, sandwiches',act:()=>openCafeMenu(),box:[CF_SIGN[0]-8,CF_SIGN[1]-17,CF_SIGN[0]+8,CF_SIGN[1]+1]})),
];
function cfBenchSat(){return cSeat===13||livePeers().some(p=>p.scene==='house'&&p.hr===5&&p.cs===14);}
function cSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs){s.add(p.cs-1);if(p.cs===18){s.add(0);s.add(1);}}});townSeats().forEach(i=>s.add(i));return s;}

let cfLieT=0;
function cafeLie(){const tk=cSeatsTaken();if(tk.has(0)&&cSeat!==0||tk.has(1)&&cSeat!==1||tk.has(17)){try{Sfx.err();}catch(e){}return;}
const [x,y]=CF_SEATS[17];cSeat=17;cfLieT=0;av.x=x;av.y=y;av.target=null;av.moving=false;lastPres='';try{Sfx.sit(.4);}catch(e){}}
function cafeSit(i){
if(cSeat===i){if(i<=2)cafeLie();else cafeStand();return;}
if(cSeatsTaken().has(i)){try{Sfx.err();}catch(e){}return;}
const [x,y]=CF_SEATS[i];cSeat=i;av.x=x;av.y=y;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}
}

function cafeStand(){if(cSeat===null)return;const s=CF_SEATS[cSeat];av.x=s[3];av.y=s[4];cSeat=null;lastPres='';}
let cfEmote=null,cfSteam=0;
function enterCafe(){
if(scene!=='house')enterHouse();
hroom=5;kSeat=null;cSeat=null;napping=false;deskSit=false;tLie=false;


av.x=60;av.y=124;av.back=false;av.target=null;lastPres='';camR=-1;cfCam=null;cfCamTop=true;setPrompt(null);
idaReset();try{Sfx.door(.4);}catch(e){}
}
function exitCafe(){cSeat=null;closeIda();idaReset();exitHouse();}
function cafeBlocked(x,y){
if(cSeat!==null)return false;
if(y>CF_TB-10)return Math.abs(x-CF_DX)>8;
if(y>CFH-12&&y<CFH+3)return Math.abs(x-CF_DX)>7;
if(y>=CFH+3){
if(x<2||x>CFW-4)return true;
if(x>CF_TR-4){
if(y>CF_TB-10||y<CFH+8)return true;
if(Math.abs(x-CF_GBENCH[0])<14&&y>CF_GBENCH[1]-8&&y<CF_GBENCH[1]+2)return true;
if(CF_ROSES.some(([rx,ry])=>((x-rx)/9)**2+((y-ry)/4)**2<1))return true;
return false;}
if(CF_BAYS.some(([bx,by])=>Math.abs(x-bx)<6&&Math.abs(y-by)<4))return true;
if(Math.abs(x-CF_SIGN[0])<8&&Math.abs(y-CF_SIGN[1]+1)<4)return true;
if(((x-CF_T3[0])/15)**2+((y-CF_T3[1])/6)**2<1)return true;
if(CF_CHAIRS.some(([cx,ty])=>Math.abs(x-cx)<7&&y>ty-6&&y<ty+4))return true;
return false;}
if(x<5||x>CFW-5||y<80)return true;
if(x>CF_BARGAP&&y<114)return true;
if(CF_STOOLS.some(([sx,sy])=>Math.abs(x-sx)<6&&Math.abs(y-sy)<3))return true;
if(CF_POTS.some(([px,py])=>Math.abs(x-px)<8&&y>py-5&&y<py+3))return true;
if([CF_LOVE,CF_T2,CF_TA,CF_TC].some(([tx,ty])=>((x-tx)/19)**2+((y-ty)/6)**2<1))return true;
if(CF_CHAIRS.some(([cx,ty])=>Math.abs(x-cx)<8&&y>ty-6&&y<ty+4))return true;
return false;
}

const CF_STOPS=[[CF_BARGAP,124],[100,136],[100,208],[40,214],[CF_DX,CFH+14],[214,284],[214,208],[126,206],[CF_DX,CF_TB-6],[10,CFH+14],[100,CFH+14],[40,280]];
function cGo(tx,ty,cb){
if((av.y<CFH-4)===(ty<CFH-4)&&jumpWay(tx,ty,cb))return;
const C=4,x0=-18,y0=82,nx=Math.ceil((CFW+12)/C)+1,ny=Math.ceil((CF_TB-y0)/C)+1,blk=cafeBlocked;
const ci=(x,y)=>[clamp(Math.round((x-x0)/C),0,nx-1),clamp(Math.round((y-y0)/C),0,ny-1)],P=(i,j)=>[x0+i*C,y0+j*C];
const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n,x=ax+(bx-ax)*u,y=ay+(by-ay)*u;if(blk(x,y)||(k>1&&k<n-1&&!ok(x,y)))return false;}return true;};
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
function cfLineOn(){const n=performance.now();return !!((cfThing&&cfThing.until>n)||(cfIdaSay&&cfIdaSay.until>n));}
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
function drawCafeFinds(t,part){if(part==='jar'){cfJar();return;}if(part==='coin'){if(cfCoinHere()&&Math.floor(t*1.2)%3===0){const cx=CF_TC[0],cy=CF_TC[1]+6;R(cx,cy,2,2,'#ffd23f');R(cx+1,cy-1,1,1,'#f6ead2');}return;}

{const x=16,y=56;R(x-3,y-6,7,6,CF_INK);R(x-2,y-7,5,1,CF_INK);R(x-2,y-6,5,6,'#3b2a22');R(x-1,y-7,3,1,'#3b2a22');R(x-2,y-1,5,1,'#6b4430');R(x+4,y-1,1,1,'#f6ead2');
if(cfMouseOut()){R(x-1,y-4,4,3,'#9f9ca2');R(x-1,y-5,2,1,'#9f9ca2');R(x-1,y-5,1,1,'#f4a7b9');R(x,y-3,1,1,CF_INK);R(x+2,y-2,1,1,'#f4a7b9');R(x+3,y-2,2,1,'#cfd6da');}}
}

function cfJar(){{const x=CF_TA[0]-9,y=CF_TA[1]-16;R(x-3,y-8,7,9,CF_INK);R(x-2,y-7,5,7,'#eef3f2');R(x-2,y-7,5,1,'#ffffff');R(x-3,y-9,7,2,CF_INK);R(x-2,y-9,5,1,'#cf7652');
const c=['#f2d16b','#4f9e43','#8fd17c','#d9483b','#f4a7b9','#ffd23f','#c99b5c'][cfDayN()%CF_LOST.length];R(x-1,y-4,3,3,c);R(x-1,y-4,1,1,'#ffffff');}}
function cfFindsTop(t){

if(performance.now()-cfHeart<2200){const p=(performance.now()-cfHeart)/2200,x=CF_MACH-6,y=56-Math.round(p*14);X.globalAlpha=.9*(1-p);
[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>R(x+a,y+b,1,1,'#ffffff'));X.globalAlpha=1;}

{const x=CF_BAYS[0][0]+4,y=CF_BAYS[0][1]-4;R(x,y-6,1,6,'#8a5a36');R(x-3,y-10,7,5,CF_INK);R(x-2,y-9,5,3,'#fffdf7');R(x-1,y-8,3,1,'#9f9ca2');}
}
function cafePointer(lx,ly){
if(srvPinTap(lx,ly))return;
if(cafeFindAt(lx,ly))return;
if(cfHeldK()){
const st=townAt('cafe',lx,ly);if(st){townGive(st,cfHeld.k);cfHeld=null;cfIdaSay=null;return;}
const p=livePeers().find(q=>q.scene==='house'&&q.hr===5&&lx>=q.x-8&&lx<=q.x+8&&ly>=(q.cs?q.y-40:q.y-30)&&ly<=q.y+2);
if(p){cafeGiftTo(p);return;}}
if(townTap('cafe',lx,ly))return;
if(cSeat===17){cafeStand();if(lx>=CF_BOOTH[0]&&lx<=CF_BOOTH[1]&&ly>=CF_BTAB.y-44&&ly<=CF_BTAB.y-11)return;}
else if(cSeat!==null){const b=CF_OBJ.find(o=>o.seat===cSeat).box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){{openCafeMenu();cfSeatAsked=true;}return;}cafeStand();}
let hit=null,hd=1e9;for(const o of CF_OBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){const d=Math.hypot(lx-(b[0]+b[2])/2,ly-(b[1]+b[3])/2)-(o.k==='ida'?6:0);if(d<hd){hd=d;hit=o;}}}
for(const o of hit?[hit]:[]){const b=o.box;{
if(!(o.seat!==undefined&&cSeatsTaken().has(o.seat)))cfSparkOn(o);
if(o.k==='exit'){try{Sfx.paper(.25);}catch(e){}exitCafe();return;}
if(o.seat!==undefined){if(cSeatsTaken().has(o.seat)){try{Sfx.err();}catch(e){}return;}cGo(o.x,o.y,()=>o.act());return;}
if(o.k==='ida'&&idaState().out){openIda();return;}
cGo(o.x,o.y,()=>{av.back=true;o.act();});return;}}
if(Math.abs(lx-av.x)<=9&&ly>=av.y-30&&ly<=av.y+3){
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
{const nk=houseNear&&cSeat===null&&idaP.hidden&&houseNear.k!=='exit'&&houseNear.k!=='ida'?houseNear.k:null;if(nk&&nk!==cfNearWas)cfSparkOn(houseNear,true);cfNearWas=nk;}
if(!idaP.hidden||cfLineOn())setPrompt(null);


else if(houseNear&&houseNear.k==='ida')setPrompt(houseNear.label,'E');else setPrompt(null);
}





let cfCam=null,cfCamHome=false,cfMeTap=null,cfBrowse=false,cfAvY=0;


let cfSparks=[],cfNearWas=null;
function cfSparkOn(o,small){const b=o.box;cfSparks.push({x:Math.round((b[0]+b[2])/2),y:Math.round(b[1]+(b[3]-b[1])*.35),t0:performance.now(),small:!!small});if(cfSparks.length>6)cfSparks.shift();}
function drawCfSparks(){const now=performance.now(),W0='#fffdf7',G0='#ffd23f',G1='#f2a03a';cfSparks=cfSparks.filter(s=>now-s.t0<(s.small?420:560));
cfSparks.forEach(s=>{const a=(now-s.t0)/(s.small?420:560),f=Math.min(3,Math.floor(a*4)),x=s.x,y=s.y,dot=(dx,dy,c)=>R(x+dx,y+dy,1,1,c);
if(s.small){if(f<2){dot(0,-1,G0);dot(0,1,G0);dot(-1,0,G0);dot(1,0,G0);dot(0,0,W0);}else dot(0,0,G0);return;}
if(f===0){[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>dot(dx,dy,G1));dot(0,0,W0);return;}
const d=f+1;[[0,-1],[0,1],[-1,0],[1,0]].forEach(([dx,dy])=>{dot(dx*d,dy*d,f===3?G1:W0);if(f<3)dot(dx*(d-1),dy*(d-1),G0);});
if(f===1)dot(0,0,W0);if(f===2)[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([dx,dy])=>dot(dx*2,dy*2,G0));});}
const CF_VIEW_OUT={x0:-160,x1:CFW+160,y0:-200,y1:CF_TB+70};





const CF_VIEW_IN={x0:0,x1:CFW,y0:-150,y1:CF_TB+70};
const cfTall=()=>true;
let CF_VIEW=CF_VIEW_OUT;
function cafeFoot(){return cafeDesk()?CF_HB:CF_TB;}
function cafeView(top,bot){CF_VIEW=cfTall()?CF_VIEW_IN:CF_VIEW_OUT;if(innerWidth<=560)bot=Math.ceil((64+SAB)/S);if(cafeCover()){top=0;bot=0;}
const avail=H-top-bot,cy=top+avail*.5,V=CF_VIEW,fx=cfTall()?W>=CFW:W>=CFW-6,fy=cfTall()?avail>=CF_VIEW.y1-CF_VIEW.y0:avail>=cafeFoot()+6+(cafeDesk()?0:-CF_TOPY);

return {avail,top,bot,cy,fx,fy,x0:V.x0+W/2,x1:V.x1-W/2,y0:V.y0+(cy-top),y1:V.y1-(H-bot-cy)};}
function cafeCamAim(V){return {x:av.x,y:av.y-12};}
function cafeCamClamp(V,c){if(!V.fx)c.x=clamp(c.x,V.x0,V.x1);if(!V.fy)c.y=clamp(c.y,V.y0,V.y1);return c;}
let cfCamTop=false;const CF_TOPY=-118;
function cafeCamTick(dt){const V=cafeView(Math.ceil((56+SAT)/S),Math.ceil((112+SAB)/S)),a=cafeCamAim(V);
if(!cfCam){cfBrowse=false;cfCam=cafeCamClamp(V,{x:a.x,y:cfCamTop&&!V.fy?CF_TOPY+(V.cy-V.top):a.y});cfCamTop=false;cfCamHome=false;return;}
if(cfBrowse&&camTap&&!travelTouch){
const off=a.y-cfCam.y,dy=a.y-cfAvY;if(Math.abs(off)<=V.avail*.35||dy*off>0)cfBrowse=false;}
cfAvY=a.y;
if(cfBrowse){cafeCamClamp(V,cfCam);return;}

let gx=cfCam.x,gy=cfCam.y;const zx=W*.4,zy=V.avail*.35;
if(a.x>gx+zx)gx=a.x-zx;else if(a.x<gx-zx)gx=a.x+zx;
if(a.y>gy+zy)gy=a.y-zy;else if(a.y<gy-zy)gy=a.y+zy;
const goal=cafeCamClamp(V,{x:gx,y:gy}),k=Math.min(1,dt*4);
cfCam.x+=(goal.x-cfCam.x)*k;cfCam.y+=(goal.y-cfCam.y)*k;cfCamHome=false;}
function cafeRecenter(){cfCamHome=true;}
function cafeOrigin(top,bot){const V=cafeView(top,bot);if(!cfCam)cafeCamTick(0);

RX=V.fx?Math.round(W/2-CFW/2):Math.round(W/2)-camRound(cfCam.x,av.x,'cx');
RY=V.fy?Math.round(H-V.bot-cafeFoot()-4):Math.round(V.cy)-camRound(cfCam.y,av.y,'cy');
if(!V.fx)RX=clamp(RX,Math.ceil(W-CF_VIEW.x1),Math.floor(-CF_VIEW.x0));if(!V.fy)RY=clamp(RY,Math.ceil(H-V.bot-CF_VIEW.y1),Math.floor(V.top-CF_VIEW.y0));}


let CF_INK='#4a3830';const CF_BACK='#3b2a22';


const CF_THEMES={
A:{ink:'#4a3830',wall:'#f6ead2',wain:'#a8e0da',wainHi:'#fffdf7',trim:'#c69f72',floor:'#dab78c',seam:'#caa476',bar:'#d9c4a3',rug:['#f6ead2','#f4a7b9','#fde4d0','#a8e0da'],chair:['#a8e0da','#eef3f2'],stool:['#f4a7b9','#eba3bb','#fde4d0'],front:'#f6ead2',panel:'#fffdf7',kick:'#eba3bb'}};
function cfTh(){return CF_THEMES.A;}

let cfLawnTile=null;
function cfLawn(){if(cfLawnTile)return cfLawnTile;const c=document.createElement('canvas');c.width=c.height=96;const x=c.getContext('2d'),r=rng(77),L=['#7dc46c','#7dc46c','#84bc52','#7dc46c','#8fd17c'];
const P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};P(0,0,96,96,L[0]);
for(let i=0;i<100;i++){const a=Math.floor(r()*91),b=2+Math.floor(r()*92),col=r()<.5?L[3]:L[4];P(a,b,1,2,col);P(a+2,b,1,2,col);P(a+1,b+1,1,1,col);}

cfLawnTile=c;return c;}




const CF_INSIDE=true;
function cafeOutside(L,T,Rt,B){const win=winterOn();
X.save();X.fillStyle=X.createPattern(cfLawn(),'repeat');X.fillRect(L,T,Rt-L,B-T);X.restore();

const px=CF_DX-9;R(px,CF_TB,18,B-CF_TB,'#dab78c');R(px,CF_TB,1,B-CF_TB,'#caa476');R(px+17,CF_TB,1,B-CF_TB,'#caa476');
for(let y=CF_TB+3,k=0;y<B;y+=5,k++)R(px+3+(k*7)%11,y,2,1,'#c69f72');
cafeHorizon(L,T,Rt);
cafeTown(L,T,Rt,B);
CF_TREES.forEach(([x,y,r])=>{if(x+r<L||x-r>Rt||y+4<T||y-r*2-8>B)return;X.globalAlpha=.2;ell(x+2,y+1,r,3,'#1f5a2e');X.globalAlpha=1;
R(x-2,y-9,4,10,'#6e4632');R(x-2,y-9,1,10,'#8a5a36');disc(x,y-12-r*.6,r,'#3c8a3a');disc(x-1,y-13-r*.6,r-1,'#4f9e43');disc(x-r*.35,y-15-r*.8,r*.4,'#84bc52');
if(winterOn())snowCap(x,y-12-r*.6,r);});

const r=rng(5);
for(let x=Math.floor(L/6)*6-6;x<Rt+8;x+=6){const y=-14-((x*7)%3),rr=4+((x*5)%3);disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-1,y-rr+1,2,1,'#84bc52');if(win)snowCap(x,y,rr);
if(!win&&((x*13)%7)===0)R(x+1,y-1,1,1,'#d9483b');}

X.globalAlpha=.2;R(CFW+7,-4,4,CF_FA-10,'#1f5a2e');R(CF_WR+8,CF_FA-8,4,CFH-CF_FA+2,'#1f5a2e');R(CF_FX+3,CFH-6,CF_WR-CF_FX+9,3,'#1f5a2e');X.globalAlpha=1;

const bush=(x,y,rr)=>{X.globalAlpha=.2;ell(x+2,y+2,rr,2,'#1f5a2e');X.globalAlpha=1;disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-2,y-rr+1,2,1,'#84bc52');
if(win)snowCap(x,y,rr);else if(((x*13+y)%5)===0)R(x+1,y-1,1,1,'#f4a7b9');};
[[CFW+14,18,7],[CFW+12,34,5],[CFW+15,120,6],[CFW+13,134,7],[CFW+12,176,5],[CF_WR+16,214,6],[CF_WR+14,232,5],[CF_WR+17,262,7],
[-14,24,6],[-12,40,5],[-30,88,5],[-29,146,6],[-31,116,4],[-14,160,7],[-12,176,5],[150,CFH+12,5],[166,CFH+14,6],[196,CFH+11,5]].forEach(([x,y,rr])=>bush(x,y,rr));
}




const CF_STREET=[314,332],CF_BAKERY={x0:-128,x1:-46,y0:150,y1:232},CF_STALLS=[[CFW+44,'#d9483b'],[CFW+96,'#4f9e43']],CF_LAMPS=[-150,-20,94,226,384];
const CF_FONT={B:['##.','#.#','##.','#.#','##.'],A:['.#.','#.#','###','#.#','#.#'],K:['#.#','#.#','##.','#.#','#.#'],E:['###','#..','##.','#..','###'],
R:['##.','#.#','##.','#.#','#.#'],Y:['#.#','#.#','.#.','.#.','.#.'],M:['#.#','###','###','#.#','#.#'],T:['###','.#.','.#.','.#.','.#.']};
function cfWord(w,x,y,c){for(const ch of w){const f=CF_FONT[ch];if(!f){x+=3;continue;}f.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='#')R(x+i,y+j,1,1,c);}));x+=4;}}
function cafeTown(L,T,Rt,B){const win=winterOn(),[s0,s1]=CF_STREET;

if(s0<B&&s1>T){R(L,s0-2,Rt-L,2,'#d9c4a3');R(L,s0,Rt-L,s1-s0,'#b5aa93');
for(let y=s0,row=0;y<s1;y+=4,row++)for(let x=Math.floor(L/7)*7-7+(row%2?3:0);x<Rt;x+=7){R(x,y,6,3,(x*3+row)%5===0?'#b5aa93':'#b5aa93');R(x,y+3,7,1,'#b5aa93');R(x+6,y,1,3,'#b5aa93');}
R(L,s1,Rt-L,2,'#b5aa93');if(win)for(let x=Math.floor(L);x<Rt;x+=3)R(x,s0-2,2,1,'#ffffff');}

const b=CF_BAKERY,bw=b.x1-b.x0,fy=b.y1-24;
if(b.x1>L&&b.x0<Rt){X.globalAlpha=.2;R(b.x0+4,b.y0+4,bw,b.y1-b.y0,'#1f5a2e');X.globalAlpha=1;
R(b.x0-2,b.y0,bw+4,fy-b.y0+2,CF_INK);for(let y=b.y0+1,k=0;y<fy;y+=4,k++){R(b.x0-1,y,bw+2,4,k%2?'#cf7652':'#cf7652');R(b.x0-1,y+3,bw+2,1,'#cf7652');}
R(b.x0-1,b.y0+1,bw+2,1,'#cf9670');if(win){R(b.x0-1,b.y0+1,bw+2,Math.round((fy-b.y0)*.5),'#eef3f2');R(b.x0-1,b.y0+Math.round((fy-b.y0)*.5),bw+2,1,'#cfd6da');}
R(b.x0+bw-20,b.y0-10,8,14,CF_INK);R(b.x0+bw-19,b.y0-9,6,12,'#cf7652');R(b.x0+bw-19,b.y0-9,6,1,'#cf7652');
R(b.x0,fy,bw,24,CF_INK);R(b.x0+1,fy+1,bw-2,22,'#f6ead2');R(b.x0+1,fy+1,bw-2,1,'#fffdf7');R(b.x0+1,fy+20,bw-2,2,'#d9c4a3');
const dx=b.x0+bw-26;R(dx,fy+7,11,17,CF_INK);R(dx+1,fy+8,9,16,'#8a5a36');R(dx+2,fy+9,7,6,'#cfd6da');R(dx+8,fy+16,1,2,'#ffd23f');
R(b.x0+6,fy+5,34,13,CF_INK);R(b.x0+7,fy+6,32,11,'#cfd6da');R(b.x0+7,fy+6,32,1,'#ffffff');
[[10,'#dfa868'],[17,'#c99b5c'],[24,'#dfa868'],[31,'#dfa868']].forEach(([o,c])=>{R(b.x0+o,fy+12,5,3,c);R(b.x0+o,fy+12,5,1,mix(c,'#ffffff',.3));});R(b.x0+7,fy+15,32,1,'#8a5a36');
for(let i=0;i<9;i++){R(b.x0+4+i*4,fy+1,4,5,i%2?'#fffdf7':'#f4a7b9');}R(b.x0+4,fy+6,36,1,CF_INK);
R(dx-9,fy-1,29,8,CF_INK);R(dx-8,fy,27,6,'#5a3420');cfWord('BAKERY',dx-7,fy+1,'#f6ead2');
R(dx+2,b.y1,7,CF_STREET[0]-2-b.y1,'#dab78c');R(dx+2,b.y1,1,CF_STREET[0]-2-b.y1,'#caa476');}

CF_STALLS.forEach(([x,c],k)=>{if(x+44<L||x-4>Rt)return;const y=CF_STREET[0]-6;
X.globalAlpha=.2;R(x+3,y-1,40,4,'#1f5a2e');X.globalAlpha=1;
R(x+2,y-26,2,24,CF_INK);R(x+38,y-26,2,24,CF_INK);
R(x,y-12,42,10,CF_INK);R(x+1,y-11,40,8,'#8a5a36');R(x+1,y-11,40,1,'#c69f72');
[['#f2a03a','#4f9e43'],['#d9483b','#4f9e43'],['#8fd17c','#4f9e43'],['#e8506c','#4f9e43']].forEach(([cc,g2],i)=>{const cx=x+3+i*9;R(cx,y-16,8,5,CF_INK);R(cx+1,y-15,6,3,cc);R(cx+1,y-15,6,1,mix(cc,'#ffffff',.3));R(cx+2,y-17,1,1,g2);R(cx+5,y-17,1,1,g2);});
R(x-3,y-34,48,10,CF_INK);for(let i=0;i<8;i++)R(x-2+i*6,y-33,6,8,i%2?'#fffdf7':c);R(x-2,y-33,46,1,'#ffffff');if(win)R(x-2,y-34,46,2,'#ffffff');
for(let i=0;i<8;i++)R(x-2+i*6+1,y-25,4,2,CF_INK),R(x-2+i*6+2,y-25,2,1,i%2?'#fffdf7':c);
if(k===0){R(x+8,y-44,26,9,CF_INK);R(x+9,y-43,24,7,'#5a3420');cfWord('MARKET',x+10,y-42,'#f6ead2');R(x+20,y-35,1,1,CF_INK);}});

CF_LAMPS.forEach(x=>{if(x<L-4||x>Rt+4)return;const y=CF_STREET[0]-2;R(x-1,y-26,3,26,CF_INK);R(x,y-25,1,24,'#2d2d35');R(x-3,y-1,7,2,CF_INK);
R(x-3,y-32,7,7,CF_INK);R(x-2,y-31,5,5,'#f6ead2');R(x-2,y-31,5,1,'#2d2d35');R(x-1,y-34,3,2,CF_INK);});
}

const CF_SHOP={x:186,y:214};
function drawCoffeeStand(){const {x,y}=CF_SHOP;X.globalAlpha=.2;ell(x+2,y+1,13,2,'#3b2a22');X.globalAlpha=1;
R(x-13,y-9,26,10,CF_INK);R(x-12,y-8,24,8,'#dab78c');R(x-12,y-8,24,1,'#f7d3b5');R(x-12,y-4,24,1,'#c69f72');R(x-1,y-8,1,8,'#c69f72');
[[-11,'#caa476','#5f9a50'],[-4,'#caa476','#cf7652'],[3,'#caa476','#5a3420']].forEach(([o,c,lb])=>{const bx=x+o;R(bx,y-19,8,11,CF_INK);R(bx+1,y-18,6,10,c);R(bx+1,y-18,6,1,mix(c,'#ffffff',.25));
R(bx+1,y-19,6,1,CF_INK);R(bx+2,y-20,4,1,CF_INK);R(bx+2,y-14,4,3,lb);R(bx+3,y-13,2,1,'#fffdf7');});
R(x+11,y-17,6,6,CF_INK);R(x+12,y-16,4,4,'#fffdf7');R(x+13,y-15,2,1,'#9f9ca2');R(x+13,y-13,1,1,'#9f9ca2');R(x+13,y-11,1,2,CF_INK);}

const CF_TREES=[[-46,40,10],[-190,70,11],[-196,236,10],[-150,372,11],[CFW+52,90,11],[CFW+130,172,12],[CFW+190,40,10],[CFW+214,262,11],[CFW+120,380,10]];

function cafeFloor(){
X.save();X.beginPath();X.rect(0,CFWALL,CFW,CFH-CFWALL);X.clip();
X.fillStyle=X.createPattern(cf4FloorTile(),'repeat');X.fillRect(0,CFWALL,CFW,CFH-CFWALL);
cf3BarTiles(CF_BAR[0]+4,CFWALL,CFW,124);
cf4Rug(CF_RUG[0],CF_RUG[1]);

X.globalAlpha=.16;R(0,CFWALL,CFW,4,'#3b2a22');R(0,CFWALL,3,CFH-CFWALL,'#3b2a22');R(CFW-5,CFWALL,5,CFH-CFWALL,'#3b2a22');
X.globalAlpha=.07;R(0,CFWALL+4,CFW,4,'#3b2a22');R(CFW-12,CFWALL,7,CFH-CFWALL,'#3b2a22');X.globalAlpha=1;
X.restore();
}

function cafeDaylight(nt){return;
const a=.13*(1-nt);if(a<=.01)return;X.save();X.globalAlpha=a;X.fillStyle='#f6ead2';
X.beginPath();X.moveTo(150,CFWALL);X.lineTo(218,CFWALL);X.lineTo(196,118);X.lineTo(128,118);X.closePath();X.fill();
CF_SIDEWIN.forEach(([x,y,h])=>{X.beginPath();if(x<0){X.moveTo(0,y);X.lineTo(0,y+h);X.lineTo(26,y+h+10);X.lineTo(26,y+10);}else{X.moveTo(CFW,y);X.lineTo(CFW,y+h);X.lineTo(CFW-26,y+h+10);X.lineTo(CFW-26,y+10);}X.closePath();X.fill();});
X.restore();}

function drawBayNook(t){for(let y=100;y<=132;y++){R(-12,y,8,1,CF_INK);R(-11,y,6,1,y%7<3?'#cf7652':'#cf7652');}
cfCushion(-12,103,7,9,'#9fc4ef');cfCushion(-12,121,7,9,'#f4a7b9');
X.globalAlpha=.2;ell(2,124,7,1,'#8a5a36');X.globalAlpha=1;R(1,116,2,8,CF_INK);ell(2,115,8,3,CF_INK);ell(2,114,7,2,'#fffdf7');cfCup(0,114);cfSteamAt(0,111,t,11);R(4,110,3,4,CF_INK);R(5,111,1,3,'#cfd6da');R(5,108,1,2,'#e8506c');}


function cafeTerrace(nt){const n=c=>nt>.05?mix(c,'#17132e',nt*.45):c;

R(-6,CFH-2,CF_TR+6,CF_TB+4-CFH,n('#f6ead2'));
for(let row=0,y=CFH+8;y<CF_TB;y+=14,row++){R(-6,y,CF_TR+6,1,n('#d9c4a3'));for(let x=-6+(row%2)*12;x<CF_TR;x+=24)R(x,y+1,1,Math.min(13,CF_TB-y),n('#d9c4a3'));}

R(-6,CF_TB+1,CF_TR+6,3,n('#bc966c'));R(-6,CF_TB+1,CF_TR+6,1,n('#d9c4a3'));
cf3GardenGround(nt);{const [x,y]=CF_GBENCH;ell(x,y-2,18,5,n('#d9c4a3'));}
R(CF_DX-9,CFH+1,19,7,CF_INK);R(CF_DX-8,CFH+2,17,5,n('#c99b5c'));for(let x=CF_DX-6;x<CF_DX+8;x+=3)R(x,CFH+3,1,3,'#c99b5c');R(CF_DX-8,CFH+2,17,1,'#dab78c');}

function cafeBackWall(){
const T=cfTh();R(0,0,CFW,CFWALL,T.wall);
R(0,39,CFW,2,T.trim);R(0,41,CFW,CFWALL-41,T.wain);R(0,41,CFW,1,T.wainHi);
R(0,CFWALL-2,CFW,2,T.trim);
}

function cfFlowers(x0,x1,y,seed){const r=rng(seed),col=['#f4a7b9','#fffdf7','#ffd23f','#e8506c','#c9a6e8'];
R(x0,y-4,x1-x0,5,CF_INK);R(x0+1,y-3,x1-x0-2,3,'#a06c48');R(x0+1,y-3,x1-x0-2,1,'#cf9670');
for(let x=x0+1;x<x1-1;x+=2){const h=2+Math.floor(r()*3);R(x,y-4-h,1,h,'#4f9e43');if(r()<.6){const c=col[Math.floor(r()*col.length)];R(x-1,y-5-h,2,2,c);R(x-1,y-5-h,1,1,shade(c,.25));}else R(x+1,y-5-h+1,1,2,'#84bc52');}}
function cfLowWall(x0,x1,yb,gaps){const C='#f6ead2',hi='#f6ead2';
const seg=(a,b)=>{if(b<=a)return;R(a,yb-11,b-a,11,CF_INK);R(a+1,yb-10,b-a-2,5,'#f6ead2');
R(a+1,yb-5,b-a-2,4,'#a06c48');for(let x=a+2;x<b-1;x+=5)R(x,yb-3,1,2,'#8a5a36');R(a+1,yb-3,b-a-2,1,'#8a5a36');R(a+1,yb-5,b-a-2,1,'#cf9670');
R(a,yb-16,b-a,6,CF_INK);R(a+1,yb-15,b-a-2,4,C);R(a+1,yb-15,b-a-2,1,hi);R(a+1,yb-12,b-a-2,1,'#dab78c');};
let a=x0;(gaps||[]).forEach(([g0,g1])=>{seg(a,g0);a=g1;});seg(a,x1);}
let cfDoorOpen=false,cfDoorWas=false;

function cafeWallA(){cfLowWall(-7,CFW+7,CFH,[[CF_DX-8,CF_DX+8]]);
R(CF_DX-8,CFH-6,16,6,'#d9c4a3');R(CF_DX-8,CFH-6,16,1,'#f6ead2');R(CF_DX-8,CFH-1,16,1,'#bc966c');
const d0=CF_DX-8;if(!cfDoorOpen){R(d0,CFH-16,16,16,CF_INK);R(d0+1,CFH-15,14,14,'#2f7a3a');R(d0+1,CFH-15,14,1,'#6f9474');R(d0+3,CFH-13,10,5,'#cfd6da');R(d0+3,CFH-13,10,1,'#ffffff');R(d0+12,CFH-7,2,2,'#f2d16b');}
else{R(d0,CFH-20,4,20,CF_INK);R(d0+1,CFH-19,2,18,'#2f7a3a');R(d0+1,CFH-19,1,18,'#6f9474');}
[[CF_DX+16,CF_DX+58],[150,200]].forEach(([a,b])=>{R(a,CFH-15,b-a,4,'#cfd6da');R(a,CFH-15,b-a,1,'#ffffff');for(let x=a+11;x<b;x+=12)R(x,CFH-15,1,4,'#f6ead2');});
cf3FlowerBox(CF_DX+64,144,CFH-15,23,0);cf3FlowerBox(206,228,CFH-15,5,1);}


const CF_SIDEWIN=[[-1,148,30],[CFW,104,26],[CFW,226,26]];
function cfDoorMat(){const x=CF_DX-9,y=CFH+2;R(x,y,19,8,CF_INK);R(x+1,y+1,17,6,'#c99b5c');for(let k=x+2;k<x+17;k+=2)R(k,y+1,1,6,'#a06c48');
R(x+7,y+2,5,1,'#6f9474');R(x+6,y+3,7,1,'#6f9474');R(x+7,y+4,5,2,'#f6ead2');R(x+9,y+5,1,1,'#6e4632');}
function cafeWallTops(){const C='#f6ead2',D='#dab78c',hi='#f6ead2',post='#6e4632';
const cap=(x,y,w,h)=>{R(x,y,w,h,CF_INK);R(x+1,y+1,w-2,h-2,C);};
R(-2,-10,CFW+4,10,'#f6ead2');R(-2,-10,CFW+4,1,'#f6ead2');


R(-10,-17,CFW+20,8,CF_INK);R(-9,-16,CFW+18,6,'#8a5a36');R(-9,-16,CFW+18,1,'#cf9670');R(-9,-12,CFW+18,2,'#6b4430');
for(let x=-6;x<CFW+8;x+=7)R(x,-9,3,2,'#6b4430');
if(winterOn()){R(-10,-18,CFW+20,2,'#ffffff');for(let x=-8;x<CFW+8;x+=9)R(x,-16,2,1,'#eef3f2');}
X.globalAlpha=.2;R(-2,-7,CFW+4,2,'#3b2a22');X.globalAlpha=1;

{const cx=CFW-46;R(cx,-48,12,32,CF_INK);R(cx+1,-47,10,31,'#cf7652');for(let y=-45;y<-18;y+=4){R(cx+1,y,10,1,'#8a5a36');R(cx+5+((y/4)%2?3:0),y-3,1,3,'#8a5a36');}R(cx-1,-50,14,3,CF_INK);R(cx,-49,12,1,'#8a5a36');
const tt=performance.now()/1000;if(winterOn()||skyState().night>.3)for(let k=0;k<3;k++){const p=((tt*.35+k/3)%1);X.globalAlpha=.5*(1-p);disc(cx+6+Math.round(Math.sin(p*5+k)*3),-52-Math.round(p*22),2+Math.round(p*2),'#eef3f2');X.globalAlpha=1;}}

cap(-8,-7,8,CFH-9);R(-7,-6,6,1,hi);R(-1,0,1,CFH-18,D);
cap(CFW,-7,8,CFH-9);R(CFW+1,-6,6,1,hi);R(CFW,0,1,CFH-18,D);
[[-9,-8],[CFW-1,-8],[-9,CFH-24],[CFW-1,CFH-24]].forEach(([x,y])=>{R(x,y,10,14,CF_INK);R(x+1,y+1,8,12,post);R(x+1,y+1,8,1,'#a06c48');R(x+3,y+3,4,1,'#5a3420');});
if(0)CF_SIDEWIN.forEach(([x,y,h])=>{const x0=x<0?-8:CFW;R(x0,y-2,8,h+4,CF_INK);R(x0+1,y,6,h,'#cfd6da');R(x0+1,y,6,2,'#ffffff');R(x0+1,y+Math.floor(h/2),6,1,'#f6ead2');R(x0+3,y,1,h,'#f6ead2');
R(x<0?x0-2:x0+7,y-3,3,h+6,'#a06c48');});

const ivy=(x,y0,y1,dir,seed)=>{const r=rng(seed);for(let y=y0;y<y1;y+=2){const xx=x+dir*Math.floor(r()*3);R(xx,y,1,2,'#2f7a3a');if(r()<.55){R(xx+dir,y,2,2,r()<.5?'#4f9e43':'#3c8a3a');if(r()<.3)R(xx+dir*2,y-1,1,1,'#84bc52');}}};
}



function cfWainscot(a,b,x0){const T=cfTh();R(a,-40,b-a,34,T.wain);R(a,-40,b-a,2,T.wainHi);R(a,-7,b-a,1,T.trim);}
function cafeSideWalls(L,Rt,nt){const top=-160,bot=CFH-12,T=cfTh(),P=T.wall,Tm=T.trim;


[[Math.floor(L)-2,-8],[CFW+8,Math.ceil(Rt)+2]].forEach(([a,b],side)=>{if(b<=a)return;R(a,top,b-a,bot-top,P);
cfWainscot(a,b,side?CFW+14:6-28*Math.ceil((6-a)/28));R(a,top,b-a,6,Tm);
R(a,-6,b-a,CFWALL+6,T.wain);R(a,-6,b-a,2,Tm);
X.fillStyle=X.createPattern(cf4FloorTile(),'repeat');X.fillRect(a,CFWALL,b-a,bot-CFWALL);
X.globalAlpha=.25;R(a,CFWALL,b-a,4,'#1d1a22');X.globalAlpha=1;
const px=side?CFW+70:-70;if(px>a+10&&px<b-10)cf4Pot(px,CFWALL+18,side);
const qx=side?CFW+70:-70,qy=CFWALL+150;if(qx>a+10&&qx<b-10)cf4Pot(qx,qy,1-side);});
}




const cfSkyHidden=T=>cfTall()&&T>=Math.min(-160,-RY-8);
window.__cafeSky=()=>({hidden:cfSkyHidden(-RY-1),top:-RY-1});
function cafeUpperWall(t,nt){const top=Math.min(-160,-RY-8),P=cfTh().wall,ink=CF_INK;
R(-10,top,CFW+20,top*-1+2,P);if(top<-160)R(-RX-2,top,W+4,-154-top,P);
R(-10,-6,CFW+20,2,cfTh().trim);R(-10,-4,CFW+20,4,P);
R(-10,top,CFW+20,6,cfTh().trim);

cfWainscot(-10,CFW+10,6);


const py=cfTitle.hidden?-112:Math.round((cfTitle.getBoundingClientRect().top+cfTitle.offsetHeight/2)/S-RY-13);
cfPrints(cafeDesk()?[[-60,py],[CFW+28,py]]:[[38,py],[CFW-70,py]]);cafeUpperWall2(t,nt);}


const CF_RRC={1:[1],2:[2,1],3:[3,1,1],4:[4,2,1,1],5:[5,3,2,1,1]};
function cfRR(x,y,w,h,c,r,top,bot){const k=CF_RRC[r]||[];X.fillStyle=c;for(let i=0;i<h;i++){let n=0;
if(top!==false&&i<k.length)n=k[i];if(bot!==false&&h-1-i<k.length)n=Math.max(n,k[h-1-i]);X.fillRect(x+n,y+i,w-2*n,1);}}
function cfPrints(at){const ink=CF_INK;
at.forEach(([x,y],i)=>{const cx=x+16,cy=y+13;
if(cfFine()){const c=cx+.5,d=cy+.5;fEll(c,d,14,14,ink);fEll(c,d,13.5,13.5,i?'#a8e0da':'#f4a7b9');fEll(c,d,11.5,11.5,'#fffdf7');fEll(c,d,11,11,'#fffdf7');if(i===0){fEll(c-.5,d+3.5,7,1.5,'#f4a7b9');fRRo(c-5,d-2,9,6.5,'#c69f72',2.5,'#a06c48',false,true);fRR(c-4.5,d-1.5,8,1,'#f6ead2',0);fRRo(c+3.5,d-.5,3,3,'#c69f72',1.5,'#a06c48');for(let k=0;k<3;k++)fRR(c-3+k*2.5,d-7+(k%2),.5,3,'#d9c4a3',.25);}else{fEll(c,d+4,9,1.5,'#a8e0da');fRRo(c-7,d-3,14,7,'#f6ead2',2,'#c69f72',true,false);fRR(c-6.5,d,13,1.5,'#f4a7b9',0);[c-4,c,c+4].forEach(px=>fEll(px,d-3.5,1.25,1.25,'#e8506c'));}return;}
disc(cx,cy,14,ink);disc(cx,cy,13,i?'#a8e0da':'#f4a7b9');disc(cx,cy,11,'#fffdf7');
if(i===0){const ux=cx-6,uy=cy-2;cfRR(ux,uy,10,8,'#c69f72',2,false,true);R(ux,uy,10,1,'#f6ead2');R(ux+10,uy+2,2,1,'#c69f72');R(ux+11,uy+2,1,3,'#c69f72');R(ux+10,uy+4,2,1,'#c69f72');
ell(cx-1,uy+9,8,1,'#f4a7b9');for(let k=0;k<3;k++)R(ux+2+k*3,uy-5+(k%2),1,3,'#d9c4a3');}
else{const kx=cx-8,ky=cy-2;cfRR(kx,ky,16,9,'#f6ead2',2,true,false);R(kx,ky+4,16,2,'#f4a7b9');R(kx,ky,16,2,'#fffdf7');ell(cx,ky+9,10,1,'#a8e0da');
[kx+3,kx+8,kx+13].forEach(px=>{disc(px,ky-1,1,'#e8506c');});}});}
function cafeUpperWall2(t,nt){const top=Math.min(-160,-RY-8),ink=CF_INK;

if(nt>.05){X.globalAlpha=nt*.1;R(-10,top,CFW+20,-top,'#17132e');X.globalAlpha=1;}
}
function cafeRoof(t){const sx=124,sw=84,sy=-30;
R(sx,sy,sw,16,CF_INK);R(sx+1,sy+1,sw-2,14,'#8a5a36');R(sx+3,sy+3,sw-6,10,'#1f5a2e');R(sx+1,sy+1,sw-2,1,'#dfa868');
const F={C:['###','#..','#..','#..','###'],O:['###','#.#','#.#','#.#','###'],F:['###','#..','##.','#..','#..'],E:['###','#..','##.','#..','###']};
const ngt=skyState().night,lit=ngt>.2?'#f2d16b':'#f6ead2';if(ngt>.2)cfGlow(sx+sw/2,sy+8,48,12,ngt*.28);
let cx=sx+sw/2-13;for(const ch of 'COFFEE'){F[ch].forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')R(cx+x,sy+6+y,1,1,lit);}));cx+=4;}
[[sx+8,sy+8],[sx+sw-12,sy+8]].forEach(([x,y])=>{R(x,y-1,4,3,'#f6ead2');R(x+4,y,1,1,'#f6ead2');});
const cx0=30,cy0=-24;R(cx0,cy0,12,18,CF_INK);R(cx0+1,cy0+1,10,17,'#a06c48');for(let y=cy0+3;y<cy0+18;y+=3){R(cx0+1,y,10,1,'#8a5a36');R(cx0+((y/3)%2?3:7),y-2,1,2,'#8a5a36');}
R(cx0-1,cy0-2,14,3,CF_INK);R(cx0,cy0-1,12,1,'#d9c4a3');
for(let k=0;k<3;k++){const p=(t*.25+k/3)%1;X.globalAlpha=.55*(1-p);disc(cx0+6+Math.round(Math.sin(p*6+k)*3),cy0-4-Math.round(p*22),2+Math.round(p*3),'#ffffff');}X.globalAlpha=1;
}
function cafeWallC(){cfLowWall(CF_WR+7,CFW+7,CF_FA);}

function drawBayTree(x,y){X.globalAlpha=.2;ell(x,y+1,6,1,'#4a3830');X.globalAlpha=1;
R(x-4,y-7,9,8,CF_INK);R(x-3,y-6,7,6,'#cf7652');R(x-3,y-6,7,1,'#cf9670');R(x-4,y-8,9,2,CF_INK);R(x-3,y-8,7,1,'#a06c48');R(x,y-14,1,6,'#6e4632');
disc(x,y-19,6,CF_INK);disc(x,y-19,5,'#3c8a3a');disc(x-1,y-20,4,'#4f9e43');disc(x-2,y-22,2,'#84bc52');}
function drawSign(x,y){X.globalAlpha=.2;ell(x,y+1,8,1,'#4a3830');X.globalAlpha=1;
R(x-7,y-16,15,16,CF_INK);R(x-6,y-15,13,14,'#2d2d35');R(x-6,y-15,13,1,'#8a5a36');R(x-7,y-1,2,1,CF_INK);R(x+6,y-1,2,1,CF_INK);
const ch='#f6ead2';R(x-3,y-12,7,1,ch);R(x-4,y-9,5,1,ch);R(x+2,y-9,2,2,'#dfa868');R(x-4,y-6,7,1,ch);R(x-4,y-4,4,1,'#f4a7b9');R(x+1,y-4,3,1,ch);}
function drawLavender(){const r=rng(9);R(-7,CF_FA+4,8,CFH-CF_FA-8,CF_INK);R(-6,CF_FA+5,6,CFH-CF_FA-10,'#a06c48');
for(let y=CF_FA+4;y<CFH-6;y+=3){R(-5+Math.floor(r()*4),y-3,1,4,'#5f9a50');R(-4+Math.floor(r()*4),y-4,1,2,r()<.5?'#8fa0d6':'#c9a6e8');}}
function drawBistroTable(x,y,t){X.globalAlpha=.2;ell(x,y+1,11,2,'#4a3830');X.globalAlpha=1;
R(x-1,y-9,3,9,CF_INK);R(x,y-9,1,8,'#6f9474');R(x-5,y-1,11,1,CF_INK);ell(x,y-11,13,4,CF_INK);ell(x,y-12,12,3,'#6f9474');ell(x,y-12,10,2,'#6f9474');R(x-7,y-14,8,1,'#b8e0a8');
R(x+2,y-17,4,5,CF_INK);R(x+3,y-16,2,3,'#ffd23f');const f=Math.floor(t*6)%3;R(x+3,y-18-(f===1?1:0),2,2,'#f6ead2');
cfCup(x-6,y-12);cfSteamAt(x-6,y-15,t,9);}

function drawParasol(x,y,t){const cy=y-44,rx=25,ry=9;
R(x,cy,1,30,'#cfd6da');R(x+1,cy,1,30,'#9f9ca2');

ell(x,cy+1,rx+1,ry+1,CF_INK);
for(let k=0;k<8;k++){const a0=k/8*Math.PI*2,a1=(k+1)/8*Math.PI*2,c=k%2?'#f6ead2':'#b8e0a8';X.beginPath();X.moveTo(x+.5,cy-3);
for(let u=a0;u<=a1+1e-6;u+=(a1-a0)/6)X.lineTo(Math.round(x+Math.cos(u)*rx),Math.round(cy+Math.sin(u)*ry));X.closePath();X.fillStyle=c;X.fill();}
for(let k=0;k<16;k++){const u=k/16*Math.PI*2,px=Math.round(x+Math.cos(u)*rx),py=Math.round(cy+Math.sin(u)*ry);if(Math.sin(u)>-.2){R(px-1,py,3,2,CF_INK);R(px,py,1,1,k%2?'#b8e0a8':'#f6ead2');}}
if(winterOn()){ell(x,cy-2,rx-9,ry-5,'#eef3f2');ell(x,cy-3,rx-10,ry-6,'#ffffff');}
R(x-1,cy-6,3,3,CF_INK);R(x,cy-5,1,1,'#ffd23f');}

function drawBistroBack(cx,y){X.globalAlpha=.2;ell(cx,y+1,6,1,'#4a3830');X.globalAlpha=1;
cf3RattanBack(cx,y-25,CF3_WEAVE_OUT,15);
if(cx<CF_T3[0]){R(cx-7,y-25,15,4,CF_INK);for(let k=-6;k<7;k++)R(cx+k,y-24,1,2,k%4<2?'#d9483b':'#f6ead2');R(cx+5,y-22,3,8,CF_INK);R(cx+6,y-22,1,7,'#d9483b');}}
function drawBistroFront(cx,y){cf3SeatFrontW(cx,y+1,CF3_WEAVE_OUT);}

function drawCafePlant(x,y){X.globalAlpha=.2;ell(x,y+1,7,1,'#4a3830');X.globalAlpha=1;
R(x-5,y-9,11,10,CF_INK);R(x-4,y-8,9,8,'#cf7652');R(x-4,y-8,9,1,'#cf9670');R(x-5,y-10,11,2,CF_INK);
[[-6,-18,'#3c8a3a'],[5,-17,'#3c8a3a'],[-2,-24,'#4f9e43'],[3,-26,'#4f9e43'],[-7,-26,'#4f9e43'],[0,-31,'#84bc52'],[7,-23,'#4f9e43']].forEach(([dx,dy,c])=>{
ell(x+dx,y+dy,5,3,CF_INK);ell(x+dx,y+dy,4,2,c);R(x+dx-2,y+dy-1,2,1,shade(c,.25));R(x+dx,y+dy,1,1,shade(c,-.25));});
R(x,y-22,1,12,'#2f7a3a');}
function cafeWindows(t,nt,wx){X.save();X.translate(136,0);cafeWindow(t,nt,wx);X.restore();}
function cafeWindow(t,nt,wx){if(cfFine())return cf5Window(t,nt,wx);
const x0=14,y0=6,w=68,h=29,night=nt>.5,dusk=nt>.2&&!night;
R(x0,y0,w,h,night?'#221a42':dusk?'#eab892':'#9fc4ef');R(x0,y0,w,8,night?'#221a42':dusk?'#e9b9a9':'#7fb2e8');
if(night)[[20,9],[33,8],[52,10],[70,8],[76,12]].forEach(([x,y])=>R(x,y,1,1,'#fffdf7'));
else{disc(64,11,3,'#ffffff');disc(68,12,3,'#ffffff');disc(60,13,2,'#ffffff');R(58,14,13,2,'#ffffff');}
const tr=night?'#1f5a2e':'#4f9e43',tl=night?'#1f5a2e':'#84bc52',hd=night?'#1f5a2e':'#3c8a3a';
R(34,22,3,10,night?'#4a3830':'#6e4632');disc(35,18,7,hd);disc(34,17,6,tr);disc(32,15,3,tl);
for(let x=x0;x<x0+w;x+=5){disc(x+2,29,3,hd);disc(x+1,28,2,tr);}
R(x0,30,w,h-24,night?'#1f5a2e':'#7dc46c');R(x0,30,w,1,night?'#1f5a2e':'#8fd17c');
if(winterOn()){const sn=night?'#9f9ca2':'#cfd6da';
R(x0,30,w,h-24,sn);R(32,11,5,1,sn);R(31,12,7,1,sn);for(let x=x0;x<x0+w;x+=5)R(x,26+((x*3)%2),4-((x>>2)%2),1,sn);}
if(wx==='rain'||wx==='storm')for(let i=0;i<12;i++){const x=x0+2+(i*17)%w,yy=y0+(t*(8+(i%3)*3)+i*9)%h;X.globalAlpha=.3;R(x,Math.max(y0,yy-5),1,Math.min(5,yy-y0),'#eef3f2');X.globalAlpha=.85;R(x,yy,1,2,'#eef3f2');X.globalAlpha=1;}
if(wx==='snow')for(let i=0;i<14;i++){const x=x0+((i*13+Math.floor(t*3+i))%w),yy=y0+((t*7+i*7)%h);R(x,yy,1,1,'#ffffff');}
X.globalAlpha=.25;for(let k=0;k<9;k++)R(x0+4+k,y0+12-k,1,2,'#ffffff');X.globalAlpha=1;

R(x0-3,y0-3,w+6,3,CF_INK);R(x0-3,y0+h,w+6,3,CF_INK);R(x0-3,y0-3,3,h+6,CF_INK);R(x0+w,y0-3,3,h+6,CF_INK);
R(x0-2,y0-2,w+4,1,'#ffffff');R(x0-2,y0+h+1,w+4,1,'#ffffff');R(x0-2,y0-2,1,h+4,'#ffffff');R(x0+w+1,y0-2,1,h+4,'#ffffff');
R(x0+w/2-1,y0,3,h,CF_INK);R(x0+w/2,y0,1,h,'#ffffff');R(x0,y0+12,w,3,CF_INK);R(x0,y0+13,w,1,'#ffffff');
R(x0-5,y0+h+3,w+10,3,CF_INK);R(x0-4,y0+h+3,w+8,2,'#ffffff');R(x0-4,y0+h+4,w+8,1,'#f6ead2');

[[x0-9,1],[x0+w+9,-1]].forEach(([cx,d])=>{for(let y=y0-4;y<y0+h+2;y++){const wd=y<y0+16?Math.round(9-(y-y0+4)/20*4):Math.round(5+(y-y0-16)/3),x=d>0?cx:cx-wd;
R(x,y,wd,1,'#f4a7b9');R(x,y,1,1,CF_INK);R(x+wd-1,y,1,1,CF_INK);for(let k=2;k<wd-1;k+=3)R(d>0?x+k:x+wd-1-k,y,1,1,'#eba3bb');R(d>0?x+1:x+wd-2,y,1,1,'#fde4d0');
if(y===y0+h+1)R(x,y,wd,1,CF_INK);}
R(d>0?cx:cx-6,y0+15,6,2,'#ffd23f');R(d>0?cx:cx-6,y0+15,6,1,'#f2d16b');});
R(x0-10,y0-6,w+20,2,'#8a5a36');R(x0-11,y0-7,3,4,CF_INK);R(x0+w+8,y0-7,3,4,CF_INK);
}

const CF_LAMPX=[76,140];
function cafeBarWall(){X.save();X.beginPath();X.rect(34,3,43,35);X.clip();X.translate(-72,0);cafeBarWall0();X.restore();}
function cafeBarWall0(){if(cfFine())return cf5BarWall0();
const bx=106,by=4,T=cfTh();cfRR(bx,by,42,32,CF_INK,4);cfRR(bx+1,by+1,40,30,T.trim,3);cfRR(bx+3,by+3,36,26,'#fffdf7',2);
const ch=T.ink;R(bx+11,by+6,20,2,ch);
R(bx+6,by+12,5,4,ch);R(bx+11,by+13,1,2,ch);R(bx+7,by+12,3,1,'#8a5a36');R(bx+5,by+16,7,1,'#dfa868');
[11,8,10].forEach((w,i)=>R(bx+15,by+12+i*3,w,1,ch));
R(bx+6,by+22,5,2,'#6a3aa0');R(bx+7,by+21,2,1,'#ffd23f');R(bx+15,by+22,9,1,ch);
R(bx+28,by+12,7,3,'#dfa868');R(bx+28,by+12,1,3,'#5a3420');R(bx+34,by+12,1,3,'#5a3420');R(bx+27,by+17,9,1,ch);
R(bx+28,by+21,7,3,'#a06c48');R(bx+30,by+20,3,1,'#f2d16b');R(bx+27,by+26,8,1,ch);

[17,31].forEach(y=>{R(160,y,44,3,CF_INK);R(161,y,42,2,'#a06c48');R(161,y,42,1,'#dfa868');});
[[162,'#f4a7b9',8],[171,'#fffdf7',7],[180,'#9fc4ef',9],[190,'#f2d16b',7],[198,'#b8e0a8',6]].forEach(([x,c,h])=>{R(x,17-h,7,h,CF_INK);R(x+1,18-h,5,h-2,c);R(x+1,18-h,1,h-2,'#ffffff');R(x,16-h,7,1,CF_INK);});
[[163,'#fffdf7'],[174,'#f4a7b9'],[185,'#fffdf7'],[196,'#9fc4ef']].forEach(([x,c])=>{R(x,25,7,6,CF_INK);R(x+1,26,5,4,c);R(x+7,26,2,3,CF_INK);});
}
function cafeLamps(nt){CF_LAMPX.forEach(x=>{const y=54;R(x,-7,1,y-5+7,CF_INK);
R(x-5,y-3,11,1,CF_INK);R(x-6,y-2,13,5,CF_INK);R(x-5,y-2,11,4,'#5f9a50');R(x-5,y-2,11,1,'#b8e0a8');R(x-3,y-3,7,1,CF_INK);
R(x-4,y+3,9,1,nt>.2?'#f6ead2':'#f7d3b5');});}

const CF_SCONCE=[];
function cafeClock(){const x=16,y=12,d=new Date(),h=(d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,m=d.getMinutes()/60*Math.PI*2;
disc(x,y,6,CF_INK);disc(x,y,5,'#fffdf7');R(x,y-4,1,1,CF_INK);R(x+4,y,1,1,CF_INK);R(x,y+4,1,1,CF_INK);R(x-4,y,1,1,CF_INK);
for(let i=1;i<=4;i++)R(Math.round(x+Math.sin(m)*i),Math.round(y-Math.cos(m)*i),1,1,CF_INK);for(let i=1;i<=2;i++)R(Math.round(x+Math.sin(h)*i),Math.round(y-Math.cos(h)*i),1,1,'#cf7652');R(x,y,1,1,CF_INK);}
function cafeSconces(nt){CF_SCONCE.forEach(([x,y])=>{R(x-1,y,3,5,CF_INK);R(x,y+1,1,3,'#dfa868');R(x,y-2,1,2,CF_INK);
R(x-4,y-6,9,5,CF_INK);R(x-3,y-5,7,3,nt>.2?'#f7d3b5':'#f6ead2');R(x-3,y-5,7,1,'#fffdf7');R(x-2,y-1,5,1,nt>.2?'#f2d16b':'#f6ead2');});}

const CF_TR=120;

function cfCushion(x,y,w,h,c){const hl=shade(c,.22),dk=shade(c,-.22);
R(x+1,y,w-2,1,CF_INK);R(x,y+1,w,h-2,CF_INK);R(x+1,y+h-1,w-2,1,CF_INK);R(x+1,y+1,w-2,h-2,c);
[[1,1],[w-2,1],[1,h-2],[w-2,h-2]].forEach(([a,b])=>R(x+a,y+b,1,1,CF_INK));
R(x+2,y+1,w-5,1,hl);R(x+1,y+2,1,h-5,hl);R(x+2,y+h-2,w-4,1,dk);R(x+w-2,y+3,1,h-5,dk);R(x+(w>>1),y+(h>>1),1,1,dk);R(x+(w>>1)-1,y+(h>>1)-1,1,1,shade(c,-.1));}
function cfCup(x,y){R(x-4,y+2,9,2,'#a06c48');R(x-3,y+2,7,1,'#fffdf7');
R(x-3,y-3,7,6,'#a06c48');R(x-2,y-2,5,4,'#fffdf7');R(x-2,y-2,5,1,'#8a5a36');R(x+1,y-1,2,3,'#d9c4a3');R(x+4,y-2,2,1,'#a06c48');R(x+5,y-1,1,2,'#a06c48');R(x+4,y+1,1,1,'#a06c48');}

function cfSteamAt(x,y,t,s){for(let k=0;k<2;k++){const p=(t*.45+s*.37+k*.5)%1;X.globalAlpha=.5*(1-p);R(x+Math.round(Math.sin(p*5+s+k*2)),y-Math.round(p*6),1,3,'#ffffff');}X.globalAlpha=1;}

function drawWinBenchSeat(x0,x1){R(x0,60,x1-x0,7,CF_INK);R(x0+1,61,x1-x0-2,5,'#cf7652');R(x0+1,61,x1-x0-2,1,'#cf9670');R(x0+1,65,x1-x0-2,1,'#cf7652');
R(x0,66,x1-x0,11,CF_INK);R(x0+1,66,x1-x0-2,10,'#c69f72');for(let x=x0+12;x<x1-4;x+=13){R(x,67,1,8,'#8a5a36');R(x+1,67,1,8,'#dab78c');}R(x0+1,66,x1-x0-2,1,'#dab78c');R(x0+1,75,x1-x0-2,1,'#a06c48');}

function drawWinBench2(){X.globalAlpha=.2;R(307,77,74,2,'#8a5a36');X.globalAlpha=1;
cfCushion(311,46,20,15,'#b8e0a8');cfCushion(334,44,20,17,'#cf7652');cfCushion(356,46,21,15,'#f6ead2');drawWinBenchSeat(306,382);}
function drawWinBench(){
X.globalAlpha=.2;R(11,77,74,2,'#8a5a36');X.globalAlpha=1;
cfCushion(15,45,20,16,'#ffd23f');cfCushion(38,47,19,14,'#f4a7b9');cfCushion(59,44,21,17,'#9fc4ef');
drawWinBenchSeat(10,86);}
function drawBenchFront(x){g.save();g.beginPath();g.rect(x-9,60,19,17);g.clip();if(x>200)drawWinBenchSeat(306,382);else drawWinBenchSeat(10,86);g.restore();}

function drawLongBench(){const {x0,x1,y}=CF_LONG;
R(x0+3,y-19,x1-x0-6,6,CF_INK);R(x0+4,y-18,x1-x0-8,4,'#caa476');R(x0+4,y-18,x1-x0-8,1,'#dab78c');R(x0+4,y-15,x1-x0-8,1,'#c99b5c');
for(let x=x0+30;x<x1-10;x+=34)R(x,y-17,1,2,'#c99b5c');
[x0+6,x1-9].forEach(x=>{R(x,y-13,3,3,CF_INK);R(x+1,y-13,1,2,'#8a5a36');});}


function drawLongTable(t){const {x0,x1,y}=CF_LONG,w=x1-x0;
X.globalAlpha=.2;R(x0+5,y+12,w,3,'#3b2a22');X.globalAlpha=1;


[x0+4,x1-9].forEach(x=>{R(x,y+1,5,12,CF_INK);R(x+1,y+1,3,11,'#caa476');R(x+1,y+1,1,11,'#dab78c');R(x+3,y+1,1,11,'#bc966c');R(x,y+5,5,1,CF_INK);R(x,y+9,5,1,CF_INK);});
R(x0+1,y-12,w-2,1,CF_INK);R(x0,y-11,w,11,CF_INK);R(x0+1,y-11,w-2,11,'#dab78c');
R(x0+2,y-11,w-4,1,'#f6ead2');R(x0+1,y-10,1,9,'#f6ead2');R(x1-2,y-10,1,9,'#caa476');
R(x0+2,y-8,w-4,1,'#c69f72');R(x0+2,y-3,w-4,1,'#c69f72');R(x0+38,y-10,1,2,'#c69f72');R(x0+71,y-2,1,2,'#c69f72');R(x0+20,y-2,1,2,'#c69f72');
R(x0+10,y-8,w-20,5,'#c96f6f');R(x0+11,y-7,w-22,3,'#f6ead2');R(x0+11,y-7,w-22,1,'#fffdf7');
R(x0,y,w,3,CF_INK);R(x0+1,y,w-2,2,'#caa476');R(x0+1,y,w-2,1,'#dab78c');R(x0+1,y,1,2,'#bc966c');R(x1-2,y,1,2,'#bc966c');
[[x0+16,y-5],[x0+66,y-6],[x0+94,y-5]].forEach(([x,yy],i)=>{cfCup(x,yy);cfSteamAt(x,yy-3,t,i+3);});
{const jx=x0+41;[[jx-1,-17,'#f4a7b9'],[jx+3,-18,'#fffdf7'],[jx+5,-15,'#f2d16b']].forEach(([x,dy,c])=>cf3Spr(x,y+dy,['.c.','cdc','.c.','.g.','.g.'],{c,d:c==='#f2d16b'?'#c99b5c':'#f2d16b',g:'#4f9e43'}));
cf3Spr(jx,y-12,['kkkkkk','kwaask','kwaask','kwaask','kwaask','kwaask','.kkkk.'],{k:CF_INK,w:'#ffffff',a:'#a8e0da',s:'#cfd6da'});}
{const px=x0+50;R(px,y-11,11,6,CF_INK);R(px+1,y-10,9,4,'#fffdf7');R(px+2,y-9,5,1,'#9f9ca2');R(px+2,y-7,7,1,'#b5aa93');R(px+8,y-9,1,1,'#9f9ca2');}
cf3Spr(x0+76,y-10,['...r...','..kkk..','.kFFFk.','.kCCCk.','kkkkkkk','kwwwwwk','.kkkkk.'],{k:CF_INK,r:'#d9483b',F:'#f6ead2',C:'#8a5a36',w:'#fffdf7'});
const f=Math.floor(t*6)%3;const kx=x0+26;R(kx,y-9,5,6,CF_INK);R(kx+1,y-8,3,4,'#dfa868');R(kx+1,y-8,3,1,'#dab78c');R(kx+2,y-11-(f===1?1:0),1,2,'#f2a03a');R(kx+2,y-10,1,1,'#f6ead2');
}

function drawCakeCase(){const x=106,y=60;
R(x+1,y,32,1,CF_INK);R(x,y+1,34,26,CF_INK);R(x+1,y+1,32,17,'#eef3f2');R(x+1,y+9,32,1,'#cfd6da');
R(x+3,y+4,9,4,'#fffdf7');R(x+3,y+4,9,1,'#f6ead2');R(x+4,y+5,2,2,'#f4a7b9');R(x+8,y+5,2,2,'#f4a7b9');
R(x+14,y+3,8,5,'#5a3420');R(x+14,y+3,8,1,'#f6ead2');R(x+17,y+2,2,1,'#d9483b');
R(x+24,y+5,8,3,'#dfa868');R(x+24,y+4,8,1,'#d9483b');
[[x+3,'#f2d16b'],[x+8,'#f2d16b']].forEach(([cx,c])=>{R(cx,y+13,4,4,c);R(cx,y+12,2,1,c);R(cx,y+16,4,1,'#dfa868');});
R(x+15,y+13,4,4,'#c99b5c');R(x+15,y+11,4,2,'#f4a7b9');R(x+21,y+13,4,4,'#c99b5c');R(x+21,y+11,4,2,'#fffdf7');
[[x+27,y+13,'#f2a03a'],[x+28,y+15,'#f2a03a']].forEach(([cx,cy,c])=>{R(cx,cy,5,2,c);R(cx,cy,5,1,shade(c,.2));});
X.globalAlpha=.5;R(x+2,y+2,1,6,'#ffffff');R(x+3,y+2,1,2,'#ffffff');X.globalAlpha=1;
R(x+1,y+18,32,8,'#f6ead2');R(x+1,y+18,32,1,'#fffdf7');R(x+1,y+25,32,1,'#d9c4a3');}
function drawCafeCounter(t){X.save();X.translate(CF_BX,0);drawCafeCounter0(t);X.restore();}
function drawCafeCounter0(t){
const x0=104,x1=224;
R(x0,84,x1-x0,6,CF_INK);R(x0+1,85,x1-x0-1,4,'#dab78c');R(x0+1,85,x1-x0-1,1,'#f7d3b5');R(x0+1,88,x1-x0-1,1,'#c99b5c');
R(x0+1,90,x1-x0-1,21,CF_INK);R(x0+2,90,x1-x0-3,20,'#c69f72');for(let x=x0+9;x<x1-4;x+=11){R(x,92,1,16,'#a06c48');R(x+1,92,1,16,'#dab78c');}R(x0+2,108,x1-x0-3,2,'#a06c48');
R(x0+2,90,x1-x0-3,2,'#b8e0a8');R(x0+2,90,x1-x0-3,1,'#b8e0a8');

R(136,95,44,9,CF_INK);R(137,96,42,7,'#5f9a50');R(137,96,42,1,'#84bc52');
{const F={C:['###','#..','#..','#..','###'],A:['.#.','#.#','###','#.#','#.#'],F:['###','#..','##.','#..','#..'],E:['###','#..','##.','#..','###'],I:['#','#','#','#','#'],D:['##.','#.#','#.#','#.#','##.']};
let cx=140;for(const ch of 'CAFE IDA'){if(ch===' '){cx+=3;continue;}const f=F[ch];f.forEach((r,y)=>[...r].forEach((c,x)=>{if(c==='#')R(cx+x,97+y,1,1,'#f6ead2');}));cx+=f[0].length+1;}}
drawCakeCase();

const ex=184,ey=64;R(ex,ey,21,22,CF_INK);R(ex+1,ey+1,19,20,'#cfd6da');R(ex+1,ey+1,19,2,'#eef3f2');R(ex+18,ey+3,2,17,'#9f9ca2');R(ex+3,ey+5,4,3,'#fffdf7');
R(ex+7,ey+9,6,3,CF_INK);R(ex+12,ey+10,8,2,CF_INK);R(ex+18,ey+9,2,1,'#4a3830');R(ex+8,ey+15,5,5,CF_INK);R(ex+9,ey+16,3,3,'#fffdf7');R(ex+9,ey+16,3,1,'#8a5a36');R(ex+2,ey+19,17,1,'#9f9ca2');
R(ex-2,ey+6,1,10,'#cfd6da');R(ex-3,ey+15,2,1,'#cfd6da');R(ex+4,ey-4,5,4,CF_INK);R(ex+5,ey-3,3,2,'#fffdf7');R(ex+13,ey-3,4,3,'#dfa868');R(ex+13,ey-3,4,1,CF_INK);
if(cfOrd)for(let k=0;k<3;k++){const q=(t*1.6+k*.33)%1;X.globalAlpha=.75*(1-q);R(ex+9+Math.round(Math.sin(q*6+k)*2),ey+12-Math.round(q*14),2,2,'#ffffff');}X.globalAlpha=1;
const p=cfSteam%3.2;if(p<1.4){X.globalAlpha=Math.max(0,.7-p*.5);R(ex-4,ey+10-Math.round(p*8),2,2,'#ffffff');R(ex-4+Math.round(Math.sin(p*5)),ey+7-Math.round(p*9),2,2,'#ffffff');X.globalAlpha=1;}
R(208,78,6,7,CF_INK);R(209,79,4,6,'#fffdf7');R(209,79,4,1,'#cfd6da');
R(216,81,6,4,CF_INK);R(217,81,4,3,'#f2d16b');R(218,80,2,1,CF_INK);
R(142,77,7,9,CF_INK);R(143,78,5,7,'#cfd6da');R(144,81,3,3,'#ffd23f');R(143,78,5,1,'#ffffff');R(144,80,1,1,'#f2d16b');
R(166,70,7,15,CF_INK);R(167,71,5,13,'#2d2d35');R(167,71,1,13,'#9f9ca2');R(165,64,9,7,CF_INK);R(166,65,7,5,'#eef3f2');R(166,67,7,3,'#5a3420');R(167,67,1,1,'#8a5a36');R(169,78,3,2,'#cfd6da');
[0,3,6].forEach(k=>{R(173,82-k,8,4,CF_INK);R(174,83-k,6,2,'#fffdf7');});
}
function drawStool(x,y){if(cfFine())return cf5Stool(x,y);X.globalAlpha=.2;ell(x,y+1,6,1,'#8a5a36');X.globalAlpha=1;
R(x,y-12,2,12,'#2d2d35');R(x-4,y-5,10,1,'#2f7590');R(x-4,y-1,10,1,CF_INK);ell(x+1,y-13,6,2,CF_INK);ell(x+1,y-14,5,1,'#f4a7b9');R(x-3,y-15,6,1,'#fde4d0');}



const CF_CAT_ART=['..k..k............','.kOkkOk..kkkkkk...','.kOOOOk.kOOoOOOkk.','kOOOOOOkOOOoOOoOOk','kOkkOOOOOoOOOoOOOk','kOOOpOOOOoOOOoOOOk','.kOOOOkLLLLLLLLLLk','..kkkkkkkkkkkkkkk.'];
const CF_CAT_PAL={k:'#2a2430',O:'#f2a03a',o:'#cf7652',L:'#dfa868',p:'#e8506c'};
function drawCatBed(x,y,t){X.globalAlpha=.2;ell(x,y+1,14,2,'#8a5a36');X.globalAlpha=1;
ell(x,y-3,14,5,CF_INK);ell(x,y-3,13,4,'#8a5a36');ell(x,y-4,11,3,'#f6ead2');for(let k=-11;k<=11;k+=3)R(x+k,y,1,1,'#5a3420');
CF_CAT_ART.forEach((r,yy)=>[...r].forEach((ch,xx)=>{if(CF_CAT_PAL[ch])R(x-9+xx,y-12+yy,1,1,CF_CAT_PAL[ch]);}));
if(Math.sin(t*1.6)>0)R(x+1,y-10,4,1,CF_CAT_PAL.L);
if((t%5)<.5){R(x+8,y-12,3,3,CF_INK);R(x+9,y-11,1,2,CF_CAT_PAL.O);R(x+9,y-12,1,1,CF_CAT_PAL.o);}
const z=(t*.5)%2;if(z<1){X.globalAlpha=1-z;const a=x-14,c=y-18-Math.round(z*5);R(a,c,4,1,'#2f7590');R(a+2,c+1,1,1,'#2f7590');R(a+1,c+2,1,1,'#2f7590');R(a,c+3,4,1,'#2f7590');X.globalAlpha=1;}}
function drawRoundTable(x,y,t){if(cfFine())return cf5RoundTable(x,y,t);
X.globalAlpha=.2;ell(x,y+1,12,2,'#8a5a36');X.globalAlpha=1;
cf3RoundTop(x,y);
cf3Spr(x-11,y-22,['....kk.....','...kbbk....','..kkkkkk.k.','.kbwbbbbkbk','kbwbbbbbkk.','kbbbbbbbk..','.kbbbbbk...','..kkkkk....'],{k:CF_INK,b:'#7fb2e8',w:'#eef3f2'});
cf3Spr(x+5,y-17,['...r...','..kkk..','.kFFFk.','.kCCCk.','kkkkkkk','kwwwwwk','.kkkkk.'],{k:CF_INK,r:'#d9483b',F:'#f6ead2',C:'#8a5a36',w:'#fffdf7'});
cfSteamAt(x-1,y-21,t,8);}

function drawLoveTable(x,y,t){if(cfFine())return cf5LoveTable(x,y,t);
X.globalAlpha=.2;ell(x,y+1,12,2,'#8a5a36');X.globalAlpha=1;
cf3RoundTop(x,y);
R(x-2,y-21,3,7,CF_INK);R(x-1,y-20,1,6,'#cfd6da');R(x-1,y-25,1,4,'#4f9e43');R(x,y-23,2,1,'#4f9e43');R(x-2,y-28,3,3,'#d9483b');R(x-1,y-28,1,1,'#c96f6f');
R(x+4,y-20,3,6,CF_INK);R(x+5,y-19,1,5,'#fffdf7');const f=Math.floor(t*7)%3;R(x+5,y-22-(f===1?1:0),1,2,'#f2a03a');R(x+5,y-21,1,1,'#f6ead2');
[x-13,x+7].forEach(cx=>cf3Spr(cx,y-18,['kkkkkk..','kwwwdkkk','kwwwdk.k','kwwwdkkk','.kkkk...','kSSSSSk.','.kkkkk..'],{k:'#8a5a36',w:'#fffdf7',d:'#d9c4a3',S:'#eef3f2'}));
cfSteamAt(x-9,y-20,t,5);cfSteamAt(x+11,y-20,t,6);}


const CF_CH_BACK=['...kkkkk...','..kwwwwwk..','.kwkkkkkwk.','.kwk...kwk.','.kwk.k.kwk.','.kwkkwkkwk.','.kwk.k.kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.','.kwk...kwk.'];
const CF_CH_PAL={k:'#2a2430',w:'#c99b5c'};
function drawCafeChairBack(cx,y){X.globalAlpha=.2;ell(cx,y+1,6,1,'#5a3420');X.globalAlpha=1;
CF_CH_BACK.forEach((r,j)=>[...r].forEach((c,i)=>{if(CF_CH_PAL[c])R(cx-5+i,y-25+j,1,1,CF_CH_PAL[c]);}));R(cx-3,y-24,3,1,'#dfa868');
if(cx===CF_LOVE[0]-23){R(cx-5,y-26,11,4,CF_INK);R(cx-4,y-25,9,2,'#c99b5c');R(cx-4,y-25,9,1,'#dfa868');R(cx-5,y-22,4,10,CF_INK);R(cx-4,y-22,2,9,'#c99b5c');R(cx+2,y-22,4,7,CF_INK);R(cx+3,y-22,2,6,'#c99b5c');}}
function drawCafeChair(cx,y){drawCafeChairBack(cx,y);drawSeatFront(cx,y);}

function drawSeatFront(cx,y){R(cx-6,y-10,13,4,CF_INK);for(let k=-5;k<=5;k++){R(cx+k,y-9,1,2,(k+cx)%2?'#dfa868':'#c99b5c');}R(cx-5,y-9,11,1,'#dab78c');
R(cx-5,y-6,1,6,CF_INK);R(cx+5,y-6,1,6,CF_INK);R(cx-3,y-6,1,5,'#8a5a36');R(cx+3,y-6,1,5,'#8a5a36');R(cx-5,y-3,11,1,'#8a5a36');}

function cfRecCol(){return (CF_RECS.find(r=>r[0]===cfRec)||CF_RECS[0])[2];}
function drawRecord(t){const x=CF_REC.x,y=CF_REC.y,on=typeof Lofi!=='undefined'&&Lofi.on;
X.globalAlpha=.2;R(x-17,y,34,2,'#8a5a36');X.globalAlpha=1;
R(x-16,y-20,33,20,CF_INK);R(x-15,y-19,31,18,'#c69f72');R(x-15,y-19,31,1,'#dab78c');R(x-15,y-11,31,1,'#8a5a36');[[-8,-15],[7,-15],[-8,-6],[7,-6]].forEach(([a,b])=>R(x+a,y+b,3,1,'#8a5a36'));R(x-14,y,2,1,CF_INK);R(x+12,y,2,1,CF_INK);
[x-15,x+9].forEach(sx=>{R(sx,y-33,7,13,CF_INK);R(sx+1,y-32,5,11,'#dab78c');R(sx+1,y-30,5,5,'#4a3830');R(sx+2,y-24,3,1,'#4a3830');});
R(x-8,y-26,17,6,CF_INK);R(x-7,y-25,15,4,'#2d2d35');R(x-6,y-26,10,2,'#1d1a22');R(x-2,y-26,2,1,cfRecCol());
if(on){const a=Math.floor(t*6)%4;R(x-6+[1,8,8,1][a],y-26+[0,0,1,1][a],1,1,'#2f7590');}
R(x+5,y-29,1,4,'#cfd6da');R(x+3,y-27,3,1,'#cfd6da');
if(on){const k=(t*.8)%1;X.globalAlpha=1-k;const nx=x+Math.round(Math.sin(t*2)*2),ny=y-37-Math.round(k*10);R(nx,ny,1,3,CF_INK);R(nx-2,ny+2,2,2,CF_INK);X.globalAlpha=1;}}
function drawRecCrate(){const x=205,y=265;R(x-8,y-13,17,13,CF_INK);
[['#dfa868',-6],['#7fb2e8',-3],['#7dc46c',1],['#c99b5c',4]].forEach(([c,dx],i)=>{R(x+dx,y-18+(i%2),4,6,CF_INK);R(x+dx,y-17+(i%2),3,5,c);});
R(x-7,y-12,15,11,'#a06c48');R(x-7,y-12,15,1,'#dfa868');R(x-7,y-7,15,1,'#8a5a36');}







const IDA_TRIPS=[{to:[CF_TA[0]+4,CF_TA[1]-6],w:[CF_TA[0]+3,CF_TA[1]-11],a:3,via:[[100,136],[62,150]]},
{to:[CF_LOVE[0]+4,CF_LOVE[1]-6],w:[CF_LOVE[0]+3,CF_LOVE[1]-11],a:3,via:[[150,136],[150,222],[178,236]]},
{to:[CF_T2[0]+4,CF_T2[1]-6],w:[CF_T2[0]+3,CF_T2[1]-11],a:3,via:[[150,138]]},
{to:[CF_T3[0]+5,CF_T3[1]-6],w:[CF_T3[0]+3,CF_T3[1]-10],a:2,via:[[100,136],[116,222],[116,300],[CF_DX,CFH-10],[CF_DX,CFH+14]]}];
const IDA_CYC=90,IDA_SP=24,IDA_WIPE=7;
function idaPath(k){return [[CF_IDA.x,CF_IDA.y],[CF_BARGAP,CF_IDA.y],[CF_BARGAP,124],...IDA_TRIPS[k].via,IDA_TRIPS[k].to];}
function idaAlong(P,d){for(let i=1;i<P.length;i++){const [ax,ay]=P[i-1],[bx,by]=P[i],l=Math.hypot(bx-ax,by-ay);
if(d<=l||i===P.length-1){const u=l?clamp(d/l,0,1):1;return {x:ax+(bx-ax)*u,y:ay+(by-ay)*u,dx:bx-ax,dy:by-ay};}d-=l;}return {x:P[0][0],y:P[0][1],dx:0,dy:0};}


let idaHold=null,idaRet=null,idaSkip=false;
function idaRetState(){const P=idaRet.P;let len=0;for(let i=1;i<P.length;i++)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
const d=(Date.now()/1000-idaRet.t0)*IDA_SP;if(d>=len)return null;const p=idaAlong(P,d),x=Math.round(p.x),y=Math.round(p.y);
return {x,y,out:x<CF_BARGAP||y>CF_IDA.y,walk:true,back:p.dy<-.5};}
function idaState(){
if(!idaP.hidden||idaBusy){if(!idaHold){const c=(idaRet&&idaRetState())||idaClock();idaHold={x:c.x,y:c.y,out:c.out,walk:false,back:false,wipe:null,sit:c.sit,away:c.away};idaRet=null;}return idaHold;}
if(idaHold){if(idaHold.out&&idaHold.sit===undefined&&!idaHold.away&&idaNow().a.act==='serve'){const {x,y}=idaHold;let k=0,bd=1e9;IDA_TRIPS.forEach((T,i)=>{const d=Math.hypot(T.to[0]-x,T.to[1]-y);if(d<bd){bd=d;k=i;}});
idaRet={t0:Date.now()/1000,P:[[x,y],...IDA_TRIPS[k].via.slice().reverse(),[CF_BARGAP,124],[CF_BARGAP,CF_IDA.y],[CF_IDA.x,CF_IDA.y]]};idaSkip=true;}idaHold=null;}
if(idaRet){const r=idaRetState();if(r)return r;idaRet=null;}
const c=idaClock();if(idaSkip&&idaNow().a.act!=='serve')idaSkip=false;if(idaSkip){if(!c.out&&!c.walk)idaSkip=false;else return {x:CF_IDA.x,y:CF_IDA.y,out:false,walk:false,back:false,wipe:null};}
return c;}



function idaNow(){const now=townNow(),s=((now%TOWN_DAY)+TOWN_DAY)%TOWN_DAY,h=s/TOWN_H;
for(const a of FOLK_IDA.day){const h0=a.from,h1=a.to,hh=h1>24&&h<h0?h+24:h;if(hh>=h0&&hh<h1)return {a,e:(hh-h0)*TOWN_H,len:(h1-h0)*TOWN_H};}
return {a:FOLK_IDA.day[1],e:0,len:TOWN_DAY};}
function idaTalkNow(){const st=idaState();if(st.away)return 'none';if(st.walk&&st.trip)return 'brief';return idaNow().a.talk;}
const idaAwayNow=()=>!!idaState().away;
function idaBreakSeat(){const A=idaNow().a,taken=new Set();if(typeof cSeat==='number'&&cSeat!==null)taken.add(cSeat);
try{livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs)taken.add(p.cs-1);});}catch(e){}
const L=A.seats||[10];return L.find(q=>!taken.has(q))??L[0];}

function idaWayTo(seat){const [sx,sy]=CF_SEATS[seat],head=[[CF_IDA.x,CF_IDA.y],[CF_BARGAP,CF_IDA.y],[CF_BARGAP,124]];
return seat===10?head.concat([[150,136],[150,206],[sx,206],[sx,sy]]):head.concat([[150,138],[sx,sy+6],[sx,sy]]);}
const IDA_OUT=()=>[[CF_IDA.x,CF_IDA.y],[CF_BARGAP,CF_IDA.y],[CF_BARGAP,124],[100,136],[100,208],[40,214],[CF_DX,CFH-10],[CF_DX,CFH+14],[CF_DX,CF_TB+12],[CF_DX,CF_TB+40]];

const idaOutAt=(x,y)=>x<CF_BARGAP||y>CF_IDA.y;
function idaTrip(P,e,len,end){const L=tLen(P),tw=L/IDA_SP;
if(e<tw){const p=idaAlong(P,e*IDA_SP),x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back:p.dy<-.5,wipe:null,trip:1};}
if(e>len-tw){const p=idaAlong(P,L-(e-(len-tw))*IDA_SP),x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back:p.dy>.5,wipe:null,trip:1};}
return end;}

const IDA_NOTE={x:CF_IDA.x-5,y:83};
function idaNote(t){const x=IDA_NOTE.x,y=IDA_NOTE.y;X.globalAlpha=.25;R(x,y+5,11,1,'#3b2a22');X.globalAlpha=1;R(x-1,y,12,5,CF_INK);R(x,y+1,10,3,'#fffdf7');R(x,y+1,10,1,'#f6ead2');R(x+1,y+2,6,1,'#b5aa93');R(x+8,y+2,1,1,'#e8506c');R(x+3,y-1,3,2,'#9f9ca2');R(x+4,y-1,1,1,'#b5aa93');}

function idaTray(t){const x=CF_IDA.x+10,y=81;R(x-1,y+3,20,3,CF_INK);R(x,y+3,18,2,'#9f9ca2');R(x,y+3,18,1,'#cfd6da');
for(let i=0;i<4;i++){const rx=x+1+i*4;R(rx,y,4,4,CF_INK);R(rx+1,y+1,2,2,'#f2a03a');R(rx+1,y+1,2,1,'#dfa868');}}
function idaNoteSay(){const A=idaNow().a;cfThing={t:'A note on the counter: "'+(A.note||'Back soon. Ida')+'"',x:IDA_NOTE.x+5,y:IDA_NOTE.y-2,until:performance.now()+6500};try{Sfx.paper(.3);}catch(e){}}
function idaClock(){
const D=idaNow(),A=D.a;
if(A.act==='bake')return {x:CF_IDA.x,y:CF_IDA.y,out:false,walk:false,back:false,wipe:null,bake:true};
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

function idaCloth(st,t){const x=st.x,y=st.y,top=CF_LOOK.top,skin=CF_LOOK.skin,T=typeof st.wipe==='number'?IDA_TRIPS[st.wipe]:null;
const [wx,wy]=T&&T.w?[T.w[0]-1,T.w[1]-2]:[x+4,y-9],amp=T&&T.a||3;
const hx=wx+Math.round(Math.sin(t*3.2)*amp),hy=wy+Math.round(Math.sin(t*6.4)*.8);
X.globalAlpha=.55;R(hx-4+Math.round(Math.sin(t*3.2+2.2)*2),hy+2,3,1,'#ffffff');X.globalAlpha=1;
R(hx-3,hy,8,4,CF_INK);R(hx-2,hy+1,6,2,'#a8e0da');R(hx-2,hy+1,3,1,'#cfd6da');R(hx+3,hy+2,1,1,'#52a3b4');

const sx=x+3,sy=y-13,n=Math.max(Math.abs(hx-sx),Math.abs(hy-1-sy),1),P=[];
for(let i=0;i<=n;i++)P.push([Math.round(sx+(hx-sx)*i/n),Math.round(sy+(hy-1-sy)*i/n)]);
P.forEach(([a,b])=>R(a-1,b-1,4,4,CF_INK));P.forEach(([a,b],i)=>R(a,b,2,2,i<n-1?top:skin));}
function drawIda(t,blink,st){
st=st||idaState();const x=st.x,y=st.y,bob=st.walk?0:Math.round(Math.sin(t*1.3)*.4);
if(st.walk||st.back){drawAvatar(g,x,y,CF_LOOK,{blink,t,shadow:st.out,frame:st.walk?[1,0,2,0][Math.floor(t*8)%4]:0,back:st.back});
if(!st.back){R(x-3,y-12,6,7,'#f6ead2');R(x-3,y-12,6,1,'#f6ead2');R(x-1,y-9,3,2,'#f6ead2');}return;}
drawAvatar(g,x,y+bob,CF_LOOK,{blink,t,shadow:st.out&&st.wipe===null,sip:idaBusy||st.wipe!==null&&st.wipe!==undefined});

R(x-3,y-12+bob,6,7,'#f6ead2');R(x-3,y-12+bob,6,1,'#f6ead2');R(x-1,y-9+bob,3,2,'#f6ead2');R(x-4,y-13+bob,1,2,'#f6ead2');R(x+3,y-13+bob,1,2,'#f6ead2');
if(st.bake){R(x-2,y-11+bob,1,1,'#ffffff');R(x+1,y-8+bob,1,1,'#ffffff');R(x-1,y-6+bob,1,1,'#ffffff');}
const hy=y-34+bob;
if(idaBusy){
const ox=x-7,oy=y-25+bob,px=(a,b2,c)=>R(ox+a,oy+b2,1,1,c);
const rim=[[12,10],[13,10],[14,10],[15,10]],cup=[[12,11],[13,11],[14,11],[15,11],[12,12],[13,12],[14,12],[15,12],[13,13],[14,13]],hand=[[11,11],[11,12]],arm=[[10,12],[10,13],[11,13],[10,14]];
const all=rim.concat(cup,hand,arm),on=new Set(all.map(([a,b2])=>a+','+b2));
for(let b2=9;b2<=15;b2++)for(let a=10;a<=17;a++)if(!on.has(a+','+b2)&&[[1,0],[-1,0],[0,1],[0,-1]].some(([p,q])=>on.has((a+p)+','+(b2+q)))&&!(a<12&&b2<12)&&!(a<11))px(a,b2,'#2a2430');
rim.forEach(([a,b2])=>px(a,b2,'#b8e0a8'));cup.forEach(([a,b2])=>px(a,b2,'#fffdf7'));px(15,12,'#cfd6da');px(14,13,'#cfd6da');
px(16,11,'#2a2430');px(17,11,'#2a2430');px(17,12,'#2a2430');px(16,13,'#2a2430');
hand.forEach(([a,b2])=>px(a,b2,'#eab892'));arm.forEach(([a,b2])=>px(a,b2,'#5f9a50'));
const st=Math.floor(t*2.5)%2;X.globalAlpha=.9;px(13+st,8,'#ffffff');px(14-st,7,'#ffffff');px(14-st,6,'#ffffff');X.globalAlpha=1;}
else if(cfEmote){const m=cfEmote.m,up=Math.round(cfEmote.t*3);X.globalAlpha=Math.min(1,(2.6-cfEmote.t)*2);
if(m==='happy'||m==='warm'){const c=m==='happy'?'#ff5fa8':'#f4a7b9';[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>R(x+8+a,hy+2-up+b,1,1,c));}
else if(m==='laugh'){R(x+8,hy-up,2,2,'#2a2430');R(x+12,hy-2-up,2,2,'#2a2430');R(x+9,hy+2-up,1,3,'#2a2430');R(x+13,hy-up,1,3,'#2a2430');}
else if(m==='think'){R(x+9,hy-up,4,1,'#2a2430');R(x+12,hy+1-up,1,2,'#2a2430');R(x+10,hy+3-up,2,1,'#2a2430');R(x+10,hy+5-up,1,1,'#2a2430');}
X.globalAlpha=1;}
}




function cfGlow(x,y,rx,ry,a){if(a<=0)return;x=Math.round(x);y=Math.round(y);a=Math.min(1,a);
X.globalAlpha=a*.16;ell(x,y,Math.max(1,Math.round(rx*.8)),Math.max(1,Math.round(ry*.8)),'#f6ead2');X.globalAlpha=a*.14;ell(x,y,Math.max(1,Math.round(rx*.45)),Math.max(1,Math.round(ry*.45)),'#f6ead2');X.globalAlpha=1;}



function cafeAmbient(nt){X.save();X.beginPath();X.rect(0,0,CFW,CFH);X.clip();

cfGlow((CF_BAR[0]+CFW)/2+8,88,95,34,.07+nt*.1);
X.restore();}
function cafeLight(t,nt){const lamp=nt*.28,fl=0;
if(lamp<=0)return;
cfGlow(CF_T3[0]+4,CF_T3[1]-6,14,6,lamp*1.6);
cfGlow(CF_DX,CFH+6,10,4,lamp*1.2);

if(!CF_INSIDE)CF_LAMPS.forEach(x=>{const y=CF_STREET[0]-2;R(x-2,y-31,5,5,'#f6ead2');cfGlow(x,y-28,16,16,lamp*1.8);cfGlow(x,y+2,22,8,lamp*1.2);});
if(!CF_INSIDE){const b=CF_BAKERY,fy=b.y1-24;R(b.x0+7,fy+6,32,9,mix('#f2d16b','#cfd6da',.2));[[10,'#dfa868'],[17,'#c99b5c'],[24,'#dfa868'],[31,'#dfa868']].forEach(([o,c])=>R(b.x0+o,fy+12,5,3,c));
cfGlow(b.x0+23,fy+14,26,12,lamp*1.4);cfGlow(b.x0+23,b.y1+6,22,6,lamp);}
X.save();X.beginPath();X.rect(-8,0,CFW+16,CFH);X.clip();
CF_SCONCE.forEach(([x,y])=>cfGlow(x,y-2,13,13,lamp*1.1));

cfGlow(CF_LOVE[0]+5,CF_LOVE[1]-14,10,4,lamp+fl);
cfGlow(CF_TA[0],CF_TA[1]-12,14,5,lamp*.6);cfGlow(CF_TC[0],CF_TC[1]-12,14,5,lamp*.6);cfGlow(CF_T2[0],CF_T2[1]-12,14,5,lamp*.6);
X.restore();}
function renderCafe(t){CF_INK=cfTh().ink;
const inC=livePeers().filter(p=>p.scene==='house'&&p.hr===5),nt=skyState().night,blink=(t%4)<.12,wx=WX&&typeof wxKind==='function'?wxKind(WX.c):'';
const town=townIn('cafe'),townSeat=new Set(town.filter(r=>r.seat!==undefined).map(r=>r.seat));
{const s0=idaState();if(s0.sit!==undefined)townSeat.add(s0.sit);}
{const near=(x,y)=>Math.abs(x-CF_DX)<10&&y>CFH-30&&y<CFH+16,is=idaState();
cfDoorOpen=near(av.x,av.y)||inC.some(p=>near(p.x,p.y))||town.some(r=>near(r.x,r.y))||near(is.x,is.y);
if(cfDoorOpen&&!cfDoorWas){try{Sfx.paper(.25);}catch(e){}}cfDoorWas=cfDoorOpen;}
setTimeout(()=>placeTags(inC.concat(townTags('cafe')),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
roomOrigin();g.save();g.translate(RX,RY);
if(houseNear&&!promptEl.hidden){const b=houseNear.box||[houseNear.x-8,houseNear.y-24,houseNear.x+8,houseNear.y];
promptPin((RX+(b[0]+b[2])/2)*S,(RY+Math.max(b[1],houseNear.k==='exit'?b[1]:b[1]))*S);}else promptPin(null);
const L=-RX-1,T=-RY-1,Rt=W-RX+1,B=H-RY+1;
const ywin=winterOn(),skyHid=cfSkyHidden(T);cf3Nature(L,T,Rt,B);cf3YardLife(t,ywin,nt);if(!skyHid)cafeHorizon(L,T,Rt);if(nt>.05){X.globalAlpha=Math.min(.5,nt*.55);R(L,T,Rt-L,B-T,'#17132e');X.globalAlpha=1;
if(nt>.5&&!skyHid){const r=rng(31);for(let i=0;i<90;i++){const x=Math.round(L+r()*(Rt-L)),y=Math.round(T+r()*(-90-T));if(y<-84){X.globalAlpha=.5+.5*Math.abs(Math.sin(t*.7+i));R(x,y,1,1,'#ffffff');}}X.globalAlpha=1;}}
cf3YardLights(nt,ywin);
cafeTerrace(nt);cfDoorMat();
cafeTitlePlace();

{const n=nt>.05?mix('#d9c4a3','#2d2d35',nt*.4):'#d9c4a3';R(CF_DX-9,CFH,19,10,n);R(CF_DX-9,CFH,19,1,'#f6ead2');}
cafeBackWall();cafeFloor();cafeDaylight(nt);cafeWindows(t,nt,wx);cf3BackBar(t,nt);cafeBarWall();

const ist=idaState(),iblink=(t%5)<.12;
if(!ist.out){drawIda(t,iblink,ist);cf3FrontCounter(t);if(ist.bake)idaTray(t);if(ist.wipe==='bar')idaCloth(ist,t);}else{cf3FrontCounter(t);if(ist.away)idaNote(t);}
const list=[...CF_STOOLS.map(([x,y],j)=>({y,d:()=>{const i=14+j;if(cSeat===i||inC.some(p=>p.cs===i+1)||townSeat.has(i))return;cf3Stool(x,y);}})),
{y:57,d:()=>{drawCafeFinds(t);cfFindsTop(t);}},{y:CF_TA[1]+2,d:()=>drawCafeFinds(t,'jar')},{y:CF_TC[1]-16,d:()=>drawCafeFinds(t,'coin')},...CF_POTS.map(([x,y],i)=>({y,d:()=>cf4Pot(x,y,i)})),
{y:CFH,d:cafeWallA},{y:CF_GBENCH[1]-.5,d:()=>{if(!cfBenchSat())cf3GBench();else cf3GBenchBack();}},...CF_ROSES.map(([x,y],i)=>({y,d:()=>cf3RoseBush(x,y,i)})),{y:CF_TB-1,d:()=>cf3GardenFront(t)},
...CF_BAYS.map(([x,y])=>({y,d:()=>drawBayTree(x,y)})),{y:CF_SIGN[1],d:()=>drawSign(CF_SIGN[0],CF_SIGN[1])},
{y:CF_T3[1]+1.5,d:()=>drawBistroTable(CF_T3[0],CF_T3[1],t)},{y:CF_T3[1]+2,d:()=>drawParasol(CF_T3[0],CF_T3[1],t)},
...CF_CHAIRS.map(([cx,ty,i,b])=>({y:ty+.5,d:()=>{const sat=cSeat===i||inC.some(p=>p.cs===i+1)||townSeat.has(i);if(b){drawBistroBack(cx,ty+1);if(!sat)drawBistroFront(cx,ty+1);return;}
if(!sat)cf3Chair(cx,ty+1);else cf3ChairBack(cx,ty+1);}})),
{y:CF_LOVE[1]+1.5,d:()=>drawLoveTable(CF_LOVE[0],CF_LOVE[1],t)},{y:CF_TA[1]+1.5,d:()=>drawRoundTable(CF_TA[0],CF_TA[1],t)},{y:CF_TC[1]+1.5,d:()=>cf4CakeTable(CF_TC[0],CF_TC[1],t)},{y:CF_T2[1]+1.5,d:()=>drawRoundTable(CF_T2[0],CF_T2[1],t)},
...(ist.out&&!ist.away&&ist.sit===undefined?[{y:ist.y,d:()=>drawIda(t,iblink,ist)}]:[])];
const sip=(x,by,i)=>{if(((t+i*1.7)%7)>1.3)return;const cy=by-17;R(x+2,cy,6,5,CF_INK);R(x+3,cy+1,4,3,'#fffdf7');R(x+3,cy+1,4,1,'#8a5a36');R(x+7,cy+1,2,2,CF_INK);};
const sitter=(i,look,bl,sp)=>({y:CF_SEATS[i][1],d:()=>{const [x,y,k]=CF_SEATS[i];
if(k==='stool'){



const lc=legColor(look),fr=y-6,hip=y-19;
if(!look.chick)[[-4],[3]].forEach(([dx])=>{R(x+dx,y-15,3,fr-y+15,CF_INK);R(x+dx+1,y-15,1,fr-y+14,shade(lc,-.18));R(x+dx,fr-1,3,2,CF_INK);});
cf3Stool(x-1,y);
g.save();g.beginPath();g.rect(x-24,hip-46,48,46);g.clip();drawAvatar(g,x,hip+5,look,{shadow:false,t,blink:bl,back:true});g.restore();
return;}
if(k==='couch'){drawLying(g,CF_LIE[0],CF_LIE[1],look,bl,t);return;}
if(k==='back'){
const hip=y-11;g.save();g.beginPath();g.rect(x-24,hip-46,48,46);g.clip();drawAvatar(g,x,hip+5,look,{shadow:false,t,blink:bl,back:true});g.restore();
cf3ChairFromBehind(x,y,1);return;}
if(k==='long'){

const tt=i<=2?y-10:y-9;
g.save();g.beginPath();g.rect(x-24,tt-44,48,44);g.clip();drawAvatar(g,x,y+1,look,{shadow:false,t,blink:bl});g.restore();if(sp)sip(x,y+1,i);return;}



const top=k==='chair'||k==='bistro'||k==='gbench'?y-10:61,lapC=look.bottom==='swim'?look.skin:look.bottomColor;
if(look.chick){if(k==='chair')cf3SeatFront(x,y);else if(k==='bistro')drawBistroFront(x,y);else if(k==='gbench')cf3GBenchFront(x,y);else drawBenchFront(x);drawAvatar(g,x,top+6,look,{sit:true,t,blink:bl});return;}
g.save();g.beginPath();g.rect(x-24,top-44,48,45);g.clip();drawAvatar(g,x,top+6,look,{shadow:false,t,blink:bl});g.restore();if(sp)sip(x,top+6,i);
if(k==='chair')cf3SeatFront(x,y);else if(k==='bistro')drawBistroFront(x,y);else if(k==='gbench')cf3GBenchFront(x,y);else drawBenchFront(x);
g.save();g.beginPath();g.rect(x-7,top+4,15,y-top-2);g.clip();drawAvatar(g,x,y,look,{shadow:false,t,blink:bl});g.restore();
{const lc=legColor(look),h=y-2-(top+4);if(h>0){R(x-4,top+4,4,h,CF_INK);R(x+1,top+4,4,h,CF_INK);R(x-3,top+4,2,h,lc);R(x+2,top+4,2,h,lc);}}
R(x-5,top-1,11,6,CF_INK);R(x-4,top,9,4,lapC);R(x-4,top,9,1,shade(lapC,.18));R(x,top+1,1,3,shade(lapC,-.25));}});
if(cSeat!==null){const st=sitter(cSeat,meLook(),cSeat===17&&cfLieT>5?true:blink),d=st.d;st.d=()=>{d();const [x,y,k]=CF_SEATS[cSeat];if(k!=='stool'&&k!=='back')cfHeldDraw(x,k==='long'?y-4:k==='bench'?67:y-4,t,true);};list.push(st);}
else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
list.push({y:av.y,d:()=>{drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn});if(!av.back&&!magicBy(myPot()))cfHeldDraw(Math.round(av.x),Math.round(av.y)-jumpUp('me'),t,false);}});}
const cuK=p=>p.cu&&CF_MENU[p.cu-1]?CF_MENU[p.cu-1].k:null,cuE=p=>{const id=p.id+':'+p.cu,now=performance.now();if(!cfPeerAt[id])cfPeerAt[id]=now;return (now-cfPeerAt[id])/1000;};
inC.forEach(p=>{const bl=((t+p.x)%4)<.12;if(p.cs&&p.cs-1!==cSeat){const sv=sitter(p.cs-1,p.look,bl),d=sv.d,k=cuK(p);
if(k)sv.d=()=>{d();const [x,y,kk]=CF_SEATS[p.cs-1];if(kk!=='back'&&kk!=='stool')cfHand(k,x,kk==='bench'?67:y-4,t+p.x,true,cuE(p));};list.push(sv);return;}if(p.cs)return;
list.push({y:p.y,d:()=>{drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t});const k=cuK(p);if(k&&!p.back&&!magicBy(p.pt))cfHand(k,Math.round(p.x),Math.round(p.y)-jumpUp(p.id),t,false,cuE(p));}});});
town.forEach(st=>{if(st.seat!==undefined){const h=townHeld(st.R.k),sv=sitter(st.seat,st.R.look,((t+st.x)%4)<.12,!h);
if(h){const d=sv.d;sv.d=()=>{d();const [x,y,kk]=CF_SEATS[st.seat];if(kk!=='back'&&kk!=='stool'&&kk!=='couch')cfHand(h,x,kk==='bench'?67:y-4,t+st.x,true);};}list.push(sv);}else list.push({y:st.y,d:()=>townDraw(st,t)});});
if(ist.sit!==undefined){const sv=sitter(ist.sit,CF_LOOK,iblink),d=sv.d;sv.d=()=>{d();const [x,y]=CF_SEATS[ist.sit];cfHand('flat white',x,y-4,t,true);};list.push(sv);}
list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
if(ist.out&&ist.wipe!==undefined&&ist.wipe!==null)idaCloth(ist,t);
cafeWallTops();if(!CF_INSIDE)cafeRoof(t);if(cfTall()){cafeSideWalls(L,Rt,nt);cafeUpperWall(t,nt);}
if(nt>.05){X.globalAlpha=nt*.1;R(-8,-7,CFW+16,CFH+7,'#17132e');X.globalAlpha=1;}
cafeAmbient(nt);cafeLight(t,nt);
if(houseHover&&houseHover.hl&&CF_OBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
srvPinDraw(t);drawCfSparks();dateDraw();
g.restore();
}









const IDA_PAL={k:'#2a2430',h:'#9f9ca2',H:'#9f9ca2',l:'#cfd6da',s:'#eab892',S:'#cf9670',g:'#5f9a50',G:'#4a7a32',a:'#f6ead2',A:'#d9c4a3',w:'#f6ead2',v:'#d9c4a3',b:'#cf9670',m:'#c96f6f'};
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

function idaFace(mood,talk,blink){const P=[],p=(x,y,c)=>P.push([x,y+1,c]);
const brows=dy=>{p(7,11+dy,'H');p(8,11+dy,'H');p(15,11+dy,'H');p(16,11+dy,'H');};
const open=()=>{p(8,13,'k');p(8,14,'k');p(15,13,'k');p(15,14,'k');};
const shut=()=>{p(7,14,'k');p(8,13,'k');p(9,14,'k');p(14,14,'k');p(15,13,'k');p(16,14,'k');};
const line=()=>{p(7,14,'k');p(8,14,'k');p(15,14,'k');p(16,14,'k');};
const cheeks=()=>{p(6,15,'b');p(7,15,'b');p(16,15,'b');p(17,15,'b');};
if(mood==='happy'||mood==='laugh'){brows(-1);shut();cheeks();}
else if(mood==='think'){p(7,11,'H');p(8,10,'H');p(15,11,'H');p(16,11,'H');if(blink)line();else{p(9,13,'k');p(9,14,'k');p(16,13,'k');p(16,14,'k');}}
else if(mood==='cool'){brows(0);p(8,14,'k');p(15,14,'k');p(7,13,'S');p(8,13,'S');p(15,13,'S');p(16,13,'S');}
else{brows(0);if(blink)line();else open();if(mood==='warm')cheeks();}
p(12,15,'S');
if(talk||mood==='laugh'){p(10,16,'k');p(11,16,'k');p(12,16,'k');p(13,16,'k');p(10,17,'k');p(11,17,'m');p(12,17,'m');p(13,17,'k');p(11,18,'k');p(12,18,'k');}
else if(mood==='think'){p(12,17,'k');p(13,17,'k');}
else if(mood==='cool'){p(10,17,'k');p(11,17,'k');p(12,17,'k');p(13,17,'k');}
else{p(9,16,'k');p(10,17,'k');p(11,17,'k');p(12,17,'k');p(13,17,'k');p(14,16,'k');}
return P;}
function idaPortrait(x,mood,talk,blink){
for(let r=0;r<24;r++)for(let c=0;c<24;c++){x.fillStyle=IDA_PAL[IDA_BASE[r][c]];x.fillRect(c,r,1,1);}
idaFace(mood,talk,blink).forEach(([a,b,c])=>{x.fillStyle=IDA_PAL[c];x.fillRect(a,b,1,1);});}


const IDA_PX=3;
function pxArt(rows,pal,cut){const w=rows[0].length,h=rows.length,o=cut?1:0,c=document.createElement('canvas');c.width=w+(cut?3:0);c.height=h+(cut?3:0);const x=c.getContext('2d');
const on=(i,y)=>y>=0&&y<h&&i>=0&&i<w&&!!pal[rows[y][i]];
if(cut){
const edge=(i,y)=>{for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++)if(on(i+dx,y+dy))return true;return false;};
for(const [col,d] of [['#d9c4a3',1],['#fffdf7',0]])for(let y=-1;y<=h;y++)for(let i=-1;i<=w;i++)if(edge(i,y)){x.fillStyle=col;x.fillRect(i+1+d,y+1+d,1,1);}}
rows.forEach((r,y)=>[...r].forEach((ch,i)=>{if(pal[ch]){x.fillStyle=pal[ch];x.fillRect(i+o,y+o,1,1);}}));
c.style.width=c.width*IDA_PX+'px';c.style.height=c.height*IDA_PX+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
const IDA_ART={

voice:[['....k.....','...kk..k..','..kpk...k.','kkkpk.k.k.','kppppk.k.k','kppppk.k.k','kkkpk.k.k.','..kpk...k.','...kk..k..','....k.....'],{k:'#2a2430',p:'#fffdf7'}],
mute:[['....k.....','...kk.....','..kpk.....','kkkpk.k..k','kppppk.kk.','kppppk.kk.','kkkpk.k..k','..kpk.....','...kk.....','....k.....'],{k:'#2a2430',p:'#fffdf7'}],
story:[['.kkkkkkkk.','kGkgggggkk','kGkgggggkp','kGkgYYYgkp','kGkgggggkp','kGkgggggkp','kGkgggggkp','kGkgggggkp','kkkkkkrkkp','..kppprpkk'],{k:'#2a2430',g:'#5f9a50',G:'#4a7a32',Y:'#f2d16b',p:'#fffdf7',r:'#e8506c'}],
mic:[['..ppp..','.ppppp.','.ppppp.','.ppppp.','p.ppp.p','p.....p','.ppppp.','...p...','.ppppp.'],{p:'#fffdf7'}],
go:[['...p...','...pp..','pppppp.','ppppppp','pppppp.','...pp..','...p...'],{p:'#fffdf7'}],
x:[['k...k','.k.k.','..k..','.k.k.','k...k'],{k:'#2a2430'}],
heart:[['.k.k.','krkrk','krrrk','.krk.','..k..'],{k:'#2a2430',r:'#e8506c'}],

cat:[['.k.......k.','kOk.....kOk','kOOkkkkkOOk','kOOoOoOoOOk','kOOOOOOOOOk','kOkkOOOkkOk','kOOOOpOOOOk','kwwOOkOOwwk','.kwwwwwwwk.','..kkkkkkk..'],{k:'#2a2430',O:'#f2a03a',o:'#cf7652',p:'#e8506c',w:'#f6ead2'}],
record:[['...kkkkk...','.kkdddddkk.','.kdddddddk.','kddgggggddk','kdgdrrrdgdk','kdgdrwrdgdk','kdgdrrrdgdk','kddgggggddk','.kdddddddk.','.kkdddddkk.','...kkkkk...'],{k:'#2a2430',d:'#2d2d35',g:'#4a3830',r:'#cf7652',w:'#fffdf7'}],
bun:[['....kkkkk.....','..kkwllwlkk...','.kllllllwllk..','kYlllYlllYllk.','kyYllyYllyYlk.','kyyYyyyYyyyYk.','kAAAAAAAAAAAk.','.kkkkkkkkkkk..'],{k:'#2a2430',l:'#dab78c',y:'#dfa868',Y:'#8a5a36',w:'#fffdf7',A:'#d9c4a3'}],
fern:[['......g......','.....gGg.....','..g...G...g..','.gGg.gGg.gGg.','gG..g.G.g..Gg','G..gGgGgGg..G','..gG..G..Gg..','.gG...G...Gg.','.G....G....G.','....kkkkk....','....koooOk...','.....kooOk...','.....kkkk....'],{G:'#3c8a3a',g:'#8fd17c',k:'#2a2430',o:'#cf7652',O:'#8a5a36'}],
cup:[['...s..s.....','...s..s.....','.kkkkkkkk...','.kqqqqqqkkk.','.kppppppk.k.','.kppppppkkk.','..kppppk....','kkkkkkkkkk..','.kAAAAAAk...','..kkkkkk....'],{s:'#cfd6da',k:'#2a2430',q:'#b8e0a8',p:'#fffdf7',A:'#d9c4a3'}],
flower:[['...kkk.....','..kpppk....','.kkpPpkkk..','kppkcckppk.','kpPcyycPpk.','kppkcckppk.','.kkpPpkkk..','..kpppk....','...kgk.....','..kgkkkk...','.kgkLLLk...','.kgkkkk....'],{k:'#4a3830',p:'#f4a7b9',P:'#b97a8c',c:'#dfa868',y:'#f2d16b',g:'#5f9a50',L:'#82b05a'}],
wave:[['......k.....','......kk....','......kwk...','......kwwk..','......kwwwk.','......kkkkk.','kkkkkkkkkkkk','.kRRRRRRRRk.','..kkkkkkkk..','bbbbbbbbbbbb'],{k:'#2a2430',w:'#fffdf7',R:'#c96f6f',b:'#9fc4ef'}],
bee:[['....kkk.kkk..','...kwwwkwwwk.','....kkkkkkk..','..kkkyykyykk.','.kHekyykyykyk','.kHHkyykyykkk','..kkkyykyykk.','....kkkkkk...'],{k:'#2a2430',w:'#eef3f2',y:'#f2d16b',H:'#4a3830',e:'#fffdf7'}],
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


[['bun','Up at five every morning to bake the buns herself.','l'],['cat','Mochi, her cat, stays at home now and still decides who counts as a regular.','r'],['cup',"Knows every regular's order by heart.",'l'],
['flower','A fresh rose on the table for two, every morning.','r'],['record','Plays old jazz records while she bakes.','l']].forEach(([k,t,side])=>{

const row=document.createElement('div');row.className='isc';const a=document.createElement('span'),b=document.createElement('span');a.className=b.className='iss';
(side==='l'?a:b).appendChild(idaArt(k,true));const p=document.createElement('p');p.textContent=t;row.append(a,p,b);idaP.querySelector('#idaScr').appendChild(row);});
idaP.querySelector('#idaPress').appendChild(idaArt('flower',true));
const idaLogEl=idaP.querySelector('#idaLog'),idaIn=idaP.querySelector('#idaIn'),idaFor=idaP.querySelector('#idaFor'),idaFr=idaP.querySelector('#idaFr');
idaIn.addEventListener('focus',()=>document.body.classList.add('idaKb'));idaIn.addEventListener('blur',()=>setTimeout(()=>{if(document.activeElement!==idaIn)document.body.classList.remove('idaKb');},150));
idaP.querySelector('#idaInfo').appendChild(idaArt('story'));idaP.querySelector('#idaGo').appendChild(idaArt('go'));idaP.querySelector('#idaX').appendChild(idaArt('x'));
const idaFaceCv=pxCanvas(idaP.querySelector('#idaFace'),{live:true});
let idaLog=[],idaBusy=false,idaHello=false,idaForArm=0,idaMem=null,idaMood='warm',idaType=null,idaWait=null,idaLastAct=-1;

const IDA_ACTS=['Ida pours herself a cup of tea…','Ida wipes the same spot on the counter…','Ida hums a little tune…','Ida straightens the rose on the little table…','Ida dusts some flour off her apron…','Ida takes a sip of mint tea…'];
const IDA_LOST="Oh dear, I lost my train of thought. What were you saying?";
const IDA_BUSY="She's busy with a big order right now. Come back a little later.";
const IDA_TIRED="That's enough chatter for one day, dear. Come back tomorrow?";
const IDA_SIGNIN='Sign in, and Ida will remember you next time.';



const IDA_HI={stranger:["A new face! Welcome to my little café.","Oh, hello there! Come in, come in."],
guest:["Oh, you're back! Come, sit for a while.","There you are. Nice to see you again."],
regular:["There you are! I was wondering when you'd stop by.","Ah, my regular. Your corner is free."],
friend:["There you are, dear. The day just got better.","Ah! I saved you the good cup."]};
function idaStageOf(m){if(!m)return 'stranger';if(m.stage)return m.stage;
const r=m.rel||{},f=r.fam!==undefined?r.fam|0:m.visits|0,a=r.aff!==undefined?r.aff|0:m.regard|0;
return f>=6&&a>=3?'friend':f>=3?'regular':f>=1?'guest':'stranger';}
function idaGreet(){const st=idaStageOf(idaMem),nm=townNm(),L=IDA_HI[st]||IDA_HI.stranger,d=Math.floor(Date.now()/864e5);
const fn1=frIdaName();if(fn1&&st==='stranger')return "There's my radish gardener! Hello, "+fn1+".";
const rc=idaMem&&idaMem.recent,fresh=rc&&Date.now()-(rc.at||0)<3*864e5;
if(fresh&&rc.key==='deliver-radish')return 'My radish gardener'+(nm?', '+nm:'')+"! How's the patch doing?";
if(rc&&/^order-/.test(rc.key||'')&&st!=='stranger'&&d%2===0){const it=cfName(rc.key.slice(6));return (nm?nm+'! ':'')+'The usual '+it+'?';}
const h=L[d%L.length];return nm&&st!=='stranger'?h.replace(/^(There you are|Ah|Oh)([,!.]?)/,(x,a,b)=>a+', '+nm+(b||'!')):h;}
function idaReset(){idaLog=[];idaHello=false;idaBusy=false;cfEmote=null;idaType=null;idaWait=null;idaMood='warm';idaLogEl.textContent='';idaView('talk');}

function idaLine(who,text,local){
if(who!=='act'&&!local)idaLog.push({who,t:text});
const p=document.createElement('p');p.className='il '+who;
if(who==='ida'){const a=document.createElement('span'),b=document.createElement('span');b.className='hid';b.textContent=text;p.append(a,b);
if(idaType)idaTypeEnd();idaType={a,b,full:text,n:0,t0:performance.now()};requestAnimationFrame(idaTypeStep);idaSpeak(text);}
else p.textContent=text;
idaLogEl.appendChild(p);while(idaLogEl.children.length>40)idaLogEl.firstChild.remove();
idaLogEl.scrollTop=idaLogEl.scrollHeight;return p;
}

function idaTypeStep(now){const T=idaType;if(!T)return;
const n=Math.min(T.full.length,Math.floor((now-T.t0)/25));
if(n!==T.n){T.n=n;T.a.textContent=T.full.slice(0,n);T.b.textContent=T.full.slice(n);}
if(n>=T.full.length){idaType=null;return;}requestAnimationFrame(idaTypeStep);}
function idaTypeEnd(){const T=idaType;if(!T)return;T.a.textContent=T.full;T.b.textContent='';idaType=null;}
idaLogEl.addEventListener('pointerdown',idaTypeEnd);
function idaActLine(list){let i;do{i=Math.floor(Math.random()*list.length);}while(list.length>1&&i===idaLastAct);idaLastAct=i;return idaLine('act',list[i]);}

setInterval(()=>{if(idaP.hidden)return;const t=performance.now()/1000;
try{idaPortrait(idaFaceCv.getContext('2d'),idaBusy?'think':idaMood,!!(idaType||idaSrc)&&Math.floor(t*7)%2===0,(t%4.3)<.15);}catch(e){}},70);

function idaFriend(){const st=idaStageOf(idaMem);
const t=st==='friend'?'Dear friend':st==='regular'?'Regular':'';
idaFr.textContent='';idaFr.hidden=!t;if(t){idaFr.appendChild(idaArt('heart'));idaFr.appendChild(document.createTextNode(t));}}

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
if(r&&Array.isArray(r.agents))r={error:'off'};
if(r&&typeof r.reply==='string'&&r.reply){
idaMood=['happy','warm','neutral','cool','laugh','think'].includes(r.mood)?r.mood:'warm';
idaLine('ida',r.reply.slice(0,360));cfEmote={m:r.mood,t:0};try{Sfx.bub(.35);}catch(e){}
if(r.stage){idaMem=Object.assign(idaMem||{},{stage:r.stage},r.days!==undefined?{visits:r.days|0}:{},r.recent!==undefined?{recent:r.recent}:{});idaFriend();}
return;}
const e=r&&r.error;idaMood='warm';

if(hello)idaLine('ida',idaGreet(),true);
if(e==='off')idaLine('act',IDA_BUSY);
else if(e==='limit')idaLine('ida',IDA_TIRED,true);
else if(e==='auth')idaLine('act',IDA_SIGNIN);
else if(!hello)idaLine('ida',IDA_LOST,true);
}

function idaView(k){if(k!=='talk')document.body.classList.remove('idaKb');
idaP.querySelector('#idaTalk').hidden=k!=='talk';idaP.querySelector('#idaAbout').hidden=k!=='about';idaP.querySelector('#idaHowV').hidden=k!=='how';
idaP.dataset.view=k;if(k==='talk')idaLogEl.scrollTop=idaLogEl.scrollHeight;}
async function openIda(pre){
if(!(scene==='house'&&hroom===5))return;
if(frStep()===5&&!SOLO&&(vgMine().b.radish|0)>0){frDeliver();return;}
if(!idaAwayNow()&&idaTalkNow()!=='none'&&idaDishTake())return;

{const tk=idaTalkNow();if(tk==='none'){idaNoteSay();return;}
if(tk==='brief'){const L=idaNow().a.say||['Back in a moment, dear!'];cfIda(L[Math.floor(townNow()/37)%L.length],4500);return;}}
idaP.hidden=false;idaOpenAt=performance.now();document.body.classList.add('idaon');setPrompt(null);idaFit();
if(pre&&!idaIn.value)idaIn.value=pre;
if(!myId||!window.__npc){if(!idaLogEl.children.length)idaLine('act',IDA_SIGNIN);return;}
if(!matchMedia('(pointer:coarse)').matches)setTimeout(()=>idaIn.focus(),30);
if(!idaHello){idaHello=true;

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
const want=Math.min(480,innerWidth-20),cx=(RX+RW/2)*S,FUR=[[26,80],[138,192]];
const edge=w=>(cx-w/2)/S-RX,bad=w=>{const L=edge(w),Rr=RW-L;return FUR.some(([a,b])=>(L>a-3&&L<b+3)||(Rr>a-3&&Rr<b+3));};
let best=want;if(bad(want)){for(let d=4;d<240;d+=2){if(want+d<=Math.min(600,innerWidth-20)&&!bad(want+d)){best=want+d;break;}if(want-d>=340&&!bad(want-d)){best=want-d;break;}}}
idaP.style.width=Math.round(best)+'px';}
addEventListener('resize',()=>{if(!idaP.hidden)idaFit();});


let idaOpenAt=0;idaP.addEventListener('click',e=>{if(performance.now()-idaOpenAt<400){e.stopPropagation();e.preventDefault();}},true);
function closeIda(){if(idaRec){try{idaRec.abort();}catch(e){}}idaHush();idaP.hidden=true;document.body.classList.remove('idaon');idaTypeEnd();if(document.activeElement===idaIn)idaIn.blur();idaView('talk');}
idaP.querySelector('#idaX').onclick=closeIda;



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
idaP.querySelector('#idaF').onsubmit=e=>{e.preventDefault();if(idaBusy)return;
const v=idaIn.value;idaIn.value='';idaSend(v,false);};
idaIn.addEventListener('keydown',e=>{if(e.key==='Escape'){e.preventDefault();closeIda();}});
idaP.addEventListener('keydown',e=>{if(e.key==='Escape'&&idaP.dataset.view!=='talk'){e.preventDefault();idaView('talk');}});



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
el.hidden=v<1;
el.textContent=v<=1?'Your story with Ida has just begun.':v<5?'A familiar face, almost.':'You first met over a cup of coffee.';idaView('about');}
idaP.querySelector('#idaInfo').onclick=()=>{idaP.dataset.view==='about'?idaView('talk'):idaStory();};
idaP.querySelector('#idaPh').onclick=()=>{idaP.dataset.view==='about'?idaView('talk'):idaStory();};
idaP.querySelector('#idaHow').onclick=()=>idaView('how');idaP.querySelector('#idaBack3').onclick=()=>idaView('about');
idaP.querySelector('#idaBack2').onclick=()=>idaView('talk');
idaFor.onclick=async()=>{if(!window.__npc)return;
if(Date.now()-idaForArm>4000){idaForArm=Date.now();idaFor.textContent='Sure? Tap again';setTimeout(()=>{idaFor.textContent='Ask her to forget me';},4000);return;}
idaForArm=0;idaFor.textContent='Ask her to forget me';const ok=await window.__npc.forget();
const box=idaP.querySelector('#idaForMsg');box.hidden=false;
if(ok){box.textContent='Ida tears out your page. Next time she meets you, it is like the first time.';idaMem={stage:'stranger',visits:0};idaFriend();idaHello=false;}
else box.textContent=IDA_LOST;};



const CF_MENU=[
{k:'espresso',n:'Espresso',t:'coffee',a:'esp',p:2,h:['e','#5a3420']},
{k:'espresso doppio',n:'Espresso doppio',t:'coffee',a:'esp2',p:4,h:['e','#5a3420']},
{k:'cappuccino',n:'Cappuccino, small',t:'coffee',a:'cup',p:4,h:['c','#d9c4a3']},
{k:'large cappuccino',n:'Cappuccino, large',t:'coffee',a:'cup',p:5,h:['c','#d9c4a3']},
{k:'flat white',n:'Flat white',t:'coffee',a:'flat',p:5,h:['c','#dab78c']},
{k:'latte macchiato',n:'Latte macchiato',t:'coffee',a:'glass',p:4,c:{X:'#fffdf7',x:'#dab78c'},h:['g','#dab78c']},
{k:'cafe au lait',n:'Café au lait',t:'coffee',a:'mug',p:4,c:{x:'#c69f72'},h:['c','#c69f72']},
{k:'filter coffee',n:'Cup of coffee',t:'coffee',a:'mug',p:3,c:{x:'#5a3420'},h:['c','#5a3420']},
{k:'iced latte',n:'Iced latte',t:'coffee',a:'ice',p:5,c:{X:'#fffdf7',x:'#c69f72'},h:['g','#c69f72']},
{k:'frappe',n:'Frappé',t:'coffee',a:'glass',p:5,c:{X:'#fffdf7',x:'#8a5a36'},h:['g','#8a5a36']},
{k:'tea',n:'Tea',s:'Verbena, chamomile, rooibos, green, peppermint, fruit or black',t:'tea',a:'tea',p:4,c:{x:'#c99b5c',Z:'#c99b5c'},h:['g','#c99b5c']},
{k:'mint tea',n:'Fresh mint tea',t:'tea',a:'tea',p:4,c:{x:'#b8e0a8',Z:'#5c9a3c'},h:['g','#b8e0a8']},
{k:'ginger tea',n:'Ginger tea with lemon',t:'tea',a:'tea',p:4,c:{x:'#f2d16b',Z:'#f2d16b'},h:['g','#f2d16b']},
{k:'milk',n:'Milk, hot or cold',t:'tea',a:'glass',p:3,c:{X:'#ffffff',x:'#fffdf7'},h:['g','#fffdf7']},
{k:'almond milk',n:'Hot milk with almond syrup',t:'tea',a:'mug',p:4,c:{x:'#f6ead2'},h:['c','#f6ead2']},
{k:'cola',n:'Cola',t:'cold',a:'bottle',p:4,c:{x:'#3b2a22',X:'#e8506c'},h:['o','#3b2a22']},
{k:'orange soda',n:'Orange soda',t:'cold',a:'bottle',p:4,c:{x:'#f2a03a',X:'#2f7590'},h:['o','#f2a03a']},
{k:'lemonade',n:'Lemonade',t:'cold',a:'bottle',p:5,c:{x:'#f2d16b',X:'#fffdf7'},h:['o','#f2d16b']},
{k:'iced tea',n:'Iced tea',t:'cold',a:'bottle',p:5,c:{x:'#cf7652',X:'#8fd17c'},h:['o','#cf7652']},
{k:'herbal soda',n:'Elderflower soda',t:'cold',a:'bottle',p:5,c:{x:'#d9c4a3',X:'#6a3aa0'},h:['o','#d9c4a3']},
{k:'water',n:'Mineral water, still or sparkling',t:'cold',a:'bottle',p:4,c:{x:'#cfd6da',X:'#4b9bd6'},h:['o','#cfd6da']},
{k:'nectar',n:'Nectar',s:'Cloudy apple, rhubarb, blackcurrant or orange',t:'cold',a:'juice',p:4,c:{x:'#f2d16b',X:'#f2d16b'},h:['g','#f2d16b']},
{k:'spritzer',n:'Nectar spritzer',t:'cold',a:'juice',p:4,c:{x:'#f2d16b',X:'#fffdf7'},h:['g','#f2d16b']},
{k:'fresh juice',n:'Fresh juice',s:'Orange, apple, carrot, ginger, any mix',t:'cold',a:'juice',p:5,c:{x:'#f2a03a',X:'#f2d16b'},h:['g','#f2a03a']},
{k:'hot lemon',n:'Lemon, hot or cold',t:'cold',a:'juice',p:4,c:{x:'#f2d16b',X:'#fffdf7',z:'#f2d16b'},h:['g','#f2d16b']},
{k:'bitter soda',n:'Bitter soda (no alcohol)',t:'cold',a:'bottle',p:4,c:{x:'#d9483b',X:'#fffdf7'},h:['o','#d9483b']},
{k:'brioche',n:'Brioche',t:'pastry',a:'brioche',p:3,h:['p','#dfa868']},
{k:'croissant',n:'Croissant',t:'pastry',a:'croissant',p:3,h:['p','#f2a03a']},
{k:'pain au chocolat',n:'Pain au chocolat',t:'pastry',a:'pain',p:3,h:['p','#f2a03a']},
{k:'raisin swirl',n:'Raisin swirl',t:'pastry',a:'swirl',p:4,c:{z:'#221a42'},h:['p','#dfa868']},
{k:'apple tart',n:'Apple tart',t:'pastry',a:'tart',p:4,c:{X:'#f2d16b',z:'#e8506c'},h:['p','#f2d16b']},
{k:'pear tart',n:'Pear tart',t:'pastry',a:'tart',p:5,c:{X:'#d9c4a3',z:'#82b05a'},h:['p','#d9c4a3']},
{k:'cake',n:'Chocolate or lemon cake',t:'pastry',a:'cake',p:4,c:{X:'#5a3420',x:'#f2d16b',z:'#f2d16b'},h:['p','#5a3420']},
{k:'mukatz au chocolat',n:'Puck au chocolat',s:'The house cake',t:'pastry',a:'cake',p:5,c:{X:'#5a3420',x:'#8a5a36',z:'#e8506c'},h:['p','#5a3420']},
{k:'eclair',n:'Éclair',t:'pastry',a:'eclair',p:4,c:{X:'#5a3420'},h:['p','#5a3420']},
{k:'gateau au chocolat',n:'Gâteau au chocolat',t:'pastry',a:'cake',p:4,c:{X:'#5a3420',x:'#5a3420',z:'#fffdf7'},h:['p','#5a3420']},
{k:'cheesecake',n:'Cheesecake',t:'pastry',a:'cake',p:4,c:{X:'#f6ead2',x:'#f6ead2',z:'#e8506c'},h:['p','#f6ead2']},
{k:'petit four',n:'Petit four',t:'pastry',a:'small',p:3,c:{X:'#f4a7b9',x:'#fffdf7',z:'#e8506c'},h:['p','#f4a7b9']},
{k:'tarte au citron',n:'Tarte au citron',t:'pastry',a:'tart',p:6,c:{X:'#f2d16b',z:'#fffdf7'},h:['p','#f2d16b']},
{k:'macaron',n:'Macaron',t:'pastry',a:'macaron',p:2,c:{X:'#c9a6e8'},h:['p','#c9a6e8']},
{k:'florentine',n:'Florentine',t:'pastry',a:'small',p:2,c:{X:'#c99b5c',x:'#5a3420',z:'#dfa868'},h:['p','#c99b5c']},
{k:'financier',n:'Financier',t:'pastry',a:'small',p:4,c:{X:'#dfa868',x:'#dfa868',z:'#dab78c'},h:['p','#dfa868']},
{k:'fruit crumble',n:'Fruit crumble (vegan)',t:'pastry',a:'bowl',p:4,c:{X:'#dfa868',x:'#c96f6f',z:'#dab78c',Z:'#e8506c'},h:['b','#c96f6f']},
{k:'fruit salad',n:'Fresh fruit salad',t:'breakfast',a:'bowl',p:5,c:{X:'#f2a03a',x:'#f2d16b',z:'#e8506c',Z:'#8fd17c'},h:['b','#f2a03a']},
{k:'fruit salad with yogurt',n:'Fruit salad with yogurt',t:'breakfast',a:'bowl',p:6,c:{X:'#fffdf7',x:'#f2a03a',z:'#e8506c',Z:'#8fd17c'},h:['b','#fffdf7']},
{k:'fruit salad with muesli',n:'Fruit salad with muesli and yogurt',t:'breakfast',a:'bowl',p:6,c:{X:'#c99b5c',x:'#fffdf7',z:'#e8506c',Z:'#f2a03a'},h:['b','#c99b5c']},
{k:'bircher muesli',n:'Bircher muesli',s:'Homemade, also with fruit',t:'breakfast',a:'bowl',p:6,c:{X:'#d9c4a3',x:'#dab78c',z:'#e8506c',Z:'#c99b5c'},h:['b','#d9c4a3']},
{k:'yogurt with honey',n:'Natural yogurt with honey',t:'breakfast',a:'bowl',p:4,c:{X:'#fffdf7',x:'#f6ead2',z:'#ffd23f',Z:'#ffd23f'},h:['b','#fffdf7']},
{k:'ham baguette',n:'Baguette, rosemary ham and gruyère',t:'sandwich',a:'baguette',p:4,c:{X:'#f4a7b9',z:'#c96f6f',Z:'#8fd17c'},h:['s','#f4a7b9']},
{k:'salami baguette',n:'Baguette, salami, parmesan and Dijon',t:'sandwich',a:'bagsal',p:4,c:{X:'#c96f6f',z:'#5a3420'},h:['s','#c96f6f']},
{k:'goat cheese baguette',n:'Baguette, goat cheese, truffle cream and honey',t:'sandwich',a:'baggoat',p:4,c:{z:'#ffd23f',Z:'#6f9474'},h:['s','#fffdf7']},
{k:'ham mozzarella sandwich',n:'Wholegrain, ham and mozzarella',t:'sandwich',a:'bread',p:5,c:{X:'#f4a7b9',z:'#fffdf7',Z:'#fffdf7'},h:['s','#f4a7b9']},
{k:'brie sandwich',n:'Wholegrain, brie, fig mustard and rocket',t:'sandwich',a:'bread',p:5,c:{X:'#f6ead2',z:'#b97a8c',Z:'#5c9a3c'},h:['s','#f6ead2']},
{k:'herb cheese sandwich',n:'Wholegrain, herb cream cheese and paprika',t:'sandwich',a:'bread',p:5,c:{X:'#f6ead2',z:'#d9483b',Z:'#8fd17c'},h:['s','#f6ead2']},
{k:'bruschetta',n:'Bruschetta, mozzarella, tomato and pesto',t:'sandwich',a:'bruschetta',p:5,c:{X:'#fffdf7',z:'#d9483b',Z:'#5c9a3c'},h:['s','#d9483b']},
{k:'chorizo bruschetta',n:'Bruschetta, chorizo, fennel salami and mozzarella',t:'sandwich',a:'bruschetta',p:5,c:{X:'#fffdf7',z:'#d9483b',Z:'#c96f6f'},h:['s','#d9483b']},
{k:'piadina',n:'Piadina',t:'sandwich',a:'piadina',p:4,c:{X:'#f4a7b9',z:'#fffdf7',Z:'#8fd17c'},h:['s','#dab78c']},
{k:'toast',n:'Toast with gruyère and ham',t:'sandwich',a:'toast',p:4,h:['s','#dab78c']},
];
const CF_PRICE={};CF_MENU.forEach(it=>CF_PRICE[it.k]=it.p);




const CF_MENU_PAL={k:'#2a2430',w:'#fffdf7',W:'#d9c4a3',f:'#f6ead2',h:'#8a5a36',c:'#5a3420',C:'#8a5a36',v:'#b8e0a8',g:'#5c9a3c',G:'#b8e0a8',
a:'#221a42',A:'#6a3aa0',y:'#f2d16b',n:'#a06c48',N:'#6b4430',Y:'#c99b5c',T:'#c69f72',r:'#e8506c',O:'#cf7652',b:'#dfa868',B:'#dab78c',d:'#5a3420',S:'#d9c4a3',s:'#cfd6da',
x:'#d9c4a3',X:'#f6ead2',z:'#e8506c',Z:'#5c9a3c'};

const CF_ART={
cup:['...s..s.....','.kkkkkkkkk..','.kffhfhffk..','.kfffhfffkkk','.kwwwwwwwk.k','.kwwwwwwWkkk','..kwwwwWk...','kkkkkkkkkkk.','.kSSSSSSSk..','..kkkkkkk...'],
flat:['..s..s....','.kkkkkkk..','.kXXXXXk..','.kTTwTTkkk','.kwwwwwk.k','.kwwwwWkkk','..kwwwk...','kkkkkkkkk.','.kSSSSSk..','..kkkkk...'],
mug:['..s..s....','.kkkkkkk..','.kxxxxxk..','.kwwwwwkkk','.kwwwwwk.k','.kwwwwwk.k','.kwwwwwkkk','.kwwwwWk..','..kkkkk...'],
esp:['..s.s....','.........','..kkkkk..','..kCcCk..','..kwwwkkk','..kwwWk.k','...kwkkkk','kkkkkkkk.','.kSSSSk..','..kkkk...'],
esp2:['..s..s....','.kkkkkkk..','.kCcCcCkkk','.kcCcCck.k','.kwwwwwkkk','..kwwwk...','kkkkkkkkk.','.kSSSSSk..','..kkkkk...'],
glass:['.kkkkkk.','.kXXXXk.','.kXXXXk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
ice:['.kkkkkk.','.kXXXXk.','.kxwxxk.','.kxxxwk.','.kwxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
tea:['.s..s....','.........','kkkkkk...','kZZxxkkk.','kxxxxk.k.','kxxxxk.k.','kxxxxkkk.','.kxxk....','..kk.....'],
bottle:['...kk...','...kk...','..kxxk..','.kxxxxk.','.kxxxxk.','.kXXXXk.','.kXXXXk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
juice:['.....kz.','....kz..','.kkkkkk.','.kXxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','.kxxxxk.','..kkkk..'],
croissant:['...kkkkkk...','.kkBbBbBbkk.','kBbBbBbBbBbk','kbBbkkkkbBbk','kbBk....kBbk','.kk......kk.'],
brioche:['....kkk....','...kBBBk...','..kkbbbkk..','.kBBBBBBBk.','kBBbBBBbBBk','kbbbbbbbbbk','.kYkYkYkYk.','..kkkkkkk..'],
pain:['.kkkkkkkkkk.','kdBBBBBBBBdk','kdbBbbBbbbdk','kdbbbbbbbbdk','.kkkkkkkkkk.'],
swirl:['..kkkkkk..','.kBBBBBBk.','kBbkkkkbBk','kBkBBBBkBk','kBkBkkzkBk','kBkBzkBkBk','kBbkkkBbBk','.kBBBBBBk.','..kkkkkk..'],
tart:['k.........','kkk.......','kXXkk.....','kXzXXkk...','kXXXXzXkk.','kbbbbbbbbk','kkkkkkkkkk'],
cake:['..kkkkkkk.','.kzXXXXXk.','kkkkkkkkk.','kXXXXXXXk.','kxxxxxxxk.','kXXXXXXXk.','kxxxxxxxk.','kkkkkkkkk.'],
eclair:['.kkkkkkkkk.','kXXXXXXXXXk','kbbbbbbbbbk','.kkkkkkkkk.'],
macaron:['.kkkkk.','kXXXXXk','kwwwwwk','kXXXXXk','.kkkkk.'],
small:['.kkkkkk.','kzXXXXXk','kxxxxxxk','kxxxxxxk','.kkkkkk.'],
bowl:['...kkkkkk...','.kkXXzzXXkk.','kXXzXXZXXzXk','kxxxxxxxxxxk','kkkkkkkkkkkk','.kSSSSSSSSk.','..kSSSSSSk..','...kkkkkk...'],
baguette:['..kkkkkkkkkk..','.kBBBBBBBBBBk.','kZZZZZZZZZZZZk','kXXXXXXXXXXXXk','kXzXXzXXzXXzXk','.kbbbbbbbbbbk.','..kkkkkkkkkk..'],
bagsal:['..kkkkkkkkkk..','.kBBBBBBBBBBk.','kXzXXzXXzXXzXk','kXXXXXXXXXXXXk','kyyyyyyyyyyyyk','.kbbbbbbbbbbk.','..kkkkkkkkkk..'],
baggoat:['..kkkkkkkkkk..','.kBzBBzBBzBBk.','kwwwwwwwwwwwwk','kwZwwwZwwwZwwk','.kbbbbbbbbbbk.','..kkkkkkkkkk..'],
bread:['.kkkkkkkk.','kNNNNNNNNk','kZzZzZzZzk','kXXXXXXXXk','kNNNNNNNNk','.kkkkkkkk.'],
bruschetta:['kkkkkkkkkk','kzZzXzZzXk','kbbbbbbbbk','kkkkkkkkkk'],
piadina:['....kkkkk.','..kkBBBBk.','.kBzZXXBk.','kBBBBBBk..','kkkkkkk...'],
toast:['.kkkkkkkk.','kBbBbBbBBk','kyyyyyyyyk','kBBBBBBBBk','.kkkkkkkk.'],
};
const CF_SECT={coffee:'Café',tea:'Tea and milk',cold:'Cold drinks',pastry:'Pâtisserie, baked here',breakfast:'Petits déjeuners',sandwich:'Sandwiches'};
const CF_PAGES=[['coffee','tea'],['pastry'],['cold'],['breakfast','sandwich']];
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
const pic=document.createElement('span');pic.className='cfmst';if(CF_ART[it.a])pic.appendChild(pxArt(CF_ART[it.a],Object.assign({},CF_MENU_PAL,it.c||{}),true));
b.append(pic,nm,pgEl('span','cfmc',String(it.p)));b.setAttribute('aria-label',it.n+', '+it.p+' coins');
b.onclick=()=>{closeCafeMenu();cafePay(it.k);};pg.appendChild(b);});});
cfmM.querySelector('#cfmPg').appendChild(pg);});
let cfmAt=0;
const cfmWide=()=>innerWidth>=720;
const cfmCount=()=>cfmWide()?Math.ceil(CF_PAGES.length/2):CF_PAGES.length;
function cfmShow(i,dir){const n=cfmCount();cfmAt=Math.max(0,Math.min(n-1,i));const w=cfmWide(),P=cfmM.querySelector('#cfmPg');
P.classList.toggle('wide',w);
cfmM.querySelectorAll('.cfmpage').forEach(pg=>{const p=+pg.dataset.p;pg.hidden=w?Math.floor(p/2)!==cfmAt:p!==cfmAt;});
cfmM.querySelector('#cfmPn').textContent=(cfmAt+1)+' / '+n;
cfmM.querySelector('.cfmprev').disabled=cfmAt===0;cfmM.querySelector('.cfmnext').disabled=cfmAt===n-1;
P.scrollTop=0;if(dir){P.classList.remove('flipL','flipR');void P.offsetWidth;P.classList.add(dir>0?'flipR':'flipL');}}
const cfmFlip=d=>{const i=cfmAt+d;if(i<0||i>=cfmCount())return;cfmShow(i,d);try{Sfx.paper(.25);}catch(e){}};
cfmM.querySelector('.cfmprev').onclick=()=>cfmFlip(-1);cfmM.querySelector('.cfmnext').onclick=()=>cfmFlip(1);

{let sx=null,sy=0;const P=cfmM.querySelector('#cfmPg');
P.addEventListener('pointerdown',e=>{sx=e.clientX;sy=e.clientY;},{passive:true});
P.addEventListener('pointerup',e=>{if(sx===null)return;const dx=e.clientX-sx,dy=e.clientY-sy;sx=null;if(Math.abs(dx)>45&&Math.abs(dx)>Math.abs(dy)*1.4)cfmFlip(dx<0?1:-1);},{passive:true});}
addEventListener('keydown',e=>{if(!cfmM.classList.contains('show'))return;if(e.key==='ArrowRight'){cfmFlip(1);e.preventDefault();}else if(e.key==='ArrowLeft'){cfmFlip(-1);e.preventDefault();}},true);
addEventListener('resize',()=>{if(cfmM.classList.contains('show'))cfmShow(Math.min(cfmAt,cfmCount()-1));});
function cfmFit(){cfmShow(0);}
cfmShow(0);
function openCafeMenu(){if(idaAwayNow()){idaNoteSay();return;} cfmM.querySelector('#cfmN').textContent='Tap a line to order. You have '+wallet().n+' coins.';cfmM.classList.add('show');cfmFit();}



const CF_MAKE=4500,CF_KEEP=180000;
let cfOrd=null,cfHeld=null,cfIdaSay=null,cfSitT=0,cfSeatAsked=false;
function cfIda(t,ms){if(idaAwayNow())return;
cfIdaSay={t,until:performance.now()+(ms||4500)};}
const CF_SAY={'cafe au lait':'café au lait',eclair:'éclair',frappe:'frappé','gateau au chocolat':'gâteau au chocolat','filter coffee':'cup of coffee',cake:'slice of cake',water:'water','hot lemon':'lemon'};
function cfName(k){return CF_SAY[k]||k;}
function cafeOrder(k,tip){const p=CF_PRICE[k];if(!p)return false;tip=Math.max(0,Math.min(3,tip|0));
if(cfOrd){cfIda('One thing at a time, dear. Yours is nearly ready.');return false;}
const w=wallet();if(w.n<p){try{Sfx.err();}catch(e){}cfIda("That's "+p+" coins, dear. The garden grass always has a few.",5500);return false;}
if(w.n<p+tip)tip=0;w.n-=p+tip;saveWallet();try{Sfx.coin(false);}catch(e){}cfHeld=null;cfOrd={k,at:performance.now()+CF_MAKE};
npcEvent('ida','order',{item:k});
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

const CF_ITEM={};CF_MENU.forEach(it=>CF_ITEM[it.k]=it.h);
function cfItem(k,x,y){const [f,c]=CF_ITEM[k]||['c','#d9c4a3'];
if(f==='c'){R(x,y,6,6,CF_INK);R(x+1,y+1,4,4,'#fffdf7');R(x+1,y+1,4,1,c);R(x+6,y+2,2,1,CF_INK);R(x+7,y+2,1,2,CF_INK);R(x+6,y+3,1,1,CF_INK);return;}
if(f==='e'){R(x+1,y+1,5,5,CF_INK);R(x+2,y+2,3,3,'#fffdf7');R(x+2,y+2,3,1,c);R(x+6,y+3,1,1,CF_INK);return;}
if(f==='g'){R(x,y-1,5,7,CF_INK);R(x+1,y,3,5,c);R(x+1,y,3,1,'#b8e0a8');R(x+1,y+4,3,1,shade(c,-.15));return;}
if(f==='o'){R(x+1,y-3,3,2,CF_INK);R(x,y-1,5,8,CF_INK);R(x+1,y,3,6,c);R(x+1,y+2,3,2,'#fffdf7');R(x+1,y,1,6,shade(c,.25));return;}
if(f==='s'){R(x-1,y+1,10,5,CF_INK);R(x,y+2,8,1,'#dab78c');R(x,y+3,8,1,c);R(x,y+4,8,1,'#dfa868');return;}
if(f==='b'){R(x-1,y+2,8,4,CF_INK);R(x,y+3,6,2,'#cf7652');R(x,y+2,6,1,c);R(x+1,y+2,1,1,'#f2d16b');R(x+4,y+2,1,1,'#e8506c');return;}
R(x-1,y+4,9,2,CF_INK);R(x,y+4,7,1,'#eef3f2');R(x,y+1,6,3,CF_INK);R(x+1,y+2,4,1,c);R(x+1,y+1,4,1,shade(c,.2));}
function cfHeldK(){if(cfHeld&&(performance.now()>cfHeld.until||cfEatE(cfHeld)>CF_EAT_END))cfHeld=null;return cfHeld&&cfHeld.k;}
const cfEatE=h=>h&&h.at?(performance.now()-h.at)/1000:0;

function cfHeldDraw(x,fy,t,seated){const k=cfHeldK();if(k)cfHand(k,x,fy,t,seated,cfEatE(cfHeld));}




const CF_BITES=5,CF_BITE_EVERY=7,CF_BITE_LEN=1.4,CF_EAT_END=CF_BITES*CF_BITE_EVERY+3;
function cfEat(e){const n=Math.floor(e/CF_BITE_EVERY),ph=e-n*CF_BITE_EVERY;
return {up:n<CF_BITES&&ph>CF_BITE_EVERY-CF_BITE_LEN,ph:(ph-(CF_BITE_EVERY-CF_BITE_LEN))/CF_BITE_LEN,left:Math.max(0,1-Math.min(n,CF_BITES)/CF_BITES),done:n>=CF_BITES};}
const cfDrinkK=k=>'ceog'.includes((CF_ITEM[k]||'c')[0]);
function cfHand(k,x,fy,t,seated,e){const loop=e===undefined,E=cfEat(loop?(t%(CF_BITES*CF_BITE_EVERY)):e),drink=cfDrinkK(k);
if(loop)E.left=1,E.done=false;
const hx=E.up?x+2:seated?x+3:x+5,hy=E.up?(seated?fy-15:fy-18):seated?fy-12:fy-15;
if(E.done){cfItemLeft(k,hx,hy,0,drink);return;}
cfItemLeft(k,hx,hy,E.left,drink);
if(E.up&&drink&&E.ph>.3&&E.ph<.8)R(hx-1,fy-21,1,1,'#fffdf7');}

function cfItemLeft(k,x,y,left,drink){if(left>=1){cfItem(k,x,y);return;}
if(drink){cfItem(k,x,y);const f=(CF_ITEM[k]||['c'])[0],ins=f==='g'||f==='o'?[x+1,y,3,f==='o'?6:5]:f==='e'?[x+2,y+2,3,3]:[x+1,y+1,4,4];
const gone=Math.round(ins[3]*(1-left));if(gone>0)R(ins[0],ins[1],ins[2],gone,'#fffdf7');return;}
X.save();X.beginPath();{const wl=2+Math.max(0,Math.round(10*left));X.rect(x-2,y-4,wl-1,14);X.rect(x-3+wl,y+1,1,9);} X.rect(x-2,y+4,12,4);X.clip();cfItem(k,x,y);X.restore();}


let cfGift=null,cfGiftN=0;const cfGiftSeen={},cfPeerAt={};
function cfHeldIdx(){const k=cfHeldK();return k?CF_MENU.findIndex(q=>q.k===k)+1:0;}
function cfGiftOut(){return cfGift&&cfGift.until>performance.now()?[cfGift.to,cfGift.i,cfGift.n]:null;}
function cafeGiftTo(p){const i=cfHeldIdx();if(!i)return;cfGift={to:p.id,i,n:++cfGiftN,until:performance.now()+8000};cfHeld=null;lastPres='';
try{Sfx.yay();}catch(e){}cfIda('That was kind of you.',3500);}
function cafeGiftsIn(){const mine=myPeer();livePeers().forEach(p=>{if(p.scene!=='house'||p.hr!==5||!p.gf||p.gf[0]!==mine)return;const key=p.id+':'+p.gf[2];if(cfGiftSeen[key])return;cfGiftSeen[key]=1;
const it=CF_MENU[p.gf[1]-1];if(!it)return;cfHeld={k:it.k,at:performance.now(),until:performance.now()+CF_KEEP};try{Sfx.paper(.3);}catch(e){}cfIda('From '+p.name+'. Enjoy.',5000);});}
function cafeBubbles(items){if(cfThing&&cfThing.until>performance.now())items.push({id:'cfthing',x:cfThing.x,y:cfThing.y,t:cfThing.t});if(!cfIdaSay||cfIdaSay.until<performance.now())return;const st=idaState();items.push({id:'ida',x:st.x,y:st.y,t:cfIdaSay.t});}
function closeCafeMenu(){cfmM.classList.remove('show');}



const cfpM=document.createElement('div');cfpM.className='modal';cfpM.id='cfpM';
cfpM.innerHTML='<div class="panel cfpp" role="dialog" aria-label="Pay"><div class="cfpscr"><p class="cfpit" id="cfpIt"></p><p class="cfpq">Add a tip for Ida?</p>'+
'<div class="cfpg" id="cfpG"></div><p class="cfpt" id="cfpT"></p></div><button type="button" class="cfpx">Cancel</button></div>';
document.body.appendChild(cfpM);
let cfpK=null;
function cfpTips(){try{return JSON.parse(localStorage.getItem('garden-ida-tips')||'{}');}catch(e){return {};}}
function cafePay(k){const p=CF_PRICE[k];if(!p)return;
if(cfOrd||wallet().n<p){cafeOrder(k);return;}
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


const CF_RECS=[['cafe','Café jazz','#c99b5c'],['kitchen','Breakfast','#ffd23f'],['tree','Treehouse','#7dc46c'],['home','Cottage','#dfa868'],['sea','Seaside','#7fb2e8'],['forest','Forest','#4a7a32']];
let cfRec='cafe';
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
const off=at*1000-Date.now();const n0=Date.now;Date.now=()=>n0()+off;return off;}};
window.__cafeFind=k=>{const f=CF_FINDS.find(q=>q.k===k);if(f)cafeFocus((f.box[0]+f.box[2])/2,(f.box[1]+f.box[3])/2);return f?[(RX+(f.box[0]+f.box[2])/2)*S,(RY+(f.box[1]+f.box[3])/2)*S]:null;};
window.__cafeThing=()=>cfThing&&cfThing.until>performance.now()?cfThing.t:null;
window.__cafeTips=()=>cfpTips();
window.__cafeEatSkip=sec=>{if(cfHeld&&cfHeld.at)cfHeld.at-=sec*1000;return cfHeldK();};
window.__cafeCoins=n=>{const w=wallet();w.n=n;saveWallet();return w.n;};
window.__cafe=()=>({order:cfOrd&&cfOrd.k,held:cfHeldK(),eat:cfHeld?cfEat(cfEatE(cfHeld)):null,say:cfIdaSay&&cfIdaSay.until>performance.now()?cfIdaSay.t:null,coins:wallet().n,room:scene==='house'&&hroom===5,seat:cSeat,x:Math.round(av.x),y:Math.round(av.y),open:!idaP.hidden,busy:idaBusy,log:idaLog.slice(),near:houseNear&&houseNear.k||null,view:idaP.dataset.view||'talk',mood:idaMood});


function cafeFocus(x,y){const sx=(RX+x)*S,sy=(RY+y)*S;if(sx>30&&sx<innerWidth-30&&sy>70&&sy<innerHeight-90)return;
let best=null,bd=1e9;for(let dy=-40;dy<=120;dy+=4)for(let dx=-40;dx<=40;dx+=4){const ax=x+dx,ay=y+dy;if(cafeBlocked(ax,ay)||ay>CF_TB-8)continue;const d=dx*dx+dy*dy;if(d<bd){bd=d;best=[ax,ay];}}
if(best){cSeat=null;av.x=best[0];av.y=best[1];av.target=null;cfCam=null;roomOrigin();}}
window.__cafeBox=()=>{const x0=112,x1=144,y=CFH-15;cafeFocus((x0+x1)/2,y+20);return [(RX+x0)*S,(RY+y-12)*S,(RX+x1)*S,(RY+y)*S];};
window.__cafeFocus=(x,y)=>cafeFocus(x,y);window.__cafeWalk=(x,y)=>cGo(x,y);window.__cafeGo=(x,y)=>{cSeat=null;av.x=x;av.y=y;av.target=null;cfCam=null;roomOrigin();};
window.__cafeCam=()=>({cam:cfCam&&{x:Math.round(cfCam.x),y:Math.round(cfCam.y)},home:cfCamHome,me:[(RX+av.x)*S,(RY+av.y-12)*S],px:[RX+Math.round(av.x),RY+Math.round(av.y)]});
window.__cafeSpot=k=>{const o=CF_OBJ.find(q=>q.k===k);if(!o)return null;if(av.target&&!av.target.onArrive&&cSeat===null){av.x=av.target.x;av.y=av.target.y;av.target=null;av.hop=null;av.moving=false;}cfCam=null;roomOrigin();
const b=o.box;cafeFocus((b[0]+b[2])/2,(b[1]+b[3])/2);return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};

let cfWas=false;setInterval(()=>{const on=scene==='house'&&hroom===5;if(cfWas&&!on){closeIda();idaReset();cfHeld=null;cfOrd=null;cfIdaSay=null;cfSeatAsked=false;cfSitT=0;}cfWas=on;},300);

if(window.visualViewport){const vv=window.visualViewport,fit=()=>{const kb=Math.max(0,innerHeight-vv.height-vv.offsetTop);idaP.style.bottom=kb>60?(kb+8)+'px':'';};
vv.addEventListener('resize',fit);vv.addEventListener('scroll',fit);}


function cfCoatStand(x,y){X.globalAlpha=.2;ell(x+2,y+1,7,1,'#3b2a22');X.globalAlpha=1;
R(x-6,y-1,13,2,CF_INK);R(x-5,y-1,11,1,'#6b4430');R(x-1,y-34,3,34,CF_INK);R(x,y-34,1,33,'#8a5a36');
R(x-5,y-33,11,2,CF_INK);R(x-4,y-33,9,1,'#8a5a36');
R(x-8,y-37,8,4,CF_INK);R(x-7,y-36,6,2,'#cf7652');R(x-9,y-33,10,1,CF_INK);
R(x+2,y-32,5,14,CF_INK);R(x+3,y-31,3,12,'#2f7a3a');for(let k=0;k<4;k++)R(x+3,y-29+k*3,3,1,'#ffd23f');
R(x-8,y-30,6,10,CF_INK);R(x-7,y-29,4,8,'#f6ead2');R(x-6,y-26,2,2,'#cf7652');}


const cfTitle=document.createElement('div');cfTitle.className='title cftitle';cfTitle.innerHTML='<div class="t1">Caf\u00e9</div><div class="t2">Puck</div>';cfTitle.hidden=true;document.body.appendChild(cfTitle);

let cfTitleW=null;function cfTitleWy(){if(cfTitleW===null){const g=parseFloat(document.getElementById('title')?.style.top)||0; if(g<=0)return 0;cfTitleW=g/S-RY;}return (RY+cfTitleW)*S;}
function cafeTitlePlace(){const h=cfTitle.offsetHeight||Math.round(48*(titleS||S)),roof=(RY-20)*S,y0=roof-h-10*(titleS||S),gt=cfTitleWy(),y=Math.round(gt>0?gt:cfTall()?(RY-66)*S-h:y0); cfTitle.hidden=y<(cafeDesk()||gt>0?8:56);
cfTitle.style.setProperty('--s',titleS||S);cfTitle.style.top=Math.round(y)+'px';cfTitle.style.left=Math.round((RX+CFW/2)*S-innerWidth/2)+'px';}
setInterval(()=>{if(!(scene==='house'&&hroom===5)){if(!cfTitle.hidden)cfTitle.hidden=true;cfTitleW=null;}},250);
window.__cafeFree=(x,y)=>!cafeBlocked(x,y);
window.__idaNow=()=>{const s=idaState(),A=idaNow().a;return {act:A.act,talk:idaTalkNow(),x:s.x,y:s.y,sit:s.sit,away:s.away||null,walk:!!s.walk,out:!!s.out};};
