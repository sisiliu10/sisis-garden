/* ---------- the travelling animals at the garden gate (Sisi, 30 Dec 2026: "wie ist es wenn man schon 2 Wochen spielt", none of the residents,
   "was man auch alleine machen kann"; her yes to the picture: "Ja, einbauen") ----------
   From garden level 2 (GV_LV) a small traveller stands by the gate and would like one trifle from your garden (a bubble with its picture).
   Never a must: whoever isn't helped is still there tomorrow, nothing is lost. The thanks is a postcard and a line about the journey; one a day.
   Four cards = the journey is complete, and a keepsake for the garden comes with the last one; it can't be bought. Five animals, twenty cards (GV_ORD),
   the first keepsake after eight visits. After that they still pass by and pay twice the price.
   Beside the animal stands a post with a card pinned on it (from the first card on): a tap opens the travel book, a tap on a keepsake too.
   Post and keepsakes stand in GP_SPOT (10-places.js): they find a free place themselves and move like the garden's own things.
   All of it is one number in the veg row: tv {d day of the last thanks, n how many}; public, so visitors see the keepsakes. No room for the
   animal's place in a full garden: it waits on the path (gvAt).
   Pictures: 10-gate-art.js from tools/gate_sprites.py. Tests: window.__gate, __gateSet, __gateSpot. ---------- */
const GV_LV=2;
/* whose visit is the n-th: never the same twice in a row; the order may only grow at the end */
const GV_ORD=[0,1,0,2,1,0,3,0,1,2,4,1,3,2,4,3,2,4,3,4];
/* w: what it likes; h: hello, s: about the journey, x: where to next, one per visit; k: the keepsake (its picture, its name) */
const GV=[
  {k:'fox',n:'Fox',w:['bread','carrot','berry','egg','corn','straw'],keep:'lh',kn:'A little lighthouse',
    h:['Hello! I am walking to the sea. Which way is the sea?','Me again. My paws are cold and my nose is happy.','Shh. I am still listening to something very big.','Hello, you. I came the long way round, on purpose.'],
    s:['I followed the river until it stopped being a river.','I slid down on my tail. Twice. The second time was on purpose.','A whale said good night. It took her until morning.','In the storm the light went round and round, like someone looking for me.'],
    x:['Next I want to see snow.','Next I want to meet someone bigger than a mountain.','Next I want to find out who lights the lighthouse.','It was a fox. So I brought you a small one.']},
  {k:'tort',n:'Tortoise',w:['lettuce','straw','cabbage','tomato','berry','pea'],keep:'wm',kn:'A little windmill',
    h:['Good morning. I left home in spring. I also brought it.','I hurried. Could you tell?','Forgive the sand. It is mostly in the kitchen.','There you are. I thought of your garden at every corner.'],
    s:['I walked through the tulips for three weeks. That was one field.','A boat overtook me. We waved. It took all afternoon.','A cactus is just a very shy tree.','Three windmills, and all of them waved first.'],
    x:['Next I would like to cross a bridge.','Next I would like to be somewhere dry.','Next I would like to feel some wind.','One of them was small enough to carry. It is yours.']},
  {k:'mouse',n:'Mouse',w:['corn','bread','pea','berry','muffin','radish'],keep:'clk',kn:'A little clock',
    h:['Hello! Down here. No, further down.','I had a ticket this time! It was bigger than me.','I have to whisper. I got used to it.','Is it late? I know exactly how late it is now!'],
    s:['A whole town with its lights on, and nobody was afraid of the dark.','I sat by the window. The mountains were in a hurry.','I read one page. I had to walk along every line.','I live next to the big hand now. At noon we go up together.'],
    x:['Next I want to go very fast.','Next I want to go somewhere very quiet.','Next I want to know what time it is.','This one is my size. It fits your garden, too.']},
  {k:'badger',n:'Badger',w:['potato','beet','bread','cornb','carrot','egg'],keep:'cry',kn:'A few crystals',
    h:['Evening. Or morning. I have been underground.','Your grass is very bright. I like it.','I brought a scarf. Then I wore the scarf.','Good to see you. Good to see anything, actually.'],
    s:['I dug for a week, and at the end somebody had left the lights on.','I counted the stars. One of them left while I was counting.','The sky was dancing. I pretended not to look, so it would go on.','Mushrooms as tall as houses. I rowed very quietly.'],
    x:['Next I want to sleep outside.','Next I want to see the sky do something.','Next I want to go back under the ground.','I kept these for you. They glow when it gets dark.']},
  {k:'frog',n:'Frog',w:['tomato','berry','aubergine','lettuce','straw','carrotc'],keep:'par',kn:'A sun umbrella',
    h:['Lovely weather! Is it going to rain?','I am a little wet. It is wonderful.','Look at my umbrella. It has seen things.','Is this the garden with the good vegetables? I knew it.'],
    s:['It rained for nine days. I have never had such a nice holiday.','A whole river fell down, and it laughed all the way.','I looked for the end of the rainbow. A frog was already sitting there.','So much sun! I sat in the shade and thought of you.'],
    x:['Next I want to see where the rain goes.','Next I want to see what comes after the rain.','Next I want to try the sun. Just once.','I like the rain better. So this is for you.']}];
