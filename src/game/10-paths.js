/* ================= paths you lay yourself (Sisi, 16 Dec 2026: "Wege im Garten verschieben, löschen und hinzufügen") =================
   The sand paths are cells on a 6 px grid, saved in the coins row as pa (a list of numbers, (column+100)*1000+row), so
   visitors see your paths too. With no pa saved the garden shows the paths it always had (PTH_DEFAULT). holding a path (19 Dec 2026: no longer in "+ Add"):
   a bar with Undo and Done. A finger on grass draws path, a finger on path rubs it out (or hold a path in the garden). Paths are only ground: they never block anything, and never go into the pond. */
const PTH_ROUND=false,PTH_C=6,PTH_MAX=2500,PTH_HOLD=220;
const pthKey=(c,r)=>(c+100)*1000+r;
function pthRectCells(x0,y0,x1,y1,out){for(let c=Math.floor(x0/PTH_C);c*PTH_C<x1;c++)for(let r=Math.floor(y0/PTH_C);r*PTH_C<y1;r++){const cx=c*PTH_C+3,cy=r*PTH_C+3;if(cx>=x0&&cx<x1&&cy>=y0&&cy<y1)out.push(pthKey(c,r));}return out;}
/* the paths the garden always had: the gate down to the jetty, and on the farm the path down and its arm to the left */
const PTH_DEFAULT=(()=>{const L=[];pthRectCells(113,410,127,DOCK.y0+2,L);pthRectCells(111,602,129,701,L);pthRectCells(40,685,129,699,L);return [...new Set(L)];})();
function cleanPa(a){if(!Array.isArray(a))return null;const s=new Set();for(const v of a){const n=Math.floor(+v);if(Number.isFinite(n)&&n>=0&&n<1e6&&n%1000<400)s.add(n);if(s.size>=PTH_MAX)break;}return [...s];}
const pthHere=()=>{const w=hereW();return Array.isArray(w.pa)?w.pa:PTH_DEFAULT;};
/* draw every cell into the background: sand, a darker lip on the lower and right edges, soft outer corners, a few specks */
// The default academy walk is background art. Custom paths always take priority.
function daCourtWalk(){
  const stone=(x,y,w,h)=>{
    ell(x,y+1,w,h,'#25232c');ell(x,y,w,h,'#4a3830');
    ell(x,y-1,w-1,h-1,'#766764');R(x-w+3,y-h+1,2*w-6,1,'#b5aa93');
  };
  const x=FOUNT.x,y=FOUNT.y;
  for(let j=0;j<16;j++){
    const a=2*Math.PI*j/16;
    stone(x+Math.round(34*Math.cos(a)),y+Math.round(16*Math.sin(a)),6,3);
  }
  for(const [u,v] of [[61,166],[58,177],[67,188],[77,198],[81,209],[84,220],[89,231],[96,240]])
    stone(u,v,7,3);
  for(let j=0;j<12;j++){
    const v=y+26+j*11,u=x+Math.round(9*Math.sin(j*.56));
    stone(u,v,7,3);
  }
  for(const side of [-1,1]){
    const u=x+side*54;
    ell(u,y+4,15,4,'#10241a');
    for(const [dx,dy,r] of [[-8,0,6],[1,-1,8],[9,1,5]]){
      const a=u+dx*side;
      ell(a,y+dy,r,5,'#10241a');ell(a,y+dy-3,r,4,'#1f5a2e');
      ell(a-1,y+dy-5,r-2,2,'#386448');
    }
    daRose(u-7,y-4);daRose(u+4,y-2);
  }
  daCobbles(112,411,16,DOCK.y0-409);
  daCobbles(40,686,80,12);daCobbles(111,600,18,93);
}
function pthDraw(){const L=pthHere(),S0=new Set(L),has=(c,r)=>S0.has(pthKey(c,r)),PC=gsty().path,sand=PC?PC[0]:'#dab78c',lip=PC?PC[1]:'#caa476',spk=PC?PC[2]:'#d9c4a3';
  if(L===PTH_DEFAULT&&gsty().ground==='courtyard'){
    zhPave(112,413,16,DOCK.y0-413);
    zhPave(111,601,18,98);zhPave(40,686,71,13);return;
  }
  if(L===PTH_DEFAULT&&gsty().ground==='gothic')return daCourtWalk();
  /* the farm path between the beds (farmGarden, x 111 to 129) lies half a cell right of the grid: the three cells above it
     move their outer edges along, so it is one straight line (Sisi, 24 Dec 2026: "warum sieht mein weg da so off aus") */
  const trunk=r=>r>=100&&r<118&&has(18,r)&&has(19,r)&&has(20,r);
  for(const k of L){const c=Math.floor(k/1000)-100,r=k%1000,y=r*PTH_C,u=has(c,r-1),d=has(c,r+1),l=has(c-1,r),rt=has(c+1,r),
      tr=trunk(r),x=c*PTH_C+(tr&&c===18&&!l?3:0),e=(c+1)*PTH_C+(tr&&c===20&&!rt?3:0);
    R(x,y,e-x,PTH_C,sand);
    if(!d)R(x,y+PTH_C-1,e-x,1,lip);if(!rt)R(e-1,y,1,PTH_C,lip);
    const h=((c*73856093)^(r*19349663))>>>0;if(gsty().ground!=='gothic'||h%3===0)R(Math.min(x+1+h%4,e-3),y+1+(h>>>3)%4,1+(h>>>6)%2,1,(h>>>8)%3?lip:spk);
    {const gc=(gsty().lawn||['#8fd17c'])[0];if(!u&&!l)R(x,y,1,1,gc);if(!u&&!rt)R(e-1,y,1,1,gc);if(!d&&!l)R(x,y+PTH_C-1,1,1,gc);if(!d&&!rt)R(e-1,y+PTH_C-1,1,1,gc);}}
  /* rounder bends (Sisi, 16 Dec 2026): an empty cell with path on two sides that meet at a corner gets a sand wedge there,
     so a diagonal stroke reads as a curve instead of stairs */
  if(!PTH_ROUND)return;   /* off: Sisi, 16 Dec 2026 "Will keine runden Kurven" (the steps stay) */
  const done=new Set();
  for(const k of L){const c0=Math.floor(k/1000)-100,r0=k%1000;
    for(let dc=-1;dc<=1;dc++)for(let dr=-1;dr<=1;dr++){const c=c0+dc,r=r0+dr,e=pthKey(c,r);if(S0.has(e)||done.has(e))continue;done.add(e);
      const x=c*PTH_C,y=r*PTH_C;
      for(const [sx,sy] of [[-1,-1],[1,-1],[-1,1],[1,1]]){if(!has(c+sx,r)||!has(c,r+sy))continue;
        const ox=sx<0?x-1:x+PTH_C-1,oy=sy<0?y-1:y+PTH_C-1;
        for(let i=0;i<5;i++){const ry=oy+(sy<0?i:-i),w=5-i;R(sx<0?ox:ox-w+1,ry,w,1,sand);}}}}}
