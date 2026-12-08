/* ================= Café Ida, isometric (Sisi, 8 Dec 2026 evening: "like Clash of Clans", the previews she chose) =================
   The café is a little house on the lawn, seen from above on a corner, on a 2:1 diamond grid. Outside you see the whole
   house: walls with timber, lit windows, an awning, the CAFÉ sign, a hip roof with a chimney, a terrace in front of the door.
   Walk in and the roof fades away and the two walls facing you drop to knee height (like a dollhouse), so you see inside:
   the bar along the back with Ida, the cake vitrine and the machine under the window, three stools, the booth on the left
   wall, two round tables on a rug, plants, the cat.
   Positions are on the FLOOR: av.x/av.y in the café are u/v in floor units (16 per tile), not screen pixels. ciS() turns a
   floor point into the room's screen pixels; ciFloor() turns a tap back. Everything that walks, sits and is found keeps the
   old names (CF_SEATS, CF_OBJ, CF_FINDS, Ida's rounds, the residents), only the numbers and the drawing are new; the old
   flat café's drawing in 03-cafe.js / 03-cafe-art.js is no longer called. */
CF_FONT.C=['###','#..','#..','#..','###'];CF_FONT.F=['###','#..','##.','#..','#..'];
const CI_N=112,CI_WH=96,CI_OX=118,CI_OY=100;   // the room is 112 x 112 floor units (7 x 7 tiles); walls 96 high; where floor 0,0 sits in the room's screen box
const CI_DOOR=[38,54],CI_TERR={u0:26,u1:90,v1:138},CI_EXITV=160;   // the door in the front-left wall, the terrace in front of it, where the garden path leads off
function ciS(u,v,z){return [CI_OX+(u-v),CI_OY+(u+v)/2-(z||0)];}
function ciFloor(sx,sy){const a=sx-CI_OX,b=sy-CI_OY;return [b+a/2,b-a/2];}
function ciP(u,v,z){const p=ciS(u,v,z);return [Math.round(p[0]),Math.round(p[1])];}
const CI_INK='#4a3830';
// a polygon on the game-pixel grid (filled, then an outline of whole pixels)
// filled row by row with whole pixels (canvas paths would soften the diagonal edges), outlined with pixel lines
function ciPoly(pts,fill,ol){const ys=pts.map(p=>p[1]),y0=Math.min(...ys),y1=Math.max(...ys),n=pts.length;
  if(fill&&fill!=='rgba(0,0,0,0)'){X.fillStyle=fill;
    for(let y=y0;y<=y1;y++){const yc=y+.5,xs=[];for(let i=0;i<n;i++){const [ax,ay]=pts[i],[bx,by]=pts[(i+1)%n];if((ay<=yc&&by>yc)||(by<=yc&&ay>yc))xs.push(ax+(yc-ay)*(bx-ax)/(by-ay));}
      xs.sort((a,b)=>a-b);for(let k=0;k+1<xs.length;k+=2){const a=Math.round(xs[k]),b=Math.round(xs[k+1]);if(b>a)X.fillRect(a,y,b-a,1);}}}
  if(ol)for(let i=0;i<n;i++)ciLine(pts[i],pts[(i+1)%n],ol);}
function ciFaceV(u0,u1,v,z0,z1,c,ol){ciPoly([ciP(u0,v,z1),ciP(u1,v,z1),ciP(u1,v,z0),ciP(u0,v,z0)],c,ol);}   // a face on a v-plane, facing down-left
function ciFaceU(v0,v1,u,z0,z1,c,ol){ciPoly([ciP(u,v0,z1),ciP(u,v1,z1),ciP(u,v1,z0),ciP(u,v0,z0)],c,ol);}   // a face on a u-plane, facing down-right
function ciTop(u0,v0,u1,v1,z,c,ol){ciPoly([ciP(u0,v0,z),ciP(u1,v0,z),ciP(u1,v1,z),ciP(u0,v1,z)],c,ol);}
function ciBox(u0,v0,u1,v1,z0,h,top,front,side,ol){ol=ol===undefined?CI_INK:ol;
  ciFaceV(u0,u1,v1,z0,z0+h,front||shade(top,-.18),ol);ciFaceU(v0,v1,u1,z0,z0+h,side||shade(top,-.32),ol);ciTop(u0,v0,u1,v1,z0+h,top,ol);}
function ciLine(a,b,c){X.fillStyle=c;let x=Math.round(a[0]),y=Math.round(a[1]);const x1=Math.round(b[0]),y1=Math.round(b[1]),dx=Math.abs(x1-x),dy=-Math.abs(y1-y),sx=x<x1?1:-1,sy=y<y1?1:-1;let e=dx+dy;
  for(let k=0;k<2000;k++){X.fillRect(x,y,1,1);if(x===x1&&y===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x+=sx;}if(e2<=dx){e+=dx;y+=sy;}}}

/* ---- the plan on the floor ---- */
const CI_BACKBAR={u0:16,v0:2,u1:106,v1:12,h:30},CI_FRONT={u0:16,v0:29,u1:83,v1:42,h:20},CI_END={u0:70,v0:42,u1:83,v1:61,h:20};
const CI_STOOLS=[[26,53],[45,53],[64,53]],CI_T1=[58,88],CI_T2=[96,74],CI_T3=[68,125],CI_CATB=[84,104];
const CI_BOOTH={u0:2,u1:26,v0:51,v1:90},CI_BTAB={u0:28,u1:36,v0:59,v1:80},CI_RUG={u0:30,u1:90,v0:67,v1:107};
const CI_PLANTS=[[102,16],[11,102]],CI_COAT=[100,102];
// the seats: u, v of the sitter, kind, and where you stand when you get up (always a step towards you)
const CI_SEATS=[[18,58,'booth',44,66],[18,70,'booth',44,78],[18,82,'booth',44,90],
  [26,53,'stool',26,63],[45,53,'stool',45,63],[64,53,'stool',64,63],
  [58,76,'chair',45,86],[58,100,'chairb',68,108],[88,62,'chair',80,72],[106,86,'chairb',92,92],
  [57,125,'bistro',57,134],[79,125,'bistro',79,134]];