/* how it asks for it */
const GV_ASK={radish:'a radish',lettuce:'a lettuce',potato:'a potato',tomato:'a tomato',carrot:'a carrot',cabbage:'a cabbage',straw:'a strawberry',beet:'a beetroot',pea:'some peas',corn:'a corn cob',aubergine:'an aubergine',
  berry:'a few berries',egg:'an egg',bread:'a potato bread',muffin:'a berry muffin',cornb:'a corn bread',carrotc:'a carrot cake'};

/* ---------- the state ---------- */
function gvClean(o){o=o&&typeof o==='object'?o:{};const n=v=>Math.max(0,Math.min(1e6,Math.floor(+v||0)));return {d:n(o.d),n:n(o.n)};}
const gvRow=()=>{const m=vgHere();return m.tv||(m.tv=gvClean(null));};
const gvCards=(a,r=gvRow())=>GV_ORD.slice(0,r.n).filter(q=>q===a).length;
const gvOpen=()=>scene==='garden'&&!visiting&&!frOn()&&(vgLevel()>=GV_LV||gvRow().n>0);
const gvWho=()=>{const n=gvRow().n;return n<GV_ORD.length?GV_ORD[n]:n%GV.length;};
const gvHere=()=>gvOpen()&&gvRow().d!==dyDay();   /* somebody stands at the gate */
/* only what you can get yourself today */
function gvCan(k){const v=vegBy(k),i=BH_REC.findIndex(d=>d.k===k);if(!v)return false;if(k==='berry')return true;if(k==='egg')return petsOut().includes('hen')||vgMine().b.egg>0;
  if(i>=0)return bhBuilt()&&bhKnows(bhHere(),i);return (v.lv||1)<=vgLevel()&&v.ms<=4*3600e3;}
function gvWish(){const L=GV[gvWho()].w.filter(gvCan);return L.length?L[hsHash('gate'+dyDay()+(myId||'me'))%L.length]:'radish';}
const gvHave=k=>(vgCrateB()[k]||0)>0;

/* ---------- where they stand ---------- */
const GV_POST=20;   /* the post, right of the animal */
Object.assign(GP_SPOT.gpost,{on:gvOpen,hits:(x,y)=>{const o=GP_SPOT.gpost,q=o.x+Math.round(gvW.o);if(gvHere()&&x>q-17&&x<q+16&&y>o.y-64&&y<o.y+4){gvW.hold=performance.now()+3000;return true;}return gvRow().n>0&&x>o.x+GV_POST-9&&x<o.x+GV_POST+9&&y>o.y-26&&y<o.y+4;},
  bl:(x,y)=>{const o=GP_SPOT.gpost;return y>o.y-4&&y<o.y+2&&(gvHere()&&!gvW.look&&Math.abs(x-o.x-gvW.o)<9||gvRow().n>0&&Math.abs(x-o.x-GV_POST)<4);}});
