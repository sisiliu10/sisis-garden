/* ================= the cottage's room as a little world (Sisi, 25 Dec 2026: "redesign room", "personalisieren", like the game
   Rooms; her pick of three: "Kleine Welt") =================
   A floating floor with four walls, the ones between you and the room are left out. A finger (or the mouse) turns and tilts it
   (03-roomview.js draws it from every side). Places are floor units: u runs from the back corner to the right, v to the left, z is
   height. Everyone still walks in the room's own picture coordinates (x, y as in the usual view), so what friends send stays the
   same; rmUV/rmXY convert, rmEye says where such a spot is in the picture right now. Every piece is drawn once in its own
   coordinates (a = along its width, b = from its back to its front) and stands with its back to one of the four walls:
   turn 0 to v=0, 1 to u=0, 2 to v=132, 3 to u=132.
   What you changed is in the coins row, field rm: w walls, f floor, c a colour per piece, p places {id:[u,v,turn]},
   z 1 = the places belong to the bigger floor (132, 26 Dec 2026); older ones (108) are spread over it once, what stood at a wall stays at it. */
const RM_N=132,RM_WH=90,RM_CX=106,RM_CY=94,RM_DU=111;   /* RM_DU: the middle of the door in the wall v=108 */
const rmUV=(x,y)=>{const a=x-RM_CX,b=(y-RM_CY)*2;return [(b+a)/2,(b-a)/2];},rmXY=(u,v)=>[RM_CX+u-v,RM_CY+(u+v)/2];
const rmView=rvMake();
/* a spot in the house (x, y) in the picture as it is turned now; only the living room turns */
const rmEye=(x,y)=>hroom===0?rmView.pic(...rmUV(x,y),0):[x,y];
function rmCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
/* run fn with another canvas as the target (R, disc, ell draw into X) */
function rmInto(ctx,fn){const q=X;X=ctx;try{fn(ctx);}finally{X=q;}}

/* ---------- colours: dark, middle, light, lightest ---------- */
const RM_COL={cream:['#c69f72','#f6ead2','#fffdf7','#ffffff'],oak:['#8a5a36','#c69f72','#dab78c','#f6ead2'],walnut:['#4a3830','#6b4430','#8a5a36','#c69f72'],
  night:['#17132e','#221a42','#3d3560','#8fa0d6'],pink:['#b97a8c','#eba3bb','#f4a7b9','#fde4d0'],red:['#8f2f35','#d9483b','#e8506c','#f4a7b9'],sun:['#cf7652','#f2a03a','#f2d16b','#fffdf7'],
  green:['#4a7a32','#5f9a50','#7dc46c','#b8e0a8'],mint:['#4796a8','#52a3b4','#a8e0da','#eef3f2'],blue:['#7a90c2','#7fb2e8','#9fc4ef','#eef3f2'],lilac:['#8d6bb0','#b08ad2','#c9a6e8','#eef3f2']};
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
  ward:{n:'Wardrobe',w:28,d:14,c:'cream',at:[2,1,0]},night:{n:'Nightstand',w:12,d:12,c:'cream',at:[50,1,0]},bed:{n:'Bed',w:32,d:50,c:'pink',at:[65,1,0]},
  plant:{n:'Plant',w:11,d:11,c:'pink',at:[116,3,0]},shelf:{n:'Bookshelf',w:30,d:11,c:'cream',at:[1,28,1]},desk:{n:'Desk',w:38,d:18,c:'cream',at:[1,68,1]},rec:{n:'Records',w:20,d:15,c:'oak',at:[116,64,1]},
  sofa:{n:'Sofa',w:38,d:18,c:'pink',at:[43,66,0],s:1},ctab:{n:'Table',w:18,d:14,c:'cream',at:[53,94,0],s:1},pshelf:{n:'Plants',w:28,d:11,c:'cream',at:[119,24,1],s:1},lamp:{n:'Lamp',w:8,d:8,c:'sun',at:[36,4,0],s:1},
  tank:{n:'Fish tank',w:22,d:12,c:'cream',at:[30,118,0],s:1},bean:{n:'Beanbag',w:16,d:16,c:'mint',at:[34,27,0],s:1},teddy:{n:'Teddy',w:11,d:11,c:'oak',at:[2,114,0],s:1},
  rug:{n:'Rug',w:48,d:36,c:'lilac',at:[38,74,0]},
  win:{n:'Window',wall:1,w:40,h:40,c:'pink',at:[61,42,0]},pin:{n:'Pinboard',wall:1,w:28,h:20,at:[74,56,1]},poster:{n:'Poster',wall:1,w:20,h:24,at:[108,50,0],s:1}};
const RM_IDS=Object.keys(RM_IT),RM_STAND=RM_IDS.filter(id=>!RM_IT[id].wall&&id!=='rug');
const rmHere=id=>!RM_IT[id].s||hereOwns(id);
function rmGrow(id,p,z){const it=RM_IT[id];if(z||!it)return p;const f=(x,w)=>Math.round(1+(x-1)*(RM_N-2-w)/(106-w));if(it.wall)return [f(p[0],it.w),p[1],p[2]];const s=p[2]%2;return [f(p[0],s?it.d:it.w),f(p[1],s?it.w:it.d),p[2]];}
/* the field as it is saved; only what was really changed is in it (bridge.js keeps the same shape) */
function cleanRm(o){const r={z:1};if(!o||typeof o!=='object')return r;const k8=x=>/^[a-z]{2,8}$/.test(x);
  ['w','f'].forEach(k=>{if(typeof o[k]==='string'&&k8(o[k]))r[k]=o[k];});
  if(o.c&&typeof o.c==='object')Object.keys(o.c).filter(k8).slice(0,30).forEach(k=>{if(typeof o.c[k]==='string'&&k8(o.c[k]))(r.c=r.c||{})[k]=o.c[k];});
  if(o.p&&typeof o.p==='object')Object.keys(o.p).filter(k8).slice(0,30).forEach(k=>{const p=o.p[k];if(Array.isArray(p)&&p.length===3&&p.every(v=>Number.isFinite(+v)))(r.p=r.p||{})[k]=rmGrow(k,[Math.round(clamp(+p[0],0,RM_N)),Math.round(clamp(+p[1],0,RM_N)),Math.round(clamp(+p[2],0,3))],o.z);});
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
  leaf(a,b,z,rr){F.push({p:m(a,b,z),r:rr+.4,c:'#4f9e43',h:'#7dc46c',lo:'#2f7a3a',id});},
  legs(a,b,da,db,h,c){[[0,0],[da-2,0],[0,db-2],[da-2,db-2]].forEach(([i,j])=>this.box(a+i,b+j,0,2,2,h,c));}};}
