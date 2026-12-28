/*c92d6664c1*/window.__pal=["2d2d35", "2a2430", "1d1a22", "1d1924", "ffffff", "fffdf7", "eef3f2", "cfd6da", "9f9ca2", "fde4d0", "f7d3b5", "eab892", "cf9670", "a06c48", "6e4632", "e9b9a9", "f2a03a", "cf7652", "d9483b", "8a5a36", "6b4430", "5a3420", "4a3830", "3b2a22", "f6ead2", "ffd23f", "f2d16b", "d9c4a3", "dab78c", "dfa868", "b5aa93", "caa476", "c69f72", "c99b5c", "bc966c", "b8e0a8", "8fd17c", "7dc46c", "84bc52", "82b05a", "79a852", "6f9f4a", "4f9e43", "5f9a50", "6f9474", "5c9a3c", "3c8a3a", "4a7a32", "2f7a3a", "1f5a2e", "10241a", "a8e0da", "9fc4ef", "7fb2e8", "6fa6e3", "8fa0d6", "52a3b4", "4b9bd6", "7a90c2", "4796a8", "2f7590", "c9a6e8", "6a3aa0", "1f3fa8", "221a42", "17132e", "f4a7b9", "eba3bb", "ff5fa8", "b97a8c", "c96f6f", "e8506c"];





(()=>{const P=CanvasRenderingContext2D.prototype,di=P.drawImage,cp=P.createPattern;
P.drawImage=function(){if(!this.__photo&&this.imageSmoothingEnabled)this.imageSmoothingEnabled=false;return di.apply(this,arguments);};
P.createPattern=function(){if(!this.__photo&&this.imageSmoothingEnabled)this.imageSmoothingEnabled=false;return cp.apply(this,arguments);};})();

const CW=240, CH=352;

const SOLO=!!window.__solo, PLAT=window.__plat||null;
const DAY=86400000, DECAY_MS=7*DAY, LOG_MAX=60;
const STAGE_NAMES=['Seed','Sprout','Sapling','Budding','In bloom'];
const KINDS=['tree','sunflower','lantern','plum','tea','bamboo','beet','toadstool','lollipop','cloud','balloon','flytrap','crystal','star'];
const KIND_LABEL={tree:'Tree',sunflower:'Sunflower',lantern:'Lantern plant',plum:'Plum blossom',tea:'Tea bush',bamboo:'Bamboo',beet:'Beet',
toadstool:'Fairy toadstool',lollipop:'Lollipop tree',cloud:'Cloud tree',balloon:'Balloon flower',flytrap:'Snap trap',crystal:'Crystal sprout',star:'Star bloom'};
const SLOTS=[[120,174],[36,214],[198,202],[34,258],[206,258],[66,318],[104,330],[166,276]];
const TOPS={sunflower:[5,10,15,23,38],lantern:[5,10,13,19,22],plum:[5,10,14,27,28],tea:[5,10,8,12,17],tree:[5,10,18,27,39],bamboo:[5,10,13,20,27],beet:[5,10,11,16,21],
toadstool:[5,10,8,13,19],lollipop:[5,10,14,21,31],cloud:[5,10,14,22,31],balloon:[5,10,13,21,31],flytrap:[5,10,12,18,24],crystal:[5,10,9,14,20],star:[5,10,14,21,31],
bell:[6,6,14,14,20],fern:[5,6,8,12,16],glow:[6,6,7,7,13],
daisy:[6,6,12,12,21],clover:[6,6,9,9,21],dandy:[6,6,13,13,19],lily:[6,6,13,13,19],mushy:[6,6,6,6,12],poppy:[6,6,11,11,19],tulips:[6,6,10,10,18],daff:[6,6,10,10,19],forget:[6,6,14,14,20],bluelily:[6,6,12,12,21],succ:[6,6,6,6,10],minirose:[6,6,10,10,20],cactus:[6,6,8,8,17]};
const FOUNT={x:120,y:258};
const WORLD_H=1010, BED_W=46, BED_H=28;


const lay2=y=>y<=446?y:y<626?Math.round(446+(y-446)*116/180):y-64;


const lay3=y=>y<=396?y:y<432?396:y-36;
const layIn=(y,ly)=>ly===2?y:lay3(ly===1?y:lay2(y));

