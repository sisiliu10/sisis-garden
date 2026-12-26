/* ---------- the forest's ground: path, stream, bridge, shade (Sisi, 26 Dec 2026: banks too geometric, planks and path too even,
   things looked glued on). Everything here is painted once into the baked layer (wdBake), pixel by pixel from a map of
   distances with a slow wobble on top, so no edge repeats. ---------- */
const wdHsh=(x,y,s)=>{const v=Math.sin(x*127.1+y*311.7+s*74.7)*43758.5453;return v-Math.floor(v);};
// a slow wobble between 0 and 1
function wdVn(x,y,s){const a=Math.floor(x),b=Math.floor(y),u=x-a,v=y-b,e=u*u*(3-2*u),f=v*v*(3-2*v),p=wdHsh(a,b,s),q=wdHsh(a+1,b,s),m=wdHsh(a,b+1,s),n=wdHsh(a+1,b+1,s);return p+(q-p)*e+(m-p)*f+(p-q-m+n)*e*f;}
// for every pixel near a line of points {x,y,hw}: how far to its edge (below 0: inside), and which point is next to it
function wdField(P,x0,y0,w,h,pad){const D=new Float32Array(w*h).fill(99),I=new Int16Array(w*h);
  P.forEach((p,i)=>{const n=Math.ceil(p.hw+pad);for(let y=Math.max(0,Math.round(p.y)-y0-n),y1=Math.min(h-1,Math.round(p.y)-y0+n);y<=y1;y++)for(let x=Math.max(0,Math.round(p.x)-x0-n),x1=Math.min(w-1,Math.round(p.x)-x0+n);x<=x1;x++){
    const d=Math.hypot(x+x0-p.x,y+y0-p.y)-p.hw,k=y*w+x;if(d<D[k]){D[k]=d;I[k]=i;}}});
  return {D,I,x0,y0,w,h};}
// paints what col(x,y) says, neighbours of one colour in one stroke
function wdRuns(x0,y0,w,h,col){for(let y=y0;y<y0+h;y++){let s=x0,c=null;for(let x=x0;x<=x0+w;x++){const n=x<x0+w?col(x,y):null;if(n===c)continue;if(c)R(s,y,x-s,1,c);s=x;c=n;}}}
const wdBlades=(x,y,n,r)=>{for(let i=0;i<n;i++){const a=x+i*2-n+Math.floor(r()*2),h=2+Math.floor(r()*3);R(a,y-h,1,h,i%2?'#5f9a50':'#3c8a3a');if(h>3)R(a+(i%2?1:-1),y-h,1,1,i%2?'#84bc52':'#5f9a50');}};
// a flat stone that lies in the ground: earth round it, light from the top left, grass at its foot
function wdSlab(x,y,w,r){x=Math.round(x);y=Math.round(y);const d=Math.floor(r()*2);
  wdFoot(x+1,y+2,w+2,4);ell(x,y+1,w,3,'#2a2430');ell(x,y,w-1,2,'#7a7480');ell(x-1,y,w-2,1+d,'#9f9ca2');R(x-w+3,y-1,w-1,1,'#cfd6da');if(w>5)R(x+1,y+d,2,1,'#7a7480');
  R(x+w-3,y-1,2,1,'#5f9a50');wdBlades(x-w+2,y+4,2,r);if(r()<.6)wdBlades(x+w-1,y+4,2,r);}
