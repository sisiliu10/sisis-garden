// sisi-liu.de: gives a doodle drawn on the home page a short, whimsical gallery title.
// Only the small doodle image is sent to the model (no names, no IPs stored). Only sisi-liu.de may call it.
// Deploy with JWT verification off (the site has no login): supabase functions deploy doodle-title --no-verify-jwt
// Free only, and fast: the site waits at most 2 seconds, then keeps its own made-up title.
// First choice: an open-source Chinese vision model (Qwen) through OpenRouter's free endpoints (secret OPENROUTER_API_KEY,
// `:free` models cost nothing). Backup: Gemini free tier (secret `gemini`). Never a paid API.
const ORKEY = Deno.env.get('OPENROUTER_API_KEY');
const ORMODELS = ['qwen/qwen3.8-27b:free', 'qwen/qwen2.5-vl-72b-instruct:free'];
const GKEY = Deno.env.get('GEMINI_API_KEY') || Deno.env.get('gemini');
const GMODEL = Deno.env.get('GEMINI_MODEL') || 'gemini-flash-latest';
const ORIGINS = ['https://sisi-liu.de', 'https://www.sisi-liu.de'];
const MAX_IMAGE = 400_000;           // characters of base64, about 300 KB
const PER_IP_PER_HOUR = 20;          // per running instance; keeps a stuck page or a script from burning the quota
const PER_DAY = 300;

const PROMPT = 'This is a quick doodle someone drew with their finger or mouse on a personal website. ' +
  'Give it a short, whimsical title like a small artwork in a gallery: 2 to 5 words, in English, lowercase, ' +
  'playful but kind, based on what you see (shapes, colours, mood). Answer with the title only, no quotes, no full stop.';

const hits = new Map<string, number[]>();
let day = '', today = 0;

function cors(origin: string) {
  return {
    'Access-Control-Allow-Origin': ORIGINS.includes(origin) ? origin : ORIGINS[0],
    'Access-Control-Allow-Headers': 'content-type, apikey, authorization, x-client-info',
    'Access-Control-Allow-Methods': 'POST, OPTIONS',
    'Vary': 'Origin',
  };
}
const clean = (t: string) => t.replace(/["“”'`*_#]/g, '').replace(/\s+/g, ' ').replace(/[.!]+$/, '').trim().toLowerCase().slice(0, 60);

async function title(mime: string, data: string): Promise<string | null> {
  const until = Date.now() + 1700;   // the site stops waiting after 2 s
  const left = () => Math.max(200, until - Date.now());
  if (ORKEY) {
    for (const model of ORMODELS) {
      if (Date.now() > until - 300) break;
      try {
        const r = await fetch('https://openrouter.ai/api/v1/chat/completions', {
          method: 'POST', signal: AbortSignal.timeout(left()),
          headers: { authorization: 'Bearer ' + ORKEY, 'content-type': 'application/json', 'x-title': 'sisi-liu.de doodles' },
          body: JSON.stringify({ model, max_tokens: 24, temperature: 1, reasoning: { enabled: false },
            messages: [{ role: 'user', content: [{ type: 'image_url', image_url: { url: 'data:' + mime + ';base64,' + data } }, { type: 'text', text: PROMPT }] }] }),
        });
        if (!r.ok) { console.error('openrouter', model, r.status, (await r.text()).slice(0, 160)); continue; }
        const j: any = await r.json();
        const t = clean(String(j?.choices?.[0]?.message?.content || ''));
        if (t) return t;
      } catch (e) { console.error('openrouter', model, String(e)); }
    }
  }
  if (GKEY && Date.now() < until - 300) {
    try {
      const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/gemini-flash-lite-latest:generateContent', {
        method: 'POST', signal: AbortSignal.timeout(left()),
        headers: { 'x-goog-api-key': GKEY, 'content-type': 'application/json' },
        body: JSON.stringify({ contents: [{ parts: [{ inline_data: { mime_type: mime, data } }, { text: PROMPT }] }], generationConfig: { maxOutputTokens: 40 } }),
      });
      if (r.ok) { const j: any = await r.json(); const t = clean((j?.candidates?.[0]?.content?.parts || []).map((p: any) => p?.text || '').join('')); if (t) return t; }
      else console.error('gemini', r.status);
    } catch (e) { console.error('gemini', String(e)); }
  }
  return null;
}

Deno.serve(async (req) => {
  const origin = req.headers.get('origin') || '';
  const h = { ...cors(origin), 'content-type': 'application/json' };
  if (req.method === 'OPTIONS') return new Response('ok', { headers: h });
  if (req.method !== 'POST' || !ORIGINS.includes(origin)) return new Response(JSON.stringify({ error: 'nope' }), { status: 403, headers: h });

  const now = Date.now(), d = new Date().toISOString().slice(0, 10);
  if (d !== day) { day = d; today = 0; hits.clear(); }
  const ip = (req.headers.get('x-forwarded-for') || '').split(',')[0].trim() || 'x';
  const mine = (hits.get(ip) || []).filter((t) => now - t < 3600_000);
  if (mine.length >= PER_IP_PER_HOUR || today >= PER_DAY) return new Response(JSON.stringify({ error: 'busy' }), { status: 429, headers: h });

  let body: any; try { body = await req.json(); } catch { return new Response(JSON.stringify({ error: 'bad' }), { status: 400, headers: h }); }
  const m = /^data:(image\/(?:jpeg|png));base64,([A-Za-z0-9+/=]+)$/.exec(String(body?.image || ''));
  if (!m || m[2].length > MAX_IMAGE) return new Response(JSON.stringify({ error: 'bad' }), { status: 400, headers: h });

  mine.push(now); hits.set(ip, mine); today++;
  const t = await title(m[1], m[2]);
  return new Response(JSON.stringify(t ? { title: t } : { error: 'none' }), { status: t ? 200 : 502, headers: h });
});
