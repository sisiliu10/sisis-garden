/*5fa52b2ed1*/









CF3_NAT.x0=-560;CF3_NAT.x1=CFW+560;CF3_NAT.y0=-80;CF3_NAT.y1=CF_TB+150;
const CY={
path:[[CF_DX,CF_TB+2],[CF_DX-1,CF_TB+16],[CF_DX-8,CF_TB+28],[CF_DX-28,CF_TB+38],[CF_DX-62,CF_TB+44],[CF_DX-104,CF_TB+50],[CF_DX-150,CF_TB+62],[CF_DX-196,CF_TB+80],[CF_DX-232,CF_TB+104],[CF_DX-262,CF_TB+140]],
terrPath:[[CF_DX-62,CF_TB+44],[-62,CF_TB+16],[-66,CF_TB+6]],
herbPath:[[-74,262],[-80,240],[-86,218],[-84,196]],
stones:[[248,358],[260,346],[270,333],[278,320],[288,308],[300,300]],
terr:{x0:-116,x1:-22,y0:266,y1:340},
table1:[-92,292],table2:[-46,318],parasol:[-92,292],post:[-120,262],wallHook:[-3,244],
beds:[[-126,150,46,18],[-80,176,40,16]],compost:[-40,150],can:[-48,206],herbSign:[-132,182],
oak:[-222,150,27],swing:[-192,-180,174,200],picnic:[-246,216],
birches:[[-262,-26,10],[-236,-8,12],[-278,18,9],[-204,-32,8]],
fenceY:CF_TB+20,gate:[8,40],bike:[-46,CF_TB+16],
apples:[[284,30,15],[334,62,17],[296,108,14]],ladder:[348,92],crate:[318,136],hives:[[384,118],[400,128]],
pond:[340,282,48,20],bench:[302,236],willow:[402,250,20],
line:[[418,206],[486,212]],shed:[452,76],barrow:[432,92],wood:[508,74],
bales:[[476,312],[590,232],[624,250]],farTrees:[[-470,120,22],[-430,300,18],[680,140,20],[640,330,24],[-520,250,20]],
lamp:[[272,264]],deck:[[-98,300],[-62,306]],sign:[CF_DX+44,CF_TB+14],frontBed:[88,212,CF_TB+12],
};

function cyPath(pts,w,edge,fill,pebble,r){const step=(f)=>{for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],n=Math.ceil(Math.hypot(bx-ax,by-ay));
for(let k=0;k<=n;k++){const u=k/n,x=Math.round(ax+(bx-ax)*u),y=Math.round(ay+(by-ay)*u);f(x,y,i,k);}}};
const hw=Math.max(2,Math.round(w/2));
step((x,y)=>ell(x,y,hw+1,Math.max(1,Math.round(hw*.62)),edge));
step((x,y,i,k)=>ell(x,y,hw,Math.max(1,Math.round(hw*.62))-((k+i)%7===0?1:0),fill));
step((x,y,i,k)=>{if(pebble&&(k*7+i*3)%11===0){const px=x-hw+2+Math.floor(r()*(2*hw-3)),py=y-1+Math.floor(r()*3);R(px,py,2,1,pebble);}});}
function cyShadow(x,y,rx,ry,a){X.globalAlpha=a||.22;ell(x,y,rx,ry,'#1f5a2e');X.globalAlpha=1;}

function cyTree(x,y,r,win,o){o=o||{};const c=o.col||['#2f7a3a','#3c8a3a','#4f9e43','#84bc52'],tr=o.trunk||'#6e4632',rr=rng(x*13+y*7+r);
cyShadow(x+3,y+r+2,Math.round(r*1.05),Math.max(3,Math.round(r*.28)),.24);
const th=o.th||Math.round(r*.7),tw=o.tw||Math.max(3,Math.round(r/5));
R(x-Math.floor(tw/2),y+r-th+4,tw,th,tr);R(x-Math.floor(tw/2),y+r-th+4,1,th,shade(tr,.18));R(x+Math.ceil(tw/2)-1,y+r-th+4,1,th,shade(tr,-.2));
R(x-Math.floor(tw/2)-2,y+r+3,2,1,tr);R(x+Math.ceil(tw/2),y+r+3,2,1,tr);
const lobes=[[0,0,r]];for(let i=0;i<5;i++){const a=i*1.26+rr()*.5,d=r*.55;lobes.push([Math.round(Math.cos(a)*d),Math.round(Math.sin(a)*d*.8)-1,Math.round(r*.55+rr()*r*.12)]);}
lobes.forEach(([dx,dy,lr])=>disc(x+dx,y+dy,lr,c[0]));
lobes.forEach(([dx,dy,lr])=>disc(x+dx-1,y+dy-1,lr-1,c[1]));
lobes.forEach(([dx,dy,lr])=>{if(dx<=0||dy<0)disc(x+dx-2,y+dy-2,Math.max(1,lr-3),c[2]);});
lobes.forEach(([dx,dy,lr])=>{if(dx<0&&dy<=0)disc(x+dx-Math.round(lr*.35),y+dy-Math.round(lr*.4),Math.max(1,Math.round(lr*.32)),c[3]);});
for(let i=0;i<Math.round(r*1.4);i++){const a=rr()*6.28,d=rr()*r*.9;R(Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d*.85),1,1,rr()<.5?c[0]:c[2]);}
if(o.fruit&&!win)for(let i=0;i<o.fruit;i++){const a=rr()*6.28,d=rr()*r*.8;const fx=Math.round(x+Math.cos(a)*d),fy=Math.round(y+Math.sin(a)*d*.8);R(fx,fy,2,2,'#d9483b');R(fx,fy,1,1,'#cf7652');}
if(win)lobes.forEach(([dx,dy,lr])=>{if(dy<=0)snowCap(x+dx,y+dy,lr);});}
function cyBirch(x,y,r,win){const rr=rng(x*5+y);cyShadow(x+2,y+r+14,r,2,.18);
R(x-1,y,3,r+14,'#eef3f2');R(x+1,y,1,r+14,'#cfd6da');for(let k=4;k<r+12;k+=3+Math.floor(rr()*3))R(x-1+Math.floor(rr()*2),y+k,2,1,'#4a3830');
const c=['#4f9e43','#84bc52','#8fd17c','#b8e0a8'];[[0,0,r],[-4,3,r-3],[4,2,r-3],[0,-4,r-4]].forEach(([dx,dy,lr])=>disc(x+dx,y+dy,lr,c[0]));
[[0,0,r-1],[-4,3,r-4],[4,2,r-4]].forEach(([dx,dy,lr])=>disc(x+dx-1,y+dy-1,lr,c[1]));disc(x-3,y-3,Math.max(1,Math.round(r*.45)),c[2]);R(x-4,y-5,2,1,c[3]);
for(let i=0;i<10;i++){const a=rr()*6.28,d=rr()*r;R(Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d),1,1,c[rr()<.5?0:2]);}
if(win)snowCap(x,y-2,r-1);}

