import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import NineTailedFox from '../../../components/characters/NineTailedFox';
import Phoenix from '../../../components/characters/Phoenix';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('clearing');

/**
 * Area E — The Magical Clearing.
 * Luminous open meadow with glowing plants and soft floating particles;
 * Nine-tailed Fox and Phoenix share a quiet, radiant moment together.
 */
export default function MagicalClearing({ isActive, pointerOffset }) {
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2800,
  });

  return (
    <div className="v-area v-area--clearing">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vcSky" cx="50%" cy="32%" r="76%">
            <stop offset="0%" stopColor="#f5e6cf" />
            <stop offset="38%" stopColor="#c9b4d9" />
            <stop offset="76%" stopColor="#5e7f76" />
            <stop offset="100%" stopColor="#264038" />
          </radialGradient>
          <radialGradient id="vcPool" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 246, 210, 0.72)" />
            <stop offset="55%" stopColor="rgba(185, 166, 211, 0.25)" />
            <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vcSky)" />
        <path d="M0 540 C360 486, 1080 486, 1440 540 L1440 900 L0 900 Z" fill="#466959" />
        <ellipse cx="720" cy="640" rx="460" ry="120" fill="url(#vcPool)" />

        {/* Glowing botanical clusters framing the clearing */}
        <g>
          <circle cx="240" cy="660" r="26" fill="#b9a6d3" opacity="0.65" />
          <circle cx="290" cy="692" r="18" fill="#e8c77d" opacity="0.72" />
          <circle cx="1160" cy="680" r="24" fill="#d99c9a" opacity="0.65" />
          <circle cx="1210" cy="652" r="20" fill="#a8e2f5" opacity="0.68" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="nine-tailed-fox" className="v-actor--cl-nine" storyText={activeSpeakerId === 'nine-tailed-fox' ? activeText : null} bubbleAlign="center">
          <NineTailedFox />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="phoenix" className="v-actor--cl-phoenix" storyText={activeSpeakerId === 'phoenix' ? activeText : null} bubbleAlign="right">
          <Phoenix />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="purple" showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
