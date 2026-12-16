/* ================= Bean Hop: a pond frog hops up a giant beanstalk, leaf by leaf (Sisi, 16 Dec 2026) =================
   Our own game and art in the endless-jumper genre (not a copy of any brand game). The frog jumps by itself every time it
   lands; you only steer: hold a finger left or right of it (or the arrow keys). Green leaves hold, dry brown ones crumble
   after one hop, some leaves sway, a mushroom throws you high. Flies are snacks (+3), a magpie knocks you off unless you
   land on it from above. The sky turns from day to dusk to a starry night the higher you climb.
   A cabinet of its own in the arcade hall, right of the claw machine; scores and coins like every arcade game. */
const HOP_G=300,HOP_JUMP=152,HOP_BOOST=245,HOP_RUN=92,HOP_TOP=52;   // gravity, jump, mushroom jump, side speed, where the view starts to follow
const HOP_SKY=['#9fc4ef','#7fb2e8','#6fa6e3','#8fa0d6','#c9a6e8','#6a3aa0','#221a42','#17132e'],HOP_BAND=520;
const HOP_FROG=['..DD...DD..','.DWPD.DWPD.','.DGGGGGGGD.','DGGGGGGGGGD','DGcGGDGGcGD','DGGLLLLLGGD','.DGLLLLLGD.','DGD.....DGD','DD.......DD'];
const HOP_FLY=['..DD...DD..','.DWPD.DWPD.','.DGGGGGGGD.','DGGGGGGGGGD','DGcGGDGGcGD','DGGLLLLLGGD','.DGLLLLLGD.','.DGD...DGD.','.DD.....DD.','DD.......DD'];
const HOP_SQ=['..DD...DD..','.DWPD.DWPD.','DGGGGGGGGGD','DGcGGDGGcGD','DGGLLLLLGGD','DDGLLLLLGDD','DD.......DD'];
const HOP_COL={D:'#2f7a3a',G:'#7dc46c',L:'#b8e0a8',W:'#fffdf7',P:'#2a2430',c:'#f4a7b9'};
const hopHash=n=>{n=(n*374761393)|0;n=Math.imul(n^(n>>>13),1274126177);return ((n^(n>>>16))>>>0)/4294967296;};
/* a leaf, 18 x 5, its top row is where the frog lands; flip: the stem on the other side */
const HOP_LEAF=['.....oooooooo.....','...ooaaaaaaaaooo..','oobbbmbbbmbbbmbbbo','..obbbbbbbbbbbbbo.','....ooooooooooo...'];
function hopLeaf(x,y,flip,a,b,o,m){const col={a,b,o,m};HOP_LEAF.forEach((row,r)=>{for(let i=0;i<18;i++){const k=row[i];if(k!=='.')AR(flip?x+17-i:x+i,y+r,1,1,col[k]);}});}
const HOP={
  sub:'Leaderboard among friends',ownHud:true,
  reset(){
    arcSeed=(Date.now()%9999)+1;
    this.t=0;this.f={x:80,y:0,vx:0,vy:-HOP_JUMP,sq:0,dead:0};this.cam=-ARC_H+18;this.best=0;this.leafed=0;this.bonus=0;this.flies=0;
    this.ps=[];this.bugs=[];this.birds=[];this.bits=[];this.pops=[];this.lastY=0;this.lastX=80;this.nextBird=700;
    this.fill();
  },
  /* the beanstalk grows as you climb: a chain of good leaves always in reach, dry and swaying ones mixed in */
  fill(){
    while(this.lastY>this.cam-40){
      const h=-this.lastY,gap=15+Math.min(15,h/140)+arcRnd()*7;this.lastY-=gap;
      let x=this.lastX+(arcRnd()*2-1)*(40+Math.min(30,h/60));x=clamp(x,4,ARC_W-22);this.lastX=x;
      const swing=h>380&&arcRnd()<Math.min(.32,(h-380)/2200);
      const p={x,y:this.lastY,k:swing?'sway':'leaf',x0:x,ph:arcRnd()*6,mush:!swing&&h>140&&arcRnd()<.06};
      this.ps.push(p);
      if(h>220&&arcRnd()<Math.min(.45,(h-220)/1600)){   // a dry leaf in between: looks like a step, holds once
        const dx=clamp(arcRnd()*(ARC_W-22)+3,3,ARC_W-19);if(Math.abs(dx-x)>20)this.ps.push({x:dx,y:this.lastY+gap*(.4+arcRnd()*.3),k:'dry'});}
      if(arcRnd()<.32)this.bugs.push({x:clamp(x+arcRnd()*16,6,ARC_W-6),y:this.lastY-10-arcRnd()*8,ph:arcRnd()*6});
    }
    if(-this.cam>this.nextBird){const r=arcRnd()<.5;this.birds.push({x:r?-10:ARC_W+10,y:this.cam-30,v:(r?1:-1)*(26+Math.min(24,-this.cam/200)),fall:0});
      this.nextBird=-this.cam+380+arcRnd()*260;}
    const low=this.cam+ARC_H+30;
    this.ps=this.ps.filter(p=>p.y<low);this.bugs=this.bugs.filter(b=>b.y<low);this.birds=this.birds.filter(b=>b.y<low+40&&b.x>-30&&b.x<ARC_W+30);
  },
  /* steering: hold a finger (or the mouse) left or right of the frog; arrow keys and A/D on a computer */
  step(dt){
    this.t+=dt;const f=this.f;
    let want=0;
    if(f.dead)want=0;else if(arcKeys.ArrowLeft||arcKeys.a)want=-1;else if(arcKeys.ArrowRight||arcKeys.d)want=1;
    else if(arcHold&&arcPtr!=null&&Math.abs(arcPtr-f.x)>3)want=Math.sign(arcPtr-f.x)*Math.min(1,Math.abs(arcPtr-f.x)/14);   // arcPtr: where the finger is, also the one that started the round
    f.vx+=(want*HOP_RUN-f.vx)*Math.min(1,dt*(want?10:5));
    f.x=clamp(f.x+f.vx*dt,5,ARC_W-5);
    f.vy+=HOP_G*dt;const y0=f.y;f.y+=f.vy*dt;if(f.sq>0)f.sq-=dt;
    for(const p of this.ps)if(p.k==='sway')p.x=p.x0+Math.sin(this.t*1.6+p.ph)*14;
    if(!f.dead&&f.vy>0){
      if(y0<=0&&f.y>=0&&!this.leafed){f.y=0;f.vy=-HOP_JUMP;f.sq=.1;}   // the soil at the very start
      for(const p of this.ps){if(p.gone||y0>p.y||f.y<p.y||f.x<p.x-1||f.x>p.x+19)continue;
        f.y=p.y;f.sq=.1;this.leafed=1;
        if(p.mush&&Math.abs(f.x-(p.x+9))<6){f.vy=-HOP_BOOST;try{Sfx.pop();}catch(e){}}
        else{f.vy=-HOP_JUMP;try{Sfx.tick();}catch(e){}}
        if(p.k==='dry'){p.gone=1;for(let i=0;i<5;i++)this.bits.push({x:p.x+3+i*3,y:p.y,vx:(arcRnd()-.5)*30,vy:-10-arcRnd()*20,t:1.2});}
        break;}
    }
    for(const b of this.bugs){if(b.got)continue;const bx=b.x+Math.sin(this.t*3+b.ph)*3,by=b.y+Math.sin(this.t*5+b.ph)*2;
      if(!f.dead&&Math.abs(bx-f.x)<8&&Math.abs(by-(f.y-4))<9){b.got=1;this.flies++;this.bonus+=3;this.pops.push({x:bx,y:by,t:.7});this.tongue={x:bx,y:by,t:.12};try{Sfx.coin(false);}catch(e){}}}
    this.bugs=this.bugs.filter(b=>!b.got);
    for(const b of this.birds){
      if(b.fall){b.y+=60*dt*b.fall;b.fall+=dt*3;continue;}
      b.x+=b.v*dt;if((b.x<-14&&b.v<0)||(b.x>ARC_W+14&&b.v>0))b.v=-b.v;
      if(f.dead||Math.abs(b.x-f.x)>9||Math.abs(b.y-(f.y-4))>7)continue;
      if(f.vy>0&&f.y<b.y+3){f.vy=-HOP_JUMP*1.1;b.fall=1;this.bonus+=5;this.pops.push({x:b.x,y:b.y,t:.7,big:1});try{Sfx.pop();}catch(e){}}
      else{f.dead=1;f.vy=Math.min(f.vy,-40);f.vx=b.v>0?40:-40;try{Sfx.err();}catch(e){}}
    }
    this.bits.forEach(q=>{q.x+=q.vx*dt;q.vy+=200*dt;q.y+=q.vy*dt;q.t-=dt;});this.bits=this.bits.filter(q=>q.t>0);
    this.pops.forEach(q=>{q.t-=dt;q.y-=12*dt;});this.pops=this.pops.filter(q=>q.t>0);
    if(this.tongue){this.tongue.t-=dt;if(this.tongue.t<=0)this.tongue=null;}
    if(f.y-this.cam<HOP_TOP&&!f.dead)this.cam=f.y-HOP_TOP;
    this.best=Math.max(this.best,-f.y);
    arcScore=Math.floor(this.best/10)+this.bonus;
    this.fill();
    return f.y-this.cam<ARC_H+14;
  },
  sy(y){return Math.round(y-this.cam);},
  draw(){
    const P=AR,cam=this.cam,tt=this.t||0;
    /* the sky in hard bands by height, each change stitched with two rows of the colour below */
    for(let s=0;s<ARC_H;s+=2){const wy=cam+s,k=Math.min(HOP_SKY.length-1,Math.max(0,Math.floor(-wy/HOP_BAND))),into=(-wy)-k*HOP_BAND;
      P(0,s,ARC_W,2,into<6&&k>0&&(Math.floor(wy/2)%2===0)?HOP_SKY[k-1]:HOP_SKY[k]);}
    /* stars at night, clouds by day: half as fast as the beanstalk, so they feel far away */
    const bc=cam*.5;
    for(let cell=Math.floor(bc/30)-1;cell<Math.floor((bc+ARC_H)/30)+1;cell++){
      const wy=cell*30,sy=Math.round(wy-bc),band=Math.floor(-(wy*2)/HOP_BAND);
      if(band>=5){for(let j=0;j<3;j++){const x=Math.floor(hopHash(cell*7+j)*ARC_W),y=sy+Math.floor(hopHash(cell*13+j)*30),tw=(Math.floor(tt*2+j+cell)%5)===0;P(x,y,1,1,tw?'#ffd23f':'#fffdf7');if(tw&&j===0){P(x-1,y,3,1,'#fffdf7');P(x,y-1,1,3,'#fffdf7');}}}
      else if(band<=3&&hopHash(cell*31)<.55){const x=Math.floor(hopHash(cell*17)*(ARC_W+30))-20,c1=band>=3?'#eef3f2':'#ffffff',c2=band>=3?'#cfd6da':'#eef3f2';
        P(x+4,sy,14,3,c1);P(x,sy+3,26,4,c1);P(x+18,sy+1,6,2,c1);P(x,sy+7,26,1,c2);}
    }
    /* the beanstalk itself, in the middle, with big leaves and curls of its own */
    for(let s=-4;s<ARC_H;s+=2){const wy=Math.floor((cam+s)/2)*2,x=Math.round(80+Math.sin(wy/37)*9);P(x-3,s,7,2,'#4f9e43');P(x-3,s,1,2,'#3c8a3a');P(x+3,s,1,2,'#2f7a3a');if(Math.floor(wy/2)%5===0)P(x-1,s,2,1,'#7dc46c');}
    for(let i=Math.floor(cam/40)-1;i<Math.floor((cam+ARC_H)/40)+2;i++){const wy=i*40,sy=this.sy(wy),x=Math.round(80+Math.sin(wy/37)*9),r=i%2?1:-1;
      if(wy>-6)continue;hopLeaf(x+(r>0?2:-20),sy,r<0,'#4f9e43','#3c8a3a','#2f7a3a','#2f7a3a');
      const cx=x+r*(i%3?6:9),cy=sy+14;P(cx,cy,1,4,'#4f9e43');P(cx+r,cy-1,2,1,'#4f9e43');P(cx+r*2,cy,1,2,'#4f9e43');}
    /* the garden soil where you start */
    if(this.sy(0)<ARC_H+2){const s=this.sy(0);P(0,s,ARC_W,ARC_H,'#6b4430');P(0,s,ARC_W,2,'#4f9e43');for(let x=2;x<ARC_W;x+=7)P(x,s-1,1,1,'#4f9e43');
      for(let x=5;x<ARC_W;x+=11)P(x,s+5+(x%3),2,1,'#5a3420');}
    /* the leaves you hop on */
    for(const p of this.ps){if(p.gone)continue;const x=Math.round(p.x),s=this.sy(p.y);if(s<-8||s>ARC_H+4)continue;
      if(p.k==='dry'){hopLeaf(x,s,p.y%2<1,'#f2d16b','#dfa868','#8a5a36','#c99b5c');P(x+7,s+2,1,2,'#8a5a36');P(x+12,s+1,1,2,'#8a5a36');}
      else hopLeaf(x,s,p.y%2<1,'#b8e0a8','#8fd17c','#2f7a3a','#5c9a3c');
      if(p.mush){P(x+8,s-2,2,2,'#f6ead2');P(x+5,s-5,8,3,'#d9483b');P(x+6,s-6,6,1,'#d9483b');P(x+7,s-5,1,1,'#fffdf7');P(x+10,s-4,2,1,'#fffdf7');P(x+5,s-3,8,1,'#c96f6f');}}
    this.bits.forEach(q=>P(q.x,this.sy(q.y),2,1,'#c99b5c'));
    /* flies by day, fireflies once it gets dark */
    for(const b of this.bugs){const x=Math.round(b.x+Math.sin(tt*3+b.ph)*3),s=this.sy(b.y+Math.sin(tt*5+b.ph)*2),night=-b.y>HOP_BAND*5;
      if(night){P(x,s,2,2,'#ffd23f');if(Math.floor(tt*4+b.ph)%2)P(x-1,s-1,1,1,'#f2d16b');}
      else{P(x,s,2,2,'#2a2430');P(x+(Math.floor(tt*20)%2),s-1,1,1,'#fffdf7');}}
    /* magpies flying across */
    for(const b of this.birds){const x=Math.round(b.x),s=this.sy(b.y),fl=Math.floor(tt*8)%2,d=b.v>0?1:-1,Q=(a,c,w,h,col)=>P(d>0?x+a:x-a-w,s+c,w,h,col);
      Q(-5,-1,9,3,'#2a2430');Q(3,-2,3,2,'#2a2430');Q(6,-1,2,1,'#ffd23f');Q(4,-2,1,1,'#fffdf7');Q(-9,-1,4,1,'#2a2430');Q(-2,0,4,1,'#fffdf7');
      Q(-3,fl?-4:1,5,fl?3:2,'#2a2430');Q(-2,fl?-4:2,3,1,'#fffdf7');}
    this.pops.forEach(q=>{const s=this.sy(q.y);arcX.textAlign='center';arcX.font='8px Silkscreen, monospace';arcX.fillStyle='#fffdf7';arcX.fillText(q.big?'+5':'+3',Math.round(q.x),s);});
    this.drawFrog(tt);
  },
  drawFrog(tt){const f=this.f,map=f.sq>0?HOP_SQ:f.vy<-60?HOP_FLY:HOP_FROG,x=Math.round(f.x)-5,s=this.sy(f.y)-map.length;
    if(this.tongue){const tx=Math.round(this.tongue.x),ty=this.sy(this.tongue.y);const n=Math.max(Math.abs(tx-f.x),Math.abs(ty-(s+5)));
      for(let i=0;i<=n;i+=1)AR(Math.round(f.x+(tx-f.x)*i/Math.max(1,n)),Math.round(s+5+(ty-s-5)*i/Math.max(1,n)),1,1,'#e8506c');}
    map.forEach((row,r)=>{for(let c=0;c<row.length;c++){const k=row[c];if(k==='.')continue;let col=HOP_COL[k];
      if(f.dead&&(k==='W'))col='#2a2430';AR(x+c,s+r,1,1,col);}});
    if(f.dead){AR(x+2,s+1,1,1,'#fffdf7');AR(x+7,s+1,1,1,'#fffdf7');}
  },
  hud(){
    AR(0,0,ARC_W,13,'#221a42');arcText(String(arcScore),ARC_W/2,10,'#fffdf7');
    arcX.textAlign='left';arcX.fillStyle='#ffd23f';arcX.font='8px Silkscreen, monospace';arcX.fillText('RECORD '+arcBest('hop'),4,10);
    const live=arcLivePeers('hop').filter(p=>!p.over);
    if(live.length&&arcState!=='play'){arcX.textAlign='right';arcX.fillStyle='#8fd17c';arcX.fillText(live[0].n.toUpperCase()+' '+live[0].s,ARC_W-4,10);}
    else if(arcState==='play'){arcX.textAlign='right';arcX.fillStyle='#b8e0a8';arcX.fillText(Math.floor(this.best/10)+'M',ARC_W-4,10);}
    const band=(a,b)=>{AR(0,ARC_H/2-16,ARC_W,30,'#221a42');arcText(a,ARC_W/2,ARC_H/2-2,'#fffdf7');arcText(b,ARC_W/2,ARC_H/2+9,'#ffd23f');};
    if(arcState==='idle')band('BEAN HOP',matchMedia('(pointer:coarse)').matches?'HOLD LEFT OR RIGHT':'ARROWS TO STEER');
    else if(arcState==='over')band('GAME OVER',arcScore+' POINTS');
  },
};

