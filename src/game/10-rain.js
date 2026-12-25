/* ================= Rain Catch: you, a pail and the rain, on the whole screen (Sisi, 25 Dec 2026) =================
   Your own avatar carries a glass pail over its head and catches the rain. Drops come in figures (a walk, a snake, a stair, a
   tower), always within reach of the last one. Eight in a row count double, sixteen triple. A full pail: the sun breaks
   through, a rainbow, six seconds of coloured drops that count double and can't be missed, part of the meadow blooms and a
   heart comes back. Then the next, quicker shower. A blue drop on the grass or a lump of hail in the pail costs a heart.
   Full screen like Bee Flight (full:true); beeArt, beeDisc, beeR and beeCv come from there. */
const RN_SKIES=[   // sky from top to bottom, clouds, far hills, near hills, trees, meadow (light to dark); the last one is the sun
  {sky:['#7a90c2','#8fa0d6','#9fc4ef','#cfd6da'],cl:['#eef3f2','#cfd6da','#9f9ca2'],far:'#8fa0d6',hill:['#6f9474','#5f9a50'],tree:['#5f9a50','#4a7a32'],gr:['#82b05a','#6f9f4a','#5c9a3c','#3c8a3a'],rain:'#cfd6da'},
  {sky:['#7a90c2','#8fa0d6','#c9a6e8','#f4a7b9'],cl:['#f4a7b9','#c9a6e8','#7a90c2'],far:'#b97a8c',hill:['#6f9474','#4a7a32'],tree:['#4a7a32','#2f7a3a'],gr:['#6f9f4a','#5f9a50','#3c8a3a','#2f7a3a'],rain:'#f6ead2'},
  {sky:['#17132e','#221a42','#1f3fa8','#7a90c2'],cl:['#8fa0d6','#7a90c2','#2f7590'],far:'#1f3fa8',hill:['#2f7590','#1f5a2e'],tree:['#1f5a2e','#10241a'],gr:['#3c8a3a','#2f7a3a','#1f5a2e','#10241a'],rain:'#8fa0d6'},
  {sky:['#4b9bd6','#7fb2e8','#9fc4ef','#f6ead2'],cl:['#ffffff','#eef3f2','#cfd6da'],far:'#a8e0da',hill:['#b8e0a8','#8fd17c'],tree:['#7dc46c','#5f9a50'],gr:['#8fd17c','#7dc46c','#5c9a3c','#3c8a3a'],sun:1}];
const RN_BOW=['#e8506c','#f2a03a','#ffd23f','#7dc46c','#4b9bd6','#c9a6e8'],RN_SUN=3,RN_FULL=10;
const RN_NUM={'+':'00000001000010011111001000010000000','x':'00000000001000101010001000101010001'};
const rnBlob=(a,b,c,hi)=>beeArt(11,15,x=>{beeDisc(x,5,9,3.4,c);beeR(x,5,2,1,4,c);beeR(x,4,4,3,2,c);beeDisc(x,4.6,8.4,2.5,b);beeR(x,5,4,1,2,b);beeDisc(x,4,8,1,a);beeR(x,3,7,1,2,hi);});
const rnDrops={b:rnBlob('#9fc4ef','#7fb2e8','#4b9bd6','#ffffff'),g:rnBlob('#f2d16b','#ffd23f','#f2a03a','#fffdf7')};
const rnBowDrops=[['#f4a7b9','#e8506c','#b97a8c'],['#ffd23f','#f2a03a','#cf7652'],['#f6ead2','#ffd23f','#f2a03a'],['#b8e0a8','#8fd17c','#5c9a3c'],['#9fc4ef','#7fb2e8','#4b9bd6'],['#eba3bb','#c9a6e8','#6a3aa0']].map(c=>rnBlob(c[0],c[1],c[2],'#ffffff'));
const rnHeartRows=['.##.##.','#######','#######','#######','.#####.','..###..','...#...'];
const rnHeart=on=>beeArt(9,9,x=>{rnHeartRows.forEach((r,j)=>[...r].forEach((c,i)=>{if(c==='#')beeR(x,i+1,j+1,1,1,on?j>3?'#c96f6f':'#e8506c':'#7a90c2');}));if(on)beeR(x,2,2,2,1,'#f4a7b9');});
const rnHearts=[rnHeart(0),rnHeart(1)];
/* hail: a lump of ice with a grumpy face, so nobody takes it for a drop */
const rnHail=beeArt(15,15,x=>{beeR(x,4,1,7,13,'#8fa0d6');beeR(x,2,3,11,9,'#8fa0d6');beeR(x,1,5,13,5,'#8fa0d6');beeR(x,4,2,6,10,'#cfd6da');beeR(x,2,5,10,5,'#cfd6da');beeR(x,4,2,4,2,'#ffffff');beeR(x,2,5,2,3,'#ffffff');
  beeR(x,4,5,2,1,BEE_INK);beeR(x,5,6,2,1,BEE_INK);beeR(x,9,5,2,1,BEE_INK);beeR(x,8,6,2,1,BEE_INK);beeR(x,5,7,1,2,BEE_INK);beeR(x,9,7,1,2,BEE_INK);beeR(x,6,10,3,1,BEE_INK);});
