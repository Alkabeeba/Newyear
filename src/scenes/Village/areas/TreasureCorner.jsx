import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Squirrel from '../../../components/characters/Squirrel';
import Fox from '../../../components/characters/Fox';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('treasure');

/**
 * Area B — The Treasure Corner.
 * A tiny cottage porch overflowing with acorns, shiny pebbles, ribbons & jars;
 * Squirrel proudly defends its "organised mountain" while Fox teases gently.
 */
export default function TreasureCorner({ isActive, pointerOffset }) {
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2650,
  });

  return (
    <div className="v-area v-area--treasure">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vtSky" cx="50%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#f8e8c8" />
            <stop offset="56%" stopColor="#d8bc9d" />
            <stop offset="100%" stopColor="#586f5c" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vtSky)" />
        <path d="M0 530 C360 490, 980 486, 1440 532 L1440 900 L0 900 Z" fill="#637f65" />
        <path d="M0 640 C420 606, 1020 612, 1440 646 L1440 900 L0 900 Z" fill="#4b664f" />

        {/* Squirrel's cozy treasure cottage */}
        <g transform="translate(260, 260)">
          <rect x="44" y="138" width="320" height="232" rx="14" fill="#f3e7d1" stroke="#856d57" strokeWidth="3" />
          <path d="M0 152 Q204 -18 408 152 Z" fill="#9c6c4a" stroke="#5b3d27" strokeWidth="3" />
          <circle cx="204" cy="216" r="46" fill="#ffe8a6" stroke="#7d5e42" strokeWidth="4" />
          <path d="M120 370 L120 286 A38 38 0 0 1 196 286 L196 370 Z" fill="#6f4c34" />
        </g>

        {/* Delightful mound of "organised treasure" — acorns, shiny pebbles, ribbons & jars */}
        <g transform="translate(650, 560)">
          <ellipse cx="90" cy="118" rx="158" ry="42" fill="#8b6543" opacity="0.9" />
          {/* Golden acorns */}
          <ellipse cx="22" cy="96" rx="15" ry="18" fill="#e8c77d" stroke="#8c682b" strokeWidth="2" />
          <path d="M5 90 Q22 70 39 90 Z" fill="#613e22" />
          <ellipse cx="78" cy="76" rx="18" ry="22" fill="#f2cf7c" stroke="#8c682b" strokeWidth="2" />
          <path d="M58 68 Q78 46 98 68 Z" fill="#613e22" />
          <ellipse cx="144" cy="94" rx="14" ry="17" fill="#e8c77d" stroke="#8c682b" strokeWidth="2" />
          <path d="M128 88 Q144 70 160 88 Z" fill="#613e22" />
          {/* Shiny lavender & rose pebbles */}
          <ellipse cx="52" cy="112" rx="22" ry="13" fill="#b9a6d3" />
          <ellipse cx="118" cy="114" rx="24" ry="14" fill="#d99c9a" />
          <circle cx="104" cy="78" r="10" fill="#a8e2f5" opacity="0.9" />
          {/* Curled golden ribbon */}
          <path d="M0 112 Q42 84 96 108 T188 102" fill="none" stroke="#e8c77d" strokeWidth="6" strokeLinecap="round" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="squirrel" className="v-actor--tr-squirrel" storyText={activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center">
          <Squirrel />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="fox" className="v-actor--tr-fox" storyText={activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="right">
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="gold" pointerOffset={pointerOffset} />
    </div>
  );
}
