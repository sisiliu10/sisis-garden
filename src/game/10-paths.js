/* ================= paths you lay yourself (Sisi, 16 Dec 2026: "Wege im Garten verschieben, löschen und hinzufügen") =================
   The sand paths are cells on a 6 px grid, saved in the coins row as pa (a list of numbers, (column+100)*1000+row), so
   visitors see your paths too. With no pa saved the garden shows the paths it always had (PTH_DEFAULT). holding a path (19 Dec 2026: no longer in "+ Add"):
   a bar with Undo and Done. A finger on grass draws path, a finger on path rubs it out (or hold a path in the garden). Paths are only ground: they never block anything, and never go into the pond. */
const PTH_ROUND=false,PTH_C=6,PTH_MAX=2500,PTH_HOLD=220,PTH_REST=280,PTH_BLK=3;   /* the shovel lays whole tiles of 3 x 3 cells on a fixed grid (Sisi, 26 Dec 2026: "nicht so kleinteilig") */
const pthTile=(x,y)=>[Math.floor(x/PTH_C/PTH_BLK)*PTH_BLK,Math.floor(y/PTH_C/PTH_BLK)*PTH_BLK];
const pthKey=(c,r)=>(c+100)*1000+r;
function pthRectCells(x0,y0,x1,y1,out){for(let c=Math.floor(x0/PTH_C);c*PTH_C<x1;c++)for(let r=Math.floor(y0/PTH_C);r*PTH_C<y1;r++){const cx=c*PTH_C+3,cy=r*PTH_C+3;if(cx>=x0&&cx<x1&&cy>=y0&&cy<y1)out.push(pthKey(c,r));}return out;}
/* the paths the garden always had: the gate down to the jetty, and on the farm the path down and its arm to the left */
const PTH_DEFAULT=(()=>{const L=[];pthRectCells(113,410,127,DOCK.y0+2,L);pthRectCells(111,602,129,701,L);pthRectCells(40,685,129,699,L);return [...new Set(L)];})();
function cleanPa(a){if(!Array.isArray(a))return null;const s=new Set();for(const v of a){const n=Math.floor(+v);if(Number.isFinite(n)&&n>=0&&n<1e6&&n%1000<400)s.add(n);if(s.size>=PTH_MAX)break;}return s.size?[...s]:null;}   /* an empty list = never touched (the server row always has one); all paths rubbed out is saved as [0], a cell far outside */
/* ---------- the ground you reshape with the shovel (Sisi, 25 Dec 2026: "Yes" to all four; a wish of a friend) ----------
   Flowers, water and wood on the same cells, saved in the coins row as gr: kind*1000000 + pthKey. A cell is one thing only:
   grass, path (pa) or one of these. All of it is only ground: it blocks nothing and lies under everything that stands or
   grows there. Colours come from the garden style. */
const GR_KIND={f:1,w:2,b:3},GR_MAX=3000;
function cleanGr(a){if(!Array.isArray(a))return null;const m=new Map();for(const v of a){const n=Math.floor(+v),k=n%1e6;if(n>=1e6&&n<4e6&&k%1000<400)m.set(k,n);if(m.size>=GR_MAX)break;}return [...m.values()];}
let grMemo={a:null,m:new Map()};
function grMap(){const a=hereW().gr||null;if(grMemo.a!==a)grMemo={a,m:new Map((a||[]).map(n=>[n%1e6,Math.floor(n/1e6)]))};return grMemo.m;}
const grAt=(x,y)=>grMap().get(pthKey(Math.floor(x/PTH_C),Math.floor(y/PTH_C)))||0;
/* the soft shape of water and flowers (Sisi, 26 Dec 2026: "die Form ist weird"): the cells are blurred into each other and cut where they
   are half full, so a line of the finger becomes a bank without stairs. Paths and boards keep their straight steps ("Will keine runden Kurven").
   Returns the shape as cells with 36 pixels each; other ground and paths touching it count as full, so it ends flush. */
