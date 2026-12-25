/* ================= Doodle Guess =================
   Fills the whole screen (Sisi, 25 Dec 2026): a big sheet on an easel in the meadow, the others peek over it.
   Alone you play six turns with somebody from town: they draw and you guess with letter tiles, then you pick a word, draw
   it and they guess out loud while you draw (doodles and the guessing eye: 04-doodles.js).
   With friends everyone draws once, the others guess. The drawer's device checks the guesses (the word never leaves it
   until the turn is over). The starter ends a turn early once everyone has it. */
const DRAW_WORDS='SUN,HOUSE,TREE,CAT,DOG,FISH,CAR,BICYCLE,FLOWER,APPLE,BANANA,PIZZA,ICE CREAM,HEART,STAR,MOON,CLOUD,SHIP,PLANE,ROCKET,SNOWMAN,GLASSES,HAT,SHOE,CLOCK,KEY,BOOK,LAMP,CHAIR,BED,GUITAR,CAKE,CANDLE,PRESENT,BALLOON,KITE,BUTTERFLY,SPIDER,SNAIL,DUCK,PENGUIN,ELEPHANT,GIRAFFE,SNAKE,CROWN,CASTLE,LIGHTHOUSE,MOUNTAIN,VOLCANO,ISLAND,PALM TREE,CACTUS,MUSHROOM,CHERRY,STRAWBERRY,CARROT,PRETZEL,CUP,TOOTHBRUSH,UMBRELLA,LETTER,PHONE,CAMERA,TRAFFIC LIGHT,TRAIN,ANCHOR,BRIDGE,TENT,CAMPFIRE,RAINBOW,LIGHTNING,SNOWFLAKE,GHOST,ROBOT,UNICORN,CROCODILE,RABBIT,MOUSE,OWL,BEE,HEDGEHOG,WHALE,JELLYFISH,TOMATO,DONUT,HAMBURGER,LIGHT BULB,HEADPHONES,SOCK,BACKPACK,SCISSORS,SWING'.split(',');
const DRAW_PAL=['#fffdf7','#1d1a22','#e8506c','#f2a03a','#ffd23f','#4f9e43','#6fa6e3','#6a3aa0','#8a5a36','#f4a7b9'];
const D_T=75000, D_R=4500, D_LEAD=3000, D_HINT=[28000,48000];
let dOpen=false, dMy=dMyNew(''), dWord={}, dCol=1, dTool='s', dPx=null, dUndo=[], dDone='', dBeepK='', dSolo=null;
function dMyNew(id){return {id,c:null,h:{},l:{},ok:{},w:{},gs:[]};}
const dW=pgWindow('drawM','DOODLE','GUESS','t-draw',()=>closeDraw());
const dClean=g=>{if(g.v!==2||typeof g.id!=='string'||!/^d[0-9a-z]{4,16}$/.test(g.id)||!Array.isArray(g.order)||g.order.length<2)return null;
  return {k:'draw',v:2,id:g.id,at:num(g.at,0),by:str(g.by,14)||'Friend',order:g.order.slice(0,6).map(x=>str(x,80)),nm:(Array.isArray(g.nm)?g.nm:[]).slice(0,6).map(x=>str(x,14)||'Friend'),t0:num(g.t0,0),
    cut:(Array.isArray(g.cut)?g.cut:[]).slice(0,6).map(v=>Number.isFinite(v)?v:0)};};
const dLoc=(g,o)=>Object.assign(g,{at:g.at+o,t0:g.t0+o,cut:g.cut.map(v=>v?v+o:0)});
function dTimes(g){const S=[],E=[];let t=g.t0;for(let i=0;i<g.order.length;i++){S.push(t);let e=t+D_T;if(g.cut[i]&&g.cut[i]<e)e=Math.max(t+1500,g.cut[i]);E.push(e);t=e+D_R;}return {S,E,end:t};}
function dPhase(g,now){const T=dTimes(g);if(now<T.S[0])return {ph:'count',T};
  for(let i=0;i<g.order.length;i++){if(now<T.E[i])return {ph:'draw',i,T};if(now<T.E[i]+D_R)return {ph:'rev',i,T};}return {ph:'end',T};}
const dOver=(g,now)=>dPhase(g,now).ph==='end';
function dRound(){return pgRound('draw',dClean,dLoc,dOver);}
function dPlayers(g){const ps=pgFriends('draw',g?g.id:'');if(dOpen)ps.unshift(pgMe(g&&dMy.id===g.id?dMy:{}));return g?pgKeep('draw',g.id,ps):ps;}
// what the drawer of turn i published
function dDrawer(g,i,ps){const pe=g.order[i];return ps.find(p=>p.peer===pe)||null;}
function dOk(g,i,ps){const d=dDrawer(g,i,ps),o=d&&d.j&&d.j.ok&&d.j.ok[i];const r={};if(o&&typeof o==='object')for(const k in o)r[k]=clamp(num(o[k],D_T),0,D_T);return r;}
function dScores(g,ps,upto){const sc={};ps.forEach(p=>sc[p.peer]=0);
  for(let i=0;i<=upto&&i<g.order.length;i++){const ok=dOk(g,i,ps),dr=g.order[i];
    for(const k in ok){sc[k]=(sc[k]||0)+40+Math.round(60*(1-ok[k]/D_T));sc[dr]=(sc[dr]||0)+25;}}
  return sc;}