const POND={x:120,y:560,rx:64,ry:23}, DOCK={x0:106,x1:134,y0:526,y1:557};
const POOL={x0:150,x1:206,y0:354,y1:390}, BOARD={x0:202,x1:222,y:372};
const BED_SLOTS=[[30,480],[84,480],[30,526],[84,526]];
const FLOWERS=['peony','tulip','daisy','lavender','cornflower','marigold'];
const FLOWER_LABEL={peony:'Peony',tulip:'Tulip',daisy:'Daisy',lavender:'Lavender',cornflower:'Cornflower',marigold:'Marigold'};
const FLOWER_COL={peony:['#e8506c','#f4a7b9','#e8506c'],tulip:['#e8506c','#f4a7b9','#e8506c'],daisy:['#ffffff','#ffd23f','#cfd6da'],lavender:['#c9a6e8','#c9a6e8','#6a3aa0'],cornflower:['#6fa6e3','#9fc4ef','#1f3fa8'],marigold:['#f2a03a','#f2d16b','#f2a03a']};
const BED_STAGES=['Seeded','Sprouting','Growing','Blooming','Full bloom'];
const BED_ORDER=[5,2,9,0,7,10,3,6,11,1,8,4];
const SISI_SKILLS=[{id:'chinese',slot:0,code:'CONFUCIUS',why:'First line of the Analects: to learn and keep practising, is that not a joy?',name:'Learning Chinese',sub:'Skill',kind:'peony',url:'',progress:50,w:100}];
const SISI=[
{id:'evergreen',slot:0,code:'HIPPOCRATES',why:'Father of medicine: care for patients, here through smarter hospital buying.',name:'SANOVIO',sub:'Day job, Founders Associate',kind:'tree',url:'',progress:70,w:78},
{id:'helios',slot:1,code:'PLATO',why:'The Republic: every person in the role that fits their nature. That is recruiting.',name:'Recruiting Service',sub:'Talent for high-performance startups',kind:'sunflower',url:'https://claude.ai/artifact/CJPuQdDQXnnWkWCnHuHcux',progress:40,w:52},
{id:'lumen',slot:2,code:'SOCRATES',why:'Taught by asking questions until people truly understood. That is product education.',name:'Product Education',sub:'Product educator & offline B2B sales',kind:'lantern',url:'https://claude.ai/artifact/YB33W7TjgC9V4cnaaG5YYB',progress:40,w:30},
{id:'meihua',slot:3,code:'LEFEBVRE',why:'The Production of Space: places become alive through what people do in them.',name:'Event Marketplace',sub:'Freiraum, spaces for brand events',kind:'plum',url:'https://claude.ai/artifact/UW8b7bF8Rk5wKHQ7k9Hveh',progress:55,w:64},
{id:'jasmine',slot:4,code:'LAOZI',why:'The Dao: harmony with nature, slowness, balance. The spirit of a cup of herbal tea.',name:'Herbal Tea Brand',sub:'No page yet',kind:'tea',url:'',progress:10,w:22},
{id:'substack',slot:5,code:'MONTAIGNE',why:'Invented the essay: wrote about whatever was on his mind, to find out what he thought. That is your Substack.',name:'Substack',sub:'Essays & thoughts',kind:'bamboo',url:'',progress:20,w:60},
];
const STARTER=[{id:'first',slot:0,code:'NEW SEED',why:'Tip: name it after a philosopher whose idea fits the project.',name:'My first project',sub:'Tap Edit to rename',kind:'sunflower',url:'',progress:5,w:100}];
const OPT={
skin:['#fde4d0','#f7d3b5','#eab892','#cf9670','#a06c48','#6e4632'],
hair:['long','bob','bun','pony','short'],
hairColor:['#1d1a22','#3b2a22','#6b4430','#c99b5c','#eba3bb','#8fa0d6'],
shirt:['tee','stripe','hoodie','turtle','crop','tank','heart','star'],
top:['#ffffff','#f4a7b9','#9fc4ef','#b8e0a8','#2d2d35','#f2d16b','#c9a6e8','#e9b9a9'],
bottom:['skirt','pants','shorts','dress','swim'],
bottomColor:['#2d2d35','#ffffff','#7a90c2','#c96f6f','#d9c4a3'],
acc:['none','shades','headband','clip','goggles','nose','stache'],
hat:['none','beanie','bucket','frog','party','prop','bobble'],
feet:['shoes','duck','boots','flip','tall'],
coat:['none','fur','shrug'],
g:['','f','m'],
};
const DEF_LOOK={skin:OPT.skin[1],hair:'long',hairColor:OPT.hairColor[0],top:OPT.top[0],bottom:'skirt',bottomColor:OPT.bottomColor[0],acc:'none',hat:'none',feet:'shoes',coat:'none',shirt:'tee',g:''};
const SHIRT_LABEL={tee:'T-shirt',stripe:'Stripes',hoodie:'Hoodie',turtle:'Turtleneck',crop:'Crop top',tank:'Tank top',heart:'Jumper',star:'Star cami'};
const COAT_LABEL={none:'No coat',fur:'Fur coat',shrug:'Shrug'};
const ACC_LABEL={none:'None',glasses:'Glasses',shades:'Sunglasses',headband:'Pearl band',clip:'Hair clip',bow:'Bow',cap:'Cap',straw:'Straw hat',crown:'Crown',sunhat:'Sun hat',goggles:'Goggles',nose:'Clown nose',stache:'Moustache'};
const HAT_LABEL={none:'None',beanie:'Beanie',bucket:'Bucket hat',frog:'Frog hat',party:'Party hat',prop:'Propeller',bobble:'Bobble hat'};
const FEET_LABEL={shoes:'Shoes',duck:'Slippers',boots:'Rain boots',flip:'Flip-flops',tall:'Tall boots'};
const BOTTOM_LABEL={skirt:'Skirt',pants:'Pants',shorts:'Shorts',dress:'Dress',swim:'Swimsuit'};
const HEAD_ACC=['cap','straw','crown','bow','sunhat'];
const HAIR_LABEL={long:'Long',bob:'Bob',bun:'Bun',pony:'Ponytail',short:'Short'};


function ofToday(){const d=new Date();return d.getFullYear()+'-'+(d.getMonth()+1)+'-'+d.getDate();}
const clamp=(v,a,b)=>Math.max(a,Math.min(b,v));
const num=(v,d)=>(typeof v==='number'&&isFinite(v))?v:d;
const str=(v,n)=>typeof v==='string'?v.slice(0,n):'';
const pick=a=>a[Math.floor(Math.random()*a.length)];
const nodot=t=>t.replace(/\s*[\u00b7\u2022]\s*/g,', ');
const cap=t=>t.charAt(0).toUpperCase()+t.slice(1);


function hashStr(t){let h=7;for(const ch of String(t))h=(h*31+ch.charCodeAt(0))>>>0;return h;}
function rng(seed){return()=>{seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296;};}
function hex(c){c=c.replace('#','');return[parseInt(c.slice(0,2),16),parseInt(c.slice(2,4),16),parseInt(c.slice(4,6),16)];}
function toHex(a){return '#'+a.map(v=>clamp(Math.round(v),0,255).toString(16).padStart(2,'0')).join('');}
function mix(a,b,t){const A=hex(a),B=hex(b);return toHex(A.map((v,i)=>v+(B[i]-v)*t));}
function shade(c,amt){return amt<0?mix(c,'#1d1a22',-amt):mix(c,'#ffffff',amt);}


