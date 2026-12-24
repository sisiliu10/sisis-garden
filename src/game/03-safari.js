/* ================= the Safari: a savanna after Tanzania and Kenya (hroom 7, Sisi, 24 Dec 2026: "add a new world,
   inspired by Tanzania") =================
   One wide place (880 x 440) in an everlasting golden hour: Kilimanjaro on the horizon, a tented camp with a fire in the
   middle, the watering hole with elephants on the right, the old baobab with zebras and gazelles on the left. On a phone
   the whole height is always on the screen, so the mountain is in every picture; the view only follows you sideways.
   What you do: walk, sit by the fire, drive the old jeep, take photos of the animals. The animals live by the clock, so
   friends see them in the same spots; nothing is stored. Reached from the map.
   Colours: Garden 72, and steps mixed from them (haze, olive, gold). Everything is drawn once and kept. */
const SV_W=880,SV_H=440,SV_M=160,SV_HZ=132,SV_TOP=172;   /* SV_HZ: the horizon, SV_TOP: how far up you can walk */
const SV_FIRE={x:420,y:318},SV_POND={x:676,y:300,rx:92,ry:38};
const SV_TENTS=[{x:338,y:262},{x:508,y:256}];
const SV_CHAIRS=[[-32,3],[-13,-13],[13,-13],[32,3]].map(([a,b])=>({x:SV_FIRE.x+a,y:SV_FIRE.y+b}));
const svPathX=y=>Math.round(420+10*Math.sin(y/26));

