# Playbook: the team's own lessons

The daily session's lessons for its future selves: add, sharpen, delete what turned out wrong. Under about 150 lines.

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
- "Make it all look professional" (4 Dec): one sprite language: the same dark outline, no checkerboard edges, round shapes
  with a shaded crescent bottom right and a lit one top left plus small bumps, paths with ragged edges that fade out.
- Poses: one clear gesture (arms framing the head read as bunny ears). A pixel of room round every sprite (no cut edges).
  Motion in arcs: a hop is a parabola with a pause on the ground.
- HUD and labels in the DOM chip style (game font, ink, paper, hard shadow), never tiny canvas digits or emoji.
- Snow lies flat (thin shaded rim at the bottom, small highlight; mixed sizes, not an even scatter). On crowns only along
  the top edge of the whole crown; firs a line on every tier; always inside the ink outline.
- She says it plainly when an earlier version was better ("fand davor sahs besser aus"): revert, don't argue.

## Taste (checklist: every point must hold, or it doesn't ship; checked on phone and desktop screenshots before shipping)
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
- Still pictures (covers, sign-in backdrop): nothing hides behind UI or touches the edge, props don't stack into one shape.
- Verdict in one line: ship / fix: <what> / revert. Sisi's past verdicts in LOG.md and this file count as precedent.

## Getting the look right in fewer rounds (6 Dec: three rounds of "fix", so the work missed main)
- Before round 1, do your own pass over every Taste point on the after shots, and look for the things she found last
  time: specks, something hidden behind the UI, props touching, season clashes, stubs at the edges.
- Show her every width up front: phone 390x844 plus desktop 1280x800, 1460x890 and 1920x1080. A layout that works at one
  width often cuts a prop at another.
- One rule per round: fix exactly what she named and nothing else, so the next round doesn't open new questions.
- A wrapping bubble or chip is as wide as its max-width, not its text (11 Dec: "lopsided"). Break lines yourself with
  `\n` (`.bub` keeps them) so the box hugs the longest line. A speech-bubble line holds about 20 characters on a phone
  (22 Dec: "Berries for Marta's tart!" wrapped, "Berries for Marta!" fit); write lines to that length. When something new shows next to an existing marker (coin,
  star), check every pixel of both in a crop: they stack into one shape.
- A pointer (tail, arrow) near the bottom buttons reads as a tooltip for the nearest button: off-screen hints get a
  centred arrow flush with the card, so place the CARD over what it means (the path down, 29 Dec: centred on the plot it sat on the
  shop button for weeks). Check 390x844, 390x664, 1280x800, 1460x890: a centred card can cover the fountain. Mouse text says "Click".
- A pattern that repeats every n pixels (snow dots, pickets, bumps) reads as a comb or zigzag: runs of different lengths
  with irregular gaps, from the box's own `rng(seed)` (12 and 18 Dec).
- When a thing moves by an offset constant, grep every coordinate of its old spot, also outside its `translate` block (19 Dec:
  two lamps stayed behind as yellow specks for 12 days). Crop each place at day and night.
## How to find good ideas
- Ask what would make a player come back tomorrow, bring a friend, or smile. When a place moves, grep every tip that
  names where it is.
- Play every new player-facing flow as a brand-new player from the real first view, on three sizes: computer, tall phone
  and a short Safari phone (390x664, the address bar eats ~180 px): `python3 test/newplayer_shots.py <dir>`. On 10 Dec the
  first round's tip sat below the screen on two of them, and its journey hid it by jumping the view down first.
- Every session: `python3 test/shots.py <outdir>` (~4 min, run it in the background) shoots the places on phone and desktop;
  read `sheet_390.png`/`sheet_1460.png` first, then single shots. The same card in every frame = the creator got a new step,
  fix the tool first. It is your own build with the mock: a wrong label may be the script's set-up.
- A tip aimed at one thing must not hide its neighbours: check the tip's box against the screen points of what sits next
  to it (`__vegSpot('crate')`, 'bush') in the journey. 23 Dec: the first sow tip hid the crate for two weeks, on the
  computer too, where the shot looked fine because the crate's corner peeked out.
- Real bugs first: Sentry (project `sisis-garden`, `search_issues`, 7d), then the full suite on origin/main before anything else.
- Check what Sisi's evening session shipped the next day, as a player: her features land without a journey and in a hurry
  (24 Dec: the trough had no outline, sat in the plant meadow and took every tap). Three questions: does it share the
  sprite language, can something else be placed on it, who gets the tap when things overlap?
