/*2cf971f921*/










const CFW=232,CF_DX=116,CF_TB=316;
const CF_INK='#2a2430',CF_IDA={x:120,y:132},CF_BAR=[58,150,146],CF_BARGAP=158,CF_MACH=73;
const CF_LOOK={skin:'#eab892',hair:'bun',hairColor:'#9f9ca2',top:'#5f9a50',shirt:'tee',bottom:'pants',bottomColor:'#4a3830',acc:'none',hat:'none',feet:'shoes',coat:'none'};
const CF_TA=[52,224],CF_T2=[182,250],CF_TC=[54,288],CF_LOVE=[180,304],CF_RUG=[116,240],CF_STAGE=[146,196];
const CF_CAT=[46,185],CF_GER=[10,190],CF_SIGN=[134,312],CF_PLAN=[197,216],CF_STOOLS=[[74,170],[98,170],[142,170]],CF_FOOT=[186,172];


const CF_GONE=[-999,-999,'gone',-999,-999],cfTwo=([tx,ty])=>[[tx-27,ty+1,'stump',tx-27,ty+11],[tx+27,ty+1,'stump',tx+27,ty+11]];
const CF_SEATS=[...cfTwo(CF_TA),CF_GONE,...cfTwo(CF_TC),CF_GONE,CF_GONE,...cfTwo(CF_LOVE),...cfTwo(CF_T2),
[186,62,'balc',...CF_FOOT],[220,62,'balc',...CF_FOOT],[23,112,'swing',29,172],...CF_STOOLS.map(([x,y])=>[x,y,'stool',x,y+11]),CF_GONE,CF_GONE,CF_GONE];
let cSeat=null;
const CF_OBJ=[
{k:'exit',x:CF_SIGN[0]-8,y:CF_TB-6,label:'Back to the garden',act:()=>exitCafe(),box:[CF_SIGN[0]-12,CF_SIGN[1]-25,CF_SIGN[0]+12,CF_TB+30]},
{k:'ida',x:120,y:168,get label(){return idaState().away?'Read the note':'Talk to Ida';},get sub(){return idaState().away?'She is out':'She remembers you';},act:()=>openIda(),
get box(){const s=idaState();if(s.away)return [IDA_NOTE.x-5,112,IDA_NOTE.x+16,136];return s.out?[s.x-9,s.y-31,s.x+9,s.y]:[CF_IDA.x-13,94,CF_IDA.x+13,134];},get hl(){const s=idaState();return s.out?[s.x-8,s.y-30,s.x+8,s.y-1]:[CF_IDA.x-13,100,CF_IDA.x+13,126];}},
{k:'menu',x:112,y:168,label:'The menu',sub:'Coffee, tea, pastries, sandwiches',act:()=>openCafeMenu(),box:[102,46,130,72]},
{k:'plan',x:166,y:222,label:'Take a shift',act:()=>shfJoin(),box:[CF_PLAN[0]-24,CF_PLAN[1]-38,CF_PLAN[0]+24,CF_PLAN[1]]},
{k:'cakes',x:128,y:170,label:'The cakes',sub:'Tarts, rolls and slices',act:()=>openCafeMenu(),box:[136,106,152,128]},
...CF_SEATS.map(([x,y,k,ux,uy],i)=>k==='gone'?{k:'seat'+i,seat:i,quiet:true,x:-999,y:-999,act:()=>{},box:[-99,-99,-98,-98]}:({k:'seat'+i,seat:i,x:ux,y:uy,quiet:true,get label(){return cSeat===i?'Get up':'Sit down';},act:()=>cafeSit(i),box:k==='swing'?[x-13,y-24,x+13,y+6]:k==='balc'?[x-11,y-28,x+11,y+2]:[x-9,y-20,x+9,y+2]})),
];
function cSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===5&&p.cs){s.add(p.cs-1);}});townSeats().forEach(i=>s.add(i));return s;}
function cafeSit(i){
if(cSeat===i){cafeStand();return;}
if(cSeatsTaken().has(i)){try{Sfx.err();}catch(e){}return;}
const [x,y]=CF_SEATS[i];cfClimb=CF_SEATS[i][2]==='balc'||CF_SEATS[i][2]==='swing'?{i,t0:performance.now(),x:av.x,y:av.y}:null;cSeat=i;av.x=x;av.y=y;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);if(cfClimb&&CF_SEATS[i][2]==='balc')Sfx.jump&&Sfx.jump(.4);}catch(e){}
}

