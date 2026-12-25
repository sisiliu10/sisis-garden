/*9e2ae4d832*/







const WM_W=181,WM_H=204;
const wmM=document.createElement('div');wmM.className='modal';wmM.id='wmM';
wmM.innerHTML='<div class="wmp" role="dialog" aria-label="Map"><div class="wmstage" id="wmStage"><canvas id="wmCv"></canvas><div class="wmh"><h2>Map</h2>'+
'<button class="btn" id="wmClose" type="button" aria-label="Close">×</button></div></div></div>';
document.body.appendChild(wmM);
const wmCv=wmM.querySelector('#wmCv'),wmX=wmCv.getContext('2d'),wmStage=wmM.querySelector('#wmStage');

const WP={w:0,h:0,l:0,t:0,folds:4},WM_ZIG=7;
let wmMask=null,wmPaper=null,wmTags=[];
let wmBase=null,wmBaseWin=null,wmTimer=null,wmScale=2,wmT0=performance.now();

const WM_OFF={garden:[13,14],forest:[7,8],cafe:[126,85],arcade:[0,0]};
function wmAt(k,fn){const o=WM_OFF[k];X.save();X.translate(o[0],o[1]);fn();X.restore();}

const WM_PLACES=[
{k:'garden',n:'Garden',x:90,y:117,at:[90,97],pin:[109,93],go:()=>travelTo(lastOutdoor||'garden')} ,
{k:'arcade',n:'Arcade',x:103,y:163,at:[103,148],pin:[103,130],go:()=>goScene('arcade')},
{k:'forest',n:'Forest',x:38,y:129,at:[38,104],pin:[38,80],go:()=>goScene('forest')},
{k:'cafe',n:'Café Puck',x:143,y:108,at:[143,95],pin:[144,84],go:()=>goScene('cafe')},

].filter(p=>!(SOLO&&p.k==='cafe'));
let wmShore=[];

const WM_CAFE=['.....kkkkkkkkkkkkkkkkkkkkkkkkkkk...','.....kwwpppppppppppppppppppppwwk...','.....kwpppptttpptpptttptttppppwk...','.....kwpptptppptttpttppttpptppwk...','.....kwpppptttptptptppptttppppwk...','.....kwwpppppppppppppppppppppwwk...','....QQQQQQQQQQQQQQQQQQQQQQQQQQQQQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','....QrrrcccrrrcccrrrcccrrrcccrrrQ..','.....rrrdcdrrrdcdrrrdcdrrrdcdrrr...','.....ddddddddddddddddddddddddddd...','.kkkkPLwfffffweeeeewfffffffffwLP...','.k...PLwfgghfweghgewfghgghggfwLP...','fUf..PLwfghgfwehggewfggghgggfwLP...','ffff.PLwlmlmlwegggewlmllmllmlwLP...','fff..PLwoooooweeeyewoooofoooowLP...','uuuu.PLwwwwwwweEEEewwTwuuuwTwwLP...','.....PLdddddddeeeeeddTTdTdTTddLP...','..vvvvvvvvvvvvvvvvvvvTvvTvvTvvvvvvv','..VVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVV'];
const WM_CAFE_PAL={k:'#5a3420',w:'#bc966c',P:'#8a5a36',L:'#caa476',p:'#f7d3b5',t:'#2a2430',Q:'#d9483b',r:'#d9483b',c:'#fde4d0',d:'#8a5a36',
f:'#fffdf7',g:'#9fc4ef',h:'#eef3f2',e:'#dab78c',E:'#caa476',y:'#ffd23f',l:'#84bc52',m:'#6a3aa0',o:'#f2a03a',T:'#5a3420',u:'#8a5a36',U:'#8a5a36',v:'#f6ead2',V:'#d9c4a3'};
function closeWorldMap(){wmM.classList.remove('show');clearInterval(wmTimer);wmTimer=null;try{Sfx.paper(0);}catch(e){}}
wmM.querySelector('#wmClose').onclick=closeWorldMap;
wmM.addEventListener('click',e=>{if(e.target===wmM)closeWorldMap();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&wmM.classList.contains('show'))closeWorldMap();});


