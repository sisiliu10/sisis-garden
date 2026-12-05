"""Covers and preview videos for the CrazyGames listing, rendered from the real game (the portal build).
usage: python3 build.py && python3 tools/cg_media.py [covers|videos|all]     ->  dist/crazygames-media/
CrazyGames wants (docs.crazygames.com/requirements/game-covers): covers 1920x1080, 800x1200, 800x800 with no text but the
title, no borders, no icons; videos 15-20 s, landscape 1920x1080 and portrait 1080x1620, no sound, no cursor, no black
frames, the cover as the first frame. The garden here is a made-up sample garden (name "Sisi" so the title in the sky reads
"Sisi's Garden"); no real player's data. Frames are rendered one by one on a paused clock, so the video is smooth."""
import asyncio, json, os, sys, time, shutil, subprocess, http.server, socketserver, threading, functools
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = R + '/dist/crazygames'; OUT = R + '/dist/crazygames-media'
WHAT = sys.argv[1] if len(sys.argv) > 1 else 'all'
os.makedirs(OUT, exist_ok=True)
assert os.path.exists(SRC + '/index.html'), 'run python3 build.py first'

UID = 'solo-cover0001'; NOW = int(time.time() * 1000)
LOOK = {"skin": "#f3c9a5", "hair": "long", "hairColor": "#3a2418", "top": "#e8506c", "bottom": "skirt", "bottomColor": "#3c5a9a", "acc": "none"}
# no lantern plant or star bloom: their glow reads as a smudge at cover size (Vera, 5 Dec 2026)
# and plants with petals and leaves, not the lollipop tree or the balloon flower (they read as sweets and balloons)
# (no plum blossom either: fruit and falling petals at once read as specks)
KINDS = [('Novel', 'sunflower', 92), ('Spanish', 'tree', 85), ('Guitar', 'tea', 78), ('Pottery', 'beet', 95),
         ('Running', 'bamboo', 70), ('Garden', 'crystal', 88), ('Piano', 'cloud', 82), ('Drawing', 'tea', 75)]
PROJ = [{"id": "c%d" % i, "slot": i, "code": n[:4].upper(), "name": n, "kind": k, "progress": p, "w": 95, "t": NOW - 3600e3, "last": NOW - 3600e3} for i, (n, k, p) in enumerate(KINDS[:5])]   # the five upper beds: nothing cut at a cover's edge
SKILLS = [{"id": "s%d" % i, "slot": i, "code": n[:4].upper(), "name": n, "progress": p, "bed": True, "w": 90, "t": NOW - 7200e3, "last": NOW - 7200e3}
          for i, (n, p) in enumerate([('Cooking', 80), ('Chess', 60), ('French', 70)])]
GARDEN = {"v": 2, "name": "Sisi", "look": LOOK, "projects": PROJ, "skills": [], "saved": NOW, "created": True, "hs": True, "since": NOW - 30 * 864e5}
STORE = {"v": 1, "uid": UID, "docs": {"gardens/" + UID: GARDEN, "data/users/" + UID + "/garden": GARDEN,
         "gardens/" + UID + "/x/coins": {"n": 420, "v": 900, "own": ["bird", "flam", "gnome", "ham"]}}}
INIT = ("localStorage.setItem('garden-solo'," + json.dumps(json.dumps(STORE)) + ");localStorage.setItem('garden-hour','15');"
        "localStorage.setItem('garden-season','none');localStorage.setItem('garden-homehint','1');")
# everything but the game picture and its title: the listing shows the game, not its buttons
HIDE = (".hud,#chatBtn,#chatbar,#chatWin,.coinp,#coins,#live,button[aria-label='Map'],.movebar,#prompt,#toast,#banner,.label,"
        "#bubbles,#coinPop,#homeHint,#dlg,#bJump,#wdBag,.qjoin,#reelLbl{display:none!important}")

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    H = functools.partial(Q, directory=SRC)
    socketserver.TCPServer.allow_reuse_address = True
    s = socketserver.TCPServer(('127.0.0.1', 0), H); threading.Thread(target=s.serve_forever, daemon=True).start()
    return 'http://127.0.0.1:%d/' % s.server_address[1]

