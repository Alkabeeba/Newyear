/**
 * Ten magical wishes hanging as delicate handmade illustrated cards
 * anchored directly onto the visible branches of The Ancient Wishing Tree.
 * Exact wording and emojis are preserved verbatim.
 */

export const WISHES = [
  {
    id: 'wish-1',
    number: 1,
    cardShape: 'rect',
    paperTone: 'cream',
    motif: 'stars',
    symbol: '✦',
    tilt: -7,
    position: { left: '14%', top: '31%' },
    cordLength: 32,
    message:
      '✨ May your stars align, your Wi-Fi stay connected, your salary arrive on time, and your problems learn to solve themselves. 🦋',
  },
  {
    id: 'wish-2',
    number: 2,
    cardShape: 'diamond',
    paperTone: 'rose',
    motif: 'clock',
    symbol: '◈',
    tilt: 6,
    position: { left: '21%', top: '18%' },
    cordLength: 26,
    message:
      '🐉 May dragons guard your savings, fairies bless your home, and your alarm clock develop some empathy. ⏰',
  },
  {
    id: 'wish-3',
    number: 3,
    cardShape: 'square',
    paperTone: 'lavender',
    motif: 'mushroom',
    symbol: '✧',
    tilt: -5,
    position: { left: '26%', top: '38%' },
    cordLength: 32,
    message:
      '🍄 May you find magical opportunities, unexpected treasures, good friends, and money in that pocket you forgot existed. 💰',
  },
  {
    id: 'wish-4',
    number: 4,
    cardShape: 'scroll',
    paperTone: 'gold',
    motif: 'moon',
    symbol: '☽',
    tilt: 7,
    position: { left: '32%', top: '12%' },
    cordLength: 26,
    message:
      '🌙 May your worries disappear like midnight pumpkins, your dreams grow wings, and your bank balance stop playing hide-and-seek. 🎃',
  },
  {
    id: 'wish-5',
    number: 5,
    cardShape: 'square',
    paperTone: 'sage',
    motif: 'crown',
    symbol: '★',
    tilt: -6,
    position: { left: '44%', top: '17%' },
    cordLength: 30,
    message:
      '🦊 May you have main-character luck, unlimited snacks, eight hours of sleep, and absolutely no unnecessary drama. 👑',
  },
  {
    id: 'wish-6',
    number: 6,
    cardShape: 'diamond',
    paperTone: 'cream',
    motif: 'spark',
    symbol: '❦',
    tilt: 5,
    position: { left: '56%', top: '16%' },
    cordLength: 30,
    message:
      '🧙 May the universe grant your wishes without making you go through seventeen difficult side quests. ✨',
  },
  {
    id: 'wish-7',
    number: 7,
    cardShape: 'rect',
    paperTone: 'gold',
    motif: 'honey',
    symbol: '✿',
    tilt: -7,
    position: { left: '61%', top: '33%' },
    cordLength: 34,
    message:
      '🐝 May your year be sweeter than honey, brighter than starlight, and significantly less stressful than last year. 🍯',
  },
  {
    id: 'wish-8',
    number: 8,
    cardShape: 'scroll',
    paperTone: 'rose',
    motif: 'door',
    symbol: '◇',
    tilt: 7,
    position: { left: '69%', top: '19%' },
    cordLength: 28,
    message:
      '🏰 May every door of opportunity open for you, except the door to unnecessary expenses. 🚪',
  },
  {
    id: 'wish-9',
    number: 9,
    cardShape: 'square',
    paperTone: 'lavender',
    motif: 'gem',
    symbol: '✦',
    tilt: -5,
    position: { left: '74%', top: '39%' },
    cordLength: 34,
    message:
      '🐈 May you live like a fairytale protagonist, sleep like a retired cat, and earn like someone who has discovered a secret treasure map. 💎',
  },
  {
    id: 'wish-10',
    number: 10,
    cardShape: 'diamond',
    paperTone: 'sage',
    motif: 'tulip',
    symbol: '❀',
    tilt: 6,
    position: { left: '84%', top: '30%' },
    cordLength: 30,
    message:
      '🌷 May your plants survive, your food never burn, your plans actually happen, and your happiness remain stubbornly permanent.',
  },
];

export function getWishById(id) {
  return WISHES.find((wish) => wish.id === id) ?? null;
}