- Follow each thing a player collects to where it is used (grep its counter): a dead end in the loop (forest berries,
  11 Dec; the hunt's meat after "grill only fish", fixed 21 Dec) is a cheap fix that feeds the core places. `grep -n Offen
  docs/LOG.md`: open ends Sisi's sessions left behind are ready-made picks.
- Sisi works in her own sessions, lately late at night: read the commits since the last session first, pick files she isn't
  touching, and leave "next" items she agreed in her session to her. A brand-new visitor's view: `test/serve.py` with `?out=1`.
- Players' signals first: `curl -s` the `play?stats=1` URL (the web-fetch agent hangs unattended); read `days`, `votes`,
  `places`. Its `steps` list is what is deployed (old: `plant` fires for everyone). Fetch fails: "not read" in "Heute".
  A day missing from `places` means nobody played, not a broken function. Sum `places` over days with a few lines of Python.

## Building
- All game files are concatenated into one script: names are global. Prefix a module's names (`wd`, `WD_` in the
  forest) and grep before naming (`foKey` already existed in 03-focus.js).
- A host that calls optional hooks (`arcG.up&&arcG.up()`) breaks when a game stores a flag under a hook's name (26 Dec, Sentry:
  Office Crush's `this.up` = upright threw on every finger lift). Name state after grepping the host's hooks
  (`grep -oh "arcG\.[a-z]*"`), and the host checks `typeof ...==='function'`. A journey that collects `pageerror` catches it.
- Round things: one oval helper per place (forest `wdPad`, café `ct*`), never two `ell` calls offset by a pixel (lumpy outline). Small props: letter rows, outline every piece, the material's darker step for shade. Sisi calls flat filled rectangles "not finished".

## Speed (25 Dec: the café ran at ~30 fps on a slowed phone, everything else at 60)
- Once a week, and after anything that draws every frame: `python3 test/perf.py` (4x slowed phone; 8 for headroom), before and
  after with `INDEX=` (a `dist/whole.html` built in a `git worktree` of origin/main). Frame times snap to 16.7 ms steps and wobble
  ~30 % on the cloud box: compare the `js` column over three before/after pairs, and say "a little" when they overlap (27 Dec). A place far behind the garden is a real bug for older phones, even when the shots look fine.
- `perf.py` measures each place where it opens: a thing out of view there (the camp at the forest's top) shows no gain. Add a view
  (`camp`), alternate before/after order (the second run of a pair was slower all three times, 29 Dec), and prove a draw change with a
  probe loop: the same draw 2000 times both ways (`caveFig`: 678 ms -> 49 ms).
- To find who eats the frame: a CDP profile (`Profiler.start`) per place, sorted by inclusive time per function. Line numbers
  point into `dist/whole.html` minus a fixed offset (find it from one known function). Static props drawn with `R` every frame
  (the camp) go into a once-drawn canvas; prove it pixel for pixel by drawing both ways into two test canvases (27 Dec). Look first
  for work nobody sees: layers painted over by something drawn later (the café's sky behind its own wall).
- Never write a DOM property every frame "just in case" (`el.hidden=true` each frame): every write is a mutation, and the
  pixel-canvas watcher (`01-core.js`) re-laid ~90 pictures each time. Write only on change; check with a MutationObserver
  count over 2 s (`quiet frames` journey, `__pxRuns()`).

## Testing
- Restart `test/serve.py` after every build (it copies `index.html`). Full suite `WORKERS=3`, ~34 min (223 journeys, 29 Dec; background,
  poll with `sleep 115`); a subset: `run.py <name> ...`. Under load seesaw two, swipe glide and smithy fail twice now and then: rerun alone.
- A journey must not move the view or the avatar before checking what a player is told to look at (no `__toLower`,
  `__forestNear` before a "the tip shows" check); `seen()` only proves the centre is on screen, so check the target too.
- D and P journeys share test accounts: new journeys go at the end of `JOURNEYS`.
- Test hooks share `window` with the game: before naming one (`window.__gk`), grep `src/game` for it. 27 Dec: the gardener mode's
  `__gk` silently replaced the Game Center journey's fake plugin, and main went red after the merges.
- When a merge changes how a gesture works (gardener mode: move only after a hold), grep the journeys for that gesture
  (`mouse.down(); ... mouse.move`) and update them in the same change; the morning sessions run only `--quick`.
- After a push, check the deploy, not only the push: `gh api "repos/sisiliu10/sisis-garden/actions/runs?per_page=3"` (19 Dec: Pages
  had failed since 11:35 on a dangling symlink; `curl .../version.txt` showed the old build). Never commit symlinks.
- Another session may push while you test (15 Dec: ~110 commits by 13:00): fetch right before pushing, `git rebase
  origin/main`, take `origin/main`'s `index.html` and `version.txt`, rebuild, rerun `--quick`, then push. A fresh clone
  can be shallow and detached ("unrelated histories"): `git fetch --deepen=200 origin main`, `git checkout -B main origin/main`.
- The cloud box has 2 CPUs: run `shots.py` and the suite one after the other, never together.
- `run.py` prints `# first try: FAIL ...` for journeys that pass only on the second try: read those lines, a check
  that shows up there twice is flaky and needs a cause.
- A new tappable thing in the garden: add it to `flFree` (plants) and give it a front-wins guard like `alpBehindTap`.
  `build.py` moves off-palette colours (`#8f5f38`, `#b47e50` both became `#a06c48`, so a seam vanished): pick from
  `tools/garden-palette.json` ramps and check the built line in `index.html`.
- Overlapping tap boxes: the one drawn in front (largest y) must win; `find()` over a list picks whoever comes first (19 Dec:
  Kiko's tap went to Arn; 20 Dec: the grazing alpaca took the taps on plants and friends after Sisi moved `alpHit` to the top
  of `gardenDown`). A garden tap has TWO doors: `beginTravelTouch` (10-travel.js, press and hold) and `gardenDown`; guard
  both. To find who eats a tap: a temporary `window.__dbgTap=(x,y)=>[alpHit(x,y),floraAt(x,y),...]` line, built, then removed.
- Full run red: run the same journeys on `origin/main` before touching anything (stash, build, `run.py <names>`; in the background,
  a foreground call dies at 2 min and leaves the stash behind). 26 Dec: "house" checked a card that had moved, not a bug.
- A core journey red on main after Sisi's morning commits (LOG says "auf main genauso rot") is today's real bug: her session
  reorders shared code for her feature and moves on. Find the commit with `git log -p -S<name>` and fix it without undoing her change.
- Fails twice for the same reason: find the cause. Under 3 workers it is usually a tap with a fixed wait (`wait_seen`), or a `wait_text_fn`
  whose False nobody checks (1 Jan: the hold missed, the next check passed on x alone). Use its result in the chk.
- "Gone in winter, there in summer": `color_share(pg, clip, [(r,g,b)])` (`helpers.py`) on a clip from `__garden()`, both
  seasons in one journey (17 Dec). Colours from a screenshot, not the code (`build.py` moves them to Garden 72).
- `INDEX=<file> python3 test/shots.py <dir> <views>` shoots another build (`git show origin/main:index.html > before.html`);
  `SEASON=winter` pins December; named views live in `EXTRA` (garden views start with `goHome()`). Steps run in the game's
  scope, `page.evaluate` needs `window.__…` hooks. Never two `shots.py` at once (they share `/tmp/garden-shots-page`).
- Something that moves (fireworks, a burst, a hop) is judged on a strip of frames, never one still: `python3 test/frames.py`
  (26 Dec: one still of the fireworks read as dotted wreaths; the strip showed rays that open and fall). Effects drawn after the
  night (to shine) sit in front of everything: keep them off tall things (the treehouse's crown reaches into the sky).
- Play a new feature with YOUR figure in every spot it sends you to (each tile, seat, stand), and crop your face: Sisi's
  tree café put the shift's stand spots behind the cakes on the counter at two of four tiles (28 Dec). Things painted into a
  once-drawn front layer (`B.front`) cover whoever stands behind them; derive stand spots from the props' constants, not by hand.
- Random pick-ups (smithy sticks, coins) land under a journey's tap point now and then, and a tap on them walks there: a journey
  that taps open ground clears them first (`__smithAway`, `__noGroundCoins`; 28 Dec, "jump everywhere").
- Judge small props in a 3x NEAREST crop (`_zoom.png`), not the full shot. A fix that hides or moves our own sticker beats moving
  Sisi's camera or constants.
- A feature that lives in one spot (the fireworks in the top sky) breaks silently when someone later moves the opening view (28 Dec: home
  opens on the farm). On a date feature's day, play it as a RETURNING player from the real first view (31 Dec: nobody would have seen a rocket).
  Tests must not depend on the hour or date: `garden-season`/`garden-hour`/`garden-nye` (`Ctx` pins nye off, else journeys start elsewhere that night).
- On the first day of a month, play the live game WITHOUT `SEASON=` first (`probe.py` with `SHOT=`): the whole look hangs on the date.
  1 Jan 2027: `shots.py` pinned winter and looked fine while the real game had lost its snow overnight. grep `getMonth` for every date rule.
- Measure a backlog claim before building on it (30 Dec: "the forest outline runs for nothing at the entrance" was wrong, the wood's
  edge covers your feet there; one `probe.py` read saved a pointless ship). Dropping an experiment with `git checkout <file>` also drops
  earlier fixes in that file: commit small fixes first.
- Test hooks that put you next to something random (`__forestNear('animal')`) must stay inside the place: 30 Dec the boar at the left
  edge put you at x -5 and the spear was "gone" at once. Date features: `pg.clock.set_fixed_time` keeps timers running, so a midnight
  can be crossed without a reload (garden days journey).
- To look at one state quickly: `SHOT=<dir> NAME=x python3 test/probe.py "<setup>" "<read>"` saves a shot per size (27 Dec).
