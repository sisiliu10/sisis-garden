/*4fd55cdd7d*/





let chatShift=0,ckGoal=0,ckSince=0,ckSeen=0,ckKey='',ckV=0;
const CK_ROOM=100;
function ckTyping(){return document.activeElement===chatIn&&chatOpen()&&innerWidth<=1100&&matchMedia('(pointer:coarse)').matches;}

function ckFree(){const v=window.visualViewport;if(!v||v.scale>1.05)return null;const h=Math.max(innerHeight,document.documentElement.clientHeight);
if(v.height>h-120)return null;return {top:v.offsetTop,bot:v.offsetTop+v.height,h};}
function ckEnd(){ckSince=0;ckKey='';document.body.classList.remove('chatKb','chatFar');document.body.style.removeProperty('--kby');}
function ckApply(px){const v=px?'0 '+snapPx(px):'';if(cvs.style.translate!==v)[cvs,out,worldEl].forEach(e=>{e.style.translate=v;});}
function chatViewTick(dt){
const now=performance.now();let F=null;
if(ckTyping()){
if(!ckSince){ckSince=now;ckSeen=0;browseY=null;cfBrowse=false;wdBrowse=false;scrollFling=null;}
F=ckFree();if(F)ckSeen=now;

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

if(key!==ckKey||now-ckSince<1500||!ok(ckV)){ckKey=key;ckV=clamp((top+CK_ROOM+bot)/2-(hi+lo)/2,F.bot-F.h,F.top);}
ckGoal=ckV;
let m=null;for(let i=chatMem.length-1;i>=0&&!m;i--)if(!chatMem[i].me)m=chatMem[i];
const who=m?all.find(p=>p.name===m.n):null;
const seen=who&&y(who)+ckV>top+40&&y(who)+ckV<bot+20&&x(who)>8&&x(who)<innerWidth-8;
document.body.classList.toggle('chatFar',!!m&&Date.now()-m.t<60000&&!seen);
}
chatShift+=(ckGoal-chatShift)*Math.min(1,dt*10);if(Math.abs(ckGoal-chatShift)<.4)chatShift=ckGoal;
ckApply(chatShift);
}

const ckTouch={};
['pointerdown','pointermove','pointerup','pointercancel'].forEach(k=>window.addEventListener(k,e=>{
if(k==='pointerdown'){delete ckTouch[e.pointerId];if(e.target===cvs&&chatShift)ckTouch[e.pointerId]=Math.round(chatShift);
if(e.target===cvs&&document.body.classList.contains('chatKb')){chatIn.blur();closeChat();}}
const d=ckTouch[e.pointerId];if(!d)return;const y=e.clientY-d;Object.defineProperty(e,'clientY',{value:y});
if(k==='pointerup'||k==='pointercancel')delete ckTouch[e.pointerId];},true));
window.__chatView=()=>{const [x,y]=scrXY(scene,av.x,av.y),t=av.path&&av.path.length?av.path[av.path.length-1]:av.target;return {x,me:y+chatShift,shift:chatShift,S,at:[av.x,av.y],to:t?[t.x!==undefined?t.x:t[0],t.y!==undefined?t.y:t[1]]:null};};
