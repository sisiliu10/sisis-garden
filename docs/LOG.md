# Session log

Newest on top. A few lines per session: built, decided, assumed.

Older entries (until 10 Dec 2026): `docs/LOG-archive.md`.

## 2 Jan 2027: Der erste Tipp auf breiten Computern zeigt nicht mehr auf den Bienenkorb (Session 13:13)
- Gefunden (Neuling, 1460 x 890): der Zettel "Your farm is down the path" stand über dem Rand des Brunnens, sein Pfeil zeigte nach unten auf den Bienenkorb, also auf ein Spiel. Passiert auf Computern 1440 bis 1600 breit: dort passt die Karte nicht unter den Brunnen, und sie blieb an der x-Stelle des Beets (seit 29. Dez). 1280, 1366, 1920 und Handys waren richtig.
- Gebaut (`12-first.js`, `FR_FW`; `style.css` `.frtip.go.sd`): hat die Karte unter dem Brunnen keinen Platz, steht sie links daneben (rechts, wenn links kein Platz ist), der Pfeil am Ende zum Weg hin. Ein Tipp darauf führt weiter zum Hof.
- Test: neue Reise "D first round wide" (1460 x 890): Karte nicht über dem Brunnen, Pfeil nicht auf dem Bienenkorb, nah am Weg, Tipp führt hinunter. Auf dem Stand von gestern rot. `test/newplayer_shots.py` kann jetzt `SIZES=` und sagt, wo der Pfeil landet.
- Test repariert, diesmal mit Ursache: "sow+water" war in der vollen Suite auf beiden Geräten zweimal rot. Die Test-Hilfe `__flAdd` gab zwei Pflanzen, die in derselben Millisekunde dazukamen, dieselbe Kennung; das Halten der zweiten nahm dann die erste. Jetzt bekommt jede eine eigene. Beim echten Säen kann das nicht passieren. Volle Suite 230 Reisen sonst grün, danach `--quick` ALL PASS.
- Zahlen: kein neuer Spieler seit 30. Dez.; am 31. Dez. und 1. Jan. keine Ortszählung (niemand hat gespielt), Sentry 7 Tage: gar keine Fehler. Orte 20.-30. Dez: Garten 39, Wald 12, Haus 12, Café 11, Spiele 9, Besuche 9, Küche 2, Schreibtisch 2, Fotobox 1. Stimmen: pets 1.
- Annahme: links neben dem Brunnen ist der bessere Platz (rechts grast Mochi).

## 1 Jan 2027: Der Winter bleibt bis Ende Februar (Session 13:13)
- Gefunden: am Neujahrsmorgen war der Schnee im ganzen Spiel weg (Winter hieß bisher "Monat ist Dezember"). Die Hecken blühten rot und orange, der Pool war offen, und der Weihnachtsbaum stand noch (bis 6. Januar).
- Gebaut (`02-draw.js`, `winMonth`): Winter ist jetzt Dezember bis Februar, wie beim Iglu (`hsWinter` nutzt dieselbe Zeile). Schnee auf Hecken, Dächern, der Krone des Cafés, den alten Bäumen im Wald und auf der Karte, keine Blumen im Schnee, Eis bei 0 °C in München. Keine neue Grafik: es ist das Bild vom Dezember.
- Test: die Reise "winter" prüft jetzt, dass Dezember, Januar und Februar Winter sind (`__winMonths`).
- Zahlen: kein neuer Spieler seit 30. Dez.; für den 31. Dez. keine Ortszählung (niemand hat an Silvester gespielt). Orte 19.-30. Dez.: Garten 47, Wald 14, Haus 14, Café 12, Spiele 10, Besuche 10, Küche 2, Schreibtisch 2, Fotobox 1. Stimmen: pets 1. Sentry 7 Tage: nichts Neues.
- Test repariert: "sow+water" (Pflanzen rasten in die Reihe ein) war unter Last beim ersten Versuch rot. Ursache: nach "Done" glitt die Ansicht noch, oder die Pflanzenliste wurde während des Haltens vom Speichern ersetzt, und das Halten griff ins Leere. Die Reise wartet jetzt, bis die Ansicht steht, und hält notfalls noch einmal. Kein Spielfehler, den man merkt. Volle Suite: 229 Reisen, ALL PASS.
- Annahme: Ende Februar ist der Winter vorbei; ob Sisi ihn so lang will, steht in der Frage.

## 31 Dec 2026: Heimkommen an Silvester unter dem Feuerwerk (Session 13:13)
- Gefunden: das Feuerwerk (seit 26. Dez) steht nur im Himmel ganz oben im Garten, aber seit dem 28. Dez öffnet der Garten für alle außer brandneuen Spielern auf dem Hof. Heute Abend hätte also fast niemand eine Rakete gesehen, ohne selbst hochzuwischen. Nachgemessen um 18 Uhr: 28 Funken in der Luft, keiner im Bild.
- Gebaut (`10-nye.js` `nyeLook`, `10-travel.js` `returnOutdoors`): wer heute nach Einbruch der Dunkelheit heimkommt (Start, aus Café, Wald, Haus), steht beim ersten Mal oben beim Haus unter dem Himmel; um Mitternacht (23:45 bis 0:15) noch einmal. Sonst wie immer dorthin, wo man war. Nichts gespeichert, ab 1:30 vorbei.
- Tests: laufen mit der echten Uhr, also hätten heute Abend viele Reisen oben statt auf dem Hof begonnen. `Ctx` setzt jetzt `garden-nye=0`, nur die Reise "new year" schaltet es ein; sie prüft jetzt auch das Heimkommen (einmal, Mitternacht, sonst Hof).
- Zahlen: ein neuer Spieler am 30. Dez (Handy, Web): Name, Laufen, Münze, Karte, ein Ort, 3 Minuten; nicht bis 10 Minuten. Orte 18.-30. Dez: Garten 54, Café 14, Haus 14, Wald 14, Spiele 12, Besuche 10, Schreibtisch 2, Küche 2, Fotobox 1. Stimmen: pets 1. Sentry 7 Tage: nichts Neues.
- Annahme: einmal am Abend und einmal um Mitternacht reicht; wer danach auf den Hof geht, bleibt dort.

## 30 Dec 2026: Ein eigener Satz zum Jahreswechsel (Session 13:13)
- Gebaut (`12-days.js`, `DY_CAL`): an Silvester sagt der Zettel der Gartentage "Last day of the year. The owls promised to stay up late.", am 1. Januar "Happy New Year! The fireworks were the bees' idea." Wer um Mitternacht im eigenen Garten steht, bekommt den Neujahrszettel sofort, unter dem Feuerwerk. Die Reise "garden days" prüft Silvester, die Mitternacht ohne Neuladen und den Tag danach.
- Test repariert: "D forest" war auf main zweimal rot. Der Test stellte dich 60 px links vom Wildschwein auf; stand es am linken Rand, warfst du von außerhalb des Waldes und der Speer galt sofort als daneben. Kein Spielfehler.
- Gemessen und verworfen: die Wald-Umrisslinie am Eingang ist echte Arbeit (der vordere Waldrand verdeckt dort deine Füße).
- Zahlen: keine neuen Spieler seit 20. Dez. Orte 17.-30. Dez: Garten 55, Café 14, Haus 14, Wald 14, Spiele 12, Besuche 10, Schreibtisch 2, Küche 2, Fotobox 1. Stimmen: pets 1. Sentry 7 Tage: nichts Neues.
- Annahme: der Satz ersetzt an den zwei Tagen auch "Welcome back ... days counted"; Überschrift und Zahl bleiben.

## 30 Dec 2026: Ein Tipp läuft, ein Doppeltipp springt (live)
- Sisi: "Finde Navigation der Figur bisschen verwirrend", "Im Wald". Nachgemessen: drei von vier Tipps begannen mit einem Sprung, danach ging es oft laufend weiter; ein Tipp über den Bach schickte die Figur erst zurück zur Brücke; an jeder Kurve bremste sie.
- Jetzt: ein Tipp = hinlaufen, weit weg = rennen, neuer Tipp = sofort umdrehen, Doppeltipp = Sprung. Über den Bach geht es geradeaus mit einem Satz. Ein langsamer Tipp zählt auch als Tipp.
- Sisi dazu: "Die Figur springt nur noch meist", "Fand davor besser", "Im Wald bewegt sich die Figur manchmal von alleine ein Stück weiter": nach einem Sprung lief sie den Rest des Wegs, Tipps im Sprung wirkten erst nach der Landung, und ein Wisch zur Seite zog sie ein Stück mit. Alles drei ist weg, der Finger führt sie erst, wenn er 0,35 s ruht.
- Annahmen: gilt überall gleich, nicht nur im Wald; Brücke und Liane bleiben, auf Mochi geht es über die Brücke.

## 30 Dec 2026: Die Tiere am Gartentor laufen hin und her
- Sisi: "Die Fuchs Figur soll so hin und herlaufen".
- Gebaut (`10-gate.js`): alle fünf reisenden Tiere spazieren links von ihrem Platz auf und ab, mit Schritten und in ihrem eigenen Tempo (Schildkröte langsam, Maus flink, Frosch hüpft), und machen Pausen. Kommst du näher, liegt der Finger auf ihnen oder ist ihr Papier offen, bleiben sie stehen und schauen zu dir.
- Annahme: gilt für alle fünf, nicht nur für den Fuchs.

## 30 Dec 2026: Sieben kleine Überraschungen zum Schmunzeln
- Sisi: "Bau noch mehr unerwartete gimmiks ein worüber man schmunzelt (wie das man von Lama angespuckt wird z.B. wenn man gegen ihn fährt)".
- Gebaut (`10-gags.js`): Bienen jagen dich, wenn du in den Bienenkorb fährst (rote Nase, der Pool rettet dich); Vogelnest auf dem Kopf, wenn du gegen einen Baum fährst; Mochi klaut deinen Hut; Maulwurf im geernteten Beet mit weißer Fahne; Rotkehlchen klaut die oberste Eiskugel; Frosch im geangelten Stiefel; ein Busch im Wald, der dir nachschleicht.
- Annahmen: ohne Worte, Münzen oder Hinweis, jeder sieht nur seine eigenen, die meisten kommen nur manchmal (`GAG`). Nichts wird gespeichert.

## 30 Dec 2026: Tiny Trail, ein Jump and Run mit Levels (Sisi: "Live")
- Sisi: "Kann man irgendwo noch was einbauen was so bissel Mario luigi nintendo style ist mit Levels", nach den Bildern: "Ja, erst 3 Level bauen".
- Gebaut (`10-tiny.js`): Blumentopf mit Tür neben dem Kompost, Ranke mit einem Blatt je Level, drei Level im Gemüsebeet, ein Finger (Tippen springt, Halten springt höher), je drei versteckte Marienkäfer. Eigene Figuren.
- `node test/tiny_levels.js` beweist mit der Physik des Spiels, dass jedes Level und jeder Marienkäfer schaffbar ist.
- Annahmen: Niemand stirbt (Pfütze = ein Stück zurück, Stoß = bis zu fünf Körner weg); Münzen wie bei den anderen Spielen, höchstens 6 je Runde und 30 am Tag. Als Nächstes Teich und Café-Tisch, wenn sie will.
- Danach (Sisi: "Nah dran an Mario?", "Jo" zu zwei Vorschlägen): Erdklumpen zum Anstoßen mit Körnern drin, einer pro Level mit einem Blatt zum Gleiten. Annahme: das Blatt bleibt, bis man angestoßen wird.

## 30 Dec 2026: Reisende Tiere am Gartentor
- Sisi: "Wie kann andres Spielerlebnis noch gesteigert werden ... wenn man schon 2 Wochen spielt", nicht mit den Bewohnern, auch allein spielbar. Bild gezeigt, "Ja, einbauen".
- Gebaut (`10-gate.js`): jeden Tag ein kleiner Reisender am Tor mit einem Wunsch aus deinem Garten, als Dank eine Postkarte und ein Satz von der Reise; vier Karten bringen ein Andenken für den Garten. Fünf Tiere, zwanzig Karten, ein Reisebuch am Pfosten.
- Annahmen: ab Level 2; erstes Andenken nach acht Besuchen; wer nichts bekommt, wartet einfach; nach zwanzig Karten zahlen sie den doppelten Preis; in vollen Gärten steht das Tier am Rand oder auf dem Weg.
- Dabei gefunden: am Backhaus wurde der Tag vom 1. bis 9. eines Monats nicht richtig gespeichert, nach dem Neuladen stand der Gast wieder da. Behoben.

## 30 Dec 2026: plants click into a row
- Sisi: "Es sollte einfacher sein Pflanzen in einer Reihe zu ordnen" (three roses, each 2 or 3 px off).
- Built (`10-flora.js`, `flSnap`, for sowing and moving): close to another plant's row or column it clicks in, at the same distance as its neighbours, with a dotted line and one tick in the hand. A few px further off nothing pulls.
- Assumption: only plants line up with plants, not with bought things.

## 30 Dec 2026, night: café shifts nicer and more fun (Sisi: "visuell nicer und more fun")
- Look: brighter evening while a shift runs, the four things big in a shelf in the counter (no white cards over the stools), a garland of twelve lanterns instead of "2/12", a clock on the wall instead of the bar.
- Fun: six forest animals as guests, you run, five in a row = sugar rush with double counting, guests with two wishes, Herr Krümel steals from the cake (tap him), three hearts at 12/24/36, a crown for your best round.
- From the balcony you climb down mushroom by mushroom (Sisi: "bitte Treppen runtersteigen"), Ida too, on her break; from the swing you jump.
- Fixed: the table's cap cut through whoever sat at it (Sisi: "Visual mistake"); stools a little further out, no moss on them.
- Assumption: coins stay as they were (15 at 12 guests, three times a day).

## 30 Dec 2026: Sun & Rain allein mit nur einer Figur
- Sisi: "Wenn man hier alleine spielt sollte man nur eine Figur weiterbewegen müssen". Allein steuerst du Sunny, Drip läuft von selbst in deinen Schritten hinterher und kann nicht hineinfallen. Der Knopf zum Wechseln ist weg.
- Sunny sammelt auch die blauen Tropfen, Platten und Hebel bleiben an, Aufzüge fahren hin und her, eine der beiden Türen reicht. Auf Drips Kopf springen geht weiter: in der Luft wartet Drip.
- Geprüft: alle zwölf Level im echten Spielablauf allein mit drei Sternen geschafft (Zufallsspieler mit der Physik des Spiels). Zu zweit ist alles wie vorher.
- Annahme: allein ist man immer Sunny; in Root Cellar und Two Towers schaltet eine Platte allein den Aufzug auf der eigenen Seite.

## 30 Dec 2026: Honey Maze steuert sich mit dem Finger statt mit Wischen (live)
- Sisi: "Honey maze spiel verwirrend", gemeint ist die Steuerung. Die Biene fliegt jetzt dorthin, wo der Finger ist: antippen, halten oder den Weg zeichnen. Eine weiße Linie zeigt den Weg, am Ende bleibt sie stehen. Vorher flog sie nach einem Wisch immer weiter und hielt mal an einer Gabelung, mal nicht.
- Fehler vom 25. Dez. behoben: Antippen rechnete mit falschem Maßstab und schickte die Biene oft in die falsche Richtung.
- Am Anfang zeichnet eine kleine Hand einen Weg vor (Computer: Pfeile), die Wespen warten auf die erste Bewegung. Pfeiltasten: halten = fliegen, loslassen = stehen bleiben.

## 30 Dec 2026: moving a plant shows only Undo and Done
- Sisi: "Es ist etwas verwirrend dass wenn man Pflanze verschiebt shovel & clothing line unten kommt".
- Built (`10-gardener.js`, `arr.had`): came in by holding a plant = no paper with the stored things below; it comes once you put something away. From "+ Add" -> Gardener it is there as before, and "+ Add" itself still lists what is stored.

## 30 Dec 2026: Die Ente im Pool ist größer und leichter anzutippen
- Sisi: "Es ist nicht so einfach die Ente zu klicken im Pool". Sie war nur 10 x 5 Pixel klein. Jetzt schwimmt dort die kleine gelbe Ente, die auch auf dem selbst gegrabenen Teich schwimmt, doppelt so hoch, in jedem Gartenstil dieselbe, auch auf dem Eis.
- Der Finger darf rund herum etwas daneben treffen (gut 24 x 22 Pixel statt 20 x 15). Der übrige Pool bleibt zum Reinspringen.

(Sieben Überraschungen: live seit 30. Dez., Sisi: "Live". Die drei Einträge zu den Tieren: live seit 30. Dez., Sisi: "Ja, live".)

## 30 Dec 2026: Fenster vom Backhaus aufgeräumt (live)
- Sisi: "View sieht weird aus". Ursache: Wer vorher die Kiste offen hatte, dem blieb deren Größe im Fenster hängen, auch bei den Samen und Pflanzen. Die Größe gehört jetzt nur noch der Kiste.
- Neu geordnet: oben, was man backen kann, in Farbe und mit 1/3 bei den Zutaten. Darunter "Recipes from neighbours" mit den Köpfen der Nachbarn neben ihrem grauen Gebäck. Antippen sagt in einer Zeile, wie man das Rezept bekommt.
- Sisi dazu: "Love", dann "Bissel unklar tho still". Jetzt steht bei jedem Rezept der Name und ein goldenes "Bake 10 min" oder "Need 2 more"; darunter, wie viele Stöcke und Steine dem Haus noch fehlen und wie man an neue Rezepte kommt.

## 30 Dec 2026: Der Kleiderschrank ist ein echter Schrank
- Sisi zum alten Fenster: "Nicht schön"; zum Bild vom neuen: "Ja, so bauen". Der offene Schrank füllt den Bildschirm, du stehst groß davor, an den Türen hängt, was du trägst, unten liegen nur Kleider und Farben. Alle Kleidungsstücke sind neu gezeichnet (`08-wardrobe.js`).
- Behoben: Mit Kleid oder Badeanzug sah man ein neu gewähltes Oberteil nicht. Jetzt zieht es das Kleid aus.
- Annahmen: keine Namen unter den Kleidern, kein "Ready" (das × schließt), Hüte aus dem Shop liegen bei den Hüten.

## 28 Dec 2026: Igel und Hase, die dir hinterherlaufen, lassen sich absetzen
- Sisi: "Der Igel sollte abgelegt werden können der hinter meinem her läuft". Es ist der Igel aus Level 5; der Hase aus Level 9 lief genauso immer mit. Antippen oder festhalten und ziehen setzt sie ab, noch einmal antippen und sie kommen wieder mit.
- Annahmen: Abgesetzt bleiben sie auch bei Besuchen zu Hause. Beide sind passend zu den anderen Tieren neu gezeichnet.

## 28 Dec 2026: Igel, Hasen und Katzen noch einmal schöner (Sisi: "Bitte schöner")
- Igel von der Seite: spitze Schnauze, runder Rücken mit ruhigen Stacheln statt abstehender Einzelpixel. Hasen sitzen aufrecht und schauen dich an, mit Bauch, Pfoten und Puschelschwanz. Katzen haben einen runderen Kopf ohne traurigen Mund. Die kleinen Begleiter sehen aus wie die großen.
- Sisi, 29 Dec: "Die sollen gar nicht schlafen". Alle eigenen Tiere, die graue Katze und die kleinen Begleiter bleiben jetzt wach, die Schlafbilder sind raus. Mochi macht sein Nickerchen weiter, wenn man ihn in sein Bett schickt.

## 28 Dec 2026: Die kleinen Tiere sind neu gezeichnet
- Sisi: "also make the small animals look better", "I look at every pixel". Hund, Katze, Hase, Küken und Igel sind Pixel für Pixel von Hand gezeichnet, dazu die graue Gartenkatze und die Enten auf dem selbst gegrabenen Teich.
- Beim Huhn sind nur Flügel und Schwanz aufgeräumt, das Schaf ist unverändert (von ihr gerade erst ausgesucht).
- Annahme: Die graue Katze ist jetzt so groß wie die anderen Tiere und hält etwas mehr Abstand zu dir.

## 29 Dec 2026: the games in the world look alive and belong to their place
- Sisi: "Sind die Spiele gut positioniert?", "sieht man visuell dass man drauf klicken kann? Nur subtle ... Sollen zu dem jeweiligen Ort passen & nicht Random aussehen".
- Built (`10-places.js`): one small move each every 6 s, never two at once (`GP_MOVE`): egg wobbles, quiz card turns, disc drops, camera flashes, spark on the rainbow.
- The egg lies in a grassy nest under the farm's tree (was alone on the upper lawn; one you moved yourself stays), rainbow soft without clouds, camera smaller and off the path; sticks and stones keep away from it.
- Assumption: no hint text, no sign; the list on the map stays as it is.
- Found, not from this step: journey "cave" misses one tap at town hour 15.04 (two Neanderthals overlap), the same on main before it.

## 29 Dec 2026: Pfeil zeigt den Weg hinunter, Neandertaler schneller gezeichnet (Session 13:13)
- Gebaut: Wer neu ist, sieht oben am Haus den Hinweis "Your farm is down the path". Sein Pfeil zeigte auf dem Handy auf den Einkaufswagen (Shop) darunter. Jetzt steht die Karte über dem Weg und der Pfeil zeigt den Weg hinunter, auch auf dem kurzen Safari-Handy und am 1280er Bildschirm. Wo die Karte sonst den Brunnen verdecken würde (1460er Bildschirm), bleibt sie wie vorher.
- Die drei Neandertaler werden pro Haltung einmal in ein kleines Bild gemalt statt jedes Bild Pixel für Pixel (etwa 14 mal schneller für die Figuren, gleiches Bild: der Test vergleicht beide Wege Pixel für Pixel).
- Neues Werkzeug: `test/perf.py` misst jetzt auch das Lager (`camp`), denn der Wald öffnet an seinem Fuß, wo die Neandertaler gar nicht im Bild sind.
- Zahlen: keine neuen Spieler seit 20. Dez. Orte 16.-29. Dez: Garten 61, Café 18, Haus 14, Wald 14, Arcade 14, Besuche 9, Küche 2, Schreibtisch 1, Fotobox 1. Stimmen: pets 1. Sentry 7 Tage: nichts Neues.
- Volle Suite auf main vor der Arbeit: drei Reisen zweimal rot unter Last (seesaw two, swipe glide, smithy), allein grün.

## 28 Dec 2026: Doodle Guess raus (Sisi: "Doodle guess raus")
- Die Staffelei steht nicht mehr im Garten, Doodle Guess ist aus der Spieleliste (jetzt 10 Spiele). Gespeicherte Bestwerte bleiben unberührt. Der Code liegt in git.

## 28 Dec 2026: Hangman und Twofold raus (Sisi: "Remove hangman game", "Twofold game raus")
- Das Gänseblümchen mit Gesicht steht nicht mehr im Garten, auf dem Cafétisch von Twofold steht jetzt ein Gänseblümchen in einer kleinen Vase. Beide sind aus der Spieleliste (jetzt 11 Spiele). Gespeicherte Bestwerte bleiben unberührt. Der Code liegt in git.

## 28 Dec 2026, night: Leon's face
- Sisi: "His face looks bad". The long hair hung like two boards beside a narrow face. New: round face, ears, short tousled hair, thicker brows, nose without orange; the small figure has the short hair too, so both match.

## 28 Dec 2026: Jedes Spiel an seinem Platz, keine Arcade mehr (Sisi: "Ja, so bauen")
- Die Arcade als Ort ist weg. Garten: Staffelei (Doodle Guess), Bienenstock (Bee Flight, Honey Maze), Gänseblümchen mit Gesicht (Hangman), Ei im Nest. Café: Quiz Show, Four in a Row und Twofold auf den Tischen. Wald: Regenbogen (Sun & Rain) und Kamera (Fotobox). Cottage: Herz über dem Computer (Office Crush).
- Auf der Karte öffnet der Controller eine Liste mit allen 13 Spielen. Ein grünes Licht heißt: ein Freund spielt oder wartet.
- Die vier Dinge im Garten suchen sich selbst einen freien Platz und lassen sich verschieben. Freunde finden sich jetzt auch aus verschiedenen Gärten zum Mitspielen.
- Annahmen: Rain Catch und Duck Dive stehen auch in der Liste; ist im Garten kein Platz frei, fehlt das Ding dort und das Spiel geht über die Liste.

## 28 Dec 2026, evening: clear way on in the café talks, Leon redrawn
- Sisi with a screenshot: "Not very clear where to continue", "Leon looks weird here". Cause: your own green answer looked like the button and did nothing, the real way on was a tiny arrow. Now: "You: ..." as a small line, one button "Next" ("Bye!" at the end).
- Leon: the guitar neck looked like a paw on his hair, so it is gone; shorter hair, cardigan over a cream shirt.

## 28 Dec 2026: Claw Machine raus (Sisi: "Claw machine spiel raus")
- Der Greifautomat steht nicht mehr in der Arcade. Gewonnene Plüschtiere bleiben gespeichert und stehen weiter auf dem Regal im Baumhaus; die blassen Umrisse der fehlenden sind weg, ohne Plüschtier gibt es kein Regal. Der Code bleibt (`CLAW_OFF`).

## 28 Dec 2026: Schnellerer Anfang (Sisi: "Live")
- Sisis "ja" zum schnelleren Anfang. Level 2 kommt jetzt bei 30 Punkten (vorher 120, also rund 15 statt 60 Radieschen), Level 3 bei 150 (360), Level 4 bei 500 (800), Level 5 bei 1200 (1500). Ab Level 6 bleibt alles gleich, niemand verliert ein Level.
- Wer neu ist, sieht zuerst Haus, Brunnen und Mochi. Ein Tipp auf den Hinweis führt den Weg hinunter zum Beet. Vorher hätte derselbe Tipp von oben aus gesät, ohne dass man es sieht.
- Offen: ein sichtbarer Wunsch am Tag am Gartentor (dritter Punkt des Vorschlags).

## 28 Dec 2026: Blumensträuße (Sisi: "Live")
- Sisi: "What if everything is full already?", zum Vorschlag "Ja, bauen". Kleine Blumen pflücken, zum Strauß binden, verschenken; ihr Platz auf der Wiese ist danach frei.
- Tulpe unten, dritter Reiter "Bouquet": 3 bis 6 reife kleine Blumen antippen, "Tie". Der Strauß liegt in der Hand (Freunde sehen ihn) und geht an Freunde, Ida, die vier Bewohner oder in die neue Vase im Zimmer. Ein normaler Tipp pflückt nie etwas.
- Die Frage "Still working on ...?" ist raus (sie gehörte zu den alten Projekten).
- Annahmen: 10 Münzen pro Strauß von Ida und Bewohnern, je einmal am Tag; an Freunde zählt er zu den drei Briefen am Tag; ein Strauß auf einmal; große Pflanzen bleiben stehen.

## 28 Dec 2026, afternoon: Marta, Pia, Leon and Ida have their own stories too
- Sisi's pick "Live, dann die anderen": after Otto the other four talk with answers A, B, C as well. Five chapters each plus six everyday talks from the garden, four big portraits with eight faces (`10-tales.js`, `10-talk.js`).
- Stories: Marta gets strict little notes about her buns, Pia's frog finds a crown, a robin finishes Leon's song, Ida doesn't know who Puck was.
- Ida: a tap starts her story, "Say it in your own words" goes to her typed talk as before (which also comes by itself once she has told everything for today). The bubble stands over her too.
- Assumptions: up to three talks a day with each of the five; Pia never gossips about herself; portal build has no own-words button.
- Sisi, 17:20: "Ja aber überlege ob ästhetisch", so before going live: portraits redrawn (chest and shoulders instead of cut-off heads, bigger eyes with colour, no specks), the café goes darker behind whoever speaks, A B C in the readable small font.
- Next: more chapters before the five days are over, or talks written by the AI (a new kind in `functions/agents`, Sisi deploys).

## 28 Dec 2026: Mit Passwort anmelden (live)
- Sisi: "Man sollte sich auch mit Passwort anmelden können". Unter dem Knopf steht "Use a password": Email und Passwort. Code und Apple bleiben.
- Noch keins oder vergessen: "No password? Get a code", nach dem Code wählt man ein Passwort und ist im Garten. Wer schon drin ist: Help, "Password".
- Annahmen: mindestens 8 Zeichen; neue Spieler brauchen weiter einmal einen Code, so ist die Adresse sicher ihre. Privacy-Seite angepasst.

## 28 Dec 2026: Kleine Samen lassen sich leicht verschieben (live, Sisi: "Ok")
- Sisi mit Bild von drei frischen Keimlingen: "Nicht so einfach diese kleinen Samen zu verschieben grade". Ein Keimling ist auf dem Handy nur ein paar Pixel groß und verschwindet unter dem Finger.
- Der Finger muss nur noch in die Nähe (`floraGrab`, das Nächste zählt), beim Halten wird der Keimling zur ausgewachsenen Blume und schwebt über dem Finger. Halten dauert etwas kürzer (0,45 s), ein leichtes Wackeln bricht es nicht mehr ab, am Bildrand wandert die Ansicht mit.

## 28 Dec 2026: Das Freundebuch ist ein richtiges Album (Sisi: "Ja, alles")
- Sisi: "how could you make it look nicer and like go there more often", "how could I make invite friends more appealing". Sie hat die Entwürfe gesehen und alles gewählt.
- Freunde sind Fotos an dem Ort, an dem sie gerade sind. Jeder hat eine Seite mit Lieblingsblume, Tier und "You are", dazu "Together" mit ersten Malen, Briefen und Bildern. Jeden Tag eine Frage zum Antippen; die Antworten der Freunde öffnen sich erst nach der eigenen.
- Einladen: der leere Rahmen "Who's missing?" führt zur Karte "Sisi saved you a flower bed". Der Link hat ein Vorschaubild, wer ihm folgt, sieht zuerst die Karte, dann die Anmeldung.
- Annahmen: keine Münzen; erste Male zählen ab jetzt und nur für einen selbst; Antworten und "You are" sind so öffentlich wie die Herzen; Brief und Bild gibt es jetzt auch auf der Freundesseite. Die Suche steckt hinter der Lupe.
- Technik: alle Regeln des alten Buchs in `style.css` sind raus (18 KB). Der Zurück-Pfeil bleibt beim Scrollen im Bild.

## 28 Dec 2026: Im Café mit A, B oder C antworten, zuerst bei Otto (Sisi: "answer a b and c", "never ending")
- Ein Tipp auf Otto öffnet ein Gespräch: er steht groß hinter einem Blatt Papier, man wählt aus drei Antworten, er reagiert mit Gesicht, Satz und Herzen. Fünf Kapitel Geschichte (der Hecht, der Knopf, Rosa), eins am Tag, dazu zehn Alltagsgespräche, die Regen, Ernte, Fische, Tiere und Gartentage kennen.
- Er merkt sich alles: nach frechen Antworten ist er beim nächsten Mal beleidigt, und Pia weiß Bescheid.
- Annahmen: zu den Schichten dazu statt ersetzen, keine Münzen, zwei Alltagsgespräche am Tag, keine KI. Offen: die anderen Bewohner und KI-Gespräche als Nachschub.

## 28 Dec 2026, Session 13:13: In der Schicht sieht man sich wieder ganz
- Rückblick: volle Suite auf main nach den Merges vom Vormittag, eine Rote: "jump everywhere" im Wald. Kein Fehler im Spiel: ein zufällig gelegter Stock der Schmiede lag unter dem Tipp-Punkt des Tests, und ein Tipp auf einen Stock läuft (richtig) zum Stock. Der Test räumt die Funde jetzt vorher weg (`__smithAway`).
- Beim Spielen gefunden (Sisis neue Schicht im Baum-Café): bei Cappuccino und Croissant stand man genau hinter dem Schokoladen- bzw. dem weißen Kuchen auf der Theke, vom eigenen Gesicht sah man nur den Haarrand. Jetzt stehen die vier Plätze hinter der Theke zwischen den beiden Kuchen (`shfStand` aus `CT_CAKES`), man sieht sich an jeder Kachel ganz, mit Schürze. Theke, Kacheln und Kuchen sind unverändert. Neue Prüfung in "shift".
- Angeschaut, sieht gut aus: Baum-Café auf Handy und Rechner, Marktstand, Papier der Garten-Tage, Orte auf der Karte.
- Spieler-Signale: keine neuen Spieler seit 20. Dez. Orte 15.-28. Dez: Garten 64, Café 22, Spielhalle 16, Wald 15, Haus 15, Besuche 10, Küche 2, Insel 1, Schreibtisch 1, Fotobox 1 (Baumhaus 0). Stimmen: Tiere 1. Sentry 7 Tage: nur der behobene Office-Crush-Fehler.
- Annahme: der erste Platz steht jetzt 14 px rechts von seiner Kachel, der letzte 11 px links; man lehnt sich hinüber, das liest sich besser als verdeckt zu sein.

## 28 Dec 2026: Der Einkaufswagen in der Leiste ist aus Holz (live)
- Sisi: "think about whether the blue cart looks good in the nav bar". Das Blau mit weißem Gestell sah nach Supermarkt aus. Aus drei Holz-Varianten nahm sie dieselbe Form in Holz mit gelben Rädern.

## 28 Dec 2026: Platz für 150 Pflanzen (live)
- André (Wunsch 12:11): "Ich brauche mehr Pflanzen, schon wieder alles voll". Die Grenze lag bei 40, jetzt 150 (Annahme; Platz ist je nach Größe für gut 230 bis 470). 60 Bilder pro Sekunde auch mit vollem Garten, Pflanzen außerhalb des Bildes werden nicht gezeichnet.
- Fehler behoben: Pflanzen unterhalb der oberen Farmbeete (y über 800) wurden beim Speichern nach oben auf y 800 geschoben. Schon verschobene lassen sich im Gärtnermodus umsetzen.

## 28 Dec 2026: Café Puck wohnt jetzt in einer alten Eiche, mit eigenen Schichten (Sisi: "Live")
- Sisi: "cafe puck complete redesign pls", "Soll vom vibe zum Rest passen", "Man sollte da auch selber eigene Schichten übernehmen", "whimsical". Nach acht Entwurfsrunden hat sie "Baum Café" gewählt.
- Die Bar steckt im Stamm, darüber wacht eine Eule. Rechts ein Balkon für zwei (man hüpft über Pilzstufen hoch), links eine Schaukel, Fliegenpilze als Tische, Baumstümpfe als Hocker. Abends leuchten Eichellampen, im Dezember liegt Schnee auf der Krone. Die Karte zeigt das Café als kleine Eiche.
- Schichten: ein Tipp auf die Tafel, man steht mit Schürze hinter der Theke, Ida macht Pause auf dem Balkon. Die Bewohner wünschen sich etwas in einer Blase, man bringt es ihnen. Bis zu drei Leute zusammen. Das Fenster "Serve" ist dafür weg.
- Technik: Hintergrund, Theke und Krone werden einmal pro Breite und Jahreszeit gemalt, ein Bild kostet so viel wie vorher. Sitzplatznummern sind geblieben.
- Annahmen: 70 Sekunden, 12 Gäste als Ziel, 15 Münzen wie bei Serve, höchstens dreimal am Tag. Endet die Schicht dessen, der angefangen hat, ist sie für alle vorbei. Terrasse, Garten ums Café und Kreidetafel sind raus.

## 28 Dec 2026: Im Bett liegt man jetzt wirklich
- Sisi: "Figur sieht im Bett weird aus". Bisher stand der Kopf aufrecht auf dem Kissen, mit Mütze und ohne Körper.
- Jetzt liegt der Kopf schräg auf dem Kissen (`rmSleepHead`, jede Frisur, Mütze und Brille ab), die Decke reicht bis zum Kinn und wölbt sich über dem Körper, der leise atmet (`rmDuvet`, geht mit jeder Bettform und jedem Muster, auch zu zweit).

## 28 Dec 2026: Eine Blume gedrückt halten und umpflanzen (live, Sisi: "Ja, live")
- André im Spiel: "Wie pflanze ich meine Blume um??". Der Gärtnermodus lag nur hinter "+ Add". Sisi zum Vorschlag: "Ja".
- Hält man eine eigene Pflanze gut eine halbe Sekunde, geht der Gärtnermodus auf, die Pflanze ist gewählt und lässt sich gleich weiterziehen. Undo und Done wie immer. Ein Tipp gräbt weiter nichts aus, ein Wisch schaut sich nur um.
- Annahme: etwas länger halten als bei Deko (`FL_HOLD` 550 ms), weil der Finger vor dem Wischen oft auf der Wiese ruht.

## 28 Dec 2026: sofort offline, wenn man die App verlässt
- Sisi: "Ist es up to Date ob ich online / offline bin? Also 1 sek nachdem ich nicht mehr in der App bin". Vorher meldete sich das Spiel beim Wegwischen, Sperren oder Tabwechsel nicht ab, der Server merkte es erst später.
- Jetzt meldet es sich beim Verstecken sofort ab und beim Zurückkommen wieder an (`signOff`), die Leitung bleibt offen. Das offene Freundebuch zeigt den Wechsel gleich.
- Annahmen: gilt auch für einen anderen Tab am Computer. Vier gewinnt wartet 20 s auf den anderen, damit ein kurzer Blick in eine andere App das Spiel nicht beendet.

## 28 Dec 2026: Vor dem Entenspiel wird gefragt
- Sisi: "Bei duck dive bitte vorher so eine frage, ob man das Mini Game spielen möchte. Und nur wenn man auf die Ente klickt. Soll reinspringen etc nicht beeinträchtigt im spielfluss".
- Ein Tipp auf die Ente zeigt unter dem Pool "Wanna play?" (Sisis Worte, immer gleich, ob grün oder nicht) mit einem Knopf, erst der startet das Spiel. Ein Tipp daneben schließt die Frage, und man springt oder läuft wie sonst.
- Nur noch die Ente selbst zählt; vorher war rund ein Drittel vom Wasser die Spielfläche. Die Blase beim Danebenstehen ist weg.
- Sisi: "Der Pool soll grün werden wenn man ihn nicht oft genug pflegt. Pflegen durch das Mini Game pls". Nach zwei Tagen wachsen Algen vom Rand her, nach drei ist er halb grün, nach fünf ganz. Ein Sprung der Ente macht ihn sauber, eine Runde ohne Sprung eine Stufe besser. Das Wasser im Spiel ist genauso grün und wird mit dem Platscher blau.
- Annahmen: zwei, drei, fünf Tage; heute fangen alle sauber an; gilt in jedem Stil, unter Eis sieht man nichts; Freunde sehen das Grün, sauber wird der Pool nur, wenn der Besitzer mitspielt. Man kann immer baden.
- Annahme: Spielt ein Freund schon, zeigt die Blase über der Ente das weiter an, die Frage nennt dann den Namen.

## 28 Dec 2026: opened letters look opened (live, Sisi: "Ya")
- Sisi: "Besserer überblick welche Briefe ich schon geöffnet habe bitte" (all of André's envelopes looked the same). New letters lie on top, coloured, with the red heart; opened ones below them, cream with brown ink and the day they came. With nothing new, the top envelope stands open with its sheet peeking out.
- Assumed: new before opened is better than purely by time. Friends' letters are pink or mint, cream now always means opened.

## 28 Dec 2026: Garten-Tage, eine Blume als Streak (live, Sisi: "Yes")
- Sisi: "Bau einen Streak ein. Sowas wie: Du warst so viele Tage im Garten. Aber in more whimsical tone".
- Oben neben den Münzen steht eine Blume: jeder Tag gibt ein Blütenblatt, nach sieben Tagen ist sie voll, die nächste Woche hat eine andere Farbe. Beim ersten Blick am Tag klappt darunter ein kleines Papier auf ("12 garden days in a row", dazu ein verspielter Satz) und geht von selbst wieder; ein Tipp auf die Blume zeigt es noch einmal.
- Annahmen: keine Münzen dafür; nach einer Pause beginnt die Reihe neu, alle Tage zusammen bleiben gezählt. Gezählt wird ab heute, frühere Tage sind nirgends gespeichert.

## 28 Dec 2026: Die Kiste öffnet sich als kleiner Marktstand (live, Sisi: "Ja, live")
- Sisi zur Karte "Your vegetables": "Das nicer gestalten", der Titel passe nicht, weil nicht nur Gemüse darin liegt, "sieht etwas langweilig aus".
- Jetzt "Your stand" (auch Eier, Wolle und Gebackenes liegen darin): gestreifte Markise (im Winter mit Schnee), Regale aus hellem Holz, jede Sorte als Haufen, der mit der Menge wächst, Preis auf einem Papierschild. Ein Tipp verkauft weiter eins, unten "Sell everything".
- Beeren, Ei, Wolle und Holz sind neu gezeichnet, so groß und fein wie das Gemüse (`tools/veg_stickers.py`); vorher waren sie gröber.
- Annahmen: keine Namen unter den Sachen (wie bei den Samen), der Satz "Tap one to sell it." ist weg; Ausverkauftes lässt seinen Platz leer, damit beim schnellen Tippen nichts verrutscht.

## 28 Dec 2026: Das Zimmer bekommt Möbel mit Charakter
- Sisi: "Was würdest du noch verbessern an dem Cottage Room?", fünf Vorschläge, "setzt es um". Alle fünf gebaut (`03-room-shapes.js`).
- Bett, Sofa, Schrank, Nachttisch, Stehlampe und Teppich in je sechs Formen, in allen Farben; ein Look zieht die passenden an. Das Zimmer steht auf einer Wiese unter dem Himmel der Uhrzeit. Bett in der Ecke, Mitte frei. Auf Sofa und Sitzsack sitzt man, Mochi schläft auf dem Teppich, die Ernte liegt im Regal, über dem Bett hängt ein Bild mit dem liebsten Freund.
- Annahmen: Formen kosten nichts, wie Farben. Selbst verschobene Möbel bleiben, wo sie stehen, alles andere bekommt den neuen Platz. Liegt nichts in der Kiste, zeigt das Regal Sorten, die zum Gartenlevel passen.

## 27 Dec 2026: Neue Kräfte ab Level: Küken, Frosch, Schaf (live, Sisi: "Live")
- Sisi zu den Ideen, warum man aufsteigen will: "Neue Kräfte: Ab Level 3 kannst du andere in Küken verwandeln, später in einen Frosch oder ein Schaf. Das wäre wie bei Panfu. ja".
- Auf der Karte eines Mitspielers steht statt "Chick" jetzt "Magic". Dahinter die drei Tiere nebeneinander; was man noch nicht hat, ist ein grauer Umriss mit seinem Level (ein Tipp öffnet die Levelkarte). Frosch und Schaf sind neu gezeichnet, von vorn, hinten und der Seite, mit eigenem Hüpfen und eigenem Laut.
- Annahmen: Küken Level 3, Frosch 5, Schaf 7 (dazwischen liegen die Gartenstile). Wer noch unter Level 3 ist, hat das Küken erst wieder ab Level 3.

## 27 Dec 2026: Kiss, Duel und Push neu, schlicht wie die anderen Sticker
- Sisi: "push sieht hässlich aus grad", "duel auch", "hug und kiss zu ähnlich", dazu ihr Bild von Lippen für Kiss. Eine Runde mit größeren, schattierten Stickern (Teddy, Milchshake) lehnte sie ab: "ich will es bei simplen icons belassen".
- "Statt Duel bitte Rock Paper Scissors hinschreiben", "push schöner", "besserer icon", dann "bitte simpler", "soll eine Hand darstellen": eine schlichte Scheren-Hand in der eigenen Hautfarbe.
- "Alles besser alignen": gleich breite Spalten, volle Reihen, Rock Paper Scissors steht zuletzt (`actGrid`).
- Kiss = Lippen, Push = Boxhandschuh; Hug, Splash und Chick bleiben, wie sie waren.
- "Don't put date there": kein Date-Sticker mehr auf der Karte, zum Date lädt man im Freundebuch ein ("Ask on a date").

## 26 Dec 2026, late evening: a smooch for the kiss
- Sisi: "so ein niedlicher Knutsch Geräusch", "nur beim Küssen". Before, the kiss was one very quiet 70 ms beep. Made live in `10-love.js` (mm, suck, pop on the peck, ah), both kissers hear it.
- A teasing "nänänä" for the water balloon (sung, then whistled) was tried and turned down, 27 Dec: "splash Wasser Geräusch vom Anfang war schon besser". The splash stays as it was.

## 27 Dec 2026, Session 13:13: zwei rote Tests, Katalog am Rechner, weniger Arbeit pro Bild
- Rückblick: Auf main waren nach den Merges vom Vormittag zwei Journeys rot. "game center": der Test legte sein Ersatz-Plugin unter `window.__gk` ab, den Namen nimmt seit heute der Gärtner-Modus für seine Test-Hooks (jetzt `__gcFake`). "bench": Ziehen ohne Halten ist seit dem Gärtner-Modus ein Wischen; der Test hält jetzt kurz. Beides Tests, kein Fehler im Spiel.
- Katalog am Rechner: Die letzte Seite des Garden-Buchs (Mochis Betten) stand allein als schmale Seite, das Buch schrumpfte. Jetzt geht die Wiese daneben auf einer leeren Seite weiter, das Buch bleibt gleich breit. Nur draußen (Wiese, Teich); ein Buch mit einer einzigen Seite drinnen (Outfit) bleibt eine Seite, ein leerer Laden sah unfertig aus.
- Weniger Arbeit pro Bild: Zelte, Trockengestell, Werkzeug, Knochen und Holzklötze im Lager der Neandertaler wurden jedes Bild Pixel für Pixel gezeichnet, jetzt einmal als Bildchen (Pixel für Pixel gleich, geprüft). Die Randfarbe für die Browserleiste liest nicht mehr zweimal pro Sekunde Pixel aus dem Bild zurück (bremst auf Handys die Grafik), nur noch nach einer Änderung der Ansicht und einmal pro Minute.
- Gemessen (6x gebremst, Zeit im eigenen `frame()`): Wald vorher 22/18/17 ms, nachher 13/19/14 ms. Die Messung schwankt auf der Cloud-Maschine stark, also: etwas weniger, keine große Zahl. Der Wald bleibt der langsamste Ort (am Tag wie in der Nacht ganzflächige Lichtkarten).
- Dabei behoben: Die Lobby meldete sich öfter als nötig, weil `if (sig === lobSent) return;` hinter einem `//`-Kommentar stand (seit dem 14. Dez offen).
- Werkzeug: `test/perf.py` lief nicht mehr (die Seite ist seit dem 25. Dez in Teile zerlegt), jetzt mit `dist/whole.html` und einer ruhigeren Zahl `js`. `test/probe.py` macht mit `SHOT=<ordner>` auch Bilder.
- Spieler-Signale: keine neuen Spieler seit 20. Dez. Orte 14.-27. Dez: Garten 69, Café 27, Spielhalle 18, Wald 17, Haus 16, Besuche 10, Insel 2, Küche 2, Schreibtisch 1, Fotobox 1. Stimmen: Tiere 1. Sentry 7 Tage: nur der schon behobene Office-Crush-Fehler.

## 27 Dec 2026: Sonne und goldener Abend im Wald (live, Sisi: "Live")
- Sisi: "überlege wie man wald noch bisschen nicer machen kann". Nachts hatte er Stimmung, am Tag war alles gleich hell. Jetzt liegt Schatten unter den Kronen, Lichtung, Camp und Ufer liegen in der Sonne, Strahlen fallen durch die Bäume. Morgens und abends wird es golden und geht in die Nacht über.
- Dabei behoben: In der Dämmerung lag ein grauer Schleier über dem Wald, weil Schwarz beim Bauen auf einen Palettenton gerückt wurde.
- Gemessen (6x gebremst): am Tag etwa 40-47 statt 25-40 ms pro Bild, nachts wie bisher etwa 55.
- Weitere Ideen, nicht gebaut: Farne und Vögel reagieren auf dich, kleiner Wasserfall als Quelle, scheues Reh in der Dämmerung.
- Annahme: Es scheint auch dann die Sonne, wenn es in München regnet; der Wald zeigt kein Regenwetter.

## 27 Dec 2026: Gärtner-Modus, nichts mehr aus Versehen ausgraben (live)
- André (Wünsche 10:10 und 10:19): beim Ausgraben von Bäumen kann man dahinter nichts anklicken und gräbt aus Versehen etwas aus; dafür lieber ein Gärtnermodus zum Verschieben und Löschen. Sisi: "Pls fix".
- "+ Add" -> "Gardener": ziehen verschiebt (jetzt auch Pflanzen), antippen zeigt einen Knopf ("Dig up" oder "Store"), "Undo" für jeden Schritt, "Done" beendet.
- Sonst hebt oder gräbt ein Tipp nichts mehr aus. Pflanzen, die kein Wasser brauchen, lassen den Tipp durch zu dem, was dahinter steht.
- Ersetzt Sisis Direkt-Antippen vom 13. Dez. Annahmen: kurz halten und ziehen geht auch ohne Modus weiter (außer bei Pflanzen); Ausgraben gibt keine Münzen zurück, wie bisher.

## 27 Dec 2026: Kleine Welt zurück, Einrichten ohne Gefriemel
- Sisi: "Wie am Anfang", dann "überlege wie der Spieler einfacher sein zimmer individualisieren kann und es nicht so friemelig ist auf handy display"; ihre Wahl: "Ja, mit der Kleinen Welt". Das schräge Eckzimmer vom 25. Dezember ist wieder da, das Zimmer von vorn (samt `03-roomview.js`) liegt in git.
- Neu: eine Karte unten zeigt immer das, was man antippt. Ganze Looks mit einem Tipp (fünf, dazu "Surprise" und Undo), Wand, Boden, jedes Möbel in allen Farben, freie Plätze mit Plus. Pfeile gehen zum nächsten Möbel. Das Zimmer rutscht hoch und bleibt ganz zu sehen.
- Möbel direkt ziehen geht auch ohne Farbrolle ("direkt mit drag & drop").
- Annahmen: Unbekanntes aus dem Laden steht erst zur Probe da, der zweite Tipp kauft. Plätze aus dem Zimmer von vorn passen hier nicht und fallen weg, Farben, Wand und Boden bleiben. Abends warmes statt blaues Licht. Am Rechner ist das Zimmer größer.

## 27 Dec 2026: Pflanzen im ganzen Garten (live)
- André (Wunsch 00:09): "Ich will auch in den anderen Bereich Sachen pflanzen können etc. nicht nur oben". Sisi: "Pls fix".
- Pflanzen gehen jetzt überall auf der Wiese, vom Haus bis zur Farm. Die neue Pflanze schwebt da, wo man gerade steht. Wischen daneben bewegt den Garten, am Bildrand zieht die Ansicht beim Schieben mit.
- Frei bleiben Wege, Hecke, Teichufer, Beete, der Platz fürs nächste Beet und alles, was schon steht (auch unter Hängematte und Wippe).
- Steht eine Pflanze, wo später ein Beet hinkäme, rückt das Bauschild auf den nächsten freien Platz. Dabei behoben: ein so ausgewichenes Beet sprang nach dem Kauf auf seinen alten Platz zurück.
- Annahme: das Gemüsebeet bleibt nur für Essen, daran ändert sich nichts.

## 27 Dec 2026: Klee mit vier Blättern, Glockenblumen neu (live)
- Sisi zu den Glockenblumen in der Samenkarte: "sieht komisch aus"; "will ein vierblättrigeres Kleeblatt". Der Klee hat jetzt vier getrennte Herzblätter. Glockenblumen und Mondpilze aus dem Wald sind im Garten im Stil der anderen kleinen gezeichnet, der Farn hat dort einen grünen statt fast schwarzen Rand (im Wald unverändert).

## 27 Dec 2026, login link opens the app (for 1.0.2)
- André: tapping the link in the login email in the app opened the browser. Now the page signs in from `?token_hash=`
  (`bridge.js`), the app opens such links itself (Associated Domains + `.well-known/apple-app-site-association`). Needs Sisi's
  template change in Supabase (docs/APPSTORE.md) and build 7. Journey "login link".

## 27 Dec 2026: Das Backhaus (live seit 28 Dec)
- Andrés Wunsch: "Man braucht mehr Arcs auf die man hinarbeitet eg neue Gebäude, neue Tiere, kochen, Handwerk etc." Vier Vorschläge mit Bild (Backhaus, Kuh großziehen, Werkstatt, Heißluftballon), Sisi wählte das Backhaus.
- Auf der Farm in drei Schritten: Bauplatz, Ofen, Haus, gebaut aus Stöcken und Steinen vom Wald. Sechs Rezepte, eins hat man, die anderen schenken Pia, Otto, Leon, Marta und Ida.
- Annahmen: ab Level 3; 8 und 8, dann 12 und 12; ein Gast am Tag, er zahlt den doppelten Preis; Backzeit 10 Minuten bis 4 Stunden; Karotten- und Erdbeerkuchen brauchen ein Ei vom Huhn.
- Seit man überall pflanzen kann: der Platz vom Backhaus bleibt frei, und wo schon etwas wächst, weicht der Bauplatz aus.
- Offen: die anderen drei Ziele.

## 27 Dec 2026: Die kleinen Pflanzen schöner, dazu eine blaue Lilie (live)
- Sisi: "Make smaller plants prettier", dazu drei Beispielbilder, "Die sollen zum Garten passen". Alle zwölf neu gezeichnet: eine große Blüte statt vieler kleiner, Rand in der eigenen dunkleren Farbe statt Schwarz, Licht von links oben, zwei geschwungene Blätter. Die Bilder waren nur Stilvorlage, Farben aus der Palette des Gartens.
- Dazu eine dreizehnte nach ihrem vierten Bild: die blaue Lilie (`bluelily`), sechs geschwungene Blätter, kräftig blaue Mitte. Annahme: 4 Münzen, 30 Minuten.
- Annahme: Maiglöckchen statt Krokus (schon gesetzte Krokusse werden Maiglöckchen).

## 27 Dec 2026: Das Schaf neu gezeichnet (live)
- Sisi: "Schaf redesign", ihre Wahl aus drei Entwürfen: das Wolkenschaf. Helles Gesicht, Hängeohren, Locken am Rand, zwei dunkle Hufe, gleicher Stil wie Huhn und Hase. Vorher braunes Gesicht mit runden Ohren.
- Nicht gewählt: dunkles Gesicht, Wollknäuel mit Blume.

## 27 Dec 2026, iOS app: notifications and Game Center (for 1.0.2)
- Built: Sisi's "ja pls enable" and "Ja mach das". Plugins `GardenPush` and `GameCenter` in `CapacitorView.swift` (no npm package),
  `12-push.js` (question at the first sowing or letter, local note for ripe crops, letter push through agents 'push-letter' and APNs),
  `12-gc.js` (sign-in, seven leaderboards, eight achievements, Trophies in the menu). Web unchanged outside the app.
- Needs: Sisi's APNs key as Supabase secrets (`APNS_KEY`, `APNS_KEY_ID`) and an agents redeploy for letter pushes; leaderboards and
  achievements created in App Store Connect; build 7 as 1.0.2. Update 1.0.1 (Mochi icon, Game Mode) is waiting for review.

## 27 Dec 2026: Schere, Stein, Papier (live)
- Sisi: "Will andere zum Duell herausfordern, Schere Stein Papier, wie bei panfu, da bei hug und kiss einsetzen"; dann zwei Bilder vom Original: "soll so aussehen im spiel ungefähr bei uns", "der andere kann nicht sehen was man ausgewählt hat".
- Sticker "Duel" neben Hug und Kiss. Nimmt der andere an, geht für beide eine Karte auf: Preis, Namen, Zeitbalken, links die eigenen drei Hände, rechts Fragezeichen, in der Mitte zwei Arme in Haut- und Ärmelfarbe. Drei Punkte gewinnen.
- Die gewählte Hand wird erst verschickt, wenn beide gewählt haben. Der grüne Rahmen sagt nur, dass jemand fertig ist.
- Die Sticker-Karte hat zwei gleich lange Reihen, wenn mehr als fünf Sticker darauf sind.
- Annahmen: 15 Münzen für den Sieg (im Original 50), höchstens dreimal am Tag; 12 Sekunden zum Wählen, dann nimmt das Spiel irgendeine Hand; nur im Garten, auch mit Fremden.

## 27 Dec 2026: Neandertaler und Ida hören besser hin
- Zwei Tests schlugen fehl ("cave", "cafe"). Neandertaler: Lief einer hinter dem anderen vorbei, antwortete der vordere, auch wenn man den hinteren antippte. Jetzt antwortet der, dessen Mitte dem Finger am nächsten ist (`caveFigAt`).
- Ida antwortete richtig, der Test tippte nur schneller als ein Mensch (in den ersten 0,4 s nach dem Öffnen nimmt ihr Fenster keine Tipps an). Der Test wartet jetzt kurz.
- Dabei gefunden: Schickte man Ida etwas, während sie noch nachdachte, war der Satz weg. Jetzt bleibt er im Feld stehen.

## 27 Dec 2026: Andere in ein Küken verwandeln (live)
- Sisi: "superpower dass man andere spieler in so ein Küken verwandeln kann wie bei panfu einbauen pls". In Panfu war das die Kraft von Level 22: für kurze Zeit ein kleines Küken.
- Mitspieler antippen, "Chick": ein Fläschchen fliegt hinüber, Puff, und der andere ist 30 Sekunden ein Küken, an jedem Ort. Laufen, chatten, reiten, schwimmen und sitzen gehen weiter, der Name bleibt (`10-chick.js`).
- Annahmen: kostenlos und ab Level 1, geht mit allen im selben Garten; wer schon ein Küken ist, kann nicht nochmal verwandelt werden; zurückverwandeln (Rache) geht.
- Sisi, kurz nach dem Livegehen: "nur für 10 Sekunden ein Küken und dann wieder normale figur". Jetzt 10 statt 30 Sekunden (`CHK_MS`).

## 27 Dec 2026: Entenspiel schwieriger, mit Federgeräusch
- Sisi: "das spiel bei panfu wirkt irgendwie schwieriger", "bei uns wirkt es, als ob jede Distanz zwischen den einzelnen Stufen klappen würde", "außerdem mag ich das bounce Geräusch da".
- Im Original nachgemessen: der Vogel schafft gut eine Zahl am Turm, unsere Ente schaffte mehr als anderthalb. Jetzt klettert sie höchstens 38 statt 48 (`DV_REACH`), und man fliegt weit über ihre Reichweite hinaus (`dvPeak`): oben am höchsten Punkt werfen ist zu hoch, man muss den Moment treffen.
- Jede Landung auf dem Trampolin klingt nach Federn (`Sfx.boing`), selbst erzeugt, bei hohen Sprüngen tiefer und länger.
- Annahme: wie im Original braucht man ungefähr neun gut gesetzte Pfeile von zwölf.

## 26 Dec 2026: Überall gleich laufen und springen (live)
- Sisi: "Bewegung des Avatar überall gleich, d.h. im Garten bitte z.B. auch springen können". Bisher sprang man nur auf dem Jahrmarkt, im Garten ging es nur mit Doppeltipp.
- Jetzt überall dieselbe Regel wie auf dem Jahrmarkt: nah tippen = laufen, weit tippen = ein Sprung dorthin. Doppeltipp springt auch auf kurzem Weg, am Computer hüpft die Leertaste. Freunde sehen die Sprünge an jedem Ort.
- Annahmen: Im Wald bleibt man auf Brücke und Weg, Anschleichen und Finger-ruhen-lassen bleiben Laufen; auf Mochi und dem Traktor ändert sich nichts.

## 26 Dec 2026, nachts: Der Briefkasten sieht nach Post aus
- Sisi: "Ideen wie man Mailbox schöner machen kann", "Zeig Vorschau", dann "Ja, mit Reply und Herz".
- Statt der Karte geht der Briefkasten selbst groß auf: Umschläge mit dem Gesicht vom Absender als Briefmarke, neue mit rotem Herzsiegel. Ein Tipp bricht das Siegel, der Brief gleitet heraus. Darunter Reply und Love, Report hinter drei Punkten (`10-mail.js`).
- Entschieden (Sisi): im eigenen Briefkasten darf man wieder antworten (war seit 16. Dez raus).
- Annahmen: ein Herz pro Brief, es kommt beim Freund als kleiner Brief an und zählt nicht für Freundschaftsherzen; gelesene Briefe öffnen ohne Bewegung; Farben des Kastens folgen dem Gartenstil.

## 26 Dec 2026: Mehr Pflanzen und zwölf kleine (live)
- André (Wunsch 19:38): "Ich will mehr Pflanzen setzen können + mehr auch kleine Pflanzen etc. zur Auswahl". Sisi: "Das letzte pls".
- 40 statt 10 Pflanzen auf der Wiese. Zwölf kleine, von Hand gezeichnet (Gänseblümchen, Klee, Löwenzahn, Krokus, Pilze, Mohn, Tulpen, Narzissen, Vergissmeinnicht, Sukkulente, Röschen, Kaktus), 1 bis 5 Münzen, 5 min bis 1 h.
- Kleine stehen dicht beieinander, man läuft hindurch, einmal gießen reicht für die Gruppe, und nach dem Haken schwebt gleich die nächste daneben, bis man × tippt.
- Die Samenkarte hat zwei Reiter, Small und Big, sonst verdeckt sie die Wiese.
- Annahmen: Preise und Zeiten; über kleinen keine Gießblasen; Freunde gießen bis zu 40 statt 10 Pflanzen.

## 26 Dec 2026, evening: the room's layout again
- Sisi: "Sieht nicht gut aus", then "Generell Layout". The room was too long: everything stood along the walls, half the floor was empty, bowl and dog lay behind the buttons.
- Built: floor 200 instead of 260 deep, three zones (sleeping, desk and records, living on a big rug), a low front wall under the buttons, window over the bed, pictures left and right of it, garland clear of the top bar.
- Fronts, tops, wallpaper, floor, rug and window painted in screen pixels (before, floor units smeared them). Evening: lamps on, warm, instead of the blue tint and hard light ovals.
- While you nap near the door the prompt says "Get up", not "Go outside".
- Saved places stay; the ones too far down move to the nearest free spot (assumption: fine, the room went out only this morning).

## 26 Dec 2026, abends: Mochis Bett funktioniert wieder überall (live)
- André: "Das Alpaka Bett funktioniert nicht". Nachgestellt: Stand Mochi unten beim Gemüse, blieb er am Heckentor hängen und kam nie an. Saß man auf ihm, passierte beim Tipp aufs Bett nichts.
- Jetzt geht er erst ganz durchs Tor. Wer reitet, steigt beim Tipp ab und Mochi geht schlafen. Zweimal tippen ruft ihn nicht mehr zurück, ein langsamer Tipp zählt auch, ein geparkter Traktor hält ihn nicht auf.

## 26 Dec 2026: Auf die Parkbank setzen (live)
- André (Wunsch 19:40): "Man kann dich nicht auf die Parkbank setzen". Sisi: "Fix". Ein Tipp auf die gekaufte Bank hob sie hoch, im Garten von Freunden passierte nichts.
- Jetzt läuft man hin und setzt sich, im eigenen Garten und bei Freunden, auch zu zweit nebeneinander. Tipp daneben oder Pfeiltaste = aufstehen. Verschieben geht weiter durch Ziehen.
- Gebaut mit den Plätzen vom Lagerfeuer (Platz 2 bis 4), nichts Neues gespeichert.

## 26 Dec 2026: Gelesene Briefe bleiben gelesen (live)
- André (Wunsch 19:41): "Die Briefe sind immer wieder ungelesen in der Post".
- Zwei Ursachen: Was gelesen ist, stand nur im Browser des einen Geräts (anderes Gerät, App oder gelöschter Browserspeicher = alles wieder ungelesen). Und jede gegossene Pflanze machte aus der Gieß-Nachricht eine neue.
- Neu: Gelesenes steht im Konto (Zeile `zoo`, Feld `rd`), alte Merker vom Gerät ziehen mit um. Gießen ergibt je Freund und Tag eine Nachricht.
- Annahme: die letzte Gieß-Nachricht erscheint nach dem Update einmal neu.

## 26 Dec 2026: Das Huhn legt Eier (live)
- Sisi: "Huhn Soll Eier legen können". Bisher lag nur einmal am Tag ein Ei plötzlich neben dem Huhn, das sah man kaum.
- Neu: ein kleines Strohnest neben seinem Platz. Das Huhn läuft hin, setzt sich, ruckelt, gackert, und das Ei liegt im Nest. Ein Tipp aufs Nest bringt alle Eier in die Kiste.
- Annahmen: alle acht Stunden ein Ei, höchstens drei warten (vorher eins am Tag); ein Ei bringt weiter 10 Münzen. Das neueste legt es erst, wenn man hinsieht. Besucher sehen das Nest, aber keine Eier.
- Sisi: "Visuell schöner pls". Huhn neu gezeichnet (Schwanzfedern, Kamm, Flügel, kuschelig im Sitzen), geflochtenes Strohnest, drei Eier in Creme, Rosé und Braun.

## 26 Dec 2026: Duck Dive spielt sich wie das Vorbild (live)
- Sisi: "Sprungbrett ist irgendwie nicht so hoch", "Blümchen Muster auch unnötig", "Konzentrier dich wirklich aufs Spiel und wie es bei panfu ist". Das Original nochmal gespielt und verglichen.
- Turm 340 statt 230 Pixel und schlicht. Jeder geworfene Pfeil macht die Sprünge höher, mehrere Pfeile pro Sprung, die Ente klettert allein und springt oben von selbst. Raus: Ballon, Pfeilblase, Schaum, goldene Zone, Brett-Timing, Tiere mit Noten.
- Neu von uns: ist der nächste Pfeil zu weit weg, flattert die Ente.

## 26 Dec 2026: Pflanzen erst verschieben, dann einpflanzen (live)
- André (Wunsch 19:27): "wenn man es verschieben will wird es sofort da gepflanzt wo man es hinschiebt". Sisi: "Fix his last point. Make it more user friendly."
- Ziehen oder woanders hintippen verschiebt die schwebende Pflanze nur noch, so oft man will. Erst der grüne Haken über ihr pflanzt sie ein (am Computer auch Enter), das × legt sie zurück. Beim Ziehen bleibt sie da am Finger, wo man sie anfasst.
- Annahme: am Computer folgt sie nicht mehr von selbst der Maus, sonst käme man nie an den Haken; Handy und Computer sind jetzt gleich.

## 26 Dec 2026: Duck Dive passt besser zum Garten (live)
- Sisi: "Judge design cohesiveness and aesthetics". Eigenes Urteil: das Spiel selbst gut, der Hintergrund wirkte wie aus einem anderen Spiel (Palme, olivgrüne Büsche, fleckige Berge, Schaum wie leere Sprechblase, zwölf Pfeile über dem Turm).
- Gebaut: Bäume und Grün vom Garten statt Palme, ruhige Berge in zwei Tönen, ein cremefarbener Turm für alle Runden, Seifenblasen, Pfeilzahl auf einem Papierschild wie die Münzen, Sonne und Mond frei am Himmel, am Handy keine Hütte mehr. Spielablauf unverändert.

## 26 Dec 2026: Duck Dive noch einmal neu, wie das Vorbild wirklich spielt (live)
- Sisi: "I think pool game is better designed in panfu, pls redo". Diesmal das Original angesehen (Bild und Spielablauf), statt nach Beschreibungen zu bauen. Übernommen ist die Idee, nicht die Kunst.
- Neu: nah dran, riesiger bemalter Turm am linken Rand, Figur von der Seite auf einem großen Trampolin, jeder Sprung etwas höher, das Bild fliegt mit in den Himmel und mit der Ente hinunter ins Becken. Berge, Wald, Umkleide. Turm 230 statt 150 hoch.
- Sisi: "Ja aber bisschen farblich zu wild". Hintergrund, Turm, Hütte und Pfeile ruhiger, dann live.
- Gelernt: bei einem Vorbild zuerst echte Bilder suchen.

## 26 Dec 2026: Duck Dive neu, im eigenen Fenster (live)
- Sisi: "als separate Mini Game Fenster", "mehr wie Panfu Spiel", "Sprungbrett statt Blume", dann "redesigned das Spiel, dass es nicer aussieht und mehr Spaß macht". Trampolin auf einer Wolke, Pfeile an den Sprungturm, die Ente klettert daran hoch, das Bild fährt mit. Ballon, Pfeile in der Blase, Schaum; Absprung vom Brett, Saltos per Tipp, Noten von Katze, Huhn und Hase. Jeder Turm ist höher, hat eine andere Farbe und Tageszeit.
- Sisi: "ich komme nicht auf das Entenspiel". In der Fassung im Garten nahm die Blase über der Ente keinen Tipp an, und stand der Pool weit links, startete auf dem Handy nichts, weil die Figur ihren Platz nicht erreichte. Jetzt öffnen Ente und Blase das Spiel sofort, von überall.
- Sisi: "soll aber simpler aussehen", dann "mehr wie bei Panfu". Zwei Entwürfe (Freibad, Insel), sie nahm das Freibad: ein festes Bild mit Sprungturm, Trampolin am Boden, Palme und großem Pool. Man springt neben dem Turm so hoch wie der Turm, nichts fährt mehr mit, die Wolke ist weg. Jede Runde ist schneller und hat einen anderen Turm ("Next" statt "Higher").
- Sisi: "live aber bitte Sprungbrett redesignen davor". Neu gezeichnet: langes blaues Brett mit roter Spitze, Plattform mit Geländer, Leiter am Turm.
- Annahmen: Münzen wie vorher (höchstens 16, drei bezahlte Sprünge am Tag); sechs Runden, danach bleibt es bei der schnellsten.

## 26 Dec 2026, Session 13:13: Feuerwerk an Silvester, zwei Fehler weg
- Gebaut: An Silvester ab 17 Uhr (sobald es dunkel ist) bis halb zwei gehen über dem Himmel des Gartens ab und zu Raketen hoch und zerplatzen in warmen Farben, um Mitternacht öfter. Nie hinter dem Gartennamen oder vor dem Baumhaus, nur in Stilen mit normalem Himmel, kein Ton, nichts gespeichert (`10-nye.js`, Journey "new year").
- Behoben (Sentry, 25 Dec): Im Office Crush warf am Handy jedes Loslassen einen Fehler (`arcG.up is not a function`): das Spiel nannte seinen Hochkant-Schalter `up`, die Arcade hält das für die Loslassen-Funktion. Heißt jetzt `tall`, die Arcade prüft, ob es eine Funktion ist. Office Crush prüft jetzt, dass Loslassen keinen Fehler wirft (fiel mit dem alten Code durch).
- Behoben: Im neuen Zimmer lag unter dem Weihnachtsbaum ein grauer, eckiger Schatten (der Schatten des Pflanzen-Platzes); der Baum hat nur noch seinen runden.
- Spielerzahlen: seit 20. Dez keine neuen Spieler; Orte 13.-26. Dez: Garten 73, Café 33, Wald 21, Arcade 20, Haus 15, Besuche 9, Insel 2, Küche 2, Schreibtisch 1, Fotobox 1. Abstimmung: pets 1. Sentry: nur der Office-Crush-Fehler (1x).
- Tests: "house" und "quiet frames" (Computer) waren auf main rot, weil die Stilkarte seit gestern eine eigene Karte ist und der neue Bilderbuch-Katalog keine Pixelbilder hat; beide Journeys prüfen jetzt die neue Stelle (Stilkarte `#gsM`, Idas Speisekarte). Im Spiel war nichts kaputt.
- Werkzeug: `test/frames.py` macht einen Bildstreifen von etwas, das sich bewegt (ein Standbild des Feuerwerks sah aus wie gepunktete Kränze).
- Annahmen: Feuerwerk ohne Ton (sieben Stunden Knallen wären zu viel); Silvester nach Gerätedatum, wie der Weihnachtsbaum.

## 26 Dec 2026, quicker through the long room
- Built: a tap on something far away in the cottage's room makes you run there (the wardrobe from the door took 4.3 s). Journey "chat+panels" waits for the way and belongs to `03-room` now; the wardrobe itself always worked.

## 26 Dec 2026: Der Wald in einer Handschrift (live, Sisi: "Yes")
- Sisi nannte sechs Punkte, die die Qualität drücken (Pixeldichte, Konturen, Fluss, Brücke, Schatten, Weg), am deutlichsten: großer Baum neben simplen Beerenbüschen.
- Beerenbüsche, Baumstamm, Rotkehlchen, Farne, kleine Eichen und der Lianen-Ast sind neu gezeichnet, aus denselben Blattpolstern und derselben Rinde wie die alten Bäume. Pflanzen haben eine dunkelgrüne Kontur, Dinge und Tiere die Tintenkontur.
- Der Schnee auf den Kronen sah wie eine weiße Kontur aus; jetzt sind es einzelne Schneehauben, der dunkle Waldrand hat keinen.
- Fluss mit Buchten, Erdkante, kleinen Stränden, Steinen, Seerosen; er kommt hinter dem großen Baum hervor, keine abgeschnittenen Stücke mehr. Brücke mit zehn verschiedenen Brettern, Pfosten und Seilen. Weg mit wechselnder Breite, ausgetretenen Stellen, Kieseln, ohne Steinplatten.
- Weiche gemeinsame Kronenschatten nach rechts unten, dunkler Kontakt am Boden und Grashalme vor jedem Fuß. Neue Datei `03-forest-ground.js`.
- Annahmen: Laufwege, Wasser zum Laufen und alle Plätze sind unverändert. Der Avatar bleibt, wie er ist, er gilt im ganzen Spiel.

## 26 Dec 2026, the shovel itself redrawn (live, Sisi: "Live stellen")
- Sisi: "Schaufel schöner machen": round red grip like the roof, wooden shaft, light steel blade, stuck in a little heap of earth; in your hands and in the catalogue the whole blade shows.

## 26 Dec 2026: Teich etwas schmaler (live)
- Sisi: "Teich ein kleines bisschen weniger breit damit man gut durchkommen kann". 12 Pixel weniger auf jeder Seite (`POND.rx` 64 statt 76), Höhe, Steg und alles drumherum unverändert, in allen Stilen. Seerosen, Kois, Schilf und Flamingo sind mitgerückt (`POND_PADS`).
- Gespeichertes bleibt, wo es ist; am Ufer ist jetzt einfach Wiese.

## 26 Dec 2026, the room fills the phone's screen
- Built: the cottage's room is seen straight from the front and as big as the screen (Sisi: "Ansicht die freundlicher ist fürs Handy", "Über ganzen Bildschirm", then "Ja, so bauen" on the picture). Everything about 1.75x bigger on her phone, twice as long a floor, colours, walls, floor and things work as before. Shorter screens scroll, a computer shows it in the middle.
- Decisions: old places of the furniture were for the corner room and are left out once; everyone starts with the usual places, colours and walls stay. Things hang only on the back wall. Pieces no longer turn by themselves near a wall.
- Assumption: the door mat lies in the middle at the bottom, between the shop button and the place's own button.

## 26 Dec 2026: Der Traktor ist kleiner und warm rot (live, Sisi wählte "Warmes Rot")
- Sisi: "Traktor etwas kleiner machen / Und niceres rot / Gerade passt das rot nicht / Oder Gelb". Beide Farben neben dem alten gezeigt, sie nahm das Rot.
- Neu gezeichnet auf 42 x 28 (vorher 48 x 32). Figur, Blume und schwarzer Umriss bleiben. Mähwerk, Säkasten und Pflug haben dasselbe Rot und sitzen 3 Pixel näher am Traktor (`FLD_REACH`, `fldStart`).

## 26 Dec 2026, shovel: softer shapes, calmer digging (live, Sisi: "sonst ok")
- Sisi on her iPhone: "Gerade ist die Form die raus kommt weird", "das geht zu schnell", "Denke Bedienungsfreundlichkeit".
- Built: water and flowers with a soft outline instead of stairs; the finger marks, your own figure digs it scoop by scoop; a ring that nearly closes fills up; ducks, lily pads, butterflies; grounds on one sheet of paper, Undo and Done by the thumb; slower scrolling at the edge while painting.
- Sisi, 26 Dec morning: "es sollte zum bisherigen Stil des Gartens passen und man sollte nicht zu schnell aus Versehen zeichnen": water like the garden's pond, boards like the jetty, flowers in the meadow without a dark mat; opens on Move, taps and slips draw nothing, digging starts when the finger lifts.
- Sisi, 08:36: "Das ist zu schnell (man malt zu schnell aus Versehen was)": with a ground picked a swipe now moves the view, only a finger that rested 0.28 s draws.
- Sisi, 08:39: "Es sollte halt nicht so kleinteilig sein, die einzelnen Quadrate": the shovel lays whole tiles, 18 px wide instead of 12, on a fixed grid; a shaky finger no longer makes little steps.
- Sisi, 08:43: "Blumen Boden sollte schöner aussehen": first a bed of small blossoms, then three more drafts (wild meadow, bushes, tulip rows): "Sieht nicht schön aus". Now few, big, hand-drawn blossoms with their own rim, stem and leaves, right in the lawn. "Nimm die lilanen da raus sonst ok": only tulips and daisies.
- Decisions: what you paint is saved at once, only the picture follows; paths and boards keep straight steps (her rule); Move stays, two fingers alone are hard to discover.
- Assumptions: five tiles a second, a long line never much longer than about three seconds; a ring counts as closed when its ends are 40 px apart.

## 26 Dec 2026: Der Katalog ist ein Bilderbuch (live, Sisi: "Ja, live")
- Sisi: "Wie Kataloge schöner machen" (Bild vom Garden-Cover). Drei Entwürfe (Bilderbuch, Stickerbogen, Marktstand), sie nahm das Bilderbuch: Cover mit Baumhaus, jede Seite eine kleine Szene, Preise auf Schildern, bunte Reiter, Münzen nur noch einmal (die Leiste oben bleibt hell).
- Home und Outfit öffnen direkt in ihrem Zimmer, ohne Cover. Namen stehen nur auf der Kaufkarte. Neue Sachen im `SHOP` bekommen von allein einen Platz (`10-catart.js`).

## 26 Dec 2026: Die Laternen aus dem Katalog sind neu gezeichnet (live, Sisi: "Yes")
- Sisi: "Laterne zum Kauf bitte schöner gestalten". Statt der kleinen schwarzen Kästchen jetzt schmale alte Straßenlaternen in verwittertem Grün mit warmem Glas (`LANT_PIX` in `10-coins.js`), im Katalog und im Garten gleich.
- Nachts leuchtet das Glas und hellt den Weg auf (`nightLight` statt durchsichtigem Schein), im Winter liegt Schnee auf dem Dach (nur in Stilen mit Winter).
- Verworfen: Hakenlaterne, Holzpfosten, Glockenblume. Zu breit, zwischen den Paaren blieb kein Platz auf dem Weg. Preis, Plätze und Verschieben unverändert.

## 26 Dec 2026: Der Shop-Knopf ist ein Einkaufswagen (live)
- Sisi: "Markt Symbol nicht so ganz klar". Nach vier Runden mit Bildern: "Einfacher Wagen. Aber sollte simpel aussehen. Und gute Farbe". Jetzt ein schlichter blauer Wagen ohne Muster statt Marktstand.
- Annahme: Blau, weil sich Rot mit der Tulpe daneben beißt (Sisi) und Lila, Grün und Braun in der Leiste schon vergeben sind.

## 26 Dec 2026, morgens: Mochi trabt ins Bett (live)
- Sisi: "Wenn man auf Bett klickt sollte Lama etwas schneller dahin laufen". Er läuft jetzt zweieinhalbmal so schnell hin (45 statt 18, du selbst gehst 70), die Beine gehen schneller mit.

## 26 Dec 2026: Insel-Karte der Freunde ist raus (live)
- Sisi: "Diese map Ansicht von Freunden Islands raus pls". Das Fenster "Map" mit den Garten-Inseln und "My island" (Name, Flagge) ist weg. Das grüne Online-Schild öffnet jetzt das Freundebuch, wie der Friends-Sticker; besucht wird von dort oder über die Weltkarte.
- Nichts gelöscht: Likes, Aufrufe, Inselnamen und Flaggen bleiben gespeichert. Der Herz-Sticker beim Besuch bleibt.
- Annahme: Wie viele Likes und Aufrufe der eigene Garten hat, stand nur auf der Insel-Karte und ist jetzt nirgends zu sehen, bis Sisi einen neuen Platz dafür will.

## 26 Dec 2026: Pflanzen für die Wiese im gleichen Look (live)
- Sisi zu "Sow a plant": "Das auch nicer gestalten". Gleiche flache Karte wie beim Gemüse: alle 14 Pflanzen auf einmal und doppelt so groß, darunter nur Zeit und Preis, Funde aus dem Wald zuerst. Die Wiese bleibt hell und zu sehen. Ist sie voll, steht nur "The meadow is full" da.

## 26 Dec 2026: Saat-Karte liegt flach unten, das Beet bleibt sichtbar (live)
- Sisi: "Wie das hier besser gestalten" (Karte "Plant 5 seeds"). Drei Entwürfe gezeigt, sie nahm "Beet bleibt sichtbar". Alle 15 Pflanzen auf einmal, ohne Scrollen, nach Wachszeit; weg sind Titel, Levelbalken, Uhren, Namen und der Satz unten. Der Garten bleibt hell, die Ansicht rückt, bis die gewählten Felder über der Karte stehen. Tippen in den Garten schließt sie, auf ein anderes Feld wählt dieses.
- Mais und Aubergine zeigen jetzt 1.5 h und 2.5 h statt gerundet 2 h und 3 h.

## 26 Dec 2026: „The Forest" steht in der Mitte (live)
- Sisi: "das The Forest sollte mittigen erscheinen wenn man reingeht". Das Namensband stand auf 40 % der Höhe, jetzt genau in der Bildschirmmitte, am Handy und am Computer. Gilt für jedes Namensband (`showTitle`), auch in Gruppengärten.

## 25 Dec 2026, nachts: Seitenprofile neu gezeichnet (live, Sisi: "Yes besser")
- Sisi: "Bitte überarbeite generell seitenprofile", "Sieht gerade nicht so süß aus", nach dem ersten Entwurf "Noch besser machen pls". `drawAvatarSide` zeigt die Figur jetzt halb gedreht statt ganz von der Seite: beide Augen, Mund und Ausschnitt wie von vorne, runde Haare, kräftiger Körper, Arme schwingen beim Gehen. Alle Frisuren, Kleider, Hüte und Brillen passen dazu; beim Kuss spitzt man die Lippen.
- Dritte Runde ("Schon besser, jetzt optimier dass es wirklich professionell aussieht"): ein geschlossener Umriss um die ganze Figur im dunklen Ton der Farbe daneben (`avatarRim`), Licht von oben links, Schatten an Körper, Kinn und Rock, Glanzband und Strähnen im Haar, ruhiger Stand, beim Gehen wippt der Körper und beide Arme schwingen.
- "Der weiße Punkt fehlt beim anderen": beide Augen gleich groß, jedes mit Glanzpunkt oben links.
- Auch die Arme bei der Umarmung haben keine schwarzen Balken mehr. Im Office Crush tragen Boss und Praktikantin Tasse und Kartons mit `hold`.
- Entfernt: Leiter- und Sitzhaltung von der Seite (benutzte niemand mehr). Baut auf der Umarmung (PR 98) auf.

## 25 Dec 2026, nachts: Umarmung und Kuss sehen verschieden aus, Winken ist raus (live)
- Sisi: "Zwischen hug und kiss gibt es grade keinen unterschied". Stimmt: Beide zeigten nur dieselben kleinen Herzen, die Figuren standen still.
- Hug: Beide drehen sich zueinander, legen die Arme umeinander und wiegen sich, darüber schlägt ein großes Herz. Kiss: ein Küsschen auf die Wange, der andere wird rot und hüpft, viele kleine Herzen. Auf beiden Bildschirmen, mit allen Kleidern und Frisuren.
- Sisi: "Wave Funktion bitte Raus nehmen": Wave ist aus der Freundeskarte, der Rest rückt zusammen.
- Beim Testen gefunden: Wer einen Garten betrat, stand für den anderen bis zum ersten Schritt am falschen Platz (`bridge.js` schickt jetzt auch einen Sprung). Auf dem Weg zum Freund bleibt man nicht mehr an Hängematte oder Brunnen hängen.
- Annahmen: Beim Reiten, Schwimmen, Schaukeln oder mit Zaubertrank kommen nur die Herzen; der Kuss geht auf die Wange.

## 26.12.2026: Das Zimmer dreht sich nicht mehr (Sisi: "Das drehen doch raus pls")
- Immer die gewohnte Ansicht, ein Wisch tut nichts. Vorher ein Entwurf mit vier festen Ansichten, nie live. Möbel einzeln drehen (Turn) bleibt.
- Bilder und Fenster, die an einer vorderen Wand hingen, kommen an die Wand gegenüber (`rmHang`). Live, auf ihr Wort.

## 25 Dec 2026, nachts: über Hecke und Teich springen (live)
- Sisi: "Will dass man besser die Hecke überqueren kann und den Teich, kommt manchmal im Spielfluss blöd", dazu Andrés Wunsch, auf den Steg zu springen. Ein Tipp auf die andere Seite bringt dich jetzt einfach hin, zu Fuß und auf Mochi: ein Sprung über die Hecke, da wo du bist, und über den Teich ans Ufer, auf den Steg, ans andere Ufer. Am Computer weiterlaufen oder Leertaste.
- Tippst du mitten in die Hecke, meint das die andere Seite, auch im Traktor. Freunde sehen den Sprung. Vor einem Hindernis bleibt die Figur stehen, statt endlos hin und her zu trippeln.
- Annahmen: Traktor und Auto springen nicht, sie fahren durchs Tor und um den Teich. Die Mauer im chinesischen Garten wird nicht übersprungen, dort geht es durchs Tor. Am Garten selbst ist nichts verschoben.

## 25 Dec 2026, nachts: sechs eigene Tiere (live)
- Andrés Wunsch "Würde gerne mehr Tiere haben können", Sisi: "Pls implement this", dann "Yes" zu allen sechs Entwürfen. Im Garten-Katalog gibt es das Kapitel "Animals": Puppy 400, Cat 350, Hen 500 (mit Küken), Bunny 300, Lamb 800, Hedgehog 250.
- Der Welpe läuft dir nach, die Katze döst und setzt sich zu dir, der Igel schläft am Tag. Antippen: Hüpfer und Herz. Halten und ziehen: dort wohnt es, oder ab in die Store-Kiste.
- Geschenke liegen neben dem Tier: 5 Münzen, 1 Ei (neu, bringt 10) oder 2 Beeren am Tag, 3 Wolle oder ein freier Samen alle drei Tage. Freunde sehen und streicheln die Tiere, die Geschenke sind nur für dich.
- Annahmen: höchstens zwei Tiere draußen, sonst wird es voll; kommt ein drittes, geht das älteste in die Kiste. Preise und Geschenke sind mein Vorschlag, Sisi hat sie auf dem Auswahlbild gesehen. Die alte Katze aus der 7-Tage-Serie bleibt, wie sie ist.

## 25 Dec 2026, spät nachts: Mochi schläft in Bett oder Zelt, und nie mehr von allein (live)
- Sisi: "Lama Bett sieht ugly aus", nach dem ersten Neuentwurf "Alles stört mich, complete redesign wie Lama schläft". Aus vier Richtungen gefielen ihr zwei: ein Holzbett mit Flickendecke und ein gestreiftes Zelt. Beide gibt es in zwei Farben, Mochi hat beim Schlafen wieder seinen langen Hals.
- Sisi: "Wenn man Lama nicht reitet sollte er nicht automatisch schlafen". Ein Tipp aufs Bett schickt ihn hin, der nächste weckt ihn.
- Sisi: "Das Z Z Z z sieht aber noch nich gut aus". Neue weiße Z, die größer werden und sich nie überlappen.
- Annahmen: gekaufte Betten bleiben, sie sehen nur neu aus (Pillow = Cosy bed, Basket = Tent, Cloud = Cloud bed, Royal = Royal tent), Preise wie vorher; ein Nickerchen dauert drei Minuten.

## 26.12.2026: Zimmer luftiger (Sisi: "nicht so cramped")
- Boden 132 statt 108 Einheiten (halb so viel Fläche dazu), auf dem Handy eine ganze Stufe weiter weg, damit rundherum Luft bleibt (`sceneBox`, nur `hroom` 0; Garten unverändert).
- Möbel stehen ab Werk an den Wänden, Mitte frei; Rahmen dünner und heller. Selbst gestellte Möbel wandern mit (`rmGrow`, Marke `z` im Feld `rm`).
- Live am 26.12.2026, Sisi: "Ja, live".

## 25 Dec 2026, nachts: Rain Catch wohnt im Eimer (live)
- Sisi: "wenn man auf eimer klickt öffnet sich das Spiel", "Und aus Arcade dann raus". Eimer am Steg antippen, du läufst hin, Rain Catch geht auf; das × führt zurück in den Garten. Ab und zu fällt ein Tropfen hinein, als Hinweis ohne Worte. Spielt ein Freund gerade, blinkt dort der grüne Punkt aus der Arcade.
- In der Arcade stehen noch elf Automaten; das Ei steht auf dem Platz von Rain Catch, die letzte Reihe hat zwei (links und rechts).
- Die Fische sind vom Eimer zum Grill umgezogen: ein Fenster statt zwei, Aquarium mit allen Arten, Antippen grillt.
- Annahmen: Rekorde und Münzen von Rain Catch bleiben, wie sie waren; auch Besucher dürfen am Eimer spielen.

## 25 Dec 2026, nachts: Mit Mochi durch den Wald reiten (live)
- Wunsch von André ("mit meinem Alpaka ausreiten, Sachen erkunden, evtl. mit kleinen Games"), Sisi: "In den Wald einbauen", dann "Yes" zu allen drei Funden im Wechsel. Auf Mochi steht im Garten statt der Tulpe der Knopf "Ride out", der direkt in den Wald führt. Dort tippst du auf dich zum Absteigen und auf Mochi zum Aufsteigen; Freunde sehen dich reiten.
- Pro Ausritt ein Fund: Mochi wittert eine Waldpflanze (Glockenblumen, Farn, Mondpilze, die nachts leuchten), die du auf deiner Wiese pflanzen kannst; ein Fuchs rennt mit einem Münzbeutel davon; ein Entchen reitet mit nach Hause und schwimmt einen Tag auf deinem Teich.
- Annahmen: höchstens drei Funde am Tag; Fuchsbeutel 8 Münzen plus bis zu 10 verlorene, Entchen 5; außerhalb des Waldes ist Mochi immer wieder zu Hause; die Liane geht nur zu Fuß.

## 25 Dec 2026, nachts: eine Schmiede im Waldcamp
- Andrés Wunsch ("Schmiede etc. bauen können um z.B. Speere zu machen"), Sisi: "In den Wald einbauen" und "Ja, mit Selberbauen". Im Wald liegen Stöcke und Steine, man läuft drüber und hat sie im Korb. 6 und 6 bauen die Schmiede neben dem Lagerfeuer, Stück für Stück.
- Danach: ein Stock und ein Stein, dreimal auf den Amboss tippen, fertig ist ein Speer. Höchstens drei am Tag, zusätzlich zu den drei täglichen. Er trifft immer und steht bis dahin im Ständer.
- Annahmen: geschmiedete Speere fliegen zuerst; jeder sieht seine eigene Schmiede, Besucher also nicht deine; das kleine Zelt steht jetzt hinter dem Feuer, der Werkzeugklotz weicht dem Speerständer. Mehr Münzen am Tag: höchstens 36 (drei Schinken).

## 25 Dec 2026, nachts: Das Zimmer lässt sich drehen (live)
- Sisi: "dass man den Raum so mit dem Finger hin und her drehen kann & Winkel ändern", "hast du Vorschlag wie man UX da verbessern kann", zum Ausprobieren und zur Karte "Drehen und Knöpfe am Möbel": "Ok".
- Wischen dreht und kippt das Zimmer, es gleitet weich aus. Vier Wände, die vorderen sind weg; hinter dir eine rosa Tür. Laufen, Freunde, Nacht, Weihnachten und Schlafen gehen aus jedem Winkel. Beim Hereinkommen immer die gewohnte Ansicht.
- Beim Einrichten: Möbel antippen, daneben stehen Turn, Colour und Store. Möbel stehen jetzt in vier Richtungen, Bilder, Fenster und Pinnwand gehen an alle vier Wände.
- Technik: `03-roomview.js`, eigener kleiner Zeichner mit Tiefe pro Pixel, keine Bibliothek. Ruhig etwa 0,7 ms, beim Drehen etwa 5 ms pro Bild (Rechner). Die alten Sprites pro Drehung sind weg.
- Annahmen: Möbel bewegen sich nur noch mit offener Farbrolle, sonst dreht der Finger. Besucher dürfen drehen. Bis man einmal selbst gedreht hat, schwingt das Zimmer beim Hereinkommen kurz ein, als Hinweis ohne Worte.

## 25 Dec 2026, nachts: Duck Dive, das Spiel am Pool (live)
- Sisi: "Du sollst ein Mini Game im Garten einbauen", "Like Bolly Hop in Panfu", "At the pool"; im Garten statt im eigenen Fenster ("Ok"). Ente im Pool antippen, eine Riesenblume wächst, Samen werfen, aus jedem wird ein Blatt, die Ente hüpft hoch und springt in den Schwimmring. Bei Frost in den Schneehaufen. Zu zweit wirft man abwechselnd.
- Geht in allen Gartenstilen und bei Nacht. Danach ist die Blume wieder weg.
- Annahmen: 12 Samen; 4 Münzen plus übrige Samen plus 4 für den Ring, höchstens drei bezahlte Sprünge am Tag; nach jedem Sprung gleitet der Pfeil schneller. Auch Besucher dürfen spielen (es wird nichts im fremden Garten gespeichert).

## 25 Dec 2026, nachts: Schaufel, den Boden umgestalten
- Andrés Wunsch ("minecraft light"), Sisi nach dem Entwurf: "Yes" zu allen vier Böden. Schaufel im Katalog (150 Münzen), sie steht neben dem Briefkasten. Antippen, Boden wählen, mit dem Finger malen: Weg, Blumen, Wasser, Holz, Gras. "Undo" pro Strich, "Move" oder zwei Finger verschieben das Bild (Sisi: "Is it user friendly?").
- Es ist nur Boden: nichts Gepflanztes oder Gekauftes ändert sich, durchs Wasser watet man. Jeder Gartenstil hat eigene Farben.
- Nebenbei behoben: Wer nie Wege verlegt hat, dessen Besucher sahen gar keine Wege (leere Liste vom Server). Umgelegte Wege auf einem Gerät werden nicht mehr vom anderen überschrieben.
- Annahmen: Preis 150, Böden gratis, höchstens 3000 Felder.

## 25 Dec 2026, nachts: Geräte für den Traktor (live)
- Andrés Wunsch "Equipment für den Traktor um neue Felder zu bestellen", Sisi: "Pls implement this", nach dem Bild "Yes" zu allen dreien. Auf dem Traktor ein Beet antippen: Reifes wird geerntet, Leeres gesät (Samen einmal wählen), das nächste Beet gepflügt. Eine Fahrt schafft zwei Beete nebeneinander, bis zu 12 Pflanzen in rund fünf Sekunden.
- Annahmen: Geräte gratis wie der Traktor; ein neues Beet kostet wie bisher und wird erst am Ende der Fahrt bezahlt; reichen die Münzen nicht für alle Samen, sät er so viele wie möglich; es bleibt bei sechs Beeten.
- Der Traktor darf jetzt über die Ränder der Beete rollen (nicht über Pflanzen), sonst kam er am Handy nicht zwischen den Beeten durch.

## 25 Dec 2026, nachts: Salto von vorne und ganz hoch springen
- Sisi: "Animation von Salto sieht nicht gut aus, mag Seitenprofil nicht, vielleicht Vorwärts/Rückwärtssalto". Man sieht die Figur jetzt von vorne: Gesicht, Kopf von oben, Rücken, Füße, wieder Gesicht. Vorwärts und rückwärts wechseln sich ab, die Arme sind ausgestreckt.
- André wünschte sich: "Beim Trampolin ganz hoch springen, wenn man klickt, wenn man unten ist". Genau unten tippen = Hochsprung, dreimal hintereinander getroffen immer höher; oben ist dann Platz für einen doppelten Salto.
- Annahmen: Wer in der Luft tippt, macht den Salto; auf einem Pferd (Zaubertrank) gibt es nur den hohen Sprung. Auf breiten, niedrigen Bildschirmen geht es nur so hoch, wie das Bild Platz hat.

## 25 Dec 2026, nachts: neue Post sehen, und das Rotkehlchen beim Freund
- Sisi: "Wenn ich Post bekomme will ich über meinem Briefkasten irgendwas sehen was mich darauf hinweist subtly". Ein kleiner Umschlag mit Herz schwebt über dem Briefkasten, bis alles gelesen ist (vorher nur Fähnchen und ein Eckchen Papier).
- Sisi: "Ich will es auch sehen während er eins bekommen in seinem garten". Wer einen Freund besucht, sieht dessen Rotkehlchen landen, warten und wegfliegen, wenn es um einen selbst geht. Antippen kann es nur der Besitzer.
- Annahme: das eigene Rotkehlchen wartet so lange, bis seins weg ist.

## 25 Dec 2026, nachts: Gekauftes findet man wieder (live)
- Sisi: "Wo ist das alpaca Bett was André gekauft hat". Betten sah man nur beim Nickerchen, und den Knopf dafür gibt es seit dem 23. Dez nicht mehr. Jetzt steht das gekaufte Bett auf der Wiese (auch bei Freunden), nachts schläft Mochi darin.
- Sisi: "Mach es so dass man es intuitiver findet". Nach dem Kauf fährt die Ansicht zur neuen Sache, ein gelber Rahmen zeigt sie. Im Katalog zeigt der Reiter "Mine" alles, was dir gehört; ein Tipp führt hin, Weggeräumtes kommt dabei wieder heraus.
- Annahmen: mehrere Betten = ein Tipp aufs Bett stellt das nächste hin; auf Besuch bleibt man nach dem Kauf, wo man ist, und sieht "Mine".

## 25 Dec 2026, nachts: Salto auf dem Trampolin
- Sisi: "Man sollte auch auf dem Trampolin ein salto machen können". Beim Hüpfen noch einmal auf das Trampolin oder die eigene Figur tippen (Computer: Leertaste): Knie anziehen, einmal rundherum, Arme hoch bei der Landung. Mehrmals tippen = ein Salto nach dem anderen.
- Freunde im selben Garten sehen ihn ruckelfrei, weil ihr Spiel ihn selbst abspielt. Geht mit jedem Outfit und jedem Zaubertrank.
- Annahme: Der Tipp in der Luft machte vorher nur einen höheren Sprung, jetzt ist er der Salto (auch höher). Ein Tipp auf die Figur hoch in der Luft ließ sie vorher absteigen, das ist weg.

## 25 Dec 2026, nachts: Bee Flight zu zweit (live)
- Sisi: "bee flight sollte man auch zu zweit spielen können (oder alleine)". Neben "Fly" steht jetzt "With a friend": du wartest, kannst Freunde, die gerade da sind, mit einem Tipp fragen, und sie landen direkt im Spiel. Beide fliegen durch dieselbe Wiese, du gelb, der andere rosa.
- Punkte zählen zusammen, ein gemeinsames Honigglas. Wer anstößt, hängt in einer Seifenblase, bis der andere fünf Blumen weiter ist oder der Honigrausch kommt. Hängen beide, ist die Runde vorbei.
- Annahmen: jeder am eigenen Gerät, eigener Rekord für zu zweit, Münzen für die eigenen Punkte. Geht jemand raus, fliegt der andere allein weiter. Alleine ist alles wie vorher.
- Offen: in `bridge.js` (`lobbySoon`) steht `if (sig === lobSent) return;` hinter einem Kommentar und wirkt deshalb nicht; die Lobby wird öfter gemeldet als nötig.

## 25 Dec 2026, nachts: Fenster bleiben über der Tastatur (live)
- Sisi: "Wenn ich player suchen will geht anzeige so nach oben und seh nix richtig". Das iPhone schiebt für die Tastatur die ganze Seite hoch, das Fenster rutschte oben aus dem Bild. Jetzt steht jedes Fenster mit Textfeld im freien Teil über der Tastatur (Suche, Wunsch, Brief, Pinnwand, Insel ...).
- "Ni" fand niemanden, weil Teile eines Namens erst ab drei Buchstaben zählten. Jetzt reichen zwei.
- Geprüft mit nachgestellter Tastatur, nicht auf einem echten iPhone. Das Login-Fenster ist unverändert.

## 25 Dec 2026, nachts: um einen Brief bitten (live)
- Sisi: "Bitte André nudge me mir Briefe zu schreiben". Auf der Seite eines Freundes steht "Ask for a letter". Das Rotkehlchen landet dann in seinem Garten, mit deinem Gesicht in einer Blase, auch wenn du nicht da bist. Ein Tipp zeigt "Letter" und "Picture".
- Annahmen: einmal am Tag pro Freund; es kommt alle drei Stunden wieder, bis er geschrieben hat, höchstens drei Tage; nur im Spiel, keine Mail.

## 25 Dec 2026, abends: ein weicher Weg auf der Karte (live)
- Sisi: "make the paths more harmonizing": ein durchgehender, weicher Weg von der Haustür durch das Gartentor bis zur Arcade, überall gleich breit, mit kurzen Abzweigen zu Café und Wald. Keine Knicke mehr an Hügeln und Tor.
- Sisi: "alignen alle", "sieht linksgerückt aus": Arcade und Garten stehen auf der Mittellinie, Wald und Café links und rechts davon, gleich weit und gleich hoch.
- Sisi: "map font should be located in a better way": jeder Name steht mittig unter seinem Ort, kein Weg läuft mehr dahinter; das Band "Map" liegt auf einer Linie mit dem ×. Annahme: das meinte sie mit der Schrift.

## 25 Dec 2026, abends: das Zimmer als kleine Welt (live)
- Sisi: "it should be able to customise / personalisieren", "similar like game Rooms"; aus drei Entwürfen gewählt: "Kleine Welt". Das Zimmer steht jetzt schräg von oben als kleiner Würfel da, alle Möbel neu gezeichnet.
- Farbrolle oben rechts: 8 Wände, 8 Böden, Sachen, 11 Farben für die Möbel, Drehen. Ziehen wie bisher. Freunde sehen das Zimmer so, wie du es eingerichtet hast.
- Drei neue Sachen im Laden: Beanbag 70, Teddy 90, Fish tank 150.
- Annahmen: Wände, Böden und Farben sind gratis; die Preise der drei neuen Sachen; jedes Möbel steht am Anfang an einem neuen Platz (alles Gekaufte bleibt).

## 25 Dec 2026, nachts: Login-Fenster aufgeräumt (live)
- Sisi: "Improve", dazu Andrés Nachricht "Bekomme keinen Login Code" (web.de) und "Das auch komisch".
- Beim Code steht kein "Continue with Apple" mehr zwischen Text und Feldern (`askCode` blendet `#gAlt` aus; der Knopf bleibt auf der ersten Seite). Nach "Resend" steht die Adresse weiter da. Sisi: "Warum unbekannt", "Das ist weird": der deutsche Ordnername ist raus, für alle steht da "Check your spam folder."
- Sisi: "Continue with apple besser alignen": Feld und Knöpfe sind gleich hoch, alle Knöpfe haben dieselben Pixelecken, "or" hat oben und unten gleich viel Luft (in der App klebte es am Feld, und der weiße Knopf hatte offene Ecken).
- Ging keine Mail raus, sagt das Fenster es: "No mail yet", "No email went out.". Der blaue Balken schneidet "waiting." nicht mehr ab.
- "New code sent!" kommt nur, wenn Supabase die Mail angenommen hat. Ob sie bei web.de ankam, zeigt nur das Resend-Log (von hier nicht erreichbar).
- Annahme, ungeprüft: "Continue with Apple" im Browser braucht in Supabase eine Services ID mit Secret; eingetragen ist laut Notizen nur die App.

## 25 Dec 2026, abends: Honey Maze steuert sich flüssiger (live)
- Sisi: "navigation beo honey maze noch holprig". Gemessen: Wer nur 30 ms nach einer Ecke wischte, flog immer vorbei. Jetzt zählt das Abbiegen bis gut eine Zehntelsekunde danach, zu frühes Wischen wird gemerkt.
- Die Biene fliegt Ecken rund, gleitet in feineren Schritten (vorher sprang sie mal 1, mal 2 Spielpixel pro Bild), man kann den Finger liegen lassen und einfach weiterwischen, gehaltene Pfeiltasten zählen an jeder Ecke.

## 25 Dec 2026, nachts: du siehst immer, wo deine Freunde sind
- Sisi: "Ich will immer sehen wo der andere ist", "Also wo André ist". Ein Zeichen überall: der Kopf des Freundes auf einem kleinen Papier-Sticker. Am selben Ort, aber nicht im Bild: am Rand mit Pfeil, ein Tipp und das Bild gleitet hin. Woanders: oben unter Friends mit einem Wort (Café, Forest, Arcade, Cottage, At home), ein Tipp bringt dich hin. Auf der Karte steht er am Ort.
- Annahmen: nur bestätigte Freunde, die gerade online sind, höchstens drei; nur Orte im Spiel, nichts wird gespeichert. Ist ein Freund im Café oder Wald, führt der Ort auf der Karte zu ihm (jeder Garten hat sein eigenes Café, sonst träfe man sich nicht). Wer noch die alte Version offen hat, steht im Café als "At home".

## 25 Dec 2026, abends: die Quizshow füllt den ganzen Bildschirm (live)
- Sisi: "Improve quiz show game so it covers the whole screen". Jetzt eine Bühne: roter Vorhang, Strahlen in der Farbe des Themas, die Ente auf ihrem Podest, jeder Spieler hinter einem Pult mit Punkten und Lampe, vorne das Publikum, das mitjubelt.
- Zwölf Lampen statt Balken für die Zeit, die Antworten bleiben immer an derselben Stelle, Tasten 1 2 3 oder A B C. Am Ende eine Karte mit Punkten, richtigen Antworten, Rekord und Münzen; "Topics" führt zurück zur Auswahl.
- Annahmen: Punkte, Fragen, Zeiten und Münzen sind unverändert; "Waiting for ..." ist weg, das zeigen die Lampen auf den Pulten. "Cancel" beim Fragenschreiben ist weg, das × bricht ab.

## 25 Dec 2026, abends: beim Tippen sieht man seine Figur (live)
- Sisi: "when I type I don't see my character". Solange die Handytastatur offen ist, ruht das Chatfenster: nur die Schreibzeile bleibt, die Worte stehen in Sprechblasen über den Köpfen, und das Bild rutscht so, dass du (und ein Freund in der Nähe) im freien Teil stehst. Überall gleich: Garten, Café, Wald.
- Schreibt jemand, den man gerade nicht sieht, steht seine Zeile auf einem kleinen Zettel über dem Feld. Tastatur zu = der ganze Verlauf ist wieder da; ein Tipp ins Bild schließt den Chat, der angefangene Text bleibt.
- Zwei Sprechblasen nebeneinander stehen jetzt übereinander statt sich zu verdecken.
- Annahme: am Computer bleibt der Chat, wie er ist. Geprüft mit nachgestellter Tastatur, noch nicht auf einem echten iPhone.

## 25 Dec 2026, abends: andere Spieler suchen
- Sisi: "somewhere in the game I also want to search for other users that have an account eg focus or nico". Die Suche gab es, aber versteckt hinter "+ Add friend", und ein Tipp schickte sofort eine Anfrage. Jetzt steht oben im Freundebuch das Feld "Find a player": Name oder Username tippen, Tipp öffnet die Seite (Garten besuchen, Anfrage), "Add" fragt direkt an.
- Annahmen: Gefunden wird jeder mit Garten, auch wer nicht in der offenen Liste steht (war bei "+ Add friend" schon so); zu sehen sind nur Avatar, Name und Username. Einladen und Einstellungen stehen jetzt klein unten. Am Server ist nichts zu ändern.

## 25 Dec 2026, abends: Garden Styles öffnen sich mit dem Level (live)
- Sisi: "make sure that every style is locked for players - and that you can unlock new garden styles by increasing your level", "if you click on your level it should state was you unlock with each level".
- Alle sieben Stile sind gesperrt (Schloss und Level auf der Karte) und öffnen sich bei Level 2, 4, 6, 8, 10, 12 und 14 (Sisi: "Größere Sprünge", "sollte etwas besonderes sein"); dafür gibt es vier neue Level, 11 und 13 bringen einmal 200 und 300 Münzen. Beim Aufstieg erscheint der neue Stil groß.
- Sisi: "BESSERE layouts bitte bei garden style", "zb fairy garden - haus abgeschnitten"; aus drei Entwürfen gewählt: "die kombi". Style: ein Bild vom eigenen Garten, darunter acht Sticker; ein Tipp und der Garten trägt den Stil (gesperrte nur zur Ansicht). Level: eine ruhige Reihe pro Level nur mit Stickern, ein Tipp zeigt den Namen. Der Balken mit den Punkten steht nur noch oben in der Leiste.
- Annahmen: das Level ersetzt den Preis von 1500 Münzen; wer einen Stil schon hat, behält ihn; die Punkte bis Level 10 sind unverändert, Level 11 bis 14 liegen bei 16800, 21800, 27400 und 33800.

## 25 Dec 2026, abends: die Karte hat wieder Luft (live)
- Sisi: "Map better before, rn too close, forest cut off". Auf dem Handy ist alles rund ein Viertel kleiner, mehr Wiese dazwischen, der Wald ganz im Bild. Am Computer unverändert bis auf den etwas schmaleren Garten.
- Sisi: "Arcade colors a little bit less intense": Rosa, Lila, Gelb und die Ballons sind jetzt Pastell. Dahinter schaut ein Riesenrad hervor, weil drinnen jetzt der Jahrmarkt ist.

## 25 Dec 2026, abends: die Arcade ist ein Jahrmarkt, kein langer Weg mehr (live)
- Sisi: "can you make arcade view nicer", "right now looks bad". Aus drei Richtungen hat sie "Jahrmarkt" gewählt: Sonnenuntergang, Riesenrad, Zelt, Wiese, Lichterketten. Ihre Automaten bleiben, mit dunklem Glas und einem klaren Rand.
- "i don't like that avatar has to walk for so long": ein Tipp, und du hüpfst in einer Drittelsekunde hin, das Spiel geht sofort auf. Ankommen tut man jetzt oben, neue Spiele kommen unten als Reihen dazu (mit 24 Spielen ausprobiert), wischen oder Mausrad schaut weiter.
- "sofa doesn't really fit the vibe with the plant": beide weg, dafür eine Holzbank (drei Plätze wie bisher) und ein Popcornwagen.
- "irgendwas stört mich noch": die Streifen und Lichterketten in jeder Reihe wirkten wie ein Regal. Aus vier Variationen gewählt: "Versetzt". Helle Wiese, jeder Automat auf seinem Sandfleck, mittlere Reihe tiefer, eine Lichterkette, EXIT als Wegweiser zur Seite, Büsche unten. Schlichte Einheitsautomaten wollte sie nicht ("finde das jetzige schon am besten").
- Den Sand unter den Automaten mochte sie nicht: jetzt stehen sie direkt im Gras, mit Blumen am Fuß (ihre Wahl aus dreien, "erstmal das live bringen").
- Offen: drei ganz neue Richtungen (Himmel, Spielhalle, Sticker) liegen als Bilder bereit.
- Annahmen: es bleibt dort immer Abend, auch im Winter; der Weg hinaus ist ein Schild EXIT.

## 25 Dec 2026, abends: Felder auswählen verschiebt das Beet nicht mehr
- Sisi: "sometimes selecting multiple plows konkurriert mit beet verschieben". Wer den Finger kurz auf einem Feld liegen ließ und dann wischte, hob das Beet an (nach 0,38 s). Jetzt hebt es sich erst nach 0,9 s; nur gehalten und losgelassen bleibt es genau stehen.
- Annahme: Verschieben bleibt an derselben Stelle (Beet halten), nur länger. Andere Sachen im Garten heben sich wie bisher.

## 25 Dec 2026, abends: die Orte auf der Karte sehen aus wie im Spiel (live)
- Sisi: "think about how to improve each place in this map visually". Der Garten ist jetzt das eigene Haus mit Brunnen und Mochi, gezeichnet mit der Kunst aus dem Spiel, also auch im eigenen Stil (Pilzhaus, Pavillon, Safari ...).
- Wald: die echte alte Eiche, Tannen, Zelt und Feuer. Café: Creme, Mint und Rosa, große Tasse mit Dampf, Sonnenschirm. Arcade: Regenbogenbogen, Automaten in den Fenstern, Ballons.
- Sisi: "nicht 2x arcade oder 2x cafe puck": keine Schrift mehr an den Häusern, nur die Schilder darunter; an der Arcade ein großes Herz.
- Sisi: "garten aber mehr zusammenhängend": Haus, Brunnen und Tier stehen auf einem Rasen in einer Hecke mit Tor, der Weg führt außen vorbei statt mitten durch.
- Annahme: beim Besuch zeigt die Karte den Garten, in dem man gerade ist.

## 25 Dec 2026, abends: man sieht, wenn die Musik aus ist (live)
- Sisi: "im Wald gibts grad keine musik". Die Waldmusik läuft (nachgemessen, etwa 2 dB leiser als der Garten); auf ihrem Screenshot von 19:43 war die Musik ausgeschaltet, das gilt überall. Der Schalter liegt seit heute im Menü, von außen war "aus" nicht zu sehen.
- Mit ihrem "jo": solange die Musik aus ist, hängt eine kleine graue Note an der Ecke des Menüknopfs. Nicht auf einem echten iPhone geprüft.

## 25 Dec 2026, abends: das kleine Sofa im Haus ist weg (live)
- Sisi: "pls remove small sofa in the room". Der grüne Sessel links im Wohnzimmer ist raus, bei allen. Er gehörte zum Haus, niemand hat dafür bezahlt; das rosa Sofa aus dem Katalog bleibt, alle anderen Möbel stehen, wo sie standen.
- Offen: Ideen für das ganze Zimmer (persönlicher, in Richtung des Spiels "Rooms"), erst als Bilder.

## 25 Dec 2026, abends: die Karte ist ein Spaziergang (live)
- Sisi: "Pls improve style", dann "layout auf handy bitte besser" und fünf Entwürfe; gewählt: "Spaziergang". Die Karte füllt den ganzen Bildschirm: Himmel, Berge, drei Hügel, ein Weg vom Garten hinauf zur Arcade.
- Passt sich jedem Bildschirm an, am Computer rücken die Orte auseinander. Tag und Nacht hell, nachts leuchten die Fenster; im Dezember Schnee.
- Das gefaltete Kartenblatt (Knicke, Kompass, Schiff, Wal) ist raus, liegt in git. Wird die Halle zum Jahrmarkt (PR 75), muss ihr Haus auf der Karte mitziehen.

## 25 Dec 2026, abends: ruhigere Leisten oben und unten (live)
- Sisi: "how would you improve lower nav bar and upper nav bar", nach Vorher-nachher-Bildern "yes". Oben, was du hast: Level mit Balken und Münzen auf kleinen Schildern, Freunde mit der Zahl, wie viele online sind, Dekorieren, Menü (Musik, Hilfe). Unten, was du tust: vier gleich große Knöpfe, Chat, Laden, Pflanzen, Karte.
- Im Wald liegt alles in einem Korb: antippen zeigt den Inhalt, beim Sammeln, Jagen und Werfen erscheint kurz nur das Neue. Auf Besuch steht dort das Häuschen nach Hause.
- Annahmen: die grüne Zahl führt wie vorher der Punkt zur Inselkarte; solange der Chat am Handy offen ist, gehört ihm die untere Reihe.

## 25 Dec 2026, abends: schneller ernten
- Sisi: "man sollte Gemüse schneller ernten können", "gerade nimmt das Ziehen zu viel Zeit in Anspruch". Ein kurzer Ruck statt zwei, schnellere Hüpfer: sechs Pflanzen antippen dauert 5,3 s statt 10,5 s (mit Hinlaufen).
- Neu: seitlich über reife Pflanzen wischen erntet alle auf einmal, wie beim Säen. Hoch und runter scrollt weiter.
- Annahme: Es geht um das Ernten selbst; Wachszeiten und Preise bleiben.

## 25 Dec 2026, abends: neues App-Icon, Mochi auf der Wiese (live)
- Sisi hat nach drei Runden Entwürfen ihr eigenes Bild geschickt ("DANN DAS UNTEN RECHTS ALS ICON"). Pixel für Pixel auf ein sauberes Raster übertragen, in den Farben ihres Bildes (`tools/app_icon.py`).
- Gilt für iOS-Icon, Startbild der App, Homescreen-Icons der Webseite und den Browser-Tab. Version 1.0 liegt noch mit der alten Blume bei Apple, das neue Icon kommt mit dem nächsten Build.

## 25 Dec 2026, abends: die Karte ist eine echte Landkarte (live)
- Sisi: "i want the map that opens to be a real map and not a beige rectangle". Der beige Kasten ist weg: ein aufgefaltetes Kartenblatt mit Knicken, gedrucktem Rand, rotem Titelband, Kompassrose mit Linien übers Meer, Schiff und (wo Platz ist) Wal. Es klappt beim Öffnen auf.
- Eine rote Nadel zeigt, wo du bist (statt "you"), die Namen stehen ohne Kasten direkt auf der Karte. Am Computer füllt sie fast den ganzen Bildschirm. Insel und Orte sind unverändert.
- Sisi: "rand der Karte doch besser machen". Der gestrichelte Rand ist weg: ruhiger Papierrand, eine feine Linie, abgesetzte Ecken mit Punkt; das × liegt jetzt innen und verdeckt keine Ecke.
- Annahme: "real map" heißt Kartenblatt im Pixel-Stil, keine echte Weltkarte.

## 25 Dec 2026, abends: der Greifautomat füllt den ganzen Bildschirm (live)
- Sisi: "claw machine in arcade auch auf ganzen display stretchen". Man steht direkt vor der Scheibe des Automaten aus der Halle: gestreifte Markise, Regal mit der eigenen Sammlung, ein großer Haufen Plüschtiere, große Knöpfe auf der Theke.
- Neu dabei: die Tiere rutschen und purzeln, wenn eins fehlt oder herunterfällt; eine gepunktete Linie zeigt, was der Greifer trifft (gold = genau darüber); Lämpchen an der Schiene zählen die Zeit. Nach einem Fehlgriff kein Fenster, gleich nochmal.
- Annahmen: 5 Münzen und Chancen pro Griff wie bisher; der Lucky Star bleibt selten und steckt manchmal tief im Haufen. Der Oktopus hat jetzt rundum einen Rand (auch im Baumhaus).

## 25 Dec 2026, nachmittags: nach einem Update nur noch das Neue laden (live)
- Sisi: "Ja" zum Umbau. Das Spiel liegt in 84 Teilen in `parts/` (einer pro Datei in `src/game`), das Handy behält sie und lädt nur geänderte. Start nach einem Update bei langsamem Netz 4,8 s vorher, 1,1 s jetzt; der allererste Besuch dort etwa 1 s länger.
- Geprüft: zusammengesetzt Zeichen für Zeichen dasselbe Spiel, Start mitten im Update, fehlender und vergessener Teil, CrazyGames (bleibt eine Seite).

## 25 Dec 2026, Session 13:13: flüssiger auf älteren Handys, kein Himmelsstreifen mehr im Café
- Gemessen statt geraten (neues Werkzeug `test/perf.py`, Handy 4x gebremst): das Café lief mit etwa 30 Bildern pro Sekunde, Garten, Farm und Wald mit 60.
- Ursache 1: Das Café malte jedes Bild einen ganzen Himmel mit Wolken, Hügeln, Dorf und Windmühle, den seine eigene Wand komplett verdeckt. Jetzt wird er nur gemalt, wenn man ihn sehen könnte (nie).
- Ursache 2, für alle Spieler nach der ersten Runde, überall: der Tipp der ersten Runde setzte sich jedes Bild neu auf "versteckt"; jedes Mal hat das Spiel alle etwa 90 kleinen Pixelbilder neu vermessen und neu gezeichnet. Jetzt nur bei echter Änderung; der Beobachter in `01-core.js` übergeht Schreibvorgänge, die nichts ändern, und schaut zusätzlich auf die Größe der Bilder (`ResizeObserver`), damit kein Bild leer bleibt, das bisher nur durch das ständige Neuzeichnen auftauchte.
- Ergebnis (4x gebremst): Café im Mittel 31 -> 19 ms pro Bild (etwa 33 -> 53 Bilder/s). Bei 8x: Garten und Farm 33 -> 29 ms, Wald 41 -> 36 ms, Café 64 -> 43 ms.
- Nebenbei gefunden: auf Handys, auf die das ganze Café passt (390 x 844 bei 2x), stand oben ein blauer Himmelsstreifen über der Wand, und die Browserleiste wurde himmelblau. Die Wand geht jetzt überall bis an den oberen Rand, wie schon in der iOS-App.
- Sonst nichts sichtbar verändert (Vorher-nachher-Bilder Tag und Nacht, Handy und Computer, gleich bis auf die Testfigur). Neue Reise "quiet frames".
- Spielerzahlen: seit 20.12. keine neuen Spieler; Orte 11.-25.12.: Garten 75, Café 37, Wald 26, Arcade 23, Häuschen 11, Besuche 9, Insel 3, Küche 2. Eine Stimme (pets). Sentry: keine Fehler in 7 Tagen.

## 25 Dec 2026, mittags: der Garten lädt schneller (live)
- Sisi: "Warum growing the garden … am Anfang so lange laden", "Manchmal kommt da auch andere font". Nach jeder neuen Version lädt das Handy die ganze Seite neu (1,04 MB gepackt, am 23. Dez. noch 0,91), erst danach kamen Supabase und zwei Nachfragen nacheinander.
- Gebaut: Kommentare bleiben aus der fertigen Seite (jetzt 0,85 MB), Supabase und `config.js` laden parallel, die Kennung der Gärtnerin merkt sich das Gerät, die Schrift des Ladetexts steckt in der Seite.
- Sisi: "Soll generell nicht so lange laden". Alle Orte gemessen: nur der Wald hing beim ersten Betreten (1,4 s, am Rechner gemessen), jetzt 0,6 s. Der Abstand zum Bach wird erst ausgerechnet, wo er gebraucht wird; der Wald sieht genau gleich aus.
- Geprüft: Spielcode vorher und nachher mit esbuild verkleinert, Zeichen für Zeichen gleich.

## 25 Dec 2026, mittags: ruhigerer Wald (live)
- Sisi: "Do u think forest looks too messy?" und "Yo" zu fünf Punkten: am Rand nur noch Tanne und runder Baum, dunkler; halb so viele Pilze, Farne, Steine, Blätter und Moos, in Gruppen; Schnee nur auf den großen alten Kronen; ein Hauptweg (zur Liane nur Trittsteine); eine Meldung zur Zeit (`wdOneBubble`, `wdHush`).
- An den Beeren stehst du jetzt auf der Seite der Lichtung, damit man dich sieht. Alte Eichen, Kiefern, krumme Stämme, Lager und Bach bleiben.
- Annahme: Chat von Freunden wird nie zurückgehalten. Test "winter" prüft jetzt: große Kronen mit Schnee, kleine ohne.

## 25 Dec 2026, vormittags: Sun & Rain auf dem ganzen Bildschirm
- Sisi: "same for sun and rain" (ganzer Bildschirm, mehr Spaß). Das Spiel geht bis an alle Kanten, spielt jetzt draußen im Garten statt im Keller, vier Tageszeiten, am Handy läuft das Bild mit; runde Knöpfe in der Erde, man kann mit dem Daumen von einem zum anderen rutschen.
- Mehr Spaß: wer hineinfällt, ist nach einer Sekunde zurück (vorher fing das ganze Level neu an), jeder Edelstein lässt einen Regenbogen wachsen, wo beide laufen, blüht das Gras, auf den Kopf des anderen springen schleudert hoch, Pilze auch, in jedem Level ein Regenbogenstern. Vier neue Level (zwölf insgesamt), ein leichtes zum Anfang.
- Geprüft: alle zwölf Level mit der Physik des Spiels durchgerechnet (alle Türen, Hebel und Edelsteine erreichbar), zu zweit online mit zwei Tabs.
- Annahmen: der Stern für Tempo ist weg (dafür der Regenbogenstern), alte Sterne bleiben; der Schlamm ist jetzt Marmelade; Münzen wie vorher.

## 25 Dec 2026, vormittags: Hangman füllt den ganzen Bildschirm (live)
- Sisi: "same for hangman" (wie Bee Flight: ganzer Bildschirm, mehr Spaß). Große Blume mit Gesicht auf einer Wiese, mit jedem Fehler fällt ein Blütenblatt und die Sonne sinkt, am Ende schläft sie. Wörter am Stück mit Rekord bei den Freunden, Biene als Helferin nach vier richtigen Buchstaben, 204 statt 80 Wörter, leichte zuerst.
- Annahmen: 5 Münzen pro Wort wie bisher; gelöst gibt 2 Blütenblätter zurück, fehlerfrei alle (nachgerechnet: etwa 3 bis 18 Wörter am Stück, je nach Können).
- Alter Fehler behoben: Freunde sahen nur den ersten geratenen Buchstaben des anderen, die Live-Verbindung bekam immer dasselbe Objekt.

## 25 Dec 2026, mittags: Doodle Guess auf dem ganzen Bildschirm und mit mehr Spiel (live)
- Sisi (zu Bee Flight, dann "same for doodle guess"): "I want this to stretch the whole screen", "should be more fun to play".
- Gebaut: Wiese bis an jeden Rand, großes Blatt auf einer Staffelei, die anderen schauen oben drüber. Alleine sechs Runden mit jemandem aus der Stadt: drei Mal malt die Figur (52 neue Bilder, Strich für Strich) und du legst das Wort aus Buchstabenkacheln, drei Mal malst du und sie rät laut mit. Bis zu drei Sterne pro Bild, am Ende eine kleine Ausstellung und der Rekord. Neue Werkzeuge: dick, füllen, zurück.
- Das Raten rechnet das Gerät selbst (Umriss, Linien, Farben gegen die 52 Bilder), keine KI, nichts wird verschickt.
- Mit Freunden: gleiche Bühne, auch Kacheln statt Tippen, nach 28 und 48 s ein Buchstabe geschenkt. Behoben: richtig geratene Wörter kamen oft nicht beim Freund an (`pgCopy` in `04-party.js`, gilt auch für Hangman).
- Annahmen: Blatt jetzt 36 x 36 statt 32 x 24; Münzen wie bisher (3 alleine, 8 für den Sieg); der Rekord liegt nur auf dem Gerät.

## 25 Dec 2026, vormittags: Rain Catch auf dem ganzen Bildschirm
- Sisi: "same for rain catch" (ganzer Bildschirm, mehr Spaß). Neu gebaut mit dem Vollbild von Bee Flight: der eigene Avatar trägt einen Glaseimer, man sieht das Wasser steigen.
- Neu: Tropfen fallen in Figuren (Schlange, Treppe, Turm), Serien zählen doppelt und dreifach, voller Eimer = Sonne, Regenbogen und sechs Sekunden bunte Tropfen, ein Teil der Wiese blüht auf, ein Herz kommt zurück. Grimmige Hagelkörner weicht man aus. Danach kommt der nächste Schauer in einer neuen Tageszeit und schneller. Am Ende landet der Eimer auf dem Kopf.
- Annahmen: alte Rekorde bleiben stehen (die neuen Punkte fallen höher aus), Münzen wie bisher höchstens 30 am Tag aus der Arcade.

## 25 Dec 2026, vormittags: Honey Maze auf dem ganzen Bildschirm
- Sisi: "same for honey maze" (ganzer Bildschirm, "should be more fun to play"). Baut auf dem Vollbild von Bee Flight auf.
- Jedes Mal ein neues Labyrinth, passend zum Bildschirm, fünf Gartenfarben. Wo die Biene Pollen holt, blüht die Hecke auf. In jedem Garten ist eine kleine Biene verloren: Sie fliegt hinterher und fängt einen Stich ab. Dazu ein Honigglas auf halber Strecke, vier verschiedene Wespen, um Kurven fliegt die Biene von selbst.
- Annahmen: alte Rekorde bleiben (Punkte zählen ungefähr wie vorher); im ersten Garten sind die Wespen langsam, danach schneller und mehr.

## 25 Dec 2026, vormittags: Bee Flight, Honigblase
- Sisi: "Warum kann ich manchmal gegen so Ding & Biene stirbt nicht?" Nach dem Honigrausch gab es 1,3 s versteckten Schutz, in dem die Biene nur blinkte. Jetzt fliegt sie im Rausch in einer Honigblase; Blase = sicher, ohne Blase endet jede Berührung mit Blüte oder Stiel die Runde. Der Rausch endet nur, wenn vor ihr frei ist. Blütenränder zählen genauer. Blätter zählen nicht.

## 25 Dec 2026, vormittags: Bee Flight, Glockenblumen statt Trauben
- Sisi: "diese Trauben sehen weird aus / Sonne". Von oben hängen jetzt Glockenblumen (rosa, lila, weiß), die Sonne ist gemalt mit Strahlen statt Scheibe mit weißem Ring, abends geht sie hinter den Bergen unter.

## 25 Dec 2026, vormittags: Office Crush auf dem ganzen Bildschirm
- Sisi: "same for office crush" (ganzer Bildschirm, "should be more fun to play"). Das Büro ist neu gemalt und füllt Handy und Computer; auf dem Handy sitzt der Chef oben, ihr unten.
- Neu: eine Arbeitswoche statt eines Tages. Montag nur der Chef, Dienstag die Praktikantin, Mittwoch die Katze (verrät nichts, zählt doppelt) und der Chef tut nur so, Donnerstag Stromausfall mit Taschenlampe, Freitag Rundgang; danach schneller. Drei Herzen statt sofort vorbei, volle Herzleiste = Love Rush (5 s, das ganze Büro ist verliebt), "Phew!" für Loslassen im letzten Moment.
- Annahmen: alte Rekorde bleiben stehen (die neue Runde bringt mehr Punkte). Münzen wie vorher.

## 25 Dec 2026, vormittags: wann Freunde zuletzt online waren
- Sisi: "so I can see when my friends where online last time". Im Freundebuch steht unter jedem Freund "online" oder wann er zuletzt da war (just now, 25 min ago, today 09:41, yesterday, 3 days ago, 12 Dec); auf seiner Seite heißt es jetzt "last online", bei gestern mit Uhrzeit.
- Nutzt die Zeit, die das Spiel schon immer speichert (`seen`), nichts Neues gespeichert, nichts in Supabase nötig. In der Liste nur bei Freunden in beide Richtungen, nicht bei offenen Anfragen.
- Test "friend online".

## 25 Dec 2026, 11:35: Koi-Teich im Chinese Courtyard
- Sisi hat aus fünf Teich-Entwürfen den Koi-Teich gewählt, "bitte bei Chinese courtyard garden". Dort jetzt türkises Wasser, schmales Sandufer statt grauer Steine, drei Seerosen und fünf Koi, die langsam ihre Runden schwimmen; beim Angeln kommt einer zum Schwimmer.
- Annahme: Der Teich im normalen Garten und in den anderen Stilen bleibt, wie er ist. Steg, Laternen, Größe und Angeln unverändert.

## 25 Dec 2026, a nicer little elephant (Safari style)
- Sisi: "Kannst du Elefanten nicer gestalten". Redrawn round (`svBuddy`, colours `SV_EL`): big head and ear, curled trunk, toes, cloth with a gold hem, outline like the other Safari things; walking, asleep and ridden. You sit on the cloth behind the ear.

## 25 Dec 2026, vormittags: Bee Flight auf dem ganzen Bildschirm
- Sisi: "Pls improve this game. I want this to stretch the whole screen first of all". Das Spiel füllt jetzt Handy und Computer bis an alle Kanten, kein Kasten mehr. Alles neu gemalt: Biene, fünf Blumen, hängende Blüten, Blätterdach, Hügel mit Häuschen.
- Neu: Knospen gehen auf, wenn man vorbeifliegt (+1), alle zehn Blumen wechselt die Tageszeit, beim Anstoßen purzelt die Biene ins Gras, danach eine Karte mit Punkten, Rekord, Freunden und "Again".
- Sisi: "should be more fun to play". Honigtropfen zeigen den Weg und füllen ein Glas; nach zehn startet der Honigrausch (5 s unaufhaltsam, Blumen platzen, zählen doppelt). Ab Blume 6 schwingen manche, ab 12 stehen Wespen dazwischen. Die ersten Lücken sind breiter.
- Annahmen: alte Rekorde bleiben. Oben am Blätterdach stößt man sich nur, man verliert nicht mehr. Die anderen Automaten behalten ihr Fenster.

## 25 Dec 2026, mittags: ein Rotkehlchen lädt zum Schreiben oder Malen ein
- Sisi: "when Andre is in my garden or I am in his there should be a nudge in the game to write letter or draw pic, not too aggressive". Aus fünf Bildern (`freunde/anstupser` in den Projektdateien) nahm sie das Rotkehlchen mit dem Umschlag.
- Es landet nach etwa 10 Sekunden neben dir, wartet und fliegt wieder weg. Ein Tipp zeigt "Letter" und "Picture", auch im eigenen Garten.
- Annahmen: höchstens einmal in drei Stunden pro Freund, gar nicht, wenn man der Person heute schon geschrieben hat; beim Freund auch, wenn er schläft; nur im Garten, nicht im Café oder Wald.

## 25 Dec 2026, vormittags: Briefkasten beim Freund nur noch Letter und Picture
- Sisi (Bild vom Menü an Andrés Briefkasten): "Here only Letter or Picture please". Geschenke aus der Kiste und Gutscheine kann man nicht mehr schicken.
- Annahme: schon verschickte Geschenke und Gutscheine kommen weiter an und lassen sich öffnen, nichts Gespeichertes ist gelöscht.

## 25 Dec 2026, morgens: Wunschkarte mit Seele
- Sisi: "place this more central", "whenever wish submitted wird der Zauberstab geschwungen", "make a wish nicht so seelenlos", "die Box schöner".
- Die ganze Karte ist jetzt die Nachtszene: gezeichneter Titel im Himmel (Stern als i-Punkt, ab und zu läuft eine Welle durch), der Weg vom Häuschen führt zu einem Blatt Papier, auf das man schreibt, goldener Knopf, Kleingedrucktes auf der Wiese.
- Beim Abschicken macht der Zauberstab einen kleinen, weichen Schwung wie bei einer Fee (Sisi zum ersten Versuch: "etwas brutal"), Sternenstaub bleibt in der Luft hängen, der Wunsch schwebt von der Spitze an den Himmel. Bei "weniger Bewegung" bleibt er ruhig.

## 24 Dec 2026, nachts: kein Level mehr über anderen Figuren
- Sisi: "Diese Level Anzeige über den Avataren bei anderen weg". Über Freunden steht nur noch der Name; das eigene Level oben links bleibt, Freunde behalten ihre Haustiere aus den Leveln.

## 24 Dec 2026, nachts: "Your house" ist aus der Style-Karte raus
- Sisi (Bild der Style-Karte): "Das letzte bitte weg (Your house Upgrades)". Die Karte zeigt nur noch ganze Gartenstile. Gekaufte Häuser, Bank und Tee bleiben, neue kann man im Moment nirgends kaufen; der Code (`openHouseCard`) bleibt.

## 24 Dec 2026, nachts: schönerer Zauberstab, Wünsche nur noch für Sisi
- Sisi: "komische pinke 3 Punkte" (das war die Schleife), "Zauberstab more nicer looking", "All wishes soll nur ich als admin sehen".
- Zauberstab: erst neu ohne Schleife, dann schickte Sisi ihr eigenes Bild ("more like this"): Wunschkarte ist jetzt dieses Bild auf unserem Pixelraster (171 x 96, ihre Farben, `tools/wish_sky.py`), die große pinke Schleife ist wieder raus ("doesn't fit the vibe and is too big"), der kleine Zauberstab mit dem Punkt-Mund aus der ersten Karte ist zurück (Sisi, 25.12., nach Versuchen mit Lächeln und als Zweig), das ? oben ist kleiner und schlanker, mit Hügeln, Häuschen und Blumen; Sterne, Sternenstaub, Rauch und Glühwürmchen bewegen sich.
- Sisi zum ? oben: "sieht komisch aus". Zauberstäbe, Sternschnuppe, Wunschglas und Pusteblume gezeigt; sie will "wieder das ?, aber ohne Stern als Punkt". Jetzt ein blaues ? mit rundem Punkt.
- Wünsche gehen über denselben privaten Weg wie Meldungen an Sisi (vorher lagen sie in öffentlichen Zeilen, jedes Spiel lud alle). Tipp auf den Himmel macht nichts; Sisi hat neben "Sign out" den Knopf "Wishes" zu `admin.html`, dort stehen auch die alten. Liste, Herzen und Abstimmung sind aus dem Spiel gelöscht.
- Alte Wünsche (`gardens/<uid>/x/ideas`) sind seit 24 Dec 22:55 per Datenbankregel "old wishes only for Sisi" nur noch für Sisi und die Person selbst lesbar (in Supabase ausgeführt, nichts gelöscht).

## 25 Dec 2026, Safari is a garden style now
- Sisi: "you put safari as a separate location but I wanted it to be another style, so like dark academia, put it under style catalogue."
- Built: style "Safari" (1500 coins, keeper owns it) on your own garden: `10-safari.js`. All garden things keep working; the camp fire in the middle is the garden's campfire, two can sit and toast.
- Out: the place on the map with its sign, scene, jeep, hammock, photos and presence (in git as `03-safari.js`). Nothing was stored there, so nothing is lost.
- Assumptions: price like the other styles, tractor stays the red one, always golden hour.
- `test/garden-themes.test.mjs` fails on main too (its stand-in canvas is out of date), not touched.

## 24 Dec 2026, nachts: der Wald so schmal wie der Garten (live seit 25 Dec 2026)
- Sisi: "Vllt ist das Problem dass es nach links und rechts weitergeht & im Garten nicht?" Der Wald ist jetzt 240 x 780: ein Weg von unten nach oben (Lichtung, Bach mit Holzbrücke und Liane, Riesenbäume, Lager), kein Blick mehr zur Seite. Schnell wischen schaut sich um wie im Garten, ein ruhender Finger lenkt.
- Annahme: alles Vorhandene bleibt, nur an neuen Plätzen; neben dem Weg steht auf breiten Bildschirmen nur dichter Wald.

## 24 Dec 2026, nachts: leichter durch den Wald laufen (live seit 25 Dec 2026)
- Sisi: "Navigation des Charakters im Wald ... nicht so ganz user friendly". Finger halten und lenken, Tippen kommt immer so nah wie möglich an (Marker am Ziel), hinter Kronen bleibt man sichtbar, Schilder bringen einen hin, die Trefferfläche der Tiere ist kleiner.
- Annahme: ein Tipp läuft jetzt beim Loslassen los, nicht schon beim Auflegen (sonst ließe sich Halten nicht unterscheiden).

## 24 Dec 2026, nachts: neue Welt Safari (live seit 25 Dec 2026)
- Sisi: "add a new world (pls inspired by Tanzania)" mit ausführlicher Bildbeschreibung (Kilimandscharo, Akazien, Baobab, Wasserloch, Zelt-Camp, Jeep, Ballons, goldene Stunde). Alles selbst gezeichnet, in `03-safari.js`.
- Machen kann man: laufen, am Feuer sitzen, Jeep fahren, Tiere fotografieren (je ein kurzer Fakt), Freunde treffen.
- Zweite Runde (Sisi: "vom Layout näher an den anderen Welten, einheitlich, aber unterschiedliche Stile", Pixel kritisch prüfen): Aufbau jetzt wie im Garten (Name und Berg oben, Zelt, Feuer, Wasserloch, gerader Weg nach unten, Blick geht hoch und runter statt seitwärts), ruhiger Boden mit Grasbüscheln, runde Schatten, Baumkronen nach dem Rezept der Farmbäume; Berg, Baobab, Flamingos, Gazellen und Stühle neu gemalt.
- Dritte Runde (Sisi: "eher wie ein Zoo auf einer gelben Fläche", Art Direction "Serengeti Golden Hour"): breites Bergmassiv, gerasterter Himmel, goldenes Gras mit Oliv und roter Erde, geschwungener Weg, schlammiges Wasserloch mit Spiegelungen, Herden im hohen Gras, knorriger Baobab, Lodge mit beleuchteter Veranda, Hängematte an der großen Akazie (man kann drin liegen), lange violette Schatten, ein Ballon, Vögel, Reifenspuren. Weg gerade und runde Schatten aus der zweiten Runde sind damit überholt.
- Vierte Runde (Sisi: "wie eine alternative Version deines ursprünglichen Gartens", "gleiches Layout, andere Objekte"): alles steht jetzt, wo es im Garten steht (Lodge = Häuschen, Lagerfeuer = Springbrunnen, Elefantentümpel = Pool, Dornenhecke mit Tor, Wasserloch mit Steg, Jeep = Traktor). Neu gemalt: kleinere Lodge, Holzstapel, Briefkasten, Baumstamm mit Zwergmangusten, Leine mit Tüchern, Kochkessel, Korb, Kiste, Schild. Annahme: eigener Ort auf der Karte, kein Garten-Stil.
- Fünfte Runde (Sisi: "Nicht so viele Tiere", "wirklich näher am Garten", "Lama vibe"): Herden raus (stehen in 91aaf7b), dafür ein kleiner Elefant so groß wie Mochi mit derselben Satteldecke, zum Reiten; ein Flamingo im Wasserloch. Ruhiger Boden, gerade Wege, grüne Hecke, Wippe aus einem Stamm, Aloe-Beet. Annahme: Elefant ist meine Wahl.
- Titel (Sisi: "Sisi's Safari statt the"): gleiche zwei Zeilen, Schrift, Farbe und Schatten wie der Gartentitel, mit demselben Namen (beim Besuch der des Freundes).
- Annahmen: immer goldene Stunde, auch nachts und im Dezember; keine Münzen, nichts gespeichert; Farben aus Garden 72 und Mischungen daraus. Baut auf der neuen Karte auf (Branch der Kartenordnung).

## 24 Dec 2026, nachts: das Spiel hängt beim Fahren nicht mehr (live)
- Sisi: "Wenn ich mit Traktor durch die Gegend fahre und Objekt nähere ruckelt das manchmal und das Spiel bleibt stehen." Ursache: seit `rigHits` (selber Abend) fühlte die Wegsuche nach jedem Tipp den ganzen Traktor an tausenden Stellen ab, und sie durchsuchte dafür den ganzen Garten. Gemessen: Traktor bis 10,5 s, Sportwagen bis 19 s, zu Fuß bis 0,6 s Stillstand.
- Jetzt: eine Karte pro Wegsuche (`rigPlanMake`, `rigFits`), jeder Punkt wird nur einmal geprüft, und die Suche (`gGo1`) läuft als A* gezielt vom Ziel zu dir. Danach: Traktor unter 0,1 s, Sportwagen unter 0,2 s, zu Fuß unter 0,1 s. Der tractor-Test prüft die Zeit.

## 24 Dec 2026, nachts: neue Arcade nach Sisis Bild (live seit 25 Dec 2026)
- Sisi: "I don't like you can't see which games exist at once", dazu ihr eigenes Bild und "irgendwo sollte man die Titel sehen können, aber ohne dass es überladen aussieht". Alle 12 Spiele stehen in einem Raster, jeder Automat aus ihrem Bild auf Spielpixel übertragen (`03-arcart.js`), Name klein in Lila darunter, Schild "Sisi's Arcade".
- Raus: alte Automaten, HI-SCORE-Tafel (lag am Handy unter dem PLAY-Schild), Snackautomat, Wandbildschirm. Neue Spiele: Schlüssel in `AR_ORD`, Bild ins Blatt, die Halle wächst nach unten.
- Annahmen: ihre Bildfarben gelten; Sternchen, Blüten und Fenster weggelassen; am Handy kein Hinweis mehr am Automaten, weil der Name schon darunter steht (nur wenn dort gerade jemand spielt). Auf niedrigen Fenstern scrollt die Halle.

## 24 Dec 2026, nachts: der Wald nach Sisis Bild (live)
- Sisi: "thats the vision", dazu ihr Nachtbild und eine Liste. Nachts jetzt mondblau, das Lagerfeuer groß und bernsteinfarben, es beleuchtet Figuren, Zelte und Büsche (`wdNight`, `wdLightMaps`); Glühwürmchen, Leuchtpilze, Mondstrahlen, dunkles Wasser mit Glanz.
- Boden: Farne, Büsche, Moossteine, Glockenblumen, Laub, Moosflecken (`underCv`, Liste `U`). Wege geschwungen bis ans Lager, mit unregelmäßigen Trittsteinen und Holzbrücke. Lager: zwei Fellzelte, Trockengestell, Werkzeug, Knochen. Der Waldrand wird nach hinten dunkler.
- Annahme: die Lichtfarben sind Licht, keine neuen Kunstfarben; im Dezember bleibt dünner Schnee auf den Kronen.

## 24 Dec 2026, nachts: der Wald bekommt alte Eichen, hohe Kiefern, krumme Stämme und Moos
- Sisi: "Too repetitive, similar silhouettes. Instead ancient oaks, towering pines, crooked trunks, hanging moss". Drei neue Baumarten (`aoakCv`, `pineCv`, `crookCv` mit vier Formen), Moos (`wdMoss`), die zwei Riesenbäume im gleichen Stil, schmale und breite Tannen. Die großen alten Bäume haben feste Plätze (`WD_OLD`), kleinere füllen die Lücken; etwa 100 statt 165 Bäume.
- Lager, Lichtung, Büsche, Stein und Baumstamm bleiben frei; alles ist weiter erreichbar.
- Offen: "cafe winter" (Blumenkasten) schlägt auch auf main fehl, nicht von dieser Änderung.

## 24 Dec 2026, nachts: der Traktor ist noch einmal ein Achtel kleiner (live)
- Sisi: "Size: I'd make it 10–15% smaller. Tractor". Neu auf 48 x 32 Spielpixel gezeichnet (vorher 55 x 37, also 13 %), Blume und Figur gleich groß, Hände weiter am Lenkrad. Tippfläche und Stellfläche sind mitgeschrumpft.

## 24 Dec 2026, spätabends: die Blume auf dem Traktor ist gut zu erkennen (live)
- Sisi: "man erkennt die Blume auf dem Traktor nicht so genau". Statt 5 jetzt 9 Pixel breit, vier runde weiße Blütenblätter mit hellbraunen Fugen, gelbe Mitte, Zierlinie mit Abstand daneben (`TRAC_ART2`).

## 24 Dec 2026, nachts: Bücherwand im Häuschen
- Sisi: "Bücherregal bisschen prominenter", aus drei Bildern "Bücherwand" gewählt. Hohes Regal bis unter die Lichterkette, dazu ein Teil über dem Schreibtisch (`shelfItems` in `03-cottage.js`); beide öffnen die Bücher.
- Es stehen die eigenen Bücher darin, das gerade gelesene mit dem Cover nach vorn, sonst füllen neutrale. Mit Poster ist der Wandteil kürzer.
- Annahme: wer das Regal verschiebt, behält den Teil über dem Tisch an der Wand.

## 24 Dec 2026, nachts: die Küche im Häuschen ist erstmal weg
- Sisi: "entferne Küche for now". Schalter `KITCHEN_OFF` (oben in `03-cottage.js`): kein Durchgang mehr im Wohnzimmer, dort dürfen jetzt Möbel stehen; der Ofen (800 Münzen) steht nicht mehr zum Kauf.
- Damit ist auch Kochen aus (ging nur am Herd). Gekaufte Öfen bleiben gespeichert, fertige Gerichte lassen sich weiter verkaufen, Ida nimmt sie weiter.

## 24 Dec 2026, nachts: das Tier-Album ist weg
- Sisi (Bild vom Album im Briefkasten): "Das weg". Der Briefkasten zeigt nur noch Briefe, ohne Reiter; auch der Sticker "Album" am Briefkasten von Freunden und "New in your album" sind weg.
- Tiere kommen weiter vorbei, ihre Besuche werden weiter gezählt (nichts gelöscht), nur nicht mehr gezeigt.
- Annahme: am Briefkasten von Fremden passiert jetzt nichts mehr, dort gab es nur das Album.

## 24 Dec 2026, spätabends: der Traktor sieht aus wie auf Sisis neuem Bild (live)
- Sisi (Bild): "Traktor sollte eher so aussehen". Kirschrot, Gänseblümchen auf der Haube, brauner Sitz, cremefarbene Felgen und Grill, Lampe vorn. Aus dem Bild auf 55 x 37 Spielpixel übertragen, praktisch gleich groß wie vorher.
- Annahme: die Farben aus ihrem Bild gelten (Garden 72 hat kein Kirschrot), das Lenkrad bleibt grau ohne schwarzen Rand.

## 24 Dec 2026, nachts: Pflanzen verschwinden nicht mehr beim Hingehen
- Sisi: "if I got to a plant than the plant is gone ? why ?". Zweimal tippen innerhalb von 3 s riss eine ausgewachsene Pflanze aus, der Hinweis dazu war unsichtbar. Jetzt läuft man nur hin und sie wippt; herausnehmen nur über die Schaufel-Blase darüber (`flDig`).

## 24 Dec 2026, nachts: nichts Festes liegt mehr unter Traktor, Auto oder Füßen (live)
- Sisi (Bild: Traktor auf dem Springbrunnen): "pls fix. Generell überlege gegen welche Objekte man nicht drauf kommen sollte visuell". Traktor und Sportwagen prüfen jetzt ihre ganze Breite statt nur die Mitte (`rigHits`), ein Tipp führt außen herum.
- Zu Fuß neu fest: Brunnenrand, Fuß der Rutsche, Vogelscheuche, Bienenstock, goldener Zwerg, Flamingos, Bogenpfosten, Zaun unter dem Hof, Preisschild und Pflöcke des nächsten Beets.
- Annahme: durch das Tor in der Hecke passt der Traktor weiter, obwohl er breiter ist als die Lücke; sonst käme er nicht vom Hof in den Garten.

## 24 Dec 2026, spätabends: ruhigere Baumkronen
- Sisi: "bäume grade alle ugly", dann "live" zum Vorher/Nachher. `farmTree` (10-veg.js): keine verstreuten dunklen Blattflecken mehr, sechs Kronen-Bällchen mit einem Rand, Schatten unter jedem, Licht oben links.
- Offen auf eigenen Zweigen (nicht live): chinesischer Garten aufgeräumt (`claude/zh-tidy`: Laternen am Steg, Wippe/Teich weg von der Mauer, weniger Trittsteine in Sandton, neuer Bambus), Kirschbaum auf der Wiese (`claude/zh-cherry`). Bild-Garten verworfen ("too crowded"), liegt auf `claude/zh-bamboo`.

## 24 Dec 2026, abends: Karte neu geordnet (live)
- Sisi: "alles besser anordnen nochmal auf der karte" (im Osten war nach der Burgermeister-Insel nur noch leeres Meer). Garten in der Mitte, Wald links, Café Puck rechts, Arcade unten, Berge und See oben; gerade Wege, jedes Schild unter seinem Ort. Die Karte ist 200 x 166 statt 240 x 150, auf dem iPhone ist dadurch alles ein Viertel größer.
- Orte verschiebt man jetzt an einer Stelle (`WM_OFF`), ihre Lichter kommen mit.
- Annahme: Sisi schrieb "cafe puck raus", gemeint war die Burgermeister-Insel; Café Puck bleibt auf der Karte.

## 24 Dec 2026, abends: das Fragezeichen wird zur Wunschkarte
- Sisi: "? redesign", "6 pixels remove", "Zauberstab schöner", "letter gone", "more lore logical", "import remove".
- Neues ?-Symbol (dickes blaues Fragezeichen, der Punkt ist ein Stern). Die Karte heißt "Make a wish": Nachthimmel mit Zauberstab (`wishDraw` in `08-ideas.js`), jeder Wunsch aller Spieler ist ein Stern, eigene golden; ein neuer fliegt aus dem Stab hoch. Die Liste und die Abstimmung öffnet nur Sisi, mit einem Tipp auf den Himmel.
- Weg: die sechs Bilder, der Brief-Sticker, "Got it", Import samt `#import`. Auch weg (Sisi, zweite Runde): "All wishes", "Whisper to the gardener", der Hinweis zum Melden. Geblieben: Melden/Blockieren beim Tippen auf einen Spieler oder ⋯, Abmelden, Konto löschen.
- Dritte Runde (Sisi: klarer ein Feature-Wunsch, aber verspielt): "Got an idea for the game? Make a wish, and we might build it.", im Feld "I wish the game had …".
- Annahme: Als Kontaktweg für Apple gelten Impressum/Support-Link und die Wunschkarte; Spieler können vorerst nicht abstimmen.

## 24 Dec 2026, abends: der Farmweg ist eine gerade Linie
- Sisi: "warum sieht mein weg da so off aus". Der verlegbare Weg liegt auf einem 6er-Raster, der feste Weg zwischen den Beeten lag 3 Pixel daneben. `pthDraw` zieht die Außenkanten über den Beeten jetzt mit; gespeicherte eigene Wege bleiben unverändert.

## 24 Dec 2026, abends: kein roher Code mehr in Buchbeschreibungen
- Sisi (Bild von "Breakneck"): die KI hatte die Beschreibung als JSON geschickt, das Spiel zeigte und speicherte es roh. `bkPlain` holt nur den Text heraus, beim Empfangen und beim Laden, also auch bei schon gespeicherten Büchern. `functions/agents` kennt das Feld `description` jetzt auch (wirkt erst beim nächsten Deploy, nicht nötig für die Reparatur). Journey "book text".

## 24 Dec 2026, abends: Beerenbusch weg, neues Preisschild fürs nächste Beet (live)
- Sisi mag den kleinen Busch neben der Kiste nicht: ausgeblendet (`VBUSH_ON`), Beeren in der Kiste bleiben. Beeren gibt es im Wald; sie zählen jetzt auch beim Kochen und bei Serve (vorher nur die aus der Kiste).
- "360"-Schild gefiel ihr nicht: aus zwei Varianten hat sie das helle Holzschild auf zwei Beinen gewählt (`vgLotSign`). Auf dem nächsten Beet-Platz wachsen keine Blümchen mehr.

## 24 Dec 2026, Grill nach Sisis Bild
- Sisi (Bild): "garden grills should look like this". Erste Fassung (schräg, 31 x 36, alle Teile aus dem Bild): "ne sieht mir zu komplex aus". Jetzt schlicht und von vorn: zwei Holzpfosten, Querstange, schwarze Wanne mit Glut (`GRILL_ART` in `10-fish.js`, 19 x 18, Garden 72). Danach Sisi: "die 2 Balken sind mir zu klobig": Pfosten 2 statt 3 Pixel breit und kürzer, Stange dünner.
- Die Glut glimmt immer, nachts leuchtet sie, im Dezember Schnee auf den Pfosten. `GRILL.x` 92 (2 Pixel weiter links), Tippfläche, Hindernis und Zieh-Umriss passen dazu. Grillen und Besucher wie bisher.

## 24 Dec 2026, evening: Mochi ist fest (live)
- Sisi: "gehe sicher dass man mit dem Traktor nicht durch das lama fahren kann". Nach dem Spucken ging es etwa 3 Sekunden lang. Jetzt hält `alpSolid` (`10-car.js`) Traktor und Sportwagen immer davor an, und Mochi läuft nicht in dich oder durch den geparkten Traktor.
- Geprüft: je sechs Richtungen mit Traktor und Sportwagen, in keinem Bild im Lama; Journey "tractor mochi" schiebt jetzt weiter.

## 24 Dec 2026, abends: du suchst aus, wo die Pflanze wächst
- Sisi: "bei Pflanze anbauen sollte man vorher auswählen können wo man die sät". Nach der Samenwahl gleitet die Ansicht zur Wiese, die Pflanze schwebt über einem gestrichelten Fleck; antippen oder hinziehen und loslassen, dann läufst du hin und säst (`flPut*` in `10-flora.js`). Bezahlt wird erst, wenn sie im Boden ist (vorher waren die Münzen weg, wenn man unterwegs woanders hintippte). Der Pflanz-Knopf ist solange ein ×.
- Annahme: gepflanzt wird weiter nur auf der Wiese um den Brunnen, ein Tipp daneben nimmt den nächsten freien Platz.

## 24 Dec 2026, abends: Buchbeschreibungen sind schneller da
- Sisi: "book descriptions also load too slowly". Bisher wartete das Buch auf Open Library und danach bis zu 20 s auf die KI. Jetzt holt das offene Regal die Texte im Voraus (`bkAhead`, höchstens 40 Bücher, Reading und Next up zuerst), das Buch zeigt den Text sofort, die KI kürzt ihn im Hintergrund für das nächste Öffnen. Hat Open Library keinen englischen Text, wartet das Buch weiter auf die KI. Journey "book text".
- Annahme: nie die KI im Voraus fragen, ihr Tageslimit (150 für alle, geteilt mit dem Quiz) ist klein.

## 24.12.2026 abends: Lenkrad weicher, Mochi spuckt (live)
- Sisi: Lenkrad "intensiv schwarz", jetzt grau wie Sitz und Reifen; das Shirt ist beim Fahren wieder ganz zu sehen.
- Sisi: "Gag, wenn du gegen das Lama fährst": Traktor (und Sportwagen) prallt ab, Mochi hüpft, spuckt dir grünen Schleim ins Gesicht und trabt weg.
- Annahmen: keine Strafe, keine Münzen; Freunde sehen den Klecks nicht; Tiere der anderen Gartenstile spucken nicht, dort gibt es Sternchen.

## 24 Dec 2026, abends: das Cover ist beim Antippen eines Buchs sofort da
- Sisi: "the covers load quite slowly when I click on one specific book". Das geöffnete Buch lud ein zweites, größeres Bild von Open Library und blieb solange leer. Jetzt zeigt es sofort das Cover aus dem Regal, das scharfe große legt sich darüber, sobald es da ist (`bookEl`). Gibt es kein großes, bleibt das vom Regal. Journey "book cover".
- Nur mit nachgestellten Bildern getestet: Open Library ist aus der Arbeitsumgebung nicht erreichbar.

## 24 Dec 2026, abends: Pflanz-Knopf unten neben der Karte
- Sisi: "neue pflanzen anbauen (unabhängig vom beet) sollte präsenter sein", "zu dolle versteckt oben". Aus drei Entwürfen (Knopf unten, Blumenwagen, Blase auf der Wiese) hat sie den Knopf gewählt: eine Tulpe neben der Karte (`flBtn`, `flBtnTick` in `10-flora.js`), nur im eigenen Garten, weg beim Verschieben. "Plant" ist aus "+ Add" raus.
- Sisi: "beet ist nur dafür da um essen anzupflanzen". Offen bei ihr: Sonnenblume aus der Beet-Auswahl, Rote Bete aus der Wiesen-Auswahl nehmen?

## 24.12.2026 abends: Traktor schlichter, Hände am Lenkrad (live)
- Sisi hat "Hände ans Lenkrad" und "etwas schlichter" gewählt und nach vorher/nachher "Live stellen" getippt. Anhänger und Mitfahren nicht gewählt.
- `TRAC_ART2` neu mit ruhigen Flächen, gleiche Größe, gleiches Rot; `drawAvatar` kennt `wheel` (Arme am Lenkrad) und `bob` (Wippen).

## 24 Dec 2026, abends: keine Beete mehr oben in der Samenkarte, Date-Tisch immer frei
- Sisi: "Mag die Quadrat View oben nicht", "zu geometrisch". Nach einem weicher gezeichneten Entwurf hat sie "ganz weglassen" gewählt: `vgSelMap` ist gelöscht. Die gewählten Plätze zeigen die gelben Ecken im Garten, die Zahl steht im Titel.
- Date repariert: Otto saß jeden Stadttag von 17 bis 19 Uhr (alle vier Stunden gut eine Viertelstunde) auf einem der zwei Stühle am Date-Tisch, dann fand die zweite Person keinen Platz; Ida machte dort auch ihre Pause (14 bis 15 Uhr), sie sitzt jetzt am Tisch oben rechts. Er sitzt jetzt am Tisch gleich neben der Tür (`10-folk.js`, passt auch zu seinem Satz); Journey "date" prüft alle Stunden.
- Weiter rot, auch auf main: die Farb-Prüfungen "pool ice", "cafe winter", "map winter". Offen.

## 24.12.2026 abends: Traktor kleiner, niemand steht mehr auf Baumkronen
- Sisi: "Traktor bisschen zu groß", "nicht auf der Baumkrone", "gilt auch für andere Sachen z.B. Avatar".
- Traktor neu gezeichnet, 53 x 38 statt 65 x 48 Pixel; die Figur bleibt gleich groß.
- Bäume und Büsche der Farm sind Dinge mit Fuß (`treeAdd`): Stämme halten auf, Kronen liegen vor allem, was dahinter ist, in allen Gartenstilen. Tippen auf eine Krone führt vor den Baum. Verschobene Sachen rutschen von Kronen, Beeten und Haus.
- Annahmen: gespeicherte Plätze bleiben, bis man sie selbst verschiebt. Der Traktor passt nicht mehr zwischen zwei Beeten durch.

## 24 Dec 2026, abends: mehr Vibrieren (Angeln, Mochi, Gießen, Umarmung, Traktor)
- Sisi hat fünf Vibrationen ausgesucht. Kleine Rhythmen in `12-juice.js` (`BEATS`, `buzzBeat`): kräftiges Rucken, wenn ein Fisch anbeißt (vorher nur Android), feines Tröpfeln beim Gießen (etwa so lang wie das Geräusch), Herzschlag bei einer Umarmung für beide, sanftes Tock-tock beim Reiten (`buzzRide('trot')`, gilt für die Reittiere aller Gartenstile). In der iOS-App über die Taptic Engine, auf Android über vibrate; iPhone-Safari kann es nicht. Kein neuer App-Build nötig.
- Traktor: leises Tuckern, solange er wirklich fährt (`buzzRide('trac')` in `tracTick`).
- Annahme: Kippen, Schütteln und Schräghalten hat Sisi nicht ausgesucht, also nicht gebaut. Stärke nur mit einem Ersatz getestet, nicht auf einem echten iPhone gefühlt.

## 24 Dec 2026, Traktor auf der Farm (live)
- Sisi (Bild): "add pixel tractor", "I can ride it". Ihr Traktor Pixel für Pixel übernommen (51 x 39), Farben auf Garden 72 gelegt. Steht rechts vom Farmweg über dem nächsten Beet-Platz; antippen: hingehen, einsteigen (du sitzt hinter der Scheibe), tippen oder Tasten fährt, nochmal antippen steigt aus. Er bleibt stehen, wo du aussteigst, auch nach dem Neuladen; halten und ziehen verschiebt ihn wie andere Gartensachen.
- Räder drehen sich mit der gefahrenen Strecke, Auspuffwölkchen, leises Tuckern nur beim Anlassen, nachts Scheinwerferlicht.
- Zweites Bild von Sisi ("i want to see the avatar besser"): offener Traktor, 65 x 48, die Figur sitzt frei vor der Lehne. Sisi: "der offene aber Traktor Farbe soll rot sein": das Rot vom Kabinen-Traktor, die Grautöne aus ihrem Bild (`palette:off`). `TRAC_KIND` wählt, welcher auf den Farmen steht (1 = offen).
- Annahmen: für alle da und kostenlos, kein Shop-Ding; hilft (noch) nicht bei der Ernte. Journey "tractor".

## 24 Dec 2026, abends: seitliches Wischen wechselt den Ort nicht mehr (live)
- Sisi: "if I swipe left / right - I arrive at other locations in the map. pls remove". Garten, Café und Arcade: ein Wisch zur Seite tut nichts mehr (`sideSwipe`, `swipeSlide` gelöscht); ein schräger Wisch scrollt jetzt hoch und runter mit. Zu anderen Orten geht es über die Karte und die Türen. Mehrere leere Beete mit einem Wisch markieren bleibt. Journey "swipe glide" prüft es.

## 24 Dec 2026, keine Beduerfnis-Blase mehr ueber Reittieren
- Sisi: "beim Lama und anderen Tieren sollte keine Moehre-Sprechblase mehr kommen". Die Blase fuer niedrige Beduerfnisse (Moehre etc.) in `alpDrawHere` ist weg, fuer alle Gartenstile (Kranich usw.). Die Schlaf-z bleiben.

## 24 Dec 2026, Burgermeister-Insel raus
- Sisi: "Bürgermeister Insel bitte raus". `BURGER_OFF` (oben in `03-cottage.js`) nimmt die Kiosk-Insel samt Steg und Lichtern von der Weltkarte und den Ort aus `WM_PLACES`; `openBurgermeister()` tut nichts mehr, damit kein anderer Weg hinführt. Das Spiel ist ein Fenster, kein Ort, also kann kein Spielstand dort stehen. Code und lokale Punkte bleiben. Journey "burgermeister" auskommentiert.
- Tests: `--quick` bis auf "map winter" und "cafe winter" grün; beide scheitern auf main genauso (nicht durch diese Änderung, offen).

## 24 Dec 2026: Ansicht und Figur beim Scrollen (live)
- Sisi: "nervt, dass ich meine Figur nicht sehe, wenn ich oben bin" und "dann bewegt sich meine Ansicht, wenn ich meinen Charakter bewegen will". Gemessen: ein Tipp nach dem Hochwischen warf die Ansicht 418 Pixel nach unten, danach lief die Figur gut 5 s zurück.
- Neu (`10-travel.js`): kommt die Ansicht nach dem Wischen zur Ruhe und du bist nicht im Bild, läufst du vom nächsten Rand herein (`comeAlongTick`, ein freier gerader Weg aus `comeWay`). Ein Tipp bewegt die Ansicht nicht mehr; sie folgt erst wieder, wenn du in der Mitte bist oder aus dem Bild läufst, und fährt weich an (`gardenCam`, gedämpfte Feder statt Ruck).
- Im Café bleibt die Ansicht beim Tippen jetzt auch stehen (`cafeCamTick`); hereinlaufen muss man dort nicht, der Raum ist klein.
- Sisi überließ mir die Entscheidung ("überleg wie du es am sinnvollsten hältst"). Journey "swipe along".
- "pool ice", "cafe winter" und "alpaca trough" (Farb-Prüfungen) waren in dieser Session auch auf main rot; "cafe" (Zeile an Ida) unter Last rot, allein grün.

## 24 Dec 2026, abends: neues Karten-Icon
- Sisi (Bild): "statt jetzige map icon bitte das". Ihr Bild Pixel für Pixel übernommen (36 x 32, `mapBtn` in `03-cottage.js`), ihre Farben bleiben (`/*palette:off*/`, wie der Login-Umschlag); nur zwei blaue Schmutzpixel neben dem Rand weg. Computer 2 px pro Pixel, Handy 48 px breit (iPhone, 4 echte Pixel) bzw. 54 px (2x-Geräte), damit es scharf bleibt.

## 24 Dec 2026, Musik überall leiser
- Sisi: "bitte mach Musik leiser überall". Ein Regler für alle Musik (`MUSIC_VOL` .35 in `09-sound.js`, hinter dem Kompressor): 9 dB leiser, etwa halb so laut, an jedem Ort gleich viel. `MUSIC_LIFT` senken hätte den Garten kaum und stille Orte stark leiser gemacht (gemessen). Geräusche, Naturklänge und Idas Stimme unverändert; Minispiele haben keine eigene Musik.

## 24 Dec 2026, abends: iOS-App ohne Streifen (App-Build 1.0 (4))
- Sisi (Screenshot): "Jetzt ist da oben und unten so ein Streifen was auch nicht schön aussieht". Das kam aus Build 3 (Branch `claude/ios-safe-area-1798119106`, nie auf main): das Spiel saß im sicheren Bereich, darum herum Tinte.
- Zwei Sessions haben es gleichzeitig gelöst; zusammengeführt: die App (Build 4) ist wieder randlos (aus `claude/ios-cover-1798130353`), die Seite erkennt die App (`html.edge` in `page.html`). Das Bild läuft unter Uhr, Dynamic Island und Home-Balken weiter, Knöpfe, Texte und Karten rücken ein (`--sat`/`--sab` in CSS, `SAT`/`SAB` in `01-core.js`). Garten: mehr Himmel über dem Titel (`OY`), Café: Wand geht hoch, Serve: Markise geht hoch, Karten bleiben frei.
- Browser: unverändert (alles 0).
- Offen: "cafe winter" und "map winter" sind auch ohne diese Änderung rot.
- Geprüft mit simulierten Rändern (440 x 956, 62/34 px) in allen Orten und Stilen; der native Teil ist hier nicht kompilierbar, also am iPhone ansehen.

## 24 Dec 2026, Lama: Fuettern raus
- Sisi: "Tier fuettern Funktion weg, nur darauf reiten und absteigen". `ALP_FEED_ON=false` versteckt den Futtertrog (Tippen, Zeichnen, Saeh-Sperre); Code bleibt. Journey "alpaca trough" aus. Entwurf Hand-Fuettern (Branch claude/alp-hand-draft) nicht live.

## 24 Dec 2026: Start einfacher (live)
- Sisi: "überlege wie onboarding noch simpler gestaltet werden kann". Entwurf: neuer Avatar nur Girl/Boy, Name, "Into the garden" (kein Spiegel, keine Reiter, kein Erklärsatz; `#creator.crfirst`); das erste Antippen eines Beets sät das Gratis-Radieschen direkt ohne Samenbuch (`openVegSeeds`); das erste Radieschen ist in 20 s reif. Der Weg zu Ida bleibt. Sisi wählte A+B+C (24 Dec 2026).

## 24 Dec 2026, 13:13: Mochis Futtertrog fertig gemacht (tägliche Session)
- Gestriger Trog (Sisis Session, "jo") beim Spielen geprüft: Füttern läuft (Tipp, Karotte springt rein, Mochi läuft hin, drei Bissen). Aber: (1) der Trog war ein flacher Kasten ohne Umriss (einziges Holzding im Garten ohne Tintenrand, im Schnee ohne Schnee); (2) er steht mitten in der Pflanzenwiese (`FL_ZONE`), Säen konnte eine Pflanze direkt auf ihn setzen; (3) der Trog nahm jeden Tipp vor allen anderen: eine Pflanze vor oder auf dem Trog ließ sich nicht mehr gießen oder ausreißen, ein Freund dort nicht antippen.
- Neu (`10-alpaca.js`): Umriss `#3b2a22` wie die Kiste, Licht von oben links, zwei Bretter mit Fuge, kleine Füße, fünf Heu-Büschel über dem hinteren Rand (Strohfarben aus Garden 72), im Dezember Schnee auf den Enden des vorderen Rands. Größe, Stelle und Bedienung unverändert. Ein Versuch mit abgerundeten Heu-Spitzen wirkte krümelig (dunkle Ecken-Pixel): verworfen.
- Wer vorne steht, bekommt den Tipp (`alpBowlBehind` in `08-garden.js`, wie `alpBehindTap`): Freund, Pflanze oder Mochi tiefer im Bild als der Trog. Neue Pflanzen kommen nie auf den Trog (`flFree`). Alte Pflanzen an der Stelle bleiben, wo sie sind (keine Datenänderung).
- Neue Journey "alpaca trough" (D/P; Heu da, nicht auf den Trog säen, Pflanze davor wird gegossen, Trog daneben füttert, Mochi frisst auf); `shots.py`-Ansicht `garden-trough`. --quick ALL PASS. Voller Lauf danach 144 von 145: nur "D cafe" (Zeile an Ida) zweimal rot unter Last, allein grün, heute nicht angefasst. Live seit 13:30, Pages grün.
- "sign in" war heute früh dreimal hintereinander rot (Tippen landete nicht in den Code-Kästchen, auf dem Handy kein Fokus), danach sechsmal grün, auch auf älteren Builds. Ursache nicht gefunden; der Check zeigt jetzt Fokus und Kästchen im Fehlertext.
- Signale: seit 20 Dez keine neuen Spieler. Orte 23 Dez: Garten 6, Café 1, Besuch 1, Wald 1; 24 Dez bis 13:15: Garten 1. Zwei Wochen Orte (11.-24. Dez): Garten 79, Café 41, Wald 28, Arcade 22, Cottage 11, Besuch 8, Insel 3, je 1 Gedankenexperiment, Fotobox, Schreibtisch, Küche, Baumhaus 0. Keine Stimmen, keine Ideen. Sentry: keine Fehler (7 Tage).
- Annahme: Umriss und Heu sind Politur im Stil des Spiels, kein neuer Look; Vorher/Nachher für Sisi in "Heute".

## 23 Dec 2026, Futtertrog fuer Mochi
- Sisi verstand das Ziehen aus der Kiste nicht (Kiste zu weit unten). Jetzt (Sisi "jo"): Holztrog rechts vom Brunnen (`ALP_BOWL` 176,272); antippen, das guenstigste Gemuese aus der Kiste springt hinein, Mochi laeuft hin und frisst in drei Bissen. Leere Kiste: Trog wackelt. Ziehen aus der Kiste entfernt.

## 23 Dec 2026, Lama im Garten fuettern
- Sisi "ja" zum Entwurf: auf die Kiste druecken und ziehen holt das guenstigste Gemuese heraus; auf der Wiese losgelassen liegt es im Gras, Mochi trabt hin (30 px/s, durchs Heckentor), frisst in drei Bissen (+2 Food, Herzen) und geht zurueck. Auf der Kiste losgelassen: zurueck. Kurzer Tipp auf die Kiste oeffnet sie wie bisher, Halten verschiebt sie wie bisher.

## 23 Dec 2026, Lama nur noch zum Reiten
- Sisi: "Lama Funktion wieder so wie damals, man kann nur auf ihm reiten", "ich mag diese additional card nicht". Langes Druecken auf das Lama oeffnet keine Pflege-Leiste (`#companionTools`) mehr; Antippen reitet wie bisher. Code der Leiste bleibt, unbenutzt. Fuettern: Sisi will es "anders als jetzt", offen.

## 23 Dec 2026, 13:13: Erste Runde, der Säe-Tipp verdeckt nichts mehr (tägliche Session)
- Beim Spielen als neue Spielerin (Handy 390x844, Safari 390x664, Computer): der erste Tipp "Sow a radish here. The first seeds are free." zeigte auf das Beet oben links und lag damit genau über der Kiste und dem Beerenbusch über dem Beet (am Computer über der Kiste). Jetzt zeigt er auf das mittlere Beet der unteren Reihe (`frSowPlot` in `12-first.js`, sonst wie vorher irgendein freies): der Tipp liegt über der leeren oberen Reihe, Kiste, Busch und Weg sind zu sehen. Säen geht auf jedem freien Beet wie bisher.
- Journey "first round" prüft neu, dass Kiste und Busch nicht unter dem Tipp liegen (auf dem alten Stand auf beiden Geräten rot, jetzt grün). --quick ALL PASS, voller Lauf danach ALL PASS (143 Journeys). Live, Pages grün.
- Signale: seit 20 Dez gar keine Zahlen (21., 22., 23. Dez bis 13:30: keine neuen Spieler, keine Orte, also niemand im Spiel). Keine Stimmen, keine Ideen. Sentry: keine Fehler (7 Tage).
- Geschmacks-Check Farm (Dezember): ruhig, Weg und Beet klar; offen bleiben Sisis Punkte (Äpfel im Schnee, 2x2-Punkte auf dem Rasen, einzelne Pflöcke des nächsten Beets).
- Annahme: welches Beet der Tipp zeigt, ist Bedienung, nicht Sisis Farm-Look; deshalb ohne Rückfrage.

## 22 Dec 2026, 13:13: Beeren für die Nachbarn (tägliche Session)
- Board-Punkt von Sisi ("Forest phase 2: berries as a gift for a resident", entschieden): im Wald Pia, Otto oder Leon mit Beeren im Beutel antippen: man geht hin und gibt eine Handvoll (bis 3), einmal am Tag pro Person. Jeder bedankt sich auf seine Art ("Berries for Marta! You're the best!", "Hm. Berries. Thanks. Don't tell the fish.", "Berries for the band! You get a song!"), drei Beeren fliegen rüber. Sie merken es sich wie ein Café-Geschenk (am nächsten Tag "Thanks again for the berries"). Pia sammelt für Marta: der erste Tipp auf Marta im Café danach: "Pia brought me your berries, Ola! They're in my tart." Wer Beeren trägt, wird ab und zu gefragt ("Berries in your bag? Marta needs more!"). Zweiter Tipp am selben Tag = nur Plaudern.
- Keine neuen Daten auf dem Server: Beutel minus Beeren, Erinnerung auf dem Gerät (wie die Café-Geschenke) plus das übliche npc-Ereignis 'gift'. Läuft auch in der CrazyGames-Version (ohne Ereignis).
- Bug mitbehoben: ein Tipp auf Pia beim Pflücken pflückte den Busch hinter ihr (der Busch kam zuerst). Jetzt kommen Bewohner im Wald vor Busch und Liane (nach den Elfen).
- Annahme: keine Münzen als Gegenleistung (sonst wäre es ein Laden); der Lohn ist der Moment und die Erinnerung. Als Frage an Sisi.
- Signale: 21 Dez gar keine Zahlen (keine neuen Spieler, auch keine Orte, also niemand im Spiel, auch kein Test-Spielen); 22 Dez bis 13:15 nichts. 20 Dez: ein neuer Handyspieler (open, name, move, plant, coin), Orte Garten 12. Keine Stimmen, keine Ideen. Sentry: keine Fehler (7 Tage).
- Tests: voller Lauf auf main vor der Änderung ALL PASS (seesaw two und garden level erst im zweiten Versuch). Neue Journey "berry gift" (D/P), `shots.py`-Ansicht `forest-berry`. --quick ALL PASS, danach voller Lauf ALL PASS (143 Journeys). Live seit 13:36, Pages grün.

## 21 Dec 2026, 13:13: Jagdbeute geht ans Feuer der Neandertaler (tägliche Session)
- Lücke im Kreislauf: seit "Grill nur Fisch" (15 Dez) hatte das Fleisch aus der Jagd keinen Nutzen mehr (LOG 15 Dez: "Offen").
- Neu (`10-cave.js`): mit Wildschweinschinken oder Hasenkeule im Beutel Arn, Bela oder Kiko antippen: man läuft hin, sie nehmen ein Stück ans Feuer und zahlen, was der Grill früher zahlte (12 / 8 Münzen, `WD_MEAT`). 90 s dreht sich ein Spieß über ihrem Feuer (Gabelstöcke, Stange, Fleisch mit rollender Naht; nur auf diesem Gerät). Wer Fleisch trägt, hört ab und zu "Meat? Fire good!". Schlafend nehmen sie nichts. Keine neuen Daten: Beutel minus eins, Geldbeutel plus. Münzen wie bei den Elfen ohne "+12"-Pop (der lag über ihrer Sprechblase).
- Annahme: Fleisch am Steinzeitfeuer passt (anders als Schinken am Gartengrill); als Frage an Sisi.
- Signale: heute kein neuer Spieler; 20 Dez Orte: Garten 12, sonst je 1. Keine Stimmen. Sentry: keine Fehler.
- Erste Runde im Dezember auf Handy und Computer gespielt: läuft durch. Gefunden: Tipp verdeckt auf dem Handy das Beetschild (Backlog).
- Tests: Journey "cave" erweitert (hingehen, 12 Münzen, Spieß, Keule bleibt, schlafend nichts). --quick ALL PASS. Voller Lauf 140 von 141: nur "D garden level" ("it says which seed is new") zweimal rot unter Last, allein grün (schon früher wacklig); Wartezeit für die Zeile 3 s -> 6 s.

## 20 Dec 2026, 13:13: Pflanzen und Freunde neben dem Alpaka wieder antippbar (tägliche Session)
- **Bug (seit heute 10:04 live):** Seit "direktes Reiten ohne Tierkarte" prüft `gardenDown` das Alpaka als Erstes. Es grast mitten in der Pflanzenwiese (Zuhause 176,244, `FL_ZONE` 30-210 x 184-336): ein Tipp auf eine gesäte Pflanze oder einen Freund neben ihm setzte einen aufs Alpaka (Besucher: streicheln), statt zu gießen, auszureißen oder die Freundeskarte zu öffnen. Der Kern-Test "visitor read-only" war deshalb rot (auch auf main).
- Fix: wer vorne steht, bekommt den Tipp. `alpBehindTap` (08-garden.js): steht ein Freund oder eine Pflanze tiefer im Bild als die Hufe des Alpakas, geht der Tipp an sie; sonst reitet man wie von Sisi gewollt. Gilt an beiden Türen (`gardenDown` und das Halten in `beginTravelTouch`). Sisis Reiten und Halten bleiben unverändert.
- Test: "visitor read-only" stellt das Alpaka direkt hinter den Setzling (`__alpAt`, neuer Test-Hook) und tippt den Setzling. `shots.py` und `probe.py` wählen jetzt "Girl" (sonst zeigte jedes Bild nur die Avatar-Karte).
- Signale: **erster neuer Spieler seit 20 Tagen** (heute, Handy): open, name, move, plant, coin; nicht weiter bis water/cottage/map. Keine Stimmen. Orte 20 Dez bis Mittag: Garten 9, Besuch 1, Küche 1, Home 1, Schreibtisch 1. Sentry: keine Fehler (7 Tage).
- Kein sichtbarer Unterschied (nur wer den Tipp bekommt), daher kein Vorher/Nachher-Bild.
- Voller Lauf 139 von 141: nur "alpaca card" rot (Karte gibt es seit Sisis Reiten nicht mehr). Ersetzt durch Journey "alpaca ride" (Tipp reitet, nochmal Tipp steigt ab, Halten zeigt die Pflege-Sticker). Nach Rebase auf Sisis 13:31-Commit: --quick ALL PASS. CLAUDE.md: Alpaka-Regel neu (alte Pflegekarte in HISTORY.md).

## 20 Dec 2026: Gemüse hat feste Verkaufspreise
- André: "Meine Kürbisse verkaufen immer noch nur für 28" (Samen 30). Grund: jeder weitere Verkauf einer Sorte am selben Tag brachte 12 % weniger, bis 60 %; ab dem 5. Kürbis also unter Samenpreis. Sisi wählte "gar nicht mehr fallen" ("Man sollte Geld verdienen bei Verkauf"): Danach "Feste Preise pls": `vgPrice` gibt nur noch `sell` aus `VEG` zurück (Kürbis immer 42, Samen 30), kein Tagespreis mehr. Journeys "veg", "crate" grün.

## 20 Dec 2026: Am Anfang Girl oder Boy wählen (live)
- Sisi: "Geh sicher, dass man zwischen männlichen und weiblichen Charakter am Anfang auswählen muss" (ein Freund fragte, wie man ein Typ wird). Im ersten Reiter "Appearance" stehen jetzt zwei Sticker "Girl" und "Boy" (die eigene Figur im Ganzen). Ein neuer Avatar kommt erst nach einer Wahl in den Garten: sonst wackeln die Sticker kurz. Boy setzt kurze Haare und Hose (kein Crop-Top, keine Haarspange), Girl lange Haare und Rock, falls vorher kurz/Hose. Alles bleibt danach frei änderbar; im Kleiderschrank kann man umwählen. "Surprise me" bleibt bei der Wahl. Gespeichert als `look.g` ('f'/'m', '' = noch nicht gewählt).
- Bestehende Spieler werden nicht gefragt. Tests wählen über `c.body()`. --quick: nur "visitor read-only" rot, auf main genauso rot (nicht von hier).
- ChatGPTs Änderungen auf main bleiben (nur Kleiderschrank/Avatar angefasst).

## 19 Dec 2026, 20:30: Chinese Courtyard klingt chinesischer
- Sisi: "noch chinesischere Hintergrundmusik" im Motto-Garten Chinese Courtyard. Neu in `09-sound.js` (`playCourtyard`):
  nur G-Pentatonik (G A B D E), keine westlichen Akkorde, sondern ein Bordun aus Grundton und Quinte; Guzheng (Zupfen,
  Tremolo auf langen Tönen, Glissando über die Saiten alle vier Takte), Dizi-Flöte mit Gleittönen und Atem/Membran-Summen,
  Holzfisch (Muyu), Klangschale, weiche Tanggu. Acht eigene Takte (`CY_TUNE`), beim zweiten Durchgang spielt die Guzheng die
  Melodie. Gerade (kein Swing), 66 BPM, weniger Plattenknistern, Tiefpass etwas offener.
- Offline gerendert und geprüft (Pegel wie Café, keine Fehler). Journey "music" und --quick grün.

## 19 Dec 2026, 19:25: "+ Add" ohne To-do und Paths
- Sisi: "das to do & das paths in dem 2. icon bitte entfernen". To-dos fügt man über die Wäscheleine hinzu, Wege
  bearbeitet man, indem man einen Weg im Garten hält. Journey "paths" startet jetzt per Halten. --quick grün.
- Offen bei Sisi: wofür der 2. Knopf logisch steht (Vorschlag: "Design" = Style, Move, Stored; Säen direkt im Garten).

## 19 Dec 2026, 19:15: Gleiche Ecken auf Handy und Computer, Laden-Sticker
- Sisi ("yes" auf den UX-Vorschlag): Online, Münzen und ein neuer Laden-Sticker (Marktstand, `bShop` in `HUD_ART`,
  öffnet den Katalog) sitzen jetzt überall unten links nach der Sprechblase; der Stern bleibt oben links, die Karte
  unten rechts. Bis 1100 px Breite ist der Chat nur die Sprechblase bis zum Antippen (sonst läuft die Leiste in die Reihe).
- Geprüft ohne Überlappung bei 320, 390, 600, 768, 900, 1024, 1460 (mit Home, Reif-Chip, 5-stelligen Münzen). --quick grün.

## 19 Dec 2026, 17:50: Blaues Banner auf der Login-Seite größer
- Sisi: "the font in blue is too small". Ursache: `countFit()` maß die Zeilenbox statt des Texts, nichts passte je, die
  Schrift landete immer bei 9px. Jetzt misst es den Text (Range) und startet bei 14px: iPhone 13px, 320px breit 11px,
  nichts abgeschnitten. Journey "sign in" grün.

## 19 Dec 2026: iOS-App bei Apple eingereicht
- Auf Sisis Mac (Remote Control): Xcode, Archiv 1.0 (1), Bundle-ID registriert, Upload, Store-Eintrag per App-Store-Connect-API
  (Texte und Screenshots in `app/store/`, Screenshots aus `tools/appstore_shots.py`, Alter 4+, kostenlos, ohne China).
  App-Datenschutz, Kontakt, DSA und Formulare hat Sisi selbst ausgefüllt. Status: wartet auf Prüfung. agents neu deployt (Delete account).

## 19 Dec 2026, 13:13: Die Karte im Dezember (tägliche Session)
- **Live stand still seit 08:10:** GitHub Pages brach bei jedem Push ab (Upload: der iOS-Link `app/ios/App/CapApp-SPM/symlinks/capacitor-ios` zeigt ins fehlende `node_modules`). Damit waren weder die iOS-Änderungen (Delete account, Datenschutz-Seite) noch die heutigen live. Link aus dem Repo genommen (gitignore), `npm install` in `app/` legt ihn per `postinstall` wieder an; APPSTORE.md ergänzt.
- Weltkarte (Map-Knopf) im Dezember: Schnee weiter die Berge hinunter, Schnee auf den Tannenstufen und Baumkronen im Wald, auf den Büschen an der Küste und dem Baum im Garten, auf dem Dach der Hütte und dem Schornstein, auf dem Flachdach des Cafés (unregelmäßige Haufen), auf dem Arcade-Dach links und rechts vom Schild, auf den Dachstufen des Burger-Kiosks und seinen zwei Bäumen. Keine Blüten in den Wiesen, den Gartenbeeten (dort Schnee obendrauf), dem Teich und den Café-Blumenkästen (nur Grün); nachts im Dezember keine Glühwürmchen. Rasen bleibt grün wie im Garten, Wasser offen (wie im Spiel bei unbekanntem Wetter). Rest des Jahres pixelgleich (Desktop-Shot vorher/nachher identisch; die Zufallsfolge läuft weiter).
- Bug mitbehoben: die zwei gelben Lampen der Arcade standen seit dem Umzug der Arcade (7 Dez) noch an der alten Stelle, als einzelne gelbe Pixel im Wald und am Garten. Jetzt auf den Laternenpfählen.
- Zweiter Bug (voller Lauf, auch auf main rot): ein Tipp auf die kleine Kiko ging an Arn, der hinter ihr steht (`caveFigAt` nahm den ersten in der Liste). Jetzt gewinnt, wer vorne steht. "cave" wieder grün.
- Journey "map winter" (D/P): liest das Kartenbild direkt (Berg, Café-Dach, Tannen, Blumenkasten), Sommer und Dezember. `shots.py` hat die Ansicht `worldmap-night`. --quick ALL PASS; voller Lauf vorher 139 von 141 (nur "D/P cave", jetzt behoben; seesaw two und garden level erst im zweiten Versuch, bekannt).
- Signale: keine neuen Spieler-Schritte (19 Tage), keine Stimmen; Orte 18 Dez: Garten 7, Café 2, Arcade 2; 19 Dez bis Mittag: Garten 4, Café 1, Besuch 1 (nur Handy). Sentry: keine Fehler (7 Tage).
- Annahme: Karte = Nebenansicht, keine Ortsänderung; Sisi arbeitet heute an den Motto-Gärten und der Farm, deshalb nichts davon angefasst.

## 19 Dec 2026: Wäscheleine wegräumen und zurückstellen (live)
- Sisi: "Wanna be able to put back clothing line in my game". Die Wäscheleine (beide Leinen + Korb) kann jetzt beim Ziehen in die Store-Box; dann ist sie weg (`off.line` im Coins-Row, öffentlich, Besucher sehen dasselbe), die To-dos bleiben gespeichert. Unter "+ Add" -> Stored (und in der Move-Leiste) steht sie mit eigenem Sticker (`lineSticker`, Pfosten, Leine, Shirt, Socke); ein Tipp stellt sie an ihren üblichen Platz zurück (`bg.line` gelöscht).
- Journey "fixed drag" prüft Wegräumen und Zurückstellen. --quick ALL PASS.
- Annahme: "put back" = wegräumen und zurückholen können; zurück immer an den Standardplatz (falls sie verrutscht war).

## 18 Dec 2026, 13:13: Café Puck im Dezember (live, tägliche Session)
- Terrasse im Schnee ohne Sommerblüten: der große Blumenkasten auf der Mauer trägt jetzt immergrüne Polster unterschiedlicher Breite mit Schnee obendrauf und vier rote Hagebutten, der kleine Kasten rechts nur Grün mit Schnee; die zwei Rosenbüsche im Gärtchen haben Hagebutten statt Rosen und eine Schneekappe; auf dem Sonnenschirm liegt Schnee in der Mitte; das Fenster hinter der Theke zeigt verschneite Wiese und Hecke (Fensterschnee `#cfd6da`, nachts grau). Rest des Jahres unverändert.
- Verworfen beim Look-Check: zugeklappter Schirm (verdeckte das Gesicht dessen, der am Tisch steht), Zweige im 4-px-Takt (las sich als Zickzack-Kamm).
- Journey "cafe winter" (D/P, Hook `__cafeBox`): Gelb/Rosa im Kasten im Sommer da, im Dezember weg, Schnee da. --quick ALL PASS; voller Lauf 138 von 139 (nur "D seesaw two", bekannt wackelig unter Last, alleine grün).
- Signale: keine neuen Spieler-Schritte (18 Tage), keine Stimmen; Orte 17 Dez: Garten 2, Café 1, Arcade 1; 18 Dez bis Mittag: Garten 4, Café 2, Arcade 2 (nur Handy). Sentry: keine Fehler (7 Tage).
- Annahme: dieselbe Regel wie gestern ("no flowers in the snow"), Café-Layout und Farben nicht angefasst; Vorher/Nachher für Sisi in "Heute".

## 18 Dec 2026, house card pixel fixes (thread "Fix pixel errors in house cards")
- Sisi sent a phone shot of "Your house": "Pixel Fehler bitte überarbeiten".
- Tree house: the winter snow lay as flat blobs over and beside the crown; now caps follow each crown's curve inside its dark edge, plus snow on the gable.
- Cottage: icicles were white on cream (looked loose), now blue-grey; the orange roof highlights hide under snow.
- Card: no 55% fade for things you can't afford (alpha against the palette rule); the coin number goes red instead, like the wood. The bench picture lost its floating doormat.

## 18 Dec 2026: Vibrieren beim Wischen über Plots (live)
- Sisi: "Beim Wischen über die einzelnen Plots bitte so ein Vibrieren". `vgSelAdd` ruft jetzt `buzzLive('tap')` (12-juice.js): sofort, auch mit dem Finger noch auf dem Glas, wo das Gerät es kann (Android `navigator.vibrate`, später die iOS-App mit Taptic Engine); sonst wie bisher beim Loslassen.
- iPhone Safari kann das nicht: Apple hat mit iOS 26.5 das programmierte Ticken über den versteckten Schalter abgestellt (ios-haptics README); es tickt nur noch bei einem echten Tipp direkt auf einen Schalter. Damit sind vermutlich alle Web-Vibrationen auf aktuellen iPhones stumm. Lösung dort: die App (PR #7).
- Journey "veg swipe" prüft drei Buzzes während des Wischens.

## 17 Dec 2026: Motto-Garten, erster Entwurf Cottagecore (Branch, nicht live)
- Sisi: Personalisierung "komplett", Motto-Gärten (Sci-Fi, Cottagecore, Bausteine, Zauberschule, Y2K); "ja" zu einem ersten Motto als Entwurf.
- `10-style.js`: Stile sind Daten (`GSTYLES`), die Teile setzen (Himmel, Hügel, Hecke, Wiese, Zaun, Haus, Brunnen, Deck, Beet, Musik); Zeichencode fragt `gsty()` und fällt sonst auf Classic zurück. Gekauft wie Häuser (SHOP-Gruppe 'Style', `own`), gezeigt über `gt` in der Coins-Zeile (öffentlich, auch in `bridge.js` gespeichert). "+ Add" -> "Style" (Karte wie "Your house"). Cottagecore 1500 Coins (meine Annahme).
- Cottagecore: warmer Himmel, Salbei-Hügel, Rosenhecke (Dez: Hagebutten), Wildblumen nur in zwei Streifen, Weidenzaun mit Rosenbogen am Tor, Märchenhaus: tiefes rundes Strohdach, Sandsteinwände, runde grüne Tür, runde Fenster, schiefer Kamin links (nur statt der Hütte; Sisi: "the houses should look more different"), Ziehbrunnen im Lavendelring statt Springbrunnen (gleiche Stelle, kein Sprühwasser), Holzdeck am Pool, Weidenrand an Beeten und Farmzaun, eigene Folk-Musik. Layout unverändert.
- Sisi "der Unterschied sollte gewaltiger sein": Himmel pfirsich am Horizont, Lavendelfelder auf den hinteren Hügeln, Salbei-Wiese, drei runde Wildblumenwiesen (Dez: trockene Halme), Pool als Naturteich mit Seerosen und Schilf, Rutsche und Wippe aus Holz, Briefkasten salbeigrün, Wimpelkette am Weidenzaun.
- Sisi "kleines Pilz Häuschen, anderer Hintergrund, anderer Boden", "dann etwas Brutalistischeres", "die moods sollten deutlich unterschiedlich sein": Cottagecore jetzt mit Pilzhaus (rote Kappe, weiße Punkte), tiefem Wald statt Hügeln, Moos- und Kleeboden. Zweites Motto "Concrete" (`gsbrut`): Betonhaus aus zwei Blöcken mit Dachgarten, Betonplatten statt Rasen, Betontürme als Skyline, Gussmauer statt Hecke und Zaun, Wasserbecken mit Stele statt Brunnen, Betonränder an Beeten, graue Wege, Stahl-Rutsche und -Wippe, eigene kalte Musik (`brut`). Das Strohdachhaus ist raus.
- Journey "garden style" (D/P). --quick: nur "P sign in" rot (bekannt rot auf main).
- Gefunden: `bridge.js` `__coins.doc()` speichert `pa`, `hp`, `hb`, `bg`, `vb`, `dug`, `cut` nicht auf dem Server: Wege und verschobene Möbel bleiben nur auf dem Gerät. Nicht angefasst, an Sisi gemeldet.

- Runde: Beton-Stil ersetzt durch "Neon City" (Sisi: "eher so cyberpunk Chongqing City style"): Hochhäuser in drei Schichten am Hang, Monorail durch ein Haus, Neonschilder, lila Smog-Wolken, dunkle Straßenplatten mit Neonstreifen, Turmhaus mit Leuchtschild, Neon-Ring-Brunnen, Laternen statt Farmbäume, Teich mit Neonrand, Synthwave. Nur Garden-72-Farben.
- Runde: Neon City wieder mit Wiese (Sisi: "soll immer noch eine Wiese sein"): dunkelgrüne Nachtwiese mit kleinen Neon-Gartenlichtern statt Straßenplatten; Stadt, Turmhaus, Monorail, Laternen bleiben.
- Runde: Stile sind jetzt Templates (Sisi: "these should be TEMPLATES", gewählt: "Startpunkt, dann mischen"). Template wählen setzt alles (`gt`, `gp` leer), darunter "Mix": Haus, Sky, Ground, Fence, Water, Things, Music einzeln aus jedem eigenen Stil (`gp` im Coins-Row, z. B. "h:gsneon,w:"; `GS_PARTS`, `gsty()` mischt und merkt sich das Ergebnis). Journey "garden style" prüft das Mischen.
- Runde: neues Template "Fairy Garden" (gsfairy) nach Sisis Fotos ("Fairy Garden Vibes"): blaue Stunde mit Mond, dunkle Baumkronen mit Lichterketten, weißes Häuschen mit salbeigrüner Tür, Kranz und Lichterkette, weißer Lattenzaun mit Lichterbogen am Tor, Vogelbad aus Stein statt Brunnen, Krokus-Büschel, Gartenlaternen und Hasen im Rasen, weiße Rutsche und Wippe, Spieluhr-Musik.
- Runde: Cottagecore und Fairy Garden sind jetzt EIN Template "Fairy Cottage" (Sisi: "Cottagecore / fairy sollte 1 sein"; id bleibt gscot, das Pilzhaus ist damit raus): Fairy-Look plus Wildblumen-Wiesen. Dazu Efeu an Haus, Zaun und Vogelbad und eine Feuerstelle zum Zusammensitzen (Sisi: "ivy covered stuff..a fire pit for gathering"; das Template bringt das Lagerfeuer mit zwei Sitzbalken gratis mit, `firepit` in hereCount).
- Runde: Pilzhaus bleibt (Fairy-Template hat zwei Häuser, `houses`, Mix-Wahl über gp-Teil `v`), Frösche auf den Seerosen (`gsFrogs`). Dann Sisi: "simple, but highly visually appealing, pixel style, don't stick to 1 color code, personality, normal garden is default, fairy garden is ONE template, perfect it": heißt wieder "Fairy Garden"; hellere Wiese, Blütenbäume (rosa, weiß, lila) und erste Sterne im Hintergrund, lila Wolken; Krokusse (vier Farben), Laternen und Hasen nur an festen Stellen (Haustür, Tor, Feuerstelle, Wiesen) statt verstreut; Blaumeise hüpft am Vogelbad, Glühwürmchen (`gsLife`); etwas davon auch auf der Farm. Mix-Karte: Überschriften über den Reihen, größer.
- Art-Pass Fairy Garden (Sisi "Jo" zu Style-Sheet + Komposition): Style-Sheet `/mnt/project-files/motto/fairy-style-sheet.png` (Umriss im dunkleren Eigenton, Licht oben links, Bodenschatten, Detail-Dichte, Dreieck Haus-Feuer-Teich). Vogelbad neu nach den Regeln, Hase mit Umriss und nur noch einer, Krokusse 11 -> 6 neben den Helden, dritte Wildblumenwiese raus, Blütenkronen hinten im festen Rhythmus statt zufällig, Teichsteine mit Licht oben links.
- 18.12., Sisi "Ja" zu Schritt 3: Pilzhaus als handschattiertes Sprite (`tools/fg_heroes.py` -> `FG_MUSH`, `fgSprite`), Feuerring aus Feldsteinen nach dem Style-Sheet (`fgFireStones`, nur mit `firepit`). Sisi "Ja" (Preis 1500 bleibt, Wege/verschobene Möbel auf den Server): `bridge.js` `doc()` speichert jetzt hp/hb/bg/vb/pa/dug/cut; beim ersten Laden gewinnt der Server, die eigenen nur wo der Server keine hat. --quick: nur sign in (Codeboxen) und pool ice, beide schon auf main rot.
- 18.12.: Admin hat alle Styles (`gsAdminOwn`). Neon-Runde: Pool/Flamingo/Wippe gezeigt, Sisi "wie vorher" -> zurück; live gingen Agenten-Lama (Brille, Ohrstöpsel, schwarze Decke) und "Your house" als Kachel in der Style-Karte (Haus-Knopf im + Add weg). Fix: Hintergrund zeigte nach dem Laden noch Classic, obwohl Haus/Brunnen schon Neon waren (gsTick merkte sich den Stil, nicht den des gezeichneten Hintergrunds; jetzt `window.__gsBg`).

## 17 Dec 2026: iOS-App vorbereitet (Branch, nicht live)
- Sisi: "will App Store app daraus machen". `app/`: Capacitor-9-Hülle (Swift Package Manager), lädt garden.sisi-liu.de,
  Offline-Seite, Icon und Startbild aus dem Blumen-Icon, nur iPhone, Hochformat, Texte für Kamera/Mikro/Sprache.
- Im Spiel: in der App nur E-Mail-Code (Google/Apple aus, sonst greift Apples Regel 4.8), echte Haptik. Überall neu:
  Help -> "Delete account" (zweimal tippen; agents 'delete-me' löscht alle eigenen Zeilen und das Login). `privacy.html` neu.
- Schritte für Sisi und Review-Risiken: `docs/APPSTORE.md`. --quick ALL PASS (Journey "sign in" prüft Delete account).
- Annahme: Bundle-ID `de.sisiliu.garden`; nicht auf einem echten iPhone getestet (kein Mac in der Cloud).

## 17 Dec 2026: Burgermeister simpler (live)
- Sisi: "simpler". Chosen: no fries, shakes or cookies, and no wishes ("No onions!"). Only the six burgers, six trays (phone
  2 rows of 3, computer one row of 6). Kept: three guests, timer, combo, warm-up numbers. The extras stay drawn in the code.

## 17 Dec 2026, 13:13: Dezember ohne Sommerblüten (live, tägliche Session)
- Auf den leeren Farm-Feldern blühen im Dezember keine Blumen-Grüppchen mehr (rosa, weiß, gelb), die Seerosen im Teich tragen keine Blüten (nur Blätter), und der Pool hat im Dezember keinen rosa Schwimmring, auch bei offenem Wasser an milden Tagen. Rest des Jahres unverändert; die Zufallsfolge läuft weiter, nichts verrutscht.
- Journey "pool ice" prüft Ring und Seerosenblüten per Pixelfarbe (Sommer da, milder Dezember weg); neuer Helfer `color_share`, `__pool()` liefert `box` und `pond`. --quick ALL PASS. Voller Lauf danach: 133 von 135 grün; "D seesaw two" (bekannt wackelig unter Last) und "catalogue" (las die Münzen, bevor die 100 im HUD standen: "0 -> 40", auch auf dem Stand vor heute) zweimal rot; der Katalog-Test wartet jetzt auf die 100, alleine grün.
- Signale: keine neuen Spieler-Schritte (17 Tage), keine Stimmen; Orte 16 Dez: Garten 8, Café 6, Arcade 3 (nur Handy). Sentry: keine Fehler.
- Annahme: Blüten aus im Dezember ist dieselbe Regel wie Hecken-, Rasen- und Waldblumen ("no flowers in the snow"); Sisis Farm-Bäume (Äpfel, kein Schnee) nicht angefasst, als Frage an sie.

## 17 Dec 2026, 08:50: Briefe nur am Briefkasten des Freundes (live)
- Sisi: "nur im Briefkasten des Freundes, im eigenen Briefkasten nur Briefe öffnen". Write/Draw/Voucher-Kacheln, Reply und "Write a letter" im Freundebuch raus. "Yes!" auf Gutscheinen bleibt.

## 17 Dec 2026, 08:45: Wäscheleine verschiebbar (live, Sisi: "jo")
- Sisi: "Wäsche Leine soll auch verschiebbar sein". Neuer Eintrag `line` in `BIG_FIX` (10-coins.js): halten, dann ziehen; beide Leinen und der Korb wandern zusammen, Versatz in `bg.line`. Fußabdruck deckt die zweite Leine nur, wenn sie hängt. Nicht auf Hecke/Steg-Weg. Journey "fixed drag" prüft es.

## 17 Dec 2026, 00:45: Coins auf zwei Geräten gehen nicht mehr verloren (live)
- Sisi: "Warum hat André nur 8 coins wenn er soviel verkauft hat eben". Seine Daten konnte ich nicht lesen. Im Code: Coins wurden nur beim Laden mit dem Server verglichen (Zähler `v`), jedes Speichern schrieb das ganze Wallet. Ein alter Tab oder ein zweites Gerät konnte so alte Coins über neue schreiben. Wahrscheinlicher bei André: sofort nachgesät (Wisch-Säen) plus fallende Tagespreise.
- Sisi wählte "Speichern absichern". Jetzt: Coins-Zeile hat einen Stempel `saved`, geschrieben wird über save_doc_if; war ein anderes Gerät schneller, liest das Spiel dessen Stand und addiert nur die eigene Änderung seit dem letzten Abgleich (Coins, Köder; Gekauftes von beiden). Beim Zurückkommen in den Tab wird neu abgeglichen. Nur auf dem Gerät: `sy`, `b`, `bb`, `ss`, `dt`.
- Journeys "coins two devices" (mit und ohne Datenbank-Prüfung). --quick ALL PASS.

## 17 Dec 2026, 00:45: die zwei Schilder weg (live, Sisi: "Das mit den 2 Schildern weg")
- Das Beet-Schild am Brunnen und das Haus-Schild auf der Farm sind raus (`FARM_SIGNS=[]`). Zwischen Garten und Farm geht es weiter über Laufen, Wischen und die Karte.

## 17 Dec 2026, 00:35: Bäume zurück (live, Sisi: "Bäume zurück")
- Die runden Bäume und Büsche um die Farm sind wieder da (`FARM_TREES='round'`). Der Tannenrand rechts bleibt weg, bis Sisi ihn zurückwill.

## 16 Dec 2026, 23:20: Beete: gewählte Plots sichtbar, mehrere per Wischen (live)
- Sisi (Screenshot der Samenkarte): "Wenn man ein Plot auswählt ist es unklar … besser man kann auch über mehrere Plots swipe oder man tippt auf eins. Either way klarer visuell, dass man was ausgewählt hat."
- Tippen markiert den Plot, seitlich Wischen ab einem leeren Plot markiert alle leeren Plots unter dem Finger (danach in jede Richtung; zuerst hoch/runter scrollt wie bisher, auch kein Seitenwechsel zu Café/Arcade, wenn der Wisch auf einem leeren Plot beginnt). Markierung: vier gelbe Ecken mit Tinte, atmen leicht, Tick + Haptik pro Plot.
- Samenkarte: "Plant 3 seeds", kleine Beet-Karte oben (nur die Beet-Reihen mit Auswahl, gewählte Plots gelb, bepflanzte grün), Preise für alle Plots, ein Tipp sät alle. Karte zu = Auswahl weg. Die Liste startet jetzt oben (Scroll-Snap sprang über die Karte).
- Ersetzt die Regel vom 14 Dec ("one tap, one plot"); CLAUDE.md angepasst. Neue Journey "veg swipe" (D/P). --quick: nur "garden level" (Peas-Zeile) schlug einmal fehl, flackert auch auf main ohne diese Änderung.

## 16 Dec 2026, 23:00: Burgermeister: Ticket lesen statt Hüpfer antippen (live)
- Sisi fragte, was man am Burgermeister verbessern würde, und sagte "Yes" zu Punkt 1 und 2: es gab keinen Skill (Zahlen auf den Tabletts, die nächste Zutat hüpft, Tasten 1-9 bauten jeden Burger perfekt) und alle Burger begannen mit Salat, Gurke, Patty.
- Hilfe nur zum Aufwärmen: Zahlen, Hüpfer und "Drag 2 · Patty" nur auf den ersten 3 Bestellungen (wer schon einen Rekord hat: nur auf der ersten), dann "On your own!". Danach Hinweiszeile nur für Wünsche oder "−1s"; Ziehen nimmt jede Zutat, über die man fährt (nochmal = gleiche Zutat doppelt), und stoppt beim ersten Fehler. Tasten 1-9 wählen Tabletts, nicht Rezeptschritte. Combo-Fenster ohne Hilfe +450 ms.
- Sechs Burger mit eigener Reihenfolge (Hamburger, Cheeseburger, Meisterburger, Double Cheese, Bacon Melt, Green Burger), 16 Menüs; Wünsche nach der Aufwärmphase (45 %): No pickles!, No onions!, Extra cheese!, Extra bacon!, Double patty!
- Rekord neu gezählt (`sprint-best2`), weil das Spiel schwerer ist; der alte bleibt gespeichert. Tabletts: "Cheesy", "Loaded", "Berry" (vorher am Computer abgeschnitten).
- Neue Journey "burgermeister" (D/P), in `TOUCHES`. --quick ALL PASS.
- Annahme: Sisis "Yes" hebt NO NEW PLACES für diese Änderung am Nebenort auf. Offen (aus meiner Liste, nicht gebaut): Gäste gehen nicht weg, keine Münzen für den Garten, der Name einer echten Kette.

## 16 Dec 2026, 22:40: Dates zwischen Freunden (live)
- Sisi: "Add a dating component", gewählt: Dates zwischen Freunden (keine Fremden, kein Matching, nicht auf CrazyGames). Sticker "Date" beim Antippen eines Freundes, "♥ Ask on a date" im Freundebuch (online). Einladung über die Lobby (`g:<garten>:date`), Karte "X asks you on a date at Café Puck." Yes!/Not now. Beide setzen sich an den Kerzentisch (Plätze 7/8), Herzen steigen; nach 60 s Herzregen, Ida sagt etwas Nettes, +3 Herzpunkte einmal am Tag pro Freund (`dt` im hearts-Row). Code in `10-hearts.js`, Journey "date". Sisi: "Live".

## 16 Dec 2026, 13:13: Serve-Schild nicht mehr unter den Knöpfen (live, tägliche Session)
- Am hohen Handy (390 x 844) lag das "Serve"-Schild über der Kaffeemaschine halb unter den Knöpfen Friends/Add, sobald man zu den unteren Tischen oder zur Terrasse ging (Kamera am unteren Rand). Jetzt bleibt es weg, solange ein Knopf seinen Platz verdeckt (`srvPinHid` in 10-serve.js, Knopf-Rechtecke zweimal pro Sekunde gelesen), und ist an der Theke wieder da. Computer unverändert. Kamera und Café-Konstanten nicht angefasst.
- Journey "serve" prüft beides. `--quick` ALL PASS, danach voller Lauf ALL PASS (127 Journeys; seesaw two, garden level, swipe glide erst im zweiten Versuch, unter Last).
- Neues Werkzeug `test/probe.py`: JS im Spiel auf Handy hoch/kurz und Computer ausführen und Werte ausgeben (statt Screenshots raten).
- Signale: keine neuen Spieler-Schritte (16 Tage), keine Stimmen; Orte 15 Dez: Garten 4, Arcade 3, Café 3. Sentry: keine Fehler.
- Annahme: ein Schild, das nicht sauber zu zeigen ist, bleibt lieber weg, statt die Maschine zu verdecken.

## 16 Dec 2026, 12:10: Briefe mit Füller, Malen mit Buntstiften
- Sisi: "beim Briefe schreiben auf Lamy", "beim Malen auf Faber-Castell", "das Malen bitte nicht im Pixel-Stil".
- Briefe: Schreibschrift (Homemade Apple, `fonts/`) in königsblauer Tinte auf liniertem Papier, auch beim Lesen; Write-Kachel mit Füller.
- Malen: Buntstift-Blatt statt 24x24-Pixel: 12 Stifte + Radierer + Undo, körnige Striche, gespeichert als Striche (`d`); alte Pixelbilder bleiben lesbar. Draw-Kachel: Stifte in grüner Dose.
- Annahme: keine Markennamen oder Logos im Spiel, nur der Look. Tests: friend letter, --quick ALL PASS.

## 16 Dec 2026, 10:25: Arcade: Honey Maze (live)
- Sisi wollte das Gucci-Bee-Spiel; stattdessen ein eigenes Bienen-Labyrinth (`10-hive.js`, key 'hive'): Pollen sammeln, Blumen = Nektar (Wespen benommen, zurück ins Nest), 3 Herzen, nächster Garten. Wischen/Tippen/Pfeile. Eigener Honig-Automat unten rechts neben der Fotobox. Sisi: "Ja, live". Journey "honey maze".

## 16 Dec 2026 10:05, café cleaner (cream and mint)
- Sisi rejected the finer-pixel redraw ("ändert wieder den Stil"); cf5 code stays, off (`cfFine()`).
- Built and live: calmer café in the same pixel style, colours from `CF_THEMES.A`: plain walls and mint band, quieter floor, simpler rug, light menu board, side-wall windows gone, plain counter front. She picked A over strawberry milk and sage.
- Tests: cafe top, serve ALL PASS; cafe: only the 2 known Ida-chat checks fail (also on main).

## 15 Dec 2026, 18:20: Arcade: buntes Neon-PLAY auf Titelhöhe (live)
- Sisi: Titel oben auf derselben Höhe; "nicht 2x Play, das bunte Play behalten an richtiger Stelle". Das Neon-PLAY hängt jetzt auf der Höhe von "Sisi's Garden" an der Wand über der Halle (`arPlayY`), am Computer oben an der Wand wie vorher. Kein Lüftungsgitter dahinter.

## 15 Dec 2026 18:15, café round edges and pictures
- Built: round pink/mint frames with cup and cake beside the name (Sisi picked A of round/arch/none); rounded wainscot panels, chalkboard, counter panels and Serve boxes (`cfRR`); "Café Puck" at the same height as the garden title, scrolls with the room.

## 15 Dec 2026, evening: catalogue and crate (thread furniture catalogue)
- Built: stickers without rim (catalogue, crate, seed catalogue), white coin chip; Outfit is its own third catalogue (lilac); a tap in the crate sells one, "Sell everything" stays.
- Decisions: Sisi chose "ganz ohne Rand"; "Outfit bitte separater Katalog"; "nicht automatisch alles von einer Sorte verkaufen".

## 15 Dec 2026, 18:15: Lichtpunkte auf der Farm weg (live, Sisi: "Die Lichter Punkte da raus")
- Die drei runden Lichtkugeln nachts auf der Farm waren der Schein der entfernten Laternen, gezeichnet in `07-world.js`; jetzt raus.

## 15 Dec 2026, 18:10: nach links wischen ins Café (live)
- Sisi: "vom Garten andere Richtung -> Café". Finger nach links im Garten -> Café, im Café nach rechts -> Garten (`sideSwipe` in 10-travel.js). Journey "swipe glide" prüft alle vier Richtungen.

## 15 Dec 2026, 18:05: Café ohne Regal (live)
- Sisi: langes Regal unter dem Namen "echt nicht schön"; aus drei Varianten (kein Regal, kleines Brett, Wimpelkette) wählte sie: kein Regal.
- Die 2 Ida-Chat-Checks in "cafe" schlagen auch auf main ohne diese Änderung fehl.

## 15 Dec 2026, Lama-Icons nach Referenz, Schlafmaske, ruhige z
- Sisi mochte die Icons nicht und schickte eine Pixel-Karotte als Referenz: die vier Pflege-Icons sind jetzt 26x26 (`ALP_ICA`, `alpIcon`), farbige Umrisse, drei Toene, kein Tinten-Rand, 2 px pro Pixel. Generator /tmp, Karten im Code.
- Mochi traegt im Schlaf eine pinke Schlafmaske (in `ALP_LIE`, Garten und Screen), Wangen-Rosa dafuer weg.
- z z z ruhiger: langsamerer Zyklus (4.5 s), steigen 1 Pixel pro Schritt.

## 15 Dec 2026, 17:25: Wischen mit Schwung, nach rechts in die Arcade (live)
- Sisi: "hoch und runter wischen im garten und im cafe sollte smoother sein". Garten: kein 8-px-Ruck am Anfang, nach dem Loslassen gleitet die Ansicht mit Schwung aus (`scrollFling`, 10-travel.js), Antippen stoppt sie nur. Café: Wischen scrollt jetzt (`cfBrowse`), Tippen läuft beim Loslassen.
- Sisi: "wenn ich nach rechts swipe will ich im arcade landen". Finger nach rechts im Garten -> Arcade, nach links in der Arcade -> Garten (schnell, >=70 px, seitlich; das alte Bild gleitet weg, `swipeSlide`). Annahme: "rechts" = Fingerrichtung.
- Halten und Ziehen unverändert. Journey "swipe glide". Die zwei Ida-Chat-Prüfungen in "D cafe" sind auch auf main rot.

## 15 Dec 2026, 16:25: Bild malen und Gutschein fürs echte Leben (live)
- Sisi: "Brief schreiben oder Bild malen oder Erlebnis schenken", "real life Erlebnis". Im Briefkasten "Draw" (24x24, 12 Gartenfarben) und "Voucher" (Coffee, Walk, Picnic, Movie, Cook, Ice cream + Notiz); "Yes!" schickt eine Zusage zurück. Alles in `ltr-<host>`, 3 am Tag pro Freund zusammen. Kein Café-Gutschein im Spiel gebaut (Sisi meinte echtes Leben).

## 15 Dec 2026, Lama-Sticker simpler
- Sisi: "die 4 Symbole bitte simpler", Brush "neutraler, nicht so pink", Karotte "mehr Sticker-Stil", Mond simpler. Jetzt flach mit wenig Schattierung: Karotte, rosa Ball mit Band, Mond ohne Stern, Holzbuerste mit cremefarbenem Polster.

## 15 Dec 2026, Lama-Sticker neu gepixelt
- Sisi: Karotte "vergammelt", Play-Herz ohne Sinn, Brush wie eine Wolke. Die vier Aktionssticker sind jetzt Hand-Pixelkarten (`ALP_HUDA`/`ALP_HUDC`): frische Karotte, rosa Ball fuer Play, gelber Mond mit Stern, Paddelbuerste mit Borsten und Holzgriff. Pet bleibt ein Herz.

## 15 Dec 2026 ~16:10, Grill nur Fisch; Bürste neu
- Sisi: Boar ham im Grill "macht kein Sinn", gewählt: "Grill nur Fisch". `openGrill` zeigt kein Fleisch mehr (`grillMeat` bleibt ungenutzt), Fleisch bleibt im Waldbeutel; Hinweis jetzt "Catch a fish first". Journey "forest" prüft: kein Fleisch am Grill.
- Sisi: "Die Bürste sieht nicht aus nach Bürste". Brush-Sticker jetzt von der Seite: Holzrücken mit rosa Streifen, Stiel, weiße Borsten (auch die Bürste, mit der man reibt).
- Offen: das Fleisch hat gerade keinen Nutzen mehr (Jagd bringt nur noch Beutel-Zähler).

## 15 Dec 2026 ~16:00, Mochi's four action stickers redrawn (alpaca thread)
- Sisi: "Vier Sticker unten sind etwas hässlich". Feed/Play/Nap/Brush are now 16 x 16 pixel maps (`alpMapArt`, `ALP_HUD`) with light top left and a shaded side: a diagonal carrot with three leaf fronds, a pink/white/mint beach ball, a sleeping crescent moon (closed eye, pink cheek) with a star, a pink paddle brush (also the brush you rub with). Same size and labels.

## 15 Dec 2026 ~15:30, Mochi's sleep pose after Sisi's reference (alpaca thread)
- Sisi rejected the bowed neck ("Schlafpose hässlich", "klapprig, nicht natürlich") and sent a reference. Lying down is now its own pixel map (`ALP_LIE`, `drawAlpacaLying` in 10-play.js), used in the garden and on the screen: a round loaf, the head resting in front on the ground, ears up with pink, a closed lid with one lash, a pink cheek. It is mirrored when facing right. On the screen it lies on the bed.

## 15 Dec 2026, 14:55: Briefe an Freunde (live)
- Sisi: "Freunden Briefe schreiben, kommen in deren Briefkasten an". `10-letter.js`, Zeile `ltr-<host>` (letzte 5, 200 Zeichen, 3/Tag/Freund). Schreiben: "Write" im Briefkasten, "Letter" am Briefkasten des Freundes, Freundebuch, Reply. Report im Brief. Herz +2.
- Sisi als Nächstes: ein Bild malen oder ein Erlebnis schenken, beides soll im Briefkasten landen.

## 15 Dec 2026, 14:55: kleine Laternen weg (live, Sisi: "die kleinen mini Laternen bitte weg")
- Auf der Farm keine Laternen mehr an den Wegen und keine kleine Lampe am letzten Beet (`farmGarden`, `drawVegSoil`).

## 15 Dec 2026 ~14:50, Mochi sleeps cuter (alpaca thread)
- Sisi: "wenn der schläft bitte etwas cuter" and "Strich als verschlossenes Auge hässlich". When lying down, `drawAlpaca` now bows the neck, lowers the head, folds the ears and adds a pink cheek. Closed eyes are a 4-pixel curve instead of a straight line, in the garden and on the screen; a happy eye is the same curve upside down.

## 15 Dec 2026 ~14:35, Mochi on its screen = the garden alpaca (alpaca thread)
- Sisi said "Lama sollte süßer aussehen" and "gerade ugly". She turned down a round smooth Mochi and a cute pixel version ("Neee"), then said "sollte aussehen wie Lama im Garten" and "kein Stilwechsel". The screen now draws `drawAlpaca` from 10-play.js on a 32 x 35 canvas at 8 CSS px per pixel. It lies down (tuck) while napping, eyes shut or happy become a short line, and an open mouth is an ink pixel. Food, crumbs, hearts, wish bubble and z were moved to the new head. The 65 x 71 portrait data stays unused in the file.

## 15 Dec 2026 ~14:20, Mochi's need badges fill like jars (alpaca thread)
- Sisi didn't like the bars and chose the "jar" from three variants. Then she said "muss nicht sooo pixelig sein überall, lieber bessere Bedienung". Now each badge is a smooth circle drawn at 3x, filling from the bottom in pale green, yellow or pink. Only the icon stays pixel art. Tapping a badge starts its care: Food opens the feed tray, Fun plays, Rest naps, Fluff brushes.
- Assumption: the "less pixelated" wish covers the alpaca screen's UI, not the game art. Ask before smoothing other places.

## 15 Dec 2026 ~13:55, Mochi's screen clearer (alpaca thread)
- Built: each need badge has a small bar under it that empties (pink when low, it bobs), so it reads as a level. The action stickers are now simple 16 px HUD stickers (carrot, ball, moon with z, brush). The brush rests by the back and sways until you rub, then follows the finger and tips with each stroke. Tufts fly from under the bristles, and hearts and crumbs sit at the head and mouth of the new art. Brushing a napping Mochi wakes it, and the wish bubble hides while you brush.
- The sleeping "z" has no box any more (Sisi: "sieht komisch aus"): three small z's rise one after another, white on the screen's night sky and ink in the garden (`alpZs`).

## 15 Dec 2026, 13:50: Rasen ruhiger
- Sisi: "keine komischen Striche im Rasen". Dunkle Grashalme (Hof, Wegränder, leere Beetflächen) raus, helle Büschel halb so viele und nur ein sanftes Grün (02-draw.js, 10-veg.js; rand-Aufrufe bleiben, nichts verrutscht). Live.

## 15 Dec 2026, 13:55: alles im Garten ziehbar, Pool-Eis nach Wetter (live)
- Sisi: "alles movable auch Vogelscheuche auch Wippe" und "pool ist vereist obwohl es draußen nicht vereist ist".
- `BIG_FIX` in 10-coins.js: Wippe, Pool (+Deck, jetzt in drawPool statt im Hintergrund), Rutsche, Briefkasten, Kompost, Level-Deko, Kiste, Beerenbusch, Katalogständer, Grill, Eimer: kurz halten (380 ms), dann ziehen; kein Store-Box; nicht auf Hecke oder Weg zum Steg. Offsets wie die großen Sachen in `bg`. Journey "fixed drag".
- `iceOn()` in 02-draw.js: Pool und Brunnen frieren nur im Winter UND bei echter Temperatur <= 0 °C (Open-Meteo); Wetter unbekannt = offenes Wasser.
- Fest bleiben: Springbrunnen (Mitte), Teich/Steg, Wäscheleine.

## 15 Dec 2026, 13:50: Briefkasten nur noch Freunde (live)
- Sisi: "Zu viele Briefe, sollte eher von Freunden kommen", "diese unzähligen Tierbesuche no briefe pls". Keine "N visitors came by"- und "Your week"-Briefe mehr; Tiere kommen weiter ins Album. Briefe: Willkommen + "André sent you a pumpkin" / "André watered your plants". Alte Briefe bleiben gespeichert, versteckt.
- Als Nächstes (Sisi): Freunden selbst Briefe schreiben.

## 15 Dec 2026, 13:55: Serve simpler (live)
- Sisi: "etwas simpler, weniger Muster/Farben, Pastell gut, Gläser eher Marmeladenglas, gerade". Gerade Marmeladengläser mit rosa Schraubdeckel (alle gleich), keine Etiketten/Stofftücher; keine Herzchentapete, Regal nur weiße Tassen, Theke ohne Punkte, Tassenstapel weiß, Eimer ohne Herz.

## 15 Dec 2026, 13:45: Scheune raus (live)
- Sisi: "Scheune erstmal komplett raus". `BARN_ON=false` in `03-barn.js`: keine rote Scheune und kein Wegstück dorthin auf dem Hof, kein Scheunenraum, alle Werkzeuge ohne Wirkung (Sichel, Rechen, Gießkanne, Schaufel/Grabstelle, Schere, Hacke, Schubkarre/"Sell vegetables", Kettensäge/Brennholz). Code und gekaufte Werkzeuge im Coins-Row bleiben, nichts gelöscht.
- Journey "barn tools" auskommentiert, "house more" überspringt den Werkzeug-Teil. `--quick` ALL PASS, "house more" PASS.
- Offen (an Sisi gefragt): Brennholz kam nur aus der Kettensäge. Bank, Ofen, Teetablett, Baumhaus und Villa brauchen Holz und sind ohne neue Holzquelle nicht mehr kaufbar.

## 15 Dec 2026, 13:30: zwei Kataloge, kein Text im Garten
- Garden + Home Catalogue mit Reitern, dünne Ränder, Tränke raus aus dem Laden (Sisi).
- Garten zeigt keine Textzeilen mehr (vgSay unsichtbar, Tests lesen den versteckten Tag).

## 15 Dec 2026, 13:13: erste Runde zeigt richtig zur Farm (live, tägliche Session)
- Der Tipp der ersten Runde sagte oben beim Cottage "Your farm is by the cottage" und zeigte nach unten: die Farm liegt seit 14 Dez unter dem Garten. Jetzt "Your farm is down the path. Sow a radish there: the first seeds are free." und "Your radish is ripe! It's down on your farm."
- Am Computer (1460 x 890) war beim Start auf der Farm das Scheunendach mit Wetterfahne und das Katalog-Pult oben abgeschnitten: die Kamera ruht jetzt so, dass die Wetterfahne drin ist (`FARM_TOP` in `10-travel.js`, nur wenn der Bildschirm hoch genug ist). Handy, 1280 und 1920 unverändert (gemessen mit `window.__cam()`).
- Journey "first round": prüft beides. Schnelltest ALL PASS.
- Signale: keine neuen Spieler-Schritte (15 Tage), keine Stimmen; das live `play` kennt sow/harvest/deliver noch nicht (älter als das Repo). Sentry: keine Fehler.

## 15 Dec 2026, 13:40: Mochi feiner gezeichnet (live)
- Sisi: "etwas schöner von den Designs". Mochi und Betten auf dem Bildschirm in 1,5-facher Auflösung (65 x 71, 4 statt 6 px pro Kunstpixel, `ALP_PORT`/`ALP_FACE`/`ALP_BEDS_BIG` aus `tools/alp_stickers.py`): Wolllocken, gestreifte Decke mit Quasten, größeres Auge. Plaketten mit weißem Innenrand und Glanzpunkt, voll ohne weiße Kappe; Wolken nicht mehr hinter den Plaketten, ein paar Blümchen im Gras.

## 15 Dec 2026, 13:40: Serve: Gläser, Sahne, Seufzer (live)
- Sisi: Gläser sahen aus wie Nuckelflaschen und waren schwer zu finden. Jetzt breite runde Vorratsgläser mit Karo-Stofftuch und Schnur, Etikett mit Herz; Arbeitsfläche schlicht statt Karo. Sahne als drei Tupfer statt Spitze.
- Gast geht ohne Getränk: leises Grunzen und Seufzer (`srvHuff`, live erzeugt).

## 15 Dec 2026, 13:30: Level-Stern als Sticker
- Sisi: Stern "größer, smoother", "andere Form", "passt nicht zum restlichen Design". Jetzt: ein echter HUD-Sticker (18 px, Umriss, Schatten) oben links, Zahl im Stern, jede Stufe eigene Farbe (Butter, Rosa, Mint, Creme, Himmelblau, Flieder, Orange, Pink, Rot, Gold). Live.
- Lehre: alles im HUD wie die anderen HUD-Sticker bauen.

## 15 Dec 2026, 13:10: Beete verschieben (live)
- Sisi: "Will Beete auch verschieben können". Gebaute Gemüsebeete im eigenen Garten: kurz halten (380 ms), dann ziehen; Wischen scrollt weiter, Tippen sät/erntet. Grüne/rote Vorschau wie bei den anderen Sachen, blockiert -> nächster freier Platz. Offsets im Coins-Row `vb`, `vbApply()` verschiebt VBEDS/VPLOTS jedes Frame. Der nächste Bauplatz weicht aus, wenn ein Beet darauf steht. Journey "bed drag".
- Offen: der Sandweg zum alten Beetplatz bleibt liegen.

## 15 Dec 2026, 12:25: Katalog sichtbar und liebevoller
- Der Katalog liegt auf einem kleinen Pult links am Hofweg (aufgeschlagenes Buch, Blumentopf); antippen, hinlaufen, er geht auf (Sisi: "sehr versteckt").
- Titelseite als Stoffeinband mit Blumen, Titelschild, Jahreszeit-Band, Wiese; Kapitelfarben im Inhalt und als Reiter; Innenseiten mit Naht und Zweigen (Sisi: "lieblos").
- Doppeltes Schließen-Kreuz weg (mxFit kennt `.catx`).

## 15 Dec 2026, 12:05: Betten für Mochi (live)
- Sisi: "verschiedene Betten für sein Lama haben und kaufen können". Heunest gratis, Kissenbett 80, Korbbett 150, Wolkenbett 300, Königsbett 600 (Katalog-Kapitel "Alpaca", SHOP g 'Alpaca'). Nap zeigt das Bett (hintere Schicht hinter Mochi, vorderer Rand davor) und eine Leiste mit allen Betten: eigene wählen, fremde mit Preis antippen = kaufen ("NEW BED!"). Gewähltes Bett im Lama-Zeilenfeld `b`. Bilder aus `tools/alp_stickers.py`.

## 15 Dec 2026, 12:00: Mochis eigener Bildschirm wie Pou (live)
- Sisi: "überdenke komplett ... denke an Pou", Entwurf gezeigt, "Ja, so bauen". Statt Karte ein ganzer Bildschirm (Handy voll, am Computer eine Handy-breite Spalte): Wiese mit Zaun, Mochi groß (6 px pro Kunstpixel, Hintergrund gleich), oben Name und vier runde Plaketten ohne Worte, die sich von unten füllen; unten Feed/Play/Nap/Brush. Feed öffnet eine Leiste mit dem Gemüse aus der Kiste (Pfeile, ziehen oder tippen). Nap macht Nacht. Tippen auf Mochi streichelt.
- Next (Sisi): verschiedene Betten für das Lama zum Kaufen.

## 15 Dec 2026, 11:55: Serve-Tassen Runde 3 (live)
- Sisi: "Tassen sehen hässlich aus". Jetzt kurzes Glas mit rosa Rand, kleinem rosa Henkel, rosa Untertasse, leeres Glas creme statt grau; Auswahl als gelber Rahmen statt Fläche.

## 15 Dec 2026, 11:50: Lama-Karte simpler (live)
- Sisi: "Simpler aber ästhetisch". Balken in einer ruhigen Farbe je Stand (rosa wenig, gelb mittel, mint gut) statt Regenbogen, Sticker ohne weißen Rand und mit weniger Details (Sattel ohne Fransen und Steigbügel, Mond mit einem Stern, Bürste ohne Knauf), Satteldecke ohne Streifen, Balken kompakter neben dem Bild.

## 15 Dec 2026, 11:40: Lama-Karte, Sticker und Porträt neu gezeichnet (live)
- Sisi: "Sticker sehen amateur aus", "Porträt ugly". Neues Werkzeug `tools/alp_stickers.py` (wie die Saat-Sticker: schattierte Formen, Licht oben links, Kontur im dunkelsten Ton): Sattel, Mond, Bürste, Herz; Feed ist die Karotte aus dem Saatkatalog. Ausgeschnitten mit weißem Rand über `vegStickerOf` (aus `vegSticker` herausgelöst). Porträt: runder Kopf, Wollschopf, großes Auge, Bäckchen, Wollwolke als Körper. Gesperrte Sticker halb durchsichtig statt grau.

## 15 Dec 2026, 11:30: Tannenrand weg (live, Sisi: "tannen weg")
- Die verschneiten Tannen am rechten Gartenrand sind raus (`WD_EDGE=[]` in `03-forest.js`). Farm und Garten haben jetzt keine Randbäume mehr.

## 15 Dec 2026, 11:45: Serve mit Kuchen, hübschere Tassen (live)
- Sisi: "auch Kuchen, nicht nur Getränke": Etagere auf der Theke (oben Erdbeer, unten Schoko), jede 4. Bestellung etwa ein Stück Kuchen auf dem Teller, 6 Punkte + Geduld. Tasten z/x.
- Tassen: runder Boden, weißer Rand, runder Henkel, Glitzer (Sisi: Tassen nicht schön).

## 15 Dec 2026, 11:25: Café ohne Hängelampen, ruhiger Boden (live)
- Sisi mochte die zwei Hängelampen oben nicht: weg. Boden "zu heavy": breite Dielen in einem Ton, weiche Fugen, keine Maserung.

## 15 Dec 2026, 11:20: Farm ohne Bäume (live, Sisi: "Keine Tannen keine Bäume gar nix")
- Um die Farm stehen keine runden Bäume, Büsche oder Tannen mehr (`FARM_TREES='none'` in `10-veg.js`; 'round' und 'fir' bleiben als Schalter). Der Tannenrand rechts (Garten) bleibt vorerst. Die "sign in"-Tests schlagen auch auf main fehl.

## 15 Dec 2026, 13:50: Idea Island raus (live, Sisi: "komplett raus erstmal")
- Weg von Insel-Karte und Weltkarte (samt Leuchtturm und Bootsroute), aus goScene und Einladungen; `ISLE_OFF` in 03-cottage.js. Code und Daten bleiben. Insel-Karte jetzt ein Raster (Handy 2, Computer 3 Spalten).

## 15 Dec 2026, 11:40: Eigene Insel, Likes und Aufrufe (Entwurf, Branch claude/project-thread-fzx7f7)

## 15 Dec 2026, 11:40: Eigene Insel, Likes und Aufrufe (live, Sisi: "Live")
- Sisi: "jeder gestaltet seine Spaces, bekommt Likes und Aufrufe", "Map individualisieren, jeder ein Home", dann Community. Konzept abgenickt ("Mach").
- Insel-Karte (Online-Chip): jede Insel aus dem echten Garten gemalt (Haus-Art, Beete mit Gemüse, Pflanzen, Lama, Flagge), Name, Herz und Aufrufe darunter; "My island" = Name und Flagge (6 Farben, 5 Motive). Handy: zwei versetzte Spalten.
- Beim Besuch: Herz-Sticker oben (Garten und Cottage getrennt), zweiter Tipp nimmt zurück; Aufruf 1x pro Person und Tag. Nur eigene Zeilen `like-<host>`/`view-<host>`, der Gastgeber zählt. Keine Münzen.
- Next: Inseln der Woche im Café, Wochen-Thema.

## 15 Dec 2026, 11:20: Café sanfter (live)
- Sisi: "zu heavy", kein intensives Dunkelbraun, cuter und ruhiger. Boden helle Honig-Dielen mit weichen Fugen, Teppich rosa/mint/creme, Paneele mint statt Salbei, Regal hinter der Bar mint, Seitenwände hellgrün, Balken hell, Name rosa statt dunkelbraun umrandet, Hocker rosa.

## 15 Dec 2026, 10:55: Serve: Getränk ziehen, Münzen auf der Theke
- Fertigen Becher mit dem Finger zur Person ziehen (oder in den Eimer); Tippen geht weiter (Sisi: Ziehen klappte nicht).
- Zufriedene Gäste lassen Münzen auf der Theke liegen, Tippen sammelt sie ein; was liegen bleibt, zählt am Ende automatisch (Sisi-Wunsch).

## 15 Dec 2026, 10:40: einfacher, Runde 2 (live)
- Neue Spieler starten im eigenen Garten (Farm mit dem Radieschen-Tipp), nicht mehr als Besuch bei Sisi. `forceOwnerVisit`/`autoVisitOwner` aus, Tests gehen über `__visitKeeper()` (helpers.enter) wie vorher als Besucher los.
- „4 ripe“ unten weg (die Korb-Blasen zeigen es), Schild „YOUR GARDEN“ weg (Home macht dasselbe). Die beiden Farm-Schilder bleiben: sie sind Abkürzungen Garten <-> Farm.

## 15 Dec 2026, 10:25: alles ziehbar (live)
- Sisi (Referenz: ein gemütliches Zimmer-Spiel, Look nicht übernommen): "Objekte per drag & drop bewegen", "schnell löschen", "Vorschau wo das Objekt am Ende landet", "ja alles soll ziehbar sein".
- Cottage: alle Möbel ziehbar (gekaufte in `hp`, die eigenen des Cottage `CB` in `hb` als Versatz); Antippen bleibt Antippen, Nickerchen/Schreibtisch/Bücher ziehen mit um. Garten: Deko wie bisher, dazu Trampolin, Auto, Rosenbogen, Seifenblasen, Lagerfeuer, Hängematte, Eiswagen, Teleskop, Baumhaus (`bg`, `bigApply()` jedes Frame).
- Grüner gestrichelter Fußabdruck zeigt, wo es landet; rot, wo es nicht geht (dann rutscht es zum nächsten freien Platz). Beim Ziehen von Gekauftem kommt unten die Store-Kiste: reinziehen = weggeräumt (+ Add -> Stored), nie gelöscht.
- Journeys "cottage drag", "big drag", "move things" (Kiste). Schnelltest grün bis auf die 2 bekannten Ida-Chat-Tests.

## 15 Dec 2026, 10:20: Serve-Spiel cuter und handyfüllend
- Maßstab nach Breite, Bänder bis zum Rand, Uhr/× am Bildschirmrand (Sisi: "sieht auf mobile nicht gut aus").
- Neuer Look (Sisi: Wand, Farben, Schublade gefielen nicht, "cuter"): Pfirsich-Tapete mit rosa Herzen, rosa-weiße Markise oben, Mint-Paneel, weiße Theke mit rosa Front und Bogenkante, Mint-Tablett, Tassenstapel, Karo-Arbeitsfläche, bunte Deckel, Erdbeer-Rosa statt Rot, Mint-Eimer.

## 15 Dec 2026, 10:00: Lama-Karte neu, Mochi von der Seite, Pflege macht Spaß (live)
- Sisi: "hässlich von vorne", "sieht aus wie ein Mensch", "füttern und pflegen spaßiger". Mochi jetzt seitlich, ganzer Körper mit Satteldecke; Karte waagerecht ohne Kästen.
- Füttern: Gemüse schwebt zum Maul, drei Bisse mit Krümeln, glückliche Augen, Herzen; Balken füllen sich Segment für Segment mit steigenden Glöckchen. Bürsten: Pinsel im Bild, mit dem Finger reiben (Büschel, Funkeln, alle 3 Striche +1 Fluff). Tippen aufs Lama streichelt (Hüpfer, Herz, höchstens alle 20 min +1 Fun). Wunschblase zeigt das niedrigste Bedürfnis.

## 15 Dec 2026, 09:50: Gemüse ziehen simpler und süßer (live)
- Sisi: "simpler, süßer, more satisfying". Zwei federnde Zieher statt drei, Plopp, dann Arme hoch mit dem Gemüse über dem Kopf (`drawAvatar` `cheer`, `CHEER_ARM`), glückliche Augen, Hüpfer, zwei Funkel; es fliegt vom Kopf in die Kiste (`vgFlyFrom`), der "+1"-Hinweis kommt danach. Weg: Schweiß, Staubwolken, Funkenring, Blätter, Hinplumpsen. Sisi hat das Vorher/Nachher-GIF gesehen und "Ja, live" gewählt.

## 15 Dec 2026, 09:25: Wiese enger (live)
- Leere Wiese unter Pool/Wippe um 36 Reihen kürzer, Hecke y 410, alles darunter 36 höher (WORLD_H 1010). Gespeicherte Positionen wandern über `layIn` (ly:2). Sisi hat vorher/nachher gesehen und "Ja" gesagt.

## 15 Dec 2026, 09:20: Freundschafts-Herzen (live)
- Sisi: "Ja" (bauen), "Ja" (live). Punkte für Freunde (Gießen 1, Geschenk 3, Lama 1, Winken/Umarmen/Küssen 1, max 6 am Tag) in der eigenen Zeile `hearts`; beide Seiten zusammen ergeben 0-5 Herzen; neues Herz: Herzregen, 10 Münzen mal Herzzahl. Herzen oben auf der Sticker-Karte und auf der Freundesseite.
- Note: Die Tee-Herzen am Haus (10-house.js) sind Nachbar-Herzen, nicht diese.

## 15 Dec 2026, 08:30: Haus-Upgrades Runde 2 (live, Sisi: "Alles live was noch nicht live ist")
- Werkzeuge haben Stufen 2 und 3 (Karte in der Scheune: Punkte, nächster Effekt, Preis in Münzen + Holz), Kauf zeigt "LEVEL n!".
- Baumhaus als Hausart (1500 + 20 Holz). Ofen-Upgrade: in der Küche kochen (Marmelade, Salat, Suppe, Kuchen), Ida kauft ein Gericht am Tag.
- Teetablett: nach dem Wunsch Tee mit dem Nachbarn, Herzen, Geschenke bei 3/6/10 Herzen.
- Schnelltest grün bis auf 2 Ida-Chat-Tests im Café, die auf main genauso scheitern (Supabase vom Test aus gesperrt?), dazu "sign in" (Code-Kästchen) auf main genauso; noch offen.

## 15 Dec 2026, 08:50: Farm aufgeräumt (live, Sisi: "Live")
- Sisi schickte einen Farm-Entwurf (Beete im Raster, ein Wegkreuz, Scheune, Bäume am Rand, offene Wiese) und "generell minimalistischer".
- Weg: Kisten, Fass, Gießkanne und Gänseblümchen am Rand, der kleine Teich auf der leeren Farm; auf freien Beetplätzen nur noch zwei kleine Blumengruppen. Layout sonst unverändert.
- Next (angeboten): den oberen Garten genauso Schritt für Schritt entrümpeln, nur mit Vorher/Nachher.

## 15 Dec 2026, 08:50: Geschenk in den Briefkasten (live)
- Sisi: "Ja" (bauen), "Live". Beim Freund öffnet der Briefkasten eine Sticker-Karte mit der eigenen Kiste und "Album"; ein Geschenk pro Freund und Tag (`gift-<host>`, 10-gift.js). Zuhause: Päckchen mit Schleife schaut raus, Fahne oben, ein Tipp -> "Pumpkin from André" -> in die Kiste (veg row `gs`).
- Next: Freundschafts-Herzen, Tee auf der Bank, zusammen ernten.

## 15 Dec 2026, 08:45: Café neu, Serve-Spiel
- Café (Sisi: "simpler, mehr nach Referenz-Look", Entwurf abgenickt): vier runde Tische um einen runden Teppich, breite Walnussdielen, große Töpfe; Sitzbank, Sofa, langer Tisch, Stehlampe, Wasserstation raus. Sitzplätze 2, 5, 6, 17-19 sind 'gone'; Bewohner-Routinen und Idas Wege angepasst.
- Am Computer (Sisi: "sieht im Browser komisch aus"): die Seiten sind jetzt derselbe Raum (Wand, grüne Bretter, Dielen, Töpfe) statt Balken und einzelner Fenster.
- Serve (`10-serve.js`): Sticker über der Maschine, 60-Sekunden-Runde hinter der Theke, Ziel 40 = 15 Münzen, 3 bezahlte Runden am Tag, Erdbeeren aus der Kiste. Journey "serve".

## 15 Dec 2026, 08:30: neue Möbel fürs Cottage
- Sisi ("Alles ok go", dann "Alles live"): im Katalog unter Cottage ein rosa Sofa (120, hinter dem Teppich), ein Couchtisch
  mit Büchern und Kakao (60, auf dem Teppich) und ein Pflanzenregal (80, rechts vom Teppich). Man läuft drum herum
  (`houseBlocked`). Sticker lassen weiche Bodenschatten weg. Die zwei Ida-Chat-Tests im Café schlagen auch auf main fehl.

## 15 Dec 2026, 08:40: Freunde gießen, Sticker-Karte (live)
- Sisi: "viel mit Freunden interagieren können", Plan mit 6 Ideen, "Alles ok go", dann "Alles live".
- Built: Freunde gießen durstige Pflanzen des Gastgebers (einmal pro Pflanze und Tag, ein Drittel schneller, beide 2 Münzen); nur die eigene Zeile `fw-<host>`, der Gastgeber faltet es beim nächsten Besuch ein und liest "André watered your plants". Freund antippen: Sticker-Karte statt Emoji-Knöpfe, neu Wave (Hand-Blase über dem Kopf) und Hug, Vibration beim Angetippten.
- Note: Eine andere Session hat Level-Gesten (Wave ab Level 3, Dance ab 8, sich selbst antippen) gebaut; beide bestehen nebeneinander.
- Next: Geschenk in den Briefkasten, Freundschafts-Herzen, Tee auf der Bank, zusammen ernten.

## 15 Dec 2026, 08:30: Lama-Karte (live, Sisi: "Alles ok go", "Alles live was noch nicht live ist")
- Sisi: "lama sollte so ne anzeige haben" (Panfu-Tierkarte als Idee) + Zielbild-Look (Lila-Dialog mit weißem Porträtfeld).
- Lama antippen -> Karte (`10-alpaca.js`): Name (antippen = umbenennen, Standard Mochi), Porträt von vorn (44 x 50, 3 CSS px),
  Food/Fun/Rest/Fluff mit 7 Feldern rot->grün, Sticker Feed/Ride/Nap/Brush. Reiten nur noch über die Karte.
- Bedürfnisse sinken sanft (4/5/6/8 h pro Feld), nie unter 1. Feed frisst das billigste Gemüse aus der Kiste; Reiten füllt
  Fun; Nap = 3 min liegen; alle grün -> 1 Wolle am Tag (VEG 'wool', verkauft an der Kiste). Zeile `gardens/<uid>/x/alp`.
- Freunde: einmal am Tag "Pet" (eigene Zeile `gardens/<freund>/x/pat-<host>`, wie Pinnwand), Gastgeber zählt +1 Fun.
- Im Garten: weiße Blase über dem Lama bei niedrigem Bedürfnis, beim Schlafen ein Z. Neue Journey "alpaca card".
- Gefunden: ein VEG ohne Heap-Farbe (o/r/u/y/L/b/g) lässt `drawVegCrate` werfen und friert den Garten ein.

## 15 Dec 2026, 00:55: Level-Belohnungen (live, Sisi: "Alles ok go", "Go go go")
- Sisi: "will in meinem spiel auch so level rewards haben" (Panfu-Liste als Vorbild, nur die Idee). Jedes Level gibt etwas:
  2 Erbsen + Vogelscheuche, 3 Mais + Winken, 4 Aubergine + Bienenstock, 5 Melone + Igel, 6 Sonnenblume + Sonnenhut,
  7 Chili (neuer Samen) + Glühwürmchen, 8 Tanzen, 9 Hase, 10 Goldzwerg + Abzeichen.
- `12-levels.js`: Level-Karte = Liste (Zahl, Sticker, ein Wort; erreicht bunt, später grau). Sticker 24 x 24 wie die
  Samen (`tools/lv_stickers.py`), auch im Garten gezeichnet. Nichts gespeichert: alles folgt aus dem Level (veg `x`),
  Presence `lv` (Haustiere bei Freunden) und `gs` (Geste). Dich selbst antippen -> Wave/Dance. Level-up nutzt `upWow`.
- Deko steht neben den Beeten (`LV_SPOT`), nie auf einem Platz, den ein neues Beet braucht. Chili: 48 Samen, 12 h, 70.
- Neue Journey "level rewards". Offen: Deko verschiebbar machen? Mehr als 10 Level?

## 15 Dec 2026, 00:05: Weggeräumtes finden, Drag & Drop, Sounds (live, Sisi: "live")
- Wegräumen: Sticker fliegt im Bogen in „+ Add“, der hüpft; „Stored“-Sticker unter „+ Add“ und in der Leiste holen es zurück.
- Deko ziehen und loslassen; neue Klänge lift/drop/stow (vorher war `Sfx.pop` gar nicht da, Wegräumen war stumm), Vibration beim Absetzen.
- Verschiebe-Leiste im Papier-Stil der „+ Add“-Karte. Sisi: überall Sticker-Stil, immer ästhetisch.

## 14 Dec 2026, 23:59: der Laden ist ein Katalog
- Sisi: "wie bei Panfu so ein furniture Katalog", "mit purchase confirmation", "sticker artiges Design überall", Richtung
  "Sticker sheet on paper" gewählt. Der Münz-Laden ist jetzt ein Papierbuch: Deckblatt mit Inhalt, zwei Sachen pro Seite
  als ausgestanzte Sticker, kurzer Name und Preis darunter, Baumhaus und Auto je eine Seite; Handy eine Seite, Computer
  zwei; blättern über Eselsohren, Wischen, Pfeiltasten. Kaufen: Tipp öffnet eine Karte mit nur "Buy".
- Sisi: "gucke bei allen Sachen ob die wirklich gut aussehen": neu gezeichnet Flamingo (Wasserring statt Block),
  Trampolin (ohne Schattenblock), Seifenblasen (Wolke), Laternen (warmes Glas, auch im Garten), Stehlampe (Schirm, auch im
  Haus), Köder (Wurmdose), Baumhaus (das echte), Lagerfeuer (ohne losen Funken). Neue Journey "catalogue".
- Offen: neue Möbel fürs Cottage (Sofa, Tisch, Regal)?

## 15 Dec 2026, 00:05: Haus-Upgrades, Bank mit Tageswunsch, Upgrade-Moment (live)
- Sisi: "man sollte sein Haus upgraden können", "mehrere Häuser kaufen und austauschen (Iglu, Baumhaus, Villa)", "Dinger gut upgraden", "mehr Wow-Effekt" (Bild mit LEVEL UP!-Band).
- Built (`10-house.js`): Häuser am Platz der Hütte, Tür immer bei HX: Hütte (gratis), Iglu 600 (nur Dez.-Feb. kaufbar), Villa 6000 + 40 Holz. "+ Add" -> Haus-Sticker -> Karte "Your house" (Sticker, ein Wort, Preis, erster Tipp "Build?", zweiter kauft). Gewohnt wird in `hs` der Münz-Zeile (öffentlich, Besucher sehen es).
- Upgrade "Bench" (400 + 10 Holz), passt zu jedem Haus: ein freier Nachbar sitzt drauf und wünscht sich ein Gemüse (pro Tag und Garten fest); bringen = 2x Verkaufspreis + 5 Münzen, ein Herz (`townMem.h`), jedes dritte Herz ein Samen. Sind alle unterwegs, liegt ein Zettel auf der Bank.
- `upWow(word,canvas,line)`: rosa Band, gelbes UPGRADE!, Ding 3x, Funkeln, Ton, Vibration; bei Haus, Bank, Werkzeug (NEW TOOL!), neuem Beet.
- Decisions: kein goldenes Gemüse als Preis (wird sofort verkauft); Baumhaus als Haus offen (es gibt schon das 5000er-Baumhaus). Next (Sisi OK): Küchenofen, Teebesuch, Werkzeug-Stufen.

## 14 Dec 2026, 23:50: einfacher, Sticker statt Text
- Sisi: "simpler vom Design und verständlicher was man machen kann", dann "genau diese sticker-artiges Design will ich überall" und "immer darauf achten, dass alles ästhetisch aussieht".
- Built: Hilfe = sechs Sticker mit je einem Wort (Sow, Water, Harvest, Fish, Café, Shop; `HELP_ART`), Meldehinweis klein darunter. "+ Add" = Sticker-Zellen (`ADD_ART`, `addStickers()` macht jeden Knopf in `#addM .dbtns` zur Zelle, voller Name bleibt aria-label), kein Satz, kein Cancel. Freunde auf dem Handy: eine Seite auf einmal (`fbOne`), "Your username" ohne Erklärsatz.
- Decision: 60-Schild und Online-Punkt bleiben (Vorschau mochte Sisi nicht; der Punkt ist der einzige Weg zur Insel-Karte). Shop-Sticker macht der Möbelkatalog (Entwurf auf `claude/shop-sticker-draft`).
- Sticker-Blasen (Sisis Referenzbild): Korb über dem ersten reifen Gemüse je Beet, Tropfen über durstigen Pflanzen (`actBubble`, nach dem Nachtlicht gezeichnet, nie über dem eigenen Kopf, nahe Pflanzen teilen eine).

## 14 Dec 2026, 23:55: Garten kompakter (nicht live, wartet auf Sisi)
- Sisi: "zu weitläufig", gewählt: "Abstände kleiner machen". Hecke bis Steg 116 statt 180 Reihen, Wäscheleine 500, Laternen 470/502/534; Teich, Grill, Eimer, Steg und die ganze Farm 64 Reihen höher (WORLD_H 1046). Reihenfolge und Dinge gleich.
- Gespeicherte Positionen (verschobene Deko `pl`, wilde Flecken `w`) ohne `ly:1` laufen einmal durch `lay2`; bridge speichert `ly` mit.
- `--quick`: alles grün außer den zwei bekannten Ida-Chat-Checks im Café.

## 14 Dec 2026, 23:30: mehr Garten auf dem Handy
- Sisi: "mehr vom Garten, nicht so viel leere Fläche", "kompakter", "maximal fürs Handy". Der Garten (nur scene garden, Touch, <=560 px) ist auf dem Handy eine ganze Stufe weiter raus (iPhone 4 statt 5 Bildschirmpixel pro Spielpixel), nicht unter 1,25 CSS px. Layout unverändert. Café, Wald, Hütte wie vorher.

## 14 Dec 2026, 23:10: Café-Farben
- Sisi: "Café Puck farblich schöner": dunkleres Walnuss-Parkett mit leichtem Glanz, salbeigrüne Wandvertäfelung unter dem Regal (am Computer über die Seitenwände durchgehend, `cfWainscot`), tiefer Petrol-Teppich mit Creme-Rand und Punkten statt Rosa-Rot, dunkelgrüne Lampenschirme mit Messingrand statt Mint.

## 14 Dec 2026, 22:50: Samenkarte, Arcade-Musik
- Samenkarte (Sisi: "Plant a seed steht verloren"): Gartenlevel klebt beim Scrollen unter dem Titel, die Liste rastet auf ganzen Reihen ein (`vgSnapPad`).
- Arcade-Musik (Sisi: "etwas nervig"): 100 statt 124 BPM, Achtel-Arpeggio auf Dreieck statt Rechteck-Sechzehntel, leiserer Bass, Melodie mit Pausen, ein weicher Kick pro Takt, keine Hi-Hats, Filter 2600 Hz.

## 14 Dec 2026, 22:30: Gemüse rausziehen
- 23:00 (Sisi: "etwas schneller"): Ziehen 0,6 s statt 1,05 s, Plumpsen 0,32 s, Pause 0,2 s.
- 22:45 (Sisi: "more satisfying"): jeder Ruck ein Quietschen höher, Vibration, Erdkrümel; der letzte Ruck hält, kurzer Atemzug (75 ms), dann Korken-Plopp, Bildschirm wackelt, Erde und Blätter fliegen, Funkenkranz, kleines Loch im Boden; das Gemüse springt höher in die Kiste. Neue Partikel `clod`, `leaf`, Töne `Sfx.tug`, `Sfx.pluck`.
- 22:40 (Sisi: "mag das Seitenprofil nicht"): jetzt von vorne, die Figur steht hinter dem Gemüse, Fäuste oben drauf, lehnt sich nach hinten; danach sitzt sie, Schuhsohlen zu dir, Augen als Bögen.
- Built: Tippen auf reifes Gemüse: die Figur läuft hin, hüpft ins Beet, packt es, lehnt sich in drei Rucken zurück (Füße scharren, Augen zu, Schweißtropfen), das Gemüse streckt sich, ploppt raus, fliegt in die Kiste, sie plumpst strahlend auf den Po. Weitere Taps reihen sich ein, ein Tap woanders lässt los (das Gezogene wird geerntet). Danach hüpft sie aus dem Beet.
- Decision (Sisi): "soll cute und lustig aussehen". Andere Spieler sehen nur die Position, nicht die Animation.

## 14 Dec 2026, 22:20: kein Schnitt mehr zwischen Garten und Hof
- Built: Der Tannenrand rechts läuft kleiner werdend neben der Eiche in den Hof aus, Grasbüschel und Gänseblümchen dünnen nach oben in den Garten aus, links führen ein Busch und ein Baum in die Obstbäume, zwei Trittsteine vom Teich zum Hofweg, Hofgras in den Grüntönen des Gartens.

## 14 Dec 2026, 22:05: Münz-Rechnung umgesetzt
- Built: Gemüse verkauft sich für etwa ein Drittel mehr als der Samen (vorher etwa doppelt), Abschlag 12 % pro Stück bis 60 %, golden 3 %, groß 8 %, Level-Schwellen mal 4.
- Decision (Sisi): Vorschlag aus dem Doc "Sisi's Garden: Münz-Rechnung" übernehmen; Kaufpreise und Wachstumszeiten bleiben.
- Assumption: Gekaufte Dinge und Münzen bleiben; Spieler mit hohem Level behalten ihr Level (XP bleibt, nur die Schwellen steigen, manche fallen dadurch ein paar Level zurück, freigeschaltete Samen hängen am Level).
- Next: ein Ziel ab Woche 3 (Werkzeug-Stufen, Café-Ausbau oder Geschenke für Ida und Nachbarn).

## 14 Dec 2026, 21:55: café without the box, tidier café, farm trees (live)
- Sowing: no held seed (unclear how to drop it); each seed sticker has a "×n" tag that sows the whole bed (`vgSowBed`).
- Café: tile roof band replaced first by a cornice, then (Sisi: "don't like the box", picked "inside, edge to edge", then "not too close, not too far, think about phones") by the tall-wall view: garden scale on phones, view clamped to the room's width, wall with name/shelf/prints/lamps above, terrace and lawn below. Computer: same, café walls to the screen edges (Sisi picked "like the phone").
- Café layout: long table and rug centred, water station on the right wall.
- Farm trees from her reference: warm greens, no snow caps on crowns, round/tall/wide crowns, looser groups, fewer at the bottom, fruit only here and there.
- Note: Sisi asked that interrupted work isn't dropped: keep a task list and finish every item.

## 14 Dec 2026, 21:20: sow by tapping, tool card, farm opened up (live)
- Sowing: no "This plot / Whole bed" switch ("too text heavy"): pick a seed once, you hold it (`vgHold`, its picture over your head), every tap on an empty plot sows it; other taps, no coins or 30 s put it away.
- Barn: no price tags on the wall ("ultra ugly"); the tool card is one centred column (tool at 3x, one short line, price button, nothing faded).
- Farm top opened to the garden ("looks cut off"): no top fence, no crown row across it, the yard grass thins out upwards.

## 14 Dec 2026, 21:05: the barn's tool wall (live)
- Sisi: "in the barn you have tools at hand, shovel, sickle... you have to buy them", then "chainsaw too". Her answers: a real room, each tool helps, rising prices 30 to 200 (chainsaw 250).
- `03-barn.js`: hroom 6, entered through the barn door on the farm, out the same door. Shadow board with painted outlines and price tags until bought; wheelbarrow and chainsaw on the floor. Effects hooked into 10-veg (sickle, shears, hoe), 10-lawn (rake), 10-flora (`flWaterRest`), 08-garden/13-loop (dig spot), Add menu (`#aSell`). Firewood is a new crate kind 'wood' (bridge `VEG_KINDS` too).
- Arcade hall: the name signs over the machines are gone ("Bitte gar keine Beschriftungen!", meant for the arcade only).
- `--quick` ALL PASS (59 journeys); new journey "barn tools"; shots barn, barn-tools, barn-card.

## 14 Dec 2026, 20:20: all tests green again, sowing one plot (live)
- Full suite ALL PASS (97 journeys). The failures since the farm update (04f0d3f) came from home opening on the farm: tests that expected the cottage area now say where they look (`__area('garden'|'farm'|'meadow')`, new hook), check the title by `#tName` instead of on-screen text, and expect 36 plots (6 beds). `__toLower` goes to the lower garden again (y 464).
- Visits open at the host's cottage and title ("you are visiting"); a visit never changes where you come home to (`lastOutdoor` only for your own garden).
- Sowing (Sisi: "macht kein Sinn, dass alle Beete voll sind"): one plot by default; the other choice is "Whole bed (n)" and only fills that bed (`vgEmpty` per bed, new key `garden-sowbed`, the old `garden-sowall` is ignored).

## 14 Dec 2026, 20:30: Sisi's evening round (alpaca, farm, crate, mailbox; live)
- Alpaca stood on the farm sign by the fountain: the signs (`FARM_SIGNS`) are drawn in depth order now (`farmSignDraw`, not baked into the ground), their posts block, the alpaca keeps a body width away (`farmSignNear`), home 176,244.
- Farm: a red barn (`farmBarn`; Sisi picked proposal B of four: classic front gable with gambrel silhouette, shingle band, white X doors) instead of the scaled second cottage ("same house twice makes no sense"); no door into the cottage from the farm, Home always comes out of the cottage door. Only one alpaca (the farm's second one is gone: "nur oben").
- Crops in the beds at game pixel size: ripe = the catalogue sticker `VEG_STK` on a soil mound (`vgStkDraw`), sprout/young at 1x; empty plots a raked row, not a dark hole. The old 1.5-2.5x scaling broke "never two pixel sizes".
- Crate card: a sticker shelf like the seed catalogue (`.vegl.pantry`, count tag `.vgcnt`, tap sells that kind, "Sell everything").
- Light: Sisi tried smaller pools and said "before looked better": the farm keeps its warm lantern glows (07-world list), only the two old farm-house glows that stained the barn are gone.
- Mailbox: letters as pixel envelopes (`mailEnvCanvas`): wax seal when new, open with the letter peeking when read, a stamp of who wrote (animal, sun = week, sprout = welcome). New shots: farm-night, mailbox.
- Still failing on main before this session (stale tests after the farm rebuild): first visit, visitor read-only, first round, veg (visitor), garden level, visitors (mailbox tap).

## 14 Dec 2026, 19:35: farm like Sisi's reference, no tab bar (not pushed yet: waiting for Sisi's OK)
- Tab bar (Farm/Garden/Meadow/Home/Village) gone (Sisi: "do what u think is good looking and improves user flow"): swipe to look around, walk; Map -> Garden returns to the part you left (`lastOutdoor`). HUD back on the bottom row.
- Farm look from her reference picture: raised beds (one soil body, lit rim, furrows, front face; no tile seams), soft sand paths with grass nibbling the edges, the fenced yard a shade lighter, props in the margins (crates, barrel, watering can; decoration only), fewer loose daisies.
- Trees and bushes on the farm (`farmTree`, `farmBush`): ink-green outline, lobed crown lit from the top left, visible trunk (Sisi: "die Bäume sehen weird aus"). `cyTree` in the café yard is unchanged.
- Night moon stays below the top-right stickers. Test hook `__sceneNow`; "island" and "menu+cottage" check the scene instead of the old tab bar's "Garden" text.
- Known, failing on origin/main before this too (since 04f0d3f): first visit, visitor read-only, first round, veg (visitor), garden level.

## 14 Dec 2026, 17:40: Sentry error monitoring (live)
- Sisi asked for "ai monitoring with sentry". Free Developer plan, EU region (org sisi-wp, project sisis-garden). Seer (Sentry's paid AI) not on; the daily session reads issues through the Sentry connector instead.
- `src/monitor.js` inlined in the head, SDK self-hosted (`sentry.min.js`, `tools/sentry_bundle.sh`), loaded after the page. Off on localhost/.test, so tests never send. No PII: no user, no IP, emails/uuids/tokens/query strings scrubbed, no console breadcrumbs, no replay or tracing, max 20 events per page load.
- Frames map back to `src/game/<file>` and `src/bridge.js` lines (build.py writes the line map; the game script gets `sourceURL=game.js`).
- Live on Sisi's OK. Open for Sisi: in Sentry set "Prevent storing of IP addresses" and the GitHub code mapping (stack root `src/` -> `src/`).

## 14 Dec 2026, 17:00: garden layout back to 13 Dec evening (live)
- Sisi: "alles von dem Garten Layout wieder so herstellen wie gestern Abend". src/ and test/ are 33d2f24 (13 Dec evening plus the morning's seed catalogue and level HUD) with bf47906 (no order board), 376b569 (phone closer), af81b83 (Advent tree) and a42712c (weather test) re-applied. All of today's garden redesign rounds are gone from main; they stay in the history of branch claude/project-thread-02iqs4 (d478825).
- Save data unchanged (veg rows, coins, flora: same format).

## 14 Dec 2026, 16:50: garden redesign live
- Live after a day of rounds with Sisi: calm lawn without loose flowers, bushes or hedges; no cobbled square, no sandpit; the thin sand paths from the morning (`GD_OLD`) without dead-end branches; bigger cottage; fountain as the centre (wider basin, two tiers, `FB`); playground together (slide `SL` above the pool, seesaw and trampoline left); left/right columns; veg beds as small open beds, the next row bought via "More beds".
- Sisi's verdicts today: no curvy-looking new paths, but she wanted the original paths back; no stone/slab paths; no decoration without a job; minimal cozy pixel look.
- Next (not started): one outline and shadow rule for all garden objects; a little life (butterflies, birds).

## 14 Dec 2026, 15:45: vegetable beds without fence, straight paths (live)
- Sisi's reference picture: the big fenced bed is now two small open beds per row (3 plots each), warm soil, grass growing in over the rims; no fence (`vgDrawFences` unused).
- The next row is no longer previewed on the lawn (no patch, no 150 sign: "looks messy"); it is bought via "More beds" at the bottom of the seed catalogue (`.vgmore`). The invisible lot tap still opens the build card.
- Paths: only straight runs with right-angled turns (`GD_PATHS` are polylines now), all 10 px; small lawn tufts lean over the edges.
- Sisi still finds the paths too thin and too many: next step.

## 14 Dec 2026, 13:13 (Tages-Session): Wohnzimmer im Advent
- Gebaut: Der Weihnachtsbaum steht im Advent (`xmasOn`) selbst in der Ecke der Topfpflanze auf dem Boden (`XT_DY`), die
  Pflanze macht bis Januar Platz; kein durchscheinender Schein mehr um den Stern. Das Fenster zeigt im Winter (`winterOn`)
  verschneiten Boden und zwei kleine Tannen (`drawWinFir`), nachts blau statt schwarz. Neue Prüfung in "menu+cottage"
  (`__cottageXmas`), neue Ansicht `cottage-night` in `test/shots.py`. `--quick` ALL PASS, live 13:21 geprüft.
- Zahlen: keine neuen Spieler in 14 Tagen (`days` leer), ~10 wiederkehrende am Tag (Garten 9, Café 7, Wald 5 am 13.12.,
  Handy). Geprüft: der Zähler funktioniert (neuer Spieler im Test sendet `open` usw.); er beginnt aber erst nach dem
  E-Mail-Code. Wer an der Anmeldekarte aufhört, ist unsichtbar. Frage an Sisi im Board.
- Entschieden: nichts am Garten (Sisi arbeitet heute selbst daran), stattdessen der Dezember-Fix aus dem Backlog.
- Annahme: Die Pflanze darf im Advent fehlen (reine Deko, kein Antippen); im Januar steht sie wieder da.
- Tests: voller Lauf 96 von 97; nur der alte Regen-Check (seit dem sanfteren Regen zu streng: Tropfen auf dem Rasen ändern
  weniger als 30 Grauwerte). `moving_pixels(..., thr=12)` im Wetter-Test, danach Regen 0.004, Schnee 0.0016, klar 0: PASS.

## 14 Dec 2026, 13:05: no loose flowers on the lawn
- Sisi: "Die einzelnen Blümchen bitte weg auf der Wiese". The tiny scattered lawn flowers and the flower clusters (`gdFlowers`) in `gdGround` are gone; bushes, hedge and paths stay. `gdFlowers` itself stays for later use.

## 14 Dec 2026, 13:00: garden layout reverted
- Sisi: "Bitte Version von davor wieder". The garden (src/) is back to bf47906 (round-1 paths, order board gone, closer
  phone view); the rounds 2 to 6 stay on branch claude/project-thread-02iqs4 (18b773d) if she wants parts of them.

## 14 Dec 2026, 12:55: garden layout, six rounds with Sisi (live)
- Round 1 (curvy thin paths) went live and she disliked it; rounds 2 to 6 on a branch: grey stone, cross hedges, boxy
  and blob sand, tree groups were each rejected. What shipped: sand spine with a gentle sway, cobbled fountain square
  (benches, two flower beds) and cottage court, oval sandpit, wooden pool deck, calmer lawn (faint patches, grass
  clumps, daisies in summer, no evenly scattered tufts or flowers), clean bed soil, December snowfall halved.
- Moved: slide `SL` next to the pool, `HAM`, `ICE`, `FIRE`, trampoline, birdhouse; `FL_ZONE` y 208-292, sowing skips paths.
- Tests: `--quick` passes except the known rain check. Open from her brief: horizon layers, HUD/level indicator.

## 14 Dec 2026, 11:45: order board removed (live)
- Sisi ("Das mit den ordern bitte komplett raus"): the notice board below the hedge, its card, the daily orders and the
  +25 bonus are gone (`10-orders.js` deleted, journey "orders" deleted). With it: the "For Otto" seed tags, the crate
  keeping pieces back ("kept for", "Sell the rest") and the harvest line "for Otto (2 / 3)". The crate sells everything
  again. Old saves load: the `o` field in veg rows is ignored and dropped on the next save. Garden level only from
  harvests (the level card shows only "Harvest"); the path branch to the board is gone. `--quick` ALL PASS.

## 14 Dec 2026, 11:40: closer again on the phone
- Sisi (night screenshot, iPhone): "a bit closer to everything". The garden's extra step out on phones is gone; it uses the
  same fit as café and forest (iPhone Pro Max: 5 instead of 4 screen pixels per game pixel, ~25% bigger). With whole pixels
  on a 3x screen there is no step in between. Price sign by the bed: two pixels of wood on each side and a round coin
  instead of the "+"-looking one. `--quick` ALL PASS.

## 14 Dec 2026, 11:20: garden paths redrawn as one clean network
- Sisi: "the new pathways look very messy", plus a full art-direction brief (composition, plaza, playground, winter, HUD).
  Step 1 only: `gdGround` builds one path mask (`gdMask`, cached): the spine straight from the square to the jetty 10 px,
  every branch 8 px, Bezier curves, a 3 px closing so every join gets a round fillet, 1 px rim, darker lower rim, a quiet
  dash texture on a fixed grid (no random specks). The ragged farmyard is gone; `GD_APRON` is one tidy packed-earth patch
  round the crate and berry bush. Flowers and bushes skip spots on paths (`gdOnPath`). Sandpit drawn over the path end.
- Tests: `--quick` passes except the known rain check (fails on main too).
- Next steps of the brief: fountain plaza, playground as one place, cottage integration, winter snow, HUD on phone.

## 14 Dec 2026, 11:00: the garden as one landscape (first pass)
- Sisi: "objects look placed one by one on a green surface, not part of one living world"; more depth like Klondike,
  keep the pixel style. Natural areas and transitions: square round the fountain, pool and seesaw as one play area,
  beds + order board + crate as a farmyard, paths with curves and branches, bushes/flowers/stones at transitions.
- Built in the background (`gdGround` in `02-draw.js`, own random, never blocks walking): a cobbled oval square round
  the fountain (staggered stones, grass creeping at the rim); `GD_PATHS`, winding dirt paths: cottage door -> square,
  square -> slide, square -> play lawn -> gate -> jetty, branches to the pool deck, the sandpit, the order board, the
  crate and the washing line (edges drawn first so joins melt); a sandpit with a log rim under the seesaw; one worn
  farmyard (ragged rounded rectangle, grass tufts and straws in it) round the board, the beds and the crate; bush groups,
  flower clumps (white and red in winter) and stones at forks and edges. The old straight path is gone.
- Tests: `--quick` all pass except "D weather: rain code 61 shows falling rain", which fails on origin/main too (since
  last night's softer rain: too few moving pixels for the check). Not touched here; next session: fix the check or rain.
- Next ideas: benches or lanterns on the square, a low hedge framing the play area, a little fence/gate into the farmyard.

## 14 Dec 2026, 10:50: garden level always in view, no shelf, no explanations
- Sisi: no shelf stripes ("I don't like the Streifen"); levelling up should be clearer and the level visible without the
  catalogue; then "nicht erklären, nicht so text heavy". Built: the shelf is gone (rows just spaced). HUD chip `#lvl`
  after the coins: "Level 1" and a tiny bar, outlined like the coins, your own level also when visiting; tapping it opens
  the level card (`openVegLevel`): level and bar, a carrot sticker "Harvest", a strawberry sticker "Orders", the next seed
  as a grey sticker "Level 2: Peas". No sentences. In the catalogue the next seed sits as a small grey sticker at the end
  of the level bar (`vegSticker(k, 1)`, 1 px per pixel). `--quick` ALL PASS.

## 14 Dec 2026, 10:45: seed catalogue on shelves
- Sisi: the loose stickers were "a bit confusing, more structured". Each row of stickers now stands on a thin wooden
  shelf (the cells touch, so the planks join; `.vegs::after`), the words sit under it: the name, then time and price on
  one line (`.vginfo`). No stagger any more. Still no boxes.

## 14 Dec 2026, 10:40: the seed catalogue as stickers
- Sisi: "more sticker style, not so many boxes", then "nicer vegetables, a bit more precise, but still pixel style".
  No packet boxes, coloured windows or frames any more: each seed is a die-cut sticker (white edge, thin paper rim, soft
  shadow) straight on the card, then name, clock and time, coin and price; every second sticker sits 2 px lower. The
  "This plot / All 18 empty" switch is two words, the chosen one dark and underlined. Locked seeds: grey sticker, padlock.
- New art `VEG_STK` for all 14 seeds at 24 x 24, light from the top left, four tones and an outline in each vegetable's own
  darkest tone, palette colours only. Made by `tools/veg_stickers.py` (shapes -> rows; re-run and paste to change one).
  Shown at 2 screen px per pixel in the catalogue only; beds, crate and orders keep VEG_ART.
- Open: the peas still read a bit like a cucumber; the crate and order cards could get the same stickers.

## 14 Dec 2026, 10:25: no order tags on the seeds
- Sisi: the NPC order logic out of "Plant a seed". The "For Marta/Leon/Otto" tags on seed packets are gone (`vgWanted()`
  removed, aria label without "wanted by"). The order board, the harvest line ("+1 Radish for Otto") and the crate keeping
  vegetables for orders are unchanged.
- Also today: the 00:22 Pages deploy served some files empty (white page, then no garden behind the login); an empty
  commit redeployed it. Several pushes within minutes can leave a broken deploy: check the live site after a push burst.

## 14 Dec 2026, 00:30: bed details and warm lights at night
- Sisi's four points from a live night screenshot. Price sign: a small wooden sign on a stake with a coin, sized to the
  number (the "150" was cut). The front fence stands after the last row you own (`vgFenceY`), so no grass strip inside the
  fence; the next row is a worn patch with four pegs in front of it. Empty plots: two seeds in the hole, now and then a
  tiny weed, a few pebbles, a seed packet on a stick by the first empty plot. Night: a lantern on the bed's right corner
  post (`nightLight`), seven fireflies drifting over the lower garden all year (cozy beats realistic). `--quick` ALL PASS.

## 14 Dec 2026, 00:05: one big vegetable bed after Sisi's pictures
- Sisi sent two pictures ("eher in die Richtung"): dark weathered plank frame with sandy post caps, warm light-brown
  tilled soil (base #a06c48, crumbs), one soft ridge per plot, a shadow under every plant, grass tufts against the wood.
  Only `vgDrawBed` and `vgPlant1` in 10-veg.js; bed positions and hit boxes unchanged.
- Crate (Sisi: "man checkt nicht, dass darin das Gemüse lagert"): wider (26 px, `VCRATE.x` 220), same dark planks, a heap of
  round pieces in the colours of what's inside (one per vegetable, up to ten) over the rim, the count tag on the front.
- Then Sisi's third picture ("so aussehen lassen", "größer", "schärfer", different vegetables in one bed): one big
  fenced bed (98 x 67, log posts and two rails back and front, soil in six columns with furrows), one plant per plot
  (the big `VEG_BED` art), each old bed is now a row of six (plot numbers unchanged, saves keep their crops). Unbuilt rows
  are worn grass inside the fence with the price sign. Crate (154, 556) and bush (214, 555) moved in front. You tend a
  plot from in front of the fence. No number on the crate any more (Sisi). `--quick` ALL PASS; full run: only the
  café Ida-AI journey fails (two checks, unrelated to the garden).

## 13 Dec 2026, 23:50: gentler rain
- Sisi: rain too heavy and too dark. Rain no longer adds its own dark layer (garden and island): it darkens only as much
  as a cloudy day (`wxTint` grey). A third of the drops, a bit fainter, fewer splashes. Journey "weather" passes.

## 13 Dec 2026, 23:45: tap a decoration to move it
- Sisi: tapping the flamingo should let you move it. In your own garden a tap on a flamingo, gnome, bench, birdhouse or
  lantern picks it up (no menu); the bar says "Tap where the ... should go.", the next tap sets it down and moving ends.
  Cancel or Put away end it too. Checked before hammock, animals, wild patches, plants, veg and pond, so a flamingo in the
  pond is picked up instead of starting to fish; a friend standing on it still opens their menu. Visitors: nothing changes.
- Note: journey "sign in" fails here on main too (two code-box checks), unrelated.

## 13 Dec 2026, 23:30: no team roles
- Sisi: Kim, Bob, Anna and Lea go too (after Vera). One session does the whole job; `docs/TEAM.md` stays as the board
  (backlog, "Heute"). Changed in CLAUDE.md, TEAM.md, PLAYBOOK.md and the 13:13 and 19:42 tasks.

## 13 Dec 2026, 23:15: move or put away what you bought
- Sisi: bought things (André's lanterns, flamingos) can be moved or put away. "+ Add" -> "Move things": white arrows mark
  what moves (bench, birdhouse, flamingo, gnome, each lantern); tap to pick up, tap the lawn to set down. "Put away" sends it
  to the shed (still owned, the bar's "Put back" brings it back to your tap). Bigger things (arch, trampoline, car, hammock,
  ice cart, telescope, treehouse, blaster, campfire) stay in place but can be put away. Stored in the coins row (`pl`, `off`),
  public, so visitors see the same garden. `hereOwns`/`hereCount` now count what is out. Journey "move things".

## 13 Dec 2026, 23:10: you see where the harvest goes
- Sisi: clearer where the produce goes. A harvested crop flies in a higher, slower arc (760 ms) into the crate, the crate
  bounces, sparks and "+1" (or "+2") rise over it; a paper tag on the crate shows how many are inside (counted on landing).
- Note: PR #1 (warm-garden-beds, from outside this workflow) changed only index.html, not src/; this build is from src/, so
  its bed and crop art and its canvas-scaling change are gone again. Sisi is choosing a new bed from 10 designs.

## 13 Dec 2026, 22:00: more garden on the phone
- Sisi: see more at once, less walking to the lower garden. On a phone the garden is one whole scale step further out
  (`resize` in 01-core.js, only scene garden, touch, width <= 560): an iPhone shows cottage to jetty (~630 of 700 rows)
  instead of ~500. Screens where that step would make a game pixel smaller than 1.25 CSS px (2x phones) stay as they were.
  `scaleKey` now tells the garden apart from islands so switching rescales.

## 13 Dec 2026, 21:45: friends on the jetty stop jumping
- Sisi saw André jump back and forth while fishing. Between live messages a friend's y was capped at 600 (from before the
  garden grew to 700), so on the jetty (y ~640) every message pulled him down and the next frame up again. Now the same
  bound as a fresh message (`WORLD_H+30`); the alpaca and a guest's grilled fish had the same old 600.

## 13 Dec 2026, 21:30: no more Vera
- Sisi: "vera weg". No taste agent any more: Bob checks phone and desktop screenshots against the taste checklist himself;
  ship needs the OKs of Kim, Bob and Anna. Changed in CLAUDE.md, TEAM.md, PLAYBOOK.md and the 13:13 team task. Older "Vera" notes are history.

## 13 Dec 2026, 20:10: scarecrow and forest path gone
- Sisi: "Vogelscheuche weg", "Wald preview weg". The scarecrow is removed (drawing, VSCARE, its block). The path stub with
  the pine sign at the garden's right edge is gone and the garden no longer opens the forest: only Map -> Forest (the fir
  edge stays; coming back you still arrive at the right edge). Forest journey enters via the map. `--quick` ALL PASS.

## 13 Dec 2026, 19:50: the vegetable beds redrawn
- Sisi (phone, night): the bottom right "nicht gut durchdacht", the beds "zu ugly" (flat pale frame, long furrow stripes
  that read like a vent). Now a low raised bed from three quarters: dark wood outline, lit back and side rims, a front
  plank with grain and two joints, corner posts a pixel above the rim; crumbly soil (seeded crumbs) and one small mound per
  plot with three seed dimples, so each plot reads on its own. Snow in winter as five lumps on the front plank, not a
  dashed line. The next bed's lot is a worn patch of grass in its shape with four pegs and the price sign. The crate is a
  slatted harvest crate (two light slats, corner posts). Positions, hit boxes and plots unchanged. `--quick` ALL PASS.

## 13 Dec 2026, 19:30: board and beds arranged
- Sisi: board and beds "look thrown there". The board (ORD_AT 78, 505) stands free of the hedge and 12 px left of the path,
  above the washing line. The beds moved 8 px down (y 466 / 505 / 544, lanes and gate with them) so they don't hug the
  hedge; the crate sits level with the first bed (y 500), bush and scarecrow beside beds two and three.

## 13 Dec 2026, 19:20: seed packets instead of a list
- Sisi: the seed menu "looks like a long list, not whimsical, cozy pixel art". Now a shelf of seed packets (3 across on
  phones, 4 on wider screens): paper packet with a flap and dotted tear line, a window in the vegetable's colour with its
  picture, name, a little clock with the growing time, the price on a coin; "For Otto" as a flag on the corner; locked
  packets grey with a padlock and "Level 5". Only the seed view is wide (`.vegp.wide`); crate and plot cards unchanged.

## 13 Dec 2026, 19:15: talking to Ida by voice
- Sisi: "talk into the microphone, no need to type". A rose mic button next to the arrow (only where the browser has speech
  recognition, not in the portal): tap, speak, the words appear in the field, and when you stop they go to Ida; her voice
  hushes while you talk; tap again to stop. Language from the browser. The note on conversations now says the browser turns
  your voice into text (Safari through Apple, Chrome through Google) and only the text reaches Ida. Test: a stand-in
  recognition in the café journey.

## 13 Dec 2026, 19:05: the order board after Sisi's second reference
- Taller village notice board (about 42 x 48): red tiled roof in brick rows with a light rim, a wall of uneven planks in
  three browns with dark seams, posts with a crossbar near the ground, leaves climbing; today's three slips among old notes
  pinned at angles; lantern under the right eave. Hit box and `__ordSpot` follow the new size.

## 13 Dec 2026, 19:00: the veg loop, more logical
- Sisi: "make the whole flow more logical and fun". Sowing: with more than one empty plot the seed menu asks "This plot" /
  "All N empty" (remembered per device; first round always one plot); one seed fills the bed, nearest first, as many as you
  can pay. Orders and sowing linked: `ordNeeds()` (10-orders.js); seeds an order still needs (not in crate, not growing) get
  a "For Otto" tag in the person's colour. Harvest says "+1 Radish for Otto (2 / 4)" or "Otto's order is ready!". The crate
  keeps what open orders need ("4 kept for Otto"), "Sell 3", and "Sell the rest"; `vgSellAll(k, n)` sells a number.
- Tests: veg journey checks the choice and sowing a whole bed.

## 13 Dec 2026, 18:55: the orders card after Sisi's reference picture
- Chunky wooden frame (border image with grain, light edges, a nail per corner), a plank sign "Orders" on its top edge,
  warm planks inside instead of cork; parchment notes in three tones (cream, yellow, pink) with curled corners and round
  blue, red, yellow pins; name with a thin line in its colour; vegetable with "×4", "0 of 4" and a bar of one step per piece;
  coins on a small tag at the bottom; the bonus on a nailed parchment strip ("All three today: +25 more."; the second
  sentence only on wider screens; done: "All done! New orders tomorrow."); close button a paper square on the corner.

## 13 Dec 2026, 18:40: the orders card, Sisi's list
- Fine cork (1-pixel crumbs, 2 px each) in a slim wooden border image with grain and light edges; "Today's Orders" right on
  the cork (no plank); notes with a folded corner and a soft pixel shadow; small round red, green, blue pins with a highlight;
  portraits 4x (phone 3x) without the white sticker frame; each vegetable centred with "2 / 3" under it ("×3" when done or
  visiting); coins with more contrast, at the bottom of every note; daily bonus as a three-step bar with "+25"; the close
  button sits on the frame's corner in wood. Ready: a short "Deliver" tag hangs under the note (no wrapping).

## 13 Dec 2026, 18:30: the order board in the garden, less spartan
- Sisi: the board "looks a bit spartan". Now a village notice board: tiled roof like the cottage's (snow in winter), cork in
  a wooden frame, three slips in paper tones, each with a pin in its sender's colour and a dot of the wanted vegetable; an
  open slip lifts its corner now and then; a lantern under the right eave lights at night (small light on itself and a pool
  on the path); flowers at the posts, holly while it snows; bunting when all three are delivered. Ready to deliver: the pin
  turns into a blinking gold one. Hit box grown to the new size. Vera: fixes applied (glow off the slips, holly, gold pin).

## 13 Dec 2026, 18:15: resend checked
- Sisi got no resent email. Supabase auth logs: both resends (17:55, 18:06 Berlin) reached /otp with status 200 and were
  handed to Resend (smtp.resend.com, garden@sisi-liu.de) in ~1 s, so the button works; delivery is after Supabase
  (Resend log, iCloud spam or Mail threading: every email has the same subject).
- Fix: when Supabase refuses a send that comes too soon, the card said "New code sent!" anyway; now "Not sent yet." /
  "Try again in a minute.". Mock: `window.__otpErr` makes signInWithOtp fail; journey tests both resend outcomes.
- Open: subject with the code ("{{ .Token }} is your code for Sisi's Garden") so each email stands alone; waits for Sisi.

## 13 Dec 2026, 18:10: login copy in short lines
- Sisi: every sentence on one line at phone widths, short standalone phrases. All login messages go through `gSay(...)`:
  one `.gl` line each, nowrap, a whole pixel smaller only if a line doesn't fit (none needs it at 320 px). New copy:
  "Enter your email." / "I'll send you a code."; after resend "New code sent!" / "Use the latest code."; under the button
  "Check your spam folder." / "Resend code in 58s" (ready: "Resend code"); footer "Change email"; errors e.g.
  "That code didn't work." / "Check it or resend.", "Enter all 6 digits.". Phones up to 360 px get less side padding.
- Test: the sign-in journey checks that every line fits and the new footer and help texts.

## 13 Dec 2026, 17:45: login code 6 digits, envelope in the game's colours
- Checked: Supabase sent 8-digit codes, but the card started with 6 boxes and sent 6 typed digits on its own after 0.9 s,
  so a short pause meant a wrong code. Sisi wants fewer digits: 6 (the shortest Supabase allows). `CODE_LEN` in
  `bridge.js` drives the boxes, the input limit, the auto-send (as soon as the code is complete) and the check ("The code
  has 6 digits."). The verifyOtp/signInWithOtp calls are unchanged. Supabase's "Email OTP Length" must be 6 too.
- Envelope: Sisi's picture with every pixel kept, colours moved onto Garden 72 (ink outline, paper and skin creams, rose
  heart, lawn greens), 99 x 72 instead of 132 x 96, drawn as pixel art (no more WebP photo).
- Code step calmer: even 20 px gaps, warm shadows on boxes and button, the help text in two lines. Vera: fixes applied
  (readable countdown, even gaps). Later: on phones the card's top edge cuts the roof, sunflower and slide behind it.
- Supabase: "Email OTP length" set to 6 (Sisi in the dashboard). Email templates "Magic link or OTP" and "Confirm sign up":
  the line "keep your projects watered" removed (Sisi: no longer fits the game). The templates live only in Supabase.
- Tests: sign-in journey checks 6 boxes, no auto-send before 6 digits, the "6 digits" message and auto-send at 6;
  the mock's code is 123456.

## 13 Dec 2026, 17:30: faster sessions
- Sisi: prompting felt slow. `CLAUDE.md` cut from 34 KB to 20 KB: only the rules that hold today; the full old file is
  `docs/HISTORY.md`. `docs/LOG.md` keeps 11 Dec onwards (259 KB -> 38 KB), the rest is `docs/LOG-archive.md`.
- Testing by size: a wording or style change runs only its own journey; `--quick` for features or a batch.
- New LOG entries go on top again (some 13 Dec entries were added at the bottom).

## 13. Dez 2026, 13:13 (Team-Session: der Springbrunnen friert zu)
- Spielersignale: zum ersten Mal seit dem 7. Dez gelesen (`curl` aus der Shell kam durch). Schritte neuer Spieler: in den
  letzten 14 Tagen **keine einzige Zählung** (`days` leer), Abstimmung leer, Ideen 0. Orte (Eintritte pro Tag, Web):
  12. Dez Handy Wald 8, Café 7, Garten 6, Spielhalle 5, Besuch 2, Insel/Gedanken/Fotobox/Haus je 1; Computer je 1 in
  Garten, Spielhalle, Wald, Café. 11. Dez Handy Garten 6, Café 5, Wald 3, Spielhalle 1. 13. Dez bisher Handy Café 2, Wald 2,
  Garten 1, Spielhalle 1. Die Orte kommen also an; dass gar kein Schritt gezählt wurde, heißt entweder keine neuen Spieler
  seit zwei Wochen oder die Schrittzählung (`__play.ev`) ist kaputt. Nicht geklärt, steht auf dem Board.
- Gespielt (eigener Build, Dezember, Handy und Computer): alle Orte laden ohne Fehler; Sisis Auftragsbrett und Gartenlevel
  von heute Vormittag sind drin. Aufgefallen: der Springbrunnen sprudelte offenes Wasser mit Spritzern über dem
  zugefrorenen Pool (Veras Später-Zeile von gestern).
- Gebaut und live: im Dezember ist der Springbrunnen zugefroren (`drawFountainIce` in `02-draw.js`): kein Strahl, keine
  Spritzer (`13-loop.js`), Eis in Becken und Schale in den Farben des Pools, Schneehaube auf der Schale, Eiszapfen in
  verschiedenen Längen unter ihrem Rand, Schnee auf dem hinteren Beckenrand, ein Glitzern nach dem anderen. Rest des
  Jahres wie bisher. Nichts gespeichert, Portal gleich.
- Wald: eine Elfe, die vor einem Busch oder der Liane steht, lässt sich jetzt antippen (der Tipp auf die Elfe kommt vor dem
  Ding dahinter, nur Tiere gehen vor). Die Reise „elves“ liest die Stelle vor jedem Tipp neu und tippt bis zu dreimal
  (Elfen schweben weiter); gestern fiel sie unter Last zweimal durch.
- Vera: „ship“ in Runde 1 (Kleinigkeit für später: links mehr Schnee auf dem Rand als rechts). Ihr Rundgang (Café-Terrasse
  im Dezember): Tulpen und Rosen blühen im Schnee, der Sonnenschirm offen, das Gärtchen rechts eine flache grüne Kiste,
  eine linealgerade Kante zwischen Terrasse und Wiese, am Computer gleichmäßig verstreute Büsche und Steine. Bestes: der
  Bistrotisch mit gestreiftem Schirm und Kreideaufsteller. Backlog (Café ist Sisis Entwurf: vorher/nachher zeigen).
- Tests: „pool ice“ prüft jetzt auch den Brunnen (Sommer: spritzt; Dezember: gefroren, keine Spritzer). `test/shots.py` hat
  die Ansicht garden-fountain. Schnelltests ALL PASS vor dem Push; volle Reihe danach ALL PASS (97 Reisen, keine erst im
  zweiten Anlauf, auch „elves“ nicht).

## 12. Dez 2026, 13:13 (Team-Session: der Pool friert zu)
- Spielersignale: wieder nicht gelesen (der Abruf von `play?stats=1` wartet auf eine Erlaubnis, die unbeaufsichtigt
  niemand gibt; 6. Tag). Keine Zahlen, keine Stimmen.
- Gespielt: alle Orte laden auf Handy und Computer ohne Fehler. Volle Reihe auf dem heutigen main (Sisis Neandertaler,
  Café Puck, Spielhalle, Laufen mit Schwung): ALL PASS (91 Reisen, „D seesaw two“ erst im zweiten Anlauf).
- Gebaut und live: im Dezember ist der Pool zugefroren (`drawPoolIce`, `poolIce`, `onIce` in `02-draw.js`). Eis statt
  Wasser, kein Schwimmring, die Ente steht auf dem Eis und gleitet langsam hin und her (dreht vor einem um), Wehen in den
  unteren Ecken, Schnee auf Beckenrand und Sprungbrett. Man läuft hinein statt zu springen und rutscht nach dem Loslassen
  weiter (Beschleunigung x0,35, Reibung x0,16 auf Sisis neuer Schwung-Bewegung von heute Vormittag); ohne Taste gleitet man
  stehend. Sprungbrett und Doppeltipp-Sprung sind im Dezember aus. Nichts gespeichert, Portal gleich.
- Vera: Runde 1 „fix“ (Wehen wie Aufkleber, nackter Beckenrand, flaches Eis, Ente unter den Füßen), Runde 2 „ship“.
  Später-Zeilen: der Springbrunnen sprudelt offenes Wasser über dem gefrorenen Pool, Schnee auf dem weißen Sprungbrett
  unsichtbar, ein Glitzer neben dem Entenschwanz (Backlog).
- Veras Rundgang (Wohnzimmer): Weihnachtsbaum steht auf der Topfpflanze, Sommerwiese im Fenster, weiche Lichthöfe, Schrank
  verschwindet in der Wand, am Handy ein kleiner Raum im Dunkeln. Backlog.
- Tests: neue Reise „pool ice“ (Sommer: Tipp in den Pool, man schwimmt; Dezember: man läuft aufs Eis, kein Sprung, und
  rutscht mehr als 2,5-mal so weit wie auf dem Rasen). `test/shots.py` hat die Ansichten garden-pool und garden-ice.
  Schnelltests ALL PASS vor dem Push. Volle Reihe danach (93 Reisen): alles grün außer „D/P elves“ (zweimal um ca. 13:50,
  allein um 14:05 grün; hängt an der echten Uhr, der Pool berührt den Wald nicht). Auf dem Board mit vermuteter Ursache.

## 11. Dez 2026, 13:13 (Team-Session: Waldbeeren in die Kiste)
- Spielersignale: wieder nicht gelesen (der Abruf von `play?stats=1` wartet auf eine Erlaubnis, die unbeaufsichtigt
  niemand gibt; 5. Tag). Keine Zahlen, keine Stimmen.
- Gespielt: Sisis Gemüsegarten von heute Vormittag funktioniert auf Handy und Computer, alle Orte laden. Volle Reihe auf
  dem heutigen main grün bis auf „P cafe“ unter Last (allein grün). Aufgefallen: Im Wald gepflückte Beeren landen im
  Beutel und nichts nimmt sie je ab, eine Sackgasse im Kreislauf.
- Gebaut und live (Forest Phase 2, „sell berries“, Sisi am 4. Dez entschieden): die Waldbeeren liegen zu Hause in der
  Gemüsekiste und werden dort mit den Beeren vom Busch verkauft („Berries ×15“); Verkaufen leert sie auch im Waldbeutel
  (`vgCrateB`, `vgForestB` in `10-veg.js`). Beim Pflücken sagt die Blase „+6 berries / for your crate“. Sprechblasen
  dürfen jetzt Zeilenumbrüche haben und sind dann so breit wie die längere Zeile (`white-space:pre-line`). Solange die
  Münze über der Kiste wippt, liegt das Gemüse links und rechts von ihr. Keine neuen Daten, nichts geht nach außen.
- Vera: Runde 1 „fix“ (Blase schief: Box breiter als der Text), Runde 2 „fix“ (Beere, Karotte und Münze stapelten sich
  zu einer Kerzenform), Runde 3 „ship“. Später-Zeilen: Münze berührt den Fuß der Vogelscheuche, Beeren-Sticker sieht
  aus wie Erdbeere/Tomate, Gemüse auf der Kiste ohne Tintenrand (Backlog).
- Veras Rundgang (der neue untere Garten): Pflanzen kleben oben in den Feldern, der Teich blüht im Dezember, die Hecke
  wirkt wie ein Klebeband, Zaun und Schneeränder unruhig, zu viele Funkel. Bestes: der Teich mit dem Steg. Als Frage an
  Sisi (ihr Entwurf von heute).
- Werkzeug: `build.py` bricht bei einem Syntaxfehler in den Spieldateien ab (`node --check`); heute hatte ein Kommentar
  eine schließende Klammer geschluckt und der Build sagte nichts. `test/shots.py` nimmt mit `INDEX=` einen anderen Build
  (das „Vorher“ ohne stash) und hat neue Ansichten: garden-veg, crate, crate-card, forest-pick.
- Tests: Reise „veg“ prüft Waldbeeren in der Kiste, die Karte, den Verkauf und die gespeicherte Waldzeile
  (`__forestBerries`). Schnelltests ALL PASS vor dem Push („D add+water“ erst im zweiten Anlauf, bekannt). Volle
  Reihe nach dem Push: ALL PASS (88 Reisen; „D seesaw two“ erst im zweiten Anlauf).

## 11 Dec 2026, morning: menu stickers, eating, a cleaner café, tips
- Sisi: (1) "I liked the stickers on the menu": each line of the printed card has its little pixel sticker again
  (`CF_ART`, `.cfmst`, one fixed column so the names line up). (2) "when you get your food your character should eat or
  drink it": every 7 s a bite or a sip, the item against the mouth, food bitten from the right with a 1-px notch, a drink
  going down in the cup; after 5 the empty cup or plate for a moment, then gone (`cfEat`, `cfHand`, `cfItemLeft`; `cfHeld.at`).
  Others see it from when their game saw the treat; residents loop. (3) "muddy, better colour code": floor a calm middle
  walnut (two wide boards per tile, seams one step darker), the front counter cream panels with a marble top and brass
  rail (not green, Sisi's earlier no), the rug clear rose with a sage band and cream border. All Garden 72.
  (4) "tip like in the 21st century": tapping a line opens the card reader: No tip, +1, +2, +3 (no tip a button like the
  others, never smaller). The tip goes to Ida, she thanks you; the total stays in the browser (`garden-ida-tips`) for her
  later lines. Not sent to the server yet (npc-mem would need an `order` field for tips and a redeploy).
- Vera: floor too dark/stripy, bite at chest height, tip card a stock pop-up with a double frame and the auto ×: all fixed, ship.
  Her later note: print the tip options on the sheet (outline only, no fill).
- Tests: "cafe menu" checks the stickers, the tip screen (fits, tip paid, Ida thanks), sip, emptying, gone
  (`__cafeEatSkip`, `__cafeTips`); "cafe gift" picks No tip.

## 11 Dec 2026, morning: café furniture finished
- Sisi: "many pieces in the café don't look finished, the pixels are rough". Redrawn in `03-cafe-art.js` (and the tables in
  `03-cafe.js`) with new helpers: `cf3Oval` (one clean outline round an oval, light top left, shade bottom right; no more two
  ellipses laid over each other, which made lumpy rims), `cf3Spr` (small sprites from letter rows), `cf3Box`.
  Espresso machine (chrome, brass band and rail, gauge, two group heads with walnut handles, drip tray), grinder with a bean
  hopper, gooseneck tap, jars, shelves with lit boards, outlined cups, tea tins, glasses and plates; the cake vitrine with a
  walnut base and every cake its own outlined sprite (layer cake, chocolate cake, berry tart, macarons, cupcakes, croissant);
  bar stools (round foot, iron column, brass ring, cognac cushion with its side); coffee table (warm cream top, walnut frame,
  tapered legs, stretcher); round marble tables (vein, rim, iron column), teapot with spout and lid, cakes on closed plates,
  small cups on the table for two; long table in three oak planks with seams, a solid runner with a red border, turned legs;
  floor lamp with a pleated shade; darker walnut water sideboard; round rugs as a calm field with one cream band (no dotted
  ring); the long rug's medallion is gone (it peeked out between the chairs).
- Vera: fix (coffee-table veins read as crumbs, runner dashes, plain white round tops, teapot like a tablet, sideboard lost on
  the floor), fix (table for two: big mugs), then ship. Her later notes: the upper shelf is bare in its middle and right
  sections; saucers of the small cups could sit closer.

## 11 Dec 2026, 08:45: no wall clock in the café
- Sisi: "Uhr im Hintergrund weg". The clock on the back wall is gone, and with it Fritz the cuckoo (5 little finds now).
  Open with Sisi: desktop café layout (my suggestion: one step bigger on desktop, view glides up and down like on phones).

## 11 Dec 2026, mid-morning: a simpler café
- Sisi: "the chairs look too complex, maybe the whole café too refined". The garden is big calm fields with a few clear
  things; the café had a pattern on almost every surface. Simplified: every chair is a plain honey frame with one sage seat
  and back like the settee (no rattan weave, no nodes, no three colourways; `CF3_WEAVE` keeps its shape, all one colour);
  the wall behind the bar is one flat sand step (no tile grid; Vera: cream melted into the cream counter); the long rug is a
  rose field with one cream border (no zigzag, stars, fringes); both round rugs are gone (`cf3RoundRug` removed); the shelves
  under the bar keep only cups and tins; the daylight patches (`cafeDaylight`) are off (Vera: the pale wedges read as glitches).
- Sisi chose this version from a side-by-side. Vera: fix, then ship. Later: a slightly darker band at the far right of the
  sand strip; check that beige avatars stand out on the sand.
- Direction for the café from now on: simple like the garden. Fewer patterns, flat fields, few clear objects.

## 11 Dec 2026, 10:00: the café's sky like the garden's
- Sisi (phone screenshot): "the sky looks odd, I don't want horizontal bars slapped on top of each other". `cafeHorizon`
  (03-cafe-yard.js) drew four flat blue steps and a pale grey mountain range. Now the garden's sky: one smooth gradient row
  by row (same colours and curve as `drawBGIn`), a small cloud bank whose tops peek over the hills; no flat haze band, no
  mountains. Village, windmill, hills, treeline and drifting clouds stay.
- Vera: fix (cloud band's straight edge, title on white cloud), then ship. Later: one puff can still sit behind the "C" of
  "Café" as the clouds drift.

## 11 Dec 2026, 10:20: gnomes off the vegetable crate
- Sisi: in André's garden a gnome hid the crate with his harvest. The first two gnome spots stood on the crate and the bed's
  edge; now left of the pond and right of the path ([24,522],[140,458]); the third stays. Hooks `__decoOwn`, `__avAt` for screenshots.

## 11 Dec 2026, late morning: the vegetable garden comes to the front
- Sisi (yes to my plan 1-3; place: right of the gate): the bed left the bottom-left corner. Behind the hedge, right of the
  gate, a fenced vegetable garden (`VZONE`): up to three raised beds of six plots (`VBEDS`, 18 plots in the row, `n` = beds
  built). You start with one; the next is a roped-off lot with a price sign (60, then 150 coins, `VBED_COST`, `openVegBuild`).
  Fence on the path side open at each lane, on the forest side and below; the hedge is its top. Inside on the right:
  scarecrow, a bigger crate, watering can, berry bush. Ripe plots: one sun-yellow star on the plant, then the other.
  "3 ripe" with a carrot sticker beside the coins (`#ripe`, `vgRipeN`); a tap walks you to the first ripe plot.
- Moved for it: the washing line (to-dos) down left (row 2 in front of the hedge, left of the gate), the seesaw below it
  (you walk round the plank now, `gGo`), grill and bucket, the forest path and sign 10 px lower, gnome, bench, bird,
  bubble-blaster crate, zoo spots. Grill opened from the path side.
- bridge.js `vegDoc` keeps 18 plots and `n`. Old rows: their six plots are bed 1.
- Vera: fix (pileup at the bottom fence, props floating outside, twinkle like dust), then ship. Tests: veg (18 plots, beds 1),
  first round ("behind the hedge").
- Next (agreed with Sisi, not built): Ida orders vegetables from you each day.

## 11 Dec 2026, 13:00: a calmer terrace
- Sisi (phone screenshot): the terrace in front of the café looks busy. Simplified: big plain slabs in one pale stone (no three
  shades, no moss; the joints stop at the kerb); gone are the string lights and their posts (`drawStringLights`, `CF_POSTS`),
  the two foot pots (`drawFootPots`), the rose arch, the bird bath, the stepping stones (`CF_STONES`) and the scattered
  wildflowers, lavender, clover and daisies of the little garden; its front edge is the terrace's plain kerb; two rose bushes
  framing the bench (`CF_ROSES`); the café's lawn tile has no single-pixel flowers any more (Vera: crumbs). Parasol table,
  chalkboard (the menu), Gerald the bay tree and the bench stay: things you use or find.
- `test/shots.py` has a new place `cafeterr` (the avatar on the terrace, the view down there).
- Vera: fix (lawn specks, joints poking below the kerb, a lone rose), then ship. Later: a slightly darker green strip under the
  kerb (the house's shadow plus the yard) reads like a second ledge.

## 11 Dec 2026, 14:30: a low hedge instead of the picket fence
- Sisi: "Zaun sieht hässlich aus". The vegetable garden is now edged by a low clipped box hedge in the big hedge's greens
  (`vgHedgeSide`, `vgFenceBottom`), open on the path side at each lane; snow on top in winter. Walking rules unchanged.

## 11 Dec 2026, 15:00: the beds like Sisi's reference
- Sisi sent two pictures of a lush pixel kitchen garden ("Sollte eher so aussehen"). The beds are redrawn after them: a deep
  wooden raised bed seen from the front (lit back plank, side planks, a tall front board with grain, joints and corner posts),
  warm tilled soil in two ridges per row of plots; the crops in the beds are new, fuller sprites (`VEG_BED`, `vgBedArt`):
  a row of three small plants per plot, two cabbages or two staked tomatoes, one pumpkin with vines; a sprout and a young
  leafy plant while growing. Like the reference, the plants have no ink line: their outline is the darkest step of their own
  ramp (deep green leaves, dark brown roots and fruit). A deliberate exception to LOOK rule 1, only for the crops in the beds.
  Cards and crate keep `VEG_ART`. Snow only on the front rim in winter.
- Vera: fix (radish and carrot tops ran into one hedge, snow specks between leaves, pumpkin leaves too pale, a stub), then ship.
- Later (14:55): Sisi on her phone, "irgendwas an der Ansicht stört mich bei den Beeten". The empty bed read as a dark box
  next to the flat flower beds: near-black outline, a 7 px front wall, full-width stripes. Three versions side by side; Sisi
  chose B: the flower beds' brown outline and soil (#6a3f27, #8f5a38), a light back rim, a low 3 px front board, two short
  furrows per plot with gaps between the plots. The plants are unchanged.
- Later (15:10): Sisi: "sieht immer noch amateurhaft aus, bisschen too squeezed alles". The vegetable garden stands open on
  the lawn like the flower beds now: no low hedge round it (Sisi chose "ganz offen" over "mit Hecke" from a side-by-side),
  the watering can and the carrot sign are gone, the next bed's lot is only four short pegs and its price sign (no dotted
  string). Scarecrow, crate and berry bush stay. VZONE still keeps wild patches out; VLANES/VGATE are unused now.

## 11 Dec 2026, 16:00: a taller garden with zones
- Sisi: "the whole garden looks pretty crowded"; nothing goes, arrange it better; yes to a taller garden. WORLD_H 570 -> 700.
  Zones top to bottom: home, her plants round the fountain (the pool left them), a play lawn (pool right, seesaw left),
  the hedge (356 -> 446), flower beds and washing line left, vegetable garden right (+90), pond, jetty, grill, bucket,
  bench, flamingo, gnome, reeds, the forest gate and its edge trees (+130). Zoo spots, lanterns, deco spots, peers' y
  clamp, the skills jump, the "My skills" sign moved with them. Old bed positions are read 90 px lower (`bedY`).
- Vera: fix (a dead lawn band under the fountain, the scarecrow's hat on the hedge, the board near the edge), then ship;
  the play lawn went up 18-36 px, the scarecrow to the veg garden's lower right corner, the board is 6 px shorter. Her
  washing-line note was skipped: in Sisi's garden her flower bed stands there. Later: the first-round tip covers the gate.
- Tests: fishing taps the pond at its new place, the seesaw's "tap the grass" spot moved. A pool further left blocked the
  first round's walk to the bed (the straight way down passes x 140): keep the pool's left edge at 150.

## 11 Dec 2026, 16:40: no more project tracking, plants you sow
- Sisi: "the project tracking idea should go everywhere; I still want to sow single plants and watch them grow; skills and
  project tracking logic out". Her choices: plants grow on their own after sowing (watering only speeds them up), the old
  project plants and the Mandarin bed disappear from the garden (data kept, nothing deleted), skill beds go entirely, the
  washing line with to-dos stays.
- New `10-flora.js`: seed card (14 kinds from the old plant art, sorted by price), sown at the free meadow spot nearest to
  you, real-time growth, watering takes a third off the time left (every 30 min), two taps pull a grown one up, max 10. Own
  row `gardens/<uid>/x/flora` (bridge `__flora`), public; visitors only look.
- `projects()`/`skills()` return []: labels, water bubbles, flies, edit cards and beds are gone with them. + Add offers "Sow a
  plant" and "Add To-Do"; Help text and coins line rewritten; Ida no longer gets project names; the compost bin only says
  "Good soil in the making". Fresh sprouts got two clear leaves on a smaller mound (Vera).
- Tests: "add+water" -> "sow+water" (core), "edit+delete" removed, "visitor read-only" rewritten for sown plants; the device
  sync journeys read the saved data through `__homeCodes` and save through `__saveNow` instead of watering a project.
- Vera: fix (card footer cut, crumb-like seedlings), then ship. Open: grown plants bloom in December next to snowy trees
  (a winter look for them, later); the white Cloud tree icon is faint on the cream card.

## 11 Dec 2026, 16:45: texture filtering on purpose
- Sisi (gamedev-cheatsheet "texture filtering"): pixel art nearest, photos linear. `01-core.js` makes every `drawImage` and
  `createPattern` nearest (a canvas forgets `imageSmoothingEnabled` when resized); photos opt in with `ctx.__photo=true`
  (the booth camera and its strip). CSS: every `canvas` is `image-rendering: pixelated`; `img.photo`, `.photo` smooth
  (book covers are plain <img>, smooth by default). No mipmaps in a 2D canvas; integer scaling stays as before.

## 11 Dec 2026, evening: Neanderthals in the forest
- Sisi: "Im Wald sollen so Neandertaler rumlaufen". `10-cave.js`: a family camps in the open upper meadow (fire ringed
  with stones, smoke, a lean-to of a hide over crossed poles, three logs). Arn (tall, black beard, club), Bela (rose hide,
  long red-brown hair, a basket of berries), Kiko (a child, green). They walk between stops by the town clock (the same
  for everyone), sit at the fire, sleep there under furs at night (one Z at a time). Tap: a gesture and a few words
  (friendly, never mocking). Not darkened at dusk, like the avatars. Nothing stored, nothing sent.
- Vera: three rounds (three brown bears, sleepers like logs, the Z), then ship. Journey "cave".
- Ideas for later: trade berries for a flint spear tip, Kiko follows you around, they join the residents' lines.

## 11 Dec 2026, 17:15: sleepers as people, and forest elves
- Sisi: the sleeping Neanderthals "look weird": they are now their day sprite laid on the back (a quarter turn, on the grid),
  head to the fire, fur to the chin; Arn sleeps clear of the log.
- Sisi: "sometimes forest elves". `10-cave.js` (ELF_*): in about one town hour in three and every dusk, 2-3 tiny elves (leaf
  hood in green, teal or rose, pointy ears, a soft mint halo, a trail of mint sparkles) drift round the clearing and meadow;
  shy (vanish in a puff within 30 px, back 7 s later); tap from afar: a gesture, once a day three coins (`garden-elf-day`).
  Same for everyone by the clock. Vera: halo, bubble tail, sparkles fixed, then ship. Journey "elves".

## 11 Dec 2026, 17:40: a prettier campfire
- Sisi: "Lagerfeuer schöner gestalten". Round stones lit from the fire, an ember bed under two crossed logs, flames from three
  flickering tongues (white-yellow heart, orange, red edge, 10 fps), orange sparks, smoke; a warm amber pool of light only
  at dusk and night. Vera: ship after the light fix.

## 12 Dec 2026, 01:10: shaggier cavefolk
- Sisi sent pixel-caveman inspiration (a big shaggy mane, chunky, hunched, a club). New sprites (`CV_ART`, 20 wide, drawn
  new, no copy): a mane of hair and beard round a small face with a heavy brow, bare arms, a spotted hide wrap, bent legs,
  bare feet; Arn a leopard-spotted hide and a bigger club, Bela long hair and a rose hide, Kiko small and green. Walking bobs
  the body and lifts a foot. Asleep: the same sprite on its back under a rounded fur mound.
- 01:15 Sisi: "Frau sieht weird aus": Bela redrawn: a soft face without ink lines round it, long wavy hair, a bead necklace, slimmer.

## 12 Dec 2026, morning: the arcade hall gets a room
- Sisi asked what to improve ("looks like a storage room in the dark"), then "jo". Visual only (side place: fixes only):
  the back wall runs up to a beam with lights on wires and a dark ceiling with more beams and vents above; panels, a
  wainscot, a pink neon trim and a cyan neon skirting; side walls out to the screen edges with a violet neon line; the neon
  pictures hang on dark boards; a quiet carpet of small neon clusters inside the walls only; stronger screen light on the
  carpet; the sofa is a padded waiting bench with a neon edge; the way out is a doormat under a lit EXIT board (no boxed
  Exit prompt). Machines kept their places. Vera: two rounds, then ship.
- 08:55 Sisi: "die Punkte auf dem Boden sehen komisch aus": the carpet shapes are gone, the calm tiled floor stays.
- 09:15 Sisi: "Automaten zu eng". The hall is 40 px taller (ARH 360), the white candy cabinet moved from the crowded back wall to the right wall (`arShift` draws a machine somewhere else), the love tester stands a little further right, and everything below the middle row moved down with gaps between. On short screens the view follows you (hook `__arcAt` for tests).

## 12 Dec 2026, 10:30: acceleration and friction
- Sisi (gamedev-cheatsheet "acceleration and friction"): walking has a velocity now (`av.vx/vy`, `13-loop.js`). With the
  keys: it moves toward input x top speed, full speed in ~0.15 s, a stop in ~0.1 s when nothing is held, braking twice
  as hard when the input turns against the way you go, both rates halved when swimming (no air control here: hops, jumps
  and flings follow their own curves). Tap-to-walk: only the speed ramps, the heading follows the planned path (the paths
  are made for sharp turns); it brakes in time for its target and stands still at the end; blocked right in front of the
  target counts as arrived. Anything that puts the avatar more than 3 px elsewhere in one frame stops it dead.
- Tests: hooks `__avPos`, `__arcAt`; arcade tests walk up first (the taller hall makes the view follow you).

## 12 Dec 2026, 10:30: Café Puck, a name you can always read
- Sisi (iPhone screenshot): "Nenn es Café Puck", the name should always be easy to read, and "zentral". The café is Café Puck
  everywhere (title, map, menu card, friend pages, invites, admin, Ida's prompt in functions/agents: needs a redeploy);
  the house cake is "Puck au chocolat" (key stays 'mukatz au chocolat', orders and memories keep working).
- The title over the roof: cream with a dark brown rim one art pixel all round plus a drop below, so it reads on sky, clouds,
  hills and hedge; both lines centred on one axis (no stagger like the garden's). The C stays open (font change of 11 Dec).

## 12 Dec 2026, 11:05: Ida's cloth on the table
- Sisi (iPhone screenshot): "Ida putzt da nicht richtig auf dem Tisch sondern Lappen ist in der Luft". At the long table the
  cloth went round beside the table's end, at the round tables it sat on the far rim. Each trip in `IDA_TRIPS` now has `w`
  (the middle of the spot on the table top) and `a` (how far it goes to and fro); `idaCloth` circles there and her arm
  reaches it. She stands 3 px closer to the long table's end. The bar wipe is as before.
- `test/shots.py` has `ida-wipe0..3` (extra shots: Ida mid-wipe at each table) to check this by eye.

## 12 Dec 2026, 11:50: the forest on the phone, tidied
- Sisi (iPhone screenshot of the forest, "Was hier besser machen", then "Alles fixen"):
  - The bag is no white box with three thin spears any more (they read like sliders): outlined text without a box in the coins'
    row, right after them (`.hud.l`: bottom row on phones, top-left row on computers): one spear and the number left today,
    berries, a round ham with a rind, a small pale rabbit leg. Add and the ripe chip are hidden in the forest (`body.inforest`).
  - Online: on phones only a round pixel dot and the number ("1online" was squeezed); computers keep "1 online". The dot is a
    small pixel sprite now (Vera: the square looked like a checkbox).
  - The camera keeps you a little below the middle (`wdLead`): more clearing and meadow ahead, less dense wood behind.
  - Life in the clearing: three robins hop and peck, fly up when you, an animal or a spear come close, land elsewhere
    (`wdBirds`, asleep at night); berries on unpicked bushes glint now and then.
  - Winter: small flat snow drifts on the floor too (own random, so the forest's layout stays).
  - No tree in or right behind the fallen log, no toadstool half inside a trunk or under a crown (filtered after placing,
    the rest of the forest stays where it was).
  - Two wordless signposts (`WD_SIGNS`): campfire with an arrow up to the meadow, waves with an arrow left to the stream.
- Vera: three rounds (dot, drifts, two different meats, snow inside the signboards, air before the numbers), then ship.
- Tests: map+island checks "1" on phones. "seesaw two" failed twice inside the quick run under load, passes alone (flaky).

## 12 Dec 2026: Neanderthals drawn like everyone else
- Sisi: "Die Höhlenmenschen sehen komisch aus" (chunky 20 px sprites beside slim residents). Arn, Bela and Kiko now use the
  game's own avatar figure (`CV_LOOK` in `10-cave.js`, `drawAvatar`): spotted fur hide, bare feet (new feet kind 'bare' in
  `02-draw.js`), wild hair tufts, Arn's beard and club, Bela's beads and basket, Kiko child-sized like Pia.
- Sleeping: the furs are body-length with a fold and spots on the hem (Vera: no "cookies", no accidental faces), same hide colour.
- Sit stops moved in front of the logs, Kiko's play stop clear of the lean-to, Arn a little further from the fire. Vera: ship.

## 12 Dec 2026 (later): Neanderthals back to the shaggy style, drawn on purpose
- Sisi: "Der Stil davor war schon besser, nur nochmal etwas mehr intentional". The avatar-based version is gone again; the
  shaggy sprites (`CV_ART`) are redrawn: the game's eyes (2x2, white glint), blush and mouth like the residents, light from the
  top left; Arn a leopard hide with spots in a regular grid, beard with a mouth, club; Bela a fawn hide with a stitched hem
  and beads; Kiko a leaf skirt. Palette chars w, p, m, y in `cavePal`.
- Asleep under one fawn hide with a tufted edge and stitching at the foot. Name tags only while one of them speaks. Vera: ship.

## 13 Dec 2026: squash and stretch, taps are remembered
- Sisi picked two ideas from gamedev-cheatsheet. Squash and stretch: `sqHit`/`sqDraw`/`sqDrawK` in `12-juice.js`, pixel-true
  (the picture is drawn once, rows and columns doubled or dropped, nearest; never a smooth scale). A sown plant or vegetable
  pops up, watering and fertilizer give a small squash, the berry bush bounces when picked, a harvested crop hops in an arc
  into the crate (`vgFly`) and the crate squashes when it lands. `__sq()` lists recent hits for tests.
- Input buffering: a tap while you can't act (sliding, flung off the seesaw, on the liana) is kept (`tapBuf` in
  `08-garden.js`, the canvas tap handler is now `gardenDown`) and carried out when you can, same place, up to 6 s.

## 13 Dec 2026: light and particles from palette colours only
- From Sisi's article on real pixel art ("一套固定的调色板", "光要按几级台阶衰减"): no see-through glows for lights any more.
  `nightLight(x,y,r)` (01-core.js) registers a light each frame; `nightLayer` draws the night with the light cut out in two
  hard pixel ellipses: the night's blue is swapped for a muted lilac step outside and a dark olive-gold step inside (Vera:
  lifting the dark alone made a lime-green rug). Used by the garden
  campfire, the treehouse lamp, the lantern and star plants. In the forest, `wdLightPools` shows the
  less-dark ground layers round the cave fire and under elves at night. The cottage's lamp glows are gone (painted light).
- Sparks at the cave fire: at most two, 2 px, yellow, orange, red; smoke three solid drifting puffs (3x3, 4x4, 5x4). Animals keep
  clear of the cave fire. Vera: ship.
- Particles: sparks shrink and cool yellow, orange, red; smoke is stepped solid puffs; small things thin out in a checker tied
  to the world (`RD`, `rdOn`) instead of fading with alpha. Shadows and the night tint itself still use alpha (next step).
- The smoother camera from the same article was not done: drawing the world smoothly while you move in whole pixels makes you
  shake against the screen, which is the flicker Sisi had on 8–9 Dec. The view keeps moving with you on whole pixels.

## 13 Dec 2026: the arcade in order, no dance floor
- Sisi: "Automaten stehen verstreut" -> two rows and an aisle; "Tanzfläche weg". The dance machine, its pad and dancing are gone
  (presence `dn` always 0). Back wall under PLAY: bee, co-op (with stools), wall screen, love tester and now the white candy
  cabinet; Four in a Row in front as the one centrepiece. Left row: capsules, easel, claw, two pinballs, sofa. Right row:
  side cabinet, quiz podium, snacks, photo booth, with even gaps. The middle is free down to the exit.
- On a computer the arcade frames from the PLAY sign down (`roomOrigin`, smaller top/bottom margins). Vera: ship.
- Still open from the same list (Sisi hasn't chosen): less empty ceiling on phones, palette shadows instead of dark
  see-through blots, small neon name signs over the machines.
- Later the same morning (Sisi: "ja + pinballs weg"): the pinballs are gone; every see-through floor blot is now one hard
  shadow in `AR_SHADE`; small neon name signs over the floor machines (`AR_SIGNS`, `AR_SIGN_AT`, 3x5 font `AR_F3`); on phones
  the lit back wall goes up to -84 and carries a HI SCORE board (`arHiScore`) instead of empty ceiling; the left row is spread
  evenly; on a computer PLAY keeps headroom (smaller bottom margin). Vera: ship.

## 13 Dec 2026: the crate card, cleaner
- Sisi: the "Your vegetables" card looked ugly. Now one aligned line per kind (icon, "Carrot ×1", "16 each today"), on the
  right one fixed-width "Sell ● 16" button, a yellow "Sell everything" under the list, a darker short note, and only the ×
  closes (the extra Close link is hidden: `#vegX`). Test hook `__vegFill`. Vera: ship.

## 13 Dec 2026: a real vegetable loop (order board, juicy harvest, buzz)
- Sisi: "Gemüse ernten säen verkaufen more fun, wirkliche game loops im Garten", "von Ida entkoppeln", "Handy soll vibrieren
  beim Ernten". New `10-orders.js`: an order board by the path below the hedge (`ORD_AT`). Every day three orders from Marta,
  Otto, Pia and Leon (never Ida), the same for everyone from the date (`ordToday`): a quick, a middle and a big one, no kind
  twice; they pay about half again what the crate does, all three 25 more. Delivered ones live in the veg row (`o:{d,f}`, also
  in bridge `vegDoc`). The slips blink a gold dot when your crate can fill them, get a green stamp when delivered, a ribbon
  when all three are done. Journey "orders".
- Harvest: a ripe plot is picked the moment you tap it; sometimes a big one (+2 in the crate) or a golden one (sold on the spot
  for 4x: the crop pops up in gold, "+64" floats up in outlined digits, no banner); three or more in a row pay +1 each. No luck
  in the first round or in tests (`__vgLuck` sets it).
- Haptics: `buzz(kind)` in `12-juice.js` (tap, double, win): navigator.vibrate, and on iPhone the switch tick, fired when the
  finger lifts. Vera: ship.
- Ideas not built yet: a garden level with new seeds, care in the beds (thirst, weeds, a crow).

## 13 Dec 2026: garden level and five new seeds
- Sisi: "ein Gartenlevel, das neue Samen freischaltet". Every harvest gives experience (its seed price, at least 2; a big one
  twice), every delivered order a quarter of its pay; kept in the veg row (`x`, also in bridge `vegDoc`). Levels at
  `VG_LV` (30, 90, 200, 380, 650...). Each level opens one new seed: Peas 2, Corn 3, Aubergine 4, Melon 5, Sunflower 6
  (`lv` in `VEG`, also in bridge `VEG_KINDS`); the first nine stay open for everyone. In the bed the new crops use their card
  art with the ink line in their own darkest colour (`bo`).
- The seed card starts with "Garden level N", a pixel bar and the points to the next; locked seeds show a padlock and "Lv N".
  Level-up: "Level 4! Aubergine" over you, eight gold stars, the win buzz. Journey "garden level". Vera: ship.

## 13 Dec 2026: the order board up close
- Sisi: the orders card "doesn't look nice, make it nicer". Now the board itself: cork (`ordCorkURL`, calm 2px marks) in a
  dark wooden frame, a plank "Orders", three pinned paper notes at different heights and paper tones. Each note: the
  resident's face as a white-edged sticker (`ordFace`, from their avatar), name in their colour, why, vegetable stickers with
  ×n and progress in their colour, the pay. A note you can fill bobs with a gold ring and "Tap to deliver"; tapping stamps it
  THANK YOU. No grey buttons; the bonus line is a paper tag. Vera: ship.

## 13 Dec 2026 (afternoon): login card
- The envelope on "Check your email" is Sisi's own design (13 Dec, after a sheet of 100 options): cream, maroon edge, a heart as the seal at the fold, little flower sprigs, redrawn on the game grid at 3 px.
- Fix: a message after the first line (e.g. "the login email did not go out") kept the one-line rule and ran past the card; `codeFlow` drops it now.
- The six code boxes: 40 x 48, 6 px apart with a wider gap after the third (3 + 3), filled ones turn paper-coloured, they shrink to fit on 320 px phones.
- Heading on the code step: "You’ve got mail!" instead of "Check your email" (Sisi).
- The login envelope again, traced from Sisi's picture on its own 33 x 24 grid and cleaned by hand, in her colours: `/*palette:off*/` keeps a line out of Garden 72 (build.py and the palette test skip it; Sisi: "color code Regel erstmal rauslassen").
- Login envelope is now Sisi's own ChatGPT picture as it is (WebP inline, 396 px shrunk smoothly to 132 x 96 CSS px, class photo): only on the login card, never in the game, which stays true pixel art.
- Login code: Supabase sends 8 digits (its length is a dashboard setting, 6 to 10; 4 is not possible). The card now takes 6 to 10 digits, the boxes grow with the code and split in two halves; a whole code (phone suggestion, paste) goes in at once, typed digits after a 0.9 s pause. Text: "We sent a login code to". Sisi may set Email OTP Length to 6 in Supabase.
- Code step line: "I sent a login code to" (Sisi: I, not we).
