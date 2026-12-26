/* ================= digging with the shovel (Sisi, 26 Dec 2026: "nicer", "die Form ist weird", "zu schnell") =================
   The finger only marks: what you paint is yours at once (wallet, Undo, saving: 10-paths.js), but the garden shows it scoop by
   scoop. You walk over with the shovel, the turf comes off (earth), then the new ground lies there. A water or flower line that
   closes a ring fills up by itself. Water gets ducks and lily pads, flowers get butterflies. */
const DG_RATE=9,DG_EARTH=.26,DG_FILL=420,DG_GAP=30;
let dgQ=[],dgOpen=[],dgBits=[],dgVer=0,dgT=0,dgSide=1,dgBob=0;   /* dgQ: scoops still to dig [{cells,x,y,k}], dgOpen: scoops showing earth, dgBits: clods in the air */
const dgWas=new Map();   /* cell -> what the garden still shows there: {p: path, g: ground kind} */
/* a brush stroke changed these cells: [[key, was path, was ground]] */
function dgAdd(cells,kind){if(!pth||!pth.dig||!cells.length)return;let sx=0,sy=0;
  for(const [k,p,gk] of cells){if(!dgWas.has(k))dgWas.set(k,{p,g:gk});sx+=(Math.floor(k/1000)-100)*PTH_C+3;sy+=k%1000*PTH_C+3;}
  dgQ.push({cells:cells.map(c=>c[0]),x:sx/cells.length,y:sy/cells.length,k:kind});dgVer++;}
function dgFlush(){if(!dgWas.size&&!dgQ.length&&!dgOpen.length)return;dgQ=[];dgOpen=[];dgWas.clear();dgVer++;}   /* everything is dug at once (Undo, Done, leaving) */
/* what the garden shows now: your ground without the scoops still to come */
function dgShown(){const L=pthHere(),M=grMap();if(!dgWas.size)return [L,M];
  const P=new Set(L),G=new Map(M);dgWas.forEach((o,k)=>{if(o.p)P.add(k);else P.delete(k);if(o.g)G.set(k,o.g);else G.delete(k);});return [[...P],G];}
/* ---------- a closed ring fills up ---------- */
/* d: the stroke that just ended ({lay, a, b, len}: first and last point, length in garden pixels); returns true if something was filled */
function dgRing(d){const t=GR_KIND[d.lay];if(t!==1&&t!==2||!d.a||d.len<70)return false;const w=wallet(),gap=Math.hypot(d.a[0]-d.b[0],d.a[1]-d.b[1]);
  if(gap<=DG_GAP){const n=Math.ceil(gap/3);for(let i=1;i<n;i++)pthBrush(d.b[0]+(d.a[0]-d.b[0])*i/n,d.b[1]+(d.a[1]-d.b[1])*i/n,d.lay);}   /* nearly closed counts */
  const M=grMap(),P=new Set(pthHere()),seen=new Set(),wide=new Set(),add=[];
  for(const s of d.cells){for(const o of [1,-1,1000,-1000]){const k0=s+o;if(seen.has(k0)||M.get(k0)===t)continue;
    const R0=[k0],st=[k0];seen.add(k0);let out=false;
    while(st.length){const k=st.pop();if(R0.length>DG_FILL){out=true;break;}for(const q of [1,-1,1000,-1000]){const n=k+q;if(M.get(n)===t)continue;if(wide.has(n)){out=true;st.length=0;break;}if(seen.has(n))continue;seen.add(n);R0.push(n);st.push(n);}}
    if(out)R0.forEach(k=>wide.add(k));else add.push(...R0.filter(k=>!M.has(k)&&!P.has(k)&&!inPond((Math.floor(k/1000)-100)*PTH_C+3,k%1000*PTH_C+3,3)));}}
  if(!add.length||M.size+add.length>GR_MAX)return false;
  pthUndo.push(pthSnap());w.gr=(w.gr||[]).concat(add.map(k=>t*1e6+k));pthPaint();   /* its own step: Undo takes only the filling away again */
  add.sort((a,b)=>a%1000-b%1000||a-b);const n=Math.max(4,Math.ceil(add.length/14));for(let i=0;i<add.length;i+=n)dgAdd(add.slice(i,i+n).map(k=>[k,false,0]),d.lay);
  if(dgQ.length)dgQ[dgQ.length-1].end=true;
  const xs=[...d.cells].map(k=>(Math.floor(k/1000)-100)*PTH_C),mid=(add[0]%1000+add[add.length-1]%1000)/2*PTH_C+3,hi=Math.max(...xs)+17,lo=Math.min(...xs)-11,at=(Math.abs(d.b[0]-lo)<Math.abs(d.b[0]-hi)?[lo,hi]:[hi,lo]).map(x=>[x,mid]).find(([x,y])=>!blocked(x,y)&&!isWater(x,y));
  if(at)dgQ.slice(-Math.ceil(add.length/n)).forEach(q=>{q.at=at;});return true;}   /* you watch it fill from the bank */