/* a record lying flat */
const rmDisc=c=>{const d=new Uint32Array(121);for(let y=0;y<11;y++)for(let x=0;x<11;x++){const q=Math.hypot(x-5,y-5);d[y*11+x]=q<1.6?rvInt(c):q<5.3?rvInt('#2a2430'):0;}return {w:11,h:11,d};};
const RM_WH3=['#cfd6da','#eef3f2','#ffffff'],RM_CR=['#c69f72','#f6ead2','#fffdf7'];
/* a row of spines on a shelf board, your own books first (shelfBooks, 03-cottage.js) */
function rmSpines(L,q,a0,a1,z,h,seed){let a=a0,i=seed;while(a<a1){const b=q.shift(),c=SH_FILL[(b?b[1]>>>3:i*3+seed)%SH_FILL.length],k=b?b[1]>>>6:i*5+seed;
  let w=2+(k%3===0?1:0);if(a1-a-w<2)w=a1-a;L.front(a,z,w,h-[0,2,1,3][k%4],c);L.front(a+w-1,z,1,h-[0,2,1,3][k%4],shade(c,-.18));a+=w;i++;}}
const RM_DRAW={
  bed(L,C){L.box(0,0,0,32,3,25,RM_CR);L.box(0,3,0,32,46,8,RM_CR);L.box(1,3,8,30,46,5,RM_WH3);L.box(5,5,13,22,10,4,RM_WH3);
    L.box(0,18,7,32,32,9,C);L.top(0,18,16,32,6,C[3]);L.front(0,7,32,2,C[0],50);for(let i=0;i<3;i++)for(let j=0;j<3;j++)L.top(5+i*9,28+j*7,16,3,3,C[3]);},
  shelf(L,C){L.box(0,0,0,30,11,64,C);const B=shelfBooks(),q=B.all.slice();
    for(let k=0;k<4;k++){const z=3+(3-k)*15;L.front(2,z,26,13,shade(C[0],-.3));if(k===1&&B.now){rmSpines(L,q,2,9,z,11,4);rmSpines(L,q,21,28,z,11,2);L.front(10,z,10,12,'#fffdf7');L.front(11,z+1,8,10,B.now[0]);L.front(13,z+7,4,1,'#fffdf7');}else rmSpines(L,q,2,28,z,11,k*2+1);}
    L.box(20,3,64,5,5,4,RM_COL.pink);L.leaf(22,5,72,4);},
  desk(L,C){L.legs(1,1,36,16,19,C);L.box(28,1,5,9,15,14,C);L.front(29,13,7,1,C[0],16);L.front(32,9,1,1,C[0],16);L.box(0,0,19,38,18,3,C);
    L.box(12,3,22,11,6,2,['#b5aa93','#d9c4a3','#f6ead2']);L.box(5,2,24,25,7,17,['#b5aa93','#d9c4a3','#f6ead2']);L.front(7,27,21,12,'#22343f',9);L.box(32,9,22,3,3,4,RM_COL.pink);},
  stool(L,C){L.legs(1,1,10,10,8,RM_CR);L.box(0,0,8,12,12,3,RM_CR);L.box(1,1,11,10,10,2,C);},
  ward(L,C,o){L.legs(0,0,28,14,2,C);L.box(0,0,2,28,14,64,C);
    if(o){L.front(2,5,24,58,'#4a3830');L.front(3,57,22,1,'#c69f72');['#e8506c','#9fc4ef','#f2d16b','#7dc46c','#f4a7b9'].forEach((c,i)=>L.front(4+i*4,57-20-(i%2)*8,3,20+(i%2)*8,c));L.front(4,6,9,6,'#c69f72');L.front(15,6,9,6,'#c69f72');return;}
    L.front(14,3,1,62,C[0]);[3,17].forEach(a=>{L.front(a,9,8,50,shade(C[1],-.14));L.front(a+1,10,7,49,C[1]);});L.front(12,32,1,4,'#f2a03a');L.front(16,32,1,4,'#f2a03a');},
  night(L,C){L.box(0,0,0,12,12,14,C);L.front(2,7,8,5,shade(C[1],-.14));L.front(5,9,2,1,'#f2a03a');L.box(4,4,14,4,4,4,RM_CR);L.box(1,1,18,10,10,8,['#f2a03a','#f2d16b','#fffdf7']);},
  sofa(L,C){L.legs(1,1,36,15,3,RM_COL.walnut);L.box(0,0,3,38,6,19,C);L.box(0,6,3,5,11,12,C);L.box(5,6,3,28,11,8,C);L.front(19,4,1,7,C[0],17);L.box(8,7,11,9,4,8,[C[1],C[2],C[3]]);L.box(33,6,3,5,11,12,C);},
  ctab(L,C){L.legs(1,1,16,12,7,C);L.box(0,0,7,18,14,2,C);L.box(3,3,9,8,6,2,RM_COL.blue);L.box(4,4,11,7,5,2,RM_COL.red);L.box(13,6,9,3,3,4,RM_WH3);},
  plant(L,C){L.box(0,0,0,11,11,10,C);L.front(0,8,11,2,C[2],11);L.top(1,1,10,9,9,'#6b4430');L.leaf(5,5,19,8);L.leaf(2,8,25,5);L.leaf(8,3,28,6);},
  lamp(L,C){L.box(0,0,0,8,8,2,RM_CR);L.box(3,3,2,2,2,34,RM_CR);L.box(-1,-1,34,10,10,10,C);},
  rec(L,C){L.box(0,0,0,20,15,16,C);L.front(10,2,1,12,C[0]);L.front(7,8,1,2,'#f6ead2');L.front(13,8,1,2,'#f6ead2');L.box(2,2,16,16,11,3,['#b5aa93','#d9c4a3','#f6ead2']);L.top(4,2,19,11,11,rmDisc(recCol()));},
  pshelf(L,C){L.box(0,0,0,2,11,34,C);const pot=(a,z,k)=>L.box(a,3,z,5,5,4,RM_COL[k]);
    [1,16,31].forEach((z,i)=>{L.box(2,0,z,24,11,2,C);if(i===0){pot(5,z+2,'red');L.leaf(7,5,z+9,4);pot(17,z+2,'blue');L.leaf(19,5,z+10,4);}
      if(i===1){pot(11,z+2,'sun');L.leaf(13,5,z+9,4);}if(i===2){pot(5,z+2,'pink');L.leaf(7,5,z+11,6);pot(18,z+2,'mint');L.leaf(20,5,z+10,4);}});L.box(26,0,0,2,11,34,C);},
  tank(L,C){L.box(0,0,0,22,12,12,C);L.front(11,2,1,8,C[0]);L.front(8,6,1,2,C[0]);L.front(14,6,1,2,C[0]);
    L.box(0,0,12,22,12,17,['#6fa6e3','#9fc4ef','#a8e0da']);L.box(0,0,12,22,12,2,['#dfa868','#f2d16b','#f2d16b']);L.front(4,14,1,8,'#4f9e43');L.front(5,16,1,3,'#7dc46c');L.front(18,14,1,6,'#4f9e43');L.front(2,25,18,1,'#ffffff');L.box(0,0,29,22,12,2,C);},
  bean(L,C){L.ball(8,8,5,12,C[1],C[2],C[0],.62);L.ball(7,7,11,8,C[2],C[3],C[1],.7);},
  teddy(L,C){L.ball(5,5,6,6,C[1],C[1],C[0]);L.ball(5,8,6,4,C[3],C[3]);[1,9].forEach(a=>{L.ball(a,9,3,3,C[0]);L.ball(a-(a<5?1:-1),7,8,2.4,C[0]);L.ball(a,4,21,2.2,C[0]);});L.ball(5,5,16,6,C[1],C[1],C[0]);L.ball(5,10,14,2.4,C[3],C[3]);
    [2.5,7.5].forEach(a=>L.ball(a,10,17,1,'#2a2430'));L.ball(5,12.3,15,1,'#2a2430');[3.2,6.8].forEach(a=>L.ball(a,10,10.5,1.4,'#e8506c'));}
};
/* the wall pictures, drawn flat and then put on the wall */
function rmWinFlat(nt){const c=rmCv(40,40);rmInto(c.getContext('2d'),()=>{const C=RM_COL[rmColKey('win')],w=winterOn();
  R(4,4,32,34,'#d9c4a3');R(5,5,30,32,'#fffdf7');R(7,7,26,26,mix('#9fc4ef','#221a42',nt));
  if(nt>.4){[[10,10],[15,15],[27,9],[30,18],[11,21]].forEach(([a,b])=>R(a,b,1,1,'#ffffff'));disc(24,14,2,'#f6ead2');}else{R(9,11,8,3,'#ffffff');R(11,9,4,2,'#ffffff');R(23,17,7,3,'#ffffff');}
  R(7,26,26,7,w?mix('#ffffff','#8fa0d6',nt):mix('#8fd17c','#1f5a2e',nt));R(7,25,26,1,w?mix('#eef3f2','#9fc4ef',nt):mix('#b8e0a8','#2f7a3a',nt));
  if(w)[[13],[26]].forEach(([a])=>{R(a,18,1,1,'#ffffff');for(let i=0;i<4;i++){R(a-i,19+i*2,i*2+1,2,mix('#2f7a3a','#10241a',nt));R(a-i,19+i*2,i+1,1,mix('#ffffff','#8fa0d6',nt));}});
  R(19,7,2,26,'#fffdf7');R(7,19,26,2,'#fffdf7');R(2,36,36,2,'#fffdf7');R(2,38,36,1,'#d9c4a3');
  R(0,1,40,2,'#8a5a36');for(const x of [1,31])for(let i=0;i<8;i++)R(x+i,3,1,33-(x===1?i:7-i>4?0:0),i%3===1?C[1]:C[2]);});return c;}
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
const RM_DOOR=[RM_DU-9,RM_N-20,RM_DU+9,RM_N+9];
function rmFits(id,p,L){if(id==='rug')return true;
  return rmFeet(id,p).every(f=>f[0]>=1&&f[1]>=1&&f[2]<=RM_N-1&&f[3]<=RM_N-1&&!rmOver(f,RM_DOOR)&&!RM_STAND.some(o=>o!==id&&L[o]&&rmFeet(o,L[o]).some(q=>rmOver(f,q))));}
