/* ================= letters to friends (Sisi, 15 Dec 2026: "man sollte Freunden Briefe schreiben können und die kommen
   dann in deren Briefkasten an") =================
   A signed-in friend writes a short letter (200 characters) from your mailbox ("Write"), from their mailbox when visiting,
   from their page in the friend book, or as a reply. It goes only into the writer's own row gardens/<you>/x/ltr-<friend>
   (bridge __letter; the last 5 letters, at most 3 a day per friend). The friend's game reads those rows and puts each letter
   in the mailbox (10-zoo.js mailFriendL). Only friends, never blocked people; a letter can be reported. Not in the portal build.
   Public rows: like the pinboard, a letter is not secret. */
const LTR_MAX=200,LTR_DAY=3,LTR_PTS=2;
/* a picture instead of words (Sisi, 15 Dec 2026: "ein Bild malen"): 24 x 24 cells, one hex digit each, Garden 72 colours */
const LTR_N=24,LTR_PAL=['#fffdf7','#2a2430','#e8443a','#ff8fa6','#f2a03a','#ffd23f','#a6dc8c','#4f9e43','#9fc4ef','#5b9bd5','#8a5a36','#d2b8f0'];
let ltrPix=null,ltrCol=1;
let ltrAll=[],ltrAt=0,ltrTo=null,ltrSent=null;const ltrMineRow={};
const ltrCan=id=>!SOLO&&!!window.__letter&&hrtIsFriend(id)&&!isBlocked(id);
const ltrFriends=()=>((home&&home.fr)||[]).filter(ltrCan).map(id=>({id,n:nameOf(id)})).sort((a,b)=>a.n.localeCompare(b.n));
function ltrMine(id){if(!ltrMineRow[id]){const r=ltrMineRow[id]={n:'',l:[]};
    window.__letter.mine(id).then(d=>{if(!d)return;const at=new Set(r.l.map(e=>e.at));d.l.forEach(e=>{if(!at.has(e.at))r.l.push(e);});r.l.sort((a,b)=>a.at-b.at);}).catch(()=>{});}
  return ltrMineRow[id];}
function ltrToday(id){const d0=new Date();d0.setHours(0,0,0,0);return ltrMine(id).l.filter(e=>e.at>=+d0).length;}
/* open the mailbox on the writing paper: id = a friend, or '' for "who to?" */
function ltrWrite(id,m){if(id&&!ltrCan(id))return;if(!mailM.classList.contains('show'))openMail();
  m=m==='p'?'p':'l';if(m==='p'&&(!ltrPix||!ltrTo||ltrTo.id!==id))ltrPix=new Array(LTR_N*LTR_N).fill(0);
  ltrTo=id?{id,n:nameOf(id),m}:{id:'',m};ltrSent=null;mailOpenI=null;if(id)ltrMine(id);renderMail();
  if(id)setTimeout(()=>{const ta=document.getElementById('ltrTxt');if(ta&&!ta.disabled&&!matchMedia('(pointer:coarse)').matches)ta.focus();},50);}
/* the envelope with a heart: the "Write" sticker and the stamp of a letter */
const LTR_STK=P=>{P(1,4,14,10,'#fffdf7');P(1,13,14,1,'#e6d0a8');for(let i=0;i<6;i++){P(1+i,4+i,1,1,'#d9c4a3');P(14-i,4+i,1,1,'#d9c4a3');}
  P(6,8,2,1,'#e8506c');P(9,8,2,1,'#e8506c');P(6,9,5,1,'#e8506c');P(7,10,3,1,'#e8506c');P(8,11,1,1,'#e8506c');P(6,8,1,1,'#ff8fa6');};