/* the glass pail, n of ten drops in it: yellow rim and foot, the water shows */
const rnPail=[...Array(RN_FULL+1)].map((_,n)=>beeArt(26,18,x=>{for(let y=3;y<15;y++){const q=y>10?2:y>6?1:0;beeR(x,2+q,y,22-q*2,1,'#eef3f2');beeR(x,20-q,y,2,1,'#cfd6da');}
  const h=Math.round(n*1.1);for(let y=15-h;y<15&&h;y++){const q=y>10?2:y>6?1:0;beeR(x,2+q,y,22-q*2,1,y===15-h?'#9fc4ef':'#7fb2e8');beeR(x,20-q,y,2,1,'#4b9bd6');}
  beeR(x,5,5,1,7,'#ffffff');beeR(x,1,1,24,2,'#ffd23f');beeR(x,1,3,24,1,'#f2a03a');beeR(x,2,1,8,1,'#f6ead2');beeR(x,4,14,18,2,'#ffd23f');beeR(x,4,16,18,1,'#f2a03a');}));
/* the meadow's flowers: a green bud first, then open */
const rnBud=c=>{const v=beeCv(13,18),x=v.getContext('2d');beeR(x,6,11,1,6,'#1f5a2e');beeR(x,4,13,1,2,'#1f5a2e');beeR(x,5,15,1,1,'#1f5a2e');beeR(x,8,12,1,2,'#1f5a2e');beeR(x,7,14,1,1,'#1f5a2e');beeR(x,5,9,3,2,'#1f5a2e');beeR(x,5,8,3,1,c);beeR(x,6,7,1,1,c);return v;};
const rnFl=[['#f4a7b9','#e8506c','#ffd23f'],['#ffffff','#cfd6da','#ffd23f'],['#ffd23f','#f2a03a','#8a5a36'],['#c9a6e8','#6a3aa0','#ffd23f']].map(c=>[0,1,2].map(o=>!o?rnBud(c[0]==='#ffffff'?'#f6ead2':c[0]):beeArt(13,18,x=>{
  beeR(x,6,9,1,8,'#3c8a3a');beeR(x,4,13,2,1,'#5c9a3c');beeR(x,3,12,2,1,'#5c9a3c');beeR(x,7,14,2,1,'#5c9a3c');beeR(x,8,13,2,1,'#5c9a3c');
  if(o===1){beeDisc(x,6,7,2.2,c[1]);beeDisc(x,6,6,1.6,c[0]);return;}
  [[6,3],[3,5],[9,5],[4,9],[8,9]].forEach(p=>beeDisc(x,p[0],p[1],1.8,c[1]));[[6,3],[3,5],[9,5],[4,8],[8,8]].forEach(p=>beeDisc(x,p[0],p[1],1.2,c[0]));beeDisc(x,6,6,1.4,c[2]);})));
const rnLerp=(a,b,f)=>a+(b-a)*f;

