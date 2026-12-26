/*b6c1813d77*/



const ZOO_SLOT=7200000, ZOO_BACK=36, MAILBOX={x:94,y:166};
const Z_DAY=[[7,19]], Z_DUSK=[[5,9],[17,21]];
const ZOO=[
{k:'sparrow',n:'Sparrow',pl:'sparrows',p:.55,c:1,hr:Z_DAY,gift:'a little feather',hb:[9,8]},
{k:'robin',n:'Robin',pl:'robins',p:.5,c:1,hr:Z_DAY,mo:[10,11,0,1,2],gift:'a red feather',hb:[9,8]},
{k:'duck',n:'Duck',pl:'ducks',p:.4,c:1,hr:[[6,20]],gift:'a smooth pebble',hb:[13,10]},
{k:'squirrel',n:'Squirrel',pl:'squirrels',p:.3,c:1,hr:[[7,18]],gift:'a hazelnut',hb:[11,12]},
{k:'butterfly',n:'Butterfly',pl:'butterflies',p:.45,c:1,hr:[[9,18]],mo:[2,3,4,5,6,7,8,9],need:z=>z.beds>0,gift:'a petal',hb:[10,8]},
{k:'rabbit',n:'Rabbit',pl:'rabbits',p:.35,c:1,hr:Z_DUSK,need:z=>z.plants>0,gift:'a clover leaf',hb:[11,12]},
{k:'finch',n:'Goldfinch',pl:'goldfinches',p:.5,c:1,hr:Z_DAY,need:z=>z.own('bird'),gift:'a yellow feather',hb:[9,8]},
{k:'frog',n:'Frog',pl:'frogs',p:.35,c:1,hr:[[18,7]],orRain:1,gift:'a lily pad',hb:[9,7]},
{k:'snail',n:'Snail',pl:'snails',p:.7,c:1,rain:1,gift:'a tiny shell',hb:[10,7]},
{k:'hedgehog',n:'Hedgehog',pl:'hedgehogs',p:.35,c:2,hr:[[21,5]],gift:'a crunchy leaf',hb:[12,8]},
{k:'owl',n:'Owl',pl:'owls',an:1,p:.3,c:3,hr:[[20,6]],need:z=>z.own('lant'),gift:'a soft feather',hb:[10,12]},
{k:'fox',n:'Fox',pl:'foxes',p:.3,c:3,hr:[[19,3]],need:z=>z.own('fire'),gift:'a smooth stick',hb:[20,12]},
{k:'heron',n:'Heron',pl:'herons',p:.25,c:3,hr:[[5,11]],need:z=>z.own('flam'),gift:'a fish scale',hb:[12,24]},
{k:'deer',n:'Deer',pl:'deer',p:.14,c:5,hr:Z_DUSK,need:z=>z.own('arch'),gift:'a sprig of heather',hb:[18,22]},
{k:'mole',n:'Mole',pl:'moles',p:.1,c:3,need:z=>z.plants>=3,gift:'an old button',hb:[13,8]},
];
const zooA=k=>ZOO.find(a=>a.k===k);


function zooH(s){let h=2166136261;for(let i=0;i<s.length;i++){h^=s.charCodeAt(i);h=Math.imul(h,16777619);}h^=h>>>13;h=Math.imul(h,1540483477);h^=h>>>15;return (h>>>0)/4294967296;}
const zooSlot=t=>Math.floor((t-new Date(t).getTimezoneOffset()*60000)/ZOO_SLOT);
function zooStart(s){const a=s*ZOO_SLOT;return a+new Date(a).getTimezoneOffset()*60000;}
const zooInHr=(hr,h)=>hr.some(([a,b])=>a<b?h>=a&&h<b:h>=a||h<b);
function zooOk(a,s,z){
const h=(s*2)%24+1,m=new Date(zooStart(s)).getMonth();
if(a.rain&&!z.rain)return false;
if(a.hr&&!zooInHr(a.hr,h)&&!(a.orRain&&z.rain))return false;
if(a.mo&&!a.mo.includes(m))return false;
return !a.need||a.need(z);
}
const zooWho=(id,s,z)=>ZOO.filter(a=>zooOk(a,s,z)&&zooH(id+'|'+s+'|'+a.k)<a.p);

function zooCtx(){let rain=false;try{const k=wxKind(WX.c);rain=k==='rain'||k==='storm';}catch(e){}
return {own:hereOwns,plants:open_(projects()).length,beds:open_(skills()).length,rain};}
const zooGid=()=>visiting?String(visiting.id||''):(myId||'me');


