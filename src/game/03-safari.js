/* ================= the Safari: a savanna after Tanzania and Kenya (hroom 7, Sisi, 24 Dec 2026: "add a new world,
   inspired by Tanzania") =================
   The garden's own layout with other things in the same spots (Sisi, 24 Dec 2026: "wie eine alternative Version deines
   ursprünglichen Gartens", "gleiches Layout, andere Objekte"): x here = garden x + 240, y the same. Lodge = cottage, wood pile =
   compost, letter post = mailbox, acacia with hammock = slide, camp fire = fountain, zebras = alpaca, log with mongooses = seesaw,
   mud pool with the elephants = pool, a row of grass and thorn bushes with a gate = hedge, cloths = washing line, cooking pot =
   grill, basket = bucket, watering hole with a deck = pond with jetty, crate = crate, a grazing patch = bed, jeep = tractor,
   acacias and the baobab = farm trees. The look is her "Serengeti Golden Hour" (same night): broad Kilimanjaro, dithered sky,
   gold grass with olive and red earth, herds half hidden in tall grass, long violet shadows. One set of colours (SVC), three
   tones and an outline for every sprite, no finer detail.
   What you do: walk, sit by the fire, drive the old jeep, take photos of the animals. The animals live by the clock, so
   friends see them in the same spots; nothing is stored. Reached from the map.
   Colours: Garden 72, and steps mixed from them (haze, olive, gold). Everything is drawn once and kept. */
const SV_W=720,SV_H=800,SV_M=160,SV_HZ=146,SV_TOP=172,SV_CX=360;   /* SV_HZ: where the grass starts, SV_TOP: how far up you can walk */
const SV_FIRE={x:360,y:262},SV_POND={x:360,y:561,rx:80,ry:27},SV_POOL={x:424,y:376,rx:37,ry:18};
const SV_TENTS=[{x:306,y:180},{x:150,y:246}],SV_HAM={x:405,y:192},SV_DECK={x0:346,x1:374,y0:524,y1:558},SV_LINE={x0:258,x1:346,y:450},SV_GATE=15,SV_HEDGE=414;
const SV_LOG={x:296,y:388},SV_WOOD={x:250,y:178},SV_POST={x:358,y:182},SV_POT={x:328,y:530},SV_BASKET={x:388,y:534},SV_CRATE={x:294,y:688};
const SV_CHAIRS=[[-32,3],[-13,-13],[13,-13],[32,3]].map(([a,b])=>({x:SV_FIRE.x+a,y:SV_FIRE.y+b}));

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

/* ---------- animals (side view, facing right; ph: 0 standing, 1-4 walking; m: 1 head down) ---------- */
const svStep=(ph,i)=>ph?[0,3,0,-3][(ph-1+i)%4]:0;
function svElephant(ph,m,s){const W=Math.ceil(78*s)+2,H=Math.ceil(54*s)+2,P=SVC.ele,q=v=>v*s+1;return svPix(W,H,m===undefined?null:mix(SVC.ele[0],SVC.ink,.45),A=>{
  const L=(x,i,far)=>{const d=svStep(ph,i)*.9,PP=far?[P[0],P[0],P[1],P[1]]:P;A.limb(q(x),q(30),4.8*s,q(x+d),q(47.6),4.1*s,PP,far?{}:{ol:P[0]});if(!far)for(let k=-1;k<2;k++)A.set(Math.round(q(x+d+k*2.4)),Math.round(q(51)),P[4]);};
  L(25,1,1);L(47,3,1);
  A.curve([[q(10),q(18),1.5*s],[q(6),q(27),1.1*s],[q(6),q(35),.8]],P);A.set(q(6),q(37),SVC.ink);A.set(q(6),q(38),SVC.ink);
  A.ell(q(22),q(24),14*s,13*s,P);A.ell(q(37),q(23),17*s,14*s,P);A.ell(q(28),q(23),19*s,13.4*s,P);
  L(18,0,0);L(41,2,0);
  A.ell(q(30),q(27),13*s,8*s,P,{b:-.1,clip:(x,y)=>y<q(33)});
  const T=m?[[59,21,5],[65,31,3.8],[67,41,2.9],[69,50,2.2]]:[[59,21,5],[65,30,3.8],[65,39,2.9],[68,45,2.2]];
  A.curve(T.map(([a,b,c])=>[q(a),q(b),c*s]),P,{tex:(x,y,c,z)=>z<.55&&(y%4===0)&&s>.6?P[1]:c});
  A.ell(q(55),q(17),9.6*s,10*s,P);A.ell(q(53),q(10),6*s,4.6*s,P);
  A.limb(q(60),q(27),1.4*s,q(68),q(31),.8*s,['#d9c4a3','#f6ead2','#fffdf7'],{ol:P[0]});
  A.ell(q(45),q(20),8.4*s,11.4*s,[P[1],P[1],P[2],P[3],P[3]],{rot:.18,ol:P[0]});A.ell(q(46.5),q(21),4.6*s,7.6*s,[mix(P[2],'#b97a8c',.35)],{rot:.18});
  A.rect(Math.round(q(59)),Math.round(q(15)),s>.6?2:1,s>.6?2:1,SVC.ink);if(s>.6)A.set(Math.round(q(59)),Math.round(q(15)),'#fde4d0');
});}
/* reticulated coat: patches with light seams between them (the nearest two of a jittered grid) */
function svPatch(x,y,g){let a=99,b=99;const i=Math.floor(x/g),j=Math.floor(y/g);for(let v=-1;v<2;v++)for(let u=-1;u<2;u++){const p=(i+u+.2+.6*svHash(i+u,j+v))*g,q=(j+v+.2+.6*svHash(j+v+9,i+u))*g,d=Math.hypot(x-p,y-q);if(d<a){b=a;a=d;}else if(d<b)b=d;}return b-a;}
function svGiraffe(ph,m,s){const W=Math.ceil(66*s)+2,H=Math.ceil(98*s)+2,q=v=>v*s+1,P=SVC.hide,C=['#6b4430','#8a5a36','#a06c48','#cf7652',mix('#cf7652','#f2a03a',.4)];
  const coat=(x,y,c,z)=>svPatch(x,y,7.4*Math.max(.8,s))>1.7?C[z<.12?1:2]:c;
  return svPix(W,H,SVC.brn,A=>{
  const L=(x,y,i,far)=>{const d=svStep(ph,i)*1.2;const PP=far?['#8a5a36','#a06c48','#cf9670']:P;A.curve([[q(x),q(y),3*s],[q(x+d*.4),q(70),1.7*s],[q(x+d),q(93),1.1*s]],PP,{tex:far?null:(a,b,c,z)=>b<q(72)?coat(a,b,c,z):c,ol:far?null:P[0]});A.rect(Math.round(q(x+d)-1.2*s),Math.round(q(94)),Math.round(3*s),Math.max(1,Math.round(2*s)),'#4a3830');};
  L(20,54,1,1);L(39,52,3,1);
  A.curve([[q(9),q(47),1.2],[q(6),q(58),.8],[q(6),q(65),.7]],P);A.rect(Math.round(q(5)),Math.round(q(66)),2,3,SVC.brn);
  A.ell(q(23),q(49),14*s,9.4*s,P,{rot:-.28,tex:coat});A.ell(q(33),q(46),8.6*s,9.6*s,P,{tex:coat});
  L(13,53,0,0);L(32,51,2,0);
  const N=[[34,43,7],[40,30,4.6],[46,15,3.2]];
  A.curve(N.map(([a,b,c])=>[q(a-2.6),q(b-1),c*s*.8]),['#8a5a36']);A.curve(N.map(([a,b,c])=>[q(a),q(b),c*s]),P,{tex:coat});
  A.limb(q(43),q(10),1.6*s,q(39),q(9),.8,P,{ol:P[0]});
  A.limb(q(45.5),q(9),.8,q(45),q(4),.8,['#a06c48']);A.limb(q(48.5),q(9),.8,q(48.5),q(4),.8,['#a06c48']);A.rect(Math.round(q(44.5)),Math.round(q(3)),2,2,SVC.brn);A.rect(Math.round(q(48)),Math.round(q(3)),2,2,SVC.brn);
  A.curve([[q(47),q(12),3.8*s],[q(53),q(16),2.6*s],[q(57),q(18),2.2*s]],P,{ol:P[0]});A.rect(Math.round(q(50)),Math.round(q(11)),2,2,SVC.ink);A.set(Math.round(q(58)),Math.round(q(17)),SVC.brn);A.rect(Math.round(q(55)),Math.round(q(20)),3,1,'#a06c48');
});}
function svZebra(ph,m){const P=[mix('#d9c4a3','#c9a6e8',.3),mix('#d9c4a3','#f6ead2',.5),'#f6ead2','#f6ead2','#f6ead2'],K='#4a3830';return svPix(48,40,SVC.ink,A=>{
  const body=(x,y,c)=>{const v=x+Math.sin((y-16)*.17)*2.4+(x<14?(y-14)*.55:0);return (((v%6)+6)%6)<2.4&&y<22?K:c;};
  const leg=(x,y,c)=>y>23&&y%4===0?K:c;
  const L=(x,i,far)=>{const d=svStep(ph,i)*.8;A.curve([[x,20,2.6],[x+d*.4,28,1.6],[x+d,35,1.3]],far?['#9f9ca2','#cfd6da']:P,{tex:leg,ol:far?null:'#9f9ca2'});A.rect(Math.round(x+d-1),36,3,2,SVC.ink);};
  if(m===2){A.limb(9,36,1.8,24,37,1.6,P,{tex:(x,y,c)=>x%5===0?K:c});A.limb(24,36,1.8,37,37,1.5,P,{tex:(x,y,c)=>x%5===0?K:c});A.rect(36,36,3,2,SVC.ink);A.ell(18,29,13,7.2,P,{tex:(x,y,c)=>body(x,y-13,c)});
    A.curve([[28,28,5],[33,21,3.8],[35,18,3.2]].map(([a,b,c])=>[a-2,b-1.4,c*.86]),[K]);A.curve([[28,28,5],[33,21,3.8],[35,18,3.2]],P,{tex:(x,y,c)=>(((x+y*1.2)%6)+6)%6<2.4?K:c});A.curve([[35,19,3.4],[40,22,2.5],[42,24,2]],P,{ol:'#9f9ca2',tex:(x,y,c)=>x>40?K:c});A.rect(36,18,2,2,SVC.ink);A.limb(33,16,1.2,32,13,.7,P);return;}
  L(14,1,1);L(31,3,1);
  A.curve([[6,14,1],[4,21,.8]],P);A.rect(3,22,2,4,K);
  A.ell(19,16,13,7.4,P,{tex:body});A.ell(11,16,6,7,P,{tex:body});L(10,0,0);L(27,2,0);
  const N=m?[[29,15,5.4],[35,22,3.8],[37,27,3]]:[[29,14,5.8],[34,8,4],[36,5,3.2]],M=m?[[38,27,3.2],[38,32,2.4],[38,35,2]]:[[36,6,3.6],[41,9,2.6],[43,11,2.1]];
  A.curve(N.map(([a,b,c])=>[a-(m?-1.4:2),b-(m?2.4:1.4),c*.86]),[K]);
  A.curve(N,P,{tex:(x,y,c)=>(((x*(m?.2:1)+y*(m?1:1.2))%6)+6)%6<2.4?K:c});
  A.curve(M,P,{ol:'#9f9ca2',tex:(x,y,c)=>(m?y>33:x>41)?'#4a3830':((x+y)%6===0?K:c)});
  if(m){A.set(39,28,SVC.ink);A.limb(34,24,1,33,22,.6,P);}else{A.rect(37,5,2,2,SVC.ink);A.limb(34,3,1.2,33,0,.7,P);}
});}
function svGazelle(ph,m){const P=['#a06c48','#cf9670','#dfa868','#dfa868',mix('#dfa868','#f6ead2',.5)],Wt=['#d9c4a3','#f6ead2','#fffdf7'];return svPix(36,38,SVC.brn,A=>{
  const L=(x,i,far)=>{const d=svStep(ph,i)*.7;A.curve([[x,24,1.9],[x+d*.4,30,1],[x+d,35,.8]],far?['#a06c48']:P);A.set(Math.round(x+d),36,SVC.ink);A.set(Math.round(x+d)+1,36,SVC.ink);};
  if(m===2){A.limb(8,35,1.5,20,36,1.2,P);A.limb(19,35,1.5,28,36,1.2,P);A.ell(15,31,9.4,4.8,P);A.rect(6,34,15,2,Wt[1]);A.rect(8,32,13,1,'#4a3830');A.rect(5,29,1,3,'#fffdf7');
    A.curve([[22,29,3],[25,22,1.9]],P);A.curve([[26,20,2.4],[30,22,1.4]],P);A.set(31,22,SVC.ink);A.rect(27,19,1,2,SVC.ink);A.limb(23,20,.9,21,19,.6,P);[[26,18],[26,17],[25,16],[24,15],[24,14],[24,13]].forEach(([x,y])=>A.set(x,y,'#8a5a36'));return;}
  L(11,1,1);L(22,3,1);A.ell(15,20,9,4.8,P);
  for(let x=7;x<24;x++)for(let y=20;y<27;y++)if(P.includes(A.get(x,y))){const e=y-(20+(x>20?-1:0));if(e>=0&&e<2&&x>8&&x<22)A.set(x,y,'#4a3830');else if(e>=2)A.set(x,y,Wt[y>23?1:2]);}
  A.rect(6,17,1,3,'#fffdf7');A.rect(5,17,1,4,SVC.brn);L(9,0,0);L(20,2,0);
  if(m){A.curve([[22,19,2.8],[26,25,1.7]],P);A.curve([[27,27,2.2],[28,32,1.4]],P);A.rect(28,27,1,2,SVC.ink);[[26,24],[26,23],[25,22],[24,21],[23,21]].forEach(([x,y])=>A.set(x,y,'#8a5a36'));}
  else{A.curve([[22,18,3],[25,11,1.9]],P);A.curve([[26,9,2.4],[30,11,1.4]],P);A.set(31,11,SVC.ink);A.rect(27,8,1,2,SVC.ink);A.set(28,10,'#fffdf7');A.limb(23,9,.9,21,8,.6,P);[[26,7],[26,6],[25,5],[24,4],[24,3],[24,2],[25,1]].forEach(([x,y])=>A.set(x,y,'#8a5a36'));}
});}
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
const svPostCv=()=>svPix(17,31,SVC.brn,A=>{const R=A.rect,W=SVC.wood;R(7,14,3,16,W[2]);R(7,14,1,16,W[3]);R(2,6,13,9,W[3]);R(2,6,13,2,W[4]);R(2,13,13,2,W[2]);R(1,4,15,2,'#cf7652');R(3,3,11,1,'#eab892');R(5,9,7,2,SVC.brn);R(15,7,1,5,W[1]);R(14,5,2,3,'#d9483b');});
/* a fallen trunk, the look-out of the mongooses */
const svLogCv=()=>svPix(66,20,SVC.brn,A=>{const P=SVC.bao,cl=(x,y)=>y<19;A.limb(8,14,4.6,56,11,5.6,[P[1],P[2],P[3],P[4]],{clip:cl,tex:(x,y,c)=>(x*3+y*5)%17<2?P[1]:c});A.limb(20,11,2.4,14,4,1.4,[P[1],P[2],P[3]],{ol:P[0]});A.limb(42,10,2,48,3,1.1,[P[1],P[2],P[3]],{ol:P[0]});A.ell(58,11,4.4,6,[P[4]],{ol:P[0]});A.ell(58,11,2.6,3.8,[P[3]]);A.ell(58,11,1,1.6,[P[1]]);A.rect(27,15,9,1,'#6f9f4a');});
function svMongoose(ph,m){const P=['#5a3420','#6b4430','#8a5a36','#a06c48','#cf9670'];return svPix(22,22,SVC.brn,A=>{
  if(m||ph){const d=svStep(ph,0)*.4;A.curve([[5,14,1.3],[2,15,.8],[0,17,.5]],P);A.ell(10,14,5.6,3.4,P);A.limb(6,16,1,6-d,19.6,.7,P);A.limb(13,16,1,13+d,19.6,.7,P);A.ell(16,12.6,2.8,2.4,P);A.rect(18,13,2,1,P[0]);A.set(16,12,SVC.ink);A.set(14,10,P[2]);return;}
  A.curve([[8,18,1.2],[4,19,.8],[1,18,.5]],P);A.ell(10,14,3.4,5.2,P);A.limb(8,18,1.2,8,20,.9,P);A.limb(12,18,1.2,12,20,.9,P);A.rect(10,11,3,6,'#cf9670');A.limb(12,12,.8,13,15,.6,P);A.ell(11,6,3,2.8,P);A.rect(13,6,2,2,P[3]);A.set(15,6,SVC.ink);A.set(12,5,SVC.ink);A.set(9,3,P[2]);});}
