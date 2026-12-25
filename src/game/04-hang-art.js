/* ================= Hangman's picture (04-hang.js): a big flower with a face in a wide meadow =================
   One canvas over the whole screen, whole-number scale (HG.ps CSS px per game pixel). Sky and meadow are painted once per
   time of day; the sun, clouds, flower, players, bee and flying petals every frame. */
const HG={W:130,H:280,ps:3,gy:170,top:20,rb:26,cx:65,st:0,sunY:0,back:{},pet:null,flat:null,fx:[],lie:[],run:[],hit:-1e9,miss:-1e9,win:-1e9,lose:-1e9,joy:-1e9,who:{},raf:0,left:HANG_MAX};
const HG_FLY=1100, HG_SPOT=[-.33,.33,-.44,.44,-.22,.22];
const HG_SKY=[['#6fa6e3','#7fb2e8','#9fc4ef','#eef3f2'],['#7fb2e8','#9fc4ef','#f6ead2','#f2d16b'],['#8fa0d6','#c9a6e8','#f4a7b9','#f7d3b5'],['#1d1924','#17132e','#221a42','#6a3aa0']];
const HG_LAND=[['#b8e0a8','#8fd17c','#4f9e43','#84bc52','#6f9f4a','#8fd17c'],['#b8e0a8','#84bc52','#5f9a50','#84bc52','#6f9f4a','#b8e0a8'],['#6f9474','#5f9a50','#2f7a3a','#5f9a50','#4a7a32','#82b05a'],['#221a42','#1f5a2e','#10241a','#1f5a2e','#10241a','#2f7a3a']];
const HG_PINK={m:'#f4a7b9',l:'#fde4d0',d:'#eba3bb',s:'#c96f6f'};
const HG_SMALL=[['#ffffff','#ffd23f'],['#c9a6e8','#ffd23f'],['#e8506c','#f6ead2'],['#ffd23f','#cf7652'],['#7fb2e8','#fffdf7'],['#f2a03a','#fffdf7']];
const hgCalm=matchMedia('(prefers-reduced-motion: reduce)');
const hgSpot=i=>Math.round(HG.cx+HG_SPOT[i%HG_SPOT.length]*Math.min(HG.W,170));
const hgStage=left=>left>=5?0:left>=3?1:left>=1?2:3;
function hgCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;return c;}
/* a tilted oval with ink outline, light on its upper left, shade on its lower right */
function hgOval(X,cx,cy,a,b,ang,C,vein){
  const c=Math.cos(ang),s=Math.sin(ang),R=Math.ceil(Math.max(a,b))+2,ins=(x,y,g)=>{const u=x*c+y*s,v=-x*s+y*c;return u*u/((a+g)*(a+g))+v*v/((b+g)*(b+g))<=1;};
  for(let y=-R;y<=R;y++)for(let x=-R;x<=R;x++){const px=Math.round(cx)+x,py=Math.round(cy)+y;
    if(ins(x,y,0)){X.fillStyle=!ins(x+2,y+2,0)?C.d:!ins(x-2,y-2,0)?C.l:vein&&Math.abs(-x*s+y*c)<.6&&x*c+y*s<a*.5?C.d:C.m;X.fillRect(px,py,1,1);}
    else if(ins(x-1,y,0)||ins(x+1,y,0)||ins(x,y-1,0)||ins(x,y+1,0)){X.fillStyle='#2a2430';X.fillRect(px,py,1,1);}}
}
const hgAng=i=>i*Math.PI*2/HANG_MAX-Math.PI/2;
/* the order in which the petals let go, so the flower never looks half shaved */
const HG_DROP=[3,6,1,4,0,5,2];
function hgPetals(){const r=HG.rb,n=2*r+6,m=n>>1;HG.pet=Array.from({length:HANG_MAX},(_,i)=>{const c=hgCv(n,n),X=c.getContext('2d'),a=hgAng(i);
  hgOval(X,m+Math.cos(a)*r*.64,m+Math.sin(a)*r*.64,r*.38,r*.29,a,HG_PINK);return c;});HG.flat=null;}
