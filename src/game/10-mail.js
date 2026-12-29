/* ================= the look of your mailbox (Sisi, 26 Dec 2026: "Mailbox schöner", her yes to the picture) =================
   Your own mailbox opens as the big mailbox itself, in the colours of your garden's style: envelopes with the sender's face
   as a stamp, the newest on top, new ones with a red heart seal. A tap on a new one breaks the seal and the letter slides
   out (mbFly); one you read before opens at once. The letter is one sheet of lined paper with Reply and Love under it,
   Report behind three small dots. What the letters are and which are read: 10-zoo.js; writing and sending: 10-letter.js.
   One art pixel = MB_Q CSS pixels, everywhere in here. */
const MB_EW=86,MB_EH=56,MB_BW=125,MB_BH=196,MB_FN="'Ink','Pixelify Sans',cursive";
let mbQ=3,mbScroll=0,mbAnim=null;
const mbCol={cream:['#f6ead2','#fffdf7','#d9c4a3'],rose:['#f4a7b9','#f7d3b5','#c96f6f'],mint:['#a8e0da','#eef3f2','#52a3b4'],sky:['#9fc4ef','#eef3f2','#7a90c2']};
const mbHash=s=>{let h=7;for(const c of String(s||''))h=(h*31+c.charCodeAt(0))>>>0;return h;};
function mbSize(){mbQ=innerWidth>=375&&innerHeight>=600?3:2;mailM.style.setProperty('--mq',mbQ+'px');}
/* a small canvas and its brush, shown mbQ times as big */
function mbCv(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;c.style.width=w*mbQ+'px';c.style.height=h*mbQ+'px';return c;}
const mbPen=c=>{const x=c.getContext('2d');return(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(Math.round(a),Math.round(b),Math.round(w),Math.round(h));};};
const MB_HEART=['.##.##.','#######','#######','.#####.','..###..','...#...'];
function mbHeart(P,a,b,c,l){MB_HEART.forEach((r,j)=>{for(let i=0;i<7;i++)if(r[i]==='#')P(a+i,b+j,1,1,c);});if(l){P(a+1,b+1,2,1,l);P(a+1,b+2,1,1,l);}}
/* the wax seal; br = how far its two halves have come apart, fall = how far they fell */
function mbSeal(P,cx,cy,br,fall){const rows=[3,5,6,7,7,7,7,7,7,6,5,3],jg=[0,1,0,-1,0,1,1,0,-1,0,1,0];
  [-1,1].forEach(s=>rows.forEach((w,j)=>{const g=br?jg[j]:0,l=s<0?cx-w:cx+g,r=s<0?cx+g:cx+w,o=s*br,y=cy-6+j+(fall||0);P(l+o,y,r-l,1,'#2a2430');
    if(j&&j<11)P(l+o+(s<0?1:0),y,r-l-1,1,j<3?'#e8506c':'#d9483b');}));
  if(!br){mbHeart(P,cx-4,cy-3,'#f4a7b9');P(cx-3,cy-2,1,1,'#fffdf7');}}
/* the stamp: who wrote, their own face; the welcome letter a tulip */
function mbStamp(c,a,b,look,col){const P=mbPen(c),n=17;P(a,b,n,n,'#fffdf7');
  for(let i=1;i<n;i+=2){P(a+i,b,1,1,'#d9c4a3');P(a+i,b+n-1,1,1,'#d9c4a3');P(a,b+i,1,1,'#d9c4a3');P(a+n-1,b+i,1,1,'#d9c4a3');}
  P(a+2,b+2,n-4,n-4,look?col||'#f4a7b9':'#b8e0a8');
  if(!look){P(a+8,b+9,1,5,'#3c8a3a');P(a+6,b+10,1,2,'#4f9e43');P(a+7,b+11,1,2,'#4f9e43');P(a+10,b+10,1,2,'#4f9e43');P(a+9,b+11,1,2,'#4f9e43');P(a+6,b+5,5,3,'#e8506c');P(a+6,b+4,1,1,'#e8506c');P(a+8,b+4,1,1,'#e8506c');P(a+10,b+4,1,1,'#e8506c');P(a+7,b+8,3,1,'#c96f6f');return;}
  const v=document.createElement('canvas');v.width=20;v.height=34;const keep=X,x=v.getContext('2d',{willReadFrequently:true});try{X=x;drawAvatar(X,10,32,look,{shadow:false,t:0});}catch(e){}finally{X=keep;}
  const d=x.getImageData(0,0,20,34).data;let top=0;while(top<20&&!d.subarray(top*80,top*80+80).some((q,i)=>i%4===3&&q>40))top++;
  c.getContext('2d').drawImage(v,4,top,13,12,a+2,b+3,13,12);}
