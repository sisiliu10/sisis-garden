/* ================= Twofold: one number puzzle a day, the same board for everyone (Sisi, 3 Dec 2026) =================
   Drag a number onto the same number right next to it (up, down, left or right). They add up, the new number stays on the
   square you dropped it on and the square you came from goes empty for good. Clear the board down to one number.
   The board comes from the date, so all friends get the same one; it is built backwards from the last number by splitting,
   so there is always a way through. Time, hints and the streak go to gardens/<you>/x/twofold, which friends read for
   today's list. A game in the style of a daily merge puzzle, with its own name, rules text and pixel look.
   On the arcade wall a screen shows today's board. */
const TF_START='2026-12-03';                                              // puzzle no. 1
const TF_SIZES=[[4,4],[3,3],[3,4],[3,5],[4,4],[3,4],[4,4]];               // rows x columns by weekday, Sunday first
const TF_COL=['#fffdf7','#ffe6a8','#ffd23f','#ffac4a','#ff7a6a','#ff6fae','#e08cff','#a99bff','#7cb8ff','#5fdcf2','#7cf08a','#c9f26a'];
const TF_UNDO={x:97,y:3,w:29,h:13},TF_HINT={x:129,y:3,w:28,h:13};
const TF_DIG=['111101101101111','010110010010111','111001111100111','111001011001111','101101111001001','111100111001111',
  '111100111101111','111001010010010','111101111101111','111101111001111'];

/* ---------- days ---------- */
const tfPad=n=>String(n).padStart(2,'0');
function tfDay(d){d=d||new Date();return d.getFullYear()+'-'+tfPad(d.getMonth()+1)+'-'+tfPad(d.getDate());}
function tfToday(){return window.__tfFakeDay||tfDay();}
function tfShift(day,n){const [y,m,d]=day.split('-').map(Number);return tfDay(new Date(y,m-1,d+n));}
function tfNo(day){const [y,m,d]=day.split('-').map(Number),[a,b,c]=TF_START.split('-').map(Number);return Math.max(1,Math.round((Date.UTC(y,m-1,d)-Date.UTC(a,b-1,c))/864e5)+1);}
function tfFmt(s){s=Math.max(0,Math.floor(s));const h=Math.floor(s/3600),m=Math.floor(s/60)%60,x=s%60;return (h?h+':'+tfPad(m):m)+':'+tfPad(x);}

/* ---------- the board: an array of R*C numbers, 0 = empty ---------- */
function tfRng(seed){let a=seed>>>0;return()=>{a=a+0x6D2B79F5>>>0;let t=a;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296;};}
function tfHash(s){let h=2166136261;for(const ch of s){h^=ch.charCodeAt(0);h=Math.imul(h,16777619)>>>0;}return h;}
function tfNb(R,C,i){const r=Math.floor(i/C),c=i%C,o=[];if(r>0)o.push(i-C);if(r<R-1)o.push(i+C);if(c>0)o.push(i-1);if(c<C-1)o.push(i+1);return o;}
function tfMoves(b,R,C){const m=[];for(let i=0;i<b.length;i++)if(b[i])for(const j of tfNb(R,C,i))if(b[j]===b[i])m.push([i,j]);return m;}
const tfLeft=b=>b.reduce((n,v)=>n+(v?1:0),0);
// backwards from one number: keep splitting a number into two halves, one of them on an empty square next to it.
// Often it splits one of the two halves it just made, so the numbers run from big to small like a chain.
function tfBuild(R,C,rnd){
  const n=R*C,b=new Array(n).fill(0),E=Math.ceil(Math.log2(n))+(n>9?4:3)+Math.floor(rnd()*2);
  b[Math.floor(rnd()*n)]=2**E;const sol=[];let last=[];
  for(let k=1;k<n;k++){const cand=[];let tw=0;
    for(let i=0;i<n;i++)if(b[i]>=2)for(const j of tfNb(R,C,i))if(!b[j]){const w=(last.includes(i)&&rnd()<.75?30:1)*Math.log2(b[i]);cand.push([i,j,w]);tw+=w;}
    if(!cand.length)return null;
    let x=rnd()*tw,pick=cand[cand.length-1];for(const q of cand){x-=q[2];if(x<=0){pick=q;break;}}
    const [i,j]=pick;b[i]/=2;b[j]=b[i];sol.push([j,i]);last=[i,j];}
  return {b,sol:sol.reverse()};
}
// of 40 tries, the board with the most different numbers and the fewest equal pairs already side by side
function tfScore(b,R,C){let pairs=0;for(let i=0;i<b.length;i++)for(const j of tfNb(R,C,i))if(j>i&&b[j]===b[i])pairs++;
  const e=b.map(v=>Math.log2(v));return new Set(b).size*3-pairs*2+(Math.max(...e)-Math.min(...e));}