// the sheet travels as runs: "<colour><count in base 36>,"
function dEnc(px){let s='',c=px[0],n=0;for(let i=0;i<=px.length;i++){if(i<px.length&&px[i]===c)n++;else{s+=c+n.toString(36)+',';c=px[i];n=1;}}return s;}
function dDec(s){const px=dBlank();if(typeof s!=='string')return px;let i=0;s.split(',').forEach(r=>{if(!r)return;const c=+r[0],n=parseInt(r.slice(1),36);if(!(c>=0&&c<DRAW_PAL.length)||!(n>0))return;for(let k=0;k<n&&i<px.length;k++)px[i++]=c;});return px;}
function dBlank(){return new Array(DD*DD).fill(0);}
function dNorm(t){return pgNorm(t).split(' ').filter(w=>w&&!['a','an','the'].includes(w)).join('');}
// the letter tiles for a word: its own letters and a few that don't belong
function dRack(w){const L=[...w.replace(/ /g,'')],n=L.length<=5?10:L.length<=8?12:14,X=[...'AEIOURSTLNMDPCGHBK'];while(L.length<n)L.push(X[Math.floor(Math.random()*X.length)]);return shuffled(L).join('');}
function dMask(w,open){return [...w].map((c,j)=>c===' '||open.includes(j)?c:'_').join('');}
function dHints(w,n){return [0,w.length-1].slice(0,n);}
function dStart(){
  const g=dRound();if(g&&!dOver(g,Date.now()))return;
  const ps=dPlayers(null).filter(p=>!p.gone).slice(0,6);if(ps.length<2)return;
  const order=shuffled(ps),now=Date.now(),S=pgS('draw');
  S.mine={k:'draw',v:2,id:pgId('d'),at:now,by:(me().name||'Friend').slice(0,14),order:order.map(p=>p.peer),nm:order.map(p=>(p.n||'Friend').slice(0,14)),t0:now+D_LEAD,cut:[]};
  pgPub();Sfx.click();dTick();
}
function dGuess(t){const g=dRound(),P=g&&dPhase(g,Date.now());if(!t||!g||P.ph!=='draw'||g.order[P.i]===myPeer()||dMy.id!==g.id)return;
  dMy.gs=dMy.gs.concat([[P.i,t,Date.now()-P.T.S[P.i]]]).slice(-8);pjPub(dPub());dTick();}
function dPub(){return Object.assign({k:'draw'},dMy);}
// my word in turn i: also used by "another word", as long as nothing is drawn yet
function dNewWord(k,i){const used=new Set(Object.values(dWord));dWord[k]=shuffled(DRAW_WORDS).find(w=>!used.has(w))||'SUN';dMy.h[i]=dMask(dWord[k],[]);dMy.l[i]=dRack(dWord[k]);dMy.c={i,px:''};dPx=dBlank();dUndo=[];}
function dTick(){
  const S=pgS('draw'),now=Date.now();
  if(S.mine){const open=pgRounds('draw',dClean,dLoc).filter(x=>!dOver(x,now)).sort(qFirst);
    if(open.length&&!open[0].mine){S.mine=null;pgPub();}
    else if(dOver(Object.assign({},S.mine,{mine:true}),now)){S.mine=null;pgPub();}}
  if(dSolo)return dSoloTick(now);
  const g=dRound();
  if(dOpen&&g&&!dOver(g,now)){if(dMy.id!==g.id){dMy=dMyNew(g.id);pjPub(dPub());}S.cur=g;}
  if(g&&S.cur&&S.cur.id===g.id&&dOver(g,now)&&!S.cur.endAt)S.cur.endAt=now;
  if(g&&dMy.id===g.id){const P=dPhase(g,now),ps=dPlayers(g);let ch=false;
    // my turn to draw: get a word, check what the others guess, give away a letter after a while
    g.order.forEach((pe,i)=>{if(pe!==myPeer())return;const k=g.id+'|'+i;
      if(P.ph==='draw'&&P.i===i){if(!dWord[k]){dNewWord(k,i);ch=true;}
        const ok=dMy.ok[i]=dMy.ok[i]||{},el=now-P.T.S[i],h=dMask(dWord[k],dHints(dWord[k],D_HINT.filter(x=>el>x).length));if(h!==dMy.h[i]){dMy.h[i]=h;ch=true;}
        ps.forEach(p=>{if(p.me||p.gone||ok[p.peer]!==undefined)return;const gs=Array.isArray(p.j.gs)?p.j.gs:[];
          const hit=gs.find(x=>Array.isArray(x)&&x[0]===i&&dNorm(x[1])===dNorm(dWord[k]));if(hit){ok[p.peer]=clamp(num(hit[2],D_T),0,D_T);ch=true;}});}
      if(dWord[k]&&(P.ph!=='draw'||P.i>i)&&!dMy.w[i]){dMy.w[i]=dWord[k];ch=true;}});
    if(ch)pjPub(dPub());
    // the starter ends a turn as soon as everybody has guessed it
    if(S.mine&&S.mine.id===g.id&&P.ph==='draw'&&!S.mine.cut[P.i]){const ok=dOk(g,P.i,ps),gu=ps.filter(p=>!p.gone&&p.peer!==g.order[P.i]);
      if(gu.length&&gu.every(p=>ok[p.peer]!==undefined)){S.mine.cut[P.i]=Date.now()+1200;pgPub();}}
    if(dOpen){if(P.ph==='count')dBeep(g.id+'c'+Math.ceil((P.T.S[0]-now)/1000),false);else if(P.ph==='draw')dBeep(g.id+P.i,true);}
  }
}
function dBeep(k,go,v){if(dBeepK===k)return;dBeepK=k;try{Sfx.beep(go,v);}catch(e){}}
setInterval(dTick,150);
function openDraw(){dOpen=true;dSolo=null;dW.key='';dShow=null;dW.m.classList.add('show');pjPub({k:'draw',id:''});dTick();cancelAnimationFrame(dRaf);dFrame();}
function closeDraw(){dW.m.classList.remove('show');dOpen=false;dSolo=null;pjPub(null);const S=pgS('draw');S.cur=null;
  if(S.mine&&!dPlayers(Object.assign({},S.mine,{mine:true})).some(p=>!p.gone&&!p.me)){S.mine=null;pgPub();}}

/* ---- alone: six turns with somebody from town ---- */
const DS_N=6, DS_GT=45000, DS_DT=50000, DS_PEN=16000, DS_REV=3200, DS_HINT=[15000,24000];
function dSoloStart(){
  const W=shuffled(Object.keys(DOODLES)),gs=W.splice(0,DS_N/2).sort((a,b)=>a.length-b.length);
  dSolo={P:shuffled(TOWN)[0],i:0,T:Array.from({length:DS_N},(_,i)=>i%2?{k:'draw',opts:W.splice(0,3)}:{k:'guess',word:gs[i/2]}),say:null,end:0};
  pjPub({k:'draw',id:'solo'});Sfx.click();dSoloTurn();
}
function dSoloTurn(){const T=dSolo.T[dSolo.i];Object.assign(T,{S:0,fin:0,ms:0,st:0,px:dBlank(),said:[],look:0,seen:''});
  if(T.k==='guess'){T.S=Date.now()+500;T.rack=dRack(T.word);T.steps=ddSteps(T.word);T.sum=T.steps.reduce((a,s)=>a+s[4],0);T.at=0;T.done=0;dSay('Guess!');}
  else{dPx=T.px;dUndo=[];dTool='s';dCol=1;dSay('Your turn!');}}