CF_SEATS.length=0;CI_SEATS.forEach(s=>CF_SEATS.push(s));
CF_IDA.x=54;CF_IDA.y=20;
// what you can tap: a screen box in the room's pixels (sb), and where you walk to on the floor (x, y)
function ciSB(u,v,w,h,z){const [x,y]=ciS(u,v,z||0);return [x-w/2,y-h,x+w/2,y];}
CF_OBJ.length=0;
[{k:'exit',x:46,y:CI_EXITV-6,label:'Back to the garden',act:()=>{av.target={x:46,y:CI_EXITV+4};},get box(){return ciSB(46,CI_EXITV-8,34,18);}},
 {k:'ida',get x(){const s=idaState();return s.out?s.x+10:54;},get y(){const s=idaState();return s.out?s.y+8:48;},label:'Talk to Ida',sub:'She remembers you',act:()=>openIda(),
   get box(){const s=idaState();return ciSB(s.x,s.y,18,34,0);},get hl(){const b=this.box;return [b[0]+1,b[1]+1,b[2]-1,b[3]-1];}},
 {k:'menu',x:34,y:50,label:'The menu',sub:'Coffee, matcha, acai bowl, banana bread',act:()=>openCafeMenu(),get box(){const a=ciS(0,13,84),b=ciS(0,46,48);return [b[0]-4,a[1]-2,a[0]+4,b[1]+2];}},
 {k:'cakes',x:34,y:50,label:'The cake case',sub:'Tarts, rolls and slices',act:()=>openCafeMenu(),get box(){return ciSB(30,36,28,22,20);}},
 ...CI_SEATS.map(([u,v,k,su,sv],i)=>({k:'seat'+i,seat:i,x:su,y:sv,get label(){return cSeat===i?'Get up':'Sit down';},act:()=>cafeSit(i),get box(){return ciSB(u,v,16,22,k==='stool'?6:0);}})),
].forEach(o=>CF_OBJ.push(o));
// the little things to find, on their new spots (x, y: where the line appears, on the floor)
const CI_FIND_AT={mouse:{u:0,v:104,box:()=>{const [x,y]=ciS(0,104,0);return [x-6,y-12,x+6,y+1];}},
  lost:{u:33,v:62,box:()=>ciSB(33,78,10,14,14)},clock:{u:34,v:2,box:()=>{const [x,y]=ciS(34,0,74);return [x-7,y-7,x+7,y+7];}},
  cat:{u:CI_CATB[0],v:CI_CATB[1],box:()=>ciSB(CI_CATB[0],CI_CATB[1],24,12)},gerald:{u:CI_PLANTS[0][0],v:CI_PLANTS[0][1],box:()=>ciSB(CI_PLANTS[0][0],CI_PLANTS[0][1],18,40)},
  coin:{u:CI_T1[0]+6,v:CI_T1[1]+6,box:()=>ciSB(CI_T1[0]+6,CI_T1[1]+8,14,10)},machine:{u:38,v:8,box:()=>ciSB(38,8,30,26,30)}};
CF_FINDS.forEach(f=>{const a=CI_FIND_AT[f.k];if(!a)return;Object.defineProperty(f,'box',{get:a.box,configurable:true});f.x=a.u;f.y=a.v;});
// Ida's rounds: along her lane behind the bar, out at its right end, to a table and back
IDA_TRIPS.length=0;
IDA_TRIPS.push({to:[CI_T1[0]+10,CI_T1[1]-10],via:[[96,20],[96,64],[66,70]]},{to:[CI_T2[0]-14,CI_T2[1]-8],via:[[96,20],[96,58]]});
function idaPath(k){return [[CF_IDA.x,CF_IDA.y],...IDA_TRIPS[k].via,IDA_TRIPS[k].to];}
function idaState(){
  if(!idaP.hidden||idaBusy){if(!idaHold){const c=(idaRet&&idaRetState())||idaClock();idaHold={x:c.x,y:c.y,out:c.out,walk:false,back:false,wipe:null};idaRet=null;}return idaHold;}
  if(idaHold){if(idaHold.out){const {x,y}=idaHold;let k=0,bd=1e9;IDA_TRIPS.forEach((T,i)=>{const d=Math.hypot(T.to[0]-x,T.to[1]-y);if(d<bd){bd=d;k=i;}});
    idaRet={t0:Date.now()/1000,P:[[x,y],...IDA_TRIPS[k].via.slice().reverse(),[CF_IDA.x,CF_IDA.y]]};idaSkip=true;}idaHold=null;}
  if(idaRet){const r=idaRetState();if(r)return r;idaRet=null;}
  const c=idaClock();if(idaSkip){if(!c.out&&!c.walk)idaSkip=false;else return {x:CF_IDA.x,y:CF_IDA.y,out:false,walk:false,back:false,wipe:null};}
  return c;}
// the residents come up the path, over the terrace, through the door
function tCafePath(spot){const P=[[46,CI_EXITV+10],[46,CI_N+16],[46,CI_N-10]];
  if(spot==='stage')return P.concat([[70,66]]);
  const [,,,su,sv]=CF_SEATS[spot];
  if(spot>=10)return [[46,CI_EXITV+10],[su,sv]];
  if(spot<=2)return P.concat([[44,96],[su,sv]]);
  if(spot<=5)return P.concat([[60,64],[su,sv]]);
  if(spot<=7)return P.concat([[su,sv]]);
  return P.concat([[80,104],[su,sv]]);}

/* ---- where you can walk ---- */
function ciInside(u,v){return u>=0&&u<=CI_N&&v>=0&&v<=CI_N;}
function cafeBlocked(x,y){
  if(cSeat!==null)return false;
  const u=x,v=y;
  if(v>CI_N+3){   // outside, in front of the door: the terrace and the path down into the garden
    if(v>CI_TERR.v1)return Math.abs(u-46)>10||v>CI_EXITV+12;
    if(u<CI_TERR.u0||u>CI_TERR.u1)return true;
    if(Math.hypot(u-CI_T3[0],(v-CI_T3[1])*1.4)<9)return true;
    return false;}
  if(v>CI_N-4)return !(u>CI_DOOR[0]+2&&u<CI_DOOR[1]-2);   // the front-left wall: only the doorway
  if(u<5||u>CI_N-5||v<5)return true;
  if(v<CI_FRONT.v1+3)return true;   // the bar and the lane behind it are Ida's
  if(u>CI_END.u0-3&&u<CI_END.u1+3&&v<CI_END.v1+3)return true;
  if(CI_STOOLS.some(([a,b])=>Math.hypot(u-a,v-b)<5))return true;
  if(u<CI_BOOTH.u1+2&&v>CI_BOOTH.v0-3&&v<CI_BOOTH.v1+3)return true;   // the booth
  if(u>CI_BTAB.u0-3&&u<CI_BTAB.u1+3&&v>CI_BTAB.v0-3&&v<CI_BTAB.v1+3)return true;
  if([CI_T1,CI_T2].some(([a,b])=>Math.hypot(u-a,v-b)<9))return true;
  if(CI_SEATS.slice(6,10).some(([a,b])=>Math.hypot(u-a,v-b)<6))return true;
  if(CI_PLANTS.concat([CI_COAT]).some(([a,b])=>Math.hypot(u-a,v-b)<7))return true;
  if(Math.hypot(u-CI_CATB[0],v-CI_CATB[1])<7)return true;
  return false;}