const rmInside=(id,p)=>{const [a,b]=rmDim(id,p[2]);return [Math.round(clamp(p[0],1,RM_N-1-a)),Math.round(clamp(p[1],1,RM_N-1-b)),p[2]];};
function rmNear(id,p,L){p=rmInside(id,p);if(rmFits(id,p,L))return p;let best=null,bd=1e9;const [a,b]=rmDim(id,p[2]);
  for(let u=1;u<=RM_N-1-a;u+=2)for(let v=1;v<=RM_N-1-b;v+=2){const d=(u-p[0])**2+(v-p[1])**2;if(d<bd&&rmFits(id,[u,v,p[2]],L)){bd=d;best=[u,v,p[2]];}}return best;}
/* the whole room, worked out once per change: places, what blocks the way, where you stand to use a thing */
let rmMemo=null;
function rmLay(){const own=RM_IDS.filter(rmHere),P=rmOf().p||{},k=JSON.stringify([own,P,xmasOn()]);if(rmMemo&&rmMemo.k===k)return rmMemo;
  const L={},M={k,L,spot:{}};own.forEach(id=>{const it=RM_IT[id],w=P[id]||it.at;
    if(it.wall)L[id]=[clamp(w[0],1,RM_N-1-it.w),clamp(w[1],25,RM_WH-2-it.h),w[2]];else L[id]=rmNear(id,w,L)||rmNear(id,[w[0],w[1],(w[2]+1)%4],L)||rmInside(id,w);});
  M.solid=RM_STAND.filter(id=>L[id]).map(id=>rmBody(id,L[id]));rmMemo=M;
  own.forEach(id=>{const p=L[id],it=RM_IT[id];let q;
    if(it.wall){const o=p[0]+it.w/2;q=[[o,8],[8,o],[o,RM_N-8],[RM_N-8,o]][p[2]];}
    else if(id==='desk'){const c=rmChair(p);M.spot[id]=rmXY((c[0]+c[2])/2,(c[1]+c[3])/2);return;}
    else{const [a,b]=rmDim(id,p[2]);q=[[p[0]+a/2,p[1]+b+7],[p[0]+a+7,p[1]+b/2],[p[0]+a/2,p[1]-7],[p[0]-7,p[1]+b/2]][p[2]];}
    let best=q,bd=1e9;for(let u=6;u<RM_N-4;u+=2)for(let v=6;v<RM_N-4;v+=2){const d=(u-q[0])**2+(v-q[1])**2;if(d<bd&&!rmSolid(u,v,3)){bd=d;best=[u,v];}}M.spot[id]=rmXY(...best);});
  return M;}