function dSay(t,ms){if(dSolo)dSolo.say={t,at:performance.now(),ms:ms||2600};}
function dPick(w){const T=dSolo&&dSolo.T[dSolo.i];if(!T||T.word)return;T.word=w;T.S=Date.now();Sfx.beep(true,.6);dSay('Draw!');}
const dTitle=w=>w[0]+w.slice(1).toLowerCase();
function dSoloFin(ok){const T=dSolo.T[dSolo.i],now=Date.now();if(T.fin)return;T.fin=now;T.ms=now-T.S;const q=T.k==='guess'?[12000,24000]:[18000,32000];T.st=ok?(T.ms<q[0]?3:T.ms<q[1]?2:1):0;
  if(T.k==='guess')T.px=ddSheet(T.word);
  if(ok){dSay(T.k==='guess'?'Yes!':dTitle(T.word)+'!',DS_REV);try{Sfx.yay(.7);}catch(e){}buzz('win');}else{dSay(T.k==='guess'?dTitle(T.word)+'!':'Ah, '+T.word.toLowerCase()+'!',DS_REV);try{Sfx.beep(false,.5);}catch(e){}}}
function dSoloTick(now){
  const s=dSolo,T=s.T[s.i];if(s.end)return;
  if(T.fin){if(now-T.fin>DS_REV)dSoloNext();return;}
  if(!T.S||now<T.S)return;
  const el=now-T.S,max=T.k==='guess'?DS_GT:DS_DT;if(el>max)return dSoloFin(false);
  if(max-el<5000)dBeep('s'+s.i+Math.ceil((max-el)/1000),false,.5);
  if(T.k==='draw'&&now-T.look>1700){const ink=T.px.reduce((a,c)=>a+(c?1:0),0);if(ink<24)return;T.look=now;
    const L=ddLooks(T.px);if(!L.length)return;const own=L.find(x=>x[0]===T.word)[1];
    // the longer you draw, the kinder the eye; a scribble that looks like nothing still doesn't count
    if(el>3500&&own>=.52&&own+Math.min(.25,el/1000*.008)>=L[0][1])return dSoloFin(true);
    const k=dEnc(T.px);if(k===T.seen)return;T.seen=k;
    const w=L.find(x=>x[0]!==T.word&&!T.said.includes(x[0])&&x[1]>.5);if(w&&el>2500){T.said.push(w[0]);dSay(dTitle(w[0])+'?');}else dSay('Hmm…');}
}
function dSoloNext(){const s=dSolo;if(s.i<DS_N-1){s.i++;dSoloTurn();return;}
  s.end=Date.now();s.sum=s.T.reduce((a,t)=>a+t.st,0);let b=0;try{b=+localStorage.getItem('garden-doodle-best')||0;}catch(e){}
  s.rec=s.sum>b;s.best=Math.max(b,s.sum);try{localStorage.setItem('garden-doodle-best',s.best);}catch(e){}
  s.coins=s.T.filter(t=>t.st).length>=DS_N/2?3:0;if(s.coins)coinsForWin(s.coins);if(s.rec||s.sum>=12)qConfetti();}
// what the resident has drawn so far: fills go quicker than lines
function dSoloPen(T,now){const goal=T.sum*clamp((now-T.S)/DS_PEN,0,1);while(T.at<T.steps.length&&T.done<goal){const [x,y,c,,w]=T.steps[T.at++];T.px[y*DD+x]=c;T.done+=w;T.pen=[x,y];}if(T.at>=T.steps.length)T.pen=null;}

