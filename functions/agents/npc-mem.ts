// What an inhabitant remembers about one player, and how well they know each other (Sisi, 10 Dec 2026, "Living NPCs",
// phase 1). Pure functions, no network: functions/agents/index.ts reads the player's private row, runs these, writes it
// back; test/npc-mem.test.mjs runs them on their own.
// The rules, in short:
// - A memory is one short sentence with its kind and where it comes from: 'game' (it happened in the game: only the server
//   writes these, from events it checks), 'said' (the player told them) or 'unsure'. Only 'game' memories may be brought
//   up as something you did together, so an inhabitant never "remembers" a shared moment that never happened.
// - The AI may propose at most two new memories and one to forget per answer; never an 'event', never anything sensitive,
//   never longer than 120 characters; near-duplicates refresh the old one instead. At most 40 per player.
// - The relationship moves by fixed rules with daily and weekly caps; the AI only proposes a mood of -1..+1, once a visit,
//   and the mood fades back to 0. No score is shown in the game: the stage decides greetings and how open they are.

export type Kind = 'fact' | 'pref' | 'event' | 'promise' | 'impression';
export type Src = 'game' | 'said' | 'unsure';
export interface Mem { id: string; k: Kind; t: string; src: Src; imp: number; at: number; key?: string; n?: number }
export interface Rel { fam: number; aff: number; trust: number; mood: number; day: string; affDay: string; affN: number; trustWeek: string; moodAt: number; evDay: string; evN: number }
export interface Row { v: 2; mems: Mem[]; rel: Rel; visits: number; last: number; firstAt: number }

export const MAX_MEMS = 40, MAX_TEXT = 120, MAX_ADD = 2, MAX_EVENTS_A_DAY = 30;
const KINDS: Kind[] = ['fact', 'pref', 'event', 'promise', 'impression'];
// things the AI must not keep about anyone (the same spirit as the game's privacy rules): health, money trouble, family in
// trouble, faith, politics, sexuality, crime, self-harm. A match drops the memory; it is not reworded.
const SENSITIVE = /\b(sick|ill(ness)?|cancer|diagnos|therap|depress|anxiety|pregnan|medic|hospital|surgery|disab|debt|broke\b|salary|income|loan|divorc|abuse|religio|church|mosque|politic|vote|elect|gay|lesbian|trans\b|sex|arrest|police|prison|suicid|self.?harm|kill (my|him|her)self|eating disorder|password|iban|address|phone number)/i;

export const dayOf = (t: number) => new Date(t).toISOString().slice(0, 10);
export const weekOf = (t: number) => { const d = new Date(t); const w = Math.floor((Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()) / 864e5 + 3) / 7); return 'w' + w; };
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));
const num = (v: unknown, d = 0) => (typeof v === 'number' && Number.isFinite(v) ? v : d);
const words = (s: string) => s.toLowerCase().replace(/[^a-z0-9äöüß ]+/g, ' ').split(/\s+/).filter((w) => w.length > 2);

export function cleanText(s: unknown): string {
  const t = String(typeof s === 'string' ? s : '').replace(/[\u0000-\u001f<>]+/g, ' ').replace(/\s+/g, ' ').trim().slice(0, MAX_TEXT);
  if (t.length < 4 || SENSITIVE.test(t)) return '';
  return t;
}
function blankRel(): Rel { return { fam: 0, aff: 0, trust: 0, mood: 0, day: '', affDay: '', affN: 0, trustWeek: '', moodAt: 0, evDay: '', evN: 0 }; }

