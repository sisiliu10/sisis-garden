/*15f940bdce*/





const CAR_N=12,CAR_W=20,CAR_L=44,CAR_SQ=.6,CAR_DIRS=32,CAR_PARK=15;




function carModel(){
const W=CAR_W,L=CAR_L,N=CAR_N,V=[];for(let z=0;z<N;z++){V.push([]);for(let u=0;u<L;u++)V[z].push(new Array(W).fill(null));}
const set=(x,u,z,c)=>{if(x>=0&&x<W&&u>=0&&u<L&&z>=0&&z<N)V[z][u][x]=c;};
const lerp=(pts,u)=>{for(let i=1;i<pts.length;i++)if(u<=pts[i][0]){const [a,va]=pts[i-1],[b,vb]=pts[i];return va+(vb-va)*(u-a)/(b-a);}return pts[pts.length-1][1];};
const topZ=(x,u)=>{for(let z=N-1;z>=0;z--)if(V[z][u][x])return z;return -1;};
const P='p',K='#1d1a22',KG='#2a2430',G='#2d2d35',GH='#9f9ca2',T='#3b2a22',TL='#2d2d35',cx=(W-1)/2;

const HW=[[0,7.6],[2,8.8],[5,9.9],[14,10],[18,9.1],[25,9.1],[30,9.8],[37,9.8],[40,9],[42,7.6],[43,6.4]];
const HT=[[0,5.6],[2,6.6],[3,6.4],[14,7],[16,7.2],[17,5.6],[26,5.6],[30,5.2],[37,4.6],[40,4],[43,2.6]];
for(let u=0;u<L;u++){const hw=lerp(HW,u),ht=lerp(HT,u);
for(let x=0;x<W;x++){const dx=Math.abs(x-cx);
for(let z=1;z<N;z++){const w=hw-(z===1?.9:0)-Math.max(0,z-ht+1.6)*1.15;if(dx<=w&&z<=ht)set(x,u,z,P);}}}
for(let x=0;x<W;x++)if(Math.abs(x-cx)<8)set(x,1,7,P);
for(let u=17;u<=26;u++)for(let x=4;x<=15;x++){for(let z=3;z<N;z++)set(x,u,z,null);set(x,u,1,KG);set(x,u,2,KG);}
for(const [a,b] of [[4,8],[11,15]]){for(let x=a;x<=b;x++){for(let u=19;u<=23;u++)set(x,u,3,T);for(let u=17;u<=18;u++)for(let z=3;z<=5;z++)set(x,u,z,T);}
for(let x=a+1;x<=b-1;x++)set(x,17,5,TL);set(a+1,21,3,'#d9483b');set(b-1,21,3,'#d9483b');}
for(let u=19;u<=25;u++){set(9,u,3,K);set(10,u,3,K);}for(let x=4;x<=15;x++){set(x,25,3,K);set(x,26,3,K);set(x,26,4,K);}
for(const [a,b] of [[3,6],[13,16]])for(let x=a;x<=b;x++)for(let u=14;u<=16;u++)for(let z=6;z<=8;z++)set(x,u,z,P);
for(let u=26;u<=29;u++){const zt=u===26?8:u===27?7:u===28?6:5;for(let x=4;x<=15;x++)for(let z=4;z<=zt;z++)set(x,u,z,G);set(3,u,zt,K);set(16,u,zt,K);}
set(5,28,6,GH);set(6,28,6,GH);set(7,27,7,GH);set(8,27,7,GH);set(9,26,8,GH);
for(let u=5;u<=11;u++)for(let x=7;x<=12;x++){const z=topZ(x,u);if(z>0)set(x,u,z,u===5||u===11||x===7||x===12?'#3b2a22':(u%2?'#5a3420':'#2a2430'));}
for(let u=12;u<=15;u++)for(let z=2;z<=4;z++)for(let x=0;x<W;x++)if(V[z][u][x]&&Math.abs(x-cx)>lerp(HW,u)-1.3)set(x,u,z,K);
set(0,27,5,P);set(19,27,5,P);
for(let x=0;x<W;x++){const dx=Math.abs(x-cx);if(dx>=5.5&&dx<=7.5){const z=topZ(x,40);if(z>0)set(x,40,z,dx>7?'#cfd6da':'#eef3f2');}}
for(let x=0;x<W;x++){const dx=Math.abs(x-cx);if(dx<7)set(x,43,1,K);if(dx<4)set(x,43,2,KG);}
for(const x of [3,4,6,13,15,16]){set(x,0,4,'#d9483b');set(x,0,5,'#cf7652');}
for(let x=0;x<W;x++){const dx=Math.abs(x-cx);if(dx<4){set(x,0,2,K);set(x,0,3,K);}if(dx<5)set(x,0,1,K);}
for(const x of [7,8,11,12])set(x,0,1,'#cfd6da');

for(const [uc,xs] of [[9,[0,1,2,3]],[34,[0,1,2]]])for(const side of [0,1])for(let u=uc-4;u<=uc+4;u++)for(let z=0;z<=5;z++){
const du=u-uc,dz=z-2.6,d=Math.hypot(du,dz);
for(const x0 of xs){const x=side?W-1-x0:x0,out=x0===0;
if(d<=2.9){let c=K;if(out&&d<2.3){const a=Math.atan2(dz,du);c=d<.8?'#eef3f2':Math.cos(a*5)>.2?'#cfd6da':'#2f7590';}if(out&&du===2&&z===3)c='#ffd23f';set(x,u,z,c);}
else if(d<=3.7&&V[z][u][x])set(x,u,z,KG);}}

const strip=document.createElement('canvas');strip.width=N*W;strip.height=L;const c=strip.getContext('2d');
for(let z=0;z<N;z++)for(let u=0;u<L;u++)for(let x=0;x<W;x++){let col=V[z][u][x];if(!col)continue;
if(col===P){const up=z===N-1||!V[z+1][u][x],t=Math.abs(x-cx)/lerp(HW,u),left=x<cx;
const sh=!up&&z<N-1&&V[z+1][u][x]===P&&(z+1===N-1||!V[z+2][u][x]);
col=up?(t<.22?(u%6===2?'#cf9670':'#e8506c'):t<.6?(left?'#d9483b':'#d9483b'):(left?'#d9483b':'#d9483b')):sh?(left?'#d9483b':'#d9483b'):z>=4?(left?'#d9483b':'#d9483b'):z>=2?'#8a5a36':'#5a3420';}
c.fillStyle=col;c.fillRect(z*W+x,u,1,1);}
return strip;
}
let carFrames=null;
function carBake(){
{
const im=carModel(),D=im.getContext('2d').getImageData(0,0,im.width,im.height).data,SW=im.width;
const diag=Math.ceil(Math.hypot(CAR_W,CAR_L))+8,cw=diag+12,ch=Math.ceil(diag*CAR_SQ)+CAR_N-1+16,cx=cw>>1,by=ch-Math.ceil(diag*CAR_SQ/2)-6;
const fr=[];
for(let d=0;d<CAR_DIRS;d++){
const a=d/CAR_DIRS*Math.PI*2-Math.PI/2,ca=Math.cos(a),sa=Math.sin(a);
const body=new Uint8ClampedArray(cw*ch*4),sh=new Uint8ClampedArray(cw*ch*4);

for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++){const dx=xx-(cx+2),dy=(yy-(by+3))/CAR_SQ;
const sx=Math.round(dx*ca+dy*sa+(CAR_W-1)/2),sy=Math.round(-dx*sa+dy*ca+(CAR_L-1)/2);if(sx<0||sy<0||sx>=CAR_W||sy>=CAR_L)continue;
for(let z=0;z<CAR_N;z++)if(D[(sy*SW+z*CAR_W+sx)*4+3]>0){sh[(yy*cw+xx)*4+3]=255;break;}}

for(let z=0;z<CAR_N;z++)for(let yy=0;yy<ch;yy++){const dy=(yy-(by-z))/CAR_SQ;
for(let xx=0;xx<cw;xx++){const dx=xx-cx,sx=Math.round(dx*ca+dy*sa+(CAR_W-1)/2),sy=Math.round(-dx*sa+dy*ca+(CAR_L-1)/2);
if(sx<0||sy<0||sx>=CAR_W||sy>=CAR_L)continue;const i=(sy*SW+z*CAR_W+sx)*4;if(D[i+3]===0)continue;
const o=(yy*cw+xx)*4;body[o]=D[i];body[o+1]=D[i+1];body[o+2]=D[i+2];body[o+3]=255;}}

const out=new Uint8ClampedArray(body);let x0=cw,x1=0,y0=ch,y1=0;
for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++){const o=(yy*cw+xx)*4;if(body[o+3])continue;
const n=(xx>0&&body[o-1])||(xx<cw-1&&body[o+7])||(yy>0&&body[o-cw*4+3])||(yy<ch-1&&body[o+cw*4+3]);
if(n){out[o]=42;out[o+1]=36;out[o+2]=48;out[o+3]=255;}}
for(let yy=0;yy<ch;yy++)for(let xx=0;xx<cw;xx++)if(out[(yy*cw+xx)*4+3]){if(xx<x0)x0=xx;if(xx>x1)x1=xx;if(yy<y0)y0=yy;if(yy>y1)y1=yy;}
const mk=px=>{const k=document.createElement('canvas');k.width=cw;k.height=ch;k.getContext('2d').putImageData(new ImageData(px,cw,ch),0,0);return k;};
for(let i=0;i<sh.length;i+=4)if(sh[i+3]){sh[i]=30;sh[i+1]=58;sh[i+2]=30;}
fr.push({cv:mk(out),sh:mk(sh),cx,by,box:[x0,y0,x1,y1]});
}
carFrames=fr;
}
}
carBake();