const CF_STOPS2=[[46,CI_N+14],[46,100],[44,90],[60,64],[80,104],[30,96],[96,96],[100,62],[46,CI_EXITV-4]];
function cGo(tx,ty,cb){
  const C=4,x0=-4,y0=-4,nx=Math.ceil((CI_N+12)/C)+1,ny=Math.ceil((CI_EXITV+16)/C)+1,blk=cafeBlocked;
  const ci=(x,y)=>[clamp(Math.round((x-x0)/C),0,nx-1),clamp(Math.round((y-y0)/C),0,ny-1)],P=(i,j)=>[x0+i*C,y0+j*C];
  const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
  const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n,x=ax+(bx-ax)*u,y=ay+(by-ay)*u;if(blk(x,y)||(k>1&&k<n-1&&!ok(x,y)))return false;}return true;};
  const done=()=>{av.target={x:tx,y:ty,onArrive:cb};};
  if(clear(av.x,av.y,tx,ty)){done();return;}
  const [si,sj]=ci(av.x,av.y),[ti,tj]=ci(tx,ty),prev=new Int32Array(nx*ny).fill(-1),Q=[si+sj*nx];prev[si+sj*nx]=si+sj*nx;let found=false;
  for(let h=0;h<Q.length&&!found;h++){const c=Q[h],i=c%nx,j=(c-i)/nx;
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;const k=a+b*nx;if(prev[k]>=0)continue;
      if(!(a===ti&&b===tj)&&!ok(...P(a,b)))continue;prev[k]=c;if(a===ti&&b===tj){found=true;break;}Q.push(k);}}
  if(!found){roomGo(cafeBlocked,CF_STOPS2,tx,ty,cb);return;}
  const path=[];for(let k=ti+tj*nx;k!==si+sj*nx;k=prev[k])path.unshift(P(k%nx,(k-k%nx)/nx));path[path.length-1]=[tx,ty];
  const pts=[];let fx=av.x,fy=av.y,i=0;
  while(i<path.length){let far=i;for(let k=path.length-1;k>i;k--)if(clear(fx,fy,path[k][0],path[k][1])){far=k;break;}pts.push(path[far]);[fx,fy]=path[far];i=far+1;}
  const step=k=>{const [x,y]=pts[k];av.target=k===pts.length-1?{x,y,onArrive:cb}:{x,y,onArrive:()=>step(k+1)};};
  step(0);}
// keys walk along the screen: right is right, up is up (turned onto the diamond grid)
function cfIsoKeys(dx,dy){return [dy+dx/2,dy-dx/2];}

function enterCafe(){
  if(scene!=='house')enterHouse();
  hroom=5;kSeat=null;cSeat=null;napping=false;deskSit=false;tLie=false;
  av.x=46;av.y=CI_EXITV-2;av.back=true;av.target={x:46,y:CI_N-12};lastPres='';camR=-1;cfCam=null;setPrompt(null);   // up the path, over the terrace, in at the door
  idaReset();try{Sfx.door(.4);}catch(e){}}
function cafeUpdate(dt,t){
  if(av.y>CI_EXITV+6){exitCafe();return;}
  cfSteam+=dt;cafeOrderTick();cafeGiftsIn();if(cfEmote){cfEmote.t+=dt;if(cfEmote.t>2.6)cfEmote=null;}
  if(cSeat!==null){if(av.moving||av.target&&!av.target.onArrive)cafeStand();else{const [x,y]=CF_SEATS[cSeat];av.x=x;av.y=y;}}
  const inside=ciInside(av.x,av.y)&&av.y<CI_N-2;ciRoofA+=((inside?0:1)-ciRoofA)*Math.min(1,dt*5);
  houseNear=null;let bd=1e9;
  for(const o of CF_OBJ){if(cSeat!==null&&o.seat!==undefined&&o.seat!==cSeat)continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<(o.seat!==undefined?10:22)&&d<bd){bd=d;houseNear=o;}}
  if(!idaP.hidden)setPrompt(null);
  else if(houseNear)setPrompt(houseNear.label,houseNear.k==='exit'?'↓':'E');else setPrompt(null);}
let ciRoofA=1;
// the screen: the house stands low like the garden's world, the sky and the café's name above it; on a narrow screen the
// whole house still fits (it is as wide as the garden)
const CI_W=236,CI_TOP=-60,CI_BOT=CI_EXITV/2+CI_OY+40;   // the drawing's extent in room pixels (roof above, the path below)
function cafeOrigin(top,bot){if(innerWidth<=560)bot=Math.ceil(64/S);
  RX=Math.round(W/2-CI_W/2);RY=Math.round(H-bot-CI_BOT);
  if(RY+CI_TOP<Math.ceil(110/S))RY=Math.ceil(110/S)-CI_TOP;}   // never under the title
function cafeCamTick(){}
function cafeFocus(x,y){}   // the whole house is always on the screen
function cafeTitlePlace(){const y=Math.max((RY+CI_TOP-34)*S,54);cfTitle.hidden=false;cfTitle.style.setProperty('--s',S);cfTitle.style.top=Math.round(y)+'px';cfTitle.style.left=Math.round((RX+CI_W/2)*S-innerWidth/2)+'px';}

/* ---- taps ---- */
function cafePointer(lx,ly){
  if(cafeFindAt(lx,ly))return;
  const [fu,fv]=ciFloor(lx,ly);
  const res=townIn('cafe').find(st=>{const [x,y]=ciS(st.x,st.y,st.seat!==undefined?CI_SEATZ(st.seat):0);return lx>=x-8&&lx<=x+8&&ly>=y-30&&ly<=y+2;});
  if(cfHeldK()){
    if(res){townGive(res,cfHeld.k);cfHeld=null;cfIdaSay=null;return;}
    const p=livePeers().find(q=>q.scene==='house'&&q.hr===5&&(()=>{const [x,y]=ciS(q.x,q.y,q.cs?CI_SEATZ(q.cs-1):0);return lx>=x-8&&lx<=x+8&&ly>=y-30&&ly<=y+2;})());
    if(p){cafeGiftTo(p);return;}}
  if(res&&townTap('cafe',res.x,res.y-8))return;
  if(cSeat!==null){const b=CF_OBJ.find(o=>o.seat===cSeat).box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){cafeStand();return;}cafeStand();}
  // objects: the nearest one whose box holds the tap (Ida first, she stands in front of the bar's things)
  const hits=CF_OBJ.filter(o=>{const b=o.box;return lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3];});
  const o=hits.find(q=>q.k==='ida')||hits.sort((a,b)=>(b.y+b.x)-(a.y+a.x))[0];
  if(o){
    if(o.k==='exit'){cGo(46,CI_EXITV-6,()=>{av.target={x:46,y:CI_EXITV+8};});return;}
    if(o.seat!==undefined){if(cSeatsTaken().has(o.seat)){try{Sfx.err();}catch(e){}return;}cGo(o.x,o.y,()=>o.act());return;}
    if(o.k==='ida'&&idaState().out){openIda();return;}
    cGo(o.x,o.y,()=>{av.back=true;o.act();});return;}
  let tx=clamp(fu,6,CI_N-6),ty=clamp(fv,6,CI_EXITV+4);
  if(cafeBlocked(tx,ty)){let best=null,bd=1e9;for(let dy=-26;dy<=26;dy+=2)for(let dx=-26;dx<=26;dx+=2){const x=tx+dx,y=ty+dy,d=dx*dx+dy*dy;if(d<bd&&!cafeBlocked(x,y)){bd=d;best=[x,y];}}if(best)[tx,ty]=best;}
  cGo(tx,ty);}