async def page(b, url, w, h, dpr=1):
    c = await b.new_context(viewport={'width': w // dpr, 'height': h // dpr}, device_scale_factor=dpr)
    await c.add_init_script(INIT)
    pg = await c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
    await pg.route('**/sdk.crazygames.com/**', lambda r: r.abort())          # no portal: the garden comes from the sample above
    await pg.route('**/functions/v1/play**', lambda r: r.fulfill(status=200, body='{"ok":true}', headers={'access-control-allow-origin': '*'}))
    await pg.route('**/api.open-meteo.com/**', lambda r: r.fulfill(body='{"current":{"temperature_2m":22,"weather_code":1}}', content_type='application/json', headers={'access-control-allow-origin': '*'}))
    async def hook(r):
        resp = await r.fetch(); t = await resp.text(); a = 'function flushSave(){'; assert t.count(a) == 1
        await r.fulfill(response=resp, body=t.replace(a, 'window.__t={ev:(s)=>eval(s)};' + a))
    await pg.route(url, hook)
    await pg.clock.install(time=NOW / 1000)   # seconds here
    await pg.goto(url)
    await pg.clock.run_for(5000)
    await pg.add_style_tag(content=HIDE)
    return c, pg, errs

ev = lambda pg, js: pg.evaluate('(c)=>__t.ev(c)', js)

# The title on the covers: Silkscreen (the game's title-card font, drawn on an 8-pixel grid) at a size that is a multiple of
# 8, at whole pixels, on clear sky; the game's own title waits. One line on the wide cover, two on the others.
TITLE_JS = """(([fs,one,top])=>{const t=document.getElementById('title');if(t)t.style.visibility='hidden';
  const d=document.createElement('div');d.id='covT';const p=fs/8;
  d.style.cssText='position:fixed;left:0;top:'+top+'px;z-index:99;font-family:Silkscreen,monospace;font-size:'+fs+'px;line-height:'+(fs+p)+'px;color:#fff;text-shadow:0 '+p+'px 0 #4f86c9;white-space:nowrap';
  (one?["Sisi's Garden"]:["Sisi's","Garden"]).forEach(l=>{const r=document.createElement('div');r.textContent=l;r.style.width='max-content';d.appendChild(r);});
  document.body.appendChild(d);return document.fonts.ready.then(()=>{[...d.children].forEach(r=>{r.style.marginLeft=Math.round((innerWidth-r.getBoundingClientRect().width)/2)+'px';});return 1;});})"""
COVERS = [  # name, viewport, cover size, crop offset (x from the middle, y from the top), title size, one line, title top, where she stands
# (the wide cover at 5x: closer, so she and the sunflower are the thing you see in a small thumbnail)
    ('cover-landscape-1920x1080', 1920, 1800, 1920, 1080, 0, 20, 112, True, 24, 98, 192),
    ('cover-portrait-800x1200', 800, 1200, 800, 1200, 0, 0, 80, False, 18, 104, 206),
    ('cover-square-800x800', 800, 1200, 800, 800, 0, 42, 72, False, 10, 104, 206),
]
async def covers(b, url):
    from PIL import Image
    for name, vw, vh, cw, ch, ox, oy, fs, one, top, ax, ay in COVERS:
        c, pg, errs = await page(b, url, vw, vh)
        # the clothesline with its basket and the forest path's sign and first firs sit on the tall cover's bottom edge: left out there, nothing is cut
        await ev(pg, "drawLineRow=()=>{};drawBasket=()=>{};wdGateList=()=>[];moodColor=()=>null;av.x="+str(ax)+";av.y="+str(ay)+";av.back=false;av.target=null;"
                 # the alpaca stands still where she is whole in every crop
                 "Object.assign(alp,{x:172,y:200,tx:172,ty:200,hx:172,hy:200,moving:false,next:performance.now()+1e9});camY=0")
        await pg.clock.run_for(2500)
        await pg.evaluate(TITLE_JS, [fs, one, top + oy])
        await pg.clock.run_for(300)
        await pg.screenshot(path=f'{OUT}/{name}.png', clip={'x': (vw - cw) // 2 + ox, 'y': oy, 'width': cw, 'height': ch})
        print(name, 'scale', await ev(pg, 'S'), 'errors:', errs or 'none'); await c.close()

# the 18-second walk-through: the garden, the forest (the liana over the stream), the arcade hall, back to the garden.
# Scenes switch at once (no black frames); after a switch the camera gets a moment before frames are kept.
SHOTS = [  # (second, JS in the game, ms to let it settle without keeping frames)
    (1.5, "av.target={x:150,y:248}", 0),
    (3.6, "av.target={x:84,y:262}", 0),
    (5.6, "goScene('forest');__forestNear('vine');wdCam=null", 400),
    (6.2, "wdSwingGo()", 0),
    (9.0, "av.target={x:WD_BUSH[0].x-20,y:WD_BUSH[0].y+4}", 0),
    (11.0, "goScene('house');enterArcade()", 400),
    (11.2, "av.target={x:60,y:230}", 0),
    (14.4, "goScene('garden');av.x=150;av.y=230;av.back=false;av.target={x:110,y:206};camY=0", 300),
]
async def video(b, url, w, h, clip, title, name, secs=18, fps=30):
    c, pg, errs = await page(b, url, w, h)
    await ev(pg, "drawLineRow=()=>{};drawBasket=()=>{};wdGateList=()=>[];moodColor=()=>null;av.x=98;av.y=192;av.back=false;av.target=null;"
                 "Object.assign(alp,{x:172,y:200,tx:172,ty:200,hx:172,hy:200,moving:false,next:performance.now()+1e9});camY=0")
    await pg.clock.run_for(1500)
    await pg.evaluate(TITLE_JS, title)   # the opening frames show the cover, title included

    tmp = OUT + '/_frames'; shutil.rmtree(tmp, ignore_errors=True); os.makedirs(tmp)
    todo = list(SHOTS); n = int(secs * fps)
    for i in range(n):
        t = i / fps
        while todo and todo[0][0] <= t:
            _, js, settle = todo.pop(0)
            if t > 0: await pg.evaluate("()=>{const d=document.getElementById('covT');if(d)d.remove();}")
            try: await ev(pg, js)
            except Exception as e: errs.append(str(e)[:120])
            if settle: await pg.clock.run_for(settle)
        await pg.screenshot(path=f'{tmp}/f{i:04d}.png', clip=clip)
        await pg.clock.run_for(int(1000 / fps))
    await c.close()
    subprocess.run(['ffmpeg', '-y', '-loglevel', 'error', '-framerate', str(fps), '-i', tmp + '/f%04d.png', '-c:v', 'libx264', '-preset', 'veryfast',
                    '-tune', 'animation', '-crf', '16', '-pix_fmt', 'yuv420p', '-an', '-movflags', '+faststart', f'{OUT}/{name}.mp4'], check=True)
    shutil.copy(tmp + '/f0000.png', f'{OUT}/{name}-first-frame.png'); shutil.rmtree(tmp)
    print(name, 'errors:', errs or 'none', round(os.path.getsize(f'{OUT}/{name}.mp4') / 1e6, 1), 'MB')

async def main():
    url = serve()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        if WHAT in ('covers', 'all'): await covers(b, url)
        if WHAT in ('videos', 'all'):
            await video(b, url, 1920, 1800, {'x': 0, 'y': 20, 'width': 1920, 'height': 1080}, [112, True, 44], 'video-landscape-1920x1080')
            await video(b, url, 1080, 1620, {'x': 0, 'y': 0, 'width': 1080, 'height': 1620}, [104, False, 24], 'video-portrait-1080x1620')
        await b.close()
asyncio.run(main())
