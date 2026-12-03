/* ================= safety: block and report (App Store guideline 1.2, Sisi, 3 Dec 2026) =================
   Block: a blocked player disappears for you everywhere: their figure, chat lines and bubbles, what they do to you
   (push, balloon, kiss), their garden in the lists and their friend requests. A friendship ends. The list is private
   (data/users/<you>/block); Help shows it, with a way to undo.
   Report: a player, a chat line or a garden goes to the garden keeper through the agents function. It is stored where
   only the keeper can read it and mailed to her, so it can be handled within a day. The same form writes to the keeper
   (the in-app contact Apple asks for; no address in the game).
   Filter: chat lines and names pass a small filter that masks slurs and the worst swearing. */
let blocks=[],blkSet=new Set(),blkAt=0,blkK='';
const blkKey=()=>'garden-block-'+(myId||'me');
function blkLoad(){
  if(blkK===blkKey())return;blkK=blkKey();blocks=[];blkAt=0;
  try{const o=JSON.parse(localStorage.getItem(blkK));if(o&&Array.isArray(o.list)){blocks=o.list.filter(b=>b&&typeof b.u==='string');blkAt=+o.at||0;}}catch(e){}
  blkSet=new Set(blocks.map(b=>b.u));
  if(window.__safety&&myId){const k=blkK;window.__safety.blocks().then(d=>{
    if(!d||blkK!==k)return;if((+d.at||0)>blkAt){blocks=(d.list||[]).filter(b=>b&&typeof b.u==='string');blkAt=+d.at||0;blkSet=new Set(blocks.map(b=>b.u));blkKeep();blkApply();}
    else if(blkAt>(+d.at||0))window.__safety.saveBlocks(blocks,blkAt);}).catch(()=>{});}
}
function isBlocked(u){blkLoad();return !!u&&blkSet.has(String(u));}
const peerUid=p=>p&&(p.by||(p.presence&&typeof p.presence.u==='string'?p.presence.u:''))||'';
function blkKeep(){try{localStorage.setItem(blkKey(),JSON.stringify({list:blocks,at:blkAt}));}catch(e){}}
function blkSave(){blkAt=Date.now();blkSet=new Set(blocks.map(b=>b.u));blkKeep();if(window.__safety&&myId)window.__safety.saveBlocks(blocks,blkAt).catch(()=>{});}
function blockUser(u,n){
  u=String(u||'');if(!u||u===myId||isBlocked(u))return;
  blocks.push({u,n:String(n||'').slice(0,30),t:Date.now()});blocks=blocks.slice(-300);blkSave();blkApply(u);
}
function unblockUser(u){blkLoad();blocks=blocks.filter(b=>b.u!==u);blkSave();try{refreshGardens();}catch(e){}renderBlocked();}
// what a block changes right away
function blkApply(u){
  gardensList=gardensList.filter(gd=>!isBlocked(gd.id));
  if(home&&u){home.fr=(home.fr||[]).filter(x=>x!==u);home.fdecl=[...new Set((home.fdecl||[]).concat([u]))].slice(-200);persist();}
  if(visiting&&isBlocked(String(visiting.id)))goHome();
  chatMem=chatMem.filter(m=>!m.u||!isBlocked(m.u));if(chatOpen())renderChat();
  try{updateReqBadge();}catch(e){}
  renderBlocked();
}

/* ---------- the filter ---------- */
// stems are masked with whatever follows them; short words only on their own
const BAD_STEM=['fuck','motherfuck','cunt','bitch','whore','slut','faggot','nigger','nigga','retard','fotze','hurensohn','schlampe','wichser','arschloch','missgeburt','schwuchtel','kanake'];
const BAD_WORD=['fag','fags','kys','hure','huren','fick','ficken','ficker','fickt','spast','spasti','neger'];
const BAD_RE=new RegExp('(^|[^a-zäöüß])((?:'+BAD_STEM.join('|')+')[a-zäöüß]*|(?:'+BAD_WORD.join('|')+')(?=[^a-zäöüß]|$))','gi');
function cleanText(s){return String(s==null?'':s).replace(BAD_RE,(m,a,w)=>a+w.charAt(0)+'*'.repeat(w.length-1));}

