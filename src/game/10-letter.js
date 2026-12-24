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
let ltrAll=[],ltrAt=0,ltrTo=null,ltrSent=null;const ltrMineRow={};
const ltrCan=id=>!SOLO&&!!window.__letter&&hrtIsFriend(id)&&!isBlocked(id);
const ltrFriends=()=>((home&&home.fr)||[]).filter(ltrCan).map(id=>({id,n:nameOf(id)})).sort((a,b)=>a.n.localeCompare(b.n));
function ltrMine(id){if(!ltrMineRow[id]){const r=ltrMineRow[id]={n:'',l:[]};
    r.ready=window.__letter.mine(id).then(d=>{if(!d)return;const at=new Set(r.l.map(e=>e.at));d.l.forEach(e=>{if(!at.has(e.at))r.l.push(e);});r.l.sort((a,b)=>a.at-b.at);}).catch(()=>{});}
  return ltrMineRow[id];}
function ltrToday(id){const d0=new Date();d0.setHours(0,0,0,0);return ltrMine(id).l.filter(e=>e.at>=+d0).length;}
/* open the mailbox on the writing paper: id = a friend, or '' for "who to?" */
function ltrWrite(id,m){if(id&&!ltrCan(id))return;if(!mailM.classList.contains('show'))openMail();
  m=m==='p'||m==='v'?m:'l';if(m==='p'&&(!skStrokes||!ltrTo||ltrTo.id!==id))skStrokes=[];
  ltrTo=id?{id,n:nameOf(id),m}:{id:'',m};ltrSent=null;mailOpenI=null;if(id)ltrMine(id);renderMail();
  if(id)setTimeout(()=>{const ta=document.getElementById('ltrTxt');if(ta&&!ta.disabled&&!matchMedia('(pointer:coarse)').matches)ta.focus();},50);}
/* the envelope with a heart: the "Write" sticker and the stamp of a letter */
const LTR_STK=P=>{P(1,4,14,10,'#fffdf7');P(1,13,14,1,'#e6d0a8');for(let i=0;i<6;i++){P(1+i,4+i,1,1,'#d9c4a3');P(14-i,4+i,1,1,'#d9c4a3');}
  P(6,8,2,1,'#e8506c');P(9,8,2,1,'#e8506c');P(6,9,5,1,'#e8506c');P(7,10,3,1,'#e8506c');P(8,11,1,1,'#e8506c');P(6,8,1,1,'#ff8fa6');};
/* the "Write" tile in the mailbox: a sheet with blue ink lines and a fountain pen (Sisi, 16 Dec 2026: "beim Briefe schreiben
   auf Lamy zurückgreifen": a plain fountain pen in royal-blue ink, no brand name or logo), as big as the envelopes (38 x 32) */
function ltrPadCanvas(){const c=document.createElement('canvas');c.width=38;c.height=32;const keep=X;X=c.getContext('2d');
  try{const ink='#2a2430',blue='#1f3fa8';R(8,3,20,27,ink);R(9,4,18,25,'#fffdf7');for(let y=9;y<27;y+=4)R(11,y,14,1,'#e6d0a8');
    R(11,7,5,1,blue);R(17,7,3,1,blue);R(11,11,7,1,blue);R(19,11,4,1,blue);R(11,15,4,1,blue);R(16,15,5,1,blue);R(11,19,3,1,blue);
    for(let i=0;i<11;i++){const x=31-i,y=7+i;R(x-1,y-1,4,4,ink);}
    for(let i=0;i<11;i++){const x=31-i,y=7+i;R(x,y,2,2,i<1?'#221a42':i<7?blue:i<8?'#cfd6da':'#2d2d35');if(i>=1&&i<7)R(x+1,y,1,1,'#6fa6e3');}
    R(20,18,2,1,'#cfd6da');R(19,19,2,2,'#cfd6da');R(18,20,2,2,'#cfd6da');R(19,20,1,1,'#9f9ca2');R(17,21,2,1,ink);R(17,22,1,1,ink);R(16,22,1,1,blue);R(15,22,1,1,blue);}finally{X=keep;}
  pxCanvas(c);c.className='env2';return c;}