/* the "Write" tile in the mailbox: a sheet of paper and a pencil, as big as the envelopes (38 x 32, 2 screen px per pixel) */
function ltrPadCanvas(){const c=document.createElement('canvas');c.width=38;c.height=32;const keep=X;X=c.getContext('2d');
  try{const ink='#2a2430';R(8,3,20,27,ink);R(9,4,18,25,'#fffdf7');for(let y=9;y<27;y+=4)R(11,y,14,1,'#e6d0a8');R(11,6,7,1,'#e8506c');
    for(let i=0;i<11;i++){const x=31-i,y=7+i;R(x-1,y-1,4,4,ink);}
    for(let i=0;i<11;i++){const x=31-i,y=7+i;R(x,y,2,2,i<2?'#ff8fa6':i<3?'#d9c4a3':'#ffd23f');if(i>=3)R(x+1,y,1,1,'#f2a03a');}
    R(19,19,2,2,'#e6b17e');R(18,20,2,2,'#e6b17e');R(17,21,2,1,ink);R(17,22,1,1,ink);}finally{X=keep;}
  pxCanvas(c);c.className='env2';return c;}
/* the "Draw" tile: a framed picture, sun over a hill (38 x 32 like the envelopes) */
function ltrArtCanvas(){const c=document.createElement('canvas');c.width=38;c.height=32;const keep=X;X=c.getContext('2d');
  try{R(6,4,26,24,'#2a2430');R(7,5,24,22,'#c9925e');R(9,7,20,18,'#9fc4ef');R(22,9,4,4,'#ffd23f');R(21,10,6,2,'#ffd23f');R(23,8,2,6,'#ffd23f');
    R(9,19,20,6,'#a6dc8c');R(11,17,9,2,'#a6dc8c');R(13,16,5,1,'#a6dc8c');R(9,23,20,2,'#4f9e43');R(12,19,2,1,'#ff8fa6');R(17,21,2,1,'#e8443a');R(11,10,4,1,'#fffdf7');R(10,11,6,1,'#fffdf7');}finally{X=keep;}
  pxCanvas(c);c.className='env2';return c;}
const LTR_PIC_STK=P=>{P(1,2,14,12,'#c9925e');P(2,3,12,10,'#9fc4ef');P(10,4,2,2,'#ffd23f');P(2,10,12,3,'#a6dc8c');P(4,9,5,1,'#a6dc8c');P(2,12,12,1,'#4f9e43');P(5,11,1,1,'#ff8fa6');};
/* a picture as a canvas, one pixel per cell */
function ltrPicCanvas(p){const c=document.createElement('canvas');c.width=c.height=LTR_N;const x=c.getContext('2d');
  for(let i=0;i<LTR_N*LTR_N;i++){x.fillStyle=LTR_PAL[parseInt(p[i],16)||0];x.fillRect(i%LTR_N,Math.floor(i/LTR_N),1,1);}c.className='ltrpic';return c;}
function ltrPad(){const c=document.createElement('canvas');c.width=c.height=LTR_N;c.className='ltrpic ltrpad';c.setAttribute('aria-label','Your picture');const x=c.getContext('2d');
  const cell=i=>{x.fillStyle=LTR_PAL[ltrPix[i]];x.fillRect(i%LTR_N,Math.floor(i/LTR_N),1,1);};for(let i=0;i<LTR_N*LTR_N;i++)cell(i);
  let down=false,last=-1;const at=e=>{const r=c.getBoundingClientRect(),cx=Math.floor((e.clientX-r.left)/r.width*LTR_N),cy=Math.floor((e.clientY-r.top)/r.height*LTR_N);
    return cx<0||cy<0||cx>=LTR_N||cy>=LTR_N?-1:cy*LTR_N+cx;};
  const dot=i=>{ltrPix[i]=ltrCol;cell(i);};
  const paint=e=>{const i=at(e);if(i<0||i===last)return;   /* a line from the last cell, so a fast stroke has no gaps */
    if(last>=0){let x0=last%LTR_N,y0=Math.floor(last/LTR_N);const x1=i%LTR_N,y1=Math.floor(i/LTR_N),dx=Math.abs(x1-x0),dy=-Math.abs(y1-y0),sx=x0<x1?1:-1,sy=y0<y1?1:-1;let er=dx+dy;
      for(;;){dot(y0*LTR_N+x0);if(x0===x1&&y0===y1)break;const e2=2*er;if(e2>=dy){er+=dy;x0+=sx;}if(e2<=dx){er+=dx;y0+=sy;}}}
    else dot(i);last=i;};
  c.addEventListener('pointerdown',e=>{e.preventDefault();down=true;last=-1;try{c.setPointerCapture(e.pointerId);}catch(err){}paint(e);try{Sfx.bub(.2);}catch(err){}});
  c.addEventListener('pointermove',e=>{if(down)paint(e);});
  ['pointerup','pointercancel'].forEach(k=>c.addEventListener(k,()=>{down=false;}));
  return c;}
