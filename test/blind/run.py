#!/usr/bin/env python3
"""Black-box E2E tests for Sisi's Garden.

Usage:
  python3 run.py                      every journey (the full suite, ~7 min)
  python3 run.py cafe forest          journeys whose title contains any of the words
  python3 run.py --quick              before a ship (Sisi, 7 Dec 2026: "I don't want to wait 15 minutes every time"):
                                      the core journeys plus those that touch the files changed since origin/main
A failed journey runs once more by itself; only a second failure counts (a few journeys are timing-sensitive)."""
import os, sys, time, subprocess
from concurrent.futures import ProcessPoolExecutor
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))

# always in --quick: the core of the game, on a computer and a phone
CORE = ["first visit", "sow+water", "visitor read-only", "sign in", "map+island"]
# which journeys a changed file can break (file name part -> journey title words)
TOUCHES = {
    "10-book": ["friend book", "friend online", "ask letter"], "10-book-art": ["friend book"], "08-friendbook": ["friend book", "friend online", "friend leaves", "find player", "window typing", "invite", "map+island"],
    "10-bake": ["bakehouse"], "10-bake-art": ["bakehouse"],
    "10-talk": ["talk"], "10-tales": ["talk"], "10-pets": ["animals"], "11-sfx": ["animals"],
    "01-core": ["quiet frames"], "12-first": ["quiet frames", "first round"],
    "04-quiz": ["quiz show"], "04-draw": ["doodle guess", "doodle friends"], "04-doodles": ["doodle guess", "doodle friends"], "04-party": ["doodle guess", "doodle friends", "hangman"],
    "10-catart": ["catalogue", "own things"],
    "10-coins": ["own things", "coins two devices", "coins two devices (no db check)", "move things", "cottage drag", "big drag", "bed drag", "fixed drag", "potions", "portal", "catalogue", "menu+cottage"],
    "03-cafe": ["ida day", "quiet frames", "cafe top", "cafe", "town", "shift", "swipe glide", "cafe winter"], "10-shift": ["shift", "cafe"], "10-dive": ["pool dive", "pool green"], "03-cafe-tree": ["cafe", "town", "cafe winter", "quiet frames"], "03-forest-ground": ["forest", "smithy", "forest steer", "winter", "palette"], "03-forest": ["ride out", "forest", "smithy", "forest steer", "town", "zoom", "winter", "veg", "elves", "berry gift"], "10-safari": ["safari"], "10-town": ["town", "berry gift", "cafe", "forest"], "10-cave": ["forest", "cave", "elves", "smithy"], "10-smith": ["smithy", "forest", "cave"],
    "03-room": ["chat+panels", "menu+cottage", "cottage drag", "chat typing", "friend where", "pinboard", "book cover", "music", "catalogue", "likes", "town"],
    "03-cottage": ["menu+cottage", "book cover", "book text", "cottage drag", "cafe", "kitchen", "pinboard"], "03-kitchen": ["kitchen"], "10-places": ["games places", "music", "bee flight", "honey maze", "hangman", "egg", "doodle guess", "quiz show", "twofold", "sun and rain", "office crush", "menu+cottage", "fixed drag"],
    "03-treehouse": ["menu+cottage"], "10-veg": ["tractor tools", "veg", "veg swipe", "first round", "garden level"], "03-barn": ["veg"], "10-ride": ["ride out"], "10-alpaca": ["own things", "alpaca ride", "ride out"], "10-flora": ["sow+water"], "10-gardener": ["move things", "sow+water", "big drag", "bed drag", "fixed drag", "animals"], "10-house": ["house", "house more", "garden style"], "10-style": ["garden style", "safari"], "12-levels": ["garden level", "level rewards"], "12-first": ["first round"], "12-push": ["push notes"], "12-gc": ["game center"], "10-travel": ["first round", "swipe glide", "bed drag", "big drag", "fixed drag", "move things"], "10-folk": ["cafe", "town", "ida day"], "npc-mem": ["npc rules"], "garden-palette": ["palette"], "10-play": ["seesaw", "trampoline", "seesaw two"], "05-live": ["friend where", "seesaw two"], "bridge": ["invite", "login link", "friend where"], "build": ["palette"], "style": ["palette"], "01-core": ["palette"], "10-lawn": ["lawn", "lawn fresh"], "10-potion": ["potions", "chick"],
    "10-fish": ["fishing", "leap over", "rain catch"], "10-leap": ["jump everywhere", "leap over", "fishing", "tractor", "tractor tools"], "10-paths": ["paths", "shovel", "sow+water"], "10-dig": ["shovel"], "10-egg": ["egg"], "10-field": ["tractor tools"], "10-car": ["drive", "tractor", "tractor tools", "tractor mochi"], "10-toys": ["toys", "bench"], "10-whimsy": ["whimsy"],
    "10-play": ["seesaw", "trampoline", "toys", "friend water", "hug and kiss", "chick"], "10-chick": ["chick"], "10-love": ["hug and kiss"], "10-duel": ["duel"], "10-booth": ["games places"], "10-arcade": ["games places", "bee flight", "rain catch", "office crush", "honey maze", "twofold"], "10-crush": ["games places", "office crush", "rain catch"], "10-coop": ["games places", "sun and rain"], "10-bee": ["games places", "bee flight", "bee two", "rain catch"], "10-bee2": ["bee flight", "bee two"], "10-rain": ["games places", "rain catch"], "10-hive": ["games places", "honey maze"], "04-hang": ["hangman"], "10-burger": ["map"], "10-twofold": ["twofold"],
    "07-worldmap": ["friend where", "map+island", "menu+cottage", "map winter"], "07-world": ["map+island", "island", "likes"], "07-thought": ["island"], "07-group": ["island"],
    "08-garden": ["sow+water", "visitors", "alpaca ride"], "10-flora": ["sow+water", "visitor read-only", "friend water"], "10-gift": ["friend gift", "visitors"], "10-mail": ["friend letter", "friend gift", "visitors"], "10-bouquet": ["bouquet"], "10-letter": ["friend letter", "post robin"], "10-postbird": ["post robin", "ask letter"], "10-nye": ["new year"], "10-zoo": ["visitors", "friend letter"], "10-hearts": ["date", "friend hearts", "friend gift", "friend water"], "08-friendbook": ["visitors", "chat+panels", "invite", "date", "friend online", "friend leaves", "find player", "ask letter"],
    "12-where": ["friend where", "map+island"],
    "12-chatview": ["chat typing", "window typing", "chat+panels", "swipe along"], "12-compost-chat": ["chat typing", "chat+panels"],
    "12-days": ["garden days", "chat+panels", "first round"],
    "12-bars": ["chat+panels", "forest", "music", "sow+water", "visitors", "safety", "garden level", "portal"],
    "12-likes": ["likes", "map+island"],
    "09-sound": ["music"], "12-juice": ["music", "veg", "sow+water"], "12-polish": ["zoom", "chat+panels"], "12-safety": ["safety"],
    "12-pinboard": ["pinboard"], "12-portal": ["portal", "gate"], "05-live": ["friend where", "visitors", "chat+panels", "town"],
    "01-core": ["zoom", "weather", "winter"], "02-draw": ["winter", "weather", "pool ice"], "10-travel": ["swipe glide", "swipe along", "veg swipe"], "13-loop": ["jump everywhere", "swipe along", "zoom", "chat+panels", "town", "pool ice", "quiet frames"],
    "solo.js": ["portal", "gate"], "bridge.js": ["friend leaves", "friend where", "old copy", "other device", "db check", "signals", "sign in"],
    "page.html": ["chat+panels", "safety"], "gate-": ["gate"], "gate_bg": ["gate"], "style.css": ["chat+panels"], "journeys.py": [],
}


