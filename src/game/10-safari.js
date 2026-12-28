/* ================= Safari, a garden style (Sisi, 25 Dec 2026: "I wanted it to be another style, so like dark academia, put it under
   style catalogue"; before that it was a place of its own, 24 Dec 2026, "inspired by Tanzania", see git: 03-safari.js) =================
   Your own garden as a savanna: the layout never moves, the things wear other clothes. Lodge = cottage, wood pile = compost, a slide
   under an acacia, a camp fire with two chairs to sit on = fountain, a little elephant = Mochi, a trunk on a rock = seesaw, a pool
   among rocks = pool, a thorn hedge with lamps = hedge, a watering hole with a deck = pond, acacias and a baobab = farm trees. The
   style's data is in GSTYLES (10-style.js, 'gssafari'); here is its art, called where the other styles have theirs.
   Look: her "Serengeti Golden Hour": broad Kilimanjaro, dithered sky, gold grass with olive and red earth, long violet shadows,
   always golden hour (no night, no winter), calm and open like the garden, ONE balloon, one animal beside the elephant.
   One set of colours (SVC), three tones and an outline for every sprite, no finer detail than the avatar's.
   Colours: Garden 72, and steps mixed from them (haze, olive, gold). Everything is drawn once and kept. */

/* ---------- a tiny pixel sculptor: round shapes in flat tones, lit by the low sun from the top left ---------- */
const svHash=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;};
function svPix(w,h,ol,fn){
  const px=new Array(w*h).fill(null),T=[-.35,.12,.8,1.1];
  const set=(x,y,c)=>{x|=0;y|=0;if(x>=0&&y>=0&&x<w&&y<h)px[y*w+x]=c;},get=(x,y)=>x>=0&&y>=0&&x<w&&y<h?px[y*w+x]:null;
  const lit=(nx,ny,r2)=>-.52*nx-.62*ny+.59*Math.sqrt(Math.max(0,1-r2));
  const tone=(s,P)=>{let k=0;while(k<4&&s>T[k])k++;return P[Math.min(P.length-1,k)];};
  const dot=(x,y,s,P,o)=>{if(o.clip&&!o.clip(x,y))return;if(o.leaf)s+=(svHash((x+(y&1))>>1,y)-.5)*o.leaf;let c=tone(s+(o.b||0),P);if(o.tex)c=o.tex(x,y,c,s)||c;set(x,y,c);};
  const A={w,h,set,get,rect:(x,y,a,b,c)=>{for(let j=0;j<b;j++)for(let i=0;i<a;i++)set(x+i,y+j,c);},
    ell(cx,cy,rx,ry,P,o={}){const q=o.rot||0,C=Math.cos(q),Sn=Math.sin(q),m=Math.ceil(Math.max(rx,ry))+2;
      const run=(gr,f)=>{for(let y=Math.floor(cy-m);y<=cy+m;y++)for(let x=Math.floor(cx-m);x<=cx+m;x++){const dx=x-cx,dy=y-cy,lx=dx*C+dy*Sn,ly=-dx*Sn+dy*C,u=lx/(rx+gr),v=ly/(ry+gr),r2=u*u+v*v;if(r2<=1)f(x,y,u,v,r2);}};
      if(o.ol)run(1,(x,y)=>{if(get(x,y))set(x,y,o.ol);});
      run(0,(x,y,u,v,r2)=>{let gx=u/rx,gy=v/ry;const l=Math.hypot(gx,gy)||1,r=Math.sqrt(r2);gx=gx/l*r;gy=gy/l*r;dot(x,y,lit(gx*C-gy*Sn,gx*Sn+gy*C,r2),P,o);});},
    limb(x0,y0,r0,x1,y1,r1,P,o={}){const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1,m=Math.max(r0,r1)+2;
      const run=(gr,f)=>{for(let y=Math.floor(Math.min(y0,y1)-m);y<=Math.max(y0,y1)+m;y++)for(let x=Math.floor(Math.min(x0,x1)-m);x<=Math.max(x0,x1)+m;x++){
        const k=clamp(((x-x0)*dx+(y-y0)*dy)/L,0,1),r=r0+(r1-r0)*k+gr,ex=x-x0-dx*k,ey=y-y0-dy*k,d=Math.hypot(ex,ey);if(d<=r)f(x,y,ex/r,ey/r,k);}};
      if(o.ol)run(1,(x,y)=>{if(get(x,y))set(x,y,o.ol);});
      run(0,(x,y,u,v)=>dot(x,y,lit(u,v,u*u+v*v),P,o));},
    curve(pts,P,o={}){for(let i=0;i<pts.length-1;i++)A.limb(pts[i][0],pts[i][1],pts[i][2],pts[i+1][0],pts[i+1][1],pts[i+1][2],P,i?Object.assign({},o,{ol:null}):o);}};
  fn(A);
  const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');
  if(ol){const e=[];for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!get(x,y)&&(get(x-1,y)||get(x+1,y)||get(x,y-1)||get(x,y+1)))e.push([x,y]);e.forEach(([x,y])=>set(x,y,ol));}
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const q=px[y*w+x];if(!q)continue;let n=1;while(x+n<w&&px[y*w+x+n]===q)n++;c.fillStyle=q;c.fillRect(x,y,n,1);x+=n-1;}
  return cv;}
