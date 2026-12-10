"""The garden behind the sign-in card (gate-*.png in the repo root), rendered from the real game (the portal build).
usage: python3 build.py && python3 tools/gate_bg.py [wide|tall]   ->  gate-wide.png, gate-tall.png
A made-up sample garden (no real player's data), one image pixel per game pixel: the page enlarges it by whole numbers only.
wide: computers and landscape screens (extra wide: the card sits on the left, the whole garden to its right; GATE_GX in
src/bridge.js must be the garden's left edge in this picture, printed as OX below); tall: phones (GATE_TC in src/bridge.js:
the middle of the things in it, x 15..233 on 7 Dec 2026; check it when the garden's props move).
No winter version (Vera, 6 Dec 2026): snow caps next to blooming hedge flowers and the sunflower read as a season clash."""
import asyncio, sys, json, os, time, base64, http.server, socketserver, threading, functools
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = R + '/dist/crazygames'
assert os.path.exists(SRC + '/index.html'), 'run python3 build.py first'
UID = 'solo-gate0001'; NOW = int(time.time() * 1000)
LOOK = {"skin": "#f3c9a5", "hair": "long", "hairColor": "#3a2418", "top": "#e8506c", "bottom": "skirt", "bottomColor": "#3c5a9a", "acc": "none"}
# the short bamboo under the apple tree, the tall beet on the right: stacked, tree and beet read as one plant (Vera, 6 Dec)
KINDS = [('Novel', 'sunflower', 92), ('Spanish', 'tree', 85), ('Guitar', 'tea', 78), ('Running', 'bamboo', 70), ('Pottery', 'beet', 95)]
PROJ = [{"id": "c%d" % i, "slot": i, "code": n[:4].upper(), "name": n, "kind": k, "progress": p, "w": 95, "t": NOW - 3600e3, "last": NOW - 3600e3}
        for i, (n, k, p) in enumerate(KINDS)]
GARDEN = {"v": 2, "name": "Sisi", "look": LOOK, "projects": PROJ, "skills": [], "saved": NOW, "created": True, "hs": True, "since": NOW - 30 * 864e5}
# the vegetable patch full and ripe (an empty bed reads as a plain brown box)
VEG = {"p": [{"c": k, "t": NOW - 2 * 864e5} for k in ('pumpkin', 'carrot', 'cabbage', 'tomato', 'straw', 'lettuce')], "b": {}, "v": 1}
STORE = {"v": 1, "uid": UID, "docs": {"gardens/" + UID: GARDEN, "data/users/" + UID + "/garden": GARDEN, "gardens/" + UID + "/x/veg": VEG}}
# name, viewport (the tall one at the game's 3x phone scale: the garden fills it, not the sky), where she and the alpaca stand:
# never behind the sign-in card: on the wide one the card sits left of the garden (as on the covers), on the tall one by the path
SIZES = [('wide', 2200, 890, (104, 206), (168, 214))   # the alpaca on open lawn, clear of the slide: it hops on the sign-in screen (ALP_BOX in src/bridge.js)
        , ('tall', 780, 1740, (117, 466), (145, 471))]   # 14 px below the card's edge (Vera, 8 Dec)   # feet above 80% of the height, or the camera scrolls

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.TCPServer.allow_reuse_address = True
    s = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=SRC)); threading.Thread(target=s.serve_forever, daemon=True).start()
    return 'http://127.0.0.1:%d/' % s.server_address[1]

