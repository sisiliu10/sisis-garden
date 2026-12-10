"""Build index.html (what GitHub Pages serves) from src/:
page.html + style.css + game/*.js (in game/order.json order) + bridge.js. No dependencies."""
import json, os, time, datetime
R = os.path.dirname(os.path.abspath(__file__)); S = R + '/src'
read = lambda p: open(p, encoding='utf-8').read()
css = read(S + '/style.css')[:-1]
# All game files share one scope: a name declared at the top of two files silently replaces the first (the café's
# drawCounter once replaced the kitchen's). The build stops on that (Sisi, 10 Dec 2026). Cuelume is a bundle in its own scope.
import re, collections, sys
_seen = collections.defaultdict(list)
for _f in json.load(open(S + '/game/order.json')):
    if _f == '09-cuelume.js': continue
    for _n, _l in enumerate(read(f'{S}/game/{_f}').split('\n'), 1):
        _m = re.match(r'(?:async\s+)?function\s+([A-Za-z_$][\w$]*)\s*\(|(?:const|let|var|class)\s+([A-Za-z_$][\w$]*)', _l)
        if _m: _seen[_m.group(1) or _m.group(2)].append(f'{_f}:{_n}')
_dup = {k: v for k, v in _seen.items() if len(v) > 1}
if _dup:
    sys.exit('Same name declared twice in src/game (one would replace the other): ' + '; '.join(k + ' ' + ', '.join(v) for k, v in _dup.items()) + '\nGive the newer one a room-specific name.')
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
FONTS = '@font-face{font-family:Silkscreen;src:url(fonts/silkscreen-latin-400-normal.woff2) format("woff2");font-weight:400;font-display:swap}</style>'   # the last line of the self-hosted fonts in page.html
assert SUPA in page and FONTS in page, 'build.py: page.html changed, update the CrazyGames build'
ff = ''
ff += 'body{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}'
cg = page.replace(FONTS, FONTS + '\n<style>' + ff + '</style>\n<script>window.GARDEN_ADS=false;</script>\n<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>', 1)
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
