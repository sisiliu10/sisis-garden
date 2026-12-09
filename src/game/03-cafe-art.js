/* ================= Café Ida, the furniture and the room's surfaces, drawn new (Sisi, 8 Dec 2026) =================
   "Focus on environmental art quality rather than rearranging existing assets": a herringbone parquet, cream tiles behind
   the bar, a patterned vintage rug, an upholstered booth under the window, a real bar (the heart of the café: a back
   counter with a two-group espresso machine, a grinder, a sink, shelves of cups and tins, a big cake vitrine), wider
   bentwood chairs, a long table with a bench you can see, three different plants, flower boxes that aren't all alike.
   One light: from the window at the top left, so every shadow falls down and to the right.
   All on the game-pixel grid, outlined in ink like the rest of the game. */

// ---- the floor: a herringbone parquet in warm honey and walnut, cached as one 16 x 16 tile ----
let cf3Floor=null;
function cf3FloorTile(){if(cf3Floor)return cf3Floor;const c=document.createElement('canvas');c.width=32;c.height=16;const x=c.getContext('2d');
  const P=(a,b,w,h,col)=>{x.fillStyle=col;const ax=((a%32)+32)%32;x.fillRect(ax,b,w,h);x.fillRect(ax-32,b,w,h);};   // wraps round the tile
  // plain oak boards like the cottage's (Sisi, 8 Dec 2026: the herringbone read as a blur next to the sharp furniture):
  // long boards in rows 4 px high, a crisp seam under each, the ends staggered, a knot here and there
  const tones=['#d2ad80','#caa476','#d6b388','#c69f72'];
  for(let r=0;r<4;r++){const y=r*4,off=[0,19,9,27][r];
    P(off,y,32,3,tones[r]);P(off,y,32,1,'#dab78c');P(off,y,1,3,'#b89068');   // one long board per row, its end somewhere else in each row
    P(0,y+3,32,1,'#bc966c');}
  P(6,6,2,1,'#b89068');P(24,13,2,1,'#b89068');
  cf3Floor=c;return c;}
// ---- behind the bar: small cream tiles with a pale grout and a green edge band ----
function cf3BarTiles(x0,y0,x1,y1){for(let y=y0;y<y1;y+=6)for(let x=x0+((y-y0)/6%2?3:0)-3;x<x1;x+=6){const a=Math.max(x0,x),b=Math.min(x1,x+6);if(b<=a)continue;
    R(a,y,b-a,Math.min(6,y1-y),'#f3ead6');R(a,y,b-a,1,'#fbf6ea');R(Math.min(x1-1,x+5),y,1,Math.min(6,y1-y),'#dcd0b8');R(a,Math.min(y1-1,y+5),b-a,1,'#dcd0b8');}
  R(x0,y1,x1-x0,2,'#5f8a5a');R(x0,y1,x1-x0,1,'#7fae76');}
// ---- a vintage rug: a deep red field, an ink-blue border with a cream zigzag, a medallion, small motifs, fringes ----
function cf3Rug(x0,y0,x1,y1){const w=x1-x0,h=y1-y0;
  X.globalAlpha=.25;R(x0+2,y0+2,w,h,'#3a2418');X.globalAlpha=1;
  R(x0,y0,w,h,'#6f8a86');R(x0+2,y0+2,w-4,h-4,'#ece0c6');R(x0+4,y0+4,w-8,h-8,'#7f9a92');R(x0+6,y0+6,w-12,h-12,'#c49480');   // faded: dusty rose, sage, cream
  for(let x=x0+3;x<x1-3;x+=4){R(x,y0+1,2,1,'#d8b4a0');R(x+2,y0+2,2,1,'#d8b4a0');R(x,y1-2,2,1,'#d8b4a0');R(x+2,y1-3,2,1,'#d8b4a0');}   // a zigzag in the border
  for(let y=y0+3;y<y1-3;y+=4){R(x0+1,y,1,2,'#d8b4a0');R(x1-2,y,1,2,'#d8b4a0');}
  const cx=Math.round((x0+x1)/2),cy=Math.round((y0+y1)/2);   // the medallion: a stepped diamond
  for(let k=0;k<5;k++){const ww=(5-k)*2;R(cx-ww,cy-k,ww*2,1,'#d4a690');R(cx-ww,cy+k,ww*2,1,'#d4a690');}   // a quiet diamond (Sisi: fewer small details than the people have)
  [[x0+16,y0+12],[x1-17,y0+12],[x0+16,y1-13],[x1-17,y1-13]].forEach(([mx,my])=>{R(mx-2,my,5,1,'#ece0c6');R(mx,my-2,1,5,'#ece0c6');R(mx,my,1,1,'#7f9a92');});   // little stars in the corners
  X.globalAlpha=.08;R(x0+6,y0+6,w-12,3,'#ffffff');X.globalAlpha=1;   // the pile catches the window's light
  for(let y=y0+1;y<y1-1;y+=2){R(x0-2,y,2,1,'#ece0c6');R(x1,y,2,1,'#ece0c6');}}   // fringes at the short ends
