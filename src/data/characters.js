/**
 * Registry of the nine main inhabitants of The Enchanted Wishing Grove.
 * All nine are main characters with equal standing.
 */

export const CHARACTERS = [
  {
    id: 'dragon',
    name: 'Dragon',
    assetPath: null,
    description: 'A playful little emerald-and-gold woodland dragon who delights in tiny magical sparks.',
    personality: 'Mischievous, proud, and warm-hearted',
    homeSceneId: 'forest',
  },
  {
    id: 'fox',
    name: 'Fox',
    assetPath: null,
    description: 'A curious woodland fox who greets visitors outside the ancient wooden doors and along the path.',
    personality: 'Warm, witty, and welcoming',
    homeSceneId: 'entrance',
  },
  {
    id: 'rabbit',
    name: 'Rabbit',
    assetPath: null,
    description: 'A gentle woodland rabbit who hops cheerfully along mossy bends and sunny clearings.',
    personality: 'Excited, playful, and reassuring',
    homeSceneId: 'forest',
  },
  {
    id: 'nine-tailed-fox',
    name: 'Nine-tailed Fox',
    assetPath: null,
    description: 'A graceful luminous fox with nine silver-lavender tails watching over the moonlit bridge.',
    personality: 'Serene, poetic, and quietly radiant',
    homeSceneId: 'forest',
  },
  {
    id: 'unicorn',
    name: 'Unicorn',
    assetPath: null,
    description: 'A gentle pearl-cream unicorn standing gracefully among sunlit wildflowers.',
    personality: 'Calm, luminous, and kind',
    homeSceneId: 'forest',
  },
  {
    id: 'phoenix',
    name: 'Phoenix',
    assetPath: null,
    description: 'A radiant golden-rose phoenix drifting above the moonlit stream in trails of soft light.',
    personality: 'Wondrous, graceful, and uplifting',
    homeSceneId: 'forest',
  },
  {
    id: 'tiny-hedgehog',
    name: 'Tiny Hedgehog',
    assetPath: null,
    description: 'A cozy little hedgehog nestled among tree roots who strongly values afternoon naps.',
    personality: 'Sleepy, gently grumpy, and endearing',
    homeSceneId: 'forest',
  },
  {
    id: 'squirrel',
    name: 'Squirrel',
    assetPath: null,
    description: 'A lively squirrel forever collecting shiny acorns, pebbles, and "treasure."',
    personality: 'Energetic, curious, and observant',
    homeSceneId: 'forest',
  },
  {
    id: 'little-owl',
    name: 'Little Owl',
    assetPath: null,
    description: 'A watchful little owl perched among ancient branches and glowing mushrooms.',
    personality: 'Dryly amused, wise, and caring',
    homeSceneId: 'forest',
  },
];

export function getCharacterById(id) {
  return CHARACTERS.find((character) => character.id === id) ?? null;
}
