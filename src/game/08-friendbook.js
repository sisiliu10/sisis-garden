/* ================= friend book (Freundebuch) ================= */
// Who is a friend, usernames, requests, the search and invites. The book itself (pages, photos, stickers) is 10-book.js.
const FB_Q=[['bday','Birthday']];
let fbPage=null;   /* the open page: null = the list, 'me', a friend's id, 'us:<id>', 'ask', 'invite' */
function agoTxt(t){if(!t)return '';const m=(Date.now()-t)/6e4,d=m/1440;if(m<15)return 'just now';if(m<60)return Math.round(m/5)*5+' min ago';if(m<24*60&&new Date(t).toDateString()===new Date().toDateString())return Math.floor(m/60)+(Math.floor(m/60)===1?' hour ago':' hours ago');
  if(d<2&&new Date(t).toDateString()===new Date(Date.now()-864e5).toDateString())return 'yesterday';if(d<30)return Math.max(1,Math.round(d))+' days ago';
  return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});}
function avatarCv(look,cls){const c=document.createElement('canvas');c.width=20;c.height=30;c.className=cls||'fbav';const keep=X;
  try{X=c.getContext('2d');drawAvatar(X,10,28,look,{shadow:false,t:0});}catch(e){}finally{X=keep;}return pxCanvas(c);}
// friends: both sides have each other in fr. a request: they have me, I don't have them (and I did not decline)
function myFr(){return (home&&home.fr)||[];}
function isFriend(gd){return myFr().includes(gd.id)&&(gd.data.fr||[]).includes(myId);}
function isPending(gd){return myFr().includes(gd.id)&&!(gd.data.fr||[]).includes(myId);}
function incoming(){if(!home||!myId)return [];const dec=home.fdecl||[];
  return gardensList.filter(gd=>gd.id!==myId&&(gd.data.fr||[]).includes(myId)&&!myFr().includes(gd.id)&&!dec.includes(gd.id));}
// someone who joined through my invite link is my friend straight away
function autoAccept(){if(!home||!myId)return;incoming().filter(gd=>gd.data.inv===myId).forEach(gd=>addFriend(gd.id));}
function updateReqBadge(){autoAccept();const n=incoming().length,b=document.getElementById('bGardens');b.classList.toggle('req',n>0);b.dataset.n=n||'';
  if(gardensM.classList.contains('show')&&!fbPage)renderGardens(true);}
function fbVisible(){const fr=myFr();
  return gardensList.filter(gd=>gd.id!==myId&&(gd.data.owner||gd.data.listed||fr.includes(gd.id)||(gd.data.fr||[]).includes(myId)||(visiting&&visiting.id===gd.id)));}
function lastAround(d){return Math.max(d.seen||0,d.saved||0);}
function fbStatus(gd){if(onlineIds().has(gd.id))return {on:true,t:'here now'};const t=lastAround(gd.data);return {on:false,t:t?'last around '+agoTxt(t):'not around yet'};}
function el(tag,cls,txt){const e=document.createElement(tag);if(cls)e.className=cls;if(txt!==undefined)e.textContent=txt;return e;}
function handleTaken(h){return gardensList.some(gd=>gd.id!==myId&&gd.data.handle===h);}
function handleError(h){if(!/^[a-z0-9_]{3,15}$/.test(h))return 'Use 3 to 15 letters, numbers or _';if(handleTaken(h))return '@'+h+' is taken';return '';}
function suggestHandle(){const b=(home&&home.name||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[^a-z0-9_]/g,'').slice(0,12)||'gardener';
  let h=b.length<3?b+'_gr':b,i=1;while(handleTaken(h)&&i<99){h=(b+i).slice(0,15);i++;}return h;}