// a round braided rug in rings (two colourways)
function cf3RoundRug(cx,cy,rx,ry,k){const C=k?['#8a9a7a','#c8b48a','#a8b890','#e0d0a8']:['#9a6a5a','#d8c0a0','#b88a70','#ecdcbc'];
  X.globalAlpha=.22;ell(cx+2,cy+2,rx,ry,'#3a2418');X.globalAlpha=1;
  for(let i=0;i<6;i++){const f=1-i/6;ell(cx,cy,Math.max(2,Math.round(rx*f)),Math.max(1,Math.round(ry*f)),C[i%4]);}
  for(let a=0;a<40;a++){const t=a/40*6.283;R(Math.round(cx+Math.cos(t)*(rx-1)),Math.round(cy+Math.sin(t)*(ry-1)),1,1,C[1]);}}
// a floor lamp: a brass stem and a pleated linen shade
function cf3FloorLamp(x,y){X.globalAlpha=.22;ell(x+2,y+1,5,1,'#3a2418');X.globalAlpha=1;ell(x,y,4,1,CF_INK);R(x,y-36,1,36,'#a88a4a');R(x-1,y-36,1,36,CF_INK);
  R(x-6,y-46,13,10,CF_INK);R(x-5,y-45,11,8,'#f2e2c0');for(let k=-4;k<6;k+=2)R(x+k,y-45,1,8,'#e2cca0');R(x-5,y-45,11,1,'#fff6e2');}
// the water station by the right wall: a narrow oak sideboard with a carafe, glasses, cutlery in a pot, napkins
function cf3Water(x,y){X.globalAlpha=.22;R(x-1,y,16,3,'#3a2418');X.globalAlpha=1;
  R(x-2,y-18,18,18,CF_INK);R(x-1,y-17,16,16,'#a8744a');R(x-1,y-17,16,2,'#d29c68');R(x,y-13,6,11,'#946238');R(x+8,y-13,6,11,'#946238');R(x+5,y-9,1,2,'#e8c870');R(x+7,y-9,1,2,'#e8c870');
  R(x,y-25,5,8,CF_INK);R(x+1,y-24,3,7,'#cfe8f0');R(x+1,y-21,3,4,'#a8d8f0');R(x+1,y-24,1,7,'#ffffff');R(x+1,y-27,3,2,'#8fc46a');   // a carafe with mint
  [[x+6,0],[x+9,1]].forEach(([gx])=>{R(gx,y-21,3,4,CF_INK);R(gx+1,y-20,1,3,'#e6f4f8');});R(x+12,y-22,3,5,'#c8a050');R(x+12,y-24,1,2,'#d8dce4');R(x+14,y-25,1,3,'#d8dce4');}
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
  [x0+6,x1-10].forEach(x=>{R(x,y+1,4,9,CF_INK);R(x+1,y+1,2,8,'#3a2a22');});R(x0+8,y+6,w-16,2,CF_INK);
  R(x0,y-11,w,12,CF_INK);R(x0+1,y-10,w-2,9,'#f2ede2');R(x0+1,y-10,w-2,1,'#ffffff');for(let k=0;k<4;k++)R(x0+8+k*17,y-8+(k%2)*3,6,1,'#dcd4c4');   // marble with a vein
  R(x0+1,y-1,w-2,2,'#c9a050');R(x0+1,y-1,w-2,1,'#e8c870');
  cfCup(x0+14,y-5);cfSteamAt(x0+14,y-8,t,12);cfCup(x0+56,y-6);
  const f=Math.floor(t*6)%3,kx=x0+36;R(kx,y-9,5,6,CF_INK);R(kx+1,y-8,3,4,'#e8b06a');R(kx+1,y-8,3,1,'#f4d29a');R(kx+2,y-11-(f===1?1:0),1,2,'#ffb347');}   // a candle
