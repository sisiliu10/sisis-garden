/* ================= inside the barn: the tool wall (Sisi, 14 Dec 2026) =================
   "When you go into the barn you have tools at hand: shovel, sickle, etc. You have to buy them." Through the barn's big door
   on the farm (farmBarn in 10-veg.js) into a room of its own (hroom 6, same size as the cottage's rooms). On the back wall a
   shadow board: every tool has its painted outline until you buy it, then it hangs there in colour; no price tags (Sisi, 14 Dec 2026: "ultra ugly"), the price is in the tool's card. The
   wheelbarrow stands on the floor. Each tool helps (Sisi chose "each one helps", prices rising 30 to 200):
     sickle 30   a ripe plot: the whole bed is harvested at once
     rake 45     a wild patch: every patch on the lawn is pulled at once
     can 60      watering one plant you sowed waters every plant that can take water
     shovel 80   a dig spot turns up in the meadow once a day: coins or a free seed
     shears 100  the berry bush gives 5 berries instead of 3
     hoe 150     vegetables you sow start with a head start (15 % of their time)
     barrow 200  "+ Add" -> "Sell vegetables": sell from the crate wherever you are
     saw 250     (Sisi asked for it too) at the chopping block: 3 logs of firewood a day, they sell from the crate (VEG 'wood')
   Tools are SHOP items of the group 'Tools' (not listed in the shop), so they live in the coins row's `own` like everything
   bought; visitors see the host's board and cannot buy. Tests: window.__barn, __barnSpot. */
/* OFF since 15 Dec 2026 (Sisi: "Scheune erstmal komplett raus"): no barn on the farm, no barn room, no tool has an effect,
   no "Sell vegetables" in + Add, no dig spot, no firewood from the chainsaw. Code and bought tools (coins row `own`) stay;
   set BARN_ON true to bring it all back. */
const BARN_ON=false;
const BN_TOOLS=[
  {id:'sickle',n:'Sickle',p:30,fx:'Harvests a whole bed at once.',f2:'Harvests every bed at once.',f3:'Every bed, and a coin per crop.',x:62},
  {id:'rake',n:'Rake',p:45,fx:'Pulls all wild patches at once.',f2:'All patches, a coin each.',f3:'All patches, two coins each.',x:84},
  {id:'can',n:'Watering can',p:60,fx:'Waters all your plants at once.',f2:'All plants, half the time gone.',f3:'Half the time gone, twice as often.',x:106},
  {id:'shovel',n:'Shovel',p:80,fx:'Dig up a new spot every day.',f2:'Twice the coins in the ground.',f3:'Three times the coins.',x:128},
  {id:'shears',n:'Shears',p:100,fx:'5 berries a day instead of 3.',f2:'7 berries a day.',f3:'9 berries a day.',x:150},
  {id:'hoe',n:'Hoe',p:150,fx:'Vegetables are ready sooner.',f2:'A quarter of the time saved.',f3:'A third of the time saved.',x:40},
  {id:'barrow',n:'Wheelbarrow',p:200,fx:'Sell from anywhere with + Add.',f2:'Anywhere, and 5% more.',f3:'Anywhere, and 10% more.',x:0},
  {id:'saw',n:'Chainsaw',p:250,fx:'3 logs of firewood a day.',f2:'5 logs a day.',f3:'7 logs a day.',x:0},
];
/* tool levels (Sisi, 14 Dec 2026: "man sollte Dinger gut upgraden können"): level 2 costs 3x the tool and 5 firewood, level 3
   8x and 15 firewood; bought levels are SHOP items id+'b' and id+'c' (the coins row only takes letters) */
