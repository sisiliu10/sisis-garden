/* ================= the catalogue as a picture book (Sisi, 26 Dec 2026: "Wie Kataloge schöner machen", her pick of three) =================
   The cover of the Garden book is a picture with the chapters as little drawings; every page is a small scene in which the
   things stand: on the meadow, by the pond, in a room. A price on a sign, the name on the card that asks. Everything on
   game pixels of 3 CSS px (CG_U); a page is cgW() x cgH() of them. The book itself (pages, swipe, buying) is 10-coins.js. */
const CG_U=3,CG_TOP=108;   /* CG_TOP: above the page: the coins in the bar, then the tabs, and a little air below */
function cgW(){const two=catWide();return Math.max(90,Math.min(122,Math.floor((innerWidth-(two?48:24))/(two?2:1)/CG_U)));}
function cgH(){return Math.max(150,Math.min(222,Math.floor((innerHeight-SAT-SAB-CG_TOP)/CG_U)));}
/* who stands beside whom; what is not named here comes after it by itself. A row that does not fit is split */
const CG_ROWS={Garden:[['arch','tramp'],['gnome','ham'],['bench','fire'],['bird','shov','lant'],['flam','scope'],['ice','gun'],['tree'],['car']],
  Cottage:[['pshelf','lamp'],['sofa','teddy'],['rug'],['poster','tank'],['ctab','bean']],Alpaca:[['abpil','abbsk'],['abcld','abroy']]};