const rmAt=id=>rmLay().L[id];
const rmSpot=id=>rmLay().spot[id]||[RM_CX,170];
function rmSolid(u,v,m){m=m||1;return u<4||v<4||u>RM_N-3||v>RM_N-3||rmLay().solid.some(b=>u>b[0]-m&&u<b[2]+m&&v>b[1]-m&&v<b[3]+m);}
function rmBlocked(x,y){const [u,v]=rmUV(x,y);if(v>96&&v<RM_N+10&&Math.abs(u-RM_DU)<6)return false;return rmSolid(u,v);}
/* walking round the furniture: a search over the floor, then only the corners of the way */
let rmWay=null;
function rmGo(x,y,cb){const G=3,n=Math.floor(RM_N/G),free=[],c2=i=>[(i%n)*G+1.5,Math.floor(i/n)*G+1.5],[au,av0]=rmUV(av.x,av.y),[tu,tv]=rmUV(x,y);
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
  const run=av.run,step=k=>{const [a,b]=rmXY(...S2[k]);av.run=run;av.target={x:a,y:b,onArrive:k<S2.length-1?()=>step(k+1):cb};};step(0);}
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
const rmWallTex=(W0,sh,xm)=>rmTexOf('w'+W0.id+sh+xm,()=>{const N=RM_N,d=new Uint32Array(N*RM_WH);for(let o=0;o<N;o++){const wire=RM_WH-3-Math.round(Math.sin(Math.PI*((o%36)/36))*5);for(let z=0;z<RM_WH;z++){
  const c=xm&&z===wire?'#2f7a3a':z<2?W0.q:z<22?(o%16>=5&&o%16<15&&z>4&&z<19?W0.q:W0.p):z<24?W0.l:W0.f(o,z-24)||W0.w;d[z*N+o]=rvInt(sh?shade(c,sh):c);}}return {w:N,h:RM_WH,d};});
const RM_DOORTEX=()=>rmTexOf('door',()=>{const d=new Uint32Array(22*50);for(let z=0;z<50;z++)for(let x=0;x<22;x++)d[z*22+x]=rvInt(x<2||x>19||z>47?'#fffdf7':x===17&&z>21&&z<25?'#f2a03a':x>4&&x<17&&(z>5&&z<22||z>27&&z<44)?(x===5||z===6||z===28?'#b97a8c':'#f4a7b9'):'#eba3bb');return {w:22,h:50,d};});
/* the floor with everything flat on it: rug, door mat, soft shadows, the dashed place where a piece will land */
function rmFloorTex(F0,L){const N=RM_N,base=rmTexOf('f'+F0.id,()=>{const d=new Uint32Array(N*N);for(let v=0;v<N;v++)for(let u=0;u<N;u++)d[v*N+u]=rvInt(F0.f(u,v));return {d};}).d,d=base.slice(),id=new Uint8Array(N*N);
  const set=(u,v,c)=>{if(u>=0&&v>=0&&u<N&&v<N)d[v*N+u]=c;},rug=rmNow('rug');
  if(L.rug&&!(rmLifted('rug')&&binEl.classList.contains('hot'))){const C=RM_COL[rmColKey('rug')].map(rvInt),[du,dv]=rmDim('rug',rug[2]),k=rmKey('rug');for(let v=0;v<dv;v++)for(let u=0;u<du;u++){const q=Math.min(u,v,du-1-u,dv-1-v),x=rug[0]+u,y=rug[1]+v;if(x<N&&y<N){set(x,y,q<2?C[1]:q<6?C[2]:q<8?C[3]:C[2]);id[y*N+x]=k;}}}
  for(let v=0;v<14;v++)for(let u=0;u<14;u++)set(RM_DU-7+u,N-17+v,rvInt(Math.min(u,v,13-u,13-v)<2?'#b97a8c':'#f4a7b9'));
  const land=hfDrag&&hfDrag.moved&&hfDrag.id&&!RM_IT[hfDrag.id].wall&&hfDrag.id!=='rug'&&!binEl.classList.contains('hot')?rmNear(hfDrag.id,hfDrag.p,L):null,g1=rvInt('#8fd17c'),g2=rvInt('#4f9e43');
  if(land)rmFeet(hfDrag.id,land).forEach(f=>{for(let v=f[1];v<f[3];v++)for(let u=f[0];u<f[2];u++){const a=u-f[0],b=v-f[1],eu=a<2||u>=f[2]-2,ev=b<2||v>=f[3]-2;if(u<N&&v<N)d[v*N+u]=ev&&a%8<5||eu&&b%8<5?g2:rvMix(d[v*N+u],g1,.4);}});
  const dark=rvInt('#2a2430'),hit=new Uint8Array(N*N);RM_STAND.forEach(k=>{if(L[k]&&!rmLifted(k))rmFeet(k,L[k]).forEach(f=>{for(let v=Math.max(0,f[1]-1);v<Math.min(N,f[3]+2);v++)for(let u=Math.max(0,f[0]-1);u<Math.min(N,f[2]+2);u++)hit[v*N+u]=1;});});
  for(let i=0;i<N*N;i++)if(hit[i])d[i]=rvMix(d[i],dark,.16);
  return {w:N,h:N,d,id};}