function cyBloom(cx,cy,n,pal,win,r){for(let k=0;k<n;k++){const fx=Math.round(cx+(r()*2-1)*(4+n)),fy=Math.round(cy+(r()*2-1)*(2+n*.4));
R(fx,fy+1,1,2,'#3c8a3a');if(win){if(r()<.2){R(fx,fy,2,1,'#b97a8c');}else{R(fx,fy,1,1,'#ffffff');R(fx+1,fy+1,1,1,'#eef3f2');}}else{R(fx,fy,1,1,pal[Math.floor(r()*pal.length)]);if(r()<.3)R(fx+1,fy,1,1,'#f6ead2');}}}
function cyTufts(x0,y0,x1,y1,n,r,win){for(let i=0;i<n;i++){const x=Math.round(x0+r()*(x1-x0)),y=Math.round(y0+r()*(y1-y0));if(cf3NatDist(x,y)<10)continue;
const h=2+Math.floor(r()*2);R(x,y-h,1,h,'#6f9f4a');R(x+2,y-h+1,1,h-1,'#6f9f4a');R(x+1,y-h-1,1,h+1,'#4f9e43');if(!win&&r()<.35)R(x+1,y-h-2,1,1,'#b8e0a8');}}
function cyBush(x,y,rr,win,berry){cyShadow(x+2,y+2,rr,2,.2);disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-2,y-rr+1,2,1,'#84bc52');
if(win){snowCap(x,y,rr);if(berry){R(x+1,y,1,1,'#d9483b');R(x-2,y+1,1,1,'#d9483b');}}else if(berry)R(x+1,y-1,1,1,'#f4a7b9');}


function cyTerrace(win,r){const T=CY.terr;
for(let y=T.y0;y<T.y1;){const h=7+Math.floor(r()*3);for(let x=T.x0+((y*3)%6);x<T.x1;){const w=9+Math.floor(r()*6),cxm=x+w/2,cym=y+h/2;
const inside=Math.hypot(Math.max(0,Math.abs(cxm-(T.x0+T.x1)/2)-(T.x1-T.x0)/2+12),Math.max(0,Math.abs(cym-(T.y0+T.y1)/2)-(T.y1-T.y0)/2+16))<16-((x*7+y*3)%5);
if(inside){const c=['#d9c4a3','#b5aa93','#d9c4a3','#bc966c','#dab78c'][Math.floor(r()*5)];R(x,y,w-1,h-1,'#bc966c');R(x,y,w-2,h-2,c);R(x,y,w-2,1,shade(c,.25));
if(win&&r()<.5)R(x+1,y,w-4,1,'#eef3f2');if(r()<.18)R(x+w-2,y+h-2,1,1,'#7dc46c');}
x+=w;}y+=h;}
[[T.x0+4,T.y0+6],[T.x1-6,T.y0+4],[T.x0+2,T.y1-6]].forEach(([x,y],i)=>{
cyShadow(x+2,y+3,5,1,.25);R(x-3,y-4,7,6,'#cf7652');R(x-3,y-4,7,1,'#cf7652');R(x-4,y-5,9,2,'#cf7652');
if(win){disc(x,y-8,4,'#2f7a3a');disc(x-1,y-9,3,'#3c8a3a');snowCap(x,y-8,4);}
else{for(let k=-3;k<=3;k++){const h=5+((k*k+i)%3);R(x+k,y-5-h,1,h,'#6f9474');R(x+k,y-5-h,1,2,'#c9a6e8');}}});}
function cyBistro(x,y,win){cyShadow(x+2,y+11,8,2,.28);
R(x,y+2,1,9,'#4a3830');ell(x,y+11,4,1,'#4a3830');ell(x,y,8,3,'#4a3830');ell(x,y-1,7,2,win?'#eef3f2':'#f6ead2');R(x-5,y-2,6,1,'#ffffff');
[[-12,1],[10,-1]].forEach(([dx,f])=>{const cx=x+dx;R(cx,y-6,1,14,'#6f9474');R(cx+(f>0?5:-5),y-1,1,9,'#6f9474');R(Math.min(cx,cx+f*5),y+2,6,2,'#6f9474');R(Math.min(cx,cx+f*5),y+2,6,1,'#b8e0a8');
R(cx,y-6,1,1,'#b8e0a8');if(win)R(Math.min(cx,cx+f*5),y+1,6,1,'#eef3f2');});}
function cyParasol(x,y,win){const top=y-34;R(x,top,1,y-top+2,'#a06c48');
if(win){R(x-2,top+4,5,18,'#cf7652');for(let k=0;k<18;k+=4)R(x-2,top+4+k,5,2,'#f6ead2');R(x-1,top+2,3,2,'#ffffff');R(x-2,top+20,5,1,'#c96f6f');return;}
cyShadow(x+4,y+4,18,4,.18);
for(let dy=0;dy<9;dy++){const w=Math.round(3+dy*2.3);for(let dx=-w;dx<=w;dx++){const s=Math.floor((dx+40)/5)%2;R(x+dx,top+2+dy,1,1,s?'#cf7652':'#f6ead2');}}
const w=Math.round(3+8*2.3);for(let dx=-w;dx<=w;dx+=5){R(x+dx,top+11,4,1,Math.floor((dx+40)/5)%2?'#c96f6f':'#d9c4a3');}
R(x-w,top+10,2*w+1,1,'#c96f6f');R(x-1,top,3,2,'#a06c48');}
function cyStringLine(){const [ax,ay]=CY.wallHook,[px,py]=CY.post,pts=[];const n=Math.abs(ax-px);
for(let k=0;k<=n;k++){const u=k/n,x=Math.round(ax+(px-ax)*u),y=Math.round(ay+(py-ay)*u+11*4*u*(1-u));pts.push([x,y]);}return pts;}
function cyLights(){const P=cyStringLine();P.forEach(([x,y])=>R(x,y,1,1,'#2d2d35'));const [px,py]=CY.post;
R(px-1,py,2,34,'#6e4632');R(px-1,py,1,34,'#a06c48');R(px-2,py+33,4,1,'#4a3830');R(CY.wallHook[0]-1,CY.wallHook[1]-1,2,2,'#4a3830');
P.forEach(([x,y],i)=>{if(i%7===3){R(x,y+1,1,1,'#4a3830');R(x,y+2,1,2,'#f7d3b5');}});}