/* ---- the picture of the moment: one view for alone and with friends ---- */
function dgView(){
  const now=Date.now(),t=performance.now();
  if(dSolo){const s=dSolo,T=s.T[s.i],V={who:[{peer:'npc',n:s.P.n,l:s.P.look}],solo:1,pips:[DS_N,s.i]};
    if(s.say&&t-s.say.at<s.say.ms)V.bub=[0,s.say.t,s.say.at];
    if(s.end)return Object.assign(V,{m:'end',key:'end'+s.end,px:s.T[DS_N-1].px});
    if(T.k==='guess'&&!T.fin)dSoloPen(T,now);
    V.px=T.px;V.key='s'+s.i;V.word=T.word;V.t0=T.S;
    if(T.fin)return Object.assign(V,{m:'rev',key:V.key+'r',st:T.st,cheer:T.st?['npc']:[]});
    if(T.k==='guess')return Object.assign(V,{m:'guess',pen:T.pen,draws:'npc',sec:Math.ceil((DS_GT-(now-T.S))/1000),rack:T.rack,h:dMask(T.word,dHints(T.word,DS_HINT.filter(x=>now-T.S>x).length))});
    if(!T.S)return Object.assign(V,{m:'pick',key:V.key+'p',opts:T.opts});
    return Object.assign(V,{m:'draw',sec:Math.ceil((DS_DT-(now-T.S))/1000),mine:1});}
  const g=dRound(),P=g?dPhase(g,now):{ph:'lobby'},ps=dPlayers(g),i=P.i,V={who:ps.slice(0,6)};
  if(P.ph==='lobby'){if(ps.length<2)V.who=[];return Object.assign(V,{m:'start',key:'start'+(ps.length>1),px:dDemo(t),pen:dDemoS.pen});}
  const sc=dScores(g,ps,P.ph==='end'?g.order.length-1:P.ph==='rev'?i:(i??0)-1);V.sc=sc;V.pips=[g.order.length,i??(P.ph==='end'?9:0)];
  if(P.ph==='end')return Object.assign(V,{m:'end',key:'e'+g.id+ps.length,g,ps});
  if(P.ph==='count')return Object.assign(V,{m:'count',key:'c'+g.id,sec:Math.ceil((P.T.S[0]-now)/1000),px:dBlank(),draws:g.order[0]});
  const d=dDrawer(g,i,ps),j=d&&d.j||{},mine=g.order[i]===myPeer(),ok=dOk(g,i,ps);V.draws=g.order[i];V.cheer=Object.keys(ok);
  V.px=mine&&dPx?dPx:dDec(j.c&&j.c.i===i?j.c.px:'');
  let last=null;ps.forEach((p,k)=>{(Array.isArray(p.j.gs)?p.j.gs:[]).forEach(x=>{if(!Array.isArray(x)||x[0]!==i)return;const ms=num(x[2],0),hit=ok[p.peer]!==undefined&&Math.abs(ok[p.peer]-ms)<5;if(!last||ms>last[2])last=[k,hit?'Got it!':dTitle(str(x[1],16)||'?')+'?',ms];});});
  if(last&&k5(now-P.T.S[i]-last[2]))V.bub=[last[0],last[1],i+'|'+last[2]];
  if(P.ph==='rev')return Object.assign(V,{m:'rev',key:'r'+g.id+i,word:mine?dWord[g.id+'|'+i]:j.w&&str(j.w[i],20)||''});
  V.sec=Math.ceil((P.T.E[i]-now)/1000);V.i=i;V.t0=P.T.S[i];
  if(mine)return Object.assign(V,{m:'draw',key:'d'+g.id+i+(dWord[g.id+'|'+i]?1:0),word:dWord[g.id+'|'+i]||'',mine:1,g});
  const h=j.h&&str(j.h[i],16)||'',l=j.l&&str(j.l[i],16)||'',good=/^[A-Z_ ]{2,16}$/.test(h)&&/^[A-Z]{4,16}$/.test(l);
  return Object.assign(V,{m:'guess',key:'g'+g.id+i,rack:good?l:'',h:good?h:'',got:ok[myPeer()]!==undefined});
}
function k5(ms){return ms<2800;}
// the start screen: a pencil that keeps doodling
let dDemoS={t:0,T:null,pen:null};
function dDemo(t){const D=dDemoS;if(!D.T||t-D.t>9500){const w=shuffled(Object.keys(DOODLES))[0],st=ddSteps(w);D.t=t;D.T={px:dBlank(),steps:st,sum:st.reduce((a,s)=>a+s[4],0),at:0,done:0,S:t};}
  const T=D.T,goal=T.sum*clamp((t-D.t)/7000,0,1);while(T.at<T.steps.length&&T.done<goal){const [x,y,c,,w]=T.steps[T.at++];T.px[y*DD+x]=c;T.done+=w;D.pen=[x,y];}if(T.at>=T.steps.length)D.pen=null;return T.px;}

