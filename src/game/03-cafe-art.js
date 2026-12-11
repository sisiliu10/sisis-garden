/* ================= Café Ida, the furniture and the room's surfaces, drawn new (Sisi, 8 Dec 2026) =================
   "Focus on environmental art quality rather than rearranging existing assets": a herringbone parquet, cream tiles behind
   the bar, a patterned vintage rug, an upholstered booth under the window, a real bar (the heart of the café: a back
   counter with a two-group espresso machine, a grinder, a sink, shelves of cups and tins, a big cake vitrine), wider
   bentwood chairs, a long table with a bench you can see, three different plants, flower boxes that aren't all alike.
   One light: from the window at the top left, so every shadow falls down and to the right.
   All on the game-pixel grid, outlined in ink like the rest of the game. */

// ---- helpers for finished-looking furniture (Sisi, 11 Dec 2026: "many pieces don't look finished, the pixels are rough") ----
// a clean oval: exactly one outline pixel all round (no lumps from two ellipses laid over each other), the lit band at the
// top left and the shaded band at the bottom right inside it, like every round thing in the garden
const cf3OvC={};
function cf3OvMask(rx,ry){const k=rx+','+ry;if(cf3OvC[k])return cf3OvC[k];const m=[];
  for(let dy=-ry;dy<=ry;dy++)m.push(Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5))))));return cf3OvC[k]=m;}
function cf3Oval(cx,cy,rx,ry,c,hi,lo,ink){const m=cf3OvMask(rx,ry),n=m.length,top=cy-ry;
  if(ink!==null)for(let j=0;j<n;j++)R(cx-m[j],top+j,2*m[j]+1,1,ink||CF_INK);
  const inn=j=>ink===null?m[j]:Math.min(m[j]-1,j>0?m[j-1]:-1,j<n-1?m[j+1]:-1);
  for(let j=0;j<n;j++){const w=inn(j);if(w<0)continue;const y=top+j;R(cx-w,y,2*w+1,1,c);
    if(hi&&j<=(ink===null?0:1)+0&&w>2)R(cx-w,y,Math.max(1,Math.round(w*1.1)),1,hi);   // the lit rim, left of the middle
    if(lo&&j>=n-(ink===null?1:2)&&w>2)R(cx-Math.round(w*.1),y,w+Math.round(w*.1)+1,1,lo);}}   // the shade, right of the middle
// a small pixel sprite from rows of letters (one letter one pixel, '.' empty); runs of a colour are drawn as one rect
function cf3Spr(x,y,rows,pal){for(let j=0;j<rows.length;j++){const r=rows[j];let i=0;
  while(i<r.length){const ch=r[i];let e=i+1;while(e<r.length&&r[e]===ch)e++;if(pal[ch])R(x+i,y+j,e-i,1,pal[ch]);i=e;}}}
// a box with an outline and a lit top row and a shaded right column, the house's way of drawing anything boxy
function cf3Box(x,y,w,h,c,hi,lo,ink){R(x,y,w,h,ink||CF_INK);R(x+1,y+1,w-2,h-2,c);if(hi)R(x+1,y+1,w-2,1,hi);if(lo)R(x+w-2,y+2,1,h-3,lo);}
// ---- the floor: a herringbone parquet in warm honey and walnut, cached as one 16 x 16 tile ----
let cf3Floor=null;
function cf3FloorTile(){if(cf3Floor)return cf3Floor;const c=document.createElement('canvas');c.width=32;c.height=16;const x=c.getContext('2d');
  const P=(a,b,w,h,col)=>{x.fillStyle=col;const ax=((a%32)+32)%32;x.fillRect(ax,b,w,h);x.fillRect(ax-32,b,w,h);};   // wraps round the tile
  // plain oak boards like the cottage's (Sisi, 8 Dec 2026: the herringbone read as a blur next to the sharp furniture):
  // long boards in rows 4 px high, a crisp seam under each, the ends staggered, a knot here and there
  // 11 Dec (Sisi: "a bit muddy, a better colour code"): a darker warm walnut, so the light tables, the rattan, the sofa and
  // the people stand out against it instead of tan on tan
  const tones=['#a06c48','#a06c48'];   // Vera: a middle walnut, calm; two wide boards per tile
  for(let r=0;r<2;r++){const y=r*8,off=[0,19][r];
    P(off,y,32,7,tones[r]);P(off,y,1,7,'#8a5a36');   // one long board per row, its end somewhere else in each row
    P(0,y+7,32,1,'#8a5a36');}
  P(8,3,2,1,'#8a5a36');P(25,11,2,1,'#8a5a36');
  cf3Floor=c;return c;}
// ---- behind the bar: small cream tiles with a pale grout and a green edge band ----
function cf3BarTiles(x0,y0,x1,y1){for(let y=y0;y<y1;y+=6)for(let x=x0+((y-y0)/6%2?3:0)-3;x<x1;x+=6){const a=Math.max(x0,x),b=Math.min(x1,x+6);if(b<=a)continue;
    R(a,y,b-a,Math.min(6,y1-y),'#f3ead6');R(a,y,b-a,1,'#fbf6ea');R(Math.min(x1-1,x+5),y,1,Math.min(6,y1-y),'#dcd0b8');R(a,Math.min(y1-1,y+5),b-a,1,'#dcd0b8');}
  R(x0,y1,x1-x0,2,'#5f8a5a');R(x0,y1,x1-x0,1,'#7fae76');}
// ---- a vintage rug: a deep red field, an ink-blue border with a cream zigzag, a medallion, small motifs, fringes ----
function cf3Rug(x0,y0,x1,y1){const w=x1-x0,h=y1-y0;
  X.globalAlpha=.25;R(x0+2,y0+2,w,h,'#3a2418');X.globalAlpha=1;
  R(x0,y0,w,h,'#b97a8c');R(x0+2,y0+2,w-4,h-4,'#f6ead2');R(x0+4,y0+4,w-8,h-8,'#6f9474');R(x0+6,y0+6,w-12,h-12,'#c96f6f');   // clear rose, a sage band, a cream border (11 Dec: not faded grey any more)
  for(let x=x0+3;x<x1-3;x+=4){R(x,y0+1,2,1,'#e9b9a9');R(x+2,y0+2,2,1,'#e9b9a9');R(x,y1-2,2,1,'#e9b9a9');R(x+2,y1-3,2,1,'#e9b9a9');}   // a zigzag in the border
  for(let y=y0+3;y<y1-3;y+=4){R(x0+1,y,1,2,'#e9b9a9');R(x1-2,y,1,2,'#e9b9a9');}
  const cx=Math.round((x0+x1)/2),cy=Math.round((y0+y1)/2);   // the medallion: a stepped diamond
  // (no medallion any more: the long table hides it and its tips peeked out between the chairs as stray pink, Vera 11 Dec)
  [[x0+16,y0+12],[x1-17,y0+12],[x0+16,y1-13],[x1-17,y1-13]].forEach(([mx,my])=>{R(mx-2,my,5,1,'#f6ead2');R(mx,my-2,1,5,'#f6ead2');R(mx,my,1,1,'#6f9474');});   // little stars in the corners
  X.globalAlpha=.08;R(x0+6,y0+6,w-12,3,'#ffffff');X.globalAlpha=1;   // the pile catches the window's light
  for(let y=y0+1;y<y1-1;y+=2){R(x0-2,y,2,1,'#f6ead2');R(x1,y,2,1,'#f6ead2');}}   // fringes at the short ends
