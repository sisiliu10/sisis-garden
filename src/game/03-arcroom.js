/* ================= the arcade: a little fair at sunset, every game at a glance, reached from the map =================
   Sisi, 24 and 25 Dec 2026: the machines from her own picture in a grid of three, each with its name underneath, now at a fair on the
   meadow (her pick of three). You arrive on top (bench, popcorn, photo booth), the games go on below in rows. More games: add the key to
   AR_ORD and a picture to AR_ART (03-arcart.js); a full grid grows a row and you swipe further down.
   Nobody walks to a game (Sisi: "I don't like that avatar has to walk for so long"): a tap hops you there and it opens at once.
   One fair for everyone (live key 'arc'), so friends meet here. On a keyboard: walk up to a machine and press E.
   It lives inside the cottage machinery as a third room (hroom 2): same scale, prompt, chat and walking as the cottage. */
const AR_ORD=['bee','crush','egg','quiz','draw','hang','claw','c4','two','hive','coop'];
const AR_COLS=[36,106,176],AR_ROW0=122,AR_PITCH=74,AR_DOWN=22;   // the columns' middles, the first row's floor line, from row to row; the middle column stands lower (Sisi's pick)
const AR_M=AR_ORD.map((k,i)=>{const c=i===AR_ORD.length-1&&i%3===1?2:i%3,x=AR_COLS[c],y=AR_ROW0+Math.floor(i/3)*AR_PITCH+(c===1?AR_DOWN:0);   // two in the last row stand left and right
  return {k,x,y,spot:[x,y-20],stand:[x,y+12],box:[x-22,y-50,x+22,y+12],draw:()=>arArt(k,x,y)};});
const ARH=AR_ROW0+Math.floor((AR_M.length-1)/3)*AR_PITCH+40,AR_HZ=20;   // how far down the fair goes, and where the meadow begins
const AR_BENCH={x:57,y:52},AR_SEATS=[[44,51],[57,51],[70,51]],AR_CART={x:19,y:53},BOOTH={x:189,y:56};   // the booth: 10-booth.js
const ACOL=[...AR_M.map(m=>[m.x-19,m.y-12,m.x+19,m.y+3]),[36,42,78,54],[5,40,33,55],[168,38,210,57],[135,54,145,60]];
function arcadeBlocked(x,y){
  if(x<8||x>RW-8||y<AR_HZ+12||y>ARH)return true;
  for(const [a,b,c,d] of ACOL)if(x>a&&x<c&&y>b&&y<d)return true;
  return false;
}
const arGame=k=>GAMES.find(g=>g.k===k);
function arPlay(k){const g=arGame(k);if(!g)return;try{Sfx.click();}catch(e){}g.open();}
function arLabel(k){const g=arGame(k);if(!g)return '';let lv='';try{lv=g.live()||'';}catch(e){}return lv?g.n+': '+lv:g.n;}
const arLive=k=>{try{const g=arGame(k);return !!(g&&g.live());}catch(e){return false;}};
const AOBJ=[
  // g: the game it opens (for the card when you point at it); hl: how to draw it once more, lit up
  ...AR_M.map(m=>({g:m.k,hl:m.draw,x:m.stand[0],y:m.stand[1],get label(){return arLabel(m.k);},act:()=>arPlay(m.k),box:m.box})),
  {k:'bench',hl:()=>drawArBench(),x:AR_BENCH.x,y:AR_BENCH.y+8,get label(){return aSeat!==null?'Get up':'Sit down';},act:()=>{if(aSeat!==null)aStand();else aSit();},box:[35,26,79,56]},
  {k:'booth',hl:t=>drawBooth(t,boothPeers().length+(inBooth?1:0)),sub:'Take a photo strip',x:BOOTH.x,y:BOOTH.y+10,get label(){return inBooth?'Open the booth':boothFull()?'The booth is full':'Photo booth';},act:()=>{if(inBooth)openBooth();else enterBooth();},box:[168,BOOTH.y-58,210,BOOTH.y+2]},
  {k:'exit',x:140,y:64,label:'Exit',act:()=>{aLeave();exitHouse();},box:[123,33,158,62]},
];
// (café and treehouse) walk there; when something stands in the way, go round it with one stop in between
function roomGo(blocked,stops,tx,ty,cb){
  const clear=(ax,ay,bx,by)=>{for(let i=1;i<=24;i++){const k=i/24;if(blocked(ax+(bx-ax)*k,ay+(by-ay)*k))return false;}return true;};
  if(!clear(av.x,av.y,tx,ty))for(const [wx,wy] of [[av.x,stops[0][1]],...stops])
    if(!blocked(wx,wy)&&clear(av.x,av.y,wx,wy)&&clear(wx,wy,tx,ty)){av.target={x:wx,y:wy,onArrive:()=>{av.target={x:tx,y:ty,onArrive:cb};}};return;}
  av.target={x:tx,y:ty,onArrive:cb};
}
/* on your way: a hop straight there, however far, in a third of a second; from out of view you come in at the picture's edge */
let arHop=null;
function aGo(x,y,cb){const d=Math.hypot(x-av.x,y-av.y);av.target=null;av.run=false;
  arHop={fx:av.x,fy:clamp(av.y,-RY-6,H-RY+30),x,y,cb,k:0,h:d<6?0:clamp(d*.22,8,26),d:d<6?.01:clamp(.18+d/900,.2,.36)};if(d>=6)try{Sfx.hop(.3);}catch(e){}}
