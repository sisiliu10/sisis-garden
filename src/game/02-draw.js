/* ================= winter: snow in December (Sisi, 4 Dec 2026), only on the hedges, mountains and the roof; the lawn
   stays green (Sisi, 6 Dec 2026: the white lawn "doesn't look that good") ================= */
// From the device date; 'garden-season' in localStorage ('winter' or 'none') overrides it for tests and screenshots.
let winC=null,winT=0;
function winterOn(){const n=Date.now();if(winC!==null&&n-winT<60000)return winC;winT=n;let o=null;try{o=localStorage.getItem('garden-season');}catch(e){}
  winC=o==='winter'?true:o==='none'?false:new Date().getMonth()===11;return winC;}
const SNW={hi:'#ffffff',b:'#edf3f9',lo:'#d2dfeb',sh:'#c4d3e3',dk:'#a9bbd0'};
// a snow cap on a round bush drawn with disc(cx,cy,r): two or three white rows, the lowest one ragged and shaded
function snowCap(cx,cy,r){const cap=r>=5?3:2;
  for(let j=0;j<cap;j++){const dy=-r+j,w=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy+r*.6)));
    if(j<cap-1)R(cx-w,cy+dy,2*w+1,1,j===0?SNW.hi:SNW.b);
    else for(let k=-w;k<=w;k++){if(((cx+k)*7+r)%5<3)R(cx+k,cy+dy,1,1,k>0?SNW.sh:SNW.b);}}}
/* ================= background ================= */
function drawBG(){const W0=W;W=BW;try{drawBGIn();}finally{W=W0;}}   // the whole garden's width, also when zoomed in
function drawBGIn(){
  X=bgc; const r=rng(7), hz=OY+104, win=winterOn();
  worldEl.classList.remove('snow');   // the lawn is green all year, so the plant names keep their usual colours
  // sky: one smooth gradient row by row (no hard colour bands)
  {const a=[0x6f,0xa6,0xe3],b=[0x9c,0xc8,0xf1];R(0,0,W,H,'#6fa6e3');
   for(let y=0;y<hz;y++){const k=Math.pow(Math.max(0,(y-(hz-90))/90),1.5);X.fillStyle='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';X.fillRect(0,y,W,1);}}
  for(let x=-6;x<W+12;x+=8+Math.floor(r()*6)){const rr=5+Math.floor(r()*7),y=hz-10-Math.floor(r()*8);disc(x,y,rr,'#dcefff');disc(x-1,y-1,rr-1,'#ffffff');}
  R(0,hz-6,W,10,'#dcefff');
  for(let x=0;x<W;x++){const h=15+6*Math.sin(x*.032+1)+4*Math.sin(x*.09+2)+2*Math.sin(x*.21);R(x,Math.round(hz-h+6),1,Math.round(h+10),'#a8e0da');R(x,Math.round(hz-h+6),1,1,'#c4ece6');
    if(win){const y=Math.round(hz-h+6),c=2+Math.round(Math.max(0,h-14)/2.5)+((x*5)%7<2?1:0);R(x,y,1,c,'#eef6f8');R(x,y,1,1,SNW.hi);R(x,y+c,1,1,'#cfe6e8');}}
  for(let x=0;x<W;x++){const h=9+5*Math.sin(x*.047+3)+3*Math.sin(x*.13+1);R(x,Math.round(hz-h+10),1,Math.round(h+10),'#86d0c4');R(x,Math.round(hz-h+10),1,1,'#a3ddd2');
    if(win){const y=Math.round(hz-h+10),c=1+((x*3)%5<2?1:0)+(h>13?1:0);R(x,y,1,c,'#e4f1f0');R(x,y,1,1,'#f6fbfb');}}
  const top=x=>Math.round(OY+116+3*Math.sin(x*.045)+2*Math.sin(x*.12+1));
  for(let x=0;x<W;x++) R(x,top(x),1,OY+144-top(x),'#5aa84a');
  for(let i=0;i<Math.ceil(W/38);i++){const x=Math.floor(r()*W),y=OY+122+Math.floor(r()*8);ell(x,y,9+Math.floor(r()*6),4,'#7b4f33');ell(x-1,y-1,8+Math.floor(r()*4),3,'#9a6a46');ell(x-2,y-2,4,1,'#b4825a');}
  for(let x=-4;x<W+8;x+=5+Math.floor(r()*5)){const y=top(x)+2+Math.floor(r()*5),rr=3+Math.floor(r()*4);disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-1,y-rr+1,2,1,'#6cbc58');if(win)snowCap(x,y,rr);}
  for(let x=-4;x<W+8;x+=7+Math.floor(r()*7)){const y=OY+134+Math.floor(r()*6),rr=3+Math.floor(r()*3);disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#58a84a');if(win)snowCap(x,y,rr);}
  // hedge flowers, not in December: flowers between snow caps clash (Vera); r() is still drawn, so nothing else moves
  for(let i=0;i<W/6;i++){const x=Math.floor(r()*W),y=OY+120+Math.floor(r()*20),c=r()<.7?'#e2483c':'#f3a73a';if(win)continue;R(x-1,y,3,1,c);R(x,y-1,1,3,c);R(x,y,1,1,'#ffd9a0');}
  const gt=OY+140;
  const L=['#7dc46c','#6bb35c','#74bd64','#6bb35c','#8fd17c'];
  R(0,gt,W,TH-gt,L[0]);
  for(let x=0;x<W;x++){if(Math.sin(x*.7)+Math.sin(x*.23)>.3)R(x,gt,1,1,L[1]);}
  R(0,gt+1,W,1,L[2]);
  const n=Math.floor(W*(TH-gt)/90);
  for(let i=0;i<n;i++){const x=Math.floor(r()*W),y=gt+4+Math.floor(r()*(TH-gt-4)),c=r()<.5?L[3]:L[3],two=r()<.3;}   /* no evenly scattered tufts: they grow in clumps now (gdGround); r() is still drawn so the rest stays put */
  /* no loose flowers in the grass (Sisi, 14 Dec 2026: "the single bushes and flowers are annoying") */
  // skills area: path, hedge with a gate
  const fy=OY+446;
  for(let i=0;i<36;i++)r();   /* the old straight path drew these; kept so the hedge and pond below stay as they were */
  gdGround(win);
  drawPondBG(r);
  for(let x=-4;x<W+8;x+=6){if(x>OX+98&&x<OX+142||x<OX+40||x>OX+200)continue;   /* only either side of the gate, ending in plant groups (14 Dec 2026: no hedge cutting the garden in floors) */disc(x,fy,4,'#3c8a3a');disc(x-1,fy-1,3,'#4f9e43');R(x-1,fy-3,2,1,'#6cbc58');if(win)snowCap(x,fy,4);if(r()<.25&&!win){R(x+1,fy-2,1,1,'#e2483c');}}
  [OX+100,OX+137].forEach(gx=>{R(gx,fy-7,3,11,'#7a4a2c');R(gx,fy-7,3,1,'#a8714a');R(gx+2,fy-6,1,10,'#5a3420');if(win){R(gx,fy-9,3,2,SNW.b);R(gx,fy-9,2,1,SNW.hi);R(gx+2,fy-8,1,1,SNW.sh);}});
  // pool deck in the middle of the garden
  const P={x0:OX+POOL.x0,x1:OX+POOL.x1,y0:OY+POOL.y0,y1:OY+POOL.y1};
  /* a wooden deck round the pool (14 Dec 2026: no grey concrete): an ink edge, warm planks, a shadow under the rim */
  X.globalAlpha=.22;R(P.x0-6,P.y1+8,P.x1-P.x0+14,2,'#13240f');X.globalAlpha=1;
  R(P.x0-8,P.y0-8,P.x1-P.x0+16,P.y1-P.y0+16,'#3b2a22');R(P.x0-7,P.y0-7,P.x1-P.x0+14,P.y1-P.y0+14,'#c99b5c');
  for(let y=P.y0-7;y<P.y1+7;y++){const k=(y-P.y0+7)%4;if(k===3)R(P.x0-7,y,P.x1-P.x0+14,1,'#8a5a36');else if(k===0)R(P.x0-7,y,P.x1-P.x0+14,1,'#dfa868');
    if(k<3)for(let x=P.x0-7+((Math.floor((y-P.y0+7)/4)*13)%23);x<P.x1+7;x+=23)R(x,y,1,1,'#8a5a36');}
  R(P.x0-1,P.y0-1,P.x1-P.x0+2,P.y1-P.y0+2,'#6b4430');
  [P.x0+6,P.x0+12].forEach(lx=>{R(lx,P.y0-6,1,9,'#e6e6e6');R(lx+1,P.y0-6,1,9,'#9a9a9a');});R(P.x0+6,P.y0-2,7,1,'#cfcfcf');
  X=g;
}
/* the garden's ground (Sisi, 14 Dec 2026, third round: grey paths looked like concrete, cross hedges cut the garden into
   floors, rounded areas looked like UI boxes, trees stood in rows; "no curvy paths, more symmetric, more character,
   still a simple pixel style"):
   - sand paths, straight and symmetric about the fountain: the spine down the middle, one cross at the playground, the
     cottage path straight down with one 45 degree step into the square; joins get a small rounded fillet;
   - a clean rim, a quiet dirt texture on a fixed grid and a few pebbles;
   - the fountain square in warm cobbles, two benches;
   - the playground's sand is an organic patch with a ragged rim, no frame;
   - plants grow in mixed groups (a big tree, a smaller one of another kind, shrubs, tall grass, flowers in summer)
     that frame the areas; no loose single bushes or flowers. Background only, never blocks walking. */
const GD_PATHS=[
  {w:12,c:1,p:[[120,272],[120,280],[114,324],[120,372],[125,410],[120,446],[117,500],[120,560],[123,604],[120,640],[120,648]]},   /* the spine, gently swaying, straight at the square, the cross, the gate and the jetty */
  {w:10,c:1,p:[[61,160],[61,166],[60,200],[68,228],[86,246],[96,252]]},   /* the cottage door down to the square in one soft bend */
  {w:10,p:[[120,372],[150,372]]},                                  /* across to the pool deck */
  {w:10,p:[[120,372],[104,372]]},                                   /* across into the sand */
  {w:10,p:[[120,512],[94,512]]},                                   /* to the order board */
];
const GD_SQ={rx:44,ry:20,dy:6};                                    /* the fountain square */
const GD_YARDS=[{cx:56,cy:540,rx:50,ry:40,s:2},{cx:182,cy:560,rx:54,ry:20,s:5}];   /* packed earth: the washing line and the board, the crate and the berry bush */
const GD_COURT={cx:61,cy:172,rx:48,ry:11};                         /* cobbles in front of the cottage, from the compost to the mailbox */
const GD_SAND=[{cx:56,cy:370,rx:50,ry:42,s:1},{cx:196,cy:336,rx:42,ry:14,s:4}];   /* the playground's sand */
let gdMaskC=null;
const gdInBlob=(A,x,y)=>{const dx=(x+.5-A.cx)/A.rx,dy=(y+.5-A.cy)/A.ry,a=Math.atan2(dy,dx),k=1+.07*Math.sin(3*a+A.s)+.05*Math.sin(5*a+2*A.s)+.03*Math.sin(9*a+A.s);return Math.pow(Math.abs(dx),2.6)+Math.pow(Math.abs(dy),2.6)<=k;};
function gdMask(){if(gdMaskC)return gdMaskC;const MW=CW,MH=WORLD_H,m=new Uint8Array(MW*MH);
  const put=(x,y)=>{if(x>=0&&y>=0&&x<MW&&y<MH)m[y*MW+x]=1;};
  /* a curved path (c): a Catmull-Rom curve through its points, drawn with a round brush */
  GD_PATHS.filter(P=>P.c).forEach(P=>{const pts=P.p,h=P.w/2;for(let i=1;i<pts.length-2;i++){const a=pts[i-1],b=pts[i],c=pts[i+1],d=pts[i+2],n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*4);
    for(let k=0;k<=n;k++){const t=k/n,t2=t*t,t3=t2*t,f=j=>.5*(2*b[j]+(-a[j]+c[j])*t+(2*a[j]-5*b[j]+4*c[j]-d[j])*t2+(-a[j]+3*b[j]-3*c[j]+d[j])*t3),px=f(0),py=f(1);
      for(let y=Math.floor(py-h);y<=Math.ceil(py+h);y++)for(let x=Math.floor(px-h);x<=Math.ceil(px+h);x++){const dx=x+.5-px,dy=y+.5-py;if(dx*dx+dy*dy<=h*h)put(x,y);}}}});
  GD_PATHS.filter(P=>!P.c).forEach(P=>{const [a,b]=P.p,h=P.w/2,n=Math.ceil(Math.hypot(b[0]-a[0],b[1]-a[1])*4),dg=a[0]!==b[0]&&a[1]!==b[1];
    for(let k=0;k<=n;k++){const px=a[0]+(b[0]-a[0])*k/n,py=a[1]+(b[1]-a[1])*k/n;
      for(let y=Math.floor(py-h);y<=Math.ceil(py+h);y++)for(let x=Math.floor(px-h);x<=Math.ceil(px+h);x++){const dx=Math.abs(x+.5-px),dy=Math.abs(y+.5-py);if(dg?dx+dy<=h*1.42:dx<=h&&dy<=h)put(x,y);}}});
  {const cx=FOUNT.x,cy=FOUNT.y+GD_SQ.dy,RX=GD_SQ.rx,RY=GD_SQ.ry;for(let y=-RY;y<=RY;y++)for(let x=-RX;x<=RX;x++)if(x*x/(RX*RX)+y*y/(RY*RY)<=1)put(cx+x,cy+y);}
  GD_YARDS.forEach(A=>{for(let y=A.cy-A.ry-4;y<=A.cy+A.ry+4;y++)for(let x=A.cx-A.rx-4;x<=A.cx+A.rx+4;x++)if(gdInBlob(A,x,y))put(x,y);});
  {const C=GD_COURT;for(let y=-C.ry;y<=C.ry;y++)for(let x=-C.rx;x<=C.rx;x++)if(Math.pow(Math.abs(x/C.rx),2.4)+Math.pow(Math.abs(y/C.ry),2.4)<=1)put(C.cx+x,C.cy+y);}
  /* closing by 3: every join gets a small rounded fillet */
  const K=4,off=[];for(let y=-K;y<=K;y++)for(let x=-K;x<=K;x++)if(x*x+y*y<=K*K+1)off.push([x,y]);
  const morph=(src,grow)=>{const o=new Uint8Array(MW*MH);for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){let v=grow?0:1;
    for(const [dx,dy] of off){const X2=x+dx,Y2=y+dy,s=X2>=0&&Y2>=0&&X2<MW&&Y2<MH?src[Y2*MW+X2]:0;if(grow&&s){v=1;break;}if(!grow&&!s){v=0;break;}}o[y*MW+x]=v;}return o;};
  const c=morph(morph(m,1),0);
  GD_SAND.forEach(A=>{for(let y=A.cy-A.ry-4;y<=A.cy+A.ry+4;y++)for(let x=A.cx-A.rx-4;x<=A.cx+A.rx+4;x++)if(x>=0&&y>=0&&x<MW&&y<MH&&!c[y*MW+x]&&gdInBlob(A,x,y))c[y*MW+x]=2;});
  gdMaskC=c;return c;}
