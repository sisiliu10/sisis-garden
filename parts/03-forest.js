/*767836b49e*/











const WD_GATE={get x(){return Math.round(CW+OX-16);},y:612};



const WD_W=240,WD_H=780,WD_M=160,WD_MX=380;
const wdPathX=y=>Math.round(120+6*Math.sin(y/38));

const WD_STREAM=[[-380,340],[-160,354],[-20,364],[40,371],[88,385],[119,414],[131,450],[134,484],[152,511],[190,524],[240,527],[330,534],[620,548]];
let wdStrP=null,wdStrG=null;

function wdStr(){if(wdStrP)return wdStrP;const A=wdCurve(WD_STREAM,16),P=[];let d=0;
for(let i=1;i<A.length;i++){const [ax,ay]=A[i-1],[bx,by]=A[i],l=Math.hypot(bx-ax,by-ay);if(!l)continue;
for(;d<l;d++){const k=d/l,n=P.length;P.push({x:ax+(bx-ax)*k,y:ay+(by-ay)*k,hw:13+Math.round(2*Math.sin(n/41)),nx:-(by-ay)/l,ny:(bx-ax)/l});}d-=l;}
return wdStrP=P;}
function wdStrDist(x,y){let d=1e9;const P=wdStr();for(let i=0;i<P.length;i+=3){const q=P[i],e=Math.hypot(q.x-x,q.y-y)-q.hw;if(e<d)d=e;}return d;}

function wdStreamD(x,y){x=Math.round(x);y=Math.round(y);if(x<0||y<0||x>=WD_W||y>=WD_H)return wdStrDist(x,y);
if(!wdStrG)wdStrG=new Int8Array(WD_W*WD_H).fill(127);
const i=y*WD_W+x;if(wdStrG[i]===127)wdStrG[i]=clamp(Math.round(wdStrDist(x,y)),-60,120);return wdStrG[i];}
const wdStreamY=x=>{const P=wdStr();let a=0,b=P.length-1;while(a<b){const m=a+b>>1;if(P[m].x<x)a=m+1;else b=m;}return P[a].y;};

const WD_BR={x:192,y:524,hw:11,l:21},WD_VG=470,WD_L=56,WD_TH=.84,WD_HV=WD_L+35;
const WD_PV={x:133,y:WD_VG-WD_HV};
const WD_VX=[Math.round(WD_PV.x-Math.sin(WD_TH)*WD_L),Math.round(WD_PV.x+Math.sin(WD_TH)*WD_L)];
const WD_BUSH=[{x:52,y:600},{x:146,y:580},{x:186,y:650}], WD_LOG={x:62,y:658}, WD_ROCK={x:200,y:284}, WD_SPEARS=3, WD_BERRIES=6, SM_NEED=6, SM_DAY=3;
const WD_CLEAR={x:118,y:622,rx:92,ry:62}, WD_MEAD={x:120,y:176,rx:100,ry:62};
const WD_GTR=[[112,640],[84,606],[66,572],[66,546],[78,514],[WD_VX[0]-2,WD_VG+8]];
const WD_MEAT={boar:{n:'Boar ham',coin:12},rabbit:{n:'Rabbit leg',coin:8}};
let wdAnimals=[],wdSpear=null,wdParts=[],wdSpawnT=0,wdCalm=false,wdSw=null,wdVine={a:0,va:0},wdCam=null;


const wdDay=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
function wdClean(o){o=o&&typeof o==='object'?o:{};const n=(v,m)=>Math.max(0,Math.min(m,Math.floor(+v||0)));const m=o.m&&typeof o.m==='object'?o.m:{};
return {m:{boar:n(m.boar,9999),rabbit:n(m.rabbit,9999)},b:n(o.b,99999),d:typeof o.d==='string'&&/^\d{4}-\d\d-\d\d$/.test(o.d)?o.d:'',
sp:n(o.sp,WD_SPEARS),bu:WD_BUSH.map((_,i)=>Array.isArray(o.bu)&&o.bu[i]?1:0),v:n(o.v,1e9),
st:n(o.st,999),sn:n(o.sn,999),ss:n(o.ss,SM_NEED),sg:n(o.sg,SM_NEED),fs:n(o.fs,99),fd:n(o.fd,SM_DAY),rd:n(o.rd,3)};}
let wdMe=null;
const wdKey=()=>'garden-forest-'+(myId||'me');
function wdBag(){
if(!wdMe){try{wdMe=wdClean(JSON.parse(localStorage.getItem(wdKey())));}catch(e){wdMe=wdClean(null);}
if(window.__forest&&myId)window.__forest.load().then(d=>{if(!d)return;const s=wdClean(d);
if(s.v>wdMe.v){wdMe=s;try{localStorage.setItem(wdKey(),JSON.stringify(s));}catch(e){}}else if(wdMe.v>s.v)window.__forest.save(wdMe);}).catch(()=>{});}
if(wdMe.d!==wdDay()){wdMe.d=wdDay();wdMe.sp=0;wdMe.fd=0;wdMe.rd=0;wdMe.bu=WD_BUSH.map(()=>0);}
return wdMe;
}
function wdSave(){const b=wdBag();b.v++;try{localStorage.setItem(wdKey(),JSON.stringify(b));}catch(e){}if(window.__forest&&myId)window.__forest.save(b);}
const wdSpearsLeft=()=>WD_SPEARS-wdBag().sp;


function onForestGate(lx,ly){return lx>WD_GATE.x-12&&lx<WD_GATE.x+22&&ly>WD_GATE.y-34&&ly<WD_GATE.y+10;}
function goForest(){if(typeof toyBusy==='function'&&toyBusy())return;if(riding)dismount();if(fireSeat!==null)fireOff();if(gun)gunPut();
av.run=false;gGo(WD_GATE.x,WD_GATE.y,()=>enterForest());}
function enterForest(){
if(scene!=='house')enterHouse();
hroom=4;kSeat=null;napping=false;deskSit=false;tLie=false;wdSpear=null;wdParts=[];wdAnimals=[];wdSpawnT=0;wdSw=null;av.kh=0;
av.x=wdPathX(WD_H-6);av.y=WD_H-6;av.back=true;av.target={x:wdPathX(WD_H-40),y:WD_H-40};lastPres='';camR=-1;wdCam=null;wdBrowse=false;setPrompt(null);
wdBag();wdWorld();wdBirdsInit();smithEnter();wdSpawn('boar',true);wdSpawn('rabbit',true);wdSpawn('rabbit',true);
rdStart();
}
function exitForest(){
wdSpear=null;wdAnimals=[];wdSw=null;av.kh=0;exitHouse();
av.x=WD_GATE.x-10;av.y=WD_GATE.y;av.back=false;av.target=null;camY=camFor(av.y);camR=-1;lastPres='';
}

function wdCamSpan(){const top=Math.ceil((56+SAT)/S),bot=Math.ceil((112+SAB)/S),mid=Math.round(top+(H-top-bot)*.5);return [mid,Math.max(mid,mid-(H-bot-WD_H))];}

const wdLead=()=>10+Math.round(Math.max(0,H-160)*.12);
function forestOrigin(){const top=Math.ceil((56+SAT)/S),bot=Math.ceil((112+SAB)/S);if(!wdCam)wdCam={x:av.x,y:av.y-wdLead()};
RX=W>=WD_W-24?Math.floor((W-WD_W)/2):clamp(Math.round(W/2)-camRound(wdCam.x,av.x,'fx'),W-WD_W,0);
RY=WD_H<=H-bot?Math.floor((H-bot-WD_H)/2):clamp(Math.round(top+(H-top-bot)*.5)-camRound(wdCam.y,av.y,'fy'),H-bot-WD_H,0);}


const wdInEll=(x,y,e,pad)=>((x-e.x)/(e.rx+pad))**2+((y-e.y)/(e.ry+pad))**2<1;
function wdSegD(x,y,P){let d=1e9;for(let i=0;i<P.length-1;i++){const [ax,ay]=P[i],[bx,by]=P[i+1],dx=bx-ax,dy=by-ay,k=clamp(((x-ax)*dx+(y-ay)*dy)/(dx*dx+dy*dy),0,1);d=Math.min(d,Math.hypot(x-ax-dx*k,y-ay-dy*k));}return d;}
const wdOnBridge=(x,y,p)=>Math.abs(x-WD_BR.x)<WD_BR.hw-2+(p||0)&&Math.abs(y-WD_BR.y)<WD_BR.l+(p||0);
function wdWater(x,y){return wdStreamD(x,y)<1&&!wdOnBridge(x,y);}

function wdOpen(x,y,pad){
if(wdStreamD(x,y)<8+pad||wdOnBridge(x,y,16+pad))return true;
if(wdInEll(x,y,WD_CLEAR,6+pad)||wdInEll(x,y,WD_MEAD,4+pad))return true;
if(y>680&&Math.abs(x-wdPathX(y))<16+pad)return true;
if(y>WD_VG-36&&y<WD_VG+14&&x>WD_VX[0]-14&&x<WD_VX[1]+14)return true;
if(wdSegD(x,y,WD_TRAIL)<12+pad||wdSegD(x,y,WD_GTR)<9+pad||Math.hypot(x-WD_RING.x,(y-WD_RING.y)*1.6)<26)return true;
return false;}
const WD_RING={x:36,y:520};
const WD_TRAIL1=[[wdPathX(700),700],[130,668],[142,640],[168,608],[186,578],[WD_BR.x,WD_BR.y+18]];
const WD_TRAIL2=[[WD_BR.x,WD_BR.y-18],[190,474],[180,434],[160,394],[130,354],[106,316],[100,280],[110,248],[120,222],[122,200]];
const WD_TRAIL=WD_TRAIL1.concat(WD_TRAIL2);
let WDW=null;
function wdWorld(){if(WDW)return WDW;
const r=rng(4021),T=[],add=(k,x,y,h,p)=>T.push({k,x:Math.round(x),y:Math.round(y),h:wdH(h||0),s:(T.length%6)*7+13,p:p||0});
add('giant',36,WD_VG-26,128);add('giant',44,334,128,1);
WD_OLD.forEach(([k,x,y,h,p])=>add(k,x,y,h,p));
const old=T.slice(),far=(x,y,d)=>T.every(t=>Math.hypot(t.x-x,(t.y-y)*1.25)>=(t.k==='giant'?46:t.k==='aoak'?34:d))&&WD_BUSH.every(b=>Math.hypot(b.x-x,b.y-y)>22)
&&Math.hypot(WD_LOG.x-x,(WD_LOG.y-y)*2)>30&&Math.hypot(WD_ROCK.x-x,WD_ROCK.y-y)>24;
for(let gy=114;gy<WD_H-30;gy+=18)for(let gx=18;gx<WD_W-14;gx+=20){
const x=gx+(r()-.5)*16+((gy/20)%2)*11,y=gy+(r()-.5)*10;
if(x<16||x>WD_W-16||r()<.42||wdOpen(x,y,0)||!far(x,y,24))continue;
const z=r(),k=r()<.5?'fir':'oak',p=Math.floor(r()*3),h=k==='fir'?32+Math.floor(z*40):36+Math.floor(z*20);
if(y>680&&Math.abs(x-wdPathX(y))<WD_KIND[k].hw(h)+10)continue;
if(k!=='stump'&&Math.min(wdSegD(x,y-h*.6,WD_TRAIL),wdSegD(x,y-h*.6,WD_GTR))<WD_KIND[k].hw(h)*.7+7&&y>200)continue;
if(k!=='stump'&&wdOnBridge(x,y-h*.5,WD_KIND[k].hw(h)*.6+8))continue;
if(k!=='stump'&&x>70&&wdStreamD(x,y-h*.55)<4)continue;
if([WD_LOG,WD_ROCK,...WD_BUSH,...WD_SIGNS].some(b=>Math.abs(b.x-x)<WD_KIND[k].hw(h)+16&&b.y<y&&b.y>y-h))continue;
if(old.some(t=>Math.abs(t.x-x)<WD_KIND[k].hw(h)+(t.k==='giant'?16:8)&&t.y<y&&t.y>y-h))continue;
add(k,x,y,h,p);T[T.length-1].far=x<44||x>WD_W-44?2:1;}

for(let i=T.length-1;i>=0;i--){const t=T[i];if(t.k!=='giant'&&Math.abs(t.x-WD_LOG.x)<34&&t.y>WD_LOG.y-24&&t.y<WD_LOG.y+t.h*.75)T.splice(i,1);}
for(let i=T.length-1;i>=0;i--)if(T[i].x<60&&T[i].y>140&&T[i].y<242)T.splice(i,1);

const M=[],mush=(x,y,n)=>{for(let i=0;i<n;i++)M.push({x:Math.round(x+(r()-.5)*14),y:Math.round(y+(r()-.5)*6),v:Math.floor(r()*4),s:M.length%5+3});};
mush(64,452,3);mush(74,343,2);mush(204,456,3);mush(52,650,2);
for(let i=0;i<9;i++){const a=i/9*Math.PI*2;M.push({x:Math.round(WD_RING.x+Math.cos(a)*15),y:Math.round(WD_RING.y+Math.sin(a)*8),v:3,s:3+i%5});}

for(let i=M.length-1;i>=0;i--){const m=M[i];if(m.y>WD_H-48||T.some(t=>{const K=WD_KIND[t.k];return m.y<t.y+2&&m.y>t.y-K.up(t.h)&&Math.abs(m.x-t.x)<Math.max(6,K.hw(t.h));}))M.splice(i,1);}

const U=[],free=(x,y)=>x>12&&x<WD_W-12&&y>112&&y<WD_H-34&&!wdOpen(x,y,-3)&&wdSegD(x,y,WD_TRAIL)>11&&U.every(q=>Math.hypot(q.x-x,(q.y-y)*1.6)>13)&&WD_BUSH.every(b=>Math.hypot(b.x-x,b.y-y)>24)&&Math.abs(x-WD_LOG.x)+Math.abs(y-WD_LOG.y)*2>30&&WD_SIGNS.every(b=>Math.hypot(b.x-x,b.y-y)>26),
put=(x,y)=>{x=Math.round(x);y=Math.round(y);const q=r(),z=r();if(!free(x,y))return;const k=q<.42?'fern':q<.64?'shrub':q<.8?'rock':'bell';
if(k!=='bell'&&T.some(t=>t.k!=='stump'&&Math.abs(t.x-x)<13&&y>t.y&&y-t.y<16&&k==='shrub'))return;U.push({k,x,y,h:0,s:1+Math.floor(z*3),p:Math.floor(r()*3)});};
T.slice().forEach(t=>{const K=WD_KIND[t.k];if(t.k!=='giant'&&t.k!=='aoak'&&t.k!=='crook')return;const d=t.x<WD_W/2?1:-1;for(let i=0;i<(t.k==='crook'?2:3);i++)put(t.x+d*(K.foot[0]+7+i*13+r()*3),t.y-3+r()*8);});
[WD_CLEAR,WD_MEAD].forEach(e=>{for(let i=0;i<40;i++){const a=i/40*6.28;if(Math.sin(a*4+1)<.35)continue;put(e.x+Math.cos(a)*(e.rx+9+r()*6),e.y+Math.sin(a)*(e.ry+7+r()*5));}});
const SP=wdStr();for(let i=0;i<SP.length;i+=30)[-1,1].forEach(d=>{const q=SP[Math.min(SP.length-1,i+Math.floor(r()*8))],o=q.hw+7+Math.floor(r()*4),x=Math.round(q.x+q.nx*d*o),y=Math.round(q.y+q.ny*d*o);
if(x>8&&x<WD_W-8&&r()<.55&&!wdOnBridge(x,y,14)&&wdSegD(x,y,WD_TRAIL)>13&&wdSegD(x,y,WD_GTR)>11&&(Math.abs(y-WD_VG)>26||Math.abs(x-WD_PV.x)>60)&&U.every(q=>Math.hypot(q.x-x,q.y-y)>(q.k==='rock'?34:13)))U.push({k:r()<.55?'rock':'fern',x,y,h:0,s:1+Math.floor(r()*3),p:Math.floor(r()*3)});});

const gr=rng(4417),GL=[];for(let i=0;i<1500&&GL.length<5;i++){const x=Math.round(16+gr()*(WD_W-32)),y=Math.round(136+gr()*(WD_H-190));
if(wdOpen(x,y,-4)||wdStreamD(x,y)<9||wdSegD(x,y,WD_TRAIL)<14||GL.some(o=>Math.hypot(o.x-x,o.y-y)<90)||Math.hypot(TF_FISH[0]-x,TF_FISH[1]-y)<34||U.some(o=>Math.abs(o.x-x)<17&&Math.abs(o.y-y)<14)||WD_SIGNS.some(o=>Math.hypot(o.x-x,o.y-y)<28)
||T.some(t=>t.k!=='stump'&&t.y>y-4&&t.y-WD_KIND[t.k].up(t.h)<y+5&&Math.abs(t.x-x)<WD_KIND[t.k].hw(t.h)+7))continue;GL.push({k:'glow',x,y,h:0,s:1,p:0});}
U.push(...GL);

const GW=WD_W>>1,G=new Uint8Array(GW*(WD_H>>1)),mark=(cx,cy,rx,ry)=>{
for(let y=Math.floor((cy-ry)/2);y<=Math.ceil((cy+ry)/2);y++)for(let x=Math.floor((cx-rx)/2);x<=Math.ceil((cx+rx)/2);x++){
if(x<0||y<0||x>=GW||y>=WD_H>>1)continue;if(((x*2-cx)/rx)**2+((y*2-cy)/ry)**2<=1)G[y*GW+x]=1;}};
T.forEach(t=>{const [rx,ry]=WD_KIND[t.k].foot;mark(t.x,t.y-1,rx,ry);});
WD_BUSH.forEach(b=>mark(b.x,b.y-1,13,7));mark(WD_LOG.x,WD_LOG.y-2,21,4);U.forEach(q=>{if(q.k==='rock')mark(q.x,q.y-2,8,3);else if(q.k==='shrub')mark(q.x,q.y-2,11,3);});mark(WD_ROCK.x,WD_ROCK.y-2,14,5);
return WDW={T,M,U,G,GW};}
function forestBlocked(x,y){
if(y>WD_H-3)return Math.abs(x-wdPathX(y))>10;
if(x<14||x>WD_W-14||y<108)return true;
if(y>WD_H-24&&Math.abs(x-wdPathX(y))>13)return true;
if(wdWater(x,y))return true;
if(caveBlocked(x,y)||smithBlocked(x,y)||gpWoodBlocked(x,y))return true;
const w=wdWorld();return !!w.G[(y>>1)*w.GW+(x>>1)];
}
const WD_OBJ=[
{x:wdPathX(WD_H-12),y:WD_H-12,label:'Back to the garden',act:()=>{av.target={x:wdPathX(WD_H),y:WD_H+4};},box:[wdPathX(WD_H)-14,WD_H-24,wdPathX(WD_H)+14,WD_H]},
{vine:true,get x(){return WD_VX[wdSideOf(av.x,av.y)];},y:WD_VG,label:'Swing across',sub:'Hold on tight',act:()=>wdSwingGo(),box:[WD_PV.x-9,WD_PV.y+4,WD_PV.x+9,WD_PV.y+WD_L+8]},
...WD_BUSH.map((b,i)=>({x:b.x+(b.x<WD_CLEAR.x?18:-18),y:b.y+2,bush:i,get label(){return wdBag().bu[i]?'Picked today':'Pick berries';},
get sub(){return wdBag().bu[i]?'They grow back tomorrow':WD_BERRIES+' berries';},act:()=>wdPick(i),box:[b.x-17,b.y-22,b.x+17,b.y+6]})),
];
function wdPick(i){const b=wdBag();if(b.bu[i]){wdSayAt('Picked today. They grow back tomorrow');try{Sfx.err();}catch(e){}return;}
b.bu[i]=1;b.b+=WD_BERRIES;wdSave();try{Sfx.pop?Sfx.pop():Sfx.bub(.5);}catch(e){}
for(let k=0;k<WD_BERRIES;k++)wdParts.push({kind:'berry',x:WD_BUSH[i].x-6+Math.random()*12,y:WD_BUSH[i].y-6,vx:(av.x-WD_BUSH[i].x)*1.4+(Math.random()-.5)*10,vy:-26-Math.random()*10,age:0,life:.7+k*.04});
wdSayAt('+'+WD_BERRIES+' berries\nfor your crate');}