// a round braided rug in rings (two colourways)
// 11 Dec: clean rings of even width (no dotted ring round it, which read as crumbs), a darker edge so it lies on the floor
function cf3RoundRug(cx,cy,rx,ry,k){const C=k?['#6f9474','#f6ead2','#5f9a50','#d9c4a3']:['#c69f72','#f6ead2','#caa476','#dab78c'],edge=k?'#5f9a50':'#bc966c';
  X.globalAlpha=.22;ell(cx+2,cy+2,rx,ry,'#3a2418');X.globalAlpha=1;
  cf3Oval(cx,cy,rx,ry,C[0],null,null,edge);
  cf3Oval(cx,cy,rx-2,ry-1,C[1],null,null,null);cf3Oval(cx,cy,rx-4,ry-2,C[k?0:2],null,null,null);}   // one cream band, a calm field (rings under a table read as clutter)
// a floor lamp: a brass stem and a pleated linen shade
// 11 Dec: a tapered pleated shade with a hem, a brass stem with an outline on both sides, a round weighted foot
function cf3FloorLamp(x,y){X.globalAlpha=.22;ell(x+2,y+1,6,1,'#3a2418');X.globalAlpha=1;
  R(x-1,y-36,3,35,CF_INK);R(x,y-36,1,34,'#f2d16b');R(x,y-20,1,1,'#c99b5c');   // the stem, a joint halfway
  cf3Oval(x,y-1,5,1,'#c99b5c','#f2d16b',null);
  cf3Spr(x-7,y-47,[
    '..kkkkkkkkkk..',
    '..kwwPwwPwwk..',
    '.kwLPLLPLLPLk.',
    '.kLLPLLPLLPSk.',
    '.kLLPLLPLLPSk.',
    'kLLPLLPLLPLSSk',
    'kLLPLLPLLPLSSk',
    'kLLPLLPLLPLSSk',
    'kHHHHHHHHHHHHk',
    '.kkkkkkkkkkkk.'],{k:CF_INK,w:'#fffdf7',L:'#f6ead2',P:'#d9c4a3',S:'#dab78c',H:'#caa476'});}
// the water station by the right wall: a narrow oak sideboard with a carafe, glasses, cutlery in a pot, napkins
// 11 Dec: a top that overhangs, two framed doors with brass knobs, short legs; the carafe, glasses and cutlery as clean sprites
function cf3Water(x,y){X.globalAlpha=.22;R(x-1,y,17,2,'#3a2418');X.globalAlpha=1;
  R(x-1,y-3,2,3,CF_INK);R(x+13,y-3,2,3,CF_INK);   // legs
  cf3Box(x-2,y-16,18,14,'#5a3420',null,'#4a3830');
  [x,x+7].forEach(dx=>{cf3Box(dx,y-14,7,10,'#6b4430','#8a5a36','#5a3420','#4a3830');});R(x+5,y-10,1,2,'#f2d16b');R(x+8,y-10,1,2,'#f2d16b');
  cf3Box(x-3,y-18,20,3,'#8a5a36','#c99b5c',null);   // darker walnut, a light top edge (Vera: it vanished on the floor)   // the top
  cf3Spr(x-1,y-26,[
    '.gg.........',
    '.kk.........',
    'kwck.kkkkkk.',
    'kwck.kwkkwk.',
    'kaak.kwkkwk.',
    'kaak.kakkak.',
    'kaak.kkkkkk.',
    '.kk.........'],{k:CF_INK,w:'#ffffff',c:'#eef3f2',a:'#a8e0da',g:'#7dc46c'});
  cf3Spr(x+11,y-24,['.s.s','.s.s','kkkk','kBBk','kBBk','kkkk'],{k:CF_INK,s:'#cfd6da',B:'#dfa868'});}   // cutlery in a pot
// ---- the booth under the window: a tufted green velvet backrest on a wooden frame, a deep seat ----
// a soft old settee instead of the box (Sisi, 9 Dec 2026: "too bulky, unnatural"): a low back of three plump cushions,
// rolled arms, a seat cushion in two halves with a soft front, short turned legs; a calmer, greyer sage
function cf3Booth(x0,x1){const ys=CF_BTAB.y-22,yb=ys-15,C=['#56785c','#6f9474','#86ab8a','#a2c4a2'],ink=CF_INK;
  X.globalAlpha=.2;R(x0+4,ys+11,x1-x0-4,3,'#3a2418');X.globalAlpha=1;
  const soft=(x,y,w,h,c)=>{R(x+1,y,w-2,h,ink);R(x,y+1,w,h-2,ink);R(x+1,y+1,w-2,h-2,c[1]);R(x+2,y+1,w-4,1,c[2]);R(x+1,y+2,1,h-4,c[2]);R(x+2,y+2,2,1,c[3]);R(x+2,y+h-2,w-4,1,c[0]);R(x+w-2,y+2,1,h-4,c[0]);};
  const iw=x1-x0-14,n=3,cw=Math.floor(iw/n);
  R(x0+6,yb+3,x1-x0-12,ys-yb-2,'#6a4a32');   // the frame behind the cushions
  for(let i=0;i<n;i++){const x=x0+7+i*cw,w=i===n-1?iw-cw*(n-1):cw;soft(x,yb+(i===1?0:1),w+1,ys-yb+3-(i===1?0:1),C);}
  [x0,x1-8].forEach(x=>{soft(x,yb+6,9,ys-yb+5,C);R(x+2,yb+7,5,1,C[3]);});   // rolled arms
  soft(x0+6,ys,Math.floor((x1-x0-12)/2)+1,9,C);soft(x0+6+Math.floor((x1-x0-12)/2),ys,x1-x0-12-Math.floor((x1-x0-12)/2),9,C);   // the seat
  [x0+3,x0+22,x1-24,x1-5].forEach(x=>{R(x,ys+8,2,3,'#6a4228');R(x,ys+8,1,3,'#8a5a36');});}
