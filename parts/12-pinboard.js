/*84414de424*/




const PIN_MAX=100,PIN_COL=['#f2d16b','#f4a7b9','#8fd17c','#9fc4ef','#c9a6e8'];
let pins={host:null,list:[],hide:{},at:0,busy:false},pinCol=0;
const pinM=document.getElementById('pinM'),pinList=document.getElementById('pinList'),pinTxt=document.getElementById('pinTxt'),
pinGo=document.getElementById('pinGo'),pinHint=document.getElementById('pinHint'),pinWrite=document.getElementById('pinWrite'),pinCols=document.getElementById('pinCols');
const pinHost=()=>visiting?visiting.id:myId;
const pinSeenKey=()=>'garden-pins-seen-'+(myId||'me');

function pinShown(){const fr=new Set((V()&&V().fr)||[]);return pins.list.filter(n=>(fr.has(n.by)||n.by===pins.host)&&!isBlocked(n.by)&&!(pins.hide[n.by]&&pins.hide[n.by]>=n.at));}
async function pinLoad(force){
const host=pinHost();if(!host||!window.__pins)return;if(!force&&pins.host===host&&Date.now()-pins.at<60000)return;
if(pins.busy)return;pins.busy=true;
try{const [list,hide]=await Promise.all([window.__pins.list(host),window.__pins.hidden(host)]);if(pinHost()!==host)return;pins={host,list:list||[],hide:hide||{},at:Date.now(),busy:false};}
catch(e){}finally{pins.busy=false;}
if(pinM.classList.contains('show'))pinPaint();
}
const pinUnseen=()=>!visiting&&pins.host===myId&&pinShown().some(n=>n.by!==myId&&n.at>(+localStorage.getItem(pinSeenKey())||0));
function openPins(){pinM.classList.add('show');pinPaint();pinLoad(true);
if(!visiting){try{localStorage.setItem(pinSeenKey(),String(Date.now()));}catch(e){}}}
function pinDate(at){const d=new Date(at);return d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()];}
function pinPaint(){
const host=pinHost(),own=!visiting,shown=pinShown().sort((a,b)=>b.at-a.at),mine=pins.list.find(n=>n.by===myId&&host!==myId);
document.getElementById('pinT').textContent=own?'Your pinboard':(V().name||'Their')+'’s pinboard';

const fr=visiting&&myId&&((V().fr||[]).includes(myId));pinWrite.hidden=!visiting;
if(visiting){pinTxt.disabled=pinGo.disabled=!fr;
pinHint.textContent=!myId?'Sign in to leave a note.':!fr?'Only friends can leave a note here.':mine?'This is your note. Change it or take it back.':'Your note stays until you change it.';
if(document.activeElement!==pinTxt&&mine&&!pinTxt.value)pinTxt.value=mine.t;if(mine)pinCol=mine.c;
pinGo.textContent=mine?'Update note':'Pin it';document.getElementById('pinDel').hidden=!mine;}
pinCols.textContent='';PIN_COL.forEach((c,i)=>{const b=document.createElement('button');b.type='button';b.className='pincol'+(i===pinCol?' on':'');b.style.background=c;b.setAttribute('aria-label','Colour '+(i+1));
b.onclick=()=>{pinCol=i;pinPaint();};pinCols.appendChild(b);});
pinList.textContent='';

shown.forEach(n=>{const wrap=pgEl('div','pinwrap',''),card=document.createElement('div'),txt=cleanText(n.t);card.className='pinnote'+(txt.length>70?' xlong':txt.length>36?' long':'');card.style.background=PIN_COL[n.c]||PIN_COL[0];
card.appendChild(pgEl('div','pinpin',''));card.appendChild(pgEl('p','',txt));
const foot=pgEl('div','pinby','');foot.appendChild(pgEl('span','',n.n||'A friend'));foot.appendChild(pgEl('span','',pinDate(n.at)));card.appendChild(foot);wrap.appendChild(card);
if(n.by!==myId){const acts=pgEl('div','pinacts','');
if(own){const off=pgEl('button','','Take down');off.type='button';off.onclick=()=>pinTakeDown(n);acts.appendChild(off);}
const rep=pgEl('button','','Report');rep.type='button';rep.onclick=()=>{pinM.classList.remove('show');openReport({mode:'report',u:n.by,n:n.n||'',text:n.t,g:'pin'});};acts.appendChild(rep);
wrap.appendChild(acts);}
pinList.appendChild(wrap);});
const empty=document.getElementById('pinEmpty');empty.hidden=!!shown.length;
empty.textContent=pins.host!==host?'Loading…':own?'No notes yet. When friends visit, they can pin one here.':'No notes yet. Be the first.';
}
let pinSaving=0;
async function pinSave(){
const t=pinTxt.value.replace(/\s+/g,' ').trim().slice(0,PIN_MAX),host=pinHost();if(!visiting||!myId||!t||!window.__pins)return;
if(Date.now()-pinSaving<8000){pinHint.textContent='One moment…';return;}pinSaving=Date.now();
const n={t:cleanText(t),c:pinCol,n:(me().name||'').slice(0,14),at:Date.now()};pinGo.disabled=true;
const ok=await window.__pins.save(host,n);pinGo.disabled=false;
if(ok){pins.list=pins.list.filter(q=>q.by!==myId);pins.list.push(Object.assign({by:myId},n));pinHint.textContent='Pinned. '+(V().name||'They')+' will see it.';try{Sfx.paper();}catch(e){}}
else pinHint.textContent='It could not be pinned right now. Please try again.';
pinPaint();
}
async function pinTakeBack(){const host=pinHost();if(!visiting||!myId||!window.__pins)return;
if(await window.__pins.save(host,{t:'',c:0,n:'',at:Date.now()})){pins.list=pins.list.filter(q=>q.by!==myId);pinTxt.value='';pinHint.textContent='Your note is gone.';pinPaint();}}
async function pinTakeDown(n){if(visiting||!window.__pins)return;pins.hide[n.by]=n.at;pinPaint();await window.__pins.hide(pins.hide);}
pinGo.onclick=pinSave;document.getElementById('pinDel').onclick=pinTakeBack;
document.getElementById('pinX').onclick=()=>pinM.classList.remove('show');
pinTxt.addEventListener('input',()=>{const left=PIN_MAX-pinTxt.value.length;if(left<20)pinHint.textContent=left+' characters left';});