/* ---------- a tiny pixel sculptor: round shapes in flat tones, lit by the low sun from the top left ---------- */
const svHash=(x,y)=>{let n=Math.imul(x|0,374761393)+Math.imul(y|0,668265263);n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;};
function svPix(w,h,ol,fn){
  const px=new Array(w*h).fill(null),T=[-.12,.3,.68,.9];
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
  ink:'#2a2430',brn:'#4a3830',shadow:'#6a3aa0',
  g:m('#dfa868','#f2d16b',.42),gl:m('#f2d16b','#f6ead2',.3),gm:m('#dfa868','#f2d16b',.68),gd:m('#dfa868','#c69f72',.5),ga:m('#dfa868','#cf7652',.12),gg:m('#82b05a','#f2d16b',.35),ggd:m('#6f9f4a','#dfa868',.2),
  p:m('#cf9670','#cf7652',.3),pl:m('#cf9670','#eab892',.42),pd:m('#cf7652','#a06c48',.45),
  leaf:[m('#1f5a2e','#3b2a22',.3),m('#4a7a32','#8a5a36',.14),m('#6f9f4a','#c99b5c',.3),m('#84bc52','#f2d16b',.5),m('#f2d16b','#fffdf7',.2)],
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
/* the umbrella acacia: a leaning trunk that forks like a V, flat plates of leaves on top, their undersides in shade */
function svAcacia(w,h,seed){const r=rng(seed),cx=Math.round(w*.5),B=h-2,H=SVC.leaf;return svPix(w,h,SVC.brn,A=>{
  const fx=cx+Math.round((r()-.5)*8),fy=Math.round(h*.62),bk=SVC.bark,th=w/28;
  const pl=[[cx,h*.2,w*.47],[cx-w*.24,h*.36,w*.24],[cx+w*.27,h*.33,w*.2]];
  A.curve([[cx-3,B,th*1.35],[fx-2,h*.8,th],[fx,fy,th*.9]],bk);A.limb(cx-7,B,1.2,cx-3,B-5,1.6,bk);A.limb(cx+3,B,1.2,cx-1,B-5,1.6,bk);
  [[-.34,.3],[-.2,.42],[-.05,.24],[.14,.25],[.3,.38],[.38,.27]].forEach(([a,b],i)=>A.curve([[fx,fy,th*.7],[fx+(cx+a*w-fx)*.55,fy-(fy-b*h)*.42,th*.5],[cx+a*w,b*h,.8]],bk));
  pl.sort((a,b)=>b[1]-a[1]).forEach(([x,y,hw],pi)=>{const n=Math.round(hw/4.2),bot=Math.round(y+h*.075);
    const clip=(a,b)=>b<=bot-(svHash(a>>2,seed+pi)>.6?1:0);
    for(let row=0;row<2;row++)for(let i=0;i<n;i++){const k=(i+.5+(row?0:.5))/n*2-1;if(Math.abs(k)>1)continue;
      const rx=hw*(.17+r()*.05),ry=h*(.062+r()*.02),yy=y-(1-k*k)*h*(row?.055:.1)+(r()-.5)*2;
      A.ell(x+k*(hw-rx),yy,rx,ry,H,{leaf:.42,clip,b:row?-.05:-.12,ol:row&&pi<2&&i%2?H[1]:null});}
    for(let a=Math.round(x-hw);a<x+hw;a++){let b=bot;while(b>bot-4&&!A.get(a,b))b--;if(H.includes(A.get(a,b))){A.set(a,b,H[0]);if(svHash(a>>1,b)>.35&&H.includes(A.get(a,b-1)))A.set(a,b-1,H[1]);}}});
});}
/* the baobab: a trunk like a bottle, folds in the bark, stubby branches with a few tufts of leaves */
function svBaobab(w,h,seed){const r=rng(seed),cx=w>>1,B=h-2,P=SVC.bao,H=SVC.leaf;return svPix(w,h,SVC.brn,A=>{
  const t0=Math.round(h*.38),hwAt=y=>{const k=(y-t0)/(B-t0);return w*(.1+.085*Math.sin(Math.min(1,k*1.25)*Math.PI*.62)+.012*Math.sin(k*9)+.075*Math.pow(Math.max(0,k),6));};
  const br=[[-.44,.2],[-.33,.07],[-.17,.12],[-.03,.02],[.14,.1],[.3,.05],[.43,.19]];
  for(let y=t0;y<=B;y++){const hw=hwAt(y);for(let x=Math.ceil(cx-hw);x<=cx+hw;x++){const u=(x-cx)/hw,f=Math.sin(u*8+Math.sin(y*.09+u*2)*.9);
    let s=-.62*u+.42*Math.sqrt(1-Math.min(1,u*u))+.04+(f>.78?.2:f<-.82?-.38:0);const k=s>.86?4:s>.5?3:s>.1?2:s>-.3?1:0;A.set(x,y,P[k]);}}
  br.map((q,i)=>[q,i]).sort((p,q)=>Math.abs(q[0][0])-Math.abs(p[0][0])).forEach(([[a,b],i])=>{const bx=cx+a*w*.2,ex=cx+a*w,ey=b*h+6,mx=(bx+ex)/2+(a<0?-3:3),my=(t0+ey)/2+5;
    A.curve([[bx,t0+9,w*.05],[mx,my,w*.034],[ex,ey,w*.014]],P,{clip:(x,y)=>y<t0+8+(x&1)});
    A.limb(mx,my,w*.018,mx+(a<0?-1:1)*w*.07,my-h*.1,1,P);A.limb((mx+ex)/2,(my+ey)/2,w*.014,(mx+ex)/2-(a<0?-1:1)*w*.04,(my+ey)/2-h*.09,.8,P);});
  for(let i=0;i<5;i++){const s=i%2?1:-1,x=cx+s*hwAt(B)*(.6+.2*(i%3));A.limb(x,B-6,2.4,x+s*(5+i),B,1.4,P,{clip:(a,b)=>b<=B});}
  const hy=Math.round(h*.66);A.ell(cx+w*.05,hy,3.2,5.4,[P[0]]);A.ell(cx+w*.05+.6,hy+.6,1.8,3.8,[SVC.ink]);   /* the hollow */
  br.forEach(([a,b],i)=>{const ex=cx+a*w,ey=b*h+6;[[0,-1,6.2,3.6],[-5,2,4.4,2.8],[5,2,4.6,2.8]].forEach(([dx,dy,rx,ry])=>A.ell(ex+dx+(r()-.5)*2,ey+dy,rx*w/128,ry*w/128,H,{leaf:.4,ol:H[0]}));});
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
  const coat=(x,y,c,z)=>svPatch(x,y,5.2*Math.max(.8,s))>1.25?C[z<-.1?0:z<.25?1:z<.72?2:3]:c;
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
function svZebra(ph,m){const P=[mix('#cfd6da','#c9a6e8',.35),'#eef3f2','#fffdf7','#fffdf7','#fde4d0'],K='#3b2a22';return svPix(48,40,SVC.ink,A=>{
  const body=(x,y,c)=>{const v=x+Math.sin((y-16)*.17)*2.4+(x<14?(y-14)*.55:0);return (((v%4)+4)%4)<1.7&&y<22?K:c;};
  const leg=(x,y,c)=>y>21&&y%3===0?K:c;
  const L=(x,i,far)=>{const d=svStep(ph,i)*.8;A.curve([[x,20,2.6],[x+d*.4,28,1.6],[x+d,35,1.3]],far?['#9f9ca2','#cfd6da']:P,{tex:leg,ol:far?null:'#9f9ca2'});A.rect(Math.round(x+d-1),36,3,2,SVC.ink);};
  L(14,1,1);L(31,3,1);
  A.curve([[6,14,1],[4,21,.8]],P);A.rect(3,22,2,4,K);
  A.ell(19,16,13,7.4,P,{tex:body});A.ell(11,16,6,7,P,{tex:body});L(10,0,0);L(27,2,0);
  const N=m?[[29,15,5.4],[35,22,3.8],[37,27,3]]:[[29,14,5.8],[34,8,4],[36,5,3.2]],M=m?[[38,27,3.2],[38,32,2.4],[38,35,2]]:[[36,6,3.6],[41,9,2.6],[43,11,2.1]];
  A.curve(N.map(([a,b,c])=>[a-(m?-1.4:2),b-(m?2.4:1.4),c*.86]),[K]);
  A.curve(N,P,{tex:(x,y,c)=>(((x*(m?.2:1)+y*(m?1:1.2))%4)+4)%4<1.7?K:c});
  A.curve(M,P,{ol:'#9f9ca2',tex:(x,y,c)=>(m?y>33:x>41)?'#4a3830':((x+y)%4===0?K:c)});
  if(m){A.set(39,28,SVC.ink);A.limb(34,24,1,33,22,.6,P);}else{A.rect(37,5,2,2,SVC.ink);A.limb(34,3,1.2,33,0,.7,P);}
});}
function svGazelle(ph,m){const P=['#a06c48','#cf9670','#dfa868','#dfa868',mix('#dfa868','#f6ead2',.5)],Wt=['#d9c4a3','#f6ead2','#fffdf7'];return svPix(36,38,SVC.brn,A=>{
  const L=(x,i,far)=>{const d=svStep(ph,i)*.7;A.curve([[x,24,1.9],[x+d*.4,30,1],[x+d,35,.8]],far?['#a06c48']:P);A.set(Math.round(x+d),36,SVC.ink);A.set(Math.round(x+d)+1,36,SVC.ink);};
  L(11,1,1);L(22,3,1);A.ell(15,20,9,4.8,P);
  for(let x=7;x<24;x++)for(let y=20;y<27;y++)if(P.includes(A.get(x,y))){const e=y-(20+(x>20?-1:0));if(e>=0&&e<2&&x>8&&x<22)A.set(x,y,'#4a3830');else if(e>=2)A.set(x,y,Wt[y>23?1:2]);}
  A.rect(6,17,1,3,'#fffdf7');A.rect(5,17,1,4,SVC.brn);L(9,0,0);L(20,2,0);
  if(m){A.curve([[22,19,2.8],[26,25,1.7]],P);A.curve([[27,27,2.2],[28,32,1.4]],P);A.rect(28,27,1,2,SVC.ink);A.curve([[25,24,.8],[21,22,.7],[18,24,.6]],[SVC.brn]);}
  else{A.curve([[22,18,3],[25,11,1.9]],P);A.curve([[26,9,2.4],[30,11,1.4]],P);A.set(31,11,SVC.ink);A.rect(27,8,1,2,SVC.ink);A.set(28,10,'#fffdf7');A.limb(23,9,.9,21,8,.6,P);A.curve([[25,7,.8],[24,3,.7],[26,0,.6]],[SVC.brn]);}
});}
function svFlamingo(m){const P=['#c96f6f','#eba3bb','#f4a7b9',mix('#f4a7b9','#fde4d0',.5),'#fde4d0'];return svPix(20,30,mix('#c96f6f','#2a2430',.4),A=>{
  A.rect(9,17,1,11,'#c96f6f');A.rect(12,17,1,11,'#c96f6f');A.ell(10,14,5.4,3.6,P,{rot:.2});A.limb(5,14,1.4,3,16,.8,P);
  if(m){A.curve([[14,13,1.4],[17,10,1.1],[17,17,1],[16,23,1]],P);A.rect(15,24,2,2,SVC.ink);}
  else{A.curve([[14,12,1.4],[13,8,1.1],[16,5,1.1],[15,2,1.2]],P);A.set(16,2,SVC.ink);A.limb(17,3,.9,18,5,.6,[SVC.ink]);}
});}

/* ---------- the camp ---------- */
/* a canvas tent on a wooden deck: a hipped roof with a scalloped edge, curtains tied back, a made bed and a lantern inside */
function svTent(){return svPix(100,82,SVC.brn,A=>{const C=SVC.cream,W=SVC.wood,T=['#8a5a36','#cf7652','#eab892'],R=A.rect;
  for(const x of [6,26,73,93])R(x,70,3,9,W[1]);R(4,66,92,5,W[2]);R(4,66,92,1,W[3]);for(let x=4;x<96;x+=9)R(x,67,1,4,W[1]);
  for(let y=56;y<66;y++)R(5+((65-y)>>2),y,90-((65-y)>>2)*2,1,(y-56)%3===2?W[3]:W[4]);
  R(40,66,20,4,W[4]);R(40,69,20,1,W[2]);R(38,70,24,4,W[3]);R(38,73,24,1,W[1]);R(36,74,28,5,W[4]);R(36,78,28,1,W[2]);   /* two steps */
  for(let x=16;x<84;x++){const f=(x*3)%11,c=x>72?C[1]:f<2?C[1]:f>8?C[3]:C[2];R(x,31,1,27,c);}
  R(16,31,68,3,C[0]);R(16,34,68,1,C[1]);R(16,57,68,1,C[0]);
  R(35,33,30,25,'#4a3830');R(37,35,26,16,'#6b4430');R(37,35,26,1,'#4a3830');R(35,52,30,6,W[2]);R(35,55,30,1,W[1]);   /* inside */
  R(41,44,18,10,'#5a3420');R(42,43,16,4,'#fffdf7');R(42,46,16,1,'#d9c4a3');R(42,47,16,6,'#d9483b');for(let y=47;y<53;y+=2)R(42,y,16,1,'#c96f6f');for(let x=45;x<58;x+=4)R(x,47,1,6,'#5a3420');
  R(49,34,2,2,'#2a2430');R(48,36,4,5,'#f2a03a');R(49,37,2,3,'#ffd23f');R(48,41,4,1,'#2a2430');
  for(let y=33;y<58;y++){const k=Math.abs(y-47)/14,w=Math.round(3+3*Math.min(1,k*k*1.6));for(const s of [0,1]){for(let i=0;i<w;i++)A.set(s?65-1-i:35+i,y,i===0?C[3]:i===w-1?C[0]:C[2]);}}
  R(35,47,4,2,T[1]);R(61,47,4,2,T[1]);
  for(const x of [21,71]){R(x,40,9,9,C[0]);R(x+1,41,7,7,'#8a5a36');R(x+1,41,7,2,'#6b4430');R(x+4,41,1,7,C[1]);R(x+1,44,7,1,C[1]);R(x-1,37,11,3,C[3]);R(x-1,39,11,1,C[1]);}
  for(let y=5;y<30;y++){const k=(y-5)/24,l=Math.round(30-24*Math.pow(k,.86)),r=99-l;for(let x=l;x<=r;x++){const u=(x-50)/(r-l)*2,seam=[-.5,0,.5].some(v=>Math.abs(u-v)*(r-l)/2<.5);
    let c=u<-.72?C[4]:u>.62?C[1]:C[3];if(y>26)c=C[2];if(seam)c=u>.3?C[0]:C[1];A.set(x,y,c);}}
  R(30,4,40,1,C[4]);R(30,3,40,1,W[2]);
  for(let x=6;x<94;x++){const k=(x-6)%8;R(x,30,1,k===0||k===7?1:k===1||k===6?2:3,x>76?T[0]:T[1]);A.set(x,30,x>76?T[1]:T[2]);}
  for(const x of [10,89]){R(x,33,2,25,W[2]);R(x,33,1,25,W[3]);}
});}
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
  R(2,1,2,19,W[3]);R(16,1,2,19,W[2]);R(4,2,12,7,C[3]);R(4,2,12,1,C[4]);R(4,8,12,1,C[1]);R(1,10,4,1,W[4]);R(15,10,4,1,W[4]);
  R(4,12,12,3,C[2]);R(4,14,12,1,C[0]);for(let i=0;i<5;i++){R(4+i*2,15+i,2,1,W[2]);R(14-i*2,15+i,2,1,W[3]);}
});}
function svRockCv(w,h,seed){const r=rng(seed);return svPix(w,h,SVC.brn,A=>{const cl=(x,y)=>y<h-1;A.ell(w*.62,h*.68,w*.33,h*.36,SVC.rock,{clip:cl});A.ell(w*.36,h*.6,w*.31,h*.52,SVC.rock,{clip:cl,ol:SVC.rock[0]});A.ell(w*.72,h*.86,w*.2,h*.24,SVC.rock,{clip:cl,ol:SVC.rock[0]});});}
function svAloeCv(fl){return svPix(26,34,mix('#1f5a2e','#2a2430',.4),A=>{const P=['#1f5a2e','#5f9a50','#6f9474',mix('#6f9474','#f6ead2',.4),'#f2d16b'];
  if(fl){A.limb(13,24,.8,14,8,.8,['#8a5a36']);A.limb(14,10,2.3,14,2,1,['#d9483b','#d9483b','#f2a03a','#ffd23f']);}
  [[-11,17],[11,17],[-9,11],[9,12],[-5,7],[5,8],[0,8]].forEach(([dx,y],i)=>A.curve([[13+dx*.15,31,2.6],[13+dx*.75,(31+y)/2+4,2],[13+dx,y+10,.7]],P,{ol:P[0]}));});}
function svMoundCv(){return svPix(30,40,SVC.brn,A=>{const P=['#8a5a36','#a06c48','#cf9670','#eab892','#f7d3b5'],cl=(x,y)=>y<38;A.ell(15,34,13,9,P,{clip:cl});A.limb(14,30,8,16,8,3,P,{clip:cl});A.limb(8,32,5,6,20,2.4,P,{clip:cl});A.limb(22,32,4.4,24,24,2,P,{clip:cl});A.rect(15,22,2,4,P[0]);A.rect(9,29,2,3,P[0]);});}
function svReedCv(seed){const r=rng(seed);return svPix(26,30,null,A=>{for(let i=0;i<9;i++){const x=3+i*2.4,t=4+r()*12,b=(r()-.5)*7;A.curve([[x,29,.9],[x+b*.3,18,.8],[x+b,t,.5]],[i%3?'#4a7a32':'#82b05a']);if(i%3===1)A.limb(x+b,t,1.2,x+b,t+5,1.2,['#6b4430','#8a5a36']);}});}
/* a clump of dry grass: soft blades one step off the ground, never dark strokes */
function svGrassCv(seed,k){const r=rng(seed),C=k?[SVC.ggd,SVC.gg,mix(SVC.gg,'#f6ead2',.35)]:[SVC.gd,mix(SVC.g,SVC.gl,.55),SVC.gl];return svPix(22,16,null,A=>{for(let i=0;i<11;i++){const x=3+r()*16,h=5+r()*8*(1-Math.abs(x-11)/13),b=(x-11)*.35+(r()-.3)*3;A.curve([[x,15,.7],[x+b*.4,15-h*.6,.6],[x+b,15-h,.4]],[C[i%3]]);}});}
function svBalloonCv(k){const P=[[['#d9483b','#cf7652'],['#f6ead2','#fffdf7']],[['#7a90c2','#8fa0d6'],['#f7d3b5','#fde4d0']],[['#dfa868','#f2d16b'],['#c96f6f','#eba3bb']]][k];return svPix(19,27,null,A=>{
  A.ell(9,8.6,8.6,8.4,[SVC.cream[0]],{tex:(x,y)=>{const w=Math.sqrt(Math.max(.1,1-((y-8.6)/8.6)**2)),u=(x-9)/(8.6*w),b=Math.floor((Math.asin(clamp(u,-1,1))/Math.PI+.5)*6.99);return P[b%2][u<-.1?1:0];}});
  A.rect(5,16,9,1,P[0][0]);A.rect(6,17,7,1,P[0][0]);A.rect(7,18,5,1,P[1][0]);A.set(7,20,SVC.brn);A.set(11,20,SVC.brn);A.set(7,21,SVC.brn);A.set(11,21,SVC.brn);A.rect(7,22,5,3,'#8a5a36');A.rect(7,22,5,1,'#cf9670');});}
const svLampCv=()=>svPix(9,25,SVC.brn,A=>{const R=A.rect;R(4,8,1,16,'#8a5a36');R(3,23,3,1,'#6b4430');R(4,1,1,1,'#6b4430');R(2,2,5,1,'#6b4430');R(2,3,5,5,'#f2a03a');R(3,4,3,3,'#ffd23f');R(4,4,1,2,'#fffdf7');R(2,8,5,1,'#6b4430');});
const svTableCv=()=>svPix(30,24,SVC.brn,A=>{const R=A.rect,W=SVC.wood;R(2,10,26,3,W[4]);R(2,12,26,1,W[2]);for(let i=0;i<9;i++){R(5+i*2,13+i,2,1,W[2]);R(23-i*2,13+i,2,1,W[3]);}
  R(5,8,10,3,'#f6ead2');R(5,8,10,1,'#fffdf7');R(7,9,3,1,'#cf7652');R(10,9,2,1,'#6f9f4a');   /* a map */ R(18,6,4,4,'#7a90c2');R(18,6,4,1,'#fffdf7');R(22,7,1,2,'#7a90c2');R(24,7,3,3,'#4a3830');});

/* ---------- sprites, made once ---------- */
const svC={};const svS=(k,f)=>svC[k]||(svC[k]=f());
const svAni={elephant:(p,m)=>svElephant(p,m,1),calf:(p,m)=>svElephant(p,m,.56),giraffe:(p,m)=>svGiraffe(p,m,1),young:(p,m)=>svGiraffe(p,m,.7),zebra:svZebra,gazelle:svGazelle,flamingo:(p,m)=>svFlamingo(m)};
function svAniCv(k,ph,m,dir){return svS(k+ph+m+(dir<0?'l':'r'),()=>dir<0?svFlip(svAniCv(k,ph,m,1)):svAni[k](ph,m));}
/* the long evening shadow: the sprite itself, sheared away from the sun and laid flat (one colour, drawn half through) */
const SV_SX=.78,SV_SY=.3;
function svShadeCv(cv){const w=cv.width,h=cv.height,s=document.createElement('canvas');s.width=w;s.height=h;let c=s.getContext('2d');c.drawImage(cv,0,0);c.globalCompositeOperation='source-in';c.fillStyle=SVC.shadow;c.fillRect(0,0,w,h);
  const o=document.createElement('canvas');o.width=w+Math.ceil(h*SV_SX)+1;o.height=Math.ceil(h*SV_SY)+2;c=o.getContext('2d');for(let y=0;y<h;y++){const u=h-1-y;c.drawImage(s,0,y,w,1,Math.round(u*SV_SX),Math.round(u*SV_SY),w,1);}return o;}
function svShadow(key,cv,x,y){const s=svS('sh'+key,()=>svShadeCv(cv));X.drawImage(s,x-(cv.width>>1),y-1);}

/* ---------- where things stand ---------- */
const SV_TREES=[   /* k: a acacia, b baobab; w, h; the trunk's foot */
  {k:'a',x:424,y:214,w:112,h:84,s:3},{k:'a',x:640,y:442,w:132,h:102,s:11},{k:'a',x:796,y:238,w:124,h:100,s:8},{k:'a',x:260,y:398,w:104,h:84,s:21},
  {k:'b',x:134,y:290,w:136,h:140,s:5},{k:'a',x:20,y:226,w:110,h:84,s:14},{k:'a',x:866,y:404,w:118,h:92,s:17},{k:'a',x:596,y:196,w:80,h:58,s:29},{k:'a',x:38,y:420,w:96,h:80,s:33}];
const SV_ROCKS=[{x:590,y:322,w:30,h:18,s:1},{x:758,y:338,w:38,h:24,s:2},{x:212,y:276,w:26,h:16,s:3},{x:82,y:316,w:34,h:20,s:4},{x:742,y:272,w:22,h:13,s:5}];
const SV_ALOE=[{x:196,y:284,f:1},{x:64,y:322,f:0},{x:780,y:346,f:1},{x:300,y:330,f:1},{x:486,y:290,f:0}];
const SV_MOUND={x:246,y:226},SV_TABLE={x:424,y:262},SV_LAMPS=[{x:386,y:272},{x:462,y:268},{x:394,y:404}];
const svTreeCv=t=>svS('t'+t.s,()=>t.k==='b'?svBaobab(t.w,t.h,t.s):svAcacia(t.w,t.h,t.s));
const svRock=o=>svS('r'+o.s,()=>svRockCv(o.w,o.h,o.s));
/* the pond's edge: a wobbly oval; <1 is water */
function svPondD(x,y){const P=SV_POND,u=(x-P.x)/P.rx,v=(y-P.y)/P.ry,a=Math.atan2(v,u);return Math.hypot(u,v)/(1+.07*Math.sin(3*a+.6)+.05*Math.sin(5*a+2)+.03*Math.sin(8*a));}
/* the paths: from the garden up to the fire, west to the baobab, east to the water, and a thin one off to the horizon */
const SV_PATHS=[[[424,640,13],[420,470,13],[428,420,12],[414,376,12],[418,340,13]],[[410,346,11],[350,352,10],[290,336,9],[236,312,7],[196,304,4],[176,303,1]],[[430,344,11],[486,350,10],[540,344,9],[590,352,7],[624,350,3],[640,349,1]],[[524,336,8],[572,292,6],[578,250,4.6],[566,214,3.4],[578,184,2.2],[572,156,1]]];
function svPathD(x,y){let d=99;for(const L of SV_PATHS)for(let i=0;i<L.length-1;i++){const [ax,ay,ar]=L[i],[bx,by,br]=L[i+1],dx=bx-ax,dy=by-ay,k=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1);
  d=Math.min(d,Math.hypot(x-ax-dx*k,(y-ay-dy*k)*1.5)/(ar+(br-ar)*k));}
  return Math.min(d,Math.hypot((x-SV_FIRE.x)/52,(y-SV_FIRE.y-2)/27));}