/* cloths drying between two posts: red check, ochre stripes, blue */
const svLineCv=()=>svPix(94,34,SVC.brn,A=>{const R=A.rect,W=SVC.wood;for(const x of [2,89]){R(x,3,3,30,W[2]);R(x,3,1,30,W[3]);}
  const sag=x=>6+Math.round(3*Math.sin((x-4)/85*Math.PI));for(let x=5;x<89;x++)A.set(x,sag(x),SVC.cream[0]);
  const cloth=(x0,w,h,f)=>{for(let x=0;x<w;x++)for(let y=0;y<h+(x%7<4?1:0);y++)A.set(x0+x,sag(x0+x)+1+y,f(x,y));};
  cloth(10,22,16,(x,y)=>{const a=x%6<2,b=y%6<2;return a&&b?'#5a3420':a||b?'#a83a3a':'#d9483b';});cloth(37,18,13,(x,y)=>y%5===1?'#cf7652':y%5===2?'#fffdf7':'#f2d16b');cloth(61,21,16,(x,y)=>y>12?'#f6ead2':(x+y)%6===0?'#c9d9f0':'#7a90c2');});
const svPotCv=()=>svPix(30,34,SVC.brn,A=>{const W=SVC.wood;A.limb(15,3,1,4,31,1,[W[1],W[2],W[3]]);A.limb(15,3,1,26,31,1,[W[1],W[2],W[3]]);A.rect(15,4,1,11,'#9f9ca2');A.ell(15,20,7,5.4,['#2a2430','#4a3830','#4a3830','#6b5a5a'],{clip:(x,y)=>y>16});A.rect(8,16,15,2,'#6b5a5a');A.rect(9,16,13,1,'#cf7652');A.rect(8,30,15,2,W[1]);A.rect(10,28,3,2,'#f2a03a');A.rect(14,27,3,3,'#ffd23f');A.rect(18,28,3,2,'#f2a03a');});
const svBasketCv=()=>svPix(18,17,SVC.brn,A=>{for(let y=6;y<16;y++){const n=7-Math.round((y-6)*.22);for(let x=9-n;x<9+n;x++)A.set(x,y,(x+(y>>1)*2)%4<2?'#cf9670':'#a06c48');}A.rect(2,6,14,1,'#eab892');A.ell(6,4,2.4,2.2,['#d9483b','#d9483b','#c96f6f']);A.ell(11,4,2.4,2.2,['#f2a03a','#f2a03a','#ffd23f']);});
const svCrateCv=()=>svPix(32,21,SVC.brn,A=>{const R=A.rect,W=SVC.wood;R(1,7,30,13,W[2]);for(const y of [7,12,17]){R(1,y,30,3,W[3]);R(1,y,30,1,W[4]);}for(const x of [1,28]){R(x,6,3,14,W[2]);R(x,6,1,14,W[3]);}for(let i=0;i<5;i++){const x=6+i*5;A.ell(x,4+(i&1),2.7,2.6,i%2?['#f2a03a','#f2a03a','#ffd23f']:['#c96f6f','#d9483b','#d9483b','#eba3bb']);}R(1,7,30,1,W[4]);});
const svSignCv=()=>svPix(28,26,SVC.brn,A=>{const R=A.rect,W=SVC.wood;R(6,12,2,13,W[2]);R(20,12,2,13,W[2]);R(1,2,26,12,W[4]);R(1,2,26,1,'#f6ead2');R(1,12,26,2,W[3]);R(11,8,6,3,W[1]);R(12,7,4,4,W[1]);for(const [x,y] of [[9,5],[12,4],[15,4],[18,5]])R(x,y,2,2,W[1]);});
/* the hammock: a post, ropes, striped cloth; the other end is tied to the acacia */
/* the deck over the watering hole, the garden's jetty in pale driftwood */
const svDeckCv=()=>svPix(33,40,SVC.brn,A=>{const R=A.rect,W=SVC.wood;R(3,34,3,5,W[1]);R(27,34,3,5,W[1]);for(let y=1;y<35;y++)R(2,y,29,1,(y-1)%5===4?W[1]:(y-1)%5===0?'#f6ead2':W[4]);for(let i=0;i<7;i++){R(4,2+i*5,1,1,W[1]);R(28,2+i*5,1,1,W[1]);R(9+(i*7)%15,3+i*5,4,1,W[3]);}});
function svHamCv(){return svPix(56,36,SVC.brn,A=>{const C=SVC.cream,W=SVC.wood;A.rect(3,3,3,31,W[2]);A.rect(3,3,1,31,W[3]);
  const y=x=>8+Math.round(13*Math.sin(clamp((x-4)/48,0,1)*Math.PI));for(let x=5;x<52;x++){const b=y(x);if(x<13||x>43){A.set(x,b,C[0]);continue;}const n=Math.round(4+6*Math.sin((x-13)/30*Math.PI));for(let i=0;i<n;i++)A.set(x,b+i-1,i===0?C[3]:((x-13)>>2)%2?'#cf7652':i>n-2?C[1]:C[2]);}});}