/* ---------- the form: report someone, block someone, or write to the keeper ---------- */
const repM=document.getElementById('repM');
const REP_WHY=[['chat','Something they wrote'],['name','Their name'],['act','How they behave'],['garden','Their garden'],['other','Something else']];
let rep=null;   // {mode:'report'|'block'|'keeper', u, n, text, g, why}
function openReport(o){
  rep=Object.assign({mode:'report',u:'',n:'',text:'',g:'',why:o&&o.text?'chat':''},o);closeActMenu();
  const T=document.getElementById('repT'),Sx=document.getElementById('repS'),W=document.getElementById('repWhy'),N=document.getElementById('repNote'),BL=document.getElementById('repBlkL'),B=document.getElementById('repBlk'),go=document.getElementById('repGo'),done=document.getElementById('repDone');
  const who=rep.n||'this player';done.hidden=true;go.hidden=false;go.disabled=false;N.value='';N.hidden=rep.mode==='block';W.textContent='';W.hidden=rep.mode!=='report';
  document.getElementById('repNo').textContent='Cancel';
  if(rep.mode==='keeper'){T.textContent='Write to the garden keeper';Sx.textContent='A question, an idea, or something that went wrong. The garden keeper reads every message.';N.placeholder='Your message';go.textContent='Send';BL.hidden=true;}
  else if(rep.mode==='block'){T.textContent='Block '+who+'?';Sx.textContent='You won’t see them, their messages or their garden anymore. You can undo this in Help.';go.textContent='Block';BL.hidden=true;}
  else{
    T.textContent='Report '+who;Sx.textContent=rep.text?'“'+rep.text+'”':'What is wrong?';N.placeholder='What happened? (optional)';go.textContent='Send report';
    REP_WHY.forEach(([k,l])=>{const b=document.createElement('button');b.type='button';b.className='repc'+(rep.why===k?' on':'');b.textContent=l;b.setAttribute('aria-pressed',rep.why===k?'true':'false');
      b.onclick=()=>{rep.why=k;W.querySelectorAll('.repc').forEach(x=>{const on=x===b;x.classList.toggle('on',on);x.setAttribute('aria-pressed',on?'true':'false');});};W.appendChild(b);});
    BL.hidden=!rep.u||rep.u===myId;B.checked=true;document.getElementById('repBlkT').textContent='Also block '+who;
  }
  repM.classList.add('show');
}
function closeReport(){repM.classList.remove('show');rep=null;}
document.getElementById('repNo').onclick=closeReport;
repM.addEventListener('click',e=>{if(e.target===repM)closeReport();});
document.getElementById('repGo').onclick=async()=>{
  if(!rep)return;const go=document.getElementById('repGo'),done=document.getElementById('repDone'),note=document.getElementById('repNote').value.trim().slice(0,500),r=rep;
  const finish=msg=>{done.textContent=msg;done.hidden=false;go.hidden=true;document.getElementById('repNo').textContent='Close';};
  if(r.mode==='block'){blockUser(r.u,r.n);finish(r.n?r.n+' is blocked.':'Blocked.');return;}
  if(r.mode==='keeper'&&!note){document.getElementById('repNote').focus();return;}
  if(r.mode==='report'&&!r.why){document.getElementById('repWhy').classList.add('need');setTimeout(()=>document.getElementById('repWhy').classList.remove('need'),700);return;}
  // a block happens at once, also when the report cannot be sent right now
  if(r.mode==='report'&&r.u&&document.getElementById('repBlk').checked)blockUser(r.u,r.n);
  go.disabled=true;go.textContent='Sending…';
  let res=null;try{res=window.__safety?await window.__safety.report({about:r.u,name:r.n,why:r.mode==='keeper'?'keeper':r.why,text:r.text,note,g:r.g||gardenKey()}):null;}catch(e){}
  if(res&&res.ok)finish(r.mode==='keeper'?'Thank you. Your message is with the garden keeper.':'Thank you. The garden keeper looks at every report within a day.');
  else{go.disabled=false;go.textContent=r.mode==='keeper'?'Send':'Send report';finish(res&&res.error==='limit'?'That was a lot of reports today. Please try again tomorrow.':'It could not be sent right now. Please try again later.');go.hidden=false;}
};

/* ---------- in Help: who you blocked, and a way to write to the keeper ---------- */
function renderBlocked(){
  const box=document.getElementById('hBlk');if(!box)return;box.textContent='';blkLoad();
  if(!blocks.length){box.hidden=true;return;}box.hidden=false;
  const h=document.createElement('div');h.className='hblkh';h.textContent='Blocked';box.appendChild(h);
  blocks.slice().reverse().forEach(b=>{const r=document.createElement('div');r.className='hblkr';const n=document.createElement('span');n.textContent=b.n||'A player';
    const u=document.createElement('button');u.type='button';u.className='btn';u.textContent='Unblock';u.onclick=()=>unblockUser(b.u);r.append(n,u);box.appendChild(r);});
}
document.getElementById('bKeeper').onclick=()=>{document.getElementById('help').classList.remove('show');openReport({mode:'keeper'});};
new MutationObserver(()=>{if(document.getElementById('help').classList.contains('show'))renderBlocked();}).observe(document.getElementById('help'),{attributes:true,attributeFilter:['class']});

// automated checks
window.__blocked=u=>isBlocked(u);
window.__fakeChat=(u,n,text)=>logChat({t:Date.now(),n:cleanText(n),text:cleanText(text),u});