/* the "Draw" tile: coloured pencils in a green tin (Sisi, 16 Dec 2026: "beim Malen auf Faber-Castell": the classic
   coloured-pencil set, no brand name or logo) (38 x 32 like the envelopes) */
function ltrArtCanvas(){const c=document.createElement('canvas');c.width=38;c.height=32;const keep=X;X=c.getContext('2d');
  try{const ink='#2a2430';[[12,6,'#d9483b'],[16,3,'#ffd23f'],[20,5,'#1f3fa8'],[24,8,'#84bc52']].forEach(([x,t,col])=>{
      R(x,t,2,1,ink);R(x-1,t+1,4,20,ink);R(x,t+1,2,1,col);R(x,t+2,2,2,'#dab78c');R(x,t+4,2,17,col);R(x,t+4,1,17,shade(col,.3));});
    R(9,17,20,13,ink);R(10,18,18,11,'#2f7a3a');R(10,18,18,1,'#4f9e43');R(10,22,18,1,'#ffd23f');R(10,28,18,1,'#1f5a2e');}finally{X=keep;}
  pxCanvas(c);c.className='env2';return c;}
const LTR_PIC_STK=P=>{[[3,'#d9483b',2],[7,'#ffd23f',0],[11,'#1f3fa8',1]].forEach(([x,col,t])=>{P(x,t,2,1,col);P(x,t+1,2,2,'#dab78c');P(x,t+3,2,12-t,col);});};   /* three coloured pencils */
/* a picture as a canvas, one pixel per cell */
function ltrPicCanvas(p){const c=document.createElement('canvas');c.width=c.height=LTR_N;const x=c.getContext('2d');
  for(let i=0;i<LTR_N*LTR_N;i++){x.fillStyle=LTR_PAL[parseInt(p[i],16)||0];x.fillRect(i%LTR_N,Math.floor(i/LTR_N),1,1);}c.className='ltrpic';return c;}
/* drawing with coloured pencils, not pixels (Sisi, 16 Dec 2026: "das Malen bitte nicht im Pixel-Stil", "auf Faber-Castell"):
   a 480 x 480 sheet, soft grainy pencil strokes on paper tooth. Stored as strokes (entry d): strokes joined by '.', each a
   pencil (0-b in SK_PAL, e = rubber) and points of 2 + 2 base64 characters; at most SK_MAX characters. The grain and every
   dot come from seeded randoms, so the friend sees exactly the same picture. Old 24 x 24 pictures (entry p) still show. */
const SK_N=480,SK_MAX=12000,SK_STEP=4,SK_B64='ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789-_';
const SK_PAL=['#ffd23f','#f2a03a','#d9483b','#f4a7b9','#6a3aa0','#1f3fa8','#6fa6e3','#84bc52','#2f7a3a','#eab892','#8a5a36','#2a2430'];
const SK_NAMES=['Yellow','Orange','Red','Pink','Violet','Blue','Sky','Green','Leaf','Sand','Brown','Black'];
let skStrokes=null,skCol=11;
function skRand(a){a=a>>>0;return()=>{a=(a+0x6D2B79F5)>>>0;let t=a;t=Math.imul(t^(t>>>15),t|1);t^=t+Math.imul(t^(t>>>7),t|61);return((t^(t>>>14))>>>0)/4294967296;};}
let skGr=null;
function skGrain(){if(skGr)return skGr;const N=SK_N,r=skRand(2027),a=new Float32Array(N*N),g=new Float32Array(N*N);for(let i=0;i<N*N;i++)a[i]=r();
  for(let y=0;y<N;y++)for(let x=0;x<N;x++){const i=y*N+x,l=x?a[i-1]:a[i],u=y?a[i-N]:a[i];g[i]=a[i]*.55+l*.3+u*.15;}return skGr=g;}