/* soft value noise, for the big calm patches of grass */
function svNoise(x,y){const i=Math.floor(x),j=Math.floor(y),f=x-i,g=y-j,s=f*f*(3-2*f),t=g*g*(3-2*g),a=svHash(i,j),b=svHash(i+1,j),c=svHash(i,j+1),d=svHash(i+1,j+1);return a+(b-a)*s+(c-a)*t+(a-b-c+d)*s*t;}

/* ---------- the backdrop: sky, sun, Kilimanjaro, hills. It moves slower than the ground, so it feels far away ---------- */
const SV_FW=1500,SV_FX=440;   /* its width, and the world x its middle stands for */
function svSky(){return svPix(SV_FW,170,null,A=>{const m=mix,O=SV_FW/2;
  const B=[[0,m('#8fa0d6','#c9a6e8',.55)],[14,m('#c9a6e8','#e9b9a9',.35)],[30,m('#c9a6e8','#f7d3b5',.68)],[47,m('#e9b9a9','#f7d3b5',.6)],[66,'#f7d3b5'],[84,m('#f7d3b5','#f2d16b',.3)],[102,m('#f6ead2','#f2d16b',.38)]];
  B.forEach(([y0,c],i)=>{let x=0,e=y0;while(x<SV_FW){const n=14+Math.floor(svHash(x,i)*34);if(i)e=y0+Math.round((svHash(x,i+20)-.5)*5);for(let y=e;y<170;y++)A.rect(x,y,n,1,c);x+=n;}});
  /* the sun on the mountain's shoulder */
  A.ell(O-108,78,17,17,[m('#f7d3b5','#ffd23f',.35)]);A.ell(O-108,78,13,13,[m('#f6ead2','#ffd23f',.3)]);A.ell(O-108,78,10,10,['#fffdf7']);
  /* long evening clouds, lit from below */
  const cl=(x,y,n,s)=>{for(let i=0;i<n;i++){const w=16+svHash(i,s)*34,dx=(svHash(i,s+1)-.5)*n*15,dy=Math.round((svHash(i,s+2)-.5)*7);A.rect(Math.round(x+dx-w/2),y+dy,Math.round(w),2,'#fde4d0');A.rect(Math.round(x+dx-w/2+4),y+dy-1,Math.round(w-9),1,'#fffdf7');A.rect(Math.round(x+dx-w/2+5),y+dy+2,Math.round(w-14),1,m('#e9b9a9','#c9a6e8',.35));}};
  cl(O-250,38,5,3);cl(O+178,52,5,7);cl(O-20,20,4,12);cl(O+360,30,5,15);cl(O-450,56,5,18);cl(O+560,60,4,22);cl(O-620,26,5,25);
  /* Kilimanjaro: a wide shield with a flat white top; Mawenzi's crags on its right shoulder */
  const cx=O,top=y=>y,prof=x=>{const a=Math.abs(x);let y=a<26?45+Math.round(1.5*Math.sin(x*.23)):45+84*(1-Math.pow(1-Math.min(1,(a-26)/200),2.05));
    const q=x-88;if(q>-26&&q<30)y=Math.min(y,72+Math.abs(q)*.95+[0,3,1,4,2][(Math.abs(q)>>1)%5]-(Math.abs(q)<4?2:0));return y;};
  const L1=m('#8fa0d6','#e9b9a9',.42),L2=m('#8fa0d6','#c9a6e8',.35),L3=m('#7a90c2','#6a3aa0',.18);
  for(let x=-228;x<=228;x++){const y0=Math.round(prof(x));for(let y=y0;y<=132;y++){const a=x/(y-24),dn=clamp((y-50)/60,0,1),f=(svNoise(a*7+20,y*.035)*2-1)*1.5+Math.sin(a*11+svNoise(x*.05,y*.05)*5)*.5*(1-dn*.7);
    let k=f+(x+(svNoise(y*.09,4)-.5)*46+dn*8<0?.42:-.5);let c=k>.45?L1:k>-.6?L2:L3;const hz=(y-92+svNoise(x*.05,y*.1)*9)/42;if(hz>0)c=m(c,'#f7d3b5',Math.ceil(Math.min(1,hz)*4)/4*.62);
    const sn=60+8*Math.sin(a*14+1)+6*Math.sin(a*31)+(x>62?-34:0);if(y<sn)c=k>.1?'#fffdf7':k>-.75?m('#fffdf7','#c9a6e8',.3):m('#9fc4ef','#c9a6e8',.45);
    A.set(cx+x,y,c);}}
  /* hills in front, each row closer and warmer */
  const hills=(b,amp,fr,sd,c,hi)=>{for(let x=0;x<SV_FW;x++){const y=Math.round(b-amp*svNoise(x*fr,sd)-amp*.4*svNoise(x*fr*2.7,sd+5));for(let j=y;j<170;j++)A.set(x,j,j<y+1?hi:c);}};
  hills(126,20,.012,3,m('#8fa0d6','#f7d3b5',.36),m('#8fa0d6','#fde4d0',.6));hills(130,15,.019,9,m('#7a90c2','#e9b9a9',.36),m('#8fa0d6','#f7d3b5',.5));hills(134,9,.027,14,m('#b97a8c','#7a90c2',.42),m('#b97a8c','#f7d3b5',.45));
});}

