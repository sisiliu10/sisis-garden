/* ================= talking with the inhabitants in the café: they say something, you choose A, B or C (Sisi, 28 Dec 2026) =================
   A tap on someone who has a story (TALES, 10-tales.js) opens a sheet of paper at the bottom, they stand behind it, big, with
   a face for every mood. You choose one of three answers, they react, the hearts on their name grow. One chapter of their
   story a day, then everyday talks about what is going on in your garden (TAL_DAY of them), then only their usual one-liners.
   They remember: a cheeky chapter makes them sulk the next time and Pia hears about it; some lines quote what you answered.
   Leaving in the middle is fine, the talk waits where you left it. No AI, no coins, nothing about other players.
   Saved in your own garden (private copy) as home.tk {who: {c: next chapter, p: points, l: points of the last chapter,
   d: day of the last talk, n: everyday talks that day, e: everyday talks so far, a: ['ACB', ...] your answers}}. */
const TAL_DAY=2,TAL_HEARTS=[4,10,17,25,34],TAL_PX=3;
let tal=null;const talKept={};
function talRow(k){const T=home.tk||(home.tk={});return T[k]||(T[k]={c:0,p:0,l:0,d:0,n:0,e:0,a:[]});}
function talHearts(k){const p=(home&&home.tk&&home.tk[k]||{p:0}).p;return TAL_HEARTS.filter(v=>p>=v).length;}
/* what is true in your garden right now, for the everyday talks */
function talFacts(){const f={},t=q=>{try{q();}catch(e){}};
  t(()=>{f.wet=['rain','storm'].includes(wxKind(WX.c));});
  t(()=>{const b=vgMine().b,v=VEG.filter(q=>(b[q.k]|0)>2&&/^(radish|potato|tomato|pumpkin|carrot|corn|strawberry)$/.test(q.k)).sort((a,c)=>b[c.k]-b[a.k])[0];
    if(v){const w=v.n.toLowerCase();f.crop={n:b[v.k],w:/y$/.test(w)?w.slice(0,-1)+'ies':/(ato)$/.test(w)?w+'es':/(sh)$/.test(w)?w+'es':w==='corn'?'corn cobs':w+'s'};}});
  t(()=>{const b=myFish(),n=FISH.reduce((a,x)=>a+(b.c[x.id]||0),0);if(n>2)f.fish=n;});
  t(()=>{f.days=home.dy?home.dy.n:0;});
  t(()=>{const id=petsOut()[0];if(id)f.pet={kitty:'cat',lamb:'lamb',bunny:'bunny',puppy:'puppy',hen:'hen'}[id]||'hedgehog';});
  return f;}
/* what they want to talk about now: the next chapter, an everyday talk, or nothing */
function talNext(k){const T=TALES[k];if(!T||!home||!home.created)return null;if(talKept[k])return talKept[k];
  const r=(home.tk||{})[k]||{c:0,d:0,n:0,e:0},today=dyDay(),n=r.d===today?r.n:-1;   /* n = -1: nothing said today yet */
  if(n<0&&r.c<T.ch.length)return {k,ch:r.c,talk:T.ch[r.c]};
  if(n>=TAL_DAY)return null;
  const f=talFacts(),i=r.e%T.small.length,L=[...T.small.slice(i),...T.small.slice(0,i)].filter(q=>!q.if||q.if(f));   /* in turn; what isn't true today is passed over */
  return L.length?{k,ch:-1,talk:L[0],at:T.small.indexOf(L[0]),f}:null;}