function cyDeck(x,y,i,win){cyShadow(x+3,y+2,9,2,.24);const c=i?['#7a90c2','#f6ead2']:['#cf7652','#f6ead2'];
for(let k=0;k<12;k++){const yy=y-14+k,xx=x-5+Math.round(k*.35);R(xx-1,yy,1,1,'#a06c48');R(xx+10,yy,1,1,'#a06c48');for(let j=0;j<10;j++)R(xx+j,yy,1,1,c[Math.floor(j/2)%2]);}
R(x-6,y-2,14,1,'#a06c48');R(x-6,y-1,1,3,'#6e4632');R(x+7,y-1,1,3,'#6e4632');R(x-3,y-14,1,1,'#6e4632');if(win)R(x-5,y-15,10,1,'#ffffff');}
function cyDeckTable(x,y,win){cyShadow(x+2,y+1,5,1,.24);R(x-4,y-7,9,2,'#8a5a36');R(x-4,y-7,9,1,'#c99b5c');R(x-3,y-5,1,5,'#8a5a36');R(x+3,y-5,1,5,'#8a5a36');
if(win){R(x-4,y-8,9,1,'#ffffff');return;}R(x-3,y-9,4,2,'#6f9474');R(x-3,y-9,4,1,'#b8e0a8');R(x+2,y-10,2,3,'#fffdf7');R(x+2,y-10,2,1,'#8a5a36');}


function cyBed(x,y,w,h,win,r,kind){cyShadow(x+w/2+2,y+h+2,w/2+2,2,.22);
R(x,y,w,h,'#6b4430');R(x+1,y+1,w-2,h-5,'#5a3420');R(x,y,w,1,'#a06c48');R(x,y+h-4,w,4,'#8a5a36');R(x,y+h-4,w,1,'#a06c48');for(let k=6;k<w;k+=8)R(x+k,y+h-3,1,3,'#5a3420');
if(win){R(x+1,y+1,w-2,2,'#eef3f2');for(let k=x+3;k<x+w-3;k+=5){disc(k,y+5,2,'#4796a8');R(k-1,y+3,3,1,'#eef3f2');}return;}
const rows=kind?[['#6f9474','#c9a6e8'],['#4f9e43','#3c8a3a']]:[['#82b05a','#b8e0a8'],['#3c8a3a','#d9483b']];
rows.forEach(([a,b],j)=>{const yy=y+3+j*5;for(let k=x+3;k<x+w-3;k+=3+Math.floor(r()*2)){const hh=2+Math.floor(r()*3);R(k,yy+3-hh,1,hh,a);R(k+1,yy+4-hh,1,hh-1,a);if(r()<.35)R(k,yy+2-hh,1,1,b);}});}
function cyHerbs(win,r){CY.beds.forEach(([x,y,w,h],i)=>cyBed(x,y,w,h,win,r,i));
const [cx,cy]=CY.compost;cyShadow(cx+3,cy+12,9,2,.25);R(cx-7,cy-2,15,14,'#5a3420');for(let k=0;k<12;k+=3){R(cx-7,cy-2+k,15,2,'#8a5a36');R(cx-7,cy-2+k,15,1,'#8a5a36');}
R(cx-6,cy-3,13,2,win?'#eef3f2':'#6b4430');if(!win){R(cx-4,cy-4,2,1,'#c99b5c');R(cx+2,cy-4,3,1,'#82b05a');}
const [wx,wy]=CY.can;cyShadow(wx+2,wy+4,5,1,.25);R(wx-3,wy-4,7,6,'#9f9ca2');R(wx-3,wy-4,7,1,'#cfd6da');R(wx+4,wy-3,4,1,'#9f9ca2');R(wx+7,wy-4,2,1,'#9f9ca2');R(wx-2,wy-7,5,1,'#9f9ca2');R(wx-2,wy-6,1,2,'#9f9ca2');R(wx+2,wy-6,1,2,'#9f9ca2');
const [sx,sy]=CY.herbSign;R(sx,sy-10,1,12,'#8a5a36');R(sx-4,sy-14,9,6,'#caa476');R(sx-4,sy-14,9,1,'#dab78c');R(sx-1,sy-13,2,3,'#4f9e43');R(sx,sy-12,1,1,'#84bc52');if(win)R(sx-4,sy-15,9,1,'#eef3f2');}


function cyOak(win){const [x,y,r]=CY.oak;R(x+6,y+r-6,40,3,'#6b4430');R(x+6,y+r-6,40,1,'#8a5a36');R(x+44,y+r-7,3,2,'#6b4430');cyTree(x,y,r,win,{trunk:'#6b4430',tw:8,th:26});}
function cyPicnic(win,r){const [x,y]=CY.picnic;
if(win){cyShadow(x+3,y+3,7,2,.25);disc(x,y-3,6,'#eef3f2');disc(x-1,y-4,5,'#ffffff');disc(x,y-12,4,'#eef3f2');disc(x-1,y-13,3,'#ffffff');
R(x-2,y-14,1,1,'#2a2430');R(x+1,y-14,1,1,'#2a2430');R(x,y-12,3,1,'#f2a03a');R(x-4,y-9,9,2,'#d9483b');R(x+3,y-9,2,4,'#d9483b');R(x-1,y-5,1,1,'#2a2430');R(x-1,y-2,1,1,'#2a2430');
R(x-9,y-8,4,1,'#8a5a36');R(x-11,y-10,2,1,'#8a5a36');R(x+6,y-8,4,1,'#8a5a36');R(x+9,y-10,2,1,'#8a5a36');R(x-3,y-18,7,2,'#2a2430');R(x-2,y-21,5,3,'#2a2430');return;}
for(let j=0;j<10;j++)for(let i=0;i<14;i++){const c=((i>>1)+(j>>1))%2?'#d9483b':'#fffdf7';R(x-14+i*2+(j>>2),y-5+j,2,1,c);}
R(x+4,y-6,9,6,'#8a5a36');R(x+4,y-6,9,1,'#c99b5c');R(x+5,y-9,1,3,'#8a5a36');R(x+11,y-9,1,3,'#8a5a36');R(x+5,y-10,7,1,'#8a5a36');R(x-6,y-3,3,2,'#ffffff');R(x-5,y-4,1,1,'#d9483b');}