let cfClimb=null;const CF_STEPS=[[186,132],[182,116],[186,100],[184,84]];
function cfClimbAt(){const c=cfClimb;if(!c||c.i!==cSeat)return null;const s=CF_SEATS[c.i],P=[[c.x,c.y],...(s[2]==='balc'?CF_STEPS:[]),[s[0],s[1]+(s[2]==='swing'?4:0)]],u=(performance.now()-c.t0)/170,i=Math.floor(u);if(i>=P.length-1){cfClimb=null;return null;}
const f=u-i,[ax,ay]=P[i],[bx,by]=P[i+1];return [Math.round(ax+(bx-ax)*f),Math.round(ay+(by-ay)*f-Math.sin(f*Math.PI)*8)];}

function cafeStand(){if(cSeat===null)return;const s=CF_SEATS[cSeat],k=s[2];cfClimb=null;cfDown=k==='balc'||k==='swing'?{t0:performance.now(),n:0,P:[[s[0],s[1]],...(k==='balc'?[...CF_STEPS].reverse():[]),[s[3],s[4]]]}:null;av.x=s[3];av.y=s[4];cSeat=null;lastPres='';}

let cfDown=null;const CF_DOWNT=.27;
function cfDownTick(){const c=cfDown;if(!c)return false;if(scene!=='house'||hroom!==5||cSeat!==null){cfDown=null;return false;}
const P=c.P,u=(performance.now()-c.t0)/1000/CF_DOWNT,i=Math.floor(u);if(i!==c.n){c.n=i;try{Sfx.hop(.8);}catch(e){}buzz('tick');}
if(i>=P.length-1){[av.x,av.y]=P[P.length-1];cfDown=null;av.vx=av.vy=0;return false;}
const f=Math.min(1,(u-i)/.72),[ax,ay]=P[i],[bx,by]=P[i+1];av.x=ax+(bx-ax)*f;av.y=ay+(by-ay)*f-Math.sin(f*Math.PI)*6;av.moving=f<1;av.back=false;return true;}
let cfEmote=null,cfSteam=0;
function enterCafe(){
if(scene!=='house')enterHouse();
hroom=5;kSeat=null;cSeat=null;napping=false;deskSit=false;tLie=false;

av.x=116;av.y=196;av.back=false;av.target=null;lastPres='';camR=-1;cfCam=null;cfCamTop=true;cfClimb=cfDown=null;setPrompt(null);
idaReset();try{Sfx.door(.4);}catch(e){}
}
function exitCafe(){cSeat=null;shfLeave();closeIda();idaReset();exitHouse();}
const cfHalf=()=>clamp(Math.floor(W/2)-6,112,170);
function cafeBlocked(x,y){
if(cSeat!==null)return false;
const dx=Math.abs(x-CF_DX);
if(shfMe()&&x>=70&&x<=CF_BARGAP+5&&y>=126&&y<=134)return false;
if(shfMe()&&x>=152&&x<=163&&y>=126&&y<170)return false;
if(y<168||dx>cfHalf())return true;
if(dx>60&&y<171)return true;
if(y>CF_TB)return dx>12;
if(CF_STOOLS.some(([sx,sy])=>Math.abs(x-sx)<8&&Math.abs(y-sy)<3))return true;
if([CF_LOVE,CF_T2,CF_TA,CF_TC].some(([tx,ty])=>((x-tx)/18)**2+((y-ty+1)/7)**2<1))return true;
if(CF_SEATS.some(([sx,sy,k])=>k==='stump'&&Math.abs(x-sx)<8&&y>sy-7&&y<sy+3))return true;
if(Math.abs(x-CF_PLAN[0])<25&&Math.abs(y-CF_PLAN[1]+2)<5)return true;
if(Math.abs(x-CF_CAT[0])<13&&Math.abs(y-CF_CAT[1])<5)return true;
if(Math.abs(x-CF_GER[0])<8&&Math.abs(y-CF_GER[1])<4)return true;
if(Math.abs(x-CF_SIGN[0])<4&&Math.abs(y-CF_SIGN[1])<3)return true;
return false;
}

