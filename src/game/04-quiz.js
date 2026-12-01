/* ================= quiz show =================
   A category starts at once with built-in questions; an own topic asks the AI.
   Whoever starts a round publishes it whole (questions and start time) in their presence, and every player
   runs the same timeline on their own clock: nobody waits for anybody's ticks, and the round goes on when
   its starter leaves. Answers travel in each player's own presence; everyone adds up the same scores. */
function myPeer(){try{const m=room&&room.peers().find(p=>p.isMe&&p.sameTab);return m?m.peer:'me';}catch(e){return 'me';}}
function rankLess(a,b){for(let i=0;i<3;i++){if(a[i]<b[i])return true;if(a[i]>b[i])return false;}return false;}
function shuffled(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}

// one question per line: question|right answer|wrong|wrong
const Q_CATS=[
['mix','Gemischt',''],
['geo','Geografie',`
Welches Land hat die meisten Einwohner der Welt?|Indien|China|USA
Welche Hauptstadt liegt am weitesten im Norden?|Reykjavík|Oslo|Helsinki
Wie viele Nachbarländer hat Deutschland?|9|7|11
Welches Land ist flächenmäßig das größte der Welt?|Russland|Kanada|China
Welche Meerenge trennt Europa und Afrika?|Straße von Gibraltar|Bosporus|Ärmelkanal
Welcher Kleinstaat liegt mitten in Italien?|San Marino|Monaco|Andorra
Welche Großstadt liegt auf zwei Kontinenten?|Istanbul|Kairo|Athen
Was ist die Hauptstadt der Türkei?|Ankara|Istanbul|Izmir
Was ist die Hauptstadt von Kanada?|Ottawa|Toronto|Vancouver
Was ist die Hauptstadt von Australien?|Canberra|Sydney|Melbourne
Was ist die Hauptstadt von Neuseeland?|Wellington|Auckland|Christchurch
Was ist die Hauptstadt der Schweiz?|Bern|Zürich|Genf
Was ist die Hauptstadt von Brasilien?|Brasília|Rio de Janeiro|São Paulo
Was ist die Hauptstadt von Marokko?|Rabat|Casablanca|Marrakesch
Was ist die Hauptstadt von Vietnam?|Hanoi|Ho-Chi-Minh-Stadt|Da Nang
Welches ist der größte See, der ganz in Deutschland liegt?|Müritz|Chiemsee|Starnberger See
Welches Gebirge gilt als Grenze zwischen Europa und Asien?|Ural|Karpaten|Pyrenäen
In welchem Land steht der Kilimandscharo?|Tansania|Kenia|Uganda
Welcher Ozean liegt zwischen Afrika und Australien?|Indischer Ozean|Pazifik|Atlantik
In welcher Stadt sitzt die EU-Kommission?|Brüssel|Straßburg|Luxemburg
In welcher Stadt sitzt die Europäische Zentralbank?|Frankfurt am Main|Brüssel|Luxemburg
In welchem Bundesland liegt die Insel Rügen?|Mecklenburg-Vorpommern|Schleswig-Holstein|Niedersachsen
Welche deutsche Stadt ist nach Berlin die größte?|Hamburg|München|Köln
Zu welchem Land gehören die Galápagos-Inseln?|Ecuador|Peru|Chile
Zu welchem Land gehört Grönland?|Dänemark|Norwegen|Kanada
Welcher Fluss fließt durch Paris?|Seine|Loire|Rhône
Welcher Fluss fließt durch Prag?|Moldau|Elbe|Donau
Welcher Fluss fließt durch München?|Isar|Inn|Lech
Welches Land in Afrika hat die meisten Einwohner?|Nigeria|Ägypten|Äthiopien
Welche Wüste liegt in der Mongolei und in China?|Gobi|Kalahari|Atacama
In welchem Land steht die Tempelanlage Angkor Wat?|Kambodscha|Thailand|Vietnam
In welchem Land liegt die Felsenstadt Petra?|Jordanien|Ägypten|Syrien
In welchem Land liegt Machu Picchu?|Peru|Bolivien|Mexiko
Welche Stadt nennt man die „Ewige Stadt“?|Rom|Athen|Jerusalem
Welcher Kanal verbindet das Mittelmeer mit dem Roten Meer?|Suezkanal|Panamakanal|Nord-Ostsee-Kanal
Welcher Kanal verbindet Atlantik und Pazifik?|Panamakanal|Suezkanal|Kanal von Korinth
Aus wie vielen Bundesstaaten bestehen die USA?|50|48|52
In welchem Land heißen die Gliedstaaten Kantone?|Schweiz|Österreich|Belgien
In welchem Gewässer treibt man wegen des Salzes fast von allein?|Totes Meer|Rotes Meer|Kaspisches Meer
Welcher Fluss ist der längste Europas?|Wolga|Donau|Rhein
Welcher Staat ist der kleinste der Welt?|Vatikanstadt|Monaco|Nauru
An welchem Meer liegt Kiel?|Ostsee|Nordsee|Mittelmeer`],
['his','Geschichte',`
Welche Länder bildeten im Zweiten Weltkrieg die Achsenmächte?|Deutschland, Italien, Japan|Deutschland, Österreich, Ungarn|Deutschland, Italien, Spanien
Welches Ereignis löste 1914 den Ersten Weltkrieg aus?|Das Attentat von Sarajevo|Der Untergang der Titanic|Der Sturm auf die Bastille
In welchem Jahr begann der Zweite Weltkrieg?|1939|1933|1941
In welchem Jahr begann der Erste Weltkrieg?|1914|1918|1912
Wer war Reichskanzler bei der Gründung des Kaiserreichs 1871?|Otto von Bismarck|Friedrich Ebert|Wilhelm II.
An welchem Tag feiert Deutschland die Deutsche Einheit?|3. Oktober|9. November|17. Juni
Wie nennt man die erste parlamentarische Demokratie in Deutschland?|Weimarer Republik|Norddeutscher Bund|Rheinbund
Wer war der erste Bundespräsident der Bundesrepublik?|Theodor Heuss|Heinrich Lübke|Richard von Weizsäcker
Wer war der erste Bundeskanzler der Bundesrepublik?|Konrad Adenauer|Ludwig Erhard|Willy Brandt
Welcher Bundeskanzler kniete 1970 in Warschau nieder?|Willy Brandt|Helmut Schmidt|Konrad Adenauer
Was war der Marshallplan?|US-Hilfe für den Wiederaufbau Europas|Ein Militärbündnis gegen die Sowjetunion|Der Plan zur Teilung Berlins
Welches Militärbündnis wurde 1949 gegründet?|NATO|Warschauer Pakt|Europäische Union
Welche Organisation wurde 1945 gegründet, um den Frieden zu sichern?|Vereinte Nationen|Völkerbund|NATO
Welcher Pharao wurde durch sein fast unberührtes Grab berühmt?|Tutanchamun|Ramses II.|Cheops
Wer wurde 44 v. Chr. an den Iden des März ermordet?|Julius Caesar|Augustus|Nero
Welche Stadt wurde 79 n. Chr. vom Vesuv verschüttet?|Pompeji|Karthago|Syrakus
Wessen Grab bewacht die Terrakotta-Armee?|Das des ersten Kaisers von China|Das von Dschingis Khan|Das von Kublai Khan
Welche Dynastie regierte als letzte über China?|Qing|Ming|Han
Wer gründete das Mongolische Reich?|Dschingis Khan|Attila|Kublai Khan
Welcher Krieg endete 1975 mit dem Fall von Saigon?|Vietnamkrieg|Koreakrieg|Golfkrieg
Welche Krise brachte die Welt 1962 an den Rand eines Atomkriegs?|Kubakrise|Berlin-Blockade|Suezkrise
Welcher US-Präsident wurde 1963 in Dallas erschossen?|John F. Kennedy|Abraham Lincoln|Richard Nixon
Wer sagte 1963 in Berlin „Ich bin ein Berliner“?|John F. Kennedy|Ronald Reagan|Richard Nixon
Wer hielt 1963 die Rede „I have a dream“?|Martin Luther King|Malcolm X|Barack Obama
Wer saß 27 Jahre in Haft und wurde dann Präsident Südafrikas?|Nelson Mandela|Desmond Tutu|Jacob Zuma
Wer führte Indien gewaltfrei in die Unabhängigkeit?|Mahatma Gandhi|Jawaharlal Nehru|Indira Gandhi
Wer krönte sich 1804 selbst zum Kaiser der Franzosen?|Napoleon Bonaparte|Ludwig XIV.|Karl der Große
Wo verlor Napoleon 1815 seine letzte Schlacht?|Waterloo|Leipzig|Austerlitz
Welcher französische König wurde „Sonnenkönig“ genannt?|Ludwig XIV.|Ludwig XVI.|Heinrich IV.
Wer wurde im Jahr 800 in Rom zum Kaiser gekrönt?|Karl der Große|Otto der Große|Friedrich Barbarossa
Wer erfand in Europa den Buchdruck mit beweglichen Lettern?|Johannes Gutenberg|Martin Luther|Albrecht Dürer
Wer veröffentlichte 1517 die 95 Thesen?|Martin Luther|Johannes Calvin|Ulrich Zwingli
Welche Seuche tötete im 14. Jahrhundert etwa ein Drittel der Europäer?|Pest|Pocken|Cholera
Wer fand als Erster den Seeweg nach Indien rund um Afrika?|Vasco da Gama|Christoph Kolumbus|Ferdinand Magellan
Wessen Expedition umsegelte als erste die ganze Welt?|Ferdinand Magellan|James Cook|Francis Drake
Wie nannte man die britischen Frauenrechtlerinnen um 1900?|Suffragetten|Amazonen|Emanzen
In welchem Jahr wurde in Deutschland das Frauenwahlrecht eingeführt?|1918|1949|1871
In welchem Jahr wurde die Bastille gestürmt?|1789|1776|1815
Welches Volk baute die Stadt Chichén Itzá?|Maya|Azteken|Inka
Welches Volk baute Machu Picchu?|Inka|Maya|Azteken
Welches Schiff sank 1912 nach einem Zusammenstoß mit einem Eisberg?|Titanic|Lusitania|Bismarck
Wer flog 1961 als erster Mensch ins All?|Juri Gagarin|Neil Armstrong|John Glenn
Wo fanden 1896 die ersten Olympischen Spiele der Neuzeit statt?|Athen|Paris|London
In welchem Jahr kam der Euro als Bargeld?|2002|1999|2001
Welche Königin regierte das Vereinigte Königreich über 70 Jahre?|Elisabeth II.|Victoria|Anne
Bis zu welchem Jahr war Bonn Sitz von Bundestag und Regierung?|1999|1990|1994`],
['nat','Natur & Tiere',`
Welches Tier ist der größte Fisch der Welt?|Walhai|Weißer Hai|Blauwal
Welcher Vogel ist der größte der Welt?|Strauß|Emu|Albatros
Welches Tier legt die größten Eier?|Strauß|Emu|Krokodil
Welches Säugetier legt Eier?|Schnabeltier|Fledermaus|Igel
Wie viele Herzen hat ein Oktopus?|3|1|2
Welcher Vogel kann rückwärts fliegen?|Kolibri|Schwalbe|Specht
Wovon ernähren sich Koalas fast ausschließlich?|Eukalyptusblättern|Bambus|Gräsern
Zu welcher Tiergruppe gehört der Frosch?|Amphibien|Reptilien|Fische
Welches ist das größte Tier der Welt?|Blauwal|Pottwal|Afrikanischer Elefant
Welches ist das schnellste Landtier?|Gepard|Gazelle|Löwe
Wie nennt man die Verwandlung der Raupe zum Schmetterling?|Metamorphose|Mitose|Mutation
Wie nennt man Tiere, die nur Pflanzen fressen?|Herbivoren|Karnivoren|Omnivoren
Wo leben Pinguine fast ausschließlich?|Auf der Südhalbkugel|In der Arktis|In Nordeuropa
Wie viele Magenabschnitte hat eine Kuh?|4|2|3
Womit atmet ein Wal?|Mit Lungen|Mit Kiemen|Über die Haut
Welcher Nadelbaum verliert im Winter seine Nadeln?|Lärche|Fichte|Tanne
Wie orientieren sich Fledermäuse im Dunkeln?|Mit Ultraschall-Echos|Mit dem Erdmagnetfeld|Mit dem Geruchssinn
Wie lange ist eine Elefantenkuh ungefähr trächtig?|22 Monate|9 Monate|14 Monate
Welches dieser Tiere ist ein Beuteltier?|Känguru|Faultier|Gürteltier
Welches dieser Tiere ist kein Insekt?|Spinne|Ameise|Käfer
Wie viele Beine hat ein Insekt?|6|8|4
Wie heißt der größte Regenwald der Erde?|Amazonas-Regenwald|Kongo-Regenwald|Regenwald auf Borneo
Welche Baumart kann über 100 Meter hoch werden?|Küstenmammutbaum|Affenbrotbaum|Eiche
Welches Tier baut Dämme in Flüssen?|Biber|Fischotter|Bisamratte
Wie nennt man ein männliches Reh?|Rehbock|Hirsch|Keiler
Was hat eine Qualle nicht?|Ein Gehirn|Nesselzellen|Tentakel
Welche dieser Pflanzen ist ein Gras?|Bambus|Farn|Efeu
Welche dieser Früchte ist botanisch eine Beere?|Banane|Erdbeere|Himbeere
Warum werden Blätter im Herbst bunt?|Das grüne Chlorophyll wird abgebaut|Sie bekommen zu wenig Wasser|Die Kälte färbt sie
Was ist Plankton?|Im Wasser treibende Kleinstlebewesen|Algen am Meeresgrund|Fischlaich
Wie heißt das größte Korallenriff der Erde?|Great Barrier Reef|Belize-Barriereriff|Rotes-Meer-Riff
Welches Tier wechselt zur Tarnung seine Farbe?|Chamäleon|Leguan|Waran
Welches Gas nehmen Pflanzen für die Photosynthese auf?|Kohlendioxid|Sauerstoff|Stickstoff
Welche Blume gilt als Symbol der Niederlande?|Tulpe|Rose|Narzisse
Welches Tier hält Winterschlaf?|Igel|Fuchs|Eichhörnchen
Welche Farbe hat das Blut eines Oktopus?|Blau|Rot|Grün
Welches Tier ist dem Menschen genetisch am nächsten?|Schimpanse|Gorilla|Orang-Utan`],
['sci','Wissenschaft',`
Was ist das chemische Symbol für Gold?|Au|Ag|Go
Welches Element hat das Symbol Fe?|Eisen|Fluor|Francium
Welches Element steht an erster Stelle im Periodensystem?|Wasserstoff|Helium|Sauerstoff
Wie viele Planeten hat unser Sonnensystem?|8|9|7
Welcher Himmelskörper verlor 2006 seinen Status als Planet?|Pluto|Ceres|Eris
Welcher Planet ist der Sonne am nächsten?|Merkur|Venus|Mars
Welcher ist der größte Planet im Sonnensystem?|Jupiter|Saturn|Neptun
Was misst ein Barometer?|Luftdruck|Temperatur|Luftfeuchtigkeit
Was misst die Richterskala?|Stärke von Erdbeben|Windstärke|Lautstärke
Welche Blutgruppe gilt als Universalspender?|0 negativ|AB positiv|A negativ
Was transportiert den Sauerstoff im Blut?|Rote Blutkörperchen|Weiße Blutkörperchen|Blutplättchen
Welches Organ bildet Insulin?|Bauchspeicheldrüse|Leber|Niere
Wo sitzt der kleinste Knochen des Menschen?|Im Ohr|In der Hand|Im Fuß
Wie viele Knochen hat ein erwachsener Mensch?|206|156|306
Wer formulierte das Gesetz der Schwerkraft?|Isaac Newton|Galileo Galilei|Johannes Kepler
Wer begründete die Evolutionstheorie?|Charles Darwin|Gregor Mendel|Alexander von Humboldt
Wer bekam als erste Frau einen Nobelpreis?|Marie Curie|Lise Meitner|Rosalind Franklin
Wer entdeckte das Penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch
Wer entwickelte die Relativitätstheorie?|Albert Einstein|Niels Bohr|Max Planck
Wie schnell ist Licht ungefähr?|300.000 km pro Sekunde|30.000 km pro Sekunde|3 Millionen km pro Sekunde
Wie lange braucht Sonnenlicht ungefähr bis zur Erde?|8 Minuten|8 Sekunden|8 Stunden
Woraus besteht ein Atomkern?|Protonen und Neutronen|Elektronen und Protonen|Nur aus Elektronen
Warum ist der Himmel blau?|Blaues Licht wird stärker gestreut|Das Meer spiegelt sich darin|Die Ozonschicht ist blau
Was verursacht vor allem Ebbe und Flut?|Der Mond|Der Wind|Die Sonnenwärme
Wie heißt die Galaxie, in der wir leben?|Milchstraße|Andromeda|Sombrero
Was gibt ein Lichtjahr an?|Eine Entfernung|Eine Zeitspanne|Eine Helligkeit
Wo liegt ungefähr der absolute Nullpunkt?|-273 °C|-100 °C|-459 °C
Mit welchem Edelgas füllt man schwebende Luftballons meistens?|Helium|Neon|Argon
Welches Vitamin fehlt bei Skorbut?|Vitamin C|Vitamin D|Vitamin B12
Welches Vitamin bildet der Körper mithilfe von Sonnenlicht?|Vitamin D|Vitamin C|Vitamin A
Was misst man in Hertz?|Frequenz|Leistung|Druck
In welcher Einheit misst man elektrischen Widerstand?|Ohm|Volt|Ampere
Wie viele Chromosomen hat ein Mensch normalerweise?|46|23|48
Welches Organ filtert das Blut und bildet Urin?|Niere|Leber|Milz
Was ist der härteste natürliche Stoff?|Diamant|Granit|Quarz
Aus welchem Element besteht ein Diamant?|Kohlenstoff|Silizium|Kalzium
Wie groß ist die Winkelsumme in einem Dreieck?|180 Grad|360 Grad|90 Grad
Welcher Wert entspricht ungefähr der Kreiszahl Pi?|3,14|2,72|1,62
Wie viele Nullen hat eine Milliarde?|9|6|12
Wie lange braucht der Mond ungefähr für eine Runde um die Erde?|Etwa einen Monat|Etwa eine Woche|Etwa ein Jahr
Welches Metall ist bei Raumtemperatur flüssig?|Quecksilber|Blei|Zinn
Welches Gas macht den größten Teil der Luft aus?|Stickstoff|Sauerstoff|Kohlendioxid
Was ist das größte Organ des Menschen?|Die Haut|Die Leber|Die Lunge
Was ist die kleinste Primzahl?|2|1|3`],
['food','Essen & Trinken',`
Aus welcher Pflanze wird Tequila gemacht?|Agave|Kaktusfeige|Zuckerrohr
Woraus besteht Hummus hauptsächlich?|Kichererbsen|Linsen|Weißen Bohnen
Welches Gewürz ist das teuerste der Welt?|Safran|Vanille|Kardamom
Welche Zutat macht Bier bitter?|Hopfen|Malz|Hefe
Was ist die Hauptzutat von Pesto Genovese?|Basilikum|Petersilie|Rucola
Was ist Matcha?|Grüntee als Pulver|Gerösteter Reis|Japanischer Kaffee
Aus welchem Land kommt Kimchi?|Korea|Japan|Thailand
Aus welchem Land kommt die Pho-Suppe?|Vietnam|Thailand|Kambodscha
Woraus wird Tofu gemacht?|Sojabohnen|Reis|Kichererbsen
Aus welchem Land kommt der Camembert?|Frankreich|Schweiz|Belgien
Aus welchem Land kommt der Gouda?|Niederlande|Belgien|Dänemark
Woraus besteht ein klassisches Carpaccio?|Hauchdünnem rohem Rindfleisch|Geräuchertem Lachs|Gegrilltem Gemüse
Aus welchem Land kommt die kalte Suppe Gazpacho?|Spanien|Portugal|Mexiko
Was ist Sake?|Japanischer Reiswein|Pflaumenschnaps|Grüner Tee
Aus welcher Frucht wird Calvados gebrannt?|Äpfeln|Pflaumen|Trauben
Woraus wird Rum hergestellt?|Zuckerrohr|Kartoffeln|Gerste
Welches Gewürz gibt Currypulver die gelbe Farbe?|Kurkuma|Safran|Paprika
Was ist Wasabi?|Eine scharfe Meerrettich-Art|Senf aus Algen|Eine Chilipaste
Aus welcher Stadt stammt die Sachertorte?|Wien|Salzburg|Budapest
Was ist ein Ristretto?|Ein besonders kurzer Espresso|Ein Espresso mit Milch|Ein kalter Kaffee
Bei welcher Frucht sitzen die Samen außen?|Erdbeere|Himbeere|Kiwi
Woraus wird Marzipan gemacht?|Mandeln und Zucker|Haselnüssen und Honig|Kokos und Sahne
Was ist Dim Sum?|Kleine chinesische Häppchen|Japanische Nudelsuppe|Koreanisches Grillfleisch
Woraus wird Tahini gemacht?|Sesam|Kichererbsen|Erdnüssen
Was bedeutet „al dente“?|Bissfest gegart|Weich gekocht|Roh
Aus welchem Getreide wird schottischer Malt Whisky gemacht?|Gerste|Mais|Roggen
Woher stammt die Kartoffel ursprünglich?|Südamerika|Nordamerika|Europa
Aus welchem Land stammt der Kaffee ursprünglich?|Äthiopien|Brasilien|Kolumbien
Was gehört in eine klassische römische Carbonara?|Eigelb und Pecorino|Sahne und Kochschinken|Tomaten und Speck
Wie heißt das japanische Gericht aus Gemüse oder Garnelen im Backteig?|Tempura|Teriyaki|Sashimi
Was ist Sashimi?|Roher Fisch ohne Reis|Eine Reisrolle mit Seetang|Gegrillter Aal
Aus welchem Land kommt das Käsefondue?|Schweiz|Italien|Österreich
Was bewirkt Hefe im Teig?|Sie lässt ihn aufgehen|Sie macht ihn süß|Sie macht ihn knusprig
Wo wurde Bubble Tea erfunden?|Taiwan|Japan|Thailand
Was ist Kombucha?|Fermentierter Tee|Japanisches Bier|Kokoswasser
Aus welchem Land kommt Paella?|Spanien|Portugal|Italien
Welche Nuss steckt in Nutella?|Haselnuss|Walnuss|Mandel
Aus welchem Land kommt Moussaka?|Griechenland|Italien|Spanien`],
['pop','Film & Musik',`
Welches Instrument hat meistens 88 Tasten?|Klavier|Orgel|Akkordeon
Welcher Komponist wurde in Bonn geboren?|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach
Wer komponierte „Die Zauberflöte“?|Mozart|Haydn|Beethoven
Aus welchem Land kommt die Band ABBA?|Schweden|Norwegen|Dänemark
Aus welcher Stadt kommen die Beatles?|Liverpool|London|Manchester
Welcher Film gewann 2020 als erster nicht englischsprachiger den Oscar als bester Film?|Parasite|Roma|Amélie
Welche Band sang „Bohemian Rhapsody“?|Queen|The Rolling Stones|Pink Floyd
In welchem Land entstand K-Pop?|Südkorea|Japan|China
Wer führte Regie bei „Titanic“ von 1997?|James Cameron|Steven Spielberg|Ridley Scott
Welche Pille schluckt Neo in „Matrix“?|Die rote|Die blaue|Die grüne
Wer sang „Purple Rain“?|Prince|Michael Jackson|David Bowie
Welche Band veröffentlichte „The Dark Side of the Moon“?|Pink Floyd|Led Zeppelin|The Who
Wer spielte Jack in „Titanic“?|Leonardo DiCaprio|Brad Pitt|Matt Damon
Welcher Film gewann 2024 den Oscar als bester Film?|Oppenheimer|Barbie|Poor Things
Welche Serie handelt vom Chemielehrer Walter White?|Breaking Bad|Ozark|Dexter
In welcher Kleinstadt spielt „Stranger Things“?|Hawkins|Twin Peaks|Riverdale
In welchem Ort spielt die deutsche Netflix-Serie „Dark“?|Winden|Hawkins|Babylon
Welche koreanische Serie wurde 2021 ein weltweiter Netflix-Hit?|Squid Game|Kingdom|Crash Landing on You
Welche Sängerin ging 2023 mit der „Eras Tour“ auf Welttournee?|Taylor Swift|Beyoncé|Adele
Wer komponierte „Die vier Jahreszeiten“?|Antonio Vivaldi|Johann Sebastian Bach|Joseph Haydn
Welches Stück aus Beethovens 9. Sinfonie ist die Europahymne?|Ode an die Freude|Für Elise|Mondscheinsonate
Welcher berühmte Komponist wurde im Laufe seines Lebens taub?|Beethoven|Mozart|Chopin
Welche Filmreihe beginnt mit „Es war einmal vor langer Zeit in einer weit, weit entfernten Galaxis“?|Star Wars|Star Trek|Dune
Wer führte Regie bei „Jurassic Park“?|Steven Spielberg|James Cameron|George Lucas
Welches Studio machte „Toy Story“?|Pixar|DreamWorks|Studio Ghibli
Welches Studio machte „Chihiros Reise ins Zauberland“?|Studio Ghibli|Pixar|Toei Animation
Wie heißt der wichtigste Musikpreis der USA?|Grammy|Emmy|Tony
Wofür bekommt man einen Emmy?|Fernsehen|Musik|Theater
In welcher Stadt vergibt ein Filmfestival den Goldenen Bären?|Berlin|Cannes|Venedig
Welches Filmfestival vergibt die Goldene Palme?|Cannes|Venedig|Berlin
Welche Musikrichtung entstand in Jamaika?|Reggae|Salsa|Samba
Aus welchem Land stammt der Tango?|Argentinien|Spanien|Brasilien
Welcher Rapper heißt eigentlich Marshall Mathers?|Eminem|50 Cent|Dr. Dre
Welches Musical handelt von einem maskierten Mann in der Pariser Oper?|Das Phantom der Oper|Les Misérables|Cats
Welche Oper schrieb Georges Bizet?|Carmen|Aida|Tosca
Wer wurde „King of Rock ’n’ Roll“ genannt?|Elvis Presley|Chuck Berry|Little Richard
Wie heißt der Zauberer in „Der Herr der Ringe“?|Gandalf|Merlin|Saruman
Welches Instrument spielte Jimi Hendrix?|E-Gitarre|Schlagzeug|Bass
Welcher Musikwettbewerb wird jedes Jahr zwischen Ländern Europas ausgetragen?|Eurovision Song Contest|Grammy Awards|MTV Music Awards`],
['sport','Sport & Spiele',`
In welcher Sportart spielt man um den Stanley Cup?|Eishockey|Baseball|Basketball
Welches große Tennisturnier wird auf Rasen gespielt?|Wimbledon|French Open|US Open
Welche Schachfigur zieht nur diagonal?|Läufer|Turm|Springer
Welche Schachfigur kann über andere hinwegspringen?|Springer|Läufer|Dame
Wie heißt der Schachzug, bei dem König und Turm zugleich ziehen?|Rochade|Gambit|En passant
Wie viele Augen hat ein Spielwürfel zusammen?|21|18|24
Wie lang ist ein Marathon ungefähr?|42 km|21 km|50 km
Wie heißt das Videospiel mit fallenden Blöcken aus der Sowjetunion?|Tetris|Pac-Man|Pong
Wie viele Löcher hat ein normaler Golfplatz?|18|9|12
Was ist beim Golf ein „Birdie“?|Ein Schlag unter Par|Ein Schlag über Par|Ein Loch mit einem Schlag
Wie viele Punkte zählt ein Touchdown?|6|3|7
Welches Land ist Rekord-Weltmeister im Fußball?|Brasilien|Deutschland|Italien
In welchem Land fand die Fußball-WM 2022 statt?|Katar|Russland|Saudi-Arabien
Welches Land gewann die Fußball-WM 2022?|Argentinien|Frankreich|Kroatien
Wo fanden die Olympischen Sommerspiele 2024 statt?|Paris|Tokio|Los Angeles
Wo finden die Olympischen Sommerspiele 2028 statt?|Los Angeles|Brisbane|Rom
Wie viele Grand-Slam-Turniere gibt es im Tennis pro Jahr?|4|3|5
Wie heißt im Tennis der Spielstand 40:40?|Einstand|Vorteil|Satzball
Welche Höchstpunktzahl gibt es beim Bowling?|300|200|250
Welche Farbe hat das Trikot des Führenden der Tour de France?|Gelb|Grün|Rot
Wie viele Spieler einer Basketballmannschaft stehen auf dem Feld?|5|6|7
Welcher Schwimmer gewann die meisten olympischen Goldmedaillen?|Michael Phelps|Mark Spitz|Ian Thorpe
Wer hält den Weltrekord über 100 Meter?|Usain Bolt|Carl Lewis|Tyson Gay
Wie lang ist eine Runde auf der Laufbahn im Stadion?|400 m|200 m|500 m
Aus welchem Land stammt das Brettspiel Go?|China|Japan|Korea
Aus welchem Land stammt Mahjong?|China|Japan|Vietnam
Welche Firma erfand Super Mario?|Nintendo|Sega|Sony
In welchem Spiel besiegte der Computer Deep Blue 1997 Garri Kasparow?|Schach|Go|Dame
Wie viele Runden hat ein WM-Boxkampf höchstens?|12|10|15
Welche Sportart verbindet Skilanglauf und Schießen?|Biathlon|Triathlon|Moderner Fünfkampf
Welche Disziplinen hat ein Triathlon?|Schwimmen, Radfahren, Laufen|Laufen, Schießen, Reiten|Rudern, Radfahren, Laufen
In welcher Stadt steht das Wembley-Stadion?|London|Manchester|Liverpool
Welcher Verein spielt im Camp Nou?|FC Barcelona|Real Madrid|Atlético Madrid
Was ist ein Hattrick im Fußball?|Drei Tore eines Spielers in einem Spiel|Drei Siege hintereinander|Ein Tor per Fallrückzieher
In welchem Land wurden die modernen Fußballregeln festgelegt?|England|Italien|Brasilien
Wie viele Pins stehen beim Bowling?|10|9|12
Wie viele Karten hat ein Pokerblatt ohne Joker?|52|48|54`],
['tech','Technik & Internet',`
In welchem Jahr wurde das erste iPhone vorgestellt?|2007|2005|2009
Welche Programmiersprache ist nach einer Comedy-Gruppe benannt?|Python|Ruby|Java
Wie viele Bits hat ein Byte?|8|4|16
Wer gründete Microsoft zusammen mit Paul Allen?|Bill Gates|Steve Jobs|Larry Page
In welchem Jahr wurde Google gegründet?|1998|1996|2001
Wofür steht „PDF“?|Portable Document Format|Personal Data File|Print Document Form
Wofür steht „USB“?|Universal Serial Bus|United System Board|Universal Signal Box
Aus welchem Land kommt die Firma hinter TikTok?|China|USA|Südkorea
Wofür steht „GPS“?|Global Positioning System|General Position Service|Global Phone Signal
Wer erfand das World Wide Web?|Tim Berners-Lee|Steve Wozniak|Bill Gates
Welches Gerät ließ sich Alexander Graham Bell 1876 patentieren?|Telefon|Glühbirne|Radio
Was speichert ein Browser-Cookie?|Kleine Daten von Websites|Fotos vom Handy|Das WLAN-Passwort
Welche Firma entwickelte ChatGPT?|OpenAI|Google|Meta
Welche Firma stellt die GeForce-Grafikkarten her?|Nvidia|AMD|Intel
Wofür steht „HTML“?|Hypertext Markup Language|Hyperlink Text Mode Language|Home Tool Markup Language
Wofür steht „CPU“?|Central Processing Unit|Computer Power Unit|Central Program Utility
Wie viele Gigabyte hat ein Terabyte ungefähr?|1000|100|10.000
Welchem Konzern gehört YouTube?|Google|Meta|Amazon
Wer gründete Amazon?|Jeff Bezos|Elon Musk|Larry Ellison
Was zeichnet Open-Source-Software aus?|Der Quellcode ist offen|Sie läuft nur online|Sie ist werbefinanziert
In welchem US-Bundesstaat liegt das Silicon Valley?|Kalifornien|Washington|Texas
Wofür steht „QR“ beim QR-Code?|Quick Response|Quality Rate|Quick Read
Welcher chinesische Konzern baut Smartphones und Mobilfunknetze und steht unter US-Sanktionen?|Huawei|Xiaomi|Lenovo
Was ist ein „Bug“ in einer Software?|Ein Fehler|Ein Virus|Ein Update
Wofür steht „VPN“?|Virtual Private Network|Very Personal Node|Video Protocol Network
Unter welchem Pseudonym wurde Bitcoin erfunden?|Satoshi Nakamoto|Hal Finney|Anonymous
Aus welcher Sprache stammt das Wort „Roboter“?|Tschechisch|Englisch|Japanisch
Welche Programmiersprache läuft in jedem Webbrowser?|JavaScript|Java|C++
Was ist „Phishing“?|Betrug, um Passwörter zu stehlen|Ein Angriff auf Server|Massenhafte Werbe-Mails
Wofür steht das „G“ in 5G?|Generation|Gigahertz|Global
Wofür steht „LED“?|Light Emitting Diode|Low Energy Device|Light Electric Display
Welche Firma verkauft den E-Reader Kindle?|Amazon|Apple|Sony
In welchem Jahr gründete Mark Zuckerberg Facebook?|2004|2000|2008
Welchem Konzern gehört Instagram?|Meta|Google|Snap
Welche Firma entwickelt das Betriebssystem Android?|Google|Samsung|Microsoft`],
['art','Kunst & Bücher',`
Wer malte die Mona Lisa?|Leonardo da Vinci|Michelangelo|Raffael
Wer malte „Die Sternennacht“?|Vincent van Gogh|Claude Monet|Paul Cézanne
Wer schrieb „Romeo und Julia“?|William Shakespeare|Christopher Marlowe|Charles Dickens
Wer schrieb „Faust“?|Johann Wolfgang von Goethe|Friedrich Schiller|Gotthold Ephraim Lessing
Wer malte die Decke der Sixtinischen Kapelle?|Michelangelo|Raffael|Botticelli
In welchem Museum hängt die Mona Lisa?|Louvre|Prado|Uffizien
Wer schrieb „Der kleine Prinz“?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo
Wer erfand den Detektiv Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe
In welcher Stadt wurde 1919 das Bauhaus gegründet?|Weimar|Dessau|Berlin
Wer malte „Der Schrei“?|Edvard Munch|Gustav Klimt|Egon Schiele
Welcher Künstler malte berühmte Suppendosen?|Andy Warhol|Roy Lichtenstein|Keith Haring
Wer schrieb „Die Verwandlung“?|Franz Kafka|Thomas Mann|Hermann Hesse
Wer schrieb „Pippi Langstrumpf“?|Astrid Lindgren|Erich Kästner|Selma Lagerlöf
Wer schrieb „Die unendliche Geschichte“?|Michael Ende|Cornelia Funke|Otfried Preußler
Wie heißt Klimts berühmtes Bild mit viel Blattgold?|Der Kuss|Die Umarmung|Der Traum
Wer schrieb „Die Leiden des jungen Werthers“?|Goethe|Schiller|Heine
Wer malte „Das Mädchen mit dem Perlenohrring“?|Jan Vermeer|Rembrandt|Rubens
Wie heißt Picassos Kunstrichtung mit eckig zerlegten Formen?|Kubismus|Impressionismus|Expressionismus
Wer schrieb „1984“?|George Orwell|Aldous Huxley|Ray Bradbury
Wer schrieb „Die Blechtrommel“?|Günter Grass|Heinrich Böll|Siegfried Lenz
Wer schrieb „Der Steppenwolf“?|Hermann Hesse|Thomas Mann|Stefan Zweig
Wer schrieb „Buddenbrooks“?|Thomas Mann|Theodor Fontane|Heinrich Mann
Wer schrieb „Krieg und Frieden“?|Leo Tolstoi|Fjodor Dostojewski|Anton Tschechow
Wer schrieb „Don Quijote“?|Miguel de Cervantes|Lope de Vega|Gabriel García Márquez
Wer schrieb „Hundert Jahre Einsamkeit“?|Gabriel García Márquez|Isabel Allende|Jorge Luis Borges
Welcher Maler ist für seine Seerosen-Bilder bekannt?|Claude Monet|Édouard Manet|Paul Gauguin
Welcher Street-Art-Künstler hält seine Identität geheim?|Banksy|Keith Haring|Shepard Fairey
Wer schuf die Skulptur „Der Denker“?|Auguste Rodin|Michelangelo|Constantin Brâncuși
Welcher Architekt entwarf die Sagrada Família in Barcelona?|Antoni Gaudí|Le Corbusier|Frank Gehry
In welcher Stadt steht das Guggenheim-Museum von Frank Gehry?|Bilbao|Madrid|Barcelona
Wer malte „Guernica“?|Pablo Picasso|Salvador Dalí|Joan Miró
Welcher Surrealist malte zerfließende Uhren?|Salvador Dalí|René Magritte|Max Ernst
Wie heißt das Epos über die Irrfahrt des Odysseus?|Odyssee|Ilias|Aeneis
Wer schrieb „Die Räuber“?|Friedrich Schiller|Goethe|Lessing
Wer sammelte die bekanntesten deutschen Volksmärchen?|Die Brüder Grimm|Hans Christian Andersen|Wilhelm Hauff
Wer schrieb „Die kleine Meerjungfrau“?|Hans Christian Andersen|Die Brüder Grimm|Charles Perrault
Welcher Roman beginnt mit „Nennt mich Ismael“?|Moby Dick|Die Schatzinsel|Robinson Crusoe
Wer schrieb „Stolz und Vorurteil“?|Jane Austen|Charlotte Brontë|Virginia Woolf
Wie heißt der Kunststil um 1900 mit geschwungenen Ornamenten?|Jugendstil|Barock|Bauhaus`],
];


