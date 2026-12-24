/* ================= ideas (feature requests) ================= */
// Players send ideas for the game; everyone can read them and give a heart. Sisi (the owner) can mark one
// as planned, done or hide it. Each player's ideas and hearts live in their own doc (gardens/<id>/x/ideas).
const ideasM=document.getElementById('ideasM');
let ideaDocs={}, ideaLoaded=0, myIdeas=null;
function ideaKey(by,id){return by+':'+id;}
async function loadIdeas(force){
  if(!window.__ideas||!myId)return;
  if(!force&&Date.now()-ideaLoaded<20000)return;ideaLoaded=Date.now();
  // everyone's ideas in one request (not one per garden)
  let all=window.__ideas.all?await window.__ideas.all().catch(()=>null):null;
  if(!all){const ids=[...new Set(gardensList.map(g=>g.id).concat([myId]))];const res=await Promise.all(ids.map(id=>window.__ideas.load(id).catch(()=>null)));all={};ids.forEach((id,i)=>{if(res[i])all[id]=res[i];});}
  ideaDocs=all;
  myIdeas=ideaDocs[myId]||{list:[],votes:[],st:{}};
  renderIdeas();ideaBadge();
}
function mine(){return myIdeas||(myIdeas={list:[],votes:[],st:{}});}
function saveIdeas(){ideaDocs[myId]=mine();if(window.__ideas)window.__ideas.save(mine());}
function nameOf(id){if(id===myId)return home?home.name:'You';const g=gardensList.find(x=>x.id===id);return g?g.data.name:'Someone';}
function allIdeas(){
  const st=(ideaDocs[OWNER_ID]&&ideaDocs[OWNER_ID].st)||{},votes={};
  Object.values(ideaDocs).forEach(d=>(d.votes||[]).forEach(k=>{votes[k]=(votes[k]||0)+1;}));
  const L=[];Object.entries(ideaDocs).forEach(([by,d])=>(d.list||[]).forEach(x=>{const k=ideaKey(by,x.id);L.push({by,id:x.id,k,text:x.text,t:x.t,st:st[k]||'',v:votes[k]||0});}));
  return L;
}
function renderIdeas(){
  const box=document.getElementById('ideaList');if(!box)return;box.innerHTML='';
  // portal build: ideas go to the gardeners only (nobody else reads them), so there is no list to show
  if(SOLO){box.hidden=true;return;}
  if(!window.__ideas||!myId){box.appendChild(el('div','empty','Wishes show up once you are signed in.'));return;}
  const owner=myId===OWNER_ID,my=mine();
  let L=allIdeas().filter(x=>x.st!=='hidden'||owner);
  const rank=x=>x.st==='done'?2:x.st==='hidden'?3:0;
  L.sort((a,b)=>rank(a)-rank(b)||b.v-a.v||b.t-a.t);
  if(!L.length){box.appendChild(el('div','empty','No wishes yet. Yours could be the first star.'));return;}
  L.forEach(x=>{
    const c=el('div','idea'+(x.st?' '+x.st:''));
    const top=el('div','itop');top.appendChild(el('span','iby',nameOf(x.by)));top.appendChild(el('span','iwhen',agoTxt(x.t)));
    if(x.st==='planned')top.appendChild(el('span','ist','planned'));if(x.st==='done')top.appendChild(el('span','ist','done'));if(x.st==='hidden')top.appendChild(el('span','ist','hidden'));
    c.appendChild(top);c.appendChild(el('div','itx',x.text));
    const row=el('div','irow');
    const voted=(my.votes||[]).includes(x.k),h=el('button','ivote'+(voted?' on':''),'♥ '+x.v);h.type='button';h.setAttribute('aria-label','Heart this wish');
    h.onclick=()=>{const m=mine();m.votes=voted?m.votes.filter(v=>v!==x.k):(m.votes||[]).concat([x.k]);saveIdeas();renderIdeas();};row.appendChild(h);
    if(x.by===myId){const d=el('button','ilink','Delete');d.type='button';d.onclick=()=>{if(!d.dataset.a){d.dataset.a=1;d.textContent='Tap again to delete';return;}const m=mine();m.list=m.list.filter(y=>y.id!==x.id);saveIdeas();renderIdeas();};row.appendChild(d);}
    if(owner)[['planned','Planned'],['done','Done'],['hidden','Hide']].forEach(([k,lab])=>{const b=el('button','ilink'+(x.st===k?' on':''),lab);b.type='button';
      b.onclick=()=>{const m=mine();m.st=m.st||{};if(m.st[x.k]===k)delete m.st[x.k];else m.st[x.k]=k;saveIdeas();renderIdeas();};row.appendChild(b);});
    c.appendChild(row);box.appendChild(c);});
}
document.getElementById('ideaF').addEventListener('submit',e=>{e.preventDefault();const i=document.getElementById('ideaIn'),t=nodot(i.value.trim()).slice(0,200);if(!t)return;
  if(SOLO){if(Date.now()-(ideaSent||0)<20000){wishSay('One wish at a time. Try again in a moment.');return;}ideaSent=Date.now();i.value='';
    wishSay('Off it goes! The gardeners read every wish.');wishCast();if(window.__play)window.__play.idea(t);return;}
  if(!myId||!window.__ideas){wishSay('Sign in to make a wish.');return;}
  const m=mine();m.list=(m.list||[]).concat([{id:Date.now().toString(36),text:t,t:Date.now()}]).slice(-30);saveIdeas();i.value='';wishSay('There it goes! Your wish is a star now.');wishCast();renderIdeas();});
