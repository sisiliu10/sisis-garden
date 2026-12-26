/* ================= typing on a phone: you stay in the picture (Sisi, 25 Dec 2026: "when I type I don't see my character") =================
   The keyboard pushes the page up, so what stands high on the screen (you, mostly) was gone and the chat window covered the
   rest. While the keyboard is up the window rests: what is said stands in the bubbles over the heads, only the line to type
   stays, right above the keys. The picture slides down by `chatShift` (CSS px, never further than the keyboard pushed it, so
   no edge shows) until you, and a friend near you, stand in the free part. A friend's line you can't see over their head
   comes as one small paper above the field (`chatFar`). With the keyboard gone the window with everything said is back. */
let chatShift=0,ckGoal=0,ckSince=0,ckSeen=0,ckKey='',ckV=0;
const CK_ROOM=100;   /* CSS px over your feet: you and a bubble of two lines */
function ckTyping(){return document.activeElement===chatIn&&chatOpen()&&innerWidth<=1100&&matchMedia('(pointer:coarse)').matches;}
/* the free part of the screen, in the page's own CSS px; null while no keyboard is up */
function ckFree(){const v=window.visualViewport;if(!v||v.scale>1.05)return null;const h=Math.max(innerHeight,document.documentElement.clientHeight);
  if(v.height>h-120)return null;return {top:v.offsetTop,bot:v.offsetTop+v.height,h};}
function ckEnd(){ckSince=0;ckKey='';document.body.classList.remove('chatKb','chatFar');document.body.style.removeProperty('--kby');}
function ckApply(px){const v=px?'0 '+snapPx(px):'';if(cvs.style.translate!==v)[cvs,out,worldEl].forEach(e=>{e.style.translate=v;});}
function chatViewTick(dt){
  const now=performance.now();let F=null;
  if(ckTyping()){
    if(!ckSince){ckSince=now;ckSeen=0;browseY=null;cfBrowse=false;wdBrowse=false;scrollFling=null;}   /* the view comes back to you */
    F=ckFree();if(F)ckSeen=now;
    /* the keys need a moment to come; none after that (a real keyboard on a tablet): the window as always */
    const on=!!F||!ckSeen&&now-ckSince<700||ckSeen&&now-ckSeen<250;document.body.classList.toggle('chatKb',on);
  }else if(ckSince)ckEnd();
  ckGoal=0;
  if(F){
    const bar=document.getElementById('chatbar'),ky=Math.round(F.bot-10-bar.offsetTop-bar.offsetHeight)+'px';
    if(document.body.style.getPropertyValue('--kby')!==ky)document.body.style.setProperty('--kby',ky);
    const top=F.top+SAT+8,bot=F.bot-10-bar.offsetHeight-14,sc=scene;
    const y=p=>scrXY(sc,p.x,p.y)[1],x=p=>scrXY(sc,p.x,p.y)[0],me=y(av);
    const all=livePeers().filter(p=>p.scene===sc),near=all.filter(p=>Math.abs(y(p)-me)<bot-top-CK_ROOM).sort((a,b)=>Math.abs(y(a)-me)-Math.abs(y(b)-me))[0];
    const hi=near?Math.min(me,y(near)):me,lo=near?Math.max(me,y(near)):me,ok=s=>hi+s>=top+CK_ROOM-1&&lo+s<=bot+1,key=[F.top,F.bot,near?near.id:''].join();
    /* new keyboard, new friend, first moments, or someone about to leave the free part: look again; otherwise the picture rests */
    if(key!==ckKey||now-ckSince<1500||!ok(ckV)){ckKey=key;ckV=clamp((top+CK_ROOM+bot)/2-(hi+lo)/2,F.bot-F.h,F.top);}
    ckGoal=ckV;
    let m=null;for(let i=chatMem.length-1;i>=0&&!m;i--)if(!chatMem[i].me)m=chatMem[i];
    const who=m?all.find(p=>p.name===m.n):null;
    const seen=who&&y(who)+ckV>top+40&&y(who)+ckV<bot+20&&x(who)>8&&x(who)<innerWidth-8;
    document.body.classList.toggle('chatFar',!!m&&Date.now()-m.t<60000&&!seen);
  }
  if(!F&&scene==='garden')ckGoal=-vgTrayUp;   /* the seed tray under the last beds (10-veg.js) */
  chatShift+=(ckGoal-chatShift)*Math.min(1,dt*10);if(Math.abs(ckGoal-chatShift)<.4)chatShift=ckGoal;
  ckApply(chatShift);
}
/* a finger on the moved picture means the spot you see there, for the whole touch */
const ckTouch={};
['pointerdown','pointermove','pointerup','pointercancel'].forEach(k=>window.addEventListener(k,e=>{
  if(k==='pointerdown'){delete ckTouch[e.pointerId];if(e.target===cvs&&chatShift)ckTouch[e.pointerId]=Math.round(chatShift);
    if(e.target===cvs&&document.body.classList.contains('chatKb')){chatIn.blur();closeChat();}}   /* you walk on: the chat goes, your text stays in the line */
  const d=ckTouch[e.pointerId];if(!d)return;const y=e.clientY-d;Object.defineProperty(e,'clientY',{value:y});
  if(k==='pointerup'||k==='pointercancel')delete ckTouch[e.pointerId];},true));