const mbLook=id=>{const g=id&&gardensList.find(x=>x.id===id);return g&&g.data&&g.data.look||null;};
/* a small sign for what is no letter: a drop, a parcel, a heart */
function mbKind(P,f,a,b){
  if(f==='water'){P(a+3,b,1,2,'#4b9bd6');P(a+2,b+2,3,1,'#4b9bd6');P(a+1,b+3,5,3,'#4b9bd6');P(a+2,b+6,3,1,'#4b9bd6');P(a+2,b+3,1,2,'#fffdf7');}
  else if(f==='flowers'){P(a+2,b,3,7,'#e8506c');P(a,b+2,7,3,'#e8506c');P(a+1,b+1,5,5,'#e8506c');P(a+2,b+2,3,3,'#ffd23f');}
  else if(f==='gift'){P(a,b+2,8,6,'#c99b5c');P(a,b+2,8,1,'#f2d16b');P(a+3,b+2,2,6,'#d9483b');P(a+2,b,1,2,'#d9483b');P(a+5,b,1,2,'#d9483b');}}
const mbTint=m=>m.k==='h'?'mint':m.f==='water'?'sky':m.f==='heart'?'rose':['rose','mint'][mbHash(m.by)%2];
function mbBody(P,a,b,t){const[C,L,D]=mbCol[t],W=MB_EW,H=MB_EH;P(a+1,b,W-2,H,'#2a2430');P(a,b+1,W,H-2,'#2a2430');P(a+1,b+1,W-2,H-2,C);P(a+1,b+H-3,W-2,2,D);}
/* the flap: h rows down (shut) or up (open, its inside shows) */
function mbFlap(P,a,b,h,t){const[C,L,D]=mbCol[t],n=Math.abs(h),s=h<0?-1:1,m=a+43;let pw=42;
  for(let k=0;k<=n;k++){const w=Math.max(1,Math.round(42*(1-k/Math.max(1,n)))),y=b+s*k;P(m-w,y,2*w,1,h<0?D:L);P(m-pw-1,y,pw-w+2,1,'#2a2430');P(m+w-1,y,pw-w+2,1,'#2a2430');pw=w;}
  if(h>0)P(a+1,b,MB_EW-2,1,'#2a2430');}
function mbFolds(P,a,b,t){const D=mbCol[t][2];for(let k=0;k<22;k++){const w=Math.round(k*42/30);P(a+1+w,b+MB_EH-4-k,2,1,D);P(a+MB_EW-3-w,b+MB_EH-4-k,2,1,D);}}
/* new: coloured, shut, a red heart. Opened (Sisi, 28 Dec 2026: "besserer Überblick, welche Briefe ich schon geöffnet habe"): plain cream paper,
   faded ink and the day instead of the heart; the one on top stands open (MB_UP rows more) with its sheet peeking out */
const MB_UP=20;
function mbEnv(m,nw,top){const up=!nw&&top?MB_UP:0,c=mbCv(MB_EW,MB_EH+up),P=mbPen(c),t=nw?mbTint(m):'cream',H=MB_EH+up;
  if(up){mbFlap(P,0,up,1-up,t);P(14,5,58,up,'#2a2430');P(15,6,56,up,'#fffdf7');P(21,11,30,1,'#d9c4a3');P(21,15,42,1,'#d9c4a3');}
  mbBody(P,0,up,t);if(!up)mbFlap(P,0,0,27,t);if(nw&&top)mbSeal(P,43,27,0);
  mbStamp(c,5,H-21,m.k==='h'?null:mbLook(m.by));
  mbKind(P,m.bq?'flowers':m.f,17,H-12);if(nw&&!top)mbHeart(P,MB_EW-14,H-15,'#d9483b','#fffdf7');return c;}
