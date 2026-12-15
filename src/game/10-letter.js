/* ================= letters to friends (Sisi, 15 Dec 2026: "man sollte Freunden Briefe schreiben können und die kommen
   dann in deren Briefkasten an") =================
   A signed-in friend writes a short letter (200 characters) from your mailbox ("Write"), from their mailbox when visiting,
   from their page in the friend book, or as a reply. It goes only into the writer's own row gardens/<you>/x/ltr-<friend>
   (bridge __letter; the last 5 letters, at most 3 a day per friend). The friend's game reads those rows and puts each letter
   in the mailbox (10-zoo.js mailFriendL). Only friends, never blocked people; a letter can be reported. Not in the portal build.
   Public rows: like the pinboard, a letter is not secret. */
const LTR_MAX=200,LTR_DAY=3,LTR_PTS=2;
let ltrAll=[],ltrAt=0,ltrTo=null,ltrSent=null;const ltrMineRow={};
const ltrCan=id=>!SOLO&&!!window.__letter&&hrtIsFriend(id)&&!isBlocked(id);
const ltrFriends=()=>((home&&home.fr)||[]).filter(ltrCan).map(id=>({id,n:nameOf(id)})).sort((a,b)=>a.n.localeCompare(b.n));
function ltrMine(id){if(!ltrMineRow[id]){const r=ltrMineRow[id]={n:'',l:[]};
    window.__letter.mine(id).then(d=>{if(!d)return;const at=new Set(r.l.map(e=>e.at));d.l.forEach(e=>{if(!at.has(e.at))r.l.push(e);});r.l.sort((a,b)=>a.at-b.at);}).catch(()=>{});}
  return ltrMineRow[id];}
function ltrToday(id){const d0=new Date();d0.setHours(0,0,0,0);return ltrMine(id).l.filter(e=>e.at>=+d0).length;}
/* open the mailbox on the writing paper: id = a friend, or '' for "who to?" */
function ltrWrite(id){if(id&&!ltrCan(id))return;if(!mailM.classList.contains('show'))openMail();
  ltrTo=id?{id,n:nameOf(id)}:{id:''};ltrSent=null;mailOpenI=null;if(id)ltrMine(id);renderMail();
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
function ltrStk(word,on,cls){const b=document.createElement('button');b.type='button';b.className='ltrstk'+(cls?' '+cls:'');b.setAttribute('aria-label',word);
  const i=document.createElement('img');i.alt='';i.src=hudSticker(LTR_STK);const w=document.createElement('b');w.textContent=word;b.append(i,w);b.onclick=on;return b;}
function ltrRender(body){
  document.getElementById('mailTabs').style.display='none';
  const back=()=>{const b=document.createElement('button');b.type='button';b.className='mlback';b.textContent=visiting?'Album':'All letters';
    b.onclick=()=>{ltrTo=null;ltrSent=null;renderMail();};return b;};
  if(!ltrTo.id){   /* who to: an addressed envelope for each friend */
    document.getElementById('mailT').textContent='Write to';
    const fr=ltrFriends(),list=document.createElement('div');list.className='mltl';
    if(!fr.length){const p=document.createElement('p');p.className='stillsub';p.textContent='No friends yet.';body.append(p,back());return;}
    fr.forEach(f=>{const b=document.createElement('button');b.type='button';b.className='mlt';b.setAttribute('aria-label','Write to '+f.n);
      const tt=document.createElement('span');tt.className='mt';tt.textContent=f.n;b.append(mailEnvCanvas({k:'f',f:'letter'},false),tt);
      b.onclick=()=>ltrWrite(f.id);list.appendChild(b);});
    body.append(list,back());return;}
  document.getElementById('mailT').textContent='To '+ltrTo.n;
  const v=document.createElement('div');v.className='mlv ltrw';
  if(ltrSent){v.classList.add('ltrdone');v.append(mailEnvCanvas({k:'f',f:'letter'},false));const p=document.createElement('p');p.textContent='Sent to '+ltrTo.n+'!';v.appendChild(p);body.append(v,back());return;}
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
/* at home: look for letters now and then */
function ltrLook(){
  if(SOLO||visiting||!myId||!window.__letter||scene!=='garden')return;
  const now=performance.now();if(ltrAt&&now-ltrAt<60000)return;ltrAt=now;
  window.__letter.list(myId).then(rows=>{if(visiting)return;const fr=(home&&home.fr)||[],out=[];
    rows.forEach(r=>{if(fr.includes(r.by)&&!isBlocked(r.by))r.l.forEach(e=>out.push({by:r.by,n:r.n,t:e.t,at:e.at}));});
    ltrAll=out;if(mailM.classList.contains('show')&&!ltrTo&&mailOpenI==null)renderMail();}).catch(()=>{});}
window.__ltrWrite=id=>ltrWrite(id||'');
window.__ltrDbg=()=>({all:ltrAll.map(e=>({by:e.by,t:e.t})),to:ltrTo&&ltrTo.id,sent:!!ltrSent});   /* the tests */
