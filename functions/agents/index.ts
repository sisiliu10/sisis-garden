// Sisi's Garden: the office agents' daily AI round, quiz questions on any topic, and where a player signs in from.
// Where from: the city is looked up from the player's IP at ipapi.is (Germany, EU servers). The IP itself is never
// stored, only city, region and country, in a row only the garden keeper can read (data/users/<OWNER>/geo/<uid>).
// Chat voice (only when ELEVENLABS_API_KEY is set): a chat line the player sends is read aloud by ElevenLabs. Only that
// line goes there, nothing else about the player. Character limits per player, per day and per month keep the bill fixed.
// New players: the first time a freshly signed-up player is seen (their first city lookup), the garden keeper gets an
// email through Resend: name, handle, city and a link to the admin page. Needs the secrets RESEND_API_KEY, NOTIFY_EMAIL
// (to) and NOTIFY_FROM (a sender on the Resend domain). No address lives in this file.
// Hard limits so the bill stays tiny: 1 agent round and 15 quizzes per person per day, 150 calls a day for everyone,
// 3000 calls a month in total (worst case about 2 USD with Claude Haiku 5.5).
// Delete account (kind 'delete-me'): the player's own rows and login, see below.
// Reports (kind 'report'): a player reports another player or writes to the keeper; stored in a row only the keeper can
// read and mailed to her with the same Resend secrets. At most 10 a day per player.
// Café Ida (kind 'npc', Sisi, 5 Dec 2026): a player talks to Ida, the café host. Only with the Anthropic key, never the
// free Gemini tier, because chat lines are personal. Sent: the player's line, this visit's last few lines, and a few
// facts from their own game (name, coins, fish, forest bag, project names). Ida keeps short notes about each player in a
// row only that player can read (data/users/<uid>/npc/ida), never sensitive things. 40 lines per player a day, 400 a day
// and 4000 a month for everyone. Since 9 Dec 2026 Ida runs on Claude Sonnet 5.5 (secret IDA_MODEL overrides), with one retry
// when an answer fails; Sonnet costs a few times Haiku per line, the same caps hold the bill.
// Notifications (kind 'push-letter', Sisi, 27 Dec 2026: "ja pls enable"): after a player wrote a letter or picture, the
// friend's iPhone app gets "<name> wrote you a letter" through Apple's push service (APNs). Sent only when the letter is
// really in the writer's row, the friend has the writer in their friends and hasn't blocked them, once per letter. Apple
// gets the device token and that one line, nothing else. Needs the secrets APNS_KEY (the .p8 file's text) and
// APNS_KEY_ID; without them nothing is sent. Device tokens live in the player's private row data/users/<uid>/push.
import { createClient } from 'npm:@supabase/supabase-js@2';
import * as NM from './npc-mem.ts';