function grSoft(M,paths,t,ring){const own=k=>M.get(k)===t,oth=k=>!own(k)&&(M.has(k)||paths.has(k)),v=k=>own(k)||oth(k)&&(own(k+1)||own(k-1)||own(k+1000)||own(k-1000))?1:0,memo=new Map(),B=k=>{let s=memo.get(k);if(s===undefined){s=0;for(let a=-2;a<=2;a++)for(let b=-2;b<=2;b++)s+=(3-Math.abs(a))*(3-Math.abs(b))*v(k+a*1000+b);s/=81;memo.set(k,s);}return s;};
  const C=new Set();M.forEach((q,k)=>{if(q===t)for(const o of ring?[0,1,-1,1000,-1000,1001,999,-1001,-999]:[0,1,-1,1000,-1000])if(!oth(k+o))C.add(k+o);});
  const S=new Map();C.forEach(k=>{if([0,1,-1,1000,-1000,1001,999,-1001,-999].every(o=>B(k+o)>.44)){S.set(k,1);return;}
    const m=new Uint8Array(36);for(let j=0;j<6;j++)for(let i=0;i<6;i++){const sx=i<3?-1:1,sy=j<3?-1:1,a=Math.abs(i-2.5)/6,b=Math.abs(j-2.5)/6;
      const f=(B(k)*(1-a)+B(k+sx*1000)*a)*(1-b)+(B(k+sy)*(1-a)+B(k+sx*1000+sy)*a)*b;m[j*6+i]=f>=.44?1:ring&&f>=.28?2:0;}S.set(k,m);});   /* 2 = just outside (the greener rim round water) */
  return {S,at:(x,y)=>{const k=pthKey(Math.floor(x/6),Math.floor(y/6)),m=S.get(k);return m===undefined?oth(k):m===1||m[(y-Math.floor(y/6)*6)*6+x-Math.floor(x/6)*6]===1;}};}
/* a bed of flowers (Sisi, 26 Dec 2026: "Blumen Boden sollte schöner aussehen", then "sieht nicht schön aus" to three beds of tiny dots): few,
   big blossoms drawn by hand, each with its own dark rim, stem and leaves, three to a tile; tulips and daisies in groups (no purple: Sisi) */
const GR_FLW={
T:[['.d.d.d.','dPdPdPd','dLPPPDd','dLPPPDd','dLPPPDd','.dPPDd.','..ddd..'],{d:'#c65f7b',P:'#f4a7b9',L:'#fbd3dc',D:'#e8829b'}],
M:[['..oo.oo..','.oWWoWWo.','oWWWWWWWo','oWWYYYWWo','.ooYYyoo.','oWWYyyWWo','oWWWWWWSo','.oWSoWSo.','..oo.oo..'],{o:'#a9b4bd',W:'#fffdf7',S:'#d9dfe2',Y:'#ffd23f',y:'#f0a030'}]};
const grHash=(a,b)=>{let h=Math.imul(a+911,374761393)^Math.imul(b+77,668265263);h=Math.imul(h^(h>>>13),1274126177);return (h^(h>>>16))>>>0;};
function grBloom([m,c],x,y){const w=m[0].length;x-=w>>1;m.forEach((r,j)=>{for(let i=0;i<w;){let n=i;while(n<w&&r[n]===r[i])n++;if(c[r[i]])R(x+i,y+j,n-i,1,c[r[i]]);i=n;}});}
function grFlowers(M){const is=(x,y)=>M.get(pthKey(Math.floor(x/PTH_C),Math.floor(y/PTH_C)))===1,T=new Set(),F=[],n=PTH_BLK*PTH_C;
  M.forEach((t,k)=>{if(t===1)T.add(Math.floor((Math.floor(k/1000)-100)/PTH_BLK)+','+Math.floor(k%1000/PTH_BLK));});
  T.forEach(s=>{const [a,b]=s.split(',').map(Number),h=grHash(a,b),v=Math.sin(a*.9+b*.5+2)+Math.sin(b*.8-a*.35),k=v>0?'T':'M';
    [[4,8],[13,6],[9,15]].forEach(([i,j],q)=>{const x=a*n+(h&1?17-i:i)+((h>>>(4+q))&1),y=b*n+j;if(is(x,y))F.push([x,y,k,(h>>>(8+q))&1]);});});
  F.sort((p,q)=>p[1]-q[1]).forEach(([x,y,k,t])=>{const top=y-9-t,D='#2f7a3a',E='#4f9e43';   /* stem, a dark leaf and a light one, the blossom over it */
    R(x,top+5,1,y-top-3,D);R(x-3,y-3,1,2,D);R(x-2,y-2,1,3,D);R(x-1,y,1,2,D);R(x-4,y-5,1,2,E);R(x-3,y-4,1,1,E);
    R(x+3,y-4,1,3,E);R(x+2,y-2,1,3,E);R(x+1,y,1,2,E);R(x+4,y-5,1,2,E);grBloom(GR_FLW[k],x,top);});}