// ---- the long table's front bench: you see its seat and legs, so the table clearly has places on both sides ----
function cf3FrontBench(){const {x0,x1,y}=CF_LONG,yb=y+12;
  X.globalAlpha=.2;R(x0+8,yb+7,x1-x0-10,2,'#3a2418');X.globalAlpha=1;
  [x0+8,x1-12].forEach(x=>{R(x,yb+1,4,7,CF_INK);R(x+1,yb+1,2,6,'#c0915e');});
  R(x0+4,yb-4,x1-x0-8,6,CF_INK);R(x0+5,yb-3,x1-x0-10,4,'#d8ae78');R(x0+5,yb-3,x1-x0-10,1,'#f0d0a0');R(x0+5,yb,x1-x0-10,1,'#b8885a');}
// ---- a bentwood chair, wider (Sisi: "the chairs are extremely narrow"): a round steam-bent back with a ring, a cane seat ----
const CF3_CH=['....kkkkkkk....','..kkwwwwwwwkk..','.kwwkkkkkkkwwk.','.kwk.......kwk.','.kwk..kkk..kwk.','.kwk.kwwwk.kwk.','.kwk.kw.wk.kwk.','.kwk.kwwwk.kwk.',
  '.kwk..kkk..kwk.','.kwk.......kwk.','.kwk.......kwk.','.kwk.......kwk.','.kwk.......kwk.','.kwk.......kwk.','.kwk.......kwk.'];
function cf3ChairBack(cx,y){X.globalAlpha=.2;R(cx-5,y,13,2,'#3a2418');X.globalAlpha=1;
  CF3_CH.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='k')R(cx-7+i,y-25+j,1,1,CF_INK);else if(c==='w')R(cx-7+i,y-25+j,1,1,j<3&&i<8?'#d09858':'#b07440');}));
  if(cx===CF_LOVE[0]-23){R(cx-6,y-24,5,9,CF_INK);R(cx-5,y-23,3,8,'#c95a4a');R(cx-5,y-23,1,8,'#e07a68');R(cx-5,y-16,3,1,'#a8443a');}}   // a coat over this one
function cf3SeatFront(cx,y){R(cx-8,y-11,17,5,CF_INK);for(let k=-7;k<=7;k++)R(cx+k,y-10,1,3,(k+cx)%2?'#e0be76':'#c8a05a');R(cx-7,y-10,15,1,'#f0d494');
  R(cx-7,y-6,1,6,CF_INK);R(cx+7,y-6,1,6,CF_INK);R(cx-6,y-6,1,5,'#a8743e');R(cx+6,y-6,1,5,'#a8743e');R(cx-6,y-3,13,1,CF_INK);R(cx-5,y-3,11,1,'#a8743e');}
// a chair pulled up to the long table, seen from behind: its back towards you; three of them, not quite matching
function cf3ChairFromBehind(cx,y,k){const w=['#b07440','#8a5a36','#c08850'][k%3],hi=['#d09858','#a8744a','#dcaa6a'][k%3];
  X.globalAlpha=.2;R(cx-5,y,13,2,'#3a2418');X.globalAlpha=1;
  [-6,5].forEach(d=>{R(cx+d,y-9,2,9,CF_INK);R(cx+d+(d<0?1:0),y-9,1,8,w);});   // the back legs
  R(cx-7,y-11,15,3,CF_INK);R(cx-6,y-11,13,1,hi);R(cx-6,y-10,13,1,w);   // the seat's rim
  CF3_CH.slice(0,9).forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='k')R(cx-7+i,y-20+j,1,1,CF_INK);else if(c==='w')R(cx-7+i,y-20+j,1,1,j<3&&i<8?hi:w);}));}   // the round back, towards you
function cf3Chair(cx,y){cf3ChairBack(cx,y);cf3SeatFront(cx,y);}
// a chair on the far side of the long table, facing you: only its round back shows above the table top (ty: the table's far
// edge); three of them, matching the three pushed in from the front (Sisi, 9 Dec 2026: "looks half-finished")
function cf3ChairFar(cx,ty,k){const w=['#c08850','#b07440','#8a5a36'][k%3],hi=['#dcaa6a','#d09858','#a8744a'][k%3];
  CF3_CH.slice(0,11).forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='k')R(cx-7+i,ty-10+j,1,1,CF_INK);else if(c==='w')R(cx-7+i,ty-10+j,1,1,j<3&&i<8?hi:w);}));}