/* ---- each topic: a soft colour and a small hand-made pixel icon ---- */
const QI={
 geo:['..#####..','.##.#.##.','##..#..##','#########','##..#..##','#########','##..#..##','.##.#.##.','..#####..'],
 his:['#########','.#.....#.','.##...##.','..##.##..','...#a#...','..#.a.#..','.#.aaa.#.','.#aaaaa#.','#########'],
 nat:['......###','....#####','..######.','.#####.#.','.####.##.','.###.###.','.##.###..','.#.###...','#........'],
 sci:['...###...','....#....','....#....','...#.#...','..#...#..','.#aaaaa#.','#aaaaaaa#','#aaaaaaa#','.#######.'],
 food:['......#.#','.....#.#.','....#.#..','#########','#########','.#######.','..#####..','...###...'],
 pop:['...######','...######','...#....#','...#....#','...#....#','.###..###','####.####','.##...##.'],
 sport:['..#####..','.##.#.##.','#..###..#','#.#####.#','#########','#.#####.#','#..###..#','.##.#.##.','..#####..'],
 tech:['#########','#.......#','#.aa....#','#.......#','#.......#','#########','...###...','.#######.'],
 art:['..#####..','.#######.','##r##b###','#########','###..####','##a###...','.#####...','..##.....'],
};
const QCOL={geo:['#cfe3f7','#2f6fb0'],his:['#f7e0b8','#a0681e'],nat:['#d6efc6','#3f8a3a'],sci:['#e3dcf7','#6a4fc0'],food:['#f9d4cc','#c0503a'],pop:['#f8d3e3','#b03a72'],sport:['#cdeee6','#1f8a72'],tech:['#dde3ea','#4a5a6e'],art:['#fbedb4','#a88a10']};
const qIconC={};
function qIcon(k){if(qIconC[k])return qIconC[k];const rows=QI[k],c=document.createElement('canvas');c.width=10;c.height=10;const X=c.getContext('2d'),m=QCOL[k][1];
  rows.forEach((r,y)=>[...r].forEach((ch,x)=>{if(ch==='.')return;X.fillStyle=ch==='#'?m:ch==='r'?'#e8506c':ch==='b'?'#4f7fe0':'#f2c94c';X.fillRect(x,y,1,1);}));
  return qIconC[k]=c.toDataURL();}
