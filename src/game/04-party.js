/* ================= party games: what the multiplayer mini games share =================
   Same idea as the quiz: whoever starts a round publishes it once in their presence ("pg"),
   each player keeps their own moves in "pj", and every device runs the round on its own clock. */
const PG={};
function pgS(k){return PG[k]||(PG[k]={mine:null,cur:null,book:{}});}
// always a copy goes out: the room only sends what differs from what it holds, and a round changed in place would look the same
function pgCopy(o){return o?JSON.parse(JSON.stringify(o)):o;}
function pgPub(){let m=null;for(const k in PG)if(PG[k].mine){m=PG[k].mine;break;}if(room)room.presence({pg:pgCopy(m)}).catch(()=>{});}
let pjMine=null;
function pjPub(o){pjMine=o;if(room)room.presence({pj:pgCopy(o)}).catch(()=>{});}
// a throttled version for fast moves (strokes, typing)
let pjT=0,pjTimer=null;function pjSoon(o){pjMine=o;const w=Math.max(0,160-(Date.now()-pjT));clearTimeout(pjTimer);pjTimer=setTimeout(()=>{pjT=Date.now();if(room)room.presence({pj:pgCopy(pjMine)}).catch(()=>{});},w);}
function pgId(c){return c+Date.now().toString(36)+Math.random().toString(36).slice(2,5);}
// every round of one game: mine and my friends', their times moved onto my clock by loc(g,offset)
function pgRounds(k,clean,loc){
  const S=pgS(k),out=[];
  if(S.mine)out.push(Object.assign({},S.mine,{peer:myPeer(),mine:true,raw:S.mine.at}));
  qFriends().forEach(p=>{const g=p.presence.pg;if(!g||typeof g!=='object'||g.k!==k)return;const c=clean(g);if(!c)return;
    out.push(Object.assign(loc(c,qOffOf(p)),{peer:p.peer,raw:c.at}));});
  if(S.cur&&!out.some(g=>g.id===S.cur.id))out.push(S.cur);
  return out;
}
// the round on screen: the oldest one still going, else the one I played last
function pgRound(k,clean,loc,over){
  const now=Date.now(),open=pgRounds(k,clean,loc).filter(g=>!over(g,now)).sort(qFirst);
  if(open.length)return open[0];
  const S=pgS(k);return S.cur&&over(S.cur,now)&&now-(S.cur.endAt||now)<600000?S.cur:null;
}
// friends playing round id (or waiting in the lobby when id is '')
function pgFriends(k,id){
  const L=[];qFriends().forEach(p=>{const j=p.presence.pj;if(!j||typeof j!=='object'||j.k!==k||j.id!==id)return;
    L.push({peer:p.peer,n:str(p.presence.n,14)||'Friend',l:cleanLook(p.presence.l),j,o:qOffOf(p)});});
  return L;
}
function pgMe(j){return {peer:myPeer(),n:me().name||'Me',l:me().look,j:j||{},o:0,me:true};}
// friends who left during a round still count in its results
function pgKeep(k,id,ps){const B=pgS(k).book[id]=pgS(k).book[id]||{};ps.forEach(p=>{if(!p.gone)B[p.peer]={n:p.n,l:p.l,j:p.j,o:p.o};});
  for(const q in B)if(!ps.some(p=>p.peer===q))ps.push(Object.assign({peer:q,gone:true},B[q]));return ps;}
