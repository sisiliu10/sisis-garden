/* ================= the cottage's room (Sisi, 25 Dec 2026: "redesign room", "personalisieren", like the game Rooms) =================
   Seen straight from the front and as big as the phone's screen (Sisi, 26 Dec 2026: "Ansicht die freundlicher ist fürs Handy",
   "über ganzen Bildschirm"): one wall at the back, a floor in front of it, and a low front wall under the buttons at the bottom. 03-roomview.js draws it.
   Places are floor units: u runs from left to right (0-132), v from the back wall to you (0-200), z is height. Everyone walks in
   the picture coordinates the room had when it was a corner (x, y), that is what friends send; rmUV/rmXY convert, rmEye says where
   such a spot is in the picture. Every piece is drawn once in its own coordinates (a = along its width, b = from its back to its
   front); turn 0 faces you, 1 right, 2 the wall, 3 left.
   What you changed is in the coins row, field rm: w walls, f floor, c a colour per piece, p places {id:[u,v,turn]},
   z 2 = the places belong to this room; older ones were for the corner room and are left out, the usual places fit better. */
const RM_N=132,RM_M=200,RM_GAR=130,RM_CX=106,RM_CY=94,RM_DU=66;   /* RM_DU: the middle of the door mat; RM_GAR: how high the fairy lights hang */
const RM_HANG=[25,126];   /* how low and how high things hang on the wall */
/* a phone: the wall goes on up behind the buttons; on a bigger screen the room stands in the middle with sky round it */
const rmFull=()=>W<=216&&H>W,rmWH=()=>rmFull()?290:142;
const rmUV=(x,y)=>{const a=x-RM_CX,b=(y-RM_CY)*2;return [(b+a)/2,(b-a)/2];},rmXY=(u,v)=>[RM_CX+u-v,RM_CY+(u+v)/2];
const rmView=rvMake();
/* a spot in the house (x, y) in the picture the renderer draws */
const rmEye=(x,y)=>hroom===0?rmView.pic(...rmUV(x,y),0):[x,y];
function rmCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
/* run fn with another canvas as the target (R, disc, ell draw into X) */
function rmInto(ctx,fn){const q=X;X=ctx;try{fn(ctx);}finally{X=q;}}

/* ---------- colours: dark, middle, light, lightest ---------- */
const RM_COL={cream:['#c69f72','#f6ead2','#fffdf7','#ffffff'],oak:['#8a5a36','#c69f72','#dab78c','#f6ead2'],walnut:['#4a3830','#6b4430','#8a5a36','#c69f72'],
  night:['#221a42',mix('#221a42','#7a90c2',.34),mix('#221a42','#7a90c2',.62),'#8fa0d6'],pink:['#b97a8c','#eba3bb','#f4a7b9','#fde4d0'],red:['#8f2f35','#d9483b','#e8506c','#f4a7b9'],sun:['#cf7652','#f2a03a','#f2d16b','#fffdf7'],
  green:['#4a7a32','#5f9a50','#7dc46c','#b8e0a8'],mint:['#4796a8','#52a3b4','#a8e0da','#eef3f2'],blue:['#7a90c2','#7fb2e8','#9fc4ef','#eef3f2'],lilac:['#8d6bb0','#b08ad2','#c9a6e8','#eef3f2']};
const RM_CNAME={cream:'Cream',oak:'Oak',walnut:'Walnut',night:'Night',pink:'Pink',red:'Red',sun:'Yellow',green:'Green',mint:'Mint',blue:'Blue',lilac:'Lilac'};

/* ---------- walls: f(o, z) paints the paper above the rail, in screen pixels; r = where the little roll in the bar is cut; p panel, q its frames, l rail, e the cut edge ---------- */
const RM_BUT=mix('#f6ead2','#f2d16b',.45),rmRep=(rows,w,h,sh,c)=>(o,z)=>{const r=Math.floor(z/h),a=(o+(r%2)*sh)%w,b=rows.length-1-z%h;return b>=0&&rows[b][a]&&c[rows[b][a]]||0;};   /* a little motif in staggered rows */
const RM_WALLS=[
  {id:'blossom',r:[13,19],n:'Blossom',w:'#fde4d0',p:'#fffdf7',q:'#f6ead2',l:'#f4a7b9',e:'#b97a8c',f:rmRep(['.p.','pyp','.p.'],22,15,11,{p:'#f4a7b9',y:'#ffd23f'})},
  {id:'sky',r:[38,35],n:'Sky',w:'#9fc4ef',p:'#fffdf7',q:'#eef3f2',l:'#7fb2e8',e:'#7a90c2',f:rmRep(['.....wwww','..wwwwwwww.','.wwwwwwwwwww','wwwwwwwwwwwww'],42,22,21,{w:'#fffdf7'})},
  {id:'mint',n:'Mint',w:'#a8e0da',p:'#fffdf7',q:'#eef3f2',l:'#52a3b4',e:'#4796a8',f:o=>o%16<5?'#eef3f2':0},
  {id:'butter',n:'Butter',w:'#f6ead2',p:'#fffdf7',q:'#f6ead2',l:'#f2a03a',e:'#cf7652',f:(o,z)=>{const a=o%16<8,b=z%16<8;return a&&b?'#f2d16b':a||b?RM_BUT:0;}},
  {id:'lilac',r:[11,16],n:'Lilac',w:'#c9a6e8',p:'#fffdf7',q:'#eef3f2',l:'#eba3bb',e:'#8d6bb0',f:rmRep(['w.w','www','.w.'],20,14,10,{w:'#eef3f2'})},
  {id:'forest',r:[12,22],n:'Forest',w:'#1f5a2e',p:'#5a3420',q:'#4a3830',l:'#c69f72',e:'#3b2a22',f:rmRep(['..g..','.ggg.','.ggg.','ggggg','..b..'],20,16,10,{g:'#2f7a3a',b:'#8a5a36'})},
  {id:'stars',r:[18,22],n:'Stars',w:'#221a42',p:'#3d3560',q:'#221a42',l:'#c9a6e8',e:'#17132e',f:rmRep(['.y..','yyy.','.y..','....','....','.........b'],26,16,13,{y:'#f2d16b',b:'#8fa0d6'})},
  {id:'brick',n:'Brick',w:'#cf7652',p:'#8a5a36',q:'#6b4430',l:'#f6ead2',e:'#6b4430',f:(o,z)=>{const r=Math.floor(z/6);return z%6===0||(o+(r%2)*7)%14===0?'#e9b9a9':0;}},
];
/* ---------- floors in screen pixels: f(x, y) ---------- */
const rmChk=(a,b,s)=>(u,v)=>(Math.floor(u/s)+Math.floor(v/s))%2?b:a;
/* boards: a = the board, b = some boards a touch different, c = the seam (close to the board, so the floor stays calm behind the furniture) */
const rmBoards=(a,b,c)=>(u,v)=>{const r=Math.floor(v/10),o=u+[0,31,14,45][r%4],k=Math.floor(o/58);return v%10===9||o%58===0?c:(r*7+k*5)%4===1?b:a;};
const RM_FLOORS=[
  {id:'oak',n:'Oak',f:rmBoards('#dab78c',mix('#dab78c','#f6ead2',.25),mix('#dab78c','#c69f72',.7))},
  {id:'parquet',n:'Parquet',f:(u,v)=>{const t=(Math.floor(u/20)+Math.floor(v/20))%2,k=t?u%5:v%5;return k===4?'#bc966c':t?'#caa476':'#dab78c';}},
  {id:'walnut',n:'Walnut',f:rmBoards('#8a5a36',mix('#8a5a36','#a06c48',.5),mix('#8a5a36','#6b4430',.75))},
  {id:'candy',n:'Candy',f:rmChk('#fffdf7','#f4a7b9',16)},
  {id:'mint',n:'Mint',f:rmChk('#eef3f2','#a8e0da',13)},
  {id:'chess',n:'Chess',f:rmChk('#eef3f2','#2d2d35',16)},
  {id:'carpet',n:'Carpet',f:(u,v)=>{const d=Math.min(u,v,186-u,203-v);return d===6||d===7?'#fffdf7':'#c9a6e8';}},
  {id:'meadow',n:'Meadow',f:(u,v)=>{const a=(u+(Math.floor(v/27)%2)*17)%34-13,b=v%27-13;return a===0&&b===0?'#ffd23f':Math.abs(a)+Math.abs(b)<2?'#fffdf7':(Math.floor(v/14)%2)?'#8fd17c':'#84bc52';}},
];
const rmPick=(L,id)=>L.find(x=>x.id===id)||L[0];

/* ---------- the pieces: w wide, d deep, h high; at = their usual place; s = bought in the catalogue ---------- */
const RM_IT={
  ward:{n:'Wardrobe',w:28,d:14,c:'cream',at:[102,1,0]},night:{n:'Nightstand',w:12,d:12,c:'cream',at:[84,1,0]},bed:{n:'Bed',w:32,d:50,c:'pink',at:[49,1,0]},
  plant:{n:'Plant',w:11,d:11,c:'pink',at:[109,112,0]},shelf:{n:'Bookshelf',w:30,d:11,c:'cream',at:[2,1,0]},desk:{n:'Desk',w:38,d:18,c:'cream',at:[2,76,0]},rec:{n:'Records',w:20,d:15,c:'oak',at:[110,74,0]},
  sofa:{n:'Sofa',w:38,d:18,c:'pink',at:[47,104,0],s:1},ctab:{n:'Table',w:18,d:14,c:'cream',at:[57,140,0],s:1},pshelf:{n:'Plants',w:28,d:11,c:'cream',at:[2,124,0],s:1},lamp:{n:'Lamp',w:8,d:8,c:'sun',at:[98,84,0],s:1},
  tank:{n:'Fish tank',w:22,d:12,c:'cream',at:[106,150,0],s:1},bean:{n:'Beanbag',w:16,d:16,c:'mint',at:[100,178,0],s:1},teddy:{n:'Teddy',w:11,d:11,c:'oak',at:[119,180,0],s:1},
  rug:{n:'Rug',w:70,d:52,c:'lilac',at:[31,116,0]},
  win:{n:'Window',wall:1,w:44,h:46,c:'pink',at:[43,70,0]},pin:{n:'Pinboard',wall:1,w:20,h:25,at:[7,94,0]},poster:{n:'Poster',wall:1,w:15,h:30,at:[108,85,0],s:1}};
const RM_IDS=Object.keys(RM_IT),RM_STAND=RM_IDS.filter(id=>!RM_IT[id].wall&&id!=='rug');
const rmHere=id=>!RM_IT[id].s||hereOwns(id);
/* the field as it is saved; only what was really changed is in it (bridge.js keeps the same shape) */
function cleanRm(o){const r={z:2};if(!o||typeof o!=='object')return r;const k8=x=>/^[a-z]{2,8}$/.test(x);
  ['w','f'].forEach(k=>{if(typeof o[k]==='string'&&k8(o[k]))r[k]=o[k];});
  if(o.c&&typeof o.c==='object')Object.keys(o.c).filter(k8).slice(0,30).forEach(k=>{if(typeof o.c[k]==='string'&&k8(o.c[k]))(r.c=r.c||{})[k]=o.c[k];});
  if(o.z===2&&o.p&&typeof o.p==='object')Object.keys(o.p).filter(k8).slice(0,30).forEach(k=>{const p=o.p[k];if(Array.isArray(p)&&p.length===3&&p.every(v=>Number.isFinite(+v)))(r.p=r.p||{})[k]=[Math.round(clamp(+p[0],0,RM_N)),Math.round(clamp(+p[1],0,RM_M)),RM_IT[k]&&RM_IT[k].wall?0:Math.round(clamp(+p[2],0,3))];});
  return r;}