function ltrSwatches(){const row=document.createElement('div');row.className='ltrsws';
  LTR_PAL.forEach((col,i)=>{const b=document.createElement('button');b.type='button';b.className='ltrsw'+(i===ltrCol?' on':'');b.style.background=col;b.setAttribute('aria-label',i?'Colour '+i:'Rubber');
    b.onclick=()=>{ltrCol=i;row.querySelectorAll('.ltrsw').forEach(q=>q.classList.toggle('on',q===b));};row.appendChild(b);});
  return row;}
function ltrStk(word,on,cls){const b=document.createElement('button');b.type='button';b.className='ltrstk'+(cls?' '+cls:'');b.setAttribute('aria-label',word);
  const i=document.createElement('img');i.alt='';i.src=hudSticker(LTR_STK);const w=document.createElement('b');w.textContent=word;b.append(i,w);b.onclick=on;return b;}
function ltrRender(body){
  document.getElementById('mailTabs').style.display='none';
  const back=()=>{const b=document.createElement('button');b.type='button';b.className='mlback';b.textContent=visiting?'Album':'All letters';
    b.onclick=()=>{ltrTo=null;ltrSent=null;renderMail();};return b;};
  if(!ltrTo.id){   /* who to: an addressed envelope for each friend */
    document.getElementById('mailT').textContent=ltrTo.m==='p'?'Draw for':'Write to';
    const fr=ltrFriends(),list=document.createElement('div');list.className='mltl';
    if(!fr.length){const p=document.createElement('p');p.className='stillsub';p.textContent='No friends yet.';body.append(p,back());return;}
    fr.forEach(f=>{const b=document.createElement('button');b.type='button';b.className='mlt';b.setAttribute('aria-label','Write to '+f.n);
      const tt=document.createElement('span');tt.className='mt';tt.textContent=f.n;b.append(mailEnvCanvas({k:'f',f:'letter'},false),tt);
      b.onclick=()=>ltrWrite(f.id,ltrTo.m);list.appendChild(b);});
    body.append(list,back());return;}
  document.getElementById('mailT').textContent='To '+ltrTo.n;
  const v=document.createElement('div');v.className='mlv ltrw';
  if(ltrSent){v.classList.add('ltrdone');v.append(ltrSent.p?ltrPicCanvas(ltrSent.p):mailEnvCanvas({k:'f',f:'letter'},false));const p=document.createElement('p');p.textContent='Sent to '+ltrTo.n+'!';v.appendChild(p);body.append(v,back());return;}
  if(ltrTo.m==='p'){const full=ltrToday(ltrTo.id)>=LTR_DAY,f2=document.createElement('div');f2.className='ltrfoot';
    if(full){const p=document.createElement('p');p.className='stillsub';p.textContent='Three today. More tomorrow.';body.append(p,back());return;}
    v.classList.add('ltrd');v.append(ltrPad(),ltrSwatches());f2.appendChild(ltrStk('Send',()=>ltrSendPic()));body.append(v,f2,back());return;}
  const h=document.createElement('div');h.className='ltrdear';h.textContent='Dear '+ltrTo.n+',';
  const ta=document.createElement('textarea');ta.id='ltrTxt';ta.maxLength=LTR_MAX;ta.rows=5;ta.setAttribute('aria-label','Your letter');
  const full=ltrToday(ltrTo.id)>=LTR_DAY;ta.disabled=full;ta.placeholder=full?'Three letters today. More tomorrow.':'';
  const sig=document.createElement('div');sig.className='ltrsig';sig.textContent=((me()&&me().name)||'');
  v.append(h,ta,sig);const foot=document.createElement('div');foot.className='ltrfoot';
  if(!full)foot.appendChild(ltrStk('Send',()=>ltrSend(ta)));
  body.append(v,foot,back());}