const skEnc=n=>SK_B64[n>>6&63]+SK_B64[n&63],skDec=(s,i)=>SK_B64.indexOf(s[i])*64+SK_B64.indexOf(s[i+1]);
const skCode=st=>st.map(s=>s.c+s.p.map(([x,y])=>skEnc(x)+skEnc(y)).join('')).join('.');
function skParse(d){const out=[];String(d||'').split('.').forEach(t=>{const c=t[0];if(!/^[0-9a-be]$/.test(c||''))return;const p=[];
    for(let i=1;i+3<t.length;i+=4){const x=skDec(t,i),y=skDec(t,i+2);if(x>=0&&y>=0&&x<SK_N&&y<SK_N)p.push([x,y]);}if(p.length)out.push({c,p});});return out;}
/* one piece of a stroke: grainy dots along the line, or the rubber taking pencil off */
function skSeg(x,s,k,a,b){
  if(s.c==='e'){x.save();x.globalCompositeOperation='destination-out';x.lineCap='round';x.lineWidth=20;x.beginPath();x.moveTo(a[0],a[1]);x.lineTo(b[0]+.01,b[1]);x.stroke();x.restore();return;}
  const G=skGrain(),N=SK_N,r=s.r||(s.r=skRand(k*7919+parseInt(s.c,16)*131+1)),d=Math.hypot(b[0]-a[0],b[1]-a[1]),n=Math.max(1,Math.ceil(d/.6));
  x.fillStyle=SK_PAL[parseInt(s.c,16)];
  for(let i=0;i<n;i++){const t=i/n,px=a[0]+(b[0]-a[0])*t,py=a[1]+(b[1]-a[1])*t;
    for(let j=0;j<12;j++){const X0=Math.floor(px+(r()+r()+r()-1.5)*3.4),Y0=Math.floor(py+(r()+r()+r()-1.5)*3.4),v=r();
      if(X0<0||Y0<0||X0>=N||Y0>=N||G[Y0*N+X0]>.58+v*.25)continue;x.globalAlpha=.3+v*.35;x.fillRect(X0,Y0,v>.8?2:1,1);}}
  x.globalAlpha=1;}
function skStroke(x,s,k){s.r=null;skSeg(x,s,k,s.p[0],s.p[0]);for(let i=1;i<s.p.length;i++)skSeg(x,s,k,s.p[i-1],s.p[i]);}
function skPaint(x,st){x.clearRect(0,0,SK_N,SK_N);st.forEach((s,k)=>skStroke(x,s,k));}
/* a drawing as a canvas (the mailbox and "Sent") */
function ltrSketch(d){const c=document.createElement('canvas');c.width=c.height=SK_N;c.className='ltrpic ltrsk';c.setAttribute('role','img');c.setAttribute('aria-label','A drawing');skPaint(c.getContext('2d'),skParse(d));return c;}
function ltrPad(){const c=document.createElement('canvas');c.width=c.height=SK_N;c.className='ltrpic ltrsk ltrpad';c.setAttribute('aria-label','Your picture');const x=c.getContext('2d');
  if(!skStrokes)skStrokes=[];skPaint(x,skStrokes);
  let cur=null;const at=e=>{const r=c.getBoundingClientRect();return[Math.max(0,Math.min(SK_N-1,Math.round((e.clientX-r.left)/r.width*SK_N))),Math.max(0,Math.min(SK_N-1,Math.round((e.clientY-r.top)/r.height*SK_N)))];};
  const room=()=>skCode(skStrokes).length+6<=SK_MAX;
  const full=()=>{c.classList.remove('need');void c.offsetWidth;c.classList.add('need');};
  const add=(q,force)=>{const p=cur.s.p,l=p[p.length-1];if(Math.hypot(q[0]-l[0],q[1]-l[1])<(force?1:SK_STEP))return;
    if(!room()){full();cur=null;return;}p.push(q);skSeg(x,cur.s,cur.k,l,q);};
  c.addEventListener('pointerdown',e=>{e.preventDefault();if(!room()){full();return;}
    const s={c:skCol<0?'e':skCol.toString(16),p:[at(e)]};skStrokes.push(s);cur={s,k:skStrokes.length-1};skSeg(x,s,cur.k,s.p[0],s.p[0]);
    try{c.setPointerCapture(e.pointerId);}catch(err){}try{Sfx.bub(.15);}catch(err){}});
  c.addEventListener('pointermove',e=>{if(!cur)return;(e.getCoalescedEvents?e.getCoalescedEvents():[e]).forEach(q=>{if(cur)add(at(q));});});
  ['pointerup','pointercancel'].forEach(k=>c.addEventListener(k,e=>{if(cur&&k==='pointerup')add(at(e),true);cur=null;}));
  c.__undo=()=>{if(!skStrokes.length)return;skStrokes.pop();skPaint(x,skStrokes);};
  return c;}
