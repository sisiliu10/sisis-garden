/* ================= one shared audio context, woken up by every tap ================= */
const Snd=(()=>{
  let ctx=null;
  function get(){if(!ctx){try{ctx=new (window.AudioContext||window.webkitAudioContext)();}catch(e){ctx=null;}}return ctx;}
  // browsers (Safari most of all) only let sound start or resume inside a real tap or key press
  // iPhone/iPad: without this the mute switch on the side silences everything
  let sil=null;
  function media(){
    try{if(navigator.audioSession){if(navigator.audioSession.type!=='playback')navigator.audioSession.type='playback';return;}}catch(e){}
    if(!/iPad|iPhone|iPod/.test(navigator.userAgent)&&!(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1))return;
    try{if(!sil){const n=4000,buf=new ArrayBuffer(44+n),v=new DataView(buf),w=(o,t)=>{for(let i=0;i<t.length;i++)v.setUint8(o+i,t.charCodeAt(i));};
        w(0,'RIFF');v.setUint32(4,36+n,true);w(8,'WAVEfmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,8000,true);v.setUint32(28,8000,true);v.setUint16(32,1,true);v.setUint16(34,8,true);w(36,'data');v.setUint32(40,n,true);
        for(let i=0;i<n;i++)v.setUint8(44+i,128);
        sil=new Audio(URL.createObjectURL(new Blob([buf],{type:'audio/wav'})));sil.loop=true;sil.setAttribute('playsinline','');}
      if(sil.paused){const p=sil.play();if(p&&p.catch)p.catch(()=>{});}}catch(e){}
  }
  function unlock(){media();const c=get();if(c&&c.state!=='running'){try{const p=c.resume&&c.resume();if(p&&p.catch)p.catch(()=>{});
      const b=c.createBuffer(1,1,22050),sn=c.createBufferSource();sn.buffer=b;sn.connect(c.destination);sn.start(0);}catch(e){}}return c;}
  return {get,unlock,started:()=>!!ctx,state:()=>ctx?ctx.state:'none'};
})();
/* ================= lofi music (generated live, no samples) ================= */
const Lofi=(()=>{
  let ctx=null,out=null,on=false,timer=null,step=0,nextT=0,bar=0,noiseBuf=null,vinyl=null,vg=null,lp=null;
  let S16=60/72/4;   // one sixteenth note; the focus music is slower
  const mtof=m=>440*Math.pow(2,(m-69)/12);
  // every place has its own little tune: chords, bass and the notes the melody picks from
  const MOODS={garden:[[[53,57,60,64,67],[52,55,59,62,66],[50,53,57,60,64],[48,52,55,59,62]],[41,40,38,36],[72,74,76,79,81,84]],
    home:[[[48,55,60,64,67],[45,52,57,60,64],[41,48,53,57,60],[43,50,55,59,62]],[36,33,29,31],[72,74,76,79,81]],
    sea:[[[50,57,62,66,69],[47,54,59,62,66],[43,50,55,59,62],[45,52,57,61,64]],[38,35,31,33],[74,76,78,81,83,86]],
    phil:[[[45,52,57,60,64],[41,48,53,57,60],[38,45,50,53,57],[40,47,52,56,59]],[33,29,26,28],[69,72,74,76,79,81]],
    econ:[[[41,48,53,57,60],[43,50,55,58,62],[45,52,57,60,64],[48,55,60,64,67]],[29,31,33,36],[72,74,77,79,81,84]],
    cave:[[[40,47,52,55,59],[40,47,52,55,59],[38,45,50,53,57],[36,43,48,52,55]],[28,28,26,24],[64,67,69,71,74]],
    // the focus desk: slow, warm major sevenths, a melody that mostly stays out of the way
    focus:[[[51,58,62,65,70],[50,57,60,65,69],[48,55,58,62,67],[46,53,57,60,65]],[39,38,36,34],[70,72,75,77,79]],
    // the arcade hall: quick chiptune in A minor (Am F C G), square waves, no record crackle
    arcade:[[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],[45,41,48,43],[69,72,74,76,79,81,84]]};
  let CH=MOODS.garden[0],BASS=MOODS.garden[1],PENTA=MOODS.garden[2],moodK='garden';
  // focus music for working: slower, no drums, no record crackle; soft held chords, a quiet arpeggio and a warm bass
  function mood(k){if(!MOODS[k]||k===moodK)return;moodK=k;[CH,BASS,PENTA]=MOODS[k];S16=60/(k==='focus'?62:k==='arcade'?124:72)/4;
    if(vg&&ctx)vg.gain.setTargetAtTime(k==='focus'||k==='arcade'?0:.25,ctx.currentTime,.5);
    if(lp&&ctx)lp.frequency.setTargetAtTime(k==='arcade'?4200:2200,ctx.currentTime,.3);}
  function noise(){const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b;}
  function init(){
    ctx=Snd.get();if(!ctx)return;
    lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=moodK==='arcade'?4200:2200;lp.Q.value=.4;
    out=ctx.createGain();out.gain.value=0;out.connect(lp);lp.connect(ctx.destination);
    noiseBuf=noise();
    // vinyl hiss + crackle
    const vb=ctx.createBuffer(1,ctx.sampleRate*3,ctx.sampleRate),vd=vb.getChannelData(0);
    for(let i=0;i<vd.length;i++){vd[i]=(Math.random()*2-1)*.06+(Math.random()<.0007?(Math.random()*2-1)*.9:0);}
    vinyl=ctx.createBufferSource();vinyl.buffer=vb;vinyl.loop=true;
    const vf=ctx.createBiquadFilter();vf.type='bandpass';vf.frequency.value=3000;vf.Q.value=.6;
    vg=ctx.createGain();vg.gain.value=moodK==='focus'||moodK==='arcade'?0:.25;vinyl.connect(vf);vf.connect(vg);vg.connect(out);vinyl.start();
  }
  function tone(f,t,dur,vol,type){
    const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();
    o.type=type||'triangle';o2.type='sine';o.frequency.value=f;o2.frequency.value=f*1.003;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.03);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o.connect(g);o2.connect(g);g.connect(out);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05);
  }
  function kick(t){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(110,t);o.frequency.exponentialRampToValueAtTime(42,t+.18);
    g.gain.setValueAtTime(.55,t);g.gain.exponentialRampToValueAtTime(.001,t+.35);o.connect(g);g.connect(out);o.start(t);o.stop(t+.4);}
  function hit(t,freq,type,vol,dur){const s=ctx.createBufferSource(),f=ctx.createBiquadFilter(),g=ctx.createGain();s.buffer=noiseBuf;f.type=type;f.frequency.value=freq;
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.001,t+dur);s.connect(f);f.connect(g);g.connect(out);s.start(t,Math.random());s.stop(t+dur+.02);}
  // a held chord that swells in and fades out slowly (two soft voices, a hair apart)
  function pad(f,t,dur,vol){const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o2.type='triangle';o.frequency.value=f;o2.frequency.value=f*1.004;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.9);g.gain.setValueAtTime(vol,t+Math.max(1,dur-.8));g.gain.linearRampToValueAtTime(.0001,t+dur+.6);
    o.connect(g);o2.connect(g);g.connect(out);o.start(t);o2.start(t);o.stop(t+dur+.7);o2.stop(t+dur+.7);}
  const ARP=[0,2,4,2,1,3,4,3];
  function playFocus(i,t){
    const c=Math.floor(bar/2)%4,ch=CH[c];                       // each chord lasts two bars
    if(i===0&&bar%2===0){ch.forEach(m=>pad(mtof(m),t,S16*32,.022));tone(mtof(BASS[c]),t,S16*30,.11,'sine');}
    if(i%2===0)tone(mtof(ch[ARP[(i/2)%8]%ch.length]+12),t,S16*5,.018+(i%8===0?.008:0),'sine');
    if(i===6&&Math.random()<.25)tone(mtof(PENTA[Math.floor(Math.random()*PENTA.length)]),t,S16*10,.026,'sine');
  }
  // one plain oscillator with a short envelope: the 8-bit sound
  function chip(f,t,dur,vol,type){const o=ctx.createOscillator(),g=ctx.createGain();o.type=type||'square';o.frequency.value=f;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.005);g.gain.setValueAtTime(vol,t+dur*.55);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o.connect(g);g.connect(out);o.start(t);o.stop(t+dur+.02);}
  // the lead: a two-bar phrase per chord, index into the scale (-1 = rest)
  const LEAD=[[0,-1,2,-1,4,-1,2,3,4,-1,6,-1,5,4,2,-1],[3,-1,2,-1,0,-1,2,-1,1,2,3,-1,2,-1,0,-1]],ARPC=[0,1,2,3,2,1,2,3];
  function playChip(i,t){
    const c=bar%4,ch=CH[c],nb=ch.length;
    chip(mtof(ch[ARPC[i%8]%nb]+(ARPC[i%8]>=nb?12:0)+12),t,S16*.9,.016,'square');                     // the arpeggio
    if(i%2===0)chip(mtof(BASS[c]+(i%4===2?12:0)),t,S16*1.7,.11,'triangle');                          // bouncing bass
    const L=LEAD[bar%2][i];if(L>=0&&bar%8>=2)chip(mtof(PENTA[(L+c)%PENTA.length]),t,S16*1.8,.028,'square');   // the tune, after two bars of intro
    if(i===0||i===8||i===6&&bar%2)kick(t);
    if(i===4||i===12)hit(t,2200,'bandpass',.16,.12);
    if(i%2===1)hit(t,9000,'highpass',.025,.03);
  }
  function play(i,t){
    if(moodK==='focus')return playFocus(i,t);
    if(moodK==='arcade')return playChip(i,t);
    const c=bar%4;
    if(i===0){CH[c].forEach((m,k)=>tone(mtof(m),t+k*.018+Math.random()*.01,S16*15,.05,'triangle'));}
    if(i===0||i===10)tone(mtof(BASS[c]),t,S16*(i?5:8),.16,'sine');
    if(i===0||i===7&&Math.random()<.5||i===10)kick(t);
    if(i===4||i===12)hit(t,1700,'bandpass',.22,.18);
    if(i%2===0)hit(t,7500,'highpass',i%4?.03:.05,.05);
    if(i%4===2&&Math.random()<(moodK==='focus'?.18:.32))tone(mtof(PENTA[Math.floor(Math.random()*PENTA.length)]),t,S16*6,.045,'sine');
  }
  function tick(){
    if(nextT<ctx.currentTime-.25)nextT=ctx.currentTime+.06;
    const ahead=document.hidden?1.4:.15;
    while(nextT<ctx.currentTime+ahead){
      const sw=(step%2&&moodK!=='focus'&&moodK!=='arcade')?S16*.18:0;   // a little swing, but not in the calm focus music or the chiptune
      play(step,nextT+sw);
      nextT+=S16;step=(step+1)%16;if(!step)bar++;
    }
  }
  function start(){
    if(!ctx){init();if(!ctx)return;}
    Snd.unlock();
    if(!timer){nextT=ctx.currentTime+.1;step=0;timer=setInterval(tick,30);}
    out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(.5,ctx.currentTime,.6);
    on=true;
  }
  function stop(){
    on=false;if(!ctx)return;
    out.gain.cancelScheduledValues(ctx.currentTime);out.gain.setTargetAtTime(0,ctx.currentTime,.2);
    setTimeout(()=>{if(!on){clearInterval(timer);timer=null;}},900);
  }
  return {start,stop,mood,get on(){return on;}};
})();
/* ---------- what you write in the chat is read aloud on your own screen (only if you switch it on) ----------
   Off unless you turn it on with "Voice" in the chat header (Sisi found the voice weird, 4 Dec 2026); remembered on this device.
   Signed in: ElevenLabs reads it (through our edge function, with limits). Otherwise, over the limit, or when that does not
   answer: a voice that runs on the device itself (localService; online browser voices would send the text elsewhere).
   The language is guessed from the line: German, Chinese, otherwise English. */