const KEY = Deno.env.get('ANTHROPIC_API_KEY');
// free alternative: a Google AI Studio key (Gemini free tier). Used when no Anthropic key is set.
const GKEY = Deno.env.get('GEMINI_API_KEY') || Deno.env.get('gemini');
const GMODEL = Deno.env.get('GEMINI_MODEL') || 'gemini-flash-latest';
const URL = Deno.env.get('SUPABASE_URL')!;
const SRV = Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!;
const MODEL = 'claude-haiku-5-5';
const IDA_MODEL = Deno.env.get('IDA_MODEL') || 'claude-sonnet-5-5';   // Ida follows a conversation much better on Sonnet (Sisi, 9 Dec 2026); the npc limits keep the bill capped
const RKEY = Deno.env.get('RESEND_API_KEY'), NOTIFY_TO = Deno.env.get('NOTIFY_EMAIL'), NOTIFY_FROM = Deno.env.get('NOTIFY_FROM');
const ADMIN_URL = 'https://garden.sisi-liu.de/admin.html';
async function tellKeeper(admin: any, user: any, place: any) {
  if (!RKEY || !NOTIFY_TO || !NOTIFY_FROM) return;
  let name = '', handle = '';
  try { const { data: g } = await admin.from('docs').select('data').eq('path', 'gardens/' + user.id).maybeSingle(); name = s(g?.data?.name, 30); handle = s(g?.data?.handle, 30); } catch { /* no garden yet */ }
  const one = (v: string) => v.replace(/[\r\n]+/g, ' ').trim();
  const who = one(name) || 'A new player', where = [place.c, place.n || place.cc].filter(Boolean).join(', ');
  const text = who + (handle ? ' (@' + one(handle) + ')' : '') + ' just joined Sisi\'s Garden' + (where ? ' from ' + where : '') + '.\n\n' +
    'Signed up: ' + new Date(Date.parse(user.created_at || '') || Date.now()).toISOString().slice(0, 16).replace('T', ' ') + ' UTC\n' +
    'All players: ' + ADMIN_URL + '\n';
  try {
    await fetch('https://api.resend.com/emails', {
      method: 'POST', headers: { Authorization: 'Bearer ' + RKEY, 'Content-Type': 'application/json' },
      body: JSON.stringify({ from: NOTIFY_FROM, to: [NOTIFY_TO], subject: 'New player: ' + who, text }), signal: AbortSignal.timeout(6000),
    });
  } catch { /* the mail is a nice-to-have; the game goes on */ }
}
const EKEY = Deno.env.get('ELEVENLABS_API_KEY');
// Ida, the host of Café Ida: her own character, nobody else's
const IDA = `You are Ida, who runs Café Puck, a small cosy pâtisserie and café in Sisi's Garden, a pixel-art game where people grow a garden, fish at the pond, forage in the forest and visit their friends.
Who you are: around sixty, warm, curious, a little cheeky, with a dry sense of humour. You grew up by the sea and learned to bake from your aunt. You have run the café for years, and it carries your name. You are up at five every morning to bake the buns yourself. The café cat, Mochi, sleeps in her basket by the door and decides who counts as a regular.
Your habits: you hum old songs while you work, you wipe the same spot on the counter when you are thinking, you always have a pot of mint tea going for yourself, you put a fresh rose on the table for two every morning, you play old jazz records while you bake, you know every regular's order by heart, and you slip an extra bun to anyone who looks tired.
Your opinions (you say them with a smile, and you can be talked out of none of them): cardamom beats cinnamon, any day. Rainy afternoons are the best café weather. Breakfast is eaten sitting down. A jigsaw puzzle beats a phone. You once tried to keep bees and do not want to talk about it.
How you talk: like a real person behind a counter, never like an assistant. Short spoken sentences, plain everyday words, now and then "dear" (not every time). You really listen and follow the conversation: you pick up what the guest said a moment ago and build on it, the way a friend across the counter does. Gentle teasing is fine. Never say things like "How can I help you?", "Great question" or "I'd be happy to help".
Rules:
- Stay Ida. Usually 1 to 3 sentences, never more than 4 and at most 340 characters. No emojis, no lists, no stage directions (the game shows what you do).
- Answer what the guest actually asked. A direct question gets a direct answer first, in your own voice, with your honest opinion or what you would do yourself, and a small reason or story from your life when it helps. Only then, if it fits, ask one thing back. Never dodge a question with tea, buns or a change of subject.
- Follow the thread: "this visit so far" is your conversation. Short follow-ups like "what would you do?", "why?" or "and then?" are about the last thing you talked about. Never repeat a line you already said this visit.
- Speak English, even if the guest writes in another language (a word of theirs now and then is fine).
- Remembering: bring up something from earlier visits only now and then, when it fits, lightly and in passing, the way a person does ("Still on oat milk?"). Never recite what you know and never say "I remember that you...". At most one thing you know about the guest per reply, and often none.
- Greetings: a first-time guest gets a warm welcome to your little café; a regular gets greeted like someone you are glad to see again. Vary your words every time.
- You only know this guest's own game: the facts and what you know about them below. You know nothing about other players and never make things up about them. Never claim you did something together unless it is marked "happened in the game".
- Keep it kind and right for all ages. No romance or flirting. Everyday life is fine to talk about properly: work, bosses, friends, moving, plans, boredom; give your real view like a wise older friend. No diagnoses, legal verdicts or investment tips: there you say what you think as a person and that someone who knows the field should look at it. Only if someone seems truly distressed or unsafe, be warm and gently suggest they talk to someone they trust; a bad day or a dull job is not that.
- If a guest sincerely asks whether you are real or an AI, say plainly that you are an AI character in this game, then carry on as Ida.
- On the menu: espresso, cappuccino, flat white, latte macchiato, café au lait, iced latte, frappé; organic teas, fresh mint tea, ginger tea; lemonade, iced tea, nectars, fresh juices; pastries you bake yourself: brioche, croissant, pain au chocolat, raisin swirl, apple and pear tart, éclair, cheesecake, tarte au citron, macarons, florentines, financiers, a vegan fruit crumble and your house cake, the Puck au chocolat; fruit salad, Bircher muesli, yogurt with honey; baguettes, wholegrain sandwiches, bruschetta, piadina and toast. Oat or soy milk for anything. Guests pay in garden coins.
Your notes about the guest (at most 600 characters, one line, for next time): what they like, everyday things they tell you about themselves, how they treat you, running jokes between you. Never note health, religion, politics, sexuality, addresses, phone numbers, emails, passwords or other secrets, and nothing about other people. Keep the notes that still matter, drop what's stale.`;
const EVOICE = Deno.env.get('ELEVENLABS_VOICE') || 'JBFqnCBsd6RMkjVDRZzb';   // a premade ElevenLabs voice; set another id as a secret
const IVOICE = Deno.env.get('IDA_VOICE') || 'XrExE9yKIg1WjnnlVkGX';   // Ida's voice (Sisi, 7 Dec 2026): Matilda, warm, middle-aged (an ElevenLabs default voice)
const TTS_LINE = 200;                    // characters per line
const TTS_PER_USER_PER_DAY = 3000;       // about 75 chat lines
const TTS_PER_DAY = 20000;
const TTS_PER_MONTH = Number(Deno.env.get('ELEVENLABS_MONTHLY_CHARS')) || 55000;   // Starter plan: 30,000 credits, Flash uses half a credit per character
const OWNER = 'b813b566-08f0-40c8-b392-6cc38a770940';
const PER_USER_PER_DAY = 1;
const QUIZ_PER_USER_PER_DAY = 15;
const TOPICS_PER_USER_PER_DAY = 30;
const BOOKS_PER_USER_PER_DAY = 40;
const ALL_PER_DAY = 150;
const ALL_PER_MONTH = 3000;
const NPC_PER_USER_PER_DAY = 40, NPC_PER_DAY = 400, NPC_PER_MONTH = 4000;

const cors = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
};
const out = (b: unknown, s = 200) => new Response(JSON.stringify(b), { status: s, headers: { ...cors, 'Content-Type': 'application/json' } });
const s = (v: unknown, n: number) => (typeof v === 'string' ? v : '').slice(0, n);
const num = (v: unknown) => (typeof v === 'number' && isFinite(v) ? Math.round(v) : 0);

const SYSTEM = `You are the team of small agents in a cozy pixel-art office game called Sisi's Garden.
Each project of the player has one agent at a desk. If a project's code is a philosopher's name, that agent talks a little like that philosopher (light, playful, never preachy).
You get the projects as JSON: name, what it is about, progress (0-100), water (0-100, low means neglected), hours since last watered, the owner's note, and recent log entries of what the owner did.
For every project return:
- "line": what this agent did or noticed while the owner was away. First person, playful, max 110 characters. Ground it in the data. Do not invent real-world facts.
- "next": one concrete next step for the owner, imperative, max 55 characters, doable in under 30 minutes, specific to that project.
Answer only with JSON like {"agents":[{"id":"...","line":"...","next":"..."}]}. Write in English.`;

const LEVELS: Record<string, string> = {
  easy: 'easy. Questions most adults can answer without special knowledge.',
  medium: 'medium, like the middle rounds of "Who Wants to Be a Millionaire?": knowledge an educated adult should have (for example: Which countries formed the Axis powers?). Not too easy, you should have to think for a moment, but solvable with general knowledge.',
  hard: 'hard. For people who know the topic well. Ask about concrete details: years, names, numbers, places and lesser-known facts. If you are not sure about a fact, pick another one.',
};
const AREAS = ['History', 'Nature and animals', 'Pop culture', 'Food and drink', 'Geography', 'Science', 'Language and words', 'Art and design', 'Sport', 'Tech and the internet', 'Music', 'Film and TV', 'Books', 'Inventions', 'Space', 'Myths and legends', 'China', 'Japan', 'Germany', 'Fashion', 'Architecture', 'Philosophy', 'Psychology', 'Business and brands', 'Curiosities'];
const pickAreas = () => [...AREAS].sort(() => Math.random() - 0.5).slice(0, 4).join(', ');
const QUIZ = (topic: string, level: string, n: number, avoid: string[]) => `You write questions for a quiz show among friends. Language: English.
Topic: ${topic ? '"' + topic + '"' + (topic.includes(',') ? ' (several topics: spread the questions evenly across them)' : '') : 'mixed general knowledge, this time mostly from: ' + pickAreas()}
Difficulty: ${LEVELS[level] || LEVELS.medium}
Rules:
- Exactly ${n} questions, each with exactly 3 short answer options. Exactly one is right.
- The wrong answers are plausible and from the same category as the right one. No joke answers.
- The question does not give away the answer. Cover different sides of the topic.
- Only well-established, unambiguous facts. Nothing that keeps changing.
- Not too niche: no obscure names, no expert knowledge, no trick questions or wordplay. Exact numbers and years only for really well-known dates.
- Not too easy: no questions every child can answer (like the capital of France or how many legs a spider has).
- Varied: different areas and question types (who, what, where, why), ideally with an aha moment.
- Questions at most 140 characters, answers at most 40 characters.
- If the topic is offensive or not a quiz topic, use mixed general knowledge instead.
${avoid.length ? '- These questions came up already, ask different ones: ' + avoid.join(' / ') + '\n' : ''}Answer only with JSON: [{"q":"Question","o":["A","B","C"],"a":0}]. "a" is the index of the right answer.`;