/* redraw the background when the paths you look at change (yours, or the host's when the visit's row arrives) */
let pthSig='';
function pthTick(){if(scene!=='garden')return;const L=pthHere(),s=L.length+':'+(L.length?L[0]+L[L.length-1]+L[L.length>>1]:0)+(L===PTH_DEFAULT?'d':'');if(s===pthSig)return;
  const first=!pthSig;pthSig=s;if(!first&&typeof drawBG==='function'&&bg.width)drawBG();}
/* ---------- laying paths ---------- */
let pth=null;   /* null, or {tool:'lay'|'erase'} */
let pthUndo=[],pthNew=false;   /* the paths before each of your last strokes (null = the garden's own); pthNew: the next change starts a stroke */
let pthDrag=null;   /* {pid,cx,cy,lx,ly,on,tm,ch} */
const pthBar=document.createElement('div');pthBar.id='pthBar';pthBar.hidden=true;document.body.appendChild(pthBar);
const PTH_ART={lay:['Path',P=>{P(2,2,12,12,'#dab78c');P(2,13,12,1,'#caa476');P(13,2,1,12,'#caa476');P(5,5,2,1,'#caa476');P(9,9,2,1,'#caa476');P(10,4,1,1,'#d9c4a3');P(4,10,1,1,'#d9c4a3');}],
  done:['Done',P=>{P(2,8,3,3,'#3c8a3a');P(4,10,3,3,'#3c8a3a');P(6,8,3,3,'#3c8a3a');P(8,6,3,3,'#3c8a3a');P(10,4,3,3,'#3c8a3a');P(12,2,2,3,'#3c8a3a');P(3,8,1,1,'#6bb35c');P(11,4,1,1,'#6bb35c');}],
  undo:['Undo',P=>{P(4,4,7,2,'#5b9bd5');P(11,5,2,2,'#5b9bd5');P(12,7,2,4,'#5b9bd5');P(10,11,3,2,'#5b9bd5');P(5,12,6,2,'#5b9bd5');P(1,4,3,2,'#5b9bd5');P(3,2,2,2,'#5b9bd5');P(3,6,2,2,'#5b9bd5');P(5,4,5,1,'#9fd4e8');}],
  erase:['Erase',P=>{P(2,2,12,12,'#8fd17c');P(2,13,12,1,'#6bb35c');P(4,6,2,2,'#6bb35c');P(10,4,2,2,'#6bb35c');P(8,10,2,2,'#6bb35c');P(7,3,1,3,'#3c8a3a');P(11,9,1,3,'#3c8a3a');}]};
