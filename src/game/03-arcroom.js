/* ================= the arcade hall: every game at a glance, reached from the map =================
   Sisi, 24 Dec 2026, after her own picture: the machines stand in a grid of three, each a little sculpture of its game, with its name small and
   quiet underneath; the sign "Sisi's Arcade" on top, sofa, plant and photo booth below. More games: add the key to AR_ORD and a picture to
   AR_ART (03-arcart.js); a full grid grows a row and the hall gets taller, the view follows you.
   One hall for everyone (live key 'arc'), so friends meet here. Walk up to a machine and press E, or tap it, to play.
   It lives inside the cottage machinery as a third room (hroom 2): same scale, prompt, chat and walking as the cottage. */
const AR_ORD=['bee','crush','rain','quiz','draw','hang','claw','c4','two','hive','coop','egg'];
const AR_COLS=[36,106,176],AR_ROW0=75,AR_PITCH=74;   // the columns' middles, the first row's floor line, from row to row
const AR_M=AR_ORD.map((k,i)=>{const x=AR_COLS[i%3],y=AR_ROW0+Math.floor(i/3)*AR_PITCH;
  return {k,x,y,spot:[x,y-20],stand:[x,y+12],box:[x-22,y-50,x+22,y+11],draw:()=>arArt(k,x,y)};});