/* the old open jeep, olive with a cream canvas roof; two layers, so you sit in it */
function svJeepCv(front){return svPix(78,48,front?null:null,A=>{const O=SVC.olive,C=SVC.cream,K=SVC.ink,R=A.rect;
  if(!front){R(9,12,1,13,K);R(28,12,1,13,K);R(12,17,9,9,'#5a3420');R(13,17,7,8,'#8a5a36');R(13,17,7,1,'#cf9670');R(31,17,9,9,'#5a3420');R(32,17,7,8,'#8a5a36');R(32,17,7,1,'#cf9670');R(44,21,2,5,K);return;}
  /* roof with a rack: a rolled red blanket and a case */
  R(12,2,17,5,K);R(13,3,15,3,'#d9483b');R(13,3,15,1,'#c96f6f');for(const x of [16,20,24])R(x,3,1,3,'#5a3420');R(31,1,12,6,K);R(32,2,10,4,'#a06c48');R(32,2,10,1,'#cf9670');R(36,2,1,4,'#5a3420');R(39,2,1,4,'#5a3420');
  R(5,7,48,6,K);R(6,8,46,4,C[3]);R(6,8,30,1,C[4]);R(6,11,46,1,C[1]);for(let x=9;x<50;x+=6)R(x,12,3,1,C[1]);
  R(7,13,3,12,K);R(8,13,1,12,O[2]);R(28,13,3,12,K);R(29,13,1,12,O[2]);for(let i=0;i<12;i++){R(49+(i>>2),13+i,3,1,K);R(50+(i>>2),13+i,1,1,O[3]);}
  /* body */
  R(4,24,50,14,K);R(52,23,20,15,K);R(53,22,16,1,K);
  R(5,25,48,12,O[2]);R(5,25,48,2,O[3]);R(5,25,20,1,O[4]);R(5,34,48,3,O[1]);
  R(53,23,16,2,O[4]);R(53,25,18,12,O[2]);R(53,25,18,2,O[3]);R(53,34,18,3,O[1]);R(56,29,9,1,O[1]);R(56,31,9,1,O[1]);
  R(27,26,1,10,O[0]);R(47,26,1,10,O[0]);R(43,29,3,1,C[1]);R(23,29,3,1,C[1]);
  R(69,26,3,5,K);R(70,27,2,3,'#ffd23f');R(70,27,1,1,'#fffdf7');R(71,34,4,3,K);R(71,35,3,1,'#b5aa93');
  R(1,22,5,12,K);R(2,23,3,10,'#4a3830');R(3,26,1,4,C[1]);   /* the spare wheel */
  R(12,37,48,2,K);
  for(const x of [17,60]){A.ell(x,38,8.5,8.5,[K]);A.ell(x,38,6.6,6.6,['#4a3830','#4a3830','#6b4430']);A.ell(x,38,3.6,3.6,[C[0],C[1],C[3]]);A.rect(x-1,37,2,2,K);}
  for(const x of [17,60])for(let a=-9;a<=9;a++){const y=Math.round(38-Math.sqrt(Math.max(0,92-a*a)));if(y<33)R(x+a,y-1,1,1,O[0]);}
});}
function svChairCv(){return svPix(20,22,SVC.brn,A=>{const C=SVC.cream,W=SVC.wood,R=A.rect;
  for(let i=0;i<7;i++){R(4+Math.round(i*1.6),14+i,2,1,W[2]);R(14-Math.round(i*1.6),14+i,2,1,W[3]);}
  R(3,1,1,13,W[3]);R(16,1,1,13,W[2]);R(4,2,12,6,C[3]);R(4,7,12,1,C[1]);R(2,9,4,1,W[4]);R(14,9,4,1,W[4]);R(4,11,12,3,C[2]);R(4,13,12,1,C[1]);
});}
function svRockCv(w,h,seed){const r=rng(seed);return svPix(w,h,SVC.brn,A=>{const cl=(x,y)=>y<h-1;A.ell(w*.62,h*.68,w*.33,h*.36,SVC.rock,{clip:cl});A.ell(w*.36,h*.6,w*.31,h*.52,SVC.rock,{clip:cl,ol:SVC.rock[0]});A.ell(w*.72,h*.86,w*.2,h*.24,SVC.rock,{clip:cl,ol:SVC.rock[0]});});}
function svAloeCv(fl){return svPix(26,34,mix('#1f5a2e','#2a2430',.4),A=>{const P=['#1f5a2e','#5f9a50','#6f9474',mix('#6f9474','#f6ead2',.4),'#f2d16b'];
  if(fl){A.limb(13,24,.8,14,8,.8,['#8a5a36']);A.limb(14,10,2.3,14,2,1,['#d9483b','#d9483b','#f2a03a','#ffd23f']);}
  [[-11,17],[11,17],[-9,11],[9,12],[-5,7],[5,8],[0,8]].forEach(([dx,y],i)=>A.curve([[13+dx*.15,31,2.6],[13+dx*.75,(31+y)/2+4,2],[13+dx,y+10,.7]],P,{ol:P[0]}));});}
function svMoundCv(){return svPix(30,40,SVC.brn,A=>{const P=['#8a5a36','#a06c48','#cf9670','#eab892','#f7d3b5'],cl=(x,y)=>y<38;A.ell(15,34,13,9,P,{clip:cl});A.limb(14,30,8,16,8,3,P,{clip:cl});A.limb(8,32,5,6,20,2.4,P,{clip:cl});A.limb(22,32,4.4,24,24,2,P,{clip:cl});A.rect(15,22,2,4,P[0]);A.rect(9,29,2,3,P[0]);});}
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
const svAni={elephant:(p,m)=>svElephant(p,m,1),calf:(p,m)=>svElephant(p,m,.56),giraffe:(p,m)=>svGiraffe(p,m,1),young:(p,m)=>svGiraffe(p,m,.7),zebra:svZebra,gazelle:svGazelle,flamingo:(p,m)=>svFlamingo(m),mongoose:svMongoose};
function svAniCv(k,ph,m,dir){return svS(k+ph+m+(dir<0?'l':'r'),()=>dir<0?svFlip(svAniCv(k,ph,m,1)):svAni[k](ph,m));}
/* the long evening shadow: the sprite itself, sheared away from the sun and laid flat (one colour, drawn half through; Sisi, 24 Dec 2026: "lange Schatten in warmem Violett") */
const SV_SX=.62,SV_SY=.26;
function svShadeCv(cv){const w=cv.width,h=cv.height,s=document.createElement('canvas');s.width=w;s.height=h;let c=s.getContext('2d');c.drawImage(cv,0,0);c.globalCompositeOperation='source-in';c.fillStyle=SVC.shadow;c.fillRect(0,0,w,h);
  const o=document.createElement('canvas');o.width=w+Math.ceil(h*SV_SX)+1;o.height=Math.ceil(h*SV_SY)+2;c=o.getContext('2d');for(let y=0;y<h;y++){const u=h-1-y;c.drawImage(s,0,y,w,1,Math.round(u*SV_SX),Math.round(u*SV_SY),w,1);}return o;}
function svShadow(key,cv,x,y){const s=svS('sh'+key,()=>svShadeCv(cv));X.drawImage(s,x-(cv.width>>1),y-1);}


/* ---------- where things stand ---------- */
const SV_TREES=[   /* k: a acacia, b baobab; w, h; the trunk's foot. The middle where the garden has its slide and its farm trees, then the open country beside it */
  {k:'a',x:436,y:188,w:104,h:88,s:3},{k:'b',x:256,y:674,w:118,h:116,s:12},{k:'a',x:452,y:648,w:92,h:74,s:8},{k:'a',x:246,y:796,w:92,h:74,s:8},{k:'a',x:470,y:792,w:92,h:74,s:8},
  ...[[60,268,1],[18,366,0],[118,474,2],[52,520,0],[158,606,1],[96,690,2],[24,770,0],[176,768,2],[596,262,2],[680,274,0],[634,372,1],[704,470,2],[640,520,0],[566,600,1],[706,626,2],[606,706,0],[680,780,1],
    [-60,250,2],[-104,350,1],[-50,446,2],[-120,540,0],[-46,622,1],[-90,730,2],[782,258,1],[830,360,0],[768,470,1],[838,556,2],[776,622,0],[826,740,1]].map(([x,y,k])=>Object.assign({k:'a',x,y},[{w:92,h:74,s:8},{w:112,h:88,s:9},{w:78,h:62,s:21}][k]))];