/* the path: wide and trodden here, narrow there; a lip in the shade on its upper left side, worn light in the middle */
function wdPaintPaths(L){const P=[];L.forEach(([A,hw,seed,thin])=>{let n=0;for(let i=1;i<A.length;i++){const [ax,ay]=A[i-1],[bx,by]=A[i],l=Math.max(1,Math.round(Math.hypot(bx-ax,by-ay)));
      for(let k=0;k<l;k++,n++){const end=thin?Math.min(1,.35+(A.length-1-i+1-k/l)/9):1;P.push({x:ax+(bx-ax)*k/l,y:ay+(by-ay)*k/l,hw:hw*(.84+.5*wdVn(n/27,seed,5))*end});}}});
  const F=wdField(P,0,100,WD_W,WD_H+WD_M-100,7),{D,w,h}=F,M=new Uint8Array(w*h),at=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&M[y*w+x];
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const e=D[y*w+x];if(e<6&&e+(wdVn(x/10,y/7,1)-.5)*4.5+(wdVn(x/3,y/2.4,2)-.5)*2.6<0)M[y*w+x]=1;}
  const worn=mix('#a06c48','#bc966c',.5),dark=mix('#a06c48','#8a5a36',.5);
  wdRuns(0,100,w,h,(x,yy)=>{const y=yy-100,k=y*w+x;if(!M[k]){return at(x,y-1)&&!at(x,y+1)&&wdVn(x/3,y,3)>.45?'#3c8a3a':null;}
    if(!at(x,y-1)||!at(x-1,y))return '#6b4430';
    if(!at(x,y-2)&&wdVn(x/4,y/3,4)>.4)return '#8a5a36';
    const e=D[k],v=wdVn(x/8,y/3.2,6),u=wdVn(x/2.6,y/1.6,7);
    if(e<-2&&v>.66)return u>.8?'#bc966c':worn;
    if(v<.2)return u>.7?'#8a5a36':dark;
    return u>.9?'#8a5a36':u<.07?worn:'#a06c48';});
  const r=rng(612);   // pebbles in twos and threes along the edge, grass that leans in from below
  for(let i=20;i<P.length;i+=31+Math.floor(r()*46)){const p=P[i],s=r()<.5?-1:1,x=Math.round(p.x+s*(p.hw-1)),y=Math.round(p.y);if(y<110||wdOnBridge(x,y,9)||wdStreamD(x,y)<3)continue;
    for(let k=0;k<1+Math.floor(r()*3);k++){const a=x+k*4*-s,b=y+[0,3,-2][k],q=k?2:3;R(a-1,b,q+2,2,'#4a3830');R(a,b-1,q,2,'#9f9ca2');R(a,b-1,q-1,1,'#cfd6da');}}
  for(let i=8;i<P.length;i+=9+Math.floor(r()*20)){const p=P[i],s=r()<.5?-1:1,x=Math.round(p.x+s*(p.hw+1)),y=Math.round(p.y);if(y<110||wdOnBridge(x,y,8)||wdStreamD(x,y)<3)continue;wdBlades(x,y+2,2+Math.floor(r()*3),r);}}
const WD_SRC=62;   // you see the stream from here on: it comes out from behind the giant's trunk, no cut-off bits left of it
/* the stream: bays and tongues instead of two parallel lines. The far bank shows its earth, the near one is grass right up to the
   water, here and there a little beach; shallow water at the edge, dark pools in the middle */