function pgNorm(t){return String(t||'').toLowerCase().replace(/ä/g,'ae').replace(/ö/g,'oe').replace(/ü/g,'ue').replace(/ß/g,'ss').replace(/[^a-z0-9 ]/g,'').trim();}
function pgEl(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function pgBtn(cls,txt,fn){const b=pgEl('button',cls,txt);b.type='button';b.onclick=fn;return b;}

/* a game window: dark panel with a pixel logo, the same frame for every party game */
// each game has its own little world; the strip of players stands on its floor
const PG_FLOOR={def:['#1d1238','#241748'],'t-hang':['#5a9a48','#4a8a3c'],'t-slf':['#e9f0fa','#cfdcf0'],'t-draw':['#b7804e','#9a6a40']};
function pgWindow(id,logoA,logoB,theme,onClose){
  const m=pgEl('div','modal pgm');m.id=id;
  const p=pgEl('div','gpnl '+theme);p.setAttribute('role','dialog');p.setAttribute('aria-label',logoA+' '+logoB);
  const top=pgEl('div','qtop'),lg=pgEl('div','c4logo',logoA),sp=pgEl('span','',logoB);lg.appendChild(sp);
  const info=pgEl('div','qinfo'),x=pgBtn('btn','×',()=>onClose());x.setAttribute('aria-label','Close');
  top.appendChild(lg);top.appendChild(info);top.appendChild(x);p.appendChild(top);
  const body=pgEl('div','gbody');p.appendChild(body);
  const strip=pgEl('div','pstrip'),cv=pxCanvas(pgEl('canvas'),{live:true});cv.width=240;cv.height=34;const nm=pgEl('div','qnames');strip.appendChild(cv);strip.appendChild(nm);p.appendChild(strip);
  m.appendChild(p);document.body.appendChild(m);m._close=onClose;
  return {m,info,body,cv,nm,ctx:cv.getContext('2d'),k:'',floor:PG_FLOOR[theme]||PG_FLOOR.def};
}
// a row of players with their avatars: marks(p) can put a small badge over a head, score(p) a number under the name
function pgStrip(W,players,score,mark,win){
  const X=W.ctx,w=240,h=34,t=performance.now();
  X.fillStyle=W.floor[0];X.fillRect(0,0,w,h);for(let x=0;x<w;x+=6){X.fillStyle=W.floor[1];X.fillRect(x,30,3,4);}
  const n=Math.max(1,players.length);
  players.forEach((p,i)=>{const cx=Math.round((i+.5)*w/n),wi=win&&win(p);
    if(wi)for(let k=0;k<14;k++){const yy=((t/1000*(14+k%4*5)+k*11)%30),xx=cx-10+((k*23)%21);X.fillStyle=Q_CONF[k%Q_CONF.length];X.fillRect(xx,yy,(k+Math.floor(t/150))%3?2:1,1);}
    if(!p.gone)drawAvatar(X,cx,31,p.l,{blink:false,t:0});
    const mk=mark&&mark(p);if(mk){X.fillStyle='#fffdf7';X.fillRect(cx+5,4,7,7);X.fillStyle=mk;X.fillRect(cx+6,5,5,5);}});
  const k=players.map(p=>p.peer+':'+p.n+':'+(score?score(p):'')+':'+(win&&win(p)?1:0)).join(',');
  if(W.nm.dataset.k!==k){W.nm.dataset.k=k;W.nm.innerHTML='';
    players.forEach(p=>{const d=pgEl('div',win&&win(p)?'win':'',p.me?'You':p.n);if(score){d.appendChild(pgEl('b','',String(score(p))));}W.nm.appendChild(d);});}
}

/* ================= the games: name, a short line, how to open, who plays right now. Where they stand and their pictures: 10-places.js ================= */
const GAMES=[
 {k:'quiz',n:'Quiz Show',s:'Answer the fastest',open:()=>openQuiz(),live:()=>{const q=quizState();return q&&!q.mine?`Running at ${q.by}`:'';}},
 {k:'draw',n:'Doodle Guess',s:'Draw and guess',open:()=>openDraw(),live:()=>pgLive('draw')},
 {k:'hang',n:'Hangman',s:'Guess the word',open:()=>openHang(),live:()=>pgLive('hang')},
 {k:'bee',n:'Bee Flight',s:'Fly through flowers',open:()=>openArcade('bee'),live:()=>arcLiveLabel('bee'),rec:1},
 {k:'c4',n:'Four in a Row',s:'Line up four',open:()=>openC4(),live:()=>{const L=c4Leader(),c=c4State();return !L.self&&c?(c.ph==='wait'?`${c.p1[1]} is looking for someone`:`${c.p1[1]} is playing`):'';}},
];
function pgLive(k){let by='';qFriends().forEach(p=>{const g=p.presence.pg;if(g&&g.k===k&&!by)by=str(g.by,14)||'Friend';});return by?`Running at ${by}`:'';}