// full: with the time of day for yesterday too (the friend's page has room for it, the list doesn't)
function deAgo(t,full){if(!t)return '';const m=(Date.now()-t)/6e4,d=m/1440;if(m<15)return 'just now';if(m<60)return Math.min(55,Math.round(m/5)*5)+' min ago';
  if(m<24*60&&new Date(t).toDateString()===new Date().toDateString())return 'today '+new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'});
  if(d<2&&new Date(t).toDateString()===new Date(Date.now()-864e5).toDateString())return 'yesterday'+(full?' '+new Date(t).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'}):'');if(d<30)return Math.max(2,Math.round(d))+' days ago';
  return new Date(t).toLocaleDateString('en-GB',{day:'numeric',month:'short'});}
function fbStatusDe(gd,full){if(onlineIds().has(gd.id))return {on:true,t:'in the garden now'};const t=lastAround(gd.data);return {on:false,t:t?deAgo(t,full):''};}

/* a friend comes or goes: the open book says so right away (Sisi, 28 Dec 2026: "1 sek nachdem ich nicht mehr in der App bin").
   Not while you type in the book, a new picture of the page would throw your words away. */
let fbOnWas=new Set();
setInterval(()=>{if(!started||document.hidden)return;const on=onlineIds();let ch=false;
  myFr().forEach(id=>{if(on.has(id)===fbOnWas.has(id))return;ch=true;if(!on.has(id)){const gd=gardensList.find(x=>x.id===id);if(gd)gd.data.seen=Date.now();}});
  if(!ch)return;const a=document.activeElement;
  if(gardensM.classList.contains('show')){if(a&&/^(INPUT|TEXTAREA)$/.test(a.tagName)&&gardensM.contains(a))return;renderGardens(true);}
  fbOnWas=on;},500);

/* ---------- find a player (Sisi, 25 Dec 2026: "search for other users that have an account") ----------
   One field on top of the friend book. It looks through all gardens by name or username and shows only what is public
   anyway: avatar, garden name, username. A tap opens the player's page (visit, friend request), "Add" asks right away. */
const fbFindIn=document.getElementById('gFind'),fbNorm=x=>String(x||'').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
let fbFindT=0,fbFound='';   // fbFound: the last word the database has answered
function fbFindQ(){return fbNorm(fbFindIn.value).replace(/^@/,'');}
function fbFindClear(){fbFindIn.value='';fbFound='';fbFindRender();}
function fbFindList(q){const on=onlineIds();
  const rank=g=>{const h=g.data.handle||'',n=fbNorm(g.data.name);
    if(h===q||n===q)return isFriend(g)?0:1;
    return h.startsWith(q)||n.startsWith(q)?2:q.length>2&&n.includes(q)?3:9;};
  return gardensList.filter(g=>g.id!==myId&&g.data&&!isBlocked(g.id)).map(g=>[rank(g),g]).filter(x=>x[0]<9)
    .sort((a,b)=>a[0]-b[0]||on.has(b[1].id)-on.has(a[1].id)||lastAround(b[1].data)-lastAround(a[1].data)).slice(0,12).map(x=>x[1]);}
function fbFindRender(){const box=document.getElementById('fbPrev'),q=fbFindQ(),on=q.length>1&&!!db;
  document.getElementById('gFindX').hidden=!fbFindIn.value;box.hidden=!on;gardensM.classList.toggle('finding',on);box.textContent='';if(!on)return;
  // ask the database (all gardens, not only the ones loaded here), a moment after the last key press
  if(fbFound!==q){clearTimeout(fbFindT);fbFindT=setTimeout(async()=>{await findGardens(fbFindIn.value.trim());if(fbFindQ()===q){fbFound=q;fbFindRender();}},250);}
  const list=fbFindList(q);
  if(!list.length){box.appendChild(el('div','fpnone',fbFound!==q?'Looking …':'Nobody found.'));return;}
  list.forEach(gd=>{const r=el('div','fprow'),go=el('button','fpgo');go.type='button';go.appendChild(avatarCv(gd.data.look,'fbav sm'));
    const tx=el('span','fptx');tx.appendChild(el('b','',gd.data.name));if(gd.data.handle)tx.appendChild(el('span','','@'+gd.data.handle));go.appendChild(tx);
    go.onclick=()=>{fbFindIn.blur();openFb(gd.id);};r.appendChild(go);
    if(isFriend(gd))r.appendChild(el('span','fpst','Friend'));else if(isPending(gd))r.appendChild(el('span','fpst','Request sent'));
    else if(home){const a=el('button','fkbt',(gd.data.fr||[]).includes(myId)?'Accept':'Add');a.type='button';a.setAttribute('aria-label',a.textContent+' '+gd.data.name);
      a.onclick=()=>{addFriend(gd.id);updateReqBadge();renderGardens(true);};r.appendChild(a);}
    box.appendChild(r);});}
fbFindIn.addEventListener('input',fbFindRender);
document.getElementById('gFindX').onclick=()=>{fbFindClear();fbFindIn.focus();};
document.getElementById('gFindB').onclick=()=>{const f=document.getElementById('gFindF');f.hidden=!f.hidden;fbFindClear();if(!f.hidden)fbFindIn.focus();};
document.getElementById('gFindF').onsubmit=e=>{e.preventDefault();fbFindIn.blur();};   // Enter only puts the phone's keyboard away
/* ---------- invites (Sisi, 10 Dec 2026): bring an online friend to where you are. Only over the live lobby, only while both
   are in the game; nothing is stored or sent anywhere else. A friend's invite shows as a small card with Go and Not now. ---- */
const invSent={};
// where you are, as a place an invite can lead to
function invPlaceNow(){if(scene==='house'&&hroom===2)return 'arc';if(scene==='island')return 'isle';
  if(scene==='garden'||scene==='house'){const g=visiting?visiting.id:myId;if(!g)return '';return 'g:'+g+(scene==='house'&&hroom===5?':cafe':scene==='house'&&hroom===4?':forest':'');}
  return '';}
function invPlaceTxt(pl,me){if(pl==='arc')return 'the arcade';if(pl==='isle')return 'the Idea Island';
  const [,g,r]=pl.split(':'),gd=(gardensList||[]).find(x=>x.id===g);
  if(r==='cafe')return 'Café Puck';if(r==='forest')return 'the forest';
  return g===me?(me===myId?'my garden':'your garden'):(gd?gd.data.name+'’s garden':'a garden');}
// a friend's invite: a card, one at a time, gone after half a minute
const invCard=document.createElement('div');invCard.className='invcard';invCard.hidden=true;invCard.setAttribute('role','alert');
invCard.innerHTML='<div class="invav"></div><div class="invb"><p class="invt"></p><div class="inva"><button type="button" class="fbtn red invgo">Go</button><button type="button" class="fbtn fpaper invno">Not now</button></div></div>';
document.body.appendChild(invCard);let invTimer=null,invNow=null;
function invShow(from,pl){const gd=(gardensList||[]).find(x=>x.id===from);
  if(!gd||!isFriend(gd)||isBlocked(from)||SOLO)return;   // only friends, never someone you blocked
  if(invPlaceNow()===pl)return;   // already there
  if(pl.endsWith(':date')&&!hrtIsFriend(from))return;
  const avb=invCard.querySelector('.invav');avb.textContent='';try{avb.appendChild(avatarCv(gd.data.look,'fbav'));}catch(e){}   // who is inviting, at a glance (Vera)
  const dt=pl.endsWith(':date');invNow={from,pl};invCard.querySelector('.invt').textContent=(gd.data.name||'A friend')+(dt?' asks you on a date at Café Puck.':' invites you to '+invWhere(pl,from)+'.');
  invCard.querySelector('.invgo').textContent=dt?'Yes!':'Go';
  invCard.hidden=false;try{Sfx.pop?Sfx.pop():Sfx.bub(.5);}catch(e){}clearTimeout(invTimer);invTimer=setTimeout(invHide,30000);}
// the place, as the invited friend reads it
function invWhere(pl,from){if(pl==='arc:bee')return 'fly together in Bee Flight';if(pl==='arc')return 'the arcade';if(pl==='isle')return 'the Idea Island';
  const [,g,r]=pl.split(':');if(r==='cafe')return 'Café Puck';if(r==='forest')return 'the forest';
  if(g===myId)return 'your garden';if(g===from)return 'their garden';const o=(gardensList||[]).find(x=>x.id===g);return o?o.data.name+'’s garden':'a garden';}
function invHide(){invCard.hidden=true;invNow=null;clearTimeout(invTimer);}
function invGo(pl){const room=pl.startsWith('g:')?pl.split(':')[2]:'';
  try{gardensM.classList.remove('show');}catch(e){}
  if(pl==='arc'){goScene('arcade');return;}if(pl==='arc:bee'){goScene('arcade');setTimeout(()=>{if(scene==='house'&&hroom===2&&arcK!=='bee')openArcade('bee');},900);return;}if(pl==='isle'){if(!ISLE_OFF)goScene('island');return;}
  const g=pl.split(':')[1],then=()=>{if(room)setTimeout(()=>goScene(room),450);};
  if(g===myId){goHome();then();return;}
  const gd=(gardensList||[]).find(x=>x.id===g);if(gd){visit(gd);then();}else toast('That garden isn’t loaded yet. Try again in a moment.',2600);}
invCard.querySelector('.invgo').onclick=()=>{const n=invNow;invHide();if(n){if(n.pl.endsWith(':date'))dateGo(n.pl);else invGo(n.pl);}};
invCard.querySelector('.invno').onclick=invHide;
if(window.__gardens&&window.__gardens.onInvite)window.__gardens.onInvite(invShow);
window.__invite={befriend:id=>{if(home){home.fr=[...new Set(myFr().concat([id]))];}},why:f=>{const g=(gardensList||[]).find(x=>x.id===f);return {list:(gardensList||[]).length,found:!!g,friend:!!(g&&isFriend(g)),blocked:isBlocked(f),me:myId,mine:myFr()};},place:()=>invPlaceNow(),show:(f,p)=>invShow(f,p),card:()=>invCard.hidden?null:invCard.querySelector('.invt').textContent,go:p=>invGo(p)};