function gdOnPath(x,y,pad){const m=gdMask(),MW=CW;for(let dy=-pad;dy<=pad;dy++)for(let dx=-pad;dx<=pad;dx++){const X2=x+dx,Y2=y+dy;if(X2>=0&&Y2>=0&&X2<MW&&Y2<WORLD_H&&m[Y2*MW+X2])return true;}return false;}
function gdBush(x,y,rr,win,c){c=c||['#2f7a3a','#3c8a3a','#4f9e43','#6cbc58'];X.globalAlpha=.22;ell(x+2,y+rr,rr,2,'#13240f');X.globalAlpha=1;disc(x,y,rr+1,'#10241a');disc(x+1,y+1,rr,c[0]);disc(x,y,rr,c[1]);disc(x-1,y-1,rr-1,c[2]);R(x-2,y-rr+1,3,1,c[3]);if(win)snowCap(x,y,rr);}
/* a wooden bench seen from the front */
function gdBench(x,y,win){X.globalAlpha=.22;ell(x+2,y+3,11,2,'#13240f');X.globalAlpha=1;R(x-9,y-10,19,3,'#2a2430');R(x-10,y-5,21,4,'#2a2430');R(x-8,y-9,17,1,'#3b2a22');R(x-8,y-8,17,2,'#8a5a36');R(x-8,y-8,17,1,'#c99b5c');R(x-7,y-6,1,2,'#3b2a22');R(x+7,y-6,1,2,'#3b2a22');
  R(x-9,y-4,19,1,'#3b2a22');R(x-9,y-3,19,2,'#c99b5c');R(x-9,y-1,19,1,'#8a5a36');R(x-8,y,2,3,'#3b2a22');R(x+7,y,2,3,'#3b2a22');
  if(win){R(x-8,y-10,17,1,SNW.hi);R(x-9,y-5,19,1,SNW.b);}}
/* tall grass: a few blades in two greens */
function gdGrass(x,y,n){for(let i=0;i<n;i++){const bx=x+i*2-n,h=3+((i*5+x)%3);R(bx,y-h,1,h,i%2?'#4f9e43':'#3c8a3a');if(i%3===1)R(bx+1,y-h+1,1,h-1,'#6bb35c');}}
/* a mixed group: trees of the forest's own kinds (oak, birch, fir), shrubs in two greens, tall grass, flowers in summer.
   Each entry: [kind, dx, dy, size]; drawn back to front. */
const GD_SHRUB2=['#3a6e2a','#4a7a32','#5c9a3c','#84bc52'];
function gdGroup(x,y,G,win){const L=G.map(([k,dx,dy,s],i)=>({k,x:x+dx,y:y+dy,s,i})).sort((a,b)=>a.y-b.y);
  L.forEach(e=>{if(e.k==='oak'||e.k==='birch'||e.k==='fir'){const cv=wdSpr(e.k,e.s,11+e.i*17+x,e.k==='birch'?0:e.i%2,0);X.globalAlpha=.22;ell(e.x,e.y,Math.max(3,Math.round(cv.width*.3)),2,'#13240f');X.globalAlpha=1;X.drawImage(cv,e.x-((cv.width-1)>>1),e.y-cv.height+1);}
    else if(e.k==='bush')gdBush(e.x,e.y-e.s,e.s,win);else if(e.k==='bush2')gdBush(e.x,e.y-e.s,e.s,win,GD_SHRUB2);
    else if(e.k==='grass')gdGrass(e.x,e.y,e.s);
    else if(e.k==='st'){for(let j=0;j<e.s;j++){const sx=e.x+j*6-3,sy=e.y-(j%2),w=j%2?4:6;X.globalAlpha=.22;R(sx+1,sy+1,w,1,'#13240f');X.globalAlpha=1;   /* a rounded field stone, lit from the top left */
      R(sx+1,sy-4,w-2,1,'#2a2430');R(sx,sy-3,w,3,'#2a2430');R(sx+1,sy,w-2,1,'#2a2430');R(sx+1,sy-3,w-2,3,'#9f9ca2');R(sx+1,sy-3,w-3,2,'#cfd6da');R(sx+1,sy-3,1,1,'#eef3f2');if(win)R(sx+1,sy-4,w-2,1,SNW.hi);}}
    else if(e.k==='fl'&&!win){[[0,0],[3,1],[-3,1],[1,-2]].slice(0,e.s).forEach(([a,b],j)=>{const c=['#e2483c','#f4a7b9','#ffd23f','#ffffff'][(j+e.i)%4];R(e.x+a,e.y+b-2,1,2,'#3c8a3a');R(e.x+a-1,e.y+b-3,3,1,c);R(e.x+a,e.y+b-4,1,3,c);R(e.x+a,e.y+b-3,1,1,'#ffd23f');});}});}
function gdGround(win){const o=OX,q=OY,m=gdMask(),MW=CW,MH=WORLD_H,at=(x,y)=>x>=0&&y>=0&&x<MW&&y<MH?m[y*MW+x]:0;
  const sq=(x,y)=>{const dx=(x-FOUNT.x)/(GD_SQ.rx-2),dy=(y-FOUNT.y-GD_SQ.dy)/(GD_SQ.ry-2);return dx*dx+dy*dy<=1;};
  const court=(x,y)=>{const C=GD_COURT;return Math.pow(Math.abs((x-C.cx)/(C.rx-2)),2.4)+Math.pow(Math.abs((y-C.cy)/(C.ry-2)),2.4)<=1;};
  /* the lawn is not one flat green: soft patches in a darker and a lighter green (2 px steps at their edges), tufts of
     grass gathered in clumps, daisies in little drifts in summer (Sisi, 14 Dec 2026: "the green is very flat") */
  {const nz=(x,y)=>Math.sin(x*.045+y*.013)+Math.sin(y*.052-x*.021+1.7)*.8+Math.sin((x+y)*.09+.4)*.35;
    for(let y=148;y<MH;y+=2)for(let x=0;x<MW;x+=2){const v=nz(x,y);if(v>1.15)R(o+x,q+y,2,2,'#6bb35c');else if(v<-1.35)R(o+x,q+y,2,2,'#8fd17c');}
    const r=rng(17);for(let i=0;i<46;i++){const cx=Math.floor(r()*MW),cy=150+Math.floor(r()*(MH-160)),n=3+Math.floor(r()*4);
      for(let j=0;j<n;j++){const x=cx+Math.round((r()-.5)*14),y=cy+Math.round((r()-.5)*6);if(at(x,y)||at(x+3,y))continue;const c=nz(x,y)>.6?'#4f9e43':'#5c9a3c';R(o+x,q+y-2,1,3,c);R(o+x+2,q+y-1,1,2,c);R(o+x+1,q+y-3,1,4,j%2?'#6bb35c':c);}}
    if(!win)for(let i=0;i<14;i++){const cx=Math.floor(r()*MW),cy=150+Math.floor(r()*(MH-160));for(let j=0;j<5;j++){const x=cx+Math.round((r()-.5)*12),y=cy+Math.round((r()-.5)*5);if(at(x,y)||nz(x,y)>1.15)continue;R(o+x,q+y-1,1,1,'#ffffff');R(o+x-1,q+y,3,1,'#ffffff');R(o+x,q+y+1,1,1,'#ffffff');R(o+x,q+y,1,1,'#ffd23f');}}}
  /* sand of the playground: a ragged darker rim, lighter towards the top left, a quiet texture */
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(at(x,y)!==2)continue;const e=at(x,y-1)!==2||at(x,y+1)!==2||at(x-1,y)!==2||at(x+1,y)!==2;
    X.fillStyle=e?(at(x,y+1)!==2?'#bc966c':'#c99b5c'):'#d9c4a3';X.fillRect(o+x,q+y,1,1);}
  for(let gy=0;gy<MH;gy+=5)for(let gx=((gy/5)%2)*3;gx<MW;gx+=7){const h=(gx*73+gy*151)%23,x=gx+h%4,y=gy+(h>>2)%3;if(h<7&&at(x,y)===2&&at(x-2,y)===2&&at(x+3,y)===2&&at(x,y-2)===2&&at(x,y+2)===2)R(o+x,q+y,2,1,'#caa476');}
  /* the paths and the square: rim, a darker lower rim, the light row under the top rim, the dirt itself */
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(at(x,y)!==1)continue;
    const up=at(x,y-1)===1,dn=at(x,y+1)===1,lf=at(x-1,y)===1,rt=at(x+1,y)===1;let c;
    if(!up||!lf||!rt)c='#c69f72';else if(!dn)c='#bc966c';else if(at(x,y-2)!==1)c='#caa476';else c='#dab78c';
    X.fillStyle=c;X.fillRect(o+x,q+y,1,1);}
  /* a quiet dirt texture on a fixed grid and a few pebbles */
  for(let gy=0;gy<MH;gy+=5)for(let gx=((gy/5)%2)*3;gx<MW;gx+=7){const h=(gx*73+gy*151)%23,x=gx+h%4,y=gy+(h>>2)%3;
    if(sq(x,y)||court(x,y)||at(x-2,y)!==1||at(x+3,y)!==1||at(x,y-2)!==1||at(x,y+2)!==1)continue;
    if(h<8)R(o+x,q+y,2,1,'#caa476');else if(h===9&&(gx+gy)%4===0){R(o+x,q+y,2,1,'#cfd6da');R(o+x,q+y+1,2,1,'#9f9ca2');R(o+x,q+y,1,1,'#eef3f2');}}
  /* the fountain square: warm cobbles in staggered rows, mortar lines, a light corner on every stone */
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){if(!sq(x,y)&&!court(x,y))continue;const row=Math.floor(y/4),sx=((x+(row%2)*3)%7+7)%7;
    R(o+x,q+y,1,1,y%4===3||sx===6?'#c69f72':y%4===0&&sx===0?'#f6ead2':'#d9c4a3');}   /* one cobble grid for the square and the court */
  gdBench(o+FOUNT.x-32,q+FOUNT.y+10,win);gdBench(o+FOUNT.x+32,q+FOUNT.y+10,win);
  /* two round flower beds where the square meets the spine: tulips in summer, little box balls under snow in December */
  [[94,284],[146,284]].forEach(([bx,by])=>{const x=o+bx,y=q+by;ell(x,y+1,9,4,'#5a3420');ell(x,y,8,3,'#6b4430');ell(x-1,y-1,6,2,'#8a5a36');
    for(let i=-6;i<=6;i+=3){const fx=x+i,fy=y-1+(Math.abs(i)>3?1:0);if(win){disc(fx,fy,2,'#2f7a3a');R(fx-1,fy-2,2,1,SNW.hi);}else{const c=['#e2483c','#f4a7b9','#ffd23f','#ffffff','#e2483c'][(i+6)/3];R(fx,fy-1,1,3,'#3c8a3a');R(fx-1,fy-3,3,2,c);R(fx,fy-4,1,1,c);}}});
  /* mixed groups framing the areas */
  gdGroup(o+6,q+302,[['oak',0,0,36],['fir',14,8,26],['bush',-4,10,5],['bush2',22,12,4],['grass',8,12,4],['fl',28,10,3]],win);
  gdGroup(o+236,q+292,[['birch',0,0,34],['oak',-14,10,28],['bush2',8,10,5],['bush',-24,14,4],['grass',-6,14,4],['fl',-30,12,2]],win);
  /* the edges grow denser: groups down both sides of the garden */
  gdGroup(o+2,q+212,[['oak',2,0,30],['bush2',12,4,4],['grass',16,6,3],['st',20,8,2]],win);
  gdGroup(o+238,q+372,[['fir',0,0,30],['bush',-10,4,5],['grass',-16,6,4],['fl',-20,6,3]],win);
  gdGroup(o+0,q+420,[['birch',4,0,30],['bush',14,4,4],['st',18,6,2],['fl',22,4,2]],win);
  gdGroup(o+238,q+512,[['oak',0,0,32],['bush2',-12,6,5],['grass',-18,8,3],['st',-22,8,2]],win);
  gdGroup(o+0,q+610,[['fir',2,0,28],['bush',12,4,5],['grass',18,6,3],['fl',22,4,3]],win);
  /* the playground's sand edged by low plants, so it reads as a place */
  gdGroup(o+98,q+336,[['bush2',0,0,4],['grass',6,2,3],['fl',-4,3,2]],win);
  gdGroup(o+14,q+408,[['bush',0,0,4],['grass',-6,2,3],['st',6,3,2]],win);
  gdGroup(o+232,q+344,[['bush',0,0,4],['grass',-6,2,3]],win);
  gdGroup(o+40,q+446,[['fir',-12,0,30],['bush',0,2,5],['bush2',10,4,4],['grass',18,4,3],['fl',-2,6,3]],win);
  gdGroup(o+200,q+446,[['fir',12,0,30],['bush2',0,2,5],['bush',-10,4,4],['grass',-18,4,3],['fl',4,6,3]],win);
}
let clouds=[];
function initClouds(){const r=rng(31);clouds=[];const n=Math.max(4,Math.round(W/60));const tb=OY*.42+76;for(let i=0;i<n;i++)clouds.push({x:r()*W,y:tb+r()*Math.max(4,OY+88-tb),s:4+Math.floor(r()*4),v:1.5+r()*2.5});}
function drawCloud(x,y,s){x=Math.round(x);y=Math.round(y);const parts=[[0,0,s],[s+2,1,s-1],[-s-1,2,s-2],[Math.round(s*.4),-Math.round(s*.6),s-1]];parts.forEach(([a,b,r])=>disc(x+a,y+b+1,r,'#d6ebfb'));parts.forEach(([a,b,r])=>disc(x+a,y+b,r,'#ffffff'));}

