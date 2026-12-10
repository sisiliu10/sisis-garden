// The memory and relationship rules (functions/agents/npc-mem.ts), on their own. Run: python3 test/blind/run.py npc
// (or: npx esbuild functions/agents/npc-mem.ts --format=esm --outfile=/tmp/npc-mem.mjs && node test/npc-mem.test.mjs /tmp/npc-mem.mjs)
import assert from 'node:assert/strict';
const M = await import(process.argv[2]);
const T0 = Date.UTC(2026, 11, 10, 12), DAY = 864e5;
// distinct sentences (similar ones are merged on purpose)
const W = ['apple','bridge','candle','dolphin','engine','forest','guitar','harbor','island','jungle','kettle','lantern','meadow','needle','orchard','pepper','quartz','river','saddle','tunnel','umbrella','violin','walnut','yogurt','zebra','anchor','bamboo','cactus','desert','ember','falcon','glacier','hammock','igloo','jasmine','kayak','lemon','marble','nectar','olive','parrot','quilt','rocket','spruce','tulip','urchin','velvet','willow','xylophone','yarrow','zinnia','acorn','beacon','cobalt','dune','easel','fjord','garnet','hazel','iris'];
const say = (i) => `Mentions ${W[i % W.length]} and ${W[(i * 7 + 3) % W.length]} ${W[(i * 13 + 5) % W.length]}.`;
let fails = 0;
const t = (name, fn) => { try { fn(); console.log('PASS [npc] ' + name); } catch (e) { fails++; console.log('FAIL [npc] ' + name + '  -- ' + e.message.split('\n')[0]); } };

