/* ================= the cottage's room as a little world (Sisi, 25 Dec 2026: "redesign room", "personalisieren", like the game
   Rooms; her pick of three: "Kleine Welt"; taken out for a room seen from the front on 26 Dec, back on 27 Dec, her pick) =================
   The room is seen from above at an angle: a floating floor with two walls. Places are floor units: u runs from the back corner
   to the right, v to the left, z is height. Everyone still walks in picture coordinates (x, y in the room), so friends, name tags
   and taps work as before; rmUV/rmXY convert. Every piece is drawn once in its own coordinates (a = along its width, b = from its
   back to its front) and can stand with its back to the right wall (turn 0) or to the left wall (turn 1).
   What you changed is in the coins row, field rm: w walls, f floor, c a colour and s a shape per piece, p places {id:[u,v,turn]}, z 3 = places of this room. */
const RM_N=108,RM_WH=90,RM_CX=106,RM_CY=94;
const rmUV=(x,y)=>{const a=x-RM_CX,b=(y-RM_CY)*2;return [(b+a)/2,(b-a)/2];},rmXY=(u,v)=>[RM_CX+u-v,RM_CY+(u+v)/2];

/* ---------- drawing: K = where to, (rmX, rmY) = the back corner of the floor in it ---------- */
let rmK=null,rmX=0,rmY=0;
const rmP=(x,y,w,h,c)=>{rmK.fillStyle=c;rmK.fillRect(x,y,w,h);};
const rmV=(u,v,z,w,h,c)=>{for(let i=0;i<w;i++)rmP(rmX+u+i-v,rmY+Math.floor((u+i+v)/2)-z-h,1,h,c);};   /* a face towards the lower left */
const rmU=(u,v,z,w,h,c)=>{for(let i=0;i<w;i++)rmP(rmX+u-v-i-1,rmY+Math.floor((u+v+i)/2)-z-h,1,h,c);};   /* a face towards the lower right */
const rmTop=(u,v,z,du,dv,c)=>{for(let x=-dv;x<du;x++){const a=x<0?Math.floor((-x-1)/2):Math.floor(x/2),b=x<du-dv?Math.floor(dv/2+(x+dv)/2):Math.floor(du/2+(du-1-x)/2);
  rmP(rmX+u-v+x,rmY+Math.floor((u+v)/2)-z+a,1,Math.max(1,b-a),c);}};
const rmBox=(u,v,z,du,dv,h,c)=>{rmV(u,v+dv,z,du,h,c[1]);rmU(u+du,v,z,dv,h,c[0]);rmTop(u,v,z+h,du,dv,c[2]);};
/* a flat picture put on a wall (turn 0 right, 1 left) or on a face, column by column */
function rmShear(img,r,u,v,z){const w=img.width,h=img.height;for(let i=0;i<w;i++)
  if(r)rmK.drawImage(img,w-1-i,0,1,h,rmX+u-v-i-1,rmY+Math.floor((u+v+i)/2)-z-h,1,h);else rmK.drawImage(img,i,0,1,h,rmX+u+i-v,rmY+Math.floor((u+i+v)/2)-z-h,1,h);}
function rmCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
/* run fn with another canvas as the target (R, disc, ell draw into X) */
function rmInto(ctx,x,y,fn){const k=rmK,a=rmX,b=rmY,q=X;rmK=ctx;rmX=x;rmY=y;X=ctx;try{fn();}finally{rmK=k;rmX=a;rmY=b;X=q;}}

/* ---------- colours: dark, middle, light, lightest ---------- */
const RM_COL={cream:['#c69f72','#f6ead2','#fffdf7','#ffffff'],oak:['#8a5a36','#c69f72','#dab78c','#f6ead2'],walnut:['#4a3830','#6b4430','#8a5a36','#c69f72'],
  night:['#17132e','#221a42','#3d3560','#8fa0d6'],pink:['#b97a8c','#eba3bb','#f4a7b9','#fde4d0'],red:['#8f2f35','#d9483b','#e8506c','#f4a7b9'],sun:['#cf7652','#f2a03a','#f2d16b','#fffdf7'],
  green:['#4a7a32','#5f9a50','#7dc46c','#b8e0a8'],mint:['#4796a8','#52a3b4','#a8e0da','#eef3f2'],blue:['#7a90c2','#7fb2e8','#9fc4ef','#eef3f2'],lilac:[shade('#c9a6e8',-.28),shade('#c9a6e8',-.12),'#c9a6e8','#eef3f2']};
const RM_CNAME={cream:'Cream',oak:'Oak',walnut:'Walnut',night:'Night',pink:'Pink',red:'Red',sun:'Yellow',green:'Green',mint:'Mint',blue:'Blue',lilac:'Lilac'};

/* ---------- walls: f(o, z) paints the paper above the rail; p panel, q its frames, l rail, e the cut edge ---------- */
const RM_BUT=mix('#f6ead2','#f2d16b',.45);
const RM_WALLS=[
  {id:'blossom',n:'Blossom',w:'#fde4d0',p:'#fffdf7',q:'#f6ead2',l:'#f4a7b9',e:'#b97a8c',f:(o,z)=>{const r=Math.floor(z/10),a=(o+(r%2)*8+3)%16,b=z%10;return a===7&&b===5?'#ffd23f':(Math.abs(a-7)+Math.abs(b-5)===1)?'#f4a7b9':0;}},
  {id:'sky',n:'Sky',w:'#9fc4ef',p:'#fffdf7',q:'#eef3f2',l:'#7fb2e8',e:'#7a90c2',f:(o,z)=>{const r=Math.floor(z/16),a=(o+(r%2)*17)%34,b=z%16;return b===4&&a>5&&a<20||b===5&&a>5&&a<20||b===6&&a>7&&a<18||b===7&&a>7&&a<14||b===8&&a>9&&a<13?'#fffdf7':0;}},
  {id:'mint',n:'Mint',w:'#a8e0da',p:'#fffdf7',q:'#eef3f2',l:'#52a3b4',e:'#4796a8',f:o=>o%12<4?'#eef3f2':0},
  {id:'butter',n:'Butter',w:'#f6ead2',p:'#fffdf7',q:'#f6ead2',l:'#f2a03a',e:'#cf7652',f:(o,z)=>{const a=o%12<6,b=z%12<6;return a&&b?'#f2d16b':a||b?RM_BUT:0;}},
  {id:'lilac',n:'Lilac',w:'#c9a6e8',p:'#fffdf7',q:'#eef3f2',l:'#eba3bb',e:'#8d6bb0',f:(o,z)=>{const r=Math.floor(z/13),a=(o+(r%2)*9)%18-4,b=z%13-3;return b===0&&a===2||b===1&&a>0&&a<4||(b===2||b===3)&&a>=0&&a<5||b===4&&(a===0||a===1||a===3||a===4)?'#fffdf7':0;}},
  {id:'forest',n:'Forest',w:'#1f5a2e',p:'#5a3420',q:'#4a3830',l:'#c69f72',e:'#3b2a22',f:(o,z)=>o%9===0?'#2f7a3a':o%9===4&&(z+(Math.floor(o/9)%2)*7)%14<3?'#c69f72':0},
  {id:'stars',n:'Stars',w:'#221a42',p:'#3d3560',q:'#221a42',l:'#c9a6e8',e:'#17132e',f:(o,z)=>{const r=Math.floor(z/12),a=(o+(r%3)*7)%21-6,b=z%12-5;return a===0&&b===0?'#fffdf7':Math.abs(a)+Math.abs(b)===1?'#f2d16b':(a===10&&b===3)?'#8fa0d6':0;}},
  {id:'brick',n:'Brick',w:'#cf7652',p:'#8a5a36',q:'#6b4430',l:'#f6ead2',e:'#6b4430',f:(o,z)=>{const r=Math.floor(z/6);return z%6===0||(o+(r%2)*6)%12===0?'#e9b9a9':0;}},
];
/* ---------- floors: f(u, v) ---------- */
const rmChk=(a,b,s)=>(u,v)=>(Math.floor(u/s)+Math.floor(v/s))%2?b:a;
const RM_FLOORS=[
  {id:'oak',n:'Oak',f:(u,v)=>v%9===8||(u+(Math.floor(v/9)%2)*24)%48===0?'#c69f72':'#dab78c'},
  {id:'parquet',n:'Parquet',f:(u,v)=>{const t=(Math.floor(u/18)+Math.floor(v/18))%2,k=t?u%6:v%6;return k===5?'#a06c48':t?'#bc966c':'#c69f72';}},
  {id:'walnut',n:'Walnut',f:(u,v)=>v%9===8||(u+(Math.floor(v/9)%2)*24)%48===0?'#5a3420':'#8a5a36'},
  {id:'candy',n:'Candy',f:rmChk('#fffdf7','#f4a7b9',12)},
  {id:'mint',n:'Mint',f:rmChk('#eef3f2','#a8e0da',9)},
  {id:'chess',n:'Chess',f:rmChk('#eef3f2','#2d2d35',12)},
  {id:'carpet',n:'Carpet',f:(u,v)=>{const d=Math.min(u,v,RM_N-1-u,RM_N-1-v);return d===5||d===6?'#fffdf7':'#c9a6e8';}},
  {id:'meadow',n:'Meadow',f:(u,v)=>{const a=(u+(Math.floor(v/27)%2)*13)%27-13,b=v%27-13;return a===0&&b===0?'#ffd23f':Math.abs(a)<2&&Math.abs(b)<2?'#fffdf7':(Math.floor(v/12)%2)?'#8fd17c':'#84bc52';}},
];
const rmPick=(L,id)=>L.find(x=>x.id===id)||L[0];

/* ---------- the pieces: w wide, d deep, h high; at = their usual place; s = bought in the catalogue ---------- */
const RM_IT={
  ward:{n:'Wardrobe',w:28,d:14,c:'cream',at:[72,1,0]},night:{n:'Nightstand',w:12,d:12,c:'cream',at:[52,1,0]},bed:{n:'Bed',w:32,d:50,c:'pink',at:[1,1,1]},
  plant:{n:'Plant',w:11,d:11,c:'pink',at:[96,17,0]},shelf:{n:'Bookshelf',w:30,d:11,c:'cream',at:[1,36,1]},desk:{n:'Desk',w:38,d:18,c:'cream',at:[1,68,1]},rec:{n:'Records',w:20,d:15,c:'oak',at:[86,36,0]},
  sofa:{n:'Sofa',w:38,d:18,c:'pink',at:[36,37,0],s:1},ctab:{n:'Table',w:18,d:14,c:'cream',at:[58,90,0],s:1},pshelf:{n:'Plants',w:28,d:11,c:'cream',at:[92,54,1],s:1},lamp:{n:'Lamp',w:8,d:8,c:'sun',at:[15,38,0],s:1},
  tank:{n:'Fish tank',w:22,d:12,c:'cream',at:[24,95,0],s:1},bean:{n:'Beanbag',w:16,d:16,c:'mint',at:[72,24,0],s:1},teddy:{n:'Teddy',w:11,d:11,c:'oak',at:[60,16,0],s:1},
  vase:{n:'Vase',w:11,d:11,c:'mint',at:[90,68,0]},   /* only with flowers in it (10-bouquet.js) */
  rug:{n:'Rug',w:48,d:36,c:'lilac',at:[36,50,0]},
  win:{n:'Window',wall:1,w:40,h:40,c:'pink',at:[8,42,0]},pin:{n:'Pinboard',wall:1,w:28,h:20,at:[72,56,1]},photo:{n:'Picture',wall:1,w:28,h:24,at:[4,51,1]},poster:{n:'Poster',wall:1,w:20,h:24,at:[52,50,0],s:1}};
