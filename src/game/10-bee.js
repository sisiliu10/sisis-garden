/* ================= Bee Flight: tap to rise, slip between the flowers (full screen since 25 Dec 2026, Sisi) =================
   The whole screen is the game: a crown of leaves on top, the meadow below, the sky between. Every flower you pass opens up
   behind you (+1). Drops of honey show the way and fill the jar: ten of them and the honey rush starts, a few
   seconds in which nothing can stop the bee, flowers burst and count two (Sisi: "should be more fun to play"). From the sixth
   flower on some sway, from the twelfth on wasps hover between them. Every ten flowers the day moves on.
   The world is drawn once per kind and size into little sheets, a frame only copies them. */
const BEE_SKIES=[   // sky from top to bottom, clouds, far mountains, hills, trees, meadow (each light to dark), stars
  {sky:['#7fb2e8','#9fc4ef','#eef3f2'],cl:['#ffffff','#eef3f2','#cfd6da'],far:['#a8e0da','#9fc4ef'],hill:['#b8e0a8','#8fd17c'],tree:['#8fd17c','#7dc46c','#5f9a50'],gr:['#8fd17c','#7dc46c','#5c9a3c','#3c8a3a']},
  {sky:['#9fc4ef','#f6ead2','#f2d16b'],cl:['#fffdf7','#f6ead2','#f7d3b5'],far:['#c9a6e8','#eba3bb'],hill:['#f2d16b','#caa476'],tree:['#84bc52','#6f9f4a','#4a7a32'],gr:['#84bc52','#79a852','#5c9a3c','#4a7a32']},
  {sky:['#7a90c2','#c9a6e8','#f4a7b9','#f2a03a'],cl:['#f7d3b5','#f4a7b9','#eba3bb'],far:['#b97a8c','#7a90c2'],hill:['#6f9474','#5f9a50'],tree:['#5f9a50','#3c8a3a','#2f7a3a'],gr:['#6f9f4a','#5f9a50','#3c8a3a','#2f7a3a']},
  {sky:['#17132e','#221a42','#1f3fa8','#7a90c2'],cl:['#8fa0d6','#7a90c2','#7a90c2'],far:['#1f3fa8','#221a42'],hill:['#2f7590','#1f5a2e'],tree:['#2f7a3a','#1f5a2e','#10241a'],gr:['#3c8a3a','#2f7a3a','#1f5a2e','#10241a'],night:1}];
const BEE_INK='#2a2430',BEE_BAY=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const BEE_GROUND=26,BEE_CROWN=15;
const beeCv=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c;};
const beeR=(x,a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(Math.round(a),Math.round(b),w,h);};
function beeDisc(x,cx,cy,r,c){x.fillStyle=c;const q=r*r+r*.5;for(let y=Math.ceil(-r);y<=r;y++){const w=Math.floor(Math.sqrt(Math.max(0,q-y*y)));x.fillRect(Math.round(cx)-w,Math.round(cy)+y,w*2+1,1);}}
/* draws once, then puts the ink outline round whatever is there */
function beeArt(w,h,fn,after){const c=beeCv(w,h),x=c.getContext('2d');fn(x);const d=x.getImageData(0,0,w,h).data,on=(a,b)=>a>=0&&b>=0&&a<w&&b<h&&d[(b*w+a)*4+3]>0;x.fillStyle=BEE_INK;
  for(let b=0;b<h;b++)for(let a=0;a<w;a++)if(!on(a,b)&&(on(a-1,b)||on(a+1,b)||on(a,b-1)||on(a,b+1)))x.fillRect(a,b,1,1);if(after)after(x);return c;}

/* ---------- the flowers: a bud that opens in five steps ---------- */
const BEE_FL=[   // petals light, middle, dark; how many, how big, how far out; the heart
  {p:['#f4a7b9','#eba3bb','#b97a8c'],n:6,r:3.6,d:6,h:['#ffd23f','#f2a03a'],hr:3},     // pink cosmos
  {p:['#ffd23f','#f2a03a','#cf7652'],n:10,r:2.6,d:7,h:['#8a5a36','#5a3420'],hr:4},    // sunflower
  {p:['#ffffff','#eef3f2','#cfd6da'],n:8,r:2.8,d:6.6,h:['#ffd23f','#f2a03a'],hr:3},   // daisy
  {p:['#ff5fa8','#e8506c','#b97a8c'],n:5,r:4.4,d:5.4,h:['#f6ead2','#f2d16b'],hr:2},   // rose mallow
  {p:['#c9a6e8','#8fa0d6','#6a3aa0'],n:7,r:3.2,d:6.4,h:['#ffd23f','#f2a03a'],hr:3}];  // aster