/* ================= avatar ================= */
// shoes: plain, duck slippers (yellow, with a beak), rain boots, flip-flops, tall black boots
// tall boots (Sisi, 4 Dec 2026): black patent leather over the knee, slouchy shine, chunky platform sole; the leg itself
// is drawn in boot black (legColor), this adds the shaft, the shine and the sole
const TBOOT={k:'#16141b',hi:'#9c97ae',mid:'#3d3849',sole:'#2a2430'};
function legColor(look){return look.feet==='tall'?TBOOT.k:look.bottom==='pants'?look.bottomColor:look.skin;}
function feetFn(r,kind,O,sk){
  const f=(x,y)=>{
    if(kind==='tall'){r(x,y-3,3,4,TBOOT.k);r(x+1,y-3,1,3,TBOOT.hi);r(x+2,y-1,1,1,TBOOT.mid);r(x,y+1,4,1,TBOOT.sole);return;}
    if(kind==='duck'){r(x,y,3,2,'#f2c94c');r(x,y+1,3,1,'#d9a92a');r(x,y-1,3,1,'#f2c94c');r(x,y-1,1,1,O);r(x+2,y-1,1,1,O);r(x+1,y,1,1,'#f08a24');}
    else if(kind==='boots'){r(x,y-2,3,4,'#4f9e3f');r(x,y-2,3,1,'#78c65e');r(x,y+1,3,1,'#2f6f2a');}
    else if(kind==='flip'){r(x,y,3,1,sk);r(x,y+1,3,1,'#4fb3e8');r(x+1,y,1,1,'#e8506c');}
    else if(kind==='bare'){r(x,y,3,2,sk);r(x,y+1,3,1,shade(sk,-.18));r(x-1,y,1,2,O);r(x+3,y,1,2,O);}   // bare feet (the cave people)
    else r(x,y,3,2,O);};
  f.c=kind==='duck'?'#f2c94c':kind==='boots'?'#4f9e3f':kind==='flip'?'#4fb3e8':kind==='tall'?TBOOT.k:O;return f;
}
// hats from the wardrobe; they sit on top of the hair like the shop hats
function drawHat2(r,h,t,O){
  // knitted bobble hat (Sisi, 4 Dec 2026): same size and detail as the beanie: cream bobble, red with one cream zigzag
  // row, ribbed pink cuff
  if(h==='bobble'){const c='#de5a5f',d='#b5414a',w='#f6e3c3',p='#ee9aa5',pd='#cf7584';r(6,-7,2,2,w);r(7,-6,1,1,'#dcc29a');
    r(4,-5,6,1,c);r(3,-4,8,1,c);r(2,-3,10,2,c);r(10,-4,1,3,d);for(let x=2;x<12;x++)r(x,-3+(x%2),1,1,w);
    r(2,-1,10,2,p);for(let x=3;x<12;x+=2)r(x,-1,1,2,pd);return;}
  if(h==='beanie'){const c='#e8506c',d='#b83a50';r(3,-3,8,1,c);r(2,-2,10,3,c);r(2,0,10,1,d);for(let i=3;i<11;i+=2)r(i,-2,1,2,d);r(6,-5,2,2,'#fff6e0');}
  if(h==='bucket'){r(3,-3,8,3,'#d9c4a3');r(3,-3,8,1,'#eadbbd');r(3,-1,8,1,'#a8875a');r(1,0,12,1,'#bfa57e');r(1,1,12,1,'#a8875a');}
  if(h==='frog'){const c='#6cc04a',d='#4a9a34';r(3,-3,8,2,c);r(2,-1,10,2,c);r(2,0,10,1,d);r(2,-6,4,4,c);r(8,-6,4,4,c);r(3,-5,2,2,'#ffffff');r(9,-5,2,2,'#ffffff');r(4,-4,1,1,O);r(10,-4,1,1,O);r(5,-1,4,1,'#e8506c');}
  if(h==='party'){const c='#4fb3e8';r(6,-8,2,1,c);r(5,-7,4,2,c);r(4,-5,6,2,c);r(3,-3,8,3,c);r(5,-6,1,1,'#f2c94c');r(7,-4,1,1,'#e8506c');r(4,-2,1,1,'#f2c94c');r(9,-2,1,1,'#f2c94c');r(6,-1,1,1,'#e8506c');r(6,-10,2,2,'#f2c94c');}
  if(h==='prop'){r(4,-3,3,1,'#f2c94c');r(7,-3,3,1,'#e8506c');r(3,-2,4,3,'#f2c94c');r(7,-2,4,3,'#e8506c');r(2,1,10,1,'#4f7fe0');r(6,-5,2,2,O);
    if(Math.floor(t*14)%2)r(2,-6,10,1,'#4fb3e8');else{r(5,-6,4,1,'#4fb3e8');r(6,-7,2,1,'#7cf08a');}}
}

