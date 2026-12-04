/* ================= wardrobe objects ================= */
// Sisi, 4 Dec 2026: in the wardrobe every piece is its own pixel-art object, not a small copy of the whole figure.
// Tops, bottoms and coats hang on the same wooden hangers on a rail, shoes stand in pairs on a wooden shelf, hats and
// accessories lie on shelves. Each piece is told apart by its outline, its texture and one or two details.
// All drawn at 24 px wide and shown at whole-pixel scale.
const WK='#3a2e2a',WOOD={b:'#a8744a',l:'#c99260',d:'#7a4c2c'},HOOK={b:'#a4aab3',d:'#6c7079'};
function wObj(w,h,draw,cls){return miniCv(w,h,x=>{const r=(a,b,ww,hh,c)=>{x.fillStyle=c;x.fillRect(a,b,ww,hh);};draw(r,x);},cls||'mini obj');}
// the same wooden hanger for everything: a metal hook, then wooden shoulders (or a straight bar with two clips)
function wHanger(r,clip){
  r(11,0,2,1,HOOK.b);r(10,1,1,1,HOOK.b);r(13,1,1,2,HOOK.b);r(12,3,1,1,HOOK.b);r(11,4,2,2,HOOK.d);
  if(clip){r(3,6,18,2,WK);r(4,6,16,1,WOOD.l);r(4,7,16,1,WOOD.b);r(6,8,2,2,HOOK.d);r(16,8,2,2,HOOK.d);r(6,8,1,1,HOOK.b);r(16,8,1,1,HOOK.b);return;}
  r(9,6,6,1,WK);r(6,7,12,1,WK);r(3,8,18,1,WK);r(2,9,20,1,WK);r(10,6,4,1,WOOD.l);r(7,7,10,1,WOOD.l);r(4,8,16,1,WOOD.b);r(3,9,18,1,WOOD.d);
}
// a filled shape with an ink outline: rows of [y,x0,x1]
function wShape(r,rows,fill){rows.forEach(([y,a,b])=>r(a-1,y,b-a+3,1,WK));rows.forEach(([y,a,b],i)=>{const up=rows[i-1],dn=rows[i+1];r(a,y,b-a+1,1,fill);});
  const t=rows[0],bt=rows[rows.length-1];r(t[1],t[0]-1,t[2]-t[1]+1,1,WK);r(bt[1],bt[0]+1,bt[2]-bt[1]+1,1,WK);}