function cf3BoothFront(x){g.save();g.beginPath();g.rect(x-9,CF_BTAB.y-22,19,10);g.clip();cf3Booth(CF_BOOTH[0],CF_BOOTH[1]);g.restore();}
// ---- the booth's table: a cream marble top with a brass edge on a dark pedestal frame ----
function cf3BoothTable(t){const {x0,x1,y}=CF_BTAB,w=x1-x0;
  X.globalAlpha=.22;R(x0+4,y+8,w,3,'#3a2418');X.globalAlpha=1;
  // 11 Dec: a low walnut frame with tapered legs and a stretcher, a marble top with cut corners, soft diagonal veins
  // instead of dashes, a brass edge with its own light and shade
  [x0+5,x1-10].forEach((x,i)=>{R(x,y+1,5,9,CF_INK);R(x+1,y+1,3,8,'#6b4430');R(x+1+(i?2:0),y+1,1,8,i?'#4a3830':'#8a5a36');});
  R(x0+10,y+5,w-20,3,CF_INK);R(x0+10,y+6,w-20,1,'#6b4430');   // the stretcher
  R(x0+1,y-11,w-2,1,CF_INK);R(x0,y-10,w,11,CF_INK);
  R(x0+1,y-10,w-2,9,'#f6ead2');R(x0+2,y-10,w-4,1,'#fffdf7');R(x0+1,y-9,1,7,'#fffdf7');R(x0+1,y-2,w-2,1,'#d9c4a3');R(x1-2,y-9,1,7,'#d9c4a3');   // a warm cream top, shaded at the near edge (Vera: veins read as crumbs)
  R(x0+1,y-1,w-2,2,'#c99b5c');R(x0+1,y-1,w-2,1,'#f2d16b');R(x0,y+1,w,1,CF_INK);
  cfCup(x0+14,y-5);cfSteamAt(x0+14,y-8,t,12);cfCup(x0+56,y-6);
  const f=Math.floor(t*6)%3,kx=x0+36;R(kx,y-9,5,6,CF_INK);R(kx+1,y-8,3,4,'#e8b06a');R(kx+1,y-8,3,1,'#f4d29a');R(kx+2,y-11-(f===1?1:0),1,2,'#ffb347');}   // a candle
// ---- the long table's front bench: you see its seat and legs, so the table clearly has places on both sides ----
function cf3FrontBench(){const {x0,x1,y}=CF_LONG,yb=y+12;
  X.globalAlpha=.2;R(x0+8,yb+7,x1-x0-10,2,'#3a2418');X.globalAlpha=1;
  [x0+8,x1-12].forEach(x=>{R(x,yb+1,4,7,CF_INK);R(x+1,yb+1,2,6,'#c0915e');});
  R(x0+4,yb-4,x1-x0-8,6,CF_INK);R(x0+5,yb-3,x1-x0-10,4,'#d8ae78');R(x0+5,yb-3,x1-x0-10,1,'#f0d0a0');R(x0+5,yb,x1-x0-10,1,'#b8885a');}
// ---- the chairs (Sisi, 11 Dec 2026: "redesign the chairs completely", Paris bistro rattan): a honey rattan frame with dark
// nodes like bamboo, a horseshoe back, seat and back woven in two colours on the diagonal. Three weaves, mixed as in a
// Paris café; the terrace has its own. One drawing for every view: facing you, from behind, the far side of the table.
const CF3_RT={f:'#c99b5c',n:'#5a3420',h:'#dfa868'};
const CF3_WEAVE=[['#f6ead2','#2f7590'],['#f6ead2','#c96f6f'],['#f6ead2','#3c8a3a']],CF3_WEAVE_OUT=['#f6ead2','#5f9a50'];
// a woven panel: small two-pixel strands, every row shifted by one, like a real bistro weave (Vera: not deck-chair stripes)
function cf3Weave(x,y,w,h,W){for(let j=0;j<h;j++)for(let i=0;i<w;i++)R(x+i,y+j,1,1,((i+j)>>1)%2&&(i+2*j)%4<3?W[1]:W[0]);}
// a rattan post, one honey pixel wide, a dark node every few pixels
function cf3Post(x,y,h,hi){for(let j=0;j<h;j++)R(x,y+j,1,1,(j%4===2)?CF3_RT.n:hi?CF3_RT.h:CF3_RT.f);}
// the back: the horseshoe rail, the woven panel, the two posts down to the seat (rows: how many rows show)
function cf3RattanBack(cx,y0,W,rows){const P=7,n=Math.min(rows,16);
  // the horseshoe: a bent rail, round at the top, nodes where it bends
  R(cx-3,y0,7,1,CF_INK);
  R(cx-5,y0+1,2,1,CF_INK);R(cx-3,y0+1,7,1,CF3_RT.h);R(cx+4,y0+1,2,1,CF_INK);
  R(cx-6,y0+2,1,1,CF_INK);R(cx-5,y0+2,2,1,CF3_RT.h);R(cx-3,y0+2,7,1,CF_INK);R(cx+4,y0+2,2,1,CF3_RT.f);R(cx+6,y0+2,1,1,CF_INK);
  R(cx-7,y0+3,1,1,CF_INK);R(cx-6,y0+3,1,1,CF3_RT.n);R(cx-5,y0+3,2,1,CF_INK);R(cx+4,y0+3,2,1,CF_INK);R(cx+6,y0+3,1,1,CF3_RT.n);R(cx+7,y0+3,1,1,CF_INK);
  cf3Weave(cx-3,y0+3,7,1,W);
  for(let j=4;j<n;j++){R(cx-7,y0+j,1,1,CF_INK);R(cx+7,y0+j,1,1,CF_INK);
    if(j<4+P-1){R(cx-5,y0+j,1,1,CF_INK);R(cx+5,y0+j,1,1,CF_INK);}
    else if(j===4+P-1){R(cx-5,y0+j,11,1,CF_INK);}
    else{R(cx-5,y0+j,1,1,CF_INK);R(cx+5,y0+j,1,1,CF_INK);}}
  if(n>4){cf3Post(cx-6,y0+4,n-4,true);cf3Post(cx+6,y0+4,n-4,false);}
  cf3Weave(cx-4,y0+4,9,Math.min(P-1,n-4),W);}
function cf3WeaveOf(cx){return CF3_WEAVE[(((cx*7)>>3)%3+3)%3];}
function cf3ChairBack(cx,y){X.globalAlpha=.2;R(cx-5,y,13,2,'#3a2418');X.globalAlpha=1;
  cf3RattanBack(cx,y-25,cf3WeaveOf(cx),15);
  if(cx===CF_LOVE[0]-23){R(cx-6,y-24,5,9,CF_INK);R(cx-5,y-23,3,8,'#c95a4a');R(cx-5,y-23,1,8,'#e07a68');R(cx-5,y-16,3,1,'#a8443a');}}   // a coat over this one
// the seat facing you: woven top, a honey front rail with nodes, thin legs with a stretcher
function cf3SeatFrontW(cx,y,W){R(cx-8,y-11,17,5,CF_INK);cf3Weave(cx-7,y-10,15,2,W);
  R(cx-7,y-8,15,1,CF3_RT.f);R(cx-7,y-8,15,1,CF3_RT.h);R(cx-4,y-8,1,1,CF3_RT.n);R(cx+4,y-8,1,1,CF3_RT.n);
  [cx-7,cx+6].forEach((x,i)=>{R(x,y-6,2,6,CF_INK);cf3Post(x+(i?0:1),y-6,5,!i);R(x+(i?0:1),y-6,1,1,CF3_RT.n);});R(cx-7,y-8,1,1,CF3_RT.n);R(cx+7,y-8,1,1,CF3_RT.n);   // knots where the legs meet the seat
  R(cx-5,y-3,11,1,CF_INK);R(cx-5,y-3,11,1,CF3_RT.n);}
