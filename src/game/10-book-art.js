/* ================= the friend book's pictures (10-book.js) =================
   One art pixel = `--q` CSS pixels (3) in the whole book. Three sources: the game's own stickers by key (`fbkStk`), a few
   drawn here (`FBK_ART`), and photos (`fbkPhoto`): a real piece of the garden, café, forest … out of book.png
   (tools/book_pics.py) with the people in it. */
const FBK_ART={   /* 16 x 16, the ink line round it comes by itself */
  mag:P=>{pxGrid(P,['..wwww..','.wbbbbw.','wbllbbbw','wblbbbbw','wbbbbbbw','wbbbbbbw','.wbbbbw.','..wwww..'],1,1,{w:'#c99b5c',b:'#9fc4ef',l:'#fffdf7'});[0,1,2,3,4].forEach(i=>P(8+i,8+i,2,2,'#8a5a36'));},
  gate:P=>{P(1,3,14,3,'#d9483b');P(3,1,10,2,'#d9483b');P(3,2,8,1,'#e8506c');P(2,6,12,8,'#f6ead2');P(6,8,4,6,'#8a5a36');P(9,11,1,1,'#ffd23f');P(3,8,2,2,'#9fc4ef');P(11,8,2,2,'#9fc4ef');P(1,13,4,2,'#5c9a3c');P(11,13,4,2,'#5c9a3c');},
  letter:P=>LTR_STK(P),pic:P=>LTR_PIC_STK(P),
  sun:P=>{P(4,4,8,8,'#ffd23f');P(5,3,6,10,'#ffd23f');P(3,5,10,6,'#ffd23f');P(6,6,1,2,'#2a2430');P(9,6,1,2,'#2a2430');P(6,9,4,1,'#8a5a36');P(5,8,1,1,'#f4a7b9');P(10,8,1,1,'#f4a7b9');[[7,0,2,2],[7,14,2,2],[0,7,2,2],[14,7,2,2],[2,2,2,2],[12,2,2,2],[2,12,2,2],[12,12,2,2]].forEach(q=>P(...q,'#f2a03a'));},
  moon:P=>{P(5,1,5,1,'#f2d16b');P(3,2,6,1,'#f2d16b');P(2,3,6,2,'#f2d16b');P(1,5,6,5,'#f2d16b');P(2,10,6,2,'#f2d16b');P(3,12,8,1,'#f2d16b');P(5,13,6,1,'#f2d16b');P(7,11,2,1,'#f2d16b');P(3,5,1,4,'#fffdf7');P(12,3,1,3,'#fffdf7');P(11,4,3,1,'#fffdf7');P(12,9,1,1,'#fffdf7');},
  boots:P=>{for(const a of [0,8]){P(a+1,2,4,8,'#e8506c');P(a+1,9,6,3,'#e8506c');P(a+6,10,1,2,'#e8506c');P(a+1,2,4,2,'#f4a7b9');P(a+4,4,1,5,'#c9384e');P(a+1,12,6,1,'#5a3420');}P(0,14,16,2,'#6fa6e3');P(3,14,5,1,'#9fc4ef');},
  movie:P=>{P(3,5,10,10,'#fffdf7');[3,7,11].forEach(i=>P(i,5,2,10,'#d9483b'));P(3,2,10,4,'#f2d16b');P(2,3,3,2,'#f2d16b');P(11,3,3,2,'#f2d16b');P(5,1,3,2,'#fffdf7');P(9,1,3,2,'#f2d16b');P(4,3,2,1,'#fffdf7');P(8,3,2,1,'#fffdf7');},
  nap:P=>{P(1,8,14,5,'#6fa6e3');P(1,3,2,12,'#8a5a36');P(13,8,2,7,'#8a5a36');P(3,6,5,3,'#fffdf7');P(7,7,6,2,'#9fc4ef');P(3,10,10,1,'#9fc4ef');P(11,0,3,1,'#ffd23f');P(12,1,1,1,'#ffd23f');P(11,2,1,1,'#ffd23f');P(11,3,3,1,'#ffd23f');},
  heart:P=>{pxGrid(P,['..rrr...rrr..','.rprrr.rrrrr.','rpprrrrrrrrrd','rprrrrrrrrrrd','rrrrrrrrrrrrd','rrrrrrrrrrrrd','.rrrrrrrrrrd.','..rrrrrrrrd..','...rrrrrrd...','....rrrrd....','.....rrd.....','......d......'],1,2,{r:'#e8506c',p:'#fde4d0',d:'#c9384e'});},
  tea:P=>{P(2,7,10,6,'#f4a7b9');P(3,13,8,1,'#f4a7b9');P(2,7,10,1,'#8a5a36');P(12,8,3,1,'#f4a7b9');P(14,9,1,2,'#f4a7b9');P(12,11,3,1,'#f4a7b9');P(10,8,2,5,'#e8506c');P(3,9,1,3,'#fde4d0');P(4,3,1,2,'#cfd6da');P(5,1,1,2,'#cfd6da');P(8,3,1,2,'#cfd6da');P(9,1,1,2,'#cfd6da');},
  robin:P=>{P(4,3,7,8,'#8a5a36');P(3,5,9,5,'#8a5a36');P(5,2,5,1,'#8a5a36');P(3,5,5,5,'#f2a03a');P(4,4,3,1,'#f2a03a');P(4,10,5,2,'#fffdf7');P(5,4,1,1,'#2a2430');P(1,5,2,1,'#ffd23f');P(10,6,3,4,'#6b4430');P(12,8,3,2,'#6b4430');P(5,12,1,2,'#c99b5c');P(8,12,1,2,'#c99b5c');},
  party:P=>{P(1,2,1,13,'#8a5a36');P(2,2,11,8,'#8fd17c');P(13,3,2,2,'#8fd17c');P(13,7,2,2,'#8fd17c');P(2,9,11,1,'#4f9e43');P(5,4,2,2,'#e8506c');P(8,4,2,2,'#e8506c');P(5,5,5,1,'#e8506c');P(6,6,3,1,'#e8506c');P(7,7,1,1,'#e8506c');},
  send:P=>{pxGrid(P,['..............ww','...........wwwwb','........wwwwwwb.','.....wwwwwwbwbb.','..wwwwwwwbbwwb..','.wwwwwwbbwwwbb..','...wwbbwwwwwb...','....bbwwwwwbb...','....bbbwwwwb....','....bb.wwwbb....','....b...wwb.....','.........bb.....'],0,2,{w:'#fffdf7',b:'#9fc4ef'});},
  link:P=>{[[0,8],[7,1]].forEach(([a,b],i)=>{const c=i?'#6fa6e3':'#e8506c',d=i?'#9fc4ef':'#f4a7b9';P(a+2,b,5,2,c);P(a+2,b+5,5,2,c);P(a,b+2,2,3,c);P(a+7,b+2,2,3,c);P(a+1,b+1,1,1,c);P(a+7,b+1,1,1,c);P(a+1,b+5,1,1,c);P(a+7,b+5,1,1,c);P(a+2,b,3,1,d);});P(6,7,4,2,'#cfd6da');},
  dots:P=>[2,7,12].forEach(i=>P(i,7,2,2,'#8a5a36')),
  back:P=>{P(3,7,11,2,'#8a5a36');[0,1,2,3,4].forEach(i=>P(2+i,7-i,2,2+2*i-(i?0:0),i<4?'#8a5a36':'#8a5a36'));},
  q:P=>{P(4,1,8,2,'#d9483b');P(3,2,3,4,'#d9483b');P(10,2,3,5,'#d9483b');P(7,7,5,2,'#d9483b');P(7,8,3,3,'#d9483b');P(7,13,3,2,'#d9483b');P(4,2,3,1,'#f4a7b9');}
};
const fbkCache={};
const fbkMk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const fbkPen=c=>{const x=c.getContext('2d');return (a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};};
/* a sticker by key: v: vegetables and rewards, p: animals, g: garden styles, f: little flowers, else FBK_ART */
function fbkArt(k){if(fbkCache[k])return fbkCache[k];const [t,n]=k.includes(':')?k.split(':'):['',k];let c;
  const rows=(R0,P0)=>{const o=fbkMk(R0[0].length,R0.length),P=fbkPen(o);R0.forEach((r,y)=>[...r].forEach((q,i)=>{if(P0[q])P(i,y,1,1,P0[q]);}));return o;};
  if(t==='v')c=rows(...VEG_STK[n]);else if(t==='g')c=rows(...GS_STK[n]);else if(t==='p')c=rows(PET_ART[n][0],PET_PAL);else if(t==='f'){const s=fsSpr(n,2);c=fbkMk(21,21);c.getContext('2d').drawImage(s._src||s,0,0);}
  else{c=fbkMk(18,18);const x=c.getContext('2d'),P=fbkPen(c);FBK_ART[n]((a,b,w,h,col)=>P(a+1,b+1,w,h,col));const D=x.getImageData(0,0,18,18).data,on=(i,j)=>i>=0&&j>=0&&i<18&&j<18&&D[(j*18+i)*4+3]>0;
    for(let j=0;j<18;j++)for(let i=0;i<18;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))P(i,j,1,1,'#2a2430');}
  /* only the drawing itself, so everything sits in the middle of its paper */
  const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let x0=99,y0=99,x1=0,y1=0;for(let j=0;j<c.height;j++)for(let i=0;i<c.width;i++)if(d[(j*c.width+i)*4+3]){x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j);}
  const o=fbkMk(x1-x0+1,y1-y0+1);o.getContext('2d').drawImage(c,-x0,-y0);return fbkCache[k]=o;}