/* a flat picture on wall r, from o along it and z up */
const rmOnWall=(id,r,o,z,w,h,t,b)=>({O:[[o,0,z],[0,o,z],[o,RM_N,z],[RM_N,o,z]][r],A:r%2?[0,w,0]:[w,0,0],B:[0,0,h],n:RM_FACE[r],t,id,b:b||.6,w0:r});
const rmFlatTex=(cv,r)=>rvTex(cv,r===1||r===2);   /* seen from inside, two of the walls run the other way */
function rmShell(F,W0,F0,L){const N=RM_N,H0=RM_WH,e=W0.e,E=[shade(e,-.06),shade(e,.1),shade(e,.34)],xm=xmasOn();
  rmBox(F,0,-3,-3,-6,N+6,N+6,6,[shade(e,-.1),shade(e,.06),shade(e,.28)]);rmBox(F,0,RM_DU-9,N+3,-6,18,9,3,[shade(e,-.1),shade(e,.06),shade(e,.34)]);   /* the step outside the door */
  F.push({O:[0,0,0],A:[N,0,0],B:[0,N,0],n:[0,0,1],b:.05,t:rmFloorTex(F0,L)});
  [[-3,-3,N+6,3],[-3,-3,3,N+6],[-3,N,N+6,3],[N,-3,3,N+6]].forEach(([u,v,du,dv],r)=>{rmBox(F,0,u,v,0,du,dv,H0,E,{w0:r});F.push(rmOnWall(0,r,0,0,N,H0,rmWallTex(W0,[0,-.07,-.03,-.1][r],xm),.3));});
  F.push(rmOnWall(0,2,RM_DU-11,0,22,50,RM_DOORTEX(),.5));}
function rmFaces(F,id,p,extra){const it=RM_IT[id]||{w:12,d:12};RM_DRAW[id](rmPen(F,rmKey(id),p,it.w,it.d),id==='stool'?RM_COL[rmColKey('desk')==='pink'?'sun':'pink']:RM_COL[rmColKey(id)],extra);}
function rmLine(id){const k=rmColKey(id==='stool'?'desk':id);return k==='night'&&id!=='bed'&&id!=='stool'?'#7a90c2':k==='walnut'?'#2a2430':'#8a5a36';}
const rmStoolAt=p=>{const c=rmChair(p);return [c[0],c[1],p[2],p[3]];};
let rmSet0=null;
/* the still picture: built when something changed, drawn again when the view turned */
function rmScene(){const R0=rmOf(),{L,k}=rmLay(),q=Math.round(skyState().night*5)/5,hot=binEl.classList.contains('hot'),D=hfDrag&&hfDrag.moved&&hfDrag.id?hfDrag:null,m=shelfBooks(),wd=!visiting&&creator.classList.contains('show');
  if(m!==rmBookM){rmBookM=m;rmBookN++;}
  const key=[k,JSON.stringify(R0),q,winterOn(),rmBookN,recCol(),wd,D?D.id+D.p.join()+hot:''].join('|'),sel=rmBarOn&&rmHeld&&L[rmSel]&&!(D&&hot)?rmSel:'',V=rmView,see=[key,V.yaw.toFixed(4),V.tilt.toFixed(4),sel].join('|');
  if(rmSet0&&rmSet0.see===see)return rmSet0;
  if(!rmSet0||rmSet0.key!==key){const F=[],line={};rmShell(F,rmPick(RM_WALLS,R0.w),rmPick(RM_FLOORS,R0.f),L);
    RM_IDS.forEach(id=>{if(!L[id]||id==='rug'||rmLifted(id)&&hot)return;const p=rmNow(id),it=RM_IT[id];
      if(it.wall){const o=id==='pin'?1:0,cv=rmWallFlat(id,q,0);F.push(rmOnWall(rmKey(id),p[2],p[0]-o,p[1]-o,cv.width,cv.height,rmFlatTex(cv,p[2])));return;}
      if(rmXmasPlant(id)){F.push(rmTreeBill(0,p));return;}
      line[rmKey(id)]=rmLine(id);rmFaces(F,id,p,id==='ward'&&wd?'open':'');if(id==='desk'){line[rmKey('stool')]=rmLine('stool');rmFaces(F,'stool',rmStoolAt(p));}});
    const at=(id,a,b,z)=>{const p=rmNow(id),[w,d]=rmDim(id,p[2]);return [p[0]+w/2,p[1]+d/2,z];},lamps=[];if(L.night)lamps.push(at('night',0,0,22));if(L.lamp&&!(rmLifted('lamp')&&hot))lamps.push(at('lamp',0,0,39));if(xmasOn()&&L.plant)lamps.push(at('plant',0,0,14));
    const cool=mix('#ffffff','#7a90c2',q),warm=mix('#ffffff','#fde4d0',q),rgb=c=>{const n=parseInt(c.slice(1),16);return [(n>>16)+1,(n>>8&255)+1,(n&255)+1];};
    rmSet0={key,F,line,lamps,M:q>0?[0,.3,.62,1].map(a=>rgb(mix(cool,warm,a))):null};}
  rmSet0.see=see;V.still(rmSet0.F,rmSet0.line,rmSet0.lamps,rmSet0.M,sel?[rmKey(sel)].concat(sel==='desk'?rmKey('stool'):[]):null);return rmSet0;}

/* ---------- what is under a tap: the picture knows which piece every pixel belongs to ---------- */
function rmHit(lx,ly){rmScene();const x=Math.floor(lx-RV_X),y=Math.floor(ly-RV_Y);
  for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const i=x+a,j=y+b;if(i<0||j<0||i>=RV_W||j>=RV_H)continue;const k=RM_KEYS[rmView.ids[j*RV_W+i]];if(k)return k==='stool'?'desk':k;}return null;}