function wmLandD(x,y){const dx=x-88,dy=y-109,a=Math.atan2(dy/74,dx/74),m=1+.05*Math.sin(3*a+.4)+.035*Math.sin(5*a+1.3)+.022*Math.sin(9*a+2)+.012*Math.sin(14*a);
return Math.hypot(dx/74,dy/74)/m;}
function wmLand(x,y,f){return wmLandD(x,y)<f;}

function wmCurve(pts,f){const P=i=>pts[Math.max(0,Math.min(pts.length-1,i))];
for(let i=0;i<pts.length-1;i++){const a=P(i-1),b=P(i),c=P(i+1),d=P(i+2),n=Math.ceil(Math.hypot(c[0]-b[0],c[1]-b[1])*2);
for(let j=0;j<=n;j++){const t=j/n,q=k=>.5*(2*b[k]+(c[k]-a[k])*t+(2*a[k]-5*b[k]+4*c[k]-d[k])*t*t+(3*b[k]-a[k]-3*c[k]+d[k])*t*t*t);f(Math.round(q(0)),Math.round(q(1)),i+t);}}}
const WM_FIR=['....l....','...lmd...','..lmmdd..','...eee...','..lmmdd..','.lmmmddd.','..eeeee..','.lmmmddd.','lmmmmdddd','..eeeee..','....t....'],
WM_OAK=['...lll...','.llmmmd..','.lmmmmdd.','lmmmmmddd','lmmmmdddd','.mmmddde.','..eeeee..','....t....','....t....'],
WM_BUSH=['..ll..','.lmmd.','lmmmdd','.eeee.'],
WM_FIRC={l:'#7dc46c',m:'#4f9e43',d:'#3c8a3a',e:'#2f7a3a',t:'#8a5a36'},WM_OAKC={l:'#b8e0a8',m:'#7dc46c',d:'#5f9a50',e:'#4f9e43',t:'#8a5a36'};
function wmBuild(){
const c=document.createElement('canvas');c.width=WP.w;c.height=WP.h;const keep=X;X=c.getContext('2d');X.translate(WP.l,WP.t);const r=rng(42),win=winterOn();wmBaseWin=win;
try{

const x0=-WP.l,y0=-WP.t,x1=x0+WP.w,y1=y0+WP.h,cls=new Uint8Array(WP.w*WP.h),at=(x,y)=>cls[(y-y0)*WP.w+x-x0];
for(let y=y0;y<y1;y++)for(let x=x0;x<x1;x++){const d=wmLandD(x,y),k=d<1?3:d<1.05?2:d<1.12?1:0;cls[(y-y0)*WP.w+x-x0]=k;
if(k===3){const n=Math.sin(x*.13+y*.05)+Math.sin(y*.17-x*.06+2)+Math.sin(x*.31+y*.23)*.35+Math.sin(x*.9)*.12;R(x,y,1,1,n>1.25?'#b8e0a8':'#8fd17c');}
else R(x,y,1,1,k===2?'#f6ead2':k===1?'#a8e0da':d<1.2?'#9fc4ef':'#7fb2e8');}
wmShore=[];
for(let y=y0+1;y<y1-1;y++)for(let x=x0+1;x<x1-1;x++){const k=at(x,y),near=q=>at(x-1,y)===q||at(x+1,y)===q||at(x,y-1)===q||at(x,y+1)===q;
if(k===1&&near(2))wmShore.push([x,y]);
if(k===3&&near(2))R(x,y,1,1,'#5f9a50');
if(k===2&&at(x,y-1)===3)R(x,y,1,1,'#dab78c');}

for(let y=y0+14,i=0;y<y1-12;y+=11,i++)for(let x=x0+14+(i%2)*13;x<x1-14;x+=26){const wx=x+Math.round((r()-.5)*8),wy=y+Math.round((r()-.5)*4);
if(wmLandD(wx,wy)>1.27&&wmLandD(wx+6,wy)>1.27){R(wx,wy+1,1,1,'#9fc4ef');R(wx+1,wy,2,1,'#9fc4ef');R(wx+3,wy+1,1,1,'#9fc4ef');R(wx+4,wy,2,1,'#9fc4ef');R(wx+6,wy+1,1,1,'#9fc4ef');}}
const sprite=(art,pal,x,y)=>{const w=art[0].length,h=w>>1;R(x-h+1,y+1,w-1,1,'#5f9a50');art.forEach((row,j)=>{for(let i=0;i<w;i++){let c=pal[row[i]];
if(c&&win&&'lmd'.includes(row[i])&&!'lmd'.includes((art[j-1]||'')[i]||'.'))c=i<h?'#fffdf7':'#cfd6da';
if(c)R(x-h+i,y-art.length+1+j,1,1,c);}});};
const fir=(x,y)=>sprite(WM_FIR,WM_FIRC,x,y),oak=(x,y)=>sprite(WM_OAK,WM_OAKC,x,y),bush=(x,y)=>sprite(WM_BUSH,WM_OAKC,x,y);

const peak=(cx,by,h,w)=>{const J=[0,2,1,3,1,2,0,3,2,1,3,0];for(let j=0;j<=h;j++){const y=by-h+j,hw=Math.round(w*j/h+Math.sin(j*1.3)*.6);
for(let x=-hw;x<=hw;x++){const snow=j<h*(win?.5:.34)+J[(x+48)%12],lit=x<Math.round(Math.sin(j*.7)*1.5)+j*.12;R(cx+x,y,1,1,snow?(lit?'#fffdf7':'#cfd6da'):lit?'#8fa0d6':'#7a90c2');}}};
peak(66,68,21,15);peak(112,68,18,13);peak(89,69,31,21);

wmCurve([[104,69],[113,73],[124,70],[133,73]],(x,y)=>{R(x-1,y-1,4,4,'#5f9a50');});wmCurve([[143,72],[151,69],[160,70],[172,66]],(x,y)=>{if(at(x,y)===3)R(x-1,y-1,5,5,'#5f9a50');});
ell(137,73,10,5,'#5f9a50');wmCurve([[104,69],[113,73],[124,70],[133,73]],(x,y)=>R(x,y,2,2,'#7fb2e8'));
ell(137,73,9,4,'#7fb2e8');ell(138,74,6,2,'#6fa6e3');R(131,71,4,1,'#eef3f2');wmCurve([[143,72],[151,69],[160,70],[166,69]],(x,y)=>{if(at(x,y)>1)R(x,y,3,2,'#7fb2e8');});

[[52,70],[58,71],[74,71],[80,72],[97,71],[102,68],[122,68],[126,66]].forEach(([x,y],i)=>i%3===1?fir(x,y):bush(x,y));

const path=pts=>{wmCurve(pts,(x,y)=>R(x-1,y,3,3,'#d9c4a3'));wmCurve(pts,(x,y)=>R(x-1,y-1,3,3,'#f6ead2'));};
path([[66,99],[60,100],[52,103]]);path([[115,99],[122,102],[132,105],[146,105]]);path([[79,114],[78,126],[84,138],[88,148],[92,159],[103,159]]);

const inWood=(x,y)=>((x-38)/21)**2+((y-104)/22)**2<1;
for(let row=0,y=90;y<126;y+=6,row++)for(let k=0,x=19+(row%2)*4;x<60;x+=8,k++)if(inWood(x,y-3)){(row*2+k*3)%5<2?oak(x,y):fir(x,y);}

[[133,57],[141,61],[45,62],[38,68],[46,73],[30,150],[37,155],[45,149],[53,160],[61,154],[68,164],[46,163],[137,132],[146,128],[152,134],[141,141],[130,150],[138,155],[74,176]].forEach(([x,y],i)=>i%4===3?bush(x,y):i%3===1?fir(x,y):oak(x,y));

if(!win)[[68,138],[126,144],[66,171],[129,163]].forEach(([cx,cy],k)=>{for(let i=0;i<6;i++){const x=cx+Math.round((r()-.5)*11),y=cy+Math.round((r()-.5)*6);
R(x,y,1,1,['#ffd23f','#f4a7b9','#fffdf7'][(i+k)%3]);R(x,y+1,1,1,'#5f9a50');}});
[[62,128],[118,136],[112,124],[50,134],[70,142],[122,146],[34,134],[150,120],[158,114],[90,178],[66,146]].forEach(([x,y])=>{R(x,y,1,2,'#7dc46c');R(x+2,y,1,2,'#7dc46c');R(x+1,y+1,1,1,'#7dc46c');});


wmAt('garden',()=>{
for(let y=70;y<99;y++)for(let x=54;x<101;x++)R(x,y,1,1,(x>>1)%2?'#8fd17c':'#84bc52');
const hedge=(x,y,w,h)=>{R(x,y,w,h,'#2f7a3a');for(let i=0;i<w;i++)for(let j=0;j<h;j++)if((x+i+(y+j)*2)%3===0)R(x+i,y+j,1,1,'#3c8a3a');R(x,y,w,1,'#4f9e43');};
hedge(52,68,51,2);hedge(52,99,13,2);hedge(68,99,35,2);hedge(52,70,2,13);hedge(52,89,2,10);hedge(101,70,2,13);hedge(101,89,2,10);
const gravel=(x,y,w,h)=>{R(x,y,w,h,'#d9c4a3');for(let i=0;i<w;i++)if((x+i)%3===0)R(x+i,y+h-1,1,1,'#dab78c');};
gravel(65,82,3,19);gravel(52,84,51,3);
ell(86,85,8,4,'#d9c4a3');ell(86,85,5,3,'#9f9ca2');ell(86,85,4,2,'#7fb2e8');R(84,85,2,1,'#9fc4ef');R(86,82,1,3,'#eef3f2');

R(58,73,16,9,'#f6ead2');R(58,74,16,1,'#d9c4a3');R(58,81,16,1,'#d9c4a3');
for(let i=0;i<6;i++)R(56+i,73-i,20-2*i,1,i%2?'#cf7652':'#cf7652');R(61,68,10,1,'#cf7652');
R(65,76,3,6,'#8a5a36');R(65,76,3,1,'#6b4430');R(70,75,3,3,'#9fc4ef');R(70,78,3,1,'#cf7652');R(71,66,2,3,'#6e4632');
if(win){R(61,68,10,1,'#fffdf7');R(60,69,9,1,'#fffdf7');R(69,69,3,1,'#cfd6da');R(71,66,2,1,'#fffdf7');}

const bed=(x,y,w,s)=>{R(x,y,w,3,'#4f9e43');R(x,y+2,w,1,'#6b4430');if(win){R(x,y,w,1,'#fffdf7');R(x+w-2,y,2,1,'#cfd6da');return;}for(let i=0;i<w;i++)R(x+i,y+(i%2),1,1,(i+s)%2?'#4f9e43':['#e8506c','#ffd23f','#c9a6e8','#f2a03a','#fffdf7'][((i>>1)+s)%5]);};
bed(56,89,8,0);bed(56,94,8,2);bed(70,89,9,1);bed(70,94,9,3);

ell(92,94,6,3,'#52a3b4');ell(93,95,4,2,'#4b9bd6');R(88,94,2,1,'#4f9e43');if(!win)R(97,93,1,1,'#eba3bb');R(92,88,2,4,'#bc966c');R(92,89,2,1,'#a06c48');

disc(96,74,3,'#2f7a3a');disc(95,73,2,'#4f9e43');if(win){R(94,71,3,1,'#fffdf7');R(97,71,1,1,'#cfd6da');R(93,72,1,1,'#fffdf7');}else R(94,71,2,1,'#7dc46c');R(96,78,1,1,'#8a5a36');
R(76,75,6,2,'#fffdf7');R(77,74,4,1,'#fffdf7');R(77,74,3,2,'#e8506c');R(80,71,2,4,'#fffdf7');R(80,70,3,2,'#fffdf7');R(80,69,1,1,'#fffdf7');R(82,71,1,1,'#2a2430');
R(76,77,1,2,'#d9c4a3');R(78,77,1,2,'#d9c4a3');R(80,77,1,2,'#d9c4a3');R(81,77,1,2,'#d9c4a3');R(76,77,6,1,'#f6ead2');});

{const A=88,B=160;R(A-2,B-1,34,3,'#d9c4a3');R(A-2,B-1,34,1,'#f6ead2');
R(A,B-19,30,18,'#c9a6e8');R(A+25,B-19,5,18,'#8fa0d6');R(A-1,B-21,32,2,'#6a3aa0');if(win){R(A-1,B-22,9,1,'#fffdf7');R(A+20,B-22,11,1,'#fffdf7');}
R(A,B-2,30,1,'#8fa0d6');
for(let i=0;i<30;i++){const k=((i/3)|0)%2;R(A+i,B-18,1,k?4:4,k?'#ff5fa8':'#fffdf7');if(i%3===1)R(A+i,B-14,1,1,k?'#ff5fa8':'#fffdf7');}
R(A+11,B-11,8,10,'#6a3aa0');R(A+12,B-10,3,9,'#221a42');R(A+16,B-10,2,9,'#221a42');R(A+14,B-6,1,1,'#ffd23f');
for(const x of [A+3,A+21]){R(x-1,B-11,8,7,'#6a3aa0');R(x,B-10,6,5,'#9fc4ef');R(x,B-10,2,1,'#eef3f2');R(x+3,B-8,2,3,x===A+3?'#e8506c':'#4796a8');}
R(A+2,B-31,26,10,'#6a3aa0');R(A+3,B-30,24,8,'#221a42');}

wmAt('cafe',()=>{WM_CAFE.forEach((q,y)=>{for(let x=0;x<q.length;x++){const k=WM_CAFE_PAL[win&&q[x]==='m'?'l':q[x]]; if(k)R(x,y,1,1,k);}});
if(win){R(5,-1,27,1,'#fffdf7');R(26,-1,6,1,'#cfd6da');R(7,-2,7,1,'#fffdf7');R(19,-2,4,1,'#fffdf7');}});

const [cx,cy]=wmRose();disc(cx,cy,12,'#6b4430');disc(cx,cy,11,'#f6ead2');disc(cx,cy,9,'#d9c4a3');disc(cx,cy,8,'#fffdf7');
const point=(ux,uy,len,w,a,b)=>{for(let d=0;d<=len;d++){const h=Math.round(w*(1-d/len));for(let j=-h;j<=h;j++)R(cx+ux*d-uy*j,cy+uy*d+ux*j,1,1,j<0?a:b);}};
for(const [ux,uy] of [[1,1],[1,-1],[-1,1],[-1,-1]])for(let d=2;d<6;d++)R(cx+ux*d,cy+uy*d,1,1,'#dab78c');
point(1,0,10,2,'#dab78c','#6b4430');point(-1,0,10,2,'#dab78c','#6b4430');point(0,1,10,2,'#dab78c','#6b4430');point(0,-1,10,2,'#d9483b','#c96f6f');R(cx,cy,1,1,'#fffdf7');
}finally{X=keep;}
return c;}

