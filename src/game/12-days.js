/* ================= garden days (Sisi, 28 Dec 2026: "Bau einen Streak ein ... du warst so viele Tage im Garten ... in more whimsical tone") =================
   A flower on top beside the coins: every day you come it gets a petal, seven days in a row fill it, the next week starts a
   flower in another colour. The number on it = days in a row. On the first look of a day a small paper under it says the
   number and one whimsical line, then goes by itself; a tap on the flower shows it again. No coins, nothing to lose: after
   a break the row starts again and the line counts all days together.
   Saved in your own garden (private copy only) as home.dy {d: last day, n: days in a row, t: all days}. */
const DY_COL=[['#f4a7b9','#fde4d0','#b97a8c','#ffd23f'],['#ffd23f','#f6ead2','#f2a03a','#8a5a36'],['#9fc4ef','#eef3f2','#6fa6e3','#ffd23f'],['#c9a6e8','#eef3f2','#8fa0d6','#ffd23f'],
  ['#f2a03a','#f2d16b','#cf7652','#f6ead2'],['#e8506c','#f4a7b9','#d9483b','#ffd23f'],['#a8e0da','#eef3f2','#52a3b4','#ffd23f']];   /* one per week: petal, light, shade, middle */
/* the first two weeks in their order, then the others in turn; a full week and the big numbers have their own */
const DY_FIRST=['The daisies are pretending they didn\'t stare.','You came back! The snail won its bet.','The bees have started saving you a seat.','A ladybug named one of its dots after you.',
  'The pond knows your reflection by heart now.','The moss is thinking of calling you family.','A whole week! Your flower is full and very proud.','The mushrooms stood up straight when you came in.',
  'The wind asked about you. The tulips told it everything.','Ten! The worms are digging you a tiny ballroom.','The clouds took the long way round to see you.','The radishes gossip about you. Only nice things.',
  'Thirteen is lucky here. The clover checked.','Two weeks! The frogs are rehearsing your song.'];
const DY_MORE=['A dandelion made a wish. It was you.','The snail ran to meet you. It should arrive tomorrow.','The hedge practised its best posture for you.','The puddles saved you a piece of sky.','A beetle polished its shoes. All six of them.',
  'The grass tickles a little more when it likes someone.','The moon left a note: same time tomorrow?','The butterflies argued over who gets your left shoulder.','The old oak told a joke. It takes about a year.',
  'The seeds are whispering. They think you can\'t hear.','The robin put your name into its morning song.','The caterpillar is knitting. It won\'t say for whom.','Someone small has been waving at you all morning.'];
const DY_WEEK=['Another full flower! The bees are clapping.','A flower full of days. The garden is blushing.','Seven more petals, and every one is yours.','Full bloom! Even the stones look pleased.'];
const DY_BIG={30:'Thirty! The ants are planning a parade.',50:'Fifty! The gnomes put your face on a pebble.',100:'One hundred! The garden calls itself yours now.',200:'Two hundred! The trees grew a ring just for you.',365:'A whole year! Every flower here knows your name.'};
/* a calendar day on this device as one number, so "yesterday" is simply one less */
function dyDay(){const d=new Date();return Math.round(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);}
/* someone who was here before the counting began (28 Dec 2026): not their first day, so it doesn't say so */
const dyOld=y=>y.t===1&&!!home.since&&new Date(home.since).toDateString()!==new Date().toDateString();
/* the turn of the year has its own line (30 Dec 2026): on New Year's Eve, and on the first of January; who is in the garden at midnight
   watching the fireworks (10-nye.js) gets the new day's paper right then */
const DY_CAL={'11-31':'Last day of the year. The owls promised to stay up late.','0-1':'Happy New Year! The fireworks were the bees\' idea.'};
function dyCal(){const d=new Date();return DY_CAL[d.getMonth()+'-'+d.getDate()]||'';}
function dyLine(y){const n=y.n;if(dyOld(y))return 'From today it counts your days. The snail offered its fingers. It has none.';if(dyCal())return dyCal();if(n===1&&y.t>1)return 'The garden kept your spot warm. '+y.t+' days counted so far.';
  return DY_BIG[n]||DY_FIRST[n-1]||(n%7===0?DY_WEEK[(n/7)%DY_WEEK.length]:DY_MORE[n%DY_MORE.length]);}
function dyHead(y){return y.n>1?y.n+' garden days in a row':y.t>1?'Welcome back':dyOld(y)?'The garden can count!':'Your first garden day';}
/* the flower: petal k of 7 is coloured once the day has come; P(x,y,w,h,colour) paints one art pixel */
function dyFlower(P,n,N,ring,r,face){const c=(N-1)/2,C=n>0?DY_COL[Math.floor((n-1)/7)%DY_COL.length]:DY_COL[0],full=n>0?(n-1)%7+1:0;
  const blob=(cx,cy,rad,fn)=>{for(let y=0;y<N;y++)for(let x=0;x<N;x++)if((x-cx)**2+(y-cy)**2<=rad*rad)P(x,y,1,1,fn(x-cx,y-cy));};
  for(let k=0;k<7;k++){const a=(k/7)*Math.PI*2-Math.PI/2,px=c+Math.cos(a)*ring,py=c+Math.sin(a)*ring,on=k<full,A=on?C:['#eef3f2','#ffffff','#cfd6da'];
    if(face)blob(px,py,r+1,()=>'#2a2430');
    blob(px,py,r,(x,y)=>x+y>r*.75?A[2]:face&&x+y<-r*.8?A[1]:A[0]);}
  const m=face?r+.6:2.6;if(face)blob(c,c,m+1,()=>'#2a2430');
  const dark=C[3]==='#8a5a36';blob(c,c,m,(x,y)=>x+y>m*.8?(dark?'#6b4430':'#f2a03a'):C[3]);
  if(face){const f=dark?'#f6ead2':'#2a2430',q=Math.floor(c);P(q-2,q-1,1,2,f);P(q+3,q-1,1,2,f);P(q,q+2,2,1,f);}}