function pthStart(){if(scene!=='garden'||visiting||!myId)return;if(arr)arrStop();pth={tool:'lay'};document.body.classList.add('pathing');pthPaint();}
function pthStop(){pth=null;pthDrag=null;pthBar.hidden=true;document.body.classList.remove('pathing');}
function pthPaint(){if(!pth){pthBar.hidden=true;return;}pthBar.hidden=false;pthBar.textContent='';const row=document.createElement('div');row.className='pthT';
  [].forEach(k=>{const b=document.createElement('button');b.type='button';b.className='acell'+(pth.tool===k?' on':'');b.setAttribute('aria-label',PTH_ART[k][0]);
    const i=document.createElement('img');i.src=hudSticker(PTH_ART[k][1]);i.alt='';const t=document.createElement('b');t.textContent=PTH_ART[k][0];b.append(i,t);
    b.onclick=e=>{e.stopPropagation();pth.tool=k;buzz('tap');pthPaint();};row.appendChild(b);});
  {const u=document.createElement('button');u.type='button';u.className='acell'+(pthUndo.length?'':' off');u.setAttribute('aria-label','Undo');const ui=document.createElement('img');ui.src=hudSticker(PTH_ART.undo[1]);ui.alt='';
    const ut=document.createElement('b');ut.textContent='Undo';u.append(ui,ut);u.onclick=e=>{e.stopPropagation();pthUndoGo();};row.appendChild(u);}
  const x=document.createElement('button');x.type='button';x.className='acell';x.setAttribute('aria-label','Done');const xi=document.createElement('img');xi.src=hudSticker(PTH_ART.done[1]);xi.alt='';
  const xt=document.createElement('b');xt.textContent='Done';x.append(xi,xt);x.onclick=e=>{e.stopPropagation();buzz('tap');pthStop();};row.appendChild(x);
  pthBar.append(row);}
/* Undo: back to how the paths were before your last stroke */
function pthUndoGo(){if(!pthUndo.length){buzz('tap');return;}const p=pthUndo.pop(),w=wallet();if(p)w.pa=p;else delete w.pa;saveWallet();drawBG();pthSig='';pthTick();try{Sfx.lift();}catch(e){}buzz('tap');pthPaint();}
/* a brush of 2 x 2 cells round the finger; no sand in the pond */
function pthBrush(x,y,on){const w=wallet(),L=Array.isArray(w.pa)?w.pa.slice():PTH_DEFAULT.slice(),S0=new Set(L),c0=Math.round(x/PTH_C)-1,r0=Math.round(y/PTH_C)-1;let ch=false;
  for(let c=c0;c<c0+2;c++)for(let r=r0;r<r0+2;r++){const k=pthKey(c,r),cx=c*PTH_C+3,cy=r*PTH_C+3;
    if(on){if(S0.has(k)||S0.size>=PTH_MAX||inPond(cx,cy,3)||cy<150||cy>WORLD_H-2||cx<-OX||cx>CW+OX)continue;S0.add(k);ch=true;}
    else if(S0.has(k)){S0.delete(k);ch=true;}}
  if(ch&&pthNew){pthNew=false;pthUndo.push(Array.isArray(w.pa)?w.pa.slice():null);if(pthUndo.length>30)pthUndo.shift();if(pth)pthPaint();}
  if(ch){w.pa=[...S0];drawBG();pthSig='';pthTick();}return ch;}
/* one gesture, no switching (Sisi, 16 Dec 2026: "so easy to understand wie möglich"): a finger that starts on grass lays
   path, a finger that starts on path takes it away; a tap does one piece, a drag a whole stretch. Near the top or bottom
   edge the view scrolls on its own while you draw. */
