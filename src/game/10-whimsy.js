/* ================= hammock, ice cream cart, telescope and the treehouse tree (Sisi, 3 Dec 2026) =================
   Hammock: lie down, it sways, after a while you fall asleep (Zzz). Ice cream cart: tap it, you get a cone with two
   scoops, tap yourself (or space) to take a bite. Telescope: at night it shows the real sky over Munich right now
   (stars, constellations, the Moon in its real phase). Treehouse: a big tree at the top of the garden; climb the ladder
   into a little room of its own (03-treehouse.js). Friends see you in the hammock, with your ice cream and up in the tree. */
const HAM={x0:52,x1:96,y:306}, ICE={x:122,y:318}, SCOPE={x:116,y:160}, TREE={x:150,y:150};
let HAM_MID=(HAM.x0+HAM.x1)/2;   /* let: the hammock can be dragged (bigApply, 10-coins.js) */
let hamOn=false,pendHam=false,hamT=0,hamZ=[],hamCv=null;
let ice=null,pendIce=false,iceN=0;
let climb=null;   // climbing the treehouse ladder: {t, up}
// walk there round whatever is in the way (campfire logs, plants, the fountain, the pool): a search over a 4-pixel grid
// of the garden, then only the corners of the way are kept
function gGo(tx,ty,cb){
  if(leapWay(tx,ty,cb))return;   /* over hedge or pond with a leap (10-leap.js) */
  if(!(drive&&(drive.tr||drive.plan)&&scene==='garden'))return gGo1(tx,ty,cb);
  rigPlan=rigPlanMake();try{   /* tractor or car: to the nearest place where all of it fits */
    if(blocked(tx,ty)){let hit=null;for(let r=4;r<=72&&!hit;r+=4)for(let a=0;a<16&&!hit;a++){const x=Math.round(tx+Math.cos(a*Math.PI/8)*r),y=Math.round(ty+Math.sin(a*Math.PI/8)*r);if(!blocked(x,y))hit=[x,y];}if(!hit)return;[tx,ty]=hit;}
    gGo1(tx,ty,cb);}finally{rigPlan=null;}}
function gGo1(tx,ty,cb){
  if(jumpWay(tx,ty,cb))return;
  const C=4,x0=-OX+6,y0=146,nx=Math.ceil((CW+2*OX-12)/C)+1,ny=Math.ceil((WORLD_H-6-y0)/C)+1;
  const ci=(x,y)=>[clamp(Math.round((x-x0)/C),0,nx-1),clamp(Math.round((y-y0)/C),0,ny-1)],P=(i,j)=>[x0+i*C,y0+j*C];
  // a pixel of room on every side: a path that hugs an edge (the veg patch's fence) left the avatar a hair inside it, stuck
  const rig=!!rigPlan,ok=(x,y)=>rig?!blocked(x,y)&&!isWater(x,y):!blocked(x,y)&&!blocked(x-1,y)&&!blocked(x+1,y)&&!blocked(x,y-1)&&!blocked(x,y+1)&&!isWater(x-2,y)&&!isWater(x+2,y)&&!isWater(x,y-2)&&!isWater(x,y+2);   /* two from the pool: cutting its corner by a hair made you jump in and forget where you were going */
  const clear=(ax,ay,bx,by)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n;if(!ok(ax+(bx-ax)*u,ay+(by-ay)*u))return false;}return true;};
  const done=()=>{av.target={x:tx,y:ty,onArrive:cb};};
  if(clear(av.x,av.y,tx,ty)){done();return;}
  /* A*, searched from the goal back to you (Sisi, 24 Dec 2026: "das Spiel hackt"): it heads for you instead of looking at the
     whole garden, and a goal with no way out is noticed after a few steps. Steps cost 5 straight, 7 aslant; open[f] holds the
     cells whose way is f long at best. */
  const [si,sj]=ci(av.x,av.y),[ti,tj]=ci(tx,ty),S0=si+sj*nx,T0=ti+tj*nx,prev=new Int32Array(nx*ny),cost=new Int32Array(nx*ny),shut=new Uint8Array(nx*ny);
  const left=(i,j)=>{const a=Math.abs(i-si),b=Math.abs(j-sj);return a>b?5*a+2*b:5*b+2*a;};
  const tight=rig&&blocked(av.x,av.y)?rigHits(av.x,av.y):-1;   /* tractor or car standing close to something: the first steps may squeeze out */
  const nearMe=(a,b,x,y)=>{if(tight<0||Math.hypot(a-si,b-sj)>=8||isWater(x,y))return false;const n=rigHits(x,y);return !n||tight>0&&n<=tight;};
  const search=free=>{prev.fill(-1);shut.fill(0);prev[T0]=T0;cost[T0]=0;const open=[];let f=left(ti,tj);open[f]=[T0];
    for(;f<open.length;f++){const B=open[f];while(B&&B.length){const c=B.pop();if(shut[c])continue;shut[c]=1;if(c===S0)return true;const i=c%nx,j=(c-i)/nx;
      for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;
        const k=a+b*nx,n=cost[c]+(di&&dj?7:5);if(shut[k]||prev[k]>=0&&cost[k]<=n)continue;
        if(prev[k]<0&&k!==S0){const [x,y]=P(a,b);if(!free(x,y)&&!nearMe(a,b,x,y)){shut[k]=1;continue;}}
        prev[k]=c;cost[k]=n;const F=n+left(a,b);(open[F]||(open[F]=[])).push(k);}}}
    return false;};
  if(!(S0!==T0&&(search(ok)||rig&&search((x,y)=>rigFits(x,y,22,4,1)&&!isWater(x,y))))){done();return;}   /* no roomy way for tractor or car: a tight one */
  const path=[];for(let k=S0,d=0;k!==T0;k=prev[k]){const n=prev[k];if(n-k!==d&&k!==S0)path.push(P(k%nx,(k-k%nx)/nx));d=n-k;}path.push([tx,ty]);   /* only where it turns */
  const pts=[];let fx=av.x,fy=av.y,i=0;
  while(i<path.length){let far=i;for(let k=path.length-1;k>i;k--)if(clear(fx,fy,path[k][0],path[k][1])){far=k;break;}pts.push(path[far]);[fx,fy]=path[far];i=far+1;}
  const step=k=>{const [x,y]=pts[k];av.target=k===pts.length-1?{x,y,onArrive:cb}:{x,y,onArrive:()=>step(k+1)};};
  step(0);
}