const BN_UP=[[3,5],[8,15]];
BN_TOOLS.forEach(t=>{SHOP.push({id:t.id,n:t.n,p:t.p,g:'Tools'});SHOP.push({id:t.id+'b',n:t.n+' 2',p:t.p*3,g:'Tools'});SHOP.push({id:t.id+'c',n:t.n+' 3',p:t.p*8,g:'Tools'});});
function toolLv(id,here){if(!BARN_ON)return 0;const o=here?hereOwns:owns;return o(id+'c')?3:o(id+'b')?2:o(id)?1:0;}
const bnTool=id=>BN_TOOLS.find(t=>t.id===id);
/* wall order left to right (the hoe sits first so the long tools frame the small ones) */
const BN_WALL=['hoe','sickle','rake','can','shovel','shears'],BN_SLOT=i=>44+i*25,BN_BAR={x:44,y:170},BN_BLOCK={x:150,y:184};
const toolOwn=id=>BARN_ON&&owns(id);                       /* your own tools: what the effects check */
const bnHas=id=>hereOwns(id);                     /* what this barn shows (the host's when visiting) */

/* ---- pixel art of each tool, drawn from its top centre; ghost: one flat colour, the painted outline on the board ---- */
function bnDrawTool(id,x,y,ghost){
  const c=col=>ghost||col,K=c('#3b2a22'),WD=c('#a06c48'),WL=c('#cf9670'),M=c('#cfd6da'),MD=c('#9f9ca2'),ML=c('#ffffff');
  const shaft=(y0,y1)=>{R(x-1,y0,3,y1-y0,K);R(x,y0,1,y1-y0,WD);if(!ghost)R(x,y0,1,Math.round((y1-y0)/3),WL);};
  if(id==='shovel'){R(x-3,y,7,1,K);R(x-3,y,1,4,K);R(x+3,y,1,4,K);R(x-2,y+1,5,2,c('#cf9670'));R(x-2,y+3,5,1,K);
    shaft(y+4,y+17);R(x-1,y+16,3,2,MD);
    R(x-3,y+18,7,7,K);R(x-2,y+18,5,6,M);R(x-1,y+24,3,1,K);R(x,y+25,1,1,K);if(!ghost){R(x-2,y+18,1,6,ML);R(x+2,y+19,1,5,MD);}return;}
  if(id==='rake'){shaft(y,y+20);R(x-5,y+20,11,2,K);R(x-4,y+20,9,1,MD);for(let k=-5;k<=5;k+=2){R(x+k,y+22,1,3,K);if(!ghost)R(x+k,y+22,1,1,M);}return;}
  if(id==='hoe'){shaft(y,y+20);R(x-1,y+19,3,2,MD);R(x-4,y+21,9,4,K);R(x-3,y+21,7,3,M);if(!ghost){R(x-3,y+21,7,1,ML);R(x-3,y+23,7,1,MD);}return;}
  if(id==='sickle'){   /* a C-shaped blade, the open side down left, on a red handle */
    const SK=['....KKKKK....','..KKLLLLMKK..','.KLLKKKKKMMK.','KLMK.....KMMK','KMK.......KMK','KK........KMK','..........KMK','.........KMK.','........KDK..'],ox=x-9;
    SK.forEach((r,dy)=>[...r].forEach((ch,dx)=>{const col=ch==='K'?K:ch==='L'?(ghost||'#ffffff'):ch==='M'?M:ch==='D'?MD:null;if(col)R(ox+dx,y+dy,1,1,col);}));
    R(ox+7,y+9,4,11,K);R(ox+8,y+9,2,10,c('#d9483b'));if(!ghost){R(ox+8,y+9,1,10,'#e8506c');R(ox+8,y+12,2,1,'#b97a8c');R(ox+8,y+15,2,1,'#b97a8c');}return;}
  if(id==='can'){const B=c('#4b9bd6'),BL=c('#7fb2e8'),BD=c('#2f7590');
    R(x-2,y,5,1,K);R(x-3,y+1,1,3,K);R(x+3,y+1,1,3,K);
    R(x-5,y+4,10,9,K);R(x-4,y+5,8,7,B);if(!ghost){R(x-4,y+5,2,7,BL);R(x+2,y+5,2,7,BD);R(x-4,y+5,8,1,BL);}
    for(let k=0;k<4;k++)R(x+5+k,y+8-k,2,2,K);R(x+5,y+8,1,1,B);R(x+6,y+7,1,1,B);R(x+7,y+6,1,1,B);
    R(x+8,y+3,3,3,K);if(!ghost)R(x+9,y+4,1,1,MD);return;}
  if(id==='shears'){
    R(x-2,y,2,8,K);R(x+1,y,2,8,K);R(x-1,y+1,1,7,M);R(x+1,y+1,1,7,M);if(!ghost){R(x-1,y+1,1,3,ML);}R(x-2,y+8,5,2,K);R(x,y+8,1,1,MD);
    for(let k=0;k<6;k++){R(x-2-k,y+10+k,3,1,K);R(x+k,y+10+k,3,1,K);if(k>1){R(x-1-k,y+10+k,1,1,c('#d9483b'));R(x+1+k,y+10+k,1,1,c('#d9483b'));}}return;}
  if(id==='saw'){   /* side view: orange body with a top handle, the grey bar with its chain to the right */
    const O=c('#f2a03a'),OD=c('#cf7652');
    R(x-10,y,8,1,K);R(x-11,y+1,1,4,K);R(x-3,y+1,1,4,K);   /* the top handle */
    R(x-12,y+4,12,9,K);R(x-11,y+5,10,7,O);if(!ghost){R(x-11,y+5,10,1,'#dfa868');R(x-11,y+9,10,3,OD);R(x-9,y+6,3,2,'#3b2a22');}
    R(x-14,y+8,3,4,K);R(x-13,y+9,1,2,c('#6f9474'));   /* the rear handle */
    R(x,y+7,16,5,K);R(x+1,y+8,14,3,MD);if(!ghost){R(x+1,y+8,14,1,M);for(let k=1;k<15;k+=2)R(x+k,y+11,1,1,'#2a2430');}R(x+15,y+8,1,3,K);R(x+16,y+9,1,1,K);return;}
  if(id==='barrow'){   /* side view: green tub, wheel at the front (left), two handles and a leg at the back */
    const G=c('#4f9e43'),GL=c('#84bc52'),GD=c('#2f7a3a');
    R(x-14,y,24,1,K);for(let k=0;k<8;k++){const a=x-14+Math.round(k*.6),b=x+10-Math.round(k*.3);R(a,y+1+k,b-a,1,G);R(a,y+1+k,1,1,K);R(b-1,y+1+k,1,1,K);}
    R(x-13,y+9,22,1,K);if(!ghost){R(x-13,y+1,22,1,GL);R(x-12,y+2,2,6,GL);R(x+5,y+2,3,6,GD);}
    R(x+9,y+1,12,2,K);R(x+10,y+1,10,1,WD);R(x+5,y+9,2,6,K);R(x+3,y+14,5,1,K);
    for(let dy=-3;dy<=3;dy++){const w=Math.round(Math.sqrt(9.6-dy*dy));R(x-12-w,y+11+dy,2*w+1,1,K);}
    for(let dy=-2;dy<=2;dy++){const w=Math.round(Math.sqrt(5-dy*dy));R(x-12-w,y+11+dy,2*w+1,1,ghost||'#6f9474');}
    R(x-12,y+11,1,1,K);return;}
}
/* a small canvas of a tool for the card: 2 screen pixels per art pixel */
function bnToolCanvas(id){const big=id==='barrow'||id==='saw',c=document.createElement('canvas');c.width=big?36:16;c.height=big?20:28;const keep=X;X=c.getContext('2d');
  try{bnDrawTool(id,id==='saw'?15:big?18:8,big?2:1,null);}finally{X=keep;}c.style.width=c.width*2+'px';c.style.height=c.height*2+'px';c.setAttribute('aria-hidden','true');return pxCanvas(c);}