function zooClean(o){
o=o&&typeof o==='object'?o:{};const int=(v,m)=>Number.isFinite(+v)&&+v>0?Math.min(m,Math.floor(+v)):0,str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const kk=e=>Array.isArray(e)&&/^[a-z]{2,10}$/.test(String(e[0])),a={};
if(o.a&&typeof o.a==='object')Object.keys(o.a).slice(0,40).forEach(k=>{if(!/^[a-z]{2,10}$/.test(k))return;const e=o.a[k]||{};a[k]={n:int(e.n,99999),s:int(e.s,1e9),d:str(e.d,10)};});
const m=(Array.isArray(o.m)?o.m:[]).filter(x=>x&&typeof x==='object'&&/^[\w-]{1,16}$/.test(String(x.i||''))&&['v','w','h'].includes(x.k)).slice(0,24).map(x=>{
const L={i:String(x.i),t:int(x.t,9e15),k:x.k,r:x.r?1:0,g:x.g?1:0,c:int(x.c,200),l:(Array.isArray(x.l)?x.l:[]).filter(kk).slice(-80).map(e=>[String(e[0]),int(e[1],1e9)])};
if(x.x&&typeof x.x==='object'){const w=x.x;L.x={d:int(w.d,7),n:int(w.n,9999),top:str(w.top,40),th:str(w.th,40),v:(Array.isArray(w.v)?w.v:[]).filter(kk).slice(0,15).map(e=>[String(e[0]),int(e[1],999)])};}
return L;});
const rd=[...new Set((Array.isArray(o.rd)?o.rd:[]).filter(i=>typeof i==='string'&&/^f[glw][\w-]{1,64}\d{13}$/.test(i)))].sort((p,q)=>q.slice(-13)-p.slice(-13)).slice(0,120);
return {a,t:int(o.t,1e9),f:str(o.f,10),w:str(o.w,10),m,rd};
}
let zooZ=null, zooReady=false, zooSaveT=null;
const zooKey=()=>'garden-zoo-'+(myId||'me');
function zooState(){
if(zooZ&&zooZ._k===zooKey())return zooZ;
let z=zooClean(null);try{z=zooClean(JSON.parse(localStorage.getItem(zooKey())));}catch(e){}

try{z.rd=zooClean({rd:z.rd.concat(JSON.parse(localStorage.getItem('garden-fmail-'+(myId||'me')))||[])}).rd;}catch(e){}
z._k=zooKey();zooZ=z;zooReady=!(window.__zoo&&myId);
if(!zooReady){const k=z._k;window.__zoo.load().then(d=>{if(d&&zooZ&&zooZ._k===k){Object.assign(zooZ,window.__zoo.merge(zooZ,d));zooKeep();}}).catch(()=>{}).finally(()=>{zooReady=true;});}
return z;
}
function zooKeep(){try{localStorage.setItem(zooKey(),JSON.stringify(zooClean(zooZ)));}catch(e){}}
function zooSave(){
zooKeep();if(!(window.__zoo&&myId))return;clearTimeout(zooSaveT);
zooSaveT=setTimeout(()=>{const k=zooZ._k;window.__zoo.save(zooClean(zooZ)).then(d=>{if(d&&typeof d==='object'&&zooZ._k===k){Object.assign(zooZ,window.__zoo.merge(zooZ,d));zooKeep();}}).catch(()=>{});},1500);
}
const zooPad=n=>String(n).padStart(2,'0');
const zooDay=t=>{const d=new Date(t);return d.getFullYear()+'-'+zooPad(d.getMonth()+1)+'-'+zooPad(d.getDate());};
function zooWeekKey(t){const d=new Date(t);d.setHours(0,0,0,0);d.setDate(d.getDate()-(d.getDay()+6)%7);return zooDay(d.getTime());}

function zooCount(Z,k,s){const e=Z.a[k]||(Z.a[k]={n:0,s:0,d:''});if(s<=e.s)return false;e.n++;e.s=s;if(!e.d)e.d=zooDay(zooStart(s));return true;}
function zooLetter(L){const Z=zooState();if(Z.m.some(m=>m.i===L.i))return;Z.m.unshift(Object.assign({r:0,g:0,c:0,l:[]},L));Z.m=Z.m.slice(0,24);}

function zooTally(){
const Z=zooState(),now=Date.now(),cur=zooSlot(now);
if(!Z.t){Z.t=cur-1;Z.f=zooDay(now);Z.w=zooWeekKey(now);zooLetter({i:'h',t:now,k:'h'});zooSave();return;}
const z=Object.assign(zooCtx(),{rain:false}),got=[];
for(let s=Math.max(Z.t+1,cur-ZOO_BACK);s<cur;s++)zooWho(myId,s,z).forEach(a=>{if(zooCount(Z,a.k,s))got.push([a.k,s]);});
let ch=cur-1>Z.t;if(ch)Z.t=cur-1;


const wk=zooWeekKey(now);if(Z.w!==wk){Z.w=wk;ch=true;}
if(ch||got.length)zooSave();
}


function zooWeek(wk){
const [Y,M,D]=wk.split('-').map(Number),end=new Date(Y,M-1,D).getTime(),start=new Date(Y,M-1,D-7).getTime();
let n=0;const days=new Set(),per={};
Object.entries(sharedPart(home.logs)).forEach(([id,L])=>L.forEach(e=>{if(e.t>=start&&e.t<end){n++;days.add(new Date(e.t).toDateString());per[id]=(per[id]||0)+1;}}));
const all=home.projects.concat(home.skills||[]).filter(p=>p.vis!==false&&!p.lk),nm=p=>p.name||(p.code.charAt(0)+p.code.slice(1).toLowerCase());
const topId=Object.keys(per).sort((a,b)=>per[b]-per[a])[0],top=all.find(p=>p.id===topId),th=all.filter(p=>waterOf(p)<35).sort((a,b)=>waterOf(a)-waterOf(b))[0];
const v={},z=Object.assign(zooCtx(),{rain:false});for(let s=zooSlot(start);s<zooSlot(end);s++)zooWho(myId,s,z).forEach(a=>{v[a.k]=(v[a.k]||0)+1;});
return {d:days.size,n,top:top?nm(top):'',th:th?nm(th):'',v:Object.entries(v).sort((a,b)=>b[1]-a[1]).slice(0,8)};
}
const zooUnread=()=>zooState().m.filter(m=>m.k==='h'&&!m.r).length+mailFriendL().filter(m=>!mailFrRead(m)).length;


let zooNow=[], zooAt=-1e9, zooTallyAt=-1e9, zooTaken=[];
function zooFree(x,y){
if(blocked(x,y)||zooTaken.some(([a,b])=>Math.hypot(a-x,(b-y)*1.3)<16))return false;
return !projects().some(p=>{const [px,py]=posOf(p);return Math.hypot(px-x,(py-y)*1.4)<16;})&&!skills().some(b=>{const [bx,by]=posOf(b);return Math.abs(bx-x)<BED_W/2+7&&Math.abs(by-y)<BED_H/2+7;});
}
function zooPick(list,r){const n=list.length,o=Math.floor(r*n);for(let i=0;i<n;i++){const s=list[(o+i)%n];if(zooFree(s[0],s[1]))return s;}return null;}
function zooNear(list,r,offs){const n=list.length;for(let i=0;i<n;i++){const [px,py]=posOf(list[(Math.floor(r*n)+i)%n]);for(const [dx,dy] of offs)if(zooFree(px+dx,py+dy))return [px+dx,py+dy];}return null;}