const svFlip=cv=>{const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d');c.translate(cv.width,0);c.scale(-1,1);c.drawImage(cv,0,0);return o;};

/* ---------- the colours ---------- */
const SVC=(()=>{const m=mix;return {
  ink:'#2a2430',brn:'#4a3830',shadow:m('#6a3aa0','#8a5a36',.18),
  g:m('#dfa868','#f2d16b',.42),gl:m('#f2d16b','#f6ead2',.3),gm:m('#dfa868','#f2d16b',.68),gd:m('#dfa868','#c69f72',.5),ga:m('#dfa868','#cf7652',.12),gg:m('#82b05a','#dfa868',.42),ggd:m('#6f9f4a','#c99b5c',.3),red:m('#dfa868','#cf7652',.36),
  p:m('#cf9670','#eab892',.2),pl:m('#cf9670','#eab892',.42),pd:m('#cf7652','#a06c48',.45),
  leaf:[m('#1f5a2e','#3b2a22',.2),'#4a7a32',m('#5c9a3c','#c99b5c',.12),m('#84bc52','#f2d16b',.2),m('#8fd17c','#f2d16b',.35)],
  bark:[ '#5a3420','#6b4430','#8a5a36','#a06c48','#cf9670'],
  bao:[m('#6b4430','#6a3aa0',.22),m('#8a5a36','#9f9ca2',.38),m('#a06c48','#b5aa93',.42),m('#cf9670','#d9c4a3',.4),m('#eab892','#f6ead2',.4)],
  ele:[m('#9f9ca2','#221a42',.52),m('#9f9ca2','#221a42',.32),m('#9f9ca2','#7a90c2',.2),m('#cfd6da','#b97a8c',.22),m('#f7d3b5','#cfd6da',.35)],
  hide:['#a06c48','#cf9670','#dfa868',m('#dfa868','#f6ead2',.5),'#f6ead2'],
  cream:['#b5aa93','#d9c4a3',m('#d9c4a3','#f6ead2',.6),'#f6ead2','#fffdf7'],
  wood:['#5a3420','#6b4430','#8a5a36','#c69f72','#dab78c'],
  olive:[m('#4a7a32','#3b2a22',.55),m('#4a7a32','#6b4430',.42),m('#6f9f4a','#8a5a36',.4),m('#82b05a','#dab78c',.45),m('#b8e0a8','#f2d16b',.5)],
  rock:[m('#9f9ca2','#6a3aa0',.4),m('#9f9ca2','#a06c48',.35),m('#b5aa93','#cf9670',.3),m('#d9c4a3','#e9b9a9',.4),'#fde4d0'],
};})();

/* ---------- trees ---------- */
/* a crown of leaf clumps, painted like the garden's trees (farmTree): one dark edge round all, shade under each clump, a lit
   spot at its top left. K: [x, y, rx, ry] from the back to the front */
function svCrown(A,K){const [ol,dk,md,lt,hi]=SVC.leaf,E=(x,y,a,b,c)=>A.ell(x,y,Math.max(1,a-.4),Math.max(1,b-.4),[c]);
  K.forEach(([x,y,a,b])=>E(x,y,a+1,b+1,ol));K.forEach(([x,y,a,b])=>E(x,y,a,b,dk));K.forEach(([x,y,a,b])=>E(x-1,y-1.6,a-1.6,b-1.6,md));
  K.forEach(([x,y,a,b,u])=>{if(!u)E(x-a*.28,y-b*.42,a*.46,b*.4,lt);});K.forEach(([x,y,a,b,u])=>{if(!u&&a>6)A.rect(Math.round(x-a*.5),Math.round(y-b*.66),Math.max(2,Math.round(a*.4)),1,hi);});}
/* the umbrella acacia: a trunk that forks like a V under one wide flat crown */
function svAcacia(w,h,seed){const r=rng(seed),cx=w>>1,B=h-2,bk=['#6b4430','#6b4430','#8a5a36','#a06c48'];return svPix(w,h,null,A=>{
  const fy=h*.66,th=w/30,L=[[cx,B,th*1.5,cx,fy,th*1.1],[cx,fy,th,cx-w*.24,h*.36,th*.6],[cx,fy,th,cx+w*.26,h*.34,th*.6],[cx-1,fy,th*.8,cx+w*.03,h*.3,th*.6]];
  L.forEach(q=>A.limb(q[0],q[1],q[2]+1,q[3],q[4],q[5]+1,[SVC.brn]));L.forEach(q=>A.limb(...q,bk));for(const d of [-1,1])A.limb(cx+d*th*1.6,B,1,cx,B-6,th,bk);A.rect(cx-Math.round(th*2),B+1,Math.round(th*2)*2+1,1,SVC.brn);
  const j=()=>(r()-.5)*2;
  svCrown(A,[[cx,h*.25,w*.22,h*.12],[cx-w*.02,h*.17+j(),w*.2,h*.12],[cx-w*.2,h*.21+j(),w*.17,h*.11],[cx+w*.2,h*.2+j(),w*.17,h*.11],[cx-w*.35,h*.3+j(),w*.13,h*.09],[cx+w*.35,h*.29+j(),w*.13,h*.09],[cx-w*.14,h*.32+j(),w*.17,h*.09,1],[cx+w*.14,h*.32+j(),w*.17,h*.09,1]].map(q=>q.map((v,i)=>i<4?Math.round(v):v)));});}
function svShrubCv(){return svPix(28,20,null,A=>svCrown(A,[[14,8,7,6],[8,12,6,5],[19,12,6,5]]));}
/* the baobab: a swollen, leaning trunk, gnarled arms that bend and fork, a wide thin crown */
function svBaobab(w,h,seed){const r=rng(seed),B=h-2,P=SVC.bao,cx=Math.round(w*.47);return svPix(w,h,SVC.brn,A=>{
  const t0=Math.round(h*.46),W0=w*.13,tips=[],mid=y=>cx+Math.sin((y-t0)*.045)*3.4;
  const arm=(x,y,a,len,q,n)=>{let px=x,py=y;const k=3;for(let i=0;i<k;i++){a+=(r()-.5)*.95;const nx=px+Math.cos(a)*len/k,ny=py+Math.sin(a)*len/k*.8,q1=q*(1-(i+1)/k*.45);A.limb(px,py,q*(1-i/k*.45),nx,ny,q1,[P[1],P[1],P[2],P[3]],{ol:n<2?null:null});px=nx;py=ny;
      if(n&&i===k-2)arm(px,py,a+(r()<.5?-1:1)*(.55+r()*.4),len*.62,q1*.8,n-1);}
    tips.push([px,py]);};
  [[-.95,-2.95,.36],[-.7,-2.35,.36],[-.15,-1.85,.4],[.25,-1.25,.42],[.7,-.75,.38],[.95,-.22,.42]].forEach(([k,a,l])=>arm(mid(t0)+k*W0*.7,t0+5,a,w*l,w*.044,1));
  const hw=(y,s)=>{const k=(y-t0)/(B-t0);return Math.min(1,.62+.38*Math.sqrt(Math.max(0,y-t0)/16))*W0*(.86+.52*Math.sin(Math.min(1,k*1.1)*2.3)+(s?.1:-.02)*Math.sin(k*8+s*2))+w*.1*Math.pow(Math.max(0,k),7);};
  for(let y=t0;y<=B;y++){const l=hw(y,0),q=hw(y,1),m0=mid(y);for(let x=Math.ceil(m0-l);x<=m0+q;x++){const u=x<m0?(x-m0)/l:(x-m0)/q,f=Math.sin(u*6+Math.sin(y*.11+u)*.9);A.set(x,y,P[u<-.55?3:u>.52||f<-.9?1:2]);}}
  [[-1.25,4],[-.5,2],[.35,3],[1.2,5]].forEach(([k,d])=>A.limb(cx+k*W0*.9,B-8,3,cx+k*W0*1.3+(k<0?-d:d),B,1.6,[P[1],P[2],P[2],P[3]],{clip:(a,b)=>b<=B}));
  A.ell(cx+4,Math.round(h*.72),3,6,[P[0]]);A.ell(cx+5,Math.round(h*.725),1.6,4,[SVC.ink]);
  tips.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{const k=1.05+r()*.55;x=clamp(Math.round(x),13,w-14);y=Math.max(8,Math.round(y));svCrown(A,[[x,y-2,Math.round(8*k),4],[x-Math.round(6*k),y+1,Math.round(6*k),3],[x+Math.round(6*k),y+1,Math.round(6*k),3]]);});
});}