const beeHeads=BEE_FL.map(F=>[0,1,2,3,4].map(o=>beeArt(27,27,x=>{
  if(!o){beeDisc(x,13,12,5,F.p[2]);beeR(x,11,6,4,1,F.p[1]);beeDisc(x,12,11,4.2,F.p[1]);beeDisc(x,11,10,2,F.p[0]);beeR(x,13,7,1,8,F.p[2]);beeR(x,16,9,1,6,F.p[2]);
    beeR(x,8,14,2,3,'#5c9a3c');beeR(x,12,14,2,3,'#5c9a3c');beeR(x,17,14,2,3,'#3c8a3a');beeR(x,8,16,11,2,'#5c9a3c');beeR(x,10,18,7,1,'#3c8a3a');return;}
  const k=[0,.5,.72,.9,1][o],d=F.d*k,r=F.r*(.7+.3*k),P=[];for(let i=0;i<F.n;i++){const a=i/F.n*Math.PI*2-Math.PI/2;P.push([13+Math.cos(a)*d,13+Math.sin(a)*d]);}
  P.forEach(q=>beeDisc(x,q[0],q[1],r,F.p[2]));P.forEach(q=>beeDisc(x,q[0]*.94+13*.06,q[1]*.94+13*.06-.4,r-.9,F.p[1]));P.forEach(q=>{if(q[0]+q[1]<27)beeDisc(x,q[0]*.94+13*.06,q[1]*.94+13*.06-.6,r-1.8,F.p[0]);});
  beeDisc(x,13,13,F.hr*k+.6,F.h[1]);beeDisc(x,12.4,12.4,F.hr*k-.6,F.h[0]);})));
const beeLeaf=beeArt(13,8,x=>{[[2,5,9],[1,4,9],[2,3,8],[4,2,6]].forEach(q=>beeR(x,q[0],q[1],q[2],1,'#6f9f4a'));beeR(x,2,5,8,1,'#3c8a3a');beeR(x,5,2,4,1,'#8fd17c');beeR(x,3,4,6,1,'#3c8a3a');});
/* the hanging flower: one big bell with a flared, scalloped rim, ribs and golden stamens (Sisi, 25 Dec 2026: clusters looked like grapes) */
const beeBell=[['#f7d3b5','#f4a7b9','#eba3bb','#b97a8c'],['#fffdf7','#c9a6e8','#8fa0d6','#6a3aa0'],['#ffffff','#fffdf7','#eef3f2','#cfd6da']].map(C=>beeArt(27,30,x=>{
  beeR(x,12,22,1,5,'#f2a03a');beeR(x,14,22,1,5,'#f2a03a');beeR(x,11,26,2,2,'#ffd23f');beeR(x,14,26,2,2,'#ffd23f');                    // stamens
  const W=[4,5,6,6,7,7,7,7,8,8,8,9,9,10,11,11];W.forEach((w,i)=>{const y=5+i;beeR(x,13-w,y,w*2+1,1,C[1]);beeR(x,13+Math.round(w*.45),y,w-Math.round(w*.45)+1,1,C[2]);beeR(x,13+w-1,y,2,1,C[3]);if(i>1&&i<13)beeR(x,13-w+2,y,2,1,C[0]);});
  [[4,21],[10,22],[16,22],[22,21]].forEach(([a,y],k)=>{beeDisc(x,a,y,2.6,C[k<2?1:2]);beeR(x,a-1,y+2,3,1,C[3]);});                       // the rim's petals
  beeR(x,9,10,1,10,C[2]);beeR(x,16,10,1,10,C[3]);
  beeR(x,9,2,9,3,'#5c9a3c');beeR(x,7,4,3,3,'#5c9a3c');beeR(x,12,4,3,4,'#5c9a3c');beeR(x,17,4,3,3,'#3c8a3a');beeR(x,10,2,4,1,'#8fd17c');beeR(x,12,0,3,2,'#3c8a3a');}));

