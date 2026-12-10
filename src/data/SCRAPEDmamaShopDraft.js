export const mamaShopDraft = [
  {
    id: "q1",
    chapter: 1,
    title: "Got $2?",
    story: "The bell rings. Your teacher tells everyone to take a break before remedial. Your friend is already at the classroom door when you zip your bag.\n\n“Eh, you got $2? Go Mama Shop leh.”\n\nYou check your pocket. Exactly $2.\n\n“Good,” he says. “I already know what I want.”\n\n“Then where’s your money?”\n\nHe starts walking.",
    question: "What are you going to the Mama Shop for?",
    options: [
      {
        id: "1A",
        text: "Head straight for the cup noodles. I know which flavour I like.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "q2"
      },
      {
        id: "1B",
        text: "Look for a toy I’ve never tried before.",
        core: { A: 1 },
        secondary: { PLA: 1 },
        nextQuestion: "q2"
      },
      {
        id: "1C",
        text: "Check the shelves for something I haven’t tried before.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "q2"
      }
    ]
  },
  {
    id: "q2",
    chapter: 1,
    title: "Your $2, His Shopping List",
    storyVariants: {
      "1A": "You go straight for the cup noodles. Your friend looks over your shoulder. “Get the curry one.” You look at him. “Who say you eating?”",
      "1B": "You crouch by the toy shelf and pick up a rainbow spring. You’ve seen people play with one, but you’ve never tried it yourself.",
      "1C": "You start at the end of the shelf where Uncle usually puts the new stuff. Your friend picks up a rainbow spring. “This one new what.” You point at the dust on the box."
    },
    story: "By the time you reach the counter, your friend has picked up a packet of Super Ring and a rainbow spring. Uncle points to the price stickers. 70¢ and $1.50. Your friend looks at you like this is somehow your problem.",
    question: "“Eh, can get both anot?”",
    options: [
      {
        id: "2A",
        text: "Put the spring back. At 70¢, the Super Ring gives us something to share and leaves $1.30.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2B",
        text: "Buy the spring. My friend keeps picking it up, so I’ll let him have the first turn.",
        core: { H: 1 },
        secondary: {},
        nextQuestion: "q3"
      },
      {
        id: "2C",
        text: "Put both back and compare prices. I want to see what else I can get for $2.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q3"
      }
    ]
  },
  {
    id: "q3",
    chapter: 1,
    title: "Back in Class",
    storyVariants: {
      "2A": "You share the Super Ring on the walk back. By the time you reach school, your fingers are orange.",
      "2B": "You buy the rainbow spring and take turns tipping it from one hand to the other on the walk back. You tuck it into your bag before you enter the classroom.",
      "2C": "You put both items back and check the shelf again. Nothing else catches your eye, so you head back to school with your $2."
    },
    story: "You get back before remedial starts. A few classmates have pushed two desks together for a country eraser match. Your worksheet is still on your table, and two friends are heading out to the toilet.",
    question: "What do you do first?",
    options: [
      {
        id: "3A",
        text: "Go over and ask who’s winning. See if I can play the next round.",
        core: {},
        secondary: { PLA: 1 },
        nextQuestion: "q4"
      },
      {
        id: "3B",
        text: "Start the worksheet. Later when cher goes through it, I can check what I got wrong.",
        core: {},
        secondary: {},
        nextQuestion: "q4"
      },
      {
        id: "3C",
        text: "Go toilet with my friends. Confirm we come back still got time one.",
        core: {},
        secondary: {},
        nextQuestion: "q4"
      },
      {
        id: "3D",
        text: "Sit at my desk and watch the match from here.",
        core: {},
        secondary: {},
        nextQuestion: "q4"
      }
    ]
  },

  {
    id: "q4",
    chapter: 2,
    title: "Remedial Starts",
    storyVariants: {
      "3A": "You get one flick in before someone near the door goes, “Cher coming!” You help slide the desks back and take your seat.",
      "3B": "You’ve finished the first question and are halfway through the second when the teacher comes in.",
      "3C": "You’re on your way back from the toilet when the corridor suddenly goes quiet. You slip into your seat just as the teacher puts her things down.",
      "3D": "You see an eraser sail off the desk just as the teacher appears. The players scramble for their seats. You’re already in yours."
    },
    story: "The teacher writes a price on the board: 65¢. Today’s topic is making change. Everyone gets a minute to work out how much change they’d get from $2.",
    question: "How do you get started?",
    options: [
      {
        id: "4A",
        text: "Talk through the numbers with the person next to me. Saying it out loud helps me think.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "q5"
      },
      {
        id: "4B",
        text: "Work it out quietly first. I’ll share my answer when I’ve got it straight in my head.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "q5"
      }
    ]
  },

  {
    id: "q5",
    chapter: 2,
    title: "Five Questions",
    story: "The teacher says you can do the five questions in any order. There’s a little space beside each one for working.",
    question: "Which one do you start with?",
    options: [
      {
        id: "5A",
        text: "Scan the page and decide which questions to do first, so I know what to leave until the end.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "q6"
      },
      {
        id: "5B",
        text: "Start with whichever question catches my eye and see where I get from there.",
        core: { P: 1 },
        secondary: {},
        nextQuestion: "q6"
      }
    ]
  },

  {
    id: "q6",
    chapter: 2,
    title: "Two Ways to Count",
    story: "The teacher shows a different way to make change. Instead of subtracting the price from $2, you count up from the price until you reach $2. Either method works for the next question.",
    question: "Which method do you try?",
    options: [
      {
        id: "6A",
        text: "Try counting up. I want to see if it feels different when I do it myself.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "q7"
      },
      {
        id: "6B",
        text: "Stick with subtraction. I know how it works and I can check my answer easily.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "q7"
      }
    ]
  },

  {
    id: "q7",
    chapter: 2,
    title: "The Last Marker",
    story: "The teacher gives each pair one marker and a little whiteboard. Your partner hasn’t written on one all lesson. You have the answer worked out, and the teacher is about to ask everyone to hold up their boards.",
    question: "Who writes the answer?",
    options: [
      {
        id: "7A",
        text: "Write it myself while my partner checks the numbers. That splits the work and gets the board up in time.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q8"
      },
      {
        id: "7B",
        text: "Hand my partner the marker. They keep looking at it, and I want them to get a turn.",
        core: { H: 1 },
        secondary: { THO: 1 },
        nextQuestion: "q8"
      }
    ]
  },

  {
    id: "q8",
    chapter: 2,
    title: "Bonus Question",
    story: "The teacher says the last question is just for fun. It asks you to invent your own Mama Shop purchase that comes to exactly $2. There’s a list of prices on the board.",
    question: "How do you come up with yours?",
    options: [
      {
        id: "8A",
        text: "Pick a first item, write down what’s left, then use the prices to work out what else fits.",
        core: { S: 1 },
        secondary: {},
        nextQuestion: "q9"
      },
      {
        id: "8B",
        text: "Start with an odd combo that sounds fun and swap things around until it adds up.",
        core: { P: 1 },
        secondary: { CRE: 1 },
        nextQuestion: "q9"
      }
    ]
  },

  {
    id: "q9",
    chapter: 2,
    title: "Show Your Working",
    story: "The teacher sees that a few people got to $2 in different ways. She offers to let anyone show their combination to the whole class or compare it with one person at their desk.",
    question: "Which would you rather do?",
    options: [
      {
        id: "9A",
        text: "Put my hand up. I want to show the class my combo and hear what they came up with.",
        core: { E: 1 },
        secondary: { BOL: 1 },
        nextQuestion: "q10"
      },
      {
        id: "9B",
        text: "Compare with the person next to me. I’d rather hear how they worked it out one-to-one.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "q10"
      }
    ]
  },

  {
    id: "q10",
    chapter: 2,
    title: "The Last Example",
    story: "There’s a minute left. On one side of the board is a worked example like the one you just did. On the other is a harder one with an unknown price. The teacher says you can try either for practice.",
    question: "Which one do you pick?",
    options: [
      {
        id: "10A",
        text: "Try the one with the missing price. I’m curious whether the same method still works.",
        core: { A: 1 },
        secondary: {},
        nextQuestion: "q11"
      },
      {
        id: "10B",
        text: "Do the familiar one again. I want to make sure I can do it without looking at the steps.",
        core: { G: 1 },
        secondary: {},
        nextQuestion: "q11"
      }
    ]
  },

  {
    id: "q11",
    chapter: 2,
    title: "One More Try",
    story: "You’re about to pack up when your partner realises the board they held up had the wrong answer. They put the marker down and turn the board over.",
    question: "What do you do first?",
    options: [
      {
        id: "11A",
        text: "Find the step where the numbers went wrong so we can fix it together.",
        core: { L: 1 },
        secondary: {},
        nextQuestion: "q12"
      },
      {
        id: "11B",
        text: "Let them know I got stuck on it too. They look embarrassed, and I want them to feel okay trying again.",
        core: { H: 1 },
        secondary: { OBS: 1 },
        nextQuestion: "q12"
      }
    ]
  },

  {
    id: "q12",
    chapter: 2,
    title: "Tomorrow’s $2",
    story: "The teacher dismisses you. As you zip your bag, you spot the Mama Shop through the corridor window. You’ll have another $2 tomorrow.",
    question: "How do you decide what to get next time?",
    options: [
      {
        id: "12A",
        text: "Decide now. I’ll get the biscuits I used to split with my sibling and set aside enough for two packs.",
        core: { S: 1 },
        secondary: { SEN: 1 },
        nextQuestion: "q13"
      },
      {
        id: "12B",
        text: "See what I feel like tomorrow. The best part is spotting something when I get there.",
        core: { P: 1 },
        secondary: {},
        nextQuestion: "q13"
      }
    ]
  },

  {
    id: "q13",
    chapter: 2,
    title: "The Walk Home",
    story: "A group from remedial is gathering by the school gate. One of them is trying to balance an eraser on their head. The way home is still bright, and you’ve got time either way.",
    question: "How do you want to end the afternoon?",
    options: [
      {
        id: "13A",
        text: "Walk with the group for a bit. I’ve still got energy to hang out and see what they’re up to.",
        core: { E: 1 },
        secondary: {},
        nextQuestion: "reveal"
      },
      {
        id: "13B",
        text: "Take the quieter way home. I’ve had enough chatter for today and want some time to myself.",
        core: { I: 1 },
        secondary: {},
        nextQuestion: "reveal"
      }
    ]
  }
];