// ---- a round café table, bigger: a white marble top with a soft shadow on its far side, a cast-iron foot ----
function cf3RoundTop(x,y){X.globalAlpha=.22;ell(x+3,y+1,13,2,'#3a2418');X.globalAlpha=1;
  R(x-1,y-8,3,8,CF_INK);R(x,y-8,1,7,'#4a4a56');R(x-6,y-1,13,1,CF_INK);R(x-5,y-2,11,1,'#4a4a56');
  ell(x,y-12,18,6,CF_INK);ell(x,y-13,17,5,'#f6f1e8');ell(x+2,y-12,15,3,'#ece4d4');ell(x-4,y-15,8,1,'#ffffff');R(x-16,y-12,33,1,'#d9d2c4');}
// ---- the bar (the heart of the café): the back wall's shelves, the back counter with the machine, grinder and sink ----
function cf3BackBar(t,nt){const x0=CF_BAR[0],x1=CF_BAR[1];
  // (the shelves of cups and tins gave way to the window on the right: the café is portrait since 8 Dec 2026)
  [[x0+48,'#e8b86a'],[x0+58,'#6a3a22'],[x0+68,'#8bbf6a']].forEach(([x,c])=>{R(x,26,8,11,CF_INK);R(x+1,27,6,10,'#d8eef4');R(x+1,30,6,7,c);R(x+1,27,1,10,'#ffffff');R(x+1,25,6,2,'#a8744a');});   // jars: beans, more beans, matcha
  // the back counter: a worktop on cupboards, all along the wall
  R(x0,36,x1-x0,5,CF_INK);R(x0+1,37,x1-x0-2,3,'#e8d8b8');R(x0+1,37,x1-x0-2,1,'#fff6e2');
  R(x0,41,x1-x0,15,CF_INK);R(x0+1,41,x1-x0-2,14,'#8a5a36');R(x0+1,47,x1-x0-2,1,'#6a4228');R(x0+1,41,x1-x0-2,1,'#a8744a');   // open oak shelves under the worktop (Sisi, 9 Dec 2026: the bar was too heavy)
  // on the shelves, in calm groups with space between: stacked cups, a row of glasses, tins, a few plates standing up
  [[x0+8,'cups'],[x0+40,'tins'],[x0+92,'glass'],[x0+146,'plates']].forEach(([x,k])=>{
    if(k==='cups')[0,6,12].forEach(d=>{R(x+d,43,5,4,'#fffdf7');R(x+d,43,5,1,'#e8e0d0');R(x+d,50,5,5,'#fffdf7');R(x+d,50,5,1,'#e8e0d0');});
    if(k==='tins')[0,7,14].forEach((d,i)=>{const c=['#c8604a','#5f8f74','#e8b84a'][i];R(x+d,42,5,5,c);R(x+d,42,5,1,shade(c,.25));});
    if(k==='glass')[0,4,8,12].forEach(d=>{R(x+d,50,3,5,'#cfe8f0');R(x+d,50,1,5,'#ffffff');});
    if(k==='plates')[0,3,6].forEach(d=>{R(x+d,42,2,5,'#8fc4e8');R(x+d,42,1,5,'#d8eef8');});});
  // the espresso machine: two group heads, a pressure gauge, a steam wand, the cup tray on top
  const mx=CF_MACH;R(mx,14,42,23,CF_INK);R(mx+1,15,40,21,'#d8dce4');R(mx+1,15,40,2,'#f4f6fa');R(mx+38,17,3,18,'#a8aebc');R(mx+1,30,40,1,'#a8aebc');
  R(mx+3,12,36,3,CF_INK);R(mx+4,12,34,1,'#c8a050');[[mx+6,'#fffdf7'],[mx+14,'#f4a7b9'],[mx+22,'#fffdf7']].forEach(([x,c])=>{R(x,7,6,5,CF_INK);R(x+1,8,4,3,c);});   // cups warming on top
  disc(mx+21,21,4,CF_INK);disc(mx+21,21,3,'#fffdf7');R(mx+21,19,1,2,'#d9483b');   // the gauge
  [mx+8,mx+30].forEach(x=>{R(x-3,31,8,3,CF_INK);R(x-2,31,6,2,'#6a6476');R(x+4,32,6,2,CF_INK);R(x-1,34,4,2,'#3a3440');});   // two group heads with their handles
  R(mx+30,36,1,0,CF_INK);R(mx-3,18,2,14,'#a8aebc');R(mx-4,31,3,1,'#a8aebc');   // the steam wand
  const p=(t*.9)%3.2;if(p<1.2){X.globalAlpha=Math.max(0,.6-p*.5);R(mx-5,27-Math.round(p*9),2,2,'#ffffff');R(mx-6+Math.round(Math.sin(p*5)),23-Math.round(p*10),2,2,'#ffffff');X.globalAlpha=1;}
  // the grinder: a hopper of beans on a dark body
  const gx=mx+48;R(gx,20,9,17,CF_INK);R(gx+1,21,7,15,'#3a3440');R(gx+1,21,1,15,'#5a5466');R(gx-1,12,11,9,CF_INK);R(gx,13,9,7,'#d8eef4');R(gx,16,9,4,'#6a3a22');R(gx+1,17,1,1,'#8a5a36');
  // the sink with its tap, a tea towel over the edge
  const sx=gx+14;R(sx,34,20,3,CF_INK);R(sx+1,35,18,1,'#a8aebc');R(sx+8,26,2,9,CF_INK);R(sx+8,26,7,2,CF_INK);R(sx+13,28,2,2,'#a8aebc');
  R(sx+3,37,6,8,CF_INK);R(sx+4,37,4,7,'#e8f0f6');R(sx+4,40,4,1,'#9fc4ef');
  // a stack of saucers and the milk jugs
  [0,2,4].forEach(k=>{R(x1-24,34-k,10,2,CF_INK);R(x1-23,34-k,8,1,'#fffdf7');});R(x1-12,28,6,8,CF_INK);R(x1-11,29,4,7,'#c8ccd6');R(x1-11,29,1,7,'#f4f6fa');}