let ideaSent=0;
/* ---------- players pick what grows next (a tip from a CrazyGames developer, Sisi 5 Dec 2026) ----------
   The team puts 3 or 4 options here; one tap is your vote, once per round. The totals come from the `play` function (no
   ids, just counts). When a round is decided the team builds the winner and starts a new round with a new id. */
const VOTE={id:'r1',q:'What should grow next?',o:[['pets','A pet for your garden'],['cinema','The cinema on the map'],['arcade','More arcade games'],['cook','Cooking what you grow']]};
let voteTot=null,voteAt=0;
function myVote(){try{return localStorage.getItem('garden-vote-'+VOTE.id)||'';}catch(e){return '';}}
async function loadVotes(){if(!window.__play||Date.now()-voteAt<30000)return;voteAt=Date.now();const s=await window.__play.stats();const v=s&&s.votes&&s.votes[VOTE.id];if(v&&typeof v==='object'){voteTot=v;renderVote();}}
function renderVote(){
  const box=document.getElementById('voteBox');if(!box)return;box.innerHTML='';
  if(!VOTE||!VOTE.o.length){box.hidden=true;return;}box.hidden=false;
  const mine=myVote(),tot=voteTot||{},sum=VOTE.o.reduce((a,[k])=>a+(+tot[k]||0),0);
  // shares in whole percent that add up to exactly 100 (largest remainder)
  const pcs={};if(sum){const raw=VOTE.o.map(([k])=>[k,(+tot[k]||0)*100/sum]);let left=100;raw.forEach(([k,v])=>{pcs[k]=Math.floor(v);left-=pcs[k];});
    raw.sort((a,b)=>(b[1]%1)-(a[1]%1)).slice(0,left).forEach(([k])=>pcs[k]++);}
  box.appendChild(el('div','vq',VOTE.q));const L=el('div','vo');
  VOTE.o.forEach(([k,lab])=>{const b=el('button','vopt'+(mine===k?' mine':''));b.type='button';
    if(mine){const pc=pcs[k]||0,bar=el('i','');bar.style.width=pc+'%';const sp=el('span','',lab);if(mine===k)sp.appendChild(el('em','vme','your vote'));b.append(bar,sp,el('b','',sum?pc+'%':''));b.disabled=true;}
    else{b.appendChild(el('span','',lab));b.onclick=()=>castVote(k);}
    L.appendChild(b);});
  box.appendChild(L);
  box.appendChild(el('div','vnote',mine?'Thanks for your vote! The gardeners build what most players pick.':'One tap is your vote. The gardeners build what most players pick.'));
}
function castVote(k){if(myVote())return;try{localStorage.setItem('garden-vote-'+VOTE.id,k);}catch(e){}
  voteTot=Object.assign({},voteTot||{});voteTot[k]=(+voteTot[k]||0)+1;try{Sfx.yay(.35);}catch(e){}renderVote();
  if(window.__play)window.__play.vote(VOTE.id,k).then(()=>{voteAt=0;setTimeout(loadVotes,1500);});}
/* ---------- the wishing sky in Help (Sisi, 24 Dec 2026: "more lore logical", "schönerer Zauberstab") ----------
   A magic wand over the garden at night. Every wish players made is a star up there (your own are golden); a new wish
   flies out of the wand and stays. Runs only while the card is open. */