function wdPaintStream(){const x0=-50,y0=300,w=WD_W+100,h=260,P=wdStr().filter(p=>p.x>x0-30&&p.x<x0+w+30),F=wdField(P,x0,y0,w,h,13),{D,I}=F,E=new Float32Array(w*h),r=rng(911);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const k=y*w+x,d=D[k];E[k]=d>=99?99:Math.min(d+3.5,Math.max(d-1,d+(wdVn(x/13,y/11,21)-.42)*7+(wdVn(x/4,y/3.4,22)-.5)*2.4));}
  const e=(x,y)=>x<0||y<0||x>=w||y>=h?99:E[y*w+x],deep=mix('#2f7590','#10241a',.2),wet=mix('#2f7590','#10241a',.42);
  wdRuns(x0,y0,w,h,(X1,Y1)=>{const x=X1-x0,y=Y1-y0,k=y*w+x,d=E[k];if(d>12||X1<WD_SRC-4+wdVn(Y1/4,1,31)*6)return null;
    const p=P[I[k]],side=(X1-p.x)*p.nx+(Y1-p.y)*p.ny>0?1:0,sand=(wdVn(I[k]/19,side*9,24)-.56)*20;   // how wide the beach is here
    if(d>=0){if(d<sand)return d<1.2?'#a06c48':d<sand-1.4||wdVn(x/3,y/3,25)>.5?(wdVn(x/2.5,y/1.5,26)>.78?'#c69f72':'#dab78c'):null;
      if(e(x,y-1)<0)return '#6f9f4a';   // the near bank catches the light
      if(e(x,y+1)<0||e(x+1,y)<0||e(x-1,y)<0)return '#1f5a2e';
      return d<3&&wdVn(x/5,y/4,27)>.6?'#3c8a3a':null;}
    if(sand<1){let up=0;while(up<5&&e(x,y-1-up)<0)up++;const t=wdVn(x/5,3,28)>.45?3:2;   // the earth under the far bank
      if(up<t)return up===0?'#8a5a36':up===1?'#6b4430':'#4a3830';if(up===t)return wet;
      if(e(x-1,y)>=0||e(x+1,y)>=0)return '#6b4430';}
    const q=-d+(wdVn(x/6,y/4,29)-.5)*3.2+(sand>1?-1.5:0);
    return q<1.2?'#52a3b4':q<3.6?'#4796a8':q<8.2||wdVn(x/12,y/8,30)<.45?'#2f7590':deep;});
  const S=P.filter(p=>p.x>4&&p.x<WD_W-4),away=(x,y,n)=>!wdOnBridge(x,y,n)&&(Math.abs(y-WD_VG)>14||Math.abs(x-WD_PV.x)>40);
  // broken lines of light along the current
  for(let i=0;i<46;i++){const p=S[Math.floor(r()*S.length)],o=(r()-.5)*1.3*(p.hw-3),n=2+Math.floor(r()*5);R(Math.round(p.x+p.nx*o)-1,Math.round(p.y+p.ny*o),n,1,i%4?'#4796a8':'#52a3b4');}
  // stones in the water, each with its shade, a wet foot and a little foam where the current meets it
  [[.13,-.2,5],[.17,.25,3],[.44,-.5,4],[.47,-.25,3],[.63,.3,6],[.66,.05,3],[.3,-.3,3]].forEach(([k,o,a])=>{const p=S[Math.floor(k*S.length)],x=Math.round(p.x+p.nx*o*p.hw),y=Math.round(p.y+p.ny*o*p.hw);if(!away(x,y,8))return;const b=Math.max(2,a>>1);
    ell(x+1,y+2,a+2,b,wet);ell(x,y,a+1,b+1,'#2a2430');ell(x,y,a,b,'#7a7480');ell(x-1,y-1,a-1,b-1,'#9f9ca2');R(x-a+2,y-b,a,1,'#cfd6da');if(a>4)R(x-1,y-b,3,1,'#5f9a50');
    R(x-a-2,y+1,2,1,'#a8e0da');R(x-a-1,y+b+1,a,1,'#a8e0da');R(x+a+1,y+b,3,1,'#52a3b4');});
  // reeds stand together in a few places, lily pads in the quiet water beside them
  [[.08,1,5],[.36,1,6],[.56,1,7],[.74,-1,4],[.97,1,4]].forEach(([k,s,n])=>{const p=S[Math.floor(k*(S.length-1))];
    for(let i=0;i<n;i++){const o=s*(p.hw-1+Math.floor(r()*3)),x=Math.round(p.x+p.nx*o)+i*2-n,y=Math.round(p.y+p.ny*o)+Math.floor(r()*4);if(!away(x,y,6))continue;const hh=7+Math.floor(r()*7);
      R(x,y-hh,1,hh,i%2?'#4f9e43':'#2f7a3a');if(i%3===1){R(x-1,y-hh-4,3,5,'#2a2430');R(x,y-hh-4,1,4,'#8a5a36');}else R(x+(i%2?1:-1),y-hh-1,1,2,'#5f9a50');}});
  [[.4,.42],[.425,.6],[.52,.5]].forEach(([k,o],i)=>{const p=S[Math.floor(k*S.length)],x=Math.round(p.x+p.nx*o*p.hw),y=Math.round(p.y+p.ny*o*p.hw),a=i===1?3:4;if(!away(x,y,8))return;
    ell(x,y+1,a+1,2,wet);ell(x,y,a,2,'#2f7a3a');ell(x-1,y,a-1,1,'#4f9e43');R(x,y,a,1,'#2f7a3a');R(x-a+1,y-1,2,1,'#84bc52');if(i===0){R(x-1,y-4,3,3,'#eba3bb');R(x-2,y-3,5,1,'#f4a7b9');R(x,y-3,1,1,'#ffd23f');}});}