// Y2K shrug (Sisi, 4 Dec 2026): a cream bolero worn over the top, long sleeves that flare wide over the hands, tied at the
// chest with two strings hanging down. It sits in the coat slot (one layer at a time).
const SHRUG={c:'#f4eee3',d:'#d9ccb8',k:'#a8987f'};
function shrugDraw(r,back,o,O){
  const {c,d,k}=SHRUG,sw=!!(o.sit&&!o.ride),wide=!sw&&!o.run&&!o.hang;
  if(back){r(2,12,10,3,c);r(2,14,10,1,d);}
  else{   // the bolero runs from the shoulders down to the knot in the middle, two long strings hang from it
    r(2,12,4,1,c);r(8,12,4,1,c);r(2,13,3,1,c);r(9,13,3,1,c);r(2,14,2,1,c);r(10,14,2,1,c);r(5,13,1,1,d);r(8,13,1,1,d);r(4,14,1,1,d);r(9,14,1,1,d);
    r(6,13,2,1,k);r(6,14,1,6,k);r(7,14,1,4,k);}
  if(wide){   // bell sleeves: narrow at the shoulder, very wide at the wrist, the hands disappear inside
    r(0,15,1,2,O);r(1,15,1,2,c);r(-1,17,1,2,O);r(0,17,4,2,c);r(-2,19,1,1,O);r(-1,19,5,1,c);r(-1,20,5,1,O);r(1,16,1,3,d);r(0,19,1,1,d);r(3,15,1,4,d);
    r(13,15,1,2,O);r(12,15,1,2,c);r(14,17,1,2,O);r(10,17,4,2,c);r(15,19,1,1,O);r(10,19,5,1,c);r(10,20,5,1,O);r(12,16,1,3,d);r(13,19,1,1,d);r(10,15,1,4,d);}
}
// tops (Sisi, 4 Dec 2026): not just colours but cuts. tee, stripes, hoodie, turtleneck, crop top, tank top, jumper with a heart.
// Each one changes the outline or a big area (bare arms, bare middle, a hood, a collar up to the chin, wide stripes, a big
// heart), so you can tell them apart on a 14 px figure. A dress or swimsuit replaces the top; under the fur coat it shows
// only down the open front.
function shirtOf(look){return look.bottom==='dress'||look.bottom==='swim'?'':(look.shirt||'tee');}
function lightCol(c){const h=hex(c);return h[0]*.3+h[1]*.59+h[2]*.11>170;}
function bareArms(look){const s=shirtOf(look);return look.coat!=='fur'&&(s==='tank'||s==='crop'||s==='star');}
// the body of the top; arms says where the sleeves are (standing), so stripes can run over them too
function shirtDeco(r,sh,tc,sk,back,arms){
  const td=shade(tc,-.16);
  if(sh==='stripe'){const c=lightCol(tc)?'#2b3550':'#fffdf7';[13,15].forEach(y=>{r(4,y,6,1,c);if(arms){r(2,y,2,1,c);r(10,y,2,1,c);}});}
  // hoodie: the hood frames the face from behind, drawstrings, a big front pocket
  if(sh==='hoodie'){const hd=shade(tc,-.22),hs=lightCol(tc)?shade(tc,-.45):'#fffdf7';
    if(back){r(3,11,8,4,hd);r(4,14,6,1,shade(tc,-.36));}
    else{r(1,7,1,5,hd);r(12,7,1,5,hd);r(2,11,2,1,hd);r(10,11,2,1,hd);r(4,12,6,1,hd);r(6,13,1,2,hs);r(7,13,1,1,hs);r(4,15,6,2,hd);r(4,15,6,1,shade(tc,-.36));}}
  if(sh==='turtle'){const f=shade(tc,-.2);r(4,12,6,1,f);r(5,13,4,1,shade(tc,-.08));}   // a folded collar, and (after the head) up to the chin
  if(sh==='tank'){r(5,12,4,1,sk);if(!back)r(6,13,2,1,sk);}
  if(sh==='crop'){r(4,15,6,1,td);r(4,16,6,2,sk);if(arms){r(2,12,2,2,tc);r(10,12,2,2,tc);}}   // short sleeves, bare middle
  // Y2K star cami (Sisi, 4 Dec 2026, after her reference): nude pink, thin straps, a bow on the straight neckline, a seam under
  // the bust, then a flared babydoll part with darker stars; its pointed hem falls over the skirt (drawn after the bottoms)
  if(sh==='star'){const d=shade(tc,-.24);r(4,12,6,1,sk);r(5,12,1,1,d);r(8,12,1,1,d);r(4,13,6,2,tc);r(4,15,6,1,d);r(4,16,6,2,tc);
    r(4,13,1,5,d);r(9,13,1,5,d);
    if(!back){r(6,13,2,1,d);r(5,13,1,1,shade(tc,-.12));r(8,13,1,1,shade(tc,-.12));r(7,16,1,1,d);r(6,17,3,1,d);}}
  if(sh==='heart'&&!back){const c=tc==='#f4a7b9'?'#fffdf7':'#e8506c';r(4,13,2,1,c);r(8,13,2,1,c);r(4,14,6,1,c);r(5,15,4,1,c);r(6,16,2,1,c);r(4,13,1,1,shade(c,.3));}
}
// side view (profile), used while climbing the slide ladder and sitting on the seesaw (o.seat); dir 1 = facing right, -1 = facing left
function drawAvatarSide(ctx,fx,fy,look,o){
  const ox=Math.round(fx)-7, oy=Math.round(fy)-25, fl=(o.dir||1)<0;
  const r=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(ox+(fl?14-a-w:a),oy+b,w,h);};
  const O='#2a2430',sk=look.skin,skd=shade(sk,-.12),hc=look.hairColor,hd=shade(hc,-.3),hl=shade(hc,.2),bc=look.bottomColor,bd=shade(bc,-.22),B=look.bottom;
  const fur=look.coat==='fur',tc=fur?FUR.base:B==='dress'?bc:B==='swim'?sk:look.top,td=fur?FUR.mid:B==='dress'?bd:shade(tc,-.16),ft=feetFn(r,look.feet,O,sk);
  const st=look.hair,f=o.frame||0,up=f===1,legC=legColor(look),seat=!!o.seat,sh=shirtOf(look),ac=look.coat==='shrug'?SHRUG.c:bareArms(look)?sk:tc;
  // hair that hangs behind the head
  if(st==='long'){r(1,4,5,13,hc);r(1,4,1,13,hd);r(2,16,4,1,hd);r(1,3,1,1,O);r(0,4,1,13,O);r(1,17,5,1,O);}
  if(st==='bob'){r(1,4,5,8,hc);r(1,4,1,8,hd);r(0,4,1,8,O);r(1,12,5,1,O);}
  if(st==='pony'){r(1,3,2,2,hc);r(0,5,2,7,hc);r(0,5,1,7,hd);r(2,3,1,1,'#e85a7a');}
  if(st==='bun'){r(2,-4,2,1,O);r(1,-3,1,1,O);r(4,-3,1,1,O);r(0,-2,1,3,O);r(5,-2,1,3,O);r(1,-2,4,4,hc);r(2,-3,2,1,hc);r(1,-1,1,2,hd);r(2,-2,1,1,hl);}
  // back leg, then back arm (reaching up the ladder)
  const bl=up?0:2;
  if(seat){const dk=shade(legC,-.18);r(8,19,3,1,dk);r(9,20,2,2,dk);r(9,22,3,1,shade(ft.c,-.18));}   // sitting: the far leg hangs down beside the near one
  else{r(5,20,2,3-bl,shade(legC,-.18));ft(5,23-bl);}
  // back arm reaching forward to the rail (other phase than the front arm)
  {const hy=seat?13:up?12:10,c=shade(ac,-.3);r(9,13,2,1,c);r(11,hy+1,2,1,c);r(13,hy,1,1,skd);r(13,hy-1,1,1,skd);}
  // body
  r(4,12,6,6,O);r(5,12,4,6,tc);r(5,17,4,1,td);
  if(!fur){if(sh==='stripe'){const c=lightCol(tc)?'#2b3550':'#fffdf7';r(5,13,4,1,c);r(5,15,4,1,c);}if(sh==='crop'){r(5,15,4,1,td);r(5,16,4,2,sk);}if(sh==='hoodie')r(3,11,3,3,td);if(sh==='heart')r(7,14,2,2,tc==='#f4a7b9'?'#fffdf7':'#e8506c');if(sh==='star'){r(5,12,4,1,sk);r(6,12,1,1,shade(tc,-.22));}}
  if(B==='swim'){r(5,12,4,6,bc);r(5,17,4,1,bd);r(5,18,4,1,bc);}else if(B==='pants'||B==='shorts'){r(4,18,6,2,O);r(5,18,4,2,bc);r(5,19,4,1,bd);}else if(B==='dress'){r(3,18,7,3,bc);r(3,20,7,1,bd);}else{r(3,18,7,2,bc);r(3,19,7,1,bd);}
  // front leg: knee lifted onto the next rung on alternate steps
  if(seat){r(9,18,3,2,legC);r(11,20,2,2,legC);r(11,22,3,1,ft.c);}   // sitting: thigh forward, shin and foot hanging
  else if(up){r(7,19,3,2,legC);r(9,21,2,2,legC);r(9,23,3,1,ft.c);r(8,22,1,1,ft.c);}else{r(7,20,2,3,legC);ft(7,23);}
  // the fur coat in profile, over the front leg: big collar, long body, on the seesaw it lies over the lap
  if(fur){const hem=seat?18:20,x1=seat?12:10;r(3,11,8,6,O);furFill(r,4,9,12,16);r(2,17,x1-1,hem-16,O);furFill(r,3,x1-1,17,hem);furHem(r,3,x1-1,hem+1);
    r(4,11,6,3,FUR.cream);r(3,14,2,1,FUR.cream);r(5,13,1,1,FUR.light);furStreak(r,4,17);furStreak(r,7,18);r(9,15,1,1,FUR.cream);}
  // front arm
  {const hy=seat?13:up?10:12;r(6,12,3,3,O);r(7,12,2,2,ac);r(8,15,3,1,O);r(9,14,2,1,ac);r(9,13,1,1,ac);r(10,hy+2,2,1,O);r(11,hy+1,1,1,ac);r(10,hy+1,1,1,ac);if(fur){r(10,hy,2,2,FUR.cream);}if(look.coat==='shrug'){r(10,hy-1,3,4,SHRUG.c);r(10,hy+2,3,1,SHRUG.d);}else r(12,hy,2,2,sk);r(12,hy-1,2,1,O);r(14,hy,1,2,O);r(12,hy+2,2,1,O);}
  // head in profile (same 10px width as the front view), nose pokes out one pixel
  r(2,3,10,8,O);r(3,11,7,1,O);r(3,3,8,8,sk);r(11,6,1,2,sk);r(12,6,1,1,O);r(12,7,1,1,O);r(11,8,1,1,O);r(3,10,1,1,O);r(10,10,1,1,O);r(4,10,6,1,skd);
  // hair cap, back of the head, little fringe; ear sits just in front of the hair
  r(3,-1,8,1,O);r(2,0,1,1,O);r(11,0,1,1,O);r(1,1,1,4,O);r(12,1,1,2,O);r(2,0,9,3,hc);r(11,1,1,2,hc);r(4,0,4,1,hl);r(9,1,2,1,hl);
  r(2,3,5,(st==='short'?5:7),hc);r(2,3,1,(st==='short'?5:7),hd);r(7,3,4,1,hc);r(10,4,1,1,hc);if(st==='short'){r(3,8,3,1,hd);}
  if(st!=='long')r(7,6,1,2,skd);
  if(o.happy){r(9,6,1,1,O);r(8,7,1,1,O);r(10,7,1,1,O);}else if(o.blink)r(9,7,2,1,O);else{r(9,6,1,2,O);}
  r(8,8,2,1,'#f5a0ac');if(o.happy){r(10,9,1,1,O);r(9,9,1,1,'#c75b6c');}else r(10,9,1,1,'#c75b6c');
  if(look.acc==='glasses'){const G='#9a5a26',GL='#c98a4e';r(8,5,3,1,G);r(8,8,3,1,G);r(8,6,1,2,G);r(10,6,1,2,GL);r(5,6,3,1,G);}
  if(look.acc==='shades'){r(8,6,3,2,'#141418');r(5,6,3,1,'#141418');r(10,6,1,1,'#66779a');}
  if(look.acc==='headband'){for(let i=0;i<8;i++)r(3+i,2,1,1,i%2?'#ffffff':'#e3dcef');}
  if(look.acc==='clip'){r(4,1,2,1,'#f49ab0');r(6,1,1,1,'#ffd1dc');}
  if(look.acc==='goggles'){r(8,5,3,3,'#2a7fa8');r(9,6,1,1,'#4fb3e8');r(3,6,5,1,'#2a7fa8');}
  if(look.acc==='nose')r(12,7,2,2,'#e8443a');
  if(look.acc==='stache'){r(9,9,4,1,'#3b2a22');r(12,8,1,1,'#3b2a22');}
  if(look.hat&&look.hat!=='none')drawHat2(r,look.hat,o.t||0,O);else drawHat(r,look.acc,true);
}
// the fur coat (Sisi, 4 Dec 2026): a Russian fox fur coat (shuba). Calm on purpose (the patchwork version looked weird):
// one orange, long and a little wider than the body, a big fluffy collar in light fox with a V where the top shows,
// fine vertical fur lines (sleeve folds and the closed front), fluffy cuffs with the hands below, a fluffy fringed hem.
// Drawn from pixel maps (one character per pixel, x -1..14, y 10..22): o ink, b fox, l light fox, m dark fox, c cream,
// s skin, t the top underneath, . nothing.
const FUR={base:'#c86e2c',mid:'#93491c',light:'#eeb46a',cream:'#f7e1b6',dark:'#5e2c14'};
const FUR_FRONT=['.ol..........lo.','olcll......llclo','ollclllttlllcllo','oblblllmmlllblbo','obbbmbbmbbbmbbmo','obbbmbbmbbbmbbmo','olcllbbmbbbllclo','obssbbbmbbbbssmo','obbbmbbmbbbmbbmo','obbbmbbmbbbmbbmo','obbbmbbmbbbmbbmo','olcllclmlcllcllo','.ololololololol.'];
const FUR_BACK=['.o............o.','ollllllllllllllo','ollcllllllllcllo','olbblbbbbbblbbmo','obbbmbbbbbbmbbmo','obbbmbbbbbbmbbmo','olcllbbbbbbllclo','obssbbbbbbbbssmo','obbbmbbbbbbmbbmo','obbbmbbbbbbmbbmo','obbbmbbbbbbmbbmo','olcllcllcllcllco','.ololololololol.'];
function pxGrid(r,rows,x0,y0,pal,keep){rows.forEach((row,j)=>{for(let i=0;i<row.length;i++){const ch=row[i];if(ch==='.')continue;const x=x0+i,y=y0+j;if(keep&&!keep(x,y))continue;r(x,y,1,1,pal[ch]);}});}
function furPal(sk,top){return {o:'#2a2430',b:FUR.base,l:FUR.light,m:FUR.mid,c:FUR.cream,d:FUR.dark,s:sk,t:top||FUR.cream};}
function furFill(r,x0,x1,y0,y1){r(x0,y0,x1-x0+1,y1-y0+1,FUR.base);}
function furStreak(r,x,y){r(x,y,1,1,FUR.light);r(x,y+1,1,2,FUR.mid);}
function furHem(r,x0,x1,y){for(let x=x0;x<=x1;x++){r(x,y,1,1,x%2?FUR.base:FUR.light);if(x%2)r(x,y+1,1,1,FUR.mid);}}
function furCoat(r,back,o,O,top,sk){
  const sw=!!(o.sit&&!o.ride),wide=!sw&&!o.run&&!o.hang;
  // arms that swing or hold the swing chains keep their own (fur) sleeves; on the swing the coat ends on the lap
  const keep=(x,y)=>(wide||y<=12||(y>17&&!sw)||(x>3&&x<10)||(sw&&y>17&&x>0&&x<13))&&(!sw||y<20);
  pxGrid(r,back?FUR_BACK:FUR_FRONT,-1,10,furPal(sk,top),keep);
}
function drawAvatar(ctx,fx,fy,look,o){
  if(o.pk!==undefined&&!o.raw)return potAvatar(ctx,fx,fy,look,o);   // a walking avatar that may be under a magic potion (10-potion.js)
  if(o.side)return drawAvatarSide(ctx,fx,fy,look,o);
  const ox=Math.round(fx)-7, oy=Math.round(fy)-25;
  const r=(a,b,w,h,c)=>{ctx.fillStyle=c;ctx.fillRect(ox+a,oy+b,w,h);};
  const O='#2a2430',sk=look.skin,hc=look.hairColor,hd=shade(hc,-.3),hl=shade(hc,.2),bc=look.bottomColor,bd=shade(bc,-.22),B=look.bottom;
  // a dress takes the top's place; a swimsuit leaves the arms bare
  const fur=look.coat==='fur',tc=fur?FUR.base:B==='dress'?bc:B==='swim'?sk:look.top,td=fur?FUR.mid:B==='dress'?bd:shade(tc,-.16);
  const shrug=look.coat==='shrug',ft=feetFn(r,look.feet,O,sk),sh=shirtOf(look),bare=bareArms(look),ac=shrug?SHRUG.c:bare?sk:tc,ad=shrug?SHRUG.d:bare?shade(sk,-.08):td;
  const back=!!o.back,f=o.frame||0,st=look.hair,mus=o.pot==='m'&&!o.sit&&!o.hang;   // mus: the strong potion
  if(o.shadow!==false){ctx.fillStyle='rgba(40,80,40,.28)';ctx.fillRect(ox+3,oy+24,8,1);ctx.fillRect(ox+2,oy+25,10,1);ctx.fillRect(ox+3,oy+26,8,1);}
  if(o.heart){const hy=-10+(Math.sin(o.t*3)>0?0:-1);[[1,0],[3,0],[0,1],[1,1],[2,1],[3,1],[4,1],[1,2],[2,2],[3,2],[2,3]].forEach(([a,b])=>r(5+a,hy+b,1,1,o.heart));r(6,hy+1,1,1,'rgba(255,255,255,.7)');}
  if(st==='long'){r(1,3,12,15,hc);r(1,3,1,15,hd);r(12,3,1,15,hd);r(2,17,10,1,hd);}
  if(st==='bob'){r(1,3,12,9,hc);r(1,3,1,9,hd);r(12,3,1,9,hd);}
  if(st==='pony'){r(11,1,3,3,hc);r(12,4,2,8,hc);r(13,4,1,8,hd);r(12,12,1,1,hd);r(11,2,1,1,'#e85a7a');}
  if(st==='bun'){r(5,-6,4,1,O);r(4,-5,1,1,O);r(9,-5,1,1,O);r(3,-4,1,4,O);r(10,-4,1,4,O);r(4,-4,6,4,hc);r(5,-5,4,1,hc);r(4,-3,1,3,hd);r(9,-2,1,2,hd);r(5,-4,2,1,hl);}   // a bun with its own outline, sitting on the head (Sisi: no gaps)
  const legC=legColor(look);
  if(o.hang){const k=o.kick||0;   // hanging on the liana: the legs dangle together and trail the swing
    r(4+k,20,2,4,legC);r(8+k,20,2,3,legC);r(9+k,23,2,1,legC);ft(3+k,24);ft(9+k,24);r(10,12,2,1,ac);
    // the free arm flung out to the side
    r(-1,11,3,1,O);r(-3,12,2,1,O);r(-5,13,2,1,O);r(-6,14,1,2,O);r(-5,16,3,1,O);r(-2,15,2,1,O);r(0,14,2,1,O);
    r(0,12,4,2,ac);r(-2,13,2,2,ac);r(-5,14,3,2,sk);
  }else if(o.sit){
    // sitting on the swing: hands up on the chains, legs kick forward or tuck back with the swing
    const k=o.kick||0;
    if(o.ride){r(3,20,2,3,legC);r(9,20,2,3,legC);ft(2,23);ft(9,23);}
    else if(k>.3){r(3,20,2,2,legC);r(7,20,2,2,legC);r(2,22,2,1,legC);r(6,22,2,1,legC);ft(0,23);ft(4,23);}
    else if(k<-.3){r(5,20,2,2,legC);r(9,20,2,2,legC);ft(5,22);ft(9,22);}
    else{r(4,20,2,3,legC);r(8,20,2,3,legC);ft(3,23);ft(8,23);}
    if(o.ride){r(1,12,1,5,O);r(12,12,1,5,O);r(2,12,2,5,ac);r(10,12,2,5,ac);r(2,16,2,1,ad);r(10,16,2,1,ad);r(2,17,2,1,sk);r(10,17,2,1,sk);}
    else{r(1,12,3,2,ac);r(10,12,3,2,ac);r(0,9,2,4,ac);r(12,9,2,4,ac);r(0,12,2,1,ad);r(12,12,2,1,ad);r(0,8,2,1,sk);r(12,8,2,1,sk);}
  }else if(o.run){
    // running: one knee pulled up high, the other leg stretched back; arms swing hard
    const A=f!==2, up=A?4:8, dn=A?8:4, so=A?-1:1;
    r(up,20,2,1,legC);r(up+(A?-1:1),21,2,1,legC);ft(up+(A?-2:1),21);
    r(dn,20,2,4,legC);ft(dn+so*-1,23);
    if(mus)potArms(r,sk,O,ac,ad,A?1:0);
    else{r(1,12+(A?-1:2),1,4,O);r(2,12+(A?-1:2),2,4,ac);r(2,15+(A?-1:2),2,1,sk);
    r(12,12+(A?2:-1),1,4,O);r(10,12+(A?2:-1),2,4,ac);r(10,15+(A?2:-1),2,1,sk);}
  }else{
  const lu=f===1?1:0,ru=f===2?1:0;
  r(4,20,2,3-lu,legC);r(8,20,2,3-ru,legC);ft(3,23-lu);ft(8,23-ru);
  if(mus)potArms(r,sk,O,ac,ad,Math.floor((o.t||0)*2)%2);
  else{r(1,12,1,5,O);r(2,12,2,5,ac);r(2,16,2,1,ad);r(2,17,2,1,sk);if(!o.sip){r(12,12,1,5,O);r(10,12,2,5,ac);r(10,16,2,1,ad);r(10,17,2,1,sk);}}   // o.sip: the right arm is up, drinking a potion
  }
  if(mus){r(3,12,8,6,tc);r(3,17,8,1,td);r(2,15,1,3,O);r(11,15,1,3,O);}   // a broad chest
  else{r(4,12,6,6,tc);r(4,17,6,1,td);}if(!back&&sh!=='turtle'&&sh!=='hoodie')r(6,12,2,1,sk);
  if(sh&&!fur)shirtDeco(r,sh,tc,sk,back,!mus&&(!o.sit&&!o.run&&!o.hang||!!o.ride));
  if(mus&&!back&&!fur&&(sh==='tee'||sh==='tank'||sh==='turtle'||sh==='crop')){r(4,14,2,1,td);r(8,14,2,1,td);r(6,15,2,1,td);}   // pecs (not over a print)
  if(B==='swim'){r(4,12,6,6,bc);r(4,17,6,1,bd);r(5,12,4,1,sk);if(!back)r(6,13,2,1,sk);}
  if(B==='pants'||B==='shorts'){r(4,18,6,2,bc);r(4,19,6,1,bd);}else if(B==='swim'){r(4,18,6,1,bc);r(5,19,4,1,bd);}else if(B==='dress'){r(3,18,8,1,bc);r(2,19,10,3,bc);r(2,21,10,1,bd);r(4,19,1,2,bd);r(9,19,1,2,bd);r(2,22,10,1,shade(bc,.3));}else{r(3,18,8,1,bc);r(2,19,10,2,bc);r(2,20,10,1,bd);}
  if(sh==='star'&&!fur){const d=shade(tc,-.24);r(3,18,8,2,tc);r(3,18,1,2,d);r(10,18,1,2,d);if(!back){r(6,18,1,1,d);r(8,18,1,1,d);r(4,19,1,1,d);}
    [[3,1],[4,2],[6,1],[7,2],[9,1],[10,1]].forEach(([x,h])=>r(x,20,1,h,x%3?tc:d));}   // babydoll flare over the skirt, uneven pointed hem
  if(fur)furCoat(r,back,o,O,B==='dress'?bc:B==='swim'?sk:look.top,sk);
  if(shrug)shrugDraw(r,back,o,O);
  r(2,3,10,8,O);r(4,11,6,1,O);r(3,3,8,8,sk);r(3,10,1,1,O);r(10,10,1,1,O);
  r(3,-1,8,1,O);r(2,0,1,1,O);r(11,0,1,1,O);r(1,1,1,2,O);r(12,1,1,2,O);r(3,0,8,1,hc);r(2,1,10,2,hc);r(4,0,3,1,hl);
  if(back){
    if(st==='short'){r(2,3,10,6,hc);r(3,9,8,1,hd);}else{r(2,3,10,8,hc);r(3,10,8,1,hd);}
    if(st==='long'){r(2,11,10,6,hc);r(2,16,10,1,hd);r(6,11,1,6,hd);}
    if(st==='bob')r(2,11,10,1,hd);
  }else{
    r(3,3,8,1,hc);r(3,4,2,1,hc);r(6,4,2,1,hc);r(9,4,2,1,hc);
    if(st==='long'||st==='bob'){r(2,3,1,7,hc);r(11,3,1,7,hc);}else{r(2,3,1,3,hc);r(11,3,1,3,hc);if(st==='short'){r(2,6,1,2,sk);r(11,6,1,2,sk);}}
    if(o.blink){r(4,7,2,1,O);r(8,7,2,1,O);}else{r(4,6,2,2,O);r(8,6,2,2,O);r(4,6,1,1,'#fff');r(8,6,1,1,'#fff');}
    r(3,8,2,1,'#f5a0ac');r(9,8,2,1,'#f5a0ac');r(6,9,2,1,'#c75b6c');
    if(look.acc==='glasses'){const G='#9a5a26',GL='#c98a4e';r(4,5,2,1,G);r(8,5,2,1,G);r(4,8,2,1,G);r(8,8,2,1,G);r(3,6,1,2,G);r(6,6,1,2,G);r(7,6,1,2,GL);r(10,6,1,2,G);r(4,5,1,1,GL);r(8,5,1,1,GL);}
    if(look.acc==='shades'){r(3,6,3,2,'#141418');r(8,6,3,2,'#141418');r(6,6,2,1,'#141418');r(4,6,1,1,'#66779a');r(9,6,1,1,'#66779a');}
    if(look.acc==='goggles'){const GS='#2a7fa8',GL='#4fb3e8';r(2,6,1,1,GS);r(11,6,1,1,GS);r(3,5,4,4,GS);r(7,5,4,4,GS);r(4,6,2,2,GL);r(8,6,2,2,GL);r(4,6,1,1,'#d6f3ff');r(8,6,1,1,'#d6f3ff');r(6,6,2,1,GS);}
    if(look.acc==='nose'){r(6,7,2,2,'#e8443a');r(6,7,1,1,'#ff9a8a');}
    if(look.acc==='stache'){const M='#3b2a22';r(4,9,6,1,M);r(3,8,1,1,M);r(10,8,1,1,M);r(5,10,1,1,M);r(8,10,1,1,M);}
  }
  if(back&&look.acc==='goggles')r(2,6,10,1,'#2a7fa8');
  if(look.acc==='headband'){for(let i=0;i<10;i++)r(2+i,2,1,1,i%2?'#ffffff':'#e3dcef');}
  if(look.acc==='clip'){r(9,1,2,1,'#f49ab0');r(11,1,1,1,'#ffd1dc');}
  if(!back&&sh==='turtle'&&!fur){r(4,11,6,1,shade(tc,-.2));r(5,11,4,1,tc);r(6,11,1,1,shade(tc,-.1));r(8,11,1,1,shade(tc,-.1));}   // the turtleneck reaches up to the chin
  if(look.hat&&look.hat!=='none')drawHat2(r,look.hat,o.t||0,O);else drawHat(r,look.acc,false);
  if(o.hang){   // one arm up past the ear, the hand closed round the liana above the head
    r(12,4,2,9,ac);r(14,4,1,9,O);r(11,1,2,3,ac);r(13,1,1,3,O);r(12,4,1,1,shade(ac,-.14));
    r(9,-5,3,1,O);r(8,-4,1,3,O);r(12,-4,1,3,O);r(9,-4,3,3,sk);r(10,-1,2,2,sk);r(12,-1,1,2,O);r(10,-3,1,1,shade(sk,-.12));}
  if(o.can){r(12,14,4,4,'#6fb0c8');r(12,14,4,1,'#a2d6e6');r(12,17,4,1,'#4f8ea6');r(13,13,2,1,'#4f8ea6');
    if(o.pour){r(16,16,2,1,'#6fb0c8');r(18,17,1,1,'#6fb0c8');}else{r(16,14,1,1,'#6fb0c8');r(17,13,1,1,'#6fb0c8');r(18,12,1,1,'#6fb0c8');}}
}