/* a name or line in ink, as big as fits (never cut off) */
let mbM=null;function mbFit(el,text,max,big,small){mbM=mbM||document.createElement('canvas').getContext('2d');let s=big;for(;s>small;s--){mbM.font=s+'px '+MB_FN;if(mbM.measureText(text).width<=max)break;}el.style.fontSize=s+'px';}
/* the mailbox itself, open, seen from the front */
function mbBox(up){const c=mbCv(MB_BW,MB_BH),P=mbPen(c),M=gsty().mail||['#4b9bd6','#7fb2e8','#7a90c2','#2f7590'],[B,BL,BD]=M,ink='#2a2430';
  const arch=(ix,iy,iw,ih,r,col)=>{for(let j=0;j<ih;j++){const q=j<r?Math.round(iw/2*(1-Math.sqrt(1-Math.pow(1-(j+.5)/r,2)))):0;P(ix+q,iy+j,iw-2*q,1,col);}};
  P(49,168,20,27,ink);P(50,168,18,26,'#8a5a36');P(50,168,4,26,'#a06c48');P(64,168,4,26,'#6b4430');
  if(up){P(112,30,5,36,ink);P(113,31,3,34,'#9f9ca2');P(113,24,12,14,ink);P(113,25,11,12,'#d9483b');P(113,25,11,3,'#e8506c');}
  else{P(112,62,5,36,ink);P(113,63,3,34,'#9f9ca2');P(113,90,12,14,ink);P(113,91,11,12,'#d9483b');P(113,91,11,3,'#e8506c');}
  arch(5,4,108,156,38,ink);arch(6,5,106,154,37,BL);arch(8,7,103,152,36,B);arch(11,10,96,150,34,ink);arch(12,11,94,149,33,'#221a42');arch(16,18,86,142,31,'#17132e');
  P(1,158,116,14,ink);P(0,160,118,10,ink);P(2,159,114,12,B);P(2,159,114,3,BL);P(2,169,114,2,BD);P(52,164,14,4,ink);P(53,165,12,2,'#ffd23f');
  [[43,-1],[69,1]].forEach(([a,d])=>{const L=[[0,8,0],[-3,5,-1],[3,6,1],[-6,3,-1],[6,3,1]].map(([i,h,l])=>[a+i*d,h,l*d]);
    [1,0].forEach(k=>L.forEach(([i,h,l],n)=>{for(let j=0;j<h;j++){const q=i+(j>h*.55?l:0);if(k)P(q-1,192-j,4,3,ink);else P(q,193-j,2,1,n%2?'#4f9e43':'#7dc46c');}}));});
  return c;}
const mbMode=k=>{const p=mailM.querySelector('.mailp');p.classList.toggle('mbox',k==='box');p.classList.toggle('mbpaper',k==='paper');};
function mbList(body,L){mbSize();mbMode('box');const nw=m=>m.k==='f'?!mailFrRead(m):!m.r,box=document.createElement('div');box.className='mbbox';box.appendChild(mbBox(L.some(nw)));
  const list=document.createElement('div');list.className='mltl';
  if(!L.length){const p=document.createElement('p');p.className='mbnone';p.textContent='No letters yet.';list.appendChild(p);}
  L=L.filter(nw).concat(L.filter(m=>!nw(m)));   /* new ones on top */
  L.forEach((m,i)=>{const n=nw(m),b=document.createElement('button'),t=document.createElement('span'),name=m.k==='h'?'Welcome':m.n;b.type='button';b.className='mlt'+(n?' new':' read')+(!n&&!i?' up':'');b.style.zIndex=L.length-i;
    b.setAttribute('aria-label',mailTitle(m)+', '+mailDate(m.t)+(n?', new':''));t.className='mt';t.textContent=name;mbFit(t,name,(n?44:30)*mbQ,8*mbQ,3*mbQ);
    b.append(mbEnv(m,n,!i),t);if(!n){const d=document.createElement('span');d.className='mbday';d.textContent=mailDate(m.t).replace(/^[A-Z][a-z]{2},? (?=\d)/,'');b.appendChild(d);}b.onclick=()=>{mbScroll=list.scrollTop;const r=b.getBoundingClientRect(),sh=body.querySelector('.mbbox');mailOpenI=m.i;
      if(!n||matchMedia('(prefers-reduced-motion: reduce)').matches){try{Sfx.paper();}catch(e){}renderMail();}else mbFly(m,r,name,t.style.fontSize,sh);};
    list.appendChild(b);});
  box.appendChild(list);body.appendChild(box);list.scrollTop=mbScroll;}