const rmOf=()=>hereW().rm||{};
const rmColKey=id=>{const k=(rmOf().c||{})[id];return RM_COL[k]?k:id==='rug'&&hereOwns('rug')?'mint':RM_IT[id].c;};

/* one drawing per piece: L puts faces on the list F. box/front/top/ball take the piece's own coordinates, whichever way it stands;
   p = [u, v, turn, lifted], W x D its size */
const rmMap=(p,W,D)=>{const [U,V,r]=p,up=p[3]||0;return (a,b,z)=>[r===0?U+a:r===1?U+b:r===2?U+W-a:U+D-b,r===0?V+b:r===1?V+a:r===2?V+D-b:V+W-a,z+up];};
const RM_FACE=[[0,1,0],[1,0,0],[0,-1,0],[-1,0,0]],rmLess=(p,q)=>p.map((v,i)=>v-q[i]);
/* a box of the world: c = [sides along v, sides along u, top] */
function rmBox(F,id,u,v,z,du,dv,h,c,x){const q=(O,A,B,k,n)=>F.push(Object.assign({O,A,B,c:k,n,id},x));
  q([u,v+dv,z],[du,0,0],[0,0,h],c[1],[0,1,0]);q([u,v,z],[du,0,0],[0,0,h],c[1],[0,-1,0]);q([u+du,v,z],[0,dv,0],[0,0,h],c[0],[1,0,0]);q([u,v,z],[0,dv,0],[0,0,h],c[0],[-1,0,0]);q([u,v,z+h],[du,0,0],[0,dv,0],c[2],[0,0,1]);}
function rmPen(F,id,p,W,D,over){const m=rmMap(p,W,D),r=p[2];let n=over||.1;const put=(O,A,B,c,nn)=>{const f={O,A,B,n:nn,id,b:n+=.01};if(typeof c==='string')f.c=c;else f.t=c;F.push(f);};return {
  box(a,b,z,da,db,h,c){const p1=m(a,b,z),p2=m(a+da,b+db,z);rmBox(F,id,Math.min(p1[0],p2[0]),Math.min(p1[1],p2[1]),p1[2],Math.abs(p1[0]-p2[0]),Math.abs(p1[1]-p2[1]),h,c);},
  front(a,z,w,h,c,b){b=b===undefined?D:b;const O=m(a,b,z);put(O,rmLess(m(a+w,b,z),O),[0,0,h],r%2&&typeof c==='string'?shade(c,-.1):c,RM_FACE[r]);},
  top(a,b,z,da,db,c){const O=m(a,b,z);put(O,rmLess(m(a+da,b,z),O),rmLess(m(a,b+db,z),O),c,[0,0,1]);},
  ball(a,b,z,rr,c,h,lo,sq){F.push({p:m(a,b,z),r:rr,c,h,lo,sq,id});},
  /* a front (skin) or a top (lid) painted in screen pixels: fn(P, W, H), P(x, y, w, h, colour) from the top left */
  skin(a,z,w,h,fn,b){b=b===undefined?D:b;if(r)return;const q=rmView.size(p[0]+a,p[1]+b,p[2]&&0||z+(p[3]||0),w,h);this.front(a,z,w,h,rmPaintTex(q,fn,1),b);},
  lid(a,b,z,w,d,fn){const q=rmView.size(p[0]+a,p[1]+b,z+(p[3]||0),w,0,d);this.top(a,b,z,w,d,rmPaintTex(r?rmView.size(0,0,0,w,0,d):q,fn,0));},
  leaf(a,b,z,rr){F.push({p:m(a,b,z),r:rr+.4,c:'#4f9e43',h:'#7dc46c',lo:'#2f7a3a',id});},
  legs(a,b,da,db,h,c){[[0,0],[da-2,0],[0,db-2],[da-2,db-2]].forEach(([i,j])=>this.box(a+i,b+j,0,2,2,h,c));}};}
function rmPaintTex([w,h],fn,up){const c=rmCv(w,h),x=c.getContext('2d',{willReadFrequently:true});fn((a,b,i,j,k)=>{x.fillStyle=k;x.fillRect(Math.round(a),Math.round(b),Math.round(i),Math.round(j));},w,h,(a,b,i,j)=>x.clearRect(a,b,i,j));
  const q=new Uint32Array(x.getImageData(0,0,w,h).data.buffer),d=new Uint32Array(w*h);for(let y=0;y<h;y++)d.set(q.subarray(y*w,y*w+w),(up?h-1-y:y)*w);return {w,h,d,px:1};}
/* a panel with its light from the top left */
const rmPan=(P,x,y,w,h,C)=>{P(x,y,w,h,C[1]);P(x,y,w,1,C[2]);P(x,y,1,h,C[2]);P(x,y+h-1,w,1,C[0]);P(x+w-1,y,1,h,C[0]);};
const RM_WH3=['#cfd6da','#eef3f2','#ffffff'],RM_CR=['#c69f72','#f6ead2','#fffdf7'];
/* a row of books on a board, your own first (shelfBooks, 03-cottage.js) */
function rmSpines(P,q,x0,x1,y,seed){let a=x0,i=seed;while(a<x1){const b=q.shift(),c=SH_FILL[(b?b[1]>>>3:i*3+seed)%SH_FILL.length],k=b?b[1]>>>6:i*5+seed;let w=3+(k%3===0?1:0);if(x1-a-w<3)w=x1-a;
  const h=9-[0,2,1,0][k%4];P(a,y-h,w,h,c);P(a,y-h,1,h,shade(c,.22));P(a+w-1,y-h,1,h,shade(c,-.2));if(w>2&&k%2)P(a+1,y-h+2,w-2,1,'#f6ead2');a+=w;i++;}}