let wdTalk=false;
const wdBanner=()=>!tcard.hidden;
const wdHush=()=>wdTalk||wdBanner();
function wdOneBubble(items){const now=performance.now(),npc=q=>/^(cave|res)-|^elf$/.test(q.id),me1=items.find(q=>q.id==='me'),
tapped=q=>q.id==='elf'||q.id.startsWith('res-')&&townSays[q.id.slice(4)]&&townSays[q.id.slice(4)].until>now||q.id.startsWith('cave-')&&caveSays[q.id.slice(5)]&&caveSays[q.id.slice(5)].until>now;
const one=me1||items.find(q=>npc(q)&&tapped(q));wdTalk=!!one;if(one&&wdBanner())tcard.hidden=true;
const own=one||(wdBanner()||!promptEl.hidden?null:items.find(npc));return items.filter(q=>!npc(q)&&q!==me1||q===own);}
function wdSayAt(t){sayFish(t,1800);}




function wdOver(tx,ty,cb,walk){
if(walk===true||riding||wdSw||av.hop||wdSideOf(av.x,av.y)===wdSideOf(tx,ty)||forestBlocked(tx,ty))return false;
if([[av.x,av.y],[tx,ty]].some(([x,y])=>Math.abs(x-WD_BR.x)<WD_BR.hw+6&&Math.abs(y-WD_BR.y)<WD_BR.l+14))return false;
const L=Math.hypot(tx-av.x,ty-av.y),free=(x,y)=>!forestBlocked(x,y)&&!forestBlocked(x-2,y)&&!forestBlocked(x+2,y),at=r=>[av.x+(tx-av.x)*r/L,av.y+(ty-av.y)*r/L];
let m=0;while(m<L&&wdStreamD(...at(m))>0)m+=2;if(m>=L)return false;
const [mx,my]=at(m),bank=s=>{let b=null,bd=48;for(let y=-46;y<=46;y+=3)for(let x=-46;x<=46;x+=3){const d=Math.hypot(x,y);if(d<bd&&wdSideOf(mx+x,my+y)===s&&!wdWater(mx+x,my+y)&&free(mx+x,my+y)){bd=d;b=[mx+x,my+y];}}return b;};
const s0=wdSideOf(av.x,av.y),a=bank(s0),b=bank(1-s0);if(!a||!b||Math.hypot(a[0]-b[0],a[1]-b[1])>75)return false;
const r=walk==='run'||!walk&&(av.run||L>JUMP_FAR),on=()=>{av.run=r;wdGo(tx,ty,cb,walk);},go=()=>{av.run=r;leapTo(b[0],b[1],on);};
if(Math.hypot(av.x-a[0],av.y-a[1])<5)go();else{av.run=r;wdGo(a[0],a[1],go,walk);}
if(!walk)wdMark={x:tx,y:ty};return true;}
function wdGo(tx,ty,cb,walk){
if(wdOver(tx,ty,cb,walk))return;
const C=4,nx=Math.ceil(WD_W/C)+1,ny=Math.ceil((WD_H+4)/C)+1,blk=forestBlocked,run0=av.run;
const ci=(x,y)=>[clamp(Math.round(x/C),0,nx-1),clamp(Math.round(y/C),0,ny-1)],P=(i,j)=>[i*C,j*C];
const ok=(x,y)=>!blk(x,y)&&!blk(x-2,y)&&!blk(x+2,y)&&!blk(x,y-2)&&!blk(x,y+2);
const clear=(ax,ay,bx,by,f)=>{const n=Math.ceil(Math.hypot(bx-ax,by-ay)/2);for(let k=1;k<n;k++){const u=k/n;if(!f(ax+(bx-ax)*u,ay+(by-ay)*u))return false;}return true;};

const go=pts=>{const [lx,ly]=pts[pts.length-1],rn=walk==='run'||!walk&&(run0||Math.hypot(lx-av.x,ly-av.y)>JUMP_FAR);wdMark=walk?null:{x:lx,y:ly};
const step=k=>{const [x,y]=pts[k];av.run=rn;av.target={x,y,wk:!!walk,via:k<pts.length-1,onArrive:k===pts.length-1?cb:()=>step(k+1)};};step(0);};
if(clear(av.x,av.y,tx,ty,(x,y)=>!blk(x,y))){go([[tx,ty]]);return;}
const [si,sj]=ci(av.x,av.y),[ti,tj]=ci(tx,ty),prev=new Int32Array(nx*ny).fill(-1),Q=[si+sj*nx];prev[si+sj*nx]=si+sj*nx;let found=false,end=ti+tj*nx,best=1e9;
for(let h=0;h<Q.length&&!found;h++){const c=Q[h],i=c%nx,j=(c-i)/nx,far=Math.hypot(i-ti,j-tj);if(far<best){best=far;end=c;}
for(const [di,dj] of [[1,0],[-1,0],[0,1],[0,-1],[1,1],[1,-1],[-1,1],[-1,-1]]){const a=i+di,b=j+dj;if(a<0||b<0||a>=nx||b>=ny)continue;const k=a+b*nx;if(prev[k]!==-1)continue;
if(!(a===ti&&b===tj)&&!ok(a*C,b*C)){prev[k]=-2;continue;}prev[k]=c;if(a===ti&&b===tj){found=true;end=k;break;}Q.push(k);}}
if(!found){if(end===si+sj*nx){if(walk!=='run')wdMark=null;return;}[tx,ty]=P(end%nx,(end-end%nx)/nx);}
const path=[];for(let k=end;k!==si+sj*nx;k=prev[k])path.unshift(P(k%nx,(k-k%nx)/nx));path[path.length-1]=[tx,ty];
const pts=[];let fx=av.x,fy=av.y,i=0;
while(i<path.length){let far=i;for(let k=path.length-1;k>i;k--)if(clear(fx,fy,path[k][0],path[k][1],ok)){far=k;break;}pts.push(path[far]);[fx,fy]=path[far];i=far+1;}
go(pts);
}


function wdNear(x,y){x=clamp(x,15,WD_W-15);y=clamp(y,109,WD_H-4);const free=(a,b)=>!forestBlocked(a,b)&&!forestBlocked(a-2,b)&&!forestBlocked(a+2,b)&&!forestBlocked(a,b-2)&&!forestBlocked(a,b+2);
if(!forestBlocked(x,y))return [x,y];
let bx=x,by=y,bd=1e9;for(let b=-48;b<=48;b+=3)for(let a=-48;a<=48;a+=3){const d=Math.hypot(a,b)+(b<0?5:0);if(d<bd&&free(x+a,y+b)){bd=d;bx=x+a;by=y+b;}}
return [bx,by];}




let wdBrowse=false,wdAvY=0;
let wdMark=null,wdSteerOn=false,wdSteerT=0;
const WD_REST=350,WD_TAP=500;
const wdSteerTap=p=>performance.now()-p.t0<WD_TAP&&!p.mv;
function wdSteerStop(){if(!wdSteerOn)return;wdSteerOn=false;av.target=null;av.run=false;}
function wdSteerTick(dt){const p=travelTouch&&travelTouch.steer?travelTouch:null;
if(!p||wdSw||performance.now()-p.t0<WD_REST){if(!p||wdSw)wdSteerStop();return;}
const x=p.cx/S-RX,y=p.cy/S-RY,d=Math.hypot(x-av.x,y-av.y);
if(!wdSteerOn){wdSteerOn=true;wdSteerT=0;wdMark=null;}
if(d<9){av.target=null;av.run=false;return;}
if((wdSteerT-=dt)>0&&av.target)return;wdSteerT=.12;
if(y>WD_H-2&&Math.abs(x-wdPathX(WD_H))<18&&av.y>WD_H-30){wdGo(wdPathX(WD_H),WD_H+4,null,'walk');return;}
const run=d>(av.run?52:70);av.run=run;wdGo(...wdNear(x,y),null,run?'run':'walk');}




const wdVineEnd=a=>[WD_PV.x+Math.sin(a)*WD_L,WD_PV.y+Math.cos(a)*WD_L];
const wdHang=a=>WD_VG-(WD_PV.y+Math.cos(a)*WD_L)-29;
const wdSideOf=(x,y)=>y>wdStreamY(x)?0:1;
function wdSwingGo(){if(wdSw)return;const sd=wdSideOf(av.x,av.y);wdGo(WD_VX[sd],WD_VG,()=>wdSwingStart(sd));}
function wdSwingStart(sd){if(wdSw)return;if(riding)rdOff();
for(const k in keys)keys[k]=false;
av.target=null;av.moving=false;av.back=false;av.run=false;av.x=WD_VX[sd];av.y=WD_VG;wdSw={sd,ph:'reach',t:0,a0:wdVine.a,kick:0};setPrompt(null);lastPres='';}
function wdSwingUpdate(dt){
const s=wdSw,A=s?(s.sd?1:-1)*WD_TH:0;
if(!s||s.ph==='drop'){wdVine.va+=(-8.2*Math.sin(wdVine.a)-.5*wdVine.va)*dt;wdVine.a+=wdVine.va*dt;}
if(!s)return;
s.t+=dt;av.target=null;av.moving=false;
if(s.ph==='reach'){const k=Math.min(1,s.t/.4),e=k*k*(3-2*k);wdVine.a=s.a0+(A-s.a0)*e;wdVine.va=0;
if(k>=1){s.ph='jump';s.t=0;try{Sfx.hop(.4);}catch(e){}}}
else if(s.ph==='jump'){const k=Math.min(1,s.t/.16);av.kh=wdHang(A)*(1-(1-k)*(1-k));
if(k>=1){s.ph='swing';s.t=0;try{Sfx.whee?Sfx.whee(.5):Sfx.hop(.5);}catch(e){}sayFish('Wheee!',1300);}}
else if(s.ph==='swing'){const k=Math.min(1,s.t/1.05),a=A*Math.cos(Math.PI*k);wdVine.a=a;av.x=wdVineEnd(a)[0]-3;av.kh=wdHang(a);
s.kick=Math.round(Math.sin(Math.PI*k)*(s.sd?1:-1));
if(k>=1){s.ph='drop';s.t=0;s.h0=av.kh;wdVine.a=-A;wdVine.va=0;lastPres='';}}
else{const k=Math.min(1,s.t/.3);av.x+=(s.sd?-1:1)*24*dt;av.kh=s.h0*(1-k*k);
if(k>=1){av.kh=0;wdSw=null;lastPres='';try{Sfx.hop(.3);}catch(e){}
for(let i=0;i<6;i++)wdParts.push({kind:'puff',x:av.x+(Math.random()-.5)*10,y:av.y-1,vx:(Math.random()-.5)*20,vy:-6-Math.random()*6,age:0,life:.4});}}
}



const wdAnimalFree=(x,y)=>!forestBlocked(x,y)&&!wdOnBridge(x,y,4)&&y<WD_H-90&&Math.hypot(x-CV_FIRE.x,(y-CV_FIRE.y)*1.6)>36&&WD_BUSH.every(b=>Math.hypot(b.x-x,b.y-y)>25);
function wdSpawn(k,inside){for(let n=0;n<30;n++){let x,y;
if(inside){const e=Math.random()<.35?WD_MEAD:WD_CLEAR,a=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*.8;x=e.x+Math.cos(a)*e.rx*d;y=e.y+Math.sin(a)*e.ry*d;}
else{const e=Math.random()<.35?WD_MEAD:WD_CLEAR;x=Math.random()<.5?18:WD_W-18;y=e.y+(Math.random()-.5)*e.ry*1.4;}
if(!wdAnimalFree(x,y))continue;
wdAnimals.push({k,x,y,vx:0,vy:0,face:x>WD_W/2?-1:1,hop:0,flee:0,wait:Math.random()*2,zig:0,r:k==='boar'?8:5,react:0,dodge:0});return;}}
function animalUpdate(a,dt){
if(wdCalm||a.held){a.vx=0;a.vy=0;a.hop=0;a.react=0;return;}
const boar=a.k==='boar',d=Math.hypot(a.x-av.x,a.y-av.y),run=boar?54:72,walk=boar?14:18,near=(boar?46:58)*(av.run?1.6:1);
if(a.react>0){a.react-=dt;if(a.react<=0){a.vx=a.dx;a.vy=a.dy;a.dodge=.38;a.flee=1.5;}}
if(a.dodge>0)a.dodge-=dt;
else{
if(d<near&&!(wdSw&&wdSw.ph!=='reach')){const ux=(a.x-av.x)/(d||1),uy=(a.y-av.y)/(d||1),sp=Math.hypot(a.vx,a.vy),dot=sp?(a.vx*ux+a.vy*uy)/sp:-1;
if(a.flee<=0||dot<.2){a.vx=ux*run;a.vy=uy*run*.7;}a.flee=1.4;}
if(a.flee>0){a.flee-=dt;
if(!boar){a.zig-=dt;if(a.zig<=0){a.zig=.2+Math.random()*.25;const sp=Math.hypot(a.vx,a.vy)||run,ang=Math.atan2(a.vy,a.vx)+(Math.random()<.5?-1:1)*(.45+Math.random()*.5);a.vx=Math.cos(ang)*sp;a.vy=Math.sin(ang)*sp;}}}
else{a.wait-=dt;if(a.wait<=0){a.wait=1.5+Math.random()*2.5;const ang=Math.random()*Math.PI*2;a.vx=Math.cos(ang)*walk;a.vy=Math.sin(ang)*walk*.5;if(Math.random()<.3){a.vx=0;a.vy=0;}}}
}
const mul=boar?1:(a.hop%1)<.6?1.45:.32,nx=a.x+a.vx*dt*mul,ny=a.y+a.vy*dt*mul;
if(!wdAnimalFree(nx,ny)){
if(a.flee>0&&(nx<18||nx>WD_W-18||ny<110)){a.gone=true;return;}
a.vy=-a.vy;a.vx=a.flee>0?a.vx:-a.vx;if(!wdAnimalFree(a.x+a.vx*dt,a.y+a.vy*dt))a.vx=-a.vx;}
else{a.x=nx;a.y=ny;}
if(a.vx)a.face=a.vx>0?1:-1;
if(boar)a.hop=(a.vx||a.vy)?a.hop+dt*7:0;
else{const rate=a.flee>0?3.2:2.2;a.hop=(a.vx||a.vy)?a.hop+dt*rate:Math.min(Math.ceil(a.hop),a.hop+dt*rate);}
}