/* ---------- the ground ---------- */
function svGround(){
  const M=SV_M,BW=SV_W+2*M,BH=SV_H-SV_HZ+M+8,c=document.createElement('canvas');c.width=BW;c.height=BH;c.oy=SV_HZ-8;const old=X,q=c.getContext('2d'),C=SVC,m=mix;
  const far=k=>['#f7d3b5',.5-.5*k];
  const cols={};const hz=(c0,y)=>{const k=clamp(Math.ceil((172-y)/10)/4,0,1);if(!k)return c0;const key=c0+k;return cols[key]||(cols[key]=m(c0,m('#f2d16b','#f7d3b5',.6),k*.62));};
  try{X=q;X.translate(M,-c.oy);
    for(let y=c.oy;y<c.oy+BH;y++){const sq=y<200?2.4-(y-132)/68*1.4:1;let run=null,x0=0;
      for(let x=-M;x<=SV_W+M;x++){let k=null;if(x<SV_W+M&&y>=SV_HZ-Math.round(2*svNoise(x*.03,2))){
          const n=svNoise(x*.018+3,y*.045*sq)+.32*svNoise(x*.07,y*.16*sq+9),pd=svPondD(x,y),w=pd<1.75?(1.75-pd)*.9:0;
          k=w>0&&n*.4+w>.86?C.ggd:w>0&&n*.4+w>.5?C.gg:n>1.06?C.gd:n<.33?C.gl:n<.46?C.gm:C.g;
          if(y>150){const d=svPathD(x,y)+(svNoise(x*.1,y*.16)-.5)*.26;if(d<1)k=d>.84?C.pd:d<.5&&svNoise(x*.09,y*.2+4)>.5?C.pl:C.p;}
          if(pd<1.24){const e=pd+(svNoise(x*.13,y*.2)-.5)*.12;if(e<1.19)k=e>1.09?m('#cf9670','#82b05a',.25):e>1.02?'#a06c48':k;}
          if(pd<1.02)k='#6b4430';
          if(pd<1)k=pd>.93?m('#9fc4ef','#f7d3b5',.45):pd>.72?m('#8fa0d6','#9fc4ef',.5):pd>.42?'#8fa0d6':m('#7a90c2','#8fa0d6',.4);
          if(pd<.9&&y<SV_POND.y-4){const s=svNoise(x*.05,y*.5);if(s>.62)k=m('#f7d3b5','#c9a6e8',.25);}
          k=hz(k,y);}
        if(k!==run){if(run)R(x0,y,x-x0,1,run);run=k;x0=x;}}}
    /* tiny far trees and a herd by the horizon */
    const T=(x,y,w,h,k)=>{const a=m(m('#4a7a32','#b97a8c',.42),'#f7d3b5',.3-k*.2),b=m(a,'#f2d16b',.4);R(x-(w>>1),y-h,w,2,a);R(x-(w>>1)+2,y-h-1,w-4,1,b);R(x-(w>>2),y-h+2,w>>1,1,a);R(x,y-h+2,1,h-2,m('#8a5a36','#b97a8c',.5));R(x-1,y-h+4,1,1,m('#8a5a36','#b97a8c',.5));};
    const r=rng(12);for(let i=0;i<46;i++){const x=Math.round(-M+i/46*BW+(r()-.5)*24),k=r();T(x,Math.round(137+k*13),Math.round(9+k*13),Math.round(6+k*8),k);}
    const gy=m('#9f9ca2','#b97a8c',.5);[[318,148],[328,149],[336,149],[700,146],[708,147],[90,150],[99,150]].forEach(([x,y])=>{R(x,y-4,6,3,gy);R(x+5,y-5,3,3,gy);R(x+8,y-3,1,3,gy);R(x+1,y-1,1,1,gy);R(x+4,y-1,1,1,gy);});
    /* long shadows, all on one sheet so they never add up */
    const sh=document.createElement('canvas');sh.width=BW;sh.height=BH;X=sh.getContext('2d');X.translate(M,-c.oy);
    SV_TREES.forEach(t=>svShadow('t'+t.s,svTreeCv(t),t.x,t.y));SV_ROCKS.forEach(o=>svShadow('r'+o.s,svRock(o),o.x,o.y));SV_ALOE.forEach(o=>svShadow('al'+o.f,svS('al'+o.f,()=>svAloeCv(o.f)),o.x,o.y));
    svShadow('mo',svS('mo',svMoundCv),SV_MOUND.x,SV_MOUND.y);SV_TENTS.forEach(o=>svShadow('te',svS('te',svTent),o.x,o.y));svShadow('tb',svS('tb',svTableCv),SV_TABLE.x,SV_TABLE.y);SV_LAMPS.forEach(o=>svShadow('la',svS('la',svLampCv),o.x,o.y));SV_CHAIRS.forEach(o=>svShadow('ch',svS('ch',svChairCv),o.x,o.y));
    X=q;X.globalAlpha=.26;X.drawImage(sh,-M,c.oy);X.globalAlpha=1;
    /* clumps of grass where the ground changes colour, none on paths, camp or water */
    const g=rng(77),done=[];for(let i=0;i<900&&done.length<120;i++){const x=Math.round(-M+g()*BW),y=Math.round(178+g()*(SV_H+M-190));const pd=svPondD(x,y),grp=svNoise(x*.02+8,y*.04);
      if(pd<1.3||svPathD(x,y)<1.35||svPathD(x+6,y)<1.3||svPathD(x-6,y)<1.3||grp<.52||SV_TENTS.some(o=>Math.abs(o.x-x)<62&&y>o.y-26&&y<o.y+8)||done.some(([a,b])=>Math.abs(a-x)<11&&Math.abs(b-y)<6))continue;done.push([x,y]);}
    done.sort((a,b)=>a[1]-b[1]).forEach(([x,y],i)=>{const k=svPondD(x,y)<1.7?1:0;X.drawImage(svS('g'+k+i%5,()=>svGrassCv(i%5+3,k)),x-11,y-15);});
  }finally{X=old;}
  return c;}