function wmRose(){return [WP.w-WP.l-24,WP.h-WP.t-34];}

function wmFold(x){const p=WP.w/WP.folds,k=(x/p)%2;return Math.max(0,Math.floor(WM_ZIG*(k<1?k:2-k)-.2));}

function wmSheet(){
const mk=()=>{const c=document.createElement('canvas');c.width=WP.w;c.height=WP.h;return c;},keep=X,W=WP.w,B=WP.h-WM_ZIG-4;
wmMask=mk();wmPaper=mk();
try{
X=wmMask.getContext('2d');for(let x=1;x<W-1;x++)R(x,wmFold(x)+4,1,B-8,'#2a2430');
X=wmPaper.getContext('2d');


const print=(dx,dy)=>dx>=7&&dy>=7&&(dx>=12||dy>=12),ink='#8a5a36';
for(let x=0;x<W;x++){const y=wmFold(x),dx=Math.min(x,W-1-x);
for(let j=0;j<B;j++){const dy=Math.min(j,B-1-j);if(print(dx,dy)){j=B-1-j>j?B-1-dy:j;continue;}
if(dx+dy<3)continue;
R(x,y+j,1,1,!dx||!dy||dx+dy===3?ink:(dx===5||dx===6)&&(dy===5||dy===6)?ink:print(dx+2,dy+2)&&!print(dx+1,dy+1)?ink:j===B-2||x===W-2?'#d9c4a3':j===1||x===1?'#fffdf7':'#f6ead2');}}

const p=W/WP.folds;X.fillStyle='#4a3830';
for(let x=1;x<W-1;x++)if(Math.floor(x/p)%2){X.globalAlpha=.055;X.fillRect(x,wmFold(x)+1,1,B-2);}
for(let i=1;i<WP.folds;i++){const x=Math.round(p*i);X.globalAlpha=.07;X.fillRect(x,wmFold(x)+1,1,B-2);}
X.globalAlpha=1;

const m=W>>1,y=WM_RB;for(const s of [-1,1])for(let i=0;i<13;i++){const x=m+s*(27+i)-(s<0?1:0),cut=i>8?i-8:0;
if(cut){R(x,y+4,1,6-cut,'#e8506c');R(x,y+11+cut,1,6-cut,'#e8506c');R(x,y+9-cut,1,1,'#4a3830');R(x,y+11+cut,1,1,'#4a3830');}else R(x,y+4,1,13,'#e8506c');
R(x,y+4,1,1,'#4a3830');R(x,y+16,1,1,'#4a3830');if(i<5)R(x,y+13,1,3,'#6e4632');}
R(m-33,y,66,15,'#4a3830');R(m-32,y+1,64,13,'#d9483b');R(m-32,y+1,64,1,'#cf7652');R(m-32,y+12,64,2,'#e8506c');
}finally{X=keep;}}
const WM_RB=1;

