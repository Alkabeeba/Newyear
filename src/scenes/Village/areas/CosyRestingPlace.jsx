import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import TinyHedgehog from '../../../components/characters/TinyHedgehog';
import Dragon from '../../../components/characters/Dragon';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('resting');

/**
 * Area C — The Cosy Resting Place.
 * Soft cushions, warm woven blankets, glowing floor lanterns; Tiny Hedgehog
 * tries to nap while Dragon tiptoes quietly beside them.
 */
export default function CosyRestingPlace({ isActive, pointerOffset }) {
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2800,
  });

  return (
    <div className="v-area v-area--resting">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vrSky" cx="50%" cy="32%" r="76%">
            <stop offset="0%" stopColor="#ecd8be" />
            <stop offset="56%" stopColor="#8fa08b" />
            <stop offset="100%" stopColor="#2e4a3d" />
          </radialGradient>
          <radialGradient id="vrGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 232, 152, 0.85)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vrSky)" />
        <path d="M0 540 C340 492, 1100 492, 1440 540 L1440 900 L0 900 Z" fill="#4f6d57" />

        {/* Sheltering canopy bough & mossy nook */}
        <path d="M-20 0 L1460 0 L1460 190 C1180 250, 960 138, 720 164 C480 138, 260 250, -20 190 Z" fill="#325040" />

        {/* Plush cozy woven blanket & dusty-rose/lavender cushions */}
        <ellipse cx="640" cy="726" rx="310" ry="64" fill="#d99c9a" opacity="0.86" stroke="#9e6d6c" strokeWidth="3" />
        <ellipse cx="634" cy="712" rx="250" ry="44" fill="#f2e8d5" opacity="0.84" />
        <ellipse cx="470" cy="672" rx="68" ry="36" fill="#b9a6d3" stroke="#8573a1" strokeWidth="2.5" transform="rotate(-12 470 672)" />
        <ellipse cx="780" cy="676" rx="62" ry="34" fill="#e8c77d" stroke="#a68746" strokeWidth="2.5" transform="rotate(10 780 676)" />

        {/* Warm glowing floor lanterns */}
        <g>
          <circle cx="320" cy="660" r="64" fill="url(#vrGlow)" opacity="0.72" />
          <rect x="302" y="642" width="36" height="44" rx="10" fill="#ffe6a0" stroke="#7d5c2a" strokeWidth="3" />
          <circle cx="1060" cy="656" r="68" fill="url(#vrGlow)" opacity="0.72" />
          <rect x="1042" y="638" width="36" height="44" rx="10" fill="#ffe6a0" stroke="#7d5c2a" strokeWidth="3" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="tiny-hedgehog" className="v-actor--re-hog" storyText={activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="left">
          <TinyHedgehog />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="dragon" className="v-actor--re-dragon" storyText={activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="right">
          <Dragon />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" pointerOffset={pointerOffset} />
    </div>
  );
}