function wdThrow(tx,ty,a0){
if(wdSpear)return;
const b=wdBag(),forged=b.fs>0;
if(!forged&&wdSpearsLeft()<=0){wdSayAt(smBuilt()&&b.fd<SM_DAY?'No spears left.\nForge one!':'No spears left today');try{Sfx.err();}catch(e){}return;}
if(forged)b.fs--;else b.sp++;wdSave();
const sx=av.x,sy=av.y-10,d=Math.hypot(tx-sx,ty-sy)||1,ux=(tx-sx)/d,uy=(ty-sy)/d;
wdSpear={x:sx,y:sy,ux,uy,left:Math.min(110,d+10),stuck:0,forged,to:forged&&a0||null};if(wdSpear.to){a0.held=true;wdSpear.left=400;}av.target=null;av.moving=false;av.back=ty<av.y;
try{Sfx.cast?Sfx.cast(.4):Sfx.hop(.4);}catch(e){}

if(!wdCalm)wdAnimals.forEach(a=>{if(a.gone||a.held)return;const dTo=Math.hypot(a.x-tx,a.y-4-ty),dMe=Math.hypot(a.x-av.x,a.y-av.y),run=a.k==='boar'?54:72;
if(dTo<16){if(Math.random()<(a.k==='rabbit'?.55:.32)){const s=Math.random()<.5?-1:1,sp=a.k==='rabbit'?125:85;a.react=.05+Math.random()*.12;a.dx=-uy*s*sp;a.dy=ux*s*sp*.8;a.dodged=1;}}
else if(dMe<110){a.flee=1.4;a.vx=(a.x-av.x)/(dMe||1)*run;a.vy=(a.y-av.y)/(dMe||1)*run*.7;}});
}
function spearUpdate(dt){
const s=wdSpear;if(!s)return;
if(s.stuck>0){s.stuck-=dt;if(s.stuck<=0)wdSpear=null;return;}
if(s.to){const q=s.to,d=Math.hypot(q.x-s.x,q.y-4-s.y)||1;s.ux=(q.x-s.x)/d;s.uy=(q.y-4-s.y)/d;}
const step=175*dt;s.x+=s.ux*step;s.y+=s.uy*step;s.left-=step;
const hit=wdAnimals.find(a=>!a.gone&&Math.hypot(s.x-a.x,(s.y-(a.y-4))*1.2)<a.r);
if(hit){hit.gone=true;wdSpear=null;const b=wdBag();b.m[hit.k]++;wdSave();wdAnimals.forEach(a=>{a.dodged=0;});
for(let k=0;k<10;k++)wdParts.push({kind:'puff',x:hit.x,y:hit.y-4,vx:(Math.random()-.5)*40,vy:(Math.random()-.5)*30-6,age:0,life:.5+Math.random()*.3});
wdParts.push({kind:'meat',m:hit.k,x:hit.x,y:hit.y-6,age:0,life:1});
wdSayAt('+1 '+WD_MEAT[hit.k].n);try{Sfx.yay(.35);}catch(e){}
wdSpawnT=4+Math.random()*4;return;}
if(s.left<=0||s.x<0||s.x>WD_W||s.y<100||s.y>WD_H){s.stuck=1.2;try{Sfx.plop(.3);}catch(e){}
wdSayAt(wdAnimals.some(a=>a.dodged)?'It jumped aside!':'Missed');wdAnimals.forEach(a=>{a.dodged=0;});}
}



function wdAim(a){const d=Math.hypot(a.x-av.x,a.y-av.y);av.run=false;if(d<=100){wdThrow(a.x,a.y-4,a);return;}
const k=84/d;wdGo(a.x+(av.x-a.x)*k,a.y+(av.y-a.y)*k,()=>{if(!a.gone&&Math.hypot(a.x-av.x,a.y-av.y)<=112)wdThrow(a.x,a.y-4,a);},true);}
function wdAnimalAt(lx,ly){return wdAnimals.find(a=>!a.gone&&Math.hypot(lx-a.x,(ly-(a.y-4))*1.1)<a.r+3);}
function forestPointer(lx,ly){
if(wdSw)return;
if(gagBushTap(lx,ly))return;
if(smForge&&smithIn(lx,ly)){smGo();return;}
const a=wdAnimalAt(lx,ly);if(a){wdAim(a);return;}
if(riding&&Math.abs(lx-av.x)<14&&ly>av.y-36&&ly<av.y+4){rdOff();return;}
if(rdM&&!riding&&Math.abs(lx-rdM.x)<14&&ly>rdM.y-32&&ly<rdM.y+4){wdGo(rdM.x,rdM.y,rdUp);return;}
if(rdTap(lx,ly))return;
if(elfTap(lx,ly))return;
const fd=smFindAt(lx,ly);if(fd){wdGo(fd.x,fd.y);return;}
if(townTap('forest',lx,ly))return;
for(const o of WD_OBJ){const b=o.box;if(o.hit?o.hit(lx,ly):lx>=b[0]&&lx<=b[2]&&ly>=b[1]&&ly<=b[3]){
if(o.vine){wdSwingGo();return;}
if(o===WD_OBJ[0]){wdGo(o.x,WD_H-6,()=>{av.target={x:wdPathX(WD_H),y:WD_H+4};});return;}
if(o.smith){if(caveTap(lx,ly))return;smGo();return;}
wdGo(o.x,o.y,o.act);return;}}
if(caveTap(lx,ly))return;
const sg=WD_SIGNS.find(o=>Math.abs(lx-o.x)<14&&ly>o.y-25&&ly<o.y+6);if(sg){av.run=true;wdGo(...wdNear(...sg.to));return;}
wdGo(...wdNear(lx,ly));
}

function forestAct(space){
if(wdSw)return;
if(houseNear&&houseNear.act){houseNear.act();return;}
const a=wdAnimals.filter(q=>!q.gone).sort((p,q)=>Math.hypot(p.x-av.x,p.y-av.y)-Math.hypot(q.x-av.x,q.y-av.y))[0];
if(a&&(!space||Math.hypot(a.x-av.x,a.y-av.y)<110))wdAim(a);else if(space)jumpKey();
}
function forestUpdate(dt,t){
wdSteerTick(dt);
if(av.y>WD_H+1){exitForest();return;}
wdSwingUpdate(dt);rdTick(dt);elfTick();gagBushTick(dt);
houseNear=null;
if(wdSw)setPrompt(null);
else{let bd=1e9;for(const o of WD_OBJ){const d=Math.hypot(av.x-o.x,av.y-o.y);if(d<24&&d<bd){bd=d;houseNear=o;}}
if(houseNear&&!wdHush()&&!(houseNear.smith&&matchMedia('(pointer:coarse)').matches)&&!(houseNear.bush!==undefined&&wdBag().bu[houseNear.bush]))setPrompt(houseNear.label,houseNear===WD_OBJ[0]?'↓':'E');else setPrompt(null);}
wdAnimals.forEach(a=>animalUpdate(a,dt));wdAnimals=wdAnimals.filter(a=>!a.gone);
if(wdAnimals.length<3){wdSpawnT-=dt;if(wdSpawnT<=0){wdSpawn(wdAnimals.some(a=>a.k==='boar')?'rabbit':Math.random()<.5?'boar':'rabbit');wdSpawnT=5+Math.random()*5;}}
spearUpdate(dt);wdBirdsUpdate(dt);smithTick(dt);
wdParts.forEach(q=>{q.age+=dt;smithPartMove(q,dt);if(q.kind==='puff'||q.kind==='berry'){q.x+=q.vx*dt;q.y+=q.vy*dt;q.vy+=q.kind==='berry'?90*dt:-8*dt;}if(q.kind==='meat'){q.x+=(av.x-q.x)*Math.min(1,dt*4);q.y+=(av.y-14-q.y)*Math.min(1,dt*4);}});
wdParts=wdParts.filter(q=>q.age<q.life);

const tx=av.x,ty=av.y-(av.kh||0)-wdLead(),dy=av.y-wdAvY;wdAvY=av.y;
if(wdBrowse&&wdCam){
const [a,b]=wdCamSpan(),off=clamp(ty,a,b)-wdCam.y;if(av.moving&&!av.target||(camTap&&!travelTouch||wdSteerOn)&&(Math.abs(off)<H*.2||dy*off>0&&Math.abs(off)>H*.3))wdBrowse=false;else return;}
if(!wdCam)wdCam={x:tx,y:ty};else{const k=Math.min(1,dt*5);wdCam.x+=(tx-wdCam.x)*k;wdCam.y+=(ty-wdCam.y)*k;}
}


const WD_SIGNS=[{x:214,y:566,ic:'fire',ar:'u',to:[102,206]},{x:92,y:580,ic:'wave',ar:'l',to:[WD_VX[0]-4,WD_VG+4]}];
function drawWdSign(o,nt){const sh=c=>mix(c,'#221a42',nt*.55),{x,y}=o,bx=x-8,by=y-19;
wdFoot(x,y,5,2);
R(x-1,y-11,3,11,sh('#2a2430'));R(x,y-11,1,11,sh('#8a5a36'));
R(bx,by,17,10,sh('#2a2430'));R(bx+1,by+1,15,8,sh('#caa476'));R(bx+1,by+1,15,1,sh('#dab78c'));R(bx+1,by+8,15,1,sh('#bc966c'));R(bx+2,by+4,1,1,sh('#bc966c'));R(bx+14,by+6,1,1,sh('#bc966c'));
const ix=bx+2,iy=by+2,P=(a,b2,w,h,c)=>R(ix+a,iy+b2,w,h,sh(c));
if(o.ic==='fire'){P(1,4,5,1,'#6b4430');P(2,1,3,3,'#f2a03a');P(3,0,1,1,'#f2a03a');P(3,2,1,2,'#ffd23f');}
else if(o.ic==='home'){P(0,2,7,1,'#d9483b');P(1,1,5,1,'#d9483b');P(2,0,3,1,'#d9483b');P(1,3,5,3,'#f6ead2');P(3,4,1,2,'#6b4430');}
else{P(0,1,2,1,'#4796a8');P(2,0,2,1,'#4796a8');P(4,1,2,1,'#4796a8');P(0,4,2,1,'#2f7590');P(2,3,2,1,'#2f7590');P(4,4,2,1,'#2f7590');}
wdBlades(x,y+1,3,rng(x));
const ax=bx+11,ay=by+2,A=(a,b2)=>R(ax+a,ay+b2,1,1,sh('#2a2430'));
if(o.ar==='u'){A(1,0);A(0,1);A(1,1);A(2,1);for(let k=2;k<6;k++)A(1,k);}
else if(o.ar==='d'){for(let k=0;k<4;k++)A(1,k);A(0,4);A(1,4);A(2,4);A(1,5);}
else{A(0,2);A(1,1);A(1,2);A(1,3);for(let k=2;k<4;k++)A(k,2);A(2,0);A(2,4);}}

let wdBirds=[];
function wdBirdSpot(fx,fy){for(let n=0;n<20;n++){const a=Math.random()*Math.PI*2,d=Math.sqrt(Math.random())*.8,x=Math.round(WD_CLEAR.x+Math.cos(a)*WD_CLEAR.rx*d),y=Math.round(WD_CLEAR.y+Math.sin(a)*WD_CLEAR.ry*d);
if(!forestBlocked(x,y)&&Math.hypot(x-fx,y-fy)>60)return {x,y};}return {x:WD_CLEAR.x,y:WD_CLEAR.y-30};}
function wdBirdsInit(){wdBirds=[0,1,2].map(i=>{const p=wdBirdSpot(-999,-999);return {x:p.x,y:p.y,z:0,ph:'g',t:Math.random()*2,face:Math.random()<.5?1:-1,peck:0,hop:0,tx:0,ty:0,fl:0};});}
function wdBirdsUpdate(dt){if(wdCalm)return;
const near=(b,x,y,r)=>Math.hypot(b.x-x,b.y-y)<r;
wdBirds.forEach((b,i)=>{
if(b.ph==='g'){b.t-=dt;b.peck=Math.max(0,b.peck-dt);if(b.hop>0){b.hop=Math.max(0,b.hop-dt);b.x+=b.face*18*dt;}
if(b.t<=0){const q=Math.random();if(q<.55)b.peck=.25;else if(q<.85){b.hop=.18;if(Math.random()<.3)b.face=-b.face;if(forestBlocked(Math.round(b.x+b.face*6),Math.round(b.y)))b.face=-b.face;}else b.face=-b.face;b.t=.4+Math.random()*1.4;}
const scare=near(b,av.x,av.y,34)||wdAnimals.some(a=>!a.gone&&near(b,a.x,a.y,22))||(wdSpear&&near(b,wdSpear.x,wdSpear.y,30));
if(scare){const p=wdBirdSpot(av.x,av.y);b.ph='f';b.sx=b.x;b.sy=b.y;b.tx=p.x+(i-1)*6;b.ty=p.y+(i%2)*4;b.fl=0;b.face=b.tx>b.x?1:-1;b.dur=Math.max(.9,Math.hypot(b.tx-b.x,b.ty-b.y)/80);try{if(i===0)Sfx.flap&&Sfx.flap();}catch(e){}}}
else{b.fl+=dt;const k=Math.min(1,b.fl/b.dur);b.x=b.sx+(b.tx-b.sx)*k;b.y=b.sy+(b.ty-b.sy)*k;b.z=Math.round(Math.sin(k*Math.PI)*22);if(k>=1){b.ph='g';b.z=0;b.t=.6+Math.random();}}});}

const RBN_P={k:'#2a2430',b:'#a06c48',d:'#8a5a36',w:'#6b4430',l:'#bc966c',o:'#d9483b',a:'#f2a03a',c:'#f6ead2',s:'#d9c4a3',y:'#c99b5c',e:'#1d1a22',i:'#ffffff'};
const RBN={g:['.......kkkk...','......klbbbk..','......kbbiek..','......kbooeyy.','.kk..kbdoooky.','.kwkkbbdoook..','..kwwdddaook..','..kkwwddcaak..','....kkwdccsk..','......kksskk..','.......k.k....','.......k.kk...'],
p:['..............','..............','..............','.kk...........','.kwkkkkkkk....','..kwwdbbblkk..','..kkwwddbbbbk.','....kwwdobbiek','.....kccaooekk','......kscaokyy','.......k.k..y.','.......k.kk...'],
u:['....kkk.......','...kwwk.......','...kwdkkkkk...','...kwdkklbbbk.','....kddkbbiek.','.kkkkdddbooeyy','.kwwwwddoooky.','..kkkwddaook..','.....kkccsk...','.......kkk....'],
n:['.......kkkk...','......klbbbk..','.kkkkkkbbiek..','.kwwwwddbooeyy','..kkkddddooky.','....kddwaook..','....kdwkcsk...','....kwwkkk....','....kkk.......']};
function wdBirdCv(k,f){const key='robin'+k+f;return wdAniC[key]||(wdAniC[key]=(()=>{const A=RBN[k],cv=wdPaint(14,A.length,c=>A.forEach((r,y)=>[...r].forEach((q,x)=>{if(RBN_P[q])cR(c,x,y,1,1,RBN_P[q]);})));return f<0?wdFlip(cv):cv;})());}
function drawWdBird(b){const x=Math.round(b.x),y=Math.round(b.y),fl=b.ph==='f',cv=wdBirdCv(fl?(Math.floor(b.fl*14)%2?'u':'n'):b.peck>0?'p':'g',b.face);
if(b.z){X.globalAlpha=.14;ell(x,y+1,3,1,'#10241a');X.globalAlpha=1;}else wdFoot(x,y,5,2);
X.drawImage(cv,x-7,y-b.z-cv.height+(fl?-2:1));}




const WDC={floor:'#4a7a32',floorD:'#2f7a3a',floorL:'#6f9f4a',clear:'#79a852',clearL:'#82b05a',trunk:'#6b4430',trunkD:'#3b2a22',trunkL:'#8a5a36',
can:'#2f7a3a',canD:'#1f5a2e',canM:'#3c8a3a',canL:'#7dc46c',path:'#caa476',pathD:'#bc966c',fern:'#4f9e43',fernL:'#7dc46c'};
const FIR_PALS=[['#1f5a2e','#1f5a2e','#1f5a2e','#5c9a3c','#7dc46c','#8fd17c'],['#3b2a22','#1f5a2e','#1f5a2e','#1f5a2e','#6f9474','#b8e0a8'],
['#1f5a2e','#1f5a2e','#4a7a32','#5c9a3c','#84bc52','#8fd17c']];
const OAK_PALS=[['#1f5a2e','#2f7a3a','#4f9e43','#7dc46c'],['#1f5a2e','#2f7a3a','#3c8a3a','#5f9a50'],['#1f5a2e','#4a7a32','#6f9f4a','#84bc52']];
const cR=(c,x,y,w,h,col)=>{c.fillStyle=col;c.fillRect(x,y,w,h);};
function cDisc(c,cx,cy,r,col){c.fillStyle=col;for(let dy=-r;dy<=r;dy++){const w=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy+r*.6)));c.fillRect(cx-w,cy+dy,2*w+1,1);}}

