"""Measure, don't guess: run JS in the game's scope on phone (390x844, short Safari 390x664) and desktop (1460x890) and print
what it returns. Same set-up as test/shots.py (mock Supabase, fixture, fonts), no screenshots, about 10 s per size.
usage: python3 test/probe.py "<setup JS; JS; ...>" "<JS that returns something>"
  e.g. python3 test/probe.py "goScene('cafe');av.y=300;cfCam=null;roomOrigin()" \
       "JSON.stringify({pin:__shiftAt("board"),hud:[...document.querySelectorAll('.hud.r .btn')].map(e=>e.getBoundingClientRect().bottom)})"
Setup steps are separated by ';;'. SIZES=390x844,1280x800 picks other sizes. SHOT=<dir> NAME=<x> also saves a screenshot per size. (16 Dec 2026: found the Serve sticker under the HUD.)"""
import asyncio, json, os, sys
from playwright.async_api import async_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SETUP = [s for s in (sys.argv[1] if len(sys.argv) > 1 else '').split(';;') if s.strip()]
READ = sys.argv[2] if len(sys.argv) > 2 else "JSON.stringify({S,W,H,RX,RY})"
SIZES = [tuple(map(int, s.split('x'))) for s in os.environ.get('SIZES', '390x844,390x664,1460x890').split(',')]
TMP = '/tmp/garden-probe-page'; os.makedirs(TMP, exist_ok=True)
MOCK = open(R + '/test/mock-supabase.js').read()
CFG = "window.GARDEN_CONFIG={url:'https://x.supabase.co',key:'k'};"
open(TMP + '/config.js', 'w').write(CFG)
h = open(os.environ.get('INDEX') or R + '/dist/whole.html').read(); a = "function flushSave(){"; assert h.count(a) == 1
open(TMP + '/index.html', 'w').write(h.replace(a, "window.__t={ev:(s)=>eval(s)};" + a))
if not os.path.exists(TMP + '/fonts'): os.symlink(R + '/fonts', TMP + '/fonts')
FIX = json.load(open(R + '/test/fixture.json'))
SEASON = os.environ.get('SEASON')

async def one(b, w, hh):
    touch = w < 700
    c = await b.new_context(viewport={'width': w, 'height': hh}, has_touch=touch, is_mobile=touch, device_scale_factor=3 if touch else 1)
    pg = await c.new_page(); errs = []
    pg.on('pageerror', lambda e: errs.append(str(e)[:120]))
    await pg.route('**/supabase.js', lambda r: r.fulfill(body=MOCK, content_type='text/javascript'))
    await pg.route('**/config.js', lambda r: r.fulfill(body=CFG, content_type='text/javascript'))
    await pg.route('**/api.open-meteo.com/**', lambda r: r.fulfill(body='{"current":{"temperature_2m":2.4,"weather_code":2}}', content_type='application/json', headers={'access-control-allow-origin': '*'}))
    await pg.route('**/fonts.googleapis.com/**', lambda r: r.abort()); await pg.route('**/fonts.gstatic.com/**', lambda r: r.abort())
    await pg.add_init_script(f"window.__session={{user:{{id:'uid-probe',email:'p@x'}}}};window.__store={json.dumps(FIX)};localStorage.setItem('garden-hour','14');" + (f"localStorage.setItem('garden-season','{SEASON}');" if SEASON else ''))
    await pg.goto('file://' + TMP + '/index.html'); await asyncio.sleep(2.5)
    try: await pg.fill('#nm', 'Probe', timeout=4000); await pg.click('#wBody button[aria-label="Girl"]', timeout=2000); await pg.click('#done'); await asyncio.sleep(1.2)
    except Exception: pass
    for s in SETUP:
        try: await pg.evaluate("(c)=>__t.ev(c)", s)
        except Exception as e: errs.append('setup: ' + str(e)[:120])
        await asyncio.sleep(.5)
    await asyncio.sleep(1.0)
    try: out = await pg.evaluate("(c)=>__t.ev(c)", READ)
    except Exception as e: out = 'ERROR ' + str(e)[:200]
    print(f"{w}x{hh}: {out}" + (f"   errors: {errs}" if errs else ''))
    if os.environ.get('SHOT'): os.makedirs(os.environ['SHOT'], exist_ok=True); await pg.screenshot(path=f"{os.environ['SHOT']}/{os.environ.get('NAME', 'probe')}_{w}x{hh}.png")
    await c.close()

async def main():
    async with async_playwright() as p:
        b = await p.chromium.launch()
        for w, hh in SIZES: await one(b, w, hh)
        await b.close()
asyncio.run(main())