/* a canvas for the page: a copy, `--q` CSS pixels per art pixel */
function fbkCv(src,cls){const c=fbkMk(src.width,src.height);c.getContext('2d').drawImage(src,0,0);c.className='fkc '+(cls||'');c.style.width='calc('+c.width+'*var(--q))';c.style.height='calc('+c.height+'*var(--q))';c.setAttribute('aria-hidden','true');return c;}
const fbkStk=(k,cls)=>fbkCv(fbkArt(k),cls);
/* ---------- photos ---------- */
const FBK_STY=['','gscot','gstrop','gswinter','gszh','gssafari','gsgoth','gsneon'];   /* the rows of book.png; row 8 = the classic garden in snow */
/* x, y, w, h in book.png; the left edge of a small photo in it */
const FBK_AT={house:[0,0,100,84,24],fount:[100,0,62,50,11],slide:[162,0,50,46,3],cafe:[214,0,100,56,4],forest:[214,56,100,56,30],arcade:[214,112,100,56,14],home:[214,168,100,56,22]};
let fbkImg=null;
function fbkImgLoad(){if(fbkImg)return;fbkImg=new Image();fbkImg.onload=()=>{fbkImg.ok=true;fbkShow();};fbkImg.onerror=()=>{fbkImg=null;};fbkImg.src='book.png';}
/* one person, 28 x 40, feet at 38; wave: the right arm is up */
function fbkMan(look,wave){const key='m'+(wave?1:0)+JSON.stringify(look);if(fbkCache[key])return fbkCache[key];const a=fbkMk(28,40),keep=X;
  const one=o=>{const c=fbkMk(28,40);try{X=c.getContext('2d');drawAvatar(X,14,38,look,Object.assign({shadow:true,t:0},o));}catch(e){}finally{X=keep;}return c;},x=a.getContext('2d');
  if(!wave)x.drawImage(one({}),0,0);else{x.drawImage(one({}),0,0,14,40,0,0,14,40);x.drawImage(one({cheer:true}),14,0,14,40,14,0,14,40);}
  return fbkCache[key]=a;}