function wdPaint(w,h,fn,ol){const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');fn(c);c.setTransform(1,0,0,1,0,0);
if(ol){const d=c.getImageData(0,0,w,h).data,a=(x,y)=>x>=0&&y>=0&&x<w&&y<h&&d[(y*w+x)*4+3]>0;c.fillStyle=ol;
for(let y=0;y<h;y++)for(let x=0;x<w;x++)if(!a(x,y)&&(a(x-1,y)||a(x+1,y)||a(x,y-1)||a(x,y+1)))c.fillRect(x,y,1,1);}
return cv;}
function wdTint(cv,k){if(!k)return cv;const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d');
c.drawImage(cv,0,0);c.globalCompositeOperation='source-atop';c.globalAlpha=k;c.fillStyle='#10241a';c.fillRect(0,0,o.width,o.height);return o;}


function wdClump(c,x,y,rr,P,r){
cDisc(c,x+1,y+2,rr,P[0]);
for(let i=0;i<3;i++){const a=-2.6+i*.9+(r()-.5)*.3;cDisc(c,Math.round(x+Math.cos(a)*rr),Math.round(y+Math.sin(a)*rr),rr>5?2:1,a<-1.4?P[2]:P[1]);}
cDisc(c,x,y,rr,P[1]);
const o=Math.max(1,Math.round(rr*.14));
if(rr>2){cDisc(c,x-o,y-o,rr-o,P[2]);cDisc(c,x+o,y+o,rr-2*o,P[1]);}
if(rr>3)for(let i=0;i<2+Math.floor(rr/6);i++){const a=-2.6+i*.5+(r()-.5)*.3,px=Math.round(x-o+Math.cos(a)*(rr-o-1)),py=Math.round(y-o+Math.sin(a)*(rr-o-1));cR(c,px,py,2,1,P[3]);}
for(let i=0;i<Math.floor(rr/2);i++){const a=(r()-.2)*1.6,d=rr*(.35+r()*.4);cR(c,Math.round(x+Math.cos(a)*d),Math.round(y+Math.sin(a)*d),1,1,P[0]);}}



let wdSnowNow=false;
function wdFirSnow(c,w,cx,k,t0,t1,maxHalf){
for(let dx=-maxHalf;dx<=maxHalf;dx++){const x=cx+dx;if(x<1||x>=w-1)continue;
let y=t0;while(y<t1&&Math.max(1,Math.round(maxHalf*(.22+.78*(y-t0)/Math.max(1,t1-t0))))<Math.abs(dx))y++;
if(y>=t1-1)continue;
const lit=dx<0,inner=Math.abs(dx)<=maxHalf*.45;
cR(c,x,y,1,1,lit?SNW.hi:dx>maxHalf*.35?SNW.lo:SNW.b);
if(inner&&((dx+k)&3)!==3)cR(c,x,y+1,1,1,lit?SNW.b:SNW.sh);}}



function wdTopSnow(c,w,h,maxY){const d=c.getImageData(0,0,w,h).data,top=[];
for(let x=0;x<w;x++){let y=0;while(y<maxY&&d[(y*w+x)*4+3]===0)y++;top.push(y<maxY?y:-1);}

for(let x=Math.round(w*.1);x<w*.86;x++){const y=top[x];if(y<0||top[x-2]<0||top[x+2]<0||Math.abs(top[x+2]-top[x-2])>4)continue;const sl=Math.abs(top[x+2]-top[x-2]);
const n=Math.round((wdVn(x/7,w,h)-.33)*10-Math.max(0,sl-1)*1.4);if(n<1)continue;const k=Math.min(4,n),rt=x>w*.6;
cR(c,x,y,1,k,rt?SNW.lo:SNW.b);if(!rt)cR(c,x,y,1,Math.max(1,k-1),SNW.hi);cR(c,x,y+k,1,1,SNW.sh);}}

function firCv(h,seed,p){const PAL=FIR_PALS[p||0],w=(Math.round(h*[.68,.5,.6][seed%3])|1)+2,cx=(w-1)>>1,r=rng(seed*97+h);
return wdPaint(w,h+1,c=>{const P=(x,y,i)=>{if(x<1||x>=w-1)return;cR(c,x,y,1,1,PAL[i]);};
const th=Math.max(3,Math.round(h*.1));for(let y=h-th;y<h;y++){cR(c,cx-1,y,1,1,'#6e4632');cR(c,cx,y,1,1,'#5a3420');cR(c,cx+1,y,1,1,'#3b2a22');}
const tiers=Math.max(3,Math.round(h/10)),top=1,bot=h-th+1;
for(let k=0;k<tiers;k++){
const t0=Math.round(top+(bot-top)*k/(tiers+.4)),t1=Math.round(top+(bot-top)*(k+1.4)/(tiers+.4)),
maxHalf=Math.min(cx-1,Math.max(2,Math.round((cx-1)*(.3+.7*(k+1)/tiers)*(.92+.1*r()))));
for(let y=t0;y<=t1;y++){const f=(y-t0)/Math.max(1,t1-t0),half=Math.max(1,Math.round(maxHalf*(.22+.78*f)));
for(let dx=-half;dx<=half;dx++){
if(y===t1&&((dx+half+k)&3)>1)continue;
let col=dx<-half*.3?3:dx>half*.35?1:2;
if(f<.34&&dx<=0)col=Math.min(4,col+1);
if(y>=t1-1)col=Math.min(col,y===t1?1:2);
P(cx+dx,y,col);}}

for(let i=0;i<3;i++){const y=t0+2+Math.floor(r()*Math.max(1,t1-t0-3)),x=cx-1-Math.floor(r()*maxHalf*.6);P(x,y,4);P(x+1,y-1,4);if(PAL[5])P(x+1,y-2,5);}
for(let i=0;i<2;i++){const y=t0+3+Math.floor(r()*Math.max(1,t1-t0-3)),x=cx+1+Math.floor(r()*maxHalf*.5);P(x,y,0);P(x+1,y+1,0);}
if(wdSnowNow)wdFirSnow(c,w,cx,k,t0,t1,maxHalf);
}
P(cx,0,4);P(cx,1,3);if(wdSnowNow){cR(c,cx,0,1,1,SNW.hi);cR(c,cx,1,1,1,SNW.b);}
},'#10241a');}

function oakCv(h,seed,p){const P=OAK_PALS[p||0],w=(Math.round(h*.9)|1)+4,cx=(w-1)>>1,r=rng(seed*131+h),K=BARK.oak,v=seed%3,b=(r()-.5)*5,a=(w-4)/2,ty=Math.round(h*.52);
return wdPaint(w,h+1,c=>{const L=A=>wdCurve(A,6),pad=(x,y,rx,ry)=>wdPad(c,cx+x*a,h*y,Math.round(rx*a),Math.max(4,Math.round(ry*h)),P,r);
pad(-.1,.3,.62,.17);
wdLimb(c,L([[cx,h-3],[cx+b*.6,h*.72],[cx+b*.3,ty-4]]),Math.max(4,h*.13),4,K);
wdLimb(c,L([[cx+b*.6,h*.68],[cx-a*.3,h*.58],[cx-a*.5,h*.48]]),3,2,K);wdLimb(c,L([[cx+b*.6,h*.66],[cx+a*.3,h*.57],[cx+a*.5,h*.46]]),3,2,K);
wdLimb(c,[[cx-1,h-3],[cx-6,h-1]],3,2,K);wdLimb(c,[[cx+1,h-3],[cx+6,h-1]],3,2,K);
(v===0?[[-.5,.44,.46,.12],[.52,.42,.44,.12],[-.36,.26,.46,.13],[.34,.24,.5,.13],[-.02,.38,.44,.12],[0,.14,.42,.11]]
:v===1?[[-.4,.46,.42,.11],[.44,.42,.42,.12],[-.3,.3,.48,.13],[.26,.26,.48,.13],[.02,.12,.38,.1]]
:[[-.56,.38,.42,.12],[.56,.4,.42,.12],[.04,.42,.46,.11],[-.28,.24,.5,.13],[.36,.23,.46,.12],[.02,.16,.4,.1]]).forEach(A=>pad(...A));
if(wdSnowNow)wdTopSnow(c,w,h+1,ty);
},'#10241a');}

function birchCv(h,seed){const P=['#4a7a32','#5c9a3c','#84bc52','#8fd17c'],w=(Math.round(h*.6)|1)+2,cx=(w-1)>>1,r=rng(seed*53+h);
return wdPaint(w,h+1,c=>{const ct=1,cb=Math.round(h*.64),ccy=Math.round((ct+cb)/2),crx=(w-2)/2-4,cry=(cb-ct)/2-3,top=Math.round(ccy-cry*.4);
for(let y=top;y<h;y++){cR(c,cx-1,y,3,1,'#f6ead2');cR(c,cx-1,y,1,1,'#ffffff');cR(c,cx+1,y,1,1,'#b5aa93');}
for(let y=top+2;y<h-3;y+=3+Math.floor(r()*3))cR(c,cx-(r()<.5?1:0),y,2,1,'#2a2430');
cR(c,cx-1,h-2,3,2,'#4a3830');cR(c,cx-2,h-1,5,1,'#4a3830');
for(let i=0;i<4;i++){const y=ccy+Math.floor(r()*cry*.8),s=i%2?1:-1;for(let k=1;k<5;k++)cR(c,cx+s*(1+k),y-k,1,1,'#4a3830');}

const cl=[[0,ct+4-ccy,4],[0,0,4]],n=8+Math.floor(r()*3);
for(let i=0;i<n;i++){const a=(i+.5)/n*Math.PI*2+(r()-.5)*.5,d=.55+r()*.35;cl.push([Math.cos(a)*crx*d,Math.sin(a)*cry*d,3+Math.floor(r()*2)]);}
cl.sort((p,q)=>p[1]-q[1]).forEach(([dx,dy,rr])=>wdClump(c,cx+Math.round(dx),ccy+Math.round(dy),rr,P,r));
if(wdSnowNow)wdTopSnow(c,w,h+1,cb);
},'#1f5a2e');}



const PAD_PALS={oak:[['#1f5a2e','#2f7a3a','#4f9e43','#7dc46c'],['#1f5a2e','#4a7a32','#6f9f4a','#84bc52']],
pine:['#1f5a2e','#2f7a3a','#3c8a3a','#7dc46c'],crook:[['#2f7a3a','#5c9a3c','#84bc52','#b8e0a8'],['#1f5a2e','#4a7a32','#5f9a50','#8fd17c']]};
const BARK={oak:['#3b2a22','#6b4430','#8a5a36'],pine:['#6b4430','#a06c48','#cf9670'],crook:['#3b2a22','#5a3420','#8a5a36']};
function cEll(c,cx,cy,rx,ry,col){c.fillStyle=col;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-dy*dy/((ry+.4)*(ry+.4)))));c.fillRect(cx-w,cy+dy,2*w+1,1);}}

function wdPad(c,x,y,rx,ry,P,r){x=Math.round(x);y=Math.round(y);const n=Math.max(5,Math.round(rx/2.6)),b=Math.max(2,Math.round(ry*.42)),B=[];
for(let i=0;i<n;i++){const a=(i+.5+(r()-.5)*.5)/n*Math.PI*2;B.push([Math.round(Math.cos(a)*(rx-b*.7)),Math.round(Math.sin(a)*(ry-b*.7)),b]);}
const lay=(dx,dy,k,col)=>{cEll(c,x+dx,y+dy,Math.max(1,Math.round(rx*k)-1),Math.max(1,Math.round(ry*k)-1),col);B.forEach(([p,q,s])=>cDisc(c,x+dx+Math.round(p*k),y+dy+Math.round(q*k),Math.max(1,Math.round(s*k)),col));};
lay(0,1,1,P[0]);lay(-1,-1,.9,P[1]);lay(-Math.round(rx*.2),-Math.round(ry*.32),.58,P[2]);
for(let i=0;i<Math.max(1,Math.round(rx/7));i++)cR(c,x-Math.round(rx*(.62-i*.3)),y-Math.round(ry*(.5+(i%2)*.18)),2+(rx>10?1:0),1,P[3]);
for(let i=0;i<Math.round(rx*ry/26);i++){const a=r()*6.28,d=.35+r()*.5,dx=Math.cos(a)*d*rx,dy=Math.sin(a)*d*ry,up=dx*.5+dy*1.4<0;cR(c,x+Math.round(dx),y+Math.round(dy),2,1,up?P[2]:P[0]);cR(c,x+Math.round(dx)+(up?-1:1),y+Math.round(dy)+1,1,1,up?P[2]:P[0]);}}

function wdLimb(c,pts,w0,w1,K){const L=[];for(let i=0;i<pts.length-1;i++){const [ax,ay]=pts[i],[bx,by]=pts[i+1],n=Math.ceil(Math.max(Math.abs(bx-ax),Math.abs(by-ay)));for(let k=0;k<n;k++)L.push([ax+(bx-ax)*k/n,ay+(by-ay)*k/n]);}
L.push(pts[pts.length-1]);const st=(f,col)=>L.forEach(([x,y],i)=>{const w=Math.max(1,Math.round(w0+(w1-w0)*i/L.length)),[a,b,s,t]=f(w);if(s>0)cR(c,Math.round(x-w/2)+a,Math.round(y-w/4)+b,s,t,col);});
st(w=>[0,0,w,Math.max(1,w>>1)+1],K[0]);st(w=>[0,0,w-(w>5?2:1),Math.max(1,w>>1)],K[1]);st(w=>[0,0,w>8?2:w>2?1:0,1],K[2]);}

function wdCurve(P,n){const o=[],q=i=>P[clamp(i,0,P.length-1)];for(let i=0;i<P.length-1;i++)for(let k=0;k<n;k++){const t=k/n,[a,b,d,e]=[q(i-1),q(i),q(i+1),q(i+2)];
o.push([0,1].map(j=>.5*(2*b[j]+(d[j]-a[j])*t+(2*a[j]-5*b[j]+4*d[j]-e[j])*t*t+(3*b[j]-a[j]-3*d[j]+e[j])*t*t*t)));}o.push(P[P.length-1]);return o;}

