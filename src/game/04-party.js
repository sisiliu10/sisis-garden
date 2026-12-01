/* ================= party games: what the multiplayer mini games share =================
   Same idea as the quiz: whoever starts a round publishes it once in their presence ("pg"),
   each player keeps their own moves in "pj", and every device runs the round on its own clock. */
const PG={};
function pgS(k){return PG[k]||(PG[k]={mine:null,cur:null,book:{}});}
function pgPub(){let m=null;for(const k in PG)if(PG[k].mine){m=PG[k].mine;break;}if(room)room.presence({pg:m}).catch(()=>{});}
let pjMine=null;
function pjPub(o){pjMine=o;if(room)room.presence({pj:o}).catch(()=>{});}
// a throttled version for fast moves (strokes, typing)
let pjT=0,pjTimer=null;function pjSoon(o){pjMine=o;const w=Math.max(0,160-(Date.now()-pjT));clearTimeout(pjTimer);pjTimer=setTimeout(()=>{pjT=Date.now();if(room)room.presence({pj:pjMine}).catch(()=>{});},w);}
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

/* ================= Mini Games menu: arcade cards with a little pixel scene for each game ================= */
const GAMES=[
 {k:'quiz',n:'Quiz Show',s:'Guess the answers, starts right away',open:()=>openQuiz(),live:()=>{const q=quizState();return q&&!q.mine?`Running at ${q.by}`:'';}},
 {k:'draw',n:'Doodle Guess',s:'One draws, everyone guesses',open:()=>openDraw(),live:()=>pgLive('draw')},
 {k:'hang',n:'Hangman',s:'Guess the word before the flower wilts',open:()=>openHang(),live:()=>pgLive('hang')},
 {k:'bee',n:'Bee Flight',s:'Tap and fly through the flowers',open:()=>openArcade('bee'),live:()=>arcLiveLabel('bee'),rec:1},
 {k:'rain',n:'Rain Catch',s:'Catch every drop with the barrel',open:()=>openArcade('rain'),live:()=>arcLiveLabel('rain'),rec:1},
 {k:'c4',n:'Four in a Row',s:'Two players or against the computer',open:()=>openC4(),live:()=>{const L=c4Leader(),c=c4State();return !L.self&&c?(c.ph==='wait'?`${c.p1[1]} is looking for someone`:`${c.p1[1]} is playing`):'';}},
];
function pgLive(k){let by='';qFriends().forEach(p=>{const g=p.presence.pg;if(g&&g.k===k&&!by)by=str(g.by,14)||'Friend';});return by?`Running at ${by}`:'';}
const GART={
 // the quiz gets a wide stage (128x40): curtains, bulbs, spotlights, the duck host, the question board and a buzzer desk
 quiz(X){const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};
   r(0,0,128,40,'#241650');
   for(let i=0;i<9;i++){X.fillStyle=i%2?'rgba(255,240,190,.07)':'rgba(255,240,190,.12)';X.beginPath();X.moveTo(64,-6);X.lineTo(18+i*11,33);X.lineTo(24+i*11,33);X.fill();}
   for(let x=16;x<112;x+=5){r(x,6,2,2,(x/5)%2<1?'#f2c94c':'#ffe9a0');r(x,8,2,1,'#8a6a20');}
   for(let x=0;x<128;x++){const sc=Math.round(Math.abs(Math.sin(x*Math.PI/16))*2);r(x,0,1,3+sc,x%4<2?'#c8344c':'#b22d43');}
   r(0,0,128,1,'#f2c94c');
   [[0,1],[114,-1]].forEach(([x0,d])=>{for(let i=0;i<14;i++)r(x0+i,0,1,36,(i+(d<0?1:0))%3===0?'#8e2236':i%3===1?'#c8344c':'#b22d43');r(x0+(d>0?9:2),18,3,2,'#f2c94c');});
   r(0,33,128,7,'#b07a4a');r(0,33,128,1,'#d39a5e');for(let x=6;x<128;x+=13)r(x,35,1,4,'#8a5a36');r(0,39,128,1,'#7a4a2c');
   r(63,24,2,9,'#5a3a22');r(56,9,16,15,'#1d1238');r(57,10,14,13,'#fffdf7');
   // a bold two-pixel question mark with a gold drop shadow and a small highlight
   {const Q=[".#####.","##...##","##...##","....##.","...##..","...##..",".......","...##..","...##.."];
    [[1,1,'#f2c94c'],[0,0,'#e8506c']].forEach(([dx,dy,c])=>{X.fillStyle=c;Q.forEach((row,y)=>[...row].forEach((ch,x)=>{if(ch==='#')X.fillRect(60+x+dx,11+y+dy,1,1);}));});
    X.fillStyle='#ff9ab0';X.fillRect(61,11,2,1);X.fillRect(60,12,1,1);}
   try{X.drawImage(duckImg['1'][1],28,5);}catch(e){}
   r(84,22,22,11,'#3b2a6e');r(84,22,22,2,'#5a43a0');r(87,26,16,5,'#2d1c60');r(93,19,4,3,'#e8443a');r(92,21,6,1,'#7a1e2a');r(94,19,1,1,'#ff9a8a');
   r(86,27,3,1,'#f2c94c');r(101,27,3,1,'#f2c94c');},
 draw(X){X.fillStyle='#2f7d7a';X.fillRect(0,0,48,30);X.fillStyle='#7a4a2a';X.fillRect(14,22,2,8);X.fillRect(32,22,2,8);X.fillRect(23,2,2,4);X.fillStyle='#5a3418';X.fillRect(12,21,24,2);
   X.fillStyle='#fffdf7';X.fillRect(12,5,24,16);X.fillStyle='#f2c94c';X.fillRect(15,8,4,4);X.fillStyle='#3f9a4a';X.fillRect(12,17,24,4);X.fillStyle='#e8506c';X.fillRect(25,12,7,5);X.fillStyle='#b5552a';X.fillRect(24,10,9,2);X.fillStyle='#1d1238';X.fillRect(27,14,2,3);
   X.fillStyle='#f49ab8';X.fillRect(38,9,2,10);X.fillStyle='#1d1238';X.fillRect(38,19,2,2);},
 slf(X){X.fillStyle='#c98a1e';X.fillRect(0,0,48,30);X.fillStyle='#fffdf7';X.fillRect(8,3,32,26);X.fillStyle='#b9d6f2';for(let y=9;y<28;y+=4)X.fillRect(9,y,30,1);X.fillStyle='#e8506c';X.fillRect(15,4,1,25);
   X.fillStyle='#1d1238';[[18,5,6,1],[17,6,2,1],[17,7,6,1],[22,8,2,1],[17,9,6,1]].forEach(a=>X.fillRect(a[0],a[1]+1,a[2],a[3]));X.fillStyle='#4f7fe0';X.fillRect(18,14,12,1);X.fillRect(18,18,9,1);X.fillRect(18,22,14,1);
   X.fillStyle='#f2c94c';X.fillRect(36,16,3,12);X.fillStyle='#1d1238';X.fillRect(36,28,3,1);X.fillStyle='#f49ab8';X.fillRect(36,14,3,2);},
 hang(X){X.fillStyle='#3a7a3a';X.fillRect(0,0,48,30);X.fillStyle='#2e6a30';for(let x=0;x<48;x+=3)X.fillRect(x,26,2,4);X.fillStyle='#5aa84a';X.fillRect(23,12,2,15);X.fillRect(19,18,4,2);
   X.fillStyle='#f2c94c';X.fillRect(22,8,4,4);X.fillStyle='#f49ab8';[[22,4],[27,7],[27,11],[17,11],[17,7]].forEach(([x,y])=>X.fillRect(x,y,4,3));X.fillStyle='#f49ab8';X.fillRect(36,20,2,2);X.fillRect(40,24,2,1);
   X.fillStyle='#fffdf7';for(let i=0;i<5;i++)X.fillRect(5+i*4,27,3,1);},
 bee(X){const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#7cc7ef');r(4,4,10,3,'#fff');r(30,7,12,3,'#fff');
   r(10,0,2,9,'#3f8f3a');r(7,9,8,3,'#2f6f2a');r(34,19,2,11,'#3f8f3a');r(31,15,8,5,'#e8506c');r(33,16,4,2,'#7a4a1a');r(0,26,48,4,'#5aa84a');
   r(19,13,8,6,'#f2c94c');r(21,13,2,6,'#2a2430');r(24,13,2,6,'#2a2430');r(20,9,4,4,'rgba(255,255,255,.9)');r(26,15,1,1,'#fff');},
 rain(X){const r=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};r(0,0,48,30,'#7d8db0');r(2,2,18,5,'#e9edf4');r(26,1,20,6,'#e9edf4');
   [[8,10],[20,13],[33,9],[40,15],[14,18]].forEach(([x,y],i)=>{const c=i===2?'#f2c94c':'#4fb3e8';r(x,y,2,3,c);r(x-1,y+2,4,2,c);});
   r(0,27,48,3,'#5aa84a');r(17,19,14,8,'#8a5a36');r(17,19,14,2,'#b07a4a');r(18,20,12,1,'#2f6fa8');r(17,23,14,1,'#5a3a22');},
 c4(X){X.fillStyle='#142456';X.fillRect(0,0,48,30);X.fillStyle='#2f5fd0';X.fillRect(8,4,32,24);
   for(let r=0;r<4;r++)for(let c=0;c<6;c++){const v=(r===3&&c<4)||(r===2&&c===2)||(r===2&&c===3)||(r===1&&c===3);X.fillStyle=!v?'#142456':((r+c)%2?'#e8506c':'#f2c94c');X.fillRect(10+c*5,6+r*5,4,4);}},
};
function renderMenu(){
  const box=document.getElementById('gPick');let best=null;
  if(!box.dataset.built){box.dataset.built=1;box.innerHTML='';
    GAMES.forEach(g=>{const b=pgEl('button','mcard g-'+g.k);b.type='button';b.dataset.k=g.k;
      const cv=pgEl('canvas'),wide=g.k==='quiz';cv.width=wide?128:48;cv.height=wide?40:30;GART[g.k](cv.getContext('2d'));b.appendChild(pxCanvas(cv,{edge:true}));
      const tx=pgEl('span','gtx');tx.appendChild(pgEl('span','gn',g.n));tx.appendChild(pgEl('span','gs',g.s));b.appendChild(tx);
      b.onclick=()=>{askM.classList.remove('show');Sfx.click();g.open();};box.appendChild(b);});}
  GAMES.forEach(g=>{const b=box.querySelector('[data-k="'+g.k+'"]'),s=b.querySelector('.gs'),lv=g.live()||'';
    const rb=g.rec&&arcBest(g.k),t=lv?lv+': join':rb?'Your record: '+rb:g.s;if(s.textContent!==t)s.textContent=t;b.classList.toggle('live',!!lv);if(lv&&!best)best=b;});
  return best||box.firstChild;
}
function askQuiz(){const f=renderMenu();askM.classList.add('show');setTimeout(()=>f&&f.focus(),30);}
setInterval(()=>{if(askM.classList.contains('show'))renderMenu();},800);