def changed_words():
    root = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..", "..")
    try:
        out = subprocess.run(["git", "diff", "--name-only", "origin/main"], cwd=root, capture_output=True, text=True).stdout
    except Exception:
        out = ""
    words = set()
    for f in out.split():
        for k, v in TOUCHES.items():
            if k in f:
                words.update(v)
    return words


def run_one(idx):
    from playwright.sync_api import sync_playwright
    import journeys
    title, fn, dev = journeys.JOURNEYS[idx]
    results = []
    def chk(name, ok, detail=""):
        results.append((f"[{title}] {name}", bool(ok), "" if ok else str(detail)))
    t = time.time()
    try:
        with sync_playwright() as pw:
            fn(pw, chk, dev)
    except Exception as e:
        results.append((f"[{title}] journey finished without error", False,
                        f"{type(e).__name__}: {str(e).splitlines()[0][:200]}"))
    return title, results, time.time() - t


def main():
    import journeys
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if "--quick" in sys.argv:
        args = CORE + sorted(changed_words()) + args
        print("# quick: " + ", ".join(args))
    sel = [i for i, j in enumerate(journeys.JOURNEYS) if not args or any(a.lower() in j[0].lower() for a in args)]
    t0 = time.time(); fails = 0; again = []
    workers = int(os.environ.get("WORKERS", "3"))
    with ProcessPoolExecutor(max_workers=workers) as ex:
        for idx, (title, results, dt) in zip(sel, ex.map(run_one, sel)):
            if any(not ok for _, ok, _ in results):
                for name, ok, detail in results:   # say what failed the first time, so flaky checks can be found
                    if not ok: print("# first try: FAIL " + name + (f"  -- {detail}" if detail else ""))
                again.append(idx); continue
            for name, ok, detail in results:
                print("PASS " + name)
            sys.stdout.flush()
    for idx in again:   # one more try, alone (timing-sensitive journeys)
        title, results, dt = run_one(idx)
        for name, ok, detail in results:
            print(("PASS " if ok else "FAIL ") + name + (f"  -- {detail}" if detail else ""))
            fails += 0 if ok else 1
        if all(ok for _, ok, _ in results):
            print(f"# {title}: passed on the second try")
    print(f"# {len(sel)} journeys in {time.time()-t0:.0f}s")
    print("ALL PASS" if fails == 0 else f"FAILS: {fails}")
    return 0 if fails == 0 else 1


if __name__ == "__main__":
    sys.exit(main())
