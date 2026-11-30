/* ================= cosy polish: clock, dock, focus brackets, light and shadow in the cottage =================
   Palette: warm cream, muted lavender, dusty pink, walnut brown. Everything stays pixel art. */
const PAL={cream:'#fbf1dc',cream2:'#f3e2c2',lav:'#b9a7cf',lavD:'#8f7fae',pink:'#d9a0ae',pinkD:'#b97a8c',wal:'#6b4430',walD:'#4a2e20',ink:'#2a2430'};

/* ---- the clock: date and time, upper left ---- */
const clockEl=document.createElement('div');clockEl.className='clock';clockEl.setAttribute('aria-label','Datum und Uhrzeit');
clockEl.innerHTML='<svg id="clkI" viewBox="0 0 7 7" width="14" height="14" shape-rendering="crispEdges"></svg><span id="clkD"></span><span id="clkT"></span>';
document.querySelector('.hud.l').prepend(clockEl);
const CLK_WD=['So','Mo','Di','Mi','Do','Fr','Sa'],CLK_MO=['Jan','Feb','Mär','Apr','Mai','Jun','Jul','Aug','Sep','Okt','Nov','Dez'];
const CLK_SUN=PX(["...y...",".y.y.y.","..yyy..","yyyyyyy","..yyy..",".y.y.y.","...y..."],{y:'#e8b830'});
const CLK_MOON=PX(["..mmm..",".mm....","mm.....","mm.....","mm.....",".mm....","..mmm.."],{m:'#8f7fae'});
function paintClock(){const d=new Date(),night=(typeof skyState==='function'?skyState().night:0)>.5;
  document.getElementById('clkI').innerHTML=night?CLK_MOON:CLK_SUN;
  document.getElementById('clkD').textContent=CLK_WD[d.getDay()]+' '+d.getDate()+'. '+CLK_MO[d.getMonth()];
  document.getElementById('clkT').textContent=String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0');}
paintClock();setInterval(paintClock,10000);

/* ---- the dock in the cottage: friend book, wardrobe, bag, map, settings ---- */
const DOCK_ICO={
  book:PX(["pppppppp.","pwwwwwwpk","pwrr.rrwk","pwrrrrrwk","pwwrrrwwk","pwwwrwwwk","pwwwwwwwk","ppppppppk",".kkkkkkkk"],{p:'#b97a8c',w:'#fbf1dc',r:'#d9506c',k:'#4a2e20'}),
  ward:PX([".wwwwwww.","wcccwcccw","wcccwcccw","wcckwkccw","wcccwcccw","wcccwcccw","wcccwcccw","wwwwwwwww",".w.....w."],{w:'#6b4430',c:'#e8cf9a',k:'#4a2e20'}),
  bag:PX(["...lll...","..l...l..",".bbbbbbb.","bbbbbbbbb","bbbyybbbb","bbbyybbbb","bbbbbbbbb","bbbbbbbbb",".bbbbbbb."],{l:'#6b4430',b:'#b9a7cf',y:'#e8b830'}),
  map:PX(["ooooooooo","opppqqppo","opgpqqpro","oggpqqppo","opgpsqpro","oppssqppo","oppsqqppo","ooooooooo"],{o:'#6b4430',p:'#f3dfae',q:'#e2c283',g:'#6aab4c',s:'#4fb3e8',r:'#d8402e'}),
  set:PX(["...kk....",".k.kk.k..","..kkkk...","kkk..kkk.","kkk..kkk.","..kkkk...",".k.kk.k..","...kk....","........."],{k:'#6b4430'})};
const dock=document.createElement('nav');dock.id='dock';dock.hidden=true;dock.setAttribute('aria-label','Menü');
[['book','Freundebuch',()=>document.getElementById('bGardens').click()],
 ['ward','Kleiderschrank',()=>{if(visiting){toast('Der Kleiderschrank gehört '+(visiting.data&&visiting.data.name||'jemand anderem')+'.',2000);return;}openCreator(true);}],
 ['bag','Tasche und Laden',()=>{if(typeof openShop==='function')openShop();}],
 ['map','Karte',()=>mapBtn.click()],
 ['set','Einstellungen und Hilfe',()=>document.getElementById('bHelp').click()]].forEach(([k,l,fn])=>{
  const b=document.createElement('button');b.type='button';b.title=l;b.setAttribute('aria-label',l);
  b.innerHTML='<svg viewBox="0 0 9 9" width="18" height="18" shape-rendering="crispEdges">'+DOCK_ICO[k]+'</svg>';
  b.onclick=e=>{e.stopPropagation();fn();};dock.appendChild(b);});
document.body.appendChild(dock);
setInterval(()=>{const on=scene==='house'&&started;if(dock.hidden===on)dock.hidden=!on;document.body.classList.toggle('inhouse',on);},250);

/* ---- focus brackets: around the furniture you point at (desktop) or stand next to ---- */
let houseHover=null;
cvs.addEventListener('pointermove',e=>{if(scene!=='house'){houseHover=null;return;}const lx=e.clientX/S-RX,ly=e.clientY/S-RY;
  houseHover=HOBJ.find(o=>(!o.own||!visiting)&&lx>o.box[0]&&lx<o.box[2]&&ly>o.box[1]&&ly<o.box[3])||null;cvs.style.cursor=houseHover?'pointer':'';});
cvs.addEventListener('pointerleave',()=>{houseHover=null;cvs.style.cursor='';});
function drawHouseFocus(t){const o=houseHover||houseNear;if(!o||!o.box||napping)return;
  const [a,b,c,d]=o.box,p=Math.round((Math.sin(t*3)+1)*.5),x0=a-1-p,y0=b-1-p,x1=c+p,y1=d+p,L=4;
  const br=(col,o2)=>{[[x0,y0,1,1],[x1,y0,-1,1],[x0,y1,1,-1],[x1,y1,-1,-1]].forEach(([x,y,sx,sy])=>{R(Math.min(x,x+sx*(L-1))+o2,y+o2,L,1,col);R(x+o2,Math.min(y,y+sy*(L-1))+o2,1,L,col);});};
  br('rgba(42,36,48,.45)',1);br(PAL.cream,0);}

/* ---- soft shadows under the furniture, drawn on the floor before the furniture ---- */
function drawHouseShadows(){g.globalAlpha=.16;
  ell(20,67,15,3,'#3a2416');ell(70,77,30,3,'#3a2416');ell(111+HDX,65,11,2,'#3a2416');ell(174+HDX,69,18,3,'#3a2416');
  ell(19,151+HDY,13,3,'#3a2416');ell(178+HDX,164+HDY,10,2,'#3a2416');g.globalAlpha=1;}

/* ---- warm light: lamp, candle, screen, fairy lights and tree glow softly; the window throws light in by day ---- */
function drawHouseLight(t,nt){
  if(nt<.5){g.globalAlpha=.1*(1-nt*2);for(let i=0;i<14;i++){const w=36+i*2;R(138+HDX+20-1-i,37+i*2,w,2,'#fff3c8');}g.globalAlpha=1;}
  const pulse=.85+.15*Math.sin(t*2.1);
  g.globalCompositeOperation='lighter';
  g.globalAlpha=(.02+nt*.06)*pulse;disc(111+HDX,40,16,'#ffd28a');
  g.globalAlpha=(.02+nt*.06)*(.8+.2*Math.sin(t*9));disc(93,46,6,'#ffb347');
  g.globalAlpha=.02+nt*.04;disc(60,42,9,'#7cf08a');
  if(xmasOn()){g.globalAlpha=(.015+nt*.05)*pulse;disc(179+HDX,110+HDY,13,'#ffe08a');}
  g.globalAlpha=1;g.globalCompositeOperation='source-over';}