const RM_IDS=Object.keys(RM_IT),RM_STAND=RM_IDS.filter(id=>!RM_IT[id].wall&&id!=='rug');
const rmHere=id=>id==='vase'?bqVase().length>0:!RM_IT[id].s||hereOwns(id)||!!rmTry&&rmTry.id===id;
/* the field as it is saved; only what was really changed is in it (bridge.js keeps the same shape) */
function cleanRm(o){const r={};if(!o||typeof o!=='object')return r;const k8=x=>/^[a-z]{2,8}$/.test(x);
  ['w','f'].forEach(k=>{if(typeof o[k]==='string'&&k8(o[k]))r[k]=o[k];});
  if(o.c&&typeof o.c==='object')Object.keys(o.c).filter(k8).slice(0,30).forEach(k=>{if(typeof o.c[k]==='string'&&k8(o.c[k]))(r.c=r.c||{})[k]=o.c[k];});
  if(o.s&&typeof o.s==='object')Object.keys(o.s).filter(k8).slice(0,30).forEach(k=>{if(RM_SNAME[k]&&RM_SETS.includes(o.s[k])&&o.s[k])(r.s=r.s||{})[k]=o.s[k];});   /* shapes (03-room-shapes.js) */
  if(o.z===3)r.z=3;   /* places from another room (z 1, 2) don't fit in here: the usual ones; walls, floor and colours stay */
  if(o.z===3&&o.p&&typeof o.p==='object')Object.keys(o.p).filter(k8).slice(0,30).forEach(k=>{const p=o.p[k];if(Array.isArray(p)&&p.length===3&&p.every(v=>Number.isFinite(+v)))(r.p=r.p||{})[k]=[Math.round(clamp(+p[0],0,120)),Math.round(clamp(+p[1],0,120)),+p[2]?1:0];});
  return r;}
const rmOf=()=>hereW().rm||{};
let rmAs=null;   /* [id, colour] while the tray paints a piece in another colour */
const rmColKey=id=>{const k=rmAs&&rmAs[0]===id?rmAs[1]:(rmOf().c||{})[id];return RM_COL[k]?k:id==='rug'&&hereOwns('rug')?'mint':RM_IT[id].c;};

/* one drawing per piece. L.box/front/top take the piece's own coordinates, whichever way it is turned */
function rmPen(r,D){const dk=c=>r?shade(c,-.1):c;return {
  box:(a,b,z,da,db,h,c)=>r?rmBox(b,a,z,db,da,h,c):rmBox(a,b,z,da,db,h,c),
  front:(a,z,w,h,c,b)=>r?rmU(b===undefined?D:b,a,z,w,h,dk(c)):rmV(a,b===undefined?D:b,z,w,h,c),
  top:(a,b,z,da,db,c)=>r?rmTop(b,a,z,db,da,c):rmTop(a,b,z,da,db,c),
  shear(cv,a,b,z){if(r)rmShear(cv,1,b,a,z);else rmShear(cv,0,a,b,z);},   /* a flat picture on the plane b */
  at:(a,b,z)=>r?[rmX+b-a,rmY+Math.floor((a+b)/2)-z]:[rmX+a-b,rmY+Math.floor((a+b)/2)-z],
  legs(a,b,da,db,h,c){[[0,0],[da-2,0],[0,db-2],[da-2,db-2]].forEach(([i,j])=>this.box(a+i,b+j,0,2,2,h,c));}};}
const RM_WH3=['#cfd6da','#eef3f2','#ffffff'],RM_CR=['#c69f72','#f6ead2','#fffdf7'];
function rmLeaf([x,y],r){disc(x,y,r,'#4f9e43');if(r>2)disc(x-Math.floor(r/3),y-Math.floor(r/3),Math.floor(r/2),'#7dc46c');else R(x-1,y-1,1,1,'#7dc46c');}
/* a row of spines on a shelf board, your own books first (shelfBooks, 03-cottage.js) */
function rmSpines(L,q,a0,a1,z,h,seed){let a=a0,i=seed;while(a<a1){const b=q.shift(),c=SH_FILL[(b?b[1]>>>3:i*3+seed)%SH_FILL.length],k=b?b[1]>>>6:i*5+seed;
  let w=2+(k%3===0?1:0);if(a1-a-w<2)w=a1-a;L.front(a,z,w,h-[0,2,1,3][k%4],c);L.front(a+w-1,z,1,h-[0,2,1,3][k%4],shade(c,-.18));a+=w;i++;}}
const RM_DRAW={
  bed(L,C){L.box(0,0,0,32,3,25,RM_CR);L.box(0,3,0,32,46,8,RM_CR);L.box(1,3,8,30,46,5,RM_WH3);L.box(5,5,13,22,10,4,RM_WH3);
    L.box(0,18,7,32,32,9,C);L.top(0,18,16,32,6,C[3]);L.front(0,7,32,2,C[0],50);for(let i=0;i<3;i++)for(let j=0;j<3;j++)L.top(5+i*9,28+j*7,16,3,3,C[3]);},
  shelf(L,C){L.box(0,0,0,30,11,64,C);const B=shelfBooks(),q=B.all.slice();
    for(let k=0;k<4;k++){const z=3+(3-k)*15;L.front(2,z,26,13,shade(C[0],-.3));if(k===2)L.shear(rmCropPic(rmCrops()),2,11,z);else if(k===1&&B.now){rmSpines(L,q,2,9,z,11,4);rmSpines(L,q,21,28,z,11,2);L.front(10,z,10,12,'#fffdf7');L.front(11,z+1,8,10,B.now[0]);L.front(13,z+7,4,1,'#fffdf7');}else rmSpines(L,q,2,28,z,11,k*2+1);}
    L.box(20,3,64,5,5,4,RM_COL.pink);rmLeaf(L.at(22,5,72),4);},
  desk(L,C){L.legs(1,1,36,16,19,C);L.box(28,1,5,9,15,14,C);L.front(29,13,7,1,C[0],16);L.front(32,9,1,1,C[0],16);L.box(0,0,19,38,18,3,C);
    L.box(12,3,22,11,6,2,['#b5aa93','#d9c4a3','#f6ead2']);L.box(5,2,24,25,7,17,['#b5aa93','#d9c4a3','#f6ead2']);L.front(7,27,21,12,'#22343f',9);L.box(32,9,22,3,3,4,RM_COL.pink);},
  stool(L,C){L.legs(1,1,10,10,8,RM_CR);L.box(0,0,8,12,12,3,RM_CR);L.box(1,1,11,10,10,2,C);},
  ward(L,C,o){L.legs(0,0,28,14,2,C);L.box(0,0,2,28,14,64,C);
    if(o){L.front(2,5,24,58,'#4a3830');L.front(3,57,22,1,'#c69f72');['#e8506c','#9fc4ef','#f2d16b','#7dc46c','#f4a7b9'].forEach((c,i)=>L.front(4+i*4,57-20-(i%2)*8,3,20+(i%2)*8,c));L.front(4,6,9,6,'#c69f72');L.front(15,6,9,6,'#c69f72');return;}
    L.front(14,3,1,62,C[0]);[3,17].forEach(a=>{L.front(a,9,8,50,shade(C[1],-.14));L.front(a+1,10,7,49,C[1]);});L.front(12,32,1,4,'#f2a03a');L.front(16,32,1,4,'#f2a03a');},
  night(L,C){L.box(0,0,0,12,12,14,C);L.front(2,7,8,5,shade(C[1],-.14));L.front(5,9,2,1,'#f2a03a');L.box(4,4,14,4,4,4,RM_CR);L.box(1,1,18,10,10,8,['#f2a03a','#f2d16b','#fffdf7']);},
  sofa(L,C){L.legs(1,1,36,15,3,RM_COL.walnut);L.box(0,0,3,38,6,19,C);L.box(0,6,3,5,11,12,C);L.box(5,6,3,28,11,8,C);L.front(19,4,1,7,C[0],17);L.box(8,7,11,9,4,8,[C[1],C[2],C[3]]);L.box(33,6,3,5,11,12,C);},
  ctab(L,C){L.legs(1,1,16,12,7,C);L.box(0,0,7,18,14,2,C);L.box(3,3,9,8,6,2,RM_COL.blue);L.box(4,4,11,7,5,2,RM_COL.red);L.box(13,6,9,3,3,4,RM_WH3);},
  plant(L,C){L.box(0,0,0,11,11,10,C);L.front(0,8,11,2,C[2],11);L.top(1,1,10,9,9,'#6b4430');rmLeaf(L.at(5,5,19),8);rmLeaf(L.at(2,8,25),5);rmLeaf(L.at(8,3,28),6);},
  vase(L,C){L.legs(1,1,9,9,7,RM_CR);L.box(0,0,7,11,11,2,RM_CR);const [x,y]=L.at(5,5,9),F=bqVase();bqBlooms(x,y+8,F);
    [3,4,5,6,6,6,6,5,5,4].forEach((w,j)=>{const b=y-12+j;R(x-w,b,2*w+1,1,C[1]);R(x-w,b,2,1,C[3]);R(x+w-1,b,2,1,C[0]);});R(x-4,y-13,9,1,C[2]);
    (BQ_AT[F.length]||[]).forEach(([a,b],i)=>bqBloom(F[i],x+a,y+8+b));},
  lamp(L,C){L.box(0,0,0,8,8,2,RM_CR);L.box(3,3,2,2,2,34,RM_CR);L.box(-1,-1,34,10,10,10,C);},
  rec(L,C){L.box(0,0,0,20,15,16,C);L.front(10,2,1,12,C[0]);L.front(7,8,1,2,'#f6ead2');L.front(13,8,1,2,'#f6ead2');L.box(2,2,16,16,11,3,['#b5aa93','#d9c4a3','#f6ead2']);const [x,y]=L.at(9,7,19);ell(x,y,7,3,'#2a2430');ell(x,y,2,1,recCol());},
  pshelf(L,C){L.box(0,0,0,2,11,34,C);const pot=(a,z,k)=>L.box(a,3,z,5,5,4,RM_COL[k]);
    [1,16,31].forEach((z,i)=>{L.box(2,0,z,24,11,2,C);if(i===0){pot(5,z+2,'red');rmLeaf(L.at(7,5,z+9),4);pot(17,z+2,'blue');rmLeaf(L.at(19,5,z+10),4);}
      if(i===1){pot(11,z+2,'sun');rmLeaf(L.at(13,5,z+9),4);}if(i===2){pot(5,z+2,'pink');rmLeaf(L.at(7,5,z+11),6);pot(18,z+2,'mint');rmLeaf(L.at(20,5,z+10),4);}});L.box(26,0,0,2,11,34,C);},
  tank(L,C){L.box(0,0,0,22,12,12,C);L.front(11,2,1,8,C[0]);L.front(8,6,1,2,C[0]);L.front(14,6,1,2,C[0]);
    L.box(0,0,12,22,12,17,['#6fa6e3','#9fc4ef','#a8e0da']);L.box(0,0,12,22,12,2,['#dfa868','#f2d16b','#f2d16b']);L.front(4,14,1,8,'#4f9e43');L.front(5,16,1,3,'#7dc46c');L.front(18,14,1,6,'#4f9e43');L.front(2,25,18,1,'#ffffff');L.box(0,0,29,22,12,2,C);},
  bean(L,C){const [x,y]=L.at(8,8,0);ell(x,y-5,15,9,C[0]);ell(x,y-8,14,8,C[1]);ell(x-1,y-12,11,6,C[2]);ell(x-3,y-14,5,2,C[3]);},
  teddy(L,C){const [x,y]=L.at(5,6,0);disc(x,y-6,6,C[1]);disc(x,y-5,3,C[3]);disc(x-6,y-2,3,C[0]);disc(x+6,y-2,3,C[0]);disc(x-5,y-21,2,C[0]);disc(x+5,y-21,2,C[0]);disc(x,y-16,6,C[1]);disc(x,y-14,2,C[3]);R(x-3,y-18,1,2,'#2a2430');R(x+3,y-18,1,2,'#2a2430');R(x-1,y-15,2,1,'#2a2430');R(x-2,y-10,2,2,'#e8506c');R(x+1,y-10,2,2,'#e8506c');}
};
/* sprites: drawn once per piece, turn and colour, with a thin outline; the back corner of the piece sits at (RM_SX, RM_SY) */
const RM_SX=64,RM_SY=84,rmSprites={};
let rmBookN=0,rmBookM=null;
function rmSprite(id,r,extra){let k=id+r+(id==='stool'?rmColKey('desk')==='pink'?'sun':'pink':rmColKey(id))+(extra||'');
  if(id==='shelf'){const m=shelfBooks();if(m!==rmBookM){rmBookM=m;rmBookN++;}k+=rmBookN+rmCrops().join();}k+=rmShape(id);if(id==='rec')k+=recCol();if(id==='vase')k+=bqVase().join();
  if(rmSprites[k])return rmSprites[k];
  const it=RM_IT[id]||{d:12},C=id==='stool'?RM_COL[rmColKey('desk')==='pink'?'sun':'pink']:RM_COL[rmColKey(id)],a=rmCv(128,146),x=a.getContext('2d',{willReadFrequently:true});rmInto(x,RM_SX,RM_SY,()=>(rmShape(id)?RM_SHAPE[id][rmShape(id)]:RM_DRAW[id]).call(RM_DRAW,rmPen(r,it.d),C,extra));
  const lk=rmColKey(id==='stool'?'desk':id),line=lk==='night'&&id!=='bed'&&id!=='stool'?'#7a90c2':lk==='walnut'?'#2a2430':'#8a5a36',sil=c=>{const m=rmCv(128,146),z=m.getContext('2d');z.drawImage(a,0,0);z.globalCompositeOperation='source-in';z.fillStyle=c;z.fillRect(0,0,128,146);return m;};
  const o=rmCv(128,146),y=o.getContext('2d',{willReadFrequently:true}),m=sil(line);[[-1,0],[1,0],[0,-1],[0,1]].forEach(([p,q])=>y.drawImage(m,p,q));y.drawImage(a,0,0);
  const D=y.getImageData(0,0,128,146).data,on=new Uint8Array(128*146);let x0=128,y0=146,x1=0,y1=0;for(let j=0;j<146;j++)for(let i=0;i<128;i++)if(D[(j*128+i)*4+3]>99){on[j*128+i]=1;x0=Math.min(x0,i);x1=Math.max(x1,i);y0=Math.min(y0,j);y1=Math.max(y1,j);}
  /* the white rim of the piece you picked */
  const w=sil('#ffffff'),ring=rmCv(128,146),q=ring.getContext('2d');for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)if(Math.abs(i)+Math.abs(j)<=3)q.drawImage(w,i,j);
  const n=Object.keys(rmSprites);if(n.length>160)n.slice(0,80).forEach(z=>delete rmSprites[z]);
  return rmSprites[k]={cv:o,ring,on,box:[x0,y0,x1+1,y1+1]};}