function cyFence(win){const y=CY.fenceY,[g0,g1]=CY.gate;
const seg=(a,b)=>{R(a,y-6,b-a,1,'#a06c48');R(a,y-2,b-a,1,'#a06c48');R(a,y-5,b-a,1,'#6e4632');for(let x=a;x<=b;x+=14){R(x,y-9,2,10,'#8a5a36');R(x,y-9,1,10,'#bc966c');if(win)R(x,y-10,2,1,'#ffffff');}if(win)R(a,y-7,b-a,1,'#eef3f2');};
seg(-560,g0);seg(g1,-16);R(g0-1,y-12,3,13,'#6b4430');R(g1-1,y-12,3,13,'#6b4430');
[[g0+2,g0+12]].forEach(([a,b])=>{R(a,y-9,b-a,1,'#bc966c');R(a,y-4,b-a,1,'#bc966c');R(a,y-9,1,6,'#bc966c');R(b-1,y-9,1,6,'#bc966c');});
const [bx,by]=CY.bike;const wheel=(cx)=>{for(let a=0;a<24;a++){const t=a/24*6.283;R(Math.round(cx+Math.cos(t)*5),Math.round(by-5+Math.sin(t)*5),1,1,'#2a2430');}R(cx,by-5,1,1,'#9f9ca2');};
wheel(bx-8);wheel(bx+8);[[bx-8,by-5,bx,by-5],[bx,by-5,bx+4,by-12],[bx-8,by-5,bx-3,by-12],[bx-3,by-12,bx+4,by-12],[bx+8,by-5,bx+5,by-14]].forEach(([a,b,c,d])=>{const n=Math.max(Math.abs(c-a),Math.abs(d-b));for(let k=0;k<=n;k++)R(Math.round(a+(c-a)*k/n),Math.round(b+(d-b)*k/n),1,1,'#2f7590');});
R(bx-5,by-14,4,1,'#5a3420');R(bx+3,by-15,4,1,'#2a2430');R(bx+5,by-14,6,4,'#c99b5c');R(bx+5,by-14,6,1,'#dfa868');if(!win){R(bx+6,by-16,1,2,'#f4a7b9');R(bx+8,by-17,1,3,'#ffd23f');R(bx+9,by-16,1,2,'#ffffff');}else R(bx+5,by-15,6,1,'#ffffff');}

function cyOrchard(win,r){CY.apples.forEach(([x,y,rr])=>cyTree(x,y,rr,win,{col:['#2f7a3a','#3c8a3a','#4f9e43','#7dc46c'],fruit:7,th:14,tw:4}));
if(!win)[[278,52],[290,50],[340,86],[326,88],[300,128],[311,124]].forEach(([x,y])=>{R(x,y,2,2,'#d9483b');R(x,y,1,1,'#cf7652');});
const [lx,ly]=CY.ladder;for(let k=0;k<30;k++){R(lx+Math.round(k*.18),ly-k,1,1,'#8a5a36');R(lx+6+Math.round(k*.18),ly-k,1,1,'#8a5a36');if(k%5===2)R(lx+1+Math.round(k*.18),ly-k,5,1,'#c99b5c');}
const [cx,cy]=CY.crate;cyShadow(cx+2,cy+2,9,2,.25);R(cx-8,cy-7,16,8,'#8a5a36');R(cx-8,cy-7,16,1,'#c99b5c');R(cx-8,cy-3,16,1,'#8a5a36');
if(win)R(cx-7,cy-8,14,2,'#ffffff');else for(let i=0;i<6;i++){R(cx-7+i*2+(i%2),cy-9+(i%2),2,2,i%3?'#d9483b':'#84bc52');}
CY.hives.forEach(([x,y])=>{cyShadow(x+2,y+1,7,2,.25);R(x-6,y-6,12,6,'#8a5a36');R(x-5,y-14,10,9,'#f6ead2');R(x-5,y-10,10,1,'#d9c4a3');R(x-5,y-14,1,9,'#ffffff');R(x-2,y-7,4,1,'#3b2a22');
R(x-6,y-16,12,2,win?'#ffffff':'#a06c48');R(x-6,y-14,12,1,'#6e4632');});}

function cyPond(win,r){const [cx,cy,rx,ry]=CY.pond;
ell(cx,cy+1,rx+5,ry+4,'#82b05a');ell(cx+6,cy+3,rx-10,ry+3,'#82b05a');ell(cx,cy-1,rx+1,ry+1,'#a06c48');ell(cx+6,cy+1,rx-11,ry+2,'#a06c48');
ell(cx,cy+2,rx,ry,'#4796a8');ell(cx+6,cy+4,rx-12,ry+1,'#4796a8');ell(cx,cy+3,rx-6,ry-4,'#4796a8');ell(cx-4,cy+5,rx-22,ry-10,'#52a3b4');
for(let x=-rx;x<=rx;x++){const yb=Math.round(cy+2+ry*Math.sqrt(Math.max(0,1-(x*x)/(rx*rx))));R(cx+x,yb,1,1,'#a8e0da');}
for(let x=-rx+5;x<=rx-5;x++){const yt=Math.round(cy-1-(ry+1)*Math.sqrt(Math.max(0,1-(x*x)/((rx+1)*(rx+1)))));R(cx+x,yt,1,1,'#7dc46c');}
[[-.96,.1,3],[-.5,-.9,2],[.6,-.92,3],[.97,.3,2],[.3,1.05,3],[-.7,.85,2]].forEach(([a,b,s])=>{const x=Math.round(cx+a*(rx+3)),y=Math.round(cy+b*(ry+2));
ell(x,y+1,s+1,Math.max(1,s-1),'#6f9474');ell(x,y,s,Math.max(1,s-1),'#b5aa93');R(x-s+1,y-Math.max(1,s-1),s,1,win?'#ffffff':'#cfd6da');});
[[-28,6,4],[-18,12,3],[22,-4,3],[30,8,4],[4,14,3]].forEach(([a,b,s],i)=>{const x=cx+a,y=cy+b;ell(x,y,s+1,Math.max(1,s-2),'#4f9e43');ell(x,y-1,s,Math.max(1,s-2),'#6f9f4a');R(x+1,y-2,2,2,'#4796a8');
if(!win&&(i===0||i===3)){R(x-2,y-3,4,2,'#eba3bb');R(x-1,y-4,2,1,'#cfd6da');R(x-1,y-3,2,1,'#f2d16b');}});
const reeds=(x,y,n)=>{for(let k=0;k<n;k++){const xx=x+k*2-n,h=9+((k*5+x)%7);R(xx,y-h,1,h,k%2?'#3c8a3a':'#4f9e43');if(k%2===0){R(xx-1,y-h-4,2,4,win?'#a06c48':'#6e4632');if(win)R(xx-1,y-h-5,2,1,'#ffffff');}}R(x-n-1,y,n*2+2,1,'#3c8a3a');};
reeds(cx-rx+6,cy-4,5);reeds(cx+rx-10,cy+12,4);reeds(cx+rx-2,cy-2,3);}
function cyWillow(win){const [x,y,r]=CY.willow;cyShadow(x+4,y+r+6,r+4,3,.24);R(x-3,y+2,6,r+4,'#6e4632');R(x-3,y+2,1,r+4,'#a06c48');
disc(x,y-2,r,'#3c8a3a');disc(x-1,y-3,r-1,'#79a852');disc(x-4,y-6,Math.round(r*.5),'#7dc46c');
for(let i=-r;i<=r;i+=2){const top=y-2+Math.round(Math.sqrt(Math.max(0,r*r-i*i))*.7),len=8+((i*7+r)%9);R(x+i,top,1,len,(i%4)?'#5c9a3c':'#84bc52');if(win&&(i%6===0))R(x+i,top,1,1,'#ffffff');}
if(win)snowCap(x,y-2,r);}
function cyBench(win){const [x,y]=CY.bench;cyShadow(x+3,y+1,16,3,.28);
R(x-14,y-20,29,4,'#4a3830');R(x-13,y-19,27,2,'#8a5a36');R(x-13,y-19,27,1,'#c99b5c');R(x-14,y-15,29,3,'#4a3830');R(x-13,y-14,27,1,'#8a5a36');
R(x-15,y-10,31,4,'#4a3830');R(x-14,y-9,29,2,'#cf9670');R(x-14,y-9,29,1,'#caa476');R(x-14,y-6,2,7,'#4a3830');R(x+12,y-6,2,7,'#4a3830');[x-14,x+13].forEach(px=>R(px,y-20,2,12,'#4a3830'));
if(win){R(x-13,y-10,27,1,'#ffffff');R(x-13,y-20,27,1,'#ffffff');}else{R(x+4,y-11,4,2,'#d9483b');R(x+5,y-12,2,1,'#fffdf7');}}