GV.forEach((G,i)=>{GP_SPOT['g'+G.keep].on=()=>gvCards(i)>3;});
/* no free place for it: it waits on the path, and is in nobody's way there */
function gvAt(){const o=GP_SPOT.gpost;return o.hid?[Math.round(CW/2),444,true]:[o.x,o.y,false];}
/* it strolls to and fro (Sisi, 30 Dec 2026: "Die Fuchs Figur soll so hin und herlaufen"), each at its own pace: v px a second, w how long it rests; the frog
   hops. It stops and looks at you when you are near, when your finger is on it and while the paper is open. Left of its place, so the post stays free. */
const GV_GO={fox:{v:15,w:[1.4,3]},tort:{v:5,w:[2,4]},mouse:{v:23,w:[.7,2.2]},badger:{v:9,w:[2,4]},frog:{v:26,w:[1,2.6],hop:1}},GV_WAY=28,GV_NEAR=42;
const gvW={o:0,to:0,wait:1.5,dir:1,d:0,hold:0,at:0,on:false,look:false,u:0};
function gvXY(){const [x,y,path]=gvAt();return [x+Math.round(gvW.o),y,path];}
/* how far it can go that way before something stands there */
function gvFar(x,y,to){let o=gvW.o;const q=Math.sign(to-o);gvW.look=true;while(q&&(to-o)*q>0&&!blocked(x+o+q*9,y))o+=q;gvW.look=false;return (to-o)*q<=0?to:o;}
function gvWalk(){const n=performance.now(),dt=Math.min(.05,(n-gvW.at)/1000);gvW.at=n;gvW.on=false;if(!gvHere()||scene!=='garden')return;
  const [x,y]=gvXY(),G=GV_GO[GV[gvWho()].k],still=gvM.classList.contains('show')||n<gvW.hold,near=Math.hypot(av.x-x,(av.y-y)*1.3)<GV_NEAR;
  if(G.hop&&gvW.u>0&&gvW.u<.45);   /* a hop is always finished */
  else if(still||near){if(av.x!==x)gvW.dir=av.x<x?-1:1;gvW.to=gvW.o;gvW.d=gvW.u=0;gvW.wait=Math.max(gvW.wait,1);return;}
  if(gvW.to===gvW.o){gvW.d=gvW.u=0;if((gvW.wait-=dt)>0)return;const b=gvAt()[0];gvW.to=Math.round(gvFar(b,y,gvW.o<-GV_WAY/2?-Math.random()*8:-GV_WAY+Math.random()*8));
    gvW.wait=G.w[0]+Math.random()*(G.w[1]-G.w[0]);if(Math.abs(gvW.to-gvW.o)<4){gvW.to=gvW.o;return;}gvW.dir=gvW.to<gvW.o?-1:1;}
  if(G.hop){gvW.u=(gvW.u+dt)%.95;if(gvW.u>.45)return;}
  const st=Math.min(G.v*dt,Math.abs(gvW.to-gvW.o));gvW.o+=st*gvW.dir;gvW.d+=st;if(Math.abs(gvW.to-gvW.o)<.01)gvW.o=gvW.to;gvW.on=true;}

/* ---------- the pictures ---------- */
const gvCv={};
function gvPic(k,blink,sil){const id=k+(blink?1:0)+(sil||'');if(gvCv[id])return gvCv[id];const a=GV_ART[k],c=gvCv[id]=document.createElement('canvas');c.width=a[0].length;c.height=a.length;const x=c.getContext('2d');
  a.forEach((r,j)=>[...r].forEach((q,i)=>{if(q==='.')return;x.fillStyle=sil||(q==='E'?(blink&&a[j+1]&&a[j+1][i]==='E'?GV_PAL[a[j][i-1]]:'#2a2430'):GV_PAL[q]);x.fillRect(i,j,1,1);}));return c;}