/* ---------- the cabinet: a leaf-green upright with a beanstalk marquee, right of the claw machine ---------- */
const HOP_CAB={x:52,y:314};
function drawHopCab(t,live){const x0=HOP_CAB.x,yb=HOP_CAB.y,y0=yb-52,col='#8fd17c',b='#4f9e43',sd='#2f7a3a';
  glow(x0+12,yb,15,3);
  R(x0+1,y0,22,1,'#0a0816');R(x0-1,y0+1,26,yb-y0-1,'#0a0816');R(x0+2,y0+1,20,1,b);R(x0,y0+2,24,yb-y0-3,b);R(x0+21,y0+2,3,yb-y0-3,sd);
  // the marquee: a curling bean vine and the frog's eyes peeking over it
  R(x0+1,y0+3,22,9,'#10241a');
  for(let i=0;i<22;i++){const vy=y0+8+Math.round(Math.sin(i*.6)*2);R(x0+1+i,vy,1,1,'#7dc46c');if(i%6===2)R(x0+1+i,vy-1,2,1,'#b8e0a8');}
  {const fx=x0+8,fy=y0+4+(Math.floor(t*2)%2);R(fx,fy,2,2,'#fffdf7');R(fx+5,fy,2,2,'#fffdf7');R(fx+1,fy+1,1,1,'#2a2430');R(fx+6,fy+1,1,1,'#2a2430');R(fx-1,fy+2,9,2,'#7dc46c');}
  R(x0+1,y0+12,22,1,col);
  // the screen: a tiny frog hopping between leaves under a blue sky
  R(x0+2,y0+14,20,16,'#0a0816');
  {const sx=x0+3,sy=y0+15,P=(a,c,w,h,cl)=>R(sx+a,sy+c,w,h,cl);P(0,0,18,14,'#7fb2e8');P(0,0,18,3,'#6fa6e3');P(2,2,5,1,'#ffffff');
    P(8,0,2,14,'#4f9e43');P(2,11,6,1,'#8fd17c');P(11,7,6,1,'#8fd17c');P(3,4,6,1,'#8fd17c');
    const ph=(t*1.1)%3,i=Math.floor(ph),k=ph-i,L=[[4,11],[13,7],[5,4]],a=L[i],c=L[(i+1)%3],hx=Math.round(a[0]+(c[0]-a[0])*k),hy=Math.round(a[1]+(c[1]-a[1])*k-Math.sin(k*Math.PI)*4);
    P(hx-1,hy-3,3,2,'#7dc46c');P(hx-1,hy-4,1,1,'#fffdf7');P(hx+1,hy-4,1,1,'#fffdf7');}
  // the control panel, then the coin door
  R(x0-1,y0+31,26,6,'#3c8a3a');R(x0-1,y0+31,26,1,col);R(x0+6,y0+29,1,4,'#2a2430');R(x0+5,y0+28,3,2,'#d9483b');R(x0+13,y0+33,2,1,'#ffd23f');R(x0+17,y0+33,2,1,'#f4a7b9');
  R(x0+7,y0+40,10,8,'#1f5a2e');R(x0+9,y0+42,1,3,'#ffd23f');R(x0+14,y0+42,1,3,'#ffd23f');R(x0,yb-4,24,3,'#3c8a3a');
  R(x0,y0+2,1,yb-y0-3,col);liveDot(x0+19,y0+4,t,live);
}

