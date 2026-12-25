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
# A syntax error in one game file used to build without a word and left a blank page (11 Dec 2026: a comment swallowed a
# closing brace). With node on the machine, the joined script is checked first.
import shutil, subprocess, tempfile
if shutil.which('node'):
    with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as _t: _t.write(game)
    _r = subprocess.run(['node', '--check', _t.name], capture_output=True, text=True); os.unlink(_t.name)
    if _r.returncode: sys.exit('Syntax error in src/game (joined in order.json order):\n' + _r.stderr[-1500:])
# Garden 72 (Sisi, 10 Dec 2026): one palette for everything drawn, see src/palette.js and docs/LOOK.md. The game's CSS
# colours are mapped here, at build time, the canvas colours in the browser. False switches it off (the old colours).
GARDEN_PALETTE = True
if GARDEN_PALETTE:
    _g64 = json.load(open(R + '/tools/garden-palette.json'))
    _pal = [h for _r in _g64['ramps'] for h in _r[2]]
    game = 'window.__pal=' + json.dumps(_pal) + ';   /* Garden 72, for the checks */\n' + game
    def _lab(h):
        r, g, b = [int(h[i:i + 2], 16) / 255 for i in (0, 2, 4)]
        f = lambda c: ((c + .055) / 1.055) ** 2.4 if c > .04045 else c / 12.92
        r, g, b = f(r), f(g), f(b)
        x = (r * .4124 + g * .3576 + b * .1805) / .95047; y = r * .2126 + g * .7152 + b * .0722; z = (r * .0193 + g * .1192 + b * .9505) / 1.08883
        t = lambda v: v ** (1 / 3) if v > .008856 else 7.787 * v + 16 / 116
        x, y, z = t(x), t(y), t(z); return (116 * y - 16, 500 * (x - y), 200 * (y - z))
    _PL = [(h, _lab(h)) for h in _pal]
    import functools
    @functools.lru_cache(None)
    def _near(h):
        h = h.lower()
        if h in _pal: return h
        if h in _g64.get('manual', {}): return _g64['manual'][h]
        if h in _g64['over']: return _g64['over'][h]
        L = _lab(h); return min(_PL, key=lambda p: sum((a - b) ** 2 for a, b in zip(p[1], L)))[0]
    _off = set()
    def _css(m):
        h = m.group(1) or ''.join(c * 2 for c in m.group(2))
        n = _near(h)
        if n != h.lower(): _off.add(h.lower())
        return '#' + n
    _hex = re.compile(r'#([0-9a-fA-F]{6})\b|#([0-9a-fA-F]{3})\b(?![0-9a-fA-F])')
    # states stay visible: where a state rule (.on, :hover, [aria-pressed]...) would get the same palette colour for a
    # property as its base rule, the state takes the next palette colour on its own side (lighter stays lighter)
    _ST = re.compile(r'\.on\b|\.sel\b|\.active\b|\.picked\b|:hover|:focus-visible|:focus|:active|\[aria-(?:pressed|selected|checked)="?true"?\]')
    _rules = re.findall(r'([^{}]+)\{([^{}]*)\}', css)
    _base = {}
    for _sel, _body in _rules:
        for _sk in re.sub(r'/\*.*?\*/', '', _sel, flags=re.S).split(','):
            _sk = _sk.strip()
            for _p, _v in re.findall(r'([a-zA-Z-]+)\s*:\s*([^;]*)', _body):
                _h = _hex.search(_v)
                if _h: _base.setdefault((_sk, _p), (_h.group(1) or ''.join(c * 2 for c in _h.group(2))).lower())
    _force = {}
    for _sel, _body in _rules:
        for _sk in re.sub(r'/\*.*?\*/', '', _sel, flags=re.S).split(','):
            _sk = _sk.strip(); _b = _ST.sub('', _sk).strip()
            if _b == _sk: continue
            for _p, _v in re.findall(r'([a-zA-Z-]+)\s*:\s*([^;]*)', _body):
                _h = _hex.search(_v); _o = _base.get((_b, _p)) or _base.get((_b, 'background' if _p == 'background-color' else 'background-color'))
                if not _h or not _o: continue
                _x = (_h.group(1) or ''.join(c * 2 for c in _h.group(2))).lower()
                if _x == _o or _near(_x) != _near(_o): continue
                _lx, _lo = _lab(_x)[0], _lab(_o)[0]; _nb = _lab(_near(_o))
                _alt = sorted((p for p in _PL if p[0] != _near(_o) and ((p[1][0] > _nb[0]) == (_lx > _lo))), key=lambda p: sum((a - b) ** 2 for a, b in zip(p[1], _lab(_x))))
                if _alt: _force[(_sk, _p, _x)] = _alt[0][0]
    def _rule(m):
        _sel, _body = m.group(1), m.group(2)
        _ks = [k.strip() for k in re.sub(r'/\*.*?\*/', '', _sel, flags=re.S).split(',')]
        def _decl(d):
            _p = d.group(1).rstrip(': ').strip()
            def _one(h):
                _x = (h.group(1) or ''.join(c * 2 for c in h.group(2))).lower()
                for k in _ks:
                    if (k, _p, _x) in _force: return '#' + _force[(k, _p, _x)]
                return _css(h)
            return d.group(1) + _hex.sub(_one, d.group(2))
        return _sel + '{' + re.sub(r'([a-zA-Z0-9-]+\s*:)([^;{}]*)(?=[;}]|$)', _decl, _body) + '}'
    css = re.sub(r'([^{}]+)\{([^{}]*)\}', _rule, css)
    print('Garden 72:', len(_force), 'state colours kept apart from their base')
    # only inside declaration values (prop: value; or }), never in selectors such as #add
    css = re.sub(r'([a-zA-Z0-9-]+\s*:)([^;{}]*)(?=[;}])', lambda d: d.group(1) + _hex.sub(_css, d.group(2)), css)
    # the game's code: every colour written as #rrggbb or '#rgb' becomes its palette colour (night, shading and gradients
    # are computed from these, so they stay smooth)
    _n0 = len(_off)
    # Keep authored neon lighting on explicitly marked lines, as in bridge.js.
    game = '\n'.join(l if '/*palette:off*/' in l else re.sub(r'#([0-9a-fA-F]{6})\b(?![0-9a-fA-F])', lambda m: '#' + _near(m.group(1)), l) for l in game.split('\n'))
    game = re.sub(r"(['\"])#([0-9a-fA-F]{3})\1", lambda m: m.group(1) + '#' + _near(''.join(c * 2 for c in m.group(2))) + m.group(1), game)
    # a line marked /*palette:off*/ keeps its colours exactly (Sisi, 13 Dec 2026: the login envelope in her own colours)
    _bridge = '\n'.join(l if '/*palette:off*/' in l else re.sub(r'#([0-9a-fA-F]{6})\b(?![0-9a-fA-F])', lambda m: '#' + _near(m.group(1)), l) for l in read(S + '/bridge.js').split('\n'))
    print('Garden 72:', len(_off), 'CSS colours mapped to the palette')