/* the pencils: a 6 x 20 pixel sticker each, the chosen one stands up */
function skPencil(col){const c=document.createElement('canvas');c.width=6;c.height=20;const x=c.getContext('2d'),P=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h);},ink='#2a2430';
  P(2,0,2,1,ink);P(1,1,4,2,ink);P(0,3,6,17,ink);P(2,1,2,1,col);P(2,2,2,1,'#dab78c');P(1,3,4,2,'#dab78c');P(1,5,4,14,col);P(2,5,1,14,shade(col,.35));P(1,17,4,1,shade(col,-.25));return c;}
function skRubber(){const c=document.createElement('canvas');c.width=6;c.height=20;const x=c.getContext('2d'),P=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h);};
  P(0,7,6,13,'#2a2430');P(1,8,4,6,'#f4a7b9');P(1,8,1,6,'#eba3bb');P(1,14,4,5,'#6fa6e3');P(2,14,1,5,'#9fc4ef');return c;}
function ltrSwatches(){const row=document.createElement('div');row.className='ltrsws';
  const pick=(b,i)=>{skCol=i;row.querySelectorAll('.ltrsw').forEach(q=>q.classList.toggle('on',q===b));};
  SK_PAL.forEach((col,i)=>{const b=document.createElement('button');b.type='button';b.className='ltrsw'+(i===skCol?' on':'');b.setAttribute('aria-label',SK_NAMES[i]);
    b.appendChild(skPencil(col));b.onclick=()=>{pick(b,i);try{Sfx.bub(.1);}catch(err){}};row.appendChild(b);});
  const rb=document.createElement('button');rb.type='button';rb.className='ltrsw ltrrub'+(skCol<0?' on':'');rb.setAttribute('aria-label','Rubber');rb.appendChild(skRubber());rb.onclick=()=>pick(rb,-1);row.appendChild(rb);
  return row;}
/* a voucher for something together in real life (Sisi, 15 Dec 2026: "ein Erlebnis schenken", "real life Erlebnis"):
   no money, nothing booked; the friend taps "Yes!" and you get that answer as a letter (their row, entry {y,g}) */