const tfCache={};
function tfPuzzle(day){
  if(tfCache[day])return tfCache[day];
  const [y,m,d]=day.split('-').map(Number),[R,C]=TF_SIZES[new Date(y,m-1,d).getDay()],rnd=tfRng(tfHash('twofold|'+day));
  let best=null,bs=-1e9;for(let k=0;k<40;k++){const P=tfBuild(R,C,rnd);if(!P)continue;const s=tfScore(P.b,R,C);if(s>bs){bs=s;best=P;}}
  return tfCache[day]={R,C,b:best.b,sol:best.sol,no:tfNo(day),sum:best.b.reduce((a,v)=>a+v,0)};
}
// one empty square never fills again, so numbers in two separate groups can never meet: that board is lost
function tfConn(a,R,C){let s=-1,n=0;for(let i=0;i<a.length;i++)if(a[i]){n++;if(s<0)s=i;}if(n<2)return true;
  const seen=new Uint8Array(a.length),st=[s];seen[s]=1;let k=1;
  while(st.length){const i=st.pop();for(const j of tfNb(R,C,i))if(a[j]&&!seen[j]){seen[j]=1;k++;st.push(j);}}return k===n;}
// a way through from here: the list of moves, false when there is none, null when it took too long to tell
function tfSolve(b,R,C,limit){
  const dead=new Set(),path=[];let nodes=0;
  const go=a=>{if(++nodes>limit)throw 0;if(tfLeft(a)===1)return true;if(!tfConn(a,R,C))return false;const key=a.join(',');if(dead.has(key))return false;
    for(const [i,j] of tfMoves(a,R,C)){const v=a[i];a[j]=v*2;a[i]=0;path.push([i,j]);const ok=go(a);a[i]=v;a[j]=v;if(ok)return true;path.pop();}
    dead.add(key);return false;};
  try{return go(b.slice())?path:false;}catch(e){return null;}
}

/* ---------- my results and my friends' ---------- */
function tfClean(o){o=o&&typeof o==='object'?o:{};const day=s=>typeof s==='string'&&/^\d{4}-\d\d-\d\d$/.test(s)?s:'';
  const int=(v,m)=>Number.isFinite(+v)&&+v>0?Math.min(m,Math.floor(+v)):0;
  return {d:day(o.d),t:int(o.t,86400),h:int(o.h,99),s:int(o.s,9999),b:int(o.b,9999),n:int(o.n,99999)};}
let tfMe=null;
const tfKey=()=>'garden-twofold-'+(myId||'me');
function tfNewer(a,b){return a.d>b.d||(a.d===b.d&&a.d&&(a.t<b.t||!b.t));}
function tfMine(){
  if(tfMe)return tfMe;
  try{tfMe=tfClean(JSON.parse(localStorage.getItem(tfKey())));}catch(e){tfMe=tfClean(null);}
  if(window.__twofold&&myId)window.__twofold.load().then(d=>{if(!d)return;const s=tfClean(d);
    if(tfNewer(s,tfMe)){tfMe=s;try{localStorage.setItem(tfKey(),JSON.stringify(tfMe));}catch(e){}}
    else if(tfNewer(tfMe,s))window.__twofold.save(tfMe);}).catch(()=>{});
  return tfMe;
}
function tfStreak(m){const day=tfToday();return m.d===day||m.d===tfShift(day,-1)?m.s:0;}
function tfRecord(day,sec,h){
  const m=tfMine();if(m.d===day)return m;
  const s=m.d===tfShift(day,-1)?m.s+1:1;tfMe={d:day,t:sec,h,s,b:Math.max(m.b,s),n:m.n+1};
  try{localStorage.setItem(tfKey(),JSON.stringify(tfMe));}catch(e){}
  if(window.__twofold&&myId)window.__twofold.save(tfMe);
  return tfMe;
}
let tfFB={},tfFBat=0;
async function tfLoadFriends(force){
  if(!window.__twofold)return tfFB;if(!force&&Date.now()-tfFBat<60000)return tfFB;tfFBat=Date.now();const out={};
  await Promise.all(arcFriends().map(gd=>window.__twofold.load(gd.id).then(d=>{if(d)out[gd.id]=tfClean(d);}).catch(()=>{})));
  return tfFB=out;
}
// a round in progress survives closing the window (time included), so peeking costs time like playing
const tfRunKey=()=>'garden-twofold-run-'+(myId||'me');
function tfRunLoad(day,P){try{const r=JSON.parse(localStorage.getItem(tfRunKey()));
  const ok=b=>Array.isArray(b)&&b.length===P.R*P.C&&b.every(v=>v===0||(Number.isInteger(v)&&v>0&&(v&(v-1))===0))&&b.reduce((a,v)=>a+v,0)===P.sum;
  if(!r||r.d!==day||!ok(r.b)||!Array.isArray(r.hist)||!r.hist.every(ok))return null;return r;}catch(e){return null;}}