function cyLinePts(){const [[ax,ay],[bx,by]]=CY.line,n=bx-ax,P=[];for(let k=0;k<=n;k++){const u=k/n;P.push([ax+k,Math.round(ay-24+(by-ay)*u+5*4*u*(1-u))]);}return P;}
function cyLinePoles(win){CY.line.forEach(([x,y])=>{cyShadow(x+2,y+1,3,1,.25);R(x,y-26,2,27,'#a06c48');R(x,y-26,1,27,'#bc966c');R(x-4,y-26,10,2,'#a06c48');if(win)R(x-4,y-27,10,1,'#ffffff');});
cyLinePts().forEach(([x,y])=>R(x,y,1,1,'#f6ead2'));}
function cyShed(win){const [x,y]=CY.shed;cyShadow(x+22,y+2,24,3,.26);
R(x,y-26,38,26,'#a06c48');for(let k=3;k<38;k+=5)R(x+k,y-26,1,26,'#a06c48');R(x,y-26,1,26,'#bc966c');R(x+37,y-26,1,26,'#6e4632');
for(let j=0;j<10;j++){const w=21-j*2;R(x+19-w,y-27-j,2*w,1,j%2?'#c96f6f':'#cf7652');}R(x-2,y-27,42,2,'#8a5a36');
if(win)for(let j=0;j<9;j++){const w=20-j*2;R(x+19-w,y-30-j,2*w,1,j<2?'#eef3f2':'#ffffff');}
R(x+5,y-19,11,19,'#6f9474');R(x+5,y-19,11,1,'#6f9474');R(x+10,y-19,1,19,'#1f5a2e');R(x+14,y-10,1,2,'#ffd23f');
R(x+22,y-20,11,9,'#4a3830');R(x+23,y-19,9,7,'#9fc4ef');R(x+27,y-19,1,7,'#4a3830');R(x+23,y-16,9,1,'#4a3830');R(x+23,y-19,3,1,'#eef3f2');
R(x+21,y-11,13,3,'#8a5a36');if(!win){R(x+22,y-13,2,2,'#d9483b');R(x+25,y-14,2,3,'#ffd23f');R(x+29,y-13,2,2,'#f4a7b9');R(x+32,y-13,1,2,'#d9483b');}else R(x+21,y-12,13,1,'#ffffff');
const [bx,by]=CY.barrow;cyShadow(bx+2,by+1,10,2,.25);R(bx-8,by-8,14,5,'#6f9474');R(bx-7,by-9,12,1,'#b8e0a8');R(bx-6,by-3,10,1,'#1f5a2e');R(bx+5,by-5,8,1,'#8a5a36');R(bx+6,by-4,1,4,'#8a5a36');
disc(bx-8,by-2,2,'#2a2430');R(bx-8,by-2,1,1,'#6f9474');if(win)R(bx-7,by-9,12,1,'#ffffff');else{R(bx-6,by-10,3,2,'#5a3420');R(bx-2,by-11,4,3,'#4f9e43');}
const [wx,wy]=CY.wood;cyShadow(wx+2,wy+1,12,2,.25);for(let j=0;j<4;j++)for(let i=0;i<5-j%2;i++){const xx=wx-10+i*5+(j%2)*2,yy=wy-4-j*4;disc(xx,yy,2,'#8a5a36');R(xx,yy,1,1,'#dab78c');}if(win)R(wx-10,wy-19,22,1,'#ffffff');}
function cyBales(win){CY.bales.forEach(([x,y])=>{cyShadow(x+3,y+5,10,2,.25);ell(x,y,9,6,'#c99b5c');ell(x-1,y-1,8,5,'#f2d16b');for(let k=-6;k<=6;k+=3)R(x+k,y-5+Math.abs(k)/3,1,9-Math.abs(k)/2,'#c99b5c');ell(x+5,y,3,4,'#f2d16b');R(x+5,y,1,1,'#c99b5c');if(win)R(x-7,y-6,13,2,'#ffffff');});}

