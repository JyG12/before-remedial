
export const questions = [
  // ==========================================
  // CHAPTER 1 — AFTER SCHOOL
  // ==========================================

  // Q1 — The Invitation
  {
    id: "q1",
    chapter: 1,
    title: "The Invitation",

    story: "The school bell rings. You're packing your bag when your friend comes over to your table.",

    question: "Eh, want go Mama Shop?",

    image: "/scenes/q1.webp",

    options: [
      {
        id: "1A",
        text: "Let's go! I want eat cup noodles today.",
        core: {},
        secondary: {},
        nextQuestion: "q2a"
      },
      {
        id: "1B",
        text: "The rest coming anot? More people more fun leh.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "q2b"
      },
      {
        id: "1C",
        text: "The clock spoil, what time is it now? Later my mother scold me for going home too late.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "q2c"
      },
      {
        id: "1D",
        text: "Ok can, but I don't want to walk the usual route leh. That time Jessica say she cut through don't know where, we go explore later.",
        core: { A: 1, P: 1 },
        secondary: { BOL: 1 },
        nextQuestion: "q2d"
      }
    ]
  },

  // Q2A — Lost Water Bottle
  {
    id: "q2a",
    chapter: 1,
    title: "Lost Water Bottle",

    story: "Just as you're about to leave school, your friend starts rummaging through his bag frantically.",

    question: "Eh, I lost my water bottle!",

    image: "/scenes/q2a.webp",

    options: [
      {
        id: "2AA",
        text: "When was the last time you saw it?",
        core: { L: 1 },
        secondary: { OBS: 1 },
        nextQuestion: "q3"
      },
      {
        id: "2AB",
        text: "Is it under your table?",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2AC",
        text: "You go up check, I wait here for you.",
        core: {},
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2AD",
        text: "Let's go your classroom and check.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q3"
      }
    ]
  },

  // Q2B — Just the Two of Us
  {
    id: "q2b",
    chapter: 1,
    title: "Just the Two of Us",

    story: "Just the two of us, the rest of them got math remedial today.",

    question: "How do you feel about that?",

    image: "/scenes/q2b.webp",

    options: [
      {
        id: "2BA",
        text: "Wah sian, why they got remedial.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2BB",
        text: "Even better! We can take our own time to explore.",
        core: { A: 1, P: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2BC",
        text: "As long as I get to eat my cup noodles can already.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2BD",
        text: "Very good, finally peace and quiet.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "q3"
      }
    ]
  },

  // Q2C — Checking the Time
  {
    id: "q2c",
    chapter: 1,
    title: "Checking the Time",

    story: "Your friend looks at his watch and says,\n\n\"1.30pm only. Still quite early what, let's go for a while.\"",

    question: "What's your plan for the afternoon?",

    image: "/scenes/q2c.webp",

    options: [
      {
        id: "2CA",
        text: "Buy our stuff, then go home and finish my homework.",
        core: { G: 1, S: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2CB",
        text: "Let's plan what to buy first. Later got not enough money.",
        core: { L: 1, S: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2CC",
        text: "Ya sia, now still quite early, can go playground later.",
        core: { P: 1 },
        secondary: { PLA: 1 },
        nextQuestion: "q3"
      }
    ]
  },

  // Q2D — A Different Route
  {
    id: "q2d",
    chapter: 1,
    title: "A Different Route",

    story: "You take a turn you've never taken before and find yourself somewhere between a few old HDB blocks.",

    question: "Which way should we go?",

    image: "/scenes/q2d.webp",

    options: [
      {
        id: "2DA",
        text: "Follow the sheltered walkway, should be safer.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2DB",
        text: "Let's follow the other school kids and see where they are going first.",
        core: { A: 1 },
        secondary: { OBS: 1 },
        nextQuestion: "q3"
      },
      {
        id: "2DC",
        text: "Wait, let me figure out where we are first.",
        core: { L: 1, S: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2DD",
        text: "Let's walk that small passageway, maybe got shortcut.",
        core: { A: 1, P: 1 },
        secondary: { BOL: 1 },
        nextQuestion: "q3"
      }
    ]
  },

 
  // ==========================================
  // CHAPTER 2 — THE VOID DECK
  // ==========================================

  // Q3 — The Void Deck (Shared)
  {
    id: "q3",
    chapter: 2,
    title: "The Void Deck",

    // Opening narration depends on the player's
    // previous answer in Chapter 1.

    storyVariants: {

      // Q2A — Lost Water Bottle

      "2AA": "Your friend suddenly remembers leaving his water bottle under his table. After retrieving it, the two of you leave school and take your usual route through the void deck.",

      "2AB": "'OH YA HOR, maybe it is!' Your friend runs back to his classroom and finds his water bottle under his table. The two of you hurry towards the Mama Shop, passing through a nearby void deck.",

      "2AC": "A few minutes later, you see your friend coming back with his water bottle. The two of you continue your journey to the Mama Shop, past the usual void deck.",

      "2AD": "The two of you head back to his classroom and eventually find his water bottle under his table. After leaving school, the two of you take the usual route through the void deck.",


      // Q2B — Just the Two of Us

      "2BA": "Looks like it's just the two of you today. You grab your bag and leave school together with your friend, heading towards the void deck.",

      "2BB": "The two of you wander around the neighbourhood. You hear a commotion coming from the nearby void deck and decide to take a closer look.",

      "2BC": "The two of you debate which cup noodle flavour is the nicest as you take your usual route through the void deck.",

      "2BD": "You enjoy the peaceful walk away from the noisy school crowd. Just as you pass the void deck, the silence is interrupted by a group of kids shouting.",


      // Q2C — Checking the Time

      "2CA": "You decide not to take too long at the Mama Shop and start making your way there, passing by a void deck.",

      "2CB": "The two of you discuss what you can buy with your pocket money as you walk through the void deck on the way to the Mama Shop.",

      "2CC": "You happily make your way towards the Mama Shop, excited to go to the playground afterwards. As you pass by a void deck, something catches your attention.",


      // Q2D — A Different Route

      "2DA": "You follow the sheltered walkway, which eventually leads you to the void deck of another HDB block.",

      "2DB": "You follow the school kids and watch them stop at a nearby void deck. 'What are they doing?' you ask.",

      "2DC": "After looking at the block numbers, you finally recognise where you are. You realise you can reach the Mama Shop by cutting through a few void decks. As you cut through a void deck, something catches your attention.",

      "2DD": "You squeeze through the narrow passageway between two blocks. To your surprise, it leads straight to a void deck. 'Eh, really got shortcut sia!' you yell in excitement."
    },

// At the void deck now, country eraser

    // Shared story shown after the opening narration

    story: "You notice a group of school kids crowding around a stone table.\n\nYou hear someone shouting, \"EH! YOUR ERASER OUT ALREADY!\"\n\nYour friend turns to you.",

    question: "Eh, they're playing country eraser! Wanna go see?",

    image: "/scenes/q3.webp",

    options: [
  {
    id: "3A",
    text: "YESSSS! Let's go challenge them!",
    core: { E: 1, A: 1 },
    secondary: { BOL: 1 },
    nextQuestion: "q4a"
  },
  {
    id: "3B",
    text: "OKAY! Let's watch from the side.",
    core: { I: 1 },
    secondary: {},
    nextQuestion: "q4b"
  },
  {
    id: "3C",
    text: "OMG, I used to collect country erasers too! Let's go see.",
    core: {},
    secondary: { SEN: 1 },
    nextQuestion: "q4c"
  },
  {
    id: "3D",
    text: "Later they chase us away how? They don't even know us.",
    core: { G: 1 },
    secondary: {},
    nextQuestion: "q4d"
  }
    ]
  },

  {
    id: "q4a",
    chapter: 2,
    title: "Join the Competition",
    story: "You and your friend go up to the table. One of them slides an eraser over to you.",
    question: "Eh, y’all know how to play?",
    image: "/scenes/q4a.webp",
    options: [
      {
        id: "4AA",
        text: "Of course! Who here is the best at this game?",
        core: {},
        secondary: { BOL: 1 },
        nextQuestion: "q5"
      },
      {
        id: "4AB",
        text: "Wait ah, let me practise a few flips first, then we start.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "q5"
      },
      {
        id: "4AC",
        text: "Can play 2v2? Me and my friend one team, versus you and your friend. Each person one eraser each.",
        core: {},
        secondary: { CRE: 1 },
        nextQuestion: "q5"
      },
      {
        id: "4AD",
        text: "We know how to play! Can me and my friend play one round each?",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q5"
      }
    ]
  },
  {
    id: "q4b",
    chapter: 2,
    title: "Watch from the Side",
    story: "You and your friend stand at the end of the table. One kid flips his eraser right off the edge again.",
    question: "AIYO, why my eraser always fly out one? I don’t want to play already lah.",
    image: "/scenes/q4b.webp",
    options: [
      {
        id: "4BA",
        text: "Pick up his eraser. “Just try again, you almost won.”",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q5"
      },
      {
        id: "4BB",
        text: "You’re pushing your eraser too hard, try flicking the corner.",
        core: { L: 1 },
        secondary: { OBS: 1 },
        nextQuestion: "q5"
      },
      {
        id: "4BC",
        text: "Aiya, you don’t know how to play lah. Come let me show you.",
        core: {},
        secondary: { BOL: 1 },
        nextQuestion: "q5"
      },
      {
        id: "4BD",
        text: "Stay quiet beside my friend and keep watching as they start the next round.",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "q4c",
    chapter: 2,
    title: "Look Through the Collection",
    story: "One kid opens his pencil case full of country erasers. Your friend looks over your shoulder.",
    question: "Wah, so many. Which one you collect last time?",
    image: "/scenes/q4c.webp",
    options: [
      {
        id: "4CA",
        text: "Only the ones that look nice.",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      },
      {
        id: "4CB",
        text: "I keep everything. I got a list so I know which ones I still need to collect.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "q5"
      },
      {
        id: "4CC",
        text: "I anyhow collect one. Whatever I get, I just keep. I don’t even know what I have.",
        core: { P: 1 },
        secondary: {},
        nextQuestion: "q5"
      },
      {
        id: "4CD",
        text: "I always buy blank erasers and draw my own 'flags'.",
        core: {},
        secondary: { CRE: 1 },
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "q4d",
    chapter: 2,
    title: "Head to the Playground",
    story: "Your friend shrugs. “Ugh, okay fine. The playground there got no one, let's go!” The two of you head over.",
    question: "What will you ask your friend first?",
    image: "/scenes/q4d.webp",
    options: [
      {
        id: "4DA",
        text: "Let's sit on the swing and talk.",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      },
      {
        id: "4DB",
        text: "Let’s see who can climb up faster!",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "q5"
      },
      {
        id: "4DC",
        text: "Let’s make our own obstacle course. Can touch this bar and that step only ah. You lose if you step on the sand!",
        core: {},
        secondary: { CRE: 1 },
        nextQuestion: "q5"
      },
      {
        id: "4DD",
        text: "What you want to do? You can choose.",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "q5",
    chapter: 3,
    title: "The Sudden Downpour",
    storyVariants: {
      "4AA": "You finish the round against the kid everyone points at, slide the borrowed eraser back, and head to the edge of the void deck with your friend.",
      "4AB": "Your first flip barely moves. The third one finally goes over. You hand the eraser back and follow your friend to the edge of the void deck.",
      "4AC": "You and your friend take turns with the same eraser. After the round, you return it and head towards the open path.",
      "4AD": "Your friend takes a turn and hands the eraser back. He catches up with you at the edge of the void deck.",
      "4BA": "The kid takes the eraser from you and gives it one more go. You and your friend reach the edge of the void deck as he lines up his next flip.",
      "4BB": "He flicks the corner. This time the eraser stays on the table. You hear him go, “EH, CAN LEH!” as you and your friend reach the edge of the void deck.",
      "4BC": "He slides the eraser over. You show him one flip, push it back, and walk with your friend to the edge of the void deck.",
      "4BD": "You stay beside your friend for the first flip of the next round. Then he nudges you, and the two of you head towards the open path.",
      "4CA": "You point out your favourite flag. Your friend picks another, and you’re still arguing over which one is nicer when you reach the edge of the void deck.",
      "4CB": "The kid digs through his pencil case for one you’re missing. He shakes his head and zips it up as you and your friend head towards the open path.",
      "4CC": "Your friend points at a flag. “You got this one?” You’re still trying to remember when the two of you reach the open path.",
      "4CD": "Your friend asks what you draw on yours. You’re still describing your favourite flag when you reach the edge of the void deck.",
      "4DA": "You sit side by side on the swings, dragging your shoes through the sand as you talk.",
      "4DB": "Your friend slaps the top bar. “I win!” You’re still halfway up.",
      "4DC": "Your friend clears the first jump, misses the next step, and lands right in the sand. “OUT!”",
      "4DD": "Your friend picks the slide. He’s halfway down when you step onto the first rung."
    },
    story: "Suddenly, a drop of water lands on your arm. 'Where is it coming from?' You ask as you look up at the sky. Then another drop hits your shoe. Before you can say anything, the rain comes down all at once. Your friend points to a sheltered walkway across the open path.",
    question: "Eh where should we go?",
    image: "/scenes/q5.webp",
    options: [
      {
        id: "5A",
        text: "Let’s wait under the block for five minutes. If the rain gets lighter, then we cross.",
        core: { G: 1, S: 1 },
        secondary: {},
        nextQuestion: "q6"
      },
      {
        id: "5B",
        text: "Let's run to that shelter. Ready? Set, GO!",
        core: { P: 1 },
        secondary: {},
        nextQuestion: "q6"
      },
      {
        id: "5C",
        text: "Zip up your bag first, later your book all wet.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q6"
      }
    ]
  },

  {
    id: "q6",
    chapter: 3,
    title: "The Mama Shop",
    storyVariants: {
      "5A": "You and your friend wait under the block until the rain becomes lighter. He points across the path. “Eh, got light over there.” You cross together and duck into the sheltered walkway.",
      "5B": "“GO!” You both sprint across the path. Your friend lands right in a puddle and skids to a stop under the shelter. “Walao, my socks.”",
      "5C": "Your friend pulls his bag around and zips it up just before the rain gets heavier. You point him towards the sheltered walkway and the two of you run across."
    },
    story: "The walkway bends around the block. At the end, a string of snack packets hangs beside an open doorway. You can see jars of sweets and a stack of cup noodles inside. Your friend slows down.",
    question: "Wait what, since when here got Mama Shop?",
    image: "/scenes/q6.webp",
    options: [
      {
        id: "6A",
        text: "Dunno leh, never see before. Let’s go see what they sell.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "q7"
      },
      {
        id: "6B",
        text: "Uncle! Shop open ah?",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "q7"
      },
      {
        id: "6C",
        text: "Wait let's see the sign first, maybe got write shop name.",
        core: {},
        secondary: { OBS: 1 },
        nextQuestion: "q7"
      },
      {
        id: "6D",
        text: "You want to go in and see? If not we can wait here until the rain stops.",
        core: { H: 1 },
        secondary: {},
        nextQuestion: "q7"
      }
    ]
  },

  {
    id: "q7",
    chapter: 3,
    title: "The Shop Uncle",
    storyVariants: {
      "6A": "You and your friend step inside. You’re looking at a jar of Ice Gems when a stool scrapes behind the counter. An uncle stands up and puts down his newspaper.",
      "6B": "“Open lah, come in!” An uncle leans over the counter and waves you both in. Your friend wipes his shoes on the little mat by the door.",
      "6C": "You look up. Someone has painted MAMA SHOP on a piece of wood. You’re looking for a name underneath when an uncle pokes his head out. “Looking for anything?”",
      "6D": "“Wait here awhile lah,” your friend says. The wind blows so hard that rain sweeps into the sheltered walkway and wets both your uniforms. An uncle pokes his head out and said, “Come stand inside lah. Here dry.” Your friend nods and both of you step in."
    },
    story: "The uncle slides a folded towel across the counter. You pass it to your friend after drying yourself. When you look up, the uncle is already reaching for a cup of noodles.",
    question: "Cup noodles, right? $2.",
    image: "/scenes/q7.webp",
    options: [
      {
        id: "7A",
        text: "Eh uncle, how you know? You see us before ah?",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "q8"
      },
      {
        id: "7B",
        text: "Wait, $2 is with hot water or without?",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q8"
      },
      {
        id: "7C",
        text: "Uncle, can we look around first? I wait for my friend to choose what he want.",
        core: { H: 1 },
        secondary: {},
        nextQuestion: "q8"
      },
      {
        id: "7D",
        text: "Let’s look around ourselves first. I wanna take my time.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "q8"
      }
    ]
  },

  {
    id: "q8",
    chapter: 3,
    title: "The Bottom Shelf",
    storyVariants: {
      "7A": "“Lucky guess lah”, the uncle says. Your friend gives you a look, then tugs your sleeve. “Eh, come see this.”",
      "7B": "“With lah. If you want, I can pour for you.” The uncle leaves the cup unopened on the counter while your friend waves you over to the bottom shelf.",
      "7C": "“Can, take your time.” Your friend walks past the snacks, then squats in front of the bottom shelf. “Eh, got toys also.”",
      "7D": "You spot a row of country erasers on the bottom shelf. You nudge your friend and point them out. He crouches beside you."
    },
    story: "Beside the erasers are a few yo-yos, a rainbow spring, and a little tin marked 20¢ EACH. Your friend lifts the lid. It’s full of marbles. He rolls a blue one into his palm and holds it up to the light.",
    question: "Are you getting anything from here?",
    image: "/scenes/q8.webp",
    options: [
      {
        id: "8A",
        text: "I kinda miss playing country eraser, maybe I will get one.",
        core: {},
        secondary: { SEN: 1 },
        nextQuestion: "q9"
      },
      {
        id: "8B",
        text: "Eh, I never play with this before. Uncle! Can show us how?",
        core: { A: 1, E: 1 },
        secondary: {},
        nextQuestion: "q9"
      },
      {
        id: "8C",
        text: "Wait, I only got $2. Let me add up both choices and see which one more worth it.",
        core: { S: 1, L: 1 },
        secondary: {},
        nextQuestion: "q9"
      },
      {
        id: "8D",
        text: "Eh, what if we buy some marbles and erasers, then stand the erasers up, and see who can knock down more erasers. You want?",
        core: { P: 1 },
        secondary: { CRE: 1, PLA: 1 },
        nextQuestion: "q9"
      }
    ]
  },

  {
    id: "q9",
    chapter: 3,
    title: "The Mystery Bag",
    storyVariants: {
      "8A": "You pick an eraser and put it on the counter. Your friend also picks one and brings it to the counter, “I scared FOMO if I don't get one also.”",
      "8B": "The uncle takes the spring and tips it from one hand into the other. It makes a soft clacking sound. Your friend holds out his hands. “Uncle, my turn!!”",
      "8C": "You turn a few things over to check the price stickers. A marble is 20¢, an eraser is 30¢, and the spring is $1.50. Altogether, exactly $2.",
      "8D": "“Can! I bet I can knock down more than you,” your friend says. He turns to the uncle. “Uncle, can we try first before we buy?” The uncle clears a space on the counter. You stand three erasers up, flick a marble, and knock two down. Your friend grabs another marble. “Eh, my turn!”"
    },
    story: "The uncle reaches under the counter and puts a small brown paper bag on the counter, beside your items.\n\n“This mystery bag $2. You buy one, I give you one item for free, want or not?”\n\nYour friend leans over. “Then inside got what?”\n\nThe uncle taps the bag. “Ask so much, you open then you will know lah.”",
    question: "Do you buy the mystery bag?",
    image: "/scenes/q9.webp",
    options: [
      {
        id: "9A",
        text: "Aiya, $2 only. I want to see what’s inside. Uncle, I take one!",
        core: { A: 1, P: 1 },
        secondary: {},
        nextQuestion: "q10"
      },
      {
        id: "9B",
        text: "I’ll stick to what I picked already lah. Just nice within my $2.",
        core: { G: 1, S: 1 },
        secondary: {},
        nextQuestion: "q10"
      },
      {
        id: "9C",
        text: "You want to get one bag each? Then we can open together. If I get something you like and you get someting I like, we can swap. Onz?",
        core: { H: 1 },
        secondary: {},
        nextQuestion: "q10"
      },
      {
        id: "9D",
        text: "Wait uncle, is it only got one thing inside or many things? How I know if it's worth $2?",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q10"
      }
    ]
  },

  {
    id: "q10",
    chapter: 3,
    title: "Open Outside",
    storyVariants: {
      "9A": "You put your $2 on the counter. The uncle hands you the paper bag and tells you to pick one free item. As you grab your schoolbag, he says, “Open outside ah.”",
      "9B": "The uncle rings up the things you chose. While you pack your things, he pushes a mystery bag across the counter. “This one I give you lah. Open outside.”",
      "9C": "“Onz. Uncle, two bags!” Your friend puts his $2 down next to yours. You each pick a free item, and the uncle hands you a bag each. “Open together outside ah.”",
      "9D": "“One thing inside, plus one free item you choose. Worth it or not, you tell me after you open.” You choose the cup noodles and slide your $2 across. The uncle hands you the bag and says, “Open outside ah.”"
    },
    story: "By the time you reach the end of the walkway, the rain has stopped. You hear someone shout from the void deck, “EH! YOUR ERASER OUT ALREADY!”\n\nYour friend stops. “Wait, you hear that just now also, right?”\n\nYou turn back. Where the shop door was, there’s just a wall. Your friend walks back a few steps and puts his hand against it. You can still feel the paper bag crinkling in your hand.",
    revealStoryVariants: {
      "9C": "Your friend opens his bag at the same time. “Eh, mine different from yours. You still want to swap anot?”"
    },
    image: "/scenes/q10.webp",
    options: [
      {
        id: "10A",
        text: "Open my mystery bag",
        core: {},
        secondary: {},
        nextQuestion: "reveal"
      }
    ]
  }
];