const RM_DRAW={
  bed(L,C){const Wd=RM_COL.oak;L.box(0,0,0,32,3,26,Wd);L.box(1,3,0,30,46,8,RM_CR);L.box(1,3,8,30,46,5,RM_WH3);L.box(0,17,4,32,33,13,C);L.front(0,0,32,4,Wd[0],50);
    L.skin(0,13,32,18,(P,W,H,X0)=>{P(0,0,W,H,Wd[1]);P(0,0,W,2,Wd[2]);P(0,2,W,1,Wd[0]);X0(0,0,2,1);X0(0,0,1,2);X0(W-2,0,2,1);X0(W-1,0,1,2);},3);
    L.lid(1,3,13,30,15,(P,W,H)=>{P(0,0,W,H,'#ffffff');P(0,0,W,1,'#cfd6da');const p=(x,w)=>{P(x+1,2,w-2,9,'#eef3f2');P(x,3,w,7,'#eef3f2');P(x+1,2,w-2,7,'#fffdf7');P(x+1,10,w-2,1,'#cfd6da');P(x+w,4,1,6,'#cfd6da');P(x+3,4,w-9,1,'#ffffff');};const w=Math.floor((W-7)/2);p(2,w);p(W-3-w,w);});
    /* the blanket: turned back at the top, a stitched net of little hearts, hanging over the edge */
    L.lid(0,17,17,32,33,(P,W,H)=>{P(0,0,W,H,C[2]);P(0,0,W,6,C[3]);P(0,6,W,1,C[1]);P(0,0,1,H,C[3]);P(W-2,6,2,H,C[1]);for(let r=0;r<3;r++)for(let k=0;k<4;k++){const x=4+k*11+(r%2)*5,y=10+r*8;if(x>W-6)continue;P(x,y,1,1,C[3]);P(x+2,y,1,1,C[3]);P(x,y+1,3,1,C[3]);P(x+1,y+2,1,1,C[3]);}});
    L.skin(0,2,32,15,(P,W,H,X0)=>{P(0,0,W,H,C[1]);P(0,0,W,1,C[2]);P(0,H-3,W,1,C[2]);for(let x=6;x<W;x+=8)P(x,2,1,H-6,C[0]);for(let x=3;x<W;x+=8)X0(x,H-1,2,1);},50);},
  shelf(L,C){L.box(0,0,0,30,11,64,C);const B=shelfBooks(),q=B.all.slice();
    L.skin(0,0,30,64,(P,W,H)=>{rmPan(P,0,0,W,H,C);const n=4,sh=Math.floor((H-6)/n);for(let k=0;k<n;k++){const y=3+k*sh,x0=3,x1=W-3,by=y+sh-2;P(x0,y,x1-x0,sh-2,shade(C[0],-.42));P(x0,y,x1-x0,1,shade(C[0],-.55));
      if(k===1&&B.now){rmSpines(P,q,x0,x0+11,by,4);rmSpines(P,q,x1-11,x1,by,2);const m=Math.floor(W/2);P(m-5,by-10,10,10,'#fffdf7');P(m-4,by-9,8,8,B.now[0]);P(m-2,by-7,4,1,'#fffdf7');}
      else if(k===2){rmSpines(P,q,x0,x0+20,by,7);P(x1-10,by-4,6,4,'#e8506c');P(x1-10,by-4,6,1,'#f4a7b9');P(x1-11,by-7,8,3,'#4f9e43');P(x1-9,by-8,4,1,'#7dc46c');}
      else rmSpines(P,q,x0,x1,by,k*2+1);P(x0,by,x1-x0,1,C[2]);P(x0,by+1,x1-x0,1,C[0]);}});
    L.lid(0,0,64,30,11,(P,W,H)=>{P(0,0,W,H,C[2]);P(0,H-1,W,1,C[3]);});
    L.box(20,3,64,5,5,5,RM_COL.pink);L.leaf(22,5,73,4);L.leaf(20,5,70,2.6);L.leaf(25,5,70,2.6);L.box(4,3,64,9,6,2,RM_COL.blue);L.box(5,3,66,8,6,2,RM_COL.sun);},
  desk(L,C){L.legs(1,1,36,16,19,C);L.box(28,1,5,9,15,14,C);L.box(0,0,19,38,18,3,C);
    L.skin(28,4,9,15,(P,W,H)=>{rmPan(P,0,0,W,H,C);P(1,Math.floor(H/2),W-2,1,C[0]);[2,Math.floor(H/2)+2].forEach(y=>P(Math.floor(W/2)-1,y,3,1,'#f2a03a'));},16);
    L.lid(0,0,22,38,18,(P,W,H)=>{P(0,0,W,H,C[2]);P(0,H-1,W,1,C[3]);P(W-14,H-6,9,4,'#fffdf7');P(W-13,H-5,6,1,'#9fc4ef');P(5,H-6,20,4,'#cfd6da');P(5,H-6,20,1,'#eef3f2');for(let x=7;x<24;x+=3)P(x,H-4,2,1,'#9f9ca2');});
    const G=['#b5aa93','#d9c4a3','#f6ead2'];L.box(9,3,22,8,5,3,G);L.box(4,2,25,19,7,20,G);
    L.skin(4,25,19,20,(P,W,H,X0)=>{rmPan(P,0,0,W,H,['#b5aa93','#f6ead2','#fffdf7']);P(2,2,W-4,H-4,'#4a3830');P(W-5,H-2,2,1,'#e8506c');},9);
    L.box(31,3,22,4,4,5,RM_COL.pink);L.front(32,27,1,5,'#f2d16b',5);L.front(33.5,27,1,4,'#4b9bd6',5);},
  stool(L,C){L.legs(1,1,10,10,8,RM_CR);L.box(0,0,8,12,12,3,RM_CR);L.box(1,1,11,10,10,2,C);L.lid(1,1,13,10,10,(P,W,H)=>{P(0,0,W,H,C[2]);P(2,1,W-5,1,C[3]);P(1,2,1,H-5,C[3]);P(0,H-1,W,1,C[1]);});},
  ward(L,C,o){L.legs(0,0,28,14,3,C);L.box(0,0,3,28,14,63,C);
    if(o){L.front(2,5,24,58,'#4a3830');L.front(3,57,22,1,'#c69f72');['#e8506c','#9fc4ef','#f2d16b','#7dc46c','#f4a7b9'].forEach((c,i)=>L.front(4+i*4,57-20-(i%2)*8,3,20+(i%2)*8,c));L.front(4,6,9,6,'#c69f72');L.front(15,6,9,6,'#c69f72');return;}
    L.skin(0,3,28,63,(P,W,H)=>{P(0,0,W,H,C[1]);P(0,0,W,3,C[2]);P(0,3,W,1,C[0]);P(0,4,1,H,C[2]);P(W-1,4,1,H,C[0]);const m=Math.floor(W/2),dr=H-11;P(0,dr,W,1,C[0]);P(m-3,dr+5,6,1,'#f2a03a');P(m,4,1,dr-4,C[0]);
      const pn=(x,y,w,h)=>{P(x,y,w,h,C[0]);P(x+1,y+1,w-1,h-1,C[2]);P(x+1,y+1,w-2,h-2,C[1]);},w=m-6;[3,m+4].forEach(x=>{pn(x,7,w,Math.floor(dr*.4));pn(x,10+Math.floor(dr*.4),w,dr-13-Math.floor(dr*.4));});P(m-2,Math.floor(dr*.5),1,4,'#f2a03a');P(m+2,Math.floor(dr*.5),1,4,'#f2a03a');});
    L.lid(0,0,66,28,14,(P,W,H)=>{P(0,0,W,H,C[2]);P(0,H-1,W,1,C[3]);});},
  night(L,C){L.legs(0,0,12,12,3,C);L.box(0,0,3,12,12,13,C);L.skin(0,3,12,13,(P,W,H)=>{rmPan(P,0,0,W,H,C);P(2,5,W-4,1,C[0]);P(Math.floor(W/2)-1,3,3,1,'#f2a03a');P(Math.floor(W/2)-1,7,3,1,'#f2a03a');});
    L.box(5,5,16,2,2,5,RM_CR);L.box(2,5,20,8,4,10,['#f2a03a','#f2d16b','#f2d16b']);L.skin(1,20,10,11,(P,W,H,X0)=>{P(0,0,W,H,'#f2d16b');P(4,2,W-8,H-4,'#fffdf7');P(0,H-1,W,1,'#f2a03a');[[0,0,2,2],[W-2,0,2,2],[0,2,1,2],[W-1,2,1,2]].forEach(q=>X0(...q));},10.4);},
  sofa(L,C){L.legs(1,1,36,15,3,RM_COL.walnut);L.box(0,0,3,38,6,19,C);L.box(0,6,3,5,11,12,C);L.box(5,6,3,28,11,8,C);L.box(33,6,3,5,11,12,C);
    L.skin(0,3,38,19,(P,W,H,X0)=>{P(0,0,W,H,C[2]);P(1,0,W-2,1,C[3]);const m=Math.floor(W/2);P(m,3,1,H,C[1]);P(1,H-6,W-2,6,C[1]);[[0,0,2,1],[0,0,1,2],[W-2,0,2,1],[W-1,0,1,2]].forEach(q=>X0(...q));},6);
    L.lid(5,6,11,28,11,(P,W,H)=>{const m=Math.floor(W/2);P(0,0,W,H,C[2]);P(1,0,W-2,1,C[1]);P(m,0,1,H,C[0]);P(1,1,m-2,1,C[3]);P(m+2,1,W-m-3,1,C[3]);P(3,1,9,7,'#fffdf7');P(4,2,7,5,RM_COL.sun[2]);P(W-12,1,9,7,'#fffdf7');P(W-11,2,7,5,RM_COL.mint[2]);});
    L.lid(0,6,15,5,11,(P,W,H)=>{P(0,0,W,H,C[2]);P(0,0,1,H,C[3]);P(0,H-1,W,1,C[3]);});L.lid(33,6,15,5,11,(P,W,H)=>{P(0,0,W,H,C[2]);P(0,0,1,H,C[3]);P(0,H-1,W,1,C[3]);});L.skin(5,3,28,8,(P,W,H)=>{P(0,0,W,H,C[1]);P(0,0,W,1,C[3]);P(Math.floor(W/2),1,1,H,C[0]);P(0,H-1,W,1,C[0]);},17.05);},
  ctab(L,C){L.legs(1,1,16,12,8,C);L.box(0,0,8,18,14,2,C);L.lid(0,0,10,18,14,(P,W,H)=>{P(0,0,W,H,C[2]);P(0,H-1,W,1,C[3]);P(2,2,11,8,'#4b9bd6');P(3,3,10,6,'#fffdf7');P(8,3,1,6,'#cfd6da');P(4,5,3,1,'#9f9ca2');P(10,5,2,1,'#9f9ca2');});L.box(13,6,10,3,3,4,RM_COL.red);},
  lamp(L,C){L.box(0,0,0,8,8,2,RM_COL.oak);L.box(3,3,2,2,2,36,RM_COL.oak);L.box(0,1,36,8,6,12,C);L.skin(-1,36,10,12,(P,W,H,X0)=>{P(0,0,W,H,C[2]);P(4,1,W-8,H-3,C[3]);P(0,H-1,W,1,C[1]);[[0,0,2,3],[W-2,0,2,3],[0,3,1,3],[W-1,3,1,3]].forEach(q=>X0(...q));},7.2);},
  plant(L,C){L.box(0,0,0,11,11,10,C);L.front(0,8,11,2,C[2],11);L.top(1,1,10,9,9,'#6b4430');L.leaf(2,6,17,4.5);L.leaf(9,6,18,4.5);L.leaf(5,5,24,6);L.leaf(1,4,29,3.6);L.leaf(9,4,31,4);L.leaf(5,4,37,3.6);},
  lamp(L,C){L.box(0,0,0,8,8,2,RM_CR);L.box(3,3,2,2,2,34,RM_CR);L.box(-1,-1,34,10,10,10,C);},
  rec(L,C){L.legs(0,0,20,15,3,C);L.box(0,0,3,20,15,14,C);
    L.skin(0,3,20,14,(P,W,H)=>{rmPan(P,0,0,W,H,C);P(2,2,W-4,H-4,shade(C[0],-.4));['#e8506c','#f2d16b','#4b9bd6','#7dc46c','#fffdf7','#cf7652','#f4a7b9','#52a3b4','#f2a03a','#eef3f2','#e8506c'].forEach((c,i)=>{if(3+i*2<W-3)P(3+i*2,3+(i%3===1?1:0),2,H-5-(i%3===1?1:0),c);});});
    L.box(1,1,17,18,13,3,['#b5aa93','#d9c4a3','#f6ead2']);L.lid(1,1,20,18,13,(P,W,H)=>{P(0,0,W,H,'#f6ead2');P(0,H-1,W,1,'#fffdf7');const c=[9,6];for(let y=0;y<13;y++)for(let x=0;x<18;x++){const q=Math.hypot(x-c[0],y-c[1]);if(q<6)P(x,y,1,1,q<1.6?recCol():q>3.6&&q<4.4?'#4a3830':'#2a2430');}P(W-4,2,2,2,'#9f9ca2');P(W-4,4,1,4,'#9f9ca2');P(W-6,8,3,1,'#9f9ca2');P(W-3,H-3,1,1,'#e8506c');});},
  pshelf(L,C){L.box(0,0,0,28,3,36,C);L.box(0,0,0,2,11,34,C);const pot=(a,z,k)=>L.box(a,5,z,5,5,5,RM_COL[k]);L.skin(2,0,24,34,(P,W,H)=>P(0,0,W,H,shade(C[0],-.35)),3.2);
    [1,18,34].forEach((z,i)=>{L.box(2,0,z,24,11,2,C);if(i===0){pot(4,z+2,'red');L.leaf(6,7,z+9,3.4);pot(18,z+2,'blue');L.leaf(20,7,z+10,3.6);}
      if(i===1){pot(4,z+2,'mint');L.leaf(6,7,z+9,3);pot(18,z+2,'sun');L.leaf(20,7,z+9,3.4);}if(i===2){pot(4,z+2,'pink');L.leaf(6,7,z+11,5);pot(18,z+2,'lilac');L.leaf(20,7,z+10,4);}});L.box(26,0,0,2,11,34,C);},
  tank(L,C){L.box(0,0,0,22,12,12,C);L.front(11,2,1,8,C[0]);L.front(8,6,1,2,C[0]);L.front(14,6,1,2,C[0]);
    L.box(0,0,12,22,12,17,['#6fa6e3','#9fc4ef','#a8e0da']);L.box(0,0,12,22,12,2,['#dfa868','#f2d16b','#f2d16b']);L.front(4,14,1,8,'#4f9e43');L.front(5,16,1,3,'#7dc46c');L.front(18,14,1,6,'#4f9e43');L.front(2,25,18,1,'#ffffff');L.box(0,0,29,22,12,2,C);L.skin(0,0,22,12,(P,W,H)=>{rmPan(P,0,0,W,H,C);P(Math.floor(W/2),1,1,H-2,C[0]);P(Math.floor(W/2)-3,4,1,2,'#f2a03a');P(Math.floor(W/2)+3,4,1,2,'#f2a03a');});},
  bean(L,C){L.ball(8,8,5,12,C[1],C[2],C[0],.62);L.ball(7,7,11,8,C[2],C[3],C[1],.7);},
  teddy(L,C){L.ball(5,5,6,6,C[1],C[1],C[0]);L.ball(5,8,6,4,C[3],C[3]);[1,9].forEach(a=>{L.ball(a,9,3,3,C[0]);L.ball(a-(a<5?1:-1),7,8,2.4,C[0]);L.ball(a,4,21,2.2,C[0]);});L.ball(5,5,16,6,C[1],C[1],C[0]);L.ball(5,10,14,2.4,C[3],C[3]);
    [2.5,7.5].forEach(a=>L.ball(a,10,17,1,'#2a2430'));L.ball(5,12.3,15,1,'#2a2430');[3.2,6.8].forEach(a=>L.ball(a,10,10.5,1.4,'#e8506c'));}
};
/* the wall pictures, drawn flat and then put on the wall */
function rmWinFlat(nt){const [w,h]=rmView.size(...rmAt('win').slice(0,1),0,rmAt('win')[1],44,46),c=rmCv(w,h);rmInto(c.getContext('2d'),()=>{const C=RM_COL[rmColKey('win')],sn=winterOn(),x0=9,x1=w-9,m=Math.floor(w/2),hz=h-13;
  R(x0-3,3,x1-x0+6,h-6,'#d9c4a3');R(x0-2,3,x1-x0+4,h-7,'#fffdf7');R(x0,5,x1-x0,h-11,mix('#9fc4ef','#221a42',nt));
  if(nt>.4){[[4,4],[11,9],[33,8],[36,4],[17,3],[34,12]].forEach(([a,b])=>R(x0+a,5+b,1,1,'#ffffff'));disc(m+8,10,3,'#f6ead2');}else{R(x0+4,10,9,2,'#ffffff');R(x0+6,8,5,2,'#ffffff');R(x1-14,14,8,2,'#ffffff');}
  for(let x=x0;x<x1;x++){const y=hz-Math.round(3*Math.sin((x-x0)/9)+2);R(x,y,1,h-6-y,sn?mix('#ffffff','#8fa0d6',nt*.7):mix('#8fd17c','#1f5a2e',nt));R(x,y,1,1,sn?mix('#ffffff','#9fc4ef',nt*.5):mix('#b8e0a8','#2f7a3a',nt));}
  [[x0+7,hz-6],[x1-9,hz-5]].forEach(([a,b])=>{for(let i=0;i<4;i++){R(a-i,b+i*2,i*2+1,2,mix('#2f7a3a','#10241a',nt*.6));if(sn)R(a-i,b+i*2,i+1,1,mix('#ffffff','#9fc4ef',nt*.5));}});
  R(m-1,5,2,h-11,'#fffdf7');R(x0,Math.floor(h*.42),x1-x0,2,'#fffdf7');R(x0-5,h-6,x1-x0+10,3,'#fffdf7');R(x0-5,h-3,x1-x0+10,1,'#d9c4a3');
  /* curtains gathered in the middle by a ribbon */
  for(const s of [0,1])for(let i=0;i<13;i++)for(let y=2;y<h-4;y++){const wd=y<h*.55?13-Math.floor(y/h*9):8+Math.floor((y-h*.55)/6);if(i>=wd)continue;R(s?w-1-i:i,y,1,1,i%4===3?C[1]:i%4===1?C[3]:C[2]);}
  [0,w-8].forEach(x=>R(x,Math.floor(h*.55),8,2,C[0]));R(0,0,w,2,'#8a5a36');R(0,0,w,1,'#c69f72');});return c;}
