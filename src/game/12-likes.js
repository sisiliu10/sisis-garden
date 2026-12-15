/* ================= your island, likes and views (Sisi, 15 Dec 2026) =================
   "Jeder gestaltet seine eigenen Spaces und bekommt Likes und Aufrufe", "man sollte seine Map individualisieren können,
   jeder ein Home". Your garden is your island on the islands map (07-world.js renderMap): drawn from your real garden
   (house kind, beds and what grows in them, sown plants, alpaca), with a name and a flag you pick ("My island" on the map).
   At someone else's garden or cottage a heart sticker sits in the top row: one like per player for each space (garden and
   cottage count apart), a second tap takes it back. A view: a signed-in visitor, once a day per host, never yourself.
   Likes and views live in the visitor's own rows (bridge __likes); the host's game adds them up and puts the totals on its
   island (public garden row, isl). No coins for likes. People you blocked never count. Not in the portal build. */
const ISL_C=['#e8506c','#ffd84a','#4fb3e8','#7cbf55','#c98aff','#fffdf7'],ISL_CN=['Pink','Yellow','Blue','Green','Lilac','White'];
const ISL_M=['','heart','cross','stripe','dot'],ISL_MN=['Plain','Heart','Star','Stripe','Dot'];
const ISL_MART={heart:['1.1','111','.1.'],cross:['.1.','111','1.1'],dot:['...','.1.','...']};
const islName=s=>String(s||'').replace(/[^\p{L}\p{N} '’.-]/gu,'').replace(/\s+/g,' ').trim().slice(0,18);
const islDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function islMine(){if(!home)return {n:'',c:0,m:0,l:{g:0,h:0},w:0};if(!home.isl||typeof home.isl!=='object')home.isl={};const i=home.isl;
  i.n=islName(i.n);i.c=clamp(Math.floor(+i.c||0),0,ISL_C.length-1);i.m=clamp(Math.floor(+i.m||0),0,ISL_M.length-1);
  i.l=i.l&&typeof i.l==='object'?{g:Math.max(0,Math.floor(+i.l.g||0)),h:Math.max(0,Math.floor(+i.l.h||0))}:{g:0,h:0};i.w=Math.max(0,Math.floor(+i.w||0));return i;}
/* what goes into the public garden row (01-core.js writePub): enough to draw your island on someone else's map */
function islPub(){const i=islMine(),o={n:i.n,c:i.c,m:i.m,l:i.l,w:i.w,hs:'',b:1,v:[],f:0};
  try{o.hs=String(wallet().hs||'').slice(0,8);}catch(e){}
  try{const m=vgMine();o.b=m.n||1;o.v=m.p.slice(0,18).map(q=>q?q.c:'');}catch(e){}
  try{o.f=flMine().p.length;}catch(e){}
  return o;}
/* a garden's island data, read safely (another player's row may be old or odd) */
function islOf(data){const s=data&&data.isl&&typeof data.isl==='object'?data.isl:{},n=(v,m)=>clamp(Math.floor(+v||0),0,m);
  return {n:islName(s.n),c:n(s.c,ISL_C.length-1),m:n(s.m,ISL_M.length-1),l:{g:n(s.l&&s.l.g,1e6),h:n(s.l&&s.l.h,1e6)},w:n(s.w,1e7),
    hs:['igloo','treeh','villa'].includes(s.hs)?s.hs:'',b:clamp(Math.floor(+s.b||1),1,3),v:Array.isArray(s.v)?s.v.slice(0,18).map(k=>typeof k==='string'&&vegBy(k)?k:''):[],f:n(s.f,40),known:!!data&&!!data.isl};}
const islTitle=(gd,mine)=>{const i=mine?islOf({isl:islPub()}):islOf(gd.data);return i.n||(mine?'Your island':((gd.data.name||'Someone')+'’s island'));};

/* ---- the art ---- */
function islFlag(x,y,c,m){const col=ISL_C[c]||ISL_C[0],on=c===5?'#e8506c':'#fffdf7',sh=mix(col,'#2a2430',.22);
  R(x,y,1,9,'#6a4a3a');R(x,y-1,1,1,'#ffd84a');R(x+1,y,6,4,col);R(x+1,y+3,6,1,sh);
  const k=ISL_M[m];if(k==='stripe')R(x+1,y+1,6,1,on);else if(ISL_MART[k])ISL_MART[k].forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='1')R(x+3+i,y+j,1,1,on);}));}
function islHouse(k,x,y){   /* x,y: middle of the front, on the ground */
  if(k==='igloo'){ell(x,y-2,6,4,'#dfe6ee');ell(x,y-3,5,3,'#f6f9fc');R(x-1,y-3,3,3,'#7a8aa0');return;}
  if(k==='treeh'){R(x,y-5,1,5,'#7a5434');disc(x,y-9,5,'#3f9a44');disc(x-1,y-10,3,'#5fb04a');R(x-3,y-8,6,3,'#b98a5a');R(x-3,y-9,6,1,'#c55a3c');return;}
  if(k==='villa'){R(x-7,y-6,14,6,'#fdf3dc');R(x-8,y-8,16,2,'#4f9bd6');R(x-6,y-9,12,1,'#6fb4e2');R(x-1,y-3,2,3,'#7a5434');R(x-5,y-5,2,2,'#9fd0f0');R(x+3,y-5,2,2,'#9fd0f0');return;}
  R(x-5,y-5,10,5,'#f4e6c8');for(let i=0;i<3;i++)R(x-6+i,y-6-i,12-2*i,1,i%2?'#c55a3c':'#b04a30');R(x-1,y-3,2,3,'#7a5434');R(x+2,y-4,2,2,'#9fd0f0');}