let svLay=null;
function svWorld(){if(svLay){try{if(svLay.gd.getContext('2d').getImageData(200,100,1,1).data[3])return svLay;}catch(e){}for(const k in svC)delete svC[k];}   /* iPhones may drop pictures: paint them again */
  return svLay={sky:svSky(),gd:svGround()};}

/* ---------- what is solid ---------- */
const svIn=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<1;
const SV_EXIT={x:425,y:SV_H};
function svHard(x,y,p){   /* p: how much wider than you (the jeep) */
  if(y>SV_H-3)return Math.abs(x-SV_EXIT.x)>13;
  if(x<14+p||x>SV_W-14-p||y<SV_TOP)return true;
  if(svPondD(x,y)<1.05+p*.004)return true;
  return SV_TREES.some(t=>t.k==='b'?svIn(x,y,t.x,t.y-5,37+p,10):svIn(x,y,t.x-3,t.y-2,8+p,4))
    ||SV_TENTS.some(o=>Math.abs(x-o.x)<49+p&&y>o.y-34&&y<o.y)||SV_ROCKS.some(o=>svIn(x,y,o.x,o.y-3,o.w*.48+p,5))||SV_ALOE.some(o=>svIn(x,y,o.x,o.y-2,8+p,4))
    ||svIn(x,y,SV_MOUND.x,SV_MOUND.y-3,14+p,6)||svIn(x,y,SV_FIRE.x,SV_FIRE.y-2,13+p,7)||svIn(x,y,SV_TABLE.x,SV_TABLE.y-2,14+p,4)||SV_LAMPS.some(o=>svIn(x,y,o.x,o.y-1,3+p,2))
    ||p>0&&SV_CHAIRS.some(o=>svIn(x,y,o.x,o.y,9+p,4));}