/* ---- the stage: meadow, easel, sheet, heads over the edge ---- */
const DG={};
(()=>{const mk=(k,tag,cls,to)=>{const e=DG[k]=pgEl(tag,cls);(to||dW.body).appendChild(e);return e;},cv=(k,cls,to)=>mk(k,'canvas',cls,to);
  cv('bg','dgbg');mk('pips','div','dgpips');mk('sec','div','dgsec');mk('title','div','dgtitle').textContent='Doodle Guess';
  cv('peek','dgpeek');mk('bub','div','dgbub');mk('board','div','dgboard');mk('rail','div','dgrail',DG.board);cv('sheet','dgsheet',DG.board);cv('pen','dgpen',DG.board);
  mk('ctl','div','dgctl');mk('card','div','dgcard');DG.sheet.width=DG.sheet.height=DD;
  DG.pen.width=DG.pen.height=14;const X=DG.pen.getContext('2d');   // a pencil, its point at the bottom left
  for(let i=0;i<11;i++){X.fillStyle='#2a2430';X.fillRect(i+1,10-i,3,3);X.fillRect(i,11-i,3,3);}for(let i=1;i<10;i++){X.fillStyle=i<2?'#2a2430':i<3?'#f6ead2':i<8?'#ffd23f':'#f4a7b9';X.fillRect(i+1,11-i,2,2);if(i>2&&i<8){X.fillStyle='#f2a03a';X.fillRect(i+2,12-i,1,1);}}
})();
let dL={},dRaf=0,dShow=null;
function dLay(V){
  const w=innerWidth,h=innerHeight,st=V.m==='start',land=h<540&&w>h,k=[w,h,st,!!V.solo,SAT,SAB].join();if(dL.k===k)return;
  const top=SAT+(st?land?8:clamp(h*.09,44,96):54),pk=land?52:h<720?62:76,low=land?16:st?96:188,cell=Math.max(4,Math.min(Math.floor((w-(land?w*.5:22))/DD),Math.floor((h-top-pk-22-low-SAB-12)/DD))),
    s=cell*DD,tl=st&&!land?58:0,free=h-top-tl-pk-s-22-low-SAB,y=Math.round(top+tl+(land?0:Math.max(0,free)*.4)),x=land?Math.round(w*.25-s/2+10):Math.round((w-s)/2);
  dL={k,w,h,cell,s,x,y,pk,land,st};
  const put=(e,x,y,w,h)=>{e.style.left=x+'px';e.style.top=y+'px';if(w!==undefined)e.style.width=w+'px';if(h!==undefined)e.style.height=h+'px';};
  put(DG.board,x-7,y+pk,s+14);DG.sheet.style.width=DG.sheet.style.height=s+'px';put(DG.peek,x,y-28,s,pk+28);DG.sec.style.top=SAT+8+'px';DG.pips.style.top=SAT+24+'px';
  if(land){put(DG.ctl,x+s+24,SAT+60,w-x-s-40);DG.ctl.style.bottom=SAB+8+'px';put(DG.title,x+s+24,Math.round(h*.24),w-x-s-40);}
  else{const cw=Math.min(w-16,Math.max(s+14,374),560);put(DG.ctl,Math.round((w-cw)/2),y+pk+s+22,cw);DG.ctl.style.bottom=SAB+6+'px';put(DG.title,0,Math.round(top),w);}
  DG.ctl.style.height='';dMeadow();
}
// sky, hills and the meadow the easel stands in, 3 screen pixels per pixel
function dMeadow(){
  const K=3,W=Math.ceil(dL.w/K),H=Math.ceil(dL.h/K),c=DG.bg;c.width=W;c.height=H;c.style.width=W*K+'px';c.style.height=H*K+'px';const X=c.getContext('2d'),r=(x,y,w,h,col)=>{X.fillStyle=col;X.fillRect(Math.round(x),Math.round(y),w,h);};
  const by=Math.round((dL.y+dL.pk+dL.s)/K),hz=Math.round(by-dL.s/K*.32),q=rng(77);
  r(0,0,W,H,'#9fc4ef');const band=(y,n,col)=>{for(let j=0;j<n;j++)for(let x=0;x<W;x++)if([0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5][(j%4)*4+x%4]<(j+1)/n*16)r(x,y+j,1,1,col);r(0,y+n,W,H,col);};
  band(Math.round(hz*.5),16,'#eef3f2');
  const cloud=(x,y,n)=>{[[0,4,n,4],[3,2,n-7,3],[6,0,Math.round(n*.4),3]].forEach(([a,b,w,h])=>r(x+a,y+b,w,h,'#ffffff'));r(x+2,y+7,n-4,1,'#cfd6da');};
  cloud(5,Math.round((SAT+(dL.st?146:62))/K),22);cloud(W-36,Math.round((dL.y+(dL.st&&!dL.land?-8:18))/K),26);if(W>220){cloud(Math.round(W*.2),Math.round(hz*.16),30);cloud(Math.round(W*.74),Math.round(hz*.2),24);}
  const hill=(b,a,f,p,col,lit)=>{for(let x=0;x<W;x++){const y=Math.round(b-a*(.5+.5*Math.sin(x/f+p)));r(x,y,1,H,col);if(lit)r(x,y,1,2,lit);}};
  hill(hz-4,26,23,1,'#a8e0da');hill(hz+2,18,31,3.4,'#7fb2e8');hill(hz+12,12,40,.6,'#b8e0a8');hill(hz+24,10,34,2.2,'#8fd17c','#b8e0a8');
  const tree=(x,y)=>{r(x-1,y-4,3,6,'#6b4430');[[-6,-13,13,8],[-4,-16,9,13],[-7,-11,15,4]].forEach(([a,b,w,h])=>r(x+a,y+b,w,h,'#4f9e43'));[[-4,-13,5,4],[-2,-15,4,2]].forEach(([a,b,w,h])=>r(x+a,y+b,w,h,'#7dc46c'));};
  if(W>220){tree(Math.round(W*.09),hz+22);tree(Math.round(W*.15),hz+27);tree(Math.round(W*.9),hz+24);}
  const gy=Math.min(by-4,H-60);r(0,gy,W,H,'#7dc46c');for(let x=0;x<W;x+=3){const n=2+Math.floor(q()*4);r(x,gy-n,2,n,'#7dc46c');}
  r(0,H-10,W,10,'#6f9f4a');for(let x=0;x<W;x+=4)r(x,H-10-Math.floor(q()*3),3,3,'#6f9f4a');
  for(let i=0;i<W*H/2600;i++){const x=q()*W,y=gy+6+q()*(H-gy-20);r(x,y,1,2,'#4f9e43');r(x+2,y-1,1,3,'#4f9e43');r(x+4,y,1,2,'#4f9e43');if(i%3===0){r(x+2,y-3,3,1,i%2?'#f4a7b9':'#fffdf7');r(x+3,y-4,1,3,i%2?'#f4a7b9':'#fffdf7');r(x+3,y-3,1,1,'#ffd23f');}}
  // the easel: a post behind the sheet, two legs spread into the grass
  const cx=(dL.x+dL.s/2)/K,hw=dL.s/K*.36,leg=(x0,x1,y0,y1)=>{for(let y=y0;y<y1;y++){const x=Math.round(x0+(x1-x0)*(y-y0)/(y1-y0));r(x-3,y,7,1,'#2a2430');r(x-2,y,5,1,'#a06c48');r(x-2,y,2,1,'#c99b5c');}r(x1-3,y1,7,1,'#2a2430');};
  const ly=Math.min(H-6,by+46);leg(cx-hw,cx-hw-9,by-4,ly);leg(cx+hw,cx+hw+9,by-4,ly);
}
function dPeek(V){
  const t=performance.now(),K=V.solo?4:3,c=DG.peek,w=Math.floor(dL.s/K),h=Math.floor((dL.pk+28)/K),n=V.who.length;if(c.width!==w||c.height!==h){c.width=w;c.height=h;}
  const X=c.getContext('2d');X.clearRect(0,0,w,h);
  V.who.forEach((p,i)=>{if(p.gone)return;const cx=V.solo?Math.round(w*.2):Math.round((i+.5)*w/n),yay=V.cheer&&V.cheer.includes(p.peer),sp=V.bub&&V.bub[0]===i;
    const up=yay?4+(Math.floor(t/140)%2?2:0):sp&&V.solo&&t-V.bub[2]<260?1:0;
    drawAvatar(X,cx,h+9-up,p.l,{blink:(t/1000+i*1.3)%4<.13,t:0,shadow:false,cheer:yay});
    if(V.draws===p.peer&&!V.solo)X.drawImage(DG.pen,cx+7,h-15);});
  const B=DG.bub;if(V.bub&&n){const k=V.bub.join();if(B.dataset.k!==k){B.dataset.k=k;B.textContent=V.bub[1];B.hidden=false;B.style.animation='none';void B.offsetWidth;B.style.animation='';
      const bw=B.offsetWidth,ax=V.solo?dL.x+dL.s*.2+38:dL.x+(V.bub[0]+.5)*dL.s/n-bw/2;B.style.left=Math.round(clamp(ax,6,dL.w-bw-6))+'px';B.style.top=dL.y+(V.solo?Math.round((dL.pk-B.offsetHeight)/2)-2:-10)+'px';B.classList.toggle('up',!V.solo);}}
  else{B.hidden=true;B.dataset.k='';}
}
function dSheetDraw(V){const X=DG.sheet.getContext('2d'),px=V.px||dBlank();for(let i=0;i<px.length;i++){X.fillStyle=DRAW_PAL[px[i]];X.fillRect(i%DD,Math.floor(i/DD),1,1);}
  DG.pen.hidden=!V.pen;if(V.pen){DG.pen.style.left=Math.round(7+(V.pen[0]+.5)*dL.cell-1)+'px';DG.pen.style.top=Math.round(22+(V.pen[1]+.5)*dL.cell-41)+'px';}}