function arHopTick(dt){const J=arHop;if(!J)return;J.k=Math.min(1,J.k+dt/J.d);av.x=J.fx+(J.x-J.fx)*J.k;av.y=J.fy+(J.y-J.fy)*J.k;av.vx=av.vy=0;av.moving=false;
  if(J.k>=1){arHop=null;if(J.cb)J.cb();}}
const arUp=()=>arHop?Math.round(Math.sin(Math.PI*arHop.k)*arHop.h):0;
function enterArcade(){hroom=2;kSeat=null;napping=false;deskSit=false;aSeat=null;arHop=null;arLook=null;arCam=null;av.x=RW/2;av.y=52;av.back=false;av.target=null;lastPres='';camR=-1;setPrompt(null);try{Sfx.door(.4);}catch(e){}}
function arcadePointer(lx,ly){
  arLook=RY;   // the picture stays where you look
  for(const o of AOBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
    if(o.k==='bench'&&aSeat!==null){o.act();return;}   // the bench again: get up
    aLeave();if(o.k==='bench'||o.k==='booth'||o.k==='exit')o.act();else aGo(o.x,o.y,o.act);return;}}
  const x=clamp(lx,9,RW-9),y=clamp(ly,AR_HZ+13,ARH-4);if(arcadeBlocked(x,y))return;aLeave();
  let clear=Math.hypot(x-av.x,y-av.y)<70;for(let i=1;i<=24&&clear;i++)clear=!arcadeBlocked(av.x+(x-av.x)*i/24,av.y+(y-av.y)*i/24);
  if(clear)av.target={x,y};else aGo(x,y);
}
/* ---------- the view: it follows you, a swipe or the mouse wheel looks around (10-travel.js) ---------- */
let arLook=null,arCam=null;   // where you look (the fair's top edge on the screen), and where the gliding view is
function arSpan(){const t=arTopRY(),b=arEdge()[1];return [Math.min(t,H-b-ARH),t];}
function arOrigin(){const [a,b]=arSpan(),want=clamp(arLook!==null?arLook:b+(H-b)*.45-av.y,a,b);
  arCam=arCam===null||Math.abs(want-arCam)<.6?want:clamp(arCam+(want-arCam)*.16,a,b);RY=Math.round(arCam);}