function CI_SEATZ(i){const k=(CF_SEATS[i]||[])[2];return k==='stool'?9:k==='booth'?5:k==='chair'||k==='chairb'||k==='bistro'?5:0;}

/* ---- drawing ---- */
const CI_FLOORC=['#d6b080','#ceaa78','#dab588','#d2ad7e','#cba476'];
let ciFloorCv=null,ciFloorKey='';
function ciFloorLayer(){   // oak boards running along u, staggered ends; cached
  if(ciFloorCv)return ciFloorCv;const c=document.createElement('canvas');c.width=CI_W+4;c.height=CI_N+4;const keep=X;X=c.getContext('2d');X.translate(2-(CI_OX-CI_N),2-CI_OY);
  const r=rng(41);
  for(let j=0;j<CI_N/4;j++){const v0=j*4,v1=v0+4;let u=-((j*7)%5)*6;
    while(u<CI_N){const u1=Math.min(CI_N,u+[26,34,42][Math.floor(r()*3)]),ua=Math.max(0,u);
      if(u1>ua){ciPoly([ciP(ua,v0),ciP(u1,v0),ciP(u1,v1),ciP(ua,v1)],CI_FLOORC[Math.floor(r()*5)]);ciLine(ciP(ua,v0),ciP(ua,v1),'#b48c62');}u=u1;}
    ciLine(ciP(0,v1),ciP(CI_N,v1),'#bf9a6e');}
  X=keep;ciFloorCv=c;return c;}
function ciLawn(L,T,Rt,B,nt){X.save();X.fillStyle=X.createPattern(cfLawn(),'repeat');X.fillRect(L,T,Rt-L,B-T);X.restore();
  // a few bushes and trees around the house, the garden path from the terrace
  const P=[ciS(46,CI_TERR.v1),ciS(46,CI_EXITV),ciS(40,CI_EXITV+30),ciS(20,CI_EXITV+70)];
  for(let i=0;i<P.length-1;i++){const [ax,ay]=P[i],[bx,by]=P[i+1],n=Math.ceil(Math.hypot(bx-ax,by-ay));for(let k=0;k<=n;k++){const x=Math.round(ax+(bx-ax)*k/n),y=Math.round(ay+(by-ay)*k/n);R(x-8,y-1,16,3,'#c4a978');R(x-7,y-1,14,2,'#d8c08f');}}
  const bush=(u,v,r)=>{const [x,y]=ciP(u,v);X.globalAlpha=.25;ell(x+2,y+1,r,2,'#1f4a1c');X.globalAlpha=1;disc(x,y-r+2,r,'#3c8a3a');disc(x-1,y-r+1,r-1,'#4f9e43');R(x-2,y-2*r+4,2,1,'#6cbc58');if(winterOn())snowCap(x,y-r+2,r);};
  const tree=(u,v)=>{const [x,y]=ciP(u,v);X.globalAlpha=.25;ell(x+3,y+1,12,3,'#1f4a1c');X.globalAlpha=1;R(x-2,y-14,4,14,'#7a4f33');R(x-2,y-14,1,14,'#9a6a46');cf3Crown(x,y-26,13,0,winterOn());};
  [[130,20,5],[128,84,6],[-14,128,5],[96,150,6],[-10,40,4]].forEach(([u,v,r])=>bush(u,v,r));
  [[150,60],[-30,150],[110,190]].forEach(([u,v])=>tree(u,v));}