function dStar(on){const c=pgEl('canvas');c.width=c.height=13;const X=c.getContext('2d');
  ['......o......','.....oyo.....','.....oyo.....','....oyyyo....','oooooyyyooooo','oyyyyyyyyyyyo','.oyyyyyyyydo.','..oyyyyyydo..','..oyyyyyydo..','.oyyyyoyyddo.','.oyyoo.ooydo.','.ooo.....ooo.'].forEach((r,y)=>[...r].forEach((q,x)=>{if(q==='.')return;X.fillStyle=q==='o'?'#2a2430':on?(q==='y'?'#ffd23f':'#f2a03a'):'#d9c4a3';X.fillRect(x,y,1,1);}));return c;}
function dFrame(){
  if(!dOpen)return;dRaf=requestAnimationFrame(dFrame);
  const V=dgView();dLay(V);dShow=V;
  if(dW.key!==V.key){dW.key=V.key;dBuild(V);}
  const set=(e,t)=>{if(e.textContent!==t)e.textContent=t;};
  set(DG.sec,V.sec>0&&V.m!=='pick'?String(Math.min(V.sec,99)):'');DG.sec.classList.toggle('low',V.sec<=5&&V.m!=='count');
  dSheetDraw(V);dPeek(V);
  if(V.m==='guess')dSlots(V);
  if(V.sc&&V.who.length){const k=V.who.map(p=>(V.m==='rev'?(V.sc[p.peer]||0):p.me?'You':p.n)).join('|');if(DG.rail.dataset.k!==k){DG.rail.dataset.k=k;DG.rail.replaceChildren(...k.split('|').map(x=>pgEl('span','',x)));}}
  else if(DG.rail.dataset.k){DG.rail.dataset.k='';DG.rail.replaceChildren();}
}
/* the part under the sheet, built once per moment */
let dG=null;   // the letters I have laid: {at:[tile per slot], busy, sent}
function dBuild(V){
  const C=DG.ctl;C.innerHTML='';C.className='dgctl '+V.m;dW.m.dataset.st=V.m;DG.card.innerHTML='';DG.card.hidden=V.m!=='end';dG=null;DG.sheet.classList.toggle('mine',!!V.mine);
  DG.pips.innerHTML='';if(V.pips&&V.m!=='end')for(let i=0;i<V.pips[0];i++)DG.pips.appendChild(pgEl('i',i<V.pips[1]?dSolo&&!dSolo.T[i].st?'miss':'done':i===V.pips[1]?'now':''));
  if(V.m==='start'){const n=dPlayers(null).filter(p=>!p.gone).length;
    if(n>1)C.appendChild(pgBtn('btn dggo','Friends',dStart));C.appendChild(pgBtn('btn dggo'+(n>1?' two':''),n>1?'Alone':'Play',dSoloStart));}
  else if(V.m==='count')C.appendChild(pgEl('div','dgword',(V.draws===myPeer()?'You draw':(V.who.find(p=>p.peer===V.draws)||{n:'Friend'}).n+' draws')));
  else if(V.m==='pick'){const r=pgEl('div','dgopts');V.opts.forEach(w=>r.appendChild(pgBtn('btn dgopt',w,()=>dPick(w))));C.appendChild(r);}
  else if(V.m==='rev'){if(V.solo&&V.st){const q=pgEl('div','dgstars');for(let i=0;i<3;i++){const s=dStar(i<V.st);s.style.animationDelay=i*.14+'s';q.appendChild(s);}C.appendChild(q);}C.appendChild(pgEl('div','dgword',V.word||'…'));}
  else if(V.m==='draw')dTools(V,C);
  else if(V.m==='end')dCard(V);
}
function dSlots(V){
  const C=DG.ctl,n=V.h.length;
  if(C.dataset.r!==V.key+V.rack+n||!dG){C.dataset.r=V.key+V.rack+n;C.innerHTML='';if(!V.rack){C.appendChild(pgEl('div','dgword','…'));dG={at:[],el:[],til:[]};return;}
    dG={at:new Array(n).fill(-1),h:'',busy:0,el:[],til:[]};
    const W=dL.land?dL.w-dL.x-dL.s-40:Math.min(dL.w-16,Math.max(dL.s+14,374),560),u=[...V.h].reduce((a,c)=>a+(c===' '?.45:1),0),z=Math.min(44,Math.floor((W-n*4)/u)),row=pgEl('div','dgslots');
    [...V.h].forEach((c,j)=>{const b=pgBtn('dgslot'+(c===' '?' gap':''),'',()=>dTake(j));b.style.width=(c===' '?Math.floor(z*.45):z)+'px';b.style.height=Math.min(48,z+8)+'px';b.style.fontSize=Math.min(28,Math.floor(z*.72))+'px';dG.el.push(b);row.appendChild(b);});C.appendChild(row);
    const R=pgEl('div','dgrack'),m=V.rack.length/2;R.style.gridTemplateColumns=`repeat(${m},1fr)`;R.style.maxWidth=m*58+'px';[...V.rack].forEach((c,j)=>{const b=pgBtn('btn dgtile',c,()=>dLayTile(j));dG.til.push(b);R.appendChild(b);});C.appendChild(R);}
  if(!dG.til.length)return;
  if(dG.h!==V.h){dG.h=V.h;   // a letter given away: it takes its place, whatever lay there goes back
    [...V.h].forEach((c,j)=>{if(c==='_'||c===' '||dG.at[j]===-2)return;let k=dG.at[j]>=0&&V.rack[dG.at[j]]===c?dG.at[j]:[...V.rack].findIndex((q,x)=>q===c&&!dG.at.includes(x)&&!(dG.used||[]).includes(x));
      if(k<0){const o=dG.at.findIndex((x,i)=>x>=0&&V.rack[x]===c&&i!==j);if(o>=0){k=dG.at[o];dG.at[o]=-1;}}(dG.used=dG.used||[]).push(k);dG.at[j]=-2;if(dW.hintOn!==V.key+j){dW.hintOn=V.key+j;Sfx.click();}});dSlotsShow();}
  if(V.got&&!dG.won){dG.won=1;try{Sfx.yay(.7);}catch(e){}buzz('win');DG.ctl.classList.add('won');}
  if(dG.sent&&!V.got&&performance.now()-dG.sent>1300)dWrong();
  // all letters laid, also when the last one was given away
  if(!dG.busy&&!dG.won&&dG.at.every((x,j)=>x!==-1||V.h[j]===' '))dTry(V);
}
function dSlotsShow(){const V=dShow;dG.el.forEach((b,j)=>{const c=dG.at[j]>=0?V.rack[dG.at[j]]:dG.at[j]===-2?V.h[j]:'';b.textContent=c;b.classList.toggle('on',!!c);b.classList.toggle('fix',dG.at[j]===-2);});
  dG.til.forEach((b,j)=>b.classList.toggle('out',dG.at.includes(j)||(dG.used||[]).includes(j)));}
