/* Burgermeister. An independent kiosk on the map. All scores are local to the player.
   The native dialog keeps taps off the garden. Its own styles are scoped to this counter. */
function openBurgermeister(){
    if(document.getElementById('bmGame'))return
    const host=document.createElement('dialog')
    host.id='bmGame';host.setAttribute('aria-label','Burgermeister')
    host.style.cssText='position:fixed;inset:0;margin:0;border:0;padding:0;max-width:none;max-height:none;overflow:hidden;background:#10241a;touch-action:manipulation'
    const wrap=document.createElement('div')
    const root=wrap.attachShadow({mode:'open'})
    host.append(wrap);document.body.append(host)
    const wordmark = i => `<svg class="wordmark" aria-label="Burgermeister" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 468 110" fill="#fff3d4">
  <!-- Lettering on the fascia. The letters follow a shallow arch. -->
  <defs>
  <path id="bmr${i}" d="M0 5 7 0l6 5 8-6 7 7-5 5-6-5-4 3v23l6 2 4-2 1 1-10 8-13-6 2-3V9z"/>
  <path id="bme${i}" fill-rule="evenodd" d="M1 7 17 0l11 12-17 12v7l9 4 7-4 1 1-12 10L0 35l1-5zm10-2v16l9-7z"/>
  </defs>
  <g transform="translate(3 41) rotate(-17)">
  <path fill-rule="evenodd" d="M0 14Q6 1 15 3L33 2Q17 12 23 30T15 54Q19 37 6 42Q7 36 14 35Q11 25 3 28Q5 21 13 21Q12 13 19 9Q4 8 0 14M13 68Q11 60 19 55Q29 47 25 30Q17 0 46 0C65 0 65 15 49 24Q68 20 64 48L42 61Q7 56 18 73Q12 74 13 68M34 7Q28 10 34 29L44 25Q56 6 34 7M34 32Q36 44 26 53Q35 49 49 54L53 50Q55 21 34 32"/>
  </g>
  <g transform="translate(72 38) rotate(-14)"><path d="M0 5 8 0l6 5v25l5 4 5-3V7l-3-3 8-5 7 6-2 3v23l5 4-8 6-7-7-10 7L4 34V9z"/></g>
  <use href="#bmr${i}" transform="translate(109 29) rotate(-11)"/>
  <g transform="translate(140 23) rotate(-8)"><path fill-rule="evenodd" d="M1 6 15 0l13 3 6-2-2 5-2 1v25q0 8 6 14l-2 4-11 7Q7 53 0 57l10-17-10-4 1-4zm10-1v27l6 3 3-2V8zm2 36-6 10q8-2 23 1l-9-16z"/></g>
  <use href="#bme${i}" transform="translate(178 18) rotate(-4)"/>
  <use href="#bmr${i}" transform="translate(209 16) rotate(-1)"/>
  <g transform="translate(238 15) rotate(3)"><path d="M0 6 8 0l6 5 10-5 9 6 11-6 8 7-1 24 5 5-8 6-7-6V10l-4-4-5 3v23l3 3-8 6-7-6 2-3V10l-4-4-5 3v23l3 3-8 6-7-6 2-3V9z"/></g>
  <use href="#bme${i}" transform="translate(296 20) rotate(8)"/>
  <path transform="translate(328 25) rotate(10)" d="m2 6 8-6 6 6-2 4v21l5 3-9 7-7-6 1-26zm3-10 4-10 9 1-11 9z"/>
  <path transform="translate(350 29) rotate(12)" fill-rule="evenodd" d="M0 7 13 0q14 6 17 0-1 4-10 14l10 5v15l-15 7Q3 36-1 41l12-16L0 20zm10-2v11l5 3 8-9zm4 16L5 33l15 3V24z"/>
  <path transform="translate(382 36) rotate(15)" d="M0 4 15-9V2h9v4h-9v24l7 4 4-2-10 9L3 35l2-3V6H0z"/>
  <use href="#bme${i}" transform="translate(408 43) rotate(17)"/>
  <use href="#bmr${i}" transform="translate(438 52) rotate(19)"/>
  </svg>`
    root.innerHTML=`<style>:host{
   --ink:#2a2430;--cream:#fff4d2;--green:#10241a;--gold:#ffcf55;
   --pixel:polygon(0 8px,4px 8px,4px 4px,8px 4px,8px 0,calc(100% - 8px) 0,calc(100% - 8px) 4px,calc(100% - 4px) 4px,calc(100% - 4px) 8px,100% 8px,100% calc(100% - 8px),calc(100% - 4px) calc(100% - 8px),calc(100% - 4px) calc(100% - 4px),calc(100% - 8px) calc(100% - 4px),calc(100% - 8px) 100%,8px 100%,8px calc(100% - 4px),4px calc(100% - 4px),4px calc(100% - 8px),0 calc(100% - 8px));
  }
  *{box-sizing:border-box;-webkit-tap-highlight-color:transparent}
  :host{display:block;position:relative;margin:0;background:#2a2430;color:var(--cream);font:700 18px/1.16 PxNum,"Pixelify Sans",monospace;overflow:hidden;user-select:none;-webkit-user-select:none}
  [hidden]{display:none!important}
  button{color:inherit;cursor:pointer;font:inherit;line-height:1;border:0;background:none;display:flex;align-items:center;justify-content:center;gap:.45em;padding:0;touch-action:manipulation}
  button:disabled{cursor:default}
  button:focus-visible{outline:3px solid white;outline-offset:-6px}
  button canvas,[data-pic] canvas{width:100%;height:auto;display:block;image-rendering:pixelated}
  [data-pic]{flex-shrink:0;display:block;width:1em}
  .sr{position:absolute;clip-path:inset(50%);height:1px;width:1px;overflow:hidden}
  #app{width:100vw;height:100vh;height:100dvh;overflow:hidden;position:relative}
  #kitchen{position:absolute;inset:0;isolation:isolate;overflow:hidden}

  .actions,.totals,.meter{display:flex;align-items:center;gap:clamp(10px,1vw,18px)}

  .bevel{--surface:var(--green);--rim:#649275;--light:#245639;--shade:#042219;position:relative;isolation:isolate;background:var(--ink);clip-path:var(--pixel);padding:0 20px 4px;transition:filter .12s,translate .1s}
  .bevel::before,.bevel::after{content:'';z-index:-1;position:absolute;inset:3px 3px 5px;background:var(--rim);clip-path:var(--pixel)}
  .bevel::after{inset:5px 5px 7px;background:var(--surface);box-shadow:inset 0 3px var(--light),inset 0 -4px var(--shade)}
  .square{width:clamp(47px,6.6dvh,60px);aspect-ratio:1;padding:0 0 3px}
  .square canvas,.square [data-pic]{width:49%}
  .square [data-pic] canvas{width:100%}

  .primary{--surface:#ffcc51;--rim:#ffe694;--light:#ffe482;--shade:#df891b;color:#082e21;text-shadow:0 2px #ffe996;font-size:clamp(23px,3.55dvh,36px);min-height:clamp(56px,8.7dvh,86px);padding:0 1.15em .16em;letter-spacing:-.035em}
  .primary:before{inset:4px 4px 6px;box-shadow:inset 0 -8px #96481a}
  .primary:after{inset:7px 7px 9px;box-shadow:inset 0 4px var(--light),inset 0 -6px var(--shade)}
  .primary [data-pic]{width:.85em}

  @media (hover:hover){button:hover:not(:disabled){filter:brightness(1.13);translate:0 -2px}}
  button:active:not(:disabled){translate:0 3px;filter:brightness(.93)}
  @media(max-aspect-ratio:4/5){

   .primary{font-size:clamp(23px,6.75vw,34px);min-height:clamp(60px,8.5dvh,74px)}

  }
  
  /* The window and the ingredient rail share the viewport. */
  #kitchen{display:flex;flex-direction:column;background:#06281e}
  header{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;gap:10px;flex-shrink:0;position:relative;z-index:3;height:calc(clamp(66px,10dvh,108px) + env(safe-area-inset-top));padding:env(safe-area-inset-top) max(2.8vw,16px,env(safe-area-inset-right)) 4px max(2.8vw,16px,env(safe-area-inset-left));background:#10241a;box-shadow:inset 0 3px #235640,0 3px #071820}
  .wordmark{width:clamp(185px,24dvh,318px);display:block;filter:drop-shadow(0 3px #101e17);max-height:100%}
  .actions{justify-content:flex-end}
  .totals{gap:clamp(18px,3.1vw,60px)}
  .meter{gap:.35em;font-size:clamp(21px,3dvh,32px);text-shadow:0 3px #03120f;letter-spacing:-.045em}
  .meter [data-pic]{width:1.12em}
  .meter [data-pic=burger]{width:1.45em}
  header .actions .meter{margin-right:1vw}
  #bar{position:absolute;inset:auto 0 0;height:5px;background:#011812}
  #bar i{display:block;height:100%;background:#ffcb54;transform-origin:left}
  .low #bar i{background:#f55546}
  .low #clock{color:#ff8269}
  #view{flex:1;min-height:0;position:relative;container-type:size;isolation:isolate;overflow:hidden}
  #queue{position:absolute;display:flex;align-items:flex-end;justify-content:center;left:0;right:0;bottom:25.65%;gap:3.3cqw;pointer-events:none}
  #guest{position:relative;flex:none;width:min(28cqw,52cqh);aspect-ratio:1/0.93;overflow:visible}
  #reaction{position:absolute;right:2%;top:6%;width:20%;transform:rotate(12deg)}
  #reaction canvas{width:100%;image-rendering:pixelated}
  #guest.delighted #reaction{animation:yay .55s steps(7) both}
  @keyframes yay{from{transform:translate(-20%,25%) scale(.6)}to{transform:translate(20%,-46%) scale(1.25)}}
  .speech{align-self:center;position:relative;width:min(38cqw,68cqh);background:var(--cream);color:#103227;box-shadow:0 5px var(--ink),0 -5px var(--ink),5px 0 var(--ink),-5px 0 var(--ink),0 10px #08162688,inset 0 -5px #ceb78d;margin-bottom:5cqh;filter:drop-shadow(0 3px #0e171c91);font-size:clamp(18px,min(2.1cqw,4.4cqh),34px);text-align:center;letter-spacing:-.03em}
  .speech:before,.speech:after{position:absolute;content:'';right:100%;top:56%;width:1.15em;height:1.15em;background:var(--ink);clip-path:polygon(0 40%,35% 40%,35% 20%,66% 20%,66% 0,100% 0,100% 100%,66% 100%,66% 80%,35% 80%,35% 60%,0 60%)}
  .speech:after{background:var(--cream);margin-right:-.32em}
  .tab{display:flex;align-items:center;justify-content:center;gap:.48em;padding:.45em .3em;background:#1f5a2e;color:var(--cream);border-bottom:3px solid #082417}
  #guestName{background:#08191a;color:#ff7356;padding:.12em .34em .2em;font-size:.81em;line-height:1;letter-spacing:.045em;text-shadow:0 0 6px #ff6b44aa;box-shadow:inset 0 0 0 2px #273932}
  #steps{display:flex;justify-content:center;gap:.22em;padding:.45em .42em .3em;align-items:stretch}
  .item{position:relative;min-width:0;width:2.55em;background:#ebd9b4;box-shadow:inset 0 -3px #d8c29a;display:grid;place-items:center;min-height:1.78em;padding:.25em .08em;clip-path:polygon(0 3px,3px 3px,3px 0,calc(100% - 3px) 0,calc(100% - 3px) 3px,100% 3px,100% calc(100% - 3px),calc(100% - 3px) calc(100% - 3px),calc(100% - 3px) 100%,3px 100%,3px calc(100% - 3px),0 calc(100% - 3px))}
  .item canvas{width:100%;image-rendering:pixelated;display:block}
  .item canvas+canvas{display:none;position:absolute;width:60%;max-height:100%;max-width:1.35em}
  .item.next{background:#ffdb65;box-shadow:inset 0 0 0 3px #e59624}
  .item.done{background:#c9e6ad;box-shadow:inset 0 -3px #8fbb82}
  .item.done canvas:first-child{opacity:.25}
  .item.done canvas+canvas{display:block}
  #hint{font-size:.77em;padding-bottom:.78em;line-height:1.3}
  #hint.bad{color:#ae261a}
  .enter{animation:enter .13s steps(7) both}
  @keyframes enter{from{transform:translateY(12px);opacity:0}to{transform:none;opacity:1}}
  #queue.out{animation:gone .11s .19s steps(5) forwards}
  @keyframes gone{to{opacity:0;translate:0 10px}}
  #board{position:absolute;width:min(38cqw,61cqh);height:16%;bottom:6%;left:50%;transform:translateX(-50%);pointer-events:none;filter:drop-shadow(0 4px 0 #2c203689)}
  #paper{position:absolute;inset:0;clip-path:polygon(11% 1%,88% 1%,100% 100%,0 100%);background:linear-gradient(164deg,transparent 65%,#8d70321a 65%),#f7eacb;box-shadow:inset 0 -4px #c5ac8b;overflow:hidden}
  #stack{width:52%;height:auto;aspect-ratio:1;left:24%;position:absolute;bottom:23%;transform:scale(var(--size));transform-origin:50% 100%;filter:drop-shadow(0 4px 0 #69392655)}
  #stack canvas{display:block;position:absolute;width:100%;left:0;image-rendering:pixelated;animation:drop .12s cubic-bezier(.15,.83,.44,1.3) both}
  @keyframes drop{from{translate:0 -90%;opacity:.1}to{translate:none;opacity:1}}
  #board.out #stack{animation:pass .14s .16s ease-in both}
  @keyframes pass{to{opacity:0;transform:translateY(-46%) scale(.55)}}



  #station{background:#10241a;box-shadow:inset 0 3px #56755a,0 -4px #071820;display:flex;flex-shrink:0;justify-content:center;gap:clamp(10px,1.7vw,32px);padding:clamp(10px,2.1dvh,26px) max(env(safe-area-inset-right),2vw) max(env(safe-area-inset-bottom),2.2dvh) max(env(safe-area-inset-left),2vw)}
  #trays{display:grid;grid-template-columns:repeat(9,minmax(0,1fr));gap:clamp(5px,.72vw,12px);width:min(74vw,113dvh,1110px)}
  .food,#speed{flex-direction:column;letter-spacing:-.03em;gap:.32em;min-width:0;height:clamp(84px,13.4dvh,155px);padding:0 6px 6px;font-size:clamp(16px,min(1.6vw,2.5dvh),26px)}
  .food{--surface:#fff1cf;--light:#fffadf;--shade:#daba89;--rim:#d2a96f;color:#122c22}
  .food canvas{width:85%;max-height:55%;object-fit:contain;filter:drop-shadow(0 3px #80411a24)}
  .food.assist{--surface:#ffec96;--rim:#ffe06a;--shade:#e9a443;background:#fdbd3a}
  .food.shake{animation:shake .28s steps(6)}
  @keyframes shake{20%,60%{translate:-4px 0;--surface:#ffa08a}40%,80%{translate:4px 0;--surface:#ffb39e}}
  #speed{width:min(16vw,24dvh,220px);min-height:0;font-size:clamp(17px,min(2vw,3dvh),32px);gap:.19em}




  .sheet{clip-path:var(--pixel);background:var(--ink);padding:5px}

  .body{text-align:center;background:var(--cream);padding:clamp(16px,3vw,26px);box-shadow:inset 0 -5px #c9ab7f}
  h2{font-size:clamp(27px,5dvh,40px);margin:0 0 .4em;letter-spacing:-.04em}
  #content{font-size:18px;font-weight:500;line-height:1.35;letter-spacing:-.024em}
  #content p{margin:.75em 0}
  #content b{font-weight:700}
  #content small{display:block;color:#495343;margin:8px 0;font-size:14px}
  #buttons{padding-top:12px;display:grid;gap:2px}
  #buttons button{font-size:22px;min-height:60px}
  #buttons .textBtn{font-size:18px;min-height:44px}

  dl{display:grid;grid-template-columns:1fr auto;text-align:left;gap:9px;padding:15px 0;border-block:2px dashed #c3ad81;margin:.7em 0}
  dd,.big{font-weight:700}
  .big{font-size:28px;color:#0f6546}
  @media (pointer:coarse){#content .keyboard{display:none}}
  @media(max-aspect-ratio:6/5){

   #guest{width:min(36cqw,42cqh)}
   .speech{width:50cqw;font-size:clamp(17px,3.2cqw,26px)}
   #board{width:min(62cqw,58cqh)}
  }
  @media(max-width:900px){
   header{padding-inline:max(12px,env(safe-area-inset-left));gap:5px}
   .wordmark{width:24vw}
   .meter{font-size:20px}
   .totals{gap:14px}
   header .actions{gap:6px}
   header .square{width:44px}
   header .actions .meter{margin-right:6px}
   .food{font-size:clamp(14px,1.9vw,17px)}
  }
  @media(max-width:710px) and (orientation:portrait),(max-aspect-ratio:4/5){
   header{height:calc(clamp(60px,8.35dvh,92px) + env(safe-area-inset-top));padding-inline:10px}
   header .actions [data-action=sound],header .meter:has([data-pic=burger]){display:none}
   header .wordmark{width:clamp(110px,34vw,215px)}
   .totals{display:contents}
   .meter{position:absolute;left:12px;font-size:clamp(16px,4.6vw,25px)}
   #clock{top:calc(11% + env(safe-area-inset-top))}
   #clock+.meter{bottom:15%}
   header{grid-template-columns:1fr}
   header .wordmark{justify-self:center}
   header .actions{position:absolute;right:10px;bottom:calc((100% - env(safe-area-inset-top) - 44px)/2)}

   #queue{gap:4.7cqw;justify-content:space-between;padding:0 4cqw 0 0}
   #guest{width:37.5cqw;max-width:39cqh}
   .speech{width:54cqw;font-size:clamp(16px,4.4cqw,27px);margin-bottom:13cqh}
   #steps{gap:3px;padding:.47em .34em .36em}
   .tab{padding:.49em .26em;gap:.3em}
   #hint{font-size:max(15px,.84em)}
   #guestName{font-size:.77em}
   #steps.long{display:grid;grid-template-columns:repeat(4,1fr);gap:4px}
   #steps.long .item{width:100%;min-height:1.5em}
   #board{width:min(75cqw,56cqh)}
   #stack{width:61%;left:19.5%}
   #station{flex-direction:column;align-items:center;padding:1.45dvh 2.7vw max(1.5dvh,env(safe-area-inset-bottom));gap:.9dvh}
   #trays{grid-template-columns:repeat(3,1fr);width:min(100%,65dvh);gap:.7dvh 1.25vw}
   .food{height:clamp(58px,9.3dvh,114px);font-size:clamp(15px,4.2vw,22px);gap:1px}
   .food canvas{max-height:54%;width:81%}
   #speed{width:min(100%,65dvh);height:clamp(48px,6.8dvh,80px);flex-direction:row;font-size:clamp(19px,5vw,25px);gap:.5em}


   .speech:before,.speech:after{top:65%}
  }
  @media(max-width:370px) and (orientation:portrait){
   #hint{font-size:14px}
   .speech{font-size:15px}
   .food{font-size:14px}
   #trays{gap:3px}
   #station{gap:4px}
   .meter{left:8px;font-size:16px}
  }
  @media(orientation:landscape) and (max-height:600px){
   header{height:49px;padding-inline:max(13px,env(safe-area-inset-left))}
   header .wordmark{width:156px}
   header .square{width:42px}
   .meter{font-size:18px}
   #station{padding-top:7px;padding-bottom:max(6px,env(safe-area-inset-bottom));gap:6px}
   .food,#speed{height:clamp(60px,16.3dvh,84px);font-size:clamp(14px,1.97vw,18px);gap:.12em}
   #trays{width:77vw;gap:3px}
   .food canvas{max-height:48%}
   #speed{width:16vw}

   .speech{font-size:clamp(16px,2.38vw,23px);width:38cqw;margin-bottom:2cqh}
   #hint{font-size:.88em;padding-bottom:.5em}
   #guest{width:min(27cqw,58cqh)}
   .tab{padding:.31em}
   #steps{padding:.34em;gap:.2em}
   .item{min-height:1.45em}
   header .actions [data-action=sound]{display:none}
   #stack{width:61%;left:19.5%}
   #content p{font-size:16px}

  }
  @media(max-width:680px) and (orientation:landscape){
   .food,#speed{font-size:13px}
   #station{padding-inline:5px}
   #trays{width:81vw}
   header .actions .meter{display:none}
   #speed{width:17vw}
  }
  .paused *{animation-play-state:paused!important}
  @media(prefers-reduced-motion:reduce){*,*::after,*::before{animation-duration:1ms!important;animation-iteration-count:1!important;transition:none!important}}
  #guestName{font-size:.92em;letter-spacing:.07em;padding-block:.05em}
  #queue .speech{margin:0;position:relative;align-self:flex-end;bottom:19.2cqh}
  #queue{left:-5%}
  #hint{padding-inline:3px}
  #clock b{min-width:2.4em}
  @media (max-aspect-ratio:6/5){
   #queue{left:0}
   #queue .speech{bottom:18.5cqh}
  }
  @media (max-width:710px) and (orientation:portrait),(max-aspect-ratio:4/5){
   #guest{width:44cqw;max-width:44cqh}
   #queue .speech{position:absolute;right:4%;bottom:21.5cqh}
   #queue .speech:after,#queue .speech:before{top:73%}
   #board{left:55%}

  }
  @media(max-height:600px) and (orientation:landscape){
   #queue .speech{bottom:17cqh}
   #queue{left:-3%}
   #board{bottom:4%;width:min(37cqw,52cqh)}
  }
  @media(max-height:380px) and (orientation:landscape){
   #queue .speech{bottom:15cqh}
   #steps{padding:.2em}
   .item{min-height:1em}
   #hint{padding-bottom:.3em}
  }

  #street{position:absolute;inset:0;display:block;width:100%;height:100%;image-rendering:pixelated;z-index:-1}

  .wordmark{filter:drop-shadow(0 2px #1d1924)}
  .meter,.square,.food,#speed{color:#fffdf7;text-shadow:2px 2px #2a2430,-2px -2px #2a2430,2px -2px #2a2430,-2px 2px #2a2430,0 3px #2a2430}

  #app{background:#10241a}
  header{background:#10241a;box-shadow:inset 0 -7px #1f5a2e}
  #guest{aspect-ratio:21/23;max-width:42cqh}
  #who{width:100%;height:100%;image-rendering:pixelated;display:block}
  #queue .speech{filter:none;background:#fffdf7;border:none;box-shadow:0 4px #2a2430,0 -4px #2a2430,4px 0 #2a2430,-4px 0 #2a2430,0 7px #1d192460}
  #queue .speech:after{background:#fffdf7}
  #queue .speech:before{background:#2a2430}
  #queue .tab{background:#fffdf7;border:0;color:#2a2430;padding-bottom:.12em}
  #steps{padding-bottom:.3em}
  #steps .item{background:none;box-shadow:none}
  #steps .item.next{box-shadow:inset 0 -3px #f2a03a}
  #steps .item.done{background:#b8e0a8}
  #guestName{font-size:.88em;letter-spacing:0;color:#fffdf7;background:#1f5a2e;box-shadow:none;text-shadow:none}
  #hint{color:#1f5a2e}
  #hint.bad{color:#d9483b}
  #paper{background:#fffdf7;box-shadow:inset 0 -3px #d9c4a3}
  #paper svg{position:absolute;left:3%;bottom:8%;width:21%;filter:none;fill:#1f5a2e}
  #station{background:#1f5a2e;box-shadow:inset 0 3px #10241a;position:relative}
  .food,#speed{padding:0;flex-direction:column;position:relative}
  .food canvas{filter:drop-shadow(1px 2px #10241a) drop-shadow(-1px -1px #10241a);max-width:108px}
  .food.assist{color:#ffd23f;background:none}
  .food.assist canvas{animation:hop .65s steps(3) infinite}
  @keyframes hop{50%{transform:translateY(-4px)}}
  .food.shake{color:#f4a7b9}



  #modal{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:5;background:#1d192480;padding:12px}
  .sheet{max-height:100%;overflow:auto;width:min(380px,100%);color:#2a2430}
  .body{padding:18px}
  .body h2{margin-bottom:10px}
  #buttons button{min-height:50px}
  #buttons .textBtn{min-height:42px}
  #content p{font-size:16px}
  #content small{font-size:14px}
  @media (max-width:710px) and (orientation:portrait),(max-aspect-ratio:4/5){
   #queue .speech{bottom:19.2cqh}
   #guest{max-width:41cqh}
   #station{padding-top:.6dvh;gap:.45dvh;padding-bottom:max(.8dvh,env(safe-area-inset-bottom))}
   #trays{gap:0}
   .food{gap:4px}
   .food canvas{max-height:49%;max-width:100px}
   #speed{flex-direction:row;background:#10241a;width:calc(100% + 5.4vw);margin-bottom:-.8dvh;color:#fffdf7}



   #board{left:54%;width:min(68cqw,52cqh)}
   #queue .speech:before,#queue .speech:after{top:68%}
  }
  @media (max-height:570px){

  }

  @media (max-width:380px) and (orientation:portrait){
   #burgerName{font-size:14px}
   #guestName{font-size:13px}
  }
  @media (max-height:430px) and (orientation:landscape){
   #queue .speech{bottom:11cqh;font-size:15px}
   #steps.long .item{min-width:0}
   .sheet{touch-action:pan-y}
   #app #buttons button{min-height:40px}
   .body{padding:10px}
   #content p{font-size:14px;margin:6px 0}
  }

  #sides{position:absolute;inset:auto 5% 22%;display:flex;align-items:end;justify-content:center;gap:3%}
  #sides canvas{width:39%;image-rendering:pixelated;filter:drop-shadow(0 3px #4a383055);animation:drop .12s ease-out}
  #board.out #sides{animation:pass .14s .16s ease-in both}
  #board.combo #stack{left:6%;width:54%}
  #board.combo #sides{justify-content:end;right:6%}
  #steps .item canvas:first-child{max-height:1.75em;object-fit:contain}
  #guestName{flex-shrink:0}
  #hint{padding-inline:6px;text-wrap:balance}
  #trays button.side canvas{max-height:53%}
  #trays button.side .label{font-size:.93em}
  @media (orientation:landscape) and (max-width:1000px){
    #trays button.side .label{font-size:.84em}
  }
  #burgerName{text-wrap:balance}
  #burgerName{line-height:1.05;text-align:center}
  #trays .food{font-size:clamp(12px,1.28vw,19px)}
  #trays button:nth-child(n+7){--surface:#b8e0a8;--shade:#7dc46c}
  #trays button.assist{--surface:#f2d16b;--shade:#f2a03a}
  @media (max-width:710px) and (orientation:portrait),(max-aspect-ratio:4/5){
    #trays .food{height:clamp(49px,7.9dvh,91px);font-size:clamp(14px,4vw,21px);gap:1px}
    #trays .food canvas{max-height:47%}
    #trays button:nth-child(n+7) canvas{max-height:54%}
    #steps{padding-block:.24em}
    #steps .item{padding-block:.15em}
  }
  @media (orientation:landscape) and (max-width:1000px){
    #station{gap:4px;padding-inline:5px}
    #trays{width:85vw;gap:1px}
    #speed{width:12vw}
    #trays .food{font-size:clamp(10px,1.45vw,14px)}
  }
  #line canvas{image-rendering:pixelated}
  #speed{display:flex;align-items:center;justify-content:center;background:#10241a;gap:5%;font-size:clamp(14px,1.8vw,22px);color:#fffdf7}
  #chain{display:flex;align-items:center;gap:6px;white-space:nowrap}
  #chain i{background:#ffd23f;width:.77em;height:1.04em;clip-path:polygon(45% 0,100% 0,63% 39%,96% 39%,20% 100%,40% 56%,0 56%)}
  #track{display:block;width:78%;height:10px;background:#1f5a2e}
  #fuel{display:block;width:100%;height:100%;background:#ffd23f;transform-origin:left}
  #speed.fading #fuel{background:#f2a03a}
  #multi{font-size:1.4em;color:#ffd23f}
  #speed.hot{background:#6b4430}
  #speed.hot #fuel{background:#fffdf7}
  .boost{animation:boost .29s steps(5)}
  @keyframes boost{40%{transform:scale(1.38)}}
  #double{display:none;position:absolute;bottom:0;left:50%;transform:translate(-50%,35%);background:#d9483b;color:white;padding:2px 9px;font-size:clamp(13px,2dvh,20px);z-index:4}
  .low #double{display:block}
  #burst{position:absolute;left:50%;bottom:24%;z-index:3;pointer-events:none}
  #burst span{position:absolute;left:0;bottom:0;transform:translateX(-50%);white-space:nowrap;font-size:clamp(19px,5.4cqh,34px);color:#ffd23f;text-shadow:2px 2px #2a2430,-2px -2px #2a2430,-2px 2px #2a2430,2px -2px #2a2430;animation:scoreFly .59s ease-out both}
  #burst .loss{color:#f4a7b9}
  @keyframes scoreFly{0%{translate:0 8px}65%{opacity:1}100%{translate:0 -16cqh;opacity:0}}
  #steps .item.next{background:#f2d16b;box-shadow:inset 0 -3px #f2a03a}
  #steps .item.done canvas:first-child{opacity:.22}
  #trays .food{color:#2a2430;text-shadow:0 1px #fffdf7;letter-spacing:-.04em;padding-block:2px 5px}
  #trays button.side .label{font-size:.96em}
  @media (max-width:710px) and (orientation:portrait),(max-aspect-ratio:4/5){
    #speed{flex-direction:row;gap:4%;font-size:clamp(16px,4.7vw,23px)}
    #track{width:43%}
    #chain{width:5.15em}
    #multi{width:1.6em}
    #trays .food{gap:2px}
    #queue .speech{bottom:18cqh}
  }
  @media (orientation:landscape) and (max-height:500px){
    #speed{font-size:12px}
    #speed #track{height:6px}
  }

  #line{position:absolute;bottom:25.5%;left:50%;transform:translateX(-50%);width:min(99%,119cqh);display:flex;justify-content:space-around;align-items:end;z-index:1}
  .seat{width:31%;position:relative;display:flex;align-items:center;flex-direction:column;justify-content:end;gap:3.3cqh;background:none;padding:0;overflow:visible}
  .seat .face{width:min(100%,25cqh);height:auto;display:block}
  .wish{--paper:#fffdf7;position:relative;background:var(--paper);width:94%;max-width:23cqh;display:flex;flex-direction:column;align-items:center;gap:.45cqh;padding:.7cqh 0 1cqh;box-shadow:0 3px #282338,0 -3px #282338,3px 0 #282338,-3px 0 #282338}
  .seat[aria-pressed=true] .wish{--paper:#ffe27c}
  .wish:before,.wish:after{content:'';position:absolute;top:100%;left:50%;transform:translateX(-50%);width:4cqh;height:2.5cqh;background:#282338;clip-path:polygon(0 0,100% 0,100% 50%,75% 50%,75% 75%,60% 75%,60% 100%,40% 100%,40% 75%,25% 75%,25% 50%,0 50%)}
  .wish:after{background:var(--paper);margin-top:-3px}
  .mini{display:flex;width:100%;justify-content:center;align-items:center;height:8cqh;gap:2%}
  .mini canvas{width:44%;height:100%;object-fit:contain}
  .mini .made{opacity:.35}
  .tip{width:79%;height:max(3px,.9cqh);background:#d1ae80;z-index:1}
  .tip i{display:block;height:100%;background:#42894b;transform-origin:left}
  .seat.delighted .face{animation:yay .3s steps(5) both}
  #recipe{position:absolute;left:50%;transform:translateX(-50%);top:1.75%;width:min(95%,102cqh);height:14%;background:#10241af2;color:#fffdf7;box-shadow:0 3px #16142b;display:grid;grid-template-columns:47% 53%;grid-template-rows:1fr 1fr;align-items:center;text-align:center;font-size:clamp(12px,min(3.55cqw,3.3cqh),23px);line-height:1.05}
  #recipe #steps{grid-area:1/2/3/3;display:flex;align-items:center;gap:2px;padding:0 3%;height:74%;margin-right:4%;background:#fffaf0}
  #recipe #steps .item{width:3.1em;min-width:0;height:88%;padding:0}
  #recipe #steps .item canvas:first-child{max-height:2em}
  #recipe #guestName{display:none}
  #recipe #burgerName{font-size:1em;color:#fffdf7}
  #recipe #hint{padding:0 3px;color:#ffe27c;font-size:1em}
  #recipe #hint.bad{color:#ff9797}
  #board{left:50%}
  #burst{bottom:15%;left:74%}

  /* A single ticket, with matching numbers on the prep keys. */
  #recipe{background:#fffae9;color:#16382b;box-shadow:inset 0 -3px #ddc69b;clip-path:var(--pixel);height:14%;grid-template-columns:46% 54%;grid-template-rows:46% 54%;font-size:clamp(12px,min(3.55cqw,3.55cqh),23px)}
  #recipe>div:first-child{align-self:end;padding:0 3px}
  #recipe #burgerName{color:#254638;font-size:.95em}
  #recipe #hint{color:#134532;font-size:1.15em;letter-spacing:0}
  #recipe #hint.bad{color:#b52428}
  #recipe #steps{border-left:2px dashed #ceb88f;background:none;margin:0;padding:0 4%;gap:3px}
  #recipe #steps .item{height:92%;background:#efdfbf}
  #recipe #steps .item.next{background:#ffcf55}
  #recipe #steps .item.done{background:#abd399}
  .meter,#speed,#trays .food{text-shadow:none;letter-spacing:0}
  #line,#recipe{transform:none;left:0;right:0;margin:auto}
  .wish{box-shadow:inset 0 -3px #dbc59f;clip-path:var(--pixel);padding-bottom:1.35cqh;width:100%;max-width:24cqh}
  .seat{filter:drop-shadow(0 2px #252238) drop-shadow(0 -2px #252238) drop-shadow(2px 0 #252238) drop-shadow(-2px 0 #252238)}
  .wish:before,.wish:after{display:none}
  .seat:after{content:'';position:absolute;top:11cqh;width:4cqh;height:2.4cqh;background:#fffdf7;clip-path:polygon(0 0,100% 0,100% 40%,76% 40%,76% 70%,62% 70%,62% 100%,38% 100%,38% 70%,24% 70%,24% 40%,0 40%)}
  .seat[aria-pressed=true]:after{background:#ffe27c}
  .seat[aria-pressed=true] .wish{box-shadow:inset 0 -3px #ec9f3b}
  .tip{width:76%;background:#d9c4a3}
  .tip i{background:#398452}
  #station{background:#123728;box-shadow:inset 0 3px #09241b}
  #trays .food{--surface:#fff3d8;--shade:#d7b583;background:#0a201c;gap:2px;color:#192f26;padding:2px 3px 6px}
  #trays .food:before{inset:2px 2px 4px;background:var(--surface);box-shadow:inset 0 -3px var(--shade),inset 0 2px #fff9}
  #trays .food:after{display:none}
  #trays .food canvas{filter:none;animation:none;max-width:72%;max-height:48%}
  #trays .food.assist{--surface:#ffd454;--shade:#e7952b;background:#ffdd75}
  #trays .food.finished{--surface:#bad8ac;--shade:#85af79}
  #trays .food.finished canvas{opacity:.55}
  .rank{display:grid;place-items:center;position:absolute;top:10%;left:5%;width:1.28em;height:1.28em;line-height:1;background:#664d37;color:white;font-size:.9em;clip-path:polygon(0 3px,3px 3px,3px 0,calc(100% - 3px) 0,calc(100% - 3px) 3px,100% 3px,100% calc(100% - 3px),calc(100% - 3px) calc(100% - 3px),calc(100% - 3px) 100%,3px 100%,3px calc(100% - 3px),0 calc(100% - 3px))}
  .assist .rank{background:#153d2d}
  .finished .rank{background:#337438}
  #trays .food:has(.rank) canvas{max-width:58%}
  #trays .food:active{translate:0 2px;filter:brightness(.91)}
  #speed{background:#0d281e}
  #track{background:#34614b;box-shadow:0 0 0 2px #071d17}
  #board,#stack,#sides canvas{filter:none}
  #paper{background-color:#fffaf0;box-shadow:inset 0 -4px #d4b28a}
  #recipe #hint,#recipe #burgerName{white-space:nowrap}
  #recipe #hint.wide{font-size:min(.94em,3.2cqw)}
  #recipe #burgerName{font-size:min(.94em,3.22cqw)}
  #recipe #hint{max-width:100%}
  .seat .face{width:min(97%,24cqh)}
  #trays .food .label{white-space:nowrap}
  #trays button.side .label{letter-spacing:-.02em}
  @media (max-width:710px) and (orientation:portrait),(max-aspect-ratio:4/5){
    #station{padding-top:1dvh;padding-inline:2vw;gap:.8dvh}
    #trays{gap:clamp(2px,.55dvh,6px) 1vw}
    #trays .food{font-size:clamp(13px,3.85vw,21px);height:clamp(48px,8.05dvh,92px)}
    #trays button.side .label{font-size:.94em}
    #trays .food canvas{max-height:49%}
    #trays .food:has(.rank) canvas{margin-left:7%}
    #speed{width:100vw}
  }
  @media (orientation:landscape) and (max-height:500px){
    #recipe{width:116cqh;font-size:10px}
    .rank{font-size:10px}
  }

  /* Prep bench. The entire area around each sprite accepts touch. */
  #trays{position:relative;isolation:isolate;touch-action:none;gap:0;user-select:none;-webkit-touch-callout:none}
  #bench{position:absolute;inset:0;width:100%;height:100%;image-rendering:pixelated;z-index:-1;pointer-events:none}
  #trays button.food{background:none;clip-path:none;cursor:grab;color:#fffbeb;padding:0;gap:0;font-size:clamp(12px,min(1.45vw,2.4dvh),21px);touch-action:none}
  #trays button.food.assist,#trays button.food.finished{background:none}
  #trays button.food:before,#trays button.food:after{display:none}
  #trays button.food .label{background:#342439ed;font-size:.95em;padding:1px .55em 3px;clip-path:polygon(0 3px,3px 3px,3px 0,calc(100% - 3px) 0,calc(100% - 3px) 3px,100% 3px,100% calc(100% - 3px),calc(100% - 3px) calc(100% - 3px),calc(100% - 3px) 100%,3px 100%,3px calc(100% - 3px),0 calc(100% - 3px));white-space:nowrap;letter-spacing:-.02em}
  #trays button.food canvas,#trays button.food:has(.rank) canvas{max-width:76%;max-height:58%;margin:0;width:78%;height:55%;object-fit:contain;pointer-events:none}
  #trays button.food.side canvas{height:61%;max-height:61%}
  #trays button.food[data-key^=fries] canvas{transform:translateY(-5%)}
  #trays button.food.assist .label{color:#281b19;background:#ffda5e}
  #trays button.food.assist canvas{filter:drop-shadow(0 2px #ffd454) drop-shadow(0 -2px #ffd454) drop-shadow(2px 0 #ffd454) drop-shadow(-2px 0 #ffd454)}
  #trays button.food .rank{background:#231e2b;color:#fff;left:4%;top:9%;font-size:.98em}
  #trays button.food.assist .rank{background:#ffda5e;color:#26192a}
  #trays button.food.finished .rank{background:#1f5a2e}
  #trays button.food.picked canvas{opacity:.3}
  #trays button.food.picked .rank{background:#1f5a2e;color:white}
  #carry{position:fixed;z-index:4;pointer-events:none;display:flex;flex-direction:column-reverse;align-items:center;transform:translate(-50%,calc(-100% - 14px));filter:drop-shadow(0 4px #28233866)}
  #carry canvas{width:clamp(72px,22vw,132px);height:auto;image-rendering:pixelated;margin-top:-9px}
  #carry canvas.extra{width:clamp(40px,12vw,70px)}
  #carry b{background:#10241a;color:#ffda5e;white-space:nowrap;padding:3px 8px;font-size:15px;margin-bottom:12px}
  #board.target #paper{background:#fff1b1;box-shadow:inset 0 0 0 4px #ffcf55}
  #board.over #paper{background:#b8e0a8}
  #board.target:after{content:'↓';position:absolute;top:-18%;right:12%;color:#173e28;background:#ffd454;padding:0 6px;font-size:22px}
  @media (max-width:710px) and (orientation:portrait),(max-aspect-ratio:4/5){
    #station{padding-top:.45dvh;padding-inline:0;gap:.22dvh}
    #trays{width:min(100%,72dvh);grid-template-columns:31% 33% 36%}
    #trays button.food{font-size:clamp(13px,min(3.9vw,2.3dvh),21px);height:clamp(50px,8.65dvh,100px)}
    #trays button.food.side .label{font-size:.88em}
    #trays button.food .rank{left:6%;top:12%}
    #trays button.food:has(.rank) canvas{max-width:63%;margin-left:7%}
  }
  @media (orientation:landscape) and (max-height:500px){
    #trays button.food{font-size:clamp(9px,1.3vw,12px)}
    #trays button.food .rank{left:0;top:3%}
  }
  </style>
  <div id="app">
  <section id="kitchen" aria-label="Burger counter">
   <header>
     <div class="totals">
       <span class="meter" id="clock"><span data-pic="clock"></span><b id="seconds">1:00</b></span>
       <span class="meter" aria-label="Points"><span data-pic="trophy"></span><b id="points">0</b></span>
     </div>
     ${wordmark(1)}

     <div class="actions">
       <div class="meter" aria-label="Orders served"><span data-pic="burger"></span><b id="served">0</b></div>
       <button class="square" data-action="pause" aria-label="Pause"><span data-pic="pause"></span></button>
     </div>
     <span id="double">2× POINTS</span><div id="bar"><i></i></div>
   </header>
   <div id="view">
     <canvas id="street"></canvas>
     <div id="line" aria-label="Switch customers"></div>
     <div id="burst" aria-hidden="true"></div>
     <div id="recipe">
       <div><span id="guestName"></span> <strong id="burgerName"></strong></div>
       <div id="steps"></div><div id="hint" role="status"></div>
     </div>
     <div id="board">
       <div id="paper">${wordmark(2)}
  </div><div id="stack" aria-label="Your burger"></div><div id="sides"></div>
     </div>
   </div>
   <div id="station">
     <div id="trays" aria-label="Ingredients"></div>
     <div id="speed">
       <span id="chain"><i></i><b id="hits">Combo</b></span>
       <span id="track"><i id="fuel"></i></span>
       <strong id="multi">×1</strong>
     </div>
   </div>
  </section>
  <div id="modal" role="dialog" aria-labelledby="modalTitle" hidden><div class="sheet"><div class="body">
   <h2 id="modalTitle"></h2><div id="content"></div><div id="buttons"></div>
  </div></div>
  </div>
  `
  // Each topping has the same 80-pixel base, so the stack and recipe use identical art.
  const pictures = new Map()
  const ink='#34192a', toast='#822d12', bun='#ed8018', gold='#ffb632', cream='#fff5cf'
  function surface(w,h){
    const c=document.createElement('canvas')
    c.width=w;c.height=h
    return c
  }
  function draw(c){
    const ctx=c.getContext('2d')
    const box=(x,y,w,h,color)=>{ctx.fillStyle=color;ctx.fillRect(Math.round(x),Math.round(y),w,h)}
    function oval(cx,cy,rx,ry,col){
      for(let i=-ry; i<=ry;i++){
        const n=Math.round(rx*Math.sqrt(1-i*i/((ry+.28)**2)))
        box(cx-n,cy+i,n*2+1,1,col)
      }
    }
    function line(x,y,x1,y1,w,col){
      const len=Math.max(Math.abs(x1-x),Math.abs(y1-y),1)
      for(let i=0;i<=len;i++) box(x+(x1-x)*i/len,y+(y1-y)*i/len,w,w,col)
    }
    const rect=(x,y,w,h,b,col)=>{
      box(x+b,y,w-2*b,h,col);box(x,y+b,w,h-2*b,col)
    }
    return {box,oval,line,rect}
  }
  function ingredient(kind){
    const h={base:21,top:32,patty:20,cheese:20,salad:23,bacon:18,onion:18,pickle:18}[kind]
    const c=surface(80,h)
    const {box,oval,line,rect}=draw(c)
    let seed=127
    const rnd=(n)=>(seed=seed*16807%2147483647)%n
    if(kind==='base'){
      oval(40,13,35,7,ink);rect(4,5,73,11,2,ink)
      oval(40,12,34,6,toast);rect(6,5,69,9,1,toast)
      oval(40,11,33,6,bun);box(6,8,66,5,bun)
      oval(40,8,36,7,ink);oval(40,8,34,6,gold)
      oval(40,8,31,5,'#ffdb7b');oval(40,8,28,4,'#e8903a')
      oval(40,8,25,3,'#fee6a0')
      box(11,14,9,1,'#ffdc7e');box(21,15,12,1,gold)
      for(let i=0;i<24;i++)box(15+rnd(50),6+rnd(5),1+rnd(2),1,'#d78436')
      oval(37,8,17,2,cream);oval(46,8,12,1,'#ee4926')
    }
    if(kind==='top'){
      for(const [x,y,w,l,color] of [[40,22,36,21,ink],[40,22,34,19,toast],[39,21,33,18,bun],[37,19,30,16,gold],[34,15,22,11,'#ffd56a']]){
        for(let j=0;j<=l;j++){
          const a=Math.round(w*Math.sqrt(1-j*j/((l+.24)**2)))
          box(x-a,y-j,a*2+1,1,color)
        }
      }
      oval(40,24,36,7,ink);oval(40,23,34,6,toast);oval(39,22,33,5,bun)
      oval(37,20,30,5,'#f99319');oval(35,16,27,6,gold)
      oval(34,12,20,6,'#ffcc54');oval(26,10,9,3,'#ffe184')
      // A shiny brioche crown.
      line(19,13,28,8,2,'#f6ead2');box(28,8,7,1,'#f6ead2')
      box(36,8,4,1,'#f2d16b')
    }
    if(kind==='patty'){
      rect(3,5,74,11,3,ink);oval(40,12,36,7,ink);oval(40,7,36,7,ink)
      rect(5,6,70,9,2,'#763022');oval(40,11,34,6,'#612126');oval(40,8,35,6,'#a64422')
      oval(36,7,29,5,'#c45b29')
      for(let i=0;i<114;i++){
        const x=7+rnd(65), y=3+rnd(13)
        if(Math.abs(x-40)+Math.abs(y-9)*2>35)continue
        box(x,y,1+rnd(3),1+rnd(2),(y>11?['#481726','#8d3926','#bf4920']:['#7c3023','#e37732','#a03c20','#fa9c50'])[rnd(3)])
      }
      for(let x=14;x<68;x+=11)line(x,10,x+6,4,2,'#763024')
      box(8,8,4,2,'#ffae43');box(28,14,7,1,'#eb7033')
    }
    if(kind==='cheese'){
      for(let x=1;x<79;x++){
        const d=Math.round(7*Math.abs(x-40)/39), y=8-d+Math.max(0,7-Math.abs(x-22))+Math.max(0,4-Math.abs(x-60))
        box(x,d,1,8+y,ink)
        if(x>2&&x<77){box(x,d+1,1,5+y,'#ef7912');box(x,d+1,1,Math.max(1,Math.min(14-d, y+3)),'#ffcf1d')}
      }
      line(7,8,38,2,1,'#fff686');line(39,2,56,5,1,'#fff686')
      for(let i of [25,50,59]){oval(i,7,3,1,'#ffa024');box(i-1,8,3,1,'#ffe351')}
      box(16,12,7,1,'#ffe665');box(22,13,1,3,gold)
    }
    if(kind==='salad'){
      for(let z=0;z<3;z++){
        for(let i=0;i<10;i++){
          const x=7+i*7,y=15+Math.round(Math.sin(i*2.7)*2)
          oval(x,y-z,6-z,5-z,[ink,'#4e8a21','#aece20'][z])
        }
      }
      oval(40,12,34,5,'#8dc31b')
      for(let x=7;x<74;x+=5)box(x,12+rnd(5),3,2,rnd(2)?'#e0f844':'#63a923')
      for(let x of [23,55]){
        oval(x,8,18,6,ink);oval(x,8,16,5,'#c52323');oval(x,6,16,4,'#ff4834')
        oval(x,6,11,3,'#d82028');oval(x,6,8,2,'#ff7850')
        box(x-7,5,3,1,'#ffe27c');box(x+6,6,2,1,'#ffe27c')
        box(x-12,9,7,1,'#ff8864')
      }
      for(let x of [16,34,58]){
        oval(x,4,10,3,'#461533');oval(x,4,9,2,'#cf6caa');oval(x,4,6,1,'#fff0d6')
      }
    }
    if(kind==='bacon'){
      for(let j=0;j<2;j++)for(let x=2;x<77;x++){
        const y=2+5*j+Math.round(1.9*Math.sin(x*.31+j*4))
        box(x,y,1,9,ink)
        if(x<4||x>74)continue
        box(x,y+1,1,6,'#b13220');box(x,y+1,1,3,'#f15a31')
        box(x,y+2,1,1+rnd(2),'#ffbc71')
        if(rnd(7)===1)box(x,y+5,2,1,'#ed7341')
      }
    }
    if(kind==='onion'){
      oval(40,10,34,6,ink)
      for(let j=0;j<14;j++){
        const x=11+rnd(54),y=4+rnd(9)
        oval(x,y,9,4,'#582136');oval(x,y,8,3,'#a53b1c');oval(x,y-1,8,2,'#ed8639');oval(x,y-1,5,1,'#812a1b')
        box(x-6,y-2,4,1,'#ffdb85')
      }
    }
    if(kind==='pickle'){
      for(const [x,y] of [[18,6],[41,5],[63,6],[30,11],[53,11]]){
        oval(x,y,12,6,ink);oval(x,y,10,5,'#106034');oval(x,y-1,10,4,'#48bd30');oval(x,y-1,7,3,'#c1ef54');oval(x,y-1,5,2,'#14552e')
        box(x-5,y-2,3,2,'#fff694');box(x+2,y,3,1,'#def26d')
      }
    }
    return c
  }
  const lifts={base:10,patty:9,cheese:8,salad:14,bacon:9,onion:8,pickle:8}
  function food(k){
    if(!pictures.has(k))pictures.set(k,ingredient(k))
    return pictures.get(k)
  }
  // Three options per row, with short labels on the buttons and full names on orders.
  const groups={
    fries:[['Fries','Fries'],['Cheesy','Cheese Fries'],['Loaded','Bacon & Onion Fries']],
    shake:[['Vanilla','Vanilla Shake'],['Berry','Strawberry Shake'],['Crumble','Vanilla Cookie Crumble Shake']],
    cookie:[['Blueberry','Blueberry Cheesecake Cookie'],['Choco Chip','Double Chocolate Peanut Chip Cookie'],['Walnut','Chocolate Chip Walnut Cookie']]
  }
  const extras=Object.fromEntries(Object.entries(groups).flatMap(([group,items])=>
    items.map(([short,name],i)=>[group+'@'+i,{short,name,group}])))
  const sides=new Set(Object.keys(extras))
  function sideArt(k,variant){
    const c=surface(40,40),{oval,rect,line,box}=draw(c)
    const milk='#fffdf7',red='#d9483b',deep='#5a3420',green='#10241a',yellow='#ffd23f'
    if(k==='cookie'){
      const dough=['#f6ead2','#4a3830','#dfa868'][variant]
      const chip=['#221a42','#f2a03a',deep][variant]
      oval(20,23,17,13,ink);oval(20,23,15,11,deep)
      oval(20,19,17,13,ink);oval(20,19,15,11,variant===1?deep:'#c69f72');oval(19,17,14,10,dough)
      for(const [x,y] of [[10,16],[19,12],[26,18],[17,22],[10,24],[24,26],[30,22]]){
        rect(x-2,y-2,5,5,1,chip);box(x-1,y-2,2,1,variant===0?'#8fa0d6':'#8a5a36')
      }
      if(variant===2)for(const x of [13,22,28])box(x,29-x%9,3,2,'#f2d16b')
      if(!variant)oval(18,18,4,2,milk)
    }else if(k==='shake'){
      // Open white paper cup, dark green cuff and different toppings.
      for(let j=0;j<29;j++){
        const w=14-Math.floor(j/6)
        box(20-w,9+j,2*w,1,ink)
        if(j<27){
          box(22-w,9+j,2*w-4,1,j<21?milk:green)
          box(20+w-5,9+j,3,1,j<21?'#cfd6da':'#1f5a2e')
        }
      }
      oval(19,34,9,4,ink);oval(19,33,8,3,green)
      oval(20,9,14,6,ink);oval(20,9,12,4,milk)
      oval(20,9,11,3,variant===1?'#f4a7b9':'#f6ead2')
      if(variant)for(const [x,y] of [[14,9],[17,7],[20,10],[22,8],[25,10],[27,8]])box(x,y,2,2,variant===1?red:deep)
      for(let x=12;x<28;x+=2)box(x,21-Math.floor(Math.abs(20-x)/4),1,3+(x%3),green)
      box(15,32,8,1,milk)
    }else{
      // Shallow kraft tray.
      for(let j=0;j<12;j++){
        const a=Math.floor(j/2)
        box(a,22+j,40-2*a,1,ink)
        if(j>0&&j<10)box(a+2,22+j,36-2*a,1,j<4?'#a06c48':'#dab78c')
      }
      for(const [x,y,dx] of [[4,15,6],[12,8,2],[20,9,-1],[28,8,-3],[32,12,-5],[16,12,2],[5,18,9],[23,14,-4],[14,15,6]]){
        line(x-2,y,x+dx-2,20,5,deep);line(x,y+1,x+dx,21,3,yellow);line(x,y+1,x+dx,21,1,milk)
      }
      if(variant===1){
        oval(19,18,13,5,'#f2a03a');oval(18,17,11,4,yellow)
        box(11,16,8,1,milk);rect(18,18,4,9,1,'#f2a03a');box(18,19,2,5,yellow)
        rect(27,25,13,12,2,ink);box(29,28,9,7,milk);oval(33,28,5,2,'#f2a03a');box(31,27,5,1,yellow)
      }else if(variant===2){
        oval(20,17,14,6,deep)
        for(const x of [7,11,15,19,23,27]){
          box(x,13+x%5,5,5,deep);box(x,13+x%5,4,3,red);box(x+1,11+x%5,4,2,'#dfa868')
        }
      }
    }
    return c
  }
  function plate(k){
    if(k.includes('@')){
      const [id,v]=k.split('@')
      return sideArt(id,Number(v))
    }
    const recipe=burgers[k]
    const layers=recipe?['base',...recipe,'top']:[k,k]
    const c=surface(80,recipe?40+recipe.reduce((h,id)=>h+lifts[id],0):34),ctx=c.getContext('2d')
    let y=c.height-1
    for(const name of layers){
      const slab=food(name)
      ctx.drawImage(slab,0,y-slab.height)
      y-=recipe?(lifts[name]||0):k==='cheese'?8:6
    }
    return c
  }
  function symbol(k){
    const c=surface(24,24),{rect,box,oval,line}=draw(c)
    const dark='#102425',yell='#ffcd4a',lite='#fff7da',brown='#b35714'
    if(k==='pause'){
      box(5,4,5,16,lite);box(14,4,5,16,lite)
    }else if(k==='trophy'){
      rect(1,5,22,9,2,brown);rect(1,4,22,9,2,yell);box(3,6,18,5,dark)
      rect(5,2,14,12,2,brown);rect(6,3,11,12,2,yell);box(5,2,14,2,'#ffed86')
      box(8,5,2,6,'#fff5b2');box(10,15,4,4,brown);box(10,15,2,4,yell)
      box(7,18,10,2,yell);box(5,20,14,2,brown);box(6,20,12,1,'#ffea76')
    }else if(k==='clock'){
      oval(12,13,10,10,'#9b5140');oval(12,12,10,10,yell);oval(12,12,8,8,lite)
      box(11,5,2,9,dark);line(12,12,16,14,2,dark);box(10,0,4,3,yell)
    }else if(k==='bell'){
      box(9,2,6,2,dark);box(11,3,2,4,dark)
      oval(12,15,10,9,dark);oval(12,15,8,7,'#ea8721');oval(11,15,7,7,'#ffd643')
      box(4,16,16,6,dark);box(1,18,22,3,dark);box(3,18,18,1,'#fff5be')
      line(6,12,9,9,2,lite);box(5,14,2,1,lite)
    }else if(k==='check'){
      line(3,11,9,17,3,'#176442');line(9,17,19,5,3,'#176442')
    }else if(k==='heart'){
      for(let i=0;i<9;i++)box(2+i,11+i,20-2*i,2,'#ff5256')
      oval(7,9,5,5,'#ff5256');oval(17,9,5,5,'#ff5256');box(5,6,4,2,lite)
    }
    return c
  }
  function picture(k){
    if(!pictures.has(k)){
      if(k.startsWith('bin:'))pictures.set(k,plate(k.split(':').pop()))
      else if(k in lifts||k==='top')food(k)
      else pictures.set(k,symbol(k))
    }
    const source=pictures.get(k),c=surface(source.width,source.height)
    c.getContext('2d').drawImage(source,0,0)
    c.setAttribute('aria-hidden','true')
    return c
  }
  const ingredients={salad:'Salad',pickle:'Pickles',patty:'Patty',cheese:'Cheese',onion:'Onions',bacon:'Bacon'}
  const labels={...ingredients,...Object.fromEntries(Object.entries(extras).map(([id,f])=>[id,f.short]))}
  // Stack from the bottom. Salad includes tomato and red onion, sauces are automatic.
  /* Each burger stacks in its own order, so the ticket has to be read (Sisi, 16 Dec 2026). */
  const burgers={
    Hamburger:['patty','pickle','onion'],
    Cheeseburger:['salad','patty','cheese','pickle'],
    Meisterburger:['salad','patty','cheese','bacon','onion'],
    'Double Cheese':['patty','cheese','patty','cheese'],
    'Bacon Melt':['patty','bacon','cheese','pickle'],
    'Green Burger':['salad','cheese','onion','salad']
  }
  /* Guest wishes change a burger's stack. Each one applies only where it changes something. */
  const bmWishes=[
    ['No pickles!',l=>l.includes('pickle')?l.filter(k=>k!=='pickle'):null],
    ['No onions!',l=>l.includes('onion')?l.filter(k=>k!=='onion'):null],
    ['Extra cheese!',l=>{const i=l.lastIndexOf('cheese');return i<0?null:[...l.slice(0,i+1),'cheese',...l.slice(i+1)]}],
    ['Extra bacon!',l=>{const i=l.indexOf('bacon');return i<0?null:[...l.slice(0,i+1),'bacon',...l.slice(i+1)]}],
    ['Double patty!',l=>{const i=l.indexOf('patty');return i<0||l.filter(k=>k==='patty').length>1?null:[...l.slice(0,i+1),'patty',...l.slice(i+1)]}]
  ]
  const menu=[
    ['Cheeseburger','fries'],['','cookie','shake'],['Hamburger'],['','fries'],
    ['Meisterburger','shake'],['','cookie'],['Double Cheese'],['Bacon Melt','fries'],['Green Burger'],
    ['Meisterburger','cookie'],['','fries','shake'],['Hamburger','fries'],['Double Cheese','shake'],
    ['Bacon Melt'],['Green Burger','cookie'],['Cheeseburger']
  ]
  const pick=(arr)=>arr[Math.floor(Math.random()*arr.length)]
  // The shift owns the clock and combo. Each guest keeps their own tray.
  class Shift {
    constructor(help=3){
      /* The first orders show numbers and the hopping tray. After that you read the ticket. */
      this.help=help
      this.remaining=60000
      this.started=false
      this.count=this.score=this.longest=this.issued=0
      this.resetChain()
      this.variants={fries:-1,shake:-1,cookie:-1}
      this.line=[]
      for(let i=0;i<3;i++)this.line.push(this.ticket())
    }
    ticket(){
      const n=this.issued++
      const free=TOWN.map((_,i)=>i).filter(i=>!this.line.some(t=>t.guest===i))
      const guest=n<3?n:pick(free)
      const pool=menu.map((_,i)=>i).filter(i=>!this.line.some(t=>t.recipe===i))
      const recipe=[0,1,2][n]??pick(pool)
      const [burger,...categories]=menu[recipe]
      let layers=burgers[burger]||[],wish=''
      if(burger&&n>=this.help&&Math.random()<.45){
        const ok=bmWishes.map(([w,f])=>[w,f(layers)]).filter(([,l])=>l)
        if(ok.length)[wish,layers]=pick(ok)
      }
      const items=categories.map(group=>{
        const last=this.variants[group]
        const i=last<0?({fries:0,cookie:2,shake:1})[group]:(last+1+Math.floor(Math.random()*2))%3
        this.variants[group]=i
        return group+'@'+i
      })
      const buttons=burger?[...Object.keys(ingredients),...Object.keys(extras).filter(k=>extras[k].group===(categories[0]||'fries'))]:Object.keys(extras)
      const title=burger?burger+(items.length?' + '+({fries:'Fries',shake:'Shake',cookie:'Cookie'})[categories[0]]:'')
        :items.length===1?({fries:'Fries',shake:'Shake',cookie:'Cookie'})[categories[0]]
        :categories[0]==='cookie'?'Cookie + Shake':'Fries + Shake'
      return {guest,recipe,slot:n,patience:15000,order:[...layers,...items],layers:layers.length,buttons,title,wish,assist:n<this.help,progress:0,out:false}
    }
    get active(){return this.line[0]}
    get guest(){return this.active.guest}
    get buttons(){return this.active.buttons}
    get order(){return this.active.order}
    get progress(){return this.active.progress}
    get layers(){return this.active.layers}
    get out(){return this.active.out}
    get want(){return this.order[this.progress]}
    get assist(){return this.active.assist}
    get multiplier(){return Math.min(4,1+Math.floor(this.streak/4))}
    get rush(){return this.remaining<=10000&&this.remaining>0}
    name(k){return extras[k]?.name||ingredients[k]}
    image(k){return picture('bin:'+k)}
    select(i){
      if(this.out||!this.line[i]||!i)return false
      ;[this.line[0],this.line[i]]=[this.line[i],this.line[0]]
      return true
    }
    next(){
      if(!this.out)return
      const next=this.ticket()
      next.slot=this.line.shift().slot
      this.line.push(next)
    }
    resetChain(){
      this.streak=0;this.window=1;this.left=0
    }
    tick(ms){
      if(!this.started)return
      this.remaining=Math.max(0,this.remaining-ms)
      for(const t of this.line)if(!t.out)t.patience=Math.max(0,t.patience-ms)
      this.left=Math.max(0,this.left-ms)
      if(!this.left&&this.streak)this.resetChain()
    }
    add(id){
      if(!this.remaining||this.out||!this.buttons.includes(id))return
      this.started=true
      if(id!==this.want){
        this.resetChain()
        this.tick(1000)
        return false
      }
      this.active.progress++
      this.streak++
      this.longest=Math.max(this.streak,this.longest)
      if(this.progress===this.order.length){
        this.active.out=true
        this.count++
      }
      // Reading a new ticket needs more time than finding the next topping.
      this.window=1800-(this.multiplier-1)*150+(this.out?1350:0)+(this.assist?0:450)
      this.left=this.window
      this.tip=this.out&&this.active.patience>0?10:0
      const gain=(10*this.multiplier+(this.out?20:0)+this.tip)*(this.rush?2:1)
      this.score+=gain
      return gain
    }
  }
  /* Painted on the same integer grid as the garden. Repaint the train at 12 fps. */
  function scenery(cv,w,h,now){
    const c=cv.getContext('2d')
    const K='#2a2430',P='#fffdf7',ink='#17132e',pine='#10241a',green='#1f5a2e',teal='#2f7a3a',gold='#ffd23f',lit='#f2d16b',amber='#f2a03a'
    const r=(x,y,b,d,color)=>{c.fillStyle=color;c.fillRect(Math.floor(x),Math.floor(y),Math.floor(b),Math.floor(d))}
    const mid=w>>1,rail=Math.floor(h*.31),counter=Math.round(h*.745)
    const ground=counter
    const gap=ground-rail
    const clock=now*.001
    let seed=488
    const rand=n=>(seed=seed*16807%2147483647)%n
    function orb(x,y,a,col){
      for(let f=-a;f<=a;f++){const d=Math.round(Math.sqrt(a*a-f*f));r(x-d,y+f,2*d+1,1,col)}
    }
    // Steps of twilight behind the viaduct, mixed from the garden sky colours.
    r(0,0,w,h,'#221a42')
    for(let i=1;i<=12;i++){
      c.globalAlpha=i/12
      const top=Math.floor(rail*(.18+i*.068))
      r(0,top,w,Math.floor(rail*(.18+(i+1)*.068))-top,'#7a90c2')
    }
    c.globalAlpha=1
    r(0,rail,w,h,'#8fa0d6')
    r(0,rail+gap*.14,w,h,'#c9a6e8');r(0,rail+gap*.35,w,h,'#eba3bb')
    r(0,rail+gap*.48,w,h,'#dfa868')
    for(let i=0;i<w/5;i++){
      const x=rand(w),y=rand(rail)
      const bright=Math.sin(clock*1.6+i*7)>.95
      r(x,y,1,1,i%3?P:'#f2d16b')
      if(bright){r(x-1,y,3,1,P);r(x,y-1,1,3,P)}
    }
    const moonX=Math.floor(w*.66),moonY=Math.floor(rail*.22),radius=Math.max(3,Math.min(7,Math.floor(rail*.085)))
    for(let y=-radius;y<=radius;y++)for(let x=-radius;x<=radius;x++){
      if(x*x+y*y<=radius*radius&&(x-radius*.43)**2+(y+radius*.3)**2>radius*radius*.8)r(moonX+x,moonY+y,1,1,lit)
    }
    for(let i=0;i<w/26;i++){
      const x=rand(w),y=rail+gap*.12+rand(Math.floor(gap*.29))
      r(x-17,y,35,3,'#f4a7b9');r(x-8,y-2,21,3,'#f4a7b9');r(x+1,y-4,9,3,'#f4a7b9')
    }
    for(let x=-10;x<w;){
      const sw=12+rand(18),y=rail+Math.floor(gap*.38)+rand(Math.floor(gap*.19))
      r(x,y,sw,ground-y,'#7a90c2');r(x+2,y-2,sw-5,2,'#7a90c2');r(x+5,y-6,3,6,'#7a90c2')
      for(let dx=2;dx<sw-3;dx+=5)for(let dy=y+4;dy<ground;dy+=7)r(x+dx,dy,2,3,rand(3)?'#8fa0d6':'#f6ead2')
      x+=sw+2
    }
    for(let x=-8;x<w;){
      const sw=25+rand(17),sy=rail+Math.floor(gap*.49)+rand(Math.max(1,Math.floor(gap*.28)))
      const wall=['#b97a8c','#9f9ca2','#7a90c2','#c96f6f'][rand(4)]
      r(x,sy,sw,ground-sy,K);r(x+1,sy+2,sw-2,ground-sy-2,wall)
      for(let j=0;j<6;j++)r(x+j,sy-j,sw-j*2,1,'#4a3830')
      r(x+4,sy-10,4,9,K);r(x+1,sy+1,sw-2,1,'#d9c4a3')
      for(let y=sy+5;y<ground-6;y+=11)for(let a=x+4;a<x+sw-5;a+=8){
        r(a-1,y-1,6,8,'#4a3830');r(a,y,4,6,rand(3)?'#f2d16b':'#221a42')
        r(a+2,y,1,6,'#6b4430');r(a,y+2,4,1,'#6b4430');r(a-1,y+6,6,1,'#d9c4a3')
      }
      x+=sw+1
    }
    const towerX=Math.floor(w*.24)
    r(towerX-1,rail-rail*.61,3,Math.floor(rail*.65),'#cfd6da')
    r(towerX,rail-rail*.81,1,rail*.3,'#fffdf7')
    r(towerX,rail-rail*.81,1,2,'#e8506c')
    orb(towerX,Math.round(rail*.54),5,'#9f9ca2');r(towerX-5,rail*.54-1,11,2,lit)
    r(0,ground-6,w,7,'#4a3830');r(0,ground-5,w,2,'#d9c4a3')
    for(let x=rand(8);x<w;x+=26+rand(34)){
      const y=ground-9-rand(6)
      r(x,y-10,3,19,K)
      for(let j=0;j<5;j++){
        const tx=x+rand(14)-6,ty=y-4-rand(12)
        orb(tx,ty,9,pine);orb(tx-1,ty-3,7,green);orb(tx-1,ty-7,4,'#4a7a32')
      }
    }
    // Cool the street behind the guests so the warm food and faces stand out.
    r(0,rail,w,ground-rail,'#35295455')
    /* U1, raised track, lamps */
    const th=Math.max(11,Math.floor(Math.min(rail*.41,22))),ty=rail-th-4
    const trainLength=Math.max(4,Math.ceil(w/55))
    const pos=Math.floor((clock*26+w*.6)%(w+trainLength*56+90))-trainLength*56
    for(let i=0;i<trainLength;i++){
      const a=pos+i*56
      r(a,ty,55,th,K);r(a+2,ty-1,51,1,K);r(a+1,ty+1,53,th-2,gold)
      r(a+1,ty+th-3,53,2,amber);r(a+3,ty+1,47,1,'#f6ead2')
      for(let j=0;j<5;j++){
        const x=a+3+j*10
        r(x,ty+3,9,th-7,ink);r(x+1,ty+4,7,th-9,j===2?'#f6ead2':'#dfa868')
        if(th>=14){r(x+2,ty+th-7,4,3,K);r(x+3,ty+th-9,2,2,K)}
        if(j===1||j===3){r(x-1,ty+2,1,th-3,K);r(x+4,ty+2,1,th-3,K)}
      }
      if(i===trainLength-1)r(a+52,ty+th-5,2,2,P)
    }
    r(0,rail-5,w,9,ink);r(0,rail-4,w,3,'#4a3830');r(0,rail,w,1,'#9f9ca2')
    for(let x=0;x<w;x+=12){r(x,rail-9,1,5,ink);r(x+1,rail-3,1,1,'#9f9ca2')}
    r(0,rail-9,w,1,ink)
    for(const x of [9,w-14]){
      r(x,rail,5,ground-rail,ink);r(x+2,rail,1,ground-rail,'#4a3830')
      for(let j=0;j<14;j++)r(x-14+j,rail+3+j,33-j*2,1,ink)
      const l=x<mid?x+10:x-6
      r(l,rail+4,1,12,K);r(l-3,rail+15,7,8,K);r(l-2,rail+16,5,6,gold);r(l-1,rail+16,2,5,P)
    }
    // Two strings of little bulbs under the viaduct
    for(const x of [Math.floor(w/3),Math.floor(2*w/3)]){
      const y=rail+Math.floor(gap*.29)
      r(x,rail+3,1,y-rail,K)
      c.globalAlpha=.16;orb(x,y,8,gold);orb(x,y,5,lit);c.globalAlpha=1
      r(x-1,y-3,3,3,K);r(x-2,y,5,4,gold);r(x-1,y,3,3,P);r(x-1,y+4,3,1,lit)
    }
    r(0,counter-1,w,h-counter+1,K);r(0,counter,w,h-counter,'#dfa868')
    r(0,counter,w,2,'#f6ead2');r(0,counter+2,w,2,'#c69f72')
    for(let j=counter+7;j<h;j+=11){
      r(0,j,w,1,'#c69f72');for(let x=rand(19);x<w;x+=rand(29)+13)r(x,j-2,rand(11)+3,1,'#f2d16b')
    }
    if(w>135&&h>130){
      const y=counter+Math.floor((h-counter)*.57)
      for(const [x,col,shade] of [[5,'#db443a','#972838'],[17,gold,'#ca782e']]){
        r(x,y,12,2,'#8a5a36')
        r(x,y-14,10,15,K);r(x+1,y-16,8,2,K);r(x+2,y-18,6,2,K);r(x+4,y-22,2,4,K)
        r(x+1,y-13,8,13,col);r(x+2,y-15,6,3,col);r(x+7,y-13,2,13,shade)
        r(x+2,y-13,1,9,lit);r(x+2,y-9,6,5,P);r(x+3,y-8,4,2,green)
      }
      const x=w-28
      r(x,y-12,23,14,K);r(x+1,y-11,21,11,'#1f5a2e');r(x+1,y-11,21,2,'#568560')
      r(x+3,y-8,17,7,K);r(x+4,y-7,15,5,P);r(x+5,y-6,13,1,'#d9c4a3');r(x+6,y-4,11,1,'#d9c4a3')
      r(x+2,y-14,19,2,K);r(x+4,y-16,15,4,P);r(x+6,y-18,10,2,P)
    }
    r(0,h-4,w,4,'#8a5a36');r(0,h-4,w,1,'#6b4430')
  }
  let pictureTime=0,sceneFrame=0
  const still=matchMedia('(prefers-reduced-motion: reduce)').matches
  function paintBackdrop(now){
    if(!host.open)return
    sceneFrame=requestAnimationFrame(paintBackdrop)
    if(now-pictureTime<80||((still||state==='paused'||state==='end')&&pictureTime>=0))return
    pictureTime=now
    const cv=$('#street')
    const width=cv.clientWidth,height=cv.clientHeight
    const scale=Math.max(1,Math.floor(Math.min(width/172,height/117)))
    const w=Math.ceil(width/scale),h=Math.ceil(height/scale)
    if(cv.width!==w||cv.height!==h){cv.width=w;cv.height=h}
    const tick=still?2800:now
    scenery(cv,w,h,tick)
    for(const t of game.line)paintGuest(t,tick)
  }
  function paintGuest(t,tick){
    if(!t.face)return
    const c=t.face.getContext('2d'),person=TOWN[t.guest]
    c.clearRect(0,0,21,23)
    drawAvatar(c,10,31+(person.k==='pia'?1:0),person.look,{raw:true,t:tick*.001+t.slot,cheer:t.out,shadow:false,blink:(tick+t.slot*1150)%3600<130})
  }
  function refreshScene(){
    paintBench()
    cancelAnimationFrame(sceneFrame)
    pictureTime=-100
    paintBackdrop(performance.now())
  }
  function exit(){
    state='exit'
    cancelAnimationFrame(frameId);cancelAnimationFrame(sceneFrame)
    document.removeEventListener('visibilitychange',visibility)
    window.removeEventListener('keydown',keyDown,true)
    window.removeEventListener('pagehide',pause)
    window.removeEventListener('resize',refreshScene)
    host.close();host.remove()
    srvSnd('paper',0)
  }
  function visibility(){if(document.hidden)pause()}
  const $=s=>root.querySelector(s)
  const all=s=>[...root.querySelectorAll(s)]
  const elem=(tag,cls)=>Object.assign(document.createElement(tag),{className:cls})
  const save=(key,v)=>{try {localStorage.setItem('garden-burger-'+(myId||'me')+'-'+key,String(v))}catch{}}
  const get=key=>{try{return localStorage.getItem('garden-burger-'+(myId||'me')+'-'+key)}catch{return null}}
  const modal=$('#modal'),trays=$('#trays')
  let state='opening',game,best=Number(get('sprint-best2'))||0
  let frameId, last=0,elapsed=0,wait=0,warning=0,screen='',z=0
  const animate=(el,cls)=>{el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls)}
  function init(){
    all('[data-pic]').forEach(x=>x.append(picture(x.dataset.pic==="burger"?"bin:Cheeseburger":x.dataset.pic)))
  }
  function paintBench(){
    const cv=$('#bench')
    if(!cv)return
    const rows=trays.children[4].offsetTop>trays.children[1].offsetTop
    cv.width=rows?204:486;cv.height=rows?108:54
    const {box,oval,rect,line}=draw(cv)
    const w=cv.width,h=cv.height,ink='#2a2131'
    // Planked cutting board, a cast iron grill and an enamel serving shelf.
    box(0,0,w,h,'#b67349')
    for(let y=1;y<h;y+=12){
      box(0,y,w,10,'#dfa66a');box(0,y,w,1,'#ffcb83')
      for(let x=(y*7)%21;x<w;x+=37){box(x,y+3,12,1,'#f8bc74');box(x+14,y+7,6,1,'#cd895a')}
    }
    const cells=[...trays.querySelectorAll('button')]
    const start=rows?0:324,top=rows?72:0
    box(start,top,w-start,h-top,'#285441')
    box(start,top,w-start,2,ink);box(start,top+2,w-start,1,'#608367')
    for(let i=0;i<9;i++){
      const k=cells[i].dataset.key
      const x=rows?[0,63,131][i%3]:i*54,y=rows?Math.floor(i/3)*36:0
      const a=rows?[63,68,73][i%3]:54,b=rows?36:54,m=x+(a>>1),cy=y+Math.floor(b*.45)
      if(k==='patty'||k==='bacon'){
        const gy=rows?0:y,gh=rows?72:b
        if(rows&&i>2)continue
        box(x,gy,a,gh,ink);box(x+1,gy+1,a-2,gh-2,'#87828b');box(x+3,gy+2,a-6,gh-4,'#352837')
        for(let j=x+5;j<x+a-5;j+=5){
          box(j,gy+3,2,gh-6,'#64505a');box(j+2,gy+3,1,gh-6,'#211926')
          for(let l=gy+5;l<gh-6;l+=12)box(j+3,l+j%4,1,3,'#e47845')
        }
        continue
      }
      if(k.startsWith('shake')){
        box(x,y,a,b,'#48606a');box(x,y+1,a,2,'#cdd4ce')
        for(let j=cy;j<y+b;j+=3)box(x,j,a,1,'#283640')
        rect(m-14,y+3,28,5,1,ink);box(m-10,y+4,20,2,['#ffedcd','#f58da2','#b68260'][i%3])
      }else if(k.startsWith('fries')){
        rect(m-22,cy-5,44,14,2,ink);rect(m-21,cy-4,42,12,2,'#a8a2a3')
        box(m-20,cy-3,40,9,'#51404a')
        for(let j=m-18;j<m+20;j+=4)box(j,cy-2,1,8,'#b7adb1')
        box(m-20,cy+2,40,1,'#e6d9cd')
      }else if(k.startsWith('cookie')||k==='pickle'||k==='onion'){
        oval(m,cy+2,22,10,ink);oval(m,cy,22,10,'#ddc9aa');oval(m,cy-1,21,9,'#fff6dc');oval(m,cy-1,17,7,'#caa882')
      }else{
        oval(m,cy+4,21,5,'#995732')
        for(let j=0;j<6;j++)box(m+((j*9)%39)-20,cy-8+j,2,1,k==='salad'?'#6c872c':'#fff599')
      }
    }
  }
  let drag=null
  function cancelDrag(){
    if(!drag)return
    const d=drag;drag=null
    d.ghost.remove()
    $('#board').classList.remove('target','over')
    for(const b of d.keys)b.classList.remove('picked')
    if(d.moved)updateOrder()
  }
  function pickup(d,b){
    const key=b.dataset.key
    d.keys.push(b);b.classList.add('picked')
    const pic=sides.has(key)?game.image(key):picture(key)
    if(sides.has(key))pic.className='extra'
    d.ghost.insertBefore(pic,d.note)
    d.last=b
    if(!game.assist){d.note.textContent='';$('#hint').textContent='Drop on tray';srvSnd('ding',d.keys.length-1);return}
    const next=d.b.dataset.key===game.want?game.order[game.progress+d.keys.length]:game.want
    for(const item of d.cells)item.b.classList.toggle('assist',item.b.dataset.key===next)
    d.note.textContent=next?'Next: '+labels[next]:'Drop on tray'
    if(d.b.dataset.key===game.want){
      for(const [i,s] of all('#steps .item').entries()){
        const n=game.progress+d.keys.length
        s.className='item '+(i<n?'done':i===n?'next':'')
      }
    }
    $('#hint').textContent='Drop on tray'
    srvSnd('ding',d.keys.length-1)
  }
  function overTray(e){
    const r=$('#board').getBoundingClientRect()
    return e.clientX>=r.left-34&&e.clientX<=r.right+34&&e.clientY>=r.top-60&&e.clientY<=r.bottom+20
  }
  trays.addEventListener('pointerdown',e=>{
    const b=e.target.closest('button.food')
    if(!b||!e.isPrimary||e.button!==0||drag||state!=='playing'||game.out)return
    b.setPointerCapture(e.pointerId)
    const ghost=elem('div',''),note=elem('b','')
    ghost.id='carry';ghost.append(note)
    drag={id:e.pointerId,x:e.clientX,y:e.clientY,b,ghost,note,keys:[],cells:all('#trays button').map(b=>({b,r:b.getBoundingClientRect()}))}
  })
  trays.addEventListener('pointermove',e=>{
    const d=drag
    if(!d||e.pointerId!==d.id)return
    if(!d.moved){
      if(Math.hypot(e.clientX-d.x,e.clientY-d.y)<9)return
      d.moved=true;game.started=true
      $('#kitchen').append(d.ghost);$('#board').classList.add('target')
      pickup(d,d.b)
    }
    d.ghost.style.left=e.clientX+'px';d.ghost.style.top=e.clientY+'px'
    $('#board').classList.toggle('over',overTray(e))
    const under=d.cells.find(({r})=>e.clientX>r.left+6&&e.clientX<r.right-6&&e.clientY>r.top+5&&e.clientY<r.bottom-5)
    if(!under){d.last=null;return}
    if(under.b===d.last||d.keys.length>=9)return
    if(!game.assist){pickup(d,under.b);return}
    const next=game.order[game.progress+d.keys.length]
    if(d.b.dataset.key!==game.want||!next)return
    if(under.b.dataset.key===next)pickup(d,under.b)
  })
  trays.addEventListener('pointerup',e=>{
    const d=drag
    if(!d||e.pointerId!==d.id)return
    cancelDrag()
    if(!d.moved)return
    d.b.skipClick=true
    setTimeout(()=>{d.b.skipClick=false},400)
    if(overTray(e))for(const b of d.keys)if(place(b.dataset.key)===false)break
  })
  for(const name of ['pointercancel','lostpointercapture'])trays.addEventListener(name,e=>{if(drag?.id===e.pointerId)cancelDrag()})
  function fillTrays(){
    cancelDrag()
    const bench=surface(204,108);bench.id='bench';trays.replaceChildren(bench)
    game.buttons.forEach((key,i)=>{
      const b=elem('button','food')
      b.dataset.key=key
      b.classList.toggle('side',sides.has(key))
      b.title=game.name(key)
      b.setAttribute('aria-label',game.name(key))
      const span=elem('span','label')
      span.textContent=labels[key]
      b.append(game.image(key),span)
      const step=game.order.indexOf(key)
      if(step>=0&&game.assist){
        const rank=elem('span','rank')
        b.title+=' ('+(step+1)+')'
        rank.textContent=step+1
        b.append(rank)
      }
      b.addEventListener('pointerdown',()=>{b.skipClick=false})
      b.addEventListener('click',()=>{if(!b.skipClick)place(key)})
      trays.append(b)
    })
    paintBench()
  }
  function layer(name){
    const piece=picture(name)
    piece.style.bottom=z/80*100+'%'
    $('#stack').append(piece)
    z+=lifts[name]||0
  }
  function showLine(){
    $('#line').replaceChildren(...[...game.line].sort((a,b)=>a.slot-b.slot).map(t=>{
      const b=elem('button','seat'),person=TOWN[t.guest],active=t===game.active
      b.setAttribute('aria-label',person.n+' · '+t.title)
      b.setAttribute('aria-pressed',String(active))
      if(!active)b.classList.add('ticket')
      const wish=elem('span','wish'),list=elem('span','mini'),bar=elem('span','tip')
      t.meter=elem('i','');bar.append(t.meter)
      t.face=surface(21,23);t.face.className='face';paintGuest(t,0)
      for(const [i,k] of t.order.entries()){
        if(i<t.layers-1)continue
        const img=i<t.layers?picture('bin:'+menu[t.recipe][0]):game.image(k)
        img.dataset.step=i
        if(i<t.progress)img.className='made'
        list.append(img)
      }
      wish.append(list,bar);b.append(wish,t.face)
      b.onclick=()=>switchGuest(game.line.indexOf(t))
      return b
    }))
  }
  function switchGuest(i){
    if(!advance(performance.now())||!game.select(i))return
    srvSnd('paper',1);newOrder()
  }
  function plateItem(key,n){
    if(sides.has(key))$('#sides').append(game.image(key))
    else{
      layer(key)
      if(n===game.layers)layer('top')
    }
  }
  function newOrder(){
    z=0;warning=0;fillTrays()
    $('#stack').replaceChildren()
    $('#sides').replaceChildren()
    $('#board').classList.toggle('combo',game.layers>0&&game.layers<game.order.length)
    $('#board').classList.remove('out')
    showLine()
    $('#guestName').textContent=TOWN[game.guest].n
    $('#burgerName').textContent=game.active.title
    $('#steps').replaceChildren(...game.order.map(k=>{
      const item=elem('span','item')
      item.setAttribute('aria-label',game.name(k));item.title=game.name(k)
      item.append(game.image(k),picture('check'))
      return item
    }))
    $('#steps').setAttribute('aria-label',game.order.map(k=>game.name(k)).join(', '))
    $('#steps').classList.toggle('long',game.order.length>5)
    $('#stack').style.setProperty('--size',Math.min(1,79/(42+game.order.reduce((s,k)=>s+(lifts[k]||0),0))))
    if(game.layers)layer('base')
    for(let i=0;i<game.progress;i++)plateItem(game.order[i],i+1)
    pictureTime=-100
    if(!game.assist&&game.help&&!game.toldOwn){game.toldOwn=true;flash('On your own!')}
    updateOrder()
  }
  function updateOrder(){
    $('#line').inert=game.out
    for(const img of all('.seat[aria-pressed=true] .mini canvas'))img.classList.toggle('made',Number(img.dataset.step)<game.progress)
    for(const [i,s] of all('#steps .item').entries()){
      s.className='item '+(i<game.progress?'done':i===game.progress?'next':'')
    }
    for(const b of all("#trays button")){
      b.disabled=game.out
      const step=game.order.indexOf(b.dataset.key)
      const done=step>=0&&step<game.progress
      const help=game.assist
      b.classList.toggle('assist',help&&b.dataset.key===game.want)
      b.classList.toggle('finished',help&&done)
      const rank=b.querySelector('.rank')
      if(rank&&step>=0)rank.textContent=done?'✓':step+1
    }
    const hint=$('#hint')
    hint.classList.toggle('bad',!!warning)
    if(game.out)hint.textContent='Served!'
    else if(!game.assist)hint.textContent=warning?'−1s':game.active.wish
    else if(warning)hint.textContent='−1s · Tap '+(game.progress+1)
    else if(!game.started&&game.order.length>1)hint.textContent='Swipe 1 → '+game.order.length
    else hint.textContent='Drag '+(game.progress+1)+' · '+labels[game.want]
    hint.classList.toggle('wide',hint.textContent.length>14)
  }
  function flash(text,bad=false){
    const tag=elem('span',bad?'loss':'gain')
    tag.textContent=text
    $('#burst').append(tag)
    tag.addEventListener('animationend',()=>tag.remove(),{once:true})
    if($('#burst').childElementCount>4)$('#burst').firstElementChild.remove()
  }
  function hud(){
    for(const t of game.line)if(t.meter)t.meter.style.transform='scaleX('+t.patience/15000+')'
    const hits=game.streak?game.streak+(game.streak===1?' hit':' hits'):'Combo'
    if($('#hits').textContent!==hits)$('#hits').textContent=hits
    const multi='×'+game.multiplier
    if($('#multi').textContent!==multi)$('#multi').textContent=multi
    const fraction=game.streak?game.left/game.window:0
    $('#fuel').style.transform='scaleX('+fraction+')'
    $('#speed').classList.toggle('hot',game.multiplier===4)
    $('#speed').classList.toggle('fading',!!game.streak&&fraction<.3)
    if($('#points').textContent!==String(game.score))$('#points').textContent=game.score
    if($('#served').textContent!==String(game.count))$('#served').textContent=game.count
    const secs=Math.ceil(game.remaining/1000)
    const time=(secs===60?'1:00':'0:'+String(secs).padStart(2,'0'))
    if($('#seconds').textContent!==time)$('#seconds').textContent=time
    $('#bar i').style.transform='scaleX('+game.remaining/60000+')'
    $('header').classList.toggle('low',secs<=10)
  }
  function advance(t){
    if(state!=='playing')return false
    elapsed=Math.max(0,t-last);last=t
    const sec=Math.ceil(game.remaining/1000),rush=game.rush
    game.tick(elapsed)
    if(!game.remaining){finish();return false}
    if(!rush&&game.rush)flash('Double points!')
    if(wait>0){
      wait=Math.max(0,wait-elapsed)
      if(!wait){game.next();newOrder()}
      return false
    }
    if(warning>0){
      warning=Math.max(0,warning-elapsed)
      if(!warning)updateOrder()
    }
    if(sec<=6&&Math.ceil(game.remaining/1000)!==sec)srvSnd('tick')
    return true
  }
  function frame(){
    if(state!=='playing')return
    advance(performance.now())
    hud()
    if(state==='playing')frameId=requestAnimationFrame(frame)
  }
  function place(key){
    if(!advance(performance.now()))return
    const old=game.multiplier
    const gain=game.add(key)
    if(gain){
      warning=0;plateItem(key,game.progress)
      srvBuzz(game.out?'tap':'tick')
      if(game.out){
        wait=300
        $('#board').classList.add('out')
        const seat=game.active.face.parentElement
        seat.classList.add('delighted')
        seat.querySelector('.mini').replaceChildren(picture('heart'))
      }
      if(old!==game.multiplier){
        srvSnd('yay',.55);animate($('#multi'),'boost')
      }else if(game.out)srvSnd('coin')
      else srvSnd('ding',Math.min(7,game.streak-1))
      flash('+'+gain+(game.tip?' Tip!':old!==game.multiplier?'  ×'+game.multiplier:''))
    }else if(gain===false){
      srvSnd('err');srvBuzz('double')
      animate(trays.querySelector('[data-key="'+key+'"]'),'shake')
      warning=650;flash('−1s',true)
      if(!game.remaining){finish();return}
    }
    updateOrder();hud()
    return gain
  }
  function resume(){
    hideDialog();state='playing';last=performance.now()
    $('#kitchen').classList.remove('paused')
    cancelAnimationFrame(frameId)
    frameId=requestAnimationFrame(frame)
  }
  function start(){
    game=new Shift(best>0?1:3);wait=0;$('#burst').replaceChildren()
    hud();newOrder();resume();refreshScene()
  }
  function hideDialog(){
    modal.hidden=true
    $('#kitchen').inert=false
  }
  function openDialog(kind,title,detail,actions){
    cancelDrag()
    screen=kind
    $('#modalTitle').textContent=title
    $('#content').innerHTML=detail
    $('#buttons').replaceChildren(...actions.map(([key,label],i)=>{
      const btn=elem('button',i===0?'bevel primary':'textBtn')
      btn.dataset.action=key;btn.textContent=label
      return btn
    }))
    $('#kitchen').inert=true
    modal.hidden=false
    $('#buttons button').focus({preventScroll:true})
  }
  function help(){
    openDialog('help','How to play',
      '<p>Read the ticket and stack it from the bottom up. Tap each tray in order, or drag across them and drop on the plate. Numbers help on your first orders only. Listen to wishes like "No pickles!"</p>'+
      '<p>A finished order earns 20 points, plus 10 if the green bar is still visible.</p>'+
      '<p>Each item earns 10 points. Beat the meter to reach ×2, ×3 and ×4 at 4, 8 and 12 hits. A miss breaks the combo and costs 1 second.</p>'+
      '<p>60 seconds from your first move. Double points in the last 10!</p>'+
      '<small class="keyboard">Keys 1 to 9 pick trays. Q and W switch guests. Esc pauses.</small>'+
      '<small>Unofficial fan game</small>',
      [['resume','Got it']])
  }
  function pause(){
    if(state!=='playing')return
    advance(performance.now())
    if(state!=='playing')return
    state='paused';$('#kitchen').classList.add('paused')
    openDialog('pause','Break time',
      '<p>'+(Math.ceil(game.remaining/1000)+' seconds left')+'</p>',
      [['resume','Resume'],['restart','Restart'],['help','How to play'],['exit','Leave']])
  }
  function finish(){
    state='end';hud()
    const won=game.score>best
    if(won){best=game.score;save('sprint-best2',best)}
    srvSnd(won?'yay':'paper')
    openDialog('end',won?'New best!':'Shift over!',
      '<div class="big">'+game.score+' points</div><dl><dt>Orders served</dt><dd>'+game.count+'</dd><dt>Longest combo</dt><dd>'+game.longest+' hits</dd><dt>Speed record</dt><dd>'+best+'</dd></dl>',
      [['play','Play again'],['exit','Leave']])
  }
  const actions={play:start,restart:start,resume,help,pause,exit}
  root.addEventListener('click',e=>{
    const b=e.target.closest('button[data-action]')
    if(b&&!b.disabled){srvSnd('click');actions[b.dataset.action]?.()}
  })
  function keyDown(e){
    if(drag&&e.key!=='Escape')return
    if(e.ctrlKey||e.altKey||e.metaKey)return
    e.stopImmediatePropagation()
    if(e.repeat){e.preventDefault();return}
    if(e.key==='Escape'){
      e.preventDefault()
      if(!modal.hidden){if(screen==='end')exit();else resume()}
      else if(state==='playing')pause()
      else exit()
    }else if(state==='playing'){
      if(e.key.toLowerCase()==='p'){e.preventDefault();pause()}
      if(/^[1-9]$/.test(e.key)){e.preventDefault();const key=game.buttons[Number(e.key)-1];if(key)place(key)}
      if(e.key==='q'||e.key==='w'){e.preventDefault();switchGuest(e.key==='q'?1:2)}
    }
  }
  host.addEventListener('cancel',e=>{e.preventDefault();if(state==='playing')pause();else exit()})
  window.addEventListener('keydown',keyDown,true)
  document.addEventListener('visibilitychange',visibility)
  window.addEventListener('pagehide',pause)
  window.addEventListener('resize',refreshScene)
  host.showModal()
  srvSnd('click')
  init()
  start()

}