function rnWorld(m,W,H,sat,gh){   // the whole backdrop of one shower on one sheet, clouds apart (they drift)
  const P=RN_SKIES[m],gy=H-gh,o={};
  o.back=beeStrip(W,H,x=>{const n=P.sky.length-1,im=x.createImageData(W,H),C=P.sky.map(c=>[1,3,5].map(i=>parseInt(c.slice(i,i+2),16)));
    for(let y=0;y<H;y++){const f=Math.min(.999,y/(gy-14))*n,i=Math.floor(f),t=clamp((f-i-.38)/.24,0,1);
      for(let a=0;a<W;a++){const c=C[t*16>BEE_BAY[(y&3)*4+(a&3)]+.5?i+1:i],p=(y*W+a)*4;im.data[p]=c[0];im.data[p+1]=c[1];im.data[p+2]=c[2];im.data[p+3]=255;}}
    x.putImageData(im,0,0);
    if(P.sun){const c=beeCv(W,H),b=c.getContext('2d'),r=Math.round(Math.min(W*.6,(gy-sat)*.72)),cy=gy-10;RN_BOW.forEach((k,i)=>beeDisc(b,W/2,cy,r-i*4,k));b.globalCompositeOperation='destination-out';beeDisc(b,W/2,cy,r-RN_BOW.length*4,'#000000');x.drawImage(c,0,0);}
    const hills=(y0,A,k,c)=>{for(let i=0;i<W;i++){const s=i/150*Math.PI*2,y=Math.round(y0-A*Math.sin(s*k+k*2)-A*.4*Math.sin(s*k*2.3));c.forEach((q,j)=>beeR(x,i,y+j*9,1,H,q));}};
    hills(gy-38,9,1,[P.far]);hills(gy-20,7,.8,P.hill);
    const r=rng(5),B=[];for(let i=-4;i<W+8;i+=9)B.push([i+Math.floor(r()*4),gy-3-Math.floor(r()*4),5+Math.floor(r()*5)]);
    B.forEach(q=>beeDisc(x,q[0],q[1],q[2],P.tree[1]));B.forEach(q=>beeDisc(x,q[0]-1,q[1]-2,q[2]-2,P.tree[0]));
    const G=P.gr;beeR(x,0,gy,W,gh,G[1]);beeR(x,0,gy,W,2,G[0]);beeR(x,0,gy+24,W,gh,G[2]);
    for(let i=0;i<W;){const w=8+Math.floor(r()*14);beeR(x,i,gy+24,w,1,G[1]);i+=w+5+Math.floor(r()*8);}
    for(let i=3;i<W;i+=11+Math.floor(r()*12)){const y=gy+7+Math.floor(r()*14);beeR(x,i,y,1,3,G[2]);beeR(x,i+2,y+1,1,2,G[2]);}});
  /* the rain's own lid of clouds along the top, or a few white ones when the sun is out */
  o.lid=beeStrip(180,sat+34,x=>{const r=rng(8),B=[];if(P.sun)return;for(let i=0;i<180;i+=15)B.push([i+5,sat+9+Math.floor(r()*9),10+Math.floor(r()*5)]);beeR(x,0,0,180,sat+10,P.cl[2]);
    [[2,0,0],[1,-3,2],[0,-7,5]].forEach(([c,d,s])=>{B.forEach(q=>[-180,0,180].forEach(z=>beeDisc(x,q[0]+z,q[1]+d,q[2]-s,P.cl[c])));if(c)beeR(x,0,0,180,sat+4+d,P.cl[c]);});beeR(x,0,0,180,sat+8,P.cl[0]);});
  return o;
}