/* ---- the room ---- */
const BN_COL=[[30,0,182,80],[174,96,212,160],[0,0,22,96],[18,158,70,186],[138,176,164,190]];   /* board and bench, hay stack, ladder, wheelbarrow */
function barnBlocked(x,y){if(x<8||x>RW-8||y<WALL+10)return true;if(y>RH-3&&Math.abs(x-RW/2)>=12)return true;
  for(const [a,b,c,d] of BN_COL)if(x>a&&x<c&&y>b&&y<d)return true;return false;}
function enterBarn(){if(!BARN_ON)return;enterHouse();hroom=6;av.x=RW/2;av.y=RH-6;av.back=true;av.target={x:RW/2,y:RH-26};lastPres='';setPrompt(null);try{Sfx.door(.5);}catch(e){}}
function bnSpotOf(id){if(id==='barrow')return [BN_BAR.x+30,178];if(id==='saw')return [BN_BLOCK.x-20,BN_BLOCK.y+2];const i=BN_WALL.indexOf(id);return [BN_SLOT(i)+12,88];}
function bnAt(lx,ly){
  for(let i=0;i<BN_WALL.length;i++){const x=BN_SLOT(i)+12;if(Math.abs(lx-x)<11&&ly>4&&ly<84)return BN_WALL[i];}
  if(lx>BN_BAR.x-26&&lx<BN_BAR.x+24&&ly>154&&ly<190)return 'barrow';
  if(Math.abs(lx-BN_BLOCK.x)<18&&ly>BN_BLOCK.y-22&&ly<BN_BLOCK.y+6)return 'saw';return null;}
