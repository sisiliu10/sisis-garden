# Sisi's Garden: project memory for Claude

Read this, `docs/SCOPE.md`, `docs/TEAM.md` and the latest entries of `docs/LOG.md` at the start of every session.
This file holds the rules that apply today. How things got there (dated steps, older layouts) is in `docs/HISTORY.md`,
older LOG entries in `docs/LOG-archive.md`; read those only when you need the why.
No team roles any more (Sisi, 13 Dec 2026): one session decides, builds, tests and ships. `docs/TEAM.md` is the board
(backlog and "Heute"); open questions go to Sisi as one combined question. For anything you can see, check phone and
desktop screenshots against the taste checklist in `docs/PLAYBOOK.md` before shipping.
End every session with a short entry at the TOP of `docs/LOG.md` (newest first: built, decisions, new assumptions).
Every day at 13:13 (Berlin) a scheduled session improves the game on its own: it plays the game, keeps
the backlog on the board, ships one small finished step and rewrites `docs/PLAYBOOK.md` (its own lessons). At 19:42
Sisi gets an update from the LOG, the board and the day's commits.
More than one Claude session pushes to this repo, so this file is how they stay in sync. Keep it short: a new rule
replaces the old one here, the old one goes to `docs/HISTORY.md`.

## What it is
A pixel garden web game. You sow plants that grow on their own (`10-flora.js`), grow vegetables, fish, visit friends
(no project or skill tracking since 11 Dec 2026: `projects()` and `skills()` return [], the data stays; the compost bin
is decoration; the to-dos on the washing line stay). Friends visit each other's gardens and meet live. Around it: a
cottage (bookshelf, arcade, wardrobe), the Idea Island with boats to small islands, and group gardens.

Live: https://garden.sisi-liu.de/ (GitHub Pages, `CNAME`; DNS at INWX: CNAME garden → sisiliu10.github.io). Data and
login: Supabase. Email: Resend.

## Architecture
- `index.html` is built, never edit it. `python3 build.py` builds `index.html`, `version.txt` and the CrazyGames version
  (`dist/`, not committed; `docs/CRAZYGAMES.md`). It stops when a top-level name is declared twice: game files share one
  scope, so give every function a place-specific name.
- Fast start (25 Dec 2026): the build takes the comments out (`tools/strip_comments.py`, line breaks stay for Sentry), Supabase and `config.js` are preloaded in the head,
  the keeper's id is remembered on the device (`garden-owner`), Silkscreen is inside the page (`__SILK__`) so the loading text never shows another font. The game itself
  is in `parts/`, one built file per file of `src/game` (never edit them), named with a mark of their content: after an update a phone loads the page (~100 KB) and only the changed parts
  (`#partsJs` in `page.html`; wrong mark = the site is being updated, it asks again). The game in one page: `dist/whole.html` (tools, palette test) and the CrazyGames build.
- CrazyGames version: `src/solo.js` stands in for Supabase (no login, saved in CrazyGames Data or the browser), `SOLO`
  and `PLAT` in the game. Anything needing an account or other players is hidden there (`.solo`, `if(!SOLO)`) or works
  alone. Ads only through `PLAT`, off until `GARDEN_ADS` in `build.py`. Sisi uploads portal builds.
- `src/page.html` markup, `src/style.css`, `src/bridge.js` (login, saving, live sync, update check), `src/game/*.js`
  joined in the order of `src/game/order.json`.
- One canvas, logical pixels, `S` = scale; helpers `R`, `disc`, `ell`, `shade`, `mix`, `rng`. The canvas holds `HD` (2)
  fine pixels per game pixel, but all art stays on the game-pixel grid (Sisi disliked finer art). Never two pixel sizes
  in one picture. Don't reset `g`'s transform to identity (`g.setTransform(HD,0,0,HD,0,0)`); `cvs.width` is `W*HD`.
  With a whole-number scale (always now) canvas `#c` is shown itself, enlarged by CSS `pixelated`; `#cOut`/`present()`
  only for other scales. Never enlarge one canvas into another with drawImage for the final picture (Safari smooths it).
- The garden on a phone uses the plain fit (Sisi, 15 Dec 2026, chose it from three steps side by side; the step further
  out of 14 Dec night is undone; she swings on this, always show before/after first).
- No zoom (Sisi, 9 Dec 2026): `zoomWhere()` returns '' everywhere, pinch does nothing; the zoom code stays, switched
  off. `OX` = the world's side margin, `VX` = `OX` minus the view's scroll: `VX` for drawing and taps, `OX` for bounds.
- Koi pond, only in the Chinese Courtyard style (`zhKoiWater`, `drawZhKoi` in `10-style.js`, Sisi 25 Dec 2026, her pick of five): turquoise water, thin sandy bank, no grey stones, three lotuses, five koi from above (the first one comes to the float when you fish); the other gardens keep their pond. Journey "garden style".
- World map (`07-worldmap.js`): the whole screen is the map (Sisi, 25 Dec 2026, "Spaziergang", her pick of five; the folded paper map before it is in git): sky, mountains, three hills behind each other, one sandy path from
  your garden up past café (right) and forest (left) to the arcade under the mountains. Bright and pastel, the same by day and night (only lit windows), nothing blinks, names on small paper strips (`wmTags`), a red one and the red pin where you are.
  Nothing has a fixed spot: `wmPlan()` lays out hills and places (`WM_AT`, `WM_PLACES`) for the screen; trees grow by themselves beside places, names and path (`plant`, `kept`, `way`). Clouds and sky lie behind the mountains (`wmSky`).
  The places look like the real ones (Sisi, 25 Dec 2026: "improve each place visually"): the garden is YOUR house, fountain and animal in the game's own art, in your style, all on one lawn inside one hedge, the gate at the back between house and fountain (Sisi, same evening: "mehr zusammenhängend") (`wmGardenHouse`, `wmGardenLife`; `wmLook()` says when to paint again), the forest its real trees, tent and fire (`wmForest`), the café cream, mint and pink with a cup on the roof (`wmCafe`), the arcade a rainbow arch with machines in the windows and the fairground's Ferris wheel behind it (`wmArcade`); no names on the houses, only the paper strips say them (Sisi, same evening).
  Air (Sisi, 25 Dec 2026: "too close", "forest cut off"): upright the picture is at least 230 map pixels wide (`WM_W`), every place lies whole on the screen with meadow round it; the arcade in soft pastels ("less intense").
  Path (Sisi, same evening: "more harmonizing"): ONE soft line (`pave`, round brush, one width) from your door to the arcade over all hills, short branches to café and forest; it never runs behind a name. Lined up (Sisi: "alignen alle"): arcade, garden and ribbon on the middle line, forest and café beside it, equally far and equally high. Every name sits centred under its place, the ribbon and the × on one middle line.
- Burgermeister is OUT (Sisi, 24 Dec 2026: "Bürgermeister Insel bitte raus"): `BURGER_OFF` (top of `03-cottage.js`) hides the
  kiosk island on the world map and makes `openBurgermeister()` (`10-burger.js`) do nothing; code stays. Journey off.