let voiceOn=false;try{voiceOn=localStorage.getItem('garden-voice')==='on';}catch(e){}
const Voice=(()=>{
  const ok=()=>'speechSynthesis' in window&&typeof SpeechSynthesisUtterance!=='undefined';
  const DE=/[äöüß]|\b(ich|und|nicht|ist|das|du|wie|hallo|ja|nein|mit|wir|auch|bin|hast|gut|danke|bitte|was|wer|wo|geht|mir|dir|schon|noch|heute|mal|kannst|willst|sind|habe|ein|eine|der|die|oder|aber|jetzt|hier|komm|lass|super|cool|lol)\b/i,ZH=/[\u3400-\u9fff]/;
  // the best sounding one: premium and enhanced voices first, the small "compact" ones last, never the joke voices
  const ODD=/^(Albert|Bad News|Bahh|Bells|Boing|Bubbles|Cellos|Good News|Jester|Organ|Superstar|Trinoids|Whisper|Wobble|Zarvox|Fred|Junior|Ralph|Kathy|Grandma|Grandpa|Eddy|Flo|Reed|Rocko|Sandy|Shelley)\b/i;
  const score=v=>{const id=String(v.name)+' '+String(v.voiceURI||'');return (/premium/i.test(id)?6:/enhanced|neural|natural/i.test(id)?4:0)-(/compact|espeak/i.test(id)?3:0)+(v.default?1:0);};
  function voice(lang){const p=lang.slice(0,2),L=v=>String(v.lang||'').replace('_','-');
    const vs=speechSynthesis.getVoices().filter(v=>v.localService&&!ODD.test(String(v.name)));
    const best=a=>a.length?a.slice().sort((x,y)=>score(y)-score(x))[0]:null;
    return best(vs.filter(v=>L(v)===lang))||best(vs.filter(v=>L(v).slice(0,2)===p));}
  if(ok())try{speechSynthesis.getVoices();}catch(e){}   // some browsers load the list only when asked
  function device(t,lang){if(!ok())return;try{const v=voice(lang);if(!v)return;speechSynthesis.cancel();const u=new SpeechSynthesisUtterance(t);u.voice=v;u.lang=v.lang;u.rate=1;u.pitch=1;u.volume=.9;speechSynthesis.speak(u);}catch(e){}}
  let cloudOff=false,seq=0,playing=null;
  function play(c,b64){try{const bin=atob(b64),a=new Uint8Array(bin.length);for(let i=0;i<bin.length;i++)a[i]=bin.charCodeAt(i);
    return c.decodeAudioData(a.buffer).then(buf=>{try{if(playing)playing.stop();}catch(e){}const src=c.createBufferSource(),gn=c.createGain();gn.gain.value=.9;
      src.buffer=buf;src.connect(gn);gn.connect(c.destination);src.start();playing=src;return true;}).catch(()=>false);}catch(e){return Promise.resolve(false);}}
  function say(t){if(document.hidden||!voiceOn)return;const lang=ZH.test(t)?'zh-CN':DE.test(t)?'de-DE':'en-US',my=++seq;
    if(!cloudOff&&window.__tts){const c=Snd.unlock();   // still inside the key press: wake the sound so the answer may play a moment later
      window.__tts.say(t,lang.slice(0,2)).then(r=>{if(my!==seq)return;
        if(r&&r.error==='off')cloudOff=true;   // no key set: do not ask again this visit
        if(r&&r.audio&&c)play(c,r.audio).then(okk=>{if(!okk&&my===seq)device(t,lang);});else device(t,lang);});
      return;}
    device(t,lang);}
  return {say};
})();
let musicWanted=true;try{musicWanted=localStorage.getItem('garden-music')!=='off';}catch(e){}
const bMusic=document.getElementById('bMusic');
function paintMusic(){bMusic.classList.toggle('off',!musicWanted);bMusic.title=musicWanted?'Music off':'Music on';bMusic.setAttribute('aria-label',bMusic.title);}
paintMusic();
bMusic.addEventListener('click',e=>{e.stopPropagation();Snd.unlock();musicWanted=!musicWanted;try{localStorage.setItem('garden-music',musicWanted?'on':'off');}catch(_){}
  paintMusic();musicWanted?Lofi.start():Lofi.stop();
  setTimeout(()=>{const st=Snd.state();toast(!musicWanted?'Music off. Splashes and other sounds stay on.':st==='running'?'Music on.':'Music on. If you hear nothing, tap the garden once more.',3500);},350);});