/* ---------- the hammock ---------- */
function onHam(lx,ly){return hereOwns('ham')&&lx>HAM.x0-3&&lx<HAM.x1+3&&ly>HAM.y-22&&ly<HAM.y+3;}
const hamTaken=()=>livePeers().some(p=>p.scene==='garden'&&p.hm);
function goHam(){
  if(hamOn){hamOff();return;}
  if(toyBusy())return;if(riding)dismount();if(gun)gunPut();if(fireSeat!==null)fireOff();
  if(hamTaken()){try{Sfx.err();}catch(e){}return;}
  pendHam=true;av.run=false;gGo(HAM_MID,HAM.y+5);
}
function hamIn(){pendHam=false;hamOn=true;hamT=0;hamZ=[];ice=null;av.target=null;av.moving=false;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}}
function hamOff(walkTo){if(!hamOn)return;hamOn=false;hamZ=[];av.x=HAM_MID;av.y=HAM.y+5;lastPres='';
  if(walkTo)av.target={x:clamp(walkTo.x,-OX+6,CW+OX-6),y:clamp(walkTo.y,145,WORLD_H-6)};}
function hamSim(dt){
  if(pendHam&&!hamOn){
    if(!hereOwns('ham')||scene!=='garden')pendHam=false;
    else if(Math.hypot(av.x-HAM_MID,av.y-(HAM.y+5))<7){if(hamTaken())pendHam=false;else hamIn();}
    else if(!av.target)pendHam=false;}
  if(!hamOn)return false;
  if(scene!=='garden'||!hereOwns('ham')){hamOn=false;return false;}
  hamT+=dt;
  if(hamT>7&&Math.random()<dt*1.2)hamZ.push({x:HAM_MID-14+Math.random()*3,y:HAM.y-22,a:0});
  hamZ.forEach(z=>{z.a+=dt;z.y-=8*dt;z.x+=Math.sin(z.a*4)*.25;});hamZ=hamZ.filter(z=>z.a<1.7);
  av.x=HAM_MID;av.y=HAM.y+5;av.moving=false;av.target=null;av.kh=0;
  return true;
}
const hamY=(x,t)=>{const h=(HAM.x1-HAM.x0)/2-6,k=(x-HAM_MID)/h;return HAM.y-13+Math.round(5*(1-k*k)+Math.sin(t*1.3)*.6);};   // the fabric's lower edge
function drawHamPosts(){
  for(const x of [HAM.x0,HAM.x1]){R(x-1,HAM.y-21,2,21,'#8a5a36');R(x-1,HAM.y-21,1,21,'#a8743e');R(x-3,HAM.y-1,6,1,'#6a4226');R(x-2,HAM.y-22,4,1,'#6a4226');}
  X.globalAlpha=.22;ell(HAM_MID,HAM.y,24,1,'#1e3a1e');X.globalAlpha=1;
}
function drawHamFabric(t,front){
  const a=HAM.x0+6,b=HAM.x1-6,C=['#f6efe2','#e8506c','#f6efe2','#4fb3a8'];
  if(!front){for(const [px,ex] of [[HAM.x0,a],[HAM.x1,b]]){const n=Math.abs(ex-px);for(let i=0;i<=n;i++)R(Math.round(px+(ex-px)*i/n),Math.round(HAM.y-20+(hamY(ex,t)-3-(HAM.y-20))*i/n),1,1,'#d8c8a8');}}
  for(let x=a;x<=b;x++){const yb=hamY(x,t);
    if(front){R(x,yb-1,1,1,C[3]);R(x,yb,1,1,'#3a8a80');}
    else for(let k=0;k<4;k++)R(x,yb-3+k,1,1,k===3?'#3a8a80':C[k]);}
}
// someone lying in the hammock or on a mattress: the standing figure turned on its side, head to the left
function drawLying(ctx,x,y,look,blink,t){
  const c=hamCv||(hamCv=document.createElement('canvas'));c.width=16;c.height=32;const cx=c.getContext('2d');cx.clearRect(0,0,16,32);
  drawAvatar(cx,8,28,look,{frame:0,back:false,blink,t,shadow:false});
  ctx.save();ctx.translate(Math.round(x),Math.round(y));ctx.rotate(-Math.PI/2);ctx.drawImage(c,-16,-16);ctx.restore();
}

/* ---------- the ice cream cart ---------- */
const ICE_F=[['#f4a0b8','#d8708e'],['#a8e8c8','#6cc4a0'],['#8a5a3a','#5e3a24'],['#fff2c8','#e2c88a'],['#b8c0f4','#8090dc']];
function onIceCart(lx,ly){return hereOwns('ice')&&Math.abs(lx-ICE.x)<15&&ly>ICE.y-36&&ly<ICE.y+3;}
function goIce(){if(toyBusy()||hamOn)return;if(riding)dismount();if(fireSeat!==null)fireOff();
  pendIce=true;av.run=false;gGo(ICE.x+(av.x<ICE.x?-17:17),ICE.y+3);}
function iceGet(){pendIce=false;av.target=null;if(gun)gunPut();iceN++;const f=(iceN*3+Math.floor(Date.now()/864e5))%5;ice={f,g:(f+2)%5,s:2};lastPres='';
  try{Sfx.tick();}catch(e){}spawn({kind:'heart',x:av.x,y:av.y-30,vy:-12,life:1});}
function iceBite(){if(!ice)return;lastPres='';
  if(ice.s>0){ice.s--;try{Sfx.plop();}catch(e){}spawn({kind:'heart',x:av.x+(av.dir||1)*6,y:av.y-28,vx:(Math.random()-.5)*10,vy:-12,life:1});}
  else{ice=null;try{Sfx.hop(.25);}catch(e){}for(let i=0;i<3;i++)spawn({kind:'puff',x:av.x+(av.dir||1)*7,y:av.y-14,vy:-4,life:.3});}}
