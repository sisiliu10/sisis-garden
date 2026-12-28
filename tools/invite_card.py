"""The invitation's two pictures: invite/card.png (1200 x 630, what a chat app shows for the link) and invite/bed.png (native pixels, the card before the login).
usage: python3 build.py && python3 tools/invite_card.py      (needs book.png from tools/book_pics.py)"""
import base64, io, json, os
from PIL import Image
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = '/tmp/book-pics'; os.makedirs(T, exist_ok=True)
h = open(R + '/dist/whole.html').read(); a = 'function flushSave(){'; assert h.count(a) == 1
open(T + '/index.html', 'w').write(h.replace(a, 'window.__ev=s=>eval(s);' + a)); open(T + '/config.js', 'w').write("window.GARDEN_CONFIG={url:'https://x.supabase.co',key:'k'};")
open(T + '/book.png', 'wb').write(open(R + '/book.png', 'rb').read())
if not os.path.exists(T + '/fonts'): os.symlink(R + '/fonts', T + '/fonts')
JS = """(async()=>{fbkImgLoad();await fbkImg.decode();fbkImg.ok=true;winC=false;winT=Date.now()+1e6;const c=fbkPhoto(83,74,'house','',[],P=>fbkBed(P,43,46));return c.toDataURL();})()"""
with sync_playwright() as p:
    x = '/opt/pw-browsers/chromium'; b = p.chromium.launch(executable_path=x if os.path.exists(x) else None, args=['--allow-file-access-from-files', '--disable-web-security'])
    pg = b.new_page(viewport={'width': 1200, 'height': 630})
    pg.route('**/supabase.js', lambda r: r.fulfill(body=open(R + '/test/mock-supabase.js').read(), content_type='text/javascript'))
    pg.add_init_script("window.__session={user:{id:'b813b566-08f0-40c8-b392-6cc38a770940',email:'p@x'}};window.__store=%s;" % json.dumps(json.load(open(R + '/test/fixture.json'))))
    pg.goto('file://' + T + '/index.html'); pg.wait_for_timeout(2500)
    d = pg.evaluate('s=>__ev(s)', JS); im = Image.open(io.BytesIO(base64.b64decode(d.split(',')[1]))).convert('RGB').quantize(128, dither=0); im.save(R + '/invite/bed.png', optimize=True)
    pg.evaluate("""async d=>{await document.fonts.load('60px Ink');document.body.innerHTML='<div style="position:fixed;inset:0;z-index:99999;background:#81c26b;display:flex;align-items:center;justify-content:center;gap:54px"><img style="width:581px;height:518px;image-rendering:pixelated;border:14px solid #fffdf7;outline:7px solid #2a2430;box-shadow:7px 21px 0 #4f9e43" src="'+d+'"><div style="font:58px/104px Ink;color:#1f3fa8;background:#fffdf7;padding:30px 34px 22px;outline:7px solid #2a2430;text-align:center;white-space:nowrap;box-shadow:7px 21px 0 #4f9e43">A flower bed<br>is waiting<br>for you</div></div>';}""", d)
    pg.wait_for_timeout(300); pg.screenshot(path=R + '/invite/card.png'); b.close()
Image.open(R + '/invite/card.png').convert('RGB').quantize(255, dither=0).save(R + '/invite/card.png', optimize=True); print(os.path.getsize(R + '/invite/card.png'), os.path.getsize(R + '/invite/bed.png'))
