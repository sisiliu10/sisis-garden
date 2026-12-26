/* ================= tools for the tractor (25 Dec 2026, André's wish, Sisi: "Pls implement this") =================
   No tool to choose: sitting on the tractor you tap a bed and the tool that fits hangs on by itself. Ripe = harvester,
   empty = seeder (the seed card first), the next lot = plough (the price card first, paid when it is done). One drive does
   the bed you tapped and the one beside it. The tractor comes in over the path between the beds and drives in the furrow
   between the two rows of plants, so it never rolls over one. drive.job = {k: 1 harvest, 2 sow, 3 plough, ph: go, in, work, out,
   mx: the middle it comes in on, y: the furrow, ox,oy: where it waits outside, seg: the drives, todo: the plots}.
   Friends see the tool (presence tl). Visitors only drive. */
const FLD_COL={k:'#2a2430',r:'#d9382e',R:'#ee5340',p:'#ff8a6c',q:'#7d1f26',c:'#f0dcb2',C:'#d4b88e',w:'#fffdf7',y:'#f0c452',Y:'#fce08c',t:'#424554',g:'#9f9ca2',G:'#cfd6da',s:'#8a5a36',S:'#b07a4c'};   /*palette:off*/ /* the tractor's own colours */
function fldArt(rows){const w=rows[0].length+2,h=rows.length+2,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),at=(i,j)=>{const q=(rows[j]||'')[i];return !!q&&q!=='.';};
  for(let j=-1;j<h-1;j++)for(let i=-1;i<w-1;i++){const q=at(i,j)?rows[j][i]:at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)?'k':'';if(q){x.fillStyle=FLD_COL[q];x.fillRect(i+1,j+1,1,1);}}
  return c;}
/* a hopper with a cream lid per row of plants, its pipe and the small wheel that closes the soil */
const FLD_SEED=fldArt([
  '...ccccccccccc..',
  '..ccwwwwwwwwcCC.',
  '..CCCCCCCCCCCCC.',
  '...pppppppppRR..',
  '...RRRRRRRRRRr..',
  '...RRRRyyRRRRr..',
  '...rRRyyyyRRrr..',
  '....rRRyyRRrr...',
  '.....rrrrrrq....',
  '......rrrrq.....',
  '..ttt..GGg......',
  '.ttttt.GGg......',
  '.ttctt.GGg......',
  '.ttttt..g.......',
  '..ttt...g.......']);
/* a golden reel per row, turning in front of a red hood */
const FLD_REEL=[0,1].map(f=>{const n=19,rows=[];for(let j=0;j<n;j++){let s='';for(let i=0;i<n+3;i++){const dx=i-12,dy=j-9,d=Math.hypot(dx,dy),a=Math.atan2(dy,dx)*6+(f?Math.PI:0);let q='.';
    if(d<=2.3)q=d<1.2?'c':'r';else if(d<=9.3&&d>7.2)q=Math.cos(a)>-.35||d<8.2?(dy<-3?'Y':'y'):'.';else if(d<=7.2&&Math.abs(Math.sin(a/2))<.3)q='C';
    if(i<6&&j>1&&j<15&&d>5)q=i<1||j>13?'r':j<4?'p':'R';s+=q;}rows.push(s);}return fldArt(rows);});
/* silver discs that turn the grass over, a heap of soil behind each */
const FLD_DISC=(()=>{const rows=[];for(let j=0;j<15;j++){let r='';for(let i=0;i<20;i++){const dx=i-12,dy=j-7,d=Math.hypot(dx,dy);
    r+=d<1.6?'r':d<2.8?'R':d<=7.3?(d>6?'g':dx+dy<-3?'w':dx+dy>5?'g':'G'):i<8&&j>8+Math.abs(i-4)*.7&&j<14?(j<11?'S':'s'):'.';}rows.push(r);}return fldArt(rows);})();
