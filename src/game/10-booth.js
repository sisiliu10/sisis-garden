/* ================= the photo booth in the arcade hall (Sisi, 3 Dec 2026) =================
   Step in (two people fit), turn on your camera and take four photos. With someone else inside, a 3-2-1 runs on both
   screens at once and each small photo goes live to the other one over the booth's own channel (Supabase realtime,
   never stored); both get the same strip with both faces. Without a camera, your pixel figure stands in.
   The strip is only downloaded as a PNG (on phones: handed to the phone's share sheet, to save it to Photos or send it
   where the player chooses); the game saves and sends it nowhere. Sisi chose this (3 and 5 Dec 2026). */
const BOOTH_MAX=2,BOOTH_N=4,BOOTH_PW=240,BOOTH_PH=180,BOOTH_AT=[3000,5400,7800,10200];
let inBooth=false;
const bo={stream:null,chan:null,run:null,bw:false,url:null};
const boothM=document.getElementById('boothM'),boVid=document.getElementById('boVid'),boFx=document.getElementById('boFx'),
  boWho=document.getElementById('boWho'),boCam=document.getElementById('boCam'),boGo=document.getElementById('boGo'),boBw=document.getElementById('boBw'),
  boMsg=document.getElementById('boMsg'),boOut=document.getElementById('boOut'),boImg=document.getElementById('boImg'),boDl=document.getElementById('boDl'),boShare=document.getElementById('boShare'),boAgain=document.getElementById('boAgain');