const EXTRA_LOOK={hairColor:['#cf7652'],top:['#2a2430'],acc:['glasses','bow','cap','straw','crown','sunhat']};
function cleanLook(l){const o={};for(const k in DEF_LOOK){const ok=(OPT[k]||[]).concat(EXTRA_LOOK[k]||[]);o[k]=(l&&ok.includes(l[k]))?l[k]:DEF_LOOK[k];}return o;}
const LINK_TITLES={'https://claude.ai/artifact/CJPuQdDQXnnWkWCnHuHcux':'Recruiting landing page','https://claude.ai/artifact/YB33W7TjgC9V4cnaaG5YYB':'Product Education landing page','https://claude.ai/artifact/UW8b7bF8Rk5wKHQ7k9Hveh':'Freiraum website'};
function cleanLinks(p){
let L=Array.isArray(p.links)?p.links:(p.url?[{t:LINK_TITLES[p.url]||'Open page',u:p.url}]:[]);
return L.filter(x=>x&&/^https:\/\//.test(x.u||'')).slice(0,6).map(x=>Object.assign({t:str(x.t,40)||'Open page',u:str(x.u,300)},x.lk?{lk:1}:{}));
}
function cleanProject(p,i,bed){
if(!p||typeof p!=='object') return null;
const now=Date.now();
return {id:(str(p.id,40)||('p'+i)).replace(/[^\w-]/g,''),slot:clamp(Math.round(num(p.slot,i)),0,SLOTS.length-1),
code:str(p.code,24)||'PROJECT',why:nodot(str(p.why,160)),name:nodot(str(p.name,40)),sub:nodot(str(p.sub,200)),
kind:(bed?FLOWERS:KINDS).includes(p.kind)?p.kind:(bed?'tulip':'sunflower'),bed:!!bed,url:/^https:\/\//.test(p.url||'')?str(p.url,300):'',links:cleanLinks(p),vis:p.vis!==false,lk:!!p.lk,pos:(p.pos&&Number.isFinite(p.pos.x)&&Number.isFinite(p.pos.y))?{x:Math.round(clamp(p.pos.x,-60,300)),y:Math.round(clamp(p.pos.y,140,480))}:null,
progress:clamp(Math.round(num(p.progress,0)),0,100),w:clamp(num(p.w,60),0,100),t:Math.min(num(p.t,now),now),last:num(p.last,0)};
}

function cleanTalk(t){if(!t||typeof t!=='object')return undefined;const o={},n=v=>Math.max(0,Math.min(99999,Math.floor(num(v,0))));
Object.keys(t).slice(0,12).forEach(k=>{const r=t[k];if(/^[a-z]{2,10}$/.test(k)&&r&&typeof r==='object')o[k]={c:n(r.c),p:n(r.p),l:n(r.l),d:n(r.d),n:n(r.n),e:n(r.e),a:(Array.isArray(r.a)?r.a:[]).slice(0,200).map(v=>/^[ABC]{1,6}$/.test(v)?v:'A')};});return o;}
function cleanGarden(g){
if(!g||typeof g!=='object'||!Array.isArray(g.projects)) return null;
g.projects.forEach(p=>{if(p&&p.id==='substack'&&p.code==='LEIBNIZ'){p.code='MONTAIGNE';p.why='Invented the essay: wrote about whatever was on his mind, to find out what he thought. That is your Substack.';if(p.sub==='Newsletter')p.sub='Essays & thoughts';}});
const used=new Set(), projects=[];
g.projects.slice(0,SLOTS.length).forEach((p,i)=>{const c=cleanProject(p,i);if(!c)return;
if(used.has(c.slot)){for(let s=0;s<SLOTS.length;s++)if(!used.has(s)){c.slot=s;break;}}
used.add(c.slot);projects.push(c);});
const used2=new Set(), skills=[];
const rawS=Array.isArray(g.skills)?g.skills:(g.projects.some(p=>p&&p.id==='evergreen')?SISI_SKILLS.map(x=>Object.assign({},x,{t:Date.now(),last:0})):[]);
rawS.slice(0,BED_SLOTS.length).forEach((p,i)=>{const c=cleanProject(p,i,true);if(!c)return;
if(used2.has(c.slot)){for(let s=0;s<BED_SLOTS.length;s++)if(!used2.has(s)){c.slot=s;break;}}
used2.add(c.slot);skills.push(c);});
return {v:2,name:str(g.name,14)||'Someone',look:cleanLook(g.look),projects,skills,saved:num(g.saved,0),owner:!!g.owner,cat:!!g.cat,sb:g.sb!==false,listed:g.listed===undefined?!!g.owner:!!g.listed,friends:Array.isArray(g.friends)?g.friends.filter(x=>typeof x==='string'&&x.length<64).slice(0,100):[],nb:Array.isArray(g.nb)?g.nb.filter(x=>x&&/^https:\/\//.test(x.u||'')).slice(0,10).map(x=>({n:str(x.n,30)||'Friend',u:str(x.u,300)})):[],created:g.created!==false,hs:!!g.hs,fr1:Math.max(0,Math.min(9,Math.floor(num(g.fr1,0)))),since:num(g.since,0),tk:cleanTalk(g.tk),dy:(g.dy&&num(g.dy.d,0)>0)?{d:Math.floor(num(g.dy.d,0)),n:Math.max(1,Math.floor(num(g.dy.n,1))),t:Math.max(1,Math.floor(num(g.dy.t,1)))}:undefined,inv:/^[\w-]{1,64}$/.test(String(g.inv||''))?String(g.inv):'',seen:num(g.seen,0),handle:/^[a-z0-9_]{3,15}$/.test(String(g.handle||''))?String(g.handle):'',fr:(Array.isArray(g.fr)?g.fr:Array.isArray(g.friends)?g.friends:[]).filter(x=>typeof x==='string'&&/^[\w-]{1,64}$/.test(x)).slice(0,200),frT:(g.frT&&typeof g.frT==='object')?Object.fromEntries(Object.entries(g.frT).filter(([k,v])=>/^[\w-]{1,64}$/.test(k)&&Number.isFinite(+v)).slice(0,200).map(([k,v])=>[k,+v])):{},fdecl:Array.isArray(g.fdecl)?g.fdecl.filter(x=>typeof x==='string'&&x.length<64).slice(0,200):[],fb:(g.fb&&typeof g.fb==='object')?Object.fromEntries(['food','hobby','like','dream','motto','flower','season','drink','pet','bday'].filter(k=>typeof g.fb[k]==='string'&&g.fb[k].trim()).map(k=>[k,nodot(str(g.fb[k],40))])):{},ask:(g.ask&&typeof g.ask==='object')?Object.fromEntries(Object.entries(g.ask).slice(0,40).map(([k,v])=>[str(k,24),num(v,0)])):{},askDay:str(g.askDay,12),ai:!!g.ai,isl:(g.isl&&typeof g.isl==='object'&&!Array.isArray(g.isl))?JSON.parse(JSON.stringify(g.isl).slice(0,2000).length<2000?JSON.stringify(g.isl):'{}'):{},aiDay:str(g.aiDay,12),
aiRep:(g.aiRep&&typeof g.aiRep==='object'&&g.aiRep.lines&&typeof g.aiRep.lines==='object')?{d:str(g.aiRep.d,12),lines:Object.fromEntries(Object.entries(g.aiRep.lines).slice(0,8).map(([k,v])=>[str(k,24),str(v,140)]))}:null,
od:(g.od&&typeof g.od==='object')?Object.fromEntries(Object.entries(g.od).slice(0,20).map(([k,v])=>[str(k,24),str(v,12)])):{},
on:Array.isArray(g.on)?g.on.filter(x=>x&&typeof x.text==='string').slice(-8).map(x=>Object.assign({id:str(x.id,24),pid:str(x.pid,24),code:str(x.code,14),d:str(x.d,12),st:['new','done','gone'].includes(x.st)?x.st:'gone',text:str(x.text,60)},x.ai?{ai:true}:{})):[],
compost:Array.isArray(g.compost)?g.compost.filter(x=>x&&typeof x==='object').slice(0,30).map((x,i)=>{const c=cleanProject(x,0,!!x.bed);if(!c)return null;c.ct=num(x.ct,0);c.note=str(x.note,90);
c.lg=Array.isArray(x.lg)?x.lg.slice(-LOG_MAX).filter(e=>e&&typeof e.text==='string').map(e=>({t:num(e.t,0),text:str(e.text,140)})):[];return c;}).filter(Boolean):[],
todos:Array.isArray(g.todos)?g.todos.filter(x=>x&&typeof x.text==='string'&&x.text.trim()).slice(0,10).map((x,i)=>Object.assign({id:str(x.id,24)||('t'+i),text:str(x.text,60),t:num(x.t,0)},x.lk?{lk:true}:{},Number.isInteger(x.k)?{k:x.k%10}:{},Number.isInteger(x.c)?{c:x.c%8}:{})):[],
notes:(g.notes&&typeof g.notes==='object')?Object.fromEntries(Object.entries(g.notes).slice(0,20).map(([k,v])=>[k,str(v,90)])):{},
fo:cleanFocus(g.fo),
logs:(g.logs&&typeof g.logs==='object')?Object.fromEntries(Object.entries(g.logs).slice(0,20).filter(([k,v])=>Array.isArray(v)).map(([k,v])=>[k,v.slice(-LOG_MAX).filter(e=>e&&typeof e.text==='string').map(e=>({t:num(e.t,0),text:str(e.text,140)}))])):{}};
}



function cleanFocus(f){
const o={log:[],run:null,last:null};if(!f||typeof f!=='object')return o;
const seen=new Set();
if(Array.isArray(f.log))o.log=f.log.filter(e=>e&&typeof e.s==='number'&&isFinite(e.s)&&!seen.has(e.s)&&seen.add(e.s)).slice(-400)
.map(e=>({s:e.s,e:num(e.e,e.s),m:clamp(Math.round(num(e.m,1)),1,600),l:str(e.l,24),p:str(e.p,24)}));
const r=f.run;if(r&&typeof r==='object'&&num(r.s,0)>0&&num(r.d,0)>0)o.run={s:r.s,d:clamp(r.d,60000,4*3600000),end:num(r.end,0),left:clamp(num(r.left,0),0,4*3600000),l:str(r.l,24),p:str(r.p,24),up:1,tab:str(r.tab,12)};
if(f.last&&typeof f.last==='object')o.last={l:str(f.last.l,24),p:str(f.last.p,24),d:clamp(Math.round(num(f.last.d,25)),5,180)};
return o;
}
function preset(list,name,sk){
const now=Date.now();
return cleanGarden({v:2,name,created:false,look:DEF_LOOK,saved:0,notes:{},projects:list.map(p=>Object.assign({},p,{t:now,last:0})),skills:(sk||[]).map(p=>Object.assign({},p,{t:now,last:0}))});
}
function migrate(s){
if(!s||typeof s!=='object') return null;
if(Array.isArray(s.projects)) return cleanGarden(s);
if(s.plants){
const now=Date.now(), notes={};
const projects=SISI.map(p=>{const o=s.plants[p.id];if(o&&o.note)notes[p.id]=o.note;
return Object.assign({},p,o?{w:num(o.w,p.w),t:num(o.t,now),last:num(o.last,0)}:{t:now,last:0});});
return cleanGarden({name:s.name||'Sisi',look:s.look,created:!!s.created,saved:num(s.saved,0),notes,projects});
}
return null;
}


const LKEY='sisis-garden-v2', LKEY1='sisis-garden-v1', MEKEY='garden-me';
let loadFailed=false;
let titleS=0;



let bootSynced=false;
let home=null, visiting=null, myId=null, isOwner=false, canWrite=true, db=null, gardensList=[], started=false;
let localMe={name:'Me',look:Object.assign({},DEF_LOOK)};
try{ home=migrate(JSON.parse(localStorage.getItem(LKEY))); }catch(e){}
if(!home){ try{ home=migrate(JSON.parse(localStorage.getItem(LKEY1))); }catch(e){} }
try{ const m=JSON.parse(localStorage.getItem(MEKEY)); if(m) localMe={name:str(m.name,14)||'Me',look:cleanLook(m.look)}; }catch(e){}
const me=()=>home||localMe;
const V=()=>visiting?visiting.data:home;


const projects=()=>[];
const skills=()=>[];
const items=()=>projects().concat(skills());

const waterOf=p=>clamp(p.w-(Date.now()-p.t)/DECAY_MS*100,0,100);
const neglectDays=p=>(Date.now()-p.t)/DAY;
const stageOf=p=>{const v=p.progress;return v<10?0:v<25?1:v<45?2:v<65?3:4;};

const STG=[0,10,25,45,65];
const scaleOf=p=>{if(p.bed||p.one)return 1;const v=p.progress;if(v>=65)return 1+(v-65)/35;const st=stageOf(p),a=STG[st],b=STG[st+1];return .9+.25*(v-a)/(b-a);};
const weedsOf=p=>{const d=neglectDays(p);return d<5?0:Math.min(9,2+Math.floor((d-5)/1.2));};
const fliesOf=p=>{const d=neglectDays(p);return d<9?0:Math.min(6,2+Math.floor((d-9)/2));};
const plantTop=p=>p.bed?12:TOPS[p.kind][stageOf(p)]*scaleOf(p);
const slotOf=p=>(p.bed?BED_SLOTS:SLOTS)[p.slot]||SLOTS[0];


const bedY=y=>y<=440?y+90:y;
const posOf=p=>{
if(!p.pos) return slotOf(p);
const m=p.bed?BED_W/2+4:30, lo=-OX+m, hi=p.bed?88:CW+OX-m, cx=clamp(p.pos.x,lo,hi);
if(Math.abs(cx-p.pos.x)<=16) return [cx,p.bed?Math.min(bedY(p.pos.y),526):p.pos.y];

const sl=slotOf(p), free=!(p.bed?skills():projects()).some(q=>{if(q===p)return false;
const qp=q.pos&&q.pos.x>=lo&&q.pos.x<=hi?[q.pos.x,q.pos.y]:slotOf(q);
return p.bed?(Math.abs(qp[0]-sl[0])<BED_W+4&&Math.abs(qp[1]-sl[1])<BED_H+4):Math.hypot(qp[0]-sl[0],(qp[1]-sl[1])*1.4)<26;});
return free?sl:[cx,p.pos.y];
};


function localSave(){
try{ if(home){ localStorage.setItem(LKEY,JSON.stringify(home)); if(bootSynced) setBaseOf('garden-base',gBase); } else localStorage.setItem(MEKEY,JSON.stringify(localMe)); }catch(e){}
}







function baseOf(key){try{const v=JSON.parse(localStorage.getItem(key));return typeof v==='number'?v:null;}catch(e){return null;}}
function setBaseOf(key,v){try{localStorage.setItem(key,JSON.stringify(typeof v==='number'?v:null));}catch(e){}}
let gBase=null;
function setGBase(v){gBase=typeof v==='number'?v:null;setBaseOf('garden-base',gBase);}
function makeWriter(getRef,getData,guard){
let busy=false,again=false,fails=0;
const run=async()=>{
const ref=getRef(); if(!ref) return;
if(busy){again=true;return;}
busy=true;
try{
if(guard&&guard.ready&&!guard.ready()){busy=false;again=false;return;}
const data=getData();

let done=false;
if(guard&&ref.setIf){const r=await ref.setIf(data,guard.get());
if(r&&!r.ok){busy=false;again=false;guard.conflict(r.saved);return;}
done=!!r;}
if(!done&&guard&&ref.savedAt){let s;try{s=await ref.savedAt();}catch(e){s=undefined;}
const base=guard.get();
if(typeof s==='number'&&base!==null&&s!==base&&s!==data.saved){busy=false;again=false;guard.conflict(s);return;}}
if(!done)await ref.set(data); fails=0;
if(guard){guard.set(data.saved);if(guard.ok)guard.ok(data);}
}
catch(e){ if(e&&e.code==='invalid_argument'&&ref===pubRef()){ canWrite=false; } else if(++fails<=5) setTimeout(run,8000*fails); }
busy=false;
if(again){again=false;run();}
};
return run;
}

const privRef=()=>(db&&myId)?db.doc('data/users/'+myId+'/garden'):null;
const booksRef=()=>(db&&myId)?db.doc('data/users/'+myId+'/books'):null;
const pubRef=()=>(db&&myId&&canWrite!==false)?db.doc('gardens/'+myId):null;

const writePriv=makeWriter(privRef,()=>JSON.parse(JSON.stringify(home)),{get:()=>gBase,set:setGBase,ok:()=>{if(home&&home.created)writePub();},conflict:()=>takeRemoteGarden()});
const open_=a=>(a||[]).filter(x=>!x.lk);

const pubPlant=p=>{if(!(p.links||[]).some(l=>l.lk))return p;const links=p.links.filter(l=>!l.lk);return Object.assign({},p,{links,url:links[0]?links[0].u:''});};
function sharedPart(obj){const out={};home.projects.concat(home.skills||[]).forEach(p=>{if(p.vis!==false&&!p.lk&&obj&&obj[p.id])out[p.id]=obj[p.id];});return out;}
const writePub=makeWriter(pubRef,()=>({v:2,isl:(()=>{try{return islPub();}catch(e){return undefined;}})(),name:home.name,look:home.look,listed:isListed(),owner:isOwner,saved:home.saved,since:home.since||0,fb:home.fb||{},handle:home.handle||'',seen:home.seen||0,fr:home.fr||[],inv:home.inv||'',projects:open_(home.projects).map(pubPlant),skills:open_(home.skills).map(pubPlant),notes:{},logs:sharedPart(home.logs),todos:(home.todos||[]).slice(0,10).map(td=>({id:td.id,text:'private',t:td.t||0,k:tdKind(td),c:tdCi(td)})),compost:open_(home.compost).map(c=>({id:c.id,code:c.code,name:c.name,sub:c.sub,why:c.why,progress:c.progress,t:c.t,bed:c.bed,kind:c.kind,ct:c.ct})),sb:home.sb!==false}));
const pubBooksRef=()=>(db&&myId&&canWrite!==false)?db.doc('gardens/'+myId+'/x/books'):null;
const writePubBooks=makeWriter(pubBooksRef,()=>({saved:Date.now(),list:(home&&home.sb!==false&&books)?books.list.slice(0,400):[]}));
let pTimer=null;
function persist(){
if(!home) { localSave(); return; }
if(bootSynced)home.saved=Date.now(); if(home.created&&!home.since)home.since=Date.now(); localSave();
clearTimeout(pTimer); pTimer=setTimeout(flushSave,700);
}
function flushSave(){ clearTimeout(pTimer); pTimer=null; if(!db||!myId||loadFailed||!home||!bootSynced) return; writePriv(); }

async function takeRemoteGarden(){
try{ const snap=await db.doc('data/users/'+myId+'/garden').get(); const remote=snap&&snap.exists?migrate(snap.data()):null; if(!remote) return;
setGBase(remote.saved||0); const hadDialog=typeof dlg!=='undefined'&&dlg.classList.contains('show'); adoptHome(remote); if(hadDialog&&!visiting) dlg.classList.remove('show');
toast('Your garden changed on another device. This is the newest version.',4200); }catch(e){}
}
document.addEventListener('visibilitychange',()=>{ if(document.hidden){ if(pTimer) flushSave(); } else refreshFromRemote(); });
addEventListener('pagehide',()=>{ if(pTimer) flushSave(); });

let refreshing=false;
async function refreshFromRemote(){
if(refreshing||!db||!myId||pTimer) return;
const ae=document.activeElement; if(ae&&/^(INPUT|TEXTAREA)$/.test(ae.tagName)) return;
refreshing=true;
try{ const snap=await db.doc('data/users/'+myId+'/garden').get();
if(loadFailed){ loadFailed=false; if(!home){ location.reload(); return; } }
const remote=snap&&snap.exists?migrate(snap.data()):null, base=gBase;

if(remote&&home&&!pTimer&&(remote.saved||0)!==base){ if((remote.saved||0)!==(home.saved||0)){ const hadDialog=typeof dlg!=='undefined'&&dlg.classList.contains('show'); adoptHome(remote); if(hadDialog&&!visiting) dlg.classList.remove('show'); } setGBase(remote.saved||0); }

else if(home&&home.created&&(!remote||(home.saved||0)!==base)) flushSave();
}catch(e){}
refreshing=false;
}
setInterval(()=>{ if(!document.hidden&&(loadFailed||Date.now()-lastRemoteCheck>120000)){ lastRemoteCheck=Date.now(); refreshFromRemote(); } },20000);
let lastRemoteCheck=Date.now();





const IOS_DEV=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);


const IOS_ZOOMS=[.5,.75,.85,.9,1.15,1.25,1.5,1.75,2];let iosZ=1,iosZW=0;
function realDpr(){const d=devicePixelRatio||1;if(!IOS_DEV||!screen.width||innerHeight<innerWidth)return d;
const w=Math.round(innerWidth);if(w!==iosZW){iosZW=w;const z=Math.min(screen.width,screen.height)/innerWidth;
const near=IOS_ZOOMS.find(q=>Math.abs(z-q)<.015);if(near)iosZ=near;else if(Math.abs(z-1)<.03)iosZ=1;}
return d*iosZ;}
const cvs=document.getElementById('c'), g=cvs.getContext('2d');
cvs.addEventListener('contextmenu',e=>e.preventDefault());document.addEventListener('selectstart',e=>{if(!e.target.closest||!e.target.closest('input,textarea,[contenteditable]'))e.preventDefault();});



const HD=2;


const out=document.createElement('canvas'), outX=out.getContext('2d'); let outK=1; let zoomBusy=false, frameT=0;
out.id='cOut'; out.setAttribute('aria-hidden','true'); cvs.after(out);




let direct=false;
function present(){if(direct)return;outX.imageSmoothingEnabled=false;outX.drawImage(cvs,0,0,out.width,out.height);if(!zoomBusy)out.style.transform=cvs.style.transform;}
const bg=document.createElement('canvas'), bgc=bg.getContext('2d');



function bgLost(){if(!bg.width||!bg.height)return false;try{return bgc.getImageData(0,0,1,1).data[3]===0;}catch(e){return true;}}
function bgHeal(){if(!bg.width||typeof drawBG!=='function')return;if(bgLost())drawBG();if(typeof wdHeal==='function')wdHeal();}
setInterval(()=>{if(!document.hidden)bgHeal();},3000);
document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(bgHeal,60);});
addEventListener('pageshow',()=>setTimeout(bgHeal,60));
bg.addEventListener('contextrestored',()=>{if(typeof drawBG==='function')drawBG();});
const pcv=document.createElement('canvas'); pcv.width=64; pcv.height=56; const pctx=pcv.getContext('2d');
const worldEl=document.getElementById('world');
let W=CW,H=CH,S=1,OX=0,OY=0,TH=CH,camY=0,camR=-1, X=g;