const carPhi=psi=>Math.atan2(Math.sin(psi)/CAR_SQ,Math.cos(psi));
const carDirOf=phi=>((Math.round(phi/(Math.PI*2)*CAR_DIRS)%CAR_DIRS)+CAR_DIRS)%CAR_DIRS;
function drawCarStack(x,y,dir,night){
if(!carFrames){drawCar(Math.round(x)-24,Math.round(y),night);return;}
const f=carFrames[dir],px=Math.round(x)-f.cx,py=Math.round(y)-f.by;
X.globalAlpha=.25;X.drawImage(f.sh,px,py);X.globalAlpha=1;X.drawImage(f.cv,px,py);
if(night){const a=dir/CAR_DIRS*Math.PI*2;X.globalAlpha=.14;disc(Math.round(x+Math.cos(a)*27),Math.round(y+Math.sin(a)*CAR_SQ*24)-2,7,'#f6ead2');X.globalAlpha=1;}
}

function drawCarDriven(x,y,dir,look,t,night,blinkOn){
if(dir>31){drawTractor(x,y,dir===32?1:-1,{look,t,night,blink:blinkOn});return;}
drawCarStack(x,y,dir,night);
const phi=dir/CAR_DIRS*Math.PI*2,psi=Math.atan2(CAR_SQ*Math.sin(phi),Math.cos(phi));
const sx=Math.round(x-Math.cos(phi)*1),sy=Math.round(y-Math.sin(phi)*CAR_SQ*1)-5;
const back=Math.sin(psi)<-.55;
g.save();g.beginPath();g.rect(sx-14,sy-40,28,40-1);g.clip();
drawAvatar(g,sx,sy+10,look,{back,blink:blinkOn,shadow:false,t});
g.restore();
}
let drive=null,pendDrive=false,carBusy=false;
function carDir(){return drive&&drive.tr?((av.dir||1)>0?32:33):drive?carDirOf(drive.phi):CAR_PARK;}
function onCar(lx,ly){if(!hereOwns('car')||carBusy)return false;const [x,y]=DECO_AT.car;return Math.abs(lx-x)<24&&ly>y-18&&ly<y+6;}
function goCar(){if(drive||av.swim||av.jump||knock||fling||slide||passOf||tramp||wsSeat!==null||mySeat!==null)return;if(riding)dismount();
const [x,y]=DECO_AT.car;pendDrive=true;av.run=false;av.target={x:x+2,y:y+9};}
function carEnter(){const [x,y]=DECO_AT.car;pendDrive=false;av.target=null;drive={x,y,phi:CAR_PARK/CAR_DIRS*Math.PI*2,v:0,tx:null,ty:null,way:[]};lastPres='';
try{Sfx.hop(.5);}catch(e){}for(let i=0;i<4;i++)spawn({kind:'puff',x:x+(Math.random()*20-10),y:y-1,vy:-4,life:.35});}
function carExit(){if(!drive)return;if(drive.tr){tracExit();return;}const D=drive;drive=null;lastPres='';av.kh=0;
let ox=D.x,oy=D.y+9;if(blocked(ox,oy)||isWater(ox,oy))oy=D.y-9;if(blocked(ox,oy)||isWater(ox,oy)){ox=D.x;oy=D.y;}
av.x=ox;av.y=oy;av.target=null;av.moving=false;
for(let i=0;i<5;i++)spawn({kind:'puff',x:D.x+(Math.random()*20-10),y:D.y-1,vy:-4,life:.4});
const [px,py]=DECO_AT.car;for(let i=0;i<5;i++)spawn({kind:'puff',x:px+(Math.random()*20-10),y:py-1,vy:-4,life:.4});
try{Sfx.hop(.3);}catch(e){}}