function cf3SeatFront(cx,y){cf3SeatFrontW(cx,y,cf3WeaveOf(cx));}
// a chair pulled up to the long table, seen from behind: its woven back towards you, the back legs, the seat's rim
function cf3ChairFromBehind(cx,y,k){const W=CF3_WEAVE[k%3];
  X.globalAlpha=.2;R(cx-5,y,13,2,'#3a2418');X.globalAlpha=1;
  [-6,5].forEach(d=>{R(cx+d,y-9,2,9,CF_INK);cf3Post(cx+d+(d<0?1:0),y-9,8,d<0);});   // the back legs
  R(cx-7,y-11,15,3,CF_INK);R(cx-6,y-11,13,1,CF3_RT.h);R(cx-6,y-10,13,1,CF3_RT.f);   // the seat's rim
  cf3RattanBack(cx,y-20,W,9);}
function cf3Chair(cx,y){cf3ChairBack(cx,y);cf3SeatFront(cx,y);}
// a chair on the far side of the long table, facing you: only its back shows above the table top (ty: the table's far edge)
function cf3ChairFar(cx,ty,k){cf3RattanBack(cx,ty-10,CF3_WEAVE[(k+1)%3],11);}
// ---- a round café table, bigger: a white marble top with a soft shadow on its far side, a cast-iron foot ----
// 11 Dec: one clean oval with an even outline and a 2-pixel rim (the top's thickness) under it, light on the far left,
// shade on the near right; a fluted iron column on a round foot
function cf3RoundTop(x,y){X.globalAlpha=.22;ell(x+3,y+1,13,2,'#3a2418');X.globalAlpha=1;
  cf3Oval(x,y-1,7,1,'#2d2d35','#9f9ca2',null);
  R(x-2,y-9,5,8,CF_INK);R(x-1,y-9,3,8,'#2d2d35');R(x-1,y-9,1,8,'#9f9ca2');R(x-3,y-4,7,2,CF_INK);R(x-2,y-4,5,1,'#4a3830');   // the column with a collar
  cf3Oval(x,y-11,17,5,'#9f9ca2',null,null);
  cf3Oval(x,y-13,17,5,'#eef3f2','#ffffff','#cfd6da');R(x-11,y-14,4,1,'#cfd6da');R(x-7,y-13,3,1,'#cfd6da');R(x-4,y-12,1,1,'#cfd6da');}   // marble: a grey vein on the near left
// ---- the bar (the heart of the café): the back wall's shelves, the back counter with the machine, grinder and sink ----
function cf3BackBar(t,nt){const x0=CF_BAR[0],x1=CF_BAR[1],K=CF_INK;
  // (the shelves of cups and tins gave way to the window on the right: the café is portrait since 8 Dec 2026)
  // 11 Dec (Sisi: "doesn't look finished"): every jar, cup, tin and glass outlined and shaded, the machine a real
  // two-group machine in chrome, the shelves with boards you can see
  [[x0+48,'#dfa868','#c99b5c'],[x0+58,'#5a3420','#3b2a22'],[x0+68,'#84bc52','#5c9a3c']].forEach(([x,c,d])=>{   // jars: beans, dark beans, matcha
    cf3Spr(x,24,['.kkkkkk.','kLLLLLLk','kkkkkkkk','kwggggsk','kwccccdk','kwccccdk','kwccccdk','kwccccdk','kwccccdk','kwccccdk','kwccccdk','.kkkkkk.'],{k:K,L:'#a06c48',w:'#ffffff',g:'#eef3f2',s:'#cfd6da',c,d});});
  // the back counter: a worktop on cupboards, all along the wall
  cf3Box(x0,36,x1-x0,5,'#f6ead2','#fffdf7','#d9c4a3');
  R(x0,41,x1-x0,16,K);R(x0+1,41,x1-x0-2,15,'#6b4430');   // the open shelves' dark back
  [48,55].forEach(y=>{R(x0+1,y,x1-x0-2,1,'#a06c48');R(x0+1,y+1,x1-x0-2,1,'#5a3420');});   // two boards, lit on top
  for(let x=x0+60;x<x1-4;x+=58){R(x,41,3,15,K);R(x+1,41,1,14,'#8a5a36');}   // uprights
  const cup=(x,y)=>cf3Spr(x,y,['kkkkk.','kwwgkk','kwwgk.','.kkk..'],{k:K,w:'#fffdf7',g:'#eef3f2'});   // a cup, handle right
  [x0+6,x0+13,x0+20].forEach(x=>{cup(x,44);cup(x,51);});
  [['#c96f6f','#d9483b'],['#6f9474','#3c8a3a'],['#f2d16b','#c99b5c']].forEach(([c,d],i)=>cf3Spr(x0+38+i*7,42,['kkkkkk','kLLLLk','kccddk','kppppk','kccddk','kkkkkk'],{k:K,L:shade(c,.3),c,d,p:'#f6ead2'}));   // three tea tins with labels
  for(let i=0;i<4;i++)cf3Spr(x0+96+i*5,50,['kkkk','kwak','kwak','kwak','kkkk'],{k:K,w:'#ffffff',a:'#a8e0da'});   // glasses
  for(let i=0;i<3;i++)cf3Spr(x0+150+i*4,42,['.kk.','kwbk','kwbk','kwbk','kwbk','.kk.'],{k:K,w:'#eef3f2',b:'#7fb2e8'});   // blue plates, standing
  // the espresso machine: chrome with an outline, a brass rail and warm cups on top, a gauge, two group heads with
  // walnut handles, a drip tray, little feet
  const mx=CF_MACH;
  R(mx+3,36,3,1,K);R(mx+36,36,3,1,K);
  cf3Box(mx,13,42,23,'#eef3f2','#ffffff','#cfd6da');R(mx+1,14,1,21,'#ffffff');R(mx+38,15,2,20,'#cfd6da');R(mx+39,15,1,20,'#9f9ca2');
  R(mx+1,17,40,1,'#f2d16b');R(mx+1,18,40,1,'#c99b5c');   // a brass band
  R(mx+2,10,1,3,K);R(mx+39,10,1,3,K);R(mx+2,10,38,1,K);R(mx+3,11,36,1,'#f2d16b');R(mx+3,12,36,1,K);   // the rail round the cup tray
  [[mx+7,'#fffdf7'],[mx+15,'#f4a7b9'],[mx+23,'#fffdf7'],[mx+31,'#f4a7b9']].forEach(([x,c])=>cf3Spr(x,6,['kkkkk','kccsk','kccsk','.kkk.'],{k:K,c,s:shade(c,-.12)}));   // cups warming upside down
  cf3Spr(mx+17,19,['..kkk..','.kwwwk.','kwwwwrk','kwwwrwk','kwwwwwk','.kwwwk.','..kkk..'],{k:K,w:'#fffdf7',r:'#d9483b'});   // the gauge
  R(mx+2,26,38,7,'#cfd6da');R(mx+2,26,38,1,'#9f9ca2');   // the recess the group heads hang in
  R(mx+2,33,38,3,K);R(mx+3,33,36,1,'#cfd6da');R(mx+3,34,36,1,'#9f9ca2');   // the drip tray
  [mx+8,mx+30].forEach(x=>cf3Spr(x-4,23,['..kkkkk..','..kwsdk..','kkkkkkkkk','kwssssssk','kkkkkkkkk','.kdddddk.','..kkkkk..','...kHk...','...kHk...','...kkk...'],{k:K,w:'#ffffff',s:'#cfd6da',d:'#9f9ca2',H:'#6b4430'}));   // a group head, the portafilter, its walnut handle towards you
  R(mx-3,16,3,17,K);R(mx-2,16,1,16,'#cfd6da');R(mx-1,16,1,3,K);R(mx-4,31,3,3,K);R(mx-3,32,1,1,'#9f9ca2');   // the steam wand
  const p=(t*.9)%3.2;if(p<1.2){X.globalAlpha=Math.max(0,.6-p*.5);R(mx-5,27-Math.round(p*9),2,2,'#ffffff');R(mx-6+Math.round(Math.sin(p*5)),23-Math.round(p*10),2,2,'#ffffff');X.globalAlpha=1;}
  // the grinder: a clear hopper of beans that narrows down, a dark body, a chrome spout
  const gx=mx+48;
  cf3Spr(gx-3,8,[
    '.kkkkkkkkkkkkk.',
    'kkkkkkkkkkkkkkk',
    'kwgggggggggggsk',
    '.kwgggggggggsk.',
    '.kbbBbbbBbbbsk.',
    '..kbbbBbbbBsk..',
    '..kbBbbbBbbsk..',
    '...kbbbBbbsk...',
    '...kbBbbbbsk...',
    '....kkkkkkk....',
    '....kxxxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxkkkk...',
    '....kxyxkssk...',
    '....kxyxkkkk...',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kxyxxxk....',
    '....kkkkkkk....',
    '...kkkkkkkkk...'],{k:K,w:'#ffffff',g:'#eef3f2',s:'#cfd6da',b:'#5a3420',B:'#8a5a36',x:'#2d2d35',y:'#9f9ca2'});
  // the sink with a gooseneck tap and a tea towel over the edge
  const sx=gx+14;cf3Box(sx,33,20,4,'#cfd6da','#ffffff',null);
  cf3Spr(sx+6,24,['.kkkkk.','kdssssk','kdk.kdk','kdk..k.','kdk....','kdk....','kdk....','kdk....','kdk....'],{k:K,s:'#cfd6da',d:'#9f9ca2'});
  cf3Spr(sx+14,34,['kkkk','kppk','kWpk','kppk','kWpk','kkkk'],{k:K,p:'#c96f6f',W:'#f6ead2'});
  // a stack of saucers and a milk jug
  [0,2,4].forEach(k=>{R(x1-24,34-k,10,2,K);R(x1-23,34-k,8,1,'#fffdf7');});
  cf3Spr(x1-13,27,['.kkkkk.','kssssdkk','kwsssdk.k','kwsssdkk.','kwsssdk.','kwsssdk.','kwsssdk.','.kkkkk..'],{k:K,s:'#cfd6da',w:'#ffffff',d:'#9f9ca2'});}