/* ---------- little sounds ---------- */
const tfSfx={
  merge(v){const e=Math.log2(v*2),f=300*2**(e/6);crTone(f,f*1.5,.09,.045,'square');crTone(f*2,f*2.2,.05,.015,'sine',.03);},
  pick(){crTone(900,1000,.025,.02,'square');},
  bump(){crTone(200,150,.09,.035,'square');},
  undo(){crTone(700,420,.07,.03,'triangle');},
  hint(){crTone(660,990,.08,.03,'sine');crTone(990,1320,.08,.025,'sine',.08);},
};

/* ---------- pixel numbers (3 x 5) ---------- */
function tfText(s,x,y,k,c){let cx=x;for(const ch of String(s)){if(ch===':'){AR(cx,y+k,k,k,c);AR(cx,y+3*k,k,k,c);cx+=2*k;continue;}
  const d=TF_DIG[+ch];if(d)for(let q=0;q<15;q++)if(d[q]==='1')AR(cx+(q%3)*k,y+Math.floor(q/3)*k,k,k,c);cx+=4*k;}}
const tfTextW=(s,k)=>[...String(s)].reduce((w,ch)=>w+(ch===':'?2:4)*k,0)-k;
function tfTile(x,y,s,v,lift){
  const e=Math.max(0,Math.round(Math.log2(v))),c=TF_COL[Math.min(e,TF_COL.length-1)];y-=lift||0;
  AR(x+2,y+2,s,s,'#0a0716');AR(x,y,s,s,'#2a2430');AR(x+1,y+1,s-2,s-2,c);
  AR(x+1,y+1,s-2,1,mix(c,'#ffffff',.55));AR(x+1,y+s-2,s-2,1,mix(c,'#2a2430',.22));
  const str=String(v);
  if(tfTextW(str,2)<=s-6&&10<=s-6)tfText(str,x+Math.floor((s-tfTextW(str,2))/2),y+Math.floor((s-10)/2),2,'#2a2430');
  else if(str.length*6-1<=s-3){const x0=x+Math.floor((s-str.length*6+1)/2),y0=y+Math.floor((s-7)/2);   // three digits: the taller 5 x 7 ones
    [...str].forEach((ch,n)=>{const d=CR_DIG[+ch];for(let q=0;q<35;q++)if(d[q]==='1')AR(x0+n*6+q%5,y0+Math.floor(q/5),1,1,'#2a2430');});}
  else tfText(str,x+Math.floor((s-tfTextW(str,1))/2),y+Math.floor((s-5)/2),1,'#2a2430');
}
function tfCorners(x,y,s,c){[[0,0,1,1],[s-3,0,-1,1],[0,s-3,1,-1],[s-3,s-3,-1,-1]].forEach(([a,b])=>{AR(x+a,y+b,3,1,c);AR(x+a,y+b,1,3,c);});
  AR(x-1,y-1,3,1,c);AR(x-1,y-1,1,3,c);AR(x+s-2,y-1,3,1,c);AR(x+s,y-1,1,3,c);AR(x-1,y+s,3,1,c);AR(x-1,y+s-2,1,3,c);AR(x+s-2,y+s,3,1,c);AR(x+s,y+s-2,1,3,c);}