const ARH=AR_M[AR_M.length-1].y+96;   // the hall's height: the rows, then the lounge
const AR_SOFA={x:38,y:ARH-20},AR_SEATS=[[25,ARH-20],[38,ARH-20],[51,ARH-20]],AR_POT=[74,ARH-19],BOOTH={x:189,y:ARH-14};   // the booth: 10-booth.js
const ACOL=[...AR_M.map(m=>[m.x-19,m.y-12,m.x+19,m.y+3]),[14,ARH-34,62,ARH-18],[66,ARH-26,82,ARH-17],[168,ARH-64,210,ARH-16]];
function arcadeBlocked(x,y){
  if(y>ARH-3&&!(Math.abs(x-RW/2)<12))return true;
  if(x<8||x>RW-8||y<34)return true;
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
  {k:'sofa',hl:()=>arArt('sofa',AR_SOFA.x,AR_SOFA.y),x:AR_SOFA.x,y:AR_SOFA.y+9,get label(){return aSeat!==null?'Get up':'Sit down';},act:()=>{if(aSeat!==null)aStand();else aSit();},box:[14,ARH-44,62,ARH-16]},
  {k:'booth',hl:t=>drawBooth(t,boothPeers().length+(inBooth?1:0)),sub:'Take a photo strip',x:BOOTH.x,y:BOOTH.y+10,get label(){return inBooth?'Open the booth':boothFull()?'The booth is full':'Photo booth';},act:()=>{if(inBooth)openBooth();else enterBooth();},box:[168,BOOTH.y-54,210,BOOTH.y+2]},
  {x:RW/2,y:ARH-10,label:'Exit',act:()=>{av.target={x:RW/2,y:ARH+4};},box:[RW/2-16,ARH-14,RW/2+16,ARH+6]},
];
// walk there; when something stands in the way, go round it with one stop in between
function roomGo(blocked,stops,tx,ty,cb){
  const clear=(ax,ay,bx,by)=>{for(let i=1;i<=24;i++){const k=i/24;if(blocked(ax+(bx-ax)*k,ay+(by-ay)*k))return false;}return true;};
  if(!clear(av.x,av.y,tx,ty))for(const [wx,wy] of [[av.x,stops[0][1]],...stops])
    if(!blocked(wx,wy)&&clear(av.x,av.y,wx,wy)&&clear(wx,wy,tx,ty)){av.target={x:wx,y:wy,onArrive:()=>{av.target={x:tx,y:ty,onArrive:cb};}};return;}
  av.target={x:tx,y:ty,onArrive:cb};
}
const AR_STOPS=[[71,ARH-80],[141,ARH-80],[71,AR_ROW0+30],[141,AR_ROW0+30],[106,ARH-40]];
// in the hall: a real path (search on a 4 px grid, then straightened), keeping a pixel or two from every edge,
// because the lower half has more things standing close together than one stop in between can get round
function aGo(tx,ty,cb){
  const C=4,x0=8,y0=36,nx=Math.ceil((RW-16)/C)+1,ny=Math.ceil((ARH-2-y0)/C)+1,blk=arcadeBlocked;
  const ci=(x,y)=>[clamp(Math.round((x-x0)/C),0,nx-1),clamp(Math.round((y-y0)/C),0,ny-1)],P=(i,j)=>[x0+i*C,y0+j*C];
  const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
  const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n;if(!ok(ax+(bx-ax)*u,ay+(by-ay)*u))return false;}return true;};
  const done=()=>{av.target={x:tx,y:ty,onArrive:cb};};
  if(clear(av.x,av.y,tx,ty)){done();return;}
  const [si,sj]=ci(av.x,av.y),[ti,tj]=ci(tx,ty),prev=new Int32Array(nx*ny).fill(-1),Q=[si+sj*nx];prev[si+sj*nx]=si+sj*nx;let found=false;
  for(let h=0;h<Q.length&&!found;h++){const c=Q[h],i=c%nx,j=(c-i)/nx;
    for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;const k=a+b*nx;if(prev[k]>=0)continue;
      if(!(a===ti&&b===tj)&&!ok(...P(a,b)))continue;prev[k]=c;if(a===ti&&b===tj){found=true;break;}Q.push(k);}}
  if(!found){roomGo(arcadeBlocked,AR_STOPS,tx,ty,cb);return;}
  const path=[];for(let k=ti+tj*nx;k!==si+sj*nx;k=prev[k])path.unshift(P(k%nx,(k-k%nx)/nx));path[path.length-1]=[tx,ty];
  const pts=[];let fx=av.x,fy=av.y,i=0;
  while(i<path.length){let far=i;for(let k=path.length-1;k>i;k--)if(clear(fx,fy,path[k][0],path[k][1])){far=k;break;}pts.push(path[far]);[fx,fy]=path[far];i=far+1;}
  const step=k=>{const [x,y]=pts[k];av.target=k===pts.length-1?{x,y,onArrive:cb}:{x,y,onArrive:()=>step(k+1)};};
  step(0);
}
function enterArcade(){hroom=2;kSeat=null;napping=false;deskSit=false;aSeat=null;av.x=RW/2;av.y=ARH-4;av.back=true;av.target={x:RW/2,y:ARH-30};lastPres='';camR=-1;setPrompt(null);try{Sfx.door(.4);}catch(e){}}
function arcadePointer(lx,ly){
  for(const o of AOBJ){const b=o.box;if(lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
    if(o.k==='sofa'&&aSeat!==null){o.act();return;}   // the sofa again: get up
    aLeave();aGo(o.x,o.y,o.act);return;}}
  aLeave();aGo(clamp(lx,9,RW-9),clamp(ly,AR_ROW0+6,ARH-4));
}
/* ---------- the sofa ---------- */
let aSeat=null;
function aLeave(){if(aSeat!==null)aStand();if(inBooth)leaveBooth();}
function aSeatsTaken(){const s=new Set();livePeers().forEach(p=>{if(p.scene==='house'&&p.hr===2&&p.as)s.add(p.as-1);});return s;}
function aSit(){
  const tk=aSeatsTaken(),free=[0,1,2].filter(i=>!tk.has(i)).sort((a,b)=>Math.abs(AR_SEATS[a][0]-av.x)-Math.abs(AR_SEATS[b][0]-av.x));
  if(!free.length){try{Sfx.err();}catch(e){}return;}const i=free[0];
  aGo(AR_SEATS[i][0],AR_SOFA.y+9,()=>{if(aSeatsTaken().has(i))return;aSeat=i;av.x=AR_SEATS[i][0];av.y=AR_SEATS[i][1];av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}});
}
function aStand(){if(aSeat===null)return;av.x=AR_SEATS[aSeat][0];av.y=AR_SOFA.y+9;aSeat=null;lastPres='';}
function arcadeUpdate(dt,t){
  if((aSeat!==null||inBooth)&&(av.moving||av.target))aLeave();
  if(av.y>ARH+1){aLeave();exitHouse();return;}
  // on a phone a machine's name stands under it and a tap opens it: a prompt only when someone is playing there
  houseNear=null;let bd=1e9;
  for(const o of AOBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<24&&d<bd){bd=d;houseNear=o;}}
  if(houseNear&&houseNear!==AOBJ[AOBJ.length-1]&&(cafeDesk()||!houseNear.g||arLive(houseNear.g)))setPrompt(houseNear.label,'E');else setPrompt(null);
}