/* ---------- the animals ---------- */
/* the little elephant (Sisi, 25 Dec 2026: "nicer"): a round calf in Mochi's size: big head, big soft ear, curled trunk, saddle cloth with
   a gold hem. ph: 0 standing, 1-2 walking; lie: asleep, legs folded, head low, eye shut */
const SV_EL=[mix('#9f9ca2','#6a3aa0',.42),mix('#9f9ca2','#8fa0d6',.4),mix('#cfd6da','#8fa0d6',.42),mix('#cfd6da','#c9a6e8',.22),mix('#cfd6da','#fffdf7',.6)];
function svBuddy(ph,lie){return svPix(48,36,mix('#4a3830','#6a3aa0',.3),A=>{const E=SV_EL,F=E.slice(0,3),O='#2a2430',f=lie?0:ph,dy=lie?5:0,hy=lie?9:0;
  const leg=(x,y,P,up)=>{A.limb(x,y,2.5,x,31.5-up,2.4,P);A.rect(x-2,34-up,5,1,P[0]);A.set(x-1,33-up,E[4]);A.set(x+1,33-up,E[4]);for(let k=-3;k<4;k++){A.set(x+k,35-up,null);}};
  if(!lie){const F=[E[0],E[0],E[1]];leg(13,26,F,f===2?1:0);leg(27,26,F,f===1?1:0);}
  A.limb(8,18+dy,.6,5,23+dy,.6,F);A.rect(4,24+dy,2,2,'#6b4430');
  A.ell(18,20.5+dy,11.5,lie?8:8.6,E,{b:.12});
  if(lie){A.limb(11,32,2.2,16,32.4,2,E,{ol:E[0]});A.limb(25,32,2.2,30,32.4,2,E,{ol:E[0]});}
  else{leg(10,27,E,f===1?1:0);leg(23,27,E,f===2?1:0);}
  /* cloth: follows the round back */
  for(let x=12;x<=21;x++){const top=Math.round(20.5+dy-(lie?8:8.6)*Math.sqrt(1-Math.pow((x-18)/11.5,2)))-1;A.rect(x,top,1,8,x<14?'#c9405f':'#e8506c');A.set(x,top+8,'#f2c94c');if(x%2)A.set(x,top+9,'#f2c94c');A.set(x,top,'#f4a7b9');}
  /* trunk, then the big round head over it */
  if(lie)A.curve([[36,19+hy,2.8],[39,22+hy,2.3],[42,24+hy,1.7],[45,23+hy,1.2]],E,{b:.1});
  else A.curve([[37,17,2.9],[39.5,21,2.4],[40,25,2],[42,27.4,1.6],[44.6,25.6,1.2]],E,{b:.1});
  A.ell(32,13.5+hy,8,7.6,E,{b:.2});
  A.set(31,5+hy,E[1]);A.set(33,5+hy,E[1]);
  /* ear */
  A.ell(25.5,14.5+hy,5.6,7,E,{ol:E[0],b:.1});A.ell(25.3,15+hy,3.4,4.8,['#eba3bb','#f4a7b9','#f4a7b9','#f4a7b9',mix('#f4a7b9','#fde4d0',.5)]);
  /* face */
  if(lie){A.set(34,14+hy,O);A.rect(35,15+hy,2,1,O);A.set(37,14+hy,O);}
  else{A.rect(35,12,2,3,O);A.set(35,12,'#fffdf7');}
  A.rect(33,17+hy,2,1,'#f4a7b9');
  A.rect(36,20+hy,2,2,'#fffdf7');A.set(38,22+hy,'#fffdf7');});}
function svFlamingo(m){const P=['#c96f6f','#eba3bb','#f4a7b9','#fde4d0'],D=m?[
"......................","......................","......................","......................","......................",
"...............22.....","..............2112....","..............2..2....","....2222.....22..2....","..222233222.22...2....",".2222333322222...2....","122222222222.....2....","11122222221......2....","..111111111......2....","...11111........22....","...0...0.......222....","...0...0.......22k....","...0...0........kk....","...0...0..............","...0...0..............","...0...0..............","...0...0.............."]:[
"...............222....","..............22k2....","..............2..22...","..............2...kk..","..............22...k..","...............22.....","................2.....","................2.....","....2222.......22.....","..222233222..222......",".22223333222222.......","1222222222222.........","11122222221...........","..111111111...........","...11111..............","...0...0..............","...0...0..............","...0...0..............","...0...0..............","...0...0..............","...0...0..............","...0...0.............."];
  return svPix(24,24,mix('#c96f6f','#2a2430',.4),A=>D.forEach((r,y)=>[...r].forEach((c,x)=>{if(c!=='.')A.set(x+1,y+1,c==='k'?SVC.ink:P[+c]);})));}