const SV_SHRUBS=[[466,716],[262,600],[456,574],[108,290],[56,390],[176,398],[82,474],[190,560],[548,276],[628,292],[604,392],[588,484],[524,612],[664,470],[738,330],[-20,310],[-74,574],[800,500],[812,300],[530,700],[190,690]].map(([x,y])=>({x,y}));
const SV_ROCKS=[{x:462,y:394,w:20,h:12,s:5},{x:276,y:574,w:24,h:14,s:5},{x:444,y:556,w:20,h:12,s:5},{x:112,y:380,w:30,h:18,s:1},{x:560,y:420,w:34,h:20,s:1}];
const SV_ALOE=[{x:254,y:240,f:1},{x:470,y:452,f:1},{x:214,y:480,f:0},{x:570,y:312,f:0},{x:392,y:726,f:0}];
const SV_MOUND={x:84,y:344},SV_SIGN={x:418,y:740},SV_LAMPS=[{x:341,y:416},{x:379,y:416},{x:336,y:690},{x:378,y:606}];
/* the hedge: thorn bushes and tall olive grass, open at the gate (the garden's y and gap) */
const SV_ROW=(()=>{const L=[];for(let i=0,x=-150;x<SV_W+150;x+=13,i++)if(Math.abs(x-360)>SV_GATE+12)L.push({x:x+(i%3)-1,y:SV_HEDGE+(i*7%3)-1,k:i%5===2?2:i%4===3?0:1,s:i%6});return L;})();
/* tall grass, where animals stand half hidden: [x, y, 1 olive] */
const SV_GRASS=[[262,322],[288,334],[250,344,1],[312,326,1],[276,354],[452,240,1],[470,256],[440,268],[466,232],[390,392,1],[402,400],[446,396,1],[474,372,1],[462,352],[264,392,1],[330,392],
  [404,470],[424,484,1],[446,470],[462,490],[438,506,1],[262,484],[250,500,1],[274,548,1],[446,590,1],[430,600],[282,596],[300,606,1],
  [262,712],[284,724,1],[306,712],[322,730],[274,746],[298,752,1],[318,762],[252,734,1],[400,700],[440,712,1],[456,700],[400,776,1],[424,786],[320,790,1],
  [160,356],[178,378],[130,366,1],[190,340],[150,398],[96,446],[36,470,1],[90,560],[126,590,1],[30,300],[602,330],[652,316,1],[690,350],[600,510],[620,560,1],[680,560],[716,480,1],[660,430],[560,540],[-30,390],[-90,460],[-20,520,1],[-80,300,1],[770,330],[804,420,1],[760,540],[820,600],[60,640],[130,740,1],[540,660,1],[640,650],[560,770],[720,700,1]].map(([x,y,k],i)=>({x,y,k:k||0,s:i%6}));
/* what stands once, where the garden has its own: [key, picture, place, half its width on the ground] */
const SV_THINGS=[['wd',svWoodCv,SV_WOOD,15],['po',svPostCv,SV_POST,3],['lg',svLogCv,SV_LOG,31],['ln',svLineCv,{x:(SV_LINE.x0+SV_LINE.x1)/2,y:SV_LINE.y},0],['pt',svPotCv,SV_POT,11],['bk',svBasketCv,SV_BASKET,7],['cr',svCrateCv,SV_CRATE,15],['sg',svSignCv,SV_SIGN,11]];
const svRowCv=o=>o.k===2?svS('su',svShrubCv):svS('gr'+o.k+o.s,()=>svGrassCv(o.s+2,o.k));
const svTreeCv=t=>svS('t'+t.s,()=>t.k==='b'?svBaobab(t.w,t.h,t.s):svAcacia(t.w,t.h,t.s));
const svRock=o=>svS('r'+o.s,()=>svRockCv(o.w,o.h,o.s));
/* the watering hole: a lopsided shape with bays, <1 is water */
const svPoolD=(x,y,P)=>{const u=(x-P.x)/P.rx,v=(y-P.y)/P.ry,a=Math.atan2(v,u);return Math.hypot(u,v)/(1+.1*Math.sin(2*a+.9)+.06*Math.sin(3*a+2.2)+.04*Math.sin(5*a+.4)+.02*Math.sin(9*a));};
const svPondD=(x,y)=>y<460?1+(svPoolD(x,y,SV_POOL)-1)*.5:svPoolD(x,y,SV_POND);   /* the small pool above the hedge, the watering hole below */
/* the trodden path winds from the lodge past the fire and the water down to the garden */
const SV_WAY=[[176,306],[204,312],[232,336],[262,360],[300,363],[340,353],[380,357],[414,360],[446,365],[484,355],[526,360],[596,358],[630,363],[664,353],[700,360],[740,365],[800,357],[960,357]];
function svPathX(y){const L=SV_WAY;if(y<=L[0][0])return L[0][1];const i=L.findIndex((q,j)=>j<L.length-1&&y<L[j+1][0]);if(i<0)return L[L.length-1][1];const k=(y-L[i][0])/(L[i+1][0]-L[i][0]),q=k*k*(3-2*k);return L[i][1]+(L[i+1][1]-L[i][1])*q;}
const svWayD=(x,y)=>y<182?9:Math.min(Math.abs(x-svPathX(y))/((y<400?6:8.5)+2*Math.sin(y*.05)),Math.hypot((x-SV_FIRE.x)/47,(y-SV_FIRE.y+1)/23));   /* <1 is path */
const svOnPath=(x,y,m=0)=>svWayD(x,y)<1+m/10;
/* the ruts the jeep left on its way from the path to where it stands */
const SV_RUTS=[[358,770],[372,730],[380,706],[396,694],[424,692]];
/* soft value noise, for the big calm patches of grass */
function svNoise(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,s=f*f*(3-2*f),t=g*g*(3-2*g),a=svHash(i,j),b=svHash(i+1,j),c=svHash(i,j+1),d=svHash(i+1,j+1);return a+(b-a)*s+(c-a)*t+(a-b-c+d)*s*t;}