const WM_ART={k:'#4a3830',w:'#fffdf7',g:'#cfd6da',r:'#d9483b',l:'#cf7652',b:'#8a5a36',d:'#6b4430',u:'#2f7590',s:'#4796a8',i:'#2a2430'};
const WM_SHIP=['.......rrr.....','.......k.......','....wwwkwww....','...wwwwkwwgg...','...wwwwkwwgg...','....wwwk.gg....','..wwwwwkwwwgg..','..wwwwwkwwwgg..','...wwwwkwwgg...','.......k.......','bb.....k.....bb','bbbbbbbbbbbbbbb','.bdbdbdbdbdbdb.','..ddddddddddd..'];
const WM_WHALE=['................u..u','.................uu.','...uuuuuuu.......u..','..uuuuuuuuuu....uu..','.uuiuuuuuuuuuuuuuu..','.uuuuuuuuuuuuuuuu...','.uuuuuuuuuuuuuu.....','..ssssssssssss......'];
const WM_PIN=['..iiiii..','.irlrrri.','irlrrrrri','irrwwwrri','irrwwwrri','irrwwwrri','irrrrrrri','.irrrrri.','..irrri..','...iri...','....i....'];
function wmArt(a,x,y){a.forEach((q,j)=>{for(let i=0;i<q.length;i++){const c=WM_ART[q[i]];if(c)R(x+i,y+j,1,1,c);}});}
function wmHere(){return scene==='island'?'island':scene==='house'&&hroom===2?'arcade':scene==='house'&&hroom===4?'forest':scene==='house'&&hroom===5?'cafe':scene==='garden'||scene==='house'?'garden':'';}