/* ---------- the camp ---------- */
/* the lodge: a canvas house on a wooden veranda, the evening light on inside, curtains blowing open, lanterns, pots */
function svTent(){return svPix(88,72,SVC.brn,A=>{const C=SVC.cream,W=SVC.wood,L=SVC.leaf,R=A.rect,gl='#ffd23f',or='#f2a03a',w1=mix('#f2a03a','#f6ead2',.45);
  for(const x of [4,24,61,81])R(x,62,3,7,W[1]);
  R(2,58,84,5,W[2]);R(2,58,84,1,W[3]);for(let x=8;x<84;x+=10)R(x,59,1,4,W[1]);
  for(let y=50;y<58;y++)R(3,y,82,1,(y-50)%4===3?W[2]:W[3]);R(30,50,28,8,w1);R(30,53,28,1,W[3]);R(30,57,28,1,W[3]);
  R(33,58,22,4,W[4]);R(33,61,22,1,W[2]);R(31,62,26,4,W[3]);R(31,65,26,1,W[1]);R(29,66,30,4,W[4]);R(29,69,30,1,W[2]);
  for(let x=9;x<79;x++)R(x,26,1,25,x>67?C[1]:(x*3)%13<3?C[1]:C[2]);R(9,26,70,3,C[0]);
  /* the open front: lamp light on the back wall, a made bed */
  R(27,28,34,23,mix(or,'#8a5a36',.5));A.ell(44,34,14,8,[mix(or,'#8a5a36',.15)],{clip:(x,y)=>y>=28});A.ell(44,33,8,5,[mix(or,gl,.5)],{clip:(x,y)=>y>=28});R(27,47,34,4,W[2]);
  R(36,38,17,6,W[1]);R(37,39,15,4,W[3]);R(35,43,19,7,C[3]);R(35,43,19,1,C[4]);R(37,41,6,3,C[4]);R(45,41,6,3,C[4]);R(35,46,19,2,'#d9483b');R(35,49,19,1,C[1]);
  R(44,28,1,2,SVC.brn);R(42,30,4,3,gl);R(43,31,2,1,'#fffdf7');
  for(const s of [0,1])for(let y=28;y<51;y++){const n=Math.round(y<40?7-(y-28)*.3:3+(y-40)*.3);for(let i=0;i<n;i++)A.set(s?60-i:27+i,y,i===n-1?C[1]:i%3===2?C[1]:C[3]);}
  R(27,39,4,2,'#cf7652');R(57,39,4,2,'#cf7652');
  for(const x of [14,65]){R(x,32,9,10,C[0]);R(x+1,33,7,8,or);R(x+2,34,5,3,gl);R(x+4,33,1,8,C[1]);R(x+1,37,7,1,C[1]);}
  /* the roof */
  for(let y=4;y<25;y++){const k=(y-4)/20,l=Math.round(26-23*Math.pow(k,.82)),q=87-l;for(let x=l;x<=q;x++){const u=(x-44)/(q-l)*2,seam=[-.46,0,.46].some(v=>Math.abs(u-v)*(q-l)/2<.5);A.set(x,y,seam?C[1]:u<-.6?C[4]:u>.56?C[1]:y>21?C[2]:C[3]);}}
  R(26,3,36,1,C[4]);R(26,2,36,1,W[2]);R(43,0,2,2,W[2]);
  for(let x=3;x<85;x++){const k=(x-3)%8;R(x,25,1,k===0||k===7?1:k===1||k===6?2:3,'#cf7652');A.set(x,25,x>70?'#cf7652':'#eab892');}
  for(const x of [6,24,61,79]){R(x,28,2,30,W[2]);R(x,28,1,30,W[3]);}
  for(const [a,b] of [[8,24],[63,79]]){R(a,49,b-a,2,W[3]);R(a,50,b-a,1,W[1]);for(let x=a+2;x<b-1;x+=4)R(x,51,1,7,W[1]);}
  /* pots beside the steps */
  for(const x of [28,59]){R(x-2,58,6,5,'#cf7652');R(x-2,58,6,1,'#eab892');R(x+2,59,2,4,'#a06c48');[[-5,51],[-2,47],[1,46],[4,48],[6,52]].forEach(([d,y],i)=>A.curve([[x+1,58,1.2],[x+1+d*.6,(58+y)/2-1,1],[x+1+d,y,.5]],[i%2?L[2]:L[1]]));}
});}
/* ---------- the garden's things in their safari clothes ---------- */
const svWoodCv=()=>svPix(32,22,SVC.brn,A=>{const W=SVC.wood;[[5,17],[12,17],[19,17],[26,17],[9,11],[16,11],[23,11],[13,5],[20,5]].forEach(([x,y],i)=>{A.ell(x,y,3.6,3.4,[W[1]]);A.ell(x-.4,y-.4,2.6,2.4,[i%3?W[3]:W[4]]);A.set(x,y,W[1]);});});
const svDeckCv=()=>svPix(33,40,SVC.brn,A=>{const R=A.rect,W=SVC.wood;R(3,34,3,5,W[1]);R(27,34,3,5,W[1]);for(let y=1;y<35;y++)R(2,y,29,1,(y-1)%5===4?W[1]:(y-1)%5===0?'#f6ead2':W[4]);for(let i=0;i<7;i++){R(4,2+i*5,1,1,W[1]);R(28,2+i*5,1,1,W[1]);R(9+(i*7)%15,3+i*5,4,1,W[3]);}});
function svChairCv(){return svPix(20,22,SVC.brn,A=>{const C=SVC.cream,W=SVC.wood,R=A.rect;
  for(let i=0;i<7;i++){R(4+Math.round(i*1.6),14+i,2,1,W[2]);R(14-Math.round(i*1.6),14+i,2,1,W[3]);}
  R(3,1,1,13,W[3]);R(16,1,1,13,W[2]);R(4,2,12,6,C[3]);R(4,7,12,1,C[1]);R(2,9,4,1,W[4]);R(14,9,4,1,W[4]);R(4,11,12,3,C[2]);R(4,13,12,1,C[1]);
});}
function svRockCv(w,h,seed){const r=rng(seed);return svPix(w,h,SVC.brn,A=>{const cl=(x,y)=>y<h-1;A.ell(w*.62,h*.68,w*.33,h*.36,SVC.rock,{clip:cl});A.ell(w*.36,h*.6,w*.31,h*.52,SVC.rock,{clip:cl,ol:SVC.rock[0]});A.ell(w*.72,h*.86,w*.2,h*.24,SVC.rock,{clip:cl,ol:SVC.rock[0]});});}
function svAloeCv(fl){return svPix(26,34,mix('#1f5a2e','#2a2430',.4),A=>{const P=['#1f5a2e','#5f9a50','#6f9474',mix('#6f9474','#f6ead2',.4),'#f2d16b'];
  if(fl){A.limb(13,24,.8,14,8,.8,['#8a5a36']);A.limb(14,10,2.3,14,2,1,['#d9483b','#d9483b','#f2a03a','#ffd23f']);}
  [[-11,17],[11,17],[-9,11],[9,12],[-5,7],[5,8],[0,8]].forEach(([dx,y],i)=>A.curve([[13+dx*.15,31,2.6],[13+dx*.75,(31+y)/2+4,2],[13+dx,y+10,.7]],P,{ol:P[0]}));});}
function svReedCv(seed){const r=rng(seed);return svPix(26,30,null,A=>{for(let i=0;i<9;i++){const x=3+i*2.4,t=4+r()*12,b=(r()-.5)*7;A.curve([[x,29,.9],[x+b*.3,18,.8],[x+b,t,.5]],[i%3?'#4a7a32':'#82b05a']);if(i%3===1)A.limb(x+b,t,1.2,x+b,t+5,1.2,['#6b4430','#8a5a36']);}});}
/* tall dry grass: a thick clump of blades that hides legs. k 0 gold, 1 olive */
function svGrassCv(seed,k){const r=rng(seed*7+k),C=k?[SVC.ggd,SVC.gg,mix(SVC.gg,'#f2d16b',.45)]:[mix(SVC.gd,'#a06c48',.22),SVC.gm,SVC.gl];return svPix(34,24,null,A=>{
  const L=[];for(let i=0;i<30;i++)L.push([2+r()*30,r()]);L.sort((a,b)=>b[1]-a[1]).forEach(([x,q],i)=>{const e=1-Math.abs(x-17)/19,h=5+(8+9*q)*e,b=(x-17)*.22+(r()-.4)*3;A.curve([[x,23,.8],[x+b*.35,23-h*.6,.7],[x+b,23-h,.45]],[C[i<10?0:i<20?1:2]]);});});}
function svBalloonCv(k){const P=[[['#d9483b','#cf7652'],['#f6ead2','#fffdf7']],[['#7a90c2','#8fa0d6'],['#f7d3b5','#fde4d0']],[['#dfa868','#f2d16b'],['#c96f6f','#eba3bb']]][k];return svPix(19,27,null,A=>{
  A.ell(9,8.6,8.6,8.4,[SVC.cream[0]],{tex:(x,y)=>{const w=Math.sqrt(Math.max(.1,1-((y-8.6)/8.6)**2)),u=(x-9)/(8.6*w),b=Math.floor((Math.asin(clamp(u,-1,1))/Math.PI+.5)*6.99);return P[b%2][u<-.1?1:0];}});
  A.rect(5,16,9,1,P[0][0]);A.rect(6,17,7,1,P[0][0]);A.rect(7,18,5,1,P[1][0]);A.set(7,20,SVC.brn);A.set(11,20,SVC.brn);A.set(7,21,SVC.brn);A.set(11,21,SVC.brn);A.rect(7,22,5,3,'#8a5a36');A.rect(7,22,5,1,'#cf9670');});}