const rigWorse=(ox,oy,nx,ny,...b)=>{const n=rigHits(nx,ny,...b);return n>0&&(o=>o===0||n>o)(rigHits(ox,oy,...b));};

function carGo(x,y){const D=drive;D.plan=alpBodies().some(b=>alpIn(b,x,y,26))?1:2;D.way=[]; D.bump=0;const w=[];
try{av.target=null;gGo(Math.round(x),Math.round(y));for(let n=0;av.target&&n<99;n++){const T=av.target;w.push([T.x,T.y]);av.target=null;if(T.onArrive)T.onArrive();}}finally{D.plan=0;av.target=null;}
D.way=w;D.tx=null;if(w.length)carNext(D);}
function carNext(D){const p=D.way.shift();if(p){D.tx=p[0];D.ty=p[1];}else D.tx=null;}
const carBody=(c,s)=>[8*Math.ceil((Math.abs(c)*19+Math.abs(s)*7)/8),Math.round(Math.abs(s)*11+4),Math.round(Math.abs(s)*5+1)];
function carSim(dt){
alpGagTick(dt);
carBusy=!!(drive&&!drive.tr)||(scene==='garden'&&livePeers().some(p=>p.cr&&p.cr<33));
if(drive&&drive.tr)return tracTick(dt);
if(pendDrive&&!drive){const [x,y]=DECO_AT.car;if(!hereOwns('car')||scene!=='garden'||carBusy)pendDrive=false;else if(Math.hypot(av.x-(x+2),av.y-(y+9))<7||Math.abs(av.x-x)<25&&av.y>y-12&&av.y<y+14)carEnter();else if(!av.target)pendDrive=false;}
if(!drive)return false;
if(scene!=='garden'||!hereOwns('car')){carExit();return false;}
const D=drive,ox=D.x,oy=D.y;let ux=0,uy=0;
if(alpGagHold()){D.v=0;D.tx=null;alpGagKeep();return true;}
if(keys.arrowleft||keys.a)ux-=1;if(keys.arrowright||keys.d)ux+=1;if(keys.arrowup||keys.w)uy-=1;if(keys.arrowdown||keys.s)uy+=1;
if(ux||uy)D.tx=null;else if(D.tx!==null){ux=D.tx-D.x;uy=D.ty-D.y;D.bump=Math.max(0,(D.bump||0)-dt*.2);if(Math.hypot(ux,uy)<(D.way.length?10:6)){carNext(D);ux=uy=0;}}
if(ux||uy){const want=Math.atan2(uy/CAR_SQ,ux);const da=((want-D.phi)%(Math.PI*2)+Math.PI*3)%(Math.PI*2)-Math.PI,turn=3.4*dt;
D.phi+=Math.max(-turn,Math.min(turn,da));const top=Math.abs(da)>1.6?30:95;D.v+=(top-D.v)*Math.min(1,dt*2.5);}
else D.v*=Math.max(0,1-dt*5);
const psi=Math.atan2(CAR_SQ*Math.sin(D.phi),Math.cos(D.phi)),c=Math.cos(psi),s=Math.sin(psi);
const nx=D.x+c*D.v*dt,ny=D.y+s*D.v*dt,fx=nx+c*19,fy=ny+s*11;
if(nx<-OX+14||nx>CW+OX-14||ny<150||ny>WORLD_H-8||rigWorse(D.x,D.y,nx,ny,...carBody(c,s))){
if(D.v>40){try{Sfx.hop(.2);}catch(e){}for(let i=0;i<3;i++)spawn({kind:'puff',x:fx,y:fy-2,vy:-3,life:.3});}D.v=0;if((D.bump=(D.bump||0)+dt)>2.5)D.tx=null;}
else{D.x=nx;D.y=ny;if(D.v>50&&Math.random()<dt*14)spawn({kind:'puff',x:D.x-c*20,y:D.y-s*11-1,vy:-2,life:.35});}
av.x=D.x;av.y=D.y;av.moving=false;av.target=null;av.kh=0;av.dir=c<0?-1:1;
if(alpSolid(ox,oy,20,c*D.v,s*D.v)){D.x=av.x;D.y=av.y;D.v=0;if(alpGag||(D.bump=(D.bump||0)+dt)>2.5)D.tx=null;}
return true;
}
addEventListener('keydown',e=>{if(!drive||document.activeElement&&document.activeElement.tagName==='INPUT')return;const k=e.key.toLowerCase();
if(k===' '||k==='enter'||k==='e'){e.preventDefault();e.stopImmediatePropagation();carExit();}},true);
window.__carSpot=()=>window.__garden(DECO_AT.car[0],DECO_AT.car[1]-6);window.__drive=()=>drive?{x:Math.round(drive.x),y:Math.round(drive.y),v:Math.round(drive.v),dir:carDir()}:null;