t('an old row (free notes, regard) becomes the new shape; the notes stay as one unsure impression', () => {
  const r = M.upgrade({ notes: 'Likes cardamom buns and talks about their garden.', regard: 2, visits: 4, last: T0 - DAY }, T0);
  assert.equal(r.v, 2); assert.equal(r.mems.length, 1); assert.equal(r.mems[0].src, 'unsure'); assert.equal(r.rel.aff, 2); assert.equal(r.rel.fam, 4);
});
t('broken rows and memories are dropped, never trusted', () => {
  const r = M.upgrade({ v: 2, mems: [null, 5, { t: '' }, { t: 'x'.repeat(500), k: 'nope', src: 'game', imp: 9 }], rel: { fam: 'a', mood: 7 } }, T0);
  assert.equal(r.mems.length, 1); assert.equal(r.mems[0].t.length, M.MAX_TEXT); assert.equal(r.mems[0].k, 'fact'); assert.equal(r.mems[0].imp, 3);
  assert.equal(r.rel.fam, 0); assert.equal(r.rel.mood, 1);
});
t('a visit counts once a day', () => {
  const r = M.upgrade(null, T0); M.visit(r, T0); M.visit(r, T0 + 3600e3); assert.equal(r.rel.fam, 1); M.visit(r, T0 + DAY); assert.equal(r.rel.fam, 2);
});
t('stages: stranger, guest, regular, friend', () => {
  const r = M.upgrade(null, T0); assert.equal(M.stageOf(r.rel), 'stranger');
  r.rel.fam = 1; assert.equal(M.stageOf(r.rel), 'guest'); r.rel.fam = 3; assert.equal(M.stageOf(r.rel), 'regular');
  r.rel.fam = 6; r.rel.aff = 3; assert.equal(M.stageOf(r.rel), 'friend');
});
t('the first radish becomes a memory that happened in the game, and warmth goes up once a day', () => {
  const r = M.upgrade(null, T0);
  assert.equal(M.gameEvent(r, 'deliver', { item: 'radish' }, T0, 'Ida'), true);
  assert.equal(r.mems[0].src, 'game'); assert.match(r.mems[0].t, /first radish/); assert.equal(r.rel.aff, 1);
  M.gameEvent(r, 'gift', { item: 'espresso' }, T0 + 1000, 'Ida'); assert.equal(r.rel.aff, 1, 'no second rise the same day');
  M.gameEvent(r, 'gift', { item: 'espresso' }, T0 + DAY, 'Ida'); assert.equal(r.rel.aff, 2);
});
t('the same gift twice is one memory, refreshed', () => {
  const r = M.upgrade(null, T0); M.gameEvent(r, 'gift', { item: 'espresso' }, T0, 'Ida'); M.gameEvent(r, 'gift', { item: 'espresso' }, T0 + DAY, 'Ida');
  assert.equal(r.mems.length, 1); assert.equal(r.mems[0].at, T0 + DAY);
});
t('two orders of the same drink make it "their usual"', () => {
  const r = M.upgrade(null, T0); M.gameEvent(r, 'order', { item: 'cappuccino' }, T0, 'Ida'); M.gameEvent(r, 'order', { item: 'cappuccino' }, T0 + 1, 'Ida');
  assert.equal(r.mems.length, 1); assert.match(r.mems[0].t, /usual is a cappuccino/); assert.equal(r.mems[0].n, 2);
});
t('unknown events and odd items are refused', () => {
  const r = M.upgrade(null, T0);
  assert.equal(M.gameEvent(r, 'hack', { item: 'radish' }, T0, 'Ida'), false); assert.equal(M.gameEvent(r, 'gift', { item: '<script>' }, T0, 'Ida'), false);
  assert.equal(r.mems.length, 0);
});
t('at most 30 events a day per player', () => {
  const r = M.upgrade(null, T0); let ok = 0; for (let i = 0; i < 50; i++) if (M.gameEvent(r, 'order', { item: 'espresso' }, T0 + i, 'Ida')) ok++; assert.equal(ok, M.MAX_EVENTS_A_DAY);
});
t('the AI proposes: at most two memories, never an event, never sensitive, cleaned', () => {
  const r = M.upgrade(null, T0);
  const o = M.applyProposals(r, { remember: [
    { kind: 'event', text: 'We went fishing together last week.' }, { kind: 'pref', text: 'Prefers oat milk in coffee.' },
    { kind: 'fact', text: 'Has a doctor appointment about their depression.' }, { kind: 'fact', text: 'Works as a nurse.' }] }, T0, T0 - 1);
  assert.equal(o.added, 2); assert.equal(r.mems.find((m) => /fishing/.test(m.t)).k, 'fact', 'the AI can never make an event');
  assert.ok(!r.mems.some((m) => /depress/.test(m.t))); assert.ok(r.mems.every((m) => m.src !== 'game'));
});
t('the AI cannot make a shared memory: everything it proposes is "they told you" or "not sure"', () => {
  const r = M.upgrade(null, T0); M.applyProposals(r, { remember: [{ kind: 'fact', text: 'Their dog is called Bruno.', certain: false }] }, T0, 0);
  assert.equal(r.mems[0].src, 'unsure'); assert.match(M.memLines(r.mems), /\[not sure\]/);
});
t('"forget that" removes what they said, never what happened in the game', () => {
  const r = M.upgrade(null, T0); M.gameEvent(r, 'deliver', { item: 'radish' }, T0, 'Ida');
  M.applyProposals(r, { remember: [{ kind: 'fact', text: 'Their sister lives in Hamburg.' }] }, T0, 0);
  M.applyProposals(r, { forget: ['sister lives in hamburg'] }, T0 + 1, 0); assert.ok(!r.mems.some((m) => /sister/.test(m.t)));
  M.applyProposals(r, { forget: ['radish'] }, T0 + 2, 0); assert.ok(r.mems.some((m) => /radish/.test(m.t)));
});
t('the mood moves once a visit, by one at most, and fades', () => {
  const r = M.upgrade(null, T0);
  M.applyProposals(r, { mood_delta: 5 }, T0, T0 - 10); assert.equal(r.rel.mood, 1);
  M.applyProposals(r, { mood_delta: -1 }, T0 + 5, T0 - 10); assert.equal(r.rel.mood, 1, 'not twice in one visit');
  assert.equal(M.moodNow(r.rel, T0 + 2 * DAY), 0.5); assert.equal(M.moodNow(r.rel, T0 + 5 * DAY), 0);
});
t('never more than 40 memories; the least important go first', () => {
  const r = M.upgrade(null, T0); M.gameEvent(r, 'deliver', { item: 'radish' }, T0, 'Ida');
  for (let i = 0; i < 60; i++) M.applyProposals(r, { remember: [{ kind: 'fact', text: say(i) }] }, T0 + i, 0);
  assert.equal(r.mems.length, M.MAX_MEMS); assert.ok(r.mems.some((m) => /radish/.test(m.t)));
});
t('recall picks at most 8, the relevant ones first', () => {
  const r = M.upgrade(null, T0);
  for (let i = 0; i < 20; i++) M.applyProposals(r, { remember: [{ kind: 'fact', text: say(i) }] }, T0 - i * DAY, 0);
  M.applyProposals(r, { remember: [{ kind: 'fact', text: 'Their cat Pepper hates thunderstorms.' }] }, T0 - 30 * DAY, 0);
  const got = M.recall(r, 'my cat pepper is hiding again', T0); assert.equal(got.length, 8); assert.match(got[0].t, /Pepper/);
});
t('two players never share memories: each row is its own', () => {
  const a = M.upgrade(null, T0), b = M.upgrade(null, T0);
  M.applyProposals(a, { remember: [{ kind: 'fact', text: 'Player A is learning the cello.' }] }, T0, 0);
  assert.equal(b.mems.length, 0); assert.doesNotMatch(M.memLines(M.recall(b, 'cello', T0)), /cello/);
});
process.exit(fails ? 1 : 0);