/* the wall pictures, drawn flat and then put on the wall */
function rmWinFlat(nt){const c=rmCv(40,40);rmInto(c.getContext('2d'),0,0,()=>{const C=RM_COL[rmColKey('win')],w=winterOn();
  R(4,4,32,34,'#d9c4a3');R(5,5,30,32,'#fffdf7');R(7,7,26,26,mix('#9fc4ef','#221a42',nt));
  if(nt>.4){[[10,10],[15,15],[27,9],[30,18],[11,21]].forEach(([a,b])=>R(a,b,1,1,'#ffffff'));disc(24,14,2,'#f6ead2');}else{R(9,11,8,3,'#ffffff');R(11,9,4,2,'#ffffff');R(23,17,7,3,'#ffffff');}
  R(7,26,26,7,w?mix('#ffffff','#8fa0d6',nt):mix('#8fd17c','#1f5a2e',nt));R(7,25,26,1,w?mix('#eef3f2','#9fc4ef',nt):mix('#b8e0a8','#2f7a3a',nt));
  if(w)[[13],[26]].forEach(([a])=>{R(a,18,1,1,'#ffffff');for(let i=0;i<4;i++){R(a-i,19+i*2,i*2+1,2,mix('#2f7a3a','#10241a',nt));R(a-i,19+i*2,i+1,1,mix('#ffffff','#8fa0d6',nt));}});
  R(19,7,2,26,'#fffdf7');R(7,19,26,2,'#fffdf7');R(2,36,36,2,'#fffdf7');R(2,38,36,1,'#d9c4a3');
  R(0,1,40,2,'#8a5a36');for(const x of [1,31])for(let i=0;i<8;i++)R(x+i,3,1,33-(x===1?i:7-i>4?0:0),i%3===1?C[1]:C[2]);});return c;}
function rmPinFlat(t){const c=rmCv(32,22);rmInto(c.getContext('2d'),0,0,()=>{X.translate(-79,-8);drawPinboard(t);});return c;}
let rmPosterCv=null;
const rmPosterFlat=()=>rmPosterCv||(rmPosterCv=(()=>{const c=rmCv(20,24);rmInto(c.getContext('2d'),0,0,()=>{X.translate(-60,-7);drawPoster();});return c;})());
const rmWallFlat=(id,nt,t)=>id==='win'?rmWinFlat(nt):id==='pin'?rmPinFlat(t):id==='photo'?rmPhotoFlat():rmPosterFlat();
/* the rug lies flat */
function rmRug(p,C,k){if(rmShape('rug')){rmRugShape(p,C,k,rmShape('rug'));return;}const [u,v,r]=p,[du,dv]=(r?[36,48]:[48,36]).map(a=>Math.round(a*(k||1)));rmTop(u,v,0,du,dv,C[1]);rmTop(u+2,v+2,0,du-4,dv-4,C[2]);rmTop(u+6,v+6,0,du-12,dv-12,C[3]);rmTop(u+8,v+8,0,du-16,dv-16,C[2]);}
/* what the catalogue, the bar and the "Stored" row show */
function rmSticker(id){let c;
  if(id==='poster'){c=rmCv(20,24);c.getContext('2d').drawImage(rmPosterFlat(),0,0);return c;}
  if(id==='rug'){c=rmCv(58,30);rmInto(c.getContext('2d'),26,1,()=>{const C=RM_COL.mint;rmTop(0,0,0,30,26,C[1]);rmTop(2,2,0,26,22,C[2]);rmTop(5,5,0,20,16,C[3]);rmTop(7,7,0,16,12,C[2]);});return c;}
  const s=rmSprite(id,0),b=s.box;c=rmCv(b[2]-b[0],b[3]-b[1]);c.getContext('2d').drawImage(s.cv,-b[0],-b[1]);return c;}

/* ---------- where everything stands ---------- */
const rmDim=(id,r)=>{const it=RM_IT[id],q=id==='plant'&&xmasOn()?[20,20]:[it.w,it.d];return r?[q[1],q[0]]:q;};   /* in the Christmas weeks the tree stands where the plant does */
const rmBody=(id,p)=>{const [a,b]=rmDim(id,p[2]);return [p[0],p[1],p[0]+a,p[1]+b];};
const rmChair=p=>p[2]?[p[0]+20,p[1]+11,p[0]+32,p[1]+23]:[p[0]+11,p[1]+20,p[0]+23,p[1]+32];
const rmFeet=(id,p)=>id==='desk'?[rmBody(id,p),rmChair(p)]:[rmBody(id,p)];
const rmOver=(a,b)=>a[0]<b[2]&&a[2]>b[0]&&a[1]<b[3]&&a[3]>b[1];
const RM_DOOR=[90,90,RM_N+9,RM_N+9];
function rmFits(id,p,L){if(id==='rug')return true;
  return rmFeet(id,p).every(f=>f[0]>=1&&f[1]>=1&&f[2]<=RM_N-1&&f[3]<=RM_N-1&&!rmOver(f,RM_DOOR)&&!RM_STAND.some(o=>o!==id&&L[o]&&rmFeet(o,L[o]).some(q=>rmOver(f,q))));}
const rmInside=(id,p)=>{const [a,b]=rmDim(id,p[2]);return [Math.round(clamp(p[0],1,RM_N-1-a)),Math.round(clamp(p[1],1,RM_N-1-b)),p[2]];};
function rmNear(id,p,L){p=rmInside(id,p);if(rmFits(id,p,L))return p;let best=null,bd=1e9;const [a,b]=rmDim(id,p[2]);
  for(let u=1;u<=RM_N-1-a;u+=2)for(let v=1;v<=RM_N-1-b;v+=2){const d=(u-p[0])**2+(v-p[1])**2;if(d<bd&&rmFits(id,[u,v,p[2]],L)){bd=d;best=[u,v,p[2]];}}return best;}
/* the whole room, worked out once per change: places, what blocks the way, where you stand to use a thing */
let rmMemo=null;
function rmLay(){const own=RM_IDS.filter(rmHere),P=rmOf().p||{},k=JSON.stringify([own,P,xmasOn(),rmTry]);if(rmMemo&&rmMemo.k===k)return rmMemo;
  const L={},M={k,L,spot:{}};
  /* what you placed yourself keeps its place, everything else finds one round it */
  own.slice().sort((a,b)=>(P[b]?1:0)-(P[a]?1:0)).forEach(id=>{const it=RM_IT[id],w=rmTry&&rmTry.id===id?rmTry.p:P[id]||it.at;
    if(it.wall)L[id]=[clamp(w[0],1,RM_N-1-it.w),clamp(w[1],25,RM_WH-2-it.h),w[2]];else L[id]=rmNear(id,w,L)||rmNear(id,[w[0],w[1],1-w[2]],L)||rmInside(id,w);});
  M.solid=RM_STAND.filter(id=>L[id]).map(id=>rmBody(id,L[id]));rmMemo=M;
  own.forEach(id=>{const p=L[id],it=RM_IT[id];let q;
    if(it.wall)q=p[2]?[8,p[0]+it.w/2]:[p[0]+it.w/2,8];
    else if(id==='desk'){const c=rmChair(p);M.spot[id]=rmXY((c[0]+c[2])/2,(c[1]+c[3])/2);return;}
    else{const [a,b]=rmDim(id,p[2]);q=p[2]?[p[0]+a+7,p[1]+b/2]:[p[0]+a/2,p[1]+b+7];}
    let best=q,bd=1e9;for(let u=6;u<RM_N-4;u+=2)for(let v=6;v<RM_N-4;v+=2){const d=(u-q[0])**2+(v-q[1])**2;if(d<bd&&!rmSolid(u,v,3)){bd=d;best=[u,v];}}M.spot[id]=rmXY(...best);});
  return M;}