const TRAC={x:178,y:690,dir:1};


let TRAC_KIND=1;
const TRAC_COL={k:'#2a2430',t:'#4a3830',d:'#3b2a22',g:'#9f9ca2',r:'#d9483b',q:'#6b4430',p:'#f4a7b9',w:'#eef3f2',v:'#cfd6da',h:'#8fa0d6',n:'#2d2d35',b:'#6fa6e3',c:'#9fc4ef',y:'#ffd23f',o:'#f2a03a'};
const TRAC_ART=[
'..........kkkkkkkkkkkkkkkkkk.......................',
'.........kvwwwwwwwwwwwwwwwwvk......................',
'.........kvvvvvvvvvvvvvvvvvvk.....kkk..............',
'.........krdddddddddddddddrrk.....ddgk.............',
'.........krdbbbbbbbbddbbbcdrpk.....ktk.............',
'........krrdbbbbbbccddbbccdrpk.....ktk.............',
'........krrdbbbbbcccddbccbbdpk.....kdk.............',
'........krrdbbbbcccbddccbbbdpk....kdtgk............',
'........krrdbbbcccbbddcbbbbdrpk...kdtgk............',
'.......krrdbbbbcccbbddbbbbcdrpk...kdtgk............',
'.......krrdbbbcccbbbddbbbccdrpk...kdtgk............',
'.......krrdbbcccbbbbddbbccbdrpk...kdtgk............',
'......kkrrddddddddddddbccbbbdrpkkkkdtgkkkkkkkkkk...',
'....kkppppppppppppprrdccbbbbdrqpppppppppppppppppk..',
'...kqrrrrrrrrrrrrrrprrdbbbbbdrqrrrrrrrrrrrrrrrrpk..',
'...krrrqkkkkkkkkkkrrrprrdddddrqrrrrrrrrrrrrkkkkkk..',
'...krrqkgttttttttgkqrrprrrrrrrqrrrrrrrrrrrrkyyywk..',
'.....kktttttttttttkktrrrrrrrrrqqqqqqqqqqqqqkoyyyk..',
'....kgtttttttttttttgkprrrrrrrrqrrrrrrrrrrrrkoyyyk..',
'...kttttttttttttttttttprrrrrrrqrrrrrrrrrrrrkkkkkk..',
'..kktttttttddttttttttkkrrrrrrrqrrrrrrrrrrrrrrrrpk..',
'.kggtttttdwwwwwdtttttggkrrrrrrqrrrrrrrrrrrrrrrrpk..',
'.kktttttdwhhhhhwdtttttdkrrrrrrqwwwwwwwwwwwwwwwwwk..',
'..kttttdwhwwwwwhwdtttttrrrrrrrqrrrrrrrrrrrrrrrrrk..',
'.kttttdwhwwwwwwwhwtttttkrrrrrrqrrrrrrrdkdddkdrrrkkk',
'ktgtttdwhwwttwwwhwttttggkqqqqqqqqqqqqktgtttttkqqggk',
'kgttttdwhwwttdwwhwdtttggkknnnnnnnnnkkgttttttttktggk',
'kkttttdwhwwddwwwhwdttttkkhhhhhhhhhhkgttttttttttddgk',
'.kttttdwhwwwwwwwhwtttttknnnnnnnnnnktttttwwwdttttddk',
'..kttttdwhwwwwwhwdttdtkknnnnnnnnnnkttttwhvhwdtttddk',
'.kgttttttwhhhhhwdttddgtkknnhhhnkkkktttthwwwhgtttkkk',
'.kttttttttwwwwwtttddtddk.nnnnnk...ktttwhwwwhgtttk..',
'..kkttttttgggggttdddtdk..kkkkkk...kttttwhhhwtttdk..',
'...kttttttttttttdddtdk............ktttttwwwtttddk..',
'....kgtttttttttddddgk.............kkttttgggttdddk..',
'....kkddttttttddddddk..............kdtttttttdddk...',
'.....ktkdgdttdggkkkk................kktttttddkk....',
'........kddkkkddk....................kkdttddkk.....',
'........kkk..kkk......................kkkkkk.......'];
const TRAC_ART2=[
'....................................kkk.........',
'...................................kEEk.........',
'.....khhkk.............ts.........kEekk.........',
'....kBBhhk............tst.........kek...........',
'....kbBhBk..........tstT..........kek...........',
'....kbbBBk.........tstT..........kkkkk..........',
'.....kbbBkkkkkkk...tT.tT.........kestk..........',
'.....kbbbhhhhhhkk.....tT....kkkkkkkkkkkkkk......',
'.....kbbbbbbbbbbbk.....tTkkkppppppppppppRRkk....',
'......kkkkkkkbbbbk.....kRRppRRwwRwwRRRRRRRRk....',
'....kkppppppkkkkkk.....kRRrrrwwwCwwwrrrrrrrkkkkk',
'...kpppRRRRRRRkkk......kRrrrwwwwCwwwwrrrcccckyYk',
'..kppRRrrrrrrRRkk......krrrrwwwyyywwwrrrcCCkkyYk',
'.kRRrrrkkkkkkrrrRRk....krccrrCCyyyCCrrcrckkkkyyk',
'.kRrrkkkkkkkkkkrrrrk...krrrrwwwyyywwwrrrrcckkyyk',
'krrrkkkkkkkkkkkkkrrrk..krrrrwwwwCwwwwrrrkkkkkkkk',
'krrkkkkkkkkkkkkkkkrrk..kkrrrrwwwCwwwrrrrcccck...',
'kkkk.............kkrrkkkkrrrrrwwrwwrrrrrkkkkk...',
'..................krrkrrqkrrrrrkkkkkkkkrcccck...',
'..................krrkqqqkrrrkkppppppppkkkkkk...',
'..................krrkqqqkrrkpRRkkkkkkRRkccck...',
'..................krrkqqqkrrkRRkkkkkkkkkkRRkk...',
'..................krrkeeekrrkRkkkkkkkkkkkkRrk...',
'...................krktttkrkRkkkkkkkkkkkkkkrk...',
'...................krEEEEErkRkkkkkkkkkkkkkrk....',
'...................kktttttkkrkkkkkkkkkkkkkk.....',
'...................kkkEEEEkkkk..................',
'.....................kteetk.....................',
'.....................kkkkkk.....................',
'................................................',
'................................................',
'................................................'];
const TRAC_COL2={k:'#2a2430',t:'#424554',T:'#383846',e:'#787e90',s:'#62646f',E:'#a0a5b4',r:'#aa263c',R:'#d03448',p:'#ff6862',q:'#6c102c',c:'#f0dcb2',C:'#d4b88e',w:'#fffdf7',y:'#f0c452',Y:'#fce08c',b:'#6c4024',B:'#8e562c',h:'#b06c3c'}; /*palette:off*/