function rmPinFlat(t){const c=rmCv(32,22);rmInto(c.getContext('2d'),()=>{X.translate(-79,-8);drawPinboard(t);});return c;}
let rmPosterCv=null;
const rmPosterFlat=()=>rmPosterCv||(rmPosterCv=(()=>{const c=rmCv(20,24);rmInto(c.getContext('2d'),()=>{X.translate(-60,-7);drawPoster();});return c;})());
const rmWallFlat=(id,nt,t)=>id==='win'?rmWinFlat(nt):id==='pin'?rmPinFlat(t):rmPosterFlat();
/* ---------- where everything stands ---------- */
const rmDim=(id,r)=>{const it=RM_IT[id],q=id==='plant'&&xmasOn()?[20,20]:[it.w,it.d];return r%2?[q[1],q[0]]:q;};   /* in the Christmas weeks the tree stands where the plant does */
const rmBody=(id,p)=>{const [a,b]=rmDim(id,p[2]);return [p[0],p[1],p[0]+a,p[1]+b];};
const rmChair=p=>{const m=rmMap(p,38,18),a=m(11,20,0),b=m(23,32,0);return [Math.min(a[0],b[0]),Math.min(a[1],b[1]),Math.max(a[0],b[0]),Math.max(a[1],b[1])];};
const rmFeet=(id,p)=>id==='desk'?[rmBody(id,p),rmChair(p)]:[rmBody(id,p)];
const rmOver=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const RM_DOOR=[RM_DU-9,RM_M-20,RM_DU+9,RM_M+9];
function rmFits(id,p,L){if(id==='rug')return true;
  return rmFeet(id,p).every(f=>f[0]>=1&&f[1]>=1&&f[2]<=RM_N-1&&f[3]<=RM_M-1&&!rmOver(f,RM_DOOR)&&!RM_STAND.some(o=>o!==id&&L[o]&&rmFeet(o,L[o]).some(q=>rmOver(f,q))));}
const rmInside=(id,p)=>{const [a,b]=rmDim(id,p[2]);return [Math.round(clamp(p[0],1,RM_N-1-a)),Math.round(clamp(p[1],1,RM_M-1-b)),p[2]];};
function rmNear(id,p,L){p=rmInside(id,p);if(rmFits(id,p,L))return p;let best=null,bd=1e9;const [a,b]=rmDim(id,p[2]);
  for(let u=1;u<=RM_N-1-a;u+=2)for(let v=1;v<=RM_M-1-b;v+=2){const d=(u-p[0])**2+(v-p[1])**2;if(d<bd&&rmFits(id,[u,v,p[2]],L)){bd=d;best=[u,v,p[2]];}}return best;}
/* the whole room, worked out once per change: places, what blocks the way, where you stand to use a thing */
let rmMemo=null;
function rmLay(){const own=RM_IDS.filter(rmHere),P=rmOf().p||{},k=JSON.stringify([own,P,xmasOn()]);if(rmMemo&&rmMemo.k===k)return rmMemo;
  const L={},M={k,L,spot:{}};own.forEach(id=>{const it=RM_IT[id],w=P[id]||it.at;
    if(it.wall)L[id]=[clamp(w[0],1,RM_N-1-it.w),clamp(w[1],RM_HANG[0],RM_HANG[1]-it.h),0];else L[id]=rmNear(id,w,L)||rmNear(id,[w[0],w[1],(w[2]+1)%4],L)||rmInside(id,w);});
  M.solid=RM_STAND.filter(id=>L[id]).map(id=>rmBody(id,L[id]));rmMemo=M;
  own.forEach(id=>{const p=L[id],it=RM_IT[id];let q;
    if(it.wall)q=[p[0]+it.w/2,8];
    else if(id==='desk'){const c=rmChair(p);M.spot[id]=rmXY((c[0]+c[2])/2,(c[1]+c[3])/2);return;}
    else{const [a,b]=rmDim(id,p[2]);q=[[p[0]+a/2,p[1]+b+7],[p[0]+a+7,p[1]+b/2],[p[0]+a/2,p[1]-7],[p[0]-7,p[1]+b/2]][p[2]];}
    let best=q,bd=1e9;for(let u=6;u<RM_N-4;u+=2)for(let v=6;v<RM_M-4;v+=2){const d=(u-q[0])**2+(v-q[1])**2;if(d<bd&&!rmSolid(u,v,3)){bd=d;best=[u,v];}}M.spot[id]=rmXY(...best);});
  return M;}
const rmAt=id=>rmLay().L[id];
const rmSpot=id=>rmLay().spot[id]||[RM_CX,170];
function rmSolid(u,v,m){m=m||1;return u<4||v<4||u>RM_N-3||v>RM_M-3||rmLay().solid.some(b=>u>b[0]-m&&u<b[2]+m&&v>b[1]-m&&v<b[3]+m);}
function rmBlocked(x,y){const [u,v]=rmUV(x,y);if(v>RM_M-30&&v<RM_M+10&&Math.abs(u-RM_DU)<6)return false;return rmSolid(u,v);}
/* walking round the furniture: a search over the floor, then only the corners of the way; across the long room you run */
let rmWay=null;
function rmGo(x,y,cb){if(jumpWay(x,y,cb))return;const G=3,n=Math.floor(RM_N/G),m=Math.floor(RM_M/G),free=[],c2=i=>[(i%n)*G+1.5,Math.floor(i/n)*G+1.5],[au,av0]=rmUV(av.x,av.y),[tu,tv]=rmUV(x,y);
  for(let i=0;i<n*m;i++)free[i]=!rmSolid(...c2(i));
  let s=-1,sd=1e9;for(let i=0;i<n*m;i++)if(free[i]){const [u,v]=c2(i),d=(u-au)**2+(v-av0)**2;if(d<sd){sd=d;s=i;}}
  if(s<0){av.target={x,y,onArrive:cb};return;}
  const from=new Int32Array(n*m).fill(-2),q=[s];from[s]=-1;let best=s,bd=1e9;
  for(let h=0;h<q.length;h++){const i=q[h],a=i%n,b=Math.floor(i/n),[u,v]=c2(i),d=(u-tu)**2+(v-tv)**2;if(d<bd){bd=d;best=i;}
    for(const [p,r] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const c=a+p,e=b+r,j=e*n+c;if(c<0||e<0||c>=n||e>=m||from[j]!==-2||!free[j]||p&&r&&(!free[b*n+c]||!free[e*n+a]))continue;from[j]=i;q.push(j);}}
  let W=[];for(let i=best;i>=0;i=from[i])W.unshift(c2(i));
  if(bd<=9&&!rmSolid(tu,tv))W.push([tu,tv]);
  const clear=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.ceil(d/2);for(let i=1;i<m;i++)if(rmSolid(a[0]+(b[0]-a[0])*i/m,a[1]+(b[1]-a[1])*i/m,1.5))return false;return true;};
  const S2=[];let p=[au,av0],i=0;while(i<W.length){let j=W.length-1;while(j>i&&!clear(p,W[j]))j--;S2.push(W[j]);p=W[j];i=j+1;}
  const run=av.run||Math.hypot(tu-au,tv-av0)>70,step=k=>{const [a,b]=rmXY(...S2[k]);av.run=run;av.target={x:a,y:b,onArrive:k<S2.length-1?()=>step(k+1):cb};};step(0);}
/* arrow keys against a slanted wall: slide along it */
function rmSlide(ux,uy,d){for(const [a,b] of [[.894,.447],[-.894,-.447],[.894,-.447],[-.894,.447]])if(a*ux+b*uy>.3&&!rmBlocked(av.x+a*d,av.y+b*d)){av.x+=a*d;av.y+=b*d;return true;}return false;}

/* ---------- what stands still, as faces for the renderer: worked out once per change ---------- */
const RM_KEYS=['',...RM_IDS,'stool'],rmKey=id=>RM_KEYS.indexOf(id);
const rmXmasPlant=id=>id==='plant'&&xmasOn();
const rmLifted=id=>!!hfDrag&&hfDrag.moved&&hfDrag.id===id;
/* where a piece is this moment: in your hand (three higher), or on its place */
const rmNow=id=>rmLifted(id)?(RM_IT[id].wall?hfDrag.p:[...hfDrag.p,3]):rmAt(id);
let rmBookN=0,rmBookM=null;
const rmTexs={},rmTexOf=(k,f)=>{if(rmTexs[k])return rmTexs[k];const n=Object.keys(rmTexs);if(n.length>40)n.slice(0,20).forEach(q=>delete rmTexs[q]);return rmTexs[k]=f();};
const rmSwag=x=>Math.round(Math.sin(Math.PI*((x%31)/31))*7);   /* how far the garland hangs, in pixels */
const rmWallTex=(W0,xm)=>{const [N,h]=rmView.size(0,0,0,RM_N,rmWH());return rmTexOf('w'+W0.id+xm+h,()=>{const d=new Uint32Array(N*h),gz=rmView.size(0,0,0,1,RM_GAR)[1];for(let o=0;o<N;o++){const wire=gz-rmSwag(o),a=(o+7)%22;for(let z=0;z<h;z++)
  d[z*N+o]=rvInt(xm&&(z===wire||z===wire+1&&o%3<2||z===wire-1&&o%4===1)?(o%4===1?'#4f9e43':'#2f7a3a'):z<2?W0.l:z<19?(z===2?shade(W0.p,-.1):a>=3&&a<19&&z>4&&z<17?(z===16||a===3?shade(W0.q,-.09):W0.q):W0.p):z<21?W0.l:W0.f(o,z-21)||W0.w);}return {w:N,h,d,px:1};});};
