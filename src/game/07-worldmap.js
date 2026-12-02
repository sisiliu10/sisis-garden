/* ================= world map: one drawn pixel map of the world, tap a place to go there =================
   Opened with the MAP button. Drawn in game pixels (240 x 150) and enlarged by a whole number, so it stays sharp.
   Places: your garden on the mainland, a jetty with a boat route to the Idea Island, and plots for places that are
   still being built (shown as building sites). Name signs are real buttons; hovering one makes an arrow bob above it. */
const WM_W=240,WM_H=150;
const wmM=document.createElement('div');wmM.className='modal';wmM.id='wmM';
wmM.innerHTML='<div class="panel wmp" role="dialog" aria-label="Map"><div class="wmh"><h2>Map</h2><button class="btn" id="wmClose" type="button" aria-label="Close">×</button></div>'+
  '<div class="wmbox" id="wmBox"><div class="wmstage" id="wmStage"><canvas id="wmCv" width="'+WM_W+'" height="'+WM_H+'"></canvas></div></div></div>';
document.body.appendChild(wmM);
const wmCv=wmM.querySelector('#wmCv'),wmX=wmCv.getContext('2d'),wmStage=wmM.querySelector('#wmStage'),wmBox=wmM.querySelector('#wmBox');
let wmBase=null,wmTimer=null,wmScale=2,wmT0=performance.now();
const WM_PLACES=[
  {k:'garden',n:'Garden',x:76,y:93,go:()=>goScene('garden')},
  {k:'island',n:'Idea Island',x:208,y:76,go:()=>goScene('island')},
  {k:'arcade',n:'Arcade',x:42,y:125,go:()=>goScene('arcade')},
  {k:'office',n:'9 to 5',x:138,y:50,soon:true},
  {k:'cinema',n:'Cinema',x:128,y:126,soon:true},
];
function closeWorldMap(){wmM.classList.remove('show');clearInterval(wmTimer);wmTimer=null;try{Sfx.paper(0);}catch(e){}}
wmM.querySelector('#wmClose').onclick=closeWorldMap;
wmM.addEventListener('click',e=>{if(e.target===wmM)closeWorldMap();});
addEventListener('keydown',e=>{if(e.key==='Escape'&&wmM.classList.contains('show'))closeWorldMap();});

// the land: a wobbly oval, not a perfect one
function wmLand(x,y,f){const dx=x-92,dy=y-80,a=Math.atan2(dy/58,dx/86),m=1+.07*Math.sin(3*a+.4)+.05*Math.sin(5*a+1.3)+.03*Math.sin(9*a+2)+.02*Math.sin(13*a);
  const u=dx/(86*f*m),v=dy/(58*f*m);return u*u+v*v<1;}