// ---- the front counter: a thick oak top, a paneled front with the name board, the cake vitrine on its left end ----
function cf3FrontCounter(t){const x0=CF_BAR[0]+10,x1=CF_BAR[1]-2;
  X.globalAlpha=.25;R(x0+4,111,x1-x0,3,'#3a2418');X.globalAlpha=1;
  R(x0,84,x1-x0,6,CF_INK);R(x0+1,85,x1-x0-2,4,'#eef3f2');R(x0+1,85,x1-x0-2,1,'#ffffff');R(x0+1,88,x1-x0-2,1,'#cfd6da');   // a marble top (11 Dec)
  R(x0+1,90,x1-x0-2,21,CF_INK);R(x0+2,90,x1-x0-4,20,'#f6ead2');R(x0+2,90,x1-x0-4,1,'#fffdf7');   // cream painted panels (11 Dec, against the walnut floor; Sisi found green too heavy)
  for(let x=x0+2;x<x1-12;x+=24){R(x+3,93,18,12,'#d9c4a3');R(x+4,94,16,10,'#f6ead2');R(x+4,94,16,1,'#fffdf7');}   // framed panels
  R(x0+2,107,x1-x0-4,3,'#4a3830');R(x0+2,110,x1-x0-4,1,'#f2d16b');   // a dark kick and a brass foot rail
  // no name board on the counter (Sisi, 8 Dec 2026: "not nice, the CAFE IDA sign away"): just the panels
  // the cake vitrine (11 Dec, redrawn: every cake a little outlined sprite with its layers): curved glass on a walnut base
  const vx=x0+4,vy=56,K=CF_INK,o='#8a5a36';
  R(vx+2,vy,36,1,K);R(vx+1,vy+1,38,1,K);R(vx,vy+2,40,21,K);R(vx+2,vy+1,36,1,'#ffffff');R(vx+1,vy+2,38,20,'#eef3f2');
  R(vx+1,vy+11,38,1,'#cfd6da');R(vx+1,vy+12,38,1,'#ffffff');   // the glass shelf
  R(vx+2,vy+3,1,6,'#ffffff');R(vx+3,vy+3,1,3,'#ffffff');R(vx+2,vy+14,1,4,'#ffffff');   // the glass catches the light
  cf3Spr(vx+3,vy+2,['.rr...rr..','.kkkkkkkk.','kwwwwwwwwk','kwwwwwwwsk','kppppppppk','kSSSSSSSSk','kwwwwwwwsk','kSSSSSSSdk','.kkkkkkkk.'],{k:o,r:'#d9483b',w:'#fffdf7',s:'#eef3f2',p:'#f4a7b9',S:'#f2d16b',d:'#dfa868'});   // a strawberry cream cake
  cf3Spr(vx+15,vy+3,['....r....','.kkkkkkk.','kGGGGGGGk','kCCCCCCCk','kFFFFFFFk','kCCCCCCDk','kCCCCCCDk','.kkkkkkk.'],{k:'#3b2a22',r:'#d9483b',G:'#5a3420',C:'#8a5a36',F:'#f6ead2',D:'#6b4430'});   // chocolate cake
  cf3Spr(vx+27,vy+8,['.rrbbrrbb.','kCCCCCCCCk','.kkkkkkkk.'],{k:o,r:'#d9483b',b:'#6a3aa0',C:'#dfa868'});   // a berry tart
  [['#f4a7b9',vx+2],['#a8e0da',vx+7]].forEach(([c,x])=>cf3Spr(x,vy+17,['.kkkk.','kcccck','kwwwwk','kcccck','.kkkk.'],{k:o,c,w:'#fffdf7'}));   // macarons
  [['#f4a7b9','r'],['#fffdf7','.']].forEach(([c,ch],i)=>cf3Spr(vx+14+i*6,vy+16,['...'+ch+'..','.kwwk.','kwwwwk','kSsSsk','kSsSsk','.kkkk.'],{k:o,r:'#d9483b',w:c,S:'#c99b5c',s:'#caa476'}));   // cupcakes
  cf3Spr(vx+27,vy+18,['..kkkkk..','.kHHDHHk.','kHHDHHDHk','.kkkkkkk.'],{k:o,H:'#dfa868',D:'#c99b5c'});   // a croissant
  R(vx,vy+22,40,8,K);R(vx+1,vy+23,38,6,'#8a5a36');R(vx+1,vy+23,38,1,'#a06c48');R(vx+1,vy+28,38,1,'#6b4430');R(vx+1,vy+24,38,1,'#c99b5c');   // the walnut base with a brass line
  // on the counter: the till, a bell, a tip jar, a little vase
  const tx=x1-30;R(tx,76,14,9,CF_INK);R(tx+1,77,12,7,'#c8a050');R(tx+1,77,12,1,'#e8c870');R(tx+3,72,8,5,CF_INK);R(tx+4,73,6,3,'#2f3a32');R(tx+5,74,3,1,'#8fd17c');
  R(tx+18,81,6,4,CF_INK);R(tx+19,81,4,3,'#e8b84a');R(tx+20,80,2,1,CF_INK);
  R(vx+46,77,7,9,CF_INK);R(vx+47,78,5,7,'#cfe8f0');R(vx+48,81,3,3,'#f2c94c');R(vx+47,78,5,1,'#ffffff');
  R(vx+58,80,4,6,CF_INK);R(vx+59,81,2,4,'#cfe8f0');R(vx+59,77,1,4,'#4f9e43');R(vx+58,75,3,3,'#f4a7b9');}