/* ---------- the backdrop: sky, sun, Kilimanjaro and its foothills. Soft steps are dithered (svBay), never see-through ---------- */
const SV_FW=1500,svBay=(x,y)=>[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(y&3)*4+(x&3)]/16;
const svRamp=(C,v,x,y)=>{v=clamp(v,0,C.length-1.001);const i=Math.floor(v),f=(v-i-.5)*2.2+.5;return C[f>svBay(x,y)?i+1:i];};
function svSky(){return svPix(SV_FW,170,null,A=>{const m=mix,O=SV_FW/2;
  const S0=[m('#8fa0d6','#c9a6e8',.5),m('#c9a6e8','#8fa0d6',.2),m('#c9a6e8','#e9b9a9',.3),m('#c9a6e8','#f7d3b5',.52),m('#e9b9a9','#f7d3b5',.55),'#f7d3b5',m('#f7d3b5','#f2d16b',.28),m('#f6ead2','#f2d16b',.4)];
  for(let y=0;y<170;y++)for(let x=0;x<SV_FW;x++)A.set(x,y,svRamp(S0,y/17,x,y));
  A.ell(O-98,104,14,14,[m('#f7d3b5','#ffd23f',.4)]);A.ell(O-98,104,11,11,[m('#f6ead2','#ffd23f',.25)]);A.ell(O-98,104,9,9,['#fffdf7']);
  /* long thin clouds, lit from below */
  const cl=(x,y,w,sd)=>{for(let i=0;i<5;i++){const q=w*(.3+.4*svHash(i,sd)),dx=(svHash(i,sd+1)-.5)*w*1.3,dy=Math.round((svHash(i,sd+2)-.5)*7);A.ell(O+x+dx,y+dy,q,1.9,[m('#c9a6e8','#e9b9a9',.45)]);A.ell(O+x+dx-2,y+dy+1,q*.86,1.2,['#fde4d0']);A.ell(O+x+dx-3,y+dy+1,q*.5,.6,['#fffdf7']);}};
  [[-70,24,34,3],[92,70,40,7],[-190,66,44,12],[230,30,46,16],[-340,34,50,21],[380,62,44,25],[520,28,50,31],[-520,58,48,36],[660,60,40,41],[-660,30,40,44]].forEach(q=>cl(...q));
  /* the far range, pale */
  const range=(b,amp,fr,sd,C,rough)=>{for(let x=0;x<SV_FW;x++){const y0=Math.round(b-amp*svNoise(x*fr,sd)-amp*.35*svNoise(x*fr*3.1,sd+4)-(rough||0)*svNoise(x*.3,sd+8));for(let y=y0;y<170;y++)A.set(x,y,svRamp(C,(y-y0)/9,x,y));}};
  range(136,26,.011,3,[m('#8fa0d6','#f7d3b5',.5),m('#8fa0d6','#f7d3b5',.6),m('#c9a6e8','#f7d3b5',.7)]);
  /* Kilimanjaro: a huge flat dome, the wide icy rim broken into tongues, Mawenzi's old crags far down on its right shoulder */
  const T=74,cx=-16,top=x=>{const a=Math.abs(x),s=x<0?215:238;return a<31?T+1.6*svNoise(x*.13+9,2)+(x>8?1.5:0)-(x<-14?1:0):T+(1-Math.pow(1-Math.min(1,(a-31)/s),1.85))*74;};
  const prof=x=>{let y=top(x)+(svNoise(x*.11,7)-.5)*3.4+(svNoise(x*.32,3)-.5)*1.6;const q=x-118;if(q>-34&&q<40)y=Math.min(y,97+Math.abs(q)*(q<0?.95:.72)+[0,4,1,5,2,3][(Math.abs(q)>>1)%6]);return y;};
  const M=[m('#8fa0d6','#e9b9a9',.52),m('#8fa0d6','#c9a6e8',.42),m('#7a90c2','#8fa0d6',.45),m('#7a90c2','#6a3aa0',.15)];
  for(let x=-262;x<=285;x++){const y0=Math.round(prof(x));for(let y=y0;y<152;y++){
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

/* ---------- the ground: gold grass, olive hollows, red earth, all in blades and clusters, a worn path, mud round the water ---------- */
function svGround(){
  const M=SV_M,BW=SV_W+2*M,BH=SV_H-SV_HZ+M,c=document.createElement('canvas');c.width=BW;c.height=BH;c.oy=SV_HZ;const old=X,q=c.getContext('2d'),C=SVC,m=mix,P=SV_POND;
  const far=m('#f2d16b','#f7d3b5',.45),FR={},fr=(k,y)=>{const v=Math.max(0,Math.ceil((176-y)/7))*.13;if(!v)return k;return FR[k+v]||(FR[k+v]=m(k,far,Math.min(.6,v)));};
  const grn=(x,y)=>svNoise(x*.016+3,y*.03+1)+.28*svNoise(x*.06,y*.11+6)+Math.max(0,1.75-svPondD(x,y))*.55,red=(x,y)=>svNoise(x*.02+40,y*.036+9)+.25*svNoise(x*.09,y*.16);
  const W3=[m('#9fc4ef','#f7d3b5',.5),m('#8fa0d6','#9fc4ef',.6),m('#8fa0d6','#9fc4ef',.25),m('#8fa0d6','#7a90c2',.45)],mud=[m('#a06c48','#8a5a36',.3),'#a06c48',m('#a06c48','#cf9670',.5)];
  try{X=q;X.translate(M,-c.oy);const r=rng(77);
    for(let y=c.oy;y<c.oy+BH;y++){let run=null,x0=-M;for(let x=-M;x<=BW-M;x++){let k=null;if(x<BW-M){
      const e=(svNoise(x*.17,y*.26)-.5),d=svPondD(x,y)+e*.12,w=svWayD(x,y)+e*.5,G=grn(x,y),E=red(x,y);
      if(d<1)k=svRamp(W3,(1-d)*7,x,y);
      else if(d<1.05)k='#6b4430';else if(d<1.27)k=svRamp(mud,(d-1.05)*10,x,y);
      else if(w<1)k=w>.8?C.pd:w>.62?C.p:e>.12?C.pl:C.p;
      else k=G>.98?C.ggd:G>.8?svRamp([C.gm,C.gg,C.ggd],(G-.8)*9,x,y):E>.92?svRamp([C.g,C.red],(E-.86)*8,x,y):svNoise(x*.03+70,y*.06)>.66?C.gm:C.g;
      k=fr(k,y);}
      if(k!==run){if(run)R(x0,y,x-x0,1,run);run=k;x0=x;}}}
    /* the far plain: a thin line of trees and a herd in the haze */
    const tr=m('#6f9f4a','#b97a8c',.38);for(let i=0;i<40;i++){const x=Math.round(-M+i/40*BW+r()*22),w=5+Math.floor(r()*7),y=152+Math.floor(r()*9);R(x-w,y-7,w*2,2,tr);R(x-w+2,y-8,w*2-5,1,m(tr,'#f2d16b',.3));R(x,y-5,1,5,m('#8a5a36','#b97a8c',.4));}
    const hd=m('#8a5a36','#b97a8c',.45);[[318,160],[327,162],[337,160],[345,162],[402,157],[411,158],[120,160],[131,161],[560,160],[572,162],[583,160]].forEach(([x,y])=>{R(x,y-4,6,3,hd);R(x+5,y-6,3,3,hd);R(x+1,y-1,1,2,hd);R(x+4,y-1,1,2,hd);});
    /* blades: short strokes in groups, darker below, in the colour of what grows there */
    for(let i=0;i<6600;i++){const x=Math.floor(-M+r()*BW),y=Math.floor(170+r()*(SV_H+M-172));if(svWayD(x,y)<1.25||svPondD(x,y)<1.34)continue;const G=grn(x,y)>.84;if(!G&&svNoise(x*.045,y*.08+20)<.42)continue;const h=2+Math.floor(r()*3);
      R(x,y-h,1,h,G?(i%3?m(C.ggd,'#4a7a32',.3):m(C.gg,'#f2d16b',.35)):i%3?m(C.gd,'#a06c48',.12):C.gl);if(i%2)R(x+1,y-h+1,1,h-1,G?C.ggd:C.gd);}
    for(let i=0;i<560;i++){const y=184+Math.floor(r()*(SV_H-150)),x=Math.round(svPathX(y)+(r()-.5)*16);if(svWayD(x,y)<.8)R(x,y,1+i%3,1,i%3?C.pl:C.pd);}
    /* the jeep's ruts in the dust */
    for(let i=0;i<SV_RUTS.length-1;i++){const [a,b]=SV_RUTS[i],[u,v]=SV_RUTS[i+1],n=Math.ceil(Math.hypot(u-a,v-b));for(let j=0;j<n;j++){const x=a+(u-a)*j/n,y=b+(v-b)*j/n,st=Math.abs(u-a)>Math.abs(v-b);if((i*7+j)%5<4)for(const o of [-1,1])R(Math.round(x+(st?0:o*7)),Math.round(y+(st?o*3-2:0)),2,st?1:2,C.pd);}}
    /* the long violet shadows, all on one sheet so they never add up */
    const sh=document.createElement('canvas');sh.width=BW;sh.height=BH;X=sh.getContext('2d');X.translate(M,-c.oy);
    SV_TREES.forEach(t=>svShadow('t'+t.s,svTreeCv(t),t.x,t.y));SV_SHRUBS.forEach(o=>svShadow('su',svS('su',svShrubCv),o.x,o.y));SV_ROCKS.forEach(o=>svShadow('r'+o.s,svRock(o),o.x,o.y));SV_ALOE.forEach(o=>svShadow('al'+o.f,svS('al'+o.f,()=>svAloeCv(o.f)),o.x,o.y));
    svShadow('mo',svS('mo',svMoundCv),SV_MOUND.x,SV_MOUND.y);SV_TENTS.forEach(o=>svShadow('te',svS('te',svTent),o.x,o.y-3));SV_LAMPS.forEach(o=>svShadow('la',svS('la',svLampCv),o.x,o.y));SV_CHAIRS.forEach(o=>svShadow('ch',svS('ch',svChairCv),o.x,o.y));
    SV_THINGS.forEach(([k,f,o])=>svShadow(k,svS(k,f),o.x,o.y));SV_ROW.forEach(o=>svShadow('rw'+o.k+o.s,svRowCv(o),o.x,o.y));
    X=q;X.globalAlpha=.27;X.drawImage(sh,-M,c.oy);X.globalAlpha=1;
  }finally{X=old;}
  return c;}
let svLay=null;
function svWorld(){if(svLay){try{if(svLay.gd.getContext('2d').getImageData(200,100,1,1).data[3])return svLay;}catch(e){}for(const k in svC)delete svC[k];}   /* iPhones may drop pictures: paint them again */
  return svLay={sky:svSky(),gd:svGround()};}

/* ---------- what is solid ---------- */
const svIn=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<1;
const SV_EXIT={x:357,y:SV_H};
function svHard(x,y,p){   /* p: how much wider than you (the jeep) */
  if(y>SV_H-3)return Math.abs(x-SV_EXIT.x)>13;
  if(x<14+p||x>SV_W-14-p||y<SV_TOP)return true;
  if(y>SV_HEDGE-9&&y<SV_HEDGE+2&&Math.abs(x-360)>SV_GATE)return true;   /* the hedge: the jeep's middle has to fit through the gate, like the tractor's */
  if(svPondD(x,y)<1.05+p*.004&&!(!p&&x>SV_DECK.x0&&x<SV_DECK.x1&&y<SV_DECK.y1-1))return true;
  if(SV_THINGS.some(([,,o,w])=>w&&svIn(x,y,o.x,o.y-3,w+2+p,4))||[SV_LINE.x0+2,SV_LINE.x1].some(a=>svIn(x,y,a,SV_LINE.y-1,3+p,2))||p&&y>SV_LINE.y-5&&y<SV_LINE.y+2&&x>SV_LINE.x0-p&&x<SV_LINE.x1+p)return true;
  return SV_TREES.some(t=>t.k==='b'?svIn(x,y,t.x,t.y-5,34+p,9):svIn(x,y,t.x-3,t.y-2,8+p,4))
    ||SV_TENTS.some(o=>Math.abs(x-o.x)<43+p&&y>o.y-26&&y<o.y)||svIn(x,y,SV_HAM.x,SV_HAM.y-3,24+p,3)||SV_SHRUBS.some(o=>svIn(x,y,o.x,o.y-3,12+p,4))||SV_ROCKS.some(o=>svIn(x,y,o.x,o.y-3,o.w*.48+p,5))||SV_ALOE.some(o=>svIn(x,y,o.x,o.y-2,8+p,4))
    ||svIn(x,y,SV_MOUND.x,SV_MOUND.y-3,14+p,6)||svIn(x,y,SV_FIRE.x,SV_FIRE.y-2,13+p,7)||SV_LAMPS.some(o=>svIn(x,y,o.x,o.y-1,3+(o.y===416?0:p),2))
    ||p>0&&SV_CHAIRS.some(o=>svIn(x,y,o.x,o.y,9+p,4));}
function svBlocked(x,y){const p=svRide?22:0;if(svHard(x,y,p)||!svRide&&svJeepIn(x,y))return true;
  return svBeasts().some(b=>b.rx&&svIn(x,y,b.x,b.y,b.rx+p*.7,6)&&!svIn(av.x,av.y,b.x,b.y,b.rx+p*.7,6));}

/* ---------- the animals: where they are follows from the clock, the same for everyone. way: [x, y, seconds there, head down] ---------- */
const SV_BEASTS=[
  {k:'elephant',n:'e1',sp:9,o:0,rx:26,hit:[34,52],way:[[430,352,44,1],[446,350,8,0],[430,352,60,1],[436,348,10,0]]},
  {k:'calf',n:'e3',sp:9,o:4,rx:10,hit:[20,30],way:[[378,366,38,1],[374,360,8,0],[378,366,50,1]]},
  {k:'elephant',n:'e2',sp:8,o:31,rx:26,hit:[34,52],way:[[574,392,40,1],[600,356,16,0],[574,392,52,1]]},
  {k:'giraffe',n:'g1',sp:9,o:5,rx:12,hit:[26,96],way:[[272,336,70,0],[282,342,9,0],[270,332,40,0]]},
  {k:'young',n:'g2',sp:8,o:50,rx:10,hit:[20,68],way:[[304,346,44,0],[310,340,24,0],[302,348,30,0]]},
  {k:'zebra',n:'z1',sp:10,o:0,rx:13,hit:[22,36],way:[[424,238,36,1],[430,246,20,0],[420,240,30,1]]},
  {k:'zebra',n:'z2',sp:9,o:17,rx:13,hit:[22,36],way:[[456,262,60,2]]},
  {k:'zebra',n:'z3',sp:9,o:44,rx:13,hit:[22,36],way:[[274,730,34,1],[282,738,20,0],[270,728,24,1]]},
  {k:'zebra',n:'z4',sp:9,o:70,rx:13,hit:[22,36],way:[[310,744,34,0],[304,736,20,1],[312,748,24,1]]},
  {k:'gazelle',n:'a1',sp:16,o:3,rx:8,hit:[15,34],way:[[414,478,28,1],[428,474,16,0],[410,480,24,1]]},
  {k:'gazelle',n:'a2',sp:15,o:26,rx:8,hit:[15,34],way:[[450,492,60,2]]},
  {k:'gazelle',n:'a3',sp:16,o:39,rx:8,hit:[15,34],way:[[436,452,26,1],[446,456,14,0],[430,450,20,0]]},
  {k:'gazelle',n:'a4',sp:16,o:58,rx:8,hit:[15,34],way:[[542,492,26,0],[560,500,14,1],[548,484,20,1]]},
  {k:'mongoose',n:'m1',sp:0,o:0,rx:0,up:12,hit:[9,20],way:[[288,389,40,0]]},
  {k:'mongoose',n:'m2',sp:7,o:9,rx:0,up:11,hit:[9,20],way:[[304,389,16,0],[312,389,12,1]]},
  {k:'mongoose',n:'m3',sp:9,o:21,rx:5,hit:[9,20],way:[[322,398,14,1],[334,400,10,0],[326,397,16,0]]},
  {k:'flamingo',n:'f1',sp:3,o:0,rx:0,hit:[10,28],way:[[402,566,18,1],[408,562,14,0]]},
  {k:'flamingo',n:'f2',sp:3,o:9,rx:0,hit:[10,28],way:[[390,576,16,0],[384,578,20,1]]},
  {k:'flamingo',n:'f3',sp:3,o:21,rx:0,hit:[10,28],way:[[318,570,22,1],[324,572,12,0]]}];
SV_BEASTS.forEach(b=>{let T=0;b.leg=b.way.map(([x,y,w,m],i)=>{const n=b.way[(i+1)%b.way.length],d=b.sp?Math.hypot(n[0]-x,n[1]-y)/b.sp:0,l={x,y,w,m,nx:n[0],ny:n[1],d,t0:T};T+=w+d;return l;});b.T=T;});
let svBAt=0,svBL=[],svStill=null;
function svBeasts(){const now=svStill!==null?svStill:Date.now()/1000;if(now===svBAt)return svBL;svBAt=now;
  return svBL=SV_BEASTS.map(b=>{const u=(now+b.o*3)%b.T,i=b.leg.findIndex(l=>u<l.t0+l.w+l.d),l=b.leg[i<0?0:i],q=u-l.t0,prev=b.leg[(b.leg.indexOf(l)+b.leg.length-1)%b.leg.length];
    if(q>=l.w){const k=(q-l.w)/l.d;return {b,k:b.k,x:Math.round(l.x+(l.nx-l.x)*k),y:Math.round(l.y+(l.ny-l.y)*k),dir:l.nx>=l.x?1:-1,ph:1+Math.floor(q*(b.sp>12?6:3.2))%4,m:0,rx:b.rx,hit:b.hit,up:b.up||0};}
    const near=b.k!=='flamingo'&&Math.hypot(av.x-l.x,av.y-l.y)<42;   /* it looks up when you come close */
    const wet=b.k==='elephant'||b.k==='calf';
    return {b,k:b.k,x:l.x,y:l.y,dir:wet?(l.x<SV_POOL.x-20?1:-1):l.x>=prev.x?1:-1,ph:0,m:l.m===2?2:l.m&&!near&&(q%9)<6.4?1:0,rx:b.rx,hit:b.hit,up:b.up||0};});}

/* ---------- photos: tap an animal, you walk up to a polite distance and take a picture; it slides out over your head ---------- */
const SV_SAY={elephant:'An elephant!\nIt drinks a bathtub\nof water a day',calf:'A baby elephant!\nStill learning to\nuse its trunk',giraffe:'A giraffe!\nSeven neck bones,\njust like you',young:'A young giraffe!\nIt stood up an hour\nafter it was born',
  zebra:'A zebra!\nNo two have the\nsame stripes',gazelle:'A gazelle!\nFaster than a car\nin town',mongoose:'A dwarf mongoose!\nOne of them is\nalways on guard',flamingo:'A flamingo!\nPink from all the\nshrimp it eats'};
const SV_CROP={elephant:[47,5],calf:[12,-2],giraffe:[31,0],young:[17,0],zebra:[17,-3],gazelle:[7,-1],flamingo:[-4,-1],mongoose:[-4,-4]};   /* which part of the animal fills the picture */
let svPhoto=null;
const svLift=()=>svPhoto&&scene==='house'&&hroom===7?42:0;   /* the speech bubble goes above the picture (13-loop.js) */
function svPolaroid(k){return svS('po'+k,()=>{const c=document.createElement('canvas');c.width=36;c.height=40;const q=c.getContext('2d'),r=(x,y,w,h,f)=>{q.fillStyle=f;q.fillRect(x,y,w,h);},[a,b]=SV_CROP[k];
  r(1,0,34,40,SVC.ink);r(0,1,36,38,SVC.ink);r(1,1,34,38,'#fffdf7');r(1,37,34,2,'#cfd6da');r(4,4,28,26,'#f7d3b5');r(4,4,28,7,mix('#c9a6e8','#f7d3b5',.6));r(4,20,28,10,SVC.g);r(4,20,28,1,SVC.gl);
  q.save();q.beginPath();q.rect(4,4,28,26);q.clip();q.drawImage(svAniCv(k,0,0,1),4-a,6-b);q.restore();return c;});}
function svSnapGo(b){const s=b.x>av.x?-1:1,d=Math.hypot(b.x-av.x,b.y-av.y),want=b.hit[0]+26;
  if(d<=want+34){svSnap(b);return;}
  const go=[[s*want,8],[s*want,-4],[-s*want,8],[s*want*.6,24],[0,30]].map(([p,q])=>[b.x+p,b.y+q]).find(([x,y])=>!svBlocked(x,y));
  if(go)svGo(go[0],go[1],()=>svSnap(svBeasts().find(q=>q.b===b.b)));}
function svSnap(b){av.target=null;av.back=false;av.dir=b.x>av.x?1:-1;svPhoto={k:b.k,at:performance.now()};sayFish(SV_SAY[b.k],4200);
  try{Sfx.click();setTimeout(()=>{try{Sfx.paper(.6);}catch(e){}},160);}catch(e){}buzz('tick');}

/* ---------- the jeep ---------- */
const SV_PARK={x:424,y:692,dir:1};
let svTrail=[],svJeep=Object.assign({},SV_PARK),svRide=false,svSeat=null;
const svTaken=()=>livePeers().filter(p=>p.scene==='house'&&p.hr===7&&p.sv);
const svJeepBusy=()=>svTaken().some(p=>p.sv>4);
const svJeepIn=(x,y)=>!svJeepBusy()&&svIn(x,y,svJeep.x,svJeep.y-3,36,7);
function svJeepGo(){if(svJeepBusy())return;const p=[[0,9],[0,-13],[-44,2],[44,2]].map(([a,b])=>[svJeep.x+a,svJeep.y+b]).find(([x,y])=>!svBlocked(x,y));if(p)svGo(p[0],p[1],()=>{
  if(svJeepBusy())return;svRide=true;av.target=null;av.run=false;av.x=svJeep.x;av.y=svJeep.y;av.dir=svJeep.dir;lastPres='';try{Sfx.putt();}catch(e){}buzz('double');});}
function svJeepOut(){if(!svRide)return;svRide=false;svJeep={x:Math.round(av.x),y:Math.round(av.y),dir:av.dir<0?-1:1};av.target=null;av.vx=av.vy=0;lastPres='';
  const p=[[0,9],[0,-13],[-44,2],[44,2],[0,20]].map(([a,b])=>[svJeep.x+a,svJeep.y+b]).find(([x,y])=>!svBlocked(x,y));if(p){av.x=p[0];av.y=p[1];}try{Sfx.hop(.3);}catch(e){}}
function svSitGo(i){const c=SV_CHAIRS[i];if(svTaken().some(p=>p.sv===i+1)){i=SV_CHAIRS.findIndex((q,j)=>!svTaken().some(p=>p.sv===j+1));if(i<0)return;}
  const o=SV_CHAIRS[i];svGo(o.x,o.y+4,()=>{svSeat=i;av.x=o.x;av.y=o.y+4;av.target=null;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}});}

function svHamGo(){if(svTaken().some(p=>p.sv===7))return;svGo(SV_HAM.x,SV_HAM.y+4,()=>{svSeat=6;av.x=SV_HAM.x;av.y=SV_HAM.y+4;av.target=null;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}});}

/* ---------- coming, going, tapping ---------- */
/* finding a way asks about the same spots over and over (a tap in the jeep took up to 90 ms): each one is worked out once per
   tap, and what never moves only once per visit */
const svHardC={};
function svGo(x,y,cb,walk){const N=SV_W+1,p=svRide?22:0,hard=svHardC[p]||(svHardC[p]=new Uint8Array(N*(SV_H+5))),seen=new Uint8Array(N*(SV_H+5));
  const blk=(a,b)=>{a=Math.round(a);b=Math.round(b);if(a<0||b<0||a>SV_W||b>SV_H+4)return svBlocked(a,b);const k=b*N+a;
    if(!hard[k])hard[k]=svHard(a,b,p)?2:1;if(hard[k]===2)return true;if(!seen[k])seen[k]=svBlocked(a,b)?2:1;return seen[k]===2;};
  wdGo(x,y,cb,walk,{w:SV_W,h:SV_H,blk});}
let svCam=null;
function enterSafari(){if(scene!=='house')enterHouse();
  hroom=7;kSeat=null;napping=false;deskSit=false;tLie=false;av.kh=0;svRide=false;svSeat=null;svPhoto=null;svJeep=Object.assign({},SV_PARK);
  svWorld();svTrail=[];av.x=330;av.y=206;av.back=false;lastPres='';camR=-1;svCam=null;setPrompt(null);resize();}
function exitSafari(){svRide=false;svSeat=null;svPhoto=null;av.kh=0;exitHouse();}
/* the view goes up and down with you like in the garden; sideways it rests on the middle until you walk out there */
const svCamX=x=>{const d=x-SV_CX,m=Math.max(0,W/2-34);return SV_CX+(Math.abs(d)<=m?0:d-Math.sign(d)*m);};
function safariOrigin(){const bot=Math.ceil((cafeDesk()?0:SAB)/S);if(!svCam)svCam={x:av.x,y:av.y};
  RX=W>=SV_W?Math.floor((W-SV_W)/2):clamp(Math.round(W/2)-camRound(svCamX(svCam.x),svCamX(av.x),'sx'),W-SV_W,0);
  RY=SV_H<=H-bot?0:clamp(Math.round(H*.55)-camRound(svCam.y,av.y,'sy'),H-bot-SV_H,0);}
/* "Sisi's Safari" over the mountain: the garden's title with the same name in it (Sisi, 24 Dec 2026), like another game of the same series */
const svTitle=document.createElement('div');svTitle.className='title svtitle';svTitle.innerHTML='<div class="t1"></div><div class="t2">Safari</div>';svTitle.hidden=true;document.body.appendChild(svTitle);
function svTitlePlace(){svTitle.hidden=false;const nm=document.getElementById('tName').textContent,t1=svTitle.firstChild;if(t1.textContent!==nm)t1.textContent=nm;
  const k=titleS||S,y=(parseFloat(document.getElementById('title').style.top)||0)+RY*S;
  svTitle.style.setProperty('--s',k);svTitle.classList.toggle('cut',y<2);svTitle.style.top=Math.round(y)+'px';svTitle.style.left=Math.round((RX+SV_CX)*S-innerWidth/2)+'px';}
setInterval(()=>{if(!(scene==='house'&&hroom===7))svTitle.hidden=true;},250);
const SV_OBJ=[
  {x:SV_EXIT.x,y:SV_H-12,label:'Back to the garden',act:()=>{av.target={x:SV_EXIT.x,y:SV_H+4};},box:[SV_EXIT.x-14,SV_H-24,SV_EXIT.x+14,SV_H]},
  {jeep:1,get x(){return svJeep.x;},get y(){return svJeep.y+9;},label:'Drive the jeep',act:()=>svJeepGo(),get box(){return svRide||svJeepBusy()?[-99,-99,-98,-98]:[svJeep.x-38,svJeep.y-46,svJeep.x+38,svJeep.y+2];}},
  {x:SV_HAM.x,y:SV_HAM.y+5,label:'Rest in the hammock',act:()=>svHamGo(),box:[SV_HAM.x-24,SV_HAM.y-34,SV_HAM.x+20,SV_HAM.y+4]},
  ...SV_CHAIRS.map((c,i)=>({x:c.x,y:c.y+4,seat:i,label:'Sit by the fire',act:()=>svSitGo(i),box:[c.x-10,c.y-21,c.x+10,c.y+2]}))];
function svBeastAt(lx,ly){return svBeasts().filter(b=>Math.abs(lx-b.x)<b.hit[0]+3&&ly>b.y-b.up-b.hit[1]-3&&ly<b.y-b.up+4).sort((p,q)=>q.y-p.y)[0];}
function safariPointer(lx,ly){
  if(svRide){if(Math.abs(lx-av.x)<38&&ly>av.y-46&&ly<av.y+4){svJeepOut();return;}svGo(clamp(lx,38,SV_W-38),clamp(ly,SV_TOP+2,SV_H-8));return;}
  if(svSeat!==null){svSeat=null;lastPres='';}
  const b=svBeastAt(lx,ly),o=SV_OBJ.find(q=>{const c=q.box;return lx>=c[0]&&lx<=c[2]&&ly>=c[1]&&ly<=c[3];});
  if(b&&!(o&&o.y>b.y)){svSnapGo(b);return;}
  if(o===SV_OBJ[0]){svGo(o.x,SV_H-6,()=>{av.target={x:o.x,y:SV_H+4};});return;}
  if(o){o.act();return;}
  svGo(clamp(lx,15,SV_W-15),clamp(ly,SV_TOP+1,SV_H-4));}
/* E or space: what you stand at, else a photo of the nearest animal */
function safariAct(){if(svRide){svJeepOut();return;}if(svSeat!==null){svSeat=null;lastPres='';return;}if(houseNear&&houseNear.act){houseNear.act();return;}
  const b=svBeasts().slice().sort((p,q)=>Math.hypot(p.x-av.x,p.y-av.y)-Math.hypot(q.x-av.x,q.y-av.y))[0];if(b)svSnapGo(b);}
function safariUpdate(dt,t){if(av.y>SV_H+1){exitSafari();return;}
  if(svSeat!==null&&(av.moving||av.target)){svSeat=null;lastPres='';}
  if(svPhoto&&performance.now()-svPhoto.at>4200)svPhoto=null;
  if(svRide&&av.moving){buzzRide('trac');const l=svTrail[svTrail.length-1];if(!l||Math.hypot(l.x-av.x,l.y-av.y)>3){svTrail.push({x:Math.round(av.x),y:Math.round(av.y),st:!l||Math.abs(av.x-l.x)>Math.abs(av.y-l.y)});if(svTrail.length>90)svTrail.shift();}}
  houseNear=null;let bd=1e9;if(!svRide&&svSeat===null)for(const o of SV_OBJ){if(o.jeep&&svJeepBusy())continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<20&&d<bd){bd=d;houseNear=o;}}
  if(houseNear)setPrompt(houseNear.label,houseNear===SV_OBJ[0]?'↓':'E');else setPrompt(null);
  if(!svCam)svCam={x:av.x,y:av.y};else{const k=Math.min(1,dt*5);svCam.x+=(av.x-svCam.x)*k;svCam.y+=(av.y-svCam.y)*k;}}

/* ---------- drawing ---------- */
function svPut(cv,x,y){X.drawImage(cv,Math.round(x)-(cv.width>>1),Math.round(y)-cv.height+1);}
function svShadeUnder(key,cv,x,y){X.globalAlpha=.25;svShadow(key,cv,Math.round(x),Math.round(y));X.globalAlpha=1;}
function svDrawJeep(x,y,dir,o){const l=dir<0,f=(k,n)=>svS(k+(l?'l':'r'),()=>l?svFlip(svJeepCv(n)):svJeepCv(n)),b=o&&o.go?Math.floor((x+y)/7)&1:0,bk=f('jb',0),fr=f('jf',1);
  svShadeUnder('jeep'+(l?1:0),fr,x,y);svPut(bk,x,y-b);
  if(o){X.save();X.beginPath();X.rect(Math.round(x)-40,Math.round(y)-46,80,24);X.clip();drawAvatar(X,x+(l?-2:2),y-14-b,o.look,{sit:true,ride:true,shadow:false,blink:o.blink,t:o.t});X.restore();}
  svPut(fr,x,y-b);if(o&&o.go)for(let i=0;i<7;i++){const k=((o.t||0)*1.5+i/7)%1,d=l?1:-1,n=k<.3?3:k<.7?5:3;R(Math.round(x+d*(36+k*30)),Math.round(y-2-k*9-(i*5)%7),n,n-1,i%2?SVC.gl:mix(SVC.pl,'#f6ead2',.4));}}
/* the camp fire: a ring of stones, logs, flames in three steps of colour */
const svRing=()=>svPix(34,16,SVC.brn,A=>{for(let i=0;i<11;i++){const a=i/11*Math.PI*2;A.ell(17+Math.cos(a)*13,8+Math.sin(a)*5,2.9,2.4,SVC.rock,{ol:SVC.rock[0]});}A.ell(17,8,10,3.4,['#4a3830']);A.limb(11,10,1.4,23,6,1.4,SVC.wood,{ol:SVC.brn});A.limb(11,6,1.4,23,10,1.4,SVC.wood,{ol:SVC.brn});});
function svFlames(t){const {x,y}=SV_FIRE;[['#d9483b',9,21],['#f2a03a',6,15],['#ffd23f',4,9],['#fffdf7',1.6,4]].forEach(([c,w,h],i)=>{const hh=h+Math.sin(t*7+i)*1.6;for(let j=0;j<hh;j++){const k=j/hh,ww=w*Math.pow(1-k,.7)*(j<3?.8:1),dx=Math.sin(t*6+j*.42+i*.5)*k*2.2;R(Math.round(x+dx-ww),Math.round(y-5-j),Math.max(1,Math.round(ww*2)),1,c);}});
  for(let i=0;i<4;i++){const k=(t*.22+i/4)%1,sx=x+Math.sin(t+i*2)*3+k*10,n=k<.2?2:k<.6?4:k<.85?3:2;R(Math.round(sx),Math.round(y-26-k*46),n,n-1,mix('#f6ead2','#c9a6e8',.25));}}
const SV_REEDS=[[284,560,1],[290,548,2],[300,542,3],[434,552,1],[440,566,3],[426,544,2],[296,584,2],[308,590,1],[418,586,3],[470,372,2],[464,366,1],[392,362,3]];
function renderSafari(t){
  const inS=livePeers().filter(p=>p.scene==='house'&&p.hr===7),L=svWorld(),blink=(t%4)<.12;roomOrigin();
  setTimeout(()=>placeTags(inS.map(p=>p.sv>4?Object.assign({},p,{y:p.y-18}):p),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle=mix('#8fa0d6','#c9a6e8',.55);g.fillRect(0,0,W,H);g.save();g.translate(RX,RY);
  const fx=SV_CX;g.drawImage(L.sky,fx-SV_FW/2,0);
  /* one balloon, and small flocks over the plain */
  {const bx=((92+t*.35+300)%600)-300;g.drawImage(svS('bl0',()=>svBalloonCv(0)),Math.round(fx+bx),Math.round(80+Math.sin(t*.35)*2));}
  [[40,126,7,5],[250,62,5,6],[-330,118,6,4]].forEach(([o,y0,n,v],j)=>{const bx=fx-300+((o+t*v+600)%900),by=y0+Math.sin(t*.2+j)*4;for(let i=0;i<n;i++){const k=(i+1)>>1,x=Math.round(bx-k*6-(i&1)*2),y=Math.round(by+(i&1?-1:1)*k*2.4),u=Math.floor(t*4+i*.7)%2,c=mix('#6a3aa0','#4a3830',.55);R(x-2,y-1+u,2,1,c);R(x,y,1,1,c);R(x+1,y-1+u,2,1,c);}});
  g.drawImage(L.gd,-SV_M,L.gd.oy);
  /* reflections: who stands at the far bank, upside down in the water, broken into lines */
  for(const P of [SV_POOL,SV_POND]){g.save();g.beginPath();for(let a=0;a<48;a++){const q=a/48*Math.PI*2;let k=1;for(let i=0;i<5;i++)k/=svPoolD(P.x+Math.cos(q)*P.rx*k,P.y+Math.sin(q)*P.ry*k,P)/.95;g.lineTo(P.x+Math.cos(q)*P.rx*k,P.y+Math.sin(q)*P.ry*k);}g.clip();g.globalAlpha=.3;
    svBeasts().forEach(b=>{if(Math.abs(b.x-P.x)>P.rx+10||b.y<P.y-P.ry-34||b.y>P.y+P.ry)return;const cv=svAniCv(b.k,b.ph,b.m,b.dir),w=cv.width,h=cv.height,y0=b.k==='flamingo'?b.y+1:b.y+4;for(let j=0;j<h;j++)if((j+Math.floor(t*2))%5)g.drawImage(cv,0,h-1-j,w,1,Math.round(b.x-(w>>1)+Math.sin(j*.6+t*1.6)),y0+Math.floor(j*.8),w,1);});g.restore();
    for(let i=0;i<12;i++){const a=svHash(i,3),x=P.x+(a-.5)*P.rx*1.7,y=P.y+(svHash(i,8)-.5)*P.ry*1.6,k=Math.sin(t*.9+i*1.9);if(k<.1||svPoolD(x,y,P)>.8)continue;const n=k>.7?P.ry/4:4;R(Math.round(x-n/2+Math.sin(t*.5+i)*2),Math.round(y),Math.round(n),1,i%3?'#f7d3b5':'#fffdf7');}}
  g.drawImage(svS('dk',svDeckCv),SV_DECK.x0-2,SV_DECK.y0);
  /* the ruts and the dust of the jeep */
  svTrail.forEach((p,i)=>{if(i%4!==3)for(const o of [-1,1])R(p.x+(p.st?0:o*7),p.y+(p.st?o*3-2:0),p.st?3:2,p.st?1:2,SVC.pd);});
  const x0=-RX-90,x1=-RX+W+90,vis=x=>x>x0&&x<x1,list=[],add=(y,d)=>list.push({y,d});
  SV_TREES.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svTreeCv(o),o.x,o.y)));SV_ROCKS.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svRock(o),o.x,o.y)));
  SV_GRASS.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svS('gr'+o.k+o.s,()=>svGrassCv(o.s+2,o.k)),o.x,o.y)));
  {const who7=svSeat===6?me().look:(inS.find(p=>p.sv===7)||{}).look;add(SV_HAM.y+1,()=>{if(who7)drawAvatar(g,SV_HAM.x+1,SV_HAM.y-9,who7,{sit:true,ride:true,shadow:false,blink,t});svPut(svS('hm',svHamCv),SV_HAM.x+2,SV_HAM.y);});}
  SV_SHRUBS.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svS('su',svShrubCv),o.x,o.y)));
  SV_ALOE.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svS('al'+o.f,()=>svAloeCv(o.f)),o.x,o.y)));SV_TENTS.forEach(o=>vis(o.x)&&add(o.y-1,()=>svPut(svS('te',svTent),o.x,o.y)));SV_LAMPS.forEach(o=>add(o.y,()=>svPut(svS('la',svLampCv),o.x,o.y)));
  SV_CHAIRS.forEach(o=>add(o.y,()=>svPut(svS('ch',svChairCv),o.x,o.y)));add(SV_MOUND.y,()=>svPut(svS('mo',svMoundCv),SV_MOUND.x,SV_MOUND.y));
  SV_THINGS.forEach(([k,f,o])=>add(o.y,()=>svPut(svS(k,f),o.x,o.y)));SV_ROW.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svRowCv(o),o.x,o.y)));
  SV_REEDS.forEach(([x,y,s])=>vis(x)&&add(y,()=>svPut(svS('re'+s,()=>svReedCv(s)),x,y)));
  add(SV_FIRE.y+1,()=>{svPut(svS('fi',svRing),SV_FIRE.x,SV_FIRE.y+5);svFlames(t);});
  svBeasts().forEach(b=>vis(b.x)&&add(b.y,()=>{const cv=svAniCv(b.k,b.ph,b.m,b.dir);if(b.k==='flamingo'){R(b.x-4,b.y+1,9,1,'#9fc4ef');}else if(!b.up)svShadeUnder(b.k+b.ph+b.m+b.dir,cv,b.x,b.y);svPut(cv,b.x,b.y-b.up);}));
  const who=(p,x,y,look,o)=>{if(p===7)return;if(p>4)add(y,()=>svDrawJeep(x,y,p===6?-1:1,Object.assign({look},o)));else if(p>0)add(y,()=>drawAvatar(g,x,y-5,look,Object.assign({sit:true,ride:true,shadow:false},o)));};
  if(!svRide&&!svJeepBusy())add(svJeep.y,()=>svDrawJeep(svJeep.x,svJeep.y,svJeep.dir));
  if(svRide)who(av.dir<0?6:5,av.x,av.y,me().look,{blink,t,go:av.moving});else if(svSeat!==null)who(svSeat+1,av.x,av.y,me().look,{blink,t});
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;add(av.y,()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn}));}
  inS.forEach(p=>{if(p.sv)who(p.sv,p.x,p.y,p.look,{blink,t,go:p.moving});else add(p.y,()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,back:p.back,blink,t}));});
  svTitlePlace();
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(svPhoto){const a=(performance.now()-svPhoto.at)/1000,k=Math.min(1,a/.35),cv=svPolaroid(svPhoto.k),x=Math.round(av.x)-18,y=Math.round(av.y)-31;
    if(a<.12){R(x+9,y+12,18,18,'#fffdf7');R(x+4,y+18,28,6,'#fffdf7');R(x+15,y+7,6,28,'#fffdf7');}
    else{const h=Math.max(1,Math.round(40*(1-(1-k)*(1-k))));g.drawImage(cv,0,0,36,h,x,y-h,36,h);}}
  g.restore();}