/* the handwriting font comes with the first letter: measure again once it is there */
function mbFont(){try{if(document.fonts.check('20px Ink'))return;document.fonts.load('20px Ink').then(()=>{if(mailM.classList.contains('show')&&!ltrTo&&!mailOpenI&&!mbAnim)renderMail();}).catch(()=>{});}catch(e){}}
/* × and Escape: from a letter back into the mailbox, from an answer back to its letter, else out */
function mailBack(){if(mbAnim)return mbEnd();if(ltrTo&&ltrTo.back&&!visiting){mailOpenI=ltrSent?null:ltrTo.back;ltrTo=null;ltrSent=null;renderMail();}
  else if(!ltrTo&&mailOpenI!=null){mailOpenI=null;renderMail();}else closeMail();}
/* ---------- a new letter opens: the seal breaks, the mailbox sinks away, the flap goes up, the sheet slides out and unfolds
   into the letter that already lies there, still hidden. A tap skips it. ---------- */
const mbE=(t,a,b)=>{const k=Math.max(0,Math.min(1,(t-a)/(b-a)));return k*k*(3-2*k);};
function mbFly(m,r,name,fs,sh){mbEnd();const q=mbQ,W=Math.ceil(innerWidth/q),H=Math.ceil(innerHeight/q),st=document.createElement('div');st.className='mbstage';
  const c=mbCv(W,H),nm=document.createElement('span');nm.className='mt';nm.textContent=name;nm.style.fontSize=fs;st.append(c,nm);
  /* the mailbox goes along on the stage, without the letter */
  const br=sh.getBoundingClientRect(),old=sh.cloneNode(true),cv=[...sh.querySelectorAll('canvas')];old.querySelectorAll('canvas').forEach((o,i)=>o.getContext('2d').drawImage(cv[i]._src||cv[i],0,0));
  const sc=sh.querySelector('.mltl').scrollTop,ix=[...sh.querySelectorAll('.mlt')].findIndex(b=>b.getBoundingClientRect().top===r.top);old.style.cssText='position:absolute;margin:0;left:'+br.left+'px;top:'+br.top+'px';
  st.prepend(old);mailM.appendChild(st);const ol=old.querySelector('.mltl');ol.scrollTop=sc;if(ol.children[ix])ol.children[ix].style.visibility='hidden';
  renderMail();mailM.classList.add('mbgo');const g=mailM.querySelector('.mailp').getBoundingClientRect(),t0=performance.now();
  const T={x:Math.round(g.left/q),y:Math.round(g.top/q),w:Math.round(g.width/q),h:Math.round(g.height/q)},x0=Math.round(r.left/q),y0=Math.round(r.top/q),x1=Math.round((W-MB_EW)/2),y1=Math.round(H*.62);
  const tint=mbTint(m),face=mbCv(17,17),P=mbPen(c),X2=c.getContext('2d');mbStamp(face,0,0,m.k==='h'?null:mbLook(m.by));const A=mbAnim={st,raf:0,s:0};
  const paper=(a,b,w,h)=>{P(a+1,b,w-2,h,'#2a2430');P(a,b+1,w,h-2,'#2a2430');P(a+1,b+1,w-2,h-2,'#fffdf7');for(let y=b+12;y<b+h-6;y+=12)P(a+8,y,w-16,1,'#f6ead2');};
  const draw=()=>{if(mbAnim!==A)return;const t=(performance.now()-t0)/1000;X2.clearRect(0,0,W,H);
    if(A.s<1){A.s=1;try{Sfx.bub(.2);buzz('double');}catch(e){}}if(A.s<2&&t>1.05){A.s=2;try{Sfx.paper();}catch(e){}}
    const go=mbE(t,.3,.8),op=mbE(t,.8,1.1),up=mbE(t,1.05,1.55),un=mbE(t,1.55,1.95),x=Math.round(x0+(x1-x0)*go),y=Math.round(y0+(y1-y0)*go+un*(H-y1+32)),f=Math.round(27-54*op);
    old.style.transform='translateY('+Math.round(go*(H-br.top/q+4))*q+'px)';
    if(f<0)mbFlap(P,x,y,f,tint);
    if(un<=0&&up>0)paper(x+13,Math.round(y+4-up*50),60,58);
    mbBody(P,x,y,tint);if(f<0)mbFolds(P,x,y,tint);else mbFlap(P,x,y,f,tint);
    X2.drawImage(face._src||face,x+5,y+MB_EH-21);nm.style.transform='translate('+(x+27)*q+'px,'+(y+MB_EH-21)*q+'px)';
    if(t<.75)mbSeal(P,x+43,y+27,Math.round(1+mbE(t,0,.25)*5),Math.round(Math.pow(Math.max(0,t-.15),2)*230));
    if(un>0){const a=x1+13,b=y1-46;paper(Math.round(a+(T.x-a)*un),Math.round(b+(T.y-b)*un),Math.round(60+(T.w-60)*un),Math.round(58+(T.h-58)*un));}
    if(t>1.05)[[14,0],[50,6],[84,2],[32,10]].forEach(([i,o],n)=>{const k=t-1.05;if(k<.9)mbHeart(P,x1+i+Math.round(Math.sin(t*5+n)*2),y1-16-o-Math.round(k*46),n%2?'#f4a7b9':'#e8506c','#fffdf7');});
    if(t>=1.95)return mbEnd();A.raf=requestAnimationFrame(draw);};
  st.addEventListener('pointerdown',e=>{e.stopPropagation();});st.addEventListener('click',e=>{e.stopPropagation();mbEnd();});draw();}