function svBlocked(x,y){const p=svRide?22:0;if(svHard(x,y,p)||!svRide&&svJeepIn(x,y))return true;
  return svBeasts().some(b=>b.rx&&svIn(x,y,b.x,b.y,b.rx+p*.7,6)&&!svIn(av.x,av.y,b.x,b.y,b.rx+p*.7,6));}

/* ---------- the animals: where they are follows from the clock, the same for everyone. way: [x, y, seconds there, head down] ---------- */
const SV_BEASTS=[
  {k:'elephant',n:'e1',sp:9,o:0,rx:26,hit:[34,52],way:[[628,258,34,1],[590,240,14,0],[628,258,46,1],[700,246,18,0]]},
  {k:'elephant',n:'e2',sp:8,o:31,rx:26,hit:[34,52],way:[[560,304,40,1],[528,322,16,0],[560,304,52,1]]},
  {k:'calf',n:'e3',sp:10,o:12,rx:14,hit:[20,30],way:[[668,250,28,1],[654,238,8,0],[696,238,12,0]]},
  {k:'giraffe',n:'g1',sp:9,o:5,rx:14,hit:[26,96],way:[[762,232,40,0],[838,226,30,0],[800,206,16,0]]},
  {k:'young',n:'g2',sp:8,o:50,rx:0,hit:[20,68],way:[[470,186,44,0],[320,184,24,0],[392,180,30,0]]},
  {k:'zebra',n:'z1',sp:10,o:0,rx:13,hit:[22,36],way:[[196,352,26,1],[150,372,20,1],[210,388,22,1]]},
  {k:'zebra',n:'z2',sp:9,o:17,rx:13,hit:[22,36],way:[[104,362,30,1],[126,400,16,0],[80,384,24,1]]},
  {k:'zebra',n:'z3',sp:9,o:44,rx:13,hit:[22,36],way:[[160,408,24,1],[212,420,20,1],[170,428,14,0]]},
  {k:'gazelle',n:'a1',sp:16,o:3,rx:8,hit:[15,34],way:[[500,392,20,1],[548,378,16,0],[528,414,24,1]]},
  {k:'gazelle',n:'a2',sp:15,o:26,rx:8,hit:[15,34],way:[[700,376,22,1],[760,390,18,1],[720,412,16,0]]},
  {k:'gazelle',n:'a3',sp:16,o:39,rx:8,hit:[15,34],way:[[790,404,26,1],[738,370,14,0],[822,382,20,1]]},
  {k:'flamingo',n:'f1',sp:3,o:0,rx:0,hit:[10,28],way:[[716,308,18,1],[728,302,14,0]]},
  {k:'flamingo',n:'f2',sp:3,o:9,rx:0,hit:[10,28],way:[[736,314,16,0],[728,318,20,1]]},
  {k:'flamingo',n:'f3',sp:3,o:21,rx:0,hit:[10,28],way:[[700,318,22,1],[708,322,12,0]]}];
SV_BEASTS.forEach(b=>{let T=0;b.leg=b.way.map(([x,y,w,m],i)=>{const n=b.way[(i+1)%b.way.length],d=Math.hypot(n[0]-x,n[1]-y)/b.sp,l={x,y,w,m,nx:n[0],ny:n[1],d,t0:T};T+=w+d;return l;});b.T=T;});
let svBAt=0,svBL=[],svStill=null;
function svBeasts(){const now=svStill!==null?svStill:Date.now()/1000;if(now===svBAt)return svBL;svBAt=now;
  return svBL=SV_BEASTS.map(b=>{const u=(now+b.o*3)%b.T,i=b.leg.findIndex(l=>u<l.t0+l.w+l.d),l=b.leg[i<0?0:i],q=u-l.t0,prev=b.leg[(b.leg.indexOf(l)+b.leg.length-1)%b.leg.length];
    if(q>=l.w){const k=(q-l.w)/l.d;return {b,k:b.k,x:Math.round(l.x+(l.nx-l.x)*k),y:Math.round(l.y+(l.ny-l.y)*k),dir:l.nx>=l.x?1:-1,ph:1+Math.floor(q*(b.sp>12?6:3.2))%4,m:0,rx:b.rx,hit:b.hit};}
    const near=b.k!=='flamingo'&&Math.hypot(av.x-l.x,av.y-l.y)<42;   /* it looks up when you come close */
    const wet=b.k==='elephant'||b.k==='calf';
    return {b,k:b.k,x:l.x,y:l.y,dir:wet&&l.m?(l.x<SV_POND.x-30?1:-1):l.x>=prev.x?1:-1,ph:0,m:l.m&&!near&&(q%9)<6.4?1:0,rx:b.rx,hit:b.hit};});}

/* ---------- photos: tap an animal, you walk up to a polite distance and take a picture; it slides out over your head ---------- */
const SV_SAY={elephant:'An elephant!\nIt drinks a bathtub\nof water a day',calf:'A baby elephant!\nStill learning to\nuse its trunk',giraffe:'A giraffe!\nSeven neck bones,\njust like you',young:'A young giraffe!\nIt stood up an hour\nafter it was born',
  zebra:'A zebra!\nNo two have the\nsame stripes',gazelle:'A gazelle!\nFaster than a car\nin town',flamingo:'A flamingo!\nPink from all the\nshrimp it eats'};