/* ---------- into the arcade ---------- */
ARC.hop={n:'Bean Hop',s:'Hop up the beanstalk'};
ARC_GAMES.hop=HOP;
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'hop',n:'Bean Hop',s:'Hop up high',open:()=>openArcade('hop'),live:()=>arcLiveLabel('hop'),rec:1});
GART.hop=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#7fb2e8');r(0,0,48,8,'#6fa6e3');r(30,3,10,2,'#ffffff');r(27,5,16,2,'#ffffff');
  r(22,0,4,30,'#4f9e43');r(22,0,1,30,'#3c8a3a');r(4,24,14,2,'#8fd17c');r(5,26,12,1,'#4f9e43');r(30,15,14,2,'#8fd17c');r(31,17,12,1,'#4f9e43');r(6,8,12,2,'#c99b5c');
  r(8,15,9,4,'#7dc46c');r(8,14,2,2,'#2f7a3a');r(14,14,2,2,'#2f7a3a');r(9,15,1,1,'#fffdf7');r(15,15,1,1,'#fffdf7');r(9,17,7,2,'#b8e0a8');r(7,19,2,2,'#2f7a3a');r(16,19,2,2,'#2f7a3a');
  r(38,10,2,2,'#2a2430');r(39,9,1,1,'#fffdf7');};
