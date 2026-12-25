/* ================= the quiz show's stage (whole screen since 25 Dec 2026, Sisi) =================
   A show in the fair's tent: red curtain, a backdrop of rays in the topic's colour, a wooden stage with one desk per player
   and the audience in front of it. The still parts are painted once per size and topic (#qBack); only the players and the
   audience move, on their own strip at the bottom (#qStage). One canvas pixel = one game pixel, the page enlarges it. */
const QS_RAY={'':'#a8e0da',mix:'#a8e0da',geo:'#9fc4ef',his:'#f2d16b',nat:'#b8e0a8',sci:'#c9a6e8',food:'#f7d3b5',pop:'#f4a7b9',sport:'#dfa868',tech:'#8fa0d6',art:'#e9b9a9'};
const QS_DESK=['#e8506c','#4b9bd6','#ffd23f','#5c9a3c','#c9a6e8','#f2a03a','#a8e0da','#f4a7b9'];
const QS_H=84;                       // height of the moving strip in game pixels (plus the phone's lower edge)
let qsV=null,qsKey='',qsAud=null,qsRight=0;
const qsCw=W=>W>190?Math.min(34,Math.round(W*.07)):6;   // width of the side curtains
const qBack=document.getElementById('qBack'),qStage=document.getElementById('qStage'),qNames=document.getElementById('qNames');
function qsR(x,a,b,w,h,c){x.fillStyle=c;x.fillRect(a,b,w,h);}
// the same whole-number scale as the other full-screen games
function qsFit(ck){
  const w=quizM.clientWidth,h=quizM.clientHeight;if(!w||!h)return;
  const dpr=devicePixelRatio||1,key=[w,h,dpr,SAT,SAB,ck].join();if(key===qsKey)return;qsKey=key;
  const k=Math.max(1,Math.floor(Math.min(w*dpr/130,h*dpr/200)+.001)),W=Math.ceil(w*dpr/k),H=Math.ceil(h*dpr/k),q=k/dpr;
  qsV={W,H,q,sat:Math.ceil(SAT/q),low:Math.ceil(SAB/q)};qsV.sh=QS_H+qsV.low;
  quizM.style.setProperty('--q',q+'px');quizM.style.setProperty('--cw',(qsCw(W)+3)*q+'px');
  qBack.width=W;qBack.height=H;qStage.width=W;qStage.height=qsV.sh;
  for(const [c,ch] of [[qBack,H],[qStage,qsV.sh]]){c.style.width=W*q+'px';c.style.height=ch*q+'px';}
  qStage.style.top=(H-qsV.sh)*q+'px';qNames.dataset.k='';qsPaint(ck);
}
function qsPaint(ck){
  const {W,H,q,sat,sh}=qsV,X=qBack.getContext('2d'),ray=QS_RAY[ck]||QS_RAY[''],lit=mix(ray,'#fffdf7',.38),fl=H-sh+48,top=sat+Math.max(22,Math.ceil(58/q));
  // rays from behind the players
  const cx=W/2,cy=fl-18,N=18,im=X.createImageData(W,H),A=hex(ray),B=hex(lit);
  for(let y=0;y<fl;y++)for(let x=0;x<W;x++){const a=Math.atan2(y-cy,x+.5-cx)/(Math.PI*2)*N+N,c=Math.floor(a+.25)%2?A:B,p=(y*W+x)*4;im.data[p]=c[0];im.data[p+1]=c[1];im.data[p+2]=c[2];im.data[p+3]=255;}
  X.putImageData(im,0,0);
  // the stage: boards, a rounded front with a row of lamps
  qsR(X,0,fl,W,H,'#2a2430');qsR(X,0,fl+1,W,13,'#dfa868');qsR(X,0,fl+1,W,2,'#e9c08a');
  for(let i=-Math.ceil(W/28);i<=Math.ceil(W/28);i++)for(let y=0;y<11;y++)qsR(X,Math.round(cx+i*14+i*y*.35),fl+3+y,1,1,'#c99b5c');
  qsR(X,0,fl+14,W,1,'#2a2430');qsR(X,0,fl+15,W,11,'#a06c48');qsR(X,0,fl+15,W,1,'#caa476');qsR(X,0,fl+24,W,2,'#8a5a36');
  const n=Math.floor((W-8)/12),x0=Math.round((W-(n-1)*12)/2);for(let i=0;i<n;i++){const a=x0+i*12;qsR(X,a-1,fl+17,3,5,'#2a2430');qsR(X,a-2,fl+18,5,3,'#2a2430');qsR(X,a-1,fl+18,3,3,'#ffd23f');qsR(X,a-1,fl+18,1,1,'#fffdf7');}
  qsR(X,0,fl+26,W,H,'#4a3830');
  // curtains: folds at both sides, a swag across the top with a gold fringe
  const C=['#e8506c','#d9483b','#c96f6f'],red='#e8506c',dk=mix(red,'#2a2430',.26),lt=mix(red,'#fffdf7',.2),cw=qsCw(W);
  const fold=(x,y,w,h,i)=>{qsR(X,x,y,w,h,i%4===0?lt:i%4===3?dk:red);};
  for(const s of [0,1]){for(let i=0;i<cw;i++){const x=s?W-1-i:i,b=fl+4-(i>>2)%2;fold(x,0,1,b,(i/ (cw>10?2:1))|0);qsR(X,x,b-3,1,2,'#ffd23f');qsR(X,x,b,1,1,'#2a2430');}qsR(X,s?W-1-cw:cw,0,1,fl+4,'#2a2430');}
  const sw=Math.max(22,Math.round(W/Math.max(5,Math.round(W/30)))),m=Math.ceil(W/sw)+1,ox=Math.round((W-m*sw)/2);
  for(let x=0;x<W;x++){const u=((x-ox)%sw)/sw*2-1,d=Math.round(Math.sqrt(Math.max(0,1-u*u))*7),y=top+d;
    const i=Math.floor(((x-ox)%sw)/sw*12);qsR(X,x,0,1,y,i%4===0?lt:i%4===3?dk:red);qsR(X,x,y-1,1,2,'#ffd23f');qsR(X,x,y+1,1,1,'#f2a03a');qsR(X,x,y+2,1,1,'#2a2430');}
}
// the audience: the town from behind, seen up to the shoulders
function qsPeople(){
  if(qsAud&&qsAud.W===qsV.W)return qsAud;
  const r=rng(23),pick=a=>a[Math.floor(r()*a.length)],n=Math.ceil(qsV.W/17)+1,L=[];
  const hair=['#2a2430','#6b4430','#a06c48','#3b2a22','#f2d16b','#8a5a36','#cf7652'],tops=['#7a90c2','#5f9a50','#b97a8c','#4796a8','#c99b5c','#6a3aa0','#c96f6f'],cut=OPT.hair,town=typeof FOLK!=='undefined'?FOLK.filter(f=>f.look).slice(0,4):[];
  let last='';for(let i=0;i<n;i++){let hc,tp;do hc=pick(hair);while(hc===last);last=hc;tp=pick(tops);
    const look=i%3===1&&town[i/3|0]?town[i/3|0].look:Object.assign({},DEF_LOOK,{skin:pick(['#f7d3b5','#eab892','#a06c48','#cf9670']),hair:pick(cut),hairColor:hc,top:tp,bottom:'pants',bottomColor:'#7a90c2'});
    const c=beeCv(20,40),x=c.getContext('2d');drawAvatar(x,10,38,look,{back:true,blink:false,t:0,shadow:false});
    x.globalCompositeOperation='source-atop';x.globalAlpha=.16;x.fillStyle='#2a2430';x.fillRect(0,0,20,40);   // they sit in the dark
    L.push({c,x:Math.round((i-(n-1)/2)*17+qsV.W/2)-10,d:Math.floor(r()*3)});}
  return qsAud={W:qsV.W,L};
}
// players behind their desks: the lamp on the desk tells who has answered, the winner hops with a crown
function qDrawStage(g,P,players,upto){
  if(!qsV)return;
  const {W,q,sh}=qsV,X=qStage.getContext('2d'),t=performance.now(),now=Date.now(),play=g&&g.ph==='play'&&P.ph!=='none',end=play&&P.ph==='end',calm=matchMedia('(prefers-reduced-motion: reduce)').matches;
  X.clearRect(0,0,W,sh);
  const n=Math.max(1,players.length),gap=Math.min(56,(W-16)/n),dw=Math.floor(Math.min(34,gap-2)),fl=57,sc=players.map(p=>play?qScore(g,p.a,upto):0),top=Math.max(0,...sc),tie=n>1&&sc.filter(v=>v===top).length>1;
  const inQ=play&&(P.ph==='q'||P.ph==='rev'),revAt=P.ph==='rev'?P.T.R[P.i]:0,since=now-revAt;let cheer=end&&top>0&&since>0;
  const pos=players.map((p,i)=>Math.round(W/2+(i-(n-1)/2)*gap));
  players.forEach((p,i)=>{
    const cx=pos[i],win=end&&top>0&&!tie&&sc[i]===top,x=inQ&&p.a[P.i],ok=x&&P.ph==='rev'?x[0]===g.qs[P.i][2]:null;if(ok)cheer=true;
    const hop=calm?0:win?Math.round(Math.abs(Math.sin(t/220))*4):ok?Math.round(Math.abs(Math.sin(since/140))*4*Math.max(0,1-since/1500)):0;
    if(!p.gone)drawAvatar(X,cx,fl-6-hop,p.l,{blink:(t/1000+i*1.3)%4<.13,t:0,shadow:false,cheer:!!(win||ok)});
    if(win){const y=fl-6-25-(p.l&&p.l.hat&&p.l.hat!=='none'?11:6)-hop;[[-5,0,11,7,'#2a2430'],[-4,1,2,5,'#ffd23f'],[-1,1,3,5,'#ffd23f'],[3,1,2,5,'#ffd23f'],[-4,3,9,3,'#ffd23f'],[-4,5,9,1,'#f2a03a'],[0,3,1,1,'#e8506c']].forEach(([a,b,w,h,c])=>qsR(X,cx+a,y+b,w,h,c));}
    // the desk
    const c=QS_DESK[i%8],a=cx-(dw>>1),y=fl-17;
    qsR(X,a,y,dw,19,'#2a2430');qsR(X,a+1,y+1,dw-2,17,c);qsR(X,a+1,y+4,1,14,mix(c,'#fffdf7',.35));qsR(X,a+dw-3,y+4,2,14,mix(c,'#2a2430',.22));
    qsR(X,a-1,y,dw+2,4,'#2a2430');qsR(X,a,y+1,dw,2,mix(c,'#fffdf7',.45));
    if(dw>22){qsR(X,a+3,y+5,dw-6,12,'#2a2430');qsR(X,a+4,y+6,dw-8,10,'#fffdf7');}else qsR(X,a+1,y+5,dw-2,12,'#fffdf7');
    if(inQ){const lx=a+dw-6,col=!x?'#9f9ca2':ok===null?'#ffd23f':ok?'#8fd17c':'#e8506c';qsR(X,lx-1,y-4,6,5,'#2a2430');qsR(X,lx,y-5,4,1,'#2a2430');qsR(X,lx,y-4,4,4,col);qsR(X,lx,y-4,1,1,'#fffdf7');}
  });
  // the audience jumps along when somebody is right
  const au=qsPeople();au.L.forEach((o,i)=>{const up=cheer&&!calm?Math.round(Math.abs(Math.sin(t/170+o.d))*3):Math.floor(t/900+o.d*.37)%4===0&&!calm?1:0;X.drawImage(o.c,o.x,sh-qsV.low-18-up+o.d%2);});
  const nk=[q,W,sh].join()+players.map((p,i)=>p.peer+':'+p.n+':'+(p.me?1:0)+':'+(play?sc[i]:'')).join(',');
  if(qNames.dataset.k!==nk){qNames.dataset.k=nk;qNames.innerHTML='';qNames.style.top=(qsV.H-sh+fl-11)*q+'px';
    players.forEach((p,i)=>{const d=document.createElement('div'),s=document.createElement('span');s.textContent=p.me?'You':p.n;d.appendChild(s);
      if(play&&P.ph!=='count'){const b=document.createElement('b');b.textContent=sc[i];d.appendChild(b);}
      d.style.left=(pos[i]-(dw>>1)+(dw>22?4:1))*q+'px';d.style.width=(dw-(dw>22?8:2))*q+'px';if(dw<=22)d.className='slim';qNames.appendChild(d);
      if(s.scrollWidth>s.clientWidth+1)s.hidden=true;});}   // a name too long for a narrow desk stays away instead of being cut
}
// the host on a little podium; the tail of the speech bubble belongs to this picture, so it always meets the bubble
const qDuckC=document.getElementById('qDuck'),qDuckX=qDuckC.getContext('2d');let qDuckK='';
function qDrawDuck(){const now=performance.now(),open=now<qTalk&&Math.floor(now/110)%2===0,bob=now<qTalk?0:Math.floor(now/600)%2,k=(open?1:0)+':'+bob;
  if(k===qDuckK)return;qDuckK=k;const X=qDuckX;X.clearRect(0,0,31,38);try{X.drawImage(duckImg['1'][open?1:0],0,bob);}catch(e){}
  qsR(X,1,29,23,8,'#2a2430');qsR(X,0,30,25,6,'#2a2430');qsR(X,1,30,23,2,'#f6ead2');qsR(X,1,32,23,4,'#e8506c');for(let i=0;i<4;i++)qsR(X,3+i*6,33,2,2,'#ffd23f');
  for(let i=0;i<5;i++){qsR(X,25+i,20-i,1,i*2+1,'#fffdf7');qsR(X,25+i,19-i,1,1,'#4a3830');qsR(X,25+i,21+i,1,1,'#4a3830');}qsR(X,30,15,1,11,'#fffdf7');}
// twelve lamps, one per second, go out from the right
const qBar=document.getElementById('qBar'),qBarX=qBar.getContext('2d');let qBarK='';
function qDrawLamps(left){const n=Math.ceil(left/1000),low=left<3500,k=n+':'+low;if(k===qBarK)return;qBarK=k;qBarX.clearRect(0,0,106,7);
  for(let i=0;i<12;i++){const on=i<n,a=i*9;qsR(qBarX,a+2,0,3,7,'#2a2430');qsR(qBarX,a,2,7,3,'#2a2430');qsR(qBarX,a+1,1,5,5,'#2a2430');const c=on?low?'#e8506c':'#ffd23f':'#9f9ca2';qsR(qBarX,a+2,1,3,5,c);qsR(qBarX,a+1,2,5,3,c);if(on)qsR(qBarX,a+2,2,1,1,'#fffdf7');}}
