"""Serve the built game against a fake Supabase, logged in automatically, for the browser tests.
usage: python3 test/serve.py [port]   (default 8766)  ->  http://127.0.0.1:8766/?u=<any user id>
Every page load starts from test/fixture.json (Sisi's sample garden, André's garden), with times moved to 'now'."""
import json, os, sys, shutil, http.server, socketserver, functools
R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); T = R + '/test'; OUT = '/tmp/garden-test'
os.makedirs(OUT, exist_ok=True)
fixture = json.load(open(T + '/fixture.json'))
page = open(R + '/index.html').read().replace('https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2/dist/umd/supabase.js', 'supabase.js')
boot = ("<script>(function(){var u=new URLSearchParams(location.search).get('u')||'uid-x';"
        "window.__session=u==='out'?null:{user:{id:u,email:u+'@x'}};var s=" + json.dumps(fixture) + ",d=Date.now()-s._now;delete s._now;"
        "(function fix(o){if(o&&typeof o==='object')for(var k in o){if((k==='t'||k==='saved')&&typeof o[k]==='number'&&o[k]>1e12)o[k]+=d;else fix(o[k]);}})(s);"
        "window.__store=s;})();</script>")
open(OUT + '/index.html', 'w').write(page.replace('<head>', '<head>' + boot, 1))
open(OUT + '/supabase.js', 'w').write(open(T + '/mock-supabase.js').read())
open(OUT + '/config.js', 'w').write("window.GARDEN_CONFIG={url:'https://x.supabase.co',key:'k'};")
import shutil as _sh; _sh.rmtree(OUT + '/fonts', ignore_errors=True); _sh.copytree(R + '/fonts', OUT + '/fonts')   # the game loads its pixel fonts from its own site
_sh.rmtree(OUT + '/parts', ignore_errors=True); _sh.copytree(R + '/parts', OUT + '/parts')   # the game's files, see build.py
for f in os.listdir(R):   # the garden behind the sign-in card
    if f == 'book.png' or f.startswith('gate-') and f.endswith('.png'): shutil.copy(R + '/' + f, OUT + '/' + f)
shutil.rmtree(OUT + '/invite', ignore_errors=True); shutil.copytree(R + '/invite', OUT + '/invite')   # the invitation's page and pictures
# the CrazyGames build (python3 build.py writes dist/crazygames/) at /cg/; journeys put a stand-in portal SDK in front of it
import shutil
if os.path.isdir(R + '/dist/crazygames'):
    shutil.rmtree(OUT + '/cg', ignore_errors=True); shutil.copytree(R + '/dist/crazygames', OUT + '/cg')
    open(OUT + '/cg/config.js', 'w').write("window.GARDEN_CONFIG={url:'https://x.supabase.co',key:'k'};")
port = next((int(a) for a in sys.argv[1:] if a.isdigit()), 8766)
if '--write-only' in sys.argv: sys.exit(print('written', OUT))
H = functools.partial(http.server.SimpleHTTPRequestHandler, directory=OUT)
H.log_message = lambda *a: None
# several files at once: the game comes in parts
socketserver.ThreadingTCPServer.allow_reuse_address = True; socketserver.ThreadingTCPServer.daemon_threads = True
print(f'serving http://127.0.0.1:{port}/'); socketserver.ThreadingTCPServer(('127.0.0.1', port), H).serve_forever()
