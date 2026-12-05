/* Sisi's Garden on CrazyGames (and any other portal): the game runs on its own, without the Supabase login.
   - A tiny stand-in for supabase-js: the game's documents live in one saved object instead of the database. On
     CrazyGames that object goes into the SDK's Data module, so a player signed in to CrazyGames gets their garden on
     every device; a guest keeps it in this browser. Nobody else can read it.
   - No live channels: you play alone (no chat, no visitors, no friends).
   - AI features of the edge function are off here; only the anonymous play counter and the idea box go out (window.__play).
   - window.__plat: what the game asks the portal for (start of play, pauses, ads, mute, the player's name). */
(()=>{
  const KEY = 'garden-solo', SDK = () => (window.CrazyGames && window.CrazyGames.SDK) || null;
  window.__solo = true;
  document.documentElement.classList.add('solo');

  /* ---------- the portal ---------- */
  let sdkOk = false, env = 'none';
  const boot = (async () => {
    const s = SDK(); if (!s) return;
    try { await Promise.race([s.init(), new Promise((_, no) => setTimeout(() => no(new Error('slow')), 5000))]); sdkOk = true; env = s.environment || 'crazygames'; }
    catch (e) { console.warn('[garden] portal SDK', e && e.message || e); }
    try { if (sdkOk) s.game.loadingStart(); } catch (e) {}
  })();

  /* ---------- storage: one object {uid, docs:{path:data}} ---------- */
  let st = null, saveT = 0;
  const dataMod = () => { const s = SDK(); return sdkOk && s && s.data && env !== 'disabled' ? s.data : null; };
  function read() {
    let raw = null;
    try { const d = dataMod(); raw = d ? d.getItem(KEY) : null; } catch (e) {}
    if (raw == null) { try { raw = localStorage.getItem(KEY); } catch (e) {} }
    try { const o = JSON.parse(raw || 'null'); if (o && typeof o === 'object' && o.docs && /^solo-[\w]{6,40}$/.test(o.uid || '')) return o; } catch (e) {}
    const a = new Uint8Array(9); crypto.getRandomValues(a);
    return { v: 1, uid: 'solo-' + Array.from(a, b => b.toString(16).padStart(2, '0')).join(''), docs: {} };
  }
  function flush() {
    clearTimeout(saveT); saveT = 0; if (!st) return;
    const j = JSON.stringify(st);
    let put = false; try { const d = dataMod(); if (d) { d.setItem(KEY, j); put = true; } } catch (e) { console.warn('[garden] save', e); }
    if (!put) { try { localStorage.setItem(KEY, j); } catch (e) {} }
  }
  const later = () => { if (!saveT) saveT = setTimeout(flush, 800); };
  addEventListener('pagehide', flush); document.addEventListener('visibilitychange', () => { if (document.hidden) flush(); });
  const ready = boot.then(() => { st = read(); return st; });

  /* ---------- the supabase-js subset the bridge uses ---------- */
  const clone = o => JSON.parse(JSON.stringify(o));
  const rx = v => new RegExp('^' + v.replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*') + '$');
  const jv = (r, k) => { if (k.indexOf('->>') < 0) return r[k]; const [c, f] = k.split('->>'); const o = r[c] || {}; return o[f] == null ? null : String(o[f]); };
  const sub = (a, b) => Array.isArray(b) ? Array.isArray(a) && b.every(x => a.some(y => sub(y, x))) : b && typeof b === 'object' ? a && typeof a === 'object' && Object.keys(b).every(k => sub(a[k], b[k])) : a === b;
  function q() {
    let path = null, lk = null, nlk = null, single = false, lim = 0, sel = '';
    const xs = [];
    const rows = () => Object.keys(st.docs).map(p => ({ path: p, data: st.docs[p], owner: st.uid }));
    const api = {
      select(c) { sel = c || ''; return api; }, order() { return api; }, limit(n) { lim = n; return api; }, maybeSingle() { single = true; return api; },
      eq(k, v) { if (k === 'path') path = v; else xs.push(r => jv(r, k) === v); return api; },
      like(k, v) { lk = rx(v); return api; }, not(k, op, v) { if (op === 'like') nlk = rx(v); return api; },
      in(k, arr) { xs.push(r => arr.includes(r[k])); return api; }, contains(k, o) { xs.push(r => sub(r[k], o)); return api; },
      ilike(k, v) { const re = new RegExp('^' + v.replace(/\\([%_\\])/g, '$1').replace(/[.*+?^${}()|[\]\\]/g, '\\$&').replace(/%/g, '.*') + '$', 'i'); xs.push(r => { const x = jv(r, k); return x != null && re.test(x); }); return api; },
      upsert(row) {
        // the garden keeper's claim belongs to the real database, never to a portal player
        if (!row || !row.path || row.path === 'app/owner' || row.path.startsWith('app/')) return Promise.resolve({ error: { message: 'not here' } });
        st.docs[row.path] = clone(row.data); later(); return Promise.resolve({ error: null });
      },
      then(res, rej) {
        let out;
        const shape = r => { const o = { data: clone(r.data) }; if (/s:data->saved/.test(sel)) o.s = r.data && r.data.saved; if (/path/.test(sel)) o.path = r.path; return o; };
        if (single) { const d = path != null ? st.docs[path] : undefined; out = { data: d === undefined ? null : shape({ path, data: d }), error: null }; }
        else { let L = rows().filter(r => (path == null || r.path === path) && (!lk || lk.test(r.path)) && !(nlk && nlk.test(r.path)) && xs.every(x => x(r))).map(shape); if (lim) L = L.slice(0, lim); out = { data: L, error: null }; }
        return Promise.resolve(out).then(res, rej);
      },
    };
    return api;
  }
  // live channels: nobody else is here, but the game may still open them
  function channel() {
    let own = null;
    const c = { state: 'joining', on() { return c; },
      subscribe(cb) { setTimeout(() => { c.state = 'joined'; try { cb && cb('SUBSCRIBED'); } catch (e) {} }, 30); return c; },
      send() { return Promise.resolve('ok'); }, track(p) { own = p; return Promise.resolve('ok'); }, untrack() { own = null; return Promise.resolve('ok'); },
      presenceState() { return {}; }, unsubscribe() { return Promise.resolve('ok'); } };
    return c;
  }
  let session = null;
  window.supabase = { createClient() { return {
    auth: {
      getSession: async () => { await ready; session = session || { user: { id: st.uid, email: '' }, access_token: '' }; return { data: { session }, error: null }; },
      onAuthStateChange() { return { data: { subscription: { unsubscribe() {} } } }; },
      signOut: async () => ({ error: null }), refreshSession: async () => ({ data: { session }, error: null }), stopAutoRefresh() {},
      signInWithOtp: async () => ({ error: { message: 'not here' } }), verifyOtp: async () => ({ data: {}, error: { message: 'not here' } }),
      signInWithOAuth: async () => ({ data: null, error: { message: 'not here' } }),
    },
    from: () => q(),
    rpc: async () => ({ data: null, error: { message: 'not here' } }),
    // AI and email features need an account on the real server: here they are simply off
    functions: { invoke: async () => ({ data: { error: 'off' }, error: null }) },
    channel, removeChannel() {}, removeAllChannels() {},
  }; } };

  /* ---------- audio: one switch for every sound (portal mute setting, and silence while an ad plays) ---------- */
  const ACS = new Set(); let quietWhy = { ad: false, set: false };
  const quiet = () => quietWhy.ad || quietWhy.set;
  ['AudioContext', 'webkitAudioContext'].forEach(n => {
    const A = window[n]; if (!A) return;
    const W = function (...a) { const c = new A(...a); ACS.add(c); if (quiet()) { try { c.suspend(); } catch (e) {} } return c; };
    W.prototype = A.prototype; window[n] = W;
    const res = A.prototype.resume; if (res && !A.prototype.__soloRes) { A.prototype.__soloRes = 1; A.prototype.resume = function () { return quiet() ? Promise.resolve() : res.apply(this, arguments); }; }
  });
  function applyQuiet() { ACS.forEach(c => { try { if (quiet()) c.suspend(); else if (c.state === 'suspended') c.resume(); } catch (e) {} }); }

  /* ---------- what the game asks the portal ---------- */
  let playing = false, started = false, adOpen = false;
  const P = window.__plat = {
    solo: true, name: 'crazygames',
    ads: !!window.GARDEN_ADS,            // ads stay off until CrazyGames moves the game to its full launch
    ready: () => ready,
    // the first frame of the garden is on screen
    start() { if (started) return; started = true; boot.then(() => { const s = SDK(); if (!sdkOk || !s) return; try { s.game.loadingStop(); } catch (e) {} P.play(true); try { const m = s.game.settings && s.game.settings.muteAudio; quietWhy.set = !!m; applyQuiet(); s.game.addSettingsChangeListener(v => { quietWhy.set = !!(v && v.muteAudio); applyQuiet(); }); } catch (e) {} }); },
    // in play / on a break (a panel, the wardrobe, a menu): the portal uses this for its numbers and for when ads may come
    play(on) { on = !!on; if (on === playing || !started) return; playing = on; const s = SDK(); if (!sdkOk || !s) return; try { on ? s.game.gameplayStart() : s.game.gameplayStop(); } catch (e) {} },
    // a natural break (a round is over): the portal may show a short ad, then cb() runs. Never during play.
    breakTime(cb) {
      const done = () => { adOpen = false; quietWhy.ad = false; applyQuiet(); try { cb && cb(); } catch (e) {} };
      if (adOpen) return;   // one ad at a time: a second tap while it plays does nothing
      const s = SDK(); if (!P.ads || !sdkOk || !s) return done();
      adOpen = true;
      try { s.ad.requestAd('midgame', { adStarted: () => { quietWhy.ad = true; applyQuiet(); }, adFinished: done, adError: done }); } catch (e) { done(); }
    },
    // the player chose to watch a video for a reward: ok() only after it finished
    rewarded(ok, no) {
      const s = SDK(); if (!P.ads || !sdkOk || !s || adOpen) { try { no && no('none'); } catch (e) {} return; }
      adOpen = true;
      const end = f => { adOpen = false; quietWhy.ad = false; applyQuiet(); try { f && f(); } catch (e) {} };
      try { s.ad.requestAd('rewarded', { adStarted: () => { quietWhy.ad = true; applyQuiet(); }, adFinished: () => end(ok), adError: e => end(() => no && no(e)) }); } catch (e) { end(() => no && no(e)); }
    },
    async adblock() { const s = SDK(); if (!sdkOk || !s) return true; try { return !!(await s.ad.hasAdblock()); } catch (e) { return false; } },
    // something worth celebrating (sparingly): the portal shows a little party around the game
    happy() { const s = SDK(); if (sdkOk && s) { try { s.game.happytime(); } catch (e) {} } },
    // the CrazyGames name of a signed-in player, to start the avatar with (null for guests)
    async user() { await boot; const s = SDK(); if (!sdkOk || !s || !s.user) return null; try { return await s.user.getUser(); } catch (e) { return null; } },
    device() { try { const s = SDK(); const i = sdkOk && s && s.user && s.user.systemInfo; return i && i.device && i.device.type || ''; } catch (e) { return ''; } },
    flush,
  };
  // a CrazyGames account signed in or out while playing: its own saved garden belongs on screen
  boot.then(() => { const s = SDK(); if (!sdkOk || !s || !s.user || !s.user.addAuthListener) return; try { s.user.addAuthListener(() => { flush(); setTimeout(() => location.reload(), 300); }); } catch (e) {} });
})();