const ZOO_SPOT={
sparrow:r=>zooPick([[150,206],[34,214],[100,418],[214,240],[62,300]],r),
robin:r=>zooPick([[154,264],[96,428],[222,406],[30,250]],r),
duck:r=>[80+Math.round(r*16),562],
squirrel:r=>zooPick([[146,151],[228,155],[8,157],[112,150]],r),
butterfly:r=>{const S=skills();if(!S.length)return null;const [bx,by]=posOf(S[Math.floor(r*S.length)]);return [bx,by];},
rabbit:r=>zooNear(projects(),r,[[18,-5],[-18,-5],[20,2]])||zooPick([[200,300],[40,320]],r),
finch:()=>{const s=DECO_SPOTS.bird[0];return [s[0]+9,s[1]+2];},
frog:r=>r<.5?[60,542]:[184,542],
snail:r=>zooNear(skills(),r,[[BED_W/2+9,BED_H/2+2],[BED_W/2+9,-4]])||zooNear(projects(),r,[[14,-3],[-14,-3]])||zooPick([[40,300],[60,590]],r),
hedgehog:()=>[COMP.x+25,COMP.y+9],
owl:r=>[[108,466],[132,434],[132,498]][Math.floor(r*3)],
fox:()=>[FIRE.x+2,FIRE.y+13],
heron:()=>[158,546],
deer:()=>[94,426],
mole:r=>zooPick([[66,302],[24,330],[58,438],[96,318],[150,442]],r),
};
function zooPresent(now){
if(window.__zooForce)return window.__zooForce.map(zooA).filter(Boolean);
const id=zooGid(),s=zooSlot(now),t0=zooStart(s);
return zooWho(id,s,zooCtx()).filter(a=>{if(a.rain)return true;const off=zooH(id+'|'+s+'|'+a.k+'|o')*50*60000,dur=(45+zooH(id+'|'+s+'|'+a.k+'|d')*65)*60000;return now>=t0+off&&now<t0+off+dur;});
}
function zooRefresh(){
const now=Date.now(),id=zooGid(),s=zooSlot(now),old=zooNow;zooTaken=[];
zooNow=zooPresent(now).map(a=>{const r=zooH(id+'|'+s+'|'+a.k+'|p'),sp=ZOO_SPOT[a.k](r);if(!sp)return null;zooTaken.push(sp);
const was=old.find(o=>o.a===a);return {a,x:sp[0],y:sp[1],d:a.k==='fox'?-1:zooH(id+'|'+s+'|'+a.k+'|f')<.5?-1:1,ph:r*10,hop:was?was.hop:0};}).filter(Boolean);
}
function zooTick(dt){
const now=performance.now();
if(now-zooAt>5000){zooAt=now;
if(scene==='garden'){zooRefresh();if(!visiting&&myId&&zooState().t){const Z=zooState(),s=zooSlot(Date.now());if(zooNow.reduce((c,o)=>zooCount(Z,o.a.k,s)||c,false))zooSave();}}
if(!visiting&&myId&&home&&zooReady&&now-zooTallyAt>60000){zooTallyAt=now;zooTally();}}
zooNow.forEach(o=>{if(o.hop>0)o.hop=Math.max(0,o.hop-dt);});
}
function zooItems(t,night){
const L=zooNow.map(o=>{let x=o.x,y=o.y,d=o.d,sy=o.y,dy=0;
if(o.a.k==='duck'){x=o.x+Math.round(Math.sin(t*.12+o.ph)*16);d=Math.cos(t*.12+o.ph)>=0?1:-1;}
if(o.a.k==='butterfly'){x=o.x+Math.round(Math.sin(t*.55+o.ph)*20);y=o.y-16+Math.round(Math.sin(t*1.6+o.ph)*5);d=Math.cos(t*.55+o.ph)>=0?1:-1;sy=o.y+30;}
if(o.a.k==='owl'){dy=-21;sy=o.y+.1;}
if(o.a.k==='finch')sy=o.y+.1;
const hp=o.hop>0?Math.round(Math.sin(o.hop/.4*Math.PI)*3):0;o.sx=x;o.sy=y+dy-hp;
return {y:sy,d:()=>zooDraw(o.a.k,x,y+dy-hp,t,d,o.ph,night)};});
L.push({y:MAILBOX.y,d:()=>drawMailbox(t)});
return L;
}

function zooTapAt(lx,ly){
for(const o of zooNow){const [w,h]=o.a.hb,x=o.sx??o.x,y=o.sy??o.y;
if(Math.abs(lx-x)<w/2+3&&ly>y-h-3&&ly<y+4){
o.hop=.4;try{o.a.k==='duck'?Sfx.quack():Sfx.hop();}catch(e){}
spawn({kind:'heart',x,y:y-h-2,vy:-10,life:1});
const nm=(o.a.an?'An ':'A ')+o.a.n.toLowerCase();
sayFish(nm+'!',1800);
return true;}}
return false;
}
const mailboxNews=()=>!visiting&&!!myId&&zooReady&&!!zooState().t&&zooUnread()>0;
const mailboxAt=(lx,ly)=>lx>MAILBOX.x-9&&lx<MAILBOX.x+12&&ly>MAILBOX.y-(mailboxNews()?41:26)&&ly<MAILBOX.y+3;

function drawMailbox(t){
const {x,y}=MAILBOX,up=mailboxNews(),MC=gsty().mail,B=MC?MC[0]:'#7a90c2',BL=MC?MC[1]:'#6fa6e3',BD=MC?MC[2]:'#2f7590',BK=MC?MC[3]:'#221a42',RD='#8a5a36';
X.globalAlpha=.22;ell(x,y,6,1,'#10241a');X.globalAlpha=1;
R(x-1,y-12,3,12,'#8a5a36');R(x-1,y-12,1,12,'#a06c48');R(x-2,y-1,5,1,'#6e4632');
R(x-6,y-18,12,6,B);R(x-5,y-19,10,1,B);R(x-4,y-20,8,1,B);
R(x-2,y-19,6,1,BL);R(x+4,y-18,1,3,BL);R(x-6,y-13,12,1,BD);R(x-6,y-18,1,6,BD);R(x-7,y-17,1,4,BK);R(x-7,y-18,1,1,BD);
R(x-6,y-12,12,1,BK);
if(up){const w=Math.floor(t*1.2)%4===0?1:0;R(x-5,y-21,3,2,'#fffdf7');R(x-5,y-21,3,1,'#f6ead2');
R(x+6,y-24+w,1,12-w,RD);R(x+7,y-24+w,3,3,'#d9483b');R(x+7,y-24+w,3,1,'#cf7652');}
else if(!giftWaiting()){R(x+6,y-15,1,3,RD);R(x+6,y-14,4,1,RD);R(x+9,y-15,2,3,'#d9483b');}
if(up)pbEnv(x-1,y-35-(Math.sin(t*1.6)>0?1:0));
giftParcel(t);
}