const FLD_LINE=37,FLD_REACH=[0,34,-35,-35];   /* the furrow under a bed's top edge; how far ahead (or behind) the tool works */
/* the tool as things in the garden's depth order: the far row's half behind the tractor, the near row's half before it */
function fldItems(x,y,dir,k,up){
  if(!k)return [];
  const tx=Math.round(x),ty=Math.round(y),y0=ty-FLD_LINE,a=y0+21,b=y0+51,u=up?3:0,INK=FLD_COL.k;
  const flip=fn=>()=>{X.save();if(dir<0){X.translate(2*tx,0);X.scale(-1,1);}fn();X.restore();};
  const sh=(cx,cy,w)=>{X.globalAlpha=.25;ell(cx,cy,w,2,'#1e3a1e');X.globalAlpha=1;};
  const beam=(cx,q0,q1)=>{R(cx-3,q0-1-u,6,q1-q0+2,INK);R(cx-2,q0-u,4,q1-q0,FLD_COL.R);R(cx-2,q0-u,1,q1-q0,FLD_COL.p);R(cx+1,q0-u,1,q1-q0,FLD_COL.r);};
  const bar=(x0,x1,cy)=>{R(x0,cy-2,x1-x0,5,INK);R(x0,cy-1,x1-x0,3,FLD_COL.r);R(x0,cy-1,x1-x0,1,FLD_COL.R);};
  if(k===1){const cx=tx+34,f=((Math.floor(tx/3)%2)+2)%2;
    return [{y:y-3,d:flip(()=>{sh(cx,a+2,9);X.drawImage(FLD_REEL[f],cx-12,a-18-u);})},{y:y-2,d:flip(()=>{bar(tx+13,cx-7,ty-8);beam(cx-8,a-6,b-9);})},
      {y:b+1,d:flip(()=>{sh(cx,b+2,9);X.drawImage(FLD_REEL[1-f],cx-12,b-18-u);})}];}
  if(k===2){const cx=tx-35;
    return [{y:y-3,d:flip(()=>{sh(cx,a+2,8);X.drawImage(FLD_SEED,cx-9,a-15-u);bar(cx+4,tx-17,ty-10);beam(cx+5,a-6,b-9);})},
      {y:b+1,d:flip(()=>{sh(cx,b+2,8);X.drawImage(FLD_SEED,cx-9,b-15-u);if(!u)for(const q of [a,b])for(const [i,j] of [[0,-1],[3,1],[-2,2]])R(cx+i,q+j,1,1,'#f6ead2');})}];}
  const cx=tx-33,disc=q=>X.drawImage(FLD_DISC,cx-15,y0+q-u);
  return [{y:y-3,d:flip(()=>{bar(cx+2,tx-17,ty-10);beam(cx,y0+4,y0+VBH-10);disc(5);disc(23);})},{y:b,d:flip(()=>disc(42))}];}
const fldJob=()=>drive&&drive.tr&&drive.job||null;
const fldOn=()=>{const J=fldJob();return J&&J.ph!=='go'?J.k:0;};   /* the tool that hangs on right now */
const fldMine=()=>{const J=fldJob();return fldItems(av.x,av.y,av.dir||1,fldOn(),!(J&&J.ph==='work'&&J.seg[0]&&J.seg[0].w));};
/* the beds one drive does: this one, and the one beside it when both still stand in one line (beds can be moved) */
const fldSide=k=>(VBEDS[k].x0+VBEDS[k].x1)/2<120?-1:1;
function fldRow(k){const n=k^1,A=VBEDS[k],B=VBEDS[n];if(n>=vgBeds()||!B||Math.abs(A.y0-B.y0)>2)return [k];
  const gap=Math.max(A.x0,B.x0)-Math.min(A.x1,B.x1);return gap>=10&&gap<=60?[k,n]:[k];}
