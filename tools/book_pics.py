"""The photos' backgrounds in the friend book (08-friendbook.js, `bkPic`): pieces of the real game, one game pixel = one image pixel.
usage: python3 build.py && python3 tools/book_pics.py      -> book.png (314 x 756; the places of the pieces: BK_AT in 08-friendbook.js)
Rows of 84: the garden styles in the order of S, last the classic garden in snow; columns: house 100 x 84, fountain 62 x 50, slide 50 x 46.
From x 214, rows of 56: café, forest, arcade, cottage room (100 x 56)."""
import base64, io, json, os
from concurrent.futures import ThreadPoolExecutor
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = '/tmp/book-pics'; os.makedirs(T, exist_ok=True)
S = ['', 'gscot', 'gstrop', 'gswinter', 'gszh', 'gssafari', 'gsgoth', 'gsneon']
P = [('house', 64, 190), ('cafe', 64, 232), ('forest', 86, 205), ('arcade', 4, 125)]; ORDER = ['cafe', 'forest', 'arcade', 'house']
h = open(R + '/dist/whole.html').read(); a = 'function flushSave(){'; assert h.count(a) == 1
open(T + '/index.html', 'w').write(h.replace(a, 'window.__ev=s=>eval(s);' + a))
open(T + '/config.js', 'w').write("window.GARDEN_CONFIG={url:'https://x.supabase.co',key:'k'};")
FIX = json.dumps(json.load(open(R + '/test/fixture.json'))); MOCK = open(R + '/test/mock-supabase.js').read()
GRAB = "(()=>{const c=document.createElement('canvas');c.width=cvs.width/HD;c.height=cvs.height/HD;const x=c.getContext('2d');x.imageSmoothingEnabled=false;x.drawImage(cvs,0,0,c.width,c.height);return c.toDataURL()})()"
def shoot(season, styles, places):
    out = {}
    with sync_playwright() as p:
        b = p.chromium.launch(executable_path=os.environ.get('CHROMIUM') or ('/opt/pw-browsers/chromium' if os.path.exists('/opt/pw-browsers/chromium') else None), args=['--allow-file-access-from-files']); c = b.new_context(viewport={'width': 390, 'height': 844}, has_touch=True, is_mobile=True, device_scale_factor=3); pg = c.new_page()
        pg.route('**/supabase.js', lambda r: r.fulfill(body=MOCK, content_type='text/javascript'))
        pg.route('**/api.open-meteo.com/**', lambda r: r.fulfill(body='{"current":{"temperature_2m":9,"weather_code":2}}', content_type='application/json', headers={'access-control-allow-origin': '*'}))
        pg.add_init_script("window.__session={user:{id:'b813b566-08f0-40c8-b392-6cc38a770940',email:'p@x'}};window.__store=%s;localStorage.setItem('garden-hour','14');localStorage.setItem('garden-season','%s');" % (FIX, season))
        pg.goto('file://' + T + '/index.html'); pg.wait_for_timeout(3000)
        ev = lambda s: pg.evaluate('s=>__ev(s)', s)
        grab = lambda: Image.open(io.BytesIO(base64.b64decode(ev(GRAB).split(',')[1]))).convert('RGB')
        ev("window.__firstSet&&window.__firstSet(9);document.querySelectorAll('.modal.show').forEach(m=>m.classList.remove('show'));zooReady=false;av.x=20;av.y=390;av.target=null")
        for s in styles: ev("gsTry='%s';scrollSetY(0)" % s); pg.wait_for_timeout(900); out[season + s] = grab()
        ev('gsTry=null')
        for k, x, y in places: ev("goScene('%s')" % k); pg.wait_for_timeout(2300); out[k] = grab().crop((x, y, x + 100, y + 56))
        b.close()
    return out
with ThreadPoolExecutor(3) as ex:
    got = {}
    for f in [ex.submit(shoot, 'none', S, []), ex.submit(shoot, 'none', [], P), ex.submit(shoot, 'winter', [''], [])]: got.update(f.result())
A = Image.new('RGB', (314, 756), '#f6ead2')
for r, k in enumerate(['none' + s for s in S] + ['winter']):
    for (x, y, w, hh), X in (((14, 85, 100, 84), 0), ((90, 222, 62, 50), 100), ((168, 138, 50, 46), 162)): A.paste(got[k].crop((x, y, x + w, y + hh)), (X, r * 84))
for r, k in enumerate(ORDER): A.paste(got[k], (214, r * 56))
A.quantize(255, dither=0).save(R + '/book.png', optimize=True); print('book.png', os.path.getsize(R + '/book.png'))
