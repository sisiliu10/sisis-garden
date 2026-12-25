/* ================= Doodle Guess: the doodles and the guessing eye =================
   Every doodle is a list of pencil strokes on a DD x DD sheet, so a resident can draw it line by line like a person does.
   One stroke = colour letter + tool + numbers. Tools: L line, P closed shape, T thick line, O ellipse, A part of an ellipse
   (cx,cy,rx,ry,from,to in degrees, clockwise from the right), F fill from a point, D single dots.
   Colours: k black, r red, o orange, y yellow, g green, b blue, p purple, n brown, i pink, w paper. */
const DD=36, DD_COL={w:0,k:1,r:2,o:3,y:4,g:5,b:6,p:7,n:8,i:9};
const DOODLES={
 SUN:'kO18,18,8,8 yF18,18 oT18,3,18,6 oT18,29,18,32 oT3,18,6,18 oT29,18,32,18 oT7,7,9,9 oT28,7,26,9 oT7,28,9,26 oT28,28,26,26 kD15,16,21,16 kA18,19,4,3,20,160',
 HOUSE:'kP8,16,28,16,28,31,8,31 yF10,18 kP5,16,18,4,31,16 rF18,12 kP15,31,15,23,20,23,20,31 nF17,27 kP23,20,26,20,26,24,23,24 bF24,22 kP10,20,13,20,13,24,10,24 bF11,22 gT2,33,33,33',
 TREE:'kP16,21,16,32,21,32,21,21 nF18,27 kO18,13,12,10 gF18,13 rD13,10,14,10,13,11,14,11,22,9,23,9,22,10,23,10,18,16,19,16,18,17,19,17 gT6,33,31,33',
 CAT:'kP8,14,8,4,14,9,22,9,28,4,28,14,29,20,25,27,18,29,11,27,7,20 oF18,20 kT13,16,13,17 kT23,16,23,17 iT18,20,18,20 kA15,22,3,2,0,170 kA21,22,3,2,10,180 kL2,19,8,20 kL2,24,8,23 kL34,19,28,20 kL34,24,28,23',
 FISH:'kO15,18,11,8 bF15,18 kP26,18,33,11,33,25 bF30,18 kT9,16,9,16 kA8,18,8,8,-40,40 kL13,10,18,5,21,11 bF17,9 kO4,8,1,1 kO2,3,1,1',
 CAR:'kP3,17,9,17,13,9,24,9,28,17,33,19,33,26,3,26 rF6,21 kP12,16,15,11,18,11,18,16 bF15,14 kP20,11,23,11,26,16,20,16 bF22,14 kO10,26,4,4 kF10,26 kO26,26,4,4 kF26,26 wD10,26,26,26 yT32,21,32,21',
 FLOWER:'gT18,18,18,33 kO18,5,4,4 iF18,5 kO9,11,4,4 iF9,11 kO27,11,4,4 iF27,11 kO12,20,4,4 iF12,20 kO24,20,4,4 iF24,20 kO18,13,5,5 yF18,13 gP18,30,11,25,12,29 gF13,28 gP19,30,26,25,25,29 gF24,28',
 APPLE:'kL18,11,14,9,8,11,5,17,6,24,11,31,15,32,18,30,21,32,25,31,30,24,31,17,28,11,22,9,18,11 rF18,20 nT18,10,19,4 kP20,6,26,3,28,5,23,8 gF25,5 wT10,15,10,18',
 HEART:'kL18,12,14,6,8,5,4,9,4,16,18,31,32,16,32,9,28,5,22,6,18,12 rF18,20 wT9,10,8,13',
 STAR:'kP18,3,22,13,33,13,24,20,28,31,18,24,8,31,12,20,3,13,14,13 yF18,18 kD15,17,21,17 kA18,18,3,2,20,160',
 MOON:'kP23,3,15,4,8,8,4,15,5,23,10,29,17,32,25,31,30,27,23,26,18,22,16,16,18,9 yF9,18 kD10,15 kA10,20,3,2,20,150 yD29,8,30,8,29,9,30,9 yD25,16,33,18',
 CLOUD:'kL6,26,3,22,4,17,9,16,10,10,16,7,22,9,24,14,30,14,33,19,31,25,28,26,6,26 bF18,20',
 SHIP:'kP4,23,32,23,27,31,9,31 nF18,27 kT18,4,18,22 kP20,5,20,20,31,20 rF23,16 kP16,8,16,20,7,20 yF14,18 bL1,33,5,32,9,33,13,32,17,33,21,32,25,33,29,32,34,33',
 MUSHROOM:'kP14,20,13,32,23,32,22,20 wF18,26 kA18,19,14,14,180,360 kL4,19,5,21,31,21,32,19 rF18,14 kO11,14,2,2 wF11,14 kO19,10,2,2 wF19,10 kO26,16,2,2 wF26,16 gT6,33,30,33',
 'ICE CREAM':'kP10,18,26,18,18,34 oF18,24 kO18,12,9,7 iF18,10 iF18,18 nL13,20,20,29 nL23,20,16,29 kO18,3,2,2 rF18,3',
 BALLOON:'kO18,13,10,11 rF18,13 kP18,24,16,27,20,27 rF18,26 kL18,28,20,30,17,32,18,35 wT13,8,12,11',
 CANDLE:'kP14,15,22,15,22,31,14,31 iF18,20 kL18,14,18,11 kP18,3,21,8,18,11,15,8 yF18,7 kP9,31,27,31,25,34,11,34 nF18,33 kP14,16,14,22,16,22,16,17 wF15,20',
 CUP:'kP7,14,25,14,23,30,9,30 bF16,20 kA25,20,6,5,-90,90 kA25,20,3,2,-90,90 nL12,10,14,8,12,6,14,3 nL19,10,21,8,19,6,21,3 kP4,31,28,31,26,33,6,33',
 CHERRY:'gL11,22,14,12,21,4 gL25,23,24,13,21,4 kO10,27,6,6 rF10,27 kO26,27,6,6 rF26,27 kP21,4,29,3,32,7,26,9 gF27,6 wT7,25,7,26 wT23,25,23,26',
 UMBRELLA:'kA18,18,15,13,180,360 kL3,18,6,16,9,18,13,16,18,18,23,16,27,18,30,16,33,18 pF18,12 kT18,19,18,30 kA15,30,3,3,0,180 kT18,3,18,4',
 BANANA:'kL26,4,29,5,31,14,28,23,20,30,10,31,5,28,6,26,14,25,21,20,25,13,26,4 yF27,15 nT27,3,27,4 nT5,27,6,27',
 PIZZA:'kP4,8,32,8,18,33 yF18,15 kP4,8,5,4,31,4,32,8 nF18,6 kO13,13,2,2 rF13,13 kO23,13,2,2 rF23,13 kO18,21,2,2 rF18,21 gD18,11,9,11,27,11,18,27',
 SNOWMAN:'kO18,25,9,8 kO18,11,6,6 kD16,10,20,10 oT18,12,22,13 kD18,22,18,26,18,29 nL9,22,3,17 nL27,22,33,17 kP13,5,23,5,23,6,13,6 kP15,0,21,0,21,5,15,5 kF18,2 rT13,17,23,17',
 GLASSES:'kO9,19,7,7 bF9,19 kO27,19,7,7 bF27,19 kA18,18,3,3,180,360 kL2,17,1,12,4,10 kL34,17,35,12,32,10',
 HAT:'kP4,25,32,25,32,29,4,29 nF18,27 kL10,25,10,9,14,7,18,9,22,7,26,9,26,25 nF18,15 kL10,20,26,20 rF18,22',
 CLOCK:'kO18,18,14,14 kD18,6,18,30,6,18,30,18 kT18,18,18,9 rT18,18,24,22 yF18,28 kD10,9,26,9,10,27,26,27',
 KEY:'kO9,18,7,7 yF9,18 kO9,18,3,3 wF9,18 kP16,16,33,16,33,24,29,24,29,20,26,20,26,23,22,23,22,20,16,20 yF20,18',
 BOOK:'kP18,9,18,30,3,27,3,6 kP18,9,18,30,33,27,33,6 kL6,11,15,13 kL6,15,15,17 kL6,19,15,21 kL30,11,21,13 kL30,15,21,17 kL30,19,21,21 bT3,29,18,32 bT18,32,32,29',
 LAMP:'kP12,4,24,4,30,17,6,17 yF18,10 kT18,18,18,30 kP10,30,26,30,28,33,8,33 nF18,32 oL25,18,25,22',
 CHAIR:'kP9,3,12,3,12,20,9,20 nF10,10 kP9,20,28,20,28,23,9,23 nF18,22 kP9,23,12,23,12,33,9,33 nF10,28 kP25,23,28,23,28,33,25,33 nF26,28',
 CAKE:'kP5,17,31,17,31,31,5,31 iF18,28 kL5,22,9,25,13,22,18,25,23,22,27,25,31,22 wF18,20 kP11,10,13,10,13,17,11,17 bF12,14 kP17,10,19,10,19,17,17,17 bF18,14 kP23,10,25,10,25,17,23,17 bF24,14 oT12,6,12,8 oT18,6,18,8 oT24,6,24,8 kL2,32,34,32',
 PRESENT:'kP5,16,31,16,31,32,5,32 bF10,24 kP3,11,33,11,33,16,3,16 bF10,13 rP16,11,20,11,20,32,16,32 rF18,20 rF18,13 kP18,10,10,3,7,9 rF11,7 kP18,10,26,3,29,9 rF25,7',
 KITE:'kP18,2,29,12,18,26,7,12 rF18,8 kL7,12,29,12 kL18,2,18,26 yF14,15 yF22,8 kL18,26,15,29,19,31,16,35 bP13,28,13,32,16,30 bP21,29,21,33,18,31',
 BUTTERFLY:'kO10,12,7,8 pF10,12 kO26,12,7,8 pF26,12 kO11,25,5,6 iF11,25 kO25,25,5,6 iF25,25 kP17,9,19,9,19,30,17,30 kF18,20 kL17,9,13,3 kL19,9,23,3 yT10,11,10,12 yT25,11,25,12',
 SNAIL:'kO20,16,11,11 oF20,16 nA20,16,7,7,-60,250 nA20,16,3,3,-40,240 kL11,22,8,22,7,15,2,15,2,22,5,31,33,31,29,26,25,26 gF5,24 kL3,15,1,9 kL6,15,8,9 kD4,18',
 DUCK:'kO23,10,7,7 yF23,10 kL18,15,13,18,4,14,4,23,9,30,23,30,29,24,26,16 yF14,24 kP30,10,35,12,30,14 oF31,12 kT24,8,24,8 kA15,23,6,4,0,180 oT13,31,13,34 oT20,31,20,34',
 CROWN:'kP4,10,11,18,18,6,25,18,32,10,30,29,6,29 yF18,24 kO4,8,1,1 kO18,4,1,1 kO32,8,1,1 kO18,24,2,2 rF18,24 bT11,24,11,24 bT25,24,25,24',
 CASTLE:'kP4,8,7,8,7,11,9,11,9,8,12,8,12,32,4,32 kP24,8,27,8,27,11,29,11,29,8,32,8,32,32,24,32 kP12,17,15,17,15,20,17,20,17,17,20,17,20,20,22,20,22,17,24,17,24,32,12,32 kL15,32,15,26,18,23,21,26,21,32 nF18,28 pF8,20 pF28,20 pF13,22 kT8,16,8,18 kT28,16,28,18 rP8,7,8,1,13,3 rP28,7,28,1,33,3',
 MOUNTAIN:'kP2,31,14,6,26,31 nF14,20 kL9,16,12,18,14,15,17,18,19,16 wF14,10 kL22,23,27,14,34,31,26,31 nF28,26 gT1,33,34,33',
 CACTUS:'kP15,31,15,6,17,3,20,3,22,6,22,31 gF18,15 kP15,22,7,22,5,20,5,12,8,12,8,18,15,18 gF7,20 kP22,18,28,18,28,9,31,9,31,20,29,22,22,22 gF29,20 kP11,31,26,31,24,35,13,35 oF18,33 iO18,1,1,1',
 CARROT:'kP11,12,25,12,24,20,18,34,12,20 oF18,18 nL12,17,16,17 nL24,21,20,21 nL15,25,18,25 gT18,11,18,2 gT16,11,10,4 gT20,11,26,4 gT15,11,14,3 gT21,11,22,3',
 LETTER:'kP3,8,33,8,33,29,3,29 yF18,25 kL3,8,18,20,33,8 kL3,29,13,17 kL33,29,23,17 kP16,18,20,18,20,22,16,22 rF18,20',
 RAINBOW:'rA18,28,16,20,180,360 rA18,28,15,19,180,360 rA18,28,14,18,180,360 oA18,28,13,17,180,360 yA18,28,12,16,180,360 yA18,28,11,15,180,360 gA18,28,10,14,180,360 gA18,28,9,13,180,360 bA18,28,8,12,180,360 bA18,28,7,11,180,360 pA18,28,6,10,180,360 kO5,29,4,3 kO31,29,4,3 wF5,29 wF31,29',
 LIGHTNING:'kP20,2,8,20,16,20,12,34,28,14,20,14,26,2 yF18,16',
 GHOST:'kL6,31,6,14,10,6,18,3,26,6,30,14,30,31,26,27,22,31,18,27,14,31,10,27,6,31 kO13,14,2,3 kF13,14 kO23,14,2,3 kF23,14 kO18,21,2,2 iD9,18,10,18,26,18,27,18',
 ROBOT:'kP9,7,27,7,27,20,9,20 bF18,10 kP12,10,16,10,16,14,12,14 yF14,12 kP20,10,24,10,24,14,20,14 yF22,12 kL13,17,23,17 kL18,7,18,3 rT18,2,18,2 kP7,22,29,22,29,33,7,33 bF10,25 kP14,25,22,25,22,30,14,30 rF18,27 kT4,23,4,30 kT31,23,31,30',
 RABBIT:'kO12,8,3,8 kO24,8,3,8 iT12,5,12,12 iT24,5,24,12 kO18,23,11,10 wF18,18 wF18,15 kT14,20,14,21 kT22,20,22,21 iT18,24,18,24 kA16,26,2,2,0,170 kA20,26,2,2,10,180 kP17,28,20,28,20,31,17,31',
 BEE:'kO15,21,12,8 yF15,21 kT14,14,14,28 kT19,14,19,27 kO12,8,5,6 bF12,8 kO21,8,4,6 bF21,8 kT7,19,7,19 kL5,14,2,9 kL27,21,33,21 kL8,14,7,8',
 DONUT:'kO18,18,15,14 kO18,18,5,4 iF18,8 bT10,12,10,13 yT20,8,21,8 gT27,16,27,17 bT24,26,25,26 yT12,25,12,26 gT8,19,8,20 wL6,13,9,8',
 TENT:'kP18,5,34,30,2,30 oF10,26 kP18,14,24,30,12,30 nF18,24 kL18,5,16,2 kL18,5,20,2 gT1,32,34,32',
 ROCKET:'kP18,1,24,9,24,25,12,25,12,9 rF18,5 kL12,10,24,10 wF18,20 kO18,15,3,3 bF18,15 kP12,18,6,28,12,25 rF10,23 kP24,18,30,28,24,25 rF26,23 oP14,26,22,26,18,34 oF18,29 yT18,28,18,29',
 SPIDER:'kO18,21,8,7 kF18,21 kO18,11,4,4 kF18,11 kL10,18,3,13,2,8 kL26,18,33,13,34,8 kL10,21,1,21 kL26,21,35,21 kL11,24,4,28,4,33 kL25,24,32,28,32,33 kL18,7,18,0 rT16,10,16,10 rT19,10,19,10',
};
/* ---- drawing on a sheet (px = DD*DD colour numbers) ---- */
function ddLine(put,x0,y0,x1,y1){const dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let e=dx+dy;
  for(;;){put(x0,y0);if(x0===x1&&y0===y1)break;const e2=2*e;if(e2>=dy){e+=dy;x0+=sx;}if(e2<=dx){e+=dx;y0+=sy;}}}