const CF_STOPS=[[116,180],[116,212],[116,240],[116,268],[116,CF_TB-6],[158,180],[150,276],[86,256],[20,256]];
function cGo(tx,ty,cb){
if(cfDown)[av.x,av.y]=cfDown.P[cfDown.P.length-1];
if((av.y>=168&&ty>=168||shfMe())&&jumpWay(tx,ty,cb))return;
const C=4,x0=CF_DX-172,y0=122,nx=Math.ceil(344/C)+1,ny=Math.ceil((CF_TB-y0)/C)+1,blk=cafeBlocked;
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
const step=k=>{const [x,y]=pts[k];av.target=k===pts.length-1?{x,y,onArrive:cb}:{x,y,via:1,onArrive:()=>step(k+1)};};
step(0);
}




const CF_JAR=[25,194];
const CF_LOST=[['a guitar pick','Probably Leon\'s. Again.'],['a fishing fly','Otto says it isn\'t his. It is his.'],['a drawing of a frog','Signed "Pia + Gustav".'],
['one red mitten','The other one turned up last winter. In the flour.'],['a library card','Due back in 1987.'],['a rubber duck','Nobody knows. Ida keeps it anyway.'],['a tiny brass key','It fits nothing in the café. Yet.']];
const CF_FINDS=[
{k:'mouse',box:[22,148,40,166],x:30,y:154,say:()=>cfMouseOut()?'A mouse peeks out. Ida calls him Herr Krümel and pretends not to know.':'A tiny door in the root. Someone has put a crumb in front of it.'},
{k:'lost',box:[CF_JAR[0]-6,CF_JAR[1]-13,CF_JAR[0]+6,CF_JAR[1]+4],x:CF_JAR[0],y:CF_JAR[1]-10,say:()=>{const L=CF_LOST[cfDayN()%CF_LOST.length];return 'Lost and found today: '+L[0]+'. '+L[1];}},
{k:'gerald',box:[CF_GER[0]-9,CF_GER[1]-29,CF_GER[0]+12,CF_GER[1]+1],x:CF_GER[0]+4,y:CF_GER[1]-26,say:()=>'This is Gerald. Ida talks to him every morning. He has grown '+(2+cfDayN()%5)+' new leaves this month.'},
{k:'coin',box:[CF_TC[0]-7,CF_TC[1]+2,CF_TC[0]+7,CF_TC[1]+12],x:CF_TC[0],y:CF_TC[1]+2,say:()=>cfCoinHere()?(cfCoinTake(),'A coin under the table! Finders keepers, says Ida.'):'Crumbs. And a button. No coin today.'},
{k:'machine',box:[CF_MACH-1,92,CF_MACH+34,126],x:CF_MACH+18,y:96,say:()=>{cfHeart=performance.now();try{Sfx.pour();}catch(e){}return 'The machine sighs a little heart of steam. Ida swears it only does that for regulars.';}},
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
function drawCafeFinds(t,part){if(part==='coin'){if(cfCoinHere()&&Math.floor(t*1.2)%3===0){const cx=CF_TC[0]+9,cy=CF_TC[1]+4;R(cx,cy,2,2,'#ffd23f');R(cx+1,cy-1,1,1,'#f6ead2');}return;}
if(cfMouseOut()){const x=30,y=161;R(x-1,y-4,4,3,'#9f9ca2');R(x-1,y-5,2,1,'#9f9ca2');R(x-1,y-5,1,1,'#f4a7b9');R(x,y-3,1,1,CF_INK);R(x+2,y-2,1,1,'#f4a7b9');R(x+3,y-2,2,1,'#cfd6da');}}

function cfJar(){const [x,y]=CF_JAR;R(x-3,y-8,7,9,CF_INK);R(x-2,y-7,5,7,'#eef3f2');R(x-2,y-7,5,1,'#ffffff');R(x-3,y-9,7,2,CF_INK);R(x-2,y-9,5,1,'#cf7652');
const c=['#f2d16b','#4f9e43','#8fd17c','#d9483b','#f4a7b9','#ffd23f','#c99b5c'][cfDayN()%CF_LOST.length];R(x-1,y-4,3,3,c);R(x-1,y-4,1,1,'#ffffff');}
function cfFindsTop(t){
if(performance.now()-cfHeart<2200){const p=(performance.now()-cfHeart)/2200,x=CF_MACH+14,y=88-Math.round(p*14);X.globalAlpha=.9*(1-p);
[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>R(x+a,y+b,1,1,'#ffffff'));X.globalAlpha=1;}}
function cafePointer(lx,ly){
if(talOn()){talBeside();return;}
if(shfTap(lx,ly))return;
if(cafeFindAt(lx,ly))return;
if(cfHeldK()){
const st=townAt('cafe',lx,ly);if(st){townGive(st,cfHeld.k);cfHeld=null;cfIdaSay=null;return;}
const p=livePeers().find(q=>q.scene==='house'&&q.hr===5&&lx>=q.x-8&&lx<=q.x+8&&ly>=(q.cs?q.y-40:q.y-30)&&ly<=q.y+2);
if(p){cafeGiftTo(p);return;}}
if(bqMine().length){const p=livePeers().find(q=>q.scene==='house'&&q.hr===5&&ltrCan(q.u)&&Math.abs(lx-q.x)<=8&&ly>=q.y-(q.cs?40:30)&&ly<=q.y+2);if(p){bqSend(p.u).then(ok=>{if(ok)cfSparkOn({box:[p.x-6,p.y-34,p.x+6,p.y-6]});});return;}}
if(townTap('cafe',lx,ly))return;
if(cSeat!==null){const b=CF_OBJ.find(o=>o.seat===cSeat).box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){{openCafeMenu();cfSeatAsked=true;}return;}cafeStand();}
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
cfWalkTo(lx,ly);
}
function cfWalkTo(lx,ly){
let tx=clamp(lx,CF_DX-cfHalf()+1,CF_DX+cfHalf()-1),ty=clamp(ly,168,CF_TB-4);
if(cafeBlocked(tx,ty)){let best=null,bd=1e9;for(let dy=-26;dy<=26;dy+=2)for(let dx=-26;dx<=26;dx+=2){const x=tx+dx,y=ty+dy,d=dx*dx+dy*dy;if(d<bd&&!cafeBlocked(x,y)&&y<CF_TB-4){bd=d;best=[x,y];}}if(best)[tx,ty]=best;}
cGo(tx,ty);
}
function cafeUpdate(dt,t){
if(av.y>CF_TB+3){exitCafe();return;}
cafeCamTick(dt);
cfSteam+=dt;dateTick(dt);cafeOrderTick();cafeGiftsIn();if(cfEmote){cfEmote.t+=dt;if(cfEmote.t>2.6)cfEmote=null;}
shfTick(dt);
if(cSeat!==null&&!cfSeatAsked&&!cfHeld&&!cfOrd){cfSitT+=dt;if(cfSitT>4){cfSeatAsked=true;cfIda('Comfy? Tap your seat and I\'ll bring you something.',5500);}}else if(cSeat===null)cfSitT=0;
if(cSeat!==null){if(av.moving||av.hop||av.target&&!av.target.onArrive)cafeStand();else{const [x,y]=CF_SEATS[cSeat];av.x=x;av.y=y;}}
houseNear=null;let bd=1e9;
for(const o of shfOn()?[]:CF_OBJ){if(cSeat!==null&&o.seat!==undefined&&o.seat!==cSeat)continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<(o.seat!==undefined?12:26)&&d<bd){bd=d;houseNear=o;}}
if(shfMe())houseNear=shfNear();
{const nk=houseNear&&cSeat===null&&idaP.hidden&&houseNear.k!=='exit'&&houseNear.k!=='ida'?houseNear.k:null;if(nk&&nk!==cfNearWas)cfSparkOn(houseNear,true);cfNearWas=nk;}
if(!idaP.hidden||cfLineOn()||shfOn())setPrompt(null);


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