const fldPlots=(k,ok)=>fldRow(k).flatMap(b=>[0,1,2,3,4,5].map(j=>b*6+j)).filter(ok);
function fldStart(kind,beds,todo,seed){
  if(!drive||!drive.tr||visiting||!beds.length)return false;
  const A=VBEDS[beds[0]],B=VBEDS[beds[1]],s0=B?(A.x0<B.x0?-1:1):fldSide(beds[0]),mx=Math.round(B?(Math.min(A.x1,B.x1)+Math.max(A.x0,B.x0))/2:s0<0?A.x1+12:A.x0-12),seg=[];
  beds.forEach((b,n)=>{const P=VBEDS[b],s=n?-s0:s0,out=s<0?P.x0:P.x1,inn=s<0?P.x1:P.x0;   /* s: the side of the path it lies on */
    if(kind===1)seg.push({x:out-s*(15+32),w:1,b});   /* pushed: on the way out */
    else if(kind===2)seg.push({x:out-s*(15+33),w:0},{x:inn+s*(15-38),w:1,b});   /* pulled: out with the tool up, then back towards the path */
    else seg.push({x:out-s*43,w:0},{x:inn-s*39,w:1,b});});
  seg.push({x:mx,w:0});
  const at=[A.y1+11,A.y0-9].map(y=>[rigHits(mx,y)?1:0,Math.abs(y-av.y),y]).sort((p,q)=>p[0]-q[0]||p[1]-q[1])[0][2];
  const J=drive.job={k:kind,ph:'go',mx,y:A.y0+FLD_LINE,ox:mx,oy:at,seg,todo,seed,lot:kind===3?beds[0]:-1,wait:0,n:0};
  av.run=false;gGo(mx,at,()=>{if(drive&&drive.job===J)fldIn(J);});
  return true;}
function fldIn(J){J.ph='in';J.ox=av.x;J.oy=av.y;av.target=null;av.vx=av.vy=0;lastPres='';
  const s=Math.sign(J.seg[0].x-J.mx);if(s)av.dir=s;
  for(let i=0;i<6;i++)spawn({kind:'puff',x:av.x+(av.dir||1)*Math.sign(FLD_REACH[J.k])*36+(Math.random()*16-8),y:av.y-6-Math.random()*20,vy:-5,life:.4});
  try{Sfx.drop();}catch(e){}buzz('drop');}
/* one step towards (x,y); true = there. Mochi in the way gets its gag, a friend on it is waited for (10-car.js) */
function fldMove(J,x,y,v,dt){
  const dx=x-av.x,dy=y-av.y,d=Math.hypot(dx,dy),s=Math.min(d,v*dt),nx=d?av.x+dx/d*s:x,ny=d?av.y+dy/d*s:y,w=J.k===1?44:26;
  if(Math.abs(dx)>1)av.dir=dx>0?1:-1;
  if(alpBodies().some(b=>alpIn(b,nx,ny,w)&&(!alpIn(b,av.x,av.y,w)||Math.hypot(b.x-nx,b.y-ny)<Math.hypot(b.x-av.x,b.y-av.y)))){
    av.moving=false;J.wait+=dt;if(d)alpBump(av.x,av.y,dx/d,dy/d,w);if(J.wait>9)fldEnd(J);return false;}
  av.x=nx;av.y=ny;av.moving=d>.5;return d<=s+.01;}
function fldDo(J,i){if(J.k===1)vgHarvest(i);else if(vgPlant(i,J.seed))buzz('tap');}
function fldEnd(J){drive.job=null;av.moving=false;lastPres='';if(J.next){const [x,y]=J.next;fldTap(x,y)||gGo(...treeFront(clamp(x,-OX+26,CW+OX-26),clamp(y,175,WORLD_H-8)));}}
/* every frame at the wheel; true = the tool drives, not you */
function fldTick(dt){const J=drive.job;if(!J)return false;
  if(J.ph==='go'){
    if(keys.arrowleft||keys.a||keys.arrowright||keys.d||keys.arrowup||keys.w||keys.arrowdown||keys.s){drive.job=null;return false;}   /* you took the wheel */
    if(av.target)return false;
    if(Math.hypot(av.x-J.ox,av.y-J.oy)<30)fldIn(J);else{drive.job=null;return false;}}
  if(J.ph==='in'){if(fldMove(J,J.mx,J.y,70,dt))J.ph='work';}
  else if(J.ph==='work'){const G=J.seg[0],there=fldMove(J,G.x,J.y,G.w?105:140,dt);if(!drive||!drive.job)return true;
    if(G.w&&J.k<3){const s=av.dir||1,tool=av.x+s*FLD_REACH[J.k];
      J.todo=J.todo.filter(i=>{if(vgBedOf(i)!==G.b||!there&&(VPLOTS[i][0]-tool)*s>0)return true;fldDo(J,i);return false;});}
    if(there){J.seg.shift();if(!J.seg.length){J.ph='out';if(J.k===3)vgBuild(J.lot);}}}
  else if(fldMove(J,J.ox,J.oy,70,dt)){
    for(let i=0;i<5;i++)spawn({kind:'puff',x:av.x+(av.dir||1)*Math.sign(FLD_REACH[J.k])*36+(Math.random()*16-8),y:av.y-6-Math.random()*20,vy:-5,life:.4});
    fldEnd(J);}
  if(drive){drive.x=av.x;drive.y=av.y;}
  return true;}