function wmIsle(x,y,f){const dx=x-210,dy=y-58,a=Math.atan2(dy/16,dx/23),m=1+.08*Math.sin(3*a+1)+.05*Math.sin(5*a);const u=dx/(23*f*m),v=dy/(16*f*m);return u*u+v*v<1;}
function wmBuild(){
  const c=document.createElement('canvas');c.width=WM_W;c.height=WM_H;const keep=X;X=c.getContext('2d');const r=rng(42);
  try{
    // sea, beach, grass
    for(let y=0;y<WM_H;y++)for(let x=0;x<WM_W;x++){
      const L=wmLand(x,y,1)||wmIsle(x,y,1),S=wmLand(x,y,1.07)||wmIsle(x,y,1.1),W=wmLand(x,y,1.16)||wmIsle(x,y,1.24);
      if(L){const n=Math.sin(x*.27+y*.19)+Math.sin(x*.07-y*.21)*1.2+(r()-.5)*.7;R(x,y,1,1,n>1.15?'#8fd46a':n<-1.25?'#5aa847':'#72c052');}
      else if(S)R(x,y,1,1,(wmLand(x,y-2,1)||wmIsle(x,y-2,1))?'#4f9a44':'#efd79c');
      else if(W)R(x,y,1,1,'#6cc3dc');
      else R(x,y,1,1,((x*7+y*13)%97===0)?'#6fb4e2':'#4f9bd6');
    }
    // mountains in the north west, with snow
    const peak=(cx,by,h,w)=>{for(let y=by-h;y<=by;y++){const k=(y-(by-h))/h,hw=Math.round(w*k);for(let x=cx-hw;x<=cx+hw;x++){const snow=k<.32;R(x,y,1,1,snow?(x<cx?'#ffffff':'#dfe6ee'):(x<cx?'#9a9aa6':'#7d7d8a'));}}};
    peak(40,46,18,13);peak(58,44,24,16);peak(76,47,15,11);
    // forests along the coast and behind the garden
    const tree=(x,y)=>{disc(x,y+1,3,'#2f7a3a');disc(x-1,y,2,'#3f9a44');R(x-1,y-2,2,1,'#7cd05e');};
    for(let i=0;i<70;i++){const a=r()*6.283,f=.78+r()*.14,x=Math.round(92+Math.cos(a)*86*f),y=Math.round(80+Math.sin(a)*58*f);
      if(y<50&&x<90)continue;if(Math.abs(x-176)<14&&Math.abs(y-98)<10)continue;if(Math.abs(x-130)<16&&y>112)continue;if(Math.abs(x-42)<15&&Math.abs(y-112)<13)continue;if(wmLand(x,y,.92))tree(x,y);}
    [[30,70],[34,78],[28,86],[108,62],[114,66],[104,108],[150,72],[156,78]].forEach(([x,y])=>tree(x,y));
    // the path from the garden gate to the jetty, and to the building sites
    const path=(pts)=>{for(let i=0;i<pts.length-1;i++){const [x0,y0]=pts[i],[x1,y1]=pts[i+1],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));
      for(let j=0;j<=n;j++){const x=Math.round(x0+(x1-x0)*j/n),y=Math.round(y0+(y1-y0)*j/n);R(x-1,y-1,3,3,'#e8d29c');R(x-1,y+1,3,1,'#d9bd80');}}};
    path([[100,86],[124,90],[150,94],[174,98]]);path([[66,100],[56,106],[50,108]]);path([[124,90],[134,70],[138,60]]);path([[124,90],[126,104],[128,114]]);
    // the garden: fence, cottage, fountain, beds
    R(52,70,50,30,'#86cc66');
    for(let x=52;x<=102;x+=4){R(x,69,1,4,'#8a5a36');R(x,97,1,4,'#8a5a36');}R(52,70,50,1,'#a8754a');R(52,98,50,1,'#a8754a');
    for(let y=70;y<=98;y+=4){R(52,y,1,3,'#8a5a36');R(101,y,1,3,'#8a5a36');}R(101,84,1,5,'#86cc66'); // gate
    R(58,73,16,9,'#f4e6c8');R(58,81,16,1,'#d8c49c');for(let i=0;i<6;i++)R(56+i,73-i,20-2*i,1,i%2?'#c55a3c':'#b04a30');R(64,76,4,6,'#7a5434');R(70,75,3,3,'#9fd0f0');R(71,66,2,3,'#7a6a5a');
    ell(86,86,6,3,'#9aa6b8');ell(86,85,5,2,'#5ab0e6');R(85,82,2,4,'#c8d4e2');
    [[60,90],[66,90],[72,90],[78,92]].forEach(([x,y],i)=>{R(x,y,4,3,'#7a5434');R(x,y-1,1,1,['#e8506c','#ffd84a','#c98aff','#ff9a4a'][i]);R(x+2,y-1,1,1,['#ffd84a','#e8506c','#ff9a4a','#c98aff'][i]);});
    // the jetty and a little boat
    R(172,97,12,3,'#b98a5a');for(let x=173;x<184;x+=3)R(x,97,1,3,'#93673f');R(183,96,1,6,'#7a5434');
    // building sites: an office tower and a cinema, still covered in scaffolding
    const site=(x,y,w,h,draw)=>{R(x-3,y+h,w+6,2,'#c9b27a');X.globalAlpha=.6;draw();X.globalAlpha=1;
      for(let i=x-3;i<=x+w+2;i+=3){R(i,y+h-3,1,4,'#e0a830');}R(x-3,y+h-3,w+6,1,'#e0a830');};
    site(132,36,14,18,()=>{R(132,36,14,18,'#8f99a8');for(let yy=39;yy<52;yy+=4)for(let xx=134;xx<144;xx+=4)R(xx,yy,2,2,'#cfe2f4');R(132,36,14,1,'#6e7888');});
    site(120,112,18,11,()=>{R(120,114,18,9,'#b85a5a');R(119,112,20,3,'#2a2430');for(let xx=121;xx<138;xx+=3)R(xx,113,1,1,'#ffd84a');R(127,118,4,5,'#3a2a2a');});
    // the arcade hall: a dark little building with a neon roof line
    R(33,103,19,12,'#2a2148');R(33,103,19,2,'#3a2f6e');R(32,102,21,1,'#1a1530');R(40,109,5,6,'#120f24');R(35,107,3,3,'#4fd8ff');R(47,107,3,3,'#ffd23f');R(33,115,19,1,'#1a1530');
    // a compass in the sea
    const cx=226,cy=136;R(cx,cy-6,1,13,'#fffdf7');R(cx-6,cy,13,1,'#fffdf7');R(cx-1,cy-1,3,3,'#e8506c');R(cx,cy-8,1,1,'#fffdf7');
  }finally{X=keep;}
  return c;}