// the pixels a fill changes, nearest first, so it can be coloured in bit by bit
function ddFill(px,x,y,c){const o=px[y*DD+x],L=[];if(o===c)return L;const seen=new Uint8Array(DD*DD),Q=[[x,y]];seen[y*DD+x]=1;
  while(Q.length){const [a,b]=Q.shift();L.push([a,b]);[[1,0],[-1,0],[0,1],[0,-1]].forEach(([i,j])=>{const u=a+i,v=b+j,k=v*DD+u;if(u<0||v<0||u>=DD||v>=DD||seen[k]||px[k]!==o)return;seen[k]=1;Q.push([u,v]);});}
  return L;}
// a doodle as the list of steps the pencil takes: [x, y, colour, pencil lifted before, time it takes]
function ddSteps(word){
  const px=new Array(DD*DD).fill(0),out=[];
  String(DOODLES[word]||'').split(' ').forEach(s=>{const c=DD_COL[s[0]],op=s[1],n=s.slice(2).split(',').map(Number);let first=1;
    const put=(x,y)=>{if(x<0||y<0||x>=DD||y>=DD)return;const k=y*DD+x;if(px[k]===c&&!first)return;px[k]=c;out.push([x,y,c,first,op==='F'?.15:1]);first=0;};
    const line=(p,f)=>{for(let i=0;i+3<p.length;i+=2)ddLine(f,p[i],p[i+1],p[i+2],p[i+3]);};
    if(op==='L')line(n,put);
    else if(op==='P')line(n.concat(n.slice(0,2)),put);
    else if(op==='T')line(n,(x,y)=>{put(x,y);put(x+1,y);put(x,y+1);put(x+1,y+1);});
    else if(op==='D')for(let i=0;i<n.length;i+=2)put(n[i],n[i+1]);
    else if(op==='O'||op==='A'){const a0=op==='O'?-90:n[4],a1=op==='O'?270:n[5],m=Math.max(8,Math.round((n[2]+n[3])*(a1-a0)/50));let q=null;
      for(let i=0;i<=m;i++){const a=(a0+(a1-a0)*i/m)*Math.PI/180,x=Math.round(n[0]+n[2]*Math.cos(a)),y=Math.round(n[1]+n[3]*Math.sin(a));if(q)ddLine(put,q[0],q[1],x,y);else put(x,y);q=[x,y];}}
    else if(op==='F')ddFill(px,n[0],n[1],c).forEach(([x,y])=>put(x,y));});
  return out;
}
function ddSheet(word){const px=new Array(DD*DD).fill(0);ddSteps(word).forEach(([x,y,c])=>{px[y*DD+x]=c;});return px;}
/* ---- the guessing eye: how alike are two sheets? ----
   No AI and nothing sent anywhere: outline, inner lines and colours, each moved and scaled onto the same small grid. */