/* w x h art pixels of a place, people = [[look, x, wave]], over = something painted on top */
function fbkPhoto(w,h,spot,style,people,over){const c=fbkMk(w,h),x=c.getContext('2d'),P=fbkPen(c),[ax,ay,aw,ah,sx]=FBK_AT[spot]||FBK_AT.house,g=ax<214;
  P(0,0,w,h,'#b8e0a8');
  if(fbkImg&&fbkImg.ok){let r=0;if(g){r=Math.max(0,FBK_STY.indexOf(style||''));if(!r&&winterOn())r=8;}
    x.drawImage(fbkImg,ax+(w>=aw?0:w>60?Math.floor((aw-w)/(h>ah-20?4:2)):Math.min(sx,aw-w)),ay+r*84+Math.max(0,ah-h),Math.min(w,aw),Math.min(h,ah),0,Math.max(0,h-ah),Math.min(w,aw),Math.min(h,ah));}
  (people||[]).forEach(([look,px,wave])=>x.drawImage(fbkMan(look,wave),px-14,h-41));if(over)over(P,x);return c;}
/* a face as a stamp (mbStamp, 10-mail.js) on this friend's own colour */
const FBK_COL=['#b8e0a8','#9fc4ef','#f4a7b9','#f2d16b','#c9a6e8','#a8e0da'],fbkCol=id=>FBK_COL[hashStr(String(id))%FBK_COL.length];
function fbkStamp(id,look){const c=fbkMk(17,17);mbStamp(c,0,0,look,fbkCol(id));return fbkCv(c,'fkst');}
/* a closed envelope with their stamp: an answer you can't read yet */
function fbkEnv(id,look){const w=45,h=36,c=fbkMk(w,h),P=fbkPen(c),col=fbkCol(id),dk=shade(col,-.18);P(1,0,w-2,h,'#2a2430');P(0,1,w,h-2,'#2a2430');P(1,1,w-2,h-2,col);P(1,h-3,w-2,2,dk);
  for(let i=0;i<22;i++){const y=1+Math.round(i*15/22);P(1+i,y,1,1,'#2a2430');P(w-2-i,y,1,1,'#2a2430');}
  const s=fbkStamp(id,look);c.getContext('2d').drawImage(s,3,17);const cx=22,cy=16;[3,4,5,5,5,5,4,3].forEach((r,j)=>{P(cx-r,cy-4+j,2*r+1,1,'#2a2430');if(j&&j<7)P(cx-r+1,cy-4+j,2*r-1,1,'#d9483b');});
  P(cx-2,cy-2,2,1,'#f4a7b9');P(cx+1,cy-2,2,1,'#f4a7b9');P(cx-2,cy-1,5,1,'#f4a7b9');P(cx-1,cy,3,1,'#f4a7b9');P(cx,cy+1,1,1,'#f4a7b9');return fbkCv(c);}
/* the flower bed kept free for a new friend, painted over the front of a photo; also on the card before the login (bridge.js) and in invite/card.png */
function fbkBed(P,x,y){P(x+1,y+13,36,13,'#2a2430');P(x,y+14,38,11,'#2a2430');P(x+1,y+14,36,11,'#c99b5c');P(x+1,y+23,36,2,'#8a5a36');P(x+3,y+16,32,6,'#6b4430');for(let i=0;i<4;i++)P(x+5+i*8,y+17,5,2,'#8a5a36');
  P(x+18,y+9,2,9,'#5a3420');P(x+6,y,27,11,'#2a2430');P(x+5,y+1,29,9,'#2a2430');P(x+6,y+1,27,9,'#dab78c');P(x+6,y+9,27,1,'#b98f5e');
  pxGrid(P,['#.#.###.#.#.##.','#.#.#.#.#.#...#','###.#.#.#.#..#.','..#.#.#.#.#....','##..###.###..#.'],x+12,y+3,{'#':'#5a3420'});}