const TRAC_WHEELS2=[[10.5,22.5,9,4.75,10],[35.5,25.5,6,2.9,8]];
function tracWheel2(p,x,y,turn){for(const [cx,cy,r,hub,lugs] of TRAC_WHEELS2){const dx=x-cx,dy=y-cy,d=Math.hypot(dx,dy);if(d>r+.3)continue;
if(d<=hub){const big=hub>4;if(Math.max(Math.abs(dx),Math.abs(dy))<=1.6&&Math.abs(dx)+Math.abs(dy)<=(big?3:2))return dx*(turn?-1:1)<0&&dy<0?'R':'r';
return big&&d>2.6&&d<=4.2&&(turn?dx<0:dy<0)?'C':'c';}
if(d<=hub+.8||d>r-.75||d>r-(r>7?1.8:1.3)&&Math.cos(Math.atan2(dy,dx)*lugs+(turn?Math.PI:0))<-.55)return 'k';
return dy>r*.62?'T':'t';}
return p;}

const TRACS=[{art:TRAC_ART,col:TRAC_COL,w:51,h:39,ax:25,ay:38,pipe:[34,0],lamp:36},{art:TRAC_ART2,col:TRAC_COL2,w:48,h:32,ax:24,ay:31,pipe:[37,-1],lamp:31}];
const TRAC_WHEELS=[[11.5,26.5],[41.5,31]];