let bnNear=null,bnMsg=null;
const bnSay=t=>{bnMsg={t,until:performance.now()+2600};};   /* a line in the prompt bubble (the garden's tags don't show indoors) */
function barnPointer(lx,ly){
  if(ly>RH-14&&Math.abs(lx-RW/2)<14){av.target={x:RW/2,y:RH+4};return;}
  const id=bnAt(lx,ly);
  if(id){const [x,y]=bnSpotOf(id);av.target={x,y,onArrive:()=>{av.back=id!=='barrow'&&id!=='saw';if(id==='saw'&&!visiting&&toolOwn('saw'))sawCut();else openToolCard(id);}};return;}
  av.target={x:clamp(lx,9,RW-9),y:clamp(ly,WALL+30,RH-4)};
}
function barnUpdate(dt,t){
  if(av.y>RH+1){farmDoor=true;exitHouse();return;}
  bnNear=null;let bd=1e9;
  BN_WALL.concat(['barrow','saw']).forEach(id=>{const [x,y]=bnSpotOf(id),d=Math.hypot(av.x-x,av.y-y);if(d<20&&d<bd){bd=d;bnNear=id;}});
  houseNear=bnNear?(bnNear==='saw'&&!visiting&&toolOwn('saw')?{label:wallet().cut===today()?'Firewood tomorrow':'Cut firewood',act:sawCut}:{label:bnTool(bnNear).n,act:()=>openToolCard(bnNear)}):null;
  if(bnMsg&&performance.now()<bnMsg.until)setPrompt(bnMsg.t,'✓');else if(houseNear)setPrompt(houseNear.label,'E');else if(av.y>RH-24&&Math.abs(av.x-RW/2)<20)setPrompt('Go outside','↓');else setPrompt(null);
}
function renderBarn(t){
  const nt=skyState().night,inB=livePeers().filter(p=>p.scene==='house'&&p.hr===6);
  setTimeout(()=>placeTags(inB,(x,y)=>[(RX+x)*S,(RY+y)*S]),0);
  g.fillStyle='#1d1924';g.fillRect(0,0,W,H);roomOrigin();g.save();g.translate(RX,RY);
  R(-4,-4,RW+8,RH+8,'#2e2734');
  /* floor: wide boards, straw */
  R(0,WALL,RW,RH-WALL,'#a06c48');for(let y=WALL+8;y<RH;y+=9){R(0,y,RW,1,'#8a5a36');R(0,y+1,RW,1,'#c99b5c');}
  {const r=rng(606);for(let i=0;i<70;i++){const a=Math.floor(r()*RW),b=WALL+4+Math.floor(r()*(RH-WALL-8));R(a,b,2+Math.floor(r()*2),1,r()<.5?'#f2d16b':'#dab78c');}}
  /* back wall: dark planks, two beams, a window high up */
  R(0,0,RW,WALL,'#6b4430');for(let x=3;x<RW;x+=6)R(x,0,1,WALL,'#5a3420');R(0,0,RW,3,'#4a3830');R(0,WALL-3,RW,3,'#5a3420');
  R(186,8,18,14,'#3b2a22');R(187,9,16,12,mix('#9fc4ef','#221a42',nt));R(194,9,2,12,'#3b2a22');R(187,14,16,1,'#3b2a22');
  /* the shadow board */
  R(32,4,148,48,'#3b2a22');R(33,5,146,46,'#dab78c');for(let y=9;y<50;y+=5)for(let x=37;x<178;x+=5)R(x,y,1,1,'#c99b5c');
  BN_WALL.forEach((id,i)=>{const x=BN_SLOT(i)+12,small=id==='can'||id==='shears',y=small?16:9;
    R(x-1,y-3,2,2,'#6b4430');   /* the peg */
    if(bnHas(id))bnDrawTool(id,x,y,null);else bnDrawTool(id,x,y,'#b5aa93');});
  /* workbench in front of the board */
  R(30,54,152,4,'#3b2a22');R(31,54,150,3,'#c99b5c');R(31,54,150,1,'#dfa868');R(34,58,4,22,'#6b4430');R(174,58,4,22,'#6b4430');R(34,70,144,2,'#6b4430');
  R(152,50,8,4,'#6f9474');R(153,49,6,1,'#9f9ca2');R(48,51,10,3,'#f6ead2');R(49,50,8,1,'#fffdf7');   /* a vise, a note */
  /* ladder up to the loft, on the left */
  R(6,0,2,96,'#6b4430');R(16,0,2,96,'#6b4430');for(let y=6;y<96;y+=8)R(8,y,8,2,'#a06c48');
  /* hay, stacked on the right */
  const bale=(x,y)=>{R(x,y,18,12,'#3b2a22');R(x+1,y+1,16,10,'#f2d16b');R(x+1,y+1,16,1,'#f6ead2');R(x+5,y+1,1,10,'#c99b5c');R(x+12,y+1,1,10,'#c99b5c');R(x+2,y+5,14,1,'#dab78c');};
  bale(176,136);bale(193,136);bale(184,124);bale(193,112);bale(176,148);bale(193,148);
  /* the wheelbarrow on the floor, or its chalk outline and tag */
  if(bnHas('barrow'))bnDrawTool('barrow',BN_BAR.x,BN_BAR.y,null);else bnDrawTool('barrow',BN_BAR.x,BN_BAR.y,'#c99b5c');
  /* the chopping block with a log, the chainsaw on it or its outline and tag */
  {const {x,y}=BN_BLOCK,cut=!visiting&&wallet().cut===today();X.globalAlpha=.25;ell(x,y+1,11,2,'#1e3a1e');X.globalAlpha=1;
    R(x-10,y-8,20,9,'#3b2a22');R(x-9,y-7,18,7,'#8a5a36');ell(x,y-8,10,3,'#3b2a22');ell(x,y-8,9,2,'#dfa868');ell(x,y-8,5,1,'#cf9670');R(x,y-8,1,1,'#a06c48');
    if(!cut){R(x+12,y-6,12,6,'#3b2a22');R(x+13,y-5,10,4,'#8a5a36');R(x+22,y-5,2,4,'#dfa868');R(x+23,y-4,1,2,'#cf9670');}   /* today's log, waiting */
    else{for(const [a,b2] of [[x+12,y-4],[x+18,y-4],[x+15,y-8]]){R(a,b2,6,5,'#3b2a22');R(a+1,b2+1,4,3,'#dfa868');R(a+2,b2+2,2,1,'#cf9670');}}
    if(bnHas('saw'))bnDrawTool('saw',x-2,y-22,null);else bnDrawTool('saw',x-2,y-22,'#c99b5c');}
  /* the door: a gap of daylight at the bottom */
  R(RW/2-12,RH-2,24,6,mix('#b8e0a8','#2f5a4a',nt));R(RW/2-14,RH-3,2,7,'#3b2a22');R(RW/2+12,RH-3,2,7,'#3b2a22');
  const myLook=me().look,blink=(t%4)<.12,rn=av.run&&av.moving,fr=av.moving?(rn?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8)%4]):0,list=[];
  list.push({y:av.y,d:()=>drawAvatar(g,av.x,av.y-(rn&&fr===1?1:0),myLook,{pk:'me',pot:myPot(),frame:fr,back:av.back,blink,t,run:rn})});
  inB.forEach(p=>list.push({y:p.y,d:()=>drawAvatar(g,p.x,p.y,p.look,{pk:p.id,pot:p.pt,run:p.run&&p.moving,frame:p.moving?(p.run?[1,2][Math.floor(t*10)%2]:[1,0,2,0][Math.floor(t*8+p.x)%4]):0,back:p.back,blink:((t+p.x)%4)<.12,t})}));
  list.sort((a,b)=>a.y-b.y).forEach(o=>o.d());
  if(nt>0){g.globalCompositeOperation='multiply';g.globalAlpha=nt*.45;R(-4,-4,RW+8,RH+8,'#4a5296');g.globalCompositeOperation='source-over';g.globalAlpha=1;}
  g.restore();
}
/* a little paper price tag with a coin and the number */
function bnTag(x,y,p){const s=String(p),w=s.length*4+9,L=x-(w>>1);R(L,y,w,7,'#3b2a22');R(L+1,y+1,w-2,5,'#fffdf7');
  R(L+2,y+2,3,3,'#ffd23f');R(L+2,y+2,1,1,'#f6ead2');pxDigits(L+6,y+3,s);}