const pthOnCell=(x,y)=>{const L=new Set(pthHere()),c0=Math.round(x/PTH_C)-1,r0=Math.round(y/PTH_C)-1;for(let c=c0;c<c0+2;c++)for(let r=r0;r<r0+2;r++)if(L.has(pthKey(c,r)))return true;return false;};
const pthAt=(cx,cy)=>[cx/S-VX,cy/S+camR-OY];
function pthDown(e){if(!pth||!e.isPrimary)return false;pthNew=true;const [x,y]=pthAt(e.clientX,e.clientY);
  pthDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,lx:e.clientX,ly:e.clientY,on:false,ch:false,lay:!pthOnCell(x,y),auto:null};pth.tool=pthDrag.lay?'lay':'erase';
  try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
function pthStroke(d,px,py){const n=Math.max(1,Math.ceil(Math.hypot(d.lx-px,d.ly-py)/(PTH_C*S/2)));   /* fill the gaps of a fast stroke */
  for(let i=1;i<=n;i++){const [x,y]=pthAt(px+(d.lx-px)*i/n,py+(d.ly-py)*i/n);if(pthBrush(x,y,d.lay)){if(!d.ch||i===n)try{Sfx.tick(.2);}catch(er){}d.ch=true;}}}
function pthAutoScroll(d){clearInterval(d.auto);d.auto=null;const m=70,v=d.ly<m?-1:d.ly>innerHeight-m?1:0;if(!v)return;
  d.auto=setInterval(()=>{if(pthDrag!==d){clearInterval(d.auto);return;}scrollSetY(scrollGetY()+v*3);const [x,y]=pthAt(d.lx,d.ly);if(pthBrush(x,y,d.lay))d.ch=true;},40);}
cvs.addEventListener('pointermove',e=>{const d=pthDrag;if(!d||d.pid!==e.pointerId)return;const px=d.lx,py=d.ly;d.lx=e.clientX;d.ly=e.clientY;
  if(!d.on){if(Math.hypot(d.lx-d.cx,d.ly-d.cy)<5)return;d.on=true;pthStroke(d,d.cx,d.cy);}
  pthStroke(d,px,py);pthAutoScroll(d);});
function pthUp(e){const d=pthDrag;if(!d||d.pid!==e.pointerId)return;clearInterval(d.auto);pthDrag=null;
  if(!d.on&&pth){const [x,y]=pthAt(d.cx,d.cy);if(pthBrush(x,y,d.lay)){d.ch=true;try{Sfx.drop();}catch(er){}buzz('tap');}}   /* a tap: one piece */
  if(d.ch)saveWallet();}
cvs.addEventListener('pointerup',pthUp);cvs.addEventListener('pointercancel',pthUp);
/* hold a path in your own garden (about half a second, not moving) and you are straight in path mode */
let pthHold=null;
function pthHoldDown(e){if(pth||scene!=='garden'||visiting||!myId||!e.isPrimary)return;const [x,y]=pthAt(e.clientX,e.clientY);if(!pthOnCell(x,y)||peerAt(x,y))return;
  const h=pthHold={pid:e.pointerId,cx:e.clientX,cy:e.clientY,lx:e.clientX,ly:e.clientY};
  h.tm=setTimeout(()=>{if(pthHold!==h||Math.hypot(h.lx-h.cx,h.ly-h.cy)>6||scene!=='garden')return;pthHold=null;travelTouch=null;browseY=null;av.target=null;buzzNow('tap');pthStart();},520);}
cvs.addEventListener('pointermove',e=>{const h=pthHold;if(!h||h.pid!==e.pointerId)return;h.lx=e.clientX;h.ly=e.clientY;if(Math.hypot(h.lx-h.cx,h.ly-h.cy)>6){clearTimeout(h.tm);pthHold=null;}});
cvs.addEventListener('pointerup',e=>{const h=pthHold;if(h&&h.pid===e.pointerId){clearTimeout(h.tm);pthHold=null;}});
/* no Paths in + Add (Sisi, 19 Dec 2026): hold a path in your garden to lay, lift or move paths */
window.__paths={start:()=>pthStart(),stop:()=>pthStop(),on:()=>!!pth,tool:k=>{if(pth){pth.tool=k;pthPaint();}},
  undo:()=>pthUndoGo(),brush:(x,y,on)=>{pthNew=true;const ch=pthBrush(x,y,on!==false);if(ch)saveWallet();return ch;},has:(x,y)=>pthHere().includes(pthKey(Math.floor(x/PTH_C),Math.floor(y/PTH_C))),
  n:()=>pthHere().length,saved:()=>Array.isArray(wallet().pa)};