function arScrollTo(y){const [a,b]=arSpan(),c=clamp(-y,a,b);arLook=arCam=c;return c===-y;}
cvs.addEventListener('wheel',e=>{if(!inArcSwipe())return;e.preventDefault();arScrollTo(-arCam+e.deltaY/S);},{passive:false});
/* ---------- the bench ---------- */
let aSeat=null;
function aLeave(){if(aSeat!==null)aStand();if(inBooth)leaveBooth();}
function aSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===2&&p.as)s.add(p.as-1);});return s;}
function aSit(){
  const tk=aSeatsTaken(),free=[0,1,2].filter(i=>!tk.has(i)).sort((a,b)=>Math.abs(AR_SEATS[a][0]-av.x)-Math.abs(AR_SEATS[b][0]-av.x));
  if(!free.length){try{Sfx.err();}catch(e){}return;}const i=free[0];
  aGo(AR_SEATS[i][0],AR_BENCH.y+8,()=>{if(aSeatsTaken().has(i))return;aSeat=i;av.x=AR_SEATS[i][0];av.y=AR_SEATS[i][1];av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}});
}
function aStand(){if(aSeat===null)return;av.x=AR_SEATS[aSeat][0];av.y=AR_BENCH.y+8;aSeat=null;lastPres='';}
function arcadeUpdate(dt,t){
  arHopTick(dt);
  if((aSeat!==null||inBooth)&&(av.moving||av.target))aLeave();
  if(av.moving&&!av.target)arLook=null;   // walking with the keys: the view comes along again
  // on a phone a machine's name stands under it and a tap opens it: a prompt only when someone is playing there
  houseNear=null;let bd=1e9;
  for(const o of AOBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<24&&d<bd){bd=d;houseNear=o;}}
  if(houseNear&&houseNear.k!=='exit'&&!arHop&&(cafeDesk()||!houseNear.g||arLive(houseNear.g)))setPrompt(houseNear.label,'E');else setPrompt(null);
}


/* ---------- drawing ---------- */
const liveDot=(x,y,t,live)=>{if(live&&Math.floor(t*3)%2)R(x,y,2,2,'#7cf08a');};   // someone is playing here right now
const arEdge=()=>cafeDesk()?[Math.ceil(40/S),Math.ceil(50/S)]:[Math.ceil((56+SAT)/S),Math.ceil((112+SAB)/S)];   /* what the buttons cover, top and bottom */
/* where the fair sits when the view is at its top: a tall phone has room for more sky above the bench */
function arTopRY(){const [t,b]=arEdge();return t+clamp(H-b-t-Math.min(ARH,384),0,44);}
/* the sign hangs as high as "Sisi's Garden" and "Café Puck" (Sisi, 15 Dec 2026), but never down on the bench */
function arPlayY(){const top=cafeDesk()?-6:Math.round((parseFloat(document.getElementById('title').style.top)||46)/S)-arTopRY();return Math.min(-6,top);}
window.__arPlay=()=>({y:arPlayY(),screen:Math.round((RY+arPlayY())*S),title:Math.round(parseFloat(document.getElementById('title').style.top)||0)});
function arPlate(x,y,w,h,edge,fill){R(x+3,y,w-6,h,edge);R(x+1,y+1,w-2,h-2,edge);R(x,y+3,w,h-6,edge);R(x+3,y+2,w-6,h-4,fill);R(x+2,y+3,w-4,h-6,fill);}
function drawArSign(t){const y=arPlayY(),on=Math.floor(t*2)%2;arPlate(52,y,108,24,'#fffdf7','#e8506c');
  for(let i=0;i<13;i++)[3,20].forEach((d,k)=>R(57+i*8,y+d,2,1,(i+on+k)%2?'#ffd23f':'#fffdf7'));}
