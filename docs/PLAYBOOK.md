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
- She says it plainly when an earlier version was better ("fand davor sahs besser aus"): revert, don't argue.

## How to find good ideas
- Play the live game on phone (390x844) and desktop (1460x890) every session and look at the screenshots closely.
- Ask: what would make a player come back tomorrow, bring a friend, or smile? Prefer that over more menus.
- Every feature should feed the loop: water regularly, visit friends, play together.

## Building
- All game files are concatenated into one script: names are global. Prefix a module's names (`wd`, `WD_` in the
  forest) and grep before naming (`foKey` already existed in 03-focus.js).
- Time in the frame loop can start slightly negative on the first frame; anything that indexes arrays by time must
  be safe for that (a campfire froze the game on 4 Dec).
- Big static scenes: draw the still parts once into a canvas (and tinted night copies), draw only moving things per
  frame.

## Testing
- Restart `test/serve.py` after every build (it copies `index.html` at start). Full suite: `WORKERS=3`, about 5 min.
  A subset: `python3 test/blind/run.py <name>`.
- In scenes that scroll, targets can be off screen: give tests a hook to stand next to the thing first
  (`__forestNear`), then tap it.
- D and P journeys share test accounts: new journeys go at the end of `JOURNEYS`, so they don't run at the same time
  as journeys that use the same account.
- Tests that read real time (the telescope shows the real sky) must not depend on the hour the suite runs.
- A grid item that isn't told its column lands in the first one and can stretch it (the friend page link row did).
- If a test fails twice for the same reason, find the cause instead of rerunning.

## Tools to build (next time there's room)
- `test/shots.py`: screenshots of the main places on phone and desktop in one command, for the look check.