/* ---------- the bee: wings up, middle, down; nose up, level, down (its columns slide, so pixels stay whole) ---------- */
const beeBees=(body,low)=>[-1,0,1,2].map(tilt=>[0,1,2,3].map(wing=>beeArt(28,30,x=>{
  const c=beeCv(28,30),b=c.getContext('2d');
  const oval=(cx,cy,rx,ry,col)=>{b.fillStyle=col;for(let y=-ry;y<=ry;y++){const w=Math.round(rx*Math.sqrt(1-(y/(ry+.6))**2));b.fillRect(cx-w,cy+y,w*2+1,1);}};
  oval(13,16,8,5,low);oval(13,15,8,4,body);b.globalCompositeOperation='source-atop';
  beeR(b,7,10,3,12,BEE_INK);beeR(b,12,10,3,12,BEE_INK);beeR(b,10,11,2,1,'#fffdf7');beeR(b,15,11,3,1,'#fffdf7');b.globalCompositeOperation='source-over';
  beeR(b,3,15,2,1,BEE_INK);                                                             // sting
  if(wing===3){beeR(b,16,13,1,1,BEE_INK);beeR(b,18,13,1,1,BEE_INK);beeR(b,17,14,1,1,BEE_INK);beeR(b,16,15,1,1,BEE_INK);beeR(b,18,15,1,1,BEE_INK);}   // dizzy
  else{beeR(b,17,13,2,3,BEE_INK);beeR(b,17,13,1,1,'#ffffff');}
  beeR(b,19,17,2,1,'#e8506c');
  for(let i=0;i<28;i++)x.drawImage(c,i,0,1,30,i,Math.round((i-13)*tilt*.3),1,30);
  const W=beeCv(28,30),w=W.getContext('2d'),dy=Math.round(-tilt*.6);                                                             // the wing on top, with its own rim
  const wg=[[[9,4,3.4],[8,7,2.6]],[[7,6,3.2],[9,9,2.4]],[[6,10,2.8],[9,11,2]],[[7,6,3.2],[9,9,2.4]]][wing];
  wg.forEach(q=>beeDisc(w,q[0],q[1]+dy,q[2]+1,BEE_INK));wg.forEach(q=>beeDisc(w,q[0],q[1]+dy,q[2],'#cfd6da'));wg.forEach(q=>beeDisc(w,q[0]-.6,q[1]-.6+dy,q[2]-.9,'#ffffff'));x.drawImage(W,0,0);
},x=>{const u=Math.round(4*tilt*.3);[[17,9,1,1],[18,7,1,2],[19,6,2,1],[20,10,1,1],[21,8,1,2],[22,7,2,1]].forEach(q=>beeR(x,q[0],q[1]+u,q[2],q[3],BEE_INK));})));   // feelers, one pixel thin
const beeSprite=beeBees('#ffd23f','#f2a03a');
const beeDrop=beeArt(11,13,x=>{beeDisc(x,5,7,3.4,'#f2a03a');beeR(x,5,2,1,3,'#f2a03a');beeR(x,4,3,3,2,'#f2a03a');beeDisc(x,4.6,6.6,2.4,'#ffd23f');beeR(x,3,5,1,2,'#fffdf7');});
/* the wasp: smaller, pointed, cross eyebrows; two wing beats */
const beeWasp=[0,1].map(w=>beeArt(23,21,x=>{beeDisc(x,14,12,4,'#cf7652');beeDisc(x,14,11,3.4,'#f2a03a');beeR(x,10,9,2,7,BEE_INK);beeR(x,14,8,2,9,BEE_INK);beeR(x,18,11,2,3,'#f2a03a');beeR(x,20,12,1,1,BEE_INK);
  beeDisc(x,7,12,3,'#d9483b');beeR(x,4,11,2,2,'#ffffff');beeR(x,4,12,1,1,BEE_INK);beeR(x,3,9,2,1,BEE_INK);beeR(x,5,10,2,1,BEE_INK);
  beeDisc(x,13,w?6:4,2,'#eef3f2');beeDisc(x,16,w?7:5,2,'#ffffff');}));
/* the honey jar in the corner: ten drops fill it */
const beeJar=[...Array(11)].map((_,n)=>beeArt(20,23,x=>{beeR(x,3,6,14,14,'#eef3f2');beeR(x,2,8,16,10,'#eef3f2');const h=Math.round(n*1.2);if(h){beeR(x,3,19-h+1,14,h,'#f2a03a');beeR(x,2,Math.max(8,20-h),16,Math.max(0,Math.min(h-2,10)),'#f2a03a');beeR(x,3,20-h,14,1,'#ffd23f');}
  beeR(x,4,8,1,8,'#ffffff');beeR(x,4,4,12,2,'#cfd6da');beeR(x,3,1,14,3,'#e8506c');beeR(x,4,1,9,1,'#f4a7b9');}));