const rmAt=id=>rmLay().L[id];
const rmSpot=id=>rmLay().spot[id]||[RM_CX,170];
function rmSolid(u,v,m){m=m||1;return u<4||v<4||u>RM_N-3||v>RM_N-3||rmLay().solid.some(b=>u>b[0]-m&&u<b[2]+m&&v>b[1]-m&&v<b[3]+m);}
function rmBlocked(x,y){if(y>184&&Math.abs(x-RM_CX)<10&&y<212)return false;const [u,v]=rmUV(x,y);return rmSolid(u,v);}
/* walking round the furniture: a search over the floor, then only the corners of the way */
let rmWay=null;
function rmGo(x,y,cb){if(jumpWay(x,y,cb))return;const G=3,n=Math.floor(RM_N/G),free=[],c2=i=>[(i%n)*G+1.5,Math.floor(i/n)*G+1.5],[au,av0]=rmUV(av.x,av.y),[tu,tv]=rmUV(x,y);
  for(let i=0;i<n*n;i++)free[i]=!rmSolid(...c2(i));
  let s=-1,sd=1e9;for(let i=0;i<n*n;i++)if(free[i]){const [u,v]=c2(i),d=(u-au)**2+(v-av0)**2;if(d<sd){sd=d;s=i;}}
  if(s<0){av.target={x,y,onArrive:cb};return;}
  const from=new Int32Array(n*n).fill(-2),q=[s];from[s]=-1;let best=s,bd=1e9;
  for(let h=0;h<q.length;h++){const i=q[h],a=i%n,b=Math.floor(i/n),[u,v]=c2(i),d=(u-tu)**2+(v-tv)**2;if(d<bd){bd=d;best=i;}
    for(const [p,r] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const c=a+p,e=b+r,j=e*n+c;if(c<0||e<0||c>=n||e>=n||from[j]!==-2||!free[j]||p&&r&&(!free[b*n+c]||!free[e*n+a]))continue;from[j]=i;q.push(j);}}
  let W=[];for(let i=best;i>=0;i=from[i])W.unshift(c2(i));
  if(bd<=9&&!rmSolid(tu,tv))W.push([tu,tv]);
  const clear=(a,b)=>{const d=Math.hypot(b[0]-a[0],b[1]-a[1]),m=Math.ceil(d/2);for(let i=1;i<m;i++)if(rmSolid(a[0]+(b[0]-a[0])*i/m,a[1]+(b[1]-a[1])*i/m,1.5))return false;return true;};
  const S2=[];let p=[au,av0],i=0;while(i<W.length){let j=W.length-1;while(j>i&&!clear(p,W[j]))j--;S2.push(W[j]);p=W[j];i=j+1;}
  const run=av.run,step=k=>{const [a,b]=rmXY(...S2[k]);av.run=run;av.target={x:a,y:b,via:k<S2.length-1,onArrive:k<S2.length-1?()=>step(k+1):cb};};step(0);}
/* arrow keys against a slanted wall: slide along it */
function rmSlide(ux,uy,d){for(const [a,b] of [[.894,.447],[-.894,-.447],[.894,-.447],[-.894,.447]])if(a*ux+b*uy>.3&&!rmBlocked(av.x+a*d,av.y+b*d)){av.x+=a*d;av.y+=b*d;return true;}return false;}

/* ---------- what is under a tap: the front-most piece whose drawing is really there ---------- */
/* back to front: a piece is behind another when it ends before the other one begins, on one of the two axes */
function rmSort(list){const n=list.length,bh=(a,b)=>{const p=a[2]<=b[0]||a[3]<=b[1],q=b[2]<=a[0]||b[3]<=a[1];return p&&!q?1:q&&!p?-1:0;},done=new Uint8Array(n),out=[];
  const mid=o=>o.b[0]+o.b[2]+o.b[1]+o.b[3];list.sort((a,b)=>mid(a)-mid(b));
  const go=(i,dep)=>{if(done[i])return;done[i]=1;if(dep<40)for(let j=0;j<n;j++)if(!done[j]&&bh(list[j].b,list[i].b)>0)go(j,dep+1);out.push(list[i]);};
  for(let i=0;i<n;i++)go(i,0);return out;}
const rmOrder=()=>{const {L}=rmLay();return rmSort(RM_STAND.filter(id=>L[id]).map(id=>({id,b:rmBody(id,L[id])})));};
const rmSprAt=p=>[RM_CX+p[0]-p[1]-RM_SX,RM_CY+Math.floor((p[0]+p[1])/2)-RM_SY];
const rmXmasPlant=id=>id==='plant'&&xmasOn();
function rmBoxOf(id){const p=rmAt(id);if(!p)return [0,0,0,0];const it=RM_IT[id];
  if(it.wall){const x=p[2]?RM_CX-p[0]-it.w:RM_CX+p[0],y=RM_CY+Math.floor(p[0]/2)-p[1]-it.h;return [x,y,x+it.w,y+it.h+Math.floor(it.w/2)];}
  if(id==='rug'||rmXmasPlant(id)){const [a,b]=rmDim(id,p[2]),x=RM_CX+p[0]-p[1],y=RM_CY+(p[0]+p[1])/2;return id==='rug'?[x-b,y,x+a,y+(a+b)/2]:[x-13,y-26,x+13,y+20];}
  const s=rmSprite(id,p[2]),[x,y]=rmSprAt(p);return [x+s.box[0],y+s.box[1],x+s.box[2],y+s.box[3]];}
function rmHit(lx,ly){const {L}=rmLay(),O=rmOrder();
  for(let i=O.length-1;i>=0;i--){const id=O[i].id,p=L[id];if(rmXmasPlant(id)){const b=rmBoxOf(id);if(lx>b[0]&&lx<b[2]&&ly>b[1]&&ly<b[3])return id;continue;}
    const on=(s,q)=>{const [x,y]=rmSprAt(q),a=Math.round(lx-x),b=Math.round(ly-y);for(const [c,d] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]])if(a+c>=0&&a+c<128&&b+d>=0&&b+d<146&&s.on[(b+d)*128+a+c])return true;return false;};
    if(on(rmSprite(id,p[2]),p)||id==='desk'&&on(rmSprite('stool',0),rmChair(p)))return id;}
  for(const id of RM_IDS)if(RM_IT[id].wall&&L[id]){const it=RM_IT[id],p=L[id],o=p[2]?RM_CX-lx:lx-RM_CX,z=RM_CY+o/2-ly;if(o>=p[0]&&o<=p[0]+it.w&&z>=p[1]&&z<=p[1]+it.h)return id;}
  const p=L.rug;if(p){const [a,b]=rmDim('rug',p[2]),[u,v]=rmUV(lx,ly);if(u>p[0]&&u<p[0]+a&&v>p[1]&&v<p[1]+b)return 'rug';}
  return null;}
const rmHobj=id=>HOBJ.find(o=>o.pc===id&&(!o.own||!visiting));
function rmHov(){const id=rmHit(hovMX/S-RX,hovMY/S-RY),o=id&&rmHobj(id);return o&&!rmBarOn?[o]:[];}
function rmOut(){rmGo(RM_CX,194,()=>{av.target={x:RM_CX,y:209};});}   /* over the door mat and down the step */
function rmPointer(lx,ly){
  if(rmBarOn){rmTapDeco(lx,ly);return;}
  if(gpHeartTap(lx,ly))return;   /* Office Crush (10-places.js) */
  if(bowlAt(lx,ly)){rmGo(BOWL.x-10,BOWL.y+2,fillBowl);return;}
  if(shibaAt(lx,ly)){rmGo(shiba.x+(av.x<shiba.x?-14:14),shiba.y+1,petShiba);return;}
  if(rmMochiAt(lx,ly)&&!livePeers().some(p=>p.scene==='house'&&!p.hr&&Math.hypot(p.x-lx,p.y-12-ly)<12)){rmMochiPet();return;}
  if(ly>188&&Math.abs(lx-RM_CX)<16){rmOut();return;}
  const id=rmHit(lx,ly),o=id&&rmHobj(id);
  if(!visiting&&deskSit&&id==='desk'){if(foRun())openFocus();else openDash();return;}   /* already sitting: the card, and you stay seated */
  if(rmSeatOn()&&id===RM_SEATS[rmSeat][0]){rmSit(id);return;}   /* a tap on your seat: up again */
  if(o){rmGo(o.x,o.y,o.act);return;}
  rmGo(lx,ly);}

/* ---------- beds, desk, bowl: places others ask for ---------- */
function rmPillow(i,n){const p=rmAt('bed'),k=n>1?(i?7:-7):0,a=16+k,b=10,[x,y]=p[2]?rmXY(p[0]+b,p[1]+a):rmXY(p[0]+a,p[1]+b);return [Math.round(x),Math.round(y)-17];}
function rmRugMid(){const p=rmAt('rug'),[a,b]=rmDim('rug',p[2]);return rmXY(p[0]+a/2,p[1]+b/2);}

/* ---------- the picture ---------- */
let rmBaseM=null,rmLightM=null;
function rmBase(nt){const R0=rmOf(),{L,k}=rmLay(),hid=hfDrag&&hfDrag.moved?hfDrag.id:'',q=Math.round(nt*5)/5,key=[k,R0.w,R0.f,rmColKey('rug'),rmShape('rug'),rmColKey('win'),L.photo?JSON.stringify(rmPals()):'',q,winterOn(),hid].join('|');
  if(rmBaseM&&rmBaseM.key===key)return rmBaseM.cv;const W0=rmPick(RM_WALLS,R0.w),F=rmPick(RM_FLOORS,R0.f),N=RM_N,H0=RM_WH,cv=rmCv(240,236);
  rmInto(cv.getContext('2d'),RM_CX+14,RM_CY+8,()=>{const e=W0.e;
    rmBox(-5,-5,-9,N+10,N+10,9,[shade(e,-.3),shade(e,-.12),shade(e,.1)]);
    rmBox(N-5,N-5,-9,14,14,5,[shade(e,-.3),shade(e,-.12),shade(e,.25)]);   /* the step outside */
    for(let y=0;y<N;y++)for(let x=-2*Math.min(y,N-1-y)-2;x<=2*Math.min(y,N-1-y)+1;x++){const u=Math.floor(y+x/2+.25),v=Math.floor(y-x/2+.25);if(u>=0&&v>=0&&u<N&&v<N)rmP(rmX+x,rmY+y,1,1,F.f(u,v));}
    for(const sd of [0,1])for(let o=0;o<N;o++){const x=sd?rmX-o-1:rmX+o,y=rmY+Math.floor(o/2);let c0=null,z0=0;const col=z=>{const c=z<2?W0.q:z<22?(o%16>=5&&o%16<15&&z>4&&z<19?W0.q:W0.p):z<24?W0.l:W0.f(o,z-24)||W0.w;return sd?shade(c,-.07):c;};
      for(let z=0;z<=H0;z++){const c=z<H0?col(z):null;if(c!==c0){if(c0)rmP(x,y-z,1,z-z0,c0);c0=c;z0=z;}}}
    /* the cut edges of the walls */
    for(let o=0;o<N;o++)rmP(rmX-o-1,rmY+Math.floor(o/2)-H0-1,1,1,shade(e,.18));
    rmTop(-5,-5,H0,N+5,5,shade(e,.18));rmTop(-5,0,H0,5,N,shade(e,.18));rmU(0,N,-9,5,0,e);
    for(let i=0;i<5;i++){rmP(rmX-N-1-i,rmY+Math.floor((N-i)/2)-H0-1,1,H0+2,shade(e,-.12));rmP(rmX+N+i,rmY+Math.floor((N-1-i)/2)-H0,1,H0+2,shade(e,-.3));}
    if(L.rug&&hid!=='rug')rmRug(L.rug,RM_COL[rmColKey('rug')]);
    rmTop(N-17,N-17,0,14,14,'#b97a8c');rmTop(N-15,N-15,0,10,10,'#f4a7b9');   /* the door mat */
    rmK.globalAlpha=.16;RM_STAND.forEach(id=>{if(L[id]&&id!==hid)rmFeet(id,L[id]).forEach(f=>rmTop(f[0],f[1],0,f[2]-f[0]+2,f[3]-f[1]+2,'#2a2430'));});rmK.globalAlpha=1;
    ['win','poster','photo'].forEach(id=>{const p=L[id];if(p&&id!==hid)rmShear(rmWallFlat(id,q,0),p[2],p[2]?0:p[0],p[2]?p[0]:0,p[1]);});});
  rmBaseM={key,cv};return cv;}