function wdMoss(c,x,y,w,len,r){x=Math.round(x);y=Math.round(y);for(let i=0;i<w;i+=2){const l=Math.max(4,Math.round(len*(.45+r()*.55)));
cR(c,x+i,y,2,Math.round(l*.7),'#6f9474');cR(c,x+i,y,1,l,i%4?'#6f9474':'#8fd17c');if(l>9)cR(c,x+i+1,y+Math.round(l*.35),1,Math.round(l*.3),'#5f9a50');}}
const wdFlip=cv=>{const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d');c.translate(cv.width,0);c.scale(-1,1);c.drawImage(cv,0,0);return o;};

function aoakCv(h,seed,p){const w=Math.round(h*1.22)|1,cx=w>>1,r=rng(seed*61+h),P=PAD_PALS.oak[p%2],K=BARK.oak,u=h/84,q=(x,y)=>[cx+x*u,h-3+y*u],C=(A,n)=>wdCurve(A.map(o=>q(...o)),n||8);
const cv=wdPaint(w,h+1,c=>{const pad=(x,y,a,b)=>wdPad(c,...q(x,y),Math.round(a*u),Math.round(b*u),P,r);
pad(-6,-66,24,13);pad(18,-60,20,12);
[[[-3,-7],[-14,-3],[-25,-4],[-33,-1]],[[4,-7],[14,-4],[22,-5],[31,-1]]].forEach(A=>wdLimb(c,C(A),7*u,2*u,K));
wdLimb(c,C([[-2,-26],[-14,-39],[-29,-42],[-40,-50]]),9*u,4*u,K);wdLimb(c,C([[4,-28],[15,-37],[28,-38],[38,-47]]),9*u,4*u,K);wdLimb(c,C([[-22,-41],[-27,-49],[-25,-56]]),4*u,2*u,K);
wdLimb(c,C([[1,-26],[-3,-44],[5,-60]]),10*u,5*u,K);
for(let y=0;y<34*u;y++){const k=y/(34*u),hw=Math.round((8+Math.pow(1-k,4)*8+Math.pow(k,4)*3)*u),mx=cx+Math.round(Math.sin(k*3.1)*3*u),yy=h-4-y;
cR(c,mx-hw,yy,2*hw+1,1,K[1]);cR(c,mx-hw,yy,Math.max(2,Math.round(2*u)),1,K[2]);cR(c,mx+hw-Math.round(3*u),yy,Math.round(3*u)+1,1,K[0]);}
[-4,0,4].forEach((x,i)=>{const A=C([[x*1.6,-2],[x*1.1+2,-12],[x*.8+3,-22],[x*1.6,-32]]);A.forEach(([a,b],j)=>{if((j+i*5)%11<8)cR(c,Math.round(a),Math.round(b),1,2,i===0?K[2]:K[0]);});});
[[[-6,-3],[-11,1],[-19,2]],[[1,-2],[3,2],[9,2.6]],[[8,-3],[13,1],[21,2]]].forEach(A=>wdLimb(c,C(A),5*u,2*u,K));
{const [a,b]=q(2,-19).map(Math.round),n=Math.round(2*u);cEll(c,a,b,n,Math.round(3.4*u),'#1d1a22');}
for(let i=0;i<9;i++){const [a,b]=q(-9+r()*6-(i>5?6:0),i>5?-4+r()*2:-8-r()*20);cR(c,Math.round(a),Math.round(b),2+(i%2),1,i%3?'#5f9a50':'#82b05a');}
[[-38,-44,8,27],[-22,-40,8,17],[15,-38,8,21],[33,-42,8,29]].forEach(([x,y,n,l],i)=>{if(i%2===(h>100?1:seed%2))wdMoss(c,...q(x,y),Math.round(n*u),l*u,r);});
[[-36,-52,13,9],[37,-50,13,9],[-20,-57,16,10],[21,-52,16,9],[0,-66,19,12]].forEach(([x,y,a,b])=>pad(x+(r()-.5)*4,y+(r()-.5)*3,a,b));
if(h>100)[[-30,-62,11,8],[27,-63,13,8],[2,-52,12,7]].forEach(A=>pad(...A));
if(wdSnowNow)wdTopSnow(c,w,h+1,h-Math.round(40*u));
},'#10241a');return seed%2&&h<100?wdFlip(cv):cv;}

function pineCv(h,seed){const w=49,cx=24,r=rng(seed*83+h),P=PAD_PALS.pine,K=BARK.pine,b=(r()-.5)*8,X0=k=>cx+Math.sin(k*2.6)*b;
const cv=wdPaint(w,h+1,c=>{const T=[];for(let k=0;k<=12;k++)T.push([X0(k/12),h-1-(h-12)*k/12]);
const arm=(k,s,l,rx,ry)=>{const x=X0(k),y=h-1-(h-12)*k;wdLimb(c,[[x,y],[x+s*l*.6,y-3],[x+s*l,y-6]],3,2,K);wdPad(c,x+s*l,y-8,rx,ry,P,r);};
arm(.62,1,11,9,4);
wdLimb(c,T,6,3,K);cR(c,cx-5,h-2,3,2,K[1]);cR(c,cx+3,h-2,3,2,K[0]);
cR(c,Math.round(X0(.36))+3,h-1-Math.round((h-12)*.36),5,1,K[0]);cR(c,Math.round(X0(.46))-7,h-1-Math.round((h-12)*.46),5,1,K[1]);
arm(.72,-1,11,11,5);arm(.82,1,9,12,5);arm(.88,-1,8,12,6);wdPad(c,X0(1)+1,11,12,8,P,r);
if(wdSnowNow)wdTopSnow(c,w,h+1,Math.round(h*.5));
},'#10241a');return seed%2?wdFlip(cv):cv;}

function crookCv(h,seed,p){const w=Math.round(h*1.6)|1,r=rng(seed*41+h),v=p%4,ox=[14,0,18,4][v],P=PAD_PALS.crook[seed%3?0:1],K=BARK.crook,q=(x,y)=>[(w>>1)+(x+ox)*h/64,h-1+y*h/64],u=h/64;
const cv=wdPaint(w,h+1,c=>{const limb=(A,a,b)=>wdLimb(c,wdCurve(A.map(o=>q(...o)),8),a*u,b*u,K),pad=(x,y,a,b)=>wdPad(c,...q(x,y),Math.round(a*u),Math.round(b*u),P,r),moss=(x,y,n,l)=>wdMoss(c,...q(x,y),n,l*u,r);
if(v===0){limb([[8,-26],[0,-34],[-10,-36]],4,2);limb([[-14,0],[-8,-12],[8,-24],[16,-42]],8,4);moss(-17,-34,8,17);moss(19,-41,8,23);pad(-13,-38,9,6);pad(8,-52,14,9);pad(19,-45,12,8);}
else if(v===1){limb([[4,-36],[14,-38],[20,-42]],4,2);limb([[0,0],[-9,-12],[-6,-23],[7,-31],[5,-42],[-4,-50]],8,4);moss(17,-39,6,18);moss(-18,-46,8,21);pad(20,-43,9,6);pad(-9,-50,14,8);pad(3,-55,11,7);}
else if(v===2){limb([[-18,0],[-20,-18],[-12,-36],[4,-42],[18,-34]],8,3);moss(1,-39,8,24);moss(14,-33,10,23);pad(-10,-44,12,7);pad(18,-37,11,7);pad(5,-47,14,8);}
else{limb([[1,-28],[14,-34],[20,-46]],5,1);limb([[-2,-22],[-14,-30],[-22,-29]],4,1);limb([[2,-34],[-6,-46],[-14,-52]],4,1);limb([[13,-34],[24,-35]],3,1);limb([[-4,0],[0,-14],[-3,-26],[4,-40],[2,-56]],9,2);
moss(-23,-28,8,18);moss(-14,-50,4,12);moss(17,-34,8,20);}
cR(c,...q(-ox-6,0).map(Math.round),Math.round(13*u),1,K[1]);
if(wdSnowNow)wdTopSnow(c,w,h+1,h-Math.round(30*u));
},'#10241a');return (seed>>1)%2?wdFlip(cv):cv;}

const WD_OLD=[['aoak',214,426,76,0],['aoak',26,716,64,1],
['pine',206,336,128],['pine',224,348,112],['pine',190,352,96],['pine',20,574,120],['pine',18,262,112],['pine',224,700,96],
['crook',160,322,60,0],['crook',66,266,56,3],['crook',206,246,60,2],['crook',188,716,60,2]];

const WD_KIND={giant:{hw:()=>34,up:()=>90,foot:[17,6]},aoak:{hw:h=>h*.55,up:h=>h*.8,foot:[12,5]},pine:{hw:()=>20,up:h=>h,foot:[4,2]},crook:{hw:h=>h*.6,up:h=>h*.8,foot:[6,3]},
stump:{hw:()=>9,up:()=>12,foot:[7,3]},oak:{hw:h=>h*.46,up:h=>h*.85,foot:[5,3]},birch:{hw:h=>h*.46,up:h=>h*.85,foot:[3,2]},fir:{hw:h=>h*.46,up:h=>h*.85,foot:[4,2]}};


function underCv(k,s,p){const r=rng(s*17+p*5+k.length),sn=wdSnowNow;
if(k==='fern')return wdPaint(29,17,c=>{const A=p?['#1f5a2e','#4f9e43','#8fd17c']:['#1f5a2e','#3c8a3a','#7dc46c'];
[[-6,14],[6,13],[-12,10],[12,9],[0,13],[-11,5],[11,5]].forEach(([dx,hh],i)=>{for(let j=0;j<=18;j++){const u=j/18,x=14+Math.round(dx*u),y=15-Math.round(hh*Math.sin(u*(Math.abs(dx)>9?2.35:1.9))),t=Math.round(3.4*Math.sin(Math.PI*(u*.9+.1)));
cR(c,x,y+1,1,t+(j%4<2?1:0),A[0]);cR(c,x,y,1,Math.max(1,t),A[1]);cR(c,x,y-(t>2?1:0),1,1,A[2]);}});},'#10241a');
if(k==='shrub')return wdPaint(33,20,c=>{const P=[PAD_PALS.oak[0],PAD_PALS.oak[1],PAD_PALS.pine][p%3];wdPad(c,9,13,7,5,P,r);wdPad(c,24,13,7,5,P,r);wdPad(c,16,10,10,7,P,r);},'#10241a');
if(k==='rock')return wdPaint(25,17,c=>{const b=p%2?[[12,10,9,5],[7,12,5,3]]:[[11,11,7,4],[17,13,4,2]];
b.forEach(([x,y,a,d])=>{cEll(c,x,y,a,d,'#2d2d35');cEll(c,x-1,y-1,a-1,d-1,'#9f9ca2');cEll(c,x-Math.round(a*.3),y-Math.round(d*.5),Math.round(a*.5),1,'#9f9ca2');});
const [x,y,a,d]=b[0],m=Math.round(a*.35),n=Math.max(1,Math.round(d*.4));cEll(c,x-Math.round(a*.25),y-d+n,a-m,n,'#4a7a32');cEll(c,x-Math.round(a*.3),y-d+n-1,a-m-1,Math.max(1,n-1),'#5f9a50');cR(c,x-Math.round(a*.5),y-d+1,3,1,'#84bc52');
if(sn)cR(c,x-Math.round(a*.3),y-d,Math.round(a*.8),1,SNW.b);},'#2a2430');
if(k==='bell')return wdPaint(15,12,c=>{[[2,5],[5,2],[8,4],[11,3],[13,6]].forEach(([x,y],i)=>{cR(c,x,y,1,11-y,'#4f9e43');cR(c,x-1,y,2,2,i%2?'#c9a6e8':'#8fa0d6');cR(c,x+1,y+3,1,1,i%2?'#8fa0d6':'#c9a6e8');});cR(c,3,9,9,2,'#3c8a3a');},'#10241a');
return wdPaint(15,12,c=>{[[4,5,3],[10,7,2]].forEach(([x,y,a])=>{cR(c,x,y,1,11-y,'#eef3f2');cR(c,x-a,y-1,2*a+1,2,'#52a3b4');cR(c,x-a+1,y-2,2*a-1,1,'#a8e0da');cR(c,x-a,y-1,a,1,'#a8e0da');});},'#2a2430');}
const WD_UNDER={fern:1,shrub:1,rock:1,bell:1,glow:1};
function stumpCv(clean){return wdPaint(18,15,c=>{cR(c,3,6,12,7,'#6e4632');cR(c,3,6,2,7,'#8a5a36');cR(c,13,6,2,7,'#5a3420');cR(c,2,12,14,2,'#6b4430');cR(c,1,13,3,1,'#6b4430');cR(c,14,13,3,1,'#5a3420');
cR(c,4,3,10,1,'#caa476');cR(c,3,4,12,2,'#caa476');cR(c,4,6,10,1,'#c99b5c');cR(c,6,4,6,1,'#bc966c');cR(c,8,4,2,1,'#caa476');cR(c,5,5,1,1,'#bc966c');cR(c,12,5,1,1,'#bc966c');
if(clean!==true){cR(c,3,7,2,3,'#5c9a3c');cR(c,4,3,3,1,'#5c9a3c');}
if(wdSnowNow){cR(c,4,2,10,1,SNW.hi);cR(c,3,3,12,1,SNW.hi);cR(c,3,4,12,1,SNW.b);cR(c,12,3,3,2,SNW.b);for(let x=3;x<15;x++)if(x%3)cR(c,x,5,1,1,SNW.sh);}},'#2a2430');}


const WD_FLY=[[5,5,5],[4,4,4],[6,3,4],[3,3,3]];
function flyCv(v,seed){const [a,b,sl]=WD_FLY[v]||WD_FLY[1],sw=a>=5?4:a>=4?3:2,w=2*a+5,h=b+sl+4,cx=a+2,r=rng(seed*29+v);
return wdPaint(w,h,c=>{const y0=1,sx=cx-(sw>>1);
for(let y=y0+b+1;y<h-1;y++){cR(c,sx,y,sw,1,'#f6ead2');cR(c,sx+sw-1,y,1,1,'#d9c4a3');}
cR(c,sx-1,h-2,sw+2,1,'#f6ead2');cR(c,sx+sw,h-2,1,1,'#d9c4a3');
if(sl>=5){const ry=y0+b+2;cR(c,sx-1,ry,sw+2,1,'#fffdf7');cR(c,sx-1,ry+1,1,1,'#f6ead2');cR(c,sx+sw,ry+1,1,1,'#f6ead2');}
for(let y=0;y<=b;y++){const k=(b-y)/(b+.5),hw=Math.max(1,Math.round(a*Math.sqrt(Math.max(0,1-k*k))));
cR(c,cx-hw,y0+y,2*hw+1,1,'#d9483b');cR(c,cx+hw-1,y0+y,2,1,'#d9483b');if(y<=b*.5&&hw>1)cR(c,cx-hw+1,y0+y,hw,1,'#d9483b');}
cR(c,cx-a+1,y0+b+1,2*a-1,1,'#fde4d0');cR(c,cx-a+2,y0+b+1,1,1,'#d9c4a3');cR(c,cx+a-2,y0+b+1,1,1,'#d9c4a3');
for(let i=0;i<a+1;i++){const y=y0+1+Math.floor(r()*Math.max(1,b-1)),k=(b-(y-y0))/(b+.5),hw=Math.round(a*Math.sqrt(Math.max(0,1-k*k)))-1;if(hw<1)continue;
const x=cx-hw+Math.floor(r()*(2*hw));if(a>=5&&i%2===0){cR(c,x,y,2,2,'#fffdf7');cR(c,x+1,y+1,1,1,'#f7d3b5');}else cR(c,x,y,a>=4?2:1,1,'#fffdf7');}
if(wdSnowNow)for(let y=0;y<(b>=4?2:1);y++){const k=(b-y)/(b+.5),hw=Math.max(1,Math.round(a*Math.sqrt(Math.max(0,1-k*k))))-(y?1:0);cR(c,cx-hw,y0+y,2*hw+1,1,SNW.b);cR(c,cx-hw,y0+y,hw,1,SNW.hi);if(y)cR(c,cx+hw,y0+y,1,1,SNW.sh);}
},'#2a2430');}



const WD_GRASSY={giant:22,aoak:14,pine:6,crook:7,oak:7,fir:5,rock:10,shrub:13,stump:8,bbush:14,log:22,fern:0};
function wdGrassy(k,cv){const n=WD_GRASSY[k];if(!n)return cv;const c=cv.getContext('2d'),w=cv.width,h=cv.height,r=rng(w*31+h);
for(let i=0;i<Math.round(n/2.6);i++){const x=Math.round(w/2+(r()-.5)*2*n),a=2+Math.floor(r()*4),q=r()<.5;if(x<1||x>w-3)continue;cR(c,x,h-a,1,a,q?'#3c8a3a':'#4f9e43');cR(c,x+(q?1:-1),h-a+1,1,a-1,q?'#5f9a50':'#2f7a3a');}
return cv;}
const wdH=h=>h>8?Math.round(h/4)*4:h;
let wdSprC={0:{}},wdEdge=false;
function wdSpr(k,h,s,p,nb){const wn=winterOn()&&!wdEdge,key=k+'|'+h+'|'+s+'|'+p+(wn?'|w':''),C=wdSprC[nb]||(wdSprC[nb]={});if(C[key])return C[key];
if(nb){const a=wdSpr(k,h,s,p,0),cv=C[key]=wdTint(a,nb*.22);if(wn&&(k==='giant'||k==='aoak'||k==='pine')){
const c=cv.getContext('2d');c.globalAlpha=1;const d=a.getContext('2d').getImageData(0,0,a.width,a.height).data;for(let y=0;y<a.height/2;y++)for(let x=0;x<a.width;x++){const i=(y*a.width+x)*4;if(d[i]>195&&d[i+2]>205)cR(c,x,y,1,1,d[i]>235?SNW.b:SNW.lo);}}return cv;}
const was=wdSnowNow;wdSnowNow=wn&&(k==='giant'||k==='aoak'||k==='pine');
try{return C[key]=wdGrassy(k,k==='bbush'?bbushCv(p):k==='log'?wdLogCv():k==='plot'?wdPlotCv():k==='branch'?branchCv():k==='fir'?firCv(h,s,p):k==='oak'?oakCv(h,s,p):k==='birch'?birchCv(h,s):k==='giant'||k==='aoak'?aoakCv(h,s,p):k==='pine'?pineCv(h,s):k==='crook'?crookCv(h,s,p):k==='stump'?stumpCv(s):WD_UNDER[k]?underCv(k,s,p):flyCv(p,s));}finally{wdSnowNow=was;}}

function wdHeal(){if(!wdBase)return;let lost=false;try{lost=wdBase.bg.getContext('2d').getImageData(WD_M,WD_M,1,1).data[3]===0;}catch(e){lost=true;}
if(lost){wdBase=null;wdSprC={0:{}};for(const k in wdAniC)delete wdAniC[k];}}
function drawWdTree(t,nb){const cv=wdSpr(t.k,t.h,t.s,t.p,nb);
if(t.k==='fly'||t.k==='bell'||t.k==='glow')wdFoot(t.x,t.y,4,1);else wdFoot(t.x,t.y,t.k==='pine'?8:t.k==='crook'?11:t.k==='fir'||t.k==='oak'?Math.max(5,Math.round(cv.width*.2)):Math.max(3,Math.round(cv.width*.34)),3);
X.drawImage(cv,t.x-((cv.width-1)>>1),t.y-cv.height+1);}
function drawFir(x,y,h,seed,nb){drawWdTree({k:'fir',x,y,h:wdH(h),s:13+(seed%6)*7,p:(seed>>2)%3},nb);}

function branchCv(){return wdPaint(112,34,c=>{const r=rng(35),K=BARK.oak,P=PAD_PALS.oak[0],L=A=>wdCurve(A,10);
wdLimb(c,L([[66,15],[74,9],[80,6]]),3,1,K);wdLimb(c,L([[2,20],[18,15],[36,17],[54,14],[72,17],[92,14],[104,16]]),7,2,K);wdLimb(c,L([[84,15],[92,20],[98,21]]),2,1,K);
[[24,12],[25,9],[46,14],[60,13]].forEach(([x,n])=>cR(c,x,n>12?13:14,5,1,'#5f9a50'));wdMoss(c,16,20,6,13,r);
wdPad(c,81,6,6,4,P,r);wdPad(c,99,20,6,4,P,r);wdPad(c,104,14,7,5,P,r);},'#10241a');}
function drawVineBranch(nb){X.drawImage(wdSpr('branch',0,1,0,nb),62,WD_PV.y-16);}

function drawOwl(x,y,t,up){R(x-4,y-11,9,11,'#2a2430');R(x-3,y-12,2,1,'#2a2430');R(x+2,y-12,2,1,'#2a2430');R(x-3,y-10,7,9,'#8a5a36');R(x-3,y-10,1,9,'#a06c48');R(x-2,y-5,5,4,'#dab78c');R(x-1,y-4,1,1,'#8a5a36');R(x+1,y-3,1,1,'#8a5a36');
const bl=!up||(t%5)<.15;[-3,1].forEach(d=>{R(x+d,y-9,3,3,bl?'#a06c48':'#f6ead2');if(bl)R(x+d,y-7,3,1,'#2a2430');else R(x+d+1,y-8,1,1,'#2a2430');});R(x,y-7,1,2,'#f2a03a');R(x-2,y,2,1,'#f2a03a');R(x+1,y,2,1,'#f2a03a');}
function wdVineLine(x0,y0,x1,y1,sh){const n=Math.max(1,Math.round(Math.hypot(x1-x0,y1-y0)));
for(let i=0;i<=n;i++){const k=i/n,x=Math.round(x0+(x1-x0)*k),y=Math.round(y0+(y1-y0)*k);R(x-1,y,4,1,sh('#10241a'));R(x,y,2,1,sh('#4a7a32'));R(x,y,1,1,sh('#84bc52'));
if(i%6===3){const s=(i/6|0)%2?3:-3;R(x+s-(s>0?0:1),y,3,1,sh('#10241a'));R(x+s,y,2,1,sh('#5c9a3c'));R(x+(s>0?s+1:s),y-1,1,1,sh('#84bc52'));}}}

function drawRock(nt){const {x,y}=WD_ROCK,sh=c=>mix(c,'#221a42',nt*.55);
wdFoot(x+1,y,16,4);
const o=(X0,Y0,a,b,c)=>ell(x+X0,y+Y0,a,b,sh(c));
o(-3,-9,13,10,'#2a2430');o(8,-5,8,6,'#2a2430');o(-3,-9,12,9,'#2d2d35');o(-4,-10,11,8,'#9f9ca2');o(-6,-12,7,4,'#9f9ca2');
o(8,-5,7,5,'#2d2d35');o(7,-6,6,4,'#9f9ca2');R(x-1,y-8,1,5,sh('#2d2d35'));R(x,y-5,1,3,sh('#2d2d35'));
o(-5,-15,8,3,'#4a7a32');o(-6,-16,6,2,'#5f9a50');R(x-9,y-17,4,1,sh('#84bc52'));R(x-11,y-13,2,3,sh('#4a7a32'));R(x+1,y-13,2,2,sh('#4a7a32'));o(7,-9,4,1,'#5f9a50');const r=rng(9);wdBlades(x-11,y+2,4,r);wdBlades(x+5,y+3,4,r);}
function drawFern(x,y,nt){const c=mix(WDC.fern,'#221a42',nt*.55),l=mix(WDC.fernL,'#221a42',nt*.55);
[[-6,-3],[-4,-6],[-1,-8],[2,-7],[5,-4]].forEach(([dx,dy])=>{const sx=Math.sign(dx)||1;for(let k=0;k<4;k++){R(x+Math.round(dx*k/3),y+Math.round(dy*k/3),1,1,c);if(k%2)R(x+Math.round(dx*k/3)+sx,y+Math.round(dy*k/3)+1,1,1,l);}});}
function drawFlowers(x,y,nt,seed){const r=rng(seed),sh=c=>mix(c,'#221a42',nt*.55);
for(let i=0;i<9;i++){const fx=x+Math.round((r()-.5)*16),fy=y+Math.round((r()-.5)*8),col=['#ffffff','#9fc4ef','#f2d16b'][i%3];R(fx,fy,1,1,sh(col));if(i%3===0){R(fx-1,fy,1,1,sh(col));R(fx+1,fy,1,1,sh(col));R(fx,fy-1,1,1,sh(col));R(fx,fy,1,1,sh('#ffd23f'));}}}

function wdLogCv(){return wdPaint(53,21,c=>{const K=BARK.oak;
wdLimb(c,[[13,10],[9,5],[8,2]],4,2,K);cR(c,7,1,2,1,'#c69f72');
cEll(c,5,13,3,5,K[0]);for(let i=5;i<45;i++){const t=Math.round(Math.sin(i/7)*.8);cR(c,i,8+t,1,11-t,K[1]);cR(c,i,8+t,1,2,K[2]);cR(c,i,16,1,3,K[0]);}
[[9,12,8],[21,14,6],[31,11,7],[14,15,4],[36,14,5]].forEach(([x,y,n])=>{cR(c,x,y,n,1,K[0]);cR(c,x+1,y-1,n-3,1,K[2]);});cR(c,25,11,3,2,K[0]);cR(c,26,11,1,1,'#1d1a22');
cEll(c,45,13,4,6,K[0]);cEll(c,45,13,3,5,'#c69f72');cEll(c,45,13,2,3,'#a06c48');cEll(c,45,13,1,2,'#dab78c');cR(c,45,13,1,1,'#6b4430');
cR(c,15,7,17,2,'#4a7a32');cR(c,16,6,13,2,'#5f9a50');cR(c,18,6,6,1,'#84bc52');cR(c,17,9,3,2,'#4a7a32');cR(c,27,9,2,2,'#4a7a32');cR(c,35,8,5,1,'#5f9a50');
[[20,15,5],[33,13,4],[26,17,4]].forEach(([x,y,n])=>{cR(c,x-1,y+1,n+2,2,'#3b2a22');cR(c,x,y,n,2,'#f2a03a');cR(c,x,y,n,1,'#f2d16b');});
},'#2a2430');}
function drawWdLog(){const {x,y}=WD_LOG,cv=wdSpr('log',0,1,0,0);wdFoot(x,y+1,24,4);X.drawImage(cv,x-26,y-18);}


const BB_AT=[[9,14],[13,17],[17,8],[21,10],[27,14],[30,17],[19,18],[23,20],[7,20]];
function bbushCv(p){const blue=p>1,full=p%2===0,r=rng(blue?88:87),P=blue?PAD_PALS.pine:PAD_PALS.oak[0];
return wdPaint(39,29,c=>{[[[19,27],[13,22],[9,18]],[[19,27],[20,20],[19,14]],[[20,27],[26,22],[30,18]]].forEach(A=>wdLimb(c,A,3,2,BARK.oak));
wdPad(c,19,9,11,7,P,r);wdPad(c,8,17,7,6,P,r);wdPad(c,30,17,7,6,P,r);wdPad(c,13,14,9,6,P,r);wdPad(c,26,13,9,6,P,r);wdPad(c,20,19,10,6,P,r);
if(full)BB_AT.forEach(([x,y],i)=>{const [d,m,l]=blue?['#221a42','#1f3fa8','#8fa0d6']:['#5a3420','#d9483b','#f4a7b9'];
cR(c,x-1,y,5,3,P[0]);cR(c,x,y-1,3,5,P[0]);cR(c,x,y,3,3,m);cR(c,x+2,y+2,1,1,d);cR(c,x+1,y+2,1,1,d);cR(c,x,y,1,1,l);
if(i%3!==2){const a=x+(i%2?-3:3),b=y+2;cR(c,a-1,b,4,3,P[0]);cR(c,a,b,2,2,m);cR(c,a,b,1,1,l);}cR(c,x+1,y-2,3,1,P[3]);cR(c,x+2,y-1,1,1,P[2]);});
else BB_AT.forEach(([x,y],i)=>{if(i%2)cR(c,x,y,2,1,P[3]);});
},'#10241a');}
function drawBush(i){const b=WD_BUSH[i],picked=wdBag().bu[i],cv=wdSpr('bbush',0,1,(i===2?2:0)+(picked?1:0),0),x0=b.x-19,y0=b.y-26;
wdFoot(b.x+1,b.y+1,17,4);X.drawImage(cv,x0,y0);
if(!picked){const tt=performance.now()/1000+i*1.7,ph=tt%3.4;if(ph<.4){const [dx,dy]=BB_AT[Math.floor(tt/3.4)%BB_AT.length],x=x0+dx,y=y0+dy,a=ph<.2?1:0;
R(x+1,y-1-a,1,1,'#ffffff');R(x,y-a,1,1,'#ffffff');R(x+2,y-a,1,1,'#ffffff');if(a)R(x+1,y-3,1,1,'#ffffff');}}}




const wdEll=(c,cx,cy,rx,ry,col)=>{c.fillStyle=col;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));c.fillRect(cx-w,cy+dy,2*w+1,1);}};
function rabbitCv(fr){return wdPaint(22,19,c=>{c.translate(0,2);const B='#bc966c',D='#6e4632',L='#dab78c',W='#fffdf7',WD='#cfd6da',P='#e9b9a9',E='#1d1a22';
if(fr===0){
wdEll(c,9,11,5,4,B);wdEll(c,8,9,4,2,L);
wdEll(c,7,13,3,2,D);wdEll(c,7,12,2,1,B);cR(c,5,15,5,1,D);
wdEll(c,14,7,3,3,B);cR(c,13,5,3,1,L);cR(c,15,9,2,1,L);
cR(c,12,1,2,4,D);cR(c,12,0,1,1,D);cR(c,12,2,1,2,B);cR(c,15,1,2,4,B);cR(c,16,0,1,1,B);cR(c,15,2,1,2,P);
cDisc(c,4,10,2,W);cR(c,3,11,3,1,WD);
cR(c,13,14,2,1,L);cR(c,15,14,1,1,L);
cR(c,15,6,1,2,E);cR(c,17,8,1,1,'#c96f6f');}
else{
wdEll(c,9,9,6,3,B);wdEll(c,8,8,4,1,L);
cR(c,1,11,4,2,D);cR(c,0,12,2,1,D);cR(c,3,10,3,2,D);
wdEll(c,16,7,3,3,B);cR(c,15,5,3,1,L);
cR(c,10,3,4,1,D);cR(c,11,2,3,1,D);cR(c,12,4,5,1,B);cR(c,13,3,3,1,B);cR(c,13,4,3,1,P);
cR(c,16,11,3,1,L);cR(c,18,12,1,1,L);
cDisc(c,4,8,2,W);cR(c,3,9,3,1,WD);
cR(c,17,6,1,2,E);cR(c,19,8,1,1,'#c96f6f');}
},'#2a2430');}
function boarCv(fr){return wdPaint(28,18,c=>{const B='#6b4430',D='#5a3420',L='#a06c48',M='#4a3830',S='#cf9670';
wdEll(c,12,10,9,5,B);wdEll(c,11,8,7,2,L);cR(c,5,14,14,1,D);
for(let x=6;x<18;x+=2)cR(c,x,4+(x%4?0:1),1,2,M);cR(c,6,5,12,1,M);
wdEll(c,20,10,4,4,B);cR(c,18,8,3,1,L);cR(c,17,6,2,2,M);cR(c,18,5,1,1,M);
cR(c,23,10,3,3,S);cR(c,25,10,1,3,'#c96f6f');cR(c,24,11,1,1,'#4a3830');
cR(c,22,13,1,1,'#f6ead2');cR(c,23,12,1,1,'#f6ead2');
cR(c,20,8,1,2,'#1d1a22');
cR(c,2,7,2,1,D);cR(c,2,6,1,1,D);
const st=fr?1:0;[[6,st],[9,1-st],[15,st],[18,1-st]].forEach(([x,u])=>{cR(c,x,14,2,3-u,M);cR(c,x,17-u,2,1,'#3b2a22');});
},'#2a2430');}
const wdAniC={};
function wdAni(k,fr,face,nb){const key=k+fr+face+'|'+nb;if(wdAniC[key])return wdAniC[key];
let cv=nb?wdTint(wdAni(k,fr,1,0),nb*.1375):k==='boar'?boarCv(fr):rabbitCv(fr);
if(face<0){const o=document.createElement('canvas');o.width=cv.width;o.height=cv.height;const c=o.getContext('2d');c.translate(cv.width,0);c.scale(-1,1);c.drawImage(cv,0,0);cv=o;}
return wdAniC[key]=cv;}
function drawBoar(x,y,f,hop,nb){const fr=Math.floor(hop)%2,cv=wdAni('boar',fr,f,nb||0);
wdFoot(x,y,10,3);X.drawImage(cv,x-14,y-cv.height+1);}
function drawRabbit(x,y,f,hop,nb){const u=hop%1,air=hop>0&&u<.6,au=u/.6,up=air?Math.round(16*au*(1-au)):0,fr=air&&au>.12&&au<.88?1:0,cv=wdAni('rabbit',fr,f,nb||0);
X.globalAlpha=.25;ell(x,y+1,up>2?4:5,1,'#10241a');X.globalAlpha=1;X.drawImage(cv,x-11,y-cv.height+1-up);}
function drawSpear(s){const x=Math.round(s.x),y=Math.round(s.y),a=Math.atan2(s.uy,s.ux);X.save();X.translate(x,y);X.rotate(Math.round(a/(Math.PI/4))*(Math.PI/4));
R(-10,0,10,1,'#8a5a36');R(-10,1,10,1,'#6b4430');if(s.forged)R(-2,-1,2,3,'#d9483b');R(0,-1,3,3,'#cfd6da');R(3,0,1,1,'#eef3f2');X.restore();}
function meatImg(k,cooked){const cv=document.createElement('canvas'),big=k==='boar';cv.width=big?10:8;cv.height=big?7:6;const c=cv.getContext('2d'),r=(a,b,w,h,col)=>{c.fillStyle=col;c.fillRect(a,b,w,h);};
const m=cooked?'#cf7652':'#cf9670',md=cooked?'#8a5a36':'#c96f6f',ml=cooked?'#c99b5c':'#e9b9a9';
if(big){r(0,1,7,5,'#2a2430');r(1,2,5,3,m);r(1,2,3,1,ml);r(1,4,5,1,md);r(6,3,3,1,'#f6ead2');r(8,2,2,1,'#f6ead2');r(8,4,2,1,'#f6ead2');}
else{r(0,1,5,4,'#2a2430');r(1,2,3,2,m);r(1,2,2,1,ml);r(4,2,3,1,'#f6ead2');r(6,1,2,1,'#f6ead2');r(6,3,2,1,'#f6ead2');}
return cv;}
const wdMeatCache={};function wdMeat(k,cooked){const key=k+(cooked?'+':'');return wdMeatCache[key]||(wdMeatCache[key]=meatImg(k,cooked));}


