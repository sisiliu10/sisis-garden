// sisi-liu.de: gives a doodle drawn on the home page a short, whimsical gallery title.
// Only the small doodle image is sent to the model (no names, no IPs stored). Only sisi-liu.de may call it.
// Deploy with JWT verification off (the site has no login): supabase functions deploy doodle-title --no-verify-jwt
// Free only: uses the Gemini key (secret `gemini` or GEMINI_API_KEY, Google AI Studio free tier), never a paid API.
// If Gemini is busy or its free quota is used up, it answers 502 and the site makes up a title itself.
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
  if (!GKEY) { console.error('no gemini key'); return null; }
  // lite models first: fast, and they don't "think" (thinking can eat the whole output budget and leave no answer).
  // Free Gemini models are often overloaded (503): try the next one, and after a short pause one more round.
  const think = (m: string) => /lite/.test(m) ? null : /^gemini-2\./.test(m) ? { thinkingBudget: 0 } : { thinkingLevel: 'low' };
  const models = [...new Set(['gemini-flash-lite-latest', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash-lite', 'gemini-flash-latest', GMODEL])];
  const until = Date.now() + 12000;
  for (let round = 0; round < 2; round++) {
    for (const model of models) {
      for (const withCfg of [true, false]) {
        if (Date.now() > until) return null;
        const cfg = withCfg ? think(model) : null;
        if (!withCfg && !think(model)) break;
        try {
          const r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
            method: 'POST', signal: AbortSignal.timeout(6000),
            headers: { 'x-goog-api-key': GKEY, 'content-type': 'application/json' },
            body: JSON.stringify({ contents: [{ parts: [{ inline_data: { mime_type: mime, data } }, { text: PROMPT }] }],
              generationConfig: { maxOutputTokens: 200, ...(cfg ? { thinkingConfig: cfg } : {}) } }),
          });
          if (!r.ok) {
            const msg = ((await r.text()).match(/"message":\s*"([^"]{0,140})/) || [])[1] || '';
            console.error('gemini', model, r.status, msg);
            if (r.status === 400 && cfg) continue;
            break;
          }
          const j: any = await r.json();
          const t = clean((j?.candidates?.[0]?.content?.parts || []).filter((p: any) => !p?.thought).map((p: any) => p?.text || '').join(''));
          if (t) return t;
          console.error('gemini', model, 'empty', j?.candidates?.[0]?.finishReason || '');
          break;
        } catch (e) { console.error('gemini', model, String(e)); break; }
      }
    }
    await new Promise((res) => setTimeout(res, 1500));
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