function cyFront(win,r){const [x0,x1,y]=CY.frontBed;
for(let x=x0;x<=x1;x+=1){const yy=y+Math.round(2*Math.sin((x-x0)/(x1-x0)*3.14));R(x,yy+3,1,2,'#6e4632');}
for(let x=x0+3,i=0;x<x1;i++){const yy=y+Math.round(2*Math.sin((x-x0)/(x1-x0)*3.14)),rr=3+((i*5)%3);
if(i%3===1&&!win)cyBloom(x,yy,7,['#f4a7b9','#ffffff','#d9483b','#ffd23f'],false,r);else{disc(x,yy,rr,'#2f7a3a');disc(x-1,yy-1,rr-1,'#3c8a3a');R(x-2,yy-rr+1,2,1,'#6f9f4a');if(win)snowCap(x,yy,rr);else if(i%2)R(x+1,yy-1,1,1,'#f4a7b9');}
x+=rr*2+1+((i*3)%3);}
if(win)for(let x=x0+8;x<x1;x+=13)cyBloom(x,y+6,3,[],true,r);
const [sx,sy]=CY.sign;cyShadow(sx+3,sy+1,8,2,.28);R(sx-6,sy-16,13,16,'#a06c48');R(sx-5,sy-15,11,12,'#2d2d35');R(sx-4,sy-12,5,4,'#f6ead2');R(sx+1,sy-11,2,2,'#f6ead2');R(sx-3,sy-14,1,1,'#f6ead2');R(sx-1,sy-15,1,2,'#f6ead2');R(sx-4,sy-6,9,1,'#f4a7b9');R(sx-4,sy-4,6,1,'#f6ead2');
R(sx-6,sy-1,2,2,'#6e4632');R(sx+5,sy-1,2,2,'#6e4632');if(win)R(sx-6,sy-17,13,1,'#ffffff');}
function cyLamp(x,y,win){cyShadow(x+2,y+1,4,1,.25);R(x,y-30,2,31,'#2d2d35');R(x,y-30,1,31,'#4a3830');R(x-2,y,6,1,'#2d2d35');R(x-3,y-37,8,2,'#2d2d35');R(x-2,y-35,6,6,'#2d2d35');R(x-1,y-34,4,4,'#f7d3b5');R(x-1,y-34,1,4,'#f6ead2');R(x-1,y-38,4,1,'#2d2d35');if(win)R(x-3,y-38,8,1,'#ffffff');}


function cf3NatDraw(win){const r=rng(909),{x0,y0,x1,y1}=CF3_NAT;
{const t=document.createElement('canvas');t.width=t.height=96;const tx=t.getContext('2d'),rr=rng(77),L=['#7dc46c','#7dc46c','#84bc52','#7dc46c','#8fd17c'];
const P=(a,b,w,h,col)=>{tx.fillStyle=col;tx.fillRect(a,b,w,h);};P(0,0,96,96,L[0]);
for(let i=0;i<100;i++){const a=Math.floor(rr()*91),b=2+Math.floor(rr()*92),col=rr()<.5?L[3]:L[4];P(a,b,1,2,col);P(a+2,b,1,2,col);P(a+1,b+1,1,1,col);}
X.save();X.fillStyle=X.createPattern(t,'repeat');X.fillRect(x0,y0,x1-x0,y1-y0);X.restore();}

cyTufts(-560,-40,-250,CF_TB+150,520,r,win);cyTufts(CFW+250,-40,CFW+560,CF_TB+150,520,r,win);cyTufts(-250,CF_TB+60,CFW+250,CF_TB+150,160,r,win);
X.globalAlpha=.18;R(CFW+10,-4,6,CF_TB+12,'#1f5a2e');R(-4,CF_TB+8,CFW+20,4,'#1f5a2e');X.globalAlpha=1;

cyPath(CY.path,15,'#caa476','#dab78c','#c69f72',r);
if(win)[CY.path].forEach(P=>P.forEach(([x,y],i)=>{if(i%2)R(x-5,y-1,3,1,'#eef3f2');}));
CY.stones.forEach(([x,y],i)=>{cyShadow(x+1,y+2,4,1,.2);ell(x,y,4,2,'#9f9ca2');ell(x,y-1,4,2,win?'#eef3f2':'#d9c4a3');R(x-2,y-2,3,1,win?'#ffffff':'#cfd6da');});
cyHerbs(win,r);

const meadow=['#ffd23f','#ffffff','#c9a6e8','#f4a7b9'];
[[-150,236,9],[-160,250,6],[-34,232,7],[-240,290,10],[-262,312,8],[-206,330,9],[-190,302,6],[-380,240,6],[-180,90,8],[-196,104,5],[250,200,8],[262,186,6],[276,214,5],[380,300,7],[430,240,9],[450,256,6],[540,300,8],[600,180,7],[120,-40,5],[-60,-14,6],[CFW+30,CF_TB+40,6],[400,340,8],[-250,250,6]]
.forEach(([x,y,n])=>cyBloom(x,y,n,meadow,win,r));
const items=[];const add=(y,d)=>items.push({y,d});

[[-18,-22,4],[-10,-24,3],[52,-22,5],[60,-21,3],[150,-23,4],[160,-22,5],[CFW-6,-21,4],[CFW+12,-18,3],[-18,60,3],[-20,70,4],[-16,232,3],[CFW+14,30,4],[CFW+18,40,3],[CFW+16,180,4],[CFW+14,300,3],[CFW+18,312,4],[CFW-20,CF_TB+14,4],[CFW-8,CF_TB+16,3]]
.forEach(([x,y,rr],i)=>add(y,()=>cyBush(x,y,rr,win,i%3===0)));
add(CY.oak[1]+CY.oak[2],()=>cyOak(win));add(CY.picnic[1],()=>cyPicnic(win,r));
CY.birches.forEach(([x,y,rr])=>add(y+rr+14,()=>cyBirch(x,y,rr,win)));
add(CY.fenceY,()=>cyFence(win));
add(140,()=>cyOrchard(win,r));
add(CY.pond[1],()=>cyPond(win,r));add(CY.willow[1]+CY.willow[2]+6,()=>cyWillow(win));
add(CY.line[1][1],()=>cyLinePoles(win));add(CY.shed[1],()=>cyShed(win));add(CY.bales[0][1],()=>cyBales(win));
CY.lamp.forEach(([x,y])=>add(y,()=>cyLamp(x,y,win)));
CY.farTrees.forEach(([x,y,rr])=>add(y+rr,()=>cyTree(x,y,rr,win)));
[[-420,10,4],[-380,120,3],[-260,400,4],[180,CF_TB+60,3],[470,40,4],[520,190,3],[620,60,4],[470,420,3],[-120,CF_TB+90,4],[700,260,4]].forEach(([x,y,rr])=>add(y,()=>cyBush(x,y,rr,win,true)));

const hedgeRow=(pts,seed)=>{for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],n=Math.ceil(Math.hypot(bx-ax,by-ay)/5);
for(let k=0;k<n;k++){const j=i*7+k+seed;if(j%5===3)continue;
const x=Math.round(ax+(bx-ax)*k/n)+((j*3)%3)-1,y=Math.round(ay+(by-ay)*k/n)+((j*7)%5)-2,rr=[3,5,4,6,3,4][j%6];add(y,()=>cyBush(x,y,rr,win,j%4===0));}}};
hedgeRow([[-148,112],[-156,132],[-154,160],[-146,186]],1);hedgeRow([[-66,126],[-30,134]],3);
hedgeRow([[384,140],[398,152],[410,168],[416,186]],5);hedgeRow([[-130,330],[-112,340],[-90,344]],2);
[[-196,232,4],[-186,238,3],[-206,240,3],[-120,226,4],[-112,232,3],[-40,250,3],[340,180,4],[350,186,3],[330,188,3],[470,150,4],[478,158,3],[520,240,4],[460,280,3],[-250,60,4],[-240,66,3]].forEach(([x,y,rr],i)=>add(y,()=>cyBush(x,y,rr,win,i%2===0)));

