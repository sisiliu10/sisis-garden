/* ================= Game Center in the iOS app (Sisi, 27 Dec 2026: "Ja mach das") =================
   Only in the app (plugin GameCenter in app/ios/App/App/CapacitorView.swift). Apple signs the player in at the start with
   its own banner; after that: a new best in an arcade game goes to its leaderboard (`arcRecord` calls gcScore), the garden
   level to its own board, and a few moments of the loop are achievements (`gcAch`). "Trophies" in the menu opens Apple's
   Game Center screen. The same ids must exist in App Store Connect (docs/APPSTORE.md); an unknown id is simply ignored.
   What was already sent is remembered on the device, so nothing is sent twice. */
const GC_BOARDS={bee:'garden.lb.bee',rain:'garden.lb.rain',hive:'garden.lb.hive',crush:'garden.lb.crush',hang:'garden.lb.hang',quiz:'garden.lb.quiz',level:'garden.lb.level'};
const GC_ACH={harvest:'garden.ach.harvest',golden:'garden.ach.golden',fish:'garden.ach.fish',letter:'garden.ach.letter',heart:'garden.ach.heart',lv5:'garden.ach.lv5',lv10:'garden.ach.lv10',lv14:'garden.ach.lv14'};
const gcPlug=()=>{try{return !SOLO&&window.Capacitor&&window.Capacitor.isPluginAvailable&&window.Capacitor.isPluginAvailable('GameCenter')?window.Capacitor.Plugins.GameCenter:null;}catch(e){return null;}};
let gcOn=false,gcTried=false,gcSent=null;
const gcKey=()=>'garden-gc-'+(myId||'me');
function gcMem(){if(!gcSent){try{gcSent=JSON.parse(localStorage.getItem(gcKey()))||{};}catch(e){gcSent={};}}return gcSent;}
function gcKeep(){try{localStorage.setItem(gcKey(),JSON.stringify(gcSent||{}));}catch(e){}}
function gcScore(k,v){const id=GC_BOARDS[k],P=gcPlug();v=Math.floor(v||0);if(!id||!P||!gcOn||v<=0)return;const m=gcMem();if((m[id]||0)>=v)return;
  P.score({id,value:v}).then(r=>{if(r&&r.ok){gcMem()[id]=Math.max(gcMem()[id]||0,v);gcKeep();}}).catch(()=>{});}
function gcAch(k){const id=GC_ACH[k],P=gcPlug();if(!id||!P||!gcOn||visiting&&k!=='letter')return;const m=gcMem();if(m[id])return;
  P.achieve({id}).then(r=>{if(r&&r.ok){gcMem()[id]=1;gcKeep();}}).catch(()=>{});}
/* the garden level: its board and the three level achievements */
function gcLevel(){if(!gcOn||!myId)return;const l=vgLevel();gcScore('level',l);if(l>=5)gcAch('lv5');if(l>=10)gcAch('lv10');if(l>=14)gcAch('lv14');}
/* after sign-in: everything the player already has (bests from before the app, level) */
function gcCatchUp(){const b=arcMe().best||{};for(const k in GC_BOARDS)if(b[k])gcScore(k,b[k]);gcLevel();}
function gcStart(){if(gcTried||!myId)return;const P=gcPlug();if(!P)return;gcTried=true;
  P.auth().then(r=>{gcOn=!!(r&&r.ok);if(gcOn){gcBtn();gcCatchUp();}}).catch(()=>{});}
setInterval(gcStart,3000);
/* "Trophies" in the menu, beside Music and Help: a small gold cup */
const GC_ART=P=>{const g='#f2c94c',l='#fff3b0',d='#c9962a';
  P(3,2,10,1,g);P(3,3,10,4,g);P(4,7,8,1,g);P(5,8,6,1,g);P(7,9,2,2,d);P(5,11,6,1,g);P(4,12,8,2,d);
  P(1,3,2,1,g);P(1,4,1,2,g);P(2,6,1,1,g);P(13,3,2,1,g);P(14,4,1,2,g);P(13,6,1,1,g);
  P(4,3,2,4,l);P(5,12,3,1,g);P(11,3,1,4,d);};
let gcMade=false;
function gcBtn(){if(gcMade)return;const box=document.getElementById('barM');if(!box)return;gcMade=true;
  const c=document.createElement('div');c.className='bmc';const b=document.createElement('button');b.type='button';b.className='btn hst';b.id='bTrophy';b.setAttribute('aria-label','Trophies');
  b.style.backgroundImage='url('+hudSticker(GC_ART)+')';const w=document.createElement('b');w.textContent='Trophies';c.append(b,w);box.appendChild(c);
  b.onclick=()=>{box.hidden=true;const P=gcPlug();if(P)P.show({}).catch(()=>{});};}
window.__gc=()=>({on:gcOn,sent:Object.assign({},gcMem())});