// a figure on the floor: the avatar drawn at its screen point
function ciAv(u,v,z){const [x,y]=ciS(u,v,z||0);return [Math.round(x),Math.round(y)];}
function renderCafe(t){
  const inC=livePeers().filter(p=>p.scene==='house'&&p.hr===5),nt=skyState().night,blink=(t%4)<.12;
  const town=townIn('cafe'),townSeat=new Set(town.filter(r=>r.seat!==undefined).map(r=>r.seat));
  setTimeout(()=>placeTags(inC.concat(townTags('cafe')),(x,y)=>{const [a,b]=ciS(x,y);return [(RX+a)*S,(RY+b)*S];}),0);
  roomOrigin();g.save();g.translate(RX,RY);
  if(houseNear&&!promptEl.hidden){const b=houseNear.box;promptPin((RX+(b[0]+b[2])/2)*S,(RY+b[1])*S);}else promptPin(null);
  const L=-RX-1,T=-RY-1,Rt=W-RX+1,B=H-RY+1;
  ciLawn(L,T,Rt,B,nt);cafeHorizon(L,T,Rt);
  if(nt>.05){X.globalAlpha=Math.min(.72,nt*.88);R(L,T,Rt-L,B-T,'#0e1832');X.globalAlpha=1;
    if(nt>.5){const r=rng(31);for(let i=0;i<90;i++){const x=Math.round(L+r()*(Rt-L)),y=Math.round(T+r()*(-120-T));if(y<-110){X.globalAlpha=.5+.5*Math.abs(Math.sin(t*.7+i));R(x,y,1,1,'#ffffff');}}X.globalAlpha=1;}}
  cafeTitlePlace();
  const roof=ciRoofA,inside=1-roof;
  // the plinth, the terrace's deck, the floor
  ciBox(-5,-5,CI_N+5,CI_N+5,0,3,'#b8ae98','#a89e88','#958b76');
  ciTop(CI_TERR.u0,CI_N+5,CI_TERR.u1,CI_TERR.v1,0,'#c69660',CI_INK);for(let v=CI_N+9;v<CI_TERR.v1;v+=6)ciLine(ciP(CI_TERR.u0,v),ciP(CI_TERR.u1,v),'#a87a4c');
  {const fl=ciFloorLayer();X.drawImage(fl,CI_OX-CI_N-2,CI_OY-2);}
  // the back walls with all that hangs on them
  ciFaceU(0,CI_N,0,0,CI_WH,'#e6d4b2');ciFaceV(0,CI_N,0,0,CI_WH,'#f4e7cc');
  ciFaceU(0,CI_N,0,0,30,'#92bc80');ciFaceV(0,CI_N,0,0,30,'#a6d092');
  for(let u=4;u<CI_N;u+=5)ciLine(ciP(u,0,2),ciP(u,0,28),'#96c284');for(let v=4;v<CI_N;v+=5)ciLine(ciP(0,v,2),ciP(0,v,28),'#82ac72');
  ciFaceV(0,CI_N,0,28,32,'#b07a4a');ciFaceU(0,CI_N,0,28,32,'#96643e');ciFaceV(0,CI_N,0,0,3,'#7a4f33');ciFaceU(0,CI_N,0,0,3,'#6a4228');
  ciLine(ciP(0,0,0),ciP(0,0,CI_WH),'#d6c4a2');
  ciWindow(t,nt);ciMenuBoard();ciShelf();ciClock();
  // the light falling in at the window by day
  if(nt<.5){X.save();X.globalCompositeOperation='lighter';X.globalAlpha=.07*(1-nt*2);ciPoly([ciP(58,2),ciP(101,2),ciP(101,40),ciP(58,40)],'#fff2d0');X.restore();}
  // everything standing in the room, back to front
  const items=[];const add=(u0,v0,u1,v1,d,tag)=>items.push({u0,v0,u1,v1,d,tag});
  add(CI_BACKBAR.u0,CI_BACKBAR.v0,CI_BACKBAR.u1,CI_BACKBAR.v1,()=>ciBackBar(t));
  add(CI_FRONT.u0,CI_FRONT.v0,CI_FRONT.u1,CI_FRONT.v1,()=>ciFront(t));
  add(CI_END.u0,CI_END.v0,CI_END.u1,CI_END.v1,()=>ciBox(CI_END.u0,CI_END.v0,CI_END.u1,CI_END.v1,0,CI_END.h,'#eed8b0','#4f7a5a','#3e644a'));
  CI_STOOLS.forEach(([u,v])=>add(u-3,v-3,u+3,v+3,()=>ciStool(u,v)));
  add(CI_BOOTH.u0,CI_BOOTH.v0,CI_BOOTH.u1,CI_BOOTH.v1,()=>ciBooth());
  add(CI_BTAB.u0,CI_BTAB.v0,CI_BTAB.u1,CI_BTAB.v1,()=>{ciBox(CI_BTAB.u0,CI_BTAB.v0,CI_BTAB.u1,CI_BTAB.v1,0,14,'#f4f0e6','#d8d2c4','#c4bdae');ciCup(32,66,14,t,1);ciCup(32,74,14,t,2);ciJar();});
  [[CI_T1,6,7],[CI_T2,8,9]].forEach(([[u,v],a,b])=>{add(u-7,v-7,u+7,v+7,()=>ciTable(u,v,t));
    [a,b].forEach(i=>{const [su,sv,k]=CF_SEATS[i],sat=cSeat===i||inC.some(p=>p.cs===i+1)||townSeat.has(i);add(su-4,sv-4,su+4,sv+4,()=>ciChair(su,sv,k,sat));});});
  CI_PLANTS.forEach(([u,v],i)=>add(u-6,v-6,u+6,v+6,()=>i?ciPlant(u,v,1):ciPlant(u,v,0)));
  add(CI_COAT[0]-3,CI_COAT[1]-3,CI_COAT[0]+3,CI_COAT[1]+3,()=>{const [x,y]=ciAv(CI_COAT[0],CI_COAT[1]);cfCoatStand(x,y);});
  add(CI_CATB[0]-6,CI_CATB[1]-4,CI_CATB[0]+6,CI_CATB[1]+4,()=>{const [x,y]=ciAv(CI_CATB[0],CI_CATB[1]);drawCatBed(x,y,t);});
  // the terrace: the bistro table with its parasol and two chairs
  add(CI_T3[0]-7,CI_T3[1]-6,CI_T3[0]+7,CI_T3[1]+6,()=>{const [x,y]=ciAv(CI_T3[0],CI_T3[1]);drawBistroTable(x,y,t);drawParasol(x,y,t);});
  [10,11].forEach(i=>{const [su,sv]=CF_SEATS[i],sat=cSeat===i||inC.some(p=>p.cs===i+1)||townSeat.has(i);add(su-4,sv-4,su+4,sv+4,()=>{const [x,y]=ciAv(su,sv);drawBistroBack(x,y);if(!sat)drawBistroFront(x,y);});});
  // Ida, the people, the residents
  const ist=idaState(),iblink=(t%5)<.12;
  add(ist.x-3,ist.y-3,ist.x+3,ist.y+3,()=>{const [x,y]=ciAv(ist.x,ist.y);drawIda(t,iblink,Object.assign({},ist,{x,y}));if(ist.wipe!==null&&ist.wipe!==undefined)idaCloth({x,y},t);});
  const sitter=(i,look,bl)=>{const [u,v,k]=CF_SEATS[i],[x,y]=ciAv(u,v,CI_SEATZ(i));
    return ()=>{g.save();g.beginPath();g.rect(x-24,y-50,48,44);g.clip();drawAvatar(g,x,y,look,{shadow:false,t,blink:bl,back:k==='chairb'});g.restore();
      if(k==='stool'||k==='chair'||k==='chairb'||k==='bistro'){const lc=legColor(look);R(x-4,y-6,9,3,CI_INK);R(x-3,y-6,7,2,look.bottomColor||'#5a4a3a');if(k!=='chairb'){R(x-3,y-3,2,4,lc);R(x+1,y-3,2,4,lc);}}};};
  if(cSeat!==null){const [u,v]=CF_SEATS[cSeat];add(u-2,v-2,u+2,v+2,()=>{sitter(cSeat,me().look,blink)();const [x,y]=ciAv(u,v,CI_SEATZ(cSeat));cfHeldDraw(x,y-4,t,true);});}
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
    add(av.x-3,av.y-3,av.x+3,av.y+3,()=>{const [x,y]=ciAv(av.x,av.y);drawAvatar(g,x,y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn});if(!av.back)cfHeldDraw(x,y,t,false);});}
  const cuK=p=>p.cu&&CF_MENU[p.cu-1]?CF_MENU[p.cu-1].k:null;
  inC.forEach(p=>{const bl=((t+p.x)%4)<.12;
    if(p.cs&&CF_SEATS[p.cs-1]&&p.cs-1!==cSeat){const i=p.cs-1,[u,v]=CF_SEATS[i];add(u-2,v-2,u+2,v+2,()=>{sitter(i,p.look,bl)();const k=cuK(p);if(k){const [x,y]=ciAv(u,v,CI_SEATZ(i));cfHand(k,x,y-4,t+p.x,true);}});return;}
    if(p.cs)return;
    add(p.x-3,p.y-3,p.x+3,p.y+3,()=>{const [x,y]=ciAv(p.x,p.y);drawAvatar(g,x,y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t});const k=cuK(p);if(k&&!p.back)cfHand(k,x,y,t,false);});});
  town.forEach(st=>{if(st.seat!==undefined&&CF_SEATS[st.seat]){const i=st.seat,[u,v]=CF_SEATS[i];add(u-2,v-2,u+2,v+2,()=>{sitter(i,st.R.look,((t+st.x)%4)<.12)();const h=townHeld(st.R.k);if(h){const [x,y]=ciAv(u,v,CI_SEATZ(i));cfHand(h,x,y-4,t+st.x,true);}});}
    else add(st.x-3,st.y-3,st.x+3,st.y+3,()=>{const [x,y]=ciAv(st.x,st.y);townDraw(Object.assign({},st,{x,y}),t);});});
  // painter's order on the diamond grid: a thing lies behind another when it ends before the other begins along u or v
  items.sort((a,b)=>{if(a.u1<=b.u0||a.v1<=b.v0)return -1;if(b.u1<=a.u0||b.v1<=a.v0)return 1;return (a.u0+a.u1+a.v0+a.v1)-(b.u0+b.u1+b.v0+b.v1);});
  // a stable topological pass: the sort above is not transitive for every set, so fix any pair that is still wrong
  for(let i=0;i<items.length;i++)for(let j=i+1;j<items.length;j++){const a=items[i],b=items[j];if(b.u1<=a.u0||b.v1<=a.v0){items.splice(j,1);items.splice(i,0,b);}}
  items.forEach(o=>o.d());
  if(cfCoinHere()&&Math.floor(t*1.2)%3===0){const [x,y]=ciAv(CI_T1[0]+6,CI_T1[1]+8);R(x,y-1,2,2,'#f2c94c');R(x+1,y-2,1,1,'#fff6c8');}
  // the walls facing you: at knee height inside, whole walls with the facade and the roof outside (they fade as you go in)
  ciFrontWalls(t,nt,inside);
  if(roof>.02){X.globalAlpha=roof;ciFacade(t,nt);ciRoof(t);X.globalAlpha=1;}
  // light: the lamps' pools on the floor and warm windows at night, in flat pixel steps
  ciLight(t,nt,inside);
  g.restore();
}
function ciWindow(t,nt){X.save();X.translate(0,0);
  const u0=58,u1=101,z0=40,z1=86,night=nt>.5,dusk=nt>.2&&!night;
  ciFaceV(u0,u1,0,z0,z1,night?'#26305a':dusk?'#f0b39a':'#a9daf2');
  if(night){const r=rng(5);for(let i=0;i<12;i++){const [x,y]=ciP(u0+3+r()*(u1-u0-6),0,z0+18+r()*24);R(x,y,1,1,'#fffdf7');}const [mx,my]=ciP(u1-8,0,z1-10);disc(mx,my,3,'#fbeec8');}
  else{const [cx,cy]=ciP(u0+30,0,z1-10);disc(cx,cy,3,'#ffffff');disc(cx+4,cy+2,3,'#ffffff');}
  ciFaceV(u0,u1,0,z0,z0+12,night?'#2f5a3a':'#4f9e43');for(let u=u0+2;u<u1;u+=6){const [x,y]=ciP(u,0,z0+12);disc(x,y,3,night?'#24462c':'#3c8a3a');}
  ciLine(ciP((u0+u1)/2,0,z0),ciP((u0+u1)/2,0,z1),'#fffdf7');ciLine(ciP(u0,0,63),ciP(u1,0,63),'#fffdf7');
  ciPoly([ciP(u0,0,z1),ciP(u1,0,z1),ciP(u1,0,z0),ciP(u0,0,z0)],'rgba(0,0,0,0)','#fffdf7');
  ciFaceV(u0-4,u1+4,0,z0-4,z0,'#fffdf7',CI_INK);
  [[u0-7,u0-1],[u1+1,u1+7]].forEach(([a,b])=>{ciFaceV(a,b,0,z0+2,z1+6,'#f4b4bc',CI_INK);ciLine(ciP((a+b)/2,0,z0+4),ciP((a+b)/2,0,z1+4),'#e091a0');});
  ciFaceV(u0-10,u1+10,0,z1+6,z1+8,'#8a5a36');X.restore();}