const RAIN={
  full:true,ownHud:true,quiet:true,minW:130,minH:200,W:130,H:281,sat:0,gh:44,hud(){},
  size(W,H,sat,sab){sat=sat||0;const gh=42+(sab||0);if(this.worlds&&W===this.W&&H===this.H&&sat===this.sat&&gh===this.gh)return;const f=W/this.W,fy=H/this.H;this.W=W;this.H=H;this.sat=sat;this.gh=gh;this.worlds=[];this.tmp=beeCv(W,H);
    if(this.drops){this.x*=f;this.tx*=f;this.last*=f;this.drops.forEach(d=>{d.x*=f;d.y*=fy;});this.queue.forEach(q=>q.x*=f);}
    const r=rng(21);this.fl=[];for(let i=0,x=5;x<W-4;x+=9+Math.floor(r()*5),i++)this.fl.push({x,y:i%2?this.feet()-7-Math.floor(r()*4):this.feet()+13+Math.floor(r()*5),k:Math.floor(r()*4),at:[0,2,1,3][Math.floor(i/2)%4],front:!(i%2)});},
  world(m){return this.worlds[m]||(this.worlds[m]=rnWorld(m,this.W,this.H,this.sat,this.gh));},
  feet(){return this.H-this.gh+17;},rim(){return this.feet()-41;},
  reset(){this.x=this.tx=this.last=this.W/2;this.t=0;this.drops=[];this.queue=[];this.wait=.5;this.lives=3;this.fill=this.got=0;this.row=0;this.rush=0;this.rt=0;this.pails=0;this.safe=0;this.bits=[];this.nums=[];this.rings=[];
    this.mood=0;this.from=0;this.fade=1;this.bloom=[];this.ph='play';this.phT=0;this.shake=0;this.dip=0;this.moved=0;this.v=0;this.clock=this.clock||0;this.phr=0;arcSeed=(Date.now()%9999)+1;if(arcState==='idle')this.front();},
  front(){const b=arcBest('rain');arcMsg.textContent=b?'Best '+b:'';arcGo.textContent='Start';},
  aim(x){this.tx=clamp(x,12,this.W-12);this.moved++;},tap(x){if(x!==undefined)this.aim(x);},
  key(e){return e.key==='ArrowLeft'||e.key==='ArrowRight'?(arcKeys[e.key]=true):false;},
  mult(){return this.row>=16?3:this.row>=8?2:1;},
  puff(x,y,C,n,up){for(let i=0;i<n;i++)this.bits.push({x,y,vx:(arcRnd()-.5)*70,vy:-(up||40)*(.4+arcRnd()*.8),t:.4+arcRnd()*.35,c:C[i%C.length]});},
  sky(m){if(m===this.mood)return;this.from=this.mood;this.mood=m;this.fade=0;},
  /* the next figure of drops: each one reachable from the one before, also with the arrow keys */
  figure(){const g=Math.max(.27,.84-this.t*.0085),far=Math.min(240,130+this.t*1.5),n=this.phr++,L=16,R=this.W-16,q=[],put=(x,w,k)=>q.push({x:clamp(x,L,R),w,k:k||'b'}),kind=n<2?0:Math.floor(arcRnd()*4);let x=this.last;
    const dir=()=>x<this.W*.35?1:x>this.W*.65?-1:arcRnd()<.5?-1:1;
    if(kind===0)for(let i=0;i<5;i++){x=clamp(x+dir()*(14+arcRnd()*Math.max(10,Math.min(100,far*g)-14)),L,R);put(x,g);}                       // a walk
    else if(kind===1){const A=Math.min(this.W*.32,60),c=clamp(x,L+A,R-A),w=g*.5,s=Math.min(.95,far*.75*w/A);let a=Math.asin(clamp((x-c)/A,-1,1));for(let i=0;i<9;i++){a+=s;put(c+Math.sin(a)*A,w);}}   // a snake
    else if(kind===2){const d=dir(),s=Math.min(18+this.t*.08,(this.W-40)/6);for(let i=0;i<6;i++)put(x+d*s*(i+1),g*.55);}                              // a stair
    else{x=clamp(x+dir()*(20+arcRnd()*Math.min(70,far*g)),L,R);put(x,g);for(let i=0;i<3;i++)put(x,g*.42);}                                               // a tower
    if(n%2)q[q.length-1].k='g';if(this.lives<3&&n%4===3)q[q.length-1].k='h';
    if(this.t>11){let c=Math.min(5,1+Math.floor(this.t/18));q.forEach((d,i)=>{if(!c||i%2||arcRnd()>.6)return;const s=d.x>this.W/2?-1:1;d.ice=clamp(d.x+s*(36+arcRnd()*24),10,this.W-10);c--;});}
    q[0].w+=.35;this.last=q[q.length-1].x;this.queue=q;},
  speed(){return (this.rim()-this.sat-8)/Math.max(.95,2.4-this.t*.018);},
  catchIt(d){const y=this.rim();this.dip=.14;
    if(d.k==='i'){this.puff(d.x,y,['#ffffff','#cfd6da','#8fa0d6'],10,60);this.got=Math.max(0,this.got-this.need()*.3);this.level();try{Sfx.err();}catch(e){}this.hurt();return;}
    if(d.k==='h'){this.lives=Math.min(3,this.lives+1);this.puff(d.x,y,['#e8506c','#f4a7b9'],9);buzzLive('tap');try{Sfx.ding();}catch(e){}return;}
    const m0=this.mult();this.row++;const m=this.mult(),n=(d.k==='g'?3:d.k==='r'?2:1)*m;arcPoints(n);
    this.puff(d.x,y,d.k==='g'?['#ffd23f','#fffdf7']:d.k==='r'?[RN_BOW[d.c],'#ffffff']:['#9fc4ef','#ffffff'],d.k==='g'?8:4);
    if(d.k==='g')this.say('+'+n,'#ffd23f');if(m>m0){this.say('x'+m,'#ff5fa8');try{Sfx.coin(true);}catch(e){}}
    else if(d.k==='g')try{Sfx.coin(true);}catch(e){}
    else try{crTone(...[523,587,659,784,880,1047,1175,1319].slice(this.row%8,this.row%8+1).flatMap(f=>[f*1.5,f]),.09,.05,'sine');}catch(e){}   // each drop a note, a row climbs the scale
    if(d.k!=='r'&&!this.rush){this.got++;this.level();if(this.got>=this.need())this.sun();}},
  /* the first pail is full after 12 drops, each later one takes 4 more, up to 32 */
  need(){return Math.min(32,12+this.pails*4);},level(){this.fill=Math.min(RN_FULL-1,Math.ceil(this.got/this.need()*RN_FULL));},
  say(s,c){this.nums=this.nums.filter(q=>q.t<.35);this.nums.push({s,c,x:this.x,y:this.rim()-9-this.nums.length*9,t:0});},
  sun(){this.fill=RN_FULL;this.rush=6;this.rt=0;this.ra=Math.asin(clamp((this.x-this.W/2)/this.swing(),-1,1));this.queue=[];this.sky(RN_SUN);this.shake=.15;this.puff(this.x,this.rim(),RN_BOW,24,130);
    this.drops.forEach(d=>{if(d.k==='i'){this.puff(d.x,d.y,['#ffffff','#cfd6da'],6);d.off=1;}else if(d.k!=='h'){d.k='r';d.c=Math.floor(arcRnd()*6);}});this.drops=this.drops.filter(d=>!d.off);
    this.bloom.push({x:this.x,t:0});this.lives=Math.min(3,this.lives+1);buzz('win');try{Sfx.yay();}catch(e){}},
  swing(){return Math.min(110,this.W/2-18);},
  hurt(){this.row=0;if(this.safe>0)return;this.safe=.9;this.lives--;this.shake=.2;buzzLive('double');if(this.lives<=0){this.ph='end';this.phT=0;this.drops.forEach(d=>this.puff(d.x,d.y,['#9fc4ef','#ffffff'],3,10));this.drops=[];this.puff(this.x,this.rim()+8,['#7fb2e8','#9fc4ef','#ffffff'],26,90);try{Sfx.splash(false);}catch(e){}}},
  step(dt){
    this.shake=Math.max(0,this.shake-dt);this.dip=Math.max(0,this.dip-dt);this.safe=Math.max(0,this.safe-dt);this.fade=Math.min(1,this.fade+dt/.8);
    this.bits.forEach(b=>{b.t-=dt;b.vy+=220*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;});this.bits=this.bits.filter(b=>b.t>0);
    this.nums.forEach(n=>n.t+=dt);this.nums=this.nums.filter(n=>n.t<.8);this.rings.forEach(r=>r.t+=dt);this.rings=this.rings.filter(r=>r.t<.4);this.bloom.forEach(b=>b.t+=dt);
    if(this.ph==='end'){this.phT+=dt;this.v=0;if(this.phT<.5)this.puff(this.x+(arcRnd()-.5)*18,this.rim()+22,['#7fb2e8','#9fc4ef'],1,10);return this.phT<1.5;}
    const L=arcKeys.ArrowLeft||arcKeys.a,R=arcKeys.ArrowRight||arcKeys.d;if(L||R){this.tx=clamp(this.x+(R?1:-1)*230*dt+(R?1:-1)*3,12,this.W-12);this.moved++;}
    const x0=this.x;this.x=L||R?clamp(this.x+(R?1:-1)*230*dt,12,this.W-12):this.x+(this.tx-this.x)*Math.min(1,dt*20);this.v=(this.x-x0)/Math.max(.001,dt);
    if(this.rush>0){this.rush-=dt;this.fill=Math.max(0,Math.ceil(this.rush/6*RN_FULL));this.rt-=dt;
      if(this.rush>1.4&&this.rt<=0){this.rt+=.1;this.ra+=Math.min(.3,16/this.swing());this.drops.push({x:this.W/2+Math.sin(this.ra)*this.swing(),y:this.sat+8,k:'r',c:this.ph6=((this.ph6||0)+1)%6});}
      if(this.rush<=0){this.rush=0;this.fill=this.got=0;this.pails++;this.last=this.x;this.wait=.5;this.sky(this.pails%3);}}
    else{this.t+=dt;if(!this.queue.length)this.figure();this.wait-=dt;
      if(this.wait<=0){const q=this.queue.shift();this.drops.push({x:q.x,y:this.sat+8,k:q.k});if(q.ice!==undefined)this.drops.push({x:q.ice,y:this.sat+8,k:'i'});this.wait+=this.queue.length?this.queue[0].w:.3;}}
    const v=this.rush>0?(this.rim()-this.sat)/1.6:this.speed(),rim=this.rim(),fl=this.feet();
    this.drops=this.drops.filter(d=>{const y0=d.y;d.y+=v*dt;
      if(d.y>=rim-2&&y0<rim+9&&Math.abs(d.x-this.x)<(d.k==='i'?13:17)){this.catchIt(d);return false;}
      if(d.y>=fl){this.rings.push({x:d.x,y:fl,t:0,c:d.k==='i'?'#ffffff':'#9fc4ef'});this.puff(d.x,fl,d.k==='i'?['#ffffff','#cfd6da']:['#7fb2e8','#9fc4ef'],4);
        if(d.k==='b'&&this.rush<=0){try{Sfx.plop();}catch(e){}this.hurt();}return false;}
      return true;});
    return true;
  },
  back(x,m){const w=this.world(m);x.drawImage(w.back,0,0);
    if(!RN_SKIES[m].sun){const s=Math.floor(this.clock*5)%180;for(let a=-s;a<this.W;a+=180)x.drawImage(w.lid,a,0);
      const c=RN_SKIES[m].rain,h=this.H-this.gh+8;for(let i=0,n=Math.floor(this.W*h/1500);i<n;i++){const a=(i*61+17)%this.W,y=(this.clock*(170+i%5*22)+i*97)%h;if(y>this.sat+24)beeR(x,a,y,1,5,c);}}},   // thin rain behind, not to catch
  layer(){const x=arcX;if(this.fade>=1)return this.back(x,this.mood);this.back(x,this.from);const t=this.tmp.getContext('2d');t.globalCompositeOperation='source-over';t.clearRect(0,0,this.W,this.H);this.back(t,this.mood);
    t.globalCompositeOperation='destination-in';t.fillStyle=t.createPattern(beeMask[Math.floor(this.fade*16)],'repeat');t.fillRect(0,0,this.W,this.H);x.drawImage(this.tmp,0,0);},
  flowers(front){this.fl.forEach(f=>{if(f.front!==front)return;const b=this.bloom[f.at],s=b?(b.t-Math.abs(f.x-b.x)/140-.2)*8:0,o=clamp(Math.floor(s),0,2),up=s>0&&s<4?Math.round(Math.sin(s/4*Math.PI)*3):0;arcX.drawImage(rnFl[f.k][o],Math.round(f.x)-6,f.y-16-up);});},
  num(s,cx,y,c){const w=s.length*7-2,x0=Math.round(cx-w/2),px=[];[...s].forEach((ch,n)=>{const d=RN_NUM[ch]||CR_DIG[+ch];for(let q=0;q<35;q++)if(d[q]==='1')px.push([x0+n*7+q%5,Math.round(y)+Math.floor(q/5)]);});
    px.forEach(p=>beeR(arcX,p[0]-1,p[1]-1,3,3,BEE_INK));px.forEach(p=>beeR(arcX,p[0],p[1],1,1,c));},
  draw(){
    const x=arcX,now=performance.now()/1000;this.clock+=clamp(now-(this.lastT||now),0,.05);this.lastT=now;
    const end=this.ph==='end',px=Math.round(this.x),fy=this.feet()-(arcState==='idle'?6:0);   // on the first card a step further back, clear of the button
    x.save();if(this.shake>0)x.translate(Math.round(Math.sin(this.shake*70)*2),0);
    this.layer();this.flowers(false);
    this.rings.forEach(r=>{const w=3+Math.floor(r.t*20);beeR(x,r.x-w,r.y,2,1,r.c);beeR(x,r.x+w-1,r.y,2,1,r.c);beeR(x,r.x-w+2,r.y+1,w*2-3,1,r.c);});
    const go=Math.abs(this.v)>10&&arcState==='play',fr=go?[1,0,2,0][Math.floor(this.clock*10)%4]:0;
    if(!(this.safe>0&&!end&&Math.floor(this.clock*14)%2))drawAvatar(x,px,fy,me().look,{cheer:!end,frame:fr,t:this.clock,blink:this.clock%4<.12});
    if(end){const f=clamp(this.phT/.22,0,1),y=Math.round(rnLerp(fy-42,fy-31,f*f));x.save();x.translate(px,y+18);x.scale(1,-1);x.drawImage(rnPail[0],-13,0);x.restore();}   // the empty pail lands upside down on your head
    else x.drawImage(rnPail[clamp(this.fill,0,RN_FULL)],px-13,fy-43+(this.dip>.05?2:this.dip>0?1:0)-(fr?1:0));
    this.drops.forEach(d=>{const a=Math.round(d.x),b=Math.round(d.y);if(d.k==='i')x.drawImage(rnHail,a-7,b-10);else if(d.k==='h')x.drawImage(rnHearts[1],a-4,b-8);else x.drawImage(d.k==='r'?rnBowDrops[d.c]:rnDrops[d.k],a-5,b-12);});
    this.bits.forEach(b=>beeR(x,b.x,b.y,b.t>.25?2:1,b.t>.25?2:1,b.c));this.flowers(true);
    if(arcState==='play'){
      if(this.moved<12&&this.t<5&&!end){const s=Math.floor(this.clock*3)%2;[-1,1].forEach(d=>{for(let i=0;i<5;i++){const a=px+d*(24+s*2+i),h=9-i*2;beeR(x,a-1,fy-14-(h>>1)-1,3,h+2,BEE_INK);}for(let i=0;i<5;i++){const a=px+d*(24+s*2+i),h=9-i*2;beeR(x,a,fy-14-(h>>1),1,h,'#fffdf7');}});}   // left and right, until you have moved
      this.nums.forEach(n=>this.num(n.s,clamp(n.x,12,this.W-12),n.y-Math.round(n.t*14),n.c));
      for(let i=0;i<3;i++)x.drawImage(rnHearts[i<this.lives?1:0],5+i*10,this.sat+5);const m=this.mult();if(m>1)this.num('x'+m,12,this.sat+18,'#ffd23f');}
    x.restore();
  },
};
ARC_GAMES.rain=RAIN;
/* for the tests: what is going on; drop one of a kind right over the pail, or fill it up to the last drop */
window.__rainDrop=(k,dx)=>{RAIN.drops.push({x:RAIN.x+(dx||0),y:RAIN.rim()-12,k});};
window.__rainFill=()=>{RAIN.got=RAIN.need()-1;RAIN.level();};
window.__rain=()=>({open:arcK==='rain',st:arcState,score:arcScore,x:RAIN.x,w:RAIN.W,h:RAIN.H,lives:RAIN.lives,fill:RAIN.fill,row:RAIN.row,rush:RAIN.rush,pails:RAIN.pails,ph:RAIN.ph,t:RAIN.t,
  drops:(RAIN.drops||[]).map(d=>[Math.round(d.x),Math.round(d.y),d.k])});