function iceSim(){
  if(pendIce){if(!hereOwns('ice')||scene!=='garden')pendIce=false;else if(Math.abs(av.x-ICE.x)<20&&Math.abs(av.y-(ICE.y+3))<6)iceGet();else if(!av.target)pendIce=false;}
  if(ice&&(av.swim||drive||tramp||fish||gun||scene!=='garden'&&scene!=='house')){ice=null;lastPres='';}
}
// a cone with up to two scoops, held at hand height (hx,hy = the hand)
function drawCone(hx,hy,f,g2,s){
  const W='#e0a860',WD='#b8803a';
  R(hx-1,hy-3,3,1,W);R(hx-1,hy-2,3,1,WD);R(hx-1,hy-1,3,1,W);R(hx,hy,1,2,W);R(hx,hy+1,1,1,WD);
  if(s>=1){const [c,d]=ICE_F[f];R(hx-2,hy-6,5,3,c);R(hx-1,hy-7,3,1,c);R(hx-2,hy-4,5,1,d);R(hx-1,hy-6,1,1,'#ffffff');}
  if(s>=2){const [c,d]=ICE_F[g2];R(hx-1,hy-9,4,2,c);R(hx,hy-10,2,1,c);R(hx-1,hy-8,4,1,d);R(hx,hy-9,1,1,'#ffffff');R(hx+1,hy-11,1,1,'#e8443a');}
}
function drawIceCart(x,y,t,night){
  X.globalAlpha=.22;ell(x,y,15,2,'#1e3a1e');X.globalAlpha=1;
  // umbrella pole and the striped umbrella with a scalloped edge
  R(x,y-36,1,20,'#9aa4ae');
  for(let i=-15;i<=15;i++){const h=Math.round(7*Math.sqrt(Math.max(0,1-(i*i)/240)));const c=Math.floor((i+16)/4)%2?'#f6efe2':'#f08aa8';R(x+i,y-36-h+2,1,h,c);R(x+i,y-35+((i+16)%4<2?1:0),1,1,c);}
  R(x-1,y-44,3,1,'#f2c94c');
  // the cart: mint box with a pink band, a lid with three tubs, a handle, two wheels
  R(x-12,y-17,24,12,'#bfeedd');R(x-12,y-17,24,1,'#e2f8ef');R(x-12,y-12,24,3,'#f4a0b8');R(x-12,y-10,24,1,'#d8708e');R(x-12,y-6,24,1,'#8fcab4');R(x+11,y-17,1,12,'#8fcab4');
  R(x-13,y-19,26,2,'#f6efe2');R(x-13,y-17,26,1,'#d8cfc0');
  [[-9,'#f4a0b8'],[-3,'#a8e8c8'],[3,'#8a5a3a']].forEach(([dx,c])=>{R(x+dx,y-21,5,2,c);R(x+dx,y-21,5,1,shade(c,.2));});
  R(x+12,y-15,4,1,'#9aa4ae');R(x+15,y-16,1,3,'#5a606a');
  // a painted cone on the front
  R(x-3,y-16,4,3,'#f4a0b8');R(x-2,y-13,2,3,'#e0a860');R(x-1,y-11,1,1,'#b8803a');
  for(const wx of [x-7,x+7]){disc(wx,y-3,3,'#3a3440');disc(wx,y-3,1,'#c9ced6');}
}

// small pictures for the shop (32 x 26)
function drawIceIcon(){
  for(let i=-12;i<=12;i++){const h=Math.round(6*Math.sqrt(Math.max(0,1-(i*i)/160)));const c=Math.floor((i+13)/4)%2?'#f6efe2':'#f08aa8';R(16+i,9-h,1,h,c);R(16+i,9,1,(i+13)%4<2?1:0,c);}
  R(16,9,1,4,'#9aa4ae');R(5,13,22,2,'#f6efe2');R(6,15,20,7,'#bfeedd');R(6,17,20,2,'#f4a0b8');R(6,21,20,1,'#8fcab4');
  [[8,'#f4a0b8'],[13,'#a8e8c8'],[18,'#8a5a36']].forEach(([x,c])=>R(x,11,4,2,c));
  for(const wx of [10,22]){disc(wx,23,2,'#3a3440');R(wx,23,1,1,'#c9ced6');}
}

/* ---------- the telescope ---------- */
function onScope(lx,ly){return hereOwns('scope')&&Math.abs(lx-SCOPE.x)<9&&ly>SCOPE.y-24&&ly<SCOPE.y+3;}
function goScope(){if(toyBusy()||hamOn)return;if(riding)dismount();if(fireSeat!==null)fireOff();
  av.run=false;gGo(SCOPE.x-10,SCOPE.y+4,()=>{av.dir=1;if(skyState().night>.5)openSky();else sayFish('Too bright for stars. Come back tonight.',2600);});}
function drawScope(x,y,t,night){
  X.globalAlpha=.22;ell(x,y,6,1,'#1e3a1e');X.globalAlpha=1;
  const L='#5a5060';for(let i=0;i<12;i++){R(x-Math.round(i*5/12),y-12+i,1,1,L);R(x+Math.round(i*5/12),y-12+i,1,1,L);}R(x,y-12,1,13,'#6a6070');
  R(x-2,y-14,4,3,'#3a3440');
  for(let i=0;i<13;i++){const px=x-6+i,py=y-12-Math.round(i*.62);R(px,py-1,1,3,'#c9a04a');R(px,py-1,1,1,'#f2d27a');R(px,py+1,1,1,'#9a7430');}   // the brass tube
  R(x+6,y-21,2,4,'#3a3440');R(x-7,y-12,2,2,'#3a3440');
  if(night&&Math.floor(t*1.3)%3===0){R(x+9,y-25,1,3,'#fff6c8');R(x+8,y-24,3,1,'#fff6c8');}
}

/* ---------- the treehouse tree ---------- */
function onTree(lx,ly){return hereOwns('tree')&&Math.abs(lx-TREE.x)<28&&ly>TREE.y-84&&ly<TREE.y+3;}
function goTree(){if(toyBusy()||hamOn)return;if(riding)dismount();if(fireSeat!==null)fireOff();if(gun)gunPut();
  av.run=false;gGo(TREE.x,TREE.y+4,()=>{climb={t:0,up:true};av.back=true;ice=null;lastPres='';try{Sfx.hop(.3);}catch(e){}});}