let zoomN=0,baseK=1,camXf=0,camXr=0,VX=0,BW=CW;



const camRoundM={};
function camRound(c,a,key){const m=camRoundM[key];let r;
if(m&&m.c===c&&m.a===a)r=m.r;else if(m&&Math.abs(m.c-c)<1e-3)r=Math.round(c);else r=Math.round(a)+Math.round(c-a);
camRoundM[key]={c,a,r};return r;}

let zoomFor='';



function zoomWhere(){return '';}


function compactFarm(){
return scene==='garden'&&av.y>600&&innerWidth>=320&&innerWidth<360&&innerHeight>=560&&realDpr()===2;
}
function scaleKey(){if(compactFarm())return 'farm';const zw=zoomWhere();return zoomN&&zw?'zoom'+zw+zoomN:scene==='house'?(hroom===0?'room':hroom===5?'cafe':hroom===2&&cafeDesk()?'arc':'house'):scene==='garden'?'world':'w-'+scene;}


function zoomMin(){const d=realDpr(),zw=zoomWhere();
if(zw==='c'){
const SB=sceneBox(),vh2=Math.max(120,innerHeight-SB.top-(innerWidth<=480?146:SB.bot));return Math.min(0,Math.max(1,Math.floor(Math.min(innerWidth*d/(CFW+16),vh2*d/(CF_TB+26))))-baseK);}
const kMin=zw==='f'?Math.max(1,Math.ceil(innerWidth*d/(WD_W+2*WD_M-8)),Math.ceil(innerHeight*d/(WD_H+2*WD_M-8))):
Math.max(1,Math.ceil(innerHeight*d/((WORLD_H+60)*1.3)));return Math.min(0,kMin-baseK);}