add(-16+22,()=>cyTree(356,-16,22,win,{th:16}));add(-40+18,()=>cyTree(-44,-36,18,win,{col:['#4a7a32','#5c9a3c','#5c9a3c','#7dc46c'],th:12}));
add(372+16,()=>cyTree(262,372,16,win));add(398+12,()=>cyTree(292,398,12,win,{col:['#2f7a3a','#3c8a3a','#4f9e43','#7dc46c']}));
items.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
X.globalAlpha=1;}


function cf3YardLife(t,win,nt){const day=nt<.5;

{const [cx,cy,rx,ry]=CY.pond;for(let i=0;i<5;i++){const x=cx-rx+8+((i*29+Math.floor(t*3))%(2*rx-16)),y=cy-2+((i*7)%12);if(((x-cx)/(rx-6))**2+((y-cy-2)/(ry-4))**2>1)continue;if((Math.floor(t*1.5)+i)%3)R(x,y,3,1,'#a8e0da');}
const a=t*.11,dx=Math.round(Math.cos(a)*(rx-16)),dy=Math.round(Math.sin(a)*(ry-9)),x=cx+dx,y=cy+3+dy,f=-Math.sin(a)>0?1:-1;
R(x-4*f,y+1,1,1,'#a8e0da');R(x-6*f,y+2,1,1,'#a8e0da');R(x-6*f,y,1,1,'#a8e0da');
R(x-3,y-2,7,3,'#a06c48');R(x-2,y-3,5,1,'#bc966c');R(x-3*f,y-2,2,1,'#ffffff');R(x+2*f,y-5,3,3,'#2f7a3a');R(x+2*f+(f>0?1:0),y-4,1,1,'#10241a');R(x+(f>0?5:-3)+(f>0?0:0),y-4,2,1,'#f2a03a');R(x+2*f,y-2,3,1,'#ffffff');}

{const [a,b,y0,y1]=CY.swing,s=Math.round(Math.sin(t*1.1)*2),len=y1-y0;for(let k=0;k<=len;k++){const o=Math.round(s*k/len);R(a+o,y0+k,1,1,'#d9c4a3');R(b+o,y0+k,1,1,'#d9c4a3');}
R(a+s-2,y1,b-a+5,2,'#8a5a36');R(a+s-2,y1,b-a+5,1,'#8a5a36');if(win)R(a+s-2,y1-1,b-a+5,1,'#ffffff');}

{const P=cyLinePts(),cl=[[8,9,'#fffdf7','#d9483b'],[22,12,'#6f9474','#b8e0a8'],[38,8,'#eef3f2','#7a90c2'],[52,10,'#f6ead2','#dfa868']];
cl.forEach(([o,w,c,s],i)=>{const [lx,ly]=P[o];for(let k=0;k<w;k++){const h=11+((k+i)%2),wave=Math.round(Math.sin(t*2.2+k*.5+i)*.8+.2);R(lx+k,ly+1,1,h+(k>w/2?wave:0),c);}
R(lx,ly+1,w,1,shade(c,-.12));if(i===0||i===2)R(lx,ly+5,w,1,s);else R(lx+w/2-1,ly+3,2,3,s);R(lx+1,ly,1,2,'#c99b5c');R(lx+w-2,ly,1,2,'#c99b5c');});}
if(day&&!win){
[[-96,140,0],[-310,280,1.7],[440,220,3.1],[250,180,4.2]].forEach(([bx,by,p],i)=>{const x=Math.round(bx+Math.sin(t*.45+p)*14+Math.sin(t*1.3+p)*4),y=Math.round(by+Math.sin(t*.8+p*2)*7),fl=Math.floor(t*6+p)%2,c=['#ffd23f','#ffffff','#f4a7b9','#9fc4ef'][i];
R(x,y,1,2,'#2a2430');if(fl){R(x-2,y-1,2,2,c);R(x+1,y-1,2,2,c);}else{R(x-1,y-1,1,2,c);R(x+1,y-1,1,2,c);}});
CY.hives.forEach(([hx,hy],j)=>{for(let i=0;i<3;i++){const a=t*(1.6+i*.3)+i*2.1+j,x=Math.round(hx+Math.cos(a)*(6+i*3)),y=Math.round(hy-10+Math.sin(a*1.3)*(4+i));R(x,y,1,1,'#ffd23f');R(x+1,y,1,1,'#2a2430');}});}
if(day&&win){
const ph=t%6,step=Math.floor(t/6),x=-110+((step*17)%60),y=212+((step*5)%10),hop=ph<.2?1:0,f=step%2?1:-1;
R(x-1,y-3-hop,4,3,'#a06c48');R(x+(f>0?1:-1),y-2-hop,2,2,'#d9483b');R(x+(f>0?2:-1),y-4-hop,2,2,'#a06c48');R(x+(f>0?3:-1),y-4-hop,1,1,'#1d1a22');R(x+(f>0?4:-2),y-3-hop,1,1,'#f2a03a');R(x-(f>0?2:-3),y-3-hop,1,1,'#6e4632');R(x,y,1,1,'#3b2a22');}}

