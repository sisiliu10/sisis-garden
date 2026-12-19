"""App Store screenshots for the iOS app (6.9" iPhone, 1320 x 2868), rendered from the real game (the portal build, so no
login and a made-up sample garden; no real player's data). usage: python3 build.py && python3 tools/appstore_shots.py
-> dist/appstore/. The HUD stays: the store shows the app as it is."""
import asyncio, json, os, time, http.server, socketserver, threading, functools
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC = R + '/dist/crazygames'; OUT = R + '/dist/appstore'
os.makedirs(OUT, exist_ok=True)
assert os.path.exists(SRC + '/index.html'), 'run python3 build.py first'
UID = 'solo-shot0001'; NOW = int(time.time() * 1000)
LOOK = {"skin": "#f3c9a5", "hair": "long", "hairColor": "#3a2418", "top": "#e8506c", "bottom": "skirt", "bottomColor": "#3c5a9a", "acc": "none"}
GARDEN = {"v": 2, "name": "Sisi", "look": LOOK, "projects": [], "skills": [], "saved": NOW, "created": True, "hs": True, "since": NOW - 30 * 864e5, "fr1": 9}
KINDS = ['pumpkin', 'carrot', 'cabbage', 'tomato', 'straw', 'lettuce']
VEG = {"p": [{"c": KINDS[i % 6], "t": NOW - 2 * 864e5} for i in range(12)], "b": {}, "n": 2, "x": 3000, "v": 1}
STORE = {"v": 1, "uid": UID, "docs": {"gardens/" + UID: GARDEN, "data/users/" + UID + "/garden": GARDEN, "gardens/" + UID + "/x/veg": VEG,
         "gardens/" + UID + "/x/coins": {"n": 640, "v": 900, "own": ["bird", "flam", "gnome", "ham"]}}}
INIT = ("localStorage.setItem('garden-solo'," + json.dumps(json.dumps(STORE)) + ");localStorage.setItem('garden-hour','15');"
        "localStorage.setItem('garden-season','none');localStorage.setItem('garden-homehint','1');")
W, H, DPR = 440, 956, 3

def serve():
    class Q(http.server.SimpleHTTPRequestHandler):
        def log_message(self, *a): pass
    socketserver.TCPServer.allow_reuse_address = True
    s = socketserver.TCPServer(('127.0.0.1', 0), functools.partial(Q, directory=SRC)); threading.Thread(target=s.serve_forever, daemon=True).start()
    return 'http://127.0.0.1:%d/' % s.server_address[1]

SHOTS = [  # name, JS once the garden is up, ms to settle
    ('1-farm', "__area('farm')", 2500),
    ('2-garden', "__area('garden')", 2500),
    ('3-cafe', "__scene('cafe')", 3500),
    ('4-forest', "goScene('forest')", 3000),
    ('5-alpaca', "__scene('garden');openAlpCard()", 2500),
]
async def main():
    url = serve()
    async with async_playwright() as p:
        b = await p.chromium.launch()
        only = __import__('sys').argv[1:]
        for name, js, ms in SHOTS:
            if only and name not in only: continue
            c = await b.new_context(viewport={'width': W, 'height': H}, device_scale_factor=DPR, is_mobile=True, has_touch=True)
            await c.add_init_script(INIT)
            pg = await c.new_page(); errs = []
            pg.on('pageerror', lambda e: errs.append(str(e)[:200]))
            await pg.route('**/sdk.crazygames.com/**', lambda r: r.abort())
            await pg.route('**/functions/v1/play**', lambda r: r.fulfill(status=200, body='{"ok":true}', headers={'access-control-allow-origin': '*'}))
            await pg.route('**/api.open-meteo.com/**', lambda r: r.fulfill(body='{"current":{"temperature_2m":22,"weather_code":1}}', content_type='application/json', headers={'access-control-allow-origin': '*'}))
            async def hook(r):
                resp = await r.fetch(); t = await resp.text(); a = 'function flushSave(){'; assert t.count(a) == 1
                await r.fulfill(response=resp, body=t.replace(a, 'window.__t={ev:(s)=>eval(s)};' + a))
            await pg.route(url, hook)
            await pg.clock.install(time=NOW / 1000)
            await pg.goto(url); await pg.clock.run_for(5000)
            try: await pg.evaluate('(c)=>__t.ev(c)', js)
            except Exception as e: errs.append(str(e)[:200])
            await pg.clock.run_for(ms)
            await pg.screenshot(path=f'{OUT}/{name}.png', animations='disabled', timeout=20000)
            print(name, 'errors:', errs or 'none'); await c.close()
        await b.close()
asyncio.run(main())