/* ================= plants (drawn at 1x into an offscreen tile, then scaled) ================= */
function drawPlantTile(p,t){
  X=pctx; pctx.clearRect(0,0,64,56);
  const st=stageOf(p),w=shownWater(p),d=clamp((40-w)/40,0,1);
  const c={L:mix('#4f9e3f','#a3954a',d),LL:mix('#78c65e','#c2b26a',d),LD:mix('#2f6f2c','#76662f',d),
    fl:col=>mix(col,'#a8937c',d*.75),dr:w<35?1:0,sw:Math.sin(t*1.3+p.slot*2)>.75?1:0,t,w,d};
  const x=32,y=52;
  if(st===0){ell(x,y,4,1,'#6c4229');ell(x,y-1,3,1,'#8a5a3a');   // just sown (Vera, 11 Dec 2026: the old crumb read as litter): a small mound, two clear leaves
    R(x,y-5,1,5,c.LD);R(x-3,y-7,3,2,c.L);R(x-3,y-7,1,1,c.LL);R(x+1,y-8,3,2,c.LL);R(x+3,y-8,1,1,c.L);}
  else ell(x,y,7,2,'#6c4229'),ell(x,y-1,6,1,'#8a5a3a');
  if(st===0){}
  else if(st===1){R(x,y-8,1,7,c.LD);R(x-3,y-8,3,2,c.L);R(x-4,y-7,1,1,c.L);R(x+1,y-10,3,2,c.LL);R(x+4,y-10,1,1,c.LL);}
  else ({sunflower:pSun,lantern:pLantern,plum:pPlum,tea:pTea,tree:pTree,bamboo:pBamboo,beet:pBeet,
    toadstool:pToad,lollipop:pLolly,cloud:pCloud,balloon:pBalloon,flytrap:pTrap,crystal:pCrystal,star:pStar})[p.kind](x,y,st,c);
  X=g;
}
// a sunflower head with single petals around a seed centre (not just a yellow disc): 12 pointed petals, each with a
// light tip and an orange base, gaps between them, and a brown centre with dark seeds
function sunHead(hx,hy,R0,c){
  const Y=c.fl('#f8cd3a'),YL=c.fl('#ffe486'),YD=c.fl('#e3a21f'),OR=c.fl('#b86a14'),BR=c.fl('#6b3f1f'),BL=c.fl('#8b5a32'),BD='#3e2412',rc=R0*.4;
  for(let dy=-R0-1;dy<=R0+1;dy++)for(let dx=-R0-1;dx<=R0+1;dx++){
    const d=Math.hypot(dx,dy),a=Math.atan2(dy,dx),k=Math.abs(Math.cos(a*6)),rim=R0*.66+R0*.36*Math.pow(k,1.5);   // 12 petals
    if(d<=rc){R(hx+dx,hy+dy,1,1,(dx+dy)%2===0&&d>.8?BD:(dx<0&&dy<0?BL:BR));continue;}
    if(d>rim+.25)continue;
    R(hx+dx,hy+dy,1,1,d<rc+1.2?OR:k<.45?YD:d>rim-1.1?YL:Y);
  }
  R(hx-1,hy-1,1,1,BL);
}
function pSun(x,y,st,c){
  const h=st===2?13:st===3?19:24;
  // stem (light on the left), pointed leaves with a light top edge
  R(x,y-h,2,h,c.LD);R(x,y-h,1,h,c.L);
  const leaf=(lx,ly,dir,n)=>{for(let i=0;i<n;i++){const t=i/(n-1);R(lx+dir*i,ly-Math.round(t*1.5),1,1,c.LL);R(lx+dir*i,ly+1-Math.round(t*1.5),1,1,c.L);if(i<n-2)R(lx+dir*i,ly+2-Math.round(t*1.5),1,1,c.LD);}};
  leaf(x-1,y-7,-1,6);leaf(x+2,y-10,1,6);
  if(st>=3)leaf(x-1,y-15,-1,5);
  if(st===2){disc(x,y-h,2,c.LL);R(x,y-h-2,1,1,c.L);return;}
  const hx=x+c.dr+(st===4?c.sw:0),hy=y-h-(st===4?4:2)+c.dr;
  if(st===3){disc(hx,hy,3,c.L);disc(hx,hy,2,c.LD);[[0,-4],[-3,-3],[3,-3],[-4,0],[4,0]].forEach(([a,b])=>R(hx+a,hy+b,1,1,c.fl('#f8cd3a')));return;}
  sunHead(hx,hy,10,c);
}
function pLantern(x,y,st,c){
  const h=st===2?11:st===3?16:20, lit=st===4;
  const pod=lit?[c.fl('#f0862a'),c.fl('#ffc06a'),c.fl('#c4561c')]:[c.L,c.LL,c.LD];
  const lan=(cx,cy)=>{
    if(lit&&c.w>=35&&X===g)nightLight(cx,cy+2,8);   // its light lets the day's colours through the dark
    R(cx,cy-1,1,1,c.LD);R(cx-1,cy,3,1,pod[0]);R(cx-2,cy+1,5,2,pod[0]);R(cx-1,cy+3,3,1,pod[0]);R(cx,cy+4,1,1,pod[2]);R(cx,cy+1,1,2,pod[2]);R(cx-1,cy+1,1,1,pod[1]);
  };
  R(x,y-h,1,h,c.LD);disc(x-3,y-6,2,c.L);R(x-3,y-7,1,1,c.LL);disc(x+3,y-8,2,c.L);R(x+3,y-9,1,1,c.LL);
  if(st===2){disc(x,y-h,2,c.LL);disc(x-2,y-h+3,1,c.L);return;}
  const dy=c.dr;
  R(x+1,y-h+2,4,1,c.LD);R(x+5,y-h+3,1,1,c.LD);R(x-4,y-h+5,4,1,c.LD);R(x-5,y-h+6,1,1,c.LD);
  disc(x,y-h,2,c.L);R(x-1,y-h-1,1,1,c.LL);disc(x+3,y-h+1,1,c.LL);disc(x-3,y-h+4,1,c.L);
  lan(x+5,y-h+5+dy);lan(x-5,y-h+8+dy);
  if(st===4){R(x+1,y-h+9,3,1,c.LD);R(x+4,y-h+10,1,1,c.LD);lan(x+4,y-h+12+dy);R(x-1,y-h-2,1,1,c.LD);R(x-2,y-h-3,1,1,c.LD);}
}
function pPlum(x,y,st,c){
  const B='#4a2e24',BL='#6b4434',pk=c.fl('#f49ab8'),pkL=c.fl('#ffd3e0'),pkD=c.fl('#c9557e');
  if(st===2){R(x,y-12,1,12,B);R(x+1,y-9,2,1,B);R(x+3,y-10,1,1,B);R(x-2,y-6,2,1,B);R(x-3,y-7,1,1,B);[[3,-11],[-3,-8],[0,-13]].forEach(([a,b])=>R(x+a,y+b,1,1,pkD));return;}
  R(x-1,y-14,3,14,B);R(x+1,y-14,1,14,BL);R(x-2,y-1,5,1,B);
  [[-2,-14],[-3,-15],[-4,-16],[-5,-17]].forEach(([a,b])=>R(x+a,y+b,1,1,B));R(x-6,y-21,1,4,B);R(x-8,y-19,2,1,B);
  [[2,-16],[3,-17],[4,-18],[5,-19]].forEach(([a,b])=>R(x+a,y+b,1,1,B));R(x+6,y-23,1,4,B);R(x+7,y-21,2,1,B);
  R(x,y-22,1,8,B);R(x+1,y-25,1,3,B);R(x-1,y-24,1,2,B);
  const pts=[[-6,-22],[-8,-19],[-4,-17],[6,-24],[8,-21],[4,-19],[1,-26],[0,-21],[-2,-25],[3,-14],[-3,-12],[-7,-15],[9,-18]];
  if(st===3){pts.forEach(([a,b],i)=>{if(i%3!==2){R(x+a,y+b,2,1,pkD);R(x+a,y+b-1,1,1,pk);}});return;}
  pts.forEach(([a,b],i)=>{const bx=x+a,by=y+b+(c.dr&&i%3===0?1:0),col=i%3===0?pkL:pk;R(bx-1,by,3,1,col);R(bx,by-1,1,3,col);R(bx,by,1,1,'#fff1b8');});
}
function pTea(x,y,st,c){
  const r=st===2?4:st===3?6:8,cy=y-r+c.dr;
  if(st>=3){disc(x+r-2,cy+2,r-3,c.LD);disc(x-r+2,cy+2,r-3,c.LD);}
  disc(x,cy,r,c.LD);disc(x-1,cy-1,r-1,c.L);disc(x-2,cy-2,Math.max(1,r-4),c.LL);
  if(st>=3){disc(x+r-3,cy+1,r-4,c.L);disc(x-r+2,cy+1,r-4,c.L);}
  [[2,1],[-3,2],[4,-3],[-1,-4],[1,3]].forEach(([a,b])=>{if(Math.abs(a)<r&&Math.abs(b)<r)R(x+a,cy+b,1,1,c.LD);});
  if(st===4){const wh=c.fl('#ffffff');[[-5,-3],[2,-6],[6,0],[-2,1],[-7,3],[4,4],[0,-2]].forEach(([a,b])=>{const fx=x+a,fy=cy+b;R(fx-1,fy,3,1,wh);R(fx,fy-1,1,3,wh);R(fx,fy,1,1,c.fl('#f2d46b'));});}
}
function pTree(x,y,st,c){
  const T='#7a4a2c',TD='#5a3420';
  if(st===2){R(x,y-10,1,10,T);disc(x,y-13,4,c.LD);disc(x-1,y-14,3,c.L);R(x-2,y-16,2,1,c.LL);return;}
  if(st===3){R(x-1,y-12,2,12,T);R(x,y-12,1,12,TD);disc(x,y-19,7,c.LD);disc(x-1,y-20,6,c.L);disc(x-3,y-23,2,c.LL);return;}
  R(x-2,y-15,4,15,T);R(x+1,y-15,1,15,TD);R(x-3,y-2,1,2,T);R(x+2,y-2,1,2,TD);
  disc(x,y-25,13,c.LD);disc(x-6,y-23,8,c.L);disc(x+6,y-25,8,c.L);disc(x,y-30,9,c.L);disc(x-4,y-31,4,c.LL);disc(x+5,y-28,3,c.LL);disc(x-8,y-24,2,c.LL);
  [[-9,-18],[3,-17],[10,-22],[-3,-22],[6,-33]].forEach(([a,b])=>R(x+a,y+b,1,1,c.LD));
  [[-7,-19],[5,-21],[-2,-27],[8,-30],[-9,-29],[1,-35]].forEach(([a,b])=>{R(x+a,y+b,2,2,c.fl('#e04848'));R(x+a,y+b,1,1,c.fl('#ff9b8f'));});
}
function pBamboo(x,y,st,c){
  const S=mix('#8cbf52','#b3a65c',c.d),SL=mix('#b4dc7a','#cfc283',c.d),SD=mix('#5d8c34','#7d6f3a',c.d);
  const stalk=(sx,h)=>{R(sx,y-h,2,h,S);R(sx,y-h,1,h,SL);for(let k=5;k<h;k+=5)R(sx,y-k,2,1,SD);R(sx,y-h,2,1,SD);};
  const leaf=(lx,ly,dir)=>{for(let i=0;i<4;i++)R(lx+i*dir,ly+Math.floor(i/2)+c.dr,1,1,i<2?c.L:c.LD);R(lx+dir,ly-1+c.dr,1,1,c.LL);};
  if(st===2){stalk(x,12);leaf(x+2,y-12,1);leaf(x-1,y-9,-1);return;}
  if(st===3){stalk(x-1,19);stalk(x+2,13);leaf(x+1,y-19,1);leaf(x-2,y-16,-1);leaf(x+4,y-13,1);leaf(x-2,y-10,-1);return;}
  stalk(x-3,26);stalk(x,21);stalk(x+3,15);
  leaf(x-1,y-26,1);leaf(x-4,y-24,-1);leaf(x+2,y-21,1);leaf(x-4,y-18,-1);leaf(x+5,y-15,1);leaf(x+2,y-11,1);leaf(x-4,y-9,-1);
  R(x-5,y-27,1,1,c.LL);R(x+6,y-17,1,1,c.LL);
}
function pBeet(x,y,st,c){
  const red=c.fl('#a3214a'),redL=c.fl('#d2577a'),redD=c.fl('#6e1230'),stem=c.fl('#c23a5e');
  if(st===2){R(x-1,y-6,1,5,stem);R(x+1,y-7,1,6,stem);disc(x-3,y-8,2,c.L);disc(x+3,y-9,2,c.L);disc(x,y-10,2,c.LL);return;}
  if(st===3){ell(x,y-1,4,2,red);R(x-2,y-2,2,1,redL);R(x-2,y-10,1,8,stem);R(x,y-12,1,10,stem);R(x+2,y-9,1,7,stem);
    disc(x-4,y-12,3,c.L);disc(x+4,y-11,3,c.L);disc(x,y-14,3,c.LL);R(x-4,y-12,1,2,stem);R(x+4,y-11,1,2,stem);return;}
  disc(x,y-4,5,red);disc(x-2,y-6,2,redL);R(x+3,y-5,1,3,redD);R(x,y+1,1,2,redD);
  R(x-3,y-15,1,7,stem);R(x,y-17,1,8,stem);R(x+3,y-14,1,6,stem);
  disc(x-6,y-17,3,c.L);disc(x+6,y-16,3,c.L);disc(x,y-20,3,c.LL);disc(x-2,y-14,2,c.L);disc(x+3,y-12,2,c.LD);
  R(x-6,y-17,1,2,stem);R(x+6,y-16,1,2,stem);R(x,y-20,1,2,stem);
}