/* evening: the room in a warm dusk (Sisi, 26 Dec 2026: warm, never blue), with whole-pixel pools of lamp light (one picture, multiplied over the room) */
function rmLight(nt,base){const {L,k}=rmLay(),q=Math.round(nt*5)/5,key=k+q+(hfDrag&&hfDrag.moved?[hfDrag.id,...hfDrag.p].join():'')+rmOf().w;if(rmLightM&&rmLightM.key===key)return rmLightM.cv;
  const cv=rmCv(240,236),x=cv.getContext('2d');const cool=mix('#ffffff','#d9c4a3',q),warm=mix('#ffffff','#fffdf7',q);x.fillStyle=cool;x.fillRect(0,0,240,236);
  const lamps=[];['night','lamp'].forEach(id=>{const p=hfDrag&&hfDrag.moved&&hfDrag.id===id?hfDrag.p:L[id];if(p)lamps.push([p[0]+(id==='night'?6:4),p[1]+(id==='night'?6:4),id==='night'?22:39]);});if(xmasOn()&&L.plant)lamps.push([L.plant[0]+10,L.plant[1]+10,14]);
  rmInto(x,0,0,()=>[[50,.3],[38,.62],[25,1]].forEach(([r,a])=>lamps.forEach(([u,v,z])=>{const [lx,ly]=rmXY(u,v),c=mix(cool,warm,a);disc(Math.round(lx)+14,Math.round(ly)+8-z,r,c);ell(Math.round(lx)+14,Math.round(ly)+8,Math.round(r*1.15),Math.round(r*.58),c);})));
  x.globalCompositeOperation='destination-in';x.drawImage(base,0,0);rmLightM={key,cv};return cv;}
/* fairy lights along both walls in the Christmas weeks */
function rmFairy(t){for(const sd of [0,1])for(let o=0;o<RM_N;o++){const x=sd?RM_CX-o-1:RM_CX+o,y=RM_CY+Math.floor(o/2)-RM_WH+3+Math.round(Math.sin(Math.PI*((o%36)/36))*5);R(x,y,1,1,'#2f7a3a');
  if(o%9===4){const i=Math.floor(o/9)+sd*3;R(x,y+1,2,2,(Math.floor(t*2)+i)%3?XL[i%XL.length]:shade(XL[i%XL.length],-.4));}}}
function rmPeople(t){const L=[],box=(x,y)=>{const [u,v]=rmUV(x,y);return [u-2,v-2,u+2,v+2];},frm=(p,r)=>p.moving?(r?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+(p.x||0))%4]):0;
  const sit=(look,busy)=>({b:rmChair(rmAt('desk')),d:()=>{rmChairDraw();const [x,y]=rmSpot('desk'),bob=busy&&Math.sin(t*2.2)>.55?1:0;g.save();g.beginPath();g.rect(x-14,y-60,28,48);g.clip();drawAvatar(g,x,y-8+bob,look,{back:true,frame:0,shadow:false,blink:false,t});g.restore();}});
  const at=!visiting&&deskSit?sit(meLook(),foRunning()):null,host=livePeers().find(p=>p.scene==='house'&&!p.hr&&p.dk);
  L.push(at||(host?sit(host.look,!!(host.fo&&host.fo[0])):{b:rmChair(rmAt('desk')),d:rmChairDraw}));
  if(!deskSit&&!napping&&!rmSeatOn()){const rn=av.run&&av.moving,fr=frm({moving:av.moving,x:0},rn);L.push({b:box(av.x,av.y),d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink:(t%4)<.12,t,run:rn})});}
  if(shibaHere()){L.push({b:box(BOWL.x,BOWL.y),d:drawBowl},{b:box(shiba.x,shiba.y),d:()=>drawShiba(t)});}
  if(rmMochi()){const [x,y]=rmMochiXY(),b=box(x,y);L.push({b:[b[0]-5,b[1]-5,b[2]+3,b[3]+3],d:()=>rmMochiDraw(t)});}
  if(hasCat())L.push({b:box(cat.x,cat.y),d:()=>drawCat(t)});
  livePeers().filter(p=>p.scene==='house'&&!p.nap&&!p.dk&&!p.hr&&!(p.rs&&rmAt(RM_SEATS[p.rs-1][0]))).forEach(p=>L.push({b:box(p.x,p.y),d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:frm(p,p.run),back:p.back,blink:((t+p.x)%4)<.12,t})}));
  return L;}
function rmChairDraw(){const p=hfDrag&&hfDrag.moved&&hfDrag.id==='desk'?hfDrag.p:rmAt('desk'),[x,y]=rmSprAt(rmChair(p));g.drawImage(rmSprite('stool',0).cv,x,y-(p===rmAt('desk')?0:3));}
let rmScrCv=null;
/* a piece with everything alive on it: the computer's screen, music notes, the fish, whoever sleeps in the bed */
function rmPiece(id,p,t,up){const s=rmSprite(id,p[2],id==='ward'&&!visiting&&creator.classList.contains('show')?'open':''),[x,y0]=rmSprAt(p),y=y0-(up||0);
  if(rmXmasPlant(id)){const [a,b]=rmXY(p[0]+10,p[1]+10);g.save();g.translate(Math.round(a)-179,Math.round(b)+3-132-(up||0));drawXmasTree(t);g.restore();return;}
  if(rmBarOn&&(rmSel===id||rmTry&&rmTry.id===id))g.drawImage(s.ring,x,y);
  g.drawImage(s.cv,x,y);
  const face=(o,z,w,h,c,b)=>rmInto(g,RM_CX,RM_CY-(up||0),()=>p[2]?rmU(p[0]+b,p[1]+o,z,w,h,c):rmV(p[0]+o,p[1]+b,z,w,h,c));
  if(id==='desk'){if(!rmScrCv)rmScrCv=rmCv(21,12);const sc=deskScreen();
    rmInto(rmScrCv.getContext('2d'),0,0,()=>{X.save();X.translate(-50,-36);if(sc)drawDeskScreen(t,sc);else{R(50,36,21,12,'#22343f');R(53,39,9,1,'#7dc46c');R(53,41,13,1,'#7dc46c');R(53,43,6,1,'#7dc46c');if(Math.floor(t*2)%2)R(53,45,2,1,'#7dc46c');}X.restore();});
    rmInto(g,RM_CX,RM_CY-(up||0),()=>rmShear(rmScrCv,p[2],p[2]?p[0]+9:p[0]+7,p[2]?p[1]+7:p[1]+9,27));}
  if(id==='tank'){const k=(t*.12)%2,a=Math.round((k<1?k:2-k)*14)+3,b=Math.round((((t*.09)+.6)%2<1?((t*.09)+.6)%1:1-((t*.09)+.6)%1)*13)+3;face(a,20,3,2,'#f2a03a',12);face(a+(k<1?-1:3),20,1,2,'#cf7652',12);face(b,17,2,2,'#f4a7b9',12);}
  if(id==='rec'&&typeof Lofi!=='undefined'&&Lofi.on){const [a,b]=p[2]?rmXY(p[0]+7,p[1]+9):rmXY(p[0]+9,p[1]+7);R(Math.round(a+Math.cos(t*6)*5),Math.round(b-19+Math.sin(t*6)*2),1,1,'#fffdf7');
    for(let i=0;i<2;i++){const k=(t*.5+i/2)%1;if(k>.85)continue;const nx=Math.round(a-3+i*8+Math.sin(k*6+i)*2),ny=Math.round(b-28-k*16);R(nx,ny,1,3,'#2a2430');R(nx-2,ny+2,2,2,'#2a2430');R(nx,ny,2,1,'#2a2430');}}
  if((id==='sofa'||id==='bean')&&!up)rmSitDraw(id,t);
  if(id==='bed'&&!up)rmSleepDraw(p,t);}
function renderRoom(t){
  setTimeout(()=>{const bs=bedSleepers();placeTags(livePeers().filter(p=>p.scene==='house'&&!p.hr).map(p=>{const z=p.nap&&bs.find(b=>b.id===p.id);return z?Object.assign({},p,{x:z.x,y:z.y-6}):p.dk?Object.assign({},p,{x:DESK.x,y:DESK.y-14}):p.rs&&rmSeatXY(p.rs-1)?Object.assign({},p,{x:rmSeatXY(p.rs-1)[0],y:rmSeatXY(p.rs-1)[1]}):p;}),(x,y)=>[(RX+x)*S,(RY+y)*S]);},0);
  const nt=skyState().night,D=hfDrag&&hfDrag.moved?hfDrag:null,{L}=rmLay();
  roomOrigin();rmBackdrop(nt,t);deskSpot();g.save();g.translate(RX,RY);
  const base=rmBase(nt);g.drawImage(base,-14,-8);
  const wall=(id,p)=>rmInto(g,RM_CX,RM_CY,()=>{const f=rmWallFlat(id,nt,t),o=id==='pin'?1:0;rmShear(f,p[2],p[2]?0:p[0]-o,p[2]?p[0]-(o?3:0):0,p[1]-o);});
  if(L.pin&&!(D&&D.id==='pin'))wall('pin',L.pin);
  if(L.win&&winterOn()&&!(D&&D.id==='win')){const p=L.win;for(let i=0;i<7;i++){const o=8+(i*7+Math.floor(t*2+i))%24,z=32-(Math.floor(t*7)+i*5)%22;if(o!==19&&o!==20&&z!==19&&z!==20)rmInto(g,RM_CX,RM_CY,()=>p[2]?rmU(0,p[0]+o,p[1]+z,1,1,'#ffffff'):rmV(p[0]+o,0,p[1]+z,1,1,'#ffffff'));}}
  if(xmasOn())rmFairy(t);
  if(rmBarOn&&!D&&L[rmSel]&&(RM_IT[rmSel].wall||rmSel==='rug'))rmFrame(rmSel,L[rmSel],'#ffffff');
  if(D&&RM_IT[D.id].wall)wall(D.id,D.p);
  if(D&&D.id==='rug')rmInto(g,RM_CX,RM_CY,()=>rmRug(D.p,RM_COL[rmColKey('rug')]));
  if(D&&!RM_IT[D.id].wall&&!binEl.classList.contains('hot')){const q=rmNear(D.id,D.p,L);if(q)rmFrame(D.id,q,'#4f9e43');}
  const list=RM_STAND.filter(id=>L[id]).map(id=>{const p=D&&D.id===id?D.p:L[id];return {b:rmBody(id,p),d:()=>{if(D&&D.id===id&&binEl.classList.contains('hot'))return;rmPiece(id,p,t,D&&D.id===id?3:0);}};});
  rmSort(list.concat(rmPeople(t))).forEach(o=>o.d());
  if(nt>0){g.globalCompositeOperation='multiply';g.drawImage(rmLight(nt,base),-14,-8);g.globalCompositeOperation='source-over';}
  gpHeart(t);   /* Office Crush (10-places.js) */
  rmPluses();
  if(napping&&napT>0){g.globalAlpha=napT*.3;R(-RX-4,-RY-4,W+8,H+8,'#1d1932');g.globalAlpha=1;}
  parts.forEach(q=>{if(q.kind==='z'){const x=Math.round(q.x),y=Math.round(q.y);g.globalAlpha=1-q.age/q.life;R(x,y,3,1,'#ffffff');R(x+1,y+1,1,1,'#ffffff');R(x,y+2,3,1,'#ffffff');g.globalAlpha=1;}});
  g.restore();}