function grDraw(paths,M){if(!M.size)return;const T=gsty(),L=T.lawn||['#7dc46c','#5f9a50','#8fd17c'],pc=T.path||['#dab78c','#caa476','#d9c4a3'],dark=T.npond||T.ground==='gothic',zh=T.ground==='courtyard',
    /* water like the garden's own pond (drawPondBG, 10-fish.js; Sisi, 26 Dec 2026: "zum bisherigen Stil des Gartens passen"): rim, earth bank, water, two lighter depths, light line at the front */
    W=zh?['#679a42','#b5976c','#52a3b4','#6fbcc6','#8accd0','#c4ecea']:T.npond?['#1d1a22','#5cf5ff','#3d8a9c','#4796a8','#52a3b4','#86c9c9']:[gsIsTheme(T.ground)||T.ground==='savanna'?L[1]:'#82b05a',T.ground==='savanna'?pc[1]:'#a06c48','#3d8a9c','#4796a8','#52a3b4','#86c9c9']; /*palette:off*/
  const cell=(k,t)=>{const c=Math.floor(k/1000)-100,r=k%1000,x=c*PTH_C,y=r*PTH_C,is=(a,b)=>M.get(pthKey(a,b))===t,any=(a,b)=>M.has(pthKey(a,b))||paths.has(pthKey(a,b)),
      u=is(c,r-1),d=is(c,r+1),l=is(c-1,r),rt=is(c+1,r),h=((c*73856093)^(r*19349663))>>>0;
    if(t===1)return;   /* grFlowers */
    if(t===2){if(u&&d&&l&&rt&&h%5===0)R(x+(h>>>9)%2,y+2+(h>>>4)%3,3,1,'#7cc0cc');return;}   /* glints */
    for(let j=0;j<6;j++){const q=(y+j)%4;R(x,y+j,6,1,q===0?'#d39a5e':q===3?'#8a5a36':'#b9854f');}   /* planks like the jetty's, one rhythm over all cells */
    if(h%3===0){const j=(5-y%4)%4;R(x+1+(h>>>4)%3,y+j,2,1,'#a8744a');}
    if(!l)R(x,y,1,6,'#6a4228');if(!rt)R(x+5,y,1,6,'#6a4228');if(!d)R(x,y+5,6,1,'#6a4228');
    const U=any(c,r-1),D=any(c,r+1),A=any(c-1,r),B=any(c+1,r),g0=L[0];   /* stepped corners where it meets grass */
    if(!U&&!A){R(x,y,2,1,g0);R(x,y+1,1,1,g0);}if(!U&&!B){R(x+4,y,2,1,g0);R(x+5,y+1,1,1,g0);}if(!D&&!A){R(x,y+5,2,1,g0);R(x,y+4,1,1,g0);}if(!D&&!B){R(x+4,y+5,2,1,g0);R(x+5,y+4,1,1,g0);}};
  const soft=(F,col)=>F.S.forEach((m,k)=>{const x=(Math.floor(k/1000)-100)*6,y=k%1000*6;if(m===1){R(x,y,6,6,col(1));return;}
    for(let j=0;j<6;j++)for(let i=0,p=null,i0=0;i<=6;i++){const v=i<6?m[j*6+i]:0,c=v?col(v,F.at,x+i,y+j):null;if(c!==p){if(p)R(x+i0,y+j,i-i0,1,p);p=c;i0=i;}}});
  soft(grSoft(M,paths,1),()=>dark?'#1f5a2e':T.lawn?L[1]:L[0]);   /* in the usual garden the plain lawn: the flowers stand right in the meadow, no slab under them */
  soft(grSoft(M,paths,2,true),(v,at,x,y)=>v===2?W[0]:!at?W[2]:!at(x,y-1)?W[1]:!at(x,y-2)||!at(x,y-3)&&at(x-3,y)&&at(x+3,y)?W[1]:!at(x,y+1)?W[5]:W[2]);
  /* the lighter middle: the same shape two cells further in, then once more */
  const none=new Set();let D=M;for(const c of [W[3],W[4]]){const N=new Map();D.forEach((t,k)=>{if(t===2&&[1,-1,1000,-1000,1001,999,-1001,-999].every(o=>D.get(k+o)===2||D===M&&(M.has(k+o)||paths.has(k+o))))N.set(k,2);});if(!N.size)break;soft(grSoft(N,none,2),()=>c);D=N;}
  for(const [k,t] of M)cell(k,t);
  grFlowers(M);}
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
function pthDraw(){const [L,M]=dgShown(),S0=new Set(L),has=(c,r)=>S0.has(pthKey(c,r)),PC=gsty().path,sand=PC?PC[0]:'#dab78c',lip=PC?PC[1]:'#caa476',spk=PC?PC[2]:'#d9c4a3',free=(c,r)=>!M.has(pthKey(c,r));
  grDraw(S0,M);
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
    {const gc=(gsty().lawn||['#8fd17c'])[0],fu=!u&&free(c,r-1),fd=!d&&free(c,r+1),fl=!l&&free(c-1,r),fr=!rt&&free(c+1,r);if(fu&&fl)R(x,y,1,1,gc);if(fu&&fr)R(e-1,y,1,1,gc);if(fd&&fl)R(x,y+PTH_C-1,1,1,gc);if(fd&&fr)R(e-1,y+PTH_C-1,1,1,gc);}}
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
let pthSeen=null;
function pthTick(){if(pth&&(scene!=='garden'||visiting))pthStop();if(scene!=='garden')return;const L=pthHere(),G=hereW().gr||null;if(pthSeen&&pthSeen[0]===L&&pthSeen[1]===G&&pthSeen[2]===dgVer)return;
  const first=!pthSeen;pthSeen=[L,G,dgVer];if((!first||G)&&typeof drawBG==='function'&&bg.width)drawBG();}