function zoomMax(){return zoomWhere()==='c'?1:2*baseK;}
function setZoom(n){const zw=zoomWhere();n=clamp(Math.round(n),zoomMin(),zoomMax());if(!zw)n=0;if(n===zoomN)return;zoomN=n;zoomFor=zw;resize();
if(zw==='g'){av.x=clamp(av.x,-OX+6,CW+OX-6);camXf=W<CW?clamp(av.x-W/2,0,CW-W):0;camY=camFor(av.y);}camR=-1;try{Sfx.paper(.5);}catch(e){}}








const PXW=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'width'),PXH=Object.getOwnPropertyDescriptor(HTMLCanvasElement.prototype,'height');


const pxRO=typeof ResizeObserver==='function'?new ResizeObserver(()=>pxSoon()):null;
function pxCanvas(cv,o){
if(!cv||cv._src)return cv;o=o||{};
const s=document.createElement('canvas');s.width=PXW.get.call(cv);s.height=PXH.get.call(cv);
try{s.getContext('2d').drawImage(cv,0,0);}catch(e){}
cv._src=s;cv._mode=o.edge?'edge':o.tile?'tile':'';cv._live=!!o.live;cv._g=null;
Object.defineProperty(cv,'width',{configurable:true,get:()=>s.width,set:v=>{s.width=v;cv._g=null;pxSoon();}});
Object.defineProperty(cv,'height',{configurable:true,get:()=>s.height,set:v=>{s.height=v;cv._g=null;pxSoon();}});
cv.getContext=function(){return s.getContext.apply(s,arguments);};
cv.dataset.px=cv._live?'live':'1';if(pxRO)pxRO.observe(cv);pxSoon();return cv;
}