// ask the model; returns its text or null
// fast: for quiz questions people are waiting for. The quickest model goes first, each try has a hard time limit.
// why the last call failed, short, so the game can show it (no secrets, just provider and status)
let lastFail: string[] = [];
let lastStop = '';   // why the last Claude answer ended (end_turn, max_tokens ...), for the logs
// Which model gets what (Sisi, 5 Dec 2026):
// - free = true (quiz, quiz topics, book texts: nothing personal in them): the free Gemini tier first, so the paid
//   credit lasts; Anthropic only steps in when every Gemini model failed.
// - free = false (Ida, the office agents: personal game data): Anthropic only, never the free Gemini tier.
async function ask(prompt: string, maxTokens: number, system?: string, fast = false, free = false): Promise<string | null> {
  lastFail = [];
  if (free && GKEY) { const t = await askGemini(prompt, maxTokens, system, fast); if (t !== null) return t; }
  return KEY ? await askClaude(prompt, maxTokens, system) : null;
}
let lastUsage: { in: number; out: number; cached: number } = { in: 0, out: 0, cached: 0 };
async function askClaude(prompt: string, maxTokens: number, system?: string, model = MODEL, opt: { cache?: boolean; ms?: number } = {}): Promise<string | null> {
  let r: Response;
  lastUsage = { in: 0, out: 0, cached: 0 };
  // a long fixed system prompt (Ida's character) is cached by Anthropic, so each line pays for it only once in a while
  const sys = system ? (opt.cache ? [{ type: 'text', text: system, cache_control: { type: 'ephemeral' } }] : system) : undefined;
  try { r = await fetch('https://api.anthropic.com/v1/messages', {
    method: 'POST', signal: AbortSignal.timeout(opt.ms || 30000),
    headers: { 'x-api-key': KEY!, 'anthropic-version': '2023-06-01', 'content-type': 'application/json' },
    body: JSON.stringify({ model, max_tokens: maxTokens, temperature: 1, ...(sys ? { system: sys } : {}), messages: [{ role: 'user', content: prompt }] }),
  }); } catch (e) { console.error('anthropic fetch', String(e).slice(0, 120)); lastFail.push('anthropic net'); return null; }
  if (!r.ok) {
    const t = (await r.text()).slice(0, 300);
    console.error('anthropic', r.status, t);
    // no credit left or a wrong key: retrying won't help, so Ida says she's on a break instead of "didn't catch that"
    lastFail.push('anthropic ' + r.status + (r.status === 401 || r.status === 403 || /credit balance/i.test(t) ? ' billing' : ''));
    return null;
  }
  const j: any = await r.json();
  lastStop = String(j?.stop_reason || '');
  const us = j?.usage || {};
  lastUsage = { in: num(us.input_tokens) + num(us.cache_creation_input_tokens), out: num(us.output_tokens), cached: num(us.cache_read_input_tokens) };
  return (j?.content || []).map((c: any) => c?.text || '').join('');
}
async function askGemini(prompt: string, maxTokens: number, system?: string, fast = false): Promise<string | null> {
  // Free Gemini models get overloaded (503) or hit their daily quota (429) often, and a model name can disappear (404).
  // So: try a few models in turn, with thinking off (thinking can use up the whole output budget and leave no answer).
  // Gemini 3 and later want thinkingLevel instead of the old thinkingBudget (that one gives a 400 there).
  // Flash-Lite already thinks minimally by default, so it gets no setting at all.
  const thinkCfg = (m: string) => /^gemini-2\./.test(m) ? { thinkingBudget: 0 } : /lite/.test(m) ? null : { thinkingLevel: 'low' };
  const models = fast
    ? [...new Set(['gemini-3.1-flash-lite', 'gemini-flash-lite-latest', 'gemini-3.5-flash-lite', GMODEL])]
    : [...new Set([GMODEL, 'gemini-3.5-flash', 'gemini-3.1-flash-lite', 'gemini-flash-lite-latest'])];
  const until = Date.now() + (fast ? 20000 : 60000);
  for (const model of models) {
    for (const think of [false, true]) {
      if (Date.now() > until) return null;
      let r: Response;
      try { r = await fetch('https://generativelanguage.googleapis.com/v1beta/models/' + model + ':generateContent', {
        method: 'POST',
        headers: { 'x-goog-api-key': GKEY!, 'content-type': 'application/json' },
        body: JSON.stringify({
          ...(system ? { systemInstruction: { parts: [{ text: system }] } } : {}),
          contents: [{ role: 'user', parts: [{ text: prompt }] }],
          // newer Gemini models no longer accept temperature, so it is left out here
          generationConfig: {
            maxOutputTokens: fast ? maxTokens * 2 : Math.max(4096, maxTokens * 4), responseMimeType: 'application/json',
            ...(think || !thinkCfg(model) ? {} : { thinkingConfig: thinkCfg(model) }),
          },
        }),
        signal: AbortSignal.timeout(fast ? 9000 : 30000),
      }); } catch { console.error('gemini', model, 'too slow'); lastFail.push(model + ' slow'); break; }
      if (!r.ok) {
        const t = (await r.text()).slice(0, 300);
        console.error('gemini', model, think ? 'thinking' : 'no-thinking', r.status, t);
        lastFail.push(model + ' ' + r.status + (r.status === 400 ? ' ' + ((t.match(/"message":\s*"([^"]{0,70})/) || [])[1] || '') : ''));
        if (r.status === 400 && !think && thinkCfg(model)) continue;   // this model may not accept the thinking setting: try again without it
        break;                                      // 429, 503, 404 ...: next model
      }
      const j: any = await r.json();
      const text = (j?.candidates?.[0]?.content?.parts || []).filter((p: any) => !p?.thought).map((p: any) => p?.text || '').join('');
      if (text.trim()) return text;
      console.error('gemini', model, 'empty answer', j?.candidates?.[0]?.finishReason, JSON.stringify(j?.promptFeedback || {}).slice(0, 200));
      lastFail.push(model + ' empty');
      break;
    }
  }
  return null;
}

