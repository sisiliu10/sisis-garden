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
const MUSIC_LIFT=3;   // with the compressor about +15 dB over the old level
const MUSIC_VOL=.35;   // the volume of all music, after the compressor: about 9 dB down, half as loud (Sisi, 24 Dec 2026: quieter everywhere)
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
    arcade:[[[57,60,64],[53,57,60],[48,52,55],[55,59,62]],[45,41,48,43],[69,72,74,76,79,81,84]],
    // Café Ida (Sisi, 8 Dec 2026: "real Japanese jazz"): a kissa jazz piano trio. Eight bars on the "royal road" (the
    // Japanese pop and jazz progression): Fmaj9 G13 Em9 Am9, then Dm9 G7b9 Cmaj9 A7alt; rootless piano voicings
    cafe:[[[57,60,64,67],[53,57,59,64],[55,59,62,66],[52,55,59,60],[53,57,60,64],[53,56,59,62],[52,55,59,62],[55,61,65,72]],[41,43,40,45,38,43,36,45],[72,74,76,79,81,84]],
    // the kitchen: a bright breakfast tune in F (F Dm Bb C), plucked strings, a soft clap
    kitchen:[[[53,57,60,65],[50,53,57,62],[46,50,53,58],[48,52,55,60]],[41,38,34,36],[77,79,81,84,86]],
    // the treehouse: airy and slow, wind chimes high up (Fmaj7 G6 Em7 Am7)
    tree:[[[53,60,64,69],[55,62,64,71],[52,59,62,67],[57,64,67,72]],[41,43,40,45],[84,86,88,91,93,95]],
    // the savanna: a marimba in G, three against two, a shaker, a warm hum
    safari:[[[55,59,62,67],[52,55,59,64],[48,55,60,64],[50,57,62,66]],[43,40,36,38],[67,69,71,74,76,79]],
    // the forest: a kalimba in D dorian (Dm C Bb C), wooden knocks, now and then a flute
    forest:[[[50,57,62,65],[48,55,60,64],[46,53,58,62],[48,55,60,64]],[38,36,34,36],[74,77,79,81,84]],
    // the Cottagecore garden (10-style.js): a folk tune in G (G C Em D), a plucked guitar, a soft shaker, a flute in the meadow
    cottage:[[[55,59,62,67],[48,55,60,64],[52,55,59,64],[50,54,57,62]],[43,36,40,38],[74,76,79,81,83,86]],
    // the Neon City garden (10-style.js): synthwave in A minor (Am F C G), a running arpeggio, a pulsing bass, a snare on two and four
    // the Fairy Garden: a music box waltzing in F (Fmaj7 Dm7 Bbmaj7 C), a soft bass, now and then a high twinkle
    fairy:[[[53,57,60,64],[50,53,57,60],[46,50,53,57],[48,52,55,60]],[29,26,34,36],[77,79,81,84,86,89]],
    gothic:[[[50,53,57,60],[46,50,53,57],[43,46,50,57],[45,49,52,55]],[38,34,31,33],[62,65,69,72,74,77]],
    // the Chinese Courtyard (Sisi, 19 Dec 2026: "noch chinesischer"): G gong pentatonic only (G A B D E), no Western chords;
    // per bar a drone root (G G E D E D A G) and the notes a guzheng and a dizi flute pick from
    courtyard:[[[43,50],[43,50],[40,47],[38,45],[40,47],[38,45],[45,52],[43,50]],[43,43,40,38,40,38,45,43],[67,69,71,74,76,79,81]],
    alpine:[[[60,64,67,71],[57,60,64,67],[53,57,60,64],[55,59,62,69]],[36,33,41,43],[72,76,79,81,84,86]],
    tropical:[[[53,57,60,64],[55,58,62,65],[48,52,55,62],[57,60,64,67]],[41,43,36,45],[65,69,72,74,76,77]],
    neon:[[[57,60,64,69],[53,57,60,65],[48,52,55,60],[55,59,62,67]],[33,29,36,31],[69,72,74,76,79,81]]};
  // the café's walking bass: one note a beat, the last one steps into the next chord's root
  const WALK=[[41,45,48,42],[43,47,50,41],[40,43,47,44],[45,48,52,39],[38,41,45,42],[43,44,47,37],[36,40,43,44],[45,49,52,40]];
  // the café's tune: eight composed bars [step, note, length in 16ths]; on the second time round the piano improvises softly
  const CAFE_TUNE=[[[0,76,3],[6,79,2],[8,81,2],[12,79,4]],[[0,77,2],[2,76,2],[4,74,4],[10,71,2],[12,74,4]],[[0,71,3],[6,74,2],[8,78,2],[12,76,4]],
    [[0,72,6],[10,71,2],[12,69,2],[14,67,2]],[[0,69,2],[2,72,2],[4,76,4],[10,74,2],[12,72,4]],[[0,71,3],[6,68,2],[8,65,6]],
    [[0,76,8],[10,74,2],[12,71,4]],[[0,73,4],[6,77,2],[8,76,6]]];
  const BPM={focus:62,arcade:100,cafe:86,kitchen:92,tree:60,forest:68,safari:84,cottage:80,neon:104,fairy:66,gothic:61,courtyard:66,alpine:64,tropical:94},NOVINYL={focus:1,arcade:1};
  let CH=MOODS.garden[0],BASS=MOODS.garden[1],PENTA=MOODS.garden[2],moodK='garden';
  // focus music for working: slower, no drums, no record crackle; soft held chords, a quiet arpeggio and a warm bass
  function mood(k){if(!MOODS[k]||k===moodK)return;moodK=k;[CH,BASS,PENTA]=MOODS[k];S16=60/(BPM[k]||72)/4;
    if(vg&&ctx)vg.gain.setTargetAtTime(NOVINYL[k]?0:k==='tree'||k==='courtyard'?.12:.25,ctx.currentTime,.5);
    if(lp&&ctx)lp.frequency.setTargetAtTime(k==='arcade'?2600:k==='kitchen'||k==='courtyard'?3200:2200,ctx.currentTime,.3);}
  function noise(){const b=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;return b;}
  function init(){
    ctx=Snd.get();if(!ctx)return;
    lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.value=moodK==='arcade'?2600:2200;lp.Q.value=.4;
    // louder through a soft compressor (Sisi, 6 Dec 2026: "I still hear no music"): the music peaked at only 3 % of full scale,
    // too quiet for a phone speaker, which also drops the bass; now it sits clearly under the splashes and clicks
    const mg=ctx.createGain();mg.gain.value=MUSIC_LIFT;const cp=ctx.createDynamicsCompressor();
    cp.threshold.value=-18;cp.knee.value=10;cp.ratio.value=4;cp.attack.value=.01;cp.release.value=.3;
    out=ctx.createGain();out.gain.value=0;out.connect(lp);lp.connect(mg);mg.connect(cp);
    const mv=ctx.createGain();mv.gain.value=MUSIC_VOL;cp.connect(mv);mv.connect(ctx.destination);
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
    /* softer since Sisi found it a bit annoying (14 Dec 2026): eighth notes on a triangle instead of a square buzz every
       sixteenth, a quieter bass, the tune on a triangle with rests between phrases, one soft kick a bar, no hi-hat */
    if(i%2===0)chip(mtof(ch[ARPC[(i/2)%8]%nb]+(ARPC[(i/2)%8]>=nb?12:0)+12),t,S16*1.6,.012,'triangle');   // the arpeggio
    if(i%4===0)chip(mtof(BASS[c]+(i%8===4?12:0)),t,S16*3,.075,'triangle');                            // the bass
    const L=LEAD[bar%2][i];if(L>=0&&bar%8>=2&&bar%8<6)chip(mtof(PENTA[(L+c)%PENTA.length]),t,S16*2.2,.026,'triangle');   // the tune, with rests
    if(i===0)kick(t);
    if(i===8)hit(t,1800,'bandpass',.05,.1);
  }
  // a softer kick (brushes, a wooden room)
  function kickSoft(t){const o=ctx.createOscillator(),g=ctx.createGain();o.frequency.setValueAtTime(90,t);o.frequency.exponentialRampToValueAtTime(44,t+.16);
    g.gain.setValueAtTime(.28,t);g.gain.exponentialRampToValueAtTime(.001,t+.3);o.connect(g);g.connect(out);o.start(t);o.stop(t+.34);}
  // a breathy flute: slow to swell, a little vibrato
  function flute(f,t,dur,vol){const o=ctx.createOscillator(),v=ctx.createOscillator(),vg2=ctx.createGain(),g=ctx.createGain();o.type='triangle';o.frequency.value=f;
    v.frequency.value=5;vg2.gain.value=f*.006;v.connect(vg2);vg2.connect(o.frequency);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.18);g.gain.setValueAtTime(vol,t+dur*.7);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o.connect(g);g.connect(out);o.start(t);v.start(t);o.stop(t+dur+.05);v.stop(t+dur+.05);}
  const pick=a=>a[Math.floor(Math.random()*a.length)];
  // a piano note: a bright strike that fades, a soft octave above it
  function pno(f,t,dur,vol){const o=ctx.createOscillator(),o2=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();o.type='triangle';o2.type='sine';
    o.frequency.value=f;o2.frequency.value=f*2.002;g2.gain.value=.22;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.006);g.gain.exponentialRampToValueAtTime(vol*.35,t+.25);g.gain.exponentialRampToValueAtTime(.0006,t+dur);
    o.connect(g);o2.connect(g2);g2.connect(g);g.connect(out);o.start(t);o2.start(t);o.stop(t+dur+.05);o2.stop(t+dur+.05);}
  // Café Ida: piano comping in the Charleston rhythm, the composed tune (then soft improvising), walking bass, ride and brushes.
  // Steps 2, 6, 10, 14 are the swung "ands": they land two thirds into the beat.
  function playCafe(i,t){const c=bar%8,ch=CH[c],sw=i%4===2?S16*.67:0,tt=t+sw,second=Math.floor(bar/8)%2;
    if(i===0)ch.forEach((m,k)=>pno(mtof(m),t+k*.011,S16*3.2,.03));                          // the comp: on one...
    if(i===6&&bar%2===0||i===14&&bar%2)ch.forEach((m,k)=>pno(mtof(m),tt+k*.011,S16*5,.026));   // ...and the push on an "and"
    if(i%4===0)tone(mtof(WALK[c][i/4]),t,S16*3.4,.16,'sine');                                 // the walking bass
    if(!second){const n=CAFE_TUNE[c].find(q=>q[0]===i);if(n)pno(mtof(n[1]),tt,S16*(n[2]+2),.05);}
    else if(i%2===0&&Math.random()<.22)pno(mtof(pick(ch)+12+(Math.random()<.3?12:0)),tt,S16*3,.032);
    if(i%4===0||i===6||i===14)hit(tt,9500,'highpass',i%8===0?.026:.02,.22);                   // the ride: ding, ding-a ding
    if(i===4||i===12){hit(t,2800,'bandpass',.05,.2);hit(t,7000,'highpass',.016,.04);}         // brushes on two and four
    if(i===0&&bar%2===0)kickSoft(t);}
  // the kitchen: plucked arpeggio, bouncy bass, a soft clap, a shaker, a whistle now and then
  function playKitchen(i,t){const c=bar%4,ch=CH[c];
    if(i%2===0)tone(mtof(ch[[0,1,2,3,2,1,2,3][(i/2)%8]%ch.length]+12),t,S16*1.6,.028,'triangle');
    if(i===0||i===8)tone(mtof(BASS[c]),t,S16*3,.15,'sine');
    if(i===6||i===14)tone(mtof(BASS[c]+7),t,S16*1.8,.09,'sine');
    if(i===4||i===12)hit(t,1500,'bandpass',.13,.1);
    if(i%2===1)hit(t,8000,'highpass',.016,.03);
    if(i===0)kickSoft(t);
    if((i===2||i===10)&&bar%8>=4&&Math.random()<.35)tone(mtof(pick(PENTA)),t,S16*3,.026,'sine');}
  // the treehouse: long soft chords, a low hum, wind chimes in the breeze; no drums
  function playTree(i,t){const c=Math.floor(bar/2)%4,ch=CH[c];
    if(i===0&&bar%2===0){ch.forEach(m=>pad(mtof(m),t,S16*32,.017));tone(mtof(BASS[c]),t,S16*24,.09,'sine');}
    if(Math.random()<.1)tone(mtof(pick(PENTA)),t,S16*10,.015,'sine');
    if(i===8&&Math.random()<.3)tone(mtof(pick(ch)+12),t,S16*8,.018,'triangle');}
  // the savanna: a marimba in threes over a slow bass, a shaker, a soft hand drum, now and then a flute far away
  function playSafari(i,t){const c=bar%4,ch=CH[c],K=[0,2,3,1,2,3];
    if([0,3,6,8,11,14].includes(i)){const m=ch[K[[0,3,6,8,11,14].indexOf(i)]];tone(mtof(m+12),t,S16*1.8,.034,'sine');tone(mtof(m+24),t,S16*.7,.008,'sine');}
    if(i===0||i===8)tone(mtof(BASS[c]+(i?7:0)),t,S16*6,.12,'sine');
    if(i===0&&bar%2===0)ch.slice(0,3).forEach(m=>pad(mtof(m),t,S16*30,.009));
    if(i%2===0)hit(t,6800,'highpass',i%4?.008:.015,.04);
    if(i===0||i===6||i===10)kickSoft(t);
    if(i===4&&bar%8>=4&&Math.random()<.5)flute(mtof(pick(PENTA)),t,S16*7,.022);}
  // the forest: a kalimba going round, a low drum, wooden knocks, a flute calling from somewhere
  function playForest(i,t){const c=bar%4,ch=CH[c],K=[0,1,2,3,2,1,3,2];
    if(i%2===0)tone(mtof(ch[K[(i/2)%8]%ch.length]+12),t,S16*2.2,.03,'sine');
    if(i===0)tone(mtof(BASS[c]),t,S16*12,.13,'sine');
    if(i===0||i===10&&bar%2)kickSoft(t);
    if(i===4||i===12)hit(t,900,'bandpass',.11,.07);
    if(i===8&&bar%4>=2&&Math.random()<.4)flute(mtof(pick(PENTA)),t,S16*6,.03);}
  // the Cottagecore garden: a guitar picking the chord up and down, a bass on one and three, a shaker, now and then a flute
  function playCottage(i,t){const c=bar%4,ch=CH[c],K=[0,2,1,3,2,1,3,2];
    if(i%2===0)tone(mtof(ch[K[(i/2)%8]%ch.length]),t,S16*3,.034,'triangle');
    if(i===0||i===8)tone(mtof(BASS[c]+(i?7:0)),t,S16*6,.13,'sine');
    if(i%4===2)hit(t,6500,'highpass',.014,.04);
    if(i===0&&bar%2===0)kickSoft(t);
    if((i===4||i===12)&&bar%4>=2&&Math.random()<.45)flute(mtof(pick(PENTA)),t,S16*5,.028);}
  // the Neon City garden: a square-wave arpeggio running in sixteenths, an octave bass on the eighths, kick and snare, a lead now and then
  function playNeon(i,t){const c=bar%4,ch=CH[c];
    tone(mtof(ch[[0,1,2,3,2,1,2,3][i%8]%ch.length]+12),t,S16*.9,.018,'square');
    if(i%2===0)tone(mtof(BASS[c]+(i%4?12:0)),t,S16*1.6,.12,'sawtooth');
    if(i===0||i===8)kick(t);
    if(i===4||i===12)hit(t,1800,'bandpass',.2,.15);
    if(i%2===1)hit(t,8000,'highpass',.02,.03);
    if(i===0&&bar%4===2)tone(mtof(pick(PENTA)),t,S16*8,.03,'triangle');}
  // the Fairy Garden: a music box (high sines) climbing the chord, a bass on one, twinkles
  function playFairy(i,t){const c=bar%4,ch=CH[c];
    if(i%2===0)tone(mtof(ch[[0,1,2,3,2,1,3,2][(i/2)%8]%ch.length]+24),t,S16*4,.026,'sine');
    if(i===0)tone(mtof(BASS[c]+12),t,S16*12,.09,'sine');
    if(i===8)tone(mtof(ch[0]+12),t,S16*6,.03,'triangle');
    if(i%8===6&&Math.random()<.35)tone(mtof(pick(PENTA)+12),t,S16*2,.014,'sine');}
  /* the Chinese Courtyard: a guzheng (bright pluck, tremolo on long notes, a sweep up the strings every four bars), a dizi
     flute that slides into its notes with a breathy buzz, a muyu wooden fish, a small bowl bell and a soft tanggu drum.
     Eight composed bars in G pentatonic [step, note, length in 16ths]; the dizi plays them first, the second time round
     the guzheng takes the tune and the dizi only answers now and then. Straight time, no swing. */
  const CY_TUNE=[[[0,74,4],[4,76,2],[6,74,2],[8,71,4],[12,69,2],[14,71,2]],[[0,67,6],[8,69,2],[10,71,2],[12,74,4]],
    [[0,76,4],[4,79,2],[6,76,2],[8,74,3],[11,76,1],[12,74,2],[14,71,2]],[[0,69,12],[12,67,2],[14,69,2]],
    [[0,71,3],[3,74,1],[4,71,2],[6,69,2],[8,67,4],[12,64,4]],[[0,62,6],[6,64,2],[8,67,4],[12,69,4]],
    [[0,71,4],[4,69,2],[6,67,2],[8,64,2],[10,67,2],[12,69,2],[14,64,2]],[[0,67,16]]];
  const CY_RUN=[55,57,59,62,64,67,69,71,74,76,79,81];   /* the open strings of a guzheng tuned to G */
  function zheng(f,t,dur,vol){const o=ctx.createOscillator(),o2=ctx.createOscillator(),o3=ctx.createOscillator(),g=ctx.createGain(),g2=ctx.createGain();
    o.type='triangle';o2.type='sine';o3.type='sine';o.frequency.value=f;o2.frequency.value=f*2.003;o3.frequency.value=f*3.01;g2.gain.value=.3;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.004);g.gain.exponentialRampToValueAtTime(vol*.3,t+.18);g.gain.exponentialRampToValueAtTime(.0006,t+dur);
    o.connect(g);o2.connect(g2);o3.connect(g2);g2.connect(g);g.connect(out);[o,o2,o3].forEach(x=>{x.start(t);x.stop(t+dur+.05);});}
  /* a long guzheng note: the finger keeps plucking (yao zhi), softer and softer */
  function zhengTrem(f,t,dur,vol){for(let k=0,n=Math.floor(dur/.075);k<n;k++)zheng(f,t+k*.075,.16,vol*(k?.55-.25*k/n:1));}
  function dizi(f,t,dur,vol,slide){const o=ctx.createOscillator(),v=ctx.createOscillator(),vd=ctx.createGain(),g=ctx.createGain();o.type='sine';
    if(slide){o.frequency.setValueAtTime(f*.89,t);o.frequency.exponentialRampToValueAtTime(f,t+.09);}else o.frequency.value=f;
    v.frequency.value=5.5;vd.gain.setValueAtTime(0,t);vd.gain.linearRampToValueAtTime(f*.008,t+Math.min(.5,dur*.6));v.connect(vd);vd.connect(o.frequency);
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol,t+.07);g.gain.setValueAtTime(vol,t+dur*.75);g.gain.exponentialRampToValueAtTime(.0008,t+dur);
    o.connect(g);g.connect(out);o.start(t);v.start(t);o.stop(t+dur+.05);v.stop(t+dur+.05);
    /* the breath and the buzz of the dizi's membrane */
    const s=ctx.createBufferSource(),bf=ctx.createBiquadFilter(),bg=ctx.createGain();s.buffer=noiseBuf;bf.type='bandpass';bf.frequency.value=f*2;bf.Q.value=8;
    bg.gain.setValueAtTime(0,t);bg.gain.linearRampToValueAtTime(vol*1.4,t+.05);bg.gain.exponentialRampToValueAtTime(.0005,t+dur);
    s.connect(bf);bf.connect(bg);bg.connect(out);s.start(t,Math.random());s.stop(t+dur+.05);}
  function muyu(t,vol){const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.setValueAtTime(820,t);o.frequency.exponentialRampToValueAtTime(700,t+.06);
    g.gain.setValueAtTime(vol,t);g.gain.exponentialRampToValueAtTime(.0005,t+.09);o.connect(g);g.connect(out);o.start(t);o.stop(t+.1);}
  function bowl(f,t,vol){[[1,1],[2.76,.4],[5.4,.15]].forEach(([m,a])=>{const o=ctx.createOscillator(),g=ctx.createGain();o.type='sine';o.frequency.value=f*m;
    g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(vol*a,t+.01);g.gain.exponentialRampToValueAtTime(.0004,t+3.2/m);o.connect(g);g.connect(out);o.start(t);o.stop(t+3.3/m);});}
  function playCourtyard(i,t){const c=bar%8,root=BASS[c],second=Math.floor(bar/8)%2;
    if(i===0)CH[c].forEach(m=>tone(mtof(m),t,S16*15,.06,'sine'));                                 /* the low drone, root and fifth */
    if(i%2===0&&!(bar%4===0&&i<4)){const a=[12,19,24,19,12,19,24,26][i/2];                       /* the guzheng running underneath */
      const m=root+(a===26&&root===40?24:a);zheng(mtof(m),t,S16*3,i%4?.014:.02);}
    if(i===0&&bar%4===0)CY_RUN.forEach((m,k)=>zheng(mtof(m),t+k*.028,.6,.009+k*.0012));          /* the sweep up the strings */
    const n=CY_TUNE[c].find(q=>q[0]===i);
    if(n){const d=S16*n[2];if(!second)dizi(mtof(n[1]),t,d+S16*.6,.032,n[2]>=3);
      else if(n[2]>=6)zhengTrem(mtof(n[1]),t,d,.034);else zheng(mtof(n[1]),t,d+S16*2,.04);}
    if(second&&i===8&&bar%2&&Math.random()<.6)dizi(mtof(pick(PENTA)+12),t,S16*6,.018,true);
    if(i===0||i===8)muyu(t,i?.045:.06);if(i===12&&bar%2)muyu(t,.035);if(i===14&&bar%2)muyu(t,.03);
    if(i===0&&bar%4===0)kickSoft(t);
    if(i===0&&bar%8===0)bowl(mtof(86),t,.03);}
  function play(i,t){
    if(moodK==='gothic'){const c=bar%4,ch=CH[c];if(i===0)ch.forEach((m,k)=>pno(mtof(m),t+k*.08,S16*14,.027));if(i===0||i===8)tone(mtof(BASS[c]),t,S16*7,.09,'sine');if(i===10||i===14)pno(mtof(pick(PENTA)),t,S16*5,.026);return;}
    if(moodK==='courtyard')return playCourtyard(i,t);
    if(moodK==='alpine')return playFairy(i,t);
    if(moodK==='tropical')return playCottage(i,t);
    if(moodK==='fairy')return playFairy(i,t);
    if(moodK==='neon')return playNeon(i,t);
    if(moodK==='cottage')return playCottage(i,t);
    if(moodK==='focus')return playFocus(i,t);
    if(moodK==='arcade')return playChip(i,t);
    if(moodK==='cafe')return playCafe(i,t);
    if(moodK==='kitchen')return playKitchen(i,t);
    if(moodK==='tree')return playTree(i,t);
    if(moodK==='forest')return playForest(i,t);
    if(moodK==='safari')return playSafari(i,t);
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
      const sw=(step%2&&moodK!=='focus'&&moodK!=='arcade'&&moodK!=='tree'&&moodK!=='courtyard')?S16*(moodK==='cafe'?.3:.18):0;   // a little swing (jazzier in the café), none in the focus music, the chiptune or the treehouse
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
  return {start,stop,mood,get on(){return on;},get k(){return moodK;}};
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
function paintMusic(){document.getElementById('bMenu').classList.toggle('mute',!musicWanted);bMusic.classList.toggle('off',!musicWanted);bMusic.title=musicWanted?'Music off':'Music on';bMusic.setAttribute('aria-label',bMusic.title);}
paintMusic();
window.__music=()=>({wanted:musicWanted,on:Lofi.on,tune:Lofi.k,sound:Snd.state()});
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