/* ---------- the game ---------- */
const TWOFOLD={
  ownHud:true,quiet:true,sub:'Today among friends',
  lay(){const R=this.P.R,C=this.P.C,p=Math.min(28,Math.floor(96/R),Math.floor(150/C));return {p,x:Math.floor((ARC_W-p*C)/2),y:21+Math.floor((98-p*R)/2)};},
  cellXY(i,L){L=L||this.lay();return [L.x+(i%this.P.C)*L.p,L.y+Math.floor(i/this.P.C)*L.p];},
  cellAt(x,y){const L=this.lay(),c=Math.floor((x-L.x)/L.p),r=Math.floor((y-L.y)/L.p);return c<0||r<0||c>=this.P.C||r>=this.P.R?-1:r*this.P.C+c;},
  toward(i,k){const C=this.P.C,R=this.P.R,r=Math.floor(i/C),c=i%C;
    if(k==='ArrowUp')return r>0?i-C:-1;if(k==='ArrowDown')return r<R-1?i+C:-1;if(k==='ArrowLeft')return c>0?i-1:-1;if(k==='ArrowRight')return c<C-1?i+1:-1;return -1;},
  adj(i,j){return tfNb(this.P.R,this.P.C,i).includes(j);},
  reset(){
    const day=tfToday();this.day=day;this.P=tfPuzzle(day);this.practice=tfMine().d===day;
    this.b=this.P.b.slice();this.hist=[];this.t=0;this.hints=0;this.undos=0;this.resumed=false;
    if(!this.practice){const r=tfRunLoad(day,this.P);if(r){this.b=r.b;this.hist=r.hist;this.t=Math.max(0,+r.t||0);this.hints=Math.max(0,Math.floor(+r.h||0));this.undos=Math.max(0,Math.floor(+r.u||0));this.resumed=true;}}
    this.sel=null;this.cur=Math.max(0,this.b.findIndex(v=>v));this.kb=false;this.drag=null;this.anim=null;this.pop=null;this.shake=null;this.hint=null;
    this.won=null;this.wt=0;this.conf=[];this.saveT=0;this.wasPractice=this.practice;arcScore=this.hist.length;
  },
  save(){if(this.practice||this.won!==null)return;try{localStorage.setItem(tfRunKey(),JSON.stringify({d:this.day,b:this.b,hist:this.hist.slice(-80),t:Math.round(this.t*10)/10,h:this.hints,u:this.undos}));}catch(e){}},
  opened(){
    const m=tfMine(),st=tfStreak(m);
    arcGo.textContent=this.practice?'Play again':this.resumed?'Go on':'Start';
    arcMsg.textContent=this.practice?'Solved in '+tfFmt(m.t)+'. New board tomorrow.':st?'Streak: '+st+(st===1?' day':' days')+'. Keep it going today.':'';
    tfLoadFriends().then(()=>{if(arcK==='two')this.board();});
  },
  merge(i,j){
    if(this.won!==null)return;this.hist.push(this.b.slice());const v=this.b[i];this.b[j]=v*2;this.b[i]=0;
    this.anim={i,j,v,t:0};this.pop=null;this.cur=j;this.sel=null;this.hint=null;this.shake=null;arcScore=this.hist.length;
    try{tfSfx.merge(v);}catch(e){}
    if(tfLeft(this.b)===1){this.won=this.t;try{Sfx.yay();}catch(e){}
      const [x,y]=this.cellXY(j),L=this.lay();for(let k=0;k<26;k++)this.conf.push({x:x+L.p/2,y:y+L.p/2,vx:(arcRnd()-.5)*90,vy:-40-arcRnd()*60,c:TF_COL[2+k%9],t:0});
      try{localStorage.removeItem(tfRunKey());}catch(e){}}
    else this.save();
  },
  bump(i){this.shake={i,t:.25};try{tfSfx.bump();}catch(e){}},
  undo(){if(this.won!==null||!this.hist.length)return;this.b=this.hist.pop();this.undos++;this.sel=null;this.anim=null;this.pop=null;
    if(this.hint&&this.hint.undo>1)this.hint={undo:this.hint.undo-1,t:3};else this.hint=null;arcScore=this.hist.length;try{tfSfx.undo();}catch(e){}this.save();},
  // a hint: the next move of a way through from here, or how many moves to undo when this board can't be cleared any more
  hintMe(){
    if(this.won!==null)return;this.hints++;this.sel=null;const {R,C}=this.P;const sol=tfSolve(this.b,R,C,300000);
    if(sol&&sol.length)this.hint={i:sol[0][0],j:sol[0][1],t:3};
    else if(sol===false){let n=0;for(let k=this.hist.length-1;k>=0;k--){n++;if(tfSolve(this.hist[k],R,C,300000))break;}this.hint={undo:n,t:3.5};}
    else{const m=tfMoves(this.b,R,C);if(m.length)this.hint={i:m[0][0],j:m[0][1],t:3};}
    try{tfSfx.hint();}catch(e){}this.save();
  },
  // a finger or the mouse: press on a number and drag it onto its twin, or tap one and then the other
  tap(x,y){
    if(y===undefined)return;this.kb=false;
    const inB=(B,s)=>x>=B.x-s&&x<=B.x+B.w+s&&y>=B.y-s&&y<=B.y+B.h+s;
    if(y<19){if(inB(TF_UNDO,2))this.undo();else if(inB(TF_HINT,2))this.hintMe();return;}
    if(this.won!==null)return;const i=this.cellAt(x,y);
    if(i<0||!this.b[i]){this.sel=null;this.drag=null;return;}
    if(this.sel!==null&&this.sel!==i&&this.adj(this.sel,i)&&this.b[i]===this.b[this.sel]){this.merge(this.sel,i);this.drag=null;return;}
    this.drag={i,x,y,was:this.sel===i,dx:0,dy:0};this.sel=i;this.cur=i;try{tfSfx.pick();}catch(e){}
  },
  move(x,y){const D=this.drag;if(!D||this.won!==null)return;const L=this.lay(),dx=x-D.x,dy=y-D.y;D.dx=dx;D.dy=dy;
    if(Math.max(Math.abs(dx),Math.abs(dy))<L.p*.45)return;
    const k=Math.abs(dx)>Math.abs(dy)?(dx>0?'ArrowRight':'ArrowLeft'):(dy>0?'ArrowDown':'ArrowUp'),to=this.toward(D.i,k);this.drag=null;
    if(to>=0&&this.b[to]===this.b[D.i])this.merge(D.i,to);else{this.bump(D.i);this.sel=null;}},
  up(){const D=this.drag;this.drag=null;if(D&&D.was)this.sel=null;},
  // the keyboard: arrows move the frame, space or enter picks the number up, then an arrow drops it on its neighbour
  key(e){
    const k=e.key;if(this.won!==null)return k!=='Escape';
    if(k==='z'||k==='Z'||k==='u'||k==='Backspace'){this.undo();return true;}
    if(k==='h'||k==='H'){this.hintMe();return true;}
    const ar={ArrowUp:'ArrowUp',ArrowDown:'ArrowDown',ArrowLeft:'ArrowLeft',ArrowRight:'ArrowRight',w:'ArrowUp',s:'ArrowDown',a:'ArrowLeft',d:'ArrowRight'}[k];
    if(ar){this.kb=true;if(this.sel!==null){const to=this.toward(this.sel,ar);if(to>=0&&this.b[to]===this.b[this.sel])this.merge(this.sel,to);else this.bump(this.sel);}
      else{const to=this.toward(this.cur,ar);if(to>=0)this.cur=to;}return true;}
    if(k===' '||k==='Enter'){this.kb=true;if(this.sel!==null)this.sel=null;else if(this.b[this.cur]){this.sel=this.cur;try{tfSfx.pick();}catch(e){}}return true;}
    return false;
  },
  step(dt){
    if(this.won===null){this.t+=dt;this.saveT+=dt;if(this.saveT>3){this.saveT=0;this.save();}}else this.wt+=dt;
    if(this.anim){this.anim.t+=dt;if(this.anim.t>=.11){this.pop={j:this.anim.j,t:.2};this.anim=null;}}
    if(this.pop&&(this.pop.t-=dt)<=0)this.pop=null;
    if(this.shake&&(this.shake.t-=dt)<=0)this.shake=null;
    if(this.hint&&(this.hint.t-=dt)<=0)this.hint=null;
    this.conf.forEach(c=>{c.t+=dt;c.vy+=140*dt;c.x+=c.vx*dt;c.y+=c.vy*dt;});this.conf=this.conf.filter(c=>c.t<1.6&&c.y<ARC_H+4);
    return this.won===null||this.wt<1.3;
  },
  finish(){
    const sec=Math.max(1,Math.floor(this.won||this.t));   // the same second the clock shows
    if(!this.practice&&tfMine().d!==this.day){
      const m=tfRecord(this.day,sec,this.hints);let c=0;if(typeof earnCoins==='function'){earnCoins(10);c=10;}
      arcMsg.textContent='Solved in '+tfFmt(sec)+(this.hints?' with '+this.hints+(this.hints===1?' hint':' hints'):'')+'. Streak: '+m.s+(m.s===1?' day':' days')+'.'+(c?'  +'+c+' coins':'');
      tfLoadFriends(true).then(()=>{if(arcK==='two')this.board();});
    }else arcMsg.textContent='Practice round: '+tfFmt(sec)+'. Your time today stays '+tfFmt(tfMine().t)+'.';
    this.practice=true;arcGo.textContent='Play again';
  },
  // the list beside the game: who solved today's board, fastest first
  board(){
    const day=tfToday(),m=tfMine(),rows=[];
    if(m.d===day)rows.push({n:'You',t:m.t,h:m.h,me:true});
    for(const id in tfFB){const o=tfFB[id];if(o.d===day&&o.t)rows.push({n:arcName(id),t:o.t,h:o.h});}
    rows.sort((a,b)=>a.t-b.t);const live=arcLivePeers('two');
    const key=JSON.stringify([rows,live.map(p=>p.n),m.d===day]);if(arcBoard.dataset.k===key)return;arcBoard.dataset.k=key;arcBoard.innerHTML='';
    live.forEach(p=>{const li=pgEl('li','live');li.appendChild(pgEl('span','',p.n+(p.over?' (done)':' is playing')));li.appendChild(pgEl('b','',''));arcBoard.appendChild(li);});
    rows.slice(0,10).forEach((r,i)=>{const li=pgEl('li',r.me?'me':'');li.appendChild(pgEl('span','',(i+1)+'. '+r.n+(r.h?' ('+r.h+(r.h===1?' hint)':' hints)'):'')));li.appendChild(pgEl('b','',tfFmt(r.t)));arcBoard.appendChild(li);});
    if(m.d!==day){const li=pgEl('li','me');li.appendChild(pgEl('span','','You'));li.appendChild(pgEl('b','','–'));arcBoard.appendChild(li);}
    if(!rows.some(r=>!r.me)&&!live.length)arcBoard.appendChild(pgEl('li','hint','Friends show up here once they solve today’s board.'));
    arcLive.textContent=live.length?'Live: '+live.map(p=>p.n).join(', '):'';
  },

  draw(){
    const L=this.lay(),{R,C}=this.P,now=performance.now()/1000,hide=arcState==='idle',s=L.p-4;
    AR(0,0,ARC_W,ARC_H,'#1d1238');for(let x=4;x<ARC_W;x+=8)AR(x,19,1,ARC_H-19,'#22164a');for(let y=23;y<ARC_H;y+=8)AR(0,y,ARC_W,1,'#22164a');
    const bw=L.p*C+5,bh=L.p*R+5;AR(L.x-1,L.y-1,bw,bh,'#0a0716');AR(L.x-3,L.y-3,bw,bh,'#2a2430');AR(L.x-2,L.y-2,bw-2,bh-2,'#130d2e');
    for(let i=0;i<R*C;i++){const [x,y]=this.cellXY(i,L);AR(x+1,y+1,s,s,'#1a1238');AR(x+1,y+1,s,1,'#0e0922');}
    const A=this.anim;
    for(let i=0;i<R*C;i++){
      const [x,y]=this.cellXY(i,L);let v=this.b[i];
      if(hide){if(this.b[i]){AR(x+3,y+3,s,s,'#0a0716');AR(x+1,y+1,s,s,'#2a2430');AR(x+2,y+2,s-2,s-2,'#3a2a6e');AR(x+2,y+2,s-2,1,'#4a3a8a');}continue;}
      if(A&&A.j===i)v=A.v;if(!v)continue;
      let ox=0,oy=0;
      if(this.shake&&this.shake.i===i)ox=Math.round(Math.sin(this.shake.t*70)*2);
      const D=this.drag;if(D&&D.i===i){ox+=clamp(Math.round(D.dx/3),-3,3);oy+=clamp(Math.round(D.dy/3),-3,3);}
      tfTile(x+1+ox,y+1+oy,s,v,this.sel===i?1:0);
    }
    if(A){const [ax,ay]=this.cellXY(A.i,L),[bx,by]=this.cellXY(A.j,L),k=Math.min(1,A.t/.11);tfTile(Math.round(ax+(bx-ax)*k)+1,Math.round(ay+(by-ay)*k)+1,s,A.v,1);}
    if(this.pop){const [x,y]=this.cellXY(this.pop.j,L),q=this.pop.t>.1?1:2;AR(x+1-q,y+1-q,s+2*q,1,'#ffffff');AR(x+1-q,y+s+q,s+2*q,1,'#ffffff');AR(x+1-q,y+1-q,1,s+2*q,'#ffffff');AR(x+s+q,y+1-q,1,s+2*q,'#ffffff');}
    if(hide)return;
    const blink=Math.floor(now*3)%2===0;
    // the picked number: a light frame, and small green corners on the numbers it can be dropped on
    if(this.sel!==null&&this.b[this.sel]&&!A){const [x,y]=this.cellXY(this.sel,L);
      AR(x,y-1,s+2,1,'#fffdf7');AR(x,y+s,s+2,1,'#fffdf7');AR(x,y-1,1,s+2,'#fffdf7');AR(x+s+1,y-1,1,s+2,'#fffdf7');
      if(blink)tfNb(R,C,this.sel).forEach(j=>{if(this.b[j]===this.b[this.sel]){const [a,b]=this.cellXY(j,L);tfCorners(a+1,b+1,s,'#7cf08a');}});}
    if(this.kb&&this.sel===null&&this.won===null){const [x,y]=this.cellXY(this.cur,L);tfCorners(x+1,y+1,s,'#ffd23f');}
    // a hint: the number to take blinks green, the one to drop it on gold, with a small arrow between
    const H=this.hint;
    if(H&&H.i!==undefined){const [x,y]=this.cellXY(H.i,L),[a,b]=this.cellXY(H.j,L);
      tfCorners(x+1,y+1,s,'#7cf08a');if(blink)tfCorners(a+1,b+1,s,'#ffd23f');
      const mx=Math.round((x+a)/2+1+s/2),my=Math.round((y+b)/2+1+s/2),dx=Math.sign(a-x),dy=Math.sign(b-y);
      for(let k=0;k<3;k++){const n=5-2*k;if(dx)AR(mx+dx*(k-1),my-(n>>1),1,n,'#7cf08a');else AR(mx-(n>>1),my+dy*(k-1),n,1,'#7cf08a');}}
    const stuck=this.won===null&&!A&&tfLeft(this.b)>1&&!tfMoves(this.b,R,C).length;
    if(H&&H.undo!==undefined||stuck){AR(0,56,ARC_W,26,'rgba(20,12,30,.88)');
      if(H&&H.undo!==undefined){arcText("THIS WAY CAN'T FINISH",ARC_W/2,67,'#ff8fc8');arcText('UNDO '+H.undo+(H.undo===1?' MOVE':' MOVES'),ARC_W/2,78,'#fffdf7');}
      else{arcText('NO MOVES LEFT',ARC_W/2,67,'#ff8fc8');arcText('UNDO OR TAKE A HINT',ARC_W/2,78,'#fffdf7');}}
    if(this.won!==null){const i=this.b.findIndex(v=>v),[x,y]=this.cellXY(i,L);
      for(let k=0;k<8;k++){const a=k/8*Math.PI*2+now*2,r=s/2+5+Math.round(Math.sin(now*6+k)*1);AR(Math.round(x+1+s/2+Math.cos(a)*r),Math.round(y+1+s/2+Math.sin(a)*r),1,1,k%2?'#ffd23f':'#fffdf7');}}
    this.conf.forEach(c=>AR(Math.round(c.x),Math.round(c.y),2,2,c.c));
  },
  hud(){
    AR(0,0,ARC_W,19,'#000000');
    tfText(tfFmt(this.won!==null?this.won:this.t),5,5,2,'#fffdf7');
    arcX.font='8px Silkscreen, monospace';arcX.textAlign='left';arcX.fillStyle='#ffd23f';arcX.fillText('#'+this.P.no,58,13);
    const btn=(B,label,on,hot)=>{AR(B.x,B.y,B.w,B.h,on?(hot?'#ffd23f':'#3a2a6e'):'#1d1238');AR(B.x,B.y,B.w,1,on?(hot?'#fff0a6':'#5a4a9a'):'#2a2048');
      arcText(label,B.x+B.w/2+1,B.y+10,on?(hot?'#2a2430':'#fffdf7'):'#4a3a6a');};
    const play=arcState==='play'&&this.won===null,H=this.hint;
    btn(TF_UNDO,'UNDO',play&&this.hist.length>0,H&&H.undo!==undefined&&Math.floor(performance.now()/300)%2);
    btn(TF_HINT,'HINT',play,false);
    const live=arcLivePeers('two').filter(q=>!q.over);if(live.length&&arcState==='play'){arcX.font='8px Silkscreen, monospace';arcX.textAlign='right';arcX.fillStyle='#7cf08a';arcX.fillText(live[0].n.toUpperCase(),ARC_W-4,117);}
    if(arcState==='idle'){
      AR(0,19,ARC_W,101,'rgba(20,12,30,.8)');crGoldWord('TWOFOLD',ARC_W/2,42);
      if(this.practice){const m=tfMine(),st=tfStreak(m);
        arcText('SOLVED IN '+tfFmt(m.t),ARC_W/2,62,'#ffd34d');arcText('STREAK '+st+(st===1?' DAY':' DAYS'),ARC_W/2,74,'#ff8fc8');
        arcText('NEW BOARD TOMORROW',ARC_W/2,90,'#9cc2ff');arcText('TAP TO PLAY AGAIN',ARC_W/2,108,'#fffdf7');}
      else{arcText('DRAG A NUMBER ONTO',ARC_W/2,58,'#fffdf7');arcText('THE SAME NUMBER NEXT',ARC_W/2,68,'#fffdf7');arcText('TO IT. THEY ADD UP.',ARC_W/2,78,'#fffdf7');
        arcText('END WITH ONE NUMBER',ARC_W/2,90,'#ff8fc8');arcText(this.resumed?'TAP TO GO ON':'TAP TO START',ARC_W/2,108,'#9cc2ff');}}
    if(arcState==='over'){const m=tfMine(),st=tfStreak(m),pr=this.wasPractice;
      AR(0,88,ARC_W,32,'rgba(20,12,30,.85)');arcText('SOLVED '+tfFmt(Math.max(1,this.won||0)),ARC_W/2,103,'#ffd34d',true);
      arcText(pr?'PRACTICE ROUND':'STREAK '+st+(st===1?' DAY':' DAYS'),ARC_W/2,115,pr?'#9cc2ff':'#ff8fc8');}
  },
};