function ciMenuBoard(){ciFaceU(13,46,0,48,84,'#2f3a32',CI_INK);ciFaceU(13,46,0,82,84,'#a8744a');
  [[17,38,76],[17,33,70],[17,40,64],[17,30,58]].forEach(([a,b,z])=>ciLine(ciP(0,a,z),ciP(0,b,z),'#efe9dc'));
  const [x,y]=ciP(0,40,56);R(x-2,y-3,5,3,'#d8a066');}
function ciShelf(){ciFaceU(56,99,0,58,61,'#8a5a36',CI_INK);
  ['#e8b86a','#6a3a22','#8bbf6a','#f4a7b9','#fffdf7','#9fc4ef'].forEach((c,i)=>{const [x,y]=ciP(0,60+i*6.5,62);R(x-2,y-8,5,8,CI_INK);R(x-1,y-7,3,6,c);R(x-1,y-7,1,6,shade(c,.2));});}
function ciClock(){const [x,y]=ciP(34,0,74),d=new Date(),h=(d.getHours()%12+d.getMinutes()/60)/12*Math.PI*2,m=d.getMinutes()/60*Math.PI*2;
  disc(x,y,6,CI_INK);disc(x,y,5,'#fffdf7');for(let i=1;i<=4;i++)R(Math.round(x+Math.sin(m)*i),Math.round(y-Math.cos(m)*i),1,1,CI_INK);for(let i=1;i<=2;i++)R(Math.round(x+Math.sin(h)*i),Math.round(y-Math.cos(h)*i),1,1,'#c9714f');
  if(new Date().getMinutes()===0||performance.now()-cfCuckoo<2500){R(x-2,y-11,5,4,CI_INK);R(x-1,y-10,3,2,'#c9714f');R(x+2,y-9,2,1,'#f2c94c');}
  // the mouse's door in the skirting of the left wall
  {const [mx,my]=ciP(0,104,0);R(mx-3,my-7,6,7,CI_INK);R(mx-2,my-6,4,6,'#3a2a2a');if(cfMouseOut()){R(mx-2,my-4,3,3,'#9a96a4');R(mx-2,my-5,1,1,'#f4a7b9');R(mx-1,my-3,1,1,CI_INK);}}}
function ciBackBar(t){const B=CI_BACKBAR;ciBox(B.u0,B.v0,B.u1,B.v1,0,B.h,'#eedcb6','#4f7a5a','#3e644a');
  for(let u=B.u0+3;u<B.u1-6;u+=12){ciFaceV(u,u+9,B.v1,6,24,'#5f8a6a',null);const [x,y]=ciP(u+7,B.v1,15);R(x,y,1,2,'#e8c870');}
  ciBox(26,4,51,11,B.h,18,'#d8dce4','#c0c4ce','#a4a8b6');   // the espresso machine
  {const [x,y]=ciP(38,11,B.h+12);disc(x,y,3,CI_INK);disc(x,y,2,'#fffdf7');R(x,y-1,1,1,'#d9483b');}
  [30,44].forEach(u=>{const [x,y]=ciP(u,11,B.h+4);R(x-2,y,4,2,'#5a5466');});
  if(performance.now()-cfHeart<2200){const p=(performance.now()-cfHeart)/2200,[x,y]=ciP(38,8,B.h+22+p*14);X.globalAlpha=.9*(1-p);[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>R(x-2+a,y+b,1,1,'#ffffff'));X.globalAlpha=1;}
  {const p=(t*.9)%3.2;if(p<1.2){const [x,y]=ciP(24,8,B.h+10+p*9);X.globalAlpha=Math.max(0,.6-p*.5);R(x,y,2,2,'#ffffff');X.globalAlpha=1;}}
  ciBox(56,5,62,10,B.h,12,'#3a3440');ciBox(55,4,63,11,B.h+12,6,'#d8eef4');   // the grinder
  [68,74,80].forEach(u=>ciBox(u,5,u+4,9,B.h,5,'#fffdf7','#ece6da','#d8d0c0'));   // cups
  [[88,'#e8b86a'],[94,'#6a3a22'],[100,'#8bbf6a']].forEach(([u,c])=>ciBox(u,4,u+4,9,B.h,8,c));}   // jars of beans and matcha