const talOn=()=>!!tal;
/* ---------- the paper ---------- */
const talP=pgEl('div','');talP.id='talP';talP.hidden=true;talP.setAttribute('role','dialog');
const talCv=document.createElement('canvas');talCv.width=56;talCv.height=50;talCv.className='talb';
const talName=pgEl('div','taln'),talX=pgEl('button','talx'),talBox=pgEl('div','talq'),talText=pgEl('p',''),talMore=pgEl('i','talm'),talAs=pgEl('div','tala');
talX.type='button';talX.setAttribute('aria-label','Close');talX.appendChild(idaArt('x'));talText.setAttribute('aria-live','polite');
talName.append(pgEl('b',''),pgEl('span','talh'));talBox.append(talText,talMore,talX);
/* Ida also listens to your own words: from here on to her other paper (03-cafe.js) */
const talOwn=pgEl('button','talo');talOwn.type='button';talOwn.append(pxArt(['.kkkkkkk.','kwwwwwwwk','kwkwkwkwk','kwwwwwwwk','.kkwkkkk.','..kwk....','..kk.....'],{k:'#2a2430',w:'#fffdf7'}),pgEl('span','','Say it in your own words'));talOwn.onclick=()=>{talClose();idaOwnWords=true;openIda();};
talP.append(talCv,talName,talBox,talAs);document.body.appendChild(talP);
const talBtns=[0,1,2].map(i=>{const b=pgEl('button','');b.type='button';b.append(pgEl('i','','ABC'[i]),pgEl('span',''));b.onclick=()=>talPick(i);talAs.appendChild(b);return b;});
talAs.appendChild(talOwn);
talX.onclick=e=>{e.stopPropagation();talClose();};
talP.addEventListener('click',e=>{if(performance.now()-tal?.at<350)e.stopPropagation();},true);   /* the tap that opened it is not an answer */
talBox.onclick=talCv.onclick=()=>talGo();
function talStart(k){if(tal||scene!=='house'||hroom!==5||shfOn())return false;const q=talNext(k);if(!q)return false;
  tal=talKept[k]=Object.assign({i:0,pts:0,ans:'',ph:'hi'},q);tal.at=performance.now();
  talP.setAttribute('aria-label','Talking to '+TALES[k].n);talP.style.setProperty('--tc',TALES[k].col);talOwn.hidden=k!=='ida'||SOLO;talName.firstChild.textContent=TALES[k].n;talHeartsShow();
  document.body.classList.add('talon');talP.hidden=false;setPrompt(null);try{Sfx.paper(.3);}catch(e){}
  if(tal.ph==='hi'){const r=talRow(k),hi=tal.ch>0&&tal.talk.hi;if(hi){const sour=r.l<3;talSay(hi[sour?1:0],sour?'m':'h');}else talAsk();}else talAgain();
  return true;}
/* it was left in the middle: the same place again */
function talAgain(){if(tal.ph==='ask')talAsk();else talSay(tal.full,tal.m);}
function talClose(){if(!tal)return;tal=null;talP.hidden=true;document.body.classList.remove('talon');if(document.activeElement)document.activeElement.blur();}
function talSay(t,m){tal.full=t;tal.m=m;tal.t0=performance.now();tal.done=false;
  talText.textContent='';talText.append(pgEl('span',''),pgEl('span','talg',t));   /* the rest of the line is there but unseen, so nothing jumps */
  talOwn.classList.toggle('off',tal.ph!=='ask');
  if(tal.ph!=='ask')talBtns.forEach((b,i)=>{b.className=tal.ph==='re'&&tal.ans[tal.i]==='ABC'[i]?'on':'off';b.disabled=true;});
  talP.classList.remove('ready');talMore.hidden=true;}
const talLine=q=>typeof q==='function'?q(tal.f||{}):q;
function talAsk(){const s=tal.talk.steps[tal.i];tal.ph='ask';let q=s.q;
  if(Array.isArray(q)){const a=(talRow(tal.k).a[s.by[0]]||'A')[s.by[1]];q=q['ABC'.indexOf(a)]||q[0];}
  talBtns.forEach((b,i)=>{b.lastChild.textContent=s.a[i][0];b.className='';b.disabled=false;});talSay(talLine(q),s.m);}
function talPick(i){if(!tal||tal.ph!=='ask')return;if(!tal.done){talEnd();return;}
  const a=tal.talk.steps[tal.i].a[i];tal.ans=tal.ans.slice(0,tal.i)+'ABC'[i];tal.ph='re';tal.pts+=a[3];
  const r=talRow(tal.k),h=talHearts(tal.k);r.p=Math.min(999,r.p+a[3]);talSay(a[1],a[2]);talPop(talCv);
  if(a[3])talFly(a[3]);if(talHearts(tal.k)>h){talHeartsShow(true);try{Sfx.yay();}catch(e){}try{buzz('win');}catch(e){}}else{try{Sfx.paper(.2);}catch(e){}try{buzz('tap');}catch(e){}}
  persist();}
/* a tap on the paper: first the whole line, then on */
function talGo(){if(!tal)return;if(!tal.done){talEnd();return;}if(tal.ph==='ask')return;
  if(tal.ph==='hi'){talAsk();return;}
  if(tal.ph==='re'){if(++tal.i<tal.talk.steps.length){talAsk();return;}if(tal.talk.end){tal.ph='end';talSay(...tal.talk.end);return;}}
  talOver();}