function rmBoxOf(id){rmScene();const b=rmView.boxes[rmKey(id)];return b?[b[0]+RV_X,b[1]+RV_Y,b[2]+1+RV_X,b[3]+1+RV_Y]:[0,0,0,0];}
const rmHobj=id=>HOBJ.find(o=>o.pc===id&&(!o.own||!visiting));
function rmHov(){const id=rmHit(hovMX/S-RX,hovMY/S-RY),o=id&&rmHobj(id);return o&&!rmBarOn?[o]:[];}
function rmOut(){rmGo(...rmXY(RM_DU,RM_N-7),()=>{const [x,y]=rmXY(RM_DU,RM_N+6);av.target={x,y};});}
/* a tap on something that stands upright on (x, y): the same distance from it as in the usual view */
const rmBy=(lx,ly,q)=>{const [a,b]=rmEye(q.x,q.y);return [lx-a+q.x,ly-b+q.y];};
function rmPointer(lx,ly){const id=rmHit(lx,ly),w=rmView.sees(2)&&rmView.wall(2,lx,ly),[u,v]=rmView.floor(lx,ly);
  if(rmBarOn){if(id){rmSelect(id);return;}if(rmHeld){rmHeld=false;return;}}
  if(bowlAt(...rmBy(lx,ly,BOWL))){rmGo(BOWL.x-10,BOWL.y+2,fillBowl);return;}
  if(shibaAt(...rmBy(lx,ly,shiba))){rmGo(shiba.x+(av.x<shiba.x?-14:14),shiba.y+1,petShiba);return;}
  if(!id&&(v>RM_N-18&&v<RM_N+15&&Math.abs(u-RM_DU)<10||w&&Math.abs(w[0]-RM_DU)<11&&w[1]>0&&w[1]<50)){rmOut();return;}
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
  if(!visiting&&deskSit)sit(me().look,foRunning());else if(host)sit(host.look,!!(host.fo&&host.fo[0]));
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
    pen('desk',P=>P.front(7,27,21,12,rvTex(rmScrCv,r%2),9));}
  if(up('tank'))pen('tank',P=>{const k=(t*.12)%2,a=Math.round((k<1?k:2-k)*14)+3,b=Math.round((((t*.09)+.6)%2<1?((t*.09)+.6)%1:1-((t*.09)+.6)%1)*13)+3;P.front(a,20,3,2,'#f2a03a');P.front(a+(k<1?-1:3),20,1,2,'#cf7652');P.front(b,17,2,2,'#f4a7b9');});
  if(up('pin')){const p=rmNow('pin'),cv=rmPinFlat(t);rmLive(rmOnWall(rmKey('pin'),p[2],p[0]-1,p[1]-1,cv.width,cv.height,rmFlatTex(cv,p[2]),.8));}
  const dot=(r,o,z,w,h,c)=>{const f=rmOnWall(0,r,o,z,w,h,null,.9);delete f.t;f.c=c;rmLive(f);};
  if(up('win')&&winterOn()){const p=rmNow('win');for(let i=0;i<7;i++){const o=8+(i*7+Math.floor(t*2+i))%24,z=32-(Math.floor(t*7)+i*5)%22;if(o!==19&&o!==20&&z!==19&&z!==20)dot(p[2],p[0]+o,p[1]+z,1,1,'#ffffff');}}
  if(xmasOn()){for(let r=0;r<4;r++)for(let o=4;o<RM_N;o+=9){const i=Math.floor(o/9)+r*3;dot(r,o,RM_WH-6-Math.round(Math.sin(Math.PI*((o%36)/36))*5),2,2,(Math.floor(t*2)+i)%3?XL[i%XL.length]:shade(XL[i%XL.length],-.4));}
    if(up('plant'))rmLive(Object.assign(rmTreeBill(t,rmNow('plant')),{b:8.2}));}}
function rmBackdrop(nt){const c=mix('#c9a6e8','#221a42',nt);R(0,0,W,H,c);
  if(nt>.4){const r=rng(5);for(let i=0;i<Math.round(W*H/3600);i++)R(Math.floor(r()*W),Math.floor(r()*H),1,1,i%4?'#8fa0d6':'#ffffff');return;}
  const w=mix('#fffdf7','#8fa0d6',nt*1.6>1?1:nt*1.6);[[.1,.14],[.86,.09],[.9,.66],[.06,.6],[.3,.82],[.72,.88]].forEach(([a,b],i)=>{if(W<300&&i>3)return;const x=Math.round(a*W)-15,y=Math.round(b*H);R(x,y,30,5,w);R(x+5,y-4,18,4,w);R(x+9,y-7,8,3,w);});}
const rmPicCv=rmCv(RV_W,RV_H);
function renderRoom(t){
  setTimeout(()=>{const bs=bedSleepers();placeTags(livePeers().filter(p=>p.scene==='house'&&!p.hr).map(p=>{const z=p.nap&&bs.find(b=>b.id===p.id),[x,y]=z?[z.x,z.y-6]:p.dk?rmEye(DESK.x,DESK.y):rmEye(p.x,p.y);return Object.assign({},p,{x,y:y-(p.dk?14:0)});}),(x,y)=>[(RX+x)*S,(RY+y)*S]);},0);
  rmSpin();rmBackdrop(skyState().night);roomOrigin();deskSpot();
  rmScene();rmView.begin();rmAlive(t);rmPeople(t);rmView.show(rmPicCv.getContext('2d'));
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
  const k=id+(id==='rug'?'':rmColKey(id));if(!rmPics[k]){const F=[],it=RM_IT[id];if(!rmView1)rmView1=rvMake();
    if(id==='rug'){const C=RM_COL.mint,L=rmPen(F,1,[39,41,0],30,26);[[0,C[1]],[2,C[2]],[5,C[3]],[7,C[2]]].forEach(([i,q])=>L.top(i,i,0,30-2*i,26-2*i,q));F.forEach(f=>f.id=1);}else{rmFaces(F,id,[54-Math.round(it.w/2),54-Math.round(it.d/2),0]);F.forEach(f=>f.id=1);}
    rmView1.still(F,id==='rug'?{}:{1:rmLine(id)},[],null,null);rmView1.begin();const a=rmCv(RV_W,RV_H);rmView1.show(a.getContext('2d'));const b=rmView1.boxes[1];c=rmPics[k]=rmCv(b[2]-b[0]+3,b[3]-b[1]+3);c.getContext('2d').drawImage(a,1-b[0],1-b[1]);}
  c=rmCv(rmPics[k].width,rmPics[k].height);c.getContext('2d').drawImage(rmPics[k],0,0);return c;}