function ciFront(t){const F=CI_FRONT;ciBox(F.u0,F.v0,F.u1,F.v1,0,F.h,'#eed8b0','#4f7a5a','#3e644a');
  for(let u=F.u0+3;u<F.u1-8;u+=13)ciFaceV(u,u+10,F.v1,4,16,'#68967a',null);
  ciFaceV(F.u0,F.u1,F.v1,0,2,'#c8a050',null);
  ciBox(19,31,42,40,F.h,14,'#e6f4f8','#cfe6ee','#b8d6e2');   // the cake vitrine, glass
  [['#f4a7b9',22],['#6a3a24',28],['#f2d16b',34],['#d8a066',39]].forEach(([c,u])=>{const [x,y]=ciP(u,38,F.h+6);R(x-2,y-2,4,3,c);});
  ciBox(74,32,80,37,F.h,6,'#c8a050');   // the till
  {const [x,y]=ciP(60,34,F.h);R(x-2,y-7,5,7,CI_INK);R(x-1,y-6,3,5,'#cfe8f0');R(x-1,y-3,3,2,'#f2c94c');}   // the tip jar
  if(cfOrd){const [x,y]=ciP(38,8,48);for(let k=0;k<3;k++){const q=(t*1.6+k*.33)%1;X.globalAlpha=.75*(1-q);R(x+Math.round(Math.sin(q*6+k)*2),y-Math.round(q*14),2,2,'#ffffff');}X.globalAlpha=1;}}
function ciStool(u,v){const [x,y]=ciP(u,v);X.globalAlpha=.22;ell(x+1,y,5,1,'#3a2418');X.globalAlpha=1;R(x,y-9,2,9,'#3a3440');R(x-3,y-3,8,1,CI_INK);ell(x+1,y-10,5,2,CI_INK);ell(x+1,y-11,4,1,'#b06a34');}
function ciBooth(){const B=CI_BOOTH;ciBox(B.u0,B.v0,B.u0+9,B.v1,0,32,'#4f7a5a','#456e52','#3a5e46');
  for(let v=B.v0+6;v<B.v1;v+=10){const [x,y]=ciP(B.u0+9,v,20);R(x,y,1,1,'#2f4c38');}
  ciBox(B.u0+9,B.v0,B.u1,B.v1,0,10,'#6f9e7a','#5f8a6a','#4f7a5a');}
function ciJar(){const [x,y]=ciP(33,78,14);R(x-3,y-8,7,8,CI_INK);R(x-2,y-7,5,7,'#d8eef4');R(x-3,y-9,7,2,'#c9714f');const c=['#e8b84a','#4f9e43','#8fd17c','#d9483b','#f4a7b9','#f2c94c','#c8a050'][cfDayN()%7];R(x-1,y-4,3,3,c);}
function ciCup(u,v,z,t,s){const [x,y]=ciP(u,v,z);R(x-3,y-3,6,4,'#9a7a64');R(x-2,y-2,4,2,'#fffdf7');R(x+3,y-2,1,2,'#9a7a64');cfSteamAt(x,y-5,t,s);}
function ciTable(u,v,t){const [x,y]=ciP(u,v);X.globalAlpha=.22;ell(x+2,y,10,2,'#3a2418');X.globalAlpha=1;R(x-1,y-12,2,12,CI_INK);R(x-5,y-1,10,1,CI_INK);
  ell(x,y-14,13,5,CI_INK);ell(x,y-14,12,4,'#f6f1e8');ell(x-3,y-15,6,1,'#ffffff');
  const [cx,cy]=[x-5,y-14];R(cx-2,cy-3,5,3,'#9a7a64');R(cx-1,cy-2,3,1,'#fffdf7');cfSteamAt(cx,cy-5,t,u);
  R(x+3,y-19,3,5,CI_INK);R(x+4,y-18,1,3,'#e8b06a');R(x+4,y-20-(Math.floor(t*6)%3===1?1:0),1,1,'#ffb347');}
function ciChair(u,v,k,sat){const [x,y]=ciP(u,v);X.globalAlpha=.2;ell(x+1,y,5,1,'#3a2418');X.globalAlpha=1;
  R(x-4,y-5,1,5,CI_INK);R(x+4,y-5,1,5,CI_INK);R(x-5,y-7,11,3,CI_INK);R(x-4,y-7,9,1,'#e0be76');R(x-4,y-6,9,1,'#c8a05a');
  if(k==='chairb'){if(!sat){R(x-5,y-18,11,11,CI_INK);R(x-4,y-17,9,2,'#c08850');R(x-4,y-15,1,8,'#b07440');R(x+4,y-15,1,8,'#b07440');}}
  else{R(x-5,y-19,2,13,CI_INK);R(x+4,y-19,2,13,CI_INK);R(x-5,y-20,11,3,CI_INK);R(x-4,y-19,9,1,'#c08850');}}
function ciPlant(u,v,kind){const [x,y]=ciP(u,v);if(kind)cf3Monstera(x,y);else cf3Fig(x,y);}
// the two walls facing you; h is their height (knee height inside, the whole wall outside)
function ciFrontWalls(t,nt,inside){const lw=Math.round(14+(1-inside)*0),T=4;
  const wallV=(u0,u1)=>{ciFaceV(u0,u1,CI_N+T,0,lw,'#e2cfae');ciTop(u0,CI_N,u1,CI_N+T,lw,'#faf0dc');ciFaceV(u0,u1,CI_N+T,0,4,'#a8744a',null);};
  ciFaceU(-T,CI_N+T,CI_N+T,0,lw,'#cdb894');ciTop(CI_N,-T,CI_N+T,CI_N+T,lw,'#faf0dc');ciFaceU(-T,CI_N+T,CI_N+T,0,4,'#8a5a36',null);
  wallV(-T,CI_DOOR[0]);wallV(CI_DOOR[1],CI_N);
  ciTop(CI_DOOR[0],CI_N,CI_DOOR[1],CI_N+T,0,'#c9a466');
  [[4,30],[66,104]].forEach(([a,b],k)=>{ciBox(a,CI_N+.5,b,CI_N+T-.5,lw,4,'#a86a44');const r=rng(11+k);for(let u=a+2;u<b-1;u+=3){const [x,y]=ciP(u,CI_N+2,lw+4);R(x,y-2,1,2,'#4f9e43');if(r()<.7)R(x-1,y-4,2,2,['#f4a7b9','#fffdf7','#f2c94c','#e86a6a'][Math.floor(r()*4)]);}});}