const LTR_V=[
  {k:'coffee',w:'Coffee',n:'Coffee together',a:P=>{P(3,5,9,7,'#fffdf7');P(12,6,2,4,'#fffdf7');P(4,5,7,2,'#8a5a36');P(5,5,3,1,'#c9925e');P(1,12,14,2,'#d9c4a3');P(6,8,3,2,'#ff8fa6');}},
  {k:'walk',w:'Walk',n:'A walk together',a:P=>{P(3,7,5,5,'#e8443a');P(3,10,10,3,'#e8443a');P(3,13,11,1,'#fffdf7');P(5,8,1,1,'#fffdf7');P(5,10,3,1,'#fffdf7');P(10,11,3,1,'#c9384e');}},
  {k:'picnic',w:'Picnic',n:'A picnic',a:P=>{P(4,4,8,1,'#8a5a36');P(4,4,1,4,'#8a5a36');P(11,4,1,4,'#8a5a36');P(3,8,10,6,'#c9925e');P(3,8,10,2,'#e8443a');P(5,8,2,2,'#fffdf7');P(9,8,2,2,'#fffdf7');P(4,12,8,1,'#8a5a36');}},
  {k:'movie',w:'Movie',n:'Movie night',a:P=>{P(4,7,8,7,'#e8443a');P(6,7,1,7,'#fffdf7');P(9,7,1,7,'#fffdf7');P(4,4,8,3,'#fffdf7');P(5,3,2,1,'#fffdf7');P(9,3,2,1,'#fffdf7');P(6,5,1,1,'#ffd23f');P(10,4,1,1,'#ffd23f');}},
  {k:'cook',w:'Cook',n:'Cooking together',a:P=>{P(3,7,10,6,'#9fc4ef');P(4,5,8,2,'#5b9bd5');P(7,4,2,1,'#2a2430');P(1,8,2,1,'#5b9bd5');P(13,8,2,1,'#5b9bd5');P(3,12,10,1,'#5b9bd5');P(6,9,4,1,'#fffdf7');}},
  {k:'icecream',w:'Ice cream',n:'Ice cream date',a:P=>{P(6,9,4,3,'#e6b17e');P(7,12,2,2,'#e6b17e');P(5,4,6,5,'#ff8fa6');P(6,3,4,1,'#ff8fa6');P(7,2,2,1,'#e8443a');P(6,5,1,1,'#fffdf7');}},
];
const ltrV=k=>LTR_V.find(v=>v.k===k);
const LTR_V_STK=P=>{P(1,4,14,8,'#ffd23f');P(1,4,14,1,'#f2a03a');P(1,11,14,1,'#f2a03a');P(5,4,1,8,'#fffdf7');for(let y=5;y<11;y+=2)P(5,y,1,1,'#f2a03a');P(9,6,2,1,'#e8506c');P(12,6,2,1,'#e8506c');P(9,7,5,1,'#e8506c');P(10,8,3,1,'#e8506c');P(11,9,1,1,'#e8506c');};
/* the coupon: a dashed paper ticket with the big sticker, what it is, for whom and the note */
function ltrCoupon(g,line1,note){const v=ltrV(g),c=document.createElement('div');c.className='ltrcp';
  const i=document.createElement('img');i.alt='';i.src=hudSticker(v?v.a:LTR_V_STK);const h=document.createElement('div');h.className='ltrcph';h.textContent=v?v.n:'Voucher';
  const f=document.createElement('div');f.className='ltrcpf';f.textContent=line1;c.append(i,h,f);
  if(note){const n=document.createElement('div');n.className='ltrcpn';n.textContent=cleanText(note);c.appendChild(n);}return c;}
/* the "Voucher" tile: a yellow ticket with a heart (38 x 32) */
function ltrVCanvas(){const c=document.createElement('canvas');c.width=38;c.height=32;const keep=X;X=c.getContext('2d');
  try{R(3,9,32,16,'#2a2430');R(4,10,30,14,'#ffd23f');R(4,10,30,1,'#fff0a8');R(4,23,30,1,'#f2a03a');R(2,15,3,4,'#fffdf7');R(33,15,3,4,'#fffdf7');R(2,15,1,4,'#2a2430');R(35,15,1,4,'#2a2430');
    for(let y=11;y<23;y+=2)R(12,y,1,1,'#f2a03a');R(18,13,3,2,'#e8506c');R(23,13,3,2,'#e8506c');R(18,15,8,2,'#e8506c');R(19,17,6,1,'#e8506c');R(20,18,4,1,'#e8506c');R(21,19,2,1,'#e8506c');R(19,14,1,1,'#ff8fa6');}finally{X=keep;}
  pxCanvas(c);c.className='env2';return c;}
function ltrStk(word,on,cls,art){const b=document.createElement('button');b.type='button';b.className='ltrstk'+(cls?' '+cls:'');b.setAttribute('aria-label',word);
  const i=document.createElement('img');i.alt='';i.src=hudSticker(art||LTR_STK);const w=document.createElement('b');w.textContent=word;b.append(i,w);b.onclick=on;return b;}