function rowsOf(y0,y1,f){const o=[];for(let y=y0;y<=y1;y++){const [a,b]=f(y);o.push([y,a,b]);}return o;}
const STAR5=[[2,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[1,3],[3,3],[0,4],[4,4]];

/* ---------- tops on the rail (24 x 28) ---------- */
function topObj(col,cut){return wObj(24,28,(r,x)=>{
  const d=shade(col,-.18),l=shade(col,.22),dd=shade(col,-.34),W='#fffdf7';
  if(cut==='star'){   // Y2K cami: spaghetti straps over the hanger, bow on a straight neckline, seam, flared with stars, pointed hem
    wHanger(r);const sd=shade(col,-.26),so=shade(col,-.45);
    r(7,5,1,5,so);r(16,5,1,5,so);
    wShape(r,rowsOf(10,13,()=>[6,17]),col);r(10,10,4,1,sd);r(11,11,2,1,sd);r(9,10,1,1,sd);r(14,10,1,1,sd);
    r(6,14,12,1,sd);wShape(r,rowsOf(15,23,y=>[6-Math.floor((y-15)/3),17+Math.floor((y-15)/3)]),col);r(5,14,1,1,WK);r(18,14,1,1,WK);
    [[4,24],[5,25],[7,24],[9,24],[10,25],[10,26],[13,24],[14,25],[16,24],[18,24],[19,25]].forEach(([a,b])=>r(a,b,1,1,col));
    [[4,25],[5,26],[6,25],[8,25],[9,25],[10,27],[11,25],[12,25],[13,25],[14,26],[15,25],[17,25],[18,25],[19,26]].forEach(([a,b])=>r(a,b,1,1,so));
    STAR5.forEach(([a,b])=>r(12+a,16+b,1,1,sd));STAR5.forEach(([a,b])=>{if(b>1)r(6+a,19+b,1,1,sd);});return;}
  wHanger(r);
  if(cut==='tank'){   // ribbed tank top: straps, a deep round neckline, no sleeves
    r(7,7,3,4,WK);r(14,7,3,4,WK);r(8,7,1,4,col);r(15,7,1,4,col);
    wShape(r,rowsOf(11,24,y=>[6,17]),col);r(9,10,6,1,WK);x.clearRect(9,11,6,1);x.clearRect(10,12,4,1);
    r(8,11,1,1,WK);r(15,11,1,1,WK);r(9,12,1,1,WK);r(14,12,1,1,WK);r(10,13,4,1,WK);
    for(let a=7;a<17;a+=2)r(a,14,1,10,d);r(6,24,12,1,d);return;}
  const long=cut==='stripe'||cut==='hoodie'||cut==='turtle'||cut==='heart',hem=cut==='crop'?16:24;
  // sleeves: short ones stick out, long ones hang down beside the body
  if(long){const L={9:[5,6],10:[4,6],11:[3,5],12:[2,4]},Rr={9:[17,18],10:[17,19],11:[18,20],12:[19,21]};
    wShape(r,rowsOf(9,22,y=>L[y]||[1,3]),col);wShape(r,rowsOf(9,22,y=>Rr[y]||[20,22]),col);
    r(1,21,3,1,d);r(20,21,3,1,d);r(1,22,3,1,dd);r(20,22,3,1,dd);r(2,14,1,5,d);r(21,14,1,5,d);}
  else{wShape(r,rowsOf(9,12,y=>[2+(12-y),7]),col);wShape(r,rowsOf(9,12,y=>[16,21-(12-y)]),col);r(3,12,4,1,d);r(17,12,4,1,d);}
  wShape(r,rowsOf(9,hem,()=>[6,17]),col);r(6,hem,12,1,d);r(7,9,10,1,l);
  if(cut==='tee'||cut==='stripe'||cut==='heart'||cut==='crop'){r(10,9,4,1,WK);r(11,10,2,1,d);}
  if(cut==='stripe'){const c=lightCol(col)?'#2b3550':W;[11,14,17,20,23].forEach(y=>r(6,y,12,1,c));[11,14,17].forEach(y=>{r(2,y,4,1,c);r(18,y,4,1,c);});}
  // zip hoodie: the hood lies over the shoulders behind the neck, a zip down the middle, two side pockets, ribbed hem
  if(cut==='hoodie'){wShape(r,[[5,9,14],[6,8,15],[7,7,16],[8,7,16]],d);r(9,6,6,2,dd);r(10,8,4,1,dd);
    r(11,9,1,14,'#c9ccd2');r(12,9,1,14,dd);r(10,10,1,2,'#e8eaee');r(7,17,3,1,dd);r(8,18,2,1,dd);r(14,17,3,1,dd);r(14,18,2,1,dd);r(6,22,12,1,d);r(6,23,12,1,dd);}
  if(cut==='turtle'){wShape(r,rowsOf(5,9,()=>[9,14]),col);r(9,8,6,1,d);r(9,6,6,1,l);for(let a=9;a<15;a+=2)r(a,5,1,3,d);for(let a=8;a<17;a+=3)r(a,11,1,12,d);r(6,23,12,1,dd);}
  if(cut==='crop'){r(6,15,12,1,d);}
  if(cut==='heart'){const c=col==='#f4a7b9'?W:'#e8506c';[[8,12,3],[13,12,3],[7,13,10],[7,14,10],[8,15,8],[9,16,6],[10,17,4],[11,18,2]].forEach(([a,b,w])=>r(a,b,w,1,c));r(8,13,1,1,shade(c,.4));
    r(6,22,12,1,d);r(6,23,12,1,dd);[7,9,11,13,15].forEach(a=>r(a,22,1,2,dd));}
});}

/* ---------- bottoms on the rail (24 x 28): skirts and trousers on a clip hanger, dress and swimsuit on shoulders ---------- */
function bottomObj(col,kind){return wObj(24,28,(r,x)=>{
  const d=shade(col,-.2),dd=shade(col,-.36),l=shade(col,.2);
  if(kind==='skirt'){wHanger(r,true);wShape(r,rowsOf(10,11,()=>[6,17]),dd);wShape(r,rowsOf(12,23,y=>[6-Math.floor((y-12)/3),17+Math.floor((y-12)/3)]),col);
    for(let k=0;k<4;k++){const a=8+k*3;r(a,13,1,10,d);}r(3,23,18,1,d);r(7,12,10,1,l);return;}
  if(kind==='pants'){wHanger(r,true);wShape(r,rowsOf(10,11,()=>[6,17]),dd);r(8,10,1,2,col);r(15,10,1,2,col);
    wShape(r,rowsOf(12,26,y=>y<15?[6,17]:[6,10]),col);wShape(r,rowsOf(15,26,()=>[13,17]),col);r(11,15,2,1,WK);
    r(11,12,1,3,d);r(7,13,2,1,d);r(15,13,2,1,d);r(8,16,1,9,d);r(15,16,1,9,d);r(6,26,5,1,dd);r(13,26,5,1,dd);return;}
  if(kind==='shorts'){wHanger(r,true);wShape(r,rowsOf(10,11,()=>[6,17]),dd);r(8,10,1,2,col);r(15,10,1,2,col);
    wShape(r,rowsOf(12,19,y=>y<15?[6,17]:[5,10]),col);wShape(r,rowsOf(15,19,()=>[13,18]),col);r(11,15,2,1,WK);
    r(11,12,1,3,d);r(5,18,6,2,l);r(13,18,6,2,l);r(5,18,6,1,d);r(13,18,6,1,d);return;}
  if(kind==='dress'){wHanger(r);r(8,8,2,3,WK);r(14,8,2,3,WK);r(9,8,1,3,col);r(14,8,1,3,col);
    wShape(r,rowsOf(11,15,y=>[7,16]),col);r(7,11,10,1,l);r(7,16,10,1,dd);r(11,16,2,1,'#fffdf7');
    wShape(r,rowsOf(17,26,y=>[6-Math.floor((y-17)/2),17+Math.floor((y-17)/2)]),col);for(let k=0;k<5;k++)r(5+k*3,19,1,7,d);r(2,26,20,1,shade(col,.3));return;}
  // one-piece swimsuit: thin straps, scooped back, high-cut legs
  wHanger(r);r(8,7,1,4,WK);r(15,7,1,4,WK);
  wShape(r,[[11,7,16],[12,7,16],[13,7,16],[14,8,15],[15,8,15],[16,8,15],[17,8,15],[18,7,16],[19,7,16],[20,8,15],[21,9,14],[22,10,13]],col);
  r(9,11,6,1,WK);x.clearRect(10,11,4,1);r(10,12,4,1,WK);r(8,13,8,1,l);r(9,18,6,1,d);r(7,19,1,1,d);r(16,19,1,1,d);
});}

/* ---------- coats on the rail (24 x 28) ---------- */
function coatObj(kind){return wObj(24,28,(r,x)=>{
  wHanger(r);if(kind==='none')return;
  if(kind==='fur'){const F=FUR;   // fox fur coat: big and fluffy, ragged outline, cream collar, open front with dark lining
    wShape(r,rowsOf(9,25,y=>[y<12?4:3-((y%3)===0?1:0),y<12?19:20+((y%3)===1?1:0)]),F.base);
    r(9,10,6,16,'#6a3216');r(9,10,6,1,WK);
    r(5,9,4,4,F.cream);r(15,9,4,4,F.cream);r(8,13,2,13,F.light);r(14,13,2,13,F.light);r(6,9,1,1,F.light);r(17,10,1,1,F.light);
    r(1,19,4,3,F.cream);r(19,19,4,3,F.cream);r(0,19,1,3,WK);r(23,19,1,3,WK);r(5,13,1,6,F.mid);r(18,13,1,6,F.mid);
    [[4,15],[6,21],[17,16],[19,22],[3,23],[20,24]].forEach(([a,b])=>{r(a,b,1,1,F.light);r(a,b+1,1,2,F.mid);});
    for(let a=3;a<21;a+=2){r(a,26,1,1,F.mid);r(a+1,26,1,1,WK);}x.clearRect(10,26,4,2);return;}
  // Y2K shrug: cream bolero tied in the middle, two long strings, sleeves that flare wider and wider
  const C=SHRUG;wShape(r,rowsOf(9,13,y=>[6,17]),C.c);x.clearRect(10,11,4,4);r(9,11,1,3,WK);r(14,11,1,3,WK);r(10,10,4,1,C.d);
  r(10,11,4,2,C.k);r(11,13,1,9,C.k);r(12,13,1,7,C.k);
  wShape(r,rowsOf(10,25,y=>[Math.max(0,5-Math.floor((y-10)/3)),6+(y>16?0:0)]),C.c);wShape(r,rowsOf(10,25,y=>[17,Math.min(23,18+Math.floor((y-10)/3))]),C.c);
  r(6,12,1,13,C.d);r(17,12,1,13,C.d);r(1,23,6,1,C.d);r(17,23,6,1,C.d);
});}

/* ---------- shoes, in pairs, standing on the shelf (24 x 14) ---------- */
function shoeObj(kind){return wObj(24,14,(r)=>{
  const pair=(f,dx)=>{f(dx+11);f(dx);};
  if(kind==='shoes')pair(x0=>{const s='#2d2a33',h='#6a6478';r(x0,5,4,1,WK);r(x0,6,1,5,WK);r(x0+1,6,3,4,s);r(x0+4,6,1,1,WK);r(x0+4,7,4,1,WK);r(x0+8,8,2,1,WK);r(x0+10,9,1,2,WK);
    r(x0+4,8,4,2,s);r(x0+8,9,2,2,s);r(x0+1,10,9,1,s);r(x0+4,7,3,1,'#c94a5a');r(x0+1,6,1,2,h);r(x0+7,9,2,1,h);r(x0,11,11,1,'#e9dcc6');r(x0,12,11,1,'#6a5a4a');},1);
  if(kind==='duck')pair(x0=>{r(x0+1,6,7,1,WK);r(x0,7,10,5,WK);r(x0+1,7,8,4,'#f2c94c');r(x0+1,10,8,1,'#d9a92a');r(x0+9,8,2,2,'#f08a24');r(x0+11,8,1,2,WK);r(x0+6,8,1,1,WK);r(x0+2,7,2,1,'#fff1b0');r(x0,12,11,1,'#e0b040');},1);
  if(kind==='boots')pair(x0=>{r(x0,4,8,8,WK);r(x0+1,5,6,6,'#4f9e3f');r(x0+1,5,6,1,'#78c65e');r(x0+7,8,4,4,WK);r(x0+7,9,3,2,'#4f9e3f');r(x0+2,6,1,4,'#78c65e');r(x0,12,11,1,'#2f6f2a');},1);
  if(kind==='flip')pair(x0=>{r(x0,10,11,2,WK);r(x0+1,10,9,1,'#4fb3e8');r(x0,12,11,1,'#2f8ac0');r(x0+3,6,1,4,'#e8506c');r(x0+4,5,3,1,'#e8506c');r(x0+7,6,1,4,'#e8506c');r(x0+5,5,1,1,'#ff9ab0');},1);
  if(kind==='tall')pair(x0=>{const k=TBOOT.k,h=TBOOT.hi;r(x0,0,6,1,WK);r(x0,0,6,10,k);r(x0+6,6,4,4,k);r(x0+1,1,1,7,h);r(x0+3,2,1,1,TBOOT.mid);r(x0+2,4,2,1,TBOOT.mid);r(x0+8,7,1,1,h);
    r(x0,10,10,2,'#2a2430');r(x0+1,10,8,1,'#4a4452');r(x0,12,10,1,'#100e14');},1);
});}

/* ---------- hats on the hat shelf (20 x 14) and accessories (20 x 12) ---------- */
function hatObj(kind){return wObj(20,14,(r)=>{
  if(kind==='none'){r(8,9,4,3,WOOD.d);r(9,9,2,1,WOOD.l);return;}   // an empty peg
  if(kind==='beanie'){const c='#e8506c',d='#b83a50';r(8,0,4,3,'#fff6e0');r(4,3,12,1,WK);r(3,4,14,6,WK);r(4,4,12,5,c);for(let a=5;a<16;a+=2)r(a,5,1,4,d);r(2,9,16,4,WK);r(3,9,14,3,d);for(let a=4;a<16;a+=2)r(a,10,1,2,c);return;}
  if(kind==='bucket'){r(5,2,10,1,WK);r(4,3,12,5,WK);r(5,3,10,4,'#d9c4a3');r(5,3,10,1,'#eadbbd');r(4,6,12,2,'#a8875a');r(1,8,18,1,WK);r(0,9,20,3,WK);r(1,9,18,2,'#bfa57e');r(1,10,18,1,'#a8875a');return;}
  if(kind==='frog'){const c='#6cc04a',d='#4a9a34';r(2,0,6,6,WK);r(12,0,6,6,WK);r(3,1,4,4,'#ffffff');r(13,1,4,4,'#ffffff');r(4,2,2,2,WK);r(14,2,2,2,WK);r(1,4,18,1,WK);r(0,5,20,8,WK);r(1,5,18,7,c);r(1,10,18,2,d);r(6,8,8,1,'#e8506c');r(3,1,1,1,c);r(16,1,1,1,c);return;}
  if(kind==='party'){const c='#4fb3e8';r(9,0,2,2,'#f2c94c');r(8,2,4,2,WK);r(9,2,2,2,c);r(7,4,6,3,WK);r(8,4,4,3,c);r(6,7,8,3,WK);r(7,7,6,3,c);r(5,10,10,3,WK);r(6,10,8,2,c);r(9,5,1,1,'#e8506c');r(8,8,1,1,'#f2c94c');r(11,10,1,1,'#e8506c');r(7,11,1,1,'#7cf08a');return;}
  if(kind==='prop'){r(3,0,14,1,'#4fb3e8');r(9,1,2,2,WK);r(5,3,10,1,WK);r(4,4,12,6,WK);r(5,4,5,5,'#f2c94c');r(10,4,5,5,'#e8506c');r(5,4,5,1,'#fff1a0');r(2,10,16,2,WK);r(3,10,14,1,'#4f7fe0');return;}
  if(kind==='bobble'){pxGrid(r,BOBBLE_HAT,2,1,BOBBLE_PAL);return;}
});}
function accObj(kind){return wObj(20,12,(r)=>{
  if(kind==='none'){r(7,8,6,1,'#c9b48f');return;}
  if(kind==='glasses'){const G='#9a5a26',L='#d6eef2';r(2,3,7,6,G);r(11,3,7,6,G);r(3,4,5,4,L);r(12,4,5,4,L);r(9,5,2,1,G);r(0,4,2,1,G);r(18,4,2,1,G);r(3,4,2,1,'#ffffff');r(12,4,2,1,'#ffffff');return;}
  if(kind==='shades'){r(1,3,8,6,'#141418');r(11,3,8,6,'#141418');r(9,4,2,1,'#141418');r(2,4,2,2,'#66779a');r(12,4,2,2,'#66779a');r(0,3,1,2,'#141418');r(19,3,1,2,'#141418');return;}
  if(kind==='headband'){[[1,9],[2,7],[3,5],[5,4],[7,3],[9,3],[11,3],[13,4],[15,5],[16,7],[17,9]].forEach(([a,b])=>{r(a,b,2,2,'#c9c2d6');r(a,b,1,1,'#ffffff');});return;}
  if(kind==='clip'){r(5,2,10,3,'#2a2430');r(6,3,8,1,'#f49ab0');r(4,5,12,2,'#2a2430');r(5,5,10,1,'#ffd1dc');for(let a=5;a<15;a+=2)r(a,7,1,3,'#f49ab0');return;}
  if(kind==='bow'){const c='#e8506c';r(2,2,7,8,WK);r(11,2,7,8,WK);r(3,3,5,6,c);r(12,3,5,6,c);r(8,4,4,4,WK);r(9,5,2,2,'#b83a50');r(3,3,2,1,'#ff9ab0');return;}
  if(kind==='cap'){r(4,2,10,1,WK);r(3,3,12,5,WK);r(4,3,10,4,'#4f7fe0');r(8,2,1,1,'#ffffff');r(4,7,15,2,WK);r(13,7,6,1,'#3a5fb0');r(8,4,2,2,'#ffffff');return;}
  if(kind==='straw'){r(5,1,10,1,WK);r(4,2,12,4,WK);r(5,2,10,3,'#f2d27a');r(5,4,10,1,'#d6404a');r(0,6,20,1,WK);r(0,7,20,3,WK);r(1,7,18,2,'#e8c46a');r(1,8,18,1,'#c9a24e');return;}
  if(kind==='crown'){const g='#f2c94c',d='#c9962a';r(2,1,3,1,WK);r(8,0,4,1,WK);r(15,1,3,1,WK);r(2,2,16,8,WK);r(3,2,1,3,g);r(9,1,2,4,g);r(16,2,1,3,g);r(3,5,14,4,g);r(3,8,14,1,d);r(6,6,2,2,'#e8506c');r(12,6,2,2,'#4f7fe0');r(9,1,1,1,'#fff3b0');return;}
  if(kind==='goggles'){r(0,4,20,2,'#2a7fa8');r(2,2,7,7,WK);r(11,2,7,7,WK);r(3,3,5,5,'#4fb3e8');r(12,3,5,5,'#4fb3e8');r(4,4,2,1,'#d6f3ff');r(13,4,2,1,'#d6f3ff');return;}
  if(kind==='nose'){r(6,1,8,10,WK);r(5,2,10,8,WK);r(7,2,6,8,'#e8443a');r(6,3,8,6,'#e8443a');r(8,3,2,2,'#ff9a8a');r(7,8,6,1,'#b8322a');return;}
  if(kind==='stache'){const M='#3b2a22';r(3,5,14,3,M);r(1,6,2,2,M);r(17,6,2,2,M);r(0,4,1,2,M);r(19,4,1,2,M);r(9,5,2,1,'#5a4236');r(4,8,4,1,M);r(12,8,4,1,M);return;}
});}