const DDF=14;
function ddFeat(px){
  let x0=DD,y0=DD,x1=-1,y1=-1,ink=0;for(let y=0;y<DD;y++)for(let x=0;x<DD;x++)if(px[y*DD+x]){ink++;if(x<x0)x0=x;if(x>x1)x1=x;if(y<y0)y0=y;if(y>y1)y1=y;}
  if(ink<6)return null;
  // everything the paper's edge can't reach is inside; lines one pixel fatter first, so a small gap doesn't leak
  const N=DD+4,at=(x,y)=>x>=0&&y>=0&&x<DD&&y<DD?px[y*DD+x]:0,wall=new Uint8Array(N*N),out=new Uint8Array(N*N);
  for(let y=0;y<DD;y++)for(let x=0;x<DD;x++)if(px[y*DD+x])for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)wall[(y+2+j)*N+x+2+i]=1;
  const Q=[0];out[0]=1;while(Q.length){const k=Q.pop(),a=k%N,b=(k-a)/N;[[1,0],[-1,0],[0,1],[0,-1]].forEach(([i,j])=>{const u=a+i,v=b+j,m=v*N+u;if(u<0||v<0||u>=N||v>=N||out[m]||wall[m])return;out[m]=1;Q.push(m);});}
  const inside=(x,y)=>{if(at(x,y))return 1;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++)if(out[(y+2+j)*N+x+2+i])return 0;return 1;};
  const s=(DDF-2)/Math.max(x1-x0+1,y1-y0+1),ox=(DDF-(x1-x0+1)*s)/2,oy=(DDF-(y1-y0+1)*s)/2,S=new Float32Array(DDF*DDF),E=new Float32Array(DDF*DDF),H=new Array(10).fill(0);
  for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++){const c=at(x,y),k=Math.min(DDF-1,Math.floor(oy+(y-y0+.5)*s))*DDF+Math.min(DDF-1,Math.floor(ox+(x-x0+.5)*s));
    if(inside(x,y))S[k]+=s*s;if(c===1||c&&(at(x+1,y)!==c||at(x,y+1)!==c||at(x-1,y)!==c||at(x,y-1)!==c))E[k]+=s;if(c>1)H[c]++;}
  const blur=M=>{const o=new Float32Array(DDF*DDF);for(let y=0;y<DDF;y++)for(let x=0;x<DDF;x++){let v=0,w=0;for(let j=-1;j<2;j++)for(let i=-1;i<2;i++){const u=x+i,q=y+j;if(u<0||q<0||u>=DDF||q>=DDF)continue;const g=(i?1:2)*(j?1:2);v+=M[q*DDF+u]*g;w+=g;}o[y*DDF+x]=v/w;}
    let m=0;o.forEach(v=>m+=v);m/=o.length;let l=0;for(let i=0;i<o.length;i++){o[i]-=m;l+=o[i]*o[i];}l=Math.sqrt(l)||1;return o.map(v=>v/l);};
  const t=H.reduce((a,b)=>a+b,0);return {ink,S:blur(S),E:blur(blur(E)),H:H.map(v=>t?v/t:0),t};
}
function ddAlike(a,b){
  const dot=(p,q,fl)=>{let v=0;for(let y=0;y<DDF;y++)for(let x=0;x<DDF;x++)v+=p[y*DDF+x]*q[y*DDF+(fl?DDF-1-x:x)];return v;};
  let c=.45;if(a.t&&b.t){c=0;for(let i=2;i<10;i++)c+=Math.min(a.H[i],b.H[i]);const k=Math.min(1,a.t/a.ink*2.5);c=c*k+.45*(1-k);}else if(!a.t&&!b.t)c=.8;   /* a dab of colour counts little */
  return Math.max(...[0,1].map(f=>.36*dot(a.S,b.S,f)+.36*dot(a.E,b.E,f)))+.28*c;
}
let ddBank=null;
// what this sheet looks like, best first: [[word, 0..1], …]
function ddLooks(px){const f=ddFeat(px);if(!f)return [];ddBank=ddBank||Object.keys(DOODLES).map(w=>[w,ddFeat(ddSheet(w))]);
  return ddBank.map(([w,t])=>[w,ddAlike(f,t)]).sort((a,b)=>b[1]-a[1]);}
