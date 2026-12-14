/* Error monitoring with Sentry (Sisi, 14 Dec 2026; EU region, org sisi-wp, project sisis-garden).
   Only crashes and errors: no names, emails, player ids, chat or Ida lines, no IP (sendDefaultPii off), no replay, no
   tracing. Off on localhost, so tests never send. The SDK is self-hosted (sentry.min.js, made by tools/sentry_bundle.sh)
   and loads after the page. Frames are moved back to src/game/<file> and src/bridge.js (the line map comes from build.py), so a
   Sentry issue points at the right line in the repo. */
(function () {
  var DSN = 'https://789f4afb281a7479870d5e5564c8b93c@o4512600856461312.ingest.de.sentry.io/4512600872452176';
  var h = location.hostname;
  if (!DSN || location.protocol === 'file:' || /^(localhost|127\.|0\.0\.0\.0|\[::1\])/.test(h) || /\.(localhost|test)$/.test(h)) return;
  var MAP = __SRCMAP__;   /* {g:[[file,firstLine],...], gl:offset of game line 1 in game.js, b:first line of bridge in index.html} */
  var early = [], sent = 0;
  function keep(e) { if (early && early.length < 5) early.push(e && (e.error || e.reason) || e); }
  addEventListener('error', keep); addEventListener('unhandledrejection', keep);
  /* anything that could be personal goes before it leaves the browser */
  function clean(s) {
    return s.replace(/[\w.+-]+@[\w-]+\.[\w.-]+/g, '[email]')
      .replace(/[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}/gi, '[id]')
      .replace(/eyJ[\w-]+\.[\w-]+\.[\w-]+/g, '[token]')
      .replace(/(https?:\/\/[^\s?#"']+)[?#][^\s"']*/g, '$1');
  }
  function walk(o, d) {
    if (typeof o === 'string') return clean(o);
    if (!o || typeof o !== 'object' || d > 8) return o;
    for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) o[k] = walk(o[k], d + 1);
    return o;
  }
  function where(f) {
    var n = f.lineno, fn = f.filename || '';
    if (!n) return;
    if (/game\.js$/.test(fn)) {
      var l = n - MAP.gl, at = null;
      for (var i = 0; i < MAP.g.length && MAP.g[i][1] <= l; i++) at = MAP.g[i];
      if (at) { f.filename = 'src/game/' + at[0]; f.lineno = l - at[1] + 1; }
    } else if (MAP.b && n >= MAP.b && (fn.indexOf(location.host) >= 0 || /index\.html$/.test(fn))) {
      f.filename = 'src/bridge.js'; f.lineno = n - MAP.b + 1;
    } else return;
    f.abs_path = 'app:///' + f.filename; f.in_app = true;
  }
  function go() {
    var S = window.Sentry; if (!S || !S.init) return;
    removeEventListener('error', keep); removeEventListener('unhandledrejection', keep);
    S.init({
      dsn: DSN,
      release: 'garden@__V__',
      environment: window.__solo ? 'crazygames' : 'web',
      sendDefaultPii: false,
      maxBreadcrumbs: 30,
      ignoreErrors: [/ResizeObserver loop/, /^Script error\.?$/, /Load failed/, /Failed to fetch/, /NetworkError/, /AbortError/],
      denyUrls: [/^(chrome|moz|safari(-web)?)-extension:/, /^webkit-masked-url:/],
      beforeBreadcrumb: function (b) { return b && b.category === 'console' ? null : walk(b, 0); },
      beforeSend: function (e) {
        if (++sent > 20) return null;   /* one broken page must not use up the month (5,000 on the free plan) */
        delete e.user; delete e.server_name;
        if (e.request) e.request = { url: e.request.url, headers: { 'User-Agent': (e.request.headers || {})['User-Agent'] } };
        try { (e.exception && e.exception.values || []).forEach(function (v) { (v.stacktrace && v.stacktrace.frames || []).forEach(where); }); } catch (x) {}
        return walk(e, 0);
      }
    });
    try { S.setTag('screen', matchMedia('(pointer:coarse)').matches ? 'touch' : 'mouse'); } catch (x) {}
    var q = early; early = null;
    q.forEach(function (x) { try { S.captureException(x); } catch (y) {} });
  }
  function load() {
    var s = document.createElement('script'); s.src = 'sentry.min.js?v=__V__'; s.async = true; s.onload = go;
    document.head.appendChild(s);
  }
  if (document.readyState === 'complete') load(); else addEventListener('load', load);
})();
