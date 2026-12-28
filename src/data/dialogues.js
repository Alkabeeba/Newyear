/**
 * Scene-keyed dialogue scripts, kept separate from presentation components.
 * Organised by chapter, automatic story dialogue, and optional click dialogue.
 */

export const DIALOGUES = {
  entrance: [
    {
      id: 'entrance-1',
      speakerId: 'fox',
      text: 'Oh! You actually came!',
    },
    {
      id: 'entrance-2',
      speakerId: 'fox',
      text: "I've been waiting here for ages!",
    },
    {
      id: 'entrance-3',
      speakerId: 'fox',
      text: 'Well, what are you waiting for?',
    },
    {
      id: 'entrance-4',
      speakerId: 'fox',
      text: 'Open the door!',
    },
  ],

  /**
   * Automatic story dialogue for each of the five forest chapters.
   * Plays progressively without requiring visitors to click characters.
   */
  forestChapters: {
    mysterious: [
      { id: 'ch1-1', speakerId: 'fox', text: 'Oh! You actually made it this far!' },
      { id: 'ch1-2', speakerId: 'rabbit', text: "Wait... are you the visitor we've been hearing about?" },
      { id: 'ch1-3', speakerId: 'tiny-hedgehog', text: 'Someone woke me up for this?' },
      { id: 'ch1-4', speakerId: 'fox', text: "Come on! There's still so much to see!" },
    ],
    mushrooms: [
      { id: 'ch2-1', speakerId: 'squirrel', text: 'Oh! The visitor is here!' },
      { id: 'ch2-2', speakerId: 'little-owl', text: "So you've crossed the darker part of the forest." },
      { id: 'ch2-3', speakerId: 'dragon', text: 'Hehe! Did you see the glowing mushrooms?' },
      { id: 'ch2-4', speakerId: 'squirrel', text: "Don't distract them! I have something to show!" },
    ],
    moonlit: [
      { id: 'ch3-1', speakerId: 'nine-tailed-fox', text: "You've travelled quite far." },
      { id: 'ch3-2', speakerId: 'phoenix', text: 'And the forest has more surprises waiting.' },
      { id: 'ch3-3', speakerId: 'nine-tailed-fox', text: 'Beyond this bridge, the world becomes a little brighter.' },
    ],
    golden: [
      { id: 'ch4-1', speakerId: 'fox', text: "Look who's still exploring!" },
      { id: 'ch4-2', speakerId: 'rabbit', text: "I think they're enjoying the journey!" },
      { id: 'ch4-3', speakerId: 'unicorn', text: 'The village is almost here.' },
      { id: 'ch4-4', speakerId: 'squirrel', text: 'Hurry! I want to show you everything!' },
    ],
    village: [
      { id: 'ch5-1', speakerId: 'little-owl', text: "So, you've finally made it." },
      { id: 'ch5-2', speakerId: 'rabbit', text: 'Welcome to our little home!' },
      { id: 'ch5-3', speakerId: 'fox', text: "Well... we were starting to wonder when you'd arrive." },
    ],
  },

  /**
   * Optional click dialogue variations for every main character.
   * Clicking repeatedly cycles naturally without repeating back-to-back.
   */
  characterClickDialogues: {
    fox: [
      "Told you this place was worth finding!",
      "Don't tell Squirrel, I borrowed their favorite pebble.",
      "Ready for a great new year?",
      "Keep exploring—you're doing wonderfully.",
    ],
    rabbit: [
      "Hop along! My ears heard laughter ahead!",
      "I practiced that jump all morning.",
      "Do you like our glowing flowers?",
      "Everything feels extra magical today!",
    ],
    'tiny-hedgehog': [
      "Five more minutes… please?",
      "Ooh, alright, you're pretty nice.",
      "Try not to step on my cozy leaf.",
      "Happy New Year… now back to my nap.",
    ],
    squirrel: [
      "Look! It's shiny, so it's officially treasure!",
      "I hid three acorns somewhere nearby. Shhh!",
      "Fox keeps teasing me about my collection.",
      "Want to race me to the next tree?",
    ],
    dragon: [
      "Ta-da! Did you see my tiny spark?",
      "I promise I only singe marshmallows.",
      "I'm trying to catch Phoenix's feathers!",
      "Best New Year wish? Extra sparkles!",
    ],
    'little-owl': [
      "Hoo… someone is very observant.",
      "I've been keeping watch over your whole walk.",
      "Squirrel thinks everything that glints is gold.",
      "Take a slow breath and enjoy the glow.",
    ],
    'nine-tailed-fox': [
      "Even the moonlight seems warmer tonight.",
      "Nine tails, and each one keeps a happy wish.",
      "May your coming year shine softly and bright.",
      "Listen closely—the stream sings gently.",
    ],
    unicorn: [
      "Kindness always lights the winding path.",
      "The wildflowers bloomed just to greet you.",
      "Your smile makes the sunlight brighter.",
      "A gentle new beginning awaits just ahead.",
    ],
    phoenix: [
      "Every ending becomes a warm golden spark.",
      "Here—catch a little glowing stardust!",
      "Dragon really thinks my feathers are toys.",
      "Rise lightly into the brand-new year!",
    ],
  },

  villagePages: {
    entrance: [
      { id: 'vp1-1', speakerId: 'fox', text: 'Well, well! Look who made it!' },
      { id: 'vp1-2', speakerId: 'rabbit', text: "Welcome! We've been waiting for you!" },
      { id: 'vp1-3', speakerId: 'squirrel', text: "Come on! There's so much to show you!" },
    ],
    heart: [
      { id: 'vp2-1', speakerId: 'little-owl', text: 'Long ago, this place was nothing but trees and silence.' },
      { id: 'vp2-2', speakerId: 'rabbit', text: 'Then we found each other!' },
      { id: 'vp2-3', speakerId: 'dragon', text: "Shhh... someone's sleeping by the pond." },
      { id: 'vp2-4', speakerId: 'tiny-hedgehog', text: "I'm awake. Unfortunately." },
      { id: 'vp2-5', speakerId: 'unicorn', text: 'Even the flowers seem happier when we care for them together.' },
    ],
    gathering: [
      { id: 'vp3-1', speakerId: 'little-owl', text: 'Every New Year, we gather beneath the wishing tree.' },
      { id: 'vp3-2', speakerId: 'rabbit', text: 'We make wishes for the year ahead!' },
      { id: 'vp3-3', speakerId: 'squirrel', text: 'And I always bring my very best shiny treasure!' },
      { id: 'vp3-4', speakerId: 'fox', text: 'Well, this year we have an extra guest.' },
      { id: 'vp3-5', speakerId: 'phoenix', text: 'Look beyond the square—the Wishing Tree is calling.' },
    ],
  },

  villageAreas: {
    arrival: [
      { id: 'va-1', speakerId: 'fox', text: 'Well, well! Look who made it!' },
      { id: 'va-2', speakerId: 'rabbit', text: "Welcome! We've been waiting for you!" },
      { id: 'va-3', speakerId: 'squirrel', text: "Come on! There's so much to show you!" },
    ],
    history: [
      { id: 'vh-1', speakerId: 'little-owl', text: 'Long ago, this place was nothing but trees and silence.' },
      { id: 'vh-2', speakerId: 'rabbit', text: 'Then we found each other!' },
      { id: 'vh-3', speakerId: 'fox', text: 'Some of us were easier to live with than others.' },
      { id: 'vh-4', speakerId: 'squirrel', text: 'Hey!' },
      { id: 'vh-5', speakerId: 'little-owl', text: 'And little by little, we made this place our home.' },
    ],
    garden: [
      { id: 'vg-1', speakerId: 'rabbit', text: 'I take care of all the flowers here!' },
      { id: 'vg-2', speakerId: 'unicorn', text: 'They seem happier when someone cares for them.' },
    ],
    treasure: [
      { id: 'vt-1', speakerId: 'squirrel', text: 'Welcome to my collection!' },
      { id: 'vt-2', speakerId: 'fox', text: "That's not a collection. That's a mountain." },
      { id: 'vt-3', speakerId: 'squirrel', text: "It's an organised mountain!" },
    ],
    resting: [
      { id: 'vr-1', speakerId: 'dragon', text: "Shhh... someone's sleeping." },
      { id: 'vr-2', speakerId: 'tiny-hedgehog', text: "I'm awake. Unfortunately." },
    ],
    storyteller: [
      { id: 'vs-1', speakerId: 'little-owl', text: 'Every little corner of this village has a story.' },
      { id: 'vs-2', speakerId: 'little-owl', text: 'Would you like to hear ours?' },
    ],
    clearing: [
      { id: 'vc-1', speakerId: 'phoenix', text: 'We all have something special to bring to this place.' },
      { id: 'vc-2', speakerId: 'nine-tailed-fox', text: 'And somehow, it all fits together.' },
    ],
    tradition: [
      { id: 'vtr-1', speakerId: 'little-owl', text: 'Every New Year, we gather beneath the wishing tree.' },
      { id: 'vtr-2', speakerId: 'rabbit', text: 'We make wishes for the year ahead!' },
      { id: 'vtr-3', speakerId: 'squirrel', text: 'And we always bring something special!' },
      { id: 'vtr-4', speakerId: 'fox', text: 'Well, this year we have an extra guest.' },
      { id: 'vtr-5', speakerId: 'phoenix', text: 'Perhaps this year will be even more magical.' },
    ],
    treeReveal: [
      { id: 'vw-1', speakerId: 'little-owl', text: "There's one more place we want you to see." },
      { id: 'vw-2', speakerId: 'fox', text: 'Come on. The best part is still waiting.' },
    ],
  },

  wishingTreePhases: {
    arrival: [
      { id: 'wt-a1', speakerId: 'rabbit', text: 'Here we are!' },
      { id: 'wt-a2', speakerId: 'squirrel', text: "Isn't it beautiful?" },
      { id: 'wt-a3', speakerId: 'fox', text: 'Well, this is where all the magic happens.' },
      { id: 'wt-a4', speakerId: 'little-owl', text: 'This tree has watched over our village for longer than any of us can remember.' },
      { id: 'wt-a5', speakerId: 'phoenix', text: 'And every year, something wonderful happens here.' },
    ],
    awakening: [
      { id: 'wt-w1', speakerId: 'squirrel', text: 'Did you see that?!' },
      { id: 'wt-w2', speakerId: 'rabbit', text: "It's glowing!" },
      { id: 'wt-w3', speakerId: 'little-owl', text: 'All ten wishes have awakened the tree.' },
      { id: 'wt-w4', speakerId: 'fox', text: 'Well... that was actually impressive.' },
      { id: 'wt-w5', speakerId: 'phoenix', text: 'Looks like the magic is ready.' },
    ],
    gatheringLead: [
      { id: 'wt-g1', speakerId: 'little-owl', text: 'Now that the wishes have been shared...' },
      { id: 'wt-g2', speakerId: 'rabbit', text: "There's something else we want to celebrate!" },
      { id: 'wt-g3', speakerId: 'fox', text: "Come on. Everyone's waiting!" },
    ],
  },

  forest: [],
  village: [],
  'wishing-tree': [],
  gathering: [
    { id: 'ga-1', speakerId: 'fox', text: 'Well, look at that! We actually managed to get everyone together.' },
    { id: 'ga-2', speakerId: 'squirrel', text: 'I brought decorations!' },
    { id: 'ga-3', speakerId: 'fox', text: 'You brought the entire forest.' },
    { id: 'ga-4', speakerId: 'rabbit', text: 'I think it looks lovely!' },
    { id: 'ga-5', speakerId: 'tiny-hedgehog', text: 'Is there a quiet corner? Preferably with a blanket?' },
    { id: 'ga-6', speakerId: 'dragon', text: 'Can we start celebrating now?' },
    { id: 'ga-7', speakerId: 'little-owl', text: 'Patience, everyone. We have a tradition to follow.' },
    { id: 'ga-8', speakerId: 'nine-tailed-fox', text: 'Tonight, we celebrate every wish, every little adventure and every new beginning.' },
    { id: 'ga-9', speakerId: 'unicorn', text: 'And our visitor is part of it this year!' },
  ],
  gatheringFinal: [
    { id: 'ga-final', speakerId: 'fox', text: "Well... you're not leaving before the celebration, are you?" },
  ],
  celebration: [
    { id: 'ce-1', speakerId: 'fox', text: 'Everyone ready? Because I am NOT waiting another year!' },
    { id: 'ce-2', speakerId: 'dragon', text: 'Finally! My moment has arrived!' },
    { id: 'ce-3', speakerId: 'tiny-hedgehog', text: "Wake me up when it's over." },
    { id: 'ce-4', speakerId: 'little-owl', text: 'Three... Two... One...' },
  ],
  finale: [
    { id: 'fn-1', speakerId: 'little-owl', text: 'Every journey leaves a little magic behind.' },
    { id: 'fn-2', speakerId: 'rabbit', text: "We're so happy you found your way here!" },
    { id: 'fn-3', speakerId: 'fox', text: "Well, don't be a stranger. We have snacks, you know." },
    { id: 'fn-4', speakerId: 'tiny-hedgehog', text: 'And somewhere to nap. Very important.' },
  ],
};

export function getDialoguesForScene(sceneId) {
  return DIALOGUES[sceneId] ?? [];
}

export function getForestChapterDialogues(chapterKey) {
  return DIALOGUES.forestChapters?.[chapterKey] ?? [];
}

export function getCharacterClickDialogues(characterId) {
  return DIALOGUES.characterClickDialogues?.[characterId] ?? [];
}

export function getVillagePageDialogues(pageKey) {
  return DIALOGUES.villagePages?.[pageKey] ?? [];
}

export function getVillageAreaDialogues(areaKey) {
  return DIALOGUES.villageAreas?.[areaKey] ?? [];
}

export function getWishingTreeDialogues(phaseKey) {
  return DIALOGUES.wishingTreePhases?.[phaseKey] ?? [];
}