/* ---------- laying paths ---------- */
let pth=null;   /* null, or {tool:'lay'|'erase'}; with the shovel {dig:true, tool:'p' path, 'f' flowers, 'w' water, 'b' wood, 'g' grass, 'm' move the view} */
let pthUndo=[],pthNew=false;   /* the paths before each of your last strokes (null = the garden's own); pthNew: the next change starts a stroke */
let pthDrag=null;   /* {pid,cx,cy,lx,ly,on,tm,ch} */
const pthBar=document.createElement('div');pthBar.id='pthBar';pthBar.hidden=true;document.body.appendChild(pthBar);
/* the shovel's grounds along the bottom, where the four places usually are */
const pthPal=document.createElement('div');pthPal.id='pthPal';pthPal.hidden=true;document.body.appendChild(pthPal);
const PTH_ART={lay:['Path',P=>{P(2,2,12,12,'#dab78c');P(2,13,12,1,'#caa476');P(13,2,1,12,'#caa476');P(5,5,2,1,'#caa476');P(9,9,2,1,'#caa476');P(10,4,1,1,'#d9c4a3');P(4,10,1,1,'#d9c4a3');}],
  done:['Done',P=>{P(2,8,3,3,'#3c8a3a');P(4,10,3,3,'#3c8a3a');P(6,8,3,3,'#3c8a3a');P(8,6,3,3,'#3c8a3a');P(10,4,3,3,'#3c8a3a');P(12,2,2,3,'#3c8a3a');P(3,8,1,1,'#6bb35c');P(11,4,1,1,'#6bb35c');}],
  undo:['Undo',P=>{P(4,4,7,2,'#5b9bd5');P(11,5,2,2,'#5b9bd5');P(12,7,2,4,'#5b9bd5');P(10,11,3,2,'#5b9bd5');P(5,12,6,2,'#5b9bd5');P(1,4,3,2,'#5b9bd5');P(3,2,2,2,'#5b9bd5');P(3,6,2,2,'#5b9bd5');P(5,4,5,1,'#9fd4e8');}],
  erase:['Erase',P=>{P(2,2,12,12,'#8fd17c');P(2,13,12,1,'#6bb35c');P(4,6,2,2,'#6bb35c');P(10,4,2,2,'#6bb35c');P(8,10,2,2,'#6bb35c');P(7,3,1,3,'#3c8a3a');P(11,9,1,3,'#3c8a3a');}]};
