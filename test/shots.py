"""Screenshots of the main places on phone (390x844) and desktop (1460x890), for the daily look check.
usage: python3 test/shots.py [outdir] [place,place,...]    (default outdir: /tmp/garden-shots, all places)
Uses the built dist/whole.html (the game in one page) with the mock Supabase (test/mock-supabase.js) and test/fixture.json, real clock.
Each place: <outdir>/<place>_<width>.png plus <place>_<width>.err.txt when the page threw errors, and one contact sheet per size.
SEASON=winter|none pins the season (default: the date). INDEX=<file> shoots another build (a "before": git show origin/main:index.html > /tmp/before.html). Takes about 2.5 min for all 20 shots.
The phone is shot at device pixel ratio 3, like a real iPhone (8 Dec 2026: at ratio 1 the game falls back to its smallest
whole scale, so rooms looked like postage stamps that no real phone shows); its PNGs are 1170 px wide."""
import asyncio, json, sys, os
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1] if len(sys.argv) > 1 else '/tmp/garden-shots'); os.makedirs(OUT, exist_ok=True)
ONLY = sys.argv[2].split(',') if len(sys.argv) > 2 else None
SEASON = os.environ.get('SEASON')
TMP = '/tmp/garden-shots-page'; os.makedirs(TMP, exist_ok=True)
MOCK = open(R + '/test/mock-supabase.js').read()
CFG = "window.GARDEN_CONFIG={url:'https://x.supabase.co',key:'k'};"
open(TMP + '/config.js', 'w').write(CFG)  # file:// pages can't be routed, so the mock config sits next to the page
h = open(os.environ.get('INDEX') or R + '/dist/whole.html').read(); a = "function flushSave(){"; assert h.count(a) == 1
# Google Fonts can't be reached here: the game's own font files (the CrazyGames build bundles them) stand in, so text looks real
FF = ''.join('@font-face{font-family:"Pixelify Sans";src:url(fonts/pixelify-sans-latin-%d-normal.woff2) format("woff2");font-weight:%d}' % (w, w) for w in (400, 500, 600, 700))
FF += '@font-face{font-family:Silkscreen;src:url(fonts/silkscreen-latin-400-normal.woff2) format("woff2")}'
h = h.replace('</head>', '<style>' + FF + '</style></head>', 1)
open(TMP + '/index.html', 'w').write(h.replace(a, "window.__t={ev:(s)=>eval(s)};" + a))
for f in ('fonts',):
    if not os.path.exists(TMP + '/' + f): os.symlink(R + '/' + f, TMP + '/' + f)
FIX = json.load(open(R + '/test/fixture.json'))
PROJ = ("goHome();[['Novel','tree',1],['Spanish','tea',4],['Guitar','sunflower',9]].forEach(([n,k,d],i)=>home.projects.push("
        "{id:'sx'+i,slot:i+1,code:n.slice(0,4).toUpperCase(),name:n,kind:k,progress:30+i*20,w:40,t:Date.now()-d*864e5,last:0}));"
        "persist();rebuildLabels();hideHomeHint(false)")
