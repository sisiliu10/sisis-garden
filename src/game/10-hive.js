/* ================= Honey Maze: a bee in a hedge maze gathers pollen and dodges wasps (Sisi, 16 Dec 2026) =================
   Our own game and art (not a copy of any brand game). Swipe or arrow keys steer the bee through the hedges; every pollen
   dot counts, a flower in a corner gives the bee nectar for a few seconds: the wasps get dizzy and a touch sends them
   buzzing back to their nest. All pollen gathered: the next garden, the wasps a little quicker. Three hearts.
   A cabinet of its own in the arcade hall, bottom right beside the photo booth; scores and coins like every arcade game. */
const HV_MAP=[
  '####################',
  '#o.......##.......o#',
  '#.##.###.##.###.##.#',
  '#..................#',
  '#.##.#.######.#.##.#',
  '#....#........#....#',
  '#.#.##.#hhhh#.##.#.#',
  '#.#....######....#.#',
  '#.#.#.#......#.#.#.#',
  '#...#...#..#...#...#',
  '#.###.#.#..#.#.###.#',
  '#o.......B........o#',
  '####################'];
const HV_C=20,HV_R=13,HV_T=8,HV_Y=14;   // tiles of 8 x 8 game pixels under the 13 px score bar
const HV_DIR={l:[-1,0],r:[1,0],u:[0,-1],d:[0,1]};
const HV_DOOR=[9,5],HV_NEST=[9,6];
const hvAt=(c,r)=>(HV_MAP[r]||'')[c]||'#';
const hvOpen=(c,r,nest)=>{const k=hvAt(c,r);return k!=='#'&&(nest||k!=='h');};
const hvInNest=(c,r)=>hvAt(c,r)==='h';
const HIVE={
  sub:'Leaderboard among friends',ownHud:true,
  reset(){this.lv=1;this.lives=3;this.t=0;this.fresh();},
  fresh(){   // a new garden: all pollen and flowers back
    this.dots=new Set();this.flw=new Set();
    HV_MAP.forEach((row,r)=>[...row].forEach((k,c)=>{if(k==='.')this.dots.add(r*HV_C+c);if(k==='o')this.flw.add(r*HV_C+c);}));
    this.place();this.flash=this.lv>1?1.6:0;
  },
  place(){   // the bee at its start, the wasps in their nest, waiting their turn
    this.bee={c:9,r:11,dx:0,dy:0,p:0,want:null,face:1};
    const sp=Math.min(44,29+this.lv*3);
    this.ws=[0,1,2].map(i=>({c:8+i+(i>0?1:0),r:6,dx:0,dy:0,p:0,sp,m:'wait',w:2+i*3,k:i}));
    this.nectar=0;this.pause=0.6;this.chain=0;this.hit=0;
  },
  /* moving on the grid: p is how far toward the next tile (0..8); at every tile centre a new choice */
  go(e,speed,dt,choose){
    if(!e.dx&&!e.dy){choose(e);if(!e.dx&&!e.dy)return;}
    e.p+=speed*dt;
    while(e.p>=HV_T){e.p-=HV_T;e.c+=e.dx;e.r+=e.dy;choose(e);if(!e.dx&&!e.dy){e.p=0;return;}}
  },
  px(e){return [e.c*HV_T+4+e.dx*e.p,HV_Y+e.r*HV_T+4+e.dy*e.p];},
  steer(d){const b=this.bee;b.want=d;const [dx,dy]=HV_DIR[d];
    if(b.p>0&&dx===-b.dx&&dy===-b.dy){b.c+=b.dx;b.r+=b.dy;b.dx=dx;b.dy=dy;b.p=HV_T-b.p;}   // turning back works at once
    if(dx)b.face=dx;},
  beeChoose(b){
    const k=b.r*HV_C+b.c;
    if(this.dots.delete(k)){arcScore+=1;try{if(Math.floor(this.t*20)%2)Sfx.tick();}catch(e){}}
    if(this.flw.delete(k)){arcScore+=5;this.nectar=Math.max(2.5,6.5-this.lv*.5);this.chain=0;try{Sfx.coin(true);}catch(e){}
      this.ws.forEach(w=>{if(w.m==='out'){w.dz=1;w.dx=-w.dx;w.dy=-w.dy;}});}
    if(b.want){const [dx,dy]=HV_DIR[b.want];if(hvOpen(b.c+dx,b.r+dy)){b.dx=dx;b.dy=dy;if(dx)b.face=dx;return;}}
    if(!hvOpen(b.c+b.dx,b.r+b.dy)){b.dx=0;b.dy=0;}
  },
  waspTarget(w){
    if(w.m==='home')return HV_NEST;if(w.m==='leave')return HV_DOOR;
    const b=this.bee,[ax,ay]=HV_DIR[b.want||'l'];
    if(w.k===1)return [b.c+ax*3,b.r+ay*3];   // one cuts you off
    if(w.k===2&&Math.abs(w.c-b.c)+Math.abs(w.r-b.r)<5)return [[1,1],[18,1],[1,11],[18,11]][Math.floor(this.t/4)%4];   // one keeps a little distance
    return [b.c,b.r];
  },
  waspChoose(w){
    if(w.m==='home'&&w.c===HV_NEST[0]&&w.r===HV_NEST[1]){w.m='wait';w.w=1.4;w.dz=0;w.dx=w.dy=0;return;}
    if(w.m==='leave'&&!hvInNest(w.c,w.r)&&w.r<=HV_DOOR[1]){w.m='out';}
    const nest=w.m!=='out',tg=this.waspTarget(w);let best=null,bd=1e9;
    const opts=Object.values(HV_DIR).filter(([dx,dy])=>hvOpen(w.c+dx,w.r+dy,nest)&&!(dx===-w.dx&&dy===-w.dy&&(w.dx||w.dy)));
    if(!opts.length){w.dx=-w.dx;w.dy=-w.dy;return;}
    if(w.dz&&w.m==='out'){const o=opts[Math.floor(arcRnd()*opts.length)];w.dx=o[0];w.dy=o[1];return;}   // dizzy: wherever
    if(w.m==='out'&&arcRnd()<.18){const o=opts[Math.floor(arcRnd()*opts.length)];w.dx=o[0];w.dy=o[1];return;}   // wasps are not perfect
    for(const [dx,dy] of opts){const d=Math.hypot(w.c+dx-tg[0],w.r+dy-tg[1]);if(d<bd){bd=d;best=[dx,dy];}}
    w.dx=best[0];w.dy=best[1];
  },
  step(dt){
    this.t+=dt;if(this.flash>0)this.flash-=dt;
    if(this.hit>0){this.hit-=dt;if(this.hit<=0){if(this.lives<=0)return false;this.place();}return true;}
    if(this.pause>0){this.pause-=dt;return true;}
    if(this.nectar>0){this.nectar-=dt;if(this.nectar<=0)this.ws.forEach(w=>w.dz=0);}
    const b=this.bee;this.go(b,42,dt,e=>this.beeChoose(e));
    for(const w of this.ws){
      if(w.m==='wait'){w.w-=dt;if(w.w<=0){w.m='leave';w.dx=w.dy=0;}continue;}
      this.go(w,w.m==='home'?70:w.dz?18:w.sp,dt,e=>this.waspChoose(e));
      if(w.m!=='out')continue;
      const [bx,by]=this.px(b),[wx,wy]=this.px(w);
      if(Math.abs(bx-wx)<5&&Math.abs(by-wy)<5){
        if(w.dz){w.dz=0;w.m='home';this.chain++;arcScore+=10*this.chain;try{Sfx.pop();}catch(e){}}
        else{this.lives--;this.hit=1.4;try{Sfx.err();}catch(e){}return true;}
      }
    }
    if(!this.dots.size&&!this.flw.size){arcScore+=20;this.lv++;try{Sfx.yay();}catch(e){}this.fresh();}
    return true;
  },
  /* steering: swipe (a short drag) or tap where the bee should go; arrows and WASD on a computer */
  tap(x,y){if(x===undefined)return;this.sw={x,y,moved:false};},
  move(x,y){const s=this.sw;if(!s)return;const dx=x-s.x,dy=y-s.y;if(Math.max(Math.abs(dx),Math.abs(dy))<5)return;
    this.steer(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'));s.x=x;s.y=y;s.moved=true;},
  up(){const s=this.sw;this.sw=null;if(!s||s.moved||false)return;const [bx,by]=this.px(this.bee),dx=s.x-bx,dy=s.y-by;
    if(Math.max(Math.abs(dx),Math.abs(dy))<4)return;this.steer(Math.abs(dx)>Math.abs(dy)?(dx>0?'r':'l'):(dy>0?'d':'u'));},
  key(e){const d={ArrowLeft:'l',a:'l',ArrowRight:'r',d:'r',ArrowUp:'u',w:'u',ArrowDown:'d',s:'d'}[e.key];if(!d)return false;this.steer(d);return true;},
  draw(){
    const P=AR;P(0,0,ARC_W,ARC_H,'#1f5a2e');
    HV_MAP.forEach((row,r)=>[...row].forEach((k,c)=>{const x=c*HV_T,y=HV_Y+r*HV_T;
      if(k==='#'){P(x,y,8,8,'#2f7a3a');if(hvAt(c,r-1)!=='#')P(x,y,8,2,'#4f9e43');if((c*7+r*3)%5===0)P(x+2+(r%3),y+4,2,1,'#3c8a3a');return;}
      if(k==='h'){P(x,y,8,8,'#dfa868');P(x+1+(c%2)*3,y+2,3,3,'#f2d16b');P(x+(c%2?1:5),y+5,2,2,'#c99b5c');return;}   /* the wasps' nest: a papery comb */
      P(x,y,8,8,'#8fd17c');}));
    const tt=this.t||0;
    this.dots.forEach(i=>{const c=i%HV_C,r=Math.floor(i/HV_C);P(c*HV_T+3,HV_Y+r*HV_T+3,2,2,'#ffd23f');});
    this.flw.forEach(i=>{const c=i%HV_C,r=Math.floor(i/HV_C),x=c*HV_T,y=HV_Y+r*HV_T,b=Math.floor(tt*3)%2;
      P(x+3,y+1-b,2,2,'#ff5fa8');P(x+1,y+3-b,2,2,'#ff5fa8');P(x+5,y+3-b,2,2,'#ff5fa8');P(x+3,y+5-b,2,2,'#ff5fa8');P(x+3,y+3-b,2,2,'#ffd23f');});
    this.ws.forEach(w=>this.drawWasp(w,tt));
    if(!(this.hit>0&&Math.floor(this.hit*10)%2))this.drawBee(tt);
  },
  drawBee(tt){const b=this.bee,[x0,y0]=this.px(b),x=Math.round(x0)-4,y=Math.round(y0)-3,f=b.face<0,up=Math.floor(tt*14)%2;
    const P=(a,c,w,h,col)=>AR(f?x+8-a-w:x+a,y+c,w,h,col);
    if(this.nectar>0&&Math.floor(tt*8)%2)P(0,0,8,6,'#fffdf7');
    P(1,1,6,4,'#ffd23f');P(3,1,1,4,'#2a2430');P(5,1,1,4,'#2a2430');P(7,2,1,2,'#2a2430');P(6,2,1,1,'#fffdf7');P(0,3,1,1,'#2a2430');
    P(2,up?-2:-1,3,up?3:2,'#eef3f2');
  },
  drawWasp(w,tt){if(w.m==='home'&&Math.floor(tt*10)%2)return;
    const [x0,y0]=this.px(w),x=Math.round(x0)-4,y=Math.round(y0)-3,f=w.dx>0,up=Math.floor(tt*16+w.k)%2,dz=w.dz&&w.m==='out';
    const P=(a,c,w2,h,col)=>AR(f?x+8-a-w2:x+a,y+c,w2,h,col);
    const body=dz?(this.nectar<1.5&&Math.floor(tt*6)%2?'#d9483b':'#c9a6e8'):'#d9483b';
    P(1,2,7,3,body);P(3,2,1,3,'#2a2430');P(5,2,1,3,'#2a2430');P(0,3,1,1,'#2a2430');P(1,1,2,2,body);P(1,2,1,1,'#fffdf7');P(8,3,1,1,'#2a2430');
    P(3,up?-1:0,3,up?3:2,'#eef3f2');
    if(dz){const s=Math.floor(tt*6)%4;P(2+s%2*3,-3+(s>1?1:0),1,1,'#fffdf7');}
  },
  hud(){
    AR(0,0,ARC_W,13,'#221a42');arcText(String(arcScore),ARC_W/2,10,'#fffdf7');
    arcX.textAlign='left';arcX.fillStyle='#ffd23f';arcX.font='8px Silkscreen, monospace';arcX.fillText('RECORD '+arcBest('hive'),4,10);
    const live=arcLivePeers('hive').filter(p=>!p.over);
    if(live.length&&arcState!=='play'){arcX.textAlign='right';arcX.fillStyle='#8fd17c';arcX.fillText(live[0].n.toUpperCase()+' '+live[0].s,ARC_W-4,10);}
    else for(let i=0;i<3;i++){const x=ARC_W-11-i*9;const on=i<this.lives;AR(x,4,2,1,on?'#e8506c':'#6a3aa0');AR(x+3,4,2,1,on?'#e8506c':'#6a3aa0');AR(x-1,5,7,2,on?'#e8506c':'#6a3aa0');AR(x,7,5,1,on?'#e8506c':'#6a3aa0');AR(x+1,8,3,1,on?'#e8506c':'#6a3aa0');AR(x+2,9,1,1,on?'#e8506c':'#6a3aa0');}
    const band=(a,b)=>{AR(0,ARC_H/2-16,ARC_W,30,'#221a42');arcText(a,ARC_W/2,ARC_H/2-2,'#fffdf7');arcText(b,ARC_W/2,ARC_H/2+9,'#ffd23f');};
    if(arcState==='idle')band('HONEY MAZE',matchMedia('(pointer:coarse)').matches?'SWIPE TO FLY':'ARROWS TO FLY');
    else if(arcState==='over')band('GAME OVER',arcScore+' POINTS');
    else if(this.flash>0&&Math.floor(this.flash*4)%2)band('GARDEN '+this.lv,'ALL POLLEN!');
  },
};

/* ---------- the cabinet: a honey-coloured upright with a honeycomb marquee, bottom right beside the photo booth ---------- */
const HV_CAB={x:130,y:340};
function drawHiveCab(t,live){const x0=HV_CAB.x,yb=HV_CAB.y,y0=yb-52,col='#ffd23f',b='#dfa868',sd='#c99b5c';
  glow(x0+12,yb,15,3);
  R(x0+1,y0,22,1,'#0a0816');R(x0-1,y0+1,26,yb-y0-1,'#0a0816');R(x0+2,y0+1,20,1,b);R(x0,y0+2,24,yb-y0-3,b);R(x0+21,y0+2,3,yb-y0-3,sd);
  // the marquee: honeycomb and a little bee
  R(x0+1,y0+3,22,9,'#3b2a22');
  for(let i=0;i<5;i++)for(let j=0;j<2;j++){const hx=x0+2+i*4+(j%2)*2,hy=y0+4+j*4;R(hx,hy,3,3,'#f2a03a');R(hx+1,hy+1,1,1,'#ffd23f');}
  {const by=y0+5+Math.round(Math.sin(t*3)),bx=x0+9+Math.round(Math.sin(t*1.3)*3);R(bx,by,4,3,col);R(bx+1,by,1,3,'#2a2430');R(bx+3,by,1,3,'#2a2430');R(bx+1,by-1,2,1,'#fffdf7');}
  R(x0+1,y0+12,22,1,col);
  // the screen: a tiny maze with the bee on its way round
  R(x0+2,y0+14,20,16,'#0a0816');
  {const sx=x0+3,sy=y0+15,P=(a,c,w,h,cl)=>R(sx+a,sy+c,w,h,cl);P(0,0,18,14,'#8fd17c');
    P(0,0,18,1,'#2f7a3a');P(0,13,18,1,'#2f7a3a');P(0,0,1,14,'#2f7a3a');P(17,0,1,14,'#2f7a3a');P(4,4,4,2,'#2f7a3a');P(10,4,4,2,'#2f7a3a');P(4,8,10,2,'#2f7a3a');
    for(let i=0;i<6;i++)P(2+i*3,2,1,1,'#ffd23f');for(let i=0;i<5;i++)P(3+i*3,11,1,1,'#ffd23f');P(15,7,2,2,'#ff5fa8');
    const L=[[1,1],[15,1],[15,11],[1,11]],k=(t*.6)%4,i=Math.floor(k),f=k-i,a=L[i],c=L[(i+1)%4],qx=Math.round(a[0]+(c[0]-a[0])*f),qy=Math.round(a[1]+(c[1]-a[1])*f);
    P(qx,qy,2,2,'#ffd23f');P(qx+1,qy,1,1,'#2a2430');
    const m=(k+2)%4,mi=Math.floor(m),mf=m-mi,ma=L[mi],mc=L[(mi+1)%4];P(Math.round(ma[0]+(mc[0]-ma[0])*mf),Math.round(ma[1]+(mc[1]-ma[1])*mf),2,2,'#d9483b');
    X.globalAlpha=.12;for(let i=1;i<14;i+=2)P(0,i,18,1,'#000000');X.globalAlpha=1;}
  // the control panel, then the coin door
  R(x0-1,y0+31,26,6,'#8a5a36');R(x0-1,y0+31,26,1,col);R(x0+6,y0+29,1,4,'#2a2430');R(x0+5,y0+28,3,2,'#e8506c');R(x0+13,y0+33,2,1,'#ff5fa8');R(x0+17,y0+33,2,1,'#4fd8ff');
  R(x0+7,y0+40,10,8,'#6b4430');R(x0+9,y0+42,1,3,'#ffd23f');R(x0+14,y0+42,1,3,'#ffd23f');R(x0,yb-4,24,3,'#8a5a36');
  X.globalAlpha=.85;R(x0,y0+2,1,yb-y0-3,col);X.globalAlpha=1;liveDot(x0+19,y0+4,t,live);
}

/* ---------- into the arcade ---------- */
ARC.hive={n:'Honey Maze',s:'Gather pollen, dodge wasps'};
ARC_GAMES.hive=HIVE;
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'hive',n:'Honey Maze',s:'Gather pollen',open:()=>openArcade('hive'),live:()=>arcLiveLabel('hive'),rec:1});
GART.hive=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#8fd17c');
  r(0,0,48,2,'#2f7a3a');r(0,28,48,2,'#2f7a3a');r(0,0,2,30,'#2f7a3a');r(46,0,2,30,'#2f7a3a');r(8,8,12,4,'#2f7a3a');r(28,8,12,4,'#2f7a3a');r(8,18,32,4,'#2f7a3a');
  for(let i=0;i<7;i++)r(5+i*6,4,2,2,'#ffd23f');for(let i=0;i<6;i++)r(8+i*6,24,2,2,'#ffd23f');r(41,13,4,4,'#ff5fa8');r(42,14,2,2,'#ffd23f');
  r(20,12,8,5,'#ffd23f');r(22,12,2,5,'#2a2430');r(25,12,2,5,'#2a2430');r(27,14,1,2,'#2a2430');r(21,9,4,3,'#eef3f2');
  r(4,13,6,3,'#d9483b');r(6,13,1,3,'#2a2430');r(4,14,1,1,'#d9483b');r(6,11,3,2,'#eef3f2');};
