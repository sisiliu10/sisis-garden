/* ================= likes and views (Sisi, 15 Dec 2026) =================
   "Jeder gestaltet seine eigenen Spaces und bekommt Likes und Aufrufe".
   At someone else's garden or cottage a heart sticker sits in the top row: one like per player for each space (garden and
   cottage count apart), a second tap takes it back. A view: a signed-in visitor, once a day per host, never yourself.
   Likes and views live in the visitor's own rows (bridge __likes); the host's game adds them up into its public garden row
   (isl). No coins for likes. People you blocked never count. Not in the portal build.
   The islands map with "My island" is out (Sisi, 26 Dec 2026); a name and flag picked there (n, c, m) stay saved. */
const islName=s=>String(s||'').replace(/[^\p{L}\p{N} '’.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,18);
const islDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function islMine(){if(!home)return {n:'',c:0,m:0,l:{g:0,h:0},w:0};if(!home.isl||typeof home.isl!=='object')home.isl={};const i=home.isl;
  i.n=islName(i.n);i.c=clamp(Math.floor(+i.c||0),0,5);i.m=clamp(Math.floor(+i.m||0),0,4);
  i.l=i.l&&typeof i.l==='object'?{g:Math.max(0,Math.floor(+i.l.g||0)),h:Math.max(0,Math.floor(+i.l.h||0))}:{g:0,h:0};i.w=Math.max(0,Math.floor(+i.w||0));return i;}
/* what goes into the public garden row (01-core.js writePub) */
function islPub(){const i=islMine();return {n:i.n,c:i.c,m:i.m,l:i.l,w:i.w};}

/* ---- the like sticker at someone else's place ---- */
const LK_ART=(on)=>P=>{const a=on?'#e8506c':'#fffdf7',hi=on?'#ff8fa6':'#ffffff',sh=on?'#c9384e':'#e6d8c4';
  P(2,2,5,2,a);P(10,2,5,2,a);P(1,4,15,5,a);P(2,9,13,2,a);P(4,11,9,2,a);P(6,13,5,1,a);P(7,14,3,1,a);P(8,15,1,1,a);
  P(3,3,2,2,hi);P(2,5,1,2,hi);P(11,11,2,1,sh);P(13,9,2,1,sh);P(15,6,1,3,sh);P(9,13,2,1,sh);};
const lkBtn=document.createElement('button');lkBtn.id='bLike';lkBtn.type='button';lkBtn.className='btn ico hst';lkBtn.hidden=true;lkBtn.setAttribute('aria-label','Like');lkBtn.title='Like';
{const menu=document.getElementById('bMenu');if(menu)menu.before(lkBtn);}
const LK_IMG=[hudSticker(LK_ART(false)),hudSticker(LK_ART(true))];
let lkHost='',lkMe=null,lkCount=null,lkViewed={},lkBusy=false;
function lkSpace(){if(!visiting)return '';if(scene==='garden')return 'g';if(scene==='house'&&hroom===0)return 'h';return '';}
function lkOn(){return !SOLO&&!!myId&&!!visiting&&!!window.__likes&&visiting.id!==myId&&!isBlocked(visiting.id);}
function lkLoad(id){lkHost=id;lkMe=null;lkCount=null;
  window.__likes.mine(id).then(d=>{if(lkHost===id&&d)lkMe=d;lkPaint();}).catch(()=>{});
  window.__likes.count(id).then(d=>{if(lkHost!==id||!d)return;const L=d.likes.filter(r=>r.by!==myId&&!isBlocked(r.by));
    lkCount={g:L.reduce((a,r)=>a+r.g,0),h:L.reduce((a,r)=>a+r.h,0)};lkPaint();}).catch(()=>{});
  const day=islDay();if(lkViewed[id]!==day){lkViewed[id]=day;window.__likes.view(id,day).catch(()=>{});}}
function lkPaint(){const sp=lkSpace(),on=lkOn()&&!!sp;lkBtn.hidden=!on;if(!on)return;
  const mine=!!(lkMe&&lkMe[sp]),n=(lkCount?lkCount[sp]:0)+(mine?1:0);
  const img='url('+LK_IMG[mine?1:0]+')';if(lkBtn.style.backgroundImage!==img)lkBtn.style.backgroundImage=img;
  lkBtn.dataset.n=n>0?String(n):'';lkBtn.classList.toggle('on',mine);
  lkBtn.setAttribute('aria-pressed',mine?'true':'false');lkBtn.setAttribute('aria-label',(mine?'Liked':'Like')+(lkCount?', '+n+(n===1?' like':' likes'):''));}
lkBtn.onclick=e=>{e.stopPropagation();const sp=lkSpace();if(!lkOn()||!sp||!lkMe||lkBusy)return;
  const id=visiting.id,o={g:lkMe.g,h:lkMe.h};o[sp]=o[sp]?0:1;lkMe=o;lkPaint();lkBusy=true;
  window.__likes.save(id,o).then(ok=>{lkBusy=false;if(!ok&&lkHost===id){o[sp]=o[sp]?0:1;lkPaint();}}).catch(()=>{lkBusy=false;});
  lkBtn.classList.remove('pop');void lkBtn.offsetWidth;lkBtn.classList.add('pop');
  if(o[sp]){try{Sfx.pop?Sfx.pop():Sfx.bub(.5);buzz('double');}catch(e2){}if(scene==='garden')heartBurst(av.x,av.y,6);}};
/* at home: add up what others gave you, now and then, and put it into your public row */
let islTallyAt=0;
function islTally(){if(SOLO||!myId||!home||visiting||!window.__likes)return;const now=performance.now();if(islTallyAt&&now-islTallyAt<300000)return;islTallyAt=now;
  window.__likes.count(myId).then(d=>{if(!d||visiting||!home)return;const i=islMine(),L=d.likes.filter(r=>!isBlocked(r.by)),V=d.views.filter(r=>!isBlocked(r.by));
    const l={g:L.reduce((a,r)=>a+r.g,0),h:L.reduce((a,r)=>a+r.h,0)},w=V.reduce((a,r)=>a+r.n,0);
    const sum=JSON.stringify(islPub());if(l.g!==i.l.g||l.h!==i.l.h||w!==i.w||sum!==islLastPub){i.l=l;i.w=w;islLastPub=JSON.stringify(islPub());persist();}}).catch(()=>{});}
let islLastPub='';
setInterval(()=>{try{if(lkOn()&&visiting.id!==lkHost)lkLoad(visiting.id);if(!visiting)lkHost='';lkPaint();islTally();}catch(e){}},1000);
window.__likesDbg=()=>({host:lkHost,me:lkMe,count:lkCount,shown:!lkBtn.hidden,n:lkBtn.dataset.n||'',isl:home?islPub():null});   /* the tests */