const dyBtn=pgEl('button','');dyBtn.type='button';dyBtn.id='dyB';dyBtn.append(pgEl('i',''),pgEl('b',''));dyBtn.hidden=true;document.getElementById('barT').append(dyBtn);
const dyPaper=pgEl('div','');dyPaper.id='dyP';dyPaper.hidden=true;dyPaper.setAttribute('role','status');
const dyCv=document.createElement('canvas');dyCv.width=dyCv.height=26;{const x=pgEl('div','dyt');x.append(pgEl('b',''),pgEl('span',''));dyPaper.append(dyCv,x);}document.body.appendChild(dyPaper);
let dyShown=-1,dyT=0,dyAuto=false,dyWait=0;
function dyPaint(n){if(dyShown===n)return;dyShown=n;dyBtn.hidden=!n;if(!n)return;
  dyBtn.firstChild.style.backgroundImage='url('+hudSticker(P=>dyFlower(P,n,16,5.5,2.15,false))+')';dyBtn.lastChild.textContent=n>999?'999':String(n);
  dyBtn.setAttribute('aria-label',n+(n>1?' garden days in a row':' garden day'));}
function dyBig(n){const x=dyCv.getContext('2d');x.clearRect(0,0,26,26);dyFlower((a,b,w,h,c)=>{x.fillStyle=c;x.fillRect(a,b,w,h);},n,26,7.8,3.6,true);}
function dyHide(){clearTimeout(dyT);dyPaper.hidden=true;dyAuto=false;}
function dyPop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');}
function dyOpen(auto){const y=home&&home.dy;if(!y||!y.n)return;clearTimeout(dyT);dyAuto=auto;
  dyPaper.querySelector('b').textContent=dyHead(y);dyPaper.querySelector('span').textContent=dyLine(y);
  dyBig(auto&&(y.n-1)%7?y.n-1:y.n);dyPaper.hidden=false;
  const r=dyBtn.getBoundingClientRect(),w=dyPaper.offsetWidth,x=Math.round(clamp(r.left+r.width/2-w/2,10,innerWidth-w-10));
  dyPaper.style.left=x+'px';dyPaper.style.top=Math.round(r.bottom+14)+'px';dyPaper.style.setProperty('--ax',Math.round(r.left+r.width/2-x-6)+'px');
  if(auto){setTimeout(()=>{if(dyPaper.hidden)return;dyBig(y.n);dyPop(dyCv);dyPop(dyBtn);try{Sfx.yay(.3);}catch(e){}},700);dyT=setTimeout(dyHide,9000);}}
/* today counts once, as soon as the server's copy is here; the paper waits until you stand in your garden and nothing else is open */
function dyTick(){if(!started||!home)return;
  if(home.created&&bootSynced&&!loadFailed&&!document.hidden){const d=dyDay(),y=home.dy;
    if(!y||d>y.d){home.dy={d,n:y&&y.n&&d===y.d+1?y.n+1:1,t:(y?y.t:0)+1};dyWait=frOn()||home.dy.t===1&&!dyOld(home.dy)?0:d;persist();}}   /* a brand-new gardener has the first round's tip to look at */
  dyPaint(home.dy?home.dy.n:0);
  if(document.querySelector('.modal.show,#upwow.show')||!dyBtn.getClientRects().length){if(!dyPaper.hidden)dyHide();return;}
  if(dyWait&&scene==='garden'&&!visiting&&++dyTick.k>2){dyWait=0;dyTick.k=0;dyOpen(true);}}
dyTick.k=0;setInterval(dyTick,700);
dyBtn.onclick=()=>{if(dyPaper.hidden)dyOpen(false);else dyHide();};
dyPaper.onclick=dyHide;
document.addEventListener('pointerdown',e=>{if(dyPaper.hidden||dyPaper.contains(e.target)||dyBtn.contains(e.target))return;if(!dyAuto||e.target.closest('button'))dyHide();});   /* the day's own paper stays while you walk on */
addEventListener('keydown',e=>{if(e.key==='Escape')dyHide();});
/* tests: put the saved days in place, days ago = how long since the last one */
window.__days=(n,t,ago)=>{if(n!==undefined){home.dy={d:dyDay()-(ago||0),n,t};dyHide();persist();}return Object.assign({open:!dyPaper.hidden,text:dyPaper.innerText},home.dy);};