/* size and scale: called when the screen or the lower part changes */
function hgFit(){
  if(!hOpen||!hUI)return;const vw=innerWidth,vh=innerHeight,ps=clamp(Math.floor(Math.min(vw/122,vh/200)),2,6),W=Math.ceil(vw/ps),H=Math.ceil(vh/ps),cv=hUI.cv;
  const wt=Math.floor(hUI.low.getBoundingClientRect().top/ps),top=Math.ceil((SAT+58)/ps);
  // the meadow's edge stays put while a word is played: keys and cards are equally high
  const gy=clamp(wt-(vh<500?12:16),top+36,H-20),rb=clamp(Math.floor((gy-top)*.2),11,30);
  if(HG.W!==W||HG.H!==H||HG.gy!==gy||!HG.pet||HG.ps!==ps){Object.assign(HG,{W,H,ps,gy,top,cx:W>>1,back:{},lie:[]});cv.width=W;cv.height=H;cv.style.width=W*ps+'px';cv.style.height=H*ps+'px';hUI.nk='';}
  if(HG.rb!==rb||!HG.pet){HG.rb=rb;hgPetals();}
}
addEventListener('resize',()=>{if(hOpen){hgFit();}});
/* ---- sky and meadow, painted once per time of day ---- */
function hgBack(st){
  if(HG.back[st])return HG.back[st];const {W,H,gy}=HG,sky=hgCv(W,H),X=sky.getContext('2d'),S=HG_SKY[st],hz=gy-10;
  const B=[[0,1],[3,2]];for(let y=0;y<gy+4;y++){const t=clamp(y/hz,0,.999)*3,i=Math.floor(t),f=t-i;for(let x=0;x<W;x+=1){const on=f>.62&&(f-.62)/.38*4>B[y&1][x&1]+.4;X.fillStyle=S[on?i+1:i];X.fillRect(x,y,1,1);}}
  if(st===3){const r=rng(7);for(let i=0;i<W*gy/520;i++){const x=Math.floor(r()*W),y=Math.floor(r()*gy*.7),b=r()<.25;X.fillStyle='#f6ead2';X.fillRect(x,y,1,1);if(b){X.fillRect(x-1,y,3,1);X.fillRect(x,y-1,1,3);}}}
  const land=hgCv(W,H),L=land.getContext('2d'),C=HG_LAND[st],r=(x,y,w,h,c)=>{L.fillStyle=c;L.fillRect(x,y,w,h);};
  for(let x=0;x<W;x++){const h1=Math.round(17+Math.sin(x/31+1)*6+Math.sin(x/13)*2),h2=Math.round(8+Math.sin(x/23+4)*4);
    r(x,gy-h1,1,h1,C[0]);r(x,gy-h2,1,h2+2,C[1]);}
  // round trees along the far edge of the meadow, bigger towards the sides
  const q=rng(31);for(let x=-4;x<W+6;){const far=Math.abs(x-W/2)/(W/2),R=Math.round(4+far*6+q()*3);if(far>.42||q()<.25){const y=gy-R+1;L.fillStyle=C[2];for(let dy=-R;dy<=R;dy++){const w=Math.round(Math.sqrt(R*R-dy*dy));if(y+dy<gy+2)L.fillRect(x-w,y+dy,2*w+1,1);}
      L.fillStyle=C[4];for(let dy=-R+2;dy<=-1;dy++){const w=Math.round(Math.sqrt((R-2)*(R-2)-dy*dy)*.55)||1;L.fillRect(x-w-1,y+dy,w+1,1);}}
    x+=Math.round(R*1.5+q()*5);}
  r(0,gy,W,H-gy,C[3]);for(let x=0;x<W;){const w=3+Math.floor(q()*6);r(x,gy-1-(q()<.4?1:0),w,3,C[3]);x+=w+Math.floor(q()*3);}
  // grass in little tufts, thicker towards you
  for(let i=0;i<W*(H-gy)/150;i++){const x=Math.floor(q()*W),y=gy+5+Math.floor(q()*(H-gy-8));r(x,y,1,3,C[4]);r(x+2,y-1,1,4,C[4]);r(x+4,y+1,1,2,C[4]);r(x+1,y+2,3,1,C[5]);}
  return HG.back[st]={sky,land};
}
/* ---- news from the round ---- */
function hgRound(g,st){HG.left=st.left;HG.fx=[];HG.lie=[];HG.lose=st.lost?-1e8:-1e9;HG.id=g.id;while(HG.run.length<g.n)HG.run.push(-1e9);HG.run.length=g.n;HG.grow=performance.now();if(st.solved)HG.run.push(-1e9);}
function hgEvent(k,by,st){
  const t=performance.now();HG[k]=t;if(k==='hit'||k==='miss')HG.who[by]={k,t};
  if(k==='miss'){const i=HG_DROP[clamp(st.left,0,HANG_MAX-1)],p=hgBloom(t),a=hgAng(HANG_MAX-1-i);HG.left=st.left;
    HG.fx.push({k:'petal',i:HANG_MAX-1-i,x:p[0]+Math.cos(a)*HG.rb*.64,y:p[1]+Math.sin(a)*HG.rb*.64,t,s:Math.cos(a)>=0?1:-1});}
  if(k==='win'){HG.run.push(t);const p=hgBloom(t);for(let i=0;i<26;i++){const a=i*2.4,v=22+(i*37)%38;HG.fx.push({k:'bit',x:p[0],y:p[1],vx:Math.cos(a)*v,vy:Math.sin(a)*v-26,t,c:['#ffd23f','#f4a7b9','#fffdf7','#c9a6e8'][i%4]});}}
}
/* tapping the flower tickles it */
function hgPoke(x,y){const p=hgBloom(performance.now()),px=x/HG.ps,py=y/HG.ps;if(Math.hypot(px-p[0],py-p[1])<HG.rb){HG.joy=performance.now();try{buzz('tick');Sfx.click();}catch(e){}}}
/* ---- every frame ---- */
function hgBloom(t){   // where the middle of the flower is
  const h=HG.gy-HG.top-HG.rb,sw=hgCalm.matches?0:Math.sin(t/1100)*1.6,by=HG.gy-Math.min(h,Math.round(HG.rb*2.7)),
    j=(t-Math.max(HG.hit,HG.joy))/420,w=(t-HG.win)/1800,m=(t-HG.miss)/380,l=clamp((t-HG.lose)/1100,0,1),e=l*l*(3-2*l);
  let x=HG.cx+sw,y=by;if(HG.lose<=-1e9)return end(0);return end(e);
  function end(e){if(j>=0&&j<1)y-=Math.sin(j*Math.PI)*5;if(w>=0&&w<1)y-=Math.abs(Math.sin(w*Math.PI*3))*7;if(m>=0&&m<1)x+=Math.sin(m*Math.PI*4)*3*(1-m);
    return [Math.round(x+e*HG.rb*1.05),Math.round(y+e*HG.rb*1.15),e];}
}
function hgLoop(){cancelAnimationFrame(HG.raf);if(!hOpen)return;HG.raf=requestAnimationFrame(hgLoop);if(HG.pet)hgDraw(performance.now());}
function hgDraw(t){
  const X=hUI.X,{W,H,gy,rb}=HG,g=hRound(),st=g?hState(g):null,left=st?st.left:HANG_MAX,stage=hgStage(left),B=hgBack(stage),r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),w,h);};
  X.drawImage(B.sky,0,0);
  // the sun rises when you start and sinks with every petal, at night the moon is up
  const want=g?HG.top+8+(gy-HG.top-14)*(1-left/HANG_MAX):HG.top+(gy-HG.top)*.4,sx=Math.round(HG.cx+Math.min(W*.36,100));HG.sunY=HG.sunY?HG.sunY+(want-HG.sunY)*.06:want;
  const disc=(x,y,R,c)=>{X.fillStyle=c;for(let d=-R;d<=R;d++){const w=Math.round(Math.sqrt(R*R-d*d+R*.6));X.fillRect(x-w,y+d,2*w+1,1);}};
  if(stage<3){const y=Math.round(HG.sunY);disc(sx,y,9,stage<2?'#ffd23f':'#f2a03a');disc(sx-1,y-1,7,stage<2?'#f2d16b':'#ffd23f');}
  else{const y=HG.top+16;X.fillStyle='#f6ead2';for(let d=-8;d<=8;d++)for(let q=-8;q<=8;q++)if(q*q+d*d<=68&&(q-4)*(q-4)+(d+2)*(d+2)>50)X.fillRect(sx+q,y+d,1,1);}
  if(stage<3)[[.1,.16,0],[.62,.3,1],[.35,.02,2]].forEach(([fx,fy,i])=>{const wide=W+50,x=Math.round(((fx*W+t/(900+i*350))%wide)-26),y=Math.round(HG.top+fy*(gy-HG.top)),c=stage===2?'#fde4d0':'#ffffff',d=stage===2?'#eba3bb':'#cfd6da';
    r(x+6,y-6,9,3,c);r(x+3,y-3,17,4,c);r(x,y,25,4,c);r(x+13,y-5,6,3,c);r(x+1,y+4,23,1,d);r(x+4,y+3,8,1,d);});
  X.drawImage(B.land,0,0);
  hgRun(X,t);
  HG.lie.forEach(p=>hgLie(X,p));
  // the players in the meadow: a hop for a right letter, a little shake for a wrong one
  const ps=st?st.ps:hPlayers(null);ps.slice(0,HG_SPOT.length).forEach((p,i)=>{if(p.gone)return;const w=HG.who[i],d=w?(t-w.t)/420:9,win=t-HG.win<2600;
    let x=hgSpot(i),y=gy+7+(i%3);if(d<1&&w.k==='hit')y-=Math.sin(d*Math.PI)*7;if(d<1&&w.k==='miss')x+=Math.round(Math.sin(d*Math.PI*5)*1.4);if(win)y-=Math.abs(Math.sin((t-HG.win)/210+i))*6;
    r(hgSpot(i)-5,gy+7+(i%3),11,2,HG_LAND[stage][4]);drawAvatar(X,x,Math.round(y),p.l,{blink:(t/170+i*9)%24<1,t:t/1000,shadow:false,cheer:win});});
  hgFlower(X,t,left,st);
  HG.fx=HG.fx.filter(f=>hgFx(X,f,t));
  hgBeeDraw(X,t);
}
/* one flower in the meadow for every word in a row */
function hgRun(X,t){
  const n=HG.run.length,{W,gy}=HG;for(let i=Math.max(0,n-26);i<n;i++){const r=rng(i*97+5),side=i%2?1:-1;let x=0;do x=Math.round(HG.cx+side*(12+r()*(W/2-17)));while(Math.abs(x-hgSpot(0))<11);const y=gy+4+Math.floor(r()*11),k=clamp((t-HG.run[i]-500)/500,0,1);if(k<=0)continue;
    const h=Math.round((7+r()*4)*(k<1?k*(1+Math.sin(k*Math.PI)*.35):1)),c=HG_SMALL[Math.floor(r()*HG_SMALL.length)],R=(a,b,w,q,f)=>{X.fillStyle=f;X.fillRect(x+a,y+b,w,q);};
    R(0,-h,1,h,'#2f7a3a');R(1,-3,2,1,'#2f7a3a');R(-2,-4,2,1,'#2f7a3a');
    R(-3,-h-2,7,3,'#2a2430');R(-2,-h-3,5,5,'#2a2430');R(-1,-h-4,3,7,'#2a2430');R(-2,-h-1,5,1,c[0]);R(0,-h-3,1,5,c[0]);R(-1,-h-2,3,3,c[0]);R(0,-h-1,1,1,c[1]);}
}
function hgLie(X,p){if(!HG.flat){const w=2*Math.ceil(HG.rb*.36)+7;HG.flat=hgCv(w,w);hgOval(HG.flat.getContext('2d'),w>>1,w>>1,HG.rb*.36,HG.rb*.13,0,HG_PINK);}X.drawImage(HG.flat,p.x-(HG.flat.width>>1),p.y-(HG.flat.height>>1));}
function hgFlower(X,t,left,st){
  const [bx,by,e]=hgBloom(t),{gy,rb,cx}=HG,r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(Math.round(x),Math.round(y),w,h);};
  // the stem: a curve from the ground to the flower
  const mx=cx-(bx-cx)*.6,my=Math.min(by,gy-rb*2.4)-e*rb*.5,P=[],N=60;for(let i=0;i<=N;i++){const k=i/N,q=1-k;P.push([q*q*cx+2*q*k*(e?cx-2:mx)+k*k*bx,q*q*(gy+6)+2*q*k*(e>0?my:(gy+by)/2)+k*k*by]);}
  P.forEach(([x,y])=>r(x-2,y-1,5,3,'#2a2430'));P.forEach(([x,y])=>r(x-1,y-1,3,3,'#4f9e43'));P.forEach(([x,y])=>r(x-1,y-1,1,3,'#8fd17c'));
  // two leaves for arms: up when a letter is right, hanging when it sleeps
  const joy=t-Math.max(HG.hit,HG.joy)<520||t-HG.win<2600,lift=e?-.6*e:joy?.95+Math.sin(t/70)*.18:left<=2?.1:.35+Math.sin(t/900)*.06,at=P[Math.round(N*.36)],L={m:'#5f9a50',l:'#8fd17c',d:'#2f7a3a'},ll=rb*.42;
  [-1,1].forEach(s=>{const a=s>0?-lift:Math.PI+lift;hgOval(X,at[0]+Math.cos(a)*(ll+1),at[1]+Math.sin(a)*(ll+1),ll,rb*.17,a,L,true);});
  // petals, a touch further out while it is glad
  const m=(HG.rb*2+6)>>1,out=joy&&!hgCalm.matches?1:0,back=clamp((t-HG.grow)/420,0,1);
  for(let q=0;q<left;q++){const i=HANG_MAX-1-HG_DROP[q],a=hgAng(i),o=out-(back<1?Math.round((1-back)*4):0);X.drawImage(HG.pet[i],Math.round(bx-m+Math.cos(a)*o),Math.round(by-m+Math.sin(a)*o));}
  // the face
  const R=Math.round(rb*.42);hgOval(X,bx,by,R,R,0,{m:'#ffd23f',l:'#f6ead2',d:'#dfa868'});hgFace(X,bx,by,R,t,left,e,joy);
}
function hgFace(X,x,y,R,t,left,e,joy){
  const r=(a,b,w,h,c)=>{X.fillStyle=c||'#2a2430';X.fillRect(x+a,y+b,w,h);},ex=Math.max(3,Math.round(R*.42)),ow=t-HG.miss<700,win=t-HG.win<2600,blink=t%3700<130,sm=R<7;
  const eye=(f)=>{f(-ex);f(ex);};
  if(e>0){eye(a=>{r(a-1,0,3,1);r(a-2,-1,1,1);r(a+2,-1,1,1);});r(-1,4,3,1);   // asleep
    if(e>=1)[0,1,2].forEach(i=>{const k=((t/2600+i/3)%1),zx=R+3+Math.round(k*12)+i,zy=-R-Math.round(k*16);if(k<.9){r(zx,zy,4,1,'#f6ead2');r(zx+2,zy+1,1,1,'#f6ead2');r(zx+1,zy+2,1,1,'#f6ead2');r(zx,zy+3,4,1,'#f6ead2');}});return;}
  if(!sm){r(-ex-3,2,2,2,'#f2a03a');r(ex+2,2,2,2,'#f2a03a');}
  if(ow){eye(a=>{const s=a<0?1:-1;r(a-s,-3,1,1);r(a,-2,1,1);r(a+s,-1,1,1);r(a,0,1,1);r(a-s,1,1,1);});r(-1,4,3,3);r(0,5,1,1,'#e8506c');return;}
  if(win||joy){eye(a=>{r(a-2,-1,1,2);r(a-1,-2,3,1);r(a+2,-1,1,2);});r(-3,3,7,1);r(-2,4,5,2);r(-1,6,3,1);r(-1,5,3,1,'#e8506c');return;}
  if(blink)eye(a=>r(a-1,-1,3,1));
  else if(left<=2){eye(a=>{r(a-2,-4,5,6);r(a-1,-3,3,4,'#fffdf7');r(a,-2+(t%2400<1200?0:1),1,2);});}
  else eye(a=>{r(a-1,-3,2,4);r(a-1,-3,1,1,'#fffdf7');});
  if(left<=2){r(-2,5,1,1);r(-1,4,3,1);r(2,5,1,1);const s=(t/900)%1;r(R-2,-R+1+Math.round(s*5),2,3,'#7fb2e8');}
  else if(left<=4)r(-2,4,5,1);
  else{r(-3,3,1,1);r(-2,4,5,1);r(3,3,1,1);}
}
/* a petal tumbling down (it stays in the grass), glitter from a solved word */
function hgFx(X,f,t){
  const k=(t-f.t)/1000;
  if(f.k==='petal'){const y=f.y-10*Math.sin(Math.min(1,k*2)*Math.PI/2)+Math.max(0,k-.25)*52,x=f.x+f.s*Math.min(1,k)*9+Math.sin(k*4)*5,ly=HG.gy+6+(f.i%3)*3;
    if(y>=ly){HG.lie.push({x:Math.round(x),y:ly});return false;}
    const i=(f.i+Math.floor(k*3))%HANG_MAX,a=hgAng(i),m=(HG.rb*2+6)>>1;X.drawImage(HG.pet[i],Math.round(x-m-Math.cos(a)*HG.rb*.64),Math.round(y-m-Math.sin(a)*HG.rb*.64));return true;}
  if(k>1.5)return false;const x=Math.round(f.x+f.vx*k),y=Math.round(f.y+f.vy*k+34*k*k);if(k<1.1||Math.floor(t/70)%2){X.fillStyle=f.c;X.fillRect(x-1,y,3,1);X.fillRect(x,y-1,1,3);}return true;
}
/* the bee: hums beside the flower until you tap it, then carries its letter to the word */
function hgBeeDraw(X,t){
  const U=hUI,b=hBee,g=hRound(),play=!!g&&!hOver(g,Date.now())&&!(g.own&&g.mine),show=!!b&&!b.go&&play;if(U.bee.hidden===show)U.bee.hidden=!show;let tip=false;
  if(b){const s=HG.W>200?1.9:1.3,hx=clamp(HG.cx-HG.rb*s-6,14,HG.W),hy=HG.gy-HG.rb*2.7-HG.rb*.9;let x=hx+Math.sin(t/520)*4,y=Math.max(HG.top+10,hy)+Math.sin(t/260)*3;
    const a=clamp((t-b.at)/900,0,1);if(a<1){const q=(1-a)*(1-a);x-=q*(hx+20);y-=q*30;}
    if(b.go){const i=g?g.w.indexOf(b.c):0,el=U.word.children[Math.max(0,i)],k=clamp((t-b.go)/HG_FLY,0,1),e=k*k*(3-2*k);if(el){const q=el.getBoundingClientRect(),tx=(q.left+q.width/2)/HG.ps,ty=q.top/HG.ps-5;x+=(tx-x)*e;y+=(ty-y)*e-Math.sin(k*Math.PI)*14;}}
    x=Math.round(x);y=Math.round(y);hgBeeSprite(X,x,y,t);
    if(show){const w=60;U.bee.style.left=Math.round(x*HG.ps-w/2)+'px';U.bee.style.top=Math.round(y*HG.ps-w/2)+'px';if(!HG.beeTold){try{HG.beeTold=localStorage.getItem('garden-hang-bee')==='1'?1:0;}catch(e){}tip=!HG.beeTold&&a>=1;}
      if(tip){U.tip.style.left=Math.max(6,Math.round(hx*HG.ps-34))+'px';U.tip.style.top=Math.round((Math.max(HG.top+10,hy)-24)*HG.ps)+'px';}}}
  if(U.tip.hidden===tip)U.tip.hidden=!tip;
}
function hgBeeSprite(X,x,y,t){const r=(a,b,w,h,c)=>{X.fillStyle=c;X.fillRect(x+a,y+b,w,h);},up=Math.floor(t/60)%2;
  if(up){r(-4,-9,5,6,'#2a2430');r(-3,-8,3,5,'#eef3f2');r(1,-8,4,5,'#2a2430');r(2,-7,2,4,'#cfd6da');}else{r(-6,-6,6,4,'#2a2430');r(-5,-5,4,2,'#eef3f2');r(1,-6,4,3,'#2a2430');r(2,-5,2,2,'#cfd6da');}
  r(-6,-3,13,8,'#2a2430');r(-5,-4,11,10,'#2a2430');r(-5,-2,11,6,'#ffd23f');r(-4,-3,9,8,'#ffd23f');r(-4,3,8,2,'#dfa868');r(-3,-3,2,8,'#2a2430');r(0,-3,2,8,'#2a2430');r(-7,0,1,2,'#2a2430');
  r(4,-1,1,2,'#2a2430');r(3,2,2,1,'#e8506c');r(4,-6,1,2,'#2a2430');r(5,-7,1,1,'#2a2430');}