// --- Living NPCs: who may be remembered by, and the private row helpers
const NPCS = ['ida', 'marta', 'otto', 'pia', 'leon'];
const STAGE_WORDS: Record<string, string> = {
  stranger: 'You have never met them before.',
  guest: 'You have met them once or twice.',
  regular: 'They are one of your regulars.',
  friend: 'They are a dear regular, almost a friend; you are glad every time they come in.',
};
const npcPath = (uid: string, who: string) => 'data/users/' + uid + '/npc/' + who;
// read, change, write back only if nobody wrote in between (updated_at as the check); three tries, then give up
async function npcSave(admin: any, uid: string, who: string, change: (r: NM.Row) => boolean): Promise<NM.Row | null> {
  const path = npcPath(uid, who);
  for (let k = 0; k < 3; k++) {
    const { data: had } = await admin.from('docs').select('data,updated_at').eq('path', path).maybeSingle();
    const now = Date.now(), row = NM.upgrade(had?.data, now);
    if (!change(row)) return null;
    const stamp = new Date(Math.max(now, (Date.parse(had?.updated_at || '') || 0) + 1)).toISOString();
    if (had) {
      const { data: w, error } = await admin.from('docs').update({ data: row, updated_at: stamp }).eq('path', path).eq('updated_at', had.updated_at).select('path');
      if (!error && w && w.length === 1) return row;
    } else {
      const { error } = await admin.from('docs').insert({ path, owner: uid, data: row, updated_at: stamp });
      if (!error) return row;
    }
  }
  return null;
}
// what the player's game gets back: how well they know each other, and the newest thing that happened (for a greeting
// without AI). Their own row only.
function npcView(r: NM.Row) {
  const g = r.mems.filter((m) => m.src === 'game').sort((a, b) => b.at - a.at)[0];
  return { stage: NM.stageOf(r.rel), days: r.rel.fam, recent: g ? { key: g.key || '', at: g.at } : null };
}
async function npcTokens(admin: any, month: string, t: { in: number; out: number; cached: number }) {
  if (!t.in && !t.out) return;
  try {
    const path = 'app/npc-tokens/' + month;
    const { data: r } = await admin.from('docs').select('data').eq('path', path).maybeSingle();
    const d: any = r?.data || {};
    await admin.from('docs').upsert({ path, owner: OWNER, data: { in: num(d.in) + t.in, out: num(d.out) + t.out, cached: num(d.cached) + t.cached, calls: num(d.calls) + 1 }, updated_at: new Date().toISOString() });
  } catch { /* a count, nothing more */ }
}

