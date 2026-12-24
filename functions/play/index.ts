// Sisi's Garden: players' signals (Sisi, 5 Dec 2026, tips from a developer who launched on CrazyGames).
// Works without an account (portal players have none), so it is deployed with --no-verify-jwt and stores nothing that
// points to a person: no user id, no IP, no name.
//   POST {kind:'ev', p, d, s:[steps]}  a new player reached these steps: counters per day, platform (web/cg) and device.
//   POST {kind:'pl', p, d, s:[places]} a player (new or not) spent time in these places today, sent once per place a day
//                                       (Sisi, 10 Dec 2026: which places are used decides what stays in front).
//   POST {kind:'vote', p, d, id, o}    a vote on what the gardeners build next: one counter per option.
//   POST {kind:'idea', p, d, text}     an idea for the garden: stored where only the keeper can read it (admin.html).
//   GET  ?stats=1                       the totals of the last 14 days, the votes and how many ideas came in (counts only,
//                                       so the team can read them every day).
// Counters are split over 8 rows per day so players saving at the same moment rarely overwrite each other.
// Limits keep the database small even if someone hammers it: per day 200,000 steps, 20,000 votes, 300 ideas for everyone,
// and a short memory per connection (not stored) that drops bursts.
import { createClient } from 'npm:@supabase/supabase-js@2';

const SB_URL = Deno.env.get('SUPABASE_URL')!;
const SRV = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const OWNER = 'b813b566-08f0-40c8-b392-6cc38a770940';
const STEPS = ['open', 'name', 'move', 'sow', 'harvest', 'deliver', 'plant', 'water', 'cottage', 'map', 'place', 'fish', 'coin', 'min3', 'min10', 'min30', 'd1', 'back', 'd7'];
const PLACES = ['garden', 'visit', 'home', 'kitchen', 'arcade', 'booth', 'treehouse', 'forest', 'cafe', 'desk', 'island', 'thought', 'group', 'safari'];
const SHARDS = 8, EV_PER_DAY = 200000, VOTE_PER_DAY = 20000, IDEA_PER_DAY = 300;
const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
};
const out = (b: unknown, s = 200, extra: Record<string, string> = {}) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, 'Content-Type': 'application/json', ...extra } });
const day = (t = Date.now()) => new Date(t).toISOString().slice(0, 10);
const admin = createClient(SB_URL, SRV, { auth: { persistSession: false } });