- The room in the cottage (`03-room.js`, Sisi 26 Dec 2026: "Ansicht die freundlicher ist fürs Handy", "über ganzen Bildschirm"): seen straight from the front, it fills a phone: one wall at the back up to the top edge, a floor (132 x 200 units, `RM_N` x `RM_M`), and at the bottom a low front wall with the door gap that the buttons stand on, so nothing lies behind them.
  Layout (Sisi, 26 Dec 2026 evening: "Sieht nicht gut aus", "Generell Layout"): sleeping at the back (shelf, bed under the window, wardrobe), desk left and records right in the middle, a big rug with the living corner in front; in the evening the lamps are on, warm, never blue. The corner room ("Kleine Welt") before it is in git.
  No turning, no tilting (Sisi, 26 Dec 2026: "Das drehen doch raus pls"; don't bring it back without her). On a computer the same room stands in the middle with sky beside it. Where the screen is shorter than the room (`rmSpan`), the view follows you, a finger on the floor or the wheel looks up and down (`rmLook`), and the picked piece always stays above the bar (`rmShow`).
  `03-roomview.js` draws it: flat faces, balls and upright pictures with a depth per pixel, at game-pixel size, no library; walls, floor, fronts (`skin`) and tops (`lid`) are painted in screen pixels, not in floor units (units are 1.41 px wide and would smear); the still part is drawn again only when something changed.
  Everything stands on floor units `u` (left to right), `v` (wall to you). People, saving and network keep the usual room coordinates x,y (`rmXY`/`rmUV`); `rmEye(x,y)` says where that is in the picture:
  use it (or `scrXY(sc,x,y,up)`, `up` = pixels above the feet) for anything placed over the room. All pieces are in `RM_IT` with one drawing each (`RM_DRAW`, pen `rmPen`: box, skin, lid, front, top, ball, leaf). New piece = a line in `RM_IT`, a drawing, a `SHOP` item; the usual places must stay free of each other.
  Furniture moves only while the bar is open. The paint roller (`#bAdd` in your own room, "Decorate") opens `#rmBar`: Walls, Floor, Things (a tap puts one out or away), Colours. A tapped piece gets a white rim and its buttons beside it (`#rmAsk`: Turn in four steps, Colour, Store).
  Walls, floors and colours are free. Dragging (`hfDrag`): dashed green place, bought things into the Store box, every piece keeps a way to it (`__hf.reach`).
  Saved in the coins row as `rm` {w,f,c,p,z}; `z` 2 = places of this room, older places are left out once (colours, walls, floor stay); the old `hp`/`hb` are kept but not read. The tall shelf shows the player's own books (`shelfItems`). Journeys "cottage drag", "menu+cottage".
- Idea Island is OUT for now (Sisi, 15 Dec 2026: "komplett raus erstmal"): `ISLE_OFF` (top of `03-cottage.js`) hides it on both maps,
  in `goScene`/`enterIsland` and invites; its code and data stay. Journey "island" is off.
- The cottage's kitchen is OUT for now (Sisi, 24 Dec 2026: "entferne Küche for now"): `KITCHEN_OFF` (top of `03-cottage.js`) hides the doorway and takes
  the oven off "Your house"; code, bought ovens and cooked dishes stay (dishes still sell, Ida still takes them). Journey "kitchen" is off.
- Scenes: `scene` is garden, house, island, thought, group; `goScene(k)`. In 'house', `hroom`: 0 living room,
  1 kitchen (`03-kitchen.js`), 2 arcade (`03-arcroom.js`, shared live key 'arc', 212 x `ARH`, the view follows; see "Arcade"),
  3 treehouse (`03-treehouse.js`), 4 forest, 5 Café Puck, 6 the barn (`03-barn.js`).
- Safari is a garden STYLE since 25 Dec 2026 (`10-safari.js`, id `gssafari` in `GSTYLES`; Sisi: "I wanted it to be another style, so like dark academia"),
  no place on the map any more (the walkable one is in git, `03-safari.js`). Your own garden, same layout and functions, other clothes: lodge = cottage, wood pile = compost,
  slide under an acacia (`SV_TREE`), camp fire with two chairs = fountain (style field `camp`: the garden's own campfire stands on `FOUNT`, always out, not draggable), little elephant = Mochi,
  trunk on a rock = seesaw, pool among rocks, thorn hedge with lamps, watering hole, acacias and a baobab. Always golden hour (no night, no winter). Look: her "Serengeti Golden Hour":
  Kilimanjaro, dithered sky (`svBay`), gold grass with olive and red earth, long violet shadows (`svShade`), ONE balloon, one flamingo; as calm as the garden ("nicht so viele Tiere", "Lama vibe").
  Every sprite from the sculptor (`svPix`), colours only from `SVC`. Title "Sisi's Safari". Sky and ground are kept (`svBackdrop`). Journey "safari".
- Forest (`03-forest.js`): only Map -> Forest (the path stub, sign and the fir edge at the garden's right edge are gone, Sisi 15 Dec 2026: no firs at the garden's edge; the round farm trees are back since 16 Dec 2026); as narrow as the garden (Sisi, 24 Dec 2026: sideways was confusing): 240 x 780, only up and down; from the bottom: path, clearing (berries, animals), stream (`WD_STREAM`, distance `wdStreamD`; log bridge `WD_BR` right, liana left), grove with two giants, camp on top; thick wood `WD_MX` wide beside it; hunting with spears (animals dodge); your bag is your own
  row `gardens/<uid>/x/forest` (counts); the grill takes only fish (Sisi, 15 Dec 2026), the meat goes to the Neanderthals' fire; December snow painted into the sprites
  (`wdSnowNow`), the floor stays green. Night (`wdNight`, 24 Dec 2026): everything is drawn in day colours, then two baked light maps go over it (moon blue, amber round the fire, dark water), plus fireflies; never tint single forest sprites.
  Undergrowth (`underCv`: ferns, shrubs, mossy rocks, bluebells, shining mushrooms) is in the world list `U`; paths `wdPathX`/`WD_TRAIL` with loose stepping stones; the forest's edge gets darker in steps (`far`).
  Trees (Sisi, 24 Dec 2026: no similar silhouettes): ancient oaks, towering pines, crooked trunks, hanging moss (`aoakCv`, `pineCv`, `crookCv`, `wdMoss`), few details each; the big ones stand at fixed spots (`WD_OLD`), sizes per kind in `WD_KIND`; no crown over the camp, the clearing or the path.
  Calm (Sisi, 25 Dec 2026: "too messy"): between the old trees only fir and round oak, darker at the edges (`far`); small things few and in groups; snow only on giant, aoak and pine crowns; ONE dirt path, stepping stones to the liana; one message at a time (`wdOneBubble`, `wdHush`; friends' chat always shows).
  One hand (Sisi, 26 Dec 2026: six points that lowered the quality): everything is built from the old trees' parts (`wdPad`, `wdLimb`, `BARK`), plants outlined `#10241a`, things and animals `#2a2430`; snow lies in caps (`wdTopSnow`), never as a line round a crown.
  Ground in `03-forest-ground.js`, baked once from a map of distances plus a slow wobble (`wdField`, `wdVn`): stream (from `WD_SRC` on), path, bridge (no two planks alike), one shade for all crowns. New things stand on `wdFoot` and get blades in front (`wdBlades`, `WD_GRASSY`).
  Moving (Sisi, 24 Dec 2026: "nicht so ganz user friendly"): a short tap walks on letting go, a resting finger or mouse steers round the trees (`wdSteerTick`, `travelTouch.steer`), far = run, near = walk, let go = stop; a tap on something solid ends at the nearest free spot (`wdNear`) with a small mark (`wdMark`); behind crowns you shine through (`wdOutline`); signs take you there (`WD_SIGNS.to`); a quick swipe up or down looks around (`wdBrowse`), like in garden and café; no on-screen joystick. Journey "forest steer".
  Neanderthals (`10-cave.js`): Arn, Bela, little Kiko camp in the upper meadow (`CV_FIRE`, `CV_HUT`, `CV_LOGS`), shaggy
  custom sprites (not the avatar base: Sisi), walk stops by the town clock, sleep by the fire, one bubble at a time
  (`caveTap`); friendly, never mocking. Tapped with meat in your bag: you walk over, they take one piece and pay 12/8 coins, a
  spit turns over their fire 90 s (`caveGive`, `caveSpit`, 21 Dec 2026). Forest elves (`ELF_*`): out one town hour in three and every dusk, shy, once a day
  three coins. Journeys "cave", "elves".
  Smithy (`10-smith.js`, André's wish, Sisi 25 Dec 2026: "Ja, mit Selberbauen"): left of the Neanderthals' fire. Three sticks and three stones lie about (picked up by walking over them, a new one comes after a while, `smSpotList`);
  6 + 6 build it (`smPlotDraw` grows in steps), then a stick + a stone = a spear with three taps on the anvil, `SM_DAY` 3 a day. Forged spears go first, never miss (`wdThrow`, `held`), stand in the rack. Counts in the forest row (`st sn ss sg fs fd`, also in `forestDoc` in `bridge.js`). Only pictures in the bubble (`smithTop`). Everyone sees their own. Journey "smithy".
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
  Menu (`CF_MENU`, 58 things from Sisi's photographed card, prices in coins, `h` = what you hold): a printed card you leaf
  through (`CF_SECT`, phone 4 pages `CF_PAGES`, computer two spreads), a pixel sticker per line (`CF_ART`); tapping opens
  the card reader with a tip (`cafePay`, tips in `garden-ida-tips`); you eat bite by bite (`cfEat`, ~40 s). The café's
  name is as big as the garden's title (`titleS`). Brand names become plain names. Ida's prompt lists the menu.
- Serve (`10-serve.js`, Sisi 15 Dec 2026, after Panfu's ice-cream game, own art): a speech-bubble sticker "Serve" over
  the machine opens its own canvas (195 px wide, whole-number scale): residents show a layered drink, you build it from jars
  (Coffee, Milk, Berry, Cocoa) and toppings (Berries, Cream, Mint), or a cake slice from the stand (strawberry/chocolate, `srvCake`), drag the cup to the person (or tap cup, then person); they leave
  coins on the counter you tap to collect (left-overs count at the end); pastel look (Sisi: "cuter", no dark wood); 60 s, goal 40 pays 15 coins, at most 3
  paid rounds a day (`garden-serve-<uid>`); berries on top use berries or strawberries from your crate. Journey "serve".
- Duck Dive (`10-dive.js`, Sisi 25 Dec 2026: a mini game "like Bolly Hop in Panfu", "at the pool", own art; same night: "als separate Mini Game Fenster", "mehr wie Panfu Spiel", "Sprungbrett statt Blume"): a tap on the pool's duck (bubble when you stand close; styles without a pool duck get one, `dvIdleDuck`) opens `#dvM` over the whole screen, places in `dvV`.
  Built like the original really plays (Sisi, 26 Dec 2026, evening: "better designed in Panfu, pls redo", "Konzentrier dich wirklich aufs Spiel und wie es bei panfu ist"; look at and play the real one first, never guess; own art, characters and name): close up (a phone shows ~98 px, `dvFit`), a high plain tower at the left edge with only its numbers (`dvTx` = its right side, `DV_H` 340, no vine, no blossoms: Sisi), you from the side on a big trampoline, pool in front.
  Hard like the original (Sisi, 27 Dec 2026: "bei uns wirkt es, als ob jede Distanz klappen würde"; measured there): the duck climbs at most `DV_REACH` 38 (1 1/4 numbers), so about 9 well placed arrows of 12; the bounce carries you `DV_UP` over the highest arrow, far past its reach, so throwing at the top is too high. Every landing sounds like springs (`Sfx.boing`, our own; a high jump deeper and longer).
  Every new highest arrow makes the next bounce higher (`dvPeak`), as many arrows in one jump as you like, going up or down; the picture flies along (`dvCam`, `dvView`), sky, mountains, wood and lawn in layers of their own speed (`dvBack`, `DV_LAND` per time of day). How many arrows are left stands top left.
  Calm colours (Sisi, 26 Dec 2026: "bisschen farblich zu wild"): the background only in few close tones; strong colours only for duck, arrows, trampoline and ring. It belongs to the garden: its trees are the farm's own (`dvTree` uses `farmTree`), the lawn has the garden's greens, one cream tower for every round, arrows left = one arrow and a number on a paper sign, like the coins. Ink outline only on what you touch.
  A tap throws a sucker arrow: it sticks at your hand's height (`dvMark`). The arrows are the duck's ladder; it climbs by itself, at most `DV_REACH` a hop, and flaps when the next arrow is too far (`dvStuck`; fill the gap in a later jump). On top it walks along the springboard and dives with somersaults into the ring by itself. Nothing else on the tower: balloon, arrow bubble, foam, golden zone, bent-board timing and the animals' marks are out (26 Dec 2026). "Next" = a faster round (`DV_LV`), out of arrows = back to the first.
  The duck and its bubble open the game from anywhere, also from a seat or the tractor, wherever the pool stands (Sisi, 26 Dec 2026: "ich komme nicht auf das Entenspiel"; `dvTap` comes early in `gardenDown`).
  8 coins + arrows left (at most 8), at most 3 paid dives a day (`garden-dive-<uid>`). With a friend in the same garden: they tap the duck too, you bounce and throw in turns, the button takes them along (presence `dv` = the round, `dj` = the helper's taps, checked in `dvRead`); nothing stored. Journeys "pool dive", "pool dive two" (`__dive`, `__diveLv`).
- Town residents (`10-town.js`): Marta, Otto, Pia, Leon live by routines from the clock (a town day = 4 real hours), the
  same for everyone; they sit in the café (seats count as taken), fish, pick berries, play in the forest, say a line when
  tapped (in the forest before the bush behind them). Tapped in the forest with berries in your bag, they take a handful,
  once a day each (`townBerryTap`, memory on the device); Marta thanks you in the café after Pia's (`townPiaTart`). Journey
  "berry gift". Systems first, AI only as their voice; the AI never invents numbers or facts. Residents may name other players.
- Living NPCs (`10-folk.js`, FOLK): Ida has a day from the town clock (bake, serve, break, walk; night = a note on the
  counter). What an inhabitant knows about a player lives in that player's private row `data/users/<uid>/npc/<who>`
  (v 2: mems, rel); rules in `functions/agents/npc-mem.ts` (journey "npc rules"). Only checked game events
  ('npc-event': visit, deliver, gift, order) make shared memories; the AI may only propose what the player said, never
  sensitive things, never changes the relationship. Her greeting needs no AI.
- Talking to Ida (`03-cafe.js`, kind 'npc' in `functions/agents`): typed lines, or the mic button: the browser's own speech
  recognition (Safari through Apple, Chrome through Google; the note on conversations says so), the text goes to her when you stop. Sent to Anthropic
  only, never Gemini: the line, this visit's last 8 lines, facts from the player's own game (name, coins, fish, forest
  bag, friends count, time, weather). Her notes (no sensitive things, max 700 chars) in `data/users/<uid>/npc/ida`, that
  player only; "Ask her to forget me" empties them. Nothing about other players. 40 lines per player a day, 400 a day and
  4000 a month for everyone (`app/npc-usage/<month>`). A visit, not a chatbot: wood-framed paper, taped portrait, speech
  letter by letter, in-character errors, the room's chat bar hidden. The honest note ("A note on conversations": she is
  an AI, what goes to Anthropic) is one tap deeper and must stay accurate. Panel art 3 CSS px per art pixel (`IDA_PX`).
- New Year's Eve (`10-nye.js`, 26 Dec 2026, our own small step): on 31 Dec from 5 pm once it is dark, until 1:30 at night, rockets burst now and then in the garden's sky (more round midnight); never behind the title or in front of the treehouse, only styles with the usual sky, own screen only, nothing stored, no sound; colour steps from Garden 72. `garden-nye` ('1'/'0') stands in for the date in tests (`__nye`). Journey "new year".
- Ice (Sisi, 15 Dec 2026): pool and fountain freeze only in winter while Munich is at 0 °C or below (`iceOn()`, `WX.temp`); unknown weather = open water.
- Swiping (`10-travel.js`, Sisi 15 Dec 2026): up/down glides on after letting go (`scrollFling`) in garden and café (café taps act on release, `cfBrowse`); a sideways swipe never changes the place (Sisi, 24 Dec 2026: "pls remove"). Journey "swipe glide". Garden view (`gardenCam`, 24 Dec 2026): after a swipe it stays where you look, also when you tap (`browseY`, `camTap`), and follows again once you are back in the middle or walk out of the picture; out of view you run in from the nearest edge (`comeAlongTick`, `comeWay`). The café's view stays on a tap too (`cafeCamTick`). Journey "swipe along".
- Moving is the same everywhere (`10-leap.js`, Sisi 26 Dec 2026: "Bewegung des Avatar überall gleich"): a tap nearer than `JUMP_FAR` (70) = walk, farther = one quick jump straight there, over what stands between; a double tap jumps on a short way too; space = a little jump where nothing else is to do (forest: no animal within 110). In garden, cottage, café, forest, arcade and side rooms.
  Every way is an `av.target`, looked at once by `jumpCheck`; path finders ask `jumpWay` first. The forest keeps to bridge and path and jumps the long straight parts; steering with a resting finger, stalking (`wk`), riding, driving, swimming never jump. `drawAvatar` lifts you outside the garden (`jumpUp`), friends see it from presence `hp`. Put a new place's people through `drawAvatar` with `pk` and it works. Journey "jump everywhere".
- Over hedge and pond (`10-leap.js`, Sisi 25 Dec 2026: "besser die Hecke überqueren und den Teich", plus André's wish to jump onto the jetty): a tap on the other side takes you there, on foot and on Mochi: one leap over the hedge where you are, over the pond by the jetty (bank, jetty, bank); a tap into the hedge = its other side; keys: walk on against it, or space. `leapCheck` looks at every new `av.target`, `gGo` calls `leapWay` itself. The Chinese Courtyard's wall is not jumped (its gate); tractor and car drive through the gate and round the pond. Friends play each leap from presence `hp`. You stop when you get no nearer for 0.8 s. Journey "leap over".
- Haptics (`12-juice.js`): one-off ticks `buzz(kind)`; rhythms `buzzBeat(kind)` from `BEATS` (Sisi, 24 Dec 2026: bite, pour, heart); while riding or driving call `buzzRide('trot'|'trac')` every frame, it keeps its own time. Never call `navigator.vibrate` directly (silent in the iOS app). iPhone Safari can't vibrate from code. Tests: `__beats()`.
- Trampoline (`10-play.js`, Sisi 25 Dec 2026: "ein Salto", "Mag Seitenprofil nicht"): a tap in the air (on it or yourself, space) = a somersault seen from the front, forwards and backwards in turn; two turns when the jump is high. A tap right at the bottom = a high jump, higher three times in a row (`TR_UP`, André's wish), never out of the picture. The turning pictures come from the avatar's own front and back given some depth (`trPics`), so any outfit works; friends play it themselves from presence `tf`. Journey "trampoline".
- Music (`09-sound.js`, generated live): every place its own tune via `placeMood()` (`12-juice.js`); `window.__music()`. One volume for all of it, `MUSIC_VOL` (Sisi, 24 Dec 2026: quieter everywhere).
- Garden layout (Sisi, 14 Dec 2026 evening: back to the layout of 13 Dec evening after a day of redesign rounds, see docs/LOG.md; don't redesign the garden layout without her) (WORLD_H 1010 with the farm; 15 Dec 2026, Sisi "Ja": the empty grass under pool/seesaw is 36 rows shorter, hedge at y 410, everything below 36 rows up; saved spots go through `layIn`/`lay3`, rows carry `ly:2`; 14 Dec 2026 night, Sisi "zu weitläufig": hedge to jetty 116 rows instead of 180, everything from the jetty down 64 rows higher; saved spots from before go through `lay2`, rows carry `ly:1`): top to bottom home (cottage, mailbox, compost, slide), the meadow round the fountain,
  the play lawn (pool `POOL` at y 354, seesaw `WS`), the hedge with the gate (y 446), flower beds and washing line left,
  vegetable garden right, the order board left of the path below the hedge (above the washing line), the pond with jetty, grill and bucket at the bottom.
  Beds placed before 11 Dec keep their old y: `bedY()` reads y<=440 90 px lower.
- Plants you sow (`10-flora.js`): the tulip button at the bottom beside the map (`#bPlant`, own garden only; Sisi, 24 Dec 2026: "zu versteckt oben",
  so no Plant in "+ Add"; the vegetable bed is only for food) opens the same low tray as the vegetables (`vgTrayBox`, `vgTrayBtn`, `vgTrayShow`; Sisi, 26 Dec 2026) (FLORA, 10 min to 24 h, 2-40 coins). You choose the
  spot (Sisi, same evening): the plant hovers beside you (`flPut`), drag it or tap elsewhere to move it as often as you like, a swipe beside it moves the view; anywhere in the garden
  from cottage to farm (André, 27 Dec 2026: "nicht nur oben"; `flFree`, `flFarmFree`: not on things, sand, hedge, pond, tree crowns, the way down the middle, beds and next lot; later lots step aside, `vbLotAside`), only the green tick over it (`flOk`, Enter) sows it (André, 26 Dec 2026: it was planted where you let go), paid when it is in the ground, the button is a × meanwhile; watering (tap) takes a third off the time left, once per half hour; a grown one stays when tapped, you walk over; only its shovel bubble (`flDig`, 5 s) takes it out (Sisi, 24 Dec 2026: plants vanished);
  at most 40 (`FL_MAX`; 10 until 26 Dec 2026). Little plants (`10-flora-small.js`, `small:1` in FLORA; André's wish, 26 Dec 2026): thirteen, each ONE big readable blossom with a rim in its own darker colour, soft steps, two curved leaves in the garden's greens (Sisi, same night: "prettier", "zum Garten passen"; no black outline), close together (`flGapOf`), you walk through them, no water bubble, one watering does the patch, and the next one hovers beside the last until the ×.
  The tray has two tabs, Small (with the forest finds) and Big (`flTab`). Bluebells and moon mushrooms from the forest are drawn like the little ones in the garden (`FS_ART`), the fern with a green rim (`rdFern`); the forest keeps its own (Sisi, 27 Dec 2026). A new kind also goes into `FLORA_KINDS` in `bridge.js` and `TOPS`. Row `gardens/<uid>/x/flora` (bridge `__flora`), public, visitors only look.
- Vegetables (`10-veg.js`): right of the hedge gate (`VZONE`), ONE big bed with a log fence back and front (Sisi's reference,
  13 Dec 2026), six columns, one plant per plot; each of the 3 rows of 6 plots is a "bed" (`VBEDS`, `n` built, next row
  costs 60 then 150; plot numbers as before). Crate in front of it; the berry bush is OUT (Sisi, 24 Dec 2026: `VBUSH_ON=false`), berries come from the forest and count for the oven and Serve too (`vgCrateB`, `vgTake`). The next bed's price is a light board on two legs (`vgLotSign`, Sisi's pick). Seeds cost coins, crops grow in real
  time (`VEG`; new kinds also go into `VEG_KINDS` in `bridge.js`). Tapping a ripe plot: you walk over, hop in behind it and pull it out, seen from the front (Sisi: no side
  view; one quick tug, it pops, about half a second per plant, Sisi 25 Dec 2026: pulling took too long; `vgPull`, more taps queue, a tap elsewhere lets go; riding/potion/swimming: at once) (sometimes big or
  golden, a streak gives extra coins, `buzz()` haptics; iPhone: switch tick on finger lift). A tap on a crop in the crate sells ONE (Sisi, 15 Dec 2026), "Sell everything" sells all. Stickers (catalogue, crate, seeds) have no rim, only a faint shadow (Sisi: "kein fetter beiger Rand"). The crate sells at a
  fixed price per kind (`sell` in `VEG`; Sisi, 20 Dec 2026: "Feste Preise", no day price, no drop per sale). Economy (Sisi, 14 Dec 2026, doc "Münz-Rechnung"): a harvest
  sells for about 1.35x its seed, gold 3%, big 8%, `VG_LV` up to 33800 (level 10 at 12400 after ~12 days, 14 levels since 25 Dec 2026; 11 and 13 pay coins once); change it only with Sisi. A growing plot can be fertilized once (`f`). Garden level
  from harvests and orders (`x`, `VG_LV`), each level opens a seed (`lv` in `VEG`). Row `gardens/<uid>/x/veg` (plots,
  crate, `o` orders, `x`), public; visitors only look. Portal: browser only.
  Harvest swipe (Sisi, 25 Dec 2026: "schneller ernten"): a sideways swipe starting on a ripe plot harvests every ripe plot it crosses, at once (`vgSwipePick`, `travelTouch.rip`); up/down first still scrolls.
  Sowing (Sisi, 16 Dec 2026, "unklar, was man ausgewählt hat"): a tap marks one empty plot, a sideways swipe starting on an
  empty plot marks every empty plot it crosses (up/down first still scrolls; `travelTouch.vg/.sel` in `10-travel.js`);
  marked plots get breathing yellow corners (`vgSel`, `vgSelMark`), the seed tray shows
  prices for all of them, no picture of the beds (Sisi, 24 Dec 2026: out); one tap on a seed
  sows them all. Closing the card lets go. No switch, no held seed, no whole-bed tag. Journey "veg swipe".
  Home opens on the farm; a visit opens at the host's cottage. Tests look elsewhere with `__area(k)`.
  Seed tray (Sisi, 26 Dec 2026, her pick of three, "Beet bleibt sichtbar"): a low paper card at the bottom (`.vgtray`, `openVegSeeds`), no dark veil, title, level bar, clock or sentence; all
  seeds at once, 5 a row (8 or 15 on wide screens), by growing time, locked ones last; only sticker, time and price. One tap sows. The view glides until the chosen plots stand over it (`vgTrayCam`; under
  the last beds the picture itself slides, `vgTrayUp`). A tap into the garden closes it, on another plot it chooses that one. Must fit without scrolling at 390 x 664 when a seed is added.
  Stickers are `VEG_STK` (24 x 24, 2 screen px per pixel, made by `tools/veg_stickers.py`).
  Garden level always in the HUD (`#lvl`, top left, Sisi 15 Dec 2026; with its bar since 25 Dec): a HUD sticker star (`hudSticker`, `LV_HSTAR`) with the
  number inside, one colour per level (`LV_HCOL`, no green); tap -> level card, pictures with one
  word each, no sentences (Sisi: "not so text heavy").
- Farm (below the garden): ONE house in the garden, the cottage; no barn for now (see below), no
  door into the cottage, and no second alpaca (Sisi, 14 Dec 2026). Crops always at game pixel size (`VEG_STK` stickers in the beds).
- Barn: OFF since 15 Dec 2026 (Sisi: "Scheune erstmal komplett raus"): `BARN_ON=false` in `03-barn.js` hides the red barn
  (`farmBarn`) and its path stub, the room, every tool effect, the dig spot, "Sell vegetables" and the chainsaw's firewood.
  Code and bought tools stay; journey "barn tools" is commented out. Don't bring it back without Sisi. What it was:
  Barn inside (`03-barn.js`, hroom 6, asked for by Sisi 14 Dec 2026): a shadow board of tools you buy (SHOP group 'Tools',
  in the coins row `own`; not in the shop list), each one helps: sickle 30 whole bed, rake 45 all wild patches, can 60 all
  plants, shovel 80 a daily dig spot (`dug`), shears 100 5 berries, hoe 150 15 % head start, wheelbarrow 200 "+ Add" ->
  "Sell vegetables", chainsaw 250 3 firewood a day at the block (`cut`, VEG 'wood'). Visitors only look. Journey "barn tools".
- Your house (`10-house.js`, Sisi 14 Dec 2026): nothing opens its card any more (Sisi, 24 Dec 2026: "bitte weg" from the Style card), what players own stays. house kinds on the cottage's spot (cottage, igloo winter-only 600, tree house 1500 + 20 wood, villa 6000 + 40 wood; SHOP group 'House', lived-in kind `hs` in the coins row), upgrades that work with every kind (bench: a free neighbour wishes one vegetable a day; oven: cook dishes `DISHES` in the kitchen, Ida buys one a day; tea tray: tea with the neighbour after the wish, presents at 3/6/10 hearts). Barn tools have levels 2 and 3 (`toolLv`, coins-row ids id+'b'/id+'c', `BN_UP`). Every upgrade buy shows `upWow(word,canvas,line)`. Journeys "house", "house more".
- Level rewards (`12-levels.js`, Sisi 14 Dec 2026): every garden level gives a seed and/or a reward (`LV_GIFTS`), listed
  in the level card (number, sticker, one word). Nothing stored: it follows from the level; friends get yours over
  presence `lv`/`gs`. No level over other players' names (Sisi, 24 Dec 2026). Stickers from `tools/lv_stickers.py` (24 x 24, like the seed stickers). Tapping yourself does nothing (Sisi, 16 Dec 2026: Wave/Dance out).
  Decorations stand beside the beds (`LV_SPOT`), never where a new bed goes. Journey "level rewards".
- Bakehouse (`10-bake.js`, stickers `tools/bake_stickers.py`; André's wish for goals to work towards, Sisi's pick of four, 27 Dec 2026): from garden level 3 a building site lies on the farm right of the path. 8 sticks + 8 stones from the forest = the oven, 12 + 12 more = the house (`BH_NEED`).
  A tap opens a low tray with six recipes (`BH_REC`; one thing at a time, 10 min to 4 h), a tap takes it out into the crate. One recipe is yours; one neighbour a day waits at the counter (`bhGuest`, a wish, never a must; pays double) and gives you their own recipe the first time, Ida hers for the first bake she takes. Bubbles with pictures and numbers only.
  Saved in the veg row as `bk` (also in `vegDoc` in `bridge.js`); a new recipe goes to the END of `BH_REC` (bits) and into `VEG_KINDS`. It can be moved (`BIG_FIX.bake`). The cottage's kitchen stays out. Journey "bakehouse".
- Garden styles are locked and open with the garden level, no coins (Sisi, 25 Dec 2026): `lv` in `GSTYLES` (`10-style.js`): one every second level ("sollte etwas besonderes sein"): 2 Fairy Garden, 4 Tropical, 6 Winter, 8 Chinese Courtyard, 10 Safari, 12 Dark Academia, 14 2084; Classic is everyone's. What someone already has in `own` stays theirs at any level; using one puts it there (`gsUse`).
  Two cards, Sisi's pick ("die kombi", 25 Dec 2026): style card (`#gsM`) = a picture that is a live copy of your garden round the house (`gsPic`), under it a sticker per style (`GS_STK`, `tools/gs_stickers.py`);
  a tap and the garden wears it, a locked one only on your screen (`gsTry`) with its level on the picture. Level card (`lvRewardRows`) = a calm row per level: star, then stickers, style first, own level on green, no words, a tap on a sticker shows its name. A new style needs a `lv` and a sticker. Journeys "garden style", "level rewards".
- Alpaca (`10-alpaca.js`, Sisi 20 Dec 2026: "direktes Reiten ohne Tierkarte"; 23 Dec 2026: "nur auf ihm reiten", no extra card): tap it to ride, holding opens nothing
  (the `alpShowTools` bar is unused); no feeding (Sisi, 24 Dec 2026: "Tier füttern Funktion weg, nur darauf reiten und absteigen"; the trough `ALP_BOWL` is hidden by `ALP_FEED_ON=false`, its code stays; journey "alpaca trough" off); the care card is gone, needs, beds (`ALP_BED_LIST`) and the row
  `gardens/<uid>/x/alp` stay. It grazes in the plant meadow: a friend or sown plant in front of it keeps the tap
  (`alpBehindTap`, both in `gardenDown` and `beginTravelTouch`). Friends pet it once a day (`gardens/<guest>/x/pat-<host>`).
  A new VEG kind needs a heap colour key (o/r/u/y/L/b/g) for the crate. The old care screen: `docs/HISTORY.md`.
  Its bed (Sisi, 25 Dec 2026: "Wo ist das alpaca Bett"): a bought bed stands in the meadow (`ABED`, `abed*`; draggable, finds a free spot itself until moved), Mochi never falls asleep by himself (Sisi, same evening): your tap on it sends him there at a trot for a three-minute nap (also from the farm through the gate, or from his back: you get off), a tap on him asleep wakes him; several: the one tapped in "Mine" stands outside. Two kinds, her picks of four ("complete redesign wie Lama schläft"): a little bed with a quilt and a tent, each in two looks (ids abpil, abcld / abbsk, abroy; `ALP_SLP`, `tools/bed_sprites.py`; empty, behind, front and Mochi himself with his long neck, always looking left). White z's (`slpZs`), a size bigger each, never over each other. No nap button, no card.
- Riding out (`10-ride.js`, André's wish, Sisi 25 Dec 2026: "In den Wald einbauen", all three finds in turn): on Mochi in your own garden the tulip becomes "Ride out" (`#bRide`), straight to the forest. There a tap on yourself gets off (Mochi waits, `rdM`), a tap on it gets on; anywhere else it is home again (`rdWatch`).
  One find per ride, three a day (`rd` in the forest row): Mochi sniffs out a wild plant (`RD_WILD`, `wild:1` in FLORA, stock `s` in the flora row, never sold, sown for free), a fox runs off with coins, a lost duckling rides home and swims on your pond for a day (`d`). Presence `al` 2 = with duckling, `rm` = Mochi waiting. Keep clear of the camp. Tests: `__ride()`, `__rideSet(k)`. Journey "ride out".
- Finding what you bought (Sisi, 25 Dec 2026: "intuitiver"): right after buying the view glides to the thing (`ownShow`, yellow frame `ownMark`), and the catalogue's tab "Mine" (`ownPages`) shows all you own; a tap leads there (garden, cottage, wardrobe) and takes stored things out. A new shop thing in the garden needs a place in `ownBox`. Journey "own things".
- Your animals (`10-pets.js`, pictures `10-pets-art.js` made by `tools/pet_sprites.py`, never edit by hand; Sisi, 25 Dec 2026, André's wish, "all six"): Puppy 400, Cat 350, Hen 500, Bunny 300, Lamb 800, Hedgehog 250, chapter "Animals" in the Garden Catalogue.
  At most two are out (`PET_MAX`, garden stays calm): one more out (`petRoom`), the longest out goes into the Store box; tab "Mine" swaps. The puppy follows you, the cat naps and sits with you, the hedgehog sleeps by day, each keeps to its corner (`PETS.z`, or where you dragged it: coins row `pl`). Tap = hop and heart, hold = drag.
  Presents lie beside them, only for the owner (coins row `pg` = day of the last one): coin 5, 2 berries a day, wool x3 and a free seed every 3 days.
  The hen lays (Sisi, 26 Dec 2026: "Huhn soll Eier legen können"): a straw nest beside her place (`henNest`, moves with her), an egg every 8 hours (VEG 'egg', sells 10), at most 3 wait; the newest she lays before your eyes (`henLay`: walks over, sits, wriggles, clucks), one tap takes all. `pg.hen` counts 8-hour steps, not days. Visitors see an empty nest. Hen, plaited nest and the three eggs (cream, blush, brown) come from `tools/pet_sprites.py` too (`NEST_ART`; Sisi, same evening: "Visuell schöner"). New animals: round, one dark outline, shaded (she rejected rectangle animals). Journey "animals".
- Tractor (`10-car.js`, Sisi 24 Dec 2026, drawn after her pictures pixel for pixel; "I can ride it"; two looks, `TRAC_KIND`: 0 the red one with a cab in Garden 72 colours, 1 (live) the open one after her third picture ("Traktor sollte eher so aussehen": crimson, daisy, brown seat, cream hubs; her colours with palette:off, wheels from `tracWheel2`), you see the driver): everyone's farm has one right of the path (`TRAC`), free. Tap: you walk over and climb into the cab, tap where to go or keys, tap it or space to get out. It moves like walking (13-loop, `gGo` paths; stops at water) and stays parked where you get out (offset `bg.tractor`, `BIG_FIX`); a visitor's ride ends with it back on its spot. `drive.tr`, presence `cr` 33/34. Journey "tractor". A fifth smaller since the evening of 24 Dec 2026 ("bisschen zu groß"), another eighth that night ("10–15% smaller"), 42 x 28 and a warm red since 26 Dec 2026 ("etwas kleiner", "niceres rot", her pick over yellow; tools in `FLD_COL` share it); the flower and driver keep their size, the black outline stays. Plain on purpose (Sisi, same evening: "etwas schlichter"): big calm areas; both hands on the wheel (`wheel`/`bob` in `drawAvatar`), the driver rocks a pixel while it rolls. No trailer, no passengers (she didn't pick them). Driving into Mochi (`alpGag`/`alpBump`, tractor and sports car, Sisi 24 Dec 2026: "Gag"): you bounce back, it hops, spits a green blob on your face and trots off; the other styles' animals give you stars instead. Mochi is always solid for tractor and car (`alpSolid`, `ALP_DEEP`; Sisi, same evening), also asleep, right after the gag or ridden by a friend; it doesn't walk into you either. Journey "tractor mochi". Nothing solid may be under any part of tractor or car (`rigHits`, Sisi 24 Dec 2026, "auf den Springbrunnen fahren"): big things by their `BIG_FOOT` box, the rest from `solidAt`; only hedge and picture edge count for the middle alone, so it fits the gate. `blocked` = `solidAt` (your feet) plus that. Anything new that stands in the garden belongs into `solidAt` (journey "tractor").
- Tractor tools (`10-field.js`, 25 Dec 2026, André's wish, Sisi picked all three): no tool menu; from the seat a tap on a bed hangs on what fits: ripe = harvester, empty = seeder (seed card first, as many as the coins are enough for), next lot = plough (price card first, paid at the end). One drive (`drive.job`) does the tapped bed and the one beside it (`fldRow`), in over the path between them, then in the furrow between the plant rows, never over a plant; the last tap meanwhile waits (`fldHold`). Tools free, prices as by hand, still six beds. Friends see it (presence `tl`), visitors only drive. The tractor may roll 15 px over a bed's rim (`vgRim`), else it can't get between the beds on a phone. Journey "tractor tools".
- Trees on the farm are things (`treeAdd`, `TREES` in `10-veg.js`, Sisi 24 Dec 2026: nothing stands on a tree's crown, "gilt auch für andere Sachen z.B. Avatar"): drawn again in depth order (`treeItems`), trunk and bush block everyone (`farmTreeBlocked`), a tap on a crown leads in front of the tree (`treeFront`), moved things slide off crowns, beds and the house (`treeOver`, `arrClear`). Paint any new tree through `treeAdd`. Saved spots stay as they are until moved.
- Hangman (`04-hang.js` rules and buttons, `04-hang-art.js` picture; Sisi 25 Dec 2026: whole screen, "more fun"): a big flower with a face; each wrong letter takes a petal and lets the sun sink (day, gold, dusk, night = asleep). Words in a row (`n`, `p` in the round): solved = 2 petals back, without a mistake all; one small flower in the meadow per word; four right in a row = a bee that brings a letter. Best row is an arcade record (`hang`), 5 coins a word as before. Own window, not the arcade card. Journey "hangman".
- Doodle Guess (`04-draw.js`, pictures and guessing in `04-doodles.js`, Sisi 25 Dec 2026: whole screen, more fun): easel in a meadow, places from `dLay()`, CSS only under `#drawM`/`.dg*`. Alone six turns with a town resident: they draw (`DOODLES`, pencil strokes on 36 x 36, a new word = one line there) and you lay letter tiles, or you draw and they guess (`ddLooks`: outline, lines, colours; on the device, no AI). Party games publish copies (`pgCopy`), a round changed in place is not sent. Journeys "doodle guess", "doodle friends".
- Quiz Show (`04-quiz.js` rules and buttons, `04-quiz-art.js` stage; Sisi 25 Dec 2026: whole screen): red curtain, rays in the topic's colour (`QS_RAY`), the duck as host, a desk with points and lamp per player, the town as audience. Twelve lamps = seconds left; "+148"/"Wrong" stands where the lamps were, so the answers never move. One game pixel = CSS `--q`. Keys 1 2 3 / A B C. Journey "quiz show".
- Honey Maze (`10-hive.js`, Sisi 16 Dec 2026, our own bee maze instead of a brand game; whole screen (`full:true`) and "more fun" since 25 Dec 2026): every garden is a new mirrored maze that fits the screen (`hvGrow`, `hvPaint`, no dead ends),
  five looks (`HV_LOOK`); gathered pollen makes the hedge bloom; the four big flowers = nectar (wasps dizzy, catch them 10/20/30); one lost little bee per garden follows you and takes a sting instead of a heart; a honey jar halfway; 2 to 4 wasps. Round a bend the bee flies on by itself, at a fork it waits. Steering (Sisi, 25 Dec 2026: "noch holprig"): a turn counts up to `HV_LATE` px after a corner and from `HV_EARLY` before, the picture eases over (`ease`), one finger can swipe on without lifting (`move`), held keys count at every corner (`hvHeld`); moving things stand on fine pixels (`fine`, `snap`). No words but "Garden 2" and "In bloom!". Tests: `__hive()`, `__hiveDo(k)`. Journey "honey maze".
- Bee Flight (`10-bee.js`, Sisi 25 Dec 2026: "I want this to stretch the whole screen"): the whole screen is the game. A cabinet game with `full:true` (`arcFit`, `#arcM.full`) gets the
  screen with one canvas pixel per game pixel and `size(W,H,sat)`, words and card are DOM on top; the other cabinets keep their window. A passed flower opens (+1); ten honey drops fill the jar = honey rush (5 s, a honey bubble round the bee, nothing stops it; bubble = safe, no bubble = every touch ends the round, never a hidden grace time; it ends only with free air ahead; flowers burst, +2 each; Sisi: "should be more fun to play"); flowers sway from the 6th, wasps (`wasps`) from the 12th; every ten flowers the time of day changes (`BEE_SKIES`). First gaps wide, then tighter. Journey "bee flight".
  For two (`10-bee2.js`, Sisi 25 Dec 2026: "auch zu zweit ... (oder alleine)"): button "With a friend" (waits, presence `bf`, asks online friends with invite place `arc:bee`) or "Join <name>"; over `window.__co` like Sun & Rain. One seed = same flowers
  on both screens (course only through `BEE.rnd()`), guest follows the host's clock (`pull`), you yellow in front, friend pink `BD_BACK` px behind. Points add up, one jar; a touch = soap bubble, free after `BD_FREE` flowers or the rush, both caught = over. Record `beeduo`. Not on CrazyGames. Journey "bee two".
- Rain Catch (`10-rain.js`, Sisi 25 Dec 2026: "same for rain catch", whole screen and more fun): opened by a tap on the bucket by the pond (`goBucket`, `10-fish.js`; a drop falls in now and then), not in the arcade any more (Sisi, same night: "aus Arcade dann raus").
  Your fish moved from the bucket to the grill: its one window "Your catch" (`openAquarium`) shows the tank and all kinds, a tap on a fish grills it. `full:true` like Bee Flight, whose art helpers (`beeArt`, `beeDisc`, `beeCv`) it uses. Your own avatar carries a
  glass pail (drag, mouse or arrows). Drops fall in figures (`figure`), always reachable; 8 in a row x2, 16 x3; a full pail (12 drops, later more: `need`) = sun, rainbow, six seconds of drops that count double and can't be missed, a quarter of the meadow blooms, a heart back. A missed blue drop or hail costs a heart. Journey "rain catch".
- Office Crush (`10-crush.js`, Sisi 25 Dec 2026: whole screen, "more fun to play"): also `full:true`; upright the boss sits above you, on a wide screen beside you (`size`). Hold to kiss, let go before
  someone looks. A week, `CR_DAY` s a day, each adds one thing: boss, intern, cat (never tells, counts double) and fakes, power cut with torch, the boss's rounds; then faster weeks. Three hearts, love meter on the desk, full = Love Rush. Words over the scene `say()` (`.crsay`). Journey "office crush".
- Claw machine (`10-claw.js`, Sisi 25 Dec 2026: "auch auf ganzen display stretchen"): `full:true` like Bee Flight; you stand at the glass of the machine from the hall (pink and yellow awning, lilac wall, pink counter with the buttons). Your collection stands on the shelf (soft shapes = not won yet), no list. The heap (`heap`) is round things that push each other and rest (`awake`); lamps on the rail = seconds left; the dotted line turns gold right above a plush. Odds and price (5) as before. Won = card, missed = only the button (`data-st=miss`). Journey "claw machine".
- Sun & Rain (`10-coop.js`, Sisi 25 Dec 2026: "stretch the whole screen", "more fun to play"): the whole screen, own overlay `#coM` in Bee Flight's look (skies from `beeWorld`). `coFit`/`coV`: a phone held upright shows about 130 px and follows you, everything else the whole level; `coWorld` paints the ground once per level and size.
  A fall costs a second, gems stay (`coBack`). Every gem grows the rainbow (`coBowDraw`), grass blooms where both walked, a jump on the other one's head (`CO_HEAD`) or a mushroom ('b', `CO_SHROOM`) throws you up. Three stars: done, all gems, the rainbow star. A level keeps its number for good (records, online partners), the order is `CO_ORD`. Any new or changed level must be proven solvable with the game's own physics. Journeys "sun and rain", "sun and rain two" (`__coop`, `__coopPut`).
- Arcade (`03-arcroom.js`, a little fair at sunset, Sisi's pick 25 Dec 2026): all games at a glance, three columns (`AR_ORD`), the middle one lower (`AR_DOWN`, Sisi's pick "Versetzt"; no stripes, no lights over every row), each right in the grass of a light meadow with a few flowers at its foot (Sisi's pick "Blumen", no sand, no patches), each machine a little sculpture after her own picture (sheet in `03-arcart.js`, her colours, not Garden 72; `arCut` gives them their dark glass and one outline), its name small under it (`.arnames`). You arrive on top (bench, popcorn, EXIT signpost, photo booth; no sofa, no plant: Sisi), the games go on below. Nobody walks to a game (Sisi: "avatar has to walk for so long"): a tap hops you there (`aGo`, a third of a second) and it opens; swipe or mouse wheel looks around (`arLook`). New game: key in `AR_ORD` plus a picture in `AR_ART`; a full grid grows a row (`ARH`), two in the last row stand left and right. Sky, tent and meadow are painted once (`arBack`), the wheel turns (`arWheel`). A name hides while someone stands on it. She keeps the different machines (one plain shape for all was turned down).
- No order board (Sisi, 14 Dec 2026: "komplett raus"): `10-orders.js` is gone, an old `o` field in veg rows is dropped
  on load. Don't bring daily orders back without Sisi.
- Moving bought things (`10-coins.js`, Sisi 13 Dec 2026): "+ Add" -> "Move things" (bar at the top, `arrTap` before anything
  in `gardenDown`). Small decorations move (`DECO_MOVE`, positions in the coins row `pl`), every garden item can be put away
  (`off`); `hereOwns`/`hereCount` count only what is out. In your own garden a tap straight on one of them
  picks it up too (`arrQuickTap`, before `whimTap`; a friend standing there wins); the next tap sets it down and ends. Own garden only. Not the bench: a tap sits you down in any garden, two side by side (`benchTap`, seats 2-4 of the campfire in `10-toys.js`, presence `cf`; André, 26 Dec 2026), it moves only by dragging. Journey "bench". Drag and drop (Sisi, 14 Dec 2026): press on one and drag (`decoDrag`, started in `beginTravelTouch`), it keeps where you grabbed it and lands where you let go.
  Everything is draggable (Sisi, 15 Dec 2026): cottage furniture (`hfDrag`, see "The room in the cottage") and the big garden things (`bigDrag`, offsets `bg`, `bigApply()` each frame moves DECO_AT/FIRE/HAM/...). A dashed footprint shows where it lands (green) or can't (red, it slides to the nearest free spot). Dragging a bought thing shows the Store box at the bottom (`binShow`): drop in = put away. Vegetable beds (Sisi, 15 Dec 2026): hold a built bed ~0.9 s (`VB_BED`, longer than other things since 25 Dec 2026: a finger resting before a plot swipe moved the bed), then drag (a swipe still scrolls); offsets `vb`, `vbApply()`/`vbTick()` move VBEDS and VPLOTS in place; the next lot steps aside (`vbLotAside`). The garden's own things (`BIG_FIX`: seesaw, pool, slide, mailbox, compost, level decorations, crate, berry bush, catalogue stand, grill, bucket) move the same way after a hold, never into the Store box, never onto the hedge or the jetty path; the washing line too (`BIG_FIX.line`, both lines and basket, Sisi 16 Dec 2026), and it is the one garden's own thing that goes into the Store box (Sisi, 19 Dec 2026: `off.line`, `lineOff()` hides it, the to-dos stay; "Put back" brings it to its usual spot); fountain and pond stay. Journeys "cottage drag", "big drag", "bed drag", "fixed drag".
  Put away: the thing's shop sticker flies into "+ Add" (`storeFly`); "+ Add" and the bar show "Stored" stickers (`storedTiles`), tap one to take it out.
  Sounds `Sfx.lift/drop/stow`, haptics `buzz('drop')`. Bar styled like the "+ Add" card. Journey "move things".
- Wild patches (`10-lawn.js`): OFF since 16 Dec 2026 (`LAWN_ON=false`, Sisi: no random flowers; journeys "lawn" commented out). Was: while you're away up to 8 patches come up (tall grass, thistle, dandelion), tap to pull;
  sometimes a coin, a clover (5 coins) or a free seed (`fs`). Positions from a seeded random of your last visit, so
  visitors see the same. Row `gardens/<uid>/x/lawn`. No mower.
- Shovel (`10-paths.js` ground and brush, `10-dig.js` digging and life; Sisi 25 Dec 2026, a friend's wish "minecraft light"; she took all four grounds): bought once (150, SHOP `shov`), stands beside the mailbox (`SHOV`, draggable, storable; picture `SHOV_PX`: round red grip, steel blade, stuck in a little heap of earth). A tap opens one sheet of paper at the bottom (`#pthPal`: Path, Flowers, Water, Wood, Grass = back to lawn, Move = move the view, two fingers do it any time), Undo and Done right above it, near the thumb.
  Since 26 Dec 2026 (Sisi: "die Form ist weird", "zu schnell"): the finger marks (paler grass, saved at once), you walk along and dig it scoop by scoop (`dgQ`, `DG_RATE`, earth first; Undo and Done finish at once, `dgFlush`). Water and flowers have a soft outline (`grSoft`), paths and boards keep straight steps.
  Same day (Sisi: "zum bisherigen Stil des Gartens passen", "nicht zu schnell aus Versehen zeichnen"): water has the garden pond's colours, bank, reeds and lily pads (each style its own), boards are the jetty's planks, flowers are big hand-drawn blossoms standing right in the lawn, three to a tile, pink tulips and white daisies in groups, no purple (`grFlowers`, `GR_FLW`; Sisi turned down beds of tiny dots, a wild meadow, bushes and tulip rows); it opens on Move, a finger must rest `PTH_REST` ms before it draws (paler grass round it), a swipe only moves the view, a tap draws nothing (a mouse draws at once), digging starts when the finger lifts, and holding a path no longer opens it once you own the shovel. A ring of water or flowers that (nearly) closes fills up (`dgRing`, its own Undo step). A pond big enough gets ducks and lily pads, flowers butterflies (`dgLife`).
  Not fiddly (Sisi, 26 Dec 2026: "nicht so kleinteilig"): the shovel lays whole tiles of `PTH_BLK` x `PTH_BLK` cells (18 px) on a fixed grid (`pthTile`), one tile per scoop; saved cells stay 6 px, paths without the shovel keep the old brush.
  Only ground: it blocks nothing, lies under everything, nothing planted or bought is touched; you wade through water. One thing per 6 px cell: path stays in `pa`, the others in the coins row `gr` (kind*1000000 + cell, `grAt`, `grDraw`); colours from the style. `gd` = ground not yet on the server, so another device never writes over it (`walMerge`). An empty `pa` counts as never touched. Tests: `__dig()`. Journey "shovel".
- Shop = the catalogue, a picture book (`10-coins.js` book and buying, `10-catart.js` pictures; Sisi, 26 Dec 2026, "Wie Kataloge schöner machen", her pick of three; the paper sticker book before it is in `docs/HISTORY.md`): almost the whole screen, opens from the shop button and the coins (no stand in the garden).
  Four index tabs on top (`CAT_BOOKS`): Garden (cover = a scene with the treehouse, chapters as drawings: Decor, Animals, Pond, Alpaca), Home and Outfit open straight in their room, Mine. The coins stand once, in the bar, lit over the dimmed garden.
  Every page is a scene in which the things stand (`cgPages` packs rows for the screen's size, at most three rows; `CG_ROWS` = who stands beside whom, anything new comes after by itself; `CG_AT` = the place of a chapter), a price on a wooden sign outside, a paper tag indoors, grey = too dear, "Show" = yours, "x2" = how many. No names in the scene: they stand on the card that asks (only "Buy"; tap beside or Escape closes).
  One pixel = 3 CSS px (`CG_U`) in the whole book. Phone one page, computer two; paper corners, swipe, arrow keys. No Potions in the shop. Tests: `__catGo(id)`, journey "catalogue". No text lines in the garden: `vgSay`/`vgSayAt` keep the line in a hidden tag for the tests, never shown (Sisi: "No text at all").
- Magic potions (`10-potion.js`): shop group 'Potions', 2 minutes as giant, strongman, runner, rider or with wings;
  `drawAvatar` with `pk`/`pot`, drawn by `potAvatar`; presence letter `pt`; browser only.
- Chick (`10-chick.js`, Sisi 27 Dec 2026: "wie bei panfu", there a superpower: "Verwandle andere Pandas für kurze Zeit in ein kleines Küken!"): tap a player in the garden, "Chick" throws a flask, they are a small yellow chick for `CHK_MS` (10 s, Sisi, 27 Dec 2026) in every place, name and chat stay.
  It is a potion with the letter `c` (chip with the seconds, presence `pt`) that the one who is hit puts on themselves. Everything that draws your own person in the world takes `meLook()`, not `me().look`: the look then carries `chick` and `drawAvatar` draws the chick, also on seats, Mochi and in the water. No cost, no level; a chick can't be turned again. Journey "chick".
- First round (`12-first.js`): a new gardener (`home.fr1`) sows a free radish (the tip points at a lower-row plot, `frSowPlot`, so crate and bush stay in view), harvests it, brings it to Ida
  (`frDeliver`: a cappuccino and 10 coins); portal: sells it from the crate. One dark tip at a time (`.frtip`).
- iOS app (`app/`, Capacitor 9, Sisi 17 Dec 2026, not in the store yet; `docs/APPSTORE.md`): a shell that opens the live
  site, so pushes reach it; `IOS_APP` in `bridge.js` hides Google/Apple sign-in (rule 4.8), haptics via `buzzCap`. Every
  version has Help -> "Delete account" (agents kind 'delete-me', Apple 5.1.1(v)); `privacy.html` lists the third parties.
  Edge to edge since build 4 (Sisi, 24 Dec 2026: no strips at top and bottom): in the app the page has `html.edge` (tests: `window.__gardenEdge`); the
  picture fills the screen, buttons/texts/cards move in by `--sat`/`--sab` (JS: `SAT`/`SAB`, `01-core.js`). Anything new fixed to
  the top or bottom goes into the `html.edge` list at the end of `style.css`. Never a coloured frame round the game.
  Notifications (`12-push.js`, plugin `GardenPush`, Sisi 27 Dec 2026): the system question once at the first sowing or letter; a local note for the next ripe crop when the app goes to the background; a letter or picture to a friend -> agents kind 'push-letter' -> APNs (secrets `APNS_KEY`, `APNS_KEY_ID`), tokens in `data/users/<uid>/push`. Journey "push notes".
  Game Center (`12-gc.js`, plugin `GameCenter`, same day): arcade bests and garden level to leaderboards, eight achievements (`gcAch`), "Trophies" in the menu; ids in `docs/APPSTORE.md`, a new one must be made in App Store Connect too. Journey "game center".
- Avatar (`08-garden.js`, Sisi 20 Dec 2026): a new avatar must pick "Girl" or "Boy" (`wBody`, `bodyLook`, `look.g`) before "Into the garden"; the pick sets hair and clothes that fit, all changeable after. The first sheet (Sisi, 24 Dec 2026: simpler onboarding, `#creator.crfirst`) shows only Girl/Boy, name and the way in; mirror, tabs and skin wait in the wardrobe. The first round's free radish is sown by the first plot tap (no seed card) and is ripe in 20 s.
- Side view (`drawAvatarSide`, Sisi 25 Dec 2026: "nicht so süß", "noch besser", "wirklich professionell"): turned halfway, so both eyes stay in sight (the same size, each with its white glint: Sisi); face, neckline and arms as from the front, only shifted; round hair, no ink lines inside the body. Draw without an outline in `sidePaint`; `avatarRim` lays one closed line round it all; light from the top left. `frame` 1/2 = step, `hold` = carries something, `kiss` = lips to the front, `noArms` = hug. Any new hair, top or hat must be drawn there too.
- Login (`src/bridge.js`): one email field, "Email me a code" (Supabase OTP), Google/Apple when on. No passwords. The code
  step: Sisi's own envelope (her drawing, every pixel kept, recoloured onto Garden 72; a 33 x 24 pixel map in `envDraw`,
  3 CSS px per pixel), "You've got mail!", "I sent a login code to". The code length is `CODE_LEN` in `bridge.js` (6) and
  must equal Supabase, Authentication, Email, "Email OTP Length" (6 to 10; 6 is the shortest): change both together. One
  box per digit (3 + 3), the code goes in as soon as it is complete. Every message on the login card is short standalone
  phrases, one per line, never wrapped (`gSay(...lines)`; `fitLines` shrinks a whole pixel only if needed, 320 px fits):
  "New code sent!" / "Use the latest code.", "Check your spam folder." / "Resend code in 58s", footer "Change email".
  The email's link (Sisi, 27 Dec 2026: in the app it opened the browser): the Supabase templates point at `https://garden.sisi-liu.de/?token_hash={{ .TokenHash }}&type=email` (`signup` in "Confirm sign up"); `bridge.js` signs in from it and cleans the address; the iOS app (1.0.2 on) opens such links itself (Universal Link: `.well-known/apple-app-site-association`, only links with `token_hash`; `GardenBridgeViewController.open`). Journey "login link".
- Saving: Supabase docs, `gardens/<uid>/...` public-readable, `data/users/<uid>/...` private; row level security allows
  writes to your own rows only. Only the publishable key lives in `config.js`.
- Third parties from the browser: Supabase, Open Library (book titles and authors only), Open-Meteo (Munich weather).
  Sentry (EU, `src/monitor.js`, Sisi 14 Dec 2026): errors only, nothing personal (scrubbed before sending), off on
  localhost; SDK self-hosted as `sentry.min.js` (rebuild with `tools/sentry_bundle.sh`); stack frames point at
  `src/game/<file>` and `src/bridge.js` (line map from `build.py`).
  Fonts come from `fonts/` on the game's own site.
- From `functions/agents`: Anthropic or Gemini (quiz, quiz topics and book texts go to free Gemini first, Anthropic only
  if it fails; Ida and the office agents get personal game data and go to Anthropic only); ipapi.is (EU): the player's IP
  once a week for the city; only city, region, country stored in `data/users/<OWNER>/geo/<uid>` (keeper only), never the
  IP. ElevenLabs (only with `ELEVENLABS_API_KEY`): a signed-in player's chat line and Ida's answers (`voice:'ida'`,
  `IDA_VOICE`), read aloud on their own screen; limits per player, day and month; Ida's voice is on by default, her
  speaker sticker turns it off. Resend (only with RESEND_API_KEY, NOTIFY_EMAIL, NOTIFY_FROM): one email to the keeper
  when a new player is first seen (name, handle, city, admin link). Reports (kind 'report'): stored in
  `data/users/<OWNER>/reports/...` (keeper only, admin.html) and mailed to the keeper: reporter, reported, reason, chat
  line, note; at most 10 a day per player. Blocks are private: `data/users/<uid>/block`.
- Photo booth (`10-booth.js`): the camera starts only on "Turn on camera" and stops on leaving; with a second person each
  of four small JPEGs goes live over `co:booth` to that person only; nothing stored; the strip is downloaded or handed to
  the phone's share sheet. A native app needs a camera usage text.
- Where friends are (`12-where.js`, Sisi 25 Dec 2026: "Ich will immer sehen wo der andere ist"): one sticker for a friend everywhere, their head on paper (`whHead`). Same place but out of the picture = at the edge with an arrow (`#whEdge`, a tap glides the view there);
  another place = a sign with one word under Friends (`#whBox`, a tap goes there); on the map it stands at the place (`wmFaces`), a friend's own garden gets a name at the bottom, and café/forest lead to the one the friend is in. Mutual friends online only, never blocked, only places in the game, nothing stored (lobby field `w` in `bridge.js`). Journey "friend where".
- Invites: "Invite to <where you are>" on an online friend's page, only over the live lobby (`garden-lobby`, 'inv',
  checked against `INV_PLACE`); a card with Go / Not now (`08-friendbook.js`); mutual friends only, never blocked people,
  nothing stored. Journey "invite".
- Deploying edge functions without the CLI: esbuild `functions/<f>/index.ts` into one line, type it into Edge Functions,
  Code, "Deploy updates". The repo stays the source. `play` keeps "Verify JWT" off.
- `functions/play` (`--no-verify-jwt`): signals without account or id: steps new players reached (per day, web or
  CrazyGames, phone or computer), the vote "What should grow next?", portal ideas (`data/users/<OWNER>/ideas/...`), place
  counts (kind 'pl'). No IP or name. `?stats=1` gives counts to anyone. The CrazyGames build loads its SDK.
- `functions/doodle-title` serves Sisi's site sisi-liu.de, not the game: a doodle (small JPEG) goes to Qwen via
  OpenRouter's free `:free` endpoints, backup Gemini free; never a paid API; at most 2 s; only sisi-liu.de may call it.

## Workflow (every change)
1. `git fetch origin main:refs/remotes/origin/main` and fast-forward first (another session pushes too).
2. Change `src/`, then `python3 build.py` (~1 s).
3. Tests: `python3 test/serve.py 8766` in the background (restart it after every build: it copies `index.html` when it
   starts). Test as much as the change needs (Sisi, 13 Dec 2026: sessions were slow):
   - a wording, colour or small style change: only the journey that shows it (e.g. `run.py "sign in"`, ~10 s; names in `JOURNEYS` at the end of `journeys.py`), or none if no
     journey touches it; collect such changes and run `--quick` once for the batch;
   - a feature or anything in shared code: `python3 test/blind/run.py --quick` (~1.5 min, core journeys plus those
     touched since origin/main, `TOUCHES` in `run.py`; add new files there). It must print `ALL PASS`. After a feature,
     the full suite (`run.py`, ~10 min) in the background; fix forward at once.
   A failed journey runs once more by itself; only a second failure counts. 3 workers. Screenshots only where they decide
   something.
4. Commit `src/`, `index.html`, `version.txt` AND `parts/` together (without `version.txt` the live page asks to update forever, without `parts/` every start waits 8 s and shows old code). After a merge of main always build again.
5. Commit messages in German, describing what changed for the player.

## Design rules (from Sisi, keep them)
- NO NEW PLACES (10 Dec 2026): first finish the garden, the café and the forest. No new room, island, scene or area, and
  no big feature in a side place (arcade, booth, treehouse, kitchen, islands, group gardens) until Sisi lifts this; side
  places only get fixes. What hardly anyone uses moves behind the map or out, decided by Sisi from the place counts.
  Direction: the loop in "Sisi's Garden: der Kreislauf" (grow and gather, bring to café and residents, relationships).
- All game text in English (UI, quiz, thought experiments, AI prompts). Commit messages German.
- The two bars (`12-bars.js`, block "the two bars" in `style.css`, Sisi 25 Dec 2026, chosen from before/after pictures): on top what you have, at the bottom what you do, same on phone and computer.
  `#barT` left: level star with its bar and the coins, each on a small paper sign with stepped corners. Right (`.hud.r`): Friends with a small green sign = how many online (`#live`, tap = friend book), Add (Like on a visit, a paint roller in your own room), menu `#bMenu` (three bars; a gear read as a flower) with Music and Help (`#barM`); music off = a small grey note on the menu button (`menuMute`).
  `#barB`: four places of the same size (`--barz`, `hstSize()`): chat, shop, the place's own thing (`#barS`: tulip in your garden, basket in the forest, Home on a visit, else empty), map. No boxes behind the buttons. New things for a place go into `#barS`, not into a longer row.
  Typing on a phone (`12-chatview.js`, Sisi 25 Dec 2026: "when I type I don't see my character"): while the keyboard is up the chat window rests, only the line stays above the keys, words stand in the bubbles over the heads, the picture slides (`chatShift`, CSS `translate`) so you and a friend near you are in the free part; a line from someone out of sight is one small paper (`chatFar`). Anything placed over the canvas by JS adds `chatShift`. Keyboard gone = the window is back; a tap on the picture closes the chat. Journey "chat typing".
  Forest basket (`#bBag`, `03-forest.js`): a tap shows all in a bubble (`#wdBag`); picking up, hunting or throwing shows only what changed for 2 s.
  Buttons are drawn pixel stickers (`HUD_ART` in `12-polish.js`, `.hst`; tests find them by aria-label). Up to 1100 px the chat line opens only from the bubble and then takes the bottom row. The map button is Sisi's own picture (24 Dec 2026: a board with a pin, 36 x 32, her colours kept; don't redraw it). Add is hidden in the forest.
- One palette, Garden 72 (`docs/LOOK.md`, `tools/garden-palette.json`): `build.py` moves every colour in code, CSS and
  page to its palette colour; new art picks palette colours. A new colour only with Sisi's OK. A line marked
  `/*palette:off*/` in `bridge.js` keeps its colours (build and palette test skip it).
- Help (a plain blue ? with a round dot in the menu, no star, no wand, Sisi) is the card "Make a wish" (`08-ideas.js`, Sisi 24 Dec 2026): Sisi's own picture on our pixel grid (her colours, `tools/wish_sky.py`; don't redraw it; only the wand is our own small one with the dot mouth, Sisi's pick 25 Dec 2026, no bow, no smile); the whole card is that night (25 Dec 2026, "nicht so seelenlos"): drawn title in the sky (`WISH_ABC`), the path leads to a sheet of paper you write on, gold button, small print on the meadow; a sent wish makes the wand do one gentle flick (`WISH_MOVE`, `wishSwing`; never a hard swing, Sisi) and floats off its tip, your own wishes golden stars; no how-to pictures, no
  letter sticker, no import, no links or hints. A wish goes privately to Sisi (`__wish`, agents kind 'report', why 'keeper'); only she reads them, on `admin.html` (button "Wishes", owner only). No shared list, no vote in the game. Keep for Apple: Blocked list, Sign out, Delete account.
- Sticker style everywhere (Sisi, 14 Dec 2026): an action or thing is a drawn sticker (`hudSticker`, ink outline) with one
  word under it, no boxes, no explaining sentences, no Cancel (× or a tap beside closes). Always check it looks aesthetic.
- Pixel-art style for all game UI (Pixelify Sans, ink #2a2430, paper #fffdf7, hard shadows). Not boxy (Sisi, 15 Dec 2026):
  views, buttons and tiles have stepped pixel corners from the "soft frames" block at the end of `src/style.css`
  (`--sf-big`/`--sf-small` + clip-paths, made by `tools/soft_frame.py`); no smooth border-radius, no "Close"/"Cancel" lines (the × closes).
  Exception shown like a photo: book covers (Open Library).
- Phone and desktop equally. Tap on phone, keyboard on desktop.
- Garden interactions stay subtle: no button boxes, no popups, no banners or toasts in the garden.
- Minimalist. Never the "numbered columns with hairlines" layout. No "·" separators in UI text. Fountain stays centred.
  No fog in the weather.
- The sentence „Nichts wächst hier, weil man daran zieht. Es wächst, weil man regelmäßig gießt." stays as is.
- Visitors are read-only everywhere. Exceptions: signed-in guests may grill the host's fish (they write only
  `gardens/<guest>/x/fg-<host>`); signed-in friends pin one note on the host's pinboard (only `gardens/<guest>/x/pin-<host>`,
  public; only the host's friends show, never blocked people; the host hides via `gardens/<host>/x/pinhide` or reports); signed-in friends pet the alpaca once a day (`gardens/<guest>/x/pat-<host>`).
  Friends do more (Sisi, 14 Dec 2026, "viel mit Freunden interagieren"): a signed-in friend waters each thirsty plant of the
  host once a day (only `gardens/<guest>/x/fw-<host>`; the host's game folds it in, `fwFold`, flora row `g`; both +2 coins).
  Tapping a friend opens a sticker card (Hug, Kiss, Push, Splash, Chick, Ride, Swing; `ACT_ART` in 10-play.js; no Wave: Sisi, 25 Dec 2026). Journey "friend water".
  Hug and kiss are two different pictures (`10-love.js`, Sisi 25 Dec 2026): hug = arms round each other, one big beating heart; kiss = a peck on the cheek, the kissed one blushes and hops, many little hearts. Every look works (side view with `noArms`/`kiss`, `sideHugArm`); riding, swimming, on the swing or under a potion only the hearts show. Journey "hug and kiss".
  Duel = rock, paper, scissors (`10-duel.js`, Sisi 26 Dec 2026, "wie bei Panfu"; laid out after her two screenshots of the original, 27 Dec 2026, own art): sticker beside Hug and Kiss for everyone in the garden. A bubble over the asker's head, a low paper at the bottom asks (`#duM`, Play or ×), then a card for both (`#duW`, one canvas of `DW` x `DH` game pixels, `duDraw`):
  prize, names with VS, time bar (12 s, then any hand), your three hands left, the other one's behind ? on the right, two pictures with arms (skin and sleeve of the look, `duBig`): green frame = has chosen or won, red = lost, trophy; three points win. 15 coins for the winner, at most 3 paid wins a day (`garden-duel-<uid>`).
  Presence `du`: a hand is only sent once both have chosen ("der andere kann nicht sehen was man ausgewählt hat"). Others in the garden see the hands in a bubble. Tests: `__duel()`, `__duelAsk()`, `__duelPeer()`. Journey "duel".
  A friend's mailbox offers only "Letter" and "Picture" (Sisi, 25 Dec 2026: no crate gifts, no vouchers to send). Ones sent before still
  arrive and open (`10-gift.js`, `ltrCoupon`): a gift's parcel peeks out at home, a tap puts it in the crate (veg row `gs`). Journey "friend gift".
  Mailbox look (`10-mail.js`, Sisi 26 Dec 2026, her yes to the picture): your own mailbox opens as the big mailbox itself (colours of the garden's style, flag up = unread), no card, no list, no "All letters": envelopes lying on each other, newest on top, the sender's face as a stamp, a red heart seal = new.
  A tap on a new one breaks the seal and the letter slides out (`mbFly`, 2 s, a tap skips it, not with reduced motion); a read one opens at once. The letter = one lined sheet with a tulip, Reply and Love (allowed in your own mailbox again since that day), Report behind three dots. × leads back into the mailbox, a tap beside closes.
  Love = one heart per letter, kept beside your own letters (`h` in `gardens/<you>/x/ltr-<friend>`), arrives as "<name> loves your letter"; no coins, no hearts points. One art pixel = `mbQ` CSS px everywhere there.
  Mailbox (`10-zoo.js`, Sisi 15 Dec 2026 "zu viele Briefe, eher von Freunden"): no animal-visit or weekly letters any more
  (visits are still counted in the row `zoo`, shown nowhere); no animal album and no tabs (Sisi, 24 Dec 2026: "Das weg"), a stranger's mailbox does nothing; letters are the welcome letter plus friends' gifts and waterings (`mailFriendL`, one watering note
  per friend and day; what you opened is `rd` in the row `zoo`, so it stays read on every device). Unread post: a small envelope floats over the mailbox until it is read (`mailboxNews`, Sisi 25 Dec 2026: "subtly"). Old v/w letters stay stored, hidden.
  Letters to friends (`10-letter.js`, Sisi 15 Dec 2026): written at a friend's mailbox ("Letter", "Picture")
  or as Reply in a letter you got; no Write in your own mailbox or the friend book; only `gardens/<guest>/x/ltr-<host>` (last 5, 200 chars, 3 a day per friend, public like the
  pinboard), the host's mailbox shows them (`ltrAll`), Report inside. Hearts +2. Journey "friend letter".
  Letters are written in royal-blue fountain-pen ink (Sisi, 16 Dec 2026, "auf Lamy zurückgreifen": font `Ink` = Homemade
  Apple in `fonts/`, colour #1f3fa8, lined paper; the Write tile is a fountain pen; never a brand name or logo in the game).
  Same row, same 3 a day: "Draw"/"Picture" with coloured pencils, NOT pixel art (Sisi, 16 Dec 2026, "auf Faber-Castell", "nicht
  im Pixel-Stil"; the one exception to the pixel rule): a 480 x 480 sheet, 12 pencils `SK_PAL` + rubber + Undo, grainy
  seeded strokes stored as entry `d` (`skCode`, max 12000 chars), shown smooth (`.ltrsk`); old 24 x 24 pictures (`p`)
  still show. The pencil stickers and tiles stay pixel art. Old "Voucher"s for real life
  (Sisi: "real life Erlebnis"; Coffee, Walk, Picnic, Movie, Cook, Ice cream + a note, entry `g`/`t`; no new ones) still open;
  the friend taps "Yes!" (entry `y` in their row to you), you get "<name> said yes!".
  Post robin (`10-postbird.js`, Sisi 25 Dec 2026, a nudge "not too aggressive", her pick of five): 10 s after you meet a friend (in
  their garden, or they in yours) a robin with an envelope lands beside you, waits 45 s, flies off; no words, no sound. A tap shows
  "Letter" and "Picture" for that friend, the one way to write from your own garden. At most once in 3 hours per friend (on the
  device), never when you wrote to them today. Tests: `__postBird`. Journey "post robin".
  "Ask for a letter" on a friend's page (Sisi, 25 Dec 2026: "nudge André to write me letters") sends that robin into their own garden, with your face in a bubble, also when you are away:
  once a day per friend (only `gardens/<you>/x/nud-<friend>`), it comes back every 3 hours until they wrote, at most 3 days. No email, no push. Visiting them you see their robin when it is about you (presence `rb`, `pbGuest`), only the owner can tap it. Journey "ask letter".
  Friendship hearts (`10-hearts.js`, own row `gardens/<uid>/x/hearts`): water 1, gift 3, pet 1, hug/kiss 1 point, max 6 a
  day per friend; both sides add up to 0-5 hearts (6/18/40/80/140), shown on the tap card and the friend's page; a new heart pays
  10 coins per heart. Journey "friend hearts". Dates (Sisi, 16 Dec 2026): a "Date" sticker on the friend card and "♥ Ask on a date" in the friend book send an invite
  (place `g:<garden>:date`); both sit at the café's candle table (seats 7/8), hearts rise, after 60 s +3 points once a day (`dt`). Friends only, not on CrazyGames. Journey "date". No harvesting together (Sisi, 15 Dec 2026).
  Last online (Sisi, 25 Dec 2026): the friend book shows under each mutual friend "online" or when they were last there (`fbStatusDe`, field `seen`, noted every 10 min and on leaving). Journey "friend online".
  Find a player (Sisi, 25 Dec 2026): the field on top of the friend book (`fbFindRender`, `08-friendbook.js`) finds every account by garden name or username (two letters are enough; start of
  the name first, then part of it), shows only avatar, name, @username, never blocked people; tap = their page, "Add" = friend request. It replaced "+ Add friend". Journey "find player".
  Typing in a window on a phone (Sisi, 25 Dec 2026): while the keyboard is up every `.modal` lives in the free part of the screen (`kwTick`, `12-chatview.js`, class `kbWin`); a new window with a text field must be a `.modal`. Journey "window typing".
  Likes and views (`12-likes.js`, Sisi 15 Dec 2026: everyone designs their spaces and gets likes and views): any signed-in
  visitor likes the host's garden or cottage with the heart sticker in the top row (only `gardens/<guest>/x/like-<host>`,
  g/h) and counts as one view a day (`view-<host>`); the host's game adds them up (blocked people left out) into its
  public row `isl`. No coins for likes. Journey "likes".
- The islands map (every garden as an island, "My island" with name and flag) is OUT (Sisi, 26 Dec 2026: "raus pls"), code in git. The green online sign opens the friend book like the Friends sticker;
  visits start there or on the world map. The row `isl` stays (name, flag, likes, views), names and flags picked before are kept.
- Text boxes: left-aligned, paragraphs via `\n\n`, a trailing instruction on its own small line. `gxSay` pages text at
  about 150 characters; timers wait until everything is read. Short paragraphs anyway.
- Every thought experiment ends with `gxSayEnd(key, text)` ("Quintessence" and "Context" cards); a new one needs `GX_ESS`.
- Squash and stretch: `sqHit(key,a)` + `sqDraw(key,ax,ay,w,h,fn)` (`12-juice.js`), pixel-true, under half a second. Taps
  while busy (slide, fling, liana) are buffered (`tapBuf`, `gardenDown`).
- Light and fading from palette colours: no see-through glows. Lights call `nightLight(x,y,r)` (garden) or are pools in
  the maps in `wdLightMaps` (forest, the one place light multiplies over the picture); fades use `RD`/`rdOn` or colour steps. Shadows and the night tint still use alpha.
- Texture filtering: pixel art nearest, photos linear. `drawImage`/`createPattern` forced nearest in `01-core.js` unless
  the context has `__photo=true`; every `canvas` is `pixelated` in CSS; `.photo`/`img.photo` stay smooth.
- No smoothing or upscaling filters on the game picture; whole-number pixel scaling everywhere.
- Text stays sharp: no `translate(-50%)` centring on text boxes, whole-pixel positions and line heights. No cut-off text.
- One-line game code: `//` comments swallow the rest of the line, use `/* */`.
- No 1:1 copies of other people's work and no known characters.

## Privacy and security (hard rules)
- Never commit SQL setup files (`*.sql` is gitignored): they contain personal data.
- No personal addresses, emails or phone numbers anywhere in the game or this repo.
- Never put passwords, API keys or tokens in code or chat. Secrets are set by Sisi in Supabase.
- User text goes into the DOM with `textContent` or `esc()`, never raw `innerHTML`.
- Don't send user data to a new external service without asking Sisi first.
- Permanent deletions of data need Sisi's explicit OK.