function mbEnd(){const A=mbAnim;if(!A)return;mbAnim=null;cancelAnimationFrame(A.raf);A.st.remove();mailM.classList.remove('mbgo');}
/* ---------- the letter ---------- */
const MB_PEN=P=>{for(let i=0;i<8;i++){P(13-i,1+i,2,2,i<5?'#1f3fa8':i<6?'#cfd6da':'#2a2430');if(i&&i<5)P(13-i,1+i,1,1,'#6fa6e3');}P(4,10,2,2,'#cfd6da');P(3,12,1,1,'#2a2430');P(1,14,10,1,'#6fa6e3');};
const mbLove=on=>P=>{MB_HEART.forEach((r,j)=>{for(let i=0;i<7;i++)if(r[i]==='#')P(1+i*2,2+j*2,2,2,on?'#e8506c':'#f6ead2');});if(on){P(3,4,3,1,'#f4a7b9');P(3,5,1,2,'#f4a7b9');P(6,12,4,1,'#d9483b');}};
function mbTulip(){const c=mbCv(13,23),P=mbPen(c);P(5,9,1,13,'#3c8a3a');P(6,9,1,13,'#2f7a3a');[[1,13],[2,15],[3,17],[4,19]].forEach(([i,j])=>P(i,j,2,3,'#5c9a3c'));[[9,12],[8,14],[7,16],[6,18]].forEach(([i,j])=>P(i,j,2,3,'#7dc46c'));
  P(2,2,8,6,'#e8506c');P(3,8,6,1,'#c96f6f');P(2,0,2,2,'#e8506c');P(5,0,2,2,'#e8506c');P(8,0,2,2,'#e8506c');P(3,2,2,5,'#f4a7b9');P(9,3,1,5,'#c96f6f');c.className='mbtul';return c;}