function boothPeers(){return livePeers().filter(p=>p.scene==='house'&&p.hr===2&&p.bo&&!isBlocked(peerUid(p)));}
const boothFull=()=>!inBooth&&boothPeers().length>=BOOTH_MAX;
function enterBooth(){
  if(boothFull()){try{Sfx.err();}catch(e){}return;}
  aGo(BOOTH.x,BOOTH.y+10,()=>{if(boothFull())return;inBooth=true;av.target=null;av.moving=false;av.back=true;lastPres='';try{Sfx.paper();}catch(e){}openBooth();});
}
function leaveBooth(){
  boCamOff();if(bo.chan){bo.chan.close();bo.chan=null;}bo.run=null;
  boothM.classList.remove('show');if(inBooth){inBooth=false;av.x=BOOTH.x;av.y=BOOTH.y+10;av.back=false;lastPres='';}
}
function openBooth(){
  boothM.classList.add('show');boOut.hidden=true;boMsg.textContent='';boPaint();
  if(!bo.chan&&window.__co)bo.chan=window.__co.open('booth',boOn,null);
}
// who is in here, and what the buttons say
function boPaint(){
  const ps=boothPeers();boWho.textContent=ps.length?'In here: you and '+ps.map(p=>p.name).join(' and ')+'.':'Just you in here. A friend can come in too.';
  boCam.textContent=bo.stream?'Camera off':'Turn on camera';boBw.textContent=bo.bw?'Colour':'Black & white';
  boGo.disabled=!!bo.run;boGo.textContent=bo.run?'Smile…':'Take 4 photos';
}
async function boCamOn(){
  if(bo.stream)return true;
  try{
    bo.stream=await navigator.mediaDevices.getUserMedia({video:{facingMode:'user',width:{ideal:640},height:{ideal:480}},audio:false});
    boVid.srcObject=bo.stream;boVid.hidden=false;try{await boVid.play();}catch(e){}boMsg.textContent='';
  }catch(e){bo.stream=null;boMsg.textContent='No camera here, or it was not allowed. Your pixel figure will be in the photos instead.';}
  boPaint();return !!bo.stream;
}
function boCamOff(){if(bo.stream){bo.stream.getTracks().forEach(t=>{try{t.stop();}catch(e){}});bo.stream=null;}boVid.srcObject=null;boVid.hidden=true;boPaint();}
const boSend=m=>{if(bo.chan)bo.chan.send(Object.assign({u:myId,n:(me().name||'').slice(0,14)},m));};
// a message from the booth's channel: only from someone who is really standing in the booth
function boOn(m){
  if(!m||typeof m!=='object'||!inBooth)return;const p=boothPeers().find(q=>peerUid(q)===m.u);if(!p)return;
  if(m.t==='go'&&typeof m.id==='string'&&/^[a-z0-9]{4,12}$/.test(m.id)&&!bo.run)boStart(m.id);
  else if(m.t==='shot'&&bo.run&&m.id===bo.run.id&&Number.isInteger(m.k)&&m.k>=0&&m.k<BOOTH_N&&typeof m.img==='string'&&m.img.length<120000&&/^data:image\/jpeg;base64,[A-Za-z0-9+/=]+$/.test(m.img)){
    (bo.run.theirs[m.u]=bo.run.theirs[m.u]||{n:p.name,look:p.look,imgs:[]}).imgs[m.k]=m.img;}
}
// four photos: 3-2-1, then one every 2.4 s; with a friend inside the same moment on both screens
function boStart(id){
  if(bo.run)return;const mine=!id;id=id||Math.random().toString(36).slice(2,10);
  bo.run={id,mine:[],theirs:{},partners:boothPeers().map(p=>({u:peerUid(p),n:p.name,look:p.look})),t0:performance.now()};boOut.hidden=true;boPaint();
  if(mine)boSend({t:'go',id});
  const run=bo.run;BOOTH_AT.forEach((at,k)=>setTimeout(()=>{if(bo.run===run)boSnap(k);},at));
  setTimeout(()=>{if(bo.run===run)boCompose(run);},BOOTH_AT[BOOTH_N-1]+2600);
  boCount(run);
}
function boCount(run){   // the big number over the camera picture, and the white flash
  const X2=boFx.getContext('2d');
  const step=()=>{if(bo.run!==run){X2.clearRect(0,0,boFx.width,boFx.height);return;}
    const t=performance.now()-run.t0;X2.clearRect(0,0,boFx.width,boFx.height);
    const next=BOOTH_AT.find(a=>a>t);if(next!==undefined){const s=Math.ceil((next-t)/1000);
      if(next===BOOTH_AT[0]||next-t<1500){X2.fillStyle='#fffdf7';X2.strokeStyle='#2a2430';X2.lineWidth=6;X2.font='bold 64px "Pixelify Sans", monospace';X2.textAlign='center';X2.textBaseline='middle';
        const txt=String(Math.min(3,s));X2.strokeText(txt,boFx.width/2,boFx.height/2);X2.fillText(txt,boFx.width/2,boFx.height/2);}}
    const last=BOOTH_AT.filter(a=>a<=t).pop();if(last!==undefined&&t-last<220){X2.fillStyle='rgba(255,255,255,'+(1-(t-last)/220)+')';X2.fillRect(0,0,boFx.width,boFx.height);}
    X2.font='bold 16px "Pixelify Sans", monospace';X2.textAlign='left';X2.textBaseline='top';X2.fillStyle='#fffdf7';
    X2.fillText(run.mine.length+' / '+BOOTH_N,12,10);
    requestAnimationFrame(step);};step();
}
function boSnap(k){
  const run=bo.run;if(!run)return;let img=null;
  if(bo.stream&&boVid.videoWidth){const c=document.createElement('canvas');c.width=BOOTH_PW;c.height=BOOTH_PH;const x=c.getContext('2d');
    const vw=boVid.videoWidth,vh=boVid.videoHeight,r=BOOTH_PW/BOOTH_PH;let sw=vw,sh=vw/r;if(sh>vh){sh=vh;sw=vh*r;}
    x.__photo=true;x.imageSmoothingEnabled=true;x.imageSmoothingQuality='high';x.translate(BOOTH_PW,0);x.scale(-1,1);x.drawImage(boVid,(vw-sw)/2,(vh-sh)/2,sw,sh,0,0,BOOTH_PW,BOOTH_PH);   // a mirror, like a selfie
    img=c.toDataURL('image/jpeg',.72);if(img.length>=120000)img=c.toDataURL('image/jpeg',.5);}
  run.mine[k]=img;if(img)boSend({t:'shot',id:run.id,k,img});
  try{crTone(1800,600,.05,.05,'square');}catch(e){}
}
const boLoad=src=>new Promise(r=>{if(!src){r(null);return;}const i=new Image();i.onload=()=>r(i);i.onerror=()=>r(null);i.src=src;});
function boAvatar(look){const c=document.createElement('canvas');c.width=48;c.height=36;const x=c.getContext('2d');x.fillStyle='#cfe3f7';x.fillRect(0,0,48,36);
  x.fillStyle='#b9d4ee';x.fillRect(0,28,48,8);try{drawAvatar(x,24,33,cleanLook(look),{blink:false,t:0,shadow:false});}catch(e){}return c;}
