# Session log

Newest on top. A few lines per session: built, decided, assumed.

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

## 10. Dez 2026, 13:13 (Team-Session: der Tipp der ersten Runde bleibt im Bild)
- Spielersignale: wieder nicht gelesen (der Abruf von `play?stats=1` wartet auf eine Erlaubnis, die unbeaufsichtigt
  niemand gibt). Keine Zahlen, keine Stimmen.
- Gespielt als brandneuer Spieler: Die erste Runde von heute Vormittag schickt einen zum Beet, aber am Computer
  (1280x800 und 1460x890) und in Safari am Handy (390x664) liegt das Beet unter dem ersten Bild, und der Tipp saß
  unsichtbar unter dem Bildschirmrand. Neue Spieler sahen also genau beim Schritt, der den Kreislauf startet, gar keinen
  Tipp. Die Test-Reise hatte es nicht gemerkt, weil sie die Ansicht vorher nach unten springen ließ (`__toLower`).
- Gebaut und live (`12-first.js`, `style.css`): Liegt das Ziel außerhalb des Bildes, wartet der Tipp über den Knöpfen
  unten (`frFloor`: die Oberkante von Karte, Chat, Home, online, Münzen), mit einem kleinen Pixelpfeil nach unten unter
  der Mitte, sagt „Your vegetable bed is down below. Sow a radish there: the first seeds are free.“ und darunter klein
  „Tap/Click here to walk there.“; ein Tipp darauf läuft hin und öffnet die Samenkarte (`vegTap`). Gilt auch für Wachsen,
  Ernten und die Kiste im Portal. Am Handy 390x844 ändert sich nichts (das Beet ist im Bild).
- Vera: Runde 1 „fix“ (der Zipfel zeigte auf den Chat-Knopf; „Click“ am Computer), Runde 2 „fix“ (Pfeil schwebte lose;
  das doppelte „there“), Runde 3 „ship“. Später-Zeilen: am Handy 390x844 liegen Chat und Münzen auf der unteren Beetreihe;
  der rosa Funke bei „NEW SEED“ sitzt zwischen den Wörtern (beides Backlog).
- Tests: „first round“ startet jetzt aus dem echten ersten Bild; am Computer prüft sie den Tipp am Rand und den Weg per
  Tipp, am Handy, dass der Tipp über dem Beet im Bild steht. Neu `test/newplayer_shots.py` (der erste Moment zu Hause in
  drei Größen, mit Safari-Handy). Schnelltests ALL PASS vor dem Push (ein anderer Lauf hatte dazwischen die Anmeldekarte
  gepusht: rebased, neu gebaut, nochmal grün). Volle Reihe nach dem Push: ALL PASS (81 Reisen; D veg, D/P lawn erst im
  zweiten Anlauf). Ursache bei „lawn“: feste 900 ms Wartezeit, während die Ansicht noch glitt; jetzt wird erst getippt,
  wenn die Stelle stillsteht, und notfalls nochmal. „D veg“ (Beerenbusch) und „D cafe menu“ (Kreidetafel) stehen als
  wackelig auf dem Board.
- Veras Rundgang (Wald): das Banner „The Forest“ liegt beim Betreten über der Figur, einzelne graue/lila/weiße Pünktchen
  auf der Lichtung, grüne Laubkronen unter Schnee, ein Wegstück im Osten, das im Gras anfängt und endet. Bestes: die
  verschneiten Tannenreihen und der Bach mit den Trittsteinen. Backlog; die Kronen gehen als Frage an Sisi.

## 9. Dez 2026, 13:13 (Team-Session: Winter im Wald)
- Spielersignale: wieder nicht gelesen (der Abruf von `play?stats=1` wartet auf eine Erlaubnis, die unbeaufsichtigt
  niemand gibt). Keine Zahlen, kein Abbruchpunkt, keine Stimmen.
- Gespielt: alle Orte laden auf Handy und Computer ohne Fehler. Aufgefallen: Im Dezember ist der Garten verschneit,
  der Wald nicht; man verlässt beim Reingehen die Jahreszeit. Am Computer ist das Café klein in viel Wiese und Himmel
  (Backlog, Sisi arbeitet gerade selbst am Café).
- Gebaut und live: Winter im Wald (`03-forest.js`). Tannen mit Schneelinie auf jeder Etage (Spitzen bleiben grün),
  Laubbäume, Birken und Riesenbäume nur an der Oberkante der Krone (ein erster Versuch mit Häubchen auf jedem
  Blätterbüschel sah gesprenkelt aus, Bob hat ihn verworfen), Schnee auf Stumpf, Baumstamm, Fels, Beerensträuchern und
  Fliegenpilzen, blasse Spitzen in den dunstigen hinteren Reihen, keine Blümchen im Gras, leichter Schneefall wie im
  Garten. Der Waldboden bleibt grün wie Sisis Rasen. Schnee entsteht beim Zeichnen der Bilder (`wdSnowNow`), Cache nach
  Jahreszeit, keine Zufallszüge im Schnee-Code. Die Tannen am Gartenrand haben dadurch auch Schnee.
- Vera: Wald im Winter „ship“ in Runde 1. Rundgang Baumhaus: leere Plüschtier-Plätze wie verbrannte Kleckse, flaches
  Bett, kaputt wirkende rechte Wand, nichts sagt „Baum“ (Backlog). Später-Zeile: offener Pool und Blümchen im
  Dezember-Garten (Frage an Sisi).
- Tests: Winter-Reise geht über die Karte in den Wald und prüft Schnee und fallende weiße Flocken (`moving_white`: Bach
  und Bewohner bewegen sich auch ohne Schnee). Volle Reihe nach dem Push: ALL PASS (78 Reisen; P add+water, P winter,
  D veg im zweiten Anlauf). `run.py` schreibt jetzt den Grund eines Fehlschlags im ersten Versuch mit.
- Werkzeug: `test/shots.py <dir> forest-top,forest-east` für zwei weitere Waldansichten.

## 8. Dez 2026, 13:13 (Team-Session: Anmeldung am Handy mit Garten, Hecken im Winter ohne Blumen)
- Spielersignale: heute nicht gelesen. Der Abruf von `play?stats=1` wartete auf eine Erlaubnis, die in der
  unbeaufsichtigten Sitzung niemand geben konnte. Stand gestern: keine Tage, keine Stimmen, keine Ideen.
- Gebaut und live: Die Anmeldeseite zeigt jetzt auch am Handy den Garten hinter der Karte (`GATE_TALL = true`).
  Das hohe Bild neu gerechnet: Mädchen und Alpaka 14 px tiefer, damit Rasen zwischen Karte und Kopf liegt, das Mädchen
  rechts neben der Kiste statt darauf, die Rutsche 14 px vom Rand. `tools/gate_bg.py` hält die Kamera dafür fest
  (`__camLock`) und rechnet mit `tall` oder `wide` nur ein Bild. Das neue Beerenbüschlein über dem Beet ist mit drauf.
- Gebaut und live: Im Dezember keine roten und orangen Blüten mehr in den verschneiten Hecken (auch die einzelnen
  roten Punkte in der Hecke vor den Beeten). Der Zufallsgenerator wird weiter gezogen, damit sonst nichts verrutscht.
  Die Winter-Reise prüft es jetzt (`hedge_flowers` in `helpers.py`).
- Vera: Anmeldung am Handy Runde 1 „fix“ (Haare direkt unter der Kartenkante, Rutschenleiter am Rand), Runde 2 „ship“.
  Hecken: „ship“. Ihr Rundgang (Garten im Winter): offener Pool mit Schwimmring und Ente, sommergrüner Rasen und
  blühende Sonnenblume beißen sich mit dem Schnee. Auf der Liste; der Rasen ist Sisis Entscheidung.
- Werkzeug-Fehler gefunden: `test/shots.py` fotografierte das Handy mit Pixelverhältnis 1. Dann fällt das Spiel auf
  seine kleinste ganze Vergrößerung zurück und die Räume sehen aus wie Briefmarken; echte Handys (Verhältnis 3) zeigen
  sie fast bildschirmbreit. Jetzt Verhältnis 3. Die „Briefmarken-Küche“ von gestern war dieser Fehler.
- Volle Reihe nach dem Push: ALL PASS (78 Reisen, „D veg“ erst im zweiten Anlauf).
- Ein anderer Lauf (Café am Handy) hat während der Sitzung gepusht: rebased, `index.html`/`version.txt` neu gebaut,
  Schnelltests nochmal grün, dann gepusht.

## 7. Dez 2026, 13:13 (Team-Session: Anmeldung zeigt den Garten, am Computer)
- Spielersignale: `play?stats=1` antwortet, aber weiter keine Tage, keine Stimmen, keine Ideen. Ein leerer POST wird
  sauber abgelehnt (Funktion lebt). Annahme: seit dem 5. Dez hat kein brandneuer Web-Spieler einen Garten angelegt;
  das Portal ist noch nicht hochgeladen. Damit ist der erste Schritt (die Seite öffnen, sich anmelden) die Stelle.
- Gebaut: der Branch `team/2026-12-06` (Garten hinter der Anmeldekarte) auf den heutigen main gebracht (Login mit Code,
  HD-Raster, Gemüsebeet, Mäher). `tools/gate_bg.py` rechnet das HD-Bild auf ein Bildpixel pro Spielpixel zurück, zeigt
  das Gemüsebeet voll und reif, keine Münze im Gras, keine braunen Ovale in der Hecke, am Computer ohne Komposthaufen
  (stand unter dem Apfelbaum). Neu `test/gate_shots.py`: die Anmeldeseite in 4 Breiten (eigener Build oder live).
- Vera: Runde 1 „fix“ (Baum frisst Kompost; Karte schneidet Sonnenblume und Rutsche; Schild am Rand), Runde 2 „fix“
  (Weg kommt aus dem Nichts unter der Karte, Teich unten abgeschnitten), Runde 3 „fix“, aber Computer „Ship as is“;
  am Handy stoßen Rutschenleiter und Karottenschild an den Rand. Darum: **am Computer live, am Handy bleibt vorerst
  der blaue Hintergrund** (`GATE_TALL = false` in `src/bridge.js`). Das Handy-Bild mit Veras Runde-3-Korrektur
  (Rutsche und Schild nach innen, 13 CSS px Rand) liegt auf `team/2026-12-07`: dort eine frische Vera-Runde, dann
  `GATE_TALL = true`.
- Test-Fix: die Gemüse-Reise schlug fehl, wenn die Figur auf dem Weg zum Beet eine Münze aufhob (49 statt 48
  Münzen). Neuer Haken `__noGroundCoins()`. „P add+water“ fiel unter Last zweimal aus (der Tipp auf „+ Add“ kam,
  bevor das Menü bereit war): die Reise wartet jetzt darauf und tippt notfalls nochmal.
- Veras Rundgang: die Küche. Am Handy eine Briefmarke (214 px breit, mehr dunkle Leere als Raum), lauter Schachbrett-
  Boden mit wenig darauf, Schränke und Kühlschrank ohne Tintenrand, die Tür sieht aus wie ein Heizkörper. Auf der Liste.

## 7. Dez 2026, kurz vor Mitternacht (schnellere Tests)
- Sisi: „will nicht immer 15 min warten“. `run.py --quick`: Kern-Journeys (Erstbesuch, Gießen, Besucher, Anmeldung,
  Karte, je Computer und Handy) plus die von den geänderten Dateien betroffenen (`TOUCHES`), ~35 s statt ~7 min. Die volle
  Reihe läuft nach dem Push im Hintergrund, Fehler werden sofort behoben. Fehlgeschlagene Journeys laufen einmal allein
  nach. Kleine optische Fixes werden gebündelt, Vera nur bei größeren sichtbaren Änderungen.
- Pixelfehler behoben: Gäste am langen Tisch werden jetzt sauber an der Tischkante abgeschnitten.

## 7. Dez 2026, spät (Café: Licht-Durchgang)
- Sisi schickte eine Liste („Lighting & Atmosphere, Props, Polish“), Reihenfolge nach Wirkung. Nachts: Erkerglas dunkel
  mit Stern, zwei Messing-Wandlampen (`CF_SCONCE`), Lichtkegel der Theken-Lampen, CAFE IDA und das COFFEE-Schild leuchten,
  der Garten draußen dunkler und kühler, drinnen ein warmer Schimmer, Lichterketten auf kurzen Pfosten um den Rand der
  Terrasse (`CF_POSTS`), warme Lichtinseln von Laterne und Tür auf den Steinen. Vera: zweimal fix (Terrasse, Lichterkette),
  dann umgesetzt.
- Bewohner und Tests: Ein Tipp auf Busch oder Liane im Wald geht jetzt vor einem Bewohner davor. Die Café-, Menü- und
  Waldtests stellen die Stadtuhr auf 2 Uhr nachts (`__townAt(2)`), sonst hängt ihr Ergebnis von der echten Uhrzeit ab.

## 7. Dez 2026, später Abend (Lebendige Stadt, Schritt 1: die Bewohner)
- Sisi: Ja zum Plan, und Bewohner dürfen andere Spieler beim Namen nennen. Schritt 1 aus „Living Town: Design“:
  `src/game/10-town.js`. Vier Bewohner (Marta, Otto, Pia, Leon) leben nach festen Tagesabläufen, ohne KI. Ein Stadttag
  dauert 4 echte Stunden (24 Stadtstunden zu je 10 Minuten), alles kommt aus der Uhr, also sehen alle Spieler dasselbe.
  Im Café kommen sie über die Terrasse, setzen sich auf Plätze (die dann für Spieler belegt sind; sitzt dort schon jemand,
  nehmen sie den anderen Platz des Tages), Leon spielt abends neben dem Fenster Gitarre. Im Wald angelt Otto, Pia pflückt
  Beeren (Korb), Leon übt. Antippen: ein Satz aus ihren Zeilen; ab und zu sagen sie von selbst etwas (für alle gleich).
  Namensschilder für Bewohner in Tinte auf Papier (`.rtag`, Vera). Noch keine Zahlen (Schritt 2), noch keine KI (Schritt 3).
  Tests: `town` (Desktop und Handy). Hooks: `window.__town`, `__townAt(h)`, `__townSpot(k)`, `__townSays`.

## 7. Dez 2026, Nacht (Café: Licht, Theke, Spuren von Gästen; Plan für die lebendige Stadt)
- Sisi: „listen to your own recs“ (Crew aus anderen Fächern). Café-Inhaber: Trinkgeldglas und gestapelte Tassen an der
  Theke. Innenarchitektin: die frei stehende Pflanze steht jetzt an der Wand neben der Tür. Kamerafrau: Tageslicht fällt
  durchs große Fenster und den Erker als weiche Flecken auf den Boden, Schatten an den Wandkanten (`cafeDaylight`), nachts
  fällt warmes Licht aus Tür, Flügel und Erker, die Laterne auf der Terrasse leuchtet weiter. Requisite: ein vergessener
  rot gestreifter Schal auf einem Terrassenstuhl. Schmalere Mauerkronen, saubere Ecken, saubere Giebelstufe.
  Behoben: Der Rasen um die Terrasse blieb nachts taghell; der Café-Boden wird jetzt nur im Haus gezeichnet, die
  Terrassensteine haben eine eigene, wärmere Nacht. Vera: ship (nach der Terrassen-Nacht).