/* ---------- you with the shovel ---------- */
const dgMine=()=>scene==='garden'&&!visiting&&!!pth&&!!pth.dig&&!travelBusy()&&!av.hop&&fireSeat===null&&!hamOn&&!climb;
function dgStand(q){const wet=(x,y)=>dgShown()[1].get(pthKey(Math.floor(x/PTH_C),Math.floor(y/PTH_C)))===2,L=[[11*dgSide,2],[-11*dgSide,2],[0,-8],[0,11],[19*dgSide,2],[-19*dgSide,2]].map(([a,b])=>[q.x+a,q.y+b]).filter(([x,y])=>!blocked(x,y)&&!isWater(x,y));
  return L.find(([x,y])=>!wet(x,y))||L[0]||null;}
function dgTick(dt){
  dgBits.forEach(b=>{b.t+=dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.vy+=260*dt;});dgBits=dgBits.filter(b=>b.t<.5);dgBob=Math.max(0,dgBob-dt*7);
  if(!dgQ.length&&!dgOpen.length)return;if(!pth||!pth.dig)return dgFlush();
  let ch=false;dgOpen=dgOpen.filter(o=>{o.t+=dt;if(o.t<DG_EARTH)return true;o.cells.forEach(k=>dgWas.delete(k));ch=true;dgDone(o);return false;});if(ch)dgVer++;
  if(!dgQ.length)return;const q=dgQ[0];let near=true;
  if(dgMine()){if(!q.at)q.at=dgStand(q)||[av.x,av.y];if(Math.abs(q.at[0]-q.x)>4)dgSide=q.at[0]>q.x?1:-1;
    const dx=q.at[0]-av.x,dy=q.at[1]-av.y,D=Math.hypot(dx,dy),v=Math.max(80,D/.3)*dt;near=D<14;av.target=null;av.run=false;
    if(D>.5){const m=Math.min(1,v/D);av.x+=dx*m;av.y+=dy*m;av.moving=true;}av.vx=av.vy=0;av.lx=av.x;av.ly=av.y;av.dir=q.x>av.x?1:-1;av.back=false;}
  if(pthDrag&&pthDrag.on)return;   /* you start when the finger lifts: until then it is only marked */
  dgT-=dt;if(!near||dgT>0)return;
  dgT=1/Math.max(DG_RATE,dgQ.length/3);dgQ.shift();q.t=0;dgOpen.push(q);dgBob=1;   /* calm, but a long line never takes much longer than three seconds */
  for(let i=0;i<4;i++)dgBits.push({x:q.x,y:q.y,vx:(Math.random()-.5)*50,vy:-45-Math.random()*30,t:0,c:i%2?'#8a5a36':'#6b4430',s:i<2?2:1});
  try{Sfx.tick(.22);}catch(e){}buzzLive('tick');}
function dgDone(q){if(q.k==='w'&&Math.random()<.6)for(let i=0;i<3;i++)spawn({kind:'splash',x:q.x+(Math.random()*8-4),y:q.y,vx:(Math.random()-.5)*20,vy:-18,floor:q.y+2,life:.4});
  if(q.end){try{Sfx.drop();}catch(e){}buzzNow('drop');}}
