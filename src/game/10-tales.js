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
        ["\"Blub.\"","Finally, someone who knows fish.",'l',1]]}]}]},
  marta:{n:'Marta',col:'#f4a7b9',her:1,ch:[
    {steps:[
      {q:"Look at this. A note in my bun basket. So small, you need a pin to hold it.",m:'s',a:[
        ["What does it say?","\"More butter.\" Nothing else. More butter!",'s',1],
        ["Tiny fan mail!","Fan mail! Oh, I like you.",'b',2],
        ["Maybe it's a crumb.","I know my crumbs, dear.",'m',0]]},
      {q:"\"More butter\", it says. Twenty years I've baked these buns, and nobody ever said a word about butter.",m:'t',a:[
        ["Are they right?","I tried it at midnight. With more butter. Don't ask.",'b',2],
        ["Your buns are perfect.","You're sweet. And you have jam on your nose.",'h',1],
        ["I always thought so too.","And you tell me NOW?",'s',0]]},
      {q:"Who writes that small? Help me think.",m:'t',a:[
        ["Someone with tiny hands.","Pia's hands are sticky. The note is clean.",'t',1],
        ["The owl!","He's more of a meat pie man.",'l',1],
        ["Someone who loves buns.","Then it's someone nice. A bit rude, but nice.",'h',2]]}],
      end:["Tonight I'll put out a butter bun. With a plate. And a napkin. We'll see who comes.",'h']},
    {hi:["Good, it's you! I haven't told a soul.","Oh. Hello. The buns are over there."],steps:[
      {q:"The bun is gone! The napkin is folded! And there's a new note: \"Better. Fewer raisins.\"",m:'s',a:[
        ["Strict, but fair.","My grandmother was like that. I miss her rolling pin.",'h',2],
        ["How rude!","Isn't it? I couldn't sleep. So I baked.",'m',1],
        ["I don't like raisins either.","You too? This is a conspiracy!",'s',0]]},
      {q:"So last night I hid behind Gerald and waited.",m:'n',a:[
        ["Did you see someone?","I saw the bun move. All by itself. Along the floor.",'s',2],
        ["Behind a plant?","Gerald is very discreet.",'l',2],
        ["You need more sleep.","Bakers sleep in slices, dear.",'t',1]]},
      {q:"It rolled to the big root, and then it was gone. A whole bun!",m:'s',a:[
        ["A ghost with an appetite!","At least somebody finishes their plate.",'l',1],
        ["Is there a little door?","In the root? Now that you say it.",'t',2],
        ["You dreamed it.","And who ate my bun? The dream?",'m',0]]}],
      end:["Tomorrow I'm going to knock. With one finger. Very small.",'h']},
    {hi:["Shh. Sit. Act normal.","If you came to laugh, laugh quietly."],steps:[
      {q:"I knocked. And the door opened! Do you know who lives in there?",m:'s',a:[
        ["Herr Krümel!","You KNEW? Does everyone know but me?",'s',2],
        ["A very small baker?","Close. A very small critic.",'l',1],
        ["Your ghost?","With whiskers, dear. With whiskers.",'l',1]]},
      {q:"A mouse! With a little scarf. He looked at my apron and shook his head.",m:'d',a:[
        ["What's wrong with it?","Flour on the left side. He pointed at it.",'b',1],
        ["You talked to a mouse?","He did most of the talking.",'n',1],
        ["Did you scream?","He did. I said sorry with a biscuit.",'l',2]]},
      {q:"And on his wall, all my buns! Drawn! Every one since spring. With stars!",m:'b',a:[
        ["How many stars?","Mostly three. The cinnamon one has five. FIVE!",'l',2],
        ["He adores you.","Oh, stop it. Now I have flour in my eye.",'b',2],
        ["That's a bit creepy.","It's called a collection, dear.",'m',0]]}],
      end:["There's one empty frame on his wall. And he won't tell me what it's for.",'t']},
    {hi:["I've been baking since four. Don't sit on the tins!","Come in. I need every tongue I can get."],steps:[
      {q:"Something for that empty frame. Something I've never baked before. What would you make?",m:'t',a:[
        ["A cake like a little door.","With a handle! Out of marzipan!",'l',2],
        ["A giant cheese roll.","He has opinions about cheese. Strong ones. I like it.",'h',1],
        ["A bun without raisins.","Simple. Brave. He's going to cry.",'b',2]]},
      {q:"Pia asked what I'm doing. I said: taxes. I'm a terrible liar.",m:'b',a:[
        ["Taxes smell of vanilla?","That's what SHE said!",'s',2],
        ["Tell her, she's good at secrets.","She told me three on the way here.",'l',1],
        ["You shouldn't lie, Marta.","I know. I gave her a biscuit for it.",'d',1]]},
      {q:"But what if he doesn't like it? What if it's one star?",m:'d',a:[
        ["Then we eat it.","We. I like how you say that.",'b',2],
        ["Then he's wrong.","He's never wrong. That's the trouble.",'t',0],
        ["One is still a star.","Somebody should stitch that on a pillow.",'h',2]]}],
      end:["It's in the oven now. He's sitting in front of it. On his own tiny chair.",'s']},
    {hi:["Look at me. I'm shaking like a pudding!","You're late. But there's a piece left."],steps:[
      {by:[3,0],q:["He walked round the little door twice. Then he opened it. By the handle!",
          "He tapped the cheese roll with his spoon. Once. Twice. Then he closed his eyes.",
          "He took the bun in both paws. He turned it round. He smelled it for a very long time."],m:'s',a:[
        ["How many stars?","None! He put his pencil down and hugged my thumb.",'b',2],
        ["And then?","Then he ate all of it. It was bigger than he is.",'l',1],
        ["Did you burn it?","Bite your tongue, dear.",'m',0]]},
      {q:"And then he put a picture in the frame. Not the cake. A little stall, with my name on it.",m:'b',a:[
        ["Your own stall!","I only ever said that out loud once. To an empty café.",'b',2],
        ["He wants you to sell more.","He wants first pick in the morning. Clever mouse.",'l',1],
        ["Mice can't build stalls.","No. But they know people with hammers.",'t',1]]},
      {q:"So, if I had a stall one day. What would it say on the sign?",m:'t',a:[
        ["Marta & Mouse","He'll want to go first. We're going to argue.",'l',2],
        ["More Butter","HA! Yes. Oh, yes.",'l',2],
        ["Buns","Short. Like Otto on a Monday.",'n',1]]}],
      end:["One day. Not tomorrow. But I've started saving the good paper bags.",'h']}],
    small:[
      {if:f=>f.crop,steps:[{q:f=>f.crop.n+" "+f.crop.w+" on your stand! Do you know what I could bake with that?",m:'s',a:[
        ["Tell me!","No, no. If I start, we'll be here until Friday.",'l',2],
        ["Take a few.","You're a dear. I'll bring back something warm.",'b',2],
        ["Nothing sweet, I hope.","Everything is sweet if you believe in it.",'t',1]]}]},
      {if:f=>f.wet,steps:[{q:"Rain on a warm oven. Do you know a better smell?",m:'h',a:[
        ["Wet earth.","You gardeners. But yes, close second.",'h',2],
        ["Your buns.","Flatterer. Here, sit closer.",'b',2],
        ["Dry socks.","Hm! I can't argue with that.",'l',1]]}]},
      {if:f=>f.pet,steps:[{q:f=>"Your "+f.pet+" was at my window. Just sat there and looked at the cake.",m:'l',a:[
        ["Did it get any?","A crumb. Well. A slice of a crumb. Well. A slice.",'b',2],
        ["Please don't feed it!","Too late for that, dear.",'s',0],
        ["It has good taste.","The best! I said the same to it.",'h',2]]}]},
      {steps:[{q:"Be honest. Icing: too much, or not enough?",m:'t',a:[
        ["There is no too much.","Come here, let me look at you. Family.",'l',2],
        ["Less is fine.","Less? I'll pretend it was the wind talking.",'s',0],
        ["Ask the mouse.","I did. He's writing it down.",'l',2]]}]},
      {steps:[{q:"Otto ate a whole cake yesterday and said: \"Hm.\" What does \"Hm\" mean?",m:'t',a:[
        ["It means he loved it.","That's what I hoped. It was a long Hm.",'b',2],
        ["It means Hm.","Twenty years, and that's all I get.",'d',1],
        ["Bake it again and see.","And then he says \"Hm\" again! I can't wait.",'l',2]]}]},
      {steps:[{q:"My sourdough is called Harald. This morning he pushed his lid off.",m:'s',a:[
        ["Harald wants to see the world.","He'll see the oven. That's the world for a Harald.",'l',2],
        ["You name your dough?","You don't?",'t',1],
        ["Give him a bigger bowl.","That's what he wants! Never give in to a Harald.",'l',1]]}]}]},
  pia:{n:'Pia',col:'#ffd23f',her:1,ch:[
    {steps:[
      {q:"Gustav found a CROWN! A real one! It's round and shiny and it was in the mud!",m:'l',a:[
        ["Is he a king now?","That's what I asked him! He blinked. That means yes!",'l',2],
        ["Can I see it?","Only if you bow. Lower. Okay, that was good.",'h',1],
        ["It's probably rubbish.","Don't listen, Gustav!",'m',0]]},
      {q:"So now he needs a castle. What do frogs want in a castle?",m:'t',a:[
        ["A very big puddle.","A THRONE PUDDLE!",'l',2],
        ["Flies on a plate.","With a tiny fork! He won't use it, but it looks fancy.",'h',2],
        ["Frogs live in ponds.","A ROYAL pond. Obviously.",'m',0]]},
      {q:"And what am I? I found him first. Am I a princess?",m:'t',a:[
        ["You're the general.","GENERAL PIA! Everybody stand up straight!",'l',2],
        ["You're his best friend.","That's higher than princess, right? I think it's higher.",'b',2],
        ["You're nine.","Nine and a QUARTER.",'m',0]]}],
      end:["I have to go! He's making his first law today. I think it's about flies.",'h']},
    {hi:["General Pia reporting! You may sit.","The king remembers what you said."],steps:[
      {q:"First law: everybody has to hop on Tuesdays. Otto said no!",m:'s',a:[
        ["I'll hop.","Show me! Okay. Keep practising.",'h',2],
        ["And if I don't?","Then Gustav looks at you. For a really long time.",'t',1],
        ["Otto has bad knees.","Then he can hop with his hat!",'l',2]]},
      {q:"Second law: no croaking after bedtime. And then HE croaked! All night!",m:'m',a:[
        ["Kings do that.","That's so unfair. I love it.",'l',1],
        ["Did you write it down?","In my law book! He ate the page.",'s',2],
        ["Down with the king!","Shh! That's what the ducks say!",'s',0]]},
      {q:"The ducks don't want a king. They swim in a circle and don't let him in.",m:'d',a:[
        ["Poor Gustav.","He pretends he doesn't care. But he's greener than usual.",'d',2],
        ["Give the ducks a job.","Minister of Bread! You're a GENIUS!",'l',2],
        ["The ducks have a point.","Whose side are you ON?",'m',0]]}],
      end:["Tonight the ducks have a meeting under the jetty. I'm going to listen. With a straw.",'t']},
    {hi:["Get down! Don't look at the pond!","Fine, you can know it too. But don't tell the ducks."],steps:[
      {q:"I heard everything. They said \"quack\". Forty-one times.",m:'t',a:[
        ["That sounds serious.","I know! Thirty is normal!",'s',2],
        ["What does it mean?","I'm still learning duck. I know \"bread\" and \"not you\".",'n',1],
        ["Ducks always say that.","That's what they WANT you to think.",'m',0]]},
      {q:"They want the crown! They sent a letter on a lily pad. It was just mud. But ANGRY mud.",m:'s',a:[
        ["Give them the crown?","Never! Or maybe on weekends?",'t',1],
        ["Invite them to dinner.","With candles! Nobody can be angry at candles.",'h',2],
        ["Send mud back.","HAPPY mud! With a flower on it!",'l',2]]},
      {q:"So what do you cook for eleven ducks and one king?",m:'t',a:[
        ["Berry soup.","I know where ALL the berries are!",'l',2],
        ["Pretend bread.","Real bread is bad for ducks. Pretend bread is PERFECT.",'h',2],
        ["Nothing. Just dance.","A BALL! A ROYAL BALL!",'l',2]]}],
      end:["It's tomorrow! You have to wear something shiny. A spoon is okay.",'h']},
    {hi:["You came! Where's your spoon?","You can come in. But you stand at the back, next to Otto."],steps:[
      {by:[2,2],q:["The berry soup turned everybody purple. Even the ducks. ESPECIALLY the ducks.",
          "The pretend bread was so good that one duck pretended to be full.",
          "Everybody danced! Ducks can only turn left. It was a really big circle."],m:'l',a:[
        ["And Gustav?","He sat on a cake tin and waved. With the wrong leg.",'l',2],
        ["Who won?","It's a ball, nobody wins. Me. I won.",'h',1],
        ["Did Leon play?","All eleven verses! Two ducks cried!",'s',1]]},
      {q:"And then the smallest duck walked up to Gustav. All alone. And everybody went quiet.",m:'s',a:[
        ["What did it want?","Just to look at the crown. It could see its own face in it.",'b',2],
        ["Was there a fight?","No! Worse! FEELINGS!",'s',1],
        ["It bit him.","You don't know ducks at ALL.",'m',0]]},
      {q:"And Gustav took off his crown and put it on the little duck. It slipped right over its beak.",m:'b',a:[
        ["He's a good king.","The best one. He didn't even need a law for it.",'b',2],
        ["So the duck is king?","For one minute. It ordered snacks.",'l',1],
        ["Now he's just a frog.","He was always just a frog. That's what's so good about him.",'h',2]]}],
      end:["But when the crown slipped, it made a noise. It went DING.",'t']},
    {hi:["I know what it is! I KNOW WHAT IT IS!","I'm telling you first. Even though."],steps:[
      {q:"Crowns don't go ding. Right?",m:'t',a:[
        ["Never heard one do it.","EXACTLY!",'l',2],
        ["Maybe it's happy.","I thought so too! But no!",'h',2],
        ["Maybe it's broken.","It's not broken. It's BETTER.",'l',1]]},
      {q:"It's from a BICYCLE! It's the shiny top of a bell! It was never a crown at all!",m:'s',a:[
        ["Is Gustav sad?","He blinked twice. That means: I knew it all along.",'h',2],
        ["It was a crown for a while.","That's what Marta said. Then she had to blow her nose.",'b',2],
        ["So it was rubbish.","It's not rubbish, it's a PART!",'m',0]]},
      {q:"And then he pushed it over to me. With his nose. Because I'm saving up for a bike.",m:'b',a:[
        ["Now you have the first piece!","One bell! Now I only need all the rest of it!",'l',2],
        ["That's a real friend.","He gets the basket. In front. With a cushion.",'b',2],
        ["A bell is not a bike.","It's the part that goes DING. It's the BEST part.",'h',1]]}],
      end:["When I have my bike, we'll ride to where that mud comes from. There must be more in there!",'h']}],
    small:[
      {if:f=>f.fish,steps:[{q:f=>"You have "+f.fish+" fish in your bucket. Do they have names?",m:'s',a:[
        ["Not yet.","Can I? Can I? The first one is Kevin.",'l',2],
        ["They're all called Fish.","That's so sad. Hello, Fish. Hello, Fish.",'d',1],
        ["Don't get attached.","Too late. Kevin and I are friends now.",'m',0]]}]},
      {if:f=>f.pet,steps:[{q:f=>"I raced your "+f.pet+" yesterday. Guess who won!",m:'h',a:[
        ["You!","I let it think it was close.",'l',2],
        ["The other one.","It started too early! We're doing it again.",'m',1],
        ["Gustav.","HOW DID YOU KNOW?",'s',2]]}]},
      {if:f=>f.wet,steps:[{q:"It's raining! Do you know what that means?",m:'l',a:[
        ["Puddles!","PUDDLES! You're my favourite grown-up.",'l',2],
        ["Wet shoes.","That's what puddles are FOR.",'h',1],
        ["Frog weather.","Gustav says it's a holiday now.",'l',2]]}]},
      {steps:[{q:"Would you rather have wings or a tail?",m:'t',a:[
        ["Wings.","Me too! But then no jacket fits you.",'t',2],
        ["A tail.","And everybody can see when you're happy!",'l',2],
        ["Both!","You're a DRAGON!",'s',2]]}]},
      {steps:[{q:"I've got seven coins, two buttons and a tooth. What does a bike cost?",m:'t',a:[
        ["More than that.","What about TWO teeth?",'s',1],
        ["Whose tooth is it?","Mine! See? It whistles now.",'l',2],
        ["Keep the tooth.","Okay. It's my lucky one anyway.",'h',2]]}]},
      {steps:[{q:"Otto says the fish are asleep. How does he KNOW? They never close their eyes!",m:'s',a:[
        ["He sings them to sleep.","I'm going to ask him! Loudly!",'l',2],
        ["Maybe they snore.","Blub. Blub. Blub. You're right!",'h',2],
        ["Fish can't sleep.","Then they must be SO tired.",'d',1]]}]}]},
  leon:{n:'Leon',col:'#8fc05a',ch:[
    {steps:[
      {q:"Something terrible has happened. Somebody finished my song.",m:'d',a:[
        ["Is that bad?","It's GOOD. That's what's so terrible.",'d',2],
        ["Who was it?","A robin. This big. No training at all.",'m',1],
        ["Which song was that?","Which one? The one I play every single day!",'d',0]]},
      {q:"A year I've been stuck on the last line. La la la, hmm. And the robin goes: la la la, tiii.",m:'t',a:[
        ["Tiii is good.","I KNOW it's good.",'d',1],
        ["What did you have?","\"Potato\". It was only meant to hold the place.",'b',2],
        ["A whole year?","Art takes time. And naps.",'l',1]]},
      {q:"So what do I do now? Do I owe him money?",m:'t',a:[
        ["Play it together.","Leon and the Robin. No. The Robin and Leon. No.",'l',2],
        ["Pay him in crumbs.","I have so many crumbs!",'h',2],
        ["Say it was you.","He'd know. He has those eyes.",'m',0]]}],
      end:["I'm going back at dawn. Dawn! Do you know how early that is? I had to ask Marta.",'s']},
    {hi:["My favourite audience! Front row, please.","Ah. The critics are here."],steps:[
      {q:"So, dawn. It's pink. Did you know that? Nobody ever told me it's pink!",m:'s',a:[
        ["Every single day.","Every DAY? And nobody says anything?",'s',2],
        ["Was the robin there?","On my guitar. As if it was his.",'m',1],
        ["Write a song about it.","I did. It's called \"Pink\". It needs work.",'b',2]]},
      {q:"I give him a crumb, he gives me a note. One crumb, one note. He's strict.",m:'n',a:[
        ["How many notes are there?","Nineteen. I'm out of croissant.",'l',2],
        ["Clever bird.","Better at business than I ever was.",'h',1],
        ["He's cheating you.","I'd pay double, to be honest.",'b',1]]},
      {q:"But he always flies off before the end. Always the same way. Up through the wood.",m:'t',a:[
        ["Follow him!","In these shoes? Fine. In these shoes.",'h',2],
        ["Maybe he's shy.","The great ones always are. Look at me.",'b',1],
        ["Maybe you bored him.","Ouch. That's going into a song.",'d',0]]}],
      end:["Somebody up there is teaching him. I'm sure of it. Somebody with a better ear than mine.",'t']},
    {hi:["Look at my shoes. LOOK at them. Mud!","I'm telling this to the cat. You may listen."],steps:[
      {q:"I followed him through the whole wood. And then I heard my song. From behind a rock!",m:'s',a:[
        ["Who was it?","I didn't look! I hid! I'm an artist, not a hero.",'l',2],
        ["Did they sing well?","Whistled. Through a gap in the teeth. Beautiful.",'b',2],
        ["Were you lost?","Completely. I'm not proud of it.",'d',1]]},
      {q:"It was Kiko! Little Kiko, from the camp by the big fire. He was whistling my ending.",m:'l',a:[
        ["He made it up himself?","He hears me practise every day. From his side of the stream.",'b',2],
        ["Can he play guitar?","He held it upside down. It sounded better.",'l',2],
        ["You lost to a child?","And to a bird. Don't forget the bird.",'d',0]]},
      {q:"All this time I wanted listeners. And there he was, listening.",m:'d',a:[
        ["Your very first one.","And I was singing \"potato\" at him.",'b',2],
        ["Go and tell him.","What do you say to your biggest fan? I've never had one.",'t',1],
        ["That's only one.","One! That's one more than yesterday!",'h',1]]}],
      end:["I'm going to play for him. Properly. With washed hair and everything.",'h']},
    {hi:["Smell my hair. Lavender! I'm so nervous.","Not a word about the hair."],steps:[
      {q:"I asked Kiko to come on stage with me. And he asked: what is a stage?",m:'l',a:[
        ["What did you say?","A place where you're scared and happy at once. He said: ah, a tree.",'b',2],
        ["That's a good question.","I was up all night. I still don't know.",'t',2],
        ["Is he any good?","He's better than me. We don't say that out loud.",'m',1]]},
      {q:"But now the song needs a name. It belongs to two people and a bird.",m:'t',a:[
        ["\"Tiii\"","One word. Mysterious. I can see the poster.",'h',2],
        ["\"Potato\"","Well. That IS how it started.",'l',2],
        ["\"Dawn\"","Pink, early and a bit too much. Yes.",'b',2]]},
      {q:"And how many people will come? Say a number. A small one.",m:'d',a:[
        ["Five.","Five! That's my number. Don't play with me.",'b',2],
        ["Me, at least.","Then the front row is sold out.",'h',2],
        ["Is two okay?","Two is a couple. I can work with a couple.",'t',1]]}],
      end:["Tomorrow, when the lamps go on. If nobody comes, I'll say it was a rehearsal.",'n']},
    {hi:["Ask me. Go on. Ask me how it was!","You weren't going to ask, were you? I'll tell you anyway."],steps:[
      {by:[3,1],q:["We played \"Tiii\". And my voice cracked. Right on the best word.",
          "We played \"Potato\". I said the title, and somebody laughed. In a nice way.",
          "We played \"Dawn\". In the evening. Nobody minded."],m:'n',a:[
        ["And Kiko?","He whistled so loudly that the owl woke up.",'l',2],
        ["How many came?","I didn't dare to look. Not until the last line.",'t',1],
        ["And the robin?","Late. Like a real star.",'l',1]]},
      {q:"Then I looked up. Marta. Otto. Pia with a frog. Ida. And the owl. Do you know how many that is?",m:'b',a:[
        ["Five!","FIVE! And a frog!",'l',2],
        ["Six, with the frog.","The frog left early. He has his own career.",'l',2],
        ["Does the owl count?","The owl cried. The owl counts double.",'b',1]]},
      {q:"At the end it was so quiet. And then: tiii. From all of them.",m:'b',a:[
        ["I've got goosebumps.","Me too. I told everyone it was the wind.",'b',2],
        ["That's your song.","No. It's theirs now. That's the good part.",'h',2],
        ["Was it in tune?","Not even close. It was perfect.",'l',2]]}],
      end:["So what do you do when the only wish you had comes true? I think I need a second song.",'t']}],
    small:[
      {if:f=>f.wet,steps:[{q:"Hear that? The rain is playing in three-four time.",m:'h',a:[
        ["Dance, then.","In here? With my reputation? ...One round.",'l',2],
        ["It's just rain.","And I'm just a man with a guitar.",'d',0],
        ["The gutter is off-beat.","It is! Finally somebody else hears it!",'l',2]]}]},
      {if:f=>f.days>1,steps:[{q:f=>f.days+" days in a row in your garden. How do you do that? I can't even finish a sandwich.",m:'s',a:[
        ["One thing at a time.","One thing. Right. Which one?",'t',2],
        ["The plants wait for me.","Nobody waits for me but the bill.",'l',1],
        ["Finish the sandwich.","You're right. You're so right. It's from Friday, though.",'b',2]]}]},
      {if:f=>f.crop,steps:[{q:f=>"What rhymes with "+f.crop.w+"? I'm writing about your garden.",m:'t',a:[
        ["Nothing does.","That's what makes it art.",'h',1],
        ["Just hum that part.","Hmm hm hmm. Oh, that's better than the rest!",'l',2],
        ["Am I in the song?","Second verse. You have good hair in it.",'b',2]]}]},
      {steps:[{q:"I lost my guitar pick. Again. I'm playing with a button now.",m:'n',a:[
        ["How does it sound?","Like a coat, but in tune.",'l',2],
        ["Look in Ida's jar.","The lost and found! It's basically my wardrobe.",'l',2],
        ["Buy a new one.","With what? Applause?",'d',1]]}]},
      {steps:[{q:"Coffee number four. My left eye is singing.",m:'s',a:[
        ["Have some water.","Water. Interesting. Is that new?",'t',1],
        ["What is it singing?","Something with a lot of drums.",'l',2],
        ["Me too.","Then we're a band!",'l',2]]}]},
      {steps:[{q:"If you were an instrument, what would you be?",m:'t',a:[
        ["A drum.","Loud, honest, everybody follows you. Yes.",'h',2],
        ["A flute.","Quiet, but you always hear it. That's nice.",'b',2],
        ["The triangle.","One ding, and everyone remembers you.",'l',2]]}]}]},
  ida:{n:'Ida',col:'#a9c47f',her:1,ch:[
    {steps:[
      {q:"Do you know what nobody ever asks me? Who Puck was.",m:'n',a:[
        ["Who was Puck?","There! It's that easy. Sit down, dear.",'h',2],
        ["Isn't that you?","Do I look like a Puck? Don't answer that.",'l',1],
        ["I came for the cake.","Everybody does. That's why nobody knows.",'m',0]]},
      {q:"Puck was a sailor. One golden tooth, two left shoes. He built this bar from his own ship.",m:'t',a:[
        ["Where's the ship now?","It got smaller and smaller, and then it was a bar.",'l',2],
        ["Why two left shoes?","He lost the right ones at cards.",'l',2],
        ["That's not true.","Isn't it? My, you're quick.",'s',1]]},
      {q:"And every night he drank the same thing. Can you guess?",m:'n',a:[
        ["Rum.","Cocoa! With two spoons. One to stir, one for company.",'h',1],
        ["Cocoa.","How did you know that? With two spoons, too.",'s',2],
        ["Fish soup.","That's Otto, dear. You're mixing up my gentlemen.",'l',1]]}],
      end:["I still put out a cup for him when I close. And in the morning it's always empty.",'t']},
    {hi:["There you are. I polished your cup twice.","Ah, our little critic. Sit, I don't bite."],steps:[
      {q:"About Puck. I may have told you that he was a sailor.",m:'b',a:[
        ["With two left shoes.","You listened! Nobody listens. Well. He was a cat.",'l',2],
        ["He wasn't?","He was a cat. The shoes should have told you.",'l',1],
        ["I knew it.","You did. I saw your eyebrow. He was a cat.",'n',1]]},
      {q:"A black cat with a white tie. He walked in, sat down, looked at my apron, and I was hired.",m:'h',a:[
        ["What did he pay?","One mouse a month. I always gave it back.",'l',2],
        ["Cats can't hire people.","Then you've never worked for one.",'t',1],
        ["I'd like to work here too!","The board is right over there, dear.",'h',2]]},
      {q:"But somebody does drink that cocoa. This morning there was a feather in the saucer.",m:'s',a:[
        ["A feather?","Brown and soft. It smelled of cinnamon.",'t',2],
        ["So the cat ate a bird!","Goodness! What a mind you have.",'s',0],
        ["Maybe it was Gerald.","Gerald only drinks water. He's very strict.",'l',1]]}],
      end:["I put the feather behind the coffee machine. For luck. Or for evidence.",'t']},
    {hi:["Quick, before the next order. I found something.","You may look. With your hands behind your back."],steps:[
      {q:"I dusted over the door. And under all that dust there are letters. P, U, C, K.",m:'s',a:[
        ["You didn't carve them?","Me? I can't even cut a straight slice.",'b',2],
        ["That's the café's name.","Yes, dear. But I thought I had made it up!",'t',2],
        ["You should dust more.","Cheeky. And true.",'m',0]]},
      {q:"So he was here before me. Before the bar. Before the door was a door.",m:'t',a:[
        ["Then who is he?","All those stories, and the truth is: I don't know.",'d',2],
        ["So no sailor? No cat?","No. I'm sorry. The cat was quite good, though.",'b',1],
        ["You made it all up!","I decorated it, dear. Like a cake.",'l',1]]},
      {q:"Somebody sits in my café every night, and I've never met them. What would you do?",m:'t',a:[
        ["Leave a note.","On a napkin. That's how all good things start.",'h',2],
        ["Stay up and wait.","At my age one waits sitting down. But yes.",'n',2],
        ["Change the locks.","On a tree?",'l',0]]}],
      end:["Tonight I'm putting out two cups. Just in case he doesn't like to drink alone.",'b']},
    {hi:["I'm so glad it's you. I need steady hands today.","You're here. Good. I nearly told the spoons."],steps:[
      {by:[2,2],q:["I left a napkin: \"Who are you?\" And there's an answer on it. Written in cocoa!",
          "I stayed up. I fell asleep at two. And now there's something on my napkin. Written in cocoa!",
          "I didn't change the locks. I left a napkin. And he wrote on it. In cocoa!"],m:'s',a:[
        ["What does it say?","\"You snore.\" All these years, and that's all he says.",'l',2],
        ["Is it neat?","Very. And next to it there's a footprint. Three toes.",'t',2],
        ["He just spilled it.","He spilled it in letters, dear. It says that I snore.",'m',0]]},
      {q:"Three toes, a feather, and he's up all night. Who does that sound like?",m:'t',a:[
        ["Leon.","Leon has more toes than that. I hope.",'l',1],
        ["The owl over your door!","Oh. Oh my. I say good night to him every evening.",'s',2],
        ["A very odd sailor.","With two left claws! Wait. Claws. The OWL!",'s',1]]},
      {q:"The owl! And all that time I thought he was decoration.",m:'d',a:[
        ["He never left you.","No. He didn't, did he? Pass me that napkin.",'b',2],
        ["He must have laughed.","That sound at night! I thought it was the pipes!",'l',2],
        ["How do you miss an owl?","He slept when I was awake. It's easier than you think.",'n',1]]}],
      end:["Tonight the cocoa doesn't go on the counter. Tonight I'm taking the ladder.",'h']},
    {hi:["Sit down. This one is on the house.","Even you get a cup today. That's how happy I am."],steps:[
      {q:"I climbed up with two cups. And he moved over. Just a bit. As if he'd kept the place for me.",m:'b',a:[
        ["What did you talk about?","Nothing at all. He turns his head right round when he's shy.",'l',2],
        ["Weren't you scared?","Of the ladder, yes.",'l',1],
        ["He really drinks cocoa?","With two spoons. That part was true.",'h',2]]},
      {q:"I asked why he never said anything. And he just looked down at the tables. All of them.",m:'n',a:[
        ["He was listening.","Every evening. To everybody's stories.",'b',2],
        ["He was on duty.","The night shift! Somebody had to guard the sugar.",'l',2],
        ["He was hungry.","You're impossible. I did bring him a biscuit.",'l',1]]},
      {q:"So it was his café all along, and I'm the lady with the cake. What do I do with that?",m:'t',a:[
        ["Share it.","That's what he did. With me. And I never noticed.",'b',2],
        ["Ask him for a raise.","He pays in feathers. I have two now.",'l',2],
        ["Call it Café Ida.","No, no. It says Puck. It was always going to say Puck.",'h',1]]}],
      end:["Wave at him when you leave. He won't wave back. But he'll tell me about it.",'h']}],
    small:[
      {if:f=>f.wet,steps:[{q:"Rain on the leaves. That's my favourite record, and I don't even have to turn it over.",m:'h',a:[
        ["Play it louder.","I'll have a word with the clouds.",'l',2],
        ["I'm soaked.","Sit by the machine, dear. It purrs when it's warm.",'b',2],
        ["I prefer jazz.","So do I. Rain is jazz with fewer hats.",'l',2]]}]},
      {if:f=>f.crop,steps:[{q:f=>"I hear you have "+f.crop.n+" "+f.crop.w+" at home. Do they talk to you?",m:'t',a:[
        ["Only at night.","Vegetables! Always so dramatic.",'l',2],
        ["I talk to them.","Good. Gerald and I do an hour every morning.",'h',2],
        ["They're vegetables.","Hush. They can hear you from here.",'s',0]]}]},
      {if:f=>f.days>1,steps:[{q:f=>f.days+" days in a row among your flowers. And you still find the time to sit here. I like that.",m:'b',a:[
        ["You have the better cake.","Flowers are terrible at cake.",'l',2],
        ["I like it here.","And here likes you.",'b',2],
        ["I'm hiding from the weeds.","Stay as long as you need. I won't tell them.",'l',2]]}]},
      {steps:[{q:"Settle something for me. Does the milk go in first, or the tea?",m:'t',a:[
        ["The tea.","Good. You may stay.",'h',2],
        ["The milk.","I'm going to pretend I didn't hear that.",'s',0],
        ["Both at once.","With two hands! You'd be a danger to my floor.",'l',2]]}]},
      {steps:[{q:"I put a little cardamom in everything. People say: too much. What do you say?",m:'n',a:[
        ["More.","I knew you had taste the moment you came in.",'l',2],
        ["Even in the tea?","Especially in the tea.",'t',1],
        ["What's cardamom?","Oh, you poor thing. Open your mouth.",'s',1]]}]},
      {steps:[{q:"Somebody carved a heart under table two. With an L in it. I'm not asking who.",m:'n',a:[
        ["Is it Leon?","For whom, that's the question. Probably for his guitar.",'l',2],
        ["Leave it there.","I polish round it every evening.",'b',2],
        ["Rub it out!","Never! Hearts don't rub out, dear.",'m',0]]}]}]}
};