/* ---- the card: what a tool does, buy it ---- */
function openToolCard(id){const it=bnTool(id);if(!it)return;const mine=!visiting&&toolOwn(id),theirs=visiting&&bnHas(id),coins=wallet().n;
  /* one centred column (Sisi, 14 Dec 2026, "Fix"): the tool big, one short line, then the price button; nothing fades */
  vgM.querySelector('.vegp').classList.remove('wide');vgM.querySelector('#vegT').textContent=it.n;
  const box=vgM.querySelector('#vegL');box.textContent='';box.className='vegl bntool';
  const pic=document.createElement('div');pic.className='bnpic';const cv=bnToolCanvas(id);cv.style.width=cv.width*3+'px';cv.style.height=cv.height*3+'px';pic.append(cv);
  const lv=visiting?toolLv(id,true):toolLv(id);
  if(lv>=1){const st=document.createElement('span');st.className='bnlv';st.setAttribute('aria-label','Level '+lv);for(let k=1;k<=3;k++){const i=document.createElement('i');if(k<=lv)i.className='on';st.appendChild(i);}pic.appendChild(st);}
  box.append(pic,pgEl('p','bnfx',lv>=3?it.f3:lv===2?it.f2:it.fx));
  if(mine&&lv<3){const [mx,wd]=BN_UP[lv-1],cost=it.p*mx,wood=(vgMine().b.wood||0),b=document.createElement('button');b.type='button';b.className='vgall bnbuy bnup';b.dataset.k=id+'-up';
    b.disabled=coins<cost||wood<wd;b.setAttribute('aria-label','Upgrade to level '+(lv+1)+' for '+cost+' coins and '+wd+' firewood');
    const ci=document.createElement('i');ci.className='ci';const ws=vegSticker('wood',VEG_STK.wood?1:2);ws.className='bnw';
    b.append(pgEl('span','bnlvw','Level '+(lv+1)),ci,pgEl('span','vn',String(cost)),ws,pgEl('span','vn',String(wd)));
    b.onclick=()=>{toolUp(id);};box.append(pgEl('p','bnfx bnnext',lv===1?it.f2:it.f3),b);}
  if(!mine&&!visiting){const b=document.createElement('button');b.type='button';b.className='vgall bnbuy';b.dataset.k=id;b.disabled=coins<it.p;
    b.setAttribute('aria-label','Buy the '+it.n.toLowerCase()+' for '+it.p+' coins');const ci=document.createElement('i');ci.className='ci';b.append(ci,pgEl('span','vn',String(it.p)));
    b.onclick=()=>{toolBuy(id);};box.appendChild(b);}
  {const [mx,wd]=BN_UP[Math.min(1,Math.max(0,toolLv(id)-1))]||[0,0];vgM.querySelector('#vegN').textContent=mine?(toolLv(id)>=3?'Top level.':coins<it.p*mx?(it.p*mx-coins)+' more coins':(vgMine().b.wood||0)<wd?(wd-(vgMine().b.wood||0))+' more firewood':''):visiting?(theirs?'Theirs.':'They don\u2019t have this one yet.'):coins<it.p?(it.p-coins)+' more coins':'';}
  vgM.classList.add('show');}