function zooDraw(k,x,y,t,d,ph,night,sil){
const P=(dx,dy,w,h,c)=>R(d>0?x+dx:x-dx-w+1,y+dy,w,h,sil||c);
const sh=r=>{if(sil)return;X.globalAlpha=.22;ell(x,y,r,1,'#10241a');X.globalAlpha=1;};
(ZOO_DRAW[k]||(()=>{}))(P,sh,t+(ph||0),'#2a2430',night,sil,x,y,d);
}
const ZOO_DRAW={
sparrow:(P,sh,t,E)=>{const pk=t%3.2<.35?1:0,hp=t%5.3<.2?1:0,u=-hp;sh(3);
P(-5,-4+u,2,1,'#6b4430');P(-3,-5+u,5,3,'#8a5a36');P(-2,-5+u,3,1,'#8a5a36');P(-1,-4+u,3,1,'#6b4430');P(-3,-3+u,2,1,'#c69f72');
P(-1,-2+u,4,1,'#f6ead2');P(2,-3+u,1,1,'#f6ead2');
P(1,-7+u+pk,3,2,'#a06c48');P(1,-7+u+pk,2,1,'#9f9ca2');P(3,-7+u+pk,1,1,E);P(4,-6+u+pk,1,1,'#4a3830');P(2,-6+u+pk,1,1,'#f6ead2');P(3,-5+u+pk,1,1,E);
if(!hp){P(0,-1,1,1,'#bc966c');P(2,-1,1,1,'#bc966c');}},
robin:(P,sh,t,E)=>{const pk=t%3.6<.35?1:0,hp=t%4.7<.2?1:0,u=-hp;sh(3);
P(-5,-5+u,2,1,'#6e4632');P(-3,-6+u,5,4,'#a06c48');P(-2,-6+u,3,1,'#bc966c');
P(0,-5+u,3,3,'#d9483b');P(1,-2+u,2,1,'#f6ead2');P(-1,-2+u,1,1,'#d9c4a3');
P(1,-8+u+pk,3,2,'#a06c48');P(2,-7+u+pk,2,1,'#d9483b');P(3,-8+u+pk,1,1,E);P(4,-7+u+pk,1,1,'#3b2a22');
if(!hp){P(0,-1,1,1,'#8a5a36');P(2,-1,1,1,'#8a5a36');}},
duck:(P,sh,t,E,n,sil)=>{const b=Math.round(Math.sin(t*2.1)*.6),dip=t%7<.6;
if(!sil){X.globalAlpha=.55;P(-6,0,13,1,'#cfd6da');X.globalAlpha=1;}
if(dip){P(-5,-3,9,3,'#cfd6da');P(-6,-5,3,2,'#2d2d35');P(-7,-6,2,1,'#f2a03a');return;}
P(-5,-3+b,10,3,'#cfd6da');P(-4,-4+b,7,1,'#b5aa93');P(-2,-3+b,4,1,'#b5aa93');P(-6,-4+b,2,2,'#2d2d35');P(-6,-5+b,1,1,'#eef3f2');
P(2,-4+b,3,3,'#6e4632');P(2,-5+b,2,1,'#fffdf7');
P(2,-8+b,3,3,'#2f7a3a');P(3,-9+b,2,1,'#2f7a3a');P(3,-8+b,1,1,'#5f9a50');P(4,-8+b,1,1,E);P(5,-7+b,2,1,'#f2a03a');},
squirrel:(P,sh,t,E)=>{const fl=Math.floor(t*1.4)%5===0?1:0,nb=Math.floor(t*6)%2&&t%4<1.2?1:0;sh(4);
const C='#cf7652',CD='#cf7652',CL='#cf7652';
P(-4,-2,3,1,C);P(-5,-3,3,1,C);P(-6,-4,4,1,C);P(-7,-9-fl,4,5+fl,C);P(-6,-10-fl,4,1,C);P(-5,-11-fl,3,1,C);P(-4,-12-fl,2,1,C);
P(-7,-8-fl,1,4,CL);P(-6,-10-fl,1,1,CL);P(-5,-11-fl,1,1,CL);P(-4,-5,1,3,CD);P(-3,-4,1,1,CD);
P(-2,-6,4,5,C);P(-1,-5,3,4,'#f7d3b5');P(-2,-1,3,1,CD);P(1,-1,2,1,CD);
P(0,-9,4,3,C);P(0,-10,1,1,C);P(1,-11,1,2,CD);P(2,-8,1,1,E);P(4,-7,1,1,E);P(1,-7,2,1,'#f7d3b5');
P(2,-5+nb,2,2,'#8a5a36');P(2,-5+nb,1,1,'#8a5a36');},
butterfly:(P,sh,t,E,n,sil)=>{const f=Math.floor(t*9)%2,A='#f2a03a',AD='#cf7652',W='#fffdf7';
if(f){P(-4,-3,3,3,A);P(1,-3,3,3,A);P(-4,-3,1,1,AD);P(3,-3,1,1,AD);P(-3,-2,1,1,W);P(2,-2,1,1,W);P(-3,0,2,1,AD);P(1,0,2,1,AD);}
else{P(-2,-4,2,4,A);P(1,-4,2,4,A);P(-2,-4,1,1,AD);P(2,-4,1,1,AD);}
P(0,-3,1,4,E);P(-1,-5,1,1,E);P(1,-5,1,1,E);},
rabbit:(P,sh,t,E)=>{const tw=t%3.1<.25?1:0,nz=Math.floor(t*5)%2,hp=t%6.4<.3?Math.round(Math.sin((t%6.4)/.3*Math.PI)*2):0,u=-hp;sh(5);
const C='#b5aa93',CD='#9f9ca2',CL='#b5aa93';
P(-5,-5+u,7,4,C);P(-5,-6+u,4,1,C);P(-4,-7+u,2,1,CL);P(-5,-2+u,3,1,CD);P(-6,-5+u,2,2,'#fffdf7');P(-1,-3+u,3,2,CL);
P(1,-8+u,4,4,C);P(2,-7+u,3,2,CL);P(4,-7+u,1,1,E);P(5,-6+u,1,1,nz?'#f4a7b9':C);
P(1,-12+u+tw,2,4,C);P(2,-11+u+tw,1,3,'#e9b9a9');P(0,-11+u,1,3,CD);
P(-4,-1+u,3,1,CD);P(1,-1+u,2,1,C);},
finch:(P,sh,t,E)=>{const pk=t%2.2<.4?1:0;sh(3);
P(-5,-4,2,1,'#2a2430');P(-3,-5,5,3,'#dab78c');P(-2,-4,3,1,'#2a2430');P(-2,-3,3,1,'#ffd23f');P(-1,-2,4,1,'#fffdf7');
P(1,-7+pk,3,2,'#fffdf7');P(1,-7+pk,2,1,'#2a2430');P(3,-7+pk,1,2,'#d9483b');P(4,-6+pk,1,1,'#d9c4a3');P(2,-6+pk,1,1,E);
P(0,-1,1,1,'#b5aa93');P(2,-1,1,1,'#b5aa93');},
frog:(P,sh,t,E)=>{const cr=Math.floor(t*2.6)%3===0,bl=t%3.7<.15;sh(4);
const G='#6f9f4a',GD='#4f9e43',GL='#84bc52';
P(-4,-3,7,3,G);P(-4,-1,2,1,GD);P(2,-1,2,1,GD);P(-3,-4,5,1,G);P(-2,-3,1,1,GD);P(0,-2,1,1,GD);
P(-3,-5,2,2,G);P(1,-5,2,2,G);P(-3,-5,2,1,bl?G:'#f2d16b');P(1,-5,2,1,bl?G:'#f2d16b');P(-2,-5,1,1,bl?GD:E);P(2,-5,1,1,bl?GD:E);
P(-1,-1,3,1,GL);if(cr)P(0,0,2,1,'#f6ead2');},
snail:(P,sh,t,E,n,sil)=>{const s=Math.floor(t*.5)%2;sh(4);
P(-4,-1,9,1,'#d9c4a3');P(3,-2,2,1,'#d9c4a3');P(4,-4,1,2,'#b5aa93');P(5,-5+s,1,1,'#2d2d35');P(3,-4,1,1,'#b5aa93');
P(-3,-6,6,5,'#c99b5c');P(-2,-7,4,1,'#c99b5c');P(-3,-6,1,1,'#dfa868');P(-2,-5,4,1,'#8a5a36');P(1,-4,1,2,'#8a5a36');P(-1,-3,2,1,'#8a5a36');P(-1,-4,1,1,'#dfa868');
if(!sil)P(-6,0,4,1,'rgba(220,235,255,.5)');},
hedgehog:(P,sh,t,E)=>{const sn=Math.floor(t*4)%2,w=0;sh(5);
const S='#6e4632',SL='#b5aa93',F='#d9c4a3';
P(-5,-4,8,3,S);P(-4,-5,6,1,S);P(-3,-6,4,1,S);P(-6,-3,1,2,S);
[[-4,-5],[-2,-6],[0,-5],[2,-4],[-5,-3],[-1,-4],[1,-6],[-3,-4]].forEach(([a,b])=>P(a,b,1,1,SL));
P(3,-3,3,2,F);P(4,-4,1,1,F);P(6,-2+sn,1,1,E);P(4,-3,1,1,E);P(-4,-1,2,1,'#4a3830');P(1,-1,2,1,'#4a3830');},
owl:(P,sh,t,E)=>{const bl=t%4.1<.18,tn=Math.floor(t/5)%3===1?1:0,O='#a06c48',OD='#6e4632',OL='#d9c4a3';
P(-3,-11,1,1,OD);P(3,-11,1,1,OD);P(-3,-10,7,9,O);P(-2,-1,5,1,O);P(-4,-7,1,5,OD);P(4,-7,1,5,OD);
P(-2,-9,5,4,OL);P(-2,-8,2,2,bl?OL:'#ffd23f');P(1,-8,2,2,bl?OL:'#ffd23f');if(!bl){P(-1+tn,-7,1,1,E);P(2+tn,-7,1,1,E);}P(0,-6,1,1,'#f2a03a');
P(-2,-4,5,3,'#caa476');P(-1,-3,1,1,OD);P(1,-4,1,1,OD);P(0,-2,1,1,OD);P(-1,0,1,1,'#f2a03a');P(1,0,1,1,'#f2a03a');},
fox:(P,sh,t,E,n,sil)=>{const sw=Math.round(Math.sin(t*1.5)),bl=t%3.3<.15,F='#f2a03a',FD='#cf7652',FL='#dfa868',W='#fffdf7',K='#2a2430';sh(8);
P(-10,-3+sw,4,2,F);P(-12,-3+sw,2,2,W);P(-9,-4+sw,2,1,FL);
P(-6,-5,9,4,F);P(-5,-6,6,1,F);P(-5,-5,4,1,FL);P(-6,-2,9,1,FD);P(-5,-1,2,1,K);P(1,-1,2,1,K);
P(2,-6,3,4,W);P(3,-9,4,4,F);P(3,-10,1,1,K);P(5,-10,1,1,K);P(3,-9,1,1,FD);P(6,-7,2,1,W);P(8,-7,1,1,K);P(5,-8,1,1,bl?F:K);P(4,-7,2,1,W);
if(n&&!sil){X.globalAlpha=.25;P(4,-9,4,3,'#f2d16b');X.globalAlpha=1;}},
heron:(P,sh,t,E,n,sil)=>{const st=t%6<.5,b=st?2:0,G='#9f9ca2',GD='#9f9ca2',GL='#cfd6da',W='#eef3f2',K='#2a2430',Y='#f2d16b',L='#c99b5c';
if(!sil){X.globalAlpha=.5;P(-5,0,11,1,'#cfd6da');X.globalAlpha=1;}
P(-1,-7,1,7,L);P(1,-7,1,7,L);
P(-5,-12,8,5,G);P(-4,-13,6,1,G);P(-6,-10,2,3,GD);P(-3,-12,5,1,GL);P(-5,-8,7,1,GD);P(-7,-9,2,1,GD);
P(1,-16+b,2,5-b,W);P(2,-18+b,2,3,W);P(1,-20+b,3,3,W);P(1,-21+b,2,1,K);P(-1,-21+b,2,1,K);P(2,-19+b,1,1,E);P(4,-19+b,4,1,Y);P(1,-15+b,1,3,K);},
deer:(P,sh,t,E,n,sil)=>{const gr=t%9<2.2,fl=Math.floor(t*1.1)%6===0?1:0,C='#a06c48',CD='#8a5a36',CL='#cf9670',W='#f6ead2',K='#2a2430',A='#d9c4a3';sh(7);
P(-6,-8,1,7,CD);P(-4,-8,1,7,C);P(3,-8,1,7,CD);P(5,-8,1,7,C);P(-6,-1,1,1,K);P(-4,-1,1,1,K);P(3,-1,1,1,K);P(5,-1,1,1,K);
P(-7,-13,13,5,C);P(-6,-14,10,1,C);P(-5,-13,9,1,CL);P(-6,-9,11,1,CD);P(-8,-13,2,3,W);P(-8,-14,1,1,W);
if(gr){P(5,-12,2,2,C);P(6,-10,2,2,C);P(7,-8,2,2,C);P(7,-6,3,3,C);P(9,-5,1,1,K);P(8,-6,1,1,E);P(7,-8,1,2,CD);P(6,-9,1,1,CD);}
else{P(4,-17,2,4,C);P(5,-19,4,3,C);P(8,-18,1,1,K);P(6,-18,1,1,E);P(4,-20+fl,1,2,CD);P(5,-21,1,2,A);P(7,-21,1,2,A);P(5,-22,1,1,A);P(8,-22,1,1,A);}},
mole:(P,sh,t,E,n,sil)=>{const ph=(t%7)/7,up=ph<.55?Math.min(1,ph*8):Math.max(0,1-(ph-.55)*8),h=Math.round(up*4),M='#8a5a36',MD='#6b4430',ML='#a06c48';
P(-6,-2,13,2,M);P(-5,-3,11,1,M);P(-3,-4,7,1,M);P(-4,-3,3,1,ML);P(-6,-1,13,1,MD);P(4,-2,1,1,ML);P(-2,-3,1,1,MD);
if(h){P(-2,-3-h,5,h,'#2d2d35');P(-1,-4-h,3,1,'#2d2d35');P(-1,-3-h,1,1,'#2d2d35');P(2,-3-h,2,1,'#f4a7b9');P(1,-4-h,1,1,'#9f9ca2');if(h>2){P(-3,-4,1,1,'#f4a7b9');P(3,-4,1,1,'#f4a7b9');}}},
};