function wmFrame(){
  if(!wmBase)wmBase=wmBuild();
  const t=(performance.now()-wmT0)/1000,keep=X;X=wmX;
  try{
    X.imageSmoothingEnabled=false;X.drawImage(wmBase,0,0);
    // waves drifting by
    for(let i=0;i<26;i++){const x=Math.round((i*37+t*4)%(WM_W+20))-10,y=(i*53)%WM_H;if(!wmLand(x,y,1.2)&&!wmIsle(x,y,1.3)&&!wmLand(x+3,y,1.2))R(x,y,3,1,'#86c4ea');}
    // the boat route, dashes walking towards the island
    for(let k=0;k<1;k+=.07){const p=(k+t*.08)%1,x=Math.round(186+(201-186)*p),y=Math.round(97+(70-97)*p-Math.sin(p*Math.PI)*6);if(Math.floor(p*14)%2===0)R(x,y,1,1,'#fffdf7');}
    // the boat at the jetty bobs
    const b=Math.round(Math.sin(t*2.2));R(185,100+b,7,2,'#7a4a2a');R(186,102+b,5,1,'#5a3420');R(188,94+b,1,6,'#5a3420');R(189,95+b,3,4,'#fffdf7');
    // the lighthouse on the island blinks
    R(216,44,4,11,'#fffdf7');R(216,47,4,2,'#e8506c');R(216,51,4,2,'#e8506c');R(215,42,6,2,'#3a2f38');R(217,40,2,2,'#e8506c');
    if(Math.floor(t*1.5)%2===0){R(217,42,2,1,'#ffe08a');R(221,42,4,1,'#fff3b0');R(211,42,4,1,'#fff3b0');}
    R(203,56,1,6,'#8a5a36');R(200,54,7,2,'#3f9a44');R(202,53,3,1,'#5fbf4f');
    // the arcade's neon sign blinks
    {const on=Math.floor(t*2)%2;R(34,101,17,1,on?'#ff4fa8':'#ff9fd0');R(34,105,1,1,on?'#4fd8ff':'#2a2148');R(50,105,1,1,on?'#2a2148':'#4fd8ff');}
    // smoke from the cottage chimney
    for(let i=0;i<3;i++){const k=((t*.35+i/3)%1);X.globalAlpha=.7*(1-k);R(Math.round(72+k*4),Math.round(64-k*10),2,2,'#f2f2f6');}X.globalAlpha=1;
  }finally{X=keep;}
}
function wmLayout(){
  const dpr=devicePixelRatio||1,bw=Math.max(200,wmBox.clientWidth),bh=Math.max(140,innerHeight*.7);
  // the biggest whole-number enlargement that fits the box (in screen pixels), so every map pixel is the same size
  const k=Math.max(1,Math.floor(Math.min(bw*dpr/WM_W,bh*dpr/WM_H)));wmScale=k/dpr;
  wmStage.style.width=(WM_W*wmScale)+'px';wmStage.style.height=(WM_H*wmScale)+'px';
  wmCv.style.width=(WM_W*wmScale)+'px';wmCv.style.height=(WM_H*wmScale)+'px';
  wmStage.querySelectorAll('.wml').forEach(el=>{const p=WM_PLACES.find(q=>q.k===el.dataset.k);if(!p)return;
    const w=el.offsetWidth,h=el.offsetHeight;el.style.left=Math.round(p.x*wmScale-w/2)+'px';el.style.top=Math.round(p.y*wmScale-h/2)+'px';});}