/* the log bridge: no two planks the same (width, wood, how far they stick out), one mended with new wood, one cracked,
   ropes between worn posts, its shade on the water */
function wdPaintBridge(){const {x,y,hw,l}=WD_BR,r=rng(77),K='#2a2430',W=[['#6b4430','#8a5a36','#bc966c'],['#5a3420','#8a5a36','#a06c48'],['#6b4430','#a06c48','#cf9670'],['#8a5a36','#c69f72','#dab78c']];
  X.globalAlpha=.34;R(x-hw+1,y-l+7,2*hw+6,2*l-8,'#10241a');X.globalAlpha=1;
  R(x-hw-1,y-l+3,4,2*l-5,K);R(x-hw,y-l+3,2,2*l-6,'#5a3420');R(x+hw-3,y-l+3,4,2*l-5,K);R(x+hw-2,y-l+3,2,2*l-6,'#5a3420');   // two trunks carry it
  const H=[5,4,6,4,3,5,4,6,3,5],T=[0,2,1,0,1,3,0,1,2,0],A=[0,-1,1,-2,0,1,-1,0,-1,1],B=[1,0,-1,1,0,2,0,1,-1,0];let yy=y-l-1;
  H.forEach((h,i)=>{const [d,m,q]=W[T[i]],a=x-hw-1+A[i],w=2*hw+2+B[i]-A[i];
    R(a,yy,w,h+1,K);R(a+1,yy,w-2,h,m);R(a+1,yy,w-2,1,q);R(a+1,yy+h-1,w-2,1,d);R(a+1,yy,1,h-1,q);R(a+w-2,yy+1,1,h-1,d);
    for(let k=0;k<2;k++){const g0=a+4+Math.floor(r()*(w-12));if(h>3)R(g0,yy+1+(k&1?1:0),3+Math.floor(r()*5),1,d);}
    if(i===2){R(a+w-8,yy+1,3,3,d);R(a+w-7,yy+2,1,1,K);}   // a knot
    if(i===3){R(a+7,yy+1,1,2,K);R(a+8,yy+2,3,1,K);}   // the cracked one
    if(i===5){R(a+3,yy+2,1,1,K);R(a+w-4,yy+2,1,1,K);}   // new wood, two nails
    if(i===7){R(a+1,yy,7,1,'#84bc52');R(a+1,yy+1,5,2,'#5f9a50');R(a+2,yy+3,2,1,'#5f9a50');}if(i===1){R(a+w-6,yy,5,1,'#5f9a50');R(a+w-4,yy+1,3,1,'#5f9a50');}   // moss
    yy+=h;});
  const post=(px,py,h,ms)=>{X.globalAlpha=.25;ell(px+3,py+1,4,1,'#10241a');X.globalAlpha=1;R(px-3,py-h,6,h+1,K);R(px-2,py-h-1,4,1,K);R(px-2,py-h+1,4,h-1,'#8a5a36');R(px-2,py-h+1,1,h-1,'#bc966c');R(px+1,py-h+2,1,h-2,'#5a3420');R(px-2,py-h,4,2,'#dab78c');R(px-1,py-h+1,2,1,'#bc966c');
      R(px-3,py-h+4,6,1,'#d9c4a3');R(px-3,py-h+5,6,1,'#5a3420');if(ms){R(px-2,py-1,3,2,'#5f9a50');R(px-2,py-2,1,1,'#84bc52');}},
    rope=(px,a,b,s)=>{for(let j=a;j<=b;j++){const o=Math.round(Math.sin((j-a)/(b-a)*Math.PI)*2)*s;R(px+o-1,j,3,1,K);}for(let j=a;j<=b;j++){const o=Math.round(Math.sin((j-a)/(b-a)*Math.PI)*2)*s;R(px+o,j,1,1,j%3?'#d9c4a3':'#bc966c');}};
  const xl=x-hw-2,xr=x+hw+2;[[xl,-1],[xr,1]].forEach(([px,s])=>{rope(px,y-l-3,y-4,s);rope(px,y-3,y+l-6,s);});
  post(xl,y-l+3,11,0);post(xr,y-l+2,10,1);post(xl,y+1,9,0);post(xr,y+2,9,0);post(xl,y+l+1,11,1);post(xr,y+l+2,12,0);
  wdBlades(xl-2,y+l+3,3,r);wdBlades(xr+3,y+l+4,4,r);wdBlades(xl-3,y-l+5,3,r);}