PLACES = [  # name, steps (JS in the game's scope), seconds to let it settle
    ('garden', [PROJ], 2.0),
    ('cottage', ["goScene('house')"], 1.5),
    ('kitchen', ["goScene('house')", "enterKitchen()"], 1.5),
    ('arcade', ["goScene('house')", "enterArcade()"], 1.5),
    ('treehouse', ["enterTree()"], 1.5),
    ('forest', ["goScene('forest')"], 2.0),
    ('cafe', ["goScene('cafe')"], 2.0),
    ('cafeterr', ["goScene('cafe')", "av.x=80;av.y=CFH+30;cfCam=null;roomOrigin()"], 2.0),   # the terrace and the little garden in front
    ('island', ["enterIsland()"], 3.5),
    ('worldmap', ["openWorldMap()"], 1.0),
    ('wardrobe', ["openCreator(true)"], 1.0),
    ('clothes', ["openCreator(true)", "Object.assign(me().look,{skin:'#f7d3b5',hair:'long',hairColor:'#1d1a22',top:'#f4a7b9',shirt:'heart',bottom:'shorts',bottomColor:'#7a90c2',feet:'duck',coat:'none',hat:'prop',acc:'none'});wTab='clothes';wSub='tops';buildCreator()"], 1.0),
    ('shoes', ["openCreator(true)", "Object.assign(me().look,{skin:'#f7d3b5',hair:'long',hairColor:'#1d1a22',top:'#f4a7b9',shirt:'heart',bottom:'shorts',bottomColor:'#7a90c2',feet:'duck',coat:'none',hat:'prop',acc:'none'});wTab='clothes';wSub='shoes';buildCreator()"], 1.0),
]
EXTRA = [  # not in the default set: name them to shoot them (python3 test/shots.py <out> forest-top,forest-east)
    ('style-card', ["goHome()", "openStyleCard()"], 1.0),   # + Add -> Style
    ('help', ["goHome()", "document.getElementById('bHelp').click()"], 1.0),   # the ? card
    ('help-cast', ["goHome()", "document.getElementById('bHelp').click()", "document.getElementById('ideaIn').value='a cat that naps on the bench';window.__aiReply=()=>({ok:true});document.getElementById('ideaF').requestSubmit()"], 0.5),
    ('forest-berry', ["window.__townAt(10.2)", "__forestBerries(5)", "(()=>{const p=townIn('forest').find(s=>s.R.k==='pia');__caveVisit(p.x+14,p.y+2);})()", "setTimeout(()=>townBerryGive(townIn('forest').find(s=>s.R.k==='pia')),3200)"], 3.38),   # a handful of berries for Pia (22 Dec 2026)
    ('alp-card', ["goHome()", "window.__area('meadow')", "__alpSet({f:5,j:6,r:4,c:3})", "__alpCrate({carrot:2})", "openAlpCard()"], 1.0),   # the alpaca's care card
    ('alp-nap', ["goHome()", "window.__area('meadow')", "__alpSet({f:5,j:6,r:2,c:6})", "alpAct('Nap')", "openAlpCard()"], 1.0),   # napping: sleepy face, Nap waits
    ('alp-garden', ["goHome()", "window.__area('meadow')", "__alpSpot()", "__alpSet({f:1,j:5,r:5,c:5,z:0})"], 1.5),   # the little bubble over its head when it is hungry
    ('alp-visit', ["goHome()", "window.__area('meadow')", "home.fr=(home.fr||[]).concat('vx1');alpHost=alpClean({n:'Biscuit',f:6,j:4,r:5,c:7});alpHostId='vx1';alpHostAt=performance.now();visiting={id:'vx1',data:{name:'Ana',fr:[myId]}}", "openAlpCard()"], 1.0),   # a friend's alpaca: look, and pet it once a day
    ('alp-feed', ["goHome()", "window.__area('meadow')", "__alpSet({f:2,j:6,r:5,c:5,z:0})", "__alpCrate({carrot:2})", "openAlpCard()", "alpAct('Feed')"], 0.6),   # mid-chew
    ('alp-brush', ["goHome()", "window.__area('meadow')", "__alpSet({f:6,j:6,r:5,c:2,z:0})", "openAlpCard()", "alpBrushSet(true);alpLast=[150,200];alpRub=60;alpRubAt(190,196)"], 0.25),   # brushing, a tuft flies
    ('alp-tray', ["goHome()", "window.__area('meadow')", "__alpSet({f:3,j:6,r:5,c:5,z:0})", "__alpCrate({carrot:2,pumpkin:1})", "openAlpCard()", "alpFeedMode()"], 0.5),   # the food tray
    ('alp-bed', ["goHome()", "window.__area('meadow')", "__vgCoins(500)", "__alpSet({f:5,j:6,r:2,c:5,z:0,b:'hay'})", "openAlpCard()", "alpNapMode()", "alpTrayI=2;alpTray()"], 0.5),   # asleep in the hay, the basket bed for sale
    ('alp-bed2', ["goHome()", "window.__area('meadow')", "__vgCoins(500)", "__alpSet({f:5,j:6,r:2,c:5,z:0,b:'hay'})", "openAlpCard()", "alpNapMode()", "alpBedTap('abcld')"], 2.0),   # bought the cloud bed
    ('alp-cat', ["goHome()", "openShop()", "__catGo('abpil')"], 0.8),   # the beds in the catalogue
    ('own-mine', ["goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('bench','bench','gnome','sofa','straw','tramp','fire','abbsk');w.off={fire:1};saveWallet();})()", "openShop('mine')"], 1.0),   # the catalogue's tab with everything you own
    ('own-bed', ["goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('bench','bench','gnome','sofa','straw','tramp','fire','abbsk');w.off={fire:1};saveWallet();})()", "window.__firstSet(9)", "ownShow('abbsk')"], 2.2),   # led to Mochi's bed
    ('own-night', ["localStorage.setItem('garden-hour','22')", "goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('bench','bench','gnome','sofa','straw','tramp','fire','abbsk');w.off={fire:1};saveWallet();})()", "window.__firstSet(9);ownShow('abbsk');alp.x=ABED.x-6;alp.y=ABED.y;abedWant=true"], 5.0),   # Mochi asleep in it
    ('own-bed1', ["localStorage.setItem('garden-hour','14')", "goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('abpil');saveWallet();})()", "window.__firstSet(9);ownShow('abpil');alp.x=ABED.x-6;alp.y=ABED.y;abedWant=true"], 7.4),
    ('own-bed2', ["localStorage.setItem('garden-hour','14')", "goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('abbsk');saveWallet();})()", "window.__firstSet(9);ownShow('abbsk');alp.x=ABED.x-6;alp.y=ABED.y;abedWant=true"], 7.4),
    ('own-bed3', ["localStorage.setItem('garden-hour','14')", "goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('abcld');saveWallet();})()", "window.__firstSet(9);ownShow('abcld');alp.x=ABED.x-6;alp.y=ABED.y;abedWant=true"], 7.4),
    ('own-bed4', ["localStorage.setItem('garden-hour','14')", "goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('abroy');saveWallet();})()", "window.__firstSet(9);ownShow('abroy');alp.x=ABED.x-6;alp.y=ABED.y;abedWant=true"], 7.4),
    ('own-cat', ["goHome()", "(()=>{const w=wallet();w.n=900;w.own.push('bench','bench','gnome','sofa','straw','tramp','fire','abbsk');w.off={fire:1};saveWallet();})()", "openShop()", "__catGo('abbsk')"], 0.8),
    ('alp-v0', ["goHome()", "window.__area('meadow')", "__alpCrate({carrot:3})", "__alpSet({f:3,j:6,r:5,c:5,z:0})", "openAlpCard()"], 0.8),
    ('alp-v1', ["goHome()", "window.__area('meadow')", "__alpCrate({carrot:3})", "__alpSet({f:3,j:6,r:5,c:5,z:0})", "openAlpCard()", "(()=>{const ks={Feed:'f',Ride:'j',Nap:'r',Brush:'c'};document.querySelectorAll('.alpbtns [data-k]').forEach(b=>{const k=ks[b.dataset.k];if(!k)return;const ic=ALP_ICON[k];b.querySelector('img').src=hudSticker(P=>{const iw=Math.max(...ic.map(r=>r.replace(/\\.+$/,'').length));const ox=Math.floor((16-iw)/2),oy=Math.floor((16-ic.length)/2);ic.forEach((r,j)=>[...r].forEach((ch,i)=>{if(ALP_ICOL[ch])P(i+ox,j+oy,1,1,ALP_ICOL[ch]);}));});});})()"], 0.8),
    ('alp-v2', ["goHome()", "window.__area('meadow')", "__alpCrate({carrot:3})", "__alpSet({f:3,j:6,r:5,c:5,z:0})", "openAlpCard()", "(()=>{const ks={Feed:'f',Ride:'j',Nap:'r',Brush:'c'};document.querySelectorAll('.alpbtns [data-k]').forEach(b=>{const k=ks[b.dataset.k];if(!k)return;const Z=180,r=90,c=document.createElement('canvas');c.width=c.height=Z;const x=c.getContext('2d');x.beginPath();x.arc(r,r,r-6,0,7);x.fillStyle='#fffdf7';x.fill();x.lineWidth=8;x.strokeStyle='#2a2430';x.stroke();const ic=ALP_ICON[k],iw=Math.max(...ic.map(q=>q.replace(/\\.+$/,'').length)),u=9,ix=Math.round(r-iw*u/2),oy=Math.round(r-ic.length*u/2);ic.forEach((q,j)=>[...q].forEach((ch,i)=>{if(ALP_ICOL[ch]){x.fillStyle=ALP_ICOL[ch];x.fillRect(ix+i*u,oy+j*u,u,u);}}));if(k==='c')ic.forEach((q,j)=>[...q].forEach((ch,i)=>{if(ch!=='.')return;if([[1,0],[-1,0],[0,1],[0,-1]].some(([a,d])=>'wWd'.includes((ic[j+d]||'')[i+a]||'.'))){x.fillStyle='#9f9ca2';x.fillRect(ix+i*u,oy+j*u,u,u);}}));const im=b.querySelector('img');im.src=c.toDataURL();im.style.imageRendering='auto';im.style.width=im.style.height='60px';});})()"], 0.8),
    ('alp-wish', ["goHome()", "window.__area('meadow')", "__alpSet({f:1,j:5,r:5,c:5,z:0})", "openAlpCard()"], 0.8),   # it wants food: the bubble in the picture
    ('alp-sleep', ["goHome()", "window.__area('meadow')", "__alpSpot()", "__alpSet({f:5,j:5,r:2,c:5,z:0})", "alpAct('Nap')"], 1.5),   # lying down with little z's
    ('worldmap-night', ["localStorage.setItem('garden-hour','22')", "openWorldMap()"], 1.5),   # the map at night (lights, snow under the dark in December)
    ('garden-nye', ["localStorage.setItem('garden-hour','22')", "localStorage.setItem('garden-nye','1')", "goHome()", "travelTo('garden')", "new Promise(r=>setTimeout(r,2500))", "window.__nye('go')"], 0.45),   # New Year's Eve: fireworks over the garden's sky
    ('garden-home', ["goHome()", "travelTo('garden')"], 2.0),   # the home area at the top (title, HUD)
    ('garden-night', ["localStorage.setItem('garden-hour','22')", "goHome()", "travelTo('garden')", "vgMine&&(()=>{const m=vgMine();const t=Date.now();m.p=m.p.map((q,i)=>i<5?{c:'radish',t:t-36e5*30}:q);vgSave();})()"], 2.5),
    ('farm-full', ["goHome()", "(()=>{const m=vgMine();m.n=6;const t=Date.now(),K=['radish','carrot','lettuce','tomato','cabbage','pumpkin','beet','potato','straw','corn'];m.p=m.p.map((q,i)=>i<34&&i%7!==3?{c:K[i%K.length],t:t-(i%3?36e5*20:6e4)}:null);vgSave();})()", "travelTo('farm')"], 2.0),   # all six beds sown (the farm's look)
    ('farm-one', ["goHome()", "travelTo('farm')"], 2.0),
    ('seed-bed', ["goHome()", "window.__firstSet&&window.__firstSet(9)", "travelTo('farm')", "(()=>{const w=wallet();w.n=200;saveWallet();})()", "openVegSeeds(0)"], 1.0),   # the seed card with the x6 tags for the whole bed
    ('barn', ["goHome()", "enterBarn()"], 1.5),   # inside the barn: the tool wall, nothing bought
    ('barn-tools', ["goHome()", "(()=>{const w=wallet();w.own.push('sickle','can','shovel','barrow','saw');w.n=120;saveWallet();})()", "enterBarn()"], 1.5),   # some tools bought
    ('barn-card', ["goHome()", "(()=>{const w=wallet();w.n=120;saveWallet();})()", "enterBarn()", "openToolCard('rake')"], 1.0),
    ('barn-card-poor', ["goHome()", "(()=>{const w=wallet();w.n=120;saveWallet();})()", "enterBarn()", "openToolCard('saw')"], 1.0),   # a tool you can't afford yet   # the card of a tool you can buy
    ('mailbox', ["goHome()", "(()=>{const t=Date.now();zooLetter({i:'s1',k:'h',t:t-9*864e5,r:1});zooLetter({i:'s2',k:'v',t:t-5*864e5,l:[['robin',1]],c:3,r:1,g:1});zooLetter({i:'s3',k:'w',t:t-2*864e5,r:1});zooLetter({i:'s4',k:'v',t:t-864e5,l:[['robin',1],['sparrow',2],['duck',3]],c:5});zooLetter({i:'s5',k:'v',t:t,l:[['sparrow',1]],c:2});zooSave();})()", "openMail()"], 1.0),   # the mailbox's letters
    ('farm-night', ["localStorage.setItem('garden-hour','22')", "goHome()", "travelTo('farm')"], 2.0),   # the farm's lamps at night   # a new farm: one bed
    ('garden-meadow', ["goHome()", "travelTo('meadow')"], 2.0),   # the meadow area
    ('crate', [PROJ, "__firstSet&&__firstSet(9)", "(()=>{const m=vgMine();m.b={carrot:2};m.d='';vgSave();const b=wdBag();b.b=12;wdSave();})()", "av.x=124;av.y=436;av.target=null;camY=camFor(av.y)"], 1.5),   # forest berries in the crate (the crate's coin)
    ('crate-card', [PROJ, "__firstSet&&__firstSet(9)", "(()=>{const m=vgMine();m.b={carrot:2,berry:3};vgSave();const b=wdBag();b.b=12;wdSave();})()", "av.x=200;av.y=412;av.target=null;camY=camFor(av.y)", "openVegCrate()"], 1.0),
    ('crate-full', [PROJ, "__firstSet&&__firstSet(9)", "(()=>{const m=vgMine();m.b={radish:6,lettuce:1,potato:1,tomato:14,straw:2,pumpkin:3,aubergine:9,berry:3};vgSave();const b=wdBag();b.b=3;wdSave();})()", "av.x=200;av.y=412;av.target=null;camY=camFor(av.y)", "openVegCrate()"], 1.0),   # a well-filled crate, eight kinds
    ('crate-none', [PROJ, "__firstSet&&__firstSet(9)", "(()=>{const m=vgMine();m.b={};vgSave();const b=wdBag();b.b=0;wdSave();})()", "openVegCrate()"], 1.0),   # nothing in it
    ('crate-all', [PROJ, "__firstSet&&__firstSet(9)", "(()=>{const m=vgMine();m.b={};VEG.forEach((v,i)=>m.b[v.k]=1+i%6);vgSave();})()", "openVegCrate()"], 1.0),   # every kind there is
    ('forest-pick', ["goScene('forest')", "new Promise(r=>setTimeout(r,4500))", "__forestNear('bush0')", "wdPick(0)"], 0.6),   # the line you get when you pick berries
    ('garden-veg', [PROJ, "(()=>{const m=vgMine();m.n=3;const t=Date.now();m.p=m.p.map((q,i)=>i<15?{c:['radish','carrot','lettuce','beet','cabbage','pumpkin'][i%6],t:t-(i%3?36e5*20:6e4)}:null);m.b={carrot:2};vgSave();})()", "av.x=170;av.y=470;av.target=null;camY=camFor(av.y)"], 2.0),   # the vegetable garden with all three beds, ripe and growing
    ('ida-wipe0', ["goScene('cafe')", "window.__townAt&&window.__townAt(9.5)", "__idaWipe(0)"], 1.5),   # Ida wiping table 0 (the cloth must lie on the table top)
    ('ida-wipe1', ["goScene('cafe')", "window.__townAt&&window.__townAt(9.5)", "__idaWipe(1)"], 1.5),   # Ida wiping table 1 (the cloth must lie on the table top)
    ('ida-wipe2', ["goScene('cafe')", "window.__townAt&&window.__townAt(9.5)", "__idaWipe(2)"], 1.5),   # Ida wiping table 2 (the cloth must lie on the table top)
    ('ida-wipe3', ["goScene('cafe')", "window.__townAt&&window.__townAt(9.5)", "__idaWipe(3)"], 1.5),   # Ida wiping table 3 (the cloth must lie on the table top)
    ('garden-pool', ["goHome()", "av.x=120;av.y=372;av.target=null;camY=camFor(av.y)"], 2.0),   # the pool (frozen in December) and the play lawn
    ('garden-trough', ["goHome()", "av.x=150;av.y=280;av.target=null;camY=camFor(av.y)", "(()=>{const m=vgMine();m.b={carrot:2};vgSave();alp.x=alp.hx=alp.tx=120;alp.y=alp.hy=alp.ty=240;alpBowlTap();})()"], 1.2),   # Mochi's trough with a carrot in it, Mochi on the way
    ('garden-fountain', ["goHome()", "av.x=150;av.y=280;av.target=null;camY=camFor(av.y)"], 2.0),   # the fountain (frozen in December)
    ('garden-ice', ["goHome()", "av.x=176;av.y=376;av.target=null;camY=camFor(av.y)"], 2.0),   # standing on the frozen pool
    ('forest-top', ["goScene('forest')", "av.x=330;av.y=140;av.target=null;wdCam=null"], 2.0),   # the hazy rows far back, the meadow
    ('cottage-night', ["localStorage.setItem('garden-hour','22')", "goScene('house')"], 1.5),   # the living room at night (the window view, the tree lights)
    ('house-igloo', ["goHome()", "travelTo('garden')", "__houseGive('igloo')", "__houseGive('porch')", "__houseUse('igloo')", "av.x=110;av.y=190;av.target=null"], 2.0),   # your house: the igloo with the porch bench and today's neighbour
    ('house-villa', ["goHome()", "travelTo('garden')", "__houseGive('villa')", "__houseGive('porch')", "__houseUse('villa')", "av.x=110;av.y=190;av.target=null"], 2.0),
    ('house-cottage', ["goHome()", "travelTo('garden')", "__houseGive('porch')", "av.x=110;av.y=190;av.target=null"], 2.0),
    ('house-night', ["localStorage.setItem('garden-hour','22')", "goHome()", "travelTo('garden')", "__houseGive('villa')", "__houseUse('villa')", "av.x=110;av.y=190;av.target=null"], 2.0),
    ('house-add', ["goHome()", "document.getElementById('addM').classList.add('show')"], 1.0),
    ('house-wow', ["goHome()", "travelTo('garden')", "(()=>{const w=wallet();w.n=7000;saveWallet();})()", "__houseWood(50)", "houseBuy('villa')", "new Promise(r=>setTimeout(r,700))"], 0.1),   # the upgrade moment
    ('house-tree', ["goHome()", "travelTo('garden')", "__houseGive('treeh')", "__houseGive('porch')", "__houseUse('treeh')", "av.x=110;av.y=190;av.target=null"], 2.0),
    ('tool-card', ["goHome()", "(()=>{const w=wallet();w.n=500;w.own.push('sickle');saveWallet();})()", "__houseWood(8)", "enterBarn()", "openToolCard('sickle')"], 1.0),
    ('tool-wow', ["goHome()", "(()=>{const w=wallet();w.n=500;w.own.push('sickle');saveWallet();})()", "__houseWood(8)", "enterBarn()", "toolUp('sickle')", "new Promise(r=>setTimeout(r,700))"], 0.1),
    ('cook-card', ["goHome()", "__houseGive('oven')", "(()=>{const m=vgMine();m.b={berry:4,potato:1,carrot:1,tomato:2,lettuce:1};vgSave();})()", "goScene('house')", "enterKitchen()", "openCookCard()"], 1.0),
    ('kitchen-oven', ["goHome()", "__houseGive('oven')", "goScene('house')", "enterKitchen()"], 1.5),
    ('porch-tea', ["goHome()", "travelTo('garden')", "__houseGive('porch')", "__houseGive('tea')", "av.x=110;av.y=190;av.target=null"], 2.0),
    ('tea-wow', ["goHome()", "travelTo('garden')", "__houseGive('porch')", "__houseGive('tea')", "(()=>{const G=porchAsker();const m=townMem(G.k);m.h=2;townMemSave();wishSave({d:today(),done:1});})()", "__tea()", "new Promise(r=>setTimeout(r,1700))"], 0.1),
    ('house-card', ["goHome()", "(()=>{const w=wallet();w.n=900;saveWallet();})()", "__houseWood(12)", "openHouseCard()"], 1.0),   # the card: houses and the porch bench
    ('forest-east', ["goScene('forest')", "av.x=470;av.y=300;av.target=null;wdCam=null"], 2.0),   # log, rock, the big trees on the right
]
async def shoot(b, vp, touch, name, steps, wait):
    c = await b.new_context(viewport=vp, has_touch=touch, is_mobile=touch, device_scale_factor=3 if touch else 1)
    pg = await c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)))
    await pg.route('**/supabase.js', lambda r: r.fulfill(body=MOCK, content_type='text/javascript'))
    await pg.route('**/config.js', lambda r: r.fulfill(body=CFG, content_type='text/javascript'))
    await pg.route('**/api.open-meteo.com/**', lambda r: r.fulfill(body='{"current":{"temperature_2m":2.4,"weather_code":2}}', content_type='application/json', headers={'access-control-allow-origin': '*'}))
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort()); await pg.route('**/fonts.gstatic.com/**', lambda r: r.abort())
    await pg.add_init_script(f"window.__session={{user:{{id:'uid-shot',email:'s@x'}}}};window.__store={json.dumps(FIX)};localStorage.setItem('garden-hour','14');"+(f"localStorage.setItem('garden-season','{SEASON}');" if SEASON else ''))
    await pg.goto('file://' + TMP + '/index.html'); await asyncio.sleep(2.5)
    try:
        await pg.fill('#nm', 'Shot', timeout=4000); await pg.click('#wBody button[aria-label="Girl"]', timeout=2000); await pg.click('#done'); await asyncio.sleep(1.2)
    except Exception as e: errs.append('login: ' + str(e)[:80])
    for s in steps:
        try: await pg.evaluate("(c)=>__t.ev(c)", s)
        except Exception as e: errs.append('step ' + s[:40] + ': ' + str(e)[:120])
        await asyncio.sleep(.4)
    await asyncio.sleep(wait)
    await pg.screenshot(path=f"{OUT}/{name}_{vp['width']}.png")
    if errs: open(f"{OUT}/{name}_{vp['width']}.err.txt", 'w').write('\n'.join(errs))
    await c.close()
    return errs