function wmPeople(k){try{if(k==='garden')return peopleAt(keyOf(visiting?visiting.id:myId)).length;if(k==='island')return peopleAt('isle').length;if(k==='arcade')return peopleAt('arc').length;}catch(e){}return 0;}
function wmRender(){
  wmStage.querySelectorAll('.wml').forEach(n=>n.remove());
  const here=scene==='island'?'island':scene==='house'&&hroom===2?'arcade':scene==='garden'||scene==='house'?'garden':'';
  WM_PLACES.forEach(p=>{const b=document.createElement('button');b.type='button';b.className='wml'+(p.soon?' soon':'')+(here===p.k?' here':'');b.dataset.k=p.k;
    const n=document.createElement('span');n.className='wn';n.textContent=p.n;b.appendChild(n);
    if(p.soon){const s=document.createElement('span');s.className='ws';s.textContent='soon';b.appendChild(s);b.setAttribute('aria-disabled','true');}
    else{const c=wmPeople(p.k);if(c>0){const o=document.createElement('span');o.className='wo';o.textContent=c;o.title=c+' here now';b.appendChild(o);}}
    if(here===p.k){const y=document.createElement('span');y.className='wy';y.textContent='you';b.appendChild(y);}
    b.onclick=()=>{if(p.soon){b.classList.remove('nope');void b.offsetWidth;b.classList.add('nope');try{Sfx.err();}catch(e){}return;}closeWorldMap();if(here!==p.k||scene==='house')p.go();};
    wmStage.appendChild(b);});
  wmLayout();}
// tapping the drawn map near a place counts too
wmCv.addEventListener('click',e=>{const r=wmCv.getBoundingClientRect(),x=(e.clientX-r.left)/wmScale,y=(e.clientY-r.top)/wmScale;
  const p=WM_PLACES.filter(q=>!q.soon).map(q=>({q,d:Math.hypot(q.x-x,q.y-y)})).sort((a,b)=>a.d-b.d)[0];
  if(p&&p.d<26){closeWorldMap();p.q.go();}});
function openWorldMap(){wmM.classList.add('show');wmRender();wmFrame();clearInterval(wmTimer);wmTimer=setInterval(()=>{if(!wmM.classList.contains('show')){clearInterval(wmTimer);return;}wmFrame();},120);
  try{Sfx.paper(1);}catch(e){}setTimeout(()=>{const f=wmStage.querySelector('.wml.here')||wmStage.querySelector('.wml:not(.soon)');if(f&&!matchMedia('(hover:none)').matches)f.focus({preventScroll:true});},60);}
addEventListener('resize',()=>{if(wmM.classList.contains('show'))wmLayout();});