function climbSim(dt){
  if(!climb)return false;
  if(scene!=='garden'){climb=null;return false;}
  climb.t+=dt;av.moving=false;av.target=null;av.x=TREE.x;
  const k=Math.min(1,climb.t/.9);av.y=TREE.y+4-(climb.up?k:1-k)*42;
  if(climb.t>=.9){const up=climb.up;climb=null;if(up)enterTree();else{av.y=TREE.y+4;av.back=false;}}
  return true;
}
function drawTreehouse(t,night){
  const x=TREE.x,y=TREE.y,LD='#2f7a3a',LM='#3f9a44',LL='#5fbf4f',LH='#7cd05e';
  // the crown behind the house
  [[-34,-62,15],[33,-64,16],[0,-82,19],[-18,-94,13],[18,-96,13],[-40,-80,10],[42,-84,10]].forEach(([dx,dy,r])=>disc(x+dx,y+dy,r,LD));
  [[-30,-66,12],[30,-68,13],[-2,-86,16],[-16,-96,10],[16,-98,10]].forEach(([dx,dy,r])=>disc(x+dx,y+dy,r,LM));
  [[-34,-70,4],[26,-74,5],[-6,-94,6],[12,-104,3],[-22,-100,3]].forEach(([dx,dy,r])=>disc(x+dx,y+dy,r,LL));
  [[-36,-72],[24,-76],[-8,-97],[10,-104],[38,-88]].forEach(([dx,dy])=>R(x+dx,y+dy,2,1,LH));
  // trunk with roots
  R(x-6,y-58,12,58,'#7a5434');R(x-6,y-58,3,58,'#9a6a44');R(x+4,y-58,2,58,'#5e3f26');
  for(let k=0;k<6;k++)R(x-3+(k*5)%8,y-50+k*8,1,3,'#5e3f26');
  R(x-10,y-3,20,3,'#7a5434');R(x-10,y-3,4,1,'#9a6a44');R(x+7,y-2,4,2,'#5e3f26');
  // the platform on two beams, a railing
  for(let i=0;i<10;i++){R(x-6-i*2,y-30-i,2,1,'#6a4426');R(x+5+i*2,y-30-i,2,1,'#6a4426');}
  R(x-28,y-41,56,3,'#8a5a36');R(x-28,y-41,56,1,'#a8743e');R(x-28,y-38,56,1,'#5e3f26');
  for(let px=x-28;px<=x+27;px+=6)R(px,y-47,1,6,'#8a5a36');R(x-28,y-47,56,1,'#a8743e');
  // the little house: planks, a round window, a door, a red roof with a pennant
  R(x-20,y-63,40,22,'#c08a54');for(let py=y-60;py<y-41;py+=4)R(x-20,py,40,1,'#a06a3a');R(x+19,y-63,1,22,'#9a6238');
  disc(x-9,y-53,5,'#6a4228');disc(x-9,y-53,4,night?'#ffd27a':'#9fd0f0');if(!night){R(x-11,y-55,2,1,'#e0f4ff');}R(x-9,y-57,1,8,'#6a4228');R(x-13,y-53,8,1,'#6a4228');
  R(x+6,y-58,8,17,'#6a4228');R(x+7,y-57,6,16,'#8a5a36');R(x+12,y-50,1,1,'#f2c94c');
  for(let i=0;i<14;i++){const w=48-i*3.3;R(Math.round(x-w/2),y-64-i,Math.round(w),1,i%3===2?'#9a3a28':'#c0573a');}
  R(x-24,y-64,48,1,'#8a3424');R(x,y-82,1,6,'#6a4426');R(x+1,y-82,4,2,'#f2c94c');R(x+1,y-80,2,1,'#e0a830');
  // the ladder down to the grass
  R(x-4,y-41,1,41,'#a8743e');R(x+3,y-41,1,41,'#a8743e');for(let py=y-38;py<y;py+=4)R(x-3,py,6,1,'#c99260');
  if(night){if(X===g)nightLight(x-9,y-50,14);
    for(let i=0;i<9;i++){const px=x-22+i*5+(i%2),on=Math.floor(t*1.5+i)%3;R(px,y-64+Math.round(Math.abs(i-4)*.5)-1,1,1,['#ffd84a','#ff8a8a','#8ad8ff'][(i+on)%3]);}}
}

/* ---------- garden hooks: tap, items, presence of friends ---------- */
// a tap in the garden: returns true when one of these took it
function whimTap(lx,ly){
  if(climb)return true;
  if(hamOn){if(onHam(lx,ly)){hamOff();return true;}if(!peerAt(lx,ly)){hamOff({x:lx,y:ly});return true;}return false;}
  if(ice&&Math.abs(lx-av.x)<9&&ly>av.y-30&&ly<av.y+3){iceBite();return true;}
  if(shovTap(lx,ly))return true;   /* the shovel (10-paths.js) */
  if(onHam(lx,ly)){goHam();return true;}
  if(onIceCart(lx,ly)){goIce();return true;}
  if(onScope(lx,ly)){goScope();return true;}
  if(onTree(lx,ly)){goTree();return true;}
  /* no path into the forest from the garden any more (Sisi, 13 Dec 2026: "Wald preview weg"): Map -> Forest */
  return false;
}
function whimBlocked(x,y){
  if(hereOwns('ham')&&[HAM.x0,HAM.x1].some(px=>Math.abs(x-px)<3)&&Math.abs(y-HAM.y)<2)return true;
  if(hereOwns('ice')&&Math.abs(x-ICE.x)<14&&y>ICE.y-6&&y<ICE.y+2)return true;
  if(hereOwns('scope')&&Math.abs(x-SCOPE.x)<5&&Math.abs(y-SCOPE.y)<2)return true;
  if(hereOwns('tree')&&Math.abs(x-TREE.x)<10&&y<TREE.y+1&&y>TREE.y-8)return true;
  return false;
}
function whimItems(t,night){
  const L=[];
  if(hereOwns('tree'))L.push({y:TREE.y,d:()=>drawTreehouse(t,night)});
  L.push(...wdGateList(t,night));   // the forest edge on the right
  if(climb)L.push({y:TREE.y+.5,d:()=>drawAvatar(X,av.x,av.y,me().look,{frame:Math.floor(climb.t*8)%2?1:2,back:true,blink:false,t,shadow:false})});
  if(hereOwns('scope'))L.push({y:SCOPE.y,d:()=>drawScope(SCOPE.x,SCOPE.y,t,night)});
  if(hereOwns('ice'))L.push({y:ICE.y,d:()=>drawIceCart(ICE.x,ICE.y,t,night)});
  if(hereOwns('ham')){
    L.push({y:HAM.y-.5,d:()=>{drawHamPosts();drawHamFabric(t,false);}});
    const lie=(look,blink)=>L.push({y:HAM.y,d:()=>{drawLying(X,HAM_MID,hamY(HAM_MID,t)-14,look,blink,t);drawHamFabric(t,true);
      hamZ.forEach(z=>{const k=Math.min(1,z.a/1.7),zx=Math.round(z.x),zy=Math.round(z.y);RD(zx,zy,3,1,'#ffffff',k);RD(zx+1,zy+1,1,1,'#ffffff',k);RD(zx,zy+2,3,1,'#ffffff',k);});}});
    if(hamOn)lie(me().look,hamT>6||(t%4)<.12);
    else{const p=livePeers().find(p=>p.scene==='garden'&&p.hm);if(p)lie(p.look,true);}
  }
  // ice creams in hands (mine follows the arm swing like the bubble blaster)
  if(ice&&!av.swim&&!av.jump&&!av.hop&&!drive&&!tramp&&!hamOn&&fireSeat===null&&scene==='garden'){
    L.push({y:av.y+.1,d:()=>{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,d=av.dir||1;
      const ox=Math.round(av.x)-7,oy=Math.round(av.y-(av.kh||0)-(rn&&fr===1?1:0))-25;drawCone(ox+(d>0?13:0),oy+17,ice.f,ice.g,ice.s);}});}
  livePeers().forEach(p=>{if(p.scene==='garden'&&p.ic&&!p.swim&&!p.cr&&!p.cf&&!p.hm){const d=(ghosts[p.id]&&ghosts[p.id].dir)||1;
    L.push({y:p.y+.1,d:()=>drawCone(Math.round(p.x)-7+(d>0?13:0),Math.round(p.y)-25+17,p.ic[0],(p.ic[0]+2)%5,p.ic[1])});}});
  return L;
}
addEventListener('keydown',e=>{if(document.activeElement&&document.activeElement.tagName==='INPUT'||scene!=='garden')return;const k=e.key.toLowerCase();
  if(hamOn){if(['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s',' '].includes(k)){e.preventDefault();e.stopImmediatePropagation();hamOff();}return;}
  if(ice&&k===' '&&!active&&!gun){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)iceBite();}
},true);