// bursts from one connection (kept in memory for a minute only, never written anywhere)
const seen = new Map<string, number[]>();
function burst(req: Request, n: number): boolean {
  const ip = ((req.headers.get('x-forwarded-for') || '').split(',')[0] || '').trim() || '?';
  const now = Date.now(), L = (seen.get(ip) || []).filter(t => now - t < 60000);
  L.push(now); seen.set(ip, L);
  if (seen.size > 5000) seen.clear();
  return L.length > n;
}
async function get(path: string) { const { data } = await admin.from('docs').select('data').eq('path', path).maybeSingle(); return (data?.data || null) as any; }
async function put(path: string, data: unknown) { return await admin.from('docs').upsert({ path, owner: OWNER, data, updated_at: new Date().toISOString() }); }
// one daily total per kind, to enforce the limits
async function underCap(kind: string, n: number, cap: number) {
  const path = 'app/play-usage/' + day(), u = (await get(path)) || {};
  if ((u[kind] || 0) + n > cap) return false;
  await put(path, { ...u, [kind]: (u[kind] || 0) + n });
  return true;
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });

  if (req.method === 'GET') {
    if (new URL(req.url).searchParams.get('stats') !== '1') return out({ error: 'bad' }, 400);
    const since = day(Date.now() - 13 * 864e5);
    const { data: rows } = await admin.from('docs').select('path,data').like('path', 'app/funnel/%').gte('path', 'app/funnel/' + since).limit(14 * SHARDS + 20);
    const days: Record<string, any> = {};
    for (const r of rows || []) {
      const d = String(r.path).split('/')[2]; const tgt = days[d] || (days[d] = {});
      for (const p in (r.data || {})) for (const dv in (r.data[p] || {})) for (const s in (r.data[p][dv] || {})) {
        const a = tgt[p] || (tgt[p] = {}), b = a[dv] || (a[dv] = {}); b[s] = (b[s] || 0) + (Number(r.data[p][dv][s]) || 0);
      }
    }
    const { data: vrows } = await admin.from('docs').select('path,data').like('path', 'app/votes/%').limit(200);
    const votes: Record<string, any> = {};
    for (const r of vrows || []) { const id = String(r.path).split('/')[2]; const v = votes[id] || (votes[id] = {});
      for (const o in (r.data || {})) for (const p in (r.data[o] || {})) v[o] = (v[o] || 0) + (Number(r.data[o][p]) || 0); }
    const { data: urows } = await admin.from('docs').select('path,data').like('path', 'app/play-usage/%').gte('path', 'app/play-usage/' + since).limit(20);
    const ideas: Record<string, number> = {};
    for (const r of urows || []) ideas[String(r.path).split('/')[2]] = Number(r.data?.idea) || 0;
    const { data: prows } = await admin.from('docs').select('path,data').like('path', 'app/places/%').gte('path', 'app/places/' + since).limit(14 * SHARDS + 20);
    const places: Record<string, any> = {};
    for (const r of prows || []) {
      const d = String(r.path).split('/')[2]; const tgt = places[d] || (places[d] = {});
      for (const p in (r.data || {})) for (const dv in (r.data[p] || {})) for (const s in (r.data[p][dv] || {})) {
        const a = tgt[p] || (tgt[p] = {}), b = a[dv] || (a[dv] = {}); b[s] = (b[s] || 0) + (Number(r.data[p][dv][s]) || 0);
      }
    }
    return out({ steps: STEPS, days, votes, ideas, places }, 200, { 'Cache-Control': 'public, max-age=120' });
  }
  if (req.method !== 'POST') return out({ error: 'method' }, 405);

  let body: any; try { body = await req.json(); } catch { return out({ error: 'bad' }, 400); }
  const p = body?.p === 'cg' ? 'cg' : 'web', d = body?.d === 'phone' ? 'phone' : 'desk';

  if (body?.kind === 'ev') {
    if (burst(req, 40)) return out({ error: 'limit' }, 429);
    const s = [...new Set((Array.isArray(body?.s) ? body.s : []).filter((x: unknown) => typeof x === 'string' && STEPS.includes(x as string)))] as string[];
    if (!s.length) return out({ error: 'bad' }, 400);
    if (!(await underCap('ev', s.length, EV_PER_DAY))) return out({ error: 'limit' }, 429);
    const path = 'app/funnel/' + day() + '/' + Math.floor(Math.random() * SHARDS), o = (await get(path)) || {};
    const a = o[p] || (o[p] = {}), b = a[d] || (a[d] = {});
    s.forEach(k => { b[k] = (b[k] || 0) + 1; });
    const { error } = await put(path, o);
    return out(error ? { error: 'save' } : { ok: true });
  }

  if (body?.kind === 'pl') {
    if (burst(req, 40)) return out({ error: 'limit' }, 429);
    const s = [...new Set((Array.isArray(body?.s) ? body.s : []).filter((x: unknown) => typeof x === 'string' && PLACES.includes(x as string)))] as string[];
    if (!s.length) return out({ error: 'bad' }, 400);
    if (!(await underCap('pl', s.length, EV_PER_DAY))) return out({ error: 'limit' }, 429);
    const path = 'app/places/' + day() + '/' + Math.floor(Math.random() * SHARDS), o = (await get(path)) || {};
    const a = o[p] || (o[p] = {}), b = a[d] || (a[d] = {});
    s.forEach(k => { b[k] = (b[k] || 0) + 1; });
    const { error } = await put(path, o);
    return out(error ? { error: 'save' } : { ok: true });
  }

  if (body?.kind === 'vote') {
    if (burst(req, 10)) return out({ error: 'limit' }, 429);
    const id = typeof body?.id === 'string' && /^[a-z0-9]{1,12}$/.test(body.id) ? body.id : '', o = typeof body?.o === 'string' && /^[a-z0-9]{1,12}$/.test(body.o) ? body.o : '';
    if (!id || !o) return out({ error: 'bad' }, 400);
    if (!(await underCap('vote', 1, VOTE_PER_DAY))) return out({ error: 'limit' }, 429);
    const path = 'app/votes/' + id + '/' + Math.floor(Math.random() * SHARDS), v = (await get(path)) || {};
    if (!v[o] && Object.keys(v).length >= 12) return out({ error: 'bad' }, 400);
    const c = v[o] || (v[o] = {}); c[p] = (c[p] || 0) + 1;
    const { error } = await put(path, v);
    return out(error ? { error: 'save' } : { ok: true });
  }

  if (body?.kind === 'idea') {
    if (burst(req, 4)) return out({ error: 'limit' }, 429);
    const text = (typeof body?.text === 'string' ? body.text : '').replace(/\s+/g, ' ').trim().slice(0, 300);
    if (text.length < 2) return out({ error: 'bad' }, 400);
    if (!(await underCap('idea', 1, IDEA_PER_DAY))) return out({ error: 'limit' }, 429);
    const now = Date.now(), path = 'data/users/' + OWNER + '/ideas/' + now + '-' + Math.random().toString(36).slice(2, 8);
    const { error } = await put(path, { t: now, text, p, d, st: 'new' });
    return out(error ? { error: 'save' } : { ok: true });
  }

  return out({ error: 'bad' }, 400);
});