const svLampCv=()=>svPix(9,25,SVC.brn,A=>{const R=A.rect;R(4,8,1,16,'#8a5a36');R(3,23,3,1,'#6b4430');R(4,1,1,1,'#6b4430');R(2,2,5,1,'#6b4430');R(2,3,5,5,'#f2a03a');R(3,4,3,3,'#ffd23f');R(4,4,1,2,'#fffdf7');R(2,8,5,1,'#6b4430');});

/* ---------- sprites, made once ---------- */
const svC={};const svS=(k,f)=>svC[k]||(svC[k]=f());
const svFace=(k,f,dir)=>dir<0?svS(k+'l',()=>svFlip(svS(k,f))):svS(k,f);
function svPut(cv,x,y){X.drawImage(cv,Math.round(x)-(cv.width>>1),Math.round(y)-cv.height+1);}
/* the long evening shadow: the sprite itself, sheared away from the sun and laid flat (one colour, drawn half through; Sisi, 24 Dec 2026: "lange Schatten in warmem Violett") */
const SV_SX=.62,SV_SY=.26;
function svShadeCv(cv){const w=cv.width,h=cv.height,s=document.createElement('canvas');s.width=w;s.height=h;let c=s.getContext('2d');c.drawImage(cv,0,0);c.globalCompositeOperation='source-in';c.fillStyle=SVC.shadow;c.fillRect(0,0,w,h);
  const o=document.createElement('canvas');o.width=w+Math.ceil(h*SV_SX)+1;o.height=Math.ceil(h*SV_SY)+2;c=o.getContext('2d');for(let y=0;y<h;y++){const u=h-1-y;c.drawImage(s,0,y,w,1,Math.round(u*SV_SX),Math.round(u*SV_SY),w,1);}return o;}
function svShadow(key,cv,x,y){const s=svS('sh'+key,()=>svShadeCv(cv));X.drawImage(s,x-(cv.width>>1),y-1);}


function svShade(key,cv,x,y){const a=X.globalAlpha;X.globalAlpha=.25;svShadow(key,cv,Math.round(x),Math.round(y));X.globalAlpha=a;}
/* the hedge: the garden's low row with dry gold tips, thorn green, open at the gate */
const svHedgeCv=()=>svS('hg',()=>svPix(40,13,null,A=>{const L=SVC.leaf;A.rect(0,3,40,10,L[1]);for(let x=0;x<40;x++){const h=[2,1,1,2,3,2,1,2][x&7];A.rect(x,h,1,3,L[2]);A.set(x,h,x%5<2?'#f2d16b':L[3]);if((x*7)%11<4)A.rect(x,7+(x%3),2,1,L[2]);if((x*5)%13<3)A.set(x,9,L[0]);}A.rect(0,12,40,1,L[0]);}));
/* soft value noise, for the big calm patches of grass */
function svNoise(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,s=f*f*(3-2*f),t=g*g*(3-2*g),a=svHash(i,j),b=svHash(i+1,j),c=svHash(i,j+1),d=svHash(i+1,j+1);return a+(b-a)*s+(c-a)*t+(a-b-c+d)*s*t;}

/* ---------- the backdrop: sky, sun, Kilimanjaro and its foothills. Soft steps are dithered (svBay), never see-through ---------- */
const svBay=(x,y)=>[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(y&3)*4+(x&3)]/16;
const svRamp=(C,v,x,y)=>{v=clamp(v,0,C.length-1.001);const i=Math.floor(v),f=(v-i-.5)*2.2+.5;return C[f>svBay(x,y)?i+1:i];};
function svSky(w){const O=750,x0=O-(w>>1),x1=x0+w;   /* the panorama is 1500 wide, its middle over the garden's; only what you see is painted */
  return svPix(w,170,null,B=>{const m=mix,A=Object.assign({},B,{set:(x,y,c)=>B.set(x-x0,y,c),ell:(x,y,a,b,P)=>B.ell(x-x0,y,a,b,P)});
  const S0=[m('#8fa0d6','#c9a6e8',.5),m('#c9a6e8','#8fa0d6',.2),m('#c9a6e8','#e9b9a9',.3),m('#c9a6e8','#f7d3b5',.52),m('#e9b9a9','#f7d3b5',.55),'#f7d3b5',m('#f7d3b5','#f2d16b',.28),m('#f6ead2','#f2d16b',.4)];
  for(let y=0;y<170;y++)for(let x=x0;x<x1;x++)A.set(x,y,svRamp(S0,y/17,x,y));
  A.ell(O-98,104,14,14,[m('#f7d3b5','#ffd23f',.4)]);A.ell(O-98,104,11,11,[m('#f6ead2','#ffd23f',.25)]);A.ell(O-98,104,9,9,['#fffdf7']);
  /* long thin clouds, lit from below */
  const cl=(x,y,w,sd)=>{for(let i=0;i<5;i++){const q=w*(.3+.4*svHash(i,sd)),dx=(svHash(i,sd+1)-.5)*w*1.3,dy=Math.round((svHash(i,sd+2)-.5)*7);A.ell(O+x+dx,y+dy,q,1.9,[m('#c9a6e8','#e9b9a9',.45)]);A.ell(O+x+dx-2,y+dy+1,q*.86,1.2,['#fde4d0']);A.ell(O+x+dx-3,y+dy+1,q*.5,.6,['#fffdf7']);}};
  [[-70,24,34,3],[92,70,40,7],[-190,66,44,12],[230,30,46,16],[-340,34,50,21],[380,62,44,25],[520,28,50,31],[-520,58,48,36],[660,60,40,41],[-660,30,40,44]].forEach(q=>cl(...q));
  /* the far range, pale */
  const range=(b,amp,fr,sd,C,rough)=>{for(let x=x0;x<x1;x++){const y0=Math.round(b-amp*svNoise(x*fr,sd)-amp*.35*svNoise(x*fr*3.1,sd+4)-(rough||0)*svNoise(x*.3,sd+8));for(let y=y0;y<170;y++)A.set(x,y,svRamp(C,(y-y0)/9,x,y));}};
  range(136,26,.011,3,[m('#8fa0d6','#f7d3b5',.5),m('#8fa0d6','#f7d3b5',.6),m('#c9a6e8','#f7d3b5',.7)]);
  /* Kilimanjaro: a huge flat dome, the wide icy rim broken into tongues, Mawenzi's old crags far down on its right shoulder */
  const T=74,cx=-16,top=x=>{const a=Math.abs(x),s=x<0?215:238;return a<31?T+1.6*svNoise(x*.13+9,2)+(x>8?1.5:0)-(x<-14?1:0):T+(1-Math.pow(1-Math.min(1,(a-31)/s),1.85))*74;};
  const prof=x=>{let y=top(x)+(svNoise(x*.11,7)-.5)*3.4+(svNoise(x*.32,3)-.5)*1.6;const q=x-118;if(q>-34&&q<40)y=Math.min(y,97+Math.abs(q)*(q<0?.95:.72)+[0,4,1,5,2,3][(Math.abs(q)>>1)%6]);return y;};
  const M=[m('#8fa0d6','#e9b9a9',.52),m('#8fa0d6','#c9a6e8',.42),m('#7a90c2','#8fa0d6',.45),m('#7a90c2','#6a3aa0',.15)];
  for(let x=-262;x<=285;x++){if(O+cx+x<x0||O+cx+x>=x1)continue;const y0=Math.round(prof(x));for(let y=y0;y<152;y++){
    const a=(x+(svNoise(x*.045,y*.07)-.5)*34)/(34+(y-T)*1.7),n=svNoise(a*7+30,(y-T)*.03+2)*.65+svNoise(a*17+5,(y-T)*.06+7)*.35,sh=a*.95+(n-.5)*2.5+(svNoise(x*.09,y*.13)-.5)*.9;
    let c=svRamp(M,clamp(1.25+sh*1.25,0,3),x,y);const hz=(y-104+svNoise(x*.04,3)*10)/44;if(hz>0){const k=svRamp([0,.22,.42,.6],hz*3,x,y);if(k)c=m(c,'#f7d3b5',k);}
    const ice=T+7+17*svNoise(a*8+3,1)+9*svNoise(a*21,4)-(Math.abs(x)>40?(Math.abs(x)-40)*.32:0)-(x>20?4:0);
    if(y<ice&&svNoise(x*.16+4,y*.3)<.95&&x<92)c=svRamp(['#fffdf7',m('#fffdf7','#c9a6e8',.28),m('#c9d9f0','#c9a6e8',.35)],clamp(.55+sh*.7,0,2),x,y);
    A.set(O+cx+x,y,c);}}
  /* foothills, each row closer, warmer and rougher */
  range(142,15,.017,9,[m('#8fa0d6','#e9b9a9',.45),m('#8fa0d6','#e9b9a9',.6),m('#e9b9a9','#f7d3b5',.4)],1);
  range(148,12,.026,14,[m('#7a90c2','#b97a8c',.45),m('#b97a8c','#e9b9a9',.4),m('#e9b9a9','#f2d16b',.35)],2);
  range(151,7,.04,19,[m('#6f9f4a','#b97a8c',.42),m('#6f9f4a','#dfa868',.4),m('#82b05a','#dfa868',.6)],3);
});}