function talOver(){const {k,ch,pts,ans,at}=tal,r=talRow(k),today=dyDay();if(r.d!==today){r.d=today;r.n=0;}
  if(ch>=0){r.a[ch]=ans;r.c=ch+1;r.l=pts;if(pts<3&&k!=='pia')talGossip={d:today,k};}else{r.n++;r.e=(tal.talk&&TALES[k].small.indexOf(tal.talk)+1)||r.e+1;}
  delete talKept[k];talClose();persist();}
let talGossip=null;   /* you were cheeky: Pia knows by the time you tap her */
function talPia(k){if(k!=='pia'||!talGossip||talGossip.said||talGossip.d!==dyDay())return false;talGossip.said=1;const w=TALES[talGossip.k];
  townSay('pia',w.n+" says you\nmade fun of "+(w.her?'her':'him')+".\nDid you? Tell me!",5200);try{Sfx.paper(.3);}catch(e){}return true;}
function talPop(el){el.classList.remove('pop');void el.offsetWidth;el.classList.add('pop');}
function talHeartsShow(pop){const n=talHearts(tal.k),b=talName.lastChild;b.textContent='';for(let i=0;i<5;i++)b.appendChild(talHeart(i<n));b.setAttribute('aria-label',n+' of 5 hearts');b.setAttribute('role','img');if(pop)talPop(b);}
function talHeart(on){return pxArt(['.kk.kk.','krrkrrk','krwrrrk','krrrrrk','.krrrk.','..krk..','...k...'],{k:'#2a2430',r:on?'#e8506c':'#e2d4bc',w:on?'#f4a7b9':'#e2d4bc'});}
function talFly(n){for(let i=0;i<n;i++){const s=pgEl('div','talf');s.appendChild(talHeart(true));s.style.left=104+i*30+'px';s.style.animationDelay=i*.14+'s';talP.appendChild(s);setTimeout(()=>s.remove(),1300);}}
/* ---------- letter by letter, and the face ---------- */
function talEnd(){if(!tal||tal.done)return;tal.done=true;talText.firstChild.textContent=tal.full;talText.lastChild.textContent='';talP.classList.add('ready');talMore.hidden=tal.ph==='ask';}
setInterval(()=>{if(!tal||talP.hidden)return;if(scene!=='house'||hroom!==5){talClose();return;}const now=performance.now();
  if(!tal.done){const n=Math.floor((now-tal.t0)/26);if(n>=tal.full.length)talEnd();else if(talText.firstChild.textContent.length!==n){talText.firstChild.textContent=tal.full.slice(0,n);talText.lastChild.textContent=tal.full.slice(n);}}
  const x=talCv.getContext('2d');x.clearRect(0,0,56,50);talBust(x,tal.k,tal.m,!tal.done&&Math.floor(now/110)%2===0,(now/1000)%4.1<.14);},50);
addEventListener('keydown',e=>{if(!tal||e.metaKey||e.ctrlKey)return;const k=e.key.toLowerCase(),i='abc'.indexOf(k)>=0&&k.length===1?'abc'.indexOf(k):'123'.indexOf(k)>=0&&k.length===1?+k-1:-1;
  if(k==='escape')talClose();else if(i>=0)talPick(i);else if(k===' '||k==='enter'||k==='e'){if(k==='enter'&&talAs.contains(document.activeElement)&&tal.ph==='ask'&&tal.done)return;talGo();}else return;e.preventDefault();e.stopImmediatePropagation();},true);
/* over whoever has something to tell: a small bubble with three dots, a red heart in it for the next chapter */
function talMarks(t){if(tal||shfOn())return;townIn('cafe').forEach(st=>{if(!st.walk&&TALES[st.R.k]&&!(townSays[st.R.k]&&townSays[st.R.k].until>performance.now()))talMark(t,st.R.k,st.x,townHeadY(st)-44);});
  const i=idaState();if(idaP.hidden&&!i.away&&!i.walk&&idaTalkNow()==='open'&&frStep()!==5&&!cfLineOn())talMark(t,'ida',i.x,i.y-46);}
function talMark(t,k,x,y0){const q=talNext(k);if(!q)return;const y=y0-(Math.floor(t*1.6)%4===0?1:0);ctIt(x,y+4,()=>{cfRR(x-9,y-2,18,12,'#fffdf7',2);R(x-1,y+10,3,1,'#fffdf7');R(x,y+11,1,1,'#fffdf7');});
  if(q.ch>=0)ctHeart(x,y+4,'#e8506c');else for(let i=0;i<3;i++)R(x-5+i*4,y+3,2,2,'#2a2430');}
