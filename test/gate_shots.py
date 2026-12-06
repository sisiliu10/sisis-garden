"""Screenshots of the signed-out sign-in screen (what a brand-new web visitor sees first), at the widths Vera wants.
usage: python3 test/gate_shots.py <outdir> [base url]
  base url: default http://127.0.0.1:8766/ (test/serve.py, your own build; '?u=out' is added for the signed-out page).
  Give https://garden.sisi-liu.de/ for the live page (a fresh browser is signed out there anyway).
Google Fonts are answered with the game's own font files (fonts/), so the text looks real. Writes gate_<w>x<h>.png."""
import os, sys
from playwright.sync_api import sync_playwright
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.abspath(sys.argv[1]); os.makedirs(OUT, exist_ok=True)
BASE = sys.argv[2] if len(sys.argv) > 2 else 'http://127.0.0.1:8766/'
URL = BASE + ('?u=out' if '127.0.0.1' in BASE else '')
SIZES = [(390, 844, 3, True), (1280, 800, 1, False), (1460, 890, 1, False), (1920, 1080, 1, False)]
CSS = ''.join('@font-face{font-family:"Pixelify Sans";font-weight:%d;src:url(https://fonts.gstatic.com/x/pixelify-sans-latin-%d-normal.woff2) format("woff2")}' % (w, w) for w in (400, 500, 600, 700))
CSS += '@font-face{font-family:Silkscreen;src:url(https://fonts.gstatic.com/x/silkscreen-latin-400-normal.woff2) format("woff2")}'

def font(route):
    f = R + '/fonts/' + route.request.url.rsplit('/', 1)[1]
    if os.path.exists(f): route.fulfill(body=open(f, 'rb').read(), content_type='font/woff2', headers={'access-control-allow-origin': '*'})
    else: route.abort()

with sync_playwright() as p:
    b = p.chromium.launch()
    for w, h, dpr, mob in SIZES:
        c = b.new_context(viewport={'width': w, 'height': h}, device_scale_factor=dpr, is_mobile=mob, has_touch=mob)
        c.route('**/fonts.googleapis.com/**', lambda r: r.fulfill(body=CSS, content_type='text/css', headers={'access-control-allow-origin': '*'}))
        c.route('**/fonts.gstatic.com/**', font)
        pg = c.new_page()
        pg.goto(URL); pg.get_by_placeholder('your@email.com').wait_for(state='visible', timeout=20000)
        pg.wait_for_timeout(2000)
        pg.screenshot(path=f'{OUT}/gate_{w}x{h}.png'); print('shot', w, h)
        c.close()
    b.close()