function drawArBench(){const {x,y}=AR_BENCH,l=x-20;
  R(l+2,y-9,2,9,'#5a3420');R(l+36,y-9,2,9,'#5a3420');
  R(l-1,y-20,42,12,'#2a2430');R(l,y-19,40,4,'#cf7652');R(l,y-19,40,1,'#e9b9a9');R(l,y-14,40,4,'#cf7652');R(l,y-14,40,1,'#e9b9a9');
  R(l-1,y-9,42,6,'#2a2430');R(l,y-8,40,3,'#dfa868');R(l,y-8,40,1,'#f6ead2');R(l,y-5,40,1,'#8a5a36');}
function drawArExit(){R(139,46,3,14,'#5a3420');R(140,46,1,13,'#8a5a36');arPlate(125,36,31,12,'#5a3420','#8a5a36');   // the way out: a signpost beside you
  ['###.#.#.###.###','#...#.#..#...#.','##...#...#...#.','#...#.#..#...#.','###.#.#.###..#.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')R(133+i,40+j,1,1,'#fffdf7');}));}
function drawArCart(){const {x,y}=AR_CART;   // popcorn
  R(x-10,y-32,1,17,'#5a3420');R(x+9,y-32,1,17,'#5a3420');
  R(x-13,y-39,26,9,'#2a2430');R(x-11,y-40,22,1,'#2a2430');for(let i=0;i<6;i++){const c=i%2?'#fffdf7':'#e8506c';R(x-12+i*4,y-38,4,6,c);R(x-11+i*4,y-32,2,1,c);}R(x-12,y-39,24,1,'#ffd23f');
  R(x-10,y-27,20,13,'#2a2430');R(x-9,y-26,18,11,'#a8e0da');[[0,5,18],[1,4,15],[3,3,11],[5,2,7]].forEach(([a,b,w])=>R(x-9+a,y-21+b-1,w,6-b+1,'#f6ead2'));
  [[2,8],[6,6],[9,8],[13,7],[8,10],[15,9],[4,10],[11,5]].forEach(([a,b])=>R(x-9+a,y-26+b,2,1,b%2?'#ffd23f':'#fffdf7'));R(x-8,y-25,1,5,'#fffdf7');
  R(x-12,y-15,24,11,'#2a2430');R(x-11,y-14,22,9,'#e8506c');R(x-11,y-14,22,2,'#ffd23f');R(x-7,y-10,14,3,'#fffdf7');
  [x-7,x+6].forEach(a=>{R(a-3,y-6,7,6,'#2a2430');R(a-2,y-7,5,8,'#2a2430');R(a-1,y-5,3,4,'#dfa868');R(a,y-4,1,2,'#fffdf7');});}