// any row: the old shape (notes, regard, visits, last) becomes the new one; anything broken is dropped, never trusted
export function upgrade(raw: any, now: number): Row {
  const r: any = raw && typeof raw === 'object' ? raw : {};
  const rel: Rel = Object.assign(blankRel(), r.rel && typeof r.rel === 'object' ? r.rel : {});
  for (const k of ['fam', 'aff', 'trust', 'mood', 'affN', 'moodAt', 'evN'] as const) rel[k] = num(rel[k]);
  rel.fam = clamp(rel.fam, 0, 999); rel.aff = clamp(rel.aff, 0, 99); rel.trust = clamp(rel.trust, 0, 99); rel.mood = clamp(rel.mood, -1, 1);
  for (const k of ['day', 'affDay', 'trustWeek', 'evDay'] as const) rel[k] = typeof rel[k] === 'string' ? String(rel[k]).slice(0, 12) : '';
  const mems: Mem[] = (Array.isArray(r.mems) ? r.mems : []).map((m: any): Mem | null => {
    const t = cleanText(m?.t); if (!t) return null;
    const k = KINDS.includes(m?.k) ? m.k : 'fact', src: Src = m?.src === 'game' ? 'game' : m?.src === 'unsure' ? 'unsure' : 'said';
    return { id: String(m?.id || '').slice(0, 12) || newId(t, num(m?.at, now)), k, t, src, imp: clamp(Math.round(num(m?.imp, 1)), 1, 3), at: num(m?.at, now), ...(m?.key ? { key: String(m.key).slice(0, 40) } : {}), ...(num(m?.n) ? { n: clamp(Math.round(num(m.n)), 1, 999) } : {}) };
  }).filter(Boolean) as Mem[];
  const row: Row = { v: 2, mems: mems.slice(0, MAX_MEMS), rel, visits: clamp(Math.round(num(r.visits)), 0, 99999), last: num(r.last), firstAt: num(r.firstAt, num(r.last, now)) };
  if (r.v !== 2) {   // the old free-text notes: kept once, as Ida's impression, marked unsure
    const notes = cleanText(String(r.notes || '').slice(0, MAX_TEXT));
    if (notes) row.mems.push({ id: newId(notes, now), k: 'impression', t: notes, src: 'unsure', imp: 1, at: num(r.last, now) });
    const reg = clamp(Math.round(num(r.regard)), -3, 3);
    if (reg > 0) row.rel.aff = reg; row.rel.fam = Math.max(row.rel.fam, Math.min(6, row.visits));
  }
  return row;
}
function newId(t: string, at: number): string { let h = 7; for (const c of t + at) h = (h * 31 + c.charCodeAt(0)) >>> 0; return h.toString(36).slice(0, 10); }

// how well they know each other: no number in the game, only these words
export type Stage = 'stranger' | 'guest' | 'regular' | 'friend';
export function stageOf(rel: Rel): Stage {
  if (rel.fam >= 6 && rel.aff >= 3) return 'friend';
  if (rel.fam >= 3) return 'regular';
  if (rel.fam >= 1) return 'guest';
  return 'stranger';
}
// the mood fades back to 0 by a quarter a day
export function moodNow(rel: Rel, now: number): number {
  if (!rel.moodAt || !rel.mood) return 0;
  const d = (now - rel.moodAt) / 864e5, m = Math.abs(rel.mood) - d * 0.25;
  return m <= 0 ? 0 : Math.sign(rel.mood) * m;
}

function addMem(row: Row, m: Mem) {
  const w = new Set(words(m.t));
  // the same thing again (most words shared, or the same event key): refresh the old one instead of a second copy
  const dup = row.mems.find((o) => (m.key && o.key === m.key) || (() => { const ow = words(o.t); if (!ow.length || !w.size) return false; const s = ow.filter((x) => w.has(x)).length; return s / Math.max(ow.length, w.size) >= 0.75; })());
  if (dup) { dup.at = m.at; dup.imp = Math.max(dup.imp, m.imp); if (m.key && dup.key === m.key) { dup.t = m.t; if (m.n) dup.n = m.n; } else if (dup.src !== 'game' && m.src === 'game') { dup.src = 'game'; dup.t = m.t; } return; }
  row.mems.push(m);
  while (row.mems.length > MAX_MEMS) {   // the least important, oldest goes first; things that happened in the game last
    let worst = 0;
    row.mems.forEach((o, i) => { const a = row.mems[worst]; const score = (x: Mem) => x.imp * 10 + (x.src === 'game' ? 5 : 0) + x.at / 1e12; if (score(o) < score(a)) worst = i; });
    row.mems.splice(worst, 1);
  }
}

// a new visit: counted once a day
export function visit(row: Row, now: number) {
  const d = dayOf(now);
  if (row.rel.day !== d) { row.rel.day = d; row.rel.fam = Math.min(999, row.rel.fam + 1); row.visits += 1; }
  row.last = now;
}

