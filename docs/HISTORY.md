# History of the project memory

The full `CLAUDE.md` as it stood on 13 Dec 2026, before it was cut down to the rules that hold today (Sisi: sessions were slow).
How places looked step by step, and why, lives here. `CLAUDE.md` wins where the two differ.

## Doodle Guess, until 28 Dec 2026 (code in git at 0159bba)
- Doodle Guess (`04-draw.js`, pictures and guessing in `04-doodles.js`, Sisi 25 Dec 2026: whole screen, more fun): easel in a meadow, places from `dLay()`, CSS only under `#drawM`/`.dg*`. Alone six turns with a town resident: they draw (`DOODLES`, pencil strokes on 36 x 36, a new word = one line there) and you lay letter tiles, or you draw and they guess (`ddLooks`: outline, lines, colours; on the device, no AI). Party games publish copies (`pgCopy`), a round changed in place is not sent. Journeys "doodle guess", "doodle friends".

## Hangman, until 28 Dec 2026 (code in git at 55d87c0)
- Hangman (`04-hang.js` rules and buttons, `04-hang-art.js` picture; Sisi 25 Dec 2026: whole screen, "more fun"): a big flower with a face; each wrong letter takes a petal and lets the sun sink (day, gold, dusk, night = asleep). Words in a row (`n`, `p` in the round): solved = 2 petals back, without a mistake all; one small flower in the meadow per word; four right in a row = a bee that brings a letter. Best row is an arcade record (`hang`), 5 coins a word as before. Own window, not the arcade card. Journey "hangman".