/* the whimsical ones */
// a red toadstool with white dots; fully grown it has a little door and a baby toadstool next to it
function pToad(x,y,st,c){
  const Rd=c.fl('#e0483e'),Rl=c.fl('#ff7a6a'),Rk=c.fl('#a52c2c'),W=c.fl('#fff6e6'),St='#f1e7d2',Sd='#d6c7a6';
  const cap=(cx,cy,rx,ry)=>{ell(cx,cy,rx,ry,Rd);R(cx-rx+1,cy,rx*2-1,1,Rk);R(cx-Math.floor(rx/2),cy-ry+1,Math.max(1,rx-2),1,Rl);};
  if(st===2){R(x-1,y-5,2,5,St);cap(x,y-6,3,2);R(x-1,y-7,1,1,W);R(x+1,y-6,1,1,W);return;}
  if(st===3){R(x-1,y-8,3,8,St);R(x+1,y-8,1,8,Sd);cap(x,y-10+c.dr,6,3);[[-3,-11],[1,-12],[3,-10]].forEach(([a,b])=>R(x+a,y+b+c.dr,1,1,W));return;}
  R(x-2,y-12,5,12,St);R(x+2,y-12,1,12,Sd);R(x-1,y-5,2,4,'#7a4a2c');R(x,y-3,1,1,'#f2c94c');R(x-3,y-1,7,1,Sd);   // the door
  cap(x,y-14+c.dr,10,5);[[-6,-15],[-2,-17],[3,-16],[6,-14],[0,-13],[-4,-12]].forEach(([a,b])=>{R(x+a,y+b+c.dr,2,1,W);R(x+a,y+b-1+c.dr,1,1,W);});
  R(x+8,y-4,2,4,St);cap(x+9,y-5,3,2);R(x+8,y-6,1,1,W);
}
// candy on sticks: swirled discs in pink, mint and lemon
function pLolly(x,y,st,c){
  const stick='#f7f1e6',sd='#ddd2c0';
  const candy=(cx,cy,r,a,b)=>{disc(cx,cy,r,c.fl(a));if(r>=3)disc(cx,cy,r-2,c.fl(b));if(r>=5)disc(cx,cy,r-4,c.fl(a));R(cx-Math.max(1,r-2),cy-Math.max(1,r-2),1,1,'#ffffff');};
  if(st===2){R(x,y-9,1,9,stick);candy(x,y-11+c.dr,3,'#f58aa0','#ffd1dc');return;}
  if(st===3){R(x,y-15,1,15,stick);R(x+1,y-15,1,15,sd);candy(x,y-18+c.dr,5,'#f58aa0','#ffd1dc');R(x-5,y-9,1,9,stick);candy(x-5,y-11,3,'#7fd6b6','#d6fff0');return;}
  R(x,y-21,1,21,stick);R(x+1,y-21,1,21,sd);candy(x,y-25+c.dr,6,'#f58aa0','#ffd1dc');
  R(x-6,y-12,1,12,stick);candy(x-6,y-14+c.dr,3,'#7fd6b6','#d6fff0');
  R(x+6,y-15,1,15,stick);candy(x+6,y-18+c.dr,4,'#f2c94c','#fff0a8');
  disc(x-3,y-2,2,c.L);disc(x+3,y-2,2,c.LD);
}
// a trunk with a little cloud for a crown; it rains on itself
function pCloud(x,y,st,c){
  const T='#7a4a2c',TD='#5a3420',W=c.fl('#ffffff'),Sh=c.fl('#cfdcea');
  const fluff=(pts)=>{pts.forEach(([a,b,r])=>{disc(x+a,y+b+1,r,Sh);disc(x+a+1,y+b,r,Sh);});pts.forEach(([a,b,r])=>disc(x+a,y+b,r,W));};   // a blue-grey rim below and on the right
  if(st===2){R(x,y-8,1,8,T);fluff([[-2,-10,2],[2,-11,3]]);return;}
  if(st===3){R(x,y-12,1,12,T);R(x+1,y-12,1,12,TD);fluff([[-4,-14,3],[3,-15,4],[0,-18,4]]);return;}
  R(x-1,y-15,2,15,T);R(x+1,y-15,1,15,TD);R(x-3,y-1,1,1,T);R(x+2,y-1,1,1,TD);
  fluff([[-7,-19,5],[6,-20,5],[0,-25,6],[-3,-20,5],[3,-22,5]]);
  if(c.w>=35)for(let i=0;i<3;i++){const dy=Math.floor((c.t*16+i*6)%11);R(x-6+i*6,y-13+dy,1,2,'#7cc4ea');}
}
// thin curly stems that carry round balloons; they bob a little
function pBalloon(x,y,st,c){
  const bal=(bx,by,r,col)=>{disc(bx,by,r,c.fl(col));R(bx-Math.floor(r/2),by-Math.floor(r/2),1,1,'#ffffff');R(bx,by+r,1,1,c.fl(shade(col,-.3)));};
  const bob=k=>Math.round(Math.sin(c.t*2+k)*1);
  const line=(x0,y0,x1,y1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++){const f=i/n;R(Math.round(x0+(x1-x0)*f+Math.sin(f*6)*.6),Math.round(y0+(y1-y0)*f),1,1,c.LD);}};
  disc(x-2,y-2,2,c.L);disc(x+2,y-2,2,c.LD);
  if(st===2){line(x,y-2,x,y-10);bal(x,y-12+bob(0),2,'#8fd17c');return;}
  if(st===3){line(x,y-2,x-3,y-14);line(x,y-2,x+4,y-11);bal(x-3,y-17+bob(0),3,'#f58aa0');bal(x+4,y-14+bob(1),3,'#7cc4ea');return;}
  line(x,y-2,x-5,y-18);line(x,y-2,x+1,y-23);line(x,y-2,x+6,y-15);
  bal(x-5,y-22+bob(0),4,'#f58aa0');bal(x+1,y-27+bob(2),4,'#f2c94c');bal(x+6,y-19+bob(1),4,'#7cc4ea');
}
// a venus flytrap with toothy pink mouths; the big one snaps shut now and then
function pTrap(x,y,st,c){
  const P=c.fl('#f07a9a'),Pd=c.fl('#c2416a'),Wt='#fffaf0';
  const trap=(cx,cy,s,open)=>{const g=open?2:0,w=s*2+1;
    R(cx-s,cy-2-g,w,2,c.L);R(cx-s+1,cy-3-g,w-2,1,c.LL);R(cx-s,cy+1,w,2,c.L);R(cx-s+1,cy+3,w-2,1,c.LD);
    if(open){R(cx-s+1,cy-2,w-2,3,P);R(cx-s+1,cy,w-2,1,Pd);}else R(cx-s,cy,w,1,Pd);
    for(let i=-s;i<=s;i+=2){R(cx+i,cy-g-(open?0:1),1,1,Wt);R(cx+i,cy+1,1,1,Wt);}
    for(let i=-s+1;i<s;i+=2){R(cx+i,cy-4-g,1,1,c.LD);R(cx+i,cy+4,1,1,c.LD);}};   // the little bristles on the rims
  const snap=Math.sin(c.t*.9)>.85;
  disc(x-4,y-2,2,c.L);disc(x+4,y-2,2,c.L);R(x-6,y-3,3,1,c.LL);
  if(st===2){R(x,y-7,1,6,c.LD);trap(x,y-9,2,true);return;}
  if(st===3){R(x-2,y-10,1,9,c.LD);trap(x-3,y-12,3,true);R(x+3,y-7,1,6,c.LD);trap(x+4,y-9,2,true);return;}
  R(x-3,y-13,1,12,c.LD);R(x-2,y-14,1,1,c.LD);trap(x-3,y-16,3,true);
  R(x+3,y-17,1,16,c.LD);trap(x+4,y-20,4,!snap);
  R(x,y-6,1,5,c.LD);trap(x+1,y-8,2,true);
}
// crystals that grow like a plant, with a twinkle
function pCrystal(x,y,st,c){
  const shard=(cx,h,w,col)=>{const a=c.fl(col),l=c.fl(shade(col,.35)),d=c.fl(shade(col,-.25));
    R(cx-w,y-h+w,w*2+1,h-w,a);R(cx-w,y-h+w,1,h-w,l);R(cx+w,y-h+w,1,h-w,d);for(let i=1;i<=w;i++)R(cx-w+i,y-h+w-i,(w-i)*2+1,1,i===w?l:a);R(cx,y-h+w,1,Math.max(1,h-w-2),l);};
  R(x-6,y-2,13,2,'#8f8a9c');R(x-5,y-2,11,1,'#b3aec2');
  if(st===2){shard(x,8,1,'#a77bdc');shard(x+3,5,1,'#6fd0d6');return;}
  if(st===3){shard(x,12,2,'#a77bdc');shard(x-4,8,1,'#6fd0d6');shard(x+4,9,1,'#f49ab8');return;}
  shard(x,18,2,'#a77bdc');shard(x-4,12,2,'#6fd0d6');shard(x+5,13,1,'#f49ab8');shard(x-7,6,1,'#f49ab8');shard(x+8,7,1,'#6fd0d6');
  const tw=Math.floor(c.t*1.5)%4;if(tw<2){const [sx,sy]=[[x,y-20],[x-4,y-14]][tw];R(sx,sy-1,1,3,'#ffffff');R(sx-1,sy,3,1,'#ffffff');}
}
// a tall stem with a glowing star for a flower (it shines at night like the lantern plant)
function pStar(x,y,st,c){
  const Y=c.fl('#f8d13a'),Yl=c.fl('#fff3a0'),Yd=c.fl('#d99a1c');
  const STAR=['....#....','...###...','#########','.#######.','..#####..','..##.##..','.##...##.'];
  const star=(cx,cy,big)=>{
    if(big&&c.w>=35&&X===g)nightLight(cx,cy+4,12);
    if(big){STAR.forEach((row,j)=>{for(let i=0;i<9;i++)if(row[i]==='#')R(cx-4+i,cy-3+j,1,1,j<=1||j===2&&i>2&&i<6?Yl:j>=5?Yd:Y);});}
    else{R(cx,cy-1,1,3,Y);R(cx-1,cy,3,1,Y);R(cx,cy,1,1,Yl);}};
  const stem=(x0,h,lean)=>{for(let i=0;i<h;i++)R(x0+Math.round(lean*i/h),y-i,1,1,c.LD);};
  if(st===2){stem(x,12,0);disc(x-2,y-5,1,c.L);star(x,y-13+c.dr,false);return;}
  if(st===3){stem(x,18,0);disc(x-2,y-6,2,c.L);disc(x+2,y-9,2,c.L);star(x,y-20+c.dr,true);return;}
  stem(x,23,0);stem(x-1,14,-4);stem(x+1,17,4);
  disc(x-3,y-5,2,c.L);disc(x+3,y-8,2,c.L);R(x-3,y-6,1,1,c.LL);
  star(x,y-26+c.dr,true);star(x-5,y-15+c.dr,false);star(x+5,y-18+c.dr,false);
}