/* ---------- the screen on the arcade wall: today's board in small, a pair blinking now and then; a gold one once solved ---------- */
function tfScreen(x0,y0,w,h,t){
  const P=tfPuzzle(tfToday()),m=tfMine(),done=m.d===tfToday(),q=Math.min(Math.floor((w-4)/P.C),Math.floor((h-4)/P.R)),bx=x0+Math.floor((w-q*P.C)/2),by=y0+Math.floor((h-q*P.R)/2);
  R(x0,y0,w,h,'#130d2e');
  const blink=Math.floor(t*1.5)%3===0,[si,sj]=P.sol[0];
  for(let i=0;i<P.R*P.C;i++){const x=bx+(i%P.C)*q,y=by+Math.floor(i/P.C)*q,v=P.b[i],e=Math.round(Math.log2(v));
    let c=TF_COL[Math.min(e,TF_COL.length-1)];if(done)c=mix(c,'#3a2a6e',.7);else if(blink&&(i===si||i===sj))c='#ffffff';
    R(x+1,y+1,q-1,q-1,c);R(x+1,y+q-1,q-1,1,mix(c,'#2a2430',.35));}
  if(done){const cx=x0+Math.floor(w/2),cy=y0+Math.floor(h/2),k=Math.round(Math.sin(t*3));
    R(cx-6,cy-6+k,13,13,'#2a2430');R(cx-5,cy-5+k,11,11,'#ffd23f');R(cx-5,cy-5+k,11,1,'#fff0a6');
    [[-3,0],[-2,1],[-1,2],[0,1],[1,0],[2,-1],[3,-2]].forEach(([a,b])=>R(cx+a,cy+b+k,1,2,'#2a2430'));}
}