/* ---------- the ground: gold grass, olive hollows, red earth, in soft patches and short blades. Your own paths, beds and
   water are drawn over it (10-paths.js, 10-veg.js, svPond). y as in the garden, from the far plain down ---------- */
const SV_HZ=146;   /* where the grass starts */
const svPondNear=(x,y)=>Math.hypot((x-POND.x)/POND.rx,(y-POND.y)/POND.ry);
function svGround(w,h){const c=document.createElement('canvas'),x0=-(w>>1)+120;c.width=w;c.height=h;const old=X,C=SVC,m=mix;
  const far=m('#f2d16b','#f7d3b5',.45),FR={},fr=(k,y)=>{const v=Math.max(0,Math.ceil((176-y)/7))*.13;if(!v)return k;return FR[k+v]||(FR[k+v]=m(k,far,Math.min(.6,v)));};
  /* sx = x in the noise's own coordinates, so the patches lie where they lay in Sisi's approved picture */
  const grn=(x,y)=>svNoise((x+240)*.016+3,y*.03+1)+.28*svNoise((x+240)*.06,y*.11+6)+Math.max(0,1.75-svPondNear(x,y))*.55,red=(x,y)=>svNoise((x+240)*.02+40,y*.036+9)+.25*svNoise((x+240)*.09,y*.16);
  const redC=m(C.g,C.red,.6),cG=m(C.ggd,'#4a7a32',.3),cGl=m(C.gg,'#f2d16b',.35),cD=m(C.gd,'#a06c48',.12);
  try{X=c.getContext('2d');X.translate(-x0,-SV_HZ);const r=rng(77),x1=x0+w;
    for(let y=SV_HZ;y<SV_HZ+h;y++){let run=null,a=x0;for(let x=x0;x<=x1;x++){let k=null;if(x<x1){
      const d=Math.hypot((x-FOUNT.x)/40,(y-FOUNT.y+1)/19)+(svNoise(x*.17,y*.26)-.5)*.22;   /* trodden dust round the camp fire */
      if(d<1)k=d>.88?C.p:C.pl;
      else{const G=grn(x,y),E=red(x,y);k=G>1?svRamp([C.gm,C.gg],(G-1)*8,x,y):E>1.02?svRamp([C.g,redC],(E-.98)*8,x,y):svNoise((x+240)*.03+70,y*.06)>.7?C.gm:C.g;}
      k=fr(k,y);}
      if(k!==run){if(run)R(a,y,x-a,1,run);run=k;a=x;}}}
    /* the far plain: a thin line of trees in the haze */
    const tr=m('#6f9f4a','#b97a8c',.38);for(let i=0,n=Math.round(w/26);i<n;i++){const x=Math.round(x0+i/n*w+r()*22),b=5+Math.floor(r()*7),y=152+Math.floor(r()*9);R(x-b,y-7,b*2,2,tr);R(x-b+2,y-8,b*2-5,1,m(tr,'#f2d16b',.3));R(x,y-5,1,5,m('#8a5a36','#b97a8c',.4));}
    /* blades: short strokes, soft ones, in the colour of what grows there */
    for(let i=0,n=Math.round(w*h/330);i<n;i++){const x=Math.floor(x0+r()*w),y=Math.floor(170+r()*(h+SV_HZ-172));if(Math.hypot((x-FOUNT.x)/40,(y-FOUNT.y+1)/19)<1.15)continue;const G=grn(x,y)>1.02,l=2+Math.floor(r()*3);
      R(x,y-l,1,l,G?(i%3?cG:cGl):i%3?cD:C.gl);if(i%2)R(x+1,y-l+1,1,l-1,G?C.ggd:C.gd);}
  }finally{X=old;}
  return c;}
/* sky and ground for the garden's background (gsGround): kept, because the background is painted again with every path you lay */
let svLay=null;
function svBackdrop(w,h){if(svLay&&(svLay.w!==w||svLay.h!==h||!svLay.gd.getContext('2d').getImageData(w>>1,90,1,1).data[3])){if(svLay.w===w&&svLay.h===h)for(const k in svC)delete svC[k];svLay=null;}   /* iPhones may drop pictures: paint them again */
  if(!svLay)svLay={w,h,sky:svSky(w),gd:svGround(w,h-OY-SV_HZ)};
  R(0,0,w,OY,mix('#8fa0d6','#c9a6e8',.5));X.drawImage(svLay.sky,0,OY);X.drawImage(svLay.gd,0,OY+SV_HZ);}
