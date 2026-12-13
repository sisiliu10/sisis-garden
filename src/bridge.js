/* Sisi's Garden web app: login + Supabase bridge.
   Gives the game the same small interface it had inside Claude (db, user, room). */
(()=>{
  const CFG = window.GARDEN_CONFIG || {};
  const $ = id => document.getElementById(id);
  const GATE_HI = 'Enter your email and we\u2019ll send you a code.';
  const gate = $('gate'), gMsg = $('gMsg'), gForm = $('gForm'), gEmail = $('gEmail'), gBtn = $('gBtn');
  let counted = false; const sbRef = () => window.__gardenSb;
  // the portal build (CrazyGames): no login, no home-screen app, no update check; the portal ships new versions itself
  const SOLO = !!window.__solo;
  // the garden behind the sign-in card (Team, 6 Dec 2026): a new visitor sees what they sign up for, not a blue box.
  // gate-*.png are rendered from the real game (tools/gate_bg.py), one image pixel per game pixel; here every image
  // pixel becomes exactly k x k screen pixels (k whole, the smallest that covers the screen). Phones: the tall picture,
  // centred. Wider screens: the wide one, and where there is room the card moves to the left and the whole garden
  // (GATE_GX: its left edge in the picture, 240 game pixels wide) sits to its right, so the card hides nothing (Vera).
  const GATE_GX = 247, GATE_GW = 240, GATE_TC = 124;
  // phones (the tall picture): on since 8 Dec 2026 (Vera: "ship" once the girl got room below the card)
  const GATE_TALL = true; window.__gateTall = GATE_TALL;
  let gArt = null;
  // one picture from the very top: while the sign-in card shows, the page reaches under the status bar (viewport-fit=cover),
  // so the garden runs on behind it with no strip of another colour (Sisi, 10 Dec 2026: "gar kein Streifen,
  // zusammenhängend"). The game itself keeps its edges, so this is switched off again when you go in.
  function gateCover(on) {
    const m = document.querySelector('meta[name="viewport"]'); if (!m) return;
    const base = m.getAttribute('content').replace(/,\s*viewport-fit=cover/, ''), want = on ? base + ', viewport-fit=cover' : base;
    if (m.getAttribute('content') !== want) m.setAttribute('content', want);
  }
  function gateArt() {
    if (SOLO) return;
    gateCover(true);
    if (!gArt) {
      const cv = document.createElement('canvas'); cv.id = 'gBg'; cv.setAttribute('aria-hidden', 'true'); gate.prepend(cv);
      gArt = { cv, img: {}, k: '' };
      addEventListener('resize', () => { if (!gate.hidden) gateArt(); });
      if (window.visualViewport) visualViewport.addEventListener('resize', () => { if (!gate.hidden) gateArt(); });
    }
    // the picture covers the tallest the screen gets: drawn while the keyboard was up (the code field takes focus) it stopped
    // halfway and the card's dark backdrop showed under it on iPhones (Sisi, 10 Dec 2026: André's screenshot)
    const vw = innerWidth, vh = Math.max(innerHeight, document.documentElement.clientHeight || 0, matchMedia('(pointer: coarse)').matches && screen.height > screen.width ? screen.height : 0), wide = vw > vh, src = 'gate-' + (wide ? 'wide' : 'tall') + '.png';
    if (!wide && !GATE_TALL) { if (gArt.cv.classList.contains('on')) { gArt.cv.classList.remove('on'); gArt.k = ''; } gate.classList.remove('side'); return; }
    let im = gArt.img[src];
    if (!im) { im = gArt.img[src] = new Image(); im.onload = () => { gArt.k = ''; if (!gate.hidden) gateArt(); }; im.src = src; }
    if (!im.complete || !im.naturalWidth) return;
    const dpr = devicePixelRatio || 1, Wd = Math.round(vw * dpr), Hd = Math.round(vh * dpr), iw = im.naturalWidth, ih = im.naturalHeight;
    const k = Math.max(1, Math.ceil(Math.max(Wd / iw, Hd / ih))), dw = iw * k, dh = ih * k;
    // phones: the garden's things span x 15..233 of the tall picture: centre on them, not on the picture, so the carrot sign
    // and the slide stay whole; and show its bottom, so the pond is whole and the sunflower sits above the card (Vera)
    const fit = (v, lo) => Math.max(lo, Math.min(0, v));
    let x0 = wide ? Math.floor((Wd - dw) / 2) : fit(Math.round(Wd / 2 - GATE_TC * k), Wd - dw), side = false;
    const y0 = wide ? Math.floor((Hd - dh) / 2) : Hd - dh;
    if (wide) {
      const pad = Math.round(Math.max(16, vw * .08)), card = gate.querySelector('.gcard');
      const gl = Math.round((pad + (card ? card.offsetWidth : 360) + 24) * dpr), sx = gl - GATE_GX * k;
      if (sx <= 0 && sx + dw >= Wd && gl + GATE_GW * k <= Wd) { x0 = sx; side = true; gate.style.setProperty('--gpad', pad + 'px'); }
    }
    gate.classList.toggle('side', side);
    const key = src + Wd + 'x' + Hd + ':' + x0 + ':' + y0;
    if (gArt.k === key) return; gArt.k = key;
    const cv = gArt.cv;
    cv.width = Wd; cv.height = Hd; cv.style.width = vw + 'px'; cv.style.height = vh + 'px';
    const x = cv.getContext('2d'); x.imageSmoothingEnabled = false;
    x.drawImage(im, x0, y0, dw, dh);
    cv.classList.add('on');
    // the strip under the status bar and around Safari's toolbar takes the picture's colour at its top and bottom edge,
    // as in the game (Sisi, 10 Dec 2026: "oben ist ein hellblauer Streifen": it was the game's sky colour)
    try {
      const hex = d => '#' + [d[0], d[1], d[2]].map(v => v.toString(16).padStart(2, '0')).join('');
      const top = hex(x.getImageData(0, 0, 1, 1).data), bot = hex(x.getImageData(0, Math.min(Hd, Math.round(innerHeight * dpr)) - 1, 1, 1).data);
      const tm = document.querySelector('meta[name="theme-color"]'); if (tm) tm.setAttribute('content', top);
      document.documentElement.style.background = 'linear-gradient(' + top + ' 50%,' + bot + ' 50%)'; document.body.style.background = 'transparent';
    } catch (e) {}
    gArt.alp = alpPrep(im, src); gArt.at = { x: x0, y: y0, k };
    alpStart();
  }
  /* ---------- the alpaca hops for joy now and then: someone came to visit (Sisi, 10 Dec 2026) ----------
     Cut out of the picture once: a copy without it (its pixels become the lawn's colour; its shadow is lawn-green and
     stays on the ground) and the alpaca alone. A hop redraws only its little box: the ground, then the alpaca a few
     picture pixels higher. Whole picture pixels only, so it stays as sharp as the rest. */
  const ALP_BOX = { 'gate-tall.png': [142, 450, 24, 31], 'gate-wide.png': [402, 183, 25, 32] };   // x, y, w, h in the picture (tools/gate_bg.py puts it on open lawn: check after a new render)
  const ALP_UP = 9;   // room above it for the highest hop
  function alpPrep(im, src) {
    const b = ALP_BOX[src]; if (!b) return null;
    gArt.alpC = gArt.alpC || {}; if (gArt.alpC[src]) return gArt.alpC[src];
    const [bx, by, bw, bh] = b, H = bh + ALP_UP;
    const mk = () => { const c = document.createElement('canvas'); c.width = bw; c.height = H; return c; };
    const base = mk(), spr = mk(), bc = base.getContext('2d'), sc = spr.getContext('2d');
    bc.drawImage(im, bx, by - ALP_UP, bw, H, 0, 0, bw, H);
    let d; try { d = bc.getImageData(0, 0, bw, H); } catch (e) { return null; }
    const sd = sc.createImageData(bw, H), seen = {};
    // behind it: the lawn's own plain colour (the most common green around it), so no tuft gets smeared sideways
    for (let o = 0; o < d.data.length; o += 4) { const r = d.data[o], g = d.data[o + 1], bl = d.data[o + 2]; if (g > r + 15 && g > bl + 15) { const c = r + ',' + g + ',' + bl; seen[c] = (seen[c] || 0) + 1; } }
    const lawn = (Object.entries(seen).sort((p, q) => q[1] - p[1])[0] || ['129,194,107'])[0].split(',').map(Number);
    for (let j = ALP_UP; j < H; j++) for (let i = 0; i < bw; i++) {
      const o = (j * bw + i) * 4, r = d.data[o], g = d.data[o + 1], bl = d.data[o + 2];
      if (g > r + 15 && g > bl + 15) continue;   // lawn and its shadow stay on the ground
      sd.data.set([r, g, bl, 255], o); d.data.set([...lawn, 255], o);
    }
    bc.putImageData(d, 0, 0); sc.putImageData(sd, 0, 0);
    return gArt.alpC[src] = { base, spr, bx, by: by - ALP_UP, bw, H };
  }
  function alpDraw(up) {
    const a = gArt && gArt.alp, at = gArt && gArt.at; if (!a || !at) return;
    const x = gArt.cv.getContext('2d'); x.imageSmoothingEnabled = false;
    const dx = at.x + a.bx * at.k, dy = at.y + a.by * at.k, w = a.bw * at.k, h = a.H * at.k;
    x.drawImage(a.base, dx, dy, w, h); x.drawImage(a.spr, dx, dy - up * at.k, w, h);
  }
  const ALP_HOP = [1, 3, 5, 6, 6, 5, 3, 1, 0];   // picture pixels up, one step every 45 ms
  let alpT = 0;
  function alpStart() {
    clearTimeout(alpT);
    if (gate.hidden || !gArt.alp || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    alpT = setTimeout(() => alpHop(Math.random() < .35 ? 2 : 1), 1400 + Math.random() * 3200);
  }
  function alpHop(n) {
    if (gate.hidden || !gArt.alp) return;
    let i = 0;
    const step = () => {
      if (gate.hidden) return;
      alpDraw(ALP_HOP[i]); i++;
      if (i < ALP_HOP.length) alpT = setTimeout(step, 45);
      else if (n > 1) alpT = setTimeout(() => alpHop(n - 1), 90);
      else alpStart();
    };
    step();
  }
  window.__alpHop = up => { if (up != null) { clearTimeout(alpT); alpDraw(up); } else alpHop(1); return !!(gArt && gArt.alp); };   // tests: one hop, or hold it at a height
  const showGate = (msg, form) => { gate.hidden = false; gateArt(); if (form) gate.querySelector('.gcard').classList.remove('code'); gMsg.textContent = msg || ''; gMsg.classList.toggle('one', msg === GATE_HI); msgFit(); gForm.hidden = !form; const gc = $('gCode'); if (gc) gc.hidden = true; const ga = $('gAlt'); if (ga) ga.hidden = !form || !altOn; if (form) showCount(); };
  let altOn = false; // true once Google or Apple sign-in is switched on in Supabase
  // the blue banner: exactly two lines, one sentence each (Sisi, 10 Dec 2026: three lines on her iPhone, "don't like").
  // Each line never wraps; when the longer one doesn't fit the card, the letters move closer, then the type gets a pixel
  // smaller (whole pixels: the pixel font stays sharp).
  const gLine = (...parts) => { const d = document.createElement('span'); d.className = 'gl'; d.append(...parts); return d; };
  function countFit() {
    const el = $('gCount'); if (!el || el.hidden) return;
    const fits = () => [...el.querySelectorAll('.gl')].every(l => l.scrollWidth <= el.clientWidth - 16);
    for (const [ls, fs] of [['.5px', 12], ['0px', 12], ['0px', 11], ['0px', 10], ['0px', 9]]) { el.style.letterSpacing = ls; el.style.fontSize = fs + 'px'; if (fits()) break; }
  }
  // the line above the email field: one line (Sisi, 10 Dec 2026); on a narrow card the type gets a whole pixel smaller
  function msgFit() {
    gMsg.style.fontSize = ''; if (!gMsg.classList.contains('one') || gate.hidden) return;
    for (let fs = 16; fs >= 11; fs--) { gMsg.style.fontSize = fs + 'px'; if (gMsg.scrollWidth <= gMsg.clientWidth) break; }
  }
  addEventListener('resize', () => { try { countFit(); msgFit(); } catch (e) {} });
  // "Join 12 gardeners …" on the sign-up screen, with the real number of gardens
  async function showCount() {
    if (counted || !sbRef()) return; counted = true;
    try {
      const { data, error } = await sbRef().rpc('garden_count'); const n = Number(data);
      if (error || !Number.isFinite(n)) return;
      const el = $('gCount'); el.textContent = '';
      // Sisi (6 Dec 2026): playful, not a habit tracker any more
      if (n < 20) { el.append(gLine('Be one of the ', Object.assign(document.createElement('b'), { textContent: 'first gardeners' }), '.'), gLine('Your alpaca is already waiting.')); el.hidden = false; countFit(); return; }
      el.append(gLine('Join ', Object.assign(document.createElement('b'), { textContent: n.toLocaleString('en-US') + (n === 1 ? ' gardener' : ' gardeners') }), '.'), gLine('Your alpaca is already waiting.'));
      el.hidden = false; countFit();
    } catch (e) {}
  }

  // an invite link (?g=<garden id>) must survive the login round trip through the email
  try { const gi = new URLSearchParams(location.search).get('g'); if (gi && /^[\w-]{6,64}$/.test(gi)) localStorage.setItem('garden-invite', gi); } catch (e) {}
  // installable on the phone's home screen
  if (!SOLO && 'serviceWorker' in navigator && location.protocol === 'https:') navigator.serviceWorker.register('sw.js').catch(() => {});

  /* ---------- always the newest version, without hard reloads ---------- */
  const BUILD = '__BUILD__';
  const goNew = v => location.replace(location.pathname + '?v=' + encodeURIComponent(v) + location.hash);
  let updChip = null;
  async function checkVersion(auto) {
    try {
      const r = await fetch('version.txt?t=' + Date.now(), { cache: 'no-store' }); if (!r.ok) return;
      const v = (await r.text()).trim(); if (!v || v === BUILD) return;
      // already reloaded for this version: the page itself is just not there yet, don't nag
      if (new URLSearchParams(location.search).get('v') === v) return;
      let done = null; try { done = sessionStorage.getItem('upd'); } catch (e) {}
      if (auto && done !== v) { try { sessionStorage.setItem('upd', v); } catch (e) {} goNew(v); return; }
      if (!updChip) { updChip = document.createElement('button'); updChip.type = 'button'; updChip.className = 'btn dark';
        updChip.style.cssText = 'position:fixed;left:50%;top:58px;transform:translateX(-50%);z-index:60;white-space:nowrap';
        updChip.textContent = 'New version, tap to update'; document.body.appendChild(updChip); }
      updChip.onclick = () => goNew(v);
    } catch (e) {}
  }
  if (!SOLO) {
    if (!/access_token|error_description/.test(location.hash)) checkVersion(true);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) checkVersion(false); });
    setInterval(() => { if (!document.hidden) checkVersion(false); }, 180000);
  }

  if (!window.supabase || !CFG.url || !CFG.key || /YOUR_/.test(CFG.url + CFG.key)) {
    showGate('Setup missing: add the Supabase URL and key in config.js.', false); return;
  }
  const sb = window.supabase.createClient(CFG.url, CFG.key, {
    auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: true, flowType: 'implicit' },
    realtime: { params: { eventsPerSecond: 40 } },
  });
  window.__gardenSb = sb;
  window.__sb = sb;

  let uid = null, ownerId = '', isOwner = false, launched = false;

  /* ---------- db ---------- */
  const err = (e) => ({ code: 'invalid_argument', message: (e && e.message) || String(e) });
  async function getDoc(path) {
    const { data, error } = await sb.from('docs').select('data').eq('path', path).maybeSingle();
    if (error) throw err(error);
    return data ? { exists: true, data: () => data.data } : { exists: false, data: () => undefined };
  }
  async function setDoc(path, obj) {
    const { error } = await sb.from('docs').upsert({ path, owner: uid, data: obj, updated_at: new Date().toISOString() });
    if (error) throw err(error);
    if (path === 'gardens/' + uid) docSaved();
  }
  // only the "saved" stamp of a document (a few bytes): the game checks it before writing, so an old copy never
  // replaces a newer one saved on another device (null: no such document yet)
  async function savedAt(path) {
    const { data, error } = await sb.from('docs').select('s:data->saved').eq('path', path).maybeSingle();
    if (error) throw err(error);
    if (!data) return null;
    const v = data.s !== undefined ? data.s : (data.data && data.data.saved);
    return typeof v === 'number' ? v : (v == null ? null : Number(v));
  }
  // write only if the server still has the stamp `expect` (or none expected): checked and written in one step inside the
  // database (function save_doc_if, see docs/LOG.md 1 Dec 2026), so two devices saving at the same moment cannot
  // overwrite each other. Returns {ok:true}, {ok:false, saved} when someone else saved first, or null when the
  // function is not in the database (then the game checks with savedAt and writes with set, as before).
  let casMissing = false;
  async function setIf(path, obj, expect) {
    if (casMissing) return null;
    const { data, error } = await sb.rpc('save_doc_if', { p_path: path, p_data: obj, p_expect: typeof expect === 'number' ? expect : null });
    // any trouble with the function (missing, or an error inside it): never stop saving because of it, fall back to
    // the check-then-write way for the rest of this visit
    if (error) { casMissing = true; try { console.warn('save_doc_if:', error.message || error); } catch (e) {} return null; }
    if (!data || typeof data !== 'object') { casMissing = true; return null; }
    if (data.ok && path === 'gardens/' + uid) docSaved();
    return { ok: !!data.ok, saved: typeof data.saved === 'number' ? data.saved : Number(data.saved) || null };
  }
  const doc = path => ({ get: () => getDoc(path), set: o => setDoc(path, o), savedAt: () => savedAt(path), setIf: (o, expect) => setIf(path, o, expect) });
  const db = {
    doc,
    // no collection listener any more: it reloaded the whole gardens table for every player on every save (see window.__gardens)
  };

  /* ---------- live (Supabase Realtime) ----------
     Built to stay small with many players:
     - a lobby channel only says who is online and where (changes when someone comes, goes or changes place),
     - every place has its own room channel, so you only get the people you can actually see,
     - walking goes out as small broadcasts, about 8 a second and only while you move (the others replay it smoothly
       a moment behind, see 05-live.js); standing still sends nothing,
     - the presence state (name, look, games…) is only sent again when it changes, at most once a second. */
  const peerKey = Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
  const sessT = Date.now();
  // fields that change while walking: these go out as light partial broadcasts, everything else is "slow"
  const FAST = new Set(['x', 'y', 'vx', 'vy', 'm', 'r', 'b', 'sw', 'w', 'ap', 'sg', 'sl', 'al', 'ty', 'fi', 'arc']);
  // walking (dead reckoning): position + velocity go out when the velocity changes (turn, speed), when you start or stop,
  // and about once a second on a straight path to correct small drift. Discrete things (swimming, typing…) at once.
  const STEP = new Set(['m', 'r', 'b', 'sw', 'w', 'sl', 'al', 'ty']), SLOWISH = new Set(['ap', 'fi', 'sg']);
  const MOVE_MS = 100, KEEP_MS = 1000, SLOWISH_MS = 300, TRACK_MS = 1000, LOBBY_MS = 2000;
  let sentV = [0, 0], lastMoveCast = 0;
  let mine = {}, snap = [], connFns = [], connected = false;
  let lob = null, lobOk = false, lobRetry = null, lobSent = '', lobT = 0, lobTimer = null;
  let rm = null, rmName = null, rmOk = false, rmRetry = null;
  let lastCast = 0, castTimer = null, castFull = false, slowSig = '', lastTrack = 0, trackTimer = null, joinTimer = null;
  const pingFns = [], docFns = [], invFns = [];
  const INV_PLACE = /^(arc|isle|g:[\w-]{1,64}(:(cafe|forest))?)$/;   // where an invite can lead: the arcade, the island, a garden (its café or forest)
  let docTimer = null;
  // my public garden was saved: the visitors in my garden reload just that one doc (a few saves in a row = one note)
  function docSaved() { clearTimeout(docTimer); docTimer = setTimeout(() => { if (rm && rmOk) { try { rm.send({ type: 'broadcast', event: 'doc', payload: { id: uid } }); } catch (e) {} } }, 600); }
  const live = {}; // per peer: newest broadcast state {at, p (merged, complete when known), h (path history), u}
  // A full place opens another room (like game servers): at most ROOM_CAP people see each other at once.
  // Friends (and the host of the garden I visit) go into the same room when there is space.
  const ROOM_CAP = 25;
  const baseTopic = g => g ? 'live:' + String(g).slice(0, 60) : null;
  function roomTopic(g) {
    const base = baseTopic(g); if (!base) return null;
    if (rmName && rmName.split('#')[0] === base) return rmName; // already in a room of this place: stay
    const ls = lob ? lob.presenceState() : {}, cnt = {}, fr = {}, mates = (window.__liveFriends && window.__liveFriends()) || null;
    for (const k in ls) { const m = lastMeta(ls, k); if (!m || k === peerKey || m.u === uid || !m.r || m.r.split('#')[0] !== base) continue;
      cnt[m.r] = (cnt[m.r] || 0) + 1; if (mates && mates.has(m.u)) fr[m.r] = (fr[m.r] || 0) + 1; }
    const open = Object.keys(cnt).filter(t => cnt[t] < ROOM_CAP);
    const withFriends = open.filter(t => fr[t]).sort((a, b) => fr[b] - fr[a]);
    if (withFriends.length) return withFriends[0];
    if (open.length) return open.sort((a, b) => cnt[b] - cnt[a])[0]; // fill rooms up instead of spreading people thin
    if (!cnt[base]) return base;
    for (let i = 2; i < 999; i++) if (!cnt[base + '#' + i]) return base + '#' + i;
    return base;
  }
  const lastMeta = (st, k) => { const a = st && st[k]; return a && a.length ? a[a.length - 1] : null; };

  // One avatar per person: my own other tabs or an old session of mine are never shown,
  // and of somebody else's sessions only the newest counts (a reload leaves a stale one behind for a moment).
  function rebuild() {
    const rs = rm ? rm.presenceState() : {}, ls = lob ? lob.presenceState() : {}, best = {}, now = Date.now();
    const consider = (k, m, full) => {
      if (!m || k === peerKey) return; const u = m.u || k; if (u === uid) return;
      const b = best[u]; if (!b || (full && !b.full) || (full === b.full && (m.s || 0) > (b.m.s || 0))) best[u] = { k, m, full };
    };
    for (const k in rs) consider(k, lastMeta(rs, k), true);
    // somebody whose walking already arrived but who is not in the room's presence list yet (it lags behind): show them now
    for (const k in live) { const lv = live[k]; if (rs[k] || !lv.u || now - lv.at > 10000 || !lv.p || lv.p.g !== mine.g) continue;
      consider(k, { u: lv.u, s: lv.at, at: 0, p: {} }, true); }
    for (const k in ls) consider(k, lastMeta(ls, k), false);
    const out = [Object.freeze({ peer: peerKey, by: uid, isMe: true, sameTab: true, kind: 'viewer', guest: false, presence: Object.freeze(Object.assign({}, mine)), updatedAt: now })];
    for (const u in best) { const { k, m, full } = best[u]; let p;
      if (full) { const lv = live[k]; p = lv && lv.at > (m.at || 0) ? Object.assign({}, m.p || {}, lv.p, { _t: lv.at, _h: lv.h }) : Object.assign({}, m.p || {}, m.at ? { _t: m.at } : {}); }
      else p = { u: m.u || null, g: m.g || null, arc: m.arc || null }; // elsewhere in the game: only where they are
      out.push(Object.freeze({ peer: k, by: m.u || null, isMe: false, sameTab: false, kind: 'viewer', guest: false, presence: Object.freeze(p), updatedAt: now })); }
    for (const k in live) if (!rs[k] && now - live[k].at > 10000) delete live[k];
    snap = Object.freeze(out);
  }
  function setConn() { const c = rmName ? rmOk : lobOk; if (c === connected) return; connected = c; connFns.forEach(f => { try { f(c); } catch (e) {} }); }

  // ---- lobby: who is online, and where ----
  function lobbyMeta() { return { u: uid, s: sessT, g: mine.g || null, r: rmName || null, arc: mine.arc || null }; }
  function lobbySoon(now) {
    clearTimeout(lobTimer); lobTimer = null;
    if (!lob || !lobOk) return;
    const m = lobbyMeta(), sig = JSON.stringify([m.g, m.r, m.arc && [m.arc.g, m.arc.o, m.arc.o ? m.arc.s : 0]]); // the score itself only when the round is over if (sig === lobSent) return;
    const wait = now ? 0 : Math.max(0, LOBBY_MS - (performance.now() - lobT));
    if (wait > 0) { lobTimer = setTimeout(() => lobbySoon(true), wait); return; }
    lobSent = sig; lobT = performance.now(); const c = lob;
    lob.track(m).then(r => { if (r !== 'ok' && lob === c) { lobSent = ''; clearTimeout(lobRetry); lobRetry = setTimeout(connectLobby, 1500); } }).catch(() => {});
  }
  function connectLobby() {
    clearTimeout(lobRetry);
    if (lob) { try { sb.removeChannel(lob); } catch (e) {} lob = null; }
    lobOk = false; lobSent = ''; setConn();
    const c = sb.channel('garden-lobby', { config: { presence: { key: peerKey }, broadcast: { self: false, ack: false } } }); lob = c;
    c.on('presence', { event: 'sync' }, () => { if (lob === c) rebuild(); })
     .on('broadcast', { event: 'ping' }, ({ payload: q }) => { if (lob === c && q && q.to === uid && q.from && q.from !== uid) pingFns.forEach(f => { try { f(q.from); } catch (e) {} }); })
     // an invite from a friend to come where they are (Sisi, 10 Dec 2026); the game checks they are a friend and not blocked
     .on('broadcast', { event: 'inv' }, ({ payload: q }) => { if (lob === c && q && q.to === uid && okId(q.from) && q.from !== uid && INV_PLACE.test(String(q.place || ''))) invFns.forEach(f => { try { f(q.from, q.place); } catch (e) {} }); })
     .subscribe(status => {
       if (lob !== c) return;
       if (status === 'SUBSCRIBED') { lobOk = true; setConn(); lobbySoon(true); rebuild(); }
       else if (status === 'CLOSED' || status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') { lobOk = false; setConn(); rebuild(); clearTimeout(lobRetry); lobRetry = setTimeout(connectLobby, 2500 + Math.random() * 2000); }
     });
  }

  // ---- room: the people at my place ----
  function track(now) {
    clearTimeout(trackTimer); trackTimer = null;
    if (!rm || !rmOk) return;
    const wait = now ? 0 : Math.max(0, TRACK_MS - (performance.now() - lastTrack));
    if (wait > 0) { trackTimer = setTimeout(() => track(true), wait); return; }
    lastTrack = performance.now(); const c = rm;
    // if the server did not take it, the line is dead even if the browser still thinks it is open: rejoin
    rm.track({ u: uid, s: sessT, at: Date.now(), p: JSON.parse(JSON.stringify(mine)) })
      .then(r => { if (r !== 'ok' && rm === c) { clearTimeout(rmRetry); rmRetry = setTimeout(() => joinRoom(true), 800); } })
      .catch(() => { if (rm === c) { clearTimeout(rmRetry); rmRetry = setTimeout(() => joinRoom(true), 800); } });
  }
  function cast(full) {
    clearTimeout(castTimer); castTimer = null;
    if (!rm || !rmOk) return;
    full = full || castFull; castFull = false; lastCast = performance.now();
    let p;
    if (full) p = JSON.parse(JSON.stringify(mine));
    else { p = { g: mine.g, s: mine.s }; FAST.forEach(k => { if (k in mine) p[k] = mine[k]; }); }
    sentV = [mine.vx || 0, mine.vy || 0]; lastMoveCast = performance.now();
    try { rm.send({ type: 'broadcast', event: 'p', payload: { k: peerKey, u: uid, at: Date.now(), f: full ? 1 : 0, p } }); } catch (e) {}
  }
  function castSoon(full, gap) {
    if (full) castFull = true;
    const wait = Math.max(0, gap - (performance.now() - lastCast));
    if (castTimer) return; // already planned: the newest state goes out then
    castTimer = setTimeout(() => cast(false), wait);
  }
  // did my walking change enough that the others' prediction would go wrong?
  function velChanged() {
    const vx = mine.vx || 0, vy = mine.vy || 0, [ax, ay] = sentV, s1 = Math.hypot(vx, vy), s0 = Math.hypot(ax, ay);
    if ((s1 < 2) !== (s0 < 2)) return true;
    if (s1 < 2) return false;
    if (Math.abs(s1 - s0) > Math.max(6, s0 * .15)) return true;
    const cos = (vx * ax + vy * ay) / (s1 * s0); return cos < Math.cos(10 * Math.PI / 180);
  }
  function joinRoom(force) {
    const base = baseTopic(mine.g), keep = !!(rmName && base && rmName.split('#')[0] === base);
    if (!keep) rmName = null;
    const name = keep ? rmName : roomTopic(mine.g);
    if (!force && keep && rm) return;
    clearTimeout(rmRetry); clearTimeout(trackTimer); trackTimer = null; clearTimeout(castTimer); castTimer = null;
    if (rm) { const old = rm; rm = null; try { old.untrack(); } catch (e) {} try { sb.removeChannel(old); } catch (e) {} }
    for (const k in live) delete live[k];
    rmOk = false; rmName = name; lobbySoon();
    if (!name) { setConn(); rebuild(); return; }
    setConn();
    const c = sb.channel(name, { config: { presence: { key: peerKey }, broadcast: { self: false, ack: false } } }); rm = c;
    c.on('presence', { event: 'sync' }, () => { if (rm === c) rebuild(); })
     .on('presence', { event: 'join' }, (e) => { const key = e && e.key; if (rm !== c || !key || key === peerKey) return;
        // someone new is here: tell them right away where I am and what I look like (newcomers arriving together share one message)
        if (!joinTimer) joinTimer = setTimeout(() => { joinTimer = null; cast(true); }, 150); rebuild(); })
     .on('presence', { event: 'leave' }, (e) => { const key = e && e.key; if (rm === c && key && key !== peerKey) { const st = c.presenceState() || {}; if (!st[key]) { delete live[key]; rebuild(); } } })
     .on('broadcast', { event: 'doc' }, ({ payload: q }) => { if (rm === c && q && q.id && q.id !== uid) docFns.forEach(f => { try { f(q.id); } catch (e) {} }); })
     .on('broadcast', { event: 'p' }, ({ payload: q }) => {
        if (rm !== c || !q || !q.k || q.k === peerKey || q.u === uid || !q.p || typeof q.at !== 'number') return;
        const prev = live[q.k]; if (prev && prev.at >= q.at) return;
        // a partial update (just the walking) goes on top of the newest complete state I know of this person
        const meta = lastMeta(c.presenceState(), q.k);
        const base = q.f ? {} : (prev && (!meta || prev.at >= (meta.at || 0)) ? prev.p : (meta && meta.p) || (prev && prev.p) || {});
        const p = Object.assign({}, base, q.p);
        // a new place starts a new path: never replay the walk from the cottage in the garden
        const h = (prev && prev.p && prev.p.s === p.s && prev.h) || [];
        if (typeof p.x === 'number' && typeof p.y === 'number') { h.push([q.at, p.x, p.y]); if (h.length > 30) h.shift(); }
        const fresh = !prev && !meta;
        live[q.k] = { at: q.at, p, h, u: q.u || null }; rebuild();
        if (fresh && !joinTimer) joinTimer = setTimeout(() => { joinTimer = null; cast(true); }, 150);
      })
     .subscribe(status => {
        if (rm !== c) return;
        if (status === 'SUBSCRIBED') { rmOk = true; setConn(); track(true); cast(true); rebuild(); }
        else if (status === 'CLOSED' || status === 'CHANNEL_ERROR' || status === 'TIMED_OUT') {
          rmOk = false; setConn(); rebuild(); clearTimeout(rmRetry); rmRetry = setTimeout(() => joinRoom(true), 2500 + Math.random() * 2000);
        }
      });
  }
  function connectAll() { connectLobby(); joinRoom(true); }
  // a tab in the background loses its live line without noticing (browsers slow its timers down);
  // coming back after a while always rejoins fresh, so friends see you again right away, no reload needed
  let hiddenAt = 0;
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); return; }
    if (!connected || Date.now() - hiddenAt > 15000) connectAll();
  });
  addEventListener('pageshow', e => { if (e.persisted) connectAll(); });
  // repair a channel that dropped out (no heartbeat needed: presence stays until the connection closes)
  setInterval(() => {
    if (document.hidden || !uid) return;
    const bad = c => !c || c.state === 'closed' || c.state === 'errored';
    if (bad(lob)) connectLobby();
    if (rmName && bad(rm)) joinRoom(true);
  }, 5000);
  // leaving the page: take my avatar out right away instead of waiting for the server to notice
  addEventListener('pagehide', () => { try { if (rm) { rm.untrack(); sb.removeChannel(rm); } if (lob) { lob.untrack(); sb.removeChannel(lob); } } catch (e) {} });
  addEventListener('online', () => { if (!connected) connectAll(); });
  const same = (a, b) => a === b || JSON.stringify(a) === JSON.stringify(b);
  const room = {
    peers: () => snap,
    presence: async patch => {
      let changed = false, gone = false, step = false, slowish = false;
      for (const k in patch) { const v = patch[k];
        if (v === null || v === undefined) { if (k in mine) { delete mine[k]; changed = gone = true; } continue; }
        if (same(mine[k], v)) continue;
        if (STEP.has(k)) step = true; else if (SLOWISH.has(k)) slowish = true;
        mine[k] = v; changed = true; }
      if (!changed) return;
      if (baseTopic(mine.g) !== (rmName && rmName.split('#')[0])) { joinRoom(); lobbySoon(); rebuild(); return; }
      const ss = JSON.stringify(Object.keys(mine).filter(k => !FAST.has(k)).sort().map(k => [k, mine[k]]));
      const slow = ss !== slowSig || gone; slowSig = ss;
      // game moves (quiz, party games, a chat line) go out at once; walking only when it changes (see velChanged)
      if (slow) { castSoon(true, 50); track(); lobbySoon(); }
      else {
        const moving = Math.hypot(mine.vx || 0, mine.vy || 0) >= 2;
        if (step || velChanged()) castSoon(false, MOVE_MS);
        else if (moving && performance.now() - lastMoveCast > KEEP_MS) castSoon(false, MOVE_MS);
        else if (slowish) castSoon(false, SLOWISH_MS);
        if ('arc' in patch) lobbySoon();
      }
      rebuild();
    },
    connected: () => connected,
    onConnection: (fn) => { connFns.push(fn); setTimeout(() => fn(connected), 0); return () => { connFns = connFns.filter(f => f !== fn); }; },
    onPeers: () => () => {},
    emit: async () => {},
    on: () => () => {},
  };

  /* ---------- gardens: only the ones that matter to me, never the whole table ----------
     friends, people who sent me a request, the owner, listed gardens, the one I visit; anybody else only through search.
     Changes arrive as small notes instead of the whole table on every save: a host's save pings the visitors in that
     garden, a friend request pings the person it is for; besides that the list refreshes once a minute. */
  const G_COLS = 'path,data';
  const topRows = d => (d || []).filter(r => r && typeof r.path === 'string' && r.path.split('/').length === 2).map(r => ({ id: r.path.split('/')[1], data: r.data }));
  const topQ = () => sb.from('docs').select(G_COLS).like('path', 'gardens/%').not('path', 'like', 'gardens/%/%');
  const likeEsc = v => String(v).replace(/[\\%_]/g, m => '\\' + m);
  const okId = id => typeof id === 'string' && /^[\w-]{1,64}$/.test(id);
  window.__gardens = {
    async relevant(ids) {
      const want = [...new Set((ids || []).filter(okId))].slice(0, 400), qs = [];
      for (let i = 0; i < want.length; i += 60) qs.push(sb.from('docs').select(G_COLS).in('path', want.slice(i, i + 60).map(id => 'gardens/' + id)));
      if (uid) qs.push(topQ().contains('data', { fr: [uid] }).limit(300));        // they added me: requests and friends
      qs.push(topQ().contains('data', { listed: true }).order('updated_at', { ascending: false }).limit(30));
      const res = await Promise.all(qs), out = new Map();
      for (const r of res) { if (r.error) throw err(r.error); topRows(r.data).forEach(g => out.set(g.id, g)); }
      return [...out.values()];
    },
    async one(id) { if (!okId(id)) return null; try { const d = await getDoc('gardens/' + id); return d.exists ? { id, data: d.data() } : null; } catch (e) { return null; } },
    // search by username or garden name (start of it, accents and case don't matter for the name)
    async find(q) {
      q = String(q || '').trim().replace(/^@/, '').slice(0, 30); if (q.length < 2) return [];
      const pat = likeEsc(q) + '%';
      const res = await Promise.all([topQ().ilike('data->>handle', pat).limit(8), topQ().ilike('data->>name', (q.length >= 3 ? '%' : '') + pat).limit(8)]);
      const out = new Map(); res.forEach(r => { if (!r.error) topRows(r.data).forEach(g => out.set(g.id, g)); });
      return [...out.values()];
    },
    async handleFree(h) {
      const { data, error } = await topQ().eq('data->>handle', h).limit(3);
      if (error) return true; // can't check right now: the database rule still keeps usernames unique enough for friends
      return !(data || []).some(r => r.path !== 'gardens/' + uid);
    },
    ping(to) { if (!okId(to) || !lob || !lobOk) return; try { lob.send({ type: 'broadcast', event: 'ping', payload: { to, from: uid } }); } catch (e) {} },
    onPing(fn) { pingFns.push(fn); },
    invite(to, place) { if (!okId(to) || !lob || !lobOk || !INV_PLACE.test(String(place || ''))) return false; try { lob.send({ type: 'broadcast', event: 'inv', payload: { to, from: uid, place } }); return true; } catch (e) { return false; } },
    onInvite(fn) { invFns.push(fn); },
    onDoc(fn) { docFns.push(fn); },
  };

  /* ---------- chat history: everyone keeps their own messages, a garden's history is all of them merged ---------- */
  let myChat = null;
  window.__chatlog = {
    async add(m) {
      if (!uid) return;
      if (!myChat) { try { const d = await getDoc('gardens/' + uid + '/x/chat'); myChat = (d.exists && d.data() && Array.isArray(d.data().list)) ? d.data().list : []; } catch (e) { myChat = []; } }
      myChat.push({ g: String(m.g).slice(0, 20), t: Date.now(), n: String(m.n || '').slice(0, 14), text: String(m.text || '').slice(0, 80) });
      if (myChat.length > 300) myChat = myChat.slice(-300);
      try { await setDoc('gardens/' + uid + '/x/chat', { list: myChat }); } catch (e) {}
    },
    async load(g) {
      // only the chat docs of people who ever wrote in this garden (not everyone's), newest first
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/chat').contains('data', { list: [{ g: String(g).slice(0, 20) }] }).order('updated_at', { ascending: false }).limit(60);
      if (error || !Array.isArray(data)) return [];
      const out = [];
      data.forEach(r => { const mineRow = r.path === 'gardens/' + uid + '/x/chat';
        ((r.data && r.data.list) || []).forEach(x => { if (x && x.g === g && typeof x.text === 'string') out.push({ t: +x.t || 0, n: String(x.n || 'Friend').slice(0, 14), text: x.text.slice(0, 80), me: mineRow }); }); });
      return out.sort((a, b) => a.t - b.t).slice(-120);
    },
  };

  /* ---------- community island: everyone keeps their own little things, the island shows all of them ---------- */
  window.__isle = {
    async load() {
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/isle').order('updated_at', { ascending: false }).limit(200);
      if (error || !Array.isArray(data)) return null;
      return data.map(r => ({ me: r.path === 'gardens/' + uid + '/x/isle', list: (r.data && Array.isArray(r.data.list)) ? r.data.list.slice(-60) : [] }));
    },
    async save(list) {
      if (!uid) return false;
      try { await setDoc('gardens/' + uid + '/x/isle', { list: (list || []).slice(-60) }); return true; } catch (e) { return false; }
    },
  };

  /* ---------- group gardens: each member keeps their part in gardens/<uid>/x/grp-<id> ---------- */
  const grpOk = g => typeof g === 'string' && /^[a-z0-9]{8}$/.test(g);
  window.__grp = {
    async mine() {
      if (!uid) return [];
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/' + uid + '/x/grp-%');
      if (error || !Array.isArray(data)) return [];
      return data.map(r => ({ g: r.path.split('/x/grp-')[1], data: r.data || {} })).filter(r => grpOk(r.g));
    },
    async load(g) {
      if (!grpOk(g)) return [];
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/grp-' + g).limit(200);
      if (error || !Array.isArray(data)) return null;
      return data.map(r => { const id = r.path.split('/')[1]; return { uid: id, me: id === uid, data: r.data || {} }; });
    },
    async save(g, o) {
      if (!uid || !grpOk(g)) return false;
      try { await setDoc('gardens/' + uid + '/x/grp-' + g, o); return true; } catch (e) { return false; }
    },
  };

  /* ---------- Vier gewinnt: everyone keeps their own wins against friends, the board shows all of them ---------- */
  window.__c4 = {
    async load() {
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/c4').order('updated_at', { ascending: false }).limit(300);
      if (error || !Array.isArray(data)) return null;
      const n = v => (Number.isFinite(v) && v > 0 ? Math.min(99999, Math.floor(v)) : 0);
      return data.map(r => { const d = r.data || {}; return { me: r.path === 'gardens/' + uid + '/x/c4', w: n(d.w), l: n(d.l), d: n(d.d), n: String(d.n || '').slice(0, 14), look: d.look && typeof d.look === 'object' ? d.look : null }; });
    },
    async save(o) {
      if (!uid) return false;
      try { await setDoc('gardens/' + uid + '/x/c4', { w: o.w, l: o.l, d: o.d, n: String(o.n || '').slice(0, 14), look: o.look || null }); return true; } catch (e) { return false; }
    },
  };

  /* ---------- fishing: your own catches, anyone signed in can look at a garden's aquarium ---------- */
  /* ---------- a match of two players (Sun & Rain): its own small channel, so fast moves never load the place's channel ---------- */
  window.__co = {
    open(id, onMsg, onState) {
      if (!/^[\w-]{4,40}$/.test(String(id || ''))) return null;
      let c = null, ok = false, closed = false, retry = null;
      const connect = () => {
        if (closed) return;
        if (c) { try { sb.removeChannel(c); } catch (e) {} }
        c = sb.channel('co:' + id, { config: { presence: { key: peerKey }, broadcast: { self: false, ack: false } } }); const me = c; ok = false;
        c.on('broadcast', { event: 'm' }, ({ payload: q }) => { if (c === me && q && q.k !== peerKey && q.m) { try { onMsg(q.m); } catch (e) {} } })
         .subscribe(st => {
           if (c !== me) return;
           if (st === 'SUBSCRIBED') { ok = true; try { onState && onState(true); } catch (e) {} }
           else if (st === 'CLOSED' || st === 'CHANNEL_ERROR' || st === 'TIMED_OUT') { ok = false; try { onState && onState(false); } catch (e) {} clearTimeout(retry); if (!closed) retry = setTimeout(connect, 1500); }
         });
      };
      connect();
      return {
        send(m) { if (!c || !ok) return false; try { c.send({ type: 'broadcast', event: 'm', payload: { k: peerKey, m } }); return true; } catch (e) { return false; } },
        ready: () => ok,
        close() { closed = true; clearTimeout(retry); if (c) { try { sb.removeChannel(c); } catch (e) {} c = null; } },
      };
    },
  };

  window.__fish = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/fish'); return d.exists ? (d.data() || null) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o || typeof o.c !== 'object') return false;
      const c = {}; for (const k in o.c) { const v = +o.c[k]; if (/^[a-z]{2,6}$/.test(k) && Number.isFinite(v) && v > 0) c[k] = Math.min(9999, Math.floor(v)); }
      const g = {}; if (o.g && typeof o.g === 'object') for (const k in o.g) { const v = +o.g[k]; if (c[k] && Number.isFinite(v) && v > 0) g[k] = Math.min(c[k], Math.floor(v)); }
      // catches only ever go up: keep the higher count of this copy and the server's, so an old tab or the other
      // device can never undo a catch (the whole document is written at once)
      try { const d = await getDoc('gardens/' + uid + '/x/fish'); const s = d.exists ? (d.data() || {}) : {};
        for (const k in (s.c || {})) { const v = Math.floor(+s.c[k]); if (/^[a-z]{2,6}$/.test(k) && v > (c[k] || 0)) c[k] = Math.min(9999, v); }
        for (const k in (s.g || {})) { const v = Math.floor(+s.g[k]); if (c[k] && v > (g[k] || 0)) g[k] = Math.min(c[k], v); } } catch (e) { return false; }
      try { await setDoc('gardens/' + uid + '/x/fish', { c, g }); return true; } catch (e) { return false; }
    },
    // fish that guests grilled from someone's bucket: every guest keeps their own record in their own row
    async guests(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return null;
      try {
        const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/fg-' + host).limit(300);
        if (error) return null; const sum = {}, mine = {};
        (data || []).forEach(r => { const gg = (r.data && r.data.g) || {}; const me = r.path === 'gardens/' + uid + '/x/fg-' + host;
          for (const k in gg) { const v = +gg[k]; if (/^[a-z]{2,6}$/.test(k) && Number.isFinite(v) && v > 0) { sum[k] = (sum[k] || 0) + Math.min(9999, Math.floor(v)); if (me) mine[k] = Math.floor(v); } } });
        return { sum, mine };
      } catch (e) { return null; }
    },
    async guestSave(host, g) {
      if (!uid || !host || host === uid || !/^[\w-]{1,64}$/.test(host)) return false;
      const o = {}; for (const k in (g || {})) { const v = +g[k]; if (/^[a-z]{2,6}$/.test(k) && Number.isFinite(v) && v > 0) o[k] = Math.min(9999, Math.floor(v)); }
      try { await setDoc('gardens/' + uid + '/x/fg-' + host, { g: o, t: Date.now() }); return true; } catch (e) { return false; }
    },
  };

  /* ---------- arcade: your best scores; friends read them for the leaderboards ---------- */
  // The Egg: everybody's taps, one row each (gardens/<id>/x/egg {n}); a row only ever grows. Capped per player when
  // added up, so one wrong row cannot hatch it for everybody.
  window.__egg = {
    async all() {
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/egg').limit(2000);
      if (error) throw err(error);
      return (data || []).map(r => ({ id: String(r.path).split('/')[1], n: Math.max(0, Math.min(250000, Math.floor(+((r.data || {}).n) || 0))) }));
    },
    async save(n) {
      if (!uid) return false; n = Math.max(0, Math.min(250000, Math.floor(+n || 0)));
      try { const d = await getDoc('gardens/' + uid + '/x/egg'); const s = d.exists ? Math.floor(+((d.data() || {}).n) || 0) : 0; if (s > n) n = s; } catch (e) { return false; }
      try { await setDoc('gardens/' + uid + '/x/egg', { n }); return true; } catch (e) { return false; }
    },
  };
  window.__arcade = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/arcade'); return d.exists ? (d.data() || null) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      const best = {}, at = {};
      for (const k in (o.best || {})) { const v = +o.best[k]; if (/^[a-z]{2,8}$/.test(k) && Number.isFinite(v) && v > 0) best[k] = Math.min(99999, Math.floor(v)); }
      for (const k in (o.at || {})) { const v = +o.at[k]; if (best[k] && Number.isFinite(v) && v > 0) at[k] = Math.floor(v); }
      // best scores only go up: keep the server's where it is higher (another device may have set it meanwhile)
      try { const d = await getDoc('gardens/' + uid + '/x/arcade'); const s = d.exists ? (d.data() || {}) : {};
        for (const k in (s.best || {})) { const v = Math.floor(+s.best[k]); if (/^[a-z]{2,8}$/.test(k) && v > (best[k] || 0)) { best[k] = Math.min(99999, v); at[k] = Math.floor(+((s.at || {})[k]) || 0); } } } catch (e) { return false; }
      try { await setDoc('gardens/' + uid + '/x/arcade', { best, at }); return true; } catch (e) { return false; }
    },
  };

  /* ---------- the pinboard in a cottage: each friend's note is their own row gardens/<friend>/x/pin-<host>;
     the host hides notes with gardens/<host>/x/pinhide ---------- */
  const pinDoc = o => { o = o && typeof o === 'object' ? o : {}; const c = Math.floor(+o.c || 0);
    return { t: String(o.t || '').replace(/\s+/g, ' ').trim().slice(0, 140), c: c >= 0 && c <= 4 ? c : 0, n: String(o.n || '').slice(0, 14), at: Math.max(0, Math.floor(+o.at || 0)) }; };
  window.__pins = {
    async list(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return [];
      try {
        const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/pin-' + host).limit(120);
        if (error) return [];
        return (data || []).map(r => { const m = /^gardens\/([\w-]{1,64})\/x\/pin-/.exec(r.path); const d = pinDoc(r.data); return m && d.t ? Object.assign({ by: m[1] }, d) : null; }).filter(Boolean);
      } catch (e) { return []; }
    },
    async hidden(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return {};
      try { const d = await getDoc('gardens/' + host + '/x/pinhide'); const h = (d.exists && d.data() && d.data().h) || {}; const o = {};
        Object.keys(h).slice(0, 300).forEach(k => { if (/^[\w-]{1,64}$/.test(k) && Number.isFinite(+h[k])) o[k] = +h[k]; }); return o; } catch (e) { return {}; }
    },
    async save(host, o) {
      if (!uid || !host || host === uid || !/^[\w-]{1,64}$/.test(host)) return false;
      try { await setDoc('gardens/' + uid + '/x/pin-' + host, pinDoc(o)); return true; } catch (e) { return false; }
    },
    async hide(h) {
      if (!uid) return false; const o = {}; Object.keys(h || {}).slice(0, 300).forEach(k => { if (/^[\w-]{1,64}$/.test(k) && Number.isFinite(+h[k])) o[k] = +h[k]; });
      try { await setDoc('gardens/' + uid + '/x/pinhide', { h: o }); return true; } catch (e) { return false; }
    },
  };

  /* ---------- the claw machine: how many of each plush you won (friends may read it) ---------- */
  const plushDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const src = o.c && typeof o.c === 'object' ? o.c : {}, c = {};
    ['bunny', 'bear', 'frog', 'cat', 'duck', 'octo', 'whale', 'star'].forEach(k => { const v = Math.floor(+src[k] || 0); if (v > 0) c[k] = Math.min(9999, v); });
    return { c, v: Math.max(0, Math.min(1e9, Math.floor(+o.v || 0))) };
  };
  window.__plush = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/plush'); return d.exists ? plushDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      try { await setDoc('gardens/' + uid + '/x/plush', plushDoc(o)); return true; } catch (e) { return false; }
    },
  };

  /* ---------- the forest: what you carry (berries, meat), today's spears and bushes; counts only, your own row ---------- */
  const forestDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0))); const m = o.m && typeof o.m === 'object' ? o.m : {};
    return { m: { boar: n(m.boar, 9999), rabbit: n(m.rabbit, 9999) }, b: n(o.b, 99999), d: typeof o.d === 'string' && /^\d{4}-\d\d-\d\d$/.test(o.d) ? o.d : '',
      sp: n(o.sp, 3), bu: [0, 1, 2].map(i => Array.isArray(o.bu) && o.bu[i] ? 1 : 0), v: n(o.v, 1e9) };
  };
  window.__forest = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/forest'); return d.exists ? forestDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      try { await setDoc('gardens/' + uid + '/x/forest', forestDoc(o)); return true; } catch (e) { return false; }
    },
  };

  /* ---------- the vegetable garden: up to three beds of six plots (n = beds built) (crop and when it was sown) and the crate (counts only); your own row, public so
     visitors see your patch ---------- */
  const VEG_KINDS = ['radish', 'lettuce', 'potato', 'tomato', 'carrot', 'cabbage', 'straw', 'beet', 'pumpkin', 'pea', 'corn', 'aubergine', 'melon', 'sunflower', 'berry'];
  const vegDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0)));
    const nb = Math.max(1, Math.min(3, Math.floor(+o.n || 1)));
    const p = Array.from({ length: 18 }, (_, i) => i).map(i => { const q = Array.isArray(o.p) && Math.floor(i / 6) < nb ? o.p[i] : null;
      return q && typeof q === 'object' && VEG_KINDS.includes(q.c) && q.c !== 'berry' && +q.t > 1.7e12 && +q.t < 4e12 ? Object.assign({ c: q.c, t: Math.floor(+q.t) }, q.f === 1 ? { f: 1 } : {}) : null; });
    const b = {}; VEG_KINDS.forEach(k => { const c = o.b && typeof o.b === 'object' ? n(o.b[k], 9999) : 0; if (c) b[k] = c; });
    const od = o.o && typeof o.o === 'object' && typeof o.o.d === 'string' && /^\d{4}-\d\d-\d\d$/.test(o.o.d) ? { d: o.o.d, f: n(o.o.f, 7) } : { d: '', f: 0 };   // the order board: which of today's three were delivered
    return { p, b, n: nb, v: n(o.v, 1e9), d: typeof o.d === 'string' && /^\d{4}-\d\d-\d\d$/.test(o.d) ? o.d : '', o: od, x: n(o.x, 1e7) };   // x: garden experience
  };
  window.__veg = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/veg'); return d.exists ? vegDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      try { await setDoc('gardens/' + uid + '/x/veg', vegDoc(o)); return true; } catch (e) { return false; }
    },
  };

  /* ---------- the plants you sow (11 Dec 2026): kind, place, when sown, the time watering saved, when last watered; your own row,
     public so visitors see your plants ---------- */
  const FLORA_KINDS = ['toadstool', 'sunflower', 'beet', 'tea', 'lantern', 'balloon', 'lollipop', 'bamboo', 'flytrap', 'plum', 'cloud', 'crystal', 'tree', 'star'];
  const floraDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0)));
    const p = (Array.isArray(o.p) ? o.p : []).filter(q => q && typeof q === 'object' && FLORA_KINDS.includes(q.k) && +q.t > 1.7e12 && +q.t < 4e12 && Number.isFinite(+q.x) && Number.isFinite(+q.y)).slice(0, 10)
      .map(q => ({ k: q.k, x: Math.round(Math.max(-100, Math.min(400, +q.x))), y: Math.round(Math.max(0, Math.min(800, +q.y))), t: Math.floor(+q.t), b: n(q.b, 1e10), w: n(q.w, 4e12) }));
    return { p, v: n(o.v, 1e9) };
  };
  window.__flora = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/flora'); return d.exists ? floraDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      try { await setDoc('gardens/' + uid + '/x/flora', floraDoc(o)); return true; } catch (e) { return false; }
    },
  };

  /* ---------- the lawn: how long you were away in all, when you were last here, the wild patches and the seeds found in
     them; your own row, public so visitors see your patches ---------- */
  const lawnDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const d = v => Math.round(Math.max(0, Math.min(365, +v || 0)) * 100) / 100;
    const t = +o.s > 1.7e12 && +o.s < 4e12 ? Math.floor(+o.s) : Date.now();
    // the wild patches (10 Dec 2026): at most 8, each [x, y, kind, age], and the free seeds found in them
    const w = (Array.isArray(o.w) ? o.w : []).filter(p => Array.isArray(p) && p.length === 4 && p.every(Number.isFinite)).slice(0, 8)
      .map(p => [Math.round(p[0]), Math.round(p[1]), Math.max(0, Math.min(2, Math.round(p[2]))), Math.round(Math.max(0, Math.min(365, p[3])) * 100) / 100]);
    return { g: Math.round(Math.max(0, Math.min(3650, +o.g || 0)) * 100) / 100, s: t, w, fs: Math.max(0, Math.min(20, Math.floor(+o.fs || 0))), v: Math.max(0, Math.min(1e9, Math.floor(+o.v || 0))) };
  };
  window.__lawn = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/lawn'); return d.exists ? lawnDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      try { await setDoc('gardens/' + uid + '/x/lawn', lawnDoc(o)); return true; } catch (e) { return false; }
    },
  };

  /* ---------- Twofold, the daily number puzzle: today's time, hints and the streak (friends read it for today's list) ---------- */
  const tfDoc = o => {
    o = o && typeof o === 'object' ? o : {};
    const day = v => (typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? v : ''), int = (v, m) => (Number.isFinite(+v) && +v > 0 ? Math.min(m, Math.floor(+v)) : 0);
    return { d: day(o.d), t: int(o.t, 86400), h: int(o.h, 99), s: int(o.s, 9999), b: int(o.b, 9999), n: int(o.n, 99999) };
  };
  window.__twofold = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/twofold'); return d.exists ? tfDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false; const c = tfDoc(o); if (!c.d) return false;
      try { await setDoc('gardens/' + uid + '/x/twofold', c); return true; } catch (e) { return false; }
    },
  };

  /* ---------- visitors: the album of animals that came by and the mailbox; friends can read it for the album ---------- */
  const zooClean = o => {
    o = o && typeof o === 'object' ? o : {};
    const int = (v, m) => (Number.isFinite(+v) && +v > 0 ? Math.min(m, Math.floor(+v)) : 0), str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
    const kk = e => Array.isArray(e) && /^[a-z]{2,10}$/.test(String(e[0])), a = {};
    if (o.a && typeof o.a === 'object') Object.keys(o.a).slice(0, 40).forEach(k => { if (!/^[a-z]{2,10}$/.test(k)) return; const e = o.a[k] || {}; a[k] = { n: int(e.n, 99999), s: int(e.s, 1e9), d: str(e.d, 10) }; });
    const m = (Array.isArray(o.m) ? o.m : []).filter(x => x && typeof x === 'object' && /^[\w-]{1,16}$/.test(String(x.i || '')) && ['v', 'w', 'h'].includes(x.k)).slice(0, 24).map(x => {
      const L = { i: String(x.i), t: int(x.t, 9e15), k: x.k, r: x.r ? 1 : 0, g: x.g ? 1 : 0, c: int(x.c, 200), l: (Array.isArray(x.l) ? x.l : []).filter(kk).slice(-80).map(e => [String(e[0]), int(e[1], 1e9)]) };
      if (x.x && typeof x.x === 'object') { const w = x.x; L.x = { d: int(w.d, 7), n: int(w.n, 9999), top: str(w.top, 40), th: str(w.th, 40), v: (Array.isArray(w.v) ? w.v : []).filter(kk).slice(0, 15).map(e => [String(e[0]), int(e[1], 999)]) }; }
      return L; });
    return { a, t: int(o.t, 1e9), f: str(o.f, 10), w: str(o.w, 10), m };
  };
  // two copies (this tab and the server, or two devices) become one: visits only go up, a letter read or a gift
  // taken anywhere stays read or taken
  const zooMerge = (x, y) => {
    x = zooClean(x); y = zooClean(y); const a = {};
    new Set(Object.keys(x.a).concat(Object.keys(y.a))).forEach(k => { const p = x.a[k] || { n: 0, s: 0, d: '' }, q = y.a[k] || { n: 0, s: 0, d: '' };
      a[k] = { n: Math.max(p.n, q.n), s: Math.max(p.s, q.s), d: [p.d, q.d].filter(Boolean).sort()[0] || '' }; });
    const by = {}; x.m.concat(y.m).forEach(L => { const o = by[L.i]; if (!o) { by[L.i] = L; return; }
      by[L.i] = Object.assign({}, L.l.length >= o.l.length ? L : o, { r: Math.max(L.r, o.r), g: Math.max(L.g, o.g), c: Math.max(L.c, o.c), t: Math.max(L.t, o.t) }); });
    return { a, t: Math.max(x.t, y.t), f: [x.f, y.f].filter(Boolean).sort()[0] || '', w: [x.w, y.w].sort().pop() || '', m: Object.values(by).sort((p, q) => q.t - p.t).slice(0, 24) };
  };
  window.__zoo = {
    merge: zooMerge,
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/zoo'); return d.exists ? (d.data() || null) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      let s = null; try { const d = await getDoc('gardens/' + uid + '/x/zoo'); s = d.exists ? d.data() : null; } catch (e) { return false; }
      const doc = zooMerge(o, s);
      try { await setDoc('gardens/' + uid + '/x/zoo', doc); return doc; } catch (e) { return false; }
    },
  };

  /* ---------- safety: the players you blocked (only you can read it); reports go to the garden keeper ---------- */
  window.__safety = {
    async blocks() {
      if (!uid) return null;
      try { const d = await getDoc('data/users/' + uid + '/block'); return d.exists ? (d.data() || null) : null; } catch (e) { return null; }
    },
    async saveBlocks(list, at) {
      if (!uid) return false;
      const L = (Array.isArray(list) ? list : []).filter(b => b && /^[\w-]{1,64}$/.test(String(b.u || ''))).slice(-300).map(b => ({ u: String(b.u), n: String(b.n || '').slice(0, 30), t: Math.floor(+b.t || 0) }));
      try { await setDoc('data/users/' + uid + '/block', { list: L, at: Math.floor(+at || Date.now()) }); return true; } catch (e) { return false; }
    },
    // stored by the agents function where only the keeper can read it, and mailed to her
    async report(o) {
      if (!uid || !o) return { error: 'auth' };
      const body = { kind: 'report', about: /^[\w-]{1,64}$/.test(String(o.about || '')) ? String(o.about) : '', name: String(o.name || '').slice(0, 30), why: String(o.why || '').slice(0, 10),
        text: String(o.text || '').slice(0, 200), note: String(o.note || '').slice(0, 500), g: String(o.g || '').slice(0, 40) };
      try { const { data, error } = await sb.functions.invoke('agents', { body }); if (error) return { error: 'net' }; return data || { error: 'net' }; } catch (e) { return { error: 'net' }; }
    },
  };

  /* ---------- Café Ida: talking to Ida (Sisi, 5 Dec 2026) ----------
     A line goes to the agents function (Anthropic only, with limits). What Ida remembers about you lives in your own
     private row data/users/<you>/npc/ida: only you can read it here, and "Forget me" empties it. */
  window.__npc = {
    async talk(o) {
      if (!uid || !o) return { error: 'auth' };
      const f = o.facts || {}, n = v => (Number.isFinite(+v) ? Math.max(0, Math.min(999999, Math.round(+v))) : 0);
      const body = { kind: 'npc', npc: 'ida', hello: !!o.hello, line: String(o.line || '').slice(0, 280),
        hist: (Array.isArray(o.hist) ? o.hist : []).slice(-8).map(h => ({ who: h && h.who === 'ida' ? 'ida' : 'you', t: String((h && h.t) || '').slice(0, 280) })),
        facts: { name: String(f.name || '').slice(0, 30), coins: n(f.coins), fish: n(f.fish), berries: n(f.berries), boar: n(f.boar), rabbit: n(f.rabbit), friends: n(f.friends),
          time: String(f.time || '').slice(0, 12), weather: String(f.weather || '').slice(0, 20),
          projects: (Array.isArray(f.projects) ? f.projects : []).slice(0, 4).map(p => ({ name: String((p && p.name) || '').slice(0, 40), days: n(p && p.days) })) } };
      try { const { data, error } = await sb.functions.invoke('agents', { body }); if (error) return { error: 'net' }; return data || { error: 'net' }; } catch (e) { return { error: 'net' }; }
    },
    // something that happened in the game (a visit, the first radish, a gift, an order): the server checks and remembers it
    async event(o) {
      if (!uid || !o) return null;
      const body = { kind: 'npc-event', npc: String(o.npc || '').slice(0, 10), ev: String(o.ev || '').slice(0, 12), item: String(o.item || '').slice(0, 30), fav: o.fav === true };
      try { const { data, error } = await sb.functions.invoke('agents', { body }); return error ? null : (data || null); } catch (e) { return null; }
    },
    async memory() {
      if (!uid) return null;
      try { const d = await getDoc('data/users/' + uid + '/npc/ida'); return d.exists ? (d.data() || null) : null; } catch (e) { return null; }
    },
    async forget() {
      if (!uid) return false;
      try { await setDoc('data/users/' + uid + '/npc/ida', { v: 2, mems: [], rel: {}, visits: 0, last: 0, firstAt: 0 }); return true; } catch (e) { return false; }
    },
  };

  /* ---------- coins: your own wallet and what you bought; visitors can read it to show your decorations ---------- */
  window.__coins = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/coins'); return d.exists ? (d.data() || null) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      const n = v => (Number.isFinite(+v) && +v > 0 ? Math.min(999999, Math.floor(+v)) : 0);
      const doc = { n: n(o.n), v: n(o.v), own: (Array.isArray(o.own) ? o.own : []).filter(x => typeof x === 'string' && /^[a-z]{2,8}$/.test(x)).slice(0, 60), bait: Math.min(99, n(o.bait)),
        day: String(o.day || '').slice(0, 10), dg: n(o.dg), dw: (Array.isArray(o.dw) ? o.dw : []).filter(x => typeof x === 'string').map(x => x.slice(0, 40)).slice(0, 30) };
      try { await setDoc('gardens/' + uid + '/x/coins', doc); return true; } catch (e) { return false; }
    },
  };

  /* ---------- ideas: everyone keeps their own ideas and votes; all signed-in players can read them ---------- */
  window.__ideas = {
    async all() {
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/ideas').order('updated_at', { ascending: false }).limit(500);
      if (error || !Array.isArray(data)) return null;
      const out = {}; data.forEach(r => { const id = r.path.split('/')[1]; if (r.data) out[id] = r.data; }); return out;
    },
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/ideas'); return d.exists ? (d.data() || null) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      const s = (v, n) => String(v == null ? '' : v).slice(0, n);
      const doc = {
        list: (Array.isArray(o.list) ? o.list : []).slice(0, 30).map(x => ({ id: s(x.id, 16).replace(/[^\w-]/g, ''), text: s(x.text, 200), t: Number(x.t) || 0 })).filter(x => x.id && x.text.trim()),
        votes: (Array.isArray(o.votes) ? o.votes : []).filter(v => typeof v === 'string').map(v => s(v, 90)).slice(0, 300),
        st: (o.st && typeof o.st === 'object') ? Object.fromEntries(Object.entries(o.st).slice(0, 300).filter(([k, v]) => ['planned', 'done', 'hidden'].includes(v)).map(([k, v]) => [s(k, 90), v])) : {},
      };
      try { await setDoc('gardens/' + uid + '/x/ideas', doc); return true; } catch (e) { return false; }
    },
  };

  /* ---------- your chat line (or Ida's words, in her own voice) read aloud by ElevenLabs, through the edge function (limits are enforced on the server) ---------- */
  window.__tts = {
    async say(text, lang, voice) {
      if (!uid) return { error: 'auth' };
      const ida = voice === 'ida';
      try { const { data, error } = await sb.functions.invoke('agents', { body: { kind: 'tts', text: String(text || '').slice(0, ida ? 260 : 200), lang, ...(ida ? { voice: 'ida' } : {}) } }); if (error) return { error: 'net' }; return data || { error: 'net' }; }
      catch (e) { return { error: 'net' }; }
    },
  };

  /* ---------- a short description for a book on the shelf (limits are enforced on the server) ---------- */
  window.__book = {
    async describe(o) {
      const body = { kind: 'book', title: String(o.title || '').slice(0, 120), author: String(o.author || '').slice(0, 80), source: String(o.source || '').slice(0, 1500) };
      try { const { data, error } = await sb.functions.invoke('agents', { body }); if (error) return { error: 'net' }; return data || { error: 'net' }; }
      catch (e) { return { error: 'net' }; }
    },
  };

  /* ---------- AI quiz questions for an own topic (limits are enforced on the server) ---------- */
  window.__quiz = {
    // the server already tries several models, so one call is enough
    async make(o) {
      const body = { kind: 'quiz', topic: String(o.topic || '').slice(0, 80), level: o.level, n: o.n, avoid: (o.avoid || []).slice(-30) };
      // one retry: after a dropped connection, or with a fresh login token when the old one was refused
      for (let k = 0; k < 2; k++) {
        let status = 0;
        try {
          const { data, error } = await sb.functions.invoke('agents', { body });
          if (!error) return data || { error: 'net' };
          status = (error.context && error.context.status) || 0;
          console.warn('[garden] quiz', status, error.message || error);
        } catch (e) { console.warn('[garden] quiz', e); }
        if (k) return { error: status === 401 ? 'auth' : 'net' };
        if (status === 401) { try { await sb.auth.refreshSession(); } catch (e) {} }
        else await new Promise(r => setTimeout(r, 900));
      }
      return { error: 'net' };
    },
  };

  /* ---------- user ---------- */
  const user = { id: async () => uid, isOwner: async () => isOwner, can: async () => true };

  /* ---------- start ---------- */
  const DEVICE_KEYS = ['sisis-garden-v2', 'sisis-garden-v1', 'garden-me', 'garden-books', 'garden-homehint', 'garden-brezn', 'garden-base', 'garden-books-base'];
  async function launch(session) {
    if (launched) return; launched = true;
    uid = session.user.id;
    // what the browser remembers belongs to one account: a different login starts clean, never with the previous person's garden
    try { if (localStorage.getItem('garden-uid') !== uid) { DEVICE_KEYS.forEach(k => localStorage.removeItem(k)); localStorage.setItem('garden-uid', uid); } } catch (e) {}
    gate.hidden = true; gateCover(false);
    // claim or read who owns this app (the database only lets Sisi's own login claim it)
    try { await setDoc('app/owner', { id: uid }); isOwner = true; ownerId = uid; }
    catch (e) { try { const o = await getDoc('app/owner'); if (o.exists && o.data() && o.data().id) ownerId = o.data().id; } catch (e2) {} }
    window.__OWNER_ID = ownerId || '__none__';
    window.claude = { use: async n => ({ db, user, room })[n] || null };
    rebuild(); connectAll();
    const s = document.createElement('script'); s.textContent = $('gameSrc').textContent; document.body.appendChild(s);
    addAccountUi();
    if (isOwner && location.hash === '#import') openImport();
    whereFrom();
  }
  // where you sign in from (city, for the garden keeper's admin page): the server looks it up from your IP and keeps only
  // the city, never the IP. At most once a week per device.
  function whereFrom() {
    try { const k = 'garden-geo-' + uid, t = Number(localStorage.getItem(k)) || 0; if (Date.now() - t < 7 * 864e5) return;
      setTimeout(async () => { try { const { data } = await sb.functions.invoke('agents', { body: { kind: 'geo' } }); if (data && data.ok) localStorage.setItem(k, String(Date.now())); } catch (e) {} }, 4000);
    } catch (e) {}
  }

  function addAccountUi() {
    const help = document.querySelector('#help .panel'); if (!help) return;
    const foot = help.querySelector('.pfoot'), left = foot && foot.querySelector('span');
    const info = document.createElement('div'); info.className = 'acct';
    const who = document.createElement('div'); who.textContent = 'Signed in as ' + (sbUserEmail || 'you'); who.style.wordBreak = 'break-all';
    const ver = document.createElement('div'); ver.style.opacity = '.6'; ver.style.marginTop = '2px'; ver.textContent = 'Version __BUILD__';
    if (SOLO) { info.appendChild(ver); if (foot) help.insertBefore(info, foot); else help.appendChild(info); return; }
    info.appendChild(who); info.appendChild(ver);
    const out = document.createElement('button'); out.type = 'button'; out.className = 'btn'; out.textContent = 'Sign out';
    out.onclick = async () => { await sb.auth.signOut(); try { DEVICE_KEYS.concat('garden-uid', 'garden-pending').forEach(k => localStorage.removeItem(k)); } catch (e) {}
      // give the browser a moment to write the cleared storage before the page goes away
      setTimeout(() => location.reload(), 250); };
    const box = left || help; if (left) { left.style.display = 'flex'; left.style.gap = '8px'; left.style.flexWrap = 'wrap'; }
    box.appendChild(out);
    if (isOwner) { const im = document.createElement('button'); im.type = 'button'; im.className = 'btn'; im.textContent = 'Import'; im.onclick = openImport; box.appendChild(im); }
    if (foot) help.insertBefore(info, foot); else help.appendChild(info);
  }

  function openImport() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = '.json,application/json';
    inp.onchange = async () => {
      const f = inp.files && inp.files[0]; if (!f) return;
      try {
        const j = JSON.parse(await f.text());
        if (!j || !j.garden || !Array.isArray(j.garden.projects)) throw new Error('This is not a garden file.');
        const g = Object.assign({}, j.garden, { saved: Date.now(), created: true, owner: true });
        await setDoc('data/users/' + uid + '/garden', g);
        await setDoc('gardens/' + uid, g);
        if (j.books) { await setDoc('data/users/' + uid + '/books', j.books); await setDoc('gardens/' + uid + '/x/books', j.books); }
        try { localStorage.removeItem('sisis-garden-v2'); localStorage.removeItem('garden-books'); } catch (e) {}
        alert('Garden imported. The page reloads now.'); location.hash = ''; location.reload();
      } catch (e) { alert('Import failed: ' + (e.message || e)); }
    };
    inp.click();
  }

  // the same small click as in the game, for the login button
  function gateClick() { try { const AC = window.AudioContext || window.webkitAudioContext; if (!AC) return; const c = gateClick.c || (gateClick.c = new AC()); if (c.state !== 'running' && c.resume) c.resume();
    const t0 = c.currentTime + .005, o = c.createOscillator(), g = c.createGain(); o.type = 'triangle'; o.frequency.setValueAtTime(520, t0); o.frequency.exponentialRampToValueAtTime(286, t0 + .045);
    g.gain.setValueAtTime(.0001, t0); g.gain.linearRampToValueAtTime(.16, t0 + .004); g.gain.exponentialRampToValueAtTime(.0001, t0 + .07); o.connect(g); g.connect(c.destination); o.start(t0); o.stop(t0 + .09); } catch (e) {} }
  document.addEventListener('pointerdown', e => { if (e.target && e.target.closest && e.target.closest('#gate button')) gateClick(); }, true);

  /* ---------- login ---------- */
  const KEEPER = 'b813b566-08f0-40c8-b392-6cc38a770940';
  const inviteCode = () => { try { const v = localStorage.getItem('garden-invite') || ''; return /^[\w-]{6,64}$/.test(v) ? v : ''; } catch (e) { return ''; } };
  let sbUserEmail = '';
  // every new login email makes the one before it stop working, so we never send two within a minute
  const SENT = 'garden-sent', WAIT = 60;
  function setSent(email) { try { localStorage.setItem(SENT, JSON.stringify({ email: email.toLowerCase(), t: Date.now() })); } catch (e) {} }
  function waitLeft(email) { try { const p = JSON.parse(localStorage.getItem(SENT) || 'null'); if (!p || p.email !== String(email).toLowerCase()) return 0; return Math.max(0, Math.ceil(WAIT - (Date.now() - p.t) / 1000)); } catch (e) { return 0; } }
  async function sendMail(email) {
    // open to everyone: without a friend's invite link you come in as the garden keeper's guest and land in her garden
    const inv = inviteCode() || KEEPER;
    const { error } = await sb.auth.signInWithOtp({ email, options: { emailRedirectTo: location.origin + location.pathname, shouldCreateUser: true, data: { invite: inv } } });
    if (error && (/signups? not allowed|not allowed for otp|user not found|database error|invite/i.test(error.message || '') || error.code === 'otp_disabled' || error.code === 'signup_disabled' || error.code === 'unexpected_failure')) {
      console.warn('[garden] invite only', error); return 'That did not work. Please try again in a minute.'; }
    if (error && /only request this (once|after)|seconds/i.test(error.message || '')) { setSent(email); return ''; }
    if (error) { console.warn('[garden] login link', error); return (/rate|limit|too many/i.test(error.message || '') || error.status === 429) ? 'The garden has sent all its login emails for this hour. Please try again a little later.' : 'Hmm, the login email did not go out. Check the address and try again.'; }
    setSent(email); return '';
  }
  /* ---------- one way in (Sisi, 6 Dec 2026, evening: "make sign up easier, no password"): your email, a code, the garden.
     New players and old ones alike; Enter in the field does the same as the button. ---------- */
  const gBusy = v => { gBtn.disabled = v; };
  async function codeFlow(email) {
    if (waitLeft(email)) { setPending(email); askCode(email); return; }
    gMsg.classList.remove('one'); gMsg.style.fontSize = '';   // a message after the first line may wrap (it ran past the card)
    gBusy(true); gMsg.textContent = 'Sending…';
    const bad = await sendMail(email);
    gBusy(false);
    if (bad) { gMsg.textContent = bad; try { window.__uiErr && window.__uiErr(); } catch (e) {} return; }
    setPending(email); askCode(email);
  }
  gForm.addEventListener('submit', async e => {
    e.preventDefault();
    const email = gEmail.value.trim(); if (!email) return;
    try { clearTimeout(alpT); alpHop(2); } catch (e) {}   // the alpaca is happy someone is coming
    await codeFlow(email);
  });
  /* ---------- code login: type the code where you play, so this device stays signed in ---------- */
  const gCode = $('gCode'), gTok = $('gTok'), gTokBtn = $('gTokBtn'), gBack = $('gBack');
  const PEND = 'garden-pending';
  function setPending(email) { try { localStorage.setItem(PEND, JSON.stringify({ email, t: Date.now() })); } catch (e) {} }
  function getPending() { try { const p = JSON.parse(localStorage.getItem(PEND) || 'null'); return p && p.email && Date.now() - p.t < 3600000 ? p.email : ''; } catch (e) { return ''; } }
  function clearPending() { try { localStorage.removeItem(PEND); } catch (e) {} }
  let codeEmail = '';
  const gResend = $('gResend'); let resendT = 0;
  function tickResend() {
    clearTimeout(resendT); const left = waitLeft(codeEmail);
    gResend.textContent = left ? 'a new one in ' + left + 's' : 'send a new one';
    gResend.classList.toggle('off', !!left); if (left) resendT = setTimeout(tickResend, 1000);
  }
  gResend.addEventListener('click', async e => {
    e.preventDefault(); if (waitLeft(codeEmail) || !codeEmail) return;
    gMsg.textContent = 'Sending…'; const bad = await sendMail(codeEmail);
    gMsg.textContent = bad || 'New email sent. Only the newest one works.'; tickResend();
  });
  // the address on its chip: the pixel font's @ is tiny, so it gets its own, bigger one (Sisi, 10 Dec 2026)
  // a hand-set pixel @, the height of the capitals (neither the pixel font's nor Silkscreen's fit: one tiny, one odd)
  function gAt() {
    const M = ['.kkkkk.', 'k.....k', 'k..kk.k', 'k.k.k.k', 'k.k.k.k', 'k..kkk.', 'k......', '.kkkk..'], c = document.createElement('canvas');
    c.width = 7; c.height = 8; const x = c.getContext('2d'); x.fillStyle = '#2a2430';
    M.forEach((r, j) => [...r].forEach((ch, i) => { if (ch === 'k') x.fillRect(i, j, 1, 1); }));
    c.className = 'gat'; c.setAttribute('aria-hidden', 'true');
    const f = document.createDocumentFragment(); f.append(c, Object.assign(document.createElement('span'), { className: 'gatt', textContent: '@' })); return f;   // the real @ stays in the text (copying, screen readers)
  }
  function gChip(email) {
    const c = Object.assign(document.createElement('span'), { className: 'gmail gchip' }), i = email.lastIndexOf('@');
    if (i < 0) { c.textContent = email; return c; }
    c.append(email.slice(0, i), gAt(), email.slice(i + 1));
    return c;
  }
  function askCode(email, note) {
    codeEmail = email; gate.hidden = false; gateArt(); gForm.hidden = true; gCode.hidden = false; gMsg.classList.remove('one'); gMsg.style.fontSize = '';   // the one-line rule is for the first screen only (it pushed this text past the card)
    gate.querySelector('.gcard').classList.add('code'); envDraw();
    const spamy = /@(web|gmx|freenet|t-online)\./i.test(email);
    $('gNoteT').textContent = spamy ? 'Check Spam (Unbekannt)' : 'Check your spam folder';   // "Nothing yet?" stands on its own line above
    if (note) gMsg.textContent = note;
    else { gMsg.textContent = ''; gMsg.append('We sent a login code to', document.createElement('br'), gChip(email)); }
    tickResend();
    gTok.value = ''; boxPaint(); setTimeout(() => { try { gTok.focus(); } catch (e) {} }, 50);
  }
  gBack.addEventListener('click', e => { e.preventDefault(); clearPending(); gCode.hidden = true; gate.querySelector('.gcard').classList.remove('code'); showGate(GATE_HI, true); });
  // six boxes over one real input (so the phone's "code from Mail" suggestion and pasting still work); the box you are on
  // glows, six digits go in by themselves
  const gBoxes = $('gBoxes'), gBx = [...gBoxes.querySelectorAll('.gbx')];
  function boxPaint() {
    const v = gTok.value.replace(/\D/g, '').slice(0, 10); if (gTok.value !== v) gTok.value = v;
    while (gBx.length < Math.max(6, v.length)) { const b = document.createElement('span'); b.className = 'gbx'; gBoxes.appendChild(b); gBx.push(b); }   // Supabase may send 6 to 10 digits
    while (gBx.length > Math.max(6, v.length)) gBx.pop().remove();
    gBx.forEach((b, i) => b.classList.toggle('mid', i === (gBx.length >> 1) - 1));   // the code in two halves
    const f = document.activeElement === gTok;
    gBx.forEach((b, i) => { b.textContent = v[i] || ''; b.classList.toggle('on', f && i === Math.min(v.length, gBx.length - 1)); });
    return v; }
  // a whole code at once (the phone's suggestion, pasting) goes in at once; six typed digits go in after a short pause, in case a longer code is on its way
  let tokWait = 0; const tokGo = () => { if (gTokBtn.disabled) return; try { gCode.requestSubmit(); } catch (e) { gTokBtn.click(); } };
  gTok.addEventListener('input', e => { const v = boxPaint(); clearTimeout(tokWait); if (v.length < 6) return; if (!e.inputType || /paste|replacement|drop/i.test(e.inputType)) tokGo(); else tokWait = setTimeout(tokGo, 900); });
  gTok.addEventListener('focus', boxPaint); gTok.addEventListener('blur', boxPaint);
  gBoxes.addEventListener('pointerdown', () => setTimeout(() => { try { gTok.focus(); } catch (e) {} }, 0));
  // the envelope sticker: drawn in pixels, with a white sticker edge like the game's stickers
  let envDone = false;
  function envDraw() {
    // Sisi's own envelope (13 Dec 2026, made in ChatGPT): her picture as it is, shrunk smoothly so its soft shades stay
    // (it is not on the game's pixel grid, so it is shown like a photo: only here on the login card, never in the game itself)
    if (envDone) return; envDone = true;
    const c = new Image(); c.alt = ''; c.className = 'photo'; c.decoding = 'async';
    c.src = 'data:image/webp;base64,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';
    c.style.width = '132px'; c.style.height = '96px'; c.style.display = 'block'; c.style.imageRendering = 'auto';
    gate.querySelector('.genv').appendChild(c);
  }
  /* ---------- players' signals (Sisi, 5 Dec 2026): through the `play` function, without an account and without any id:
     the steps a new player reached (counted per day), a vote on what to build next, and an idea for the garden
     (stored where only the keeper can read it). The test page brings its own stand-in. ---------- */
  if (!window.__play) {
    const PLAY_URL = CFG.url + '/functions/v1/play';
    const dev = () => { try { const d = window.__plat && window.__plat.device(); if (d) return d === 'desktop' ? 'desk' : 'phone'; return matchMedia('(pointer: coarse)').matches ? 'phone' : 'desk'; } catch (e) { return 'desk'; } };
    const play = async (body, keep) => {
      try {
        const r = await fetch(PLAY_URL, { method: 'POST', keepalive: !!keep, headers: { 'Content-Type': 'application/json', apikey: CFG.key },
          body: JSON.stringify(Object.assign({ p: SOLO ? 'cg' : 'web', d: dev() }, body)) });
        return r.ok ? await r.json() : { error: r.status === 429 ? 'limit' : 'net' };
      } catch (e) { return { error: 'net' }; }
    };
    window.__play = {
      ev: steps => play({ kind: 'ev', s: (steps || []).slice(0, 20) }, true),
      pl: places => play({ kind: 'pl', s: (places || []).slice(0, 20) }, true),
      vote: (id, o) => play({ kind: 'vote', id: String(id || '').slice(0, 12), o: String(o || '').slice(0, 12) }),
      idea: text => play({ kind: 'idea', text: String(text || '').slice(0, 300) }),
      async stats() { try { const r = await fetch(PLAY_URL + '?stats=1'); return r.ok ? await r.json() : null; } catch (e) { return null; } },
    };
  }

  gCode.addEventListener('submit', async e => {
    e.preventDefault();
    const token = gTok.value.replace(/\D/g, ''); if (token.length < 6) { gMsg.textContent = 'Type the full code from the email.'; try { window.__uiErr && window.__uiErr(); } catch (e) {} return; }
    gTokBtn.disabled = true; gMsg.textContent = 'Checking…';
    let { data, error } = await sb.auth.verifyOtp({ email: codeEmail, token, type: 'email' });
    // a brand-new account gets the sign-up email, whose code is a signup code
    if (error) { const r2 = await sb.auth.verifyOtp({ email: codeEmail, token, type: 'signup' }); if (!r2.error) { data = r2.data; error = null; } }
    gTokBtn.disabled = false;
    if (error) { console.warn('[garden] code', error); gTok.value = ''; boxPaint(); try { window.__uiErr && window.__uiErr(); } catch (e) {} gMsg.textContent = /rate|too many/i.test(error.message || '') || error.status === 429 ? 'Too many tries. Wait a minute and try again.' : 'That code did not work. Check it, or get a new one below.'; return; }
    clearPending();
    if (data && data.session) { sbUserEmail = data.session.user.email || ''; launch(data.session); }
  });
  /* ---------- Google / Apple sign-in ----------
     In a normal browser tab this is a plain redirect. An iPhone home-screen app is different: the sign-in page opens in
     Safari and lands back in Safari, which has its own storage. So the app leaves a one-time ticket in the URL; the Safari
     page parks the new login under that ticket (public.put_handoff) and the app picks it up when you come back (take_handoff). */
  const HKEY = 'garden-handoff', handoffIn = new URLSearchParams(location.search).get('handoff') || '';
  const standalone = () => navigator.standalone === true || (window.matchMedia && matchMedia('(display-mode: standalone)').matches);
  const getTicket = () => { try { const p = JSON.parse(localStorage.getItem(HKEY) || 'null'); return p && p.h && Date.now() - p.t < 600000 ? p.h : ''; } catch (e) { return ''; } };
  const dropTicket = () => { try { localStorage.removeItem(HKEY); } catch (e) {} };
  if (!SOLO) fetch(CFG.url + '/auth/v1/settings', { headers: { apikey: CFG.key } }).then(r => r.ok ? r.json() : null).then(s => {
    const ex = (s && s.external) || {};
    $('gGoogle').hidden = !ex.google; $('gApple').hidden = !ex.apple; altOn = !!(ex.google || ex.apple);
    if (altOn && !gForm.hidden) $('gAlt').hidden = false;
  }).catch(() => {});
  async function oauth(provider) {
    const app = standalone(); let redirectTo = location.origin + location.pathname;
    if (app) {
      const a = new Uint8Array(24); crypto.getRandomValues(a); const h = Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
      try { localStorage.setItem(HKEY, JSON.stringify({ h, t: Date.now() })); } catch (e) {}
      redirectTo += '?handoff=' + h;
    }
    const { data, error } = await sb.auth.signInWithOAuth({ provider, options: { redirectTo, skipBrowserRedirect: true } });
    if (error || !data || !data.url) { console.warn('[garden] oauth', error); gMsg.textContent = 'That did not work. Please try again.'; try { window.__uiErr && window.__uiErr(); } catch (e) {} return; }
    if (!app) { location.href = data.url; return; }
    gMsg.textContent = 'Sign in in the window that just opened. Then come back here.';
    if (!window.open(data.url, '_blank')) location.href = data.url;
    watchTicket();
  }
  $('gGoogle').addEventListener('click', () => oauth('google'));
  $('gApple').addEventListener('click', () => oauth('apple'));
  let watching = 0;
  async function pickUp() {
    const h = getTicket(); if (!h || launched) { clearInterval(watching); watching = 0; return; }
    try {
      const { data: rt } = await sb.rpc('take_handoff', { h });
      if (typeof rt === 'string' && rt) { dropTicket(); clearInterval(watching); watching = 0; const { error } = await sb.auth.refreshSession({ refresh_token: rt }); if (error) showGate('That sign-in did not come through. Please try again.', true); }
    } catch (e) {}
  }
  function watchTicket() { if (!watching) watching = setInterval(pickUp, 2000); }
  document.addEventListener('visibilitychange', () => { if (!document.hidden && getTicket()) pickUp(); });
  // the Safari side of the hand-over: park the login for the app, then forget it here (no sign-out call, that would end it for the app too)
  let handedOver = false;
  async function handOver(session) {
    if (handedOver) return; handedOver = true;
    try { history.replaceState(null, '', location.pathname); } catch (e) {}
    const { error } = await sb.rpc('put_handoff', { h: handoffIn, rt: session.refresh_token });
    sb.auth.stopAutoRefresh();
    try { Object.keys(localStorage).filter(k => /^sb-.*-auth-token$/.test(k)).forEach(k => localStorage.removeItem(k)); } catch (e) {}
    showGate(error ? 'Hmm, that did not work. Open the app and try again.' : "You're signed in. Go back to Sisi's Garden on your home screen.", false);
  }
  // signed in through a ticket: hand it over, unless this already is the app that made the ticket
  const ownTicket = !!handoffIn && standalone() && getTicket() === handoffIn;
  const forApp = session => !!handoffIn && !!session && !ownTicket;
  if (ownTicket) { dropTicket(); try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }

  sb.auth.onAuthStateChange((ev, session) => { if (forApp(session)) { handOver(session); return; } if (session) { sbUserEmail = session.user.email || ''; launch(session); } });
  sb.auth.getSession().then(({ data }) => {
    const s = data && data.session;
    if (s && forApp(s)) handOver(s);
    else if (s) { clearPending(); sbUserEmail = s.user.email || ''; launch(s); }
    else if (getTicket()) { showGate('Sign in in the window that opened. Then come back here.', true); watchTicket(); pickUp(); }
    else if (!/access_token|error_description/.test(location.hash)) { const pe = getPending(); if (pe) askCode(pe); else showGate(GATE_HI, true); }
    else if (/error_description/.test(location.hash)) { const pe = getPending(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (pe) askCode(pe, 'That button no longer works, because a newer email replaced it or it was already used. Type the code from your newest email.'); else showGate('That login link no longer works. Only the newest email does. Ask for a new one.', true); }
  });
})();