/* ---------- the night sky over Munich (telescope, and the treehouse window) ---------- */
// bright stars: [name, right ascension (hours), declination (degrees), magnitude, colour]; lines join star numbers
const SKY=[
  {n:'Orion',f:'The hunter. Three stars in a row make his belt.',s:[['Betelgeuse',5.919,7.41,.5,'#ffb070'],['Rigel',5.242,-8.2,.13,'#cfe0ff'],['Bellatrix',5.418,6.35,1.6],['Saiph',5.796,-9.67,2.1],['Alnitak',5.679,-1.94,1.8],['Alnilam',5.604,-1.2,1.7],['Mintaka',5.533,-.3,2.2],['Meissa',5.586,9.93,3.3]],l:[[7,0],[7,2],[0,4],[2,6],[4,5],[5,6],[4,3],[6,1]]},
  {n:'Taurus',f:'The bull. Red Aldebaran is its eye.',s:[['Aldebaran',4.599,16.51,.86,'#ffc080'],['Elnath',5.438,28.61,1.65],['Tianguan',5.627,21.14,3],['Prima Hyadum',4.33,15.63,3.6],['Secunda Hyadum',4.382,17.54,3.8],['Ain',4.477,19.18,3.5]],l:[[3,0],[0,2],[3,4],[4,5],[5,1]]},
  {n:'the Pleiades',f:'The Seven Sisters, a little cluster of young stars.',spread:3,s:[['Alcyone',3.791,24.11,2.9],['Atlas',3.819,24.05,3.6],['Electra',3.749,24.11,3.7],['Maia',3.763,24.37,3.9],['Merope',3.772,23.95,4.2],['Taygeta',3.753,24.47,4.3]],l:[]},
  {n:'Gemini',f:'The twins, Castor and Pollux, side by side.',s:[['Castor',7.577,31.89,1.58],['Pollux',7.755,28.03,1.14,'#ffd8a0'],['Alhena',6.629,16.4,1.9],['Mebsuta',6.732,25.13,3],['Wasat',7.335,21.98,3.5],['Tejat',6.383,22.51,2.9]],l:[[0,1],[0,3],[3,5],[1,4],[4,2]]},
  {n:'Auriga',f:'The charioteer, with bright yellow Capella.',s:[['Capella',5.278,46,.08,'#fff0c8'],['Menkalinan',5.992,44.95,1.9],['Mahasim',5.995,37.21,2.6],['Elnath',5.438,28.61,1.65],['Hassaleh',4.95,33.17,2.7]],l:[[0,1],[1,2],[2,3],[3,4],[4,0]]},
  {n:'Canis Major',f:'The big dog. Sirius is the brightest star of the night.',s:[['Sirius',6.752,-16.72,-1.46,'#e8f0ff'],['Mirzam',6.378,-17.96,2],['Wezen',7.14,-26.39,1.8],['Adhara',6.977,-28.97,1.5],['Aludra',7.401,-29.3,2.4]],l:[[1,0],[0,2],[2,3],[2,4]]},
  {n:'Canis Minor',f:'The little dog, with Procyon.',s:[['Procyon',7.655,5.22,.34,'#fff4e0'],['Gomeisa',7.453,8.29,2.9]],l:[[0,1]]},
  {n:'Cassiopeia',f:'The queen, a W in the sky.',s:[['Caph',.153,59.15,2.3],['Schedar',.675,56.54,2.2,'#ffd8a0'],['Navi',.945,60.72,2.4],['Ruchbah',1.43,60.24,2.7],['Segin',1.907,63.67,3.4]],l:[[0,1],[1,2],[2,3],[3,4]]},
  {n:'the Big Dipper',f:'Follow its two front stars up to the North Star.',s:[['Dubhe',11.062,61.75,1.8,'#ffe0b0'],['Merak',11.031,56.38,2.4],['Phecda',11.897,53.69,2.4],['Megrez',12.257,57.03,3.3],['Alioth',12.9,55.96,1.8],['Mizar',13.399,54.93,2.2],['Alkaid',13.792,49.31,1.9]],l:[[0,1],[1,2],[2,3],[3,0],[3,4],[4,5],[5,6]]},
  {n:'the Little Dipper',f:'Polaris, the North Star, sits at the end of its handle and barely moves.',s:[['Polaris',2.53,89.26,2],['Yildun',17.537,86.59,4.4],['Epsilon UMi',16.766,82.04,4.2],['Zeta UMi',15.734,77.79,4.3],['Kochab',14.845,74.16,2.1,'#ffd8a0'],['Pherkad',15.345,71.83,3],['Eta UMi',16.292,75.75,5]],l:[[0,1],[1,2],[2,3],[3,4],[4,5],[5,6],[6,3]]},
  {n:'Leo',f:'The lion. A backwards question mark makes its head.',s:[['Regulus',10.139,11.97,1.35],['Eta Leonis',10.122,16.76,3.5],['Algieba',10.333,19.84,2,'#ffe0b0'],['Adhafera',10.278,23.42,3.4],['Ras Elased',9.764,23.77,3],['Zosma',11.235,20.52,2.6],['Denebola',11.818,14.57,2.1],['Chertan',11.237,15.43,3.3]],l:[[0,1],[1,2],[2,3],[3,4],[2,5],[5,6],[6,7],[7,0],[5,7]]},
  {n:'Boötes',f:'The herdsman, with orange Arcturus.',s:[['Arcturus',14.261,19.18,-.05,'#ffd090'],['Izar',14.75,27.07,2.4],['Delta Boötis',15.258,33.31,3.5],['Nekkar',15.032,40.39,3.5],['Seginus',14.535,38.31,3],['Muphrid',13.911,18.4,2.7]],l:[[0,1],[1,2],[2,3],[3,4],[4,0],[0,5]]},
  {n:'Lyra',f:'The lyre. Vega is one corner of the summer triangle.',s:[['Vega',18.616,38.78,.03,'#e0ecff'],['Zeta Lyrae',18.746,37.6,4.3],['Delta Lyrae',18.908,36.9,4.3],['Sulafat',18.982,32.69,3.3],['Sheliak',18.835,33.36,3.5]],l:[[0,1],[1,2],[2,3],[3,4],[4,1]]},
  {n:'Cygnus',f:'The swan, flying along the Milky Way.',s:[['Deneb',20.69,45.28,1.25],['Sadr',20.37,40.26,2.2],['Albireo',19.512,27.96,3.1,'#ffd890'],['Aljanah',20.77,33.97,2.5],['Fawaris',19.75,45.13,2.9]],l:[[0,1],[1,2],[4,1],[1,3]]},
  {n:'Aquila',f:'The eagle, with Altair.',s:[['Altair',19.846,8.87,.76],['Tarazed',19.771,10.61,2.7,'#ffd8a0'],['Alshain',19.922,6.41,3.7],['Okab',19.09,13.86,3],['Lambda Aquilae',19.104,-4.88,3.4]],l:[[1,0],[0,2],[1,3],[2,4]]},
  {n:'Scorpius',f:'The scorpion. Red Antares is its heart.',s:[['Antares',16.49,-26.43,1,'#ff8a6a'],['Dschubba',16.006,-22.62,2.3],['Acrab',16.091,-19.81,2.6],['Fang',15.981,-26.11,2.9],['Paikauhale',16.598,-28.22,2.8],['Larawag',16.836,-34.29,2.3]],l:[[2,1],[1,3],[1,0],[0,4],[4,5]]},
  {n:'Pegasus',f:'The winged horse. Look for the great square.',s:[['Markab',23.079,15.21,2.5],['Scheat',23.063,28.08,2.4,'#ffc8a0'],['Algenib',.22,15.18,2.8],['Alpheratz',.14,29.09,2.1],['Enif',21.736,9.88,2.4,'#ffd090'],['Homam',22.691,10.83,3.4]],l:[[3,1],[1,0],[0,2],[2,3],[0,5],[5,4]]},
  {n:'Andromeda',f:'The princess. Her galaxy is the farthest thing you can see with your own eyes.',s:[['Alpheratz',.14,29.09,2.1],['Delta Andromedae',.655,30.86,3.3],['Mirach',1.162,35.62,2.1,'#ffc8a0'],['Almach',2.065,42.33,2.1]],l:[[0,1],[1,2],[2,3]]},
  {n:'Perseus',f:'The hero. Algol, the demon star, dims every few days.',s:[['Mirfak',3.405,49.86,1.8],['Algol',3.136,40.96,2.1],['Gamma Persei',3.08,53.51,2.9],['Delta Persei',3.715,47.79,3],['Epsilon Persei',3.964,40.01,2.9],['Menkib',3.902,31.88,2.9]],l:[[2,0],[0,3],[3,4],[4,5],[0,1]]},
];
const SKY_LAT=48.14, SKY_LON=11.58, D2R=Math.PI/180, SKY_W=240, SKY_H=120, SKY_HOR=104, SKY_K=2;   // Munich; 2 pixels per degree
// the Milky Way: points spread around the plane of the galaxy (galactic latitude 0), turned into sky coordinates
const SKY_MW=(()=>{const r=rng(91),L=[],dG=27.12825*D2R,aG=192.85948,lN=122.93192;
  for(let i=0;i<1400;i++){const l=r()*360,g1=(r()+r()+r()-1.5)*7,b=g1*D2R,dl=(lN-l)*D2R;
    const sd=Math.sin(b)*Math.sin(dG)+Math.cos(b)*Math.cos(dG)*Math.cos(dl),dec=Math.asin(sd),ra=aG+Math.atan2(Math.cos(b)*Math.sin(dl),Math.sin(b)*Math.cos(dG)-Math.cos(b)*Math.sin(dG)*Math.cos(dl))/D2R;
    L.push([((ra/15)%24+24)%24,dec/D2R,1-Math.abs(g1)/10.5]);}return L;})();