/* a dashed outline on the floor or the wall: where it lands, or what you picked */
function rmFrame(id,p,c){const it=RM_IT[id];rmInto(g,RM_CX,RM_CY,()=>{
  if(it.wall){const [a,z,r]=p,q=(o,zz,w,h)=>{for(let i=0;i<w;i++)if(h>1?1:i%4<3)(r?rmU(0,a+o+i,z+zz,1,h,c):rmV(a+o+i,0,z+zz,1,h,c));};q(-2,-2,it.w+4,1);q(-2,it.h+1,it.w+4,1);q(-2,-1,1,it.h+2);q(it.w+1,-1,1,it.h+2);return;}
  rmFeet(id,p).forEach(f=>{const du=f[2]-f[0],dv=f[3]-f[1];if(c!=='#ffffff'){g.globalAlpha=.35;rmTop(f[0],f[1],0,du,dv,'#8fd17c');g.globalAlpha=1;}
    for(let i=0;i<du;i++)if(i%6<4){rmV(f[0]+i,f[1],0,1,1,c);rmV(f[0]+i,f[3],0,1,1,c);}for(let i=0;i<dv;i++)if(i%6<4){rmU(f[0],f[1]+i,0,1,1,c);rmU(f[2],f[1]+i,0,1,1,c);}});});}

/* ---------- drag and drop (Sisi, 15 Dec 2026: "alles soll ziehbar sein"): press on anything in your own room and drag it. Near a
   wall it turns its back to that wall by itself. A dashed footprint shows where it lands; bought things can go into the Store box. ---------- */
let hfDrag=null;   /* {pid,cx,cy,id,p,moved,...} */
function hfDragDown(e){if(scene!=='house'||hroom!==0||visiting||!e.isPrimary)return false;
  const lx=e.clientX/S-RX,ly=e.clientY/S-RY;if(!rmBarOn&&!deskSit&&!napping&&!rmSeatOn()&&Math.hypot(lx-av.x,(ly-av.y+10)*.8)<7||shibaAt(lx,ly))return false;   /* tapping yourself or the dog stays that */
  const id=rmHit(lx,ly);if(!id)return false;const p=rmAt(id).slice(),it=RM_IT[id];
  hfDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,id,p,moved:false};
  if(it.wall){const o=p[2]?RM_CX-lx:lx-RM_CX;hfDrag.go=o-p[0];hfDrag.gz=RM_CY+o/2-ly-p[1];}
  else{const [a,b]=rmDim(id,p[2]);hfDrag.m=[p[0]+a/2,p[1]+b/2];}
  try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
function rmDragTo(d,e){const lx=e.clientX/S-RX,ly=e.clientY/S-RY,it=RM_IT[d.id];
  if(it.wall){const r=lx<RM_CX?1:0,o=Math.abs(lx-RM_CX),q=[Math.round(clamp(o-(r===d.p[2]?d.go:it.w/2),2,RM_N-2-it.w)),Math.round(clamp(RM_CY+o/2-ly-d.gz,26,RM_WH-4-it.h)),r],{L}=rmLay();
    if(!RM_IDS.some(k=>k!==d.id&&RM_IT[k].wall&&L[k]&&L[k][2]===r&&rmOver([q[0],q[1],q[0]+it.w,q[1]+it.h],[L[k][0]-1,L[k][1]-1,L[k][0]+RM_IT[k].w+1,L[k][1]+RM_IT[k].h+1])))d.p=q;return;}
  const x=(e.clientX-d.cx)/S,y=(e.clientY-d.cy)/S,u=clamp(d.m[0]+y+x/2,0,RM_N),v=clamp(d.m[1]+y-x/2,0,RM_N);let r=d.p[2];
  if(it.w!==it.d&&d.id!=='rug'){const [a,b]=rmDim(d.id,r),lu=u-Math.min(a,b)/2,lv=v-Math.min(a,b)/2;if(lu<7&&lu<lv)r=1;else if(lv<7&&lv<lu)r=0;}
  const [a,b]=rmDim(d.id,r);d.p=rmInside(d.id,[u-a/2,v-b/2,r]);if(d.p[0]<5)d.p[0]=1;if(d.p[1]<5)d.p[1]=1;}
cvs.addEventListener('pointermove',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;
  if(!d.moved){if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<8)return;d.moved=true;d.lp=d.p;av.target=null;if(deskSit)standDesk();rmSeat=null;napping=false;napT=0;rmTry=null;if(rmBarOn)rmSel=d.id;try{Sfx.lift();}catch(er){}buzzNow('tap');}
  rmDragTo(d,e);if(RM_IT[d.id].s||d.id==='rug'&&hereOwns('rug'))binShow(true,e);
  if(Math.abs(d.p[0]-d.lp[0])+Math.abs(d.p[1]-d.lp[1])>=10){d.lp=d.p;try{Sfx.tick(.2);}catch(er){}}});
cvs.addEventListener('pointerup',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;
  if(!d.moved){gardenDown(e);return;}   /* no drag: an ordinary tap */
  const inBin=!binEl.hidden&&binOver(e);binShow(false);
  if(inBin){rmStow(d.id);return;}
  const p=RM_IT[d.id].wall?d.p:rmNear(d.id,d.p,rmLay().L);if(!p){try{Sfx.tick(.6);}catch(er){}return;}
  rmPut(d.id,p);try{Sfx.drop();}catch(er){}buzz('drop');if(rmBarOn)rmPaint();});
cvs.addEventListener('pointercancel',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;binShow(false);});
function rmPut(id,p){const w=wallet();w.rm=w.rm||{};w.rm.z=3;w.rm.p=w.rm.p||{};w.rm.p[id]=p;saveWallet();
  if(rmBlocked(av.x,av.y)){const [u,v]=rmUV(av.x,av.y);let b=null,bd=1e9;for(let a=6;a<RM_N-4;a+=2)for(let c=6;c<RM_N-4;c+=2){const d=(a-u)**2+(c-v)**2;if(d<bd&&!rmSolid(a,c,2)){bd=d;b=[a,c];}}if(b)[av.x,av.y]=rmXY(...b);}}   /* never stuck inside it */

/* ---------- decorating: choose, don't push (Sisi, 27 Dec 2026: "nicht so friemelig auf handy display") ----------
   The paint roller opens one tray at the bottom, the whole room stands above it. What you tap is what the tray shows, big enough
   for a thumb: the whole room (looks), the walls, the floor, a piece in all its colours, or a free spot (the plus on the floor)
   with what fits there. The arrows go on to the next one, so nothing small has to be hit. Dragging works as always.
   rmSel: 'look', 'wall', 'floor', a piece's id, or a spot '+u_v'. */
let rmBarOn=false,rmSel='look',rmTry=null,rmWas=null;   /* rmTry: a thing you don't own yet, standing there to look at {id,p}; rmWas: the room before the first look (Undo) */
const rmBar=document.createElement('div');rmBar.id='rmBar';rmBar.hidden=true;document.body.appendChild(rmBar);
const rmWide=()=>innerWidth>=1180;
/* a whole look: a = bed, sofa; b = rug, curtains, pots; wood = everything of wood */
const rmDress=(a,b,wood)=>{const c={bed:a,sofa:a,rug:b,win:b,plant:b,bean:b};['ward','night','shelf','desk','rec','ctab','pshelf','tank'].forEach(id=>c[id]=wood);return c;};
const rmSet6=k=>k?Object.fromEntries(Object.keys(RM_SNAME).map(id=>[id,k])):{};   /* every piece that has shapes in the same one */
const RM_LOOKS=[{n:'Blossom',w:'blossom',f:'oak',c:{...rmDress('pink','pink','cream'),rug:'lilac',ward:'pink',lamp:'pink'}},
  {n:'Forest',w:'forest',f:'walnut',c:{...rmDress('red','sun','oak'),sofa:'green',bean:'green',ward:'green',night:'red',lamp:'red',rug:'oak'}},
  {n:'Ocean',w:'sky',f:'mint',c:{...rmDress('blue','mint','cream'),sofa:'pink',ward:'red',night:'blue',lamp:'lilac',rug:'blue'}},
  {n:'Candy',w:'lilac',f:'candy',c:{...rmDress('pink','pink','cream'),sofa:'mint',ward:'mint',night:'mint',lamp:'red',rug:'red'}},
  {n:'Night',w:'stars',f:'carpet',c:{...rmDress('lilac','lilac','cream'),sofa:'blue',ward:'blue',night:'lilac',lamp:'lilac',rug:'sun'}}];
RM_LOOKS.forEach(q=>q.s=rmSet6(q.n.toLowerCase()));
/* Surprise: colours that go with the wallpaper */
const RM_MIX={blossom:['pink','lilac','mint'],sky:['blue','mint','sun'],mint:['mint','pink','sun'],butter:['sun','red','green'],lilac:['lilac','pink','mint'],forest:['green','sun','red'],stars:['lilac','blue','sun'],brick:['red','sun','blue']};
function rmMix(){const one=L=>L[Math.floor(Math.random()*L.length)],w=one(RM_WALLS.filter(x=>x!==rmPick(RM_WALLS,rmOf().w))).id,a=one(RM_MIX[w]);
  const b=one(RM_MIX[w].filter(x=>x!==a)),k=one(RM_SETS);return {w,f:one(RM_FLOORS).id,c:Object.assign(rmDress(a,b,one(w==='stars'?['cream','night']:['cream','oak','walnut'])),{lamp:b},k?{ward:b,night:a}:{}),s:rmSet6(k)};}
const rmSame=q=>{const R0=rmOf();return rmPick(RM_WALLS,R0.w).id===q.w&&rmPick(RM_FLOORS,R0.f).id===q.f&&JSON.stringify(Object.entries(R0.c||{}).sort())===JSON.stringify(Object.entries(q.c).sort())&&JSON.stringify(Object.entries(R0.s||{}).sort())===JSON.stringify(Object.entries(q.s||{}).sort());};
function rmWear(q,back){const w=wallet(),R0=w.rm=w.rm||{};R0.z=3;if(!back&&!rmWas)rmWas={w:R0.w,f:R0.f,c:R0.c||{},s:R0.s||{}};['w','f'].forEach(k=>{if(q[k])R0[k]=q[k];else delete R0[k];});R0.c=Object.assign({},q.c);R0.s=Object.assign({},q.s);if(back)rmWas=null;
  saveWallet();try{Sfx.pop();}catch(e){}buzz('tap');rmPaint();}
function rmSet(k,v){const w=wallet(),R0=w.rm=w.rm||{};R0.z=3;if(k==='c'||k==='s'){R0[k]=R0[k]||{};if(v)R0[k][rmSel]=v;else delete R0[k][rmSel];}else R0[k]=v;saveWallet();try{Sfx.pop();}catch(e){}buzz('tap');rmPaint();}
/* free spots: the roomiest places on the floor, at most three, far from each other */
function rmSpots(){const M=rmLay();if(M.free&&M.freeT===rmTry)return M.free;const S1=RM_STAND.filter(id=>M.L[id]&&!(rmTry&&rmTry.id===id)).flatMap(id=>rmFeet(id,M.L[id])).concat([RM_DOOR]),C=[],out=[];
  for(let u=11;u<=RM_N-11;u+=3)for(let v=11;v<=RM_N-11;v+=3){const d=Math.min(...S1.map(b=>Math.hypot(Math.max(b[0]-u,0,u-b[2]),Math.max(b[1]-v,0,v-b[3]))));if(d>=9)C.push([Math.min(d,16),u,v]);}
  C.sort((a,b)=>b[0]-a[0]);for(const [,u,v] of C)if(out.length<3&&out.every(q=>Math.hypot(q[0]-u,q[1]-v)>32))out.push([u,v]);
  M.free=out;M.freeT=rmTry;return out;}
