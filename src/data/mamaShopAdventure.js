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
    story: "The Friday bell rings at one, and you've got two hours before remedial.",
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
    story: "Your friend catches you at the door. \"Got two hours before remedial, wanna go somewhere?\"",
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
        text: "Go blow aircon at the nearby shopping centre. We can leave ten minutes before remedial.",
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
    story: "At your usual Mama Shop, Auntie is unpacking a box of snacks.",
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
        text: "The little creases on Auntie’s knuckles as she lifts a bag of biscuits.",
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
      alt: "Your friend lifts a duck-print cloth beanbag from Auntie’s five stones tray.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "3AA": "You turn a new snack packet over to check the flavour.",
      "3AB": "You spot your usual favourites right where Auntie always keeps them.",
      "3AC": "Auntie puts down the biscuits and reaches under the counter.",
      "3AD": "You go over to see what your friend is excited about."
    },
    story: "Auntie sets out a five stones set made from fabric scraps, and your friend picks up the one with half a duck on it.",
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
        text: "Look for a set like the one I used to play with during recess.",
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
    story: "Kids are playing catching by the slide, while the swings, seesaw and tall rope net are free.",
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
      "3BA": "After a round of catching, you spot a group by the stone table.",
      "3BB": "From the top of the rope net, you spot kids gathered around a stone table.",
      "3BC": "You and your friend slow your swings at the sound of cheering.",
      "3BD": "The seesaw tips after a second, and you hear a cheer from the stone table."
    },
    story: "At the stone table, a kid catches you watching their country eraser game and asks if you want to join.",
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
        text: "Ask the kid at the end to play with me, since everyone else had a turn.",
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
    story: "You spot a cat napping under a bench, and it barely looks up when your friend crouches down.",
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
      "3CA": "The cat leans into your hand, so you give it a quick pat.",
      "3CB": "You try out a name, and the cat gives you nothing.",
      "3CC": "You snap a photo, and one of the cat's ears twitches.",
      "3CD": "You leave the cat alone and keep walking with your friend."
    },
    story: "The cat stretches and heads towards an unfamiliar block, and your friend wants to follow.",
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
    story: "You step into the shopping centre and the aircon hits you. So shiok.",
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
      "3DA": "You watch a racer miss the finish by half a second, then head back out.",
      "3DB": "At POPULAR, you spot a pen colour you don't have and make a note to come back.",
      "3DC": "You read a few pages before your friend waves you over.",
      "3DD": "Your friend picks the toy shop, so you follow them upstairs."
    },
    story: "At the gachapon machines, you spot one toy you really want out of six, and you've got enough for one try.",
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
    story: "Uncle is counting coins behind the counter when you spot a country eraser moving on its own.",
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
    story: "You and your friend wake up beside a giant biscuit packet. You're still in the Mama Shop, but you're smaller than a country eraser.",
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
        text: "How do we get back? My mother will kill me if I miss remedial.",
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
    story: "Two paths open up, one lined with sweets and biscuits and the other with marbles and toy blocks.",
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
    story: "In Snack World, a Country Eraser sits alone outside a biscuit shop, looking out of place.",
    question: "Country Eraser asks, “Have you seen Rainbow Spring anywhere?”",
    options: [
      {
        id: "8AA",
        text: "No, but I can help you look for Rainbow Spring.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q9a"
      },
      {
        id: "8AB",
        text: "Wait..what is a Country Eraser doing here in the Snack World?",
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
    story: "In Toy World, you spot Ice Gem Biscuit sitting on a pile of country erasers.",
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
      "4AA": "The duck lands on your hand for a second before dropping, and your friend laughs and says, “Skill issue!”",
      "4AB": "You spot a blue set with crooked stitches, just like the one you used at recess.",
      "4AC": "You line the duck on one stone up with a bit of pond on another.",
      "4AD": "Auntie says the duck came from the corner of an old pillowcase."
    },
    story: "At the counter, a kid steps in front of you and puts down a packet drink just as it's your turn.",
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
      "shop-queue-speak": "The kid apologises and moves behind you.",
      "shop-queue-signal": "Auntie tells the kid you were first, and he steps back.",
      "shop-queue-friend": "Your friend whispers loudly enough for the kid to hear, and he steps back.",
      "shop-queue-wait": "You let the kid pay first, and he leaves sipping his Milo."
    },
    story: "Auntie tells you about a shop a few blocks down with a drawer full of old toys, so you and your friend decide to go take a look.",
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
      "4BA": "You share an eraser, and your friend wins on the last flip.",
      "4BB": "You keep score on scrap paper and call out whose turn it is.",
      "4BC": "The winner lends you an eraser, and your last flip lands right on top of theirs.",
      "4BD": "The kid grins and sets his eraser down opposite yours."
    },
    story: "One of the kids mentions a shop with unusual country erasers, so you and your friend follow their directions to the next block.",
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
      "4CA": "You follow at a distance until the cat slips around the corner of a small shop.",
      "4CB": "Your friend laughs, and you keep walking until you spot a small shop.",
      "4CC": "The uncle says the cat likes the little shop under the next block.",
      "4CD": "You leave the cat alone and spot a small shop on the sheltered way back."
    },
    story: "The same cat is curled up by the shop doorway.",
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
      "4DA": "A capsule drops into the tray, and you pocket it for later.",
      "4DB": "You check the six pictures once more and pocket your coins.",
      "4DC": "You save your money for something you can pick off a shelf.",
      "4DD": "You crack both capsules open together and get the same toy."
    },
    story: "On the way out, your friend spots a little shop behind the shopping centre.",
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
      "5A": "You lean in, but the eraser stays still.",
      "5B": "Your friend starts to turn towards the eraser.",
      "5C": "You lift the eraser and notice a chipped corner.",
      "5D": "You turn back to the shelf of sweets."
    },
    story: "A marble drops from the shelf, the tiles seem to fall away, and everything goes dark.",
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
      "8AA": "Country Eraser gets up, relieved to have company.",
      "8AB": "Country Eraser glances away, like it's a long story.",
      "8AC": "Country Eraser shakes its head, hoping you knew the way.",
      "8AD": "Country Eraser blinks at you, just as surprised that you can talk."
    },
    story: "The passage back to Toy World has vanished, so he points out a familiar lane and an unused delivery chute.",
    question: "Where do you look for the missing passage?",
    options: [
      {
        id: "9AA",
        text: "Go through that familiar lane that it has already explored.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "biscuit-yard"
      },
      {
        id: "9AB",
        text: "Ask Country Eraser to wait while I check the delivery chute.",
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
      "8BA": "Ice Gem Biscuit shifts over to make room for you.",
      "8BB": "Ice Gem Biscuit hops down to join you.",
      "8BC": "Ice Gem Biscuit points towards the marble track behind the buildings.",
      "8BD": "Ice Gem Biscuit blushes and brushes a crumb off its knee."
    },
    story: "The passage back to Snack World is missing, but Ice Gem Biscuit knows the path by the marble track, and you spot crumbs leading into a delivery chute.",
    question: "Where do you look for the missing passage?",
    options: [
      {
        id: "9BA",
        text: "Follow Ice Gem Biscuit to the track and ask if anyone saw the passage open.",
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
      "9AA": "You follow Country Eraser and the fresh scrape marks to a jelly pond.",
      "9BB": "You slide down the chute and land beside a jelly pond in Snack World."
    },
    story: "Marble is stuck in the jelly pond, and the wafer Jelly Cup left by the edge could make a ramp.",
    question: "How do you get Marble out?",
    options: [
      {
        id: "10AA",
        text: "Hold the wafer steady as a ramp so Marble can roll out.",
        core: { L: 1 },
        secondary: { CRE: 1 },
        nextQuestion: "service-cupboard"
      },
      {
        id: "10AB",
        text: "Ask where Marble feels safe, then move the wafer so it can roll out at its own pace.",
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
      "9AB": "Country Eraser waits by the chute while you slide into Toy World and meet Ice Gem Biscuit at the marble track.",
      "9BA": "Ice Gem Biscuit leads you to the crossing where marbles shoot past every few seconds."
    },
    story: "Marbles keep racing past, and Ice Gem Biscuit is nervous about crossing.",
    question: "How do you help Ice Gem Biscuit cross?",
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
        text: "Stay beside the nervous biscuit and cross when it feels ready.",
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
      "10AA": "Marble rolls up the wafer and points out a cupboard that used to be a door.",
      "10AB": "Marble rolls out from the shallow side when it's ready and shows you the cupboard.",
      "10BA": "You find a gap in the race, and once you're across, Ice Gem Biscuit points out a cupboard in the wall.",
      "10BB": "You cross together when Ice Gem Biscuit is ready, and it points out a cupboard in the wall."
    },
    story: "Jelly Cup and Rainbow Spring pulled the drawers open to let their friends meet, but the drawers slammed shut and left everyone stuck on the wrong side.",
    question: "What do you say?",
    options: [
      {
        id: "11A",
        text: "Show me the drawers. Let’s get that door open.",
        core: {},
        secondary: { BOL: 1 },
        nextQuestion: "repair-plan"
      },
      {
        id: "11B",
        text: "You just wanted everyone to meet. It’s okay, we’ll fix it together.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "repair-plan"
      },
      {
        id: "11C",
        text: "Which drawer moved first? That might tell us what made them slam shut.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "repair-plan"
      },
      {
        id: "11D",
        text: "All this happened just because you two wanted to hang out?!",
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
    title: "Prop the drawers open",
    illustration: {
      src: "/scenes/the-blue-marks-v3.png",
      alt: "Your friend points at two wooden blocks in front of the drawers as Jelly Cup and Rainbow Spring wait.",
      width: 1536,
      height: 1024,
    },
    story: "When both drawers are open, the space between them becomes a doorway. Your friend suggests using two wooden blocks to keep the drawers from sliding shut.",
    question: "How do you set up the repair?",
    options: [
      {
        id: "12A",
        text: "Get both blocks ready and count to three before opening the drawers together.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "test-passage"
      },
      {
        id: "12B",
        text: "Open one drawer first and slide the blocks into place as you go.",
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
      alt: "Two wooden blocks hold the drawers open, revealing a passage with marbles and biscuit rooftops beyond.",
      width: 1536,
      height: 1024,
    },
    storyVariants: {
      "12A": "On three, Jelly Cup and Rainbow Spring pull both drawers open while you and your friend wedge in the blocks.",
      "12B": "You and your friend wedge a block under each drawer as Jelly Cup and Rainbow Spring pull them open one at a time."
    },
    story: "The blocks keep the doorway open for now.",
    question: "How do you test that it's safe to cross?",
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
        text: "Roll a spare marble through first. We can get it back easily if something goes wrong.",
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
      "13A": "You step through and back, and neither drawer moves.",
      "13B": "Someone rolls your test marble back through, and the gap holds."
    },
    story: "Jelly Cup hangs a VISITORS WELCOME sign, and your friend spots a bell cord just above a wooden peg marked COUNTER.",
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
      "14A": "Everyone says goodbye at once, and your friend bursts into tears.",
      "14B": "The first character you met asks you to come visit again."
    },
    story: "You and your friend step onto the COUNTER peg, wave back at everyone and tug the bell cord together.",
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
      alt: "Back to full size, your friend looks at the clock while Uncle glances up from his coins.",
      width: 1536,
      height: 1024,
    },
    story: "The bell rings and you're back to full size by the counter. Remedial starts in ten minutes, so you grab your bags and dash out.",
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
    story: "You make it back just before 3pm, and a classmate asks where you and your friend went.",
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