/* the floor with everything flat on it: rug, door mat, soft shadows, the dashed place where a piece will land */
function rmFloorTex(F0,L){const [N,M]=rmView.size(0,0,0,RM_N,0,RM_M),fx=u=>Math.round(u*N/RM_N),fy=v=>Math.round(v*M/RM_M),base=rmTexOf('f'+F0.id,()=>{const d=new Uint32Array(N*M);for(let v=0;v<M;v++)for(let u=0;u<N;u++)d[v*N+u]=rvInt(F0.f(u,v));return {d};}).d,d=base.slice(),id=new Uint8Array(N*M);
  const set=(u,v,c)=>{if(u>=0&&v>=0&&u<N&&v<M)d[v*N+u]=c;},rug=rmNow('rug'),dark=rvInt('#2a2430');
  if(L.rug&&!(rmLifted('rug')&&binEl.classList.contains('hot'))){const [a,b]=rmDim('rug',rug[2]),k=rmKey('rug'),X0=fx(rug[0]),Y0=fy(rug[1]),w=fx(a),h=fy(b);
    rmRugPix(w,h,RM_COL[rmColKey('rug')],(u,v,c)=>{const x=X0+u,y=Y0+v;if(x<0||y<0||x>=N||y>=M)return;d[y*N+x]=rvInt(c);id[y*N+x]=k;},(u,v)=>set(X0+u,Y0+v,rvMix(d[(Y0+v)*N+X0+u]||0,dark,.16)));}
  /* the door mat */
  const mx=fx(RM_DU)-12,my=M-13;for(let v=0;v<11;v++)for(let u=0;u<24;u++){const q=Math.min(u,v,23-u,10-v);if(q===0&&(u<1||u>22)&&(v<1||v>9))continue;set(mx+u,my+v,rvInt(q<1?'#b97a8c':q===2?'#fde4d0':'#f4a7b9'));}
  const land=hfDrag&&hfDrag.moved&&hfDrag.id&&!RM_IT[hfDrag.id].wall&&hfDrag.id!=='rug'&&!binEl.classList.contains('hot')?rmNear(hfDrag.id,hfDrag.p,L):null,g1=rvInt('#8fd17c'),g2=rvInt('#4f9e43');
  if(land)rmFeet(hfDrag.id,land).forEach(f=>{const x0=fx(f[0]),x1=fx(f[2]),y0=fy(f[1]),y1=fy(f[3]);for(let v=y0;v<y1;v++)for(let u=x0;u<x1;u++){const a=u-x0,b=v-y0,eu=a<2||u>=x1-2,ev=b<2||v>=y1-2;if(u<N&&v<M)d[v*N+u]=ev&&a%8<5||eu&&b%8<5?g2:rvMix(d[v*N+u],g1,.4);}});
  /* a box's soft shadow lies round its feet; the Christmas tree is a picture with its own round shadow, a square would show as a grey mat */
  const hit=new Uint8Array(N*M);RM_STAND.forEach(k=>{if(L[k]&&!rmLifted(k)&&!rmXmasPlant(k))rmFeet(k,L[k]).forEach(f=>{const x0=Math.max(0,fx(f[0])),x1=Math.min(N,fx(f[2])+3),y1=Math.min(M,fy(f[3])+3);for(let v=Math.max(0,fy(f[1]));v<y1;v++)for(let u=x0;u<x1;u++)if(!(v===y1-1&&(u<x0+2||u>x1-3)))hit[v*N+u]=1;});});
  for(let u=0;u<N;u++)for(let v=0;v<4;v++)hit[v*N+u]=1;   /* and along the wall */
  for(let i=0;i<N*M;i++)if(hit[i])d[i]=rvMix(d[i],dark,.16);
  return {w:N,h:M,d,id,px:1};}
/* a round-cornered rug: fringes left and right, a border, a wreath of dots and a flower in the middle */
function rmRugPix(w,h,C,put,sh){const m=[Math.floor(w/2),Math.floor(h/2)],rr=9;const inn=(u,v,e)=>{const a=Math.min(u,w-1-u)-e,b=Math.min(v,h-1-v)-e,r=rr-e*.6;if(a<0||b<0)return false;return a>=r||b>=r||(r-a-.5)**2+(r-b-.5)**2<=r*r;};
  for(let v=0;v<h;v++)for(let u=0;u<w;u++){if(!inn(u,v,3)){if(inn(u,v-2,3))sh(u,v);continue;}
    let c=inn(u,v,5)?inn(u,v,10)?inn(u,v,12)?C[2]:C[1]:C[3]:C[0];const a=Math.abs(u-m[0]),b=Math.abs(v-m[1]);
    if(inn(u,v,5)&&!inn(u,v,10)&&(u+v)%8===0&&inn(u,v,7)&&!inn(u,v,9))c=C[1];
    put(u,v,c);}}
/* a flat picture on the wall, from o along it and z up */
const rmOnWall=(id,o,z,w,h,t,b)=>({O:[o,0,z],A:[w,0,0],B:[0,0,h],n:RM_FACE[0],t,id,b:b||1.6});
const rmEdge=()=>shade(rmPick(RM_WALLS,rmOf().w).e,.28);
function rmShell(F,W0,F0,L){const N=RM_N,M=RM_M,h=rmWH(),e=W0.e,c=rmEdge();
  rmBox(F,0,-3,-3,-10,N+6,M+6,7,[shade(e,-.1),shade(e,.06),c]);rmBox(F,0,-3,-3,0,N+6,3,h,[c,c,c]);
  if(rmFull()){const [w,q]=rmView.size(-3,M,-70,N+6,70),x0=Math.round(w/2)-13;F.push({O:[-3,M+3,-70],A:[N+6,0,0],B:[0,0,70],n:[0,1,0],b:.4,id:0,t:rmPaintTex([w,q],P=>{   /* the low front wall: the buttons stand on it; the door is the gap in the middle */
    P(0,0,w,q,W0.p);P(0,0,w,3,c);P(0,3,w,1,shade(e,-.1));P(0,4,w,1,shade(W0.p,-.08));for(let x=6;x<w-20;x+=22){if(x>x0-20&&x<x0+30)continue;P(x,9,16,q,shade(W0.q,-.09));P(x+1,10,15,q,W0.q);}P(x0,0,26,q,shade(e,-.1));for(let y=0;y<q;y++)for(let x=0;x<22;x++)P(x0+2+x,y,1,1,F0.f(x0+x,y+203));},1)});}
  F.push({O:[0,0,0],A:[N,0,0],B:[0,M,0],n:[0,0,1],b:.05,t:rmFloorTex(F0,L)},rmOnWall(0,0,0,N,h,rmWallTex(W0,xmasOn()),.3));}
function rmFaces(F,id,p,extra){const it=RM_IT[id]||{w:12,d:12};RM_DRAW[id](rmPen(F,rmKey(id),p,it.w,it.d),id==='stool'?RM_COL[rmColKey('desk')==='pink'?'sun':'pink']:RM_COL[rmColKey(id)],extra);}
function rmLine(id){const k=rmColKey(id==='stool'?'desk':id);return k==='cream'||id==='bed'?'#8a5a36':k==='oak'?'#6b4430':mix(RM_COL[k][0],'#2a2430',.55);}
const rmStoolAt=p=>{const c=rmChair(p);return [c[0],c[1],p[2],p[3]];};
let rmSet0=null;
/* the still picture: built when something changed, drawn again when the view turned */
function rmScene(){const R0=rmOf(),{L,k}=rmLay(),q=Math.round(skyState().night*5)/5,hot=binEl.classList.contains('hot'),D=hfDrag&&hfDrag.moved&&hfDrag.id?hfDrag:null,m=shelfBooks(),wd=!visiting&&creator.classList.contains('show');
  if(m!==rmBookM){rmBookM=m;rmBookN++;}
  const key=[k,rmWH(),JSON.stringify(R0),q,winterOn(),rmBookN,recCol(),wd,D?D.id+D.p.join()+hot:''].join('|'),sel=(rmBarOn||D)&&rmHeld&&L[rmSel]&&!(D&&hot)?rmSel:'',V=rmView,see=[key,sel].join('|');
  if(rmSet0&&rmSet0.see===see)return rmSet0;
  if(!rmSet0||rmSet0.key!==key){const F=[],line={};rmShell(F,rmPick(RM_WALLS,R0.w),rmPick(RM_FLOORS,R0.f),L);
    RM_IDS.forEach(id=>{if(!L[id]||id==='rug'||rmLifted(id)&&hot)return;const p=rmNow(id),it=RM_IT[id];
      if(it.wall){const o=id==='pin'?1:0,cv=rmWallFlat(id,q,0);F.push(rmOnWall(rmKey(id),p[0]-o,p[1]-o,cv.width/1.4142,cv.height/.8022,Object.assign(rvTex(cv),{px:1})));return;}
      if(rmXmasPlant(id)){F.push(rmTreeBill(0,p));return;}
      line[rmKey(id)]=rmLine(id);rmFaces(F,id,p,id==='ward'&&wd?'open':'');if(id==='desk'){line[rmKey('stool')]=rmLine('stool');rmFaces(F,'stool',rmStoolAt(p));}});
    const at=(id,a,b,z)=>{const p=rmNow(id),[w,d]=rmDim(id,p[2]);return [p[0]+w/2,p[1]+d/2,z];},lamps=[];if(L.night)lamps.push(at('night',0,0,22));if(L.lamp&&!(rmLifted('lamp')&&hot))lamps.push(at('lamp',0,0,39));if(xmasOn()&&L.plant)lamps.push(at('plant',0,0,14));
    const cool=mix('#ffffff',mix('#ffffff','#b97a8c',.4),q),warm=mix('#ffffff',mix('#ffffff','#fde4d0',.6),q),rgb=c=>{const n=parseInt(c.slice(1),16);return [(n>>16)+1,(n>>8&255)+1,(n&255)+1];};
    rmSet0={key,F,line,lamps,M:q>0?[0,0,.55,1].map(a=>rgb(mix(cool,warm,a))):null};}
  rmSet0.see=see;V.still(rmSet0.F,rmSet0.line,rmSet0.lamps,rmSet0.M,sel?[rmKey(sel)].concat(sel==='desk'?rmKey('stool'):[]):null);return rmSet0;}

/* ---------- where the room is on the screen ----------
   It fills a phone. A screen that is shorter than the room shows a part: the view follows you, a finger on the floor looks up and
   down, and while the bar is open the picked piece stays above it. */
let rmLook=null,rmCam=null;   /* where you look (RY), and where the gliding view is */
const rmBarTop=()=>rmBarOn&&!rmWide()?Math.floor(rmBar.getBoundingClientRect().top/S)-3:H;
function rmSpan(){const y=(v,z)=>rmView.pic(0,v,z)[1],end=y(RM_M+3,0),bot=rmBarTop(),lo=(bot<H?bot:H-Math.ceil(((rmFull()?64:60)+SAB)/S))-end;   /* lo: the floor's front edge at the bottom; hi: the wall's things below the buttons */
  if(!rmFull()&&bot===H){const all=end-y(0,rmWH());if(all<=H){const q=Math.round((H-all)/2)-y(0,rmWH());return [q,q].map(Math.floor);}}
  return [Math.floor(lo),Math.floor(Math.max(H-end,Math.ceil((56+SAT)/S)+4-y(0,rmFull()?RM_HANG[1]:rmWH())))];}
function rmOrigin(){let mid=W/2;if(rmBarOn&&rmWide()){const l=Math.max(8,Math.floor((W-196-400/S)/2)),x=Math.round((l+204)*S)+'px';mid=l+98;if(rmBar.style.left!==x){rmBar.style.left=x;rmBar.style.right='auto';}}else if(rmBar.style.left)rmBar.style.left=rmBar.style.right='';
  RX=Math.round(mid-rmView.pic(RM_N/2,0,0)[0]);
  const d=hfDrag;if(d&&d.id&&d.moved&&!binEl.classList.contains('hot')){const t=(56+SAT)/S+14,b=rmBarTop()-14,y=d.y/S;if(y<t)rmLook=(rmCam||0)+2;else if(y>b)rmLook=(rmCam||0)-2;}   /* carried to the rim: the room comes along */
  const [a,b]=rmSpan(),me=rmEye(av.x,av.y)[1];if(rmLook!==null&&!rmBarOn&&av.moving&&(!av.target||RY+me<40||RY+me>H-20))rmLook=null;
  const want=clamp(rmLook!==null?rmLook:rmBarOn?b:H*.55-me,a,b);rmCam=rmCam===null||Math.abs(want-rmCam)<.6?want:rmCam+(want-rmCam)*.16;RY=Math.round(rmCam);
  if(d&&d.id&&d.moved)rmDragTo(d);}
