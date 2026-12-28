/* Sisi's Garden web app: login + Supabase bridge.
   Gives the game the same small interface it had inside Claude (db, user, room). */
(()=>{
  const CFG = window.GARDEN_CONFIG || {};
  const $ = id => document.getElementById(id);
  let GATE_HI = ['Enter your email.', 'I\u2019ll send you a code.'];   // every login message: short phrases, one per line (Sisi, 13 Dec 2026)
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
    if (!on && document.documentElement.classList.contains('edge')) return;   // the iOS app always reaches under the clock and the home bar; html.edge moves the buttons in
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
  const showGate = (msg, form) => { gate.hidden = false; gateArt(); if (form) gate.querySelector('.gcard').classList.remove('code'); gSay(...(Array.isArray(msg) ? msg : [msg || ''])); gForm.hidden = !form; const gc = $('gCode'); if (gc) gc.hidden = true; const ga = $('gAlt'); if (ga) ga.hidden = !form || !altOn; if (form) showCount(); };
  let altOn = false; // true once Google or Apple sign-in is switched on in Supabase
  // the iOS app (app/, Capacitor around this page, Sisi 17 Dec 2026): email code only. Google blocks its sign-in inside an
  // app's web view, and with no Google there Apple's rule 4.8 (offer Sign in with Apple too) doesn't apply.
  const IOS_APP = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
  // the blue banner: exactly two lines, one sentence each (Sisi, 10 Dec 2026: three lines on her iPhone, "don't like").
  // Each line never wraps; it starts at 14px, and when the longer one doesn't fit the card, the letters move closer, then the type gets a pixel
  // smaller (whole pixels: the pixel font stays sharp).
  const gLine = (...parts) => { const d = document.createElement('span'); d.className = 'gl'; d.append(...parts); return d; };
  function countFit() {
    const el = $('gCount'); if (!el || el.hidden) return;
    /* measure the text itself, not its line box (the line box is always the card's width, so nothing ever "fit" and the
       type always ended at 9px: Sisi, 19 Dec 2026, "the font in blue is too small") */
    const tw = l => { const r = document.createRange(); r.selectNodeContents(l); return r.getBoundingClientRect().width; };
    const fits = () => [...el.querySelectorAll('.gl')].every(l => tw(l) <= el.clientWidth - 16);
    for (const [ls, fs] of [['.5px', 14], ['0px', 14], ['.5px', 13], ['0px', 13], ['.5px', 12], ['0px', 12], ['0px', 11], ['0px', 10], ['0px', 9]]) { el.style.letterSpacing = ls; el.style.fontSize = fs + 'px'; if (fits()) break; }
  }
  // the card's messages (Sisi, 13 Dec 2026): short standalone phrases, each on its own line and never wrapped; when one
  // doesn't fit a narrow card the type gets a whole pixel smaller (the pixel font stays sharp), never cut off
  function gSay(...lines) { gMsg.classList.remove('one'); gMsg.textContent = ''; gMsg.append(...lines.map(l => typeof l === 'string' ? gLine(l) : l)); msgFit(); }
  function fitLines(box, max, min) {
    box.style.fontSize = ''; const ls = [...box.querySelectorAll('.gl')]; if (!ls.length || gate.hidden || !box.offsetWidth) return;
    for (let fs = max; fs >= min; fs--) { box.style.fontSize = fs + 'px'; if (ls.every(l => l.scrollWidth <= l.clientWidth)) break; }
  }
  function msgFit() { fitLines(gMsg, 16, 12); const n = document.querySelector('#gCode .gnote'); if (n) fitLines(n, 13, 11); }
  addEventListener('resize', () => { try { countFit(); msgFit(); } catch (e) {} });
  try { document.fonts.addEventListener('loadingdone', () => { countFit(); msgFit(); }); } catch (e) {}   // measured before the pixel font was there, the banner's end was cut off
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
  try { const q = new URLSearchParams(location.search), gi = q.get('g'); if (gi && /^[\w-]{6,64}$/.test(gi)) { localStorage.setItem('garden-invite', gi); localStorage.setItem('garden-invite-n', (q.get('n') || '').slice(0, 40)); } } catch (e) {}
  // the invitation (Sisi, 28 Dec 2026): whoever follows a friend's link first sees the flower bed kept for them, one tap further the login
  function showInvite() {
    let n = ''; try { if (!/^[\w-]{6,64}$/.test(localStorage.getItem('garden-invite') || '')) return; n = localStorage.getItem('garden-invite-n') || ''; } catch (e) { return; }
    if (SOLO || $('gInv')) return;
    n = [...n].filter(c => /[\p{L}\p{N} .'\u2019_-]/u.test(c)).join('').trim().slice(0, 14);   // the name comes from the link: letters only, shown as text
    const c = document.createElement('div'), im = document.createElement('img'), t = document.createElement('p'), b = document.createElement('button');
    c.id = 'gInv'; im.src = 'invite/bed.png'; im.alt = ''; t.append(gLine((n || 'A friend') + ' saved you'), gLine('a flower bed')); b.type = 'button'; b.className = 'btn dark'; b.textContent = 'Come in';
    b.onclick = () => { c.remove(); gate.classList.remove('inv'); const e = $('gEmail'); if (e && !gForm.hidden && matchMedia('(pointer: fine)').matches) e.focus(); };
    c.append(im, t, b); gate.classList.add('inv'); gate.appendChild(c);
  }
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
        updChip.style.cssText = 'position:fixed;left:50%;top:calc(58px + var(--sat,0px));transform:translateX(-50%);z-index:60;white-space:nowrap';
        updChip.textContent = 'New version, tap to update'; document.body.appendChild(updChip); }
      updChip.onclick = () => goNew(v);
    } catch (e) {}
  }
  if (!SOLO) {
    if (!/access_token|error_description/.test(location.hash) && !/token_hash=/.test(location.search)) checkVersion(true);
    document.addEventListener('visibilitychange', () => { if (!document.hidden) checkVersion(false); });
    setInterval(() => { if (!document.hidden) checkVersion(false); }, 180000);
  }

  if (!window.supabase || !CFG.url || !CFG.key || /YOUR_/.test(CFG.url + CFG.key)) {
    showGate(['Setup missing.', 'Add the keys in config.js.'], false); return;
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
  let sentV = [0, 0], sentP = [0, 0], lastMoveCast = 0;
  let mine = {}, snap = [], connFns = [], connected = false;
  let lob = null, lobOk = false, lobRetry = null, lobSent = '', lobT = 0, lobTimer = null;
  let rm = null, rmName = null, rmOk = false, rmRetry = null;
  let lastCast = 0, castTimer = null, castFull = false, slowSig = '', lastTrack = 0, trackTimer = null, joinTimer = null;
  const pingFns = [], docFns = [], invFns = [];
  const INV_PLACE = /^(arc:bee|isle|g:[\w-]{1,64}(:(cafe|forest|date))?)$/;   // where an invite can lead: a round of Bee Flight, the island, a garden (its café or forest, or a date in its café)
  let docTimer = null, away = document.hidden;   // away: the game isn't on the screen, so nobody sees me as online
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
      else p = { u: m.u || null, g: m.g || null, arc: m.arc || null, w: m.w || null, co: m.co || null, bf: m.bf || null }; // elsewhere in the game: only where they are
      out.push(Object.freeze({ peer: k, by: m.u || null, isMe: false, sameTab: false, kind: 'viewer', guest: false, presence: Object.freeze(p), updatedAt: now })); }
    for (const k in live) if (!rs[k] && now - live[k].at > 10000) delete live[k];
    snap = Object.freeze(out);
  }
  function setConn() { const c = rmName ? rmOk : lobOk; if (c === connected) return; connected = c; connFns.forEach(f => { try { f(c); } catch (e) {} }); }

  // ---- lobby: who is online, and where ----
  function lobbyMeta() { return { u: uid, s: sessT, g: mine.g || null, r: rmName || null, arc: mine.arc || null, w: lobbyPart(), co: mine.co && mine.co.ph === 'wait' ? mine.co : null, bf: mine.bf || null };   /* co, bf: I wait for somebody to play Sun & Rain or Bee Flight with */ }
  // which part of a garden I am in (café, forest, cottage), so a friend elsewhere sees where I am (12-where.js, 25 Dec 2026)
  function lobbyPart() { return mine.s !== 'h' || !/^g-/.test(mine.g || '') ? null : mine.hr === 5 ? 'c' : mine.hr === 4 ? 'f' : 'h'; }
  function lobbySoon(now) {
    clearTimeout(lobTimer); lobTimer = null;
    if (!lob || !lobOk || away) return;
    const m = lobbyMeta(), sig = JSON.stringify([m.g, m.r, m.w, m.arc && [m.arc.g, m.arc.o, m.arc.o ? m.arc.s : 0], m.co, m.bf]);   /* the score itself only when the round is over */
    if (sig === lobSent) return;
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
    if (!rm || !rmOk || away) return;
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
    if (!rm || !rmOk || away) return;
    full = full || castFull; castFull = false; lastCast = performance.now();
    let p;
    if (full) p = JSON.parse(JSON.stringify(mine));
    else { p = { g: mine.g, s: mine.s }; FAST.forEach(k => { if (k in mine) p[k] = mine[k]; }); }
    sentV = [mine.vx || 0, mine.vy || 0]; sentP = [mine.x || 0, mine.y || 0]; lastMoveCast = performance.now();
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
  // swiped away, locked or another tab in front: say so at once, while the phone still lets us (Sisi, 28 Dec 2026). The line
  // itself stays open, so a quick look at another app and back only signs in again
  function signOff() {
    away = true; clearTimeout(lobTimer); clearTimeout(trackTimer); clearTimeout(castTimer); lobTimer = trackTimer = castTimer = null;
    for (const c of [rm, lob]) if (c) { try { const u = c.untrack(); if (u && u.catch) u.catch(() => {}); } catch (e) {} }
  }
  document.addEventListener('visibilitychange', () => {
    if (document.hidden) { hiddenAt = Date.now(); signOff(); return; }
    away = false;
    if (!connected || Date.now() - hiddenAt > 15000) connectAll();
    else { lobSent = ''; lobbySoon(true); track(true); cast(true); }
  });
  addEventListener('pageshow', e => { if (e.persisted) { away = document.hidden; connectAll(); } });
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
        // put somewhere else without walking (arriving at a friend's cottage): others would see you at the old spot
        else if (!moving && Math.hypot((mine.x || 0) - sentP[0], (mine.y || 0) - sentP[1]) > 4) castSoon(false, MOVE_MS);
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
      const res = await Promise.all([topQ().ilike('data->>handle', pat).limit(20), topQ().ilike('data->>name', (q.length >= 3 ? '%' : '') + pat).limit(20)]);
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
      sp: n(o.sp, 3), bu: [0, 1, 2].map(i => Array.isArray(o.bu) && o.bu[i] ? 1 : 0), v: n(o.v, 1e9),
      st: n(o.st, 999), sn: n(o.sn, 999), ss: n(o.ss, 6), sg: n(o.sg, 6), fs: n(o.fs, 99), fd: n(o.fd, 3), rd: n(o.rd, 3) };   /* the smithy: sticks and stones carried and built in, forged spears, forged today */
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

  /* ---------- the vegetable garden: up to six beds of six plots (n = beds built) (crop and when it was sown) and the crate (counts only); your own row, public so
     visitors see your patch ---------- */
  const VEG_KINDS = ['radish', 'lettuce', 'potato', 'tomato', 'carrot', 'cabbage', 'straw', 'beet', 'pumpkin', 'pea', 'corn', 'aubergine', 'melon', 'sunflower', 'chili', 'berry', 'wood', 'wool', 'egg', 'jam', 'salad', 'soup', 'pie', 'bread', 'muffin', 'cornb', 'carrotc', 'strawc'];
  const vegDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0)));
    const nb = Math.max(1, Math.min(6, Math.floor(+o.n || 1)));
    const p = Array.from({ length: 36 }, (_, i) => i).map(i => { const q = Array.isArray(o.p) && Math.floor(i / 6) < nb ? o.p[i] : null;
      return q && typeof q === 'object' && VEG_KINDS.includes(q.c) && q.c !== 'berry' && q.c !== 'wood' && q.c !== 'wool' && q.c !== 'egg' && +q.t > 1.7e12 && +q.t < 4e12 ? Object.assign({ c: q.c, t: Math.floor(+q.t) }, q.f === 1 ? { f: 1 } : {}) : null; });
    const b = {}; VEG_KINDS.forEach(k => { const c = o.b && typeof o.b === 'object' ? n(o.b[k], 9999) : 0; if (c) b[k] = c; });
    const gs = {}; Object.keys((o.gs && typeof o.gs === 'object') ? o.gs : {}).slice(0, 100).forEach(k => { if (/^[\w-]{1,64}$/.test(k)) gs[k] = n(o.gs[k], 4e12); });   // friends' gifts taken up to this time
    const q = o.bk && typeof o.bk === 'object' ? o.bk : {}, bk = { w: n(q.w, 20), s: n(q.s, 20), r: n(q.r, 63), k: ['bread', 'muffin', 'cornb', 'carrotc', 'pie', 'strawc'].includes(q.k) ? q.k : '', t: n(q.t, 4e12), d: /^\d{4}-\d\d-\d\d$/.test(q.d) ? q.d : '' };   // the bakehouse (10-bake.js)
    return { p, b, n: nb, v: n(o.v, 1e9), d: typeof o.d === 'string' && /^\d{4}-\d\d-\d\d$/.test(o.d) ? o.d : '', x: n(o.x, 1e7), gs, bk };   // x: garden experience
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

  /* ---------- the alpaca's needs (Sisi, 14 Dec 2026): its name, four levels 1..7 and when they were last set, the nap, the
     day it last gave wool, friends' pats counted today; your own row, public so visitors see the card. A friend's pat is
     the friend's own row gardens/<friend>/x/pat-<host> (the day only), like the pinboard notes ---------- */
  const DAY = v => typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v) ? v : '';
  const alpDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0))), lv = v => Math.round(Math.max(1, Math.min(7, +v || 7)) * 100) / 100;
    return { v: n(o.v, 1e9), n: String(o.n || '').replace(/[^A-Za-z0-9 '\-]/g, '').replace(/\s+/g, ' ').trim().slice(0, 12), f: lv(o.f), j: lv(o.j), r: lv(o.r), c: lv(o.c),
      t: n(o.t, 4e12), z: n(o.z, 4e12), w: DAY(o.w), pd: DAY(o.pd), pn: n(o.pn, 999), rb: n(o.rb, 4e12), b: ['hay', 'abpil', 'abbsk', 'abcld', 'abroy'].includes(o.b) ? o.b : 'hay' };
  };
  window.__alp = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/alp'); return d.exists ? alpDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false;
      try { await setDoc('gardens/' + uid + '/x/alp', alpDoc(o)); return true; } catch (e) { return false; }
    },
    async pat(host, day) {
      if (!uid || !host || host === uid || !/^[\w-]{1,64}$/.test(host)) return false;
      try { await setDoc('gardens/' + uid + '/x/pat-' + host, { d: DAY(day) }); return true; } catch (e) { return false; }
    },
    async pats(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return [];
      try {
        const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/pat-' + host).limit(200);
        if (error) return [];
        return (data || []).map(r => { const m = /^gardens\/([\w-]{1,64})\/x\/pat-/.exec(r.path); const d = DAY(r.data && r.data.d); return m && d ? { by: m[1], d } : null; }).filter(Boolean);
      } catch (e) { return []; }
    },
  };

  /* ---------- the plants you sow (11 Dec 2026): kind, place, when sown, the time watering saved, when last watered; your own row,
     public so visitors see your plants ---------- */
  const FLORA_KINDS = ['toadstool', 'sunflower', 'beet', 'tea', 'lantern', 'balloon', 'lollipop', 'bamboo', 'flytrap', 'plum', 'cloud', 'crystal', 'tree', 'star', 'bell', 'fern', 'glow',
    'daisy', 'clover', 'dandy', 'crocus', 'lily', 'mushy', 'poppy', 'tulips', 'daff', 'forget', 'bluelily', 'succ', 'minirose', 'cactus'];
  const BQ_KINDS = ['daisy', 'dandy', 'lily', 'poppy', 'tulips', 'daff', 'forget', 'bluelily', 'minirose', 'bell'];
  const bqDoc = a => Array.isArray(a) && a.length >= 3 && a.length <= 6 && a.every(k => BQ_KINDS.includes(k)) ? a.slice() : null;
  const floraDoc = o => {
    o = o && typeof o === 'object' ? o : {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0)));
    const p = (Array.isArray(o.p) ? o.p : []).filter(q => q && typeof q === 'object' && FLORA_KINDS.includes(q.k) && +q.t > 1.7e12 && +q.t < 4e12 && Number.isFinite(+q.x) && Number.isFinite(+q.y)).slice(0, 150)
      .map(q => ({ k: q.k, x: Math.round(Math.max(-100, Math.min(400, +q.x))), y: Math.round(Math.max(0, Math.min(1010, +q.y))), t: Math.floor(+q.t), b: n(q.b, 1e10), w: n(q.w, 4e12) }));
    const g = {}; Object.keys((o.g && typeof o.g === 'object') ? o.g : {}).slice(0, 100).forEach(k => { if (/^[\w-]{1,64}$/.test(k)) g[k] = n(o.g[k], 4e12); });   // friends' waterings folded in up to this time
    const s = {}; ['bell', 'fern', 'glow'].forEach(k => { const c = n(o.s && o.s[k], 99); if (c) s[k] = c; });   // wild plants from the forest, not sown yet; d: until when the duckling stays
    return Object.assign({ p, v: n(o.v, 1e9), g, s, d: n(o.d, 4e12) }, bqDoc(o.bq) && { bq: bqDoc(o.bq) }, bqDoc(o.vs) && { vs: bqDoc(o.vs) });   // the bouquet you carry, the one in the vase (10-bouquet.js)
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

  /* ---------- watering a friend's plants (Sisi, 14 Dec 2026: "viel mit Freunden interagieren"): the guest writes only their
     own row gardens/<guest>/x/fw-<host> (today's date, their name, which plants by sowing time, how much time it took off);
     the host's game reads those rows, folds what is new into its own flora row and remembers how far it got ---------- */
  const fwDoc = o => {
    o = o && typeof o === 'object' ? o : {};
    const p = (Array.isArray(o.p) ? o.p : []).filter(q => q && +q.t > 1.7e12 && +q.t < 4e12).slice(0, 150)
      .map(q => ({ t: Math.floor(+q.t), b: Math.max(0, Math.min(8 * 3600e3, Math.floor(+q.b || 0))), at: Math.max(0, Math.min(4e12, Math.floor(+q.at || 0))) }));
    return { d: /^\d{4}-\d\d-\d\d$/.test(o.d) ? o.d : '', n: String(o.n || '').slice(0, 14), p };
  };
  window.__fwater = {
    async list(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return [];
      try {
        const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/fw-' + host).limit(200);
        if (error) return [];
        return (data || []).map(r => { const m = /^gardens\/([\w-]{1,64})\/x\/fw-/.exec(r.path); return m && m[1] !== host ? Object.assign({ by: m[1] }, fwDoc(r.data)) : null; }).filter(Boolean);
      } catch (e) { return []; }
    },
    async mine(host) {
      if (!uid || !host || !/^[\w-]{1,64}$/.test(host)) return null;
      try { const d = await getDoc('gardens/' + uid + '/x/fw-' + host); return d.exists ? fwDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(host, o) {
      if (!uid || !host || host === uid || !/^[\w-]{1,64}$/.test(host)) return false;
      try { await setDoc('gardens/' + uid + '/x/fw-' + host, fwDoc(o)); return true; } catch (e) { return false; }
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
    return { g: Math.round(Math.max(0, Math.min(3650, +o.g || 0)) * 100) / 100, s: t, w, fs: Math.max(0, Math.min(20, Math.floor(+o.fs || 0))), v: Math.max(0, Math.min(1e9, Math.floor(+o.v || 0))), ly: o.ly === 2 ? 2 : o.ly === 1 ? 1 : 0 };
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

  /* ---------- visitors: how often each animal came by (counted, shown nowhere since 24 Dec 2026) and the welcome letter ---------- */
  // the letters from friends you opened, on any device (26 Dec 2026): ids end in a 13-digit time, the newest 120 stay
  const zooRd = l => [...new Set((Array.isArray(l) ? l : []).filter(i => typeof i === 'string' && /^f[glwh][\w-]{1,64}\d{13}$/.test(i)))].sort((p, q) => q.slice(-13) - p.slice(-13)).slice(0, 120);
  const zooClean = o => {
    o = o && typeof o === 'object' ? o : {};
    const int = (v, m) => (Number.isFinite(+v) && +v > 0 ? Math.min(m, Math.floor(+v)) : 0), str = (v, n) => (typeof v === 'string' ? v.slice(0, n) : '');
    const kk = e => Array.isArray(e) && /^[a-z]{2,10}$/.test(String(e[0])), a = {};
    if (o.a && typeof o.a === 'object') Object.keys(o.a).slice(0, 40).forEach(k => { if (!/^[a-z]{2,10}$/.test(k)) return; const e = o.a[k] || {}; a[k] = { n: int(e.n, 99999), s: int(e.s, 1e9), d: str(e.d, 10) }; });
    const m = (Array.isArray(o.m) ? o.m : []).filter(x => x && typeof x === 'object' && /^[\w-]{1,16}$/.test(String(x.i || '')) && ['v', 'w', 'h'].includes(x.k)).slice(0, 24).map(x => {
      const L = { i: String(x.i), t: int(x.t, 9e15), k: x.k, r: x.r ? 1 : 0, g: x.g ? 1 : 0, c: int(x.c, 200), l: (Array.isArray(x.l) ? x.l : []).filter(kk).slice(-80).map(e => [String(e[0]), int(e[1], 1e9)]) };
      if (x.x && typeof x.x === 'object') { const w = x.x; L.x = { d: int(w.d, 7), n: int(w.n, 9999), top: str(w.top, 40), th: str(w.th, 40), v: (Array.isArray(w.v) ? w.v : []).filter(kk).slice(0, 15).map(e => [String(e[0]), int(e[1], 999)]) }; }
      return L; });
    return { a, t: int(o.t, 1e9), f: str(o.f, 10), w: str(o.w, 10), m, rd: zooRd(o.rd) };
  };
  // two copies (this tab and the server, or two devices) become one: visits only go up, a letter read or a gift
  // taken anywhere stays read or taken
  const zooMerge = (x, y) => {
    x = zooClean(x); y = zooClean(y); const a = {};
    new Set(Object.keys(x.a).concat(Object.keys(y.a))).forEach(k => { const p = x.a[k] || { n: 0, s: 0, d: '' }, q = y.a[k] || { n: 0, s: 0, d: '' };
      a[k] = { n: Math.max(p.n, q.n), s: Math.max(p.s, q.s), d: [p.d, q.d].filter(Boolean).sort()[0] || '' }; });
    const by = {}; x.m.concat(y.m).forEach(L => { const o = by[L.i]; if (!o) { by[L.i] = L; return; }
      by[L.i] = Object.assign({}, L.l.length >= o.l.length ? L : o, { r: Math.max(L.r, o.r), g: Math.max(L.g, o.g), c: Math.max(L.c, o.c), t: Math.max(L.t, o.t) }); });
    return { a, t: Math.max(x.t, y.t), f: [x.f, y.f].filter(Boolean).sort()[0] || '', w: [x.w, y.w].sort().pop() || '', m: Object.values(by).sort((p, q) => q.t - p.t).slice(0, 24), rd: zooRd(x.rd.concat(y.rd)) };
  };
  /* ---------- a gift in a friend's mailbox (Sisi, 15 Dec 2026): nobody sends new ones since 25 Dec 2026, old ones
     still arrive. Row gardens/<guest>/x/gift-<host>; the host's game takes it into its crate and remembers it (veg row gs) ---------- */
  const giftDoc = o => { o = o && typeof o === 'object' ? o : {};
    return { d: /^\d{4}-\d\d-\d\d$/.test(o.d) ? o.d : '', n: String(o.n || '').slice(0, 14), k: VEG_KINDS.includes(o.k) ? o.k : '', at: Math.max(0, Math.min(4e12, Math.floor(+o.at || 0))) }; };
  window.__gift = {
    async list(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return [];
      try {
        const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/gift-' + host).limit(200);
        if (error) return [];
        return (data || []).map(r => { const m = /^gardens\/([\w-]{1,64})\/x\/gift-/.exec(r.path); const d = giftDoc(r.data); return m && m[1] !== host && d.k && d.at ? Object.assign({ by: m[1] }, d) : null; }).filter(Boolean);
      } catch (e) { return []; }
    },
  };
  /* ---------- letters to friends (Sisi, 15 Dec 2026): the last 5 letters to one friend, only in your own row
     gardens/<guest>/x/ltr-<host>; the host's game puts them in its mailbox ---------- */
  const ltrDoc = o => { o = o && typeof o === 'object' ? o : {}; const l = Array.isArray(o.l) ? o.l : [];
    const hs = (Array.isArray(o.h) ? o.h : []).slice(-10).map(e => ({ y: Math.floor(+(e && e.y) || 0), at: Math.floor(+(e && e.at) || 0) })).filter(e => e.y > 0 && e.y < 4e12 && e.at > 0 && e.at < 4e12);   /* hearts for their letters */
    return { n: String(o.n || '').slice(0, 14), h: hs, l: l.slice(-5).map(e => { const p = String((e && e.p) || ''), o = { t: String((e && e.t) || '').replace(/\s+/g, ' ').trim().slice(0, 200), at: Math.max(0, Math.min(4e12, Math.floor(+(e && e.at) || 0))) };
      if (/^[0-9a-b]{576}$/.test(p)) { o.p = p; o.t = ''; }
      const d = String((e && e.d) || ''); if (d.length <= 12000 && /^[0-9a-be](?:[A-Za-z0-9_-]{4})+(?:\.[0-9a-be](?:[A-Za-z0-9_-]{4})+)*$/.test(d)) { o.d = d; o.t = ''; }
      if (['coffee', 'walk', 'picnic', 'movie', 'cook', 'icecream'].includes(e && e.g)) { o.g = e.g; o.t = o.t.slice(0, 60); const y = Math.floor(+e.y || 0); if (y > 0 && y < 4e12) { o.y = y; o.t = ''; } }
      const b = bqDoc(e && e.b); if (b) { o.b = b; o.t = ''; }   // flowers
      return o; }).filter(e => (e.t || e.p || e.d || e.g || e.b) && e.at) }; };
  window.__letter = {
    async list(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return [];
      try {
        const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/ltr-' + host).limit(200);
        if (error) return [];
        return (data || []).map(r => { const m = /^gardens\/([\w-]{1,64})\/x\/ltr-/.exec(r.path); const d = ltrDoc(r.data); return m && m[1] !== host && (d.l.length || d.h.length) ? Object.assign({ by: m[1] }, d) : null; }).filter(Boolean);
      } catch (e) { return []; }
    },
    async mine(host) {
      if (!uid || !host || !/^[\w-]{1,64}$/.test(host)) return null;
      try { const d = await getDoc('gardens/' + uid + '/x/ltr-' + host); return d.exists ? ltrDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(host, o) {
      if (!uid || !host || host === uid || !/^[\w-]{1,64}$/.test(host)) return false;
      try { await setDoc('gardens/' + uid + '/x/ltr-' + host, ltrDoc(o)); return true; } catch (e) { return false; }
    },
  };
  /* ---------- notifications in the iOS app (Sisi, 27 Dec 2026): this phone's device token in the player's private row
     data/users/<uid>/push (t: at most 3 devices, s: which letter was last announced, kept by the agents function);
     letter(): ask the agents function to tell the friend's phone (12-push.js) ---------- */
  window.__push = {
    async save(token) {
      if (!uid || !/^[0-9a-f]{32,200}$/.test(String(token || ''))) return false;
      try {
        const d = await getDoc('data/users/' + uid + '/push'), o = d.exists ? (d.data() || {}) : {};
        const t = (Array.isArray(o.t) ? o.t : []).filter(x => typeof x === 'string' && x !== token);
        if (d.exists && Array.isArray(o.t) && o.t[o.t.length - 1] === token) return true;
        await setDoc('data/users/' + uid + '/push', { t: t.concat(token).slice(-3), s: (o.s && typeof o.s === 'object') ? o.s : {}, at: Date.now() }); return true;
      } catch (e) { return false; }
    },
    async letter(to) {
      if (!uid || !to || !/^[\w-]{1,64}$/.test(to)) return null;
      try { const { data, error } = await sb.functions.invoke('agents', { body: { kind: 'push-letter', to } }); return error ? null : (data || null); } catch (e) { return null; }
    },
  };
  /* ---------- "Ask for a letter" (Sisi, 25 Dec 2026): when you last asked a friend, only in your own row
     gardens/<you>/x/nud-<friend>; the robin in the friend's garden brings it (10-postbird.js) ---------- */
  const nudDoc = o => { o = o && typeof o === 'object' ? o : {}; return { n: String(o.n || '').slice(0, 14), at: Math.max(0, Math.min(4e12, Math.floor(+o.at || 0))) }; };
  window.__nudge = {
    async list(host) {
      if (!host || !/^[\w-]{1,64}$/.test(host)) return [];
      try {
        const { data, error } = await sb.from('docs').select('path,data').like('path', 'gardens/%/x/nud-' + host).limit(200);
        if (error) return [];
        return (data || []).map(r => { const m = /^gardens\/([\w-]{1,64})\/x\/nud-/.exec(r.path); return m && m[1] !== host ? Object.assign({ by: m[1] }, nudDoc(r.data)) : null; }).filter(r => r && r.at);
      } catch (e) { return []; }
    },
    async mine(host) {
      if (!uid || !host || !/^[\w-]{1,64}$/.test(host)) return null;
      try { const d = await getDoc('gardens/' + uid + '/x/nud-' + host); return d.exists ? nudDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(host, o) {
      if (!uid || !host || host === uid || !/^[\w-]{1,64}$/.test(host)) return false;
      try { await setDoc('gardens/' + uid + '/x/nud-' + host, nudDoc(o)); return true; } catch (e) { return false; }
    },
  };
  /* ---------- likes and views (Sisi, 15 Dec 2026: "jeder gestaltet seine Spaces und bekommt Likes und Aufrufe") ----------
     A like lives in the liker's own row gardens/<guest>/x/like-<host> (g: garden, h: cottage, 0 or 1); a view in the
     visitor's own row gardens/<guest>/x/view-<host> (d: the last day counted, n: days counted, at most one a day).
     The host's game adds them up and shows the totals on its island (public garden row, isl.l / isl.w). */
  const likeDoc = o => { o = o && typeof o === 'object' ? o : {}; return { g: o.g ? 1 : 0, h: o.h ? 1 : 0 }; };
  const viewDoc = o => { o = o && typeof o === 'object' ? o : {}; return { d: DAY(o.d), n: Math.max(0, Math.min(3650, Math.floor(+o.n || 0))) }; };
  const okHost = h => typeof h === 'string' && /^[\w-]{1,64}$/.test(h);
  window.__likes = {
    async mine(host) {
      if (!uid || !okHost(host)) return null;
      try { const d = await getDoc('gardens/' + uid + '/x/like-' + host); return d.exists ? likeDoc(d.data()) : likeDoc(null); } catch (e) { return null; }
    },
    async save(host, o) {
      if (!uid || !okHost(host) || host === uid) return false;
      try { await setDoc('gardens/' + uid + '/x/like-' + host, likeDoc(o)); return true; } catch (e) { return false; }
    },
    async view(host, day) {
      if (!uid || !okHost(host) || host === uid || !DAY(day)) return false;
      try { const d = await getDoc('gardens/' + uid + '/x/view-' + host), v = d.exists ? viewDoc(d.data()) : viewDoc(null);
        if (v.d === day) return false;
        await setDoc('gardens/' + uid + '/x/view-' + host, { d: day, n: v.n + 1 }); return true; } catch (e) { return false; }
    },
    // everyone's likes and views for one host: [{by, g, h}] and [{by, n}]
    async count(host) {
      if (!okHost(host)) return null;
      const by = r => { const m = /^gardens\/([\w-]{1,64})\/x\/(?:like|view)-/.exec(r.path); return m && m[1] !== host ? m[1] : ''; };
      try {
        const [a, b] = await Promise.all([
          sb.from('docs').select('path,data').like('path', 'gardens/%/x/like-' + likeEsc(host)).limit(2000),
          sb.from('docs').select('path,data').like('path', 'gardens/%/x/view-' + likeEsc(host)).limit(2000)]);
        if (a.error || b.error) return null;
        return { likes: (a.data || []).map(r => ({ by: by(r), ...likeDoc(r.data) })).filter(r => r.by),
          views: (b.data || []).map(r => ({ by: by(r), n: viewDoc(r.data).n })).filter(r => r.by) };
      } catch (e) { return null; }
    },
  };
  /* ---------- the friend book (Sisi, 28 Dec 2026, 10-book.js) ----------
     gardens/<uid>/x/book, public like the hearts: a {day: answer to the question of the day}, l {friend: what you say they are}
     data/users/<uid>/book, only you: m {friend: {moment: when it first happened}} */
  const bookDoc = o => { o = o && typeof o === 'object' ? o : {}; const a = {}, l = {};
    Object.keys(o.a || {}).filter(k => /^\d{5}$/.test(k)).sort((x, y) => y - x).slice(0, 120).forEach(k => { const v = Math.floor(+o.a[k]); if (v >= 0 && v < 1e4) a[k] = v; });
    Object.keys(o.l || {}).slice(0, 300).forEach(k => { if (/^[\w-]{1,64}$/.test(k) && /^[a-z]{1,12}$/.test(o.l[k])) l[k] = o.l[k]; });
    return { a, l }; };
  const momDoc = o => { const m = {}, s = o && o.m && typeof o.m === 'object' ? o.m : {};
    Object.keys(s).slice(0, 300).forEach(f => { if (!/^[\w-]{1,64}$/.test(f) || !s[f] || typeof s[f] !== 'object') return; const r = {};
      Object.keys(s[f]).slice(0, 20).forEach(k => { const t = Math.floor(+s[f][k]); if (/^[a-z]{1,8}\d?$/.test(k) && t > 0 && t < 4e12) r[k] = t; }); m[f] = r; }); return { m }; };
  window.__fbook = {
    // everybody's answers and stickers, and the style their garden wears, in one question to the database
    async load(ids) {
      const ok = (ids || []).filter(i => /^[\w-]{1,64}$/.test(i)).slice(0, 60), out = {}; if (!uid || !ok.length) return out;
      const { data, error } = await sb.from('docs').select('path,data').in('path', ok.flatMap(i => ['gardens/' + i + '/x/book', 'gardens/' + i + '/x/coins']));
      if (error) throw error;
      ok.forEach(i => { out[i] = { a: {}, l: {}, gt: '' }; });
      (data || []).forEach(r => { const m = /^gardens\/([\w-]+)\/x\/(book|coins)$/.exec(r.path); if (!m || !out[m[1]]) return;
        if (m[2] === 'book') Object.assign(out[m[1]], bookDoc(r.data)); else out[m[1]].gt = String(r.data && r.data.gt || '').slice(0, 20); });
      return out;
    },
    // only what is new goes in, on top of what the server has (another device may have written meanwhile)
    async save(add) {
      if (!uid) return false;
      try { const d = await getDoc('gardens/' + uid + '/x/book'), s = bookDoc(d.exists ? d.data() : null), n = bookDoc(add);
        await setDoc('gardens/' + uid + '/x/book', bookDoc({ a: Object.assign(s.a, n.a), l: Object.assign(s.l, n.l) })); return true; } catch (e) { return false; }
    },
    async moments() { if (!uid) return null; try { const d = await getDoc('data/users/' + uid + '/book'); return momDoc(d.exists ? d.data() : null).m; } catch (e) { return null; } },
    async saveMoments(m) {   // a first time stays the first time
      if (!uid) return false;
      try { const d = await getDoc('data/users/' + uid + '/book'), s = momDoc(d.exists ? d.data() : null).m, n = momDoc({ m }).m;
        for (const f in n) { const r = s[f] || (s[f] = {}); for (const k in n[f]) r[k] = Math.min(r[k] || 4e12, n[f][k]); }
        await setDoc('data/users/' + uid + '/book', { m: s }); return true; } catch (e) { return false; }
    },
  };
  /* ---------- friendship hearts (Sisi, 15 Dec 2026): what you did for each friend (points), how far rewards were given;
     your own row gardens/<uid>/x/hearts, public so a friend's game can add both sides up ---------- */
  const heartsDoc = o => { o = o && typeof o === 'object' ? o : {}; const n = (v, m) => Math.max(0, Math.min(m, Math.floor(+v || 0)));
    const map = (src, f) => { const r = {}; Object.keys(src && typeof src === 'object' ? src : {}).slice(0, 200).forEach(k => { if (/^[\w-]{1,64}$/.test(k)) { const v = f(src[k]); if (v !== null) r[k] = v; } }); return r; };
    return { p: map(o.p, v => n(v, 1e6)), r: map(o.r, v => n(v, 5)), d: map(o.d, v => Array.isArray(v) && /^\d{4}-\d\d-\d\d$/.test(v[0]) ? [v[0], n(v[1], 99)] : null) }; };
  window.__hearts = {
    async load(id) {
      const who = id || uid; if (!who || !/^[\w-]{1,64}$/.test(who)) return null;
      try { const d = await getDoc('gardens/' + who + '/x/hearts'); return d.exists ? heartsDoc(d.data()) : null; } catch (e) { return null; }
    },
    async save(o) {
      if (!uid || !o) return false; const doc = heartsDoc(o);
      try { const d = await getDoc('gardens/' + uid + '/x/hearts'); const s = d.exists ? heartsDoc(d.data()) : null;   // points only go up (another device)
        if (s) { for (const k in s.p) if (s.p[k] > (doc.p[k] || 0)) doc.p[k] = s.p[k]; for (const k in s.r) if (s.r[k] > (doc.r[k] || 0)) doc.r[k] = s.r[k]; } } catch (e) { return false; }
      try { await setDoc('gardens/' + uid + '/x/hearts', doc); return true; } catch (e) { return false; }
    },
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
    async save(o) { const d = this.doc(o); if (!d) return false; try { await setDoc('gardens/' + uid + '/x/coins', d); return true; } catch (e) { return false; } },
    // written only if the server still has the stamp `expect` (save_doc_if): an old tab or a second device can never
    // write its old coins over newer ones (Sisi, 17 Dec 2026). {ok}, {ok:false, saved} or null (no such function: use save)
    async saveIf(o, stamp, expect) { const d = this.doc(o); if (!d) return { ok: false, saved: null }; d.saved = stamp; try { return await setIf('gardens/' + uid + '/x/coins', d, expect); } catch (e) { return { ok: false, saved: null, err: 1 }; } },
    doc(o) {
      if (!uid || !o) return null;
      const n = v => (Number.isFinite(+v) && +v > 0 ? Math.min(999999, Math.floor(+v)) : 0);
      const doc = { n: n(o.n), v: n(o.v), own: (Array.isArray(o.own) ? o.own : []).filter(x => typeof x === 'string' && /^[a-z]{2,8}$/.test(x)).slice(0, 60), bait: Math.min(99, n(o.bait)),
        day: String(o.day || '').slice(0, 10), dg: n(o.dg), dw: (Array.isArray(o.dw) ? o.dw : []).filter(x => typeof x === 'string').map(x => x.slice(0, 40)).slice(0, 30), pl: {}, off: {}, ly: o.ly === 2 ? 2 : o.ly === 1 ? 1 : 0, hs: /^[a-z]{2,8}$/.test(String(o.hs || '')) ? String(o.hs) : '', gt: /^[a-z]{2,8}$/.test(String(o.gt || '')) ? String(o.gt) : '', gp: /^([a-z]:[a-z]{0,8},?){0,8}$/.test(String(o.gp || '')) ? String(o.gp || '') : '' };
      // where moved decorations stand and how many are put away (public, so visitors see the same garden)
      const k8 = x => /^[a-z]{2,8}$/.test(x), xy = p => Array.isArray(p) && p.length === 2 && p.every(v => Number.isFinite(+v)) ? [Math.round(+p[0]), Math.round(+p[1])] : null;
      if (o.pl && typeof o.pl === 'object') Object.keys(o.pl).filter(k8).slice(0, 14).forEach(k => { if (Array.isArray(o.pl[k])) doc.pl[k] = o.pl[k].slice(0, 6).map(xy); });
      if (o.off && typeof o.off === 'object') Object.keys(o.off).filter(k8).slice(0, 20).forEach(k => { const v = Math.floor(+o.off[k]); if (v > 0) doc.off[k] = Math.min(3, v); });
      // paths and moved furniture (Sisi, 18 Dec 2026: kept on the server, so every device and visitor sees them); the game cleans them again on load
      const pairs = (m, max) => { const r = {}; if (m && typeof m === 'object' && !Array.isArray(m)) Object.keys(m).filter(k => /^[a-z0-9]{1,8}$/.test(k)).slice(0, max).forEach(k => { const p = xy(m[k]); if (p) r[k] = p; }); return r; };
      doc.hp = pairs(o.hp, 12); doc.hb = pairs(o.hb, 12); doc.bg = pairs(o.bg, 30); doc.vb = pairs(o.vb, 6);
      // the room (03-room.js cleanRm): walls, floor, a colour and a place per piece
      const rm = o.rm && typeof o.rm === 'object' ? o.rm : {}, kv = (m, f) => { const r = {}; if (m && typeof m === 'object') Object.keys(m).filter(k8).slice(0, 30).forEach(k => { const v = f(m[k]); if (v) r[k] = v; }); return r; };
      doc.rm = { c: kv(rm.c, v => k8(String(v)) && String(v)), s: kv(rm.s, v => k8(String(v)) && String(v)), p: kv(rm.p, p => Array.isArray(p) && p.length === 3 && p.every(v => Number.isFinite(+v)) && p.map(v => Math.max(0, Math.min(260, Math.round(+v))))) };
      if (rm.z) doc.rm.z = rm.z === 3 ? 3 : 1;   // 3 = places of the corner room (27 Dec 2026)
      ['w', 'f'].forEach(k => { if (k8(String(rm[k] || ''))) doc.rm[k] = String(rm[k]); });
      doc.pa = (Array.isArray(o.pa) ? o.pa : []).map(v => Math.floor(+v)).filter(v => Number.isFinite(v) && v >= 0 && v < 1e6).slice(0, 2500);
      // the day each animal's last present was taken (10-pets.js)
      doc.pg = {}; if (o.pg && typeof o.pg === 'object') Object.keys(o.pg).filter(k8).slice(0, 12).forEach(k => { const v = Math.floor(+o.pg[k]); if (v > 0 && v < 1e5) doc.pg[k] = v; });
      // the ground reshaped with the shovel (10-paths.js cleanGr): kind * 1000000 + cell; a list only once there is one
      if (Array.isArray(o.gr)) doc.gr = o.gr.map(v => Math.floor(+v)).filter(v => v >= 1e6 && v < 4e6).slice(0, 3000);
      doc.dug = String(o.dug || '').slice(0, 10); doc.cut = String(o.cut || '').slice(0, 10);
      if (Number.isFinite(+o.saved)) doc.saved = +o.saved;
      return doc;
    },
  };

  /* ---------- wishes: a feature request goes only to the garden keeper, on the same way as a report (agents, why 'keeper') ---------- */
  window.__wish = {
    send(t) { return window.__safety.report({ why: 'keeper', note: 'Wish: ' + String(t || '').slice(0, 200) }); },
    // the keeper's own rows (nobody else can read them): how many messages are not done yet
    async count() {
      const { data, error } = await sb.from('docs').select('path,data').like('path', 'data/users/' + uid + '/reports/%').limit(300);
      return error || !Array.isArray(data) ? null : data.filter(r => r.data && r.data.why === 'keeper' && r.data.st !== 'done').length;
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
    // it never changes, so this device remembers it and the next start does not wait for the answer (25 Dec 2026); what the
    // keeper may do is checked by the database, not by this
    try { ownerId = localStorage.getItem('garden-owner') || ''; } catch (e) {}
    if (ownerId) isOwner = ownerId === uid;
    else {
      try { await setDoc('app/owner', { id: uid }); isOwner = true; ownerId = uid; }
      catch (e) { try { const o = await getDoc('app/owner'); if (o.exists && o.data() && o.data().id) ownerId = o.data().id; } catch (e2) {} }
      try { if (ownerId) localStorage.setItem('garden-owner', ownerId); } catch (e) {}
    }
    window.__OWNER_ID = ownerId || '__none__';
    window.claude = { use: async n => ({ db, user, room })[n] || null };
    rebuild(); connectAll();
    let src; if ($('gameSrc')) src = $('gameSrc').textContent;   // all in one page (CrazyGames, dist/whole.html)
    else try { src = await window.__game; }
    catch (e) { const l = $('loading'); l.textContent = 'No connection. Tap to try again.'; l.onclick = () => location.reload(); return; }
    const s = document.createElement('script'); s.textContent = src + '\n//# sourceURL=game.js'; document.body.appendChild(s);
    addAccountUi();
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
    box.appendChild(passButton(info));
    box.appendChild(deleteButton());
    if (isOwner || ownerId === uid) { const w = document.createElement('a'); w.className = 'btn'; w.id = 'bWishes'; w.href = 'admin.html'; w.target = '_blank'; w.rel = 'noopener'; w.textContent = 'Wishes'; box.appendChild(w); }   // only Sisi: her admin page
    if (foot) help.insertBefore(info, foot); else help.appendChild(info);
  }

  // your own password (Sisi, 28 Dec 2026): opens one field under your address; a new one simply replaces the old one
  function passButton(info) {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Password';
    const f = document.createElement('form'); f.className = 'pwset'; f.hidden = true;
    const u = document.createElement('input'); u.type = 'email'; u.autocomplete = 'username'; u.value = sbUserEmail; u.hidden = true;   // so the phone's password list knows whose it is
    const i = document.createElement('input'); i.type = 'password'; i.className = 'inp'; i.autocomplete = 'new-password'; i.maxLength = 72; i.required = true; i.placeholder = 'New password'; i.setAttribute('aria-label', 'New password');
    const s = document.createElement('button'); s.type = 'submit'; s.className = 'btn dark'; s.textContent = 'Save';
    const m = document.createElement('div'); m.className = 'pwsay'; m.setAttribute('aria-live', 'polite');
    f.append(u, i, s, m); info.appendChild(f);
    b.onclick = () => { f.hidden = !f.hidden; i.value = ''; m.textContent = 'At least 8 characters.'; if (!f.hidden) i.focus(); };
    f.onsubmit = async e => { e.preventDefault(); if (s.disabled) return; s.disabled = true; m.textContent = 'Saving\u2026'; const bad = await pwSave(i.value); s.disabled = false;
      m.textContent = bad ? bad.join(' ') : 'Password saved.'; if (bad) { try { window.__uiErr && window.__uiErr(); } catch (e) {} } else { i.value = ''; i.blur(); } };
    return b;
  }

  // Delete account (Sisi, 17 Dec 2026; the App Store asks for it, guideline 5.1.1(v)): two taps, then the server
  // (functions/agents, kind 'delete-me') removes every row you own and your login. Nothing comes back.
  function deleteButton() {
    const b = document.createElement('button'); b.type = 'button'; b.className = 'btn'; b.textContent = 'Delete account';
    let armed = 0, busy = false;
    b.onclick = async () => {
      if (busy) return;
      if (!armed) { b.textContent = 'Tap again: all gone'; armed = setTimeout(() => { armed = 0; b.textContent = 'Delete account'; }, 5000); return; }
      clearTimeout(armed); armed = 0; busy = true; b.textContent = 'Deleting\u2026';
      let ok = false;
      try { const { data, error } = await sb.functions.invoke('agents', { body: { kind: 'delete-me' } }); ok = !error && data && data.ok; } catch (e) {}
      if (!ok) { busy = false; b.textContent = 'Didn\u2019t work. Try again'; return; }
      try { await sb.auth.signOut({ scope: 'local' }); } catch (e) {}
      try { localStorage.clear(); } catch (e) {}
      setTimeout(() => location.reload(), 250);
    };
    return b;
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
      console.warn('[garden] invite only', error); return ['No email went out.', 'Try again in a minute.']; }
    // Supabase refuses a new email that comes too soon: the last one still works, but nothing new went out, so the resend
    // must not say "New code sent!" (13 Dec 2026)
    if (error && /only request this (once|after)|seconds/i.test(error.message || '')) { setSent(email); return 'soon'; }
    if (error) { console.warn('[garden] login link', error); return (/rate|limit|too many/i.test(error.message || '') || error.status === 429) ? ['No email went out.', 'Too many this hour.'] : /invalid|validate/i.test((error.code || '') + ' ' + (error.message || '')) ? ['No email went out.', 'Check the address.'] : ['No email went out.', 'Try again in a minute.']; }
    setSent(email); return '';
  }
  /* ---------- one way in (Sisi, 6 Dec 2026, evening: "make sign up easier, no password"): your email, a code, the garden.
     New players and old ones alike; Enter in the field does the same as the button. ---------- */
  const gBusy = v => { gBtn.disabled = v; };
  async function codeFlow(email) {
    if (waitLeft(email)) { setPending(email); askCode(email); return; }
    gMsg.classList.remove('one'); gMsg.style.fontSize = '';   // a message after the first line may wrap (it ran past the card)
    gBusy(true); gSay('Sending…');
    let bad = await sendMail(email); if (bad === 'soon') bad = '';   /* the code from the email just before still works */
    gBusy(false);
    if (bad) { gSay(...bad); try { window.__uiErr && window.__uiErr(); } catch (e) {} return; }
    setPending(email); askCode(email);
  }
  gForm.addEventListener('submit', async e => {
    e.preventDefault();
    const email = gEmail.value.trim(); if (!email) return;
    try { clearTimeout(alpT); alpHop(2); } catch (e) {}   // the alpaca is happy someone is coming
    if (gMode === 'pw') await pwIn(email); else if (gMode === 'new') await pwNew(); else await codeFlow(email);
  });
  /* ---------- a password as another way in (Sisi, 28 Dec 2026: "auch mit Passwort"). The same card in three shapes (gMode):
     '' = email and a code, 'pw' = email and password, 'new' = choose one. Nobody signs up with a password alone: no
     password yet, or forgotten, is the same step: a code by email, then you choose one (pwWant). In the garden: Help, "Password". ---------- */
  const gPw = $('gPw'), gPwL = $('gPwL'); let gMode = '', pwWant = false, pwSess = null;
  function gModeSet(m) {
    gMode = m; gPw.hidden = !m; gPw.required = !!m; gPw.value = ''; gEmail.hidden = m === 'new';
    gPw.autocomplete = m === 'new' ? 'new-password' : 'current-password'; gPw.placeholder = m === 'new' ? 'New password' : 'Password'; gPw.setAttribute('aria-label', gPw.placeholder);
    gBtn.textContent = m === 'new' ? 'Save password' : m ? 'Enter the garden' : 'Email me a code';
    gPwL.textContent = m === 'new' ? 'Not now' : m ? 'No password? Get a code' : 'Use a password';
  }
  const gOops = (...l) => { gSay(...l); try { window.__uiErr && window.__uiErr(); } catch (e) {} };
  gPwL.addEventListener('click', async e => {
    e.preventDefault(); if (gBtn.disabled) return;
    if (gMode === 'new') { pwDone(); return; }
    if (!gMode) { pwWant = false; gModeSet('pw'); gSay('Welcome back!', 'Email and password.'); (gEmail.value.trim() ? gPw : gEmail).focus(); return; }
    pwWant = true; gModeSet(''); const email = gEmail.value.trim();
    if (email && gEmail.checkValidity()) await codeFlow(email); else { gSay('Enter your email.', 'I\u2019ll send you a code.'); gEmail.focus(); }
  });
  async function pwIn(email) {
    gBusy(true); gSay('Checking\u2026');
    let r; try { r = await sb.auth.signInWithPassword({ email, password: gPw.value }); } catch (e) { r = { error: e }; }
    gBusy(false); const er = r.error;
    if (er) {
      if (er.status === 429 || /rate|too many/i.test(er.message || '')) gOops('Too many tries.', 'Wait a minute.');
      else if (er.status === 400 || er.code === 'invalid_credentials') { gPw.value = ''; gOops('That didn\u2019t match.', 'Try again or get a code.'); }
      else { console.warn('[garden] password', er.code || er.message); gOops('That didn\u2019t work.', 'Try again in a minute.'); }
      return;
    }
    clearPending(); if (r.data && r.data.session) { sbUserEmail = r.data.session.user.email || ''; launch(r.data.session); }
  }
  // saves a password for the signed-in player: '' when done, else what to say
  async function pwSave(pw) {
    if (pw.length < 8) return ['Too short.', 'At least 8 characters.'];
    let er; try { er = (await sb.auth.updateUser({ password: pw })).error; } catch (e) { er = e; }
    if (!er || er.code === 'same_password') return '';
    console.warn('[garden] set password', er.code || er.message);
    if (er.code === 'weak_password') return ['Too easy to guess.', 'Try a longer one.'];
    if (er.code === 'reauthentication_needed' || er.code === 'session_expired') return ['Sign out first.', 'Then come in with a code.'];
    return ['That didn\u2019t work.', 'Try again in a minute.'];
  }
  function pwAsk(session) {
    pwSess = session; gate.hidden = false; gCode.hidden = true; gate.querySelector('.gcard').classList.remove('code'); $('gAlt').hidden = true; $('gCount').hidden = true;
    gForm.hidden = false; gEmail.value = codeEmail; gModeSet('new'); gSay('Choose a password.', 'At least 8 characters.'); setTimeout(() => { try { gPw.focus(); } catch (e) {} }, 50);
  }
  function pwDone() { const s = pwSess; pwSess = null; pwWant = false; if (s) launch(s); }
  async function pwNew() {
    gBusy(true); gSay('Saving\u2026'); const bad = await pwSave(gPw.value); gBusy(false);
    if (bad) gOops(...bad); else pwDone();
  }
  /* ---------- code login: type the code where you play, so this device stays signed in ---------- */
  const gCode = $('gCode'), gTok = $('gTok'), gTokBtn = $('gTokBtn'), gBack = $('gBack');
  const PEND = 'garden-pending';
  function setPending(email) { try { localStorage.setItem(PEND, JSON.stringify({ email, t: Date.now(), pw: pwWant ? 1 : 0 })); } catch (e) {} }
  function getPending() { try { const p = JSON.parse(localStorage.getItem(PEND) || 'null'); if (!p || !p.email || Date.now() - p.t >= 3600000) return ''; pwWant = !!p.pw; return p.email; } catch (e) { return ''; } }
  function clearPending() { try { localStorage.removeItem(PEND); } catch (e) {} }
  let codeEmail = '';
  const gResend = $('gResend'); let resendT = 0;
  function tickResend() {
    clearTimeout(resendT); const left = waitLeft(codeEmail);
    gResend.textContent = left ? 'Resend code in ' + left + 's' : 'Resend code';
    gResend.classList.toggle('off', !!left); if (left) resendT = setTimeout(tickResend, 1000);
  }
  gResend.addEventListener('click', async e => {
    e.preventDefault(); if (waitLeft(codeEmail) || !codeEmail) return;
    gSay('Sending…'); const bad = await sendMail(codeEmail);
    gHead(bad && bad !== 'soon');
    gSay(...(bad === 'soon' ? ['Not sent yet.', 'Try again in a minute.'] : bad || ['New code sent!', 'Use the latest code.', gChip(codeEmail)])); tickResend();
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
  // no "You've got mail!" over a mail that never went out
  const gHead = failed => { gate.querySelector('.gh').textContent = failed ? 'No mail yet' : 'You\u2019ve got mail!'; };
  function askCode(email, note) {
    gHead(false);
    codeEmail = email; gate.hidden = false; gateArt(); gForm.hidden = true; $('gAlt').hidden = true; gCode.hidden = false; gMsg.classList.remove('one'); gMsg.style.fontSize = '';   // the one-line rule is for the first screen only (it pushed this text past the card)
    gate.querySelector('.gcard').classList.add('code'); envDraw();
    if (note) gSay(...note);
    else gSay('I sent a login code to', gChip(email));
    tickResend();
    gTok.value = ''; boxPaint(); setTimeout(() => { try { gTok.focus(); } catch (e) {} }, 50);
  }
  gBack.addEventListener('click', e => { e.preventDefault(); clearPending(); pwWant = false; gModeSet(''); gCode.hidden = true; gate.querySelector('.gcard').classList.remove('code'); showGate(GATE_HI, true); });
  // the login code's length: Supabase, Authentication, Email, "Email OTP Length" (Sisi, 13 Dec 2026: 6, the shortest
  // Supabase allows). Change both together: the boxes, the input's limit, the auto-send and the check below follow it
  const CODE_LEN = 6;
  // one box per digit over one real input (so the phone's "code from Mail" suggestion and pasting still work); the box you
  // are on glows, the full code goes in by itself
  const gBoxes = $('gBoxes'), gBx = [...gBoxes.querySelectorAll('.gbx')];
  gTok.maxLength = CODE_LEN; gTok.setAttribute('aria-label', 'The ' + CODE_LEN + '-digit code from the email');
  while (gBx.length < CODE_LEN) { const b = document.createElement('span'); b.className = 'gbx'; gBoxes.appendChild(b); gBx.push(b); }
  while (gBx.length > CODE_LEN) gBx.pop().remove();
  gBx.forEach((b, i) => b.classList.toggle('mid', i === (CODE_LEN >> 1) - 1));   // the code in two halves
  function boxPaint() {
    const v = gTok.value.replace(/\D/g, '').slice(0, CODE_LEN); if (gTok.value !== v) gTok.value = v;
    const f = document.activeElement === gTok;
    gBx.forEach((b, i) => { b.textContent = v[i] || ''; b.classList.toggle('on', f && i === Math.min(v.length, CODE_LEN - 1)); });
    return v; }
  // typed, pasted or suggested by the phone: the code goes in as soon as it is complete
  const tokGo = () => { if (gTokBtn.disabled) return; try { gCode.requestSubmit(); } catch (e) { gTokBtn.click(); } };
  gTok.addEventListener('input', () => { if (boxPaint().length === CODE_LEN) tokGo(); });
  gTok.addEventListener('focus', boxPaint); gTok.addEventListener('blur', boxPaint);
  gBoxes.addEventListener('pointerdown', () => setTimeout(() => { try { gTok.focus(); } catch (e) {} }, 0));
  // the envelope sticker: drawn in pixels, with a white sticker edge like the game's stickers
  let envDone = false;
  function envDraw() {
    // Sisi's own envelope (13 Dec 2026), every pixel of her picture kept, its colours moved onto Garden 72 (Sisi: "same detail
    // but colours more vibing to the rest"): ink outline, paper and skin-tone creams, the game's rose heart, lawn greens.
    // 33 x 24 art pixels, 3 CSS px each, drawn like the game's other pixel art
    if (envDone) return; envDone = true;
    const P = { k: '#2a2430', D: '#3c8a3a', G: '#4f9e43', g: '#7dc46c', l: '#8fd17c', q: '#c96f6f', b: '#dab78c', r: '#e8506c', u: '#eab892', y: '#f2d16b', h: '#f4a7b9', p: '#f6ead2', t: '#f7d3b5', s: '#fde4d0', w: '#fffdf7' },
      M = ['..kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..',
      '.kpppppppppppppppppppppppppppppk.',
      'kppwwpwwwwpppppppppppppppppppptpk',
      'kppppwwwppppppppppppppppppppspptk',
      'kkpppwwppppppppppppppppppppppppkk',
      'kukpppppppppppppppppppppppppppkuk',
      'kutkpppppppppppppppppppppppppkttk',
      'ktutkpppppppppppppppppppppptkuttk',
      'kttttkkpppppppppppppppppppkkttttk',
      'ktpstttkpppppkkkpkkkpppppkuttpptk',
      'ktpppttukpppkhrrkrrrkpppktttppptk',
      'ktpppppttkppkhrrrrrrkppkutppppptk',
      'kppppppsttkkkrrrrrrrkkkutpppppptk',
      'kpgpppppptutkrrrrrrrktupppppppgpk',
      'kpGlppppptppukrrrrrktpptppppplgtk',
      'kplGpppptpppptkrrrkuppppuppppGgtk',
      'kpppshutpppppstkqktppppppthhplppk',
      'kpgtDhqsppppppppkpppppppppqhDpgpk',
      'kpGGhyhqpppppppppppppppppqhyhGGpk',
      'kpphqhqsggpppppppppppppgGsqhqhppk',
      'kppubqupGbgGpppppppppGGyGphqbuppk',
      'kuupppppGGpGgpppppppgGpDGppppsuuk',
      '.kutttttttttttttttttttttttttttuk.',
      '..kkkkkkkkkkkkkkkkkkkkkkkkkkkkk..'];
    const c = document.createElement('canvas'); c.width = 33; c.height = 24; c.setAttribute('aria-hidden', 'true');
    const x = c.getContext('2d');
    M.forEach((r, j) => [...r].forEach((ch, i) => { if (P[ch]) { x.fillStyle = P[ch]; x.fillRect(i, j, 1, 1); } }));
    c.style.width = '99px'; c.style.height = '72px'; c.style.display = 'block';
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
    const token = gTok.value.replace(/\D/g, ''); if (token.length !== CODE_LEN) { gSay('Enter all ' + CODE_LEN + ' digits.'); try { window.__uiErr && window.__uiErr(); } catch (e) {} return; }
    gTokBtn.disabled = true; gSay('Checking…');
    let { data, error } = await sb.auth.verifyOtp({ email: codeEmail, token, type: 'email' });
    // a brand-new account gets the sign-up email, whose code is a signup code
    if (error) { const r2 = await sb.auth.verifyOtp({ email: codeEmail, token, type: 'signup' }); if (!r2.error) { data = r2.data; error = null; } }
    gTokBtn.disabled = false;
    if (error) { console.warn('[garden] code', error); gTok.value = ''; boxPaint(); try { window.__uiErr && window.__uiErr(); } catch (e) {} gSay(...(/rate|too many/i.test(error.message || '') || error.status === 429 ? ['Too many tries.', 'Wait a minute.'] : ['That code didn\u2019t work.', 'Check it or resend.'])); return; }
    clearPending();
    if (data && data.session) { sbUserEmail = data.session.user.email || ''; if (pwWant) pwAsk(data.session); else launch(data.session); }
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
    if (IOS_APP) { if (ex.apple && appleNative()) appleFirst(); return; }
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
    if (error || !data || !data.url) { console.warn('[garden] oauth', error); gSay('That didn\u2019t work.', 'Please try again.'); try { window.__uiErr && window.__uiErr(); } catch (e) {} return; }
    if (!app) { location.href = data.url; return; }
    gSay('Finish in the new window.', 'Then come back here.');
    if (!window.open(data.url, '_blank')) location.href = data.url;
    watchTicket();
  }
  /* In the iOS app Sign in with Apple is native (the app's AppleLogin plugin): Face ID, then Apple's token goes to Supabase.
     The app shows it first, the email code stays below as the other way in. */
  const appleNative = () => { try { return !!(IOS_APP && window.Capacitor.isPluginAvailable && window.Capacitor.isPluginAvailable('AppleLogin')); } catch (e) { return false; } };
  function appleFirst() {
    const ga = $('gAlt'), gb = $('gApple'), card = gate.querySelector('.gcard'); if (!ga || !gb || !card) return;
    $('gGoogle').hidden = true; gb.hidden = false; gb.classList.add('gapple'); gb.innerHTML = '<span class="gaLogo">\uf8ff</span><span>Continue with Apple</span>';
    ga.insertBefore(gb, ga.firstChild); ga.classList.add('top'); card.insertBefore(ga, gForm); altOn = true; $('gBtn').classList.remove('dark'); $('gBtn').classList.add('galt');
    GATE_HI = ['Sign in with Apple', 'or with an email code.']; if (!gForm.hidden) { ga.hidden = false; gSay(...GATE_HI); }
  }
  async function appleSignIn() {
    const a = new Uint8Array(16); crypto.getRandomValues(a); const raw = Array.from(a, b => b.toString(16).padStart(2, '0')).join('');
    const hash = Array.from(new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(raw))), b => b.toString(16).padStart(2, '0')).join('');
    let res; try { res = await window.Capacitor.Plugins.AppleLogin.signIn({ nonce: hash }); }
    catch (e) { if (!/cancel/i.test((e && (e.code || e.message)) || '')) { console.warn('[garden] apple', e); gSay('That didn\u2019t work.', 'Please try again.'); } return; }
    gSay('Checking…');
    const { data, error } = await sb.auth.signInWithIdToken({ provider: 'apple', token: res.token, nonce: raw });
    if (error) { console.warn('[garden] apple token', error); gSay('That didn\u2019t work.', 'Please try again.'); try { window.__uiErr && window.__uiErr(); } catch (e) {} return; }
    if (data && data.session) { sbUserEmail = data.session.user.email || ''; launch(data.session); }
  }
  $('gGoogle').addEventListener('click', () => oauth('google'));
  $('gApple').addEventListener('click', () => appleNative() ? appleSignIn() : oauth('apple'));
  let watching = 0;
  async function pickUp() {
    const h = getTicket(); if (!h || launched) { clearInterval(watching); watching = 0; return; }
    try {
      const { data: rt } = await sb.rpc('take_handoff', { h });
      if (typeof rt === 'string' && rt) { dropTicket(); clearInterval(watching); watching = 0; const { error } = await sb.auth.refreshSession({ refresh_token: rt }); if (error) showGate(['That sign-in didn\u2019t work.', 'Please try again.'], true); }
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
    showGate(error ? ['That didn\u2019t work.', 'Open the app and try again.'] : ['You\u2019re signed in.', 'Go back to the app.'], false);
  }
  // signed in through a ticket: hand it over, unless this already is the app that made the ticket
  const ownTicket = !!handoffIn && standalone() && getTicket() === handoffIn;
  const forApp = session => !!handoffIn && !!session && !ownTicket;
  if (ownTicket) { dropTicket(); try { history.replaceState(null, '', location.pathname + location.hash); } catch (e) {} }

  sb.auth.onAuthStateChange((ev, session) => { if (forApp(session)) { handOver(session); return; } if (session) { sbUserEmail = session.user.email || ''; if (!pwWant) launch(session); } });   // pwWant: first the new password, then the garden
  /* the link in the login email (Sisi, 27 Dec 2026: in the app it opened the browser): the Supabase template points at
     this site with ?token_hash=...&type=email|signup; the iOS app opens such links itself (Universal Link,
     .well-known/apple-app-site-association), and the page signs in here without a code */
  const linkQ = new URLSearchParams(location.search), linkHash = linkQ.get('token_hash');
  if (linkHash && /^[\w-]{8,200}$/.test(linkHash)) {
    const t0 = linkQ.get('type') === 'signup' ? 'signup' : 'email';
    linkQ.delete('token_hash'); linkQ.delete('type');
    try { history.replaceState(null, '', location.pathname + (linkQ.toString() ? '?' + linkQ : '') + location.hash); } catch (e) {}
    (async () => {
      let { error } = await sb.auth.verifyOtp({ token_hash: linkHash, type: t0 });
      if (error) { const r2 = await sb.auth.verifyOtp({ token_hash: linkHash, type: t0 === 'email' ? 'signup' : 'email' }); error = r2.error; }
      if (error) { const { data } = await sb.auth.getSession(); if (data && data.session) return; const pe = getPending(); if (pe) askCode(pe, ['That link has expired.', 'Use the latest code.']); else showGate(['That link has expired.', 'Ask for a new code.'], true); }
      else clearPending();
    })();
  } else
  sb.auth.getSession().then(({ data }) => {
    const s = data && data.session;
    if (s && forApp(s)) handOver(s);
    else if (s) { clearPending(); sbUserEmail = s.user.email || ''; launch(s); }
    else if (getTicket()) { showGate(['Finish in the new window.', 'Then come back here.'], true); watchTicket(); pickUp(); }
    else if (!/access_token|error_description/.test(location.hash)) { const pe = getPending(); if (pe) askCode(pe); else { showGate(GATE_HI, true); showInvite(); } }
    else if (/error_description/.test(location.hash)) { const pe = getPending(); try { history.replaceState(null, '', location.pathname + location.search); } catch (e) {} if (pe) askCode(pe, ['That link has expired.', 'Use the latest code.']); else showGate(['That link has expired.', 'Ask for a new code.'], true); }
  });
})();