const CF_VIEW={x0:0,x1:CFW,y0:-92,y1:CF_TB+6};
function cafeView(top,bot){if(innerWidth<=560)bot=Math.ceil((64+SAB)/S);if(cafeDesk())bot=Math.ceil(60/S);CF_VIEW.y0=cafeDesk()?-60:-92;
const avail=H-top-bot,cy=top+avail*.5,V=CF_VIEW,fx=W>=CFW,fy=avail>=V.y1-V.y0;

return {avail,top,bot,cy,fx,fy,x0:V.x0+W/2,x1:V.x1-W/2,y0:V.y0+(cy-top),y1:V.y1-(H-bot-cy)};}
function cafeCamAim(V){if(shfMe())return {x:CF_DX,y:1e4};
return {x:av.x,y:av.y-12};}
function cafeCamClamp(V,c){if(!V.fx)c.x=clamp(c.x,V.x0,V.x1);if(!V.fy)c.y=clamp(c.y,V.y0,V.y1);return c;}
let cfCamTop=false;
function cafeCamTick(dt){const V=cafeView(Math.ceil((56+SAT)/S),Math.ceil((112+SAB)/S)),a=cafeCamAim(V);
if(!cfCam){cfBrowse=false;cfCam=cafeCamClamp(V,{x:a.x,y:cfCamTop&&!V.fy?CF_VIEW.y0+(V.cy-V.top):a.y});cfCamTop=false;cfCamHome=false;return;}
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
RY=V.fy?Math.round(H-V.bot-CF_VIEW.y1):Math.round(V.cy)-camRound(cfCam.y,av.y,'cy');
if(!V.fx)RX=clamp(RX,Math.ceil(W-CF_VIEW.x1),Math.floor(-CF_VIEW.x0));if(!V.fy)RY=clamp(RY,Math.ceil(H-V.bot-CF_VIEW.y1),Math.floor(V.top-CF_VIEW.y0));}