/* a step: the standing picture with its two feet lifted in turn, the body a pixel up between them. GV_LEG = first row of the feet, left foot from/to, right foot from/to */
const GV_LEG={fox:[30,8,12,14,18],tort:[28,5,12,17,25],mouse:[27,6,10,11,15],badger:[24,3,8,9,15]};
function gvStep(k,f,blink){const L=GV_LEG[k];if(!L)return gvPic(k,blink);const id=k+'s'+f+(blink?1:0);if(gvCv[id])return gvCv[id];const p=gvPic(k,blink),w=p.width,h=p.height,c=gvCv[id]=ctCanvas(w,h),x=c.getContext('2d'),[y,a,b,d,e]=L,up=f%2;
  [[a,b,f===0?1:f===2?-1:0],[d,e,f===2?1:f===0?-1:0]].forEach(([i,j,q])=>x.drawImage(p,i,y-2,j-i+1,h-y+2,i+q,y-2-(q>0?2:0),j-i+1,h-y+2));
  x.drawImage(p,0,0,w,y,0,-up,w,y);[[0,a],[b+1,d],[e+1,w]].forEach(([i,j])=>{if(j>i)x.drawImage(p,i,y,j-i,h-y,i,y-up,j-i,h-y);});return c;}
const gvPut=(k,x,y,blink,dir,f)=>{const c=f===undefined?gvPic(k,blink):gvStep(k,f,blink),l=Math.round(x-c.width/2),t=Math.round(y)-c.height+1;if(dir<0){X.save();X.translate(2*l+c.width,0);X.scale(-1,1);X.drawImage(c,l,t);X.restore();}else X.drawImage(c,l,t);};
const gvEl=(k,z,sil)=>{const p=gvPic(k,false,sil),c=document.createElement('canvas');c.width=p.width;c.height=p.height;c.getContext('2d').drawImage(p,0,0);c.style.cssText=`width:${p.width*z}px;height:${p.height*z}px`;return c;};
const gvShade=(x,y,w)=>{X.globalAlpha=.25;ell(x,y,w,2,'#1e3a1e');X.globalAlpha=1;};
/* the windmill's sails turn slowly, in six steps of a quarter turn */
const gvSails=(f,x,y)=>ctSpr('gvsail'+f,31,31,15,15,()=>ctIt(0,0,()=>{for(let q=0;q<4;q++){const a=q*Math.PI/2+f*Math.PI/12,c=Math.cos(a),s=Math.sin(a);
  for(let r=4;r<13;r+=.5)for(let w=1;w<3.6;w+=.5)R(Math.round(c*r-s*w),Math.round(s*r+c*w),1,1,w>2.6?'#d9c4a3':'#fffdf7');for(let r=0;r<13.5;r+=.5)R(Math.round(c*r),Math.round(s*r),1,1,'#8a5a36');}R(-1,-1,3,3,'#d9483b');}))(x,y);
function gvPostDraw(x,y){gvShade(x,y+1,6);ctSpr('gvpost',22,30,11,27,()=>ctIt(0,-12,()=>{R(-1,-14,3,15,'#8a5a36');R(-1,-14,1,15,'#bc966c');R(-8,-24,17,13,'#a06c48');R(-8,-24,17,1,'#c99b5c');R(-8,-18,17,1,'#8a5a36');
  R(-6,-23,13,9,'#fffdf7');R(-5,-22,7,7,'#9fc4ef');R(-5,-18,7,3,'#4f9e43');R(-2,-21,2,2,'#ffd23f');R(4,-22,2,2,'#e8506c');R(3,-18,3,1,'#caa476');R(3,-16,3,1,'#caa476');R(0,-24,1,2,'#d9483b');}))(x,y);}
function gvKeepDraw(k,o,t){const {x,y}=o,dark=skyState().night>.18;gvShade(x,y+1,o.f[2]);sqDraw('gp'+o.id,x,y,40,48,()=>{gvPut(k,x,y);if(k==='wm')gvSails(Math.floor(t*2.5)%6,x,y-24);});
  if(dark){if(k==='lh')nightLight(x,y-33,16);if(k==='cry')nightLight(x,y-12,18);if(k==='clk')nightLight(x,y-24,9);}}