function ltrRender(body){
  const back=()=>{if(visiting)return '';   /* at a friend's there is no list to go back to: the × closes */
    const b=document.createElement('button');b.type='button';b.className='mlback';b.textContent='All letters';
    b.onclick=()=>{ltrTo=null;ltrSent=null;renderMail();};return b;};
  if(!ltrTo.id){   /* who to: an addressed envelope for each friend */
    document.getElementById('mailT').textContent=ltrTo.m==='p'?'Draw for':ltrTo.m==='v'?'Voucher for':'Write to';
    const fr=ltrFriends(),list=document.createElement('div');list.className='mltl';
    if(!fr.length){const p=document.createElement('p');p.className='stillsub';p.textContent='No friends yet.';body.append(p,back());return;}
    fr.forEach(f=>{const b=document.createElement('button');b.type='button';b.className='mlt';b.setAttribute('aria-label','Write to '+f.n);
      const tt=document.createElement('span');tt.className='mt';tt.textContent=f.n;b.append(mailEnvCanvas({k:'f',f:'letter'},false),tt);
      b.onclick=()=>ltrWrite(f.id,ltrTo.m);list.appendChild(b);});
    body.append(list,back());return;}
  document.getElementById('mailT').textContent='To '+ltrTo.n;
  const v=document.createElement('div');v.className='mlv ltrw';
  if(ltrSent){v.classList.add('ltrdone');v.append(ltrSent.d?ltrSketch(ltrSent.d):ltrSent.p?ltrPicCanvas(ltrSent.p):ltrSent.g?ltrCoupon(ltrSent.g,'for '+ltrTo.n,ltrSent.t):mailEnvCanvas({k:'f',f:'letter'},false));const p=document.createElement('p');p.textContent='Sent to '+ltrTo.n+'!';v.appendChild(p);body.append(v,back());return;}
  if(ltrTo.m==='v'){const full=ltrToday(ltrTo.id)>=LTR_DAY;
    if(full){const p=document.createElement('p');p.className='stillsub';p.textContent='Three today. More tomorrow.';body.append(p,back());return;}
    if(!ltrTo.g){const grid=document.createElement('div');grid.className='ltrvg';
      LTR_V.forEach(o=>grid.appendChild(ltrStk(o.w,()=>{ltrTo.g=o.k;renderMail();},'',o.a)));body.append(grid,back());return;}
    v.classList.add('ltrvw');v.appendChild(ltrCoupon(ltrTo.g,'for '+ltrTo.n,''));
    const inp=document.createElement('input');inp.id='ltrNote';inp.type='text';inp.maxLength=60;inp.placeholder='When? Where?';inp.setAttribute('aria-label','A note');v.appendChild(inp);
    const f2=document.createElement('div');f2.className='ltrfoot';const other=document.createElement('button');other.type='button';other.className='mlback ltrrep';other.textContent='Other';other.onclick=()=>{ltrTo.g='';renderMail();};
    f2.append(other,ltrStk('Send',()=>ltrSendV(inp)));body.append(v,f2,back());return;}
  if(ltrTo.m==='p'){const full=ltrToday(ltrTo.id)>=LTR_DAY,f2=document.createElement('div');f2.className='ltrfoot';
    if(full){const p=document.createElement('p');p.className='stillsub';p.textContent='Three today. More tomorrow.';body.append(p,back());return;}
    v.classList.add('ltrd');const pad=ltrPad();v.append(pad,ltrSwatches());
    const un=document.createElement('button');un.type='button';un.className='mlback ltrrep';un.textContent='Undo';un.onclick=()=>pad.__undo();
    f2.append(un,ltrStk('Send',()=>ltrSendPic()));body.append(v,f2,back());return;}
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
  const r=ltrMine(to.id);await r.ready;const e={t,at:Date.now()},o={n:((me()&&me().name)||'Friend').slice(0,14),l:r.l.concat(e).slice(-5)};
  const ok=await window.__letter.save(to.id,o);ltrBusy=0;
  if(!ok){ta.classList.remove('need');void ta.offsetWidth;ta.classList.add('need');return;}
  r.l=o.l;r.n=o.n;hrtAdd(to.id,'letter');try{Sfx.paper();Sfx.bub(.5);buzz('double');}catch(err){}
  if(ltrTo===to){ltrSent=e;renderMail();}}