const IDA_TRIPS=[[CF_TA,[[130,182],[90,212]]],[CF_TC,[[130,182],[112,240],[100,276]]],[CF_LOVE,[[140,200],[136,270],[150,292]]],[CF_T2,[[140,200],[140,238]]]].map(([[x,y],via])=>({to:[x+4,y-6],w:[x+3,y-17],a:3,via}));
const IDA_HEAD=[[CF_IDA.x,CF_IDA.y],[CF_BARGAP,CF_IDA.y],[CF_BARGAP,166]];
const IDA_CYC=90,IDA_SP=24,IDA_WIPE=7;
function idaPath(k){return [...IDA_HEAD,...IDA_TRIPS[k].via,IDA_TRIPS[k].to];}
function idaAlong(P,d){for(let i=1;i<P.length;i++){const [ax,ay]=P[i-1],[bx,by]=P[i],l=Math.hypot(bx-ax,by-ay);
if(d<=l||i===P.length-1){const u=l?clamp(d/l,0,1):1;return {x:ax+(bx-ax)*u,y:ay+(by-ay)*u,dx:bx-ax,dy:by-ay};}d-=l;}return {x:P[0][0],y:P[0][1],dx:0,dy:0};}


let idaHold=null,idaRet=null,idaSkip=false;
function idaRetState(){const P=idaRet.P;let len=0;for(let i=1;i<P.length;i++)len+=Math.hypot(P[i][0]-P[i-1][0],P[i][1]-P[i-1][1]);
const d=(Date.now()/1000-idaRet.t0)*IDA_SP;if(d>=len)return null;const p=idaAlong(P,d),x=Math.round(p.x),y=Math.round(p.y);
return {x,y,out:idaOutAt(x,y),walk:true,back:p.dy<-.5};}
function idaState(){{const q=shfIda();if(q)return q;}
if(!idaP.hidden||idaBusy||tal&&tal.k==='ida'){if(!idaHold){const c=(idaRet&&idaRetState())||idaClock();idaHold={x:c.x,y:c.y,out:c.out,walk:false,back:false,wipe:null,sit:c.sit,away:c.away};idaRet=null;}return idaHold;}
if(idaHold){if(idaHold.out&&idaHold.sit===undefined&&!idaHold.away&&idaNow().a.act==='serve'){const {x,y}=idaHold;let k=0,bd=1e9;IDA_TRIPS.forEach((T,i)=>{const d=Math.hypot(T.to[0]-x,T.to[1]-y);if(d<bd){bd=d;k=i;}});
idaRet={t0:Date.now()/1000,P:[[x,y],...IDA_TRIPS[k].via.slice().reverse(),...IDA_HEAD.slice().reverse()]};idaSkip=true;}idaHold=null;}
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

function idaWayTo(seat){const [sx,sy]=CF_SEATS[seat];return [...IDA_HEAD,[156,200],[140,230],[140,264],[sx,264],[sx,sy]];}
const IDA_OUT=()=>[...IDA_HEAD,[130,186],[116,230],[116,CF_TB+12],[116,CF_TB+40]];

const idaOutAt=(x,y)=>x>CF_BAR[1]+2||y>CF_BAR[2];
function idaTrip(P,e,len,end){const L=tLen(P),tw=L/IDA_SP;
if(e<tw){const p=idaAlong(P,e*IDA_SP),x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back:p.dy<-.5,wipe:null,trip:1};}
if(e>len-tw){const p=idaAlong(P,L-(e-(len-tw))*IDA_SP),x=Math.round(p.x),y=Math.round(p.y);return {x,y,out:idaOutAt(x,y),walk:true,back:p.dy>.5,wipe:null,trip:1};}
return end;}

