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
['mix','Mixed',''],
['geo','Geography',`
Which country has the largest population in the world?|India|China|USA
Which capital city lies furthest north?|Reykjavík|Oslo|Helsinki
How many countries border Germany?|9|7|11
Which is the largest country in the world by area?|Russia|Canada|China
Which strait separates Europe and Africa?|Strait of Gibraltar|Bosporus|English Channel
Which microstate lies in the middle of Italy?|San Marino|Monaco|Andorra
Which major city lies on two continents?|Istanbul|Cairo|Athens
What is the capital of Turkey?|Ankara|Istanbul|Izmir
What is the capital of Canada?|Ottawa|Toronto|Vancouver
What is the capital of Australia?|Canberra|Sydney|Melbourne
What is the capital of New Zealand?|Wellington|Auckland|Christchurch
What is the capital of Switzerland?|Bern|Zurich|Geneva
What is the capital of Brazil?|Brasília|Rio de Janeiro|São Paulo
What is the capital of Morocco?|Rabat|Casablanca|Marrakesh
What is the capital of Vietnam?|Hanoi|Ho Chi Minh City|Da Nang
What is the largest lake entirely within Germany?|Müritz|Chiemsee|Lake Starnberg
Which mountain range is seen as the border between Europe and Asia?|Urals|Carpathians|Pyrenees
In which country is Mount Kilimanjaro?|Tanzania|Kenya|Uganda
Which ocean lies between Africa and Australia?|Indian Ocean|Pacific|Atlantic
In which city is the European Commission based?|Brussels|Strasbourg|Luxembourg
In which city is the European Central Bank based?|Frankfurt|Brussels|Luxembourg
In which German state is the island of Rügen?|Mecklenburg-Western Pomerania|Schleswig-Holstein|Lower Saxony
After Berlin, which is the largest city in Germany?|Hamburg|Munich|Cologne
Which country do the Galápagos Islands belong to?|Ecuador|Peru|Chile
Which country does Greenland belong to?|Denmark|Norway|Canada
Which river flows through Paris?|Seine|Loire|Rhône
Which river flows through Prague?|Vltava|Elbe|Danube
Which river flows through Munich?|Isar|Inn|Lech
Which African country has the most people?|Nigeria|Egypt|Ethiopia
Which desert lies in Mongolia and China?|Gobi|Kalahari|Atacama
In which country is the temple complex of Angkor Wat?|Cambodia|Thailand|Vietnam
In which country is the rock city of Petra?|Jordan|Egypt|Syria
In which country is Machu Picchu?|Peru|Bolivia|Mexico
Which city is called the “Eternal City”?|Rome|Athens|Jerusalem
Which canal links the Mediterranean with the Red Sea?|Suez Canal|Panama Canal|Kiel Canal
Which canal links the Atlantic and the Pacific?|Panama Canal|Suez Canal|Corinth Canal
How many states make up the USA?|50|48|52
In which country are the states called cantons?|Switzerland|Austria|Belgium
In which body of water do you float almost by yourself because of the salt?|Dead Sea|Red Sea|Caspian Sea
Which is the longest river in Europe?|Volga|Danube|Rhine
Which is the smallest country in the world?|Vatican City|Monaco|Nauru
Which sea is the German city of Kiel on?|Baltic Sea|North Sea|Mediterranean`],
['his','History',`
Which countries formed the Axis powers in the Second World War?|Germany, Italy, Japan|Germany, Austria, Hungary|Germany, Italy, Spain
Which event set off the First World War in 1914?|The assassination in Sarajevo|The sinking of the Titanic|The storming of the Bastille
In which year did the Second World War begin?|1939|1933|1941
In which year did the First World War begin?|1914|1918|1912
Who was chancellor when the German Empire was founded in 1871?|Otto von Bismarck|Friedrich Ebert|Wilhelm II
On which day does Germany celebrate German Unity?|3 October|9 November|17 June
What was Germany's first parliamentary democracy called?|Weimar Republic|North German Confederation|Confederation of the Rhine
Who was the first president of West Germany?|Theodor Heuss|Heinrich Lübke|Richard von Weizsäcker
Who was the first chancellor of West Germany?|Konrad Adenauer|Ludwig Erhard|Willy Brandt
Which German chancellor knelt in Warsaw in 1970?|Willy Brandt|Helmut Schmidt|Konrad Adenauer
What was the Marshall Plan?|US aid to rebuild Europe|A military alliance against the Soviet Union|The plan to divide Berlin
Which military alliance was founded in 1949?|NATO|Warsaw Pact|European Union
Which organisation was founded in 1945 to keep the peace?|United Nations|League of Nations|NATO
Which pharaoh became famous for his almost untouched tomb?|Tutankhamun|Ramesses II|Khufu
Who was murdered on the Ides of March in 44 BC?|Julius Caesar|Augustus|Nero
Which city was buried by Vesuvius in AD 79?|Pompeii|Carthage|Syracuse
Whose tomb does the Terracotta Army guard?|The first emperor of China's|Genghis Khan's|Kublai Khan's
Which was the last dynasty to rule China?|Qing|Ming|Han
Who founded the Mongol Empire?|Genghis Khan|Attila|Kublai Khan
Which war ended in 1975 with the fall of Saigon?|Vietnam War|Korean War|Gulf War
Which crisis brought the world to the edge of nuclear war in 1962?|Cuban Missile Crisis|Berlin Blockade|Suez Crisis
Which US president was shot in Dallas in 1963?|John F. Kennedy|Abraham Lincoln|Richard Nixon
Who said “Ich bin ein Berliner” in Berlin in 1963?|John F. Kennedy|Ronald Reagan|Richard Nixon
Who gave the “I have a dream” speech in 1963?|Martin Luther King|Malcolm X|Barack Obama
Who spent 27 years in prison and then became president of South Africa?|Nelson Mandela|Desmond Tutu|Jacob Zuma
Who led India to independence without violence?|Mahatma Gandhi|Jawaharlal Nehru|Indira Gandhi
Who crowned himself Emperor of the French in 1804?|Napoleon Bonaparte|Louis XIV|Charlemagne
Where did Napoleon lose his last battle in 1815?|Waterloo|Leipzig|Austerlitz
Which French king was called the “Sun King”?|Louis XIV|Louis XVI|Henry IV
Who was crowned emperor in Rome in the year 800?|Charlemagne|Otto the Great|Frederick Barbarossa
Who invented printing with movable type in Europe?|Johannes Gutenberg|Martin Luther|Albrecht Dürer
Who published the 95 Theses in 1517?|Martin Luther|John Calvin|Huldrych Zwingli
Which plague killed about a third of Europeans in the 14th century?|The Black Death|Smallpox|Cholera
Who first found the sea route to India around Africa?|Vasco da Gama|Christopher Columbus|Ferdinand Magellan
Whose expedition was the first to sail around the whole world?|Ferdinand Magellan's|James Cook's|Francis Drake's
What were the British women's rights campaigners around 1900 called?|Suffragettes|Amazons|Bluestockings
In which year did women get the vote in Germany?|1918|1949|1871
In which year was the Bastille stormed?|1789|1776|1815
Which people built the city of Chichén Itzá?|The Maya|The Aztecs|The Inca
Which people built Machu Picchu?|The Inca|The Maya|The Aztecs
Which ship sank in 1912 after hitting an iceberg?|Titanic|Lusitania|Bismarck
Who was the first person in space, in 1961?|Yuri Gagarin|Neil Armstrong|John Glenn
Where were the first modern Olympic Games held in 1896?|Athens|Paris|London
In which year did euro notes and coins arrive?|2002|1999|2001
Which queen reigned over the United Kingdom for more than 70 years?|Elizabeth II|Victoria|Anne
Until which year was Bonn the seat of the German parliament and government?|1999|1990|1994`],
['nat','Nature & Animals',`
Which animal is the largest fish in the world?|Whale shark|Great white shark|Blue whale
Which is the largest bird in the world?|Ostrich|Emu|Albatross
Which animal lays the largest eggs?|Ostrich|Emu|Crocodile
Which mammal lays eggs?|Platypus|Bat|Hedgehog
How many hearts does an octopus have?|3|1|2
Which bird can fly backwards?|Hummingbird|Swallow|Woodpecker
What do koalas eat almost exclusively?|Eucalyptus leaves|Bamboo|Grass
Which group of animals does the frog belong to?|Amphibians|Reptiles|Fish
Which is the largest animal in the world?|Blue whale|Sperm whale|African elephant
Which is the fastest land animal?|Cheetah|Gazelle|Lion
What is the change from caterpillar to butterfly called?|Metamorphosis|Mitosis|Mutation
What do you call animals that only eat plants?|Herbivores|Carnivores|Omnivores
Where do penguins live almost exclusively?|In the southern hemisphere|In the Arctic|In northern Europe
How many stomach chambers does a cow have?|4|2|3
What does a whale breathe with?|Lungs|Gills|Its skin
Which conifer loses its needles in winter?|Larch|Spruce|Fir
How do bats find their way in the dark?|With ultrasound echoes|With the earth's magnetic field|With their sense of smell
Roughly how long is an elephant pregnant?|22 months|9 months|14 months
Which of these animals is a marsupial?|Kangaroo|Sloth|Armadillo
Which of these animals is not an insect?|Spider|Ant|Beetle
How many legs does an insect have?|6|8|4
What is the largest rainforest on earth called?|The Amazon rainforest|The Congo rainforest|The Borneo rainforest
Which tree can grow over 100 metres tall?|Coast redwood|Baobab|Oak
Which animal builds dams in rivers?|Beaver|Otter|Muskrat
What is a male roe deer called?|Buck|Doe|Fawn
What does a jellyfish not have?|A brain|Stinging cells|Tentacles
Which of these plants is a grass?|Bamboo|Fern|Ivy
Which of these fruits is a berry, botanically?|Banana|Strawberry|Raspberry
Why do leaves turn colourful in autumn?|The green chlorophyll breaks down|They get too little water|The cold colours them
What is plankton?|Tiny living things drifting in water|Algae on the sea floor|Fish eggs
What is the largest coral reef on earth called?|Great Barrier Reef|Belize Barrier Reef|Red Sea Reef
Which animal changes its colour to hide?|Chameleon|Iguana|Monitor lizard
Which gas do plants take in for photosynthesis?|Carbon dioxide|Oxygen|Nitrogen
Which flower is a symbol of the Netherlands?|Tulip|Rose|Daffodil
Which animal hibernates?|Hedgehog|Fox|Squirrel
What colour is an octopus's blood?|Blue|Red|Green
Which animal is genetically closest to humans?|Chimpanzee|Gorilla|Orangutan`],
['sci','Science',`
What is the chemical symbol for gold?|Au|Ag|Go
Which element has the symbol Fe?|Iron|Fluorine|Francium
Which element comes first in the periodic table?|Hydrogen|Helium|Oxygen
How many planets does our solar system have?|8|9|7
Which body lost its status as a planet in 2006?|Pluto|Ceres|Eris
Which planet is closest to the sun?|Mercury|Venus|Mars
Which is the largest planet in the solar system?|Jupiter|Saturn|Neptune
What does a barometer measure?|Air pressure|Temperature|Humidity
What does the Richter scale measure?|The strength of earthquakes|Wind strength|Loudness
Which blood type is the universal donor?|O negative|AB positive|A negative
What carries oxygen in the blood?|Red blood cells|White blood cells|Platelets
Which organ makes insulin?|Pancreas|Liver|Kidney
Where is the smallest bone in the human body?|In the ear|In the hand|In the foot
How many bones does an adult human have?|206|156|306
Who described the law of gravity?|Isaac Newton|Galileo Galilei|Johannes Kepler
Who founded the theory of evolution?|Charles Darwin|Gregor Mendel|Alexander von Humboldt
Who was the first woman to win a Nobel Prize?|Marie Curie|Lise Meitner|Rosalind Franklin
Who discovered penicillin?|Alexander Fleming|Louis Pasteur|Robert Koch
Who developed the theory of relativity?|Albert Einstein|Niels Bohr|Max Planck
Roughly how fast is light?|300,000 km per second|30,000 km per second|3 million km per second
Roughly how long does sunlight take to reach the earth?|8 minutes|8 seconds|8 hours
What is an atomic nucleus made of?|Protons and neutrons|Electrons and protons|Only electrons
Why is the sky blue?|Blue light is scattered more|It reflects the sea|The ozone layer is blue
What mainly causes the tides?|The moon|The wind|The sun's warmth
What is the galaxy we live in called?|Milky Way|Andromeda|Sombrero
What does a light year measure?|A distance|A span of time|A brightness
Roughly where is absolute zero?|-273 °C|-100 °C|-459 °C
Which noble gas usually fills floating balloons?|Helium|Neon|Argon
Which vitamin is missing in scurvy?|Vitamin C|Vitamin D|Vitamin B12
Which vitamin does the body make with the help of sunlight?|Vitamin D|Vitamin C|Vitamin A
What is measured in hertz?|Frequency|Power|Pressure
In which unit is electrical resistance measured?|Ohm|Volt|Ampere
How many chromosomes does a human normally have?|46|23|48
Which organ filters the blood and makes urine?|Kidney|Liver|Spleen
What is the hardest natural material?|Diamond|Granite|Quartz
Which element is a diamond made of?|Carbon|Silicon|Calcium
What do the angles in a triangle add up to?|180 degrees|360 degrees|90 degrees
Which value is roughly the number pi?|3.14|2.72|1.62
How many zeros does a billion have?|9|6|12
Roughly how long does the moon take to go once around the earth?|About a month|About a week|About a year
Which metal is liquid at room temperature?|Mercury|Lead|Tin
Which gas makes up most of the air?|Nitrogen|Oxygen|Carbon dioxide
What is the largest organ of the human body?|The skin|The liver|The lungs
What is the smallest prime number?|2|1|3`],
['food','Food & Drink',`
Which plant is tequila made from?|Agave|Prickly pear|Sugar cane
What is hummus mainly made of?|Chickpeas|Lentils|White beans
Which spice is the most expensive in the world?|Saffron|Vanilla|Cardamom
Which ingredient makes beer bitter?|Hops|Malt|Yeast
What is the main ingredient of pesto genovese?|Basil|Parsley|Rocket
What is matcha?|Powdered green tea|Roasted rice|Japanese coffee
Which country does kimchi come from?|Korea|Japan|Thailand
Which country does pho come from?|Vietnam|Thailand|Cambodia
What is tofu made from?|Soybeans|Rice|Chickpeas
Which country does Camembert come from?|France|Switzerland|Belgium
Which country does Gouda come from?|The Netherlands|Belgium|Denmark
What is a classic carpaccio made of?|Wafer-thin raw beef|Smoked salmon|Grilled vegetables
Which country does the cold soup gazpacho come from?|Spain|Portugal|Mexico
What is sake?|Japanese rice wine|Plum brandy|Green tea
Which fruit is calvados distilled from?|Apples|Plums|Grapes
What is rum made from?|Sugar cane|Potatoes|Barley
Which spice gives curry powder its yellow colour?|Turmeric|Saffron|Paprika
What is wasabi?|A hot kind of horseradish|Mustard made from seaweed|A chilli paste
Which city does the Sachertorte come from?|Vienna|Salzburg|Budapest
What is a ristretto?|An extra short espresso|An espresso with milk|A cold coffee
On which fruit are the seeds on the outside?|Strawberry|Raspberry|Kiwi
What is marzipan made from?|Almonds and sugar|Hazelnuts and honey|Coconut and cream
What is dim sum?|Small Chinese bites|Japanese noodle soup|Korean barbecue
What is tahini made from?|Sesame|Chickpeas|Peanuts
What does “al dente” mean?|Cooked firm to the bite|Cooked soft|Raw
Which grain is Scottish malt whisky made from?|Barley|Maize|Rye
Where does the potato originally come from?|South America|North America|Europe
Where does coffee originally come from?|Ethiopia|Brazil|Colombia
What goes into a classic Roman carbonara?|Egg yolk and pecorino|Cream and ham|Tomatoes and bacon
What is the Japanese dish of vegetables or prawns in batter called?|Tempura|Teriyaki|Sashimi
What is sashimi?|Raw fish without rice|A rice roll with seaweed|Grilled eel
Which country does cheese fondue come from?|Switzerland|Italy|Austria
What does yeast do in a dough?|It makes it rise|It makes it sweet|It makes it crispy
Where was bubble tea invented?|Taiwan|Japan|Thailand
What is kombucha?|Fermented tea|Japanese beer|Coconut water
Which country does paella come from?|Spain|Portugal|Italy
Which nut is in Nutella?|Hazelnut|Walnut|Almond
Which country does moussaka come from?|Greece|Italy|Spain`],
['pop','Film & Music',`
Which instrument usually has 88 keys?|Piano|Organ|Accordion
Which composer was born in Bonn?|Ludwig van Beethoven|Wolfgang Amadeus Mozart|Johann Sebastian Bach
Who composed “The Magic Flute”?|Mozart|Haydn|Beethoven
Which country is the band ABBA from?|Sweden|Norway|Denmark
Which city are the Beatles from?|Liverpool|London|Manchester
Which film was the first in a language other than English to win Best Picture, in 2020?|Parasite|Roma|Amélie
Which band sang “Bohemian Rhapsody”?|Queen|The Rolling Stones|Pink Floyd
In which country did K-pop begin?|South Korea|Japan|China
Who directed “Titanic” (1997)?|James Cameron|Steven Spielberg|Ridley Scott
Which pill does Neo swallow in “The Matrix”?|The red one|The blue one|The green one
Who sang “Purple Rain”?|Prince|Michael Jackson|David Bowie
Which band released “The Dark Side of the Moon”?|Pink Floyd|Led Zeppelin|The Who
Who played Jack in “Titanic”?|Leonardo DiCaprio|Brad Pitt|Matt Damon
Which film won Best Picture at the 2024 Oscars?|Oppenheimer|Barbie|Poor Things
Which series is about the chemistry teacher Walter White?|Breaking Bad|Ozark|Dexter
In which small town is “Stranger Things” set?|Hawkins|Twin Peaks|Riverdale
In which town is the German Netflix series “Dark” set?|Winden|Hawkins|Babylon
Which Korean series became a worldwide Netflix hit in 2021?|Squid Game|Kingdom|Crash Landing on You
Which singer toured the world with the “Eras Tour” in 2023?|Taylor Swift|Beyoncé|Adele
Who composed “The Four Seasons”?|Antonio Vivaldi|Johann Sebastian Bach|Joseph Haydn
Which part of Beethoven's 9th Symphony is the European anthem?|Ode to Joy|Für Elise|Moonlight Sonata
Which famous composer went deaf during his life?|Beethoven|Mozart|Chopin
Which film series begins with “A long time ago in a galaxy far, far away”?|Star Wars|Star Trek|Dune
Who directed “Jurassic Park”?|Steven Spielberg|James Cameron|George Lucas
Which studio made “Toy Story”?|Pixar|DreamWorks|Studio Ghibli
Which studio made “Spirited Away”?|Studio Ghibli|Pixar|Toei Animation
What is the most important music award in the USA called?|Grammy|Emmy|Tony
What do you get an Emmy for?|Television|Music|Theatre
In which city does a film festival award the Golden Bear?|Berlin|Cannes|Venice
Which film festival awards the Palme d'Or?|Cannes|Venice|Berlin
Which style of music began in Jamaica?|Reggae|Salsa|Samba
Which country does the tango come from?|Argentina|Spain|Brazil
Which rapper's real name is Marshall Mathers?|Eminem|50 Cent|Dr. Dre
Which musical is about a masked man in the Paris opera house?|The Phantom of the Opera|Les Misérables|Cats
Which opera did Georges Bizet write?|Carmen|Aida|Tosca
Who was called the “King of Rock 'n' Roll”?|Elvis Presley|Chuck Berry|Little Richard
What is the wizard in “The Lord of the Rings” called?|Gandalf|Merlin|Saruman
Which instrument did Jimi Hendrix play?|Electric guitar|Drums|Bass
Which music contest is held every year between European countries?|Eurovision Song Contest|Grammy Awards|MTV Music Awards`],
['sport','Sports & Games',`
In which sport do teams play for the Stanley Cup?|Ice hockey|Baseball|Basketball
Which big tennis tournament is played on grass?|Wimbledon|French Open|US Open
Which chess piece only moves diagonally?|Bishop|Rook|Knight
Which chess piece can jump over others?|Knight|Bishop|Queen
What is the chess move where king and rook move at once called?|Castling|Gambit|En passant
How many pips does a die have in total?|21|18|24
Roughly how long is a marathon?|42 km|21 km|50 km
What is the Soviet video game with falling blocks called?|Tetris|Pac-Man|Pong
How many holes does a normal golf course have?|18|9|12
What is a “birdie” in golf?|One stroke under par|One stroke over par|A hole in one
How many points is a touchdown worth?|6|3|7
Which country has won the most football World Cups?|Brazil|Germany|Italy
In which country was the 2022 football World Cup held?|Qatar|Russia|Saudi Arabia
Which country won the 2022 football World Cup?|Argentina|France|Croatia
Where were the 2024 Summer Olympics held?|Paris|Tokyo|Los Angeles
Where will the 2028 Summer Olympics be held?|Los Angeles|Brisbane|Rome
How many Grand Slam tournaments are there in tennis each year?|4|3|5
What is a score of 40–40 called in tennis?|Deuce|Advantage|Set point
What is the highest possible score in bowling?|300|200|250
What colour is the jersey of the leader of the Tour de France?|Yellow|Green|Red
How many players of a basketball team are on the court?|5|6|7
Which swimmer has won the most Olympic gold medals?|Michael Phelps|Mark Spitz|Ian Thorpe
Who holds the 100 metres world record?|Usain Bolt|Carl Lewis|Tyson Gay
How long is one lap of a stadium running track?|400 m|200 m|500 m
Which country does the board game Go come from?|China|Japan|Korea
Which country does mahjong come from?|China|Japan|Vietnam
Which company created Super Mario?|Nintendo|Sega|Sony
In which game did the computer Deep Blue beat Garry Kasparov in 1997?|Chess|Go|Draughts
What is the maximum number of rounds in a world title boxing fight?|12|10|15
Which sport combines cross-country skiing and shooting?|Biathlon|Triathlon|Modern pentathlon
What are the disciplines of a triathlon?|Swimming, cycling, running|Running, shooting, riding|Rowing, cycling, running
In which city is Wembley Stadium?|London|Manchester|Liverpool
Which club plays at the Camp Nou?|FC Barcelona|Real Madrid|Atlético Madrid
What is a hat-trick in football?|Three goals by one player in a game|Three wins in a row|A goal from an overhead kick
In which country were the modern rules of football written?|England|Italy|Brazil
How many pins are there in bowling?|10|9|12
How many cards are in a poker deck without jokers?|52|48|54`],
['tech','Tech & Internet',`
In which year was the first iPhone shown?|2007|2005|2009
Which programming language is named after a comedy group?|Python|Ruby|Java
How many bits are in a byte?|8|4|16
Who founded Microsoft together with Paul Allen?|Bill Gates|Steve Jobs|Larry Page
In which year was Google founded?|1998|1996|2001
What does “PDF” stand for?|Portable Document Format|Personal Data File|Print Document Form
What does “USB” stand for?|Universal Serial Bus|United System Board|Universal Signal Box
Which country is the company behind TikTok from?|China|USA|South Korea
What does “GPS” stand for?|Global Positioning System|General Position Service|Global Phone Signal
Who invented the World Wide Web?|Tim Berners-Lee|Steve Wozniak|Bill Gates
Which device did Alexander Graham Bell patent in 1876?|Telephone|Light bulb|Radio
What does a browser cookie store?|Small bits of data from websites|Photos from your phone|The Wi-Fi password
Which company made ChatGPT?|OpenAI|Google|Meta
Which company makes GeForce graphics cards?|Nvidia|AMD|Intel
What does “HTML” stand for?|Hypertext Markup Language|Hyperlink Text Mode Language|Home Tool Markup Language
What does “CPU” stand for?|Central Processing Unit|Computer Power Unit|Central Program Utility
Roughly how many gigabytes are in a terabyte?|1,000|100|10,000
Which company owns YouTube?|Google|Meta|Amazon
Who founded Amazon?|Jeff Bezos|Elon Musk|Larry Ellison
What makes software open source?|Its source code is open|It only runs online|It is paid for by ads
In which US state is Silicon Valley?|California|Washington|Texas
What does “QR” stand for in QR code?|Quick Response|Quality Rate|Quick Read
Which Chinese company builds phones and mobile networks and is under US sanctions?|Huawei|Xiaomi|Lenovo
What is a “bug” in software?|A mistake|A virus|An update
What does “VPN” stand for?|Virtual Private Network|Very Personal Node|Video Protocol Network
Under which pseudonym was Bitcoin invented?|Satoshi Nakamoto|Hal Finney|Anonymous
Which language does the word “robot” come from?|Czech|English|Japanese
Which programming language runs in every web browser?|JavaScript|Java|C++
What is “phishing”?|A scam to steal passwords|An attack on servers|Mass advertising emails
What does the “G” in 5G stand for?|Generation|Gigahertz|Global
What does “LED” stand for?|Light Emitting Diode|Low Energy Device|Light Electric Display
Which company sells the Kindle e-reader?|Amazon|Apple|Sony
In which year did Mark Zuckerberg found Facebook?|2004|2000|2008
Which company owns Instagram?|Meta|Google|Snap
Which company develops the Android operating system?|Google|Samsung|Microsoft`],
['art','Art & Books',`
Who painted the Mona Lisa?|Leonardo da Vinci|Michelangelo|Raphael
Who painted “The Starry Night”?|Vincent van Gogh|Claude Monet|Paul Cézanne
Who wrote “Romeo and Juliet”?|William Shakespeare|Christopher Marlowe|Charles Dickens
Who wrote “Faust”?|Johann Wolfgang von Goethe|Friedrich Schiller|Gotthold Ephraim Lessing
Who painted the ceiling of the Sistine Chapel?|Michelangelo|Raphael|Botticelli
In which museum does the Mona Lisa hang?|The Louvre|The Prado|The Uffizi
Who wrote “The Little Prince”?|Antoine de Saint-Exupéry|Jules Verne|Victor Hugo
Who created the detective Sherlock Holmes?|Arthur Conan Doyle|Agatha Christie|Edgar Allan Poe
In which city was the Bauhaus founded in 1919?|Weimar|Dessau|Berlin
Who painted “The Scream”?|Edvard Munch|Gustav Klimt|Egon Schiele
Which artist painted famous soup cans?|Andy Warhol|Roy Lichtenstein|Keith Haring
Who wrote “The Metamorphosis”?|Franz Kafka|Thomas Mann|Hermann Hesse
Who wrote “Pippi Longstocking”?|Astrid Lindgren|Erich Kästner|Selma Lagerlöf
Who wrote “The Neverending Story”?|Michael Ende|Cornelia Funke|Otfried Preußler
What is Klimt's famous painting with lots of gold leaf called?|The Kiss|The Embrace|The Dream
Who wrote “The Sorrows of Young Werther”?|Goethe|Schiller|Heine
Who painted “Girl with a Pearl Earring”?|Johannes Vermeer|Rembrandt|Rubens
What is Picasso's style with angular, broken-up forms called?|Cubism|Impressionism|Expressionism
Who wrote “1984”?|George Orwell|Aldous Huxley|Ray Bradbury
Who wrote “The Tin Drum”?|Günter Grass|Heinrich Böll|Siegfried Lenz
Who wrote “Steppenwolf”?|Hermann Hesse|Thomas Mann|Stefan Zweig
Who wrote “Buddenbrooks”?|Thomas Mann|Theodor Fontane|Heinrich Mann
Who wrote “War and Peace”?|Leo Tolstoy|Fyodor Dostoevsky|Anton Chekhov
Who wrote “Don Quixote”?|Miguel de Cervantes|Lope de Vega|Gabriel García Márquez
Who wrote “One Hundred Years of Solitude”?|Gabriel García Márquez|Isabel Allende|Jorge Luis Borges
Which painter is known for his water lily paintings?|Claude Monet|Édouard Manet|Paul Gauguin
Which street artist keeps their identity secret?|Banksy|Keith Haring|Shepard Fairey
Who made the sculpture “The Thinker”?|Auguste Rodin|Michelangelo|Constantin Brâncuși
Which architect designed the Sagrada Família in Barcelona?|Antoni Gaudí|Le Corbusier|Frank Gehry
In which city is Frank Gehry's Guggenheim Museum?|Bilbao|Madrid|Barcelona
Who painted “Guernica”?|Pablo Picasso|Salvador Dalí|Joan Miró
Which surrealist painted melting clocks?|Salvador Dalí|René Magritte|Max Ernst
What is the epic about Odysseus's long journey home called?|The Odyssey|The Iliad|The Aeneid
Who wrote “The Robbers”?|Friedrich Schiller|Goethe|Lessing
Who collected the best-known German folk tales?|The Brothers Grimm|Hans Christian Andersen|Wilhelm Hauff
Who wrote “The Little Mermaid”?|Hans Christian Andersen|The Brothers Grimm|Charles Perrault
Which novel begins with “Call me Ishmael”?|Moby-Dick|Treasure Island|Robinson Crusoe
Who wrote “Pride and Prejudice”?|Jane Austen|Charlotte Brontë|Virginia Woolf
What is the style around 1900 with flowing ornaments called?|Art Nouveau|Baroque|Bauhaus`],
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
  if(qOpen)L.push({peer:myPeer(),n:me().name||'Me',l:me().look,a:inG&&qMy.id===g.id?qMy.a:{},me:true});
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
  const left=Math.max(0,Math.ceil((qGenAvg-el_)/1000)),t=document.getElementById('qGenT');if(t)t.textContent=left>0?'about '+left+' s left':'almost done …';}
