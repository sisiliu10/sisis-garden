/* ================= stories in the café, what they say (Sisi, 28 Dec 2026: "like those games where you can choose between
   answer a b and c after character says smth with different reactions to it", "never ending") =================
   A new story = data only. Two kinds of talk per inhabitant:
   - ch: the chapters of their own story, one a day, each ends with an open question;
   - small: everyday talk made from what is really going on in your garden, any number, taken in turn.
   A talk has steps: q = what they say (a list = one per answer you gave at `by`, a function = made from facts), m = their
   face, a = three answers [what you say, what they reply, their face, points 0 to 2]. hi = how they greet you when you were
   kind (0) or cheeky (1) the last time, end = the last line.
   Faces: n calm, h happy, l laughing, s surprised, d sad, m annoyed, b blushing, t thinking. How it is shown: 10-talk.js. */
const TALES={
  otto:{n:'Otto',col:'#6fa6e3',ch:[
    {steps:[
      {q:"You. You look like someone who can keep a secret.",m:'n',a:[
        ["I'm a vault.","Hm. A vault with crumbs on it. Good enough.",'h',1],
        ["Depends how good it is.","Honest. I like honest. Fish never are.",'l',2],
        ["Too late, I told Pia.","I haven't even said it yet!",'s',0]]},
      {q:"This morning the old pike came up. Big as a bench. She looked me right in the eye.",m:'s',a:[
        ["What did she want?","Thirty years, and nobody ever asked me that.",'h',2],
        ["Fish stare at everyone.","Not like this. Not with that eyebrow.",'d',0],
        ["Did you blink first?","We don't talk about that.",'b',1]]},
      {q:"Then she spat something at my boots. A brass button. With an anchor on it.",m:'t',a:[
        ["Show me!","Careful. It's still a bit fishy.",'h',1],
        ["Is it yours?","It was on my good coat. That coat has been gone for thirty years.",'d',2],
        ["Free button. Nice.","Free. Hm. You sound like Leon.",'m',0]]}],
      end:["Here's what bothers me. That coat never fell in the water. I gave it to somebody.",'t']},
    {hi:["There you are. I kept your chair. Don't tell anyone.","Oh. The comedian is back."],steps:[
      {q:"The coat. You want to know who I gave it to.",m:'t',a:[
        ["Someone you loved?","Eat your cake.",'b',2],
        ["A scarecrow?","Ha! He would have worn it better.",'l',1],
        ["Not really.","Fine. Then I'll tell the sugar bowl.",'m',0]]},
      {q:"Her name was Rosa. She sailed the little mail boat. It was raining, and she had no coat.",m:'n',a:[
        ["So you got wet.","Soaked. Best cold I ever had.",'h',2],
        ["Why didn't you go along?","I had fish to catch. That's what I said, anyway.",'d',1],
        ["Did she pay for it?","Pay? It was a coat, not a cabbage.",'s',0]]},
      {q:"She promised to bring it back one day. With all six buttons.",m:'d',a:[
        ["Maybe she just did.","By pike? She never did trust the post office.",'s',2],
        ["Five to go, then.","Hm. You count like a fisherman.",'t',1],
        ["Thirty years is late.","The mail was always late back then.",'m',0]]}],
      end:["Tomorrow I'm going down there early. With bread. Pikes hate bread, but it's polite.",'n']},
    {hi:["Sit, sit. I didn't sleep a minute.","Hm. Sit. But no jokes about the pike."],steps:[
      {q:"She brought a second button. And a bit of paper, rolled up in a reed. I haven't opened it.",m:'s',a:[
        ["Open it together?","Pull your chair up, then.",'h',2],
        ["I would have peeked.","I held it up to the lamp. That's not peeking.",'b',1],
        ["Could be a bill.","From a fish. A bill, from a fish.",'m',0]]},
      {q:"It says: \"Still warm. Still too big. R.\"",m:'b',a:[
        ["She still wears it!","It's the steam from the coffee. Leave my eyes alone.",'b',2],
        ["R for river?","R for Rosa. Drink your cocoa.",'m',0],
        ["Pikes can write?","That one? I wouldn't put it past her.",'l',1]]},
      {q:"What does a man write back after thirty years?",m:'t',a:[
        ["\"I kept your chair.\"","Hm. That's good. Give me that pencil.",'h',2],
        ["\"Where are you?\"","Straight to it. You'd make a terrible fisherman.",'n',1],
        ["\"You owe me a coat.\"","Ha! She'd like that one best.",'l',2]]}],
      end:["I'll tie it to the bread. If it comes back soggy, I blame you.",'n']},
    {hi:["Quick, before Pia comes. She has ears like an owl.","You again. Well. I have nobody else to tell."],steps:[
      {by:[2,2],q:["I wrote it just like you said. \"I kept your chair.\" And now look what came back.",
          "\"Where are you?\" I wrote. Then I walked up and down all night. And now look.",
          "\"You owe me a coat.\" I can't believe I sent that. And now look."],m:'s',a:[
        ["Another button?","Three of them. All at once. She's in a hurry.",'h',2],
        ["Is it a fish?","It's a stream, there's always a fish. But this one had three buttons.",'l',1],
        ["Is it the coat?","The buttons first. Three more. Ladies take their time.",'n',1]]},
      {q:"And a drawing. A little boat, and a sun with a big 5 on it.",m:'t',a:[
        ["She's coming at five!","At five. In the morning or in the evening? She never said!",'s',2],
        ["In five days?","Then I'd better iron something. Do I own an iron?",'s',1],
        ["Her drawing is awful.","It always was. Her cows looked like tables.",'l',1]]},
      {q:"I haven't got a thing to wear. And don't say the hat.",m:'d',a:[
        ["The hat is perfect.","I said don't say it.",'b',2],
        ["Ask Marta for help.","She'd bake something. With a heart on it. No.",'m',0],
        ["Wear the buttons.","On what? On the hat! You're cleverer than you look.",'h',2]]}],
      end:["One button is still missing, you know. The top one. She'd have to bring that one herself.",'t']},
    {hi:["You came. Good. I've been practising how to say it.","Hm. Even you should hear this one."],steps:[
      {q:"I was there at five. Both fives. In the evening there was a light on the water.",m:'n',a:[
        ["Was it her?","She waved. With my sleeve. It's still too big for her.",'b',2],
        ["A firefly?","That's what I said. Then it rang a bell.",'h',1],
        ["The pike with a lamp?","I thought so too, for a moment.",'l',1]]},
      {q:"She asked if I'd come along. Just the small round. And I said I had fish to catch.",m:'d',a:[
        ["Otto. No.","I know. I heard myself say it.",'d',2],
        ["And then?","Then the pike splashed me from behind. I think she was pushing.",'l',2],
        ["Well, do you?","Thirty years of fish. You'd think I had enough by now.",'t',0]]},
      {q:"So I'm going on Sunday. One round. What does one bring?",m:'t',a:[
        ["Cake from Marta.","With a heart on it. Fine. FINE.",'b',2],
        ["Your fishing rod.","To a date? It's not a date.",'s',0],
        ["An umbrella for two.","Hm. Then she can keep the coat.",'b',2]]}],
      end:["If I come back humming, nobody needs to know. Least of all the fish.",'h']},
    ],
    small:[
      {if:f=>f.wet,steps:[{q:"Rain. Somebody up there is doing your watering.",m:'h',a:[
        ["I should thank them.","Wave at a cloud. I do. When nobody looks.",'b',2],
        ["I like it dry.","So does my hat. The rest of me got used to it.",'n',1],
        ["The fish must be happy.","They don't even notice. That's what I like about them.",'l',2]]}]},
      {if:f=>f.crop,steps:[{q:f=>"I walked past your stand. "+f.crop.n+" "+f.crop.w+". Who eats "+f.crop.n+" "+f.crop.w+"?",m:'t',a:[
        ["You, I hope.","Put a small one aside. The big ones show off.",'h',2],
        ["I just like the heap.","I have a heap of hooks at home. Same thing.",'n',2],
        ["They're my friends.","Do they answer?",'s',1]]}]},
      {if:f=>f.fish,steps:[{q:f=>"I looked into your bucket. "+f.fish+" fish. I had two all week.",m:'m',a:[
        ["You taught me.","I said \"quiet\" to you once. I suppose that counts.",'b',2],
        ["Want one of mine?","I have my pride. A medium one.",'h',2],
        ["They like me better.","They like your worms better. There's a difference.",'d',0]]}]},
      {if:f=>f.days>1,steps:[{q:f=>f.days+" days in a row you've been out there. I notice things like that.",m:'n',a:[
        ["Somebody has to.","That's what I say about the stream.",'h',2],
        ["You count my days?","I count everything. It's quiet work, fishing.",'b',1],
        ["I live there, Otto.","Hm. That does explain it.",'l',1]]}]},
      {if:f=>f.pet,steps:[{q:f=>"Your "+f.pet+" followed me to the gate yesterday. All the way.",m:'s',a:[
        ["It likes you.","Nonsense. It liked my sandwich.",'b',2],
        ["Did you pet it?","Once. Behind the ear. It was only polite.",'h',2],
        ["It follows everyone.","Oh. Well. Good. Good.",'d',0]]}]},
      {steps:[{q:"That owl over the door has been staring at me since Tuesday.",m:'m',a:[
        ["Stare back.","I tried. She has more time than I do.",'t',1],
        ["Maybe she likes your hat.","It's a good hat. I'll give her that.",'h',2],
        ["Owls eat fish, you know.","So that's it. She's the competition.",'s',1]]}]},
      {steps:[{q:"Leon wrote a song about the stream. It has eleven verses. The stream has two bends.",m:'m',a:[
        ["Did you listen?","All eleven. My coffee went cold.",'n',2],
        ["Sing me a bit.","Hm hm hmm. No. Forget you heard that.",'b',2],
        ["Tell him it's too long.","I did. Now there's a twelfth verse. It's about me.",'l',1]]}]},
      {steps:[{q:"There was a cloud this morning. Exactly like a cod.",m:'t',a:[
        ["Which way was it going?","Upstream. Sensible cloud.",'h',2],
        ["Are you sure it was a cod?","Thirty years, and you ask me if it was a cod.",'m',0],
        ["I saw a cloud like a boot.","We should write these down.",'l',2]]}]},
      {steps:[{q:"Marta gave me a bun. For free. What does she want?",m:'t',a:[
        ["Nothing. She's nice.","Hm. I'll keep an eye on it anyway.",'n',1],
        ["Bring her a fish.","A fish for a bun. Now that's a language I speak.",'h',2],
        ["Your seat by the door.","I knew it!",'s',1]]}]},
      {steps:[{q:"If a fish could talk, what would it say?",m:'t',a:[
        ["\"Nice boots.\"","They are nice boots.",'b',2],
        ["\"Let me go.\"","I always do. Don't spread that around.",'d',2],
        ["\"Blub.\"","Finally, someone who knows fish.",'l',1]]}]}]}
};