const ISL_W=48,ISL_H=32;
function islDraw(gd,mine){
  const c=document.createElement('canvas');c.width=ISL_W;c.height=ISL_H;const keep=X;X=c.getContext('2d');
  try{
    const d=mine?Object.assign({},gd.data,{isl:islPub()}):gd.data,i=islOf(d),r=rng(hashStr(gd.id||'x'));
    const cx=24,cy=18,rx=21,ry=11;
    ell(cx,cy+2,rx+2,ry+2,'#7cc4ea');ell(cx,cy+1,rx,ry,'#f0d8a0');ell(cx,cy-1,rx-2,ry-2,'#86c96f');ell(cx,cy+ry-4,rx-5,1,'#6fb35c');
    /* the house at the back left, the flag beside it */
    islHouse(i.hs,cx-9,cy-3);islFlag(cx-1,cy-13,i.c,i.m);
    /* the fountain in the middle, sown plants round it */
    ell(cx+3,cy,3,1,'#aeb8c6');R(cx+2,cy,3,1,'#5ab0e6');
    for(let k=0;k<Math.min(i.f,10);k++){const a=k*2.4+r()*.5,x=Math.round(cx+3+Math.cos(a)*(5+k%3)),y=Math.round(cy+Math.sin(a)*2.5);R(x,y,1,1,['#ff9ac0','#ffd84a','#c98aff','#fffdf7'][k%4]);R(x,y+1,1,1,'#3f9a44');}
    /* the vegetable bed in front: one row of six plots per bed built, a dot of colour where something grows */
    for(let b=0;b<i.b;b++)for(let j=0;j<6;j++){const x=cx-8+j*3,y=cy+4+b*2;R(x,y,2,1,'#7a5434');const k=i.v[b*6+j];
      if(k){const col=(VEG_ART[k]||[])[1]||{};R(x,y-1,2,1,col.o||col.r||col.u||col.y||col.L||col.b||col.g||'#5fb04a');}}
    /* the alpaca on the lawn */
    R(cx+11,cy-4,3,2,'#f6efe2');R(cx+13,cy-6,1,3,'#f6efe2');R(cx+11,cy-2,1,1,'#cfc3ae');R(cx+13,cy-2,1,1,'#cfc3ae');
    /* a tree on the right edge */
    disc(cx+16,cy-3,2,'#2f7a3a');R(cx+15,cy-5,2,1,'#5fb04a');
  }finally{X=keep;}
  return pxCanvas(c);}
/* tiny heart and eye for the counts under an island's name */
function islIcon(kind){const c=document.createElement('canvas');c.width=7;c.height=6;const x=c.getContext('2d'),P=(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);};
  if(kind==='heart'){P(1,0,2,1,'#e8506c');P(4,0,2,1,'#e8506c');P(0,1,7,2,'#e8506c');P(1,3,5,1,'#e8506c');P(2,4,3,1,'#e8506c');P(3,5,1,1,'#e8506c');P(1,1,1,1,'#ff8fa6');}
  else{P(1,1,5,1,'#fffdf7');P(0,2,7,2,'#fffdf7');P(1,4,5,1,'#fffdf7');P(3,2,2,2,'#2a2430');P(3,2,1,1,'#4fb3e8');}
  c.className='ici';c.setAttribute('aria-hidden','true');return pxCanvas(c);}
function islCounts(i){const s=document.createElement('span');s.className='ilk';const lk=i.l.g+i.l.h;
  const a=document.createElement('b');a.textContent=lk;const v=document.createElement('b');v.textContent=i.w;
  s.append(islIcon('heart'),a,islIcon('eye'),v);s.setAttribute('aria-label',lk+(lk===1?' like, ':' likes, ')+i.w+(i.w===1?' view':' views'));return s;}

/* ---- "My island": name and flag ---- */
const islCard=document.createElement('div');islCard.id='islCard';islCard.className='stkcard';islCard.setAttribute('role','dialog');islCard.setAttribute('aria-label','My island');document.body.appendChild(islCard);
islCard.addEventListener('pointerdown',e=>e.stopPropagation());
document.addEventListener('pointerdown',e=>{if(islCard.classList.contains('show')&&!islCard.contains(e.target))islClose();},true);
addEventListener('keydown',e=>{if(e.key==='Escape'&&islCard.classList.contains('show')){e.stopImmediatePropagation();e.preventDefault();islClose();}},true);
function islClose(){if(!islCard.classList.contains('show'))return;islCard.classList.remove('show');const inp=islCard.querySelector('input');
  if(inp&&home){const i=islMine(),n=islName(inp.value);if(n!==i.n){i.n=n;persist();}}try{if(mapM.classList.contains('show'))renderMap();}catch(e){}}