const SV_CROP={elephant:[41,3],calf:[12,-2],giraffe:[31,0],young:[17,0],zebra:[17,-3],gazelle:[7,-1],flamingo:[-4,-1]};   /* which part of the animal fills the picture */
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
const SV_PARK={x:330,y:392,dir:1};
let svJeep=Object.assign({},SV_PARK),svRide=false,svSeat=null;
const svTaken=()=>livePeers().filter(p=>p.scene==='house'&&p.hr===7&&p.sv);
const svJeepBusy=()=>svTaken().some(p=>p.sv>4);
const svJeepIn=(x,y)=>!svJeepBusy()&&svIn(x,y,svJeep.x,svJeep.y-3,36,7);
function svJeepGo(){if(svJeepBusy())return;const p=[[0,9],[0,-13],[-44,2],[44,2]].map(([a,b])=>[svJeep.x+a,svJeep.y+b]).find(([x,y])=>!svBlocked(x,y));if(p)svGo(p[0],p[1],()=>{
  if(svJeepBusy())return;svRide=true;av.target=null;av.run=false;av.x=svJeep.x;av.y=svJeep.y;av.dir=svJeep.dir;lastPres='';try{Sfx.putt();}catch(e){}buzz('double');});}
function svJeepOut(){if(!svRide)return;svRide=false;svJeep={x:Math.round(av.x),y:Math.round(av.y),dir:av.dir<0?-1:1};av.target=null;av.vx=av.vy=0;lastPres='';
  const p=[[0,9],[0,-13],[-44,2],[44,2],[0,20]].map(([a,b])=>[svJeep.x+a,svJeep.y+b]).find(([x,y])=>!svBlocked(x,y));if(p){av.x=p[0];av.y=p[1];}try{Sfx.hop(.3);}catch(e){}}
function svSitGo(i){const c=SV_CHAIRS[i];if(svTaken().some(p=>p.sv===i+1)){i=SV_CHAIRS.findIndex((q,j)=>!svTaken().some(p=>p.sv===j+1));if(i<0)return;}
  const o=SV_CHAIRS[i];svGo(o.x,o.y+4,()=>{svSeat=i;av.x=o.x;av.y=o.y+4;av.target=null;av.back=false;lastPres='';try{Sfx.sit(.5);}catch(e){}});}

/* ---------- coming, going, tapping ---------- */
function svGo(x,y,cb,walk){wdGo(x,y,cb,walk,{w:SV_W,h:SV_H,blk:svBlocked});}
let svCam=null;
function enterSafari(){if(scene!=='house')enterHouse();
  hroom=7;kSeat=null;napping=false;deskSit=false;tLie=false;av.kh=0;svRide=false;svSeat=null;svPhoto=null;svJeep=Object.assign({},SV_PARK);
  svWorld();av.x=422;av.y=388;av.back=true;av.target={x:417,y:352};lastPres='';camR=-1;svCam=null;setPrompt(null);resize();}
function exitSafari(){svRide=false;svSeat=null;svPhoto=null;av.kh=0;exitHouse();}
/* the view: the whole height on a phone and on most computers; it follows you sideways */
function safariOrigin(){const top=Math.ceil((56+SAT)/S),bot=cafeDesk()?0:Math.ceil((112+SAB)/S);if(!svCam)svCam={x:av.x,y:av.y};   /* a computer keeps no strip free below: more mountain */
  RX=W>=SV_W?Math.floor((W-SV_W)/2):clamp(Math.round(W/2)-camRound(svCam.x,av.x,'sx'),W-SV_W,0);
  RY=SV_H<=H-bot?Math.min(top,H-bot-SV_H):SV_H<=H?0:clamp(Math.round(top+(H-top-bot)*.74)-camRound(svCam.y,av.y,'sy'),H-bot-SV_H,0);}
const SV_OBJ=[
  {x:SV_EXIT.x,y:SV_H-12,label:'Back to the garden',act:()=>{av.target={x:SV_EXIT.x,y:SV_H+4};},box:[SV_EXIT.x-14,SV_H-24,SV_EXIT.x+14,SV_H]},
  {jeep:1,get x(){return svJeep.x;},get y(){return svJeep.y+9;},label:'Drive the jeep',act:()=>svJeepGo(),get box(){return svRide||svJeepBusy()?[-99,-99,-98,-98]:[svJeep.x-38,svJeep.y-46,svJeep.x+38,svJeep.y+2];}},
  ...SV_CHAIRS.map((c,i)=>({x:c.x,y:c.y+4,seat:i,label:'Sit by the fire',act:()=>svSitGo(i),box:[c.x-10,c.y-21,c.x+10,c.y+2]}))];
function svBeastAt(lx,ly){return svBeasts().filter(b=>Math.abs(lx-b.x)<b.hit[0]+3&&ly>b.y-b.hit[1]-3&&ly<b.y+4).sort((p,q)=>q.y-p.y)[0];}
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
  if(svRide&&av.moving)buzzRide('trac');
  houseNear=null;let bd=1e9;if(!svRide&&svSeat===null)for(const o of SV_OBJ){if(o.jeep&&svJeepBusy())continue;const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<20&&d<bd){bd=d;houseNear=o;}}
  if(houseNear)setPrompt(houseNear.label,houseNear===SV_OBJ[0]?'↓':'E');else setPrompt(null);
  if(!svCam)svCam={x:av.x,y:av.y};else{const k=Math.min(1,dt*5);svCam.x+=(av.x-svCam.x)*k;svCam.y+=(av.y-svCam.y)*k;}}

/* ---------- drawing ---------- */
function svPut(cv,x,y){X.drawImage(cv,Math.round(x)-(cv.width>>1),Math.round(y)-cv.height+1);}
function svShadeUnder(key,cv,x,y){X.globalAlpha=.24;svShadow(key,cv,Math.round(x),Math.round(y));X.globalAlpha=1;}
function svDrawJeep(x,y,dir,o){const l=dir<0,f=(k,n)=>svS(k+(l?'l':'r'),()=>l?svFlip(svJeepCv(n)):svJeepCv(n)),b=o&&o.go?Math.floor((x+y)/7)&1:0,bk=f('jb',0),fr=f('jf',1);
  svShadeUnder('jeep'+(l?1:0),fr,x,y);svPut(bk,x,y-b);
  if(o){X.save();X.beginPath();X.rect(Math.round(x)-40,Math.round(y)-46,80,24);X.clip();drawAvatar(X,x+(l?-2:2),y-14-b,o.look,{sit:true,ride:true,shadow:false,blink:o.blink,t:o.t});X.restore();}
  svPut(fr,x,y-b);}
/* the camp fire: a ring of stones, logs, flames in three steps of colour */
const svRing=()=>svPix(34,16,SVC.brn,A=>{for(let i=0;i<11;i++){const a=i/11*Math.PI*2;A.ell(17+Math.cos(a)*13,8+Math.sin(a)*5,2.9,2.4,SVC.rock,{ol:SVC.rock[0]});}A.ell(17,8,10,3.4,['#4a3830']);A.limb(11,10,1.4,23,6,1.4,SVC.wood,{ol:SVC.brn});A.limb(11,6,1.4,23,10,1.4,SVC.wood,{ol:SVC.brn});});
function svFlames(t){const {x,y}=SV_FIRE;[['#d9483b',9,21],['#f2a03a',6,15],['#ffd23f',4,9],['#fffdf7',1.6,4]].forEach(([c,w,h],i)=>{const hh=h+Math.sin(t*7+i)*1.6;for(let j=0;j<hh;j++){const k=j/hh,ww=w*Math.pow(1-k,.7)*(j<3?.8:1),dx=Math.sin(t*6+j*.42+i*.5)*k*2.2;R(Math.round(x+dx-ww),Math.round(y-5-j),Math.max(1,Math.round(ww*2)),1,c);}});
  for(let i=0;i<4;i++){const k=(t*.22+i/4)%1,sx=x+Math.sin(t+i*2)*3+k*10,n=k<.2?2:k<.6?4:k<.85?3:2;R(Math.round(sx),Math.round(y-26-k*46),n,n-1,mix('#f6ead2','#c9a6e8',.25));}}