function pxMeasure(cv){
if(!cv.isConnected){cv._g=null;return;}
const cs=getComputedStyle(cv);if(cs.display==='none'||!cv.getClientRects().length){cv._g=null;return;}
const dpr=realDpr(),n=v=>parseFloat(v)||0,bb=cs.boxSizing==='border-box';
const w=n(cs.width)-(bb?n(cs.borderLeftWidth)+n(cs.borderRightWidth)+n(cs.paddingLeft)+n(cs.paddingRight):0);
const h=n(cs.height)-(bb?n(cs.borderTopWidth)+n(cs.borderBottomWidth)+n(cs.paddingTop)+n(cs.paddingBottom):0);
const W=Math.max(1,Math.round(w*dpr)),H=Math.max(1,Math.round(h*dpr)),s=cv._src;
const k=Math.max(1,Math.floor(Math.min(W/s.width,H/s.height)+.002));
cv._g={W,H,k,ox:Math.floor((W-s.width*k)/2),oy:Math.floor((H-s.height*k)/2)};
}
function pxBlit(cv){
const G=cv._g,s=cv._src;if(!G||!s.width||!s.height)return;
if(PXW.get.call(cv)!==G.W)PXW.set.call(cv,G.W);if(PXH.get.call(cv)!==G.H)PXH.set.call(cv,G.H);
const x=HTMLCanvasElement.prototype.getContext.call(cv,'2d');x.imageSmoothingEnabled=false;x.clearRect(0,0,G.W,G.H);
const dw=s.width*G.k,dh=s.height*G.k;
if(cv._mode==='tile'){const oy=G.H-dh;let tx=(G.W%dw)>>1;if(tx>0)tx-=dw;for(;tx<G.W;tx+=dw)x.drawImage(s,0,0,s.width,s.height,tx,oy,dw,dh);return;}
x.drawImage(s,0,0,s.width,s.height,G.ox,G.oy,dw,dh);
if(cv._mode==='edge'){
if(G.ox>0){x.drawImage(s,0,0,1,s.height,0,G.oy,G.ox,dh);x.drawImage(s,s.width-1,0,1,s.height,G.ox+dw,G.oy,G.W-G.ox-dw,dh);}
if(G.oy>0){x.drawImage(cv,0,G.oy,G.W,1,0,0,G.W,G.oy);x.drawImage(cv,0,G.oy+dh-1,G.W,1,0,G.oy+dh,G.W,G.H-G.oy-dh);}}
}
let pxPend=false,pxRuns=0;
window.__pxRuns=()=>pxRuns;
function pxSoon(){if(pxPend)return;pxPend=true;pxRuns++;requestAnimationFrame(()=>{pxPend=false;document.querySelectorAll('canvas[data-px]').forEach(cv=>{pxMeasure(cv);pxBlit(cv);});});}

