/* ================= interface sounds: Cuelume (09-cuelume.js), warm default theme =================
   Within one moment the most meaningful cue wins: a tap that opens a window sounds like opening, not like tap plus open,
   and an error drowns out the tap that caused it. */
const UiCue=(()=>{
  let pend=null,timer=null;
  function cue(name,opt,prio){if(document.hidden||typeof Cue==='undefined')return;try{Cue.unlock();}catch(e){}
    if(!pend||prio>=pend.prio)pend={name,opt,prio};
    if(!timer)timer=setTimeout(()=>{const p=pend;pend=null;timer=null;try{Cue.play(p.name,p.opt);}catch(e){}window.__cues=(window.__cues||[]).concat(p.name).slice(-30);},0);}
  try{Cue.setTheme('default');Cue.setVolume(.8);}catch(e){}
  // typing sounds in every text field (not passwords), also fields added later
  const tag=()=>document.querySelectorAll('input:not([type]),input[type=text],input[type=search],input[type=email],input[type=url],textarea').forEach(el=>{if(!el.hasAttribute('data-cuelume-type'))el.setAttribute('data-cuelume-type','');});
  try{tag();new MutationObserver(tag).observe(document.body,{childList:true,subtree:true});Cue.bind();}catch(e){}
  // every window (.modal) opening or closing
  try{new MutationObserver(ms=>{for(const m of ms){const el=m.target;if(!el.classList||!el.classList.contains('modal'))continue;
      const was=/(^|\s)show(\s|$)/.test(m.oldValue||''),is=el.classList.contains('show');if(was!==is)cue(is?'open':'close',undefined,2);}})
    .observe(document.body,{attributes:true,attributeFilter:['class'],attributeOldValue:true,subtree:true});}catch(e){}
  return {cue};
})();
window.__uiErr=()=>UiCue.cue('error',undefined,3);
/* ================= sound effects (generated live, no samples) ================= */
const Sfx=(()=>{
  // water splash, built from noise and bubbles (no pitched "thump"):
  // a soft low whoosh of displaced water, a bright spray that swells and rains back down, and lots of little bubbles
  function build(c,t,big,vol){
    const dur=big?1.6:1.05,v=(vol===undefined?1:vol)*(big?.6:.42);
    const out=c.createGain();out.gain.value=v;
    const tone=c.createBiquadFilter();tone.type='lowpass';tone.frequency.setValueAtTime(9500,t);tone.frequency.exponentialRampToValueAtTime(1700,t+dur);out.connect(tone);tone.connect(c.destination);
    const buf=noiseBuf(c,dur);
    const n1=c.createBufferSource();n1.buffer=buf;const lp=c.createBiquadFilter();lp.type='lowpass';lp.Q.value=.3;lp.frequency.setValueAtTime(big?650:800,t);lp.frequency.exponentialRampToValueAtTime(170,t+.5);
    const g1=c.createGain();g1.gain.setValueAtTime(.0001,t);g1.gain.linearRampToValueAtTime(big?.85:.6,t+.05);g1.gain.exponentialRampToValueAtTime(.001,t+(big?.65:.45));
    n1.connect(lp);lp.connect(g1);g1.connect(out);n1.start(t);n1.stop(t+.7);
    const n2=c.createBufferSource();n2.buffer=buf;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=1300;
    const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=.45;bp.frequency.setValueAtTime(2600,t);bp.frequency.exponentialRampToValueAtTime(4600,t+.18);bp.frequency.exponentialRampToValueAtTime(2400,t+dur);
    const g2=c.createGain();g2.gain.setValueAtTime(.0001,t);g2.gain.linearRampToValueAtTime(.8,t+.09);g2.gain.exponentialRampToValueAtTime(.001,t+dur);
    const fl=c.createGain(),steps=Math.max(8,Math.floor(dur*26)),curve=new Float32Array(steps);for(let i=0;i<steps;i++)curve[i]=.5+Math.random()*.5;fl.gain.setValueCurveAtTime(curve,t,dur);
    n2.connect(hp);hp.connect(bp);bp.connect(g2);g2.connect(fl);fl.connect(out);n2.start(t,.05);n2.stop(t+dur);
    for(let i=0,n=big?24:13;i<n;i++){
      const tt=t+.06+Math.pow(Math.random(),1.5)*dur*.78,f=420+Math.random()*1900,len2=.045+Math.random()*.05,pk=(.09+Math.random()*.13)*(1-(tt-t)/dur*.7);
      const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f,tt);o.frequency.exponentialRampToValueAtTime(f*(1.5+Math.random()*.9),tt+len2);
      g.gain.setValueAtTime(.0001,tt);g.gain.linearRampToValueAtTime(pk,tt+.006);g.gain.exponentialRampToValueAtTime(.001,tt+len2+.03);
      o.connect(g);g.connect(out);o.start(tt);o.stop(tt+len2+.04);
    }
  }
  function splash(big,vol){
    if(document.hidden||!Snd.started())return;const c=Snd.get();if(!c)return;if(c.state==='suspended'){Snd.unlock();return;}
    try{build(c,c.currentTime+.01,big,vol);}catch(e){}
  }
  // slide: a soft slide-whistle "wheee" on the way down, then a happy little 8-bit "yay" jingle on landing
  // white noise, the raw material for splashes, steps and clicks
  function noiseBuf(c,dur){const b=c.createBuffer(1,Math.floor(c.sampleRate*dur),c.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b;}
  function ready(){if(document.hidden||!Snd.started())return null;const c=Snd.get();if(!c)return null;if(c.state==='suspended'){Snd.unlock();return null;}return c;}
  function whee(vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol)*.07;
    const o=c.createOscillator(),g=c.createGain(),lfo=c.createOscillator(),lg=c.createGain();
    o.type='sine';o.frequency.setValueAtTime(1250,t);o.frequency.exponentialRampToValueAtTime(420,t+.8);
    lfo.frequency.value=7;lg.gain.value=22;lfo.connect(lg);lg.connect(o.frequency);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.06);g.gain.setValueAtTime(v,t+.6);g.gain.exponentialRampToValueAtTime(.0005,t+.85);
    o.connect(g);g.connect(c.destination);o.start(t);lfo.start(t);o.stop(t+.9);lfo.stop(t+.9);}
  function yay(vol){const c=ready();if(!c)return;const t0=c.currentTime+.01,v=(vol===undefined?1:vol)*.11;
    const out=c.createGain();out.gain.value=1;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=4200;out.connect(lp);lp.connect(c.destination);
    const echo=c.createDelay();echo.delayTime.value=.13;const fb=c.createGain();fb.gain.value=.28;out.connect(echo);echo.connect(fb);fb.connect(echo);echo.connect(lp);
    // G5 C6 E6 ... G6 (held), with a soft square "pluck" layered under a triangle
    [[784,0,.09],[1047,.075,.09],[1319,.15,.09],[1568,.24,.42]].forEach(([f,dt,d])=>{const t=t0+dt;
      [['triangle',1],['square',.22]].forEach(([ty,m])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);
        if(d>.2){o.frequency.setValueAtTime(f,t+.12);o.frequency.linearRampToValueAtTime(f*1.012,t+.2);o.frequency.linearRampToValueAtTime(f,t+.28);}
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*m,t+.008);g.gain.exponentialRampToValueAtTime(v*m*.5,t+d*.5);g.gain.exponentialRampToValueAtTime(.0004,t+d+.12);
        o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.15);});});
    // a few sparkly high blips
    [2637,3136,2349].forEach((f,i)=>{const t=t0+.3+i*.06,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.35,t+.005);g.gain.exponentialRampToValueAtTime(.0003,t+.12);o.connect(g);g.connect(out);o.start(t);o.stop(t+.14);});}
  // harvest (Sisi, 9 Dec 2026: "more satisfying, a little happy dopamine"): the crop comes out of the soil with a soft
  // thump and a leafy rustle, pops free, and a bright bell arpeggio rings up. Harvesting again within a few seconds climbs
  // one step higher each time (step 0..6), so clearing the whole bed plays a rising little tune.
  function harvest(step){const c=ready();if(!c)return;const t0=c.currentTime+.01,s=Math.max(0,Math.min(6,step|0)),v=.12;
    const out=c.createGain();out.gain.value=1;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;out.connect(lp);lp.connect(c.destination);
    const echo=c.createDelay();echo.delayTime.value=.11;const fb=c.createGain();fb.gain.value=.22;out.connect(echo);echo.connect(fb);fb.connect(echo);echo.connect(lp);
    // the pull: a low soft thump and a short rustle of leaves
    {const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(190,t0);o.frequency.exponentialRampToValueAtTime(70,t0+.1);
      g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.32,t0+.006);g.gain.exponentialRampToValueAtTime(.001,t0+.14);o.connect(g);g.connect(lp);o.start(t0);o.stop(t0+.16);}
    {const b=c.createBufferSource();b.buffer=noiseBuf(c,.16);const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2600;bp.Q.value=.9;const g=c.createGain();
      g.gain.setValueAtTime(0,t0);g.gain.linearRampToValueAtTime(.09,t0+.01);g.gain.exponentialRampToValueAtTime(.001,t0+.15);b.connect(bp);bp.connect(g);g.connect(lp);b.start(t0);b.stop(t0+.16);}
    // the pop as it comes free
    {const t=t0+.06,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(1250,t+.05);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.16,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+.08);o.connect(g);g.connect(out);o.start(t);o.stop(t+.1);}
    // the reward: three bell notes up the major pentatonic, starting a step higher with every harvest in a row
    const note=k=>523.25*Math.pow(2,(12*Math.floor(k/5)+[0,2,4,7,9][k%5])/12);
    [[s,.11,.07],[s+2,.17,.07],[s+4,.24,.38]].forEach(([k,dt,d],i)=>{const t=t0+dt,f=note(k),last=i===2;
      [['triangle',1,1],['sine',.35,2.76]].forEach(([ty,m,h])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f*h,t);
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*m*(last?1.1:.9),t+.005);g.gain.exponentialRampToValueAtTime(.0004,t+d+(h>1?.0:.12));
        o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.16);});});
    // a few sparkles on top
    [0,1,2].forEach(i=>{const t=t0+.3+i*.05,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=note(s+7+i)*.999;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*.28,t+.004);g.gain.exponentialRampToValueAtTime(.0003,t+.1);o.connect(g);g.connect(out);o.start(t);o.stop(t+.12);});
    try{window.__harvestSnd=(window.__harvestSnd||0)+1;}catch(e){}}
  // watering: a soft trickle from the can's rose (filtered noise that flutters), with little droplet plinks
  function pour(delay,vol){const c=ready();if(!c)return;const t=c.currentTime+(delay||0)+.01,dur=1.6,v=(vol===undefined?1:vol)*.3;
    const out=c.createGain();out.gain.value=v;out.connect(c.destination);
    const buf=noiseBuf(c,dur);
    const n=c.createBufferSource();n.buffer=buf;const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=.7;bp.frequency.setValueAtTime(1500,t);bp.frequency.linearRampToValueAtTime(2300,t+dur);
    const hs=c.createBiquadFilter();hs.type='highshelf';hs.frequency.value=4000;hs.gain.value=-8;
    const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.55,t+.15);g.gain.setValueAtTime(.55,t+dur-.3);g.gain.exponentialRampToValueAtTime(.001,t+dur);
    const fl=c.createGain(),steps=64,cv=new Float32Array(steps);for(let i=0;i<steps;i++)cv[i]=.45+Math.random()*.55;fl.gain.setValueCurveAtTime(cv,t,dur);
    n.connect(bp);bp.connect(hs);hs.connect(g);g.connect(fl);fl.connect(out);n.start(t);n.stop(t+dur);
    for(let i=0;i<22;i++){const tt=t+.1+Math.random()*(dur-.35),f=700+Math.random()*1300,l=.04+Math.random()*.04,o=c.createOscillator(),gg=c.createGain();
      o.type='sine';o.frequency.setValueAtTime(f,tt);o.frequency.exponentialRampToValueAtTime(f*1.9,tt+l);
      gg.gain.setValueAtTime(.0001,tt);gg.gain.linearRampToValueAtTime(.12+Math.random()*.1,tt+.005);gg.gain.exponentialRampToValueAtTime(.001,tt+l+.03);
      o.connect(gg);gg.connect(out);o.start(tt);o.stop(tt+l+.05);}}
  // the plant is happy: a soft little bell arpeggio going up
  function grow(vol){const c=ready();if(!c)return;const t0=c.currentTime+.01,v=(vol===undefined?1:vol)*.09;
    const out=c.createGain();out.gain.value=1;const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=5200;out.connect(lp);lp.connect(c.destination);
    const echo=c.createDelay();echo.delayTime.value=.16;const fb=c.createGain();fb.gain.value=.25;out.connect(echo);echo.connect(fb);fb.connect(echo);echo.connect(lp);
    [[1047,0],[1319,.08],[1568,.16],[2093,.26]].forEach(([f,dt],i)=>{const t=t0+dt,dur=i===3?.9:.45;
      [[1,'sine',1],[2.01,'sine',.25],[1,'triangle',.3]].forEach(([mul,ty,m])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.value=f*mul;
        g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*m,t+.006);g.gain.exponentialRampToValueAtTime(.0003,t+dur);o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.05);});});}
  // the duck: a short nasal "quak" (a buzzy tone through two formant filters, the pitch bends down at the end)
  function quack(vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol)*.6,f=290+Math.random()*50,d=.24;
    const o=c.createOscillator();o.type='sawtooth';o.frequency.setValueAtTime(f*.9,t);o.frequency.linearRampToValueAtTime(f*1.1,t+.05);o.frequency.exponentialRampToValueAtTime(f*.7,t+d);
    const lfo=c.createOscillator(),lg=c.createGain();lfo.frequency.value=36;lg.gain.value=f*.05;lfo.connect(lg);lg.connect(o.frequency);
    const env=c.createGain();env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(v,t+.018);env.gain.setValueAtTime(v,t+d*.5);env.gain.exponentialRampToValueAtTime(.0001,t+d);
    const f1=c.createBiquadFilter();f1.type='bandpass';f1.frequency.value=1000;f1.Q.value=4;
    const f2=c.createBiquadFilter();f2.type='bandpass';f2.frequency.value=2400;f2.Q.value=5;const g2=c.createGain();g2.gain.value=.55;
    o.connect(f1);o.connect(f2);f1.connect(env);f2.connect(g2);g2.connect(env);env.connect(c.destination);
    o.start(t);lfo.start(t);o.stop(t+d+.05);lfo.stop(t+d+.05);}
  // a chick (10-chick.js): two short high "piep", each sliding up
  function peep(vol){const c=ready();if(!c)return;const v=(vol===undefined?1:vol)*.16;[.12,.27].forEach((dt,i)=>{const t=c.currentTime+dt,o=c.createOscillator(),g=c.createGain();o.type='sine';
    o.frequency.setValueAtTime(2300+i*150,t);o.frequency.exponentialRampToValueAtTime(3500+i*200,t+.07);o.frequency.exponentialRampToValueAtTime(2900,t+.1);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0003,t+.11);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.13);});}
  // a frog and a sheep (10-chick.js), both a buzzy tone through a mouth: two short low croaks, one long trembling "baa"
  function croak(c,t,f0,f1,d,trem,deep,form,v){const o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain(),am=c.createGain(),env=c.createGain(),bp=c.createBiquadFilter();
    o.type='sawtooth';o.frequency.setValueAtTime(f0,t);o.frequency.linearRampToValueAtTime(f1,t+d);l.frequency.value=trem;lg.gain.value=deep;am.gain.value=1-deep;l.connect(lg);lg.connect(am.gain);
    bp.type='bandpass';bp.frequency.value=form;bp.Q.value=1.6;env.gain.setValueAtTime(.0001,t);env.gain.exponentialRampToValueAtTime(v,t+.02);env.gain.setValueAtTime(v,t+d*.6);env.gain.exponentialRampToValueAtTime(.0002,t+d);
    o.connect(bp);bp.connect(am);am.connect(env);env.connect(c.destination);o.start(t);l.start(t);o.stop(t+d+.03);l.stop(t+d+.03);}
  function ribbit(vol){const c=ready();if(!c)return;const t=c.currentTime+.12,v=(vol===undefined?1:vol)*.5;croak(c,t,150,175,.13,42,.5,760,v);croak(c,t+.17,185,260,.16,48,.5,980,v);}
  function baa(vol){const c=ready();if(!c)return;const t=c.currentTime+.12,v=(vol===undefined?1:vol)*.42;croak(c,t,400,335,.6,8.5,.32,1050,v);}
  // sitting down on the alpaca: a soft cushioned "fwump" plus the little hum alpacas make
  function sit(vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol);
    const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(150,t);o.frequency.exponentialRampToValueAtTime(62,t+.16);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.28*v,t+.012);g.gain.exponentialRampToValueAtTime(.0005,t+.22);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.25);
    const n=c.createBufferSource();n.buffer=noiseBuf(c,.2);
    const nf=c.createBiquadFilter();nf.type='lowpass';nf.frequency.value=900;const ng=c.createGain();ng.gain.setValueAtTime(.12*v,t);ng.gain.exponentialRampToValueAtTime(.0005,t+.16);n.connect(nf);nf.connect(ng);ng.connect(c.destination);n.start(t);
    const h=c.createOscillator(),h2=c.createOscillator(),hg=c.createGain(),hf=c.createBiquadFilter(),lfo=c.createOscillator(),lg=c.createGain(),t2=t+.16;
    h.type='triangle';h2.type='sine';h.frequency.setValueAtTime(330,t2);h.frequency.linearRampToValueAtTime(410,t2+.16);h.frequency.linearRampToValueAtTime(345,t2+.42);
    h2.frequency.setValueAtTime(660,t2);h2.frequency.linearRampToValueAtTime(820,t2+.16);h2.frequency.linearRampToValueAtTime(690,t2+.42);
    lfo.frequency.value=9;lg.gain.value=7;lfo.connect(lg);lg.connect(h.frequency);hf.type='lowpass';hf.frequency.value=1400;
    hg.gain.setValueAtTime(0,t2);hg.gain.linearRampToValueAtTime(.075*v,t2+.06);hg.gain.setValueAtTime(.075*v,t2+.3);hg.gain.exponentialRampToValueAtTime(.0005,t2+.5);
    const h2g=c.createGain();h2g.gain.value=.25;h.connect(hf);h2.connect(h2g);h2g.connect(hf);hf.connect(hg);hg.connect(c.destination);
    [h,h2,lfo].forEach(x=>{x.start(t2);x.stop(t2+.55);});}
  // opening the front door: a real recorded door (Kenney RPG Audio, CC0), the synth version is only a fallback
  const DOOR_MP3='data:audio/mpeg;base64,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';let doorBuf=null,doorLoad=null;
  function loadDoor(c){if(doorBuf||doorLoad)return doorLoad;doorLoad=fetch(DOOR_MP3).then(r=>r.arrayBuffer()).then(a=>new Promise((res,rej)=>{const p=c.decodeAudioData(a,res,rej);if(p&&p.then)p.then(res,rej);})).then(b=>{doorBuf=b;return b;}).catch(()=>{doorBuf=false;});return doorLoad;}
  function door(vol){const c=ready();if(!c)return;const v=(vol===undefined?1:vol);
    const play=()=>{if(!doorBuf){doorSynth(vol);return;}const s=c.createBufferSource(),g=c.createGain();s.buffer=doorBuf;g.gain.value=.9*v;s.connect(g);g.connect(c.destination);s.start(c.currentTime+.01);};
    if(doorBuf!==null)play();else loadDoor(c).then(play);}
  function doorSynth(vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol);
    const nb=noiseBuf(c,.6);
    const click=(at,fq,a,len)=>{const n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain();n.buffer=nb;f.type='bandpass';f.frequency.value=fq;f.Q.value=4;
      g.gain.setValueAtTime(a*v,at);g.gain.exponentialRampToValueAtTime(.0005,at+len);n.connect(f);f.connect(g);g.connect(c.destination);n.start(at,Math.random()*.3,len+.02);};
    // handle goes down, latch clicks open (two small metal clicks and a wooden knock)
    click(t,3200,.22,.025);click(t+.07,1900,.3,.04);
    {const o=c.createOscillator(),g=c.createGain(),tk=t+.075;o.type='sine';o.frequency.setValueAtTime(210,tk);o.frequency.exponentialRampToValueAtTime(120,tk+.06);
     g.gain.setValueAtTime(.16*v,tk);g.gain.exponentialRampToValueAtTime(.0005,tk+.09);o.connect(g);g.connect(c.destination);o.start(tk);o.stop(tk+.1);}
    // hinge creak: stick-slip pulses through a woody resonance, the rate wobbles as the door swings
    {const t1=t+.16,dur=.62,o=c.createOscillator(),f1=c.createBiquadFilter(),f2=c.createBiquadFilter(),g=c.createGain();
     o.type='sawtooth';o.frequency.setValueAtTime(38,t1);o.frequency.linearRampToValueAtTime(70,t1+.18);o.frequency.linearRampToValueAtTime(52,t1+.34);o.frequency.linearRampToValueAtTime(84,t1+.5);o.frequency.linearRampToValueAtTime(60,t1+dur);
     f1.type='bandpass';f1.Q.value=6;f1.frequency.setValueAtTime(1150,t1);f1.frequency.linearRampToValueAtTime(1500,t1+.3);f1.frequency.linearRampToValueAtTime(1250,t1+dur);
     f2.type='lowpass';f2.frequency.value=2600;
     g.gain.setValueAtTime(0,t1);g.gain.linearRampToValueAtTime(.16*v,t1+.06);g.gain.setValueAtTime(.16*v,t1+.38);g.gain.linearRampToValueAtTime(.12*v,t1+.5);g.gain.exponentialRampToValueAtTime(.0005,t1+dur);
     o.connect(f1);f1.connect(f2);f2.connect(g);g.connect(c.destination);o.start(t1);o.stop(t1+dur+.02);}
    // a little air as it opens
    {const n=c.createBufferSource(),f=c.createBiquadFilter(),g=c.createGain(),t2=t+.2;n.buffer=nb;f.type='lowpass';f.frequency.value=500;
     g.gain.setValueAtTime(0,t2);g.gain.linearRampToValueAtTime(.05*v,t2+.2);g.gain.exponentialRampToValueAtTime(.0005,t2+.55);n.connect(f);f.connect(g);g.connect(c.destination);n.start(t2,0,.58);}
  }
  // interface click: a short soft "tock", so every press answers at once (deeper for the main action of a window)
  function click(main){if(typeof Cue!=='undefined'){UiCue.cue('tap',main?{emphasis:'strong'}:undefined,1);return;}if(document.hidden)return;const c=Snd.get();if(!c)return;const t=c.currentTime+.005,f=main?520:760;
    const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(f,t);o.frequency.exponentialRampToValueAtTime(f*.55,t+.045);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(main?.16:.11,t+.004);g.gain.exponentialRampToValueAtTime(.0001,t+.07);
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.09);
    const len=Math.floor(c.sampleRate*.012),b=c.createBuffer(1,len,c.sampleRate),d=b.getChannelData(0);for(let i=0;i<len;i++)d[i]=(Math.random()*2-1)*(1-i/len);
    const n=c.createBufferSource();n.buffer=b;const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=2200;const ng=c.createGain();ng.gain.value=main?.07:.05;
    n.connect(hp);hp.connect(ng);ng.connect(c.destination);n.start(t);}
  // someone arrives: two soft rising notes, like a little door bell
  function join(){window.__joins=(window.__joins||0)+1;if(typeof Cue!=='undefined'){UiCue.cue('ready',undefined,1);return;}if(document.hidden)return;const c=Snd.get();if(!c)return;const t=c.currentTime+.01;
    [[659,0],[988,.11]].forEach(([f,d])=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f,t+d);
      g.gain.setValueAtTime(.0001,t+d);g.gain.linearRampToValueAtTime(.13,t+d+.012);g.gain.exponentialRampToValueAtTime(.0001,t+d+.42);o.connect(g);g.connect(c.destination);o.start(t+d);o.stop(t+d+.45);});}
  // game-show countdown: a short 8-bit beep for 3, 2, 1 and a higher, longer one for "go"
  function beep(go,vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol)*.09,f=go?1319:659,d=go?.38:.13;
    [['square',.5],['triangle',1]].forEach(([ty,m])=>{const o=c.createOscillator(),g=c.createGain();o.type=ty;o.frequency.setValueAtTime(f,t);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v*m,t+.006);g.gain.setValueAtTime(v*m,t+d*.7);g.gain.exponentialRampToValueAtTime(.0004,t+d);
      o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02);});}
  // fishing: a soft whoosh when you cast, a low "blub" when something bites, quick reel clicks when you pull
  function cast(){const c=ready();if(!c)return;const t=c.currentTime+.01,b=c.createBufferSource();b.buffer=noiseBuf(c,.4);const bp=c.createBiquadFilter();bp.type='bandpass';bp.Q.value=1.2;bp.frequency.setValueAtTime(900,t);bp.frequency.exponentialRampToValueAtTime(2800,t+.3);
    const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.12,t+.08);g.gain.exponentialRampToValueAtTime(.001,t+.38);b.connect(bp);bp.connect(g);g.connect(c.destination);b.start(t);b.stop(t+.4);}
  // Mochi spits: a short dry burst of air (10-car.js)
  function pft(){const c=ready();if(!c)return;const t=c.currentTime+.01,b=c.createBufferSource(),bp=c.createBiquadFilter(),g=c.createGain();b.buffer=noiseBuf(c,.2);bp.type='bandpass';bp.Q.value=.8;bp.frequency.setValueAtTime(3400,t);bp.frequency.exponentialRampToValueAtTime(900,t+.14);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.16);b.connect(bp);bp.connect(g);g.connect(c.destination);b.start(t);b.stop(t+.18);}
  // the tractor starts: soft low putts that catch and settle
  function putt(){const c=ready();if(!c)return;const t0=c.currentTime+.01;[0,.17,.31,.43,.54,.64,.74,.84].forEach((d,i)=>{const t=t0+d,o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';lp.type='lowpass';lp.frequency.value=420;
    o.frequency.setValueAtTime(95+i*5,t);o.frequency.exponentialRampToValueAtTime(48,t+.08);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.13*(1-i*.08),t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+.1);o.connect(lp);lp.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.12);});}
  // a cross swarm (10-gags.js): three low saws that waver, coming closer and going away again
  function swarm(){const c=ready();if(!c)return;const t=c.currentTime+.01,out=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;out.gain.setValueAtTime(.0001,t);out.gain.linearRampToValueAtTime(.035,t+.5);out.gain.setValueAtTime(.03,t+1.6);out.gain.exponentialRampToValueAtTime(.0004,t+3.2);lp.connect(out);out.connect(c.destination);
    for(const [f,w] of [[172,7],[191,9],[214,6]]){const o=c.createOscillator(),l=c.createOscillator(),lg=c.createGain();o.type='sawtooth';o.frequency.value=f;l.frequency.value=w;lg.gain.value=9;l.connect(lg);lg.connect(o.frequency);o.connect(lp);o.start(t);l.start(t);o.stop(t+3.3);l.stop(t+3.3);}}
  function hop(vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol)*.05,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(260,t);o.frequency.exponentialRampToValueAtTime(720,t+.16);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.0001,t+.22);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.25);}
  // a trampoline: a soft thump of the cloth, then the springs ring and wobble until they are still; big (0-1) = a high jump, deeper and longer
  function boing(vol,big){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol)*.2,b=Math.max(0,Math.min(1,big||0)),d=.34+b*.16,f=430-b*70,out=c.createGain();
    out.gain.setValueAtTime(.0001,t);out.gain.linearRampToValueAtTime(v,t+.012);out.gain.setValueAtTime(v,t+.09);out.gain.exponentialRampToValueAtTime(.0005,t+d);out.connect(c.destination);
    const w=c.createOscillator(),wg=c.createGain();w.frequency.setValueAtTime(26,t);w.frequency.linearRampToValueAtTime(15,t+d);wg.gain.setValueAtTime(130,t);wg.gain.exponentialRampToValueAtTime(12,t+d);w.connect(wg);w.start(t);w.stop(t+d);   // the wobble, in cents
    for(const [m,a] of [[1,.5],[2.13,.42],[2.6,.2]]){const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(f*m*.8,t);o.frequency.exponentialRampToValueAtTime(f*m*1.12,t+.07);o.frequency.exponentialRampToValueAtTime(f*m*.94,t+d);wg.connect(o.detune);g.gain.value=a;o.connect(g);g.connect(out);o.start(t);o.stop(t+d+.02);}
    const o=c.createOscillator(),g=c.createGain();o.frequency.setValueAtTime(170,t);o.frequency.exponentialRampToValueAtTime(62,t+.08);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v*1.1,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+.11);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.13);}
  // the egg in the pan: soft filtered noise that fades out
  function sizzle(dur,vol){const c=ready();if(!c)return;const t=c.currentTime+.01,d=dur||3,v=(vol===undefined?1:vol)*.05;
    const n=c.createBufferSource();n.buffer=noiseBuf(c,d);const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=3200;const g=c.createGain();
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.15);g.gain.setValueAtTime(v,t+d*.6);g.gain.exponentialRampToValueAtTime(.0005,t+d);
    n.connect(hp);hp.connect(g);g.connect(c.destination);n.start(t);n.stop(t+d+.05);}
  // the kettle: a soft two-tone whistle that swells and fades
  function kettle(vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol)*.035;[1760,2217].forEach(f=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';
    o.frequency.setValueAtTime(f*.96,t);o.frequency.linearRampToValueAtTime(f,t+.5);g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.4);g.gain.setValueAtTime(v,t+1.2);g.gain.exponentialRampToValueAtTime(.0005,t+1.8);
    o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+1.85);});}
  // soap bubbles: a soft rising blub
  function bub(vol){const c=ready();if(!c)return;const t=c.currentTime+.01,v=(vol===undefined?1:vol)*.07;[0,.06,.11].forEach((d,i)=>{const o=c.createOscillator(),g=c.createGain();o.type='sine';
    o.frequency.setValueAtTime(420+i*140,t+d);o.frequency.exponentialRampToValueAtTime(1100+i*220,t+d+.08);g.gain.setValueAtTime(.0001,t+d);g.gain.linearRampToValueAtTime(v,t+d+.01);g.gain.exponentialRampToValueAtTime(.0005,t+d+.1);
    o.connect(g);g.connect(c.destination);o.start(t+d);o.stop(t+d+.12);});}
  function plop(){const c=ready();if(!c)return;const t=c.currentTime+.01,o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(520,t);o.frequency.exponentialRampToValueAtTime(150,t+.14);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.22,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.2);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.22);}
  // one short click of the reel; p (0..1) raises the pitch as the fish comes closer
  function tick(p){const c=ready();if(!c)return;const t=c.currentTime+.005,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=1400+700*(p||0);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.035,t+.003);g.gain.exponentialRampToValueAtTime(.0005,t+.03);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.035);}
  function reel(){const c=ready();if(!c)return;const t0=c.currentTime+.01;for(let i=0;i<9;i++){const t=t0+i*.045,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=1800+i*60;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.03,t+.003);g.gain.exponentialRampToValueAtTime(.0005,t+.025);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.03);}}
  // a small, friendly "wuff"
  function woof(){const c=ready();if(!c)return;const t0=c.currentTime+.01;[[0,1],[.17,.8]].forEach(([dt,v])=>{const t=t0+dt,o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';
    o.frequency.setValueAtTime(420,t);o.frequency.exponentialRampToValueAtTime(260,t+.09);lp.type='lowpass';lp.frequency.value=1400;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.09*v,t+.012);g.gain.exponentialRampToValueAtTime(.001,t+.12);
    o.connect(lp);lp.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.13);});}
  // the cat's "mrr-au", the hen's "bok bok", the lamb's "mäh": one soft tone through a low-pass, only the pitch line differs
  function pet(k){const c=ready();if(!c)return;const t0=c.currentTime+.01;({kitty:[[0,.34,560,820,480,7,.05]],hen:[[0,.07,430,520,380,0,.06],[.13,.07,430,520,380,0,.06],[.27,.16,480,760,420,0,.07]],lamb:[[0,.42,400,430,350,16,.06]]}[k]||[]).forEach(([dt,d,a,b,e,wob,v])=>{
    const t=t0+dt,o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();o.type='sawtooth';o.frequency.setValueAtTime(a,t);o.frequency.linearRampToValueAtTime(b,t+d*.35);o.frequency.exponentialRampToValueAtTime(e,t+d);
    if(wob){const l=c.createOscillator(),lg=c.createGain();l.frequency.value=wob;lg.gain.value=a*(wob>10?.06:.02);l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+d+.02);}
    lp.type='lowpass';lp.frequency.value=1500;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+d);
    o.connect(lp);lp.connect(g);g.connect(c.destination);o.start(t);o.stop(t+d+.02);});}
  // a coin: two quick bright notes (three for a big win)
  function coin(big){if(typeof Cue!=='undefined'){UiCue.cue('success',{emphasis:big?'strong':'subtle'},2);return;}const c=ready();if(!c)return;const t0=c.currentTime+.01;(big?[988,1319,1976]:[988,1319]).forEach((f,i)=>{const t=t0+i*.07,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=f;
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.045,t+.005);g.gain.exponentialRampToValueAtTime(.0005,t+(i===(big?2:1)?.28:.08));o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.3);});}
  // treasure map: parchment rustling open (a swell of dry rustle and crackles, then a soft flap), or a short rustle when it rolls up
  function paper(open){if(document.hidden)return;const c=Snd.get();if(!c)return;if(c.state==='suspended')Snd.unlock();
    const sr=c.sampleRate,len=open?.75:.3,b=c.createBuffer(1,Math.ceil(sr*len),sr),d=b.getChannelData(0),N=d.length,t=c.currentTime+.01;
    for(let j=0;j<N;j++){const u=j/N,e=Math.pow(Math.sin(Math.PI*Math.min(1,u*1.25)),1.5)*(1-u*.4);d[j]=(Math.random()*2-1)*.09*e;}
    for(let i=0,n=open?34:10;i<n;i++){const u=open?.08+.8*Math.pow(Math.random(),.9)*(.5+.5*Math.random()):Math.random()*.8,at=Math.floor(u*(N-sr*.04)),dur=Math.floor(sr*(.002+Math.random()*.022)),a=.15+Math.random()*.6;
      for(let j=0;j<dur;j++)d[at+j]+=(Math.random()*2-1)*a*Math.pow(1-j/dur,3);}
    const s=c.createBufferSource(),hp=c.createBiquadFilter(),pk=c.createBiquadFilter(),g=c.createGain();
    s.buffer=b;hp.type='highpass';hp.frequency.value=700;pk.type='peaking';pk.frequency.value=3200;pk.Q.value=.7;pk.gain.value=5;g.gain.value=open?.34:.22;
    s.connect(hp);hp.connect(pk);pk.connect(g);g.connect(c.destination);s.start(t);
    if(open){const o=c.createOscillator(),og=c.createGain(),f=t+.5;o.type='sine';o.frequency.setValueAtTime(140,f);o.frequency.exponentialRampToValueAtTime(70,f+.12);
      og.gain.setValueAtTime(.0001,f);og.gain.linearRampToValueAtTime(.12,f+.01);og.gain.exponentialRampToValueAtTime(.001,f+.16);o.connect(og);og.connect(c.destination);o.start(f);o.stop(f+.18);}}
  // sitting down on the desk chair: a soft wooden knock and a short creak
  function chair(){const c=ready();if(!c)return;const t=c.currentTime+.01;
    const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(180,t);o.frequency.exponentialRampToValueAtTime(90,t+.09);
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.14,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+.14);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.16);
    const k=c.createOscillator(),kg=c.createGain(),f=c.createBiquadFilter();k.type='sawtooth';f.type='bandpass';f.frequency.value=900;f.Q.value=6;
    k.frequency.setValueAtTime(70,t+.1);k.frequency.linearRampToValueAtTime(95,t+.3);kg.gain.setValueAtTime(.0001,t+.1);kg.gain.linearRampToValueAtTime(.03,t+.14);kg.gain.exponentialRampToValueAtTime(.0005,t+.32);
    k.connect(f);f.connect(kg);kg.connect(c.destination);k.start(t+.1);k.stop(t+.34);}
  // something did not work: a wrong answer, a fish that got away, a field left empty, a place you cannot go yet
  function err(strong){UiCue.cue('error',strong?{emphasis:'strong'}:undefined,3);}
  // a potion: three quick gulps (low bubbles that drop in pitch), then the magic: a rising shimmer of soft bells
  function gulp(vol){const c=ready();if(!c)return;const t0=c.currentTime+.05,v=(vol===undefined?1:vol)*.22;
    [0,.27,.54].forEach((dt,i)=>{const t=t0+dt,f=230-i*18,o=c.createOscillator(),g=c.createGain(),lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900;
      o.type='sine';o.frequency.setValueAtTime(f*1.6,t);o.frequency.exponentialRampToValueAtTime(f*.62,t+.11);
      g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+.015);g.gain.exponentialRampToValueAtTime(.0005,t+.15);o.connect(lp);lp.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.17);});}
  function magic(vol){const c=ready();if(!c)return;const t0=c.currentTime+.01,v=(vol===undefined?1:vol)*.07;
    const out=c.createGain();out.gain.value=1;const echo=c.createDelay();echo.delayTime.value=.12;const fb=c.createGain();fb.gain.value=.3;out.connect(c.destination);out.connect(echo);echo.connect(fb);fb.connect(echo);echo.connect(c.destination);
    [784,988,1175,1568,1976,2349].forEach((f,i)=>{const t=t0+i*.055,o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=f;
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0003,t+.5);o.connect(g);g.connect(out);o.start(t);o.stop(t+.55);});
    const n=c.createBufferSource();n.buffer=noiseBuf(c,.5);const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=5000;const ng=c.createGain();
    ng.gain.setValueAtTime(.0001,t0);ng.gain.linearRampToValueAtTime(v*.5,t0+.1);ng.gain.exponentialRampToValueAtTime(.0003,t0+.5);n.connect(hp);hp.connect(ng);ng.connect(out);n.start(t0);n.stop(t0+.5);}
  /* the alpaca (14 Dec 2026): munching (three crunchy bites, lowpassed noise), brushing (two soft bristly swishes), a yawn
     (a little hum that sinks) */
  function munch(){const c=ready();if(!c)return;const t0=c.currentTime+.01;
    [0,.17,.34].forEach((dt,i)=>{const t=t0+dt,n=c.createBufferSource();n.buffer=noiseBuf(c,.09);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1500-i*220;f.Q.value=1.4;
      const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.16,t+.008);g.gain.exponentialRampToValueAtTime(.0005,t+.085);n.connect(f);f.connect(g);g.connect(c.destination);n.start(t);});}
  function brush(){const c=ready();if(!c)return;const t0=c.currentTime+.01;
    [0,.2].forEach((dt,i)=>{const t=t0+dt,n=c.createBufferSource();n.buffer=noiseBuf(c,.2);const f=c.createBiquadFilter();f.type='bandpass';f.Q.value=2.2;
      f.frequency.setValueAtTime(i?4200:2600,t);f.frequency.linearRampToValueAtTime(i?2600:4200,t+.16);
      const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.07,t+.05);g.gain.exponentialRampToValueAtTime(.0005,t+.18);n.connect(f);f.connect(g);g.connect(c.destination);n.start(t);});}
  /* one crunchy bite; a little bell for each segment a bar fills (rising, pentatonic) */
  function bite(){const c=ready();if(!c)return;const t=c.currentTime+.005,n=c.createBufferSource();n.buffer=noiseBuf(c,.08);const f=c.createBiquadFilter();f.type='bandpass';f.frequency.value=1100+Math.random()*500;f.Q.value=1.3;
    const g=c.createGain();g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.17,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+.075);n.connect(f);f.connect(g);g.connect(c.destination);n.start(t);}
  function ding(i){const c=ready();if(!c)return;const t=c.currentTime+.005,F=[523,587,659,784,880,1047,1175,1319],o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.value=F[Math.max(0,Math.min(7,i|0))];
    g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(.07,t+.006);g.gain.exponentialRampToValueAtTime(.0005,t+.28);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.3);}
  function yawn(){const c=ready();if(!c)return;const t=c.currentTime+.01,o=c.createOscillator(),o2=c.createOscillator(),g=c.createGain(),f=c.createBiquadFilter();
    o.type='triangle';o2.type='sine';o.frequency.setValueAtTime(380,t);o.frequency.linearRampToValueAtTime(420,t+.12);o.frequency.exponentialRampToValueAtTime(190,t+.7);
    o2.frequency.setValueAtTime(760,t);o2.frequency.exponentialRampToValueAtTime(380,t+.7);f.type='lowpass';f.frequency.value=1100;const g2=c.createGain();g2.gain.value=.2;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.08);g.gain.setValueAtTime(.07,t+.4);g.gain.exponentialRampToValueAtTime(.0005,t+.75);
    o.connect(f);o2.connect(g2);g2.connect(f);f.connect(g);g.connect(c.destination);[o,o2].forEach(x=>{x.start(t);x.stop(t+.8);});}
  /* pulling a crop (14 Dec 2026): each tug a little strained squeak and a crumble of soil, higher each time; then the cork-like pop */
  function tug(n){const c=ready();if(!c)return;const t=c.currentTime+.005,k=n|0;
    {const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(260+k*90,t);o.frequency.exponentialRampToValueAtTime(380+k*140,t+.14);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.05,t+.02);g.gain.exponentialRampToValueAtTime(.001,t+.17);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.2);}
    {const b=c.createBufferSource();b.buffer=noiseBuf(c,.12);const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=900+k*300;const g=c.createGain();
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.12,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.11);b.connect(lp);lp.connect(g);g.connect(c.destination);b.start(t);b.stop(t+.12);}}
  /* moving things (Sisi, 14 Dec 2026: "satisfying sounds"): lift = a little rising lift with a soft rustle, drop = a woody
     thunk and a tiny click when it lands, stow = two quick notes as it goes into its place */
  function lift(){const c=ready();if(!c)return;const t=c.currentTime+.005;
    {const o=c.createOscillator(),g=c.createGain();o.type='triangle';o.frequency.setValueAtTime(330,t);o.frequency.exponentialRampToValueAtTime(660,t+.1);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.07,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+.14);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.16);}
    {const b=c.createBufferSource();b.buffer=noiseBuf(c,.08);const bp=c.createBiquadFilter();bp.type='bandpass';bp.frequency.value=2200;bp.Q.value=.8;const g=c.createGain();
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.01);g.gain.exponentialRampToValueAtTime(.001,t+.08);b.connect(bp);bp.connect(g);g.connect(c.destination);b.start(t);b.stop(t+.09);}}
  function drop(){const c=ready();if(!c)return;const t=c.currentTime+.005;
    {const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(210,t);o.frequency.exponentialRampToValueAtTime(70,t+.12);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.3,t+.006);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.18);}
    {const b=c.createBufferSource();b.buffer=noiseBuf(c,.06);const lp=c.createBiquadFilter();lp.type='lowpass';lp.frequency.value=1400;const g=c.createGain();
      g.gain.setValueAtTime(.16,t);g.gain.exponentialRampToValueAtTime(.001,t+.06);b.connect(lp);lp.connect(g);g.connect(c.destination);b.start(t);b.stop(t+.07);}
    {const t2=t+.07,o=c.createOscillator(),g=c.createGain();o.type='square';o.frequency.value=1760;
      g.gain.setValueAtTime(.0001,t2);g.gain.linearRampToValueAtTime(.025,t2+.003);g.gain.exponentialRampToValueAtTime(.0005,t2+.04);o.connect(g);g.connect(c.destination);o.start(t2);o.stop(t2+.05);}}
  function stow(){const c=ready();if(!c)return;const t0=c.currentTime+.005;[[784,0],[1175,.08]].forEach(([f,d])=>{const t=t0+d,o=c.createOscillator(),g=c.createGain();o.type='triangle';
      o.frequency.setValueAtTime(f,t);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.08,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+.16);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.18);});}
  function pluck(){const c=ready();if(!c)return;const t=c.currentTime+.005;
    {const o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.setValueAtTime(1150,t);o.frequency.exponentialRampToValueAtTime(170,t+.09);
      g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(.28,t+.004);g.gain.exponentialRampToValueAtTime(.001,t+.13);o.connect(g);g.connect(c.destination);o.start(t);o.stop(t+.15);}
    {const b=c.createBufferSource();b.buffer=noiseBuf(c,.03);const hp=c.createBiquadFilter();hp.type='highpass';hp.frequency.value=2500;const g=c.createGain();
      g.gain.setValueAtTime(.18,t);g.gain.exponentialRampToValueAtTime(.001,t+.03);b.connect(hp);hp.connect(g);g.connect(c.destination);b.start(t);b.stop(t+.04);}}
  return {pet,pft,putt,swarm,bite,ding,munch,brush,yawn,lift,drop,stow,tug,pluck,harvest,gulp,magic,err,bub,sizzle,kettle,hop,boing,paper,coin,woof,cast,plop,reel,tick,beep,click,join,splash,whee,yay,pour,grow,sit,quack,peep,ribbit,baa,door,chair,preload:()=>{const c=Snd.started()&&Snd.get();if(c)loadDoor(c);}};
})();