/* the mountain for the style card: a few flat steps, the same dome */
function svMini(hz,w){const c=w>>1,k=w/64,C=['#fffdf7',mix('#8fa0d6','#c9a6e8',.3),mix('#7a90c2','#8fa0d6',.5)];
  for(let x=0;x<w;x++){const a=Math.abs(x-c)/k,y=Math.round(hz-(23-Math.pow(Math.max(0,a-7)/27,.75)*21)*k);if(y<hz){R(x,y,1,hz-y,x<c+3?C[1]:C[2]);const s=Math.round((a<15?5+(x*5)%3-a*.2:0)*k);if(s>0)R(x,y,1,s,C[0]);}}R(0,hz-2,w,2,mix('#6f9f4a','#dfa868',.5));}

/* the lodge in small, for the style card (gsCanvas, gsPartCanvas): its middle x, its foot y, 40 x 32 */
function svMiniLodge(x,y){const C=SVC.cream,W=SVC.wood,k=SVC.brn;R(x-17,y-18,34,14,k);R(x-16,y-18,32,13,C[2]);R(x+10,y-18,6,13,C[1]);
  for(let i=0;i<12;i++){const w=20-Math.round(Math.pow(1-i/11,.85)*9);R(x-w-1,y-30+i,2*w+2,1,k);R(x-w,y-30+i,2*w,1,C[3]);R(x-w,y-30+i,Math.round(w*.5),1,C[4]);R(x+Math.round(w*.5),y-30+i,Math.round(w*.5),1,C[1]);}
  R(x-11,y-31,22,1,k);R(x-20,y-19,40,1,'#cf7652');for(let i=-19;i<20;i+=4)R(x+i,y-18,2,1,'#cf7652');
  R(x-7,y-16,14,11,'#f2a03a');R(x-4,y-15,8,4,'#ffd23f');R(x-5,y-9,10,4,C[4]);R(x-5,y-7,10,1,'#d9483b');R(x-7,y-16,2,11,C[3]);R(x+5,y-16,2,11,C[3]);
  for(const a of [-14,10]){R(x+a,y-15,4,5,k);R(x+a+1,y-14,2,3,'#ffd23f');}
  R(x-20,y-5,40,4,k);R(x-19,y-5,38,2,W[3]);R(x-19,y-3,38,1,W[2]);for(const a of [-18,16])R(x+a,y-1,2,2,k);R(x-6,y-4,12,2,W[4]);R(x-7,y-2,14,2,W[3]);R(x-8,y,16,1,W[2]);}

/* ---------- the water ---------- */
const svWater=()=>svS('w3',()=>[mix('#9fc4ef','#f7d3b5',.5),mix('#8fa0d6','#9fc4ef',.6),mix('#8fa0d6','#9fc4ef',.25),mix('#8fa0d6','#7a90c2',.45)]);
const svMud=()=>svS('md',()=>[mix('#a06c48','#8a5a36',.3),'#a06c48',mix('#a06c48','#cf9670',.5)]);
/* the watering hole: the pond's own shape with a muddy, uneven bank (drawPondBG) */
function svPond(cx,cy,rx,ry){const W3=svWater(),M=svMud();for(let y=cy-ry-9;y<=cy+ry+11;y++)for(let x=cx-rx-14;x<=cx+rx+14;x++){
  const u=(x-cx)/(rx+1),v=(y-cy-1)/(ry+1),a=Math.atan2(v,u),d=Math.hypot(u,v),e=1.14+.05*Math.sin(3*a+1)+.03*Math.sin(5*a+.4)+(svNoise(x*.17,y*.26)-.5)*.1;
  const c=d<1?svRamp(W3,(1-d)*7,x,y):d<1.04?'#6b4430':d<e?svRamp(M,(d-1.04)*18,x,y):null;if(c)R(x,y,1,1,c);}
  for(const [a,b,s] of [[-.8,.86,5],[.86,.72,1]])svPut(svS('r'+s,()=>svRockCv(20,12,s)),cx+a*(rx+6),cy+b*(ry+8));}
/* the pool among the rocks: it fills the pool's own box, so you swim and jump in as ever */
function svPoolCv(){const w=POOL.x1-POOL.x0,h=POOL.y1-POOL.y0,W3=svWater(),M=svMud(),c=document.createElement('canvas');c.width=w+28;c.height=h+26;const old=X;try{X=c.getContext('2d');
  for(let y=0;y<c.height;y++)for(let x=0;x<c.width;x++){const u=(x-14-w/2+.5)/(w/2+1),v=(y-13-h/2+.5)/(h/2+1),a=Math.atan2(v,u),d=Math.pow(Math.pow(Math.abs(u),3.2)+Math.pow(Math.abs(v),3.2),1/3.2)-.03*Math.sin(3*a+1)-.02*Math.sin(5*a),e=1.2+(svNoise(x*.2,y*.3)-.5)*.14;
    const k=d<1?svRamp(W3,(1-d)*6,x,y):d<1.06?'#6b4430':d<e?svRamp(M,(d-1.06)*16,x,y):null;if(k)R(x,y,1,1,k);}
  for(const [x,y,s] of [[10,24,5],[w+14,h+25,1],[26,h+25,3]])svPut(svS('r'+s,()=>svRockCv(20,12,s)),x,y);
  }finally{X=old;}return c;}
function svPool(t){const P=POOL,B=BOARD,w=P.x1-P.x0,h=P.y1-P.y0;X.drawImage(svS('pool',svPoolCv),P.x0-14,P.y0-13);
  poolAlgae(poolGreen(),(P.x0+P.x1)>>1,(P.y0+P.y1)>>1,(u,v)=>(.96-Math.pow(Math.pow(Math.abs(u)/(w/2),3.2)+Math.pow(Math.abs(v)/(h/2),3.2),1/3.2))*3);
  for(let i=0;i<7;i++){const k=Math.sin(t*.9+i*1.9);if(k<.1)continue;const n=k>.7?8:4,x=P.x0+7+svHash(i,3)*(w-22),y=P.y0+6+svHash(i,8)*(h-12);R(Math.round(x+Math.sin(t*.5+i)*2),Math.round(y),n,1,i%3?'#f7d3b5':'#fffdf7');}
  R(B.x0,B.y-2,B.x1-B.x0,4,'#4a3830');R(B.x0,B.y-3,B.x1-B.x0,3,'#c69f72');R(B.x0,B.y-3,B.x1-B.x0,1,'#f6ead2');for(let x=B.x0+4;x<B.x1;x+=5)R(x,B.y-3,1,3,'#8a5a36');R(B.x1-4,B.y+1,2,5,'#6b4430');}   /* a plank to jump from */