/* ---------- life on the new ground ---------- */
const dgPix=(rows,pal)=>{const c=document.createElement('canvas');c.width=rows[0].length;c.height=rows.length;const x=c.getContext('2d');rows.forEach((r,j)=>[...r].forEach((q,i)=>{if(pal[q]){x.fillStyle=pal[q];x.fillRect(i,j,1,1);}}));return c;};
let dgDuckC=null;
const dgDuckCv=()=>dgDuckC||(dgDuckC=dgPix(['....kkk...','...kwwwk..','...kwkwoo.','...kwwwk..','k..kwwwkk.','kkkwwwwwwk','kwwsswwwwk','.kwwsswwk.','..kkkkkk..'],{k:'#4a3830',w:'#fffdf7',o:'#f2a03a',s:'#cfd6da'}));
let dgBabyC=null;
const dgBabyCv=()=>dgBabyC||(dgBabyC=dgPix(['...kkk.','..kyyyk','..kykyo','kkyyyk.','kyyyyk.','.kkkk..'],{k:'#8a5a36',y:'#ffd23f',o:'#f2a03a'}));
let dgLf={m:null,v:-1,duck:null,lily:[],reed:[],fly:[]};
function dgLife(){const M=grMap();if(dgLf.m===M&&dgLf.v===dgVer)return dgLf;const S0=dgShown()[1],old=dgLf.duck,F={m:M,v:dgVer,duck:null,lily:[],reed:[],fly:[]},deep=new Set();
  const cr=k=>[Math.floor(k/1000)-100,k%1000];
  S0.forEach((t,k)=>{if(t===2&&[1,-1,1000,-1000,1001,999,-1001,-999].every(o=>S0.get(k+o)===2))deep.add(k);});
  /* the longest open stretch of water carries the ducks, two quiet corners the lily pads */
  let best=null;deep.forEach(k=>{if(deep.has(k-1000))return;let n=0;while(deep.has(k+n*1000))n++;if(!n)return;let up=0,dn=0;const m=k+(n>>1)*1000;while(deep.has(m-up-1))up++;while(deep.has(m+dn+1))dn++;const s=Math.min(n,14)*2+Math.min(up,dn)*3;if(n>=5&&up+dn>=2&&(!best||s>best.s))best={s,k,n};});
  if(best){const [c,r]=cr(best.k),x0=c*PTH_C,x1=(c+best.n)*PTH_C;F.duck={x:(x0+x1)/2,y:r*PTH_C+4,a:Math.max(2,Math.min(26,(x1-x0)/2-14)),t0:old?old.t0:pth&&pth.dig?performance.now():0};
    let lo=c,hi=c;while(S0.get(pthKey(lo-1,r))===2)lo--;while(S0.get(pthKey(hi+1,r))===2)hi++;F.reed.push([lo*PTH_C+5,r*PTH_C+4,1],[hi*PTH_C,r*PTH_C+10,3]);
    const far=[...deep].filter(k=>{const [a,b]=cr(k);return Math.abs(b-r)>=2&&a*PTH_C>x0-30&&a*PTH_C<x1+30;}).map(k=>{const [a,b]=cr(k);return [a*PTH_C+3,b*PTH_C+3];});
    if(far.length){const A=far.reduce((p,q)=>q[0]*.8+q[1]<p[0]*.8+p[1]?q:p),B=far.reduce((p,q)=>q[0]*.8+q[1]>p[0]*.8+p[1]?q:p);F.lily.push([...A,1]);if(Math.hypot(A[0]-B[0],A[1]-B[1])>24)F.lily.push([...B,0]);}}
  const fl=[];S0.forEach((t,k)=>{if(t===1)fl.push(k);});fl.sort((a,b)=>a-b);const n=Math.min(3,Math.floor(fl.length/18));
  for(let i=0;i<n;i++){const [c,r]=cr(fl[Math.floor((i+.5)*fl.length/n)]);F.fly.push([c*PTH_C+3,r*PTH_C-3,['#f4a7b9','#ffd23f','#fffdf7'][i]]);}
  return dgLf=F;}