async def shot(b, url, name, w, h, a, al, season):
    c = await b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=1)
    await c.add_init_script("localStorage.setItem('garden-solo'," + json.dumps(json.dumps(STORE)) + ");localStorage.setItem('garden-hour','15');"
                            "localStorage.setItem('garden-season','" + season + "');localStorage.setItem('garden-homehint','1');")
    pg = await c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    await pg.route('**/sdk.crazygames.com/**', lambda r: r.abort())
    await pg.route('**/functions/v1/play**', lambda r: r.fulfill(status=200, body='{"ok":true}', headers={'access-control-allow-origin': '*'}))
    await pg.route('**/api.open-meteo.com/**', lambda r: r.fulfill(body='{"current":{"temperature_2m":12,"weather_code":1}}', content_type='application/json', headers={'access-control-allow-origin': '*'}))
    async def hook(r):
        resp = await r.fetch(); t = await resp.text(); a = 'function flushSave(){'; assert t.count(a) == 1
        # the camera stays at the top even when she stands low (8 Dec: 14 px below the card, past the dead zone)
        c0 = 'camY+=(camT-camY)*Math.min(1,dt*5);'; assert t.count(c0) == 1; t = t.replace(c0, 'if(!window.__camLock)' + c0)
        await r.fulfill(response=resp, body=t.replace(a, 'window.__t={ev:(s)=>eval(s)};' + a))
    await pg.route(url, hook)
    await pg.clock.install(time=NOW / 1000)
    await pg.goto(url); await pg.clock.run_for(5000)
    ev = lambda js: pg.evaluate('(c)=>__t.ev(c)', js)
    # she stands by the sunflower, the alpaca grazes; the forest path sign and its half-cut firs at the edge are left out
    # and no snowfall: flakes frozen mid-air read as specks in a still picture; no coin lying on the lawn
    await ev("window.__camLock=true;drawLineRow=()=>{};drawBasket=()=>{};wdGateList=()=>[];drawFlakes=()=>{};moodColor=()=>null;gcoins.length=0;gcoinNext=1e15;av.x=%d;av.y=%d;av.back=false;av.target=null;"
             "Object.assign(alp,{x:%d,y:%d,tx:%d,ty:%d,hx:%d,hy:%d,moving:false,next:performance.now()+1e9});camY=0" % (a + al * 3))
    await pg.clock.run_for(2500)
    # wide: the pool would be cut by the bottom edge; tall: the card hides it except the diving board's tip at its edge (Vera)
    await ev("POOL.y0=POOL.y1=9999;BOARD.y=9999")
    if name == 'wide':   # the apple tree's crown covered the compost crate: one odd heap (Vera, 7 Dec)
        await ev("drawCompost=()=>{}")
    if name == 'tall':   # on phones the card hides the plants but the sunflower; their tips peeked out as stubs (Vera): out;
        # the compost and its toadstool 6 px in from the left edge (Vera)
        # and the slide 14 px in from the right (its ladder hugged the edge: Vera, 8 Dec), the carrot sign 4 px in from the left (Vera: 12 CSS px of lawn to every edge)
        await ev("home.projects=home.projects.filter(p=>p.kind==='sunflower');COMP.x+=6;SL.x-=14;VSIGN.x+=4")
    # a calm lawn (Vera, 6 Dec 2026): the game's single-pixel flowers in the grass read as crumbs on a still first screen
    # on phones the sand path came out of the card's bottom edge from nowhere (Vera, 7 Dec): no path in the tall picture
    # and no brown ovals in the back hedge: they read as mud pancakes lying in the bushes (Vera, 6 Dec, twice)
    await ev("(()=>{const f=bgc.fillRect,e=ell;bgc.fillRect=function(x,y,w,h){if(w===1&&h===1&&y>OY+106&&['#e85a5a','#5a86e8','#ffffff','#f2c94c'].includes(this.fillStyle))return;"
             "if(%s&&y>=OY+356&&x>=OX+113&&x<OX+127&&['#d8c08f','#c4a978','#bfa577'].includes(this.fillStyle))return;"
             "return f.call(this,x,y,w,h)};ell=function(x,y,a,b,c){if(['#7b4f33','#9a6a46','#b4825a'].includes(c)&&y>=OY+118&&y<OY+132)return;return e.apply(this,arguments)};"
             "try{drawBG()}finally{bgc.fillRect=f;ell=e}})()" % ('true' if name == 'tall' else 'false'))
    await pg.clock.run_for(500)
    assert await ev("camY") == 0, "the camera moved: keep them higher"
    data = await ev("cvs.toDataURL('image/png')")
    dims = await ev("[W,H,S,OX,OY,typeof HD==='number'?HD:1]")
    out = f'{R}/gate-{name}{"-winter" if season == "winter" else ""}.png'
    open(out, 'wb').write(base64.b64decode(data.split(',', 1)[1]))
    if dims[5] > 1:   # the HD grid (7 Dec 2026): the canvas holds HD x HD fine pixels per game pixel, all equal: back to one per game pixel
        from PIL import Image
        im = Image.open(out).convert('RGB'); im.resize((im.width // dims[5], im.height // dims[5]), Image.NEAREST).save(out, optimize=True)
    if name == 'tall':
        # on phones the card hides the divider hedge (y 356) except two stubs at the screen's edges that read as a glitch
        # (Vera): the band gets the plain lawn from just below it (the path continues there too)
        from PIL import Image
        im = Image.open(out).convert('RGB'); fy = 356 + dims[4]
        im.paste(im.crop((0, fy + 8, im.width, fy + 20)), (0, fy - 6)); im.save(out, optimize=True)
    print(os.path.basename(out), 'size', dims, round(os.path.getsize(out) / 1024), 'KB', 'errors:', errs or 'none')
    await c.close()

async def main():
    url = serve()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        only = sys.argv[1:]   # e.g. 'tall': render just that one
        for name, w, h, a, al in SIZES:
            if not only or name in only: await shot(b, url, name, w, h, a, al, 'none')
        await b.close()
asyncio.run(main())