// ---- the front counter: a thick oak top, a paneled front with the name board, the cake vitrine on its left end ----
function cf3FrontCounter(t){const x0=CF_BAR[0]+10,x1=CF_BAR[1]-2;
  X.globalAlpha=.25;R(x0+4,111,x1-x0,3,'#3a2418');X.globalAlpha=1;
  R(x0,84,x1-x0,6,CF_INK);R(x0+1,85,x1-x0-2,4,'#ecca94');R(x0+1,85,x1-x0-2,1,'#fbe4b8');R(x0+1,88,x1-x0-2,1,'#d4ab76');
  R(x0+1,90,x1-x0-2,21,CF_INK);R(x0+2,90,x1-x0-4,20,'#b07a4a');R(x0+2,90,x1-x0-4,1,'#d29c68');   // a warm oak front of narrow boards (Sisi: the green block was too heavy)
  for(let x=x0+5;x<x1-4;x+=5){R(x,91,1,17,'#946238');R(x+1,91,1,17,'#c08a56');}
  R(x0+2,107,x1-x0-4,3,'#7a4a2c');R(x0+2,110,x1-x0-4,1,'#c8a050');   // the kick and a brass foot rail
  // no name board on the counter (Sisi, 8 Dec 2026: "not nice, the CAFE IDA sign away"): just the panels
  // the cake vitrine: a curved glass case with three shelves of cakes
  const vx=x0+4,vy=56;R(vx,vy,40,30,CF_INK);R(vx+1,vy+1,38,22,'#e6f4f8');R(vx+1,vy+1,38,2,'#ffffff');R(vx+1,vy+11,38,1,'#c9d4dc');
  R(vx+3,vy+5,10,5,'#fffdf7');R(vx+3,vy+5,10,1,'#f3efe6');R(vx+5,vy+7,2,2,'#e8a0b0');R(vx+9,vy+7,2,2,'#e8a0b0');   // a roll cake
  R(vx+15,vy+4,9,6,'#6a3a24');R(vx+15,vy+4,9,1,'#f3e4c6');R(vx+19,vy+3,2,1,'#d9483b');   // chocolate cake
  R(vx+27,vy+6,10,4,'#d8a066');R(vx+27,vy+5,10,1,'#d9483b');R(vx+29,vy+5,2,1,'#5a3a9a');   // a berry tart
  R(vx+3,vy+15,5,5,'#f2d16b');R(vx+3,vy+15,5,1,'#fff0a0');R(vx+10,vy+15,5,5,'#f2d16b');R(vx+18,vy+15,4,4,'#c98a4a');R(vx+18,vy+13,4,2,'#f4a7b9');R(vx+24,vy+15,4,4,'#c98a4a');R(vx+24,vy+13,4,2,'#fffdf7');
  R(vx+30,vy+16,7,3,'#e8a84a');R(vx+30,vy+16,7,1,'#f6c878');
  R(vx+1,vy+23,38,6,'#f3e4c6');R(vx+1,vy+23,38,1,'#fffdf7');X.globalAlpha=.5;R(vx+2,vy+2,1,9,'#ffffff');R(vx+3,vy+2,1,3,'#ffffff');X.globalAlpha=1;
  // on the counter: the till, a bell, a tip jar, a little vase
  const tx=x1-30;R(tx,76,14,9,CF_INK);R(tx+1,77,12,7,'#c8a050');R(tx+1,77,12,1,'#e8c870');R(tx+3,72,8,5,CF_INK);R(tx+4,73,6,3,'#2f3a32');R(tx+5,74,3,1,'#8fd17c');
  R(tx+18,81,6,4,CF_INK);R(tx+19,81,4,3,'#e8b84a');R(tx+20,80,2,1,CF_INK);
  R(vx+46,77,7,9,CF_INK);R(vx+47,78,5,7,'#cfe8f0');R(vx+48,81,3,3,'#f2c94c');R(vx+47,78,5,1,'#ffffff');
  R(vx+58,80,4,6,CF_INK);R(vx+59,81,2,4,'#cfe8f0');R(vx+59,77,1,4,'#4f9e43');R(vx+58,75,3,3,'#f4a7b9');}