/* skill beds */
function drawBed(p,t){
  const [bx,by]=posOf(p),x0=bx-BED_W/2,y0=by-BED_H/2,w=shownWater(p),d=clamp((40-w)/40,0,1),dr=w<35?1:0;
  R(x0-1,y0+2,BED_W+2,BED_H,'#5f9a50');
  R(x0,y0,BED_W,BED_H,'#6a3f27');
  R(x0+1,y0+1,BED_W-2,BED_H-2,mix('#8f5a38','#a8805a',d*.7));
  R(x0+1,y0+1,BED_W-2,1,'#a8714a');
  for(let r=0;r<3;r++)R(x0+2,y0+8+r*9,BED_W-4,1,'#76482d');
  const L=mix('#4f9e3f','#a3954a',d),LD=mix('#2f6f2c','#76662f',d),n=p.progress/100*12;
  for(let k=0;k<12;k++){
    const gi=clamp(n-k,0,1); if(gi<=0)continue;
    const cell=BED_ORDER[k],c=cell%4,r=Math.floor(cell/4);
    drawBloom(p.kind,Math.round(x0+6+c*11.4),y0+8+r*9,gi,L,LD,d,dr,t,k);
  }
  drawWeeds(p,weedsOf(p),1);
}
function drawBloom(kind,cx,cy,gi,L,LD,d,dr,t,k){
  if(gi<.34){R(cx,cy-2,1,2,LD);R(cx-1,cy-2,1,1,L);R(cx+1,cy-3,1,1,L);return;}
  const col=FLOWER_COL[kind]||FLOWER_COL.tulip,fc=c=>mix(c,'#a8937c',d*.75);
  if(gi<.67){R(cx,cy-5,1,5,LD);R(cx-1,cy-3,1,1,L);R(cx+1,cy-4,1,1,L);R(cx,cy-6+dr,1,1,fc(col[2]));return;}
  const hx=cx+(dr&&k%2?1:0),hy=cy-8+dr;
  R(cx,cy-6,1,6,LD);R(cx-1,cy-3,1,2,L);R(cx+1,cy-4,1,2,L);
  const A=fc(col[0]),B=fc(col[1]);
  if(kind==='tulip'){R(hx-1,hy,3,3,A);R(hx-1,hy-1,1,1,A);R(hx+1,hy-1,1,1,A);R(hx,hy+1,1,1,B);}
  else if(kind==='peony'){R(hx-2,hy,5,3,A);R(hx-1,hy-1,3,1,A);R(hx-1,hy+3,3,1,A);R(hx-1,hy+1,3,1,B);R(hx,hy,1,1,B);}
  else if(kind==='daisy'){R(hx-1,hy+1,3,1,A);R(hx,hy,1,3,A);R(hx-2,hy+1,1,1,A);R(hx+2,hy+1,1,1,A);R(hx,hy-1,1,1,A);R(hx,hy+1,1,1,B);}
  else if(kind==='lavender'){R(hx,hy-2,1,6,A);R(hx-1,hy-1,1,1,B);R(hx+1,hy,1,1,B);R(hx-1,hy+1,1,1,A);R(hx+1,hy+2,1,1,B);}
  else if(kind==='cornflower'){R(hx-1,hy,3,2,A);R(hx-2,hy-1,1,1,A);R(hx+2,hy-1,1,1,A);R(hx,hy-1,1,1,A);R(hx,hy,1,1,B);}
  else {R(hx-1,hy,3,3,A);R(hx-2,hy+1,5,1,A);R(hx,hy-1,1,1,A);R(hx,hy+1,1,1,B);}
}

/* neglect: weeds + flies (drawn in world space) */
function drawWeeds(p,n,s){
  if(!n) return;
  const [px,py]=posOf(p), r=rng(hashStr(p.id));
  const W1='#6d7f2c',W2='#8a9a38',WD='#4a5a1c';
  for(let i=0;i<n;i++){
    const a=(i/n)*Math.PI*2+r()*.6, dist=(9+r()*6)*Math.min(s,1.5);
    let wx=Math.round(px+Math.cos(a)*dist), wy=Math.round(py+1+Math.sin(a)*4);
    if(p.bed){wx=Math.round(px-BED_W/2+4+r()*(BED_W-8));wy=Math.round(py-BED_H/2+8+r()*(BED_H-8));}
    const k=i%3;
    if(k===0){ // dandelion
      R(wx-3,wy-1,3,1,W1);R(wx+1,wy-1,3,1,W1);R(wx-2,wy-2,2,1,W2);R(wx+1,wy-2,2,1,W2);R(wx,wy-7,1,6,WD);
      if(i%2){R(wx-1,wy-9,3,2,'#f2c230');R(wx,wy-10,1,1,'#f8dc6a');}else{R(wx-1,wy-10,3,3,'#efe9dc');R(wx,wy-9,1,1,'#c9c1b0');}
    }else if(k===1){ // tall grassy weed
      R(wx,wy-9,1,9,W2);R(wx-1,wy-7,1,7,W1);R(wx+1,wy-8,1,8,WD);R(wx-2,wy-5,1,5,WD);R(wx+2,wy-4,1,4,W1);R(wx-3,wy-2,1,2,W1);
    }else{ // thistle
      R(wx,wy-7,1,7,WD);R(wx-2,wy-4,2,1,W1);R(wx+1,wy-5,2,1,W1);R(wx-3,wy-3,1,1,W2);R(wx+3,wy-6,1,1,W2);
      R(wx-1,wy-9,3,2,'#9c5bb5');R(wx,wy-10,1,1,'#c48ad8');R(wx-1,wy-7,3,1,W2);
    }
  }
}
function drawFlies(p,n,t,s){
  const [px,py]=posOf(p), top=plantTop(p);
  for(let i=0;i<n;i++){
    const a=t*(2.4+i*.7)+i*2.1;
    const fx=Math.round(px+Math.cos(a)*(7+i*2)*Math.min(s,1.4)+Math.sin(t*9+i)*1.5), fy=Math.round(py-Math.max(6,top*.5)+Math.sin(a*1.4+i)*6);
    R(fx,fy,2,1,'#1e1a22');R(fx,fy+1,1,1,'#3b3542');
    if(Math.floor(t*24+i)%2){R(fx-1,fy-1,1,1,'#e6ecf5');R(fx+2,fy-1,1,1,'#e6ecf5');}else{R(fx,fy-1,2,1,'#c9d3e2');}
  }
}
function drawThirst(p,t){
  const w=shownWater(p); if(w>=35) return;
  const [px,py]=posOf(p), x=px, y=Math.round(py-plantTop(p)-11+(Math.sin(t*3+px)>0?0:-1));
  R(x-4,y,9,8,'#2a2430');R(x-3,y-1,7,10,'#2a2430');R(x-3,y,7,8,'#ffffff');R(x-4,y+1,9,6,'#ffffff');
  R(x-1,y+9,2,1,'#2a2430');R(x,y+10,1,1,'#2a2430');R(x-1,y+8,2,1,'#ffffff');
  const dc=w<=0?'#9a8f84':'#4fb3e8';
  R(x,y+1,1,1,dc);R(x-1,y+2,3,2,dc);R(x-2,y+4,5,2,dc);R(x-1,y+6,3,1,dc);R(x-1,y+4,1,1,'#bfe9ff');
}
function drawPlant(p,t){
  drawPlantTile(p,t);
  const s=scaleOf(p),[px,py]=posOf(p);
  g.drawImage(pcv,0,0,64,56,Math.round(px-32*s),Math.round(py-52*s),Math.round(64*s),Math.round(56*s));
  drawWeeds(p,weedsOf(p),s);
}

/* ================= fountain ================= */
function drawPool(t){
  const {x0,x1,y0,y1}=POOL;
  if(poolIce()){drawPoolIce(t);return;}
  R(x0,y0,x1-x0,y1-y0,'#3f9ad8');R(x0,y0,x1-x0,3,'#2f7fc0');
  for(let y=y0+5;y<y1;y+=6)for(let x=x0+2;x<x1;x+=6)R(x,y,4,1,'#4fb3e8');
  for(let i=0;i<14;i++){const xx=x0+4+((i*37+Math.floor(t*14))%(x1-x0-8)),yy=y0+6+((i*13)%(y1-y0-9));R(xx,yy,3,1,'#9fdcfa');}
  // float ring + duck
  const b=Math.sin(t*2)>0?0:1;
  const fx=x1-18,fy=y0+22,dx=x0+14,dy=y1-10;
  ell(fx,fy+b,6,3,'#e8506c');ell(fx,fy+b,3,1,'#3f9ad8');R(fx-3,fy-2+b,2,1,'#ffffff');R(fx+3,fy+1+b,2,1,'#ffffff');
  R(dx,dy-b,6,3,'#f2c94c');R(dx+5,dy-2-b,3,3,'#f2c94c');R(dx+8,dy-1-b,2,1,'#f0862a');R(dx+6,dy-2-b,1,1,'#2a2430');
  // diving board
  R(BOARD.x0,BOARD.y-2,BOARD.x1-BOARD.x0,3,'#ffffff');R(BOARD.x0,BOARD.y+1,BOARD.x1-BOARD.x0,1,'#9fb3bd');R(BOARD.x1-5,BOARD.y+2,3,6,'#8a8a8a');
}
/* the pool frozen in December (team, 12 Dec 2026): ice instead of water, you walk on it and glide (13-loop.js), no swim
   ring; the duck stands on the ice and slides slowly to and fro; two flat drifts at the foot, snow on the diving board */