const SKY_FAINT=(()=>{const r=rng(77),L=[];for(let i=0;i<320;i++){const z=r()*2-1;L.push([r()*24,Math.asin(z)/D2R,r()]);}return L;})();
const skyLST=ms=>((18.697374558+24.06570982441908*(ms/864e5-10957.5)+SKY_LON/15)%24+24)%24;
function skyAltAz(ra,dec,lst){
  const H=(lst-ra)*15*D2R,d=dec*D2R,la=SKY_LAT*D2R;
  const alt=Math.asin(Math.sin(la)*Math.sin(d)+Math.cos(la)*Math.cos(d)*Math.cos(H));
  const az=Math.atan2(-Math.cos(d)*Math.sin(H),Math.sin(d)*Math.cos(la)-Math.cos(d)*Math.cos(H)*Math.sin(la));
  return [alt/D2R,(az/D2R+360)%360];
}
// where the Moon is and how much of it is lit (a short series, good to about a degree)
function skyMoon(ms){
  const d=ms/864e5-10957.5,r=D2R,L=218.316+13.176396*d,M=134.963+13.064993*d,F=93.272+13.22935*d;
  const lam=(L+6.289*Math.sin(M*r))*r,bet=5.128*Math.sin(F*r)*r,eps=23.439*r;
  const ra=Math.atan2(Math.sin(lam)*Math.cos(eps)-Math.tan(bet)*Math.sin(eps),Math.cos(lam)),dec=Math.asin(Math.sin(bet)*Math.cos(eps)+Math.cos(bet)*Math.sin(eps)*Math.sin(lam));
  const Ms=(357.529+.98560028*d)*r,ls=(280.459+.98564736*d)*r+(1.915*Math.sin(Ms)+.02*Math.sin(2*Ms))*r,el=lam-ls;
  return {ra:((ra/r/15)%24+24)%24,dec:dec/r,k:(1-Math.cos(el))/2,wax:Math.sin(el)>0};
}
const skyM=document.getElementById('skyM'),skyCv=document.getElementById('skyCv'),skyX=skyCv.getContext('2d');
let skyAz=180,skyAzT=180,skyRaf=0,skyPick=null,skyPts=[],skyMoonAt=null,skyDrag=null;
const SKY_DIRS=['north','north-east','east','south-east','south','south-west','west','north-west'];
function openSky(){
  skyAz=skyAzT=180;skyPick=null;
  const d=new Date();document.getElementById('skyS').textContent='Over Munich, right now at '+zooPad(d.getHours())+':'+zooPad(d.getMinutes())+'. Tap a star.';
  document.getElementById('skyCap').textContent='';
  skyM.classList.add('show');skyFit();cancelAnimationFrame(skyRaf);skyRaf=requestAnimationFrame(skyLoop);
}
function closeSky(){skyM.classList.remove('show');cancelAnimationFrame(skyRaf);}
// whole-number scale in device pixels, as wide as the panel allows
function skyFit(){const box=skyCv.parentElement,dpr=window.devicePixelRatio||1,k=Math.max(1,Math.floor((box.clientWidth||240)*dpr/SKY_W));
  skyCv.style.width=(SKY_W*k/dpr)+'px';skyCv.style.height=(SKY_H*k/dpr)+'px';}