const IDA_NOTE={x:CF_IDA.x-5,y:121};
function idaNote(t){const x=IDA_NOTE.x,y=IDA_NOTE.y;X.globalAlpha=.25;R(x,y+5,11,1,'#3b2a22');X.globalAlpha=1;R(x-1,y,12,5,CF_INK);R(x,y+1,10,3,'#fffdf7');R(x,y+1,10,1,'#f6ead2');R(x+1,y+2,6,1,'#b5aa93');R(x+8,y+2,1,1,'#e8506c');R(x+3,y-1,3,2,'#9f9ca2');R(x+4,y-1,1,1,'#b5aa93');}

function idaTray(t){const x=CF_IDA.x-34,y=121;R(x-1,y+3,20,3,CF_INK);R(x,y+3,18,2,'#9f9ca2');R(x,y+3,18,1,'#cfd6da');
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
let idaOwnWords=false;
async function openIda(pre){
if(!(scene==='house'&&hroom===5))return;
if(frStep()===5&&!SOLO&&(vgMine().b.radish|0)>0){frDeliver();return;}
if(!idaAwayNow()&&idaTalkNow()!=='none'&&bqIda())return;
if(!idaAwayNow()&&idaTalkNow()!=='none'&&idaDishTake())return;

{const tk=idaTalkNow();if(tk==='none'){idaNoteSay();return;}
if(tk==='brief'){const L=idaNow().a.say||['Back in a moment, dear!'];cfIda(L[Math.floor(townNow()/37)%L.length],4500);return;}}
if(!pre&&!idaOwnWords&&talStart('ida'))return;idaOwnWords=false;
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
window.__cafeBox=k=>{const [x0,x1,y0,y1]=k?[50,180,-56,-26]:[140,164,264,280];if(!k)cafeFocus((x0+x1)/2,y1);return [(RX+x0)*S,(RY+y0)*S,(RX+x1)*S,(RY+y1)*S];};
window.__cafeSit=i=>cafeSit(i);window.__cafeStand=()=>cafeStand();window.__cafeFocus=(x,y)=>cafeFocus(x,y);window.__cafeWalk=(x,y)=>cGo(x,y);window.__cafeGo=(x,y)=>{cSeat=null;av.x=x;av.y=y;av.target=null;cfCam=null;roomOrigin();};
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
function cafeTitlePlace(){const h=cfTitle.offsetHeight||Math.round(48*(titleS||S)),roof=(RY-20)*S,y0=roof-h-10*(titleS||S),gt=cfTitleWy(),y=Math.round(gt>0?gt:(RY-66)*S-h); cfTitle.hidden=y<(cafeDesk()||gt>0?8:56);
cfTitle.style.setProperty('--s',titleS||S);cfTitle.style.top=Math.round(y)+'px';cfTitle.style.left=Math.round((RX+CFW/2)*S-innerWidth/2)+'px';}
setInterval(()=>{if(!(scene==='house'&&hroom===5)){if(!cfTitle.hidden)cfTitle.hidden=true;cfTitleW=null;}},250);
window.__cafeFree=(x,y)=>!cafeBlocked(x,y);
window.__idaNow=()=>{const s=idaState(),A=idaNow().a;return {act:A.act,talk:idaTalkNow(),x:s.x,y:s.y,sit:s.sit,away:s.away||null,walk:!!s.walk,out:!!s.out};};