function tracBake(K,turn,both){return [0,1].map(f=>{const k=document.createElement('canvas');k.width=K.w;k.height=K.h;const c=k.getContext('2d');
const at=(x,y)=>(K.art[y]||'')[x]||'.';
for(let y=0;y<K.h;y++)for(let x=0;x<K.w;x++){let p=at(x,y);if(f||both)p=turn(p,x,y,at,f);if(p!=='.'){c.fillStyle=K.col[p];c.fillRect(x,y,1,1);}}
return k;});}
TRACS[0].fr=tracBake(TRACS[0],(p,x,y,at)=>{const w=TRAC_WHEELS.find(([wx,wy],i)=>Math.hypot(x-wx,y-wy)<(i?8:12.5));
if(!w||!'tdg'.includes(p))return p;const [wx,wy]=w,r=Math.hypot(x-wx,y-wy);
if(r<2.5)return at(24-x,y);if(r<=(w===TRAC_WHEELS[1]?6:9))return p;
const a=Math.atan2(y-wy,x-wx)-.26;return at(Math.round(wx+Math.cos(a)*r),Math.round(wy+Math.sin(a)*r))==='g'?'g':p==='g'?'t':p;});
TRACS[1].fr=tracBake(TRACS[1],(p,x,y,at,f)=>tracWheel2(p,x,y,f),true);
const TRAC_SEAT=[];
TRAC_ART.forEach((r,y)=>{const m=/[bc]+/.exec(r.slice(0,21));if(m&&y<13)TRAC_SEAT.push([m.index,y,m[0].length]);});
function drawTractor(x,y,dir,o){const K=TRACS[TRAC_KIND],px=Math.round(x)-K.ax,py=Math.round(y)-K.ay,flip=dir<0,f=o?((Math.floor((x+y)/4)%2)+2)%2:0;
const put=(a,b,w,h)=>{X.save();if(flip){X.translate(px+K.w,py);X.scale(-1,1);}else X.translate(px,py);X.drawImage(K.fr[f],a,b,w,h,a,b,w,h);X.restore();},mx=c=>px+(flip?K.w-1-c:c);
X.globalAlpha=.25;if(TRAC_KIND)ell(mx(24),py+30,22,3,'#10241a');else ell(px+25,py+K.h-1,25,3,'#10241a');X.globalAlpha=1;
put(0,0,K.w,K.h);
if(o){X.save();X.beginPath();
if(TRAC_KIND)X.rect(px-20,py-40,K.w+40,50);
else TRAC_SEAT.forEach(([a,b,w])=>X.rect(px+(flip?K.w-a-w:a),py+b,w,1));
const bob=TRAC_KIND?((Math.floor((x+y)/9)%2)+2)%2:0;
X.clip();drawAvatar(X,mx(TRAC_KIND?13:15)+(TRAC_KIND&&flip?1:0),py+(TRAC_KIND?17:26)-bob,o.look,{blink:o.blink,shadow:false,t:o.t,wheel:TRAC_KIND?(flip?-1:1):0,bob});X.restore();
if(o.night&&X===g)nightLight(x+dir*K.lamp,y-10,16);}
}
const tracBusy=()=>!!(drive&&drive.tr)||(scene==='garden'&&livePeers().some(p=>p.cr>32));
const onTractor=(x,y)=>!tracBusy()&&Math.abs(x-TRAC.x)<TRACS[TRAC_KIND].ax&&y>TRAC.y-32&&y<TRAC.y+3;
const tracBlocked=(x,y)=>Math.abs(x-TRAC.x)<TRACS[TRAC_KIND].ax-2&&y>TRAC.y-6&&y<TRAC.y+2&&!tracBusy();






function rigSolid(x,y){vgRim=drive&&drive.tr?15:0;const s=solidAt(x,y)||inPond(x,y,3);vgRim=0;return s;}
const rigSkip=(x,y)=>y>398&&y<417||y<144||x<-OX+6||x>CW+OX-6;
const rigOut=id=>id==='arch'||(id==='tractor'?tracBusy():id==='car'?!!carBusy||!hereOwns('car'):BIG_FIX[id]?BIG_FIX[id].on&&!BIG_FIX[id].on():!hereOwns(id));
function rigHits(x,y,w=22,u=4,d=1){
let n=solidAt(x,y)?10:0;
for(const id of BIG_IDS){if(rigOut(id))continue;
const [ax,ay]=bigAnchor(id),f=BIG_FOOT[id];if(x+w>ax+f[0]&&x-w<ax+f[2]&&y+d>ay+f[1]&&y-u<ay+f[3])n++;}
for(let a=-w;a<=w;a+=4)for(const b of u>8?[-u,-u/2|0,0,d]:[1-u,0]){const X=x+a,Y=y+b;
if(!rigSkip(X,Y)&&rigSolid(X,Y))n++;}
return n;}