let gvGo=null;   /* it says goodbye and hops off: {k,x,y,t} */
function gvItems(t){const L=[];if(scene!=='garden')return L;
  GV.forEach(G=>{const id='g'+G.keep,o=GP_SPOT[id];if(!o.hid&&o.on())L.push({y:o.y,d:()=>gvKeepDraw(G.keep,o,t)});});
  if(!gvOpen())return L;const [x0,y,path]=gvAt(),[x]=gvXY(),k=GV[gvWho()].k;
  if(!path&&gvRow().n>0)L.push({y,d:()=>gvPostDraw(x0+GV_POST,y)});
  if(gvHere()){const m=t%6,go=gvW.on,hop=GV_GO[k].hop,up=go?(hop?Math.round(Math.sin(gvW.u/.45*Math.PI)*6):0):m<.5?Math.round(Math.sin(m/.5*Math.PI)*2):0,w=gvWish(),h=GV_ART[k].length;   /* a little hop now and then */
    L.push({y,d:()=>{gvShade(x,y+1,10);sqDraw('gvis',x,y,44,40,()=>gvPut(k,x,y-up,t%3.7<.13,gvW.dir,go&&!hop?Math.floor(gvW.d/3)%4:undefined));}});
    if(!gvM.classList.contains('show'))L.push({y:9995,d:()=>sqDraw('gvbub',x,y-h-4,40,34,()=>{const top=y-h-33;smBox(x-15,top,30,26,x);bhStk(w,x-12,top+1);})});}
  if(gvGo){const u=(performance.now()-gvGo.t)/1000,q=clamp((u-.3)/1.7,0,1);if(u>2)gvGo=null;
    else L.push({y:gvGo.y+1,d:()=>{const X0=Math.round(gvGo.x+(CW/2-gvGo.x)*q),Y0=Math.round(gvGo.y-34*q*q);gvShade(X0,Y0+1,9);gvPut(gvGo.k,X0,Y0-Math.round(Math.abs(Math.sin(u*8))*5),false,gvGo.x>CW/2?-1:1);}});}
  return L;}
function gvTap(lx,ly){if(moving||scene!=='garden'||peerAt(lx,ly))return false;
  const kp=GV.findIndex(G=>{const o=GP_SPOT['g'+G.keep];return o.on()&&gpHits('g'+G.keep,lx,ly);});
  if(kp>=0){const o=GP_SPOT['g'+GV[kp].keep];av.run=false;sqHit('gp'+o.id,.6);buzz('tap');gGo(...gvSide(o.x,o.y,o.f[2]+6),()=>{av.back=av.y>o.y;gvBook(kp);});return true;}
  if(!gvOpen())return false;const [x0,y,path]=gvAt(),[x]=gvXY(),an=gvHere()&&Math.abs(lx-x)<17&&ly>y-66&&ly<y+4;
  if(!an&&(path||!gpHits('gpost',lx,ly)))return false;
  av.run=false;buzz('tap');if(an){gvW.hold=performance.now()+6000;sqHit('gvis',.7);gGo(...gvSide(x,y,17),()=>{av.back=false;av.dir=av.x<x?1:-1;gvHello();});}
  else gGo(...gvSide(x0+GV_POST,y,11),()=>{av.back=av.y>y;gvBook();});return true;}
const gvSide=(x,y,w)=>[[-w,1],[0,9],[w,1],[0,-9]].map(([a,b])=>[x+a,y+b]).find(p=>!blocked(...p))||[x,y+9];

/* ---------- the paper: hello, the wish, the card ---------- */
const gvM=document.createElement('div');gvM.className='modal';gvM.id='gvM';document.body.appendChild(gvM);
const gvClose=()=>gvM.classList.remove('show');
const gvCard=(a,i,z)=>{const e=pgEl('span','gvc');e.style.cssText=`width:${58*z}px;height:${38*z}px;background:url(${GV_SHEET}) ${-58*z*i}px ${-38*z*a}px/${232*z}px ${190*z}px`;e.setAttribute('role','img');e.setAttribute('aria-label','Postcard '+(i+1)+' from '+GV[a].n);return e;};
const gvBtn=(txt,fn,ic)=>{const b=pgEl('button','gvb');b.type='button';if(ic)b.append(ic);b.append(pgEl('span','',txt));b.onclick=fn;return b;};
/* the traveller stands big behind the paper's edge */
function gvPaper(a,...els){const w=pgEl('div','gvw'),p=pgEl('div','panel gvp'),an=gvEl(GV[a].k,4);an.classList.add('gva');w.style.setProperty('--ah',gvPic(GV[a].k).height*4-4+'px');p.setAttribute('role','dialog');p.setAttribute('aria-label',GV[a].n);p.append(...els);w.append(an,p);gvM.replaceChildren(w);gvM.classList.add('show');mxFit(gvM);return w;}
function gvHello(){if(!gvHere())return;const a=gvWho(),G=GV[a],k=gvWish(),c=gvCards(a),done=gvRow().n>=GV_ORD.length;try{Sfx.paper(1);}catch(e){}
  const has=gvHave(k),ask=pgEl('p','gvq','Would you have '+GV_ASK[k]+' for me?');
  gvPaper(a,pgEl('p','',done?'Hello, old friend. I am only passing through.':G.h[c]),ask,has?gvBtn('Here you are!',gvGive,vegSticker(k)):pgEl('p','gvs','There is no hurry. I like it here.'));}
