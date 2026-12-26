/* ================= the renderer for the room (03-room.js) =================
   Flat faces, balls and upright pictures are put into one picture at game-pixel size, each pixel with its depth, so every angle
   stays hard pixels and what stands in front really covers what is behind. No library, no WebGL.
   Places are floor units (u, v) and height z like in 03-room.js. yaw 0 looks straight at the back wall; the catalogue's stickers
   use yaw 45, tilt 30. The picture is RV_W x RV_H; its corner lies at (RV_X, RV_Y) in the room's own coordinates. */
const RV_W=208,RV_H=500,RV_X=2,RV_Y=-76,RV_C=66,RV_D=130,RV_YAW=0,RV_TILT=46*Math.PI/180;
/* colours as numbers the picture can take directly */
const rvHexs={};
const rvInt=c=>rvHexs[c]!==undefined?rvHexs[c]:(rvHexs[c]=(()=>{const n=parseInt(c.slice(1),16);return (255<<24|(n&255)<<16|(n>>8&255)<<8|n>>16)>>>0;})());
const rvMul=(c,m)=>(c&0xff000000|(((c>>16&255)*m[2])>>8)<<16|(((c>>8&255)*m[1])>>8)<<8|((c&255)*m[0])>>8)>>>0;
const rvMix=(a,b,k)=>{const f=s=>Math.round((a>>s&255)*(1-k)+(b>>s&255)*k)<<s;return (0xff000000|f(16)|f(8)|f(0))>>>0;};
/* a drawn canvas as a texture (row 0 = bottom); flip = mirrored */
function rvTex(cv,flip){const w=cv.width,h=cv.height,s=new Uint32Array(cv.getContext('2d').getImageData(0,0,w,h).data.buffer),d=new Uint32Array(w*h);
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const c=s[(h-1-y)*w+(flip?w-1-x:x)];d[y*w+x]=(c>>>24)>99?(c|0xff000000)>>>0:0;}return {w,h,d};}
function rvMake(){
  const N=RV_W*RV_H,sc=new Uint32Array(N),sd=new Float32Array(N),si=new Uint8Array(N),lit=new Uint32Array(N),fc=new Uint32Array(N),fd=new Float32Array(N),fi=new Uint8Array(N);
  let col=sc,dep=sd,ids=si,mul=null,cs,sn,sp,cp,kz,cy;const cx=RV_W/2+.01,Q2=Math.SQRT2,C30=Math.cos(Math.PI/6);
  const V={ids:si,boxes:{},yaw:RV_YAW,tilt:RV_TILT};
  V.cam=(yaw,tilt)=>{V.yaw=yaw;V.tilt=tilt;cs=Math.cos(yaw)*Q2;sn=Math.sin(yaw)*Q2;sp=Math.sin(tilt);cp=Math.cos(tilt);kz=cp/C30;cy=RV_H-146+.01;};
  V.cam(RV_YAW,RV_TILT);
  const px=(u,v)=>cx+(u-RV_C)*cs-(v-RV_D)*sn,gd=(u,v)=>(u-RV_C)*sn+(v-RV_D)*cs,py=(u,v,z)=>cy+gd(u,v)*sp-z*kz,pd=(u,v,z)=>gd(u,v)*cp+z*sp/C30;
  /* floor unit -> the room's picture coordinates, and back for a spot on the floor; a direction on the screen as one on the floor and the other way round */
  V.pic=(u,v,z)=>[px(u,v)+RV_X,py(u,v,z||0)+RV_Y];
  V.floor=(x,y)=>{const [a,b]=V.dirIn(x-RV_X-cx,y-RV_Y-cy);return [RV_C+a,RV_D+b];};
  V.dirIn=(a,b)=>{b/=sp;return [(a*cs+b*sn)/2,(b*cs-a*sn)/2];};
  V.dirOut=(u,v)=>[u*cs-v*sn,(u*sn+v*cs)*sp];
  /* is the wall r (0 v=0, 1 u=0, 2 v=108, 3 u=108) one you look at? */
  V.sees=r=>[cs,sn,-cs,-sn][r]>.03;
  /* a spot of the picture on wall r: how far along, how high */
  V.wall=(r,x,y)=>{const a=x-RV_X-cx;let u,v;if(r%2){u=r===1?0:RM_N;if(Math.abs(sn)<.05)return null;v=RV_D+((u-RV_C)*cs-a)/sn;}else{v=r?RM_M:0;if(Math.abs(cs)<.05)return null;u=RV_C+(a+(v-RV_D)*sn)/cs;}
    return [r%2?v:u,(cy+gd(u,v)*sp-(y-RV_Y))/kz];};
  /* how many pixels a piece's front (w along the wall at u, h high) or its top (d deep) takes in the front view: pictures painted in that size stay pixel for pixel */
  V.size=(u,v,z,w,h,d)=>{const X=q=>Math.round(cx+(q-RV_C)*Q2),Y=(q,r)=>Math.round(cy+(q-RV_D)*Q2*Math.sin(RV_TILT)-r*Math.cos(RV_TILT)/C30);return [Math.max(1,X(u+w)-X(u)),Math.max(1,d?Y(v+d,z)-Y(v,z):Y(v,z)-Y(v,z+h))];};
  function quad(f){const [ox,oy,oz]=f.O,A=f.A,B=f.B;if(f.n&&(f.n[0]*sn+f.n[1]*cs)*cp+f.n[2]*sp<=1e-4)return;
    const x0=px(ox,oy),y0=py(ox,oy,oz),d0=pd(ox,oy,oz)+(f.b||0),ax=A[0]*cs-A[1]*sn,ay=(A[0]*sn+A[1]*cs)*sp-A[2]*kz,ad=(A[0]*sn+A[1]*cs)*cp+A[2]*sp/C30;
    const bx=B[0]*cs-B[1]*sn,by=(B[0]*sn+B[1]*cs)*sp-B[2]*kz,bd=(B[0]*sn+B[1]*cs)*cp+B[2]*sp/C30,det=ax*by-ay*bx;if(Math.abs(det)<1e-3)return;
    const xa=Math.max(0,Math.floor(x0+Math.min(0,ax)+Math.min(0,bx))),xb=Math.min(RV_W-1,Math.ceil(x0+Math.max(0,ax)+Math.max(0,bx)));
    const ya=Math.max(0,Math.floor(y0+Math.min(0,ay)+Math.min(0,by))),yb=Math.min(RV_H-1,Math.ceil(y0+Math.max(0,ay)+Math.max(0,by)));
    if(f.t&&f.t.px&&Math.abs(sn)<.01&&ax>0&&Math.abs(ay)<.01&&Math.abs(bx)<.01){const T=f.t,X0=Math.round(x0),Y0=Math.round(y0);   /* painted in screen pixels: laid down one to one */
      for(let j=0;j<T.h;j++){const y=by<0?Y0-1-j:Y0+j;if(y<0||y>=RV_H)continue;for(let i=0;i<T.w;i++){const x=X0+i;if(x<0||x>=RV_W)continue;const q=j*T.w+i,k=T.d[q],d=d0+(i+.5)/T.w*ad+(j+.5)/T.h*bd,n=y*RV_W+x;if(!k||d<=dep[n])continue;col[n]=mul?rvMul(k,mul):k;ids[n]=T.id?T.id[q]:f.id||0;dep[n]=d;}}return;}
    const T=f.t,c=T?0:mul?rvMul(rvInt(f.c),mul):rvInt(f.c),id=f.id||0;
    for(let y=ya;y<=yb;y++){const dy=y+.5-y0;for(let x=xa;x<=xb;x++){const dx=x+.5-x0,s=(dx*by-dy*bx)/det;if(s<0||s>=1)continue;const t=(ax*dy-ay*dx)/det;if(t<0||t>=1)continue;
      const d=d0+s*ad+t*bd,i=y*RV_W+x;if(d<=dep[i])continue;
      if(T){const q=Math.floor(t*T.h)*T.w+Math.floor(s*T.w),k=T.d[q];if(!k)continue;col[i]=mul?rvMul(k,mul):k;ids[i]=T.id?T.id[q]:id;}else{col[i]=c;ids[i]=id;}dep[i]=d;}}}
  /* a ball: c colour, h its light spot, lo its shadow, sq how flat it is */
  function ball(f){const x0=px(f.p[0],f.p[1]),y0=py(...f.p),d0=pd(...f.p),r=f.r,c0=rvInt(f.c),c1=f.h?rvInt(f.h):c0,c2=f.lo?rvInt(f.lo):c0,hr=r*.5,ho=-r*.33,sq=f.sq||1,ry=r*(sq+(1-sq)*sp);
    for(let y=Math.max(0,Math.floor(y0-ry));y<=Math.min(RV_H-1,y0+ry);y++)for(let x=Math.max(0,Math.floor(x0-r));x<=Math.min(RV_W-1,x0+r);x++){const a=x+.5-x0,b=(y+.5-y0)*r/ry,q=a*a+b*b;if(q>r*r)continue;
      const d=d0+Math.sqrt(r*r-q)*.9,i=y*RV_W+x;if(d<=dep[i])continue;dep[i]=d;ids[i]=f.id;col[i]=(a-ho)**2+(b-ho)**2<hr*hr?c1:(a+r*.25)**2+(b+r*.3)**2>r*r*.95?c2:c0;}}
  /* an upright picture that always faces you (people, animals, the tree): p = where its foot (ax, ay) stands; half-clear pixels are its shadow */
  function bill(f){const x0=Math.round(px(f.p[0],f.p[1])-.01),y0=Math.round(py(...f.p)-.01),d0=pd(...f.p)+(f.b||0),tn=sp/cp;
    for(let j=0;j<f.h;j++)for(let i=0;i<f.w;i++){const k=f.d[j*f.w+i],al=k>>>24;if(al<20)continue;const x=x0-f.ax+i,y=y0-f.ay+j;if(x<0||y<0||x>=RV_W||y>=RV_H)continue;
      const q=y*RV_W+x,d=d0+(f.ay-j)*tn;if(d<=dep[q])continue;if(al<220){if(col[q])col[q]=rvMix(col[q],k,al/255);continue;}dep[q]=d;col[q]=mul?rvMul((k|0xff000000)>>>0,mul):(k|0xff000000)>>>0;ids[q]=f.id||0;}}
  V.put=f=>{if(f.w0!==undefined&&!V.sees(f.w0))return;f.r?ball(f):f.d?bill(f):quad(f);};
  /* everything that stands still: F the faces, L the outline colour per piece, lights [u,v,z] with four multipliers M (cool to warm), sel = ids that get the white rim */
  V.still=(F,L,lights,M,sel)=>{col=sc;dep=sd;ids=si;mul=null;sd.fill(-1e9);si.fill(0);sc.fill(0);for(const f of F)V.put(f);lit.set(sc);
    for(let y=1;y<RV_H-1;y++)for(let x=1;x<RV_W-1;x++){const i=y*RV_W+x;let bd=sd[i]+1.2,b=0;for(const j of [i-1,i+1,i-RV_W,i+RV_W]){const k=si[j];if(k&&k!==si[i]&&L[k]&&sd[j]>bd){bd=sd[j];b=k;}}if(b)lit[i]=rvInt(L[b]);}
    if(M)for(let y=0;y<RV_H;y++)for(let x=0;x<RV_W;x++){const i=y*RV_W+x;if(!lit[i])continue;if(sd[i]<-1e8){lit[i]=rvMul(lit[i],M[0]);continue;}
      const a=x+.5-cx,b=y+.5-cy,c=sd[i],q=b*sp+c*cp,z=(c*sp-b*cp)*C30;lit[i]=rvMul(lit[i],M[V.near(lights,RV_C+(a*cs+q*sn)/2,RV_D+(q*cs-a*sn)/2,z,(x+y)%2?1.12:.9)]);}
    if(sel&&sel.length){const on=new Set(sel);for(let y=2;y<RV_H-2;y++)for(let x=2;x<RV_W-2;x++){const i=y*RV_W+x;if(on.has(si[i]))continue;let hit=false;
      for(let b=-2;b<=2&&!hit;b++)for(let a=-2;a<=2;a++)if(Math.abs(a)+Math.abs(b)<=3){const j=i+b*RV_W+a;if(on.has(si[j])&&sd[j]>sd[i]-2){hit=true;break;}}if(hit)lit[i]=0xffffffff;}}
    const X0={};for(let y=0;y<RV_H;y++)for(let x=0;x<RV_W;x++){const k=si[y*RV_W+x];if(!k)continue;const b=X0[k]||(X0[k]=[x,y,x,y]);if(x<b[0])b[0]=x;if(x>b[2])b[2]=x;if(y>b[3])b[3]=y;}V.boxes=X0;};
  V.near=(lights,u,v,z,e)=>{let k=0;for(const l of lights){const d=((u-l[0])**2+(v-l[1])**2+(z-l[2])**2)*(e||1);k=Math.max(k,d<400?3:d<961?2:d<1764?1:0);}return k;};
  /* one picture: the still room, then put() everything alive (m = its light), then show() */
  V.begin=()=>{fc.set(lit);fd.set(sd);col=fc;dep=fd;ids=fi;mul=null;};V.light=m=>{mul=m;};
  const im=new ImageData(new Uint8ClampedArray(fc.buffer),RV_W,RV_H);V.show=x=>x.putImageData(im,0,0);
  return V;}