const WM_SIGN=['###.##..###.###.##..###','#.#.#.#.#...#.#.#.#.#..','###.##..#...###.#.#.##.','#.#.#.#.#...#.#.#.#.#..','#.#.#.#.###.#.#.##..###'];
function wmFrame(){
if(!wmBase||wmBaseWin!==winterOn()){wmBase=wmBuild();wmSheet();}
const t=(performance.now()-wmT0)/1000,keep=X;X=wmX;
let n=0;try{n=skyState().night;}catch(e){}
try{
X.imageSmoothingEnabled=false;X.setTransform(1,0,0,1,0,0);X.clearRect(0,0,WP.w,WP.h);X.drawImage(wmBase,0,0);X.translate(WP.l,WP.t);

for(let i=0;i<wmShore.length;i++){const [x,y]=wmShore[i];if(Math.sin(t*1.1+Math.atan2(y-109,x-90)*9)>.15)R(x,y,1,1,'#fffdf7');}

{const x=13-WP.l+(WP.w>240?14:0),y=WP.h-WP.t-39+Math.round(Math.sin(t*1.4));wmArt(WM_SHIP,x,y);R(x-1,y+14,6,1,'#eef3f2');R(x+9,y+14,7,1,'#eef3f2');
const wx=(WP.w>240?24:13)-WP.l,wy=26-WP.t+Math.round(Math.sin(t*1.1+2));wmArt(WM_WHALE,wx,wy);R(wx+1,wy+8,15,1,'#eef3f2');
if(t%5<1.6){R(wx+6,wy-4,1,4,'#eef3f2');R(wx+4,wy-5,2,1,'#eef3f2');R(wx+7,wy-5,2,1,'#eef3f2');R(wx+3,wy-4,1,2,'#eef3f2');R(wx+9,wy-4,1,2,'#eef3f2');}}

wmAt('garden',()=>{const f=Math.floor(t*4)%2;R(86,81,1,1,'#fffdf7');R(85-f,82+f,1,1,'#eef3f2');R(87+f,82+f,1,1,'#eef3f2');
for(let i=0;i<3;i++){const k=((t*.35+i/3)%1);if(k<.8)R(Math.round(72+k*4),Math.round(64-k*9),k<.45?2:1,k<.45?2:1,'#eef3f2');}});

{const x=90,y=129,k=Math.floor(t*3);for(let i=0;i<13;i++)for(const [bx,by] of [[x+i*2,y],[x+i*2+1,y+9]])R(bx,by,1,1,(i+k)%3?'#c9a6e8':'#ffd23f');
WM_SIGN.forEach((q,j)=>{for(let i=0;i<q.length;i++)if(q[i]==='#')R(x+1+i,y+2+j,1,1,'#ff5fa8');});}

if(n>.4){wmAt('garden',()=>{R(70,75,3,3,'#ffd23f');});wmAt('cafe',()=>{R(9,12,3,2,'#ffd23f');R(15,12,3,3,'#ffd23f');R(21,12,7,2,'#ffd23f');});R(91,150,6,3,'#ffd23f');R(109,150,6,3,'#ffd23f');}

wmTags.forEach(q=>{const w=q.w,x=q.x-(w>>1),y=q.y,H=11,a=q.here?'#d9483b':'#fffdf7',b=q.here?'#e8506c':'#d9c4a3',o='#6b4430';
R(x+1,y,w-2,H,o);R(x,y+1,w,H-2,o);R(x+1,y+1,w-2,H-2,a);R(x+1,y+H-2,w-2,1,b);});

X.setTransform(1,0,0,1,0,0);X.globalCompositeOperation='destination-in';X.drawImage(wmMask,0,0);X.globalCompositeOperation='source-over';X.drawImage(wmPaper,0,0);
X.globalCompositeOperation='destination-over';X.globalAlpha=.3;for(let x=3;x<WP.w;x++)R(x,wmFold(x)+4,1,WP.h-WM_ZIG-4,'#2a2430');X.globalAlpha=1;X.globalCompositeOperation='source-over';
const p=WM_PLACES.find(q=>q.k===wmHere());if(p&&p.pin)wmArt(WM_PIN,WP.l+p.pin[0]-4,WP.t+p.pin[1]-10-(Math.floor(t*2)%2));
}finally{X=keep;}
}
function wmLayout(){
const dpr=devicePixelRatio||1,bw=(innerWidth-12)*dpr,bh=(innerHeight-SAT-SAB-20)*dpr;

const k=Math.max(1,Math.floor(Math.min(bw/WM_W,bh/WM_H))),w=Math.max(WM_W,Math.min(290,Math.floor(bw/k))),h=Math.max(WM_H,Math.min(214,Math.floor(bh/k)));wmScale=k/dpr;
if(w!==WP.w||h!==WP.h){WP.w=w;WP.h=h;WP.l=(w-WM_W)>>1;WP.t=(h-WM_H)>>1;WP.folds=w>250?6:4;wmCv.width=w;wmCv.height=h;wmCv.dataset.at=WP.l+' '+WP.t; wmBase=null;}
wmStage.style.width=wmCv.style.width=(w*wmScale)+'px';wmStage.style.height=wmCv.style.height=(h*wmScale)+'px';
wmStage.style.setProperty('--wf',Math.max(11,Math.round(7*wmScale))+'px');
const cl=wmStage.querySelector('#wmClose');cl.style.top=cl.style.right=Math.round(13*wmScale)+'px';
const h2=wmStage.querySelector('h2');h2.style.top=(WM_RB*wmScale)+'px';h2.style.height=h2.style.lineHeight=(14*wmScale)+'px';h2.style.fontSize=Math.max(14,Math.round(10*wmScale))+'px';
wmTags=[];wmStage.querySelectorAll('.wml').forEach(el=>{const p=WM_PLACES.find(q=>q.k===el.dataset.k);if(!p)return;
const tw=Math.ceil(el.offsetWidth/wmScale)+8;wmTags.push({x:p.x,y:p.y,w:tw,here:p.k===wmHere()});
el.style.height=el.style.lineHeight=(10*wmScale)+'px';el.style.left=Math.round((WP.l+p.x)*wmScale-el.offsetWidth/2)+'px';el.style.top=Math.round((WP.t+p.y)*wmScale)+'px';});}
function wmPeople(k){try{if(k==='garden')return peopleAt(keyOf(visiting?visiting.id:myId)).length;if(k==='island')return peopleAt('isle').length;if(k==='arcade')return peopleAt('arc').length;if(k==='cafe')return livePeers().filter(p=>p.scene==='house'&&p.hr===5).length;}catch(e){}return 0;}
function wmRender(){
wmStage.querySelectorAll('.wml').forEach(n=>n.remove());
const here=wmHere();
WM_PLACES.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='wml'+(p.soon?' soon':'')+(here===p.k?' here':'');b.dataset.k=p.k;
const n=document.createElement('span');n.className='wn';n.textContent=p.n;b.appendChild(n);
if(p.soon){const s=document.createElement('span');s.className='ws';s.textContent='soon';b.appendChild(s);b.setAttribute('aria-disabled','true');}
else{const c=wmPeople(p.k);if(c>0){const o=document.createElement('span');o.className='wo';o.textContent=c;o.title=c+' here now';b.appendChild(o);}}
if(here===p.k)b.setAttribute('aria-current','location');
b.onclick=()=>{if(p.soon){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');try{Sfx.err();}catch(e){}return;}closeWorldMap();if(here!==p.k||scene==='house')p.go();};
wmStage.appendChild(b);});
wmLayout();}

wmCv.addEventListener('click',e=>{const r=wmCv.getBoundingClientRect(),x=(e.clientX-r.left)/wmScale-WP.l,y=(e.clientY-r.top)/wmScale-WP.t;
const p=WM_PLACES.filter(q=>!q.soon).map(q=>{const [ax,ay]=q.at||[q.x,q.y];return {q,d:Math.hypot(ax-x,ay-y)};}).sort((a,b)=>a.d-b.d)[0];
if(p&&p.d<26){closeWorldMap();p.q.go();}});
function openWorldMap(){wmM.classList.add('show');wmRender();wmFrame();clearInterval(wmTimer);wmTimer=setInterval(()=>{if(!wmM.classList.contains('show')){clearInterval(wmTimer);return;}wmFrame();},120);
try{Sfx.paper(1);}catch(e){}setTimeout(()=>{const f=wmStage.querySelector('.wml.here')||wmStage.querySelector('.wml:not(.soon)');if(f&&!matchMedia('(hover:none)').matches)f.focus({preventScroll:true});},60);}
addEventListener('resize',()=>{if(wmM.classList.contains('show')){wmLayout();wmFrame();}});