const WISH_STAR=['.......#.......','......###......','......###......','.....#####.....','###############','.#############.','..###########..','...#########...',
  '...#########...','...#########...','..###########..','..#####.#####..','..###.....###..','.##.........##.'];
let wishWandC=null,wishT0=0,wishRaf=0,wishFrame=-1;
function wishSay(t){document.getElementById('ideasLead').textContent=t;}
function wishWand(){   /* drawn once: the star with its sleepy face, a bow, a candy-striped stick, an ink outline */
  if(wishWandC)return wishWandC;const n=44,c=document.createElement('canvas');c.width=c.height=n;const x=c.getContext('2d'),P=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(a,b,w,h);};
  for(let i=0;i<21;i++){P(25-i,16+i,3,2,Math.floor(i/3)%2?'#c9a6e8':'#fffdf7');P(27-i,17+i,1,1,Math.floor(i/3)%2?'#6a3aa0':'#c9a6e8');}
  P(3,37,4,4,'#ffd23f');P(3,37,2,1,'#fff1a8');P(6,39,1,2,'#dfa868');P(4,40,3,1,'#dfa868');
  WISH_STAR.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ch==='#')P(25+i,2+j,1,1,j>3&&((WISH_STAR[j+1]||'')[i+1]||'.')!=='#'&&i>6?'#f2a03a':'#ffd23f');}));
  P(32,3,1,3,'#fff1a8');P(27,6,4,1,'#fff1a8');P(30,8,1,2,'#2a2430');P(34,8,1,2,'#2a2430');P(32,10,1,1,'#2a2430');P(29,10,1,1,'#f4a7b9');P(35,10,1,1,'#f4a7b9');
  [[16,14],[23,21]].forEach(([a,b])=>{P(a,b+1,5,3,'#e8506c');P(a+1,b,3,5,'#e8506c');P(a+1,b+1,2,1,'#f4a7b9');});P(20,18,4,4,'#e8506c');P(21,19,2,2,'#f4a7b9');
  const d=x.getImageData(0,0,n,n).data,on=(i,j)=>i>=0&&j>=0&&i<n&&j<n&&d[(j*n+i)*4+3]>0;
  for(let j=0;j<n;j++)for(let i=0;i<n;i++)if(!on(i,j)&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)))P(i,j,1,1,'#17132e');
  return wishWandC=c;}
