"""Build index.html (what GitHub Pages serves) from src/:
page.html + style.css + game/*.js (in game/order.json order) + bridge.js. No dependencies."""
import json, os, time, datetime
R = os.path.dirname(os.path.abspath(__file__)); S = R + '/src'
read = lambda p: open(p, encoding='utf-8').read()
css = read(S + '/style.css')[:-1]
game = ''.join(read(f'{S}/game/{f}') for f in json.load(open(S + '/game/order.json')))[:-1]
page = read(S + '/page.html').replace('/*STYLE*/', css, 1).replace('/*GAME*/', game, 1).replace('/*BRIDGE*/', read(S + '/bridge.js'), 1)
stamp = os.environ.get('BUILD_STAMP') or (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=1)).strftime('%d.%m. %H:%M')
page = page.replace('__V__', os.environ.get('BUILD_V') or str(int(time.time()))).replace('__BUILD__', stamp)
open(R + '/index.html', 'w', encoding='utf-8').write(page)
open(R + '/version.txt', 'w').write(stamp + '\n')
print('built', len(page), 'chars, version', stamp)

# ---- CrazyGames build: dist/crazygames/ (folder) and dist/crazygames.zip (what gets uploaded to the developer portal) ----
# Same game, but: no login (src/solo.js stands in for Supabase, the garden is saved in the player's CrazyGames account or
# this browser), the CrazyGames SDK, fonts bundled, no home-screen app bits. Ads stay off until GARDEN_ADS is true
# (CrazyGames switches them on only after the full launch). dist/ is not committed.
import shutil, zipfile, re
SUPA = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"></script>'
FONTS = ('<link rel="preconnect" href="https://fonts.googleapis.com">\n'
         '<link href="https://fonts.googleapis.com/css2?family=Pixelify+Sans:wght@400;500;600;700&family=Silkscreen&display=swap" rel="stylesheet">')
assert SUPA in page and FONTS in page, 'build.py: page.html changed, update the CrazyGames build'
ff = ''.join('@font-face{font-family:"Pixelify Sans";src:url(fonts/pixelify-sans-latin-%d-normal.woff2) format("woff2");font-weight:%d;font-display:swap}' % (w, w) for w in (400, 500, 600, 700))
ff += '@font-face{font-family:Silkscreen;src:url(fonts/silkscreen-latin-400-normal.woff2) format("woff2");font-weight:400;font-display:swap}'
ff += 'body{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}'
cg = page.replace(FONTS, '<style>' + ff + '</style>\n<script>window.GARDEN_ADS=false;</script>\n<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>', 1)
cg = re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>\n', '', cg)
cg = cg.replace(SUPA, '<script>\n' + read(S + '/solo.js') + '\n</script>', 1)
D = R + '/dist/crazygames'
shutil.rmtree(D, ignore_errors=True); os.makedirs(D + '/fonts')
open(D + '/index.html', 'w', encoding='utf-8').write(cg)
shutil.copy(R + '/config.js', D + '/config.js')
for f in os.listdir(R + '/fonts'):
    if f.endswith('.woff2') or f.startswith('OFL'): shutil.copy(R + '/fonts/' + f, D + '/fonts/' + f)
with zipfile.ZipFile(R + '/dist/crazygames.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for base, _, files in os.walk(D):
        for f in files: z.write(os.path.join(base, f), os.path.relpath(os.path.join(base, f), D))
print('crazygames build', round(os.path.getsize(R + '/dist/crazygames.zip') / 1024), 'KB zipped')