Object.assign(PTH_ART,{p:['Path',PTH_ART.lay[1]],g:['Grass',PTH_ART.erase[1]],
  f:['Flowers',P=>{P(2,2,12,12,'#4f9e43');P(2,13,12,1,'#3f8f3f');P(3,9,1,1,'#5fae4e');P(12,8,1,1,'#5fae4e');P(7,4,1,1,'#5fae4e');[[3,3,'#f4a7b9','#e8829b'],[9,3,'#fffdf7','#ffd23f'],[3,9,'#fffdf7','#ffd23f'],[9,9,'#f4a7b9','#e8829b']].forEach(([x,y,a,b])=>{P(x+1,y,2,4,a);P(x,y+1,4,2,a);P(x+1,y+2,2,1,b);});}],
  w:['Water',P=>{P(2,2,12,12,'#3d8a9c');P(2,2,12,2,'#a06c48');P(4,6,8,6,'#4796a8');P(5,7,3,1,'#7cc0cc');P(8,10,3,1,'#7cc0cc');P(2,13,12,1,'#86c9c9');}],
  b:['Wood',P=>{for(let i=0;i<3;i++){P(2,2+i*4,12,4,'#b9854f');P(2,2+i*4,12,1,'#d39a5e');P(2,5+i*4,12,1,'#8a5a36');}P(5,4,2,1,'#a8744a');P(9,8,2,1,'#a8744a');P(4,12,2,1,'#a8744a');}],
  m:['Move',P=>{const C='#fffdf7',D='#cfd6da';P(7,1,2,14,C);P(6,2,4,1,C);P(5,3,6,1,C);P(6,13,4,1,C);P(5,12,6,1,D);P(8,4,1,8,D);}]});
/* the shovel stands in the grass beside the mailbox; tap it to reshape the ground (dig), hold and drag it like any bought thing */
const SHOV={x:112,y:173};
const shovAt=(x,y)=>hereOwns('shov')&&Math.abs(x-SHOV.x)<9&&y>SHOV.y-24&&y<SHOV.y+5;
function shovTap(x,y){if(visiting||!myId||!shovAt(x,y))return false;av.target=null;av.run=false;buzz('tap');try{Sfx.lift();}catch(e){}pthStart(true);return true;}
/* the shovel (redrawn 26 Dec 2026, Sisi: "Schaufel schöner machen"): round red grip like the cottage's roof, wooden shaft, light steel blade;
   held = in your hands or in the catalogue (the whole blade), else it stands in a little heap of earth */
const SHOV_PX=['..ooooo..','.oLRRRDo.','oLo...oRo','oRo...oDo','.oRooRDo.','..oRRDo..','...owo...','...owo...','...owo...','...owo...','...owo...','...owo...','ppppppppp','pHHSpSMSp','pHMMSMMSp','pHMMSMMSp','pHMMMMMSp','pHMMMMMSp','pHMMMMSSp','.pHMMMSp.','..pMMSp..','...ppp...'],
  SHOV_C={o:'#5a3420',L:'#f4a7b9',R:'#e9506a',D:'#c23a52',w:'#d39a5e',p:'#4a5568',H:'#fffdf7',M:'#d9dfe2',S:'#a9b4bd'};
function drawShovel(x,y,held){if(held){grBloom([SHOV_PX,SHOV_C],x,y-21);return;}
  R(x-7,y+1,15,2,'#5f9a50');grBloom([SHOV_PX.slice(0,19),SHOV_C],x,y-18);
  R(x-5,y-1,11,1,'#6b4430');R(x-6,y,13,2,'#6b4430');R(x-3,y-1,6,1,'#a06c48');R(x-5,y,11,1,'#8a5a36');R(x+2,y,2,1,'#a06c48');R(x-2,y+1,2,1,'#8a5a36');R(x-7,y,1,2,'#4f9e43');R(x+7,y-1,1,3,'#4f9e43');}