function dgItems(t){const L=[],F=dgLife(),PC=(gsty().lawn||[])[2]||'#b8e0a8';
  if(pthDrag&&pthDrag.rdy&&!pthDrag.on&&pth&&pth.dig&&pthDrag.view===undefined){const [x,y]=pthAt(pthDrag.lx,pthDrag.ly),a=(Math.round(x/PTH_C)-3)*PTH_C,b=(Math.round(y/PTH_C)-3)*PTH_C;L.push({y:-60,d:()=>{R(a+6,b,24,36,PC==='#8fd17c'?'#b8e0a8':PC);R(a,b+6,36,24,PC==='#8fd17c'?'#b8e0a8':PC);}});}   /* the finger has rested: now it draws */
  /* marked: paler grass; just dug: open earth with a dark upper edge */
  dgQ.forEach(q=>q.cells.forEach(k=>{const x=(Math.floor(k/1000)-100)*PTH_C,y=k%1000*PTH_C;L.push({y:-60,d:()=>{R(x,y,6,6,PC==='#8fd17c'?'#b8e0a8':PC);}});}));
  dgOpen.forEach(q=>q.cells.forEach(k=>{const x=(Math.floor(k/1000)-100)*PTH_C,y=k%1000*PTH_C;L.push({y:-59,d:()=>{R(x,y,6,6,'#8a5a36');R(x,y,6,1,'#5a3420');R(x+k%4,y+3,2,1,'#6b4430');}});}));
  F.lily.forEach(([x,y,fl])=>L.push({y:-50,d:()=>{ell(x,y,4,1,'#3f8a3a');ell(x,y-1,3,1,'#5aa84a');R(x+1,y-2,2,2,'#4796a8');R(x-2,y-1,2,1,'#7cc46a');if(fl){R(x-2,y-3,4,2,'#f4a7c4');R(x-1,y-4,2,1,'#fcd3e2');R(x-1,y-3,2,1,'#ffe27a');}}}));   /* the garden pond's own lily pads and reeds */
  F.reed.forEach(([x,y,i])=>L.push({y,d:()=>drawReeds(x,y,i,t)}));
  if(F.duck){const D=F.duck,age=(performance.now()-D.t0)/1000,fall=Math.max(0,1-age/.7),x=D.x+Math.sin(t*.25)*D.a,dir=Math.cos(t*.25)>=0?1:-1,h=Math.round(fall*fall*70),b=Math.sin(t*2.2)>.3?1:0;
    L.push({y:-40,d:()=>{if(!h){R(Math.round(x)-6,D.y+1,12,1,'#86c9c9');R(Math.round(x-dir*13)-4,D.y+2,8,1,'#86c9c9');rdPut(dgBabyCv(),x-dir*13,D.y+1+(b?1:0),dir);}rdPut(dgDuckCv(),x,D.y+1-h-b,dir);}});}
  if(skyState().night<.3)F.fly.forEach(([x,y,c],i)=>{const q=t*.9+i*2.1,px=Math.round(x+Math.sin(q)*9),py=Math.round(y+Math.cos(q*1.6)*5),up=Math.floor(t*7+i)%3;L.push({y:y+30,d:()=>{if(up){R(px-1,py-1,1,3,c);R(px+1,py-1,1,3,c);}R(px,py,1,1,'#4a3830');if(!up)R(px,py-1,1,1,c);}});});
  if(dgBits.length)L.push({y:9000,d:()=>dgBits.forEach(b=>R(Math.round(b.x),Math.round(b.y),b.s,b.s,b.c))});
  if(dgMine())L.push({y:av.y+.3,d:()=>drawShovel(Math.round(av.x)+(dgQ.length||dgOpen.length?(av.dir||1)*8:9),Math.round(av.y+(dgBob>0?2:dgQ.length?-3:0)))});
  return L;}
window.__dig=()=>({left:dgQ.length+dgOpen.length,duck:!!dgLife().duck,fly:dgLife().fly.length,lily:dgLife().lily.length});