/* sky, hills, tent, meadow, flowers, lights and bushes: painted once per screen size */
let arSkyCv=null,arSkyKey='';
function arBack(){const key=[W,H,S,ARH].join();if(key===arSkyKey)return arSkyCv;arSkyKey=key;const T=arTopRY()+2,L=-RX-1,Q=W-RX+1,B=Math.max(ARH,H)+60;
  const c=arSkyCv=document.createElement('canvas');c.width=Q-L;c.height=B+T;const keep=X;X=c.getContext('2d');X.translate(-L,T);
  const dith=(y,h,col,n)=>{for(let j=0;j<h;j++)for(let i=L;i<Q;i++)if(n===2?(i+j)%2===0:(i+(j%2)*n/2)%n===0&&(n<8||j%2===0))R(i,y+j,1,1,col);};
  const E=(cx,cy,rx,ry,col)=>{for(let j=-ry;j<=ry;j++){const w=Math.round(rx*Math.sqrt(1-j*j/((ry+.4)*(ry+.4))));R(cx-w,cy+j,w*2,1,col);}};
  [['#6a3aa0',-T],['#8a5cc0',-58],['#a678cc',-46],['#c98bd0',-32],['#f4a7b9',-17],['#f9c7a0',-4],['#f6dc9a',7]].forEach(([col,y],i)=>{R(L,y,Q-L,AR_HZ-y,col);if(i){dith(y-6,2,col,8);dith(y-4,2,col,4);dith(y-2,2,col,2);}}); /*palette:off*/
  /* the big top, in the middle distance */
  const tx=RX<40?138:Math.min(RW+70,Q-120);
  for(let j=0;j<34;j++){const w=j<16?Math.round(2+j*j*.09):25-Math.round((j-16)*.06);for(let i=-w;i<w;i++)R(tx+i,-16+j,1,1,j===16||j===17?'#ffd23f':Math.floor((i/w+1)*3.5)%2?'#e8506c':'#f6ead2');}
  R(tx,-26,1,10,'#8a5a36');R(tx+1,-26,6,3,'#ffd23f');
  for(let x=L;x<Q;x++){const a=Math.round(9+5*Math.sin(x*.035)+3*Math.sin(x*.09+1)),b=Math.round(4+3*Math.sin(x*.06+2));R(x,AR_HZ-a,1,a,'#6f9474');R(x,AR_HZ-b,1,b,'#5f9a50');}
  const GD='#6fae68'; /*palette:off*/   /* tufts and shade on the grass */
  R(L,AR_HZ,Q-L,B-AR_HZ,'#84c07a'); /*palette:off*/
  const q=rng(7),tall=Math.round((Q-L)*(B-AR_HZ)/800);
  for(let i=0;i<tall;i++){const x=Math.round(L+q()*(Q-L)),y=Math.round(AR_HZ+6+q()*(B-AR_HZ-8));R(x,y,1,2,GD);R(x+2,y+1,1,1,GD);}
  E(42,53,38,5,GD);E(189,57,24,4,GD);E(140,60,7,2,GD);
  /* every machine stands right in the grass: a soft shade and a few flowers left and right of its foot */
  AR_M.forEach((m,i)=>{E(m.x+1,m.y,24,4,GD);E(m.x+1,m.y,20,3,'#5f9a50');const fq=rng(i*9+3),FL=[['#fffdf7','#ffd23f'],['#f4a7b9','#ffd23f'],['#ffd23f','#f2a03a'],['#c9a6e8','#fffdf7']];
    [-27,-23,-20,20,24,28].forEach((d,k)=>{const x=m.x+d,y=m.y-3+Math.round(fq()*5)-(Math.abs(d)>25?1:0),[pe,mi]=FL[(k+i)%4];
      R(x,y-5,1,6,'#4f9e43');R(x-1,y-1,1,2,'#4f9e43');R(x+1,y-2,1,2,'#4f9e43');R(x-1,y-7,3,3,pe);R(x,y-8,1,5,pe);R(x-2,y-6,5,1,pe);R(x,y-6,1,1,mi);});});
  for(let i=0;i<tall/3;i++){const x=Math.round(L+4+q()*(Q-L-8)),y=Math.round(74+q()*(B-90)),col=['#fffdf7','#f4a7b9','#ffd23f','#c9a6e8'][i%4];
    if(AR_M.some(m=>Math.abs(x-m.x)<36&&y>m.y-52&&y<m.y+19)||x>-160&&x<RW+160&&(x<-16||x>RW+16)&&RX>60)continue;
    R(x,y+1,1,2,GD);R(x-1,y,3,1,col);R(x,y-1,1,3,col);R(x,y,1,1,col==='#ffd23f'?'#f2a03a':'#ffd23f');}
  if(RX>60)for(const [x,y,r] of [[-46,92,17],[-88,128,15],[-34,212,14],[-120,190,18],[-70,300,17],[-150,300,15],[-112,372,16],[256,112,16],[300,150,18],[252,236,15],[336,226,15],[288,318,17],[250,386,14],[352,350,18],[-190,120,17],[-230,240,16],[400,130,16],[436,270,17]])if(x>L+20&&x<Q-20){E(x,y+1,r,3,GD);farmTree(x,y,r);}   /* a computer has room beside the fair: the round trees of the garden */
  /* one string of lights between the entrance and the games */
  const x0=Math.max(L+2,-30),x1=Math.min(Q-2,RW+30),n=Math.round((x1-x0)/77),sw=(x1-x0)/n,BU=['#ffd23f','#ff5fa8','#fffdf7','#a8e0da'];
  if(x0>L+2)[x0,x1].forEach(x=>{E(x,72,3,1,GD);R(x-1,57,2,15,'#8a5a36');R(x-1,57,1,15,'#cf9670');});
  for(let k=0;k<n;k++)for(let i=0;i<=sw;i++){const u=i/sw,yy=Math.round(58+12*u*(1-u)),x=Math.round(x0+k*sw+i);R(x,yy,1,1,'#5a3420');if(i%9===4){const col=BU[((i/9|0)+k*2)%4];R(x-1,yy+1,3,3,col);R(x,yy+4,1,1,col);R(x-1,yy+1,1,1,'#fffdf7');}}
  /* bushes in flower where the fair ends */
  const xl=Math.max(L,-22),xr=Math.min(Q,RW+22);
  [[xl+14,20,13],[xl+44,24,9],[xr-16,19,14],[xr-48,24,10]].forEach(([x,d,w])=>{const y=ARH+d-10,P=[[0,-6,w*.6],[-w*.5,-4,w*.5],[w*.5,-4,w*.5]];E(x,y,w+2,3,GD);
    for(const [a,b,e] of P)E(x+Math.round(a),y+b,Math.round(e)+1,Math.round(e*.8)+1,'#4a7a32');
    for(const [a,b,e] of P){E(x+Math.round(a),y+b,Math.round(e),Math.round(e*.7),'#5c9a3c');E(x+Math.round(a)-1,y+b-2,Math.max(1,Math.round(e)-3),Math.max(1,Math.round(e*.35)),'#84bc52');}
    [[-w*.6,-5],[2,-9],[w*.6,-4],[-2,-4]].forEach(([a,b],i)=>R(x+Math.round(a),y+b,2,2,['#ff5fa8','#fffdf7','#ffd23f','#ff5fa8'][i]));});
  X=keep;return c;}