// a bar stool: a round seat in cognac leather on a dark iron column with a foot ring
// 11 Dec: outlined on every side: a round foot, an iron column with its lit edge, a brass foot ring, a buttoned cognac
// cushion with a rim under it
function cf3Stool(x,y){X.globalAlpha=.22;ell(x+2,y+1,6,1,'#3a2418');X.globalAlpha=1;
  cf3Oval(x+1,y-1,5,1,'#2d2d35','#9f9ca2',null);
  R(x-1,y-17,4,16,CF_INK);R(x,y-17,2,15,'#2d2d35');R(x,y-17,1,15,'#9f9ca2');
  R(x-4,y-8,11,3,CF_INK);R(x-3,y-7,9,1,'#c99b5c');R(x-3,y-7,4,1,'#f2d16b');   // the foot ring
  cf3Spr(x-6,y-21,['...kkkkkkkkk...','.kkhhhcccccckk.','khhhccccccccddk','kcccccccccccddk','kccccccccccdddk','kSSSSSSSSSSSSSk','.kSSSSSSSSSSSk.','...kkkkkkkkk...'],{k:CF_INK,h:'#dfa868',c:'#cf7652',d:'#a06c48',S:'#8a5a36'});}   // the cushion: its top and its side   // a tall bar stool (9 Dec: a seated adult sits higher)
// ---- three different plants ----
// a monstera: big split leaves in a terracotta pot
function cf3Monstera(x,y){X.globalAlpha=.22;ell(x+3,y+1,8,1,'#3a2418');X.globalAlpha=1;
  R(x-6,y-10,13,11,CF_INK);R(x-5,y-9,11,9,'#c9714f');R(x-5,y-9,11,1,'#e08a62');R(x-5,y-3,11,1,'#a85a3e');R(x-6,y-11,13,2,CF_INK);
  [[-9,-20,-1],[8,-19,1],[-4,-28,-1],[5,-30,1],[0,-22,1]].forEach(([dx,dy,d])=>{const cx=x+dx,cy=y+dy;R(x,cy+4,1,y-11-cy-4,'#3c7a34');
    ell(cx,cy,7,5,CF_INK);ell(cx,cy,6,4,'#2f7a3a');ell(cx-d,cy-1,4,2,'#4f9e4f');R(cx,cy-3,1,7,'#1f5a2a');
    for(let k=-2;k<=2;k+=2){R(cx+d*4,cy+k,2,1,CF_INK);}});}   // the splits at the leaf's edge
// a fiddle-leaf fig: a thin trunk, big round leaves up a stem, in a woven basket
function cf3Fig(x,y){X.globalAlpha=.22;ell(x+3,y+1,8,1,'#3a2418');X.globalAlpha=1;
  R(x-6,y-9,13,10,CF_INK);for(let j=0;j<8;j++)R(x-5,y-8+j,11,1,j%2?'#c8a06a':'#d8b47a');for(let i=-4;i<5;i+=3)R(x+i,y-8,1,8,'#b08850');R(x-6,y-10,13,2,CF_INK);
  R(x,y-40,2,30,'#6a4a30');R(x,y-40,1,30,'#8a6a44');
  [[-6,-18],[7,-22],[-6,-28],[6,-33],[-4,-38],[3,-44]].forEach(([dx,dy])=>{const cx=x+dx,cy=y+dy;ell(cx,cy,5,4,CF_INK);ell(cx,cy,4,3,'#3c8a3a');R(cx-2,cy-2,2,1,'#6cbc58');R(cx,cy-3,1,6,'#2f6f2c');});}
// a pothos in a hanging pot, trailing down beside the window
function cf3Pothos(x,y,t){R(x,0,1,y-6,'#8a8478');R(x-5,y-6,11,7,CF_INK);R(x-4,y-5,9,5,'#f3e4c6');R(x-4,y-5,9,1,'#fffdf7');R(x-4,y-2,9,1,'#d8c8a8');
  [[-6,1,10],[-2,1,16],[3,1,12],[6,1,8]].forEach(([dx,dy,len],k)=>{for(let i=0;i<len;i+=3){const sw=Math.round(Math.sin(t*.8+k+i*.3)*.6),px=x+dx+sw,py=y+dy+i;
    R(px,py,1,3,'#3c7a34');R(px+(i%6?1:-2),py,2,2,i%6?'#6cbc58':'#4f9e43');}});
  ell(x,y-7,6,2,CF_INK);ell(x,y-8,5,2,'#4f9e43');}
