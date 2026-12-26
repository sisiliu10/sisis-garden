/* ================= a hug and a kiss (Sisi, 25 Dec 2026: "Zwischen hug und kiss gibt es grade keinen unterschied") =================
   Both used to be the same small hearts over two people standing still. Now the two of them really do it, on every screen:
   hug  = both turn to each other, arms round one another, eyes shut, rocking slowly; ONE big heart beats over them
   kiss = one goes up on a toe and gives the other a peck on the cheek; who is kissed looks at you, blushes and hops;
          many LITTLE hearts pop off the cheek
   Only the picture moves, nobody's real place changes. Whoever can't stand there (riding, swimming, on the swing, under a
   potion) keeps their own picture and only the hearts show. Started by actFx (10-play.js), drawn by 13-loop.js. */
const LOVE_D={hug:2.7,kiss:2.3},LOVE_HAT=8;
let loveNow=[];   // {k, a, b: who (null = me), d: 1 = a stands left, t0, x, y: where b stands, on: the two are drawn here}
function loveStart(k,a,b,ax,ay,bx,by){
  loveNow=loveNow.filter(L=>![L.a,L.b].some(w=>w===a||w===b));
  loveNow.push({k,a,b,d:ax<=bx?1:-1,t0:performance.now(),ax,ay,bx,by,on:false,off:false});
}
/* who stands on their own two feet and can be drawn here */
function loveMe(){
  if(av.jump||av.hop||passOf||av.swim||slide||wsSeat!==null||riding||drive||fireSeat!==null||hamOn||climb||mySeat!==null||knock||fling||tramp||fish||vgPullDrawing()||myPot()||potDrink)return null;
  return {x:av.x,y:av.y,mv:av.moving,look:myWetUntil>performance.now()?wetLook(me().look):me().look};
}
function lovePeer(id,L){
  const p=L.find(q=>q.id===id);if(!p||p.scene!=='garden')return null;
  if(p.sg||p.ws||p.cf||p.hm||p.pl||p.sl||p.ride||p.swim||p.cr||p.fl||p.pt||p.fi||p.tf)return null;
  return {x:p.x,y:p.y,mv:p.moving,look:wetL(p)};
}
/* once a frame, before the people are drawn */
function loveTick(){
  if(!loveNow.length)return;const now=performance.now(),P=livePeers();
  loveNow=loveNow.filter(L=>now-L.t0<LOVE_D[L.k]*1000);
  loveNow.forEach(L=>{const e=(now-L.t0)/1000,g1=w=>w===null?loveMe():w===undefined?null:lovePeer(w,P),A=g1(L.a),B=g1(L.b);
    /* walking off ends it (a friend's last step may still be on its way here) */
    if(A&&B&&(A.mv&&e>(L.a===null?.2:.8)||B.mv&&e>(L.b===null?.2:.8)))L.off=true;
    L.on=!L.off&&!!A&&!!B&&Math.hypot(A.x-B.x,A.y-B.y)<40;if(L.on){L.A=A;L.B=B;L.ax=A.x;L.ay=A.y;L.bx=B.x;L.by=B.y;}});
}
function loveHas(id){return loveNow.some(L=>L.on&&(L.a===id||L.b===id));}
function loveItems(){return loveNow.filter(L=>L.on).map(L=>({y:Math.max(L.ay,L.by),d:()=>loveDraw(L,(performance.now()-L.t0)/1000)}));}
const loveEase=k=>{k=clamp(k,0,1);return k*k*(3-2*k);};
/* how far the two are into it: 0 = where they stood, 1 = together */
function loveIn(L,e){return Math.min(loveEase(e/.3),loveEase((LOVE_D[L.k]-e)/.3));}
function loveDraw(L,e){
  const k=loveIn(L,e),d=L.d,bx=Math.round(L.bx),by=Math.round(L.by),to=(gap)=>[Math.round(L.ax+(bx-d*gap-L.ax)*k),Math.round(L.ay+(by-L.ay)*k)];
  if(L.k==='hug'){
    const rock=k<1?0:Math.round(Math.sin((e-.3)*3.2)*1.2),[ax,ay]=to(12),o={side:true,shadow:false,noArms:true,happy:k>.6};
    loveShade(ax,ay);loveShade(bx,by);
    drawAvatar(X,ax+rock,ay,L.A.look,Object.assign({dir:d},o));drawAvatar(X,bx+rock,by,L.B.look,Object.assign({dir:-d},o));
    if(k>.5){sideHugArm(X,bx+rock,by,L.B.look,-d,15);sideHugArm(X,ax+rock,ay,L.A.look,d,12);}
    return;}
  /* the kiss: lean in, lips on the cheek, back again; then the kissed one hops twice */
  const lean=Math.min(loveEase((e-.35)/.15),loveEase((1.05-e)/.15)),[ax,ay]=to(13-Math.round(lean*3)),hop=e>1.15&&e<1.85?Math.round(Math.abs(Math.sin((e-1.15)/.35*Math.PI))*3):0,red=e>.5&&k>0;
  loveShade(ax,ay);loveShade(bx,by);
  drawAvatar(X,bx,by-hop,L.B.look,{shadow:false,blush:red,joy:red,blink:!red&&e>.3});
  drawAvatar(X,ax,ay-(lean>.5?1:0),L.A.look,{side:true,dir:d,shadow:false,kiss:lean>.5,happy:e>1.05,blink:e>.3&&e<=1.05});
}
function loveShade(x,y){R(x-4,y-1,8,1,'rgba(40,80,40,.28)');R(x-5,y,10,1,'rgba(40,80,40,.28)');R(x-4,y+1,8,1,'rgba(40,80,40,.28)');}
/* ---------- the hearts, over everything ---------- */
const LOVE_BIG=[['.OO.OO.','OrrOrrO','OwrrrrO','OrrrrdO','.OrrdO.','..OdO..','...O...'],
  ['..OOO.OOO..','.OrrrOrrrO.','OrwwrrrrrrO','OrwrrrrrrdO','OrrrrrrrrdO','.OrrrrrrdO.','..OrrrrdO..','...OrrdO...','....OdO....','.....O.....'],
  ['..OOOO.OOOO..','.OrrrrOrrrrO.','OrwwrrrrrrrrO','OrwwrrrrrrrdO','OrwrrrrrrrrdO','OrrrrrrrrrrdO','.OrrrrrrrrdO.','..OrrrrrrdO..','...OrrrrdO...','....OrrdO....','.....OdO.....','......O......']];