/* ---------- turning (Sisi, 26 Dec 2026: free turning was "confusing"): four fixed views, one per corner, always from the same height.
   A swipe sideways follows the finger and clicks into the next corner (a short one goes back). Until you have turned it once yourself,
   the room swings into place as a hint without words ---------- */
let rmGoal=RV_YAW,rmSwing=0,rmSpinT=0;
const RM_SWIPE=.0096;   /* radians per game pixel */
function rmFront(){rmGoal=RV_YAW;rmView.cam(RV_YAW,RV_TILT);let known=true;try{known=!!localStorage.getItem('garden-room-turn');}catch(e){}rmSwing=known||matchMedia('(prefers-reduced-motion: reduce)').matches?0:performance.now();}
function rmSpin(){const now=performance.now(),dt=Math.min(.05,(now-rmSpinT)/1000);rmSpinT=now;
  if(rmSwing){const k=(now-rmSwing)/900;if(k>=1){rmSwing=0;rmView.cam(RV_YAW,RV_TILT);}else rmView.cam(RV_YAW+Math.pow(1-k,3)*.5,RV_TILT);return;}
  if(hfDrag&&hfDrag.moved&&!hfDrag.id||rmView.yaw===rmGoal)return;const q=rmGoal-rmView.yaw;
  if(Math.abs(q)<.012){rmGoal=RV_YAW+((Math.round((rmGoal-RV_YAW)*2/Math.PI)%4+4)%4)*Math.PI/2;rmView.cam(rmGoal,RV_TILT);}else rmView.cam(rmView.yaw+q*(1-Math.exp(-11*dt)),RV_TILT);}
/* arrow keys mean the picture: up is away from you, however the room stands */
function rmKeys(dx,dy){const [u,v]=rmView.dirIn(dx,dy),x=u-v,y=(u+v)/2,l=Math.hypot(x,y)||1,k=Math.hypot(dx,dy);return [x/l*k,y/l*k];}

/* ---------- one finger in the room: a tap, a turn, or (while decorating) carrying a piece. Near a wall a piece turns its back to
   that wall by itself. A dashed place shows where it lands; bought things can go into the Store box. ---------- */
let hfDrag=null;   /* {pid,cx,cy,id (null = the room itself),p,moved,...} */
function hfDragDown(e){if(scene!=='house'||hroom!==0)return false;if(!e.isPrimary||hfDrag)return true;
  if(rmSwing){rmSwing=0;rmView.cam(RV_YAW,RV_TILT);}
  const lx=e.clientX/S-RX,ly=e.clientY/S-RY,id=rmBarOn&&!visiting?rmHit(lx,ly):null,d=hfDrag={pid:e.pointerId,cx:e.clientX,cy:e.clientY,x:e.clientX,y:e.clientY,ts:[],id,moved:false};
  if(id){const p=d.p=rmAt(id).slice();if(RM_IT[id].wall){const w=rmView.wall(p[2],lx,ly)||[p[0],p[1]];d.go=w[0]-p[0];d.gz=w[1]-p[1];}else{const [a,b]=rmDim(id,p[2]);d.m=[p[0]+a/2,p[1]+b/2];}}
  try{cvs.setPointerCapture(e.pointerId);}catch(er){}return true;}
function rmDragTo(d,e){const lx=e.clientX/S-RX,ly=e.clientY/S-RY,it=RM_IT[d.id];
  if(it.wall){let best=null,bd=1e9;for(let r=0;r<4;r++){const w=rmView.sees(r)&&rmView.wall(r,lx,ly);if(!w)continue;const q=Math.max(0,-w[0],w[0]-RM_N)+Math.max(0,-w[1]-20,w[1]-RM_WH-20);if(q<bd){bd=q;best=[r,...w];}}if(!best)return;
    const [r,o,z]=best,same=r===d.p[2],q=[Math.round(clamp(o-(same?d.go:it.w/2),2,RM_N-2-it.w)),Math.round(clamp(z-d.gz,26,RM_WH-4-it.h)),r],{L}=rmLay(),box=[q[0],q[1],q[0]+it.w,q[1]+it.h];
    if(r===2&&rmOver(box,[RM_DU-12,0,RM_DU+12,51]))return;
    if(!RM_IDS.some(k=>k!==d.id&&RM_IT[k].wall&&L[k]&&L[k][2]===r&&rmOver(box,[L[k][0]-1,L[k][1]-1,L[k][0]+RM_IT[k].w+1,L[k][1]+RM_IT[k].h+1])))d.p=q;return;}
  const [x,y]=rmView.dirIn((e.clientX-d.cx)/S,(e.clientY-d.cy)/S),u=clamp(d.m[0]+x,0,RM_N),v=clamp(d.m[1]+y,0,RM_N);let r=d.p[2];
  if(it.w!==it.d&&d.id!=='rug'){const h=Math.min(it.w,it.d)/2,far=[v-h,u-h,RM_N-v-h,RM_N-u-h],k=far.indexOf(Math.min(...far));if(far[k]<7)r=k;}
  const [a,b]=rmDim(d.id,r);d.p=rmInside(d.id,[u-a/2,v-b/2,r]);[[0,a],[1,b]].forEach(([i,w])=>{if(d.p[i]<5)d.p[i]=1;if(d.p[i]>RM_N-5-w)d.p[i]=RM_N-1-w;});}
cvs.addEventListener('pointermove',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;
  if(!d.moved){if(Math.hypot(e.clientX-d.cx,e.clientY-d.cy)<8)return;d.moved=true;if(d.id){d.lp=d.p;av.target=null;rmSel=d.id;rmHeld=true;try{Sfx.lift();}catch(er){}buzzNow('tap');}else{try{localStorage.setItem('garden-room-turn','1');}catch(er){}d.yaw=rmView.yaw;d.x=e.clientX;}}
  if(!d.id){rmView.cam(d.yaw-clamp((e.clientX-d.x)/S*RM_SWIPE,-Math.PI/2,Math.PI/2),RV_TILT);d.ts.push([performance.now(),e.clientX]);while(d.ts.length>2&&d.ts[d.ts.length-1][0]-d.ts[0][0]>100)d.ts.shift();return;}
  rmDragTo(d,e);if(RM_IT[d.id].s||d.id==='rug'&&hereOwns('rug'))binShow(true,e);
  if(Math.abs(d.p[0]-d.lp[0])+Math.abs(d.p[1]-d.lp[1])>=10){d.lp=d.p;try{Sfx.tick(.2);}catch(er){}}});