// ---- flower boxes that aren't all alike: their own lengths, some flowers taller, ivy over one edge ----
function cf3FlowerBox(x0,x1,y,seed,kind){const r=rng(seed),w=x1-x0;
  R(x0,y-4,w,5,CF_INK);R(x0+1,y-3,w-2,3,kind===1?'#6a8a9a':'#a86a44');R(x0+1,y-3,w-2,1,kind===1?'#8aaabb':'#c8885a');
  const col=kind===2?['#b7a6ef','#9a82d8','#fffdf7']:kind===1?['#fffdf7','#f2c94c','#fff0a0']:['#f4a7b9','#e86a6a','#fffdf7','#f2c94c'];
  for(let x=x0+1;x<x1-1;x+=kind===2?2:3){const h=2+Math.floor(r()*(kind===2?6:4));R(x,y-4-h,1,h,'#4f9e43');
    if(r()<.65){const c=col[Math.floor(r()*col.length)];if(kind===2){R(x,y-5-h,1,3,c);}else{R(x-1,y-5-h,3,2,c);R(x,y-6-h,1,1,c);R(x,y-5-h,1,1,kind===1?'#f2c94c':shade(c,-.2));}}
    else R(x+1,y-4-h+1,1,2,'#6cbc58');}
  if(kind===0)for(let k=0;k<3;k++){const ix=x0+3+Math.floor(r()*(w-6));R(ix,y+1,1,3+Math.floor(r()*3),'#3c7a34');R(ix-1,y+3,2,1,'#4f9e43');}}   // ivy over the front

/* ---- the little garden beside the terrace (Sisi, 8 Dec 2026: "an enchanted little garden: a rose arch, lavender, a bird
   bath, irregular stepping stones, a small hidden bench, flowers growing over the edge"). Grass with clover and
   wildflowers, stones that wander from the terrace through the arch to the bench, everything a little overgrown. ---- */
const CF_STONES=[[124,CFH+38,8,5],[136,CFH+33,10,6],[150,CFH+39,7,4],[162,CFH+34,9,6],[176,CFH+38,10,6],[190,CFH+34,7,4],[200,CFH+29,9,5],[210,CFH+33,6,4],[170,CFH+46,4,3],[198,CFH+44,4,3]];   // a wandering path, big and small, some pebbles beside it
function cf3GardenGround(nt){const n=c=>nt>.05?mix(c,'#0e1832',nt*.45):c,x0=CF_TR,x1=CFW+6,y0=CFH-1,y1=CF_TB+4,r=rng(57);
  X.save();X.fillStyle=X.createPattern(cfLawn(),'repeat');X.fillRect(x0,y0,x1-x0,y1-y0);if(nt>.05){X.globalAlpha=nt*.45;X.fillStyle='#0e1832';X.fillRect(x0,y0,x1-x0,y1-y0);}X.restore();
  for(let k=0;k<14;k++){const x=x0+4+Math.floor(r()*(x1-x0-8)),y=y0+6+Math.floor(r()*(y1-y0-12));R(x,y,3,2,n('#5f9a50'));R(x+1,y-1,1,1,n('#8fd17c'));}   // clover, darker tufts
  // the stepping stones: each its own size, a rim of shade, moss in a corner
  CF_STONES.forEach(([x,y,w,h],i)=>{R(x-1,y-1,w+2,h+2,n('#7a8a6a'));R(x,y,w,h,n(i%3?'#d8d0bc':'#cfc6b0'));R(x,y,w,1,n('#ece6d6'));R(x+w-1,y+1,1,h-1,n('#b8ae98'));if(i%2)R(x+1,y+h-2,2,1,n('#7fae5e'));});
  // a ragged edge where the terrace's stones meet the grass, with daisies creeping onto them
  for(let y=y0+2;y<y1-2;y+=5){const d=Math.floor(r()*4);R(x0-d,y,d+1,3,n('#6bb35c'));if(r()<.5){R(x0-d-1,y+1,2,2,n('#fffdf7'));R(x0-d,y+1,1,1,n('#f2c94c'));}}
  // wildflowers and lavender, low ones drawn flat on the grass
  for(let k=0;k<26;k++){const x=x0+6+Math.floor(r()*(x1-x0-12)),y=y0+10+Math.floor(r()*(y1-y0-18));if(CF_STONES.some(([sx,sy,w,h])=>x>sx-2&&x<sx+w+2&&y>sy-2&&y<sy+h+2))continue;
    if(k%3===0){R(x,y-4,1,5,n('#5f8f4a'));R(x+2,y-3,1,4,n('#5f8f4a'));R(x,y-6,1,3,n('#9a82d8'));R(x+2,y-5,1,3,n('#b7a6ef'));R(x+1,y-5,1,2,n('#8a72c8'));}   // lavender
    else{const c=['#fffdf7','#f4a7b9','#f2c94c','#9fc4ef'][k%4];R(x,y-2,1,3,n('#5f8f4a'));R(x-1,y-3,3,1,n(c));R(x,y-4,1,3,n(c));R(x,y-3,1,1,n('#f2c94c'));}}}
// the front edge: a low stone border, lavender and catmint spilling over it onto the path
function cf3GardenFront(t){const x0=CF_TR,x1=CFW+6,y=CF_TB-2,r=rng(63);
  R(x0,y-2,x1-x0,5,'#7a6e5a');for(let x=x0;x<x1;x+=7){const w=5+Math.floor(r()*3);R(x,y-2,w,4,CF_INK);R(x+1,y-1,w-2,2,'#c4b89e');R(x+1,y-1,w-2,1,'#ddd2b8');}
  for(let k=0;k<16;k++){const x=x0+3+Math.floor(r()*(x1-x0-6)),h=4+Math.floor(r()*5),sw=Math.round(Math.sin(t*1.2+k)*.6);
    R(x,y-h,1,h+2,'#5f8f4a');R(x+sw,y-h-2,1,3,k%3?'#9a82d8':'#b7a6ef');if(k%2){R(x+1,y-h+3,2,1,'#6cbc58');R(x+2+sw,y+1,1,3,'#5f8f4a');R(x+2+sw,y+3,1,1,'#b7a6ef');}}}   // spilling over
// the rose arch: two slim white posts, an iron hoop, climbing roses all over it
function cf3RoseArch(t){const [a,b]=CF_ARCH,yb=CF_ARCHY,top=yb-40,r=rng(71);
  [a,b].forEach(x=>{R(x-2,top+8,5,yb-top-8,CF_INK);R(x-1,top+8,3,yb-top-8,'#f6f1e8');R(x+1,top+8,1,yb-top-8,'#d8d0c4');for(let y=top+12;y<yb;y+=6)R(x-1,y,3,1,'#c8c0b4');X.globalAlpha=.25;R(x+1,yb,4,1,'#1f3a1c');X.globalAlpha=1;});
  const cx=(a+b)/2,rx=(b-a)/2;for(let i=0;i<=rx*2;i++){const x=a+i,u=(x-cx)/rx,yy=Math.round(top+8-Math.sqrt(Math.max(0,1-u*u))*8);R(x,yy-1,1,4,CF_INK);R(x,yy,1,2,'#f6f1e8');}
  for(let k=0;k<70;k++){const side=k%3,u=r();let x,y;if(side===0){x=a+Math.round((r()-.5)*4);y=top+8+Math.round(u*(yb-top-12));}else if(side===1){x=b+Math.round((r()-.5)*4);y=top+8+Math.round(u*(yb-top-12));}
    else{const v=(r()*2-1);x=Math.round(cx+v*rx);y=Math.round(top+8-Math.sqrt(1-v*v)*8)+Math.round((r()-.5)*3);}
    R(x-1,y-1,3,3,'#3c7a34');R(x,y,1,1,'#4f9e43');if(k%2){R(x-1,y-2,3,2,CF_INK);R(x,y-2,1,1,k%4===1?'#f4a7b9':'#fffdf7');R(x-1,y-1,1,1,k%4===1?'#e86a8a':'#f6e7c8');}}}
