/* ================= actions: hug, kiss, push ================= */
let myAct=null,actN=0,myWetUntil=0,knock=null;const actSeen={};
const actMenu=document.createElement('div');actMenu.id='actMenu';document.body.appendChild(actMenu);
/* tap a friend: a card of stickers, one word each (Sisi, 14 Dec 2026: sticker style everywhere, more to do with friends) */
/* 27 Dec 2026 (Sisi: "bitte schönere icons nehmen", "hug und kiss zu ähnlich", the lips after her picture): 24 x 24 like the
   seed stickers but with the ink outline, made by tools/act_stickers.py */
const ACT_STK={"hug":[[".....a.....aa.....a.....","...aabaaaaabbaaaaabaa...","..abbcabbbbbbbbbbacbba..","..abcabbbccccbbbbbadda..",".abbabbbcccbbbbbdddadea.","..aabbbcccbbbbddddeeaa..","..aabbccbbbbbddddddeaa..","...abbbbabbccddadddea...","...abbbbaccaaccaddeea...","...abffddccccccdeffea...","....abdddccggcceeeea....",".....adeddcccceeeea.....","......aeaadeeaaeea......",".....abahiaeaiiaada.....","....aaahhiiaiiiiaaa.....","...abbbaiiiiiiiabbda....","..abbbbbaiiiiiabbddea...","..adddddaiiiiiabddeea...","...aaeeeaiiiijabdeaa....","...abaaadaiijaeaaaada...","..abcbaeedajaeeeeaddea..","...abddaaeeaeeeaaddea...","....aedeeaaaaaaedeea....",".....aaaa......aaaa....."],{"a":"#2a2430","b":"#dfa868","c":"#f6ead2","d":"#c99b5c","e":"#bc966c","f":"#eba3bb","g":"#d9c4a3","h":"#f4a7b9","i":"#e8506c","j":"#d9483b"}],"kiss":[["........................","........................","........................","........................","........................",".......aaa....aaa.......",".....aabbbaaaabbbaaa....","....abbccbbbbbbccbbba...","..aabbcbbbbbbbbbbbbbba..",".abbbbbbbbbbbbbbbbbbbba.","adddbbbbbddddddbbbbbddda",".abbdddddeeeeeedddddeea.","..abbbbbbbbbbbbbbbbbea..","...abbbcccccbbbbbbeea...","....aabbcccbbbbbeeaa....","......aaeeeeeeeeaa......","........aaaaaaaa........","........................","........................","........................","........................","........................","........................","........................"],{"a":"#2a2430","b":"#e8506c","c":"#f4a7b9","d":"#6b4430","e":"#d9483b"}],"duel":[["......aaaaaaaaaaaaaaaaa.",".....abbabbbbbbbbbbabbba",".....abacaddddddddacadda",".....abaccaddddddacceada",".....abacccaddddacceadda",".....abdacceaddacceaddda",".....abddacceaacceadddda",".....abdddaccecceaddddda",".....abddddaccaeadddddda",".....abdddaaacceaaadddda",".....abddafffaaafffaddda",".....abdaffaffaffaffadda",".....abdafadafafadafadda","....aaaaafadagafadagadda","...ahhhhaffaggaffaggadda","..ahhcchhagggadagggaddda",".ahcchhheeaaadddaaadddda","ahcchhheeeiaddddddddddda","ahhhheeeeeiaddddddddddja","ahhheeeeeiiakkkkkkkkdjja",".aeeeeeiiiaaaaaaaaaaaaa.","..aieeiiia..............","...aiiiia...............","....aaaa................"],{"a":"#2a2430","b":"#9fc4ef","c":"#ffffff","d":"#7fb2e8","e":"#cfd6da","f":"#e8506c","g":"#d9483b","h":"#eef3f2","i":"#9f9ca2","j":"#fffdf7","k":"#4b9bd6"}],"date":[["........................",".....aa.........aaa.....","....abca..aaaa.adeea....","....abca.afgffaadea.....",".....abcaagfffadeea.....",".....abcaaffffadea......",".....abaaahfhhaaaa......",".....aaiiiaaaajkiaa.....","....aiiiiiijjjjkiiia....","...aiiiiiijjjjkkijjka...","...aiijjjkjjjkkjjjjka...","....akjjkkkkkkkjjkka....",".....aakaaaaaaaakaa.....",".....aiaggggggggala.....",".....aiggffgffgglla.....",".....aiggfffffgglla.....",".....aigggfffggglla.....","......aigggfggglla......","......aiggggggglla......","......aiggggggglla......",".......ajjjjjjjka.......",".......ajjjjjjjka.......","........aaaaaaaa........","........................"],{"a":"#2a2430","b":"#9fc4ef","c":"#4b9bd6","d":"#ffd23f","e":"#dfa868","f":"#e8506c","g":"#f4a7b9","h":"#d9483b","i":"#ffffff","j":"#fffdf7","k":"#d9c4a3","l":"#eba3bb"}],"push":[["........................","........................","........................","........................","............aaaaa.......","..........aabbbbba......",".........abccbbddea.....","........abccbbdddeaa....","......aaabbbbdddeeaba...",".aaa.affabbddddeeeabda..","agggaafhhaddddeeaabddea.",".aaa.afhhaaaaaaabbdddea.",".....afhhabbcbbbbddddea.","aaaa.aiiiabcbbbdddddddea","ggggaaiiiabbbbdddddddeea","aaaa.aiiiabbbdddddddeea.",".....afhhabbdddddddeeea.",".aaa.afhhaddddddddeeeea.","agggaafhhaddedddeeeeea..",".aaa.afjjjadeeeeeeeea...","......aaaa.aaaeeeeaa....","..............aaaa......","........................","........................"],{"a":"#2a2430","b":"#e8506c","c":"#f4a7b9","d":"#d9483b","e":"#c96f6f","f":"#ffffff","g":"#7fb2e8","h":"#fffdf7","i":"#f2d16b","j":"#d9c4a3"}],"balloon":[["........................",".........aa..aa.........","........abcaadba........",".........adddda.........",".........adddda.........","..........aaaa..........","........aaddddaa........",".......accddddcca.......","......accddddddcca......",".....accceeeccccdda.....",".....acceeeccccddba.....","....acceeccccdddddba....","....acceccccddddddba....","....accccccdddddddba....","....acccccdddddddbba.a..","....acccddddddddbbbaaca.","..a..acddddddddbbbaacdda",".aca.adddddddbbbbbaaddba","acdda.abbdddbbbbba..aba.","addba..abbbbbbbba....a..",".aba....aabbbbaa........","..a.......aaaa..........","........................","........................"],{"a":"#2a2430","b":"#4b9bd6","c":"#9fc4ef","d":"#7fb2e8","e":"#ffffff"}],"snow":[["........................","........................","........................",".........aaaaaa.........",".......aabbbbbbaa.......","......abbbbbbbbbba......",".....abbbbbbbbbbbba.....","....abbbbbbbbbbbbcca....","....abbbbbbbbbbcccda....","...abbbbbbbbbbccccdda...","...abbbbbbbbbccddccda...","...abbbbbbbccccccccda...","...abbbbbbcccccccccda...","...abbbbbccccccccddda...","...abbbccddcccccdddda...","....abcccccccccdddda....","....accccccccdddddda....",".....addccccdddddda.....","......adddcdddddda......",".......aaddddddaa.......",".........aaaaaa.........","........................","........................","........................"],{"a":"#2a2430","b":"#ffffff","c":"#eef3f2","d":"#9fc4ef"}],"chick":[["..........a..aa.........",".........abaabba........",".........ababaa.........",".........aabbaa.........",".......aabbbbbbaa.......","......abbbbbbbbbba......",".....abbbbcccbbbbba.....","....abbbccccbbbbbbba....","....abbccccbbbbbbbda....","...abbbcacbbbbbabbdda...","...abbccabbbbbbabbbda...","..aabbcbbbddddbbbbbdaa..",".ababbeebbbffbbbeebdaba.",".acabbbbbbbbbbbbbbddaba.",".ababbbbbbbbbbbbbdddaba.",".ababbbbbbbggbbbddddada.",".adbabbbggggggggdddadda.","..aaabbbggggggggdddaaa..",".....addggggggggdda.....","......adggggggggda......",".......aaddggddaa.......",".......adaaaaaadda......",".......addda.addda......","........aaa...aaa......."],{"a":"#2a2430","b":"#ffd23f","c":"#f6ead2","d":"#f2a03a","e":"#f4a7b9","f":"#d9483b","g":"#f2d16b"}],"swing":[["..aaaa...........aaaaa..",".abcbbaaaaaaaaaaabbcbba.","abcbddeaffffffffacbbdda.","abbdddeaggggggggabdddea.",".aedeeahhhhhhhhhaeddeea.","..aaaaaaaaaaaaaaaaaaaa..",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....",".....aia........aia.....","...aaaaaaaaaaaaaaaaaa...","..aiiiiiiiiiiiiiiiiiia..","..aijjjjjjjjjjjjjjjjfa..","..aifffffffffffffffffa..","...aaaaaaaaaaaaaaaaaa...","........................","........................","........................"],{"a":"#2a2430","b":"#8fd17c","c":"#b8e0a8","d":"#5c9a3c","e":"#3c8a3a","f":"#8a5a36","g":"#6b4430","h":"#5a3420","i":"#dfa868","j":"#c99b5c"}],"pill":[["................a..a....","...............abaaba...","...............abbbba...","..............abbbbbca..",".............abbbbbccda.",".............abbbccacda.",".............abbcccaddda","..............accccddaa.","......aaaaaaaaabddeda...","....aaaffffffaabccda....","...abbafffffgaabccda....","..abbbafffffgaabccda....",".abbbbafffffgaabccda....",".abbbbafffffgaabccda....",".abbbbafffffgaabddda....",".abbbcahhhhhhadaaaa.....","..acccafgggggaddda......","...addcaaaaaadddaa......","...aaaddddddddaada......","...abdaaaaaaaaabda......","...abdabda.abdabda......","...abdabda.abdabda......","...abdabda.abdabda......","....aa.aa...aa.aa......."],{"a":"#2a2430","b":"#ffffff","c":"#fffdf7","d":"#d9c4a3","e":"#f4a7b9","f":"#e8506c","g":"#d9483b","h":"#ffd23f"}]};
const ACT_ART={hug:'Hug',kiss:'Kiss',duel:'Duel',push:'Push',balloon:'Splash',chick:'Chick',swing:'Swing',date:'Date',pill:'Ride'};
function actSticker(k){const [rows,pal]=ACT_STK[k],c=document.createElement('canvas');c.width=c.height=24;const x=c.getContext('2d');
  pxGrid((a,b,w,h,col)=>{x.fillStyle=col;x.fillRect(a,b,w,h);},rows,0,0,pal);return c.toDataURL();}
['hug','kiss','duel','date','push','balloon','chick','swing','pill'].forEach(k=>{const b=document.createElement('button');b.className='acell amc';b.type='button';b.dataset.k=k;b.setAttribute('aria-label',ACT_ART[k]);
  const i=document.createElement('img');i.alt='';const w=document.createElement('b');w.textContent=ACT_ART[k];b.append(i,w);
  b.addEventListener('click',e=>{e.stopPropagation();const id=actMenu.dataset.p;closeActMenu();try{Sfx.click();}catch(x){}if(k==='pill')goPillion(id);else if(k==='date'){const p=peerById(id);if(p&&p.u)dateAsk(p.u);}else goAct(k,id);});actMenu.appendChild(b);});
function snowFight(){return scene==='garden'&&gsty().id==='gswinter';}
function actArt(){
  const b=actMenu.querySelector('[data-k="balloon"]'),snow=snowFight(),label=snow?'Snowball':ACT_ART.balloon;
  if(b.dataset.icon!==label){b.dataset.icon=label;b.setAttribute('aria-label',label);b.querySelector('b').textContent=label;b.querySelector('img').src=actSticker(snow?'snow':'balloon');}
  actMenu.querySelectorAll('.amc img').forEach(i=>{if(!i.src)i.src=actSticker(i.parentNode.dataset.k);});}
// report or block whoever you tapped (quieter than the play buttons)
{const br=document.createElement('div');br.className='abr';actMenu.appendChild(br);}   // on a line of their own
[['report','Report'],['block','Block']].forEach(([k,l])=>{const b=document.createElement('button');b.className='btn quiet';b.type='button';b.textContent=l;b.dataset.k=k;
  b.addEventListener('click',e=>{e.stopPropagation();const p=peerById(actMenu.dataset.p);closeActMenu();if(!p)return;openReport(k==='block'?{mode:'block',u:p.u,n:p.name}:{u:p.u,n:p.name});});actMenu.appendChild(b);});
function closeActMenu(){actMenu.classList.remove('show');}
function openActMenu(p,cx,cy){actArt();actMenu.dataset.p=p.id;{const old=actMenu.querySelector('.ahrt');if(old)old.remove();if(hrtIsFriend(p.u)){const h=document.createElement('div');h.className='ahrt';h.appendChild(hrtRow(hrtLevel(p.u),3));actMenu.prepend(h);}}   /* the hearts you share (10-hearts.js) */
  actMenu.querySelectorAll('button').forEach(b=>{const k=b.dataset.k;b.hidden=k==='date'?!(hrtIsFriend(p.u)&&!p.sg):k==='report'?false:k==='block'?!p.u:k==='pill'?!canPillion(p):k==='chick'?p.pt==='c':p.sg?!(k==='swing'||k==='balloon'||k==='kiss'):k==='swing';});{const n=[...actMenu.querySelectorAll('.amc')].filter(b=>!b.hidden).length;actMenu.style.maxWidth=n>5?Math.ceil(n/2)*68+16+'px':'';}actMenu.classList.add('show');   /* two even rows, nobody alone in the second */
  const w=actMenu.offsetWidth||220,h=actMenu.offsetHeight||40;actMenu.style.left=clamp(cx-w/2,6,innerWidth-w-6)+'px';actMenu.style.top=clamp(cy-h-14,6,innerHeight-h-6)+'px';}
function peerAt(lx,ly){const ps=livePeers().filter(p=>p.scene==='garden'&&(!p.swim||p.sg));let best=null,bd=1e9;ps.forEach(p=>{const d=Math.hypot(lx-p.x,(ly-(p.y-11))*.6);if(Math.abs(lx-p.x)<10&&ly>p.y-28&&ly<p.y+4&&d<bd){bd=d;best=p;}});return best;}
function peerById(id){return livePeers().find(p=>p.id===id);}
let pendAct=null,actFromId=null;
window.__actMenu=(cx,cy,u)=>openActMenu({id:'test-peer',u:u||'test-peer',sg:null},cx,cy);window.__hug=()=>actFx('hug',av.x,av.y,av.x+9,av.y,false,true,null);   /* the tests */
function fireAct(k,id){const q=peerById(id);if(!q)return;if(k==='duel'){duAsk(id);return;}if(k==='hug'||k==='kiss')hrtAdd(q.u,k);   /* friendship hearts (10-hearts.js) */
  actN++;const nn=actN;myAct={k,to:id,n:nn,at:Date.now()};if(k==='balloon')myAct.snow=snowFight();setTimeout(()=>{if(myAct&&myAct.n===nn)myAct=null;},2500);
  av.back=k==='balloon'||k==='chick'?q.y<av.y-4:false;if(av.back)av.backHold=performance.now()+700;actFx(k,av.x,av.y,q.x,q.y,true,false,id);}
function goAct(k,id){const p=peerById(id);if(!p)return;if(av.swim||av.jump||knock)return;
  if(mySeat!==null&&k!=='balloon'&&k!=='chick')standUp();
  if(k==='balloon'||k==='chick'){fireAct(k,id);return;}
  pendAct={k,id,t0:performance.now(),aim:0};}
function tickPendAct(){
  const P=pendAct;if(!P)return;const q=peerById(P.id),now=performance.now();
  if(!q||scene!=='garden'||av.swim||av.jump||knock){pendAct=null;return;}
  const d=Math.hypot(av.x-q.x,av.y-q.y);
  if((P.k==='swing'&&q.sg?(()=>{const [gx,gy]=seatGround(q.sg.s);return Math.hypot(av.x-(gx+11),av.y-(gy-5))<6;})():d<15)||now-P.t0>9000||P.tries>2){pendAct=null;av.target=null;av.run=false;fireAct(P.k,P.id);return;}
  if(now-P.aim>250){P.aim=now;av.run=d>50;let gx,gy;
    if(P.k==='swing'&&q.sg){[gx,gy]=seatGround(q.sg.s);gx+=11;gy-=5;}else{const side=av.x<=q.x?-1:1;gx=q.x+side*9;gy=q.y;if(blocked(gx,gy)&&!blocked(q.x-side*9,gy))gx=q.x-side*9;}
    /* round the hammock and the fountain, not into them (it got stuck there); a new way only when they moved on */
    if(!av.target||Math.hypot(gx-P.gx,gy-P.gy)>6||P.gx===undefined){if(!av.target&&P.gx!==undefined)P.tries=(P.tries||0)+1;P.gx=gx;P.gy=gy;gGo(gx,gy);}}
}
function heartBurst(x,y,n){for(let i=0;i<n;i++)spawn({kind:'heart',x:x+(Math.random()*14-7),y:y-20-Math.random()*6,vx:(Math.random()-.5)*14,vy:-14-Math.random()*10,life:1.1+Math.random()*.6});}
function actFx(k,ax,ay,bx,by,fromMe,toMe,toId,snow=snowFight()){
  const now=performance.now();
  if(k==='chick'){chkThrow(ax,ay,bx,by,toMe,toId);return;}   /* 10-chick.js */
  if(k==='hug'&&(fromMe||toMe))buzzBeat('heart');
  else if(toMe){try{buzz(k==='push'||k==='balloon'?'drop':'double');}catch(e){}}
  if(k==='swing'){for(let i=0;i<5;i++)spawn({kind:'spark',x:bx+(Math.random()*12-6),y:by-14-Math.random()*8,vy:-10,life:.5});if(toMe&&mySeat!==null){swV+=swV<-.3?-.4:1.7;}return;}
  if(k==='balloon'){const d=Math.min(.9,.35+Math.hypot(bx-ax,by-ay)/260);spawn({kind:'balloon',snow,sx:ax,sy:ay-18,tx:bx,ty:by-14,x:ax,y:ay-18,life:d,onHit:()=>{
    if(snow){
      for(let i=0;i<24;i++){
        const a=i*Math.PI/12,v=12+Math.random()*27;
        spawn({kind:'powder',x:bx,y:by-14,vx:Math.cos(a)*v,vy:Math.sin(a)*v-12,life:.35+Math.random()*.35});
      }
      Sfx.hop(.45);return;
    }
    splash(bx,by-14,22,.7,false);
    if(toMe)myWetUntil=performance.now()+4000;else if(toId&&ghosts[toId])ghosts[toId].wetUntil=performance.now()+4000;}});return;}
  if(k==='fling'){for(let i=0;i<10;i++)spawn({kind:'spark',x:bx+(Math.random()*14-7),y:by-12-Math.random()*10,vy:-16,life:.6});try{Sfx.hop(.6);}catch(e){}if(toMe)startFling(ax);else if(toId&&fromMe&&scene==='garden'){const P=flingPath(bx,by,ax);P.n=-1;ghFlStart(toId,P,true);}return;}
  if(k==='hug'||k==='kiss'){if(k==='kiss'&&(fromMe||toMe))setTimeout(()=>{try{crSfx.smack(true);}catch(e){}},500);
    loveStart(k,fromMe?null:actFromId||undefined,toMe?null:toId||undefined,ax,ay,bx,by);}   /* 10-love.js */
  else if(k==='push'){for(let i=0;i<8;i++)spawn({kind:'puff',x:bx+(Math.random()*10-5),y:by-4-Math.random()*10,vy:-6,life:.45});
    if(toMe)startKnock(ax,ay);}
}
function startKnock(ax,ay){
  slide=null;if(wsSeat!==null){wsSeat=null;lastPres='';}   // pushed off the seesaw
  if(riding)dismount();
  if(scene!=='garden'||av.jump)return;let dx=av.x-ax,dy=av.y-ay,d=Math.hypot(dx,dy)||1;dx/=d;dy/=d;if(Math.abs(dx)<.3){dx=dx<0?-.6:.6;}
  let dist=46,tx,ty;for(;dist>6;dist-=6){tx=clamp(av.x+dx*dist,-OX+8,CW+OX-8);ty=clamp(av.y+dy*dist*.5,146,WORLD_H-6);if(isWater(tx,ty)||!blocked(tx,ty))break;}
  if(dist<=6)return;av.target=null;av.swim=false;knock={fx:av.x,fy:av.y,tx,ty,t:0,d:.6,spin:dx<0?-1:1};
}
function updateKnock(dt){const K=knock;K.t+=dt/K.d;const k=Math.min(1,K.t);av.x=K.fx+(K.tx-K.fx)*k;av.y=K.fy+(K.ty-K.fy)*k;av.kh=Math.sin(Math.PI*k)*16;av.moving=false;
  if(Math.random()<.5)spawn({kind:'puff',x:av.x,y:av.y-av.kh-6,vy:-2,life:.3});
  if(k>=1){knock=null;av.kh=0;if(isWater(av.x,av.y)){av.swim=true;splash(av.x,av.y-6,18);}else{for(let i=0;i<6;i++)spawn({kind:'puff',x:av.x+(Math.random()*12-6),y:av.y-1,vy:-5,life:.4});}}}
/* ---------- flung off the seesaw: up high, a turn and a half, head first into the grass, a moment of stars ---------- */
let fling=null;
function startFling(ax){
  if(scene!=='garden')return;slide=null;if(riding)dismount();if(tramp)trampOff();
  wsSeat=null;pendWs=null;lastPres='';knock=null;av.target=null;av.swim=false;
  const P=flingPath(av.x,av.y,ax);flN=(flN+1)%1000;
  fling={fx:av.x,fy:av.y,tx:P.tx,ty:P.ty,t:0,d:FL_D,dir:P.dir,ph:'fly',ht:0,n:flN};try{Sfx.whee();}catch(e){}
}
// where a fling from (x,y), pushed from ax, lands: the same sum on every screen in the garden
const FL_D=1.05,FL_HEAD=1.9;let flN=0;
function flingPath(x,y,ax){const dir=x<ax?-1:1;
  let dist=72,tx=x,ty=y+6;for(;dist>10;dist-=6){tx=clamp(x+dir*dist,-OX+8,CW+OX-8);ty=clamp(y+8,146,WORLD_H-6);if(isWater(tx,ty)||!blocked(tx,ty))break;}
  if(dist<=10){tx=x;ty=clamp(y+6,146,WORLD_H-6);}
  return {fx:x,fy:y,tx,ty,dir};}
/* a friend flung off the seesaw (Sisi, 10 Dec 2026: "not in sync"): every screen plays the flight itself, the same arc,
   turns and landing on the head with stars, from the start and end the flung player sends once (presence 'fg'); the
   one who threw starts it the moment they throw, and the real numbers replace the guess when they come in */
const ghFl={};
function ghFlStart(id,P,pred){const e=ghFl[id],now=performance.now();
  ghFl[id]={n:P.n,fx:P.fx,fy:P.fy,tx:P.tx,ty:P.ty,dir:P.dir,pred:!!pred,t0:e&&e.pred&&!pred&&now-e.t0<800?e.t0:now,landed:false};}
function ghFlApply(o,id,fg){const now=performance.now();
  if(fg&&(!ghFl[id]||ghFl[id].n!==fg[0]))ghFlStart(id,{n:fg[0],fx:fg[1],fy:fg[2],tx:fg[3],ty:fg[4],dir:fg[5]},false);
  const F=ghFl[id];if(!F)return;const e=(now-F.t0)/1000;
  if(e>FL_D+FL_HEAD){delete ghFl[id];return;}
  o.ws=0;o.sg=null;o.sl=0;o.moving=false;o.run=false;
  if(e<FL_D){const k=e/FL_D,q=Math.floor(k*6.99)%4;o.x=F.fx+(F.tx-F.fx)*k;o.y=F.fy+(F.ty-F.fy)*k-Math.sin(Math.PI*k)*46;o.fl=F.dir>0?q:(4-q)%4;o.dir=F.dir;
    if(Math.random()<.3)spawn({kind:'puff',x:o.x,y:o.y-10,vy:-2,life:.3});return;}
  o.x=F.tx;o.y=F.ty;
  if(!F.landed){F.landed=true;if(isWater(F.tx,F.ty)){splash(F.tx,F.ty-6,22);delete ghFl[id];return;}try{Sfx.sit(.5);}catch(err){}for(let i=0;i<8;i++)spawn({kind:'puff',x:F.tx+(Math.random()*14-7),y:F.ty-1,vy:-6,life:.45});}
  o.fl=4;}
window.__flingMe=ax=>startFling(ax);   // tests: fly off as if thrown from ax
window.__ghFl=id=>{id=id||Object.keys(ghFl)[0];const F=ghFl[id];return F?{pred:F.pred,landed:F.landed,t:(performance.now()-F.t0)/1000,tx:F.tx,ty:F.ty}:null;};
function updateFling(dt){const F=fling;
  if(F.ph==='fly'){F.t+=dt/F.d;const k=Math.min(1,F.t);av.x=F.fx+(F.tx-F.fx)*k;av.y=F.fy+(F.ty-F.fy)*k;av.kh=Math.sin(Math.PI*k)*46;av.moving=false;av.dir=F.dir;av.back=false;
    if(Math.random()<.4)spawn({kind:'puff',x:av.x,y:av.y-av.kh-10,vy:-2,life:.3});
    if(k>=1){av.kh=0;if(isWater(av.x,av.y)){fling=null;av.swim=true;splash(av.x,av.y-6,22);return;}
      F.ph='head';F.ht=0;try{Sfx.sit(.7);}catch(e){}for(let i=0;i<8;i++)spawn({kind:'puff',x:av.x+(Math.random()*14-7),y:av.y-1,vy:-6,life:.45});}}
  else{F.ht+=dt;if(F.ht>1.9){fling=null;lastPres='';for(let i=0;i<4;i++)spawn({kind:'puff',x:av.x+(Math.random()*10-5),y:av.y-1,vy:-4,life:.35});}}
}
// quarter turns only (whole pixels, no smudged in-between angles): 1, 2, 3 while flying, 4 = standing on your head
function myFl(){if(!fling)return 0;if(fling.ph==='head')return 4;const q=Math.floor(Math.min(1,fling.t)*6.99)%4;return fling.dir>0?q:(4-q)%4;}
window.__fling=()=>fling?fling.ph:null;   // automated checks
function withTurn(q,x,y,fn){q=q===4?2:q|0;if(!q){fn();return;}const cx=Math.round(x),cy=Math.round(y)-11;g.save();g.translate(cx,cy);g.rotate(q*Math.PI/2);g.translate(-cx,-cy);fn();g.restore();}
// little stars circling the head of whoever just landed on it
function dizzyStars(x,y,t){for(let i=0;i<3;i++){const a=t*5+i*2.09,sx=Math.round(x+Math.cos(a)*7),sy=Math.round(y-2+Math.sin(a)*2);R(sx,sy,1,1,'#ffe27a');if(Math.sin(a)>0){R(sx-1,sy,3,1,'#ffe27a');R(sx,sy-1,1,3,'#ffe27a');}}}

function processActs(){
  tickPendAct();
  if(!room)return;const ps=roomPeers();
  const mine=myPeer(),now=Date.now();
  for(const p of ps){if(p.isMe)continue;const a=(p.presence||{}).act;if(!a||typeof a.n!=='number'||actSeen[p.peer]===a.n)continue;
    const first=actSeen[p.peer]===undefined;actSeen[p.peer]=a.n;if(first&&!(a.at&&Math.abs(now-a.at)<8000))continue;
    if(!['hug','kiss','push','balloon','chick','swing','fling'].includes(a.k))continue;
    const ss=(p.presence||{}).s,myS=scene==='house'?'h':scene==='island'?'i':scene==='thought'?'t':scene==='group'?'r':'g';if((ss||'g')!==myS)continue;
    const from=ghosts[p.peer];if(!from)continue;
    let bx,by,toMe=a.to===mine;
    if(toMe){bx=av.x;by=av.y;}else{const gt=ghosts[a.to];if(!gt)continue;bx=gt.x;by=gt.y;}
    actFromId=p.peer;actFx(a.k,from.x,from.y,bx,by,false,toMe,a.to,typeof a.snow==='boolean'?a.snow:undefined);actFromId=null;}
}
addEventListener('pointerdown',e=>{if(!actMenu.contains(e.target))closeActMenu();},true);

/* ================= live status ================= */
const liveEl=document.getElementById('live'),toastEl=document.getElementById('toast');
let liveT=0,liveKey='',toastTimer=null,liveHinted=false;
function toast(msg,ms){toastEl.textContent=msg;toastEl.hidden=false;clearTimeout(toastTimer);toastTimer=setTimeout(()=>{toastEl.hidden=true;},ms||6000);}
function liveInfo(){const on=roomLive();return {on,n:on?1+roomPeers().filter(p=>!p.isMe&&p.kind==='viewer').length:0};}
function tickLive(now){
  if(now-liveT<500) return; liveT=now;
  const i=liveInfo(),all=i.on?Math.max(i.n,globalOnline()):0,k=i.on+':'+i.n+':'+all;
  if(k!==liveKey){liveKey=k;liveEl.classList.toggle('on',i.on);
    liveEl.textContent=i.on?String(all):'…';   /* a small green sign on the Friends sticker: how many are online (Sisi, 25 Dec 2026) */
    liveEl.title=i.on?(i.n+' here, '+all+' online'):'Connecting';liveEl.setAttribute('aria-label',liveEl.title);}
  if(!i.on&&roomInit&&now-roomT0>7000&&!liveHinted){liveHinted=true;try{console.info('[garden] live status'+liveDiag());}catch(e){}}
}
function liveDiag(){let all=0,mine=null;try{const ps=room?room.peers():[];all=ps.length;mine=ps.find(p=>p.isMe&&p.sameTab)||null;}catch(e){}
  return ' ['+(room?'room':'no room')+(roomErr?' '+roomErr:'')+', all '+all+', here '+roomPeers().length+', '+(gardenKey()||'no key')+(mine?(mine.guest?', guest':', member')+(mine.by?', id':', no id'):'')+(visiting?', visit':', home')+(myId?'':', signed out')+']';}
/* the green sign belongs to the Friends sticker: a tap opens the same friend book (the islands map is out, Sisi, 26 Dec 2026) */
liveEl.addEventListener('click',()=>{try{console.info('[garden] live status'+liveDiag());}catch(e){}
  document.getElementById('bGardens').click();});

/* ================= double swing (seen at an angle) ================= */
const SW={x:194,y:170,top:138,L:21};
const SWU=[-.8,.35]; // swing direction on screen: forward = towards front-left
let mySeat=null,swA=0,swV=0,pendSit=null;
function seatPivot(i){return [SW.x+(i?13:-13),SW.top+(i?4:-4)];}
function seatGround(i){return [SW.x+(i?13:-13),SW.y+(i?5:-3)];}
function seatPos(i,a){const [px,py]=seatPivot(i),s=Math.sin(a)*SW.L;return [px+s*SWU[0],py+Math.cos(a)*SW.L+s*SWU[1]];}
function seatTaken(i){if(mySeat===i)return true;return livePeers().some(p=>p.sg&&p.sg.s===i&&p.scene==='garden');}
function onSwing(lx,ly){return lx>SW.x-36&&lx<SW.x+36&&ly>SW.top-12&&ly<SW.y+13;}
function sitDown(i){if(seatTaken(i)&&mySeat!==i)return;mySeat=i;swA=0;swV=0;av.swim=false;av.back=false;av.target=null;lastPres='';}
function standUp(){if(mySeat===null)return;const [gx,gy]=seatGround(mySeat);mySeat=null;av.x=gx-6;av.y=gy+4;lastPres='';}
function pump(k){if(mySeat===null)return;const dir=Math.abs(swV)>.15?Math.sign(swV):(swA>0?-1:1);swV+=dir*k;}
function jumpOff(){
  if(mySeat===null)return;const i=mySeat,[sx,sy]=seatPos(i,swA),[gx,gy]=seatGround(i),fwd=swV>=0,pw=Math.min(1,Math.abs(swV)/2.4);
  mySeat=null;lastPres='';
  av.x=sx;av.y=sy+9;av.target=null;av.back=false;
  if(!fwd){av.x=gx+9;av.y=gy-4;return;}
  let dist=18+pw*56,tx,ty;for(;dist>6;dist-=5){tx=clamp(gx+SWU[0]*dist,-OX+8,CW+OX-8);ty=clamp(gy+SWU[1]*dist+4,146,WORLD_H-6);if(isWater(tx,ty)||!blocked(tx,ty))break;}
  if(dist>6)knock={fx:av.x,fy:av.y,tx,ty,t:0,d:.45+pw*.35,spin:-1};else{av.x=gx-6;av.y=gy+4;}
}
function updateSwing(dt){
  if(mySeat===null&&pendSit!==null){const [gx,gy]=seatGround(pendSit);if(Math.hypot(av.x-(gx-6),av.y-(gy+4))<9){const i=pendSit;pendSit=null;sitDown(i);}else if(!av.target)pendSit=null;}
  if(mySeat===null)return false;
  swV+=(-9.8*Math.sin(swA)-.12*swV)*dt;swA+=swV*dt;
  if(swA>1.05){swA=1.05;swV=-Math.abs(swV)*.5;}if(swA<-1.05){swA=-1.05;swV=Math.abs(swV)*.5;}
  const [sx,sy]=seatPos(mySeat,swA);av.x=sx;av.y=sy+9;av.moving=false;
  return true;
}
function drawRope(x0,y0,x1,y1,c){const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0))|0;for(let k=0;k<=n;k++){const f=n?k/n:0;R(Math.round(x0+(x1-x0)*f),Math.round(y0+(y1-y0)*f),1,1,c);}}
addEventListener('keydown',e=>{if(mySeat===null||document.activeElement&&document.activeElement.tagName==='INPUT')return;const k=e.key.toLowerCase();
  if(k===' '){e.preventDefault();pump(.9);}else if(['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k)){e.preventDefault();leaveSwing(null);}},true);
// tap elsewhere while sitting: jump off when swinging fast, otherwise just get up and walk there
function leaveSwing(tgt){
  if(mySeat===null)return;
  if(Math.abs(swV)>1.1){jumpOff();return;}
  standUp(); if(tgt) av.target={x:clamp(tgt.x,-OX+6,CW+OX-6),y:clamp(tgt.y,145,WORLD_H-6)};
}

/* ================= alpaca to ride ================= */
const alp={x:176,y:244,hx:176,hy:244,tx:176,ty:244,next:performance.now()+9000,dir:-1,moving:false};
// pendRide: walking over to the alpaca to get on
let riding=false,pendRide=false;
function alpIdle(){return !riding&&!livePeers().some(p=>p.ride);}
/* lying down (Sisi, 15 Dec 2026, her reference): a round loaf with the head resting in front on the ground, ears up,
   eyes shut (a lid with one lash), a pink cheek; drawn from a pixel map, mirrored when it faces right */
const ALP_LIE=["....C...C.....................","...CKC.CKC....................","...CCCCCCC.......WWWWWWW......","..WCCCCCCCC...WWWCCRRRRCCW....",".WCMMMMMCCCSWCCCCCCRRRRCCCW...",".CMWMMMMMRRSCCCCCCCYYYYCCCCW..","WCMMMMMMCCCSCCCCCCCYCCYCCCCCW.","WCCCCCCCCCCSCCCCCCCCCCCCCCCCCW","WWWCCCCCCCSCCCCCCCCCCCCCCCCCCW","NWWWCCCCCSCCCCCCCCCCCCCCCCCCCS","WWWSCCCCSSCCCCCCCCCCCCCCCCCCSS",".SSSSSSSSSSSSSSSSSSSSSSSSSSSS."];
const ALP_LIEC={M:'#f4a7b9',Q:'#e8506c',W:'#fffaf0',C:'#f4ecdc',S:'#d8ccb2',H:'#6b5a46',N:'#2a2430',K:'#f4a7b9',R:'#e8506c',Y:'#f2c94c'};
function drawAlpacaLying(x,y,dir){const w=ALP_LIE[0].length,h=ALP_LIE.length,x0=x-15,y0=y-h;if(X===g)ell(x+1,y,14,2,'rgba(40,80,40,.28)');
  ALP_LIE.forEach((r,j)=>[...r].forEach((ch,i)=>{const c=ALP_LIEC[ch];if(c)R(dir>0?x0+w-1-i:x0+i,y0+j,1,1,c);}));}
// Same feet, saddle and portrait anchors as Mochi. Mirror around the body.
function drawWinterDeer(x,y,dir,frame,t,tuck){
  const fur='#a06c48',light='#dfa868',cream='#fff4d2',dark='#4a3830',hoof='#2a2430';
  const p=(u,v,w,h,col)=>R(x+(dir>0?u:1-u-w),y+v,w,h,col);
  if(X===g)ell(x,y,11,2,'rgba(40,54,80,.26)');
  const dy=tuck?5:0;
  if(!tuck)[-7,-4,4,7].forEach((a,i)=>{
    const l=frame&&i%2===frame-1?2:0;
    p(a,-8,2,7-l,i%2?dark:fur);p(a,-2-l,2,2,hoof);
  });
  const b=(a,v,w,h,c)=>p(a,v+dy,w,h,c);
  b(-12,-15,4,3,cream);b(-11,-12,3,1,light);
  b(-9,-15,18,9,fur);b(-8,-16,16,2,light);b(-10,-13,2,5,fur);
  b(-8,-7,15,2,dark);b(-6,-9,12,2,cream);
  b(-8,-13,2,1,cream);b(-6,-11,1,1,cream);
  b(-4,-16,8,4,'#d9483b');b(-4,-13,8,1,'#ffd23f');
  if(tuck){p(-8,-2,6,2,dark);p(3,-2,5,2,dark);}
  const hy=tuck?13:0;
  const h=(a,v,w,d,c)=>p(a,v+hy,w,d,c);
  if(!tuck){p(5,-23,6,15,fur);p(9,-21,2,11,cream);p(5,-19,7,2,'#d9483b');p(8,-17,3,3,'#ffd23f');p(9,-16,1,1,cream);}
  // Branching antlers and two chestnut ears.
  h(5,-30,2,6,dark);h(2,-30,5,2,dark);h(1,-33,2,5,dark);h(5,-32,1,3,dark);
  h(10,-30,2,5,dark);h(10,-30,4,2,dark);h(13,-33,2,5,dark);h(10,-32,1,3,dark);
  h(1,-27,5,3,fur);h(2,-26,3,1,'#f4a7b9');h(11,-27,3,2,fur);
  h(4,-26,9,5,fur);h(5,-27,7,2,light);h(6,-22,7,2,cream);
  h(10,-23,5,3,cream);h(14,-24,2,2,'#d9483b');h(7,-23,2,1,'#eba3bb');
  if(tuck||t%4>3.86)h(8,-24,3,1,hoof);
  else{h(9,-26,2,3,hoof);h(10,-26,1,1,'#ffffff');}
  if(tuck){p(5,-7,7,2,'#d9483b');p(9,-5,2,2,'#ffd23f');}
}
function drawAlpaca(x,y,dir,frame,t,tuck,happy,mounted){
  if(gsty().id==='gszh')return zhCrane(Math.round(x),Math.round(y),dir,frame,t,tuck,happy,mounted);
  if(gsty().city)return sfDog(Math.round(x),Math.round(y),dir,frame,t,tuck);
  if(gsty().id==='gsgoth')return daCat(Math.round(x),Math.round(y),dir,frame,t,tuck,mounted);
  if(gsty().id==='gssafari')return svElephant(x,y,dir,frame,tuck);
  if(gsty().id==='gswinter')return drawWinterDeer(Math.round(x),Math.round(y),dir,frame,t,tuck);
  x=Math.round(x);y=Math.round(y);if(tuck){drawAlpacaLying(x,y,dir);return;}const C='#f4ecdc',Cl='#fffaf0',Cs='#d8ccb2',H='#6b5a46',O='#2a2430';
  if(tuck){y+=5;[-7,3].forEach(lx=>{R(x+lx,y-7,5,2,Cs);R(x+lx+(dir>0?4:0),y-6,1,1,H);});} // lying down, legs folded under the belly
  else{ell(x,y,11,2,'rgba(40,80,40,.28)');
  [-6,-3,3,6].forEach((lx,i)=>{const lift=frame&&((i%2)===(frame-1))?1:0;R(x+lx-1,y-7,2,6-lift,Cs);R(x+lx-1,y-1-lift,2,1,H);});}
  R(x-9,y-15,18,9,C);R(x-8,y-16,16,1,C);R(x-10,y-13,1,5,C);R(x+9,y-13,1,5,C);R(x-8,y-6,16,1,Cs);
  R(x-7,y-16,3,1,Cl);R(x+2,y-16,4,1,Cl);R(x-dir*10-1,y-14,2,3,Cl);
  const hd=tuck?4:0;   /* asleep: the neck bows and the head rests lower, eyes shut (Sisi, 15 Dec 2026: cuter when it sleeps) */
  const nx=x+dir*7;R(nx-2,y-23+hd,4,10-hd,C);R(nx-2,y-17+hd,4,1,Cs);
  const hx=x+dir*8+(tuck?dir:0),hy=y+hd;R(hx-3,hy-28,6,6,C);R(hx-2,hy-29,4,1,Cl);
  if(tuck){R(hx-3-dir,hy-30,1,2,C);R(hx+2-dir,hy-30,1,2,C);}else{R(hx-3,y-31,1,3,C);R(hx+2,y-31,1,3,C);}
  R(dir>0?hx+2:hx-5,hy-25,4,3,Cl);R(dir>0?hx+5:hx-5,hy-25,1,1,O);
  if(tuck){const cx=hx+(dir>0?1:0);R(cx-2,hy-26,1,1,O);R(cx-1,hy-25,2,1,O);R(cx+1,hy-26,1,1,O);R(dir>0?hx-1:hx+1,hy-23,2,1,'#f4a7b9');}else R(hx+dir,y-26,1,1,O);
  R(dir>0?hx+3:hx-4,hy-23,2,1,'#e9a0a8');
  const AG=!tuck&&scene==='garden'&&typeof gsty==='function'&&gsty().city;   /* 2084 (Sisi, 18 Dec 2026, "FBI-mäßig cooler"): an agent */
  if(!AG){R(x-4,y-16,8,3,'#e8506c');R(x-4,y-14,8,1,'#f2c94c');R(x-4,y-13,1,2,'#f2c94c');R(x+3,y-13,1,2,'#f2c94c');return;}
  R(x-4,y-16,8,3,'#1d1a22');R(x-4,y-16,8,1,'#2d2d35');R(x-4,y-13,1,2,'#1d1a22');R(x+3,y-13,1,2,'#1d1a22');R(x+dir*2,y-15,1,1,'#f2d16b');   /* black saddle cloth, gold badge */
  R(dir>0?hx-2:hx-3,y-27,6,2,'#1d1a22');R(dir>0?hx+3:hx-4,y-27,2,1,'#1d1a22');R(dir>0?hx+1:hx-1,y-27,1,1,'#a8e0da');   /* dark shades with a mint glint */
  const ex=dir>0?hx-3:hx+2;R(ex,y-26,1,1,'#cfd6da');for(let k=0;k<5;k++)R(ex-dir*(k%2),y-25+k,1,1,'#1d1a22');}   /* earpiece and its coiled wire */
function drawRiderSwim(x,y,dir,look,moving,t,heart,pass){
  const wl=Math.round(y-7+Math.sin(t*3)*0.6);
  g.save();g.beginPath();g.rect(x-30,wl-60,60,60);g.clip();
  drawRider(x,y+6,dir,look,false,t,heart,pass);g.restore();
  const k=Math.floor(t*4)%2;ell(Math.round(x),wl,14+k,2,'#9fdcfa');ell(Math.round(x),wl,11,1,'#3f9ad8');
  if(moving){R(Math.round(x-dir*15),wl,3,1,'#cfeefc');R(Math.round(x-dir*18),wl+1,2,1,'#cfeefc');}
}
function drawRider(x,y,dir,look,moving,t,heart,pass,duck){
  const fr=moving?Math.floor(t*7)%2+1:0,bob=moving&&fr===1?1:0;
  const saf=gsty().id==='gssafari',front=pass?(saf?-dir:dir*2):saf?-dir*5:-dir,back=-dir*(saf?11:6),sy=gsty().id==='gszh'?12:gsty().id==='gsgoth'?7:saf?16:9;
  drawAlpaca(x,y-bob,dir,fr,t,false,false,true);
  if(pass)drawAvatar(X,x+back,y-sy-bob,pass.look,{sit:true,ride:true,shadow:false,blink:((t+1.3)%4)<.12,t});
  drawAvatar(X,x+front,y-sy-bob,look,{sit:true,ride:true,shadow:false,blink:(t%4)<.12,heart,t});
  R(Math.round(x+front)-2,Math.round(y)-sy-4-bob,4,2,'#e8506c');
  if(duck)rdPut(rdDuckCv(false),x-dir*10,y-sy-5-bob,dir);   /* the lost duckling on its way home (10-ride.js) */
}
// riding together: tap someone on the alpaca, "Ride along", and you sit behind them; any tap or step gets you off again
let passOf=null,pendPass=null;
function passengerOf(id){return id===myPeer()?livePeers().find(p=>p.pl===id&&p.scene==='garden'):passOf===id?{me:true,look:meLook()}:livePeers().find(p=>p.pl===id&&p.scene==='garden');}
function canPillion(p){return !!p&&p.ride&&!p.swim&&p.scene==='garden'&&!riding&&!passOf&&mySeat===null&&!passengerOf(p.id);}
function goPillion(id){const p=peerById(id);if(!canPillion(p)||av.swim||av.jump||knock)return;pendPass=id;av.run=false;av.target={x:p.x,y:p.y+3};}
function hopOn(id){pendPass=null;passOf=id;av.target=null;Sfx.sit();lastPres='';for(let i=0;i<5;i++)spawn({kind:'spark',x:av.x+(Math.random()*14-7),y:av.y-22-Math.random()*8,vy:-10,life:.5});}
function hopOff(){if(!passOf)return;const d=peerById(passOf),dir=(d&&ghosts[d.id]&&ghosts[d.id].dir)||1;passOf=null;
  const nx=av.x-dir*13;if(scene==='garden'&&!blocked(nx,av.y+3)&&!isWater(nx,av.y+3)){av.x=nx;av.y+=3;}lastPres='';}
function updatePillion(){
  if(pendPass){const d=peerById(pendPass);if(!canPillion(d)||!av.target){pendPass=null;}else{av.target={x:d.x,y:d.y+3};if(Math.hypot(av.x-d.x,av.y-d.y)<14)hopOn(pendPass);}}
  if(!passOf)return;
  const d=peerById(passOf);
  // off when the rider gets off or leaves, when two hop on at once (the lower id stays), or when I walk
  const twin=livePeers().find(p=>p.pl===passOf&&String(p.id)<String(myPeer()));
  if(scene!=='garden'||!d||!d.ride||d.scene!=='garden'||twin||['arrowup','arrowdown','arrowleft','arrowright','w','a','s','d'].some(k=>keys[k])){hopOff();return;}
  av.x=d.x;av.y=d.y;av.dir=(ghosts[d.id]&&ghosts[d.id].dir)||av.dir;av.moving=d.moving;av.target=null;av.swim=false;
}
function alpRideReady(){
  return scene==='garden'&&!visiting&&alpIdle()&&!av.swim&&!av.jump&&!knock&&!slide&&!drive&&!passOf&&mySeat===null&&wsSeat===null&&!tramp&&!fish&&!fling;
}
function goRide(){
  if(!alpRideReady())return false;
  if(abedIn()){sqHit('abed',.6);buzz('tap');abedWake();return true;}   /* asleep: the first tap wakes him */
  if(gun)gunPut();
  av.hop=null;av.run=false;pendPass=null;pendRide=true;
  alp.moving=false;
  if(Math.hypot(av.x-alp.x,av.y-alp.y)<11)mount();
  else gGo(alp.x,alp.y);
  return true;
}
function mount(){pendRide=abedWant=false;riding=true;alpOnMount();Sfx.sit();av.target=null;av.x=alp.x;av.y=alp.y;av.dir=alp.dir;lastPres='';for(let i=0;i<5;i++)spawn({kind:'spark',x:av.x+(Math.random()*14-7),y:av.y-22-Math.random()*8,vy:-10,life:.5});}
function dismount(){if(!riding)return;if(av.swim||av.jump)return;riding=false;
  alp.x=alp.hx=alp.tx=av.x;alp.y=alp.hy=alp.ty=av.y;alp.dir=av.dir||1;alp.next=performance.now()+4000;
  const nx=av.x-(av.dir||1)*11;if(!blocked(nx,av.y+2)&&!isWater(nx,av.y+2)){av.x=nx;av.y+=2;}lastPres='';}
// one alpaca for everyone: the garden's owner (or, without them, the lowest peer id) moves it, the others follow
var alpDrop=null;
function alpLeader(){
  if(scene!=='garden'||!roomLive())return {me:true};
  const ps=livePeers().filter(p=>p.scene==='garden');if(!ps.length)return {me:true};
  if(!visiting)return {me:true};
  const h=ps.find(p=>p.by&&p.by===visiting.id);if(h)return {peer:h};
  const mine=myPeer(),low=ps.reduce((a,p)=>String(p.id)<String(a.id)?p:a,ps[0]);
  return String(mine)<String(low.id)?{me:true}:{peer:low};
}
function updateAlpaca(dt){
  rdWatch(dt);   /* out of the forest: Mochi is home again (10-ride.js) */
  updatePillion();
  if(!alpTools.hidden&&(scene!=='garden'||!alpIdle()||visiting||document.querySelector('.modal.show')))alpTools.hidden=true;
  if(scene!=='garden')return;
  if(riding){alp.x=av.x;alp.y=av.y;alpRideTick(dt);if(av.moving&&!av.swim&&!av.jump)buzzRide('trot');return;}
  if(alpDrop){alp.x=alp.hx=alp.tx=alpDrop.x;alp.y=alp.hy=alp.ty=alpDrop.y;alp.next=performance.now()+4000;alpDrop=null;}
  const L=alpLeader();
  if(!L.me&&!pendRide){const a=L.peer.ap;
    if(a){if(Math.hypot(a[0]-alp.x,a[1]-alp.y)>60){alp.x=a[0];alp.y=a[1];}else{const f=1-Math.exp(-dt*6);alp.x+=(a[0]-alp.x)*f;alp.y+=(a[1]-alp.y)*f;}
      alp.dir=a[2]>0?1:-1;alp.moving=!!a[3];alp.hx=alp.tx=a[0];alp.hy=alp.ty=a[1];return;}}
  if(pendRide){if(!alpRideReady()){pendRide=false;}else if(Math.hypot(av.x-alp.x,av.y-alp.y)<11){mount();return;}else if(!av.target)pendRide=false;}
  if(alpNapping(alpHere())&&!alpTreat&&!alpGag){if(abedKind())abedLie();alp.moving=false;return;}   /* napping (10-alpaca.js): in his bed */
  if(!abedWant)abedUp();
  const now=performance.now();
  const toBed=!pendRide&&abedGo();
  if(!toBed&&now>alp.next&&!pendRide){alp.next=now+3500+Math.random()*4500;for(let k=0;k<6;k++){const tx=alp.hx+(Math.random()*36-18),ty=alp.hy+(Math.random()*20-10);
    if(!blocked(tx,ty)&&!blocked(tx-10,ty)&&!blocked(tx+10,ty)&&!farmSignNear(tx,ty)&&!isWater(tx,ty)&&ty>150&&ty<345&&tx>-OX+14&&tx<CW+OX-14){alp.tx=tx;alp.ty=ty;break;}}}
  const dx=alp.tx-alp.x,dy=alp.ty-alp.y,d=Math.hypot(dx,dy);alp.moving=d>1&&!pendRide;alpTreatTick(dt);
  if(alp.moving){const sp=alpTreat||alpGag?30:toBed?45:11,go=Math.min(d,sp*dt),nx=alp.x+dx/d*go,ny=alp.y+dy/d*go;   /* to his bed at a trot (Sisi, 26 Dec 2026) */
    /* it doesn't walk into you at the wheel, nor through a parked tractor */
    const w=drive&&drive.tr?26:20;if(drive&&alpIn({x:nx,y:ny},av.x,av.y,w)&&(!alpIn(alp,av.x,av.y,w)||Math.hypot(nx-av.x,ny-av.y)<Math.hypot(alp.x-av.x,alp.y-av.y))||!toBed&&tracBlocked(nx,ny)&&!tracBlocked(alp.x,alp.y)){alp.tx=alp.x;alp.ty=alp.y;alp.moving=false;return;}
    alp.x=nx;alp.y=ny;if(Math.abs(dx)>.5)alp.dir=dx>0?1:-1;}
}

/* ================= slide ================= */
const SL={x:196,y:172};
let slide=null,pendSlide=false;
const slBase=()=>daPlay()?[SL.x-6,SL.y+2]:[SL.x+31,SL.y+1];
function chute(s){return [SL.x+11-35*s,SL.y-27+30*s+5*Math.sin(Math.PI*s)];}
function onSlide(lx,ly){return lx>SL.x-30&&lx<SL.x+36&&ly>SL.y-48&&ly<SL.y+9;}
function goSlide(){if(av.swim||av.jump||knock||slide)return;if(riding)dismount();pendSlide=true;av.run=false;const [bx,by]=slBase();av.target={x:bx,y:by};}
function updateSlide(dt){
  const S=slide;
  if(daPlay()){S.ph='slide';S.t=Math.min(1,S.t+dt/4);const a=Math.sin(S.t*4*Math.PI)*.52;av.x=SL.x-6+31*Math.sin(a);av.y=SL.y-36+31*Math.cos(a);av.back=av.moving=false;if(S.t>=1){slide=null;av.y=SL.y+6;}return;}
  if(S.ph==='climb'){S.t+=dt/.9;const k=Math.min(1,S.t),lk=Math.min(1,k/.85),st=Math.floor(lk*6);
    // up the ladder rung by rung (little hops), feet on the rungs, then one step across onto the platform
    const ly=SL.y-1-29*Math.min(1,(st+sstep(0,1,(lk*6)%1))/6),lx=SL.x+29-8*((SL.y-1-ly)/29)+2;
    av.x=k<.85?lx:lx+(SL.x+16-lx)*sstep(.85,1,k);av.y=ly;S.step=st;av.back=true;av.moving=true;if(k>=1){S.ph='slide';S.t=0;Sfx.whee();}}
  else{S.t+=dt/.85;const k=Math.min(1,S.t),s=k*k*.6+k*.4,[cx,cy]=chute(s);av.x=cx;av.y=cy+4;av.back=false;av.moving=false;
    if(k>=1){slide=null;av.dir=-1;Sfx.yay();for(let i=0;i<8;i++)spawn({kind:'spark',x:av.x+(Math.random()*16-8),y:av.y-10-Math.random()*8,vy:-12,life:.6});const tx=clamp(av.x-13,-OX+8,CW+OX-8),ty=av.y+5;
      if(!riding&&!blocked(tx,ty))knock={fx:av.x,fy:av.y,tx,ty,t:0,d:.32,spin:-1};
      for(let i=0;i<5;i++)spawn({kind:'puff',x:av.x+(Math.random()*8-4),y:av.y-1,vy:-5,life:.35});}}
}
function drawSlide(t){if(gsty().city){sfTanks(t);if(!slide)return;}if(daPlay())return daSwing(t);
  const Q=gsty().play,x=SL.x,y=SL.y,M=Q?Q.post:'#8f9aa3',Ml=Q?Q.postL:'#c3ccd3',Rd=Q?Q.chute:'#e8506c',Rl=Q?Q.chuteL:'#f58aa0',Rk=Q?Q.chuteD:'#b93a55';
  if(Q?.song)zhSlide(x,y);
  else{
    ell(x+16,y+2,13,3,'rgba(30,58,30,.28)');ell(x-14,y+5,14,2,'rgba(30,58,30,.22)');
    R(x+10,y-28,1,28,M);R(x+21,y-28,1,30,M);R(x-6,y-9,1,11,M);
    drawRope(x+29,y-1,x+21,y-30,M);drawRope(x+33,y+1,x+25,y-28,Ml);
    for(let k=1;k<6;k++){const f=k/6;R(Math.round(x+29-8*f),Math.round(y-1-29*f),5,1,Ml);}
    R(x+9,y-30,15,2,Q?Q.chuteL:'#d6d0c5');R(x+9,y-28,15,1,Q?Q.chuteD:'#a29a8d');R(x+9,y-38,1,8,M);R(x+23,y-38,1,8,M);R(x+9,y-38,15,1,Ml);
    if(gsty().id==='gscot')fairySlide(t);
  }
  const mine=slide,L=meLook();
  if(mine&&mine.ph==='climb')drawAvatar(g,av.x,av.y,L,{back:true,frame:(mine.step||0)%2,shadow:false,t});   // up the ladder, seen from behind
  if(!Q?.song){
    for(let k=0;k<=44;k++){const [cx,cy]=chute(k/44),rx=Math.round(cx),ry=Math.round(cy);R(rx-3,ry,7,3,Rd);}
    for(let k=0;k<=44;k++){const [cx,cy]=chute(k/44),rx=Math.round(cx),ry=Math.round(cy);R(rx-1,ry,2,1,Rl);R(rx-4,ry-1,1,3,Rk);R(rx+4,ry-1,1,3,Rk);}
    {const [ex,ey]=chute(1);R(Math.round(ex)-5,Math.round(ey)+3,9,1,Rk);}
  }
  if(mine&&mine.ph==='slide')drawAvatar(g,av.x,av.y,L,{sit:true,kick:1,shadow:false,blink:false,t});
}

/* ================= seesaw for two ================= */
// One seat at each end. Whoever's end is on the ground pushes off (tap the seesaw, or space) and the other end comes
// down, so two people take turns. Alone you just bounce up and land again. Nobody owns the plank: everyone runs the
// same little simulation from the riders' pushes, which travel in presence as ws:[seat, pushes, end that is down].
const WS={x:56,y:388,h:9,L:30,seat:24};        // ground under the pivot, pivot height, half the plank, where the seats are
const WS_MAX=Math.asin(WS.h/WS.L);              // tilt at which an end touches the grass
let wsTaps=[],wsSeat=null,pendWs=null,wsN=0,wsA=-WS_MAX,wsV=0,wsDown=0,wsSeen={},wsDiffT=0,wsKey='';
const wsSide=i=>i?1:-1;                          // seat 0 is the left end (down = negative tilt), seat 1 the right
function wsEnd(i,d){const k=wsSide(i)*d;return [WS.x+k*Math.cos(wsA),WS.y-WS.h+k*Math.sin(wsA)];}   // a point on the plank
function wsStand(i){return [WS.x+wsSide(i)*(WS.seat+3),WS.y+6];}
function onSeesaw(lx,ly){return Math.abs(lx-WS.x)<WS.L+4&&ly>WS.y-30&&ly<WS.y+7;}
// who sits where: me, or the friend sitting there (two on one seat: the lower id keeps it)
function wsRiders(){const r=[null,null];
  livePeers().forEach(p=>{if(p.scene==='garden'&&p.ws){const i=p.ws[0];if(!r[i]||String(p.id)<String(r[i].id))r[i]=p;}});
  if(wsSeat!==null&&!(r[wsSeat]&&String(r[wsSeat].id)<String(myPeer())))r[wsSeat]={me:true,id:myPeer()};
  return r;}
function goSeesaw(lx){
  if(av.swim||av.jump||knock||slide||passOf)return;if(riding)dismount();
  const r=wsRiders();let i=lx<WS.x?0:1;if(r[i])i=1-i;if(r[i]){const [gx,gy]=wsStand(lx<WS.x?0:1);av.target={x:gx,y:gy+4};return;}
  pendWs=i;av.run=false;const [gx,gy]=wsStand(i);gGo(gx,gy);}   // round the plank if you come from above (11 Dec 2026: the seesaw lies below the washing line now)
function wsSit(i){pendWs=null;wsSeat=i;av.target=null;av.moving=false;av.swim=false;wsN=0;lastPres='';Sfx.sit(.6);
  const r=wsRiders();if(!r[1-i])wsDown=i;}       // alone: your end goes down
function wsStandUp(walkTo){if(wsSeat===null)return;const [gx,gy]=wsStand(wsSeat);wsSeat=null;av.x=gx;av.y=gy;av.dir=gx<WS.x?-1:1;lastPres='';
  if(walkTo)av.target={x:clamp(walkTo.x,-OX+6,CW+OX-6),y:clamp(walkTo.y,145,WORLD_H-6)};}
// a push from seat i (mine or a friend's): with two on it the other end comes down, alone it is a hop
function wsKick(i,r){const both=!!(r[0]&&r[1]);if(both)wsDown=1-i;wsV=-wsSide(i)*(both?1.15:1.9);
  try{Sfx.hop(.45);}catch(e){}const [ex,ey]=wsEnd(i,WS.L-1);for(let k=0;k<4;k++)spawn({kind:'puff',x:ex+(Math.random()*6-3),y:WS.y-1,vy:-5,life:.3});}
function wsPush(){if(daPlay()){wsStandUp();return;}if(wsSeat===null)return;const i=wsSeat,now=performance.now();
  // three quick taps with a friend on the other end: slam your end down, they fly off (and land on their head)
  wsTaps=wsTaps.filter(x=>now-x<750);wsTaps.push(now);
  {const o=wsRiders()[1-i];if(wsTaps.length>=3&&o&&!o.me&&peerById(o.id)){wsTaps=[];wsDown=i;wsV=wsSide(i)*3.2;wsN=(wsN+1)%1000;lastPres='';fireAct('fling',o.id);return;}}
  if(Math.abs(wsA-wsSide(i)*WS_MAX)>.07||wsDown!==i&&wsRiders()[1-i])return;   // only from the ground, when it is your turn
  wsN=(wsN+1)%1000;lastPres='';wsKick(i,wsRiders());}
// every frame, for everyone in the garden: pushes from friends, then the plank swings and lands
function wsSim(dt){
  if(scene!=='garden'){if(wsSeat!==null){wsSeat=null;lastPres='';}pendWs=null;return false;}
  if(gardenKey()!==wsKey){wsKey=gardenKey();wsSeen={};if(wsSeat!==null){wsSeat=null;lastPres='';}}
  // on the way to a seat; if something on the way stops you close by (the laundry post), just climb on from there
  if(pendWs!==null){const [gx,gy]=wsStand(pendWs),d=Math.hypot(av.x-gx,av.y-gy);if(wsRiders()[pendWs])pendWs=null;else if(d<7||!av.target&&d<45)wsSit(pendWs);else if(!av.target)pendWs=null;}
  const r=wsRiders();
  if(wsSeat!==null&&!(r[wsSeat]&&r[wsSeat].me))wsStandUp();   // a friend took the same seat a moment earlier
  r.forEach((p,i)=>{if(!p||p.me)return;const n=p.ws[1];
    if(wsSeen[p.id]===undefined){wsSeen[p.id]=n;if(!(r[1-i]&&r[1-i].me))wsDown=p.ws[2];return;}
    if(n!==wsSeen[p.id]){wsSeen[p.id]=n;wsKick(i,r);}});
  if(r[0]&&!r[1])wsDown=0;else if(r[1]&&!r[0])wsDown=1;
  // two on it and both resting: if a friend sees the other end down for a while, follow them (the higher id gives in)
  else if(r[0]&&r[1]&&Math.abs(wsV)<.05){const o=r[0].me?r[1]:r[1].me?r[0]:r[0];
    if(o.ws&&o.ws[2]!==wsDown&&(!r[0].me&&!r[1].me||String(myPeer())>String(o.id))){wsDiffT+=dt;if(wsDiffT>1.2){wsDown=o.ws[2];wsDiffT=0;}}else wsDiffT=0;}
  const both=!!(r[0]&&r[1]),G=both?2.2:5.5;
  wsV+=wsSide(wsDown)*G*dt;wsV*=1-.6*dt;wsA+=wsV*dt;
  for(const sd of [-1,1])if(sd*wsA>WS_MAX){const hit=Math.abs(wsV);wsA=sd*WS_MAX;wsV=-wsV*.28;if(Math.abs(wsV)<.25)wsV=0;
    if(hit>.7){try{Sfx.sit(Math.min(.55,hit*.3));}catch(e){}const [ex]=wsEnd(sd>0?1:0,WS.L-1);for(let k=0;k<5;k++)spawn({kind:'puff',x:ex+(Math.random()*8-4),y:WS.y,vy:-6,life:.35});}}
  if(wsSeat===null)return false;
  const [sx,sy]=daPlay()?[WS.x+wsSide(wsSeat)*15,WS.y-6]:wsEnd(wsSeat,WS.seat);av.x=sx;av.y=Math.round(sy)+1;av.dir=wsSeat?-1:1;av.moving=false;av.target=null;av.back=false;
  return true;}
addEventListener('keydown',e=>{if(wsSeat===null||document.activeElement&&document.activeElement.tagName==='INPUT')return;const k=e.key.toLowerCase();
  if(k===' '){e.preventDefault();e.stopImmediatePropagation();wsPush();}
  else if(['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k)){wsStandUp();}},true);
// automated checks: a spot of the garden on the screen, and where you sit on the seesaw
window.__garden=(x,y)=>[(VX+x)*S,(y+OY-camR)*S];window.__seesawSpot=()=>window.__garden(WS.x-12,WS.y-6);
window.__ws=()=>wsSeat===null?null:{seat:wsSeat,a:Math.round(wsA*100)/100};
function drawSeesaw(t){if(daPlay())return daBench(t);
  const Q=gsty().play,x=WS.x,y=WS.y,py=y-WS.h,M=Q?Q.postL:'#8f9aa3',Ml=Q?Q.plankL:'#c3ccd3',Md=Q?Q.post:'#66717a',Y=Q?Q.plank:'#f2c94c',Yd=Q?Q.plankD:'#c9962a',Yl=Q?Q.plankL:'#fff0a8',Rd=Q?Q.seat:'#e8506c',Rk=Q?Q.seatD:'#b93a55';
  ell(x,y+1,WS.L,2,'rgba(30,58,30,.25)');
  if(Q?.song){ell(x,y,13,3,'#6b4430');ell(x,y-1,12,2,'#dfa868');}
  // the stand: a little metal A-frame on a wooden foot; a rock on the safari
  if(Q?.rock)svWsRock(x,y);else{R(x-8,y-1,17,2,'#7a4a2c');R(x-8,y-1,17,1,'#a8714a');
  for(let j=0;j<WS.h-1;j++){const w=Math.floor(j/2);R(x-1-w,py+1+j,1,1,M);R(x+1+w,py+1+j,1,1,Md);if(j>1)R(x-w,py+1+j,1+2*w,1,Q?Q.chuteD:'#7d8890');}}
  const cs=Math.cos(wsA),sn=Math.sin(wsA),P=k=>[Math.round(x+k*cs),Math.round(py+k*sn)];
  // the plank, 3 pixels thick with a dark underside, red seats at the ends
  for(let k=-WS.L;k<=WS.L;k++){const [px,qy]=P(k);R(px,qy-3,1,1,Yl);R(px,qy-2,1,2,Y);R(px,qy,1,1,Yd);}
  for(const i of [0,1]){for(let k=WS.seat-4;k<=WS.seat+4;k++){const [px,qy]=P(wsSide(i)*k);R(px,qy-4,1,1,Rd);R(px,qy-3,1,1,Rk);}
    const [ex,ey]=P(wsSide(i)*WS.L);R(ex-(i?0:1),ey-3,2,4,Yd);}
  if(Q?.song){
    for(let k=-WS.L;k<=WS.L;k++){
      const [u,v]=P(k);
      R(u,v-2,1,3,'#a33821');R(u,v-2,1,1,'#ed7441');R(u,v+1,1,1,'#6d3522'); /*palette:off*/
      if(Math.abs(Math.abs(k)-WS.seat)<=4){R(u,v-5,1,2,'#bf3321');R(u,v-5,1,1,'#ffb04e');} /*palette:off*/
    }
    disc(x,py-2,3,'#75361e');disc(x,py-2,2,'#ffc453'); /*palette:off*/
  }
  R(x-1,py-3,3,3,M);R(x,py-2,1,1,Ml);   // the bolt
  // the riders sit facing you (Sisi does not like the side profile, 2 Dec 2026); the handles stand beside them
  const r=wsRiders(),blink=(t%4)<.12;
  for(const i of [0,1]){const p=r[i];
    const [hx,hy]=P(wsSide(i)*(WS.seat-6));R(hx,hy-9,1,6,M);R(hx-1,hy-10,3,1,Ml);R(hx+(i?1:-1),hy-9,1,1,Md);
    if(!p)continue;const [sx,sy]=P(wsSide(i)*WS.seat),look=p.me?(myWetUntil>performance.now()?wetLook(meLook()):meLook()):wetL(p);
    drawAvatar(g,sx,sy+1,look,{sit:true,happy:Math.abs(wsV)>.6,blink:blink&&Math.abs(wsV)<=.6,shadow:false,t});}
}

/* ================= trampoline (from the shop) ================= */
// Tap it: you climb on and bounce, a little higher every time. Tap it (or yourself in the air)
// again for a somersault, tap anywhere else to get off.
let tramp=null,pendTramp=false;
function onTramp(lx,ly){if(!hereOwns('tramp'))return false;const [x,y]=DECO_AT.tramp;return Math.abs(lx-x)<18&&ly>y-28-(tramp?av.kh:0)&&ly<y+4;}
function goTramp(){if(tramp){trampFlip();return;}if(av.swim||av.jump||knock||fling||slide||passOf||wsSeat!==null||mySeat!==null)return;if(riding)dismount();
  const [x,y]=DECO_AT.tramp;pendTramp=true;av.run=false;av.target={x,y:y+7};}
function trampOn(){pendTramp=false;av.target=null;tramp={t:0,n:0,big:0,d:.5,h:6};av.moving=false;av.back=false;lastPres='';try{Sfx.hop(.35);}catch(e){}}
function trampOff(walkTo){if(!tramp)return;const [x,y]=DECO_AT.tramp;tramp=null;av.kh=0;av.x=x;av.y=y+8;lastPres='';
  for(let i=0;i<4;i++)spawn({kind:'puff',x:av.x+(Math.random()*8-4),y:av.y-1,vy:-4,life:.35});
  if(walkTo)av.target={x:clamp(walkTo.x,-OX+6,CW+OX-6),y:clamp(walkTo.y,145,WORLD_H-6)};}
function trampSim(dt){
  if(pendTramp&&!tramp){const [x,y]=DECO_AT.tramp;if(!hereOwns('tramp')||scene!=='garden')pendTramp=false;else if(Math.hypot(av.x-x,av.y-(y+7))<6)trampOn();else if(!av.target)pendTramp=false;}
  if(!tramp)return false;
  if(scene!=='garden'||!hereOwns('tramp')){tramp=null;av.kh=0;return false;}
  const T=tramp,[x,y]=DECO_AT.tramp;T.t+=dt/T.d;
  if(T.t>=1){T.t=0;T.n++;if(T.fl)for(let i=0;i<4;i++)spawn({kind:'spark',x:x+[-15,-9,9,15][i],y:y-14-(i%3)*3,vy:-9,life:.5});
    T.fl=null;T.up=0;T.h=T.big?34:Math.min(22,8+T.n*4);T.d=trDur(T.h);try{Sfx.hop(.25+T.h/90);}catch(e){}if(T.hit)trampUp();else if(T.big)trampSpin();T.big=0;
    for(let i=0;i<3;i++)spawn({kind:'puff',x:x+(Math.random()*16-8),y:y-8,vy:-3,life:.3});}
  if(!T.up&&T.t*T.d>.13)T.lv=0;   /* missed the moment: the row starts again */
  av.x=x;av.y=y+1;av.kh=9+T.h*Math.sin(Math.PI*T.t)-(T.t<.08||T.t>.92?1:0);av.moving=false;av.target=null;
  return true;}
function trampDip(){return tramp&&(tramp.t<.1||tramp.t>.9)?1:0;}   // the mat gives a little as you land
/* the somersault (Sisi, 25 Dec 2026: "auch auf dem Trampolin ein Salto", then "Mag Seitenprofil nicht, vielleicht vorwärts/rückwärts"):
   seen from the front, over your head towards you (dir 1) or backwards (dir -1): face, top of the head, back, feet, face again.
   Where you tap decides (André's wish, same evening: "ganz hoch springen, wenn man klickt, wenn man unten ist"): right as the feet touch
   the mat = a high jump, higher every time you hit it (TR_UP); in the air = a somersault, two turns when there is room for them;
   too late in the air = the somersault comes with the next bounce. */
let trN=0;const trGh={};
const TR_UP=[48,68,88];
const trDur=h=>.155*Math.sqrt(h);
function trampFlip(){const T=tramp,left=(1-T.t)*T.d;
  if(T.n&&T.t*T.d<.13&&!T.up){trampUp();return;}
  if(left<.17){T.hit=1;return;}
  if(!T.fl&&left>.5)trampSpin();else if(!T.fl||T.t>.5)T.big=1;}
/* the high jump; never higher than the picture on your screen */
function trampUp(){const T=tramp,y=DECO_AT.tramp[1];T.hit=0;T.up=1;T.lv=Math.min(TR_UP.length,(T.lv||0)+1);T.h=Math.max(34,Math.min(TR_UP[T.lv-1],y+OY-camR-66));
  const s=T.t*T.d;T.d=trDur(T.h);T.t=s/T.d;lastPres='';try{Sfx.hop(.55+T.lv*.12);}catch(e){}buzz('double');
  for(let i=0;i<8;i++)spawn({kind:'spark',x:DECO_AT.tramp[0]-16+i*4.6,y:y-11-(i%2)*3,vy:-14-(i%3)*5,life:.5});}
function trampSpin(){trN=trN%999+1;tramp.fl={n:trN,t0:tramp.t,dir:trN%2?1:-1,m:trTurns(tramp.d,tramp.t)};lastPres='';try{Sfx.whee(.35);}catch(e){}buzz('tap');}
const trTurns=(d,k0)=>Math.max(1,Math.floor(d*(.86-k0)/.52));
// where in the turn: k is the whole bounce 0..1, k0 where the turn began; q the picture (of TR_N), st 0 taking off, 1 turning, 2 arms up
const TR_N=12;
function trPose(k,k0,dir,m){const s=(k-k0)/(.86-k0);if(s<.08)return {st:0,q:0,dir};if(s>=1)return {st:2,q:0,dir};const q=(1+Math.floor((s-.08)/.92*(TR_N*m-1)))%TR_N;return {st:1,q:dir>0?q:(TR_N-q)%TR_N,dir};}
function myFlip(){return tramp&&tramp.fl?trPose(tramp.t,tramp.fl.t0,tramp.fl.dir,tramp.fl.m):null;}
/* The turning figure: her own front and back, given some depth (a round head, a flat body, the legs a little in front, arms stretched), turned over
   the sideways axis and put back on the pixel grid with the ink outline round it. So every outfit has all pictures without drawing them. */
const TR_W=48,TR_H=60,TR_CY=33,trCache=new Map();
function trSide(look,back,wing){const c=document.createElement('canvas');c.width=TR_W;c.height=TR_H;const x=c.getContext('2d',{willReadFrequently:true}),y0=TR_H/2+16;
  if(wing&&!back)potWings(x,24,y0,1,false);drawAvatar(x,24,y0,back&&look.hair==='long'?Object.assign({},look,{hair:'bob'}):look,{back,cheer:true,shadow:false,happy:!back,frame:0,t:1});   /* arms out; long hair flies off the back, so the clothes show */if(wing&&back)potWings(x,24,y0,1,true);
  const d=x.getImageData(0,0,TR_W,TR_H).data,o=new Array(TR_W*TR_H).fill(null),on=(a,b)=>a>=0&&b>=0&&a<TR_W&&b<TR_H&&d[(b*TR_W+a)*4+3]>127;
  for(let b=0;b<TR_H;b++)for(let a=0;a<TR_W;a++){if(!on(a,b))continue;const i=(b*TR_W+a)*4,ink=d[i]===42&&d[i+1]===36&&d[i+2]===48;
    if(ink&&b<y0-3&&(!on(a-1,b)||!on(a+1,b)||!on(a,b-1)||!on(a,b+1)))continue;   /* the old outline goes, a new one comes round the turned figure */
    o[b*TR_W+a]=[d[i],d[i+1],d[i+2]];}
  return o;}
function trPics(look,wing){const key=JSON.stringify(look)+(wing?'w':'');let P=trCache.get(key);if(P)return P;
  if(trCache.size>7)trCache.delete(trCache.keys().next().value);
  const hc=[1,3,5].map(i=>parseInt(look.hairColor.slice(i,i+2),16)),hs=hc.map(v=>Math.round(v+(255-v)*.24)),hair=c=>c[0]===hc[0]&&c[1]===hc[1]&&c[2]===hc[2];
  const F=trSide(look,false,wing),B=trSide(look,true,wing),y0=TR_H/2+16,V=[];
  for(let b=0;b<TR_H;b++)for(let a=0;a<TR_W;a++){const f=F[b*TR_W+a]||B[b*TR_W+a],k=B[b*TR_W+a]||f;if(!f)continue;
    const r=b-(y0-25),dx=Math.abs(a+.5-24),leg=r>=20,head=r<11;
    const h=wing&&dx>8?.5:head?Math.max(1,5*Math.sqrt(Math.max(0,1-(dx/7.5)**2))*Math.sqrt(Math.max(.12,1-((r-5.5)/6.5)**2))):leg?1.5:3;
    const y=b-TR_CY-(leg?2:0),z0=leg?2.5:0;
    const shine=head&&(r===3||r===4)&&dx<5&&dx>1&&hair(k);   /* a band of light round the hair, so dark hair doesn't turn into a blob */
    for(let z=-h;z<=h;z+=.5)V.push([a,y,z+z0,z>=h-.9?f:head||z<0?(shine&&z<-h+1||head&&r===1&&Math.abs(z)<1.1&&dx<4&&hair(k)?hs:k):f]);}
  P=[];
  for(let q=0;q<TR_N;q++){const t=q/TR_N*Math.PI*2,cs=Math.cos(t),sn=Math.sin(t),Z=new Float32Array(TR_W*TR_H).fill(-99),C=new Array(TR_W*TR_H).fill(null);
    for(const [a,y,z,c] of V)for(const e of [0,.5]){const yy=Math.round((y+e)*cs+z*sn)+TR_H/2,zz=-(y+e)*sn+z*cs,i=yy*TR_W+a;if(yy>=0&&yy<TR_H&&zz>Z[i]){Z[i]=zz;C[i]=c;}}
    for(let n=0;n<2;n++)C.map((c,i)=>c&&[1,-1,TR_W,-TR_W].filter(o=>C[i+o]).length<2?i:-1).forEach(i=>{if(i>=0)C[i]=null;});   /* no single pixels sticking out */
    const cv=document.createElement('canvas');cv.width=TR_W;cv.height=TR_H;const x=cv.getContext('2d'),im=x.createImageData(TR_W,TR_H);
    for(let b=1;b<TR_H-1;b++)for(let a=1;a<TR_W-1;a++){const i=b*TR_W+a,c=C[i]||(C[i-1]||C[i+1]||C[i-TR_W]||C[i+TR_W]?[42,36,48]:null);if(c)im.data.set([c[0],c[1],c[2],255],i*4);}
    x.putImageData(im,0,0);P.push(cv);}
  trCache.set(key,P);return P;}
function trDraw(x,y,look,P,id,pot,t){
  if(P.st===1&&pot!=='h'){const k=pot==='g'?2:1,cv=trPics(look,pot==='w')[P.q];   /* on a horse there is no turning, only the high jump */
    g.drawImage(cv,Math.round(x)-TR_W/2*k,Math.round(y)-Math.round(13*k)-(pot==='w'?8:0)-TR_H/2*k,TR_W*k,TR_H*k);return;}
  drawAvatar(g,x,y,look,Object.assign({frame:P.st?0:1,cheer:P.st===2,shadow:false,happy:true,t},pot&&pot!=='f'?{pk:id,pot}:{}));}
// what friends get: which somersault, which way, how long and high the bounce is, where in it the turn began; they play it themselves
function trSend(){const F=tramp&&tramp.fl;return F&&scene==='garden'?[F.n,F.dir,Math.round(tramp.d*1000),Math.round(tramp.h),Math.round(F.t0*100)]:0;}
function trApply(o,id,q){const now=performance.now();
  if(Array.isArray(q)&&q.length===5&&q.every(v=>Number.isFinite(v))&&(!trGh[id]||trGh[id].n!==q[0]))
    trGh[id]={n:q[0],dir:q[1]<0?-1:1,d:clamp(q[2],300,1600),h:clamp(q[3],0,TR_UP[TR_UP.length-1]),k0:clamp(q[4]/100,0,.7),at:now};
  const F=trGh[id];if(!F)return;const k=F.k0+(now-F.at)/F.d;
  if(k>=1||!hereOwns('tramp')){if(!q)delete trGh[id];return;}
  const [x,y]=DECO_AT.tramp;o.x=x;o.y=y+1-9-F.h*Math.sin(Math.PI*k);o.moving=false;o.tf=trPose(k,F.k0,F.dir,trTurns(F.d/1000,F.k0));}
// friends bouncing on it are drawn in front of it
function trSortY(p){if(!hereOwns('tramp'))return p.y;const [x,y]=DECO_AT.tramp;return Math.abs(p.x-x)<3&&p.y<y+2&&p.y>y-110?y+1:p.y;}
addEventListener('keydown',e=>{if(!tramp||document.activeElement&&document.activeElement.tagName==='INPUT')return;const k=e.key.toLowerCase();
  if(k===' '){e.preventDefault();e.stopImmediatePropagation();if(!e.repeat)trampFlip();}
  else if(['arrowleft','arrowright','arrowup','arrowdown','a','d','w','s'].includes(k))trampOff();},true);
window.__trampSpot=()=>window.__garden(DECO_AT.tramp[0],DECO_AT.tramp[1]-10);window.__tramp=()=>tramp?{n:tramp.n,kh:Math.round(av.kh),fl:tramp.fl?tramp.fl.n:0,t:tramp.t,d:tramp.d,h:Math.round(tramp.h),lv:tramp.lv||0,pose:myFlip()}:null;window.__trampPeer=()=>livePeers().map(p=>p.tf||null);   // automated checks

/* ================= clotheslines = to-do list ================= */
const GD={"G":[{"r":["...ooooooooo...",".ooaaaxxxaaaoo.","oahaaaaxaaaaaao","oaaaaaaaaaaaaao","oabaaaaaaaaabao",".oooxxxxxxxooo.","...oaaaaaaao...","...oxxxxxxxo...","...oaaaaaaao...","...oxxxxxxxo...","...oaaaaaaao...","...obbbbbbbo...","...ooooooooo..."],"p":[4,10]},{"r":["ooooooooooo","oxxkxxxkxxo","oahaaaaaaao","oahaabaaabo","oahaaoaaabo","oahao.oaabo","oahao.oaabo","oahao.oaabo","oahao.oaabo","oahao.oaabo","oahao.oaabo","oahao.oaabo","owwwo.owwwo","ooooo.ooooo"],"p":[2,8]},{"r":["oooo...oooo..","oxxo...oxxo..","owwo...owwo..","oxxo...oxxo..","oaao...oaao..","ohao...ohao..","oaaoo..oaaoo.","oaaaxo.oaaaxo","obbbxo.obbbxo",".oooo...oooo."],"p":[1,8]},{"r":["...oo...oo...","..oaao.oaao..","..oaaoooaao..","..oaaaaaaao..","..ohaaaaaao..","...oxxxxxo...","..oaaaaaaao..",".oahaaaaaaao.",".oaaaawaaaao.","oahaaaaaaaaao","oaawaaaaawaao","oaaaaaaaaaaao","obbbbbbbbbbbo","ooooooooooooo"],"p":[3,9]},{"r":[".....ooooo.....","....obbbbbo....","..ooobbbbbooo..",".oaaaowbwoaaao.","oaahaawawaaaaao","oaaoaaaaaaaoaao","oaaoaaaaaaaoaao","oaaoaaaaaaaoaao","oaaoabbbbbaoaao","oaaoabaaabaoaao","oxxoaaaaaaaoxxo","oooobbbbbbboooo","...ooooooooo..."],"p":[6,8]},{"r":["ooooooooooooo","oxxxxxwxxxxxo","oahaaawaaaaao","oaawaaaaawaao","oahaaaoaaaabo","oaawao.oawabo","oahaao.oaaabo","obbbbo.obbbbo","oooooo.oooooo"],"p":[2,10]},{"r":[".ooooooo.","oaaaaaaao","oahaoaaao","oxxxoxxxo","oaaaoaaao","oahaoaaao","oxxxoxxxo","oaaaoaaao","oaaaobbbo","oxxxowowo","oahao....","oaaao....","oxxxo....","obbbo....","owowo...."],"p":[4]},{"r":["....ooooooo....","..oooxxxxxooo..",".oaaaaaaaaaaao.","oaahaaaaaaaaaao","oaaowxwxwxwoaao","oaaoxwxwxwxoaao","oaaoaaaaaaaoaao","oaaoaaaaaaaoaao","oaaoaaaaaaaoaao","oxxoaaaaaaaoxxo","oooobbbbbbboooo","...oxxxxxxxo...","...ooooooooo..."],"p":[4,10]},{"r":["ooooooooooo","oaaaaaaaaao","oxxxxxxxxxo","oahaaaaaaao","oahaaaaaaao","oaaaaaaaaao","oaaaaaaaaao","oaaaaaaaaao","oxxxxxxxxxo","oaaaaaaaaao","oxxxxxxxxxo","obbbbbbbbbo","owowowowowo"],"p":[2,8]},{"r":["....ooo....","...owwwo...","...owwwo...","..ooooooo..",".oaahaaaao.","oaahaaaaaao","oaaaaaaaaao","oxwxwxwxwxo","oxxxxxxxxxo","oxbxbxbxbxo",".ooooooooo."],"p":[5]}],"COL":[["#f08aa0","#fff3e0"],["#6f9fd8","#f2d16b"],["#f2cf63","#e2603c"],["#7fcf9a","#fff3e0"],["#b99ae6","#5f4a9a"],["#fff3e0","#e8506c"],["#f08a5c","#fff3e0"],["#6fc9cf","#2f6fa8"]],"BASKET":["..oooooooo..",".owwxxwwaao.","oooooooooooo","okbkbkbkbkbo","obkbkbkbkbko","okbkbkbkbkbo",".obkbkbkbko.","..oooooooo.."]};
const CLN={x0:14,x1:90,rows:[464,426],h:23,per:5,max:10,bx:100,by:452};   // down left since 11 Dec 2026 (the vegetable garden took its place); the second line hangs in front of the hedge
const tdKind=td=>Number.isInteger(td.k)?td.k%GD.G.length:(hashStr(td.id||td.text)>>>0)%GD.G.length;
const tdCi=td=>Number.isInteger(td.c)?td.c%GD.COL.length:(hashStr(td.id||td.text)>>>3)%GD.COL.length;
const todosOf=()=>{const v=V();return v&&Array.isArray(v.todos)?v.todos:[];};
const gCache={};let basketCv=null;
function spriteCanvas(rows,pal){const cv=document.createElement('canvas');cv.width=rows[0].length;cv.height=rows.length;const c=cv.getContext('2d');
  rows.forEach((r,y)=>{for(let x=0;x<r.length;x++){const ch=r[x];if(ch==='.')continue;c.fillStyle=pal[ch];c.fillRect(x,y,1,1);}});return cv;}
function garmentCanvas(k,ci){const key=k+'|'+ci;if(!gCache[key]){const [a,x]=GD.COL[ci];
  gCache[key]=spriteCanvas(GD.G[k].r,{o:mix(a,'#2a2430',.68),a,b:mix(a,'#000000',.18),h:mix(a,'#ffffff',.45),x,w:ci===5?'#f2d16b':'#fffdf7',k:mix(x,'#2a2430',.5)});}return gCache[key];}
function ropeY(row,x){const f=(x-CLN.x0)/(CLN.x1-CLN.x0);return CLN.rows[row]-CLN.h+2+Math.sin(Math.PI*f)*3;}
function clSlot(i){const row=Math.floor(i/CLN.per),j=i%CLN.per,x=CLN.x0+8+(CLN.x1-CLN.x0-16)*(j+.5)/CLN.per;return {row,x,y:ropeY(row,x)};}
/* put away into the store box (Sisi, 19 Dec 2026: "put back clothing line"): gone from the garden, the to-dos stay */
function lineOff(){return ((hereW().off||{}).line||0)>0;}
window.__lineOff=()=>lineOff();   /* tests */
function lineRows(){return todosOf().length>CLN.per?2:1;}
function drawPin(x,y){R(x,y-2,2,5,'#4a2c1a');R(x,y-2,1,4,'#f0c987');R(x+1,y-2,1,4,'#c08a4a');}
function drawPost(px,gy){const h=CLN.h,O='#4a2c1a',W='#a8714a',Wl='#c98f63',Wd='#7a4a2c';
  ell(px,gy,5,1,'rgba(30,58,30,.3)');
  R(px-2,gy-h,5,h,O);R(px-1,gy-h+1,3,h-1,W);R(px-1,gy-h+1,1,h-1,Wl);R(px+1,gy-h+1,1,h-1,Wd);
  R(px-5,gy-h-1,11,4,O);R(px-4,gy-h,9,2,W);R(px-4,gy-h,9,1,Wl);
}
function drawGarment(x,ly,td,sw){
  const k=tdKind(td),cv=garmentCanvas(k,tdCi(td)),w=cv.width,h=cv.height,x0=Math.round(x-w/2),y0=Math.round(ly),b1=Math.ceil(h*.4),b2=Math.ceil(h*.72),s1=Math.round(sw*.5),s2=Math.round(sw);
  g.drawImage(cv,0,0,w,b1,x0,y0,w,b1);g.drawImage(cv,0,b1,w,b2-b1,x0+s1,y0+b1,w,b2-b1);g.drawImage(cv,0,b2,w,h-b2,x0+s2,y0+b2,w,h-b2);
  GD.G[k].p.forEach(px=>drawPin(x0+px,y0));
}
function drawLineRow(row,t){
  const gy=CLN.rows[row];
  drawPost(CLN.x0,gy);drawPost(CLN.x1,gy);
  for(let x=CLN.x0+1;x<CLN.x1;x++){const y=Math.round(ropeY(row,x));R(x,y+1,1,1,'rgba(74,44,26,.4)');R(x,y,1,1,'#f6efdd');}
  const L=todosOf().slice(0,CLN.max);
  L.forEach((td,i)=>{const s=clSlot(i);if(s.row===row)drawGarment(s.x,s.y,td,Math.sin(t*1.5+i*1.7)*1.3);});
  if(row===0&&!L.length)[.3,.5,.72].forEach(f=>{const x=Math.round(CLN.x0+(CLN.x1-CLN.x0)*f);drawPin(x,Math.round(ropeY(0,x)));});
}
/* its sticker for the store box and "Stored": two posts, the rope, a shirt and a sock */
function lineSticker(){const O='#4a2c1a',W='#a8714a',Wl='#c98f63';
  for(const px of [4,27]){R(px-1,7,3,18,O);R(px,8,1,17,W);R(px-3,5,7,3,O);R(px-2,6,5,1,Wl);}
  for(let x=6;x<26;x++){const y=7+Math.round(Math.sin(Math.PI*(x-4)/23)*2);R(x,y,1,1,'#f6efdd');}
  const a='#f08aa0',ao=mix(a,'#2a2430',.68),ah=mix(a,'#ffffff',.45),b='#6f9fd8',bo=mix(b,'#2a2430',.68),bh=mix(b,'#ffffff',.45);
  R(7,9,11,4,ao);R(8,10,9,2,a);R(9,13,7,7,ao);R(10,12,5,7,a);R(10,12,1,6,ah);R(9,8,1,2,'#c08a4a');R(15,8,1,2,'#c08a4a');
  R(19,9,4,8,bo);R(20,9,2,7,b);R(20,9,1,6,bh);R(19,15,6,4,bo);R(20,16,4,2,b);R(20,8,1,2,'#c08a4a');}
function drawBasket(){
  if(!basketCv)basketCv=spriteCanvas(GD.BASKET,{o:'#4a2c1a',k:'#e0b06a',b:'#b98444',w:'#fffdf7',x:'#f08aa0',a:'#6f9fd8'});
  ell(CLN.bx,CLN.by,7,2,'rgba(30,58,30,.3)');g.drawImage(basketCv,CLN.bx-6,CLN.by-8);
}
function garmentAt(lx,ly){const L=todosOf().slice(0,CLN.max);for(let i=L.length-1;i>=0;i--){const s=clSlot(i),cv=garmentCanvas(tdKind(L[i]),tdCi(L[i]));if(Math.abs(lx-s.x)<cv.width/2+2&&ly>s.y-3&&ly<s.y+cv.height+2)return i;}return -1;}
function onLine(lx,ly){if(lineOff())return false;if(Math.hypot(lx-CLN.bx,ly-(CLN.by-4))<9)return true;if(lx<CLN.x0-7||lx>CLN.x1+7)return false;
  for(let r=0;r<lineRows();r++){const gy=CLN.rows[r];if(ly>gy-CLN.h-5&&ly<gy+3)return true;}return false;}
function lineBlocked(x,y){if(lineOff())return false;for(let r=0;r<lineRows();r++){if(Math.abs(y-CLN.rows[r])<2.5&&(Math.abs(x-CLN.x0)<3.5||Math.abs(x-CLN.x1)<3.5))return true;}return Math.hypot(x-CLN.bx,(y-(CLN.by-2))*1.4)<6;}
// tap a piece of laundry: its to-do pops up with a Done button
const clTip=document.createElement('div');clTip.id='clTip';document.body.appendChild(clTip);
function closeTip(){clTip.classList.remove('show');}
function openTip(i,cx,cy){
  const td=todosOf()[i];if(!td)return;clTip.innerHTML='';const tx=document.createElement('span');tx.textContent=visiting?'🔒 This to-do is private.':td.text;clTip.appendChild(tx);
  if(!visiting&&home){const b=document.createElement('button');b.type='button';b.className='btn dark';b.textContent='Done ✓';b.addEventListener('click',e=>{e.stopPropagation();closeTip();doneTodo(td.id);});clTip.appendChild(b);}
  clTip.classList.add('show');const w=clTip.offsetWidth,h=clTip.offsetHeight;clTip.style.left=clamp(cx-w/2,6,Math.max(6,innerWidth-w-6))+'px';clTip.style.top=clamp(cy-h-18,6,innerHeight-h-6)+'px';
}
addEventListener('pointerdown',e=>{if(!clTip.contains(e.target))closeTip();},true);
const lineM=document.createElement('div');lineM.className='modal';lineM.id='lineM';
lineM.innerHTML='<div class="panel"><h2>To-dos</h2><div class="lead" id="lnLead"></div><form id="lnForm" autocomplete="off" style="display:flex;gap:8px;margin-top:12px"><input class="inp" id="lnIn" maxlength="60" placeholder="e.g. Send back the parcel" style="flex:1;min-width:0"><button class="btn dark" type="submit">Hang up</button></form><div id="lnList" style="margin-top:12px"></div><div style="display:flex;justify-content:flex-end;margin-top:14px"><button class="btn" type="button" id="lnClose">Close</button></div></div>';
document.body.appendChild(lineM);
function renderLine(){
  const L=todosOf(),own=!visiting&&!!home,box=document.getElementById('lnList');box.innerHTML='';
  document.getElementById('lnForm').style.display=own&&L.length<CLN.max?'flex':'none';
  document.getElementById('lnLead').textContent=own?(L.length?'Every piece of laundry is one to-do. Only you can read them. Take it down when it is done.':'Nothing on the line. Hang up your first to-do.')+(L.length>=CLN.max?' Both lines are full, take something down first.':''):(L.length?(V().name+' has '+L.length+' to-do'+(L.length>1?'s':'')+' on the line. What they are stays private.'):'Nothing on the line right now.');
  L.forEach(td=>{const r=document.createElement('div');r.style.cssText='display:flex;gap:10px;align-items:center;padding:7px 0;border-bottom:1px solid #eee6d6';
    const src=garmentCanvas(tdKind(td),tdCi(td)),ic=document.createElement('canvas');ic.width=src.width;ic.height=src.height;ic.getContext('2d').drawImage(src,0,0);
    ic.style.cssText='image-rendering:pixelated;width:'+src.width*3+'px;height:'+src.height*3+'px';
    const bx=document.createElement('span');bx.style.cssText='flex:none;width:50px;height:50px;display:flex;align-items:center;justify-content:center';bx.appendChild(ic);
    const tx=document.createElement('span');tx.textContent=own?td.text:'🔒 Private';tx.style.cssText='flex:1;min-width:0;overflow-wrap:anywhere'+(own?'':';color:var(--muted)');
    r.appendChild(bx);r.appendChild(tx);
    if(own){const b=document.createElement('button');b.type='button';b.className='btn';b.textContent='Done ✓';b.onclick=()=>doneTodo(td.id);r.appendChild(b);}
    box.appendChild(r);});
}
function openLine(){renderLine();lineM.classList.add('show');}
function closeLine(){lineM.classList.remove('show');}
function doneTodo(id){
  if(!home||visiting)return;const L=home.todos||[],i=L.findIndex(x=>x.id===id);if(i<0)return;
  if(i<CLN.max){const s=clSlot(i),td=L[i],cv=garmentCanvas(tdKind(td),tdCi(td));
    spawn({kind:'cloth',img:cv,x:s.x-cv.width/2,y:s.y,vx:Math.random()*40-20,vy:-70,life:1.1});
    for(let k=0;k<8;k++)spawn({kind:'spark',x:s.x+(Math.random()*12-6),y:s.y+2+Math.random()*10,vy:-12-Math.random()*8,life:.6});}
  L.splice(i,1);persist();if(lineM.classList.contains('show')){renderLine();if(!L.length)closeLine();}
}
document.getElementById('lnForm').addEventListener('submit',e=>{e.preventDefault();if(!home||visiting)return;const inp=document.getElementById('lnIn'),tx=inp.value.trim();if(!tx)return;
  home.todos=(home.todos||[]);if(home.todos.length>=CLN.max)return;
  const free=(n,f)=>{const used=new Set(home.todos.map(f)),opts=[];for(let v=0;v<n;v++)if(!used.has(v))opts.push(v);return opts.length?opts[Math.floor(Math.random()*opts.length)]:Math.floor(Math.random()*n);};
  home.todos.push({id:'t'+Date.now().toString(36)+Math.floor(Math.random()*1e3).toString(36),text:tx.slice(0,60),t:Date.now(),k:free(GD.G.length,tdKind),c:free(GD.COL.length,tdCi)});inp.value='';persist();renderLine();});
document.getElementById('lnClose').addEventListener('click',closeLine);
lineM.addEventListener('pointerdown',e=>{if(e.target===lineM)closeLine();});


/* ================= the duck: only the quiz show's host now (sprite and talking beak) ================= */
const DUCK_PAL={w:'#fff5f4',p:'#fab4b4',P:'#d48581',g:'#517746',G:'#6a925d',l:'#98bd7a',b:'#bd6027',r:'#cf3336',m:'#812d2d',R:'#f34b62',o:'#fd9800',y:'#ffb84c',e:'#491718',h:'#ff96a0'};
const DUCK_ROWS=['..............mmmmm.....','............mmRhRRmmm...','...........mRRhRRrrrrm..','...........mRRRrrrrrrrm.','...........mRRrrlGrrlGrm','..........mRRGglGGgGlGgm','..........mRGgPwwwwwPGgm','..........mRGPwwwwwwwPlG','....PPP...lGGPwwwwwwwwPg','...PpppPP.lGPwwwwwwwwwpP','..PpwwpppPPgPwwwewwwwwpP','..PwwwwwpGggPwwwmwbbbbbP','..PwwwwwwglgPwwwbooyyyyb','.PpwwwwwglGGgwwwwbbbbbb.','.PwwwwwwwgGglgPwwwppgP..','PpwwPPwwwwwgGGgwwwpgggGg','PpwPppPPwwwgGlGgggGgllgg','PwwPpwPPwwPpggGglGggGg..','PwwwPpwPpwwPwppglGgpgg..','.PwwPPPwwwwwwwppggpppP..','.PpwwPwwwwwPwwwwwwwppP..','..PwwwPPPPPwwwwwwwwwpP..','...PwwwwwwwwwwwwwwwpP...','....PpwwwwwwwwwwwwwpP...','.....PpwwwwwwwwwwwpP....','......PPppppppppPP......','......boob....boob......','.....byoob...byoob......','.....bbbbb...bbbbb......'];
// beak open: the same duck with rows 12 to 14 swapped
const DUCK_OPEN={12:'..PwwwwwwglgPwwwbyyyyyb.',13:'.PpwwwwwglGGgwwwwemmmm..',14:'.PwwwwwwwgGglgPwwbooob..'};
function duckSprite(open,dir){const c=document.createElement('canvas');c.width=24;c.height=29;const x=c.getContext('2d');
  DUCK_ROWS.forEach((r,j)=>{r=open&&DUCK_OPEN[j]||r;for(let i=0;i<r.length;i++)if(DUCK_PAL[r[i]]){x.fillStyle=DUCK_PAL[r[i]];x.fillRect(dir>0?i:23-i,j,1,1);}});return c;}
const duckImg={'1':[duckSprite(false,1),duckSprite(true,1)],'-1':[duckSprite(false,-1),duckSprite(true,-1)]};