/* ---------- what stands in the garden ---------- */
const svLodgeOn=()=>gsty().house==='lodge'&&!houseKind();   /* it is wider than the cottage: 08-garden.js, houseSpan */
function svLodge(){const cv=svS('te',svTent),x=HX+4;svShade('te',cv,x,HB-2);svPut(cv,x,HB+1);}
function svWood(x,y){const cv=svS('wd',svWoodCv);svShade('wd',cv,x+2,y);svPut(cv,x+2,y);}
/* farm trees: umbrella acacias, one old baobab where the garden has its apple tree, shrubs and aloes for the bushes (10-veg.js) */
function svFarmTree(x,y,r,b,i){const base=y+Math.round(r*.8);
  if(b){const n=i%3===1?1:0,cv=svS(n?'al':'su',()=>n?svAloeCv(1):svShrubCv());svShade(n?'al':'su',cv,x,base);svPut(cv,x,base);return;}
  const big=r>21,k='ac'+(big?1:r>16?2:3),cv=svS(k,()=>big?svAcacia(86,70,8):r>16?svAcacia(74,60,21):svAcacia(60,48,9));svShade(k,cv,x,base);svPut(cv,x,base);}
/* the plain beside the farm stays open: about every other tree of the garden's, a step further out, because the crowns are wide */
const svOpen=(x,y)=>Math.abs(x-120)>150&&(Math.floor(y/93)+Math.round(Math.abs(x-120)/72))%2===0;
const SV_SOIL={deep:'#4a3830',shade:'#6b4430',earth:'#6b4430',glint:'#a06c48',soil:'#8a5a36'};   /* the bed: dark earth, or it would vanish on the gold ground */
function svBaobabAt(x,y){const cv=svS('bao',()=>{const b=svBaobab(108,98,12),c=document.createElement('canvas');c.width=108;c.height=97;c.getContext('2d').drawImage(b,0,0);return c;});   /* without the line under its foot */
  svShade('bao',cv,x,y);svPut(cv,x,y);}
function svSlideTree(){const cv=svS('ac0',()=>svAcacia(104,88,3));svShade('ac0',cv,SV_TREE[0],SV_TREE[1]);svPut(cv,SV_TREE[0],SV_TREE[1]);}
const SV_TREE=[208,167];   /* the acacia the slide leans on */
/* the thorn hedge and its two lamps (gsThemeFence); fy = the garden's hedge line */
function svHedgeRow(fy,x0,x1,w){const h=svHedgeCv();for(let x=x0+2;x>-40;x-=40)X.drawImage(h,x-40,fy-8);for(let x=x1+1;x<w;x+=40)X.drawImage(h,x,fy-8);for(const x of [x0+1,x1+1]){const l=svS('la',svLampCv);svShade('la',l,x,fy+6);svPut(l,x,fy+6);}}
/* the seesaw's stand: a rock (drawSeesaw) */
function svWsRock(x,y){svPut(svS('wr',()=>svPix(24,14,SVC.brn,A=>A.ell(12,12,10,9,SVC.rock,{clip:(a,b)=>b<13}))),x,y+2);}
/* the camp fire in the fountain's place, with two canvas chairs: it is the garden's camp fire (10-toys.js), so you sit and toast here too */
const SV_SEAT=27;   /* how far the chairs stand from the fire */
const svRing=()=>svPix(34,16,SVC.brn,A=>{for(let i=0;i<11;i++){const a=i/11*Math.PI*2;A.ell(17+Math.cos(a)*13,8+Math.sin(a)*5,2.9,2.4,SVC.rock,{ol:SVC.rock[0]});}A.ell(17,8,10,3.4,['#4a3830']);A.limb(11,10,1.4,23,6,1.4,SVC.wood,{ol:SVC.brn});A.limb(11,6,1.4,23,10,1.4,SVC.wood,{ol:SVC.brn});});
function svFire(x,y,t){svPut(svS('fi',svRing),x,y+5);
  [['#d9483b',8,17],['#f2a03a',5.5,12],['#ffd23f',3.6,7],['#fffdf7',1.6,3]].forEach(([c,w,h],i)=>{const hh=h+Math.sin(t*7+i)*1.4;for(let j=0;j<hh;j++){const k=j/hh,ww=w*Math.pow(1-k,.7)*(j<3?.8:1),dx=Math.sin(t*6+j*.42+i*.5)*k*2.2;R(Math.round(x+dx-ww),Math.round(y-3-j),Math.max(1,Math.round(ww*2)),1,c);}});
  for(let i=0;i<4;i++){const k=(t*.22+i/4)%1,sx=x+Math.sin(t+i*2)*3+k*10,n=k<.2?2:k<.6?4:k<.85?3:2;R(Math.round(sx),Math.round(y-22-k*40),n,n-1,mix('#f6ead2','#c9a6e8',.25));}}
function svChair(x,y){const cv=svS('ch',svChairCv);svShade('ch',cv,x,y+4);svPut(cv,x,y+4);}
/* Mochi's place: the elephant (drawAlpaca). The saddle sits a pixel higher than Mochi's (drawRider) */
function svElephant(x,y,dir,frame,tuck){const k='el'+(tuck?'z':frame||0),cv=svFace(k,()=>svBuddy(frame||0,!!tuck),dir);if(X===g)svShade(k+(dir<0?'l':''),cv,x,y);svPut(cv,x,y);}
/* a few tufts, no more than the garden has, and one flamingo in the shallows (13-loop.js, in depth order) */
const SV_TUFTS=[[226,304,1],[16,318,0],[92,396,1],[214,478,0],[222,520,1],[168,622,1],[232,652,0]];
function svItems(t,list){SV_TUFTS.forEach(([x,y,k],i)=>list.push({y,d:()=>svPut(svS('gr'+k+i%3,()=>svGrassCv(i%3+2,k)),x,y)}));
  const x=POND.x+40,y=POND.y+5,m=t%9<5.4?1:0;list.push({y,d:()=>{R(x-5,y+1,10,1,'#9fc4ef');svPut(svFace('fl'+m,()=>svFlamingo(m),-1),x,y);}});}
/* the sky's life: one balloon, a small flock (gsLife, behind everything) */
function svAir(t){const bx=((92+t*.35+300)%600)-300,c=svS('bird',()=>[mix('#6a3aa0','#4a3830',.55)])[0];X.drawImage(svS('bl',()=>svBalloonCv(0)),Math.round(120+bx),Math.round(74+Math.sin(t*.35)*2));
  const fx=-180+((40+t*5+600)%900),fy=122+Math.sin(t*.2)*4;for(let i=0;i<5;i++){const k=(i+1)>>1,x=Math.round(fx-k*6-(i&1)*2),y=Math.round(fy+(i&1?-1:1)*k*2.4),u=Math.floor(t*4+i*.7)%2;R(x-2,y-1+u,2,1,c);R(x,y,1,1,c);R(x+1,y-1+u,2,1,c);}}