function gvGive(){const k=gvWish();if(!gvHere()||!gvHave(k))return;const r=gvRow(),a=gvWho(),c=gvCards(a),done=r.n>=GV_ORD.length;
  vgTake(k,1);r.d=dyDay();r.n++;vgSave();gpLook=0;buzz('win');try{Sfx.yay();}catch(e){}
  const [x,y]=gvXY(),pay=done?vegBy(k).sell*2:0,G=GV[a];gvLeave={k:G.k,x,y,a,keep:!done&&c===3,pay};
  if(done){gvPaper(a,pgEl('p','','Thank you! The world is big, and this is the nicest gate in it.'),gvBtn('Safe travels!',gvClose));return;}
  const card=gvCard(a,c,4);card.classList.add('gvnew');gvPaper(a,card,pgEl('p','',G.s[c]),pgEl('p','',G.x[c]),gvBtn('Safe travels!',gvClose));}
let gvLeave=null;   /* helped, its paper still open: when it closes, it goes */
function gvTick(){gvWalk();if(!gvLeave||gvM.classList.contains('show'))return;const q=gvLeave;gvLeave=null;if(scene!=='garden'||visiting)return;
  gvGo={k:q.k,x:q.x,y:q.y,t:performance.now()};for(let i=0;i<5;i++)spawn({kind:'heart',x:q.x+(Math.random()*12-6),y:q.y-26,vx:Math.random()*16-8,vy:-14-Math.random()*8,life:1.2});
  if(q.pay)earnCoins(q.pay,q.x,q.y-34);
  if(q.keep){const G=GV[q.a];gpTick();setTimeout(()=>{upWow('A PRESENT!',gvPic(G.keep,false,'')&&gvBig(G.keep),G.kn+' from '+G.n);if(scene==='garden'&&!visiting&&!GP_SPOT['g'+G.keep].hid)ownAt={id:'g'+G.keep,t0:performance.now(),seen:0};},1500);}}
const gvBig=k=>{const c=gvEl(k,1);c.style.cssText='';if(k==='wm'){const d=ctCanvas(31,42);ctOn(d,15,40,()=>{gvPut('wm',0,0);gvSails(1,0,-24);});return d;}return c;};