let ltrBusy=0;
async function ltrSend(ta){const to=ltrTo;if(!to||!to.id||!ltrCan(to.id)||Date.now()-ltrBusy<3000)return;
  const t=cleanText(ta.value.replace(/\s+/g,' ').trim().slice(0,LTR_MAX));
  if(!t){ta.classList.remove('need');void ta.offsetWidth;ta.classList.add('need');ta.focus();return;}
  if(ltrToday(to.id)>=LTR_DAY)return;ltrBusy=Date.now();
  const r=ltrMine(to.id),e={t,at:Date.now()},o={n:((me()&&me().name)||'Friend').slice(0,14),l:r.l.concat(e).slice(-5)};
  const ok=await window.__letter.save(to.id,o);ltrBusy=0;
  if(!ok){ta.classList.remove('need');void ta.offsetWidth;ta.classList.add('need');return;}
  r.l=o.l;r.n=o.n;hrtAdd(to.id,'letter');try{Sfx.paper();Sfx.bub(.5);buzz('double');}catch(err){}
  if(ltrTo===to){ltrSent=e;renderMail();}}
async function ltrSendPic(){const to=ltrTo;if(!to||!to.id||!ltrCan(to.id)||Date.now()-ltrBusy<3000||!ltrPix)return;
  const pad=document.querySelector('#mailM .ltrpad');
  if(!ltrPix.some(Boolean)){if(pad){pad.classList.remove('need');void pad.offsetWidth;pad.classList.add('need');}return;}
  if(ltrToday(to.id)>=LTR_DAY)return;ltrBusy=Date.now();
  const r=ltrMine(to.id),e={p:ltrPix.map(n=>n.toString(16)).join(''),at:Date.now()},o={n:((me()&&me().name)||'Friend').slice(0,14),l:r.l.concat(e).slice(-5)};
  const ok=await window.__letter.save(to.id,o);ltrBusy=0;
  if(!ok){if(pad){pad.classList.remove('need');void pad.offsetWidth;pad.classList.add('need');}return;}
  r.l=o.l;r.n=o.n;ltrPix=null;hrtAdd(to.id,'letter');try{Sfx.paper();Sfx.bub(.5);buzz('double');}catch(err){}
  if(ltrTo===to){ltrSent=e;renderMail();}}
/* at home: look for letters now and then */
function ltrLook(){
  if(SOLO||visiting||!myId||!window.__letter||scene!=='garden')return;
  const now=performance.now();if(ltrAt&&now-ltrAt<60000)return;ltrAt=now;
  window.__letter.list(myId).then(rows=>{if(visiting)return;const fr=(home&&home.fr)||[],out=[];
    rows.forEach(r=>{if(fr.includes(r.by)&&!isBlocked(r.by))r.l.forEach(e=>out.push({by:r.by,n:r.n,t:e.t||'',p:e.p||'',at:e.at}));});
    ltrAll=out;if(mailM.classList.contains('show')&&!ltrTo&&mailOpenI==null)renderMail();}).catch(()=>{});}
window.__ltrWrite=(id,m)=>ltrWrite(id||'',m);window.__ltrPaint=(i,c)=>{if(ltrPix){ltrPix[i]=c;}};
window.__ltrDbg=()=>({all:ltrAll.map(e=>({by:e.by,t:e.t})),to:ltrTo&&ltrTo.id,sent:!!ltrSent});   /* the tests */