function pthStart(dig){if(scene!=='garden'||visiting||!myId)return;if(arr)arrStop();dig=!!dig||owns('shov');pth=dig?{dig:true,tool:'m'}:{tool:'lay'};if(dig){browseY=camY;pthUndo=[];}
  document.body.classList.add('pathing');document.body.classList.toggle('digging',dig);pthPaint();}
function pthStop(){pth=null;dgFlush();pthDrag=null;pthBar.hidden=true;document.body.classList.remove('pathing','digging');pthPal.hidden=true;}
addEventListener('keydown',e=>{if(e.key==='Escape'&&pth&&!document.querySelector('.modal.show'))pthStop();});
function pthPaint(){if(!pth){pthBar.hidden=true;return;}pthBar.hidden=false;pthBar.textContent='';const row=document.createElement('div');row.className='pthT';
  const pick=(k,to)=>{const b=document.createElement('button');b.type='button';b.className='acell'+(pth.tool===k?' on':'');b.setAttribute('aria-label',PTH_ART[k][0]);b.setAttribute('aria-pressed',pth.tool===k);
    const i=document.createElement('img');i.src=hudSticker(PTH_ART[k][1]);i.alt='';const t=document.createElement('b');t.textContent=PTH_ART[k][0];b.append(i,t);
    b.onclick=e=>{e.stopPropagation();pth.tool=k;buzz('tap');pthPaint();};to.appendChild(b);};
  pthPal.hidden=!pth.dig;pthPal.textContent='';if(pth.dig)['p','f','w','b','g','m'].forEach(k=>pick(k,pthPal));
  {const u=document.createElement('button');u.type='button';u.className='acell'+(pthUndo.length?'':' off');u.setAttribute('aria-label','Undo');const ui=document.createElement('img');ui.src=hudSticker(PTH_ART.undo[1]);ui.alt='';
    const ut=document.createElement('b');ut.textContent='Undo';u.append(ui,ut);u.onclick=e=>{e.stopPropagation();pthUndoGo();};row.appendChild(u);}
  const x=document.createElement('button');x.type='button';x.className='acell';x.setAttribute('aria-label','Done');const xi=document.createElement('img');xi.src=hudSticker(PTH_ART.done[1]);xi.alt='';
  const xt=document.createElement('b');xt.textContent='Done';x.append(xi,xt);x.onclick=e=>{e.stopPropagation();buzz('tap');pthStop();};row.appendChild(x);
  pthBar.append(row);}
/* Undo: back to how the paths were before your last stroke */
const pthSnap=()=>{const w=wallet();return {pa:w.pa||null,gr:w.gr||null};};
function pthSave(){const w=wallet();w.gd=(w.gd||0)+1;saveWallet();}   /* gd: the ground changed on this device and is not on the server yet (walMerge) */
function pthUndoGo(){if(!pthUndo.length){buzz('tap');return;}const p=pthUndo.pop(),w=wallet();if(p.pa)w.pa=p.pa;else delete w.pa;w.gr=p.gr||[];dgFlush();pthSave();try{Sfx.lift();}catch(e){}buzz('tap');pthPaint();}
/* a brush of 2 x 2 cells round the finger (the shovel: the whole tile under it); nothing in the pond. kind: 'p' path, 'f', 'w', 'b', or 'g' back to grass */
function pthBrush(x,y,kind){kind=kind===true?'p':kind||'g';const w=wallet(),big=!!pth&&!!pth.dig,[c0,r0]=big?pthTile(x,y):[Math.round(x/PTH_C)-1,Math.round(y/PTH_C)-1],bn=big?PTH_BLK:2,t=GR_KIND[kind]||0;let P=null,G=null;const ch=[];   /* copies, made only when a cell changes */
  const pa=()=>P||Array.isArray(w.pa)&&w.pa||PTH_DEFAULT,had=pthSnap();
  for(let c=c0;c<c0+bn;c++)for(let r=r0;r<r0+bn;r++){const k=pthKey(c,r),cx=c*PTH_C+3,cy=r*PTH_C+3,on=pa().includes(k),g0=(G||grMap()).get(k)||0;
    if(kind!=='g'&&(inPond(cx,cy,3)||cy<150||cy>WORLD_H-2||cx<-OX||cx>CW+OX))continue;
    if(kind==='p'?on:t?g0===t:!on&&!g0)continue;
    if(kind==='p'&&pa().length>=PTH_MAX||t&&!g0&&(G||grMap()).size>=GR_MAX)continue;
    ch.push([k,on,g0]);if(kind==='p')P=pa().concat(k);else if(on)P=pa().filter(v=>v!==k);
    if(g0!==t){G=G||new Map(grMap());if(t)G.set(k,t);else G.delete(k);}}
  if(!P&&!G)return false;
  if(pthNew){pthNew=false;pthUndo.push(had);if(pthUndo.length>30)pthUndo.shift();if(pth)pthPaint();}
  if(P)w.pa=P.length?P:[0];if(G)w.gr=[...G].map(([k,v])=>v*1e6+k);
  dgAdd(ch,kind);if(pthDrag&&pthDrag.cells)ch.forEach(c=>pthDrag.cells.add(c[0]));return true;}