/* ---------- the world behind: repeating strips, one set per time of day ---------- */
function beeStrip(w,h,fn){const c=beeCv(w,h);fn(c.getContext('2d'));return c;}
function beeWorld(m,W,H,sat){
  const P=BEE_SKIES[m],gy=H-BEE_GROUND,o={};
  o.sky=beeStrip(W,H,x=>{const n=P.sky.length-1,im=x.createImageData(W,H),rgb=P.sky.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));   // bands with a short dithered seam
    for(let y=0;y<H;y++){const f=Math.min(.999,y/(gy-20))*n,i=Math.floor(f),t=clamp((f-i-.38)/.24,0,1);
      for(let a=0;a<W;a++){const c=rgb[t*16>BEE_BAY[(y&3)*4+(a&3)]+.5?i+1:i],p=(y*W+a)*4;im.data[p]=c[0];im.data[p+1]=c[1];im.data[p+2]=c[2];im.data[p+3]=255;}}
    x.putImageData(im,0,0);
    if(P.night){const r=rng(11);for(let i=0;i<W*gy/900;i++){const a=Math.floor(r()*W),b=sat+22+Math.floor(r()*(gy-130-sat));if(i%4)beeR(x,a,b,1,1,'#f6ead2');else{beeR(x,a-1,b,3,1,'#f6ead2');beeR(x,a,b-1,1,3,'#f6ead2');}}}
    const sx=Math.round(W*.72),sy=[Math.round(gy*.36),Math.round(gy*.45),gy-56,sat+56][m];
    if(P.night){const c=beeCv(24,24),q=c.getContext('2d');beeDisc(q,11,12,10,'#f6ead2');q.globalCompositeOperation='destination-out';beeDisc(q,16,9,8,'#000000');x.drawImage(c,sx-11,sy-12);}else if(m===2){beeDisc(x,sx,sy,15,'#f2d16b');beeDisc(x,sx-1,sy-2,12,'#f6ead2');}   // evening: big, low, behind the mountains
    else{for(let b=-17;b<=17;b++)for(let a=-17;a<=17;a++){const r=Math.hypot(a,b),k=Math.atan2(b,a)/Math.PI*4,t=Math.abs(k-Math.round(k))*2;if(r<16.5-t*7.5)beeR(x,sx+a,sy+b,1,1,'#f2a03a');}   // eight pointed rays that grow out of the disc
      beeDisc(x,sx,sy,9,'#ffd23f');beeDisc(x,sx,sy,6,'#f2d16b');}});
  o.clouds=[[44,15,[[10,10,5],[19,7,7],[29,8,6],[36,11,4]]],[30,11,[[7,7,4],[15,5,5],[23,7,3.4]]]].map(([w,h,D])=>beeStrip(w+2,h+2,x=>{
    D.forEach(q=>beeDisc(x,q[0],q[1],q[2],P.cl[2]));D.forEach(q=>beeDisc(x,q[0],q[1]-1,q[2]-.4,P.cl[1]));D.forEach(q=>beeDisc(x,q[0]-1,q[1]-2,q[2]-1.6,P.cl[0]));x.clearRect(0,h-2,w+2,4);beeR(x,D[0][0]-3,h-3,D[D.length-1][0]-D[0][0]+6,1,P.cl[2]);}));
  const wave=(n,...q)=>i=>q.reduce((s,[a,k,p])=>s+a*Math.sin(i/n*Math.PI*2*k+p),0);
  o.far=beeStrip(240,70,x=>{const f=wave(240,[13,1,0],[9,3,1],[4,7,2]);for(let i=0;i<240;i++){const y=Math.round(28-f(i));beeR(x,i,y,1,70-y,P.far[0]);const z=y+10+Math.round(4*Math.sin(i/240*Math.PI*18)+5*Math.sin(i/240*Math.PI*6));beeR(x,i,z,1,70-z,P.far[1]);}});
  const tree=(x,cx,by,r)=>{beeR(x,cx-1,by-r,3,r+2,m===3?'#3b2a22':'#8a5a36');beeDisc(x,cx,by-r*1.7,r,P.tree[2]);beeDisc(x,cx-1,by-r*1.7-1,r-1,P.tree[1]);beeDisc(x,cx-r*.3,by-r*2,r*.5,P.tree[0]);};
  o.hill=beeStrip(300,64,x=>{const f=wave(300,[9,1,.5],[5,2,2]),y=i=>Math.round(30-f(i));for(let i=0;i<300;i++){beeR(x,i,y(i),1,64,P.hill[0]);const z=y(i)+13+Math.round(3*Math.sin(i/300*Math.PI*8));beeR(x,i,z,1,64,P.hill[1]);}
    [[22,7],[38,5],[118,6],[212,8],[230,6],[272,5]].forEach(([a,r])=>tree(x,a,y(a)+3,r));
    const a=156,b=y(156)+5,lit=m>1;                                                    /* a cottage like the one at home */
    beeR(x,a,b-12,20,13,m===3?'#8fa0d6':'#f6ead2');beeR(x,a+16,b-12,4,13,m===3?'#7a90c2':'#d9c4a3');for(let i=0;i<9;i++)beeR(x,a-3+i,b-12-i,26-i*2,1,i<2?'#b97a8c':m===3?'#b97a8c':'#e8506c');beeR(x,a+15,b-23,3,7,'#8a5a36');
    beeR(x,a+8,b-7,4,8,'#8a5a36');beeR(x,a+2,b-8,4,4,lit?'#ffd23f':'#7fb2e8');beeR(x,a+14,b-8,4,4,lit?'#ffd23f':'#7fb2e8');});
  o.bush=beeStrip(180,30,x=>{const r=rng(5),B=[];for(let i=0;i<180;i+=11)B.push([i+4,17+Math.floor(r()*5),7+Math.floor(r()*4)]);
    [2,1,0].forEach((c,k)=>B.forEach(q=>[-180,0,180].forEach(s=>k<2?beeDisc(x,q[0]+s-k,q[1]-k,q[2]-k*1.5,P.tree[c]):q[2]>8&&beeDisc(x,q[0]+s-3,q[1]-4,q[2]*.35,P.tree[c]))));beeR(x,0,22,180,8,P.tree[2]);});
  const [g0,g1,g2,g3]=P.gr;
  o.ground=beeStrip(144,BEE_GROUND+6,x=>{const r=rng(9);beeR(x,0,6,144,BEE_GROUND,g1);beeR(x,0,6,144,2,g0);beeR(x,0,17,144,20,g2);
    for(let i=0;i<144;){const w=7+Math.floor(r()*14);beeR(x,i,17,Math.min(w,144-i),1,g1);if(w>12)beeR(x,i+3,18,Math.min(w-7,141-i),1,g1);i+=w+4+Math.floor(r()*9);}
    for(let i=4;i<140;i+=9+Math.floor(r()*12)){const h=3+Math.floor(r()*3);beeR(x,i,6-h,1,h+1,g2);beeR(x,i+2,7-h,1,h,g1);beeR(x,i-2,8-h,1,h-1,g3);}
    [[20,13,0],[62,12,2],[88,14,4],[128,13,1]].forEach(([a,b,k])=>{const F=BEE_FL[k];beeR(x,a,b+2,1,3,g3);beeR(x,a-1,b,3,1,F.p[0]);beeR(x,a,b-1,1,3,F.p[0]);beeR(x,a,b,1,1,F.h[0]);});});
  const ch=sat+BEE_CROWN;
  o.crown=beeStrip(168,ch+12,x=>{const r=rng(3),B=[];for(let i=0;i<168;i+=12)B.push([i+5,ch-5+Math.floor(r()*5),6+Math.floor(r()*4)]);beeR(x,0,0,168,ch-3,g2);
    [[g3,1,0],[g2,-1,1.4]].forEach(([c,d,s])=>B.forEach(q=>[-168,0,168].forEach(z=>beeDisc(x,q[0]+z,q[1]+d,q[2]-s,c))));
    B.forEach((q,i)=>{const a=q[0]-4,b=q[1]-3;beeR(x,a+1,b-1,4,1,g1);beeR(x,a,b,2,2,g1);if(i%2){beeR(x,a+5,b-9,4,1,g1);beeR(x,a+4,b-8,2,2,g1);}});for(let y=ch-20,k=0;y>-4;y-=11,k++)for(let a=k%2*8;a<168;a+=17){beeR(x,a+1,y,4,1,g1);beeR(x,a,y+1,2,2,g1);}});
  return o;
}
const beeMask=[...Array(17)].map((_,n)=>{const c=beeCv(4,4),x=c.getContext('2d');x.fillStyle='#000000';BEE_BAY.forEach((b,i)=>{if(b<n)x.fillRect(i&3,i>>2,1,1);});return c;});