window.__chatView=()=>{const [x,y]=scrXY(scene,av.x,av.y),t=av.path&&av.path.length?av.path[av.path.length-1]:av.target;return {x,me:y+chatShift,shift:chatShift,S,at:[av.x,av.y],to:t?[t.x!==undefined?t.x:t[0],t.y!==undefined?t.y:t[1]]:null};};   /* tests */

/* ================= typing in a window on a phone (Sisi, 25 Dec 2026: the search "geht so nach oben und seh nix richtig") =================
   The iPhone pushes the whole page up for its keyboard, and a window in the middle of the page left the screen at the top. While
   the keys are up every window (.modal, "My island") lives in the free part of the screen, its field in sight. */
let kwEl=null,kwKey='',kwT=0;
function kwField(){const a=document.activeElement;return a&&a.matches('textarea,input:not([type=checkbox]):not([type=range])')?a:null;}
function kwEnd(){if(!kwEl)return;kwEl.classList.remove('kbWin');['top','bottom','translate'].forEach(k=>{if(k!=='top'||kwEl!==islCard)kwEl.style[k]='';});kwEl=null;kwKey='';}
function kwTick(){const f=kwField(),F=ckFree(),el=f?f.closest('.modal.show,#islCard.show'):kwEl;
  if(!F||!el||!el.classList.contains('show')){kwEnd();if(!f){clearInterval(kwT);kwT=0;}return;}
  if(el!==kwEl){kwEnd();kwEl=el;el.classList.add('kbWin');}
  const key=[F.top,F.bot,f?f.id||f.name:''].join();if(key===kwKey)return;kwKey=key;
  if(el===islCard){const h=el.offsetHeight,top=F.top+SAT+8;el.style.translate='0 '+Math.round(Math.max(top,(top+F.bot-8-h)/2)-el.offsetTop)+'px';}
  else{el.style.top=Math.round(F.top)+'px';el.style.bottom=Math.round(F.h-F.bot)+'px';}
  if(!f)return;
  for(let p=f.parentElement;p&&p!==el.parentElement;p=p.parentElement){if(p.scrollHeight<=p.clientHeight+1)continue;   /* a long window scrolls inside until the field shows */
    const a=f.getBoundingClientRect(),b=p.getBoundingClientRect();if(a.bottom>b.bottom-12)p.scrollTop+=a.bottom-b.bottom+12;else if(a.top<b.top+8)p.scrollTop-=b.top+8-a.top;}}
document.addEventListener('focusin',()=>{if(kwField()&&matchMedia('(pointer:coarse)').matches&&!kwT)kwT=setInterval(kwTick,60);});
if(window.visualViewport)['resize','scroll'].forEach(k=>visualViewport.addEventListener(k,()=>{if(kwT)kwTick();}));
