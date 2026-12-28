import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getForestChapterDialogues } from '../../../data/dialogues';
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
import AmbientDiscoveries from '../AmbientDiscoveries';
import ForestFloraAndWildlife from '../ForestFloraAndWildlife';

const SCRIPT = getForestChapterDialogues('village');

/**
 * Chapter 5 — The Woodland Village Reveal (Warm Cream, Sage, Dusty Rose & Magical Gold).
 * Cozy fairytale cottages with glowing windows, strung lanterns, garden footbridge,
 * ALL NINE main characters inhabiting the village organically, and a distant majestic
 * glimpse of the Enormous Wishing Tree glowing beyond the rooftops.
 */
export default function WoodlandVillageReveal({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const [signals, setSignals] = useState({});
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 900,
    holdMs: 2800,
  });

  const handleInteract = useCallback((id) => {
    if (id === 'phoenix') {
      setSignals((s) => ({ ...s, dragon: (s.dragon ?? 0) + 1 }));
    } else if (id === 'squirrel') {
      setSignals((s) => ({ ...s, fox: (s.fox ?? 0) + 1 }));
    } else if (id === 'fox') {
      setSignals((s) => ({ ...s, 'tiny-hedgehog': (s['tiny-hedgehog'] ?? 0) + 1 }));
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.ch5-smoke', {
        y: -22,
        opacity: 0,
        duration: 4.2,
        repeat: -1,
        ease: 'sine.out',
        stagger: 1.1,
      });
      gsap.to('.ch5-tree-aura', {
        opacity: 0.96,
        scale: 1.08,
        transformOrigin: '50% 50%',
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.ch5-lantern', {
        opacity: 1,
        scale: 1.15,
        transformOrigin: '50% 50%',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="chapter chapter--village">
      <svg className="chapter-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="ch5Sky" cx="50%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#f9edd2" />
            <stop offset="34%" stopColor="#e8c8a2" />
            <stop offset="68%" stopColor="#b4a3c7" />
            <stop offset="100%" stopColor="#466052" />
          </radialGradient>
          <radialGradient id="ch5TreeGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 246, 206, 0.92)" />
            <stop offset="48%" stopColor="rgba(232, 199, 125, 0.36)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
          <linearGradient id="ch5Hill" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#86a083" />
            <stop offset="100%" stopColor="#4b6c55" />
          </linearGradient>
          <linearGradient id="ch5Path" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#f6ecda" />
            <stop offset="100%" stopColor="#d8c5a8" />
          </linearGradient>
          <radialGradient id="ch5WinGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 232, 152, 0.85)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#ch5Sky)" />

        {/* Distant majestic glowing Enormous Wishing Tree teaser! */}
        <g transform="translate(720, 316)">
          <circle className="ch5-tree-aura" cx="0" cy="-42" r="220" fill="url(#ch5TreeGlow)" opacity="0.72" />
          {/* Ancient colossal silhouette trunk & sweeping canopy */}
          <path d="M-38 158 C-26 92, -32 22, -46 -18 C-14 -8, 14 -8, 46 -18 C32 22, 26 92, 38 158 Z" fill="#5e4b3d" opacity="0.76" />
          <path
            d="M-210 -24 C-220 -110, -138 -178, 0 -190 C138 -178, 220 -110, 210 -24 C170 28, 92 22, 0 36 C-92 22, -170 28, -210 -24 Z"
            fill="#4d6d58"
            opacity="0.78"
          />
          {/* Tiny golden wish lights twinkling in its distant branches */}
          <g fill="#fff5cc">
            <circle cx="-96" cy="-58" r="4" />
            <circle cx="-42" cy="-102" r="4.8" />
            <circle cx="18" cy="-76" r="3.6" />
            <circle cx="88" cy="-92" r="4.5" />
            <circle cx="122" cy="-46" r="3.8" />
            <circle cx="-26" cy="-34" r="3.5" />
            <circle cx="48" cy="-28" r="4.2" />
          </g>
        </g>

        {/* Rolling sage hills framing the village */}
        <path d="M0 492 C280 426, 520 472, 720 448 C920 424, 1180 444, 1440 484 L1440 900 L0 900 Z" fill="url(#ch5Hill)" />

        {/* Winding cream-stone village pathway */}
        <path
          d="M668 486 C640 562, 540 622, 434 714 C350 786, 304 848, 276 900 L1164 900 C1126 840, 1068 780, 976 710 C872 630, 800 564, 772 486 Z"
          fill="url(#ch5Path)"
        />

        {/* Cozy meandering village stream & miniature footbridge */}
        <path
          d="M0 680 C180 656, 360 676, 520 712 C380 742, 220 738, 0 760 Z"
          fill="#8cc2c9"
          opacity="0.65"
        />
        <path d="M180 680 Q260 628 340 692" fill="none" stroke="#6d4c32" strokeWidth="14" strokeLinecap="round" />
        <path d="M184 656 Q260 606 336 668" fill="none" stroke="#8f6744" strokeWidth="7" strokeLinecap="round" />

        {/* Left cozy dusty-rose fairytale cottage */}
        <g transform="translate(132, 396)">
          <rect x="28" y="96" width="168" height="122" rx="10" fill="#f2e8d5" stroke="#8f7c68" strokeWidth="2.5" />
          <path d="M6 106 Q112 6 218 106 Z" fill="#b47474" stroke="#6e4444" strokeWidth="2.5" />
          <rect x="164" y="28" width="22" height="44" rx="3" fill="#856a5c" />
          <circle className="ch5-smoke" cx="175" cy="14" r="10" fill="#ffffff" opacity="0.52" />
          {/* Warm glowing windows & arched door */}
          <circle cx="76" cy="146" r="34" fill="url(#ch5WinGlow)" />
          <rect x="58" y="128" width="36" height="38" rx="14" fill="#ffe6a0" stroke="#7d5e42" strokeWidth="3" />
          <path d="M126 218 L126 168 A24 24 0 0 1 174 168 L174 218 Z" fill="#6f4a32" stroke="#4d3221" strokeWidth="2.5" />
          <circle cx="164" cy="194" r="3.5" fill="#e8c77d" />
        </g>

        {/* Right cozy sage-and-cream fairytale cottage */}
        <g transform="translate(1078, 408)">
          <rect x="22" y="88" width="176" height="122" rx="10" fill="#efe3cd" stroke="#8f7c68" strokeWidth="2.5" />
          <path d="M0 98 Q110 4 220 98 Z" fill="#658068" stroke="#3c5240" strokeWidth="2.5" />
          <rect x="42" y="24" width="22" height="42" rx="3" fill="#7c6356" />
          <circle className="ch5-smoke" cx="53" cy="10" r="9" fill="#ffffff" opacity="0.5" />
          <circle cx="148" cy="140" r="36" fill="url(#ch5WinGlow)" />
          <rect x="128" y="122" width="40" height="38" rx="14" fill="#ffe6a0" stroke="#7d5e42" strokeWidth="3" />
          <path d="M56 210 L56 162 A22 22 0 0 1 100 162 L100 210 Z" fill="#744d33" stroke="#4d3221" strokeWidth="2.5" />
          <circle cx="90" cy="186" r="3.5" fill="#e8c77d" />
        </g>

        {/* Strung festoon village lanterns */}
        <g>
          <path d="M318 468 Q720 554 1110 472" fill="none" stroke="#4a3c31" strokeWidth="2.2" />
          {[430, 560, 720, 880, 1005].map((lx, i) => {
            const ly = i === 2 ? 512 : i === 1 || i === 3 ? 506 : 494;
            return (
              <g key={lx}>
                <circle className="ch5-lantern" cx={lx} cy={ly + 8} r="24" fill="url(#ch5WinGlow)" opacity="0.72" />
                <circle cx={lx} cy={ly + 8} r="7" fill="#ffe8a6" stroke="#9e7430" strokeWidth="1.2" />
              </g>
            );
          })}
        </g>

        {/* Village flower beds */}
        <g>
          <circle cx="384" cy="642" r="7" fill="#d99c9a" />
          <circle cx="404" cy="656" r="5.5" fill="#f2e8d5" />
          <circle cx="430" cy="640" r="6" fill="#b9a6d3" />
          <circle cx="1018" cy="652" r="7" fill="#d99c9a" />
          <circle cx="1044" cy="638" r="6" fill="#e8c77d" />
          <circle cx="1072" cy="662" r="6.5" fill="#b9a6d3" />
        </g>
      </svg>

      <ForestFloraAndWildlife variant="village" />

      {/* Distant anticipation whisper pointing toward the Wishing Tree */}
      <div className="village-tree-hint" aria-hidden="true">
        <span>Beyond the rooftops, the Wishing Tree glows</span>
      </div>

      {/* ALL NINE main characters organically inhabiting the village */}
      <div
        className="chapter-cast"
        style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}
      >
        <InteractiveCharacter
          characterId="phoenix"
          className="actor--v-phoenix"
          storyText={activeSpeakerId === 'phoenix' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals.phoenix ?? 0}
          onInteract={handleInteract}
        >
          <Phoenix />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="little-owl"
          className="actor--v-owl"
          storyText={activeSpeakerId === 'little-owl' ? activeText : null}
          bubbleAlign="left"
          companionSignal={signals['little-owl'] ?? 0}
          onInteract={handleInteract}
        >
          <LittleOwl />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="dragon"
          className="actor--v-dragon"
          storyText={activeSpeakerId === 'dragon' ? activeText : null}
          bubbleAlign="right"
          companionSignal={signals.dragon ?? 0}
          onInteract={handleInteract}
        >
          <Dragon />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="unicorn"
          className="actor--v-unicorn"
          storyText={activeSpeakerId === 'unicorn' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals.unicorn ?? 0}
          onInteract={handleInteract}
        >
          <Unicorn />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="nine-tailed-fox"
          className="actor--v-nine"
          storyText={activeSpeakerId === 'nine-tailed-fox' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals['nine-tailed-fox'] ?? 0}
          onInteract={handleInteract}
        >
          <NineTailedFox />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="fox"
          className="actor--v-fox"
          storyText={activeSpeakerId === 'fox' ? activeText : null}
          bubbleAlign="left"
          companionSignal={signals.fox ?? 0}
          onInteract={handleInteract}
        >
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="rabbit"
          className="actor--v-rabbit"
          storyText={activeSpeakerId === 'rabbit' ? activeText : null}
          bubbleAlign="right"
          companionSignal={signals.rabbit ?? 0}
          onInteract={handleInteract}
        >
          <Rabbit />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="squirrel"
          className="actor--v-squirrel"
          storyText={activeSpeakerId === 'squirrel' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals.squirrel ?? 0}
          onInteract={handleInteract}
        >
          <Squirrel />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="tiny-hedgehog"
          className="actor--v-hedgehog"
          storyText={activeSpeakerId === 'tiny-hedgehog' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals['tiny-hedgehog'] ?? 0}
          onInteract={handleInteract}
        >
          <TinyHedgehog />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showButterflies showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