# the comments stay in src/, players don't download them (25 Dec 2026, faster start; tools/strip_comments.py)
sys.path.insert(0, R + '/tools')
from strip_comments import strip_js, strip_css
if not GARDEN_PALETTE: _bridge = read(S + '/bridge.js')
game, _bridge, css = strip_js(game), strip_js(_bridge), strip_css(css)
if shutil.which('node'):   # the stripped scripts are checked once more
    for _s in (game, _bridge):
        with tempfile.NamedTemporaryFile('w', suffix='.js', delete=False, encoding='utf-8') as _t: _t.write(_s)
        _r = subprocess.run(['node', '--check', _t.name], capture_output=True, text=True); os.unlink(_t.name)
        if _r.returncode: sys.exit('Syntax error after taking the comments out (tools/strip_comments.py):\n' + _r.stderr[-1500:])
_tpl = read(S + '/page.html')
if GARDEN_PALETTE:   # the page's own style blocks and inline styles too
    _tpl = re.sub(r'([a-zA-Z0-9-]+\s*:)([^;{}<>"]*)(?=[;}"])', lambda d: d.group(1) + _hex.sub(_css, d.group(2)), _tpl)
page = _tpl.replace('/*STYLE*/', css, 1).replace('/*GAME*/', game, 1).replace('/*BRIDGE*/', _bridge, 1)
# the loading text's font travels inside the page, so it never starts in another font (Sisi, 25 Dec 2026: "Manchmal kommt da auch andere font")
import base64
_silk = 'data:font/woff2;base64,' + base64.b64encode(open(R + '/fonts/silkscreen-latin-400-normal.woff2', 'rb').read()).decode()
page = page.replace('__SILK__', _silk, 1)
# Sentry (src/monitor.js, Sisi 14 Dec 2026): where each game file starts in the joined game.js and where bridge.js starts
# in index.html, so an error report names src/game/<file> and its own line.
page = page.replace('/*MONITOR*/', strip_js(read(S + '/monitor.js')), 1)
_gl, _g, _n = 0, [], 1
for f in json.load(open(S + '/game/order.json')):
    _g.append([f, _n]); _n += read(f'{S}/game/{f}').count('\n')