def sheets():
    """One contact sheet per screen size, 5 shots a row, to look at everything at once."""
    try: from PIL import Image
    except ImportError: return
    for w, sc in (('390', .5), ('1460', .33)):
        fs = sorted(f for f in os.listdir(OUT) if f.endswith('_' + w + '.png'))
        if not fs: continue
        ims = [Image.open(os.path.join(OUT, f)) for f in fs]
        k = sc * int(w) / ims[0].width   # phone shots are 3x: the sheet shows every size at the same CSS scale
        ims = [i.resize((int(i.width * k), int(i.height * k))) for i in ims]
        cw, ch = ims[0].size; cols = min(5, len(ims))
        sh = Image.new('RGB', (cw * cols, ch * ((len(ims) + cols - 1) // cols)), 'white')
        for k, i in enumerate(ims): sh.paste(i, ((k % cols) * cw, (k // cols) * ch))
        sh.save(os.path.join(OUT, 'sheet_' + w + '.png'))
async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch(args=['--disable-gpu'], **({'executable_path': os.environ['PWCHROME']} if os.environ.get('PWCHROME') else {}))
        n = 0; bad = []
        for vp, touch in [({'width': 390, 'height': 844}, True), ({'width': 1460, 'height': 890}, False)]:
            for name, steps, wait in PLACES + EXTRA:
                if (ONLY and name not in ONLY) or (not ONLY and (name, steps, wait) in EXTRA): continue
                e = await shoot(b, vp, touch, name, steps, wait); n += 1
                if e: bad.append(f"{name}_{vp['width']}: {e[0]}")
        await b.close()
    sheets()
    print('shots', n, '->', OUT, '(contact sheets: sheet_390.png, sheet_1460.png)')
    for x in bad: print('ERR', x)
asyncio.run(main())