const mailM=document.getElementById('mailM');
let mailOpenI=null;
function openMail(){
mailOpenI=null;ltrTo=null;ltrSent=null;try{Sfx.paper();}catch(e){}
renderMail();mailM.classList.add('show');
}
function closeMail(){mailM.classList.remove('show');ltrTo=null;ltrSent=null;}
document.getElementById('mailNo').onclick=closeMail;
mailM.addEventListener('click',e=>{if(e.target===mailM)closeMail();});
const zooNum=['no','a','two','three','four','five','six','seven','eight','nine','ten','eleven','twelve'];
const zooCnt=(n,a)=>n===1?(a.an?'an ':'a ')+a.n.toLowerCase():(zooNum[n]||n)+' '+a.pl;
const zooList=L=>L.length<2?L.join(''):L.slice(0,-1).join(', ')+' and '+L[L.length-1];
const zooCap=s=>s.charAt(0).toUpperCase()+s.slice(1);
function zooWhen(s){
const st=new Date(zooStart(s)),h=st.getHours(),part=h<5||h>=21?'night':h<11?'morning':h<17?'afternoon':'evening';
const day=new Date(st);if(h<5)day.setDate(day.getDate()-1);day.setHours(0,0,0,0);
const t0=new Date();t0.setHours(0,0,0,0);if(new Date().getHours()<5&&part==='night')t0.setDate(t0.getDate()-1);
const dd=Math.round((t0-day)/864e5),wd=day.toLocaleDateString('en-GB',{weekday:'long'});
if(part==='night')return dd<=0?'tonight':dd===1?'last night':'on '+wd+' night';
return dd<=0?'this '+part:dd===1?'yesterday '+part:'on '+wd+' '+part;
}
function mailDate(t){const d=new Date(t),a=new Date();a.setHours(0,0,0,0);const dd=Math.round((a-new Date(d).setHours(0,0,0,0))/864e5);
return dd<=0?'Today':dd===1?'Yesterday':d.toLocaleDateString('en-GB',{weekday:'short',day:'numeric',month:'short'});}
function mailTitle(L){
if(L.k==='f'&&L.f==='letter')return L.y?L.n+' said yes!':'From '+L.n;
if(L.k==='f')return L.f==='gift'?L.n+' sent you '+(vegBy(L.veg)?'a '+vegBy(L.veg).n.toLowerCase():'a gift'):L.n+' watered your plants';
if(L.k==='h')return 'Welcome to your mailbox';
if(L.k==='w')return 'Your week in the garden';
const ks=[...new Set(L.l.map(e=>e[0]))];
return ks.length===1&&L.l.length===1?zooCap(zooCnt(1,zooA(ks[0])))+' came by':L.l.length+' visitors came by';
}
function mailParas(L){
if(L.k==='f')return L.f==='letter'&&!L.pic&&!L.drw&&!L.g?[cleanText(L.txt)]:[];
if(L.k==='h')return ['Friends write here: letters, and when they water your plants or leave you a gift.','Animals visit your garden too.'];
if(L.k==='w'){const x=L.x||{},P=[];
P.push(!x.n?'No watering this week. The garden is patient.':x.n===1?'You watered once this week.':'You watered '+x.n+' times, on '+(x.d===1?'one day':x.d+' days')+'.');
if(x.top)P.push(x.top+' got the most care.');
if(x.th)P.push(x.th+' could use some water.');
if(x.v&&x.v.length)P.push('Who came by:');
return P;}
const ks=zooByKind(L).map(r=>r[0]);
return [(L.l.length===1?'It':'They')+' left you '+(ks.length<=3?zooList(ks.map(k=>zooA(k).gift)):'little gifts')+'.'];
}