function poolIce(){return winterOn();}
function onIce(x,y){return scene==='garden'&&poolIce()&&x>POOL.x0+1&&x<POOL.x1-1&&y>POOL.y0+3&&y<POOL.y1;}
window.__pool=()=>({frozen:poolIce(),ice:onIce(av.x,av.y),swim:!!av.swim,jump:!!av.jump,x:av.x,y:av.y,mv:!!av.moving});   // tests
window.__poolPut=(x,y)=>{goHome();av.x=x;av.y=y;av.target=null;av.swim=false;av.jump=null;av.vx=av.vy=0;av.lx=x;av.ly=y;camY=camFor(av.y);};
let pdk=null;   // the duck on the ice: where it is, which way it slides
function drawPoolIce(t){
  const {x0,x1,y0,y1}=POOL,w=x1-x0,h=y1-y0;
  R(x0,y0,w,h,'#9fc4ef');R(x0,y0,w,3,'#6fa6e3');R(x0,y0+3,w,1,'#7fb2e8');   // the far wall's shadow
  R(x0,y0+3,1,h-3,'#6fa6e3');R(x0+1,y0+4,2,h-4,'#7fb2e8');   // and the left wall's: the light comes from the top left
  R(x0+3,y0+6,w-6,h-9,'#a9cbf0');   // a little lighter where the light falls in
  // sheen: pairs of short diagonal streaks
  [[9,16,5],[13,15,3],[31,25,5],[35,24,3],[44,12,4],[47,11,2]].forEach(([a,b,n])=>{for(let i=0;i<n;i++)R(x0+a+i,y0+b-i,1,1,i===n-1?'#ffffff':'#eef3f2');});
  // drifts pushed into the bottom corners: low mounds, tallest against the wall, lit top left, shaded bottom right
  const mound=(xa,hs)=>hs.forEach((hh,i)=>{const x=xa+i,last=i===hs.length-1,first=i===0;
    for(let k=0;k<hh;k++){const y=y1-1-k,top=k===hh-1;R(x,y,1,1,top?(xa<x0+w/2&&!last?SNW.hi:SNW.b):k===0?SNW.sh:SNW.b);}
    if(last||(xa>x0+w/2&&first))R(x,y1-1,1,1,SNW.dk);});
  mound(x0+1,[4,4,4,3,3,3,2,2,2,1,1]);mound(x1-8,[1,1,2,2,3,3,3]);
  // snow on the rim: a broken lip along the top edge of the deck, caps on its two top corners (the ladder stays clear)
  const dy=y0-7;
  const lip=(o)=>o>=12&&o<=21?0:(o>=27&&o<=28)||(o>=46&&o<=48)?0:(o<8||(o>=33&&o<=41)||o>=60)?2:1;   // depth per column, from the deck's left edge
  for(let x=x0-7;x<x1+7;x++){const hh=lip(x-x0+7);if(!hh)continue;R(x,dy,1,hh,SNW.b);if(x<x0+20)R(x,dy,1,1,SNW.hi);R(x,dy+hh,1,1,SNW.lo);}
  [[x0-7,1],[x1+4,-1]].forEach(([cx,d])=>{R(cx,dy-1,3,1,SNW.b);R(cx,dy,3,2,SNW.b);R(d>0?cx:cx+2,dy-1,1,1,SNW.hi);R(d>0?cx+2:cx,dy+1,1,1,SNW.sh);});
  // one glint at a time on a streak
  const gk=Math.floor(t/2.6)%3,gp=[[13,12],[35,21],[47,9]][gk],ga=(t%2.6)/2.6;
  if(ga<.35){const gx=x0+gp[0],gy=y0+gp[1];R(gx,gy,1,1,'#ffffff');if(ga>.08&&ga<.27){R(gx-1,gy,1,1,'#ffffff');R(gx+1,gy,1,1,'#ffffff');R(gx,gy-1,1,1,'#ffffff');R(gx,gy+1,1,1,'#ffffff');}}
  // the duck stands on the ice and slides slowly to and fro, feet still; it turns back before it reaches you
  const dy2=y1-14;if(!pdk)pdk={x:x0+20,dir:1,t};const ddt=Math.min(.1,Math.max(0,t-pdk.t));pdk.t=t;
  const me=scene==='garden'&&Math.abs(av.y-(dy2+4))<10?av.x:null;
  if(pdk.x<x0+12)pdk.dir=1;else if(pdk.x>x1-20)pdk.dir=-1;else if(me!==null&&Math.abs(me-(pdk.x+3+pdk.dir*4))<10&&(me-pdk.x)*pdk.dir>0)pdk.dir=-pdk.dir;
  pdk.x+=pdk.dir*ddt*4;const dir=pdk.dir,dx=Math.round(pdk.x),dk=dy2;
  R(dx-1,dk+4,8,1,'#7fb2e8');
  const q=(a,b,c,d,col)=>R(dir>0?dx+a:dx+6-a-c,dk+b,c,d,col);
  q(0,0,6,3,'#f2c94c');q(0,2,6,1,'#dfa868');q(5,-2,3,3,'#f2c94c');q(8,-1,2,1,'#f0862a');q(6,-2,1,1,'#2a2430');q(-1,0,1,1,'#f2c94c');
  q(1,3,1,1,'#f0862a');q(4,3,1,1,'#f0862a');
  // diving board under snow
  R(BOARD.x0,BOARD.y-2,BOARD.x1-BOARD.x0,3,'#ffffff');R(BOARD.x0,BOARD.y+1,BOARD.x1-BOARD.x0,1,'#9fb3bd');R(BOARD.x1-5,BOARD.y+2,3,6,'#8a8a8a');
  R(BOARD.x0+1,BOARD.y-3,BOARD.x1-BOARD.x0-2,1,SNW.b);R(BOARD.x0+3,BOARD.y-3,8,1,SNW.hi);R(BOARD.x0,BOARD.y-2,BOARD.x1-BOARD.x0,1,SNW.lo);
}
function drawSwimmer(x,y,look,o){
  const wl=Math.round(y-9+Math.sin(o.t*3)*0.6);
  g.save();g.beginPath();g.rect(x-20,wl-40,40,40);g.clip();
  drawAvatar(g,x,y+2,look,Object.assign({},o,{shadow:false,can:false}));g.restore();
  const k=Math.floor(o.t*4)%2;ell(Math.round(x),wl,9+k,2,'#9fdcfa');ell(Math.round(x),wl,7,1,'#3f9ad8');
  if(o.moving){R(Math.round(x)-9,wl-1-k,2,1,'#ffffff');R(Math.round(x)+8,wl-2+k,2,1,'#ffffff');}
}
function drawFountain(t){
  if(winterOn()){drawFountainIce(t);return;}
  const x=FOUNT.x,y=FOUNT.y,k=Math.floor(t*10);
  ell(x,y+1,26,10,'#5f9a50');ell(x,y,25,10,'#8f877b');ell(x,y-1,25,9,'#d9d2c6');ell(x,y-1,24,8,'#c8c0b3');
  ell(x,y-2,21,6,'#2f7fc0');ell(x,y-2,20,5,'#4fb3e8');
  for(let i=0;i<6;i++){const a=(t*.6+i/6)*Math.PI*2;R(Math.round(x+Math.cos(a)*14),Math.round(y-2+Math.sin(a)*3.5),2,1,'#9fdcfa');}
  R(x-3,y-15,6,13,'#cfc8bc');R(x-3,y-15,2,13,'#e6e0d6');R(x+2,y-15,1,13,'#a9a195');
  ell(x,y-16,10,3,'#a9a195');ell(x,y-17,10,3,'#e0d9ce');ell(x,y-17,8,2,'#4fb3e8');
  for(let i=0;i<10;i++){if((i+k)%3!==0){R(x-10,y-15+i,1,1,'#7fd0f5');R(x+10,y-15+i,1,1,'#7fd0f5');}}
  for(let i=0;i<7;i++){if((i+k)%3!==1)R(x,y-25+i,1,1,'#bfe9ff');}
  R(x,y-26,1,1,'#ffffff');
}

/* the fountain in December (team, 13 Dec 2026; Vera on 12 Dec: it still splashed open water above the frozen pool):
   no jet, the basin and the bowl iced over in the pool's ice colours, snow on the rim's far edge and a cap on the bowl,
   a fringe of icicles under the bowl where the water used to drip, one glint at a time on the ice */
function drawFountainIce(t){
  const x=FOUNT.x,y=FOUNT.y;
  ell(x,y+1,26,10,'#5f9a50');ell(x,y,25,10,'#8f877b');ell(x,y-1,25,9,'#d9d2c6');ell(x,y-1,24,8,'#c8c0b3');
  ell(x,y-2,21,6,'#6fa6e3');ell(x,y-1,20,5,'#9fc4ef');ell(x+1,y,16,3,'#a9cbf0');   // ice: the far rim's shadow on top, lighter where the light falls
  [[-15,0,4],[-12,0,2],[9,2,4],[12,2,2]].forEach(([a,b,n])=>{for(let i=0;i<n;i++)R(x+a+i,y+b-i,1,1,i===n-1?'#ffffff':'#eef3f2');});   // sheen streaks
  // snow along the far half of the rim: a broken lip that follows the ellipse, lit on the left
  for(let dx=-23;dx<=23;dx++){const o=dx+23;if((o>=9&&o<=12)||(o>=30&&o<=32)||(o>=40&&o<=41))continue;
    const ry=Math.round(y-1-8*Math.sqrt(Math.max(0,1-(dx*dx)/(24*24)))),hh=(o<6||(o>=17&&o<=25))?2:1;
    R(x+dx,ry,1,hh,SNW.b);if(dx<-6)R(x+dx,ry,1,1,SNW.hi);R(x+dx,ry+hh,1,1,SNW.lo);}
  // the column and the bowl
  R(x-3,y-15,6,13,'#cfc8bc');R(x-3,y-15,2,13,'#e6e0d6');R(x+2,y-15,1,13,'#a9a195');
  ell(x,y-16,10,3,'#a9a195');ell(x,y-17,10,3,'#e0d9ce');
  // a cap of snow heaped on the frozen bowl: lit top left, shaded bottom right, inside the bowl's outline
  R(x-7,y-19,14,2,SNW.b);R(x-5,y-20,10,1,SNW.b);R(x-3,y-21,5,1,SNW.b);R(x-3,y-21,3,1,SNW.hi);R(x-5,y-20,4,1,SNW.hi);R(x-7,y-19,3,1,SNW.hi);
  R(x+3,y-20,2,1,SNW.lo);R(x+4,y-19,3,1,SNW.lo);R(x-8,y-18,16,1,SNW.lo);R(x+2,y-21,1,1,SNW.lo);
  // icicles under the bowl's rim: different lengths, irregular gaps
  [[-9,3],[-6,2],[-2,2],[2,3],[5,2],[8,3]].forEach(([a,l])=>{R(x+a,y-14,1,l,'#cfe8f8');R(x+a,y-14,1,1,SNW.hi);});
  // one glint at a time on the ice
  const gk=Math.floor(t/3.1)%3,gp=[[-12,-1],[12,1],[-3,2]][gk],ga=(t%3.1)/3.1;
  if(ga<.3){const gx=x+gp[0],gy=y+gp[1];R(gx,gy,1,1,'#ffffff');if(ga>.08&&ga<.22){R(gx-1,gy,1,1,'#ffffff');R(gx+1,gy,1,1,'#ffffff');R(gx,gy-1,1,1,'#ffffff');R(gx,gy+1,1,1,'#ffffff');}}
}
window.__fountain=()=>({frozen:winterOn(),spray:parts.filter(q=>q.kind==='spray').length});   // tests

/* ================= cottage (outside) ================= */
const HC=66, HB=158, HX=60; // house centre, base line, door centre (core coords)
let smokeT=0;
function drawCottage(t){
  const x0=HC-18;
  R(x0-1,HB-1,38,3,'#5f9a50');
  // chimney
  R(x0+25,HB-44,6,10,'#a99a8a');R(x0+24,HB-45,8,2,'#8a7b6c');R(x0+25,HB-43,1,9,'#c4b6a6');
  // walls
  R(x0+2,HB-21,32,21,'#8b6a4a');R(x0+3,HB-21,30,20,'#f4e8cf');R(x0+3,HB-21,30,2,'#e2d2b2');
  R(x0+3,HB-3,30,3,'#c9b48e');for(let i=0;i<30;i+=5)R(x0+3+i,HB-3,1,3,'#b09a74');
  // door
  R(HX-5,HB-14,10,14,'#5a3420');R(HX-4,HB-13,8,13,'#9a6440');R(HX-4,HB-13,8,1,'#7a4a2f');
  R(HX-2,HB-12,1,12,'#7a4a2f');R(HX+1,HB-12,1,12,'#7a4a2f');R(HX+2,HB-7,1,1,'#f2c94c');
  R(HX-6,HB-1,12,1,'#b09a74');
  // window with shutters + flower box
  const nn=skyState().night;R(x0+21,HB-17,10,8,'#ffffff');R(x0+22,HB-16,8,6,mix('#8fc8f0','#ffd27a',nn));R(x0+25,HB-16,2,6,'#ffffff');R(x0+22,HB-14,8,1,'#ffffff');R(x0+23,HB-16,1,1,'#d6efff');
  R(x0+19,HB-17,2,8,'#c0573a');R(x0+31,HB-17,2,8,'#c0573a');R(x0+19,HB-17,2,1,'#d9744c');R(x0+31,HB-17,2,1,'#d9744c');
  R(x0+20,HB-8,12,2,'#7a4a2f');[[21,'#f49ab8'],[24,'#f2c94c'],[27,'#ffffff'],[30,'#f49ab8']].forEach(([a,c])=>{R(x0+a,HB-10,2,2,c);R(x0+a,HB-9,1,1,'#4f9e3f');});
  // little sign with a heart
  R(HX-4,HB-19,8,4,'#7a4a2f');R(HX-3,HB-18,6,2,'#a8714a');R(HX-2,HB-18,1,1,'#e8506c');R(HX,HB-18,1,1,'#e8506c');R(HX-1,HB-17,1,1,'#e8506c');
  // roof
  for(let i=0;i<20;i++){
    const y=HB-40+i, w=Math.round(16+i*.65), x=HC-w;
    R(x,y,w*2,1,i%4===3?'#b5552a':'#dd7a40');
    if(i%4===1)for(let k=x+2;k<HC+w-1;k+=5)R(k,y,1,1,'#c4612f');
  }
  R(HC-16,HB-41,32,1,'#8a3f1e');R(HC-29,HB-21,58,1,'#8a3f1e');
  R(HC-14,HB-37,5,1,'#f0965a');R(HC-17,HB-32,5,1,'#f0965a');
  if(winterOn())drawRoofSnow(x0);
}
// a blanket of snow on the cottage roof: a soft mound over the ridge, a ragged lower edge, snow down both eaves,
// a white line on the gutter with small icicles under it, and a cap on the chimney
function drawRoofSnow(x0){
  R(HC-14,HB-43,28,1,SNW.dk);R(HC-16,HB-42,32,1,SNW.hi);R(HC-17,HB-42,1,1,SNW.dk);R(HC+16,HB-42,1,1,SNW.dk);
  for(let i=-1;i<6;i++){const y=HB-40+i,w=Math.round(16+i*.65)+1,x=HC-w;
    if(i<3)R(x,y,w*2,1,i<1?SNW.hi:SNW.b);
    else for(let k=x;k<HC+w;k++){const d=(k*7+i)%5;if(i===3?d<4:i===4?d<2:d<1)R(k,y,1,1,k>HC?SNW.sh:SNW.b);}
    R(x-1,y,1,1,SNW.dk);R(HC+w,y,1,1,SNW.dk);}
  for(let i=6;i<20;i++){const y=HB-40+i,w=Math.round(16+i*.65);R(HC-w,y,1,1,SNW.b);R(HC+w-1,y,1,1,SNW.sh);}
  R(HC-29,HB-22,58,1,SNW.b);R(HC-29,HB-22,20,1,SNW.hi);
  for(let k=HC-27;k<HC+28;k+=4+((k*3)%3)){const l=1+((k*5)%3);R(k,HB-20,1,l,'#cfe8f8');R(k,HB-20,1,1,SNW.hi);}
  R(x0+24,HB-47,8,2,SNW.b);R(x0+24,HB-47,5,1,SNW.hi);R(x0+23,HB-46,1,1,SNW.dk);R(x0+32,HB-46,1,1,SNW.dk);
}