_open = '<script type="text/plain" id="gameSrc">'
_front = game.count('\n') - (_n - 1) + 1   # lines put in front of the game (the palette)
_gl = page[page.index(_open) + len(_open):page.index(game)].count('\n') + _front
stamp = os.environ.get('BUILD_STAMP') or (datetime.datetime.now(datetime.timezone.utc) + datetime.timedelta(hours=1)).strftime('%d.%m. %H:%M')
_v = os.environ.get('BUILD_V') or str(int(time.time()))
def finish(p):   # each page has its own line where bridge.js starts
    b = p[:p.index(_bridge)].count('\n') + 1
    p = p.replace('__SRCMAP__', json.dumps({'g': _g, 'gl': _gl, 'b': b}, separators=(',', ':')), 1)
    return p.replace('__V__', _v).replace('__BUILD__', stamp)
# The live page: the game in parts/, one per file of src/game, so an update only costs the changed ones (25 Dec 2026).
# Joined again they are exactly `game`; each starts with a mark made from its content (checked in page.html, #partsJs).
import hashlib
_lines = game.split('\n'); _cut = [0] + [n - 1 + _front for _, n in _g[1:]] + [len(_lines)]
_parts = ['\n'.join(_lines[a:b]) + ('\n' if b < len(_lines) else '') for a, b in zip(_cut, _cut[1:])]
assert ''.join(_parts) == game
os.makedirs(R + '/parts', exist_ok=True)
_list = []
for (f, _), t in zip(_g, _parts):
    h = hashlib.sha256(t.encode()).hexdigest()[:10]; _list.append([f, h])
    open(f'{R}/parts/{f}', 'w', encoding='utf-8').write(f'/*{h}*/' + t)
for f in os.listdir(R + '/parts'):
    if f not in dict(_g): os.unlink(f'{R}/parts/{f}')
_a = page.index(_open); _b = page.index('</script>\n', _a) + len('</script>\n')
live = finish((page[:_a] + page[_b:]).replace('__PARTS__', json.dumps(_list, separators=(',', ':')), 1))
open(R + '/index.html', 'w', encoding='utf-8').write(live)
open(R + '/version.txt', 'w').write(stamp + '\n')
# everything in one page: the CrazyGames build below, and dist/whole.html for the tools that read or patch the game
_a = page.index('<script id="partsJs">'); _b = page.index('</script>\n', _a) + len('</script>\n')
page = finish(page[:_a] + page[_b:])
os.makedirs(R + '/dist', exist_ok=True)
open(R + '/dist/whole.html', 'w', encoding='utf-8').write(page)
print('built', len(live), 'chars and', len(_parts), 'parts, version', stamp, '(commit index.html, version.txt and parts/ together)')

# ---- CrazyGames build: dist/crazygames/ (folder) and dist/crazygames.zip (what gets uploaded to the developer portal) ----
# Same game, but: no login (src/solo.js stands in for Supabase, the garden is saved in the player's CrazyGames account or
# this browser), the CrazyGames SDK, fonts bundled, no home-screen app bits. Ads stay off until GARDEN_ADS is true
# (CrazyGames switches them on only after the full launch). dist/ is not committed.
import shutil, zipfile, re
SUPA = '<script src="https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js"></script>'
FONTS = '@font-face{font-family:Silkscreen;src:url(' + _silk + ') format("woff2");font-weight:400;font-display:block}</style>'   # the last line of the self-hosted fonts in page.html
assert SUPA in page and FONTS in page, 'build.py: page.html changed, update the CrazyGames build'
ff = ''
ff += 'body{-webkit-user-select:none;-moz-user-select:none;user-select:none;-webkit-touch-callout:none}input,textarea{-webkit-user-select:text;user-select:text}'
cg = page.replace(FONTS, FONTS + '\n<style>' + ff + '</style>\n<script>window.GARDEN_ADS=false;</script>\n<script src="https://sdk.crazygames.com/crazygames-sdk-v3.js"></script>', 1)
cg = re.sub(r'<link rel="(manifest|apple-touch-icon)"[^>]*>\n', '', cg)
cg = re.sub(r'<link rel="(?:preload|preconnect)" href="https://[^>]*>\n', '', cg)   # nothing from Supabase there
cg = cg.replace(SUPA, '<script>\n' + read(S + '/solo.js') + '\n</script>', 1)
D = R + '/dist/crazygames'
shutil.rmtree(D, ignore_errors=True); os.makedirs(D + '/fonts')
open(D + '/index.html', 'w', encoding='utf-8').write(cg)
shutil.copy(R + '/config.js', D + '/config.js')
shutil.copy(R + '/sentry.min.js', D + '/sentry.min.js')
for f in os.listdir(R + '/fonts'):
    if f.endswith('.woff2') or f.startswith('OFL'): shutil.copy(R + '/fonts/' + f, D + '/fonts/' + f)
with zipfile.ZipFile(R + '/dist/crazygames.zip', 'w', zipfile.ZIP_DEFLATED) as z:
    for base, _, files in os.walk(D):
        for f in files: z.write(os.path.join(base, f), os.path.relpath(os.path.join(base, f), D))
print('crazygames build', round(os.path.getsize(R + '/dist/crazygames.zip') / 1024), 'KB zipped')