const CG_AT={Cottage:'room',Outfit:'boutique',Pond:'pond'};   /* the others stand on the meadow */
const cgBox=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
/* only the drawn pixels of a picture, soft floor shadows left out */
function cgTrim(src){
  const s=src._src||src,w=s.width,h=s.height,d=s.getContext('2d').getImageData(0,0,w,h),a=d.data;let x0=w,x1=0,y0=h,y1=0;
  for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4+3;if(a[k]<=120){a[k]=0;continue;}if(i<x0)x0=i;if(i>x1)x1=i;if(j<y0)y0=j;if(j>y1)y1=j;}
  if(x1<x0)return cgBox(1,1);
  const o=cgBox(x1-x0+1,y1-y0+1);o.getContext('2d').putImageData(d,-x0,-y0);return o;
}
function cgPic(it){
  if(!it.acc)return cgTrim(shopPreview(it));
  const c=cgBox(40,48);drawAvatar(c.getContext('2d'),20,34,Object.assign({},me().look,{acc:it.id,hat:'none'}),{shadow:false,t:0});return cgTrim(c);   /* you, from head to toe, in the hat */
}
function cgMochi(){const c=cgBox(60,60),keep=X;X=c.getContext('2d');try{drawAlpaca(30,52,1,0,0);}finally{X=keep;}return cgTrim(c);}
/* the pages of one chapter: rows of things from back to front, as many as the page is high */
function cgPages(grp){
  const all=SHOP.filter(s=>s.g===grp),W=cgW(),H=cgH(),named=new Set(),rows=[];
  const fits=L=>L.reduce((a,o)=>a+o.pic.width+5,3)<=W;
  const put=ids=>{let row=[];ids.forEach(it=>{const o={it,pic:cgPic(it)};if(row.length&&!fits(row.concat(o))){rows.push(row);row=[];}row.push(o);});if(row.length)rows.push(row);};
  (CG_ROWS[grp]||[]).forEach(r=>{const L=r.map(id=>all.find(s=>s.id===id)).filter(Boolean);L.forEach(it=>named.add(it.id));if(L.length)put(L);});
  const rest=all.filter(it=>!named.has(it.id));for(let i=0;i<rest.length;i+=2)put(rest.slice(i,i+2));
  const kind=CG_AT[grp]||'meadow',room=kind==='room'||kind==='boutique',hz=room?Math.min(44,H-150+16):H<190?36:46,low=room?40:24,P=[];let pg=null;
  const tall=r=>Math.max(...r.filter(o=>o.it.id!=='poster').map(o=>o.pic.height),1);
  rows.forEach(r=>{const h=tall(r),foot=pg?pg.y+16+h:Math.max(hz+low,h+(room?18:10));
    if(!pg||pg.rows.length>2||foot+15>H){pg={grp,kind,hz,rows:[],y:0,k:P.length,first:!P.length};P.push(pg);const f=Math.max(hz+low,h+(room?18:10));pg.rows.push([f,r]);pg.y=f;}
    else{pg.rows.push([foot,r]);pg.y=foot;}});
  P.forEach(p=>{   /* what is left of the height goes between the rows; Mochi comes to look when there is room for him */
    let left=H-p.y-20;const n=p.rows.length;
    if(grp==='Alpaca'&&left>=48){p.guest=1;left-=46;}
    const s=Math.max(0,n===1?Math.round(left*.4):Math.min(n<3?30:16,Math.floor(left/n)));p.items=[];
    p.rows.forEach(([foot,r],j)=>{
      const wide=r.reduce((a,o)=>a+o.pic.width,0),gap=(W-wide)/(r.length+.4);let x=gap*.7;
      r.forEach((o,k)=>{const w=o.pic.width;let y=foot+s*(j+(n===1?1:.6)),cx=x+w/2;x+=w+gap;
        if(o.it.id==='tramp')y+=Math.min(12,s);else if(!room&&k%2)y+=Math.min(4,s);   /* not lined up like on a shelf */
        if(o.it.id==='poster')y=Math.max(o.pic.height+4,hz-10);
        p.items.push({it:o.it,pic:o.pic,x:Math.round(cx),y:Math.round(y)});});});
    if(p.guest)p.guest={pic:cgMochi(),x:Math.round(W*.52),y:H-10};delete p.rows;
  });
  return P;
}
/* ---------- the pictures behind the things ---------- */
let cgC=null;   /* the picture being painted */
const cgR=(x,y,w,h,c)=>{cgC.fillStyle=c;cgC.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h));};
const cgFlower=(x,y,c)=>{cgR(x,y+2,1,2,'#4f9e43');cgR(x,y-1,1,3,c);cgR(x-1,y,3,1,c);cgR(x,y,1,1,c==='#ffd23f'?'#f2a03a':'#ffd23f');};
const CG_PETAL=['#f4a7b9','#fffdf7','#ffd23f'];
function cgCloud(x,y,w){cgR(x+3,y,w-10,3,'#fffdf7');cgR(x+w/3,y-3,w/3,4,'#fffdf7');cgR(x,y+2,w,4,'#fffdf7');cgR(x+1,y+6,w-3,1,'#eef3f2');}
function cgShade(o,c){const w=Math.round(o.it&&o.it.id==='tree'?34:o.pic.width*.86),l=Math.round(o.x-w/2);cgR(l+2,o.y-1,w-4,3,c);cgR(l,o.y,w,1,c);}
function cgPut(pic,x,y){cgC.drawImage(pic,Math.round(x-pic.width/2),Math.round(y-pic.height));}
/* sky, the mountains with their snow, hills and meadow; ox: where the page lies, so two pages side by side are one country */
function cgLand(W,H,hz,ox){
  cgR(0,0,W,hz,'#9fc4ef');
  for(let i=0;i<W;i++){const q=i+ox,h=Math.round(9+7*Math.abs(Math.sin(q*.052+.6))+4*Math.abs(Math.sin(q*.13)));
    cgR(i,hz-8-h,1,h+8,'#8fa0d6');cgR(i,hz-8-h,1,Math.max(2,Math.round((h-9)*.8)+(q%3===0?1:0)),'#fffdf7');}
  for(let i=0;i<W;i++)cgR(i,hz-Math.round(9+4*Math.sin((i+ox)*.07+2)),1,14,'#6f9474');
  cgR(0,hz,W,H-hz,'#84bc52');
  for(let i=0;i<W;i++)cgR(i,hz-Math.round(4+3*Math.sin((i+ox)*.055)),1,12,'#84bc52');
}
/* a low rise in the meadow with a grassy edge */
function cgRise(W,H,y,c,ox,ph){for(let i=0;i<W;i++){const q=i+ox,h=Math.round(y+2*Math.sin(q*.05+ph))-(q%7===2||q%7===4?1:0);cgR(i,h,1,H-h,c);}}
function cgBush(x,y,r){const keep=X;X=cgC;try{disc(x,y,r,'#3c8a3a');disc(x-1,y-1,r-1,'#4f9e43');disc(x-Math.round(r*.35),y-Math.round(r*.45),Math.max(1,Math.round(r*.35)),'#84bc52');}finally{X=keep;}}
function cgFence(x0,x1,y){for(let x=x0;x<x1;x+=6){cgR(x,y-7,Math.min(6,x1-x),1,'#eef3f2');cgR(x,y-3,Math.min(6,x1-x),1,'#eef3f2');cgR(x+2,y-10,2,10,'#fffdf7');cgR(x+2,y,2,1,'#5f9a50');}}
function cgMeadow(pg,W,H,ox){
  cgLand(W,H,pg.hz,ox);cgCloud(6+(pg.k%2)*8,7,22);cgCloud(W-46+(pg.k%3)*6,10,28);
  const feet=[...new Set(pg.items.map(o=>o.y))].sort((a,b)=>a-b),G=['#79a852','#84bc52'];
  cgRise(W,H,pg.hz+4,G[0],ox,1);
  const rows=feet.filter((y,i)=>!i||y-feet[i-1]>18);rows.slice(1).forEach((y,i)=>cgRise(W,H,Math.round((rows[i]+y)/2)+6,G[(i+1)%2],ox,2+i*2));
  const a=pg.items.find(o=>o.it.id==='arch');
  if(a){cgFence(0,a.x-15,a.y);cgFence(a.x+17,W,a.y);}else if(pg.grp==='Animals')cgFence(0,W,pg.hz+13);
  /* bushes at the edge and a few flowers, only where nothing stands */
  const free=(x,y,m)=>pg.items.every(o=>x<o.x-o.pic.width/2-m||x>o.x+o.pic.width/2+m||y<o.y-o.pic.height-m||y>o.y+15+m)&&(!pg.guest||Math.abs(x-pg.guest.x)>24||y<pg.guest.y-46);
  const rnd=rng(41+pg.k*7+pg.grp.length*13);
  [[1,.5,7],[W-2,.72,8],[2,.93,8],[W-1,.34,6]].forEach(([x,f,r],i)=>{const y=Math.round(H*f);if((i+pg.k)%4!==3&&free(x,y,r))cgBush(x,y,r);});
  const got=[];for(let i=0,n=0;i<90&&n<8;i++){const x=6+Math.floor(rnd()*(W-12)),y=pg.hz+16+Math.floor(rnd()*(H-pg.hz-24));if(!free(x,y,4)||a&&Math.abs(y-a.y+4)<14||x>W-16&&y>H-16||x<16&&y>H-16||got.some(q=>Math.hypot(q[0]-x,q[1]-y)<20))continue;got.push([x,y]);cgFlower(x,y,CG_PETAL[n++%3]);}
}
/* a corner of a room: two papered walls, a white skirting board, planks */
function cgRoom(pg,W,H,P){
  const m=Math.floor(W/2),cy=pg.hz;
  for(let i=0;i<W;i++){const d=Math.abs(i-m),f=cy+Math.floor(d/2),l=i<m;
    cgR(i,0,1,f,P[(l?0:2)+Math.floor(d/6)%2]);cgR(i,f-9,1,9,'#fffdf7');cgR(i,f-9,1,1,'#d9c4a3');cgR(i,f-1,1,1,'#d9c4a3');cgR(i,f,1,H-f,'#dfa868');
    for(let k=-9;k<30;k++){const y=cy+k*9+Math.floor((i-m)/2);if(y>f)cgR(i,y,1,1,'#c99b5c');}}
}
function cgPond(pg,W,H,ox){
  cgLand(W,H,pg.hz,ox);cgRise(W,H,pg.hz+4,'#79a852',ox,1);cgCloud(14,8,24);cgCloud(W-40,11,26);
  const m=Math.floor(W/2),o=pg.items[0],y0=pg.hz+22,keep=X;
  for(let i=0;i<W;i++){const y=Math.round(y0+3*Math.sin((i+ox)*.05+1)+2*Math.sin((i+ox)*.12));cgR(i,y-3,1,2,'#5f9a50');cgR(i,y-1,1,2,'#8a5a36');cgR(i,y+1,1,H-y,'#4b9bd6');cgR(i,y+6,1,H-y,'#6fa6e3');}
  X=cgC;try{[[.17,.34,7],[.86,.26,6],[.1,.78,6],[.85,.72,8]].forEach(([a,b,r],i)=>{const x=Math.round(W*a),y=Math.round(y0+(H-y0)*b);ell(x,y+1,r,2,'#4b9bd6');ell(x,y,r,2,'#4f9e43');ell(x-1,y-1,r-2,1,'#7dc46c');R(x+1,y-1,r,1,'#6fa6e3');
    if(i%3===0){R(x-3,y-4,5,3,'#f4a7b9');R(x-2,y-5,3,1,'#fffdf7');R(x-1,y-3,1,1,'#ffd23f');}});}finally{X=keep;}
  [[.3,.13,8],[.68,.2,6],[.22,.55,7],[.76,.47,9],[.2,.92,6],[.8,.88,7]].forEach(([a,b,w])=>cgR(W*a-w/2,y0+(H-y0)*b,w,1,'#9fc4ef'));
  [[5,-1],[W-6,1]].forEach(([x0,q])=>[0,3,6].forEach((d,i)=>{const x=x0-q*d,y=y0+9-i;cgR(x,y-16+i*3,1,16-i*3,'#3c8a3a');cgR(x-(i%2),y-20+i*3,2,5,'#6b4430');}));
  const jt=o.y-9;for(let y=jt;y<H;y++){const q=(y-jt)%5;cgR(m-19,y,38,1,q===4?'#8a5a36':q?'#c69f72':'#dab78c');}
  cgR(m-20,jt-1,1,H-jt+1,'#6b4430');cgR(m+19,jt-1,1,H-jt+1,'#6b4430');[m-21,m+18].forEach(x=>{cgR(x,jt-6,4,9,'#8a5a36');cgR(x,jt-6,4,1,'#dfa868');cgR(x,jt-6,1,9,'#cf7652');});
}
function cgScene(pg,W,H,ox){
  const c=cgBox(W,H);cgC=c.getContext('2d');
  if(pg.kind==='room'){cgRoom(pg,W,H,['#e9b9a9','#f7d3b5','#f7d3b5','#fde4d0']);}
  else if(pg.kind==='boutique'){const L=mix('#c9a6e8','#fffdf7',.35),M=mix('#c9a6e8','#fffdf7',.6);cgRoom(pg,W,H,['#c9a6e8',L,L,M]);
    const keep=X;X=cgC;try{pg.items.forEach(o=>{ell(o.x,o.y+1,14,4,'#c99b5c');ell(o.x,o.y-1,14,4,'#eba3bb');ell(o.x,o.y-2,14,4,'#f4a7b9');ell(o.x,o.y-2,10,2,'#fde4d0');});}finally{X=keep;}}
  else if(pg.kind==='pond')cgPond(pg,W,H,ox);
  else{cgMeadow(pg,W,H,ox);pg.items.forEach(o=>{if(o.it.id!=='arch'&&o.it.id!=='flam')cgShade(o,'#6f9f4a');});}
  if(pg.guest){cgShade(pg.guest,'#6f9f4a');cgPut(pg.guest.pic,pg.guest.x,pg.guest.y);}
  return c;
}
/* ---------- signs ---------- */
const CG_NUM={0:'75557',1:'26227',2:'71747',3:'71717',4:'55711',5:'74717',6:'74757',7:'71122',8:'75757',9:'75717'};
function cgDigits(x,y,n,c){String(n).split('').forEach((d,k)=>CG_NUM[d].split('').forEach((v,j)=>{for(let i=0;i<3;i++)if(v>>(2-i)&1)cgR(x+k*4+i,y+j,1,1,c);}));}
function cgCoin(x,y,off){const a=off?'#cfd6da':'#ffd23f',b=off?'#9f9ca2':'#c99b5c';cgR(x+1,y,3,5,a);cgR(x,y+1,5,3,a);cgR(x+1,y+4,3,1,b);cgR(x+4,y+1,1,3,b);cgR(x+1,y+1,1,2,'#fffdf7');}
/* a wooden sign in the ground outside, a paper tag indoors; p null: yours already, the word stands on it (catSlot) */
function cgSign(p,wood,poor){
  const w=p===null?24:String(p).length*4+10,c=cgBox(w,wood?12:9);cgC=c.getContext('2d');const f=p===null?'#b8e0a8':wood?'#f6ead2':'#fffdf7';
  if(wood){cgR(Math.floor(w/2)-1,9,2,3,'#6b4430');cgR(1,0,w-2,10,'#8a5a36');cgR(0,1,w,8,'#8a5a36');cgR(1,1,w-2,7,f);cgR(1,8,w-2,1,'#d9c4a3');}
  else{cgR(1,0,w-2,8,f);cgR(0,1,w,6,f);cgR(1,8,w-2,1,wood?'#8a5a36':'#c99b5c');}
  if(p!==null){const y=wood?2:1;cgCoin(2,y+(wood?0:1),poor);cgDigits(9,y+(wood?0:1),p,poor?'#9f9ca2':'#2a2430');}
  return c;
}
/* ---------- the cover ---------- */
function cgCover(W,H){
  const c=cgBox(W,H),st=H-49,m=Math.floor(W/2),pic=id=>cgPic(SHOP.find(s=>s.id===id));cgC=c.getContext('2d');
  cgLand(W,H,Math.max(60,st-89),0);cgCloud(2,30,Math.round(W*.21));cgCloud(W-26,26,30);
  cgRise(W,H,st-76,'#79a852',0,1);
  const foot=Math.max(st-23,145);
  if(st<130){cgFence(0,m-15,st-24);cgFence(m+17,W,st-24);cgPut(pic('arch'),m,st-24);}   /* a very small screen: no room for the tree */
  else{cgShade({pic:{width:40},x:m,y:foot},'#6f9f4a');cgPut(pic('tree'),m,foot);}
  cgRise(W,H,st-22,'#6f9f4a',0,3);
  [['bench',.17,-19],['gnome',.85,-16],['puppy',.32,-10],['bunny',.69,-9]].forEach(([id,f,d])=>{const o={pic:pic(id),x:Math.round(W*f),y:st+d};cgShade(o,'#5f9a50');cgPut(o.pic,o.x,o.y);});
  [[.06,-14,0],[.5,-15,1],[.95,-12,2],[.08,-39,1],[.92,-41,0]].forEach(([f,d,k])=>cgFlower(Math.round(W*f),st+d,CG_PETAL[k]));
  /* a paper strip for the chapters */
  cgR(6,st,W-12,44,'#fffdf7');cgR(5,st+1,W-10,42,'#fffdf7');cgR(6,st+44,W-12,1,'#4a7a32');
  return {bg:c,top:st,h:44};
}
/* the chapters' little drawings */
function cgChapter(grp){
  if(grp!=='Alpaca')return cgPic(SHOP.find(s=>s.id==={Garden:'bird',Animals:'kitty',Pond:'bait'}[grp])||SHOP.find(s=>s.g===grp));
  const a=cgMochi(),c=cgBox(a.width,25);c.getContext('2d').drawImage(a,0,0);return c;
}
/* the corner you turn, in paper */
function cgCurl(){const n=11,c=cgBox(n,n);cgC=c.getContext('2d');for(let j=0;j<n;j++){cgR(0,j,n-j,1,'#fffdf7');cgR(n-1-j,j,1,1,'#d9c4a3');cgR(n-j,j,j,1,'#b5aa93');}cgR(0,0,n,1,'#d9c4a3');cgR(0,0,1,n,'#d9c4a3');return c;}