/* ---------- the big pictures: 56 x 50 art pixels, the head turned a little to the light ---------- */
const TAL_ART={
  otto(p){const e='#d9a27a',es='#b97f5c',el='#e8b88f',h='#a8a8b0',hs='#84848e',c='#3f6a8a',cs='#2f5069',cl='#5b87a8',v='#c69f72',vs='#a07850',b='#eadbbd',b1='#d9c4a3',b2='#a8875a';
    p.ell(28,56,23,18,c);p.arc(28,56,23,18,cs);p.r(8,46,2,4,cl);          /* shoulders */
    p.poly([[13,41],[22,40],[25,50],[10,50]],v);p.poly([[34,40],[43,41],[46,50],[31,50]],v);p.r(13,46,8,4,vs);p.r(35,46,8,4,vs);p.r(13,46,8,1,b1);p.r(35,46,8,1,b1);p.r(24,40,1,10,vs);p.r(31,40,1,10,vs);   /* fishing vest with pockets */
    p.r(23,36,10,6,es);p.r(24,40,8,2,e);                                                                    /* neck */
    p.ell(12,25,3,4,e);p.r(11,24,2,3,es);p.ell(44,25,3,4,e);p.r(44,24,2,3,es);                              /* ears */
    p.ell(28,24,16,15,e);p.ell(24,20,9,7,el);p.ell(28,21,15,11,e);p.arc(28,24,16,15,es);                    /* face, the shade low on the right */
    p.r(12,14,3,9,h);p.r(41,14,3,9,h);p.r(12,20,2,4,hs);p.r(42,20,2,4,hs);                                  /* sideburns */
    p.ell(28,10,13,8.6,b1);p.ell(25,8,8,4.6,b);p.r(16,10,24,3,b2);p.ell(28,14,20,3,b1);p.r(10,13,34,1,b);p.r(10,16,36,1,b2);   /* the bucket hat */
    p.r(35,7,2,4,'#d9483b');p.r(37,6,3,2,'#f2c94c');p.r(36,11,1,2,'#2a2430');p.r(34,10,1,1,'#fffdf7');},     /* a fishing fly in the band */
  marta(p){const e='#f2cfae',es='#d9a27a',el='#fbe3cb',h='#7a4a2a',hs='#5c3620',hl='#a06a40',c='#f4a7b9',cs='#d97f95',w='#fffdf7',ws='#e2d4bc';
    p.ell(28,57,22,18,c);p.arc(28,57,22,18,cs);p.ell(9,51,4,5,c);p.ell(47,51,4,5,cs);                       /* round shoulders, puffed sleeves */
    p.r(23,37,10,6,es);p.r(24,40,8,2,e);
    p.poly([[17,42],[21,41],[22,50],[16,50]],w);p.poly([[35,41],[39,42],[40,50],[34,50]],ws);p.r(20,46,16,4,w);p.r(20,46,16,1,ws);   /* the apron */
    p.ell(28,42,6,2.4,c);p.r(24,40,8,1,e);
    p.ell(29,5,8,5.6,h);p.arc(29,5,8,5.6,hs);p.r(24,3,5,1,hl);p.r(23,4,2,1,hl);p.r(23,10,12,2,w);p.r(23,11,12,1,ws);   /* the bun with its white band */
    p.ell(28,22,18,14,h);p.arc(28,22,18,14,hs);p.ell(12,28,4,7,h);p.ell(44,28,4,7,hs);
    p.ell(28,26,15,13.4,e);p.ell(23,23,8,6,el);p.ell(28,23,14,10,e);p.arc(28,26,15,13.4,es);
    p.poly([[12,24],[13,14],[27,10],[44,14],[44,24],[40,19],[34,15],[27,14],[20,17],[15,21]],h);p.r(17,14,7,1,hl);p.r(15,16,4,1,hl);p.r(36,14,5,1,hs);   /* parted in the middle */
    p.r(11,34,2,2,'#f2c94c');p.r(44,34,2,2,'#f2c94c');},
  pia(p){const e='#8a5a3c',es='#6b4030',el='#a8704c',h='#1d1a22',hl='#3d3a48',c='#f2c94c',cs='#d9a23c',r='#de5a5f',rs='#b03f4a',w='#f7efdc',ws='#d9c4a3';
    p.ell(46,34,6,11,h);p.ell(49,43,4,6,h);p.r(44,28,2,8,hl);p.r(41,25,4,3,c);                              /* the ponytail with a yellow tie */
    p.ell(28,58,17,15,c);p.arc(28,58,17,15,cs);p.r(24,40,8,5,es);p.r(25,43,6,1,e);p.ell(28,45,6,1.6,cs);p.r(20,48,2,2,w);p.r(27,48,2,2,w);p.r(34,48,2,2,w);
    p.ell(12,29,3,3.6,e);p.r(11,28,2,3,es);p.ell(28,24,17,14,h);
    p.ell(28,28,16,13.6,e);p.ell(22,25,8,6,el);p.ell(28,24,15,11,e);p.arc(28,28,16,13.6,es);
    p.r(12,20,5,4,h);p.r(13,24,2,3,h);p.r(38,20,6,4,h);p.r(42,24,2,3,h);p.r(18,20,3,2,h);p.r(24,20,2,1,h);p.r(33,20,3,2,h);
    p.ell(28,13,17,9,r);p.arc(28,13,17,9,rs);p.r(18,7,6,1,'#ee8a8f');p.r(15,9,4,1,'#ee8a8f');                 /* the knitted hat */
    for(let i=0;i<30;i++)p.r(13+i,11+[0,1,2,1][i%4],1,2,w);
    p.r(10,16,36,5,r);p.r(10,20,36,1,rs);for(let i=0;i<9;i++)p.r(12+i*4,16,1,4,rs);
    p.ell(28,4,5,4,w);p.arc(28,4,5,4,ws);p.r(25,2,2,1,'#fffdf7');},
  leon(p){const e='#f0c8a0',es='#cf9670',el='#fbe3cb',h='#c98a4a',hs='#a0642f',hl='#e6b06c',c='#58a84a',cs='#3f7d3a',cl='#7cc46a',b='#e8506c',bs='#b8385a',g='#d9863f';
    p.poly([[48,50],[43,50],[49,26],[52,27]],'#7a4a2a');p.poly([[47,27],[50,15],[56,17],[53,29]],g);p.r(48,18,1,2,'#f7efdc');p.r(47,22,1,2,'#f7efdc');p.r(54,20,2,2,'#f7efdc');p.r(53,24,2,2,'#f7efdc');   /* his guitar on his back */
    p.ell(27,58,20,17,c);p.arc(27,58,20,17,cs);p.r(9,49,2,1,cl);
    p.ell(14,31,5.5,14,h);p.ell(41,31,5.5,14,hs);p.r(11,24,1,14,hl);p.r(14,34,1,9,hs);p.r(40,30,1,12,h);      /* long hair */
    p.r(23,37,9,7,es);p.r(24,42,7,2,e);p.poly([[34,43],[38,43],[22,50],[17,50]],'#5c3620');                 /* the strap */
    p.ell(27.5,25,13.5,14.4,e);p.ell(23,23,7,6,el);p.ell(27.5,22,12.6,11,e);p.arc(27.5,25,13.5,14.4,es);
    p.poly([[14,28],[14,14],[42,14],[42,28],[39,20],[34,18],[30,20],[25,18],[19,21],[16,27]],h);p.r(18,18,4,1,hl);p.r(32,17,4,1,hs);
    p.ell(27,9,15,8.4,b);p.arc(27,9,15,8.4,bs);p.r(12,13,31,4,b);p.r(12,16,31,1,bs);p.r(17,4,6,1,'#f07f95');p.r(15,6,3,1,'#f07f95');for(let i=0;i<8;i++)p.r(14+i*4,13,1,3,bs);p.r(34,12,5,5,'#f7efdc');p.r(35,13,3,3,'#f2c94c');},   /* the beanie with a patch */
  ida(p){const e='#eab892',es='#cf9670',el='#f6d0ae',h='#b9b4c4',hs='#938ea6',hl='#dcd8e4',c='#6f8f4a',cs='#56703a',cl='#8fb060',a='#f4ead8',as='#d9c9ad';
    p.ell(28,57,22,18,c);p.arc(28,57,22,18,cs);p.r(9,47,2,3,cl);p.r(23,37,10,6,es);p.r(24,40,8,2,e);
    p.poly([[19,41],[28,44],[25,49],[16,46]],a);p.poly([[37,41],[28,44],[31,49],[40,46]],as);p.ell(28,45,1.6,1.6,'#a8433f');p.r(27,44,1,1,'#ee9a86');   /* cream collar, a red brooch */
    p.ell(28,5,7,5.4,h);p.arc(28,5,7,5.4,hs);p.r(24,2,5,1,hl);p.r(23,3,2,2,hl);p.r(22,9,13,2,c);p.r(22,10,13,1,cs);for(let i=0;i<5;i++)p.r(33+i*2,6-i,2,2,'#f2c94c');p.r(43,1,2,2,'#f7efdc');   /* the bun, a pencil in it */
    p.ell(28,23,18,14.6,h);p.arc(28,23,18,14.6,hs);
    p.ell(28,26,15,13.4,e);p.ell(23,24,8,6,el);p.ell(28,22,14,10,e);p.arc(28,26,15,13.4,es);
    p.poly([[11,28],[11,18],[18,11],[29,9],[41,12],[45,19],[45,28],[42,22],[36,18],[30,14],[25,18],[18,20],[14,24]],h);p.r(17,13,7,1,hl);p.r(14,16,5,1,hl);p.r(21,15,5,1,hl);p.r(33,14,6,1,hs);p.r(38,17,4,1,hs);
    p.r(12,35,2,2,'#fffdf7');p.r(43,35,2,2,'#fffdf7');}                                                        /* pearls */
};
const TAL_FACE={
  otto(p,m,talk,bl){const k='#2a2430',w='#fffdf7',g='#a8a8b0',gs='#84848e',gl='#c8ccd2',n='#e0906a',ns='#b9694c',ch='#e08a74',es='#b97f5c';
    const L=21,Rr=35,open=(dx,dy,wide)=>[L,Rr].forEach(x=>{if(wide){p.r(x-2,20,5,6,w);p.r(x-1+dx,21+dy,3,4,k);p.r(x-1+dx,21+dy,1,1,w);}else{p.r(x-1+dx,21+dy,3,4,k);p.r(x-1+dx,21+dy,1,2,w);}});
    const arc=up=>[L,Rr].forEach(x=>{p.r(x-2,up?23:22,1,1,k);p.r(x-1,up?22:23,3,1,k);p.r(x+2,up?23:22,1,1,k);});
    const brow=(a,b)=>{for(let i=0;i<7;i++){const u=i/6;p.r(L-4+i,Math.round(17+a+(b-a)*u),1,2,g);p.r(Rr+4-i,Math.round(17+a+(b-a)*u),1,2,g);}};   /* a = outer end, b = towards the nose */
    const blush=s=>{p.r(14,27,s?6:4,s?3:2,ch);p.r(s?36:38,27,s?6:4,s?3:2,ch);};
    if(m==='h'){brow(0,0);arc(true);blush();}else if(m==='l'){brow(-1,-1);arc(true);blush(true);}else if(m==='s'){brow(-2,-3);open(0,0,true);}
    else if(m==='d'){brow(1,-1);if(bl)arc(false);else open(0,1);p.r(L-1,27,3,1,es);p.r(Rr-1,27,3,1,es);}
    else if(m==='m'){brow(0,3);if(bl)arc(false);else{open(0,1);p.r(L-2,20,5,2,es);p.r(Rr-2,20,5,2,es);}}
    else if(m==='b'){brow(-1,-1);if(bl)arc(false);else open(1,1);blush(true);}
    else if(m==='t'){brow(-2,0);if(bl)arc(false);else open(1,-1);}
    else{brow(0,0);if(bl)arc(false);else open(0,0);}
    /* mouth under the moustache */
    if(m==='l'||m==='s'||talk){const big=m==='l'?3:2;p.r(25,34,7,big,'#6b2f2c');if(m==='l')p.r(26,36,5,1,'#e8708a');}else if(m==='d'||m==='m'){p.r(26,35,5,1,k);p.r(25,36,1,1,k);p.r(31,36,1,1,k);}else{p.r(26,35,5,1,k);}
    /* the moustache lifts when he is glad and hangs when he isn't */
    const u=m==='h'||m==='l'?-1:m==='d'||m==='m'?1:0;p.ell(23,31,6,2.6,g);p.ell(33,31,6,2.6,g);p.r(17,31+u,3,2,g);p.r(36,31+u,3,2,g);p.r(16,30+u,2,2,g);p.r(38,30+u,2,2,g);p.r(20,30,6,1,gl);p.r(30,30,6,1,gl);p.r(19,33,6,1,gs);p.r(31,33,6,1,gs);p.r(28,32,1,2,gs);
    p.ell(28,27,3.4,3,n);p.r(26,25,2,1,'#f0b088');p.r(27,29,4,1,ns);},
  marta(p,m,talk,bl){const y=25;talLook(p,m,talk,bl,{L:21,R:36,y,br:'#7a4a2a',sh:'#d9a27a',ch:'#ee9a86',lash:1,mx:28,my:34,rosy:1});
    p.r(28,28,3,1,'#e0906a');p.r(27,29,4,1,'#cf9670');p.r(15,31,3,1,'#fffdf7');p.r(16,30,1,1,'#fffdf7');},       /* flour on one cheek */
  pia(p,m,talk,bl){talLook(p,m,talk,bl,{L:20,R:36,y:27,br:'#1d1a22',sh:'#6b4030',ch:'#b9583f',big:1,mx:28,my:35,gap:1});
    p.r(27,31,3,1,'#6b4030');p.r(17,31,1,1,'#6b4030');p.r(20,32,1,1,'#6b4030');p.r(35,32,1,1,'#6b4030');p.r(38,31,1,1,'#6b4030');},   /* freckles */
  leon(p,m,talk,bl){talLook(p,m,talk,bl,{L:21,R:34,y:25,br:'#a0642f',sh:'#cf9670',ch:'#ee9a86',mx:27,my:35});
    p.r(28,26,1,3,'#e0a880');p.r(27,29,3,1,'#cf9670');p.r(26,39,3,1,'#c98a4a');},                             /* three hairs he calls a beard */
  ida(p,m,talk,bl){talLook(p,m,talk,bl,{L:21,R:36,y:25,br:'#938ea6',sh:'#cf9670',ch:'#ee9a86',mx:28,my:34,rosy:1});
    p.r(28,28,3,1,'#dda27c');p.r(27,29,4,1,'#cf9670');if(m==='h'||m==='l'){p.r(15,25,1,1,'#cf9670');p.r(14,27,1,1,'#cf9670');p.r(41,25,1,1,'#cf9670');p.r(42,27,1,1,'#cf9670');}}
};
/* the eight moods for a face with two eyes at L and R (middle), y = their top; big = a child's eyes, lash, rosy, gap = a missing tooth */
function talLook(p,m,talk,bl,o){const k='#2a2430',w='#fffdf7',{L,R:Q,y,br,sh,ch,mx,my}=o,h=o.big?5:4,
  eye=(dx,dy,wide)=>[L,Q].forEach((x,i)=>{if(wide)p.r(x-2,y-2,5,h+3,w);p.r(x-1+dx,y+dy,3,h,k);p.r(x-1+dx,y+dy,wide?1:o.big?2:1,2,w);if(o.lash&&!wide){const s=i?1:-1;p.r(x+s*2+dx,y+dy,1,1,k);p.r(x+s*3+dx,y-1+dy,1,1,k);}}),
  arc=up=>[L,Q].forEach(x=>{const a=y+(up?3:2),b=y+(up?2:3);p.r(x-3,a,1,1,k);p.r(x-2,b,1,1,k);p.r(x-1,b-(up?1:-1)*0,3,1,k);p.r(x+2,b,1,1,k);p.r(x+3,a,1,1,k);}),
  brow=(a,b)=>{for(let i=0;i<6;i++){const v=Math.round(y-4+a+(b-a)*i/5);p.r(L-3+i,v,1,o.big?1:2,br);p.r(Q+3-i,v,1,o.big?1:2,br);}},   /* a = outer end, b = towards the nose */
  blush=s=>{p.r(L-6,y+5,s?6:4,s?3:2,ch);p.r(Q+(s?1:3),y+5,s?6:4,s?3:2,ch);};
  if(o.rosy&&m!=='b'&&m!=='l'&&m!=='h'){p.r(L-5,y+6,3,1,ch);p.r(Q+3,y+6,3,1,ch);}
  if(m==='h'){brow(0,-1);if(talk)eye(0,0);else arc(true);blush();}
  else if(m==='l'){brow(-1,-2);arc(true);blush(true);}
  else if(m==='s'){brow(-3,-4);eye(0,0,true);}
  else if(m==='d'){brow(1,-2);if(bl)arc(false);else eye(0,1);}
  else if(m==='m'){brow(-1,2);if(bl)arc(false);else{eye(0,1);p.r(L-2,y,5,2,sh);p.r(Q-2,y,5,2,sh);}}
  else if(m==='b'){brow(0,-2);if(bl)arc(false);else eye(-1,1);blush(true);}
  else if(m==='t'){brow(-2,-1);if(bl)arc(false);else eye(1,-1);}
  else{brow(0,-1);if(bl)arc(false);else eye(0,0);}
  const red='#6b2f2c',to='#e8708a';
  if(m==='l'){p.r(mx-5,my,11,1,k);p.r(mx-4,my+1,9,2,red);p.r(mx-3,my+3,7,1,red);p.r(mx-4,my+1,9,1,w);p.r(mx-2,my+3,5,1,to);if(o.gap)p.r(mx,my+1,2,1,red);}
  else if(m==='s'){p.r(mx-2,my,5,talk?5:4,red);p.r(mx-1,my+3,3,1,to);}
  else if(talk){p.r(mx-3,my,7,3,red);p.r(mx-2,my,5,1,w);p.r(mx-1,my+2,3,1,to);if(o.gap)p.r(mx,my,1,1,red);}
  else if(m==='d'){p.r(mx-2,my+1,5,1,k);p.r(mx-3,my+2,1,1,k);p.r(mx+3,my+2,1,1,k);}
  else if(m==='m'){p.r(mx-3,my+1,6,1,k);p.r(mx+3,my,1,1,k);}
  else if(m==='t'){p.r(mx,my+1,5,1,k);}
  else if(m==='b'){p.r(mx-3,my,1,1,k);p.r(mx-2,my+1,2,1,k);p.r(mx,my,1,1,k);p.r(mx+1,my+1,2,1,k);p.r(mx+3,my,1,1,k);}
  else{p.r(mx-4,my,1,1,k);p.r(mx-3,my+1,7,1,k);p.r(mx+4,my,1,1,k);if(m==='h'){p.r(mx-2,my+2,5,1,k);}}}