const wdChip=document.createElement('div');wdChip.id='wdBag';wdChip.className='wdbag';wdChip.hidden=true;wdChip.setAttribute('role','status');
(()=>{const ic=(fn,w,h,cls)=>{const cv=document.createElement('canvas');cv.width=w;cv.height=h;const c=cv.getContext('2d');fn(c);cv.className='wbi '+cls;cv.style.width=w*2+'px';cv.style.height=h*2+'px';return cv;};

const spear=ic(c=>{[[0,9],[1,8],[2,7],[3,6],[4,5]].forEach(([x,y])=>cR(c,x,y,1,1,'#a06c48'));cR(c,5,4,1,1,'#dab78c');
cR(c,9,0,1,1,'#cfd6da');cR(c,7,1,3,1,'#cfd6da');cR(c,8,1,1,1,'#cfd6da');cR(c,6,2,3,1,'#9f9ca2');cR(c,6,3,2,1,'#9f9ca2');},10,10,'sp');
const berry=ic(c=>{const ink='#2a2430';[[1,2],[4,2],[2,5]].forEach(([x,y])=>{cR(c,x-1,y-1,4,4,ink);});[[1,2],[4,2],[2,5]].forEach(([x,y])=>{cR(c,x,y,2,2,'#d9483b');cR(c,x,y,1,1,'#cf7652');});cR(c,3,0,1,2,'#3c8a3a');},7,8,'be');
const num=()=>{const s=document.createElement('span');s.className='wbn';return s;};
const ns=num(),nb=num(),nm=num(),nr=num();
const cell=(...els)=>{const s=document.createElement('span');s.className='wbc';els.forEach(e=>s.appendChild(e));return s;};
const cs=cell(spear,ns);


const ham=ic(c=>{cR(c,1,1,6,6,'#8a5a36');cR(c,0,2,8,4,'#8a5a36');cR(c,2,0,4,8,'#8a5a36');cR(c,1,2,6,4,'#c96f6f');cR(c,2,1,4,6,'#c96f6f');cR(c,2,2,3,2,'#e9b9a9');cR(c,5,5,2,1,'#cf7652');
cR(c,8,3,2,2,'#f6ead2');cR(c,9,2,1,1,'#f6ead2');cR(c,9,5,1,1,'#f6ead2');},10,8,'me');
const leg=ic(c=>{cR(c,0,1,4,3,'#e9b9a9');cR(c,1,0,2,1,'#e9b9a9');cR(c,1,1,2,1,'#fde4d0');cR(c,4,2,3,1,'#f6ead2');cR(c,6,1,1,1,'#f6ead2');cR(c,6,3,1,1,'#f6ead2');},7,4,'me');

const pic=(rows,P)=>ic(c=>rows.forEach((r,y)=>[...r].forEach((q,x)=>{if(q!=='k'&&P[q])cR(c,x,y,1,1,P[q]);})),rows[0].length,rows.length,'sm'),nf=num(),ns2=num(),ng=num();
setTimeout(()=>{[[SM_SPEAR,SM_PALP],[SM_STICK,SM_PAL],[SM_STONE,SM_PALS]].forEach(([a,P],i)=>[cf,ck,cg][i].prepend(pic(a,P)));});
const cf=cell(nf),ck=cell(ns2),cg=cell(ng);wdChip.append(cs,cell(berry,nb),cell(ham,nm),cell(leg,nr),cf,ck,cg);


const cells=[...wdChip.children],bag=document.createElement('button');bag.type='button';bag.id='bBag';bag.title='Basket';bag.hidden=true;
document.getElementById('barS').append(bag,wdChip);let last=null,open=false,till=0;
const show=which=>{cells.forEach((c,i)=>{c.hidden=!!which&&!which[i]||i>3&&!(last&&last[i]);});if(cells.every(c=>c.hidden)){wdChip.hidden=true;return;}wdChip.hidden=false;wdChip.style.marginLeft=-Math.round(wdChip.offsetWidth/2)+'px';};
const shut=()=>{open=false;till=0;wdChip.hidden=true;bag.setAttribute('aria-expanded','false');};
bag.onclick=()=>{if(open){shut();return;}open=true;till=0;bag.setAttribute('aria-expanded','true');show();};
document.addEventListener('pointerdown',e=>{if(open&&!wdChip.contains(e.target)&&e.target!==bag)shut();});
addEventListener('keydown',e=>{if(open&&e.key==='Escape')shut();});
setInterval(()=>{const on=started&&scene==='house'&&hroom===4;if(bag.hidden===on){bag.hidden=!on;shut();last=null;}if(!on)return;
const b=wdBag(),now=[wdSpearsLeft(),b.b,b.m.boar,b.m.rabbit,b.fs,b.st,b.sn];if(till&&performance.now()>till)shut();
if(last&&now.every((v,i)=>v===last[i]))return;const was=last;last=now;
[ns,nb,nm,nr,nf,ns2,ng].forEach((n,i)=>{n.textContent=now[i];});cs.classList.toggle('out',now[0]<=0);
bag.setAttribute('aria-label','Basket: '+now[0]+' spears left today, '+now[1]+' berries, '+now[2]+' boar ham, '+now[3]+' rabbit legs'+['forged spears','sticks','stones'].map((w,i)=>now[4+i]?', '+now[4+i]+' '+w:'').join(''));
if(was&&!open){show(now.map((v,i)=>v!==was[i]));till=performance.now()+2200;}},250);})();