function dLayTile(k){const V=dShow;if(!dG||dG.busy||dG.won||V.m!=='guess'||dG.at.includes(k)||(dG.used||[]).includes(k))return;const j=dG.at.findIndex((x,i)=>x===-1&&V.h[i]!==' ');if(j<0)return;dG.at[j]=k;Sfx.click();buzz('tick');dSlotsShow();}
function dTake(j){if(!dG||dG.busy||dG.won||!(dG.at[j]>=0))return;dG.at[j]=-1;Sfx.click();dSlotsShow();}
function dTry(V){const t=dG.at.map((x,j)=>x>=0?V.rack[x]:V.h[j]).join('');dG.busy=1;
  if(!V.solo){dG.sent=performance.now();dGuess(t);return;}
  const w=V.word;if(dNorm(t)===dNorm(w))return dSoloFin(true);
  dSay([...t].filter((c,j)=>c===w[j]).length>=w.length*.6?'So close!':shuffled(['Nope!','Hmm, no.','Not quite!'])[0]);dWrong();}
function dWrong(){const G=dG;G.sent=0;G.busy=1;DG.ctl.classList.add('bad');buzz('double');try{Sfx.beep(false,.4);}catch(e){}
  setTimeout(()=>{DG.ctl.classList.remove('bad');if(dG!==G)return;G.at=G.at.map(x=>x===-2?-2:-1);G.busy=0;dSlotsShow();},480);}
addEventListener('keydown',e=>{if(!dOpen||!dShow||e.ctrlKey||e.metaKey||e.altKey)return;const V=dShow;
  if(V.m==='guess'&&dG&&dG.til.length){if(/^[a-z]$/i.test(e.key)){const c=e.key.toUpperCase(),k=[...V.rack].findIndex((q,x)=>q===c&&!dG.at.includes(x)&&!(dG.used||[]).includes(x));if(k>=0)dLayTile(k);}
    else if(e.key==='Backspace'){e.preventDefault();for(let j=dG.at.length-1;j>=0;j--)if(dG.at[j]>=0){dTake(j);break;}}}
  else if(V.m==='draw'&&e.key==='z')dBack();});
/* ---- drawing ---- */
const D_ICON={
 s:P=>{P(6,6,4,4,'#fffdf7');},
 b:P=>{P(4,3,8,10,'#fffdf7');P(3,4,10,8,'#fffdf7');},
 f:P=>{P(4,6,8,8,'#cfd6da');P(10,7,2,7,'#9f9ca2');P(3,5,10,2,'#6fa6e3');P(5,7,2,4,'#6fa6e3');P(5,2,6,1,'#9f9ca2');P(4,3,1,2,'#9f9ca2');P(11,3,1,2,'#9f9ca2');},
 e:P=>{for(let i=0;i<5;i++)P(3+i,8-i,5,5,i<2?'#fffdf7':'#f4a7b9');},
 u:P=>{P(5,4,6,2,'#ffd23f');P(10,5,3,3,'#ffd23f');P(11,7,2,4,'#ffd23f');P(6,11,6,2,'#ffd23f');P(4,2,2,6,'#ffd23f');P(2,4,2,2,'#ffd23f');},
 c:P=>{P(3,4,10,2,'#e8506c');P(6,2,4,2,'#e8506c');P(4,7,8,7,'#e8506c');P(6,8,1,5,'#f4a7b9');P(9,8,1,5,'#f4a7b9');},
 n:P=>{P(2,2,12,12,'#fffdf7');P(4,4,2,2,'#2a2430');P(10,4,2,2,'#2a2430');P(7,7,2,2,'#2a2430');P(4,10,2,2,'#2a2430');P(10,10,2,2,'#2a2430');}};