/* ---------- into the arcade ---------- */
ARC.two={n:'Twofold',s:'One number puzzle a day'};
ARC_GAMES.two=TWOFOLD;
GAMES.splice(Math.max(0,GAMES.findIndex(g=>g.k==='c4')),0,{k:'two',n:'Twofold',s:'A new number puzzle every day',open:()=>openArcade('two'),live:()=>arcLiveLabel('two'),rec:1});
// the card in the games menu: four numbered tiles, two of them about to merge
GART.two=X=>{const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#1d1238');r(5,3,38,25,'#2a2430');r(6,4,36,23,'#130d2e');
  const tile=(x,y,c,d)=>{r(x+1,y+1,10,10,'#0a0716');r(x,y,10,10,'#2a2430');r(x+1,y+1,8,8,c);r(x+1,y+1,8,1,mix(c,'#ffffff',.5));
    const g=TF_DIG[d];for(let q=0;q<15;q++)if(g[q]==='1')r(x+4+(q%3),y+3+Math.floor(q/3),1,1,'#2a2430');};
  tile(8,5,TF_COL[2],4);tile(19,5,TF_COL[2],4);tile(30,5,TF_COL[3],8);tile(8,16,TF_COL[1],2);tile(19,16,TF_COL[4],1);tile(30,16,TF_COL[1],2);
  r(17,9,2,1,'#7cf08a');r(18,8,1,3,'#7cf08a');};

