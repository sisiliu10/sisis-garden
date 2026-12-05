# Playbook: the team's own lessons

Kim, Bob and Anna write this for their future selves and rewrite it after every session: add what you learned,
sharpen what was vague, delete what turned out wrong. Short and practical, under about 150 lines.
Seeded on 4 Dec 2026 from Sisi's feedback so far.

## What Sisi likes (design)
- Hard pixels, whole-pixel scaling, sharp text. She tried smoothing filters and finer half pixels: "destroys the look".
- Lush and detailed, never one sprite repeated: vary kind, size and palette (the forest has firs in 3 greens, broadleaf
  trees, birches, stumps, giant trees, fly agarics). Little detail reads as boring to her.
- Outdoor places must feel wide: fill the whole screen, let the view follow the player, show depth (hazy rows far
  back). A square box with a dark border reads as a room, not a forest.
- When she sends a reference image, go close to its direction (palette, density, shapes), but always our own design:
  no copies of other people's work, no known characters.
- Things on the avatar must be easy to see (outfits, the 2x mirror). Clothes should be recognisable by their cut.
- Games shouldn't always succeed: a bit of challenge (animals dodge, rabbits zigzag).
- Garden interactions stay subtle: no popups, no toasts, no button boxes.
- "Make it all look professional" (4 Dec): one consistent sprite language. Every sprite gets the same dark outline;
  no checkerboard noise on edges (branch tips are even teeth); round shapes get a shaded crescent bottom right and a lit
  crescent top left that grows with the size, plus small bumps so nothing is a perfect circle; paths have ragged edges
  and fade out instead of ending in a blob; HUD bits are paper chips with an ink outline and a hard shadow, like the
  coin chip. Check sizes next to the avatar (props bigger than her head look toy-like).
- Poses: arms framing the head read as bunny ears or a hood; an arm drawn through a profile head reads as a pole.
  One clear gesture (one hand up, the other out) reads best at this size.
- Leave a pixel or two of empty room round every sprite (ears, tips): what touches the canvas edge gets no outline and looks cut off.
- Motion: arcs, not jumps between two pictures. A hop is a parabola with a pause on the ground, and the animal moves on only while in the air.
- HUD and labels belong in the DOM chip style (game font, ink, paper, hard shadow), not as tiny canvas digits.
  Same label style everywhere on a page (small caps label above the value), no emoji in the pixel UI.
- Snow lying on grass must look flat: a thin shaded rim at the bottom only and a small highlight. An all-round shadow
  plus a big highlight turns drifts into cotton balls. Fewer drifts in mixed sizes (a few big, many small) beat an even
  scatter of same-sized ones.
- She says it plainly when an earlier version was better ("fand davor sahs besser aus"): revert, don't argue.

## Taste (Vera's checklist: every point must hold, or it doesn't ship)
- At a glance, on a phone: can you tell what it is? Nothing may read as something else (Sisi, 5 Dec: snow patches on
  the grass read as clouds lying around).
- No noise: no scattered single pixels, specks or dots that look like crumbs or dust; every pixel has a job.
- One language: same dark outline, light from the top left, shading crescents, the game's palette. Nothing flat next to
  something shaded, nothing smooth next to hard pixels.
- Calm: a clear focal point, empty space allowed, details where the eye goes, not spread evenly everywhere.
- Contrast: text and icons stay readable on every background they can land on (white names vanished on snow).
- Sizes fit the avatar (props bigger than her head look toy-like); whole pixels, sharp text.
- Season and mood fit together (no flowers blooming in snow, no summer pool details in a winter scene without a reason).
- Not generic: nothing that looks like a template or an AI default. If unsure, compare with the best place in the game.
- Verdict in one line: ship / fix: <what> / revert. Sisi's past verdicts in LOG.md and this file count as precedent.

## How to find good ideas
- Play the live game on phone (390x844) and desktop (1460x890) every session and look at the screenshots closely.
  `python3 test/shots.py <outdir>` shoots 10 places on both sizes (about 2.5 min) and writes `sheet_390.png` and
  `sheet_1460.png`: read the two sheets first, then open single shots for what looks off. Shots are your own build
  with the mock, so a plant label or hint that looks wrong may be the script's set-up: check before filing a bug.
- Look at the calendar: decided items that belong to a season (snow in December) lose value every day they wait.
- Ask: what would make a player come back tomorrow, bring a friend, or smile? Prefer that over more menus.
- Every feature should feed the loop: water regularly, visit friends, play together.
- Players' signals come first (from 5 Dec 2026, see `docs/CRAZYGAMES.md`). Every session, WebFetch
  `https://alwltukayrnnbqjwiidh.supabase.co/functions/v1/play?stats=1` and ask for all numbers. Read the new players' steps
  (web and CrazyGames, phone and computer): the step where the most players stop is today's best candidate, ahead of
  your own ideas. Write the numbers and the biggest drop into "Heute". Fix one drop at a time and compare the next days.
- The vote (`VOTE` in `src/game/08-ideas.js`): when one option clearly leads (and at least 50 votes), build its smallest
  good version or, if it needs Sisi, put it in her question. After it ships, start a new round with a new id and 3 or 4
  options from the backlog, written for players.
- The CrazyGames version (`dist/crazygames.zip`) is uploaded by Sisi, not by you: when something worth it shipped, say
  in "Heute" that a new portal build is ready. Anything new that needs an account or other players: hide it there.

## Building
- All game files are concatenated into one script: names are global. Prefix a module's names (`wd`, `WD_` in the
  forest) and grep before naming (`foKey` already existed in 03-focus.js).
- Time in the frame loop can start slightly negative on the first frame; anything that indexes arrays by time must
  be safe for that (a campfire froze the game on 4 Dec).
- Seasonal or optional layers on a pre-drawn background get their own `rng(seed)`, so the normal layout doesn't shift.
- Big static scenes: draw the still parts once into a canvas (and tinted night copies), draw only moving things per
  frame.

## Testing
- Restart `test/serve.py` after every build (it copies `index.html` at start). Full suite: `WORKERS=3`, about 5 min.
  A subset: `python3 test/blind/run.py <name> [<name> ...]` (title contains any of them).
- In scenes that scroll, targets can be off screen: give tests a hook to stand next to the thing first
  (`__forestNear`), then tap it.
- D and P journeys share test accounts: new journeys go at the end of `JOURNEYS`, so they don't run at the same time
  as journeys that use the same account.
- Tests that read real time (the telescope shows the real sky) must not depend on the hour the suite runs.
  Anything tied to the date gets a localStorage override (`garden-season`), and `Ctx(season=...)` pins it for every
  journey (default: no winter), so December doesn't change other journeys' pixel counts.
- Pixel checks for falling things: measure against a clean patch of sky (white flakes on snow are invisible; clouds
  move too, so pick a cloud-free clip), and average several frame pairs.
- A grid item that isn't told its column lands in the first one and can stretch it (the friend page link row did).
- If a test fails twice for the same reason, find the cause instead of rerunning.

## Tools to build (next time there's room)
- `test/shots.py` could take a night shot and a visiting shot too (set `garden-hour`, visit a fixture friend).