function zooByKind(L){const by={};L.l.forEach(([k,s])=>{if(zooA(k))(by[k]=by[k]||[]).push(s);});
return Object.keys(by).map(k=>[k,by[k].length,Math.max(...by[k])]).sort((a,b)=>b[1]-a[1]||b[2]-a[2]);}
function envCanvas(open){
const c=document.createElement('canvas');c.width=12;c.height=9;const keep=X;X=c.getContext('2d');
try{R(0,0,12,9,'#2a2430');R(1,1,10,7,open?'#f6ead2':'#fffdf7');
for(let i=0;i<5;i++){R(1+i,1+i,1,1,'#2a2430');R(10-i,1+i,1,1,'#2a2430');}
if(!open){R(5,4,2,2,'#d9483b');}}finally{X=keep;}
pxCanvas(c);c.className='env';return c;
}


function mailEnvCanvas(m,open){
const W2=38,H2=32,c=document.createElement('canvas');c.width=W2;c.height=H2;const keep=X;X=c.getContext('2d');
try{const ink='#2a2430',pap='#fffdf7',cream='#f6ead2',sh='#d9c4a3',by=11,bh=21;

const tri=(b0,ay,fill)=>{const n=Math.abs(ay-b0),dir=ay<b0?-1:1;let pw=18;
for(let k=0;k<=n;k++){const y=b0+dir*k,w=Math.max(1,Math.round(18*(1-k/n)));R(19-w,y,2*w,1,fill);
R(19-pw,y,pw-w+1,1,ink);R(19+w-1,y,pw-w+1,1,ink);pw=w;}};
if(open){tri(by,1,cream);R(8,5,22,9,pap);R(8,5,22,1,ink);R(8,5,1,9,ink);R(29,5,1,9,ink);R(11,8,13,1,sh);R(11,10,16,1,sh);}
R(0,by,W2,bh,ink);R(1,by+1,W2-2,bh-2,cream);
for(let k=0;k<10;k++){const w=Math.round(18*k/10);R(1+w,by+bh-2-k,2,1,sh);R(W2-3-w,by+bh-2-k,2,1,sh);}
if(!open){tri(by,by+12,pap);R(0,by,W2,1,ink);R(17,by+10,5,4,'#d9483b');R(16,by+11,7,2,'#d9483b');R(17,by+11,2,1,'#e8506c');R(18,by+13,3,1,'#c96f6f');}

const sx=24,sy=by+3,SW=12,SH=12;R(sx,sy,SW,SH,pap);for(let k=0;k<SW;k+=2){R(sx+k,sy,1,1,sh);R(sx+k,sy+SH-1,1,1,sh);}for(let k=0;k<SH;k+=2){R(sx,sy+k,1,1,sh);R(sx+SW-1,sy+k,1,1,sh);}
const bg=m.k==='f'?'#f4a7b9':m.k==='w'?'#9fc4ef':m.k==='h'?'#b8e0a8':'#a8e0da';R(sx+1,sy+1,SW-2,SH-2,bg);
const ks=m.k==='v'?[...new Set((m.l||[]).map(e=>e[0]))]:[];
if(m.k==='f'&&m.f==='letter'){const H=(x,y,w)=>R(sx+x,sy+y,w,1,'#e8506c');H(2,3,3);H(6,3,3);H(1,4,9);H(1,5,9);H(2,6,7);H(3,7,5);H(4,8,3);H(5,9,1);R(sx+2,sy+4,2,1,'#fffdf7');R(sx+6,sy+6,2,1,'#e8506c');}
else if(m.k==='f'&&m.f==='water'){R(sx+5,sy+2,2,1,'#4b9bd6');R(sx+4,sy+3,4,2,'#4b9bd6');R(sx+3,sy+5,6,3,'#4b9bd6');R(sx+4,sy+8,4,1,'#7a90c2');R(sx+4,sy+5,1,2,'#a8e0da');}
else if(m.k==='f'){R(sx+2,sy+4,8,6,'#c99b5c');R(sx+2,sy+4,8,1,'#eab892');R(sx+5,sy+4,2,6,'#d9483b');R(sx+2,sy+6,8,1,'#d9483b');R(sx+4,sy+2,1,2,'#d9483b');R(sx+7,sy+2,1,2,'#d9483b');}
else if(m.k==='w'){const cx=sx+5,cy=sy+5;R(cx-1,cy-1,4,4,'#ffd23f');R(cx,cy-2,2,6,'#ffd23f');R(cx-2,cy,6,2,'#ffd23f');R(cx,cy,2,2,'#f2a03a');}
else if(m.k==='h'||!ks.length||!zooA(ks[0])){R(sx+5,sy+4,1,5,'#2f7a3a');R(sx+3,sy+4,2,1,'#4f9e43');R(sx+2,sy+3,2,1,'#4f9e43');R(sx+6,sy+3,2,1,'#4f9e43');R(sx+7,sy+2,2,1,'#4f9e43');R(sx+3,sy+9,5,1,'#8a5a36');}
else{X.save();X.beginPath();X.rect(sx+1,sy+1,SW-2,SH-2);X.clip();zooDraw(ks[0],sx+6,sy+SH-2,1.1,1,0,false,null);X.restore();}
}finally{X=keep;}
pxCanvas(c);c.className='env2';return c;
}
function animalCanvas(k,seen,w,h){
w=w||28;h=h||26;const c=document.createElement('canvas');c.width=w;c.height=h;const keep=X;X=c.getContext('2d');
try{zooDraw(k,Math.floor(w/2),h-(k==='duck'||k==='heron'?2:1),1.1,1,0,false,seen?null:'#cfd6da');}finally{X=keep;}
pxCanvas(c);return c;
}