// automated checks
window.__tf=()=>{const G=TWOFOLD;return G.P?{st:arcState,open:arcK==='two',left:tfLeft(G.b),cells:G.P.R*G.P.C,R:G.P.R,C:G.P.C,t:Math.round(G.t*10)/10,won:G.won!==null,
  hints:G.hints,undos:G.undos,hist:G.hist.length,sel:G.sel,cur:G.cur,mine:tfMine(),practice:G.practice,b:G.b.slice()}:null;};
window.__tfCell=i=>{const r=arcCv.getBoundingClientRect(),cl=arcCv.clientLeft,[x,y]=TWOFOLD.cellXY(i),p=TWOFOLD.lay().p,k=(r.width-2*cl)/ARC_W;return [r.left+cl+(x+p/2)*k,r.top+cl+(y+p/2)*k];};
window.__tfBtn=n=>{const B=n==='undo'?TF_UNDO:TF_HINT,r=arcCv.getBoundingClientRect(),cl=arcCv.clientLeft,k=(r.width-2*cl)/ARC_W;return [r.left+cl+(B.x+B.w/2)*k,r.top+cl+(B.y+B.h/2)*k];};
window.__tfSol=()=>{const G=TWOFOLD;return G.P?tfSolve(G.b,G.P.R,G.P.C,300000):null;};
