/*3eadbfd663*/







const pushPlug=()=>{try{return !SOLO&&window.Capacitor&&window.Capacitor.isPluginAvailable&&window.Capacitor.isPluginAvailable('GardenPush')?window.Capacitor.Plugins.GardenPush:null;}catch(e){return null;}};
const PUSH_ASKED='garden-push-asked';
let pushTok='';
function pushGot(r){if(r&&r.token&&r.token!==pushTok&&window.__push&&myId){pushTok=r.token;window.__push.save(r.token);}}

function pushAsk(){const P=pushPlug();if(!P||!myId||visiting||frOn())return;
try{if(localStorage.getItem(PUSH_ASKED))return;localStorage.setItem(PUSH_ASKED,String(Date.now()));}catch(e){return;}
setTimeout(()=>{P.ask().then(pushGot).catch(()=>{});},900);}

let pushStarted=false;
function pushStart(){if(pushStarted||!myId||!window.__push)return;const P=pushPlug();if(!P)return;pushStarted=true;
P.state().then(r=>{if(r&&r.granted)pushGot(r);}).catch(()=>{});}
function pushLetter(to){if(!pushPlug()&&!window.__pushTest)return;if(window.__push)window.__push.letter(to);pushAsk();}

function pushCrop(){if(!myId)return null;const m=vgMine(),now=vgNow(),beds=m.n||1;let first=Infinity;const at=[];
(m.p||[]).forEach((q,i)=>{if(!q||!q.c||vgBedOf(i)>=beds)return;const v=vegBy(q.c);if(!v)return;const t=q.t+v.ms;if(t<=now+60e3)return;at.push([t,v]);first=Math.min(first,t);});
if(!at.length)return null;
const near=at.filter(a=>a[0]<=first+5*60e3),kinds=new Set(near.map(a=>a[1].k));
const body=near.length===1?'Your '+near[0][1].n.toLowerCase()+' is ripe!':kinds.size===1?near.length+' '+near[0][1].n.toLowerCase()+' plants are ripe!':near.length+' crops are ripe in your garden!';
return {in:Math.round((first-now)/1000)+5,title:"Sisi's Garden",body};}
document.addEventListener('visibilitychange',()=>{const P=pushPlug();if(!P)return;
if(document.hidden){const c=pushCrop();if(c)P.later(Object.assign({id:'crop'},c)).catch(()=>{});}
else P.clear({id:'crop'}).catch(()=>{});});
setInterval(pushStart,4000);
window.__pushCrop=pushCrop;