let rigPlan=null;
function rigPlanMake(){const x0=-Math.ceil(OX/4)*4-40,y0=130,nx=Math.ceil((CW+OX+40-x0)/4)+1;
return {x0,y0,nx,at:new Uint8Array(nx*(Math.ceil((WORLD_H+20-y0)/2)+1)),
boxes:BIG_IDS.filter(id=>!rigOut(id)).map(id=>{const [x,y]=bigAnchor(id),f=BIG_FOOT[id];return [x+f[0],y+f[1],x+f[2],y+f[3]];})};}
function rigFits(x,y,w,u,d){const {x0,y0,nx,at,boxes}=rigPlan;
for(const b of boxes)if(x+w>b[0]&&x-w<b[2]&&y+d>b[1]&&y-u<b[3])return false;
const i1=Math.floor((x+w-x0)/4),j1=Math.floor((y+d-y0)/2);
for(let j=Math.ceil((y-u-y0)/2);j<=j1;j++)for(let i=Math.ceil((x-w-x0)/4);i<=i1;i++){const k=i+j*nx;
if(!at[k]){const X=x0+i*4,Y=y0+j*2;at[k]=!rigSkip(X,Y)&&rigSolid(X,Y)?2:1;}if(at[k]===2)return false;}

return !((y>396&&y<419||y<147||y>WORLD_H-8||x<-OX+8||x>CW+OX-8)&&(solidAt(x,y)||solidAt(x-1,y)||solidAt(x+1,y)||solidAt(x,y-1)||solidAt(x,y+1)));}
const tracBeside=()=>[[0,7],[0,-10],[38,0],[-38,0]].map(([a,b])=>[TRAC.x+a,TRAC.y+b]).find(([a,b])=>!blocked(a,b)&&!isWater(a,b));
function tracTap(lx,ly){if(!onTractor(lx,ly)||peerAt(lx,ly))return false;
if(drive||av.swim||av.jump||knock||fling||slide||passOf||tramp||wsSeat!==null||mySeat!==null)return true;if(riding)dismount();if(gun)gunPut();
const p=tracBeside()||[TRAC.x,TRAC.y+7];av.run=false;gGo(p[0],p[1],tracEnter);return true;}
function tracEnter(){if(scene!=='garden'||tracBusy()||drive)return;av.target=null;av.run=false;av.x=TRAC.x;av.y=TRAC.y;av.dir=TRAC.dir;drive={tr:1,x:TRAC.x,y:TRAC.y,pf:0};lastPres='';
try{Sfx.putt();}catch(e){}buzz('double');}
function tracPuff(){const K=TRACS[TRAC_KIND];spawn({kind:'puff',x:av.x+(av.dir||1)*(K.pipe[0]-K.ax)-1,y:av.y-K.ay+K.pipe[1],vy:-9,life:.7});}
function tracExit(){const D=drive;if(fldOn()){D.x=av.x=D.job.ox;D.y=av.y=D.job.oy;}
drive=null;lastPres='';av.kh=0;av.run=false;av.target=null;av.vx=av.vy=0;TRAC.dir=av.dir||1;
if(scene!=='garden')return;
if(!visiting&&myId&&bigBase){const b=bigBase.tractor,p=bigNear('tractor',Math.round(D.x-b[0]),Math.round(D.y-b[1]));
if(p){const w=wallet();w.bg=w.bg||{};w.bg.tractor=p;saveWallet();bigApply();}}
if(Math.hypot(TRAC.x-D.x,TRAC.y-D.y)<70){const p=tracBeside();if(p){av.x=p[0];av.y=p[1];}}
for(const x of [D.x,TRAC.x])for(let i=0;i<4;i++)spawn({kind:'puff',x:x+(Math.random()*30-15),y:(x===D.x?D.y:TRAC.y)-1,vy:-4,life:.4});
try{Sfx.hop(.3);}catch(e){}}
function tracTick(dt){const D=drive;if(scene!=='garden'){tracExit();return false;}
if(av.y<174){av.y=174;if(av.target&&av.target.y<174)av.target=null;}
D.x=av.x;D.y=av.y;D.pf+=dt;if(D.pf>(av.moving?.22:.7)){D.pf=0;tracPuff();}
if(alpGagHold()){alpGagKeep();return fldOn()>0;}
const tool=fldTick(dt);
if(av.moving)buzzRide('trac');return tool;}



let alpGag=null;
const alpGagHold=()=>!!alpGag&&alpGag.t<1.05,alpGagOn=()=>!!alpGag&&alpGag.t<1.3;
const alpSpits=()=>!gsty().city&&!['gszh','gsgoth','gswinter','gssafari'].includes(gsty().id);
const alpHopY=()=>alpGag&&alpGag.t<.36?Math.round(Math.sin(alpGag.t/.36*Math.PI)*9):0;