AR_M.push({k:'hop',d:HOP_CAB.y,spot:[HOP_CAB.x+12,HOP_CAB.y-28],stand:[HOP_CAB.x+12,HOP_CAB.y+8],box:[HOP_CAB.x-2,HOP_CAB.y-54,HOP_CAB.x+26,HOP_CAB.y+2],draw:drawHopCab});
AOBJ.splice(AOBJ.length-1,0,(m=>({g:m.k,hl:t=>m.draw(t,false),x:m.stand[0],y:m.stand[1],get label(){return arLabel(m.k);},act:()=>arPlay(m.k),box:m.box}))(AR_M[AR_M.length-1]));
ACOL.push([HOP_CAB.x-2,HOP_CAB.y-20,HOP_CAB.x+26,HOP_CAB.y+1]);
for(let i=AR_STOPS.length-1;i>=0;i--)if(arcadeBlocked(AR_STOPS[i][0],AR_STOPS[i][1]))AR_STOPS.splice(i,1);   // no stop inside the new cabinet

// automated checks
window.__hopG=HOP;window.__hop=()=>({open:arcK==='hop',st:arcState,x:HOP.f?Math.round(HOP.f.x):null,y:HOP.f?Math.round(HOP.f.y):null,best:HOP.best||0,flies:HOP.flies||0,dead:!!(HOP.f&&HOP.f.dead)});
