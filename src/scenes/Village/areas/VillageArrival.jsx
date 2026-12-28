import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Fox from '../../../components/characters/Fox';
import Rabbit from '../../../components/characters/Rabbit';
import Squirrel from '../../../components/characters/Squirrel';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('arrival');

/**
 * Stop 0 — Arrival: Wide sunlit-golden welcome into the hidden Woodland Village,
 * featuring cozy cottages, chimney smoke, wooden welcome sign, and greeting trio.
 */
export default function VillageArrival({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 900,
    holdMs: 2650,
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.va-smoke', { y: -22, opacity: 0, duration: 4.1, repeat: -1, ease: 'sine.out', stagger: 1.0 });
      gsap.to('.va-lantern', { opacity: 1, scale: 1.14, transformOrigin: '50% 50%', duration: 2.3, repeat: -1, yoyo: true, ease: 'sine.inOut', stagger: 0.35 });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="v-area v-area--arrival">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vaSky" cx="50%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#fbf0d5" />
            <stop offset="40%" stopColor="#e8cca6" />
            <stop offset="76%" stopColor="#a7b49b" />
            <stop offset="100%" stopColor="#52705d" />
          </radialGradient>
          <radialGradient id="vaWin" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 232, 152, 0.9)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
          <linearGradient id="vaGrass" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#92ab87" />
            <stop offset="100%" stopColor="#4f6f58" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vaSky)" />
        {/* Soft distant woodland crown */}
        <g fill="#6d8c73" opacity="0.48">
          <circle cx="160" cy="400" r="160" />
          <circle cx="420" cy="360" r="140" />
          <circle cx="1020" cy="370" r="150" />
          <circle cx="1290" cy="410" r="170" />
        </g>

        <path d="M0 490 C300 430, 560 472, 720 452 C920 430, 1180 450, 1440 490 L1440 900 L0 900 Z" fill="url(#vaGrass)" />

        {/* Winding cream cobblestone lane */}
        <path d="M640 478 C610 564, 510 634, 396 728 C320 790, 286 846, 266 900 L1174 900 C1140 842, 1084 786, 986 716 C874 636, 796 566, 768 478 Z" fill="#f3e7d1" />

        {/* Cozy left dusty-rose cottage */}
        <g transform="translate(120, 354)">
          <rect x="30" y="96" width="180" height="132" rx="10" fill="#f4ead8" stroke="#8e7863" strokeWidth="2.5" />
          <path d="M4 106 Q120 4 236 106 Z" fill="#c28382" stroke="#754948" strokeWidth="2.5" />
          <rect x="172" y="24" width="24" height="48" rx="3" fill="#8b6f60" />
          <circle className="va-smoke" cx="184" cy="10" r="10" fill="#fffaf0" opacity="0.58" />
          <circle cx="80" cy="148" r="36" fill="url(#vaWin)" />
          <rect x="60" y="130" width="40" height="38" rx="16" fill="#ffe8a6" stroke="#7d5e42" strokeWidth="3" />
          <path d="M132 228 L132 172 A26 26 0 0 1 184 172 L184 228 Z" fill="#704c34" stroke="#4d3221" strokeWidth="2.5" />
        </g>

        {/* Cozy center-back cream cottage */}
        <g transform="translate(606, 308)">
          <rect x="20" y="72" width="160" height="106" rx="8" fill="#efe2ca" stroke="#8a7560" strokeWidth="2" />
          <path d="M0 80 Q100 0 200 80 Z" fill="#708b72" stroke="#425844" strokeWidth="2" />
          <circle cx="100" cy="120" r="28" fill="url(#vaWin)" />
          <rect x="82" y="106" width="36" height="30" rx="12" fill="#ffe8a6" stroke="#7d5e42" strokeWidth="2.5" />
          <rect x="142" y="18" width="18" height="36" rx="3" fill="#7d6456" />
          <circle className="va-smoke" cx="151" cy="6" r="8" fill="#fffaf0" opacity="0.55" />
        </g>

        {/* Cozy right sage cottage */}
        <g transform="translate(1090, 366)">
          <rect x="20" y="92" width="184" height="130" rx="10" fill="#f1e5cf" stroke="#8c7762" strokeWidth="2.5" />
          <path d="M-2 102 Q112 4 226 102 Z" fill="#6f8c73" stroke="#3f5743" strokeWidth="2.5" />
          <circle cx="144" cy="144" r="36" fill="url(#vaWin)" />
          <rect x="122" y="126" width="44" height="38" rx="16" fill="#ffe8a6" stroke="#7d5e42" strokeWidth="3" />
          <path d="M56 222 L56 168 A24 24 0 0 1 104 168 L104 222 Z" fill="#704c34" stroke="#4d3221" strokeWidth="2.5" />
        </g>

        {/* Strung warm festoon lanterns */}
        <path d="M312 430 Q720 516 1110 434" fill="none" stroke="#5c4c3c" strokeWidth="2.4" />
        {[430, 575, 720, 865, 1005].map((lx, i) => {
          const ly = i === 2 ? 474 : i === 1 || i === 3 ? 468 : 456;
          return (
            <g key={lx}>
              <circle className="va-lantern" cx={lx} cy={ly + 8} r="24" fill="url(#vaWin)" opacity="0.78" />
              <circle cx={lx} cy={ly + 8} r="7" fill="#ffeaa8" stroke="#9e7430" strokeWidth="1.2" />
            </g>
          );
        })}

        {/* Charming wooden welcome sign */}
        <g transform="translate(720, 540)">
          <rect x="-126" y="-44" width="252" height="58" rx="12" fill="#8f6744" stroke="#4b321f" strokeWidth="3" />
          <rect x="-118" y="-36" width="236" height="42" rx="8" fill="#a27750" stroke="#e8c77d" strokeWidth="1.2" opacity="0.72" />
          <rect x="-6" y="14" width="12" height="72" rx="4" fill="#6b4a2f" />
          <text
            x="0"
            y="-10"
            textAnchor="middle"
            fill="#fff8e8"
            fontSize="18"
            fontFamily="Georgia, serif"
            fontStyle="italic"
          >
            Welcome to our little home!
          </text>
        </g>

        {/* Small wooden fences & garden blooms */}
        <g fill="#7c5b3e" opacity="0.88">
          <rect x="86" y="596" width="10" height="44" rx="3" />
          <rect x="130" y="596" width="10" height="44" rx="3" />
          <rect x="174" y="596" width="10" height="44" rx="3" />
          <rect x="78" y="610" width="114" height="6" rx="2" />
        </g>
        <g>
          <circle cx="384" cy="642" r="7" fill="#d99c9a" />
          <circle cx="406" cy="656" r="5.5" fill="#f2e8d5" />
          <circle cx="1028" cy="646" r="7.5" fill="#d99c9a" />
          <circle cx="1056" cy="660" r="6" fill="#e8c77d" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="fox" className="v-actor--arr-fox" storyText={activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="left">
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="v-actor--arr-rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="center">
          <Rabbit />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="squirrel" className="v-actor--arr-squirrel" storyText={activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="right">
          <Squirrel />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