/* the picked piece and its buttons between the top of the screen and the bar */
function rmShow(){if(!rmBarOn)return;const b=rmBoxOf(rmSel),t=(56+SAT)/S+40,e=rmBarTop()-4;let y=rmLook!==null?rmLook:rmSpan()[1];if(b[3]+y>e)y=e-b[3];if(b[1]+y<t)y=t-b[1];rmLook=clamp(y,...rmSpan());}
function rmScrollTo(y){const c=clamp(-y,...rmSpan());rmLook=rmCam=c;return c===-y;}
cvs.addEventListener('wheel',e=>{if(!inRoomScroll()||hfDrag)return;e.preventDefault();rmScrollTo(e.deltaY/S-(rmCam||0));},{passive:false});

/* ---------- what is under a tap: the picture knows which piece every pixel belongs to ---------- */
function rmHit(lx,ly){rmScene();const x=Math.floor(lx-RV_X),y=Math.floor(ly-RV_Y);
  for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const i=x+a,j=y+b;if(i<0||j<0||i>=RV_W||j>=RV_H)continue;const k=RM_KEYS[rmView.ids[j*RV_W+i]];if(k)return k==='stool'?'desk':k;}return null;}
function rmBoxOf(id){rmScene();const b=rmView.boxes[rmKey(id)];return b?[b[0]+RV_X,b[1]+RV_Y,b[2]+1+RV_X,b[3]+1+RV_Y]:[0,0,0,0];}
const rmHobj=id=>HOBJ.find(o=>o.pc===id&&(!o.own||!visiting));
function rmHov(){const id=rmHit(hovMX/S-RX,hovMY/S-RY),o=id&&rmHobj(id);return o&&!rmBarOn?[o]:[];}
function rmOut(){rmGo(...rmXY(RM_DU,RM_M-7),()=>{const [x,y]=rmXY(RM_DU,RM_M+6);av.target={x,y};});}
/* a tap on something that stands upright on (x, y): the same distance from it as in the usual view */
const rmBy=(lx,ly,q)=>{const [a,b]=rmEye(q.x,q.y);return [lx-a+q.x,ly-b+q.y];};
function rmPointer(lx,ly){const id=rmHit(lx,ly),[u,v]=rmView.floor(lx,ly);
  if(rmBarOn){if(id){rmSelect(id);return;}if(rmHeld){rmHeld=false;return;}}
  if(bowlAt(...rmBy(lx,ly,BOWL))){rmGo(BOWL.x-10,BOWL.y+2,fillBowl);return;}
  if(shibaAt(...rmBy(lx,ly,shiba))){rmGo(shiba.x+(av.x<shiba.x?-14:14),shiba.y+1,petShiba);return;}
  if(!id&&(v>RM_M-18&&v<RM_M+15&&Math.abs(u-RM_DU)<10)){rmOut();return;}
  const o=id&&rmHobj(id);
  if(!visiting&&deskSit&&id==='desk'){if(foRun())openFocus();else openDash();return;}   /* already sitting: the card, and you stay seated */
  if(o){rmGo(o.x,o.y,o.act);return;}
  rmGo(...rmXY(u,v));}

/* ---------- beds, bowl: places others ask for ---------- */
const rmBedAt=(i,n,b,z)=>{const p=rmAt('bed'),k=n>1?(i?7:-7):0;return rmMap(p,32,50)(16+k,b,z);};
function rmPillow(i,n){return rmView.pic(...rmBedAt(i,n,10,17)).map(Math.round);}   /* in the picture as it is turned now */
function rmRugMid(){const p=rmAt('rug'),[a,b]=rmDim('rug',p[2]);return rmXY(p[0]+a/2,p[1]+b/2);}

/* ---------- everyone and everything alive ---------- */
/* fn draws an upright picture into a small canvas, its foot at (ax, ay); the renderer puts it at (u, v, z) */
const rmStampCv=rmCv(128,128),rmStampX=rmStampCv.getContext('2d',{willReadFrequently:true});
function rmBill(u,v,z,w,h,ax,ay,b,fn,id){rmStampX.setTransform(1,0,0,1,0,0);rmStampX.clearRect(0,0,128,128);rmInto(rmStampX,fn);
  return {p:[u,v,z],w,h,ax,ay,b,id:id||0,d:new Uint32Array(rmStampX.getImageData(0,0,w,h).data.buffer)};}
const rmGlow=(u,v,z)=>rmView.light(rmSet0.M?rmSet0.M[rmView.near(rmSet0.lamps,u,v,z)]:null);
const rmLive=f=>{rmGlow(...(f.p||f.O));rmView.put(f);};
const rmTreeBill=(t,p)=>rmBill(p[0]+10,p[1]+10,p[3]||0,40,48,20,43,8,x=>{x.translate(20-179,43-132);drawXmasTree(t);},rmKey('plant'));
/* who walks which way in the picture: friends send only where they are */
const rmSeen={};
function rmWalk(k,x,y){const s=rmSeen[k]||(rmSeen[k]={x,y,t:0,d:[0,1]}),now=performance.now();if(Math.hypot(x-s.x,y-s.y)>.2){const a=x-s.x,b=(y-s.y)*2;s.d=rmView.dirOut((b+a)/2,(b-a)/2);s.x=x;s.y=y;s.t=now;}return {back:now-s.t<260&&s.d[1]<-Math.abs(s.d[0])*.3,dir:s.d[0]<-.05?-1:s.d[0]>.05?1:0};}
function rmPeople(t){
  const frm=(p,r)=>p.moving?(r?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+(p.x||0))%4]):0;
  /* standing or walking: drawn where it is in the picture (magic potions leave trails there), then moved into the little canvas */
  const stand=(k,x,y,look,o,bob)=>{const w=rmWalk(k,x,y),[u,v]=rmUV(x,y),[a,b]=rmView.pic(u,v,0),q=Math.round(a),r=Math.round(b);rmLive(rmBill(u,v,0,128,112,64,100,4,c=>{c.translate(64-q,100-r);drawAvatar(c,q,r-(bob||0),look,Object.assign(o,{back:w.back}));}));};
  const beast=(k,o,f,h,fn)=>{const w=rmWalk(k,o.x,o.y),d=o[f],[u,v]=rmUV(o.x,o.y);if(w.dir&&f)o[f]=w.dir;rmLive(rmBill(u,v,0,64,h,32,h-6,3,c=>{c.translate(32-Math.round(o.x),h-6-Math.round(o.y));fn();}));if(f)o[f]=d;};
  /* on the stool: your back when the desk is behind it, your face when you look over the desk */
  const sit=(look,busy)=>{const c=rmChair(rmAt('desk')),r=rmAt('desk')[2],bob=busy&&Math.sin(t*2.2)>.55?1:0,back=rmView.dirOut(...[[0,-1],[-1,0],[0,1],[1,0]][r])[1]<0;
    rmLive(rmBill((c[0]+c[2])/2,(c[1]+c[3])/2,12,40,60,20,59,2,x=>drawAvatar(x,20,63+bob,look,{back,frame:0,shadow:false,blink:!back&&(t%4)<.12,t})));};
  const host=livePeers().find(p=>p.scene==='house'&&!p.hr&&p.dk);
  if(!visiting&&deskSit)sit(meLook(),foRunning());else if(host)sit(host.look,!!(host.fo&&host.fo[0]));
  if(!deskSit&&!napping){const rn=av.run&&av.moving,fr=frm({moving:av.moving,x:0},rn);stand('me',av.x,av.y,me().look,{pk:'me',pot:myPot(),frame:fr,blink:(t%4)<.12,t,run:rn},rn&&fr===1?1:0);}
  if(shibaHere()){beast('bowl',BOWL,'',30,drawBowl);beast('dog',shiba,'dir',48,()=>drawShiba(t));}
  if(hasCat())beast('cat',cat,'face',40,()=>drawCat(t));
  livePeers().filter(p=>p.scene==='house'&&!p.nap&&!p.dk&&!p.hr).forEach(p=>stand(p.id,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:frm(p,p.run),blink:((t+p.x)%4)<.12,t}));
  if(!rmLifted('bed')){const Z=bedSleepers();Z.forEach((z,i)=>rmLive(rmBill(...rmBedAt(i,Z.length,14,15),40,60,20,59,3,x=>drawAvatar(x,20,73,z.look,{frame:0,back:false,blink:true,t:0,shadow:false}))));}}
let rmScrCv=null;
/* what moves on the furniture and the walls: the computer's screen, the fish, notes on the pinboard, snow at the window, fairy lights */
function rmAlive(t){const {L}=rmLay(),hot=binEl.classList.contains('hot'),up=id=>L[id]&&!(rmLifted(id)&&hot)&&rmNow(id),pen=(id,fn)=>{const F=[];fn(rmPen(F,rmKey(id),up(id),RM_IT[id].w,RM_IT[id].d,1.2));F.forEach(rmLive);};
  if(up('desk')){if(!rmScrCv)rmScrCv=rmCv(21,12);const sc=deskScreen(),r=rmNow('desk')[2],x=rmScrCv.getContext('2d',{willReadFrequently:true});
    rmInto(x,()=>{x.setTransform(1,0,0,1,-50,-36);if(sc)drawDeskScreen(t,sc);else{R(50,36,21,12,'#22343f');R(53,39,9,1,'#7dc46c');R(53,41,13,1,'#7dc46c');R(53,43,6,1,'#7dc46c');if(Math.floor(t*2)%2)R(53,45,2,1,'#7dc46c');}x.setTransform(1,0,0,1,0,0);});
    pen('desk',P=>P.front(6,28,21/1.4142,12/.8022,Object.assign(rvTex(rmScrCv,r%2),{px:1}),9.2));}
  if(up('tank'))pen('tank',P=>{const k=(t*.12)%2,a=Math.round((k<1?k:2-k)*14)+3,b=Math.round((((t*.09)+.6)%2<1?((t*.09)+.6)%1:1-((t*.09)+.6)%1)*13)+3;P.front(a,20,3,2,'#f2a03a');P.front(a+(k<1?-1:3),20,1,2,'#cf7652');P.front(b,17,2,2,'#f4a7b9');});
  if(up('pin')){const p=rmNow('pin'),cv=rmPinFlat(t);rmLive(rmOnWall(rmKey('pin'),p[0]-1,p[1]-1,cv.width/1.4142,cv.height/.8022,Object.assign(rvTex(cv),{px:1}),1.9));}
  const dot=(o,z,w,h,c)=>{const f=rmOnWall(0,o,z,w,h,null,2.4);delete f.t;f.c=c;rmLive(f);};
  if(up('win')&&winterOn()){const p=rmNow('win');for(let i=0;i<7;i++){const o=11+(i*7+Math.floor(t*2+i))%22,z=39-(Math.floor(t*7)+i*5)%24;if(Math.abs(o-22)>1&&Math.abs(z-26)>2)dot(p[0]+o,p[1]+z,1,1,'#ffffff');}}
  if(xmasOn()){const gz=rmView.size(0,0,0,1,RM_GAR)[1];for(let x=5,i=0;x<184;x+=9,i++){const c=(Math.floor(t*2)+i)%3?XL[i%XL.length]:shade(XL[i%XL.length],-.3);dot(x/1.4142,(gz-3-rmSwag(x))/.8022,2,3.6,c);}
    if(up('plant'))rmLive(Object.assign(rmTreeBill(t,rmNow('plant')),{b:8.2}));}}