function toolUp(id){const it=bnTool(id),w=wallet(),m=vgMine(),lv=toolLv(id);if(!it||visiting||lv<1||lv>=3)return false;const [mx,wd]=BN_UP[lv-1];
  if(w.n<it.p*mx||(m.b.wood||0)<wd)return false;w.n-=it.p*mx;m.b.wood-=wd;if(!m.b.wood)delete m.b.wood;vgSave();w.own.push(id+(lv===1?'b':'c'));saveWallet();
  vgClose();upWow('LEVEL '+(lv+1)+'!',bnToolCanvas(id),(lv===1?it.f2:it.f3));return true;}
function toolBuy(id){const it=bnTool(id),w=wallet();if(!it||visiting||owns(id)||w.n<it.p)return false;
  w.n-=it.p;w.own.push(id);saveWallet();vgClose();upWow('NEW TOOL!',bnToolCanvas(id),'The '+it.n.toLowerCase()+' is yours!');
  const [x]=bnSpotOf(id);for(let k=0;k<8;k++)spawn({kind:'spark',x:x+(Math.random()*16-8),y:24+Math.random()*10,vy:-12,life:.6});return true;}

/* ---- the chainsaw: 3 logs of firewood a day into the crate ---- */
function sawCut(){const w=wallet();if(visiting||!toolOwn('saw'))return;const {x,y}=BN_BLOCK;
  if(w.cut===today()){bnSay('Firewood tomorrow');return;}
  const nl=[0,3,5,7][toolLv('saw')];w.cut=today();saveWallet();const m=vgMine();m.b.wood=(m.b.wood||0)+nl;vgSave();
  for(let k=0;k<12;k++)spawn({kind:'spark',x:x+12+Math.random()*12,y:y-6-Math.random()*6,vy:-10-Math.random()*10,life:.4});try{Sfx.sizzle&&Sfx.sizzle(.8);Sfx.plop();}catch(e){}buzz('double');
  bnSay('+'+nl+' Firewood. It sells from the crate');}