(function pxLoop(){requestAnimationFrame(pxLoop);document.querySelectorAll('canvas[data-px="live"]').forEach(cv=>{if(cv._g)pxBlit(cv);});})();
addEventListener('resize',pxSoon);

new MutationObserver(ms=>{for(const m of ms){const t=m.target;if(m.type==='attributes'&&m.oldValue===t.getAttribute(m.attributeName))continue;
if(m.type==='childList'?[...m.addedNodes].some(n=>n.nodeType===1&&(n.tagName==='CANVAS'||n.querySelector&&n.querySelector('canvas[data-px]'))):(t.classList&&(t.classList.contains('modal')||t.classList.contains('show'))||m.attributeName==='hidden')){pxSoon();return;}}})
.observe(document.documentElement,{subtree:true,childList:true,attributes:true,attributeOldValue:true,attributeFilter:['class','hidden']});
const snapPx=v=>{const d=realDpr();return Math.round(v*d)/d+'px';};
const R=(x,y,w,h,c)=>{X.fillStyle=c;X.fillRect(x,y,w,h);};



function rdOn(px,py,k){if(k<.45)return true;if(k<.72)return ((px+py)&1)===0;if(k<.92)return (px&1)===0&&(py&1)===0;return false;}
function RD(x,y,w,h,c,k){if(k<.45){R(x,y,w,h,c);return;}if(k>=.92)return;X.fillStyle=c;
for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(rdOn(x+i,y+j,k))X.fillRect(x+i,y+j,1,1);}

function glowD(cx,cy,rx,ry,c,lvl){cx=Math.round(cx);cy=Math.round(cy);rx=Math.max(1,Math.round(rx));ry=Math.max(1,Math.round(ry));X.fillStyle=c;
for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/(ry*ry))));for(let dx=-w;dx<=w;dx++)if(rdOn(cx+dx,cy+dy,lvl))X.fillRect(cx+dx,cy+dy,1,1);}}

function glowRings(cx,cy,rx,ry,c,n){n=n||2;for(let i=0;i<n;i++){const f=1-i/n;glowD(cx,cy,rx*f,ry*f,c,i===0?.8:.5);}}



let NL=[],nlCv=null;
function nightLight(x,y,r,soft){NL.push([Math.round(x),Math.round(y),r,soft]);}
function pxEll(c,cx,cy,rx,ry){for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/(ry*ry))));c.fillRect(cx-w,cy+dy,2*w+1,1);}}
function pxEllPath(c,cx,cy,rx,ry){c.beginPath();for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/(ry*ry))));c.rect(cx-w,cy+dy,2*w+1,1);}}
function nightLayer(alpha,col,op,toScr){
if(!nlCv)nlCv=document.createElement('canvas');if(nlCv.width!==W||nlCv.height!==H){nlCv.width=W;nlCv.height=H;}
const c=nlCv.getContext('2d');c.globalCompositeOperation='source-over';c.globalAlpha=1;c.clearRect(0,0,W,H);c.fillStyle=col;c.fillRect(0,0,W,H);


if(toScr&&NL.length)NL.forEach(([x,y,r,soft])=>{const [sx,sy]=toScr(x,y),ry=Math.max(2,Math.round(r*.6));
c.fillStyle='#6a3aa0';pxEll(c,sx,sy,r,ry);if(!soft){c.fillStyle='#8a5a36';pxEll(c,sx,sy,Math.round(r*.55),Math.max(1,Math.round(ry*.55)));}});
c.globalCompositeOperation='source-over';c.globalAlpha=1;NL=[];
g.save();g.globalCompositeOperation=op||'source-over';g.globalAlpha=alpha;g.drawImage(nlCv,0,0);g.restore();}
function disc(cx,cy,r,c){X.fillStyle=c;for(let dy=-r;dy<=r;dy++){const w=Math.round(Math.sqrt(Math.max(0,r*r-dy*dy+r*.6)));X.fillRect(cx-w,cy+dy,2*w+1,1);}}
function ell(cx,cy,rx,ry,c){X.fillStyle=c;for(let dy=-ry;dy<=ry;dy++){const w=Math.round(rx*Math.sqrt(Math.max(0,1-(dy*dy)/((ry+.5)*(ry+.5)))));X.fillRect(cx-w,cy+dy,2*w+1,1);}}