function rmBackdrop(nt){if(rmFull()){R(0,0,W,H,mix(rmEdge(),'#7a90c2',nt*.6));return;}   /* the wall's cut edge goes on to the screen's rim */
  const c=mix('#c9a6e8','#221a42',nt);R(0,0,W,H,c);
  if(nt>.4){const r=rng(5);for(let i=0;i<Math.round(W*H/3600);i++)R(Math.floor(r()*W),Math.floor(r()*H),1,1,i%4?'#8fa0d6':'#ffffff');return;}
  const w=mix('#fffdf7','#8fa0d6',nt*1.6>1?1:nt*1.6);[[.1,.14],[.86,.09],[.9,.66],[.06,.6],[.3,.82],[.72,.88]].forEach(([a,b],i)=>{if(W<300&&i>3)return;const x=Math.round(a*W)-15,y=Math.round(b*H);R(x,y,30,5,w);R(x+5,y-4,18,4,w);R(x+9,y-7,8,3,w);});}
const rmPicCv=rmCv(RV_W,RV_H);
function renderRoom(t){
  setTimeout(()=>{const bs=bedSleepers();placeTags(livePeers().filter(p=>p.scene==='house'&&!p.hr).map(p=>{const z=p.nap&&bs.find(b=>b.id===p.id),[x,y]=z?[z.x,z.y-6]:p.dk?rmEye(DESK.x,DESK.y):rmEye(p.x,p.y);return Object.assign({},p,{x,y:y-(p.dk?14:0)});}),(x,y)=>[(RX+x)*S,(RY+y)*S]);},0);
  deskSpot();rmScene();roomOrigin();rmBackdrop(skyState().night);
  rmView.begin();rmAlive(t);rmPeople(t);rmView.show(rmPicCv.getContext('2d'));
  g.save();g.translate(RX,RY);g.drawImage(rmPicCv,RV_X,RV_Y);
  const rec=rmAt('rec');if(rec&&!rmLifted('rec')&&typeof Lofi!=='undefined'&&Lofi.on){const [a,b]=rmView.pic(...rmMap(rec,20,15)(9.5,7.5,19)).map(Math.round);R(Math.round(a+Math.cos(t*6)*5),Math.round(b+Math.sin(t*6)*2),1,1,'#fffdf7');
    for(let i=0;i<2;i++){const k=(t*.5+i/2)%1;if(k>.85)continue;const nx=Math.round(a-3+i*8+Math.sin(k*6+i)*2),ny=Math.round(b-9-k*16);R(nx,ny,1,3,'#2a2430');R(nx-2,ny+2,2,2,'#2a2430');R(nx,ny,2,1,'#2a2430');}}
  if(napping&&napT>0){g.globalAlpha=napT*.3;R(-RX-4,-RY-4,W+8,H+8,'#1d1932');g.globalAlpha=1;}
  parts.forEach(q=>{if(q.kind==='z'){const x=Math.round(q.x),y=Math.round(q.y);g.globalAlpha=1-q.age/q.life;R(x,y,3,1,'#ffffff');R(x+1,y+1,1,1,'#ffffff');R(x,y+2,3,1,'#ffffff');g.globalAlpha=1;}});
  g.restore();rmAskTick();}
/* what the catalogue, the bar and the "Stored" row show: the piece on its own in the usual view */
let rmView1=null;const rmPics={};
function rmSticker(id){let c;
  if(id==='poster'){c=rmCv(20,24);c.getContext('2d').drawImage(rmPosterFlat(),0,0);return c;}
  const k=id+(id==='rug'?'':rmColKey(id));if(!rmPics[k]){const F=[],it=RM_IT[id];if(!rmView1){rmView1=rvMake();rmView1.cam(Math.PI/4,Math.PI/6);}   /* in the usual slanted view, more of the piece to see */
    if(id==='rug'){const C=RM_COL.mint,L=rmPen(F,1,[39,105,0],30,26);[[0,C[1]],[2,C[2]],[5,C[3]],[7,C[2]]].forEach(([i,q])=>L.top(i,i,0,30-2*i,26-2*i,q));F.forEach(f=>f.id=1);}else{rmFaces(F,id,[66-Math.round(it.w/2),130-Math.round(it.d/2),0]);F.forEach(f=>f.id=1);}
    rmView1.still(F,id==='rug'?{}:{1:rmLine(id)},[],null,null);rmView1.begin();const a=rmCv(RV_W,RV_H);rmView1.show(a.getContext('2d'));const b=rmView1.boxes[1];c=rmPics[k]=rmCv(b[2]-b[0]+3,b[3]-b[1]+3);c.getContext('2d').drawImage(a,1-b[0],1-b[1]);}
  c=rmCv(rmPics[k].width,rmPics[k].height);c.getContext('2d').drawImage(rmPics[k],0,0);return c;}

/* arrow keys mean the picture: up is away from you */
function rmKeys(dx,dy){const [u,v]=rmView.dirIn(dx,dy),x=u-v,y=(u+v)/2,l=Math.hypot(x,y)||1,k=Math.hypot(dx,dy);return [x/l*k,y/l*k];}

/* ---------- one finger in the room: a tap, or carrying a piece, with the bar open or not (Sisi, 26 Dec 2026: "Möbel direkt mit
   drag & drop"). The rug is half the floor: where the room is taller than the screen a swipe on it looks up and down.
   Near a wall a piece turns its back to
   that wall by itself. A dashed place shows where it lands; bought things can go into the Store box. ---------- */
let hfDrag=null;   /* {pid,cx,cy,id (null = the room itself),p,moved,...} */
function hfDragDown(e){if(scene!=='house'||hroom!==0)return false;if(!e.isPrimary||hfDrag)return true;
  const lx=e.clientX/S-RX,ly=e.clientY/S-RY,hit=visiting?null:rmHit(lx,ly),id=hit==='rug'&&!rmBarOn&&rmSpan()[0]<rmSpan()[1]?null:hit,d=hfDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,x:e.clientX,y:e.clientY,lx,ly,ry:RY,id,moved:false};
  if(id){const p=d.p=rmAt(id).slice();if(RM_IT[id].wall){const w=rmView.wall(0,lx,ly);d.go=w[0]-p[0];d.gz=w[1]-p[1];}else{const [a,b]=rmDim(id,p[2]);d.m=[p[0]+a/2,p[1]+b/2];}}
  try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
function rmDragTo(d){const lx=d.x/S-RX,ly=d.y/S-RY,it=RM_IT[d.id];
  if(it.wall){const [o,z]=rmView.wall(0,lx,ly),q=[Math.round(clamp(o-d.go,2,RM_N-2-it.w)),Math.round(clamp(z-d.gz,RM_HANG[0],RM_HANG[1]-it.h)),0],{L}=rmLay(),box=[q[0],q[1],q[0]+it.w,q[1]+it.h];
    if(!RM_IDS.some(k=>k!==d.id&&RM_IT[k].wall&&L[k]&&rmOver(box,[L[k][0]-1,L[k][1]-1,L[k][0]+RM_IT[k].w+1,L[k][1]+RM_IT[k].h+1])))d.p=q;return;}
  const [x,y]=rmView.dirIn(lx-d.lx,ly-d.ly),u=clamp(d.m[0]+x,0,RM_N),v=clamp(d.m[1]+y,0,RM_M),r=d.p[2],[a,b]=rmDim(d.id,r);
  d.p=rmInside(d.id,[u-a/2,v-b/2,r]);[[0,a,RM_N],[1,b,RM_M]].forEach(([i,w,E])=>{if(d.p[i]<5)d.p[i]=1;if(d.p[i]>E-5-w)d.p[i]=E-1-w;});}
cvs.addEventListener('pointermove',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;
  if(!d.moved){if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<8)return;d.moved=true;if(!d.id){rmLook=RY;return;}d.lp=d.p;av.target=null;if(deskSit)standDesk();napping=false;napT=0;rmSel=d.id;rmHeld=true;try{Sfx.lift();}catch(er){}buzzNow('tap');}
  d.x=e.clientX;d.y=e.clientY;
  if(!d.id){rmLook=rmCam=clamp(d.ry+(d.y-d.cy)/S,...rmSpan());return;}   /* a finger on the floor looks up and down */
  rmDragTo(d);if(RM_IT[d.id].s||d.id==='rug'&&hereOwns('rug'))binShow(true,e);
  if(Math.abs(d.p[0]-d.lp[0])+Math.abs(d.p[1]-d.lp[1])>=10){d.lp=d.p;try{Sfx.tick(.2);}catch(er){}}});
cvs.addEventListener('pointerup',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;
  if(!d.moved){gardenDown(e);return;}   /* no swipe: an ordinary tap */
  if(!d.id)return;   /* the room itself never turns (Sisi, 26 Dec 2026: "Das drehen doch raus pls") */
  const inBin=!binEl.hidden&&binOver(e);binShow(false);if(inBin){rmStow(d.id);return;}
  const p=RM_IT[d.id].wall?d.p:rmNear(d.id,d.p,rmLay().L);if(!p){try{Sfx.tick(.6);}catch(er){}return;}
  rmPut(d.id,p);try{Sfx.drop();}catch(er){}buzz('drop');if(rmBarOn)rmPaint();});
cvs.addEventListener('pointercancel',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;binShow(false);});
function rmStow(id){const w=wallet();w.off=w.off||{};w.off[id]=(w.off[id]||0)+1;saveWallet();try{Sfx.stow();}catch(er){}binStore(id);if(rmSel===id){rmSel='bed';rmHeld=false;}if(rmBarOn)rmPaint();}
function rmPut(id,p){const w=wallet();w.rm=w.rm||{z:2};w.rm.p=w.rm.p||{};w.rm.p[id]=p;saveWallet();
  if(rmBlocked(av.x,av.y)){const [u,v]=rmUV(av.x,av.y);let b=null,bd=1e9;for(let a=6;a<RM_N-4;a+=2)for(let c=6;c<RM_M-4;c+=2){const d=(a-u)**2+(c-v)**2;if(d<bd&&!rmSolid(a,c,2)){bd=d;b=[a,c];}}if(b)[av.x,av.y]=rmXY(...b);}}   /* never stuck inside it */