const skyX0=az=>{let d=((az-skyAz+540)%360)-180;return Math.round(SKY_W/2+d*SKY_K);};
function skyLoop(now){
  if(!skyM.classList.contains('show'))return;
  const t=now/1000,ms=Date.now(),lst=skyLST(ms),keep=X;X=skyX;
  skyAz+=((((skyAzT-skyAz)%360)+540)%360-180)*.18;
  try{
    const band=['#070b22','#0a0f2c','#0d1434','#111a3e','#16214a','#1c2a56'];for(let i=0;i<6;i++)R(0,i*18,SKY_W,18,band[i]);
    SKY_MW.forEach(([ra,dec,w])=>{const [alt,az]=skyAltAz(ra,dec,lst);if(alt<=0)return;const x=skyX0(az),y=Math.round(SKY_HOR-alt*SKY_K);
      if(x<0||x>=SKY_W||y<0)return;X.globalAlpha=.07+w*.1;R(x,y,2,2,'#8a96d8');X.globalAlpha=1;});
    SKY_FAINT.forEach(([ra,dec,b])=>{const [alt,az]=skyAltAz(ra,dec,lst);if(alt<=0)return;const x=skyX0(az),y=Math.round(SKY_HOR-alt*SKY_K);
      if(x<0||x>=SKY_W||y<0)return;X.globalAlpha=.25+b*.35;R(x,y,1,1,b>.7?'#c8d0ff':'#8a94c8');X.globalAlpha=1;});
    // the Moon
    const mo=skyMoon(ms),[ma,mz]=skyAltAz(mo.ra,mo.dec,lst);skyMoonAt=null;
    if(ma>-1){const mx=skyX0(mz),my=Math.round(SKY_HOR-ma*SKY_K),r=5;
      if(mx>-6&&mx<SKY_W+6){skyMoonAt=[mx,my,mo];X.globalAlpha=.12;disc(mx,my,9,'#f4f0dc');X.globalAlpha=1;
        for(let dy=-r;dy<=r;dy++){const w=Math.sqrt(r*r-dy*dy);for(let dx=-Math.floor(w);dx<=Math.floor(w);dx++){const lit=(mo.wax?dx:-dx)>w*(1-2*mo.k);R(mx+dx,my+dy,1,1,lit?((dx*3+dy*5)%7===0?'#d8d2b8':'#f4f0dc'):'#2a3050');}}}}
    // constellations: lines first, then the stars
    skyPts=[];
    SKY.forEach((c,ci)=>{const P=c.s.map(s=>{let [alt,az]=skyAltAz(s[1],s[2],lst);return [skyX0(az),Math.round(SKY_HOR-alt*SKY_K),alt];});
      if(c.spread){const [x0,y0]=P[0];P.forEach(p=>{p[0]=x0+(p[0]-x0)*c.spread;p[1]=y0+(p[1]-y0)*c.spread;});}
      const on=skyPick&&skyPick.c===ci;
      c.l.forEach(([a,b])=>{const A=P[a],B=P[b];if(A[2]<=0||B[2]<=0||Math.abs(A[0]-B[0])>SKY_W)return;const n=Math.max(Math.abs(B[0]-A[0]),Math.abs(B[1]-A[1]));
        X.globalAlpha=on?.8:.34;for(let i=1;i<n;i+=on?1:2){R(Math.round(A[0]+(B[0]-A[0])*i/n),Math.round(A[1]+(B[1]-A[1])*i/n),1,1,on?'#9ab0ff':'#5a6aaa');}X.globalAlpha=1;});
      c.s.forEach((s,si)=>{const [x,y,alt]=P[si];if(alt<=0||x<-2||x>SKY_W+1)return;skyPts.push({x,y,c:ci,s:si});
        const col=s[4]||'#f4f6ff',m=s[3],tw=Math.sin(t*3+si*1.7+ci)>.6;
        if(m<1){R(x-1,y,3,1,col);R(x,y-1,1,3,col);R(x,y,1,1,'#ffffff');if(m<0||tw){X.globalAlpha=.35;R(x-2,y,1,1,col);R(x+2,y,1,1,col);R(x,y-2,1,1,col);R(x,y+2,1,1,col);X.globalAlpha=1;}}
        else if(m<2.3){R(x,y,1,1,col);X.globalAlpha=tw?.5:.3;R(x-1,y,1,1,col);R(x+1,y,1,1,col);R(x,y-1,1,1,col);R(x,y+1,1,1,col);X.globalAlpha=1;}
        else{X.globalAlpha=Math.max(.35,1-(m-2.3)*.3);R(x,y,1,1,col);X.globalAlpha=1;}
        if(on&&si===skyPick.s){X.globalAlpha=.8;R(x-4,y,2,1,'#ffd84a');R(x+3,y,2,1,'#ffd84a');R(x,y-4,1,2,'#ffd84a');R(x,y+3,1,2,'#ffd84a');X.globalAlpha=1;}});});
    // the horizon: hills, treetops and, to the north-west, the cottage roof
    for(let x=0;x<SKY_W;x++){const az=skyAz+(x-SKY_W/2)/SKY_K,h=Math.round(4+2*Math.sin(az*.07)+1.5*Math.sin(az*.23)+(Math.floor(az/6)%3===0?3+Math.round(2*Math.abs(Math.sin(az*1.3))):0));
      R(x,SKY_HOR-h,1,SKY_H-SKY_HOR+h,'#070912');}
    const rx=skyX0(305);if(rx>-20&&rx<SKY_W+20){for(let i=0;i<9;i++)R(rx-2-i,SKY_HOR-14+i,4+2*i,1,'#070912');R(rx-9,SKY_HOR-6,18,6,'#070912');R(rx+3,SKY_HOR-4,3,2,'#ffd27a');}
  }finally{X=keep;}
  document.getElementById('skyDir').textContent='Facing '+SKY_DIRS[Math.round(((skyAzT%360)+360)%360/45)%8];
  skyLabels(now);
  skyRaf=requestAnimationFrame(skyLoop);
}
// the names of the constellations in view, as crisp text over the picture (moved a few times a second)
const skyLab=document.getElementById('skyLab');let skyLabAt=0;
function skyLabels(now){
  if(now-skyLabAt<180)return;skyLabAt=now;const by={};skyPts.forEach(q=>{(by[q.c]=by[q.c]||[]).push(q);});
  const k=skyCv.clientWidth/SKY_W,html=[];skyLab.textContent='';
  Object.keys(by).forEach(ci=>{const P=by[ci];if(P.length<2&&!SKY[ci].spread)return;const x=P.reduce((a,q)=>a+q.x,0)/P.length,y=Math.max(...P.map(q=>q.y))+6;
    if(x<14||x>SKY_W-14||y>SKY_HOR-4)return;const s=document.createElement('span');s.textContent=SKY[ci].n.replace(/^the /,'');
    s.style.top=Math.round(y*k)+'px';skyLab.appendChild(s);s.style.left=Math.round(x*k-s.offsetWidth/2)+'px';});   // centred on whole pixels (no half-pixel shifts)
}
function skyTurn(d){skyAzT+=d;skyPick=null;document.getElementById('skyCap').textContent='';}
document.getElementById('skyL').onclick=()=>skyTurn(-45);
document.getElementById('skyR').onclick=()=>skyTurn(45);
document.getElementById('skyNo').onclick=closeSky;
skyM.addEventListener('click',e=>{if(e.target===skyM)closeSky();});
skyCv.addEventListener('pointerdown',e=>{skyDrag={x:e.clientX,az:skyAzT,moved:false};});
skyCv.addEventListener('pointermove',e=>{if(!skyDrag)return;const k=skyCv.clientWidth/SKY_W,dx=(e.clientX-skyDrag.x)/k;if(Math.abs(dx)>4)skyDrag.moved=true;if(skyDrag.moved){skyAzT=skyDrag.az-dx/SKY_K;skyAz=skyAzT;}});
skyCv.addEventListener('pointerup',e=>{const d=skyDrag;skyDrag=null;if(d&&d.moved)return;
  const r=skyCv.getBoundingClientRect(),x=(e.clientX-r.left)*SKY_W/r.width,y=(e.clientY-r.top)*SKY_H/r.height,cap=document.getElementById('skyCap');
  if(skyMoonAt&&Math.hypot(x-skyMoonAt[0],y-skyMoonAt[1])<8){const m=skyMoonAt[2],p=Math.round(m.k*100);skyPick=null;
    cap.textContent='The Moon, '+p+'% lit'+(p>3&&p<97?(m.wax?', growing.':', shrinking.'):'.');return;}
  let best=null,bd=10;skyPts.forEach(q=>{const d=Math.hypot(q.x-x,q.y-y);if(d<bd){bd=d;best=q;}});
  if(!best){skyPick=null;cap.textContent='';return;}
  skyPick=best;const c=SKY[best.c],s=c.s[best.s];cap.textContent=(c.spread?'The Pleiades. ':s[0]+', in '+c.n+'. ')+c.f;
});
addEventListener('keydown',e=>{if(!skyM.classList.contains('show'))return;if(e.key==='ArrowLeft'){e.preventDefault();skyTurn(-45);}else if(e.key==='ArrowRight'){e.preventDefault();skyTurn(45);}else if(e.key==='Escape')closeSky();});
addEventListener('resize',()=>{if(skyM.classList.contains('show'))skyFit();});

// automated checks
window.__whim=()=>({ham:hamOn,ice:ice?ice.s:-1,climb:!!climb,room:scene==='house'?hroom:-1,sky:skyM.classList.contains('show'),pick:skyPick?SKY[skyPick.c].n:null,me:window.__garden(av.x,av.y-12)});
window.__whimSpot=k=>{const p=k==='ham'?[HAM_MID,HAM.y-12]:k==='ice'?[ICE.x,ICE.y-12]:k==='scope'?[SCOPE.x,SCOPE.y-10]:k==='tree'?[TREE.x,TREE.y-20]:null;return p&&window.__garden(p[0],p[1]);};
// the real sky moves: when no star of a constellation is in view this way, turn a little (tests look again)
window.__skyStar=()=>{const q=skyPts.find(q=>q.x>10&&q.x<SKY_W-10&&q.y>10&&q.y<SKY_HOR-6);if(!q){skyTurn(45);return null;}const r=skyCv.getBoundingClientRect();return [r.left+q.x*r.width/SKY_W,r.top+q.y*r.height/SKY_H];};