/* the ferris wheel turns, slowly: twelve pictures for a quarter turn */
const arWheelCv=[];
function arWheel(t){const f=Math.floor(t*1.2)%12;if(!arWheelCv[f]){const c=arWheelCv[f]=document.createElement('canvas');c.width=64;c.height=58;const keep=X;X=c.getContext('2d');const x0=32,y0=28,r=24,P=(q,d)=>[Math.round(x0+Math.cos(q)*d),Math.round(y0+Math.sin(q)*d)],col='#a86bb8'; /*palette:off*/
    for(let a=0;a<360;a+=1.5){R(...P(a*Math.PI/180,r),1,1,col);R(...P(a*Math.PI/180,r-3),1,1,col);}
    for(let i=0;i<44;i++){R(x0-Math.round(i*.36),y0+i,2,1,col);R(x0+Math.round(i*.36),y0+i,2,1,col);}
    for(let k=0;k<8;k++){const q=k*Math.PI/4+f*Math.PI/24;for(let i=3;i<r;i++)R(...P(q,i),1,1,col);}
    for(let k=0;k<8;k++){const [x,y]=P(k*Math.PI/4+f*Math.PI/24,r),cc=['#e8506c','#ffd23f'][k%2];R(x-3,y,7,2,cc);R(x-2,y+2,5,3,'#fffdf7');}
    X=keep;}   /* two colours, so a quarter turn looks like the start again */
  return arWheelCv[f];}