/* ---------- the bar: Walls, Floor, Things, Colours ---------- */
let rmBarOn=false,rmTab='Walls',rmSel='bed',rmHeld=true;   /* rmHeld: the picked piece shows its rim and its buttons */
const rmBar=document.createElement('div');rmBar.id='rmBar';rmBar.hidden=true;document.body.appendChild(rmBar);
const rmWide=()=>innerWidth>=1180;
function rmOpen(tab){if(visiting||scene!=='house'||hroom!==0)return;if(deskSit)standDesk();napping=false;napT=0;rmBarOn=true;rmHeld=true;if(tab)rmTab=tab;if(!rmLay().L[rmSel])rmSel='bed';document.body.classList.add('rmon');rmBar.hidden=false;setPrompt(null);rmLook=null;rmPaint();rmShow();try{Sfx.paper();}catch(e){}}
function rmShut(){if(!rmBarOn)return;rmBarOn=false;rmLook=null;document.body.classList.remove('rmon');rmBar.hidden=true;}
function rmSelect(id){rmSel=id;rmHeld=true;try{Sfx.click();}catch(e){}rmPaint();rmShow();}
function rmSet(k,v){const w=wallet();w.rm=w.rm||{z:2};if(k==='c'){w.rm.c=w.rm.c||{};w.rm.c[rmSel]=v;}else w.rm[k]=v;saveWallet();try{Sfx.pop();}catch(e){}buzz('tap');rmPaint();}
/* a roll of wallpaper, a tile of floor, a pot of paint */
function rmRollPic(w){const c=rmCv(26,28);rmInto(c.getContext('2d'),()=>{R(2,0,22,28,'#2a2430');R(1,1,24,26,'#2a2430');for(let o=0;o<22;o++)for(let z=0;z<24;z++)R(2+o,25-z,1,1,w.f(o+(w.r?w.r[0]:1),z+(w.r?w.r[1]:0))||w.w);R(2,1,22,1,shade(w.w,.35));R(22,1,2,25,shade(w.w,-.2));});return c;}
function rmTilePic(f){const c=rmCv(42,26);rmInto(c.getContext('2d'),()=>{const N=18,each=(dx,dy,h,col)=>{for(let y=0;y<N;y++)for(let x=-2*Math.min(y,N-1-y)-2;x<=2*Math.min(y,N-1-y)+1;x++){const u=Math.floor(y+x/2+.25),v=Math.floor(y-x/2+.25);if(u>=0&&v>=0&&u<N&&v<N)R(21+x+dx,2+y+dy,1,h,col||f.f(Math.floor(u*4/3),Math.floor(v*4/3)));}};
  each(-1,0,4,'#2a2430');each(1,0,4,'#2a2430');each(0,-1,6,'#2a2430');each(0,0,4,'#8a5a36');each(0,0,1);});return c;}
const rmPotPic=C=>hudSticker(P=>{P(2,6,12,9,'#cfd6da');P(2,6,2,9,'#ffffff');P(12,6,2,9,'#9f9ca2');P(1,4,14,2,'#eef3f2');P(3,2,10,3,C[2]);P(2,3,12,2,C[2]);P(4,2,5,1,C[3]);P(5,5,3,5,C[2]);P(5,5,1,4,C[3]);P(10,5,2,3,C[1]);P(3,4,10,1,C[1]);});
const RM_TURN=P=>['....bbbb..b..','..bbbbbbbbb..','.bbb....bbb..','.bb....bbbb..','bb...........','bb...........','bb.........bb','bb.........bb','.bb.......bb.','.bbb.....bbb.','..bbbbbbbbb..','....bbbbb....'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='b')P(i+1,j+2,1,1,j<4?'#7fb2e8':'#4b9bd6');}));
const rmArt={};
function rmPaint(){if(!rmBarOn)return;rmBar.textContent='';const R0=wallet().rm||{},el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s)e.textContent=s;return e;};
  const tabs=el('div','rmt');['Walls','Floor','Things','Colours'].forEach(n=>{const b=el('button',n===rmTab?'on':'',n);b.type='button';b.setAttribute('aria-pressed',n===rmTab?'true':'false');b.onclick=()=>{rmTab=n;if(n==='Colours')rmHeld=true;try{Sfx.click();}catch(e){}rmPaint();};tabs.append(b);});
  const x=el('button','rmx','×');x.type='button';x.setAttribute('aria-label','Done');x.onclick=()=>{rmShut();try{Sfx.paper();}catch(e){}};tabs.append(x);
  const box=el('div','rmg');box.dataset.k=rmTab;
  const cell=(pic,name,on,fn,word)=>{const b=el('button','rmc'+(on?' on':''));b.type='button';b.setAttribute('aria-label',name);b.setAttribute('aria-pressed',on?'true':'false');b.append(pic);if(word)b.append(word);b.onclick=fn;box.append(b);return b;};
  if(rmTab==='Walls'){const cur=rmPick(RM_WALLS,R0.w);RM_WALLS.forEach(w=>cell(rmRollPic(w),w.n,w===cur,()=>rmSet('w',w.id)));}
  else if(rmTab==='Floor'){const cur=rmPick(RM_FLOORS,R0.f);RM_FLOORS.forEach(f=>cell(rmTilePic(f),f.n,f===cur,()=>rmSet('f',f.id)));}
  else if(rmTab==='Things')RM_IDS.concat().filter(id=>RM_IT[id].s||id==='rug').forEach(id=>{const it=SHOP.find(s=>s.id===id);if(!it)return;const have=owns(id),out=have&&hereOwns(id),w=el('span','rmw',RM_IT[id].n);
    if(!have){const p=el('i','rmp');const ci=el('i','ci');p.append(ci,String(it.p));w.textContent='';w.append(p);}
    cell(rmSticker(id),RM_IT[id].n+(out?', in the room':have?', stored':', '+it.p+' coins'),out,()=>rmThing(id),w);});
  else{const it=RM_IT[rmSel];
    if(rmSel!=='pin'&&rmSel!=='poster')Object.keys(RM_COL).forEach(k=>{const im=el('img');im.alt='';im.src=rmArt[k]||(rmArt[k]=rmPotPic(RM_COL[k]));cell(im,RM_CNAME[k],rmColKey(rmSel)===k,()=>rmSet('c',k));});
    if(!box.children.length)box.append(el('p','rmn',it.n));}
  rmBar.append(tabs,box);}
/* a tap in Things: put it in the room, put it away, or (not bought yet) its page in the catalogue */
function rmThing(id){const w=wallet();if(!owns(id)){rmShut();openShop('home');window.__catGo(id);return;}
  w.off=w.off||{};if(w.off[id]){delete w.off[id];rmSel=id;rmHeld=true;try{Sfx.drop();}catch(e){}}else{w.off[id]=1;if(rmSel===id)rmSel='bed';try{Sfx.stow();}catch(e){}}saveWallet();buzz('drop');rmPaint();}
function rmTurn(){const id=rmSel,p=rmAt(id),[a,b]=rmDim(id,p[2]),r=(p[2]+1)%4,[c,d]=rmDim(id,r),q=rmNear(id,[p[0]+(a-c)/2,p[1]+(b-d)/2,r],rmLay().L);
  if(!q){try{Sfx.err();}catch(e){}return;}rmPut(id,q);try{Sfx.drop();}catch(e){}buzz('drop');rmPaint();}
/* the picked piece has its own buttons right beside it (Sisi, 25 Dec 2026: "Drehen und Knöpfe am Möbel"): Turn, Colour, Store */
const rmAsk=document.createElement('div');rmAsk.id='rmAsk';rmAsk.hidden=true;document.body.appendChild(rmAsk);
const RM_ROUND=['bean','lamp','plant'];   /* the same from every side */
const rmAsks=id=>{const it=RM_IT[id];return [!it.wall&&!RM_ROUND.includes(id)&&['Turn','turn',()=>hudSticker(RM_TURN),rmTurn],id!=='pin'&&id!=='poster'&&['Colour','c'+rmColKey(id),()=>rmPotPic(RM_COL[rmColKey(id)]),()=>{rmTab='Colours';try{Sfx.click();}catch(e){}rmPaint();}],
  (it.s||id==='rug'&&hereOwns('rug'))&&['Store','store',()=>hudSticker(BIN_ART(false)),()=>rmStow(id)]].filter(Boolean);};
let rmAskKey='';
function rmAskTick(){const id=rmBarOn&&rmHeld&&!(hfDrag&&hfDrag.moved)&&rmAt(rmSel)?rmSel:'',A=id?rmAsks(id):[],b=id&&rmBoxOf(id),on=A.length>0&&b[2]>b[0];if(rmAsk.hidden===on)rmAsk.hidden=!on;if(!on)return;
  const key=id+A.map(a=>a[1]).join();if(key!==rmAskKey){rmAskKey=key;rmAsk.textContent='';A.forEach(([n,k,pic,fn])=>{const q=document.createElement('button'),im=document.createElement('img');q.type='button';im.alt='';im.src=rmArt[k]||(rmArt[k]=pic());q.append(im,n);q.onclick=fn;rmAsk.append(q);});}
  /* over the piece, under it when the top of the screen is too near; never over the bar */
  const w=rmAsk.offsetWidth,h=rmAsk.offsetHeight,B=rmBar.getBoundingClientRect(),low=(rmWide()?innerHeight:B.top)-h-6,top=SAT+58;let y=(RY+b[1])*S-h-8;if(y<top)y=Math.min((RY+b[3])*S+8,low);
  const x=clamp((RX+(b[0]+b[2])/2)*S-w/2,8,(rmWide()?B.left:innerWidth)-w-8);rmAsk.style.left=Math.round(x)+'px';rmAsk.style.top=Math.round(clamp(y,top,Math.max(top,low)))+'px';}
/* the Add button is a paint roller while you are in your room */
const RM_ROLLER=P=>{P(2,1,10,5,'#f4a7b9');P(2,1,10,1,'#fde4d0');P(2,5,10,1,'#b97a8c');P(1,2,1,3,'#cfd6da');P(12,2,3,1,'#9f9ca2');P(14,2,1,6,'#9f9ca2');P(7,7,8,1,'#9f9ca2');P(7,7,1,3,'#9f9ca2');P(6,9,3,6,'#cf7652');P(6,9,1,6,'#f2a03a');};
let rmBtn='';
function rmTick(){const on=scene==='house'&&hroom===0&&!visiting;if(!on&&rmBarOn)rmShut();const b=document.getElementById('bAdd'),k=on?'room':'';if(!b||k===rmBtn)return;
  if(on){b.dataset.bg=b.style.backgroundImage;b.dataset.al=b.getAttribute('aria-label')||'';b.style.backgroundImage='url('+(rmArt.roll||(rmArt.roll=hudSticker(RM_ROLLER)))+')';b.setAttribute('aria-label','Decorate');b.title='Decorate';}
  else{b.style.backgroundImage=b.dataset.bg||'';b.setAttribute('aria-label',b.dataset.al||'Add');b.title=b.dataset.al||'Add';}rmBtn=k;}
addEventListener('keydown',e=>{if(e.key==='Escape'&&rmBarOn&&!document.querySelector('.modal.show'))rmShut();});

/* tests */
window.__hf={pick:id=>rmSelect(id),at:id=>(rmAt(id)||[]).slice(),drag:()=>hfDrag?{id:hfDrag.id,moved:hfDrag.moved}:null,free:(id,u,v,r)=>rmFits(id,[u,v,r||0],rmLay().L),rm:()=>JSON.parse(JSON.stringify(hereW().rm||{})),
  near:id=>{const [x,y]=rmEye(...rmSpot(id));return [(RX+x)*S,(RY+y)*S];},floor:(u,v)=>{const [x,y]=rmView.pic(u,v,0);return [(RX+x)*S,(RY+y)*S];},reach:()=>RM_IDS.filter(id=>rmAt(id)).map(id=>[id,!rmSolid(...rmUV(...rmSpot(id)))]),
  view:(yaw,tilt)=>{if(yaw!==undefined){rmView.cam(yaw*Math.PI/180,tilt*Math.PI/180);}return [Math.round(rmView.yaw*180/Math.PI),Math.round(rmView.tilt*180/Math.PI)];},
  screen:id=>{const b=rmBoxOf(id),[ax,ay]=rmEye(av.x,av.y),mx=(b[0]+b[2])/2,my=(b[1]+b[3])/2;let best=[mx,my],bd=1e9;for(let y=Math.ceil(b[1]);y<b[3];y+=2)for(let x=Math.ceil(b[0]);x<b[2];x+=2){const d=Math.hypot(x-mx,y-my);if(d<bd&&rmHit(x,y)===id&&Math.hypot(x-ax,(y-ay+10)*.8)>12){bd=d;best=[x,y];}}return [(best[0]+RX)*S,(best[1]+RY)*S];}};
