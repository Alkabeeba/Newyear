import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Dragon from '../../../components/characters/Dragon';
import Fox from '../../../components/characters/Fox';
import Rabbit from '../../../components/characters/Rabbit';
import NineTailedFox from '../../../components/characters/NineTailedFox';
import Unicorn from '../../../components/characters/Unicorn';
import Phoenix from '../../../components/characters/Phoenix';
import TinyHedgehog from '../../../components/characters/TinyHedgehog';
import Squirrel from '../../../components/characters/Squirrel';
import LittleOwl from '../../../components/characters/LittleOwl';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('tradition');

/**
 * Stop 7 — The Village's New Year Tradition.
 * Warm twilight lantern square where all nine friends gather and invite the
 * visitor to join their beloved annual Wishing Tree tradition.
 */
export default function NewYearTradition({ isActive, pointerOffset }) {
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2800,
  });

  return (
    <div className="v-area v-area--tradition">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vtrSky" cx="50%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#f5dfb4" />
            <stop offset="44%" stopColor="#9e8fb8" />
            <stop offset="100%" stopColor="#263c35" />
          </radialGradient>
          <radialGradient id="vtrGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 238, 174, 0.85)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vtrSky)" />
        <path d="M0 540 C360 490, 1080 490, 1440 540 L1440 900 L0 900 Z" fill="#3a5746" />
        <ellipse cx="720" cy="700" rx="520" ry="126" fill="url(#vtrGlow)" opacity="0.56" />

        {/* Glowing circle of festival lanterns */}
        {[240, 420, 620, 820, 1020, 1200].map((lx, i) => (
          <g key={lx}>
            <circle cx={lx} cy={380 + (i % 2) * 24} r="36" fill="url(#vtrGlow)" opacity="0.72" />
            <circle cx={lx} cy={380 + (i % 2) * 24} r="9" fill="#ffe8a6" stroke="#8f6c2e" strokeWidth="1.5" />
          </g>
        ))}
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 4}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="phoenix" className="v-actor--t-phoenix" storyText={activeSpeakerId === 'phoenix' ? activeText : null} bubbleAlign="center"><Phoenix /></InteractiveCharacter>
        <InteractiveCharacter characterId="little-owl" className="v-actor--t-owl" storyText={activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left"><LittleOwl /></InteractiveCharacter>
        <InteractiveCharacter characterId="unicorn" className="v-actor--t-unicorn" storyText={activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="center"><Unicorn /></InteractiveCharacter>
        <InteractiveCharacter characterId="nine-tailed-fox" className="v-actor--t-nine" storyText={activeSpeakerId === 'nine-tailed-fox' ? activeText : null} bubbleAlign="center"><NineTailedFox /></InteractiveCharacter>
        <InteractiveCharacter characterId="dragon" className="v-actor--t-dragon" storyText={activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="right"><Dragon /></InteractiveCharacter>
        <InteractiveCharacter characterId="fox" className="v-actor--t-fox" storyText={activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="left"><Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} /></InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="v-actor--t-rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="right"><Rabbit /></InteractiveCharacter>
        <InteractiveCharacter characterId="squirrel" className="v-actor--t-squirrel" storyText={activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center"><Squirrel /></InteractiveCharacter>
        <InteractiveCharacter characterId="tiny-hedgehog" className="v-actor--t-hog" storyText={activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="center"><TinyHedgehog /></InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