const SV_REEDS=[[588,300,1],[598,280,2],[736,274,3],[770,300,1],[764,318,2],[716,340,3],[650,342,1],[632,338,2]];
const svFx=()=>{const cx=W>=SV_W?SV_W/2:W/2-RX;return Math.round((cx-SV_W/2)*.72);};
function renderSafari(t){
  const inS=livePeers().filter(p=>p.scene==='house'&&p.hr===7),L=svWorld(),blink=(t%4)<.12;roomOrigin();
  setTimeout(()=>placeTags(inS.map(p=>p.sv>4?Object.assign({},p,{y:p.y-18}):p),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle=mix('#8fa0d6','#c9a6e8',.55);g.fillRect(0,0,W,H);g.save();g.translate(RX,RY);
  const fx=SV_FX+svFx();g.drawImage(L.sky,fx-SV_FW/2,0);
  /* balloons drift by, a flock crosses the sky */
  [[-62,58,0,1.1],[122,34,1,.8],[-190,30,2,.95],[300,66,0,.7],[-420,50,1,.9]].forEach(([x,y,k,v],i)=>{const bx=((x+t*v+750)%1500+1500)%1500-750;g.drawImage(svS('bl'+k,()=>svBalloonCv(k)),Math.round(fx+bx),Math.round(y+Math.sin(t*.35+i*2)*2));});
  {const bx=fx-420+((t*9)%900),by=26+Math.sin(t*.2)*5;for(let i=-3;i<=3;i++){const u=Math.floor(t*4+Math.abs(i)*.7)%2,x=Math.round(bx-Math.abs(i)*7),y=Math.round(by+i*3.4),c=mix('#6a3aa0','#4a3830',.6);R(x-2,y-(u?1:0),2,1,c);R(x,y,1,1,c);R(x+1,y-(u?1:0),2,1,c);}}
  g.drawImage(L.gd,-SV_M,L.gd.oy);
  /* the evening light wanders over the water */
  for(let i=0;i<16;i++){const a=svHash(i,3),x=SV_POND.x-70+a*140,y=SV_POND.y-22+svHash(i,8)*46,k=Math.sin(t*.9+i*1.9);if(k<.1||svPondD(x,y)>.84)continue;const n=k>.7?7:4;R(Math.round(x-n/2+Math.sin(t*.5+i)*2),Math.round(y),n,1,i%3?'#f7d3b5':'#fffdf7');}
  const x0=-RX-90,x1=-RX+W+90,vis=x=>x>x0&&x<x1,list=[],add=(y,d)=>list.push({y,d});
  SV_TREES.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svTreeCv(o),o.x,o.y)));SV_ROCKS.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svRock(o),o.x,o.y)));
  SV_ALOE.forEach(o=>vis(o.x)&&add(o.y,()=>svPut(svS('al'+o.f),o.x,o.y)));SV_TENTS.forEach(o=>vis(o.x)&&add(o.y-1,()=>svPut(svS('te'),o.x,o.y)));SV_LAMPS.forEach(o=>add(o.y,()=>svPut(svS('la'),o.x,o.y)));
  SV_CHAIRS.forEach(o=>add(o.y,()=>svPut(svS('ch'),o.x,o.y)));add(SV_MOUND.y,()=>svPut(svS('mo'),SV_MOUND.x,SV_MOUND.y));add(SV_TABLE.y,()=>svPut(svS('tb'),SV_TABLE.x,SV_TABLE.y));
  SV_REEDS.forEach(([x,y,s])=>vis(x)&&add(y,()=>svPut(svS('re'+s,()=>svReedCv(s)),x,y)));
  add(SV_FIRE.y+1,()=>{svPut(svS('fi',svRing),SV_FIRE.x,SV_FIRE.y+5);svFlames(t);});
  svBeasts().forEach(b=>vis(b.x)&&add(b.y,()=>{const cv=svAniCv(b.k,b.ph,b.m,b.dir);if(b.k==='flamingo'){R(b.x-4,b.y+1,9,1,'#9fc4ef');}else svShadeUnder(b.k+b.ph+b.m+b.dir,cv,b.x,b.y);svPut(cv,b.x,b.y);}));
  const who=(p,x,y,look,o)=>{if(p>4)add(y,()=>svDrawJeep(x,y,p===6?-1:1,Object.assign({look},o)));else if(p>0)add(y,()=>drawAvatar(g,x,y-5,look,Object.assign({sit:true,ride:true,shadow:false},o)));};
  if(!svRide&&!svJeepBusy())add(svJeep.y,()=>svDrawJeep(svJeep.x,svJeep.y,svJeep.dir));
  if(svRide)who(av.dir<0?6:5,av.x,av.y,me().look,{blink,t,go:av.moving});else if(svSeat!==null)who(svSeat+1,av.x,av.y,me().look,{blink,t});
  else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;add(av.y,()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),me().look,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn}));}
  inS.forEach(p=>{if(p.sv)who(p.sv,p.x,p.y,p.look,{blink,t,go:p.moving});else add(p.y,()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,back:p.back,blink,t}));});
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  /* dust in the light: a few slow motes low over the grass */
  for(let i=0;i<9;i++){const x=((i*113+t*5)%(W+40))-20-RX,y=210+svHash(i,5)*190+Math.sin(t*.7+i)*5;if(Math.sin(t*.8+i*2.3)>.1)R(Math.round(x),Math.round(y),1,1,'#fffdf7');}
  if(svPhoto){const a=(performance.now()-svPhoto.at)/1000,k=Math.min(1,a/.35),cv=svPolaroid(svPhoto.k),x=Math.round(av.x)-18,y=Math.round(av.y)-31;
    if(a<.12){R(x+9,y+12,18,18,'#fffdf7');R(x+4,y+18,28,6,'#fffdf7');R(x+15,y+7,6,28,'#fffdf7');}
    else{const h=Math.max(1,Math.round(40*(1-(1-k)*(1-k))));g.drawImage(cv,0,0,36,h,x,y-h,36,h);}}
  g.restore();}

/* tests and pictures: where you are, stand somewhere, stop the animals' clock */
window.__safari=()=>({room:scene==='house'&&hroom===7,ride:svRide,seat:svSeat,photo:svPhoto&&svPhoto.k,jeep:svJeep,view:{rx:RX,ry:RY,w:W,h:H},beasts:svBeasts().map(b=>({n:b.b.n,k:b.k,x:b.x,y:b.y}))});
window.__safariAt=(x,y)=>{av.x=x;av.y=y;av.target=null;svSeat=null;svCam=null;return !svBlocked(x,y);};
window.__safariStill=s=>{svStill=s;};
window.__safariSpot=k=>{const sc=(x,y)=>[(RX+x)*S,(RY+y)*S];if(k==='jeep')return sc(svRide?av.x:svJeep.x,(svRide?av.y:svJeep.y)-14);if(k==='chair')return sc(SV_CHAIRS[1].x,SV_CHAIRS[1].y-14);if(k==='exit')return sc(SV_EXIT.x,SV_H-10);
  const b=svBeasts().find(q=>q.b.n===k);return b?sc(b.x,b.y-b.hit[1]*.45):null;};
/* every stop of every animal is on free ground */
window.__safariOpen=()=>SV_BEASTS.filter(b=>b.k!=='flamingo').flatMap(b=>b.way.filter(([x,y])=>svHard(x,y,0)).map(([x,y])=>[b.n,x,y]));