// outside: the whole walls facing you with timber, windows, the door, the awning and the sign
function ciFacade(t,nt){const H=CI_WH,lit=nt>.2?'#ffd88a':'#cfe8f0',n=c=>nt>.05?mix(c,'#1a2440',nt*.5):c;
  ciFaceV(-4,CI_N+4,CI_N+4,0,H,n('#f6e8ce'));ciFaceU(-4,CI_N+4,CI_N+4,0,H,n('#e0cca8'));
  [0,28,56,84,112].forEach(u=>ciLine(ciP(u,CI_N+4,0),ciP(u,CI_N+4,H),'#8a5a36'));[0,40,80,112].forEach(v=>ciLine(ciP(CI_N+4,v,0),ciP(CI_N+4,v,H),'#76482c'));
  ciLine(ciP(-4,CI_N+4,36),ciP(CI_N+4,CI_N+4,36),'#8a5a36');ciLine(ciP(CI_N+4,-4,36),ciP(CI_N+4,CI_N+4,36),'#76482c');
  ciFaceV(CI_DOOR[0],CI_DOOR[1],CI_N+4,0,34,n('#4f8a5a'));ciFaceV(CI_DOOR[0]+3,CI_DOOR[1]-3,CI_N+4,14,30,lit);
  [[6,28],[66,92]].forEach(([a,b])=>{ciFaceV(a,b,CI_N+4,14,30,lit);ciLine(ciP((a+b)/2,CI_N+4,14),ciP((a+b)/2,CI_N+4,30),'#fffdf7');ciBox(a-1,CI_N+4,b+1,CI_N+7,11,3,'#a86a44');});
  [[14,36],[62,86]].forEach(([a,b])=>{ciFaceU(a,b,CI_N+4,14,30,lit);ciLine(ciP(CI_N+4,(a+b)/2,14),ciP(CI_N+4,(a+b)/2,30),'#fffdf7');});
  for(let k=0;k<6;k++){const u=CI_DOOR[0]-4+k*4.7;ciPoly([ciP(u,CI_N+4,42),ciP(u+4.7,CI_N+4,42),ciP(u+4.7,CI_N+14,34),ciP(u,CI_N+14,34)],k%2?'#fff6e2':'#4f8a5a',CI_INK);}
  ciFaceV(CI_DOOR[0]-8,CI_DOOR[1]+8,CI_N+4,46,58,'#4a2e20');{const [x,y]=ciP((CI_DOOR[0]+CI_DOOR[1])/2,CI_N+4,52);cfWord('CAFE',x-7,y-2,'#f3e4c6');}}
function ciRoof(t){const e=6,ZE=CI_WH,ZR=CI_WH+46,N=CI_N,nt=skyState().night,n=c=>nt>.05?mix(c,'#1a2440',nt*.5):c;
  ciPoly([ciP(-e,-e,ZE),ciP(-e,N+e,ZE),ciP(30,N/2,ZR)],n('#b85a3c'),CI_INK);ciPoly([ciP(-e,-e,ZE),ciP(N+e,-e,ZE),ciP(N-30,N/2,ZR),ciP(30,N/2,ZR)],n('#b85a3c'),CI_INK);   // the back slopes, so no wall shows behind the ridge
  const Lf=[ciP(-e,N+e,ZE),ciP(N+e,N+e,ZE),ciP(N-30,N/2,ZR),ciP(30,N/2,ZR)],Rf=[ciP(N+e,-e,ZE),ciP(N+e,N+e,ZE),ciP(N-30,N/2,ZR)];
  ciPoly(Lf,n('#c9603f'),CI_INK);ciPoly(Rf,n('#a84e36'),CI_INK);
  for(let k=1;k<8;k++){const u=k/8,lerp=(a,b)=>[Math.round(a[0]+(b[0]-a[0])*u),Math.round(a[1]+(b[1]-a[1])*u)];ciLine(lerp(Lf[0],Lf[3]),lerp(Lf[1],Lf[2]),'#b0543a');ciLine(lerp(Rf[0],Rf[2]),lerp(Rf[1],Rf[2]),'#924430');}
  ciBox(24,20,34,30,ZE+26,24,n('#b8735a'));
  for(let k=0;k<3;k++){const p=(t*.25+k/3)%1,[x,y]=ciP(29,25,ZE+56+p*20);X.globalAlpha=.55*(1-p)*X.globalAlpha;disc(x+Math.round(Math.sin(p*6+k)*3),y,2+Math.round(p*3),'#ffffff');X.globalAlpha=ciRoofA;}}
function ciLight(t,nt,inside){const lamp=nt*.3;
  // the bar lamps hang from the ceiling (inside only)
  if(inside>.05){X.save();X.globalAlpha=inside;[30,61].forEach(u=>{const [x,y]=ciP(u,35,88),[x2,y2]=ciP(u,35,100);ciLine([x2,y2],[x,y],CI_INK);R(x-6,y,13,4,CI_INK);R(x-5,y+1,11,2,'#4f8a5a');R(x-4,y+3,9,1,nt>.2?'#fff3b0':'#f2e2b0');});X.restore();}
  if(lamp<=.01)return;
  X.save();X.globalCompositeOperation='lighter';
  const pool=(u,v,r,a)=>{[[1,.26],[.62,.3],[.32,.36]].forEach(([f,k])=>{X.globalAlpha=Math.min(1,a*k);const q=r*f;ciPoly([ciP(u-q,v-q),ciP(u+q,v-q),ciP(u+q,v+q),ciP(u-q,v+q)],'#ffb86e');});};
  if(inside>.05){pool(30,46,16,lamp*2.2*inside);pool(61,46,16,lamp*2.2*inside);pool(CI_T1[0],CI_T1[1],12,lamp*1.6*inside);pool(CI_T2[0],CI_T2[1],12,lamp*1.6*inside);pool(33,70,10,lamp*1.4*inside);}
  pool(CI_T3[0],CI_T3[1],12,lamp*1.8);pool(46,CI_N+10,10,lamp*1.6);
  X.restore();}
// the tests and the tags reach the café's spots through the floor
window.__cafeGo=(x,y)=>{cSeat=null;av.x=x;av.y=y;av.target=null;roomOrigin();};
window.__cafeSpot=k=>{const o=CF_OBJ.find(q=>q.k===k);if(!o)return null;roomOrigin();const b=o.box;return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
window.__cafeFind=k=>{const f=CF_FINDS.find(q=>q.k===k);if(!f)return null;roomOrigin();const b=f.box;return [(RX+(b[0]+b[2])/2)*S,(RY+(b[1]+b[3])/2)*S];};
window.__cafeCam=()=>{const [x,y]=ciS(av.x,av.y);return {cam:null,home:false,me:[(RX+x)*S,(RY+y-12)*S],px:[RX+Math.round(x),RY+Math.round(y)]};};
window.__townSpot=k=>{const st=[...townIn('cafe'),...townIn('forest')].find(s=>s.R.k===k);if(!st)return null;
  if(st.place==='cafe'){const [x,y]=ciS(st.x,st.y,st.seat!==undefined?CI_SEATZ(st.seat):0);return [(RX+x)*S,(RY+y-16)*S];}
  const y=st.seat!==undefined?st.y-20:st.y-16;return [(RX+st.x)*S,(RY+y)*S];};