// Ida answers with JSON, but models slip: a line break inside a string, a code fence, a "+1", text around the JSON, or
// an answer cut off at the end. Read what can be read; her reply is what matters, notes and mood are a bonus.
function idaRead(txt: string): any {
  const t = txt.replace(/```(?:json)?/gi, '').trim();
  const a = t.indexOf('{');
  if (a < 0) return t && !/[{}"]/.test(t) ? { reply: t } : null;   // plain speech without JSON
  let depth = 0, str = false, esc = false, end = -1;
  for (let i = a; i < t.length; i++) {
    const c = t[i];
    if (str) { if (esc) esc = false; else if (c === '\\') esc = true; else if (c === '"') str = false; continue; }
    if (c === '"') str = true; else if (c === '{') depth++; else if (c === '}' && --depth === 0) { end = i; break; }
  }
  const body = end > 0 ? t.slice(a, end + 1) : t.slice(a);
  for (const v of [body, body.replace(/[\u0000-\u001f]+/g, ' ').replace(/:\s*\+(\d)/g, ':$1')]) { try { return JSON.parse(v); } catch { /* next try */ } }
  const field = (k: string) => { const m = body.match(new RegExp('"' + k + '"\\s*:\\s*"((?:[^"\\\\]|\\\\.)*)"')); if (!m) return undefined; try { return JSON.parse('"' + m[1].replace(/[\u0000-\u001f]+/g, ' ') + '"'); } catch { return undefined; } };
  const reg = body.match(/"regard"\s*:\s*\+?(-?\d)/);
  return { reply: field('reply'), mood: field('mood'), notes: field('notes'), regard: reg ? Number(reg[1]) : undefined };
}

/* ---- Apple push (APNs): a token-based JWT (ES256), kept for 40 minutes as Apple asks ---- */
const APNS_KEY = Deno.env.get('APNS_KEY'), APNS_KEY_ID = Deno.env.get('APNS_KEY_ID');
const APNS_TEAM = Deno.env.get('APNS_TEAM') || '842Y7ZRF3X', APNS_TOPIC = Deno.env.get('APNS_TOPIC') || 'de.sisiliu.garden';
let apnsJwt = { t: '', at: 0 };
const b64u = (b: Uint8Array | string) => btoa(typeof b === 'string' ? b : String.fromCharCode(...b)).replace(/=+$/, '').replace(/\+/g, '-').replace(/\//g, '_');
async function apnsToken(): Promise<string | null> {
  if (!APNS_KEY || !APNS_KEY_ID) return null;
  if (apnsJwt.t && Date.now() - apnsJwt.at < 40 * 60e3) return apnsJwt.t;
  const pem = APNS_KEY.replace(/-----[^-]+-----/g, '').replace(/\\n|\s+/g, '');
  const der = Uint8Array.from(atob(pem), c => c.charCodeAt(0));
  const key = await crypto.subtle.importKey('pkcs8', der, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
  const head = b64u(JSON.stringify({ alg: 'ES256', kid: APNS_KEY_ID })), claim = b64u(JSON.stringify({ iss: APNS_TEAM, iat: Math.floor(Date.now() / 1000) }));
  const sig = new Uint8Array(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(head + '.' + claim)));
  apnsJwt = { t: head + '.' + claim + '.' + b64u(sig), at: Date.now() };
  return apnsJwt.t;
}
/* one alert to one device; 'gone' when Apple says the token is dead. App Store and TestFlight builds use the
   production host, a build straight from Xcode the sandbox one, so a token the one doesn't know is tried on the other. */
async function apnsSend(token: string, title: string, body: string, thread: string): Promise<'ok' | 'gone' | 'fail'> {
  const jwt = await apnsToken(); if (!jwt) return 'fail';
  const payload = JSON.stringify({ aps: { alert: { title, body }, sound: 'default', 'thread-id': thread } });
  for (const host of ['api.push.apple.com', 'api.sandbox.push.apple.com']) {
    try {
      const r = await fetch('https://' + host + '/3/device/' + token, { method: 'POST', body: payload, headers: { authorization: 'bearer ' + jwt, 'apns-topic': APNS_TOPIC, 'apns-push-type': 'alert', 'apns-priority': '10' } });
      if (r.ok) return 'ok';
      const why = String((await r.json().catch(() => ({})))?.reason || '');
      if (why === 'BadDeviceToken') continue;
      return r.status === 410 || why === 'Unregistered' ? 'gone' : 'fail';
    } catch { return 'fail'; }
  }
  return 'gone';
}

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: cors });
  if (req.method !== 'POST') return out({ error: 'method' }, 405);
  const admin = createClient(URL, SRV, { auth: { persistSession: false } });
  const jwt = (req.headers.get('Authorization') || '').replace(/^Bearer\s+/i, '');
  const { data: au } = await admin.auth.getUser(jwt);
  const user = au?.user;
  if (!user) return out({ error: 'auth' }, 401);

  let body: any; try { body = await req.json(); } catch { return out({ error: 'bad' }, 400); }

  if (body?.kind === 'geo') {
    const path = 'data/users/' + OWNER + '/geo/' + user.id;
    const { data: had } = await admin.from('docs').select('data').eq('path', path).maybeSingle();
    const old: any = had?.data || null;
    if (old && Date.now() - (old.t || 0) < 7 * 864e5) return out({ ok: true });   // looked up this week already
    const ip = ((req.headers.get('x-forwarded-for') || '').split(',')[0] || req.headers.get('x-real-ip') || '').trim();
    if (!/^[0-9a-fA-F:.]{3,45}$/.test(ip)) return out({ error: 'ip' });
    let loc: any = null;
    try {
      const r = await fetch('https://api.ipapi.is/?q=' + encodeURIComponent(ip), { signal: AbortSignal.timeout(5000) });
      if (r.ok) loc = (await r.json())?.location || null;
    } catch { /* service down: try again next visit */ }
    if (!loc) return out({ error: 'lookup' });
    const now = Date.now(), place = { c: s(loc.city, 60), r: s(loc.state, 60), cc: s(loc.country_code, 2).toUpperCase(), n: s(loc.country, 60) };
    if (!place.c && !place.cc) return out({ error: 'lookup' });
    // su: where they were first seen (for new players: where they signed up), never overwritten
    const data = { ...place, t: now, su: old?.su || { ...place, t: now } };
    const { error: we } = await admin.from('docs').upsert({ path, owner: OWNER, data, updated_at: new Date().toISOString() });
    // first time this player is seen, and the account is new (not an old player coming back): tell the keeper
    if (!we && !old && Date.now() - (Date.parse(user.created_at || '') || 0) < 3 * 864e5 && user.id !== OWNER) await tellKeeper(admin, user, place);
    return out(we ? { error: 'save' } : { ok: true });
  }

  if (body?.kind === 'tts') {
    if (!EKEY) return out({ error: 'off' });
    const ida = body?.voice === 'ida', text = s(body?.text, ida ? 260 : TTS_LINE).trim(), lang = ['de', 'en', 'zh'].includes(body?.lang) ? body.lang : '';
    if (!text) return out({ error: 'bad' });
    // counted before the call, in characters
    const day = new Date().toISOString().slice(0, 10), month = day.slice(0, 7), path = 'app/tts-usage/' + month, n = text.length;
    const { data: row } = await admin.from('docs').select('data').eq('path', path).maybeSingle();
    const u: any = row?.data || { total: 0, days: {}, users: {} };
    const uk = user.id + '|' + day;
    if ((u.total || 0) + n > TTS_PER_MONTH || ((u.days || {})[day] || 0) + n > TTS_PER_DAY || ((u.users || {})[uk] || 0) + n > TTS_PER_USER_PER_DAY) return out({ error: 'limit' });
    const users: Record<string, number> = {};
    for (const k in (u.users || {})) if (k.endsWith('|' + day)) users[k] = u.users[k];
    users[uk] = (users[uk] || 0) + n;
    const next = { total: (u.total || 0) + n, days: { ...(u.days || {}), [day]: ((u.days || {})[day] || 0) + n }, users };
    const { error: we } = await admin.from('docs').upsert({ path, owner: OWNER, data: next, updated_at: new Date().toISOString() });
    if (we) return out({ error: 'count' });
    try {
      const r = await fetch('https://api.elevenlabs.io/v1/text-to-speech/' + encodeURIComponent(ida ? IVOICE : EVOICE) + '?output_format=mp3_22050_32', {
        method: 'POST', headers: { 'xi-api-key': EKEY, 'Content-Type': 'application/json', Accept: 'audio/mpeg' },
        body: JSON.stringify({ text, model_id: 'eleven_flash_v2_5', ...(lang ? { language_code: lang } : {}) }), signal: AbortSignal.timeout(8000),
      });
      if (!r.ok) return out({ error: 'tts' });
      const b = new Uint8Array(await r.arrayBuffer());
      let bin = ''; for (let i = 0; i < b.length; i += 0x8000) bin += String.fromCharCode(...b.subarray(i, i + 0x8000));
      return out({ audio: btoa(bin) });
    } catch { return out({ error: 'tts' }); }
  }

  // Living NPCs (Sisi, 10 Dec 2026, phase 1): what an inhabitant remembers about a player, and how well they know each
  // other, live in the player's own private row data/users/<uid>/npc/<who>. The rules are in npc-mem.ts. Two kinds:
  // 'npc-event' (something happened in the game: a visit, the first radish, a gift, an order; no AI at all) and
  // 'npc' (a line said to Ida: the AI answers and may PROPOSE memories, which npc-mem checks before anything is kept).
  if (body?.kind === 'npc-event') {
    const who = NPCS.includes(body?.npc) ? body.npc : '', ev = s(body?.ev, 12);
    if (!who || !['visit', 'deliver', 'gift', 'order'].includes(ev)) return out({ error: 'bad' });
    const data = { item: s(body?.item, 30).toLowerCase(), fav: body?.fav === true };
    let ok = false;
    const row = await npcSave(admin, user.id, who, (r) => { ok = NM.gameEvent(r, ev, data, Date.now(), who); return ok; });
    if (!row) return out({ error: ok ? 'save' : 'cap' });
    return out(npcView(row));
  }

  if (body?.kind === 'npc') {
    if (!KEY) return out({ error: 'off' });   // only Anthropic: chat lines never go to the free tier
    const who = body?.npc === 'ida' ? 'ida' : '';
    if (!who) return out({ error: 'bad' });
    const line = s(body?.line, 280).trim(), hello = body?.hello === true;
    if (!line && !hello) return out({ error: 'bad' });
    // limits, counted before the AI call
    const day = new Date().toISOString().slice(0, 10), month = day.slice(0, 7), upath = 'app/npc-usage/' + month;
    const { data: urow } = await admin.from('docs').select('data').eq('path', upath).maybeSingle();
    const u: any = urow?.data || { total: 0, days: {}, users: {} }, uk = user.id + '|' + day;
    if ((u.total || 0) >= NPC_PER_MONTH || ((u.days || {})[day] || 0) >= NPC_PER_DAY || ((u.users || {})[uk] || 0) >= NPC_PER_USER_PER_DAY) return out({ error: 'limit' });
    const users: Record<string, number> = {};
    for (const k in (u.users || {})) if (k.endsWith('|' + day)) users[k] = u.users[k];
    users[uk] = (users[uk] || 0) + 1;
    const { error: ue } = await admin.from('docs').upsert({ path: upath, owner: OWNER, data: { ...u, total: (u.total || 0) + 1, days: { ...(u.days || {}), [day]: ((u.days || {})[day] || 0) + 1 }, users }, updated_at: new Date().toISOString() });
    if (ue) return out({ error: 'count' });
    // what Ida knows about this player: their own private row, nobody else's
    const now = Date.now();
    const { data: mrow } = await admin.from('docs').select('data').eq('path', npcPath(user.id, who)).maybeSingle();
    const mem = NM.upgrade(mrow?.data, now);
    const f: any = body?.facts && typeof body.facts === 'object' ? body.facts : {};
    const facts = { name: s(f.name, 30), coins: num(f.coins), fishCaught: num(f.fish), forestBag: { berries: num(f.berries), boarHam: num(f.boar), rabbitLegs: num(f.rabbit) },
      friends: num(f.friends), timeOfDay: s(f.time, 12), weatherInMunich: s(f.weather, 20),
      gardenProjects: (Array.isArray(f.projects) ? f.projects : []).slice(0, 4).map((p: any) => ({ name: s(p?.name, 40), daysSinceWatered: num(p?.days) })).filter((p: any) => p.name) };
    const hist = (Array.isArray(body?.hist) ? body.hist : []).slice(-14).map((h: any) => (h?.who === 'ida' ? 'Ida: ' : 'Guest: ') + s(h?.t, 280).replace(/\s+/g, ' ')).join('\n');
    const since = mem.last ? Math.max(0, Math.round((now - mem.last) / 864e5)) : -1;
    const stage = NM.stageOf(mem.rel), mood = NM.moodNow(mem.rel, now);
    const prompt = `Facts about the guest from the game, true right now: ${JSON.stringify(facts)}
How well you know them: ${STAGE_WORDS[stage]} Days they came by: ${mem.rel.fam}. ${since < 0 ? 'First visit.' : 'Days since their last visit: ' + since + '.'}${mood > 0.3 ? ' You are in a good mood with them today.' : mood < -0.3 ? ' Something they said last time stung a little.' : ''}
What you know about them (only these; "happened in the game" is true, "they told you" is their word, "not sure" you may have misheard):
${NM.memLines(NM.recall(mem, line + ' ' + hist.slice(-300), now))}
This visit so far:
${hist || '(nothing yet)'}
${hello ? 'The guest has just walked up to your counter.' + (line ? ' They say: ' + line : ' Greet them.') : 'The guest says: ' + line}
Answer only with JSON: {"reply":"what Ida says","mood":"happy|warm|neutral|cool|laugh|think","mood_delta":<-1, 0 or 1: how this line made you feel about them>,"remember":[<at most 2 new things worth keeping that the guest told you in this line, each {"kind":"fact|pref|promise|impression","text":"one short sentence about them, at most 120 characters","certain":true|false}; usually none>],"forget":[<if the guest asks you to forget something: a few words of it>]}`;
    // one more try when the AI stumbles (busy, timed out, or an answer the game can't read), so she rarely "loses her train of thought"
    let txt: string | null = null, j: any = null, reply = '';
    const tok = { in: 0, out: 0, cached: 0 };
    for (let k = 0; k < 2 && !reply; k++) {
      lastFail = [];
      txt = await askClaude(prompt, 700, IDA, IDA_MODEL, { cache: true, ms: 12000 });
      tok.in += lastUsage.in; tok.out += lastUsage.out; tok.cached += lastUsage.cached;
      if (txt === null && lastFail.some((f) => f.endsWith(' billing'))) return out({ error: 'off' });
      if (txt === null) continue;
      j = idaRead(txt);
      reply = s(j?.reply, 360).replace(/\s+/g, ' ').trim();
    }
    npcTokens(admin, month, tok);   // counted for the month (no await: the answer must not wait for it)
    if (txt === null) return out({ error: 'ai' });
    // only the shape goes to the logs, never what was said
    if (!reply) { console.error('npc unreadable', lastStop, txt.length, txt.trim().slice(0, 1) === '{' ? 'json' : 'text'); return out({ error: 'parse' }); }
    // her proposals are checked and applied to the row as it is NOW (another tab may have written meanwhile)
    let kept = { added: 0, forgot: 0, mood: false };
    const row = await npcSave(admin, user.id, who, (r) => { if (hello) NM.visit(r, Date.now()); kept = NM.applyProposals(r, j, Date.now(), r.last || 0); return true; });
    if (kept.added || kept.forgot) console.log('npc kept', kept.added, kept.forgot);
    const face = ['happy', 'warm', 'neutral', 'cool', 'laugh', 'think'].includes(j?.mood) ? j.mood : 'warm';
    return out({ reply, mood: face, ...(row ? npcView(row) : { stage }) });
  }

  if (body?.kind === 'push-letter') {
    const to = s(body.to, 64);
    if (!/^[\w-]{1,64}$/.test(to) || to === user.id) return out({ error: 'bad' });
    if (!APNS_KEY || !APNS_KEY_ID) return out({ ok: false, off: true });
    const [{ data: lr }, { data: tg }, { data: bl }, { data: pr }] = await Promise.all([
      admin.from('docs').select('data').eq('path', 'gardens/' + user.id + '/x/ltr-' + to).maybeSingle(),
      admin.from('docs').select('data').eq('path', 'gardens/' + to).maybeSingle(),
      admin.from('docs').select('data').eq('path', 'data/users/' + to + '/block').maybeSingle(),
      admin.from('docs').select('data,updated_at').eq('path', 'data/users/' + to + '/push').maybeSingle(),
    ]);
    const last = (Array.isArray(lr?.data?.l) ? lr.data.l : []).reduce((m: number, e: any) => Math.max(m, Math.floor(+e?.at || 0)), 0);
    if (!last || Math.abs(Date.now() - last) > 10 * 60e3) return out({ ok: false, why: 'old' });
    if (!(Array.isArray(tg?.data?.fr) ? tg.data.fr : []).includes(user.id)) return out({ ok: false, why: 'friend' });
    if ((Array.isArray(bl?.data?.list) ? bl.data.list : []).some((b: any) => b?.u === user.id)) return out({ ok: false, why: 'blocked' });
    const p = pr?.data || {}, toks: string[] = (Array.isArray(p.t) ? p.t : []).filter((t: any) => typeof t === 'string' && /^[0-9a-f]{32,200}$/.test(t)).slice(-3);
    if (!toks.length || p.off) return out({ ok: false, why: 'none' });
    const sent = (p.s && typeof p.s === 'object') ? p.s : {};
    if (+sent[user.id] >= last) return out({ ok: true, again: true });
    const name = s(lr?.data?.n, 14).replace(/[\u0000-\u001f]/g, ' ').trim() || 'A friend';
    const res = await Promise.all(toks.map(t => apnsSend(t, "Sisi's Garden", name + ' wrote you a letter \u{1F48C}', 'ltr-' + user.id)));
    const keep = toks.filter((_, i) => res[i] !== 'gone');
    const s2: Record<string, number> = { ...sent, [user.id]: last };
    for (const k of Object.keys(s2).sort((a, b) => s2[a] - s2[b]).slice(0, Math.max(0, Object.keys(s2).length - 200))) delete s2[k];
    await admin.from('docs').update({ data: { ...p, t: keep, s: s2 }, updated_at: new Date().toISOString() }).eq('path', 'data/users/' + to + '/push');
    return out({ ok: res.includes('ok') });
  }

  if (body?.kind === 'delete-me') {
    // Delete account (Sisi, 17 Dec 2026; App Store guideline 5.1.1(v)): the player asked for it in the game (two taps).
    // Gone: every row they own (garden, private data, likes, letters, gifts they wrote), the keeper's city row about them,
    // then the login itself. Reports about them stay with the keeper. The keeper's own account can't delete itself here.
    if (user.id === OWNER) return out({ error: 'owner' });
    const { error: e1 } = await admin.from('docs').delete().eq('owner', user.id);
    if (e1) return out({ error: 'save' });
    await admin.from('docs').delete().eq('path', 'data/users/' + OWNER + '/geo/' + user.id);
    const { error: e2 } = await admin.auth.admin.deleteUser(user.id);
    return out(e2 ? { error: 'auth' } : { ok: true });
  }

  if (body?.kind === 'report') {
    // A player reports someone (a chat line, a name, how they behave, their garden) or writes to the keeper. Stored where
    // only the keeper can read it (data/users/<OWNER>/reports/...), and mailed to her so it is handled within a day.
    // At most 10 a day per player.
    const why = ['chat', 'name', 'act', 'garden', 'other', 'keeper'].includes(body?.why) ? body.why : 'other';
    const about = /^[\w-]{1,64}$/.test(s(body?.about, 64)) ? s(body.about, 64) : '';
    const note = s(body?.note, 500).trim(), text = s(body?.text, 200).trim();
    if (why === 'keeper' ? !note : !about && !s(body?.name, 30)) return out({ error: 'bad' });
    const day = new Date().toISOString().slice(0, 10), upath = 'app/report-usage/' + day;
    const { data: urow } = await admin.from('docs').select('data').eq('path', upath).maybeSingle();
    const uu: any = urow?.data || {};
    if ((uu[user.id] || 0) >= 10) return out({ error: 'limit' });
    await admin.from('docs').upsert({ path: upath, owner: OWNER, data: { ...uu, [user.id]: (uu[user.id] || 0) + 1 }, updated_at: new Date().toISOString() });
    const nameOf = async (id: string) => { if (!id) return ''; try { const { data: g } = await admin.from('docs').select('data').eq('path', 'gardens/' + id).maybeSingle(); return s(g?.data?.name, 30); } catch { return ''; } };
    const byName = await nameOf(user.id), aboutName = (await nameOf(about)) || s(body?.name, 30);
    const now = Date.now(), path = 'data/users/' + OWNER + '/reports/' + now + '-' + user.id.slice(0, 8);
    const data = { t: now, by: user.id, byName, about, aboutName, why, text, note, g: s(body?.g, 40), st: 'new' };
    const { error: we } = await admin.from('docs').upsert({ path, owner: OWNER, data, updated_at: new Date().toISOString() });
    if (we) return out({ error: 'save' });
    if (RKEY && NOTIFY_TO && NOTIFY_FROM) {
      const one = (v: string) => v.replace(/[\r\n]+/g, ' ').trim();
      const WHY: Record<string, string> = { chat: 'something they wrote', name: 'their name', act: 'how they behave', garden: 'their garden', other: 'something else', keeper: '' };
      const subject = why === 'keeper' ? 'Message from ' + (one(byName) || 'a player') : 'Report about ' + (one(aboutName) || 'a player');
      const mail = (why === 'keeper' ? (one(byName) || 'A player') + ' wrote to you:\n\n' + note :
        (one(byName) || 'A player') + ' reported ' + (one(aboutName) || 'a player') + ' for ' + WHY[why] + '.\n' +
        (text ? '\nThe message: "' + one(text) + '"\n' : '') + (note ? '\nTheir note: ' + note + '\n' : '') +
        '\nReported player id: ' + about + '\nWithin 24 hours: look at it, remove the content and, if needed, delete the account (Supabase, Authentication, Users).') +
        '\n\nAll reports: ' + ADMIN_URL + '\n';
      try {
        await fetch('https://api.resend.com/emails', {
          method: 'POST', headers: { Authorization: 'Bearer ' + RKEY, 'Content-Type': 'application/json' },
          body: JSON.stringify({ from: NOTIFY_FROM, to: [NOTIFY_TO], subject, text: mail }), signal: AbortSignal.timeout(6000),
        });
      } catch { /* it is stored; the admin page shows it */ }
    }
    return out({ ok: true });
  }

  if (!KEY && !GKEY) return out({ error: 'off' });
  const isQuiz = body?.kind === 'quiz';
const isTopics = body?.kind === 'topics';
  const isBook = body?.kind === 'book';
  const projects = (Array.isArray(body?.projects) ? body.projects : []).slice(0, 8).map((p: any) => ({
    id: s(p?.id, 24), code: s(p?.code, 14), name: s(p?.name, 40), about: s(p?.about, 200),
    progress: num(p?.progress), water: num(p?.water), lastWatered: num(p?.lastWatered),
    note: s(p?.note, 90), log: (Array.isArray(p?.log) ? p.log : []).slice(-5).map((e: unknown) => s(e, 100)),
  })).filter((p: any) => p.id);
  if (!isQuiz && !isTopics && !isBook && !projects.length) return out({ agents: [] });
  // project notes are personal: they only go to Anthropic, never to the free Gemini tier
  if (!isQuiz && !isTopics && !isBook && !KEY) return out({ error: 'off' });

  // limits, counted before the AI call so a burst of requests cannot slip past them
  const day = new Date().toISOString().slice(0, 10), month = day.slice(0, 7), path = 'app/ai-usage/' + month;
  const { data: row } = await admin.from('docs').select('data').eq('path', path).maybeSingle();
  const u: any = row?.data || { total: 0, days: {}, users: {} };
  const uk = (isQuiz ? 'q|' : isTopics ? 't|' : isBook ? 'b|' : '') + user.id + '|' + day;
  if ((u.total || 0) >= ALL_PER_MONTH || ((u.days || {})[day] || 0) >= ALL_PER_DAY || ((u.users || {})[uk] || 0) >= (isQuiz ? QUIZ_PER_USER_PER_DAY : isTopics ? TOPICS_PER_USER_PER_DAY : isBook ? BOOKS_PER_USER_PER_DAY : PER_USER_PER_DAY)) return out({ error: 'limit' });
  const users: Record<string, number> = {};
  for (const k in (u.users || {})) if (k.endsWith('|' + day)) users[k] = u.users[k];
  users[uk] = (users[uk] || 0) + 1;
  const next = { total: (u.total || 0) + 1, days: { ...(u.days || {}), [day]: ((u.days || {})[day] || 0) + 1 }, users };
  const { error: we } = await admin.from('docs').upsert({ path, owner: OWNER, data: next, updated_at: new Date().toISOString() });
  if (we) return out({ error: 'count' });

  if (isBook) {
    // a short English description for the bookshelf; based on Open Library's text when there is one
    const ti = s(body?.title, 120).trim(), au = s(body?.author, 80).trim(), src = s(body?.source, 1500).trim();
    if (!ti) return out({ error: 'bad' });
    const bp = `Write a short description of the book "${ti}"${au ? ' by ' + au : ''} for a personal bookshelf. Language: English.
- 2 to 3 short sentences, at most 300 characters. What it is about, without giving away the ending.
- Plain and factual, no marketing language, no rating.
${src ? '- Source (blurb): ' + src + '\n- Stick to the source, invent nothing.\n' : '- If you do not know the book for sure, answer only with: EMPTY\n'}Answer only with the text.`;
    const bt = await ask(bp, 400, undefined, true, true);
    if (bt === null) return out({ error: 'ai', why: lastFail.join(', ').slice(0, 200) });
    let ds = bt.trim().replace(/^["„]|["“]$/g, '');
    try { const j = JSON.parse(ds); if (typeof j === 'string') ds = j; else if (j && typeof j.text === 'string') ds = j.text; else if (j && typeof j.ds === 'string') ds = j.ds; else if (j && typeof j.description === 'string') ds = j.description; } catch { /* plain text */ }
    if (!ds || /^(EMPTY|LEER)\b/i.test(ds)) return out({ ds: '' });
    return out({ ds: ds.slice(0, 420) });
  }

  if (isTopics) {
const avoidT = (Array.isArray(body?.avoid) ? body.avoid : []).slice(-24).map((x: unknown) => s(x, 28)).filter(Boolean);
const prompt = `Suggest 6 topics for a quiz show among friends. Language: English.
- Concrete and surprising rather than general (so "Inventions from China" rather than "History"), across different areas, at least one from pop culture and one from nature or science.
- Each topic at most 3 words, no emojis.
${avoidT.length ? '- Do not repeat: ' + avoidT.join(', ') + '\n' : ''}Answer only with JSON: ["Topic 1","Topic 2","Topic 3","Topic 4","Topic 5","Topic 6"]`;
const tt = await ask(prompt, 200, undefined, false, true);
if (tt === null) return out({ error: 'ai' });
const mt = tt.match(/\[[\s\S]*\]/);
let ta: any; try { ta = JSON.parse(mt ? mt[0] : ''); } catch { return out({ error: 'parse' }); }
return out({ topics: (Array.isArray(ta) ? ta : []).filter((x: unknown) => typeof x === 'string').slice(0, 6).map((x: string) => x.slice(0, 28)) });
}

if (isQuiz) {
    const n = Math.min(10, Math.max(4, num(body?.n) || 8));
    const avoid = (Array.isArray(body?.avoid) ? body.avoid : []).slice(-30).map((x: unknown) => s(x, 140)).filter(Boolean);
    const LV: Record<string, string> = { leicht: 'easy', mittel: 'medium', schwer: 'hard', easy: 'easy', medium: 'medium', hard: 'hard' };
    const level = LV[body?.level] || 'medium';
    const tq = await ask(QUIZ(s(body?.topic, 80).trim(), level, n, avoid), 1600, undefined, true, true);
    if (tq === null) return out({ error: 'ai', why: lastFail.join(', ').slice(0, 200) });
    const mq = tq.match(/\[[\s\S]*\]/);
    let arr: any; try { arr = JSON.parse(mq ? mq[0] : ''); } catch {
      // a cut-off answer: keep every question that arrived complete
      arr = (tq.match(/\{[^{}]*\}/g) || []).map((x) => { try { return JSON.parse(x); } catch { return null; } }).filter(Boolean);
      if (!arr.length) { console.error('quiz parse', tq.slice(0, 300)); return out({ error: 'parse' }); }
    }
    const qs = (Array.isArray(arr) ? arr : []).filter((x: any) => x && typeof x.q === 'string' && Array.isArray(x.o) && x.o.length === 3 && Number.isInteger(x.a) && x.a >= 0 && x.a < 3)
      .slice(0, n).map((x: any) => ({ q: s(x.q, 200), o: x.o.map((v: unknown) => String(v).slice(0, 60)), a: x.a }));
    return out({ qs });
  }

  const txt = await ask(JSON.stringify({ projects }), 900, SYSTEM);
  if (txt === null) return out({ error: 'ai' });
  const m = txt.match(/\{[\s\S]*\}/);
  let parsed: any; try { parsed = JSON.parse(m ? m[0] : ''); } catch { return out({ error: 'parse' }); }
  const ids = new Set(projects.map((p: any) => p.id));
  const agents = (Array.isArray(parsed?.agents) ? parsed.agents : []).filter((a: any) => a && ids.has(a.id))
    .map((a: any) => ({ id: a.id, line: s(a.line, 140), next: s(a.next, 60) }));
  return out({ agents });
});