function islFlagSticker(c,m){return hudSticker(P=>{const col=ISL_C[c],on=c===5?'#e8506c':'#fffdf7',sh=mix(col,'#2a2430',.22);
  P(2,1,2,16,'#6a4a3a');P(2,0,2,1,'#ffd84a');P(4,2,12,8,col);P(4,9,12,1,sh);
  const k=ISL_M[m];if(k==='stripe')P(4,5,12,2,on);else if(ISL_MBIG[k])ISL_MBIG[k].forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='1')P(7+i,3+j,1,1,on);}));});}
const ISL_MBIG={heart:['.11.11.','1111111','1111111','.11111.','..111..','...1...'],cross:['...1...','...1...','1111111','.11111.','.11.11.','.1...1.'],dot:['.......','..111..','..111..','..111..','.......','.......']};
function islOpen(){if(!home||SOLO||!myId)return;const i=islMine();islCard.textContent='';
  const inp=document.createElement('input');inp.type='text';inp.maxLength=18;inp.placeholder='Island name';inp.value=i.n;inp.className='islname';inp.setAttribute('aria-label','Island name');
  inp.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter'){e.preventDefault();islClose();}});
  const row=(ws,img,pick,cur)=>{const d=document.createElement('div');d.className='islrow';ws.forEach((w,k)=>{const b=document.createElement('button');b.type='button';b.className='acell amc'+(k===cur?' on':'');
      b.setAttribute('aria-label',w);b.setAttribute('aria-pressed',k===cur?'true':'false');const im=document.createElement('img');im.alt='';im.src=img(k);const t=document.createElement('b');t.textContent=w;b.append(im,t);
      b.onclick=e=>{e.stopPropagation();const nm=inp.value;pick(k);persist();try{Sfx.pop?Sfx.pop():Sfx.bub(.5);}catch(e2){}islOpen();islCard.querySelector('input').value=nm;};d.appendChild(b);});return d;};
  islCard.append(inp,row(ISL_CN,k=>islFlagSticker(k,i.m),k=>{i.c=k;},i.c),row(ISL_MN,k=>islFlagSticker(i.c,k),k=>{i.m=k;},i.m));
  islCard.classList.add('show');const w=islCard.offsetWidth,h=islCard.offsetHeight;
  islCard.style.left=Math.round((innerWidth-w)/2)+'px';islCard.style.top=Math.round(Math.max(8,(innerHeight-h)/2))+'px';try{Sfx.paper();}catch(e){}}

/* ---- the like sticker at someone else's place ---- */
const LK_ART=(on)=>P=>{const a=on?'#e8506c':'#fffdf7',hi=on?'#ff8fa6':'#ffffff',sh=on?'#c9384e':'#e6d8c4';
  P(2,2,5,2,a);P(10,2,5,2,a);P(1,4,15,5,a);P(2,9,13,2,a);P(4,11,9,2,a);P(6,13,5,1,a);P(7,14,3,1,a);P(8,15,1,1,a);
  P(3,3,2,2,hi);P(2,5,1,2,hi);P(11,11,2,1,sh);P(13,9,2,1,sh);P(15,6,1,3,sh);P(9,13,2,1,sh);};
const lkBtn=document.createElement('button');lkBtn.id='bLike';lkBtn.type='button';lkBtn.className='btn ico hst';lkBtn.hidden=true;lkBtn.setAttribute('aria-label','Like');lkBtn.title='Like';
{const music=document.getElementById('bMusic');if(music&&music.parentNode)music.parentNode.insertBefore(lkBtn,music);}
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
/* at home: add up what others gave you, now and then, and put it on your island */
let islTallyAt=0;
function islTally(){if(SOLO||!myId||!home||visiting||!window.__likes)return;const now=performance.now();if(islTallyAt&&now-islTallyAt<300000)return;islTallyAt=now;
  window.__likes.count(myId).then(d=>{if(!d||visiting||!home)return;const i=islMine(),L=d.likes.filter(r=>!isBlocked(r.by)),V=d.views.filter(r=>!isBlocked(r.by));
    const l={g:L.reduce((a,r)=>a+r.g,0),h:L.reduce((a,r)=>a+r.h,0)},w=V.reduce((a,r)=>a+r.n,0);
    const sum=JSON.stringify(islPub());if(l.g!==i.l.g||l.h!==i.l.h||w!==i.w||sum!==islLastPub){i.l=l;i.w=w;islLastPub=JSON.stringify(islPub());persist();}}).catch(()=>{});}
let islLastPub='';
setInterval(()=>{try{if(lkOn()&&visiting.id!==lkHost)lkLoad(visiting.id);if(!visiting)lkHost='';lkPaint();islTally();}catch(e){}},1000);
window.__likesDbg=()=>({host:lkHost,me:lkMe,count:lkCount,shown:!lkBtn.hidden,n:lkBtn.dataset.n||'',isl:home?islPub():null});   /* the tests */
window.__islOpen=()=>islOpen();