// every tap or key press wakes the sound up again (after a tab switch, a call, a locked phone ...)
// one rule for the whole interface: anything you can press makes the same small click, right at the press
const PRESSABLE='button,.btn,a[href],select,input[type=checkbox],input[type=radio],label.chk,[role=button],.lockb,.dsec [cursor],.swatch,.opt';
let lastClickSnd=0;
function uiClick(e){const el=e.target&&e.target.closest&&e.target.closest(PRESSABLE);if(!el||el.disabled||el.id==='bMusic'||el.id==='mapBtn'||el.closest('#mapMenu'))return;
  const now=performance.now();if(now-lastClickSnd<60)return;lastClickSnd=now;
  try{Snd.unlock();Sfx.click(el.classList.contains('dark')||el.getAttribute('type')==='submit'||el.id==='done');}catch(_){}}
document.addEventListener('pointerdown',uiClick,true);
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target&&e.target.matches&&e.target.matches('button,.btn,a[href],input[type=checkbox]'))uiClick(e);},true);
function onGesture(e){Snd.unlock();try{Sfx.preload();}catch(_){}if(e.target&&e.target.id==='bMusic')return;if(musicWanted&&!Lofi.on&&!document.hidden)Lofi.start();}
['pointerdown','mousedown','touchend','click','keydown'].forEach(ev=>addEventListener(ev,onGesture,{capture:true,passive:true}));
document.addEventListener('visibilitychange',()=>{if(document.hidden){if(Lofi.on&&!foRunning())Lofi.stop();}else if(musicWanted&&!Lofi.on&&Snd.started())Lofi.start();});