// something that happened in the game, told by the player's own game and checked here. Returns false if refused.
const ITEMS = /^[a-z][a-z ]{1,28}$/;
export function gameEvent(row: Row, ev: string, data: any, now: number, npcName: string): boolean {
  const d = dayOf(now);
  if (row.rel.evDay !== d) { row.rel.evDay = d; row.rel.evN = 0; }
  if (row.rel.evN >= MAX_EVENTS_A_DAY) return false;
  const item = typeof data?.item === 'string' && ITEMS.test(data.item) ? data.item : '';
  if (ev === 'visit') { visit(row, now); row.rel.evN++; return true; }
  const affUp = (n: number) => { if (row.rel.affDay !== d) { row.rel.affDay = d; row.rel.affN = 0; } if (row.rel.affN < 1) { row.rel.aff = Math.min(99, row.rel.aff + n); row.rel.affN++; } };
  if (ev === 'deliver' && item) {
    addMem(row, { id: newId('deliver' + item, now), k: 'event', t: `Brought me ${item === 'radish' ? 'the first radish' : 'a ' + item} from their own garden.`, src: 'game', imp: 3, at: now, key: 'deliver-' + item });
    affUp(1); row.rel.evN++; visit(row, now); return true;
  }
  if (ev === 'gift' && item) {
    const fav = data?.fav === true;
    addMem(row, { id: newId('gift' + item + d, now), k: 'event', t: `Gave me a ${item}${fav ? ', my favourite' : ''}.`, src: 'game', imp: fav ? 2 : 1, at: now, key: 'gift-' + item });
    affUp(1); row.rel.evN++; return true;
  }
  if (ev === 'order' && item) {
    // what they order: after the second time it is "their usual"
    const key = 'order-' + item, old = row.mems.find((m) => m.key === key), n = Math.min(999, (old?.n || 0) + 1);
    addMem(row, { id: newId(key, now), k: 'pref', t: n >= 2 ? `Their usual is a ${item}.` : `Ordered a ${item} once.`, src: 'game', imp: n >= 2 ? 2 : 1, at: now, key, n });
    row.rel.evN++; return true;
  }
  return false;
}

// what the AI proposes after a line: checked, capped and cleaned; returns what was kept (for the logs: counts only)
export function applyProposals(row: Row, j: any, now: number, visitAt: number): { added: number; forgot: number; mood: boolean } {
  const out = { added: 0, forgot: 0, mood: false };
  const adds = Array.isArray(j?.remember) ? j.remember.slice(0, MAX_ADD) : [];
  for (const a of adds) {
    const t = cleanText(a?.text), k: Kind = ['fact', 'pref', 'promise', 'impression'].includes(a?.kind) ? a.kind : 'fact';   // never an 'event': only the game makes those
    if (!t) continue;
    addMem(row, { id: newId(t, now), k, t, src: a?.certain === false ? 'unsure' : 'said', imp: clamp(Math.round(num(a?.importance, 1)), 1, 2), at: now });
    out.added++;
  }
  const f = Array.isArray(j?.forget) ? j.forget[0] : null;
  if (typeof f === 'string' && f.trim().length >= 3) {
    const q = f.trim().toLowerCase().slice(0, 80);
    const i = row.mems.findIndex((m) => m.id === f.trim() || (m.src !== 'game' && m.t.toLowerCase().includes(q)));
    if (i >= 0 && row.mems[i].src !== 'game') { row.mems.splice(i, 1); out.forgot = 1; }   // what happened in the game stays true
  }
  // trust grows when they share something of their own: once a week at most
  if (out.added && row.rel.trustWeek !== weekOf(now)) { row.rel.trustWeek = weekOf(now); row.rel.trust = Math.min(99, row.rel.trust + 1); }
  // the mood: once a visit, -1..+1
  const md = num(j?.mood_delta, 0);
  if (md && row.rel.moodAt < visitAt) { row.rel.mood = clamp(moodNow(row.rel, now) + clamp(Math.round(md), -1, 1), -1, 1); row.rel.moodAt = now; out.mood = true; }
  return out;
}

// what goes into one request: at most n memories, by importance, how recent, and words shared with what was just said
export function recall(row: Row, line: string, now: number, n = 8): Mem[] {
  const w = new Set(words(line));
  const score = (m: Mem) => m.imp * 2 + (m.src === 'game' ? 1 : 0) + Math.max(0, 3 - (now - m.at) / (7 * 864e5)) + words(m.t).filter((x) => w.has(x)).length * 2;
  return row.mems.slice().sort((a, b) => score(b) - score(a)).slice(0, n);
}
// the memories as the AI sees them: what happened, what they said, what is unsure, kept apart
export function memLines(ms: Mem[]): string {
  if (!ms.length) return '(nothing yet)';
  return ms.map((m) => `- [${m.src === 'game' ? 'happened in the game' : m.src === 'said' ? 'they told you' : 'not sure'}] ${m.t}`).join('\n');
}