// the strip: one column per person (in the same order on both screens), four photos each, a small footer
async function boCompose(run){
  const cols=[{u:myId,n:me().name||'You',look:me().look,imgs:run.mine}];
  const seen=new Set([myId]);Object.keys(run.theirs).forEach(u=>{if(!seen.has(u)){seen.add(u);cols.push(Object.assign({u},run.theirs[u]));}});
  run.partners.forEach(p=>{if(!seen.has(p.u)){seen.add(p.u);cols.push({u:p.u,n:p.n,look:p.look,imgs:[]});}});
  cols.splice(BOOTH_MAX);cols.sort((a,b)=>String(a.u).localeCompare(String(b.u)));
  const PW=BOOTH_PW,PH=BOOTH_PH,pad=16,gap=10,foot=64,C=cols.length,cv=document.createElement('canvas');
  cv.width=pad*2+C*PW+(C-1)*gap;cv.height=pad*2+BOOTH_N*PH+(BOOTH_N-1)*gap+foot;const x=cv.getContext('2d');
  x.fillStyle='#fffdf7';x.fillRect(0,0,cv.width,cv.height);
  for(let ci=0;ci<C;ci++)for(let k=0;k<BOOTH_N;k++){const px=pad+ci*(PW+gap),py=pad+k*(PH+gap),im=await boLoad(cols[ci].imgs[k]);
    if(im){x.__photo=true;x.imageSmoothingEnabled=true;x.drawImage(im,px,py,PW,PH);x.__photo=false;}else x.drawImage(boAvatar(cols[ci].look),px,py,PW,PH);}   // the camera's photo: linear; an avatar: nearest
  if(bo.bw){const d=x.getImageData(0,0,cv.width,cv.height),p=d.data;for(let i=0;i<p.length;i+=4){const v=Math.round(p[i]*.3+p[i+1]*.59+p[i+2]*.11);p[i]=p[i+1]=p[i+2]=v;}x.putImageData(d,0,0);}
  // a little pixel heart on the first photo (Sisi took the yellow star away, 5 Dec 2026), a hard ink line around the strip
  const heart=['.##.##.','#######','#######','.#####.','..###..','...#...'];
  const stick=(m,sx,sy,c,s)=>{m.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#'){x.fillStyle='#2a2430';x.fillRect(sx+i*s-1,sy+j*s-1,s+2,s+2);}}));m.forEach((row,j)=>[...row].forEach((ch,i)=>{if(ch==='#'){x.fillStyle=c;x.fillRect(sx+i*s,sy+j*s,s,s);}}));};
  stick(heart,cv.width-pad-30,pad+6,'#ff5fa8',4);
  // the footer: the garden's name and the date, two lines in the middle
  const d=new Date(),date=d.getDate()+' '+['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'][d.getMonth()]+' '+d.getFullYear(),fy=cv.height-pad-foot+8;
  x.fillStyle='#2a2430';x.textBaseline='top';x.textAlign='center';x.font='bold 22px "Pixelify Sans", monospace';x.fillText("Sisi's Garden",cv.width/2,fy);
  x.font='16px "Pixelify Sans", monospace';x.fillStyle='#6a5f7a';x.fillText(date,cv.width/2,fy+28);
  x.strokeStyle='#2a2430';x.lineWidth=4;x.strokeRect(2,2,cv.width-4,cv.height-4);
  if(bo.run!==run)return;bo.run=null;
  cv.toBlob(b=>{if(!b)return;if(bo.url)URL.revokeObjectURL(bo.url);bo.url=URL.createObjectURL(b);boImg.src=bo.url;boDl.href=bo.url;
    const name='photo-strip-'+d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0')+'.png';boDl.download=name;
    // on a phone the strip goes to the phone's own share sheet (save to Photos, WhatsApp, Messages...), no download prompt;
    // on a computer it stays a download. The game itself sends it nowhere (Sisi, 5 Dec 2026).
    try{bo.file=new File([b],name,{type:'image/png'});}catch(e){bo.file=null;}
    const phone=matchMedia('(pointer:coarse)').matches,share=phone&&boCanShare(bo.file);boShare.hidden=!share;boDl.hidden=share;
    boOut.hidden=false;boPaint();try{boOut.scrollIntoView({block:'start',behavior:'smooth'});}catch(e){}},'image/png');
  try{Sfx.yay();}catch(e){}
}
document.getElementById('boX').onclick=leaveBooth;
boCam.onclick=()=>{if(bo.stream)boCamOff();else boCamOn();};
boBw.onclick=()=>{bo.bw=!bo.bw;boPaint();};
boGo.onclick=()=>boStart();
boAgain.onclick=()=>{boOut.hidden=true;boStart();};
function boCanShare(f){try{return !!(f&&navigator.share&&navigator.canShare&&navigator.canShare({files:[f]}));}catch(e){return false;}}
boShare.onclick=async()=>{if(!bo.file)return;try{await navigator.share({files:[bo.file]});}catch(e){if(e&&e.name==='AbortError')return;boDl.click();}};   // only the picture: some apps drop it when text comes along
addEventListener('keydown',e=>{if(e.key==='Escape'&&boothM.classList.contains('show'))leaveBooth();});
addEventListener('pagehide',boCamOff);
// the camera never stays on behind your back: not with the booth window shut, not after leaving the hall
setInterval(()=>{if(bo.stream&&!boothM.classList.contains('show'))boCamOff();if(inBooth&&!(scene==='house'&&hroom===2))leaveBooth();},1000);

/* ---------- the booth in the hall: white with a pink sign; with people inside the curtain is shut and their shoes show ---------- */
const BOOTH_FONT={P:['111','101','111','100','100'],H:['101','101','111','101','101'],O:['111','101','101','101','111'],T:['111','010','010','010','010']};
function drawBooth(t,n){const {x,y}=BOOTH;
  X.globalAlpha=.3;ell(x,y+1,22,3,'#000000');X.globalAlpha=1;
  R(x-20,y-52,40,52,'#0a0816');R(x-19,y-51,38,50,'#e8e2f0');R(x-19,y-51,38,2,'#ffffff');R(x+17,y-49,2,48,'#c8c0d8');
  for(let i=0;i<11;i++){const c=i%2?'#fffdf7':'#e8506c';R(x-22+i*4,y-58,4,6,c);R(x-21+i*4,y-52,2,1,c);}R(x-22,y-59,44,1,'#2a2430');R(x-23,y-58,1,6,'#2a2430');R(x+22,y-58,1,6,'#2a2430');   // a striped awning, it stands at the fair
  // the sign on top
  R(x-17,y-49,34,9,'#2a2048');let sx=x-15;['P','H','O','T','O'].forEach((ch,i)=>{const on=n||Math.floor(t*2+i)%5;BOOTH_FONT[ch].forEach((row,j)=>[...row].forEach((c,k)=>{if(c==='1')R(sx+k,y-47+j,1,1,on?'#ff5fa8':'#6a2a4a');}));sx+=6;});
  // the left panel: a small screen and a photo strip as an example
  R(x-17,y-38,11,8,'#2a2430');R(x-16,y-37,9,6,'#4fd8ff');R(x-15,y-36,2,2,'#bfefff');
  R(x-16,y-27,6,16,'#fffdf7');R(x-16,y-27,6,16,'#2a2430');R(x-15,y-26,4,14,'#fffdf7');[0,1,2].forEach(k=>R(x-14,y-25+k*5,2,3,['#ff8fc8','#7cd87a','#ffd23f'][k]));
  // the opening with the curtain: half open and a stool inside when empty, shut with shoes underneath when someone is in
  R(x-4,y-38,21,36,'#2a2048');
  if(n){R(x-4,y-38,21,34,'#c8346c');for(let k=0;k<5;k++)R(x-3+k*4,y-38,1,34,'#9a2050');R(x-4,y-38,21,2,'#ff5fa8');
    for(let k=0;k<n&&k<2;k++){const fx=x+1+k*9;R(fx,y-4,3,2,'#2a2430');R(fx+4,y-4,3,2,'#2a2430');}}
  else{R(x+3,y-14,8,2,'#7a6ab0');R(x+5,y-12,1,8,'#5a4a8a');R(x+9,y-12,1,8,'#5a4a8a');
    R(x-4,y-38,8,34,'#c8346c');for(let k=0;k<2;k++)R(x-3+k*3,y-38,1,34,'#9a2050');R(x-4,y-38,21,2,'#ff5fa8');}
  R(x-20,y-3,40,3,'#c8c0d8');
}

// automated checks
window.__booth=()=>({in:inBooth,open:boothM.classList.contains('show'),cam:!!bo.stream,run:!!bo.run,strip:!boOut.hidden&&!!boImg.src,peers:boothPeers().length});