function wdBake(){
const M=WD_M,MX=WD_MX,BW=WD_W+2*MX,BH=WD_H+2*M,r=rng(77),win=winterOn(),mk=()=>{const c=document.createElement('canvas');c.width=BW;c.height=BH;return c;},bg=mk(),fg=mk(),old=X;
try{
X=bg.getContext('2d');X.translate(MX,M);

R(-MX,-M,BW,BH,'#4a7a32');
const moss=(x,y,n)=>{for(let i=0;i<n;i++){const a=r()*6.28,d=r()*n*.32;R(Math.round(x+Math.cos(a)*d*1.7),Math.round(y+Math.sin(a)*d*.7),2+Math.floor(r()*4),1,['#3c8a3a','#2f7a3a','#5f9a50'][i%3]);}};
const spk=['#2f7a3a','#5f9a50','#1f5a2e','#3c8a3a','#4a7a32'];
for(let i=0;i<Math.round(3600*BW*BH/(832*752));i++)R(Math.floor(r()*BW)-MX,Math.floor(r()*BH)-M,r()<.4?2:1,1,spk[i%5]);
X.globalAlpha=.4;wdRuns(0,100,WD_W,WD_H-100,(x,y)=>wdVn(x/21,y/11,51)+(wdVn(x/3,y/2,52)-.5)*.16>.66?'#2f7a3a':null);X.globalAlpha=1;

const blob=(e,col,j)=>{ell(e.x,e.y,e.rx,e.ry,col);for(let i=0;i<e.rx*5;i++){const a=r()*Math.PI*2,d=Math.floor(r()*r()*j*2);R(Math.round(e.x+Math.cos(a)*(e.rx+d))-Math.floor(r()*j),Math.round(e.y+Math.sin(a)*(e.ry+d*.7)),1+Math.floor(r()*j),1,col);}};
const sub=(e,dx,dy)=>({x:e.x,y:e.y,rx:e.rx-dx,ry:e.ry-dy});
blob(WD_CLEAR,'#6f9f4a',6);blob(sub(WD_CLEAR,14,10),'#79a852',4);blob(sub(WD_CLEAR,42,28),'#82b05a',3);
blob(WD_MEAD,'#6f9f4a',6);blob(sub(WD_MEAD,16,10),'#79a852',4);blob(sub(WD_MEAD,60,26),'#82b05a',3);
for(let i=0;i<14;i++){const e=i<6?WD_CLEAR:WD_MEAD,a=r()*Math.PI*2,d=r()*.7;X.globalAlpha=.45;ell(Math.round(e.x+Math.cos(a)*e.rx*d),Math.round(e.y+Math.sin(a)*e.ry*d),6+Math.floor(r()*8),2+Math.floor(r()*2),'#82b05a');X.globalAlpha=1;}
wdWorld().T.forEach(t=>{const n=t.k==='giant'?60:t.k==='aoak'?44:20;moss(t.x,t.y+2,n);});

{const main=[];for(let y=WD_H+M;y>=690;y-=16)main.push([wdPathX(y),y]);const A1=wdCurve(WD_TRAIL1,14),A2=wdCurve(WD_TRAIL2,14),q=rng(8);
wdPaintPaths([[main,8.5,1],[A1,6.5,2],[A2,6,3,1]]);
const A=wdCurve(WD_GTR,14);for(let i=15,n=0;i<A.length-4;n++){wdSlab(A[i][0]+[2,-2,3,-3,0][n%5],A[i][1],[6,5,7,5,6][n%5],q);i+=[11,13,10,14][n%4];}
}

for(let i=0;i<110;i++){const x=14+Math.floor(r()*(WD_W-28)),y=112+Math.floor(r()*(WD_H-116)),in1=wdInEll(x,y,WD_CLEAR,-10)||wdInEll(x,y,WD_MEAD,-10);if(in1&&r()<.86||wdWater(x,y))continue;
const c=['#c69f72','#cf7652','#bc966c','#dfa868','#8a5a36'][i%5];R(x,y,2,1,c);if(i%3===0)R(x+1,y-1,1,1,c);}
wdPaintStream();wdPaintBridge();wdPaintShade();

const tuft=(x,y,a,b)=>{R(x,y-2,1,2,a);R(x-1,y-1,1,1,a);R(x+1,y-3,1,3,b);R(x+2,y-1,1,1,a);};
for(let i=0;i<120;i++){const x=20+Math.floor(r()*(WD_W-40)),y=100+Math.floor(r()*(WD_H-96));if(wdStreamD(x,y)<4||wdOnBridge(x,y,4))continue;tuft(x,y,'#4a7a32','#5c9a3c');}
for(let i=0;i<120;i++){const e=i%3?WD_MEAD:WD_CLEAR,a=r()*Math.PI*2,d=Math.sqrt(r())*.95,x=Math.round(e.x+Math.cos(a)*e.rx*d),y=Math.round(e.y+Math.sin(a)*e.ry*d);
if(i%2)tuft(x,y,'#3c8a3a','#84bc52');else if(win)tuft(x,y,'#3c8a3a','#84bc52');else{const col=['#ffffff','#f2d16b','#9fc4ef','#f4a7b9'][i%4];R(x,y,1,1,col);if(i%8===0){R(x-1,y,1,1,col);R(x+1,y,1,1,col);R(x,y-1,1,1,col);R(x,y,1,1,'#ffd23f');}R(x,y+1,1,1,'#3c8a3a');}}
if(!win)[[36,166,3],[196,188,5],[58,222,8],[166,222,11],[96,600,13],[150,668,15],[44,634,17]].forEach(([x,y,k])=>drawFlowers(x,y,0,k));

const leafy=(y,step,rad,col)=>{for(let x=-MX;x<WD_W+MX;x+=step){const q=rad+Math.floor(r()*rad*.6);disc(x+Math.floor(r()*6),y+Math.floor(r()*8),q,col);}};
R(-MX,-M,BW,M+96,'#10241a');leafy(4,9,8,mix('#10241a','#1f5a2e',.25));leafy(34,10,9,mix('#10241a','#1f5a2e',.5));R(-MX,40,BW,56,mix('#10241a','#1f5a2e',.5));leafy(94,12,6,mix('#10241a','#1f5a2e',.8));
wdEdge=true;const rows=[],tree=(x,y,max)=>{const q=r(),z=r(),k=q<.5?'fir':q<.6&&max>90?'pine':'oak';
return {k,x,y,h:k==='pine'?Math.min(max,88+Math.floor(z*48)):k==='fir'?30+Math.floor(z*(Math.min(max,84)-30)):k==='aoak'?64+Math.floor(z*16):38+Math.floor(z*18),p:Math.floor(r()*(k==='crook'?4:3))};};
for(let x=-MX;x<WD_W+MX;x+=15+Math.floor(r()*9)){const y=68+Math.floor(r()*10),z=r();rows.push(z<.3?{k:'pine',x,y,h:72+Math.floor(r()*16),p:0,far:2}:{k:z<.6?'oak':'fir',x,y,h:40+Math.floor(r()*30),p:Math.floor(r()*3),far:2});}
for(let x=-MX+6;x<WD_W+MX;x+=19+Math.floor(r()*12))rows.push(Object.assign(tree(x,92+Math.floor(r()*11),104),{far:1}));
for(let x=-MX;x<WD_W+MX;x+=16+Math.floor(r()*18))rows.push({k:'shrub',far:1,x,y:106+Math.floor(r()*5),h:0,p:Math.floor(r()*3)});
for(let y=110;y<WD_H;y+=13+Math.floor(r()*6)){
for(let x=-MX+4;x<=10;x+=18+Math.floor(r()*10))rows.push(Object.assign(tree(x,y+Math.floor(r()*8),136),{far:clamp(1+Math.round((6-x)/34),1,3)}));
for(let x=WD_W-10;x<WD_W+MX;x+=18+Math.floor(r()*10))rows.push(Object.assign(tree(x,y+Math.floor(r()*8),136),{far:clamp(1+Math.round((x-WD_W-6)/34),1,3)}));}
rows.filter(t=>t.x<-6||t.x>WD_W+30||wdStreamD(t.x,t.y)>9).sort((a,b)=>a.y-b.y).forEach((t,i)=>{t.s=13+(i%3)*7;t.h=wdH(t.h);drawWdTree(t,t.far||0);});

X=fg.getContext('2d');X.translate(MX,M);const fr=[];
for(let y=WD_H-14;y<WD_H+M;y+=13+Math.floor(r()*4))for(let x=-MX+Math.floor(r()*14);x<WD_W+MX;x+=17+Math.floor(r()*9)){
const t=tree(x,y+Math.floor(r()*5),clamp(56+(y-WD_H)*.7,56,136)),gap=Math.abs(x-wdPathX(y));if(gap<24||gap<WD_KIND[t.k].hw(t.h)+10)continue;t.far=clamp(1+Math.round((y-WD_H-10)/38),1,3);fr.push(t);}
for(let x=-MX;x<WD_W+MX;x+=26+Math.floor(r()*20)){const y=WD_H-20+Math.floor(r()*9);if(Math.abs(x-wdPathX(y))>24)fr.push({k:'shrub',far:1,x,y,h:0,p:Math.floor(r()*3)});}
fr.sort((a,b)=>a.y-b.y).forEach((t,i)=>{t.s=13+(i%3)*7;t.h=wdH(t.h);drawWdTree(t,t.far||0);});
}finally{X=old;wdEdge=false;wdSprC={0:{}};}
return {bg,fg};}
let wdBase=null;
function wdLayers(){const wn=winterOn();if(wdBase&&wdBase.win!==wn){wdBase=null;wdSprC={0:{}};}
if(!wdBase){wdBase=wdBake();wdBase.win=wn;}return wdBase;}




const WD_MOON='#5a659c',WD_MOONADD='#050c22',WD_AMBER='#ffa260',WD_AMBERADD='#602800',WD_POOL='#8898d8'; /*palette:off*/
let wdLm=null;
function wdPool(c,x,y,rx,ry,from,to,n){for(let i=1;i<=n;i++){const k=1-(i-1)/n;pxEllPath(c,Math.round(x),Math.round(y),Math.max(1,Math.round(rx*k)),Math.max(1,Math.round(ry*k)));c.fillStyle=mix(from,to,Math.pow(i/n,1.25));c.fill();}}
function wdLightMaps(nt){const q=Math.round(nt*8)/8;if(wdLm&&wdLm.q===q)return wdLm;
const mk=(w,h)=>{const o=document.createElement('canvas');o.width=w;o.height=h;return o;},LW=WD_W+2*WD_MX,m=wdLm?wdLm.m:mk(LW,WD_H),a=wdLm?wdLm.a:mk(LW,WD_H),cm=m.getContext('2d'),ca=a.getContext('2d');
const M0=mix('#ffffff',WD_MOON,q),A0=mix('#000000',WD_MOONADD,q),to=c=>mix('#ffffff',c,q),ad=c=>mix('#000000',c,q),{x,y}=CV_FIRE; /*palette:off*/
cm.globalCompositeOperation=ca.globalCompositeOperation='source-over';cm.fillStyle=M0;cm.setTransform(1,0,0,1,0,0);ca.setTransform(1,0,0,1,0,0);cm.fillRect(0,0,LW,WD_H);ca.fillStyle=A0;ca.fillRect(0,0,LW,WD_H);cm.translate(WD_MX,0);ca.translate(WD_MX,0);
wdPool(cm,x,y-12,132,102,M0,to(WD_AMBER),20);wdPool(ca,x,y-6,108,78,A0,ad(WD_AMBERADD),16);
cm.fillStyle=to('#46608a');wdStr().forEach(p=>{if(p.x<WD_SRC||p.x>WD_W+16)return;const n=p.hw-1;for(let j=-n;j<=n;j++){const k=Math.round(Math.sqrt(n*n-j*j));cm.fillRect(Math.round(p.x)-k,Math.round(p.y)+j,2*k+1,1);}});cm.fillStyle=M0;cm.fillRect(WD_BR.x-WD_BR.hw,WD_BR.y-WD_BR.l,2*WD_BR.hw,2*WD_BR.l); /*palette:off*/
cm.globalCompositeOperation=ca.globalCompositeOperation='lighten';
wdPool(cm,WD_CLEAR.x,WD_CLEAR.y,104,62,M0,to(WD_POOL),14);wdPool(ca,WD_CLEAR.x,WD_CLEAR.y,86,50,A0,ad('#0a1c3a'),10); /*palette:off*/
wdWorld().U.filter(o=>o.k==='glow').forEach(({x:gx,y:gy})=>{wdPool(cm,gx,gy-4,10,8,M0,'#ffffff',4);wdPool(ca,gx,gy-4,11,8,A0,ad('#0a3440'),4);}); /*palette:off*/
ca.globalCompositeOperation='lighter';
WD_BEAMS.forEach(([bx,by,w,l])=>[0,1,2,3,4].forEach(i=>{ca.fillStyle=ad('#070511');for(let j=0;j<l-i*9;j++)if(w>i*4)ca.fillRect(bx+j+i*2,by+j,w-i*4,1);})); /*palette:off*/
return wdLm={q,m,a,M0,A0};}
const WD_BEAMS=[[92,246,20,62],[118,242,9,46],[150,396,16,64],[172,392,7,48],[30,480,16,60]];

const WD_FLIES=(()=>{const r=rng(5501),L=[];for(let i=0;i<26;i++)L.push([20+r()*(WD_W-40),130+r()*(WD_H-170),r()*6.28,.3+r()*.4]);return L;})();
const wdFlyAt=([x,y,p,v],t)=>({x:Math.round(x+Math.sin(t*v+p)*14+Math.sin(t*v*2.3+p)*4),y:Math.round(y+Math.cos(t*v*.8+p)*8),on:Math.sin(t*v*3+p*2)>-.35});
let wdNm=null,wdNa=null;
function wdNight(t,nt){const L=wdLightMaps(nt),q=L.q;if(!q)return;
if(!wdNm){wdNm=document.createElement('canvas');wdNa=document.createElement('canvas');}
const lay=(cv,base,src)=>{if(cv.width!==W||cv.height!==H){cv.width=W;cv.height=H;}const c=cv.getContext('2d');c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.fillStyle=base;c.fillRect(0,0,W,H);c.translate(RX,RY);c.drawImage(src,-WD_MX,0);c.globalCompositeOperation='lighten';return c;}; /*palette:off*/
const cm=lay(wdNm,L.M0,L.m),ca=lay(wdNa,L.A0,L.a),to=c=>mix('#ffffff',c,q),ad=c=>mix('#000000',c,q); /*palette:off*/
wdPool(cm,av.x,av.y-12,30,26,L.M0,to('#dce2f8'),7); /*palette:off*/
elfAll().forEach(e=>wdPool(cm,e.x,e.y-8,12,12,L.M0,to('#a8c0c8'),4)); /*palette:off*/
if(q>.4)WD_FLIES.forEach(f=>{const p=wdFlyAt(f,t);if(p.on)wdPool(ca,p.x,p.y,6,6,L.A0,ad('#4a3c08'),3);}); /*palette:off*/
ca.globalCompositeOperation='lighter';const fl=Math.floor(t*9)%5;wdPool(ca,CV_FIRE.x,CV_FIRE.y-6,30+fl%3*2,22+fl%2*2,'#000000',ad('#2c1602'),4); /*palette:off*/
smithGlow(ca,ad);
g.save();g.globalCompositeOperation='multiply';g.drawImage(wdNm,0,0);g.globalCompositeOperation='lighter';g.drawImage(wdNa,0,0);g.restore();
g.save();g.translate(RX,RY);
if(q>.4){WD_FLIES.forEach(f=>{const p=wdFlyAt(f,t);if(p.on){R(p.x-1,p.y,3,1,'#c99b5c');R(p.x,p.y-1,1,3,'#c99b5c');R(p.x,p.y,1,1,'#ffd23f');}});
const P=wdStr();for(let i=0;i<60;i++){const p=P[(i*61)%P.length],o=((i*17)%21/10-1)*(p.hw-4),x=Math.round(p.x+p.nx*o),y=Math.round(p.y+p.ny*o);if(x>WD_SRC+4&&x<WD_W-14&&!wdOnBridge(x,y,6)&&wdStreamD(x,y)<-4&&Math.sin(t*1.6+i*2.1)>.25)R(x-1,y,2+i%3,1,i%4?'#52a3b4':'#a8e0da');}}
g.restore();}



