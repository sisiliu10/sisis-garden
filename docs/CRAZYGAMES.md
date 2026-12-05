# Sisi's Garden on CrazyGames

Sisi asked for it on 5 Dec 2026 (tips from a developer who launched there: launch on CrazyGames, track where players
quit, let players pick the next update, rewarded and midgame ads).

## How the portal version differs
- Built by `python3 build.py` next to the web version: `dist/crazygames/` and `dist/crazygames.zip` (about 0.6 MB, the
  file that gets uploaded). `dist/` is not committed; every upload is a fresh build.
- No login. `src/solo.js` stands in for Supabase: the garden lives in one saved object, in the CrazyGames Data module
  (a player signed in to CrazyGames keeps it on every device, a guest in that browser). CrazyGames forbids other
  logins, so email, Google and Apple sign-in are gone here.
- You play alone: no Friends, chat, visitors, who-is-here, writing to the keeper, Café Moss (Ida needs the AI server
  and an account), no own quiz topics. Everything else is there: garden, cottage, kitchen, treehouse, forest, arcade,
  island, fishing, shop, wardrobe, photo booth (camera only if the player allows it, nothing leaves the device).
- The avatar starts with the player's CrazyGames name (or a garden name for guests), so one tap leads into the game.
- Fonts are bundled (`fonts/`), no Google Fonts, no update check, no home-screen app.
- Portal signals (`window.__plat`): loading done, play start and stop (any panel is a break), the portal's mute
  setting, a happy moment hook.
- Ads (only through the CrazyGames SDK, `window.GARDEN_ADS`, now **false**): CrazyGames switches ads off during the
  basic launch anyway. Once the game is invited to the full launch, set `GARDEN_ADS=true` in `build.py` and upload a new
  build. Then: a short midgame ad may come when the player taps "Again" after an arcade round or a quiz (the SDK allows
  at most one every 3 minutes), and the shop offers "Free coins for a short video" (+25, at most every 10 minutes and 6
  times a day, video icon, the coins only after the video finished). Sound is off while an ad plays.

## Players' signals (both versions)
- The `play` edge function (deploy with `--no-verify-jwt`): new players' steps per day (opened, made an avatar, walked,
  has a project, watered, cottage, map, a place, fish, coin, 3/10/30 minutes, came back the next day / later / after a
  week), web or CrazyGames, phone or computer. Counts only: no id, no name, no IP stored.
- The vote in the Ideas panel ("What should grow next?", `VOTE` in `src/game/08-ideas.js`). One vote per round.
- Ideas from portal players go to the keeper only (`data/users/<keeper>/ideas/...`), shown on `admin.html`.
- Totals for anyone (the team reads them daily): `https://alwltukayrnnbqjwiidh.supabase.co/functions/v1/play?stats=1`.

## Submitting (Sisi)
1. Deploy the counter once: `supabase functions deploy play --no-verify-jwt`.
2. Create a developer account at developer.crazygames.com (your own login).
3. New game, type HTML5, upload `dist/crazygames.zip`. Try it in their QA tool (it opens the zip on their site).
4. Fill in the listing with the text below and upload the covers and videos from `dist/crazygames-media/`
   (`python3 tools/cg_media.py` renders them from the real game).
5. Orientation: both (landscape and portrait). Submit for the basic launch.

## Listing text
**Title:** Sisi's Garden

**Short description:** A cozy pixel garden where your goals grow into flowers.

**Description:**
Sisi's Garden is a cozy pixel-art garden where your projects grow into plants. Add a project, water it whenever you
work on it, and watch it bloom from a tiny seed into a flower.

Between the watering there is a lot to find: fish at the pond, collect coins for a treehouse, a hammock or a flamingo,
dress up in the wardrobe, swing across the forest stream on a liana, pick berries, play the arcade hall and the quiz,
and sail to Idea Island for little thought experiments. Your garden is saved, so it is waiting for you tomorrow.

**Controls:**
- Computer: click where you want to go, or walk with WASD or the arrow keys. E or Space uses what is next to you.
- Phone and tablet: tap where you want to go, tap things to use them.

**Category and tags (suggestion):** Casual; cozy, pixel art, relaxing, garden, fishing, life simulation, mobile.