function wishStars(){try{return allIdeas().filter(q=>q.st!=='hidden').sort((a,b)=>b.t-a.t).slice(0,40);}catch(e){return [];}}
function wishDraw(t){
  const c=document.getElementById('wSky'),W0=Math.max(60,Math.round(c.clientWidth/3)),H0=Math.max(30,Math.round(c.clientHeight/3));
  if(c.width!==W0||c.height!==H0){c.width=W0;c.height=H0;}
  const x=c.getContext('2d'),P=(a,b,w,h,k)=>{x.fillStyle=k;x.fillRect(Math.round(a),Math.round(b),w,h);},f=Math.floor(t*6);
  P(0,0,W0,H0,'#221a42');
  const r=rng(7);for(let i=0;i<W0*.35;i++){const a=r()*W0,b=r()*(H0-16);P(a,b,1,1,(f+i*5)%23<3?'#fffdf7':'#6a3aa0');}
  /* the garden asleep below: two hills and the cottage with its light on */
  for(let i=0;i<W0;i++){const a=H0-9-Math.round(3*Math.sin(i/17+1)),b=H0-5-Math.round(2*Math.sin(i/11+4));P(i,a,1,H0,'#1f5a2e');P(i,b,1,H0,'#10241a');}
  const hx=W0-24,hy=H0-19;P(hx+9,hy-2,2,5,'#5a3420');for(let i=0;i<6;i++)P(hx-1+i,hy+5-i,14-2*i,1,'#8a5a36');P(hx+1,hy+6,10,7,'#cf9670');P(hx+3,hy+8,2,3,'#ffd23f');P(hx+7,hy+8,2,5,'#5a3420');
  for(let i=0;i<3;i++){const k=(t*.5+i/3)%1;P(hx+9+Math.round(Math.sin(k*5+i)),hy-4-k*9,k<.5?2:1,k<.5?2:1,'#6a3aa0');}
  /* the wand, bobbing; it dips when a wish flies off */
  const cast=wishT0?t-wishT0:9,wx=Math.round(W0/2)-24+(cast<.35?-3:cast<.6?2:0),wy=Math.round((H0-44)/2)-1+(cast<.35?3:Math.round(Math.sin(t*1.6)));
  const list=wishStars(),spot=i=>{const q=rng(i.k.split('').reduce((a,ch)=>a*31+ch.charCodeAt(0)|0,7));let a=q()*(W0/2-24);if(q()<.5)a=W0-1-a;return [Math.max(3,Math.min(W0-4,Math.round(a))),4+Math.round(q()*(H0-30))];};
  const twinkle=(a,b,k,big)=>{P(a,b-1,1,3,k);P(a-1,b,3,1,k);P(a,b,1,1,'#fffdf7');if(big){P(a,b-2,1,5,k);P(a-2,b,5,1,k);P(a,b,1,1,'#fffdf7');}};
  list.forEach((i,n)=>{if(n===0&&cast<1.5&&i.by===myId)return;const [a,b]=spot(i);twinkle(a,b,i.by===myId?'#ffd23f':'#9fc4ef',(f+n*7)%19<3);});
  x.drawImage(wishWand(),wx,wy);
  /* stardust trailing from the star */
  const col=['#ffd23f','#f4a7b9','#c9a6e8','#fffdf7','#9fc4ef'];for(let i=0;i<9;i++){const k=(t*.35+i/9)%1,a=wx+41+Math.sin(i*2.4)*5+k*9,b=wy+7+k*k*30+Math.cos(i*3)*4;
    if(k<.35&&i%3===0)twinkle(Math.round(a),Math.round(b),col[i%5]);else if(k<.9)P(a,b,k<.5?2:1,k<.5?2:1,col[i%5]);}
  if(cast<1.5&&cast>.35){const k=(cast-.35)/1.15,me=list[0]&&list[0].by===myId?spot(list[0]):[W0-10,5];
    for(let i=5;i>=0;i--){const q=Math.max(0,k-i*.05),a=wx+32+(me[0]-wx-32)*q,b=wy+8+(me[1]-wy-8)*q-Math.sin(q*Math.PI)*8;if(i)P(a,b,i<3?2:1,i<3?2:1,col[i%5]);else twinkle(Math.round(a),Math.round(b),'#ffd23f',true);}}
}
function wishTick(now){if(!help.classList.contains('show')){wishRaf=0;return;}wishRaf=requestAnimationFrame(wishTick);
  const f=Math.floor(now/80);if(f===wishFrame)return;wishFrame=f;wishDraw(now/1000);}
function wishOpen(){wishSay('Psst … what is this game missing? Wish for it, and it might just grow here.');
  loadIdeas();if(matchMedia('(prefers-reduced-motion:reduce)').matches){wishDraw(1);return;}if(!wishRaf)wishRaf=requestAnimationFrame(wishTick);}
function wishCast(){try{Sfx.yay(.35);}catch(e){}if(matchMedia('(prefers-reduced-motion:reduce)').matches)wishDraw(1);else wishT0=performance.now()/1000;}
function openIdeas(){help.classList.remove('show');ideasM.classList.add('show');renderVote();loadVotes();renderIdeas();loadIdeas(true);
  if(myId===OWNER_ID){try{localStorage.setItem('ideas-seen',String(Date.now()));}catch(e){}ideaBadge();}}
/* the list of wishes and the vote: only Sisi opens it, by tapping the sky (24 Dec 2026: no links on the card) */
if(!SOLO)document.getElementById('wSky').onclick=()=>{if(myId===OWNER_ID)openIdeas();};
window.__wishes=openIdeas;
document.getElementById('bHelp').addEventListener('click',wishOpen);
document.getElementById('ideasNo').onclick=()=>ideasM.classList.remove('show');
ideasM.addEventListener('click',e=>{if(e.target===ideasM)ideasM.classList.remove('show');});
// Sisi gets a little number on the ? button when someone sent a new idea
function ideaBadge(){if(myId!==OWNER_ID)return;let seen=0;try{seen=+localStorage.getItem('ideas-seen')||0;}catch(e){}
  const n=allIdeas().filter(x=>x.by!==myId&&x.t>seen).length,b=document.getElementById('bHelp');b.classList.toggle('req',n>0);b.dataset.n=n||'';}
setInterval(()=>{if(myId===OWNER_ID&&!document.hidden)loadIdeas();},120000);
setTimeout(()=>{if(myId===OWNER_ID)loadIdeas(true);},8000);