function drawPinboard(t){
const x0=80,y0=9;R(x0,y0,28,20,'#8a5a36');R(x0+1,y0+1,26,18,'#c99b5c');
[[3,3],[9,12],[16,6],[22,14],[5,15],[19,3],[12,9]].forEach(([a,b])=>R(x0+a,y0+b,1,1,'#bc966c'));
const shown=pins.host===pinHost()?pinShown().sort((a,b)=>b.at-a.at).slice(0,6):[],spots=[[3,3],[11,4],[19,3],[4,11],[12,11],[20,11]];
shown.forEach((n,i)=>{const [a,b]=spots[i];R(x0+a,y0+b,6,6,PIN_COL[n.c]||PIN_COL[0]);R(x0+a,y0+b+5,6,1,shade(PIN_COL[n.c]||PIN_COL[0],-.15));R(x0+a+2,y0+b,2,1,['#e8506c','#7a90c2','#3c8a3a'][i%3]);});
if(!shown.length){R(x0+11,y0+7,6,6,'#f6ead2');R(x0+13,y0+7,2,1,'#e8506c');}
if(pinUnseen()&&Math.floor(t*2)%2)R(x0+25,y0-1,3,3,'#e8506c');
}

setInterval(()=>{if(scene==='house'&&hroom===0)pinLoad(false);},5000);


window.__pins_t=()=>({open:pinM.classList.contains('show'),host:pins.host,n:pinShown().length,mine:!!pins.list.find(n=>n.by===myId&&pinHost()!==myId),write:!pinWrite.hidden,unseen:pinUnseen()});