/* ---- the shovel's dig spot: once a day a little mound with a cross turns up in the meadow (the same spot all day) ---- */
function digSpot(){if(!toolOwn('shovel')||visiting)return null;const w=wallet();if(w.dug===today())return null;
  if(digSpot.c&&digSpot.c.d===today())return digSpot.c.p;
  let h=0;const s=today()+(myId||'me');for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))>>>0;
  let p=null;for(let k=0;k<40&&!p;k++){const x=FL_ZONE.x0+((h>>>(k%16))+k*37)%(FL_ZONE.x1-FL_ZONE.x0),y=FL_ZONE.y0+((h>>>((k+5)%16))+k*23)%(FL_ZONE.y1-FL_ZONE.y0);
    if(!blocked(x,y)&&!blocked(x-8,y)&&!blocked(x+8,y)&&!isWater(x,y)&&Math.hypot((x-FOUNT.x)/40,(y-FOUNT.y)/20)>1&&!flHere().p.some(q=>Math.hypot(q.x-x,q.y-y)<14))p=[x,y];}
  digSpot.c={d:today(),p};return p;}
function digItems(t){const p=digSpot();if(!p)return [];const [x,y]=p;
  return [{y,d:()=>{X.globalAlpha=.25;ell(x,y+1,7,2,'#1e3a1e');X.globalAlpha=1;ell(x,y-1,7,3,'#8a5a36');ell(x,y-2,6,2,'#a06c48');R(x-3,y-3,2,1,'#c99b5c');
    const b=Math.floor(t*2)%2;R(x-2,y-2-b,1,1,'#3b2a22');R(x+1,y-2-b,1,1,'#3b2a22');R(x-1,y-1-b,2,1,'#3b2a22');R(x-2,y-b,1,1,'#3b2a22');R(x+1,y-b,1,1,'#3b2a22');}}];}