/* the names are sharp text over the picture, like the café's name; they move with the view and wait behind every window */
const arNames=document.createElement('div');arNames.className='arnames';arNames.hidden=true;document.body.appendChild(arNames);
let arNameKey='';
function arNamesPlace(){arNames.hidden=false;const sy=arPlayY(),key=[RX,RY,S,sy,innerWidth].join();if(key===arNameKey)return;arNameKey=key;
  if(!arNames.children.length){[...AR_M.map(m=>arGame(m.k)?.n||''),"Sisi's Arcade"].forEach((n,i)=>{const e=document.createElement('span');e.textContent=n;if(i===AR_M.length)e.className='arsign';arNames.appendChild(e);});
    document.fonts?.ready.then(()=>{arNameKey='';});}
  [...arNames.children].forEach((e,i)=>{const m=AR_M[i],fs=Math.max(m?11:16,Math.round(S*(m?8:13)));e.style.fontSize=fs+'px';e.style.lineHeight=fs+2+'px';
    const w=e.offsetWidth;e.style.left=Math.round((RX+(m?m.x:RW/2))*S-w/2)+'px';e.style.top=Math.round((RY+(m?m.y+3:sy+12))*S-(m?0:(fs+2)/2))+'px';});}
setInterval(()=>{if(!(scene==='house'&&hroom===2)&&!arNames.hidden)arNames.hidden=true;},250);
function renderArcade(t){
  const inA=livePeers().filter(p=>p.scene==='house'&&p.hr===2),seatOf=p=>p.as?AR_SEATS[p.as-1]:null;
  setTimeout(()=>placeTags(inA.filter(p=>!p.bo).map(p=>p.as?Object.assign({},p,{x:seatOf(p)[0],y:seatOf(p)[1]}):p),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  roomOrigin();const bk=arBack();g.save();g.translate(RX,RY);arNamesPlace();
  g.drawImage(bk,-RX-1,-arTopRY()-2);const wx=RX<40?24:-90;g.drawImage(arWheel(t),wx-32,-46);
  AR_M.forEach((m,i)=>{const by=[av,...inA].some(p=>Math.abs(p.x-m.x)<34&&p.y>m.y&&p.y<m.y+38);arNames.children[i].style.opacity=by?0:1;});   // no name across somebody's face: who stands there has the prompt
  drawArSign(t);
  const blink=(t%4)<.12,list=[
    ...AR_M.map(m=>({y:m.y,d:()=>{m.draw();liveDot(m.x+14,m.y-47,t,arLive(m.k));}})),
    {y:AR_BENCH.y-2,d:drawArBench},{y:59,d:drawArExit},{y:AR_CART.y,d:drawArCart},
    {y:BOOTH.y,d:()=>drawBooth(t,inA.filter(p=>p.bo).length+(inBooth?1:0))},
  ];
  const sitter=(i,look,bl)=>({y:AR_SEATS[i][1],d:()=>drawAvatar(g,AR_SEATS[i][0],AR_SEATS[i][1],look,{sit:true,ride:true,shadow:false,t,blink:bl})});
  if(inBooth){}   // in the photo booth: behind the curtain, only the shoes show
  else if(aSeat!==null)list.push(sitter(aSeat,me().look,blink));
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0)-arUp(),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
  inA.forEach(p=>{const bl=((t+p.x)%4)<.12;if(p.bo)return;
    if(p.as&&p.as-1!==aSeat)list.push(sitter(p.as-1,p.look,bl));
    else if(!p.as)list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(houseHover&&houseHover.hl&&AOBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
  g.restore();
}
window.__arcRoom=()=>scene==='house'&&hroom===2?{x:Math.round(av.x),y:Math.round(av.y),cabs:AR_M.map(m=>m.k),seat:aSeat}:null;   // automated checks
window.__arcAt=(x,y)=>{av.x=x;av.y=y;av.target=null;arHop=null;arLook=null;};   // tests: stand somewhere at the fair (the view follows you where the hall is taller than the screen)
window.__arcView=()=>({top:Math.round(RY*S),bottom:Math.round((RY+ARH)*S),h:innerHeight});
window.__arcSpot=k=>{const m=AR_M.find(q=>q.k===k);const p=m?m.spot:{bench:[AR_BENCH.x,AR_BENCH.y-8],booth:[BOOTH.x,BOOTH.y-30],floor:[71,AR_ROW0+24]}[k]||null;return p&&[(RX+p[0])*S,(RY+p[1])*S];};
