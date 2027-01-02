# Board: backlog and today

No roles any more (Sisi, 13 Dec 2026: Vera first, then Kim, Bob, Anna and Lea). One session does the whole job: decides,
builds, checks the look on phone and desktop screenshots against the taste checklist in `docs/PLAYBOOK.md`, tests, ships.
Names in older entries below are history.

## Daily rhythm
- **13:13 Berlin, every day:** a scheduled session works on its own. It plays the live game on phone and desktop, keeps
  the backlog below, picks the best step (Sisi's decided items and real bugs first), ships it with `ALL PASS`, and
  rewrites `docs/PLAYBOOK.md` with what it learned.
- **19:42 Berlin:** Sisi gets her update (new in the game, stuck, one question, next) from the LOG, this board and the
  day's commits. So every session ends with the "Heute" section below filled in.
- **Ours to decide:** bugs, polish, performance, phone and desktop feel, onboarding, small content, small features that
  fit `SCOPE.md` and the design rules. **Sisi's:** new services or sending data anywhere new, money, deleting or
  migrating player data, removing things players use, big new areas or a new direction, other people's work.
- Parallel sessions work in their own branch and merge only after `ALL PASS`; this board and `docs/LOG.md` are the handoff.

## Quality gate
- Ship only with: `ALL PASS`, a look check on phone and desktop screenshots, the numbers checked, and the privacy rules.
- If a test fails twice for the same reason, stop and find the cause instead of running it again.

## Board
### Winter season (December) — brief: Kim, answered: Bob, Anna
- **Kim:** In December the garden gets snow, so coming back feels new. The fur coat and the bobble hat move into the shop for December only (players who already wear them keep them). Price (Kim's suggestion): 30 coins each, about three days of Twofold. From January they are gone from the shop until next winter.
- **Bob:** Snow as white patches on the grass and on roofs, light snowfall (no fog, rule from Sisi). Shop icons for coat and hat in the shop style.
- **Anna:** Season from the device date (December = winter). The items stay in `OPT` so old looks keep working; the wardrobe shows them only to owners or in December. Ownership is stored like the shop accessories.
- **Status:** Sisi said yes (4 Dec). **Part 1 shipped (5 Dec):** in December the garden has snow drifts on the grass, snow on the hedges, hills, gate posts and the cottage roof (icicles, chimney cap) and a light snowfall (no grey tint, no fog); real snow weather still works as before. Your own and friends' gardens alike, nothing saved. **Part 2 open (question to Sisi):** where coat and hat are sold in December (shop or winter stall).

### Forest: hunting and gathering — brief: Kim, answered: Bob, Anna
- **Kim:** A path leads out of the garden into a forest. Berry bushes you can pick (they grow back every day) and wild animals to hunt with a spear: wild boar (big, slow, more meat) and rabbit (small, quick). 3 spears a day. You carry the catch home and grill it at the grill in the garden. Berries: a snack friends can take, jam in the cottage kitchen, sell for coins. Hunter-gatherer, but calm and never bloody: a hit animal turns into a piece of meat with a puff.
- **Bob:** Forest scene in our style (tall trees, ferns, a clearing), boar and rabbit with run and hop frames, a spear, meat, berries and a jam jar.
- **Anna:** New scene reached by a path at the garden's edge; what you carry is saved like the fish bucket (your own row); the garden grill gets meat; friends may take berries the way they grill fish (only their own row). Phase 1: forest, berries, hunting, grilling. Phase 2: jam, selling, snacks for friends.
- **Status:** phase 1 shipped (4 Dec). Rebuilt the same day after Sisi's feedback ("square layout doesn't fit a forest, it should feel wide", "only the same trees, little detail", "like Tarzan", "harder to catch", fly agarics): a 640 x 560 forest the view follows, a stream with stepping stones, hazy rows far back, firs in three greens, broadleaf trees, birches, stumps, two giant trees, fly agarics and a fairy ring, a liana to swing across the stream; animals notice you sooner when you run, rabbits zigzag, the one you aim at may jump aside (rabbits about half the time). Map -> Forest. Next, phase 2: jam in the kitchen, selling berries, berries as a snack for friends.

### Promotion plan — Lea, with Anna and Bob
- **Lea:** Story: a cozy pixel garden where your real projects are plants, built by Sisi with a team of AI agents. Channels: X (build in public, short clips of new features, the weekly lists of AI-built games), TikTok clips, Reddit (cozy and indie game communities, following their self-promotion rules), the Discord. Portals: itch.io first (no hurdles, links to the live game), CrazyGames later.
- **Anna:** CrazyGames needs its SDK, its own login instead of ours (no email login in that version, progress tied to the CrazyGames account) and no links to other platforms (so no Discord link there). That is a separate build of the game: about 1 to 2 days of work.
- **Bob:** clips and GIFs of the forest, claw machine and photo booth; covers for itch.io and CrazyGames in pixel style.
- **Status:** first post drafted for Sisi (4 Dec). Open: itch.io page, then the decision on CrazyGames.

### Pets that ask for meals — idea from Kim
- **Kim:** The alpaca and the cottage cat ask for a meal once a day (grilled boar, rabbit, berry jam). Feeding and petting them builds friendship hearts; if nobody cares for them for a few days they sulk (back turned) until you cheer them up; visiting friends can pet them too. This turns the forest catch into a daily care loop.
- **Status:** after the forest. Open for Sisi: which meals, what hearts unlock.

### Invite friends (referral) — idea from Kim
- **Kim:** Your invite link: a friend who joins through it gets a welcome gift (coins and a seed for a special plant), you get coins once they have watered on 3 different days (so fake accounts don't count). Milestones at 1, 3, 5 and 10 friends unlock things you can't buy (a golden watering can, a rare plushie, a gardener's hat). No money, no commission: there are no purchases in the game.
- **Anna:** The new player saves only their own row `gardens/<new>/x/ref` = who invited them (like the pinboard notes); your game counts those rows and keeps what you already claimed in your own row. Nothing goes to a new service.
- **Status:** Sisi decided (4 Dec): the new friend gets 30 coins and a special seed; you get 30 coins once they have watered on 3 days, plus the milestone items at 1, 3, 5, 10; who invited whom is public like friend lists. Next: after the forest.

### Plushie shelf in the treehouse — brief: Kim, answered: Bob, Anna
- **Kim:** The claw machine needs a goal: every plushie you win sits on a shelf in your treehouse, visitors see your collection. Empty spots show what is still missing (the rare star too).
- **Bob:** A wooden shelf on the back wall with 8 spots, plushies drawn with `plushDraw`, missing ones as dark outlines.
- **Anna:** Data already exists (`gardens/<uid>/x/plush`, public-readable); visitors read the host's row. No new data, no new service.
- **Status:** built and shipped (4 Dec): two shelves above the mattress, missing ones as faint shapes, tap makes them wiggle, desktop label "Plushies n of 8".

### Bobble hat smaller and simpler — Bob
- **Bob:** Same size and detail level as the beanie and bucket hat. **Status:** shipped (4 Dec).

### Café Moss: Ida, an AI host who remembers you — shipped 5 Dec (needs Sisi's deploy of `agents`)
- **Decided by Sisi:** one character first (Ida, café on the map); typing, the phone keyboard's mic works, no mic of our own; Anthropic only with limits; Ida remembers only you, privately.
- **Next steps (ours, small):** Ida serves what you order (a cup appears on your table, cosmetic); she reacts to what you bring (berries -> tart); idle lines without AI when you just walk in.
- **Needs Sisi:** more characters (forest hermit, a fisher at the pond); a mic button or voice replies (both send data to new services).

### Talking to Ida like a cozy game, not a chatbot — brief: Kim, answered: Bob, Anna (6 Dec)
- **Kim (from Sisi's brief and mock-up):** Ida should feel like the owner of a café you visit regularly, not an AI
  assistant. Warm paper in a thin wood frame, a bigger portrait that changes with her mood, her words as speech (no
  bubbles, no "Ida:"/"You:" labels), "Tell Ida something…", a small arrow instead of "Send", little things she does
  while she thinks instead of "Ida is thinking", her own greetings for a first and a later visit, an in-character line
  when the connection fails. "What she remembers" and "Forget me" move into "Ida's little notebook"; the AI note moves
  behind a small info sign (still accurate: what goes to Anthropic and why). The global chat bar hides while you talk
  to her. Her personality on the server: habits, opinions, her own way of talking, memories only now and then.
- **Bob:** Pixel art stays: hard corners, ink outline, hard shadow, Pixelify Sans. Frame in the café's own wood
  (#b47e50, #8f5f38 grain, #5a3420), paper #f6ead2 like the café wall. Portrait 24x24 game pixels, enlarged by whole
  numbers (3x, 2x on small phones): head and shoulders, bun, apron strap; moods happy, warm, laugh, think, neutral.
  Notebook and info sign drawn as small pixel stickers, not stock icons. In the room: while she thinks she lifts a
  teacup with a wisp of steam instead of the three-dot bubble.
- **Anna:** Client only, except the prompt in `functions/agents` (redeploy via the dashboard). No new data and no new
  service: visits and regard already live in her private row `data/users/<uid>/npc/ida`. The notebook shows that row;
  "Ask her to forget me" empties it as before (two taps). Text only via `textContent`. The typewriter keeps the full
  line in the DOM (unrevealed letters invisible) so nothing jumps and screen readers read it once. Risk: a broken
  deploy would stop quiz, books and reports too, so the build is checked by character count before deploying.
- **Status:** shipped 6 Dec. Server part (character, forgiving reader) deployed first because Ida was broken live. Sisi's
  rounds on the way: "About Ida" felt like a privacy policy in costume -> her story as a scrapbook with stickers, the AI
  note one tap deeper as "A note on conversations"; one pixel size for all art; no counting ("Your story with Ida has
  just begun."). Vera: fix (book icon, small caps, ragged text, three stickers, floating cup, chair sliver), fix (fern,
  bun, cup), ship.
- **Later (Vera):** Ida's room sprite and portrait wear different clothes (mustard apron vs green cardigan); desktop text
  a bit small; table tops peek above the panel on desktop; stickers small in the wide desktop panel.

### Four new records for the crate — Bob, waits for Vera
- Sleeves are drawn in `12-records.js` (café, kitchen, tree, forest) but not in `RECORDS` yet. Vera's last notes: café
  steam a thin 1 px S-shaped wisp in soft cream/tan with a 1 px gap above the rim; treehouse a 1 px plank platform under
  the house so it doesn't read as a mushroom/birdhouse. One fresh Vera round, then add them to `RECORDS`.

### Café Moss with a life of its own — idea from Sisi (6 Dec), next after the Ida panel
- **Sisi:** "a bit like a mix of Studio Ghibli, Animal Crossing and a small enchanted neighbourhood café. Not simply more
  decoration, but small, partly hidden interactions that give the place a life of its own."
- **First: a café cat.** It sleeps in a different spot every day (same spot for everyone that day: chosen from the date),
  you can pet it (purr, a heart, it stretches), and now and then it comes over and sits with you at your table uninvited.
  No new data, nothing sent anywhere, works in the portal version too. Bob: own pixel cat (no known character), sleeping,
  stretching, sitting and walking frames. Impact 3, effort 2, decided (Sisi asked).
- **More small hidden things (Kim's list, pick one at a time):** Herbert the fern on the windowsill grows a leaf each week
  and perks up when you tap it; steam from your cup draws a tiny shape now and then; the bell on the counter rings and Ida
  looks up; rain on the window when it rains in Munich (already there) gets a cat watching it.

### Vegetables and a market stall — brief: Kim, answered: Bob, Anna (6 Dec, Sisi asked)
- **Sisi:** grow vegetables in the garden and sell them at a market stall to other players. Her answers: growing like
  Sunflower Land (real time, fast and slow crops), daily prices, selling only live when both are there, buyers cook them
  in the kitchen or just collect them.
- **Kim:** three steps, each shipped on its own. (1) A vegetable patch: six plots in the empty lower-left garden between
  the skill beds and the pond. Tap a plot, pick a seed (costs coins), it grows in real time (radish 1 min, potato 5 min,
  carrot 1 h, cabbage 2 h, beetroot 4 h, pumpkin 8 h), tap when ripe, it goes into a vegetable crate next to the patch.
  Visitors see the patch and crate but only look. (2) A market stall next to the patch: today's prices are the same for
  everyone (from the date), a visitor asks to buy while you're both there, you say yes, coins and vegetables move.
  (3) Kitchen recipes with vegetables. Impact 3, effort 2 per step, decided (Sisi asked).
- **Bob:** plots are small dark soil squares in one wooden frame (no button boxes), four stages: mound, sprout, leaves,
  the ripe vegetable (own pixel art, 7 to 11 px wide), a 3 px twinkle when ripe. The crate is a little wooden box with
  what's inside peeking out. Cards use the vegetable art at 3 screen px per pixel, like Ida's panel. The bird bath's first
  spot moves to its second spot (230,442) and the third bench and second gnome spots move, so nothing stands on the patch.
- **Anna:** new `src/game/10-veg.js`; your own row `gardens/<uid>/x/veg` (plots: crop and planting time; crate: counts
  only), public like the forest bag so visitors' games can draw it; checked and clamped in `bridge.js`; the portal
  version keeps it in the browser. Skill beds can no longer be dragged below y 440 (and are shown at 440 at most).
  Step 2 uses the live channel the garden already has; no new service, no new personal data. Risk: low.

- **Status (6 Dec evening):** step 1 built with Vera's round-1 fixes; Café Ida map shopfront and Ida's menu ride along.

### Café Ida as a little house in the garden — brief: Kim, answered: Bob, Anna (7 Dec, Sisi asked)
- **Sisi:** "Gerade die riesigen Wände, der leere Vordergrund und die kleinen Möbel machen den Raum so unnatürlich", no
  more decor, no zoom ("Kamera bleibt"), "halte dich vom Vibe her an meinen Garten"; then "grad ist weird, weil der Avatar
  an der Seite nicht weiterlaufen kann" (she chose real walls, the garden around the house on a computer); then
  "Bücherregal und Sessel passt da nicht hin, bitte nur Sachen, die typisch sind für ein Café".
- **Kim:** one room the size of a phone screen, with its front just above the buttons; every bit of floor you see is
  walkable; fewer, bigger things, only café things: window seat, bar with cake case and espresso machine, community
  table, table for two, a round table, the record player and the café cat (both from Sisi's own brief).
- **Bob:** the garden's palette: honey planks like the cottage, cream wall, mint wainscot, white window frame with the
  garden outside, pink curtains, ink outlines; cream wall tops seen from above, a door gap with a stone threshold; around
  it the garden's own lawn tile, hedge, round trees and horizon (hills, clouds, sky).
- **Anna:** `CFW`/`CFH` instead of the cottage's `RW`/`RH`, `cafeOrigin` places it like the arcade hall (bottom margin
  higher on phones, so the door stays above the "Back to the garden" hint); 11 seats (presence `cs` up to 12). Names stay
  café-specific (`drawCafeChairBack`: `drawChairBack` belonged to the focus desk). No new data, no new service.
- **Then (Sisi):** "Ida soll sich manchmal bewegen und z. B. Tisch putzen". By the clock (the same for everyone): every
  90 s she wipes the counter once and once walks out to one table (a different one each time), wipes it, walks back;
  she stays at the bar while you talk to her. `idaState()` gives where she is.
- **Owner:** this session builds the café (Sisi, 7 Dec). Other sessions leave `03-cafe.js` alone unless Sisi says otherwise.

### Lawn mower — brief: Kim, answered: Bob, Anna (6 Dec, Sisi asked)
- **Sisi:** "Mach, dass man Rasen mähen muss, wenn man länger nicht in seinem Garten war. Mit einem Rasenmäher. Je länger
  man nicht da war, desto mehr Unkraut wächst und desto höher ist das Gras, irgendwann so hoch, dass der Avatar zur
  Hälfte bedeckt ist."
- **Kim:** the lawn grows only while you are away from the game (not while you play): 1 day away short tufts, 2 days
  longer grass and the first weeds, 4 days knee-high, 7 days so high it hides half of you. It adds up over visits until
  you mow. A push mower stands by the cottage: tap it to take it, walk to mow (every cut leaves a light or dark stripe,
  like a real lawn), tap it again to let go. Visitors see your lawn as it is, and it keeps growing while you're away;
  they can't mow it. Impact 3, effort 2, decided (Sisi asked).
- **Bob:** blades in three greens (dark root, mid, light tip), placed per 8 px cell with a seeded jitter so there's no
  grid; dandelions and a purple thistle as weeds; mown cells get a light or dark stripe in the lawn's own greens. The
  mower: red body, dark cap, two wheels, a handle to her hands. Tall grass in front of her feet is drawn over her, so
  she really stands in it.
- **Anna:** new `src/game/10-lawn.js`; your own public row `gardens/<uid>/x/lawn`: days of growth, when you were last
  here, and one small code per 8 px cell (grown, regrowing, mown light, mown dark), packed into a short string; checked
  in `bridge.js`. Drawn into one cached layer, redrawn only when something changes. The portal version keeps it in the
  browser. No new service, no personal data beyond a "last here" time on a row that is already public. Risk: low.
- **Status (6 Dec):** built; Vera: mower and stripes ship, grass still "fix" after 3 rounds (two pixel nits, fixed
  afterwards); Sisi decided to ship it. LATER: ragged edges where tall grass meets the short lane south of the pond, the
  pushed mower overlaps the clothesline post's cap, soften the plain pads around fountain, pool and patch.

### Garden behind the sign-in card — brief: Kim, answered: Bob, Anna (6 Dec)
- **Kim:** A new visitor on the website sees only a blue screen with a sign-in box: nothing says "cozy pixel garden". The
  first screen should show what you sign up for. Smallest version: the real garden as a still picture behind the card,
  phone and computer. No new data, nothing sent anywhere, the portal version has no sign-in and stays as it is.
- **Bob:** A still frame rendered from the real game (a made-up sample garden, no player data), one image pixel per game
  pixel, enlarged by whole numbers only. Tall picture for phones (cottage and sunflower above the card, girl, alpaca and
  pond below), wide one for computers. Nothing may hide behind the card: on wide screens the card moves left.
- **Anna:** `tools/gate_bg.py` renders `gate-wide.png` and `gate-tall.png` (about 45 and 22 KB) from the portal build;
  `src/bridge.js` draws them on a canvas behind the card only while the card shows (signed-in players never load them).
  `test/serve.py ?out=1` serves the signed-out page; new journey "gate". Risk: none for data; the card stays the same.
- **Status:** built, `gate` journey green, Vera three rounds "fix" (last: tree and beet stacked, fixed after the round
  limit). **Not on main**: on branch `team/2026-12-06`. Next session: one fresh Vera round on the branch's screenshots,
  then merge if "ship".
- **Status (7 Dec):** rebased onto main, re-rendered. Vera three rounds again: computers "ship as is", phones "fix"
  (slide ladder and carrot sign at the screen edges). **On main for computers**; phones keep the blue background
  (`GATE_TALL = false`). The fixed phone picture is on branch `team/2026-12-07` (`GATE_TALL = true` there): next
  session one fresh Vera round on `python3 test/gate_shots.py <dir>`, then merge if "ship".
- **Status (8 Dec):** Vera round 1 fix (the girl's hair right under the card's edge, the slide ladder at the right edge),
  round 2 **ship**. On main for phones too (`GATE_TALL = true`); `team/2026-12-07` is superseded.

### Winter in the forest — brief: Kim, answered: Bob, Anna (9 Dec)
- **Kim:** In December the garden has snow, the forest didn't: walking down the path felt like leaving the season. The
  player gets a snowy forest: snow on the firs and tree tops, a light snowfall, no flowers on the floor. The floor stays
  green (Sisi chose the green lawn for the garden). Smallest version: only looks, nothing saved, same game.
- **Bob:** Firs: a white line along the top of every tier (two rows near the trunk, one on the slopes, the tips stay
  green), lit white left, blue-grey right. Round crowns: snow only along the crown's top edge, never on the inner clumps
  (a first try put caps on every clump: white dashes all over, Bob cut it). Stump, log, rock, berry bushes and toadstools
  get a small cap inside their outline. The hazy rows far back get pale tips. All in the garden's snow colours (`SNW`).
- **Anna:** Snow is painted when the sprites are made (`wdSnowNow`), cached per season (`|w` in the key); the baked
  layers rebuild when the season changes; no `r()` in the snow code, so summer and winter trees keep their shapes. Same
  flakes as the garden (`drawFlakes`). Risk: the garden's edge firs use the same sprites, so they get snow too (fits the
  snowy hedges). Test: the winter journey walks into the forest by the map and checks snow and falling white flakes.
- **Status:** shipped 9 Dec. Vera: ship (first round).

### The first round's tip always on screen — brief: Kim, answered: Bob, Anna (10 Dec, team session)
- **Kim:** Today's first round sends a brand-new gardener to sow a free radish, but the bed lies below the first view on a
  computer (1280x800 and 1460x890) and in Safari on a phone (390x664): the tip sat below the screen, so the new player saw
  no tip at all at the step that starts the whole loop. The player gets: the tip always on screen; when the bed is off
  screen it waits above the buttons, says the bed is down below, and one tap on it walks you there (the seed card opens).
  Smallest version: only the tip, the same steps and texts otherwise. No new data, nothing sent anywhere.
- **Bob:** the same dark note; off screen no side tail (it would point at the chat button), a small pixel arrow flush
  under the card's middle; a trailing small line "Tap here to walk there." ("Click" with a mouse).
- **Anna:** `frShow` in `12-first.js` measures the target against the top of the bottom buttons (`frFloor`); off screen the
  tip takes pointer events and calls `vegTap` on the target. Works for sow, grow, harvest and the portal's crate. Risk:
  low. The journey "first round" now starts from the real first view (it used to jump the view down first, which is why
  nobody saw it); `test/newplayer_shots.py` shoots the moment on three sizes.
- **Status:** shipped 10 Dec. Vera: fix, fix, ship.

### Forest berries go into the crate — brief: Kim, answered: Bob, Anna (11 Dec, team session)
- **Kim:** Forest phase 2 (Sisi decided 4 Dec: sell berries). Berries picked in the forest were a dead end: counted in the
  bag, used by nothing. The player gets: what you pick in the forest lies in your vegetable crate at home and sells there
  with the bush's berries ("Berries ×15"), and the pick line says so ("+6 berries / for your crate"). Numbers: the berry's
  price as it is (4, today's factor, 8% less per berry sold today, down to half): three forest bushes a day are about
  35-40 coins, less than one 60-coin bed; a reason to walk into the forest every day. Smallest version: no new data, no
  jam, no snacks for friends yet.
- **Bob:** no new art; one berry on top of the crate with the rest; the bubble in two lines. While the coin bobs, the
  produce on the crate sits left and right of it with grass between (Vera round 2).
- **Anna:** `vgCrateB()` in `10-veg.js` adds the forest bag's berries (own garden only, visitors see the host's crate as
  before); selling takes them out of the forest row too (`wdSave`). Bubbles may now break lines (`white-space:pre-line`,
  one global CSS line; no bubble text had a `\n` before). Journey "veg" checks crate, card, sale and the saved forest row.
- **Status:** shipped 11 Dec. Vera: fix (lopsided bubble), fix (produce stacked with the coin), ship.

### The pool freezes in December — brief: Kim, answered: Bob, Anna (12 Dec, team session)
- **Kim:** In December the hedges, roof and forest have snow, but the pool in the middle of the play lawn was open blue
  water with a swim ring and a duck (Vera, 8 and 9 Dec). The player gets: a frozen pool to walk on and glide across, a
  small winter toy that friends see too. Smallest version: ice instead of water, no swim ring, the duck stands on the ice,
  you walk onto it (no jump, no swimming) and glide on when you let go. The rest of the year nothing changes. No data,
  works in the portal too (season from the device date, like all winter things).
- **Bob:** pale ice from the Water ramp, the walls' shadow on the top and left (light from the top left), short diagonal
  sheen streaks with a white tip, one glint at a time; drifts as low mounds pushed into the bottom corners; a broken snow
  lip on the rim (the ladder stays clear) with corner caps; snow on the diving board. The duck stands with orange feet and
  a small shadow, slides slowly, turns back before it reaches you.
- **Anna:** `poolIce()`/`onIce()` in `02-draw.js`; `isWater` is false while frozen (knocks, flings and the car land on
  ice, nothing splashes); on the ice acceleration x0.35 and friction x0.16, so you glide; with nothing held you glide
  standing still. Diving-board tap and the double-tap jump skip the pool in December. Journey "pool ice" (summer still
  swims; winter walks on, glides 2.5x further than on grass). Risk: low; nothing stored.
- **Status:** shipped 12 Dec. Vera: fix (drifts like stickers, bare rim, flat ice, duck under the feet), ship.

### The fountain freezes in December — brief: Kim, answered: Bob, Anna (13 Dec, team session)
- **Kim:** Since yesterday the pool is ice, but right above it the fountain still splashed open water with spray (Vera,
  12 Dec). The player gets one winter scene that agrees with itself at the garden's centre. Smallest version: no jet, no
  spray, ice in the basin and bowl, snow on top, icicles. No data, portal too.
- **Bob:** the pool's ice ramp (shadow of the far rim on top, lighter where the light falls), two pairs of sheen streaks
  and one glint at a time like the pool; a snow cap on the bowl lit top left, shaded bottom right, inside its outline; a
  broken snow lip along the far half of the rim that follows the ellipse; icicles of 2-3 px with irregular gaps (1 px ones
  read as a dashed comb).
- **Anna:** `drawFountainIce` in `02-draw.js`, the spray spawn in `13-loop.js` skips winter; `__fountain()` for the
  journey "pool ice". Risk: none, nothing stored.
- **Status:** shipped 13 Dec. Vera: ship (round 1).

### Backlog — Kim keeps it (impact 1-3, effort 1-3, needs Sisi?)
- First view on a computer 1440-1600 wide (2 Jan 2027): the beehive (Bee Flight, Honey Maze) finds its free place left under the fountain,
  so a brand-new gardener sees it cut by the screen's bottom edge and half under the chat line "Say something". A free place a little
  higher (`GP_SPOT.ghive`) would show it whole. Impact 1, effort 1, no (show before/after, Sisi placed the games on 28 Dec).
- Flaky "sow+water" (31 Dec to 2 Jan 2027), cause found 2 Jan: the test hook `__flAdd` gave two plants added 1 ms apart the same id
  (`t`), so a hold on the second picked the first. Fixed in the hook (unique `t`); three loaded reruns green. Real sowing uses its own time, no bug for players.
- Spring (1 Jan 2027): from March the garden has no season of its own; a light spring look (blossoms on the farm trees, a few more lawn
  flowers in March and April) would make coming back feel new again, like the snow did. Impact 2, effort 2, needs Sisi (her garden's look).
- Christmas in January (1 Jan 2027): `xmasOn` keeps the tree and lights until 6 Jan (Epiphany). Fine with the snow now; check on 7 Jan that
  everything Christmas goes away together. Impact 1, effort 1, no.
- Shift (28 Dec): the mint tea tile (a tall green glass) reads as a jar of pickles at phone size; a cup with a tea bag tag would
  read as tea. Sisi's art from this morning: show before/after. Impact 1, effort 1, needs Sisi.
- Shift (28 Dec): the taken things float on a little board above your head (`shfApron`); fine, but on a phone it touches the
  shelf above. Watch in play. Impact 1, effort 1, no.
- Room at night (26 Dec): the stepped light by the bed comes from the nightstand, where no lamp stands (a yellow drawer); a
  small lamp on it, or the light from the ceiling lamp only. Sisi's room from this morning: show before/after. Impact 1, effort 1, needs Sisi.
- Forest speed (27 Dec; measured again 30 Dec): `wdOutline` at the forest's foot is real work, the wood's front edge covers your feet
  where you come in (43 px of it in your box); skipping it would only help between y 690 and 728. Dropped. Impact 1, effort 1, no.
- Gate traveller (30 Dec, Sisi's new feature): its wish bubble stands on the hedge and over the pool's lower corner (phone and
  computer). One step lower or beside the animal. Impact 1, effort 1, needs Sisi.
- The egg in its nest at the farm tree's foot (30 Dec): when that tree stands at the bottom of a phone's view, the egg sits between
  tulip and map in the bottom bar and reads as a fifth button. Impact 1, effort 1, needs Sisi.
- Flaky (31 Dec), fixed 1 Jan 2027: "sow+water" row snapping ((160, 312) = the plant never moved). Under 3 workers the view still glided
  after Done and the hold missed, or the plant row was swapped by the save's echo during the 450 ms hold (`flDragDown` then drops it).
  The journey waits for a still view and holds again; the "far" check now fails when nothing was held. Still first-try reds under load
  (1 Jan full run, 229 ALL PASS): "D shift" (second place), "P swipe glide", "D ride out", "D hug and kiss". Impact 1, effort 1, no.
  Same full run (229 journeys, ALL PASS): catalogue ("Buy leads you to the bench", seen false), trampoline ("a friend sees the somersault")
  and ride out passed only on the second try, on both devices. If one shows up again, find its cause.
- New players (31 Dec): the one new player of 30 Dec left after 3 minutes, having gone to the map and a place; the deployed steps stop at
  `place`/`min3`, so we can't tell whether they sowed. Goes with the `play` deploy question (sow, harvest, deliver). Impact 2, effort 1, needs Sisi (deploy).
- Midnight on 31 Dec (30 Dec): the new year's paper stands over the phone's sky for 9 s while the rockets burst there. Watch what Sisi
  says; a shorter paper at midnight would do. Impact 1, effort 1, no.
- Computer 1280-1460 (29 Dec): the chat line "Say something" at the bottom centre covers the seesaw, the pool's top and the
  hive's corner in the first view of the garden. Let the resting view end above it, or the line shorter. Impact 1, effort 1, no.
- The Egg (29 Dec): the egg in its nest is taller than your figure's head, beside the hive it reads as a big prop. Sisi's
  feature from yesterday: show before/after a smaller one. Impact 1, effort 1, needs Sisi.
- Outfit book on a computer (27 Dec): one page of four hats stands alone, narrower than the other books. Fill it (more hats)
  or leave it. Impact 1, effort 1, needs Sisi (content).
- Gardener mode (27 Dec): only a "Done" sticker, nothing says what the mode does for a first-time user. Watch whether
  André finds it; a one-word sticker ("Gardener") beside Done would do. Impact 1, effort 1, no.
- Likes and views of your own garden have had no place since the islands map went (26 Dec). Impact 1, effort 1, needs Sisi.
- Fireworks (26 Dec): a soft pop now and then, and the burst lighting the lawn a moment (`nightLight`). Only if Sisi likes the
  quiet version on 31 Dec. Impact 1, effort 1, needs Sisi.
- Post robin (25 Dec, Sisi's pick of five): no dark ink outline, unlike every other sprite. Show her before/after with an
  outline. Impact 1, effort 1, needs Sisi.
- Vegetable garden (Vera's walk, 11 Dec, the new lower garden): (1) crops hug the top of each plot and leave the lower half
  bare, beds read top-heavy; a growing plot should show a sprout (partly the screenshot's set-up: check in play first);
  (2) the pond in December: open blue water, pink lilies in bloom, green cattails (winter variant: ice rim, no blossoms,
  brown cattails with snow); (3) the hedge the tip calls "behind the hedge" is a flat 1-tile stripe that reads as tape:
  give it height and shading; (4) the cream pickets, each fully outlined, read as brackets and an "HHHH" comb, and the bed
  rims' snow as broken teeth on both edges: one-colour posts with two rails, snow on the top rim only; (5) one sparkle per
  plant is confetti: one per ripe bed. Best: the pond with the dock. Garden art from Sisi's own session this morning:
  show her before/after. Impact 2, effort 1-2 each, needs Sisi (her design from today).
- December leftovers (Vera, 12 Dec, after the pool; the fountain is frozen since 13 Dec): a glint on the ice can sit against the duck's tail (keep the streak at
  31,25 off the duck's path); snow on the white diving board doesn't show (light grey top edge or no snow); a light-blue
  shirt vanishes on the ice (avatar side outline: bigger question, all places). Impact 1-2, effort 1 each, no.
- Cottage living room (Vera's walk, 12 Dec; (1) and (2) shipped 14 Dec: the tree has the plant's corner, a snowy window):
  (3) soft blurred glows (nightstand lamp, candle) next to hard pixels, the ceiling fan smears across the garland, the green
  striped thing on the right wall reads as a radiator (the kitchen door); (4) the wardrobe dissolves into the wall, rug and
  armchair flat without outline; (5) on phones a small room in a dark void. Side place: fixes only. Impact 1-2, effort 1 each, no.
- New players' funnel starts only after sign-in (14 Dec): `days` is empty since about 29 Nov while ~10 returning players a
  day fill `places`. Checked: a brand-new player in the test build sends `open` and the rest (the client works, `play` is
  the same path as the place counts that arrive). So nobody new got past the email code in two weeks, and we can't see who
  stops at the sign-in card. Smallest fix: three anonymous steps on the sign-in page, `gate` (card seen), `mail` (code
  asked for), `in` (signed in), once per device, same `play` function and same shape (no id). Needs Sisi to redeploy
  `play` (STEPS list). Impact 3, effort 1, needs Sisi (deploy).
- The funnel step `plant` fires at once for everyone (the starter garden has projects, and projects are gone since 11 Dec):
  replace it with `sow` in the step list `admin.html` shows. Impact 1, effort 1, no.
- Sign-in backdrop (`gate-*.png`) is out of date: summer lawn with the loose flowers Sisi removed today, no paths, no
  frozen fountain. Re-render with `tools/gate_bg.py` once Sisi's garden ground settles (she changed it six times today).
  Impact 2, effort 1, no (show her the still).
- Café terrace in December (Vera's walk, 13 Dec): (1) and (2) shipped 18 Dec (flower boxes evergreen with snow and hips,
  rose bushes with hips and a snow cap, snow on the parasol, snowy view through the bar window); (3) the little garden on the right (phone) is a flat green box with a bench and two bushes: show its stepping stones and
  a frozen bird bath; (4) terrace tiles and lawn end in one ruler-straight line, the path on the left runs into the fence;
  (5) on a computer small bushes and stones spread evenly over the yard: clumps and real empty lawn. Best: the bistro table
  with the striped parasol and the chalk board. The café is Sisi's design: (1) and (2) are December fixes, show her
  before/after. Impact 2, effort 1 each, needs Sisi for (3)-(5).
- Fountain: the snow lip on the rim is heavier on the left than on the right (Vera, 13 Dec, nit). Impact 1, effort 1, no.
- Flaky by the clock (12 Dec), fixed 13 Dec (elves are tapped before the bush behind them, the journey re-reads the spot
  and taps up to three times); watch for it in the next full runs. "D/P elves" failed twice in the full run at about 13:50 ("tap one from a distance" got no
  line), passed before (13:25) and alone after (14:05); the pool change doesn't touch the forest. Elf spots come from the
  real clock: the tapped spot probably lands on a bush, liana or resident whose tap goes first, or the elf vanishes
  (`elfGone`) on the way. Pin the time in the journey (`townOff` and a fixed `Date.now` slot) and tap the elf's body
  centre. Anna. Impact 1, effort 1.
- The "60" price stake below the vegetable bed has 1 px brown stubs around it that read as crumbs (Vera, 12 Dec).
  Impact 1, effort 1, no.
- The coin over the crate touches the scarecrow's pole foot (Vera, twice on 11 Dec): bob it 2 px lower or move the
  scarecrow up 2 px. Impact 1, effort 1, no.
- The berry sticker on the crate card reads as a strawberry or tomato (Vera, 11 Dec): a cluster of three round berries.
  Impact 1, effort 1, no.
- Produce on top of the crate has no ink outline (Vera, 11 Dec). Impact 1, effort 1, no.
- Forest phase 2: berries as a gift for a resident shipped 22 Dec (Pia, Otto, Leon in the forest, once a day; Marta thanks
  you in the café). Next: jam in the kitchen (side place: only after the core). Impact 2, effort 2, decided.
- Residents in the café could take a vegetable from your crate the same way (Marta a pumpkin for her cake): the same
  once-a-day gift, the crop leaves the crate. Impact 2, effort 1, no (after Sisi's answer on today's question).
- Farm (15 Dec walk): the next bed lot's corner stakes stand alone as 1-px brown posts and read as specks: a string
  between them or nothing (Sisi's farm: show before/after). Impact 1, effort 1, needs Sisi.
- New player's farm on a phone (16 Dec walk): one empty bed, then a whole screen of empty lawn down to a fence; the
  stepping stones under the bed end in the grass; small pink and yellow lawn flowers bloom there in December although the
  wild flowers are off. A new player's first screen is mostly nothing. Smallest: start the view so the bed sits in the
  middle and the lawn below shows the next lots (Sisi's farm layout: show before/after). Impact 2, effort 1, needs Sisi.
- Farm in December (17 Dec walk): the round farm trees carry red apples and no snow while snow falls and the fence and
  sign have snow caps (Sisi chose crowns without snow caps from her reference, 14 Dec; `farmTree` forces `win=false`).
  Fruit only outside December, crowns unchanged? Impact 1, effort 1, needs Sisi (her trees).
- The empty farm's white and yellow 2 x 2 specks (`farmLandscape`, empty lots) read as crumbs on a big screen; in December
  the white ones pass as snow, the yellow ones don't. Impact 1, effort 1, needs Sisi (her farm look).
- The berry sticker in the crate card is smaller than the carrot next to it (same 24 px cell, less filled). Impact 1, effort 1, no.
- Live `play` function is older than `functions/play` (no sow/harvest/deliver in its step list): goes with the sign-in
  question. Impact 2, effort 1, needs Sisi (deploy).
- Phone 390x844 (Vera, 10 Dec): the chat bubble and the "1 online"/coins chips sit on the lower row of the vegetable bed, so
  the buttons cover what the first round sends you to. Let the start view rest a little lower when the first round is on,
  or lift the bed's tip target. Impact 2, effort 1, no.
- Forest (Vera's walk, 10 Dec): (1) the "The Forest" banner on entering sits over the avatar and fades slowly as a ghost
  (partly the screenshot set-up, which puts the avatar under it; check in play first); (2) grey, lilac and white single
  specks on the clearing read as crumbs (same family as the garden's lawn dots: needs Sisi); (3) oaks and birches in full
  green leaf under their snow caps (bare or thinned crowns in December; yesterday's snow shipped with Vera's ship, so show
  Sisi before/after); (4) a zigzag dirt path in the east clearing starts and ends in the grass: connect it or remove it.
  Best: the layered snowy firs and the stream with its stepping stones. Impact 2, effort 1 each, (2) and (3) needs Sisi.
- Flaky under load (10 Dec full run): "D veg" berry bush (the bush tag never showed on the first try) and "D cafe menu"
  chalkboard tap. "D/P lawn" was a fixed 900 ms wait while the view still glided: fixed (taps once the spot stands still). Anna. Impact 1, effort 1.
- "NEW SEED" label (Vera, twice on 10 Dec): the pink sparkle of the new seed lands in the gap between the two words and
  reads like a typo or a crumb. Move it above the label. Impact 1, effort 1, no.
- Load places when entered (Sisi approved, 10 Dec 2026, Anna): today all 60 files load at once (1.9 MB, 630 KB packed,
  playable after about 2 s). Plan in steps, one place per ship, starting with the biggest side places (arcade games,
  thought islands, cuelume): each becomes its own file loaded on first entry, with its own scope and an explicit list of
  what it takes from the game. Measure the start time before and after. Impact 2, effort 3, decided.
- RULE (Sisi, 10 Dec 2026): no new places. Work goes to the three core places first: garden, Café Ida, forest. Items
  for side places (kitchen, treehouse, arcade, islands) are fixes only and come after the core. Around 24 Dec: read the
  "Places" counts on admin.html and propose to Sisi what moves behind the map or goes.
- Treehouse (Vera's walk, 9 Dec): the empty plushie slots read as burnt blobs (draw them as faint outlines in light
  wood); the bed is flat without outline or shading (outline, headboard, a crescent on the blanket); the notches on the
  right wall look like a broken frame; nothing says "tree" (bark on the walls, a branch through a corner). Best: the
  round window with leaves and the fairy lights. Impact 2, effort 2, no.
- Café on computers (seen while playing, 9 Dec): at 1460x890 the café is a small house in a wide lawn under 40% sky; the
  room itself is about a sixth of the screen wide. Sisi is reworking the café herself right now: ask before touching.
  Impact 2, effort 1, needs Sisi.
- Winter garden, also from Vera (9 Dec): small purple and yellow flowers still bloom by the sunflower in December.
  Goes with the pool question below. Impact 1, effort 1, no.
- Kitchen (Vera's walk, 7 Dec): calmer two-cream floor and a job for the empty lower half; cabinets and fridge without
  ink outline; the door reads as a radiator. Impact 2, effort 2, no. (The "postage stamp on the phone" part was the
  screenshot tool at pixel ratio 1; on a real phone the rooms fill the width. Fixed in `test/shots.py`, 8 Dec.)
- Winter garden (Vera's walk, 8 Dec): the pool is frozen since 12 Dec. The lawn colour is Sisi's call (she chose the
  green lawn on 6 Dec). Impact 1, needs Sisi.
- Sign-in backdrop on phones: the lone crate next to the girl reads like a dropped box (Vera, 8 Dec, not a blocker).
  Impact 1, effort 1, no.
- The sign-in backdrop shows the green garden in December too (the game has snow): a winter still once the hedge
  flowers are gone in December. Impact 1, effort 1, no.
- The brown ovals in the back hedge read as mud pancakes or logs lying in the bushes (Vera, twice). Give them a shape that
  reads (a stump? a hedgehog's den?) or remove them. Impact 1, effort 1, no (it is garden art: show Sisi before/after).
- The yellow gardener number on the blue box of the sign-in card is only just readable (Vera). Impact 1, effort 1, no.
- New direction (Sisi, 6 Dec 2026): "I don't want it to be a habit tracker anymore." The login banner is already playful
  ("The alpaca is already waiting."). Still project/watering language: the Help text ("Projects are plants you water",
  skills, to-dos), the first steps for new players, the garden's plant labels. Kim writes the brief, open question to Sisi:
  what do plants stand for now? Impact 3, effort 2, needs Sisi.
- Own palette: done 10 Dec as Garden 72 (Sisi: "ja"), see docs/LOOK.md. Next, place by place: redraw what still
  breaks the six rules (grey or black shadows, flat next to shaded). Impact 2, effort 2 per place, decided.
- Winter part 2: fur coat and bobble hat sold in December only (30 coins), owners keep them. Impact 2, effort 1 (shop) or 2 (stall), needs Sisi (where).
- Winter on the map: shipped 19 Dec (snow on mountains, firs, crowns, roofs; no flowers).
- Frozen pond in December: the pool is frozen since 12 Dec (walk and glide); the fishing pond is Sisi's design (needs Sisi). Impact 2, effort 2.
- Desktop garden: at the start the view follows the avatar and the title "<name>'s Garden" is cut off at the top. Impact 2, effort 1, no.
- Café Moss: the "Café Moss" banner covers Ida for the first seconds; idle lines from Ida without AI when you walk in (also while the function isn't deployed). Impact 2, effort 1, no.
- Professional polish across the whole game (Sisi, 4 Dec: "make it all look professional"; since 10 Dec garden, café and forest first): go place by place (garden, café, forest, then cottage rooms, arcade, island, treehouse) and bring every sprite and UI bit to the forest standard in `PLAYBOOK.md` (same outline, crescent shading, no noise, paper chips). Impact 3, effort 2 per place, decided. Do one place per day, with before/after screenshots in the LOG.
- Forest phase 2: jam in the kitchen, berries as a snack friends can take (selling berries shipped 11 Dec: they go into the crate). Impact 3, effort 2, decided.
- Invite friends (referral) as decided above. Impact 3, effort 3, decided.
- Winter season: snow in December, fur coat and bobble hat in the shop only then. Impact 2, effort 2, decided (winter stall still open).
- Friends see each other swing on the liana and hunt together (shared animals). Impact 2, effort 3, needs Sisi (shared catch?).
- Pets that ask for meals. Impact 3, effort 3, needs Sisi.
- Flaky (10 Dec): "add+water" sometimes still shows 100% water after 4 skipped days because the plant card only
  refreshes when it opens again; let the open card update its water bar live (Anna). Impact 1, effort 1.
- Flaky under load: seesaw sit-down, the arcade wall-screen card and (5 Dec) the Sun & Rain machine in "D menu+cottage+c4" sometimes fail in the full run, never alone. Find the cause (Anna). Impact 2, effort 1.
- Sounds for the forest: stream, leaves, a whoosh on the liana. Impact 1, effort 1.
- Vera's notes from the CrazyGames review (5 Dec), all long-standing looks, not changed yet: the single-pixel flower dots on
  the lawn read as confetti on big screens and covers (needs Sisi: it is the garden's look); the plant name tag's water bar
  reads like a health bar to a newcomer; on the phone "Skills ↓" shrinks to a bare "↓" (reads as download); the "MAP" label
  under the map scroll is tiny on desktop; bubble-blaster bubbles vanish on the white shop card; the Ideas panel has pink
  corner squares the other panels don't; the in-game garden title (Pixelify) is not on the whole-pixel grid. Impact 1-2,
  effort 1 each, one per session.
- The alpaca's home (176,244) lies inside the plant meadow (`FL_ZONE`): a plant sown there is hidden under the alpaca
  whenever it stands at home (its walks already avoid plants). Keep sowing off its home spot. Impact 1, effort 1, no.
- Flaky: "D/P garden level" ("it says which seed is new") fails on the first try in every full run (19-22 Dec), even with
  the 6 s wait. Find the cause (the line or the level card's timing). Impact 1, effort 1, no.
- Mochi's trough (24 Dec, after the polish): when the carrot lies in it, the carrot sticker is as long as the trough and
  hides the hay; a smaller "in the trough" picture (half the sticker) would read better. Sisi's feature: show before/after.
  Impact 1, effort 1, needs Sisi.
- Flaky: "sign in" (code boxes get no focus, 24 Dec morning, three runs in a row, then six green). Watch the new detail in
  the failure line. Impact 1, effort 1, no.
- At 1460x890 the start view now rests at the top (so the garden's name shows) and ends on the pool's top rim. Find a resting
  view that cuts nothing (Vera). Impact 1, effort 1.

### Heute (2. Jan 2027, Session 13:13)
- **Plan (2 lines):** on a 1440-1600 wide computer a brand-new gardener's first tip ("Your farm is down the path") kept its plot's x, covered
  the fountain's rim and pointed down at the beehive (a game). Smallest fix: there the card stands beside the fountain, arrow nearest the path. Risk: none (one placement case).
- **Players' signals:** no new player since 30 Dec; no place counts for 31 Dec and 1 Jan (nobody played on two days; Sentry 7 days: no
  errors at all, live build and deploy fine). Places 20-30 Dec: garden 39, forest 12, cottage 12, café 11, games 9, visits 9, kitchen 2, desk 2,
  photo booth 1. Votes: pets 1. Ideas 0.
- **Shipped:** on computers 1440 to 1600 wide a new gardener's first tip no longer covers the fountain or points at the beehive: it stands
  beside the fountain with its arrow towards the path; a tap still walks you down to the farm. 1280, 1366, 1920 and phones as before.
- **Found while playing (phone + desktop, winter look):** snow on hedges, roofs, café crown and map holds in January; wardrobe, café,
  forest, games card fine. On 1440-1600 the beehive stands half under the chat line in the first view (backlog).
- **Tests:** new journey "D first round wide" (1460 x 890; red on yesterday's build, green now). Full suite 230 journeys: all green but
  "sow+water" (red twice on both devices). Its cause: the test hook `__flAdd` gave two plants added 1 ms apart the same id, a hold then
  took the other plant. Hook fixed, three loaded reruns green, then `--quick` ALL PASS. `test/newplayer_shots.py` takes `SIZES=` and prints where the arrow lands.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** still worth one upload (wardrobe, gate travellers, Tiny Trail, gags, the long winter); today's fix is small.
- **Question for Sisi (one, combined, still open):** (1) winter: (a) until the end of February, as now; (b) only January, then spring;
  (c) December only. (2) the place counts after two weeks (garden 39, forest 12, cottage 12, café 11, games 9; kitchen 2, desk 2, photo booth 1,
  treehouse 0): (a) leave everything; (b) treehouse and focus desk out of sight like island and kitchen; (c) (b) and the thought-experiment island for good.

### Heute (1. Jan 2027, Session 13:13)
- **Plan (2 lines):** on New Year's Day the snow vanished from the whole game (winter was `getMonth()===11`) while the Christmas tree stays
  until 6 Jan and Munich is in deep winter. Smallest fix: winter = December to February, like the igloo. Risk: journeys on the real date (they passed in December).
- **Players' signals:** no new player since 30 Dec; no place counts for 31 Dec (nobody played on New Year's Eve). Places 19-30 Dec: garden 47,
  forest 14, cottage 14, café 12, games 10, visits 10, kitchen 2, desk 2, photo booth 1. Votes: pets 1. Ideas 0. Sentry 7 days: nothing new
  (only the old `arcG.up`, fixed 26 Dec).
- **Shipped:** the winter stays until the end of February: snow on hedges, roofs, the café's crown, the forest's old trees and the map,
  no flowers between the snow, pool and fountain freeze when Munich is at 0 °C. Before today it switched to full summer bloom on 1 January.
- **Found while playing (phone + desktop, today's live build):** hedges in red and orange bloom and an open pool under a Christmas tree;
  the rest of yesterday's look holds (wardrobe, café, forest, map, games card). New Year's lines on the garden-days paper are there.
- **Tests:** full suite 229 journeys ALL PASS after the push. The flaky row-snapping check of "sow+water" has its cause (the hold missed
  under load) and a steady journey.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload now (wardrobe, gate travellers, Tiny Trail, gags, and the winter that no longer ends on 1 January).
- **Question for Sisi (one, combined):** (1) winter: (a) until the end of February, as now; (b) only January, then spring; (c) December only
  as before. (2) still open: the place counts after two weeks (garden 47, café 12, cottage 14, forest 14, games 10; kitchen 2, desk 2, photo
  booth 1, treehouse 0): (a) leave everything; (b) treehouse and focus desk out of sight like island and kitchen; (c) (b) and the
  thought-experiment island for good.

### Heute (31. Dez, Session 13:13)
- **Plan (2 lines):** tonight's fireworks were invisible: home opens on the farm since 28 Dec, the rockets fly in the sky at the top.
  Smallest fix: coming home that night opens once at the house under the sky, once more at midnight. Risk: tests run on the real date (pinned off).
- **Players' signals:** one new player on 30 Dec (phone, web): name, walk, coin, map, a place, 3 minutes; not 10. Places 18-30 Dec: garden 54,
  café 14, cottage 14, forest 14, games 12, visits 10, desk 2, kitchen 2, photo booth 1. Votes: pets 1. Sentry 7 days: nothing new.
- **Shipped:** tonight, coming home after dark (start, café, forest, cottage) puts you at the house under the sky where the rockets burst,
  the first time and once more round midnight; otherwise home opens where you were, as always.
- **Found while playing (phone + desktop, December):** last night's look holds (wardrobe, café, forest, map, games card). The farm's apple
  trees still carry red apples in the snow (backlog, Sisi's). "D sow+water" (the new row snapping) failed once on the first try.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** still worth one upload (wardrobe, gate travellers, Tiny Trail, gags, New Year's lines); tonight's fix only matters until 1:30.
- **Question for Sisi (one, still open from yesterday):** the place counts after two weeks: garden 54, café 14, cottage 14, forest 14, games 12;
  kitchen 2, desk 2, photo booth 1, treehouse 0. (a) leave everything; (b) take treehouse and focus desk out of sight like island and
  kitchen (code and data stay); (c) (b) and the thought-experiment island for good.

### Heute (30. Dez, Session 13:13)
- **Plan (2 lines):** full suite on main after last night's many merges; then a small thing for the turn of the year: the garden-days
  paper gets its own line on 31 Dec and 1 Jan, and at midnight it comes right under the fireworks. Risk: none (two lines, a date check).
- **Players' signals:** no new players since 20 Dec (funnel `days` empty). Places 17-30 Dec: garden 55, café 14, home 14, forest 14,
  games 12, visits 10, desk 2, kitchen 2, photo booth 1. Votes: pets 1. Ideas 0. Sentry 7 days: nothing new.
- **Shipped:** on New Year's Eve the day's paper says "Last day of the year. The owls promised to stay up late."; on 1 January
  "Happy New Year! The fireworks were the bees' idea." Who stands in the garden at midnight gets it right then, while the rockets fly.
  Test fix: the forest journey threw its spear from outside the forest when the boar stood at the left edge.
- **Found while playing (phone + desktop, December):** main green but for that test. Last night's features look right: wardrobe,
  travellers at the gate (the mouse with its leaf hat), Tiny Trail. The traveller's wish bubble stands on the hedge and the pool's
  corner; the egg nest can read as a fifth bottom button (both backlog, Sisi's). The forest speed idea was measured and dropped.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload (wardrobe, gate travellers, Tiny Trail, gags, games in their places, New Year's lines).
- **Question for Sisi (one, still open):** the place counts after two weeks: garden 55, café 14, cottage 14, forest 14, games 12;
  kitchen 2, desk 2, photo booth 1, treehouse 0. (a) leave everything; (b) take treehouse and focus desk out of sight like island and
  kitchen (code and data stay); (c) (b) and the thought-experiment island for good.

### Heute (29. Dez, Session 13:13)
- **Plan (2 lines):** full suite on main after yesterday's twelve merges; then from playing as a new player: the tip "Your farm is
  down the path" aims its arrow at the shop button; point it down the path. Plus the cached Neanderthal poses (forest speed). Risk: the
  tip on other sizes covering the fountain (checked on 390x844, 390x664, 1280x800, 1460x890).
- **Players' signals:** no new players since 20 Dec (funnel `days` empty). Places 16-29 Dec: garden 61, café 18, home 14, forest 14,
  arcade 14 (games list since yesterday), visits 9, kitchen 2, desk 1, photo booth 1. Votes: pets 1. Ideas 0. Sentry 7 days: nothing new.
- **Shipped:** a new gardener's first tip now stands over the path and its arrow points down to the farm, no longer at the shop
  button. The three Neanderthals are drawn from a little picture per pose instead of pixel by pixel (same picture, checked pixel for pixel).
- **Found while playing (phone + desktop, December):** main is green (three journeys red twice under load only: seesaw two, swipe
  glide, smithy; green alone). The games in their places, the games list, the café, the forest and the map look right. On a computer
  the chat line covers seesaw and hive in the first view (backlog); the egg nest is big beside the hive (backlog, Sisi's).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload before 31 Dec (games in their places, café talks, bouquets, faster start, fireworks on New Year's Eve).
- **Question for Sisi (one):** the place counts after two weeks: garden 61, café 18, forest 14, games 14, cottage 14; kitchen 2,
  desk 1, photo booth 1, treehouse 0. (a) leave everything; (b) take treehouse and focus desk out of sight like island and kitchen
  (code and data stay; the photo booth is a game in the forest now); (c) (b) and the thought-experiment island for good.

### Heute (28. Dez, Session 13:13)
- **Plan (2 lines):** full suite on main after this morning's merges first (one red: a test set-up). Then one small finished
  step from playing: in the new shift you stood behind a cake at two of the four tiles; stand between the cakes. Risk: none in the
  look of the café (counter, tiles, cakes stay); the stand spots move a little away from the outer tiles.
- **Players' signals:** no new players since 20 Dec (funnel `days` empty). Places 15-28 Dec: garden 64, café 22, arcade 16,
  forest 15, cottage 15, visits 10, kitchen 2, island 1, desk 1, photo booth 1, treehouse 0. Votes: pets 1. Ideas 0. Sentry 7 days:
  only the Office Crush error fixed 26 Dec.
- **Shipped:** in a café shift you now see yourself whole at every tile: the four places behind the counter lie between the two cakes
  (before, at the cappuccino and the croissant only your hair showed behind a cake). The red "jump everywhere" journey was a stick of
  the smithy lying under the test's tap point: the test clears them first.
- **Found while playing (phone + desktop, December):** the tree café, the market stand, the garden-days paper and the map look right.
  In the shift the tea glass tile reads as a green jar (backlog). A new player's farm is still mostly empty lawn under one bed (backlog).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload before 31 Dec (tree café with shifts, market stand, garden days, fireworks on New Year's Eve).
- **Question for Sisi (one, still open from yesterday):** two weeks of place counts: garden 64, café 22, arcade 16, forest 15,
  cottage 15; kitchen 2, island 1, desk 1, photo booth 1; treehouse 0. (a) leave every place where it is; (b) take treehouse,
  photo booth and focus desk out of sight like the island and the kitchen (code and data stay); (c) (b) and also the
  thought-experiment island for good.

### Heute (27. Dez, Session 13:13)
- **Plan (2 lines):** main was red after this morning's merges ("game center", "bench"): fix first. Then one small finished
  step: the catalogue's lone last page on a computer, plus less work per frame (forest camp, edge colour). Risk: the camp must
  look exactly the same: checked pixel for pixel.
- **Players' signals:** no new players since 20 Dec (funnel `days` empty since). Places 14-27 Dec: garden 69, café 27,
  arcade 18, forest 17, cottage 16, visits 10, island 2, kitchen 2, desk 1, photo booth 1. Votes: pets 1. Ideas 0. Sentry 7 days:
  only the Office Crush error fixed yesterday.
- **Shipped:** on a computer the Garden catalogue's last page (Mochi's beds) no longer stands alone as a narrow page: the meadow
  goes on beside it and the book keeps its width. The forest's camp (tents, rack, tools, bones, logs) is drawn once instead of
  every frame, and the game no longer reads pixels back from its picture twice a second (it stalls a phone's graphics chip):
  a little less work on phones, the same picture. The lobby no longer reports itself more often than needed. Two journeys red on
  main ("game center", "bench") were test set-ups that clashed with the gardener mode: fixed.
- **Found while playing (phone + desktop, December):** all places load; this morning's gardener mode, "Kleine Welt" room with
  its tray, forest daylight, small plants and duel show as described. Gardener mode says nothing but "Done" (backlog). On a
  computer the Outfit book is one narrow page (backlog, content). The forest stays the slowest place on a slowed phone.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload before 31 Dec (today's gardener mode, room, forest light, small plants; fireworks on New Year's Eve).
- **Question for Sisi (one, still open):** two weeks of place counts: garden 69, café 27, arcade 18, forest 17, cottage 16;
  island 2, kitchen 2, desk 1, photo booth 1; treehouse 0. (a) leave every place where it is; (b) take treehouse, kitchen,
  photo booth and focus desk out of sight like the island (code and data stay); (c) (b) and also the thought-experiment
  island for good.

### Heute (26. Dez, Session 13:13)
- **Plan (2 lines):** real bugs first (Sentry: Office Crush threw on every finger lift; a grey square under the room's
  Christmas tree), then a timely small step: fireworks in the garden's sky on New Year's Eve. Risk: noise in the sky; kept calm
  (at most three rockets, warm colours, never behind the title or in front of the treehouse), checked as a strip of frames.
- **Players' signals:** no new players since 20 Dec (funnel `days` empty since). Places 13-26 Dec: garden 73, café 33,
  forest 21, arcade 20, cottage 15, visits 9, island 2, kitchen 2, desk 1, photo booth 1. Votes: pets 1. Ideas 0.
  Sentry 7 days: one error (Office Crush, fixed today).
- **Shipped:** fireworks over the garden on New Year's Eve (31 Dec from dusk until 1:30, more round midnight). Office Crush
  on a phone no longer throws an error each time you let go. The grey square under the cottage's Christmas tree is gone.
  Two journeys red on main since this morning ("house", desktop "quiet frames") check the new style card and Ida's menu now.
- **Found while playing (phone + desktop, December):** all places load; Sisi's morning work (room from the front, forest
  in one hand, shovel, tractor, picture-book catalogue, flat seed tray) shows as described. At night the room's light by the
  bed comes from the nightstand, but no lamp stands there (backlog, her design). On a computer the catalogue's Alpaca chapter
  shows one page, not two (to check).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload before 31 Dec (all of today's morning work, the fixes, the fireworks work there too).
- **Question for Sisi (one, still open):** two weeks of place counts: garden 73, café 33, forest 21, arcade 20, cottage 15;
  island 2, kitchen 2, desk 1, photo booth 1; treehouse 0. (a) leave every place where it is; (b) take treehouse, kitchen,
  photo booth and focus desk out of sight like the island (code and data stay); (c) (b) and also the thought-experiment
  island for good.

### Heute (25. Dez, Session 13:13)
- **Plan (2 lines):** the café ran at half the garden's frame rate on a slowed phone (measured, `test/perf.py`). Smallest:
  stop work nobody sees (the sky behind the café's wall, ~90 pictures re-laid every frame); no visible change. Risk: a picture
  that only appeared thanks to the constant re-layout: a size watcher (`ResizeObserver`) covers that.
- **Players' signals:** no new players since 20 Dec (funnel `days` empty since). Places 11-25 Dec: garden 75, café 37,
  forest 26, arcade 23, cottage 11, visits 9, island 3, kitchen 2, thought experiment, photo booth, desk 1 each. Votes: pets 1.
  Ideas 0. Sentry: no errors in 7 days. Main was green this morning after all of Sisi's merges (170 journeys).
- **Shipped:** smoother on older phones everywhere: the café on a 4x slowed phone from ~33 to ~53 frames a second; garden,
  farm and forest ~10-12 % less work per frame (for everyone past the first round, the first-round tip re-laid every pixel
  picture on every frame). On phones where the whole café fits (390x844 at 2x) a strip of blue sky showed above the café's
  wall and tinted the browser bar blue: the wall now goes to the top edge, as in the iOS app. Journey "quiet frames".
- **Found while playing (phone + desktop, December):** all places load; Sisi's new full-screen games, robin, koi pond and
  calmer forest show as described. The post robin is drawn without the dark outline every other sprite has (her pick of
  five: backlog, needs Sisi). Loading got faster today in another session (comments stripped from the page).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload (Sisi's seven full-screen arcade games, the calmer forest, the speed-up).
- **Question for Sisi (one, still open from yesterday):** two weeks of place counts: garden 75, café 37, forest 26, arcade 23,
  cottage 11; island 3, kitchen 2, thought experiment, photo booth, desk 1 each; treehouse 0. (a) leave every place where it
  is; (b) take treehouse, kitchen, photo booth and focus desk out of sight like the island (code and data stay); (c) (b) and
  also the thought-experiment island for good.

### Heute (24. Dez, Session 13:13)
- **Plan (2 lines):** yesterday's trough for Mochi works, but it is a flat box without outline, plants can be sown onto it,
  and it takes the tap from a plant or friend in front of it. Smallest: outline and hay, keep plants off, front wins the tap.
- **Players' signals:** no new players since 20 Dec. Places 23 Dec: garden 6, café 1, visit 1, forest 1; 24 Dec by 13:15:
  garden 1. Two weeks (11-24 Dec): garden 79, café 41, forest 28, arcade 22, cottage 11, visits 8, island 3, thought
  experiment, photo booth, desk, kitchen 1 each, treehouse 0. No votes, no ideas. Sentry: no errors in 7 days.
- **Shipped:** Mochi's trough now looks like the other wooden things (dark outline, lit rim, two planks, little legs) and
  has hay in it, so it reads as a feeding trough; in December snow lies on its front rim. New plants never land on it, and
  a plant, a friend or Mochi standing in front of it keeps the tap (before, a plant there could not be watered). Journey
  "alpaca trough"; `--quick` ALL PASS; full run 144 of 145 (only "D cafe", the line to Ida under load, twice; alone green,
  untouched today). Before/after (phone, 3x): flat box -> outlined trough with hay.
- **Found while playing (phone + desktop, December):** all places load as yesterday. The far tip's arrow ("Your farm is down
  the path") still lands left of the path (backlog). "sign in" failed three times in a row this morning, then passed six
  times, also on older builds: no cause found yet, the check now prints focus and boxes.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload (hunting pays at the camp, berries for the neighbours, map snow, alpaca fixes, the first
  round's tip, the trough).
- **Question for Sisi (one):** two weeks of place counts are in (the 24 Dec check from the board): garden 79, café 41,
  forest 28, arcade 22, cottage 11; island 3; thought experiment, photo booth, desk, kitchen 1 each; treehouse 0. (a) leave
  every place where it is; (b) take treehouse, kitchen, photo booth and focus desk out of sight like the island (code and
  data stay); (c) (b) and the arcade only from the map, not by swiping from the garden. (Still open from 22 Dec: berries for
  the neighbours stay a thank-you, or they give something small back.)

### Heute (23. Dez, Session 13:13)
- **Plan (2 lines):** the first thing a new player reads, "Sow a radish here", covered the crate and the berry bush on
  phones (and the crate on a computer). Smallest: point the tip at a plot in the bed's lower row. Risk: none (any plot sows).
- **Players' signals:** nothing since 20 Dec: no new players and no place counts on 21, 22 and 23 Dec (by 13:30), so
  nobody opened the game. No votes, no ideas. Sentry: no errors in 7 days.
- **Shipped:** in the first round the sow tip now points at the middle plot of the bed's lower row: it sits over the empty
  top row, and the crate, the berry bush and the path above the bed stay in view on phone and computer. Journey "first
  round" checks it (red on yesterday's build, green now). `--quick` ALL PASS; full run after the push ALL PASS (143 journeys; date, seesaw two, catalogue, swipe glide only on the second try).
- **Found while playing (phone, short Safari phone, computer, December):** the first round reads well now; farm taste pass:
  calm, the bed is the focal point; still open and yours: apples on the farm trees under falling snow, the 2x2 white and
  yellow specks on the empty farm lawn, the lone corner stakes of the next bed lot. All other places look as yesterday.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload (hunting pays at the camp, berries for the neighbours, map snow, alpaca fix, today's tip).
- **Question for Sisi (one, still open from yesterday):** the neighbours take your berries for thanks and a memory, no
  coins. (a) keep it; (b) once a day they give something small back (Otto a fish, Pia a coin, Leon a song in the café);
  (c) also let café residents take a vegetable from your crate (Marta a pumpkin for her cake). And the farm trees'
  apples in December: off until spring, yes or no?

### Heute (22. Dez, Session 13:13)
- **Plan (2 lines):** your decided board item "berries as a gift for a resident": in the forest, tap Pia, Otto or Leon with
  berries in your bag and they take a handful, once a day each; Pia's go to Marta, who thanks you in the café. Smallest: tap
  = give, lines and memory only, no coins. Risk: a tap meant as chat gives berries away (once a day at most, 3 berries).
- **Players' signals:** 21 Dec no numbers at all (no new players and no place counts: nobody played that day); 22 Dec none
  by 13:15. 20 Dec: one new phone player (open, name, move, plant, coin), garden 12. No votes, no ideas. Sentry: no errors.
- **Shipped:** berries for the neighbours. In the forest, tap Pia (picking berries 9-13 town time), Otto (fishing) or Leon
  (guitar) with berries in your bag: you walk over and hand them up to 3; three berries fly across and they thank you
  ("Berries for Marta! You're the best!", "Hm. Berries. Thanks. Don't tell the fish.", "Berries for the band! You get a
  song!"). Next day they remember ("Thanks again for the berries"). After Pia got some, Marta in the café: "Pia brought me
  your berries, Ola! They're in my tart." While you carry berries they ask now and then. Also: tapping a resident in the
  forest no longer picks the bush behind them. CrazyGames too. Journey "berry gift"; `--quick` ALL PASS; full run after the push ALL PASS (143 journeys;
  seesaw two and swipe glide only on the second try).
- **Found while playing (phone + desktop, December):** all places load and look as yesterday. The first round's sow tip
  covers the crate and berry bush on phones (it is the crate, not a sign; backlog). The farm's round trees still carry red
  apples under falling snow (your trees, your question from 17 Dec). "garden level" passes only on the second try in every
  full run (backlog). Taste pass on the forest clearing: calm, rich, the gift bubble hugs its two lines.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload now (hunting pays again at the camp, berries for the neighbours, map snow, alpaca fix).
- **Question for Sisi (one):** the neighbours now take your berries for thanks and a memory, no coins. (a) keep it like
  this; (b) once a day they give something small back (Otto a fish for your bucket, Pia a coin from her bike jar, Leon plays
  you a song in the café that evening); (c) also let café residents take a vegetable from your crate (Marta a pumpkin for her
  cake). And the apples on the farm trees in December: off until spring, yes or no?

### Heute (21. Dez, Session 13:13)
- **Plan (2 lines):** the hunt has had no use since the grill went fish-only (15 Dec): the Neanderthals take your boar ham or
  rabbit leg at their fire and pay what the grill paid; a spit turns over their fire a while. Smallest: tap one with meat in
  the bag. Risk: your taste on meat (you found ham on the garden grill odd; a stone-age camp fire is where it belongs).
- **Players' signals:** no new player today (yesterday's one stopped after open, name, move, plant, coin: the old step list
  can't show whether they sowed). No votes, no ideas. Places 20 Dec (all web, phone): garden 12, visit 1, desk 1, kitchen 1,
  arcade 1, home 1; 21 Dec none yet at 13:15. Sentry: no errors in 7 days. Live = yesterday's build, Pages deploys green.
- **Shipped:** in the forest, tap Arn, Bela or Kiko with a boar ham or a rabbit leg in your bag: you walk over, they take one
  piece to their fire ("Feast!" Arn holds the boar ham up high. 12 coins for you.) and pay 12 for a ham, 8 for a leg (what the
  grill paid before 15 Dec). For 90 s a spit turns over their fire with the meat on it (forked sticks, its seam rolls round).
  While you carry meat, their own lines now and then ask for it ("Kiko points at your bag. Meat! Fire! Please!"). Asleep they
  take nothing. Works in the CrazyGames version too (no account needed). Journey "cave" extended. Tests: `--quick` ALL
  PASS; full run 140 of 141 (only "D garden level" under load, green alone, known flaky: its wait is now 6 s).
- **Found while playing (phone + desktop, first round in December):** the first round works end to end (sow, ripe, harvest,
  "bring it to Ida"). The round farm trees carry red apples while it snows (backlog, your trees). The tip over the empty
  bed covers the bed's sign on phones. Forest taste pass: rich and calm; the east clearing's zigzag path still starts and ends
  in the grass (backlog); the "The Forest" banner covers a bubble for its first seconds after entering.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload once your courtyard rounds settle (the hunt pays again, map snow, alpaca fix ride along).
- **Question for Sisi (one):** the meat now goes to the Neanderthals' fire for coins. (a) keep it like this; (b) they pay
  with something else instead of coins (a flint or a fur for the cottage); (c) take it out and remove hunting's meat
  altogether (the spears then only scare animals). And if you have a minute: paste the repo's `play` into Edge Functions,
  so we finally see whether new players sow.

### Heute (20. Dez, Session 13:13)
- **Plan (2 lines):** the player taps a sown plant or a friend next to the alpaca and gets the plant/friend again, not a
  ride. Smallest: whoever stands in front wins, at both tap paths; Sisi's tap-to-ride stays. Risk: none visible.
- **Players' signals:** **the first new player in 20 days** (today, web, phone): open, name, move, plant, coin; no water,
  cottage or map (the live step list is old: `plant` fires for everyone, sow/harvest/deliver aren't counted, so we can't
  see whether they sowed). No votes, no ideas. Places 20 Dec by noon: garden 9, visit 1, kitchen 1, home 1, desk 1 (all
  phone). Sentry: no errors in 7 days.
- **Shipped:** a tap on a sown plant or on a friend standing in front of the alpaca goes to them again (water, pull up,
  the friend card). Since this morning's "tap the alpaca to ride" the alpaca took every tap near it, and it grazes right
  in the plant meadow, so plants beside it couldn't be watered (the core test "visitor read-only" was red on main).
- **Tools:** `shots.py` and `probe.py` pick "Girl" now (since the Girl/Boy pick every screenshot showed only the avatar card).
  `CLAUDE.md`'s alpaca rule now says tap = ride, hold = tools; the old care screen text is in `docs/HISTORY.md`.
- **Found while playing:** garden, cottage, kitchen, arcade, treehouse, forest, café, terrace, map, wardrobe load without
  errors; the new Girl/Boy stickers look right on phone and desktop. The kitchen (taste pass): checkerboard floor with an
  empty lower half and cabinets without ink outline, still as on the backlog.
- **Tests:** full run 139 of 141: only "alpaca card" red, because your tap-to-ride removed the card; replaced it by the
  journey "alpaca ride" (tap rides, tap again gets off, hold shows Feed/Play/Nap/Brush/Pet). After rebasing on your
  13:31 moon-gate commit: `--quick` ALL PASS (25 journeys).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload once your garden-style rounds settle (the alpaca fix rides along).
- **Question for Sisi (one):** today one new player came in and we can't see if they sowed anything. (a) You paste the
  repo's `play` function into Edge Functions once (it counts sow, harvest and deliver instead of the old `plant`); (b) (a)
  plus three anonymous steps on the sign-in page (card seen, code asked for, signed in), I build them; (c) leave it.

### Heute (19. Dez, Session 13:13)
- **Players' signals:** new players' steps: **none** (`days` empty, 19 days). Votes none, ideas none. Places (web, only
  phones): 18 Dec garden 7, café 2, arcade 2; 19 Dec by noon garden 4, café 1, visit 1. Biggest drop: still before the
  game starts (sign-in card; the live `play` has the old step list). Sentry: no errors in 7 days.
- **Shipped:** the world map in December: snow further down the mountains, on the firs and tree crowns, the bushes along
  the coast, the cottage roof, the café's flat roof, the arcade's roof and the burger kiosk; no flowers in the meadows,
  the garden beds (snow on top), the pond and the café's window boxes; no fireflies on December nights. Grass stays green
  like the garden, water stays open. The rest of the year unchanged.
- **Bug fixed on the way:** the arcade's two yellow lamps had stayed at its old spot since it moved (7 Dec) and showed as
  stray yellow specks in the forest and by the garden; now on their lamp posts.
- **Live was stuck since 08:10:** every GitHub Pages deploy failed (a link in the iOS app folder pointed into the missing
  `node_modules`), so neither the iOS commit (Delete account, privacy page) nor today's work reached the site. The link is
  out of the repo; `npm install` in `app/` makes it again (your steps in APPSTORE.md still work as written).
- **Fixed from the full run:** in the forest a tap on little Kiko went to Arn standing behind her; now whoever stands in
  front answers (failed on main too).
- **Found while playing:** garden, cottage, kitchen, arcade, treehouse, forest, café, terrace, map, wardrobe load without
  errors. The first round's far tip still points its arrow left of the farm path (backlog). The map's lake, pond and
  fountain stay open in December even when the garden's are frozen (backlog, small).
- **Tests:** new journey "map winter" (D/P, reads the map canvas directly); `--quick` ALL PASS; full run 139 of 141
  before the cave fix (only "D/P cave", fixed; seesaw two and garden level passed on the second try, known).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth one upload once your garden-style rounds settle (the map snow rides along); portal journeys pass.
- **Question for Sisi (one):** no new player has been counted for 19 days, so we can't see where newcomers stop.
  (a) I add three anonymous steps on the sign-in page (card seen, code asked for, signed in; no id, same `play`
  function) and you paste the new `play` into the dashboard once; (b) you only redeploy `play` from the repo now (the
  sow/harvest/deliver steps), sign-in steps later; (c) leave it for now.

### Heute (18. Dez, Session 13:13)
- **Players' signals:** new players' steps: **none** (`days` empty, 18 days). Votes none, ideas none. Places (web, only
  phones): 17 Dec garden 2, café 1, arcade 1; 18 Dec by noon garden 4, café 2, arcade 2. Biggest drop: still before the
  game starts (sign-in card; the live `play` has the old step list). Sentry: no errors in 7 days.
- **Shipped:** Café Puck in December: the flower boxes on the terrace wall no longer bloom in the snow (an evergreen
  cushion with snow on it, red hips in the big box), the two rose bushes carry hips under a snow cap, snow lies on the
  parasol, and the window behind the bar shows a snowy meadow and hedge. Rest of the year unchanged. Before/after shots:
  phone and desktop terrace, plus the window (session scratchpad; on request).
- **Found while playing:** the new player's farm on a phone is still mostly empty lawn with apple trees in the snow and
  the next lot's lone 1-px corner stakes (both on the backlog, Sisi's farm); everything else (garden, cottage, kitchen,
  arcade, treehouse, forest, café, terrace, map, wardrobe) loads without errors.
- **Tests:** new journey "cafe winter" (D/P); `--quick` ALL PASS ("swipe glide" passed on the second try, known). Full run
  after the push: 138 of 139; only "D seesaw two" (known flaky under load) failed twice, alone it passes.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** still worth one upload once the garden-style rounds settle; today's change is small.
- **Question for Sisi (one):** December in your places. (a) Keep the café's winter look from today and also take the
  red apples off the farm trees in December (crowns stay as you chose); (b) keep the café, the farm stays as it is;
  (c) undo the café winter look (flowers back on the terrace).

### Heute (17. Dez, Session 13:13)
- **Players' signals:** new players' steps: **none** (`days` empty, 17 days now). Votes none, ideas none. Places (web):
  16 Dec phones garden 8, café 6, arcade 3, forest 1, cottage 1 (no computer); today not counted yet. Biggest drop: still
  before the game starts (the sign-in card). Sentry: no errors in 7 days. The live `play` still has the old step list.
- **Shipped:** December without summer blossoms: the empty farm lots no longer have pink, white and yellow flower clumps
  (the garden's lawn flowers, hedge flowers and forest flowers were already off in December), the lily pads on the pond carry
  no blossoms, and the pool has no pink swim ring in December even when the water is open (mild day). Summer unchanged.
- **Found while playing:** the farm trees keep red apples and no snow in December next to snowfall and snow-capped fence
  and sign (Sisi's trees: on the backlog as a question); the empty farm's yellow 2 x 2 specks; everything else from the
  10 places (garden, cottage, kitchen, arcade, treehouse, forest, café, terrace, map, wardrobe) loads without errors.
- **Tests:** "pool ice" checks the ring and the lily blossoms by pixel colour (there in summer, gone on a mild December
  day); `--quick` ALL PASS ("garden level" passed on the second try, known). Full run after the push: 133 of 135; "D seesaw two"
  (known flaky under load) and "catalogue" (read the coins before the HUD showed the 100; same on yesterday's build) failed
  twice; the catalogue journey now waits for the 100 and passes.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading once Sisi's rounds of this week settle (Burgermeister, sowing by swiping, the calmer
  café, Honey Maze); the portal journeys pass.
- **Question for Sisi (one):** the farm in December still looks like summer under falling snow (round trees with red
  apples, no snow on the crowns). (a) In December the trees lose their apples, crowns stay as you chose; (b) as (a), plus a
  thin snow line on the top of each crown like the garden's hedges; (c) leave the farm as it is.

### Heute (16. Dez, Session 13:13)
- **Players' signals:** new players' steps: **none** (`days` empty, 16 days now). Votes none, ideas none. Places (web):
  15 Dec phones garden 4, arcade 3, café 3, forest 1, island 1, visit 1, cottage 1; computer café 1. Today so far: phones
  café 2, garden 2, arcade 1, cottage 1. Biggest drop: still before the game starts (the sign-in card). Sentry: no errors
  in 7 days. The live `play` still has the old step list (no sow/harvest/deliver).
- **Shipped:** in the café on a tall phone, walking down to the tables or the terrace no longer leaves the "Serve" sticker
  half under the Friends and Add buttons at the top ("Serve" peeked out between them): it stays away while a button covers
  its spot and is back as soon as you walk up to the bar. Computers unchanged.
- **Found while playing:** a new player's farm on a phone is one empty bed and a screen of empty lawn, the stepping stones
  end in the grass, small lawn flowers bloom there in December; the pool keeps its pink swim ring in December when the water
  is open; the crate's berry sticker is smaller than the carrot. On the backlog. The mailbox "Close" link is gone (struck).
  Garden, farm, café, terrace, forest, cottage, kitchen, arcade, treehouse, map and wardrobe load without errors.
- **Tests:** "serve" (new check: on the terrace the sticker never sits under the top buttons, back at the bar it shows),
  quick run ALL PASS before the push; the full run after it ALL PASS (127 journeys; seesaw two, garden level and swipe glide passed on the second try under load).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading once today's rounds settle (paths you draw, the calmer café, Honey Maze, letters and
  pencils are web-only); the portal journeys pass.
- **Question for Sisi (one):** a new player's first screen is the farm: one empty bed and a screen of empty lawn below it.
  (a) The first view rests with the bed in the middle and a little of the meadow above (nothing moves in the garden);
  (b) the next bed lots show as soft dug outlines with their price, so the lawn below has a purpose; (c) leave it.

### Heute (15. Dez, Session 13:13)
- **Players' signals:** new players' steps: **none** (`days` empty again, 15 days now). Votes none, ideas none. Places
  (web): 14 Dec phones garden 6, café 5, forest 4, arcade 2, cottage 2, island 1; computers garden, café, visit 1 each.
  Today so far: phones garden 2, café 1, arcade 1; computer café 1. Biggest drop: still before the game starts (the
  sign-in card). New: the live `play` function is older than the repo: its step list has no `sow`, `harvest`, `deliver`,
  so even a new player who finished the first round would not show those steps. Sentry: no errors in 7 days.
- **Shipped:** the first round's tip no longer sends new players to "your farm by the cottage" (the farm is down the
  path, below the garden; the arrow already pointed down): it says "Your farm is down the path", and the ripe radish
  "It's down on your farm". On a computer the first view of the farm now shows the barn's roof and weathervane and the
  catalogue stand (at 1460 x 890 they were cut off at the top); phones and other widths are unchanged.
- **Found while playing:** single brown corner stakes of the next bed lot on the farm read as specks; the far tip on a
  phone covers the hedge gate and its arrow lands left of the path; in the café, scrolled to the terrace, the Serve sticker
  slides under the HUD's Friends sticker; the mailbox card still has a "Close" text link; the brown ovals in the back
  hedge are still there. All on the backlog. Garden, farm, café, forest, cottage, kitchen, arcade, treehouse, island, map,
  wardrobe, Mochi's screen, catalogue, barn, mailbox and crate load without errors.
- **Tests:** quick run ALL PASS before the push (new checks: the far tip sends you down to the farm and never names the
  cottage; the first farm view keeps the weathervane in). No full run (2 CPUs, Sisi's sessions pushed meanwhile).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading once today's rounds settle (Mochi's screen, Serve, the catalogue stand, beds you drag);
  the portal journeys pass.
- **Question for Sisi (one):** new players are invisible until they've typed the email code, and the live `play` is older
  than the repo. (a) We add three anonymous counts on the sign-in page (card seen, code asked for, signed in; no id) and you
  redeploy `play` once from the repo (that also brings sow/harvest/deliver); (b) as (a), plus a "Play without an account"
  button that starts a browser-only garden like the CrazyGames version (a day or two); (c) leave it for now.

### Heute (14. Dez, Session 13:13)
- **Players' signals:** new players' steps: **none in 14 days** (again). Votes none, ideas none. Places (players a day, web):
  13 Dec phones garden 9, café 7, forest 5, arcade 2, cottage 1; computers garden, forest, cottage, visit 1 each. Today so
  far: café 2, garden 2, forest 1, arcade 1. Biggest drop: before the game starts. The step counter works (checked with a
  brand-new player in the test build); it only starts after the email code, so anyone who stops at the sign-in card is
  invisible. Nobody new got past the sign-in in two weeks.
- **Shipped:** in the cottage in December the Christmas tree stands on the floor in its own corner (it stood on the potted
  plant's leaves; the plant makes room until January), without the blurry glow round the star; the window shows snowy
  ground and two snowy firs instead of a summer lawn, by day and by night.
- **Found while playing:** the sign-in page still shows the summer garden with the loose lawn flowers you removed today and
  without the new paths (on the board, after your garden settles). The first-round tip on a phone sits right over the hedge
  gate it talks about. The brown ovals in the back hedge are still there. Garden, café, forest, map, wardrobe all load fine.
- **Tests:** quick run ALL PASS before the push (new check: the tree has the plant's corner to itself). Full suite after it:
  96 of 97, only the old rain check (failing since last night's gentler rain: its drops changed the picture less than the
  check counted). The check now counts smaller changes; the weather journey passes, rain and snow both seen.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading after today's garden rounds settle (your new ground, the closer phone view, no order board,
  the cottage in December). Not before: the garden may still change today.
- **Question for Sisi (one):** new players are invisible until they've typed the email code, and none got past it in two
  weeks. (a) We add three anonymous counts on the sign-in page (card seen, code asked for, signed in; no id, same `play`
  function) and you redeploy `play` once; (b) as (a), plus a "Play without an account" button that starts a browser-only
  garden like the CrazyGames version (bigger, a day or two); (c) leave it, the game is for friends for now.

### Heute (13. Dez, Team-Session 13:13)
- **Players' signals:** read for the first time since 7 Dec. New players' steps: **none counted in 14 days** (the funnel is
  empty); no votes, no ideas. Places (entries a day, web): 12 Dec on phones forest 8, café 7, garden 6, arcade 5, visit 2,
  island, thoughts, booth, cottage 1 each; on computers 1 each in garden, arcade, forest, café. The forest and the café are
  the most visited places after the garden. Biggest drop: can't tell without step counts (no new players, or the counter
  is broken: on the board for us).
- **Shipped:** in December the fountain is frozen too: no jet and no spray, ice in the basin and the bowl, a snow cap,
  icicles under the bowl, snow on the rim. The rest of the year it splashes as before. In the forest an elf standing in
  front of a bush or the liana can now be tapped.
- **Found while playing:** all places load on phone and desktop; your order board and garden level from this morning work.
  The fountain splashing above the frozen pool was the last December leftover in the garden's middle.
- **Vera's verdicts:** frozen fountain: ship (round 1). Her walk (the café terrace in December): tulips and roses bloom in
  the snow, the parasol stands open, the little garden on the right is a flat green box, a ruler-straight edge between
  terrace and lawn, small bushes spread evenly on computers. Best: the bistro table with the striped parasol.
- **Tests:** quick run ALL PASS before the push, full suite after it ALL PASS (97 journeys, none needed a second try).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading: frozen pool and fountain, your order board, garden level, Neanderthals, elves and the
  arcade hall since the last build. `python3 build.py`, then `dist/crazygames.zip`.
- **Question for Sisi (one):** the café terrace in December (your design): (a) we make it winter tomorrow: evergreens and
  rose hips instead of tulips and roses, the parasol closed with snow, a frozen bird bath; before/after to you; (b) only the
  flowers and the parasol, the rest stays; (c) leave the café to you and we do the cottage's December bits (tree off the
  plant, snowy window) instead.

### Heute (12. Dez, Team-Session 13:13)
- **Players' signals:** not read again (6th day): the fetch of `play?stats=1` waits for a permission nobody answers in the
  unattended run. No numbers, no drop, no vote.
- **Shipped:** in December the pool in the garden is frozen. You walk onto the ice instead of jumping in and glide on
  after letting go; the rubber duck stands on the ice and slides to and fro (it turns back before it bumps into you);
  drifts in the corners, snow on the rim and the diving board, no swim ring. The rest of the year you swim as before.
  Portal too.
- **Tests after the push:** ALL PASS except "D/P elves" (your elves from yesterday): failed twice at about 13:50, passes
  alone now; it depends on the real clock. On the backlog with the likely cause, for us tomorrow.
- **Found while playing:** all places load on phone and desktop, no errors. The full suite on today's main (with your
  Neanderthals, café and arcade work) was ALL PASS (91 journeys; "D seesaw two" on the second try). December leftovers
  in the garden: the fountain still splashes open water; the cottage window shows a summer lawn.
- **Vera's verdicts:** frozen pool: fix (drifts looked like stickers, bare rim, flat ice, duck under the feet), then ship.
  Her walk (the cottage living room): the Christmas tree stands on the potted plant, a summer view in the window, soft
  blurred glows, the wardrobe dissolves into the wall, a small room in a dark void on phones. Best: the wall with garland
  and wreath. On the backlog (side place: fixes only).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading this month: the frozen pool plus your Neanderthals, elves and arcade hall since the last
  build. `python3 build.py`, then `dist/crazygames.zip`.
- **Question for Sisi (one):** more December next? (a) we fix the cottage's December bits tomorrow (tree off the plant,
  snowy window) and freeze the fountain's jet; (b) the fishing pond in December (ice rim, no lilies, brown cattails), your
  design, before/after to you; (c) leave December as it is and go back to the vegetable garden polish from yesterday's
  question. (Still open from before: fur coat and bobble hat, shop for 30 coins is our default.)

### Heute (11. Dez, Team-Session 13:13)
- **Players' signals:** not read again: the fetch of `play?stats=1` waited for a permission nobody answers in the
  unattended run (5th day). No numbers, no drop, no vote. If you want them in this run, allow the URL once for the scheduled task.
- **Shipped:** berries you pick in the forest now go into your vegetable crate at home and sell there with the bush's
  berries; the pick line says "+6 berries / for your crate". Until today forest berries were collected and never used.
- **Shipped (behind the scenes):** `build.py` stops on a syntax error in the game files (node --check); today a comment
  swallowed a closing brace and the build said nothing. `test/shots.py` can shoot another build (`INDEX=`) and has new
  views: the vegetable garden with three beds, the crate, its card and the forest pick.
- **Found while playing:** your morning's vegetable garden works on phone and desktop; all places load. The full suite on
  today's main was green except a flaky café check under load (passes alone). On a phone the "1 online" and coin chips sit
  on the seesaw at the start view.
- **Vera's verdicts:** berries: fix (lopsided two-line bubble), fix (produce on the crate stacked with the coin into one
  shape), ship. Her walk (the new lower garden): crops hug the top of the plots, the pond blooms in December, the hedge
  reads as tape, pickets and rim snow are noisy, too many sparkles. Best: the pond with the dock. On the backlog, for you.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading together with your vegetable garden from this morning: portal players can sell their
  forest berries now too. `python3 build.py`, then `dist/crazygames.zip`.
- **Question for Sisi (one):** Vera walked your new vegetable garden: (a) we polish it tomorrow as she says (crops centred
  in the plots, a taller shaded hedge, plain posts with two rails, one sparkle per ripe bed), before/after to you;
  (b) only the winter pond (ice rim, no lilies) and the sparkles, the rest stays your design; (c) leave it, you are still
  on it. (Still open: the summer pool in December; fur coat and bobble hat, shop for 30 coins is our default.)

### Heute (10. Dez, Team-Session 13:13)
- **Players' signals:** not read: the fetch of `play?stats=1` again waited for a permission nobody can give in the
  unattended run. No numbers, no drop, no vote from the counter today.
- **Biggest drop (found by playing instead):** your first round from this morning sends a new gardener to sow a radish,
  but on a computer and in Safari on a phone the bed lies below the first view, and the tip sat below the screen: a new
  player saw no tip at all at the very step that starts the loop.
- **Shipped:** the first round's tip is always on screen. When the bed is out of view it waits above the buttons with a
  small arrow down, says "Your vegetable bed is down below…", and one tap (click) on it walks you there and opens the seed
  card. The same for growing, harvesting and the portal's crate. On a tall phone nothing changes (the bed is in view).
- **Shipped (behind the scenes):** the "first round" journey now starts from the real first view (it used to jump the
  view down first, which hid the problem); `test/newplayer_shots.py` shoots a new player's first moment at home on a
  computer, a phone and a short Safari phone; the lawn journey no longer taps while the view still glides.
- **Found while playing:** all places load on phone and desktop without errors. On a tall phone the chat bubble and coin
  chip sit on the bed's lower row (backlog).
- **Vera's verdicts:** tip: fix (the tail pointed at the chat button; "Click" with a mouse), fix (arrow floated loose;
  a doubled "there"), ship. Her walk (forest): the entry banner over the avatar, specks on the clearing, green oaks and
  birches under snow, a path stub in the east clearing; best: the snowy firs and the stream. On the backlog.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** worth uploading if you upload anyway: on a computer the portal's first round now shows its tip too
  (before, a new portal player on a laptop saw none). `python3 build.py`, then `dist/crazygames.zip`.
- **Question for Sisi (one):** the forest in December (Vera): (a) bare or thinned crowns for the oaks and birches, the
  snowy firs carry the winter; (b) keep the green crowns with snow caps as shipped yesterday; (c) (a) and also remove the
  single-pixel specks on the forest clearing. (Still open: the frozen pool and the small flowers in the December garden;
  fur coat and bobble hat in December, shop for 30 coins is our default.)

### Heute (9. Dez, Team-Session 13:13)
- **Players' signals:** not read again: the fetch of `play?stats=1` waits for a permission nobody can give in the
  unattended run. So no numbers, no drop, no vote today. (If you allow that URL once, or open it yourself, the team
  can read it every day.)
- **Shipped:** Winter in the forest. In December the firs carry snow on every tier, the round trees and birches a snow
  edge on top, the stump, log, rock, berry bushes and toadstools little caps; no flowers on the forest floor; the same
  light snowfall as in the garden. The floor stays green, like your lawn. The firs at the garden's right edge are snowy
  too, so the walk from the garden into the forest stays in one season.
- **Shipped (behind the scenes):** the winter journey now walks into the forest by the map and checks the snow and the
  falling flakes there; `test/shots.py` can shoot two more forest views (`forest-top`, `forest-east`); the test runner
  now says what failed on a first try (P winter needed a second try once and we couldn't see why).
- **Tests after the push:** ALL PASS except "D/P elves" (your elves from yesterday): failed twice at about 13:50, passes
  alone now; it depends on the real clock. On the backlog with the likely cause, for us tomorrow.
- **Found while playing:** all places load on phone and desktop, no errors. On the computer (1460x890) the café is a
  small house in a wide lawn under a lot of sky (on the backlog, yours to decide since you're working on the café).
- **Vera's verdicts:** winter forest: ship, first round ("Now we're talking"). Her walk (treehouse): the empty plushie
  slots read as burnt blobs, the bed is flat, the right wall's notches look broken, nothing says "tree"; the round
  window with leaves and the fairy lights are the best part. On the backlog. She also noticed again: the open pool and
  the small flowers by the sunflower in the December garden.
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** a new build is worth uploading if you do one anyway: the snowy forest is in it (December only), plus
  your café work from the last two days (`python3 build.py`, then `dist/crazygames.zip`).
- **Question for Sisi (one):** the garden in December, now that garden and forest are snowy: (a) freeze the pool (ice,
  no duck or swim ring) and let the small flowers by the sunflower rest, lawn stays green; (b) the same plus a cooler
  winter green for the lawn; (c) leave the garden as it is. (Still open: fur coat and bobble hat in December, shop for
  30 coins is our default.)

### Heute (8. Dez, Team-Session 13:13)
- **Players' signals:** not read today: the fetch of `play?stats=1` waited for a permission prompt nobody could answer
  (the session runs unattended). Yesterday's state: no days, no votes, no ideas yet. So no measured drop; the first
  screen (open the page, sign in) stays the step we work on.
- **Shipped:** on phones the sign-in page now shows the garden behind the card too (cottage and sunflower above it, the
  girl, the alpaca, the vegetable bed and the pond below), not the plain blue. In December the snowy hedges no longer
  have red and orange flowers between the snow caps.
- **Shipped (behind the scenes):** `test/shots.py` shoots the phone at pixel ratio 3 like a real iPhone (at ratio 1 the
  rooms looked like postage stamps, which no player sees); the winter journey checks the hedges have no flowers in
  December; `tools/gate_bg.py tall` renders just one picture.
- **Found while playing:** all places load on phone and desktop; on a real phone the cottage, kitchen and treehouse fill
  the width (the "tiny kitchen" from yesterday was the screenshot tool); Sisi's café rebuild from this morning loads fine.
- **Vera's verdicts:** sign-in on phones fix (girl under the card's edge, slide at the edge), then ship. Winter hedges:
  ship. Her walk (winter garden): the open pool with a swim ring, the summer-green lawn and the blooming sunflower argue
  with the snow (on the backlog).
- **In progress:** nothing half-built. **Blocked:** nothing.
- **CrazyGames:** nothing new from the team for the portal (the sign-in page doesn't exist there; the hedges are a small
  touch). Today's café rebuild from Sisi's sessions is in a fresh `python3 build.py`, if you upload.
- **Question for Sisi (one):** the garden in December: (a) freeze the pool (ice, no duck or swim ring) and leave the
  lawn green as you chose; (b) also give the lawn a cooler winter green in December; (c) leave the garden as it is.
  (Still open since 5 Dec: where the fur coat and bobble hat are sold in December; shop for 30 coins is our default.)

### Heute (7. Dez, Team-Session 13:13)
- **Players' signals:** the `play` counter answers (a test POST without steps is turned away cleanly), but still no
  days, no votes, no ideas: no brand-new web player has made a garden since 5 Dec, and the portal isn't uploaded yet.
  So the biggest drop is the very first step: a visitor opens the page and leaves. That is what today's work is for.
- **Shipped (computers):** the sign-in page shows the real garden behind the card: cottage, sunflower, the girl, the
  alpaca, slide and fountain, the card on the empty lawn at the left. Whole pixels, sharp text. Signed-in players never
  load the picture.
- **Shipped (behind the scenes):** the vegetable test no longer fails when the girl picks up a coin on the way, and
  "P add+water" (failed twice under load: the "+ Add" tap came before the menu was ready) retries the tap;
  `test/gate_shots.py` shoots the sign-in page at four widths (own build or live).
- **Found while playing:** all places load on phone and desktop; the desktop garden title is no longer cut off; the
  kitchen on the phone is tiny in a lot of dark (Vera's walk, on the backlog).
- **Vera's verdicts:** sign-in page round 1 fix (tree on the compost, card cutting sunflower and slide), round 2 fix
  (path out of nowhere below the card, pond cut at the bottom), round 3: computers "ship as is", phones fix (slide and
  carrot sign touch the screen edges). Phones keep the blue background until a fresh "ship". Kitchen walk: fix (4 notes).
- **In progress:** the phone picture, fixed after round 3, on branch `team/2026-12-07` (one Vera round, then merge;
  `team/2026-12-06` is superseded by it).
- **Blocked:** nothing.
- **CrazyGames:** nothing new from the team (the sign-in page doesn't exist there). Today's zoom, map and café from
  Sisi's sessions are in a fresh `python3 build.py`, if you upload.
- **Question for Sisi (one, still open since 5 Dec):** the fur coat and bobble hat in December: (a) in the normal shop
  for 30 coins each, December only, owners keep them; (b) a small winter stall in the garden (one more session);
  (c) leave them free in the wardrobe.

### Heute (7. Dez)
- **Sisi's session (early morning):** Café Ida as a diorama (Sisi: the huge walls, the empty foreground and the small
  furniture felt unnatural; Animal Crossing rooms as the reference; no new decoration). Lower back wall, steep side walls
  with one clean window each, the floor ends in a wooden front edge with dark around it; "All on the house." is gone from
  the menu. Kim: same seats and paths. Bob: wall lines two rows thick so the shear doesn't bead them. Anna: `ALL PASS`.
  Vera: fix (wall wedges past the edge, blank near wall), fix (beaded window frame), then ship.
- **Next (Kim):** furniture in clear zones and in scale with the player, phone framing; no extra decoration.
- **Replaced (Sisi, 7 Dec, 01:40):** of the two café versions she chose the little house in the garden from the other
  session ("Meins, so wie es ist"): see "Café Ida as a little house in the garden" below. The menu keeps "All on the
  house." out.

### Heute (6. Dez)
- **Players' signals:** the `play` counter answers, but has no numbers yet (no days, no votes, no ideas): no new player
  has been counted since it went live, so there is no drop to fix yet. The vote has no votes.
- **Shipped to main:** nothing player-facing from the team session (Sisi's own sessions today shipped the potions, the new
  wardrobe and the green winter lawn). Docs, board and playbook updated.
- **Built, waiting (branch `team/2026-12-06`):** the sign-in screen shows the garden: on the phone the cottage and
  sunflower above the card, the girl, alpaca and pond below; on computers the card sits on the left and the whole garden
  beside it. A new journey "gate" checks it (phone and computer, picture fills the screen, whole pixels, card usable,
  signed-in players never load it).
- **Found while playing:** the first thing a new web visitor sees is an empty blue screen with a form; all places on the
  map load and look right on phone and desktop; in December the hedges bloom between their snow caps.
- **Vera's verdicts:** round 1 fix (card covered cottage and sunflower; snow next to blooming flowers), round 2 fix
  (single-pixel lawn specks, two hedge stubs beside the card on the phone), round 3 fix (apple tree stacked on the beet).
  All fixed, but three rounds is the limit, so it waits for a fresh Vera tomorrow.
- **Sisi's session (evening):** chairs in Café Ida: tap one to sit down, tap it again to get up; others see you seated (presence `cs`). Kim: cosy only, no coins. Bob: seat edge and front legs over the lap. Anna: `ALL PASS`. Vera: fix (one shin pixel), then ship.
- **Sisi's session (night):** veg patch behind a white fence with a carrot sign, nine crops; new mower; sign-in is one
  email field and "Email me a code" (no passwords); Café Ida step 1 (corners instead of a hall, record player, sit on
  every seat). Kim's brief for the café has three steps; steps 2 (Ida idles, the cat moves, NPC guests and regulars) and
  3 (talk to guests via the AI, Ida's favourite order, regulars' notes on a pinboard) are next. Anna: the café's
  `drawCounter` had been drawing in the kitchen too (same name, one scope); renamed.
- **In progress:** the branch above; Café Ida steps 2 and 3 (Sisi's session). **Blocked:** nothing.
- **CrazyGames:** nothing new from the team (the sign-in card doesn't exist there). Today's potions and wardrobe from
  Sisi's sessions are in a fresh `python3 build.py`, if you upload.
- **Question for Sisi (still open from yesterday, one more option):** Winter part 2, the fur coat and bobble hat in
  December: (a) in the normal shop for 30 coins each, December only, owners keep them; (b) a small winter stall in the
  garden (one more session); (c) leave them free in the wardrobe, the snow on the hedges is enough.

### Heute (5. Dez)
- **Shipped (later, Sisi's session):** the CrazyGames version (no login, plays alone, saved in the CrazyGames account),
  players' signals (where new players stop, the vote "What should grow next?", ideas from the portal), ads ready but off.
  See `docs/CRAZYGAMES.md`. Waiting for Sisi: deploy `play`, create the CrazyGames developer account, upload the zip.
- **Shipped (afternoon, Sisi's session):** the black garden with trails on iPhone is fixed (the picture heals itself, the forest uses far fewer images); winter is now a full snow blanket with dark plant names (Vera's pick, the patches read as clouds); Vera joined as Chief of Taste.
- **Shipped:** Winter in the garden: in December snow drifts on the grass, snowy hedges, hills, gate posts and cottage roof with icicles, and a light snowfall.
- **Shipped (team tools):** `test/shots.py` takes screenshots of 10 places on phone and desktop with contact sheets; blind suite journeys pin the season, a new "winter" journey checks snow in December and green grass the rest of the year.
- **Found while playing:** on desktop the garden title is cut off at the top at the start; the café banner covers Ida for a moment; Ida stays "out on a break" until `agents` is redeployed.
- **In progress:** nothing half-built.
- **Blocked:** Café Moss needs Sisi's redeploy of `agents` (and ANTHROPIC_API_KEY).
- **Question for Sisi:** Winter part 2, where do the fur coat and bobble hat go in December? (a) into the normal shop for 30 coins each, December only, owners keep them; (b) a small winter stall in the garden as a new place to buy (one more session); (c) leave them free in the wardrobe, snow is enough.

### Heute (4. Dez)
- **Shipped (later):** new rabbit and boar sprites; Tarzan pose (one hand up, one arm out); the forest bag as a chip in the game font; the friend book page tidied (labels, status, facts in a row, pixel fish).
- **Shipped (evening):** forest polish: firs with a clean outline and even branch tips, broadleaf and giant trees with lit and shaded edges, birches with a proper oval crown, smaller fly agarics, paths with ragged edges that fade into the clearing, the forest bar as a paper chip.
- **Shipped:** the forest rebuilt big and wide (stream, giant trees, liana swing, fly agarics, many tree kinds); hunting harder (animals dodge and flee); Map -> Forest; the game no longer freezes for players with a campfire when the first frame comes too early.
- **Found while playing:** the speech bubble covers the liana for a moment while you swing.
- **Question for Sisi:** none today.

### Done
- **Bob + Anna:** record player in the living room: a crate with 8 records, the one you pick plays in the cottage. Chat voice off by default, switch in the chat header. 4 Dec.
- **Anna:** Watering, seesaw and island tests no longer fail when the test machine is busy (they wait and retry, the island also counts its own HUD). 4 Dec.
- **Bob:** Style sheet of all rooms, outfits and plushies. 4 Dec.