/* one shade for all crowns together, so they never add up: it falls to the lower right, away from the light */
function wdPaintShade(){const cv=document.createElement('canvas');cv.width=WD_W;cv.height=WD_H;const c=cv.getContext('2d'),E=(x,y,rx,ry)=>{for(let j=-ry;j<=ry;j++){const n=Math.round(rx*Math.sqrt(Math.max(0,1-j*j/((ry+.5)*(ry+.5))))+(wdVn(j/2.2,x,41)-.5)*5),m=Math.round(rx*Math.sqrt(Math.max(0,1-j*j/((ry+.5)*(ry+.5))))+(wdVn(j/2.2,x,42)-.5)*5);c.fillRect(Math.round(x)-n,Math.round(y)+j,n+m+1,1);}};
  c.fillStyle='#10241a';wdWorld().T.forEach(t=>{const a=t.k==='pine'?15:WD_KIND[t.k].hw(t.h)*(t.k==='giant'?1.35:.95),b=Math.max(3,Math.round(a*.27));E(t.x+a*.22,t.y+b*.35,Math.round(a),b);});
  X.globalAlpha=.24;X.drawImage(cv,0,0);X.globalAlpha=1;}
// under every single thing: dark where it touches the ground, softer to the lower right
function wdFoot(x,y,rx,ry){X.globalAlpha=.16;ell(x+Math.max(1,Math.round(rx*.2)),y+1,rx,ry,'#10241a');X.globalAlpha=.3;ell(x,y,Math.max(1,Math.round(rx*.8)),Math.max(1,ry-1),'#10241a');X.globalAlpha=1;}
// trodden earth where the smithy will stand (10-smith.js), with a ragged rim like the path
function wdPlotCv(){return wdPaint(70,34,c=>{const o=X;X=c;try{const inn=(x,y)=>Math.hypot((x-35)/31,(y-16)/12.5)+(wdVn(x/7,y/5,61)-.5)*.3+(wdVn(x/2.5,y/2,62)-.5)*.1<1,worn=mix('#a06c48','#bc966c',.5),dark=mix('#a06c48','#8a5a36',.5);
  wdRuns(0,0,70,34,(x,y)=>{if(!inn(x,y))return null;if(!inn(x,y-1)||!inn(x-1,y))return '#6b4430';const v=wdVn(x/8,y/3.2,63),u=wdVn(x/2.6,y/1.6,64);return v>.66?worn:v<.24?dark:u>.9?'#8a5a36':'#a06c48';});
  const r=rng(65);[[10,27],[24,31],[47,31],[60,26]].forEach(([x,y])=>wdBlades(x,y,3,r));}finally{X=o;}});}