function mbLetter(body,L){mbSize();mbMode('paper');const el=(t,c,s)=>{const e=document.createElement(t);if(c)e.className=c;if(s!=null)e.textContent=s;return e;};
  const v=el('div','mlv'),hd=el('div','mbhd'),who=el('div'),face=mbCv(17,17),name=L.k==='h'?'Welcome':L.n,isL=L.k==='f'&&L.f==='letter';mbStamp(face,0,0,L.k==='h'?null:mbLook(L.by));
  who.append(el('div','mh',name),el('div','md',mailDate(L.t)));hd.append(face,who);v.appendChild(hd);
  const words=isL&&!L.pic&&!L.drw&&!L.bq&&!L.g,tx=el('div','mbtx');
  if(words){const s=cleanText(L.txt);if(s.length>70)tx.classList.add('long');tx.append(el('p','','Dear '+((me()&&me().name)||'friend')+','),el('p','',s));}
  else if(L.k==='h'){tx.classList.add('long');mailParas(L).forEach(p=>tx.appendChild(el('p','',p)));}
  else if(L.k==='f'&&!isL)tx.append(el('p','',mailTitle(L)+'.'));
  else tx.classList.add('pic');
  if(L.drw)tx.appendChild(ltrSketch(L.drw));else if(L.bq)tx.appendChild(bqCv(L.bq,mbQ+1));else if(L.pic)tx.appendChild(ltrPicCanvas(L.pic));
  if(L.g&&L.y)tx.appendChild(ltrCoupon(L.g,'said yes!',''));else if(L.g){tx.appendChild(ltrCoupon(L.g,'for you',L.txt));ltrMine(L.by);}
  v.appendChild(tx);const sg=el('div','mbsg');sg.append(el('span','',isL?L.n:''),mbTulip());v.appendChild(sg);
  if(isL){const ft=el('div','ltrfoot mbft'),mo=el('button','mbmore'),rp=el('button','mlback ltrrep','Report'),row=el('div','mbrow');mo.type=rp.type='button';mo.setAttribute('aria-label','More');mo.append(el('i'),el('i'),el('i'));
    rp.hidden=true;mo.onclick=()=>{rp.hidden=!rp.hidden;};
    rp.onclick=()=>{closeMail();openReport({mode:'report',u:L.by,n:L.n,text:L.bq?'(flowers)':L.pic||L.drw?'(a picture)':L.txt,g:L.pic||L.drw?'picture':'letter'});};
    if(ltrCan(L.by)){
      if(L.g&&!L.y){if(ltrSaidYes(L.by,L.t))row.appendChild(el('span','ltryes','You said yes'));else row.appendChild(ltrStk('Yes!',()=>ltrYes(L),'',LTR_V_STK));}
      if(L.bq){const same=bqVase().join()===L.bq.join(),b=ltrStk('Vase',()=>{if(b.disabled)return;b.disabled=true;b.classList.add('pop');bqToVase(L.bq);},'mbvase',BQ_VASE_STK);b.disabled=same;row.appendChild(b);}   /* into the vase in your room */
      row.appendChild(ltrStk('Reply',()=>{ltrWrite(L.by,'l');ltrTo.back=L.i;},'',MB_PEN));
      const on=ltrLoved(L.by,L.t),b=ltrStk('Love',()=>mbLoveTap(L,b),'mblove',mbLove(on));b.setAttribute('aria-pressed',on);row.appendChild(b);
      if(!on)ltrMine(L.by).ready.then(()=>{if(ltrLoved(L.by,L.t))mbLoved(b);});}
    ft.append(mo,rp,row);v.appendChild(ft);}
  body.appendChild(v);}
function mbLoved(b){b.setAttribute('aria-pressed','true');b.querySelector('img').src=hudSticker(mbLove(true));}
async function mbLoveTap(L,b){if(b.getAttribute('aria-pressed')==='true')return;mbLoved(b);b.classList.add('pop');try{Sfx.bub(.4);buzz('double');}catch(e){}
  if(!await ltrLove(L)){b.setAttribute('aria-pressed','false');b.classList.remove('pop');b.querySelector('img').src=hudSticker(mbLove(false));}}
addEventListener('resize',()=>{if(mailM.classList.contains('show')&&!ltrTo&&mailOpenI==null){const o=mbQ;mbSize();if(mbQ!==o)renderMail();}});
