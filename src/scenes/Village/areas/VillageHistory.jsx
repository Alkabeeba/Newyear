import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import LittleOwl from '../../../components/characters/LittleOwl';
import Rabbit from '../../../components/characters/Rabbit';
import Fox from '../../../components/characters/Fox';
import Squirrel from '../../../components/characters/Squirrel';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('history');

/**
 * Stop 1 — Village History: Little Owl shares how the nine friends found
 * this forgotten hollow long ago and slowly built a home together.
 */
export default function VillageHistory({ isActive, pointerOffset }) {
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2800,
  });

  return (
    <div className="v-area v-area--history">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vhSky" cx="50%" cy="32%" r="76%">
            <stop offset="0%" stopColor="#f5e7ca" />
            <stop offset="50%" stopColor="#d7bfa6" />
            <stop offset="100%" stopColor="#587360" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vhSky)" />
        <path d="M0 510 C320 458, 560 492, 720 476 C920 460, 1180 476, 1440 508 L1440 900 L0 900 Z" fill="#6f8e74" />
        <path d="M620 490 C560 590, 440 706, 300 900 L1140 900 C1000 706, 880 590, 820 490 Z" fill="#efe2ca" />

        {/* Wooden village archway framing the central square */}
        <path d="M380 620 L380 280 C380 120, 1060 120, 1060 280 L1060 620" fill="none" stroke="#6d4c32" strokeWidth="26" strokeLinecap="round" />
        <path d="M402 620 L402 288 C402 150, 1038 150, 1038 288 L1038 620" fill="none" stroke="#e8c77d" strokeWidth="2.5" opacity="0.65" />

        {/* Tiny wooden village fountain / wishing well at center */}
        <ellipse cx="720" cy="608" rx="76" ry="20" fill="#708475" stroke="#3c4c40" strokeWidth="2.5" />
        <ellipse cx="720" cy="602" rx="60" ry="13" fill="#89c4cc" opacity="0.8" />
        <path d="M664 598 L664 520 L776 520 L776 598" fill="none" stroke="#6b4a2f" strokeWidth="8" />
        <path d="M644 526 Q720 468 796 526 Z" fill="#b77777" stroke="#6e4444" strokeWidth="2.2" />

        {/* Branch for Little Owl */}
        <path d="M380 356 Q490 368 588 338" fill="none" stroke="#5b3e28" strokeWidth="18" strokeLinecap="round" />

        {/* Warm blossoms */}
        <g>
          <circle cx="448" cy="656" r="7" fill="#d99c9a" />
          <circle cx="468" cy="672" r="5.5" fill="#f2e8d5" />
          <circle cx="964" cy="658" r="7" fill="#b9a6d3" />
          <circle cx="988" cy="644" r="5.8" fill="#e8c77d" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="little-owl" className="v-actor--hist-owl" storyText={activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left">
          <LittleOwl />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="v-actor--hist-rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="center">
          <Rabbit />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="fox" className="v-actor--hist-fox" storyText={activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="right">
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="squirrel" className="v-actor--hist-squirrel" storyText={activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center">
          <Squirrel />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" pointerOffset={pointerOffset} />
    </div>
  );
}