cvs.addEventListener('pointerup',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;
  if(!d.moved){gardenDown(e);return;}   /* no swipe: an ordinary tap */
  if(!d.id){const w=e.clientX-d.x,a=d.ts[0],b=d.ts[d.ts.length-1],fast=d.ts.length>1&&performance.now()-b[0]<80&&(b[1]-a[1])/Math.max(8,b[0]-a[0]);   /* a quick flick or a sixth of the screen (at most 90 px): the next corner */
    if(Math.abs(w)>Math.min(90,innerWidth/6)||Math.abs(w)>16&&Math.abs(fast)>.3&&fast*w>0){rmGoal-=Math.sign(w)*Math.PI/2;buzzNow('tap');try{Sfx.tick(.2);}catch(er){}}return;}
  const inBin=!binEl.hidden&&binOver(e);binShow(false);if(inBin){rmStow(d.id);return;}
  const p=RM_IT[d.id].wall?d.p:rmNear(d.id,d.p,rmLay().L);if(!p){try{Sfx.tick(.6);}catch(er){}return;}
  rmPut(d.id,p);try{Sfx.drop();}catch(er){}buzz('drop');if(rmBarOn)rmPaint();});
cvs.addEventListener('pointercancel',e=>{const d=hfDrag;if(!d||d.pid!==e.pointerId)return;hfDrag=null;binShow(false);});
function rmStow(id){const w=wallet();w.off=w.off||{};w.off[id]=(w.off[id]||0)+1;saveWallet();try{Sfx.stow();}catch(er){}binStore(id);if(rmSel===id){rmSel='bed';rmHeld=false;}if(rmBarOn)rmPaint();}
function rmPut(id,p){const w=wallet();w.rm=w.rm||{z:1};w.rm.p=w.rm.p||{};w.rm.p[id]=p;saveWallet();
  if(rmBlocked(av.x,av.y)){const [u,v]=rmUV(av.x,av.y);let b=null,bd=1e9;for(let a=6;a<RM_N-4;a+=2)for(let c=6;c<RM_N-4;c+=2){const d=(a-u)**2+(c-v)**2;if(d<bd&&!rmSolid(a,c,2)){bd=d;b=[a,c];}}if(b)[av.x,av.y]=rmXY(...b);}}   /* never stuck inside it */

/* ---------- the bar: Walls, Floor, Things, Colours ---------- */
let rmBarOn=false,rmTab='Walls',rmSel='bed',rmHeld=true;   /* rmHeld: the picked piece shows its rim and its buttons */
const rmBar=document.createElement('div');rmBar.id='rmBar';rmBar.hidden=true;document.body.appendChild(rmBar);
const rmWide=()=>innerWidth>=1180;
function rmOpen(tab){if(visiting||scene!=='house'||hroom!==0)return;if(deskSit)standDesk();napping=false;napT=0;rmBarOn=true;rmHeld=true;if(tab)rmTab=tab;if(!rmLay().L[rmSel])rmSel='bed';document.body.classList.add('rmon');rmBar.hidden=false;setPrompt(null);rmPaint();try{Sfx.paper();}catch(e){}}
function rmShut(){if(!rmBarOn)return;rmBarOn=false;document.body.classList.remove('rmon');rmBar.hidden=true;}
function rmSelect(id){rmSel=id;rmHeld=true;try{Sfx.click();}catch(e){}rmPaint();}
function rmSet(k,v){const w=wallet();w.rm=w.rm||{z:1};if(k==='c'){w.rm.c=w.rm.c||{};w.rm.c[rmSel]=v;}else w.rm[k]=v;saveWallet();try{Sfx.pop();}catch(e){}buzz('tap');rmPaint();}
/* a roll of wallpaper, a tile of floor, a pot of paint */
function rmRollPic(w){const c=rmCv(26,28);rmInto(c.getContext('2d'),()=>{R(2,0,22,28,'#2a2430');R(1,1,24,26,'#2a2430');for(let o=0;o<22;o++)for(let z=0;z<24;z++)R(2+o,25-z,1,1,w.f(o+1,z)||w.w);R(2,1,22,1,shade(w.w,.35));R(22,1,2,25,shade(w.w,-.2));});return c;}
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
window.__hf={at:id=>(rmAt(id)||[]).slice(),drag:()=>hfDrag?{id:hfDrag.id,moved:hfDrag.moved}:null,free:(id,u,v,r)=>rmFits(id,[u,v,r||0],rmLay().L),rm:()=>JSON.parse(JSON.stringify(hereW().rm||{})),
  near:id=>{const [x,y]=rmEye(...rmSpot(id));return [(RX+x)*S,(RY+y)*S];},floor:(u,v)=>{const [x,y]=rmView.pic(u,v,0);return [(RX+x)*S,(RY+y)*S];},reach:()=>RM_IDS.filter(id=>rmAt(id)).map(id=>[id,!rmSolid(...rmUV(...rmSpot(id)))]),
  view:(yaw,tilt)=>{if(yaw!==undefined){rmSwing=0;rmGoal=yaw*Math.PI/180;rmView.cam(rmGoal,tilt*Math.PI/180);}return [Math.round(rmView.yaw*180/Math.PI),Math.round(rmView.tilt*180/Math.PI),!!(rmView.yaw!==rmGoal||rmSwing)];},
  screen:id=>{const b=rmBoxOf(id),[ax,ay]=rmEye(av.x,av.y),mx=(b[0]+b[2])/2,my=(b[1]+b[3])/2;let best=[mx,my],bd=1e9;for(let y=Math.ceil(b[1]);y<b[3];y+=2)for(let x=Math.ceil(b[0]);x<b[2];x+=2){const d=Math.hypot(x-mx,y-my);if(d<bd&&rmHit(x,y)===id&&Math.hypot(x-ax,(y-ay+10)*.8)>12){bd=d;best=[x,y];}}return [(best[0]+RX)*S,(best[1]+RY)*S];}};