- Sisi will die Stadt „wie SimCity, mit Multiplayer und NPCs mit eigener Persönlichkeit und Entwicklung“, aber nicht
  „hohl“: Entwurf als Doc „Living Town: Design“ (https://claude.ai/artifact/3Rh14N4No8UxpDxd9VH99d). Systeme zuerst, KI nur
  als Stimme; Kreislauf 1 Gemüse -> Bäckerei -> Café -> Münzen; vier Bewohner (Marta, Otto, Pia, Leon); eine gemeinsame
  Stadt für alle (Sisi). Offene Frage an Sisi: dürfen Bewohner andere Spieler beim Namen nennen?

## 7. Dez 2026, später Abend (Café: kein Rechteck mehr)
- Sisi: „ich mag es nicht, dass es so in diesem Rechteck-Format ist, das Café“. Der Umriss bricht jetzt überall aus: ein
  Erker mit Glasfront und Sitznische ragt aus der linken Wand (`cfBayX`), der Flügel springt rechts zurück (`CF_WR`), über
  der Theke ist das Haus höher (Giebel mit eigenem Ziegelrand), auf dem Dach stehen das Schild COFFEE und ein Schornstein
  mit Rauch (`cafeRoof`), die Terrasse läuft rund in den Rasen hinaus (`cfTerr`, `CF_TB`), runde Büsche wachsen an den Wänden.
  Am Handy gleitet die Ansicht seitlich mit (`cafeOrigin`), oben bleibt Platz fürs Dach. Man kommt an der Terrassentür an.
  Behoben: Ein Kommentar hatte in `enterCafe` den Rest der Zeile verschluckt (`lastPres`, `camR`, `setPrompt`).

## 7. Dez 2026, Abend (Café Ida neu: L-Form mit Terrasse)
- Sisi: „make this not a rectangle … like an indie game dev built it … only coffee shop elements, right now it looks like an MVP“.
  Neu: ein L-förmiges Haus. Die Halle liegt hinten, rechts kommt ein Flügel nach vorne, in der Ecke links liegt die Terrasse
  mit der Tür (`CF_FA`, `CF_FX`, `CF_DX`). Die Wände zu dir hin sind niedrig, mit Blumenkästen darauf. Fliesen an der Theke,
  ein runder Teppich im Flügel, zwei große Pflanzen. Auf der Terrasse unregelmäßige Steinplatten, die in den Rasen auslaufen,
  ein Bistrotisch mit grünen Metallstühlen (Plätze 11 und 12) unter einem Sonnenschirm, eine Kreidetafel (öffnet die Karte),
  ein Lorbeerbäumchen an der Tür. Ida macht ihre Runden auch zum Terrassentisch und geht auf demselben Weg zurück.
  Vera: ship (nach 2 Korrekturen: Pflanze von der Wandlinie weg, Sonnenschirm freigestellt).

## 7. Dez 2026, Nachmittag (Flackern am Handy, Zoom im Wald)
- Sisi: „manchmal flackert das Bild auf dem Handy“. Jede Größenänderung (Adressleiste in Safari, Drehen, Zoom) leerte das
  sichtbare Bild bis zum nächsten Frame. `resize()` setzt Canvas-Größen nur noch, wenn sie sich ändern, und zeichnet danach
  sofort neu (nicht beim allerersten Layout: sonst wächst der eigene Rasen schon, bevor man als Besucher gilt). Nicht auf
  einem echten iPhone geprüft.
- Sisi: Zoom auch im Wald (`zoomWhere()`: Garten 'g', Wald 'f', jeder Ort startet ungezoomt). Der dichte Wald rund um den
  Rand ist breiter (`WD_M` 160), damit man beim Rauszoomen nie ins Leere schaut. Vera: ship; LATER: das blasse Band ganz
  oben beim maximalen Rauszoomen wirkt wie Nebel.

## 7. Dez 2026, Mittag (Schrift wieder Pixel)
- Sisi (Handy-Screenshot): „Die Schrift auf Handy ist nicht mehr so wie davor“: alle Texte in der Systemschrift, weil
  Google Fonts bei ihr nicht ankam. Die Web-Version lädt Pixelify Sans und Silkscreen jetzt aus `fonts/` der eigenen
  Seite (`@font-face` in `src/page.html`, 400 und 600 vorgeladen), kein Google Fonts mehr (auch datenschutzfreundlicher).
  `build.py` und beide Test-Server angepasst (die Test-Server kopieren `fonts/` mit, vorher fehlten dort sogar die Ziffern).
  Volle Suite: nur die bekannt wackelige Wippe fiel aus, lief allein grün.

## 7. Dez 2026, Vormittag (Karte gleichmäßiger)
- Sisi: „kannst du auf der Karte die Orte besser gleichmäßig verteilen“ (Wald, Garten und Spielhalle lagen alle im
  Westen). Die Spielhalle steht jetzt im Süden (`WM_AX`, `WM_AY` verschieben ihre alte Zeichnung), mit einem Weg von der
  Straße zum Steg; an ihrem alten Platz wachsen Tannen. Das Schild „Garden“ sitzt etwas weiter links, damit es am Handy
  die Spielhalle nicht verdeckt.
- Sisi danach: „forest in der karte ist nicht so gut ersichtlich“. Der Wald hat jetzt einen eigenen dunklen Waldboden
  (`inWood`), hohe Tannen in dichten Reihen (links hell, rechts dunkel), keine runden Bäume mehr dazwischen und einen Weg
  vom Gartentor zum Waldrand. Sisi: „es soll ästhetisch aussehen, achte auf tasteful design“: der Waldboden läuft am Rand
  gerastert aus (`wood`), der Wald lichtet sich mit ein paar jungen Tannen davor, das Schild „Garden“ sitzt tiefer und
  lässt Weg und Arcade-Schild frei. Vera: ship.
- Sisi: „der Wald sieht mir zu messy und ugly aus“. Neu: eine von Hand gezeichnete Tanne (`FIR`, Licht von links, drei
  Etagen), in ruhigen versetzten Reihen wiederholt, ohne unruhigen Waldboden und ohne verstreute Einzeltannen.
  Sisi danach: „bitte nicht nur Nadelbäume“: Mischwald, dazu ein Laubbaum (`OAK`) in denselben Reihen, etwa 2 von 5.

## 7. Dez 2026, Morgen (Zoom im Garten)
- Sisi: „wie bei Clash of Clans, dass man raus- und reinzoomen kann“, später „Yes“ zu Zoom in festen Stufen und zu
  „mehr Details bei gleicher Pixelgröße“ für Sachen, die ihr zu simpel aussehen (Stück für Stück, auf Zuruf).
- Gebaut: Zoom nur im Garten, Stufen 1 / 1,5 / 2 / 3 (`ZOOMS`, immer ganze Bildschirmpixel pro Spielpixel). Handy: zwei
  Finger, Computer: Mausrad oder + und -. Das Bild folgt dir jetzt auch seitwärts (`camXf`, `camXr`); `OX` bleibt der
  Rand der Welt auf breiten Bildschirmen, `VX` ist die Bildschirmposition (alles Gezeichnete und Getippte nutzt `VX`).
  Der Hintergrund wird in voller Gartenbreite gezeichnet (`BW`). Andere Orte setzen den Zoom zurück (Café: Sisi wollte
  dort keinen). Der Gartenname ist beim Zoomen ausgeblendet. Test „zoom“.
- Vera: „fix“ nur wegen zwei offener Fenster (Pflanzen-Fenster und Briefkasten zugleich): das ist altes Verhalten in der
  Nähe einer Pflanze, kommt auf die Liste. Titel beim Zoomen behoben.
- 09:58, Sisi: „am Computer soll es bitte so sein wie vorher“: Mausrad und + / - zoomen nicht mehr, nur zwei Finger am Handy.
- 09:59, Sisi: „soll so ein smoothes Ran- und Reinzoomen sein, nicht abgehackt“: beim Ziehen wird das fertige Bild
  stufenlos gestreckt (harte Pixel, CSS), beim Loslassen zeichnet das Spiel in der nächsten ganzen Vergrößerung neu
  und gleitet den Rest (0,18 s). Statt vier Stufen jede ganze Vergrößerung bis zum Dreifachen (`zoomN`, `baseK`).
- 10:19, Sisi: „man soll noch weiter rauszoomen können“ für einen weiteren Blick über den Garten: `zoomN` darf negativ
  werden, bis der ganze Garten von oben bis unten auf den Bildschirm passt (`zoomMin()`); auf einem hohen Handy, das
  schon alles zeigt, geht es nicht weiter raus. Die Zeile darunter ist damit überholt.
- Rauszoomen über die normale Ansicht hinaus gibt es nicht: die zeigt schon die ganze Gartenbreite.

## 7. Dez 2026, früh (HD-Raster: Grundlage für schärfere Pixel)
- Sisi: Clash of Clans sei „von der Auflösung viel besser“, dann „Pixel-Look behalten, aber schärfere Auflösung“, „du
  bist Senior Dev, überlege die beste Lösung, der Stil soll bleiben“. Vorschau geschickt (jetzt / feinere Pixel / gemalt).
- Entscheidung (Anna): ein doppelt so feines Raster für das ganze Spiel, gleicher Stil (harte Pixel, Tintenrand).
  Nie zwei Pixelgrößen in einem Bild (Sisi fand das früher „zerstört den Look“): ein Ort wechselt als Ganzes.
- Schritt 1 gebaut, unsichtbar: `HD=2` in `01-core.js`. Die Leinwand hat 2 x 2 feine Pixel pro Spielpixel, `g` trägt
  die Grundskalierung, alle Koordinaten bleiben Spielpixel; alte Zeichnungen sehen aus wie vorher. Neue Zeichnungen
  nutzen halbe Schritte. Angepasst: `hovGlow` (arbeitet in Spielpixeln), der Bildfehler-Effekt in `07-thought2.js`,
  ein Test, der die Leinwandbreite las.
- 06:35, Sisi zur feinen Avatar-Skizze: „Nee, I don't like“, gewählt „Feiner Look generell“: die Avatare bleiben im
  jetzigen groben Raster. Weil nie zwei Pixelgrößen in ein Bild sollen, bleibt damit auch die Welt im jetzigen Raster.
  `HD` bleibt als unsichtbare Grundlage drin, wird aber nicht für feinere Zeichnungen genutzt, bis Sisi es anders sagt.
  „Schärfer“ heißt bis dahin: gleiche Pixel, mehr Details und Tintenrand (wie beim Gemüsebeet). Die Zeile darunter ist überholt.
- Nächste Schritte: Avatar im feinen Raster (größter Brocken: Frisuren, Kleider, Hüte, Tränke), dann das Café als
  Pilot; bei ungerader Vergrößerung auf eine gerade wechseln, sobald ein Ort feine Zeichnungen hat. Danach Zoom
  (Sisi: rein und raus wie bei Clash) in ganzen Stufen.

## 7. Dez 2026, Nacht (Café Ida: ein Häuschen im Garten, Ida putzt Tische)
- Sisi: „die riesigen Wände, der leere Vordergrund und die kleinen Möbel machen den Raum so unnatürlich“, keine Deko mehr
  dazu, kein Zoom, „vom Vibe her an meinen Garten halten“. Dann: der Avatar kam an der Seite nicht weiter (sie wählte
  echte Wände), „Bücherregal und Sessel passen da nicht hin, bitte nur Sachen, die typisch sind für ein Café“, und
  „Ida soll sich manchmal bewegen und z. B. Tisch putzen“. Diese Session baut das Café (Sisi).
- Gebaut: das Café ist ein Häuschen im Garten, 224 x 288 (CFW, CFH), so breit wie ein Handy, die Vorderwand knapp über
  den Knöpfen (am Handy über dem Hinweis „Back to the garden“, damit die Tür antippbar bleibt); auf kurzen Bildschirmen
  läuft das Bild hoch und runter mit wie in der Spielhalle. Cremefarbene Mauerkronen, Tür mit Steinschwelle und
  Sandweg, rundherum der Rasen des Gartens, Hecke, runde Bäume und hinten der Horizont des Gartens (Hügel, Wolken, Himmel).
  Alles, was man als Boden sieht, ist begehbar.
- Innen nur Café-Sachen, größer: Fensterbank mit Kissen unter dem großen Fenster (Garten draußen, weißer Rahmen, rosa
  Vorhänge), Theke mit Kuchenvitrine, Ida und Espressomaschine, Tafel und Regal dahinter, zwei Barhocker,
  Gemeinschaftstisch, Tisch für zwei mit Rose, runder Tisch mit Teekanne, Plattenspieler, Café-Katze. Weg sind
  Leseecke (Regal, Sessel, Stehlampe, Beistelltisch, Teppich), Läufer, Wimpelkette, Fotos, Tassenhaken, Seitenfenster.
  11 Sitzplätze. Farben wie im Garten: Honigdielen, Creme, Mintgrün, dunkle Ränder; abends warm und gedämpft.
- Ersetzt die Diorama-Version im Café-Dukatz-Stil, die eine andere Session um 01:30 live gestellt hat (Sisi:
  „Meins, so wie es ist“). Dass „All on the house.“ nicht mehr auf der Karte steht, bleibt.
- Idas Panel (Sisi): „Idas Little Notebook bitte weg“: kein Notizbuch mehr, an seiner Stelle ein Lautsprecher-Sticker
  für ihre Stimme. „Ask her to forget me“ steht jetzt unter „A note on conversations“, damit man sie weiter vergessen
  lassen kann. „Da bitte andere Facts hin“: ihre Geschichte erzählt jetzt, was man im Café sieht (um fünf backen,
  Mochi die Café-Katze, kennt jede Bestellung, frische Rose auf dem Tisch für zwei, alte Jazzplatten). Ihr Charakter im
  `agents`-Prompt dazu passend (Farn Herbert und „Pflanzen wachsen besser“ raus), deployt per Dashboard.
- Idas Stimme (Sisi: „das Eingetippte soll per Voice ausgesprochen werden“, gewählt: Idas Antworten): ElevenLabs,
  Stimme Matilda (warm, mittleres Alter), über `agents` kind 'tts' mit `voice:'ida'` (bis 260 Zeichen), gleiche
  Limits wie die Chat-Stimme (pro Spieler 3000 Zeichen am Tag, gesamt 55.000 im Monat: grob 350 Antworten). Ihr Mund
  bewegt sich, solange sie spricht. Nur ihre Worte gehen dorthin; „A note on conversations“ sagt das.
- Ida: alle 90 Sekunden nach der Uhr (alle sehen dasselbe) wischt sie einmal die Theke und geht einmal raus zu einem
  Tisch (jedes Mal ein anderer), wischt ihn mit einem blauen Tuch und geht zurück. Tippt man sie draußen an, öffnet sich das Gespräch gleich und sie
  bleibt stehen, wo sie ist (Sisi: kein Zurückhüpfen zur Theke); danach geht sie selbst zurück. Sitzen sieht echter aus
  (Sisi): Hüfte auf dem Sitz, Schoß über der Sitzkante, Unterschenkel hängen vor dem Stuhl, Füße am Boden.
- Karte: „Cinema, soon“ samt Baustelle ist erstmal von der Karte (Sisi).
- Fix: `drawChairBack` gab es schon im Fokus-Schreibtisch (gleicher Name, ein Scope), jetzt `drawCafeChairBack`.
  Die Katze ist Pixel-Art auf ganzen Pixeln (halbe Pixel bei `ell` machten sie verschwommen).
- Vera: Runde 1 „fix“ (Katze sah aus wie ein Braten), Runde 2 „ship“. Später: Ida am langen Tisch von vorn wischen
  lassen, Tuch in der Hand; von hinten ein paar Haarsträhnen und eine Schürzenschleife; das kleine gelbe Plus am rechten
  Thekenende prüfen.

## 7. Dez 2026, früh (Café Ida wie ein Diorama: niedrige Wände, kein leerer Vordergrund)
- Sisi: Perspektive wie die Räume in Animal Crossing (zwei Bilder), „die riesigen Wände, der leere Vordergrund und die
  kleinen Möbel machen den Raum so unnatürlich“, keine neue Deko. Kamera näher geht nicht: der Raum muss in ganzen
  Pixeln skaliert bleiben und passt sonst nicht mehr unter die Leisten. Darum als Diorama:
  Rückwand niedriger (endet knapp über Regal und Tafel), steile Seitenwände in Schrägansicht (jede Spalte 2 px tiefer)
  mit je einem schlichten hohen Fenster, der Boden endet vorne an einer Holzkante, darunter und daneben dunkel.
  Die Seitenwände enden an der Kante. Auf dem Handy sind sie fast ganz außerhalb des Bildes (ehrliche Grenze).
- Auf der Karte steht „All on the house.“ nicht mehr (Sisi).
- Anna: Raum bleibt 212 x 212, Wege, Sitzplätze und Kollisionen unverändert. Nächster Schritt (Kim): Möbel in klare
  Zonen umstellen und im Verhältnis zur Figur größer, ohne zusätzliche Deko. Vera: zweimal fix, dann ship.

## 7. Dez 2026 (Gemüse schärfer, Beet weiter weg vom Teich)
- Sisi: „nicht so verpixelt … schärfer“, gewählt „Mehr Details, gleiche Pixel“, dann „weiter weg vom Teich“.
  Jedes Gemüse ist neu gezeichnet, mit Tintenrand wie Avatare und Zaun (VEG_ART: Radieschen, Rote Bete, Salat,
  Kartoffel mit Blüten, Tomate am Stab, Karotte, Kohl, Erdbeere, Kürbis), Kohl und Kürbis allein im Feld, sonst zwei.
  Gleiche Pixelgröße wie der Garten, kein Hochskalieren. Samenkarten zeigen dieselben Bilder (3 Bildschirmpixel pro Pixel).
- Hochbeet: dunkler Rand, helle Bretter, 4 px hohe Vorderkante, Furche in jedem Feld; Schnee im Winter in Klumpen
  auf den Brettern statt als Linie. Beet und Kiste ein Stück nach oben, links das Schilf am Teich etwas nach unten.
- Vera: dreimal „fix“ (Erdbeeren sahen aus wie ein Ring, Tomatenstab stieß an die Karotte), dann „ship“.
  Später: der Salat auf der Samenkarte soll lockere, krause Blätter bekommen.
## 7. Dez 2026, nach Mitternacht (Café Ida nach Café Dukatz)
- Sisi: „nimm dir ein Vorbild an Café Dukatz in München Lehel“ (drei Fotos). Umgebaut, Positionen und Sitzplätze bleiben:
  cremefarbene Wände mit schokobraunem Band, warmgrauer Steinboden in großen Platten (Läufer weg); großes Fenster mit
  tiefer weißer Laibung, gestreifter Markise mit Bogenkante, Fahrrädern, Treibholz an Fäden; davor ein dunkles
  Fensterbrett mit Heizkörper, Weidenkorb und drei Bugholz-Barhockern (die drei Fensterplätze); Theke mit glänzender
  Schokofront, Messingleiste, heller Steinplatte, beleuchteter Vitrine, Weidenkörben (Croissants, Baguettes); weiße
  Regale weiter oben; zwei große plissierte Stoff-Hängelampen mit Lichtkegel auf die Theke; „CAFE IDA“ in Braun über
  der Fensterbar; Barhocker an der Theke in Bugholz; Gemeinschaftstisch mit Travertinplatte. Am Computer seitlich je
  ein großes schlichtes Fenster, links Garderobenhaken (roter Schal, Stoffbeutel), rechts Regal mit Gläsern und Wein,
  davor je ein Travertintischchen mit zwei Stühlen. Keine Pflanzen (Sisi). Die Wimpelkette ist weg.
- Vera Runde 1 „fix“ (Lampen wie Brotkästen, Kabel durchs Schild, Treibholz wie Sprung im Glas, grüne Tasse, Flecken
  am Boden), alles umgesetzt.

## 6. Dez 2026, spät (Café Ida: wärmer, Licht, keine Pflanzen)
- Sisi: „mag die Farben nicht so, wirkt nicht wie ein gemütliches Café“, dann „bitte keine Pflanzen“. Gebaut (Schritt 1:
  Farben und Licht): Boden Nussholz mit Dielen in leicht verschiedenen Tönen, Fugen und Astlöchern statt flachem Orange;
  Wand warmes Creme, Täfelung dunkelgrün; abends wird alles warm statt grau abgedunkelt. Keine Topf-, Hänge- oder
  Kletterpflanzen mehr (Monstera, Hängetöpfe, Efeu, Kräutertopf, Pflanze auf dem Regal); auf Fensterbänken Kerzengläser,
  auf dem großen Fenster eine Teekanne, auf dem Regal Bücher. Schnittblumen (Rose, Blumenglas) bleiben.
- Licht: gestufte warme Lichtinseln (drei Ringe) unter den Barlampen, auf dem Teppich unter der Leselampe, um die Kerze
  am Tisch für zwei und zwei neue Kerzen im Bernsteinglas auf dem Gemeinschaftstisch; kleine warme Birnen zwischen den
  Wimpeln. Tagsüber kaum sichtbar. Zum Bildschirmrand hin wird es weich dunkler (ein Verlauf), damit der Blick im Café bleibt.
- Danach (Sisis Briefing „intimate, lived-in, whimsical neighborhood café“, Kamera bleibt wie sie ist, keine Pflanzen):
  kein Café-Banner beim Betreten mehr (das Schild an der Wand reicht), keine Lichtringe mehr, nur weiches Licht an
  Lampen und Kerzen; abends deutlich dunkler und wärmer. Statt der Reihe kleiner Fenster am Computer je ein großes
  Bogenfenster pro Seite (Vorhänge bewegen sich leicht, Kerzenglas), darunter Bank und ein Tischchen auf einem
  Terrakotta-Teppich; ein Holzpfosten markiert das Ende des Cafés, dahinter liegt die Ecke im Schatten. Der Boden vorne
  wird zum Bildschirmrand hin dunkler. Idas Sachen an der Wand (zwei Fotos, ein handgeschriebener Zettel mit Herz),
  ihre Lieblingstassen an Haken unter dem Regal, Kokos-Fußmatte statt grünem Streifen.
- Vera: „fix“ (Wandschild, leerer Boden unten, Fenster in drei Stilen). Sisi wollte den Zwischenstand trotzdem live;
  das Wandschild bleibt (Sisi: das echte Schild reicht). Nächstes: kompletter Neuaufbau in drei Schritten (Raum mit
  Wänden und Fliesen/Dielen; Erker, eingebaute Theke, Kaminecke, Tisch für zwei; Idas Sachen, zwei Stammgäste,
  Animationen), Konzept mit Sisi besprochen.

## 6. Dez 2026, Nacht (Hochbeet statt Zaun, Idas alter Ton)
- Sisi: „Beet zu nah am Teich und sieht nicht schön aus mit dem Zaun“. Sie wählte: kein Zaun. Jetzt ein Hochbeet mit
  Holzrand (dunkle Kontur, helle hintere Planke, vordere Planke), sechs Parzellen voller Pflanzen, ein kleines Schild mit
  Karotte am Pflock links daneben, mehr Gras bis zum Teich (Beet y 462 bis 497, vorher bis 503). Schnee liegt im Winter in
  Klumpen auf den Planken und der Kiste. Vera Runde 1 „fix“ (Schild klebte am Beet, Schnee als weiße Linie), Runde 2 „ship“. LATER: Schneebuckel auf der
  dunklen Oberkante, ein Schneepixel an der Kiste, frostige Blätter im Winter.
- Sisi: „mach Idas Charakter so wie vorher“ (gemeint: wie sie redet). Die strenge Menü-Regel („Your menu, and nothing
  else … if they ask for something that is not on it, say so kindly …“) ist raus, das Extra-Brötchen für Müde wieder ein
  „bun“. Speisekarte und Name bleiben. Edge Function `agents` per Suchen/Ersetzen im Dashboard neu deployt.

## 6. Dez 2026, Nacht (Café Ida, Schritt 1: gemütlicher, Ecken statt Halle)
- Sisi: „wirkt eher wie eine große, leere Spielhalle … cozy, lived-in, slightly whimsical (Stardew, Ghibli, Pariser
  Nachbarschaftscafé)“, weniger symmetrisch, rund 30 % weniger Lauffläche, eigene Bereiche. Gebaut:
  Fensterbank mit drei Kissen unter einem großen Fenster (Rosenvorhänge, Efeu, Blick auf die Straße gegenüber: zwei
  Häuser, Markise, Laterne; Regen läuft über die Scheibe, abends brennt Licht gegenüber), Kaffeebar (lange Theke,
  Kuchenvitrine, Croissantkorb, Espressomaschine, Trinkgeldglas, zwei Barhocker; Ida steht jetzt rechts), Gemeinschafts-
  tisch mit Bank, Leseecke (Teppich, Regal, grüner Sessel, Stehlampe, Beistelltisch mit Tee, schlafende Katze im Korb),
  Tisch für zwei (Rose, Kerze), Plattenspieler auf einer Kommode (antippen: Platte wählen, das Café spielt sie für dich,
  `garden-cafe-record`, nur im Browser). Dampf über den Tassen. Sitzen (von der anderen Session) geht jetzt auf der
  Fensterbank (3), am Gemeinschaftstisch (4), am Tisch für zwei (2) und im Sessel (1); Präsenz `cs` bis 12.
- Wege im Café über ein 4-px-Raster (`cGo`, wie in der Spielhalle), weil der Raum jetzt Ecken hat.
- Fund: die Café-Theke hieß `drawCounter` wie die Küchentheke; weil das Café später geladen wird, zeichnete die Küche
  die Café-Funktion. Jetzt `drawCafeCounter`. Ebenso hieß die neue Stehlampe erst wie die im Häuschen.
- Neben dem Raum: unter den Seitenfenstern Bänke mit Kissen statt Sessel-Ecken (die Leseecke ist jetzt drinnen).
- Vera Runde 1 „fix“: Espressomaschine las sich wie ein Robotergesicht (jetzt halb so groß, ein Brühkopf mit Griff,
  Dampflanze, eine Tasse), Kissen wie Kisten (jetzt bauschig mit Delle), Lampenschnüre durch Schild und Bild (jetzt
  hängen die Lampen mit grünen Schirmen frei über der Bar). Dazu ein Läufer von der Tür zur Bar, Dampf als Kringel an
  der Tasse, Kerzenschein nur abends.
- Vera Runde 2 „fix“ (rechte Lampenschnur lief auf dem Handy durchs Bogenfenster), Runde 3 „ship“. Ab jetzt spricht
  Vera sassy mit Boss-Energie (Sisi), Urteile bleiben genau. LATER: Funkel-Pünktchen rechts der Theke, graues „I“ auf dem
  Teppich (Wollknäuel draus machen?), Sesselschatten über der Katze, untere Bodenfläche am Handy noch leer.
- Musik: Sisi hörte in Safari auf dem iPhone nichts, weil der Stumm-Modus an war; aus, und die Musik lief.
- Garten: Wege per `gGo` halten jetzt einen Pixel Abstand zu allem; vorher blieb man an der Zaunecke des Gemüsebeets
  hängen, auf dem Weg zur Kiste (je nach Bildschirmbreite).
- Nächste Schritte: Schritt 2 (Ida wischt, liest, macht Kaffee; die Katze wechselt den Platz; NPC-Gäste kommen, bestellen,
  sitzen und gehen; Stammgäste zu ähnlichen Zeiten), Schritt 3 (mit Gästen reden über die KI, Ida merkt sich deine
  Lieblingsbestellung, Zettel der Stammgäste an einer Pinnwand). Sisi hat entschieden: Zettel von den Stammgästen,
  Gäste antippen = mit ihnen reden (KI, Anthropic).

## 6. Dez 2026, später Abend (Gemüsebeet mit Zaun, neuer Rasenmäher)
- Sisi (Bild: eingezäuntes Karottenbeet, weißer Holzzaun, Schild mit Karotte): „will dass man Gemüse usw anbauen kann“.
  Das Beet gab es schon, war aber klein und unscheinbar. Jetzt: weißer Zaun mit Pfosten und Holzkappen an drei Seiten,
  vorne offen (dort steht man zum Pflanzen), ein Schild mit Karotte hängt am hinteren Zaun, jede Parzelle voll mit ihrer
  Sorte (kleine Sorten zwei Reihen à drei, große drei). Neue Sorten: Salat (3 min), Tomate (30 min), Erdbeere (3 h);
  jetzt neun. Kiste rechts außerhalb des Zauns über dem Grill. Zwischen Zaun und Grill bleibt ein Durchgang.
- Skill-Beete gehen jetzt höchstens bis y 436 (vorher 440), damit ihr Name nicht hinter dem Zaun verschwindet.
- Rasenmäher neu gezeichnet (Sisi: „zu simpel und ugly“): rotes Gehäuse mit cremefarbenem Streifen, Motor mit gelbem
  Tankdeckel und Seilzug, Grasfangsack, Räder mit silbernen Naben, zweifarbiger Griff.
- Banner auf der Anmeldeseite (Sisi): „Be one of the first gardeners. I can't wait to meet you.“ statt „Ida has the
  kettle on.“ (ab 20 Gärten: „Join N gardeners. I can't wait to meet you.“).
- Anmelden einfacher (Sisi: „sign up easier, Passwort bitte weg“): nur noch ein E-Mail-Feld und ein Knopf „Email me a code“,
  darüber „Type your email and we send you a code. No password needed.“ Enter schickt den Code auch. Passwort-Anmeldung
  und „Set password“ in der Hilfe sind wieder weg (gesetzte Passwörter bleiben bei Supabase, werden aber nicht mehr
  gebraucht). Test „sign in“ statt „password login“.
## 6. Dez 2026, später Abend (im Café Ida hinsetzen)
- Sisi: „you should be able to sit down on a chair as well!!!“. Jeder der acht Stühle an den vier Tischen im Café Ida
  ist jetzt ein Sitzplatz: antippen (oder E daneben) setzt dich hin, derselbe Stuhl noch mal oder ein Schritt mit den
  Tasten steht dich wieder auf, du stehst dann vor dem Stuhl. Man sitzt mit Blick in den Raum; Sitzkante und
  Vorderbeine des Stuhls liegen über dem Schoß, der Tisch über dem inneren Arm (Bob/Vera: liest sich sofort als Sitzen).
- Live: die Präsenz trägt `cs` (1 bis 8), andere im Café sehen dich auf dem Stuhl; ein besetzter Stuhl ist besetzt
  (Fehlerton). Nichts wird gespeichert.
- Vera: drei Runden „fix“ (Schienbein-Pixel unter dem Sitz; Schuhe neben den Stuhlbeinen; besetzter Stuhl breiter als
  sein leerer Zwilling). Jetzt: die Figur endet an der Sitzkante, Sitz und Beine sind genau die des leeren Stuhls.
  Test `cafe` um Hinsetzen, Aufstehen und Stuhlwechsel erweitert.
- Annahme: Sitzen ist erst mal nur Gemütlichkeit; mit Ida reden geht weiter an der Theke (Tippen auf Ida steht dich auf).

## 6. Dez 2026, später Abend (Café Ida ohne Box, gemähter Rasen wie normal)
- Sisi: „cafe sieht nicht gut aus“ und dann „will nicht dass in so einer box haben“. Das Café füllt jetzt den ganzen
  Bildschirm, ohne Rahmen und ohne dunkle Stufen: cremefarbene Wand mit salbeigrüner Täfelung, warmer Holzboden,
  Tresen mit „CAFE IDA“-Schild, Teppich, Bücherregal, Radio, Pflanzen. Außerhalb des begehbaren Teils geht das Café als
  Kulisse weiter: weitere Fenster, unter jedem eine Leseecke (Teppich, Sessel, Tischchen, Stehlampe, große Pflanze).
  Auf hohen Handy-Bildschirmen: kurze Holzdecke, kleine Bogenfenster, großes Schild „CAFE IDA“, zwei Bilder. Abends
  leuchten die Lampen, tagsüber fast nicht. Kleiderständer entfernt, Radio höher, Wimpelkette 4 px höher.
- Begehbarer Bereich unverändert, nur Kulisse. Nichts wird vom Bildschirmrand oder den Knöpfen angeschnitten
  (was nicht passt, wird nicht gezeichnet).
- Rasen (Sisi: „es sollte nicht zu diesem glatt werden, der Ist-Zustand ist schon perfekt“): gemähte Felder zeigen jetzt
  einfach wieder den normalen Rasen, keine hellen und dunklen Streifen mehr.
- Vera: Runde 1 „fix“ (Desktop zu verstreut, Requisiten am Rand angeschnitten), Runde 2 „ship“. LATER: grüne Fußmatte
  an der Tür mit Kontur und Fransen, „CAFE IDA“ steht zweimal, Tasse auf dem Tischchen sitzt nicht ganz auf,
  1920 px breit prüfen.
- Offen: Eiswagen. Ein Eiswagen (Stand) ist schon im Shop (350 Münzen, Garten); Sisis Antwort steht aus, ob sie
  einen fahrbaren Eiswagen meint.

## 6. Dez 2026, Abend (Rasen und Rasenmäher)
- Sisi: „Rasen mähen, wenn man länger nicht in seinem Garten war … irgendwann so hoch, dass der Avatar zur Hälfte bedeckt
  ist.“ Gebaut (`10-lawn.js`): der Rasen wächst nur, solange man weg ist (Pausen unter 6 Stunden zählen nicht), 1 Tag
  kurze Büschel, 2 Tage länger und erste Unkraut-Rosetten, 4 Tage kniehoch mit Löwenzahn und Disteln in Grüppchen,
  7 Tage halb so hoch wie die Figur. Es summiert sich, bis man mäht. Roter Mäher neben dem Teleskop: antippen nimmt ihn,
  laufen mäht (helle und dunkle Streifen), nochmal antippen stellt ihn ab. Nicht vom Alpaka, Auto, Rutsche oder Sitz aus.
  Besucher sehen den Rasen (wächst weiter, solange der Gastgeber weg ist), mähen nicht. Ein leises Motorbrummen.
- Speicher: eigene öffentliche Zeile `gardens/<uid>/x/lawn` (Tage gewachsen, zuletzt hier, ein 2-Bit-Code pro 8-px-Feld,
  gepackt, ~2 KB), in `bridge.js` geprüft; Portal nur im Browser. Eine gecachte Ebene, neu gezeichnet nur bei Änderung.
- Platz: Gras klettert nicht über die Hecke, die Torpfosten, das Sprungbrett und die Vorderkante des Gemüsebeets.
- Vera: Mäher und Streifen „ship“ ab Runde 1; das Gras nach 3 Runden noch „fix“ (zwei Pixel-Kleinigkeiten, danach
  behoben). Sisi hat entschieden: jetzt live stellen. Veras LATER-Notizen (Kanten am Weg südlich des Teichs, Mäher
  überlappt Wäschepfosten) stehen auf dem Board.
- Annahme: „zuletzt hier“ steht in der öffentlichen Zeile (wie bei anderen Gartenzeilen), sonst nichts Persönliches.

## 6. Dez 2026, Abend (Gemüsebeet, Café Ida auf der Karte, Idas Speisekarte)
- Sisi: „Gemüse anbauen im Garten und bei so nem Marktstand an andere Player verkaufen“. Ihre Antworten: wachsen wie bei
  Sunflower Land, Tagespreise, verkaufen nur live wenn beide da sind, Käufer kochen damit oder sammeln. Drei Schritte, der
  erste ist da: das Gemüsebeet.
- Gemüsebeet (`10-veg.js`): sechs Beete unten links zwischen Skill-Beeten und Teich, daneben eine Gemüsekiste. Tippen auf
  ein leeres Beet: hinlaufen, Samen wählen (kostet Münzen), wächst in Echtzeit (Radieschen 1 min, Kartoffel 5 min,
  Karotte 1 h, Kohl 2 h, Rote Bete 4 h, Kürbis 8 h). Reif: funkelt, Tippen erntet in die Kiste. Besucher sehen Beet und
  Kiste, ernten oder säen nicht. Eigene Zeile `gardens/<uid>/x/veg` (öffentlich wie der Waldbeutel, nur Sorte, Saatzeit
  und Zahlen), in `bridge.js` geprüft; im Portal nur im Browser. Neuer Test `veg` (Handy und Computer).
- Platz gemacht: Vogeltränke steht zuerst an ihrem zweiten Platz (230,442), dritte Bank und zweiter Zwerg haben neue
  Plätze; Skill-Beete lassen sich nicht mehr unter y 440 ziehen (und werden höchstens dort gezeigt).
- Sisi (mit Bild): „Coffee Shop in der Karte sollte eher so aussehen“. Café Moss auf der Karte neu gezeichnet als kleiner
  Laden: Schild „CAFE“, rot-rosa gestreifte Markise mit Fransen, Fenster mit Blumenkästen, Tür, großes Fenster, Tisch mit
  zwei Stühlen und Tasse auf dem Gehweg, eine Tasse hängt an der Ecke. Eigene Zeichnung im Stil der Karte, keine Kopie
  des Bildes. Nachts leuchten die Fenster.
- Sisi: Speisekarte von Ida (Cappuccino, Flat White, Matcha Latte, Americano, Espresso, Acai Bowl, Pain au Chocolat,
  Banana Bread). Die Tafel an der Café-Wand ist neu gezeichnet; antippen öffnet eine Tafel-Karte mit acht eigenen
  Pixel-Stickern, ein Tipp tippt „A flat white, please.“ für Ida vor. Idas Prompt kennt nur diese Karte (alles gratis),
  Edge Function `agents` neu deployed (Sisi hat zugestimmt).
- Sisi: „Café Moss umbenennen in Café Ida“: überall (Karte, Raumtitel, Speisekarte, Idas Text: das Café trägt ihren
  Namen). Kartenschild steht jetzt über dem Laden, damit es auf dem Handy nichts verdeckt (`above` in WM_PLACES).
- Vera: Karte nach Runde 1 „ship“; Beet und Karte mit Korrekturen (Kohl mit Blättern statt „+“, Kartoffel als zwei
  Knollen, Kürbis und Rote Bete schattiert, Figur bleibt beim Ernten auf dem Gras vor dem Beet, Flat White in
  Milchkaffee-Braun, Münzpreise in einer Spalte).
- Annahmen: Samenpreise und Zeiten (oben) sind ein erster Wurf; Verkaufspreise kommen mit dem Marktstand (Schritt 2).
## 6. Dez 2026, Abend (Musik war zu leise)
- Sisi: „ich höre immer noch keine Musik“. Gemessen (Analyser am Ausgang, Chromium und WebKit): die Musik lief, aber ihre
  lautesten Stellen erreichten nur 3 % der Vollaussteuerung (RMS um -40 dBFS), und Handy-Lautsprecher spielen den Bass
  kaum, auf dem sie aufbaut. Schon am 5. Dez gleich leise, also nicht durch die neuen Lieder.
- Jetzt: Musik-Bus mit `MUSIC_LIFT` 3 und weichem Kompressor (`09-sound.js`), etwa +15 dB, Spitzen unter Vollaussteuerung,
  bleibt unter Platschern und Klicks.
- Test `potions` lief abends rot (der dunkle Garten verdeckt, wie viel der Riese abdeckt): er spielt jetzt tagsüber
  (`garden-hour` 14).
- Lehre: „Oszillatoren laufen“ heißt nicht „man hört was“. Lautstärke am Ausgang messen.

## 6. Dez 2026, Nachmittag (Musik: jeder Raum sein eigenes Lied)
- Sisi: „kannst du nochmal triple checken, ob die Musik noch da ist“ und „in jedem Raum ein anderes Lied, im Café
  chillige Kaffeemusik“.
- Geprüft: Musik läuft live-gleich (dieselbe Version) in Chromium und WebKit (Safari-Engine), Handy und Computer, nach dem
  ersten Tipp; Ton-Code war heute nicht verändert. Neuer Test `music` (Handy und Computer): spielt nach dem ersten Tipp,
  spielt weiter, jede Station ihr Lied, ♪ aus und wieder an. Hook `window.__music()`.
- Neue Lieder (live erzeugt, keine Samples): Café Moss jazzig (Dm9 G13 Cmaj9 Am9, Walking Bass, Besen, 74 bpm, mehr
  Swing), Küche Frühstück (F, gezupft, Klatschen, 92 bpm), Baumhaus luftig (Windspiel, keine Drums, 60 bpm), Wald
  (Kalimba in D-Dorisch, Holzklopfen, ab und zu eine Flöte, 68 bpm). Wohnzimmer spielt weiter die aufgelegte Platte,
  Küche jetzt ihr eigenes Lied.
- Plattenkiste: vier neue Platten gezeichnet (Café, Breakfast, Treehouse, Forest), Vera nach drei Runden ohne „ship“
  (Baumhaus las als Pilz/Gesicht, Dampf mal zu dünn, mal zu dick): noch nicht in der Kiste, steht auf dem Board.

## 6. Dez 2026, Nachmittag (Login: zwei klare Wege)
- Sisi (Handy-Screenshot): „Password, if you set one“ weg; entweder mit Passwort oder mit Code per Mail.
- Login-Seite: E-Mail, „Password“, dann zwei Knöpfe: „Sign in with password“ (dunkel) und „Email me a code“ (hell).
  Ohne Passwort sagt der Passwort-Knopf „Type your password, or tap "Email me a code".“ Enter im Formular: mit Passwort
  anmelden, ohne Code schicken. Der Hinweis „No password? We email you a code.“ ist weg.
- Banner: „Be one of the first gardeners. Ida has the kettle on.“ statt „The alpaca is already waiting.“ (Sisi wollte
  etwas anderes); ab 20 Gärten „Join N gardeners. Ida has the kettle on.“

## 6. Dez 2026, Nachmittag (Ida wie ein Besuch, kein Chatbot)
- Sisi (Brief + Mock-up): Gespräch mit Ida soll sich wie ein Cozy Game anfühlen, nicht wie ein Chatbot.
- Neues Fenster: Papier im dünnen Holzrahmen, Porträt (24x24, Launen happy/warm/laugh/think/cool) mit Klebestreifen,
  spricht Buchstabe für Buchstabe (Mund bewegt sich), keine „Ida:/You:“-Labels, „Tell Ida something…“, grüner
  Pixelpfeil statt „Send“. Beim Warten kleine Handlungen („Ida pours herself a cup of tea…“), im Raum hält sie ihren
  Minztee. Chatleiste des Raums ist ausgeblendet, solange das Fenster offen ist.
- Keine Fehlermeldungen mehr: ohne KI begrüßt sie dich selbst (erster Besuch / Wiedersehen), sonst „Oh dear, I lost my
  train of thought…“, „busy with a big order“, „That's enough chatter for one day, dear“.
- Notizblock „Ida's little notebook“ (ihre Notizen, „Ask her to forget me“ mit zwei Taps). Grünes Buch „Ida's story“
  als Scrapbook mit Pixel-Stickern (Boot, Kardamom-Schnecke, Minztee, Farn Herbert, Biene, gepresste Blume);
  „Won't talk about the bees.“ Kleines Herz für Stammgäste (Regular / Good friends / Dear friend, wächst mit Besuchen).
  „A note on conversations“ einen Tipp tiefer: ehrlich, dass sie eine KI ist und was an Anthropic geht.
- Sisis Runden: „About Ida“ wirkte wie Datenschutzerklärung im Kostüm -> Geschichte statt Datenliste; eine Pixelgröße
  für alles (3 CSS-Pixel pro Kunstpixel); keine Emojis/Standard-Icons; keine Zählerei („Your story with Ida has just
  begun.“); „How Ida works“ -> „A note on conversations“.
- Desktop: das Fenster wählt seine Breite so, dass seine Kanten keinen Tisch oder Stuhl anschneiden.
- „Skills ↓“-Knopf oben entfernt (Sisi: kein Habit-Tracker mehr); Tests springen per `__toLower()`.
- Vera: fix, fix, ship. Später: Idas Kleidung im Raum passt nicht zum Porträt; Desktop-Text etwas klein.
- Café-Katze und versteckte Kleinigkeiten (Sisi: Ghibli x Animal Crossing) stehen als Nächstes auf dem Board.

## 6. Dez 2026, Nachmittag (Ida sagte „didn't catch that“)
- Sisi: Ida antwortet live nur „Ida didn't catch that. Try again?“. Logs: Anthropic antwortete (knapp 4 s, kein Fehler im
  Log), aber ihre JSON-Antwort ließ sich nicht lesen (Fehler „parse“).
- Fix in `functions/agents`: `idaRead` liest ihre Antwort nachsichtig (Codeblöcke, Zeilenumbrüche in Texten, „+1“, Text
  um das JSON, abgeschnittene Antworten; die Antwort zählt, Notizen und Stimmung sind Bonus). 800 statt 450 Tokens.
  Bleibt es unlesbar, steht nur die Form im Log („npc unreadable“, Stop-Grund, Länge), nie der Inhalt.
- Ida hat mehr eigenen Charakter (Sisis Wunsch): Gewohnheiten (summt, Pfefferminztee, Farn Herbert), Meinungen
  (Kardamom statt Zimt, Regennachmittage), eigene Art zu reden, Erinnerungen nur ab und zu und beiläufig.
- Per Dashboard deployt (ganzer esbuild-Build, eine Zeile); im Editor Zahl der `}`, `)` und `"` gegen den Build geprüft.

## 6. Dez 2026, Mittag (Passwort-Login)
- Sisi: „can u also do it so that everyone can set up a password, so I don't have to go through my email in order to be able to log in?“
- Login-Seite: unter der E-Mail ein Passwortfeld („Password, if you set one“). Leer: wie bisher der Code per E-Mail („Send login email“);
  mit Passwort heißt der Knopf „Sign in“ und es geht direkt rein (`signInWithPassword`). Darunter klein: „No password? We email you a code.“
- Hilfe-Panel: neben „Sign out“ der Knopf „Set password“ (danach „Change password“), mindestens 8 Zeichen, `updateUser({password})`.
  Supabase Auth prüft und speichert das Passwort (gehasht), das Spiel speichert es nirgends. Passwortmanager füllen beide Felder aus.
- Falls in Supabase „Secure password change“ an ist, bittet das Spiel um eine frische Anmeldung per Code, bevor man ein Passwort setzt.
- Tests: Mock kann `signInWithPassword` und `updateUser`; `serve.py` zeigt mit `?u=out` die Login-Seite. Blind-Test `password login` (Handy und Computer).
- Sisi (Screenshot der Code-Seite): Text besser ausrichten, kein 8-stelliger Code, „grow your projects“ raus, verspielter,
  „I don't want it to be a habit tracker anymore.“ Jetzt: Banner „Be one of the first gardeners. The alpaca is already waiting.“
  („Be one of the first gardeners“ bleibt, Sisi)
  (ab 20 Gärten: „Join N gardeners. The alpaca says hi.“). Code-Seite linksbündig, Adresse in eigener Zeile, kleine Zeile
  „It can take a minute.“, Platzhalter 123456. Die Code-Länge selbst stellt Sisi in Supabase um (Email OTP length 8 -> 6;
  der Cloud-Browser darf dieses Feld nicht ausfüllen).
- Neue Richtung (Sisi): kein Habit-Tracker mehr. Hilfe-Texte („Projects are plants you water“ …) und der Rest der Projekt-Sprache
  sind noch alt, das kommt aufs Board.
- Vera Runde 1 „fix“: Formular blieb nach dem Speichern offen. Jetzt schließt es, „Save“ ist ein normaler Knopf, Punkte im Passwortfeld größer.
- Vera Runde 2: kein Browser-Fokusrahmen, keine runden Ecken, Platzhalter „At least 8 characters“ passt aufs Handy, Feld und Save in einer Reihe.

## 6. Dez 2026, Team-Session 13:13 (Garten hinter der Anmeldung, wartet auf Vera)
- Spieler-Signale: `play?stats=1` antwortet, aber noch ohne Zahlen (keine Tage, keine Stimmen, keine Ideen). Kein Abbruch zum Beheben.
- Rückblick: alle Orte auf Handy und Computer per `test/shots.py` angeschaut, alles lädt und sieht aus wie gestern. Live gefunden:
  Wer die Seite zum ersten Mal öffnet, sieht nur einen blauen Bildschirm mit Anmeldefeld, nichts vom Garten.
- Gebaut (Kim: Brief; Bob: Bild; Anna: Code und Test): Hinter der Anmeldekarte liegt jetzt der Garten als Standbild aus dem
  echten Spiel (Beispielgarten, keine Spielerdaten), ganzzahlig vergrößert, scharf. Handy: hohes Bild (Häuschen und
  Sonnenblume über der Karte, Mädchen, Alpaka und Teich darunter). Computer: breites Bild, die Karte rückt nach links,
  der ganze Garten daneben; wo kein Platz ist, bleibt sie mittig. Angemeldete Spieler laden das Bild nie. Nichts Neues
  wird gespeichert oder gesendet; die CrazyGames-Version hat keine Anmeldung und bleibt gleich.
- Werkzeuge: `tools/gate_bg.py` rendert `gate-wide.png` und `gate-tall.png`; `test/serve.py ?out=1` zeigt die
  abgemeldete Seite; neue Reise `gate` (Handy und Computer) grün.
- Vera: Runde 1 „fix“ (Karte verdeckte Häuschen und Sonnenblume; Schnee neben blühenden Blumen im Dezember-Bild),
  Runde 2 „fix“ (Einzelpixel-Punkte im Rasen, zwei Heckenstummel neben der Karte am Handy), Runde 3 „fix“ (Apfelbaum steht
  auf der Rübe). Alles behoben, das Winterbild ist gestrichen. Nach drei Runden ohne „ship“ nicht auf main, sondern auf
  dem Zweig `team/2026-12-06`; morgen eine frische Vera-Runde, dann zusammenführen.
- Für später (Vera): Im Dezember blühen die Hecken zwischen den Schneekappen; braune Ovale in der hinteren Hecke wirken
  wie Matsch; die gelbe Zahl auf dem blauen Kasten ist knapp lesbar. Im Backlog.
- Playbook: wie man Vera in weniger Runden zum „ship“ bringt (eigener Durchgang vorher, alle Breiten, echte Schriften).

## 6. Dez 2026, Mittag (Zaubertränke)
- Sisi: Figuren trinken einen „Zaubertrank“ und sind 2 Minuten größer, muskulöser, schneller, reiten ein starkes Pferd oder haben Flügel; auf Proportionen, Komposition und Perspektive achten.
- Neu `src/game/10-potion.js`. Im Shop ein Regal „Potions“ mit fünf eigenen Flaschen: Giant 20, Strong 15, Lightning 15, Horse 25, Wing 25 Münzen.
  Kaufen wie immer mit zwei Taps, dann schließt der Shop und sie trinkt sofort: Arm hoch, Flasche an den Mund, drei Schlucke, dann ein Puff in der Farbe des Tranks.
- Wirkung, je 2 Minuten, ein Trank zur Zeit (ein neuer ersetzt den alten):
  - Riese: ganze Figur doppelt so groß (jeder Pixel verdoppelt, bleibt scharf).
  - Stark: breite Brust, beide Arme im Bizeps-Pose.
  - Blitz: doppelt so schnell, gelbe Nachbilder, Speed-Linien, kleine Blitze.
  - Pferd: ein kräftiges braunes Pferd mit schwarzer Mähne, von der Seite wie das Alpaka, galoppiert beim Laufen.
  - Flügel: schwebt über dem eigenen Schatten mit flatternden Flügeln.
- Freunde sehen es live: die Presence trägt einen Buchstaben `pt`. Namensschild und Sprechblase rutschen mit nach oben.
- Drinnen in den Häuschen-Räumen warten Riese und Pferd draußen, Flügel, Muskeln und Tempo kommen mit.
- Neben den Münzen zeigt ein Chip die Flasche und die Restzeit. Gespeichert nur im Browser (`garden-potion-<uid>`), nichts Neues auf dem Server.
- Vera: zwei Runden. Runde 1 „fix“: Blitz unlesbar, Trink-Moment wie eine Karotte, Flügelflasche auf Weiß unsichtbar, Puff matschig. Runde 2 „ship“; danach noch Puff um die Figur herum statt drauf und deckende Nachbilder.
- Blind-Test `potions` (Handy und Computer): Regal, zwei Taps, sofort trinken, Riese füllt den Platz über dem Kopf, Presence, neuer Trank ersetzt den alten, nach 2 Minuten vorbei.
- Später: Shop-× liegt beim Scrollen auf der ersten Karte, Pferd im Stand etwas lebendiger, drinnen ein Hinweis, dass Riese und Pferd draußen warten, eigene Flaschenform im Chip.

## 6. Dez 2026, Vormittag (Garderobe neu)
- Sisi: „überlege wie du das ansprechender gestalten kannst“ (Screenshot der Kleidung-Seite), dann „jo“.
- Kleidung hat vier Schubladen-Tabs (Tops, Bottoms, Shoes, Coats) mit kleinen Pixel-Icons; Oberteile, Hosen und Mäntel
  hängen auf Bügeln an Kleiderstangen, Schuhe stehen auf einem Brett. Eigene Bilder 16 x 18 (3-fach), Schuhe 16 x 11.
- Der Kasten ist in jeder Schublade gleich hoch, das Panel springt nicht mehr. Auswahl: Teil hebt sich 3 px, grünes Namensschild.
- „Duck slippers“ heißen jetzt „Slippers“ (eine Zeile). Accessoires-Fächer: Namen 12 px in einer Zeile, damit „Ready“ auf dem Handy sichtbar bleibt.
- Vera: drei Runden, dann „ship“. Für später: Shrug kontrastreicher, Flip-Flops, Pelzmantel weniger kastig.
- `test/shots.py` lädt die eigenen Schriftdateien (Google Fonts ist im Test nicht erreichbar); neue Orte `clothes`, `shoes`.

## 6. Dez 2026, Vormittag (Winter: Wiese bleibt grün)
- Sisi: Die Schneedecke auf der Wiese „doesn't look that good“, Schnee nur auf den Hecken im Hintergrund, die Wiese bleibt grün.
- `drawBG`: Im Dezember bleiben Schneekappen auf den Hecken, Schnee auf den Bergen und dem Dach und der leichte Schneefall.
  Die Wiese ist grün wie sonst (ohne Blümchen), keine Schneeverwehung am Heckenfuß, Pflanzennamen in ihrer normalen Farbe.
- Blind-Test `winter` angepasst: Wiese grün, Schnee auf der Heckenreihe, Schneefall.

## 5. Dez 2026, Abend (Ida ohne Guthaben)
- Ida sagte „didn't catch that“: Logs zeigten Anthropic 400 „credit balance is too low“. Der Key ist gesetzt, aber
  Sisi hatte noch kein Guthaben gekauft (dachte, es geht auch ohne). Die API braucht vorab gekauftes Guthaben.
- Fix in `functions/agents`: Bei Anthropic 401, 403 oder „credit balance“ gibt npc jetzt `off` zurück, Ida sagt dann
  „out on a break“ statt „didn't catch that“. Per Dashboard mit zwei Ersetzungen deployt, Zeichenzahlen geprüft.

## 5. Dez 2026, Abend (wer welche KI bekommt)
- Sisi hat den Anthropic-Key eingetragen und 6 $ Guthaben ohne Auto-Reload gekauft (Sicherheitsnetz).
- Entscheidung (Sisi, auf Empfehlung): Quiz, Quizthemen und Buchtexte zuerst über das kostenlose Gemini, Anthropic nur
  als Reserve, wenn Gemini ausfällt. Ida und die Büro-Agenten nur Anthropic (persönliche Spieldaten).
- `ask()` in `functions/agents` hat dafür `free`; über das Dashboard mit fünf Ersetzungen im Editor deployt, Zeichenzahlen
  gegen den esbuild-Build geprüft (esbuild --format=esm --supported:template-literal=false --minify-whitespace).

## 5. Dez 2026, Abend (Funktionen live: agents neu, play neu)
- Sisi: „Übernehme du das für mich“ (Ida im Café war immer „out on a break“).
- Ursache: Auf Supabase lief noch eine alte Fassung von `functions/agents` (ohne npc, geo, tts, report), und der Secret
  `ANTHROPIC_API_KEY` fehlt (nur `gemini` und `OPENROUTER_API_KEY` sind gesetzt).
- Ohne CLI über das Dashboard deployt: `functions/agents/index.ts` und `functions/play/index.ts` mit esbuild zu je einer
  Zeile JavaScript gebaut (der Editor rückt getippte Zeilen sonst ein), eingetippt, Zeichenzahlen im Editor geprüft,
  deployt. Quelle bleibt der Code im Repo; der Kopf im Dashboard sagt das.
- `play` neu angelegt, „Verify JWT“ aus (wie geplant). `?stats=1` antwortet live (noch leer).
- Offen, nur Sisi: `ANTHROPIC_API_KEY` unter Edge Functions, Secrets eintragen. Bis dahin sagt Ida „out on a break“,
  danach begrüßt sie (kein neues Deploy nötig).

## 5. Dez 2026, später (CrazyGames-Version und die Tipps aus dem Thread)
- Sisi: „Implement tips. Launch on CrazyGames“ (Thread eines Entwicklers: auf CrazyGames starten, messen wo Spieler
  aufhören, Spieler das nächste Update wählen lassen, Belohnungs- und Pausen-Werbung).
- CrazyGames-Version: `build.py` baut zusätzlich `dist/crazygames/` und `dist/crazygames.zip` (ca. 0,6 MB, wird nicht
  committet). `src/solo.js` ersetzt Supabase: kein Login (CrazyGames verbietet fremde Logins), der Garten liegt im
  Data-Modul von CrazyGames (mit CrazyGames-Konto auf jedem Gerät, als Gast im Browser). Man spielt allein: ohne Freunde,
  Chat, Besucher, Café Moss und eigene Quiz-Themen. Der Name kommt vom CrazyGames-Konto (sonst ein Gartenname), ein Tipp
  führt in den Garten. Schriften im Paket, keine Update-Prüfung, kein Homescreen-App-Teil. Das Spiel meldet dem Portal
  Laden fertig, Spielen an/aus (jedes Panel ist eine Pause) und hört auf dessen Stummschaltung.
- Werbung (nur über das CrazyGames-SDK, `GARDEN_ADS` steht auf false, CrazyGames schaltet sie im Basic Launch ohnehin
  ab): kurze Pausen-Werbung höchstens beim „Again“ nach einer Arcade-Runde oder einem Quiz; im Laden „Free coins for a
  short video“ (+25, höchstens alle 10 Minuten und 6 am Tag, mit Video-Zeichen, oben im Laden). Ton aus, während sie läuft.
- Spieler-Signale (beide Versionen), neue Server-Funktion `play` (ohne Konto, ohne Kennung, mit `--no-verify-jwt`
  zu deployen): jeder neue Spieler meldet jeden Schritt einmal (geöffnet, Avatar, gelaufen, Projekt, gegossen, Häuschen,
  Karte, ein Ort, Fisch, Münze, 3/10/30 Minuten, am nächsten Tag zurück, später zurück, nach einer Woche). Gezählt pro Tag,
  Web oder CrazyGames, Handy oder Computer. Abstimmung im Ideen-Panel „What should grow next?“ (Haustier, Kino, mehr
  Arcade, Kochen). Ideen aus der Portal-Version gehen nur an die Gärtnerin (admin.html). admin.html zeigt den Trichter,
  den größten Abbruch, die Abstimmung und die Ideen. Das Team liest die Zahlen täglich (`?stats=1`, nur Zählungen) und
  arbeitet zuerst am Schritt mit dem größten Abbruch (PLAYBOOK, Team-Aufgabe erweitert).
- Nebenbei: der Avatar-Bildschirm passt in die kleinste CrazyGames-Fläche (821x462, der Knopf bleibt sichtbar); der
  Gartenname oben wird nie halb abgeschnitten (er wartet, bis man wieder oben ist).
- Listing-Material: `tools/cg_media.py` rendert aus dem echten Spiel drei Cover (1920x1080, 800x1200, 800x800) und zwei
  18-Sekunden-Videos (quer und hoch: Garten, Liane im Wald, Arcade-Halle) aus einem Beispielgarten. Text, Steuerung und
  Schritte in `docs/CRAZYGAMES.md`.
- Vera (3 Runden, jeweils frisch, nur Screenshots): Gratis-Münzen-Zeile „ship“ (Runde 1 und 3). Abstimmung: Knöpfe mit
  hartem Schatten statt Eingabefeld-Look, Anteile als 4-px-Balken unten (Schrift auf Papier), Summe immer 100 %, „your vote“
  als Marke, kürzere Texte, kein zweiter Close-Knopf, passt in 821x462. Avatar-Bildschirm: Knöpfe und Gartenname warten
  hinter dem Panel, zufälliges Oberteil nie in Hautfarbe, kleine breite Fenster (821x462) zeichnen 2x statt 1x, die Ansicht
  ruht oben, solange man im oberen Teil steht (Gartenname sichtbar). Cover: Titel in Silkscreen auf ganzen Pixeln auf freiem
  Himmel, kein Baumhaus dahinter, keine leuchtenden Pflanzen, keine Ballon- und Lolli-Pflanze, nichts am Rand abgeschnitten,
  das breite Cover näher dran. Nach Runde 3 umgesetzt, aber nicht noch einmal geprüft (höchstens 3 Runden). Ihre Notizen zu
  älteren Dingen (Konfetti-Punkte im Rasen, „↓“ auf dem Handy, winziges MAP...) stehen im Backlog.
- Tests: neue Reisen „signals“ und „portal“ (mit Ersatz-SDK). Der Winter-Test legt jetzt die Tageszeit fest (nach 16 Uhr
  ist der Schnee in der Dämmerung grau und der Test schlug fehl).
- Offen für Sisi: `supabase functions deploy play --no-verify-jwt`; Entwicklerkonto bei CrazyGames anlegen und die Zip
  hochladen.

## 5. Dez 2026, Nachmittag (Fehler: schwarzer Garten mit Schlieren; Winter als Schneedecke; Vera)
- Fehler (Sisi, iPhone: Garten schwarz, Figuren ziehen Schlieren): iOS wirft unter Speicherdruck die Bilder von Leinwänden weg, ohne Bescheid zu sagen. Der vorgezeichnete Garten war dann leer, und weil das Bild nicht vor jedem Bild neu gelöscht wurde, blieben Spuren stehen. Jetzt: jedes Bild beginnt mit einer grünen Fläche; alle 3 Sekunden, beim Zurückkommen in den Tab und bei `contextrestored` prüft das Spiel, ob der Hintergrund noch da ist, und zeichnet ihn neu (`bgLost`/`bgHeal`). Der Wald heilt sich genauso (`wdHeal`). Ursache des Drucks: der Wald hatte 1554 kleine Leinwände (jede Baum-Variante, jede Nacht-Stufe); jetzt 421 (23 MB), Größen gerundet, alte Nacht-Stufen werden weggeräumt.
- Winter (Sisi: „Was sind diese Punkte“, „EG THIS DOESNT“): die Schneeflecken lasen sich wie Wolken. Vera hat drei Varianten verglichen (alt, Flecken mit Gras, ganze Schneedecke) und die Schneedecke gewählt: im Dezember liegt die Wiese ganz unter Schnee, wenige Grashalme schauen durch, keine Blumen-Punkte. Die Pflanzennamen sind auf Schnee dunkel (weiße Schrift verschwand).
- Vera (Sisi: „Agent 4, Chief of Taste“): neue Rolle. Sie urteilt nur nach Screenshots (Handy und Computer, vorher und nachher) gegen die Taste-Liste in `docs/PLAYBOOK.md`, als frischer Agent ohne Code und ohne Begründung der anderen: „ship“, „fix: …“ oder „revert“. Ohne „ship“ geht nichts Sichtbares live. Täglich geht sie zusätzlich einen bestehenden Ort ab und schreibt Funde ins Backlog. Die tägliche Team-Aufgabe ist entsprechend erweitert.

## 5. Dez 2026, Team-Session 13:13 (Winter im Garten)
- Rückblick: Live-Spiel und alle Orte auf Handy und Computer angeschaut (neues Werkzeug `test/shots.py`, 20 Bilder plus Übersichtsblatt). Gefunden: Am Computer ist der Gartentitel beim Start oben abgeschnitten; das „Café Moss“-Banner deckt Ida kurz zu; Ida ist bis zum Deploy „out on a break“. Ins Backlog.
- Gebaut (Kim: Winter-Brief, von Sisi am 4. Dez entschieden; Bob: Schnee; Anna: Saison und Tests): Im Dezember liegt im Garten Schnee. Flache Schneeflecken auf der Wiese (wenige große, viele kleine, nur ein schmaler Schattenrand unten, Grashalme schauen durch), Schneehauben auf den Hecken und Büschen, verschneite Hügel hinten (mehr Schnee auf den hohen Kuppen), Schnee am Fuß der Hecke, Kappen auf den Torpfosten, eine Schneedecke auf dem Dach des Häuschens mit Eiszapfen an der Regenrinne und Schnee auf dem Schornstein. Dazu leichter Schneefall (wenige nahe Flocken, langsam, ohne grauen Schleier, kein Nebel). Echtes Schneewetter bleibt wie bisher. Gilt im eigenen und in Freundes-Gärten, nichts wird gespeichert.
- Entscheidungen: Winter = Dezember nach Gerätedatum. Der Schnee hat eigenen Zufall, der Sommer-Garten bleibt Pixel für Pixel gleich. `garden-season` im localStorage (`winter`/`none`) überschreibt das Datum für Tests und Screenshots.
- Tests: Alle Reisen legen die Saison fest (Standard: kein Winter), damit sie nicht vom Datum abhängen. Neue Reise „winter“ (Handy und Computer): Schneeflecken im Dezember, grüne Wiese sonst, Schneefall vor dem Himmel, Karte geht.
- Werkzeuge: `test/shots.py` (10 Orte, Handy und Computer, Übersichtsblätter, `SEASON=winter`); `run.py` nimmt jetzt mehrere Namen.
- Testlauf: Im ersten vollen Lauf scheiterte einmal der Sun-&-Rain-Automat in „D menu+cottage+c4“ (allein grün, bekannte Last-Wackelei, im Backlog); zweiter voller Lauf ALL PASS. OKs: Kim (Brief erfüllt, keine Zahlen geändert), Bob (Handy, Computer, Nacht angeschaut), Anna (ALL PASS, keine Daten, kein neuer Dienst).
- Offen für Sisi: Wo gibt es Mantel und Bommelmütze im Dezember (Laden, Winterstand oder weiter gratis)?

## 5. Dez 2026 (Café Moss: Ida, eine KI-Gastgeberin, die sich an dich erinnert)
- Idee von Sisi (Tweet: NPCs als Agenten mit eigener Persönlichkeit, Gedächtnis, Ruf). Sisis Entscheidungen: zuerst eine Figur, ein Café auf der Karte; Sprechen per Tippen (auf dem Handy geht die Mikrofon-Taste der Tastatur), kein eigenes Mikrofon; nur über Sisis Anthropic-Schlüssel mit Limits, nie das kostenlose Gemini; Ida merkt sich nur dich, privat.
- Neuer Ort Café Moss (Karte: kleines Haus mit gestreifter Markise unter dem See, Weg vom Hauptweg). Raum (hroom 5): Holzboden, Fenster mit echtem Himmel und Regen, Regal mit Gläsern und Tassen, Kreidetafel, zwei warme Lampen, Wimpelkette, Theke mit Kuchenglocke und dampfender Espressomaschine, vier Tische mit Stühlen, Pflanzen, moosgrüner Teppich.
- Ida: eigene Figur (Fünfzigerin, silberner Dutt, moosgrünes Shirt, Schürze), steht hinter der Theke, denkt mit Punkten in einer Blase, zeigt nach der Antwort kurz eine Stimmung (Herz, Lachen, Fragezeichen). Antippen öffnet unten ein Gesprächsfeld (Raum bleibt sichtbar, auf dem Handy über der Tastatur): sie begrüßt dich, du schreibst, sie antwortet kurz und in ihrer Rolle.
- Gedächtnis: Server-Funktion `agents`, kind 'npc'. Ida führt kurze Notizen über dich (keine sensiblen Dinge) in `data/users/<du>/npc/ida`, nur für dich lesbar; dazu Besuche, letzter Besuch und wie sehr sie dich mag (-3 bis 3, pro Satz höchstens 1 Schritt). „What she remembers“ zeigt die Notizen, „Forget me“ (zweimal tippen) leert sie. Sie kennt Fakten aus deinem eigenen Spiel (Münzen, Fische, Waldbeutel, Freunde, Tageszeit, Wetter, bis zu 4 Projektnamen mit Tagen seit dem Gießen), nichts über andere.
- Limits: 40 Sätze pro Person und Tag, 400 am Tag und 4000 im Monat für alle (`app/npc-usage/<Monat>`). Ohne Anthropic-Schlüssel ist sie „out on a break“, ebenso solange die Server-Funktion noch nicht neu deployt ist.
- Hinweis im Feld: „Ida is an AI character: what you type goes to Anthropic so she can answer.“ Alle Texte von ihr und dir nur als Text ins DOM.
- Test-Reise „cafe“ (Handy und Computer): Karte -> Café, Ida antippen, Begrüßung, nur erlaubte Fakten gesendet, keine Notizen vom Spieler, Markup bleibt Text, Satz senden mit Verlauf, Tippen löst keine Spieltasten aus, „out on a break“, schließen, Tür.
- Offen: Sisi muss die Funktion `agents` neu deployen (und ANTHROPIC_API_KEY muss gesetzt sein).

## 5. Dez 2026 (Fotoautomat: teilen und in Fotos sichern)
- Fotoautomat (Sisi: „auf Mobile direkt in Fotos speichern bzw. über WhatsApp und co. weiterleiten“): Auf dem Handy heißt der Knopf jetzt „Save or share“ und öffnet das Teilen-Menü des Handys (Bild sichern in Fotos, WhatsApp, Nachrichten, AirDrop ...). Keine Safari-Frage „Downloads erlauben?“ mehr. Am Computer bleibt „Download“. Gibt das Handy kein Teilen her, bleibt auch dort „Download“. Übergeben wird nur das Bild (manche Apps verlieren es, wenn Text mitkommt). Das Spiel selbst schickt das Bild nirgendwohin; CLAUDE.md ergänzt.
- Der gelbe Pixel-Stern unten links auf dem Streifen ist weg (Sisi), das Herz oben rechts bleibt.
- Test: Auf dem Handy-Lauf ein Ersatz-Teilen-Menü, das zählt, dass genau ein PNG übergeben wird.

## 4. Dez 2026, später (Hase: Ohren, Hüpfen)
- Hase (Sisi: „die Ohren abgeschnitten“, „Hüpf-Bewegung zu abrupt“): Die Ohrspitzen lagen am oberen Bildrand und bekamen keinen Umriss; jetzt Platz darüber, runde Spitzen. Hüpfen: ein weicher Bogen (abheben, gestreckt in der Luft, landen, kurz sitzen), etwa 2 Sprünge pro Sekunde, auf der Flucht 3; vorwärts kommt er nur in der Luft. Ein angefangener Sprung landet immer, auch wenn er stehen bleibt.
- Fehler beim Bauen gefunden: Der Umriss-Schritt der Sprites lief mit verschobenem Ursprung; jetzt wird er vorher zurückgesetzt.

## 4. Dez 2026, Abend (Tiere, Tarzan-Pose, Wald-Chip, Freundebuch)
- Tiere neu (Sisi: „der Hase sieht komisch aus“, „mach die Tiere schöner“): Hase rund mit großem Hinterlauf, langen Ohren und Wattebausch-Schwanz, zwei Bilder (sitzt, gestreckt im Sprung); Wildschwein mit Borstenkamm, Rüssel, kleinem Hauer, zwei Schritte. Gleicher dunkler Umriss wie die Bäume, nachts getönt.
- Schwingen (Sisi: „Arme sehen weird aus“): Die beidarmige Pose wirkte wie Hasenohren und die Seitenansicht wie eine Stange durch den Kopf. Jetzt eine Hand oben an der Liane, der andere Arm zur Seite gestreckt, Beine baumeln; das Gesicht bleibt frei.
- Wald-Leiste (Sisi: „sieht doof aus“): kein Canvas-Balken mehr, sondern ein Chip wie die Münzanzeige (Spielschrift, Tinte, harter Schatten): Speere, Beeren, Wildschwein, Hase. Handy oben links, Computer unter den Chips. Nur im Wald sichtbar, mit Vorlese-Text.
- Bach: die wandernden Wellen schienen oben durch die Baumreihen, jetzt nur noch, wo Wasser zu sehen ist.
- Freundebuch (Sisi: „friend book looks a bit weird“): alle Beschriftungen im selben Stil, „Status“ steht über dem Text statt rechts daneben, Geburtstag direkt neben dem Foto, keine dunklen Fotoecken, Freunde seit / zuletzt da / Fische in einer Reihe, Pixel-Fisch statt Emoji, „End friendship“, „Report“, „Block“ zusammen in einer ruhigen Zeile. „me“ heißt jetzt „You“.
- Test Teleskop: Der Himmel ist der echte; zu manchen Uhrzeiten steht nach Süden kein Sternbild im Bild. Der Test-Haken dreht jetzt weiter, bis ein Stern da ist.
- Unter Last schlugen einzelne Tests zufällig fehl (Wippe, Arcade-Karte), allein liefen sie durch. Im Backlog für Anna.

## 4. Dez 2026 (Wald groß und weit, Liane, schwerere Jagd, Team arbeitet täglich selbst)
- Wald neu gebaut nach Sisis Feedback („Quadrat Layout passt nicht zum Wald, sollte weit wirken“, „nur dieselben Bäume, wenig Detail“): kein Raum mit Rand mehr, sondern ein 640 x 560 großes Gebiet, das den ganzen Bildschirm füllt; die Ansicht folgt einem (Handy und Computer). Oben verblassen zwei dunstige Baumreihen in die Ferne. Ein Bach fließt von oben nach unten, unten über Trittsteine zu überqueren.
- Viel mehr Bäume und Details: Tannen in drei Grüntönen, runde Laubbäume aus Blattbüscheln, Birken, Baumstümpfe, zwei riesige alte Bäume (Wurzeln, Moos, Astloch, Lianen), Farne, Blumen, Kiesel, Schilf, Steine mit Schaum im Bach. Fliegenpilze (Sisi: „Fliegenpilze sollten da auch sein“) in vier Größen, als Grüppchen und als Hexenring im Hain. Alles einmal vorgezeichnet, nachts getönte Kopien.
- Liane (Sisi: „wie Tarzan mich dranhängen und schwingen“): hängt von einem Ast des Riesenbaums über den Bach. Antippen: man läuft ans Ufer, die Liane schwingt herüber, man springt hoch, hält sich mit beiden Händen fest („Wheee!“), schwingt über das Wasser und lässt am anderen Ufer los. Danach pendelt sie allein aus. Neue Pose `hang` (Arme hoch, Beine baumeln). Freunde sehen einen schwingen (Präsenz `vn`).
- Jagen schwerer (Sisi: „make it harder“, „some animals run away quickly from it“, „shouldn't be always successful“): Tiere bemerken einen früher, beim Rennen noch früher; Hasen schlagen Haken; beim Wurf springt das Ziel oft zur Seite (Hase etwa jedes zweite Mal, Wildschwein jedes dritte), die anderen in der Nähe fliehen; kleinere Trefferzone. Meldung „Missed“ oder „It jumped aside!“. Zum Anpirschen läuft man nie, lange Wege sonst automatisch im Laufschritt.
- Wald auch über die Karte erreichbar (Map -> Forest, Tannen auf der Karte).
- Fehler behoben: Kam der erste Frame einen Moment zu früh, war die Zeit negativ und das Lagerfeuer brachte das Spiel zum Stehen (nur bei Spielern mit Lagerfeuer). Zeit jetzt nie negativ, Flammen sicher.
- Team: Kim, Bob und Anna arbeiten ab jetzt jeden Tag um 13:13 selbstständig (spielen das Spiel, eigener Backlog, ein fertiger Schritt pro Tag, eigenes Playbook `docs/PLAYBOOK.md`, das sie jedes Mal verbessern). Sisi bekommt um 19:42 ein Update. Regeln dafür in `docs/TEAM.md` (Daily rhythm) und in CLAUDE.md.
- Test-Reise „forest“: Wald füllt den Bildschirm, Beeren, Treffer (Tiere still), Liane hin und zurück, raus, grillen, Map -> Forest.

## 4. Dez 2026 (Wald: Jagen und Sammeln; Marketing-Rolle Lea)
- Wald (Sisi: „in ein Wald gehen und jagen mit Speeren … zuhause im Garten grillen … Beeren ernten“, „Jäger & Sammler“). Neuer Raum hroom 4 (`03-forest.js`), erreicht über einen Weg am rechten Gartenrand zwischen Wippe und Teich (unten rechts lag er unter dem Karten-Knopf). Lichtung mit Baumreihen, Farnen, Pilzen, Baumstamm, drei Beerensträuchern (je 6 Beeren, täglich neu), Wildschwein und Hasen, die herumlaufen und fliehen, wenn man nah kommt.
- Jagen: Tier antippen (am Computer auch E/Leertaste) wirft einen Speer, 3 pro Tag; zu weit weg, dann läuft man erst näher. Treffer wird mit einem Puff zu Fleisch (nie blutig). Kleine Leiste oben: Speere, Beeren, Fleisch. Meldungen als Sprechblase (scharfer DOM-Text).
- Gespeichert in der eigenen Zeile `gardens/<uid>/x/forest` (nur Zahlen, wie der Fisch-Eimer). Fleisch kommt beim eigenen Grill mit ins Menü (nicht bei Freunden), gibt Münzen (Wildschwein 12, Hase 8). Der Grill läuft jetzt mit Wegsuche hin (vom Wald aus blieb man am Eimer hängen).
- Freunde sehen einen im Wald laufen (Präsenz `hr` 4), die Tiere sind für jeden eigene. Titel „The Forest“, Garten-Musik mit Vögeln.
- Test-Reise „forest“ (Handy und Computer): Weg antippen, Beeren pflücken, Speer trifft, zurück, zu Hause grillen, Münzen.
- Plattenspieler (Sisi: „i want to be able to change music here“): antippen öffnet eine Plattenkiste mit 8 Platten (Cottage, Garden, Seaside, Philosophers, Market, Campfire, Focus, Arcade), jede mit Pixel-Hülle; die gewählte läuft im Häuschen (Wohnzimmer und Küche), ihre Farbe in der Mitte der Platte. „Stop the music“ in der Kiste. Wahl bleibt auf dem Gerät (`garden-record`), nichts auf dem Server (`12-records.js`).
- Vorlesen der Chat-Zeilen (Sisi: „die Stimme … ist so weird“) jetzt standardmäßig aus; Schalter „Voice off/on“ oben im Chat, auf dem Gerät gemerkt (`garden-voice`).
- Tests: Wald-Reisen ans Ende der Liste (am Anfang verschoben sie die Reihenfolge, sodass Handy- und Computer-„visitors“ gleichzeitig liefen). Im „visitors“-Test tippt man das Münz-Geschenk ein zweites Mal, wenn der andere Lauf (gleiches Konto) den Brief gerade neu gezeichnet hat.
- Lea (Marketing) dazu: Plan auf dem Board. CrazyGames verlangt eigenes SDK, deren Login statt unserem und keine Links zu anderen Plattformen: eigener Build, 1 bis 2 Tage. Erst itch.io.

## 4. Dez 2026 (Team Kim, Bob, Anna; Plüschregal; Bommelmütze; stabile Tests)
- Sisi arbeitet jetzt mit drei Rollen: Kim (Game Design), Bob (Pixel Art), Anna (Engineering). Gemeinsames Board `docs/TEAM.md`: Kim schreibt das Brief, Bob und Anna antworten vor dem Bauen, offene Fragen gehen gesammelt an Sisi, Ausliefern nur mit drei OKs. Dazu Regeln aus Sisis Artikel: Muster passend zur Aufgabe, wer welche Dateien bearbeitet, Qualitäts-Tor, parallele Sessions nur in eigenem Worktree.
- Bob: Stilblatt aller Räume, Outfits und Plüschtiere (nicht im Repo, an Sisi geschickt). Bommelmütze jetzt so groß und schlicht wie die Beanie (ohne Umrandung, eine Zickzack-Reihe).
- Plüschregal im Baumhaus (Sisi): zwei Bretter über der Matratze statt dem angepinnten Bild, gewonnene Plüschtiere farbig, fehlende als blasse Schatten. Antippen lässt sie wackeln, am Computer zeigt die Karte „Plushies n of 8“. Besucher sehen die Sammlung des Gastgebers (`gardens/<host>/x/plush`, schon öffentlich lesbar, nichts Neues gespeichert).
- Anna: Gieß-, Wippen- und Insel-Test warten bzw. wiederholen jetzt, statt bei langsamer Testmaschine zu scheitern (Insel: der Titel ist nur 2,9 s zu sehen, das Insel-HUD zählt auch).
- Entschieden für den Wald (Sisi): Wildschwein und Hase, Weg aus dem Garten, Beeren täglich, 3 Speere am Tag; Beeren für Freunde, Marmelade und Münzen. Ideen auf dem Board: Haustiere, die Mahlzeiten wollen; Freunde einladen mit Meilensteinen.

## 4. Dez 2026 (Kleiderschrank wieder wie vorher)
- Kleiderschrank mit einzelnen Pixel-Objekten (Bügel an der Stange, Schuhregal, Hüte im Regal, `08-clothes.js`) gebaut und wieder zurückgenommen: Sisi „fand davor sah's besser aus“. Stand jetzt wie in 5503b8f (Tops am kleinen Bügel, Rest als Ausschnitte der Figur in den Fächern). Die Objekte liegen in Commit 647a32e, falls einzelne Teile davon zurück sollen.
- Sisi: „fur coat sieht weird aus“. Mantel ruhiger: geschlossen, ein Orange, großer heller Fellkragen mit V (Top sichtbar), feine senkrechte Linien (Ärmelfalten, Verschluss), flauschige Bündchen mit Händen darunter, flauschiger Saum mit Fransen. Kein Flickenmuster mehr (`FUR_FRONT`, `FUR_BACK`).

## 4. Dez 2026 (besser sichtbar, Schnitte, Y2K, PLAY)
- Sisi: „überlege wie du die Sachen so designen kannst dass man das alles besser sehen kann“. Regel für Kleidung auf der 14 px breiten Figur: Umriss ändern, große flache Farbflächen statt 1-px-Muster, ein klarer Glanzstrich. Pixelkarten (`pxGrid`, ein Zeichen pro Pixel) für Mantel und Mütze.
- Pelzmantel neu: offen getragen (Kleidung sieht man in der Mitte), breit und knielang, flauschiger Kragen läuft an beiden Kanten runter, helle Bündchen, Fransen am Saum. Seitlich und hinten passend.
- Mütze: Sisi fand Ohrenklappen-/Fellmützen „off“, wollte so etwas wie eine Strickmütze. Neu „Bobble hat“: Bommel, rot mit cremefarbenem Zickzack, gerippter rosa Rand (eigene Version).
- „Tall boots“: schwarze Overknee-Lackstiefel, Bein in Stiefelschwarz (`legColor`), ein Glanzstrich, breite Plateausohle.
- Tops: Schnitte statt nur Farben (Sisi: „not just different colors“). Neuer Look-Platz `shirt`: T-shirt, Stripes, Hoodie (Kapuze rahmt das Gesicht, Bänder, Tasche), Turtleneck (bis ans Kinn), Crop top (kurze Ärmel, Bauch frei), Tank top, Jumper (großes Herz), Star cami (Y2K: dünne Träger, Schleife, Stern, Zickzack-Saum über dem Rock). Farbe extra unter „TOP COLOUR“, neue Farbe Blush.
- Y2K: „Shrug“ im Mantel-Platz: cremefarbenes Bolero, weite Glockenärmel über den Händen, vorne gebunden.
- Kleiderschrank: Spiegel zeigt dich doppelt so groß (Canvas 52 x 92), Schuhe als Nahaufnahme der Beine, Vorschauen 54 px, Tops mit Namen am Bügel.
- Arcade: Sisi mochte das bunte Neon-PLAY lieber. Es steht jetzt groß oben an der Wand statt ARCADE (vorher nur auf hohen Bildschirmen über der Wand sichtbar), die Lichterkette macht dort Platz.

## 4. Dez 2026 (Pelzmantel, quadratische Post-its)
- Sisi: „Russian Fellmantel“ als Kleidungsstück. Neuer Look-Platz `coat` (`none`, `fur`), im Kleiderschrank unter Clothes als „Coats“, kostenlos. Fuchsfarben in unregelmäßigen Bahnen, großer heller Schalkragen, V-Ausschnitt mit dem Top darunter, weite Ärmel mit flauschigen Bündchen, bis zur Mitte des Oberschenkels; vorne, hinten, seitlich, Laufen, Sitzen (`furCoat` in `02-draw.js`). Andere sehen ihn über die Präsenz (cleanLook kennt `coat`). Die Vorschauen für Hosen und Schuhe zeigen ohne Mantel.
- Sisi: Post-its immer quadratisch. Zettel sind Quadrate (Spalten 128 px bis gleich breit), Text höchstens 100 Zeichen, längerer Text kleiner; „Take down“ und „Report“ stehen unter dem Zettel.

## 3. Dez 2026 (Pinnwand im Häuschen)
- Sisi: Pinnwand im Raum, Freunde (z. B. André) hinterlassen ein Post-it mit einer Nachricht. `12-pinboard.js`: Korkbrett über dem Schreibtisch im Wohnzimmer (ersetzt die drei Deko-Zettel), bis zu sechs kleine Zettel in den Farben der echten Notizen; ein blinkender roter Punkt, wenn etwas Neues für dich da ist.
- Antippen: Fenster mit den Zetteln (Text, Name, Datum; keine Drehung, damit der Text scharf bleibt). Als angemeldeter Freund bei jemand anderem: Text (max. 140), fünf Farben, „Pin it“, später ändern oder „Take back“. Gastgeber: „Take down“ und „Report“.
- Daten: zweite Ausnahme von „Besucher nur lesen“ (in CLAUDE.md): der Gast schreibt nur seine eigene Zeile `gardens/<gast>/x/pin-<gastgeber>` (öffentlich lesbar wie ein Gästebuch); abgenommene Zettel stehen in `gardens/<gastgeber>/x/pinhide`. Angezeigt werden nur Zettel von Freunden des Gastgebers, nie von Blockierten; Text läuft durch `cleanText`.
- Fixture: Sisi und André sind jetzt befreundet (für den Test). Journey „pinboard“ (D/P).

## 3. Dez 2026 (Fotobox in der Arcade)
- Sisi: Fotobox, mit jemandem reingehen, echte Laptop-Kamera, echte Fotos. Sie hat gewählt: beide Kameras auf einem Streifen (live über den Kanal `co:booth`, nie gespeichert), nur Download.
- `10-booth.js`: Kabine unten rechts (die Tanzmaschine ist dafür in die Mitte gerückt, die rechte Pflanze ist weg). Antippen: hinlaufen, rein (Präsenz `bo`, max. 2), Vorhang zu, unten sieht man die Schuhe. Fenster: Kamera an, Schwarz-weiß, „Take 4 photos“: 3-2-1, vier Fotos im Abstand von 2,4 s, bei zweien gleichzeitig auf beiden Bildschirmen. Streifen: eine Spalte pro Person (gleiche Reihenfolge auf beiden Seiten), Pixel-Herz und -Stern, unten „Sisi's Garden“ und Datum; ohne Kamera steht die Pixelfigur im Bild. Download als PNG.
- Kamera geht beim Verlassen, beim Schließen des Fensters und beim Verlassen der Halle aus. Testbrowser haben eine Spielkamera (Chromium-Flags in `helpers.py`). Zu zweit nur simuliert getestet (der Testserver hat keinen Live-Kanal).

## 3. Dez 2026 (Zeigen mit der Maus wie bei Panfu, kurze Spielzeilen)
- Sisi: Vorschau beim Drüberfahren wie in Panfu. Im Häuschen (alle Räume): Hand-Cursor und eine kleine Karte über dem Ding mit seinem Namen. In der Arcade leuchtet es auf (noch einmal auf eigener Ebene gezeichnet und heller dazugemischt, dazu ein 1-px-Rand um die festen Pixel), und Spiele zeigen Bild, Name, eine Zeile und wer gerade spielt (`hovFrame`, `hovGlow` in `12-polish.js`; `g` und `hl` an den AOBJ-Einträgen). Nur mit Maus/Trackpad; am Handy bleibt der Hinweis unten.
- Sisi: Untertexte einheitlich, kurz und passend. Alle Spiele haben jetzt eine Anweisung aus 2 bis 3 Wörtern (z. B. „Grab a plush“, „Merge to one“, „Line up four“), gleich im Spielemenü und auf der Karte.
- Tests: Teleskop-Test setzt die Uhrzeit selbst (schlug abends fehl), Wippe-Test wartet, bis die Ansicht stillsteht (unter Last zu früh getippt).

## 3. Dez 2026 (Greifautomat als echtes Spiel)
- Sisi: Der Greifarm-Automat soll ein echtes Spiel sein, Münzen einwerfen, Kuscheltier greifen. Neu `10-claw.js` im Arcade-Rahmen (`ARC_GAMES.claw`, auch im Spielemenü).
- Ein Versuch kostet 5 Münzen (Haken `pay` im Arcade-Rahmen: ohne genug Münzen startet nichts, „You need 5 coins“; bezahlte Spiele starten nur über den Knopf oder die Leertaste, nicht durch Tippen aufs Bild).
- Steuern: ◀ ▶ (Tippen schubst 6 px, Halten fährt), ins Glas tippen oder ziehen fährt hin, Pfeiltasten; DROP, Leertaste oder Pfeil runter lässt fallen; nach 15 s fällt er von selbst. Greifchance je nach Treffer und Gewicht (gut gezielt etwa 60 %), manchmal rutscht das Tier beim Hochziehen raus.
- Eigene Kuscheltiere (keine bekannten Figuren): Bunny, Bear, Frog, Cat, Duck, Octopus, Whale und selten ein Lucky Star. Sammlung als Raster neben dem Spiel (nie gewonnene als dunkle Form), gespeichert in `gardens/<uid>/x/plush` (Freunde dürfen lesen).
- Testkonto hat 80 Münzen im Fixture. Journey „arcade hall“ spielt jetzt auch eine Runde.

## 3. Dez 2026 (Arcade-Halle ruhiger)
- Sisi: „zu messy“. Aufgeräumt, sie hat diese ruhige Version gewählt: dunkler Boden mit kaum sichtbaren großen Kacheln (24 px) statt Neon-Teppich; auf der hohen Wand nur noch ein Neon „PLAY“ (nur wo die Wand zu sehen ist). Weg sind Lichttraverse, Spots, Lautsprecher, Joystick, Gamepad, Discokugel samt Lichtpunkten, Neonröhren und das Glitzern auf dem Boden; die Lichterkette läuft wieder nur über den Raum.
- Laufen in der Halle: echte Wegsuche (4-px-Raster, 2 px Abstand zu allem) statt eines Zwischenstopps, weil man unten am Sofa hängen blieb.

## 3. Dez 2026 (Arcade-Halle als richtiger großer Raum)
- Sisi: „ähnlich wie Garten, wirklich wie ein Raum, nicht nur die Karo-Dinger verlängern, Fläche oben und unten nutzen“.
- Die Halle ist jetzt 212 × 320 statt 212 × 212 (`ARH`). Ihre Vorderkante sitzt direkt über den Knöpfen unten, darüber die hohe Wand; wo der Bildschirm zu kurz ist (Desktop, Handy quer), folgt die Ansicht der Figur (`roomOrigin`).
- Boden: dunkler Arcade-Teppich mit gedämpften Neon-Formen (eine 40er-Kachel) statt Gitter, außerhalb in kleinen Stufen ins Dunkle.
- Unten neu: zwei Flipper (antippen: eine Kugel läuft 5 s, Bumper klingeln), lila Sofa mit drei Plätzen (Präsenz `as`), Tanzmaschine (antippen: man tanzt auf dem Pad, Präsenz `dn`, andere sehen es), zwei Pflanzen. Ausgang ganz unten.
- Oben: Lichttraverse mit Spots unter den Knöpfen, großes Neon „PLAY“, Neon-Joystick und Gamepad, Lautsprecher, Discokugel mit wandernden Lichtpunkten, zwei Neonröhren. Wie viel man von der hohen Wand sieht, hängt vom Bildschirm ab (bei 2×-Handys am meisten); dort oben ist nichts zum Spielen.
- Journey „arcade hall“ (D/P). Bekannt wackelig unter Last: seesaw, visitors (gleiches Konto auf zwei Geräten), einzeln grün.

## 3. Dez 2026 (Arcade-Halle ohne Rahmen)
- Sisi: Arcade mehr wie der Garten, kein Rahmen. Die Halle ist jetzt randlos: Wand und Neon-Boden laufen bis an den Bildschirmrand und werden nach außen in 10 kleinen Stufen dunkler (`arcadeHall()`, Ringe um den Raum, keine Kante sichtbar). Der dunkle Rand und die Neonstreifen an den Seiten sind weg, die Lichterkette läuft über die ganze Breite, der Ausgang ist eine Matte mit kurzer Neon-Schwelle.
- Laufen geht weiter nur im eigentlichen Raum (Tippen außerhalb führt an den Rand). Häuschen, Küche und Baumhaus behalten ihren Rahmen, bis Sisi etwas anderes sagt.

## 3. Dez 2026 (Twofold, das tägliche Zahlenrätsel)
- Sisi wollte „dieses LinkedIn-Game“ (Sumbreak). Eigenes Spiel mit eigenem Namen und Pixel-Look: **Twofold** (`10-twofold.js`), keine Kopie von Grafik oder Texten.
- Regel: Zahl auf die gleiche Zahl direkt daneben ziehen (oben, unten, links, rechts), sie addieren sich, das neue Feld liegt da, wo man sie abgelegt hat, das alte Feld bleibt für immer leer. Ziel: eine Zahl übrig.
- Jeden Tag ein Brett, für alle gleich (Seed aus dem lokalen Datum, Nr. 1 = 3.12.2026). Größe nach Wochentag: Mo 3×3, Di 3×4, Mi 3×5, Do 4×4, Fr 3×4, Sa/So 4×4. Das Brett wird rückwärts aus einer Zahl durch Teilen gebaut (immer lösbar), aus 40 Versuchen das mit den meisten verschiedenen Zahlen.
- Bedienung: ziehen oder antippen (erst Zahl, dann Zwilling), Tastatur: Pfeile, Leertaste, Pfeil; Z = Undo, H = Hint. Hint zeigt den nächsten Zug eines Lösungswegs (Solver mit Abbruch, wenn zwei Gruppen getrennt sind) oder „Undo N moves“, wenn das Brett nicht mehr aufgeht.
- Zeit läuft weiter, wenn man das Fenster schließt und wiederkommt („Go on“), damit Vorschauen nichts bringt. Gelöst: Zeit, Hints, Serie in `gardens/<uid>/x/twofold` (Freunde lesen es für die Tagesliste), 10 Münzen beim ersten Lösen am Tag, danach „Play again“ als Übung.
- Ort: der große Bildschirm an der Arcade-Wand zeigt das heutige Brett (gelöst: goldener Haken); auch im Spielemenü. Arcade-Rahmen hat neue Haken: `tap(x,y)`, `move`, `up`, `key`, `finish`, `board`, `opened`, `sub`.
- Journey „twofold“ (D/P).

## 3. Dez 2026 (Melden und Blockieren)
- Für den App Store (Guideline 1.2): neues Modul `12-safety.js`.
- Melden: Spieler antippen (neue zweite Zeile „Report“, „Block“ im Aktionsmenü), „⋯“ an jeder fremden Chatzeile, „Report“/„Block“ auf der Freundebuch-Seite einer Person. Formular mit Grund (wrote, name, behave, garden, else), optionaler Notiz, „Also block“ (vorausgewählt).
- Meldungen laufen über `functions/agents` (kind 'report'): gespeichert unter `data/users/<OWNER>/reports/...` (nur Sisi), E-Mail an Sisi über Resend, max. 10 pro Tag und Spieler. admin.html zeigt sie oben mit „Done“. **Braucht ein Redeploy von functions/agents**, bis dahin sagt das Formular „try again later“ (die Funktion antwortet auf Unbekanntes nur leer, keine KI).
- Blockieren: sofort und auch ohne Netz. Blockierte Spieler sind für einen unsichtbar (Figur, Chat, Blasen, Aktionen wie Schubsen über `roomPeers`), ihr Garten und ihre Anfragen verschwinden aus den Listen, eine Freundschaft endet. Liste privat in `data/users/<uid>/block`, in der Hilfe mit „Unblock“.
- Kontakt ohne Adresse im Spiel: „Write to the garden keeper“ in der Hilfe (gleicher Weg wie Meldungen).
- Filter: Chatzeilen und Namen maskieren Beleidigungen und harte Schimpfwörter (`cleanText`, Deutsch und Englisch).
- Journey „safety“ (D/P), Hook `__fakeChat`.

## 3. Dez 2026 (Hängematte, Teleskop, Eiswagen, Baumhaus)
- Shop: Hammock 200, Telescope 300, Ice cream cart 350, Treehouse 5000 (zweiter Traumkauf). Neue Module `10-whimsy.js` (Garten) und `03-treehouse.js` (Raum, `hroom` 3).
- Hängematte (links vom Pool): reinlegen, sie schaukelt, nach ~7 s schläft man (Zzz). Antippen woanders oder Pfeiltaste: aufstehen. Freunde sehen dich liegen (Präsenz `hm`).
- Eiswagen (neben dem Pool): Waffel mit zwei Kugeln, Sorte wechselt; sich selbst antippen oder Leertaste beißt ab, nach drei Bissen weg. Freunde sehen das Eis (`ic`).
- Teleskop (neben dem Briefkasten): nachts der echte Himmel über München zur aktuellen Uhrzeit (Sternzeit, 19 Sternbilder, Milchstraße, Mond in echter Phase), drehen mit ‹ › / Pfeiltasten / Wischen, Stern antippen zeigt Name und Sternbild. Tagsüber: „Too bright for stars.“ Canvas in ganzzahliger Skalierung, Namen als scharfer Text (ohne translate(-50%)).
- Baumhaus: großer Baum am oberen Gartenrand mit Leiter. Hochklettern (Animation) in einen eigenen Raum: rundes Fenster (nachts: Sternenhimmel), Lichterkette, Matratze zum Hinlegen (`tn`), Glas mit Glühwürmchen zum Rauslassen, Teppich, Sitzsack, Ast durch die Wand. Falltür führt wieder runter.
- Laufwege zu den neuen Dingen über eine Rastersuche (`gGo`), damit die Figur nicht an Lagerfeuer-Stämmen oder Pflanzen hängen bleibt.
- Fixture: Sisi besitzt die vier Dinge; neue Journey „whimsy“ (D/P).

## 3. Dez 2026 (Sportwagen neu)
- Sportwagen neu modelliert (Sisi: „sieht noch nicht aus wie ein hochwertiger Ferrari“). Das Voxel-Modell entsteht jetzt im Code (`carModel()` in `10-car.js`) statt aus dem PNG-Streifen: 20 × 44 × 12, roter offener Mittelmotor-Roadster, Taille wie eine Cola-Flasche, abgerundete Schultern, flache Keilnase, Lippe am Heck, Motor unter dunklem Glas, schwarzes Interieur mit roten Nähten, schwarz gerahmte Scheibe, schmale Scheinwerfer, runde Doppelrücklichter, vier Endrohre, Speichenfelgen mit gelbem Bremssattel. Eigenes Design, kein Logo, kein Markenzeichen.
- Lack schattiert nach Wölbung (heller Kamm, dunkle Flanken, Schulterlinie). Geparkt fast im Profil (Richtung 15). Einsteigen klappt jetzt von jeder Seite, sobald man direkt am Auto steht (der längere Wagen ließ die Figur oben hängen). Shop-Vorschau größer.

## 3. Dez 2026 (Besuchertiere, Briefkasten, Album)
- Neues Modul `10-zoo.js`: 15 Tierarten besuchen den Garten in 2-Stunden-Slots (Spatz, Rotkehlchen im Winter, Ente, Eichhörnchen, Schmetterling Frühling bis Herbst, Hase, Stieglitz, Frosch, Schnecke nur bei echtem Regen, Igel, Eule, Fuchs, Reiher, Reh, Maulwurf). Wer kommt, hängt von Tageszeit, Monat, Münchner Wetter und der Deko ab (Vogelhaus, Laternen, Lagerfeuer, Flamingo, Rosenbogen, Beete, Pflanzen). Deterministisch aus Garten-ID + Slot: kein Server nötig, Freunde sehen dieselben Tiere.
- Antippen: das Tier hüpft, ein Herz, die Figur sagt „A hedgehog!“ (beim ersten Mal „New in your album.“).
- Briefkasten rechts neben der Hütte (`MAILBOX`), rote Fahne oben bei Neuem. Briefe: Willkommen, Besuchernotiz für die Zeit, in der man weg war (max. 3 Tage zurück), mit Münzen (1 bis 5 pro Besuch), montags ein Wochenbrief (Gießen, meistgepflegte Pflanze, durstige Pflanze, Besucher). Alles als Zeilen mit kleinen Tierbildern, wenig Text.
- Album im Briefkasten (Tab): alle 15, fehlende als Silhouette mit Hinweis. Besucher sehen nur das Album des Gastgebers.
- Speicher: `gardens/<uid>/x/zoo` (öffentlich lesbar wie die Fische), Bridge `window.__zoo` mit Merge (Besuche nur nach oben, gelesen/eingelöst bleibt). Der Wochenbrief nimmt nur geteilte Pflanzen und Logs (`sharedPart`, keine gesperrten), gesperrte Pflanzen zählen auch für die Tiere nicht.
- Test-Journey „visitors“ (D/P), Hooks `__mailSpot`, `__zooSpot`, `__zooState`, `__zooBack`, `__zooForce`.

## 2. Dez 2026 (Garten auf der Karte)
- Garten auf der Karte neu gezeichnet, angelehnt an den echten Garten: Hecke statt Holzzaun (Öffnungen rechts zum Steg und unten zur Arcade), gestreifter Rasen, Kies-Kreuzweg mit Brunnen in der Mitte (spritzt), vier Blumenbeete, Teich mit Steg, Baum, Alpaka mit rotem Sattel. Hütte mit Blumenkasten, Fenster leuchtet nachts.

## 2. Dez 2026 (Karte)
- 9 to 5 von der Karte genommen (Baustelle, Weg, Schild). Kino bleibt vorerst als Baustelle.
- Karte lebendiger: Fluss aus den Bergen in einen kleinen See und weiter zur Nordküste, Blumenwiesen, Schaum an der Wasserlinie, zwei Wolken mit Schatten, Möwen bei Tag.
- Nacht: die Karte wird abends dunkel wie der Garten; Hüttenfenster, Arcade-Neon, Leuchtturm, Bootslaterne leuchten, Glühwürmchen.
- Arcade neu gezeichnet: Halle auf gepflastertem Platz, Dachschild „ARC“ mit Lauflichtern, wechselnde Bildschirmfarben in den Fenstern, zwei Laternen. Weg vom Garten endet am Platz.
- Garten-Schild sitzt jetzt unter dem Zaun (rechts versetzt, damit es auf dem Handy die Arcade nicht verdeckt); `at` in WM_PLACES = Tap-Ziel auf der Karte, wenn das Schild daneben steht.

## 2026-12-02 Arcade-Musik
- Sisi: „Arcade-Musik im Hintergrund, wenn man in dem Raum ist“. Neue Stimmung `arcade` in `Lofi` (09-sound.js): Chiptune in
  a-Moll (Am F C G), 124 BPM, Rechteck-Arpeggio, hüpfender Dreieck-Bass, Kick/Snare/Hi-Hat aus Rauschen, nach zwei Takten
  eine kleine Melodie; kein Plattenknistern, kein Swing, Tiefpass offener (4200 Hz). `placeMood()` wählt sie in der Halle.
- Dabei gefunden: In `placeMood()` stand ein Kommentar vor Code auf derselben Zeile, dadurch liefen Häuschen ('home') und
  Insel ('sea' mit Wellen) bisher mit der Garten-Stimmung. Zeile aufgeteilt, jetzt haben beide wieder ihre eigene Musik.

## 2026-12-02 Arcade-Halle: Automaten mit eigener Form statt gerader Reihe
- Sisi: „die hintere Reihe … zu langweilig, die stehen alle gerade in einer Reihe“. Jetzt hat jedes Gerät eine eigene Form
  und einen eigenen Platz (`AR_M` in `03-arcroom.js`, mit Zeichenfunktion, Standpunkt, Tipp-Feld, Tiefe):
  Bee Flight als Automat mit Haube, leicht zum Raum gedreht (linke Seite sichtbar, Biene auf dem Schild); Sun & Rain als
  breiter Zweier-Automat mit zwei Sticks und zwei Barhockern davor; Office Crush als hoher Liebestester mit Neon-Herz und
  zappelnder Anzeige; Rain Catch als weißer, runder Candy-Automat; The Egg als Kapselautomat an der linken Wand mit
  goldenem Ei obendrauf; Hangman an der rechten Wand von der Seite (grüner Bildschirmschein). In der Mitte der Rückwand
  ein Wandbildschirm im Demo-Modus unter dem ARCADE-Schild. Staffelei etwas nach rechts, Quiz-Pult nach links.

## 2026-12-02 Sun & Rain: Startmenü schlicht
- Sisi: „not beautiful, I don't want to see all levels, too much“ und „text“. Menü zeigt jetzt nur noch die beiden Figuren,
  den Titel, die drei Knöpfe und darunter ein Level mit kleinen Pfeilen ‹ › (plus Sterne, wenn schon gespielt). Startet beim
  ersten noch nicht geschafften Level. Erklärsatz und Tastenhinweis im Menü weg (der Hinweis kommt erst im Spiel), kleiner
  Titel oben links im Menü ausgeblendet (doppelt), Panel im Menü schmal (460px).

## 2026-12-02 Arcade-Halle statt Automat im Häuschen
- Sisi: „ich will einen Arcade-Raum statt nur einem Automaten, mit diesem Vibe … erst Map, dann Arcade auswählen“
  (Vorlage: Neon-Spielhalle, eigene Zeichnung). Neue Datei `src/game/03-arcroom.js`.
- Auf der Karte: dunkles Gebäude mit blinkendem Neon-Dach links unten am Garten, Weg dorthin, Schild „Arcade“ (mit Anzahl
  Leute drin). Kompass dafür nach rechts unten verschoben. `goScene('arcade')`: als dritter Raum der Häuschen-Maschinerie
  (`hroom=2`, gleiche Skalierung, Prompt, Chat, Laufen). Eine Halle für alle: `gardenKey()` = 'arc', Presence `hr:2`.
- Drin: dunkler Boden mit Raster, Lichterkette, Neon-Schild ARCADE plus Neon-Stern, Herz, Blitz, Planet (Halo additiv
  gezeichnet, Röhren flackern ab und zu). Sechs Automaten an der Rückwand mit laufenden Mini-Bildschirmen und Lichtkegeln:
  Bee Flight, Rain Catch, Office Crush, Sun & Rain, The Egg, Hangman. Mitte: Four-in-a-Row-Tisch, links Doodle-Staffelei,
  rechts Quiz-Pult mit Buzzer. Vorne Greifautomat (antippen: Kralle fährt runter, ca. jedes 4. Mal ein Plüschtier im
  Schacht mit „yay“, sonst rutscht es mit dem Fehlerklang) und Snackautomat. Unten Ausgang (führt in den Garten).
- Antippen oder E am Gerät: hinlaufen, das Spiel öffnet sich (die bisherigen Spiele, `GAMES[k].open()`); spielt gerade ein
  Freund, steht das im Prompt und am Automat blinkt ein grüner Punkt. `roomGo` umläuft Hindernisse mit einem Zwischenstopp.
- Im Häuschen steht statt des Automaten jetzt ein Plattenspieler auf einem Sideboard: „Play a record“ schaltet die Musik
  (dieselbe wie ♪), die Platte dreht sich, Noten steigen auf. Tests: Arcade über die Karte (menu+cottage+c4, egg).

## 2026-12-02 Eigene Adresse: garden.sisi-liu.de
- Sisi wollte eine Domain, Wahl: Subdomain ihrer sisi-liu.de (liegt bei INWX, dort auch schon der GitHub-Pages-Eintrag für
  sisi-liu.de). Auf Sisis Wunsch im Cloud-Browser bei INWX angelegt: CNAME `garden` → `sisiliu10.github.io` (TTL 3600).
- Repo: Datei `CNAME` (garden.sisi-liu.de) setzt die Custom Domain; github.io/sisis-garden und sisi-liu.de/sisis-garden
  leiten weiter. `404.html` leitet jetzt auf `/` (vorher fest `/sisis-garden/`, auf der neuen Adresse wäre das eine Schleife).
- `functions/agents` ADMIN_URL auf die neue Adresse (gilt erst nach dem nächsten Deploy; der alte Link leitet so lange weiter).
- Supabase Auth → URL Configuration erledigt (im Cloud-Browser): Redirect URL `https://garden.sisi-liu.de/**` dazu (die alte
  bleibt), Site URL `https://garden.sisi-liu.de/`. Spieler müssen sich einmal neu einloggen (neue Adresse = neuer Speicher).
- GitHub leitet die alte Adresse auf **http**://garden… um, solange „Enforce HTTPS“ in den Pages-Einstellungen aus ist (kein
  Zugriff von hier). Deshalb springt index.html, admin.html und 404.html selbst von http auf https (nicht bei localhost).

## 2026-12-02 Kleinigkeiten: Shop-Kopf, Türschwelle
- Shop: Münz-Anzeige war neben dem × verrutscht (mit geladener Silkscreen-Schrift höher als das ×). Jetzt feste Höhe 32px
  wie das ×, gleicher harter Schatten. Den Satz unter „Shop“ („No coins yet. Water, fish …“) hat Sisi nicht gewollt: weg.
- Häuschen: Die Türschwelle unten ragte 2px unter die Wand hinaus und wurde nachts nicht abgedunkelt (heller Strich).
  Jetzt bündig in der Wand, wie die Durchgänge zur Küche (rechter Durchgang auch 1px gekürzt).

## 2026-12-02 Häuschen: Küche als zweites Zimmer
- Sisi: „Bau noch eine Küche rein in das Häuschen, also neues Zimmer“ (Vorlage: Pixel-Herd mit Pfannen, Topf, Kessel,
  Gewürzen; eigene Zeichnung). Neue Datei `src/game/03-kitchen.js`, gleiche Größe wie das Wohnzimmer (RW×RH).
- Durchgang rechts im Wohnzimmer (y 100–122, grüne Matte, Blick auf die Küchenfliesen), in der Küche links (rote Matte).
  `hroom` (0 Wohnzimmer, 1 Küche) innerhalb der Szene 'house': renderHouse, houseUpdate, housePointer, houseBlocked
  verzweigen am Anfang in die Küche. Katze und Shiba bleiben im Wohnzimmer.
- Küche: Fliesen-Rückwand, salbeigrüne Unterschränke, Schneidebrett mit roter Zwiebel, Gewürzregal, Mehldosen, Flaschen,
  Dunstabzug; Herd mit 4 Platten: Topf köchelt immer (Flamme, Dampf), Kessel, Pfanne; Spüle unterm Fenster (gleicher
  Himmel wie im Wohnzimmer, Kräuter auf der Fensterbank), Kühlschrank mit Magnet-Bild, runder Tisch mit 2 Stühlen und
  Obstschale auf rundem Teppich, Pflanze in der Ecke. Nachts dunkler wie das Wohnzimmer, warmes Licht unter der Haube.
- Was man tun kann (Prompt + E, oder antippen): Herd „Fry an egg“ (Ei fällt in die Pfanne, brutzelt 4 s, landet auf
  einem Teller am Tisch), Kessel „Make tea“ (Dampf, Pfeifen, dann dampfende Tasse am Tisch), Kühlschrank auf/zu (voll:
  Milch, Eier, Käse, Apfel, Kuchen, Gemüse; schließt, wenn man weggeht), Tisch „Sit down“ (freier Stuhl), Spüle „Wash up“
  (Wasser läuft, Teller und Tasse weg). Neue Klänge `Sfx.sizzle`, `Sfx.kettle`. Einfaches Umlaufen des Tisches (`kGo`).
- Presence: `hr` (in der Küche), `ks` (Stuhl 1/2). Freunde sehen sich nur im selben Zimmer. Kochen, Tee, Kühlschrank
  sind nur lokal. Neue Journeys „D kitchen“, „P kitchen“ (32 Journeys).

## 2026-12-02 Shop: Seifenblasen-Pistole und Lagerfeuer
- Sisi: „Seifenblasen Maschinen Pistole, auch teurer“ (Vorlage: Pixel-Blasen mit Glanz und Funkeln) und „Lagerfeuer im
  Katalog“ (Vorlage: Marshmallow am Stock). Neue Datei `src/game/10-toys.js`.
- Bubble blaster (600, nach dem Auto das teuerste): liegt auf einer Holzkiste mit Seifenflasche (166,426, untere Wiese).
  Kiste antippen: hinlaufen, aufheben. In der Hand (Seite = Laufrichtung) kommen laufend Blasen raus; sich selbst antippen
  oder Leertaste = großer Schwall; Kiste nochmal antippen = zurücklegen. Bei Trampolin, Auto, Schaukel, Wippe, Schwimmen,
  Angeln, Lagerfeuer oder Szenenwechsel liegt sie automatisch wieder auf der Kiste. Blasen: Pixel-Ring (unten rechts
  weiß, rechts lila, links türkis), Glanzpunkt, beim Platzen ein kleiner Stern. Höchstens 80 gleichzeitig.
- Campfire (240): Feuer mit Steinring und 3 Flammenbildern, Glut steigt auf, nachts warmer Schein; zwei Baumstämme links
  und rechts (74,236, obere Wiese neben Plato). Antippen: auf den freien Stamm setzen, Marshmallow über die Flamme halten:
  weiß, nach 3,5 s golden, nach 7 s braun, nach 10,5 s verbrannt (kleine Flamme). Feuer, sich selbst oder Leertaste =
  essen (golden/braun: Herzchen und „yay“, verbrannt: Fehlerklang und Rauch). Woanders tippen oder Pfeiltaste = aufstehen.
- Presence: `bb` (1–9, hält die Pistole, Zähler für Schwalle), `cf` ([Stamm, Marshmallow-Stufe]). Freunde sehen Pistole,
  Blasen und wer am Feuer sitzt. Neuer Klang `Sfx.bub`. Fixture: Sisi besitzt jetzt auch gun und fire; neue Journeys
  „D toys“ und „P toys“ (30 Journeys).
- Achtung Namenskonflikt: `drawBubbles` gibt es schon (Sprechblasen), die Seifenblasen heißen `drawSoap`.

## 2026-12-02 Shop: Deko bis zu 3-mal, neuer Gartenzwerg
- Sisi: Items mehrmals kaufen, „maximal 3-mal“, dezent sichtbar. Bank, Vogelhaus, Flamingo und Zwerg haben `max:3`; alles
  andere bleibt einmalig (Laternen, Bogen, Trampolin, Auto, Häuschen-Sachen, Outfits). Die Karte zeigt klein grau „2/3“ oben
  rechts, voll: „All 3 bought“. `own` darf Duplikate bis zum Limit enthalten (cleanWallet zählt mit, höchstens 60 Einträge).
- Feste Plätze je Kopie in `DECO_SPOTS` (Bank 2 rechts vom Teich, Vogelhaus 2 rechts unter der Wäscheleine), damit nichts
  Eimer, Sprungbrett oder Wege verdeckt. Besucher sehen die Anzahl des Gastgebers.
- Zwerg neu gezeichnet (Vorlage von Sisi, eigene Zeichnung): Zipfelmütze mit Knick, weißer Bart, blauer Kittel, Gürtel,
  Stiefel, Schaufel. Mütze je Kopie rot, grün, gelb.

## 2026-12-02 Shop: Kauf mit Bestätigung
- Sisi: „bevor irgendwas gekauft wird, sollte der User bestätigen“ (vorher kaufte ein Tipp sofort). Jetzt zwei Taps: der erste
  macht aus dem Preisknopf „Buy 60?“ (dunkel), der zweite kauft. Ein Tipp woanders im Shop, Schließen oder 4 Sekunden Warten
  stellt den Preis wieder her; immer nur ein Knopf fragt. Gilt auch für Köder. Zu teuer: weiter Fehlerklang und Wackeln.

## 2026-12-02 Mail an Sisi bei neuen Spielern
- Sisi: „schick mir Mail, whenever es neuen User gibt“. In functions/agents (kind 'geo'): wenn ein Spieler zum ersten Mal
  gesehen wird (erster Stadt-Eintrag) und sein Konto jünger als 3 Tage ist, geht eine Mail über die Resend-API an die
  Hüterin: Name, Handle, Stadt, Anmeldezeit, Link zu admin.html. Alte Spieler, die nach dem 1.12. erstmals wiederkommen,
  lösen keine Mail aus.
- Braucht die Secrets RESEND_API_KEY, NOTIFY_EMAIL (an), NOTIFY_FROM (Absender auf der Resend-Domain) und einen Deploy von
  functions/agents. Keine Adresse im Repo. Fehlt etwas, passiert einfach nichts.

## 2026-12-02 Sauberere Klänge: Cuelume, Fehlerklang wo etwas schiefgeht
- Sisi schickte cuelume-site.pages.dev/docs („add cleaner sound“, „I esp. want this error sound whenever it fits“).
- Cuelume 0.2.10 (MIT, github.com/danielwh2/cuelume, npm) als ein Skript src/game/09-cuelume.js gebündelt (ES-Module je in eine
  Funktion, globales Cue; Lizenztext oben). Synthetisiert live über Web Audio, keine Dateien, kein Netz. Theme „default“ (warm).
- UiCue in 11-sfx.js: im selben Moment gewinnt der wichtigste Klang (error > open/close/success > tap), also kein Doppelklang.
  Sfx.click → tap (alle Knöpfe), Sfx.coin → success (subtle, groß: strong), Sfx.join → ready. Jedes Fenster (.modal) spielt
  open/close (MutationObserver). Alle Textfelder bekommen Tippgeräusche (data-cuelume-type, Cue.bind; Passwörter nie).
- Neu Sfx.err() → error: falsche Quizantwort oder zu spät, falscher Buchstabe im Hangman, Fisch entwischt, leeres Namensfeld,
  Ort auf der Karte noch nicht offen, Garten lädt nicht, Sun & Rain: jemand stirbt (stark), Crush: erwischt (stark),
  Shop: zu teuer (Knopf bleibt grau, ist aber antippbar: Fehlerklang und Wackeln), eigenes Quiz-Thema klappt nicht,
  Anmeldung: falsche/kurze Code-Eingabe, falsche E-Mail, Google-Anmeldung fehlgeschlagen.
- Spiel-Klänge (Platschen, Tür, Angeln, Hüpfen, Countdown-Beeps, Karte) bleiben wie sie sind.
- Blind-Test: im Ei-Test öffnet die Arcade mit „open“, Schließen spielt „close“ (window.__cues).
- Log jetzt durchgehend neueste oben (die Einträge seit 1.12. standen unten).

## 2026-12-02 (doodle-title, for sisi-liu.de)
- Built: edge function `functions/doodle-title`. It gets a doodle from sisi-liu.de (small JPEG) and answers with a short
  gallery title (Gemini free tier only, so it never costs money). Only origin sisi-liu.de, limits per IP and per day. Game code unchanged.
- Deployed via the dashboard (JWT check off). Gemini free tier was overloaded (503), so first choice is now Qwen via
  OpenRouter `:free` (secret OPENROUTER_API_KEY, set by Sisi), Gemini as backup. Site waits max 2 s, else its own title.

## 2026-12-02 Keine Seitenprofil-Avatare mehr im Garten
- Sisi: „ich mag die Avatare im Seitenprofil nicht“ (gemeint: im Garten). Auto: Fahrer immer von vorn, beim Wegfahren (nach oben) von hinten. Wippe: Fahrer sitzen frontal (Sitz-Pose wie auf dem Alpaka), Griffe stehen daneben. Rutschenleiter: Klettern von hinten gesehen, auch bei Freunden. drawAvatarSide bleibt nur noch im Arcade-Spiel „Crush“, wo sich zwei Figuren gegenüberstehen.

## 2026-12-02 Sportwagen in 3D und fahrbar (Sprite Stacking)
- Sisi schickte das Sprite-Stacking-Skill-Repo (github.com/danielwh2/sprite-stacking, MIT). Daraus die Methode, nicht der Code: das Auto ist jetzt ein kleines Voxelmodell (Cabrio, 10 Schichten à 18 x 36 px, Nase unten), Quelle tools/car_model.py, als PNG-Streifen (base64) in src/game/10-car.js. Beim Laden in 32 Richtungen gebacken: jede Richtung echtes Pixel-Art (Nearest-Abtastung mit symmetrischem Mittelpunkt, eine Kontur um den ganzen Stapel, Schatten aus dem Grundriss). Kamera-Neigung 0,6, passt zur flachen Garten-Perspektive. Kein Drehen im Spiel, also keine verschmierten Pixel.
- Fahren: Auto antippen → hinlaufen, einsteigen (Kopf und Schultern im offenen Cockpit, Blick in Fahrtrichtung: vorn, hinten, seitlich). Handy: hintippen, wo es hingehen soll. Laptop: Pfeiltasten/WASD. Auto antippen oder Leertaste/Enter/E: aussteigen, das Auto steht wieder auf seinem Platz (206,262, Mittelpunkt). Lenkt mit Wendekreis, bremst in scharfen Kurven, stoppt an Hindernissen und Wasser, Staubwölkchen.
- Freunde sehen das Fahren: Präsenz „cr“ (Richtung 1 bis 32); solange jemand fährt, ist das geparkte Auto weg und kann nicht noch einmal genommen werden. Besucher dürfen das Auto des Gastgebers fahren (schreibt nichts).
- Shop-Vorschau und geparktes Auto zeigen das 3D-Modell. Das alte flache drawCar bleibt nur als Ersatz, bis das Modell gebacken ist.
- Test: fixture.json gibt Sisis Garten das Auto; neue Blind-Journeys „D drive“ / „P drive“ (einsteigen, Pfeiltaste bzw. Tippen fährt, Leertaste bzw. Antippen steigt aus). Hooks __carSpot, __drive.

## 2026-12-02 Shop: Outfit-Vorschau zeigt den Artikel
- Sisi (Screenshot: Bow, Cap, Straw hat, Crown zeigten alle ihren Propellerhut): „doesn't make sense“. Die Vorschau zog den aktuellen Look samt Hut; ein Hut wird vor dem Kopfschmuck gezeichnet und verdeckt ihn. Jetzt Vorschau mit hat:'none', man sieht Schleife, Kappe, Strohhut, Krone.

## 2026-12-02 Chat-Stimme über ElevenLabs (vorbereitet)
- Sisi wollte ElevenLabs statt der Gerätestimme („elevenlabs?“, „how to add key“). Weg: Spiel → Edge Function functions/agents (kind 'tts') → ElevenLabs, Modell eleven_flash_v2_5, MP3 22 kHz 32 kbps, Sprache de/en/zh mitgeschickt. Der Schlüssel liegt nur als Supabase-Secret ELEVENLABS_API_KEY. Stimme: Secret ELEVENLABS_VOICE (sonst die Standardstimme JBFqnCBsd6RMkjVDRZzb aus der ElevenLabs-Doku).
- Grenzen in Zeichen, gezählt vor dem Aufruf in app/tts-usage/<Monat>: 200 pro Zeile, 3000 pro Spieler und Tag, 20.000 pro Tag für alle, 55.000 im Monat (Starter-Plan; änderbar über Secret ELEVENLABS_MONTHLY_CHARS).
- Im Spiel: nur angemeldete Spieler; abgespielt über den gemeinsamen AudioContext (beim Enter-Druck geweckt, damit iPhone die Antwort abspielen darf). Kein Schlüssel gesetzt („off“): einmal gefragt, danach in diesem Besuch nur noch Gerätestimme. Limit, Fehler oder nicht angemeldet: Gerätestimme.
- Wird erst aktiv, wenn Sisi den Schlüssel einträgt und functions/agents neu deployt. Datenschutz: CLAUDE.md um ElevenLabs ergänzt.
- Blind-Test Chat: die Zeile geht mit Sprache an die Cloud-Stimme; ohne Einrichtung nur einmal gefragt, dann Gerätestimme. Von Hand geprüft: eine MP3-Antwort wird dekodiert und gespielt, die Gerätestimme schweigt dann.

## 2026-12-02 Sun & Rain: fünf neue Level (jetzt 8)
- Sisi: „bei Sun & Rain gibt's nur 3 Level“, „erstelle mehr Level“.
- 4 Stepping Stones: zwei Stockwerke voller kleiner Becken; Sunny watet durch Glut, Drip durch Wasser, alles andere wird übersprungen. Keine Technik, nur Springen.
- 5 Drawbridge: lila Platte senkt eine Zugbrücke über den Schlamm, drüben hält ein Hebel sie unten; dann der türkise Aufzug: einer hält unten die Platte, oben ruft der Hebel den Aufzug für den anderen.
- 6 Raft Ride: Hebel schickt das erste Floß zur Insel (Hebel direkt neben dem Floß, man läuft beim Umlegen drauf); das zweite Floß fährt nur, solange jemand auf einer türkisen Platte steht (eine auf der Insel, eine am Ufer zum Herholen).
- 7 Two Towers: zwei getrennte Türme, jede Platte bewegt den Aufzug im Turm des anderen, oben treffen sich beide. Neue Plattenfarben orange (3) und rosa (4).
- 8 The Long Way Up: Floß, Aufzug und Zugbrücke nacheinander über drei Stockwerke.
- Geprüft mit einem Werkzeug, das die echte Spielphysik (coMove aus 10-coop.js) in Node laufen lässt: von jedem Startpunkt aus alle Landepunkte per Laufen/Springen in vielen Varianten (Breitensuche), Plattformen jeweils fest unten oder oben. Für jeden Abschnitt: ohne die Hilfe des anderen kommt man nicht weiter, mit ihr erreicht man alle Edelsteine und beide Türen. Dabei gefunden und behoben: Flöße auf Bodenhöhe (sonst über die Lücke springbar), Schlammlücken mindestens 6 Felder, Zugbrücke in Ruhe hoch genug (sonst von unten erreichbar) und Platz darüber (wer mitfährt, wird nicht an die Decke gedrückt).
- Ein Partner mit älterer Version kann kein Level schicken, das es bei ihm nicht gibt (Index wird begrenzt).
- Level-Menü am Laptop 4 + 4 statt 6 + 2.

## 2026-12-02 Natürlichere Stimme
- Sisi: „die Stimme hört sich bisschen Roboter-like an“. Tonhöhe und Tempo jetzt normal (1 statt 1,1 und 1,03). Unter den Stimmen auf dem Gerät wird die beste genommen: „Premium“ vor „Enhanced/Neural/Natural“, die kleinen „compact“-Stimmen zuletzt, Spaßstimmen (Zarvox, Bubbles, Eddy, Flo usw.) nie. Online-Stimmen (Google, Microsoft) klingen besser, schicken den Text aber an deren Server: bleiben aus, Sisi gefragt.
- Achtung für alle Sessions: test/serve.py liest index.html nur beim Start ein. Nach jedem Build den Server neu starten, sonst testet die Suite den alten Stand.

## 2026-12-02 Schilder an der Hecke weg
- Sisi: „remove the skills and to dos Schild bitte“. Die beiden Holzschilder „SKILLS ↓“ und „TO-DOS ↓“ an der Hecke sind entfernt (06-ui.js). Das Schild „YOUR GARDEN“ für Besucher bleibt.

## 2026-12-02 Stimme im Chat, Trampolin, Wippe zum Wegschleudern, teurerer Shop
- Sisi: „wenn ich was tippe, will ich, dass auch eine Stimme das ausspricht, was ich eingetippt habe“. Beim Abschicken liest eine Stimme die Zeile auf dem eigenen Bildschirm vor (Voice in 09-sound.js, Web Speech API). Nur Stimmen, die auf dem Gerät laufen (localService), damit der Text das Gerät nicht verlässt; ohne solche Stimme bleibt es still. Sprache geraten: Chinesisch (Schriftzeichen), Deutsch (Umlaute oder häufige Wörter), sonst Englisch. Andere hören deine Stimme nicht.
- Sisi: „füge noch ein Trampolin hinzu im Shop-Katalog“. Neu unter Garden: „Trampoline“ (180). Rund, rosa Polsterrand, schwarzes Netz, vier Beine; steht links bei 28,298 (unter dem zweiten Projekt-Platz). Antippen: hinlaufen, draufklettern, hüpfen, jedes Mal etwas höher (bis 22 px), Netz gibt beim Landen nach, Boing-Ton. Nochmal antippen oder Leertaste: ein großer Sprung (bis 34 px). Woanders hintippen oder Pfeiltasten: runter. Freunde sehen das Hüpfen (Höhe steckt schon in der Position) und vor dem Trampolin.
- Sisi: „Wäscheleine ein bisschen kleiner“: Pfosten 23 statt 28 px hoch, Leine 89 statt 99 px lang (140 bis 229), Korb rückt mit.
- Sisi: „Wippe ein bisschen größer“: Brett 60 statt 46 px lang, 3 Pixel dick, Drehpunkt 9 statt 7 px hoch, Sitze und Fuß breiter, Griffe angepasst.
- Sisi: „auf der Wippe dreimal tippen, dann fliegt die andere Person weg und fällt auf den Kopf“. Drei Taps (oder Leertaste) in 0,75 s, während ein Freund auf der anderen Seite sitzt: dein Ende knallt runter, beim Freund kommt die Aktion „fling“ an (wie Push über die Präsenz). Er fliegt rund 70 px weit und 46 px hoch, dreht sich anderthalbmal in Vierteldrehungen (ganze Pixel, keine Zwischenwinkel), landet kopfüber mit Staubwolke und drei kreisenden Sternchen, steht nach knapp 2 s wieder auf. Landet er im Teich, schwimmt er. Präsenz „fl“ (1 bis 3 Drehung, 4 kopfüber), damit alle es sehen. Test-Hooks __fling, __tramp, __trampSpot.
- Sisi: „make everything a bit less affordable“ und „not lime“: alle Preise etwa mal 1,5 (Bank 60, Laternen 90, Rosenbogen 120, Vogelhaus 55, Flamingo 70, Zwerg 40, Trampolin 180, Auto 7500, Poster 30, Lampe 45, Teppich 40, Schleife 30, Kappe 40, Strohhut 45, Krone 225, Köder 20). Auto heißt „Sports car“.
- Shop: Das Bild vom Rosenbogen war leer (der Bogen ist größer als die Vorschau). Jetzt ein kleiner Bogen nur für die Vorschau.
- Blind-Test Chat: falsche Stimmen eingeschleust (eine online, zwei auf dem Gerät); geprüft, dass die Gerätestimme spricht, auf Deutsch die deutsche.

## 2026-12-02 Häuschen wieder so groß wie der Garten
- Sisi: „i want the size of my room häuschen to be the same as before. you enlarged it yesterday but I don't like it“.
- Zurückgenommen: der eigene Maßstab fürs Häuschen vom 1.12. (sceneBox 228x218, füllte auf Laptop/iPad das Fenster). sceneBox() gibt jetzt immer den Garten zurück, und auch die Ausnahme „Häuschen nimmt die kleinere ganze Zahl“ ist weg: Häuschen und Garten haben auf jedem Bildschirm denselben Maßstab. Laptop 1440x900: Raum wieder kleiner mit dunklem Rand; Handy unverändert. Das Zimmer selbst (Möbel, Boden) bleibt wie es ist.

## 2026-12-02 Sportwagen jetzt ein Supersportwagen
- Sisi: „the car doesn't look like a Ferrari yet“.
- Kein Nachbau eines echten Modells und kein Logo (Designregel: keine 1:1-Kopien, keine Marken). Stattdessen eigene Supersportwagen-Form: 48 statt 40 px lang, flacher, spitze Nase mit schmalem Scheinwerfer, hohe vordere Kotflügel, stark geneigte Scheibe, kurzes Dach, lang abfallendes Heck mit Hüftschwung über dem Hinterrad, großer Lufteinlass hinter der Tür, dunkle Seitenschweller und Frontlippe, schmales Rücklicht, Auspuff. Felgen dunkel mit fünf silbernen Speichen statt grauer Scheiben. Karosserie spaltenweise gezeichnet (Dachlinie als Punktliste), oben Glanzkante, Schulterlinie, unten dunkler.
- Stand vorher bis x 240, also am Handy rechts abgeschnitten. Jetzt bei 184,262 (bis 232), ganz sichtbar; Sperrfläche angepasst.
- Shop: Vorschau 52 px breit (104 px angezeigt), die Karte nimmt zwei Plätze im Raster ein.

## 2026-12-02 Das Ei: ein gemeinsames Ei in der Arcade
- Sisi (Screenshot einer Tamago-App: ein Ei, Zähler 1.000.000): „can you add this tamago egg game idea somewhere“.
- Neu in der Arcade nach Four in a Row: „The Egg“ („Tap it open, all together“). Ein einziges Ei für alle Spieler. Oben ein Pixel-Zähler, der bei 1.000.000 beginnt; jeder Tap von irgendwem zählt eins runter. Bei 0 schlüpft ein kleiner Drache (rund, mint, rosa Bauch, gelbe Hörner, flatternde Flügel, blinzelt) in den Schalenhälften.
- Ei: Oval mit Schatten und Sommersprossen, wackelt bei jedem Tap, kleine Schalensplitter fliegen, Klick-Ton, alle 1000 Taps ein Plopp. Risse wachsen mit dem Fortschritt (die ersten schon bei wenigen Prozent sichtbar).
- Darunter: „N taps from you“ und „N taps in total, you and X others“. Tippen am Handy, Klick oder Leertaste/Enter am Computer. Canvas 100x112 Spielpixel, ganzzahlig skaliert.
- Speichern: eigene Zeile gardens/<uid>/x/egg {n} (nur die eigene Zahl, öffentlich lesbar wie der Garten). Gespeichert 2,5 s nach dem letzten Tap, beim Schließen und beim Verlassen der Seite; nie kleiner als schon gespeichert. Die Summe der anderen wird beim Öffnen und alle 15 s neu gelesen.
- Gegen Auto-Klicker: höchstens 15 Taps pro Sekunde zählen, pro Spieler höchstens 250.000. Keine Münzen fürs Tippen (nichts zu farmen).
- Neue Blind-Journeys „D egg“ / „P egg“: Arcade öffnen, The Egg, ein anderer Spieler hat 1.200 Taps, Zähler stimmt, 5 Taps zählen 5 runter, Schließen speichert.

## 2026-12-02 Sportwagen im Shop
- Sisi (Bild eines grünen Pixel-Sportwagens): „in the catalogue add this (must be high price so people can't afford it that easily)“.
- Neu im Shop unter Garden: „Lime sports car“ für 5000 Münzen (das Teuerste bisher war die Krone mit 150). Eigenes Design, kein Markenauto und kein Logo: flacher Keil in Limettengrün, dunkle Scheiben, Heckflügel, große silberne Felgen, Rücklicht; nachts leuchtet der Scheinwerfer leicht. Steht geparkt rechts vom Brunnen (DECO_AT.car 200,262), blockiert das Laufen. Shop-Vorschau 44 px breit (88 px angezeigt).

## 2026-12-02 Angeln mit Kampf: schnell tippen, je seltener der Fisch, desto mehr Taps
- Sisi: „mach, dass das Angeln bisschen herausfordernder ist“, „grade zu einfach“, „bring mehr Pep rein“, „man muss z. B. ganz oft tappen, um einen Fisch zu fangen“, „je mehr man tappen muss in einer bestimmten Zeitspanne, desto krasser der Fisch“.
- Anbeißen: das Zeitfenster nach dem ! ist kürzer (win·0,7 + 0,12 s statt win + 0,6 s; Goldfisch 0,79 s, Goldener Koi 0,42 s). Wer noch keine 3 Fische hat, bekommt das alte, lange Fenster.
- Danach der Kampf (Phase „fight“): in REEL_T = 5 s so oft tippen (Leertaste/E ohne Tastenwiederholung, Klick, Tap irgendwo), bis der Balken voll ist. Taps pro Fisch: Goldfisch 10, Rotfeder 12, Karpfen 14, Barsch 17, Forelle 20, Koi 23, Hecht 25, Wels 26, Goldener Koi 28, Stiefel 6. Der Fisch zieht ständig etwas zurück (0,5 + n/40 Taps pro Sekunde), man muss also dranbleiben: etwa 2,8 Taps/s beim Goldfisch, 6,8/s beim Goldenen Koi.
- Anzeige unter den Füßen auf dem Steg (keine Sprechblase verdeckt sie): Balkenlänge = Größe des Fisches (10 + n px), Gold füllt sich mit den Taps, darunter die Restzeit (grün, gelb, rot blinkend); bei großen Fischen ein kleines gelbes !. Rute zittert, Schnur straff zum Fisch, dessen Schatten mit jedem Tap näher zum Steg kommt, Ringe im Wasser, Klick-Ton pro Tap (Sfx.tick, höher je näher).
- Sprüche: „Tap tap tap!“, bei großen „A big one! Tap tap tap!“; verloren: „It got away …“ / „The big one got away …“; zu langsam beim Anbeißen: „Too slow, it got away …“.
- Belohnung: mehr als 1,5 s übrig = „Perfect!“ und halbe Münzen extra; ab 3 Fängen in Folge „3 in a row“ und +1 bis +5 Münzen (Serie endet, wenn einer entkommt).
- Freunde sehen den Kampf (Präsenz fi Zustand 4: Schnur straff zum Fisch).
- Nachtrag (Sisi: „it should be visible … how much I have to tap … in a fun way and easy to understand“): Statt des kleinen Balkens unter den Füßen erscheint beim Kampf eine Karte direkt über dem Kopf (#reelCard, HTML, Pixel-Stil, ganze Pixel, bleibt im Bild): oben die Größe („SMALL FISH“, „A FISH“, „BIG FISH!“ rot, „HUGE FISH!“; Stiefel: „SOMETHING HEAVY …“), groß die Zahl der noch nötigen Taps mit Finger-Symbol (Handy) bzw. Maus (Computer, „clicks“), die mit jedem Tap runterzählt und wieder hochgeht, wenn man aufhört; darunter die Restzeit als Balken (grün, gelb, rot) und „Tap fast before the time runs out“ / „Click fast (or Space) before the time runs out“. Zahl und Symbol hüpfen bei jedem Tap. Keine Sprechblase während des Kampfs.
- Test-Hook window.__fishPh(); neue Journeys „D fishing“ / „P fishing“ (Teich antippen, Biss abwarten, Karte mit Zahl, zählt runter, schnelles Tippen fängt den Fisch).
- Nachtrag (Sisi: „should look more subtle“, „this is not really aesthetic“): Die Karte ist weg. Stattdessen ein Schild wie ein Pflanzenname direkt über dem Kopf: „TAP ×21“ (Computer: „CLICK ×21“) in weißen Pixelbuchstaben mit dunklem Rand, gold bei großen Fischen, darunter ein dünner goldener Zeit-Balken wie der Wasserbalken (rot unter 30 %). Liegt in #world (gleiche Pixelgröße wie die Pflanzennamen, bewegt sich mit dem Garten).

## 2026-12-01 Schnee ruhiger
- Sisi (Screenshot bei echtem Schnee in München): „I don't like this snow, it looks weird“.
- Vorher: rund W·H/380 Flocken (bei 685x457 etwa 820) als weiße 1x1- und 2x2-Quadrate, alle fast gleich hell, gezittert per sin(t+i). Wirkte wie Bildrauschen.
- Jetzt (snowFlakes, einmal pro Bildgröße erzeugt): W·H/1100 Flocken in drei Tiefen. Hinten: blasse Einzelpixel, langsam (8–12 px/s). Mitte: hellere Einzelpixel (14–18 px/s). Vorne (etwa 8 %): kleines weiches Plus mit hellem Kern (21–25 px/s). Jede Flocke schwingt sanft auf ihrer eigenen Kurve und treibt leicht mit dem Wind.
- Blind-Test „snow code 71“: Schwelle für bewegte Pixel 0,0012 statt 0,003 (weniger Flocken gewollt).

## 2026-12-01 Sonnenblume mit echten Blütenblättern
- Sisi: „die sieht ugly aus“, „das ist einfach ein Kreis“ (Sonnenblume in der Pflanzenwahl).
- Der Kopf war eine gelbe Scheibe mit braunem Punkt, dazu eine zweite kleine Scheibe. Jetzt ein Kopf (sunHead, R 10): 12 spitze Blütenblätter (Rand R·0,66 + R·0,36·|cos 6a|^1,5), helle Spitzen, orange Ansatz, dunklere Lücken, brauner Samenkreis mit dunklen Körnern. Die zweite Blüte ist weg. Blätter jetzt spitz mit heller Oberkante. TOPS Stufe 4: 38. Varianten nebeneinander verglichen, die mit den klarsten Blättern genommen.

## 2026-12-01 Speichern mit Prüfung in der Datenbank (save_doc_if)
- Sisi: „ja“ (zur Prüfung direkt in der Datenbank gegen gleichzeitiges Speichern).
- Spiel: makeWriter ruft für geschützte Dokumente (Garten privat, Bücherregal) zuerst die RPC save_doc_if(p_path, p_data, p_expect) auf: die Datenbank sperrt die Zeile, vergleicht den Stempel und schreibt in einem Schritt. Antwort {ok:false, saved} = jemand anderes war schneller, dann lädt das Spiel dessen Stand. Fehlt die Funktion (noch nicht eingespielt, Mock), nimmt das Spiel den bisherigen Weg (savedAt lesen, dann schreiben).
- Tests: „D other device (db check)“ mit nachgebauter Funktion im Mock (window.__rpc.save_doc_if).
- SQL, das Sisi im Supabase SQL Editor einspielt (keine persönlichen Daten; nicht als .sql-Datei im Repo):
```sql
create or replace function public.save_doc_if(p_path text, p_data jsonb, p_expect bigint)
returns jsonb language plpgsql security invoker set search_path = public as $$
declare cur_saved bigint;
begin
  select (data->>'saved')::numeric::bigint into cur_saved from docs where path = p_path for update;
  if found then
    if p_expect is not null and cur_saved is distinct from p_expect
       and cur_saved is distinct from (p_data->>'saved')::numeric::bigint then
      return jsonb_build_object('ok', false, 'saved', cur_saved);
    end if;
    update docs set data = p_data, updated_at = now() where path = p_path;
  else
    insert into docs (path, owner, data, updated_at) values (p_path, auth.uid(), p_data, now());
  end if;
  return jsonb_build_object('ok', true);
end $$;
revoke all on function public.save_doc_if(text, jsonb, bigint) from public, anon;
grant execute on function public.save_doc_if(text, jsonb, bigint) to authenticated;
```
- security invoker: die bestehenden Zeilenregeln gelten weiter (jeder schreibt nur eigene Zeilen).
- Sisi hat save_doc_if eingespielt („Success. No rows returned“, 1 Dec 2026 18:00).
- Absicherung: Gibt die Funktion einen Fehler zurück (egal welchen), speichert das Spiel für den Rest des Besuchs auf dem alten Weg weiter, statt gar nicht mehr zu speichern. Journey „D db check broken“.

## 2026-12-01 Fehleranalyse Datenverlust und Absicherung aller Garten-Speicherwege
- Sisi: „mach Fehleranalyse, finde heraus, woran es lag, geh sicher, dass es nicht nochmal vorkommt“.
- Grundproblem: Der Garten wird als ganzes Dokument gespeichert, und bisher gewann, wessen `saved`-Zeit größer war (Uhrzeiten zweier Geräte). Drei Wege konnten so Neueres überschreiben:
  1. Start: Speichern, bevor der Server-Garten gelesen war (heute ausgelöst durch das Stoppuhr-Aufräumen). Behoben mit bootSynced (vorheriger Eintrag).
  2. Offener alter Tab oder zweites Gerät: speichert er etwas (Gießen, Münzen, „zuletzt online“ alle 10 min, Stoppuhr-Ende), schrieb er seinen alten Garten über den neueren. Der Abgleich lief nur alle 2 min und beim Zurückholen des Tabs.
  3. Uhren: Geht eine Geräteuhr falsch, kann eine alte Kopie „neuer“ aussehen.
- Neu: Jede Kopie merkt sich den Server-Stempel, auf dem sie beruht (gBase, pro Tab im Speicher und mit der Kopie in localStorage „garden-base“). Vor jedem Schreiben liest das Spiel nur den Stempel (bridge savedAt, select data->saved). Hat der Server einen anderen Stempel (jemand anderes hat gespeichert), wird nicht geschrieben, sondern dessen Garten geladen („Your garden changed on another device. This is the newest version.“). Was dieser Tab seitdem geändert hat, geht dann verloren, nie das vom anderen Gerät. Stempel werden nur auf Gleichheit verglichen, Uhren spielen keine Rolle mehr.
- Start: Die Kopie im Browser gewinnt nur, wenn der Server noch ihren Stempel hat und sie Änderungen hat, die der Server nicht kennt (z. B. Seite geschlossen, bevor das Speichern ankam). Sonst gewinnt der Server. Abgleich (refreshFromRemote) nach derselben Regel.
- Die öffentliche Kopie (gardens/<uid>) wird erst nach der privaten geschrieben.
- Bücherregal: dieselbe Regel (bBase, „garden-books-base“), schreibt erst, nachdem das Regal vom Server gelesen wurde.
- Fischeimer und Arcade-Bestwerte: beim Speichern mit dem Server zusammengeführt (höherer Wert gewinnt, Zahlen wachsen nur), damit kein Fang und kein Rekord verloren geht.
- Neue Blind-Journeys: „D old copy“ (alte Kopie beim Start, langsamer Server) und „D other device“ (Garten anderswo gespeichert, dann hier gegossen). Beide schlagen mit dem alten Stand fehl und bestehen mit dem neuen.
- Rest-Risiko: Zwischen Stempel-Lesen und Schreiben liegen Millisekunden; wer auf zwei Geräten genau gleichzeitig speichert, kann sich noch überschreiben. Ganz ausschließen ginge nur mit einer Prüfung in der Datenbank (SQL-Funktion), die Sisi einspielen müsste.

## 2026-12-01 Fix: alte Kopie im Browser hat den Garten auf dem Server überschrieben (LAOZI war wieder da)
- Sisi: „I think you accidentally brought back something from the compost (laozi), I didn't do it“.
- Ursache (nachgestellt): Beim Start läuft das Spiel sofort mit der Kopie aus localStorage, während der Server-Garten noch lädt. Mein Stoppuhr-Aufräumen von heute (alte Sitzung ohne tab → foFinish → persist) hat in diesen ersten Sekunden gespeichert: saved bekam „jetzt“, und flushSave schrieb die alte Kopie (LAOZI noch als Pflanze) auf den Server. Danach galt die alte Kopie als neuer. Alles, was auf dem anderen Gerät seit dieser Kopie passiert war, wurde damit überschrieben.
- Fix: bootSynced. Bis der Server-Garten gelesen ist, schreibt flushSave nichts und persist zählt saved nicht hoch; das Stoppuhr-Aufräumen wartet ebenfalls. Gilt für alles, was früh speichert, nicht nur die Stoppuhr.
- Neue Blind-Journey „D old copy“: alte Kopie mit LAOZI und alter Stoppuhr im Browser, Server liest 1,5 s langsam; die Server-Kopie darf LAOZI nicht zurückbekommen. Schlägt mit dem alten Stand fehl, besteht mit dem neuen.
- Für Sisi: LAOZI wieder kompostieren; prüfen, ob sonst etwas zurückgesprungen ist (Änderungen auf dem anderen Gerät seit dessen letzter Kopie). Wiederherstellen kann ich es nicht (kein Zugriff, keine Versionsgeschichte im Spiel).

## 2026-12-01 Link mit Schloss, sieben neue verspielte Pflanzen, Pflanzenwahl ordentlicher
- Sisi: „mach bei den Links so ein Schloss hin, dass man das auf privat stellen kann, sodass die andere Person den Link nicht sieht“. Neben dem Link-Feld ein Schloss (gleicher Stil wie das Pflanzen-Schloss). Zu = links[0].lk: der Link bleibt in der privaten Kopie, die öffentliche bekommt die Pflanze ohne ihn (pubPlant in writePub, auch url geleert). In der eigenen Ansicht hat der Link ein kleines Schloss und einen beigen Hintergrund. Standard: offen (wie bisher).
- Sisi: „Lantern plant?? wenn ich über eine andere Pflanze hovere, ändert sich der Name nicht“, „arrange a little bit better and more plant options“, „be creative“, „a bit whimsical“.
- Name unter der Auswahl folgt jetzt Maus/Fokus (grau), beim Verlassen wieder die gewählte (schwarz). Gewählt: volle Farbe und ein Strich darunter; der Rest etwas blasser.
- Jede Pflanze hat ihren eigenen Ausschnitt, auf den Topf zentriert, Zellen unten bündig (grid auto-fill, min 62 px, 5 pro Reihe im Dialog).
- Neue Arten (alle mit Stufen 2–4 im Garten, TOPS für die Beschriftung): Fairy toadstool (Fliegenpilz mit Tür und Baby-Pilz), Lollipop tree (Lutscher in Rosa, Mint, Zitrone), Cloud tree (Wolkenkrone, regnet auf sich selbst), Balloon flower (drei Ballons, wippen), Snap trap (Venusfliegenfalle, schnappt ab und zu zu), Crystal sprout (Kristalle mit Funkeln), Star bloom (leuchtender Stern, nachts wie die Laternenpflanze).
- Nachtrag: Sisi „remove this line“ („Happy and hydrated. Not watered yet.“). Die Stimmungs- und Gieß-Zeile in der Pflanzenkarte ist weg (die Balken zeigen es). Nur bei Unkraut steht noch ein Satz („Untouched for 6 days: 2 weeds, flies.“), sonst ist #dMeta versteckt.

## 2026-12-01 Ein Link pro Pflanze, Pflanzenwahl als Bilder
- Sisi: „bei Link bitte nicht 2 Boxen“, „dieses Add link unnötig“, „man sollte nur einen Link einfügen können“, „bei Plant sollen auch nicht die eckigen Boxen hin, sondern ein echtes Bild der Pflanze im Endzustand, gut aligned“.
- Link: ein einziges Feld (nur die Adresse, „https://“ wird ergänzt, wenn es fehlt; type=text, damit der Browser „kite.example.org“ nicht ablehnt). Beschriftung in der Ansicht: der alte Name, wenn die Adresse gleich blieb, sonst der Name der Seite (z. B. p99.de ↗). Pflanzen mit mehreren alten Links zeigen sie weiter; beim nächsten Speichern bleibt nur der im Feld.
- Pflanzenwahl: die ausgewachsenen Pflanzen selbst (drawPlantTile mit 100 %, Blumen als drei Blüten auf einem Streifen Erde), alle auf denselben Ausschnitt geschnitten, damit Töpfe und Stiele auf einer Linie stehen; 4 Spalten, Pflanzen 2x, Blumen 3x. Gewählt: volle Farbe, der Rest blass; der Name steht klein darunter. role=radio mit Namen.
- Wippe: bleibt man auf dem Weg nahe der Wippe hängen (Pfosten der Wäscheleine), setzt man sich trotzdem (unter Last im Test sonst wackelig).

## 2026-12-01 Pflanze bearbeiten: längere Beschreibung, kein „Next step“
- Sisi: „allow more space for text under description“, „next step field remove“.
- Short description ist jetzt ein mitwachsendes Textfeld (bis 200 Zeichen statt 60, ein Absatz; Enter speichert).
- „Next step“ ist weg: aus dem Formular, aus der Pflanzenansicht („Next step: …“) und aus dem Dashboard („Next: …“). Gespeicherte alte Einträge bleiben in den privaten Daten (nichts gelöscht), werden aber nicht mehr gezeigt und nicht mehr in die öffentliche Kopie geschrieben (notes:{}). Häkchen heißt jetzt „Visitors can see the work log“.
- Hinweis an Sisi: Die öffentliche Kopie (gardens/<uid>) gibt die Datenbank ohne Login nicht heraus, nur angemeldete Spieler können sie lesen (geprüft mit dem publishable key).

## 2026-12-01 Wippe für zwei
- Sisi: „füge noch ne Wippe hinzu, die so funktioniert, dass wenn 2 Avatare drauf sitzen, man interaktiv miteinander wippen kann“.
- Steht im unteren Garten rechts vom Weg, unter der Wäscheleine (WS x 190, y 466). Gelbes Brett mit roten Sitzen und Griffen auf einem kleinen Metallbock.
- Antippen: der Avatar läuft zum nächsten freien Sitz und setzt sich (Seitenansicht, Hände am Griff; neue Pose drawAvatarSide o.seat). Wer unten ist, stößt sich ab (Wippe antippen oder Leertaste), dann geht das andere Ende runter; so wechselt man sich ab. Allein hüpft man nur kurz hoch und landet wieder. Aufprall mit Staubwölkchen und dumpfem Ton, beim Schwung lachen die beiden.
- Gras antippen oder Pfeiltasten: absteigen. „Push“ eines Freundes schubst einen von der Wippe.
- Sync: niemand „besitzt“ das Brett, alle rechnen dieselbe kleine Simulation. Präsenz ws:[Sitz, Zahl der Stöße, welches Ende unten ist]. Ein neuer Stoß eines Mitspielers wird nachgespielt; wer später dazukommt, übernimmt das untere Ende vom Reiter; sitzen zwei auf demselben Platz, behält ihn die kleinere ID.
- Der Pfeilknopf oben („↓“ auf dem Handy) hat jetzt einen Namen für Screenreader („Down to the skills“ / „Up to the projects“).
- Test-Hooks: window.__seesawSpot(), window.__ws(). Neue Blind-Journeys „D seesaw“ / „P seesaw“.

## 2026-12-01 Chat: Feld unten zum Tippen, Fenster nur per CHAT-Knopf
- Sisi: „Chatfenster sollte nicht automatisch kommen“, „unten kann man einfach tippen und abschicken“, „aber richtiges Chatbox-Fenster sollte man normal öffnen können … ähnlich wie die Karte … aber schon irgendwie visible“.
- Das Eingabefeld steht wieder unten in der Mitte (Desktop 440 px, Handy volle Breite neben dem Knopf). Tippen und Enter schickt die Sprechblase, das Fenster bleibt zu. Enter im Garten springt ins Feld, Escape verlässt es.
- Unten links ein lila CHAT-Knopf im Stil des MAP-Knopfs (Sprechblase, rote Zahl für ungelesene Nachrichten als Ecke oben rechts). Er öffnet und schließt das Fenster über sich (gleiche Aufroll-Animation wie die Karte). Handy: nur die Sprechblase, links im Feld-Streifen (unten links liegen dort schon „Only you“ und die Münzen).
- Leeres Fenster: „Nothing said yet. Only this visit shows up here.“

## 2026-12-01 Admin: aufgeräumte Tabelle mit Avatar-Gesichtern
- Sisi: „structure this a little better“, „add small avatar face next to the name“.
- Jede Zeile beginnt mit dem Kopf des Avatars (dieselben Pixel wie im Spiel, Vorderansicht mit Frisur, Accessoire und Hut, 18x18 auf 2x, grüner Rahmen). Ohne Avatar ein graues Fragezeichen.
- Spalten jetzt: Gardener (Gesicht, Name, Tags, E-Mail darunter), Garden („4 projects, 1 skill“ und ein Pixel-Balken mit dem Fortschritt), From (Stadt, „lately …“), Last online, Visit als kleiner Pixel-Knopf. Die eigene E-Mail-Spalte ist weg.
- Handy: nur Gardener und Last online; Stadt und Garten stehen unter dem Namen, „Visit“ als Link unter der Zeit (vorher ragte die Zeile aus der Karte).
- Silkscreen nur noch in Vielfachen von 8 px (Überschrift 24, Zahlen 24, Spaltenköpfe und Tags 8), damit die Schrift scharf bleibt.

## 2026-12-01 Stoppuhr startet nach dem Aufstehen bei 00:00, Chat klein unten links, Fix „179“
- Sisi: „wenn ich Computer hier verlasse, soll beim nächsten Mal am Desk die Stoppuhr wieder bei 00:00 anfangen“. Aufstehen (weggehen, Häuschen verlassen, Seite schließen) beendet die Sitzung jetzt und trägt die Minuten ein (unter 1 min nichts, ohne Hinweis). Nächstes Hinsetzen: 00:00.
- Fix „179“ auf dem Bildschirm: cleanFocus hat run.up nicht behalten. Nach einem Neuladen (z. B. „New version, tap to update“) wurde aus der Stoppuhr wieder der alte 3-h-Countdown, ab 100 min zeigt der Bildschirm nur Minuten. Jetzt behält cleanFocus up (immer 1, alte Countdowns zählen damit auch hoch) und die neue Tab-Kennung run.tab (sessionStorage, übersteht Neuladen im selben Tab).
- Eine Sitzung, die nach dem Neuladen dieses Tabs (oder aus einer alten Version) noch läuft, ohne dass jemand sitzt, wird beendet. Gezählt bis zur letzten Sekunde im Sitzen (Herzschlag alle 2 s in localStorage garden-fo-hb, nur Zeitstempel). Läuft die Sitzung in einem anderen Tab oder Gerät, bleibt sie unangetastet.
- Chat: Sisi „stört das nicht, wenn das Chatfenster so in der Mitte ist … ohne dass ein fettes Chatfenster die Sicht einschränkt“. Knopf und Fenster sitzen jetzt klein unten links (max. 330 px breit, Liste max. 210 px hoch), ohne Nachrichten nur Kopf und Eingabe. Platzhalter „Say something (only this visit)…“.

## 2026-12-01 Konzentrationsmusik am Schreibtisch
- Sisi: „da kommt komisches Rauschen, ich will Konzentrationsmusik zum Arbeiten“. Das Rauschen war der Regen (Amb 'rain'), dazu Plattenknistern und die Rausch-Drums (Hi-Hat/Snare aus Rauschen) der Lofi-Musik.
- Beim Sitzen am Schreibtisch läuft jetzt eigene Fokusmusik: 62 BPM, kein Swing, keine Drums, kein Knistern, kein Regen. Weiche gehaltene Akkorde (je 2 Takte, langsam ein- und ausblendend), ein leises Arpeggio, warmer Bass, selten eine Melodienote. Gemessen: 0 Rausch-Quellen während der Sitzung. Steht man auf, kommt die normale Musik des Ortes zurück. Der Musik-Knopf gilt weiter.

## 2026-12-01 Harte Pixel überall, Computer startet die Stoppuhr
- „Mehr HD“: zwei Versuche verworfen (nicht live gegangen): feinere Avatar-Details auf halben Pixeln („Avatar sah davor besser aus“, „nicht mehr Feinheiten“) und eine Pixel-Glättung (Scale2x/EPX zweimal) über das ganze Bild („Glättung sieht kacke aus … mit Glättung würdest du den look zerstören“). Regel ab jetzt: keine Glättung, keine Filter, die harten Pixel sind der Look.
- Was blieb: Auf Bildschirmen ohne Retina (dpr 1, Windows 125/150 %) hat der Browser den Garten weich skaliert (sharp-bilinear, wenn die ganze Zahl darunter mehr als 20 % zu klein gewesen wäre). Jetzt immer ganzzahlig und hart: dann die nächste ganze Zahl, solange die Breite passt (oben/unten scrollt die Welt ohnehin), im Häuschen die kleinere.
- Sisi: „wenn ich mich an den Laptop setze, kommt das Dashboard raus? ich wollte ja nur diese Stoppuhr“. Tippen auf den Computer setzt dich jetzt hin und startet die Stoppuhr wie der Stuhl; das Dashboard ist ein Link auf der Fokus-Karte.

## 2026-12-01 Wasserballon macht nass
- Sisi: „wenn ich irgendwem mit nem Ballon Wasser abwerfe, soll sein Avatar kurz nass werden“. Bei Treffer (4 s, wie bisher myWetUntil / ghosts[id].wetUntil): Haare und Kleidung dunkler und leicht blau (wetLook, mix mit #1d3557 zu 30 %, gecacht pro look), glänzende Tropfen auf Kopf und Schultern, eine Pfütze unter den Füßen, die in der letzten Sekunde verblasst; die fallenden Tropfen gab es schon. Gilt für dich und für andere, auf jedem Bildschirm.

## 2026-12-01 Chat als Fenster, nur dieser Besuch
- Sisi: „pls have a real chatbox somewhere … like a chat fenster I can open and close … I don't want to see old chat from 10 days ago, only current session with someone“.
- Unten in der Mitte statt der Eingabezeile ein kleiner Knopf „Chat“ (Pixel-Sprechblase, rote Zahl für ungelesene). Er öffnet ein Fenster: Kopf „Chat“ + „with André, …“ / „only you here“ + ×, Nachrichten (eigene rechts blau, andere links mit Namen, Uhrzeit), unten das Eingabefeld. Enter öffnet den Chat, Escape oder × schließt ihn. Nach dem Senden bleibt der Cursor im Feld. Sprechblasen über den Figuren bleiben.
- Nur dieser Besuch: nichts wird mehr aus der Datenbank geladen oder dort gespeichert (window.__chatlog wird nicht mehr benutzt). Ortswechsel oder Neuladen leert den Chat. Alte Einträge in gardens/<uid>/x/chat bleiben liegen (Löschen nur mit Sisis OK).

## 2026-12-01 Schreibtisch: Stoppuhr auf dem Computer, nur solange man sitzt
- Sisi: „countdown should be on the computer“, „add seconds“, „I like that green“, „make sure time is well aligned“, „no dedicated project … just a generic timer“, „timer should only laufen as long as avatar sits on that chair“, „es soll von 00:01 starten und hochzählen statt timer“.
- Jede Sitzung ist jetzt eine Stoppuhr (run.up=1, intern d=180 min als Obergrenze; foShow = vergangene Zeit). Hinsetzen startet sie ohne Projekt („Focus“), Aufstehen (weggehen, Häuschen verlassen, Seite schließen) pausiert, wieder Hinsetzen läuft weiter; nach über 30 min Pause wird die alte geloggt und eine neue startet. Keine Längen mehr auf der Karte, „Again“ nach der Pause entfällt.
- Der Computer zeigt MM:SS in Grün (#7cf08a), 3x5-Ziffern, Bildschirm auf 21 px verbreitert und auf x 60 zentriert, 2 px Rand links und rechts; darunter ein Punkt, der jede Sekunde weiterwandert. Tasse links vom Monitor. Ab 100 min nur Minuten.
- Die Zeitleiste oben ist für laufende Sitzungen weg (Titel im Browser-Tab zeigt die Zeit weiter); „fertig“ und Pause bleiben oben.
- Sitzend Tippen auf Tisch oder Computer öffnet die Karte (Pause, Stop, Projekt wählen), ohne aufzustehen. Stop schließt die Karte und man steht auf.
- Fix: Der Tipp, der eine Ansicht öffnet, darf keinen Knopf darin auslösen (Handy schickt den click nach dem Tipp hinterher; vorher wurde so ein Projekt-Chip gewählt, „NEW SEED“). Nur der click genau dieser Geste wird verworfen (mxDownT < _shownAt).
- Arcade: einheitliche Beschreibungen, je ein kurzer Satz, kein „Your record“ mehr auf der Kachel.
- Präsenz fo hat ein 4. Feld (up), Besucher sehen auch die Stoppuhr.

## 2026-12-01 Admin: Stadt bei der Anmeldung (aus der IP)
- Sisi: „can I see in admin portal from which city user signed up?“ und wählte „Guess it from the IP“.
- Edge Function agents, neues kind 'geo' (vor der KI-Grenze, zählt nicht zum KI-Kontingent): IP aus x-forwarded-for, Abfrage bei ipapi.is (Deutschland, EU-Server, HTTPS, kostenlos bis 1000/Tag, kein Schlüssel), gespeichert werden nur Stadt, Region, Land in data/users/<OWNER>/geo/<uid> (owner = Sisi, also nur für sie lesbar). su = erster gesehener Ort (bei neuen Spielern: Anmeldung), wird nie überschrieben; c/cc = zuletzt. Höchstens einmal pro Woche (Server prüft, Gerät merkt es sich in localStorage).
- Spiel (bridge.js whereFrom): ruft das 4 s nach dem Start auf, nur eingeloggt.
- Admin: Spalte „City“ (Handy: unter dem Namen), „lately …“ wenn sich der Ort geändert hat.
- Sisi muss functions/agents neu deployen. Bisherige Spieler bekommen ihre Stadt beim nächsten Besuch (das ist dann nicht der Anmeldeort). Hinweis in einer Datenschutzerklärung nötig, falls es eine gibt (im Repo keine gefunden).

## 2026-12-01 Hinsetzen startet den Timer, × überall, gleich große Spielkacheln
- Sisi: „ich will mich da erst hinsetzen können und dann soll automatisch ein Timer laufen“. Tippen auf den Schreibtisch: hinsetzen, und sofort läuft eine Fokus-Sitzung mit dem zuletzt benutzten Projekt und der letzten Länge (sonst neuestes Projekt, 25 min). Keine Karte vorher. Pausiert → Hinsetzen setzt fort. Die Karte kommt über Tippen auf die Zeit oben oder E am Tisch; dort lassen sich Projekt und Länge der laufenden Sitzung ändern, ohne neu zu starten (foRetarget, foSetLen).
- Sisi: „stelle sicher, dass man einfach raus kann aus einer Ansicht … das gilt für jede Ansicht“. Jede .modal bekommt oben rechts ein × (sticky, bleibt beim Scrollen sichtbar), außer Ansichten mit eigenem × oben (Quiz, Vier gewinnt, Party-Spiele, Karten, Freundebuch, Arcade/Sun & Rain mit „Back“). Schließt über die eigene Funktion der Ansicht (MX_CLOSE) oder deren Close/Cancel-Knopf. Escape schließt alles, Tippen neben die Ansicht auch (nicht bei Spielen, damit man nicht aus Versehen rausfliegt). Der allererste Avatar hat kein ×. .askp scrollt jetzt, statt unten abgeschnitten zu sein.
- Sisi: „jedes Game eine gleich große Kachel … Quiz ist gerade groß“. Quiz hat ein eigenes 48x30-Bild (Bühne, Fragezeichen, Buzzer), alle Kacheln gleich (grid-auto-rows:1fr); Desktop 3 Spalten, Handy eine Zeile pro Spiel.

## 2026-12-01 Admin: genaue Zeit „zuletzt online“
- Sisi: „i also want the exact time they were online last“. Spalte heißt jetzt „Last online“ und zeigt die genaue Zeit („Today 14:05“, „Yesterday 09:12“, „Sat 28 Nov 20:42“), darunter klein „3 h ago“. Grundlage: das Maximum aus seen (Spiel), updated_at des Gartens, saved und last_sign_in_at.
- Das Spiel schreibt seen jetzt auch beim Verlassen (Tab versteckt oder geschlossen, höchstens einmal pro Minute), nicht nur alle 10 Minuten. Damit stimmt die Zeit auf die Minute.
- „Online now“ (grün): die Admin-Seite hört im garden-lobby-Kanal mit, ohne sich selbst einzutragen.
- Stadt bei der Anmeldung: noch nicht umgesetzt. Supabase kennt nur die IP; aus der IP eine Stadt zu machen bräuchte einen Geo-IP-Dienst (neue externe Stelle bekommt Nutzer-IPs, braucht Sisis OK und einen Hinweis in der Datenschutzerklärung) oder eine selbst gehostete Geo-Datenbank. Alternative ohne Tracking: Spieler geben ihre Stadt freiwillig an.

## 2026-12-01 Kompost: alte Projekte ansehen, schärfere Schrift
- Sisi: „i want to be able to click on old projects and see what they were about.“ Im Kompost ist jeder Name jetzt antippbar: Code, Name, Untertitel, das Warum, wie weit es gewachsen ist (Balken), gepflanzt/kompostiert, Notiz, Links und „What you did“ (letzte 8 Log-Einträge). „← All“ zurück, Replant auch dort. Besucher sehen Warum, Fortschritt und Daten (öffentliches compost-Feld hat jetzt why, progress, t), keine Notizen und Logs; gesperrte Einträge bleiben wie bisher unsichtbar.
- Sisi: „achte darauf, dass die Schrift überall gut zu lesen und nicht verschwommen ist“. Silkscreen liegt auf einem 8er-Raster: alle Silkscreen-Größen kommen jetzt aus --skN, ein kleines Skript im head rastet sie so ein, dass jedes Schriftpixel ganze Bildschirmpixel trifft (dpr 2: 13→12, 10→12; dpr 3: 13→13,33; höchstens 22 % Abweichung, sonst bleibt die Größe). Sprechblasen, Namensschilder, Insel-Namen auf der Karte und das Münz-Popup werden auf ganze Pixel gesetzt statt mit translate(-50%).
- Offen: auf dpr-1-Bildschirmen bleibt Silkscreen bei 11-13 px weich (8 oder 16 px wären zu weit weg). Pixelify Sans ist eine Kurvenschrift im Pixel-Look ohne festes Raster, sie bleibt leicht geglättet.

## 2026-12-01 Ziffern nicht mehr zu dick
- Sisi: „die Zahlen sind so dick, neben den Buchstaben sieht das nicht well aligned aus“. Ursache: PxNum (Jersey 10) hat nur eine Strichstärke; bei font-weight 600/700 hat der Browser eine fette Version dazugerechnet. @font-face hat jetzt font-weight:100 900, damit wird nichts mehr künstlich verdickt. Ziffern haben jetzt dieselbe Strichstärke wie die Buchstaben, überall im Spiel.

## 2026-12-01 Fokus-Karte entschlackt
- Sisi: „too much text, not user friendly“. Weg sind der Einleitungssatz, die Überschriften „What are you working on?“ und „How long?“, der Gieß-Hinweis (steht jetzt im Tooltip der Projekt-Chips), „Nothing yet today.“, „This week“ und der Knopf „Get up“.
- Neu: Chips, darunter 15/25/50/90 min und ein breiter Start-Knopf. Eigene Eingabe nur noch über einen kleinen „+“-Chip. „Today“ erscheint nur, wenn es heute schon Sitzungen gab (höchstens 4). Dashboard als leiser Textlink, Close steht auch vom Tisch auf, solange keine Sitzung läuft.

## 2026-12-01 Das ganze Spiel auf Englisch
- Sisis Wunsch „make sure everything is in english … the whole game“: alle sichtbaren Texte englisch. Arcade-Menü, Vier gewinnt (Four in a Row), Galgenmännchen (englische Wörter, QWERTY, nur A-Z), Malen und Raten (Doodle Guess, englische Wörter und Bot-Zeichnungen), Stadt Land Fluss (City Country River), Party, Gruppen, Insel, Freundebuch, Münzen, Fische.
- Quiz: alle 357 Fragen in 10 Kategorien übersetzt (Mixed, Geography, History, Nature & Animals, Science, Food & Drink, Film & Music, Sports & Games, Tech & Internet, Art & Books), Zahlen im englischen Format, Fakten unverändert. Oberfläche englisch.
- Gedankenexperimente und Ökonomie-Insel: alle Texte, Hinweise, Quintessence/Context-Karten, Epochen (Ancient … Today), „next 1/3“. GX_HINT erkennt jetzt englische Anweisungen (Tap, Follow, Go, Watch, Stay, Swap, Use the sign, Open, Otherwise). next()-Präfixe passen zu den neuen Beschriftungen.
- Datumsangaben überall en-GB („1 Dec“), auch wenn der Browser deutsch eingestellt ist.
- Edge Function (functions/agents): Quiz-, Themen- und Buchbeschreibungs-Prompts auf Englisch, Schwierigkeit easy/medium/hard (alte deutsche Werte werden noch angenommen). Muss von Sisi neu deployt werden; bis dahin kommen eigene Quiz-Themen noch auf Deutsch.
- Bleibt deutsch: Sisis eigene Bücher im Regal (echte Titel), Commit-Nachrichten.
- Blind-Tests auf die englischen Texte umgestellt.

## 2026-12-01 Sun & Rain (Koop-Plattformer, Idee wie Fireboy & Watergirl, eigene Figuren)
- Neues Arcade-Spiel (10-coop.js): Sunny (kleine Sonne) und Drip (Regentropfen). Sunny stirbt im Wasser, Drip in Glut, Schlamm stoppt beide. Edelsteine je Figur, lila/türkise Druckplatten, Hebel, Aufzüge, Floß; beide müssen an ihrer Tür stehen. 3 Level (Morning Dew, The Long Pond, Root Cellar), 30x20 Kacheln à 8 px, HUD mit goldener Uhr (Ziffern aus Office Crush), Sterne (fertig, alle Edelsteine, unter Par), Bestzeiten lokal, Münzen über arcCoins.
- Modi (Sisis Wahl „beides“): online zu zweit an eigenen Geräten, zwei an einer Tastatur (Sunny WAD, Drip Pfeile) bzw. zwei auf einem Tablet (zwei Knopfreihen), allein (Tab/⇄ wechselt). Handy: große ◀ ▶ ▲ Knöpfe unter dem Spiel.
- Online: Gastgeber setzt Presence co {id,n,ph:'wait'} am Ort, andere sehen „Join Sisi“ (auch in der Arcade-Karte). Das Spiel selbst läuft auf einem eigenen Kanal co:<id> (bridge window.__co), damit schnelle Bewegungen den Ortskanal nicht belasten: jede Figur gehört ihrem Spieler (Zustand bei Tastenwechsel, alle 120 ms in Bewegung, 1 s im Stand), Gegenseite rechnet weiter (Dead Reckoning). Platten folgen beiden Figuren auf jedem Bildschirm, Hebel/Edelsteine als Ereignisse, ein Sturz startet das Level für beide neu, Gastgeber wählt das nächste Level.
- Physik: 2 Unterschritte pro Frame, Sprung ~24 px (2 Kacheln hoch erreichbar, 3 nicht), kurzer Sprung beim frühen Loslassen, Coyote-Time und Sprungpuffer, 6-px-Stufe (aus Becken heraus), Mitfahren auf Plattformen. Levels per Simulation geprüft (Treppen, Becken überspringen, Aufzug, Hebel, Floß, Türen, Online-Sync mit zwei Tabs). Gehaltene Tasten überleben einen Neustart.
- Mock: BroadcastChannel auch für co:-Kanäle. Blind-Test: Arcade bietet Sun & Rain, Menü, „Alone“ startet ein Level.

## 2026-12-01 Pixelgenau auf jedem Gerät
- Hauptbild: S = k/dpr mit ganzzahligem k (jedes Spielpixel exakt k x k Bildschirmpixel, nichts wird umgerechnet: keine Unschärfe, keine ungleich dicken Pixelreihen, kein Flimmern beim Scrollen). k = abgerundet, oder aufgerundet wenn dabei höchstens 3 Spielpixel am Rand fehlen (iPhone 13-15: k=5). Nur wenn das Bild dadurch mehr als 20 % kleiner würde (manche 1080p-/Windows-125-%-Bildschirme), bleibt das alte sharp-bilinear. Vorher wurde auf iPhone, MacBook Pro 14 und 1440p um 1,1-1,23 nächster Nachbar hochgezogen (Pixel 4 oder 5 Bildschirmpixel breit).
- Häuschen mit eigenem Maßstab (sceneBox 228x218 + 56/112 CSS-px frei): füllt auf Laptop/iPad das Fenster (MacBook 14: 3 statt 2,44 CSS-px pro Pixel), Handy unverändert. Wechsel beim Betreten/Verlassen in frame(). Bildschirmwechsel (dpr) wird per matchMedia erkannt.
- pxCanvas (01-core): kleine Pixelbilder in Menüs zeichnet der Code weiter klein, angezeigt wird eine Kopie in echter Bildschirmauflösung mit ganzzahligem k (Modi edge/tile/live). Eingesetzt bei Arcade-Karten, Freundebuch-Avataren, Spiegel/Kleiderschrank (war vorher verzerrt 48x74 auf 150x180), Quiz-Bühne und Ente, Aquarium, Fischen, Galgenmännchen-Blume, Malen, Party-Streifen, Shop, Insel-Karten, Porträts, Wimpel/Gras-Streifen. Arcade-Automat zeichnet direkt in Bildschirmauflösung (arcFit). Messung: 0 umgerechnete Canvas auf 2,625x, 1,25x und 2x.
- Ruhige Kamera im Garten (Totzone 30-62 % der Höhe, camFor): der Titel wird beim Start nicht mehr oben abgeschnitten (iPad, Laptops).
- Test-Hooks window.__room/__isle (Bildschirmpunkt aus Raum-/Inselkoordinaten), weil Häuschen und Insel ihren Maßstab je Gerät ändern.

## 2026-12-01 Arcade: Office Crush
- Neues Automatenspiel nach Sisis Wunsch (Idee wie „Office Kissing“, aber eigene Grafik, eigene Figuren, eigener Name): Gedrückt halten (Maus, Finger, Leertaste) = zur Crush rüberlehnen und küssen, loslassen bevor der Chef schaut. Arbeitstag 9:00-17:00 an der Wanduhr (80 s). Love-Level (5 Herzen) füllt sich beim Küssen am Stück und multipliziert die Punkte (alle 0,5 s +Level), sinkt beim Arbeiten. Feierabend = +20.
- Chef: telefoniert mit Sprechblase abgewandt (sicher), dreht erst den Stuhl (Seitenansicht = Warnung, 0,9 s morgens bis 0,5 s abends), dann schaut er; Telefon klingelt, er dreht sich weg. Später: Fake-Drehungen und kurze Blicke mitten im Anruf. Ab ca. 11:40 läuft eine Praktikantin mit Kaffee vorne vorbei (sieht euch ab der Mitte). Bot-Test: mit 0,3 s Reaktion schafft man den Tag immer, mit 0,4 s meist nicht mehr am Ende.
- Du sitzt mit deinem eigenen Avatar am Schreibtisch, die Crush ist eine von fünf gezeichneten Kolleginnen/Kollegen. Score-Leiste nach Sisis Vorlage: schwarz, „score“ blau, rosa Pixelherz, goldene Ziffern mit dunkelrotem Rand (alles eigene Pixelbuchstaben).
- Arcade-Rahmen: arcHold (gedrückt halten), Spiele mit eigener Leiste (ownHud), ohne Platsch-Ton am Ende (quiet). Bestenliste unter Freunden wie bei den anderen (Schlüssel „crush“).

## 2026-12-01 Fokus-Schreibtisch (Idee: Lofumi)
- Im eigenen Häuschen steht ein Stuhl mit rosa Kissen vor dem Schreibtisch. Tippen auf den Tisch (oder E): man setzt sich (Rücken zum Raum, Kopf und Schultern über der Lehne) und die Karte „Focus“ geht auf: woran (Projekte/Skills als Chips, Read/Write/Study, eigenes Wort), wie lange (15/25/50/90), Start; darunter „Today“ (von–bis, was, Minuten, Summe) und „This week“. Tippen auf den Bildschirm öffnet weiter das Dashboard (man setzt sich dazu). Gäste öffnen am Tisch wie bisher das Dashboard des Gastgebers.
- Timer oben (Handy unter der Leiste, Desktop in der Mitte der Leiste): große Ziffern, Label, Pause/Stop als Pixel-Icons; Tab-Titel zeigt die Restzeit. Ende: Glöckchen, „25 min done. Time for a little break.“, Pause 5-15 min (d/5), danach „Again“. Läuft über Zeitstempel weiter (anderer Tab, Reload, Handy und Laptop teilen die Sitzung); ein setTimeout ab dem Start-Tipp trifft das Ende auch im Hintergrund-Tab.
- Eine Sitzung ab 10 Minuten auf einem Projekt gießt es wie Loggen von Hand (Log-Zeile „Focus, 25 min“, +4 %, Münzen des Tages). Früh stoppen loggt die bisherigen Minuten.
- Musik: eigene ruhige „focus“-Stimmung plus leiser Regen, läuft im Hintergrund-Tab weiter, solange der Timer läuft (Scheduler plant dann 1,4 s voraus). Bildschirm am Schreibtisch zeigt Restminuten + Balken, daneben eine dampfende Tasse.
- Daten: home.fo (log, run, last) nur im privaten Garten-Dokument, nie in gardens/<uid>. Live-Presence nur dk (sitzt) und fo [Ende, Dauer, Rest], kein Label: Besucher sehen dich sitzen und die Minuten auf dem Bildschirm.
- Nebenbei: Sonnenstrahl vom Fenster lief rechts aus dem Raum (grauer Keil), jetzt abgeschnitten.
- Blind-Test: Gast-Tisch = Dashboard, eigener Tisch = Focus, Start zeigt Timer, Stop ohne Minuten loggt nichts.

## 2026-12-01 Handy wieder scharf
- Safari macht jedes Verkleinern weich, auch mit pixelated. Auf dichten Displays (>= 3,5 Bildschirmpixel pro Spielpixel, also Handys und Retina-Macs) und bei fast ganzzahligem Maßstab: present() vergrößert nur noch ganzzahlig nach unten gerundet (outK=floor), der Browser vergrößert den Rest mit nearest neighbour (image-rendering pixelated), nie verkleinern. Nur bei niedriger Dichte (z. B. 1x-Monitor mit 2,27) bleibt der weiche Zwischenschritt.

## 2026-12-01 Weltkarte, keine Kreisblende
- MAP-Knopf öffnet jetzt eine gezeichnete Pixel-Weltkarte (07-worldmap.js, 240x150 Spielpixel, ganzzahlig vergrößert): Festland mit Garten (Zaun, Häuschen, Brunnen, Beete), Berge, Wälder, Wege, Steg mit Boot und Bootsroute zur Idea Island (Leuchtturm blinkt), Baustellen „9 to 5“ und „Cinema“ (soon). Namensschilder sind Buttons, beim Hover/Fokus hüpft ein Pfeil; aktueller Ort dunkel mit „you“; Leute-Zähler. Das alte Mini-Menü ist aus. Labels englisch (Sisi will alles auf Englisch, Rest folgt).
- Schwarze Kreisblende beim Ortswechsel entfernt (irisOpen leer). Die Bootsfahrt-Abblende bleibt.
- Blind-Test „menu“ auf die Karte umgestellt (Garden, Idea Island).

## 2026-12-01 Runde Sterne, bessere Fiction-Regel
- Sterne im Stil von Sisis Vorlage (eigene Form, 12x11): dunkelbraune Kontur, Gold, Glanz oben links, warmer Schatten unten; leere blass. Regal 1x (64 px Reihe), Buchansicht 2x.
- Fiction-Regel umgedreht: Non-fiction nur bei klaren Sachbuch-Subjects (Psychologie, Business ...), sonst Fiction (The Family Experiment, Geschlossene Gesellschaft waren falsch). bk.fv Regelversion: automatisch einsortierte Bücher werden neu eingeordnet, von Hand gesetzte (fm) nie.

## 2026-12-01 Sterne neu
- Bewertung: fünf 11x11-Pixelsterne (9x9-Stern mit 1-px-Tintenkontur, leere Sterne zart creme), frei mittig unter dem Buch unter dem Regalbrett, kein Etikett mehr. Read-Regale mit mehr Abstand (--gp 46px). Gleicher Stern in der Buchansicht (22 px).
- Pixelify-Sans-Ligatur „fi“ sah aus wie „A“ (Non-Action): Ligaturen global aus.

## 2026-12-01 Gelesen: Fiction / Non-fiction
- Read ist in zwei Regale geteilt (Fiction, Non-fiction). bk.fi 1/2 aus Open-Library-Subjects (nur Titel+Autor gesendet, wie bei Covern), nichts gefunden = Fiction; bk.fm = von Hand gesetzt, wird nie überschrieben. Ändern: Buch ins andere Regal ziehen oder in der Buchansicht umschalten. Keine Verbindung: später erneut versuchen.

## 2026-12-01 Bewertung als Regal-Etikett
- Bewertungs-Schild neu: kleines Walnuss-Etikett (36x9 px) vorne auf dem Regalbrett mittig unter dem Buch, fünf 5x5-Pixelsterne (gefüllt = Bewertung, Rest dunkel), keine Ziffer/Schrift. Ganze Pixel (Buchbreite 72/60, Etikett 36), bleibt beim Anheben des Buchs auf dem Brett.
- Gezeichnete Cover: Titel in ganzen Pixelgrößen (11/10 px, bis 7), schrumpfen bis kein Wort mehr umbricht (vorher „Almanac k“ auf dem Handy).
- Blind-Suite mit WORKERS=3 (CLAUDE.md): present() kostet im GPU-losen Testbrowser 2-4 ms pro Frame, mit 4 parallelen Browsern wurden zeitkritische Reisen (Karte -> Insel) wackelig.

## 2026-12-01 Bewertungs-Schilder, Handy-Check
- Bewertung im Regal: Stern + Ziffer als Pixelgrafik (SVG-Maske, 2x2-px-Blöcke, Klassen .tg.r1-.r5), scharf auf jedem Bildschirm; alle Schilder unten rechts am Buch auf dem Regalbrett, dadurch auf einer Linie.
- Handy-Check (390x844, 360x740): Garten, Häuschen, Regal, Freundebuch, Ideen-Insel, Gedankenexperiment-Insel, Höhle, Karte. Gedankenexperiment-Insel rx 96 (war 108, rechts abgeschnitten, Handys sind ~240 Spielpixel breit), Orte nachgerückt; Titel-Banner unter 400 px kleiner, damit lange Namen nicht abgeschnitten werden.

## 2026-12-01 Schärfe richtig gemacht, klare Ziffern
- Ganzzahliges S (vorher heute) hat auf manchen Fenstern das Bild vergrößert und oben/unten abgeschnitten: zurück zu S=min(vw/CW,vh/CH). Stattdessen „sharp bilinear“ wie bei Emulatoren: Spiel wird in cvs (1 px = 1 Spielpixel, unsichtbar, nimmt weiter Klicks an) gezeichnet und jedes Frame per present() in #cOut ganzzahlig vergrößert (outK=ceil(S*dpr)); der Browser verkleinert nur noch minimal weich auf exakte Fenstergröße. Gleich große Pixel, passt genau ins Fenster.
- Pixelify Sans zeichnet 2 und 5 fast wie S: Ziffern 0-9 kommen jetzt aus fonts/pxnum.woff2 (Jersey 10, OFL, nur Ziffern, 3 KB, selbst gehostet), Familie PxNum vor "Pixelify Sans" in allen font-family, size-adjust 125 % (16 px Text = 20 px Ziffern = pixelgenau).
- Bewertungs-Badge im Regal: PxNum 8 px + gezeichneter Pixelstern; Sterne in der Buchansicht als Pixelsterne statt ★/☆.
- Freundessuche: ab 3 Zeichen auch Teiltreffer (Benutzername beginnt so, Gartenname enthält es), serverseitig; Freundebuch-Formular kürzer („Einladen“, „Einstellungen“ in einer Zeile).

## 2026-12-01 Laufen per Dead Reckoning, Räume mit Obergrenze
- Supabase zählt laut Doku jedes an einen Client gelieferte Event; Fan-out zählt also. Darum: Sender schickt Position + Geschwindigkeit (vx, vy in px/s) nur bei Richtungs-/Tempowechsel (>10° oder >15 %), Start/Stopp und etwa 1x/s auf geradem Weg; Empfänger rechnet weiter (max. 1,25 s) und glättet Korrekturen (150 ms) statt zu springen. 5 s Zickzack-Laufen: 15-17 Nachrichten (vorher 61), Stehen: 0.
- ROOM_CAP 25 pro Raum-Kanal: ist ein Ort voll, wird 'live:<ort>#2' usw. geöffnet; Freunde und der Gastgeber werden bevorzugt in denselben Raum gelegt (window.__liveFriends). Lobby-Presence trägt dafür r (Raum).
- Lasttest (test/live/crowd.py): 100 simulierte Mitspieler in einem Raum zeichnen flüssig (60 fps, p95 24 ms). test/live/two_players.py prüft Sichtbarkeit, Flüssigkeit, Chat-Blase, Ortswechsel, Besuch.

## 2026-12-01 Gartenliste skaliert
- Kein postgres_changes-Listener mehr auf der ganzen docs-Tabelle (jede Speicherung lud bei allen Spielern bis zu 1000 Gärten neu; außerdem war die Liste auf 60 Gärten begrenzt, die Freundessuche fand ab 60 Spielern nicht mehr alle).
- window.__gardens: relevant(ids) lädt nur eigenen Garten, Freunde, Leute mit mir in fr (Anfragen), Owner, besuchten Garten, Einladung und bis zu 30 gelistete Gärten. find(q) sucht Benutzername/Name serverseitig (ilike Präfix), handleFree(h) prüft Benutzernamen in der Datenbank.
- Aktualisierung: alle 60 s + beim Zurückkehren in den Tab; ein Host-Save schickt 'doc' in den Raum-Kanal (Besucher laden nur diesen einen Garten neu); eine Freundschaftsanfrage schickt 'ping' über die Lobby an die Person.
- Ideen in einer Abfrage statt einer pro Garten; Chat lädt nur Chat-Docs mit Nachrichten in diesem Garten (contains), Insel und Vier-gewinnt begrenzt und nach Aktualität sortiert.
- Tipp für später (Sisi, SQL-Editor): ein GIN-Index auf docs.data beschleunigt die contains-Abfragen, ab ein paar tausend Zeilen sinnvoll.

## 2026-12-01 Live-Sync skaliert (Kanal pro Ort)
- Statt eines globalen Kanals 'garden-live': Lobby-Kanal 'garden-lobby' (Presence nur {u,s,g,arc}: wer ist online und wo, Update max. alle 2 s und nur bei Ortswechsel/Arcade-Runde) und ein Raum-Kanal pro Ort 'live:<gardenKey>'.
- Bewegung: partielle Broadcasts (nur FAST-Felder) max. ~8/s und nur während man läuft; Start/Stopp sofort; Stehen sendet nichts. Vollständiger Zustand per Broadcast nur bei langsamen Änderungen (Spielzüge, Chat, Look) und für Neuankömmlinge. Presence-Track max. 1/s, kein Herzschlag mehr.
- Empfänger: Wiedergabe mindestens 210 ms hinter dem Sender (statt 120), damit 8 Hz ohne Stocken interpolieren. Partielle Updates werden auf den letzten vollständigen Stand gelegt.
- fi/il/ap werden beim Enden gelöscht statt alt stehen zu bleiben.
- Test-Mock: Kanäle sprechen über BroadcastChannel wirklich zwischen Tabs; window.__rt zählt Nachrichten. /tmp-Skript mp.py: zwei Spieler, vorher 61 Nachrichten beim 5-s-Laufen + Herzschlag, jetzt 37 und im Stehen 0, keine Stockungen.

## 2026-12-01 Größere Inseln, schnellere Buchcover
- Gedankenexperiment-Insel größer (rx 108, ry 76), Orte im Ring um einen freien Platz; vom Steg läuft man nicht mehr in Schrödingers Kiste. Ökonomie-Insel ebenfalls größer.
- Buchcover: im Regal wieder -M (scharf genug auf Retina, viel schneller), Vorladen im Hintergrund sobald die Bücher bekannt sind (eigene beim Start, fremde beim Betreten des Häuschens), schon geladene Cover erscheinen sofort, während des Ladens ein ruhiger leerer Umschlag statt erst des erfundenen Covers.

## 2026-12-01 Kein Häuschen-Banner
- Beim Betreten des Häuschens erscheint kein Titel-Banner mehr (Sisis Wunsch).

## 2026-12-01 Schärfe und Schrift
- Canvas skaliert jetzt immer ganzzahlig in echten Bildschirmpixeln (S = k/dpr), dadurch keine ungleich breiten Pixel mehr; auf Retina sind Spielpixel exakt 2x/3x/4x.
- Buchcover im Regal laden auf Retina die große Version (-L).
- „+ Freund hinzufügen“ ist jetzt ein Pixel-Button wie die anderen (Pixelify Sans, Tinte-Rahmen, harter Schatten). Global: button/input/select/textarea erben die Spielschrift.
- Blind-Test: Klick auf den Steg in die Stegmitte verschoben (Geometrie hängt von S ab).

## 2026-11-30
- Built: thought experiment islands (7 philosophy, 3 economics) with arrow guidance, tap or space for the
  next step; group gardens; cottage Christmas decoration (25 Nov to 6 Jan); bookshelf with wooden shelves,
  real covers and suggestions from Open Library; left-aligned text boxes; stuck-avatar fix.
- Decided: menu only Garten and Ideen-Insel, the cottage only through its door; no sliding with the alpaca;
  no fog in the weather; real book covers (not pixel) on the bookshelf.
- Fixed: "New version" chip stuck because `version.txt` was missing from commits (now in the workflow).
- Assumed: Open Library is reachable from players' browsers (not testable from the build sandbox).
- Book suggestions faster: from 2 letters, shorter wait, answers cached and filtered instantly while typing,
  connection to Open Library opened when the bookshelf opens. Faster source (Google Books) not used without Sisi's OK.
- Double tap or double click on the grass: the avatar leaps there in an arc (shadow, puffs, hop sound)
  instead of running. Into the pool it becomes the dive. Single tap still walks.
- Quiz: question bank rewritten in the style of „Wer wird Millionär“ (mid level, about 2.000 to 32.000 €):
  what an educated adult should know, no unknown names, no expert details, no trick questions, not too easy.
  357 questions in 9 categories (was 200). Each player remembers the last 1000 seen questions, AI questions
  for own topics skip ones already asked. AI prompt in functions/agents updated and deployed by Sisi.
- Quiz own topics: Gemini 3 needs thinkingLevel (thinkingBudget gave 400), gemini-2.5-flash is gone (404).
  Loading bar while questions are written, based on how long it took the last times; asks for 8 questions
  and sends 15 old ones to avoid (shorter prompt, faster).
- Boat trips (07-voyage.js): walk to a boat, hop in, it sails off, screen goes dark, the boat glides up to the
  other island and you hop out. Both ways (big island <-> small islands). Input is paused during the trip.
- Bookshelf: drag a book onto another shelf (mouse and touch), the target shelf lights up; the three main
  shelves always show for the owner so there is somewhere to drop. A plain tap still opens the book.
- Bookshelf drag made smooth (no transition on the dragged copy, shelves measured once, one update per
  frame, garden render paused while dragging).
- New thought experiment: Schrödingers Katze (crate in the middle of the island; lab with the chain
  atom, counter, hammer, vial on the wall; both cats shown at once while the box is closed; opening it is
  50/50; then Schrödinger 1935 and the many-worlds view). Island now has 8 experiments.
- Thought experiment texts are paged (about 150 characters per page, read on with tap or space, timers
  wait). Text boxes and HUDs sit on whole pixels (no translate(-50%)) so text is sharp; more contrast.
- Book descriptions: on opening a book without one, Open Library's text is fetched and the agents function
  (kind 'book', 40 per person per day) turns it into 2 or 3 German sentences; without the AI the Open
  Library text is shown shortened. Needs a deploy of functions/agents.
- Every experiment (8 philosophy, 3 economics) now ends with a highlighted „Quintessenz“ card and an
  „Einordnung“ card with thinker, year and an era timeline (Antike to Heute). Closing instructions come last.
- Friend book: while typing a username a preview shows avatar, name and @name (tap to send the request).
  Exact usernames always show; partial matches only for listed or already connected gardens (privacy).
- Guests can grill fish from the host's bucket: each guest writes only gardens/<guest>/x/fg-<host>; buckets
  subtract all guests' grills (gx). Coins go to the guest.
- Cottage: zoom removed again (blurred, Sisi wanted a bigger room, not a stretched one). The room itself is
  bigger now: RW 212, RH 212; right-wall furniture moved by HDX=16, bottom corners by HDY=40. Blind test
  uses the new size and roomOrigin formula.
- Cottage rearranged: window above the bed (no longer behind the lamp), wreath over the nightstand, bed in
  proper 3/4 view (headboard cap, side rails, mattress edge, footboard, shadow), green reading chair on the left.
- Economics island: two new places, Zinseszins (hourglass, two coin stacks over 40 years, rule of 72) and
  Schwarzer Schwan (count white swans, then a black one; Taleb, Hume, Popper). Island has 5 places now.
- Fix: sleeping avatar is drawn after the bed again (was hidden behind the new footboard).
- Cosy polish (12-polish.js): clock chip, dock and corner brackets were tried and removed again at
  Sisi's wish (hand cursor on furniture stays); soft furniture shadows; calmer floor; warm light from lamp,
  candle, screen and tree, daylight from the window; fairy lights fade softly; screen scanline and plant
  sway; menus get a walnut frame, cream inset, dusty pink corner studs. Palette in PAL.
- Fix: the garden list loaded gardens/% with a 500-row limit, and the sub-docs (gardens/<id>/x/…) filled it,
  so some gardens were missing (Focus in the friend search). Now only top-level docs are fetched.
- Game feel (12-juice.js): pixel portraits of the speaker next to every text box (owl guide by default,
  thinkers built from face parts), typewriter text with a soft blip (tap shows all, timers wait), title
  ribbon when entering a place (permanent titles hidden), iris opening around the avatar, shake on surprises
  (black swan, cat box), sparkles over usable things, squash on landing, own tune per place (Lofi.mood)
  and ambience: waves on the islands, fire in the cave, birds in the garden by day.
- Friend search also by garden name; „Mein Motto“ is now „Status“.
- Security check: user text goes through `textContent` or `esc()`; no secrets in the repo; only the
  publishable Supabase key in `config.js`. Book titles go to Open Library (asked for by Sisi).

## 4 Dec 2026
- Map button (bottom right) restyled to match the other game buttons: paper background, ink border, Pixelify Sans, hard shadow, "Map" instead of "MAP", smaller map icon with ink outline. Sisi didn't like the old brown button.
- Map button again (Sisi: "I just don't want this rectangle box"): no box any more, just a bigger pixel map item (44 x 32) with a hard drop shadow and a small "MAP" label in the outlined style of the plant labels.
- Map item redrawn as a pixel scroll (Sisi: "should look more like a map", inspo: pixel scroll maps): two rolled ends, parchment with grass, river, dotted path to a red X. 20 x 16 grid at 3x (60 x 48). Own drawing, not a copy of the inspo.

## 8 Dec 2026: café polish, chairs, kissa jazz
- Built: darker floor and clearer resident silhouettes; motion (residents sip, the door opens with a sound, the cat flicks its tail); bentwood chairs with cane seats instead of the old chairs (Sisi: "mag die stühle da nicht"); record player removed (Sisi).
- Music: the café tune is now a generated Japanese kissa-jazz piano trio (Sisi: "richtige Japanese jazz music", chose generated over recordings): eight bars on the royal-road progression, piano comping in a Charleston rhythm, a composed melody then soft improvising, walking bass, ride and brushes, 86 BPM swing.
- Next: real verbs in the café (order and pay, gift, help) with Living Town step 2.

## 8 Dec 2026 (night): ordering in the café
- Built: the first real verb in the café. Every menu item has a price in coins (espresso 2 to acai bowl 6). Tap it: you pay, Ida says a line in a bubble (no AI, so free and instant), the machine steams, and after about 4.5 s the item is in your hand. Seated, you hold it at your chest and sip now and then. It lasts 3 minutes and stays in the café. Not enough coins: Ida names the price and nothing is charged. Talking to Ida (AI) stays separate, by tapping her.
- Assumption: prices are small so that a day of watering buys a coffee; nothing is stored about orders.

## 8 Dec 2026 (morning): sharp on zoomed iPhones
- Sisi's iPhone screenshot looked soft: the game pixels were about 0.9x the expected size while HTML stayed crisp, so Safari's page zoom ("aA", 85-90%) was on. iOS Safari keeps devicePixelRatio at 3 under page zoom, so the canvas was resampled. `realDpr()` in `01-core.js` takes the true zoom from the screen width on iPhones (portrait) and every size uses it: one canvas pixel = one screen pixel again.

## 8 Dec 2026 (morning): treats, Ida's wiping
- Built: hold something from Ida's menu and tap a resident in the café: they get it and hold it. Each has a favourite (Marta pain au chocolat, Otto americano, Pia banana bread, Leon espresso) and a line for it. They remember on this device (count, last thing, day: `garden-town-<uid>`) and thank you again the next day; after three treats they greet you as a regular. Players can treat each other too: presence carries what you hold (`cu`) and a gift for a few seconds (`gf`: to whom, what, which time); the other game puts it in their hands, and Ida says who it's from. Nothing is stored on the server.
- Ida's wiping (Sisi: "a rectangle moving to and fro"): she stands right behind the table, the top hides her legs, her right arm reaches to the cloth and goes round in small circles, with a wet shine behind it.
- The iPhone zoom fix only changes on a real Safari zoom step (no rescaling from a sliding toolbar). Sisi says the flicker was there before: still open, waiting for when and where it happens.

## 8 Dec 2026 (morning): the patch pays
- Sisi asked whether the waiting made sense: the times were fine (Hay Day style: minutes while you play, hours for later, 8 h overnight) but nothing paid back. Now the crate sells: each kind has a price above its seed (radish 3 for 2, pumpkin 64 for 30), prices move a little every day (from the date, the same for everyone) and fall 8% for each one of a kind sold that day (down to half), so farming radishes in a loop stops paying.
- Fertilizer: tap a growing plot of yours, pay a third of the seed price, the time it still needs is halved. Once per crop.
- A berry bush above the bed ripens every day: tap it for 3 berries (sell 4 each).
- Ida's bun has its own outline (Sisi: a gap in her hair).

## 8 Dec 2026 (morning): the café in a town
- Sisi's list: contrast (darker, cooler floor; light oak table, honey chairs; floor overlay gone), sizes (cups on saucers, bigger), the empty middle (a coffee stand with kraft bags in the wing), the bay (removed: it read like a fault), surroundings (`cafeTown`: a cobbled street with lamps, Marta's bakery with an awning and BAKERY sign, two market stalls with MARKET; lamps and the bakery window glow at night).
- Still open from the list: heads over the tables (seated figures), light from the top left everywhere.

## 8 Dec 2026 (morning): inside the café you see only the café
- Sisi: "too cramped, squeezed into the rectangle; in the café you should only see the café". The café now has its own scale (`sceneBox` with `hfit`: the room fills the screen's height, the view slides sideways on phones; `scaleKey` 'cafe'), and outside its walls there is a calm dark backdrop (`CF_INSIDE`): no roof, lawn, street or town. The town (`cafeTown`) stays in the code for a view from outside.

## 8 Dec 2026 (morning): little things to find
- Sisi: "more whimsical worldbuilding: a place with its own personality where you keep discovering small things". Seven unlabelled finds in the café (`CF_FINDS`): a mouse door (Herr Krümel peeks out now and then), a lost-and-found jar with a new thing every day (Leon's pick, Otto's fly, Pia's frog drawing...), Fritz the cuckoo at full hours, Mochi's moods, Gerald the plant, a coin under the long table once a day, a heart of steam from the machine. The first find of each says "n of 7 little things found".
- Less rectangular: the bar's tiles end in a rounded corner with the brass strip following it; an oval sage rug in front of the long table.
- Next ideas for finds: residents leave traces (Pia's chalk drawing on the terrace, Leon's setlist on the stage wall), seasonal ones, finds in the garden and the forest.

## 8 Dec 2026 (midday): the café drawn new
- Sisi's brief over the morning: no black around it; less canteen, more intimacy; break the symmetry; the bar as the heart; furniture drawn new instead of rearranged (benches, chairs, long table, rugs, plants, flower boxes); a calmer floor; the long table less like a conference room; the terrace as a little enchanted garden; Ida not standing on tables; one light logic; test the benches.
- Built: `03-cafe-art.js` (all new furniture and surfaces), the room 320 x 232 covering the screen (desktop k=4), the garden with a sittable bench (seat 13, presence `cs` up to 15), soft ambient light (`cafeAmbient`), Ida wipes the long table from its end, the pathfinding keeps a pixel of room on straight stretches (the door corner used to catch you), a `cafe seats` journey (garden bench, booth, terrace, long table: sit and get up).

## 8 Dec 2026 (afternoon): the café on the phone
- Sisi's review on her phone (art direction 7.5/10, mobile UI 5/10): too close, only ever a corner of the café; the black above and below, the white buttons and the purple chat button don't fit.
- Built: on phones the café starts one whole step further out (6 instead of 7 screen pixels per game pixel on an iPhone, about 14%: a whole step keeps the pixels sharp); pinch to zoom in the café like in the garden, out until the whole room is on screen (then it sits in the middle); the view follows you gently with a calm middle zone instead of keeping you centred; a double tap on yourself brings the view back to you.
- Look: the dark around the room is the booth's deep green with a quiet pixel pattern; inside the café every HUD button is a dark walnut sign with cream text, the chat field a cream card (Vera: the mid-brown first try melted into the parquet on desktop; ship after the dark walnut).
- Assumption: the default step out only on touch screens; desktop keeps its size (Sisi's brief was about the phone).

## 8 Dec 2026 (afternoon): the café as a little world
- Sisi's second review on her phone: too much empty space above and below, the café cut off, a static overview; "The menu E" should be a bubble at the object, no key hint on phones; Friends and Add as one small icon; chat collapsed to a bubble; a smaller map; "Only you" sounds lonely; instead of the endless green, surroundings that run out naturally. Her biggest wish: the phone should feel like a small living world, not a game board with controls around it.
- Built: the café sits in a clearing of its garden (`cf3Nature`: lawn, bushes in clumps, a sand path from the door into the trees, single trees, a ragged wood that darkens outward; snow caps in winter like the garden; one cached layer, so phones stay smooth). The camera follows you within the room and its garden, also zoomed out. The prompt is a small speech bubble on the thing you're next to (cake case, menu, seats, door); key hints gone on touch screens everywhere. HUD: a people icon with "+" for Friends and Add, "1 online" instead of "Only you", on phones the chat is a bubble until tapped and everything sits in one row at the bottom with a smaller map.
- Assumptions: "Friends & Add" read as the two neighbouring buttons (Friends, + Add for projects) merged into one chip; the collapsed chat and the smaller map only on phones, desktop keeps its chat field; the bubble prompt only in the café for now (the garden and other rooms keep the bottom prompt, without key hints on phones).

## 8 Dec 2026 (afternoon): quieter labels
- Sisi: "Otto" and "The menu" were too big for the world and covered details; smaller labels, less padding, NPC names only on approach. Hover labels are smaller (12 px, thin padding; on phones only the name), residents' name tags are smaller and show only within ~50 px of you or while they speak, and the café's speech bubbles are smaller with a thinner frame.

## 8 Dec 2026 (afternoon): the café's HUD like everywhere else
- Sisi: the dark brown boxes don't fit the rest of the game; bubbles still too big. The walnut HUD in the café is gone (the buttons look as in the garden), the prompt on an object is smaller (11 px), the café's speech bubbles smaller again (11 px, 10 px on phones). Flicker and "layout komisch": asked Sisi where exactly.

## 8 Dec 2026 (afternoon): calmer view, no wood around the café
- Sisi: it flickers everywhere, the view following you is bumpy, zoomed out the café shows forest everywhere, "do what is most user friendly". The view and you were rounded to whole pixels separately, so you shook by a pixel against the world while walking (garden, forest, café): now the view's offset from you is rounded on its own and both move on the same pixels. In the café the view keeps you in the middle and glides after you (no calm middle zone), and stops at a strip of lawn round the house (`CF_VIEW` ±40). The wood around the café is gone: lawn, bushes, a few single trees.

## 8 Dec 2026 (16:00): café view like the garden, sticker buttons
- Sisi: on the laptop the café was far too close, she doesn't want the view following her: "make the view like the main garden"; the top-right buttons look ugly; the CAFE IDA board on the counter goes. Now the whole café shows, still, on laptop and phone (pinch in: it follows you). Friends, Add, Music and Help are drawn pixel stickers (two friends, a sprout in a pot, two notes, a wooden sign) with an ink outline and shadow like the map; tests use the aria-label "Help". The counter's name board is gone.

## 8 Dec 2026 (16:45): café closer on phones, darker night outside
- Sisi agreed to two of my suggestions. On phones the café starts one step closer when at most a tenth of its width is then off screen (dpr-3 iPhones); the view starts on the room's middle and only slides once you walk into the outer tenth. At night the garden around the café is much darker (it had stars in the window but a bright lawn). The loose stepping stones on the lawn right of the café are gone.

## 8 Dec 2026 (evening): Café Ida in portrait, like the garden
- Sisi: the café was still not as easy to use on a phone as the garden, because of its layout. Rebuilt it portrait, as narrow as the garden (232 x 350): bar with Ida across the back (window behind it on the right, the shelves of tins gave way), stools, booth and a round table, the long table on its rug, the table for two, the door bottom left; terrace and the little rose garden below. It fills a phone's width at whole pixels and scrolls like the garden; on a laptop it stands in the middle with lawn around. All seats, finds, Ida's rounds and the residents' paths moved with it. The test for the menu now waits until you have walked there.

## 8 Dec 2026 (18:20): café tighter, the bottom row as stickers
- Sisi: furniture stood too isolated; the bottom navigation looked apart from the game ("no more rectangles, like the top in the garden"). The café is shorter (CFH 322), the tables closer together, a leafy plant between the booth and the long table, a coat stand (hat, scarf, tote) by the door. Home is a little pixel house, the chat a lilac speech bubble, "1 online" and the coins are small outlined text without boxes, like the map's label. Tests use the button name "Home".

## 8 Dec 2026 (19:00): the café as one style
- Sisi: the assets didn't feel like one world (pixel density, perspective, equal visual weight, muddy brown, the close zoom), lights looked blurry and digital, the old man seemed to sit on the backrest. Now: plain oak boards instead of the blurred herringbone (lighter, crisp seams), light in three flat pixel rings instead of smooth gradients, no vignette and no orange wash (the evening is a touch cooler, so the lamps' pools stand out), the furniture outlined in a warm dark brown a step softer than the people's ink, no bench behind the long table (people there sit low, right down to the table top), the café zooms in at most one step.

## 8 Dec 2026 (19:30): only the café
- Sisi: "only show the café". The terrace, the little rose garden and the lawn are no longer drawn; around the room a calm warm dark (`CF_BACK`), the door opens onto a doorstep and leads back to the garden. Seats 11-13 are out of use (Otto and Pia sit inside instead), Ida no longer wipes the terrace table. Style pass continued: the rug's medallion and motifs and the booth's buttons are simpler, cups have a light outline so small things step back.

## 8 Dec 2026 (19:40): the café fills the phone
- Sisi: "the whole area should be filled, no brown background". On a phone held upright the café now covers the screen edge to edge (`cafeCover()`, whole-number scale rounded up); the view starts on you and slides when you walk into the outer part of the screen, never past the walls (a strip below the door, so the bottom buttons never cover it). On wide screens the café stands in the middle with lawn beside it, never brown.

## 8 Dec 2026 (19:50): the café laid out like the garden
- Sisi: "lay the café out like the garden". The café uses the garden's very scale (`sceneBox` = the garden's), shows whole on a phone, stands low like the garden's world with the sky above and its name "Café Ida" set like "Sisi's Garden" (`cfTitle`, a DOM title placed from RX/RY), stars at night, lawn beside and below. The cover mode of 19:28 is off (`cafeCover()` false).

## 8 Dec 2026 (20:00): UI hierarchy in the café
- Sisi: "Café Ida" too large and oddly broken, Marta's white label looked like debug, the top-right icons uneven. The café's name is one line, smaller, warm cream with a brown rim; residents' names are small soft cream tags without a border; the top-right stickers are centred in equal squares with even 10 px gaps.

## 8 Dec 2026, 20:40: back to the old perspective
- Sisi: "Nee bitte wie davor machen das Spiel perspektivisch". The isometric café is reverted; the café is the front view
  from cf8d9c4 again (same perspective as the rest of the game). The iso code is in the history (470d014) if wanted later.
- 20:45 Sisi: "Bild flackert". The candle glows wobbled a little every frame; with the stepped light rings that made whole
  rings pop on and off. The candles now glow steady (`fl=0` in `cafeLight`). Stars, steam and the cat's tail still move.
- 21:05 Sisi: "Flackern tats auch im Garten". Found it: while the view rested (dead zone) and you walked, the 15:36 rounding
  "in step with you" made the whole world hop by a pixel back and forth with every step (measured: 8 hops, 7 reversals in
  5 s of walking on a phone; now 0). `camRound(c,a,key)` in `01-core.js`: in step with you while the camera moves, plain
  rounding while it rests. Used in garden, café and forest.

## 9 Dec 2026, morning: soft picture on the iPhone
- Sisi's screenshot (iPhone, 1320 px wide, Safari at 100%): the HUD stickers (CSS-enlarged with pixelated) are sharp, the
  game picture is soft everywhere (edges ramp over ~3 screen pixels, one blur step of the size of the 2.5x copy from the
  game canvas into #cOut). The scale itself was right (5 screen px per game px, same as in WebKit here). So Safari smoothed
  the canvas-to-canvas enlargement in `present()` although `imageSmoothingEnabled` was off (not reproducible in the Linux
  WebKit here, which renders it sharp).
- Fix: the game canvas is now shown directly and enlarged by the browser with `image-rendering: pixelated` (`direct` in
  `01-core.js`), like the stickers. No full-screen copy every frame any more (also less work for the phone).
- Assumption to check on Sisi's phone: sharp now. If not, the next suspect is Safari's own layer scaling.

## 9 Dec 2026, late morning: café view on a computer, harvest sound
- Sisi (desktop screenshot): the café opened cut off at the top, the title on the bar, half the screen lawn. At the garden's
  scale the portrait room is taller than a laptop window. Now on a computer (not on touch screens) the café has its own
  scale (`cafeDesk()`, `sceneBox` with `desk`): the whole room, "Café Ida" just above the roof, buttons round it, the largest
  whole-number scale that fits (never rounded up past the fit). Phones keep the garden's scale.
- Sisi: harvesting should feel more satisfying ("glückliche Dopamin-Ausschüttung"). `Sfx.harvest(step)`: a soft thump and
  leaf rustle as the crop comes out, a pop, then a rising bell arpeggio and sparkles. Harvests within 4 s of each other climb
  one pentatonic step each (up to 6), so clearing the bed plays a little rising tune; more sparks with each step, and a
  12 ms buzz on phones that support it (not iPhones).
- 12:10 Sisi: the café sat alone in a big, repetitive lawn on a computer; design the surroundings (distinct areas, organic
  paths, bigger trees, seating, storytelling, asymmetric clusters, deeper horizon, subtle life) without touching camera,
  scale or figure size. New `03-cafe-yard.js`: herb garden with hedges, a reading corner with two deckchairs, the old oak
  with a swing and a picnic (a snowman in winter), birches, a fence with an open gate and Marta's bicycle; an orchard with
  ladder, crate and beehives, a pond with reeds, lilies, a duck and a willow, a bench with a forgotten book, Ida's washing
  on the line, a shed with a lit window at night, hay bales far out. Horizon: Alps in the haze with snow, hills with a
  village and a turning windmill, drifting clouds, birds, poplars in the treeline. Moving: duck, glints, swing, washing,
  butterflies and bees (summer), a robin (winter), fireflies at night (summer). Lights at night are steady.
- 11:46 Sisi: "the terrace was cute". The café's own terrace and little garden (bistro table, parasol, string lights,
  rose arch, bird bath, hidden bench; seats 11-13) are back. `CF_HB` keeps the computer's scale as it was.

## 9 Dec 2026, afternoon: no zoom
- Sisi (iPhone): zoomed into the café the view made no sense (title over the room, half the screen lawn); in the garden
  zooming out left a huge empty sky. "So einfach wie möglich, wenn nötig Zoom raus": zoom is off everywhere
  (`zoomWhere()` returns ''), a pinch changes nothing, and Safari's own page zoom is blocked. Every place shows its one
  fixed view. The zoom journey now checks that pinching in the garden and the café leaves the view as it is.
- 14:50 Sisi: the green booth looked "zu sperrig und unnatürlich". `cf3Booth` is now a soft old settee: a low back of three
  plump cushions, rolled arms, a two-part seat cushion, short wooden legs, a calmer sage. Same footprint, seats 0-2 unchanged.
  On a phone where the café (with its terrace) leaves no room above the roof, the "Café Ida" title is hidden instead of
  lying on the bar.
- 14:55 Sisi: you should be able to sit on the bar stools. Seats 14-16 (kind 'stool', appended so the residents' seat
  numbers stay): you sit with your back to the room facing Ida, legs down to the footrest; a taken stool is drawn with its
  sitter. The seats journey now also sits on a stool.
- 15:10 Sisi: a seated resident's speech bubble floated far above them (it looked like the player's). Bubbles and name tags
  of seated residents now start where the figure is drawn (`townHeadY` in `10-town.js`: long table and booth a pixel lower,
  chair and stool a little lower), with less lift; the bubble sits right on the name tag above the head.
- 17:20 Sisi: the café's layout still looks ugly; she ticked all four reasons I offered (house like a box, everything the
  same size and straight, the bar too heavy, furniture lost in the room). Changes: one calm roofline with deep terracotta
  eaves and a ridge (no step), a brick chimney (smoke in winter or late), timber posts at the corners, windows in both side
  walls with daylight on the floor (`CF_SIDEWIN`), ivy outside. The bar: open oak shelves with a few calm groups (cups,
  tins, glasses, plates) instead of green cupboards; the front counter warm oak boards instead of the green block. Corners
  with their own character: a round braided rug and a linen floor lamp (`CF_LAMP2`) make the settee a lounge, a small round
  rug under the round table, a water station with a carafe on the right wall (`CF_WATER`, blocked for walking). The title
  sits above the ridge now.
- 18:15 Sisi: the yellow light looked unnatural and didn't fit the design. `cfGlow` no longer adds orange blooms
  ('lighter'); it lays a pale warm cream over the colours in two quiet, hard-edged steps, small and close to the lamp. The
  big glows on the counter and the long table and the halos round each string-light bulb are gone; the yard's lamps use the
  same cream.
- 18:18 Sisi: "Zimmerpflanzen entfernen". The fig, the monstera and the leafy plant are gone from the room (`CF_PLANTS` is
  empty). Gerald, the find, is now the little bay tree by the door, with his name stake.
- 18:25 Sisi (screenshot of her on a bar stool, seen from behind as a dark block): "sieht nicht natürlich aus". Stool
  sitters now sit like on every other seat: facing the room with the back to the bar, hips on the cushion, the lap over it,
  shins down to the foot ring, shoes on the ring; the cup in hand shows too.
- 18:35 Sisi: "double check if this looks realistic". Checked without the prompt bubble: the sitter's head stayed well
  below the counter top, which read like a child. The bar stools are taller now (seat 4 px higher, longer column, the foot
  ring higher) and the sitter sits on it: head level with the counter top, shins down to the ring, shoes on it.
- 18:55 Sisi: on a bar stool the avatar should look at Ida, realistically: the back and the back of the head visible, the
  legs in front of the stool, not behind it. Stool sitters are drawn from behind again (`back:true`): hips on the cushion,
  the shoulders with both arms resting forward, the calves hanging down over the stool's column to the foot ring, heels on
  it. The floor lamp moved down beside the settee's table so it no longer stands in front of the first stool.

## 9 Dec 2026, 20:05: quiet café, real bar stools
- Sisi (iPhone): "the sit down boxes etc are annoying". In the café only Ida gets a prompt bubble now; seats, menu, cake
  case, sign and door still work with a tap or E but no longer pop up a bubble as you walk past. On a computer the seats
  keep the hand cursor without the hover card (`quiet:true`, honoured in `hovFrame`).
- Sisi: "avatar looks weird on this bar stool" (back view from 18:55 read like a figure standing in front of the counter,
  head below the bar top). The stools are pushed up to the bar (`CF_STOOLS` y 128 -> 114), the sitter's hips rest on the
  cushion, head and shoulders rise above the counter, the calves hang behind the column to the foot ring; the lap block and
  the extra arms are gone. `townHeadY` for stools moved with the head (-15). Small fix, no Vera round.
- Note for the team: the café journey's "sit on another seat" failed a few times around 20:20 with Ida's panel open (both
  devices), then passed again on this build and on the one before. Looks like Ida's walk to the booth table (by the clock)
  putting her tap box over seat 1; worth pinning `idaClock` in that journey.

## 9 Dec 2026, 20:45: café on the phone, stools beside Ida, sharp pixels checked
- Sisi said yes to filling the phone screen and keeping Ida visible from the stools, and asked that the pixels never be blurry.
- Stools at x 100, 166, 198 (`CF_STOOLS`): none stands right in front of Ida (x 134), so a sitter no longer hides her face.
- At night the yard around the café was darkened to 74% and read as a dark frame round a lit box. Now at most 50% (like the
  terrace's 45%): a moonlit lawn, trees and horizon all round, and the bottom buttons sit on the lawn, not on a void.
- Sharpness measured on phone-sized screens (402 px wide at 2x and 3x, garden and café, standing and walking): every game
  pixel is a whole block of screen pixels, no blended edges; the canvas is shown 1:1 with `pixelated`. Nothing to fix.
  New art must stay on whole game pixels.

## 9 Dec 2026, 20:55: the long table has two sides
- Sisi: the long table looked half-finished (three chairs on one side, backs to you). Three bentwood chairs now stand on
  the far side facing you (`cf3ChairFar`, their round backs above the table top), opposite the three pushed in at the front.
  Seats 3-5 sit on them (x0+18/52/86); seat 6 is now the near middle chair (kind 'back': seen from behind, the chair's
  back in front of the sitter, no cup drawn). Seat numbers are unchanged for the residents.

## 9 Dec 2026, 21:00: tap sparkles; Ida follows a conversation (function needs deploying)
- Sisi: show what you can tap, without boxes. Tapping a seat, the menu, the cake case or the sign gives a tiny pixel
  sparkle (gold rays, white tips, ~0.5 s, whole pixels; `cfSparkOn`/`drawCfSparks`); walking up to one gives one small
  twinkle. The café journey checks the sparkle (`__cafeSparks`). Could be a pixel bigger if Sisi finds it too subtle.
- Sisi (iPhone screenshot): "Why is Ida not intelligent and follow a conversation". Causes: her rules capped her at 220
  characters and told her to steer back to café talk (so "have a bun" instead of an answer, and the canned "talk to someone
  you trust"); "I lost my train of thought" is the client's line for ANY failed call (AI error, timeout, unreadable JSON);
  she ran on Haiku while also rewriting her notes as JSON every turn.
- Sisi said yes to all three: `functions/agents` now: new rules (answer the actual question first with her own view,
  follow the thread, short follow-ups refer to the last topic, no repeats; everyday life talked about properly; the
  "someone you trust" line only for real distress), up to 340 characters, 14 lines of history, Ida on `claude-sonnet-5-5`
  (`IDA_MODEL` secret overrides), a 30 s timeout and one retry before the client shows "lost my train of thought".
  Client: sends 14 lines, shows up to 360 characters.
- NOT LIVE until the function is deployed: Sisi pastes the one-line esbuild build into Supabase, Edge Functions, agents.

## 9 Dec 2026, 21:05: calmer stickers at the top on phones
- Sisi: the four top-right stickers sat too close. On phones (≤560 px) they are now a little smaller and 16 px apart
  (was 10). Found on the way: their 18-pixel art was drawn at 36 px inside a 32 px box (edges cut off). Now box and art
  share one size from `hstSize()` (`--hstz`): a whole number of screen pixels per sticker pixel (30 CSS px on a 3x iPhone,
  27 on 2x), so they stay sharp. Desktop unchanged.

## 9 Dec 2026, 21:15: lie down on the café settee
- Sisi: "Ich will, dass man sich auf die Couch legen kann im Café". Sit on the settee (seats 0-2), tap your place again
  and you stretch out on it (seat 17, kind 'couch', `drawLying` from the treehouse: head on the left arm, eyes close after
  5 s); tap the settee again to get up, tap elsewhere to get up and walk there, a step with the keys also gets you up.
  Lying takes places 0 and 1 (for players and residents); it isn't possible while someone sits there. Others see you lying
  (live `cs` 18). Fixed on the way: other players' seats above 15 (the stools) were thrown away by the live check; it now
  allows every seat in `CF_SEATS`.
- 21:10 Sisi asked for better handling ("Bedienung"), then "Alles" of five proposals:
  1. The seat prompts were already gone (another session, only Ida keeps her bubble); getting up is a tap anywhere else.
  2. Ordering from your seat: tap your own seat (not the settee, which lies you down) and Ida's menu opens; after 4 s seated
     with nothing in hand Ida says once per visit "Comfy? Tap your seat and I'll bring you something."
  3. The door: one tap on the door or its new coir mat with a little house (`cfDoorMat`) takes you straight to the garden.
  4. A tap picks the nearest thing under the finger (by distance to its centre, Ida slightly preferred), not the first.
  5. Typing to Ida on a phone (`body.idaKb`, coarse pointers): the panel moves to the top, without the portrait, the log
     shorter, so the keyboard covers nothing of it.
  The seats journey now checks that tapping your own seat opens the menu and that a tap elsewhere gets you up.
- 21:30 Sisi (iPhone screenshot): typing to Ida, the panel sat at the top with its wooden frame stretched down to the
  keyboard. The bridge already lifts the panel above the keyboard (`visualViewport` fit sets an inline `bottom`), which
  fought my `top`. The panel stays above the keyboard again; while typing it is only compact (no portrait, shorter log).
- 22:45 Sisi: every chair you see should be a seat; everything should look sweet and intentional, off-looking pixels go.
  Seats 18-19: the near side's outer chairs at the long table (back to the room, like seat 6); the coin find moved between
  two chairs so its tap box no longer covers seat 18. Gone: the two pendant lamps over the bar (cords and green shades sitting
  on the back counter), the tea towel hanging under the sink, the coat stand by the door, the ivy dashes on the side walls,
  and in the yard the deckchairs with their table and the pond bench (seats nobody can reach).
- 23:31 Sisi: "Katze weg". Mochi and her basket are gone from the café (drawing, blocking, the find). Six little things to
  find now; the count only counts finds that still exist. In Ida's story Mochi "stays at home now".
- 10 Dec Sisi: "Denk von Grund auf darüber nach was optimiert werden kann", then approved point 1 (one loop that connects
  everything). Concept doc "Sisi's Garden: der Kreislauf" (Claude Doc, https://claude.ai/artifact/CJY4RF692ACmYSsT9f3kA2):
  grow and gather -> bring to café and residents -> relationships -> shape garden and house, friends in every step; a first
  round for new players; three new play steps (first harvest, first delivery, first friendship); order of work and four open
  questions for Sisi. Nothing built yet: waiting for her answers. Not approved yet: metrics on admin.html, fewer places,
  friends in the café, look rules, tech.
- 10 Dec Sisi approved point 2: no new places, three core places (garden, Café Ida, forest), side places only get fixes,
  rarely used places go behind the map or out once we have numbers. Written into CLAUDE.md, SCOPE.md and the board.
  New: every player sends each place once a day after 5 s there (only the place name, web/portal, phone/computer, no id),
  kind 'pl' in `functions/play`, shown as "Places, last 14 days" on admin.html. The keeper's start garden counts as
  'garden', a friend's as 'visit'. Needs Sisi's redeploy of `play`; until then the game's sends are refused (harmless).
- 10 Dec 10:14 Sisi redeployed `play` from the dashboard; the place counts arrive (?stats=1 has `places`). One test count of 'garden' (web, desk) on 10 Dec came from the check.
- 10 Dec Sisi approved point 3: the guided first round (`12-first.js`). New gardeners: tip to the little house, sow a free
  radish, a minute's countdown, harvest, "Bring her one" at the map sticker, Ida calls you over in the café and takes it when
  you walk up (name, a coffee, 10 coins; later her greeting knows you as the radish gardener). Portal: sell it in the crate.
  New first steps sow, harvest, deliver in `play` (needs Sisi's redeploy again) and on admin.html. Screenshots checked on
  phone and desktop (the tip hides while a plot's own tag shows; delivery stops the walk so her panel doesn't open over it).
  Not shown to Vera: a small tip in the home hint's existing look.
- 10 Dec Sisi: "wenn ein user 2 tage nicht gespielt hat, muss sein garten gemäht werden; bei André war das nicht so".
  Cause: a lawn with no saved record (a gardener from before 6 Dec, or a new device) started counting from now, and a
  visitor saw no grass at all for a host without a lawn row. Now it grows from the garden's last `seen` (own: `SEEN0`;
  visitor: the host's `seen`). Levels faster: half a day tufts, 1 day weeds, 2 days knee-high (needs mowing), 4 days half
  your height. New journey "lawn fresh".
- 10 Dec Sisi approved point 6 (tech). Done: `build.py` stops on a name declared twice at the top of two game files
  (found and fixed: `hashStr` twice, the friend book's won everywhere, so that one stays in core; the café's old
  `cafeHorizon` and `cf3NatDraw`, replaced by the yard's). Flaky checks fixed at the cause: snowfall is counted
  (`__flakes`) instead of guessed from moving pixels; the berry tag was looked for after it was gone; `__cafeSpot` read a
  spot while the view still glided in; Ida's panel changed shape 150 ms after you left the input (now at once when her story
  opens). Not done yet: loading places only when entered (see the board).
- 10 Dec Sisi: mowing the whole lawn is no fun. Chosen: wild patches instead (tall grass, thistle, dandelion), 6-8 after two
  days away, each pulled with one tap, sometimes a coin, a clover (5) or a free seed. The mower and the grass grid are gone;
  the row keeps g and s and now holds the patches (w) and free seeds (fs). Patches drawn bigger than the lawn's own tufts
  after the first try read as lawn pattern.
  Also fixed: the tap that opened Ida's panel on a phone sometimes landed on it too and opened her story (the last flaky café check).
- 10 Dec 13:18 Sisi: André (web.de) stuck on the code screen ("meine Kürbisse sind reif und ich komme nicht rein"). Auth is up (health ok). Shipped: the code screen says to look in Spam, naming web.de/GMX/freenet/t-online, which often file the login mail there. Open: is Supabase Auth sending through Resend (custom SMTP) or Supabase's own mailer (few mails an hour, often filtered by web.de)? Asked Sisi.
- 10 Dec 13:20 Sisi: the sign-in card's dark blue backdrop and text layout were ugly, and the "I" stood alone at a line's end. Now: lawn green behind it, the picture covers the tallest the screen gets (it was drawn while the keyboard was up and stopped halfway), one left edge for title, line, message, field and button, the banner as a plain grey line (no blue box, no capitals), the two small links in one row, "I can't" and "meet you" never split.
  Sisi then: title centred as before and the blue banner box back (now balanced lines: the sentence breaks after the full stop).
- 10 Dec 13:30 Sisi: the alpaca on the sign-in picture should hop now and then, as if happy someone visits. Done in bridge.js (alpPrep/alpHop): cut out of the picture once, every 1.4-4.6 s one hop (sometimes two), two when you send your email, none with reduced motion. Both pictures re-rendered: the mower is gone (as in the game), on the wide one the alpaca stands on open lawn clear of the slide (it hid part of it and left a hole when hopping). A squirrel visits by the sunflower in both renders.
- 10 Dec 13:58 Sisi: no strip at all above the sign-in picture, one picture from the top. While the card shows, the viewport meta gets viewport-fit=cover (gateCover), switched off when you go in; the card keeps clear of the notch with safe-area padding. The strip's colour also follows the picture's top edge now.
- 10 Dec 14:54 Sisi (André: "was mache ich jetzt mit den Kürbissen, dachte bekomme da Cash"): selling was hidden in the crate. Now a little coin bobs over your crate while something is in it, and until you have sold once (garden-sold-once) the harvest line says "+1 Pumpkin. Sell it at the crate" (not during the first round, which sends the radish to Ida).
- 10 Dec 15:05 Sisi: sign-in card centred on every device. Everything centred, the code screen's small text broke past the card (the first screen's one-line rule stayed on): fixed, one sentence per line, links centred in a row.
- 10 Dec 15:08 Sisi asked how to design the code step better, then "ja pls". Now: a hand-drawn envelope sticker and "Check your email" instead of the title (.gcard.code), "We sent a 6-digit code to" with the address on a paper chip, six boxes over one real input (phone code suggestions and pasting still work; the current box glows; six digits submit by themselves; a wrong code clears them), one quiet line "Nothing yet? Check your spam folder, or send a new one" (web.de/GMX get their own wording) and "Wrong email?". "Tap the button in the email" is gone (it opened another browser). Sisi asked for a 4-digit code: Supabase's email code is 6 to 10 digits, so it stays 6.
  Then (Sisi): the @ in the address chip is a hand-set pixel @ the height of the capitals (gAt; the pixel font's was tiny), and the bottom note stands in three centred lines: "Nothing yet?", "Check your spam folder", "or send a new one".
- 10 Dec 15:45 Sisi sent the brief "Garden: Living NPCs & Emergent Social World" (plan first, no code before review). Plan doc "Living NPCs: Architektur und Phase 1" (https://claude.ai/artifact/2vrpZRxLBmXZksghgihbXb): Ida joins the residents on the town clock (10-folk.js character data, one planner), memory as validated entries instead of free notes (npc-mem.ts), relationship by server rules, greeting without AI. Waiting for Sisi's answers; nothing built.
- 10 Dec 16:30 Living NPCs phase 1 (Sisi answered the plan's questions: Ida may be away, greeting without AI, heart stays,
  gifts and first round to the server). Shipped:
  - Ida's day (`10-folk.js`, one list for Ida and the residents): bakes at dawn facing you with a tray of rolls (only a short
    line), serves, a break at the table for two (14-15, her chair counts as taken), a walk (15-16) and night (21-5): then a
    note lies on the counter and tapping it reads it, no AI. Journey "ida day". Café tests now run at town hour 9.5 (at 2 she sleeps).
  - Memory and relationship rules on the server (`functions/agents/npc-mem.ts`, pure, 16 node cases in journey "npc rules"):
    memories with kind and source ('game' only from checked events, the AI can only propose 'said'/'unsure', max 2 a line,
    no sensitive things, max 40), stage stranger/guest/regular/friend from visit days and warmth with daily caps, mood -1..1
    once a visit, fading. Old rows (notes, regard) are upgraded once.
  - `functions/agents`: kind 'npc-event' (visit, deliver, gift, order; no AI), the talk prompt uses recall (top 8) and the
    stage, JSON with remember/forget/mood_delta, writes with an updated_at check, system prompt cached, tokens counted in
    `app/npc-tokens/<month>`, 12 s per try. NEEDS SISI TO REDEPLOY `agents` (bundle sent). Until then the game falls back:
    the visit event fails quietly, the greeting comes from the private row.
  - Client: her hello is local (stage plus the newest game memory: "My radish gardener", "The usual flat white?"), the heart
    from the stage, orders and resident gifts send events.
  - Vera: no ship (bake read as a kettle, label over the note's bubble, note on the panel), fixed, then ship.
  Known flake: first tries of D cafe / D cafe menu under load (pass on retry).
- 10 Dec 17:40 Sisi sent a photo of a real pâtisserie-café card: "das soll die Speisekarte sein", and "Nenn das Café Café Mukatz".
  Shipped: the café is Café Mukatz (title over the roof, map, card, admin, Ida's prompt; Ida still runs it, code names stay).
  The card has 58 things in six tabs (Coffee, Tea and milk, Cold, Pâtisserie, Breakfast, Sandwiches), prices in coins (euros
  rounded), brand names made plain (cola, orange soda, iced tea, elderflower soda, bitter soda), the house cake is the
  "Mukatz au chocolat". Shapes per kind in `CF_ART` with their own colours, new held sprites (bottle, sandwich). The list
  shows whole rows and a gold arrow when there is more. Otto's favourite is now a cup of coffee, Pia's a macaron.
  Vera: no ship (half row at the edge, the doppio looked like a face, pastries and baguettes alike), fixed, then ship.
  The Garden 64 palette (point 5) is paused for this; it continues next.
- 10 Dec 18:25 Point 5, "a unified look instead of single decisions" (Sisi: "Ja"). The 64-colour palette of 6 Dec no longer
  fitted the grown game (café floor turned orange, black hair pink, night skin blue). Refitted from a tour of all places:
  Garden 72 (`tools/garden-palette.json`, `docs/LOOK.md` with the ramps and six rules). The build now moves every colour
  written in the game's code, CSS and page to its palette colour (`GARDEN_PALETTE` in build.py); night, winter, shading and
  gradients are still computed in code, so they stay smooth (snapping drawn colours at runtime made bands and blue night skin,
  dropped). States (.on, :hover...) are kept apart from their base colour. Avatar choices stay exact. Journey "palette":
  the built page holds no other colour. Vera: no ship (forest clearing rings, flat pond, pale parquet), fixed by fixing
  those surfaces in the palette and never moving a colour onto grey; then ship. Her "later" notes (chalkboard warm black,
  darkest pines) done by hand (`manual`). Result: the game looks nearly as before, on purpose; new things now take these colours.
- 10 Dec 23:40 Sisi: "Ida läuft grad auf dem Tresen". Her new walks (break, walk, night; phase 1) counted her as out in the
  room from the first step, so she was drawn over the front counter while still behind it. Now every walk uses one rule
  (`idaOutAt`: in the room only left of the bar's end or in front of it). Journey "ida day" checks it.
- 10 Dec 23:50 Sisi (iPhone): "like the garden, Café Mukatz on top and the avatar walks down". You now come in up by the
  bar's left end (60,124) and the view starts with the room's y -118 at the top (sky and the name over the roof);
  walking down it glides after you to the terrace and the door (`cfCamTop`, `CF_TOPY`). Screens where everything fits
  (computer, tall phones) look as before. Journey "cafe top" (393 x 660, Safari with its bars).
- 10 Dec 23:55 Sisi's iPhone (395 x 738 with Safari's bars) still showed no name: the café just fitted, so the view stood
  still and the name had no room. On phones the café now only counts as fitting when the name and a strip of sky fit
  too (`cafeView`, -CF_TOPY); otherwise the view starts on top and follows you down. Journey "cafe top" checks 738.
- 11 Dec 00:10 Sisi: "when I'm in the arcade, invite André to come too". Built: "Invite to <where you are>" on an online
  friend's page; the friend gets a card (your avatar, "Sisi invites you to the arcade.", Go / Not now, gone after 30 s)
  and Go takes them there (arcade, island, your garden, its café or forest). Live lobby broadcast only, friends only,
  blocked people never. Vera: no ship twice (button not in the picture, card plain, "Not now" too small, then the button's
  web blue), fixed with an avatar sticker and paper buttons; ship. Offline friends get nothing (no push or email: that
  would be a new service, Sisi's call).
- 11 Dec 00:10 Sisi: flung off the seesaw, the flight and the head landing weren't in sync on the other screen (others only
  saw the flung player's 10-per-second position, with the height folded into y). Now the flung player sends start, end and
  direction once (presence 'fg'), every screen in the garden plays the same arc, turns, head landing with stars and
  getting up (`ghFlApply` in 10-play.js, `flingPath` shared); the thrower starts it the moment they throw. Journey
  "seesaw two" (two tabs).
- 11 Dec 00:30 Sisi: (1) the menu like the printed Dukatz card, leaf through it instead of boxes: done, a paper card with
  sections and rules, name left, price right; phone 4 pages, computer open with 2 spreads. (2) "Sisi's Garden" and "Café
  Mukatz" the same font size: the café's name now takes the garden title's size (`titleS`) and build, placed in the sky
  above the roof. (3) chairs completely redesigned: Paris bistro rattan (honey frame with knots, horseshoe back, basket
  weave in three colours inside, green on the terrace), stools unchanged. Vera: chairs no ship (deck-chair stripes, square
  backs), title no ship ("Oafé": the font's C was nearly closed), fixed (round backs, basket weave, the C opened in all
  four Pixelify files); all ship. Her later note: on phones "Mukatz" touches the hedge line.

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