const LOVE_PAL={O:'#2a2430',r:'#e8506c',d:'#c9384e',w:'#ffd3e0'};
function loveBig(i,cx,by){const m=LOVE_BIG[i];pxGrid(R,m,cx-(m[0].length>>1),by-m.length,LOVE_PAL);}
function loveSmall(x,y,c,tiny){if(tiny){R(x,y,3,1,c);R(x,y-1,1,1,c);R(x+2,y-1,1,1,c);R(x+1,y+1,1,1,c);return;}
  R(x,y,2,1,c);R(x+3,y,2,1,c);R(x,y+1,5,1,c);R(x+1,y+2,3,1,c);R(x+2,y+3,1,1,c);R(x,y,1,1,'#ffd3e0');}
const loveTall=l=>l&&(l.hat&&l.hat!=='none'||l.hair==='bun'||l.acc&&!['none','glasses','shades','goggles','nose','stache','headband','clip'].includes(l.acc))?LOVE_HAT:0;
function loveHearts(){loveNow.forEach(L=>{if(!L.off)loveHeartsOf(L,(performance.now()-L.t0)/1000);});}
function loveHeartsOf(L,e){const D=LOVE_D[L.k],bx=Math.round(L.bx),by=Math.round(L.by);
  if(L.k==='hug'){if(e<.35)return;   /* grows, beats twice and rests, twice and rests; at the end it gets small and is gone */
    const h=e-.35,b=(h-.3)%.8,s=h<.12?0:h<.3?1:e>D-.12?0:e>D-.25?1:b<.13||b>.26&&b<.39?2:1,mx=L.on?bx-L.d*6:Math.round((L.ax+bx)/2);
    loveBig(s,mx,by-31-Math.max(loveTall(L.A&&L.A.look),loveTall(L.B&&L.B.look)));return;}
  if(!L.on&&e<.5){   /* blown across to someone on the swing or on Mochi */
    const q=e/.5;loveSmall(Math.round(L.ax+(bx-L.ax)*q)-2,Math.round(L.ay+(by-L.ay)*q-20-Math.sin(q*Math.PI)*8),'#e8506c');return;}
  if(e<.5)return;const h=e-.5,cx=bx-L.d*5,cy=by-19;
  [[-2.75,17,0],[-2.2,23,1],[-1.65,19,0],[-1.1,25,1],[-.5,18,0],[-1.9,12,1]].forEach(([a,r,ty],i)=>{const q=h-i*.05,life=.95+i*.09;if(q<0||q>life)return;
    const f=.5+.5*(1-Math.pow(1-Math.min(1,q/.4),3)),c=['#e8506c','#ff8fa6','#f4a7b9'][i%3];
    loveSmall(Math.round(cx+Math.cos(a)*r*f)-2,Math.round(cy+Math.sin(a)*r*f-q*5)-2,c,ty||q>life-.15);});
}
/* ---------- the sound of the kiss (Sisi, 26 Dec 2026: "so ein niedliches Knutschgeräusch") ----------
   mm (lips shut, a small hum going up), a squeaky suck, the pop when the lips come off, a tiny happy "ah".
   The pop comes KISS_POP after the start and falls on the peck, when the cheek blushes and the hearts fly. */
