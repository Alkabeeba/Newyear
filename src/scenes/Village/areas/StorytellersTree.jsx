import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import LittleOwl from '../../../components/characters/LittleOwl';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('storyteller');

/**
 * Area D — The Storyteller's Tree.
 * A grand old tree fitted with a wooden reading platform, hanging lanterns,
 * tiny storybooks, and Little Owl watching over the whole village.
 */
export default function StorytellersTree({ isActive, pointerOffset }) {
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2800,
  });

  return (
    <div className="v-area v-area--storyteller">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vsSky" cx="50%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#f5e7c9" />
            <stop offset="48%" stopColor="#b9a9c8" />
            <stop offset="100%" stopColor="#355245" />
          </radialGradient>
          <radialGradient id="vsLantern" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 238, 174, 0.9)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vsSky)" />
        <path d="M0 590 C360 546, 1080 546, 1440 592 L1440 900 L0 900 Z" fill="#466451" />

        {/* Grand Storyteller's Tree trunk & sweeping canopy */}
        <path d="M560 760 C580 560, 560 360, 510 180 L930 180 C880 360, 860 560, 880 760 Z" fill="#4f3929" />
        <path d="M220 220 C200 60, 460 -20, 720 -10 C980 -20, 1240 60, 1220 220 C1060 300, 890 250, 720 280 C550 250, 380 300, 220 220 Z" fill="#3a5c46" />

        {/* Cozy wooden platform & curved railing wrapped around trunk */}
        <rect x="440" y="512" width="560" height="32" rx="10" fill="#8d6542" stroke="#452f1e" strokeWidth="3" />
        <path d="M460 512 L460 448 L980 448 L980 512" fill="none" stroke="#6d4b2f" strokeWidth="10" strokeLinecap="round" />

        {/* Stacked tiny leather-bound storybooks on the platform */}
        <g transform="translate(812, 466)">
          <rect x="0" y="24" width="68" height="22" rx="4" fill="#b47474" stroke="#6e4444" strokeWidth="2" />
          <rect x="8" y="6" width="56" height="20" rx="4" fill="#6f8c73" stroke="#3c5240" strokeWidth="2" />
          <rect x="16" y="-10" width="44" height="18" rx="4" fill="#e8c77d" stroke="#8f6c2e" strokeWidth="2" />
        </g>

        {/* Warm hanging lanterns from branches */}
        <g>
          <path d="M412 246 L412 342" stroke="#3e2d1e" strokeWidth="3" />
          <circle cx="412" cy="364" r="52" fill="url(#vsLantern)" opacity="0.72" />
          <ellipse cx="412" cy="364" rx="14" ry="18" fill="#ffe8a6" stroke="#8f6c2e" strokeWidth="2" />

          <path d="M1028 246 L1028 348" stroke="#3e2d1e" strokeWidth="3" />
          <circle cx="1028" cy="370" r="52" fill="url(#vsLantern)" opacity="0.72" />
          <ellipse cx="1028" cy="370" rx="14" ry="18" fill="#ffe8a6" stroke="#8f6c2e" strokeWidth="2" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="little-owl" className="v-actor--st-owl" storyText={activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="center">
          <LittleOwl />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