function dTools(V,C){
  const wd=pgEl('div','dgword');C.appendChild(wd);wd.textContent=V.word;
  const pal=pgEl('div','dgpal'),row=pgEl('div','dgtools'),show=()=>{[...pal.children].forEach((b,k)=>b.classList.toggle('on',dTool!=='e'&&k+1===dCol));row.querySelectorAll('[data-t]').forEach(b=>b.classList.toggle('on',b.dataset.t===dTool));};
  ['Black','Red','Orange','Yellow','Green','Blue','Purple','Brown','Pink'].forEach((n,k)=>{const b=pgBtn('dgcol','',()=>{dCol=k+1;if(dTool==='e')dTool='s';buzz('tick');show();});b.style.background=DRAW_PAL[k+1];b.setAttribute('aria-label',n);pal.appendChild(b);});
  const tool=(k,n,fn)=>{const b=pgBtn('dgtool','',()=>{fn?fn():dTool=k;buzz('tick');show();}),im=pgEl('img');im.src=hudSticker(D_ICON[k]);im.alt='';b.appendChild(im);b.setAttribute('aria-label',n);if(!fn)b.dataset.t=k;row.appendChild(b);};
  tool('s','Thin');tool('b','Thick');tool('f','Fill');tool('e','Eraser');tool('u','Undo',dBack);tool('c','Clear',()=>{dKeep();dPx.fill(0);dInked();});
  if(V.g)tool('n','Another word',()=>{if(dPx.some(c=>c)||!dShow||dShow.m!=='draw')return;dNewWord(V.g.id+'|'+V.i,V.i);wd.textContent=dWord[V.g.id+'|'+V.i];pjPub(dPub());});
  C.append(pal,row);show();
}
function dKeep(){dUndo.push(dPx.slice());if(dUndo.length>30)dUndo.shift();}
function dBack(){const p=dUndo.pop();if(p){for(let i=0;i<p.length;i++)dPx[i]=p[i];dInked();}}
function dInked(){if(!dSolo&&dShow&&dShow.m==='draw'){dMy.c={i:dShow.i,px:dEnc(dPx)};pjSoon(dPub());}}
function dDab(x,y){const c=dTool==='e'?0:dCol,n=dTool==='s'?0:1;for(let j=-n;j<=n;j++)for(let i=-n;i<=n;i++){const u=x+i,v=y+j;if(u>=0&&v>=0&&u<DD&&v<DD)dPx[v*DD+u]=c;}}
(()=>{const cv=DG.sheet;let last=null;
  const at=e=>{const r=cv.getBoundingClientRect();return [clamp(Math.floor((e.clientX-r.left)/r.width*DD),0,DD-1),clamp(Math.floor((e.clientY-r.top)/r.height*DD),0,DD-1)];},can=()=>dShow&&dShow.m==='draw'&&dPx;
  cv.addEventListener('pointerdown',e=>{if(!can())return;e.preventDefault();const [x,y]=at(e);dKeep();
    if(dTool==='f'){ddFill(dPx,x,y,dCol).forEach(([a,b])=>{dPx[b*DD+a]=dCol;});dInked();Sfx.plop();return;}
    try{cv.setPointerCapture(e.pointerId);}catch(_){}last=[x,y];dDab(x,y);dInked();});
  cv.addEventListener('pointermove',e=>{if(!last)return;if(!can()){last=null;return;}const L=e.getCoalescedEvents?e.getCoalescedEvents():[];(L.length?L:[e]).forEach(q=>{const p=at(q);ddLine(dDab,last[0],last[1],p[0],p[1]);last=p;});dInked();});
  const up=()=>{last=null;};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
  // a tap on the finished picture goes on
  DG.board.addEventListener('click',()=>{const T=dSolo&&!dSolo.end&&dSolo.T[dSolo.i];if(T&&T.fin&&Date.now()-T.fin>700)dSoloNext();});
})();
/* ---- the end: your little exhibition, or who won ---- */
function dCard(V){
  const K=DG.card;
  if(V.solo){const s=dSolo,G=pgEl('div','dggal');s.T.forEach((T,i)=>{const f=pgEl('div','dgpic'),c=pgEl('canvas');c.width=c.height=DD;const X=c.getContext('2d');T.px.forEach((q,k)=>{X.fillStyle=DRAW_PAL[q];X.fillRect(k%DD,Math.floor(k/DD),1,1);});f.appendChild(c);
      const r=pgEl('div','dgst3');for(let k=0;k<3;k++)r.appendChild(dStar(k<T.st));f.appendChild(r);f.style.animationDelay=i*.09+'s';G.appendChild(f);});K.appendChild(G);
    const n=pgEl('div','dgsum');n.appendChild(pgEl('b','',String(s.sum)));n.appendChild(dStar(1));K.appendChild(n);
    K.appendChild(pgEl('div','dgbest'+(s.rec?' new':''),s.rec?'New record!':'Best '+s.best));if(s.coins)K.appendChild(pgEl('div','dgcoin','+'+s.coins+' coins'));
    K.appendChild(pgBtn('btn dggo','Again',()=>{dSolo=null;pjPub({k:'draw',id:''});if(dPlayers(null).length<2)dSoloStart();}));return;}
  const {g,ps,sc}=V,R=ps.slice().sort((a,b)=>sc[b.peer]-sc[a.peer]),top=R.length?sc[R[0].peer]:0;
  K.appendChild(pgEl('div','dgbest new',R.length>1&&sc[R[1].peer]===top?'A draw!':R[0]&&R[0].me?'You win!':R[0]?R[0].n+' wins!':'Done'));
  const L=pgEl('div','dgrank');R.forEach(p=>{const d=pgEl('div',p.me?'me':'');d.appendChild(pgEl('span','',p.me?'You':p.n));d.appendChild(pgEl('b','',String(sc[p.peer])));L.appendChild(d);});K.appendChild(L);
  if(top>0&&dDone!==g.id&&dMy.id===g.id&&R.some(p=>p.me&&sc[p.peer]===top)){dDone=g.id;qConfetti();coinsForWin(8);}
  K.appendChild(pgBtn('btn dggo',ps.filter(p=>!p.gone).length>1?'Again':'Alone',()=>ps.filter(p=>!p.gone).length>1?dAgain():dSoloStart()));
}
// everybody is still in the finished round: the next one takes the same people
function dAgain(){const g=dRound();if(!g||!dOver(g,Date.now()))return dStart();const ps=dPlayers(g).filter(p=>!p.gone).slice(0,6);if(ps.length<2)return;const order=shuffled(ps),now=Date.now(),S=pgS('draw');
  S.mine={k:'draw',v:2,id:pgId('d'),at:now,by:(me().name||'Friend').slice(0,14),order:order.map(p=>p.peer),nm:order.map(p=>(p.n||'Friend').slice(0,14)),t0:now+D_LEAD,cut:[]};pgPub();Sfx.click();dTick();}
// for the tests
window.__doodle=()=>({open:dOpen,m:dShow&&dShow.m,word:dShow&&dShow.word||'',rack:dShow&&dShow.rack||'',h:dShow&&dShow.h||'',st:dSolo?dSolo.T.map(t=>t.st||0):[],i:dSolo?dSolo.i:-1,say:dSolo&&dSolo.say?dSolo.say.t:'',cell:dL.cell,sum:dSolo&&dSolo.sum,ink:dShow&&dShow.px?dShow.px.filter(x=>x).length:0});
window.__doodleOpen=()=>openDraw();
window.__doodlePts=w=>{const L=[];ddSteps(w).forEach(([x,y,c,f,q])=>{if(q<1)return;if(f)L.push({c,p:[]});L[L.length-1].p.push([x,y]);});return L;};
window.__doodleSkip=ms=>{const T=dSolo&&dSolo.T[dSolo.i];if(T&&T.S)T.S-=ms;};
