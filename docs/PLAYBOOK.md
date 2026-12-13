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
- Snow on round crowns goes only along the top edge of the whole crown. Caps on every leaf clump read as white dashes all
  over the tree (9 Dec, Bob cut it before Vera saw it). Firs: a line on top of every tier, the tips stay green. Snow stays
  inside the ink outline, never on top of it.
- She says it plainly when an earlier version was better ("fand davor sahs besser aus"): revert, don't argue.

## Taste (Vera's checklist: every point must hold, or it doesn't ship)
Vera talks like a boss (Sisi, 6 Dec 2026): a little sassy, short and sure of herself ("Honey, no." / "Now we're talking.
Ship."), never vague: each "fix" says what, where and how. When you start a Vera agent, tell her to answer in that voice.
- At a glance, on a phone: can you tell what it is? Nothing may read as something else (Sisi, 5 Dec: snow patches on
  the grass read as clouds lying around).
- No noise: no scattered single pixels, specks or dots that look like crumbs or dust; every pixel has a job.
- One language: same dark outline, light from the top left, shading crescents, the game's palette (Garden 72 and its six
  rules in `docs/LOOK.md`). Nothing flat next to something shaded, nothing smooth next to hard pixels.
- Calm: a clear focal point, empty space allowed, details where the eye goes, not spread evenly everywhere.
- Contrast: text and icons stay readable on every background they can land on (white names vanished on snow).
- Sizes fit the avatar (props bigger than her head look toy-like); whole pixels, sharp text.
- Season and mood fit together (no flowers blooming in snow, no summer pool details in a winter scene without a reason).
- Not generic: nothing that looks like a template or an AI default. If unsure, compare with the best place in the game.
- Still pictures (covers, the sign-in backdrop): nothing worth seeing hides behind UI or touches the edge; props don't
  stack into one odd shape (an apple tree's soil on a beet's leaves); no single-pixel specks (the game's lawn flowers are
  left out); no stubs of something the UI otherwise hides (a hedge row peeking out either side of a card).
- Verdict in one line: ship / fix: <what> / revert. Sisi's past verdicts in LOG.md and this file count as precedent.

## Getting Vera's "ship" in fewer rounds (6 Dec: three rounds of "fix", so the work missed main)
- Before round 1, do your own pass over every Taste point on the after shots, and look for the things she found last
  time: specks, something hidden behind the UI, props touching, season clashes, stubs at the edges.
- Show her every width up front: phone 390x844 plus desktop 1280x800, 1460x890 and 1920x1080. A layout that works at one
  width often cuts a prop at another.
- Screenshots need the real fonts: route fonts.googleapis.com and fonts.gstatic.com to `fonts/` (as `test/shots.py`
  does), or the text renders in a fallback font and Vera judges the wrong thing.
- One rule per round: fix exactly what she named and nothing else, so the next round doesn't open new questions.
- A wrapping bubble or chip is as wide as its max-width, not its text (11 Dec: "lopsided"). Break lines yourself with
  `\n` (`.bub` keeps them) so the box hugs the longest line. When something new shows next to an existing marker (coin,
  star), check every pixel of both in a crop: they stack into one shape.
- A still under UI (sign-in backdrop): measure where the card lands and the props' x range by script; every prop fully
  above or below the card, 12 CSS px from every edge, none cut. Moving a prop: crop and check what it lands on.
- A pointer (tail, arrow) near the bottom buttons reads as a tooltip for the nearest button: off-screen hints get a
  centred arrow flush with the card, never a tail aimed at a button (10 Dec, two rounds). Mouse text says "Click".
- A pattern that repeats every n pixels (snow dots on a rim, pickets) reads as a comb or a dashed line: use runs of
  different lengths with a few irregular gaps (12 Dec, caught before Vera saw it).
- Ask her for an extra "Later:" line for things outside the change: her walk and her verdict come from one agent, and
  the verdict stays about the change.
- When she ships one size but not the other (7 Dec: computers yes, phones no), ship the shipped half behind a flag
  (`GATE_TALL`) and leave the other on a branch, instead of holding all of it back another day.

## How to find good ideas
- Look at what a brand-new visitor sees before signing in (`test/serve.py` with `?out=1`, or the live page in a fresh
  browser). On 6 Dec it was an empty blue screen: the first step of the funnel had never been looked at.
- Play every new player-facing flow as a brand-new player from the real first view, on three sizes: computer, tall phone
  and a short Safari phone (390x664, the address bar eats ~180 px): `python3 test/newplayer_shots.py <dir>`. On 10 Dec the
  first round's tip sat below the screen on two of them, and its journey hid it by jumping the view down first.
- Shoot phones at device pixel ratio 3 (a real iPhone). At ratio 1 the game falls back to its smallest whole scale and
  rooms look like postage stamps no player sees (7 Dec: a whole backlog item came from that). `test/shots.py` does it.
- Play the live game on phone (390x844) and desktop (1460x890) every session and look at the screenshots closely.
  `python3 test/shots.py <outdir>` shoots 10 places on both sizes (about 2.5 min) and writes `sheet_390.png` and
  `sheet_1460.png`: read the two sheets first, then open single shots for what looks off. Shots are your own build
  with the mock, so a plant label or hint that looks wrong may be the script's set-up: check before filing a bug.