/* tests and pictures: where you are, stand somewhere, stop the animals' clock */
window.__safari=()=>({room:scene==='house'&&hroom===7,ride:svRide,seat:svSeat,photo:svPhoto&&svPhoto.k,jeep:svJeep,view:{rx:RX,ry:RY,w:W,h:H},beasts:svBeasts().map(b=>({n:b.b.n,k:b.k,x:b.x,y:b.y}))});
window.__safariAt=(x,y)=>{av.x=x;av.y=y;av.target=null;svSeat=null;svCam=null;return !svBlocked(x,y);};
window.__safariStill=s=>{svStill=s;};
window.__safariSpot=k=>{const sc=(x,y)=>[(RX+x)*S,(RY+y)*S];if(k==='jeep')return sc(svRide?av.x:svJeep.x,(svRide?av.y:svJeep.y)-14);if(k==='chair')return sc(SV_CHAIRS[1].x,SV_CHAIRS[1].y-14);if(k==='hammock')return sc(SV_HAM.x,SV_HAM.y-12);if(k==='exit')return sc(SV_EXIT.x,SV_H-10);
  const b=svBeasts().find(q=>q.b.n===k);return b?sc(b.x,b.y-b.up-b.hit[1]*.45):null;};
/* every stop of every animal is on free ground */
window.__safariOpen=()=>SV_BEASTS.filter(b=>b.k!=='flamingo'&&!b.up).flatMap(b=>b.way.filter(([x,y])=>svHard(x,y,0)).map(([x,y])=>[b.n,x,y]));