setInterval(qGenPaint,120);
function qNew(ph,top,qs,ck){const now=Date.now();qMine={id:'q'+now.toString(36)+Math.random().toString(36).slice(2,5),ph,top,ck:ck||'',by:(me().name||'Friend').slice(0,14),t0:ph==='play'?now+Q_LEAD:0,qs:qs||[],cut:[],at:now};qErr='';qPub();qTick();}
function qCanStart(){return qOpen&&!qOpenRounds(Date.now()).length;}
function qStartCat(cat){if(!qCanStart())return;Sfx.click();qNew('play',QCAT_NAME[cat]||'Mixed',qPick(cat),cat);}
async function qStartTopic(t){
  t=String(t||'').trim().slice(0,60);if(!t)return;
  if(!qCanStart()){qErr='A round is still running. Wait until it’s over.';qRender(true);return;}
  const make=window.__quiz&&window.__quiz.make;if(!make){qErr='Your own topics don’t work here right now. Pick a category.';qRender(true);return;}
  Sfx.click();qNew('gen',t);const id=qMine.id;
  const r=await Promise.race([make({topic:t,level:'medium',n:Q_N,avoid:qAsked.slice(-15)}),new Promise(f=>setTimeout(()=>f({error:'slow'}),Q_GEN))]);
  if(!qMine||qMine.id!==id)return;
  const ok=x=>x&&typeof x.q==='string'&&x.q.trim()&&Array.isArray(x.o)&&x.o.length===3&&x.o.every(v=>String(v).trim())&&new Set(x.o.map(v=>String(v).trim().toLowerCase())).size===3&&Number.isInteger(x.a)&&x.a>=0&&x.a<3;
  const all=(r&&Array.isArray(r.qs)?r.qs:[]).filter(ok);const fresh=all.filter(x=>{const h=qHash(x.q.trim());return !qSeen.includes(h)&&!qAsked.some(a=>qHash(a)===h);});const qs=(fresh.length>=4?fresh:all).slice(0,Q_N).map(x=>{const o=x.o.map(v=>String(v).trim().slice(0,60)),idx=shuffled([0,1,2]);return [x.q.trim().slice(0,200),idx.map(i=>o[i]),idx.indexOf(x.a)];});
  if(qs.length<4){qMine=null;qPub();try{Sfx.err();}catch(e){}const why=r&&r.error;qErr=why==='limit'?'No more own topics today. Pick a category.':why==='auth'?'Your sign-in has expired. Reload the page and try again.':why==='net'||why==='slow'?'Can’t reach the question server. Try again.':'No questions came back for “'+t+'”. Try again or pick a category.'+(why?' ('+String(why).slice(0,12)+(r.why?': '+String(r.why).slice(0,120):'')+')':'');qRender(true);return;}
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
    if(sk!==qSoundK){qSoundK=sk;try{if(P.ph==='rev'&&qMy.id===g.id&&qMy.a[P.i]&&qMy.a[P.i][0]===g.qs[P.i][2])Sfx.yay(.5);else if(P.ph==='rev'&&qMy.id===g.id)Sfx.err();else if(P.ph==='end'&&qMy.id===g.id){Sfx.quack(.5);qTalk=performance.now()+500;}}catch(e){}}
    if(P.ph==='end'&&g.ph==='play'&&qConfId!==g.id&&qMy.id===g.id){qConfId=g.id;const up=g.qs.length-1,ps=qPlayers(g),sc=ps.map(p=>qScore(g,p.a,up)),top=Math.max(0,...sc);
      if(top>0&&ps.some((p,i)=>p.me&&sc[i]===top)){qConfetti();coinsForWin(ps.length>1?10:3);}}
    qRender();}
  const show=!qOpen&&scene==='house'&&g&&!g.mine&&g.ph==='play'&&qPhase(g,now).ph!=='end';
  if(qJoin.hidden===!!show)qJoin.hidden=!show;
  if(show){const tx=`${g.by} is running a quiz: join`;if(qJoin.textContent!==tx)qJoin.textContent=tx;}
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
  if(P.ph==='count'){pop(board,String(Math.ceil(P.left/1000)));keyed(opts,'',()=>{});keyed(lobby,'c'+g.id,()=>lobby.appendChild(el('div','qnote',g.mine?'Starting in a moment':`${g.by} started “${g.top}”`)));}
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
    if(P.ph==='q'&&x){const wait=players.filter(p=>!p.gone&&!p.me&&!p.a[P.i]).map(p=>p.n);fb=wait.length?'Waiting for '+wait.slice(0,3).join(', '):'';fc='wait';}
    else if(P.ph==='rev'){if(x&&x[0]===q[2]){fb='Right  +'+(100+Math.round(50*clamp(1-x[1]/Q_T,0,1)));fc='ok';}else{fb=x?'Wrong':'Too late';fc='bad';}}
    keyed(lobby,'fb|'+fc+fb,()=>{if(fb)lobby.appendChild(el('div','qfb '+fc,fb));});
  } else {
    keyed(opts,'',()=>{});
    const ended=P.ph==='end'&&g,gen=P.ph==='gen';let rank=[];
    if(ended)rank=players.map(p=>({p,s:qScore(g,p.a,upto)})).sort((a,b)=>b.s-a.s);
    const tie=rank.length>1&&rank[0].s===rank[1].s;
    pop(board,gen?`“${g.top}”`:ended?(tie?'Draw':rank.length?(rank[0].p.me?'You win':`${rank[0].p.n} wins`):'Done'):'What shall we play?');
    keyed(lobby,['L',gen?g.id:'',ended?g.id+rank.map(r=>r.p.peer+r.s).join():'',qErr,qOwn?1:0].join('|'),(v,f)=>{
      if(gen){lobby.appendChild(el('div','qnote',g.mine?'Writing the questions …':`${g.by} picked a topic …`));
        const bar=el('div','qgen'),fill=el('i');fill.id='qGenBar';bar.appendChild(fill);lobby.appendChild(bar);const tt=el('div','qgent');tt.id='qGenT';lobby.appendChild(tt);qGenPaint();
        if(g.mine){const c=el('button','qlink','Cancel');c.type='button';c.onclick=()=>{qMine=null;qPub();qRender(true);};lobby.appendChild(c);}return;}
      if(ended&&rank.length){const R=el('ol','qrank');rank.forEach((r,i)=>{const li=el('li',i===0&&!tie&&r.s>0?'win':'');li.appendChild(el('span','',(r.p.me?'You':r.p.n)));li.appendChild(el('b','',String(r.s)));R.appendChild(li);});lobby.appendChild(R);}
      const again=ended&&g.ck?g.ck:'mix',go=el('button','qgo',ended?'Again':'Let’s go');go.type='button';go.onclick=()=>ended?adBreak(()=>qStartCat(again)):qStartCat(again);lobby.appendChild(go);
      const C=el('div','qchips');
      Q_CATS.forEach(([k,n])=>{if(k==='mix')return;const b=el('button','qt');b.type='button';b.style.setProperty('--bg',QCOL[k][0]);b.style.setProperty('--fg',QCOL[k][1]);const im=el('img');im.src=qIcon(k);im.alt='';b.appendChild(im);b.appendChild(el('span','',n));b.onclick=()=>qStartCat(k);C.appendChild(b);});
      // own topics are written by the AI server, which needs an account (not in the portal build)
      if(!SOLO){const own=el('button','own',qOwn?'×':'Your own topic …');own.type='button';own.onclick=()=>{qOwn=!qOwn;qRender(true);};C.appendChild(own);}
      lobby.appendChild(C);
      if(qOwn){const row=el('div','row'),inp=el('input','inp');inp.maxLength=60;inp.autocomplete='off';inp.placeholder='Type a topic';inp.value=v;inp.setAttribute('aria-label','Your own topic');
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
    players.forEach((p,i)=>{const d=document.createElement('div');d.textContent=p.me?'You':p.n;if(play){const b=document.createElement('b');b.textContent=sc[i];d.appendChild(b);}names.appendChild(d);});}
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