- Look at the calendar: decided items that belong to a season (snow in December) lose value every day they wait.
  Walk from one place into the next: a season or mood that stops at a doorway (snowy garden, green forest, 9 Dec) shows
  up only on the way, never on a single screenshot. In a season month, Vera's walks keep finding summer leftovers (open
  pool 8/9 Dec, fountain jet and the cottage's summer window 12 Dec): fixing one a day is a cheap, sure pick (the frozen
  fountain got Vera's ship in round 1 on 13 Dec by reusing the pool's ice ramp, sheen and glint). A seasonal variant must
  also stop the thing's particles: grep the object's position (`FOUNT.`) for spawns in `13-loop.js`. A winter
  version should also play differently where it can (the frozen pool glides), not only look different.
- Ask: what would make a player come back tomorrow, bring a friend, or smile? Prefer that over more menus.
- Follow each thing a player collects to where it is used (grep its counter: `wdBag().b`). On 11 Dec forest berries were
  counted and used by nothing: a dead end in the loop is a cheap, decided-feeling fix that feeds the core places.
- Sisi often works in her own session at the same time (11 Dec: on the café at 13:16). Before picking, read today's
  commits; pick work in files she isn't touching today, and leave "next" items she agreed in her session to her.
- Every feature should feed the loop: water regularly, visit friends, play together.
- Players' signals come first (from 5 Dec 2026, see `docs/CRAZYGAMES.md`). Every session, WebFetch
  `https://alwltukayrnnbqjwiidh.supabase.co/functions/v1/play?stats=1` and ask for all numbers: the step where the most new
  players stop (web and CrazyGames, phone and computer) is today's best candidate, ahead of your own ideas. Write the
  numbers and the biggest drop into "Heute". Unattended, the web-fetch agent waits on a permission nobody answers (8-12
  Dec); on 13 Dec plain `curl -s` from the shell got the JSON in a second: try that first. If both fail, write "not read".
  Read `days` (steps), `votes` and `places` (entries per place); an empty `days` while `places` fill means no new players
  or a broken step counter: check it, it is the funnel.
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
- Round things: `cf3Oval` (03-cafe-art.js), never two `ell` calls offset by a pixel (lumpy, uneven outline). Small props:
  `cf3Spr` letter rows, outline every piece, own material's darker step for shade. Sisi calls flat filled rectangles "not finished".
- Big static scenes: draw the still parts once into a canvas (and tinted night copies), draw only moving things per
  frame.

## Testing
- `build.py` runs `node --check` on the joined game script: a syntax error stops the build (11 Dec).
- Restart `test/serve.py` after every build (it copies `index.html` at start). Full suite: `WORKERS=3`, about 5 min.
  A subset: `python3 test/blind/run.py <name> [<name> ...]` (title contains any of them).
- A journey must not move the view or the avatar before checking what a player is told to look at (no `__toLower`,
  `__forestNear` before a "the tip shows" check); `seen()` only proves the centre is on screen, so check the target too.
- In scenes that scroll, targets can be off screen: give tests a hook to stand next to the thing first
  (`__forestNear`), then tap it.
- D and P journeys share test accounts: new journeys go at the end of `JOURNEYS`, so they don't run at the same time
  as journeys that use the same account.
- Checking falling snow where other things move (a stream, residents): count pixels that turn white or stop being white
  (`moving_white`) in a cloud-free patch of sky, averaged over frame pairs; the floor must fit the smallest screen.
- Tests that read real time (the telescope shows the real sky) must not depend on the hour the suite runs.
  Anything tied to the date gets a localStorage override (`garden-season`), and `Ctx(season=...)` pins it for every
  journey (default: no winter), so December doesn't change other journeys' pixel counts.
- Another session may push while you test: fetch before pushing; on a conflict take theirs for `index.html` and
  `version.txt`, rebuild, rerun `--quick`, then push.
- `run.py` prints `# first try: FAIL ...` for journeys that pass only on the second try: read those lines, a check
  that shows up there twice is flaky and needs a cause.
- If a test fails twice for the same reason, find the cause instead of rerunning. Under 3 workers a tap with a fixed
  wait after it is the usual cause: wait until the next thing is seen (`wait_seen`) and tap again if it isn't.
- `python3 test/gate_shots.py <dir> [url]` shoots the signed-out sign-in page at 390, 1280, 1460 and 1920 wide (own build via
  `test/serve.py`, or the live page for "before").
- The canvas is `HD` x the game pixels (7 Dec): a `toDataURL` copy has 2 x 2 image pixels per game pixel; scale it
  down (NEAREST) before using it as a one-pixel-per-game-pixel still.
- Something that moves on its own (elves drift ~17 px/s): read its spot right before each tap and retry a few times; a
  small figure in front of a bush must be tapped before the bush (`forestPointer` order), or players miss it too.
- Tests that count coins exactly: call `__noGroundCoins()` first (a walk can pick up a lawn coin).
- `tools/gate_bg.py [tall|wide]` renders the sign-in backdrop (camera locked, `GATE_GX` in bridge.js = the OX it prints);
  rerun it when the garden's look changes. Tidy a still by wrapping `bgc.fillRect` during `drawBG()`, never in the game.
- `INDEX=<file> python3 test/shots.py <dir> <views>` shoots another build: `git show origin/main:index.html > before.html`
  gives the live "before" without stashing; `SEASON=winter` pins December. Named views in `EXTRA` (not in the default set):
  garden-veg, crate, crate-card, forest-pick, forest-top, forest-east, garden-pool, garden-ice; add one when a place is
  bigger than one screen. Garden views must start with `goHome()`, or the fixture shows another player's garden (12 Dec).
  `page.evaluate` runs outside the game's scope: tests need a `window.__…` hook; shots.py steps run inside.
  Never run two `shots.py` at once: they share `/tmp/garden-shots-page`, so the "before" silently shot the "after" (13 Dec).
- Small props are hard to judge in a full shot: give Vera a 3x NEAREST crop (`_zoom.png`) next to the full shots.