function camFor(y){return clamp(y+OY-H*.62,0,Math.max(0,TH-H));}
let pxExact=false,scaledFor='';




function cafeCover(){return false;}



function cafeDesk(){return innerWidth>560&&!matchMedia('(pointer:coarse)').matches;}
function sceneBox(){if(scene==='house'&&hroom===0&&innerWidth>=1180)return {w:RW+180,h:RH+50,top:0,bot:0,desk:true};
if(scene==='house'&&hroom===2&&cafeDesk()&&typeof ARH!=='undefined')return {w:RW+24,h:realDpr()>=2?Math.min(ARH,384)+4:Math.min(ARH+4,Math.floor((innerHeight-104)/2)),top:40,bot:64};
if(scene==='house'&&hroom===5&&typeof CFW!=='undefined')return cafeDesk()?{w:CFW+120,h:376,top:64,bot:84,cafe:true,desk:true}:{w:CW,h:CH,top:0,bot:0,cafe:true};return {w:CW,h:CH,top:0,bot:0};}

let SAT=0,SAB=0;const edgeProbe=document.documentElement.classList.contains('edge')?document.createElement('div'):null;
if(edgeProbe){edgeProbe.style.cssText='position:fixed;left:-9px;top:0;width:1px;height:0;visibility:hidden;pointer-events:none;border-top:var(--sat) solid;border-bottom:var(--sab) solid';document.body.appendChild(edgeProbe);
if(window.ResizeObserver)new ResizeObserver(()=>{const a=SAT,b=SAB;edgeRead();if((a!==SAT||b!==SAB)&&typeof started!=='undefined'&&started)resize();}).observe(edgeProbe,{box:'border-box'});}
function edgeRead(){if(!edgeProbe)return;const c=getComputedStyle(edgeProbe);SAT=parseFloat(c.borderTopWidth)||0;SAB=parseFloat(c.borderBottomWidth)||0;}
const satR=()=>Math.ceil(SAT/S),sabR=()=>Math.ceil(SAB/S);
function resize(){edgeRead();
const vw=innerWidth, vh=innerHeight, dpr0=realDpr(), SB=sceneBox(), vh2=Math.max(120,vh-SB.top-SB.bot), fit=SB.cover?Math.max(vw/SB.w,vh2/SB.h):Math.min(vw/SB.w,vh2/SB.h), f=fit*dpr0;
scaledFor=scaleKey();




let k=Math.floor(f+.02);const kr=Math.round(f);
if(kr>k&&SB.w-vw*dpr0/kr<=6&&SB.h-vh2*dpr0/kr<=6)k=kr;
pxExact=k>=1&&k/f>=.8;



if(!pxExact){const kr2=Math.max(1,Math.round(f));k=(SB.w*kr2<=vw*dpr0+6*kr2)?kr2:Math.max(1,Math.floor(f));pxExact=true;}


if(k<2&&vw*dpr0>=SB.w*2&&vh2*dpr0>=SB.h*1.2){k=2;pxExact=true;}

if(SB.cover&&SB.cafe){k=Math.max(1,Math.ceil(f-.05));pxExact=true;}
else if(SB.cover){k=Math.max(1,Math.round(f));pxExact=true;


if(k>=3&&matchMedia('(pointer:coarse)').matches)k=Math.min(k-1,Math.max(1,Math.round(k*.83)));}
if(SB.desk){k=Math.max(SB.cafe&&vw*dpr0>=SB.w*2?2:1,Math.floor(f+.02));pxExact=true;}

if(compactFarm())k=3;
baseK=Math.max(1,k);if(zoomWhere()&&zoomN){zoomN=clamp(zoomN,zoomMin(),zoomMax());k=baseK+zoomN;pxExact=true;}
S=pxExact?k/dpr0:fit;
W=Math.ceil(vw/S); H=Math.ceil(vh/S);
OX=Math.max(0,Math.floor((W-CW)/2)); BW=Math.max(W,CW); if(W>=CW){camXf=0;camXr=0;} VX=OX-camXr; OY=Math.max(satR(),H-WORLD_H); TH=OY+WORLD_H+Math.ceil(((vw<=560?64:56)+SAB)/S);
if(cvs.width!==W*HD)cvs.width=W*HD; if(cvs.height!==H*HD)cvs.height=H*HD; g.setTransform(HD,0,0,HD,0,0); cvs.style.width=(W*S)+'px'; cvs.style.height=(H*S)+'px';




{const dpr=realDpr(),f=S*dpr,hard=pxExact||f>=3.5||Math.abs(f-Math.round(f))<.06;outK=pxExact?Math.round(f):Math.max(1,hard?Math.floor(f+.06):Math.ceil(f-.02));
if(!pxExact){if(out.width!==W*outK)out.width=W*outK; if(out.height!==H*outK)out.height=H*outK;} out.style.width=(W*outK/dpr)+'px'; out.style.height=(H*outK/dpr)+'px'; if(!pxExact){out.style.width=(W*S)+'px';out.style.height=(H*S)+'px';} outX.imageSmoothingEnabled=false;
out.style.imageRendering=hard?'pixelated':'auto';
direct=pxExact;out.style.display=direct?'none':'';cvs.style.opacity=direct?'1':'';cvs.style.imageRendering=direct?'pixelated':'';
if(direct&&out.width>1){out.width=1;out.height=1;}}
worldEl.style.width=(BW*S)+'px'; worldEl.style.height=(TH*S)+'px';

const dpr=realDpr(), fp=f=>Math.max(1,Math.round(f/8*S*dpr))/dpr+'px', ws=worldEl.style;
ws.setProperty('--s',S); ws.setProperty('--b',Math.max(1,Math.round(S*dpr))/dpr+'px');
if(scene==='garden')titleS=S;
ws.setProperty('--gl',fp(vw<=560?6.2:5.5)); ws.setProperty('--gt',fp(5.5)); ws.setProperty('--gs',fp(5)); ws.setProperty('--gh',fp(4.5));
if(compactFarm()){
camXf=camXr=Math.max(0,Math.round((CW-W)/2));VX=OX-camXr;
camY=clamp(av.y+OY-H*.46,0,Math.max(0,TH-H));camR=-1;
}
bg.width=BW; bg.height=TH; drawBG();
g.imageSmoothingEnabled=false;
layoutWorldUI(); initClouds();


if(typeof started!=='undefined'&&started&&frameT>0&&!bkDragged){ try{render(frameT);drawVoyFade();juiceFrame(frameT);present();}catch(e){}}
}