function cf3YardLights(nt,win){if(nt<.2)return;const a=Math.min(1,(nt-.2)*1.6);
const glow=(x,y,r1,r2,c)=>{c='#f6ead2';X.globalAlpha=.08*a;disc(x,y,r2,c);X.globalAlpha=.1*a;disc(x,y,r1,c);X.globalAlpha=1;};
CY.lamp.forEach(([x,y])=>{glow(x+1,y-32,6,12,'#f2d16b');R(x-1,y-34,4,4,'#f6ead2');X.globalAlpha=.12*a;ell(x+1,y+1,10,3,'#f2d16b');X.globalAlpha=1;});
const [sx,sy]=CY.shed;glow(sx+28,sy-15,5,9,'#f2d16b');R(sx+23,sy-19,4,7,'#f2d16b');R(sx+28,sy-19,4,7,'#f2d16b');
if(!win)for(let i=0;i<6;i++){const p=i*1.9,v=.5+.5*Math.sin(t2()*.9+p);if(v<.4)continue;const x=Math.round([330,360,300,-300,-280,440][i]+Math.sin(t2()*.3+p)*10),y=Math.round([262,276,250,290,310,230][i]+Math.sin(t2()*.4+p*2)*6);
X.globalAlpha=v*a;R(x,y,1,1,'#b8e0a8');X.globalAlpha=v*a*.25;disc(x,y,2,'#b8e0a8');X.globalAlpha=1;}}
function t2(){return performance.now()/1000;}



function cafeHorizon(L,T,Rt){const hz=-58;if(T>hz)return;const win=winterOn(),t=t2();


{const a=[0x6f,0xa6,0xe3],b=[0x9c,0xc8,0xf1],y0=hz-14;R(L,T,Rt-L,Math.max(0,y0-90-T),'#6fa6e3');
for(let y=Math.max(T,y0-90);y<y0+8;y++){const k=Math.pow(Math.min(1,Math.max(0,(y-(y0-90))/90)),1.5);X.fillStyle='rgb('+a.map((v,i)=>Math.round(v+(b[i]-v)*k)).join(',')+')';X.fillRect(L,y,Rt-L,1);}}

const span=Rt-L+160,drift=Math.floor(t*1.2);
[[0,-34,5],[150,-48,4],[260,-30,6],[420,-52,3],[540,-38,5],[700,-46,4],[860,-32,5],[1010,-50,3]].forEach(([ox,oy,n],i)=>{
const x=L-80+(((ox+drift*(i%2?1:.7)|0)%span)+span)%span,y=hz+oy;
for(let k=0;k<n;k++){const rr=3+((k*7+i)%4);disc(x+k*6,y-((k*5)%3),rr,'#eef3f2');}for(let k=0;k<n;k++){const rr=2+((k*7+i)%4);disc(x+k*6-1,y-1-((k*5)%3),rr,'#ffffff');}R(x-2,y+2,n*6+2,1,'#cfd6da');});

for(let x=Math.floor(L/10)*10-12;x<Rt+12;){const k=Math.abs(Math.floor(x/7)),rr=4+((k*13)%6),y=hz-12-((k*5)%7);disc(x,y,rr,'#eef3f2');disc(x-1,y-1,rr-1,'#ffffff');x+=8+((k*7)%6);}


for(let x=L;x<Rt;x++){const h=12+5*Math.sin(x*.032+1)+3*Math.sin(x*.09+2);R(x,Math.round(hz-h-2),1,Math.round(h+4),'#a8e0da');R(x,Math.round(hz-h-2),1,1,'#f6ead2');}
const hillY=x=>Math.round(hz-2-(12+5*Math.sin(x*.032+1)+3*Math.sin(x*.09+2)));

{const vx=-190;[[0,4,5],[7,3,4],[13,5,6],[21,4,4],[-8,3,4]].forEach(([dx,w,h])=>{const x=vx+dx,y=hillY(x)+3;R(x,y-h,w,h,'#eef3f2');R(x-1,y-h-2,w+2,2,'#cf7652');R(x+1,y-h+1,1,1,'#9f9ca2');});
const cx=vx+30,cy=hillY(cx)+3;R(cx,cy-9,4,9,'#eef3f2');R(cx+1,cy-15,2,6,'#cfd6da');R(cx+1,cy-17,2,2,'#9f9ca2');R(cx+1,cy-7,1,2,'#9f9ca2');}
{const mx=430,my=hillY(mx)+2;R(mx-2,my-12,5,12,'#f6ead2');R(mx-2,my-12,1,12,'#ffffff');R(mx-3,my-14,7,2,'#8a5a36');R(mx,my-5,1,2,'#6e4632');
const a=t*.35;for(let s=0;s<4;s++){const an=a+s*1.5708;for(let k=1;k<=8;k++){R(Math.round(mx+Math.cos(an)*k),Math.round(my-13+Math.sin(an)*k),1,1,k>2?'#fffdf7':'#a06c48');}}R(mx,my-13,1,1,'#5a3420');}

for(let x=L;x<Rt;x++){const h=7+4*Math.sin(x*.047+3)+2*Math.sin(x*.13+1);R(x,Math.round(hz-h+2),1,Math.round(h+2),'#a8e0da');R(x,Math.round(hz-h+2),1,1,'#a8e0da');}
for(let x=Math.floor(L/23)*23;x<Rt;x+=23){const xx=x+((x*7)%11),h=7+4*Math.sin(xx*.047+3)+2*Math.sin(xx*.13+1),y=Math.round(hz-h+4);disc(xx,y,2,'#6f9474');R(xx-1,y-2,1,1,'#b8e0a8');if(win)R(xx-1,y-2,2,1,'#ffffff');}

for(let x=Math.floor(L/6)*6-6;x<Rt+8;){const k=Math.abs(Math.floor(x/6)),rr=3+((k*11)%4),y=hz+2+((k*3)%4);
if(((k*37)%23)===5||((k*13)%31)===7){ell(x,y-8,3,10,'#2f7a3a');ell(x-1,y-9,2,9,'#3c8a3a');R(x-1,y-17,1,3,'#4f9e43');if(win)R(x-1,y-18,2,2,'#ffffff');}
disc(x,y,rr,'#3c8a3a');disc(x-1,y-1,rr-1,'#4f9e43');R(x-1,y-rr+1,2,1,'#84bc52');if(win)snowCap(x,y,rr);else if((k*17)%7===0)R(x+1,y,1,1,(k%3)?'#d9483b':'#f2a03a');
x+=4+((k*5)%5);}

if(skyState().night<.5){const s=(t*4)%(Rt-L+200);[[0,-40],[9,-37],[16,-42]].forEach(([o,y])=>{const x=Math.round(L-100+s+o),f=Math.floor(t*3+o)%2;R(x-1,hz+y-f,1,1,'#2d2d35');R(x,hz+y,1,1,'#2d2d35');R(x+1,hz+y-f,1,1,'#2d2d35');});}}