const beeBubble=beeStrip(39,39,x=>{for(let b=-19;b<=19;b++)for(let a=-19;a<=19;a++){const r=Math.hypot(a,b);if(r>=16.6&&r<19)beeR(x,19+a,19+b,1,1,r<17.6?'#fffdf7':r<18.2||a+b<0?'#ffd23f':'#f2a03a');}beeR(x,8,9,3,2,'#fffdf7');beeR(x,7,11,2,3,'#fffdf7');});
const BEE_TRAIL=['#e8506c','#f2a03a','#ffd23f','#fffdf7'];
const BEE={
  full:true,ownHud:true,quiet:true,minW:130,minH:200,W:130,H:281,sat:0,hud(){},
  size(W,H,sat){if(this.worlds&&W===this.W&&H===this.H&&sat===this.sat)return;const y=this.y/this.H;this.W=W;this.H=H;this.sat=sat;this.worlds=[];this.tmp=beeCv(W,H);if(this.cols)this.y=y*H;},
  world(m){return this.worlds[m]||(this.worlds[m]=beeWorld(m,this.W,this.H,this.sat));},
  bx(){return Math.min(110,Math.floor(this.W*.3));},gy(){return this.H-BEE_GROUND;},
  reset(){this.y=Math.round((this.H-BEE_GROUND+this.sat+BEE_CROWN)/2);this.vy=0;this.t=0;this.road=0;this.cols=[];this.speed=63;this.wing=0;this.bits=[];this.drops=[];this.wasps=[];this.trail=[];this.n=0;this.mid=this.y;
    this.passed=0;this.honey=0;this.rush=0;this.end=this.bx()+60;
    this.mood=0;this.from=0;this.fade=1;this.ph='fly';this.phT=0;this.shake=0;this.soap=0;this.clock=this.clock||0;arcSeed=(Date.now()%9999)+1;if(this.duo)this.duo.start();this.fill();if(arcState==='idle')this.front();},
  begin(){this.tap();},
  rnd(){return this.duo?this.duo.rnd():arcRnd();},   // two bees: both screens grow the same meadow
  /* what the first card says: only your best, if you have one */
  front(){const b=arcBest('bee');arcMsg.textContent=b?'Best '+b:'';arcGo.textContent='Fly';},
  tap(){if(this.ph!=='fly')return;this.vy=-117;this.wing=.16;if(this.duo)this.duo.sendT=0;try{Sfx.tick();}catch(e){}},
  score(n){if(this.ph==='fly')arcPoints(n);
    if(++this.passed%10===0){this.from=this.mood;this.mood=(this.mood+1)%BEE_SKIES.length;this.fade=0;}},
  puff(x,y,C,n){for(let i=0;i<n;i++){const a=i/n*Math.PI*2+arcRnd();this.bits.push({x,y,vx:Math.cos(a)*(20+arcRnd()*22),vy:Math.sin(a)*(20+arcRnd()*22)-14,t:.45+arcRnd()*.3,c:C[i%C.length]});}},
  fill(){while(this.end<this.W+130)this.add();},
  add(){   // the next pair: a flower from below, a bell from above, never too far from the last gap, honey on the way there
    const n=this.n++,gap=Math.max(52,82-n*1.2),mid0=(this.gy()+this.sat+BEE_CROWN)/2,hh=this.duo?this.duo.hh:mid0*2-2*(this.sat+BEE_CROWN),lid=mid0-hh/2,gy=mid0+hh/2,top=lid+20+gap/2,bot=gy-30-gap/2,c=(top+bot)/2,r=Math.min(20+n*5,55,(bot-top)/2);
    const m=clamp(c-r+this.rnd()*r*2,this.mid-58,this.mid+58),wasp=n>=12&&n%3===0,D=(wasp?142:96)+this.rnd()*22,x0=this.end,k0=this.mid;
    this.end+=D;this.mid=m;this.cols.push({x:this.end,m,gap,sw:n>=6&&n%2===0?Math.min(13,5+n*.4):0,ph:this.rnd()*6,g:m-gap/2,b:m+gap/2,done:false,o:0,k:Math.floor(this.rnd()*BEE_FL.length),w:Math.floor(this.rnd()*3),f:this.rnd()<.5});
    if(wasp){const c0=(k0+m)/2,up=c0-lid>gy-c0?1:0,w=c0+(up?-32:32);this.wasps.push({x:x0+D/2,m:w,y:w,up,a:Math.min(20,10+n*.3),ph:this.rnd()*6});}   // beside the straight way, on the side with more room
    else{const bow=n%3===1?(this.rnd()<.5?-1:1)*16:0;[.28,.5,.72].forEach((f,i)=>{const e=f*f*(3-2*f);this.drops.push({x:x0+D*f,y:clamp(k0+(m-k0)*e+(i===1?bow:bow*.6),lid+14,gy-14)});});}},
  sip(q){   // each drop in a row sounds one step higher
    this.puff(q.x,q.y,['#ffd23f','#fffdf7'],5);try{Sfx.harvest(Math.min(6,this.honey*.7|0));}catch(e){}
    if(this.rush>0)return;if(this.duo)this.duo.sip();else if(++this.honey>=10)this.feast();},
  feast(){this.honey=10;this.rush=5;this.shake=.15;this.puff(this.bx(),this.y,['#ffd23f','#f2a03a','#fffdf7'],16);buzz('win');try{Sfx.yay();}catch(e){}},
  smash(c){c.gone=true;const F=BEE_FL[c.k],W=['#c9a6e8','#f4a7b9','#ffffff'][c.w];for(let y=c.b+6,i=0;y<this.gy()&&i<5;y+=14,i++)this.puff(c.x,y,i?['#5c9a3c','#8fd17c']:[F.p[0],F.p[1],'#ffd23f'],i?4:12);for(let y=c.g-6,i=0;y>this.sat&&i<4;y-=14,i++)this.puff(c.x,y,i?['#5c9a3c',W]:[W],i?4:10);
    this.shake=.12;buzz('tap');try{Sfx.pluck();}catch(e){}},
  step(dt){
    this.wing=Math.max(0,this.wing-dt);this.shake=Math.max(0,this.shake-dt);
    this.bits.forEach(b=>{b.t-=dt;b.vy+=90*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;});this.bits=this.bits.filter(b=>b.t>0);this.fade=Math.min(1,this.fade+dt/1.4);
    this.cols.forEach(c=>{if(c.done)c.o=Math.min(1,c.o+dt*4);});
    if(this.ph==='fall'){   // a moment of shock, then it tumbles into the grass
      this.phT+=dt;if(this.phT<.12)return true;const fl=this.gy()-3;this.vy+=420*dt;this.y+=this.vy*dt;
      if(this.y>fl){this.y=fl;this.vy=this.vy>90?-this.vy*.35:0;}return this.phT<1.1;}
    if(this.duo&&this.duo.tick(dt))return true;   // the countdown
    const flies=this.ph==='fly';this.t+=dt;const bx=this.bx(),rush=this.rush>0,want=(63+Math.min(50,this.passed*1.5))*(rush?1.9:1);this.speed+=(want-this.speed)*Math.min(1,dt*6);
    if(rush){this.rush-=dt;this.honey=Math.max(0,Math.ceil(this.rush*2));   // it ends only with free air ahead: with the bubble the bee is safe, without it never (Sisi, 25 Dec 2026: "Biene stirbt nicht?")
      if(this.rush<=0){const near=q=>q.x>bx-16&&q.x<bx+80;if(this.cols.some(near)||this.wasps.some(q=>!q.off&&near(q)))this.rush=.001;else{this.rush=0;for(let i=0;i<14;i++){const k=i/7*Math.PI;this.bits.push({x:bx+Math.cos(k)*17,y:this.y-2+Math.sin(k)*17,vx:Math.cos(k)*46,vy:Math.sin(k)*46-12,t:.5,c:i%2?'#ffd23f':'#fffdf7'});}buzz('tap');try{Sfx.bub();}catch(e){}   // the bubble pops
        if(this.y>this.gy()-34)this.vy=-117;}}}
    const d=this.speed*dt+(this.duo?this.duo.pull(dt):0);this.road+=d;this.end-=d;if(flies){this.vy=Math.min(260,this.vy+345*dt);this.y+=this.vy*dt;}
    const lid=this.sat+BEE_CROWN+3,strong=rush||this.soap>0||!flies;if(this.y<lid){this.y=lid;this.vy=Math.max(0,this.vy);}
    if(strong&&flies&&this.y>this.gy()-6){this.y=this.gy()-6;this.vy=-130;}   // in the rush it bounces off the grass
    this.trail.forEach(q=>q.x-=d);this.trail=this.trail.filter(q=>q.x>-4);if(rush)this.trail.push({x:bx-8,y:this.y});else if(this.trail.length)this.trail.splice(0,2);
    this.cols.forEach(c=>{c.x-=d;if(c.sw){const m=c.m+Math.sin(this.t*1.7+c.ph)*c.sw;c.g=m-c.gap/2;c.b=m+c.gap/2;}
      if(!c.done&&c.x<bx+(rush?10:0)){c.done=true;this.score(rush?2:1);if(rush)this.smash(c);else{this.puff(c.x,c.b+10,[BEE_FL[c.k].p[0],'#ffd23f'],7);try{Sfx.coin(false);}catch(e){}}}});
    this.cols=this.cols.filter(c=>c.x>-16&&!c.gone);
    this.drops=this.drops.filter(q=>{q.x-=d;if(rush&&q.x<bx+46&&q.x>bx-20){q.y+=(this.y-q.y)*Math.min(1,dt*14);}   // the rush pulls honey in
      if(flies&&Math.abs(q.x-bx)<13&&Math.abs(q.y-this.y)<13){this.sip(q);return false;}return q.x>-10;});
    this.wasps=this.wasps.filter(w=>{w.x-=d;if(w.off){w.off+=dt;w.x+=170*dt;w.y-=150*dt;return w.off<1.2;}w.y=w.m+Math.sin(this.t*2+w.ph)*w.a;
      if(rush&&Math.abs(w.x-bx)<20&&Math.abs(w.y-this.y)<24){w.off=.01;this.puff(w.x,w.y,['#ffd23f','#ffffff'],8);buzz('tap');try{Sfx.hop();}catch(e){}}return w.x>-14;});
    this.fill();
    const hit=!strong&&(this.y>this.gy()-4||this.cols.some(c=>{const a=Math.abs(c.x-bx),y=this.y;return y-4<c.g&&a<(y+4>c.g-22?14:10)||y+4>c.b&&a<(y-4<c.b+16?12:10);})||this.wasps.some(w=>!w.off&&Math.abs(w.x-bx)<12&&Math.abs(w.y-this.y)<9));
    if(hit&&this.duo&&this.duo.caught())return true;   // two bees: a bubble catches you, your friend can free you
    if(hit){this.ph='fall';this.phT=0;this.shake=.22;this.vy=-95;this.puff(bx,this.y,['#ffd23f','#fffdf7'],8);buzz('double');try{Sfx.drop();}catch(e){}}
    return true;
  },
  back(x,m){const w=this.world(m),W=this.W,gy=this.gy(),run=(c,s,y)=>{for(let a=-(Math.floor(s)%c.width);a<W;a+=c.width)x.drawImage(c,a,y);},r=this.road+this.clock*4;
    x.drawImage(w.sky,0,0);
    const span=W+60,hi=this.sat+34,lo=gy-150;for(let i=0;i<Math.ceil(span/62);i++){const a=((i*62+(i%2)*14-r*.08-this.clock*1.5)%span+span)%span-50;x.drawImage(w.clouds[i%2],Math.round(a),Math.round(hi+Math.max(20,lo-hi)*[.1,.62,.34,.9][i%4]));}
    run(w.far,r*.1,gy-66);run(w.hill,r*.22+120,gy-52);run(w.bush,r*.5,gy-20);},
  frontLayer(x,m){const w=this.world(m),W=this.W;for(let a=-(Math.floor(this.road)%144);a<W;a+=144)x.drawImage(w.ground,a,this.gy()-6);
    for(let a=-(Math.floor(this.road)%168);a<W;a+=168)x.drawImage(w.crown,a,0);},
  /* from one time of day to the next pixel by pixel, never see-through */
  layer(fn){const x=arcX;if(this.fade>=1)return fn.call(this,x,this.mood);fn.call(this,x,this.from);const t=this.tmp.getContext('2d');t.globalCompositeOperation='source-over';t.clearRect(0,0,this.W,this.H);fn.call(this,t,this.mood);
    t.globalCompositeOperation='destination-in';t.fillStyle=t.createPattern(beeMask[Math.floor(this.fade*16)],'repeat');t.fillRect(0,0,this.W,this.H);x.drawImage(this.tmp,0,0);},
  column(c){const x=arcX,a=Math.round(c.x),g=Math.round(c.g),b=Math.round(c.b),gy=this.gy(),o=Math.round(c.o*4);
    for(let y=0;y<g-26;y++){const s=Math.round(Math.sin(y*.16+c.k)*1.4);x.fillStyle=BEE_INK;x.fillRect(a-2+s,y,5,1);x.fillStyle='#5c9a3c';x.fillRect(a-1+s,y,2,1);x.fillStyle='#3c8a3a';x.fillRect(a+1+s,y,1,1);}
    for(let y=g-44,i=0;y>this.sat;y-=19,i++)this.leaf(a,y,i%2);
    x.drawImage(beeBell[c.w],a-13,g-28);
    beeR(x,a-2,b+16,5,gy-b-12,BEE_INK);beeR(x,a-1,b+16,2,gy-b-12,'#5c9a3c');beeR(x,a+1,b+16,1,gy-b-12,'#3c8a3a');
    for(let y=b+27,i=c.f?1:0;y<gy-8;y+=17,i++)this.leaf(a,y,i%2);
    const pop=c.o>0&&c.o<1?Math.round(Math.sin(c.o*Math.PI)*3):0;x.drawImage(beeHeads[c.k][o],a-13-pop,b-3-pop,27+pop*2,27+pop*2);},
  leaf(a,y,left){const x=arcX;if(left){x.save();x.translate(a-1,y);x.scale(-1,1);x.drawImage(beeLeaf,0,0);x.restore();}else x.drawImage(beeLeaf,a+2,y);},
  draw(){
    const x=arcX,now=performance.now()/1000;this.clock+=clamp(now-(this.last||now),0,.05);this.last=now;
    const idle=arcState==='idle',fall=this.ph==='fall',bx=this.bx();
    x.save();if(this.shake>0)x.translate(Math.round(Math.sin(this.shake*70)*2),0);
    this.layer(this.back);this.cols.forEach(c=>this.column(c));this.layer(this.frontLayer);
    this.drops.forEach(q=>x.drawImage(beeDrop,Math.round(q.x)-5,Math.round(q.y-7+Math.sin(this.clock*4+q.x*.05))));
    this.wasps.forEach(w=>x.drawImage(beeWasp[Math.floor(this.clock*18)%2],Math.round(w.x)-11,Math.round(w.y)-11));
    this.trail.forEach((q,i)=>{if(!i)return;const p=this.trail[i-1],a=Math.round(p.x),w=Math.max(1,Math.round(q.x)-a);BEE_TRAIL.forEach((c,k)=>beeR(x,a,q.y-6+k*3,w,3,c));});   // a ribbon of honey behind the bee
    this.bits.forEach(b=>beeR(x,b.x,b.y,b.t>.25?2:1,b.t>.25?2:1,b.c));
    const y=Math.round(this.y+(idle?Math.sin(this.clock*2.6)*5:0)),tilt=idle?0:fall?2:this.vy<-30?-1:this.vy>150?2:this.vy>70?1:0,wing=fall||this.ph==='bub'?3:this.wing>.08?0:[0,1,2,1][Math.floor(this.clock*22)%4];
    if(this.rush>0&&(this.rush>1.2||Math.floor(this.clock*10)%2))x.drawImage(beeBubble,bx-19,y-21);   // the honey bubble: safe; it flickers before it bursts
    if(this.duo)this.duo.draw(x,bx,y);
    x.drawImage(beeSprite[tilt+1][wing],bx-13,y-15);
    if(fall&&this.phT>.2)for(let i=0;i<3;i++){const a=this.clock*6+i*2.1,sx=Math.round(bx+Math.cos(a)*10),sy=Math.round(y-13+Math.sin(a)*3);beeR(x,sx-1,sy,3,1,'#ffd23f');beeR(x,sx,sy-1,1,3,'#ffd23f');}
    if(arcState==='play'){const full=this.rush>0,up=full?Math.round(Math.abs(Math.sin(this.clock*9))*2):0;x.drawImage(beeJar[clamp(this.honey,0,10)],5,this.sat+5-up);}
    x.restore();
  },
};
ARC_GAMES.bee=BEE;
/* for the tests: what is going on, and a hand on the next gap */
window.__beeHoney=n=>{BEE.honey=clamp(n,0,9);BEE.drops.push({x:BEE.bx()+2,y:BEE.y});};
window.__beeWall=()=>{const c=BEE.cols.find(c=>c.x>BEE.bx());c.x=BEE.bx()+30;c.sw=0;c.g=BEE.H-60;c.b=BEE.H-30;};
window.__bee=()=>({open:arcK==='bee',st:arcState,score:arcScore,ph:BEE.ph,y:BEE.y,w:BEE.W,h:BEE.H,mood:BEE.mood,honey:BEE.honey,rush:BEE.rush,n:BEE.passed,gap:(BEE.cols||[]).filter(c=>c.x>BEE.bx()-11).map(c=>[c.g,c.b,c.x-BEE.bx()])[0]||null});