function mailFriendL(){if(visiting)return [];const out=[],old=Date.now()-14*864e5;
(typeof giftAll!=='undefined'?giftAll:[]).forEach(r=>{if(r.at>old)out.push({i:'fg'+r.by+r.at,t:r.at,k:'f',f:'gift',n:r.n||'A friend',veg:r.k});});
(typeof fwAll!=='undefined'?fwAll:[]).forEach(r=>{const at=Math.max(0,...r.p.map(e=>e.at));if(at>old)out.push({i:'fw'+r.by+(Date.parse(r.d)||at),t:at,k:'f',f:'water',n:r.n||'A friend'});});
const lold=Date.now()-60*864e5;
(typeof ltrAll!=='undefined'?ltrAll:[]).forEach(e=>{if(e.at>lold)out.push({i:'fl'+e.by+e.at,t:e.at,k:'f',f:'letter',n:e.n||'A friend',txt:e.t,pic:e.p,drw:e.d,g:e.g,y:e.y,by:e.by});});
return out;}
const mailFrRead=m=>zooState().rd.includes(m.i);
function mailFrMark(m){const Z=zooState();if(Z.rd.includes(m.i))return;Z.rd.push(m.i);zooSave();}
const mailAll=Z=>mailFriendL().concat(Z.m.filter(m=>m.k==='h')).sort((a,b)=>b.t-a.t);
function renderMail(){
const Z=zooState(),body=document.getElementById('mailBody');body.innerHTML='';
if(ltrTo){ltrRender(body);return;}
document.getElementById('mailT').textContent='Mailbox';
const L=mailOpenI&&mailAll(Z).find(m=>m.i===mailOpenI);
if(L){
if(L.k==='f')mailFrMark(L);else if(!L.r){L.r=1;zooSave();}
const v=document.createElement('div');v.className='mlv';
const h=document.createElement('div');h.className='mh';h.textContent=mailTitle(L);
const dt=document.createElement('div');dt.className='md';dt.textContent=mailDate(L.t);v.append(h,dt);
const rows=R0=>{const box=document.createElement('div');box.className='mvis';
R0.forEach(([k,n,last])=>{const a=zooA(k);if(!a)return;const r=document.createElement('div');r.className='mvr';
const nm=document.createElement('span');nm.className='mvn';nm.textContent=n===1?zooCap((a.an?'an ':'a ')+a.n.toLowerCase()):n+' '+a.pl;
const wh=document.createElement('span');wh.className='mvw';wh.textContent=last?zooWhen(last):'';
r.append(animalCanvas(k,true,24,24),nm,wh);box.appendChild(r);});return box;};
if(L.k==='v')v.appendChild(rows(zooByKind(L)));
mailParas(L).forEach(t=>{const p=document.createElement('p');p.textContent=t;v.appendChild(p);});
if(L.k==='w'&&L.x&&L.x.v&&L.x.v.length)v.appendChild(rows(L.x.v.map(([k,n])=>[k,n,0])));
if(L.k==='v'&&L.c){const b=document.createElement('button');b.type='button';b.className='btn mgift';
if(L.g){b.disabled=true;b.textContent=L.c+' coins taken';}
else{b.textContent='Take '+L.c+' coins';b.onclick=()=>{if(L.g)return;L.g=1;zooSave();earnCoins(L.c);renderMail();};}
v.appendChild(b);}
if(L.drw)v.appendChild(ltrSketch(L.drw));else if(L.pic)v.appendChild(ltrPicCanvas(L.pic));
if(L.g&&L.y)v.appendChild(ltrCoupon(L.g,'from you',''));
else if(L.g){v.appendChild(ltrCoupon(L.g,'for you',L.txt));ltrMine(L.by);}
if(L.f==='letter'){v.classList.add('ltrv');const ft=document.createElement('div');ft.className='ltrfoot';
if(L.g&&!L.y&&ltrCan(L.by)){if(ltrSaidYes(L.by,L.t)){const y=document.createElement('span');y.className='ltryes';y.textContent='You said yes';ft.appendChild(y);}
else ft.appendChild(ltrStk('Yes!',()=>ltrYes(L),'',LTR_V_STK));}

const rp=document.createElement('button');rp.type='button';rp.className='mlback ltrrep';rp.textContent='Report';
rp.onclick=()=>{closeMail();openReport({mode:'report',u:L.by,n:L.n,text:L.pic||L.drw?'(a picture)':L.txt,g:L.pic||L.drw?'picture':'letter'});};ft.appendChild(rp);v.appendChild(ft);}
const back=document.createElement('button');back.type='button';back.className='mlback';back.textContent='All letters';back.onclick=()=>{mailOpenI=null;renderMail();};
body.append(v,back);return;
}
const list=document.createElement('div');list.className='mltl';
if(!mailAll(Z).length&&!list.children.length){const p=document.createElement('p');p.className='stillsub';p.textContent='No letters yet.';body.appendChild(p);return;}
mailAll(Z).forEach(m=>{const b=document.createElement('button');b.type='button';const nw=m.k==='f'?!mailFrRead(m):!m.r;b.className='mlt'+(nw?' new':'');
const tt=document.createElement('span');tt.className='mt';tt.textContent=m.k==='h'?'Welcome':m.k==='f'?m.n:mailTitle(m);
const dd=document.createElement('span');dd.className='md';dd.textContent=mailDate(m.t);
b.setAttribute('aria-label',mailTitle(m)+', '+mailDate(m.t)+(nw?', new':''));
b.append(mailEnvCanvas(m,!nw),tt,dd);b.onclick=()=>{mailOpenI=m.i;renderMail();};list.appendChild(b);});
if(!mailAll(Z).length){const p=document.createElement('p');p.className='stillsub';p.textContent='No letters yet.';body.appendChild(p);}
body.appendChild(list);
}


window.__mailNews=()=>mailboxNews();window.__mailSpot=()=>[(VX+MAILBOX.x)*S,(OY+MAILBOX.y-10-camR)*S];
window.__zooSpot=k=>{zooRefresh();const o=zooNow.find(o=>o.a.k===k);if(!o)return null;return [(VX+(o.sx??o.x))*S,(OY+(o.sy??o.y)-4-camR)*S];};
window.__zooState=()=>JSON.parse(JSON.stringify(zooClean(zooState())));
window.__zooBack=h=>{const Z=zooState();if(Z.t)Z.t=Math.max(1,Z.t-Math.round(h/2));zooTally();return zooUnread();};