const ALP_DEEP=18;
const alpBodies=()=>alpIdle()?[alp]:livePeers().filter(p=>p.ride&&p.scene==='garden');
const alpIn=(b,x,y,w)=>Math.abs(b.x-x)<w+9&&Math.abs(b.y-y)<ALP_DEEP;
function alpSolid(ox,oy,w,vx,vy){
const far=(b,x,y)=>Math.hypot(b.x-x,(b.y-y)*2),hit=(x,y)=>alpBodies().some(b=>alpIn(b,x,y,w)&&(!alpIn(b,ox,oy,w)||far(b,x,y)<far(b,ox,oy)));
if(!hit(av.x,av.y))return false;
const nx=av.x,ny=av.y,v=Math.hypot(vx,vy);av.x=ox;av.y=oy;
if(v>12&&alpBump(ox,oy,vx/v,vy/v,w))return true;
if(nx!==ox&&!hit(nx,oy)&&!blocked(nx,oy))av.x=nx;else if(ny!==oy&&!hit(ox,ny)&&!blocked(ox,ny))av.y=ny;else{av.target=null;av.vx=av.vy=0;}
return true;}
function alpBump(x,y,ux,uy,w){
if(alpGag||scene!=='garden'||!alpIdle())return false;
const dx=alp.x-x,dy=alp.y-y;if(Math.abs(dx)>w+12||Math.abs(dy)>ALP_DEEP+3||dx*ux+dy*uy<=0)return false;
let kx=-ux*10,ky=-uy*6;if(blocked(x+kx,y+ky)||isWater(x+kx,y+ky))kx=ky=0;
alpGag={t:0,x,y,kx,ky,d:x<alp.x?-1:1,spit:alpSpits(),ph:0};av.target=null;
for(let i=0;i<6;i++)spawn({kind:'puff',x:x+ux*w+(Math.random()*10-5),y:y-3-Math.random()*8,vy:-6,life:.4});
try{Sfx.drop();Sfx.hop(.8);}catch(e){}buzz('drop');return true;}
function alpGagAt(){const G=alpGag,k=Math.min(1,G.t/.2),e=k*(2-k);return [G.x+G.kx*e,G.y+G.ky*e];}
function alpGagKeep(){[av.x,av.y]=alpGagAt();av.vx=av.vy=0;av.target=null;av.moving=false;if(drive){drive.x=av.x;drive.y=av.y;}}
function alpGagTick(dt){const G=alpGag;if(!G)return;
if(scene!=='garden'||!drive){alpGag=null;return;}
G.t+=dt;if(G.t<1.3){alp.dir=G.d;alp.tx=alp.x;alp.ty=alp.y;alp.moving=false;alp.next=performance.now()+1500;}
if(G.ph===0&&G.t>.5){G.ph=1;if(G.spit)try{Sfx.pft();}catch(e){}}
if(G.ph===1&&G.t>.8){G.ph=2;try{Sfx.plop();}catch(e){}buzz('double');
if(G.spit){const [fx,fy]=alpGagFace();for(let i=0;i<5;i++)spawn({kind:'clod',x:fx,y:fy,vx:(Math.random()-.5)*50,vy:-30-Math.random()*30,floor:av.y,life:.7,c:'#b8e0a8'});}}
if(G.ph===2&&G.t>1.3){G.ph=3;
for(const [a,b] of [[-G.d*30,26],[-G.d*30,-26],[0,34],[0,-34],[-G.d*44,0]]){const x=alp.x+a,y=alp.y+b;if(!blocked(x,y)&&!isWater(x,y)&&!inPond(x,y,8)){alp.tx=x;alp.ty=y;break;}}}
if(G.t>4.2)alpGag=null;}

function alpGagFace(){return drive&&drive.tr?[Math.round(av.x)-(av.dir<0?-10:10),Math.round(av.y)-(TRAC_KIND?35:30)]:[Math.round(av.x),Math.round(av.y)-13];}
function alpGagDraw(t){const G=alpGag;if(!G||!drive)return;const [fx,fy]=alpGagFace();
if(!G.spit){if(G.t>.2&&G.t<2.4)dizzyStars(fx,fy-9,t);return;}
if(G.t>.5&&G.t<.8){const k=(G.t-.5)/.3,sx=alp.x+G.d*14,sy=alp.y-24,x=Math.round(sx+(fx-sx)*k),y=Math.round(sy+(fy-sy)*k-Math.sin(k*Math.PI)*7);
R(x-2,y-1,5,3,'#4a7a32');R(x-1,y-2,3,5,'#4a7a32');R(x-1,y-1,3,3,'#b8e0a8');R(x-1,y-1,1,1,'#fffdf7');}
else if(G.t>=.8&&G.t<3.8){const n=Math.min(4,Math.floor((G.t-.8)*2)),s=G.t>3.3;
if(!s){R(fx-3,fy-3,6,4,'#84bc52');R(fx-4,fy-2,8,2,'#84bc52');R(fx-2,fy-3,4,3,'#b8e0a8');R(fx-2,fy-3,1,1,'#fffdf7');}
R(fx-3,fy,2,1+n,'#84bc52');R(fx+1,fy,1,1+(n>>1),'#84bc52');}}
window.__alpIn=()=>!!drive&&alpBodies().some(b=>alpIn(b,av.x,av.y,(drive.tr?26:20)-1));window.__alpAt=(x,y)=>{alp.x=alp.tx=alp.hx=x;alp.y=alp.ty=alp.hy=y;};window.__alpPt=(dx,dy)=>window.__garden(alp.x+dx,alp.y+(dy||0));window.__alpPut=(dx,dy)=>{av.x=alp.x+dx;av.y=alp.y+dy;av.vx=av.vy=0;if(drive){drive.x=av.x;drive.y=av.y;drive.v=0;}return blocked(av.x,av.y);};window.__alpGag=()=>alpGag&&{ph:alpGag.ph,spit:alpGag.spit};window.__alpBeside=d=>{av.x=alp.x-(d||60);av.y=alp.y;av.vx=av.vy=0;return window.__garden(alp.x+6,alp.y);};
window.__rig=(x,y)=>rigHits(x,y);window.__solid=(x,y)=>solidAt(x,y);window.__trac={planMs:(x,y)=>{const t=performance.now();gGo(x,y);av.target=null;return Math.round(performance.now()-t);},tight:(x,y)=>rigHits(x,y)>0,at:()=>[TRAC.x,TRAC.y],on:()=>!!(drive&&drive.tr),me:()=>[Math.round(av.x),Math.round(av.y)],spot:()=>drive?window.__garden(av.x,av.y-12):window.__garden(TRAC.x,TRAC.y-12)};