function digTap(lx,ly){const p=digSpot();if(!p||scene!=='garden')return false;const [x,y]=p;if(Math.abs(lx-x)>10||ly<y-12||ly>y+5)return false;
  gGo(x+(av.x<x?-9:9),y+2,()=>{av.dir=av.x<x?1:-1;digUp(x,y);});return true;}
function digUp(x,y){const w=wallet();if(w.dug===today())return;w.dug=today();
  const r=Math.random(),coins=r<.2?0:(3+Math.floor(Math.random()*10))*Math.max(1,toolLv('shovel'));
  if(coins)earnCoins(coins,x,y-6);else{const m=lwMine&&lwMine();if(m){m.fs=Math.min(20,(m.fs||0)+1);lwSave(true);}}
  saveWallet();for(let k=0;k<10;k++)spawn({kind:'puff',x:x+(Math.random()*12-6),y:y-2,vy:-8-Math.random()*6,life:.5});try{Sfx.plop();}catch(e){}
  vgSayAt(x,y-14,coins?'+'+coins+' coins in the ground':'A seed! Your next sowing is free');digSpot.c=null;}

/* ---- the wheelbarrow: "+ Add" -> "Sell vegetables" ---- */
{const a=document.getElementById('addM');if(a){const btns=a.querySelector('.dbtns'),b=document.createElement('button');b.className='btn dark';b.id='aSell';b.type='button';b.textContent='Sell vegetables';b.hidden=true;
  const cancel=document.getElementById('aCancel');btns.insertBefore(b,cancel);b.onclick=()=>{a.classList.remove('show');openVegCrate();};
  new MutationObserver(()=>{if(a.classList.contains('show'))b.hidden=!toolOwn('barrow');}).observe(a,{attributes:true,attributeFilter:['class']});}}

/* tests */
window.__barnOn=BARN_ON;
window.__barn=()=>({room:scene==='house'&&hroom===6,own:BN_TOOLS.filter(t=>owns(t.id)).map(t=>t.id),card:vgM.classList.contains('show')?vgM.querySelector('#vegT').textContent:'',dig:digSpot()});
window.__barnSpot=id=>{const [x,y]=bnSpotOf(id);return [(RX+x)*S,(RY+y-40)*S];};
window.__barnEnter=()=>{if(scene!=='garden')goScene('garden');enterBarn();};
window.__toolCard=id=>{openToolCard(id);const b=document.querySelector('#vegL [data-k='+id+']');return b?!!b.disabled:null;};
window.__toolGive=id=>{const w=wallet();if(!w.own.includes(id))w.own.push(id);saveWallet();};
window.__barnLeave=()=>{vgClose();av.y=RH+3;};
window.__sawCut=()=>{sawCut();return vgMine().b.wood||0;};