const rmSpotKey=q=>'+'+q[0]+'_'+q[1],rmSpotOf=k=>k[0]==='+'?k.slice(1).split('_').map(Number):null;
/* where a thing goes on a free spot: the way round that lands nearest to it */
function rmPlace(id,[u,v]){if(RM_IT[id].wall)return RM_IT[id].at.slice();const {L}=rmLay();let best=null,bd=1e9;
  for(const r of u<v?[1,0]:[0,1]){const [a,b]=rmDim(id,r),q=rmNear(id,[u-a/2,v-b/2,r],L);if(!q)continue;const d=Math.hypot(q[0]+a/2-u,q[1]+b/2-v);if(d<bd-1){bd=d;best=q;}}return best;}
const rmBought=id=>RM_IT[id]&&RM_IT[id].s;
const rmSteps=()=>{const S1=rmSpots().map(rmSpotKey);if(rmSel[0]==='+'&&!S1.includes(rmSel))S1.unshift(rmSel);return ['look','wall','floor',...RM_IDS.filter(id=>id!=='pin'&&rmAt(id)&&!(rmTry&&rmTry.id===id)),...S1];};
function rmHop(d){const L=rmSteps(),i=L.indexOf(rmSel);rmSelect(L[((i<0?0:i)+d+L.length)%L.length]);}
function rmSelect(k){if(k!==rmSel)rmTry=null;rmSel=k;try{Sfx.click();}catch(e){}rmPaint();}
function rmOpen(){if(visiting||scene!=='house'||hroom!==0)return;if(deskSit)standDesk();rmSeat=null;napping=false;napT=0;av.target=null;rmBarOn=true;rmSel='look';rmTry=rmWas=null;document.body.classList.add('rmon');rmBar.hidden=false;setPrompt(null);rmPaint();try{Sfx.paper();}catch(e){}}
function rmShut(){if(!rmBarOn)return;rmBarOn=false;rmTry=rmWas=null;document.body.classList.remove('rmon');rmBar.hidden=true;}
/* a tap while decorating: a plus, the piece under the finger or right beside it, the wall, the floor */
function rmTapDeco(lx,ly){const P=rmSpots().map(q=>[q,rmXY(...q)]).find(([,[x,y]])=>Math.hypot(lx-x,ly-y)<11);if(P){rmSelect(rmSpotKey(P[0]));return;}
  let id=null;for(const r of [0,4,7])for(let i=0;i<(r?8:1)&&!id;i++){const k=rmHit(lx+Math.cos(i*Math.PI/4)*r,ly+Math.sin(i*Math.PI/4)*r);if(k&&k!=='pin'&&(k!=='rug'||!r))id=k;}
  if(id){rmSelect(id);return;}
  const o=Math.abs(lx-RM_CX),z=RM_CY+o/2-ly,[u,v]=rmUV(lx,ly);if(o<RM_N&&z>=0&&z<RM_WH)rmSelect('wall');else if(u>=0&&v>=0&&u<RM_N&&v<RM_N)rmSelect('floor');}
/* ---------- the tray's pictures ---------- */
function rmRollPic(w){const c=rmCv(26,28);rmInto(c.getContext('2d'),0,0,()=>{R(2,0,22,28,'#2a2430');R(1,1,24,26,'#2a2430');for(let o=0;o<22;o++)for(let z=0;z<24;z++)R(2+o,25-z,1,1,w.f(o+1,z)||w.w);R(2,1,22,1,shade(w.w,.35));R(22,1,2,25,shade(w.w,-.2));});return c;}
function rmTilePic(f){const c=rmCv(42,26);rmInto(c.getContext('2d'),0,0,()=>{const N=18,each=(dx,dy,h,col)=>{for(let y=0;y<N;y++)for(let x=-2*Math.min(y,N-1-y)-2;x<=2*Math.min(y,N-1-y)+1;x++){const u=Math.floor(y+x/2+.25),v=Math.floor(y-x/2+.25);if(u>=0&&v>=0&&u<N&&v<N)R(21+x+dx,2+y+dy,1,h,col||f.f(Math.floor(u*4/3),Math.floor(v*4/3)));}};
  each(-1,0,4,'#2a2430');each(1,0,4,'#2a2430');each(0,-1,6,'#2a2430');each(0,0,4,'#8a5a36');each(0,0,1);});return c;}
/* a whole look as a tiny room */
function rmLookPic(q){const c=rmCv(56,57),N=26,Z=26,w=rmPick(RM_WALLS,q.w),f=rmPick(RM_FLOORS,q.f),C=id=>RM_COL[q.c[id]||RM_IT[id].c],dark=q.w==='stars';
  rmInto(c.getContext('2d'),28,29,()=>{for(let i=0;i<N+1;i++){rmP(28+i,29+Math.floor(i/2)-Z-2,1,Z+4,w.e);rmP(27-i,29+Math.floor(i/2)-Z-2,1,Z+4,w.e);}
    rmTop(0,0,-2,N+2,N+2,w.e);rmTop(0,0,-1,N+2,N+2,w.e);
    for(let i=0;i<N;i++)for(let z=0;z<Z;z++){const k=z<8?w.p:z===8?w.l:w.f(i+2,z)||w.w;rmP(28+i,28+Math.floor(i/2)-z,1,1,k);rmP(27-i,28+Math.floor(i/2)-z,1,1,shade(k,-.06));}
    for(let y=0;y<N;y++)for(let x=-2*Math.min(y,N-1-y)-2;x<=2*Math.min(y,N-1-y)+1;x++){const u=Math.floor(y+x/2+.25),v=Math.floor(y-x/2+.25);if(u>=0&&v>=0&&u<N&&v<N)rmP(28+x,29+y,1,1,f.f(Math.floor(u*1.5),Math.floor(v*1.5)));}
    const r=C('rug'),b=C('bed'),k=C('win');rmTop(8,14,0,11,9,r[1]);rmTop(9,15,0,9,7,r[2]);rmBox(2,2,0,8,4,15,dark?[C('ward')[1],C('ward')[2],C('ward')[3]]:C('ward'));
    for(let i=0;i<8;i++)rmP(41+i,28+Math.floor((13+i)/2)-22,1,10,i===0||i===7?k[2]:'#9fc4ef');
    rmBox(14,0,0,8,2,8,RM_COL.cream);rmBox(14,2,0,8,12,3,b);rmTop(14,2,3,8,4,'#fffdf7');});return c;}
/* a piece in a colour, the way round it stands in the room */
function rmColPic(id,k){rmAs=[id,k];try{
  if(id==='win')return rmWinFlat(0);
  if(id==='rug'){const c=rmCv(74,38);rmInto(c.getContext('2d'),rmAt('rug')[2]?40:31,2,()=>{const [a,b]=rmAt('rug')[2]?[29,38]:[38,29];rmTop(-1,-1,0,a+2,b+2,RM_COL[k][0]);rmRug([0,0,rmAt('rug')[2]],RM_COL[k],.8);});return c;}
  if(rmXmasPlant(id)){const c=rmCv(24,28);rmInto(c.getContext('2d'),12,12,()=>{const C=RM_COL[k];rmBox(0,0,0,11,11,10,C);rmV(0,11,8,11,2,C[2]);});return c;}
  const s=rmSprite(id,rmAt(id)[2]),b=s.box,c=rmCv(b[2]-b[0],b[3]-b[1]);c.getContext('2d').drawImage(s.cv,-b[0],-b[1]);return c;}finally{rmAs=null;}}