## The arcade hall, until 28 Dec 2026 (the games stand in garden, café, forest and cottage now, `10-places.js`; code in git at 2e7d205)
- Arcade (`03-arcroom.js`, a little fair at sunset, Sisi's pick 25 Dec 2026): all games at a glance, three columns (`AR_ORD`), the middle one lower (`AR_DOWN`, Sisi's pick "Versetzt"; no stripes, no lights over every row), each right in the grass of a light meadow with a few flowers at its foot (Sisi's pick "Blumen", no sand, no patches), each machine a little sculpture after her own picture (sheet in `03-arcart.js`, her colours, not Garden 72; `arCut` gives them their dark glass and one outline), its name small under it (`.arnames`). You arrive on top (bench, popcorn, EXIT signpost, photo booth; no sofa, no plant: Sisi), the games go on below. Nobody walks to a game (Sisi: "avatar has to walk for so long"): a tap hops you there (`aGo`, a third of a second) and it opens; swipe or mouse wheel looks around (`arLook`). New game: key in `AR_ORD` plus a picture in `AR_ART`; a full grid grows a row (`ARH`), two in the last row stand left and right, one alone in the middle. Sky, tent and meadow are painted once (`arBack`), the wheel turns (`arWheel`). A name hides while someone stands on it. She keeps the different machines (one plain shape for all was turned down).

## Café Puck as a house and the window Serve, until 28 Dec 2026 (replaced by the oak, `03-cafe-tree.js`, and the shifts, `10-shift.js`)
- Café Puck (named by Sisi 12 Dec 2026; the code keeps cf/ida names, the cake keeps key "mukatz au chocolat"),
  `03-cafe.js` + `03-cafe-art.js` (cf3*) + `03-cafe-yard.js`. The constants at the top of `03-cafe.js` are the truth.
  View (Sisi, 14 Dec 2026: no "box"): phone at the garden's scale, the view stays between the side walls (`CF_VIEW_IN`); above
  the counter the wall goes on up (`cafeUpperWall`: beam, name, shelf, prints, pendant lamps) instead of roof and sky; a
  computer the room goes on to the screen's edges (`cafeSideWalls`: plaster, sage panels, green boards, walnut floor, pots).
  ONE simple room (Sisi, 15 Dec 2026: "simpler, mehr nach Referenz-Look"; CFW 232 x CFH 322): light honey planks (`cf4FloorTile`; Sisi 15 Dec 2026: no heavy dark brown, soft and cute, pastel rug, mint panels),
  cream tiles behind the bar, four round tables round one round rug (`CF_TA` 0-1, `CF_TC` 3-4, `CF_LOVE` 7-8, `CF_T2` 9-10,
  `CF_RUG`), big pots (`CF_POTS`, `cf4Pot`), the bar along the back right (`CF_BAR`: machine, grinder, cake vitrine, till, three
  stools 14-16). Booth, settee and long table are gone; their seat numbers stay as 'gone' (`CF_GONE`). The café cat. Under the name no shelf, two round framed prints (cup, cake) beside it; the name sits at the garden title's height (`cfTitleWy`). Rounded corners (`cfRR`) on panels, chalkboard, counter, Serve boxes (Sisi 15 Dec 2026: "weniger eckige Kanten"). Clean look (Sisi, 16 Dec 2026, cream and mint, same pixel size; she rejected finer pixels, `cfFine()` stays off): the big areas take their colours from `CF_THEMES.A` (`cfTh()`): plain walls and one plain mint band (no panels, no plaster texture), one seam per plank row, a rug of soft rings without dots, a light menu board, no little windows in the side walls. Only café things (no bookshelf, armchair, record player, wall clock). In front:
  terrace and a little garden (`CF_TB`, seats 11-13, seat 13 the hidden 'gbench'); around it the yard (`CY`: herbs,
  deckchairs, oak with swing, orchard with beehives, pond with duck, shed, a horizon), static parts cached (`cf3NatDraw`),
  moving ones `cf3YardLife`, night lights `cf3YardLights`, winter variants. `CF_HB` / `cafeFoot()` set the scale; the
  camera, scale and figure size never change for the yard. The whole room shows on laptop and phone; the view keeps you
  in the middle and glides (`cfCam`, `cafeCamTick`, `cafeOrigin`; the offset rounded on its own so you never shake;
  same in garden and forest). `body.incafe` turns the HUD into walnut signs. Prompts are speech bubbles on the object
  (`promptPin`); key hints hidden on touch screens. One light logic (`cafeAmbient`). Every floor you see is walkable,
  every seat sittable (`CF_SEATS`). Little finds (`CF_FINDS`): wordless until tapped, counted on the device; add new ones
  there. Ida walks out to wipe a table (`idaState()`, by the clock). The café plays its own kissa-jazz trio. Tests reach
  off-screen spots through `cafeFocus` (`__cafeSpot`, `__cafeFind`, `__townSpot`).
- Serve (`10-serve.js`, Sisi 15 Dec 2026, after Panfu's ice-cream game, own art): a speech-bubble sticker "Serve" over
  the machine opens its own canvas (195 px wide, whole-number scale): residents show a layered drink, you build it from jars
  (Coffee, Milk, Berry, Cocoa) and toppings (Berries, Cream, Mint), or a cake slice from the stand (strawberry/chocolate, `srvCake`), drag the cup to the person (or tap cup, then person); they leave
  coins on the counter you tap to collect (left-overs count at the end); pastel look (Sisi: "cuter", no dark wood); 60 s, goal 40 pays 15 coins, at most 3
  paid rounds a day (`garden-serve-<uid>`); berries on top use berries or strawberries from your crate. Journey "serve".

## The cottage room until 25 Dec 2026 (replaced by `03-room.js`)
- Bookshelf in the cottage (`shelfItems`, `03-cottage.js`, Sisi 24 Dec 2026: "Bücherwand"): tall shelf (piece 'shelf', draggable) plus a fixed part above the desk (shorter with the poster); shows the player's own books, the one being read face out.
- Furniture was draggable in a room seen from the front: bought pieces saved in `hp`, the cottage's own (`CB`) as offsets in `hb`.

## The HUD until 25 Dec 2026 (replaced by the two bars)
- HUD: top-right buttons (Friends, Add, Music, Help) are small drawn pixel stickers (`HUD_ART` in `12-polish.js`, `.hst`;
  tests find them by aria-label); bottom row on phone AND computer (Sisi, 19 Dec 2026, same corners everywhere): chat a
  speech bubble, Home a little house, online and coins outlined text without boxes, the shop a market-stall sticker
  (`bShop`); level star alone top left, map bottom right; up to 1100 px the chat bar opens only from the bubble; never "Only you" ("1 online"); on phones the chat is only the bubble until tapped (`body.chatOn`), one
  row of buttons, the online chip a round dot and the number, the map button Sisi's own picture (24 Dec 2026: a board with a pin, 36 x 32, her colours kept, 2 px per pixel on a computer, 48 px wide on an iPhone; don't redraw it). In the forest the bag sits
  after the coins; Add and the ripe chip are hidden there.

# Sisi's Garden: project memory for Claude

Read this, `docs/SCOPE.md`, `docs/TEAM.md` and the latest entries of `docs/LOG.md` at the start of every session.
Sisi works with five roles: Kim (game design), Bob (pixel art), Anna (engineering), Lea (marketing), Vera (Chief of
Taste). They share the board in `docs/TEAM.md`: Kim writes the brief, Bob and Anna answer it before building, open
questions go to Sisi together, and nothing ships without the OKs of Kim, Bob and Anna; anything you can see also needs
Vera's "ship" (a fresh agent judging only screenshots against the taste checklist in `docs/PLAYBOOK.md`).
End every session with a short entry in `docs/LOG.md` (what was built, decisions, new assumptions).
Every day at 13:13 (Berlin) a scheduled session of the team improves the game on its own: it plays the game, keeps
the backlog on the board, ships one small finished step and rewrites `docs/PLAYBOOK.md` (its own lessons). At 19:42
Sisi gets an update from the LOG, the board and the day's commits.
More than one Claude session pushes to this repo, so this file is how they stay in sync.

## What it is
A pixel garden web game. Since 11 Dec 2026 (Sisi) no project or skill tracking: you sow plants that grow on their own
(`10-flora.js`), grow vegetables, fish, visit friends. The old projects and skill beds stay in the data but are not drawn
(`projects()` and `skills()` return []); the compost bin is only decoration. The to-dos on the washing line stay.
Friends visit each other's gardens and meet live. Around it: a cottage (bookshelf, arcade, wardrobe), the
Idea Island with boats to small islands (Thought Experiments, Economics), and group gardens.

Live: https://garden.sisi-liu.de/ (GitHub Pages, custom domain via `CNAME`; DNS at INWX: CNAME garden → sisiliu10.github.io). Data and login: Supabase. Email: Resend.

## Architecture
- `index.html` is built. Never edit it by hand. `python3 build.py` builds `index.html` and `version.txt`, and the
  CrazyGames version in `dist/crazygames/` + `dist/crazygames.zip` (not committed; see `docs/CRAZYGAMES.md`).
- CrazyGames version (Sisi, 5 Dec 2026): `src/solo.js` stands in for Supabase (no login, the garden saved in the
  CrazyGames Data module or the browser), `SOLO` and `PLAT` in the game. Anything that needs an account or other
  players is hidden there (`.solo` CSS, `if(!SOLO)`), or must work alone. Ads only through `PLAT`, off until
  `GARDEN_ADS` is true in `build.py` (CrazyGames' full launch). New portal builds are uploaded by Sisi.
- `src/page.html` markup, `src/style.css`, `src/bridge.js` (login, saving, live sync, update check),
  `src/game/*.js` concatenated in the order of `src/game/order.json` into one script (shared globals).
- One canvas, logical pixels, `S` = scale. Helpers: `R`, `disc`, `ell`, `shade`, `mix`, `rng`.
  HD grid (Sisi, 7 Dec 2026: keep the pixel look, sharper): the canvas holds `HD` (2) x 2 fine pixels per game pixel,
  `g` carries the base scale, so coordinates stay game pixels and old art looks as before. Art redrawn on the fine grid
  would use half steps, but Sisi saw a fine avatar sketch and did not like the finer look (7 Dec): avatars and the world
  stay on the game-pixel grid, nothing is drawn finer until she says so. Never two pixel sizes in one picture. Don't reset `g`'s transform to
  identity (use `g.setTransform(HD,0,0,HD,0,0)`); `cvs.width` is `W*HD`.
  Shown directly (Sisi, 9 Dec 2026, iPhone "unscharf"/"flackert"): with a whole-number scale (always now) the canvas `#c`
  itself is visible, enlarged by CSS `image-rendering: pixelated`; `#cOut`/`present()` only for a scale that is not whole.
  Never enlarge one canvas into another with drawImage for the final picture: Safari on iPhone smoothed that copy.
- NO ZOOM since 9 Dec 2026 (Sisi: zooming on the phone made no sense in the café and zoomed the garden out to an empty sky;
  "as simple as possible"): `zoomWhere()` returns '' everywhere, a pinch does nothing and Safari may not zoom the page. The
  zoom code below stays, switched off. History:
  Zoom (Sisi, 7 Dec 2026, garden and forest; café since 8 Dec, `zoomWhere()` 'c'): `zoomN` = extra whole screen pixels per game pixel over the normal `baseK` (up to 3x; negative = zoomed out, down to `zoomMin()`: the whole garden on screen), by pinching on a touch screen only (on a computer nothing zooms: Sisi). Smooth: while the fingers move the finished picture is stretched by CSS (`zoomBusy`), on release the game redraws at the nearest whole scale. The
  view then follows you sideways too. `OX` is the world's side margin (bounds), `VX` = `OX` minus the view's scroll: use
  `VX` for anything drawn or tapped on screen in the garden, `OX` for where things may be in the world.
- Scenes: `scene` is garden, house, island, thought, group. `goScene(k)` switches. Inside 'house', `hroom` picks the room:
  0 living room, 1 kitchen (`03-kitchen.js`), 2 arcade hall (`03-arcroom.js`, from the map, shared live key 'arc', taller than the other rooms: 212 x `ARH` 360, the view follows you where it does not fit; since 13 Dec 2026 two rows along the walls and a free aisle, no dance machine),
  3 treehouse (`03-treehouse.js`, up the ladder of the tree in the garden),
  4 forest (`03-forest.js`, the path at the garden's right edge between seesaw and pond, or Map -> Forest: a big area
  (640 x 560) the view follows, a stream with stepping stones, a grove with giant trees and a liana to swing across,
  berries, hunting with spears (animals can dodge); what you carry is your own row `gardens/<uid>/x/forest`, counts
  only; meat is grilled on your own grill; in December snow on the trees and props, painted into the sprites when they are
  made (`wdSnowNow`, cached per season), the floor stays green like the lawn),
  5 Café Puck (Sisi renamed it on 12 Dec 2026, Café Mukatz since 10 Dec; Ida still runs it; the code keeps the cf/ida names, the house cake keeps its key "mukatz au chocolat") (`03-cafe.js`, called Café Moss until 6 Dec 2026, then Café Ida; from the map: Ida, an AI host who remembers you.
  Since 7 Dec (Sisi: no huge walls, no empty foreground, no small furniture, no zoom, the vibe of her garden, real walls,
  only things typical for a café) it is a little house in the garden: CFW 224 x CFH 288, as wide as a phone screen, its
  front just above the buttons (`cafeOrigin`; on short screens the view follows you up and down). Since the evening of 7 Dec
  (Sisi: "not a rectangle") an L: the hall across the back, a wing forward on the right, the terrace with the door in the
  corner on the left (bistro table with a parasol, seats 11-12); walls facing you are cut low with flower boxes. Later that
  evening (Sisi: still "a rectangle") the outline breaks out: a bay window on the left, the wing steps back on the right,
  a taller gable with the COFFEE sign and a chimney on the roof, the patio spills round into the lawn; on phones the view slides.
  8 Dec (Sisi's list): the bay is gone again (it read like a fault in the wall), the floor is a darker, cooler walnut and the
  furniture lighter (light oak long table, honey bentwood chairs), cups on saucers big enough to read, a coffee stand fills the
  wing's middle, and the café lies in a town: a cobbled street below the terrace with lamps, Marta's bakery on the left,
  two market stalls on the right (`cafeTown`, glowing at night).
  Later on 8 Dec (Sisi: "inside you should only see the café"): `CF_INSIDE`, the room fills the screen's height (`sceneBox` hfit,
  scale key 'cafe'), a dark backdrop outside the walls; the town is not drawn for now. The bar's tiles have a rounded corner,
  an oval rug lies in front of the long table. Little things to discover (`CF_FINDS`, Sisi: "whimsical worldbuilding"): no
  labels, tap and a line appears: Herr Krümel the mouse, the lost-and-found jar (a new odd thing every day, often a resident's),
  Mochi, Gerald the plant, a coin under the table once a day, the machine's steam heart.
  Found ones are counted on the device ("3 of 7 little things found"). New finds: add to `CF_FINDS`, keep them wordless until tapped.
  PORTRAIT since the evening of 8 Dec (Sisi: "not as user friendly as the garden on a phone"): CFW 232 x CFH 322, as narrow as
  the garden; from the top: the bar across the back (CF_BAR [30,CFW], the window behind it on the right, the clock and the mouse's door
  left of it, the way behind the bar at CF_BARGAP), stools, the booth (left) and a round table (right), the long table on its rug,
  the table for two, the door at CF_DX 26; below, the terrace (left of CF_TR 120) and the little garden (right). Positions below
  that describe the wide room are history; the constants at the top of `03-cafe.js` are the truth.
  Rebuilt on 8 Dec (Sisi: "a designed interior, not a collection of assets"): ONE room, CFW 320 x CFH 232, covering the
  screen (`sceneBox` cover: desktop k=4, phones slide; the view follows you). Furniture and surfaces are drawn new in
  `03-cafe-art.js` (cf3*): a calm herringbone parquet, cream tiles behind the bar, a faded vintage rug, a tufted green booth
  under the only window (seats 0-2, behind a marble table), the bar as the heart along the back right (`CF_BAR`: back counter
  with a two-group machine, grinder, sink, shelves of cups and tins; front counter with panels, the cake vitrine, till; three
  stools), a farmhouse long table with a linen runner (3-6) and three mismatched chairs pushed in from the front, wider
  bentwood chairs at the two round tables (7-10), three different plants (Gerald is the fig), uneven flower boxes. Outside the
  door (`CF_DX`=60; since the evening of 8 Dec NOT drawn: only the café shows, on a warm dark `CF_BACK`, seats 11-13 out of use) the terrace (11-12) and beside it a little overgrown garden: rose arch, stepping stones, bird bath, rose
  bushes, a hidden bench you can sit on (seat 13, kind 'gbench'). The bay, the wing, the window seat bench and the town
  (`cafeTown`, kept in the code) are gone from view. Camera (Sisi, 8 Dec 2026 afternoon: "make the view like the main garden"): the whole room shows, still, on laptop and phone
  (`sceneBox` fits, no cover); pinch zooms in (then it follows you), the view keeps you in the middle and glides after you, in step with you (`cfCam`, `cafeCamTick`,
  `cafeOrigin`: the offset from you is rounded on its own, so you never shake by a pixel; same in garden and forest). Around the room a deep green with a
  quiet pixel pattern instead of black; inside, `body.incafe` turns the HUD into dark walnut signs with cream text.
  Later on 8 Dec (Sisi: "a small living world, not a game board with controls around it"): around the room the garden runs out
  naturally (`cf3Nature` in `03-cafe-art.js`, drawn once into a cached layer: lawn, bushes in clumps, a sand path from the door,
  a few single trees far apart; no wood all round: Sisi, 8 Dec); the camera always follows you inside `CF_VIEW` (room plus
  the garden around it), also zoomed out. The prompt in the café is a speech bubble on the object (`promptPin`); key hints are
  hidden on touch screens everywhere. One light logic (`cafeAmbient`): soft corners, the bar always warmer,
  only soft glows at night. Tests reach spots off screen through `cafeFocus` (`__cafeSpot`, `__cafeFind`, `__townSpot` put
  the avatar next to them first). Lawn, hedge,
  trees and the garden's horizon around it. Every bit of floor you see is walkable. Inside:
  window seat, the bar (cake case, Ida, espresso machine), community table, table for two, a round table, the café cat (no record player any more: Sisi, 8 Dec 2026;
  the café plays its own Japanese kissa-jazz trio, generated live). Bentwood chairs with cane seats. No bookshelf, armchair or other non-café things. Ida walks out to wipe
  a table now and then (`idaState()`, by the clock, the same for everyone); you can talk to her wherever she stands. You can sit on every
  seat (`CF_SEATS`); see below).
  9 Dec (Sisi): the terrace and the little garden are back in front of the café (`CF_TB`=CFH+52, seats 11-13 usable again);
  `CF_HB` (the doorstep's foot) still sets the computer's scale and the house's place (`cafeFoot()`), so nothing got smaller.
  Around it the yard (`03-cafe-yard.js`, layout in `CY`, all in room pixels): herb garden, deckchairs, old oak with a swing,
  birches, fence with a gate and a bicycle on the left; orchard with beehives, pond with a duck, willow and bench, washing
  line, shed on the right; a deeper horizon (Alps, a village, a windmill, drifting clouds, birds). Static parts are cached
  (`cf3NatDraw`), moving ones in `cf3YardLife`, night lights in `cf3YardLights`. Winter variants for everything. The camera,
  the scale and the figures' size never change for the yard (Sisi). Game files share one scope: give every
  function a room-specific name (since 10 Dec 2026 `build.py` stops when a top-level name is declared twice) (the café's `drawCounter` once replaced the kitchen's, its `drawChairBack` the focus desk's).
- The town's residents (`10-town.js`, Sisi 7 Dec 2026, design doc "Living Town: Design"): Marta, Otto, Pia, Leon live by
  routines from the clock (a town day = 4 real hours), the same for everyone; they sit in the café (their seats count as taken),
  fish, pick berries and play in the forest, and say a line when tapped. Systems first, AI only as their voice later; the
  AI may never invent numbers or facts. Sisi allowed residents to name other players (7 Dec 2026).
- Neanderthals in the forest (`10-cave.js`, Sisi 11 Dec 2026): Arn, Bela and little Kiko camp in the upper meadow (`CV_FIRE`,
  `CV_HUT`, `CV_LOGS`), walk their stops by the town clock, sleep by the fire at night, say a line when tapped (`caveTap`,
  one bubble at a time). Friendly, never mocking. Journey "cave".
  Forest elves in the same file (`ELF_*`, Sisi 11 Dec 2026): sometimes out (one town hour in three, every dusk), shy, tap from
  afar for a gesture, once a day three coins. Journey "elves".
- Music (`09-sound.js`, Lofi, generated live): every place has its own tune (Sisi, 6 Dec 2026), chosen in `placeMood()`
  (`12-juice.js`): garden, living room (the record you put on), kitchen, arcade, treehouse, forest, café (jazzy), island,
  thought islands, focus desk. `window.__music()` tells the tests whether it plays and which tune.
- Garden layout (Sisi, 11 Dec 2026: "the whole garden looks crowded", nothing removed, arrange better): WORLD_H 700 (was 570),
  zones top to bottom: home (cottage, mailbox, compost, slide), the project plants round the fountain (no pool there any more),
  the play lawn (pool `POOL` right at y 354, seesaw `WS` left), the hedge with the gate (y 446), then flower beds and the
  washing line left and the vegetable garden right, the pond with jetty, grill and bucket at the bottom. Everything from
  the hedge down moved 90 px, the pond group 130. Beds placed before keep their old y in the data: `bedY()` reads y<=440 90 px lower.
- Plants you sow (`10-flora.js`, Sisi 11 Dec 2026): + Add -> "Sow a plant" -> a seed (FLORA: the old plant kinds, 10 min to
  24 h, 2-40 coins); it goes into the free spot of the meadow round the fountain nearest to you (`FL_ZONE`) and grows on its
  own; watering (tap it) takes a third off the time left, once per half hour; grown ones stay, two taps pull one up. At most
  10. Own row `gardens/<uid>/x/flora` (bridge `__flora`), public, visitors only look. Journeys "sow+water", "visitor read-only".
- Vegetable garden (since 11 Dec 2026, Sisi: "to the front"): fenced, right of the hedge gate (`VZONE`), up to 3 beds of 6 plots
  (`VBEDS`, `n` beds built, the next costs 60 then 150), open on the lawn (no hedge or fence: Sisi, 11 Dec "too squeezed"), scarecrow, crate and berry bush on the right, "3 ripe" beside the coins (`#ripe`). The
  washing line and the seesaw moved down left. History of the first patch below.
- Vegetable patch (`10-veg.js`, Sisi 6 Dec 2026): six plots in the lower-left garden (VPLOTS, below the skill beds, which
  can't go below y 436 any more) in one raised wooden bed (no fence, Sisi; keep a way open between the bed and the
  grill), a carrot sign on a stake at its left, each plot full of its crop, and a crate. Seeds cost coins, crops grow in real time (VEG, nine kinds: radish 1 min to pumpkin 8 h; new kinds also go into VEG_KINDS in `bridge.js`),
  ripe ones are tapped into the crate. Since 8 Dec (Sisi): the crate sells (each kind has `sell`; today's price from the date, and
  each one of a kind sold today fetches 8% less, down to half; what you sold today stays in the browser), a growing plot can be
  fertilized once (a third of the seed price, halves the time left, `f` in the plot), and a berry bush above the bed gives
  3 berries once a day (`d` = the day picked). Your own row `gardens/<uid>/x/veg` (crop and sowing time per plot, crate counts),
  public so visitors' games draw the patch; visitors only look. Portal: browser only. Next: a market stall (sell live to
  a visitor, daily prices from the date), then kitchen recipes.
- Order board (`10-orders.js`, Sisi 13 Dec 2026, "real game loops", not tied to Ida): three orders a day from Marta, Otto, Pia,
  Leon by the path below the hedge, same for everyone (from the date), paid more than the crate; delivered ones in the veg row
  (`o`). Tapping a ripe plot harvests at once; big and golden crops; `buzz()` for haptics (iPhone: switch tick on finger lift).
- Garden level (Sisi, 13 Dec 2026): experience from harvests and orders in the veg row (`x`), `VG_LV`, each level opens one new
  seed (pea, corn, aubergine, melon, sunflower: `lv` in `VEG`); shown on the seed card. New kinds also go into VEG_KINDS in bridge.js.
- Wild patches (`10-lawn.js`, Sisi 10 Dec 2026, replaces the whole-lawn mowing of 6 Dec: "no fun to mow the whole lawn"):
  while you're away a few patches come up on open lawn (tall grass, thistle, dandelion; half a day 2, a day 4, two days 6-8,
  never more than 8; they grow taller with the days, the dandelion turns to a puffball). Tap one: you walk over and pull it
  (plop). Sometimes a coin, a four-leaf clover (5 coins) or a seed (`fs`: your next sowing is free). Positions come from a
  seeded random of the time you were last here, so visitors see the same patches (read-only). Row `gardens/<uid>/x/lawn`
  {g, s, w:[[x,y,kind,age]], fs, v}. A lawn with no record grows from the garden's last `seen` (`SEEN0`, `lwStart`; for
  visitors the host's `seen`). The mower is gone.
- Magic potions (`10-potion.js`, Sisi 6 Dec 2026): bought in the shop (group 'Potions', `pot:` in `SHOP`), drunk at once,
  2 minutes as a giant, strongman, lightning runner, horse rider or with wings. Walking avatars go through `drawAvatar`
  with `pk` (who) and `pot` (which potion) and are drawn by `potAvatar`; the presence carries one letter `pt`. Stored only
  in the browser.
- First round (`12-first.js`, Sisi 10 Dec 2026, "die ersten 5 Minuten"): a brand-new gardener (`home.fr1`, set in
  `closeCreator`) goes once round the loop: home, sow a free radish (`frFreeSeed`), harvest it a minute later, bring it to
  Ida (walk up to her or tap her: `frDeliver` gives a cappuccino and 10 coins, she says the name and greets "my radish
  gardener" later, `garden-ida-met`). Portal build: sell it from the crate instead. One dark tip at a time (`.frtip`), the ×
  ends the round. Counted as the first steps sow, harvest, deliver. Players from before 10 Dec never see it.
- Login (`src/bridge.js`): one email field and one button, "Email me a code" (Supabase OTP), Google/Apple when switched on.
  No passwords (Sisi, 6 Dec 2026 evening: "make sign up easier, password away"; the password sign-in and "Set password" in
  Help from earlier that day are gone again).
- Saving: Supabase docs, `gardens/<uid>/...` is public-readable, `data/users/<uid>/...` is private.
  Row level security allows writes to your own rows only. Only the publishable key lives in `config.js`.
- Third parties called from the browser: Supabase, Open Library (book search and covers; only book titles
  and authors are sent), Open-Meteo (weather for Munich, no user data).
  The pixel fonts are not loaded from Google Fonts any more: they come from `fonts/` on the game's own site (Sisi, 7 Dec 2026).
- Called from the edge function `functions/agents`: Anthropic or Gemini (AI; Sisi, 5 Dec 2026: quiz, quiz topics and book
  texts go to the free Gemini tier first and to Anthropic only when Gemini fails, so the paid credit lasts; Ida and the
  office agents get personal game data and go to Anthropic only), and ipapi.is (Germany, EU servers):
  the player's IP once a week to look up the city. Only city, region and country are stored, in
  `data/users/<OWNER>/geo/<uid>` (readable by the garden keeper only), never the IP. Sisi chose this (1 Dec 2026).
  ElevenLabs (only when the secret `ELEVENLABS_API_KEY` is set): the chat line a signed-in player sends, to read it
  aloud on their own screen. Nothing else about the player. Limits in characters per player, day and month. Sisi chose this (2 Dec 2026).
  Since 7 Dec (Sisi) also Ida's own answers, read in her voice (`voice:'ida'`, secret `IDA_VOICE`, default Matilda), on
  by default, the speaker sticker in her panel turns it off; same limits (shared with the chat voice).
  Resend (only when RESEND_API_KEY, NOTIFY_EMAIL and NOTIFY_FROM are set): one email to the garden keeper when a newly
  signed-up player is first seen (name, handle, city, link to admin.html). Sisi asked for this (2 Dec 2026).
  Reports (kind 'report', only when a player reports someone or writes to the keeper): stored in
  `data/users/<OWNER>/reports/...` (readable by the keeper only, shown on admin.html) and mailed to the keeper via Resend:
  reporter and reported name, the reason, the reported chat line and the note. At most 10 a day per player. Sisi asked
  for this (3 Dec 2026, App Store guideline 1.2). Blocks are private: `data/users/<uid>/block`.
- Photo booth in the arcade (`10-booth.js`): the camera (getUserMedia) only starts when the player taps "Turn on camera" and
  stops on leaving. With a second person in the booth, each of the four small JPEGs (240 x 180) goes live over the booth's
  realtime channel `co:booth` (Supabase) to that person only; messages from anyone not standing in the booth are ignored.
  Nothing is stored anywhere; the strip is only downloaded as a PNG, on phones handed to the phone's own share sheet
  (save to Photos, WhatsApp...: the player's choice, the game sends it nowhere). Sisi chose this (3 and 5 Dec 2026). A native app needs a
  camera usage text.
- Invites (Sisi, 10 Dec 2026: "invite André to the arcade"): on an online friend's page "Invite to <where you are>"
  (arcade, island, a garden, its café or forest). Sent only over the live lobby (`garden-lobby`, broadcast 'inv', checked
  against `INV_PLACE` in bridge.js); the friend sees a card with your avatar, Go and Not now (`08-friendbook.js`). Only from
  mutual friends, never from blocked people, nothing stored, nothing sent outside the game. Journey "invite".
- The menu (Sisi, 10 Dec 2026, a real pâtisserie-café card she photographed): `CF_MENU` in `03-cafe.js`, 58 things, a price in
  coins (the card's euros rounded), what you hold (`h`). Since 11 Dec a printed card you leaf through (no pictures, no
  boxes): sections (`CF_SECT`) with a rule, name left, price right; phone 4 pages (`CF_PAGES`, arrows, swipe, arrow keys),
  a computer shows it open, two spreads. Chairs are Paris bistro rattan (`cf3RattanBack`, `CF3_WEAVE`), stools unchanged.
  Each line has its pixel sticker (`CF_ART`, Sisi 11 Dec). Tapping a line opens the card reader with a tip (No tip, +1..+3,
  `cafePay`; tips in `garden-ida-tips`). What you get you eat or drink bite by bite (`cfEat`, about 40 s), then it's gone.
  The café's name over the roof is as big as the garden's title (`titleS`). The capital C of Pixelify Sans is opened in
  `fonts/` (see fonts/README.md). Brand names become plain names. Ida's prompt lists the menu (functions/agents). Keys are plain letters.
- Living NPCs (Sisi, 10 Dec 2026, phase 1; plan doc "Living NPCs: Architektur und Phase 1"): `10-folk.js` holds Ida and the
  residents (FOLK); Ida has a day from the town clock (bake, serve, break at a table, walk, night: away = a note on the counter).
  What an inhabitant knows about a player lives in that player's private row `data/users/<uid>/npc/<who>` (v 2: mems, rel);
  the rules are in `functions/agents/npc-mem.ts` (pure, tested by journey "npc rules"). Only checked game events ('npc-event':
  visit, deliver, gift, order) make shared memories; the AI may only propose what the player said, never sensitive things,
  and never changes the relationship directly. Her greeting needs no AI.
- Café Ida (`03-cafe.js`, kind 'npc' in `functions/agents`): a player types to Ida (on phones the keyboard's mic key
  works; the game has no mic of its own). Sent to Anthropic only, never the free Gemini tier: the line, this visit's last
  8 lines, and facts from the player's own game (name, coins, fish caught, forest bag, friends count, time, weather, up
  to 4 project names with days since watering). Ida's notes about a player (no sensitive things, max 700 characters)
  live in `data/users/<uid>/npc/ida`, readable by that player only; no notebook any more (Sisi, 7 Dec 2026), "Ask her
  to forget me" in "A note on conversations" empties them. Nothing about other players. 40 lines per player a day, 400 a day and 4000 a month
  for everyone (`app/npc-usage/<month>`). Sisi chose all of this (5 Dec 2026). Redeployed 6 Dec (forgiving reader
  `idaRead`, her character); needs the ANTHROPIC_API_KEY secret (set by Sisi).
  Since 6 Dec (Sisi): a visit, not a chatbot. Wood-framed paper, taped portrait (24x24, moods), speech letter by letter,
  in-character lines instead of error messages, the room's chat bar hidden. Her story is a scrapbook page (green book
  sticker or tap her photo); the honest note ("A note on conversations": she is an AI, what goes to Anthropic) is one
  tap deeper and must stay there and stay accurate. All panel art at one size: 3 CSS px per art pixel (`IDA_PX`).
- Deploying edge functions without the Supabase CLI: build `functions/<f>/index.ts` with esbuild into one line of
  JavaScript (the dashboard editor indents typed lines), type it into Edge Functions, Code, then "Deploy updates".
  The repo stays the source. `play` keeps "Verify JWT" off.
- `functions/play` (deployed with `--no-verify-jwt`, Sisi asked for it 5 Dec 2026, CrazyGames tips): players' signals
  without an account and without any id: the steps each new player reached (counted per day, web or CrazyGames,
  phone or computer), the vote "What should grow next?", and ideas from portal players (stored in
  `data/users/<OWNER>/ideas/...`, keeper only, on admin.html). No IP or name is stored. `?stats=1` gives the totals
  (counts only) to anyone, so the team can read them every day. The CrazyGames build loads the CrazyGames SDK
  (sdk.crazygames.com); nothing else about the player goes anywhere new.
- `functions/doodle-title` is not part of the game: it serves Sisi's site sisi-liu.de. A doodle drawn there (small JPEG,
  nothing else) goes to Qwen (open-source, Alibaba) via OpenRouter's free `:free` endpoints, backup Gemini free tier, for a short
  gallery title. Never a paid API; the site waits at most 2 s. Only sisi-liu.de may call it, deployed with
  `--no-verify-jwt`, small per-IP and daily limits. Sisi asked for this (2 Dec 2026).

## Workflow (every change)
1. `git fetch origin main:refs/remotes/origin/main` and fast-forward first (another session pushes too).
2. Change `src/`, then `python3 build.py`.
3. Tests (Sisi, 7 Dec 2026: "I don't want to wait 15 minutes every time"): `python3 test/serve.py 8766` in the background
   (it copies `index.html` when it starts: restart it after every build). Before a ship: `python3 test/blind/run.py --quick`
   (~1 min: the core journeys plus those touched by the files changed since origin/main, see `TOUCHES` in `run.py`; add a
   file there when you create one). It must print `ALL PASS`; then commit and push. Then run the full suite
   `python3 test/blind/run.py` (~7 min) in the background and fix forward at once if anything fails. A failed journey runs
   once more by itself; only a second failure counts. While iterating, run just the journeys you touch
   (`run.py cafe town`). 3 workers (no GPU in the test browsers: more makes timed journeys flaky). Batch small visual
   fixes into one ship; ask Vera for bigger visible changes, not for every pixel.
4. Commit `src/`, `index.html` AND `version.txt` together. If `version.txt` is missing from a commit,
   the live page shows "New version, tap to update" forever.
5. Commit messages in German, describing what changed for the player.

## Design rules (from Sisi, keep them)
- NO NEW PLACES (Sisi, 10 Dec 2026). Three core places get finished first: the garden, Café Ida and the forest. No new room,
  island, scene or area, and no new big feature in a side place (arcade, booth, treehouse, kitchen, islands, group gardens),
  until Sisi lifts this. Side places only get fixes. What hardly anyone uses moves behind the map or out, decided by Sisi
  from the place counts (`plTick` in `12-portal.js`, kind 'pl' in `functions/play`, "Places" on admin.html). Direction: the
  loop in the concept doc "Sisi's Garden: der Kreislauf" (grow and gather, bring to café and residents, relationships, shape).
- All game text is in English (UI, quiz bank, thought experiments, AI prompts). Commit messages stay German.
- HUD (Sisi, 8 Dec 2026): the top-right buttons (Friends, Add, Music, Help) are small drawn pixel stickers like the map, no boxes
  (`HUD_ART` in `12-polish.js`, class `.hst`; tests find them by their aria-label, e.g. "Help"); the bottom row too: Home is a
  little house, the chat a speech bubble, online and coins outlined text without boxes; the
  online chip never says "Only you" ("1 online"); on phones the chat is only the bubble until tapped (`body.chatOn` shows the
  field), one row of buttons at the bottom, the map smaller (2 px per map pixel, no label).
  On phones the online chip is a round pixel dot and the number only (12 Dec 2026). In the forest the bag (spears, berries,
  meat) sits in the same row right after the coins, as outlined text; Add and the ripe chip are hidden there.
- One palette, Garden 72 (Sisi, 10 Dec 2026, "a unified look"): `docs/LOOK.md` (72 colours in ramps, six rules),
  `tools/garden-palette.json`. `build.py` moves every colour in the code, CSS and page to its palette colour; new art picks
  palette colours directly. A new colour only with Sisi's OK. A line marked `/*palette:off*/` in `bridge.js` keeps its colours
  exactly (Sisi, 13 Dec 2026: the login envelope, traced from her picture); the palette test skips those lines.
- Pixel-art style for all game UI (Pixelify Sans, ink #2a2430, paper #fffdf7, hard shadows, no rounded corners).
  Exception: book covers on the bookshelf are real photos from Open Library.
- Optimise every change for phone and desktop equally. Tap on phone, keyboard on desktop.
- Garden interactions stay subtle: no button boxes, no popups, no toast when tapping the alpaca.
- Minimalist. Never the "numbered columns with hairlines" layout.
- No "·" separators in UI text. Fountain stays centred. No fog effect in the weather.
- The sentence „Nichts wächst hier, weil man daran zieht. Es wächst, weil man regelmäßig gießt." stays as is.
- Visitors are read-only everywhere. Exception (Sisi's wish): signed-in guests may grill fish from the
  host's bucket; they write only their own row `gardens/<guest>/x/fg-<host>`, the host's bucket subtracts it.
  Second exception (Sisi, 3 Dec 2026): signed-in friends pin one note on the host's pinboard in the cottage; they write only
  their own row `gardens/<guest>/x/pin-<host>` (public-readable, like a guestbook). Only notes from the host's friends show,
  never from blocked people; the host takes notes down via `gardens/<host>/x/pinhide` or reports them.
- Text boxes: left-aligned, paragraphs via `\n\n`, a trailing instruction gets its own small line.
- Never too much text at once: `gxSay` cuts texts into pages of about 150 characters (at most 2 short
  paragraphs); the player reads on with a tap or space, and timers wait until everything is read. Write
  short paragraphs anyway.
- Every thought experiment ends with `gxSayEnd(key, text)`: two highlighted cards, “Quintessence” (one
  strong sentence) and “Context” (thinker, year, era on a small timeline, short context). A new
  experiment needs its entry in `GX_ESS`.
- Squash and stretch (Sisi, 13 Dec 2026): `sqHit(key,a)` + `sqDraw(key,ax,ay,w,h,fn)` in `12-juice.js`, pixel-true, under half a
  second. Taps while busy (slide, fling, liana) are buffered (`tapBuf`, `gardenDown` in `08-garden.js`).
- Light and fading from palette colours (Sisi, 13 Dec 2026): no see-through glows. Lights call `nightLight(x,y,r)` (garden) or are
  pools in `wdLightPools` (forest); fades use `RD`/`rdOn` (world-anchored checker) or colour steps. Shadows and the night tint
  still use alpha.
- Texture filtering on purpose (Sisi, 11 Dec 2026): pixel art nearest, photos linear. `drawImage`/`createPattern` are forced
  nearest in `01-core.js` unless the context has `__photo=true` (booth camera); every `canvas` is `image-rendering: pixelated`
  in CSS, `.photo`/`img.photo` and book-cover <img> stay smooth. New photo canvases: set `__photo` and class `photo`.
- No smoothing or upscaling filters on the game picture (Sisi tried EPX and finer half-pixel detail: "destroys the look").
  The hard pixels are the look; every screen shows whole-number pixel scaling.
- Text must stay sharp: no `translate(-50%)` centring on text boxes (half pixels blur), whole-pixel
  positions and line heights.
- No 1:1 copies of other people's work and no known characters.

## Privacy and security (hard rules)
- Never commit SQL setup files (`*.sql` is gitignored): they contain personal data.
- No personal addresses, emails or phone numbers anywhere in the game or this repo.
- Never put passwords, API keys or tokens in code or chat. Secrets are set by Sisi in Supabase.
- User text goes into the DOM with `textContent` or `esc()`, never raw `innerHTML`.
- Don't send user data to a new external service without asking Sisi first.
- Permanent deletions of data need Sisi's explicit OK.

## 13-14 Dec 2026: garden scale on phones
- 13 Dec: the garden on a phone went one whole scale step further out (see more, walk less), only where a game pixel
  stayed at least 1.25 CSS px. 14 Dec: Sisi found everything too small ("a bit closer to everything"), back to the plain fit.

## 14 Dec 2026: the order board removed
From 13 Dec 2026 a notice board by the path below the hedge (`10-orders.js`, `ORD_AT` 78/505) carried three orders a day
from Marta, Otto, Pia, Leon (same for everyone, from the date), paid more than the crate, +25 for all three; delivered
bits in the veg row (`o: {d, f}`). Seeds an order needed had a "For Otto" tag, the crate kept order pieces back, a
harvest said who it was for. Sisi saw it on her phone and wanted it "komplett raus"; all of it went, the crate sells everything.

- 14 Dec 2026, 11:40 to 23:30: the garden on a phone used the plain fit (Sisi then: "a bit closer"); at night she asked for more garden and less empty space, so it is one step further out again (as on 13 Dec 22:00, with the 1.25 CSS px floor).

- 14-20 Dec 2026, the alpaca care screen (replaced on 20 Dec by tap-to-ride, Sisi): Alpaca care screen (`10-alpaca.js`, Sisi 14 Dec 2026; 15 Dec "denke an Pou": a whole screen, meadow + Mochi = the garden's own `drawAlpaca` sprite at 8 CSS px per pixel (Sisi: "wie Lama im Garten, kein Stilwechsel"), round need badges, Feed tray from the crate (drag or tap), Nap = night and the bed tray: beds `ALP_BED_LIST`, hay free, others SHOP group 'Alpaca', chosen bed `b` in the row): tapping the alpaca opens it (name, side-view Mochi (Sisi: never front view), tap it to pet, Brush = rub with the finger, Feed = the veg is eaten bite by bite, Food/Fun/Rest/Fluff in 7 steps, shown as smooth round jar badges (Sisi 15 Dec 2026: "nicht sooo pixelig, lieber bessere Bedienung"; a tap starts that care), Feed/Ride/Nap/Brush); needs fall gently, never below 1; Feed eats the cheapest crate veg, riding fills Fun, all green gives one wool a day (VEG 'wool'). Row `gardens/<uid>/x/alp`. Friends pet it once a day (their own row `gardens/<guest>/x/pat-<host>`), the host counts it. A new VEG kind needs a heap colour key (o/r/u/y/L/b/g) for the crate.

- 15 to 24 Dec 2026: a quick sideways swipe went garden <-> arcade and garden <-> café (`sideSwipe`, `swipeSlide` in `10-travel.js`); removed on Sisi's wish.

## Shop catalogue until 26 Dec 2026 (replaced by the picture book)
- Shop = the Garden Catalogue (`10-coins.js`, Sisi 14 Dec 2026, after Panfu's furniture book; own art and names): a paper
  book, cover with contents, two things per page as die-cut stickers (`catSticker`) with a short name and the price under
  them, tree and car a page each; phone one page, computer two; curled corners, swipe, arrow keys. A tap opens a card with
  only "Buy" (tap beside or Escape closes it). No coloured panels, no boxes. Tests: `__catGo(id)`, journey "catalogue".
  Cover and pages are pixel art (`catPageArt`, Sisi 15 Dec 2026 "lieblos"): sage cloth cover, title label, season ribbon,
  meadow; each chapter has a colour (`CAT_COL`) for its tab and stitched edge. The catalogue also lies on a little stand
  left of the farm path (`CAT_STAND`, `drawCatStand`), OFF since 15 Dec 2026 (`CAT_STAND_ON=false`, Sisi: "Katalog bitte nicht im Garten"): it opens from the coins.
  Three books (Sisi, 15 Dec 2026): Garden Catalogue (Garden, Pond, Alpaca) outside, Home Catalogue (Cottage) in the
  cottage, Outfit Catalogue, tabs on top (`CAT_BOOKS`, `catKind`); thin borders; no Potions in the shop. No text lines in the garden:
  `vgSay`/`vgSayAt` keep the line in a hidden tag for the tests, never shown (Sisi: "No text at all").

## Moving things before the gardener mode (13 to 27 Dec 2026)
A tap straight on a small decoration picked it up (`arrQuickTap`), the next tap set it down; bought big things lifted at once when dragged; a bar on top said what to do ("Tap where the flamingo should go."). A tap on a grown plant walked you over and showed a shovel bubble for 5 s (`flDig`) that dug it up. André kept picking up and digging up by accident.
- Until 28 Dec 2026 the login had no passwords (Sisi, 6 Dec 2026: "make sign up easier, no password"); since then a password is a second way in.

## Claw machine (out since 28 Dec 2026)
- Claw machine (`10-claw.js`, Sisi 25 Dec 2026: "auch auf ganzen display stretchen"): `full:true` like Bee Flight; you stand at the glass of the machine from the hall (pink and yellow awning, lilac wall, pink counter with the buttons). Your collection stands on the shelf (soft shapes = not won yet), no list. The heap (`heap`) is round things that push each other and rest (`awake`); lamps on the rail = seconds left; the dotted line turns gold right above a plush. Odds and price (5) as before. Won = card, missed = only the button (`data-st=miss`). Journey "claw machine".
