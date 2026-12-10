// Story choices, route-specific narration, and provisional personality scores.
export const mamaShopAdventure = [
  {
    id: "q1",
    chapter: 1,
    type: "question",
    title: "Friday afternoon",
    illustration: {
      src: "/scenes/friday-classroom-v3.png",
      alt: "Singapore primary school classroom after the bell",
      width: 1536,
      height: 1024,
    },
    story: "The last bell rings at one. It's finally Friday! You have two hours before remedial starts. As you pack your bag, your mind’s already on the weekend.",
    question: "What are you planning to do this weekend?",
    options: [
      {
        id: "1A",
        text: "Ask my classmates to hang out together, including the quiet kid.",
        core: { E: 1, H: 1 },
        secondary: {},
        nextQuestion: "q2"
      },
      {
        id: "1B",
        text: "Have some time to myself and play my favourite game.",
        core: { I: 1, G: 1 },
        secondary: {},
        nextQuestion: "q2"
      },
      {
        id: "1C",
        text: "Go somewhere new to explore. I’ll decide where when I wake up.",
        core: { A: 1, P: 1 },
        secondary: {},
        nextQuestion: "q2"
      },
      {
        id: "1D",
        text: "Finish the homework that’s due first, then see how much time I have left.",
        core: { L: 1, S: 1 },
        secondary: {},
        nextQuestion: "q2"
      }
    ]
  },

  {
    id: "q2",
    chapter: 2,
    type: "question",
    title: "Where to?",
    illustration: {
      src: "/scenes/where-to.png",
      alt: "Your friend looks back at you from the classroom doorway.",
      width: 1536,
      height: 1024,
    },
    story: "Your friend catches you at the classroom door. “Got two hours before our remedial start, wanna go somewhere?”",
    question: "Where should you go?",
    options: [
      {
        id: "2A",
        text: "Go to the Mama Shop to get my usual.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "q3a"
      },
      {
        id: "2B",
        text: "Go to the playground to play and chit-chat.",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "q3b"
      },
      {
        id: "2C",
        text: "Walk around the neighbourhood and see what we can find.",
        core: { A: 1, P: 1 },
        secondary: {},
        nextQuestion: "q3c"
      },
      {
        id: "2D",
        text: "Go to the nearby shopping centre to blow aircon. It's the nearest so only need to leave 10 mins before remedial starts.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "q3d"
      }
    ]
  },

  {
    id: "q3a",
    chapter: 2,
    type: "question",
    title: "Browsing",
    illustration: {
      src: "/scenes/mama-shop-browsing-v2.png",
      alt: "Auntie lifts a bag of ice gem biscuits out of a delivery box at the Mama Shop.",
      width: 1536,
      height: 1024,
    },
    story: "You arrive at your usual Mama Shop. You see Auntie unpacking a box of snacks.",
    question: "What catches your attention?",
    options: [
      {
        id: "3AA",
        text: "New snacks that I've never seen before.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "q4a"
      },
      {
        id: "3AB",
        text: "My usual favourites.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "q4a"
      },
      {
        id: "3AC",
        text: "Auntie’s hands. I notice the little creases on her knuckles as she lifts a bag of biscuits out of the box.",
        core: {},
        secondary: { OBS: 1 },
        nextQuestion: "q4a"
      },
      {
        id: "3AD",
        text: "Whatever my friend seems excited about.",
        core: {},
        secondary: { THO: 1 },
        nextQuestion: "q4a"
      }
    ]
  },

  {
    id: "q4a",
    chapter: 2,
    type: "question",
    title: "Five Stones",
    illustration: {
      src: "/scenes/five-stones-tray.png",
      alt: "Your friend lifts a duck-print cloth beanbag from Auntie’s five-stones tray.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "3AA": "You turn one of the new snack packets over to see what flavour it is.",
      "3AB": "You spot your usual favourites on the shelf where Auntie always keeps them.",
      "3AC": "Auntie sets the bag of biscuits beside the box, then reaches under the counter.",
      "3AD": "You go over to see what item your friend is excited over."
    },
    story: "Auntie sets a tray of five-stones sets on the counter. One set is made from scraps of different fabrics. There’s a shirt pocket on one piece and half a tiny duck on another. Your friend picks up the piece with the duck print.",
    question: "What’s your first instinct?",
    options: [
      {
        id: "4AA",
        text: "See if I can still catch the stones on the back of my hand.",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "from-shop"
      },
      {
        id: "4AB",
        text: "Look for a set like the one I used to play with at recess.",
        core: {},
        secondary: { SEN: 1 },
        nextQuestion: "from-shop"
      },
      {
        id: "4AC",
        text: "Try putting the pieces together to see what the original fabric might have looked like.",
        core: {},
        secondary: { CRE: 1 },
        nextQuestion: "from-shop"
      },
      {
        id: "4AD",
        text: "Ask Auntie if she made them herself.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "from-shop"
      }
    ]
  },

  {
    id: "q3b",
    chapter: 2,
    type: "question",
    title: "Playground activities",
    illustration: {
      src: "/scenes/playground-activities.png",
      alt: "Your friend gestures towards the playground, where children play catching beside the empty swings, seesaw, and climbing net.",
      width: 1536,
      height: 1024,
    },
    story: "A few kids are playing catching at the playground. The swings and seesaw are empty, and there’s a tall rope net next to the slide.",
    question: "What do you feel like doing?",
    options: [
      {
        id: "3BA",
        text: "Ask the other kids if I can join them to play catching.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "q4b"
      },
      {
        id: "3BB",
        text: "Try the rope net. I’ve never climbed one that high before.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "q4b"
      },
      {
        id: "3BC",
        text: "Sit on the swing and chat with my friend.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "q4b"
      },
      {
        id: "3BD",
        text: "See if my friend and I can balance the seesaw with both our feet off the ground.",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "q4b"
      }
    ]
  },

  {
    id: "q4b",
    chapter: 2,
    type: "question",
    title: "Country erasers",
    illustration: {
      src: "/scenes/country-erasers-v2.png",
      alt: "Your friend leans in to watch an eraser flip at the stone table while another kid invites you to join.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "3BA": "You join for one round of catching. When everyone stops to catch their breath, you spot another group by the stone table.",
      "3BB": "From the top of the rope net, you spot a few kids gathered around a stone table. Curious, you walk towards them.",
      "3BC": "You and your friend slow your swings when you hear cheering from the stone table.",
      "3BD": "The seesaw stays level for about a second before your friend’s side drops. As you hop off, you hear a cheer from the stone table."
    },
    story: "A group of children nearby are playing country erasers. One of them notices you watching and asks if you want to play.",
    options: [
      {
        id: "4BA",
        text: "Ask if we can play two against two so my friend and I can join together.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "from-playground"
      },
      {
        id: "4BB",
        text: "Offer to keep score so everyone knows whose turn is next.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "from-playground"
      },
      {
        id: "4BC",
        text: "Challenge the kid who won the last round.",
        core: { P:1 },
        secondary: { BOL: 1 },
        nextQuestion: "from-playground"
      },
      {
        id: "4BD",
        text: "Ask the kid at the end of the table to play with me since everyone else has already had a turn.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "from-playground"
      }
    ]
  },

  {
    id: "q3c",
    chapter: 2,
    type: "question",
    title: "Sleeping cat",
    illustration: {
      src: "/scenes/sleeping-cat-black-shoes.png",
      alt: "Your friend kneels beside a bench while a ginger-and-white cat sleeps underneath it.",
      width: 1536,
      height: 1024,
    },
    story: "While wandering around the neighbourhood, you spot a cat sleeping under a bench.\n\nYour friend kneels down and tries to get its attention, but the cat doesn't seem interested.",
    options: [
      {
        id: "3CA",
        text: "Hold out my hand. If the cat leans in, I’ll give it a little pat.",
        core: {},
        secondary: { OBS: 1 },
        nextQuestion: "q4c"
      },
      {
        id: "3CB",
        text: "Let's give it a name.",
        core: {},
        secondary: { CRE: 1 },
        nextQuestion: "q4c"
      },
      {
        id: "3CC",
        text: "Take a photo. This cat looks like the cat that used to hang around my block.",
        core: {},
        secondary: { SEN: 1 },
        nextQuestion: "q4c"
      },
      {
        id: "3CD",
        text: "Leave it alone. It's clearly enjoying its nap.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q4c"
      }
    ]
  },

  {
    id: "q4c",
    chapter: 2,
    type: "question",
    title: "Follow the cat",
    illustration: {
      src: "/scenes/follow-the-cat-black-shoes.png",
      alt: "Your friend looks back at you as the ginger-and-white cat heads toward the next block.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "3CA": "The cat sniffs your hand and leans into it. You give it a quick pat behind the ears.",
      "3CB": "You try out a name. The cat gives no indication that it approves.",
      "3CC": "You take a photo from where you're standing. One of its ears twitches.",
      "3CD": "You decide to leave the cat alone and continue walking with your friend."
    },
    story: "The cat eventually gets up, stretches and walks towards a block you've never been to before.\n\nYour friend wants to follow it.",
    question: "What will you do?",
    options: [
      {
        id: "4CA",
        text: "Follow along. Maybe it'll lead us somewhere interesting.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "from-neighbourhood"
      },
      {
        id: "4CB",
        text: "Are we seriously following a cat?",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "from-neighbourhood"
      },
      {
        id: "4CC",
        text: "Ask the uncle clearing the rubbish where the cat usually goes.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "from-neighbourhood"
      },
      {
        id: "4CD",
        text: "Let the cat go. It’s probably had enough of us.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "from-neighbourhood"
      }
    ]
  },

  {
    id: "q3d",
    chapter: 2,
    type: "question",
    title: "Shopping",
    illustration: {
      src: "/scenes/shopping-v3.png",
      alt: "Your friend looks back at you inside the shopping centre, with the TIMEZONE arcade, red POPULAR storefront, and library entry gates ahead.",
      width: 1536,
      height: 1024,
    },
    story: "You step into the shopping centre and feel the cool air. So shiok.",
    question: "Where do you go first?",
    options: [
      {
        id: "3DA",
        text: "The arcade.",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "q4d"
      },
      {
        id: "3DB",
        text: "Check out the stationery at POPULAR and see if there’s anything to add to my collection.",
        core: {},
        secondary: { CRE: 1 },
        nextQuestion: "q4d"
      },
      {
        id: "3DC",
        text: "Find a quiet spot in the library.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "q4d"
      },
      {
        id: "3DD",
        text: "Let my friend pick.",
        core: { H: 1 },
        secondary: {},
        nextQuestion: "q4d"
      }
    ]
  },

  {
    id: "q4d",
    chapter: 2,
    type: "question",
    title: "Gachapon machine",
    illustration: {
      src: "/scenes/gachapon-machine-black-shoes.png",
      alt: "Your friend stands beside a bank of gachapon machines. The nearest machine shows six toy designs.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "3DA": "You stop by the racing games at the arcade and watch someone miss the finish line by half a second. When the next player slots in a coin, you and your friend head back out.",
      "3DB": "At POPULAR, you spot a pen in a colour you don’t have yet. You make a mental note to come back for it, then head out with your friend.",
      "3DC": "You find a quiet spot in the library and read a few pages. Your friend waves from the entrance when it’s time to go.",
      "3DD": "Your friend picks the toy shop upstairs. You follow them up the escalator and along the row of shops."
    },
    story: "You and your friend stop by a row of gachapon machines. One of them shows six different toys, including one you really like.\n\nYou've got enough money for one try.",
    options: [
      {
        id: "4DA",
        text: "Let's see what I get!",
        core: { A: 1, P: 1 },
        secondary: {},
        nextQuestion: "from-shopping-centre"
      },
      {
        id: "4DB",
        text: "Save my money. I only like one out of six.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "from-shopping-centre"
      },
      {
        id: "4DC",
        text: "Leave it for now. I’d rather just buy the one I want.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "from-shopping-centre"
      },
      {
        id: "4DD",
        text: "Let’s get one each and open them together. We can swap if we like each other’s toy.",
        core: {},
        secondary: { THO: 1, PLA: 1 },
        nextQuestion: "from-shopping-centre"
      }
    ]
  },

  {
    id: "q5",
    chapter: 3,
    type: "question",
    title: "Something moves",
    illustration: {
      src: "/scenes/something-moves.png",
      alt: "One Singapore eraser sits askew in front of a tray of neatly lined-up country erasers.",
      width: 1536,
      height: 1024,
    },
    story: "Inside are glass jars of sweets, colourful snack packets and toys. An uncle is at the counter, counting coins.\n\nYou're pretty sure you just saw a country eraser move on its own.",
    question: "What do you do?",
    options: [
      {
        id: "5A",
        text: "Take a closer look.",
        core: {},
        secondary: { OBS: 1 },
        nextQuestion: "shrinking"
      },
      {
        id: "5B",
        text: "Ask my friend if they saw it too.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "shrinking"
      },
      {
        id: "5C",
        text: "Pick it up and examine it.",
        core: { A: 1 },
        secondary: { OBS: 1 },
        nextQuestion: "shrinking"
      },
      {
        id: "5D",
        text: "Maybe I'm just tired.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "shrinking"
      }
    ]
  },

  {
    id: "q6",
    chapter: 4,
    type: "question",
    title: "You've shrunk",
    illustration: {
      src: "/scenes/youve-shrunk-black-shoes.png",
      alt: "Your tiny friend props himself up beside a giant biscuit packet and a Singapore country eraser.",
      width: 1536,
      height: 1024,
    },
    story: "You wake up beside what appears to be a giant packet of biscuits.\n\nYour friend is lying nearby, equally confused.\n\nLooking around, you realise that you're still inside the Mama Shop.\n\nExcept you're now smaller than the country eraser.",
    question: "What's your first thought?",
    options: [
      {
        id: "6A",
        text: "I wonder if we can eat the biscuits.",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "q7"
      },
      {
        id: "6B",
        text: "How exactly did this happen?",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q7"
      },
      {
        id: "6C",
        text: "Oh no. How do we get back? If I miss my remedial, my mother is going to kill me.",
        core: {},
        secondary: {},
        nextQuestion: "q7"
      },
      {
        id: "6D",
        text: "Wait, can Uncle even see us from down here?",
        core: {},
        secondary: {},
        nextQuestion: "q7"
      }
    ]
  },

  {
    id: "q7",
    chapter: 4,
    type: "question",
    title: "Which way?",
    illustration: {
      src: "/scenes/which-way-black-shoes.png",
      alt: "Your tiny friend faces two paths, one lined with sweets and biscuits and the other with marbles and toy blocks.",
      width: 1536,
      height: 1024,
    },
    story: "Suddenly, two little pathways open up.\n\nOne is lined with colourful sweets and biscuits. The other is surrounded by marbles, toy blocks and little flags.",
    question: "Which way are you going?",
    options: [
      {
        id: "7A",
        text: "Follow the trail of sweets.",
        core: {},
        secondary: {},
        nextQuestion: "q8a"
      },
      {
        id: "7B",
        text: "Explore the path with the toys.",
        core: {},
        secondary: {},
        nextQuestion: "q8b"
      }
    ]
  },

  {
    id: "q8a",
    chapter: 5,
    type: "question",
    title: "The odd one out",
    illustration: {
      src: "/scenes/the-odd-one-out-continuity-pink-icing.png",
      alt: "A worried Singapore country eraser sits alone on a wafer step outside a biscuit shop.",
      width: 1536,
      height: 1024,
    },
    story: "You arrive in a little town filled with snacks.\n\nEverything seems fairly normal until you notice a country eraser sitting alone outside a biscuit shop.\n\nThe country eraser looks rather uncomfortable being surrounded by snacks.",
    question: "The country eraser asks, “Have you seen a rainbow spring anywhere?”",
    options: [
      {
        id: "8AA",
        text: "No, but I can help you look.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q9a"
      },
      {
        id: "8AB",
        text: "What's a country eraser doing here?",
        core: {},
        secondary: {},
        nextQuestion: "q9a"
      },
      {
        id: "8AC",
        text: "Is there a way out of this place? I need to go back.",
        core: {},
        secondary: {},
        nextQuestion: "q9a"
      },
      {
        id: "8AD",
        text: "Wait...you can talk?",
        core: {},
        secondary: {},
        nextQuestion: "q9a"
      }
    ]
  },

  {
    id: "q8b",
    chapter: 5,
    type: "question",
    title: "The lost biscuit",
    illustration: {
      src: "/scenes/the-lost-biscuit-v3-pink-icing.png",
      alt: "Ice Gem Biscuit raises a hand from a pile of country erasers as marbles roll through the toy town.",
      width: 1536,
      height: 1024,
    },
    story: "You arrive in a bustling little town where marbles roll along the streets and rainbow springs bounce from building to building.\n\nIn the middle of everything, a little Ice Gem Biscuit is sitting on a pile of country erasers.\n\nThe biscuit looks up at you.",
    question: "“Excuse me, do you know the way back to Snack World?”",
    options: [
      {
        id: "8BA",
        text: "Unfortunately, we're a little lost ourselves.",
        core: {},
        secondary: {},
        nextQuestion: "q9b"
      },
      {
        id: "8BB",
        text: "No, but let's figure it out together.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q9b"
      },
      {
        id: "8BC",
        text: "How did you end up here?",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q9b"
      },
      {
        id: "8BD",
        text: "Wait, you're SOOO cute!",
        core: {},
        secondary: {},
        nextQuestion: "q9b"
      }
    ]
  },

  {
    id: "from-shop",
    chapter: 2,
    type: "question",
    title: "The Queue",
    illustration: {
      src: "/scenes/shop-queue.png",
      alt: "A boy steps in front of you to put his unopened Milo packet on the counter while Auntie counts change.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "4AA": "You toss the little cloth piece with the duck print. It lands on the back of your hand for a second, then drops onto the counter. “HAHA, skill issue!” your friend says.",
      "4AB": "You spot a blue set with crooked white stitches, just like the one you used to play with at recess.",
      "4AC": "You turn two of the stones until the duck on one lines up with a bit of pond on the other.",
      "4AD": "Auntie says the duck came from an old pillowcase. She used the corners because that’s where the print hadn’t faded."
    },
    story: "You and your friend queue at the counter. Just as it’s your turn, a kid walks in, steps right in front of you and puts a packet drink down. Auntie is still counting the last customer’s change.",
    question: "What do you do?",
    options: [
      {
        id: "shop-queue-speak",
        text: "Tell him I was in the queue first.",
        core: {},
        secondary: { BOL: 1 },
        nextQuestion: "shop-recommendation"
      },
      {
        id: "shop-queue-signal",
        text: "Ask Auntie whose turn it is.",
        core: {},
        secondary: {},
        nextQuestion: "shop-recommendation"
      },
      {
        id: "shop-queue-friend",
        text: "Ask my friend, “Did he just cut our queue?”",
        core: {},
        secondary: {},
        nextQuestion: "shop-recommendation"
      },
      {
        id: "shop-queue-wait",
        text: "Let him go first.",
        core: {},
        secondary: {},
        nextQuestion: "shop-recommendation"
      }
    ]
  },

  {
    id: "shop-recommendation",
    chapter: 2,
    type: "story",
    title: "Auntie’s recommendation",
    illustration: {
      src: "/scenes/auntie-recommendation.png",
      alt: "You hand Auntie a coin for your cup noodles while your friend listens.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "shop-queue-speak": "The kid looks back at you. “Oh, sorry.” He picks up his drink and moves behind you.",
      "shop-queue-signal": "Auntie looks up when you ask. “These two queued first,” she tells the kid, who steps back with his drink.",
      "shop-queue-friend": "Your friend whispers, “Ya sia why he cut our queue?” loud enough for the kid to hear. The kid glances back, picks up his drink and moves behind you.",
      "shop-queue-wait": "You let the kid pay first. He sticks the straw into his Milo packet before moving away from the counter."
    },
    story: "While you pay for your cup noodles, Auntie says to you and your friend, “If you like old toys, there’s a shop a few blocks down. They’ve got a whole drawer full of them.” Your friend suggests taking a look. A few blocks later, you spot the shop Auntie mentioned.",
    options: [
      {
        id: "from-shop-continue",
        text: "Continue",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "from-playground",
    chapter: 2,
    type: "story",
    title: "One more stop",
    illustration: {
      src: "/scenes/one-more-stop-v2-black-shoes.png",
      alt: "Your friend points out the Mama Shop tucked under the next block, with country erasers displayed by the entrance.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "4BA": "You and your friend share one eraser and take turns flicking it. Your friend wins the round on the last flip.",
      "4BB": "You keep score on the back of a scrap paper. When two kids reach for their erasers at once, you point out who’s next.",
      "4BC": "The winner lends you an eraser. On your last flip, yours lands right on top of theirs. You win. “YES!”",
      "4BD": "The kid straightens up and sets his eraser down opposite yours. He was smiling from ear to ear."
    },
    story: "As the children pack up, one mentions a nearby shop with country erasers they've never seen before. Your friend wants to see. Under the next block, your friend points to a shop tucked between two pillars. “Here it is!”",
    options: [
      {
        id: "from-playground-continue",
        text: "Continue",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "from-neighbourhood",
    chapter: 2,
    type: "story",
    title: "Under the next block",
    illustration: {
      src: "/scenes/under-the-next-block-black-shoes.png",
      alt: "Your friend spots the ginger-and-white cat curled up beside the Mama Shop doorway.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "4CA": "You follow at a distance until the cat slips around a corner. When you turn the corner, you spot a small shop.",
      "4CB": "Your friend laughs. You agree to keep walking and take the covered path towards the next block, where you notice a small shop.",
      "4CC": "The uncle ties up a rubbish bag and points towards the next block. “That cat? Always outside the little shop there.” You thank him and head over with your friend.",
      "4CD": "You leave the cat to its business and take the sheltered way back. At the next block, you spot a small shop."
    },
    story: "The cat is curled up by the doorway. It's the same one you saw under the bench.",
    options: [
      {
        id: "from-neighbourhood-continue",
        text: "Continue",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "from-shopping-centre",
    chapter: 2,
    type: "story",
    title: "Around the back",
    illustration: {
      src: "/scenes/around-the-back-black-shoes.png",
      alt: "Just outside the shopping centre, your friend turns back to show you the open Mama Shop across the walkway.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "4DA": "You turn the handle and a capsule drops into the tray. You pocket it for later.",
      "4DB": "You look over the six pictures once more, then put your coins back in your pocket.",
      "4DC": "You save your money for something you can pick off a shelf.",
      "4DD": "Both of you crack your capsules open at the same time. Sadly, both of the toys are the same."
    },
    story: "On the way out, your friend notices a little shop behind the shopping centre. Its open doorway faces the blocks on the other side.",
    options: [
      {
        id: "from-shopping-centre-continue",
        text: "Continue",
        core: {},
        secondary: {},
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "shrinking",
    chapter: 3,
    type: "story",
    title: "Something rolls",
    illustration: {
      src: "/scenes/something-rolls.png",
      alt: "A glass marble rolls off the low shelf beside the marble jar and the yellow box.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "5A": "You lean in. The eraser is still.",
      "5B": "Your friend starts to turn towards the eraser.",
      "5C": "You lift the eraser. From this close, you can see that one corner is chipped.",
      "5D": "You turn back to the shelf of sweets."
    },
    story: "A marble rolls off the shelf between you and your friend. It hits the floor, and the tiles seem to drop away beneath both of you. Everything goes dark.",
    options: [
      {
        id: "shrinking-continue",
        text: "Continue",
        core: {},
        secondary: {},
        nextQuestion: "q6"
      }
    ]
  },

  {
    id: "q9a",
    chapter: 5,
    type: "question",
    title: "A trail of crumbs",
    illustration: {
      src: "/scenes/trail-of-crumbs-continuity.png",
      alt: "The country eraser shows your friend the lane behind the biscuit shop and the open delivery chute.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "8AA": "The eraser gets to its feet, relieved to have company.",
      "8AB": "The eraser glances at the biscuit shop. “Long story.”",
      "8AC": "The eraser shakes its head. “I was hoping you knew.”",
      "8AD": "The eraser blinks. “You can too?”"
    },
    story: "The country eraser explains that it came from Toy World through a passage that has since disappeared. Other toys have ended up here too. It has been checking the lane behind the biscuit shop. There’s also a delivery chute nobody seems to use.",
    question: "Where do you look for the missing passage?",
    options: [
      {
        id: "9AA",
        text: "Take the lane the eraser already knows. It can show us where it has looked so far.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "biscuit-yard"
      },
      {
        id: "9AB",
        text: "Try the little delivery chute. I want to see where it goes.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "marble-track"
      }
    ]
  },

  {
    id: "q9b",
    chapter: 5,
    type: "question",
    title: "The marble tracks",
    illustration: {
      src: "/scenes/the-marble-tracks-continuity-pink-icing.png",
      alt: "Your friend listens beside you as Ice Gem Biscuit points to the marble track. Across the street, crumbs lead into a delivery chute.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "8BA": "The biscuit shifts over to make room for you on the pile.",
      "8BB": "The biscuit hops down to join you.",
      "8BC": "The biscuit points towards a marble track that runs behind the buildings.",
      "8BD": "The biscuit flushes. “Really? Thank you!!” it says, while brushing a crumb off its knee."
    },
    story: "The three of you leave the eraser pile behind. You stand beside your friend as Ice Gem Biscuit explains what happened.\n\n“I came through a passage from Snack World, but now I can’t find it. Some of the other snacks are stuck here too.” The biscuit points to the marble track. “I know the path that runs along there. I can show you both.”\n\nAcross the street, you spot a trail of crumbs leading into a delivery chute.",
    question: "Where do you look for the missing passage?",
    options: [
      {
        id: "9BA",
        text: "Follow the path the biscuit knows. Someone by the track might have seen the passage open.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "marble-track"
      },
      {
        id: "9BB",
        text: "Try the delivery chute with crumbs in it. Maybe it leads back to the biscuit shop.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "biscuit-yard"
      }
    ]
  },

  {
    id: "biscuit-yard",
    chapter: 5,
    type: "question",
    title: "A marble in the jelly",
    illustration: {
      src: "/scenes/marble-in-the-jelly-black-shoes.png",
      alt: "A marble stuck in a pink jelly pond points to a cupboard in the biscuit shop wall. A long wafer lies beside the pond.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "9AA": "The eraser takes you along the lane behind the biscuit shop and points out fresh scrape marks. They end by a jelly pond.",
      "9BB": "You and your friend slide through the delivery chute. Warm air smells like biscuits. You land beside a jelly pond in Snack World."
    },
    story: "A marble is stuck in a shallow jelly pond behind the biscuit shop. Jelly Cup has left a wafer by the pond. It’s long enough to use as a ramp so the marble can roll out. The marble points to a little cupboard built into the wall behind the biscuit shop. “There used to be a door there. I saw Jelly Cup go in with someone.”",
    question: "How do you get the marble out?",
    options: [
      {
        id: "10AA",
        text: "Use the wafer as a ramp. If we hold it steadily, the marble can roll out itself.",
        core: { L: 1 },
        secondary: { CRE: 1 },
        nextQuestion: "service-cupboard"
      },
      {
        id: "10AB",
        text: "Ask the marble where it feels safe to roll, then move the wafer there so it can come out at its own pace.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "service-cupboard"
      }
    ]
  },

  {
    id: "marble-track",
    chapter: 5,
    type: "question",
    title: "The marble race",
    illustration: {
      src: "/scenes/the-marble-race-v2-pink-icing.png",
      alt: "Your friend and Ice Gem Biscuit wait while marbles race past. Across the track, Super Ring points to the cupboard door.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "9AB": "You and your friend crawl into the delivery chute and slide out beside a marble track in Toy World. An Ice Gem Biscuit is waiting at the crossing.",
      "9BA": "The biscuit leads you past the houses to the crossing it knows. Marbles shoot past every few seconds."
    },
    story: "The Ice Gem Biscuit wants to cross the track, but marbles keep rolling past. Super Ring is rolling alongside them, trying to beat them to the finish line. Between races, it points to a little cupboard built into the wall across the track. “I saw Rainbow Spring go in there with someone from Snack World.”",
    question: "How do you help the biscuit cross?",
    options: [
      {
        id: "10BA",
        text: "Watch the gaps between racers and work out when there’s enough time to cross.",
        core: { L: 1 },
        secondary: { OBS: 1 },
        nextQuestion: "service-cupboard"
      },
      {
        id: "10BB",
        text: "Stay beside the biscuit and cross when it feels ready. It seems nervous about the idea of going alone.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "service-cupboard"
      }
    ]
  },

  {
    id: "service-cupboard",
    chapter: 6,
    type: "question",
    title: "Two cups and a spring",
    illustration: {
      src: "/scenes/two-cups-and-a-spring.png",
      alt: "Jelly Cup and Rainbow Spring stand by a spool of thread between two drawers linked by a rubber band.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "10AA": "The wafer holds. The marble rolls up it, shakes off a blob of jelly and points out the little door to the cupboard.",
      "10AB": "You move the wafer to the shallow side. The marble rolls out when it’s ready and shows you the little door to the cupboard.",
      "10BA": "You count the gaps and find one wide enough. Once the biscuit is across, Super Ring rolls over and shows you the cupboard door.",
      "10BB": "You wait until the biscuit nods, then cross together. Super Ring waves you over to the cupboard door."
    },
    story: "Inside the cupboard, two little drawers face each other. One has biscuit crumbs on its handle. The other has a row of tiny flag stickers. A rubber band stretches between them, and you can just see a blue mark on each runner, the wooden track a drawer slides along.\n\nJelly Cup steps out from behind a spool of thread. Rainbow Spring follows. “That used to be our door,” says Jelly Cup. “We could fit through one at a time. We wanted everybody to meet, so we tied the handles together and pulled both drawers wider.”\n\n“We kept pulling even after we saw the blue marks on the runners,” Rainbow Spring says. “There was a gust, everybody wound up on the wrong side, and the drawers snapped shut. We tried to fix it ourselves.”\n\nJelly Cup looks down. “We didn’t mean for any of this to happen.”",
    question: "What do you say?",
    options: [
      {
        id: "11A",
        text: "Okay, no more hiding. Show me the drawers. We’re getting that door open.",
        core: {},
        secondary: { BOL: 1 },
        nextQuestion: "repair-plan"
      },
      {
        id: "11B",
        text: "It’s okay. I think it’s really sweet that you wanted your friends to meet. We can fix this together!",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "repair-plan"
      },
      {
        id: "11C",
        text: "Okay, let's figure out what moved when you pulled the drawers.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "repair-plan"
      },
      {
        id: "11D",
        text: "All this happened because you two wanted to hang out?!",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "repair-plan"
      }
    ]
  },

  {
    id: "repair-plan",
    chapter: 6,
    type: "question",
    title: "The blue marks",
    illustration: {
      src: "/scenes/the-blue-marks-v3.png",
      alt: "Your friend points at two loose wooden stops in front of the drawers as Jelly Cup and Rainbow Spring wait.",
      width: 1536,
      height: 1024,
    },
    story: "Your friend points out a pair of wooden stops on the floor. If the drawers rest against them, each drawer stops as soon as its blue mark comes into view. That leaves a gap wide enough for visitors. Rainbow Spring can hold one handle while Jelly Cup holds the other. Someone just needs to get the stops into position.",
    question: "How do you set up the repair?",
    options: [
      {
        id: "12A",
        text: "Put both stops in position and agree on a count before anyone pulls.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "test-passage"
      },
      {
        id: "12B",
        text: "Get one drawer moving and adjust the stops as the gap opens. We can call out what needs to move.",
        core: { P: 1 },
        secondary: {},
        nextQuestion: "test-passage"
      }
    ]
  },

  {
    id: "test-passage",
    chapter: 7,
    type: "question",
    title: "The first crossing",
    illustration: {
      src: "/scenes/the-first-crossing-v2.png",
      alt: "Two wooden stops hold the drawers open, revealing a passage with marbles and biscuit rooftops beyond.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "12A": "You set both stops in place. On the count of three, the drawers slide open and stop just as the blue marks come into view.",
      "12B": "As the first drawer moves, you nudge its stop into place. Your friend copies you on the other side. Both drawers stop as soon as the blue marks come into view."
    },
    story: "Between the drawers, there’s now a clear opening. Through it you can see marbles on one side and a row of biscuit rooftops on the other. Someone needs to check that the opening holds when people move through it.",
    question: "Which test do you try?",
    options: [
      {
        id: "13A",
        text: "Go through it myself. I want to see what it’s like from the other side.",
        core: { A: 1 },
        secondary: { BOL: 1 },
        nextQuestion: "open-door"
      },
      {
        id: "13B",
        text: "Roll a spare marble through first and watch from here. I’d rather test it with something we can get back easily.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "open-door"
      }
    ]
  },

  {
    id: "open-door",
    chapter: 7,
    type: "question",
    title: "Visitors welcome",
    illustration: {
      src: "/scenes/visitors-welcome-black-shoes-pink-icing.png",
      alt: "Jelly Cup raises a Visitors Welcome sign by the open passage while your friend points up at the brass bell.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "13A": "You step through and back again. Neither drawer moves. You give everyone a thumbs-up.",
      "13B": "You send the spare marble through. It rolls back a second later, pushed by someone on the other side. The gap holds."
    },
    story: "Jelly Cup puts up a little sign that says VISITORS WELCOME. Country Eraser and Ice Gem Biscuit come over to see the open passage. Super Ring asks if the marble races are on tomorrow too. “Yep! Come watch with me tomorrow, I'll save you a spot!” says Rainbow Spring.\n\nYour friend points to a brass bell high above you, beside the shop counter. A thin cord hangs from it, just above a wooden peg marked COUNTER. “I think that’s for us.”",
    question: "How do you say goodbye?",
    options: [
      {
        id: "14A",
        text: "Call everyone over for one last goodbye.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "one-last-goodbye"
      },
      {
        id: "14B",
        text: "Find the one who first asked me for help and say goodbye properly.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "one-last-goodbye"
      }
    ]
  },

  {
    id: "one-last-goodbye",
    chapter: 7,
    type: "story",
    title: "One last goodbye",
    illustration: {
      src: "/scenes/one-last-goodbye-v3-black-shoes-pink-icing.png",
      alt: "You wave to the group with one hand while you and your friend hold the bell cord.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "14A": "You call everyone over. They all start saying goodbye at once, and your friend bursts into tears.",
      "14B": "You catch up with the first person you met and say goodbye while the others are still talking. “Come visit again sometime,” they say."
    },
    story: "Ice Gem Biscuit waves goodbye before heading back to Snack World. Country Eraser and Super Ring set off towards the marble track. Jelly Cup and Rainbow Spring wave from beside the drawers. You and your friend step onto the wooden peg and take hold of the bell cord. You wave back with your free hand, then the two of you tug the cord together.",
    options: [
      {
        id: "goodbye-continue",
        text: "Continue",
        core: {},
        secondary: {},
        nextQuestion: "counter-return"
      }
    ]
  },

  {
    id: "counter-return",
    chapter: 7,
    type: "story",
    title: "Full size again",
    illustration: {
      src: "/scenes/full-size-again-black-shoes.png",
      alt: "Back at full size, your friend looks at the clock while Uncle glances up from his coins.",
      width: 1536,
      height: 1024,
    },
    story: "The brass bell rings. For a second you can see the whole shop from above. Then your shoes touch the tiles, and the counter is back at elbow height.\n\nUncle looks up from his coins. “Found what you were looking for?”\n\nYou glance at the clock behind him. Remedial starts in ten minutes! You and your friend grab your bags.\n\n“Uncle, we’ll come back again! We’re late for class!” you call as you both run out of the shop.",
    options: [
      {
        id: "return-continue",
        text: "Continue",
        core: {},
        secondary: {},
        nextQuestion: "q15"
      }
    ]
  },

  {
    id: "q15",
    chapter: 8,
    type: "question",
    title: "Back before remedial",
    illustration: {
      src: "/scenes/back-before-remedial.png",
      alt: "Your friend catches his breath as a classmate looks up from flipping an eraser at your desk.",
      width: 1536,
      height: 1024,
    },
    story: "You make it back just before 3pm. The ceiling fans are on, someone’s practising eraser flips on your desk, and your worksheet is exactly where you left it.\n\nA classmate looks up. “Eh, where did you two go?” Your friend looks at you. How do you even explain what happened this afternoon?",
    question: "What do you do?",
    options: [
      {
        id: "15A",
        text: "“You won’t believe where we just went.” Pull a chair and tell the whole table about it.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "reveal"
      },
      {
        id: "15B",
        text: "Just say “Mama Shop.” They won’t believe the rest anyway.",
        core: {},
        secondary: {},
        nextQuestion: "reveal"
      },
      {
        id: "15C",
        text: "“Eh, you tell them.” You ask your friend to share first.",
        core: {},
        secondary: {},
        nextQuestion: "reveal"
      },
      {
        id: "15D",
        text: "Put an eraser on the desk and stare at it. “Last time this worked.”",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "reveal"
      }
    ]
  }
];