/* ---------- the travel book: a page per animal, its cards along the way, the keepsake at the end ---------- */
function gvBook(a){const r=gvRow();if(a===undefined)a=r.n?GV_ORD[Math.min(r.n,GV_ORD.length)-1]:0;const G=GV[a],c=gvCards(a),z=innerWidth>=700&&innerHeight>=820?3:2,had=gvM.classList.contains('show');
  const p=pgEl('div','panel gvk'),st=pgEl('div','gvst'),W=Math.min(z*159,innerWidth-78),cw=58*z+2*z*2,ch=38*z+2*z*2,step=Math.round(ch*.94),kw=gvPic(G.keep).width*z,kh=gvPic(G.keep).height*z,H=ch+3*step+Math.round(kh*.62);
  p.setAttribute('role','dialog');p.setAttribute('aria-label',G.n+"'s journey");st.style.cssText=`width:${W}px;height:${H}px`;
  const at=i=>i<4?[i%2?W-cw:0,i*step]:[Math.round((cw-kw)/2),H-kh],mid=i=>{const [x,y]=at(i);return i<4?[x+cw/2,y+ch/2]:[x+kw/2,y+kh*.6];};
  const rt=document.createElement('canvas');rt.width=Math.ceil(W/z);rt.height=Math.ceil(H/z);rt.className='gvr';rt.style.cssText=`width:${rt.width*z}px;height:${rt.height*z}px`;const g2=rt.getContext('2d');let L=0;
  for(let i=0;i<4;i++){const [x0,y0]=mid(i),[x1,y1]=mid(i+1);let q=[x0,y0];for(let u=0;u<=1;u+=.01){const e=u*u*(3-2*u),n=[x0+(x1-x0)*u,y0+(y1-y0)*e];L+=Math.hypot(n[0]-q[0],n[1]-q[1]);q=n;if(L>=6*z){L=0;g2.fillStyle=i<c-1||c>3?'#d9483b':'#c99b5c';g2.fillRect(Math.round(n[0]/z)-1,Math.round(n[1]/z)-1,2,2);}}}
  st.append(rt);
  for(let i=0;i<4;i++){const b=pgEl('button','gvs1'+(i<c?'':' no')),[x,y]=at(i);b.type='button';b.style.cssText=`left:${x}px;top:${y}px;width:${cw}px;height:${ch}px;--z:${z}px`;
    if(i<c){b.append(gvCard(a,i,z));b.onclick=()=>{try{Sfx.paper(1);}catch(e){}gvPaper(a,gvCard(a,i,4),pgEl('p','',G.s[i]),pgEl('p','',G.x[i]),gvBtn('Travel book',()=>gvBook(a)));};}else{b.disabled=true;b.textContent='?';b.setAttribute('aria-label','No postcard yet');}st.append(b);}
  const kp=gvEl(G.keep,z,c>3?'':'#c99b5c'),[kx,ky]=at(4);kp.style.left=kx+'px';kp.style.top=ky+'px';kp.className='gvkp';st.append(kp);
  const tabs=pgEl('div','gvt');GV.forEach((Q,i)=>{const n=gvCards(i),b=pgEl('button',i===a?'on':'');b.type='button';b.disabled=!n&&i!==a;b.setAttribute('aria-label',n||i===a?Q.n:'Someone you have not met yet');b.append(gvEl(Q.k,z===3?3:innerWidth<350?1:2,n?'':'#c99b5c'));b.onclick=()=>{try{Sfx.click();}catch(e){}gvBook(i);};tabs.append(b);});
  p.append(pgEl('h2','',G.n+"'s journey"),st,tabs);gvM.replaceChildren(p);gvM.classList.add('show');mxFit(gvM);if(!had)try{Sfx.paper(1);}catch(e){}}

/* tests */
window.__gate=()=>{const [x,y,path]=gvXY();return {go:gvW.on,dir:gvW.dir,on:gvOpen(),here:gvHere(),who:GV[gvWho()].k,wish:gvWish(),n:gvRow().n,cards:GV.map((_,i)=>gvCards(i)),at:[x,y],path,open:gvM.classList.contains('show'),keeps:Object.fromEntries(GV.map(G=>[G.keep,GP_SPOT['g'+G.keep]]).filter(([,o])=>o.on()).map(([k,o])=>[k,{x:o.x,y:o.y,hid:o.hid}]))};};
window.__gateSet=(n,d)=>{const m=vgMine();gvW.o=gvW.to=gvW.u=0;m.tv=gvClean({n,d:d?dyDay():0});vgSave();gpLook=0;gpTick();return window.__gate();};
window.__gateSpot=what=>{const [x]=gvXY(),[x0,y]=gvAt(),o=what&&what!=='post'&&GP_SPOT['g'+what];return o?window.__garden(o.x,o.y-10):what==='post'?window.__garden(x0+GV_POST,y-16):window.__garden(x,y-14);};
window.__gateCrate=(k,n)=>{const m=vgMine();if(n)m.b[k]=n;else{delete m.b[k];if(k==='berry')wdBag().b=0;}vgSave();};