const QB={};Q_CATS.forEach(([k,,s])=>{if(s)QB[k]=s.trim().split('\n').map(l=>l.trim().split('|')).filter(x=>x.length===4&&x.every(Boolean));});
const QCAT_NAME=Object.fromEntries(Q_CATS.map(c=>[c[0],c[1]]));
const Q_N=8, Q_T=12000, Q_R=2800, Q_LEAD=3200, Q_GEN=30000;

const quizM=document.getElementById('quizM'), qJoin=document.getElementById('qJoin');
let qMine=null,      // the round I started: what I publish as presence "qs"
    qOpen=false,     // my quiz window is open: I am playing
    qMy={id:'',a:{}},// my answers in the round I play
    qCur=null,       // the round I play, kept when its starter goes away
    qErr='', qOff={}, qBook={}, qSoundK='', qBeepK='';
function qHash(t){let h=5381;t=String(t);for(let i=0;i<t.length;i++)h=((h<<5)+h+t.charCodeAt(i))|0;return (h>>>0).toString(36).slice(-6);}
const qSeen=(()=>{try{const a=JSON.parse(localStorage.getItem('garden-quiz-seen')||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string'&&x.length<=6).slice(-1000):[];}catch(e){return [];}})();
const qAsked=(()=>{try{const a=JSON.parse(localStorage.getItem('garden-quiz-asked')||'[]');return Array.isArray(a)?a.filter(x=>typeof x==='string').slice(-150):[];}catch(e){return [];}})();
function qMarkSeen(q){const h=qHash(q);if(qSeen.includes(h))return;qSeen.push(h);if(qSeen.length>1000)qSeen.splice(0,qSeen.length-1000);try{localStorage.setItem('garden-quiz-seen',JSON.stringify(qSeen));}catch(e){}}

/* ---- what travels ---- */
function qClean(g){
  if(!g||typeof g!=='object'||typeof g.id!=='string'||!/^q[0-9a-z]{4,16}$/.test(g.id))return null;
  const qs=(Array.isArray(g.qs)?g.qs:[]).slice(0,10).map(x=>Array.isArray(x)&&Array.isArray(x[1])&&x[1].length===3&&Number.isInteger(x[2])&&x[2]>=0&&x[2]<3?[str(x[0],200),x[1].map(o=>str(o,60)),x[2]]:null).filter(Boolean);
  const cut=(Array.isArray(g.cut)?g.cut:[]).slice(0,10).map(v=>Number.isFinite(v)?v:0);
  const ph=g.ph==='gen'?'gen':'play';
  if(ph==='play'&&!qs.length)return null;
  return {id:g.id,ph,top:str(g.top,40),ck:QB[g.ck]?g.ck:'',by:str(g.by,14)||'Friend',t0:num(g.t0,0),qs,cut,at:num(g.at,0)};
}
function qPub(){if(room)room.presence({qs:qMine?{id:qMine.id,ph:qMine.ph,top:qMine.top,ck:qMine.ck,by:qMine.by,t0:qMine.t0,qs:qMine.qs,cut:qMine.cut,at:qMine.at}:null}).catch(()=>{});}
function qPubMe(){if(room)room.presence({qz:qOpen?{id:qMy.id,a:qMy.a,h:qSeen.slice(-100)}:null}).catch(()=>{});}
function qAns(a){const o={};if(a&&typeof a==='object')for(const k in a){const i=+k,x=a[k];if(Number.isInteger(i)&&i>=0&&i<10&&Array.isArray(x)&&Number.isInteger(x[0])&&x[0]>=0&&x[0]<3)o[i]=[x[0],clamp(num(x[1],Q_T),0,Q_T)];}return o;}
// how far a friend's clock is from mine: the smallest gap between their send time and my receive time
function qOffOf(p){const t=num(p.presence&&p.presence._t,0);if(t){const o=Date.now()-t;if(!(p.peer in qOff)||o<qOff[p.peer])qOff[p.peer]=o;}return qOff[p.peer]||0;}
function qFriends(){return room?roomPeers().filter(p=>!p.isMe&&p.kind==='viewer'&&p.presence):[];}

/* ---- the timeline everyone runs ---- */
function qTimes(g){const S=[],R=[];let t=g.t0;for(let i=0;i<g.qs.length;i++){S.push(t);let r=t+Q_T;if(g.cut[i]&&g.cut[i]<r)r=Math.max(t+1200,g.cut[i]);R.push(r);t=r+Q_R;}return {S,R,end:t};}
function qPhase(g,now){
  if(!g)return {ph:'none'};if(g.ph==='gen')return {ph:'gen'};
  const T=qTimes(g);if(now<T.S[0])return {ph:'count',left:T.S[0]-now,T};
  for(let i=0;i<g.qs.length;i++){if(now<T.R[i])return {ph:'q',i,left:T.R[i]-now,T};if(now<T.R[i]+Q_R&&now<(i+1<g.qs.length?T.S[i+1]:T.end))return {ph:'rev',i,T};}
  return {ph:'end',T};
}
function qRounds(){
  const out=[];if(qMine)out.push(Object.assign({},qMine,{peer:myPeer(),mine:true,raw:qMine.at}));
  qFriends().forEach(p=>{const g=qClean(p.presence.qs);if(!g)return;const o=qOffOf(p);
    out.push(Object.assign(g,{t0:g.t0?g.t0+o:0,cut:g.cut.map(v=>v?v+o:0),raw:g.at,at:g.at+o,peer:p.peer}));});
  if(qCur&&!out.some(g=>g.id===qCur.id))out.push(qCur);
  return out;
}
// which of two rounds wins is decided on the starters' own times, so every device picks the same one
function qFirst(a,b){return a.raw-b.raw||String(a.peer).localeCompare(String(b.peer));}
function qOpenRounds(now){return qRounds().filter(g=>g.ph==='gen'?now-g.at<Q_GEN+4000:qPhase(g,now).ph!=='end');}
// the round on screen: the oldest one still going (two starts at once: the first wins), else the one I just played
function qRound(){
  const now=Date.now(),open=qOpenRounds(now);
  if(open.length){open.sort(qFirst);return open[0];}
  return qCur&&now-qTimes(qCur).end<600000?qCur:null;
}
function quizState(){const g=qRound();return g&&qPhase(g,Date.now()).ph!=='end'?{ph:'q',by:g.by,mine:!!g.mine}:null;}
function qPlayers(g){
  const L=[],inG=g&&g.ph!=='gen';
  if(qOpen)L.push({peer:myPeer(),n:me().name||'Ich',l:me().look,a:inG&&qMy.id===g.id?qMy.a:{},me:true});
  qFriends().forEach(p=>{const z=p.presence.qz;if(!z||typeof z!=='object')return;if(inG&&z.id!==g.id)return;
    L.push({peer:p.peer,n:str(p.presence.n,14)||'Friend',l:cleanLook(p.presence.l),a:inG?qAns(z.a):{}});});
  // friends who left during the round still count in its results
  const B=inG&&qBook[g.id];if(B)for(const k in B)if(!L.some(p=>p.peer===k))L.push(Object.assign({peer:k,gone:true},B[k]));
  return L.slice(0,8);
}
function qScore(g,a,upto){let s=0;for(let i=0;i<=upto&&i<g.qs.length;i++){const x=a&&a[i];if(x&&x[0]===g.qs[i][2])s+=100+Math.round(50*clamp(1-x[1]/Q_T,0,1));}return s;}
function qUpto(g,P){return P.ph==='end'?g.qs.length-1:P.ph==='rev'?P.i:P.ph==='q'?P.i-1:-1;}

/* ---- starting a round ---- */
function qPick(cat){
  const pool=cat==='mix'?Object.values(QB).flat():(QB[cat]||[]);
  const seen=[new Set(qSeen)];qFriends().forEach(p=>{const z=p.presence.qz;if(z&&Array.isArray(z.h))seen.push(new Set(z.h.filter(x=>typeof x==='string').slice(-150)));});
  const sc=shuffled(pool).map(x=>({x,n:seen.reduce((k,S)=>k+(S.has(qHash(x[0]))?1:0),0)}));sc.sort((a,b)=>a.n-b.n);
  return sc.slice(0,Q_N).map(({x:[q,r,w1,w2]})=>{const o=shuffled([r,w1,w2]);return [q,o,o.indexOf(r)];});
}
// loading bar while the questions are written: there is no real progress from the server, so it follows how long it usually takes
let qGenAvg=(()=>{try{const v=+localStorage.getItem('garden-quiz-gen');return v>1500&&v<30000?v:6000;}catch(e){return 6000;}})();
function qGenLearn(ms){if(!(ms>500&&ms<40000))return;qGenAvg=Math.round(qGenAvg*.6+ms*.4);try{localStorage.setItem('garden-quiz-gen',String(qGenAvg));}catch(e){}}
function qGenPaint(){const b=document.getElementById('qGenBar');if(!b)return;const g=qRound();if(!g||g.ph!=='gen')return;
  const el_=Date.now()-g.at,k=1-Math.exp(-1.7*el_/qGenAvg),p=Math.min(.96,k);b.style.width=(p*100).toFixed(1)+'%';
  const left=Math.max(0,Math.ceil((qGenAvg-el_)/1000)),t=document.getElementById('qGenT');if(t)t.textContent=left>0?'noch etwa '+left+' Sek.':'gleich fertig …';}
setInterval(qGenPaint,120);
function qNew(ph,top,qs,ck){const now=Date.now();qMine={id:'q'+now.toString(36)+Math.random().toString(36).slice(2,5),ph,top,ck:ck||'',by:(me().name||'Friend').slice(0,14),t0:ph==='play'?now+Q_LEAD:0,qs:qs||[],cut:[],at:now};qErr='';qPub();qTick();}
function qCanStart(){return qOpen&&!qOpenRounds(Date.now()).length;}
function qStartCat(cat){if(!qCanStart())return;Sfx.click();qNew('play',QCAT_NAME[cat]||'Gemischt',qPick(cat),cat);}
async function qStartTopic(t){
  t=String(t||'').trim().slice(0,60);if(!t)return;
  if(!qCanStart()){qErr='Gerade läuft noch eine Runde. Warte, bis sie fertig ist.';qRender(true);return;}
  const make=window.__quiz&&window.__quiz.make;if(!make){qErr='Eigene Themen gehen hier gerade nicht. Nimm eine Kategorie.';qRender(true);return;}
  Sfx.click();qNew('gen',t);const id=qMine.id;
  const r=await Promise.race([make({topic:t,level:'mittel',n:Q_N,avoid:qAsked.slice(-15)}),new Promise(f=>setTimeout(()=>f({error:'slow'}),Q_GEN))]);
  if(!qMine||qMine.id!==id)return;
  const ok=x=>x&&typeof x.q==='string'&&x.q.trim()&&Array.isArray(x.o)&&x.o.length===3&&x.o.every(v=>String(v).trim())&&new Set(x.o.map(v=>String(v).trim().toLowerCase())).size===3&&Number.isInteger(x.a)&&x.a>=0&&x.a<3;
  const all=(r&&Array.isArray(r.qs)?r.qs:[]).filter(ok);const fresh=all.filter(x=>{const h=qHash(x.q.trim());return !qSeen.includes(h)&&!qAsked.some(a=>qHash(a)===h);});const qs=(fresh.length>=4?fresh:all).slice(0,Q_N).map(x=>{const o=x.o.map(v=>String(v).trim().slice(0,60)),idx=shuffled([0,1,2]);return [x.q.trim().slice(0,200),idx.map(i=>o[i]),idx.indexOf(x.a)];});
  if(qs.length<4){qMine=null;qPub();const why=r&&r.error;qErr=why==='limit'?'Eigene Themen sind für heute aufgebraucht. Nimm eine Kategorie.':why==='auth'?'Deine Anmeldung ist abgelaufen. Lade die Seite neu, dann klappt es.':why==='net'||why==='slow'?'Keine Verbindung zum Fragen-Server. Nochmal versuchen.':'Zu „'+t+'“ kamen gerade keine Fragen. Nochmal versuchen oder eine Kategorie nehmen.'+(why?' ('+String(why).slice(0,12)+(r.why?': '+String(r.why).slice(0,120):'')+')':'');qRender(true);return;}
  qs.forEach(q=>qAsked.push(q[0]));try{localStorage.setItem('garden-quiz-asked',JSON.stringify(qAsked.slice(-150)));}catch(e){}
  qGenLearn(Date.now()-qMine.at);
  qMine.qs=qs;qMine.ph='play';qMine.t0=Date.now()+Q_LEAD;qPub();qTick();
}
function qAnswer(c){
  const g=qRound(),P=qPhase(g,Date.now());
  if(!qOpen||!g||P.ph!=='q'||qMy.id!==g.id||qMy.a[P.i])return;
  qMy.a[P.i]=[c,Math.round(Date.now()-P.T.S[P.i])];Sfx.click();qPubMe();qTick();
}

/* ---- every 100 ms ---- */
let qRecId='';
function qTick(){
  const now=Date.now();
  if(qMine){
    // two rounds started at the same moment: the earlier one wins, mine steps back
    const open=qOpenRounds(now).sort(qFirst);
    if(open.length&&!open[0].mine){qMine=null;qPub();}
    else if(qMine.ph==='play'){const P=qPhase(qMine,now);
      if(P.ph==='end'){qMine=null;qPub();}
      // everybody answered: show the answer now instead of waiting out the clock
      else if(P.ph==='q'&&!qMine.cut[P.i]){const ps=qPlayers(Object.assign({},qMine,{mine:true})).filter(p=>!p.gone);
        if(ps.length&&ps.every(p=>p.a[P.i])){qMine.cut[P.i]=now+500;qPub();}}
    } else if(qMine.ph==='gen'&&now-qMine.at>Q_GEN+4000){qMine=null;qPub();}
  }
  const g=qRound();
  // a finished round counts for the quiz cabinet's leaderboard
  if(g&&g.ph==='play'&&qMy.id===g.id&&qRecId!==g.id&&qPhase(g,now).ph==='end'){qRecId=g.id;if(typeof arcRecord==='function')arcRecord('quiz',qScore(g,qMy.a,g.qs.length-1));}
  if(qOpen&&g&&g.ph==='play'&&qPhase(g,now).ph!=='end'){if(qMy.id!==g.id){qMy={id:g.id,a:{}};qPubMe();}qCur=g;}
  // keep who played what, for the results after they leave
  if(g&&g.ph==='play')qPlayers(g).forEach(p=>{if(p.gone)return;(qBook[g.id]=qBook[g.id]||{})[p.peer]={n:p.n,l:p.l,a:p.a};});
  if(qOpen){const P=qPhase(g,now);
    if(P.ph==='q'&&qMy.id===g.id)qMarkSeen(g.qs[P.i][0]);
    // 3, 2, 1, go
    if(P.ph==='count'){const n=Math.ceil(P.left/1000);if(n<=3&&qBeepK!==g.id+n){qBeepK=g.id+n;try{Sfx.beep(false);}catch(e){}}}
    else if(P.ph==='q'&&P.i===0&&qBeepK!==g.id+'go'&&P.T.S[0]>now-600){qBeepK=g.id+'go';try{Sfx.beep(true);}catch(e){}}
    const sk=g?g.id+P.ph+(P.i??''):'';
    if(sk!==qSoundK){qSoundK=sk;try{if(P.ph==='rev'&&qMy.id===g.id&&qMy.a[P.i]&&qMy.a[P.i][0]===g.qs[P.i][2])Sfx.yay(.5);else if(P.ph==='end'&&qMy.id===g.id){Sfx.quack(.5);qTalk=performance.now()+500;}}catch(e){}}
    if(P.ph==='end'&&g.ph==='play'&&qConfId!==g.id&&qMy.id===g.id){qConfId=g.id;const up=g.qs.length-1,ps=qPlayers(g),sc=ps.map(p=>qScore(g,p.a,up)),top=Math.max(0,...sc);
      if(top>0&&ps.some((p,i)=>p.me&&sc[i]===top)){qConfetti();coinsForWin(ps.length>1?10:3);}}
    qRender();}
  const show=!qOpen&&scene==='house'&&g&&!g.mine&&g.ph==='play'&&qPhase(g,now).ph!=='end';
  if(qJoin.hidden===!!show)qJoin.hidden=!show;
  if(show){const tx=`Quiz läuft bei ${g.by}: mitmachen`;if(qJoin.textContent!==tx)qJoin.textContent=tx;}
}
setInterval(qTick,100);

function openQuiz(){qOpen=true;qErr='';qOwn=false;quizM.classList.add('show');qPubMe();qTick();qRender(true);}
function closeQuiz(){
  quizM.classList.remove('show');qConf.hidden=true;qOpen=false;qCur=null;qPubMe();
  // a round with friends in it keeps running without me; an empty one or one still being written ends
  if(qMine&&(qMine.ph==='gen'||!qPlayers(Object.assign({},qMine,{mine:true})).some(p=>!p.gone))){qMine=null;qPub();}
}
document.getElementById('qClose').onclick=closeQuiz;
qJoin.onclick=()=>{qJoin.hidden=true;openQuiz();};

/* ---- drawing: calm and plain. Night blue, cream, one yellow; green and red only for right and wrong ---- */
const qStage=pxCanvas(document.getElementById('qStage'),{live:true}),qsx=qStage.getContext('2d');
function qRender(force){
  if(!quizM.classList.contains('show'))return;
  const now=Date.now(),g=qRound(),P=qPhase(g,now),players=qPlayers(g),upto=g&&g.ph==='play'?qUpto(g,P):-1;
  const board=document.getElementById('qBoard'),opts=document.getElementById('qOpts'),lobby=document.getElementById('qLobby'),info=document.getElementById('qInfo'),bar=document.getElementById('qBar');
  const el=(t,c,x)=>{const e=document.createElement(t);if(c)e.className=c;if(x!==undefined)e.textContent=x;return e;};
  const pop=(e,t)=>{if(e.textContent===t)return;e.textContent=t;e.classList.remove('pop');void e.offsetWidth;e.classList.add('pop');qTalk=performance.now()+Math.min(1400,300+t.length*18);};
  const keyed=(e,k,build)=>{if(!force&&e.dataset.k===k)return;e.dataset.k=k;const old=e.querySelector('input'),v=old?old.value:'',f=!!old&&document.activeElement===old;e.innerHTML='';build(v,f);};
  const playing=P.ph==='count'||P.ph==='q'||P.ph==='rev';
  board.className='qboard'+(P.ph==='count'?' big':'')+(board.classList.contains('pop')?' pop':'');
  // progress: one small square per question
  keyed(info,playing&&P.ph!=='count'?'d'+g.qs.length+'|'+P.i+P.ph:playing?'t'+g.top:'',()=>{
    if(!playing)return;if(P.ph==='count'){info.textContent=String(g.top).toUpperCase();return;}
    for(let k=0;k<g.qs.length;k++)info.appendChild(el('i',k<P.i||(k===P.i&&P.ph==='rev')?'done':k===P.i?'now':''));});
  bar.hidden=P.ph!=='q';
  if(P.ph==='q'){bar.style.setProperty('--w',(100*P.left/Q_T).toFixed(1)+'%');bar.classList.toggle('low',P.left<3500);}
  if(P.ph==='count'){pop(board,String(Math.ceil(P.left/1000)));keyed(opts,'',()=>{});keyed(lobby,'c'+g.id,()=>lobby.appendChild(el('div','qnote',g.mine?'Gleich geht’s los':`${g.by} hat „${g.top}“ gestartet`)));}
  else if(P.ph==='q'||P.ph==='rev'){
    const q=g.qs[P.i],joined=qMy.id===g.id,x=joined&&qMy.a[P.i],mine=x?x[0]:-1;
    pop(board,q[0]);
    keyed(opts,[g.id,P.i,P.ph,mine,joined?1:0].join('|'),()=>{
      q[1].forEach((o,i)=>{const b=el('button','qopt',o);b.type='button';
        if(P.ph==='rev'){b.disabled=true;b.classList.add(i===q[2]?'right':i===mine?'bad':'wrong');}
        else{if(i===mine)b.classList.add('mine');if(mine>=0||!joined)b.disabled=true;}
        b.onclick=()=>qAnswer(i);opts.appendChild(b);});});
    // one quiet line: saved, who we wait for, right or wrong
    let fb='',fc='';
    if(P.ph==='q'&&x){const wait=players.filter(p=>!p.gone&&!p.me&&!p.a[P.i]).map(p=>p.n);fb=wait.length?'Warte auf '+wait.slice(0,3).join(', '):'';fc='wait';}
    else if(P.ph==='rev'){if(x&&x[0]===q[2]){fb='Richtig  +'+(100+Math.round(50*clamp(1-x[1]/Q_T,0,1)));fc='ok';}else{fb=x?'Leider falsch':'Zu spät';fc='bad';}}
    keyed(lobby,'fb|'+fc+fb,()=>{if(fb)lobby.appendChild(el('div','qfb '+fc,fb));});
  } else {
    keyed(opts,'',()=>{});
    const ended=P.ph==='end'&&g,gen=P.ph==='gen';let rank=[];
    if(ended)rank=players.map(p=>({p,s:qScore(g,p.a,upto)})).sort((a,b)=>b.s-a.s);
    const tie=rank.length>1&&rank[0].s===rank[1].s;
    pop(board,gen?`„${g.top}“`:ended?(tie?'Unentschieden':rank.length?(rank[0].p.me?'Du gewinnst':`${rank[0].p.n} gewinnt`):'Fertig'):'Was spielen wir?');
    keyed(lobby,['L',gen?g.id:'',ended?g.id+rank.map(r=>r.p.peer+r.s).join():'',qErr,qOwn?1:0].join('|'),(v,f)=>{
      if(gen){lobby.appendChild(el('div','qnote',g.mine?'Die Fragen werden geschrieben …':`${g.by} hat ein Thema ausgesucht …`));
        const bar=el('div','qgen'),fill=el('i');fill.id='qGenBar';bar.appendChild(fill);lobby.appendChild(bar);const tt=el('div','qgent');tt.id='qGenT';lobby.appendChild(tt);qGenPaint();
        if(g.mine){const c=el('button','qlink','Abbrechen');c.type='button';c.onclick=()=>{qMine=null;qPub();qRender(true);};lobby.appendChild(c);}return;}
      if(ended&&rank.length){const R=el('ol','qrank');rank.forEach((r,i)=>{const li=el('li',i===0&&!tie&&r.s>0?'win':'');li.appendChild(el('span','',(r.p.me?'Du':r.p.n)));li.appendChild(el('b','',String(r.s)));R.appendChild(li);});lobby.appendChild(R);}
      const again=ended&&g.ck?g.ck:'mix',go=el('button','qgo',ended?'Nochmal':'Los geht’s');go.type='button';go.onclick=()=>qStartCat(again);lobby.appendChild(go);
      const C=el('div','qchips');
      Q_CATS.forEach(([k,n])=>{if(k==='mix')return;const b=el('button','qt');b.type='button';b.style.setProperty('--bg',QCOL[k][0]);b.style.setProperty('--fg',QCOL[k][1]);const im=el('img');im.src=qIcon(k);im.alt='';b.appendChild(im);b.appendChild(el('span','',n));b.onclick=()=>qStartCat(k);C.appendChild(b);});
      const own=el('button','own',qOwn?'×':'Eigenes Thema …');own.type='button';own.onclick=()=>{qOwn=!qOwn;qRender(true);};C.appendChild(own);
      lobby.appendChild(C);
      if(qOwn){const row=el('div','row'),inp=el('input','inp');inp.maxLength=60;inp.autocomplete='off';inp.placeholder='Thema eintippen';inp.value=v;inp.setAttribute('aria-label','Eigenes Thema');
        const b=el('button','btn dark','Los');b.type='button';b.onclick=()=>qStartTopic(inp.value);inp.addEventListener('keydown',e=>{if(e.key==='Enter')b.click();});
        row.appendChild(inp);row.appendChild(b);lobby.appendChild(row);setTimeout(()=>{if(qOwn&&!f)inp.focus();},0);if(f)inp.focus();}
      if(qErr)lobby.appendChild(el('div','qnote',qErr));
    });
  }
  qStageArgs=[g,P,players,upto];
}
let qOwn=false,qTalk=0,qStageArgs=null,qConfAt=0,qConfId='';
const Q_CONF=['#f2c94c','#e8506c','#4fb3e8','#7cf08a','#ffffff','#c98aff','#ff9a3c'];
const qDuckX=pxCanvas(document.getElementById('qDuck'),{live:true}).getContext('2d'),qBuntX=document.getElementById('qBunt').getContext('2d');
// bunting along the top (also used by Vier gewinnt)
function drawBunting(X){const C=['#e8506c','#f2c94c','#4f9a94','#7aa8e0'];X.fillStyle='#8a7f72';X.fillRect(0,1,180,1);for(let i=0;i<18;i++){X.fillStyle=C[i%4];for(let r=0;r<6;r++)X.fillRect(i*10+2+(r/2|0),2+r,7-r,1);}}
drawBunting(qBuntX);pxCanvas(document.getElementById('qBunt'),{tile:true});
let qDuckK='';
function qDrawDuck(){const now=performance.now(),open=now<qTalk&&Math.floor(now/110)%2===0,bob=now<qTalk?0:Math.floor(now/600)%2,k=(open?1:0)+':'+bob;
  if(k===qDuckK)return;qDuckK=k;qDuckX.clearRect(0,0,24,29);try{qDuckX.drawImage(duckImg['1'][open?1:0],0,bob);}catch(e){}}
(function qFrame(){requestAnimationFrame(qFrame);if(!qStageArgs||!quizM.classList.contains('show'))return;const [g,,players,upto]=qStageArgs;qDrawStage(g,qPhase(g,Date.now()),players,upto);qDrawDuck();qDrawConf();})();
// the players: avatars on one line, a small mark over a head when they answered, the winner hops with a crown
function qDrawStage(g,P,players,upto){
  const W=160,H=42,X=qsx,t=performance.now(),play=g&&g.ph==='play',end=play&&P.ph==='end';
  X.clearRect(0,0,W,H);X.fillStyle='#c98a5a';X.fillRect(0,31,W,11);X.fillStyle='#e0a878';X.fillRect(0,31,W,2);X.fillStyle='#a86c40';for(let x=0;x<W;x+=16)X.fillRect(x,33,1,9);for(let x=8;x<W;x+=16)X.fillRect(x,37,1,5);
  const n=Math.max(1,players.length),sc=players.map(p=>play?qScore(g,p.a,upto):0),top=Math.max(0,...sc),tie=sc.filter(v=>v===top).length>1;
  const inQ=play&&(P.ph==='q'||P.ph==='rev'),revAt=P.ph==='rev'?P.T.R[P.i]:0;
  players.forEach((p,i)=>{
    const cx=Math.round((i+.5)*W/n),win=end&&top>0&&!tie&&sc[i]===top,x=inQ&&p.a[P.i],ok=x&&P.ph==='rev'?x[0]===g.qs[P.i][2]:null;
    const hop=win?Math.round(Math.abs(Math.sin(t/220))*4):ok?Math.round(Math.abs(Math.sin((Date.now()-revAt)/140))*3*Math.max(0,1-(Date.now()-revAt)/1500)):0;
    if(!p.gone)drawAvatar(X,cx,32-hop,p.l,{blink:false,t:0});
    if(win){const y=6-hop;X.fillStyle='#f2c94c';X.fillRect(cx-4,y+2,9,3);X.fillRect(cx-4,y,1,2);X.fillRect(cx,y-1,1,3);X.fillRect(cx+4,y,1,2);
      for(let k=0;k<16;k++){const yy=((t/1000*(12+k%4*4)+k*9)%30),xx=cx-12+((k*19)%25);X.fillStyle=Q_CONF[k%Q_CONF.length];X.fillRect(xx,yy,(k+Math.floor(t/150))%3?2:1,1);}}
    else if(x){X.fillStyle='#2a2430';X.fillRect(cx+4,6,6,6);X.fillStyle=ok===null?'#fff6e0':ok?'#5cb85c':'#e8506c';X.fillRect(cx+5,7,4,4);}
  });
  const names=document.getElementById('qNames');
  const nk=players.map((p,i)=>p.peer+':'+p.n+':'+(p.me?1:0)+':'+(play?sc[i]:'')).join(',');
  if(names.dataset.k!==nk){names.dataset.k=nk;names.innerHTML='';
    players.forEach((p,i)=>{const d=document.createElement('div');d.textContent=p.me?'Du':p.n;if(play){const b=document.createElement('b');b.textContent=sc[i];d.appendChild(b);}names.appendChild(d);});}
}
// whoever wins gets confetti over the whole screen
const qConf=document.getElementById('qConf'),qcx=qConf.getContext('2d');let qBits=[];
function qConfetti(){
  if(matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  const w=qConf.width=Math.ceil(innerWidth/4),h=qConf.height=Math.ceil(innerHeight/4);
  qBits=Array.from({length:140},(_,i)=>({x:Math.random()*w,y:-Math.random()*h*.9,v:.35+Math.random()*.6,s:Math.random()*6.3,c:Q_CONF[i%Q_CONF.length],r:Math.random()<.5}));
  qConfAt=performance.now();qConf.hidden=false;try{Sfx.yay(.8);}catch(e){}
}
function qDrawConf(){
  if(qConf.hidden)return;const t=performance.now()-qConfAt,w=qConf.width,h=qConf.height;
  if(t>5200){qConf.hidden=true;return;}
  qcx.clearRect(0,0,w,h);qcx.globalAlpha=t>4200?1-(t-4200)/1000:1;
  qBits.forEach(b=>{b.y+=b.v;b.x+=Math.sin(t/300+b.s)*.3;qcx.fillStyle=b.c;if((Math.floor(t/120)+b.s*3|0)%3)qcx.fillRect(b.x|0,b.y|0,b.r?2:1,b.r?1:2);else qcx.fillRect(b.x|0,b.y|0,1,1);});
  qcx.globalAlpha=1;
}