const talKeep={};
function talPen(){const W0=56,H0=50,D=new Array(W0*H0).fill(null),set=(x,y,c)=>{if(x>=0&&y>=0&&x<W0&&y<H0)D[y*W0+x]=c;};
  return {D,r(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)set(x+i,y+j,c);},
    ell(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++)if(((x-cx)/(rx+.3))**2+((y-cy)/(ry+.3))**2<=1)set(x,y,c);},
    arc(cx,cy,rx,ry,c){for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const q=((x-cx)/(rx+.3))**2+((y-cy)/(ry+.3))**2,z=((x-cx+3)/(rx+.3))**2+((y-cy+3)/(ry+.3))**2;if(q<=1&&z>1)set(x,y,c);}},
    poly(P,c){for(let y=0;y<H0;y++)for(let x=0;x<W0;x++){let on=false;for(let i=0,j=P.length-1;i<P.length;j=i++){const [a,b]=P[i],[d,e]=P[j];if((b>y+.5)!==(e>y+.5)&&x+.5<(d-a)*(y+.5-b)/(e-b)+a)on=!on;}if(on)set(x,y,c);}}};}
/* one closed ink line round the figure, kept as a picture; only the face is painted anew */
function talBust(x,k,m,talk,bl){let c=talKeep[k];if(!c){const p=talPen();TAL_ART[k](p);c=talKeep[k]=document.createElement('canvas');c.width=56;c.height=50;const q=c.getContext('2d'),D=p.D;
    for(let y=0;y<50;y++)for(let i=0;i<56;i++){const v=D[y*56+i],on=(a,b)=>a>=0&&b>=0&&a<56&&b<50&&D[b*56+a];if(v||on(i-1,y)||on(i+1,y)||on(i,y-1)||on(i,y+1)){q.fillStyle=v||'#2a2430';q.fillRect(i,y,1,1);}}}
  x.drawImage(c,0,0);const dy=m==='l'&&talk?1:0;TAL_FACE[k]({r:(a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b+dy,w,h);},ell(cx,cy,rx,ry,col){x.fillStyle=col;for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let i=Math.floor(cx-rx);i<=cx+rx;i++)if(((i-cx)/(rx+.3))**2+((y-cy)/(ry+.3))**2<=1)x.fillRect(i,y+dy,1,1);}},m,talk,bl);}
/* tests */
window.__talk=k=>{if(k)return talStart(k);return {on:!!tal,who:tal&&tal.k,ph:tal&&tal.ph,ch:tal&&tal.ch,i:tal&&tal.i,face:tal&&tal.m,text:tal&&tal.full,done:!!(tal&&tal.done),row:home&&home.tk?JSON.parse(JSON.stringify(home.tk)):null};};
window.__talkDone=k=>{delete talKept[k];Object.assign(talRow(k),{d:dyDay(),n:TAL_DAY});};   /* nothing more to tell today */
window.__talkSet=(k,o)=>{delete talKept[k];Object.assign(talRow(k),o);persist();};