const RM_TURN=P=>['....bbbb..b..','..bbbbbbbbb..','.bbb....bbb..','.bb....bbbb..','bb...........','bb...........','bb.........bb','bb.........bb','.bb.......bb.','.bbb.....bbb.','..bbbbbbbbb..','....bbbbb....'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='b')P(i+1,j+2,1,1,j<4?'#7fb2e8':'#4b9bd6');}));
const RM_BACK=P=>['....bb.......','..bbbb.......','bbbbbbbbbb...','bbbbbbbbbbb..','..bbbb...bbb.','....bb....bb.','..........bb.','.........bbb.','...bbbbbbbb..','...bbbbbbb...'].forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='b')P(i+2,j+4,1,1,j<4?'#7fb2e8':'#4b9bd6');}));
const RM_DICE=P=>{P(2,2,14,14,'#fffdf7');P(2,14,14,2,'#cfd6da');P(14,3,2,11,'#eef3f2');[[4,4],[11,4],[8,8],[4,11],[11,11]].forEach(([x,y])=>P(x,y,2,2,'#e8506c'));};
const RM_ARROW=['.....kk','...kkbk','.kkbbbk','kbbbbbk','.kkbbbk','...kkbk','.....kk'],RM_TICK=['........kk.','.......kggk','......kggk.','.kk..kggk..','kggkkggk...','.kgggggk...','..kgggk....','...kkk.....'];
const rmMap=(rows,flip)=>{const c=rmCv(rows[0].length,rows.length),x=c.getContext('2d');rows.forEach((r,j)=>[...(flip?[...r].reverse().join(''):r)].forEach((k,i)=>{if(k!=='.'){x.fillStyle=k==='k'?'#2a2430':k==='g'?'#5f9a50':'#7fb2e8';x.fillRect(i,j,1,1);}}));c.style.cssText=`width:${c.width*3}px;height:${c.height*3}px`;return c;};
const rmArt={};
/* as big as the cell allows, on whole screen pixels */
function rmFit(cv,w,h){const d=realDpr(),z=[3,2,1,Math.max(1,Math.floor(d*2/3))/d].find(k=>cv.width*k<=w&&cv.height*k<=h)||Math.max(1,Math.floor(d/2))/d;cv.style.cssText=`width:${cv.width*z}px;height:${cv.height*z}px`;return cv;}
/* a dab of paint: one colour to choose */
function rmDab(C){return rmFlat(14,14,()=>{R(2,0,10,14,'#2a2430');R(0,2,14,10,'#2a2430');R(1,1,12,12,'#2a2430');R(2,1,10,12,C[1]);R(1,2,12,10,C[1]);R(2,2,9,7,C[2]);R(3,3,2,2,C[3]);R(2,11,10,1,C[0]);});}
function rmPaint(){if(!rmBarOn)return;const at=rmBar.querySelector('.rmg'),same=at&&at.dataset.k===rmSel,keep=same?at.scrollLeft:0,ks=same&&at.querySelector('.rmsh')?at.querySelector('.rmsh').scrollLeft:0;rmBar.textContent='';
  const low=!rmWide()&&innerHeight<780,R0=rmOf(),spot=rmSpotOf(rmSel),it=RM_IT[rmSel],el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s)e.textContent=s;return e;};
  const img=(k,fn)=>{const i=el('img');i.alt='';i.src=rmArt[k]||(rmArt[k]=hudSticker(fn));return i;};
  const btn=(box,pic,name,fn,c)=>{const b=el('button',c||'');b.type='button';b.setAttribute('aria-label',name);b.append(pic);b.onclick=fn;box.append(b);return b;};
  const h=el('div','rmh');if(rmSel==='look'&&rmWas)btn(h,img('back',RM_BACK),'Undo',()=>rmWear(rmWas,true),'rmo');else if(rmBought(rmSel))btn(h,img('store',BIN_ART(false)),'Store',()=>rmStow(rmSel),'rmo');else h.append(el('span','rmo'));
  btn(h,rmMap(RM_ARROW),'Back',()=>rmHop(-1));h.append(el('b','',({look:'Whole room',wall:'Walls',floor:'Floor'})[rmSel]||(spot?'Free spot':it.n)));btn(h,rmMap(RM_ARROW,true),'Next',()=>rmHop(1));
  btn(h,rmMap(RM_TICK),'Done',()=>{rmShut();try{Sfx.paper();}catch(e){}},'rmo');
  const box=el('div','rmg');box.dataset.k=rmSel;
  const cell=(pic,name,on,fn,word)=>{const b=btn(box,pic,name,fn,'rmc'+(on?' on':''));b.setAttribute('aria-pressed',on?'true':'false');if(word)b.append(word);return b;};
  if(rmSel==='look'){box.classList.add('rml');RM_LOOKS.forEach(q=>cell(rmFit(rmLookPic(q),112,114),q.n,rmSame(q),()=>rmWear(q),el('span','',q.n)));cell(img('dice',RM_DICE),'Surprise',false,()=>rmWear(rmMix()),el('span','','Surprise'));}
  else if(rmSel==='wall')RM_WALLS.forEach(w=>cell(rmFit(rmRollPic(w),84,low?60:90),w.n,w===rmPick(RM_WALLS,R0.w),()=>rmSet('w',w.id)));
  else if(rmSel==='floor')RM_FLOORS.forEach(f=>cell(rmFit(rmTilePic(f),84,60),f.n,f===rmPick(RM_FLOORS,R0.f),()=>rmSet('f',f.id)));
  else if(spot)RM_IDS.filter(id=>rmBought(id)&&(!hereOwns(id)||rmTry&&rmTry.id===id)).forEach(id=>{const have=owns(id),p=SHOP.find(s=>s.id===id).p,on=!!rmTry&&rmTry.id===id,w=el('span','rmp');
    if(have)w.textContent=RM_IT[id].n;else{if(on)w.append('Buy ');w.append(el('i','ci'),String(p));if(wallet().n<p)w.classList.add('short');}
    cell(rmFit(rmSticker(id),low?54:80,low?52:66),RM_IT[id].n+(have?'':on?', buy for '+p+' coins':', '+p+' coins'),on,()=>rmPick1(id),w);});
  else if(RM_SNAME[rmSel]){box.classList.add('rms');const up=el('div','rmsh'),dn=el('div','rmsc'),col=RM_COL[rmColKey(rmSel)],now=rmShape(rmSel);
    RM_SETS.forEach((k,i)=>{rmSh=[rmSel,k];try{const pic=rmFit(rmColPic(rmSel,rmColKey(rmSel)),low?72:104,low?78:84),b=btn(up,pic,RM_SNAME[rmSel][i],()=>rmSet('s',k),'rmc'+(now===k?' on':''));b.setAttribute('aria-pressed',now===k?'true':'false');}finally{rmSh=null;}});
    Object.keys(RM_COL).forEach(k=>{const on=rmColKey(rmSel)===k,b=btn(dn,rmFit(rmDab(RM_COL[k]),40,30),RM_CNAME[k],()=>rmSet('c',k),'rmc'+(on?' on':''));b.setAttribute('aria-pressed',on?'true':'false');});
    if(it.w!==it.d)btn(dn,img('turn',RM_TURN),'Turn',rmTurn,'rmc');box.append(up,dn);}
  else{if(rmSel!=='photo'&&rmSel!=='pin'&&rmSel!=='poster')Object.keys(RM_COL).forEach(k=>cell(rmFit(rmColPic(rmSel,k),low?58:84,low?70:84),RM_CNAME[k],rmColKey(rmSel)===k,()=>rmSet('c',k)));
    else cell(rmFit(rmSticker(rmSel),84,84),it.n,false,()=>{});
    if(!it.wall&&it.w!==it.d&&!rmXmasPlant(rmSel))cell(img('turn',RM_TURN),'Turn',false,rmTurn);}
  if(low&&box.children.length>8&&rmSel!=='look')box.classList.add('six');
  rmBar.append(h,box);box.scrollLeft=keep;if(ks)box.querySelector('.rmsh').scrollLeft=ks;}
/* something for the free spot: yours goes there at once; anything else first stands there to look at, the next tap buys it */
function rmPick1(id){const w=wallet(),p=rmPlace(id,rmSpotOf(rmSel));if(!p&&!(rmTry&&rmTry.id===id)){try{Sfx.err();}catch(e){}return;}
  if(!owns(id)){const it=SHOP.find(s=>s.id===id);if(!rmTry||rmTry.id!==id){rmTry={id,p};try{Sfx.lift();}catch(e){}buzz('tap');rmPaint();return;}
    if(w.n<it.p){try{Sfx.err();}catch(e){}return;}w.n-=it.p;w.own.push(id);const q=rmTry.p;rmTry=null;rmPut(id,q);paintCoins();try{Sfx.yay(.45);}catch(e){}buzz('drop');rmSel=id;rmPaint();return;}
  if(w.off)delete w.off[id];rmTry=null;rmPut(id,p);try{Sfx.drop();}catch(e){}buzz('drop');rmSel=id;rmPaint();}
function rmTurn(){const id=rmSel,p=rmAt(id),[a,b]=rmDim(id,p[2]),r=1-p[2],[c,d]=rmDim(id,r),q=rmNear(id,[p[0]+(a-c)/2,p[1]+(b-d)/2,r],rmLay().L);
  if(!q){try{Sfx.err();}catch(e){}return;}rmPut(id,q);try{Sfx.drop();}catch(e){}buzz('drop');rmPaint();}
function rmStow(id){const w=wallet();w.off=w.off||{};w.off[id]=(w.off[id]||0)+1;saveWallet();try{Sfx.stow();}catch(er){}binStore(id);if(rmSel===id)rmSel=rmSpots()[0]?rmSpotKey(rmSpots()[0]):'look';rmPaint();}
/* the plus on a free spot, 13 game pixels, the picked one green */
const RM_PLUS=['....kkkkk....','..kkwwwwwkk..','.kwwwwwwwwwk.','.kwwwgggwwwk.','kwwwwgggwwwwk','kwwgggggggwwk','kwwgggggggwwk','kwwgggggggwwk','kwwwwgggwwwwk','.kwwwgggwwwk.','.kwwwwwwwwwk.','..kkwwwwwkk..','....kkkkk....'];
function rmPluses(){if(!rmBarOn||hfDrag&&hfDrag.moved||rmTry)return;rmSpots().forEach(q=>{const on=rmSpotKey(q)===rmSel,[x,y]=rmXY(...q);
  RM_PLUS.forEach((r,j)=>[...r].forEach((k,i)=>{if(k!=='.')R(Math.round(x)-6+i,Math.round(y)-6+j,1,1,k==='k'?'#2a2430':(k==='g')===on?'#fffdf7':'#5f9a50');}));});}
/* where the room stands on the screen: in the middle, while decorating above the tray (on a wide screen beside it), gliding there */
let rmGl=null;
function rmOrigin(){const top=Math.ceil((56+SAT)/S),bot=Math.ceil((112+SAB)/S);let x=Math.floor((W-RW)/2),y=Math.max(top,Math.floor(top+(H-top-bot-RH)/2));
  if(rmBarOn&&rmWide()){const l=Math.max(14,Math.floor((W-RW-400/S)/2)),px=Math.round((l+RW+20)*S)+'px';x=l;y=Math.max(top,Math.floor((H-RH)/2));if(rmBar.style.left!==px){rmBar.style.left=px;rmBar.style.right='auto';}}
  else{if(rmBar.style.left)rmBar.style.left=rmBar.style.right='';if(rmBarOn)y=Math.max(top-2,Math.floor(top+(H-top-Math.ceil((rmBar.offsetHeight+14+SAB)/S)-RH)/2));}
  const now=performance.now();if(!rmGl)rmGl={x,y,t:now};const k=1-Math.exp(-(now-rmGl.t)/80);rmGl.t=now;for(const [i,w] of [['x',x],['y',y]])rmGl[i]=Math.abs(w-rmGl[i])<.6?w:rmGl[i]+(w-rmGl[i])*k;
  RX=Math.round(rmGl.x);RY=Math.round(rmGl.y);}
/* the Add button is a paint roller while you are in your room */
const RM_ROLLER=P=>{P(2,1,10,5,'#f4a7b9');P(2,1,10,1,'#fde4d0');P(2,5,10,1,'#b97a8c');P(1,2,1,3,'#cfd6da');P(12,2,3,1,'#9f9ca2');P(14,2,1,6,'#9f9ca2');P(7,7,8,1,'#9f9ca2');P(7,7,1,3,'#9f9ca2');P(6,9,3,6,'#cf7652');P(6,9,1,6,'#f2a03a');};
let rmBtn='';
function rmTick(){const on=scene==='house'&&hroom===0&&!visiting;if(!on&&rmBarOn)rmShut();const b=document.getElementById('bAdd'),k=on?'room':'';if(!b||k===rmBtn)return;
  if(on){b.dataset.bg=b.style.backgroundImage;b.dataset.al=b.getAttribute('aria-label')||'';b.style.backgroundImage='url('+(rmArt.roll||(rmArt.roll=hudSticker(RM_ROLLER)))+')';b.setAttribute('aria-label','Decorate');b.title='Decorate';}
  else{b.style.backgroundImage=b.dataset.bg||'';b.setAttribute('aria-label',b.dataset.al||'Add');b.title=b.dataset.al||'Add';}rmBtn=k;}
addEventListener('keydown',e=>{if(e.key==='Escape'&&rmBarOn&&!document.querySelector('.modal.show'))rmShut();});

/* tests */
window.__hf={seat:()=>rmSeat,mochi:()=>{const [x,y]=rmMochiXY();return [(RX+x-6)*S,(RY+y-4)*S,rmLoveT];},pick:k=>rmSelect(k),sel:()=>rmSel,spots:()=>rmSpots().map(q=>[...q,...[(rmXY(...q)[0]+RX)*S,(rmXY(...q)[1]+RY)*S]]),at:id=>(rmAt(id)||[]).slice(),drag:()=>hfDrag?{id:hfDrag.id,moved:hfDrag.moved}:null,free:(id,u,v,r)=>rmFits(id,[u,v,r||0],rmLay().L),rm:()=>JSON.parse(JSON.stringify(hereW().rm||{})),
  near:id=>{const [x,y]=rmSpot(id);return [(RX+x)*S,(RY+y)*S];},floor:(u,v)=>{const [x,y]=rmXY(u,v);return [(RX+x)*S,(RY+y)*S];},reach:()=>RM_IDS.filter(id=>rmAt(id)).map(id=>[id,!rmSolid(...rmUV(...rmSpot(id)))]),
  screen:id=>{const b=rmBoxOf(id),mx=(b[0]+b[2])/2,my=(b[1]+b[3])/2;let best=[mx,my],bd=1e9;for(let y=Math.ceil(b[1]);y<b[3];y+=2)for(let x=Math.ceil(b[0]);x<b[2];x+=2){const d=Math.hypot(x-mx,y-my);if(d<bd&&rmHit(x,y)===id&&Math.hypot(x-av.x,(y-av.y+10)*.8)>12){bd=d;best=[x,y];}}return [(best[0]+RX)*S,(best[1]+RY)*S];}};