/* one gesture, no switching (Sisi, 16 Dec 2026: "so easy to understand wie möglich"): a finger that starts on grass lays
   path, a finger that starts on path takes it away; a tap does one piece, a drag a whole stretch. Near the top or bottom
   edge the view scrolls on its own while you draw. */
const pthOnCell=(x,y)=>{const L=new Set(pthHere()),c0=Math.round(x/PTH_C)-1,r0=Math.round(y/PTH_C)-1;for(let c=c0;c<c0+2;c++)for(let r=r0;r<r0+2;r++)if(L.has(pthKey(c,r)))return true;return false;};
const pthAt=(cx,cy)=>[cx/S-VX,cy/S+camR-OY];
function pthDown(e){if(!pth||!e.isPrimary)return false;
  if(pth.tool==='m'){pthDrag={pid:e.pointerId,ly:e.clientY,view:scrollGetY()};try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
  pthNew=true;const [x,y]=pthAt(e.clientX,e.clientY);
  pthDrag={pid:e.pointerId,t0:performance.now(),cx:e.clientX,cy:e.clientY,lx:e.clientX,ly:e.clientY,on:false,ch:false,lay:pth.dig?pth.tool:!pthOnCell(x,y),auto:null,cells:new Set(),a:null,b:null,len:0};if(!pth.dig)pth.tool=pthDrag.lay?'lay':'erase';
  /* a finger must rest a moment before it draws; a swipe only moves the view, whatever ground is picked (Sisi, 26 Dec 2026: "man malt zu schnell aus Versehen was"). A mouse draws at once. */
  if(pth.dig){const d=pthDrag;d.rdy=e.pointerType==='mouse';d.view0=scrollGetY();if(!d.rdy)d.tm=setTimeout(()=>{if(pthDrag!==d||d.view!==undefined)return;d.rdy=true;d.cx=d.lx;d.cy=d.ly;buzzLive('tap');try{Sfx.tick(.2);}catch(er){}},PTH_REST);}
  try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
/* two fingers move the view instead of painting; the little the first finger has just painted goes away again */
function pthTwo(){const d=pthDrag;if(!d||!pth.dig||d.view!==undefined)return;clearInterval(d.auto);
  if(d.ch&&performance.now()-d.t0<400&&!pthNew&&pthUndo.length){const p=pthUndo.pop(),w=wallet();if(p.pa)w.pa=p.pa;else delete w.pa;w.gr=p.gr||[];dgFlush();pthPaint();}
  else if(d.ch)pthSave();
  d.ch=false;d.view=scrollGetY();}
function pthStroke(d,px,py){const n=Math.max(1,Math.ceil(Math.hypot(d.lx-px,d.ly-py)/(PTH_C*S/2)));   /* fill the gaps of a fast stroke */
  for(let i=1;i<=n;i++){const [x,y]=pthAt(px+(d.lx-px)*i/n,py+(d.ly-py)*i/n);if(d.b)d.len+=Math.hypot(x-d.b[0],y-d.b[1]);else d.a=[x,y];d.b=[x,y];if(pthBrush(x,y,d.lay)){if(!d.ch&&!pth.dig||i===n&&!pth.dig)try{Sfx.tick(.2);}catch(er){}d.ch=true;}}}
function pthAutoScroll(d){clearInterval(d.auto);d.auto=null;const dig=pth&&pth.dig,m=dig?44:70,v=d.ly<m?-1:d.ly>(dig?pthPal.getBoundingClientRect().top-14:innerHeight-m)?1:0;if(!v)return;
  d.auto=setInterval(()=>{if(pthDrag!==d){clearInterval(d.auto);return;}scrollSetY(scrollGetY()+v*(dig?1:3));const [x,y]=pthAt(d.lx,d.ly);if(pthBrush(x,y,d.lay))d.ch=true;},40);}
cvs.addEventListener('pointermove',e=>{const d=pthDrag;if(!d||d.pid!==e.pointerId)return;if(d.view!==undefined){scrollSetY(d.view-(e.clientY-d.ly)/S);return;}
  const px=d.lx,py=d.ly;d.lx=e.clientX;d.ly=e.clientY;
  const far=Math.hypot(d.lx-d.cx,d.ly-d.cy);
  if(!d.on&&pth&&pth.dig&&!d.rdy){if(far>=10){clearTimeout(d.tm);d.view=d.view0;d.ly=d.cy;scrollSetY(d.view-(e.clientY-d.ly)/S);}return;}
  if(!d.on){if(far<(pth&&pth.dig?14:5))return;d.on=true;pthStroke(d,d.cx,d.cy);}
  pthStroke(d,px,py);pthAutoScroll(d);});
function pthUp(e){const d=pthDrag;if(!d||d.pid!==e.pointerId)return;clearTimeout(d.tm);clearInterval(d.auto);if(d.view!==undefined){pthDrag=null;return;}
  if(d.on&&pth&&pth.dig&&d.ch)dgRing(d);pthDrag=null;
  if(!d.on&&pth&&!pth.dig){const [x,y]=pthAt(d.cx,d.cy);if(pthBrush(x,y,d.lay)){d.ch=true;try{Sfx.drop();}catch(er){}buzz('tap');}}   /* a tap: one piece */
  if(d.ch)pthSave();}
cvs.addEventListener('pointerup',pthUp);cvs.addEventListener('pointercancel',pthUp);
/* hold a path in your own garden (about half a second, not moving) and you are straight in path mode */
let pthHold=null;
function pthHoldDown(e){if(pth||owns('shov')||scene!=='garden'||visiting||!myId||!e.isPrimary)return;const [x,y]=pthAt(e.clientX,e.clientY);if(!pthOnCell(x,y)||peerAt(x,y))return;
  const h=pthHold={pid:e.pointerId,cx:e.clientX,cy:e.clientY,lx:e.clientX,ly:e.clientY};
  h.tm=setTimeout(()=>{if(pthHold!==h||Math.hypot(h.lx-h.cx,h.ly-h.cy)>6||scene!=='garden')return;pthHold=null;travelTouch=null;browseY=null;av.target=null;buzzNow('tap');pthStart();},520);}
cvs.addEventListener('pointermove',e=>{const h=pthHold;if(!h||h.pid!==e.pointerId)return;h.lx=e.clientX;h.ly=e.clientY;if(Math.hypot(h.lx-h.cx,h.ly-h.cy)>6){clearTimeout(h.tm);pthHold=null;}});
cvs.addEventListener('pointerup',e=>{const h=pthHold;if(h&&h.pid===e.pointerId){clearTimeout(h.tm);pthHold=null;}});
/* no Paths in + Add (Sisi, 19 Dec 2026): hold a path in your garden to lay, lift or move paths */
window.__paths={dig:()=>pth&&pth.dig?pth.tool:null,at:(x,y)=>grAt(x,y),gr:()=>(wallet().gr||[]).length,shovel:()=>window.__garden(SHOV.x,SHOV.y-8),start:()=>pthStart(),stop:()=>pthStop(),on:()=>!!pth,tool:k=>{if(pth){pth.tool=k;pthPaint();}},
  undo:()=>pthUndoGo(),brush:(x,y,on)=>{pthNew=true;const ch=pthBrush(x,y,typeof on==='string'?on:on!==false);if(ch)pthSave();return ch;},has:(x,y)=>pthHere().includes(pthKey(Math.floor(x/PTH_C),Math.floor(y/PTH_C))),
  n:()=>pthHere().length,saved:()=>Array.isArray(wallet().pa)};