// the bird bath: a stone bowl on a column, water that catches the sky, now and then a little bird
function cf3BirdBath(t){const [x,y]=CF_BATH;ell(x,y,10,3,'#c4bcaa');ell(x,y,9,2,'#d8d0bc');X.globalAlpha=.3;ell(x+3,y+1,8,2,'#1f3a1c');X.globalAlpha=1;
  R(x-4,y-2,9,3,CF_INK);R(x-3,y-2,7,2,'#c4bcaa');R(x-2,y-12,5,11,CF_INK);R(x-1,y-12,3,10,'#d8d0bc');R(x-1,y-12,1,10,'#ece6d6');
  ell(x,y-14,9,3,CF_INK);ell(x,y-15,8,2,'#d8d0bc');ell(x,y-15,6,1,'#9fd4e8');R(x-3,y-16,2,1,'#e8f6fc');
  const b=(Date.now()/1000)%23<7;if(b){const hop=Math.floor(t*3)%4===0?1:0;R(x+3,y-20-hop,4,3,CF_INK);R(x+4,y-20-hop,2,2,'#8a6a4a');R(x+7,y-19-hop,1,1,'#f2c94c');R(x+4,y-21-hop,2,1,CF_INK);R(x+3,y-20-hop,1,1,'#c9714f');}}
// a rose bush, each a little different
function cf3RoseBush(x,y,i){const r=rng(80+i),rr=[8,6,7][i%3];X.globalAlpha=.25;ell(x+3,y+1,rr,2,'#1f3a1c');X.globalAlpha=1;
  disc(x,y-rr,rr+1,CF_INK);disc(x,y-rr,rr,'#3c7a34');disc(x-2,y-rr-2,rr-3,'#4f9e43');R(x-3,y-rr*2+2,2,1,'#6cbc58');
  const c=['#e86a8a','#f4a7b9','#fffdf7'][i%3];for(let k=0;k<5;k++){const px=x-rr+2+Math.floor(r()*(rr*2-3)),py=y-rr*2+3+Math.floor(r()*(rr*2-4));R(px-1,py-1,3,3,CF_INK);R(px,py,1,1,c);R(px-1,py-1,1,1,c);}}
// the hidden bench: weathered wood, curled iron ends, half behind the lavender and a rose
function cf3GBenchBack(){const [x,y]=CF_GBENCH;R(x-14,y-22,29,4,CF_INK);R(x-13,y-21,27,2,'#a89070');R(x-13,y-21,27,1,'#c8b090');R(x-14,y-17,29,3,CF_INK);R(x-13,y-16,27,1,'#a89070');
  [x-14,x+13].forEach(px=>{R(px,y-22,2,22,CF_INK);R(px,y-13,1,2,'#5a5a64');});}
function cf3GBenchFront(x,y){const [bx]=CF_GBENCH;R(bx-15,y-11,31,4,CF_INK);R(bx-14,y-10,29,2,'#b89a78');R(bx-14,y-10,29,1,'#d4b890');R(bx-14,y-7,2,7,CF_INK);R(bx+13,y-7,2,7,CF_INK);}
function cf3GBench(){const [x,y]=CF_GBENCH;X.globalAlpha=.3;ell(x+3,y+1,17,3,'#1f3a1c');X.globalAlpha=1;cf3GBenchBack();cf3GBenchFront(x,y);}

/* ---------- around the café (Sisi, 8 Dec 2026: "instead of the endless green, let the surroundings run out naturally:
   trees, little paths, grass, the odd flower"; "a small living world, not a game board with controls around it").
   The garden's own lawn, a hedge hugging the walls, a sand path from the door that wanders off into the trees, a few
   single trees, and further out a canopy that grows denser and darker: the world fades out instead of stopping.
   Static, so it is drawn once into a layer (cf3NatCv) and only copied each frame; rebuilt when the season changes. ---------- */
const CF3_NAT={x0:-280,y0:-330,x1:CFW+280,y1:CF_TB+330};   // the layer's extent in room pixels (past it: the deep canopy colour)
const CF3_DEEP='#1c3324';
let cf3NatCv=null,cf3NatKey='';
function cf3NatDist(x,y){const dx=x<-12?-12-x:x>CFW+12?x-CFW-12:0,dy=y<-14?-14-y:y>CF_TB+8?y-CF_TB-8:0;return Math.hypot(dx,dy);}   // from the house's outer edge
function cf3PathPts(){return [[CF_DX,CF_TB+4],[CF_DX,CF_TB+30],[CF_DX-6,CF_TB+52],[CF_DX-24,CF_TB+70],[CF_DX-56,CF_TB+80],[CF_DX-100,CF_TB+86],[CF_DX-150,CF_TB+98],[CF_DX-200,CF_TB+120]];}
function cf3Crown(x,y,r,t,win){   // one tree top seen from above; t 0 = garden green, 1 = deep in the forest
  const c0=mix('#2f6e2e',CF3_DEEP,t),c1=mix('#3c8a3a',CF3_DEEP,t*.92),c2=mix('#4f9e43',CF3_DEEP,t*.85),c3=mix('#6cbc58',CF3_DEEP,t*.8);
  X.globalAlpha=.25*(1-t*.6);ell(x+2,y+r-1,r,3,'#16281c');X.globalAlpha=1;
  disc(x,y,r,c0);disc(x-1,y-1,r-1,c1);disc(x-2,y-2,Math.max(2,r-3),c2);disc(x-Math.round(r*.4),y-Math.round(r*.45),Math.max(1,Math.round(r*.35)),c3);
  if(win&&t<.7)snowCap(x,y,r);}
function cf3NearPath(x,y,m){const P=cf3PathPts();for(let i=0;i<P.length-1;i++){const [ax,ay]=P[i],[bx,by]=P[i+1],dx=bx-ax,dy=by-ay,k=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1);if(Math.hypot(x-ax-dx*k,y-ay-dy*k)<m)return true;}return false;}
function cf3Nature(L,T,Rt,B){const win=winterOn(),key=win?'w':'s';
  if(!cf3NatCv||cf3NatKey!==key){const {x0,y0,x1,y1}=CF3_NAT;cf3NatCv=document.createElement('canvas');cf3NatCv.width=x1-x0;cf3NatCv.height=y1-y0;
    const cx=cf3NatCv.getContext('2d'),keep=X;cx.imageSmoothingEnabled=false;cx.translate(-x0,-y0);try{X=cx;cf3NatDraw(win);}catch(e){}finally{X=keep;}cf3NatKey=key;}
  R(L,T,Rt-L,B-T,'#7dc46c');const {x0,y0}=CF3_NAT;g.imageSmoothingEnabled=false;g.drawImage(cf3NatCv,x0,y0);}
