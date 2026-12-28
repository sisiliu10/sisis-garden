/* ---------- the people of Garden, as data (Sisi, 10 Dec 2026, "Living NPCs", phase 1) ----------
   Who they are (stable traits, likes, home, who they know) is kept apart from what they are doing now (that follows from
   the town clock in 10-town.js and, for Ida, 03-cafe.js) and from what each player shares with them (a private row on
   the server, functions/agents). A new inhabitant is a new entry here: look, traits, a day, a few lines; no new code.
   A day entry for the neighbours: [from, to, place, spot, lines] in town hours (a town day = 4 real hours).
   Ida's day is a list of activities: {from, to, act, talk, ...}; talk = 'open' (a real conversation), 'brief' (a short
   line, no AI) or 'none' (she is away; a note on the counter says so). ---------- */
const FOLK=[
  {k:'ida',n:'Ida',home:'the flat above the café',traits:['warm','curious','a little cheeky','dry humour','stubborn about cardamom'],
   likes:['mint tea','old jazz records','rainy afternoons','a fresh rose on the table for two'],knows:{marta:'old friend, buys her rolls',otto:'regular, black coffee',pia:'calls her "Auntie Ida"',leon:'lets him play in the evening'},
   day:[{from:5,to:7,act:'bake',talk:'brief',say:["Buns first, dear. Give me a minute.","Flour everywhere! I'll be with you in a bit.","The first tray is nearly done. Patience!"]},
        {from:7,to:14,act:'serve',talk:'open'},
        {from:14,to:15,act:'break',talk:'open',seats:[10,9]},
        {from:15,to:16,act:'walk',talk:'none',note:'Out for a little walk. Back soon. Ida'},
        {from:16,to:21,act:'serve',talk:'open'},
        {from:21,to:29,act:'night',talk:'none',note:'Upstairs, fast asleep. Back at dawn. Ida'}]},
  {k:'marta',n:'Marta',look:{skin:'#f2cfae',hair:'bun',hairColor:'#7a4a2a',top:'#f4a7b9',shirt:'tee',bottom:'dress',bottomColor:'#c9714f',acc:'none',hat:'none',feet:'shoes',coat:'none'},
   day:[[5,8,'cafe',[0,1],["First coffee after the morning bake.","The buns came out well today.","Ida still takes my rolls, bless her."]],
        [15,17,'cafe',[9,10],["A slice of my own cake, for once.","Pumpkins are scarce this week.","One day I'll have my own stall."]]]},
  {k:'otto',n:'Otto',look:{skin:'#d9a27a',hair:'short',hairColor:'#a8a8b0',top:'#3f6a8a',shirt:'tee',bottom:'pants',bottomColor:'#4a4a3a',acc:'stache',hat:'bucket',feet:'shoes',coat:'none'},
   day:[[4,10,'forest','fish',["Quiet. You'll scare the fish.","The old pike is in there. I've seen her.","Thirty years at this stream."]],
        [10,12,'cafe',[3,4],["Black coffee. Nothing fancy.","Prices these days, honestly.","Don't sit there, that's Marta's side."]],
        [12,17,'forest','fish',["Second shift. The pike bites after noon.","Hm.","Not a word about the fish I lost."]],
        [17,19,'cafe',[3,4],["The table by the door is the best seat in town.","Evening light on the stream, that's all I need."]]]},
  {k:'pia',n:'Pia',look:{skin:'#8a5a3c',hair:'pony',hairColor:'#1d1a22',top:'#f2c94c',shirt:'tee',bottom:'shorts',bottomColor:'#4f8fd8',acc:'none',hat:'bobble',feet:'shoes',coat:'none'},
   day:[[7,9,'cafe',[1,0],["Hot chocolate! With the foam!","Marta says I can help her later.","Did you know Otto talks to the fish?"]],
        [9,13,'forest','berries',["I'm picking berries for Marta.","These ones are sour. Don't tell her.","I'm saving up for a bike!"]],
        [13,15,'cafe',[1,0],["Counting my coins. Almost there!","Leon promised to teach me a song."]],
        [15,18,'forest','play',["Tag! You're it!","I found a frog. His name is Gustav."]]]},
  {k:'leon',n:'Leon',look:{skin:'#f0c8a0',hair:'short',hairColor:'#a06a40',top:'#58a84a',shirt:'tee',bottom:'pants',bottomColor:'#3a3440',acc:'none',hat:'beanie',feet:'shoes',coat:'none'},
   day:[[9,12,'forest','guitar',["The trees don't mind a wrong note.","Working on a new song.","Five listeners. That's all I want."]],
        [12,14,'cafe',[4,3],["My fourth coffee. Don't judge.","Tonight I'm playing here. Come by?"]],
        [14,18,'forest','guitar',["Again, from the top.","The birds keep stealing my melody."]],
        [19,22,'cafe','stage',["This one's new. Be kind.","Thank you, thank you.","Is anyone listening? Ah, there you are."]]]},
];
// the neighbours who live by the town clock in 10-town.js (Ida keeps her own place behind the bar, 03-cafe.js)
const FOLK_IDA=FOLK.find(f=>f.k==='ida');
// what happened between a player and an inhabitant, told to the server (functions/agents, kind 'npc-event'): it becomes
// a shared memory they can bring up, and it moves the relationship by fixed rules. Only events the game itself knows;
// signed-in players only; nothing is sent in the portal build.
function npcEvent(k,ev,data){if(SOLO||!myId)return;try{window.__npc&&window.__npc.event&&window.__npc.event(Object.assign({npc:k,ev},data||{}));}catch(e){}}
