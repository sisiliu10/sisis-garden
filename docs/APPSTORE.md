# Sisi's Garden in the App Store (iOS)

Started 17 Dec 2026 (Sisi: "will App Store app daraus machen"). Not submitted yet.

## How it is built
- `app/` is a Capacitor 9 shell (Swift Package Manager, no CocoaPods). It opens the live game,
  `https://garden.sisi-liu.de/?app=ios` (`app/capacitor.config.json`, `server.url`). So every push to main reaches the app
  too, without a new App Store version. Only changes to `app/` itself (icon, permissions, plugins) need a new upload.
- Bundle id `de.sisiliu.garden`, name "Sisi's Garden", iPhone only (runs on iPad as an iPhone app), portrait, iOS 16+.
- No connection: `app/www/offline.html` (the flower, "Try again").
- Icon and launch picture: Sisi's own Mochi picture (25 Dec 2026), pixel by pixel in `tools/app_icon.py`, which writes the iOS icon, launch picture, web icons and the tab icon (`app/ios/App/App/Assets.xcassets`). 1.0 went to Apple with the old flower; the new icon comes with the next build.
- In the game, `IOS_APP` (`src/bridge.js`): only the email code to sign in (Google and Apple buttons hidden: Google blocks
  sign-in in app web views, and without Google, Apple's rule 4.8 does not ask for Sign in with Apple). Haptics go through the
  Taptic Engine (`buzzCap` in `12-juice.js`, `@capacitor/haptics`).
- Delete account (all versions, Apple 5.1.1(v)): Help, "Delete account", tap again. `functions/agents` kind `delete-me`
  deletes every `docs` row the player owns, the keeper's city row about them, then the login.
- Privacy page: `privacy.html` (garden.sisi-liu.de/privacy.html). Keep it in step with the third parties in CLAUDE.md.
- Permission texts (`Info.plist`): camera (photo booth), microphone and speech recognition (talking to Ida), adding photos
  (saving the booth strip from the share sheet).

## Sisi's steps
1. Deploy `functions/agents` again (Delete account needs it) and check `privacy.html` and the imprint on sisi-liu.de.
2. Apple Developer account: Sisi has one (17 Dec 2026).
3. On a Mac: Xcode from the Mac App Store, Node 24 (nodejs.org). Then in Terminal:
   `git clone https://github.com/sisiliu10/sisis-garden && cd sisis-garden/app && npm install && npx cap open ios`
   (`npm install` also makes the link `ios/App/CapApp-SPM/symlinks/capacitor-ios`; it is not in the repo since 19 Dec 2026,
   because a link pointing into the missing `node_modules` broke the GitHub Pages upload and the live site stood still.)
4. In Xcode: App target, "Signing & Capabilities", Team = your developer account. Run on your iPhone (cable or Wi-Fi) and
   play: sign in with the email code, sow, harvest, café, photo booth, Ida with the mic, Help -> Delete account with a test
   account. Look at the top edge (notch) and the bottom (home bar).
5. appstoreconnect.apple.com: "My Apps", "+", New App: iOS, name "Sisi's Garden", language English, bundle id
   `de.sisiliu.garden`, SKU `sisis-garden`.
6. Xcode: Product, Archive, then "Distribute App", App Store Connect. After ~15 minutes the build shows in TestFlight:
   try it there first.
7. Listing in App Store Connect: text below, privacy URL, screenshots (6.9" iPhone, 1320 x 2868; Claude can make them),
   age rating questionnaire, App Privacy answers (below), review notes with a test account (below). Submit.

## Listing (draft)
- Subtitle: "A cosy pixel garden with friends"
- Description: Grow a little pixel garden that keeps growing while you're away. Sow flowers, plant vegetables and pull them
  up when they're ripe, sell your harvest, fish at the pond, and look after Mochi the alpaca. Walk into the forest, visit
  Café Puck and chat with Ida, who runs it. Visit your friends' gardens, water their plants, leave gifts and letters in their
  mailbox, and meet them live. No ads.
- Keywords: garden,pixel,cozy,farm,friends,alpaca,cafe,plants,relax
- Category: Games, Simulation (second: Casual).
- Support URL: https://garden.sisi-liu.de/privacy.html (or a page on sisi-liu.de). Privacy URL: same page.

## App Privacy answers (App Store Connect)
- Contact info: email address. Linked to the user, used for app functionality. Not tracking.
- User content: other user content (garden, letters, chat lines, messages to Ida). Linked, app functionality.
- Identifiers: user id. Linked, app functionality.
- Location: coarse location (city from the IP, weekly). Linked, app functionality / analytics. Precise location: no.
- Diagnostics: crash data (Sentry). Not linked.
- Tracking: no. Ads: none.

## Review notes (draft)
"Sisi's Garden is a pixel-art garden game. Sign-in is by email code only. Test account: <email that Sisi can read> (we send
the code on request, or use the TestFlight build). Players can report and block others (tap a player, Report / Block); reports
reach the developer by email and are handled within 24 hours. Ida in the café is an AI character (Anthropic Claude), shown as
such in the app. Account deletion: Help, Delete account."

## Review risks and what we did
- 4.2 Minimum functionality / "just a website": it's a full game, not a web page; native haptics, offline screen, no browser
  bars, notifications (since 1.0.2, below).
- 4.8 Sign in with Apple: not needed while the app offers only the email code. If Google sign-in comes to the app, Apple
  sign-in has to come too.
- 5.1.1(v) Account deletion: built (see above).
- 1.2 User-generated content (chat, letters, pinboard, pictures): report, block and the keeper's 24-hour handling exist. Apple
  also wants users to accept terms with "no objectionable content"; the standard Apple EULA covers it, but if review asks,
  add one line on the sign-in card.
- Age rating: chat with other players and an AI character; expect 13+ (questionnaire: "user-generated content" and
  "messaging" yes).
- 3.1.1 In-app purchase: coins are play money only, nothing is sold. Stays that way unless Sisi decides otherwise.
- Not tested in a real iOS web view yet (no Mac in the cloud): the email code itself is plain network calls, so it should
  work; Safari's speech recognition inside apps may not be offered, then the mic button simply stays hidden.

## Notifications (Sisi, 27 Dec 2026: "ja pls enable"; first in 1.0.2, build 7)
- Native: plugin `GardenPush` in `CapacitorView.swift` (no npm package), token from `AppDelegate`, entitlement
  `aps-environment` (Xcode turns it into production on export). The App ID needs the Push Notifications capability.
- Ripe crops: a local note scheduled when the app goes to the background (`12-push.js`), nothing leaves the phone.
- Letters and pictures from friends: `agents` kind 'push-letter' sends through APNs, only for a fresh letter in the writer's
  row, to someone who has the writer in `fr` and hasn't blocked them, once per letter. Tokens: `data/users/<uid>/push`.
- Sisi once: developer.apple.com, Keys, +, "Apple Push Notifications service (APNs)", download the .p8; in Supabase, Edge
  Functions, Secrets: `APNS_KEY` = the file's whole text, `APNS_KEY_ID` = the key's ID. Then redeploy `agents`.
  Without them the app still asks and crop notes work; letters just aren't announced.

## Game Center (Sisi, 27 Dec 2026: "Ja mach das"; first in 1.0.2, build 7)
- Native: plugin `GameCenter` in `CapacitorView.swift`, entitlement `com.apple.developer.game-center`; the App ID needs
  the Game Center capability and the app version Game Center switched on in App Store Connect.
- Web: `12-gc.js`. Sign-in at the start, a new arcade best goes to its board (`arcRecord`), "Trophies" in the menu opens
  Apple's screen. Sent ids are remembered on the device.
- Leaderboards (classic, high score, best score kept, integer): `garden.lb.bee` Bee Flight, `garden.lb.rain` Rain Catch,
  `garden.lb.hive` Honey Maze, `garden.lb.crush` Office Crush, `garden.lb.hang` Hangman (words in a row; the game is out since 28 Dec 2026, don't create it, or hide it),
  `garden.lb.quiz` Quiz Show, `garden.lb.level` Garden Level.
- Achievements (one step each, 10 points, visible before earned):
  `garden.ach.harvest` First Harvest: Harvest your first crop.
  `garden.ach.golden` Golden Crop: Harvest a golden crop.
  `garden.ach.fish` First Catch: Catch a fish at the pond.
  `garden.ach.letter` Dear Friend: Send a friend a letter or a picture.
  `garden.ach.heart` Best Friends: Reach five hearts with a friend.
  `garden.ach.lv5` Green Thumb: Reach garden level 5.
  `garden.ach.lv10` Garden Keeper: Reach garden level 10.
  `garden.ach.lv14` Master Gardener: Reach garden level 14.

## Login link opens the app (André's wish via Sisi, 27 Dec 2026; 1.0.2)
- Associated Domains `applinks:garden.sisi-liu.de` (entitlement; the App ID needs the capability), file
  `.well-known/apple-app-site-association` on the site (GitHub Pages, `.nojekyll`): only URLs with `token_hash` open the app.
- Sisi once in Supabase, Authentication, Email Templates: the button link in "Magic link or OTP" becomes
  `https://garden.sisi-liu.de/?token_hash={{ .TokenHash }}&type=email`, in "Confirm sign up" the same with `type=signup`.
  On the web the link then signs in on the page as well; the code keeps working.