async function ltrSendPic(){const to=ltrTo;if(!to||!to.id||!ltrCan(to.id)||Date.now()-ltrBusy<3000||!skStrokes)return;
  const pad=document.querySelector('#mailM .ltrpad'),d=skCode(skStrokes);
  if(!skStrokes.some(s=>s.c!=='e')){if(pad){pad.classList.remove('need');void pad.offsetWidth;pad.classList.add('need');}return;}
  if(ltrToday(to.id)>=LTR_DAY)return;ltrBusy=Date.now();
  const r=ltrMine(to.id);await r.ready;const e={d,at:Date.now()},o={n:((me()&&me().name)||'Friend').slice(0,14),l:r.l.concat(e).slice(-5)};
  const ok=await window.__letter.save(to.id,o);ltrBusy=0;
  if(!ok){if(pad){pad.classList.remove('need');void pad.offsetWidth;pad.classList.add('need');}return;}
  r.l=o.l;r.n=o.n;skStrokes=null;hrtAdd(to.id,'letter');try{Sfx.paper();Sfx.bub(.5);buzz('double');}catch(err){}
  if(ltrTo===to){ltrSent=e;renderMail();}}
async function ltrSendV(inp){const to=ltrTo;if(!to||!to.id||!to.g||!ltrCan(to.id)||Date.now()-ltrBusy<3000||ltrToday(to.id)>=LTR_DAY)return;ltrBusy=Date.now();
  const r=ltrMine(to.id);await r.ready;const e={g:to.g,t:cleanText(inp.value.replace(/\s+/g,' ').trim().slice(0,60)),at:Date.now()},o={n:((me()&&me().name)||'Friend').slice(0,14),l:r.l.concat(e).slice(-5)};
  const ok=await window.__letter.save(to.id,o);ltrBusy=0;if(!ok)return;
  r.l=o.l;r.n=o.n;hrtAdd(to.id,'letter');try{Sfx.paper();Sfx.bub(.5);buzz('double');}catch(err){}
  if(ltrTo===to){ltrSent=e;renderMail();}}
/* "Yes!" on a voucher: an answer in my own row to them (not counted in the three a day) */
const ltrSaidYes=(by,at)=>ltrMine(by).l.some(e=>e.y===at);
async function ltrYes(L){if(!ltrCan(L.by))return;const r=ltrMine(L.by);await r.ready;if(ltrSaidYes(L.by,L.t))return;const e={y:L.t,g:L.g,at:Date.now()},o={n:((me()&&me().name)||'Friend').slice(0,14),l:r.l.concat(e).slice(-5)};
  if(!await window.__letter.save(L.by,o))return;r.l=o.l;r.n=o.n;heartBurst(av.x,av.y,8);try{Sfx.yay(.5);buzz('win');}catch(err){}renderMail();}
/* at home: look for letters now and then */
function ltrLook(){
  if(SOLO||visiting||!myId||!window.__letter||scene!=='garden')return;
  const now=performance.now();if(ltrAt&&now-ltrAt<60000)return;ltrAt=now;
  window.__letter.list(myId).then(rows=>{if(visiting)return;const fr=(home&&home.fr)||[],out=[];
    rows.forEach(r=>{if(fr.includes(r.by)&&!isBlocked(r.by))r.l.forEach(e=>out.push({by:r.by,n:r.n,t:e.t||'',p:e.p||'',d:e.d||'',g:e.g||'',y:e.y||0,at:e.at}));});
    ltrAll=out;if(mailM.classList.contains('show')&&!ltrTo&&mailOpenI==null)renderMail();}).catch(()=>{});}
window.__ltrWrite=(id,m)=>ltrWrite(id||'',m);window.__ltrSketch=()=>skStrokes&&skCode(skStrokes);
window.__ltrDbg=()=>({all:ltrAll.map(e=>({by:e.by,t:e.t})),to:ltrTo&&ltrTo.id,sent:!!ltrSent});   /* the tests */