const WD_SUN={sh:['#b6cfc8','#c4a3a4'],pool:['#fffdf0','#ffe6b8'],spot:['#fffbe0','#ffdf9c'],add:['#1c1604','#38200a'],beam:['#0b0903','#0d0702']}; /*palette:off*/
const WD_RAYS=[[146,392,24,88],[178,400,10,62],[34,520,30,108],[76,530,12,80],[60,168,22,70]];
const WD_SPOTS=(()=>{const r=rng(77),L=[];for(let i=0;i<60;i++)L.push([14+r()*(WD_W-28),230+r()*(WD_H-250),3+r()*6]);return L;})();
const WD_SUNNY=[[24,120,192,136],[142,288,70,86],[96,392,134,116],[22,509,192,170]];
let wdDm=null;
function wdDayMaps(warm,day){const w=Math.round(warm*6)/6,d=Math.round(day*8)/8;if(wdDm&&wdDm.w===w&&wdDm.d===d)return wdDm;
const LW=WD_W+2*WD_MX,LH=WD_H+2*WD_M,mk=()=>{const o=document.createElement('canvas');o.width=LW;o.height=LH;return o;},m=wdDm?wdDm.m:mk(),a=wdDm?wdDm.a:mk(),cm=m.getContext('2d'),ca=a.getContext('2d');
const mul=k=>mix('#ffffff',mix(WD_SUN[k][0],WD_SUN[k][1],w),d),add=k=>mix('#000000',mix(WD_SUN[k][0],WD_SUN[k][1],w),d),M0=mul('sh'),A0='#000000',ML=mul('pool'),AL=add('add'); /*palette:off*/
[[cm,M0],[ca,A0]].forEach(([c,base])=>{c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.fillStyle=base;c.fillRect(0,0,LW,LH);c.translate(WD_MX,WD_M);c.globalCompositeOperation='lighten';});
[[WD_CLEAR.x,WD_CLEAR.y,112,66,12],[WD_MEAD.x,WD_MEAD.y,112,64,12],[150,452,52,60,9],[176,330,34,44,7]].forEach(([x,y,rx,ry,n])=>{wdPool(cm,x,y,rx,ry,M0,ML,n);wdPool(ca,x,y,rx*.85,ry*.85,A0,AL,n);});
WD_SPOTS.forEach(([x,y,r])=>wdPool(cm,x,y,r*1.5,r,M0,mul('spot'),2));
ca.globalCompositeOperation='lighter';ca.fillStyle=add('beam');
WD_RAYS.forEach(([bx,by,bw,l])=>{for(let i=0;i<5&&bw>i*4;i++)for(let j=i*5;j<l-i*9;j++)ca.fillRect(bx+Math.floor(j*.6)+i*2,by+j-(i*7)%5,bw-i*4,1);});
return wdDm={w,d,m,a};}
function wdSunlight(t,nt,warm){if(nt>.93)return;const L=wdDayMaps(warm,1-nt);
g.save();g.translate(RX,RY);g.globalCompositeOperation='multiply';g.drawImage(L.m,-WD_MX,-WD_M);g.globalCompositeOperation='lighter';WD_SUNNY.forEach(([x,y,w,h])=>{if(y+RY<H&&y+h+RY>0)g.drawImage(L.a,x+WD_MX,y+WD_M,w,h,x,y,w,h);});g.globalCompositeOperation='source-over';
if(nt<.4)WD_RAYS.forEach(([x,y,w,l],i)=>{for(let k=0;k<3;k++){const u=(t*.035+k*.37+i*.21)%1,j=l*(.15+u*.6);if(Math.sin(t*.9+k*2+i)>-.4)R(Math.round(x+j*.6+w*(.25+.25*k)+Math.sin(t*.5+k*3+i)*3),Math.round(y+j),1,1,'#f2d16b');}});
g.restore();}

function wdMarkDraw(t){if(!wdMark||!av.target||wdSteerOn){if(!av.target)wdMark=null;return;}
const x=Math.round(wdMark.x),y=Math.round(wdMark.y),k=3+(Math.floor(t*4)%2);[[-1,-1],[1,-1],[-1,1],[1,1]].forEach(([a,b])=>{const cx=x+a*(k+2),cy=y+b*k;R(a<0?cx:cx-1,cy,2,1,'#f6ead2');R(cx,b<0?cy:cy-1,1,2,'#f6ead2');});}

let wdOutA=null,wdOutB=null,wdOutC=null,wdOutM=null;
function wdOutline(o,ride){if(av.kh>0||wdSw||av.hop)return;const w=wdWorld(),ax=Math.round(av.x),ay=Math.round(av.y),CW0=40,CH0=52,ox=ax-20,oy=ay-44;
const T=w.T.filter(q=>q.y>av.y&&q.k!=='stump'&&q.y-WD_KIND[q.k].up(q.h)-6<ay&&Math.abs(q.x-ax)<WD_KIND[q.k].hw(q.h)+16);if(!T.length&&ay<WD_H-90)return;
if(!wdOutA)[wdOutA,wdOutB,wdOutC]=[0,1,2].map(()=>{const c=document.createElement('canvas');c.width=CW0;c.height=CH0;return c.getContext('2d');});
const [A,B,C]=[wdOutA,wdOutB,wdOutC],clr=c=>{c.setTransform(1,0,0,1,0,0);c.globalCompositeOperation='source-over';c.clearRect(0,0,CW0,CH0);};[A,B,C].forEach(clr);
A.setTransform(1,0,0,1,-ox,-oy);if(ride){const k=X;X=A;try{rdMe(o.t);}finally{X=k;}}else drawAvatar(A,ax,ay,meLook(),Object.assign({},o,{shadow:false}));A.setTransform(1,0,0,1,0,0);
[[1,0],[-1,0],[0,1],[0,-1]].forEach(([a,b])=>B.drawImage(A.canvas,a,b));B.globalCompositeOperation='source-in';B.fillStyle='#f6ead2';B.fillRect(0,0,CW0,CH0);B.globalCompositeOperation='destination-out';B.drawImage(A.canvas,0,0);
if(!wdOutM){wdOutM=document.createElement('canvas');wdOutM.width=CW0;wdOutM.height=CH0;const m=wdOutM.getContext('2d');for(let y=0;y<CH0;y++)for(let x=y&1;x<CW0;x+=2)m.fillRect(x,y,1,1);}
A.globalCompositeOperation='destination-in';A.drawImage(wdOutM,0,0);B.globalCompositeOperation='source-over';B.drawImage(A.canvas,0,0);
T.forEach(q=>{const cv=wdSpr(q.k,q.h,q.s,q.p,0);C.drawImage(cv,q.x-((cv.width-1)>>1)-ox,q.y-cv.height+1-oy);});C.drawImage(wdLayers().fg,-WD_MX-ox,-WD_M-oy);
B.globalCompositeOperation='destination-in';B.drawImage(C.canvas,0,0);g.drawImage(B.canvas,ox,oy);}
function renderForest(t){
const inF=livePeers().filter(p=>p.scene==='house'&&p.hr===4),{night:nt,warm}=skyState(),nb=0,sh=c=>c,w=wdWorld();
roomOrigin();
setTimeout(()=>placeTags(inF.concat(townTags('forest'),caveTags()),(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
const L=wdLayers();
g.fillStyle='#10241a';g.fillRect(0,0,W,H);
g.save();g.translate(RX,RY);
g.drawImage(L.bg,-WD_MX,-WD_M);

{const P=wdStr();for(let i=0;i<90;i++){const p=P[Math.floor(i*37+t*14)%P.length],o=((i*13)%17/8-1)*(p.hw-4),x=Math.round(p.x+p.nx*o),y=Math.round(p.y+p.ny*o);if(x>WD_SRC+4&&x<WD_W-14&&!wdOnBridge(x,y,6)&&wdStreamD(x,y)<-4)R(x-1,y,3,1,sh('#a8e0da'));}}
const x0=-RX-70,x1=-RX+W+70,y0=-RY-10,y1=-RY+H+150,vis=(x,y)=>x>x0&&x<x1&&y>y0&&y<y1,blink=(t%4)<.12,nt4=0;
const list=[{y:WD_LOG.y,d:()=>drawWdLog(nt4)},{y:WD_ROCK.y,d:()=>drawRock(nt4)}];
w.T.forEach(tr=>{if(vis(tr.x,tr.y))list.push({y:tr.y,d:()=>{drawWdTree(tr,tr.far||nb);if(tr===w.T[0]){drawVineBranch(nb);drawOwl(84,WD_PV.y-2,t,nt>.4);}}});});
w.U.forEach(q=>{if(vis(q.x,q.y))list.push({y:q.y,d:()=>drawWdTree(q,0)});});
w.M.forEach(m=>{if(vis(m.x,m.y))list.push({y:m.y,d:()=>drawWdTree({k:'fly',x:m.x,y:m.y,h:0,s:m.s,p:m.v},nb)});});
WD_BUSH.forEach((b,i)=>list.push({y:b.y,d:()=>drawBush(i,nt4)}));
WD_SIGNS.forEach(o=>list.push({y:o.y,d:()=>drawWdSign(o,nt4)}));
if(nt<.6)wdBirds.forEach(b=>list.push({y:b.y,d:()=>drawWdBird(b,nt4)}));
townIn('forest').forEach(st=>list.push({y:st.y,d:()=>townDraw(st,t)}));
smithItems(t).forEach(o=>list.push(o));
caveItems(t,nb).forEach(o=>list.push(o));
rdItems(t).forEach(o=>list.push(o));
gagBushItems(t).forEach(o=>list.push(o));
gpWoodItems(t).forEach(o=>list.push(o));
elfItems(t,nb).forEach(o=>list.push(o));
wdAnimals.forEach(a=>list.push({y:a.y,d:()=>a.k==='boar'?drawBoar(Math.round(a.x),Math.round(a.y),a.face,a.hop,nb):drawRabbit(Math.round(a.x),Math.round(a.y),a.face,a.hop,nb)}));

let outO=null;const s=wdSw,held=s&&(s.ph==='jump'||s.ph==='swing');
if(!held)list.push({y:WD_VG-1,d:()=>{const [ex,ey]=wdVineEnd(wdVine.a+Math.sin(t*1.1)*.03);wdVineLine(WD_PV.x,WD_PV.y,ex,ey,sh);
R(Math.round(ex)-1,Math.round(ey),3,2,sh('#1f5a2e'));R(Math.round(ex),Math.round(ey)+2,1,2,sh('#1f5a2e'));}});
if(av.kh>0||held)list.push({y:WD_VG,d:()=>{X.globalAlpha=.25;ell(Math.round(av.x),Math.round(av.y),5,1,'#10241a');X.globalAlpha=1;
if(held)wdVineLine(WD_PV.x,WD_PV.y,av.x+3,av.y-av.kh-29,sh);
drawAvatar(g,av.x,av.y-av.kh,meLook(),{hang:true,kick:s?s.kick:0,shadow:false,blink,t});}});
else{const rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0;
outO={pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn};
if(riding)list.push({y:av.y,d:()=>rdMe(t)});
else list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),meLook(),outO)});}
inF.forEach(p=>{
if(p.vn){list.push({y:WD_VG,d:()=>{if(Math.abs(p.x-WD_PV.x)<=WD_L+6)wdVineLine(WD_PV.x,WD_PV.y,p.x+3,p.y-29,sh);drawAvatar(g,p.x,p.y,p.look,{hang:true,shadow:false,blink,t});}});return;}
if(p.rm)list.push({y:p.rm[1],d:()=>drawAlpaca(p.rm[0],p.rm[1],p.rm[2],0,t)});
if(p.ride){list.push({y:p.y,d:()=>drawRider(p.x,p.y,(ghosts[p.id]&&ghosts[p.id].dir)||1,p.look,p.moving,t,null,null,p.rdk)});return;}
list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,back:p.back,blink,t})});});
list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
if(wdSpear)drawSpear(wdSpear);
wdParts.forEach(q=>{const k=1-q.age/q.life,x=Math.round(q.x),y=Math.round(q.y);
if(q.kind==='smith'||q.kind==='spark')smithPart(q);
if(q.kind==='puff')RD(x-1,y-1,3,3,'#ffffff',1-k);
if(q.kind==='berry')R(x,y,2,2,'#d9483b');
if(q.kind==='meat')g.drawImage(wdMeat(q.m,false),x-4,y-3);});
g.drawImage(L.fg,-WD_MX,-WD_M);rdOver();
g.restore();
wdSunlight(t,nt,warm);wdNight(t,nt);
g.save();g.translate(RX,RY);if(outO)wdOutline(outO,riding);wdMarkDraw(t);if(!wdHush())smithTop();g.restore();
if(winterOn())drawFlakes(t,2,.7,true);
}


const WD_EDGE=[];
function wdEdgeTree(tx,ty,r,night){drawFir(tx,ty,r*3+4,tx*7+ty,Math.round(night*4));}

function wdGateList(t,night){const x=WD_GATE.x,y=WD_GATE.y,sh=c=>mix(c,'#221a42',night*.5),L=[];

WD_EDGE.forEach(([dx,ty,r])=>L.push({y:ty,d:()=>wdEdgeTree(x+dx,ty,r,night)}));
return L;}
function forestGateBlocked(x,y){const gx=WD_GATE.x;return WD_EDGE.some(([dx,ty])=>Math.hypot(x-(gx+dx),(y-ty)*2)<5);}

window.__forestBerries=n=>{const b=wdBag();b.b=n;wdSave();};
window.__forest_t=()=>{const b=wdBag();return {room:scene==='house'&&hroom===4,spears:wdSpearsLeft(),berries:b.b,boar:b.m.boar,rabbit:b.m.rabbit,
animals:wdAnimals.map(a=>({k:a.k,x:a.x,y:a.y})),picked:b.bu.slice(),spear:!!wdSpear,x:av.x,y:av.y,side:wdSideOf(av.x,av.y),swing:wdSw?wdSw.ph:null,
view:{rx:RX,ry:RY,w:W,h:H},run:!!av.run,steer:wdSteerOn,mark:wdMark&&{x:wdMark.x,y:wdMark.y}};};
window.__forestAt=(x,y)=>[(RX+x)*S,(RY+y)*S];window.__forestPut=(x,y)=>{av.x=x;av.y=y;av.target=null;wdCam=null;};window.__forestFree=(x,y)=>!forestBlocked(x,y);
window.__forestSpot=k=>{
if(k==='gate')return window.__garden(WD_GATE.x+4,WD_GATE.y-12);
if(k==='grill')return window.__garden(GRILL.x,GRILL.y-6);
const sc=(x,y)=>[(RX+x)*S,(RY+y)*S];
if(k==='animal'){const a=wdAnimals.find(q=>!q.gone);return a?sc(a.x,a.y-4):null;}
if(k==='vine')return sc(WD_PV.x,WD_PV.y+WD_L-8);
const o=k==='exit'?WD_OBJ[0]:WD_OBJ[2+(+String(k).replace('bush','')||0)],b=o.box;return sc((b[0]+b[2])/2,(b[1]+b[3])/2);};

window.__forestNear=k=>{let p=null;
if(k==='vine')p=[WD_VX[1]+12,WD_VG];else if(k==='exit')p=[wdPathX(WD_H-30),WD_H-30];
else if(k==='animal'){const a=wdAnimals.find(q=>!q.gone);if(a)p=[a.x>70?a.x-60:a.x+60,a.y];}
else{const b=WD_BUSH[+String(k).replace('bush','')||0];p=[b.x+(b.x<WD_CLEAR.x?18:-18),b.y+2];}
if(!p)return false;av.x=p[0];av.y=p[1];av.target=null;wdCam=null;return true;};
window.__forestSnow=()=>{const o={};[['giant',120],['aoak',84],['pine',110],['fir',50],['oak',46]].forEach(([k,h])=>{const v=wdSpr(k,h,1,0,0),c=v.cv||v,d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i+3]&&d[i]>200&&d[i+1]>200&&d[i+2]>200)n++;o[k]=n;});return o;};
window.__forestCalm=v=>{wdCalm=!!v;};