// a bar stool: a round seat in cognac leather on a dark iron column with a foot ring
function cf3Stool(x,y){X.globalAlpha=.22;ell(x+2,y+1,6,1,'#3a2418');X.globalAlpha=1;
  R(x,y-16,2,16,'#3a3440');R(x-4,y-6,10,2,CF_INK);R(x-3,y-6,8,1,'#6a6476');R(x-4,y-1,10,1,CF_INK);ell(x+1,y-17,7,3,CF_INK);ell(x+1,y-18,6,2,'#a8642e');R(x-3,y-20,6,1,'#d08a50');}   // a tall bar stool (9 Dec: a seated adult sits higher)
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
function cf3NatDraw(win){const r=rng(808),{x0,y0,x1,y1}=CF3_NAT;
  // lawn
  {const t=document.createElement('canvas');t.width=t.height=96;const tx=t.getContext('2d'),rr=rng(77),L=['#7dc46c','#6bb35c','#74bd64','#6bb35c','#8fd17c'];   // the garden's lawn, without its coloured specks (Vera: they read as confetti)
   const P=(a,b,w,h,col)=>{tx.fillStyle=col;tx.fillRect(a,b,w,h);};P(0,0,96,96,L[0]);
   for(let i=0;i<100;i++){const a=Math.floor(rr()*91),b=2+Math.floor(rr()*92),col=rr()<.5?L[3]:L[4];P(a,b,1,2,col);P(a+2,b,1,2,col);P(a+1,b+1,1,1,col);}
   X.save();X.fillStyle=X.createPattern(t,'repeat');X.fillRect(x0,y0,x1-x0,y1-y0);X.restore();}
  // the house's soft shadow on the grass, right and below
  X.globalAlpha=.18;R(CFW+12,-6,5,CF_TB+10,'#1f4a1c');R(-6,CF_TB+8,CFW+23,4,'#1f4a1c');X.globalAlpha=1;
  // the sand path from the door, wandering left into the trees; a few stepping stones from the little garden to the right
  const P=cf3PathPts();
  for(let i=0;i<P.length-1;i++){const [ax,ay]=P[i],[bx,by]=P[i+1],n=Math.ceil(Math.hypot(bx-ax,by-ay));
    for(let k=0;k<=n;k++){const x=Math.round(ax+(bx-ax)*k/n),y=Math.round(ay+(by-ay)*k/n);R(x-9,y-1,18,3,'#c4a978');}
    for(let k=0;k<=n;k++){const x=Math.round(ax+(bx-ax)*k/n),y=Math.round(ay+(by-ay)*k/n);R(x-8,y-1,16,3,'#d8c08f');if(k%5===2)R(x-5+((x*7+y)%9),y,2,1,'#bfa577');}}
  // a few flowers, only in clusters by the path and at the bushes: snowdrops in winter, otherwise the garden's colours
  const bloom=(cx,cy)=>{for(let k=0;k<3+Math.floor(r()*3);k++){const fx=Math.round(cx+r()*10-5),fy=Math.round(cy+r()*6-3);
    R(fx,fy+1,1,2,'#3c8a3a');if(win){R(fx,fy,1,1,'#ffffff');R(fx+1,fy+1,1,1,'#e6ecef');}else R(fx,fy,1,1,['#f2c94c','#ffffff','#f4a7b9'][Math.floor(r()*3)]);}};
  cf3PathPts().forEach(([x,y],i)=>{if(i%2===0)bloom(x+(i%4?14:-14),y+2);});
  // everything that stands up: hedge bushes along the walls, single trees, and the canopy further out; drawn top to bottom
  const items=[];
  const hedge=(x,y,rr)=>items.push({y,d:()=>{X.globalAlpha=.2;ell(x+2,y+2,rr,2,'#1f4a1c');X.globalAlpha=1;disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-2,y-rr+1,2,1,'#6cbc58');
    if(win)snowCap(x,y,rr);else if(((x*13+y*7)%9)===0)R(x+1,y-1,1,1,'#e2483c');}});
  // bushes in loose clumps against the walls, with gaps (a closed hedge all round read like a frame: Sisi wants a world)
  const clump=(x,y,n)=>{if(n>1)bloom(x+n*7,y+5);for(let k=0;k<n;k++)hedge(x+k*7-((k*5)%3),y+((k*7)%4)-2,4+((x+k*3)%3));};
  [[-22,-20,4],[60,-19,3],[150,-21,5],[262,-20,3],[CFW-10,-19,3],[-20,40,1],[-24,110,2],[-19,200,1],[-21,262,2],
   [CFW+16,30,1],[CFW+20,140,2],[CFW+17,250,1],[8,CF_TB+12,2],[100,CF_TB+13,3],[196,CF_TB+11,2],[CFW-30,CF_TB+12,3]].forEach(([x,y,n])=>clump(x,y,n));
  for(let i=0;i<26;i++){const x=Math.round(x0+r()*(x1-x0)),y=Math.round(y0+r()*(y1-y0)),d=cf3NatDist(x,y);if(d<22||d>90)continue;if(cf3NearPath(x,y,14))continue;hedge(x,y,3+Math.floor(r()*3));}   // a few on their own in the grass
  [[-64,40,11],[CFW+66,120,10],[236,CF_TB+86,11],[-46,-60,10],[CFW+60,-70,9],[-110,300,10],[40,CF_TB+150,10],[CFW+120,CF_TB+60,11]]   /* a few single trees, far apart */
    .forEach(([x,y,rr])=>items.push({y:y+rr,d:()=>{R(x-2,y+rr-6,4,7,'#7a4f33');R(x-2,y+rr-6,1,7,'#9a6a46');cf3Crown(x,y,rr,0,win);}}));
  // no wood all round any more (Sisi, 8 Dec 2026: "not forest everywhere when I zoom out, only rarely"): the lawn runs on
  items.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  X.globalAlpha=1;}
function cf3Nature(L,T,Rt,B){const win=winterOn(),key=win?'w':'s';
  if(!cf3NatCv||cf3NatKey!==key){const {x0,y0,x1,y1}=CF3_NAT;cf3NatCv=document.createElement('canvas');cf3NatCv.width=x1-x0;cf3NatCv.height=y1-y0;
    const cx=cf3NatCv.getContext('2d'),keep=X;cx.imageSmoothingEnabled=false;cx.translate(-x0,-y0);try{X=cx;cf3NatDraw(win);}catch(e){}finally{X=keep;}cf3NatKey=key;}
  R(L,T,Rt-L,B-T,'#7dc46c');const {x0,y0}=CF3_NAT;g.imageSmoothingEnabled=false;g.drawImage(cf3NatCv,x0,y0);}