AR_M.push({k:'hive',d:HV_CAB.y,spot:[HV_CAB.x+12,HV_CAB.y-28],stand:[HV_CAB.x+12,HV_CAB.y+10],box:[HV_CAB.x-2,HV_CAB.y-54,HV_CAB.x+26,HV_CAB.y+2],draw:drawHiveCab});
AOBJ.splice(AOBJ.length-1,0,(m=>({g:m.k,hl:t=>m.draw(t,false),x:m.stand[0],y:m.stand[1],get label(){return arLabel(m.k);},act:()=>arPlay(m.k),box:m.box}))(AR_M[AR_M.length-1]));
ACOL.push([HV_CAB.x-2,HV_CAB.y-20,HV_CAB.x+26,HV_CAB.y+1]);
for(let i=AR_STOPS.length-1;i>=0;i--)if(arcadeBlocked(AR_STOPS[i][0],AR_STOPS[i][1]))AR_STOPS.splice(i,1);   // no stop inside the new cabinet

// automated checks
window.__hive=()=>({open:arcK==='hive',st:arcState,lv:HIVE.lv,lives:HIVE.lives,dots:HIVE.dots?HIVE.dots.size:0,bee:HIVE.bee?[HIVE.bee.c,HIVE.bee.r]:null,nectar:HIVE.nectar>0});