const KISS_POP=.24,KISS_AT=.5;
function kissSound(c,out,t){
  const osc=(type,f,at,dur,vol,att,thru)=>{const o=c.createOscillator(),g2=c.createGain(),a=t+at;o.type=type;o.frequency.setValueAtTime(f[0],a);
    for(let i=1;i<f.length;i++)o.frequency.exponentialRampToValueAtTime(f[i],a+dur*i/(f.length-1));
    g2.gain.setValueAtTime(.0001,a);g2.gain.exponentialRampToValueAtTime(vol,a+att);g2.gain.exponentialRampToValueAtTime(.0004,a+dur);
    o.connect(g2);if(thru){g2.connect(thru);thru.connect(out);}else g2.connect(out);o.start(a);o.stop(a+dur+.02);};
  const filt=(type,f1,f2,q,at,dur)=>{const f=c.createBiquadFilter();f.type=type;f.Q.value=q;f.frequency.setValueAtTime(f1,t+at);f.frequency.exponentialRampToValueAtTime(f2,t+at+dur);return f;};
  const hiss=(f1,f2,q,at,dur,vol,att)=>{const n=Math.ceil(c.sampleRate*(dur+.02)),b=c.createBuffer(1,n,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<n;i++)d[i]=Math.random()*2-1;
    const s=c.createBufferSource(),g2=c.createGain(),f=filt('bandpass',f1,f2,q,at,dur),a=t+at;s.buffer=b;
    g2.gain.setValueAtTime(.0001,a);g2.gain.exponentialRampToValueAtTime(vol,a+att);g2.gain.exponentialRampToValueAtTime(.0004,a+dur);s.connect(f);f.connect(g2);g2.connect(out);s.start(a);s.stop(a+dur+.02);};
  const P=KISS_POP;
  osc('triangle',[290,360],0,.17,.07,.05,filt('lowpass',500,700,1,0,.17));
  hiss(1300,3400,5,P-.12,.125,.5,.07);osc('sine',[850,1750],P-.11,.115,.1,.06);
  osc('sine',[480,1500],P,.06,.24,.004);hiss(2600,1500,1.2,P,.03,.22,.003);
  osc('triangle',[760,900,620],P+.035,.2,.09,.03,filt('lowpass',2600,900,1,P+.035,.2));
}
function kissPlay(){const c=crCtx();if(!c)return;loveHeard++;kissSound(c,c.destination,c.currentTime+Math.max(.01,KISS_AT-KISS_POP));}   /* called when the kiss starts */
let loveHeard=0;
/* ---------- "nänänä-nänää", got you! (Sisi, 26 Dec 2026, when a water balloon hits) ----------
   the tune every playground knows (so mi la so mi), sung by a small cheeky nose: each note opens from "n" to "ä" */
const TEASE=[[784,.17],[659,.17],[880,.13],[784,.15],[659,.36]];
function teaseSound(c,out,t){
  let a=t;TEASE.forEach(([f,d],i)=>{const o=c.createOscillator(),v=c.createOscillator(),vd=c.createGain(),e=c.createGain(),last=i===TEASE.length-1;
    o.type='sawtooth';o.frequency.setValueAtTime(f*.94,a);o.frequency.exponentialRampToValueAtTime(f,a+.035);if(last)o.frequency.exponentialRampToValueAtTime(f*.9,a+d);
    v.frequency.value=last?8:6;vd.gain.value=last?16:5;v.connect(vd);vd.connect(o.frequency);
    e.gain.setValueAtTime(.0001,a);e.gain.exponentialRampToValueAtTime(.12,a+.03);e.gain.setValueAtTime(.12,a+d*.6);e.gain.exponentialRampToValueAtTime(.0004,a+d*.97);
    [[420,1150,3,1],[1500,2300,6,.7]].forEach(([f1,f2,q,g])=>{const b=c.createBiquadFilter(),bg=c.createGain();b.type='bandpass';b.Q.value=q;bg.gain.value=g;
      b.frequency.setValueAtTime(f1,a);b.frequency.exponentialRampToValueAtTime(f2,a+.06);o.connect(b);b.connect(bg);bg.connect(e);});
    e.connect(out);o.start(a);v.start(a);o.stop(a+d);v.stop(a+d);a+=d;});
}
let teased=0,teaseT=-9;
function teasePlay(){const c=crCtx();if(!c||c.currentTime-teaseT<1.3)return;teaseT=c.currentTime;teased++;teaseSound(c,c.destination,c.currentTime+.22);}   /* after the splash; a volley sings it once */
window.__teaseSound=teaseSound;window.__teases=()=>teased;   // tests
window.__kissSound=kissSound;window.__kisses=()=>loveHeard;   // tests
window.__loveDo=k=>{const p=livePeers()[0];if(p)goAct(k,p.id);return !!p;};
window.__love=()=>loveNow.map(L=>({k:L.k,a:L.a,b:L.b,on:L.on,e:(performance.now()-L.t0)/1000}));   // tests
