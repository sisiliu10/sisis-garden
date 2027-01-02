"""Player journeys derived from the feature description. Each journey gets `chk(name, ok, detail)`."""
import math, json
import re
from helpers import *

ITEMS = ["Flower", "Tulip", "Stones", "Lantern", "Shell", "Mushroom"]


# 1 ---------------------------------------------------------------------------
def first_visit(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        box = c.open()
        chk("asked for a name on first visit", seen(box))
        # a new avatar is one simple sheet (Sisi, 24 Dec 2026): girl or boy, the name, the way in; no mirror, no tabs
        chk("the first sheet shows only girl or boy, the name and the way in", seen(c.btn("Girl")) and seen(c.btn("Boy")) and seen(c.btn("Into the garden →"))
            and not seen(pg.get_by_role("tab", name="Hair")) and not seen(c.btn("Surprise me")))
        box.fill("Tessa"); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(600)
        chk("girl or boy must be picked first: the avatar stays open without it", seen(box) and seen(c.btn("Boy")))
        c.body("Boy"); pg.wait_for_timeout(300)
        chk("Boy is picked", "on" in (c.btn("Boy").get_attribute("class") or ""))
        c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1500)
        chk("lands in game (name dialog closed)", not seen(pg.get_by_placeholder("Your name")))
        chk("new player starts in their own garden, not as a visitor", not seen(pg.get_by_text("you are visiting")))
        chk("no hint about a garden waiting elsewhere", not seen(pg.get_by_text(re.compile("own garden is waiting"))))
        t = c.text()
        own = pg.evaluate("()=>document.getElementById('tName').textContent")   # home opens on the farm, below the title
        chk("Home leads to own garden", "Tessa's" in own and not seen(pg.get_by_text("you are visiting")),
            t[:60].replace("\n", " "))
    finally:
        c.close()


# 2 ---------------------------------------------------------------------------
def visitor_read_only(pw, chk, device):
    # a visitor who is not a friend sees the host's plants and can tap them for their name, but nothing changes (no watering, no pulling up)
    import json
    c = Ctx(pw, device); pg = c.pg
    now = int(time.time() * 1000)
    host = {"p": [{"k": "sunflower", "x": 70, "y": 236, "t": now - 9000000, "b": 0, "w": 0}, {"k": "tree", "x": 170, "y": 236, "t": now - 600000, "b": 0, "w": 0}], "v": 1}
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/%s/x/flora']={path:'gardens/%s/x/flora',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (SISI, SISI, json.dumps(host)))
    F = lambda: pg.evaluate("()=>window.__flora_state()")
    tag = lambda t: wait_text_fn(pg, lambda: pg.locator(".ptag.vgsay", has_text=t).count() > 0 or (pg.locator(".ptag", has_text=t).count() > 0 and seen(pg.locator(".ptag", has_text=t))), 6000)   # garden lines are kept but never shown (Sisi, 15 Dec 2026)
    try:
        c.enter()
        chk("visitor: the host's plants are there", wait_text_fn(pg, lambda: F()["n"] == 2, 8000), str(F()))
        chk("visitor: no Add button", not seen(c.btn("Add")))
        pg.evaluate("()=>window.__camTo&&window.__camTo(236)")
        pg.evaluate("()=>window.__alpAt(170,226)")   # the alpaca grazes just behind the sapling, which lets the tap through (27 Dec 2026)
        pg.wait_for_timeout(300)
        c.point(*pg.evaluate("()=>window.__floraSpot(1)"))
        chk("visitor: a tap on a plant you can't water digs and picks nothing", F()["n"] == 2 and pg.evaluate("()=>window.__arr.state()") is None)
        p1 = F()["plants"][1]["prog"]; pg.wait_for_timeout(1500)
        chk("visitor: nothing was watered", abs(F()["plants"][1]["prog"] - p1) < .01, str(F()))
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(400)
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(2500)
        chk("visitor: two taps on a grown plant don't pull it up", F()["n"] == 2, str(F()))
    finally:
        c.close()


def sow_and_water(pw, chk, device):
    # plants you sow (Sisi, 11 Dec 2026: no project tracking any more): the Plant button -> a seed; it goes into the lawn where
    # you stand and grows on its own; watering takes a third off the time left; a grown one is pulled up with two taps
    c = Ctx(pw, device); pg = c.pg
    me = uid("sow")
    c.context.add_init_script("try{localStorage.setItem('garden-coins-%s',JSON.stringify({n:50,v:1}))}catch(e){};" % me)
    F = lambda: pg.evaluate("()=>window.__flora_state()")
    tag = lambda t: wait_text_fn(pg, lambda: pg.locator(".ptag.vgsay", has_text=t).count() > 0 or (pg.locator(".ptag", has_text=t).count() > 0 and seen(pg.locator(".ptag", has_text=t))), 6000)   # garden lines are kept but never shown (Sisi, 15 Dec 2026)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Ola")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800)
        c.home(); pg.wait_for_timeout(1200)   # a new gardener lands in Sisi's garden first
        pg.evaluate("()=>window.__noGroundCoins()")
        chk("no project labels or skill beds in a new garden", pg.locator(".plabel, .lbl").filter(has_text=re.compile("NEW SEED")).count() == 0 and F()["n"] == 0, str(F()))
        # the Plant button at the bottom beside the map (Sisi, 24 Dec 2026: "zu dolle versteckt oben"), no Plant in + Add any more
        plant, box = c.btn("Plant"), lambda i: pg.evaluate("i=>{const r=document.getElementById(i).getBoundingClientRect();return [r.left,r.top,r.right,r.bottom]}", i)
        P, M, C = box("bPlant"), box("mapBtn"), box("bShop")
        chk("the Plant button stands beside the map, clear of its neighbours", seen(plant) and P[2] <= M[0] and P[0] >= C[2] and P[3] <= pg.viewport_size["height"], str((P, M, C)))
        c.press(c.btn("Add")); pg.wait_for_timeout(400)
        chk("+ Add has no Plant any more", pg.locator("#addM.show").count() == 1 and pg.locator("#aPlant").count() == 0)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(400)
        if pg.locator("#addM.show").count(): pg.locator("#addM").click(position={"x": 5, "y": 5}); pg.wait_for_timeout(400)
        pg.evaluate("()=>window.__area('meadow')"); pg.wait_for_timeout(600)   # it hovers where you are, home opens on the farm
        for _ in range(3):
            c.press(plant)
            if wait_text_fn(pg, lambda: F()["open"], 4000): break
        chk("the Plant button opens the seeds", F()["open"])
        chk("the same low tray as for the vegetables, the garden stays bright, all plants at once (Sisi, 26 Dec 2026)", seen(pg.locator('#vegL.vgtray[aria-label="Sow a plant"]')) and pg.evaluate("()=>{const p=document.querySelector('#vegM .vegp');return p.scrollHeight<=p.clientHeight+1&&getComputedStyle(document.getElementById('vegM')).backgroundColor==='rgba(0, 0, 0, 0)'}"))
        coins = F()["coins"]
        # you choose the spot (Sisi, 24 Dec 2026): the plant hovers over the meadow until you tap or drop it somewhere
        T = lambda: pg.evaluate("()=>window.__flPut()")
        c.press(c.btn("Big")); pg.wait_for_timeout(300)   # little ones first, big ones on the second tab (André, 26 Dec 2026)
        c.press(pg.locator("#vegL button[data-k=toadstool]")); pg.wait_for_timeout(1200)
        chk("picking a seed sows nothing yet: it waits for a spot, nothing paid", T() and not T()["go"] and F()["n"] == 0 and F()["coins"] == coins, str((T(), F())))
        c.press(c.btn("Put it back")); pg.wait_for_timeout(300)
        chk("the x puts the seed back for free", T() is None and F()["n"] == 0 and F()["coins"] == coins and seen(plant), str(F()))
        c.press(plant); wait_text_fn(pg, lambda: F()["open"], 4000)
        c.press(pg.locator("#vegL button[data-k=toadstool]")); pg.wait_for_timeout(1200)
        c.point(*pg.evaluate("()=>window.__garden(120,258)")); pg.wait_for_timeout(150)
        a = T(); chk("a tap on the fountain takes the nearest free grass", a and pg.evaluate("a=>window.__flFreeAt(a.x,a.y)", a), str(a))
        pg.wait_for_timeout(200); c.press(c.btn("Plant it here"))
        wait_text_fn(pg, lambda: F()["n"] == 1, 9000)
        c.press(plant); wait_text_fn(pg, lambda: F()["open"], 4000); coins = F()["coins"]
        c.press(pg.locator("#vegL button[data-k=toadstool]")); pg.wait_for_timeout(1200)
        c.point(*pg.evaluate("()=>window.__garden(60,290)")); pg.wait_for_timeout(900)
        chk("a tap only moves it there (André, 26 Dec 2026: it was planted at once)", T() and not T()["go"] and abs(T()["x"] - 60) <= 1 and F()["n"] == 1, str(T()))
        tick = c.btn("Plant it here")
        gx, gy = pg.evaluate("()=>window.__garden(60,284)"); tx, ty = pg.evaluate("()=>window.__garden(80,304)")
        fire = lambda n, x, y: pg.evaluate("([n,x,y])=>document.getElementById('c').dispatchEvent(new PointerEvent(n,{pointerId:7,pointerType:'touch',isPrimary:true,button:0,clientX:x,clientY:y,bubbles:true}))", [n, x, y])
        fire("pointerdown", gx, gy); fire("pointermove", tx, ty); pg.wait_for_timeout(150)
        chk("dragging moves it, the tick is away meanwhile", abs(T()["x"] - 80) <= 1 and abs(T()["y"] - 310) <= 1 and not seen(tick), str(T()))
        fire("pointerup", tx, ty); pg.wait_for_timeout(900)
        chk("letting go sows nothing, it waits with its tick", T() and not T()["go"] and F()["n"] == 1 and seen(tick), str(T()))
        c.point(*pg.evaluate("()=>window.__garden(60,290)")); pg.wait_for_timeout(200); c.press(tick)
        ok = wait_text_fn(pg, lambda: F()["n"] == 2, 9000)
        spot = F()["plants"][-1]; chk("the tick sows it exactly where it stood", ok and abs(spot["x"] - 60) <= 1 and abs(spot["y"] - 290) <= 1, str(spot))
        pg.evaluate("()=>window.__flDrop(0)"); ok = ok and F()["n"] == 1   # the first one goes, the rest of the journey looks at one plant
        chk("a seed goes into the lawn and costs its price", ok and F()["coins"] == coins - 2 and F()["plants"][0]["k"] == "toadstool", str(F()))
        if not ok: return
        chk("it says when it will be grown", tag("grown in"))
        p0 = F()["plants"][0]["prog"]
        pg.wait_for_timeout(3000)
        c.point(*pg.evaluate("()=>window.__floraSpot(0)"))
        chk("tapping it waters it: a third of the time left goes", tag("Watered") and F()["plants"][0]["prog"] >= p0 + .3, str(F()))
        c.point(*pg.evaluate("()=>window.__floraSpot(0)"))
        pg.wait_for_timeout(300); chk("right after, a tap waters it no second time", F()["plants"][0]["prog"] < p0 + .6, str(F()))
        chk("the phone dribbles along, once per watering", pg.evaluate("()=>window.__beats()") == ["pour"], str(pg.evaluate("()=>window.__beats()")))
        pg.evaluate("()=>{window.__flSkip=11*60e3}")
        chk("after its time it is grown", wait_text_fn(pg, lambda: F()["plants"][0]["prog"] >= 1, 3000), str(F()))
        pg.wait_for_timeout(3200)
        c.point(*pg.evaluate("()=>window.__floraSpot(0)"))
        pg.wait_for_timeout(300); c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(2500)
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(1500)
        chk("a grown plant stays however often you tap it (Sisi, 24 Dec 2026)", F()["n"] == 1, str(F()))
        # André, 27 Dec 2026: nothing is dug up by an ordinary tap, only in the gardener mode
        chk("and no shovel, no button comes up", pg.evaluate("()=>window.__arr.state()") is None and not seen(c.btn("Dig up")))
        # Sisi, 28 Dec 2026 (André didn't find how to move a flower): holding a plant opens the gardener mode with it in your hand
        x, y = pg.evaluate("()=>window.__floraSpot(0)"); q = F()["plants"][0]; mode = lambda: pg.evaluate("()=>window.__arr.state()")
        fire("pointerdown", x, y); pg.wait_for_timeout(100); fire("pointermove", x, y - 30); pg.wait_for_timeout(700); fire("pointerup", x, y - 30); pg.wait_for_timeout(300)
        chk("a swipe that starts on a plant only moves the view", mode() is None and F()["plants"][0]["y"] == q["y"])
        x, y = pg.evaluate("()=>window.__floraSpot(0)")
        fire("pointerdown", x, y); pg.wait_for_timeout(750); fire("pointerup", x, y); pg.wait_for_timeout(300)
        chk("held, the gardener mode opens and the plant is picked", mode() is not None and seen(c.btn("Dig up")) and F()["n"] == 1 and F()["plants"][0]["x"] == q["x"])
        # Sisi, 30 Dec 2026: shovel and washing line below while you only move a plant are confusing
        paper = lambda: seen(pg.locator("#gkBar .gkP")); pg.evaluate("()=>window.__gk.put('line')"); pg.wait_for_timeout(300)
        chk("what you put away now lies on the paper", paper())
        c.press(c.btn("Done")); pg.wait_for_timeout(300); x, y = pg.evaluate("()=>window.__floraSpot(0)")
        a, b = pg.evaluate("()=>window.__garden(24,0)"), pg.evaluate("()=>window.__garden(0,0)"); dx = a[0] - b[0]
        fire("pointerdown", x, y); pg.wait_for_timeout(750); fire("pointermove", x + dx / 2, y); fire("pointermove", x + dx, y); fire("pointerup", x + dx, y); pg.wait_for_timeout(300)
        chk("held and dragged in one go, it moves", mode() is not None and abs(F()["plants"][0]["x"] - q["x"] - 24) <= 2, "%s %s" % (q, F()))
        chk("only Undo and Done below, no stored things", seen(c.btn("Undo")) and seen(c.btn("Done")) and not paper())
        c.press(c.btn("Undo")); chk("Undo brings it back", F()["plants"][0]["x"] == q["x"]); c.press(c.btn("Done")); pg.wait_for_timeout(300)
        # Sisi, 30 Dec 2026: "Es sollte einfacher sein Pflanzen in einer Reihe zu ordnen": close to a row it clicks in, at the same distance; further off it stays free
        pg.evaluate("()=>{[[94,290],[160,312]].forEach(p=>window.__flAdd('toadstool',...p))}")
        W = lambda x, y: pg.evaluate("([x,y])=>window.__garden(x,y)", [x, y]); last = lambda: (F()["plants"][-1]["x"], F()["plants"][-1]["y"])
        # the view may still glide after Done (under 3 workers the finger then missed the plant and nothing was held, 31 Dec, 1 Jan)
        # and the plant row can be swapped by the save's echo while the finger rests, then the hold catches nothing: hold again
        # and "Done" must really have closed the mode: under load it was still open, so "held" was true without a hold (2 Jan 2027)
        if not wait_text_fn(pg, lambda: mode() is None, 2000) and seen(c.btn("Done")): c.press(c.btn("Done")); wait_text_fn(pg, lambda: mode() is None, 2000)
        drag = lambda: (pg.evaluate("()=>window.__arr.drag()") or {}).get("on")
        for tries in range(3):
            wait_text_fn(pg, lambda: (W(160, 308), pg.wait_for_timeout(150))[0] == W(160, 308), 3000)
            x, y = W(160, 308); fire("pointerdown", x, y); held = wait_text_fn(pg, lambda: mode() is not None and drag(), 2000)
            if held: break
            fire("pointerup", x, y); pg.wait_for_timeout(400)
        lift = 0
        def to(wx, wy):
            """the finger so that the plant would stand at (wx,wy) without any help"""
            X, Y = W(wx, wy - 4 - lift); fire("pointermove", (x + X) / 2, (y + Y) / 2); fire("pointermove", X, Y)
            # two real frames, not a fixed 80 ms: under 3 workers a frame came late and the plant was read before it moved (31 Dec, 1 Jan)
            pg.evaluate("()=>new Promise(r=>requestAnimationFrame(()=>requestAnimationFrame(()=>setTimeout(r,20))))"); return last()
        far = to(160, 332); lift = far[1] - 332
        chk("alone it goes just where the finger leads", held and far[0] == 160 and far[1] != 312, "%s held %s tries %d %s %s %s" % (far, held, tries + 1, mode(), pg.evaluate("()=>window.__arr.drag()"), [(q["x"], q["y"]) for q in F()["plants"]])); s1 = to(131, 294)
        chk("near a row it clicks in, as far apart as the others", s1 == (128, 290), str(s1))
        s2 = to(131, 300); chk("a little further off it stands freely", s2 == (131, 300), str(s2))
        s3 = to(92, 320); chk("and in a column too", s3 == (94, 320), str(s3))
        fire("pointerup", x, y); pg.wait_for_timeout(200); c.press(c.btn("Done")); pg.evaluate("()=>{window.__flDrop(2);window.__flDrop(1)}"); pg.wait_for_timeout(200)
        # Sisi, 28 Dec 2026: "Nicht so einfach diese kleinen Samen zu verschieben": fresh sprouts in a dense patch, held a little beside with a shaky finger
        if not wait_text_fn(pg, lambda: mode() is None, 2000) and seen(c.btn("Done")): c.press(c.btn("Done")); wait_text_fn(pg, lambda: mode() is None, 2000)
        pg.evaluate("()=>{let n=0;for(let y=300;y<330;y+=11)for(let x=40;x<90;x+=11){window.__flAdd('daisy',x,y);n++;}window.__flAdd('daisy',150,300);}")
        n = F()["n"]; at = lambda x, y: pg.evaluate("([x,y])=>window.__garden(x,y)", [x, y]); x, y = at(150, 296)
        fire("pointerdown", x + 20, y); fire("pointermove", x + 24, y + 5); pg.wait_for_timeout(600)
        for k in range(1, 7): fire("pointermove", x + 24 + k * 5, y + 5 - k * 3); pg.wait_for_timeout(30)
        last = F()["plants"][-1]; fy = at(0, last["y"])[1]
        chk("a sprout is caught beside it too, and hangs above the finger", mode() is not None and last["x"] > 155 and y - 13 - fy > 20, "%s finger %s foot %s" % (last, y - 13, fy))
        fire("pointerup", x + 54, y - 13); pg.wait_for_timeout(200); before = F()["plants"]
        x, y = at(62, 309); fire("pointerdown", x, y); fire("pointermove", x + 10, y - 50); fire("pointermove", x + 12, y - 70); fire("pointerup", x + 12, y - 70); pg.wait_for_timeout(200); after = F()["plants"]
        moved = [p for p, o in zip(after, before) if (p["x"], p["y"]) != (o["x"], o["y"])]; was = [o for p, o in zip(after, before) if (p["x"], p["y"]) != (o["x"], o["y"])]
        chk("in a dense patch the one under the finger moves, no other", len(moved) == 1 and (was[0]["x"], was[0]["y"]) == (62, 311), "%s %s" % (was, moved))
        c.press(c.btn("Done")); pg.evaluate("n=>{while(--n)window.__flDrop(n)}", n); pg.wait_for_timeout(300)
        c.press(pg.locator("#bAdd")); c.press(c.btn("Gardener")); pg.wait_for_timeout(300)
        chk("from + Add the stored things are there", paper())
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(300)
        chk("in the gardener mode a tap only picks it", F()["n"] == 1 and seen(c.btn("Dig up")))
        c.press(c.btn("Dig up")); chk("Dig up takes it out", wait_text_fn(pg, lambda: F()["n"] == 0, 3000), str(F()))
        c.press(c.btn("Undo")); chk("Undo puts it back, still grown", F()["n"] == 1 and F()["plants"][0]["prog"] >= 1, str(F()))
        x, y = pg.evaluate("()=>window.__floraSpot(0)"); q = F()["plants"][0]; ex, ey = pg.evaluate("([a,b])=>{const p=window.__garden(a,b),q=window.__garden(0,0),r=window.__garden(24,10);return [r[0]-q[0],r[1]-q[1]]}", [0, 0])
        fire("pointerdown", x, y); fire("pointermove", x + ex / 2, y + ey / 2); fire("pointermove", x + ex, y + ey); fire("pointerup", x + ex, y + ey); pg.wait_for_timeout(300); q2 = F()["plants"][0]
        chk("a finger drags the plant to another spot", abs(q2["x"] - q["x"] - 24) <= 2 and abs(q2["y"] - q["y"] - 10) <= 2, "%s %s" % (q, q2))
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(200); c.press(c.btn("Dig up")); c.press(c.btn("Done")); pg.wait_for_timeout(300)
        chk("Done ends it, the plant is gone, the bars are back", F()["n"] == 0 and pg.evaluate("()=>window.__arr.state()") is None and seen(plant), str(F()))
        # little plants (André, 26 Dec 2026): the next one hovers beside the last, they stand close, one can waters the patch, more than ten fit
        pg.wait_for_timeout(400); c.press(plant); wait_text_fn(pg, lambda: F()["open"], 4000)
        chk("the tray remembers its tab", seen(pg.locator("#vegL button[data-k=toadstool]")) and not pg.locator("#vegL button[data-k=daisy]").count())
        c.press(c.btn("Small")); pg.wait_for_timeout(300)
        chk("thirteen little plants to choose from, nothing to scroll", pg.locator("#vegL button.vegs").count() == 13 and pg.evaluate("()=>{const p=document.querySelector('#vegM .vegp');return p.scrollHeight<=p.clientHeight+1}"))
        coins = F()["coins"]
        c.press(pg.locator("#vegL button[data-k=daisy]")); pg.wait_for_timeout(1200)
        c.point(*pg.evaluate("()=>window.__garden(160,300)")); pg.wait_for_timeout(300)
        for i in (1, 2):
            c.press(tick)
            chk("daisy %d is in, the next one hovers beside it" % i, wait_text_fn(pg, lambda: F()["n"] == i and T() and not T()["go"], 9000), str((F(), T())))
        P2 = F()["plants"]
        chk("they stand close together and cost a coin each", abs(P2[0]["x"] - P2[1]["x"]) <= 14 and F()["coins"] == coins - 2, str(F()))
        chk("a little one fits close by, a big one keeps its distance", pg.evaluate("p=>window.__flFreeAt(p.x+12,p.y,'daisy')||window.__flFreeAt(p.x-12,p.y,'daisy')", P2[0]) and not pg.evaluate("p=>window.__flFreeAt(p.x+12,p.y)", P2[0]))
        c.press(c.btn("Put it back")); pg.wait_for_timeout(300)
        chk("the x ends it", T() is None and F()["n"] == 2 and seen(plant))
        before = [q["prog"] for q in F()["plants"]]
        c.point(*pg.evaluate("()=>window.__floraSpot(0)"))
        chk("one watering does the whole patch", wait_text_fn(pg, lambda: all(q["prog"] >= b + .2 for q, b in zip(F()["plants"], before)), 5000), str((before, F())))
        # everywhere in the garden (André, 27 Dec 2026: "nicht nur oben")
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1200); G = lambda x, y: pg.evaluate("([x,y])=>window.__garden(x,y)", [x, y])
        c.press(plant); wait_text_fn(pg, lambda: F()["open"], 4000); c.press(c.btn("Big")); pg.wait_for_timeout(300)
        c.press(pg.locator("#vegL button[data-k=toadstool]")); pg.wait_for_timeout(1200)
        chk("on the farm the plant hovers there, beside you, with its tick", T() and T()["y"] > 600 and seen(tick), str(T()))
        cam = pg.evaluate("()=>window.__cam().camY"); at = T(); w = pg.evaluate("()=>[innerWidth,innerHeight]"); x, y = 24, w[1] * .45
        fire("pointerdown", x, y)
        for k in range(1, 7): fire("pointermove", x, y + k * 20); pg.wait_for_timeout(30)
        pg.wait_for_timeout(150); fire("pointerup", x, y + 120); pg.wait_for_timeout(500)
        chk("a swipe beside it moves the view, not the plant", pg.evaluate("()=>window.__cam().camY") < cam - 20 and T() and T()["x"] == at["x"] and T()["y"] == at["y"], str((cam, T())))
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(600)
        c.point(*G(175, 860)); pg.wait_for_timeout(300); c.press(tick)
        chk("it grows on the lawn below the beds", wait_text_fn(pg, lambda: any(q["y"] == 860 and q["x"] == 175 for q in F()["plants"]), 9000), str(F()))
        free = lambda *a: pg.evaluate("a=>window.__flFreeAt(...a)", list(a))
        chk("not in a bed, the next lot, the pond, the hedge, on the sand or the way to the jetty", not any([free(60, 730), free(175, 735), free(120, 560), free(60, 410), free(80, 692), free(120, 480)]))
        # "schon wieder alles voll" (André, 28 Dec 2026)
        full = pg.evaluate("()=>window.__flFill(150,['daisy','tulips','sunflower','poppy','tea'])")
        chk("room for 150 plants, down to the farm", full["n"] == 150 and full["low"] > 850, str(full))
        back = pg.evaluate("()=>new Promise(r=>setTimeout(()=>window.__flora.load().then(d=>r({n:d.p.length,low:Math.max(...d.p.map(q=>q.y))})),2500))")
        chk("they are all saved, each where it stands", back["n"] == 150 and back["low"] == full["low"], str(back))
    finally:
        c.close()


# 5 ---------------------------------------------------------------------------
# 6/7 -------------------------------------------------------------------------
def map_and_island(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); c.home()
        lv = pg.locator("#live")   # phones: a dot and "1" (12 Dec 2026), computers: "1 online"
        chk("online chip shows a small count when alone (not 'Only you')", seen(lv) and lv.inner_text().strip() == "1" and not seen(pg.get_by_text("Only you", exact=True)), lv.inner_text())
        c.press(lv); pg.wait_for_timeout(700)
        chk("tapping the chip opens the friend book, no islands map (Sisi, 26 Dec 2026)", pg.locator("#gardens.show").count() == 1 and pg.locator("#mapM").count() == 0)
        him = pg.locator("#gardens").get_by_text("Sisi", exact=True).first
        chk("the other gardens are in it", seen(him))
        c.press(him); pg.wait_for_timeout(700)
        c.press(pg.get_by_role("button", name=re.compile("Visit garden"))); pg.wait_for_timeout(2500)
        chk("and a visit still works from there", (pg.evaluate("()=>window.__likesDbg()") or {}).get("host") == SISI, str(pg.evaluate("()=>window.__likesDbg()")))
    finally:
        c.close()


# 8 ---------------------------------------------------------------------------
def _goto_island(c):
    c.pg.evaluate("()=>window.__scene('island')")
    wait_seen(c.pg, c.pg.get_by_text("Idea Island", exact=True), 5000)
    c.pg.wait_for_timeout(1200)


def _island_spots(c):
    vw = c.pg.viewport_size
    if c.mobile:
        return [(110, 370), (250, 360), (180, 430), (300, 420), (140, 300)]
    return [(520, 330), (700, 330), (600, 440), (760, 420), (500, 420)]


def island_contribute(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); _goto_island(c)
        chk("island counter starts empty (no count shown)", not seen(pg.get_by_text(re.compile(r"things? (is|are) here"))))
        spots = _island_spots(c)
        prompt = c.btn("Leave something", exact=False)
        expected = ["1 thing is here", "2 things are here", "3 things are here"]
        placed = []
        for i in range(3):
            x, y = spots[i]
            c.point(x, y)
            got = wait_seen(pg, prompt, 7000)
            if i == 0: chk("standing on grass shows 'Leave something' prompt", got)
            pg.wait_for_timeout(600)
            if got: c.press(prompt)
            pg.wait_for_timeout(800)
            opened = seen(c.btn(ITEMS[0]))
            if i == 0:
                chk(("tap" if c.mobile else "click") + " on 'Leave something' opens picker", opened)
            if not opened and not c.mobile:  # fallback (key E) so the rest of the journey is still tested
                pg.keyboard.press("e"); pg.wait_for_timeout(800); opened = seen(c.btn(ITEMS[0]))
                if i == 0: chk("key E on grass opens picker", opened)
            if i == 0:
                chk("picker offers Flower, Tulip, Stones, Lantern, Shell, Mushroom",
                    opened and all(seen(c.btn(n)) for n in ITEMS))
            if not opened:
                chk(f"place item #{i+1}", False, "picker did not open"); return
            c.press(c.btn(["Flower", "Lantern", "Mushroom"][i])); pg.wait_for_timeout(1200)
            placed.append((x, y))
            chk(f"counter shows '{expected[i]}'", seen(pg.get_by_text(expected[i], exact=True)), c.text()[-80:])
        # 4th item the same day
        x, y = spots[3]; c.point(x, y); pg.wait_for_timeout(3000)
        if seen(prompt): c.press(prompt); pg.wait_for_timeout(800)
        if not c.mobile and not seen(c.btn(ITEMS[0])): pg.keyboard.press("e"); pg.wait_for_timeout(800)
        if seen(c.btn(ITEMS[1])): c.press(c.btn(ITEMS[1])); pg.wait_for_timeout(1200)
        chk("max 3 items per day (4th not placed)", seen(pg.get_by_text("3 things are here", exact=True))
            and not seen(pg.get_by_text("4 things are here")))
        # tap an item -> who left it
        c.point(*spots[4]); pg.wait_for_timeout(2500)
        found = None
        x0, y0 = placed[0]
        for dx, dy in [(0, 0), (-16, -10), (16, -10), (-16, 0), (16, 0), (0, -16), (-24, -14), (24, -14), (0, 10)]:
            c.point(x0 + dx, y0 + dy)
            m = wait_text(pg, r"Flower from ([^\n]+)", 900)
            if m: found = m.group(0); break
        chk("tapping an item shows who left it", bool(found) and re.search(r"you|Tessa", found) is not None, str(found))
        if True:
            c.point(*pg.evaluate("()=>window.__isle(116,190)"))  # walk down the jetty
            ok = False   # back outdoors (the view may open on the farm, below the title)
            for _ in range(16):
                if pg.evaluate("()=>window.__sceneNow&&window.__sceneNow()") == 'garden': ok = True; break
                pg.wait_for_timeout(500)
            chk("walking down the jetty returns to the garden", ok and not seen(pg.get_by_text("3 things are here")))
    finally:
        c.close()


# 9/10 ------------------------------------------------------------------------
def menu_and_cottage(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter()
        c.menu()
        chk("map lists Garden, no Idea Island", seen(c.btn("Garden", exact=False)) and not seen(c.btn("Idea Island", exact=False)) and not seen(c.btn("Cottage")) and not seen(c.btn("Groups")))
        # the map is the whole screen (Sisi, 25 Dec 2026): it marks where you are, and the drawing takes taps
        pg.wait_for_timeout(500); B = pg.locator("#wmCv").bounding_box(); V = pg.viewport_size; N = pg.locator(".wml[data-k=garden]").bounding_box()
        chk("the map fills the whole screen, no card round it", abs(B["x"]) < 1 and abs(B["y"]) < 1 and V["width"] <= B["x"] + B["width"] < V["width"] + 8 and V["height"] <= B["y"] + B["height"] < V["height"] + 8 and pg.locator("#wmM .panel").count() == 0, str((B, V)))
        chk("every name lies on the screen", pg.evaluate("()=>{const b={left:0,top:0,right:innerWidth,bottom:innerHeight};return [...document.querySelectorAll('.wml')].every(e=>{const r=e.getBoundingClientRect();return r.left>=b.left&&r.right<=b.right&&r.top>=b.top&&r.bottom<=b.bottom})}"))
        chk("the map marks the garden as the place you are in", pg.locator(".wml[aria-current]").count() == 1 and pg.locator(".wml[data-k=garden][aria-current]").count() == 1)
        c.point(N["x"] + N["width"] / 2, N["y"] - 12); pg.wait_for_timeout(1500)
        chk("a tap on the drawn garden closes the map and goes there", pg.locator("#wmM.show").count() == 0 and pg.evaluate("()=>window.__sceneNow()") == 'garden')
        c.menu()
        c.press(c.btn("Garden", exact=False)); pg.wait_for_timeout(2000)
        chk("map: Garden goes back to a garden", pg.evaluate("()=>window.__sceneNow&&window.__sceneNow()") == 'garden')   # the view may open on the farm, below the title
        # the cottage is entered through its door; jump in directly to check what is inside
        pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(2000)
        chk("cottage works inside", seen(c.btn("Go outside", exact=False)))
        # Christmas weeks: the tree stands on the floor in the plant's corner (not on the plant's leaves), the floor and the
        # kitchen door stay free; the rest of the year the plant stands there
        X = pg.evaluate("()=>window.__cottageXmas()") or {}
        tr, pl = X.get("tree"), X.get("plant")
        chk("cottage: the Christmas tree has the plant's corner to itself", X.get("free") and X.get("corner") and
            ((tr and not pl and -24 < tr[0] < 236 and 100 <= tr[1] <= 240) if X.get("on") else (pl and not tr)), str(X))
        focus_desk(c, chk)
        # the games stand where they belong: Sun & Rain is the rainbow in the forest, Four in a Row lies on a café table
        open_game(c, "coop"); opened = wait_seen(pg, c.btn("Online"), 15000)
        chk(("tap" if c.mobile else "click") + " the rainbow in the forest: Sun & Rain opens", opened)
        if opened:
            chk("Sun & Rain offers online, together and alone", seen(c.btn("Online")) and seen(c.btn("Two here")) and seen(c.btn("Alone")))
            c.press(c.btn("Alone")); pg.wait_for_timeout(800)
            chk("Alone starts a level (the menu goes away)", not seen(c.btn("Online")) and seen(pg.locator("#coClose")))
            c.press(pg.locator("#coClose")); pg.wait_for_timeout(800)
            open_game(c, "c4")
            chk("the board on the café table opens Four in a Row", wait_seen(pg, c.btn("Against the computer", exact=False), 9000))
            connect_four(c, chk)
    finally:
        c.close()


GAME_AT = {"tiny": "garden", "hive": "garden", "bee": "garden", "egg": "garden", "quiz": "cafe", "c4": "cafe",
           "coop": "forest", "booth": "forest", "crush": "house"}


def open_game(c, k, p=None):
    """go to the place where a game stands and tap the thing (the hive has two games: its little paper asks which)"""
    pg = p or c.pg
    pg.evaluate("s=>{if(s!=='garden'||window.__sceneNow()!==s)window.__scene(s)}", GAME_AT[k]); pg.wait_for_timeout(1200)
    if GAME_AT[k] == "garden": pg.evaluate("k=>window.__area(k==='egg'?'farm':'garden')", k)   # the egg lies by the farm's tree
    if GAME_AT[k] == "forest": pg.evaluate("k=>window.__avAt(...(k==='coop'?[104,500]:[130,650]))", k)   # the view follows you
    prev = None
    for _ in range(30):   # the view glides into place
        v = pg.evaluate("k=>window.__gameAt(k)", k)
        if v and v == prev: break
        prev = v; pg.wait_for_timeout(200)
    (pg.touchscreen.tap if c.mobile else pg.mouse.click)(*v)
    if k in ("bee", "hive"):
        b = pg.locator("#giftCard .amc", has_text="Bee Flight" if k == "bee" else "Honey Maze")
        if wait_seen(pg, b, 9000): pg.wait_for_timeout(300); c.press(b) if pg is c.pg else b.click()
    return True


def wait_text_fn(pg, f, ms):
    """wait until f() is truthy (polls every 200 ms)"""
    for _ in range(max(1, ms // 200)):
        try:
            if f(): return True
        except Exception: pass
        pg.wait_for_timeout(200)
    return False


# --- focus desk: sit down, start a session, the timer shows, stop it -------------
def focus_desk(c, chk):
    pg = c.pg
    desk = tuple(pg.evaluate("()=>window.__hf.screen('desk')"))  # the desk drawers, not the computer screen
    # as a guest in someone's cottage the desk only shows their dashboard: nobody sits at another person's desk
    c.point(*desk)
    dash = wait_seen(pg, pg.get_by_role("heading", name="Dashboard", exact=True), 8000)
    chk("as a guest the desk opens the host's dashboard", dash)
    if dash: c.press(c.btn("Close")); pg.wait_for_timeout(500)
    c.press(c.btn("Home")); pg.wait_for_timeout(1500)
    pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(2000)
    c.point(*pg.evaluate("()=>window.__hf.screen('desk')"))
    # sitting down starts a stopwatch at once (counts up from 00:00), no card first; the computer and the tab title show it
    title = lambda: pg.title()
    got = wait_text_fn(pg, lambda: re.match(r"^\d\d:\d\d Focus$", title()), 8000)
    chk(("tap" if c.mobile else "click") + " on the desk sits you down and starts a stopwatch", got and title()[:5] in ("00:00", "00:01", "00:02", "00:03", "00:04", "00:05", "00:06"), title())
    chk("no card pops up and no timer bar on top", not seen(pg.get_by_role("heading", name="Focus", exact=True)) and not seen(pg.get_by_role("timer")))
    if not got: return
    c.point(*pg.evaluate("()=>window.__hf.screen('desk')")); pg.wait_for_timeout(900)   # the computer
    card = seen(pg.get_by_role("heading", name="Focus", exact=True))
    chk("tapping the computer opens Focus with pause and stop, no lengths", card and seen(c.btn("Pause")) and seen(c.btn("Stop and log it")) and not seen(c.btn("25 minutes")))
    if card: c.press(c.btn("Close")); pg.wait_for_timeout(500)
    chk("still sitting and running after the card", re.match(r"^\d\d:\d\d Focus$", title()) is not None, title())
    c.point(*pg.evaluate("()=>window.__hf.floor(66,80)")); pg.wait_for_timeout(1800)   # get up and walk away
    chk("getting up ends the stopwatch", not re.match(r"^(\d\d:\d\d|Paused)", title()), title())
    c.point(*pg.evaluate("()=>window.__hf.screen('desk')"))
    ok = wait_text_fn(pg, lambda: re.match(r"^\d\d:\d\d Focus$", title()), 8000)
    chk("sitting down again starts at 00:00", ok and title()[:5] in ("00:00", "00:01", "00:02", "00:03", "00:04", "00:05"), title())
    c.point(*pg.evaluate("()=>window.__hf.screen('desk')")); pg.wait_for_timeout(900)
    if seen(c.btn("Stop and log it")): c.press(c.btn("Stop and log it")); pg.wait_for_timeout(800)
    chk("stopping right away logs nothing and says so", seen(pg.get_by_text("nothing was logged", exact=False)))


# --- Connect Four -------------------------------------------------------------
def _board(c):
    cols = c.pg.get_by_role("button", name=re.compile(r"^Column \d$"))
    raw = cols.evaluate_all("""cs=>cs.map(c=>[...c.children].map(x=>{const s=getComputedStyle(x);const m=(s.backgroundColor.match(/\\d+/g)||[0,0,0]).map(Number);return m}))""")
    def cls(rgb):
        r, g, b = rgb[:3]
        if r > 170 and g < 150 and b < 160: return 1      # player disc (reddish)
        if r > 170 and g >= 150 and b < 160: return 2     # computer disc (yellowish); empty holes are cream (high blue)
        return 0
    return [[cls(x) for x in col] for col in raw]   # board[col][row], row 0 = top


def _four(board, who):
    C = len(board); R = len(board[0]) if C else 0
    for cx in range(C):
        for r in range(R):
            for dc, dr in [(1, 0), (0, 1), (1, 1), (1, -1)]:
                if all(0 <= cx + k * dc < C and 0 <= r + k * dr < R and board[cx + k * dc][r + k * dr] == who
                       for k in range(4)):
                    return True
    return False


def _drop(board, col, who):
    b = [list(x) for x in board]
    for r in range(len(b[col]) - 1, -1, -1):
        if b[col][r] == 0:
            b[col][r] = who; return b
    return None


def _score(board):
    s = 0
    C, R = len(board), len(board[0])
    for cx in range(C):
        for r in range(R):
            for dc, dr in [(1, 0), (0, 1), (1, 1), (1, -1)]:
                cells = [(cx + k * dc, r + k * dr) for k in range(4)]
                if not all(0 <= a < C and 0 <= b < R for a, b in cells): continue
                v = [board[a][b] for a, b in cells]
                if 2 not in v: s += [0, 1, 4, 30, 1000][v.count(1)]
                if 1 not in v: s -= [0, 1, 5, 40, 1000][v.count(2)]
    return s + sum(3 for r in range(R) if board[3][r] == 1)


def _minimax(board, depth, me):
    if _four(board, 1): return 10 ** 6 + depth, None
    if _four(board, 2): return -10 ** 6 - depth, None
    moves = [m for m in [3, 2, 4, 1, 5, 0, 6] if board[m][0] == 0]
    if depth == 0 or not moves: return _score(board), None
    best = None
    for m in moves:
        v, _ = _minimax(_drop(board, m, 1 if me else 2), depth - 1, not me)
        if best is None or (me and v > best[0]) or (not me and v < best[0]): best = (v, m)
    return best


def connect_four(c, chk):
    pg = c.pg
    if not seen(c.btn("Against the computer", exact=False)):
        c.press(c.btn("Four in a Row", exact=False)); pg.wait_for_timeout(1000)
    if seen(c.btn("Against the computer", exact=False)):
        c.press(c.btn("Against the computer", exact=False)); pg.wait_for_timeout(1000)
    cols = pg.get_by_role("button", name=re.compile(r"^Column \d$"))
    vp = pg.viewport_size
    cells = cols.evaluate_all("""cs=>cs.flatMap(c=>[...c.children].map(x=>{const r=x.getBoundingClientRect();
        const t=document.elementFromPoint(r.left+r.width/2,r.top+r.height/2);
        return {l:r.left,t:r.top,r:r.right,b:r.bottom,ok:!!t&&(t===x||x.contains(t)||c===t)}}))""")
    rows = len(cells) // max(1, cols.count())
    fits = cells and all(x["l"] >= 0 and x["t"] >= 0 and x["r"] <= vp["width"] and x["b"] <= vp["height"] and x["ok"]
                         for x in cells)
    chk(f"Four in a Row: 7 columns x 6 rows all visible in {vp['width']}x{vp['height']}",
        cols.count() == 7 and rows == 6 and fits, f"cols={cols.count()} rows={rows} fits={fits}")
    if cols.count() != 7: return
    c.press(cols.nth(3)); pg.wait_for_timeout(400)
    b = _board(c)
    chk("disc drops to lowest free slot", b[3][5] == 1 and sum(map(sum, b)) == 1, str(b[3]))
    answered = False
    for _ in range(30):
        pg.wait_for_timeout(200)
        b = _board(c)
        if any(2 in col for col in b): answered = True; break
    chk("computer answers with its own disc", answered)
    # play on until the game is over
    for _ in range(25):
        if _four(b, 1) or _four(b, 2) or all(col[0] for col in b): break
        if not wait_text(pg, r"Your turn", 5000): break
        b = _board(c)
        _, m = _minimax(b, 4, True)
        if m is None: break
        c.press(cols.nth(m))
        for _ in range(25):
            pg.wait_for_timeout(200)
            nb = _board(c)
            if sum(map(lambda col: col.count(2), nb)) > sum(map(lambda col: col.count(2), b)) or _four(nb, 1): break
        b = _board(c)
    pg.wait_for_timeout(1200)
    b = _board(c)
    t = c.text()
    status = t[t.find("Computer"):][:120].replace("\n", " ") if "Computer" in t else ""
    if _four(b, 1):
        chk("4 in a row wins (player)", not re.search(r"Your turn|Computer’s turn", t) and
            re.search(r"You won", t) is not None, status)
    elif _four(b, 2):
        chk("4 in a row wins (computer)", not re.search(r"Your turn", t) and
            re.search(r"Computer wins", t) is not None, status)
    elif all(col[0] for col in b):
        # a full board without four in a row is a fair draw, not a bug
        chk("full board ends as a draw", re.search(r"A draw", t) is not None and not re.search(r"Your turn", t), status)
    else:
        chk("game reaches an end with 4 in a row", False, f"no four found; {status}")


def connect_four_journey(pw, chk, device):
    menu_and_cottage(pw, chk, device)


# 11 --------------------------------------------------------------------------
def weather(pw, chk, device):
    clip = dict(x=40, y=450, width=320, height=250)
    rates = {}
    for code, temp in [(2, 4.6), (61, 4.2), (71, -2.4)]:
        c = Ctx(pw, device, code=code, temp=temp); pg = c.pg
        try:
            c.enter(); pg.wait_for_timeout(1500)
            if code in (2, 71):
                # the garden shows the weather only as sky, rain and snow: no city, no temperature
                chk(f"no city or temperature shown (weather code {code})",
                    "München" not in c.text() and "Munich" not in c.text() and "°C" not in c.text(), re.findall(r"[^\n]*(?:°C|München|Munich)[^\n]*", c.text()))
            rates[code] = moving_pixels(pg, clip, thr=12)   # the gentle rain (13 Dec) is faint on the lawn: count smaller changes
        finally:
            c.close()
    chk("rain code 61 shows falling rain (moving pixels vs clear)", rates[61] > max(0.003, 5 * rates[2]), str(rates))
    # snow is lighter since 1 Dec 2026 (fewer flakes, Sisi), so the bar is lower than for rain
    chk("snow code 71 shows falling snow (moving pixels vs clear)", rates[71] > max(0.0012, 5 * rates[2]), str(rates))


# 12/13 -----------------------------------------------------------------------
# the browser's voices, faked: two that run on the device, one online voice that must never be used
FAKE_VOICES = """(()=>{const said=window.__said=[];const vs=[{lang:'en-GB',localService:false,name:'Online English',default:true},
  {lang:'en-US',localService:true,name:'Device English'},{lang:'de-DE',localService:true,name:'Device German',voiceURI:'com.apple.voice.compact.de-DE.Anna'},
  {lang:'de-DE',localService:true,name:'Device German (Enhanced)',voiceURI:'com.apple.voice.enhanced.de-DE.Anna'},{lang:'de-DE',localService:true,name:'Zarvox'}];
  const fake={getVoices:()=>vs,speak:u=>said.push([u.text,u.voice&&u.voice.name]),cancel:()=>{},addEventListener(){}};
  Object.defineProperty(window,'speechSynthesis',{configurable:true,get:()=>fake});
  window.SpeechSynthesisUtterance=function(t){this.text=t;};})()"""


def chat_typing(pw, chk, device):
    """typing on a phone: the keyboard is up (pretended: it takes the lower 41 % and pushes the page up), you stay in sight"""
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); c.home()
        pg.evaluate("""()=>{const v=visualViewport,H=innerHeight;window.__kb=0;
          Object.defineProperty(v,'height',{get:()=>H-window.__kb});Object.defineProperty(v,'offsetTop',{get:()=>Math.max(0,window.__kb-10)});}""")
        for area in ("garden", "farm"):
            pg.evaluate("k=>window.__area(k)", area); pg.wait_for_timeout(500)
            c.press(c.btn("Open the chat")); pg.wait_for_timeout(120)
            pg.evaluate("()=>{window.__kb=Math.round(innerHeight*.41);}")
            pg.locator("#chatIn").fill("hello"); pg.locator("#chatIn").press("Enter"); pg.wait_for_timeout(1800)
            r = pg.evaluate("""()=>{const v=visualViewport,b=document.querySelector('#bubbles [data-b="me"]'),q=b&&b.getBoundingClientRect(),f=document.getElementById('chatbar').getBoundingClientRect(),m=window.__chatView();
              return {top:v.offsetTop,bot:v.offsetTop+v.height,me:m.me,bt:q&&q.top,bb:q&&q.bottom,ft:f.top,fb:f.bottom,shift:m.shift};}""")
            chk(area + ": while you type you stand in the free part, above the field", r["top"] + 60 < r["me"] < r["ft"], str(r))
            chk(area + ": your words stand over your head, all in sight", r["bt"] and r["bt"] >= r["top"] and r["bb"] < r["me"], str(r))
            chk(area + ": the field sits right above the keys", r["fb"] <= r["bot"] and r["bot"] - r["fb"] < 20, str(r))
            chk(area + ": the chat window rests meanwhile", not seen(pg.locator("#chatX")))
            pg.evaluate("()=>window.__fakeChat('mia-x','Mia','are you there?')"); pg.wait_for_timeout(300)
            chk(area + ": a friend out of sight: their line on a small paper", seen(pg.locator("#chatList .cm.last")) and not seen(pg.locator("#chatX")))
            pg.evaluate("()=>{window.__kb=0;document.getElementById('chatIn').blur();}"); pg.wait_for_timeout(900)
            chk(area + ": keyboard gone, the window with everything said is back", seen(pg.locator("#chatX")) and pg.evaluate("()=>window.__chatView().shift") == 0)
            c.press(c.btn("Close the chat")); pg.wait_for_timeout(300)
        # a tap on the picture: the chat goes, you walk to the spot you see
        c.press(c.btn("Open the chat")); pg.wait_for_timeout(100); pg.evaluate("()=>{window.__kb=Math.round(innerHeight*.41);}"); pg.wait_for_timeout(1800)
        a = pg.evaluate("()=>window.__chatView()")
        pg.locator("#c").dispatch_event("pointerdown", {"pointerId": 5, "isPrimary": True, "pointerType": "touch", "clientX": a["x"] + 30, "clientY": a["me"] + 20, "bubbles": True})
        pg.locator("#c").dispatch_event("pointerup", {"pointerId": 5, "isPrimary": True, "pointerType": "touch", "clientX": a["x"] + 30, "clientY": a["me"] + 20, "bubbles": True})
        t = pg.evaluate("()=>{window.__kb=0;return window.__chatView();}")
        chk("a tap on the picture closes the chat", not seen(pg.locator("#chatWin")) and not seen(pg.locator("#chatIn")))
        chk("and you walk to the spot you see", t["to"] and abs(t["to"][0] - a["at"][0] - 30 / a["S"]) < 4 and abs(t["to"][1] - a["at"][1] - 20 / a["S"]) < 4, str([a, t]))
    finally: c.close()


def window_typing(pw, chk, device):
    """a field in a window on a phone: the keyboard is up (pretended, like in chat typing), window and field stay in the free part"""
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__firstSet&&window.__firstSet(9)")
        pg.evaluate("""()=>{const v=visualViewport,H=innerHeight;window.__kb=0;
          Object.defineProperty(v,'height',{get:()=>H-window.__kb});Object.defineProperty(v,'offsetTop',{get:()=>Math.max(0,window.__kb-60)});}""")
        def up(name, field, win):
            c.press(field); pg.evaluate("()=>{window.__kb=Math.round(innerHeight*.42);}"); pg.wait_for_timeout(400)
            r = pg.evaluate("""s=>{const v=visualViewport,f=document.activeElement.getBoundingClientRect(),w=document.querySelector(s).getBoundingClientRect();
              return {top:v.offsetTop,bot:v.offsetTop+v.height,ft:f.top,fb:f.bottom,wt:w.top,wb:w.bottom};}""", win)
            chk(name + ": the field is in sight above the keys", r["ft"] >= r["top"] and r["fb"] <= r["bot"], str(r))
            chk(name + ": the window starts inside the free part", r["wt"] >= r["top"], str(r))
            return r
        def down():
            pg.evaluate("()=>{window.__kb=0;document.activeElement.blur();}"); pg.wait_for_timeout(300)
        c.press(c.btn("Friends")); pg.wait_for_timeout(700)
        w0 = pg.locator("#gardens .panel").bounding_box(); c.press(c.btn("Search")); pg.wait_for_timeout(200)
        a = up("search", pg.locator("#gFind"), "#gardens .panel")
        pg.keyboard.type("andre"); pg.wait_for_timeout(600)
        r = pg.locator("#fbPrev .fprow").first.bounding_box()
        chk("search: what it found is in sight too", r and r["y"] > a["fb"] and r["y"] + r["height"] < a["bot"], str([r, a]))
        chk("search: the field doesn't move while you type", abs(pg.evaluate("()=>document.activeElement.getBoundingClientRect().top") - a["ft"]) < 1)
        down()
        w = pg.locator("#gardens .panel").bounding_box()
        chk("keyboard gone: the book is back where it was", abs(w["y"] - w0["y"]) < 1 and abs(w["height"] - w0["height"]) < 1 and pg.locator(".kbWin").count() == 0, str(w))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
        c.press(c.btn("Help")); pg.wait_for_timeout(700)
        up("wish", pg.locator("#ideaIn"), "#help .panel"); down()
    finally: c.close()


def chat_and_panels(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.add_init_script(FAKE_VOICES)
        c.enter()
        box = pg.get_by_placeholder(re.compile("^Say something"))
        def bar():   # on a phone the field only shows while the chat is open (Sisi, 8 Dec 2026: just a bubble until you tap it)
            if c.mobile and not seen(box): c.press(c.btn("Open the chat")); pg.wait_for_timeout(400)
        if c.mobile:
            chk("on a phone only the chat bubble shows, no field", not seen(box) and seen(c.btn("Open the chat")))
            bar(); chk("tapping the bubble opens the field to type", seen(box))
        else:
            chk("the field to type sits at the bottom, the chat window is closed", seen(box) and seen(c.btn("Open the chat")) and not seen(pg.locator("#chatList")))
        box.fill("hello from the blind test")
        c.press(pg.get_by_role("button", name="Send"))
        pg.wait_for_timeout(600)
        if not c.mobile: chk("sending does not open the chat window", not seen(pg.locator("#chatList")) and seen(box))
        else: chk("sending keeps the field open", seen(box))
        said = pg.evaluate("()=>window.__said")
        chk("by default nothing is read aloud (Sisi found the voice weird)", not said, str(said))
        # switch it on with "Voice" in the chat header, then lines are read aloud
        if not seen(pg.locator("#chatList")): c.press(c.btn("Open the chat")); pg.wait_for_timeout(300)
        vb = pg.get_by_role("button", name="Read my messages aloud")
        if seen(vb): c.press(vb); pg.wait_for_timeout(200)
        chk("the chat header has a Voice switch", seen(vb) and "Voice on" in vb.inner_text(), vb.inner_text() if seen(vb) else "")
        c.press(pg.get_by_role("button", name="Close the chat")); pg.wait_for_timeout(300)
        bar(); box.fill("hello from the blind test"); box.press("Enter"); pg.wait_for_timeout(600)
        said = pg.evaluate("()=>window.__said")
        chk("switched on, a voice on the device reads the line aloud", said and said[-1] == ["hello from the blind test", "Device English"], str(said))
        box.fill("hallo, wie geht es dir"); box.press("Enter"); pg.wait_for_timeout(400)
        said = pg.evaluate("()=>window.__said")
        chk("a German line gets the best German voice", said and said[-1] == ["hallo, wie geht es dir", "Device German (Enhanced)"], str(said))
        # signed in, the line is first offered to the cloud voice (ElevenLabs via our edge function); not set up = device voice
        sent = pg.evaluate("()=>(window.__ai||[]).filter(b=>b&&b.kind==='tts').map(b=>[b.text,b.lang])")
        chk("the line goes to the cloud voice with its language", ["hallo, wie geht es dir", "de"] in sent, str(sent))
        pg.evaluate("()=>{window.__aiReply=b=>b&&b.kind==='tts'?{error:'off'}:null;}")
        box.fill("one more line"); box.press("Enter"); pg.wait_for_timeout(500)
        box.fill("and another one"); box.press("Enter"); pg.wait_for_timeout(500)
        sent2 = pg.evaluate("()=>(window.__ai||[]).filter(b=>b&&b.kind==='tts').map(b=>b.text)")
        said = pg.evaluate("()=>window.__said")
        chk("no cloud voice set up: asked once, then the device voice only", "one more line" in sent2 and "and another one" not in sent2 and said[-1][0] == "and another one", str(sent2) + str(said[-2:]))
        if c.mobile: c.press(c.btn("Close the chat")); pg.wait_for_timeout(300)
        c.press(c.btn("Open the chat")); pg.wait_for_timeout(1100)   # on a phone the window waits a moment for the keyboard (12-chatview.js)
        chk("the CHAT button opens the window with the message", wait_seen(pg, pg.locator("#chatList").get_by_text("hello from the blind test"), 4000) and seen(pg.get_by_text("Chat", exact=True)))
        c.press(c.btn("Close the chat")); pg.wait_for_timeout(400)
        chk("the chat window closes again" + ("" if c.mobile else ", the field stays"), not seen(pg.locator("#chatList")) and (seen(box) != c.mobile) and seen(c.btn("Open the chat")))
        c.press(c.btn("Help")); pg.wait_for_timeout(800)
        chk("? opens help panel", seen(pg.locator(".wscene")) and pg.get_by_role("heading", name="Make a wish").count() == 1)
        for n in ["Got it", "Close", "×"]:
            if seen(c.btn(n)): c.press(c.btn(n)); pg.wait_for_timeout(500); break
        chk("no Avatar button at the top (the outfit lives in the cottage wardrobe)", not seen(c.btn("Avatar")))
        c.home()  # new people start as visitors; the wardrobe is in their own cottage
        pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(2000)
        # tap the wardrobe on the right wall of the cottage, like a person would
        pg.mouse.click(*pg.evaluate("()=>window.__hf.screen('ward')"))   # a walk through the whole room first
        chk("the wardrobe opens the outfit editor", wait_seen(pg, pg.get_by_role("heading", name=re.compile("wardrobe", re.I)), 8000) and
            seen(c.btn("Surprise me")))
        # the whole screen is the wardrobe (Sisi, 30 Dec 2026): eight kinds on its two doors, their things on the paper below
        tab = lambda n: pg.get_by_role("tab", name=n, exact=True)
        kinds = ("You", "Hair", "Hats", "Extras", "Tops", "Coats", "Bottoms", "Shoes")
        chk("eight kinds hang on the doors", all(seen(tab(n)) for n in kinds))
        def put_on(kind, name):
            c.press(tab(kind)); pg.wait_for_timeout(200); it = pg.locator(f'.wxit[aria-label="{name}"]')
            if it.count(): c.press(it); pg.wait_for_timeout(200)
            return it.count() == 1 and "on" in (it.get_attribute("class") or "").split()
        chk("a hoodie goes on with one tap, its colours right below", put_on("Tops", "Hoodie") and pg.locator(".wxit").count() >= 8 and pg.locator(".wxdabs button").count() >= 8)
        chk("Y2K top: a star cami", pg.locator('.wxit[aria-label="Star cami"]').count() == 1)
        chk("the dress goes on", put_on("Bottoms", "Dress"))
        chk("picking a top takes the dress off, so you see the top", put_on("Tops", "Stripes") and (c.press(tab("Bottoms")) or True) and pg.locator('.wxit.on[aria-label="Dress"]').count() == 0)
        chk("the fur coat goes on, a shrug next to it", put_on("Coats", "Fur coat") and pg.locator('.wxit[aria-label="Shrug"]').count() == 1)
        chk("tall black boots", put_on("Shoes", "Tall boots"))
        chk("a knitted bobble hat", put_on("Hats", "Bobble hat"))
        chk("sunglasses leave the hat on", put_on("Extras", "Sunglasses") and (c.press(tab("Hats")) or True) and pg.locator('.wxit.on[aria-label="Bobble hat"]').count() == 1)
        c.press(tab("You")); pg.wait_for_timeout(200)
        chk("You: girl or boy, skin and name", seen(c.btn("Girl")) and pg.locator(".wxdabs button").count() == 6 and seen(pg.locator("#nm")))
        out = pg.evaluate("""()=>{const R=[...document.querySelectorAll('#creator .wxcat,#creator .wxcat span,#wTray button,#nm,#rnd,#creator .mx')].filter(e=>e.offsetParent).map(e=>e.getBoundingClientRect());
            return R.filter(r=>r.left<-1||r.top<-1||r.right>innerWidth+1||r.bottom>innerHeight+1).length}""")
        chk("everything is on the screen without scrolling", out == 0, str(out))
        c.press(pg.locator("#creator .mx"))
        pg.wait_for_timeout(800)
        c.menu(); c.press(c.btn("Garden", exact=False)); pg.wait_for_timeout(1500)
        c.press(c.btn("Friends")); pg.wait_for_timeout(800)
        chk("Friends opens the friend book", seen(pg.get_by_role("heading", name="Friends", exact=True)) and
            seen(pg.get_by_text("Sisi", exact=True)))
    finally:
        c.close()


# 14 ----------------------------------------------------------------------------
def seesaw(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter()
        # down to the lower garden (players walk there; the "Skills" button at the top is gone since 6 Dec)
        chk("there is no 'Skills' button at the top any more", pg.locator("#bJump").is_hidden())
        pg.evaluate("()=>window.__toLower()"); pg.wait_for_timeout(1500)
        spot = lambda: tuple(pg.evaluate("()=>window.__seesawSpot()"))
        prev = None   # wait until the view has stopped scrolling (slow when the test machine is busy), then tap
        for _ in range(30):
            cur = spot()
            if prev and abs(cur[0] - prev[0]) < 1 and abs(cur[1] - prev[1]) < 1: break
            prev = cur; pg.wait_for_timeout(250)
        c.point(*spot())
        sat = wait_text_fn(pg, lambda: pg.evaluate("()=>window.__ws()") is not None, 25000)   # slow when the test machine is busy
        chk(("tap" if c.mobile else "click") + " on the seesaw walks there and sits down", sat)
        if not sat: return
        pg.wait_for_timeout(700)
        a0 = pg.evaluate("()=>window.__ws().a")
        c.point(*spot()); pg.wait_for_timeout(250)
        a1 = pg.evaluate("()=>window.__ws().a")
        chk("a tap on the seesaw pushes off: the end goes up", a0 is not None and a1 is not None and abs(a1 - a0) > .1, f"{a0} -> {a1}")
        pg.wait_for_timeout(1500)
        chk("alone, the end comes down again", abs(pg.evaluate("()=>window.__ws().a") - a0) < .05)
        c.point(*tuple(pg.evaluate("()=>window.__garden(112,378)"))); pg.wait_for_timeout(800)
        chk("a tap on the grass gets you off", pg.evaluate("()=>window.__ws()") is None)
    finally:
        c.close()


# 15 ----------------------------------------------------------------------------
# An older copy of the garden in this browser (the plant was composted on the phone meanwhile) and a slow server:
# whatever the game does in the first moments must never write that old copy over the newer one on the server.
SISI = "b813b566-08f0-40c8-b392-6cc38a770940"
def stale_copy(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.context.add_init_script("""(()=>{try{if(sessionStorage.getItem('seeded'))return;sessionStorage.setItem('seeded','1');
          const old=Date.now()-3*3600e3;localStorage.setItem('garden-uid','%s');
          localStorage.setItem('sisis-garden-v2',JSON.stringify({v:2,name:'Sisi',created:true,saved:old,look:{},notes:{},skills:[],
            projects:[{id:'p0',slot:0,code:'HIPPOCRATES',progress:40,w:80,t:old},{id:'lz',slot:4,code:'LAOZI',progress:30,w:80,t:old}],
            fo:{log:[],run:{s:old,d:180*60000,end:old+180*60000,left:0,l:'Focus',p:''}}}));}catch(e){}
          window.__readDelay=1500;})()""" % SISI)
        def slow(route):
            r = route.fetch(); t = r.text(); a = "then(res,rej){let out;if(single){"
            t = t.replace(a, "then(res,rej){if(single&&window.__readDelay&&/garden$/.test(f.path)){const d=window.__readDelay;window.__readDelay=0;"
                             "return new Promise(z=>setTimeout(z,d)).then(()=>this.then(res,rej));}let out;if(single){", 1)
            route.fulfill(response=r, body=t)
        c.context.route("**/supabase.js", slow)
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(4500)
        codes = pg.evaluate("(id)=>{const d=(window.__store['data/users/'+id+'/garden']||{}).data||{};return (d.projects||[]).map(p=>p.code).join()}", SISI)
        chk("an old copy in this browser does not overwrite the newer garden on the server", "LAOZI" not in codes and "PLATO" in codes, codes)
        chk("and the composted plant does not come back here", "LAOZI" not in (pg.evaluate("()=>window.__homeCodes()") or ""))
    finally:
        c.close()


# 16 ----------------------------------------------------------------------------
# The garden is open here, and meanwhile it is saved on another device (PLATO composted there). When this tab saves
# next, it must not write its older garden back: the other device's version wins and shows up here.
CAS_MOCK = """window.__rpc=Object.assign(window.__rpc||{},{save_doc_if:({p_path,p_data,p_expect})=>{window.__casCalls=(window.__casCalls||0)+1;
  const r=window.__store[p_path],cur=r&&r.data?r.data.saved:null;
  if(r&&p_expect!=null&&cur!==p_expect&&cur!==p_data.saved)return {data:{ok:false,saved:cur},error:null};
  window.__store[p_path]={path:p_path,data:JSON.parse(JSON.stringify(p_data))};return {data:{ok:true},error:null};}});"""
def other_device(pw, chk, device, cas=False):
    c = Ctx(pw, device); pg = c.pg
    try:
        if cas: c.context.add_init_script(CAS_MOCK)   # the database function save_doc_if is installed
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3500)
        chk("own garden with PLATO to start with", "PLATO" in (pg.evaluate("()=>window.__homeCodes()") or ""))
        pg.evaluate("""(id)=>{const r=window.__store['data/users/'+id+'/garden'];const d=JSON.parse(JSON.stringify(r.data));
          d.projects=d.projects.filter(p=>p.code!=='PLATO');d.saved=Date.now()+1000;r.data=d;}""", SISI)
        pg.evaluate("()=>window.__saveNow()")   # a change here saves (the plants that used to be watered are gone from the screen)
        pg.wait_for_timeout(3500)
        codes = pg.evaluate("(id)=>((window.__store['data/users/'+id+'/garden']||{}).data.projects||[]).map(p=>p.code).join()", SISI)
        chk("the older garden here is not written over the other device's", "PLATO" not in codes, codes)
        chk("the other device's version shows here, with a short note", "PLATO" not in (pg.evaluate("()=>window.__homeCodes()") or "") and seen(pg.get_by_text(re.compile("changed on another device"))))
        if cas: chk("the check ran inside the database", (pg.evaluate("()=>window.__casCalls||0") or 0) > 0)
    finally:
        c.close()


# if the database function breaks, the garden still saves (the game falls back to checking first, then writing)
def cas_broken(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.context.add_init_script("window.__rpc=Object.assign(window.__rpc||{},{save_doc_if:()=>({data:null,error:{message:'boom'}})});")
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3500)
        before = pg.evaluate("(id)=>(window.__store['data/users/'+id+'/garden']||{}).data.saved", SISI)
        pg.evaluate("()=>window.__saveNow()"); pg.wait_for_timeout(3500)
        after = pg.evaluate("(id)=>(window.__store['data/users/'+id+'/garden']||{}).data.saved", SISI)
        chk("with a broken database check the garden still saves", after and before and after > before, f"{before} -> {after}")
    finally:
        c.close()


# coins on two devices (Sisi, 17 Dec 2026: André sold a lot and had 8 coins): another device saves coins meanwhile;
# this tab must not write its old coins over them, and both changes count
def coins_two(pw, chk, device, cas=True):
    c = Ctx(pw, device); pg = c.pg
    try:
        if cas: c.context.add_init_script(CAS_MOCK)
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3500)
        path = "gardens/" + SISI + "/x/coins"
        srv = lambda: pg.evaluate("(p)=>((window.__store[p]||{}).data||{}).n", path)
        here = lambda: pg.evaluate("()=>window.__veg_state().coins")
        n0 = here()
        chk("the coins here are the server's", n0 == srv() and n0 > 0, f"{n0} {srv()}")
        pg.evaluate("(p)=>{const r=window.__store[p];const d=JSON.parse(JSON.stringify(r.data));d.n+=100;d.v+=50;d.saved=(d.saved||0)+777;r.data=d;}", path)   # the other device sold for 100
        pg.evaluate("(n)=>window.__vgCoins(n+5)", n0); pg.wait_for_timeout(1500)
        chk("both count on the server: 100 there + 5 here", srv() == n0 + 105, f"{n0} -> {srv()}")
        chk("and here", here() == n0 + 105, here())
        pg.evaluate("(p)=>{const r=window.__store[p];const d=JSON.parse(JSON.stringify(r.data));d.n+=20;d.saved=(d.saved||0)+999;r.data=d;}", path)   # sold on the phone while this tab was in the background
        pg.evaluate("()=>document.dispatchEvent(new Event('visibilitychange'))"); pg.wait_for_timeout(1500)
        chk("coming back to the tab shows the other device's coins", here() == n0 + 125 and pg.evaluate("()=>document.getElementById('coinN').textContent") == str(n0 + 125), here())
        pg.evaluate("(n)=>window.__vgCoins(n+110)", n0); pg.wait_for_timeout(1500)
        chk("spending here saves the right amount", srv() == n0 + 110, srv())
    finally:
        c.close()


# 17 ----------------------------------------------------------------------------
# fishing: tap the pond, wait for the bite, tap; then a card says how many taps it takes (and how much time is left);
# tapping fast lands the fish
def fishing(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__toLower()"); pg.wait_for_timeout(1500)   # players walk down; the test jumps
        c.point(*tuple(pg.evaluate("()=>window.__garden(150,562)")))
        bit = wait_text_fn(pg, lambda: pg.evaluate("()=>window.__fishPh()") == "bite", 20000)
        chk("walk onto the dock, cast, and a fish bites", bit)
        if not bit: return
        chk("the phone tugs when it bites (Sisi, 24 Dec 2026)", "bite" in pg.evaluate("()=>window.__beats()"))
        vw, vh = pg.evaluate("()=>[innerWidth,innerHeight]")
        c.point(vw / 2, vh / 2)
        card = pg.get_by_text(re.compile(r"^(TAP|CLICK) ×\d+$"))
        shown = wait_seen(pg, card, 2000)
        txt = card.inner_text() if shown else ""
        m = re.search(r"(TAP|CLICK) ×(\d+)", txt)
        chk("a small tag above the head says how often to " + ("tap" if c.mobile else "click") + ", with a bar for the time left", shown and m is not None and m.group(1) == ("TAP" if c.mobile else "CLICK"), txt)
        if not m: return
        n0 = int(m.group(2))
        for _ in range(3): c.point(vw / 2, vh / 2); pg.wait_for_timeout(60)
        n1 = int(re.search(r"×(\d+)", card.inner_text()).group(1))
        chk("the number counts down with every tap", n1 < n0, f"{n0} -> {n1}")
        for _ in range(n1 + 6):
            if not pg.evaluate("()=>window.__fishPh()") == "fight": break
            c.point(vw / 2, vh / 2); pg.wait_for_timeout(45)
        pg.wait_for_timeout(900)
        chk("tapping fast lands the fish (the card goes away)", not seen(card) and pg.evaluate("()=>window.__fishPh()") in ("reel", "show"))
    finally:
        c.close()


# --- the egg: one shared egg in the garden, every tap from anyone counts it down --------
def egg(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter()
        # another player has already tapped 1,200 times
        pg.evaluate("()=>{window.__store['gardens/friend-egg/x/egg']={path:'gardens/friend-egg/x/egg',data:{n:1200}};}")
        open_game(c, "egg")
        chk("the egg lies in the garden: a tap opens it", wait_seen(pg, pg.locator("#eggCv"), 9000))
        if not seen(pg.locator("#eggCv")): return
        pg.wait_for_timeout(1000)
        cues = pg.evaluate("()=>window.__cues||[]")
        chk("opening a window plays the open sound", "open" in cues, str(cues))
        cv = pg.locator("#eggCv")
        chk("The Egg opens with the egg and how to play", seen(cv) and seen(pg.get_by_text("Tap the egg", exact=False)))
        total = wait_text_fn(pg, lambda: pg.locator("#eggAll").inner_text() == "1,200", 4000)
        chk("other players' taps count too (1,200 in total, 1 other player)",
            total and "1 other" in pg.locator("#eggWho").inner_text(), pg.locator("#eggAll").inner_text() + " " + pg.locator("#eggWho").inner_text())
        left0 = pg.evaluate("()=>window.__eggLeft()")
        chk("the counter starts at 1,000,000 minus everyone's taps", left0 == 1000000 - 1200, str(left0))
        b = cv.bounding_box()
        for _ in range(5):
            c.point(b["x"] + b["width"] / 2, b["y"] + b["height"] * 0.55); pg.wait_for_timeout(150)
        pg.wait_for_timeout(300)
        left1 = pg.evaluate("()=>window.__eggLeft()")
        chk(("tapping" if c.mobile else "clicking") + " the egg 5 times counts it down by 5",
            left1 == left0 - 5 and pg.locator("#eggMe").inner_text() == "5", f"{left0} -> {left1}, me={pg.locator('#eggMe').inner_text()}")
        c.press(c.btn("Close")); pg.wait_for_timeout(1200)
        saved = pg.evaluate("()=>{for(const k in window.__store){if(/^gardens\\/[^/]+\\/x\\/egg$/.test(k)&&k.indexOf('friend-egg')<0)return (window.__store[k].data||{}).n;}return null;}")
        chk("closing saves my taps for everyone", saved == 5 and not seen(cv), str(saved))
        chk("closing a window plays the close sound", (pg.evaluate("()=>window.__cues||[]") or [""])[-1] == "close", str(pg.evaluate("()=>window.__cues")))
    finally:
        c.close()


# --- the sports car (sprite-stacked, fake 3D): get in, drive, get out -------------------------------------
def drive(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(800)   # home opens on the farm: up to the cottage
        x, y = pg.evaluate("()=>window.__carSpot()")
        vh = pg.evaluate("()=>innerHeight")
        chk("Sisi's sports car stands in her garden", 0 < y < vh, f"{x},{y} of {vh}")
        c.point(x, y)
        got = wait_text_fn(pg, lambda: pg.evaluate("()=>window.__drive()") is not None, 12000)
        chk("tap the car: you walk over and get in", got)
        if not got: return
        if c.mobile:
            c.point(*pg.evaluate("()=>window.__garden(90,290)"))
            moved = wait_text_fn(pg, lambda: (pg.evaluate("()=>window.__drive()") or {}).get("x", 999) < 130, 7000)
            chk("tap somewhere: the car drives there", moved, str(pg.evaluate("()=>window.__drive()")))
        else:
            pg.keyboard.down("ArrowLeft"); pg.wait_for_timeout(1400); pg.keyboard.up("ArrowLeft"); pg.wait_for_timeout(300)
            d = pg.evaluate("()=>window.__drive()")
            chk("the arrow keys drive the car", bool(d) and d["x"] < 175, str(d))
        d = pg.evaluate("()=>window.__drive()")
        if c.mobile: c.point(*pg.evaluate("(d)=>window.__garden(d.x,d.y-6)", d))
        else: pg.keyboard.press("Space")
        pg.wait_for_timeout(700)
        chk("get out again (" + ("tap the car" if c.mobile else "space") + ")", pg.evaluate("()=>window.__drive()") is None)
    finally:
        c.close()



# --- shop toys: the bubble blaster and the campfire ---------------------------------------------------------
def toys(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    T = lambda: pg.evaluate("()=>window.__toys()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(800)   # home opens on the farm: up to the cottage
        # the campfire (upper garden)
        c.point(*pg.evaluate("()=>window.__fireSpot()"))
        sat = wait_text_fn(pg, lambda: T()["seat"] is not None, 12000)
        chk("tap the campfire: you sit down on a log with a marshmallow", sat and T()["mallow"] == 0, str(T()))
        if not sat: return
        golden = wait_text_fn(pg, lambda: T()["mallow"] >= 1, 6000)
        chk("the marshmallow toasts over the fire", golden, str(T()))
        if c.mobile: c.point(*pg.evaluate("()=>window.__fireSpot()"))
        else: pg.keyboard.press("Space")
        pg.wait_for_timeout(200)
        chk("eat it (" + ("tap the fire" if c.mobile else "space") + ")", T()["mallow"] == -1 and T()["seat"] is not None, str(T()))
        if c.mobile:
            x, y = pg.evaluate("()=>window.__fireSpot()"); c.point(x + 120, y + 60)
        else: pg.keyboard.press("ArrowDown")
        pg.wait_for_timeout(500)
        chk("get up again (" + ("tap the grass" if c.mobile else "arrow key") + ")", T()["seat"] is None, str(T()))
        # the bubble blaster (lower garden)
        pg.evaluate("()=>window.__toLower()"); pg.wait_for_timeout(1500)   # players walk down; the test jumps
        c.point(*pg.evaluate("()=>window.__gunSpot()"))
        got = wait_text_fn(pg, lambda: T()["gun"], 12000)
        chk("tap the crate: you walk over and pick up the bubble blaster", got)
        if not got: return
        pg.wait_for_timeout(600)
        chk("bubbles float out while you hold it", T()["bubs"] > 0, str(T()))
        n0 = T()["bubs"]
        if c.mobile: c.point(*T()["me"])
        else: pg.keyboard.press("Space")
        pg.wait_for_timeout(150)
        chk("a big burst (" + ("tap yourself" if c.mobile else "space") + ")", T()["bubs"] >= n0 + 10, f"{n0} -> {T()['bubs']}")
        c.point(*pg.evaluate("()=>window.__gunSpot()"))
        chk("tap the crate again: you put it back", wait_text_fn(pg, lambda: not T()["gun"], 10000))
    finally:
        c.close()


# --- the kitchen: a second room in the cottage, through the door on the right -------------------------------
def kitchen(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    K = lambda: pg.evaluate("()=>window.__kitchen()")
    room = lambda x, y: pg.evaluate("([x,y])=>window.__room(x,y)", [x, y])
    try:
        c.enter()
        pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(2000)
        c.point(*room(204, 111))
        inside = wait_text_fn(pg, lambda: (K() or {}).get("room") == 1, 9000)
        chk(("tap" if c.mobile else "click") + " the doorway on the right: you walk into the kitchen", inside, str(K()))
        if not inside: return
        c.point(*room(76, 60))
        chk("tap the stove: an egg goes in the pan", wait_text_fn(pg, lambda: K()["egg"], 7000), str(K()))
        chk("when it is done it lands on a plate on the table", wait_text_fn(pg, lambda: K()["plate"], 7000), str(K()))
        c.point(*room(100, 40))
        chk("tap the kettle: tea, a mug appears on the table", wait_text_fn(pg, lambda: K()["mug"], 8000), str(K()))
        c.point(*room(180, 50))
        chk("tap the fridge: it opens", wait_text_fn(pg, lambda: K()["fridge"], 7000), str(K()))
        c.point(*room(106, 140))
        chk("tap the table: you sit down on a chair", wait_text_fn(pg, lambda: K()["seat"] is not None, 8000), str(K()))
        c.point(*room(134, 60))
        washed = wait_text_fn(pg, lambda: not K()["plate"] and not K()["mug"], 8000)
        chk("tap the sink: you get up and wash up (plate and mug are gone)", washed and K()["seat"] is None, str(K()))
        c.point(*room(4, 111))
        chk("the doorway on the left leads back to the living room", wait_text_fn(pg, lambda: (K() or {}).get("room") == 0, 9000), str(K()))
    finally:
        c.close()


# --- visitors: animals drop by, the mailbox holds letters only -------------
def visitors(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    Z = lambda: pg.evaluate("()=>window.__zooState()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(600)   # home opens on the farm: walk up to the cottage
        ok = wait_text_fn(pg, lambda: Z()["t"] > 0, 8000)
        chk("the mailbox by the cottage starts with a welcome letter", ok and any(m["k"] == "h" for m in Z()["m"]), str(Z())[:200])
        # an animal turns up: a hedgehog by the compost; seeing it counts the visit, a tap makes it hop
        pg.evaluate("()=>{window.__zooForce=['hedgehog'];}")
        counted = wait_text_fn(pg, lambda: (Z()["a"].get("hedgehog") or {}).get("n", 0) >= 1, 9000)
        chk("a hedgehog turns up and is counted", counted, str(Z()["a"]))
        sp = pg.evaluate("()=>window.__zooSpot('hedgehog')")
        if sp: c.point(*sp); pg.wait_for_timeout(300)
        # time passes: animals come by while you are away, but they write no letters any more (Sisi, 15 Dec 2026: "zu viele Briefe")
        n = pg.evaluate("()=>{window.__zooForce=null;return window.__zooBack(48)}")
        chk("after two days away: no animal letters", all(m["k"] == "h" for m in Z()["m"]), str(Z()["m"])[:200])
        c.point(*pg.evaluate("()=>window.__mailSpot()"))
        opened = wait_seen(pg, pg.locator("#mailM .mlt").first, 4000)
        chk("tap the mailbox: only the welcome letter", opened and pg.locator("#mailM .mlt:not(.mlw)").count() == 1)
        if not opened: return
        chk("no album and no tabs in the mailbox (Sisi, 24 Dec 2026)", pg.locator("#mailM .tabs").count() == 0 and "album" not in pg.locator("#mailM").inner_text().lower())
        c.press(pg.locator("#mailM .mx"))
        chk("close: back in the garden", not seen(pg.locator("#mailM .mltl")))
    finally:
        c.close()


# --- the tractor on the farm: climb in, drive, get out; it stays where you parked it -----------------------
def tractor(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg; T = lambda k: pg.evaluate("(k)=>window.__trac[k]()", k)
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(800)
        x, y = T("spot"); vw, vh = pg.evaluate("()=>[innerWidth,innerHeight]")
        chk("the tractor stands on the farm, in view", 0 < x < vw and 0 < y < vh, f"{x},{y}")
        a0 = T("at"); c.point(x, y)
        got = wait_text_fn(pg, lambda: T("on"), 12000)
        chk("tap the tractor: you walk over and climb in", got)
        if not got: return
        if c.mobile: c.point(*pg.evaluate("()=>window.__garden(70,870)")); pg.wait_for_timeout(5000)
        else: pg.keyboard.down("ArrowUp"); pg.wait_for_timeout(700); pg.keyboard.up("ArrowUp"); pg.wait_for_timeout(300)
        n = pg.evaluate("()=>window.__beats().filter(k=>k==='trac').length"); pg.wait_for_timeout(500)
        chk("the phone putters while it drives, and is still when it stands", n >= 4 and pg.evaluate("()=>window.__beats().filter(k=>k==='trac').length") == n, str(n))
        m = T("me"); chk("it drives where you want", T("on") and abs(m[0] - a0[0]) + abs(m[1] - a0[1]) > 30, str(m))
        # nobody stands on a tree's crown (Sisi, 24 Dec 2026): a tap on the big tree at the right goes in front of it, wheels off the trunk and the beds
        tree = pg.evaluate("()=>window.__trees().filter(f=>f[0]>200&&f[1]<236&&f[2]>620&&f[2]<670)[0]")
        chk("the farm's trees have a foot", bool(tree), str(tree))
        if tree and c.mobile:
            pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(500)
            for _ in range(2): c.point(*pg.evaluate("(f)=>window.__garden(f[0]-12,f[2]-20)", tree)); pg.wait_for_timeout(5000)
            m = T("me"); chk("a tap on a crown: the tractor stops in front of the tree, not on it", T("on") and m[1] >= tree[2], f"{m} {tree}")
        ms = [pg.evaluate("([x,y])=>window.__trac.planMs(x,y)", p) for p in ([60, 560], [120, 290], [60, 250])]
        chk("planning a way does not freeze the game (it took 3 to 10 s)", max(ms) < 800, str(ms))
        hit = pg.evaluate("()=>window.__trac.tight(70,730)"); chk("no driving over a bed", hit, str(hit))
        # nothing solid is ever under any part of it (Sisi, 24 Dec 2026: "auf den Springbrunnen fahren")
        on = {k: pg.evaluate("([x,y])=>window.__rig(x,y)", p) for k, p in dict(fountain=[92, 258], pool=[140, 372], jetty=[120, 548], slide=[180, 172], fence=[60, 955]).items()}
        chk("not even its nose fits on the fountain, pool, jetty, slide or fence", all(on.values()), str(on))
        chk("the gate, the path and the meadow stay open to it", not any(pg.evaluate("([x,y])=>window.__rig(x,y)", p) for p in ([120, 410], [135, 440], [120, 300], [225, 600])))
        if c.mobile: c.point(*T("spot"))
        else: pg.keyboard.press("Space")
        pg.wait_for_timeout(700)
        m = T("me") if T("on") else m
        a1 = T("at"); chk("get out again, it stays parked there", not T("on") and abs(a1[0] - m[0]) + abs(a1[1] - m[1]) < 40, f"{m} {a1}")
        me = T("me"); chk("you stand beside it", 5 < abs(me[0] - a1[0]) + abs(me[1] - a1[1]) < 40, str(me))
        pg.wait_for_timeout(2500); pg.reload(); pg.wait_for_timeout(3500)
        chk("after a reload it is still parked there", T("at") == a1, f"{a1} {T('at')}")
    finally:
        c.close()


# --- the tractor's tools (25 Dec 2026, André's wish): tap a bed from the seat; harvester, seeder and plough hang on by themselves
def tractor_tools(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg; T = lambda k: pg.evaluate("(k)=>window.__trac[k]()", k)
    st = lambda: pg.evaluate("()=>window.__fieldState()"); job = lambda: pg.evaluate("()=>window.__field()")
    plot = lambda i: c.point(*pg.evaluate("(i)=>window.__vegSpot(i)", i))
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("""()=>{window.__firstSet(9);window.__fieldBeds(3,400);for(let i=0;i<36;i++)window.__vegUnsow(i,400);
          for(let i=0;i<12;i++)window.__vegPut(i,'carrot',i===4?1000:9e8);window.__area('farm');}"""); pg.wait_for_timeout(800)
        c.point(*T("spot"))
        if not wait_text_fn(pg, lambda: T("on"), 12000): chk("in the tractor", False); return
        # harvest: one tap, both beds of the row, only what is ripe
        plot(1); chk("a tap on a ripe plot hangs the harvester on", wait_text_fn(pg, lambda: (job() or {}).get("ph") == "work", 12000), str(job()))
        chk("one drive harvests the whole row", wait_text_fn(pg, lambda: job() is None, 15000), str(job()))
        s = st(); chk("11 carrots are in the crate, the young one still grows", s["b"].get("carrot") == 11 and [i for i, q in enumerate(s["p"]) if q] == [4], str(s))
        chk("then it waits on the path, not in a bed", T("on") and not pg.evaluate("()=>window.__rig(...window.__trac.me())"), str(T("me")))
        # sow: the seed card once, then the row
        n0 = st()["c"]; plot(6)
        chk("a tap on an empty plot opens the seeds for the row", wait_seen(pg, pg.locator('#vegL.vgtray[aria-label="Plant 11 seeds"]'), 4000))
        c.press(pg.locator('#vegM .vegs[data-k="radish"]'))
        chk("the seeder drives", wait_text_fn(pg, lambda: (job() or {}).get("k") == 2, 3000), str(job()))
        chk("the seeder comes to an end", wait_text_fn(pg, lambda: job() is None, 18000), str(job()))
        s = st(); chk("eleven radishes are sown and paid", s["p"][:12].count("radish") == 11 and s["c"] < n0, str(s))
        # plough: the next lot, paid when it is done
        n0 = s["c"]; c.point(*pg.evaluate("()=>window.__vegBuildSpot()"))
        chk("the next lot asks before it costs anything", wait_text(pg, r"Plough it", 4000) and st()["c"] == n0)
        c.press(pg.locator('#vegM .vegs[data-k="build"]'))
        chk("the plough drives", wait_text_fn(pg, lambda: (job() or {}).get("k") == 3, 3000), str(job()))
        chk("the plough makes the new bed", wait_text_fn(pg, lambda: job() is None, 18000) and st()["n"] == 4 and st()["c"] == n0 - 240, str(st()))
        # getting out in the middle of the work never leaves the tractor in a bed
        pg.evaluate("()=>{for(let i=12;i<24;i++)window.__vegPut(i,'carrot',9e8);}"); pg.wait_for_timeout(1500); plot(13)
        wait_text_fn(pg, lambda: (job() or {}).get("ph") == "work", 12000); pg.keyboard.press("Space"); pg.wait_for_timeout(500)
        chk("getting out while it works: parked beside the beds", not T("on") and not pg.evaluate("()=>window.__solid(...window.__trac.me())"), f"{T('at')} {T('me')}")
    finally:
        c.close()


def tractor_mochi(pw, chk, device):
    """Driving into Mochi (Sisi, 24 Dec 2026: a gag): the tractor bounces back, Mochi spits, then trots off and you drive on."""
    c = Ctx(pw, device); pg = c.pg; T = lambda k: pg.evaluate("(k)=>window.__trac[k]()", k)
    gag = lambda: pg.evaluate("()=>window.__alpGag()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(800)
        c.point(*T("spot"))
        if not wait_text_fn(pg, lambda: T("on"), 12000): chk("in the tractor", False); return
        pg.evaluate("()=>{window.__alpSpot();window.__alpBeside(70);}"); pg.wait_for_timeout(1500)
        if c.mobile: c.point(*pg.evaluate("()=>window.__alpBeside(70)"))
        else: pg.keyboard.down("ArrowRight")
        hit = wait_text_fn(pg, lambda: gag() is not None, 4000)
        if not c.mobile: pg.keyboard.up("ArrowRight")
        chk("drive into Mochi: something happens", hit, str(gag()))
        x0 = T("me")[0]; pg.wait_for_timeout(450)
        chk("the tractor bounces back", T("me")[0] < x0 + 1, f"{x0} {T('me')}")
        chk("Mochi spits and it lands", wait_text_fn(pg, lambda: (gag() or {}).get("ph", 0) >= 2 and gag()["spit"], 3000), str(gag()))
        chk("then it is over and you still sit in the tractor", wait_text_fn(pg, lambda: gag() is None, 8000) and T("on"))
        # Mochi is solid (Sisi, 24 Dec 2026): keep pushing, also right after the gag, and you are never inside it
        pg.evaluate("()=>{window.__inn=0;const f=()=>{if(window.__alpIn())window.__inn++;if(window.__inn>=0)requestAnimationFrame(f)};window.__alpBeside(70);f();}")
        if c.mobile:
            for _ in range(6): c.point(*pg.evaluate("()=>window.__alpPt(50)")); pg.wait_for_timeout(1000)
        else:
            pg.keyboard.down("ArrowRight"); pg.wait_for_timeout(6000); pg.keyboard.up("ArrowRight")
        chk("you never drive through Mochi", pg.evaluate("()=>window.__inn") == 0, str(pg.evaluate("()=>window.__inn")))
    finally:
        c.close()


def gags(pw, chk, device):
    """Little surprises (10-gags.js, Sisi, 30 Dec 2026): bees, a nest, Mochi with your hat, the mole, the ice thief, the frog, the bush."""
    c = Ctx(pw, device); pg = c.pg; errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    G = lambda k=None: pg.evaluate("(k)=>window.__gag(k)", k); T = lambda k: pg.evaluate("(k)=>window.__trac[k]()", k)
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(800)
        # the mole: three taps, then the white flag
        G("mole")
        for n in range(1, 4):
            chk(f"the mole is up ({n})", wait_text_fn(pg, lambda: (G()["mole"] or {}).get("ph") == "up", 4000)); pg.wait_for_timeout(250)
            c.point(*G()["mole"]["at"]); chk(f"tapped he ducks ({n})", wait_text_fn(pg, lambda: (G()["mole"] or {}).get("n") == n, 1500), str(G()["mole"]))
        chk("no seed card opened", pg.evaluate("()=>!document.querySelector('.vgtray.show')"))
        chk("then he is gone", wait_text_fn(pg, lambda: G()["mole"] is None, 8000))
        # the old boot
        G("boot"); chk("the frog hops out of the boot", wait_text_fn(pg, lambda: G()["frog"] == 1, 4000)); chk("and is away", wait_text_fn(pg, lambda: G()["frog"] is None, 3000))
        # tractor into a tree, then into the hive, with ordinary taps from the seat
        c.point(*T("spot"))
        if not wait_text_fn(pg, lambda: T("on"), 12000): chk("in the tractor", False); return
        a, b, f = [q for q in G()["tree"] if q[0] > 150 and 600 < q[2] < 700][0]
        pg.evaluate("([x,y])=>window.__rigPut(x,y)", [a - 60, f + 6]); pg.wait_for_timeout(1500)
        c.point(*pg.evaluate("([x,y])=>window.__garden(x,y)", [(a + b) / 2, f - 8]))
        chk("drive to the tree: a nest lands on your head", wait_text_fn(pg, lambda: G()["nest"] == 1, 9000), str(G()["nest"]))
        hx, hy = G()["hive"]; pg.evaluate("([x,y])=>window.__rigPut(x,y)", [hx + 70, hy + 12]); pg.wait_for_timeout(1500)
        c.point(*pg.evaluate("([x,y])=>window.__garden(x,y)", [hx, hy - 12]))
        chk("drive to the hive: the bees come", wait_text_fn(pg, lambda: G()["bee"] == 0, 9000), str(G()["bee"]))
        chk("a red nose, and the bees go home", wait_text_fn(pg, lambda: G()["sore"], 12000) and wait_text_fn(pg, lambda: G()["bee"] is None, 10000))
        chk("you can drive on", T("on"))
        # the bush in the forest
        pg.evaluate("()=>window.__scene('forest')"); pg.wait_for_timeout(2500); G("bush")
        if wait_text_fn(pg, lambda: G()["bush"] is not None, 3000):
            for _ in range(20):   # the view still glides after coming in: tap once it stands
                p = G()["bush"]["at"]; pg.wait_for_timeout(350)
                if G()["bush"]["at"] == p: break
            c.point(*G()["bush"]["at"])
            chk("a tap and the bush runs off", wait_text_fn(pg, lambda: (G()["bush"] or {"st": "run"})["st"] == "run", 3000)); chk("and is gone", wait_text_fn(pg, lambda: G()["bush"] is None, 6000))
        else: chk("the bush stands in the forest", False)
        chk("no errors", not errs, str(errs))
    finally:
        c.close()


# --- treehouse, telescope, hammock, ice cream cart -------------------------------------------------------
def whimsy(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    Wh = lambda: pg.evaluate("()=>window.__whim()")
    spot = lambda k: tuple(pg.evaluate(f"()=>window.__whimSpot('{k}')"))
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(800)   # home opens on the farm: up to the cottage
        # the treehouse: up the ladder into its own little room, lie down, back down
        c.point(*spot("tree"))
        up = wait_text_fn(pg, lambda: Wh()["room"] == 3, 12000)
        chk("tap the treehouse: you climb the ladder into the little room", up, str(Wh()))
        if up:
            chk("the treehouse has its own tune (wind chimes)", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__music().tune") == "tree", 6000), str(pg.evaluate("()=>window.__music()")))
            # the plushie shelf above the mattress: a tap makes them wiggle; on a computer the card says how many you have
            # (the claw machine is out: plushies won before stay on it, without any there is no shelf)
            pg.evaluate("()=>{window.__plushGive('frog');window.__plushGive('bunny');}"); pg.wait_for_timeout(200)
            if not c.mobile:
                pg.mouse.move(*pg.evaluate("()=>window.__treeSpot('shelf')")); pg.wait_for_timeout(500)
                tag = pg.locator(".hovtag")
                chk("point at the shelf: a card says how many plushies you have", seen(tag) and re.search(r"\d+ plushies", tag.inner_text()) is not None,
                    tag.inner_text() if seen(tag) else "")
            c.point(*pg.evaluate("()=>window.__treeSpot('shelf')")); pg.wait_for_timeout(150)
            chk(("tap" if c.mobile else "click") + " the plushie shelf: the plushies wiggle", pg.evaluate("()=>window.__treeWig()") > 0)
            c.point(*pg.evaluate("()=>window.__treeSpot('mat')"))
            chk("tap the mattress: you lie down", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__treeLie()"), 8000))
            c.point(*pg.evaluate("()=>window.__treeSpot('down')"))
            chk("the trapdoor takes you back down to the garden", wait_text_fn(pg, lambda: Wh()["room"] == -1 and not Wh()["climb"], 12000), str(Wh()))
        # the telescope: by day it is too bright, at night the real sky opens (the hour is set, so the check works at any time)
        pg.evaluate("()=>localStorage.setItem('garden-hour','13')")
        c.point(*spot("scope")); pg.wait_for_timeout(3000)
        chk("by day the telescope shows nothing (too bright)", not Wh()["sky"])
        pg.evaluate("()=>localStorage.setItem('garden-hour','22.5')")
        c.point(*spot("scope"))
        sky = wait_text_fn(pg, lambda: Wh()["sky"], 8000)
        chk("at night it opens the sky over Munich", sky)
        if sky:
            st, cap = None, ""
            for _ in range(9):   # a busy test machine draws the sky slowly, and at some hours no star is in view this way: the hook turns, look again
                pg.wait_for_timeout(600); st = pg.evaluate("()=>window.__skyStar()")
                if st: c.point(*st); pg.wait_for_timeout(400)
                cap = pg.locator("#skyCap").inner_text()
                if len(cap) > 10: break
            chk("tap a star: it says which one and its constellation", bool(st) and len(cap) > 10, cap)
            c.press(pg.locator("#skyM .mx"))
        pg.evaluate("()=>localStorage.removeItem('garden-hour')")
        # the hammock: lie down, any tap elsewhere gets you up
        c.point(*spot("ham"))
        chk("tap the hammock: you lie down in it", wait_text_fn(pg, lambda: Wh()["ham"], 12000), str(Wh()))
        x, y = spot("ice"); c.point(x + 40, y + 50); pg.wait_for_timeout(400)
        chk("tap the grass: you get up", not Wh()["ham"])
        # the ice cream cart: a cone with two scoops, three bites and it's gone
        c.point(*spot("ice"))
        got = wait_text_fn(pg, lambda: Wh()["ice"] == 2, 12000)
        chk("tap the cart: you get an ice cream with two scoops", got, str(Wh()))
        if got:
            for _ in range(3):
                if c.mobile: c.point(*Wh()["me"])
                else: pg.keyboard.press("Space")
                pg.wait_for_timeout(250)
            chk("three bites (" + ("tap yourself" if c.mobile else "space") + ") and it's eaten", Wh()["ice"] == -1, str(Wh()))
    finally:
        c.close()


# --- safety: report a chat line and block the sender, unblock in Help -----------------
def safety(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__fakeChat('troll-x','Troll','you fucking idiot');window.__fakeChat('mia-x','Mia','nice garden!');}")
        c.press(pg.locator("#chatBtn")); pg.wait_for_timeout(300)
        lines = pg.locator("#chatList .cm").all_inner_texts()
        chk("rude words in the chat are masked", any("f******" in t for t in lines) and not any("fucking" in t for t in lines), str(lines))
        c.press(pg.locator("#chatList .cm", has_text="Troll").locator(".crep"))
        form = pg.locator("#repM")
        chk("the ⋯ next to a message opens a report about that player", wait_seen(pg, pg.get_by_text("Report Troll"), 3000))
        chk("you can block them in the same step", pg.locator("#repBlk").is_checked())
        c.press(pg.locator("#repGo"))
        done = wait_seen(pg, pg.locator("#repDone"), 8000)
        chk("send: you get an answer (sent, or try again later)", done, pg.locator("#repDone").inner_text() if done else "")
        chk("Troll is blocked and their message is gone", pg.evaluate("()=>window.__blocked('troll-x')") and pg.locator("#chatList .cm", has_text="Troll").count() == 0)
        c.press(pg.locator("#repM .mx"))
        c.press(pg.get_by_role("button", name="Help")); pg.wait_for_timeout(400)
        row = pg.locator("#hBlk .hblkr", has_text="Troll")
        chk("Help lists the players you blocked", seen(row))
        if seen(row):
            c.press(row.get_by_role("button", name="Unblock")); pg.wait_for_timeout(300)
            chk("unblock: they can be seen again", not pg.evaluate("()=>window.__blocked('troll-x')"))
        c.press(pg.locator(".wscene")); pg.wait_for_timeout(300)
        chk("a tap on the wand opens nothing, also for Sisi", seen(pg.locator("#help")) and pg.locator("#ideasM").count() == 0)
        chk("Sisi has a Wishes button to her admin page", seen(pg.locator("#bWishes")) and pg.locator("#bWishes").get_attribute("href") == "admin.html")
    finally:
        c.close()


# --- Honey Maze: the whole screen is a hedge maze, new every time (Sisi, 25 Dec 2026) ----------
def honey_maze(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    H = lambda: pg.evaluate("()=>window.__hive()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        open_game(c, "hive")
        chk(("tap" if c.mobile else "click") + " the hive, then Honey Maze: the game opens", wait_text_fn(pg, lambda: H()["open"], 12000) and wait_seen(pg, pg.locator("#arcCv"), 3000))
        bb = pg.locator("#arcCv").bounding_box(); vp = pg.viewport_size
        chk("the game fills the screen to every edge", bb["x"] <= 0 and bb["y"] <= 0 and bb["x"] + bb["width"] >= vp["width"] and bb["y"] + bb["height"] >= vp["height"], str(bb))
        pg.wait_for_timeout(700); c.press(pg.locator("#arcGo"))
        chk("Fly starts a round with three hearts", wait_text_fn(pg, lambda: H()["st"] == "play" and H()["lives"] == 3, 3000), str(H()))
        pg.wait_for_timeout(900); d0, b0 = H()["dots"], H()["bee"]; way = H()["ways"][0]; dx, dy = dict(l=(-1, 0), r=(1, 0), u=(0, -1), d=(0, 1))[way]
        if c.mobile:   # a tap on a tile round the corner: the bee flies there and stops
            t = pg.evaluate("()=>{const H=__hiveG(),L=H.demo,k=L[L.length-1],r=document.getElementById('arcCv').getBoundingClientRect(),q=r.width/H.W;return {k:[k%H.M.C,Math.floor(k/H.M.C)],x:(H.ox+(k%H.M.C)*16)*q,y:(H.oy+Math.floor(k/H.M.C)*16)*q}}")
            pg.touchscreen.tap(t["x"], t["y"])
            chk("a tap on the maze: the bee flies there and stops", wait_text_fn(pg, lambda: H()["bee"] == t["k"], 4000), str((t, H())))
        else: pg.keyboard.press(dict(l="ArrowLeft", r="ArrowRight", u="ArrowUp", d="ArrowDown")[way])
        chk(("on its way" if c.mobile else "the arrow key steers the bee,") + " it gathers pollen and the hedge blooms", wait_text_fn(pg, lambda: H()["bee"] != b0 and H()["dots"] < d0 and H()["blooms"] > 0, 3000), str(H()))
        late = pg.evaluate("""()=>{const H=__hiveG(),M=H.M,b=H.bee,keep=Object.assign({},b);   // a turn 12 px after the corner still takes it
          for(let r=3;r<M.R-1;r+=2)for(let c=3;c<M.C-2;c+=2)if(H.open(c-1,r)&&H.open(c+1,r)&&H.open(c,r-1)){Object.assign(b,{c,r,dx:1,dy:0,p:11,want:null});H.steer('u');const ok=b.dy===-1&&b.c===c&&b.r===r;Object.assign(b,keep);return ok;}}""")
        chk("a turn a moment too late still takes the corner", late is True, str(late))
        pg.evaluate("()=>window.__hiveDo('baby')")
        chk("a lost little bee follows you", wait_text_fn(pg, lambda: H()["kids"] == 1, 3000), str(H()))
        pg.evaluate("()=>window.__hiveDo('wasp')")
        chk("a wasp takes the little bee, not a heart", wait_text_fn(pg, lambda: H()["kids"] == 0, 2000) and H()["lives"] == 3, str(H()))
        pg.evaluate("()=>window.__hiveDo('last')")
        chk("all pollen gathered: the next garden", wait_text_fn(pg, lambda: H()["lv"] == 2 and H()["dots"] > 20, 8000), str(H()))
        c.press(pg.locator("#arcX")); pg.wait_for_timeout(400)
        chk("the x closes it", not seen(pg.locator("#arcM")))
    finally:
        c.close()


# --- Bee Flight: the whole screen is the game (Sisi, 25 Dec 2026) ----------
def bee_flight(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    B = lambda: pg.evaluate("()=>window.__bee()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        open_game(c, "bee")
        chk(("tap" if c.mobile else "click") + " the hive, then Bee Flight: the game opens", wait_text_fn(pg, lambda: B()["open"], 12000) and wait_seen(pg, pg.locator("#arcCv"), 3000))
        bb = pg.locator("#arcCv").bounding_box(); vp = pg.viewport_size
        chk("the game fills the screen to every edge", bb["x"] <= 0 and bb["y"] <= 0 and bb["x"] + bb["width"] >= vp["width"] and bb["y"] + bb["height"] >= vp["height"], str(bb))
        chk("the start shows the name and one button, Fly", seen(pg.locator("#arcT")) and pg.locator("#arcGo").inner_text() == "Fly" and seen(pg.locator("#arcGo")))
        pg.wait_for_timeout(1100)
        c.press(pg.locator("#arcGo"))
        chk("Fly starts a round, only the points stay", wait_text_fn(pg, lambda: B()["st"] == "play", 3000) and seen(pg.locator("#arcNum")) and not seen(pg.locator("#arcGo")))
        pg.wait_for_timeout(250); y0 = B()["y"]
        for _ in range(3):   # three flaps in a row lift it clearly
            if c.mobile: pg.touchscreen.tap(vp["width"] / 2, vp["height"] * .6)
            else: pg.keyboard.press("Space")
            pg.wait_for_timeout(90)
        chk("a tap lifts the bee" if c.mobile else "space lifts the bee", B()["y"] < y0, f"{y0} {B()}")
        pg.evaluate("()=>window.__beeHoney(9)")
        chk("the tenth drop fills the jar: the honey rush starts", wait_text_fn(pg, lambda: B()["rush"] > 0, 1500), str(B()))
        pg.wait_for_timeout(3000)
        chk("in the rush nothing stops the bee, flowers count two", B()["ph"] == "fly" and B()["score"] > B()["n"] > 0, str(B()))
        for _ in range(60):   # keep it in the air until the rush is over
            if B()["rush"] == 0: break
            if B()["y"] > B()["h"] * .55:
                if c.mobile: pg.touchscreen.tap(vp["width"] / 2, vp["height"] * .6)
                else: pg.keyboard.press("Space")
            pg.wait_for_timeout(80)
        chk("the rush ends with the bee still flying", B()["rush"] == 0 and B()["ph"] == "fly", str(B()))
        pg.evaluate("()=>window.__beeWall()")
        chk("without the rush, flying into a flower ends the round", wait_text_fn(pg, lambda: B()["ph"] == "fall", 1500), str(B()))
        chk("letting go: it falls, and the card says Again", wait_text_fn(pg, lambda: B()["st"] == "over", 12000) and wait_seen(pg, pg.locator("#arcGo"), 2000) and pg.locator("#arcGo").inner_text() == "Again", str(B()))
        chk("the card shows the points", pg.locator("#arcMsg .bn").inner_text() == str(B()["score"]))
        pg.wait_for_timeout(700); c.press(pg.locator("#arcGo"))
        chk("Again starts at zero", wait_text_fn(pg, lambda: B()["st"] == "play" and B()["score"] == 0, 3000))
        c.press(pg.locator("#arcX")); pg.wait_for_timeout(400)
        chk("the x leads back to the garden", not seen(pg.locator("#arcM")) and pg.evaluate("()=>window.__sceneNow()") == "garden")
    finally:
        c.close()


def bee_two(pw, chk, device):
    # Bee Flight for two (Sisi, 25 Dec 2026): two tabs of one browser; one waits and asks, the other comes along and joins
    c = Ctx(pw, device); a = c.pg
    D = lambda p: p.evaluate("()=>window.__beeDuo()")
    B = lambda p: p.evaluate("()=>window.__bee()")
    FLY = """()=>{window.__pilot=setInterval(()=>{const b=__bee(),d=__beeDuo();if(d.ph!=='fly'||window.__noFly)return;const g=b.gap,to=g&&g[2]<70?g[1]-13:b.h*.5+8;
      if(b.y>to)document.getElementById('arcCv').dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,clientX:5,clientY:5}));},30);}"""
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(3000)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre"); b.wait_for_timeout(3500)
        if seen(b.locator("#nm")): b.locator("#nm").fill("Andre"); b.locator('#wBody button[aria-label="Boy"]').click(); b.locator("#done").click(); b.wait_for_timeout(1200)
        b.evaluate("s=>window.__invite.befriend(s)", SISI)
        a.bring_to_front(); open_game(c, "bee")
        w = a.get_by_role("button", name="With a friend", exact=True)
        chk("the start has Fly and With a friend", wait_seen(a, w, 12000) and a.locator("#arcGo").inner_text() == "Fly")
        w.click(); ask = a.get_by_role("button", name=re.compile("^Ask "))
        chk("waiting: an online friend can be asked", wait_seen(a, ask, 4000))
        ask.first.click()
        chk("the friend sees the invite", wait_text_fn(b, lambda: "Bee Flight" in (b.evaluate("()=>window.__invite.card()") or ""), 6000))
        b.bring_to_front(); b.locator(".invcard .invgo").click()
        join = b.get_by_role("button", name=re.compile("^Join "))
        chk("Go leads straight to the game, with Join", wait_seen(b, join, 12000))
        join.first.click()
        chk("both count down and fly, one hosts", wait_text_fn(a, lambda: D(a)["ph"] == "fly" and D(b)["ph"] == "fly", 12000) and D(a)["role"] == "host" and D(b)["role"] == "guest", str(D(a)) + str(D(b)))
        for p in (a, b): p.evaluate(FLY)
        a.wait_for_timeout(6000); x, y = D(a), D(b)
        ca = {q[0] // 8: q for q in x["cols"]}; same = [q for q in y["cols"] if any(abs(q[0] - r[0]) < 3 and abs(q[1] - r[1]) < 3 and q[2] == r[2] for r in x["cols"])]
        chk("both screens grow the same flowers", len(same) >= 2, str(x["cols"]) + str(y["cols"]))
        chk("both are at the same spot of the meadow", abs(D(a)["road"] - D(b)["road"]) < 25, f"{D(a)['road']} {D(b)['road']}")
        chk("the points of both add up", wait_text_fn(a, lambda: D(a)["p"] > 0 and D(a)["sum"] == B(a)["score"] + D(a)["p"], 5000), str(D(a)))
        b.evaluate("()=>{window.__noFly=1;}")
        chk("one hits something: a bubble catches them, the other sees it and flies on", wait_text_fn(b, lambda: D(b)["ph"] == "bub", 6000) and wait_text_fn(a, lambda: D(a)["down"] and D(a)["ph"] == "fly", 1500), str(D(a)) + str(D(b)))
        b.evaluate("()=>{window.__noFly=0;}")
        a.evaluate("()=>window.__beeJar(19)")
        chk("the full jar starts the rush for both and frees the friend", wait_text_fn(a, lambda: D(a)["rush"] > 0 and D(b)["rush"] > 0 and D(b)["ph"] == "fly", 3000), str(D(a)) + str(D(b)))
        chk("after the rush they still fly side by side", wait_text_fn(a, lambda: D(a)["rush"] == 0 and D(b)["rush"] == 0, 9000) and wait_text_fn(a, lambda: abs(D(a)["road"] - D(b)["road"]) < 25, 4000), f"{D(a)['road']} {D(b)['road']}")
        for p in (a, b): p.evaluate("()=>{window.__noFly=1;}")
        chk("both in a bubble: the round ends for both", wait_text_fn(a, lambda: B(a)["st"] == "over" and B(b)["st"] == "over", 12000), str(D(a)) + str(D(b)))
        n = [p.locator("#arcMsg .bn").inner_text() for p in (a, b)]
        chk("both cards show the same sum", n[0] == n[1] == str(D(a)["sum"]), str(n))
        b.wait_for_timeout(700); b.locator("#arcGo").click()
        chk("Again, tapped by either, takes both along", wait_text_fn(a, lambda: B(a)["st"] == "play" and B(b)["st"] == "play" and D(a)["on"] and D(b)["on"], 4000))
        b.locator("#arcX").click()
        chk("one leaves: the other flies on alone", wait_text_fn(a, lambda: not D(a)["on"] and B(a)["st"] == "play", 4000), str(D(a)))
        chk("alone a touch ends the round", wait_text_fn(a, lambda: B(a)["st"] == "over", 12000), str(D(a)))
        a.wait_for_timeout(700); a.locator("#arcGo").click()
        chk("the next round is a normal one", wait_text_fn(a, lambda: B(a)["st"] == "play" and D(a)["ph"] == "fly" and D(a)["role"] == "", 3000), str(D(a)))
    finally:
        c.close()


# --- Rain Catch: your avatar with a pail, the whole screen (Sisi, 25 Dec 2026) ----------
def rain_catch(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    N = lambda: pg.evaluate("()=>window.__rain()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__scene('garden')"); pg.wait_for_timeout(1500)
        pg.evaluate("()=>window.__toLower()"); pg.wait_for_timeout(1500)
        c.point(*pg.evaluate("()=>window.__garden(92,520)"))
        chk("your fish are at the grill now", wait_seen(pg, pg.locator("#fishM #aqGrid"), 9000) and pg.locator("#aqGrid .aqf").count() == 9)
        n = pg.locator("#aqGrid button.grf").count()
        if n:
            c.press(pg.locator("#aqGrid button.grf").first); pg.wait_for_timeout(400)
            chk("a tap on a fish puts it on the grate, the window closes", not seen(pg.locator("#fishM")))
        else: c.press(pg.locator("#fishM .mx")); pg.wait_for_timeout(400)
        c.point(*pg.evaluate("()=>window.__garden(146,531)"))
        chk(("tap" if c.mobile else "click") + " the bucket by the pond: the game opens", wait_text_fn(pg, lambda: N()["open"], 12000) and wait_seen(pg, pg.locator("#arcCv"), 3000))
        bb = pg.locator("#arcCv").bounding_box(); vp = pg.viewport_size
        chk("the game fills the screen to every edge", bb["x"] <= 0 and bb["y"] <= 0 and bb["x"] + bb["width"] >= vp["width"] and bb["y"] + bb["height"] >= vp["height"], str(bb))
        c.press(pg.locator("#arcGo"))
        chk("Start starts a round, only the points stay", wait_text_fn(pg, lambda: N()["st"] == "play", 3000) and seen(pg.locator("#arcNum")) and not seen(pg.locator("#arcGo")))
        w = N()["w"]
        if c.mobile: pg.mouse.move(vp["width"] * .5, vp["height"] * .8); pg.mouse.down(); pg.mouse.move(vp["width"] * .8, vp["height"] * .8, steps=4); pg.mouse.up()
        else: pg.mouse.move(vp["width"] * .8, vp["height"] * .5, steps=4)
        chk("you stand exactly under the " + ("finger" if c.mobile else "mouse"), wait_text_fn(pg, lambda: abs(N()["x"] - w * .8) < 3, 1500), str(N()))
        s0 = N()["score"]; pg.evaluate("()=>window.__rainDrop('b')")
        chk("a drop in the pail counts", wait_text_fn(pg, lambda: N()["score"] > s0 and N()["fill"] > 0, 1500), str(N()))
        l0 = N()["lives"]; pg.evaluate("()=>window.__rainDrop('i')")
        chk("hail in the pail costs a heart", wait_text_fn(pg, lambda: N()["lives"] < l0, 1500), str(N()))
        pg.evaluate("()=>{window.__rainFill();window.__rainDrop('b')}")
        chk("the full pail brings the sun and the rainbow drops", wait_text_fn(pg, lambda: N()["rush"] > 0 and any(d[2] == "r" for d in N()["drops"]), 2500), str(N()))
        chk("missing them costs nothing, then the next shower comes", wait_text_fn(pg, lambda: N()["pails"] == 1 and N()["rush"] == 0, 9000) and N()["ph"] == "play", str(N()))
        chk("no more catching: hearts run out, the card says Again", wait_text_fn(pg, lambda: (pg.evaluate("()=>window.__rainDrop('i')") or True) and N()["st"] == "over", 12000) and wait_seen(pg, pg.locator("#arcGo"), 2000) and pg.locator("#arcGo").inner_text() == "Again", str(N()))
        chk("the card shows the points", pg.locator("#arcMsg .bn").inner_text() == str(N()["score"]))
        pg.wait_for_timeout(700); c.press(pg.locator("#arcGo"))
        chk("Again starts at zero", wait_text_fn(pg, lambda: N()["st"] == "play" and N()["score"] == 0, 3000))
        c.press(pg.locator("#arcX")); pg.wait_for_timeout(400)
        chk("the x leads back to the garden", not seen(pg.locator("#arcM")) and pg.evaluate("()=>window.__sceneNow()") == "garden")
    finally:
        c.close()


# --- the claw machine on the whole screen (Sisi, 25 Dec 2026) ----------------------------
def claw_machine(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    C = lambda: pg.evaluate("()=>window.__claw()")
    go = pg.locator("#arcGo"); word = "tap" if c.mobile else "click"
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__openClaw&&window.__openClaw()")   # out of the game (CLAW_OFF): this journey is off, it has no place
        chk(word + " the claw machine: it opens with a button that says the price", wait_text_fn(pg, lambda: C()["open"], 12000) and wait_seen(pg, go, 3000) and go.inner_text() == "Insert 5 coins")
        bb = pg.locator("#arcCv").bounding_box(); vp = pg.viewport_size
        chk("the machine fills the screen to every edge", bb["x"] <= 0 and bb["y"] <= 0 and bb["x"] + bb["width"] >= vp["width"] and bb["y"] + bb["height"] >= vp["height"], str(bb))
        P = C()["pile"]
        chk("a heap of plushies lies inside, all right of the chute, none on top of another", len(P) >= 20 and all(40 <= p[1] <= C()["w"] - 6 for p in P) and all((p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2 > 60 for i, p in enumerate(P) for q in P[:i]), str(P))
        n0 = C()["coins"]; c.press(go)
        chk("the coins go in, the round starts", wait_text_fn(pg, lambda: C()["st"] == "play", 3000) and C()["coins"] == n0 - 5 and not seen(go), str(C()))
        x0 = C()["cx"]
        if c.mobile:
            pg.mouse.move(vp["width"] * .5, vp["height"] * .4); pg.mouse.down(); pg.mouse.move(vp["width"] * .7, vp["height"] * .4, steps=4); pg.mouse.up()
            chk("slide a finger over the glass: the claw follows", wait_text_fn(pg, lambda: abs(C()["cx"] - C()["w"] * .7) < 3, 4000), str(C()))
            x0 = C()["cx"]; c.point(*pg.evaluate("()=>window.__clawBtn('l')")); pg.wait_for_timeout(200)
            chk("the arrow button nudges it", C()["cx"] < x0, str(C())); c.point(*pg.evaluate("()=>window.__clawBtn('drop')"))
        else:
            pg.keyboard.down("ArrowRight"); pg.wait_for_timeout(400); pg.keyboard.up("ArrowRight")
            chk("the arrow key moves the claw", C()["cx"] > x0 + 5, str(C())); pg.keyboard.press("Space")
        chk("drop: the claw goes down and closes", wait_text_fn(pg, lambda: C()["ph"] in ("close", "up", "carry", "back"), 6000), str(C()))
        wait_text_fn(pg, lambda: C()["ph"] != "close", 3000); had = C()["mine"].get("frog", 0)
        pg.evaluate("()=>window.__clawWin('frog')")
        chk("a plush in the claw goes into the chute and into your collection", wait_text_fn(pg, lambda: C()["st"] == "over", 15000) and C()["win"] == "frog" and C()["mine"].get("frog") == had + 1, str(C()))
        chk("a card shows what you won", "Frog" in pg.locator("#arcMsg").inner_text() and pg.locator("#arcMsg canvas").count() == 1 and seen(go))
        pg.wait_for_timeout(700); c.press(go); wait_text_fn(pg, lambda: C()["st"] == "play", 3000)
        pg.keyboard.down("ArrowLeft"); wait_text_fn(pg, lambda: C()["cx"] <= 17, 6000); pg.keyboard.up("ArrowLeft"); pg.keyboard.press("Space")   # over the chute there is nothing to grab
        chk("a miss: no card, only the button again", wait_text_fn(pg, lambda: C()["st"] == "over", 9000) and C()["win"] is False and pg.locator("#arcMsg").inner_text() == "So close!" and seen(go), str(C()))
        c.press(pg.locator("#arcX")); pg.wait_for_timeout(400)
        chk("the x closes it", not seen(pg.locator("#arcM")))
    finally:
        c.close()


# --- Office Crush: a week at the office on the whole screen (Sisi, 25 Dec 2026) ----------
def office_crush(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    C = lambda o=None: pg.evaluate("o=>window.__crush(o)", o)
    vp = pg.viewport_size
    def hold(on):
        if c.mobile: pg.locator("#arcCv").dispatch_event("pointerdown" if on else "pointerup", {"clientX": vp["width"] / 2, "clientY": vp["height"] * .8, "bubbles": True})
        else: (pg.keyboard.down if on else pg.keyboard.up)("Space")
    errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))   # 25 Dec 2026, Sentry: upright, every lift of the finger threw (arcG.up was the layout flag)
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        open_game(c, "crush")
        chk(("tap" if c.mobile else "click") + " the heart on the cottage's computer: Office Crush opens", wait_text_fn(pg, lambda: C()["open"], 12000) and wait_seen(pg, pg.locator("#arcCv"), 3000))
        bb = pg.locator("#arcCv").bounding_box()
        chk("the office fills the screen to every edge", bb["x"] <= 0 and bb["y"] <= 0 and bb["x"] + bb["width"] >= vp["width"] and bb["y"] + bb["height"] >= vp["height"], str(bb))
        pg.wait_for_timeout(1100); c.press(pg.locator("#arcGo"))
        chk("Kiss starts Monday with three hearts", wait_text_fn(pg, lambda: C()["st"] == "play", 3000) and C()["say"] == "Monday" and C()["lives"] == 3, str(C()))
        C({"boss": {"st": "phone", "tt": 30}}); pg.wait_for_timeout(1700)
        chk("the first time a word tells you what to do", C()["say"] == "Hold to kiss!", str(C()))
        hold(True); pg.wait_for_timeout(1500)
        chk("holding: they kiss, points come", C()["score"] > 0 and C()["love"] > 5, str(C()))
        C({"love": 97}); chk("a full meter: Love Rush", wait_text_fn(pg, lambda: C()["rush"] > 0, 2500), str(C()))
        C({"boss": {"st": "watch", "tt": 9}}); pg.wait_for_timeout(500)
        chk("in the rush nobody minds", C()["lives"] == 3 and C()["lean"] == 1, str(C()))
        C({"rush": 0, "love": 50, "boss": {"st": "watch", "tt": 9}})
        chk("seen by the boss: one heart gone, the round goes on", wait_text_fn(pg, lambda: C()["lives"] == 2, 2000) and C()["st"] == "play", str(C()))
        hold(False); pg.wait_for_timeout(1500); n = C()["lives"]
        C({"boss": {"st": "watch", "tt": 5}}); pg.wait_for_timeout(500)
        chk("letting go: back to work, nobody catches you", C()["lives"] == n and C()["lean"] == 0, str(C()))
        chk("letting go throws no error", not errs, str(errs[:2]))
        C({"dt": 21.9}); chk("after five o'clock comes Tuesday", wait_text_fn(pg, lambda: C()["day"] == 1, 2500), str(C()))
        C({"lives": 1, "grace": 0, "boss": {"st": "watch", "tt": 30}}); hold(True)
        chk("the last heart: the card says Again", wait_text_fn(pg, lambda: C()["st"] == "over", 6000) and wait_seen(pg, pg.locator("#arcGo"), 2000) and pg.locator("#arcGo").inner_text() == "Again", str(C()))
        hold(False); chk("the card shows the points", pg.locator("#arcMsg .bn").inner_text() == str(C()["score"]))
        c.press(pg.locator("#arcX")); pg.wait_for_timeout(400)
        chk("the x closes it", not seen(pg.locator("#arcM")))
    finally:
        c.close()


# --- Burgermeister: numbers help on the first orders, then you read the ticket ----------
def burgermeister(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    st = lambda: pg.evaluate("""()=>{const r=document.querySelector('#bmGame div').shadowRoot;return {steps:[...r.querySelectorAll('#steps .item')].map(x=>x.getAttribute('aria-label')),
      ranks:r.querySelectorAll('#trays .rank').length,hop:r.querySelectorAll('#trays .assist').length,hint:r.querySelector('#hint').textContent,
      done:r.querySelectorAll('#steps .item.done').length,pts:Number(r.querySelector('#points').textContent)}}""")
    def serve():
        s0 = st()
        for name in s0["steps"]:
            c.press(pg.locator('#bmGame #trays button.food[aria-label="' + name + '"]')); pg.wait_for_timeout(60)
        pg.wait_for_timeout(700)
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        c.menu(); c.press(pg.locator(".wml", has_text="Burgermeister"))
        chk("Map -> Burgermeister opens the kiosk", wait_text_fn(pg, lambda: pg.locator("#bmGame #trays button.food").count() > 0 and pg.locator("#bmGame").is_visible(), 6000))
        s = st()
        chk("the first order shows step numbers and the next tray hops", s["ranks"] > 0 and s["hop"] == 1, str(s))
        for _ in range(3): serve()
        s = st()
        chk("after the warm-up the trays have no numbers and nothing hops", s["ranks"] == 0 and s["hop"] == 0, str(s))
        chk("the hint never names the next ingredient", not s["hint"].startswith("Drag"), s["hint"])
        p0 = s["pts"]; serve()
        chk("reading the ticket and tapping in order serves the guest", st()["pts"] > p0, str(st()))
        s = st()
        if not c.mobile:
            wrong = [n for n in pg.locator("#bmGame #trays button.food").evaluate_all("bs=>bs.map(b=>b.getAttribute('aria-label'))")[:9]]
            i = next(k for k, n in enumerate(wrong) if n != s["steps"][0])
            pg.keyboard.press(str(i + 1)); pg.wait_for_timeout(300)
            chk("number keys pick trays: a wrong tray costs a second", st()["hint"] == "−1s" and st()["done"] == 0, str(st()))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
    finally:
        c.close()


# --- every game where it belongs, and one list of them all on the map (Sisi, 28 Dec 2026) --------------
def tiny_trail(pw, chk, device):
    """Tiny Trail (10-tiny.js): the flowerpot's door, one finger, a level to its end, the next leaf. That every level can be done: node test/tiny_levels.js"""
    c = Ctx(pw, device); pg = c.pg; errs = []; pg.on("pageerror", lambda e: errs.append(str(e)))
    T = lambda: pg.evaluate("()=>window.__tiny()")
    def leaf(i):
        t = T(); x, y = [v * t["k"] for v in t["at"][i]]; (pg.touchscreen.tap if c.mobile else pg.mouse.click)(x, y)
    def top(hold):   # one jump from the ground, how high it goes
        pg.evaluate("()=>window.__tinyPut(40)"); pg.wait_for_timeout(150)
        pg.keyboard.down(" ") if not c.mobile else pg.mouse.down()
        if not hold: pg.wait_for_timeout(30); pg.keyboard.up(" ") if not c.mobile else pg.mouse.up()
        m = 0
        for _ in range(14): m = max(m, T()["h"]); pg.wait_for_timeout(35)
        if hold: pg.keyboard.up(" ") if not c.mobile else pg.mouse.up()
        pg.wait_for_timeout(250); return m
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        open_game(c, "tiny")
        chk(("tap" if c.mobile else "click") + " the flowerpot with the door: the beanstalk with one leaf", wait_text_fn(pg, lambda: T()["open"] and T()["ph"] == "map" and T()["leaves"] == 1, 12000), str(T()))
        bb = pg.locator("#arcCv").bounding_box(); vp = pg.viewport_size
        chk("the game fills the screen to every edge", bb["x"] <= 0 and bb["y"] <= 0 and bb["x"] + bb["width"] >= vp["width"] and bb["y"] + bb["height"] >= vp["height"], str(bb))
        leaf(0); chk("a tap on the leaf starts level 1, you run by yourself", wait_text_fn(pg, lambda: T()["ph"] == "run" and T()["x"] > 60, 4000), str(T()))
        pg.mouse.move(vp["width"] / 2, vp["height"] / 2)
        lo, hi = top(False), top(True)
        chk("a tap jumps, holding jumps higher", 8 < lo < hi - 8, f"{lo} {hi}")
        n = T()["n"]; pg.evaluate("()=>window.__tinyPut(530,30)"); chk("a clod of earth knocked open drops its seeds", wait_text_fn(pg, lambda: T()["br"] & 4 and T()["n"] >= n + 4, 2000), str(T()))
        pg.evaluate("()=>window.__tinyPut(800,30)"); chk("the clod with the sprout holds the leaf", wait_text_fn(pg, lambda: T()["wing"] == 1, 2000), str(T()))
        pg.evaluate("()=>window.__tinyPut(520,150)"); pg.keyboard.down(" ") if not c.mobile else pg.mouse.down()
        chk("holding in the air glides", wait_text_fn(pg, lambda: T()["gl"] == 1, 2500), str(T())); pg.keyboard.up(" ") if not c.mobile else pg.mouse.up()
        pg.evaluate("()=>window.__tinyPut(415)")
        chk("a puddle only carries you back a few steps", wait_text_fn(pg, lambda: T()["ph"] == "back", 2500) and wait_text_fn(pg, lambda: T()["ph"] == "run" and T()["x"] < 430, 3000), str(T()))
        pg.evaluate("()=>window.__tinyPut(1715,85)"); chk("a ladybird comes along", wait_text_fn(pg, lambda: T()["bugs"] == 4, 2000), str(T()))
        chk("the big dandelion carries you off", wait_text_fn(pg, lambda: T()["ph"] == "fly", 4000), str(T()))
        chk("back at the beanstalk the next leaf has grown, the ladybird is kept", wait_text_fn(pg, lambda: T()["ph"] == "map" and T()["leaves"] == 2 and T()["got"][0] == 12 and T()["lv"] == 1, 7000), str(T()))
        pg.wait_for_timeout(1300); leaf(1); wait_text_fn(pg, lambda: T()["ph"] == "run" and T()["lv"] == 1, 3000)
        c.press(pg.locator("#arcX")); pg.wait_for_timeout(300)
        chk("the x leads out of the level first", T()["open"] and T()["ph"] == "map", str(T()))
        c.press(pg.locator("#arcX")); pg.wait_for_timeout(400)
        chk("and then out of the game", not seen(pg.locator("#arcM")))
        chk("no errors", not errs, "; ".join(errs[:3]))
    finally:
        c.close()


def games_places(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    G = lambda: pg.evaluate("()=>window.__games()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        chk("the hive, the egg and the little flowerpot house stand in the garden", len(G()["spots"]) == 3 and not any(o["hid"] for o in G()["spots"].values()), str(G()["spots"]))
        eg = G()["spots"]["gegg"]; chk("the egg lies at the foot of the farm's tree", abs(eg["x"] - 182) < 30 and abs(eg["y"] - 640) < 30, str(eg))
        # every game moves a little of its own now and then, never two of them at the same moment
        mv = pg.evaluate("()=>window.__gameMoves()")
        chk("egg, card, disc, camera and rainbow each move once in a while", all(any(r[i] for r in mv) and not all(r[i] for r in mv) for i in range(5)), str(mv[:3]))
        chk("never two that you see at the same moment", not any(r[1] and r[2] or r[3] and r[4] for r in mv))
        c.menu(); chk("the map has no arcade any more", pg.locator(".wml", has_text="Arcade").count() == 0)
        c.press(pg.locator("#wmGames")); b = pg.locator("#gpM .gpb")
        vp = pg.viewport_size; bb = [b.nth(i).bounding_box() for i in range(b.count())]
        chk("the controller on the map shows every game at once, with its name", b.count() == 11 and all(x["x"] >= 0 and x["x"] + x["width"] <= vp["width"] + 1 and x["y"] >= 0 and x["y"] + x["height"] <= vp["height"] for x in bb), str(b.all_inner_texts()))
        chk("one x closes it", pg.locator("#gpM button[aria-label=Close]").count() == 1)
        c.press(b.filter(has_text="Quiz Show"))
        chk("a tap on a game opens it", wait_text_fn(pg, lambda: G()["open"] == ["quizM"], 6000) and not G()["list"], str(G()))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(500); open_game(c, "hive"); wait_text_fn(pg, lambda: G()["open"] == ["arcM"], 6000)
        chk("a tap on the hive asks which of its two games", G()["open"] == ["arcM"], str(G()))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(500)
        # the photo booth in the forest: camera on (the test browser has a pretend camera), four photos, a strip to download
        B = lambda: pg.evaluate("()=>window.__booth()")
        open_game(c, "booth")
        inside = wait_text_fn(pg, lambda: B()["in"] and B()["open"], 12000)
        chk(("tap" if c.mobile else "click") + " the camera in the forest: its window opens", inside, str(B()))
        if inside:
            chk("it says the picture only goes to the person with you and nothing is saved", "Nothing is saved" in pg.locator("#boothM").inner_text())
            if c.mobile:   # the test browser has no share sheet: a stand-in that counts the files it is handed
                pg.evaluate("""()=>{Object.defineProperty(navigator,'canShare',{value:d=>!!(d&&d.files&&d.files.length),configurable:true});
                  Object.defineProperty(navigator,'share',{value:async d=>{window.__shared=(d.files||[]).filter(f=>f.type==='image/png').length;},configurable:true});}""")
            c.press(pg.locator("#boCam"))
            chk("Turn on camera: the camera picture shows", wait_text_fn(pg, lambda: B()["cam"], 6000))
            c.press(pg.locator("#boGo"))
            chk("Take 4 photos: 3-2-1 and four photos, then a strip", wait_text_fn(pg, lambda: B()["strip"], 20000), str(B()))
            if c.mobile:
                chk("on a phone the strip opens the share sheet (save to Photos, WhatsApp) instead of a download", seen(pg.locator("#boShare")) and not seen(pg.locator("#boDl")))
                c.press(pg.locator("#boShare"))
                chk("and hands over exactly the picture", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__shared||0") == 1, 3000), str(pg.evaluate("()=>window.__shared")))
            else:
                chk("the strip can be downloaded", seen(pg.locator("#boDl")) and (pg.locator("#boDl").get_attribute("download") or "").startswith("photo-strip-"))
            c.press(pg.locator("#boX")); pg.wait_for_timeout(400)
            chk("Leave: out of the booth, the camera is off", not B()["in"] and not B()["cam"] and not B()["open"], str(B()))
    finally:
        c.close()


# --- the pinboard in the cottage: friends pin a note for the keeper, the keeper can take it down ------------------
def pinboard(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    P = lambda: pg.evaluate("()=>window.__pins_t()")
    try:
        # Sisi at home: a note from her friend André is on the board
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("(s)=>{window.__store['gardens/uid-andre/x/pin-'+s]={path:'gardens/uid-andre/x/pin-'+s,data:{t:'Saw your new flowers. Coffee on Friday?',c:1,n:'André',at:Date.now()-3600e3}};}", SISI)
        pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(2000)
        c.point(*pg.evaluate("()=>window.__hf.screen('pin')"))
        opened = wait_text_fn(pg, lambda: P()["open"], 10000)
        chk(("tap" if c.mobile else "click") + " the pinboard above the desk: your pinboard opens", opened and "Your pinboard" in pg.locator("#pinM").inner_text())
        note = pg.locator(".pinnote", has_text="Coffee on Friday")
        chk("André's note is on it, with his name", wait_seen(pg, note, 6000) and "André" in note.inner_text())
        if seen(note):
            c.press(pg.locator(".pinwrap", has=note).get_by_role("button", name="Take down")); pg.wait_for_timeout(500)
            chk("Take down: the note is off your board", not seen(note) and P()["n"] == 0)
        # Sisi visits André (an invite link brings her straight into his garden) and pins a note in his cottage
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(2000)
        c.point(*pg.evaluate("()=>window.__hf.screen('pin')"))
        opened = wait_text_fn(pg, lambda: P()["open"] and P()["write"], 10000)
        chk("in a friend's cottage the board lets you write a note", opened and "André" in pg.locator("#pinT").inner_text(), str(P()))
        if opened:
            pg.locator("#pinTxt").fill("Your cottage is so cosy!"); c.press(pg.locator("#pinGo")); pg.wait_for_timeout(800)
            saved = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/pin-uid-andre']||{}).data||{}).t||''", SISI)
            chk("Pin it: the note is on his board and saved as your own row", saved == "Your cottage is so cosy!" and seen(pg.locator(".pinnote", has_text="so cosy")), saved)
            c.press(pg.locator("#pinDel")); pg.wait_for_timeout(800)
            gone = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/pin-uid-andre']||{}).data||{}).t", SISI)
            chk("Take back: your note is gone again", gone == "" and not seen(pg.locator(".pinnote", has_text="so cosy")))
    finally:
        c.close()


# forest: a path out of the garden, berries, a spear, meat for the grill (Sisi, 4 Dec 2026) -----------------
def forest(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    F = lambda: pg.evaluate("()=>window.__forest_t()")
    spot = lambda k: tuple(pg.evaluate(f"()=>window.__forestSpot('{k}')"))
    try:
        c.enter(); pg.evaluate("()=>window.__townAt&&window.__townAt(2)"); c.home()   # your own garden: the catch is grilled at home
        pg.evaluate("()=>window.__toLower()"); pg.wait_for_timeout(1500)   # players walk down; the test jumps
        c.menu(); c.press(pg.locator(".wml", has_text="Forest"))   # no path from the garden since 13 Dec 2026: the map takes you
        inside = wait_text_fn(pg, lambda: F()["room"], 20000)
        chk("Map -> Forest: you are in the forest", inside, str(F()))
        if not inside: return
        mid = lambda: pg.evaluate("()=>{const e=document.getElementById('tcard');if(e.hidden||getComputedStyle(e).opacity!=='1')return null;const r=e.getBoundingClientRect();return [r.x+r.width/2-innerWidth/2,r.y+r.height/2-innerHeight/2]}")
        off = wait_text_fn(pg, mid, 4000) and mid()
        chk("the name 'The Forest' appears in the middle of the screen", off and abs(off[0]) <= 1 and abs(off[1]) <= 1, str(off))
        pg.evaluate("()=>window.__forestCalm(true)")   # the animals stand still, so the test can aim
        view = F()["view"]
        bag = pg.locator("#bBag")
        chk("in the forest a basket holds what you carry: 3 spears today", wait_seen(pg, bag, 3000) and "3 spears left" in (bag.get_attribute("aria-label") or ""), bag.get_attribute("aria-label") or "")
        chk("the forest is higher than the screen; on a wide one thick wood fills the sides (no box)", view["rx"] <= 380 and view["ry"] <= 0, str(view))
        near = lambda k: (pg.evaluate(f"()=>window.__forestNear('{k}')"), pg.wait_for_timeout(700))
        near("bush0"); c.point(*spot("bush0"))
        chk(("tap" if c.mobile else "click") + " a berry bush: you walk over and pick 6 berries", wait_text_fn(pg, lambda: F()["berries"] >= 6, 12000), str(F()))
        cells = lambda: pg.evaluate("()=>[...document.querySelectorAll('#wdBag .wbc')].filter(e=>e.offsetParent).length")
        chk("picking shows only the berries over the basket for a moment", wait_text_fn(pg, lambda: cells() == 1, 1500), str(cells()))
        chk("then the bubble goes away", wait_text_fn(pg, lambda: cells() == 0, 5000), str(cells()))
        c.press(bag); chk("a tap on the basket shows everything in it", wait_text_fn(pg, lambda: cells() == 4, 2000), str(cells()))
        c.press(bag); chk("another tap closes it", wait_text_fn(pg, lambda: cells() == 0, 2000), str(cells()))
        if not c.mobile:
            pg.mouse.move(*spot("bush0")); pg.wait_for_timeout(500)
            tag = pg.locator(".hovtag")
            chk("the picked bush says it grows back tomorrow", seen(tag) and "tomorrow" in tag.inner_text(), tag.inner_text() if seen(tag) else "")
        near("animal"); a = pg.evaluate("()=>window.__forestSpot('animal')")
        chk("a wild boar or a rabbit is out in the meadow or the clearing", a is not None, str(F()))
        if a:
            c.point(*a)
            hit = wait_text_fn(pg, lambda: F()["boar"] + F()["rabbit"] >= 1, 8000)
            chk(("tap" if c.mobile else "click") + " it: a spear flies and the animal turns into meat", hit, str(F()))
            chk("one of today's 3 spears is used", F()["spears"] == 2, str(F()))
        near("vine"); c.point(*spot("vine"))
        chk("tap the liana: you grab it and swing over the stream", wait_text_fn(pg, lambda: F()["swing"] == "swing", 6000), str(F()))
        chk("and let go on the other bank", wait_text_fn(pg, lambda: F()["swing"] is None and F()["side"] == 0, 6000), str(F()))
        c.point(*spot("vine"))
        chk("and swing back", wait_text_fn(pg, lambda: F()["swing"] is None and F()["side"] == 1, 9000), str(F()))
        near("exit")
        c.point(*spot("exit"))
        chk("the path at the bottom leads back to the garden", wait_text_fn(pg, lambda: not F()["room"], 12000), str(F()))
        chk("back in the garden the basket is gone", wait_text_fn(pg, lambda: not seen(bag), 2000))
        if a and F()["boar"] + F()["rabbit"] >= 1:
            # only fish on the grill (Sisi, 15 Dec 2026: "Grill nur Fisch"): the meat stays in the bag
            pg.wait_for_timeout(1200)
            c.point(*spot("grill")); pg.wait_for_timeout(1500)
            chk("no meat at the grill by the dock", pg.get_by_role("button", name=re.compile("Boar ham|Rabbit leg")).count() == 0)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)   # you are at the grill at once: its window is open
        c.menu(); c.press(pg.locator(".wml", has_text="Forest"))
        chk("Map -> Forest takes you straight into the forest", wait_text_fn(pg, lambda: F()["room"], 8000), str(F()))
    finally:
        c.close()


# Safari, a garden style (Sisi, 25 Dec 2026: "I wanted it to be another style, so like dark academia") -----------------
def safari(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    me = uid("safari")
    G = lambda x, y: tuple(pg.evaluate(f"()=>window.__garden({x},{y})"))
    P = lambda: pg.evaluate("()=>window.__avPos()")
    T = lambda: pg.evaluate("()=>document.querySelector('#title .t2').textContent")
    put = lambda x, y: (pg.evaluate(f"()=>window.__poolPut({x},{y})"), pg.wait_for_timeout(700))
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Sa")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__vgXP(12400)}")
        chk("the classic garden says Garden", T() == "Garden", T())
        c.menu(); pg.wait_for_timeout(400)
        chk("no Safari on the map any more", pg.locator(".wml", has_text="Safari").count() == 0)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
        pg.evaluate("()=>window.__gstyle.card()"); pg.wait_for_timeout(300)
        c.press(pg.locator("#gsM [data-k=gssafari]")); pg.wait_for_timeout(1400)
        chk("at level 10 one tap in the style card opens Safari and your garden wears it", pg.evaluate("()=>window.__gstyle.get()") == "gssafari", pg.evaluate("()=>window.__gstyle.get()"))
        chk("the title says Safari", T() == "Safari", T())
        pg.keyboard.press("Escape"); pg.wait_for_timeout(1500)
        put(120, 285); c.point(*pg.evaluate("()=>window.__fireSpot()"))
        chk("tap the camp fire: you sit down in a chair", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__toys().seat") is not None, 8000), str(P()))
        c.point(*G(120, 320)); pg.wait_for_timeout(1500)
        chk("a tap on the ground: you get up", pg.evaluate("()=>window.__toys().seat") is None)
        c.point(*pg.evaluate("()=>window.__alpSpot()"))
        chk("tap the little elephant: you ride it, like Mochi", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__alpRiding()"), 7000), str(P()))
        put(60, 172); c.point(*G(60, 140))
        chk("tap the lodge: you go inside", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__sceneNow()") == "house", 6000), str(P()))
    finally:
        c.close()


def cafe(pw, chk, device):
    # Café Ida: Ida answers through the AI function; here a stand-in answers instead and every call is recorded
    c = Ctx(pw, device); pg = c.pg
    C = lambda: pg.evaluate("()=>window.__cafe()")
    spot = lambda k: tuple(pg.evaluate(f"()=>window.__cafeSpot('{k}')"))
    last = lambda: pg.evaluate("()=>(window.__ai||[]).filter(b=>b&&b.kind==='npc').slice(-1)[0]||null")
    c.context.add_init_script("""window.SpeechRecognition=window.webkitSpeechRecognition=class{start(){setTimeout(()=>{const t=window.__fakeHeard||'';this.onresult&&this.onresult({results:[[{transcript:t}]]});this.onend&&this.onend();},300);}stop(){}abort(){}};""")
    try:
        c.enter(); pg.evaluate("()=>window.__townAt&&window.__townAt(9.5)")
        pg.evaluate("""()=>{window.__aiReply=b=>b&&b.kind==='npc-event'?{stage:'regular',days:4,recent:{key:'order-flat white',at:Date.now()}}
          :b&&b.kind==='npc'?(window.__idaOff?{error:window.__idaOff}:/markup/.test(b.line)?{reply:'Look! <img src=x onerror=window.__pwned=1>',mood:'happy',stage:'regular'}
          :{reply:'Oat latte coming up. You said: '+b.line,mood:'warm',stage:'regular'}):null;}""")
        c.menu(); c.press(pg.locator(".wml", has_text="Café Puck"))
        chk("Map -> Café Puck takes you into the café", wait_text_fn(pg, lambda: C()["room"], 8000), str(C()))
        pg.wait_for_timeout(1500)
        pg.evaluate("()=>window.__talkDone('ida')"); c.point(*spot("ida"))
        chk(("tap" if c.mobile else "click") + " Ida: you walk to the counter and a talk with her opens", wait_text_fn(pg, lambda: C()["open"], 10000), str(C()))
        chk("she greets you first", wait_text_fn(pg, lambda: any(l["who"] == "ida" for l in C()["log"]), 6000), str(C()))
        evs = pg.evaluate("()=>(window.__ai||[]).filter(b=>b&&b.kind==='npc-event')")
        chk("your visit is told to the server as a game event, and her hello needs no AI",
            any(e.get("npc") == "ida" and e.get("ev") == "visit" for e in evs) and last() is None, str(evs)[:200])
        greet = lambda: pg.evaluate("()=>(window.__cafe().log.find(l=>l.who==='ida')||{}).t||''")
        chk("she greets a regular as one, by name (from the server, in your own row)", wait_text_fn(pg, lambda: "Tessa" in greet() and any(w in greet().lower() for w in ("usual flat white", "regular", "wondering")), 4000), greet())
        chk("the little heart says Regular", "Regular" in pg.locator("#idaFr").inner_text(), pg.locator("#idaFr").inner_text())
        inp = pg.locator("#idaIn")
        pg.wait_for_timeout(500)   # for 0.4 s after opening the panel ignores taps, so the tap that opened it can't land on it; no person types that fast
        inp.fill("show me markup")
        if c.mobile: c.press(pg.locator("#idaGo"))
        else: inp.press("Enter")
        wait_text_fn(pg, lambda: "Look!" in pg.locator("#idaLog").inner_text(), 6000)
        b = last() or {}
        chk("a line to her goes to the AI function for Ida with a few facts from your own game, nothing else",
            b.get("npc") == "ida" and b.get("hello") is False and isinstance(b.get("facts"), dict) and "notes" not in b and set(b.get("facts", {}).keys()) <= {"name","coins","fish","berries","boar","rabbit","friends","time","weather","projects"}, str(b)[:300])
        chk("what she says is shown as text, never as markup", pg.locator("#idaLog img").count() == 0 and not pg.evaluate("()=>window.__pwned") and "<img" in pg.evaluate("()=>document.querySelector('#idaLog').textContent"))
        inp.fill("An oat latte please")
        if c.mobile: c.press(pg.locator("#idaGo"))
        else: inp.press("Enter")
        chk("you type a line and send it: Ida answers", wait_text_fn(pg, lambda: "You said: An oat latte please" in pg.locator("#idaLog").inner_text(), 6000), pg.locator("#idaLog").inner_text()[-200:])
        b = last() or {}
        chk("your line goes with this visit's talk so far", b.get("line") == "An oat latte please" and b.get("hello") is False and len(b.get("hist") or []) >= 1, str(b)[:300])
        # Enter while she is still thinking: the next line waits in the field, it is not lost (27 Dec 2026)
        pg.evaluate("()=>{window.__aiDelay=1200;}")
        inp.fill("First one"); inp.press("Enter"); inp.fill("Second one"); inp.press("Enter")
        chk("a line sent while Ida thinks stays in the field", C()["busy"] and inp.input_value() == "Second one", str([C()["busy"], inp.input_value()]))
        wait_text_fn(pg, lambda: "You said: First one" in pg.locator("#idaLog").inner_text(), 6000)
        pg.evaluate("()=>{window.__aiDelay=0;}"); inp.press("Enter")
        chk("and goes to her once she has answered", wait_text_fn(pg, lambda: "You said: Second one" in pg.locator("#idaLog").inner_text(), 6000))
        # talking instead of typing (Sisi, 13 Dec 2026): a stand-in for the browser's speech recognition hears a line
        pg.evaluate("""()=>{window.__fakeHeard='Hello Ida, how are you';}""")
        pg.wait_for_timeout(900)
        mic = pg.locator("#idaMic")
        chk("a microphone next to the arrow (where the browser can hear)", mic.is_visible())
        c.press(mic)
        chk("tap the mic, speak: what you said goes to Ida and she answers", wait_text_fn(pg, lambda: "You said: Hello Ida, how are you" in pg.locator("#idaLog").inner_text(), 8000), pg.locator("#idaLog").inner_text()[-200:])
        chk("the note on conversations says where the voice goes", "Apple" in pg.evaluate("()=>document.querySelector('#idaHowV').textContent"))
        if not c.mobile:
            x0 = pg.evaluate("()=>__cafe()")
            inp.fill(""); inp.type("eee wasd"); pg.wait_for_timeout(400)
            chk("typing in the field never acts in the game (E, WASD)", C()["open"] and inp.input_value() == "eee wasd")
            inp.fill("")
        chk("while she talks the room's chat bar is hidden", not pg.locator("#chatbar").is_visible() and not pg.locator("#chatBtn").is_visible())
        chk("the field says 'Tell Ida something…' and there is no 'Send' text button", inp.get_attribute("placeholder") == "Tell Ida something…" and "Send" not in pg.locator("#idaGo").inner_text())
        chk("no AI or Anthropic words in the talk itself", "Anthropic" not in pg.locator("#idaTalk").inner_text() and " AI " not in pg.locator("#idaTalk").inner_text())
        # her voice (Sisi, 7 Dec): her words go to the voice, in her own voice, and nothing of yours
        tts = lambda: [b for b in (pg.evaluate("()=>window.__ai||[]") or []) if b and b.get("kind") == "tts"]
        chk("what Ida says is read out in her own voice (only her words go there)", wait_text_fn(pg, lambda: any(b.get("voice") == "ida" and "Oat latte coming up" in b.get("text", "") for b in tts()), 4000)
            and not any("An oat latte please" == b.get("text") for b in tts()), str(tts())[:300])
        chk("no notebook any more (Sisi)", pg.locator("#idaBook").count() == 0 and pg.locator("#idaNote").count() == 0)
        c.press(pg.locator("#idaVoice"))
        chk("the speaker sticker turns her voice off", wait_text_fn(pg, lambda: pg.locator("#idaVoice").get_attribute("aria-pressed") == "false", 3000))
        n0 = len(tts()); inp.fill("Quiet please")
        if c.mobile: c.press(pg.locator("#idaGo"))
        else: inp.press("Enter")
        wait_text_fn(pg, lambda: "You said: Quiet please" in pg.locator("#idaLog").inner_text(), 6000); pg.wait_for_timeout(400)
        chk("with her voice off she answers in writing only", len(tts()) == n0, str(tts()[n0:])[:200])
        c.press(pg.locator("#idaVoice"))
        chk("and the sticker turns it on again", wait_text_fn(pg, lambda: pg.locator("#idaVoice").get_attribute("aria-pressed") == "true", 3000))
        # her story and, one tap deeper, the note on conversations
        c.press(pg.locator("#idaInfo"))
        chk("the little green book tells Ida's own story (no tech words there)", wait_text_fn(pg, lambda: C()["view"] == "about", 4000) and "Mochi" in pg.locator("#idaAbout").inner_text() and "Herbert" not in pg.locator("#idaAbout").inner_text() and "Anthropic" not in pg.locator("#idaAbout").inner_text())
        c.press(pg.locator("#idaHow"))
        chk("one tap deeper, 'A note on conversations' says plainly that she is an AI, what goes to Anthropic and to ElevenLabs", wait_text_fn(pg, lambda: C()["view"] == "how", 4000) and "AI" in pg.locator("#idaHowV").inner_text() and "Anthropic" in pg.locator("#idaHowV").inner_text() and "ElevenLabs" in pg.locator("#idaHowV").inner_text())
        chk("and there you can ask her to forget you", pg.locator("#idaFor").is_visible())
        c.press(pg.locator("#idaBack3"))
        chk("'Back' goes to her story again", wait_text_fn(pg, lambda: C()["view"] == "about", 3000))
        c.press(pg.locator("#idaBack2"))
        chk("'Back to Ida' returns to the talk", wait_text_fn(pg, lambda: C()["view"] == "talk" and pg.locator("#idaIn").is_visible(), 4000))
        # when something goes wrong she says it in her own words, never an error message
        pg.evaluate("()=>{window.__idaOff='parse';}")
        inp.fill("Hello again")
        c.press(pg.locator("#idaGo"))
        chk("if her answer gets lost she has lost her train of thought (no error message)", wait_text_fn(pg, lambda: "lost my train of thought" in pg.locator("#idaLog").inner_text(), 6000) and "didn't catch" not in pg.locator("#idaLog").inner_text())
        pg.evaluate("()=>{window.__idaOff='off';}")
        inp.fill("Are you there?")
        c.press(pg.locator("#idaGo"))
        chk("without the AI key on the server she is busy with a big order", wait_text_fn(pg, lambda: "big order" in pg.locator("#idaLog").inner_text(), 6000))
        c.press(pg.locator("#idaX"))
        chk("× closes the talk", wait_text_fn(pg, lambda: not C()["open"], 3000))
        chk("and the chat is back", wait_seen(pg, pg.locator("#chatbar" if not c.mobile else "#chatBtn"), 3000))
        # the chairs at the little tables: tap one and you sit down, tap it again and you get up
        c.point(*spot("seat0"))
        chk("the tapped seat gives a tiny sparkle (no box)", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__cafeSparks()") > 0, 600))
        chk(("tap" if c.mobile else "click") + " a chair at a round table: you walk over and sit down on it", wait_text_fn(pg, lambda: C()["seat"] == 0, 10000), str(C()))
        c.point(*spot("seat1"))
        chk("sit on another seat", wait_text_fn(pg, lambda: C()["seat"] == 1, 10000), str(C()))
        c.point(*spot("exit"))
        chk("the door at the bottom leads back to the garden", wait_text_fn(pg, lambda: not C()["room"], 12000), str(C()))
    finally:
        c.close()


def winter(pw, chk, device):
    # December: snow only on the hedges along the back of the garden, on the mountains and the cottage roof, and a light
    # snowfall; the lawn stays green and the plant names keep their colour (Sisi, 6 Dec 2026: the white lawn didn't look good)
    clip = dict(x=20, y=430, width=340, height=260)
    white, hedge, moving, flowers, fsnow, fmove, flakes, fflakes = {}, {}, {}, {}, {}, {}, {}, {}
    for season in ("none", "winter"):
        c = Ctx(pw, device, season=season); pg = c.pg
        # daylight: at dusk the whole garden is tinted and the snow is no longer white (the test failed after 4 pm in December)
        c.context.add_init_script("try{localStorage.setItem('garden-hour','13')}catch(e){}")
        try:
            c.enter(); pg.wait_for_timeout(1500)
            white[season] = snow_white(pg, clip)
            # the hedge row behind the lawn, in screen pixels
            y0 = pg.evaluate("()=>window.__garden(0,114)[1]"); y1 = pg.evaluate("()=>window.__garden(0,140)[1]")
            w = pg.evaluate("()=>innerWidth")
            hedge[season] = snow_white(pg, dict(x=0, y=max(0, int(y0)), width=int(w), height=max(4, int(y1 - y0))))
            flowers[season] = hedge_flowers(pg, dict(x=0, y=max(0, int(y0)), width=int(w), height=max(4, int(y1 - y0))))
            # the light snowfall is easiest to see against the sky
            sky = dict(x=10, y=40, width=370, height=75) if c.mobile else dict(x=20, y=80, width=560, height=50)
            moving[season] = moving_pixels(pg, sky, n=5)
            # the flakes the game draws, counted (exact; the pixel measure above shook with walking animals and clouds)
            fl = lambda: pg.evaluate("()=>window.__flakes()")
            flakes[season] = wait_text_fn(pg, lambda: fl()["ago"] < 500 and fl()["n"] > 0 and fl()["where"] == "garden", 3000)
            if season == "winter":
                # 1 Jan 2027: the snow vanished on New Year's Day under the Christmas tree; winter is December to February
                chk("winter runs from December to February (the date itself, not the test switch)", pg.evaluate("()=>window.__winMonths()") == [0, 1, 11], str(pg.evaluate("()=>window.__winMonths()")))
                col = pg.evaluate("()=>{const l=document.querySelector('.label');return l?getComputedStyle(l).color:''}")
                chk("in December the plant names keep their usual colour (the lawn is green)", col != "rgb(47, 95, 42)", col)
                c.menu()
                chk("the map opens over the winter garden", wait_seen(pg, pg.locator(".wml", has_text="Forest"), 5000))
            else:
                c.menu(); wait_seen(pg, pg.locator(".wml", has_text="Forest"), 5000)
            # the forest in December (9 Dec 2026): snow on the firs and the tree tops, no flowers, the same light snowfall
            c.press(pg.locator(".wml", has_text="Forest"))
            inf = wait_text_fn(pg, lambda: pg.evaluate("()=>window.__forest_t().room"), 8000)
            if season == "winter": chk("the map leads into the forest", inf)
            pg.evaluate("()=>window.__forestCalm(true)"); pg.wait_for_timeout(2500)   # the name banner fades
            w, h = pg.evaluate("()=>[innerWidth,innerHeight]")
            fclip = dict(x=0, y=int(h * .2), width=int(w), height=int(h * .6))
            fsnow[season] = pg.evaluate("()=>window.__forestSnow()")
            fmove[season] = moving_white(pg, fclip, n=4)
            fflakes[season] = wait_text_fn(pg, lambda: fl()["ago"] < 500 and fl()["n"] > 0 and fl()["where"] == "h4", 3000)
        finally:
            c.close()
    chk("in December the lawn stays green", white["winter"] < 0.03, str(white))
    chk("the rest of the year the grass is green too", white["none"] < 0.03, str(white))
    chk("in December the hedges behind the lawn carry snow", hedge["winter"] > hedge["none"] + 0.04, str(hedge))
    chk("the rest of the year red and orange flowers bloom in the hedges", flowers["none"] > 0.004, str(flowers))
    chk("in December the hedges carry no flowers between the snow (Vera: no flowers in snow)", flowers["winter"] < flowers["none"] * 0.15, str(flowers))
    chk("in December a light snow falls in the garden, and only then", flakes["winter"] and not flakes["none"], str(flakes) + str(moving))
    big, small = ("giant", "aoak", "pine"), ("fir", "oak")
    fw, fn = fsnow.get("winter", {}), fsnow.get("none", {})
    chk("in December the forest's big old crowns carry snow, the small trees don't (Sisi: calmer)",
        all(fw.get(k, 0) > fn.get(k, 0) + 20 for k in big) and all(fw.get(k, 99) == fn.get(k, 0) for k in small), str(fsnow))
    chk("and the light snow falls in the forest as well", fflakes.get("winter") and not fflakes.get("none"), str(fflakes) + str(fmove))


# --- magic potions: bought in the shop, drunk at once, two minutes as a giant, strongman, lightning, rider or with wings -----
def potions(pw, chk, device):
    c = Ctx(pw, device, frozen_clock=True); pg = c.pg
    P = lambda: pg.evaluate("()=>window.__pot()")
    me = uid("pot")
    c.context.add_init_script("try{localStorage.setItem('garden-coins-%s',JSON.stringify({n:200,v:1}))}catch(e){}" % me)
    c.context.add_init_script("try{localStorage.setItem('garden-hour','14')}catch(e){}")   # by day: at night the dark garden hides how much a giant covers
    def strip():
        x0, y0, x1, y1 = P()["box"]
        from PIL import Image
        return Image.open(io.BytesIO(pg.screenshot(clip=dict(x=x0, y=y0, width=max(4, x1 - x0), height=max(4, y1 - y0))))).convert("RGB")
    def coins():
        t = pg.locator("#coinN").inner_text().strip()
        return int(t) if t.isdigit() else -1
    def buy(name):
        c.press(pg.get_by_role("button", name="Coins and shop"))
        if not wait_text_fn(pg, lambda: pg.locator("#shopM.show").count() == 1, 4000): return False, {}
        pg.wait_for_timeout(300)
        pid = {"Giant potion": "potg", "Lightning potion": "potf"}[name]
        pg.evaluate("id=>window.__catGo(id)", pid); pg.wait_for_timeout(250)
        c.press(pg.locator("#shopList .cpg.on .shi", has_text=name).locator(".shb"))
        card = pg.locator("#shopM .cconf")
        asked = wait_seen(pg, card, 2000) and name in card.inner_text()
        c.press(card.get_by_role("button", name="Buy")); pg.wait_for_timeout(150)
        return asked, P()
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mia")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800)
        wait_text_fn(pg, lambda: coins() > 0, 6000)
        coins0 = coins()
        chk("some coins to spend", coins0 >= 100, str(coins0))
        c.press(pg.get_by_role("button", name="Coins and shop"))
        chk("Potions are out of the catalogue (Sisi, 15 Dec 2026: \"Potions bitte raus\")", wait_seen(pg, pg.locator("#shopList .ctoc").first, 4000) and pg.locator("#shopList .ctoc button", has_text="Potions").count() == 0 and pg.locator("#shopList .shi", has_text="Giant potion").count() == 0)
        c.press(pg.locator(".cattab[data-k=home]")); pg.wait_for_timeout(300)
        chk("and not in the Home Catalogue either", pg.locator("#shopList .shi", has_text="potion").count() == 0)
    finally:
        c.close()


# --- signing in is one field and one button: your email, a code, the garden (Sisi, 6 Dec 2026: "no password") ------------
def password_login(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + uid("pw")); box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mia")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1500)
        c.press(pg.get_by_role("button", name="Help")); pg.wait_for_timeout(600)
        chk("Help has Sign out", wait_seen(pg, c.btn("Sign out"), 3000))
        # a password as another way in (Sisi, 28 Dec 2026): set it in Help
        pwb = pg.get_by_role("button", name="Password", exact=True); npw = pg.locator("#help .pwset input[type=password]"); say = pg.locator("#help .pwsay")
        c.press(pwb); chk("Help -> Password opens one field", wait_seen(pg, npw, 2000))
        npw.fill("short"); npw.press("Enter"); pg.wait_for_timeout(300)
        chk("a short password is refused in words", "8 characters" in say.inner_text() and not pg.evaluate("()=>!!window.__upd"), say.inner_text())
        npw.fill("tulips-at-noon"); npw.press("Enter"); pg.wait_for_timeout(300)
        chk("a good one is saved", say.inner_text() == "Password saved." and pg.evaluate("()=>window.__upd.password") == "tulips-at-noon" and npw.input_value() == "", say.inner_text())
        # Delete account (App Store 5.1.1(v), 17 Dec 2026): the first tap only asks, the second sends 'delete-me'
        pg.evaluate("()=>{window.__ai=[];window.__aiReply=b=>{if(b&&b.kind==='delete-me'){sessionStorage.setItem('delme','1');return{ok:true};}return null;};}")
        c.press(c.btn("Delete account")); pg.wait_for_timeout(300)
        chk("Delete account asks once more first", seen(c.btn("Tap again: all gone")) and not pg.evaluate("()=>(window.__ai||[]).some(b=>b&&b.kind==='delete-me')"))
        c.press(c.btn("Tap again: all gone")); pg.wait_for_timeout(1200)
        chk("the second tap asks the server to delete the account", pg.evaluate("()=>sessionStorage.getItem('delme')==='1'"))
        pg.route("**/auth/v1/settings", lambda r: r.fulfill(status=200, content_type="application/json", headers={"Access-Control-Allow-Origin": "*"}, body='{"external":{"apple":true}}'))
        pg.goto(BASE + "?u=out")
        em = pg.get_by_placeholder("your@email.com")
        chk("the login screen is one email field and one button", wait_seen(pg, em, 8000) and not seen(pg.locator("#gPw"))
            and seen(c.btn("Email me a code")) and pg.locator("#gForm button").count() == 1)
        chk("it says plainly: your email, a code (no password line: Sisi, 10 Dec)", "send you a code" in pg.locator("#gMsg").inner_text().lower() and "password" not in pg.locator("#gMsg").inner_text().lower())
        banner = pg.locator("#gCount")
        chk("the banner is playful, no habit tracker words", wait_seen(pg, banner, 4000) and "your alpaca is already waiting" in banner.inner_text().lower().replace("\u00a0", " ") and "project" not in banner.inner_text().lower(), banner.inner_text() if banner.count() else "")
        em.fill("lia@x"); c.press(c.btn("Email me a code"))
        tok = pg.locator("#gBoxes")
        chk("the code step: 'You’ve got mail!' and six boxes for the 6-digit code (Supabase Email OTP Length)", wait_seen(pg, tok, 4000) and pg.evaluate("()=>!!window.__otp")
            and pg.locator("#gBoxes .gbx").count() == 6 and pg.locator("#gTok").get_attribute("maxlength") == "6" and seen(pg.get_by_text("You’ve got mail!")))
        chk("no other sign-in button between the text and the code boxes (25 Dec 2026)", not seen(pg.locator("#gApple")) and not seen(pg.locator("#gAlt")))
        addr = pg.locator("#gMsg .gmail")
        chk("the email address stands on its own paper chip", seen(addr) and addr.text_content().strip() == "lia@x", addr.text_content())
        chk("the cursor is in the code field by itself", wait_text_fn(pg, lambda: pg.evaluate("()=>document.activeElement.id==='gTok'"), 2000))   # it gets there after 50 ms, a person never types sooner
        pg.keyboard.type("12")
        chk("typed digits land in the boxes, the next box glows", pg.locator("#gBoxes .gbx").nth(1).inner_text() == "2" and "on" in (pg.locator("#gBoxes .gbx").nth(2).get_attribute("class") or ""), pg.evaluate("()=>[document.activeElement.id,document.getElementById('gTok').value,[...document.querySelectorAll('#gBoxes .gbx')].map(b=>b.innerText+'|'+b.className).join(',')].join(' / ')"))
        pg.keyboard.type("34"); pg.wait_for_timeout(1500)
        chk("four digits of a 6-digit code do not go in on their own", not pg.evaluate("()=>(window.__vo||[]).length"))
        c.press(c.btn("Enter the garden"))
        chk("sending a short code says how many digits it has", "6 digits" in pg.locator("#gMsg").inner_text() and not pg.evaluate("()=>(window.__vo||[]).length"))
        chk("the text is centred (Sisi, 10 Dec 2026)", pg.evaluate("()=>getComputedStyle(document.getElementById('gMsg')).textAlign") == "center")
        c.press(pg.locator("#gBack"))
        chk("'Use another email' goes back to the one field", wait_seen(pg, em, 3000) and "send you a code" in pg.locator("#gMsg").inner_text().lower())
        em.fill("noa@x"); em.press("Enter")
        chk("Enter in the email field sends the code too", wait_seen(pg, tok, 4000))
        pg.wait_for_timeout(300)
        fits = "()=>[...document.querySelectorAll('#gMsg .gl,#gCode .gnote .gl')].every(l=>l.offsetWidth&&l.scrollWidth<=l.clientWidth)"
        chk("the code step: short lines, one phrase each, none cut off (Sisi, 13 Dec 2026)", pg.evaluate(fits)
            and pg.locator("#gNoteT").inner_text().strip() == "Check your spam folder." and pg.locator("#gBack").inner_text().strip() == "Change email"
            and pg.locator("#gResend").inner_text().strip().startswith("Resend code"))
        pg.evaluate("()=>{window.__otpErr={message:'For security purposes, you can only request this after 40 seconds.'};localStorage.removeItem('garden-sent')}")
        pg.wait_for_timeout(1300); pg.locator("#gResend").click(); pg.wait_for_timeout(600)
        chk("a resend Supabase refuses does not claim a new code went out", "Not sent yet." in pg.locator("#gMsg").inner_text(), pg.locator("#gMsg").inner_text())
        pg.evaluate("()=>{window.__otpErr=null;localStorage.removeItem('garden-sent')}"); pg.wait_for_timeout(1300); pg.locator("#gResend").click(); pg.wait_for_timeout(600)
        chk("a resend that goes out says so, and to which address", "New code sent!" in pg.locator("#gMsg").inner_text() and pg.locator("#gMsg .gmail").text_content().strip() == "noa@x", pg.locator("#gMsg").inner_text())
        pg.evaluate("()=>{window.__otpErr={message:'Error sending confirmation email',code:'unexpected_failure'};localStorage.removeItem('garden-sent')}"); pg.wait_for_timeout(1300); pg.locator("#gResend").click(); pg.wait_for_timeout(600)
        chk("a mail the server could not send is said honestly", "No email went out." in pg.locator("#gMsg").inner_text() and "got mail" not in pg.locator("#gate .gh").inner_text().lower(), pg.locator("#gMsg").inner_text())
        pg.evaluate("()=>{window.__otpErr=null}")
        pg.locator("#gTok").focus()
        pg.keyboard.type("123456"); pg.wait_for_timeout(1500)
        chk("all six typed digits go in by themselves", pg.evaluate("()=>(window.__vo||[]).some(o=>o.token==='123456')"))
        # with a password: wrong, right, and "no password yet or forgotten" = a code, then choose one
        pg.goto(BASE + "?u=out"); wait_seen(pg, em, 8000); pg.evaluate("()=>localStorage.removeItem('garden-pending')")
        pg.goto(BASE + "?u=out"); wait_seen(pg, em, 8000); pg.evaluate("()=>{window.__pw={'lia@x':'tulips-at-noon'}}")
        lnk = pg.locator("#gPwL"); pwf = pg.locator("#gPw"); msg = pg.locator("#gMsg")
        em.fill("lia@x"); c.press(lnk); chk("'Use a password' shows the password field", seen(pwf) and seen(c.btn("Enter the garden")))
        pwf.fill("wrong-one"); pwf.press("Enter"); pg.wait_for_timeout(400)
        chk("a wrong password says so and stays", "didn\u2019t match" in msg.inner_text() and seen(pwf) and pwf.input_value() == "", msg.inner_text())
        c.press(lnk); chk("no password: one tap sends the code to the address already typed", wait_seen(pg, tok, 4000) and pg.evaluate("()=>window.__otp.email") == "lia@x")
        pg.locator("#gTok").focus(); pg.keyboard.type("123456")
        chk("after the code you choose a password", wait_text_fn(pg, lambda: "Choose a password" in msg.inner_text(), 4000) and not seen(em) and seen(c.btn("Save password")), msg.inner_text())
        pwf.fill("short"); pwf.press("Enter"); pg.wait_for_timeout(300); chk("too short is said", "8 characters" in msg.inner_text() and seen(pwf), msg.inner_text())
        pwf.fill("roses-at-dawn"); pwf.press("Enter")
        chk("saved, and you are in the garden", wait_text_fn(pg, lambda: not seen(pg.locator("#gate")), 8000) and pg.evaluate("()=>window.__upd.password") == "roses-at-dawn")
        pg.evaluate("()=>{window.__session=null}"); pg.goto(BASE + "?u=out"); wait_seen(pg, em, 8000); pg.evaluate("()=>{window.__pw={'lia@x':'roses-at-dawn'}}")
        em.fill("lia@x"); c.press(lnk); pwf.fill("roses-at-dawn"); pwf.press("Enter")
        chk("email and password lead into the garden", wait_text_fn(pg, lambda: not seen(pg.locator("#gate")), 8000))
    finally:
        c.close()


# --- music: it plays, and every room has its own tune (Sisi, 6 Dec 2026; the café: chill coffee-house jazz) ---------
def music(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    c.context.add_init_script("""(()=>{window.__osc=0;const AC=window.AudioContext||window.webkitAudioContext;if(!AC)return;const p=AC.prototype.createOscillator;AC.prototype.createOscillator=function(){window.__osc++;return p.apply(this,arguments);};})();""")
    M = lambda: pg.evaluate("()=>window.__music()")
    room = lambda x, y: pg.evaluate("([x,y])=>window.__room(x,y)", [x, y])
    tune = lambda k, ms=6000: wait_text_fn(pg, lambda: M()["tune"] == k and M()["on"], ms)
    def go(name):
        c.menu(); c.press(pg.locator(".wml", has_text=name)); pg.wait_for_timeout(1500)
    try:
        c.enter()
        vw, vh = pg.evaluate("()=>[innerWidth,innerHeight]"); c.point(vw / 2, vh * .6)
        chk("after the first tap the music plays in the garden", tune("garden"), str(M()))
        n0 = pg.evaluate("()=>window.__osc"); pg.wait_for_timeout(2500)
        chk("and keeps playing (new notes all the time)", pg.evaluate("()=>window.__osc") > n0 + 5)
        go("Café Puck")
        chk("Café Puck has its own tune: chill coffee-house jazz", tune("cafe"), str(M()))
        n0 = pg.evaluate("()=>window.__osc"); pg.wait_for_timeout(2500)
        chk("the café tune really plays", pg.evaluate("()=>window.__osc") > n0 + 5)
        go("Forest"); chk("the forest has its own tune", tune("forest"), str(M()))
        go("Garden"); pg.evaluate("()=>window.__quizOpen()"); chk("a game plays its chiptune", tune("arcade"), str(M()))
        pg.keyboard.press("Escape"); chk("and the garden's tune comes back", tune("garden"), str(M()))
        pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(1500)
        chk("the living room plays the record (the cottage tune unless you put on another)", tune("home"), str(M()))
        c.point(*room(204, 111))
        pg.wait_for_timeout(2500)   # the kitchen is out (KITCHEN_OFF, Sisi 24 Dec 2026): a plain wall on the right
        chk("no kitchen: a tap on the right edge keeps you in the living room", pg.evaluate("()=>window.__kitchen().room") == 0, str(M()))
        b = pg.locator("#bMusic"); c.press(b); pg.wait_for_timeout(800)
        chk("♪ turns the music off", not M()["on"] and not M()["wanted"], str(M()))
        icon = lambda: pg.evaluate("()=>getComputedStyle(document.getElementById('bMenu'),'::before').backgroundImage")
        off = icon(); chk("the menu button shows it from outside", off.startswith("url("))
        c.press(b); pg.wait_for_timeout(300)
        chk("music on: the plain menu button again", icon() == "none")
        chk("and on again", wait_text_fn(pg, lambda: M()["on"] and M()["wanted"], 4000), str(M()))
    finally:
        c.close()


# --- friends: water a friend's plants, the friend's game folds it in; tap a friend: stickers (Sisi, 14 Dec 2026) -------
def friend_water(pw, chk, device):
    import json
    c = Ctx(pw, device); pg = c.pg
    now = int(time.time() * 1000)
    plants = {"p": [{"k": "tree", "x": 150, "y": 250, "t": now - 600000, "b": 0, "w": 0}, {"k": "sunflower", "x": 70, "y": 236, "t": now - 9000000, "b": 0, "w": 0}], "v": 5}
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/uid-andre/x/flora']={path:'gardens/uid-andre/x/flora',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % json.dumps(plants))
    F = lambda: pg.evaluate("()=>window.__flora_state()")
    row = lambda: pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/fw-uid-andre']||{}).data)||null", SISI)
    try:
        # Sisi visits her friend André: his plants are thirsty, she may water them
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('meadow');}"); pg.wait_for_timeout(1200)
        chk("friend: the plants are there", wait_text_fn(pg, lambda: F()["n"] == 2, 8000), str(F()))
        coins = int(pg.locator("#coinN").inner_text() or 0)
        p0 = F()["plants"][0]["prog"]
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(3500)
        r = row()
        chk("friend: a tap waters it, written only in her own row", r is not None and len(r["p"]) == 1 and r["n"] == "Sisi", str(r))
        chk("friend: it grows a third of the way at once", F()["plants"][0]["prog"] > p0 + .25, str(F()))
        chk("friend: she gets 2 coins", int(pg.locator("#coinN").inner_text() or 0) == coins + 2)
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(2500)
        chk("friend: the same plant only once a day", len(row()["p"]) == 1, str(row()))
        host = pg.evaluate("()=>((window.__store['gardens/uid-andre/x/flora']||{}).data||{}).p[0].b")
        chk("friend: the host's own row is untouched", host == 0, str(host))
        # tap a friend: one card of stickers with one word each
        pg.evaluate("()=>{const r=document.getElementById('c').getBoundingClientRect();window.__actMenu(r.left+r.width/2,r.top+r.height*.6);}"); pg.wait_for_timeout(300)
        words = [pg.locator("#actMenu .amc", has_text=w) for w in ("Hug", "Kiss", "Push", "Splash")]
        chk("tap a friend: stickers Hug, Kiss, Push, Splash, no Wave (Sisi, 25 Dec 2026)", all(seen(w) for w in words) and pg.locator("#actMenu .amc", has_text="Wave").count() == 0)
        c.press(words[0]); pg.wait_for_timeout(300)
        chk("Hug closes the card", not seen(pg.locator("#actMenu .amc").first))
    finally:
        c.close()
    # back home as Sisi: André watered her tree; her game folds it in and tells her
    c = Ctx(pw, device); pg = c.pg
    mine = {"p": [{"k": "tree", "x": 150, "y": 250, "t": now - 600000, "b": 0, "w": 0}], "v": 5}
    fw = {"d": "x", "n": "André", "p": [{"t": now - 600000, "b": 8 * 3600000, "at": now - 60000}]}
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/%s/x/flora']={path:'gardens/%s/x/flora',data:%s};"
                              "v['gardens/uid-andre/x/fw-%s']={path:'gardens/uid-andre/x/fw-%s',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (SISI, SISI, json.dumps(mine), SISI, SISI, json.dumps(fw)))
    F = lambda: pg.evaluate("()=>window.__flora_state()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_function("()=>window.__area")   # the game comes in parts, a moment after the page
        pg.evaluate("()=>window.__area('meadow')")
        told = wait_text_fn(pg, lambda: pg.locator(".ptag", has_text="André watered your plants").count() > 0, 8000)
        chk("host: 'André watered your plants'", told)
        chk("host: the tree took the water", wait_text_fn(pg, lambda: F()["plants"][0]["prog"] > .3, 4000), str(F()))
    finally:
        c.close()


def talk(pw, chk, device):
    import json
    # talking in the café with answers A, B, C (Sisi, 28 Dec 2026): Otto's story, his reactions, what he remembers
    c = Ctx(pw, device); pg = c.pg
    T = lambda: pg.evaluate("()=>window.__talk()")
    box, btn = pg.locator("#talP .talq p"), pg.locator("#talP .tala button:not(.talo):not(.talnx)")
    def ready(ph):
        return wait_text_fn(pg, lambda: T()["ph"] == ph and T()["done"], 7000)
    def tap_otto():
        pg.evaluate("()=>window.__townSpot('otto')"); pg.wait_for_timeout(700); c.point(*pg.evaluate("()=>window.__townSpot('otto')")); pg.wait_for_timeout(500)
    def step(i):
        """choose answer i, read the reaction, go on"""
        a = ready("ask"); c.press(btn.nth(i)); b = ready("re"); t = T(); c.press(box); pg.wait_for_timeout(150); return (a and b, t)
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_function("()=>window.__talk&&window.__townAt"); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__townAt(10.8);window.__scene('cafe')}"); pg.wait_for_timeout(1500)
        tap_otto()
        chk("a tap on Otto opens his talk with three answers", ready("ask") and T()["ch"] == 0 and btn.count() == 3 and all(seen(btn.nth(i)) for i in range(3)), str(T()))
        r = btn.nth(2).bounding_box(); vp = pg.viewport_size
        chk("everything fits on the screen", r["y"] + r["height"] <= vp["height"] and pg.locator("#talP .talb").bounding_box()["y"] > 0, str(r))
        nx = pg.locator("#talP .talnx"); ready("ask"); c.press(btn.nth(2)); ok = ready("re"); t = T(); chk("a cheeky answer: he is startled", ok and t["face"] == "s", str(t))
        chk("your answer stands as a quiet line, one button goes on", seen(nx) and "Next" in nx.inner_text() and pg.locator("#talP .talyou").inner_text().startswith("You: ") and not any(btn.nth(i).is_visible() for i in range(3)))
        c.press(nx); pg.wait_for_timeout(200); chk("Next leads to the next question", T()["ph"] == "ask" and T()["i"] == 1, str(T()))
        c.press(pg.locator("#talP .talx")); pg.wait_for_timeout(300); shut = not T()["on"]; tap_otto()
        chk("the x closes it, the talk waits where it was", shut and T()["i"] == 1, str(T()))
        step(1); ok, t = step(2)
        chk("at the end an open question", ready("end") and "gave it to somebody" in T()["text"], str(T()))
        c.press(box); pg.wait_for_timeout(300); row = T()["row"]["otto"]
        chk("he remembers your answers", not T()["on"] and row["a"] == ["CBC"] and row["c"] == 1 and row["l"] == 0, str(row))
        tap_otto(); chk("the same day: small talk, not the next chapter", ready("ask") and T()["ch"] == -1, str(T()))
        step(0); chk("after it he is done", wait_text_fn(pg, lambda: not T()["on"], 3000))
        pg.evaluate("()=>{const r=window.__talk().row.otto;window.__talkSet('otto',{d:r.d-1})}"); pg.wait_for_timeout(1200)
        key = "data/users/%s/garden" % SISI; saved = pg.evaluate("k=>JSON.stringify(window.__store[k].data)", key)   # what the server has, for the next start
        c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v[%s]={path:%s,data:%s};Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (json.dumps(key), json.dumps(key), saved))
        pg.reload(); pg.wait_for_function("()=>window.__talk&&window.__townAt"); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__townAt(10.8);window.__scene('cafe')}"); pg.wait_for_timeout(1500); tap_otto()
        chk("the next day the story goes on, and he is still a little cross", ready("hi") and T()["ch"] == 1 and T()["face"] == "m" and "comedian" in T()["text"], str(T()))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        pg.evaluate("()=>window.__talkSet('otto',{c:3,l:6,a:['BBB','AAA','AAC']})"); tap_otto(); ready("hi"); c.press(box)
        chk("he quotes what you answered in an earlier chapter", ready("ask") and "You owe me a coat" in T()["text"], str(T()))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        # Marta, Pia, Leon and Ida have their own stories (28 Dec 2026)
        for who, h in (("marta", 7.5), ("pia", 15.5), ("leon", 12.0)):
            spot = None
            for k in range(48):
                spot = pg.evaluate("h=>{window.__townAt(h);return window.__townSpot('%s')}" % who, (h + k / 2) % 24)
                if spot and pg.evaluate("()=>window.__talk('%s')" % who): break
            chk("%s has a story with three answers" % who, bool(spot) and ready("ask") and T()["who"] == who and T()["ch"] == 0, str(T()))
            if who == "pia":
                step(2); step(2); step(2); ready("end"); c.press(box); pg.wait_for_timeout(200)
                chk("a cheeky chapter with Pia is no gossip about Pia", pg.evaluate("()=>window.__talk().row.pia.c") == 1)
            pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        pg.evaluate("()=>window.__townAt(10.8)"); pg.wait_for_timeout(600)
        c.point(*pg.evaluate("()=>window.__cafeSpot('ida')")); pg.wait_for_timeout(500); ready("ask")
        own = pg.locator("#talP .talo")
        chk("Ida tells about Puck, with a way to your own words", T()["who"] == "ida" and seen(own), str(T()))
        r = own.bounding_box(); chk("Ida's answers fit too", r["y"] + r["height"] <= vp["height"], str(r))
        c.press(own); pg.wait_for_timeout(700)
        chk("your own words: her other paper opens", not T()["on"] and seen(pg.locator("#idaP")))
        pg.screenshot(path="/tmp/talk-%s.png" % ("phone" if c.mobile else "desk"))
    finally:
        c.close()


def shift(pw, chk, device):
    # your own shift in the tree café (28 Dec 2026): the board, the counter, the guests' wishes, the pay; a friend helps
    c = Ctx(pw, device); a = c.pg
    Q = lambda p=None: (p or a).evaluate("()=>window.__shift()")
    at = lambda k, p=None: (p or a).evaluate("k=>window.__shiftAt(k)", k)
    def serve_one(p):
        """take what somebody waits for, bring it over"""
        w = wait_text_fn(p, lambda: any(g["st"] == "wait" for g in Q(p)["guests"]), 9000)
        g = [g for g in Q(p)["guests"] if g["st"] == "wait"][-1]; n = Q(p)["count"]
        c2 = lambda k: (p.touchscreen.tap(*at(k, p)) if c.mobile else p.mouse.click(*at(k, p)))
        c2(g["w"]); took = wait_text_fn(p, lambda: g["w"] in (Q(p)["tray"] or []), 5000)
        c2({"id": g["id"]}); ok = wait_text_fn(p, lambda: Q(p)["count"] > n, 6000)
        return w and took and ok
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(3000)
        a.evaluate("()=>{window.__townAt(9.5);window.__scene('cafe')}"); a.wait_for_timeout(1500)
        c.point(*at("board"))
        chk("a tap on the board takes a place: the shift runs, Ida has her break", wait_text_fn(a, lambda: Q()["me"] and Q()["on"], 8000), str(Q()))
        chk("a guest gets what they wish for from the counter", serve_one(a), str(Q()))
        st = a.evaluate("()=>window.__shiftStand()")
        chk("behind the counter no cake hides you, at any of the four tiles", st["at"] == sorted(st["at"]) and all(abs(x - k) >= 15 for x in st["at"] for k in st["cakes"]), str(st))
        wait_text_fn(a, lambda: any(g["st"] == "wait" for g in Q()["guests"]), 6000)
        i = a.evaluate("()=>{window.__shiftSet({tray:[0,1],left:60,row:4,rush:0});return window.__shiftWant({w:0,w2:1,t0:performance.now()/1000})}"); n = Q()["count"]
        (a.touchscreen.tap if c.mobile else a.mouse.click)(*at({"id": i}))
        chk("a guest with two wishes gets both at once, the fifth in a row starts the sugar rush", wait_text_fn(a, lambda: Q()["count"] == n + 3 and Q()["rush"] > 0, 6000), str(Q()))
        a.evaluate("()=>window.__shiftSet({left:50})"); a.wait_for_timeout(900); n = Q()["count"]
        chk("Herr Krümel is on the counter", Q()["mouse"], str(Q()))
        (a.touchscreen.tap if c.mobile else a.mouse.click)(*at("mouse"))
        chk("a tap catches him", wait_text_fn(a, lambda: Q()["count"] >= n + 2 and not Q()["mouse"], 3000), str(Q()))
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre&g=" + SISI); b.wait_for_timeout(3000)
        if seen(b.locator("#nm")): b.fill("#nm", "André"); b.click('#wBody button[aria-label="Boy"]'); b.click("#done"); b.wait_for_timeout(700)
        b.evaluate("()=>{window.__townAt(9.5);window.__scene('cafe')}"); b.wait_for_timeout(1800)
        chk("a friend sees the same round", Q(b)["on"] and not Q(b)["me"], str(Q(b)))
        a.evaluate("()=>window.__shiftSet({left:60})")
        (b.touchscreen.tap if c.mobile else b.mouse.click)(*at("board", b))
        chk("and takes the second place", wait_text_fn(b, lambda: Q(b)["me"] and Q(b)["crew"] == 2, 8000), str(Q(b)))
        chk("what the friend serves counts for both", serve_one(b), str((Q(), Q(b))))
        b.screenshot(path="/tmp/shift-%s.png" % ("phone" if c.mobile else "desk"))
        a.bring_to_front(); coins = a.evaluate("()=>window.__cafe().coins"); a.evaluate("()=>window.__shiftSet({count:12,left:1.5})")
        chk("the goal pays 15 coins", wait_text_fn(a, lambda: (Q()["end"] or {}).get("pay") == 15 and a.evaluate("()=>window.__cafe().coins") == coins + 15, 5000), str(Q()))
        chk("the shift is over, you stand in the clearing", not Q()["me"] and a.evaluate("()=>window.__cafe().y") >= 168, str(a.evaluate("()=>window.__cafe()")))
        chk("the friend's shift ends with it", wait_text_fn(b, lambda: not Q(b)["me"], 6000), str(Q(b)))
        a.evaluate("()=>window.__cafeSit(12)"); a.wait_for_timeout(1200)
        ys = a.evaluate("()=>new Promise(r=>{const L=[],t=setInterval(()=>L.push(Math.round(window.__cafe().y)),40);window.__cafeStand();window.__cafeWalk(116,240);setTimeout(()=>{clearInterval(t);r(L)},1800)})")
        chk("from the balcony you come down over the mushroom steps", sum(1 for s in (84, 100, 116, 132) if any(abs(y - s) <= 4 for y in ys)) >= 3 and ys[-1] >= 168, str(ys))
        a.evaluate("()=>window.__cafeSpot('exit')"); a.wait_for_timeout(500); c.point(*at("board")); wait_text_fn(a, lambda: Q()["me"], 8000)
        c.point(*at("board")); chk("a second tap on the board ends it early", wait_text_fn(a, lambda: not Q()["me"], 4000), str(Q()))
    finally:
        c.close()


# --- a gift in a friend's mailbox: sending is out since 25 Dec 2026, older gifts still arrive in the crate ---
def friend_gift(pw, chk, device):
    import json
    now = int(time.time() * 1000)
    veg = {"p": [], "b": {"carrot": 3, "radish": 2}, "n": 1, "v": 50}
    def ctx(extra):
        c = Ctx(pw, device)
        keys = {"gardens/%s/x/veg" % SISI: veg}; keys.update(extra)
        c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){" + "".join(
            "v[%s]={path:%s,data:%s};" % (json.dumps(k), json.dumps(k), json.dumps(d)) for k, d in keys.items()) +
            "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});")
        return c
    G = lambda pg: pg.evaluate("()=>window.__giftDbg()")
    c = ctx({}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}"); pg.wait_for_timeout(1000)
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(800)
        g = G(pg)
        chk("friend's mailbox: only Letter and Picture, nothing from the crate", g["open"] and g["cells"] == ["Letter", "Picture"], str(g))
        c.press(pg.locator("#giftCard .amc[aria-label=Picture]")); pg.wait_for_timeout(800)
        chk("Picture opens the drawing pad", seen(pg.locator("#mailM .ltrpad")))
    finally:
        c.close()
    c = ctx({"gardens/uid-andre/x/gift-%s" % SISI: {"d": "2026-12-15", "n": "André", "k": "pumpkin", "at": now - 60000}}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}")
        chk("home: a gift from André waits", wait_text_fn(pg, lambda: len(G(pg)["pend"]) == 1, 6000), str(G(pg)))
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(800)
        chk("the mailbox shows it", G(pg)["cells"] == ["Pumpkin"], str(G(pg)))
        c.press(pg.locator("#giftCard .amc").first); pg.wait_for_timeout(800)
        chk("tap: it goes in the crate, and only once", pg.evaluate("()=>window.__veg_state().crate.pumpkin") == 1 and not G(pg)["pend"], str(G(pg)))
        pg.wait_for_timeout(1500)
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(800)
        chk("the mailbox keeps a letter from André", seen(pg.locator("#mailM .mlt .mt", has_text="André")))
    finally:
        c.close()


# --- letters to friends (Sisi, 15 Dec 2026: "Freunden Briefe schreiben, die kommen in deren Briefkasten an") ---
def open_letter(c, loc):
    # the envelopes lie on each other: tap the strip that shows, with the name
    b = loc.bounding_box(); c.point(b["x"] + b["width"] / 2, b["y"] + b["height"] - 24)

def bouquet(pw, chk, device):
    # bouquets (Sisi, 28 Dec 2026, "Ja, bauen"): only the tulip's third tab picks; the places are free again; one goes to a friend, one to Ida, one into the vase
    import json
    now = int(time.time() * 1000); K = ["tulips", "daisy", "bluelily", "minirose", "daff", "poppy"]; B = ["tulips", "daisy", "daisy"]
    def ctx(row, store=None):
        c = Ctx(pw, device)
        c.context.add_init_script("localStorage.setItem('garden-hour','14');if(!localStorage.getItem('bqt')){localStorage.setItem('bqt','1');localStorage.setItem('garden-flora-%s',%s);}" % (SISI, json.dumps(json.dumps(row))))
        if store: c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){" + "".join(
            "v[%s]={path:%s,data:%s};" % (json.dumps(k), json.dumps(k), json.dumps(d)) for k, d in store.items()) + "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});")
        return c
    Q = lambda pg: pg.evaluate("()=>window.__bq()")
    N = lambda pg: pg.evaluate("()=>window.__flora_state().n")
    c = ctx({"p": [{"k": K[i % 6], "x": 40 + (i % 4) * 13, "y": 300 + i // 4 * 14, "t": now - 864 * 10 ** 5 + i, "b": 0, "w": 0} for i in range(8)] + [{"k": "cactus", "x": 170, "y": 300, "t": now - 864 * 10 ** 5 + 50}], "v": 999}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('meadow');}"); pg.wait_for_timeout(1200)
        chk("no question about old projects", pg.locator("#stillM").count() == 0)
        c.point(*pg.evaluate("()=>window.__bqSpot(0)")); pg.wait_for_timeout(500)
        chk("an ordinary tap picks nothing", N(pg) == 9 and not Q(pg)["on"])
        c.press(c.btn("Plant")); pg.wait_for_timeout(500); c.press(c.btn("Bouquet")); pg.wait_for_timeout(700)
        chk("the tab starts picking: eight little flowers, not the cactus", Q(pg)["on"] and Q(pg)["can"] == 8 and seen(pg.locator("#bqBar")), str(Q(pg)))
        chk("nothing to tie yet", pg.locator("#bqBar [aria-label=Tie]").is_disabled())
        for i in range(4): c.point(*pg.evaluate("()=>window.__bqSpot(0)")); pg.wait_for_timeout(200)
        chk("four picked, none gone for good", Q(pg)["n"] == 4 and N(pg) == 9, str(Q(pg)))
        c.press(pg.locator("#bqBar [aria-label=Undo]")); pg.wait_for_timeout(200)
        chk("Undo puts one back", Q(pg)["n"] == 3 and Q(pg)["can"] == 5)
        c.press(pg.locator("#bqBar [aria-label=Close]")); pg.wait_for_timeout(300)
        chk("the x brings all back", not Q(pg)["on"] and N(pg) == 9 and Q(pg)["can"] == 8 and Q(pg)["bq"] == [])
        c.press(c.btn("Plant")); pg.wait_for_timeout(500); c.press(c.btn("Bouquet")); pg.wait_for_timeout(700)
        for i in range(3): c.point(*pg.evaluate("()=>window.__bqSpot(0)")); pg.wait_for_timeout(200)
        c.press(pg.locator("#bqBar [aria-label=Tie]")); pg.wait_for_timeout(800)
        chk("tied: you carry three, their places are free", len(Q(pg)["bq"]) == 3 and N(pg) == 6, str(Q(pg)))
        chk("where it can go", all(seen(pg.locator(".bqgo [aria-label='%s']" % w)) for w in ("Friends", "Café", "Room")))
        c.press(pg.locator(".bqgo [aria-label=Room]")); pg.wait_for_timeout(1500)
        chk("into the vase in the room", len(Q(pg)["vs"]) == 3 and Q(pg)["bq"] == [] and pg.evaluate("()=>window.__sceneNow()") == "house", str(Q(pg)))
        row = pg.evaluate("s=>(window.__store['gardens/'+s+'/x/flora']||{}).data", SISI)
        chk("saved with the plants", row and len(row.get("vs", [])) == 3 and "bq" not in row and len(row["p"]) == 6, str(row)[:300])
    finally: c.close()
    # to a friend, at their mailbox
    c = ctx({"p": [], "v": 999, "bq": B}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}"); pg.wait_for_timeout(1000)
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(700)
        c.press(pg.locator("#giftCard .amc[aria-label=Flowers]")); pg.wait_for_timeout(1200)
        row = pg.evaluate("s=>(window.__store['gardens/'+s+'/x/ltr-uid-andre']||{}).data", SISI)
        chk("the flowers lie in her own letters to André, her hand is empty", row and row["l"][-1].get("b") == B and Q(pg)["bq"] == [], str(row))
        chk("the paper says it was sent", seen(pg.locator("#mailM .ltrdone .bqcv")))
    finally: c.close()
    # to Ida, once a day
    c = ctx({"p": [], "v": 999, "bq": B}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__scene('cafe');window.__townAt(16);}"); pg.wait_for_timeout(1500)
        coins = pg.evaluate("()=>window.__flora_state().coins")
        c.point(*pg.evaluate("()=>{const n=window.__idaNow();return window.__room(n.x,n.y-14)}")); wait_text_fn(pg, lambda: Q(pg)["bq"] == [], 6000)
        chk("Ida takes them and pays ten", Q(pg)["bq"] == [] and pg.evaluate("()=>window.__flora_state().coins") == coins + 10, str(Q(pg)))
    finally: c.close()
    # from a friend: they open in the mailbox and go into the vase
    c = ctx({"p": [], "v": 999}, {"gardens/uid-andre/x/ltr-%s" % SISI: {"n": "André", "l": [{"b": B, "at": now + 1000}, {"b": ["cactus", "x", "y"], "at": now}]}}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}")
        chk("only real flowers arrive", wait_text_fn(pg, lambda: len(pg.evaluate("()=>window.__ltrDbg().all")) == 1, 8000)); pg.wait_for_timeout(600)
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(800)
        b = pg.locator("#mailM .mlt[aria-label^='Flowers from André']").bounding_box(); c.point(b["x"] + b["width"] / 2, b["y"] + b["height"] - 12)
        pg.locator("#mailM .mbvase").wait_for(state="visible", timeout=6000); pg.wait_for_timeout(2200); c.press(pg.locator("#mailM .mbvase")); pg.wait_for_timeout(400)
        chk("André's flowers stand in her vase", Q(pg)["vs"] == B, str(Q(pg)))
    finally: c.close()


def friend_letter(pw, chk, device):
    import json
    now = int(time.time() * 1000)
    def ctx(keys):
        c = Ctx(pw, device)
        c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){" + "".join(
            "v[%s]={path:%s,data:%s};" % (json.dumps(k), json.dumps(k), json.dumps(d)) for k, d in keys.items()) +
            "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});")
        return c
    L = lambda pg: pg.evaluate("()=>window.__ltrDbg()")
    # visiting André: his mailbox has a Letter sticker; the letter goes only into her own row
    c = ctx({}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}"); pg.wait_for_timeout(1000)
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(800)
        chk("friend's mailbox: a Letter sticker", seen(pg.locator("#giftCard .amc[aria-label=Letter]")))
        c.press(pg.locator("#giftCard .amc[aria-label=Letter]")); pg.wait_for_timeout(800)
        chk("the writing paper opens, to André", seen(pg.locator("#ltrTxt")) and "André" in pg.locator("#mailT").inner_text())
        pg.fill("#ltrTxt", "See you at the jetty!")
        c.press(pg.locator("#mailM .ltrstk[aria-label=Send]")); pg.wait_for_timeout(1200)
        row = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/ltr-uid-andre']||{}).data)||null", SISI)
        chk("the letter is written only in her own row", row is not None and row["n"] == "Sisi" and row["l"][-1]["t"] == "See you at the jetty!", str(row))
        chk("the paper says it was sent", L(pg)["sent"] and seen(pg.locator("#mailM .ltrdone")))
        chk("nothing leads to an album or another list", pg.locator("#mailM .mlback").count() == 0)
        pg.evaluate("()=>window.__ltrWrite('uid-andre','p')"); pg.wait_for_timeout(500)
        chk("a picture: the drawing pad, twelve pencils and a rubber", seen(pg.locator("#mailM .ltrpad")) and pg.locator("#mailM .ltrsw").count() == 13)
        bx = pg.locator("#mailM .ltrpad").bounding_box()
        c.press(pg.locator("#mailM .ltrsw").nth(2)); pg.mouse.move(bx["x"] + 20, bx["y"] + 20); pg.mouse.down(); pg.mouse.move(bx["x"] + bx["width"] - 20, bx["y"] + 20, steps=4); pg.mouse.up()
        c.press(pg.locator("#mailM .ltrstk[aria-label=Send]")); pg.wait_for_timeout(1200)
        row = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/ltr-uid-andre']||{}).data)||null", SISI)
        d = (row or {}).get("l", [{}])[-1].get("d", "")
        chk("the pencil drawing goes in her row: one red stroke across", d[:1] == "2" and "." not in d and len(d) >= 1 + 4 * 4, str(row)[:200])
    finally:
        c.close()
    # at home: André's letter is in the mailbox; open it, reply from there
    c = ctx({"gardens/uid-andre/x/ltr-%s" % SISI: {"n": "André", "l": [{"g": "picnic", "t": "Sunday?", "at": now - 90000}, {"t": "Come fishing tonight?", "at": now - 60000}]}}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}")
        chk("home: André's letters are found", wait_text_fn(pg, lambda: len(L(pg)["all"]) == 2, 6000), str(L(pg)))
        chk("unread post: the envelope floats over the mailbox", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__mailNews()"), 6000))
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(800)
        chk("own mailbox: only letters to open, nothing to write", pg.locator("#mailM .mlw").count() == 0 and seen(pg.locator("#mailM .mlt.new .mt", has_text="André")))
        open_letter(c, pg.locator("#mailM .mlt", has_text="André").first); pg.wait_for_timeout(200)
        chk("a new letter: the seal breaks, the letter slides out", pg.locator("#mailM .mbstage").count() == 1)
        chk("the letter reads what he wrote", wait_seen(pg, pg.locator("#mailM .mlv"), 6000) and "Come fishing tonight?" in pg.locator("#mailM .mlv").inner_text())
        chk("Report waits behind the dots", not seen(pg.locator("#mailM .ltrrep")))
        c.press(pg.locator("#mailM .mbmore")); chk("a tap on the dots shows Report", seen(pg.locator("#mailM .ltrrep")))
        c.press(pg.locator("#mailM .mblove")); pg.wait_for_timeout(700)
        row = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/ltr-uid-andre']||{}).data)||null", SISI) or {}
        chk("Love: one heart for this letter, only in her own row", [h["y"] for h in row.get("h", [])] == [now - 60000] and not row["l"], str(row)[:200])
        c.press(pg.locator("#mailM .ltrstk[aria-label=Reply]")); pg.wait_for_timeout(500)
        chk("Reply opens the writing paper, to André", seen(pg.locator("#ltrTxt")) and "André" in pg.locator("#mailT").inner_text())
        pg.fill("#ltrTxt", "Yes, at six!"); c.press(pg.locator("#mailM .ltrstk[aria-label=Send]")); pg.wait_for_timeout(1000)
        row = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/ltr-uid-andre']||{}).data)||null", SISI) or {}
        chk("the answer is in her row, the heart stays", row["l"][-1]["t"] == "Yes, at six!" and len(row["h"]) == 1, str(row)[:200])
        c.press(pg.locator("#mailM .mx")); pg.wait_for_timeout(400)
        chk("× leads back into the mailbox", seen(pg.locator("#mailM .mltl")))
        order = pg.evaluate("()=>[...document.querySelectorAll('#mailM .mlt')].map(b=>b.classList.contains('new'))")
        chk("new letters lie on top, the opened one below with its day", order == sorted(order, reverse=True) and False in order and "Today" in pg.locator("#mailM .mlt.read", has_text="André").first.inner_text(), str(order))
        open_letter(c, pg.locator("#mailM .mlt.new", has_text="André").first); wait_seen(pg, pg.locator("#mailM .mlv"), 6000)
        chk("a voucher sent before still opens, with its Yes!", "Sunday?" in pg.locator("#mailM .ltrcp").inner_text() and seen(pg.locator("#mailM .ltrstk[aria-label='Yes!']")))
        zk = "gardens/%s/x/zoo" % SISI
        zrow = lambda: pg.evaluate("(k)=>((window.__store[k]||{}).data)||null", zk)
        chk("opened letters are noted in her row", wait_text_fn(pg, lambda: len((zrow() or {}).get("rd", [])) == 2, 6000), str(zrow())[:300])
        zoo = zrow()
    finally:
        c.close()
    # another device (nothing stored in the browser): what was read stays read; André's waterings of one day are one note
    # (André, 26 Dec 2026: "Die Briefe sind immer wieder ungelesen in der Post")
    if not zoo: return
    day = time.strftime("%Y-%m-%d"); t0 = now - 5 * 3600000
    for l in zoo["m"]: l["r"] = 1
    c = ctx({zk: zoo, "gardens/uid-andre/x/ltr-%s" % SISI: {"n": "André", "h": [{"y": now - 9000000, "at": now - 40000}], "l": [{"g": "picnic", "t": "Sunday?", "at": now - 90000}, {"t": "Come fishing tonight?", "at": now - 60000}]},
             "gardens/uid-andre/x/fw-%s" % SISI: {"d": day, "n": "André", "p": [{"t": t0, "b": 1000, "at": now - 50000}]}}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}")
        chk("another device: the watering and his heart are new", wait_text_fn(pg, lambda: len(L(pg)["all"]) == 2 and pg.evaluate("()=>window.__mailNews()"), 9000))
        c.point(*pg.evaluate("()=>window.__mailSpot()")); pg.wait_for_timeout(800)
        chk("another device: the read letters stay read", pg.locator("#mailM .mlt").count() >= 3 and pg.locator("#mailM .mlt.new").count() == 2, str(pg.locator("#mailM .mlt.new").count()))
        open_letter(c, pg.locator("#mailM .mlt.new").first); wait_seen(pg, pg.locator("#mailM .mlv"), 6000)
        chk("his heart says so", "loves your letter" in pg.locator("#mailM .mlv").inner_text())
        c.press(pg.locator("#mailM .mx")); pg.wait_for_timeout(300)
        open_letter(c, pg.locator("#mailM .mlt.new").first); wait_seen(pg, pg.locator("#mailM .mlv"), 6000)
        chk("all read: no envelope over the mailbox", not pg.evaluate("()=>window.__mailNews()"))
        pg.evaluate("([k,t,at])=>{window.__store[k].data.p.push({t:t,b:1000,at:at});}", ["gardens/uid-andre/x/fw-%s" % SISI, t0 + 5000, now + 1000])
        pg.evaluate("()=>window.__fwNow()"); pg.wait_for_timeout(800)
        chk("he waters one more plant that day: still read", not pg.evaluate("()=>window.__mailNews()"))
    finally:
        c.close()


# --- your island, likes and views (Sisi, 15 Dec 2026: "jeder gestaltet seine Spaces und bekommt Likes und Aufrufe") ---
def likes(pw, chk, device):
    import json, datetime
    day = datetime.date.today().isoformat()
    def ctx(keys):
        c = Ctx(pw, device)
        c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){" + "".join(
            "v[%s]={path:%s,data:%s};" % (json.dumps(k), json.dumps(k), json.dumps(d)) for k, d in keys.items()) +
            "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});")
        return c
    L = lambda pg: pg.evaluate("()=>window.__likesDbg()")
    row = lambda pg, k: pg.evaluate("(p)=>((window.__store[p]||{}).data)||null", k)
    # Sisi visits André: a heart sticker in the top row; a like and a view go into her own rows
    c = ctx({"gardens/uid-x1/x/like-uid-andre": {"g": 1, "h": 0}}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);}")
        chk("visiting: the like sticker shows, with the likes so far", wait_text_fn(pg, lambda: L(pg)["shown"] and L(pg)["n"] == "1", 6000), str(L(pg)))
        v = row(pg, "gardens/%s/x/view-uid-andre" % SISI)
        chk("the visit counts as a view, in her own row", v is not None and v["d"] == day and v["n"] == 1, str(v))
        c.press(pg.get_by_role("button", name=re.compile("^Like"))); pg.wait_for_timeout(800)
        r = row(pg, "gardens/%s/x/like-uid-andre" % SISI)
        chk("a tap likes the garden: her own row, and the count goes up", r == {"g": 1, "h": 0} and L(pg)["n"] == "2", str(r) + str(L(pg)))
        c.press(pg.get_by_role("button", name=re.compile("^Liked"))); pg.wait_for_timeout(800)
        chk("a second tap takes it back", row(pg, "gardens/%s/x/like-uid-andre" % SISI) == {"g": 0, "h": 0} and L(pg)["n"] == "1")
        again = pg.evaluate("(d)=>window.__likes.view('uid-andre',d)", day); pg.wait_for_timeout(300)
        chk("one view a day, however often", again is False and row(pg, "gardens/%s/x/view-uid-andre" % SISI)["n"] == 1)
    finally:
        c.close()
    # at home: what others gave her adds up in her public row
    c = ctx({"gardens/uid-andre/x/like-%s" % SISI: {"g": 1, "h": 1}, "gardens/uid-x1/x/like-%s" % SISI: {"g": 1, "h": 0},
             "gardens/uid-andre/x/view-%s" % SISI: {"d": day, "n": 3}, "gardens/uid-x1/x/view-%s" % SISI: {"d": day, "n": 2}}); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);}")
        chk("at home: no like sticker", not L(pg)["shown"])
        chk("her garden counts 3 likes and 5 views", wait_text_fn(pg, lambda: (L(pg)["isl"]["l"] == {"g": 2, "h": 1} and L(pg)["isl"]["w"] == 5), 6000), str(L(pg)["isl"]))
        pub = lambda: (row(pg, "gardens/" + SISI) or {}).get("isl") or {}
        chk("and puts them on her public garden row", wait_text_fn(pg, lambda: pub().get("w") == 5, 6000), str(pub()))
    finally:
        c.close()


# --- the friend book says when a friend was last online (Sisi, 25 Dec 2026) ---
def friend_online(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    # André was here 3 days ago
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){const d=v['gardens/uid-andre'].data;d.seen=d.saved=Date.now()-3*864e5;"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__firstSet&&window.__firstSet(9)")
        c.press(c.btn("Friends")); pg.wait_for_timeout(900)
        him = pg.locator("#glist .fkph", has_text="André")
        chk("under a friend's name: when he was last online", him.locator(".pst").inner_text() == "3 days ago", him.inner_text())
        chk("the line isn't cut off", him.evaluate("e=>e.querySelector('.pst').getBoundingClientRect().width<=e.getBoundingClientRect().width+1"))
        c.press(him); pg.wait_for_timeout(700)
        t = pg.locator("#fbPageBox .fkfacts span", has_text=re.compile("last online", re.I))
        chk("his page says it too", t.count() == 1 and "3 days ago" in t.inner_text())
    finally:
        c.close()


# --- leaving the app (swiped away, locked, another tab) makes you offline for friends at once, coming back online again (Sisi, 28 Dec 2026) ---
def friend_leaves(pw, chk, device):
    c = Ctx(pw, device); a = c.pg
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(2500)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre"); b.wait_for_timeout(2500)
        b.get_by_role("button", name="Boy").first.click(); b.locator("#nm").fill("André"); b.locator("#done").click(); b.wait_for_timeout(600)
        b.evaluate("s=>window.__invite.befriend(s)", SISI); a.evaluate("()=>window.__invite.befriend('uid-andre')")
        a.bring_to_front(); a.evaluate("()=>window.__firstSet&&window.__firstSet(9)")
        c.press(c.btn("Friends")); a.wait_for_timeout(700)
        st = lambda: a.evaluate("()=>{const e=[...document.querySelectorAll('#glist .fkph')].find(x=>x.textContent.includes('André'));const p=e&&e.querySelector('.pst');return p?p.textContent:'';}")
        chk("he is in the game: online", wait_text_fn(a, lambda: st() in ("online", "in the garden"), 6000), st())
        hide = "h=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>h});document.dispatchEvent(new Event('visibilitychange'));}"
        b.evaluate(hide, True)
        chk("he leaves the app: a second later he isn't online any more", wait_text_fn(a, lambda: st() == "just now", 1500), st())
        a.wait_for_timeout(3500)
        chk("and it stays that way while he is away", st() == "just now", st())
        b.evaluate(hide, False)
        chk("he comes back: online again", wait_text_fn(a, lambda: st() in ("online", "in the garden"), 3000), st())
    finally:
        c.close()


# --- find any player by name or username, from the field on top of the friend book (Sisi, 25 Dec 2026) ---
def find_player(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    who = [("uid-nico", "Nico", "nico"), ("uid-nicole", "Nicole", ""), ("uid-focus", "Focus", "focus")]
    docs = {"gardens/" + i: {"path": "gardens/" + i, "data": {"v": 2, "name": n, "handle": h, "look": {}, "created": True, "listed": False,
                                                              "saved": 1, "projects": [], "skills": [], "fr": []}} for i, n, h in who}
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){Object.assign(v,%s);"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % json.dumps(docs))
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__firstSet&&window.__firstSet(9)")
        c.press(c.btn("Friends")); pg.wait_for_timeout(700)
        names = lambda: pg.locator("#fbPrev .fpgo b").all_inner_texts()
        field = pg.locator("#gFind")
        c.press(c.btn("Search")); pg.wait_for_timeout(200)
        chk("the magnifier opens a search field right in the friend book", seen(field))
        chk("nobody unknown is listed without a search", pg.locator("#gardens").get_by_text("Focus", exact=True).count() == 0)
        c.press(field); pg.keyboard.type("nico")
        chk("a name finds everyone who has it, the exact one first", wait_text_fn(pg, lambda: names() == ["Nico", "Nicole"], 4000), str(names()))
        chk("the friends step aside meanwhile", not seen(pg.locator("#glist")))
        field.fill("ni")
        chk("two letters are enough", wait_text_fn(pg, lambda: names() == ["Nico", "Nicole"], 4000), str(names()))
        field.fill("@focus")
        chk("a username works too, with or without @", wait_text_fn(pg, lambda: names() == ["Focus"], 4000), str(names()))
        c.press(pg.locator("#fbPrev .fpgo")); pg.wait_for_timeout(700)
        chk("a tap opens the player's page with visit and friend request", seen(pg.get_by_role("button", name="Visit garden")) and seen(c.btn("Friend request")))
        if c.mobile: c.press(pg.locator(".fbback")); pg.wait_for_timeout(400)
        chk("back at the same results", names() == ["Focus"], str(names()))
        c.press(c.btn("Add Focus"))
        chk("Add sends a request", wait_text_fn(pg, lambda: "Request sent" in pg.locator("#fbPrev").inner_text(), 3000))
        chk("and it is saved in her own garden row", wait_text_fn(pg, lambda: "uid-focus" in pg.evaluate("i=>window.__store['gardens/'+i].data.fr", SISI), 6000))
        field.fill("zzzz")
        chk("an unknown name says so", wait_text_fn(pg, lambda: "Nobody found." in pg.locator("#fbPrev").inner_text(), 4000))
        c.press(c.btn("Clear")); pg.wait_for_timeout(300)
        chk("clear brings the friends back", seen(pg.locator("#glist .fkph", has_text="André")) and field.input_value() == "")
    finally:
        c.close()


# --- friendship hearts: kind things for a friend fill hearts you share; a new heart pays (15 Dec 2026) ---
def friend_hearts(pw, chk, device):
    import json
    now = int(time.time() * 1000)
    c = Ctx(pw, device); pg = c.pg
    keys = {"gardens/uid-andre/x/flora": {"p": [{"k": "tree", "x": 150, "y": 250, "t": now - 600000, "b": 0, "w": 0}], "v": 1},
            "gardens/uid-andre/x/hearts": {"p": {SISI: 5}, "r": {}, "d": {}}}
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){" + "".join(
        "v[%s]={path:%s,data:%s};" % (json.dumps(k), json.dumps(k), json.dumps(d)) for k, d in keys.items()) +
        "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});")
    H = lambda: pg.evaluate("()=>window.__hearts_t('uid-andre')")
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('meadow');}"); pg.wait_for_timeout(1000)
        chk("André did 5 points of kind things for Sisi: no heart yet", H()["lv"] == 0, str(H()))
        coins = int(pg.locator("#coinN").inner_text() or 0)
        c.point(*pg.evaluate("()=>window.__floraSpot(0)")); pg.wait_for_timeout(3500)
        chk("watering his tree fills the first heart", H()["lv"] == 1 and H()["r"] == 1, str(H()))
        pg.wait_for_timeout(1200)
        chk("a new heart pays 10 coins (and 2 for watering)", int(pg.locator("#coinN").inner_text() or 0) == coins + 12, str(coins))
        row = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/hearts']||{}).data)||null", SISI)
        chk("her points are in her own row", row is not None and row["p"].get("uid-andre") == 1, str(row))
        pg.evaluate("()=>{const r=document.getElementById('c').getBoundingClientRect();window.__actMenu(r.left+r.width/2,r.top+r.height*.6,'uid-andre');}"); pg.wait_for_timeout(300)
        chk("tap him: the card shows one heart", seen(pg.locator("#actMenu .ahrt canvas[aria-label='1 heart']")))
        pg.evaluate("()=>window.__hug()")
        chk("a hug beats like a heart (Sisi, 24 Dec 2026)", pg.evaluate("()=>window.__beats()")[-1:] == ["heart"], str(pg.evaluate("()=>window.__beats()")))
    finally:
        c.close()


# --- a hug and a kiss are two different things, on both screens (Sisi, 25 Dec 2026) ---
def hug_kiss(pw, chk, device):
    a = Ctx(pw, device); A = a.pg
    L = lambda q: q.evaluate("()=>window.__love()[0]||null")
    try:
        A.goto(BASE + "?u=" + SISI); A.wait_for_function("()=>window.__loveDo&&window.__firstSet")
        B = a.context.new_page(); B.goto(BASE + "?u=uid-andre&g=" + SISI)
        B.get_by_placeholder("Your name").fill("Andre"); a.press(B.get_by_role("button", name="Boy", exact=True)); a.press(B.get_by_role("button", name="Into the garden"))
        for q in (A, B): q.evaluate("()=>window.__firstSet(9)")
        A.wait_for_timeout(1500)
        for k in ("hug", "kiss"):
            chk(f"{k}: André is there", wait_text_fn(A, lambda: A.evaluate("(k)=>window.__loveDo(k)", k), 8000))
            both = lambda: all((l or {}).get("k") == k and l["on"] for l in (L(A), L(B)))
            chk(f"{k}: the two of them really do it, on both screens", wait_text_fn(A, both, 6000), str([L(A), L(B)]))
            chk(f"{k}: " + ("a smooch on both screens" if k == "kiss" else "no smooch"), [q.evaluate("()=>window.__kisses()") for q in (A, B)] == [int(k == "kiss")] * 2, str([q.evaluate("()=>[window.__kisses(),window.__music().sound]") for q in (A, B)]))
            chk(f"{k}: then they stand as before", wait_text_fn(A, lambda: not L(A) and not L(B), 6000), str([L(A), L(B)]))
    finally:
        a.close()


# --- rock, paper, scissors (Sisi, 26 Dec 2026) ---
def duel(pw, chk, device, shot=lambda *a: None):
    a = Ctx(pw, device); A = a.pg
    D = lambda q: q.evaluate("()=>window.__duel()")
    ph = lambda q: (D(q)["me"] or {}).get("ph")
    until = lambda q, f, ms=8000: wait_text_fn(q, f, ms)
    btn = lambda q, n: q.locator("#duM" if n in ("Play", "Close") else "#duW").get_by_role("button", name=n, exact=True)
    try:
        A.goto(BASE + "?u=" + SISI); A.wait_for_function("()=>window.__duelAsk&&window.__firstSet")
        B = a.context.new_page(); B.goto(BASE + "?u=uid-andre&g=" + SISI)
        B.get_by_placeholder("Your name").fill("Andre"); B.get_by_role("button", name="Boy", exact=True).click(); B.get_by_role("button", name="Into the garden").click()
        for q in (A, B): q.evaluate("()=>window.__firstSet(9)")
        A.wait_for_timeout(1500)
        A.evaluate("()=>window.__actMenu(innerWidth/2,innerHeight/2)"); A.wait_for_timeout(200); shot(A, "menu")
        chk("Rock Paper Scissors stands beside Hug and Kiss", A.locator("#actMenu").get_by_role("button", name="Rock Paper Scissors", exact=True).is_visible())
        A.mouse.click(5, 300)
        chk("Andre is there", until(A, lambda: A.evaluate("()=>window.__duelAsk()")))
        chk("he is asked", until(B, lambda: btn(B, "Play").is_visible(), 12000), str([D(A), D(B)])); B.wait_for_timeout(400); shot(A, "ask"); shot(B, "asked")
        btn(B, "Close").click()
        chk("no is no: both are free again", until(A, lambda: not D(A)["me"] and not D(B)["me"]), str([D(A), D(B)]))
        A.evaluate("()=>window.__duelAsk()"); until(B, lambda: btn(B, "Play").is_visible(), 12000); btn(B, "Play").click()
        chk("both get the three hands", until(A, lambda: btn(A, "Rock").is_visible() and btn(B, "Rock").is_visible()), str([D(A), D(B)])); A.wait_for_timeout(300); shot(A, "play")
        btn(A, "Rock").click(); A.wait_for_timeout(900)
        chk("nobody sees a hand before both have chosen", D(B)["me"]["th"] == -1 and D(B)["n"][0]["vb"] == -1, str(D(B))); shot(B, "waits")
        chk("he only sees that she is ready, not what she took", B.evaluate("()=>{const p=window.__duelPeer();return p[4]===1&&p[5]===-1;}"))
        btn(B, "Rock").click()
        chk("the same twice: it opens and they choose again", until(A, lambda: (D(A)["me"] or {}).get("r") == 1 and (D(B)["me"] or {}).get("r") == 1), str([D(A), D(B)]))
        chk("the hands are back", until(A, lambda: btn(A, "Paper").is_visible() and btn(B, "Rock").is_visible()))
        btn(B, "Rock").click(); btn(A, "Paper").click()
        chk("both see paper against rock", until(A, lambda: [(D(q)["me"] or {}).get(k) for q, k in ((A, "me"), (A, "th"), (B, "me"), (B, "th"))] == [1, 0, 0, 1]), str([D(A), D(B)]))
        A.wait_for_timeout(700); shot(A, "shake"); A.wait_for_timeout(1000); shot(A, "open"); A.wait_for_timeout(500); shot(B, "end")
        chk("one point for her", [(D(A)["me"] or {}).get(k) for k in "ab"] == [1, 0] and [(D(B)["me"] or {}).get(k) for k in "ab"] == [0, 1], str([D(A), D(B)]))
        for n in (2, 3):
            chk(f"round for point {n}", until(A, lambda: btn(A, "Scissors").is_enabled() and btn(B, "Paper").is_enabled() and not D(A)["me"]["show"] and not D(B)["me"]["show"]))
            btn(A, "Scissors").click(); btn(B, "Paper").click()
            chk(f"point {n}", until(A, lambda: D(A)["me"]["a"] == n and D(B)["me"]["b"] == n), str([D(A), D(B)]))
        A.wait_for_timeout(600); shot(A, "won"); shot(B, "lost")
        chk("three points: she has won, on both screens", A.locator(".duprize").inner_text() == "You win!" and B.locator(".duprize").inner_text().endswith("wins!"))
        chk("then it is over for both", until(A, lambda: not D(A)["me"] and not D(B)["me"] and not D(A)["n"] and not D(B)["n"], 12000), str([D(A), D(B)]))
        chk("the prize is hers: 15 coins, nothing for him", until(A, lambda: "95" in A.locator("#coins").inner_text()) and "0" == B.locator("#coins").inner_text().strip(), A.locator("#coins").inner_text() + "/" + B.locator("#coins").inner_text())
        chk("and the buttons are back", A.evaluate("()=>!document.body.classList.contains('dueling')"))
        A.evaluate("()=>window.__duelAsk()"); until(B, lambda: btn(B, "Play").is_visible(), 12000); btn(B, "Play").click(); until(A, lambda: ph(A) == "play"); B.close()
        chk("the other one leaves: it ends", until(A, lambda: not D(A)["me"], 12000), str(D(A)))
    finally:
        a.close()


# --- Magic: turning somebody into a chick, frog or sheep, opened by the garden level (Sisi, 27 Dec 2026, like in Panfu) ---
def chick(pw, chk, device, shot=lambda *a: None):
    a = Ctx(pw, device); A = a.pg
    K = lambda q: q.evaluate("()=>window.__chick()")
    try:
        A.goto(BASE + "?u=" + SISI); A.wait_for_function("()=>window.__chick&&window.__firstSet")
        B = a.context.new_page(); B.goto(BASE + "?u=uid-andre&g=" + SISI)
        B.get_by_placeholder("Your name").fill("Andre"); a.press(B.get_by_role("button", name="Boy", exact=True)); a.press(B.get_by_role("button", name="Into the garden"))
        for q in (A, B): q.evaluate("()=>window.__firstSet(9)")
        A.wait_for_timeout(1500)   # the garden first puts you on the farm
        A.evaluate("()=>window.__vgXP(0)")
        A.evaluate("()=>window.__avAt(150,490)"); B.evaluate("()=>window.__avAt(195,490)"); A.wait_for_timeout(2000)
        tap = lambda: a.point(*A.evaluate("()=>window.__garden(195,480)"))
        btn = A.locator("#actMenu .amc[data-k=magic]")
        up = lambda: seen(btn) or (tap(), A.wait_for_timeout(400), seen(btn))[2]   # the view may still be gliding there
        words = lambda: [t.strip() for t in A.locator("#actMenu .mgc b").all_inner_texts()]
        chk("tap a friend: the card has Magic", wait_text_fn(A, up, 6000)); shot(A, "card")
        a.press(btn); A.wait_for_timeout(150)
        chk("level 1: three animals to look forward to, each with its level", words() == ["Level 3", "Level 5", "Level 7"], str(words())); shot(A, "locked")
        a.press(A.locator("#actMenu .mgc").first)
        chk("a tap on one opens the level card, nobody is turned", wait_seen(A, A.locator(".lvlist [data-k=pchick]"), 4000) and not K(B)["me"])
        chk("the level card shows the three powers", all(A.locator(f".lvrow[aria-label='Level {l}'] [data-k={k}]").count() == 1 for l, k in ((3, "pchick"), (5, "pfrog"), (7, "psheep")))); shot(A, "levels")
        A.evaluate("()=>document.getElementById('vegM').classList.remove('show')")
        A.evaluate("()=>window.__vgXP(200)"); wait_text_fn(A, up, 6000); a.press(btn); A.wait_for_timeout(150)
        chk("level 3: the chick is yours", words() == ["Chick", "Level 5", "Level 7"], str(words())); shot(A, "level 3")
        a.press(A.locator("#actMenu .mgc").first)
        chk("the friend is a chick, on both screens", wait_text_fn(A, lambda: K(B)["k"] == "c" and len(K(A)["peers"]) == 1, 5000), str([K(A), K(B)]))
        chk("you are not", not K(A)["me"])
        chk("only for a short time", 4000 < K(B)["left"] <= 10000, str(K(B)))
        A.wait_for_timeout(600); tap()
        chk("a chick can't be turned again", wait_seen(A, A.locator("#actMenu .amc", has_text="Hug"), 4000) and not seen(btn))
        chk("ten seconds later they are themselves again", wait_text_fn(A, lambda: not K(B)["me"] and not K(A)["peers"], 14000), str([K(A), K(B)]))
        A.evaluate("()=>window.__vgXP(4100)")
        for i, (n, l) in enumerate((("Frog", "r"), ("Sheep", "s"))):
            A.mouse.click(5, 300); A.wait_for_timeout(200); A.evaluate("()=>window.__avAt(150,490)"); A.wait_for_timeout(500)
            wait_text_fn(A, up, 6000); a.press(btn); A.wait_for_timeout(150)
            if not i: chk("level 7: all three", words() == ["Chick", "Frog", "Sheep"], str(words())); shot(A, "level 7")
            a.press(A.locator("#actMenu .mgc", has_text=n))
            chk("a " + n.lower() + ", on both screens", wait_text_fn(A, lambda: K(B)["k"] == l and any(p.endswith(":" + l) for p in K(A)["peers"]), 5000), str([K(A), K(B)]))
            A.wait_for_timeout(700); shot(A, n); shot(B, n + " self")
            if not i: wait_text_fn(A, lambda: not K(B)["me"] and not K(A)["peers"], 14000)
    finally:
        a.close()


# --- sitting down on a bench (André's wish, Sisi, 26 Dec 2026: a tap used to pick the bench up) ---
def bench_sit(pw, chk, device):
    a = Ctx(pw, device); A = a.pg
    T = lambda q: q.evaluate("()=>window.__toys().seat")
    spot = lambda q, dx=0, dy=-4: q.evaluate("([dx,dy])=>{const [x,y]=window.__arr.spots('bench')[0];return window.__garden(x+dx,y+dy);}", [dx, dy])
    near = lambda q: q.evaluate("()=>{const [x,y]=window.__arr.spots('bench')[0];window.__avAt(x-50,y+22);}")
    a.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){const k='gardens/%s/x/coins',o=v[k]||(v[k]={path:k,data:{n:20,own:[]}});o.data.own=(o.data.own||[]).concat('bench');"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % SISI)   # both pages know that she owns the bench
    try:
        A.goto(BASE + "?u=" + SISI); A.wait_for_function("()=>window.__decoOwn&&window.__firstSet"); A.wait_for_timeout(2500)
        A.evaluate("()=>window.__firstSet(9)"); near(A); A.wait_for_timeout(1500)
        s0 = A.evaluate("()=>window.__arr.spots('bench')[0]")
        a.point(*spot(A))
        chk("tap the bench: you walk over and sit down", wait_text_fn(A, lambda: T(A) == 2, 8000), str(T(A)))
        chk("the bench stays where it is", A.evaluate("()=>window.__arr.state()") is None and A.evaluate("()=>window.__arr.spots('bench')[0]") == s0)
        A.wait_for_timeout(2500); B = a.context.new_page(); B.goto(BASE + "?u=uid-andre&g=" + SISI)
        B.get_by_placeholder("Your name").fill("Andre"); B.get_by_role("button", name="Boy", exact=True).click(); B.get_by_role("button", name="Into the garden").click()
        B.evaluate("()=>window.__firstSet(9)"); B.wait_for_timeout(1500)
        chk("a visitor sees the bench", wait_text_fn(B, lambda: len(B.evaluate("()=>window.__arr.spots('bench')")) == 1, 8000))
        near(B); B.wait_for_timeout(2000)
        x, y = spot(B, 0, -4); (B.touchscreen.tap if a.mobile else B.mouse.click)(x, y)
        chk("a friend's tap on the seat: they sit down beside you", wait_text_fn(B, lambda: T(B) == 2, 8000) and T(A) == 2, str([T(A), T(B)]))
        B.wait_for_timeout(1200)
        me = lambda q: q.evaluate("()=>window.__toys().me[0]") - spot(q)[0]
        chk("side by side, one left and one right", me(A) * me(B) < 0, str([me(A), me(B)]))
        a.point(*spot(A, -50, 24)); A.wait_for_timeout(500)
        chk("a tap on the grass: you get up", T(A) is None and T(B) == 2, str([T(A), T(B)]))
        B.close(); A.wait_for_timeout(1500)
        x, y = spot(A); A.mouse.move(x, y); A.mouse.down(); A.wait_for_timeout(600); A.mouse.move(x - 40, y + 5, steps=6); A.mouse.up(); A.wait_for_timeout(500)
        chk("dragging still moves it", A.evaluate("()=>window.__arr.spots('bench')[0]") != s0 and T(A) is None, str(s0))
    finally:
        a.close()


# --- the post robin (Sisi, 25 Dec 2026: a gentle nudge to write or draw when friends meet) ---
def post_robin(pw, chk, device):
    B = lambda pg, o=None: pg.evaluate("(o)=>window.__postBird(o)", o)
    def start(url):
        c = Ctx(pw, device); pg = c.pg
        pg.goto(BASE + url); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}"); pg.wait_for_timeout(1200)
        return c, pg
    sits = lambda pg: wait_text_fn(pg, lambda: B(pg)["st"] == "sit", 6000)
    def peer(pg, uid):
        pg.evaluate("(u)=>{const g=window.__postBird().key;window.__remote['p-'+u]={u,s:Date.now(),at:Date.now(),p:{g,x:150,y:215,s:'g',n:'André',u}};}", uid); pg.wait_for_timeout(1200)
    # in André's garden
    c, pg = start("?u=" + SISI + "&g=uid-andre")
    try:
        chk("at André's: it is about him, and it waits a while first", wait_text_fn(pg, lambda: B(pg)["who"] == "uid-andre", 4000) and B(pg)["st"] == "", str(B(pg)))
        B(pg, "now")
        chk("a robin lands and waits", sits(pg), str(B(pg)))
        c.point(*B(pg)["at"]); pg.wait_for_timeout(500)
        cells = pg.evaluate("()=>[...document.querySelectorAll('#giftCard.show .amc')].map(b=>b.getAttribute('aria-label'))")
        chk("a tap on it shows only Letter and Picture", cells == ["Letter", "Picture"], str(cells))
        c.press(pg.locator("#giftCard .amc[aria-label=Letter]")); pg.wait_for_timeout(600)
        chk("Letter opens the paper to André, the robin waits", seen(pg.locator("#ltrTxt")) and "André" in pg.locator("#mailT").inner_text() and B(pg)["st"] == "sit", str(B(pg)))
        pg.fill("#ltrTxt", "Hello from the robin!")
        c.press(pg.locator("#mailM .ltrstk[aria-label=Send]")); pg.wait_for_timeout(1000)
        row = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/ltr-uid-andre']||{}).data)||null", SISI)
        chk("the letter is in her own row", row is not None and row["l"][-1]["t"] == "Hello from the robin!", str(row))
        pg.keyboard.press("Escape")
        chk("paper closed: the robin flies off", wait_text_fn(pg, lambda: B(pg)["st"] == "", 4000), str(B(pg)))
        B(pg, "forget"); B(pg, "now"); pg.wait_for_timeout(1500)
        chk("already wrote today: it doesn't come again", B(pg)["st"] == "", str(B(pg)))
    finally:
        c.close()
    # at home, alone, with a stranger, with André
    c, pg = start("?u=" + SISI)
    try:
        B(pg, "now"); pg.wait_for_timeout(1200)
        chk("at home alone: no robin", B(pg)["who"] == "" and B(pg)["st"] == "", str(B(pg)))
        peer(pg, "uid-stranger"); wait_text_fn(pg, lambda: B(pg)["here"] == 2, 9000); B(pg, "now"); pg.wait_for_timeout(1200)
        chk("with a stranger: no robin", B(pg)["here"] == 2 and B(pg)["st"] == "" and B(pg)["who"] == "", str(B(pg)))
        peer(pg, "uid-andre"); wait_text_fn(pg, lambda: B(pg)["who"] == "uid-andre", 9000); B(pg, "now")
        chk("André is here: the robin comes, for him", sits(pg) and B(pg)["to"] == "uid-andre", str(B(pg)))
        B(pg, "old")
        chk("left alone it flies off", wait_text_fn(pg, lambda: B(pg)["st"] == "", 4000), str(B(pg)))
        B(pg, "now"); pg.wait_for_timeout(1500)
        chk("and doesn't come back in the same visit", B(pg)["st"] == "", str(B(pg)))
        B(pg, "forget"); B(pg, "now"); sits(pg); c.point(*B(pg)["at"]); pg.wait_for_timeout(500)
        c.press(pg.locator("#giftCard .amc[aria-label=Picture]")); pg.wait_for_timeout(600)
        chk("in her own garden Picture opens the drawing pad for André", seen(pg.locator("#mailM .ltrpad")) and "André" in pg.locator("#mailT").inner_text())
    finally:
        c.close()


# --- "Ask for a letter" (Sisi, 25 Dec 2026: "nudge André to write me letters"): the robin goes to a friend who isn't there ---
def ask_letter(pw, chk, device):
    import json
    B = lambda pg, o=None: pg.evaluate("(o)=>window.__postBird(o)", o)
    now = int(time.time() * 1000)
    def start(keys):
        c = Ctx(pw, device); pg = c.pg
        c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){" + "".join(
            "v[%s]={path:%s,data:%s};" % (json.dumps(k), json.dumps(k), json.dumps(d)) for k, d in keys.items()) +
            "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});")
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}"); pg.wait_for_timeout(1200)
        return c, pg
    # asking: one button on the friend's page, once a day, only in her own row
    c, pg = start({})
    try:
        def page():
            c.press(c.btn("Friends")); pg.wait_for_timeout(900)
            c.press(pg.locator("#glist .fkph", has_text="André")); pg.wait_for_timeout(700)
        page()
        b = pg.locator("#fbPageBox .fkact[aria-label='Ask for a letter']")
        chk("André's page: Ask for a letter", b.count() == 1)
        c.press(b); pg.wait_for_timeout(800)
        row = pg.evaluate("(s)=>((window.__store['gardens/'+s+'/x/nud-uid-andre']||{}).data)||null", SISI)
        chk("it is kept in her own row", row is not None and row["n"] == "Sisi" and row["at"] >= now, str(row))
        pg.keyboard.press("Escape"); pg.wait_for_timeout(400); page()
        d = pg.locator("#fbPageBox .fkact[aria-label='Robin sent']")
        chk("once a day: the button rests", d.count() == 1 and d.is_disabled())
    finally:
        c.close()
    # being asked: the robin comes although nobody is there, and stops once she wrote
    nud, ltr = "gardens/uid-andre/x/nud-" + SISI, "gardens/%s/x/ltr-uid-andre" % SISI
    c, pg = start({nud: {"n": "André", "at": now - 3600000}, ltr: {"n": "Sisi", "l": [{"t": "Earlier today", "at": now - 7200000}]}})
    try:
        chk("André asked: it is about him, though he isn't here", wait_text_fn(pg, lambda: B(pg)["who"] == "uid-andre", 5000) and B(pg)["here"] == 1, str(B(pg)))
        B(pg, "now")
        chk("her game tells André's about it", (B(pg)["send"] or [0] * 5)[4] == "uid-andre" or wait_text_fn(pg, lambda: (B(pg)["send"] or [0] * 5)[4] == "uid-andre", 6000), str(B(pg)))
        chk("the robin lands with his face", wait_text_fn(pg, lambda: B(pg)["st"] == "sit", 6000) and B(pg)["ask"], str(B(pg)))
        c.point(*B(pg)["at"]); pg.wait_for_timeout(500)
        chk("the card says for whom", pg.locator("#giftCard.show .gto").inner_text() == "To André" and pg.locator("#giftCard .amc").count() == 2)
        c.press(pg.locator("#giftCard .amc[aria-label=Letter]")); pg.wait_for_timeout(600)
        pg.fill("#ltrTxt", "Here is your letter!")
        c.press(pg.locator("#mailM .ltrstk[aria-label=Send]")); pg.wait_for_timeout(1000)
        pg.keyboard.press("Escape")
        wait_text_fn(pg, lambda: B(pg)["st"] == "", 5000)
        B(pg, "forget"); B(pg, "now"); pg.wait_for_timeout(1500)
        chk("written: the asking is over", B(pg)["st"] == "" and B(pg)["who"] == "", str(B(pg)))
    finally:
        c.close()
    # she visits André while his robin lands: she sees it, for her only, and can't tap it
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('garden');}"); pg.wait_for_timeout(1200)
        def host(rb):
            pg.evaluate("(rb)=>{const g=window.__postBird().key;window.__remote['p-a']={u:'uid-andre',s:Date.now(),at:Date.now(),p:{g,x:150,y:215,s:'g',n:'André',u:'uid-andre',rb}};}", rb)
        host([174, 221, -1, 0, "uid-stranger", 1]); wait_text_fn(pg, lambda: B(pg)["here"] == 2, 9000); pg.wait_for_timeout(500)
        chk("a robin about someone else stays unseen", B(pg)["guest"] == "", str(B(pg)))
        host([174, 221, -1, 0, SISI, 1])
        chk("visiting André: she sees his robin land", wait_text_fn(pg, lambda: B(pg)["guest"] == "sit", 14000), str(B(pg)))
        B(pg, "forget"); B(pg, "now"); pg.wait_for_timeout(1000)
        chk("her own waits meanwhile, she can't open his", B(pg)["st"] == "" and pg.locator("#giftCard.show").count() == 0, str(B(pg)))
        host(0)
        a = pg.evaluate("()=>window.__garden(110,250)"); c.point(*a)   # the pretend lobby is only read again when she moves
        chk("it leaves for her too", wait_text_fn(pg, lambda: B(pg)["guest"] == "", 14000), str(B(pg)))
    finally:
        c.close()
    # an old one, and one from a stranger, bring nothing
    c, pg = start({nud: {"n": "André", "at": now - 4 * 86400000}, "gardens/uid-stranger/x/nud-" + SISI: {"n": "X", "at": now}})
    try:
        pg.wait_for_timeout(1500); B(pg, "now"); pg.wait_for_timeout(1500)
        chk("too old or from a stranger: no robin", B(pg)["who"] == "" and B(pg)["st"] == "", str(B(pg)))
    finally:
        c.close()



def push_notes(pw, chk, device):
    """Notifications in the iOS app (Sisi, 27 Dec 2026): a fake GardenPush plugin stands in for the app's own."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("push")
    c.context.add_init_script("try{localStorage.setItem('garden-coins-%s',JSON.stringify({n:50,v:1}))}catch(e){};"
        "window.__pn={ask:0,later:[],clear:0};window.Capacitor={isNativePlatform:()=>false,isPluginAvailable:k=>k==='GardenPush',Plugins:{GardenPush:{"
        "state:()=>Promise.resolve({granted:false,ask:true}),ask:()=>{__pn.ask++;return Promise.resolve({granted:true,token:'ab12'.repeat(16)});},"
        "later:o=>{__pn.later.push(o);return Promise.resolve();},clear:()=>{__pn.clear++;return Promise.resolve();}}}};" % me)
    P = lambda: pg.evaluate("()=>window.__pn")
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    spot = lambda k: pg.evaluate("(k)=>window.__vegSpot(k)", k)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Pia")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800)
        pg.evaluate("()=>window.__firstSet(9)")
        chk("nothing is asked just for opening the game", P()["ask"] == 0, str(P()))
        c.home(); pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1500)
        c.point(*spot(0)); wait_text_fn(pg, lambda: V()["open"], 6000)
        c.press(pg.locator("#vegL button[data-k=pumpkin]")); pg.wait_for_timeout(1800)
        chk("the first sowing asks once for notifications", P()["ask"] == 1, str(P()))
        chk("the device token is kept in the player's private row", wait_text_fn(pg, lambda: pg.evaluate(
            "(p)=>{const d=(window.__store||{})[p];return !!(d&&d.data&&(d.data.t||[]).includes('ab12'.repeat(16)));}", "data/users/%s/push" % me), 5000))
        pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>true});document.dispatchEvent(new Event('visibilitychange'));}")
        pg.wait_for_timeout(300)
        L = P()["later"]
        chk("leaving the app leaves one note for the ripe pumpkin", len(L) == 1 and L[0].get("id") == "crop" and L[0].get("body") == "Your pumpkin is ripe!" and L[0].get("in", 0) > 60, str(L))
        pg.evaluate("()=>{Object.defineProperty(document,'hidden',{configurable:true,get:()=>false});document.dispatchEvent(new Event('visibilitychange'));}")
        pg.wait_for_timeout(300)
        chk("back in the game the note is taken away", P()["clear"] >= 1, str(P()))
        c.point(*spot(1)); wait_text_fn(pg, lambda: V()["open"], 6000)
        c.press(pg.locator("#vegL button[data-k=radish]")); pg.wait_for_timeout(1200)
        chk("a second sowing doesn't ask again", P()["ask"] == 1, str(P()))
    finally:
        c.close()


def game_center(pw, chk, device):
    """Game Center in the iOS app (Sisi, 27 Dec 2026): a fake GameCenter plugin stands in for the app's own."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("gc")
    c.context.add_init_script("try{localStorage.setItem('garden-coins-%s',JSON.stringify({n:50,v:1}))}catch(e){};"
        "window.__gcFake={auth:0,score:[],ach:[],show:0};window.Capacitor={isNativePlatform:()=>false,isPluginAvailable:k=>k==='GameCenter',Plugins:{GameCenter:{"
        "auth:()=>{__gcFake.auth++;return Promise.resolve({ok:true});},score:o=>{__gcFake.score.push(o);return Promise.resolve({ok:true});},"
        "achieve:o=>{__gcFake.ach.push(o.id);return Promise.resolve({ok:true});},show:()=>{__gcFake.show++;return Promise.resolve({ok:true});}}}};" % me)
    G = lambda: pg.evaluate("()=>window.__gcFake")
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    spot = lambda k: pg.evaluate("(k)=>window.__vegSpot(k)", k)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Gus")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800)
        pg.evaluate("()=>window.__firstSet(9)")
        chk("Game Center signs in once at the start", wait_text_fn(pg, lambda: G()["auth"] == 1, 6000), str(G()))
        chk("the garden level goes to its board", wait_text_fn(pg, lambda: any(o["id"] == "garden.lb.level" for o in G()["score"]), 4000), str(G()))
        c.press(pg.locator("#bMenu")); pg.wait_for_timeout(300)
        chk("the menu has Trophies beside Music and Help", seen(pg.get_by_role("button", name="Trophies")))
        c.press(pg.get_by_role("button", name="Trophies")); pg.wait_for_timeout(300)
        chk("Trophies opens Apple's Game Center screen", G()["show"] == 1 and pg.locator("#barM").is_hidden(), str(G()))
        c.home(); pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1500)
        c.point(*spot(0)); wait_text_fn(pg, lambda: V()["open"], 6000)
        c.press(pg.locator("#vegL button[data-k=radish]")); pg.wait_for_timeout(800)
        pg.evaluate("()=>{window.__vgSkip=1e8;}"); pg.wait_for_timeout(300)
        c.point(*spot(0))
        chk("the first harvest is an achievement", wait_text_fn(pg, lambda: "garden.ach.harvest" in G()["ach"], 6000), str(G()))
        chk("an achievement is sent only once", G()["ach"].count("garden.ach.harvest") == 1, str(G()))
    finally:
        c.close()


def login_link(pw, chk, device):
    """The login email's link (Sisi, 27 Dec 2026: in the app it opened the browser): ?token_hash= signs in on the page."""
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=out&token_hash=th-bad-999&type=email")
        chk("an old link says it has expired", wait_text_fn(pg, lambda: "link has expired" in pg.locator("#gMsg").inner_text().lower(), 8000))
        chk("the link's token leaves the address bar", "token_hash" not in pg.url, pg.url)
        pg.goto(BASE + "?u=out&token_hash=th-good-123&type=email")
        chk("a fresh link signs in without a code", wait_text_fn(pg, lambda: pg.evaluate("()=>(window.__vo||[]).some(o=>o.token_hash==='th-good-123')") and not pg.locator("#gate").is_visible(), 8000))
        chk("the address bar is clean again", "token_hash" not in pg.url and "u=out" in pg.url, pg.url)
    finally:
        c.close()

JOURNEYS = [
    ("P login link", login_link, PHONE),
    ("P game center", game_center, PHONE),
    ("P push notes", push_notes, PHONE),
    ("D first visit", first_visit, DESKTOP),
    ("P first visit", first_visit, PHONE),
    ("D visitor read-only", visitor_read_only, DESKTOP),
    ("P visitor read-only", visitor_read_only, PHONE),
    ("D friend water", friend_water, DESKTOP),
    ("P friend water", friend_water, PHONE),
    ("D likes", likes, DESKTOP),
    ("P likes", likes, PHONE),
    ("D friend gift", friend_gift, DESKTOP),
    ("P friend gift", friend_gift, PHONE),
    ("D friend letter", friend_letter, DESKTOP),
    ("P friend letter", friend_letter, PHONE),
    ("D bouquet", bouquet, DESKTOP),
    ("P bouquet", bouquet, PHONE),
    ("D find player", find_player, DESKTOP),
    ("P find player", find_player, PHONE),
    ("P window typing", window_typing, PHONE),
    ("D friend online", friend_online, DESKTOP),
    ("P friend online", friend_online, PHONE),
    ("D friend leaves", friend_leaves, DESKTOP),
    ("P friend leaves", friend_leaves, PHONE),
    ("D post robin", post_robin, DESKTOP),
    ("P post robin", post_robin, PHONE),
    ("D chick", chick, DESKTOP),
    ("P chick", chick, PHONE),
    ("D hug and kiss", hug_kiss, DESKTOP),
    ("P hug and kiss", hug_kiss, PHONE),
    ("D duel", duel, DESKTOP),
    ("P duel", duel, PHONE),
    ("D ask letter", ask_letter, DESKTOP),
    ("P ask letter", ask_letter, PHONE),
    ("D friend hearts", friend_hearts, DESKTOP),
    ("P friend hearts", friend_hearts, PHONE),
    ("D sow+water", sow_and_water, DESKTOP),
    ("P sow+water", sow_and_water, PHONE),
    ("D map+island", map_and_island, DESKTOP),
    ("P map+island", map_and_island, PHONE),
    # ("D island", island_contribute, DESKTOP), the Idea Island is out for now (Sisi, 15 Dec 2026)
    ("D menu+cottage+c4", menu_and_cottage, DESKTOP),
    ("P menu+cottage+c4", menu_and_cottage, PHONE),
    ("D weather", weather, DESKTOP),
    ("D chat+panels", chat_and_panels, DESKTOP),
    ("P chat+panels", chat_and_panels, PHONE),
    ("P chat typing", chat_typing, PHONE),
    ("D seesaw", seesaw, DESKTOP),
    ("P seesaw", seesaw, PHONE),
    ("D old copy", stale_copy, DESKTOP),
    ("D other device", other_device, DESKTOP),
    ("D other device (db check)", lambda pw, chk, d: other_device(pw, chk, d, cas=True), DESKTOP),
    ("D db check broken", cas_broken, DESKTOP),
    ("coins two devices", coins_two, DESKTOP),
    ("coins two devices (no db check)", lambda pw, chk, d: coins_two(pw, chk, d, cas=False), DESKTOP),
    ("D fishing", fishing, DESKTOP),
    ("P fishing", fishing, PHONE),
    ("D egg", egg, DESKTOP),
    ("P egg", egg, PHONE),
    ("D tractor", tractor, DESKTOP),
    ("P tractor", tractor, PHONE),
    ("D tractor tools", tractor_tools, DESKTOP),
    ("P tractor tools", tractor_tools, PHONE),
    ("D tractor mochi", tractor_mochi, DESKTOP),
    ("P tractor mochi", tractor_mochi, PHONE),
    ("D drive", drive, DESKTOP),
    ("P drive", drive, PHONE),
    ("D toys", toys, DESKTOP),
    ("D visitors", visitors, DESKTOP),
    ("P visitors", visitors, PHONE),
    ("D whimsy", whimsy, DESKTOP),
    ("P whimsy", whimsy, PHONE),
    ("D safety", safety, DESKTOP),
    ("P safety", safety, PHONE),
    ("P toys", toys, PHONE),
    ("D music", music, DESKTOP),
    ("P music", music, PHONE),
    # ("D kitchen", kitchen, DESKTOP),
    ("D games places", games_places, DESKTOP),
    ("P games places", games_places, PHONE),
    # ("D burgermeister", burgermeister, DESKTOP),   # Burgermeister out (BURGER_OFF, Sisi 24 Dec 2026)
    # ("P burgermeister", burgermeister, PHONE),
    ("D bee flight", bee_flight, DESKTOP),
    ("P bee flight", bee_flight, PHONE),
    ("P bee two", bee_two, PHONE),
    ("D rain catch", rain_catch, DESKTOP),
    ("P rain catch", rain_catch, PHONE),
    # ("D claw machine", claw_machine, DESKTOP),   # out of the game (Sisi, 28 Dec 2026)
    # ("P claw machine", claw_machine, PHONE),
    ("D office crush", office_crush, DESKTOP),
    ("P office crush", office_crush, PHONE),
    ("D tiny trail", tiny_trail, DESKTOP),
    ("P tiny trail", tiny_trail, PHONE),
    ("D honey maze", honey_maze, DESKTOP),
    ("P honey maze", honey_maze, PHONE),
    ("D pinboard", pinboard, DESKTOP),
    ("P pinboard", pinboard, PHONE),
    # ("P kitchen", kitchen, PHONE),
    ("D safari", safari, DESKTOP),
    ("P safari", safari, PHONE),
    ("D forest", forest, DESKTOP),
    ("P forest", forest, PHONE),
    ("D cafe", cafe, DESKTOP),
    ("D shift", shift, DESKTOP),
    ("P shift", shift, PHONE),
    ("D talk", talk, DESKTOP),
    ("P talk", talk, PHONE),
    ("P cafe", cafe, PHONE),
    ("D winter", winter, DESKTOP),
    ("P winter", winter, PHONE),
]


def signals(pw, chk, device):
    # players' signals (CrazyGames tips, Sisi 5 Dec 2026): a new player sends each step once (no id), and the Ideas panel
    # has a vote on what the gardeners build next; the totals come from the `play` function
    c = Ctx(pw, device); pg = c.pg
    fn = lambda: pg.evaluate("()=>window.__fn||[]")
    try:
        c.enter()
        chk("a new player counts 'opened' and 'made an avatar', each once",
            wait_text_fn(pg, lambda: {"open", "name"} <= set(fn()), 8000) and fn().count("open") == 1, str(fn()))
        c.point(*( (200, 600) if c.mobile else (700, 600) ))
        chk("walking counts 'walked'", wait_text_fn(pg, lambda: "move" in fn(), 8000), str(fn()))
        pg.evaluate("()=>{window.__playStats={votes:{r1:{pets:3,cinema:1}}}}")
        c.press(c.btn("Help")); chk("other players have no Wishes button", pg.locator("#bWishes").count() == 0)
        box = pg.locator("#ideaIn"); send = c.btn("Send it to the stars"); box.fill("a cat that naps on the bench"); c.press(send)
        chk("Help: a wish that can't be sent stays in the field", wait_seen(pg, pg.get_by_text("Try again later."), 4000) and "cat" in box.input_value())
        pg.evaluate("()=>{window.__ai=[];window.__aiReply=b=>b&&b.kind==='report'?{ok:true}:null;}"); c.press(send)
        chk("then it flies off and you are told so", wait_seen(pg, pg.get_by_text("Your wish is a star now."), 4000) and box.input_value() == "")
        chk("it goes only to Sisi, like a report", pg.evaluate("()=>window.__ai.some(b=>b.kind==='report'&&b.why==='keeper'&&b.note.includes('a cat that naps'))"))
        chk("nothing of it in the public rows", pg.evaluate("()=>!JSON.stringify(window.__store||{}).includes('a cat that naps')"))
        pl = lambda: pg.evaluate("()=>window.__plSent||[]")
        chk("after 5 seconds in the garden the place 'garden' is counted once for today", wait_text_fn(pg, lambda: "garden" in pl(), 15000) and pl().count("garden") == 1, str(pl()))
        pg.evaluate("()=>window.__scene('cafe')")
        chk("going into the café counts 'cafe' once, only known place names", wait_text_fn(pg, lambda: "cafe" in pl(), 15000) and set(pl()) <= {"garden","visit","home","kitchen","arcade","booth","treehouse","forest","cafe","desk","island","thought","group"}, str(pl()))
        sent = set(fn())
        chk("only known step names are sent, nothing else", sent <= {"open","name","move","sow","harvest","deliver","plant","water","cottage","map","place","fish","coin","min3","min10","min30","d1","back","d7"}, str(sent))
    finally:
        c.close()


CG_STUB = r"""window.__cg={calls:[],store:{}};const L=n=>()=>{window.__cg.calls.push(n)};
window.CrazyGames={SDK:{environment:'crazygames',init:async()=>{window.__cg.calls.push('init')},
 game:{loadingStart:L('loadingStart'),loadingStop:L('loadingStop'),gameplayStart:L('gameplayStart'),gameplayStop:L('gameplayStop'),happytime:L('happytime'),settings:{muteAudio:false,disableChat:false},addSettingsChangeListener(f){window.__cg.set=f}},
 data:{getItem:k=>localStorage.getItem('cgstub-'+k),setItem:(k,v)=>{localStorage.setItem('cgstub-'+k,v);window.__cg.calls.push('setItem')},removeItem(){},clear(){}},
 ad:{requestAd:(t,cb)=>{window.__cg.calls.push('ad:'+t);setTimeout(()=>{cb.adStarted&&cb.adStarted();setTimeout(()=>cb.adFinished&&cb.adFinished(),300)},100)},hasAdblock:async()=>false},
 user:{getUser:async()=>({username:'MossyFrog.AB12',profilePictureUrl:''}),systemInfo:{device:{type:'desktop'}},addAuthListener(){}}}};"""


def portal(pw, chk, device):
    # the CrazyGames build (dist/crazygames, src/solo.js): no login, the garden saved through the portal, nothing that needs
    # other players; the portal hears when play starts and stops; ads only when switched on (here: on, with a stand-in SDK)
    c = Ctx(pw, device); pg = c.pg
    sent = []
    pg.route("**/sdk.crazygames.com/**", lambda r: r.fulfill(status=200, body=CG_STUB, headers={"content-type": "text/javascript"}))
    pg.route("**/functions/v1/play**", lambda r: (sent.append(r.request.post_data or ""), r.fulfill(status=200, body='{"ok":true}', headers={"content-type": "application/json", "access-control-allow-origin": "*"})))
    def ads_on(r):
        resp = r.fetch(); r.fulfill(response=resp, body=resp.text().replace("window.GARDEN_ADS=false", "window.GARDEN_ADS=true"))
    pg.route("**/cg/", ads_on)
    calls = lambda: pg.evaluate("()=>window.__cg?window.__cg.calls:[]")
    try:
        pg.goto(BASE.split("?")[0].rstrip("/") + "/cg/")
        box = pg.get_by_placeholder("Your name")
        chk("no login screen: straight to the avatar", wait_seen(pg, box, 10000) and not seen(pg.locator("#gate:not([hidden])")))
        chk("the name is already there (the CrazyGames name without its tag), so one tap leads in", wait_text_fn(pg, lambda: box.input_value() == "MossyFrog", 5000), box.input_value())
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1500)
        title = lambda: pg.evaluate("()=>document.getElementById('tName').textContent")   # home opens on the farm, below the title
        chk("one tap and you are in your own garden", not seen(box) and "MossyFrog" in title() and not seen(pg.get_by_text("you are visiting")))
        cl = calls()
        chk("the portal hears: loading done, play started", "loadingStop" in cl and "gameplayStart" in cl, str(cl))
        chk("nothing that needs other players: no Friends, no chat, no who-is-here", not seen(c.btn("Friends")) and not seen(pg.locator("#chatbar")) and not seen(pg.locator("#chatBtn")) and not seen(pg.locator("#live")))
        c.press(c.btn("Help"))
        play = lambda: [k for k in calls() if k != "setItem"]   # a save may land at any moment
        chk("a panel is a break: the portal hears play stopped", wait_text_fn(pg, lambda: play()[-1] == "gameplayStop", 4000), str(calls()[-4:]))
        chk("no sign-out and no writing to the keeper in the portal", not seen(c.btn("Sign out")) and not seen(c.btn("Write to the garden keeper")))
        pg.keyboard.press("Escape"); c.press(c.btn("Got it")) if seen(c.btn("Got it")) else None
        chk("closing it: play goes on", wait_text_fn(pg, lambda: play()[-1] == "gameplayStart", 4000), str(calls()[-4:]))
        c.menu()
        chk("the map has no Café (Ida needs the AI server and an account)", wait_seen(pg, pg.locator(".wml", has_text="Forest"), 5000) and pg.locator(".wml", has_text="Café").count() == 0)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(500)
        if seen(pg.locator("#wmM.show")): c.press(pg.locator("#wmM .gclose, #wmM button:has-text('Close')").first)
        c.press(pg.locator("#coins"))
        row = pg.locator(".shad")
        chk("the shop offers free coins for a video, marked with a video icon", wait_seen(pg, row, 4000) and row.locator("svg").count() == 1, row.inner_text() if row.count() else "")
        n0 = int(pg.locator("#coinN").inner_text())
        c.press(row.locator("button"))
        chk("the video plays (a rewarded ad) and then the coins come", wait_text_fn(pg, lambda: int(pg.locator("#coinN").inner_text()) == n0 + 25, 5000) and "ad:rewarded" in calls(), pg.locator("#coinN").inner_text())
        chk("right after, the button waits (not again and again)", wait_text_fn(pg, lambda: row.locator("button").is_disabled(), 3000))
        pg.wait_for_timeout(1200)
        chk("the garden is saved through the portal", "setItem" in calls())
        pg.reload(); pg.wait_for_timeout(5000)
        chk("after reloading: the same garden, no avatar to make again", not seen(pg.get_by_placeholder("Your name")) and "MossyFrog" in title())
        pg.wait_for_timeout(3000)
        body = " ".join(sent)
        chk("the play counter got steps from the portal, and no name or id", '"p":"cg"' in body and '"open"' in body and "MossyFrog" not in body and "solo-" not in body, body[:200])
    finally:
        c.close()


JOURNEYS += [("P bench", bench_sit, PHONE), ("D bench", bench_sit, DESKTOP)]
JOURNEYS += [
    ("D signals", signals, DESKTOP),
    ("P signals", signals, PHONE),
    ("D portal", portal, DESKTOP),
    ("P portal", portal, PHONE),
]
JOURNEYS += [
    ("D potions", potions, DESKTOP),
    ("P potions", potions, PHONE),
]
JOURNEYS += [
    ("D sign in", password_login, DESKTOP),
    ("P sign in", password_login, PHONE),
]


# --- the vegetable patch: a visitor only looks; at home you sow a seed for coins, it grows in real time, you harvest it ----
def first_round(pw, chk, device):
    # the first round for new players (Sisi, 10 Dec 2026): home, sow a free radish, harvest it a minute later, bring it to Ida
    c = Ctx(pw, device); pg = c.pg
    me = uid("first")
    F = lambda: pg.evaluate("()=>window.__first()")
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    spot = lambda k: pg.evaluate("(k)=>window.__vegSpot(k)", k)
    tip = lambda t, ms=8000: wait_text_fn(pg, lambda: t in F()["tip"] and seen(pg.locator(".frtip")), ms)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Ola")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1500)
        pg.evaluate("()=>window.__noGroundCoins()")
        pg.wait_for_timeout(1200)
        coins = V()["coins"]
        # a brand-new gardener starts by the house, fountain and Mochi (28 Dec 2026); a tap on the tip at the edge walks down to the farm
        chk("the first look is the house and the fountain, the tip at the edge leads down to the farm", tip("down the path") and F()["step"] == 2 and F()["edge"]
            and pg.evaluate("()=>window.__cam()")["top"] < 200, str(F()) + str(pg.evaluate("()=>window.__cam()")))
        tb = pg.locator(".frtip").bounding_box(); gx, fy = pg.evaluate("()=>window.__garden(120,270)")
        # the card stands over the path and its arrow points down it, not at the shop below (29 Dec 2026); unless it would cover the fountain
        chk("the tip's arrow points down the path", fy > tb["y"] or abs(tb["x"] + tb["width"] / 2 - gx) < 8, str(tb) + str((gx, fy)))
        c.press(pg.locator(".frtip .frt"))
        wait_text_fn(pg, lambda: not F()["edge"], 12000); pg.wait_for_timeout(1500)
        chk("a tap on it walks you down, nothing is sown out of sight; there it sits over an empty plot, in view: sow a radish, free", tip("Sow a radish here") and not F()["edge"], str(F()))
        tb = pg.locator(".frtip").bounding_box()
        under = [k for k in ("crate",) if (lambda p: tb and tb["x"] <= p[0] <= tb["x"] + tb["width"] and tb["y"] <= p[1] <= tb["y"] + tb["height"])(spot(k))]
        chk("the sow tip leaves the crate above the bed in view", not under, str(under) + str(tb))
        cam = pg.evaluate("()=>window.__cam()")
        chk("the first view shows the whole farm: the barn's weathervane is not cut off at the top", cam["top"] <= 627 or cam["H"] < 213, str(cam))
        pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(1200)   # up by the cottage the farm is out of view
        chk("up by the cottage the tip waits at the edge and sends you down to the farm", tip("down the path") and F()["edge"] and "cottage" not in F()["tip"], str(F()))
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1500)
        c.point(*spot(0))
        # the first tap sows the free radish straight away, no seed book (Sisi, 24 Dec 2026)
        chk("one tap on the plot sows the radish, free, without the seed card", wait_text_fn(pg, lambda: (V()["plots"][0] or {}).get("c") == "radish", 6000)
            and not V()["open"] and V()["coins"] == coins and tip("Ripe in"), str(V()) + str(F()))
        chk("the first radish is ripe in about 20 seconds", re.search(r"Ripe in (1\d|20) s", F()["tip"] or "") is not None, str(F()))
        pg.evaluate("()=>{window.__vgSkip=61e3}")
        chk("a minute later the tip says it's ripe", tip("ripe"), str(F()))
        c.point(*spot(0))
        chk("harvested: the radish is in the crate and the tip sends you to Ida", wait_text_fn(pg, lambda: V()["crate"].get("radish") == 1, 6000) and tip("Bring her one"), str(V()) + str(F()))
        pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2500)   # you come in over the terrace first
        pg.evaluate("()=>window.__townAt&&window.__townAt(9.5)"); pg.wait_for_timeout(300)   # she is behind the bar
        pg.evaluate("()=>window.__talkDone('ida')"); ida = pg.evaluate("()=>window.__cafeSpot('ida')"); pg.wait_for_timeout(300); ida = pg.evaluate("()=>window.__cafeSpot('ida')"); c.point(*ida)
        cf = lambda: pg.evaluate("()=>window.__cafe()")
        chk("walking up to Ida: she takes the radish, says your name, gives a coffee and 10 coins",
            wait_text_fn(pg, lambda: F()["step"] == 9, 15000) and V()["crate"].get("radish") is None and cf()["held"] == "cappuccino"
            and V()["coins"] == coins + 10 and "Ola" in (cf()["say"] or ""), str(cf()) + str(V()))
        wait_text_fn(pg, lambda: "deliver" in pg.evaluate("()=>window.__fn||[]"), 6000)
        fn = pg.evaluate("()=>window.__fn||[]")
        chk("the steps sow, harvest and deliver are counted once each", all(fn.count(k) == 1 for k in ("sow", "harvest", "deliver")), str(fn))
        chk("after the round no tip shows any more", not seen(pg.locator(".frtip")))
    finally:
        c.close()


# --- choosing plots: a tap marks one, a sideways swipe marks several, one seed sows them all (Sisi, 16 Dec 2026) ---------
def veg_swipe(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    me = uid("vgsw")
    c.context.add_init_script("try{localStorage.setItem('garden-coins-%s',JSON.stringify({n:50,v:1}))}catch(e){};" % me)
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    spot = lambda k: pg.evaluate("(k)=>window.__vegSpot(k)", k)
    sel = lambda: pg.evaluate("()=>window.__vgSel()")
    beside = lambda: (c.point(*pg.evaluate("()=>window.__garden(120,690)")), pg.wait_for_timeout(500))
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Vic")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800)
        pg.evaluate("()=>window.__firstSet(9)"); pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1500)
        pg.evaluate("()=>window.__noGroundCoins&&window.__noGroundCoins()")
        c.point(*spot(3))
        chk("a tap on an empty plot marks it and opens the seeds", wait_text_fn(pg, lambda: V()["open"], 6000) and sel() == [3] and seen(pg.locator('#vegL.vgtray[aria-label="Plant a seed"]')), str(sel()))
        chk("no picture of the beds in the seed card (Sisi, 24 Dec 2026)", pg.locator("#vegL .vgmap").count() == 0)
        x, y = spot(3); top = pg.evaluate("()=>document.querySelector('#vegM .vegp').getBoundingClientRect().top")
        chk("the chosen plot stays in sight over the tray, nothing dark over the garden (Sisi, 26 Dec 2026)", 60 < y < top - 10 and pg.evaluate("()=>getComputedStyle(document.getElementById('vegM')).backgroundColor") == "rgba(0, 0, 0, 0)", "%s %s" % (y, top))
        chk("all seeds at once, nothing cut off or to scroll", pg.evaluate("()=>{const p=document.querySelector('#vegM .vegp'),r=p.getBoundingClientRect();return p.scrollHeight<=p.clientHeight+1&&[...p.querySelectorAll('.vegs')].every(e=>{const b=e.getBoundingClientRect();return b.bottom<=r.bottom&&b.right<=r.right&&b.left>=r.left})}"))
        c.point(*spot(4)); chk("a tap on another plot chooses that one", wait_text_fn(pg, lambda: V()["open"] and sel() == [4], 3000), str(sel()))
        beside(); chk("a tap beside the tray closes it and lets go of the plot", sel() == [] and not V()["open"], str(sel()))
        # the finger rests on the first plot, then swipes: plots, never the bed (Sisi, 25 Dec 2026)
        for i, j in ((3, 5), (0, 2)):
            (x0, y0), (x2, y2) = spot(i), spot(j)
            pg.mouse.move(x0, y0); pg.mouse.down(); pg.wait_for_timeout(600); pg.mouse.move(x2, y2, steps=8)
            got = sel(); pg.mouse.up(); pg.wait_for_timeout(500)
            chk("resting on plot %d before the swipe marks plots, the bed stays" % i, got == [i, i + 1, j] and pg.evaluate("()=>window.__vb.at(0)") == [0, 0], str(got))
            beside()
        (x0, y0), (x2, y2) = spot(3), spot(5)
        b0 = pg.evaluate("()=>window.__buzzN()")
        pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move((x0 + x2) / 2, y0, steps=6)
        mid = sel()
        pg.mouse.move(x2, y2, steps=6)
        chk("a sideways swipe from an empty plot marks every plot it crosses", mid[:1] == [3] and sel() == [3, 4, 5], str(mid) + " " + str(sel()))
        bn = pg.evaluate("()=>window.__buzzN()") - b0
        chk("the phone buzzes once for every plot, while the finger is still down", bn == 3, str(bn))
        pg.mouse.up()
        chk("letting go opens the card for three seeds", wait_text_fn(pg, lambda: V()["open"], 5000) and seen(pg.locator('#vegL.vgtray[aria-label="Plant 3 seeds"]')))
        chk("the price is for all three plots", "6 coins for 3 plots" in (pg.locator("#vegL button[data-k=radish]").get_attribute("aria-label") or ""))
        c.press(pg.locator("#vegL button[data-k=radish]")); pg.wait_for_timeout(700)
        p = V()["plots"]
        chk("one tap on the seed sows all three", all((p[i] or {}).get("c") == "radish" for i in (3, 4, 5)) and V()["coins"] == 44 and not V()["open"] and sel() == [], str(V()))
        y = spot(0)[1]; x = spot(1)[0]
        pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + 2, y - 60, steps=6); pg.mouse.up(); pg.wait_for_timeout(500)
        chk("an up or down swipe on the bed still scrolls, nothing gets marked", sel() == [] and not V()["open"], str(sel()))
        # ripe: one sideways swipe harvests everything it crosses (Sisi, 25 Dec 2026: "schneller ernten")
        pg.evaluate("()=>{window.__vgSkip=61e3}"); pg.wait_for_timeout(1200)
        (x0, y0), (x2, y2) = spot(3), spot(5)
        pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x0 + 1, y0 - 60, steps=4); pg.mouse.up(); pg.wait_for_timeout(900)
        chk("an up or down swipe from a ripe plot harvests nothing", V()["crate"] == {}, str(V()["crate"]))
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1200)
        (x0, y0), (x2, y2) = spot(3), spot(5)
        pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x2, y2, steps=2)
        chk("a quick sideways swipe over ripe plots harvests all of them, finger still down", V()["crate"].get("radish") == 3 and not any(V()["plots"][3:6]), str(V()))
        pg.mouse.up(); pg.wait_for_timeout(400)
        chk("letting go opens nothing", not V()["open"] and sel() == [], str(sel()))
    finally:
        c.close()


def veg(pw, chk, device):
    import json
    c = Ctx(pw, device); pg = c.pg
    me = uid("veg"); now = int(time.time() * 1000)
    host = {"p": [{"c": "pumpkin", "t": now - 9 * 3600 * 1000}, None, {"c": "carrot", "t": now}, None, None, None], "b": {"carrot": 3}, "v": 1}
    # the host's patch goes into the fake database as the page sets it up (test/serve.py starts every page from the fixture)
    c.context.add_init_script("try{localStorage.setItem('garden-coins-%s',JSON.stringify({n:50,v:1}))}catch(e){};"
                              "Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/%s/x/veg']={path:'gardens/%s/x/veg',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (me, SISI, SISI, json.dumps(host)))
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    spot = lambda k: pg.evaluate("(k)=>window.__vegSpot(k)", k)
    vegw = lambda: pg.evaluate("()=>(window.__wpaths||[]).filter(p=>/\\/x\\/veg$/.test(p))")
    tag = lambda t: wait_text_fn(pg, lambda: pg.locator(".ptag.vgsay", has_text=t).count() > 0 or (pg.locator(".ptag", has_text=t).count() > 0 and seen(pg.locator(".ptag", has_text=t))), 5000)   # garden lines are kept but never shown (Sisi, 15 Dec 2026)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Ola")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); pg.evaluate("()=>window.__visitKeeper()"); pg.wait_for_timeout(1200)   # start as a visitor in Sisi's garden
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1500)   # players walk down; the test jumps
        pg.evaluate("()=>window.__noGroundCoins()")   # a coin picked up on the way would spoil the count
        p0 = lambda: (V()["plots"][0] or {})
        chk("a visitor sees the host's patch: a ripe pumpkin and a carrot still growing",
            wait_text_fn(pg, lambda: p0().get("c") == "pumpkin" and p0().get("ripe") and (V()["plots"][2] or {}).get("c") == "carrot" and not V()["plots"][2]["ripe"], 8000), str(V()))
        c.point(*spot(0))
        chk("tapping the host's pumpkin only says what it is", tag("Pumpkin, ripe") and p0().get("c") == "pumpkin")
        c.point(*spot(1)); pg.wait_for_timeout(1200)
        chk("an empty plot of the host's offers no seeds", not V()["open"] and tag("An empty plot"))
        c.point(*spot("crate"))
        chk("the host's crate shows what they harvested", wait_text_fn(pg, lambda: V()["open"], 5000) and seen(pg.get_by_text("Their stand"))
            and "×3" in pg.locator("#vegL").inner_text() and pg.locator('#vegL [data-k=carrot][aria-label="3 Carrot"]').count() == 1)
        c.press(pg.locator("#vegM .mx")); pg.wait_for_timeout(400)
        chk("a visitor writes nothing to anyone's patch", vegw() == [], str(vegw()))

        pg.evaluate("()=>window.__firstSet(9)")   # this journey is about the patch, not the first round
        c.home(); pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1500)
        chk("at home: an empty patch and an empty crate", V()["plots"] == [None] * 36 and V()["beds"] == 1 and V()["crate"] == {}, str(V()))
        c.point(*spot(0))
        chk("tapping an empty plot: you walk over and pick a seed", wait_text_fn(pg, lambda: V()["open"], 6000) and seen(pg.locator('#vegL.vgtray[aria-label="Plant a seed"]')))
        btn = lambda k: pg.locator("#vegL button[data-k=%s]" % k)
        chk("seeds you can afford can be picked, the pumpkin (30) too with 50 coins", btn("pumpkin").is_enabled() and btn("radish").is_enabled())
        chk("nine kinds of seeds, lettuce, tomato and strawberry among them", pg.locator("#vegL button.vegs").count() == 9 and btn("lettuce").count() == 1 and btn("tomato").count() == 1 and btn("straw").count() == 1)
        chk("no switch and no whole-bed tag over the seeds: one tap, one plot (Sisi, 14 Dec 2026)", pg.locator("#vegL .vgsw").count() == 0 and pg.locator("#vegL .vgbed").count() == 0)
        c.press(btn("radish")); pg.wait_for_timeout(600)
        chk("the radish costs 2 coins and is sown", p0().get("c") == "radish" and not p0().get("ripe") and V()["coins"] == 48 and not V()["open"], str(V()))
        chk("it says when it will be ready", tag("Radish ") and "min" in (pg.locator(".vgsay").inner_text() or ""))
        chk("the sown plot pops up (squash and stretch)", "vg0" in pg.evaluate("()=>window.__sq()"), str(pg.evaluate("()=>window.__sq()")))
        chk("saved only in the player's own row", wait_text_fn(pg, lambda: any(p != "gardens/%s/x/veg" % SISI for p in vegw()) and all(SISI not in p for p in vegw()), 4000), str(vegw()))
        pg.wait_for_timeout(2800); c.point(*spot(0)); pg.wait_for_timeout(1500)
        chk("tapping it before it's ripe doesn't pick it: it shows how long and the fertilizer", p0().get("c") == "radish" and V()["crate"] == {} and V()["open"] and seen(pg.get_by_text("Ready in")))
        c.press(pg.locator("#vegM .mx")); pg.wait_for_timeout(400)
        pg.evaluate("()=>{window.__vgSkip=61e3}"); pg.wait_for_timeout(500)
        chk("a minute later the radish is ripe", p0().get("ripe") is True, str(V()))
        pg.wait_for_timeout(2800); c.point(*spot(0))
        chk("you walk over, grab it and pull (Sisi, 14 Dec 2026)", wait_text_fn(pg, lambda: (pg.evaluate("()=>window.__vgPull()") or {}).get("ph") in ("pull", "snap", "yay"), 6000), str(pg.evaluate("()=>window.__vgPull()")))
        chk("tapping the ripe radish puts it in the crate", wait_text_fn(pg, lambda: V()["crate"].get("radish") == 1 and V()["plots"][0] is None, 5000), str(V()))
        chk("no text in the garden (Sisi, 15 Dec 2026): the harvest line +1 Radish is kept but never shown", wait_text_fn(pg, lambda: pg.locator(".vgsay", has_text="+1 Radish").count() > 0, 5000) and not pg.locator(".vgsay").is_visible())
        chk("the radish hops into the crate and the crate squashes", wait_text_fn(pg, lambda: "vgcrate" in pg.evaluate("()=>window.__sq()"), 3000), str(pg.evaluate("()=>window.__sq()")))
        c.point(*spot("crate"))
        chk("your crate shows it", wait_text_fn(pg, lambda: V()["open"], 5000) and seen(pg.get_by_text("Your stand")) and pg.locator('#vegL [data-k=radish][aria-label*="Radish"]').count() == 1)
        c.press(pg.locator("#vegM .mx")); pg.wait_for_timeout(400)
        saved = pg.evaluate("()=>{const k=Object.keys(window.__store).find(k=>/^gardens\\/bt-veg-[^/]+\\/x\\/veg$/.test(k));return k?window.__store[k].data:null}")
        chk("the public row holds counts only: the crate and the empty plots", bool(saved) and saved.get("b") == {"radish": 1} and saved.get("p") == [None] * 36 and saved.get("n") == 1, str(saved))
        c.point(*spot("bush")); pg.wait_for_timeout(1200)
        chk("no berry bush beside the crate any more (Sisi, 24 Dec 2026)", "berry" not in V()["crate"] and not V()["bush"], str(V()))
        pg.evaluate("()=>window.__crateSet('berry',3)")   # berries from before stay in the crate and sell
        c.point(*spot(1)); wait_text_fn(pg, lambda: V()["open"], 6000)
        c.press(btn("carrot")); pg.wait_for_timeout(700)
        coins = V()["coins"]
        c.point(*spot(1))
        chk("tapping a growing plot offers fertilizer", wait_text_fn(pg, lambda: V()["open"], 6000) and pg.locator("#vegL button[data-k=fert]").count() == 1)
        c.press(pg.locator("#vegL button[data-k=fert]")); pg.wait_for_timeout(600)
        chk("fertilizing costs coins, once", (V()["plots"][1] or {}).get("f") is True and V()["coins"] == coins - 3, str(V()))
        c.point(*spot("crate")); wait_text_fn(pg, lambda: V()["open"], 5000)
        before = V()["coins"]
        c.press(pg.locator("#vegL button[data-k=berry]")); pg.wait_for_timeout(700)
        chk("a tap sells ONE berry (Sisi, 15 Dec 2026): two left, coins come", V()["crate"].get("berry") == 2 and V()["coins"] > before, str(V()))
        for _ in range(2): c.press(pg.locator("#vegL button[data-k=berry]")); pg.wait_for_timeout(300)
        chk("two more taps and the berries are gone", "berry" not in V()["crate"], str(V()))
        # berries picked in the forest go into the crate at home and sell there (Sisi decided: forest phase 2, sell berries)
        c.press(pg.locator("#vegM .mx")); pg.wait_for_timeout(400)
        pg.evaluate("()=>window.__forestBerries(12)")
        chk("the forest's berries show in your crate", V()["shown"].get("berry") == 12, str(V()))
        c.point(*spot("crate")); wait_text_fn(pg, lambda: V()["open"], 5000)
        chk("the crate card lists them as Berries ×12", pg.locator("#vegL [data-k=berry]").count() == 1 and "×12" in pg.locator("#vegL [data-k=berry]").inner_text() and "Berries" in pg.locator("#vegL [data-k=berry]").get_attribute("aria-label"), pg.locator("#vegL").inner_text())   # the count sits on the sticker (14 Dec 2026)
        before = V()["coins"]
        for _ in range(12):
            if pg.locator("#vegL button[data-k=berry]").count() == 0: break
            c.press(pg.locator("#vegL button[data-k=berry]")); pg.wait_for_timeout(250)
        pg.wait_for_timeout(500)
        fb = pg.evaluate("()=>window.__forest_t().berries")
        chk("selling them pays coins and empties the forest bag's berries", fb == 0 and V()["coins"] > before and "berry" not in V()["shown"], str(V()) + " forest " + str(fb))
        chk("the forest row is saved with the berries gone", wait_text_fn(pg, lambda: pg.evaluate("()=>{const k=Object.keys(window.__store).find(k=>/^gardens\\/bt-veg-[^/]+\\/x\\/forest$/.test(k));return k?window.__store[k].data.b:null}") == 0, 4000))
        # one tap, one plot: the next empty plot gets its own card (Sisi, 14 Dec 2026)
        empties = [i for i, q in enumerate(V()["plots"][:6]) if q is None]
        if V()["open"]: c.press(pg.locator("#vegM .mx")); pg.wait_for_timeout(400)
        if empties:
            pg.wait_for_timeout(2800); c.point(*spot(empties[0])); wait_text_fn(pg, lambda: V()["open"], 6000)
            c0 = V()["coins"]; c.press(btn("radish")); pg.wait_for_timeout(700)
            sown = [i for i in empties if (V()["plots"][i] or {}).get("c") == "radish"]
            chk("a seed sows only the plot you tapped", sown == [empties[0]] and V()["coins"] == c0 - 2 and not V()["open"], str(V()))
    finally:
        c.close()


JOURNEYS += [
    ("D first round", first_round, DESKTOP),
    ("P first round", first_round, PHONE),
    ("D veg swipe", veg_swipe, DESKTOP),
    ("P veg swipe", veg_swipe, PHONE),
    ("D veg", veg, DESKTOP),
    ("P veg", veg, PHONE),
]


# --- the town's residents (step 1 of "Living Town"): routines by the clock, the same for everyone, they speak when tapped
def town(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2000)
        st = {r["k"]: r for r in pg.evaluate("()=>window.__townAt(7.5)")}
        chk("at half past seven (town time) Marta and Pia sit on the window seat", st["marta"]["place"] == "cafe" and st["pia"]["place"] == "cafe" and st["marta"]["seat"] is not None and st["pia"]["seat"] is not None, str(st))
        chk("Otto is fishing in the forest, Leon is not up yet", st["otto"]["place"] == "forest" and st["leon"]["place"] is None, str(st))
        pg.wait_for_timeout(800)
        pg.evaluate("()=>window.__talkDone('marta')"); c.point(*pg.evaluate("()=>window.__townSpot('marta')"))
        chk(("tap" if c.mobile else "click") + " Marta: she says something", wait_text_fn(pg, lambda: "marta" in pg.evaluate("()=>window.__townSays()"), 3000) and pg.locator('#bubbles [data-b="res-marta"]').count() == 1)
        chk("her name hangs over her", pg.locator('[data-p="res-marta"]').inner_text().strip() == "Marta")
        st = {r["k"]: r for r in pg.evaluate("()=>window.__townAt(20.2)")}
        chk("in the evening Leon plays in the caf\u00e9", st["leon"]["place"] == "cafe" and st["leon"]["seat"] is None, str(st))
        st = {r["k"]: r for r in pg.evaluate("()=>window.__townAt(2)")}
        chk("at night everyone is at home", all(r["place"] is None for r in st.values()), str(st))
    finally:
        c.close()


# --- the menu in Café Puck: the chalkboard opens the card (six tabs); tapping one asks Ida for it ----------------------
def cafe_menu(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__townAt&&window.__townAt(9.5)"); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2500)
        c.point(*pg.evaluate("()=>window.__cafeSpot('menu')"))
        chk("tapping the chalkboard opens Ida's menu", wait_text_fn(pg, lambda: pg.locator("#cfmM.show").count() == 1, 5000))
        vis = lambda: pg.evaluate("()=>[...document.querySelectorAll('#cfmM .cfmi')].filter(b=>b.offsetParent).map(b=>b.dataset.k)")
        chk("it opens on the first page: Café, espresso first, then a doppio; a large cappuccino and a flat white", vis()[:2] == ["espresso", "espresso doppio"] and "flat white" in vis() and "large cappuccino" in vis(), str(vis()))
        chk("a printed card: a little sticker, the name, the price on the right, no boxes", pg.locator("#cfmM .cfmi").count() >= 50 and pg.locator("#cfmM .cfmi .cfmst canvas").count() >= 50
            and all(t.strip().isdigit() for t in pg.locator("#cfmM .cfmc").all_inner_texts()))
        chk("sections with headings: Café, Tea and milk on the first page", pg.evaluate("()=>[...document.querySelectorAll('#cfmM .cfmsec h3')].filter(h=>h.offsetParent).map(h=>h.textContent).slice(0,2).join('|')") == "Café|Tea and milk")
        wide = pg.evaluate("()=>innerWidth>=720")
        if not wide:
            c.press(pg.locator("#cfmM .cfmnext"))
        chk(("on a computer the card lies open: the pastries are on the right" if wide else "leaf on: the pâtisserie page with the house cake"), wait_text_fn(pg, lambda: "croissant" in vis() and "mukatz au chocolat" in vis(), 3000), str(vis()))
        chk("the page number says where you are", pg.locator("#cfmPn").inner_text() == ("1 / 2" if wide else "2 / 4"), pg.locator("#cfmPn").inner_text())
        chk("the menu fits the screen", pg.evaluate("()=>{const p=document.querySelector('#cfmM .cfmp').getBoundingClientRect();return p.right<=innerWidth+1&&p.bottom<=innerHeight+1&&p.left>=-1}"))
        if not wide:
            c.press(pg.locator("#cfmM .cfmprev"))
        pg.evaluate("()=>window.__cafeCoins(1)")
        c.press(pg.locator("#cfmM .cfmi[data-k='espresso']"))
        chk("without enough coins Ida tells you the price, nothing is made", wait_text_fn(pg, lambda: "2 coins" in (pg.evaluate("()=>window.__cafe().say") or ""), 3000)
            and pg.evaluate("()=>window.__cafe().order") is None and pg.evaluate("()=>window.__cafe().coins") == 1, str(pg.evaluate("()=>window.__cafe()")))
        pg.evaluate("()=>window.__cafeCoins(10)")
        c.point(*pg.evaluate("()=>window.__cafeSpot('menu')")); wait_seen(pg, pg.locator('#cfmM .cfmi').first, 9000)
        c.press(pg.locator("#cfmM .cfmi[data-k='espresso']"))
        chk("paying: the reader asks about a tip, with no tip as a button like the others", wait_text_fn(pg, lambda: pg.locator("#cfpM.show").count() == 1, 3000)
            and pg.locator("#cfpM .cfpb").count() == 4 and pg.locator("#cfpM .cfpb[data-tip='0']").inner_text().strip() == "No tip" and pg.evaluate("()=>window.__cafe().order") is None)
        chk("the tip screen fits the screen", pg.evaluate("()=>{const p=document.querySelector('#cfpM .cfpp').getBoundingClientRect();return p.right<=innerWidth+1&&p.bottom<=innerHeight+1&&p.left>=-1&&p.top>=-1}"))
        c.press(pg.locator("#cfpM .cfpb[data-tip='2']"))
        chk("ordering with a 2-coin tip pays 4 and Ida starts making it", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__cafe().order") == "espresso", 3000)
            and pg.evaluate("()=>window.__cafe().coins") == 6 and pg.locator("#cfpM.show").count() == 0, str(pg.evaluate("()=>window.__cafe()")))
        chk("Ida thanks you for the tip, and remembers it", "tip" in (pg.evaluate("()=>window.__cafe().say") or "") and pg.evaluate("()=>window.__cafeTips()").get("n") == 2, str(pg.evaluate("()=>[window.__cafe().say,window.__cafeTips()]")))
        chk("a few seconds later it is in your hands", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__cafe().held") == "espresso", 9000), str(pg.evaluate("()=>window.__cafe()")))
        chk("you take a sip: the cup goes up to your mouth", wait_text_fn(pg, lambda: (pg.evaluate("()=>window.__cafe().eat") or {}).get("up") is True, 10000), str(pg.evaluate("()=>window.__cafe().eat")))
        pg.evaluate("()=>window.__cafeEatSkip(22)")
        chk("sip by sip it empties", 0 < (pg.evaluate("()=>window.__cafe().eat") or {}).get("left", 1) < 1, str(pg.evaluate("()=>window.__cafe().eat")))
        pg.evaluate("()=>window.__cafeEatSkip(30)")
        chk("when it is finished it is gone from your hands", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__cafe().held") is None, 3000), str(pg.evaluate("()=>window.__cafe()")))
    finally:
        c.close()


def cafe_gift(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__townAt(16)"); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2500)
        chk("Marta sits in the café in the afternoon", any(r["k"] == "marta" and r["place"] == "cafe" for r in pg.evaluate("()=>window.__town()")))
        pg.evaluate("()=>window.__cafeCoins(10)")
        c.point(*pg.evaluate("()=>window.__cafeSpot('menu')")); wait_seen(pg, pg.locator('#cfmM .cfmi').first, 9000)
        if not pg.evaluate("()=>!!document.querySelector(\"#cfmM .cfmi[data-k='pain au chocolat']\").offsetParent"): c.press(pg.locator("#cfmM .cfmnext"))
        c.press(pg.locator("#cfmM .cfmi[data-k='pain au chocolat']")); c.press(pg.locator("#cfpM .cfpb[data-tip='0']"))
        chk("the treat is in your hands", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__cafe().held") == "pain au chocolat", 9000))
        c.point(*pg.evaluate("()=>window.__townSpot('marta')"))
        chk("tapping Marta gives it to her, her favourite", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__cafe().held") is None and "pastry" in (pg.evaluate("()=>window.__townSays()").get("marta") or "").lower(), 4000),
            str(pg.evaluate("()=>window.__townSays()")))
        g = pg.evaluate("()=>window.__townGifts()").get("marta") or {}
        chk("she remembers it", g.get("n") == 1 and g.get("i") == "pain au chocolat", str(g))
    finally:
        c.close()


def cafe_finds(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__townAt(9.5)"); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2500)
        c.point(*pg.evaluate("()=>window.__cafeFind('lost')"))
        chk("the lost-and-found jar says what is in it today", wait_text_fn(pg, lambda: "Lost and found today" in (pg.evaluate("()=>window.__cafeThing()") or ""), 3000)
            and "1 of 5" in pg.evaluate("()=>window.__cafeThing()"))
        pg.wait_for_timeout(500); c.point(*pg.evaluate("()=>window.__cafeFind('gerald')"))
        chk("Gerald the plant counts as the second find (no wall clock any more)", wait_text_fn(pg, lambda: "Gerald" in (pg.evaluate("()=>window.__cafeThing()") or ""), 3000)
            and "2 of 5" in pg.evaluate("()=>window.__cafeThing()"))
        chk("nothing opens: no panel, no menu", pg.locator(".modal.show").count() == 0 and not pg.evaluate("()=>window.__cafe().open"))
    finally:
        c.close()


def cafe_seats(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__townAt(9.5)"); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2500)
        for i, where in ((0, "the top left table"), (9, "the top right table"), (7, "the table for two"), (4, "the bottom left table"), (15, "a toadstool at the bar"), (13, "the swing"), (12, "the balcony")):
            c.point(*pg.evaluate("(k)=>window.__cafeSpot(k)", "seat%d" % i))
            chk("you walk to %s and sit down" % where, wait_text_fn(pg, lambda: pg.evaluate("()=>window.__cafe().seat") == i, 9000), str(pg.evaluate("()=>window.__cafe()")))
            c.point(*pg.evaluate("(k)=>window.__cafeSpot(k)", "seat%d" % i)); pg.wait_for_timeout(700)
            if True:   # any seat: tapping your place again opens the menu to order from where you sit; a tap elsewhere gets you up
                chk("tapping your own seat opens the menu", pg.evaluate("()=>!!document.querySelector('.show#cfmM, #cfmM.show')"), "menu not open")
                pg.keyboard.press("Escape"); pg.evaluate("()=>{const m=document.getElementById('cfmM');m&&m.classList.remove('show');}")
                c.point(*pg.evaluate("()=>window.__cafeSpot('menu')")); pg.wait_for_timeout(700)
                pg.evaluate("()=>{const m=document.getElementById('cfmM');m&&m.classList.remove('show');}")   # one jump and you are there: the card is open already
            chk("and get up again", pg.evaluate("()=>window.__cafe().seat") is None)
    finally:
        c.close()


JOURNEYS += [
    ("D cafe seats", cafe_seats, DESKTOP),
    ("P cafe seats", cafe_seats, PHONE),
    ("D cafe finds", cafe_finds, DESKTOP),
    ("P cafe finds", cafe_finds, PHONE),
    ("D cafe gift", cafe_gift, DESKTOP),
    ("P cafe gift", cafe_gift, PHONE),
    ("D town", town, DESKTOP),
    ("P town", town, PHONE),
    ("D cafe menu", cafe_menu, DESKTOP),
    ("P cafe menu", cafe_menu, PHONE),
]


# --- the lawn: it grows while you're away (knee-high after 2 days, half your height after 4), the mower cuts it, visitors only look -------
def lawn_fresh(pw, chk, device):
    # a gardener from before the lawn (no lawn saved anywhere) who was last around two days ago: wild patches came up since
    # then, not since now (Sisi, 10 Dec 2026: André's garden)
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter()
        pg.evaluate("()=>window.__lawnFresh(2.1)")
        c.home()
        chk("two days away with no lawn record: 6 to 8 wild patches came up",
            wait_text_fn(pg, lambda: 6 <= ((pg.evaluate("()=>window.__lawn_state()") or {}).get("n") or 0) <= 8, 10000), str(pg.evaluate("()=>window.__lawn_state()")))
    finally:
        c.close()


def lawn(pw, chk, device):
    # wild patches instead of mowing the whole lawn (Sisi, 10 Dec 2026): a few come up while you're away; tap one, you pull
    # it with a plop, and now and then there is something in it; visitors only look
    import json
    c = Ctx(pw, device); pg = c.pg
    me = uid("lawn"); now = int(time.time() * 1000)
    host = {"g": 3, "s": now, "w": [[60, 300, 0, 3], [180, 330, 2, 3]], "fs": 0, "v": 1}
    c.context.add_init_script("try{localStorage.setItem('garden-hour','13');if(!localStorage.getItem('garden-lawn-%s'))localStorage.setItem('garden-lawn-%s',JSON.stringify({g:0,s:%d,w:[],fs:0,v:1}))}catch(e){};"
                              "Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/%s/x/lawn']={path:'gardens/%s/x/lawn',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (me, me, now - int(2.2 * 864e5), SISI, SISI, json.dumps(host)))
    L = lambda: pg.evaluate("()=>window.__lawn_state()")
    lawnw = lambda: pg.evaluate("()=>(window.__wpaths||[]).filter(p=>/\\/x\\/lawn$/.test(p))")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Lou")
        c.body(); c.press(c.btn("Into the garden →")); pg.evaluate("()=>window.__firstSet&&window.__firstSet(9)"); pg.wait_for_timeout(2000); pg.evaluate("()=>window.__visitKeeper()"); pg.wait_for_timeout(1200)   # start as a visitor in Sisi's garden (your own row may already be written at home)
        chk("a visitor sees the host's two wild patches, tall after 3 days (a puffball among them)", wait_text_fn(pg, lambda: (L() or {}).get("n") == 2, 8000)
            and all(p["lv"] == 3 for p in L()["w"]) and L()["w"][1]["k"] == "dandelion", str(L()))
        pg.evaluate("()=>window.__lawnNear(0)"); pg.wait_for_timeout(900)
        w0 = len(lawnw())
        c.point(*pg.evaluate("()=>window.__lawnSpot(0)")); pg.wait_for_timeout(1200)
        chk("a visitor's tap only says what it is, nothing is pulled or written", L()["n"] == 2 and len(lawnw()) == w0 and all(SISI not in p for p in lawnw()), str(L()))

        c.home(); pg.wait_for_timeout(1500)
        st = L()
        chk("at home: two days away, 6 to 8 wild patches (never the whole lawn)", st and 6 <= st["n"] <= 8, str(st))
        chk("they are saved in your own row only", wait_text_fn(pg, lambda: any(SISI not in p for p in lawnw()) and all(SISI not in p for p in lawnw()), 4000), str(lawnw()))
        n0 = st["n"]; coins0 = pg.evaluate("()=>window.__veg_state().coins")
        def pull_one():
            # under load the view still glides after __lawnNear: tap only once the spot stands still, tap again if nothing happened
            n1 = L()["n"]
            for _ in range(3):
                pg.evaluate("()=>window.__lawnNear(0)"); sp, prev = None, None
                for _ in range(20):
                    pg.wait_for_timeout(150); sp = pg.evaluate("()=>window.__lawnSpot(0)")
                    if sp and prev and abs(sp[0] - prev[0]) < .5 and abs(sp[1] - prev[1]) < .5: break
                    prev = sp
                if sp: c.point(*sp)
                if wait_text_fn(pg, lambda: L()["n"] < n1, 6000): return True
            return False
        pull_one()
        chk("tap one: you walk over and pull it", L()["n"] == n0 - 1, str(L()))
        for _ in range(12):
            if L()["n"] == 0: break
            pull_one()
        chk("pulling them all takes well under a minute and the garden is tidy", L()["n"] == 0, str(L()))
        chk("they come up with nothing taken from you (coins only ever go up)", pg.evaluate("()=>window.__veg_state().coins") >= coins0)
        pg.reload(); pg.wait_for_timeout(3000)
        chk("pulled stays pulled after a reload", (L() or {}).get("n") == 0, str(L()))
    finally:
        c.close()


JOURNEYS += [
    # wild patches are off (Sisi, 16 Dec 2026), LAWN_ON in 10-lawn.js
    # ("D lawn", lawn, DESKTOP),
    # ("P lawn", lawn, PHONE),
    # ("P lawn fresh", lawn_fresh, PHONE),
]


# --- zoom in the garden (Sisi, 7 Dec 2026): whole-number steps, the view follows you, taps still land ----------------
def zoom(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter()
        z0 = pg.evaluate("()=>window.__zoom()")
        dpr = pg.evaluate("()=>devicePixelRatio")
        if not c.mobile:   # on a computer nothing zooms (Sisi, 7 Dec: "as before"): not the wheel, not the + key
            box = pg.locator("canvas#c").bounding_box(); pg.mouse.move(box["width"] / 2, box["height"] / 2); pg.mouse.wheel(0, -120); pg.keyboard.press("+"); pg.wait_for_timeout(500)
            chk("on a computer the mouse wheel and + leave the garden as it is", pg.evaluate("()=>window.__zoom().n") == 0 and pg.evaluate("()=>window.__zoom().S") == z0["S"], str(z0))
            return
        # no zoom on phones either (Sisi, 9 Dec 2026): two fingers change nothing, in the garden and in the café
        zp = pg.evaluate("()=>window.__pinch(1.4)"); pg.wait_for_timeout(700)
        za = pg.evaluate("()=>window.__zoom()")
        chk("pinching in the garden leaves the view as it is", za["n"] == 0 and za["S"] == z0["S"] and za["W"] == z0["W"], str((z0, za)))
        pg.evaluate("()=>window.__townAt(9.5)"); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(1500)
        c0 = pg.evaluate("()=>window.__zoom()"); pg.evaluate("()=>window.__pinch(1.6)"); pg.wait_for_timeout(700)
        c1 = pg.evaluate("()=>window.__zoom()")
        chk("pinching in the café leaves the view as it is", c1["n"] == 0 and c1["S"] == c0["S"], str((c0, c1)))
    finally:
        c.close()


JOURNEYS += [
    ("D zoom", zoom, DESKTOP),
    ("P zoom", zoom, PHONE),
]


# --- the sign-in card: the garden behind it ------------------------------------------------------------------------
GATE_PX = """()=>{const c=document.getElementById('gBg');if(!c||!c.classList.contains('on'))return null;
 const x=c.getContext('2d'),px=(fx,fy)=>Array.from(x.getImageData(Math.floor(c.width*fx),Math.floor(c.height*fy),1,1).data);
 const imgs=performance.getEntriesByType('resource').map(e=>e.name.split('/').pop()).filter(n=>n.startsWith('gate-'));
 return {w:c.width,h:c.height,dpr:devicePixelRatio,vw:innerWidth,vh:innerHeight,top:px(.5,.02),low:px(.06,.9),imgs}}"""


def gate(pw, chk, device):
    # the sign-in card (Team, 6 Dec 2026): a new visitor sees the garden behind it (a picture rendered from the real game,
    # whole pixels, the tall one on phones, the wide one on computers with the card on the left), not an empty blue box
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "?u=out")
        mail = pg.get_by_placeholder("your@email.com")
        chk("signed out: the sign-in card with its email field", wait_seen(pg, mail, 10000))
        if c.mobile and not pg.evaluate("()=>window.__gateTall"):
            # phones keep the plain background until the tall picture has Vera's "ship" (7 Dec 2026)
            pg.wait_for_timeout(1500)
            n = pg.evaluate("()=>performance.getEntriesByType('resource').filter(e=>/\\/gate-/.test(e.name)).length")
            chk("phones: no picture yet (waits for Vera), nothing loaded", pg.evaluate(GATE_PX) is None and n == 0, str(n))
            bb = pg.locator(".gcard").bounding_box(); vw = pg.viewport_size["width"]
            chk("on the phone the card stays in the middle and can be used", abs(bb["x"] + bb["width"] / 2 - vw / 2) < 4 and seen(c.btn("Email me a code")), str(bb))
            return
        g = None
        for _ in range(30):
            g = pg.evaluate(GATE_PX)
            if g: break
            pg.wait_for_timeout(200)
        chk("behind the card: the garden picture, filling the whole screen at the screen's own resolution",
            bool(g) and g["w"] == round(g["vw"] * g["dpr"]) and g["h"] == round(g["vh"] * g["dpr"]), str(g))
        # the alpaca hops for joy now and then (Sisi, 10 Dec 2026): held at the top of a hop the picture changes, back down it is as before
        px = "()=>{const c=document.getElementById('gBg');const d=c.getContext('2d').getImageData(0,0,c.width,c.height).data;let h=0;for(let i=0;i<d.length;i+=97)h=(h*31+d[i])>>>0;return h}"
        h0 = pg.evaluate(px); ok = pg.evaluate("()=>window.__alpHop(6)"); h1 = pg.evaluate(px); pg.evaluate("()=>window.__alpHop(0)"); h2 = pg.evaluate(px)
        chk("the alpaca in the picture can hop and lands where it stood", ok and h1 != h0 and h2 == h0, str((h0, h1, h2)))
        if g:
            t, l = g["top"], g["low"]
            chk("sky at the top, green garden at the bottom", t[2] > t[0] + 40 and l[1] > l[0] + 30 and l[1] > l[2] and l[3] == 255, str(g))
            want = "gate-tall.png" if c.mobile else "gate-wide.png"
            chk("the right picture for the screen (tall on phones, wide on computers)", g["imgs"] == [want], str(g["imgs"]))
        chk("the card stays on top: its field and button can be used", seen(mail) and seen(c.btn("Email me a code")))
        mail.fill("new@x"); pg.wait_for_timeout(200)
        chk("typing into the field works over the picture", mail.input_value() == "new@x")
        bb = pg.locator(".gcard").bounding_box(); vw = pg.viewport_size["width"]
        if c.mobile:
            chk("on the phone the card stays in the middle", abs(bb["x"] + bb["width"] / 2 - vw / 2) < 4, str(bb))
        else:
            chk("on a computer the card moves left, so the whole garden shows to its right", bb["x"] + bb["width"] < vw * .45, str(bb))
            pg.set_viewport_size({"width": 1024, "height": 768}); pg.wait_for_timeout(600)
            bb = pg.locator(".gcard").bounding_box(); g = pg.evaluate(GATE_PX)
            chk("where the garden doesn't fit beside it, the card goes back to the middle and the picture still fills the screen",
                abs(bb["x"] + bb["width"] / 2 - 512) < 4 and bool(g) and g["w"] == round(1024 * g["dpr"]), str(bb))
        c2 = Ctx(pw, device)
        try:
            c2.open(); c2.pg.wait_for_timeout(1500)
            n = c2.pg.evaluate("()=>performance.getEntriesByType('resource').filter(e=>/\\/gate-/.test(e.name)).length")
            chk("signed-in players never load the picture", n == 0, str(n))
        finally:
            c2.close()
    finally:
        c.close()


JOURNEYS += [
    ("D gate", gate, DESKTOP),
    ("P gate", gate, PHONE),
]


def npc_rules(pw, chk, device):
    # the memory and relationship rules of the inhabitants (functions/agents/npc-mem.ts, Sisi 10 Dec 2026), on their own:
    # bundled with esbuild, run by node, each case one check
    import subprocess, os
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    out = "/tmp/npc-mem-%d.mjs" % os.getpid()
    b = subprocess.run(["npx", "-y", "esbuild@0.24.0", root + "/functions/agents/npc-mem.ts", "--format=esm", "--log-level=error", "--outfile=" + out], capture_output=True, text=True)
    chk("the rules module builds", b.returncode == 0, b.stderr[:200])
    if b.returncode: return
    r = subprocess.run(["node", root + "/test/npc-mem.test.mjs", out], capture_output=True, text=True, timeout=60)
    lines = [l for l in r.stdout.splitlines() if l.startswith(("PASS [npc] ", "FAIL [npc] "))]
    chk("the rule cases ran", len(lines) >= 16, r.stderr[:200])
    for l in lines:
        name = l[11:].split("  -- ")[0]
        chk(name, l.startswith("PASS"), l[11:])


JOURNEYS += [
    ("D npc rules", npc_rules, DESKTOP),
]


def ida_day(pw, chk, device):
    # Ida's day (Living NPCs phase 1, Sisi 10 Dec 2026): she bakes at dawn, serves, takes a break at a table, goes for a walk,
    # sleeps upstairs. The same for everyone, from the town clock. When she is away a note lies on the counter.
    c = Ctx(pw, device); pg = c.pg
    I = lambda h: (pg.evaluate("(h)=>window.__townAt(h)", h), pg.wait_for_timeout(700), pg.evaluate("()=>window.__idaNow()"))[2]
    C = lambda: pg.evaluate("()=>window.__cafe()")
    try:
        c.enter(); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2000)
        a = I(6); chk("at six (town time) she bakes behind the bar and only has a word or two", a["act"] == "bake" and a["talk"] == "brief" and not a["away"], str(a))
        a = I(10); chk("at ten she serves and you can talk properly", a["act"] == "serve" and a["talk"] == "open", str(a))
        a = I(14.5); chk("after two she takes her break at a table, a cup in hand", a["act"] == "break" and a["sit"] in (9, 10), str(a))
        taken = pg.evaluate("()=>window.__cafeTaken()")
        chk("her chair counts as taken", a["sit"] in taken, str(taken))
        a = I(15.5); chk("at half past three she is out for a walk: nobody behind the bar", a["away"] == "walk" and a["talk"] == "none", str(a))
        n0 = len([b for b in (pg.evaluate("()=>window.__ai||[]") or []) if b and b.get("kind") == "npc"])
        pg.evaluate("()=>window.__talkDone('ida')"); c.point(*pg.evaluate("()=>window.__cafeSpot('ida')"))
        chk(("tap" if c.mobile else "click") + " the counter: her note says she is out walking, and no AI is asked",
            wait_text_fn(pg, lambda: "little walk" in (pg.evaluate("()=>document.body.innerText") or ""), 8000)
            and len([b for b in (pg.evaluate("()=>window.__ai||[]") or []) if b and b.get("kind") == "npc"]) == n0, str(C())[:200])
        a = I(21.0007); chk("on her way out she first walks behind the bar, drawn behind the counter (not on it)", a["walk"] and not a["out"] and a["y"] <= 132, str(a))
        a = I(21.01); chk("then out in the room among the guests", a["walk"] and a["out"], str(a))
        a = I(23); chk("at night she sleeps upstairs", a["away"] == "night", str(a))
        a = I(20); chk("in the evening she is back behind the bar", a["act"] == "serve" and not a["away"], str(a))
    finally:
        c.close()


JOURNEYS += [
    ("D ida day", ida_day, DESKTOP),
    ("P ida day", ida_day, PHONE),
]


def palette(pw, chk, device):
    # Garden 72 (Sisi, 10 Dec 2026): the built page holds no colour outside the palette, avatar choices are kept exactly
    import os, json as _j, re as _re
    root = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
    d = _j.load(open(root + "/tools/garden-palette.json")); pal = [h for r in d["ramps"] for h in r[2]]
    html = open(root + "/dist/whole.html", encoding="utf-8").read()
    html = "\n".join(l for l in html.split("\n") if "/*palette:off*/" not in l)   # lines Sisi took out of the palette (login envelope, 13 Dec 2026)
    lits = set(m.lower() for m in _re.findall(r"#([0-9a-fA-F]{6})\b(?![0-9a-fA-F])", html))
    chk("the palette has 72 colours, no doubles", len(pal) == 72 and len(set(pal)) == 72, str(len(pal)))
    chk("every colour in the built page is a palette colour", lits <= set(pal), str(sorted(lits - set(pal))[:12]))
    chk("colours set by hand point at palette colours", set(d.get("manual", {}).values()) <= set(pal), str(d.get("manual")))
    opt = _re.search(r"const OPT=\{(.*?)\n\};", open(root + "/src/game/01-core.js", encoding="utf-8").read(), _re.S).group(1)
    av = set(m.lower() for m in _re.findall(r"#([0-9a-fA-F]{6})", opt))
    chk("every skin, hair and clothes colour to choose from is in the palette exactly", av <= set(pal), str(sorted(av - set(pal))))
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter()
        chk("the game knows its palette", pg.evaluate("()=>Array.isArray(window.__pal)&&window.__pal.length") == 72)
    finally:
        c.close()


JOURNEYS += [
    ("D palette", palette, DESKTOP),
]


def cafe_top(pw, chk, device):
    # like the garden (Sisi, 10 Dec 2026): on a short phone screen the café opens at the top, sky and its name over the
    # roof showing; walking down to the door, the view glides after you
    dev = dict(device, viewport={"width": 393, "height": 660})
    c = Ctx(pw, dev); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(1800)
        t = pg.evaluate("()=>{const e=document.querySelector('.cftitle');const r=e.getBoundingClientRect();return {hidden:e.hidden,top:r.top}}")
        chk("you come in up by the bar, and the café's name shows over the roof", not t["hidden"] and t["top"] < 200, str(t))
        y0 = pg.evaluate("()=>document.querySelector('.cftitle').getBoundingClientRect().top")
        pg.evaluate("()=>window.__cafeSpot('exit')"); pg.wait_for_timeout(2500)
        y1 = pg.evaluate("()=>document.querySelector('.cftitle').hidden?-9999:document.querySelector('.cftitle').getBoundingClientRect().top")
        chk("walking down to the door, the view follows you (the name slides away)", y1 < y0 - 50, f"{y0} -> {y1}")
    finally:
        c.close()
    # Sisi's iPhone (10 Dec, Safari with its bars): the café would just fit, the name over it not; the name still shows
    c = Ctx(pw, dict(device, viewport={"width": 395, "height": 738})); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(1800)
        t = pg.evaluate("()=>{const e=document.querySelector('.cftitle');return {hidden:e.hidden,top:e.getBoundingClientRect().top}}")
        chk("on a phone where only the café would fit, its name still shows on top", not t["hidden"] and t["top"] < 200, str(t))
    finally:
        c.close()


JOURNEYS += [
    ("P cafe top", cafe_top, PHONE),
]


def invite(pw, chk, device):
    # Sisi (10 Dec 2026): "invite André to come too". Two tabs of one browser talk live in the test.
    c = Ctx(pw, device); a = c.pg
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(3000)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre"); b.wait_for_timeout(3500)
        b.evaluate("s=>window.__invite.befriend(s)", SISI)   # André's own list (his private row isn't in the test data)
        # someone who isn't a friend can't invite: the card stays away
        b.evaluate("s=>window.__invite.show('uid-stranger','g:'+s+':cafe')", SISI); b.wait_for_timeout(300)
        chk("an invite from someone who isn't a friend shows nothing", b.evaluate("()=>window.__invite.card()") is None)
        # Sisi invites him to her garden's café
        a.evaluate("()=>window.__scene('cafe')"); a.wait_for_timeout(1200)
        pl = a.evaluate("()=>window.__invite.place()")
        chk("in her café, the place is her garden's café", pl == "g:" + SISI + ":cafe", str(pl))
        a.evaluate("p=>window.__gardens.invite('uid-andre',p)", pl)
        got = wait_text_fn(b, lambda: (b.evaluate("()=>window.__invite.card()") or "") == "Sisi invites you to Café Puck.", 6000)
        chk("André: Sisi invites you to Café Puck.", got, str(b.evaluate("()=>window.__invite.card()")))
        if got:
            b.locator(".invcard .invgo").click(); b.wait_for_timeout(2500)
            chk("Go takes him to her café", b.evaluate("()=>window.__invite.place()") == pl, str(b.evaluate("()=>window.__invite.place()")))
    finally:
        c.close()


JOURNEYS += [
    ("D invite", invite, DESKTOP),
]


def friend_where(pw, chk, device):
    # Sisi (25 Dec 2026): "Ich will immer sehen wo der andere ist": another place = a sign under Friends and a sticker on the map, out of the picture = a sticker at the edge
    c = Ctx(pw, device); a = c.pg
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(2500)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre"); b.wait_for_timeout(2500)
        b.get_by_role("button", name="Boy").first.click(); b.locator("#nm").fill("André"); b.locator("#done").click(); b.wait_for_timeout(600)
        W = lambda: a.evaluate("()=>window.__where()")
        b.evaluate("s=>window.__invite.befriend(s)", SISI); a.evaluate("()=>window.__invite.befriend('uid-andre')")
        def far(word): a.bring_to_front(); return wait_text_fn(a, lambda: W()["far"] == [word], 6000)
        def go(js, *x): b.bring_to_front(); b.evaluate(js, *x); b.wait_for_timeout(1500)
        def walk(x, y):   # only walking is sent, a jump isn't
            b.evaluate("([x,y])=>window.__avAt(x,y)", [x, y]); b.keyboard.down("ArrowDown"); b.wait_for_timeout(900); b.keyboard.up("ArrowDown"); b.wait_for_timeout(500)
        def edge(d): a.bring_to_front(); return wait_text_fn(a, lambda: W()["edge"] == [d], 6000)
        chk("he is in his own garden: At home", far("At home"), str(W()))
        go("()=>window.__scene('cafe')"); chk("he goes to the café: Café", far("Café"), str(W()))
        c.press(a.locator("#mapBtn")); a.wait_for_timeout(500)
        chk("on the map his sticker stands at the café", a.locator(".wmf[data-k=cafe]").count() == 1)
        a.locator(".wml[data-k=cafe]").click()
        met = wait_text_fn(a, lambda: a.evaluate("()=>window.__invite.place()") == "g:uid-andre:cafe" and W()["far"] == [], 6000)
        chk("Café Puck on the map leads to the café he is in, no sign any more", met, str(W()))
        go("()=>window.__scene('forest')"); chk("he goes on to the forest: Forest", far("Forest"), str(W()))
        c.press(a.locator(".whc")); a.wait_for_timeout(1200)
        chk("a tap on the sign takes you there", a.evaluate("()=>window.__invite.place()") == "g:uid-andre:forest")
        b.bring_to_front(); walk(120, 110)
        chk("he walks up out of the picture: a sticker at the upper edge", edge("u"), str(W()))
        go("s=>window.__invite.go('g:'+s)", SISI); walk(90, 620)
        a.bring_to_front(); a.evaluate("s=>window.__invite.go('g:'+s)", SISI); a.wait_for_timeout(900); a.evaluate("()=>window.__area('garden')")
        chk("in your garden, further down: a sticker at the lower edge", edge("d"), str(W()))
        if a.locator(".whe").count(): c.press(a.locator(".whe"))
        chk("a tap on it and the view glides to him", wait_text_fn(a, lambda: W()["edge"] == [], 4000), str(W()))
        go("()=>window.__scene('forest')"); chk("he is in the forest: Forest", far("Forest"), str(W()))
        b.close(); chk("he leaves the game: nothing shows any more", wait_text_fn(a, lambda: W()["far"] == [] and W()["list"] == [], 12000), str(W()))
    finally:
        c.close()


JOURNEYS += [
    ("P friend where", friend_where, PHONE),
    ("D friend where", friend_where, DESKTOP),
]


def date(pw, chk, device):
    # Sisi (16 Dec 2026): dates between friends. Sisi asks André on a date; both sit at the café's table for two; after a
    # minute together hearts burst and each side adds date points to its own hearts row.
    c = Ctx(pw, device); a = c.pg
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(3000)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre"); b.wait_for_timeout(3500)
        b.evaluate("s=>window.__invite.befriend(s)", SISI)
        a.evaluate("()=>window.__invite.befriend('uid-andre')")
        clash = a.evaluate("()=>{const o=[];for(let h=0;h<24;h+=.5){window.__townAt(h);if(window.__cafeTaken().some(i=>i===7||i===8))o.push(h);}window.__townAt(17.75);return o;}")
        chk("no resident ever sits at the table for two, at any town hour", clash == [], str(clash))
        b.evaluate("()=>window.__townAt(17.75)")   # the hour Otto used to take one of the two chairs (24 Dec 2026)
        sent = a.evaluate("()=>window.__date.ask('uid-andre')")
        chk("Sisi asks André on a date", sent is True, str(sent))
        got = wait_text_fn(b, lambda: (b.evaluate("()=>window.__invite.card()") or "") == "Sisi asks you on a date at Café Puck.", 6000)
        chk("André: Sisi asks you on a date at Café Puck.", got, str(b.evaluate("()=>window.__invite.card()")))
        chk("his button says Yes!", b.locator(".invcard .invgo").inner_text().strip() == "Yes!")
        if got:
            b.locator(".invcard .invgo").click()
        both = wait_text_fn(a, lambda: a.evaluate("()=>window.__date.partner()") == "uid-andre", 15000)
        chk("both sit at the table for two", both, f"{a.evaluate('()=>window.__cafe().seat')} / {b.evaluate('()=>window.__cafe().seat')}")
        chk("in her garden's café", b.evaluate("()=>window.__invite.place()") == "g:" + SISI + ":cafe", str(b.evaluate("()=>window.__invite.place()")))
        a.wait_for_timeout(2500)
        chk("hearts rise over the table", a.evaluate("()=>window.__date.fx()") > 0)
        a.screenshot(path="/tmp/date-%s.png" % ("phone" if device is PHONE else "desk"))
        a.evaluate("()=>window.__date.skip(60)"); a.wait_for_timeout(1500)
        chk("after a minute the date is done", a.evaluate("()=>window.__date.done('uid-andre')") is True)
        chk("date points in her own hearts row", a.evaluate("()=>window.__hearts_t('uid-andre').mine") == 3, str(a.evaluate("()=>window.__hearts_t('uid-andre')")))
        a.wait_for_timeout(900)
    finally:
        c.close()


JOURNEYS += [
    ("D date", date, DESKTOP),
    ("P date", date, PHONE),
]


def seesaw_two(pw, chk, device):
    # Sisi (10 Dec 2026): flung off the seesaw, the flight and the head landing weren't in sync on the other screen.
    # Now every screen plays it from the start and end the flung player sends once.
    c = Ctx(pw, device); a = c.pg
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(3000)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre&g=" + SISI); b.wait_for_timeout(4500)
        seen = wait_text_fn(a, lambda: a.evaluate("()=>document.querySelector('#live').title").find("2 here") >= 0, 8000)
        chk("André is in Sisi's garden with her", seen, a.evaluate("()=>document.querySelector('#live').title"))
        b.evaluate("()=>window.__flingMe(160)")
        fly = wait_text_fn(a, lambda: a.evaluate("()=>window.__ghFl()") is not None, 3000)
        chk("on Sisi's screen André flies off right away", fly, str(a.evaluate("()=>window.__ghFl()")))
        a.wait_for_timeout(1400)
        f = a.evaluate("()=>window.__ghFl()") or {}
        chk("he lands on his head at the same spot as on his own screen", f.get("landed") is True and b.evaluate("()=>window.__fling()") == "head", f"{f} / {b.evaluate('()=>window.__fling()')}")
        a.wait_for_timeout(2200)
        chk("then he stands up again, on both screens", a.evaluate("()=>window.__ghFl()") is None and b.evaluate("()=>window.__fling()") is None)
    finally:
        c.close()


JOURNEYS += [
    ("D seesaw two", seesaw_two, DESKTOP),
]


def cave(pw, chk, device):
    """The Neanderthals in the forest (Sisi, 11 Dec 2026): a family by a fire on the meadow, the same for everyone by the clock."""
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__townAt(10)"); pg.evaluate("()=>window.__caveVisit()"); pg.wait_for_timeout(1500)
        fam = pg.evaluate("()=>window.__cave()")
        chk("three of them live in the forest", sorted(f["k"] for f in fam) == ["arn", "bela", "kiko"], str(fam))
        bad = [b for b in pg.evaluate("()=>window.__caveOpen()") if b[1:] not in ([100, 166], [140, 168], [120, 178])]   # the seats on the logs (sleeping spots are checked too)
        chk("their stops are on open ground, not in trees or the stream", bad == [], str(bad))
        # over a whole town day they cross each other's way: a tap on one always reaches that one, also behind another (27 Dec 2026)
        miss = pg.evaluate("()=>{const out=[];for(let h=5.1;h<20.9;h+=.01){window.__townAt(h);if(!window.__caveHits())out.push(+h.toFixed(2));}window.__townAt(10);return out;}")
        chk("where two overlap, a tap reaches the one you tapped", miss == [], str(miss[:10]))
        # each pose is drawn once into a little picture (29 Dec 2026, speed): it must look exactly like the pixels laid one by one
        d = pg.evaluate("()=>window.__caveSame()")
        chk("the figures from their cached poses are the same, pixel for pixel", d == 0, str(d))
        def said(k):
            c.point(*pg.evaluate(f"()=>window.__caveSpot('{k}')"))
            return wait_text_fn(pg, lambda: bool(pg.evaluate(f"()=>window.__caveSaid('{k}')")), 2000)
        chk("tap one: they say something", any(said(f["k"]) for f in fam))   # a resident or an elf may stand right in front of one of them
        # the hunt's catch goes to their fire (21 Dec 2026): tap one with meat in the bag, walk over, they take it and pay
        pg.evaluate("()=>window.__caveMeat(1,1)"); pg.evaluate("()=>window.__caveVisit(92,212)"); pg.wait_for_timeout(500)
        coins = pg.evaluate("()=>window.__veg_state().coins")
        c.point(*pg.evaluate("()=>window.__caveSpot('arn')"))
        chk("with a boar ham in the bag a tap on Arn: you walk over, he takes it and gives you 12 coins",
            wait_text_fn(pg, lambda: "coins" in (pg.evaluate("()=>window.__caveSaid('arn')") or ""), 9000)
            and pg.evaluate("()=>window.__forest_t().boar") == 0 and pg.evaluate("()=>window.__veg_state().coins") == coins + 12,
            str(pg.evaluate("()=>[window.__caveSaid('arn'),window.__forest_t().boar,window.__veg_state().coins]")) + " " + str(coins))
        chk("the ham turns on a spit over their fire", pg.evaluate("()=>window.__caveRoast()") == "boar")
        chk("the rabbit leg stays in the bag for next time", pg.evaluate("()=>window.__forest_t().rabbit") == 1)
        pg.evaluate("()=>window.__townAt(23)"); pg.wait_for_timeout(300)
        chk("at night all three sleep by the fire", all(f["act"] == "sleep" for f in pg.evaluate("()=>window.__cave()")))
        pg.evaluate("()=>window.__caveVisit(92,212)"); pg.wait_for_timeout(300)
        c.point(*pg.evaluate("()=>window.__caveSpot('bela')")); pg.wait_for_timeout(1500)
        chk("asleep they take nothing: the rabbit leg stays", pg.evaluate("()=>window.__forest_t().rabbit") == 1 and "asleep" in (pg.evaluate("()=>window.__caveSaid('bela')") or ""))
    finally:
        c.close()


JOURNEYS += [("D cave", cave, DESKTOP), ("P cave", cave, PHONE)]


def berry_gift(pw, chk, device):
    """Berries for the neighbours (22 Dec 2026): in the forest, tap a resident with berries in the bag: you walk over and hand
    them a handful, once a day each; Pia picks for Marta, so Marta thanks you in the cafe."""
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__townAt(10.2)")
        pia = [r for r in pg.evaluate("()=>window.__townAt(10.2)") if r["k"] == "pia"][0]
        chk("at ten Pia picks berries in the forest", pia["place"] == "forest", str(pia))
        pg.evaluate("()=>window.__forestBerries(5)")
        pg.evaluate(f"()=>window.__caveVisit({pia['x'] + 50},{pia['y'] + 20})"); pg.wait_for_timeout(1200)
        def tap_pia():
            for _ in range(3):   # she walks from bush to bush: read her spot right before the tap
                p = pg.evaluate("()=>window.__townSpot('pia')")
                c.point(*p)
                if wait_text_fn(pg, lambda: "pia" in pg.evaluate("()=>window.__townSays()"), 3500): return True
            return False
        tapped = tap_pia()
        said = lambda: pg.evaluate("()=>window.__townSays().pia||''")
        chk("with berries in the bag a tap on Pia: you walk over and she takes a handful for Marta",
            tapped and wait_text_fn(pg, lambda: "best" in said(), 6000) and pg.evaluate("()=>window.__forest_t().berries") == 2,
            str([said(), pg.evaluate("()=>window.__forest_t().berries")]))
        chk("she remembers it", (pg.evaluate("()=>window.__townGifts()").get("pia") or {}).get("i") == "berries")
        pg.wait_for_timeout(6000)
        tap_pia(); pg.wait_for_timeout(800)
        chk("once a day: the second tap is only a chat, the berries stay", pg.evaluate("()=>window.__forest_t().berries") == 2 and "best" not in said(), said())
        # Marta in the cafe
        pg.evaluate("()=>window.__townAt(16)"); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2500)
        c.point(*pg.evaluate("()=>window.__townSpot('marta')"))
        chk("in the cafe Marta knows: Pia brought her your berries", wait_text_fn(pg, lambda: "berries" in pg.evaluate("()=>window.__townSays().marta||''"), 3000),
            str(pg.evaluate("()=>window.__townSays()")))
    finally:
        c.close()


JOURNEYS += [("D berry gift", berry_gift, DESKTOP), ("P berry gift", berry_gift, PHONE)]


def elves(pw, chk, device):
    """Forest elves (Sisi, 11 Dec 2026): sometimes out, shy when you come near, a wave and once a day three coins."""
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__caveVisit()")
        chk("not always: in some town hours there are none", pg.evaluate("()=>window.__elvesOut(false)") and pg.evaluate("()=>window.__elves().length") == 0)
        chk("in others two or three are out", pg.evaluate("()=>window.__elvesOut(true)") and 2 <= pg.evaluate("()=>window.__elves().length") <= 3)
        e = pg.evaluate("()=>window.__elves()")[0]
        pg.evaluate(f"()=>window.__caveVisit({e['x'] - 50},{e['y'] + 20})"); pg.wait_for_timeout(600)
        coins = int(pg.locator("#coinN").inner_text() or 0)
        said = False
        for _ in range(3):   # elves drift: read the spot right before each tap (12 Dec: a single tap missed twice under load)
            sp = pg.evaluate(f"()=>window.__elfSpot('{e['k']}')")
            if not sp: break
            c.point(*sp)
            said = wait_text_fn(pg, lambda: bool(pg.evaluate("()=>window.__elfSaid()")), 1500)
            if said: break
        chk("tap one from a distance: it does something", said)
        chk("the first time today it leaves three coins", wait_text_fn(pg, lambda: int(pg.locator("#coinN").inner_text() or 0) == coins + 3, 3000), pg.evaluate("()=>window.__elfSaid()"))
        k = e["k"]; ex = pg.evaluate(f"()=>window.__elves().find(q=>q.k==='{k}')")
        if ex:
            pg.evaluate(f"()=>window.__caveVisit({ex['x']},{ex['y'] + 6})"); pg.wait_for_timeout(500)
            chk("come close and it vanishes", not any(q["k"] == k for q in pg.evaluate("()=>window.__elves()")))
    finally:
        c.close()


JOURNEYS += [("D elves", elves, DESKTOP), ("P elves", elves, PHONE)]


def pool_ice(pw, chk, device):
    """The pool freezes in winter while it is freezing outside (Sisi, 15 Dec 2026: not when it's mild): walk on, glide."""
    res = {}
    for season, temp in (("none", -3), ("winter", 4.2), ("winter", -3)):
        c = Ctx(pw, device, season=season, temp=temp); pg = c.pg
        pg.add_init_script("localStorage.setItem('garden-hour','14')")   # by day: the night tint changes the colours measured here
        P = lambda: pg.evaluate("()=>window.__pool()")
        try:
            c.enter(); pg.wait_for_timeout(800)
            pg.evaluate("()=>window.__poolPut(140,372)"); pg.wait_for_timeout(700)
            if temp > 0 or season == "none":
                # summer details only outside December (17 Dec 2026): the pink swim ring, the lily blossoms on the pond
                x0, y0, x1, y1 = P()["box"]; sx0, sy0 = pg.evaluate(f"()=>window.__garden({x0},{y0})"); sx1, sy1 = pg.evaluate(f"()=>window.__garden({x1},{y1})")
                ring = color_share(pg, dict(x=int(sx0), y=int(sy0), width=int(sx1 - sx0), height=int(sy1 - sy0)), [(232, 80, 108)])
                pg.evaluate("()=>window.__poolPut(24,566)"); pg.wait_for_timeout(700)   # beside the pond, the view centred on it
                px, py, rx, ry = P()["pond"]; qx0, qy0 = pg.evaluate(f"()=>window.__garden({px - rx},{py - ry})"); qx1, qy1 = pg.evaluate(f"()=>window.__garden({px + rx},{py + ry})")
                W, H = pg.evaluate("()=>[innerWidth,innerHeight]")
                pc = dict(x=max(0, int(qx0)), y=max(0, int(qy0)), width=int(min(W, qx1) - max(0, qx0)), height=int(min(H, qy1) - max(0, qy0)))
                lily = color_share(pg, pc, [(244, 167, 196), (244, 167, 185)], tol=12) if pc["width"] > 10 and pc["height"] > 10 else -1
                res[season] = (ring, lily)
                pg.evaluate("()=>window.__poolPut(140,372)"); pg.wait_for_timeout(500)
            c.point(*pg.evaluate("()=>window.__garden(190,358)"))   # above the duck: a tap on it opens Duck Dive
            F = lambda: pg.evaluate("()=>window.__fountain()")
            if season == "winter" and temp > 0:
                chk("the rest of the year the pool has its pink swim ring and lilies bloom on the pond", res["none"][0] > 0.002 and res["none"][1] > 0, str(res))
                chk("a mild December day: open water but no swim ring, and no lily blossoms", res["winter"][0] < 0.0005 and res["winter"][1] == 0, str(res))
                chk("a mild winter day: the pool is open water", not P()["frozen"], str(P()))
                chk("and the fountain splashes", not F()["frozen"], str(F()))
                continue
            if season == "none":
                chk("the rest of the year a tap into the pool jumps in and you swim", wait_text_fn(pg, lambda: P()["swim"], 6000), str(P()))
                chk("the rest of the year the fountain splashes", not F()["frozen"] and F()["spray"] > 0, str(F()))
                continue
            chk("in December the fountain is frozen too: no jet, no spray", F()["frozen"] and F()["spray"] == 0, str(F()))
            chk("in December the pool is frozen", P()["frozen"])
            ok = wait_text_fn(pg, lambda: P()["ice"] and not P()["mv"], 6000)
            chk("a tap on the ice walks you onto it, no jump, no swimming", ok and not P()["swim"] and not P()["jump"], str(P()))
            def glide(x, y):
                pg.evaluate(f"()=>window.__poolPut({x},{y})"); pg.wait_for_timeout(400)
                pg.keyboard.down("ArrowRight"); pg.wait_for_timeout(450); pg.keyboard.up("ArrowRight")
                x0 = P()["x"]; pg.wait_for_timeout(900); return P()["x"] - x0
            res["grass"] = glide(60, 372); res["ice"] = glide(158, 374)
            chk("on the ice you glide on after letting go, much further than on the grass", res["ice"] > max(6, res["grass"] * 2.5), str(res))
        finally:
            c.close()


JOURNEYS += [("D pool ice", pool_ice, DESKTOP), ("P pool ice", pool_ice, PHONE)]

# --- the garden level (13 Dec 2026): harvests give experience; each level opens one new seed
def garden_level(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    me = uid("lv")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Lev")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); pg.evaluate("()=>window.__firstSet&&window.__firstSet(9)"); c.home(); pg.wait_for_timeout(2000)
        L = lambda: pg.evaluate("()=>window.__vgLevel()")
        chk("a new garden starts at level 1", L()["l"] == 1, str(L()))
        pg.evaluate("()=>window.__avAt(120,860)"); pg.wait_for_timeout(600)   # by the farm's first bed
        sx, sy = pg.evaluate("()=>window.__vegSpot(0)"); c.point(sx, sy)
        chk("the seed tray opens, no level bar in it (Sisi, 26 Dec 2026)", wait_seen(pg, pg.locator("#vegL.vgtray"), 6000) and pg.locator("#vegL .vglv").count() == 0)
        chk("peas are locked until level 2", pg.locator("#vegL button[data-k=pea]").count() == 0 and pg.locator("#vegL .locked[data-k=pea]").count() == 1)
        pg.evaluate("()=>document.getElementById('vegM').classList.remove('show')")
        pg.evaluate("()=>{window.__vgLuck='';window.__vegPut(0,'carrot',4e8);window.__vgXP(25)}"); pg.wait_for_timeout(400)
        sx, sy = pg.evaluate("()=>window.__vegSpot(0)"); c.point(sx, sy)
        chk("a harvest lifts the garden to level 2", wait_text_fn(pg, lambda: L()["l"] == 2, 8000), str(L()))
        chk("it says which seed is new", wait_text_fn(pg, lambda: "Level 2! Peas" in pg.evaluate("()=>[...document.querySelectorAll('.ptag')].map(e=>e.classList.contains('vgsay')||!e.hidden?e.textContent:'').join('|')"), 6000))
        sx, sy = pg.evaluate("()=>window.__vegSpot(0)"); c.point(sx, sy)
        chk("now peas are on the seed card", wait_text_fn(pg, lambda: pg.locator("#vegL [data-k=pea]").count() == 1 and pg.locator("#vegL .locked[data-k=pea]").count() == 0, 6000))
    finally:
        c.close()

JOURNEYS += [
    ("D garden level", garden_level, DESKTOP),
    ("P garden level", garden_level, PHONE),
]


# --- garden days (Sisi, 28 Dec 2026): a petal for every day you come, a small paper once a day, nothing lost after a break
def garden_days(pw, chk, device):
    c = Ctx(pw, device, frozen_clock=True); pg = c.pg
    me = uid("dy"); D = lambda: pg.evaluate("()=>window.__days()")
    def day(k):
        pg.clock.set_fixed_time(c.t0 + datetime.timedelta(days=k)); pg.goto(BASE + "?u=" + me)
        pg.wait_for_function("()=>window.__days&&window.__days().n", timeout=10000)
        return wait_text_fn(pg, lambda: D()["open"], 6000)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Dia")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(2500)
        chk("day one: counted, the flower stands on top", D()["n"] == 1 and seen(pg.locator("#dyB")), str(D()))
        chk("the first round goes first: no paper by itself", not D()["open"])
        pg.evaluate("()=>window.__firstSet(9)"); pg.wait_for_timeout(1200)
        c.press(pg.locator("#dyB")); chk("a tap on the flower shows the paper", D()["open"] and "first garden day" in D()["text"], str(D()))
        c.press(pg.locator("#dyB")); chk("a second tap puts it away", not D()["open"])
        up = day(1); chk("the next day: two in a row, the paper comes by itself", up and D()["n"] == 2 and "2 garden days in a row" in D()["text"], str(D()))
        b = pg.locator("#dyP").bounding_box(); w = pg.viewport_size["width"]
        chk("the paper is whole on the screen", b["x"] >= 0 and b["x"] + b["width"] <= w, str(b))
        pg.goto(BASE + "?u=" + me); pg.wait_for_function("()=>window.__days&&window.__days().n", timeout=10000); pg.wait_for_timeout(3500)
        chk("the same day again: counted once, no second paper", D()["n"] == 2 and D()["t"] == 2 and not D()["open"], str(D()))
        up = day(4); chk("after a break: a new row, all days remembered", up and D()["n"] == 1 and D()["t"] == 3 and "Welcome back" in D()["text"] and "3 days" in D()["text"], str(D()))
        pg.evaluate("()=>window.__scene('forest')"); pg.wait_for_timeout(1500)
        chk("the paper opens in the forest too", (c.press(pg.locator("#dyB")), pg.wait_for_timeout(1000), D()["open"])[2] or (c.press(pg.locator("#dyB")), D()["open"])[1])
        # the turn of the year (30 Dec 2026): its own line on 31 Dec, and at midnight the new year's paper comes while you stay in the garden
        pg.clock.set_fixed_time(datetime.datetime(2027, 12, 31, 23, 59, 0)); pg.goto(BASE + "?u=" + me)
        pg.wait_for_function("()=>window.__days&&window.__days().n", timeout=10000)
        up = wait_text_fn(pg, lambda: D()["open"], 6000)
        chk("on New Year's Eve the day's paper has its own line", up and "Last day of the year" in D()["text"] and D()["n"] == 1, str(D()))
        c.press(pg.locator("#dyB")); pg.wait_for_timeout(500)
        pg.clock.set_fixed_time(datetime.datetime(2028, 1, 1, 0, 0, 30))
        up = wait_text_fn(pg, lambda: D()["open"], 8000)
        chk("at midnight, still in the garden: two in a row and a happy new year", up and D()["n"] == 2 and "Happy New Year" in D()["text"] and "2 garden days in a row" in D()["text"], str(D()))
        pg.clock.set_fixed_time(datetime.datetime(2028, 1, 2, 10, 0, 0)); pg.goto(BASE + "?u=" + me)
        pg.wait_for_function("()=>window.__days&&window.__days().n", timeout=10000); up = wait_text_fn(pg, lambda: D()["open"], 6000)
        chk("the day after, the usual lines again", up and D()["n"] == 3 and "Happy New Year" not in D()["text"] and "Last day" not in D()["text"], str(D()))
    finally:
        c.close()

# --- level rewards (Sisi, 14 Dec 2026): every level gives something, listed in the level card; tap yourself to wave or dance
def level_rewards(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    me = uid("lr")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Rea")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1500)
        V = lambda: pg.evaluate("()=>window.__lv()")
        chk("level 1: no pet, no sun hat, no chili", V()["pets"] == [] and not V()["hat"] and not V()["chili"], str(V()))
        pg.evaluate("()=>{window.__vgXP(1600);document.querySelectorAll('.frtip').forEach(m=>m.hidden=true)}"); pg.wait_for_timeout(600)
        chk("level 5: the hedgehog follows you", V()["mine"] == 5 and "mehedge" in V()["pets"] and "mebunny" not in V()["pets"], str(V()))
        c.press(pg.locator("#lvl"))
        chk("the level card lists fourteen levels", wait_text_fn(pg, lambda: pg.locator(".lvlist .lvrow").count() == 14, 4000))
        c.press(pg.locator(".lvrow.me .lvcell").first); chk("a tap on a sticker shows its name", pg.locator(".lvcell.on b").count() == 1 and pg.locator(".lvcell.on b").inner_text().strip() != "")
        chk("reached rewards in colour, later ones grey", pg.locator(".lvrow.got [data-k=hedge]").count() == 1 and pg.locator(".lvrow:not(.got) [data-k=bunny]").count() == 1)
        pg.evaluate("()=>document.getElementById('vegM').classList.remove('show')")
        pg.evaluate("()=>window.__avAt(170,560)"); pg.wait_for_timeout(600)
        x, y = pg.evaluate("()=>window.__lvMe()"); c.point(x, y)
        pg.wait_for_timeout(500)
        chk("tapping yourself shows no Wave or Dance (Sisi: ganz raus)", pg.get_by_role("button", name="Wave").count() == 0 and pg.get_by_role("button", name="Dance").count() == 0)
        pg.evaluate("()=>window.__vgXP(13000)"); pg.wait_for_timeout(600)
        # put the hedgehog down, and take it along again (Sisi, 28 Dec 2026)
        Q = lambda: pg.evaluate("()=>window.__lvPet('hedge')")
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__alpAt(200,200);window.__avAt(60,300)}"); pg.wait_for_timeout(1500)
        c.point(*Q()["at"]); chk("a tap puts the hedgehog down", wait_text_fn(pg, lambda: Q()["sat"], 2000), str(Q())); q0 = Q()
        pg.evaluate("()=>window.__avAt(150,320)"); pg.wait_for_timeout(1200)
        chk("it stays there when you go", Q()["sat"] and (Q()["x"], Q()["y"]) == (q0["x"], q0["y"]) and "mehedge" not in V()["pets"] and "mebunny" in V()["pets"], str((q0, Q(), V()["pets"])))
        k = pg.evaluate("()=>{const c=document.getElementById('c');return c.getBoundingClientRect().width/(c.width/2)}")
        x, y = Q()["at"]; pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600); pg.mouse.move(x + 25 * k, y, steps=6); pg.mouse.up(); pg.wait_for_timeout(400)
        chk("held and dragged, it stays where you let go", Q()["sat"] and abs(Q()["x"] - q0["x"] - 25) < 6, str((q0, Q())))
        pg.reload(); pg.wait_for_timeout(3500); chk("still there after a reload", wait_text_fn(pg, lambda: (Q() or {}).get("sat"), 5000), str(Q()))
        pg.evaluate("()=>{window.__alpAt(200,200);window.__avAt(150,320)}"); pg.wait_for_timeout(1200)
        c.point(*Q()["at"]); chk("a tap on it: it comes along again", wait_text_fn(pg, lambda: not Q()["sat"] and abs(Q()["x"] - 150) < 30, 5000), str(Q()))
        tag = pg.evaluate("()=>{window.__tagFor({id:'q-1',name:'Mia',x:100,y:100,lv:7});const e=document.querySelector('[data-p=\"q-1\"]');return [e.textContent,getComputedStyle(e,'::before').content];}")
        chk("no level over other players, only the name", tag[0] == "Mia" and tag[1] in ("none", "normal"), str(tag))
        chk("level 10: bunny too, sun hat in the wardrobe, chili seeds", "mebunny" in V()["pets"] and V()["hat"] and V()["chili"], str(V()))
        paid = pg.evaluate("()=>{window.__vgXP(16790);return [window.__vgGain(20),window.__vgGain(20),window.__vgGain(17500)];}")
        chk("level 11 pays 200 coins once, level 13 pays 300", paid == [200, 0, 300], str(paid))
    finally:
        c.close()

# --- paths (Sisi, 16 Dec 2026; 19 Dec: by holding a path, not "+ Add"): lay, lift and move the sand paths yourself
def paths(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    me = uid("pt")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Pat")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        P = lambda js: pg.evaluate("()=>window.__paths." + js)
        chk("the garden starts with its usual paths", P("has(120,450)") and P("has(120,650)") and not P("saved()"))
        pg.evaluate("()=>{document.querySelectorAll('.frtip').forEach(m=>m.hidden=true);window.__avAt(120,470)}"); pg.wait_for_timeout(500)
        chk("+ Add has no Paths any more (Sisi, 19 Dec 2026)", (c.press(pg.locator("#bAdd")) or True) and pg.locator("#aPath").count() == 0 and pg.locator("#aTodo").count() == 0)
        pg.keyboard.press("Escape"); pg.evaluate("()=>document.getElementById('addM').classList.remove('show')"); pg.wait_for_timeout(200)
        hx, hy = pg.evaluate("()=>window.__garden(120,450)"); pg.mouse.move(hx, hy); pg.mouse.down(); pg.wait_for_timeout(750); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("holding a path opens Undo and Done, nothing to switch", P("on()") and seen(pg.locator("#pthBar [aria-label=Undo]")) and pg.locator("#pthBar [aria-label=Erase]").count() == 0)
        n0 = P("n()")
        x, y = pg.evaluate("()=>window.__garden(60,470)"); c.point(x, y); pg.wait_for_timeout(400)
        chk("a tap on grass lays a piece of path, and it is saved", P("has(60,470)") and P("saved()") and P("n()") > n0, str(P("n()")))
        x, y = pg.evaluate("()=>window.__garden(120,450)"); c.point(x, y); pg.wait_for_timeout(400)
        chk("a tap on the path rubs that piece out", not P("has(120,450)"))
        c.press(pg.locator("#pthBar [aria-label=Undo]")); pg.wait_for_timeout(300)
        chk("Undo brings it back", P("has(120,450)") and P("has(60,470)"))
        x0, y0 = pg.evaluate("()=>window.__garden(20,505)"); x1, y1 = pg.evaluate("()=>window.__garden(70,505)")
        pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x1, y1, steps=8); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("a drag over grass draws a stretch of path", P("has(22,505)") and P("has(45,505)") and P("has(66,505)"))
        x, y = pg.evaluate("()=>window.__garden(120,450)"); c.point(x, y); pg.wait_for_timeout(400)
        c.press(pg.locator("#pthBar [aria-label=Done]")); pg.wait_for_timeout(200)
        chk("Done closes it", not P("on()") and not seen(pg.locator("#pthBar")))
        x, y = pg.evaluate("()=>window.__garden(120,425)"); pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(800); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("holding a path in the garden opens path mode", P("on()"))
        c.press(pg.locator("#pthBar [aria-label=Done]")); pg.wait_for_timeout(200)
        pg.reload(); pg.wait_for_timeout(2500); c.home(); pg.wait_for_timeout(800)
        chk("after a reload your paths are still there", P("has(60,470)") and not P("has(120,450)"))
    finally:
        c.close()

JOURNEYS += [("D paths", paths, DESKTOP), ("P paths", paths, PHONE)]


# --- the shovel (Sisi, 25 Dec 2026): buy it, reshape the ground (path, flowers, water, wood, grass), undo, reload
def shovel(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    me = uid("sh")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Dig")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__vgCoins(150)}")
        P = lambda js: pg.evaluate("()=>window.__paths." + js)
        at = lambda x, y: pg.evaluate("([x,y])=>window.__garden(x,y)", [x, y])
        def draw(a, b, k):
            c.press(pg.locator("#pthPal [aria-label=%s]" % k)); (x0, y0), (x1, y1) = at(*a), at(*b)
            pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.move(x1, y1, steps=8); pg.mouse.up(); pg.wait_for_timeout(250)
        c.press(pg.locator("[aria-label=Shop]")); pg.wait_for_timeout(500); pg.evaluate("()=>window.__catGo('shov')"); pg.wait_for_timeout(700)
        c.press(pg.locator("[aria-label='Buy Shovel for 150 coins']")); pg.wait_for_timeout(400); c.press(c.btn("Buy")); pg.wait_for_timeout(2500)
        c.point(*P("shovel()")); pg.wait_for_timeout(500)
        chk("a tap on the shovel opens the five grounds, Move, Undo and Done, and nothing draws yet (Move)", P("dig()") == "m" and all(seen(pg.locator("#pthPal [aria-label=%s]" % k)) for k in ("Path", "Flowers", "Water", "Wood", "Grass", "Move")) and seen(pg.locator("#pthBar [aria-label=Done]")))
        n0 = P("gr()"); c.press(pg.locator("#pthPal [aria-label=Water]")); (x0, y0) = at(60, 240)
        pg.mouse.move(x0, y0); pg.mouse.down(); pg.mouse.up(); pg.mouse.down(); pg.mouse.move(x0 + 9, y0, steps=3); pg.mouse.up(); pg.wait_for_timeout(200)
        chk("a tap or a small slip draws nothing", P("gr()") == n0)
        draw((40, 246), (90, 246), "Water"); chk("a drag draws water in whole tiles of 3 x 3 cells", P("at(45,245)") == 2 and P("at(85,245)") == 2 and all(P("at(%d,%d)" % (x, y)) == 2 for x in (39, 105) for y in (237, 249)), str(P("gr()")))
        draw((66, 238), (66, 254), "Wood"); chk("boards go over the water, one thing per cell", P("at(66,245)") == 3 and P("at(45,245)") == 2)
        draw((40, 262), (80, 262), "Flowers"); chk("flowers", P("at(60,262)") == 1)
        draw((66, 262), (66, 280), "Path"); chk("a path replaces the flowers under it", P("at(66,262)") == 0 and P("has(66,262)"))
        c.press(pg.locator("#pthBar [aria-label=Undo]")); pg.wait_for_timeout(250); chk("Undo brings the flowers back", P("at(66,262)") == 1 and not P("has(66,262)"))
        draw((40, 246), (52, 246), "Grass"); chk("Grass takes it away again", P("at(45,245)") == 0 and P("at(85,245)") == 2)
        # a ring of water that nearly closes fills up by itself, you dig it scoop by scoop, ducks come; Undo takes the filling first
        c.press(pg.locator("#pthPal [aria-label=Water]")); ring = [at(62 + 34 * math.cos(a * .23 - 1.57), 316 + 20 * math.sin(a * .23 - 1.57)) for a in range(26)]
        pg.mouse.move(*ring[0]); pg.mouse.down()
        for q in ring: pg.mouse.move(*q)
        pg.mouse.up(); left = pg.evaluate("()=>window.__dig().left")
        chk("a ring of water fills up, dug scoop by scoop", P("at(62,316)") == 2 and left > 5, str(left))
        pg.wait_for_function("()=>window.__dig().left===0", timeout=15000)
        chk("ducks and lily pads on the pond", pg.evaluate("()=>window.__dig().duck&&window.__dig().lily>0"))
        c.press(pg.locator("#pthBar [aria-label=Undo]")); pg.wait_for_timeout(200); chk("Undo empties the ring first", P("at(62,316)") == 0 and P("at(62,296)") == 2)
        c.press(pg.locator("#pthBar [aria-label=Undo]")); pg.wait_for_timeout(200); chk("then takes the ring away", P("at(62,296)") == 0)
        n = P("gr()"); c.press(pg.locator("#pthPal [aria-label=Move]")); y0 = at(120, 240)[1]
        pg.mouse.move(*at(150, 260)); pg.mouse.down(); x, y = at(150, 260); pg.mouse.move(x, y - 160, steps=6); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("Move moves the view and draws nothing", at(120, 240)[1] < y0 - 60 and P("gr()") == n, str((y0, at(120, 240)[1])))
        if c.mobile:
            c.press(pg.locator("#pthPal [aria-label=Water]")); cdp = pg.context.new_cdp_session(pg); y0 = at(120, 300)[1]
            two = lambda t, d, n=2: cdp.send("Input.dispatchTouchEvent", {"type": t, "touchPoints": [{"x": 150 + 70 * i, "y": 500 + d, "id": i} for i in range(n)]})
            two("touchStart", 0, 1); two("touchMove", 9, 1); two("touchStart", 9)
            for d in range(20, 130, 15): two("touchMove", d)
            two("touchEnd", 0, 0); pg.wait_for_timeout(300)
            chk("two fingers move the view and draw nothing", at(120, 300)[1] > y0 + 50 and P("gr()") == n, str((y0, at(120, 300)[1], n, P("gr()"))))
            one = lambda t, x, y: cdp.send("Input.dispatchTouchEvent", {"type": t, "touchPoints": [] if t == "touchEnd" else [{"x": x, "y": y, "id": 9}]})
            y1 = at(120, 300)[1]; one("touchStart", 200, 560)
            for d in range(12, 100, 12): one("touchMove", 200, 560 - d)
            one("touchEnd", 0, 0); pg.wait_for_timeout(300)
            chk("a swipe moves the view and draws nothing, with a ground picked", at(120, 300)[1] < y1 - 40 and P("gr()") == n, str((y1, at(120, 300)[1])))
            one("touchStart", 200, 420); pg.wait_for_timeout(450)
            for d in range(8, 70, 8): one("touchMove", 200 + d, 420)
            one("touchEnd", 0, 0); pg.wait_for_timeout(300)
            chk("a finger that rests first draws", P("gr()") > n)
            c.press(pg.locator("#pthBar [aria-label=Undo]")); pg.wait_for_timeout(200)
        c.press(pg.locator("#pthBar [aria-label=Done]")); pg.wait_for_timeout(300)
        chk("Done brings the usual bars back", not P("on()") and not seen(pg.locator("#pthPal")) and seen(pg.locator("#barB")))
        pg.wait_for_timeout(800); pg.reload(); pg.wait_for_timeout(2500); c.home(); pg.wait_for_timeout(800)
        chk("after a reload the ground is still yours, the usual paths too", P("at(66,245)") == 3 and P("at(60,262)") == 1 and P("gr()") == n and P("has(120,450)"))
    finally:
        c.close()

JOURNEYS += [("D shovel", shovel, DESKTOP), ("P shovel", shovel, PHONE)]

JOURNEYS += [
    ("D garden days", garden_days, DESKTOP),
    ("P garden days", garden_days, PHONE),
    ("D level rewards", level_rewards, DESKTOP),
    ("P level rewards", level_rewards, PHONE),
]


def move_things(pw, chk, device):
    """Sisi, 13 Dec 2026: what you bought can be moved or put away. André, 27 Dec 2026: on purpose only, in the gardener mode (+ Add -> Gardener) or held."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("mv")
    st = lambda: pg.evaluate("()=>window.__arr.state()"); spots = lambda: pg.evaluate("()=>window.__arr.spots('flam')")
    at = lambda p, dx=0, dy=0: pg.evaluate("([x,y])=>window.__garden(x,y-8)", [p[0] + dx, p[1] + dy])
    fire = lambda n, p: pg.evaluate("([n,x,y])=>document.getElementById('c').dispatchEvent(new PointerEvent(n,{pointerId:7,pointerType:'touch',isPrimary:true,button:0,clientX:x,clientY:y,bubbles:true}))", [n, *p])
    near = lambda p, q: abs(p[0] - q[0]) <= 2 and abs(p[1] - q[1]) <= 2
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mo")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__decoOwn('flam',1);window.__decoOwn('lant',1)}")
        s0 = spots()[0]
        pg.evaluate("()=>window.__avAt(%d,%d)" % (s0[0], s0[1] - 30)); pg.wait_for_timeout(900)
        c.point(*at(s0)); pg.wait_for_timeout(400)
        chk("an ordinary tap picks nothing up", st() is None and pg.evaluate("()=>window.__arr.drag()") is None and spots()[0] == s0)
        c.point(*at(s0, -60, -60)); pg.wait_for_timeout(2000)   # it stands at the pond: the tap meant the pond behind it, so stop fishing
        fire("pointerdown", at(s0)); fire("pointermove", at(s0, 14, 10)); fire("pointerup", at(s0, 14, 10)); pg.wait_for_timeout(300)
        chk("a quick swipe over it moves nothing", spots()[0] == s0, str(spots()))
        pg.wait_for_function("()=>!window.__scrollFling||!window.__scrollFling()", timeout=8000); pg.wait_for_timeout(300)   # the glide has run out
        fire("pointerdown", at(s0)); pg.wait_for_timeout(550); fire("pointermove", at(s0, 20, 10)); fire("pointermove", at(s0, 30, 20))
        chk("held first, it comes along and the store box shows", (pg.evaluate("()=>window.__arr.drag()") or {}).get("on") and wait_seen(pg, pg.locator("#binBox"), 1000))
        fire("pointerup", at(s0, 30, 20)); pg.wait_for_timeout(300); s1 = spots()[0]
        chk("and lands where you let go", near(s1, [s0[0] + 30, s0[1] + 20]), "%s -> %s" % (s0, s1))
        pg.evaluate("()=>window.__avAt(120,650)"); pg.wait_for_timeout(2500)   # the pond in the middle of the picture, nothing under Done
        c.press(pg.locator("#bAdd")); pg.wait_for_timeout(300); c.press(c.btn("Gardener")); pg.wait_for_timeout(300)
        chk("+ Add opens the gardener mode, the bars step aside", st() is not None and seen(c.btn("Done")) and not pg.locator("#barB").is_visible())
        c.point(*at(s1)); pg.wait_for_timeout(300)
        chk("a tap picks the flamingo", ((st().get("sel") or {}).get("h") or {}).get("id") == "flam" and seen(c.btn("Store")), str(st()))
        fire("pointerdown", at(s1)); fire("pointermove", at(s1, -10, -8)); fire("pointermove", at(s1, -24, -14)); fire("pointerup", at(s1, -24, -14)); pg.wait_for_timeout(400); s2 = spots()[0]
        chk("a drag moves it at once, no holding", near(s2, [s1[0] - 24, s1[1] - 14]), "%s -> %s" % (s1, s2))
        pg.wait_for_timeout(1200)
        chk("the spot is saved with the garden", pg.evaluate("()=>JSON.parse(localStorage.getItem(Object.keys(localStorage).find(k=>k.startsWith('garden-coins-')))).pl.flam[0]") == s2)
        c.press(c.btn("Undo")); pg.wait_for_timeout(200); chk("Undo takes the move back", spots()[0] == s1, str(spots()))
        c.point(*at(s1)); pg.wait_for_timeout(200); c.press(c.btn("Store"))
        chk("Store puts it away, its sticker flies to the paper", spots() == [] and wait_seen(pg, pg.locator(".stFly"), 600))
        back = c.btn("Put back Flamingo"); chk("there it lies", wait_seen(pg, back, 1500))
        c.press(back); pg.wait_for_timeout(900)
        chk("a tap on it takes it out again, picked", len(spots()) == 1 and ((st().get("sel") or {}).get("h") or {}).get("id") == "flam", str(st()))
        here = spots()[0]; x, y = at(here); pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(550); pg.mouse.move(x + 20, y + 20, steps=4)
        bx, by = pg.evaluate("()=>{const r=document.getElementById('binBox').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}")
        pg.mouse.move(bx, by, steps=6); pg.wait_for_timeout(100)
        chk("over the box it opens", pg.evaluate("()=>document.getElementById('binBox').classList.contains('hot')"))
        pg.mouse.up(); pg.wait_for_timeout(1200)
        chk("dropped in the box, it is put away and the box goes", spots() == [] and pg.evaluate("()=>window.__arr.off().flam") == 1 and not pg.locator("#binBox").is_visible())
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(300); p = pg.evaluate("()=>window.__vb.screen(0)"); y0 = pg.evaluate("()=>window.__cam().camY")
        fire("pointerdown", p); fire("pointermove", [p[0], p[1] + 30]); fire("pointermove", [p[0], p[1] + 90]); fire("pointerup", [p[0], p[1] + 90]); pg.wait_for_timeout(200)
        chk("a swipe over a bed still looks around", pg.evaluate("()=>window.__vb.at(0)") == [0, 0] and pg.evaluate("()=>window.__cam().camY") < y0 - 10)
        c.press(c.btn("Done")); pg.wait_for_timeout(200); chk("Done ends it", st() is None and pg.locator("#barB").is_visible())
        c.press(pg.locator("#bAdd")); pg.wait_for_timeout(400); c.press(c.btn("Put back Flamingo")); pg.wait_for_timeout(1200)
        chk("a stored thing from + Add comes out with the gardener mode open", len(spots()) == 1 and st() is not None)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200); chk("Escape ends it too", st() is None)
    finally:
        c.close()


SHOT = os.environ.get('ROOM_SHOT')
def cottage_drag(pw, chk, device):
    """Sisi, 27 Dec 2026: the little world ("Kleine Welt") with decorating by choosing (03-room.js): whole looks, a tap on a
    piece, wall or floor shows it in the tray, a plus on every free spot; and dragging, with the tray open or not."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("hf")
    ev = lambda s, *a: pg.evaluate("(a)=>" + s, list(a))
    at = lambda i: ev("window.__hf.at(a[0])", i)
    rm = lambda: ev("window.__hf.rm()")
    free = lambda i: ev("window.__hf.free(a[0],...window.__hf.at(a[0]))", i)
    bar = pg.locator("#rmBar"); say = lambda: bar.locator("b").first.inner_text().strip()
    tray = lambda n, exact=True: (c.press(bar.get_by_role("button", name=n, exact=exact)), pg.wait_for_timeout(150))
    def drag(i, u, v, up=True):   # by the floor units (u, v)
        x, y = ev("window.__hf.screen(a[0])", i); a, b = ev("window.__hf.floor(0,0)"), ev("window.__hf.floor(a[0],a[1])", u, v)
        pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x + (b[0] - a[0]) / 2, y + (b[1] - a[1]) / 2, steps=3); pg.mouse.move(x + b[0] - a[0], y + b[1] - a[1], steps=5)
        if up: pg.mouse.up(); pg.wait_for_timeout(300)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mo")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);['ctab','lamp','rug','pshelf','poster','bean','teddy','tank'].forEach(id=>window.__houseGive(id))}")
        pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(1500)
        ids = ["ctab", "lamp", "pshelf", "bean", "teddy", "tank", "bed", "desk", "ward", "shelf", "night", "rec", "plant"]
        chk("every piece stands free", all(free(i) for i in ids), str({i: at(i) for i in ids}))
        chk("and you can stand in front of all of them", all(r[1] for r in ev("window.__hf.reach()")), str(ev("window.__hf.reach()")))
        # directly, without the paint roller (Sisi, 26 Dec 2026: "Möbel im cottage direkt mit drag & drop verschieben")
        p0 = pg.evaluate("()=>window.__avPos()"); s0 = at("ctab"); drag("ctab", -10, 6, up=False)
        chk("without the tray a piece is lifted at once, the store box is there", (ev("window.__hf.drag()") or {}).get("id") == "ctab" and pg.locator("#binBox").is_visible() and not bar.is_visible())
        pg.mouse.up(); pg.wait_for_timeout(300); s1 = at("ctab")
        chk("set down on a free place, saved, you did not walk", s1 != s0 and free("ctab") and rm().get("p", {}).get("ctab") == s1 and pg.evaluate("()=>window.__avPos()")[:2] == p0[:2], "%s %s" % (s1, rm()))
        lx, ly = ev("window.__hf.screen('lamp')"); pg.mouse.move(lx, ly); pg.mouse.down(); pg.mouse.move(lx + 20, ly - 20, steps=3)
        q = pg.evaluate("()=>{const r=document.getElementById('binBox').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}")
        pg.mouse.move(*q, steps=6); pg.mouse.up(); pg.wait_for_timeout(1000)
        chk("dropped in the box, the lamp is stored", pg.evaluate("()=>window.__arr.off().lamp") == 1)
        chk("nothing stands in front of the door", not ev("window.__hf.free('ctab',88,88)"))
        # the tray
        c.press(c.btn("Decorate")); pg.wait_for_timeout(700)
        B = bar.bounding_box(); V = pg.viewport_size; low = ev("window.__hf.floor(107,107)")
        chk("the paint roller opens the tray, the whole room stands beside it", say() == "Whole room" and B["x"] >= 0 and B["x"] + B["width"] <= V["width"] and B["y"] + B["height"] <= V["height"] and (low[1] <= B["y"] + 4 or low[0] < B["x"]), str((B, low)))
        tray("Forest"); r = rm()
        chk("one tap on a look: walls, floor and colours together", r.get("w") == "forest" and r.get("f") == "walnut" and r["c"].get("bed") == "red" and r["c"].get("desk") == "oak" and r["s"].get("bed") == "forest", str(r))
        tray("Surprise"); r2 = rm(); chk("Surprise mixes another one", r2.get("w") != "forest" and len(r2.get("c", {})) > 8, str(r2))
        tray("Undo"); r = rm(); chk("Undo brings your own room back", not r.get("w") and not r.get("c") and r["p"].get("ctab") == s1, str(r))
        c.point(*ev("window.__hf.screen('bed')")); pg.wait_for_timeout(250)
        chk("a tap on the bed shows it in all colours, nobody goes to sleep", say() == "Bed" and bar.locator(".rmc").count() == 18, say())
        h0 = bar.bounding_box()["height"]; tray("Lilac"); chk("a tap on one paints it", rm()["c"] == {"bed": "lilac"}, str(rm()))
        tray("Mushroom"); chk("and in its shapes (Sisi, 28 Dec 2026)", rm().get("s") == {"bed": "forest"} and rm()["c"] == {"bed": "lilac"} and abs(bar.bounding_box()["height"] - h0) < 2, str(rm()))
        t0 = at("bed")[2]; tray("Turn"); chk("Turn turns it on a free place", at("bed")[2] == 1 - t0 and free("bed"), str(at("bed"))); tray("Turn")
        tray("Next"); n1 = say(); tray("Back"); chk("the arrows go on and back, the tray keeps its height", n1 != "Bed" and say() == "Bed" and abs(bar.bounding_box()["height"] - h0) < 2, n1)
        x, y = ev("window.__hf.floor(90,0)"); c.point(x, y - 80 * (x - ev("window.__hf.floor(0,0)")[0]) / 90); pg.wait_for_timeout(200); w = say(); tray("Stars")
        ev("window.__hf.pick('floor')"); tray("Candy"); chk("walls and floor the same way", w == "Walls" and rm().get("w") == "stars" and rm().get("f") == "candy", w + str(rm()))
        ev("window.__hf.pick('bean')"); tray("Store"); chk("Store puts a bought thing away", pg.evaluate("()=>window.__arr.off().bean") == 1)
        # a free spot
        ev("window.__hf.pick('look')"); pg.wait_for_timeout(300); P = ev("window.__hf.spots()")
        c.point(P[0][2], P[0][3]); pg.wait_for_timeout(250); chk("a tap on a plus: what fits there", say() == "Free spot" and bar.locator(".rmc").count() == 3, "%s %s" % (say(), P))
        tray("Beanbag"); b = at("bean"); chk("your own thing goes there at once", not pg.evaluate("()=>window.__arr.off().bean") and free("bean") and abs(b[0] + 8 - P[0][0]) < 14 and abs(b[1] + 8 - P[0][1]) < 14 and say() == "Beanbag", "%s %s" % (b, P))
        P = ev("window.__hf.spots()")
        if not P: ev("window.__hf.pick('pshelf')"); tray("Store"); P = ev("window.__hf.spots()")
        ev("window.__hf.pick('+'+a[0]+'_'+a[1])", P[0][0], P[0][1]); pg.wait_for_timeout(150)
        tray("Sofa", False); chk("a thing you don't own first stands there to look at, nothing is paid", at("sofa") and not (rm().get("p") or {}).get("sofa") and bar.get_by_text("Buy").is_visible(), str(at("sofa")))
        tray("Back"); chk("leaving takes it away again", not at("sofa"))
        tray("Done"); chk("the tick closes the tray", not bar.is_visible())
        pg.evaluate("()=>window.__houseGive('sofa')"); pg.wait_for_timeout(300); drag("bed", 8, 30, up=False)
        chk("no store box for the room's own bed", not pg.locator("#binBox").is_visible()); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("the bed lands on a free place", free("bed"), str(at("bed")))
        w0 = at("win"); drag("win", -8, 0); chk("the window moves along the wall", at("win") != w0, "%s %s" % (w0, at("win")))
        pg.wait_for_timeout(700); srv = pg.evaluate("(u)=>{const d=window.__store['gardens/'+u+'/x/coins'];return d&&d.data.rm}", me)
        chk("walls, floor, colour and places reach the server", srv and srv.get("w") == "stars" and srv.get("f") == "candy" and srv["c"].get("bed") == "lilac" and srv["s"].get("bed") == "forest" and srv.get("z") == 3 and srv["p"].get("ctab") == at("ctab"), str(srv))
        c.point(*ev("window.__hf.screen('bed')"))
        chk("tapping the moved bed takes you to a nap", wait_seen(pg, c.btn("Get up", exact=False), 8000))
        # sitting on the sofa, and Mochi on the rug (Sisi, 28 Dec 2026)
        c.point(*ev("window.__hf.screen('sofa')")); pg.wait_for_timeout(2500)
        chk("a tap on the sofa sits you down on it", ev("window.__hf.seat()") in (0, 1), str(ev("window.__hf.seat()")))
        c.point(*ev("window.__hf.floor(60,96)")); pg.wait_for_timeout(1500); chk("walking on gets you up", ev("window.__hf.seat()") is None)
        ev("window.__hf.pick('look')"); m = ev("window.__hf.mochi()"); c.point(m[0], m[1]); pg.wait_for_timeout(200)
        chk("a tap on your animal on the rug: a heart", ev("window.__hf.mochi()")[2] > m[2], str(m))
        if SHOT: pg.screenshot(path=SHOT)
    finally:
        c.close()
    # a friend sees the room the way its owner made it, and can only look
    import json
    # places saved for another room (no mark z 3) are the usual ones here; walls and colours stay
    rmd = {"w": "forest", "f": "chess", "c": {"sofa": "sun"}, "z": 2, "p": {"sofa": [40, 160, 0], "pin": [30, 56, 0]}}
    c = Ctx(pw, device); pg = c.pg; k = "gardens/uid-andre/x/coins"
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['%s']={path:'%s',data:%s};Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (k, k, json.dumps({"n": 5, "own": ["sofa"], "rm": rmd})))
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__scene('house');}"); pg.wait_for_timeout(1500)
        r = rm(); chk("visiting: the owner's walls, floor and colours", r.get("w") == "forest" and r.get("f") == "chess" and r["c"].get("sofa") == "sun" and at("sofa") == [36, 37, 0], str((r, at("sofa"))))
        chk("no paint roller on a visit", not seen(c.btn("Decorate")))
        drag("sofa", 12, 12); chk("dragging does nothing on a visit", at("sofa") == [36, 37, 0], str(at("sofa")))
    finally:
        c.close()


def big_drag(pw, chk, device):
    """Sisi, 15 Dec 2026: "alles soll ziehbar sein": the trampoline, campfire... are dragged in the garden too."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("bg")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mo")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);['tramp','fire'].forEach(id=>window.__houseGive(id))}")
        a = pg.evaluate("()=>window.__big.anchor('tramp')")
        pg.evaluate("([x,y])=>window.__avAt(x+30,y+20)", a); pg.wait_for_timeout(1500)
        x, y = pg.evaluate("()=>window.__big.screen('tramp')")
        k = pg.evaluate("()=>{const c=document.getElementById('c');return c.getBoundingClientRect().width/(c.width/2)}")
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(550); pg.mouse.move(x + 60 * k, y + 30 * k, steps=8)
        chk("dragging the trampoline brings the store box", wait_seen(pg, pg.locator("#binBox"), 1000))
        pg.mouse.up(); pg.wait_for_timeout(300)
        at = pg.evaluate("()=>window.__big.at('tramp')")
        chk("the trampoline lands where you let go", abs(at[0] - 60) <= 12 and abs(at[1] - 30) <= 12, str(at))
        a2 = pg.evaluate("()=>window.__big.anchor('tramp')")
        chk("and its spot moved with it", a2 == [a[0] + at[0], a[1] + at[1]], "%s %s" % (a, a2))
        chk("it never lands in the pond", not pg.evaluate("()=>{const p=window.__big.anchor('tramp'),o=window.__big.at('tramp');return window.__big.free('tramp',o[0]+(0),o[1]+999)}"))
        x, y = pg.evaluate("()=>window.__big.screen('fire')")
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(550); pg.mouse.move(x + 20, y + 20, steps=4)
        bx, by = pg.evaluate("()=>{const r=document.getElementById('binBox').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}")
        pg.mouse.move(bx, by, steps=8); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("the campfire in the box is put away", pg.evaluate("()=>window.__arr.off().fire") == 1)
    finally:
        c.close()

JOURNEYS += [
    ("D big drag", big_drag, DESKTOP),
    ("P big drag", big_drag, PHONE),
    ("D cottage drag", cottage_drag, DESKTOP),
    ("P cottage drag", cottage_drag, PHONE),
    ("D move things", move_things, DESKTOP),
    ("P move things", move_things, PHONE),
]

def bed_drag(pw, chk, device):
    """Sisi, 15 Dec 2026: "Will Beete auch verschieben können": hold a vegetable bed, then drag it."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("vb")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mo")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9)}")
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(1200)
        k = pg.evaluate("()=>{const c=document.getElementById('c');return c.getBoundingClientRect().width/(c.width/2)}")
        x, y = pg.evaluate("()=>window.__vb.screen(0)")
        pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x, y - 60, steps=5); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("a quick swipe over the bed doesn't move it", pg.evaluate("()=>window.__vb.at(0)") == [0, 0])
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(800)
        r0 = pg.evaluate("()=>window.__vb.rect(0)")
        x, y = pg.evaluate("()=>window.__vb.screen(0)")
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(1200); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("only held, the bed stays where it was", pg.evaluate("()=>window.__vb.at(0)") == [0, 0])
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(1200)
        pg.mouse.move(x + 30 * k, y + 110 * k, steps=10); pg.mouse.up(); pg.wait_for_timeout(400)
        at = pg.evaluate("()=>window.__vb.at(0)")
        chk("held, the bed lands where you let go", abs(at[0] - 30) <= 8 and abs(at[1] - 110) <= 8, str(at))
        r1 = pg.evaluate("()=>window.__vb.rect(0)")
        chk("its plots moved with it", r1[0] == r0[0] + at[0] and r1[1] == r0[1] + at[1], "%s %s" % (r0, r1))
        chk("it never lands on the next lot", not pg.evaluate("()=>window.__vb.free(0,114,0)"))
    finally:
        c.close()

JOURNEYS += [
    ("D bed drag", bed_drag, DESKTOP),
    ("P bed drag", bed_drag, PHONE),
]

def fixed_drag(pw, chk, device):
    """Sisi, 15 Dec 2026: "alles movable, auch Vogelscheuche auch Wippe": the garden's own things move too (hold, then drag)."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("fx")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mo")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9)}")
        k = pg.evaluate("()=>{const c=document.getElementById('c');return c.getBoundingClientRect().width/(c.width/2)}")
        a = pg.evaluate("()=>window.__big.anchor('pool')")
        pg.evaluate("([x,y])=>window.__avAt(x-40,y+60)", a); pg.wait_for_timeout(1200)
        x, y = pg.evaluate("()=>window.__big.screen('pool')")
        pg.mouse.move(x, y); pg.mouse.down(); pg.mouse.move(x, y - 60, steps=5); pg.mouse.up(); pg.wait_for_timeout(300)
        chk("a quick swipe over the pool doesn't move it", pg.evaluate("()=>window.__big.at('pool')") == [0, 0])
        pg.wait_for_function("()=>!window.__scrollFling||!window.__scrollFling()", timeout=5000)   # the swipe's glide has run out
        a = pg.evaluate("()=>window.__big.anchor('ws')")
        pg.evaluate("([x,y])=>window.__avAt(x+40,y-30)", a); pg.wait_for_timeout(1200)
        x, y = pg.evaluate("()=>window.__big.screen('ws')")
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600)
        pg.mouse.move(x + 20 * k, y - 20 * k, steps=8)
        chk("no store box for the garden's own things", not pg.locator("#binBox").is_visible())
        pg.mouse.up(); pg.wait_for_timeout(400)
        at = pg.evaluate("()=>window.__big.at('ws')")
        chk("held, the seesaw lands where you let go", abs(at[0] - 20) <= 8 and abs(at[1] + 20) <= 8, str(at))
        a2 = pg.evaluate("()=>window.__big.anchor('ws')")
        chk("and its seats moved with it", a2 == [a[0] + at[0], a[1] + at[1]], "%s %s" % (a, a2))
        chk("nothing stands on the hedge", not pg.evaluate("()=>window.__big.free('ws',0,20)"))
        # Sisi, 16 Dec 2026: "Wäscheleine soll auch verschiebbar sein"
        chk("the washing line may stay where it is", pg.evaluate("()=>window.__big.free('line',0,0)"))
        a = pg.evaluate("()=>window.__big.anchor('line')")
        pg.evaluate("([x,y])=>window.__avAt(x+40,y+30)", a); pg.wait_for_timeout(1200)
        x, y = pg.evaluate("()=>window.__big.screen('line')")
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600)
        pg.mouse.move(x + 16 * k, y + 24 * k, steps=8); pg.mouse.up(); pg.wait_for_timeout(400)
        at = pg.evaluate("()=>window.__big.at('line')")
        chk("held, the washing line moves", at != [0, 0], str(at))
        chk("line and basket moved together", pg.evaluate("()=>window.__big.anchor('line')") == [a[0] + at[0], a[1] + at[1]])
        # Sisi, 19 Dec 2026: "put back clothing line": into the store box, and back from "+ Add" at its usual spot
        x, y = pg.evaluate("()=>window.__big.screen('line')")
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600)
        pg.mouse.move(x + 6 * k, y + 10 * k, steps=4)
        chk("dragging the washing line brings the store box", wait_seen(pg, pg.locator("#binBox"), 1000))
        bx, by = pg.evaluate("()=>{const r=document.getElementById('binBox').getBoundingClientRect();return [r.left+r.width/2,r.top+r.height/2]}")
        pg.mouse.move(bx, by, steps=10); pg.wait_for_timeout(200); pg.mouse.up(); pg.wait_for_timeout(900)
        chk("dropped in the box, the washing line is put away", pg.evaluate("()=>window.__lineOff()"))
        c.press(pg.locator("#bAdd")); pg.wait_for_timeout(500)
        back = pg.get_by_label("Put back Washing line")
        chk("+ Add shows it under Stored", wait_seen(pg, back, 1500))
        c.press(back); pg.wait_for_timeout(500)
        c.press(c.btn("Done"))
        chk("put back, the washing line is out again", not pg.evaluate("()=>window.__lineOff()"))
        chk("and stands at its usual spot", pg.evaluate("()=>window.__big.at('line')") == [0, 0])
    finally:
        c.close()

JOURNEYS += [
    ("D fixed drag", fixed_drag, DESKTOP),
    ("P fixed drag", fixed_drag, PHONE),
]


def barn_tools(pw, chk, device):
    """Sisi, 14 Dec 2026: in the barn a wall of tools you buy, each one helps (sickle, rake, can, shovel, shears, hoe, barrow)."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("barn")
    B = lambda: pg.evaluate("()=>window.__barn()")
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Bo")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__vgCoins(100)}")
        pg.evaluate("()=>window.__barnEnter()"); pg.wait_for_timeout(900)
        chk("the barn is a room of its own", B()["room"], str(B()))
        c.point(*pg.evaluate("()=>window.__barnSpot('sickle')"))
        chk("tapping a tool on the wall opens its card", wait_text_fn(pg, lambda: B()["card"] == "Sickle", 6000), str(B()))
        c.press(pg.locator("#vegL button[data-k=sickle]")); pg.wait_for_timeout(500)
        chk("buying it: it is yours and costs 30", "sickle" in B()["own"] and V()["coins"] == 70, str(B()) + str(V()["coins"]))
        chk("the upgrade moment shows the new tool", seen(pg.locator("#upwow.show")) and "sickle" in pg.locator("#upwow .uwl").text_content())
        pg.evaluate("()=>window.__toolCard('sickle')"); pg.wait_for_timeout(200)
        chk("the card then shows its level and the next one", seen(pg.locator("#vegL .bnlv")) and seen(pg.locator("#vegL button[data-k=sickle-up]")))
        c.press(pg.locator("#vegM .mx")); pg.wait_for_timeout(300)
        chk("a tool you can't afford stays locked", pg.evaluate("()=>window.__toolCard('barrow')") is True)
        pg.evaluate("()=>window.__vgCoins(0)")
        # out again, through the door, onto the farm
        pg.evaluate("()=>{window.__toolGive('saw')}")
        chk("the chainsaw cuts 3 logs of firewood, once a day", pg.evaluate("()=>window.__sawCut()") == 3 and pg.evaluate("()=>window.__sawCut()") == 3)
        pg.evaluate("()=>window.__barnLeave()"); pg.wait_for_timeout(600)
        chk("the barn door leads back to the farm", pg.evaluate("()=>window.__sceneNow()") == "garden" and pg.evaluate("()=>window.__vegAv().y") > 680)
        # the sickle: one tap on a ripe plot harvests every ripe plot of that bed
        pg.evaluate("()=>{window.__vgLuck='';window.__vegPut(0,'radish',3e5);window.__vegPut(1,'radish',3e5);window.__vegPut(4,'radish',3e5)}"); pg.wait_for_timeout(500)
        c.point(*pg.evaluate("()=>window.__vegSpot(0)")); pg.wait_for_timeout(900)
        chk("with the sickle one tap harvests the whole bed", wait_text_fn(pg, lambda: V()["crate"].get("radish") == 3, 4000), str(V()))
        # the shears: 5 berries a day
        pg.evaluate("()=>window.__toolGive('shears')")
        c.point(*pg.evaluate("()=>window.__vegSpot('bush')")); pg.wait_for_timeout(1500)
        chk("with the shears the bush gives 5 berries", wait_text_fn(pg, lambda: V()["crate"].get("berry") == 5, 5000), str(V()))
        # the wheelbarrow: + Add -> Sell vegetables
        pg.evaluate("()=>window.__toolGive('barrow')")
        c.press(c.pg.get_by_role("button", name="Add")); pg.wait_for_timeout(400)
        chk("with the wheelbarrow + Add offers Sell vegetables", seen(c.btn("Sell vegetables")))
        c.press(c.btn("Sell vegetables")); pg.wait_for_timeout(400)
        chk("and it opens the crate", seen(pg.get_by_text("Your stand")))
        chk("the firewood is in the crate to sell", seen(pg.locator("#vegL [data-k=wood]")))
        pg.evaluate("()=>window.__toolGive('shovel')")
        chk("with the shovel a dig spot turns up in the meadow", B()["dig"] is not None, str(B()))
    finally:
        c.close()


# barn off since 15 Dec 2026 (BARN_ON in 03-barn.js); put this back with it
# JOURNEYS += [("D barn tools", barn_tools, DESKTOP), ("P barn tools", barn_tools, PHONE)]


# --- the shop as a catalogue: a paper book with a cover, pages you turn, stickers, and a card that asks before you buy -----
def catalogue(pw, chk, device):
    c = Ctx(pw, device, frozen_clock=True); pg = c.pg
    me = uid("cat")
    c.context.add_init_script("try{localStorage.setItem('garden-coins-%s',JSON.stringify({n:100,v:1}))}catch(e){}" % me)
    def coins():
        t = pg.locator("#coinN").inner_text().strip()
        return int(t) if t.isdigit() else -1
    on = lambda: pg.locator("#shopList .cpg.on")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mia")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800)
        pg.evaluate("()=>window.__noGroundCoins&&window.__noGroundCoins()")
        c.press(pg.get_by_role("button", name="Coins and shop"))
        chk("the catalogue opens on its cover", wait_seen(pg, pg.locator("#shopList .ctitle"), 4000) and "Garden" in on().first.inner_text() and "Decor" in on().first.inner_text())
        wide = on().count() == 2
        chk("phone one page, computer two side by side", wide == (device is DESKTOP), str(on().count()))
        lit = pg.evaluate("()=>{const r=document.getElementById('coins').getBoundingClientRect(),b=document.querySelector('.cbook').getBoundingClientRect();return [getComputedStyle(document.getElementById('barT')).zIndex,r.bottom<b.top||r.right<b.left,b.bottom<=innerHeight&&b.left>=0&&b.right<=innerWidth]}")
        chk("the coins stand once, in the bar, over the dimmed garden; the book fits the screen (Sisi, 26 Dec 2026)", lit == ["11", True, True] and pg.locator("#shopM .shwal").is_hidden(), str(lit))
        if not wide:
            c.press(on().locator(".ctoc button", has_text="Decor")); pg.wait_for_timeout(300); first = on().first.get_attribute("data-i")
            c.press(on().last.get_by_role("button", name="Next page")); pg.wait_for_timeout(300)
            chk("the curled corner turns the page", on().first.get_attribute("data-i") == str(int(first) + 1), first)
            c.press(on().first.get_by_role("button", name="Previous page")); pg.wait_for_timeout(300)
        chk("a chapter on the cover leads to its scene (computer: next to the cover): Bench is there", on().locator(".shi", has_text="Bench").count() == 1, on().first.inner_text()[:80])
        wait_text_fn(pg, lambda: coins() == 100, 5000)   # the wallet shows its 100 (under load the HUD read 0 at first: "0 -> 40", 17 Dec)
        n0 = coins()
        c.press(on().locator(".shi", has_text="Bench").locator(".shb"))
        card = pg.locator("#shopM .cconf")
        chk("a card asks first, with the name and price", wait_seen(pg, card, 2000) and "Bench" in card.inner_text() and "60" in card.inner_text())
        pg.keyboard.press("Escape"); pg.wait_for_timeout(200)
        chk("Escape (or a tap beside it) closes the card without buying", card.count() == 0 and coins() == n0 and pg.locator("#shopM.show").count() == 1, f"{n0} -> {coins()}")
        c.press(on().locator(".shi", has_text="Bench").locator(".cart-pic"))
        c.press(card.get_by_role("button", name="Buy")); pg.wait_for_timeout(300)
        chk("Buy closes the book and leads you to the bench (Sisi, 25 Dec 2026)", coins() == n0 - 60 and pg.locator("#shopM.show").count() == 0 and wait_text_fn(pg, lambda: (pg.evaluate("()=>window.__ownAt()") or {}).get("seen"), 6000), f"{n0} -> {coins()} open {pg.locator('#shopM.show').count()} {pg.evaluate('()=>JSON.stringify(window.__ownAt())')}")
        c.press(pg.get_by_role("button", name="Coins and shop")); pg.wait_for_timeout(300); pg.evaluate("()=>window.__catGo('bench')"); pg.wait_for_timeout(300)
        chk("in the book it says x1", on().locator(".shi", has_text="Bench").locator(".shc").inner_text().strip() == "x1", f"{n0} -> {coins()}")
        pv = on().locator(".shi", has_text="Trampoline").locator(".shb")
        chk("too little left: the price is greyed", "poor" in (pv.get_attribute("class") or ""))
        if wide:   # the Garden book's last page (the alpaca's) was one narrow page alone (27 Dec 2026)
            pg.evaluate("()=>window.__catGo('abpil')"); pg.wait_for_timeout(300)
            chk("computer: the last page has the meadow going on beside it, the book keeps its width", on().count() == 2 and pg.locator("#shopList .cbook.two").count() == 1, str(on().count()))
        c.press(pg.locator(".cattab[data-k=home]")); pg.wait_for_timeout(300)
        chk("the Home tab opens straight in the room, no cover", on().first.locator(".shi", has_text="Sofa").count() == 1 and pg.locator("#shopList .ctoc").count() == 0)
        every = pg.evaluate("()=>['garden','home','outfit'].every(k=>{document.querySelector('.cattab[data-k='+k+']').click();const P=[...document.querySelectorAll('#shopList .cpg')];return P.every(p=>[...p.querySelectorAll('.shb')].every(b=>{const l=parseFloat(b.style.left),t=parseFloat(b.style.top),w=parseFloat(b.style.width),h=parseFloat(b.style.height),k=document.querySelector('.cbook').style;return l>=0&&t>=0&&l+w<=parseFloat(k.getPropertyValue('--cw'))&&t+h<=parseFloat(k.getPropertyValue('--ch'));}));})")
        chk("every price sign lies whole on its page", every)
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
        chk("Escape closes the catalogue", pg.locator("#shopM.show").count() == 0)
    finally:
        c.close()


def house(pw, chk, device):
    """Sisi, 14 Dec 2026: houses to buy and swap (cottage, igloo, villa) and a porch bench where a neighbour wishes for a vegetable."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("house")
    H = lambda: pg.evaluate("()=>window.__house()")
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Ha")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__vgCoins(1000);window.__houseWood(12)}")
        chk("you start in the cottage", H()["kind"] == "", str(H()))
        c.press(c.pg.get_by_role("button", name="Add")); pg.wait_for_timeout(400)
        c.press(c.btn("Style")); pg.wait_for_timeout(400)
        chk("the style card has no house tile any more", seen(pg.locator("#gsM [data-k=classic]")) and pg.locator("#gsM [data-k=house]").count() == 0)   # its own card since 25 Dec 2026
        pg.keyboard.press("Escape"); pg.wait_for_timeout(300)
        pg.evaluate("()=>window.__houseCard()"); pg.wait_for_timeout(400)
        c.press(pg.locator("#vegL button[data-k=porch]")); pg.wait_for_timeout(300)
        chk("the first tap only asks", "porch" not in H()["own"], str(H()))
        c.press(pg.locator("#vegL button[data-k=porch]")); pg.wait_for_timeout(400)
        chk("the second tap builds the porch bench for 400 coins and 10 firewood", "porch" in H()["own"] and V()["coins"] == 600 and H()["wood"] == 2, str(H()) + str(V()["coins"]))
        pg.evaluate("()=>window.__houseGive('igloo')")
        pg.evaluate("()=>window.__houseCard()"); pg.wait_for_timeout(300)
        c.press(pg.locator("#vegL button[data-k=igloo]")); pg.wait_for_timeout(400)
        chk("a house you own: one tap moves you in", H()["kind"] == "igloo", str(H()))
        c.press(pg.locator("#vegL button[data-k=cottage]")); pg.wait_for_timeout(400)
        chk("and back to the cottage, the bench stays", H()["kind"] == "" and "porch" in H()["own"], str(H()))
        c.press(pg.locator("#vegM .mx")); pg.wait_for_timeout(300)
        h = H()
        if h["guest"]:
            k = pg.evaluate("()=>window.__wishGive()")
            pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(1200)
            c.point(*pg.evaluate("()=>window.__porchSpot()"))
            chk("bringing today's wish: it leaves the crate, coins come", wait_text_fn(pg, lambda: H()["done"], 8000) and V()["crate"].get(k, 0) == 0 and V()["coins"] > 600, str(H()) + str(V()))
        else:
            chk("someone sits on the porch bench", False, str(h))
    finally:
        c.close()


JOURNEYS += [("D catalogue", catalogue, DESKTOP), ("P catalogue", catalogue, PHONE)]
JOURNEYS += [("D house", house, DESKTOP), ("P house", house, PHONE)]


def garden_style(pw, chk, device):
    """Sisi, 17 Dec 2026: a whole themed garden at once ("Motto-Garten"). + Add -> Style. Every style is locked and opens at
    its garden level (Sisi, 25 Dec 2026), one tap uses it, the garden is redrawn in it, Classic is one tap back."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("gstyle")
    G = lambda: pg.evaluate("()=>window.__gstyle.get()")
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    sky = lambda: pg.evaluate("()=>window.__gstyle.sky()")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Gs")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__vgCoins(2000)}")
        chk("you start in the classic garden", G() == "", G())
        before = sky()
        c.press(c.pg.get_by_role("button", name="Add")); pg.wait_for_timeout(400)
        c.press(c.btn("Style")); pg.wait_for_timeout(400)
        chk("+ Add -> Style opens the style card", pg.evaluate("()=>!document.getElementById('gsM').hidden&&document.querySelector('.gsnm').textContent") == "Classic")
        chk("a new player: all seven styles locked, only Classic is yours", pg.locator("#gsM .gsb.locked").count() == 7 and pg.locator("#gsM [data-k=classic].here").count() == 1)
        W = lambda: pg.evaluate("()=>window.__gstyle.worn()")
        pic = lambda: pg.evaluate("()=>{const c=document.querySelector('.gspic canvas'),d=c.getContext('2d').getImageData(0,0,c.width,c.height).data,s=new Set();for(let i=0;i<d.length;i+=4)s.add(d[i]<<16|d[i+1]<<8|d[i+2]);return [c.width,s.size,c.toDataURL().length];}")
        p0 = pic(); chk("the card shows a picture of your garden", p0[0] > 100 and p0[1] > 20, str(p0))
        c.press(pg.locator("#gsM [data-k=gscot]")); pg.wait_for_timeout(900)
        chk("a tap on a locked style shows it in your garden, with its level, but it isn't yours", G() == "gscot" and sky() != before and W() == "" and pg.locator(".gslv").inner_text().strip() == "Level 2", G() + "/" + W())
        c.press(pg.locator(".gslv")); pg.wait_for_timeout(1300)
        chk("a tap on the level: your own garden is back and the rows show what every level opens", G() == "" and sky() == before and pg.locator(".lvlist .lvsty").count() == 7 and pg.locator(".lvrow:not(.got) [data-k=gscot]").count() == 1)
        pg.evaluate("()=>{window.__vgXP(40);window.__gstyle.card()}"); pg.wait_for_timeout(400)
        chk("level 2 opens the Fairy Garden, the next one stays locked", pg.locator("#gsM [data-k=gscot].locked").count() == 0 and pg.locator("#gsM .locked").count() == 6)
        c.press(pg.locator("#gsM [data-k=gscot]")); pg.wait_for_timeout(900)
        chk("one tap wears it, no coins", W() == "gscot" and V()["coins"] == 2000, W() + " " + str(V()["coins"]))
        after = sky()
        chk("the garden is redrawn in the style (the backdrop changes)", after != before, str(before) + " -> " + str(after))
        pg.evaluate("()=>window.__gstyle.card()"); pg.wait_for_timeout(300)
        c.press(pg.locator("#gsM [data-k=classic]")); pg.wait_for_timeout(900)
        chk("one tap back to Classic, the Fairy Garden stays yours", G() == "" and V()["coins"] == 2000 and sky() == before, str(sky()))
        pg.evaluate("()=>{window.__vgXP(0);window.__gstyle.give('gsgoth');window.__gstyle.card()}"); pg.wait_for_timeout(300)
        chk("a style someone already has stays open, whatever the level", pg.locator("#gsM [data-k=gsgoth].locked").count() == 0 and pg.locator("#gsM [data-k=gscot].locked").count() == 0)
        # no mixing any more (Sisi, 24 Dec 2026): the card only has whole styles
        pg.evaluate("()=>window.__gstyle.card()"); pg.wait_for_timeout(300)
        chk("no Mix rows on the card (Sisi, 24 Dec 2026)", pg.locator("#gsM .gsmini").count() == 0 and pg.locator("#gsM .gsmixh").count() == 0)
        # the koi pond of the Chinese Courtyard (Sisi, 25 Dec 2026): five koi, always in open water, never under the jetty
        pg.evaluate("()=>{document.querySelector('.gsx').click();window.__gstyle.give('gszh');window.__gstyle.use('gszh');window.__area('farm')}"); pg.wait_for_timeout(900)
        koi = pg.evaluate("()=>window.__zhKoi()")
        chk("Chinese Courtyard: five koi swim in open water", G() == "gszh" and koi["n"] == 5 and koi["off"] == 0, str(koi))
    finally:
        c.close()


JOURNEYS += [("D garden style", garden_style, DESKTOP), ("P garden style", garden_style, PHONE)]


def house_more(pw, chk, device):
    """Sisi, 15 Dec 2026 ("Alles ok go"): tool levels, the tree house, the kitchen oven with dishes for Ida, tea on the porch."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("housemore")
    H = lambda: pg.evaluate("()=>window.__house()")
    V = lambda: pg.evaluate("()=>window.__veg_state()")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mo")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__vgCoins(5000);window.__houseWood(60);window.__toolGive('saw')}")
        if pg.evaluate("()=>window.__barnOn"):
            # tool levels: the chainsaw to level 2 cuts 5 logs
            pg.evaluate("()=>window.__barnEnter()"); pg.wait_for_timeout(700)
            pg.evaluate("()=>window.__toolCard('saw')"); pg.wait_for_timeout(300)
            c.press(pg.locator("#vegL button[data-k=saw-up]")); pg.wait_for_timeout(500)
            chk("a tool goes to level 2 for coins and firewood", V()["coins"] == 5000 - 750 and H()["wood"] == 55, str(V()["coins"]) + " " + str(H()["wood"]))
            chk("the level-up moment shows", seen(pg.locator("#upwow.show")))
            chk("the level 2 chainsaw cuts 5 logs", pg.evaluate("()=>window.__sawCut()") == 60)
            pg.evaluate("()=>window.__barnLeave()"); pg.wait_for_timeout(600)
        # the tree house
        pg.evaluate("()=>window.__houseCard()"); pg.wait_for_timeout(300)
        c.press(pg.locator("#vegL button[data-k=treeh]")); pg.wait_for_timeout(200)
        c.press(pg.locator("#vegL button[data-k=treeh]")); pg.wait_for_timeout(500)
        chk("the tree house is built and you live in it", H()["kind"] == "treeh", str(H()))
        # the oven: jam from 3 berries, Ida takes it
        pg.evaluate("()=>{window.__houseGive('oven');window.__crateSet('berry',1);window.__forestBerries(2)}")
        chk("the oven cooks berry jam from 3 berries, the forest bag counts too", pg.evaluate("()=>window.__forest_t().berries") == 2 and pg.evaluate("()=>window.__cook('jam')") is True and V()["crate"].get("jam") == 1 and not V()["shown"].get("berry"), str(V()["shown"]))
        coins = V()["coins"]
        ok = pg.evaluate("()=>window.__idaDish()")
        chk("Ida takes one dish a day and pays twice its price", ok is True and V()["coins"] == coins + 36 and not V()["crate"].get("jam"), str(V()["coins"] - coins))
        chk("only once a day", pg.evaluate("()=>{window.__crateSet('jam',1);return window.__idaDish()}") is False)
        # tea on the porch
        pg.evaluate("()=>{window.__houseGive('porch');window.__houseGive('tea')}")
        pg.evaluate("()=>window.__wishGive()"); pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(1200)
        c.point(*pg.evaluate("()=>window.__porchSpot()"))
        chk("the wish first", wait_text_fn(pg, lambda: H()["done"], 8000), str(H()))
        if H()["sits"]:
            chk("then a cup of tea with them", pg.evaluate("()=>window.__tea()") is True and pg.evaluate("()=>window.__tea()") is False)
    finally:
        c.close()


def alpaca_ride(pw, chk, device):
    """Sisi, 20 Dec 2026 ("direktes Reiten ohne Tierkarte"): a tap on the alpaca rides it, a tap on it again gets off,
    holding opens nothing (Sisi, 23 Dec 2026: only riding, no extra card)."""
    c = Ctx(pw, device); pg = c.pg
    me = uid("alp")
    riding = lambda: pg.evaluate("()=>window.__alpRiding()")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Al")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('meadow')}"); pg.wait_for_timeout(1500)
        c.point(*pg.evaluate("()=>window.__alpSpot()"))
        chk("tapping the alpaca: you ride it, no card", wait_text_fn(pg, riding, 6000) and not seen(pg.locator("#alpM.show")))
        pg.wait_for_timeout(800)
        # the iOS app's Taptic Engine, played by a stand-in that writes down what it is asked for (Sisi, 24 Dec 2026)
        pg.evaluate("""()=>{const L=window.__hap=[],p=()=>Promise.resolve();window.Capacitor={isNativePlatform:()=>true,Plugins:{Haptics:{impact:o=>{L.push(o.style);return p();},
            notification:p,selectionStart:p,selectionChanged:()=>{L.push('tick');return p();},selectionEnd:p}}};}""")
        still = pg.evaluate("()=>window.__beats().length")
        pg.wait_for_timeout(500)
        chk("standing still on it: no buzz", pg.evaluate("()=>window.__beats().length") == still)
        pg.keyboard.down("ArrowLeft"); pg.wait_for_timeout(450); pg.keyboard.up("ArrowLeft"); pg.keyboard.down("ArrowRight"); pg.wait_for_timeout(450); pg.keyboard.up("ArrowRight"); pg.wait_for_timeout(500)
        hap = pg.evaluate("()=>window.__hap")
        chk("riding: a soft tock-tock in the app", 4 <= len(hap) <= 10 and hap[:4] == ["LIGHT", "tick"] * 2, str(hap))
        pg.evaluate("()=>{delete window.Capacitor;}")
        c.point(*pg.evaluate("()=>window.__alpSpot()"))
        chk("a tap on it again: you get off", wait_text_fn(pg, lambda: not riding(), 4000))
        pg.wait_for_timeout(1200)
        x, y = pg.evaluate("()=>window.__alpSpot()")
        pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(700); pg.mouse.up(); pg.wait_for_timeout(300)
        tools = pg.locator("#companionTools")
        chk("holding opens no card (Sisi, 23 Dec 2026: only riding)", not seen(tools), pg.evaluate("()=>document.getElementById('companionTools').innerText"))
        chk("holding and letting go: you ride it", wait_text_fn(pg, riding, 4000))
    finally:
        c.close()


JOURNEYS += [("D house more", house_more, DESKTOP), ("P house more", house_more, PHONE)]
JOURNEYS += [("D alpaca ride", alpaca_ride, DESKTOP), ("P alpaca ride", alpaca_ride, PHONE)]


def swipe_glide(pw, chk, device):
    # Sisi (15 Dec 2026): "das hoch und runter wischen im garten und im cafe sollte smoother sein": the view keeps the
    # swipe's speed when you let go and glides out; a touch while it glides only stops it; the café scrolls too
    def swipe(pg, cdp, x, y0, y1, ms=120, steps=8):
        cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y0}]})
        for i in range(1, steps + 1):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": y0 + (y1 - y0) * i / steps}]})
            pg.wait_for_timeout(ms / steps)
        cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
    c = Ctx(pw, dict(device, viewport={"width": 393, "height": 660})); pg = c.pg
    try:
        c.enter(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(600)
        cdp = pg.context.new_cdp_session(pg)
        top = lambda: pg.evaluate("()=>__cam().top")
        y0 = top(); swipe(pg, cdp, 200, 500, 250)
        y1 = top(); pg.wait_for_timeout(1200); y2 = top()
        chk("garden: the view follows the swipe without a jump at the start", 0 < y1 - y0 <= 250 / 1.5 + 2, f"{y0} -> {y1}")
        chk("garden: after letting go the view glides on", y2 > y1 + 20, f"{y1} -> {y2}")
        swipe(pg, cdp, 200, 500, 250); pg.wait_for_timeout(60)
        chk("garden: it is gliding", pg.evaluate("()=>!!window.__scrollFling()"))
        ax = pg.evaluate("()=>window.__cam()")
        c.point(200, 400); pg.wait_for_timeout(400)
        chk("garden: a touch while gliding stops it", not pg.evaluate("()=>!!window.__scrollFling()"))
        pg.evaluate("()=>{window.__cv0=__cam().top}"); pg.wait_for_timeout(500)
        chk("garden: and doesn't walk there (the view stays)", pg.evaluate("()=>__cam().top===window.__cv0"))
        # Sisi (24 Dec 2026): "if I swipe left / right I arrive at other locations, pls remove": a sideways swipe stays where you are
        def side(x0, x1):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x0, "y": 380}]})
            for i in range(1, 9):
                cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x0 + (x1 - x0) * i / 8, "y": 380}]}); pg.wait_for_timeout(18)
            cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
        for place, room in (("garden", "()=>window.__sceneNow()==='garden'"), ("house", "()=>window.__sceneNow()==='house'&&!document.body.classList.contains('incafe')"),
                            ("cafe", "()=>document.body.classList.contains('incafe')")):
            pg.evaluate(f"()=>window.__scene('{place}')"); pg.wait_for_timeout(1200)
            ok = []
            for a, b in ((70, 320), (320, 70)):
                side(a, b); pg.wait_for_timeout(700); ok.append(pg.evaluate(room))
            pg.mouse.move(200, 380); pg.mouse.wheel(600, 0); pg.wait_for_timeout(300); pg.mouse.wheel(-600, 0); pg.wait_for_timeout(500)   # a trackpad
            ok.append(pg.evaluate(room))
            ok.append(pg.evaluate("()=>!document.querySelector('.modal.show')"))
            chk(f"{place}: a swipe right, left or sideways on a trackpad stays there and opens nothing", all(ok), str(ok))
        pg.evaluate("()=>window.__scene('garden')"); pg.wait_for_timeout(900)
        pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(1800)
        cy0 = pg.evaluate("()=>__cafeCam().cam.y"); me0 = pg.evaluate("()=>__cafeCam().px")
        swipe(pg, cdp, 200, 500, 250); pg.wait_for_timeout(1200)
        cy1 = pg.evaluate("()=>__cafeCam().cam.y"); me1 = pg.evaluate("()=>__cafeCam().px")
        chk("café: a swipe up scrolls the room", cy1 > cy0 + 30 and me1[1] < me0[1] - 30, f"{cy0} -> {cy1}, me {me0} -> {me1}")
        swipe(pg, cdp, 200, 250, 500); pg.wait_for_timeout(1200)
        chk("café: and back down", pg.evaluate("()=>__cafeCam().cam.y") < cy1 - 30)
        c.point(150, 330)
        seen = pg.evaluate("()=>new Promise(d=>{const t=__cafeCam().cam.y,t0=performance.now();let m=0;(function f(){m=Math.max(m,Math.abs(__cafeCam().cam.y-t));performance.now()-t0<1500?requestAnimationFrame(f):d(m);})();})")
        chk("café: a tap after a swipe leaves the view where it is", seen < 1, f"view moved {seen}")
        p0 = pg.evaluate("()=>window.__cafeSpot('menu')")
        if p0:
            c.point(*p0); pg.wait_for_timeout(2500)
        st = pg.evaluate("()=>__cafeCam().px")
        chk("café: a tap still walks you there", st != me1, f"{me1} -> {st}")
    finally:
        c.close()


JOURNEYS += [("P swipe glide", swipe_glide, PHONE)]


def swipe_along(pw, chk, device):
    """Sisi (24 Dec 2026): after swiping away you come running into the view, and a tap no longer moves the view."""
    c = Ctx(pw, dict(device, viewport={"width": 393, "height": 760})); pg = c.pg
    try:
        c.enter(visit=False); cdp = pg.context.new_cdp_session(pg)
        def swipe(y0, y1):
            cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": 330, "y": y0}]})
            for i in range(1, 11):
                cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": 330, "y": y0 + (y1 - y0) * i / 10}]}); pg.wait_for_timeout(16)
            cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []}); pg.wait_for_timeout(500)
        feet = lambda: pg.evaluate("()=>__avPos()[1]-__cam().top")
        top = lambda: pg.evaluate("()=>__cam().top")
        H = pg.evaluate("()=>__cam().H")
        holes = pg.evaluate("()=>{const C=__cam(),r=[];for(let cam=0;cam<=1010+C.OY-C.H;cam+=24)for(const y of [170,480,930]){const s=y+C.OY-cam;if((s<C.H*.1||s>C.H*.94)&&!__comeWay(y,cam))r.push([y,cam]);}return r;}")
        chk("there is a way in at every place of the garden", not holes, holes)
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(500)
        swipe(250, 630); swipe(250, 630); v0 = top()
        pg.wait_for_function("()=>{const a=__avPos(),y=a[1]-__cam().top;return !a[4]&&y>__cam().H*.1&&y<__cam().H*.9}", timeout=6000)
        chk("swiped up: you come into the view from below", H * .3 < feet() < H * .85, feet())
        chk("the view stays where you swiped it", top() == v0, f"{v0} -> {top()}")
        y0 = pg.evaluate("()=>__avPos()[1]"); c.point(250, 400)
        seen = pg.evaluate("()=>new Promise(d=>{const t=__cam().top,t0=performance.now();let m=0;(function f(){m=Math.max(m,Math.abs(__cam().top-t));performance.now()-t0<1500?requestAnimationFrame(f):d(m);})();})")
        chk("a tap walks you and the view stays still", seen == 0 and abs(pg.evaluate("()=>__avPos()[1]") - y0) > 10, f"view moved {seen}")
        pg.evaluate("()=>window.__area('garden')"); pg.wait_for_timeout(400)
        swipe(630, 250); swipe(630, 250)
        pg.wait_for_function("()=>{const a=__avPos(),y=a[1]-__cam().top;return !a[4]&&y>__cam().H*.1&&y<__cam().H*.9}", timeout=6000)
        chk("swiped down: you come into the view from above", H * .1 < feet() < H * .6, feet())
        # walking out of the picture: the view follows again, without a jerk
        pg.evaluate("()=>{window.__area('garden');window.__avAt(120,300)}"); swipe(630, 520); pg.wait_for_timeout(1500); v1 = top()
        pg.keyboard.down("ArrowDown")
        step = pg.evaluate("()=>new Promise(d=>{let l=__cam().camY,m=0;const t0=performance.now();(function f(){const y=__cam().camY;m=Math.max(m,Math.abs(y-l));l=y;performance.now()-t0<2500?requestAnimationFrame(f):d(m);})();})")
        pg.keyboard.up("ArrowDown")
        chk("walking on: the view follows softly", top() > v1 and step < 12, f"{v1} -> {top()}, biggest step {step}")
    finally:
        c.close()


JOURNEYS += [("P swipe along", swipe_along, PHONE)]


def cafe_winter(pw, chk, device):
    """December at Café Puck (18 Dec 2026): no flowers in the clearing, snow on the great oak's crown; the rest of the year they bloom."""
    res = {}
    for season in ("none", "winter"):
        c = Ctx(pw, device, season=season); pg = c.pg
        pg.add_init_script("localStorage.setItem('garden-hour','14')")   # by day, see pool_ice
        try:
            c.enter(); pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(1500)
            pg.evaluate("()=>window.__cafeBox()"); pg.wait_for_timeout(900)
            x0, y0, x1, y1 = pg.evaluate("()=>window.__cafeBox()")
            clip = dict(x=int(x0), y=int(y0), width=int(x1 - x0), height=int(y1 - y0))
            u0, v0, u1, v1 = pg.evaluate("()=>window.__cafeBox('crown')")
            crown = dict(x=int(u0), y=int(v0), width=int(u1 - u0), height=int(v1 - v0))
            res[season] = (color_share(pg, clip, [(255, 210, 63), (232, 144, 154)]), color_share(pg, crown, [(255, 253, 247)], tol=4))
        finally:
            c.close()
    chk("the rest of the year the clearing blooms, no snow on the crown", res["none"][0] > 0.002 and res["none"][1] < 0.01, str(res))
    chk("in December no flowers, snow lies on the crown", res["winter"][0] < 0.0005 and res["winter"][1] > 0.02, str(res))


JOURNEYS += [("D cafe winter", cafe_winter, DESKTOP), ("P cafe winter", cafe_winter, PHONE)]


def map_winter(pw, chk, device):
    """The world map in December (19 Dec 2026): snow on the mountains, the café's oak, the firs. The rest of the year as before. Read straight from the map's canvas (one canvas pixel = one map pixel)."""
    res = {}
    for season in ("none", "winter"):
        c = Ctx(pw, device, season=season); pg = c.pg
        c.context.add_init_script("try{localStorage.setItem('garden-hour','14')}catch(e){}")
        try:
            c.enter(); pg.wait_for_timeout(600); c.menu()
            ok = wait_seen(pg, pg.locator("#wmM.show #wmStage"), 5000); pg.wait_for_timeout(400)
            if season == "none": chk("the Map button opens the drawn world map", ok)
            res[season] = pg.evaluate("""()=>{const x=document.getElementById('wmCv').getContext('2d'),A=JSON.parse(document.getElementById('wmCv').dataset.at);
              const p=(a,b)=>Array.from(x.getImageData(a,b,1,1).data).slice(0,3);
              const snow=q=>q[0]>215&&q[1]>215&&q[2]>215;
              /* mountain side below the summer snow line, the café oak's crown, a fir's top tier */
              return {mtn:snow(p(A.peak[0]-4,A.peak[1])),roof:snow(p(A.roof[0]-20,A.roof[1]-1)),fir:(()=>{const d=x.getImageData(A.forest[0]-42,A.forest[1]-76,84,40).data;let n=0;for(let i=0;i<d.length;i+=4)if(d[i]>215&&d[i+1]>215&&d[i+2]>215)n++;return n;})()};}""")
        finally:
            c.close()
    s, w = res["none"], res["winter"]
    chk("the rest of the year: grey rock below the peaks, no snow on the café's oak",
        not s["mtn"] and not s["roof"], str(s))
    chk("in December: snow further down the mountains and on the café's oak", w["mtn"] and w["roof"], str(w))
    chk("in December: snow on the firs of the forest", w["fir"] > s["fir"] + 20, str(w))


JOURNEYS += [("D map winter", map_winter, DESKTOP), ("P map winter", map_winter, PHONE)]


def alpaca_trough(pw, chk, device):
    """Mochi's trough (Sisi, 23 Dec 2026): a tap puts the cheapest crate vegetable in, Mochi walks over and eats it.
    24 Dec 2026: plants are never sown onto the trough, a plant standing in front of it keeps its tap, and it has hay."""
    import json
    c = Ctx(pw, device); pg = c.pg
    me = uid("trg"); now = int(time.time() * 1000)
    plant = {"p": [{"k": "sunflower", "x": 178, "y": 280, "t": now - 1500000, "b": 0, "w": 0}], "v": 1}   # sown before the trough came (23 Dec)
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/%s/x/flora']={path:'gardens/%s/x/flora',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (me, me, json.dumps(plant)))
    F = lambda: pg.evaluate("()=>window.__flora_state()")
    treat = lambda: pg.evaluate("()=>window.__alpTreat()")
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Tr")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('meadow')}"); pg.wait_for_timeout(1500)
        pg.evaluate("()=>window.__alpAt(60,230)"); pg.evaluate("()=>window.__alpCrate({carrot:2})")
        chk("the old plant is there in front of the trough", wait_text_fn(pg, lambda: F()["n"] == 1, 6000), str(F()))
        chk("no new plant can be sown onto the trough", not pg.evaluate("()=>window.__flFreeAt(176,272)") and not pg.evaluate("()=>window.__flFreeAt(176,288)"))
        (x0, y0), (x1, y1) = pg.evaluate("()=>[window.__garden(164,259),window.__garden(170,266)]")
        hay = color_share(pg, {"x": x0, "y": y0, "width": x1 - x0, "height": y1 - y0}, [(242, 209, 107)])
        chk("hay lies in the trough", hay > 0.05, str((hay, x0, y0, x1, y1)))
        p0 = F()["plants"][0]["prog"]
        c.point(*pg.evaluate("()=>window.__garden(178,273)"))
        chk("a tap on the plant in front of the trough waters it, the trough stays empty", wait_text_fn(pg, lambda: F()["plants"][0]["prog"] > p0 + .01, 6000) and treat() is None, str((p0, treat(), F())))
        c.point(*pg.evaluate("()=>window.__garden(165,268)"))
        chk("a tap on the trough beside the plant: the carrot pops in", wait_text_fn(pg, lambda: (treat() or {}).get("k") == "carrot", 3000), str(treat()))
        chk("Mochi walks over and eats it up", wait_text_fn(pg, lambda: treat() is None, 25000), str(treat()))
    finally:
        c.close()


# off since 24 Dec 2026 (Sisi: feeding out, only riding): JOURNEYS += [("D alpaca trough", alpaca_trough, DESKTOP), ("P alpaca trough", alpaca_trough, PHONE)]


def book_cover(pw, chk, device):
    """Sisi, 24 Dec 2026: "the covers load quite slowly when I click on one specific book". The opened book shows the
    shelf's cover at once, the sharper big one (slow here on purpose) is laid over it later; without a big one it stays."""
    import json, struct, zlib, urllib.parse as up
    def png(w, h, rgb):
        ch = lambda t, d: struct.pack(">I", len(d)) + t + d + struct.pack(">I", zlib.crc32(t + d))
        return b"\x89PNG\r\n\x1a\n" + ch(b"IHDR", struct.pack(">IIBBBBB", w, h, 8, 2, 0, 0, 0)) + ch(b"IDAT", zlib.compress((b"\0" + bytes(rgb) * w) * h)) + ch(b"IEND", b"")
    c = Ctx(pw, device); pg = c.pg
    held = []
    def cover(r):
        u = r.request.url
        if "-L.jpg" not in u: r.fulfill(status=200, body=png(180, 270, (200, 60, 60)), content_type="image/png")
        elif "/102-" in u: r.fulfill(status=404, body="")
        else: held.append(r)
    def search(r):   # typing "First" or "Second" finds that book with its cover
        q = up.parse_qs(up.urlparse(r.request.url).query).get("q", [""])[0]
        docs = [{"title": q, "author_name": ["A. Writer"], "cover_i": {"First": 101, "Second": 102}[q]}] if q in ("First", "Second") else []
        r.fulfill(status=200, body=json.dumps({"docs": docs}), headers={"content-type": "application/json", "access-control-allow-origin": "*"})
    try:
        pg.route("**/openlibrary.org/**", search)
        pg.route("**/covers.openlibrary.org/**", cover)
        c.enter(visit=False); pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(1500)
        c.point(*pg.evaluate("()=>window.__hf.screen('shelf')"))   # the books above the desk (24 Dec 2026) open the same shelf
        for ti in ("Second", "First"):
            pg.locator("#bkT").fill(ti); wait_seen(pg, pg.locator("#bkSug .sg"), 5000); c.press(pg.locator("#bkSug .sg")); pg.wait_for_timeout(300)
        chk("the bookshelf opens with its covers", wait_seen(pg, pg.locator("#booksM.show .slot .bk3.real").nth(1), 6000))
        top = "()=>{const e=document.querySelector('.bk3.big'),i=e&&[...e.querySelectorAll('img.ci')].filter(x=>x.naturalWidth);return e?{real:e.classList.contains('real'),blank:e.classList.contains('ld'),w:i.length?i[i.length-1].naturalWidth:0}:null}"
        c.press(pg.get_by_title("First, A. Writer")); pg.wait_for_timeout(250)
        a = pg.evaluate(top)
        chk("the opened book shows its cover at once, the big one still loading", held and a and a["real"] and not a["blank"] and a["w"] == 180, str(a))
        for r in held: r.fulfill(status=200, body=png(500, 750, (60, 60, 200)), content_type="image/png")
        pg.wait_for_timeout(500); b = pg.evaluate(top)
        chk("then the sharp one lies on top", b and b["real"] and b["w"] == 500, str(b))
        c.press(pg.locator(".bkback")); c.press(pg.get_by_title("Second, A. Writer")); pg.wait_for_timeout(500); d = pg.evaluate(top)
        chk("without a big cover the shelf's one stays", d and d["real"] and not d["blank"] and d["w"] == 180, str(d))
    finally:
        c.close()


def book_text(pw, chk, device):
    """Sisi, 24 Dec 2026: "book descriptions also load too slowly". Open Library's text is fetched while the shelf is open and
    shows at once; the AI (here: 4 s) tidies it up for the next look, not under your eyes."""
    import json, urllib.parse as up
    c = Ctx(pw, device); pg = c.pg
    raw = "The story of a girl and the garden behind her house. It is about the summer in which she learns to wait."
    asked = []; ready = []
    def ol(r):
        u = up.urlparse(r.request.url); q = up.parse_qs(u.query)
        if u.path.startswith("/works/"): asked.append(1); j = {"description": raw}
        elif "q" in q: j = {"docs": [{"title": q["q"][0], "author_name": ["A. Writer"]}]}
        else: j = {"docs": [{"key": "/works/OL1W", "first_publish_year": 1999}] if ready else []}
        r.fulfill(status=200, body=json.dumps(j), headers={"content-type": "application/json", "access-control-allow-origin": "*"})
    try:
        pg.route("**/openlibrary.org/**", ol)
        c.enter(visit=False); pg.evaluate("()=>window.__scene('house')"); pg.wait_for_timeout(1500)
        shelf = lambda: c.point(*pg.evaluate("()=>window.__hf.screen('shelf')"))
        # added while nothing is known about it yet: no description
        pg.evaluate("()=>{window.__book={describe:async()=>({ds:''})}}")
        shelf(); pg.locator("#bkT").fill("Waiting"); wait_seen(pg, pg.locator("#bkSug .sg"), 5000); c.press(pg.locator("#bkSug .sg")); pg.wait_for_timeout(800)
        # another day (the page is opened again): now there is a text
        ready.append(1); pg.reload(); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__aiN=0;window.__book={describe:()=>{window.__aiN++;return new Promise(f=>setTimeout(()=>f({ds:JSON.stringify({title:'Waiting',author:'A. Writer',description:'Tidy \\x22text\\x22.'})}),4000))}};window.__scene('house')}"); pg.wait_for_timeout(1500)
        shelf(); wait_seen(pg, pg.locator("#booksM.show .slot .bk3"), 8000); pg.wait_for_timeout(700)
        chk("the open shelf fetches the text ahead, without the AI", asked and pg.evaluate("()=>window.__aiN") == 0, str(asked))
        c.press(pg.get_by_title("Waiting, A. Writer")); pg.wait_for_timeout(300)
        ds = lambda: pg.locator("#booksM .ds").inner_text()
        chk("the opened book shows its description at once", ds() == raw, ds())
        pg.wait_for_timeout(4300)
        chk("it doesn't change while you read", ds() == raw, ds())
        c.press(pg.locator(".bkback")); c.press(pg.get_by_title("Waiting, A. Writer")); pg.wait_for_timeout(200)
        # what an older version saved: the AI's raw JSON, whole or cut off (Sisi, 24 Dec 2026: "What kind of mistake is this?")
        cut = lambda t: pg.evaluate("t=>window.__bkPlain(t)", t)
        long = "This book examines the rapid change of a country and what it means for others. It explores"
        chk("raw JSON saved earlier shows only its text, also cut off; normal text stays", cut('{ "title": "B", "description": "It is\\nabout China." }') == "It is about China."
            and cut('{"title":"B","description":"' + long) == long[:-len(" It explores")] and cut('{"title":"B"}') == "" and cut(raw) == raw)
        chk("the next look has the tidied text", ds() == 'Tidy "text".' and pg.evaluate("()=>window.__aiN") == 1, ds())
    finally:
        c.close()


JOURNEYS += [("D book text", book_text, DESKTOP), ("P book text", book_text, PHONE)]
JOURNEYS += [("D book cover", book_cover, DESKTOP), ("P book cover", book_cover, PHONE)]


def forest_steer(pw, chk, device):
    """Walking in the forest (Sisi, 24 Dec 2026: "nicht so ganz user friendly"): rest the finger and you follow it, let go and
    you stop; a tap on a trunk or the water ends as near as you can get; a sign takes you there; no spear by accident."""
    c = Ctx(pw, device); pg = c.pg
    F = lambda: pg.evaluate("()=>window.__forest_t()")
    at = lambda x, y: tuple(pg.evaluate(f"()=>window.__forestAt({x},{y})"))
    put = lambda x, y: (pg.evaluate(f"()=>window.__forestPut({x},{y})"), pg.wait_for_timeout(500))
    try:
        c.enter(); c.menu(); c.press(pg.locator(".wml", has_text="Forest"))
        if not wait_text_fn(pg, lambda: F()["room"], 20000):
            chk("in the forest", False); return
        pg.evaluate("()=>window.__forestCalm(true)"); pg.wait_for_timeout(1500)
        cdp = pg.context.new_cdp_session(pg) if c.mobile else None
        def down(x, y):
            if cdp: cdp.send("Input.dispatchTouchEvent", {"type": "touchStart", "touchPoints": [{"x": x, "y": y}]})
            else: pg.mouse.move(x, y); pg.mouse.down()
        def move(x, y):
            if cdp: cdp.send("Input.dispatchTouchEvent", {"type": "touchMove", "touchPoints": [{"x": x, "y": y}]})
            else: pg.mouse.move(x, y)
        def up():
            if cdp: cdp.send("Input.dispatchTouchEvent", {"type": "touchEnd", "touchPoints": []})
            else: pg.mouse.up()
        put(110, 660); a = F(); x, y = at(112, 590); down(x, y); pg.wait_for_timeout(900); b = F()
        chk("rest the finger: you follow it", b["steer"] and b["y"] < a["y"] - 25, f"{a['y']} -> {b['y']}, {b['steer']}")
        x, y = at(b["x"] - 40, b["y"] + 4); move(x, y); pg.wait_for_timeout(700); d = F()
        chk("move it: you turn and go that way", d["x"] < b["x"] - 15, f"{b['x']} -> {d['x']}")
        up(); pg.wait_for_timeout(300); e = F(); pg.wait_for_timeout(500); f = F()
        chk("let go: you stop", not f["steer"] and abs(e["x"] - f["x"]) + abs(e["y"] - f["y"]) < 1, f"{e['x']},{e['y']} -> {f['x']},{f['y']}")
        put(176, 440); wx = pg.evaluate("()=>{for(let x=170;x>100;x--)if(!window.__forestFree(x,470))return x-8;}")
        c.point(*at(wx, 470)); pg.wait_for_timeout(200); m = F()["mark"]
        chk("tap the water: a small mark shows where you will stand, on the bank", m and pg.evaluate(f"()=>window.__forestFree({m['x']},{m['y']})"), str(m))
        near = wait_text_fn(pg, lambda: F()["mark"] is None and abs(F()["x"] - wx) < 30, 5000)
        chk("and you arrive there", near, str((F()["x"], F()["y"], wx)))
        put(150, 610); v0 = F()["view"]["ry"]; x, y = at(120, 640); down(x, y)   # a quick swipe down looks further up, you stay
        for k in range(1, 7): move(x, y + k * 25); pg.wait_for_timeout(16)
        up(); pg.wait_for_timeout(900); g = F()
        chk("a quick swipe looks around, like in the garden: you stay where you are", g["view"]["ry"] > v0 + 40 and abs(g["x"] - 150) + abs(g["y"] - 610) < 2, f"{v0} -> {g['view']['ry']}, {g['x']},{g['y']}")
        put(150, 610); x, y = at(150, 640); down(x, y)   # Sisi, 30 Dec 2026: "bewegt sich manchmal von alleine ein Stück weiter"
        for k in range(1, 9): move(x - k * 12, y + k * 4); pg.wait_for_timeout(16)
        pg.wait_for_timeout(500); up(); pg.wait_for_timeout(700); g = F()
        chk("a swipe to the side never moves you, also when the finger stays down after it", abs(g["x"] - 150) + abs(g["y"] - 610) < 2, f"{g['x']},{g['y']}")
        chk("the forest is as narrow as the garden: no view to the sides", abs(g["view"]["rx"] * 2 - (g["view"]["w"] - 240)) < 2, str(g["view"]))
        put(110, 540); L = lambda: pg.evaluate("()=>window.__leap()"); n = L()["n"]; c.point(*at(170, 440)); far = 0   # Sisi, 30 Dec 2026: no running back to the bridge first
        for _ in range(40):
            pg.wait_for_timeout(80); far = max(far, F()["x"])
            if not L()["go"] and not L()["on"]: break
        chk("tap the other bank: straight there, one leap over the stream", L()["n"] == n + 1 and far < 180 and F()["side"] == 1, str((L(), far)))
        put(190, 590); c.point(*at(214, 552))
        chk("tap the sign with the fire: you go to the camp", wait_text_fn(pg, lambda: F()["y"] < 225, 9000), str((F()["x"], F()["y"])))
        put(118, 640); an = [q for q in F()["animals"]][0]; put(an["x"] - 60, an["y"]); sp = F()["spears"]; an = min(F()["animals"], key=lambda q: abs(q["x"] - an["x"]) + abs(q["y"] - an["y"]))
        c.point(*at(an["x"], an["y"] - 19)); pg.wait_for_timeout(900)
        chk("a tap just beside an animal throws no spear", F()["spears"] == sp and not F()["spear"], str(F()["spears"]))
    finally:
        c.close()


JOURNEYS += [("D forest steer", forest_steer, DESKTOP), ("P forest steer", forest_steer, PHONE)]




# --- Sun & Rain: the whole screen, head jumps, a fall costs a second, a rainbow (Sisi, 25 Dec 2026) ----------
def sun_rain(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    G = lambda: pg.evaluate("()=>window.__coop()")
    put = lambda k, a, b: pg.evaluate("([k,a,b])=>window.__coopPut(k,a,b)", [k, a, b])
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        open_game(c, "coop")
        chk("the rainbow in the forest opens Sun & Rain with its name", wait_seen(pg, c.btn("Alone"), 15000) and seen(pg.locator("#coT")))
        bb = pg.locator("#coCv").bounding_box(); vp = pg.viewport_size
        chk("the game fills the screen to every edge", bb["x"] <= 0 and bb["y"] <= 0 and bb["x"] + bb["width"] >= vp["width"] and bb["y"] + bb["height"] >= vp["height"], str(bb))
        c.press(c.btn("Alone"))
        chk("Alone starts the first level", wait_text_fn(pg, lambda: G()["ph"] == "play" and G()["n"] == 8, 3000), str(G()))
        x0 = G()["sun"]["x"]
        if c.mobile:
            r = pg.locator(".cob-r").bounding_box(); pg.evaluate("""([x,y])=>{const t=document.elementFromPoint(x,y);t.dispatchEvent(new PointerEvent('pointerdown',{bubbles:true,cancelable:true,pointerId:5,clientX:x,clientY:y}));
              setTimeout(()=>window.dispatchEvent(new PointerEvent('pointerup',{pointerId:5})),350);}""", [r["x"] + r["width"] / 2, r["y"] + r["height"] / 2])
        else: pg.keyboard.down("d"); pg.wait_for_timeout(350); pg.keyboard.up("d")
        pg.wait_for_timeout(600)
        chk("holding right walks Sunny to the right, letting go stops", G()["sun"]["x"] > x0 + 8, f"{x0} {G()}")
        x1 = G()["sun"]["x"]; pg.wait_for_timeout(300); chk("standing still", abs(G()["sun"]["x"] - x1) < 1.5)
        chk("alone there is nobody to switch to: Drip runs after Sunny", pg.locator(".cob-sw").count() == 0 and wait_text_fn(pg, lambda: 6 < abs(G()["sun"]["x"] - G()["rain"]["x"]) < 20, 2000), str(G()))
        put("sun", 18, 12); pg.wait_for_timeout(200); put("sun", 15, 14); pg.wait_for_timeout(200)
        chk("Sunny picks up Drip's drop too, the rainbow begins", G()["got"] >= 1 and G()["bow"] > 0, str(G()))
        pg.wait_for_timeout(500); put("sun", 5, 17); pg.wait_for_timeout(1200)
        n = G()["got"]; put("sun", 7, 16)
        chk("Sunny falls into the water", wait_text_fn(pg, lambda: G()["sun"]["dead"], 2000))
        chk("a moment later Sunny is back, nothing is lost", wait_text_fn(pg, lambda: not G()["sun"]["dead"] and G()["ph"] == "play", 2500) and G()["got"] >= n and G()["sun"]["y"] > 100, str(G()))
        put("sun", 4, 17); pg.wait_for_timeout(1200); x = G()["rain"]["x"]; put("sun", x / 8, 14)
        chk("landing on Drip's head throws Sunny up to the rainbow star", wait_text_fn(pg, lambda: G()["star"], 2500), str(G()))
        pg.wait_for_timeout(900); put("sun", 27, 12)
        chk("Sunny stops at one of the doors: the rainbow closes, then the card", wait_text_fn(pg, lambda: G()["ph"] == "win", 3000) and wait_seen(pg, c.btn("Next"), 4000))
        chk("three stars on the card", pg.locator(".costars canvas").count() == 3)
        pg.wait_for_timeout(500); c.press(c.btn("Next"))
        chk("Next opens the second level", wait_text_fn(pg, lambda: G()["ph"] == "play" and G()["n"] == 3, 3000), str(G()))
        c.press(pg.locator("#coClose")); pg.wait_for_timeout(400)
        chk("the x leads back to the forest", not G()["open"] and pg.evaluate("()=>window.__sceneNow()") == "house")
    finally:
        c.close()


def sun_rain_two(pw, chk, device):
    # two tabs of one browser: one waits, the friend joins from another garden's forest
    c = Ctx(pw, device); a = c.pg
    G = lambda p: p.evaluate("()=>window.__coop()")
    def go(p):
        p.bring_to_front(); open_game(c, "coop", p); return wait_seen(p, p.get_by_role("button", name="Alone"), 15000)
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(3000)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre"); b.wait_for_timeout(3500)
        if seen(b.locator("#nm")): b.locator("#nm").fill("Andre"); b.locator('#wBody button[aria-label="Boy"]').click(); b.locator("#done").click(); b.wait_for_timeout(1200)
        b.evaluate("s=>window.__invite.befriend(s)", SISI); a.evaluate("()=>window.__invite.befriend('uid-andre')")
        chk("both open the game", go(a) and go(b))
        a.get_by_role("button", name="Online", exact=True).click()
        join = b.get_by_role("button", name=re.compile("^Join "))
        chk("the other one sees Join", wait_seen(b, join, 8000))
        join.first.click()
        chk("both play, one is Sunny, one Drip", wait_text_fn(a, lambda: G(a)["ph"] == "play" and G(b)["ph"] == "play", 9000) and G(a)["role"] == "sun" and G(b)["role"] == "rain", str(G(a)) + str(G(b)))
        b.evaluate("()=>window.__coopPut('rain',7,16)")
        chk("a drop picked up over there counts here", wait_text_fn(a, lambda: G(a)["got"] == 1 and abs(G(a)["rain"]["x"] - 56) < 6, 4000), str(G(a)))
        b.evaluate("()=>window.__coopPut('rain',12,16)")
        chk("Drip falls into the embers and comes back, on both screens", wait_text_fn(a, lambda: G(a)["rain"]["dead"], 2500) and wait_text_fn(a, lambda: not G(a)["rain"]["dead"] and not G(b)["rain"]["dead"], 4000) and G(a)["got"] == 1, str(G(a)) + str(G(b)))
        a.evaluate("()=>window.__coopPut('sun',24,12)"); b.evaluate("()=>window.__coopPut('rain',27,12)")
        chk("both at their doors: both see the end", wait_text_fn(a, lambda: G(a)["ph"] == "win" and G(b)["ph"] == "win", 6000), str(G(a)) + str(G(b)))
        nx = a.get_by_role("button", name="Next", exact=True); wait_seen(a, nx, 5000); a.wait_for_timeout(500); nx.click()
        chk("Next takes both on", wait_text_fn(a, lambda: G(a)["n"] == 3 and G(b)["n"] == 3 and G(b)["ph"] == "play", 5000), str(G(b)))
        a.locator("#coClose").click()
        chk("one leaves: the other is back at the start", wait_text_fn(b, lambda: G(b)["ph"] is None and G(b)["open"], 4000), str(G(b)))
    finally:
        c.close()


JOURNEYS += [
    ("D sun and rain", sun_rain, DESKTOP),
    ("P sun and rain", sun_rain, PHONE),
    ("D sun and rain two", sun_rain_two, DESKTOP),
    ("D gags", gags, DESKTOP),
    ("P gags", gags, PHONE),
]


# --- quiet frames (25 Dec 2026): nothing redoes work every frame that only needs doing when something changes ----------
def quiet_frames(pw, chk, device):
    # the first round's tip wrote hidden=true on every frame for everyone past the round, and every write laid out all
    # ~90 pixel pictures again; the café drew a whole sky behind its own wall
    c = Ctx(pw, device); pg = c.pg
    try:
        c.enter(); pg.evaluate("()=>window.__scene('garden')"); pg.wait_for_timeout(2500)
        def runs(ms):
            a = pg.evaluate("()=>window.__pxRuns()"); pg.wait_for_timeout(ms); return pg.evaluate("()=>window.__pxRuns()") - a
        n = runs(2000)
        chk("in the garden the pictures are not laid out again and again", n <= 4, f"{n} times in 2 s")
        # reading pixels back stalls a phone's graphics chip: the edge colour is read only after the view changed (27 Dec 2026)
        pg.evaluate("()=>{const x=document.getElementById('c').getContext('2d'),o=x.getImageData;window.__gid=0;x.getImageData=function(){window.__gid++;return o.apply(this,arguments);};}")
        n0 = pg.evaluate("()=>{window.__gid=0;window.__ev=new Set();window.__evT=setInterval(()=>window.__ev.add(window.__edgeView()[0]),100);return window.__edgeView()[1];}")
        pg.wait_for_timeout(3000); gid = pg.evaluate("()=>window.__gid"); views = pg.evaluate("()=>{clearInterval(window.__evT);return window.__ev.size;}")
        # it looks again a few times (2 pixels each) after the view moved, and once a minute (dusk, weather)
        chk("standing still, the game reads no pixels back from its picture", gid <= 8 * (views - 1) + 2 * max(0, 4 - n0), f"{gid} reads in 3 s, {views} views, {n0} reads before")
        pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(2500)
        n = runs(2000)
        chk("in the café neither", n <= 4, f"{n} times in 2 s")
        tops = []
        for spot in ("exit", None):
            if spot: pg.evaluate("()=>window.__cafeSpot('exit')")
            else: pg.evaluate("()=>window.__scene('cafe')")
            pg.wait_for_timeout(2600); tops.append(pg.evaluate("()=>Object.assign(window.__cafeSky(),{edge:document.querySelector('meta[name=theme-color]').content})"))
        chk("the sky behind the café's wall is never drawn, at the door or up by the bar", all(t["hidden"] for t in tops), str(tops))
        # where the whole room fits (390 x 844 at 2x), the view reaches above the beam: a strip of blue sky showed there
        chk("the top edge of the café is its wall, never a strip of sky", all(t["edge"].lower() != "#6fa6e3" for t in tops), str(tops))
        # the picture-book catalogue (26 Dec 2026) draws its scenes without pixel pictures: Ida's menu card has 58 of them
        pg.evaluate("()=>window.__townAt&&window.__townAt(9.5)"); pg.wait_for_timeout(300)
        c.point(*pg.evaluate("()=>window.__cafeSpot('menu')")); wait_text_fn(pg, lambda: pg.locator("#cfmM.show").count() == 1, 5000); pg.wait_for_timeout(600)
        chk("a card that opens still gets its pictures laid out", runs(10) >= 0 and pg.evaluate("()=>[...document.querySelectorAll('canvas[data-px]')].some(cv=>cv._g&&cv.getBoundingClientRect().width>0)"))
    finally:
        c.close()


JOURNEYS += [("D quiet frames", quiet_frames, DESKTOP), ("P quiet frames", quiet_frames, PHONE)]


# --- Quiz Show: the whole screen, answers stay at one height, keys, the result card (Sisi, 25 Dec 2026) ----------
def quiz_show(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    Q = lambda: pg.evaluate("()=>window.__quizShow()")
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        open_game(c, "quiz")
        chk("the cards on the café table open the Quiz Show", wait_seen(pg, c.btn("Play"), 12000) and seen(pg.locator("#quizM .qlogo")))
        vw, vh = pg.viewport_size["width"], pg.viewport_size["height"]; bb = pg.locator("#qBack").bounding_box()
        chk("the stage reaches every edge of the screen", bb["x"] <= 0 and bb["y"] <= 0 and bb["width"] >= vw and bb["height"] >= vh, str(bb))
        chk("nine topics, all on the screen", pg.locator("#quizM .qt").count() == 9 and all(seen(pg.locator("#quizM .qt").nth(i)) for i in range(9)))
        c.press(pg.locator("#quizM .qt", has_text="Science"))
        chk("a topic starts the countdown", wait_text_fn(pg, lambda: Q()["st"] == "count", 3000), str(Q()))
        tops = []; first = 0
        for i in range(8):
            if not wait_text_fn(pg, lambda: Q()["st"] == "q" and Q()["i"] == i, 9000): chk("question %d comes" % (i + 1), False, str(Q())); break
            a = Q()["a"]; o = pg.locator("#quizM .qopt"); tops.append(round(o.nth(0).bounding_box()["y"]))
            pick = (a + 1) % 3 if i == 0 else a
            if c.mobile: c.press(o.nth(pick))
            else: pg.keyboard.press("abc"[pick] if i % 2 else str(pick + 1))
            wait_text_fn(pg, lambda: Q()["st"] == "rev", 4000); fb = pg.locator("#quizM .qfb").inner_text()
            if i == 0: chk("a wrong answer says so and shows the right one", fb == "Wrong" and pg.locator("#quizM .qopt.right").count() == 1, fb)
            if i == 1: chk("a right answer brings points", fb.startswith("+1") and Q()["score"] >= 100, fb)
        chk("the answers never jump between questions", len(tops) == 8 and max(tops) - min(tops) <= 2, str(tops))
        chk("the end: points, 7 of 8 right, Again and Topics", wait_seen(pg, c.btn("Again"), 6000) and "7 of 8 right" in pg.locator("#quizM .qcard").inner_text() and seen(c.btn("Topics")))
        c.press(c.btn("Topics")); chk("Topics leads back to the choice", wait_seen(pg, c.btn("Play"), 3000))
        c.press(pg.locator("#qClose")); pg.wait_for_timeout(300); chk("the x closes it", not pg.locator("#quizM.show").count())
    finally:
        c.close()


JOURNEYS += [("D quiz show", quiz_show, DESKTOP), ("P quiz show", quiz_show, PHONE)]


def own_things(pw, chk, device):
    """Sisi, 25 Dec 2026: "Wo ist das alpaca Bett was André gekauft hat", "Mach es so dass man es intuitiver findet": a bought
    thing is shown to you, the tab "Mine" has them all, Mochi's bed stands in the garden. "Wenn man Lama nicht reitet sollte er nicht automatisch schlafen": only a tap on it sends him to sleep."""
    import json
    c = Ctx(pw, device); pg = c.pg
    me = uid("own")
    c.context.add_init_script("try{if(!localStorage.getItem('garden-coins-%s'))localStorage.setItem('garden-coins-%s',JSON.stringify({n:500,v:1,own:['fire','sofa','straw'],off:{fire:1}}));localStorage.setItem('garden-hour',sessionStorage.hour||'14')}catch(e){}" % (me, me))
    bed = lambda: pg.evaluate("()=>window.__abed()")
    led = lambda: wait_text_fn(pg, lambda: (pg.evaluate("()=>window.__ownAt()") or {}).get("seen"), 7000)
    vh = device["viewport"]["height"]
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Al")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(1200)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins()}")
        chk("no bed before you buy one", bed()["k"] == "")
        c.press(pg.get_by_role("button", name="Coins and shop")); pg.wait_for_timeout(300); pg.evaluate("()=>window.__catGo('abcld')"); pg.wait_for_timeout(300)
        c.press(pg.locator("#shopList .cpg.on .shi", has_text="Cloud bed").locator(".shb")); c.press(pg.locator("#shopM .cconf").get_by_role("button", name="Buy"))
        chk("buying the bed: the view glides to it", led() and 0 < pg.evaluate("()=>window.__ownBox('abcld')")[1] < vh, str(bed()))
        chk("the bed stands in the garden", bed()["k"] == "abcld" and pg.evaluate("()=>window.__big.free('abed',...window.__big.at('abed'))"), str(bed()))
        # everything you own in one tab
        c.press(pg.get_by_role("button", name="Coins and shop")); pg.wait_for_timeout(300); c.press(pg.locator(".cattab[data-k=mine]")); pg.wait_for_timeout(300)
        names = pg.locator("#shopList .cpg.on .ownT b").all_inner_texts()
        chk("Mine shows all you own, the newest first", names == ["Cloud bed", "Straw hat", "Sofa", "Campfire"], str(names))
        x = pg.locator("#shopNo").bounding_box(); chk("the x is on the screen", x["x"] + x["width"] <= device["viewport"]["width"], str(x))
        chk("what is put away says so", "Stored" in pg.locator(".ownT", has_text="Campfire").inner_text())
        c.press(pg.locator(".ownT", has_text="Campfire"))
        chk("a tap on it: out of the box, and you see it", led() and not pg.evaluate("()=>window.__arr.off().fire"))
        c.press(pg.get_by_role("button", name="Coins and shop")); pg.wait_for_timeout(300); c.press(pg.locator(".cattab[data-k=mine]")); pg.wait_for_timeout(300)
        c.press(pg.locator(".ownT", has_text="Straw hat"))
        chk("a hat: the wardrobe, open at the hats", wait_seen(pg, pg.get_by_text("Your wardrobe"), 4000) and pg.locator('.wxit[aria-label="Straw hat"]').count() == 1)
        c.press(pg.locator("#creator .mx")); pg.wait_for_timeout(500)
        c.press(pg.get_by_role("button", name="Coins and shop")); pg.wait_for_timeout(300); c.press(pg.locator(".cattab[data-k=mine]")); pg.wait_for_timeout(300)
        c.press(pg.locator(".ownT", has_text="Sofa"))
        chk("furniture: the cottage", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__sceneNow()") == "house", 5000))
        # the bed moves like the other garden things
        pg.evaluate("()=>window.__scene('garden')"); pg.wait_for_timeout(1500); pg.evaluate("()=>{window.__alpAt(60,230);window.__avAt(150,320)}"); pg.wait_for_timeout(1200)
        k = pg.evaluate("()=>{const c=document.getElementById('c');return c.getBoundingClientRect().width/(c.width/2)}")
        b0 = bed(); x, y = b0["at"]; pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600); pg.mouse.move(x - 14 * k, y - 24 * k, steps=8); pg.mouse.up(); pg.wait_for_timeout(400)
        b1 = bed(); chk("held, it lands where you let go", abs(b1["x"] - b0["x"] + 14) <= 8 and abs(b1["y"] - b0["y"] + 24) <= 8, str((b0, b1)))
        # he never sleeps by himself, not even at night beside his bed; your tap on the bed sends him there
        pg.wait_for_timeout(1500); pg.evaluate("()=>{sessionStorage.hour='23'}"); pg.reload(); pg.wait_for_timeout(3500); pg.evaluate("()=>window.__area('meadow')")
        pg.evaluate("()=>{const b=window.__abed();window.__alpAt(b.x-34,b.y+4);window.__avAt(b.x+44,b.y+14)}"); pg.wait_for_timeout(5000)
        b = bed(); chk("at night Mochi stays awake by himself", not b["in"] and not b["nap"] and b["x"] == b1["x"] and b["y"] == b1["y"], str(b))
        c.point(*bed()["at"]); chk("a tap on the bed: he walks there and sleeps", wait_text_fn(pg, lambda: bed()["in"], 9000), str(bed()))
        c.point(*pg.evaluate("()=>window.__garden(window.__abed().x+20,window.__abed().y+2)")); pg.wait_for_timeout(500)
        chk("another tap on the bed wakes him", not bed()["nap"] and not pg.evaluate("()=>window.__alpRiding()"), str(bed()))
        pg.wait_for_timeout(300); c.point(*bed()["at"]); chk("and one more sends him back", wait_text_fn(pg, lambda: bed()["in"], 9000), str(bed()))
        # André, 26 Dec 2026: "Das Alpaka Bett funktioniert nicht": left on the farm he never got through the gate; from his back nothing happened
        far = "()=>{const b=window.__abed();window.__avAt(b.x-44,b.y+26);window.__alpAt(%s)}"
        c.point(*bed()["at"]); pg.wait_for_timeout(400); pg.evaluate(far % "215,440"); pg.wait_for_timeout(900)
        c.point(*bed()["at"]); pg.wait_for_timeout(700); c.point(*bed()["at"])
        chk("from the farm he comes through the gate, tapping twice too", wait_text_fn(pg, lambda: bed()["in"], 15000), str(bed()))
        c.point(*bed()["at"]); pg.wait_for_timeout(400); pg.evaluate(far % "b.x-44,b.y+24"); pg.wait_for_timeout(700); c.point(*pg.evaluate("()=>window.__alpPt(0,-8)"))
        chk("on his back", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__alpRiding()"), 6000)); pg.wait_for_timeout(400)
        x, y = bed()["at"]; pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600); pg.mouse.up()
        chk("riding, a slow tap on the bed: you get off and he sleeps", wait_text_fn(pg, lambda: bed()["in"], 9000) and not pg.evaluate("()=>window.__alpRiding()"), str(bed()))
        pg.wait_for_timeout(1500); pg.reload(); pg.wait_for_timeout(3500); pg.evaluate("()=>window.__area('meadow')"); pg.wait_for_timeout(1000)
        chk("the nap goes on after coming back", bed()["in"], str(bed()))
        c.point(*pg.evaluate("()=>window.__garden(window.__abed().x-14,window.__abed().y-12)")); pg.wait_for_timeout(600)
        chk("asleep, a tap on him wakes him", not bed()["nap"] and not pg.evaluate("()=>window.__alpRiding()"), str(bed()))
        c.point(*pg.evaluate("()=>window.__alpPt(0,-8)"))
        chk("a tap on him: you ride", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__alpRiding()"), 9000), str(bed()))
        p0 = pg.evaluate("()=>window.__alpPt(0,0)"); pg.keyboard.down("ArrowLeft"); pg.wait_for_timeout(600); pg.keyboard.up("ArrowLeft")
        chk("and you get away from the bed", pg.evaluate("()=>window.__alpPt(0,0)")[0] < p0[0] - 10)
    finally:
        c.close()
    # a friend's garden: Sisi sees André's bed, also one bought long ago with nothing else saved
    c = Ctx(pw, device); pg = c.pg
    row = {"n": 5, "v": 9, "own": ["bench", "abroy"]}
    plant = {"p": [{"k": "tree", "x": 194, "y": 300, "t": int(time.time() * 1000) - 600000, "b": 0, "w": 0}], "v": 5}
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/uid-andre/x/coins']={path:'gardens/uid-andre/x/coins',data:%s};v['gardens/uid-andre/x/flora']={path:'gardens/uid-andre/x/flora',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (json.dumps(row), json.dumps(plant)))
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        ok = wait_text_fn(pg, lambda: bed()["k"] == "abroy", 8000); pg.wait_for_timeout(2500); b = bed()
        chk("a friend's bed is seen on a visit", ok, str(b))
        chk("it steps aside for the plant on its spot", abs(b["x"] - 194) + abs(b["y"] - 300) > 8 and pg.evaluate("()=>window.__big.free('abed',...window.__big.at('abed'))"), str(b))
        c.point(*b["at"]); pg.wait_for_timeout(600)
        chk("visiting changes nothing of theirs", bed()["k"] == "abroy" and not bed()["nap"] and pg.evaluate("()=>window.__store['gardens/uid-andre/x/coins'].data.own.length") == 2)
    finally:
        c.close()


JOURNEYS += [("D own things", own_things, DESKTOP), ("P own things", own_things, PHONE)]


# ---------- a somersault on the trampoline (Sisi, 25 Dec 2026: "auf dem Trampolin ein Salto") ----------
def trampoline(pw, chk, device):
    c = Ctx(pw, device); a = c.pg
    row = "gardens/%s/x/coins" % SISI   # both pages know that she owns the trampoline
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){const k='%s',o=v[k]||(v[k]={path:k,data:{n:20,own:[]}});o.data.own=(o.data.own||[]).concat('tramp');"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % row)
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(2500)
        a.evaluate("()=>{window.__firstSet&&window.__firstSet(9);const p=window.__big.anchor('tramp');window.__avAt(p[0]+30,p[1]+14)}"); a.wait_for_timeout(1500)
        T = lambda: a.evaluate("()=>window.__tramp()")
        c.point(*a.evaluate("()=>window.__trampSpot()"))
        chk("a tap and you bounce", wait_text_fn(a, lambda: T() and T()["n"] >= 2, 8000), str(T()))
        chk("just bouncing is no somersault", T()["fl"] == 0)
        # every picture of the next somersault, and a tap at a chosen moment of a bounce
        rec = "()=>{window.__po=[];clearInterval(window.__pi);window.__pi=setInterval(()=>{const t=%s;if(t)window.__po.push(t.st===1?t.q:t.st?'up':'off')},10)}"
        got = lambda pg: pg.evaluate("()=>window.__po.filter((v,i,l)=>v!==l[i-1])")
        def tap(cond):
            a.wait_for_function("()=>{const t=window.__tramp();return t&&(%s)}" % cond, timeout=8000, polling=8)
            if c.mobile: c.point(*a.evaluate("()=>window.__trampSpot()"))
            else: a.keyboard.press(" ")
        a.evaluate(rec % "(window.__tramp()||{}).pose")
        tap("t.h>=22&&t.t>.2&&t.t<.3")
        ok = wait_text_fn(a, lambda: "up" in got(a), 5000); g = [q for q in got(a) if isinstance(q, int)]
        chk("a tap in the air: all the way round, arms up at the end", ok and len(set(g)) >= 9 and (g == sorted(g) or g == sorted(g, reverse=True)), str(got(a)))
        a.wait_for_timeout(1500); chk("then the bouncing goes on, low again", T() is not None and T()["fl"] == 0 and T()["h"] <= 22, str(T()))
        tap("!t.fl&&(1-t.t)*t.d<.12"); first = wait_text_fn(a, lambda: T()["lv"] == 1 and T()["h"] >= 45, 1500)
        chk("a tap right at the bottom: a high jump", first, str(T()))
        tap("t.lv===1&&(1-t.t)*t.d<.12"); chk("hit it again: higher still", wait_text_fn(a, lambda: T()["lv"] == 2, 1500) and T()["h"] > 50, str(T()))
        a.wait_for_timeout(2600); chk("no tap: back to small bounces", T()["lv"] == 0 and T()["h"] <= 22, str(T()))
        # a friend in the same garden sees it too
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre&g=" + SISI); b.wait_for_timeout(3000)
        b.evaluate(rec % "window.__trampPeer()[0]"); a.bring_to_front()
        c.point(*a.evaluate("()=>window.__trampSpot()"))
        chk("a friend sees the somersault", wait_text_fn(b, lambda: "up" in got(b) and len({q for q in got(b) if isinstance(q, int)}) >= 9, 6000), str(got(b)))
        b.close(); a.bring_to_front()
        x, y = a.evaluate("()=>{const p=window.__big.anchor('tramp');return window.__garden(p[0]+40,p[1]+20)}"); c.point(x, y)
        chk("a tap beside it: you get off", wait_text_fn(a, lambda: T() is None, 3000), str(T()))
    finally:
        c.close()


JOURNEYS += [("D trampoline", trampoline, DESKTOP), ("P trampoline", trampoline, PHONE)]


# ---------- your animals (Sisi, 25 Dec 2026, André's wish) ----------
def animals(pw, chk, device):
    import json
    c = Ctx(pw, device); pg = c.pg; me = uid("pet")
    c.context.add_init_script("try{localStorage.setItem('garden-hour','14');if(!localStorage.getItem('garden-coins-%s'))localStorage.setItem('garden-coins-%s',JSON.stringify({n:1400,v:1,own:['lamb']}))}catch(e){}" % (me, me))
    P = lambda: {p["id"]: p for p in pg.evaluate("()=>window.__pets()")}
    coins = lambda: int(pg.locator("#coinN").inner_text().strip() or -1)
    def buy(name, key):
        c.press(pg.get_by_role("button", name="Coins and shop")); pg.wait_for_timeout(300); pg.evaluate("k=>window.__catGo(k)", key); pg.wait_for_timeout(300)
        c.press(pg.locator("#shopList .cpg.on .shi", has_text=name).locator(".shb")); c.press(pg.locator("#shopM .cconf").get_by_role("button", name="Buy"))
        wait_text_fn(pg, lambda: key in P(), 4000); wait_text_fn(pg, lambda: not pg.evaluate("()=>window.__ownAt()"), 9000)
    try:
        pg.goto(BASE + "?u=" + me)
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Mia")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1800); c.home(); pg.wait_for_timeout(800)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins();window.__alpAt(200,200);window.__avAt(120,312)}"); pg.wait_for_timeout(1200)
        buy("Puppy", "puppy"); pg.evaluate("()=>window.__avAt(120,312)")
        chk("a bought puppy is out, for 400 coins", set(P()) == {"lamb", "puppy"} and coins() == 1000, str((coins(), list(P()))))
        pg.evaluate("()=>window.__avAt(60,300)")
        chk("the puppy comes along", wait_text_fn(pg, lambda: abs(P()["puppy"]["x"] - 60) < 38 and abs(P()["puppy"]["y"] - 300) < 22, 6000), str(P().get("puppy")))
        chk("it has a coin for you", wait_text_fn(pg, lambda: P()["puppy"]["g"], 7000))
        n0 = coins(); c.point(*P()["puppy"]["g"]["at"])
        chk("a tap on it: five coins, once a day", wait_text_fn(pg, lambda: coins() == n0 + 5, 6000) and not P()["puppy"]["g"], str(coins()))
        pg.wait_for_timeout(4000); chk("no second one today", not P()["puppy"]["g"])
        pg.evaluate("()=>{window.__avAt(60,220);window.__petPut('lamb',170,300)}"); pg.wait_for_timeout(1500)
        c.point(*P()["lamb"]["at"]); chk("a tap on an animal: it hops", wait_text_fn(pg, lambda: P()["lamb"]["hop"], 1000))
        chk("the lamb's wool lies there", wait_text_fn(pg, lambda: P()["lamb"]["g"], 8000)); c.point(*P()["lamb"]["g"]["at"])
        chk("the wool goes into the crate", wait_text_fn(pg, lambda: "3" in str(pg.evaluate("()=>JSON.parse(localStorage.getItem('garden-veg-%s')||'{}').b" % me)), 8000), str(pg.evaluate("()=>Object.keys(localStorage)")))
        # hold and drag, then the box
        pg.evaluate("()=>{window.__avAt(60,220);window.__petPut('lamb',170,300)}"); pg.wait_for_timeout(1500)
        k = pg.evaluate("()=>{const c=document.getElementById('c');return c.getBoundingClientRect().width/(c.width/2)}")
        x, y = P()["lamb"]["at"]; pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600); pg.mouse.move(x - 20 * k, y - 10 * k, steps=6); pg.mouse.up(); pg.wait_for_timeout(300)
        l = P()["lamb"]; chk("held and dragged, it stays there", abs(l["x"] - 150) < 6 and abs(l["y"] - 290) < 6, str(l))
        x, y = l["at"]; pg.mouse.move(x, y); pg.mouse.down(); pg.wait_for_timeout(600); pg.mouse.move(x, y + 30, steps=4); b = pg.locator("#binBox").bounding_box()
        pg.mouse.move(b["x"] + b["width"] / 2, b["y"] + b["height"] / 2, steps=6); pg.mouse.up(); pg.wait_for_timeout(900)
        chk("into the box: put away", set(P()) == {"puppy"}, str(list(P())))
        # never more than two
        buy("Hen", "hen"); buy("Hedgehog", "hog")
        chk("a third one: the longest out goes into the box", set(P()) == {"hen", "hog"}, str(list(P())))
        # the hen lays in her nest while you look (Sisi, 26 Dec 2026)
        veg = lambda: pg.evaluate("()=>(JSON.parse(localStorage.getItem('garden-veg-%s')||'{}').b||{}).egg||0" % me)
        pg.evaluate("()=>window.__avAt(150,690)")
        chk("a new hen lays an egg into her nest", wait_text_fn(pg, lambda: (P()["hen"]["g"] or {}).get("n") == 1, 20000), str(P()["hen"])); pg.wait_for_timeout(2500)   # the view arrives
        c.point(*P()["hen"]["nest"]); chk("a tap: the egg is in the crate", wait_text_fn(pg, lambda: veg() == 1 and not P()["hen"]["g"], 8000), str((veg(), P()["hen"])))
        pg.evaluate("()=>window.__avAt(150,690)"); pg.wait_for_timeout(6000); chk("the next one takes hours", not P()["hen"]["g"] and not P()["hen"]["sit"], str(P()["hen"]))
        pg.evaluate("()=>{window.__petSkip=2}"); chk("two days later: she sits down again", wait_text_fn(pg, lambda: P()["hen"]["sit"], 15000), str(P()["hen"])); chk("two days later: three eggs, never more", wait_text_fn(pg, lambda: (P()["hen"]["g"] or {}).get("n") == 3, 30000), str(P()["hen"])); pg.wait_for_timeout(2500)
        c.point(*P()["hen"]["nest"]); chk("one tap takes all three", wait_text_fn(pg, lambda: veg() == 4, 8000), str(veg())); pg.evaluate("()=>{window.__petSkip=0}")
        x0 = P()["hog"]["x"], P()["hog"]["y"]; chk("the hedgehog is awake by day and walks about", wait_text_fn(pg, lambda: P()["hog"]["mv"] or (P()["hog"]["x"], P()["hog"]["y"]) != x0, 12000), str(P()["hog"]))
        c.press(pg.get_by_role("button", name="Coins and shop")); pg.wait_for_timeout(300); c.press(pg.locator(".cattab[data-k=mine]")); pg.wait_for_timeout(300)
        chk("Mine says who is stored", "Stored" in pg.locator(".ownT", has_text="Puppy").inner_text() and "Stored" not in pg.locator(".ownT", has_text="Hen").inner_text())
        c.press(pg.locator(".ownT", has_text="Puppy")); pg.wait_for_timeout(600)
        chk("a tap brings the puppy out, the hen rests", set(P()) == {"hog", "puppy"}, str(list(P())))
        pg.reload(); pg.wait_for_timeout(3500); chk("still so after a reload", set(P()) == {"hog", "puppy"}, str(list(P())))
    finally:
        c.close()
    # a friend sees them, presents are not theirs
    c = Ctx(pw, device); pg = c.pg
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){v['gardens/uid-andre/x/coins']={path:'gardens/uid-andre/x/coins',data:%s};"
                              "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % json.dumps({"n": 5, "v": 9, "own": ["lamb", "kitty", "bunny"], "off": {"lamb": 1}}))
    try:
        pg.goto(BASE + "?u=" + SISI + "&g=uid-andre"); pg.wait_for_timeout(3000)
        chk("a friend's animals are out on a visit", wait_text_fn(pg, lambda: set(P()) == {"kitty", "bunny"}, 8000), str(list(P())))
        pg.wait_for_timeout(5000); chk("their presents are not for visitors", not any(p["g"] for p in P().values()))
    finally:
        c.close()


JOURNEYS += [("D animals", animals, DESKTOP), ("P animals", animals, PHONE)]


# ---------- riding out into the forest (André's wish, Sisi 25 Dec 2026): three finds, one per ride ----------
def ride_out(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    R = lambda: pg.evaluate("()=>window.__ride()")
    F = lambda: pg.evaluate("()=>window.__forest_t()")
    put = lambda x, y: (pg.evaluate(f"()=>window.__forestPut({x},{y})"), pg.wait_for_timeout(250))
    beside = lambda f, d=60: next(([f["x"] + a, f["y"] + b] for a, b in ((-d, 0), (d, 0), (0, d), (0, -d), (-40, 30), (40, 30), (40, -30), (-40, -30)) if pg.evaluate(f"()=>window.__forestFree({f['x'] + a},{f['y'] + b})")), [f["x"], f["y"] + 20])
    def go(x, y):   # tap only once the view stands still, it glides after a jump
        at = lambda: pg.evaluate(f"()=>window.__forestAt({x},{y})")
        q = at()
        for _ in range(25):
            pg.wait_for_timeout(120); n = at()
            if n == q: break
            q = n
        c.point(*q)
    try:
        c.enter(); c.home(); pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__townAt&&window.__townAt(2)}")
        pg.evaluate("()=>window.__area('meadow')"); pg.wait_for_timeout(1500)
        btn = pg.get_by_role("button", name="Ride out")
        chk("on foot there is no Ride out button", not seen(btn))
        c.point(*pg.evaluate("()=>window.__alpSpot()")); wait_text_fn(pg, lambda: R()["riding"], 6000)
        chk("on Mochi it stands where the tulip was", wait_seen(pg, btn, 3000) and not seen(pg.locator("#bPlant")))
        c.press(btn); chk("it takes both of you to the forest, a find waits", wait_text_fn(pg, lambda: F()["room"] and R()["riding"] and R()["f"], 9000), str(R()))
        pg.evaluate("()=>window.__forestCalm(true)"); pg.wait_for_timeout(1500)
        sp = pg.evaluate("()=>window.__rideSpots()"); chk("many places for the finds", sp["sniff"] > 25 and sp["duck"] > 8, str(sp))
        # Mochi smells a plant
        f = pg.evaluate("()=>window.__rideSet('sniff')"); put(*beside(f)); go(f["x"], f["y"])
        chk("ride to where it smells: Mochi digs", wait_text_fn(pg, lambda: R()["f"]["ph"] == "dig", 6000), str(R()))
        chk("and finds a wild plant for the garden", wait_text_fn(pg, lambda: sum(R()["s"].values()) == 1 and R()["rd"] == 1, 5000), str(R()))
        # the fox
        n0 = pg.evaluate("()=>window.__veg_state().coins"); pg.evaluate("()=>window.__rideSet('fox')"); put(110, 650); pg.wait_for_timeout(300); go(142, 640)
        chk("ride up to the fox: it runs", wait_text_fn(pg, lambda: R()["f"]["ph"] == "go", 5000), str(R()))
        for _ in range(60):
            r = R()
            if r["f"]["ph"] != "go": break
            pg.evaluate("([x,y])=>window.__forestPut(x,y)", [r["f"]["x"], r["f"]["y"]]); pg.wait_for_timeout(120)
        chk("right beside it: it drops the purse", R()["f"]["ph"] in ("flee", "gone") and R()["rd"] == 2 and pg.evaluate("()=>window.__veg_state().coins") >= n0 + 8, str(R()))
        # off and on again
        put(120, 640); pg.wait_for_timeout(300); go(120, 626)
        chk("a tap on yourself: off, Mochi waits", wait_text_fn(pg, lambda: R()["wait"] and not R()["riding"], 3000), str(R()))
        go(120, 632); chk("a tap on Mochi: on again", wait_text_fn(pg, lambda: R()["riding"], 4000), str(R()))
        # the duckling
        f = pg.evaluate("()=>window.__rideSet('duck')"); put(*beside(f, 40)); go(f["x"], f["y"])
        chk("ride to the duckling: it hops up", wait_text_fn(pg, lambda: R()["duck"], 7000), str(R()))
        pg.evaluate("()=>window.__scene('garden')")
        chk("home again: you still ride, the duckling behind you", wait_text_fn(pg, lambda: not F()["room"], 5000) and R()["riding"] and R()["duck"], str(R()))
        pg.wait_for_timeout(700); pg.evaluate("()=>window.__area('meadow')"); pg.wait_for_timeout(500)
        c.point(*pg.evaluate("()=>window.__alpSpot()")); chk("get off: it swims on your pond", wait_text_fn(pg, lambda: not R()["duck"] and R()["pond"], 5000), str(R()))
        # sow the wild plant
        c.press(pg.get_by_role("button", name="Plant", exact=True)); w = pg.locator("#vegL button:is([data-k=bell],[data-k=fern],[data-k=glow])")
        chk("the wild plant is in the seed card, free", wait_seen(pg, w.first, 3000) and w.count() == 1 and "x1" in w.first.inner_text(), str(w.count()))
        c0 = pg.evaluate("()=>window.__veg_state().coins"); c.press(w.first); pg.wait_for_timeout(1200)
        c.press(c.btn("Plant it here"))
        chk("sown on the meadow, nothing paid, none left", wait_text_fn(pg, lambda: any(q["k"] in ("bell", "fern", "glow") for q in pg.evaluate("()=>window.__flora_state().plants")), 9000) and not sum(R()["s"].values()) and pg.evaluate("()=>window.__veg_state().coins") >= c0, str(R()))
        pg.wait_for_timeout(1500); row = pg.evaluate("()=>{const k=Object.keys(window.__store).find(k=>/x\\/flora$/.test(k)&&window.__store[k].data.d>0);return k&&window.__store[k].data}")
        chk("plant and duckling are saved", row and row["p"] and row["p"][0]["k"] in ("bell", "fern", "glow"), str(row))
        pg.evaluate("()=>window.__rideNow()"); pg.evaluate("()=>window.__scene('forest')"); wait_text_fn(pg, lambda: F()["room"], 6000)
        chk("after three finds today just the ride", R()["riding"] and R()["f"] is None and R()["rd"] == 3, str(R()))
        pg.evaluate("()=>window.__scene('cafe')"); pg.wait_for_timeout(1500)
        chk("on to the café: Mochi is home", not R()["riding"], str(R()))
        chk("no errors", not c.errs if hasattr(c, "errs") else True, str(getattr(c, "errs", "")))
    finally:
        c.close()


JOURNEYS += [("D ride out", ride_out, DESKTOP), ("P ride out", ride_out, PHONE)]


def dive_play(pg, tap, upto=40):
    """Duck Dive: throws whenever the hand is where the duck can hop to next; on top it dives by itself."""
    t0 = time.time()
    while time.time() - t0 < 60 and upto > 0:
        r = pg.wait_for_function("()=>{const d=__dive();if(!d||d.ph==='end'||d.ph==='fall')return 'x';if(d.ph==='up'&&d.mine&&!d.busy&&d.n&&d.dh+20<=d.mark&&d.mark<=d.dh+36)return 'u';return 0}", timeout=30000, polling=8).json_value()
        if r == "x": break
        tap(); upto -= 1; pg.wait_for_timeout(130)


def pool_dive(pw, chk, device):
    # Sisi (25 Dec 2026): a mini game at the pool, in its own window: you bounce and throw arrows, the duck climbs them and dives in
    c = Ctx(pw, device, temp=8); pg = c.pg
    D = lambda: pg.evaluate("()=>window.__dive()")
    ph = lambda: (D() or {}).get("ph")
    coins = lambda: int(pg.evaluate("()=>document.querySelector('#coinN').textContent"))
    try:
        c.enter(); c.home(); pg.evaluate("()=>{window.__noGroundCoins();window.__avAt(118,330)}"); pg.wait_for_timeout(1200)
        n0 = coins()
        c.point(*pg.evaluate("()=>window.__diveSpot()"))
        play = lambda p: p.locator("#giftCard").get_by_role("button", name="Play")
        chk("a tap on the pool's duck asks first", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__diveAsk()") == "Wanna play?", 3000) and D() is None)
        c.press(play(pg))
        chk("and Play opens the window", wait_text_fn(pg, lambda: ph() == "up", 5000) and pg.locator("#dvM").is_visible(), str(D()))
        box = pg.locator("#dvCv").bounding_box(); vw = pg.evaluate("()=>[innerWidth,innerHeight]")
        chk("it fills the whole screen", box["x"] <= 0 and box["y"] <= 0 and box["width"] >= vw[0] and box["height"] >= vw[1], str(box))
        chk("twelve arrows are there", pg.get_by_label("12 arrows left").is_visible())
        tap = lambda: c.point(200, 300)
        dive_play(pg, tap)
        chk("every arrow makes the bounces higher", D()["peak"] > 200, str(D()))
        chk("the duck climbed the arrows and dived into the pool", wait_text_fn(pg, lambda: (D() or {}).get("win", -1) >= 0 and ph() == "end", 4000), str(D()))
        higher = pg.locator("#dvM").get_by_role("button", name="Next"); again = pg.get_by_role("button", name="Again")
        chk("then the coins show and you can play again", wait_text_fn(pg, lambda: higher.is_visible() and pg.locator("#dvPts").is_visible(), 6000))
        chk("the dive paid coins", 4 <= coins() - n0 <= 16, f"{n0} -> {coins()}")
        c.press(higher)
        chk("the next tower comes", wait_text_fn(pg, lambda: ph() == "up" and D()["n"] == 12, 5000) and D()["lv"] == 1, str(D()))
        chk('the first bounces are low', D()['peak'] < 60, str(D()))
        for _ in range(12):   # all arrows thrown just out of the duck's reach: nothing to climb on
            pg.wait_for_function("()=>{const d=__dive();return !d||d.ph!=='up'||!d.busy&&d.mark>d.dh+41}", timeout=9000, polling=8); tap(); pg.wait_for_timeout(420)
        n1 = coins()
        chk("without an arrow in reach the round just ends", wait_text_fn(pg, lambda: ph() == "end" and again.is_visible(), 9000), str(D()))
        chk("and pays nothing", coins() == n1 and pg.locator("#dvPts").is_hidden())
        c.press(pg.locator("#dvX")); pg.wait_for_timeout(300)
        chk("the × leads back to the garden", D() is None and pg.locator("#dvM").is_hidden() and pg.locator("#barB").is_visible())
        # Sisi (26 Dec 2026): she could not get in: the bubble took no tap, and with the pool moved to the left the duck did nothing
        sc = pg.evaluate("()=>(__garden(10,0)[0]-__garden(0,0)[0])/10")
        def opens(dx=0, dy=0):
            q = pg.evaluate("()=>window.__diveSpot()"); c.point(q[0] + dx * sc, q[1] + dy * sc)
            if not wait_text_fn(pg, lambda: play(pg).is_visible(), 1500): return False
            c.press(play(pg)); ok = wait_text_fn(pg, lambda: ph() == "up", 2500)
            if ok: c.press(pg.locator("#dvX")); pg.wait_for_timeout(300)
            return ok
        # Sisi (28 Dec 2026): only the duck itself, jumping in must not be disturbed
        for dx, dy in ((3, -17), (17, 0), (24, -10)):
            pg.evaluate("()=>window.__poolPut(140,372)"); pg.wait_for_timeout(700)
            pg.evaluate("()=>window.__diveSpot()"); chk(f"a tap in the water beside the duck asks nothing {dx},{dy}", not opens(dx, dy) and D() is None)
        pg.evaluate("()=>window.__poolPut(140,372)"); pg.wait_for_timeout(700)
        c.point(*pg.evaluate("()=>window.__diveSpot()")); wait_text_fn(pg, lambda: play(pg).is_visible(), 2000)
        q = pg.evaluate("()=>window.__diveSpot()"); c.point(q[0] + 20 * sc, q[1] - 8 * sc)
        chk("a tap beside closes the question and you jump into the pool", wait_text_fn(pg, lambda: pg.evaluate("()=>window.__pool().swim"), 6000) and not play(pg).is_visible() and D() is None, str(pg.evaluate("()=>window.__pool()")))
        pg.evaluate("()=>{window.__poolPut(60,270);window.__avAt(60,270)}"); pg.wait_for_timeout(1200)
        chk("and the duck from far away", opens())
        # Sisi (30 Dec 2026): "nicht so einfach die Ente zu klicken": a finger may land well beside it
        for dx, dy in ((-11, 0), (11, 0), (0, -10), (0, 8)):
            chk(f"a finger a little off still means the duck {dx},{dy}", opens(dx, dy))
        q = pg.evaluate("()=>window.__big.screen('pool')"); pg.mouse.move(*q); pg.mouse.down(); pg.wait_for_timeout(1300)
        pg.mouse.move(q[0] - 60 * sc, q[1], steps=5); pg.mouse.move(q[0] - 126 * sc, q[1], steps=5); pg.wait_for_timeout(200); pg.mouse.up(); pg.wait_for_timeout(500)
        chk("and with the pool on the other side of the garden", pg.evaluate("()=>window.__big.at('pool')[0]") < -100 and opens())
    finally:
        c.close()


def pool_dive_two(pw, chk, device):
    c = Ctx(pw, device, temp=8); a = c.pg
    D = lambda p: p.evaluate("()=>window.__dive()") or {}
    try:
        a.goto(BASE + "?u=" + SISI); a.wait_for_timeout(3000)
        b = a.context.new_page(); b.goto(BASE + "?u=uid-andre&g=" + SISI); b.wait_for_timeout(4000)
        if b.get_by_placeholder("Your name").is_visible():
            b.get_by_placeholder("Your name").fill("André"); b.get_by_role("button", name="Boy").click(); b.get_by_role("button", name="Into the garden").click()
            b.wait_for_timeout(800); b.evaluate("s=>{window.__firstSet&&window.__firstSet(9)}", SISI)
        a.bring_to_front(); a.evaluate("()=>window.__avAt(118,330)"); a.wait_for_timeout(1000)
        a.mouse.click(*a.evaluate("()=>window.__diveSpot()")); a.locator("#giftCard").get_by_role("button", name="Play").click(); wait_text_fn(a, lambda: D(a).get("ph") == "up", 5000)
        b.bring_to_front(); b.evaluate("()=>window.__avAt(100,340)"); b.wait_for_timeout(1500)
        b.mouse.click(*b.evaluate("()=>window.__diveSpot()")); b.wait_for_timeout(400)
        chk("the question says who is playing", b.evaluate("()=>window.__diveAsk()").startswith("Wanna play with "), b.evaluate("()=>window.__diveAsk()"))
        b.locator("#giftCard").get_by_role("button", name="Play").click()
        chk("the friend taps the duck too and they play together", wait_text_fn(b, lambda: not D(b).get("own", True) and D(b).get("mate") and D(a).get("mate"), 12000), f"{D(a)} {D(b)}")
        chk("only one of the two may throw", D(a).get("mine") != D(b).get("mine"), f"{D(a)} {D(b)}")
        used = {"a": 0, "b": 0}
        for _ in range(6):   # in turns: whoever's turn it is throws
            who, pg = ("a", a) if D(a).get("mine") else ("b", b)
            n = D(a).get("n", 0); pg.bring_to_front(); dive_play(pg, lambda: pg.mouse.click(300, 300), 1)
            if D(a).get("ph") != "up": break
            wait_text_fn(a, lambda: D(a).get("n", 0) < n, 3000); used[who] += D(a).get("n", 0) < n; a.wait_for_timeout(500)
        chk("both threw arrows, one after the other", used["a"] >= 1 and used["b"] >= 1, str(used))
        chk("both see the same arrows", wait_text_fn(b, lambda: D(a).get("st") == D(b).get("st"), 3000), f"{D(a)} {D(b)}")
        for _ in range(14):   # on to the dive
            if D(a).get("ph") == "end" or not D(a): break
            pg = a if D(a).get("mine") else b; pg.bring_to_front(); dive_play(pg, lambda: pg.mouse.click(300, 300), 1); a.wait_for_timeout(500)
        chk("the dive ends the round for both", wait_text_fn(b, lambda: D(a).get("ph") == "end" and D(b).get("ph") == "end", 8000), f"{D(a)} {D(b)}")
        a.bring_to_front(); a.locator("#dvM").get_by_role("button", name=re.compile("Again|Next")).click()
        chk("the next tower takes the friend along", wait_text_fn(b, lambda: D(b).get("ph") == "up" and D(b).get("mate") and D(b).get("n") == 12 and D(a).get("mate"), 8000), f"{D(a)} {D(b)}")
        a.keyboard.press("Escape")
        chk("one leaves, the round is over for both", wait_text_fn(b, lambda: not D(b), 5000), str(D(b)))
    finally:
        c.close()


def pool_green(pw, chk, device):
    # Sisi (28 Dec 2026): the pool turns green when nobody looks after it, the mini game cleans it
    c = Ctx(pw, device, temp=8); pg = c.pg
    care = lambda d=None: pg.evaluate("d=>window.__poolCare(d===null?undefined:d)", d)
    D = lambda: pg.evaluate("()=>window.__dive()") or {}
    def play():
        c.point(*pg.evaluate("()=>window.__diveSpot()")); b = pg.locator("#giftCard").get_by_role("button", name="Play"); wait_text_fn(pg, lambda: b.is_visible(), 2000)
        q = pg.evaluate("()=>window.__diveAsk()"); c.press(b); wait_text_fn(pg, lambda: D().get("ph") == "up", 5000); return q
    try:
        c.enter(); c.home(); pg.evaluate("()=>{window.__noGroundCoins();window.__avAt(118,330)}"); pg.wait_for_timeout(1200)
        chk("a new pool is clean and its days start to count", care()["green"] == 0 and care()["day"] > 20000, str(care()))
        chk("day by day it gets greener", [care(d)["green"] for d in (0, 1, 2, 3, 4, 5, 30)] == [0, 0, 1, 2, 2, 3, 3])
        q = play(); chk("the question is the same, green or not", q == "Wanna play?", q)
        chk("the water in the game is green too", care()["game"] == 3)
        for _ in range(12):
            pg.wait_for_function("()=>{const d=__dive();return !d||d.ph!=='up'||!d.busy&&d.mark>d.dh+41}", timeout=9000, polling=8); c.point(200, 300); pg.wait_for_timeout(420)
        chk("a round without a dive makes it a step cleaner", wait_text_fn(pg, lambda: D().get("ph") == "end", 9000) and care()["green"] == 2, str(care()))
        c.press(pg.locator("#dvX")); pg.wait_for_timeout(300); play(); dive_play(pg, lambda: c.point(200, 300))
        chk("a dive makes it clean", wait_text_fn(pg, lambda: D().get("ph") == "end" and D()["win"] >= 0 and care()["green"] == 0 and care()["game"] == 0, 9000), f"{D()} {care()}")
        chk("and it is saved", wait_text_fn(pg, lambda: pg.evaluate("n=>Object.keys(window.__store).some(k=>/x\\/coins$/.test(k)&&(window.__store[k].data.pg||{}).pool===n)", care()["day"]), 5000))
    finally:
        c.close()


JOURNEYS += [("P pool green", pool_green, PHONE), ("D pool dive", pool_dive, DESKTOP), ("P pool dive", pool_dive, PHONE), ("D pool dive two", pool_dive_two, DESKTOP)]


def smithy(pw, chk, device):
    """The smithy in the forest camp (25 Dec 2026): gather sticks and stones, build it, forge a spear that never misses."""
    c = Ctx(pw, device); pg = c.pg
    S = lambda: pg.evaluate("()=>window.__smith()")
    F = lambda: pg.evaluate("()=>window.__forest_t()")
    put = lambda x, y: (pg.evaluate(f"()=>window.__forestPut({x},{y})"), pg.wait_for_timeout(700))
    tap = lambda: c.point(*pg.evaluate("()=>window.__smithSpot()"))
    row = lambda: pg.evaluate("()=>{const k=Object.keys(window.__store).find(k=>/x\\/forest$/.test(k));return k?window.__store[k].data:{}}")
    try:
        c.enter(); pg.evaluate("()=>window.__townAt(13)"); c.menu(); c.press(pg.locator(".wml", has_text="Forest"))
        if not wait_text_fn(pg, lambda: F()["room"], 20000):
            chk("in the forest", False); return
        pg.evaluate("()=>window.__forestCalm(true)"); pg.wait_for_timeout(1500)
        chk("three sticks and three stones lie about", wait_text_fn(pg, lambda: sorted(f["k"] for f in S()["finds"]) == ["sn"] * 3 + ["st"] * 3, 5000), str(S()))
        f = S()["finds"][0]; put(f["x"] + (-22 if f["x"] > 120 else 22), f["y"])
        c.point(*pg.evaluate(f"()=>window.__forestAt({f['x']},{f['y'] - 3})"))
        chk("tap one: you walk over and it is in your basket", wait_text_fn(pg, lambda: S()[f["k"]] >= 1, 6000), str(S()))
        put(92, 214); pg.evaluate("()=>window.__smithSet({st:0,sn:0})"); tap(); pg.wait_for_timeout(2500)
        chk("with nothing in the basket nothing is built", S()["ss"] + S()["sg"] == 0, str(S()))
        pg.evaluate("()=>window.__smithSet({st:4,sn:7})"); tap()
        chk("what you carry goes into the building, no more than it needs", wait_text_fn(pg, lambda: [S()[k] for k in ("ss", "sg", "st", "sn")] == [4, 6, 0, 1], 6000) and not S()["built"], str(S()))
        pg.evaluate("()=>window.__smithSet({st:3})"); tap()
        chk("six sticks and six stones: the smithy stands", wait_text_fn(pg, lambda: S()["built"], 6000), str(S()))
        for i in range(3):
            pg.wait_for_timeout(700); tap()
            if i == 1: chk("two strokes are not a spear yet, nothing is used up", wait_text_fn(pg, lambda: S()["forge"] == 2, 3000) and S()["fs"] == 0 and S()["st"] == 1, str(S()))
        chk("three strokes: a stick and a stone are a spear", wait_text_fn(pg, lambda: S()["fs"] == 1, 4000) and S()["st"] == 0 and S()["sn"] == 0, str(S()))
        chk("it is saved", wait_text_fn(pg, lambda: row().get("fs") == 1 and row().get("ss") == 6, 5000), str(row()))
        # the forged one goes first, and the animal can't jump aside
        pg.evaluate("()=>window.__forestCalm(false)"); before = F()["spears"]; hit = False
        for _ in range(6):
            pg.evaluate("()=>window.__forestNear('animal')"); pg.wait_for_timeout(250); a = pg.evaluate("()=>window.__forestSpot('animal')")
            if a: c.point(*a)
            hit = wait_text_fn(pg, lambda: S()["fs"] == 0, 1500)
            if hit: break
        chk("the forged spear flies first and hits", hit and wait_text_fn(pg, lambda: F()["boar"] + F()["rabbit"] == 1, 4000) and F()["spears"] == before, str(F()))
        put(92, 214); pg.evaluate("()=>window.__smithSet({st:5,sn:5,fd:3})"); tap(); pg.wait_for_timeout(2500)
        chk("three a day: then the forge rests", S()["forge"] is None and S()["st"] == 5, str(S()))
    finally:
        c.close()


JOURNEYS += [("D smithy", smithy, DESKTOP), ("P smithy", smithy, PHONE)]


# ---------- over the hedge and the pond (wishes of 25 Dec 2026): a tap on the other side takes you there with a leap ----------
def leap_over(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    L = lambda p=None: (p or pg).evaluate("()=>window.__leap()")
    put = lambda x, y: (pg.evaluate("p=>window.__avAt(...p)", [x, y]), pg.wait_for_timeout(700))
    def tap(x, y):
        n = L()["n"]; c.point(*pg.evaluate("p=>window.__garden(...p)", [x, y])); pg.wait_for_timeout(150)
        wait_text_fn(pg, lambda: not L()["go"] and not L()["on"], 9000); l = L(); return l, l["n"] - n
    near = lambda l, x, y: abs(l["x"] - x) < 4 and abs(l["y"] - y) < 4
    def push(x, y, key, ms=900):
        put(x, y); n = L()["n"]; pg.keyboard.down(key); pg.wait_for_timeout(ms); pg.keyboard.up(key); pg.wait_for_timeout(700); l = L(); return l, l["n"] - n
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins&&window.__noGroundCoins()}")
        b = c.context.new_page(); b.goto(BASE + "?u=uid-andre&g=" + SISI); b.wait_for_timeout(2500)
        b.evaluate("()=>{window.__pk=0;setInterval(()=>{window.__pk=Math.max(window.__pk,...window.__leapPeer())},16)}"); pg.bring_to_front()
        put(90, 600); l, n = tap(121, 540)
        chk("from the farm a tap on the jetty: one leap over the water, then you fish", l["dock"] and n == 1 and pg.evaluate("()=>window.__fishPh()") in ("cast", "wait"), str((l, n)))
        chk("a friend sees the leap", wait_text_fn(b, lambda: b.evaluate("()=>window.__pk") > 12, 3000), str(b.evaluate("()=>window.__pk"))); b.close(); pg.bring_to_front()
        l, n = tap(80, 600); chk("from the jetty a leap back to the bank", n == 1 and near(l, 80, 600), str((l, n)))
        put(92, 430); l, n = tap(92, 370); chk("a tap behind the hedge: over it in one leap", n == 1 and near(l, 92, 370), str((l, n)))
        put(60, 460); l, n = tap(60, 410); chk("a tap into the hedge means its other side", n == 1 and l["y"] < 400, str((l, n)))
        put(120, 380); l, n = tap(122, 455); chk("a tap behind the gate: you get there", near(l, 122, 455), str((l, n)))
        if not c.mobile:
            l, n = push(120, 600, "ArrowUp"); chk("keys: walking on against the water leaps onto the jetty", n == 1 and l["dock"], str((l, n)))
            l, n = push(120, 545, "ArrowDown", 1000); chk("keys: and from its end to the other bank", n == 1 and l["y"] > 580, str((l, n)))
            l, n = push(60, 388, "ArrowDown", 700); chk("keys: over the hedge", n == 1 and l["y"] > 416, str((l, n)))
        # on Mochi
        pg.evaluate("()=>{window.__avAt(90,330);window.__alpAt(70,330)}"); pg.wait_for_timeout(700)
        c.point(*pg.evaluate("()=>window.__garden(70,318)")); wait_text_fn(pg, lambda: L()["ride"], 5000); pg.wait_for_timeout(300)
        l, n = tap(75, 470); chk("riding Mochi over the hedge", l["ride"] and n == 1 and near(l, 75, 470), str((l, n)))
        put(120, 505); l, n = tap(120, 605); chk("riding Mochi over the pond", l["ride"] and n == 1 and near(l, 120, 605), str((l, n)))
        # the courtyard's wall is no hedge: through its gate
        pg.evaluate("()=>{window.__gstyle.give('gszh');window.__gstyle.use('gszh')}"); pg.wait_for_timeout(900)
        put(92, 430); l, n = tap(92, 372); chk("Chinese Courtyard: the way goes through the gate", n == 0 and l["y"] < 400, str((l, n)))
    finally:
        c.close()


JOURNEYS += [("D leap over", leap_over, DESKTOP), ("P leap over", leap_over, PHONE)]


# --- New Year's Eve: fireworks over the garden (26 Dec 2026; 10-nye.js) ---
def new_year(pw, chk, device):
    c = Ctx(pw, device, season="winter"); pg = c.pg
    c.context.add_init_script("try{localStorage.setItem('garden-hour','22');localStorage.setItem('garden-nye','1')}catch(e){}")
    N = lambda o=None: pg.evaluate("o=>window.__nye(o)", o)
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        o = N(); chk("that night home opens at the house under the sky, not on the farm", o["camY"] == 0 and o["area"] == "garden" and o["looked"] == "eve", str(o))
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__area('farm')}"); pg.wait_for_timeout(500)
        o = N("home"); chk("only once: coming home again keeps the farm", o["area"] == "farm" and o["camY"] > 300, str(o))
        pg.evaluate("()=>localStorage.setItem('garden-hour','23.9')"); pg.wait_for_timeout(300)
        o = N("home"); chk("round midnight it opens under the sky once more", o["area"] == "garden" and o["camY"] == 0 and o["looked"] == "mid", str(o))
        pg.evaluate("()=>{localStorage.setItem('garden-hour','22');window.__area('garden')}"); pg.wait_for_timeout(800)
        chk("New Year's Eve at night: fireworks are on in the garden", N()["on"], str(N()))
        chk("rockets go up and burst by themselves", wait_text_fn(pg, lambda: N()["n"] >= 1, 8000), str(N()))
        xs = []
        for _ in range(8):
            xs += N("go")["xs"]; pg.wait_for_timeout(150)
        o = N(); bad = [x for x in xs if o["W"] * .32 < x < o["W"] * .68 or (o["tree"] is not None and abs(x - o["tree"]) < 74)]
        chk("never behind the garden's name or in front of the treehouse", xs and not bad, str((bad, o["tree"], o["W"])))
        pg.evaluate("()=>localStorage.setItem('garden-hour','14')"); pg.wait_for_timeout(600)
        chk("by day: none", not N()["on"] and wait_text_fn(pg, lambda: N()["live"] == 0, 2000), str(N()))
        pg.evaluate("()=>{localStorage.setItem('garden-hour','22');localStorage.setItem('garden-nye','0')}"); pg.wait_for_timeout(600)
        chk("another night of the year: none", not N()["on"], str(N()))
        pg.evaluate("()=>window.__area('farm')"); pg.wait_for_timeout(300)
        o = N("home"); chk("and home opens on the farm as always", o["area"] == "farm" and o["camY"] > 300, str(o))
    finally:
        c.close()


JOURNEYS += [("D new year", new_year, DESKTOP), ("P new year", new_year, PHONE)]


# ---------- one way of moving everywhere (Sisi, 26 Dec 2026): near = walk, far = one jump, double tap and space jump, in every place ----------
def jump_everywhere(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    L = lambda: pg.evaluate("()=>window.__leap()")
    AT = {"garden": "p=>window.__garden(...p)", "house0": "p=>window.__room(...p)", "house4": "p=>window.__forestAt(...p)"}
    def go(x, y, twice=False, ms=6000):
        w = L()["at"]; n = L()["n"]; p = pg.evaluate(AT.get(w, "p=>window.__placeAt(...p)"), [x, y]); c.point(*p)
        if twice: c.point(*p)
        pg.wait_for_timeout(120); wait_text_fn(pg, lambda: not L()["go"] and not L()["on"], ms); l = L(); return l, l["n"] - n
    near = lambda l, x, y: abs(l["x"] - x) < 5 and abs(l["y"] - y) < 5
    def place(name, put, a, far, close):
        """a = where you start, far and close = free spots"""
        pg.evaluate(put, a); pg.wait_for_timeout(700); l, n = go(*close)
        chk(f"{name}: a tap close by walks", n == 0 and near(l, *close), str((l, n)))
        pg.evaluate(put, a); pg.wait_for_timeout(700); l, n = go(*far)
        chk(f"{name}: a tap far away runs there, no jump", n == 0 and near(l, *far), str((l, n)))
        pg.evaluate(put, a); pg.wait_for_timeout(700); l, n = go(*close, twice=True)
        chk(f"{name}: a double tap close by jumps", n == 1 and near(l, *close), str((l, n)))
        if not c.mobile:
            pg.evaluate(put, a); pg.wait_for_timeout(500); n = L()["n"]; pg.evaluate("()=>{document.activeElement&&document.activeElement.blur();window.__pk=0;const f=()=>{window.__pk=Math.max(window.__pk,window.__leap().up);window.__pkOn&&requestAnimationFrame(f)};window.__pkOn=1;f()}")
            pg.keyboard.press("Space"); pg.wait_for_timeout(600); l = L(); pk = pg.evaluate("()=>{window.__pkOn=0;return window.__pk}")
            chk(f"{name}: space jumps on the spot", l["n"] - n == 1 and near(l, *a) and (pk > 8 or name == "garden"), str((l, n, pk)))
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(2500)
        pg.evaluate("()=>{window.__firstSet&&window.__firstSet(9);window.__noGroundCoins&&window.__noGroundCoins();window.__forestCalm(true);window.__townAt(1)}")
        av = "p=>window.__avAt(...p)"
        place("garden", av, [120, 385], [163, 292], [146, 385])
        for name, scene, a, far, close in (("cottage", "house", None, None, None), ("cafe", "cafe", [116, 250], [20, 262], [130, 262]), ("forest", "forest", [130, 384], [150, 300], [150, 396])):
            pg.evaluate("k=>window.__scene(k)", scene); wait_text_fn(pg, lambda: L()["at"] != "garden", 9000); pg.wait_for_timeout(1500)
            if a is None: a, far, close = [pg.evaluate("p=>window.__rmSpot(...p)", q) for q in ([80, 74], [26, 102], [96, 66])]
            if scene == "forest": pg.evaluate("()=>window.__smithAway()")   # a stick lying under the tap point takes the tap (28 Dec 2026)
            place(name, "p=>window.__placePut(...p)", a, far, close)
            pg.evaluate("()=>window.__scene('garden')"); pg.wait_for_timeout(900)
    finally:
        c.close()


JOURNEYS += [("D jump everywhere", jump_everywhere, DESKTOP), ("P jump everywhere", jump_everywhere, PHONE)]


# ---------- the bakehouse on the farm (27 Dec 2026): build it with sticks and stones, bake, collect the neighbours' recipes ----------
def gate_visit(pw, chk, device):
    """the travelling animals at the garden gate (10-gate.js, 30 Dec 2026)"""
    c = Ctx(pw, device); pg = c.pg
    G = lambda: pg.evaluate("()=>window.__gate()")
    row = lambda: pg.evaluate("()=>{const k=Object.keys(window.__store).find(k=>/^gardens\\/(?!b813)[^/]+\\/x\\/veg$/.test(k));return k?window.__store[k].data.tv||{}:{}}")
    crate = lambda k: pg.evaluate("k=>window.__veg_state().crate[k]||0", k)
    near = lambda: (pg.evaluate("()=>{const g=window.__gate().at;window.__avAt(g[0]-34,g[1]+10)}"), pg.wait_for_timeout(900))
    tap = lambda what="": c.point(*pg.evaluate("w=>window.__gateSpot(w)", what))
    shut = lambda: (pg.evaluate("()=>document.querySelector('#gvM .mx').click()"), pg.wait_for_timeout(300))
    paper = lambda: pg.locator("#gvM .panel").inner_text()
    try:
        c.enter(visit=False); pg.evaluate("()=>{window.__firstSet(9);window.__vgXP(0)}"); pg.wait_for_timeout(400)
        chk("a new gardener has no visitor yet", not G()["on"], str(G()))
        pg.evaluate("()=>{window.__vgXP(60);window.__gateSet(0)}"); near()
        g = G(); chk("from level 2 the fox stands at the gate", g["here"] and g["who"] == "fox" and not g["path"], str(g))
        pg.evaluate("()=>window.__avAt(120,330)"); xs = []
        for _ in range(26): xs.append((lambda q: (q["at"][0], q["go"]))(G())); pg.wait_for_timeout(250)
        chk("it strolls to and fro", max(x for x, _ in xs) - min(x for x, _ in xs) >= 12 and any(go for _, go in xs), str(xs))
        near(); a = G(); pg.wait_for_timeout(1500); b = G()
        chk("you come near: it stops and looks at you", a["at"] == b["at"] and not b["go"] and b["dir"] == -1, str([a, b]))
        have = crate(g["wish"])
        if have: pg.evaluate("k=>window.__gateCrate(k,0)", g["wish"])
        tap(); chk("a tap: you walk over, it says hello", wait_text_fn(pg, lambda: G()["open"], 5000) and "Would you have" in paper(), paper() if G()["open"] else "")
        chk("without the thing there is no button, only no hurry", pg.locator("#gvM .gvb").count() == 0 and "no hurry" in paper()); shut()
        pg.evaluate("k=>window.__gateCrate(k,2)", g["wish"]); near(); tap(); wait_text_fn(pg, lambda: G()["open"], 5000)
        pg.locator("#gvM .gvb").click(); pg.wait_for_timeout(700)
        chk("one is gone, a postcard comes back", crate(g["wish"]) == 1 and pg.locator("#gvM .gvc").count() == 1 and "river" in paper(), paper())
        pg.locator("#gvM .gvb").click(); pg.wait_for_timeout(2600)
        g = G(); chk("one a day: it has gone, the card stays", not g["here"] and g["n"] == 1 and g["cards"][0] == 1 and not g["open"], str(g))
        chk("saved", wait_text_fn(pg, lambda: row().get("n") == 1 and row().get("d", 0) > 20000, 4000), str(row()))
        near(); tap("post"); chk("the post opens the travel book", wait_text_fn(pg, lambda: G()["open"], 5000) and "Fox's journey" in paper(), "")
        chk("one card, three still open", pg.locator("#gvM .gvs1:not(.no)").count() == 1 and pg.locator("#gvM .gvs1.no").count() == 3)
        box = pg.evaluate("()=>{const p=document.querySelector('#gvM .panel');return [p.scrollHeight-p.clientHeight,p.scrollWidth-p.clientWidth]}"); chk("the book fits without scrolling", max(box) <= 1, str(box))
        pg.locator("#gvM .gvs1:not(.no)").click(); pg.wait_for_timeout(200); chk("a card can be read again", "river" in paper() and "Travel book" in paper()); shut()
        # the fourth card brings the keepsake
        pg.evaluate("()=>{window.__gateSet(7);const k=window.__gate().wish;window.__gateCrate(k,1)}"); near(); tap(); wait_text_fn(pg, lambda: G()["open"], 5000)
        pg.locator("#gvM .gvb").click(); pg.wait_for_timeout(300); pg.locator("#gvM .gvb").click()
        chk("the fourth card: a lighthouse for the garden", wait_text_fn(pg, lambda: G()["keeps"].get("lh", {}).get("hid") is False, 6000), str(G()["keeps"]))
        pg.wait_for_timeout(5500); pg.evaluate("()=>{const k=window.__gate().keeps.lh;window.__avAt(k.x,k.y+24)}"); pg.wait_for_timeout(900); tap("lh")
        chk("a tap on it opens its journey, all four cards", wait_text_fn(pg, lambda: G()["open"], 5000) and pg.locator("#gvM .gvs1:not(.no)").count() == 4); shut()
        # when all twenty are there they still come by, and pay
        pg.evaluate("()=>{window.__gateSet(20);const k=window.__gate().wish;window.__gateCrate(k,1)}"); near()
        chk("all five keepsakes have a place", len(G()["keeps"]) == 5 and not any(k["hid"] for k in G()["keeps"].values()), str(G()["keeps"]))
        tap(); wait_text_fn(pg, lambda: G()["open"], 5000); pg.locator("#gvM .gvb").click(); pg.wait_for_timeout(300); pg.locator("#gvM .gvb").click(); pg.wait_for_timeout(500)
        chk("then too: one a day", G()["n"] == 21 and not G()["here"], str(G()))
        chk("no errors", not getattr(c,'errs',None), str(getattr(c,'errs','')))
    finally:
        c.close()


def bakehouse(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    B = lambda: pg.evaluate("()=>window.__bake()")
    crate = lambda: pg.evaluate("()=>window.__veg_state().crate")
    row = lambda: pg.evaluate("()=>{const k=Object.keys(window.__store).find(k=>/^gardens\\/(?!b813)[^/]+\\/x\\/veg$/.test(k));return k?window.__store[k].data.bk||{}:{}}")
    near = lambda: (pg.evaluate("()=>{const b=window.__bake().at;window.__avAt(b[0]-30,b[1]+22);window.__area('farm')}"), pg.wait_for_timeout(1200))
    tap = lambda: c.point(*pg.evaluate("()=>window.__bakeSpot()"))
    tray = lambda k: pg.locator(f"#vegM .vegs[data-k='{k}']")
    away = lambda: (pg.evaluate("()=>document.querySelector('#vegX').click()"), pg.wait_for_timeout(300))
    try:
        c.enter(visit=False); pg.evaluate("()=>window.__vgXP(0)"); pg.wait_for_timeout(500)
        chk("a new gardener has no building site yet", not B()["on"], str(B()))
        at = B()["at"]; free = lambda x, y: pg.evaluate("a=>window.__flFreeAt(...a)", [x, y])
        chk("its place is kept free of plants", not free(at[0], at[1] - 8) and not free(at[0] + 20, at[1] - 50))
        pg.evaluate("a=>window.__flAdd('toadstool',a[0],a[1]-8)", at)   # one that was sown there before the bakehouse came
        pg.evaluate("()=>window.__vgXP(200)"); near()
        chk("from level 3 it lies on the farm", B()["on"] and B()["stage"] == 0, str(B()))
        chk("not on a plant that grows there", wait_text_fn(pg, lambda: B()["at"] != at, 6000), str(B()))
        pg.evaluate("()=>window.__flDrop(window.__flora_state().n-1)")
        pg.evaluate("()=>window.__smithSet({st:0,sn:0})"); tap(); pg.wait_for_timeout(1800)
        chk("with nothing in the basket nothing is built", B()["w"] + B()["s"] == 0 and not B()["open"], str(B()))
        pg.evaluate("()=>window.__smithSet({st:10,sn:9})"); near(); tap()
        chk("eight sticks and eight stones: the oven stands, the rest stays yours", wait_text_fn(pg, lambda: B()["stage"] == 1, 5000) and pg.evaluate("()=>[window.__smith().st,window.__smith().sn]") == [2, 1], str(B()))
        pg.wait_for_timeout(4000); pg.evaluate("()=>window.__smithSet({st:0,sn:0})")
        pg.evaluate("()=>{window.__vegFill({potato:4,corn:2});document.querySelector('#vegX').click()}"); near(); tap()
        chk("a tap on the oven opens the recipes", wait_text_fn(pg, lambda: B()["open"], 5000), str(B()))
        chk("only the first recipe is yours", tray("bread").is_enabled() and pg.locator("#vegM .vegs.locked").count() == 5)
        c.press(tray("muffin"))
        chk("a neighbour's recipe says how to get it", wait_text_fn(pg, lambda: "Pia" in pg.locator("#vegM .bhsay").text_content(), 2000) and B()["open"])
        low = pg.locator("#vegM .vegp").bounding_box()["height"]
        pg.evaluate("()=>{document.querySelector('#vegX').click();window.__vegFill({potato:4,corn:2});document.querySelector('#vegX').click()}"); near(); tap(); wait_text_fn(pg, lambda: B()["open"], 5000)
        chk("the crate leaves nothing of its size behind", abs(pg.locator("#vegM .vegp").bounding_box()["height"] - low) < 2 and low < 340, str(low))
        bb = pg.locator("#vegM .vegp").bounding_box(); spot = pg.evaluate("()=>window.__bakeSpot()")
        chk("the oven stays in sight over the tray", bb["y"] > spot[1], f"{bb} {spot}")
        c.press(tray("bread"))
        chk("three potatoes go in and it bakes", wait_text_fn(pg, lambda: B()["k"] == "bread" and crate().get("potato") == 1, 3000), str(crate()))
        tap(); pg.wait_for_timeout(1500)
        chk("while it bakes nothing else goes in", not B()["open"] and B()["k"] == "bread" and not crate().get("bread"), str(B()))
        chk("it is saved", wait_text_fn(pg, lambda: row().get("k") == "bread" and row().get("w") == 8, 5000), str(row()))
        pg.evaluate("()=>{window.__vgSkip=(window.__vgSkip||0)+11*60e3}"); tap()
        chk("ten minutes later a tap takes the bread out", wait_text_fn(pg, lambda: crate().get("bread") == 1 and not B()["k"], 5000), str(crate()))
        pg.evaluate("()=>window.__smithSet({st:12,sn:12})"); near(); tap()
        chk("twelve and twelve more: the bakehouse", wait_text_fn(pg, lambda: B()["stage"] == 2, 5000), str(B()))
        pg.wait_for_timeout(4000)
        chk("a neighbour waits at the counter", wait_text_fn(pg, lambda: B()["guest"], 3000) and B()["wish"] == "bread", str(B()))
        n0 = pg.evaluate("()=>window.__veg_state().coins"); near(); tap()
        chk("they get the bread, pay, and their recipe is yours", wait_text_fn(pg, lambda: len(B()["rec"]) == 2 and not crate().get("bread"), 6000) and pg.evaluate("()=>window.__veg_state().coins") == n0 + 48, str(B()))
        chk("the new recipe is shown", wait_text_fn(pg, lambda: pg.locator("#upwow.show").count() == 1, 4000))
        chk("one guest a day", B()["guest"] is None, str(B()))
        pg.wait_for_timeout(4000)
        pg.evaluate("()=>{window.__vegFill({bread:1});document.querySelector('#vegX').click()}"); pg.evaluate("()=>window.__idaDish()")
        chk("Ida takes a bread too and gives her strawberry cake", "strawc" in B()["rec"], str(B()))
        chk("saved", wait_text_fn(pg, lambda: row().get("w") == 20 and row().get("r", 0) >= 33, 5000), str(row()))
    finally:
        c.close()


JOURNEYS += [("D gate visit", gate_visit, DESKTOP), ("P gate visit", gate_visit, PHONE)]
JOURNEYS += [("D bakehouse", bakehouse, DESKTOP), ("P bakehouse", bakehouse, PHONE)]


# --- the friend book: photos, a page per friend, the question of the day, the two of you, the invitation (Sisi, 28 Dec 2026: "Ja, alles") ---
def friend_book(pw, chk, device):
    import json
    c = Ctx(pw, device); pg = c.pg; now = int(time.time() * 1000)
    row = lambda k: pg.evaluate("k=>(window.__store[k]||{}).data||null", k)
    mine, priv = "gardens/%s/x/book" % SISI, "data/users/%s/book" % SISI
    c.context.add_init_script("Object.defineProperty(window,'__store',{configurable:true,get(){return undefined;},set(v){const n=new Date(),d=Math.round(Date.UTC(n.getFullYear(),n.getMonth(),n.getDate())/864e5);"
        "v['gardens/uid-andre'].data.fr=['%s'];v['gardens/uid-andre'].data.fb={flower:'tulips',pet:'kitty'};v['gardens/%s'].data.fr=['uid-andre'];"
        "v['gardens/uid-andre/x/book']={path:'gardens/uid-andre/x/book',data:{a:{[d]:(d%%30)*10+1},l:{'%s':'funny'}}};"
        "v['gardens/uid-andre/x/ltr-%s']={path:'gardens/uid-andre/x/ltr-%s',data:{n:'André',h:[],l:[{t:'See you at the pool',at:%d}]}};"
        "Object.defineProperty(window,'__store',{value:v,writable:true,configurable:true});}});" % (SISI, SISI, SISI, SISI, SISI, now - 86400000))
    try:
        pg.goto(BASE + "?u=" + SISI); pg.wait_for_timeout(3000)
        pg.evaluate("()=>window.__firstSet&&window.__firstSet(9)")
        chk("a small sign on Friends until today's question is answered", wait_text_fn(pg, lambda: pg.locator("#bGardens.ask").count() == 1, 9000))
        c.press(c.btn("Friends")); pg.wait_for_timeout(900)
        w = pg.locator("#gardens .falb").bounding_box(); vw = pg.evaluate("[innerWidth,innerHeight]")
        chk("the whole book is on the screen", w["x"] >= 0 and w["x"] + w["width"] <= vw[0] and w["y"] + w["height"] <= vw[1], str(w))
        chk("André is a photo with his name", seen(pg.locator("#glist .fkph", has_text="André").locator("canvas").first))
        c.press(pg.locator(".fkask")); pg.wait_for_timeout(500)
        chk("his answer is in a closed envelope", pg.locator(".fkenv").count() == 1 and pg.locator(".fkgot").count() == 0)
        c.press(pg.locator(".fktiles button").nth(1)); pg.wait_for_timeout(900)
        chk("one tap answers, the envelope opens: the same", pg.locator(".fkgot.same").count() == 1 and pg.locator(".fkenv").count() == 0)
        chk("saved in her own row", wait_text_fn(pg, lambda: len((row(mine) or {}).get("a", {})) == 1, 4000), str(row(mine)))
        chk("no second answer, the sign is gone", pg.locator(".fktiles button:not(:disabled)").count() == 0 and pg.locator("#bGardens.ask").count() == 0)
        if c.mobile: c.press(pg.locator(".fbback")); pg.wait_for_timeout(300)
        c.press(pg.locator("#glist .fkph", has_text="André")); pg.wait_for_timeout(500)
        chk("his page shows his flower and animal", [x.strip() for x in pg.locator(".fkpick .fkv").all_inner_texts()][:2] == ["Tulip", "Cat"])
        c.press(pg.locator("button.fkpick")); pg.wait_for_timeout(300); c.press(pg.locator(".fktray button", has_text="sunny")); pg.wait_for_timeout(800)
        chk("what she says he is: one tap, saved beside the answer", wait_text_fn(pg, lambda: (row(mine) or {}).get("l") == {"uid-andre": "sunny"} and len(row(mine)["a"]) == 1, 4000), str(row(mine)))
        pg.evaluate("()=>window.__fbk.moment('uid-andre','hug')")
        chk("a first hug is kept in her private row only", wait_text_fn(pg, lambda: "hug" in ((row(priv) or {}).get("m") or {}).get("uid-andre", {}), 5000) and "m" not in row(mine), str(row(priv)))
        t1 = row(priv)["m"]["uid-andre"]["hug"]; pg.evaluate("()=>window.__fbk.moment('uid-andre','hug')"); pg.evaluate("()=>window.__fbk.moment('uid-stranger','hug')"); pg.wait_for_timeout(1800)
        chk("the first time stays the first time, strangers don't count", row(priv)["m"] == {"uid-andre": {"hug": t1}}, str(row(priv)))
        c.press(pg.locator(".fkturn")); pg.wait_for_timeout(1000)
        tx = pg.locator("#fbPageBox").inner_text()
        chk("Together: the letter, the hug and the same answer", all(x in tx for x in ("See you at the pool", "First hug", "Both: ")), tx)
        c.press(pg.locator(".fkpap.ltr")); pg.wait_for_timeout(300); big = pg.locator(".fkover").count(); c.press(pg.locator(".fkover")); pg.wait_for_timeout(300)
        chk("a letter comes closer and goes back", big == 1 and pg.locator(".fkover").count() == 0)
        c.press(pg.locator(".fbback")); pg.wait_for_timeout(300)
        if c.mobile: c.press(pg.locator(".fbback")); pg.wait_for_timeout(300)
        c.press(pg.locator(".fkme")); pg.wait_for_timeout(400)
        chk("my page: what he says about her", "funny" in pg.locator(".fksaid").inner_text())
        c.press(pg.locator("button.fkpick").first); pg.wait_for_timeout(300); c.press(pg.locator(".fktray button", has_text="Rose")); pg.wait_for_timeout(300)
        pg.fill("#fbPageBox input[name=motto]", "In the pond"); sv = pg.locator("#fbPageBox .fkform button"); sv.scroll_into_view_if_needed(); pg.wait_for_timeout(200); c.press(sv); pg.wait_for_timeout(300)
        chk("flower and status are saved", wait_text_fn(pg, lambda: (row("gardens/" + SISI).get("fb") or {}) .get("flower") == "minirose" and row("gardens/" + SISI)["fb"].get("motto") == "In the pond", 6000), str(row("gardens/" + SISI).get("fb")) + pg.locator("#fbPageBox .fkerr").inner_text())
        if c.mobile: c.press(pg.locator(".fbback")); pg.wait_for_timeout(300)
        pg.locator(".fkmiss").scroll_into_view_if_needed(); pg.wait_for_timeout(200); c.press(pg.locator(".fkmiss")); pg.wait_for_timeout(400)
        chk("the empty frame: the invitation", "saved you" in pg.locator(".fkcard").inner_text() and pg.locator(".fkact").count() == 2)
        u = pg.evaluate("()=>window.__fbk.link()")
        chk("its link carries only garden and name", re.search(r"/invite/\?g=" + SISI + "&n=Sisi$", u) is not None, u)
    finally:
        c.close()
    # who follows the link and has no account sees the card first; a name full of code stays text
    c = Ctx(pw, device); pg = c.pg
    try:
        pg.goto(BASE + "invite/?u=out&g=" + SISI + "&n=Sisi%3Cimg%20src%3Dx%3E"); pg.wait_for_timeout(2500)
        t = pg.locator("#gInv p").inner_text()
        chk("the invitation comes before the login", "saved you" in t and t.startswith("Sisi") and not seen(pg.locator("#gEmail")), t)
        chk("the link's name is only text", pg.locator("#gInv p img").count() == 0 and "<" not in t, t)
        c.press(pg.get_by_role("button", name="Come in")); pg.wait_for_timeout(300)
        chk("one tap further: the login", seen(pg.locator("#gEmail")) and pg.locator("#gInv").count() == 0)
        chk("and the invite is remembered", pg.evaluate("()=>localStorage.getItem('garden-invite')") == SISI)
        pg.goto(BASE + "?u=out"); pg.evaluate("()=>localStorage.clear()"); pg.goto(BASE + "?u=out"); pg.wait_for_timeout(2000)
        chk("without an invite only the login", seen(pg.locator("#gEmail")) and pg.locator("#gInv").count() == 0)
    finally:
        c.close()


JOURNEYS += [("D friend book", friend_book, DESKTOP), ("P friend book", friend_book, PHONE)]


# --- the first tip on a wide computer (2 Jan 2027): at 1460 x 890 there is no room under the fountain, so the card stood at the plot's
#     x and its arrow pointed down at the beehive (a game); now it stands beside the fountain, its arrow at the end nearest the path ----
def first_tip_wide(pw, chk, device):
    c = Ctx(pw, device); pg = c.pg
    F = lambda: pg.evaluate("()=>window.__first()")
    try:
        pg.goto(BASE + "?u=" + uid("first"))
        box = pg.get_by_placeholder("Your name"); box.wait_for(state="visible"); box.fill("Ola")
        c.body(); c.press(c.btn("Into the garden →")); pg.wait_for_timeout(1500)
        ok = wait_text_fn(pg, lambda: "down the path" in F()["tip"] and seen(pg.locator(".frtip")), 8000); pg.wait_for_timeout(800)
        chk("a new gardener's first look: the tip at the edge sends you down the path", ok and F()["edge"], str(F()))
        t = pg.evaluate("""()=>{const e=document.querySelector('.frtip'),r=e.getBoundingClientRect(),a=getComputedStyle(e,'::after');
          return {x:r.left,y:r.top,r:r.right,b:r.bottom,ax:r.left+parseFloat(a.left)+7}}""")
        fx, fy = pg.evaluate("()=>window.__garden(120,258)")
        f0 = pg.evaluate("()=>window.__garden(94,248)"); f1 = pg.evaluate("()=>window.__garden(146,268)")
        chk("the card doesn't cover the fountain", t["r"] <= f0[0] or t["x"] >= f1[0] or t["b"] <= f0[1] or t["y"] >= f1[1], str(t) + str((f0, f1)))
        h = pg.evaluate("()=>window.__gameAt('bee')")
        h0, h1 = h[0] - 90, h[0] + 90   # the hive's picture (about 80 screen px wide here) and the air round it
        chk("its arrow doesn't point at the beehive", not (h0 <= t["ax"] <= h1 and h[1] > t["b"]), str(t) + " hive " + str(h))
        chk("the arrow stays near the path, beside the fountain", abs(t["ax"] - fx) < 200, str(t) + str((fx, fy)))
        c.press(pg.locator(".frtip .frt"))
        chk("a tap on it still walks you down to the farm", wait_text_fn(pg, lambda: not F()["edge"], 12000), str(F()))
    finally:
        c.close()


JOURNEYS += [("D first round wide", first_tip_wide, dict(viewport={"width": 1460, "height": 890}))]