/* a tap from the driver's seat. While the tool works, the last tap waits until it is done. */
function fldHold(x,y){const J=fldJob();if(!J)return false;if(J.ph==='go'){drive.job=null;return false;}J.next=[x,y];return true;}
function fldTap(x,y){
  if(visiting||scene!=='garden')return false;
  if(vgCrateAt(x,y)){av.target=null;openVegCrate();return true;}
  const i=vgPlotAt(x,y);
  if(i<0){const lot=vgLotAt(x,y);if(lot<0)return false;av.target=null;openVegBuild(lot);return true;}
  const q=vgMine().p[i],k=vgBedOf(i),with1=L=>fldRow(k).filter(b=>L.some(j=>vgBedOf(j)===b));
  if(q&&vgProg(q)<1){av.target=null;openVegPlot(i);return true;}
  if(q){const L=fldPlots(k,vgRipeAt);return fldStart(1,with1(L),L);}
  av.target=null;const L=fldPlots(k,vgSelOk);openVegSeeds([i,...L.filter(j=>j!==i)]);return true;}
/* from the seed card: as many plots as the coins are enough for, the tapped bed first */
function fldSow(plots,seed){const beds=[...new Set(plots.map(vgBedOf))];return fldStart(2,beds,plots.slice(),seed);}
const fldPlough=k=>fldStart(3,[k],[]);
const fldLot=()=>{const J=fldJob();return J&&J.k===3&&J.ph!=='go'?J.lot:-1;};
/* the fresh soil behind the plough, over the meadow of the next lot; clods on the ridges, never one straight line */
function fldSoil(k,x,y){if(fldLot()!==k)return;const J=fldJob(),G=J.seg[0],s=fldSide(k);if(J.ph!=='work'||!G||!G.w)return;
  const C=gsty().bed==='thorn'?SV_SOIL:VG_STYLE,e=clamp(Math.round(av.x+s*41)-x,0,VBW),x0=s<0?x:x+e,w=s<0?e:VBW-e;if(w<4)return;
  R(x0,y,w,VBH,C.shade);R(x0,y,w,1,C.deep);R(x0,y+VBH-1,w,1,C.deep);R(s<0?x:x+VBW-1,y,1,VBH,C.deep);
  X.save();X.beginPath();X.rect(x0+2,y+1,w-3,VBH-2);X.clip();
  for(let j=3;j<VBH-2;j+=10){const f=j/10|0;
    for(let i=3,n=0;i<VBW;n++){const h=(n*31+f*57)%7;R(x+i,y+j+(h>4?1:0),4+h,1,C.earth);R(x+i+1,y+j+1+(h>4?1:0),2+h,1,C.soil);i+=6+h;}
    for(let i=5,n=0;i<VBW;n++){const h=(n*17+f*13)%6;R(x+i,y+j+5,5+h,1,C.deep);i+=9+h;}}
  X.restore();}
window.__field=()=>{const J=fldJob();return J?{k:J.k,ph:J.ph,left:J.todo.length}:null;};window.__fieldState=()=>({n:vgBeds(),p:vgMine().p.map((q,i)=>q?q.c+(vgProg(q)>=1?'!':''):''),b:Object.assign({},vgMine().b),c:wallet().n});window.__fieldBeds=(n,c)=>{const m=vgMine();m.n=n;vgSave();const w=wallet();w.n=c;saveWallet();};   // automated checks