/* ---------- drawing ---------- */
const liveDot=(x,y,t,live)=>{if(live&&Math.floor(t*3)%2)R(x,y,2,2,'#7cf08a');};   // someone is playing here right now
const AR_BG='#221a42',AR_SHADE='#17132e';
function arTopRY(){const dk=cafeDesk(),t2=dk?Math.ceil(40/S):Math.ceil((56+SAT)/S),b2=dk?Math.ceil(50/S):Math.ceil((112+SAB)/S);return ARH<=H-t2-b2?RY:t2;}   /* where the hall sits when the view is at its top */
/* the sign hangs as high as "Sisi's Garden" and "Café Puck" (Sisi, 15 Dec 2026), but never down on the machines */
function arPlayY(){const top=cafeDesk()?-6:Math.round((parseFloat(document.getElementById('title').style.top)||46)/S)-arTopRY();return Math.min(-6,top);}
window.__arPlay=()=>({y:arPlayY(),screen:Math.round((RY+arPlayY())*S),title:Math.round(parseFloat(document.getElementById('title').style.top)||0)});
function drawArSign(t){const x=52,y=arPlayY(),w=108,h=24,on=Math.floor(t*2)%2,L=Math.max(-7,5-RX),Q=Math.min(RW+7,W-RX-5);
  [['#ff5fa8',7],['#ffd23f',11],['#a8e0da',15]].forEach(([c,d])=>{R(L,y+d,49-L,2,c);R(163,y+d,Q-163,2,c);});
  R(x+3,y,w-6,h,'#ff5fa8');R(x+1,y+1,w-2,h-2,'#ff5fa8');R(x,y+3,w,h-6,'#ff5fa8');R(x+3,y+2,w-6,h-4,AR_SHADE);R(x+2,y+3,w-4,h-6,AR_SHADE);
  for(let i=0;i<13;i++){R(x+5+i*8,y+3,2,1,(i+on)%2?'#ffd23f':'#dfa868');R(x+5+i*8,y+h-4,2,1,(i+on)%2?'#dfa868':'#ffd23f');}}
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
  g.fillStyle=AR_BG;g.fillRect(0,0,W,H);
  roomOrigin();g.save();g.translate(RX,RY);arNamesPlace();
  AR_M.forEach((m,i)=>{const by=[av,...inA].some(p=>Math.abs(p.x-m.x)<34&&p.y>m.y&&p.y<m.y+38);arNames.children[i].style.opacity=by?0:1;});   // no name across somebody's face: who stands there has the prompt
  drawArSign(t);
  R(RW/2-15,ARH-11,30,9,'#1f5a2e');R(RW/2-14,ARH-10,28,7,'#4f9e43');   // the way out: a green mat that says EXIT
  ['###.#.#.###.###','#...#.#..#...#.','##...#...#...#.','#...#.#..#...#.','###.#.#.###..#.'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')R(RW/2-7+i,ARH-9+j,1,1,'#fffdf7');}));
  AR_M.forEach(m=>R(m.x-17,m.y-1,34,3,AR_SHADE));R(16,ARH-21,46,3,AR_SHADE);R(AR_POT[0]-7,AR_POT[1]-1,14,2,AR_SHADE);
  const blink=(t%4)<.12,list=[
    ...AR_M.map(m=>({y:m.y,d:()=>{m.draw();liveDot(m.x+14,m.y-47,t,arLive(m.k));}})),
    {y:AR_SOFA.y-1,d:()=>arArt('sofa',AR_SOFA.x,AR_SOFA.y)},{y:AR_POT[1],d:()=>arArt('pot',...AR_POT)},
    {y:BOOTH.y,d:()=>drawBooth(t,inA.filter(p=>p.bo).length+(inBooth?1:0))},
  ];
  const sitter=(i,look,bl)=>({y:AR_SEATS[i][1],d:()=>drawAvatar(g,AR_SEATS[i][0],AR_SEATS[i][1],look,{sit:true,ride:true,shadow:false,t,blink:bl})});
  if(inBooth){}   // in the photo booth: behind the curtain, only the shoes show
  else if(aSeat!==null)list.push(sitter(aSeat,me().look,blink));
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});}
  inA.forEach(p=>{const bl=((t+p.x)%4)<.12;if(p.bo)return;
    if(p.as&&p.as-1!==aSeat)list.push(sitter(p.as-1,p.look,bl));
    else if(!p.as)list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:bl,t})});});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(houseHover&&houseHover.hl&&AOBJ.includes(houseHover))hovGlow(houseHover.hl,t,houseHover.box);
  g.restore();
}
window.__arcRoom=()=>scene==='house'&&hroom===2?{x:Math.round(av.x),y:Math.round(av.y),cabs:AR_M.map(m=>m.k),seat:aSeat}:null;   // automated checks
window.__arcAt=(x,y)=>{av.x=x;av.y=y;av.target=null;};   // tests: stand somewhere in the hall (the view follows you where the hall is taller than the screen)
window.__arcView=()=>({top:Math.round(RY*S),bottom:Math.round((RY+ARH)*S),h:innerHeight});
window.__arcSpot=k=>{const m=AR_M.find(q=>q.k===k);const p=m?m.spot:{sofa:[AR_SOFA.x,ARH-28],booth:[BOOTH.x,BOOTH.y-30],floor:[71,ARH-70]}[k]||null;return p&&[(RX+p[0])*S,(RY+p[1])*S];};
