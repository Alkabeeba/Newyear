import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getForestChapterDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import NineTailedFox from '../../../components/characters/NineTailedFox';
import Phoenix from '../../../components/characters/Phoenix';
import WoodenBridge from '../WoodenBridge';
import AmbientDiscoveries from '../AmbientDiscoveries';
import ForestFloraAndWildlife from '../ForestFloraAndWildlife';

const SCRIPT = getForestChapterDialogues('moonlit');

/**
 * Chapter 3 — The Moonlit Blue Forest (Mystical Blue, Cyan & Silver).
 * Moonlit sky, glowing pale moon, sparkling stream, prominent curved wooden bridge,
 * blue glowing mushrooms, Nine-tailed Fox and radiant Phoenix.
 */
export default function MoonlitBlueForest({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const [signals, setSignals] = useState({ 'nine-tailed-fox': 0, phoenix: 0 });
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2800,
  });

  const handleInteract = useCallback((id) => {
    if (id === 'phoenix') {
      setSignals((s) => ({ ...s, 'nine-tailed-fox': s['nine-tailed-fox'] + 1 }));
    } else if (id === 'nine-tailed-fox') {
      setSignals((s) => ({ ...s, phoenix: s.phoenix + 1 }));
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.ch3-orb', {
        y: -14,
        opacity: 0.96,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });
      gsap.to('.ch3-mist', {
        xPercent: -5,
        duration: 15,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="chapter chapter--moonlit">
      <svg className="chapter-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="ch3Sky" cx="50%" cy="22%" r="72%">
            <stop offset="0%" stopColor="#6ea5c8" />
            <stop offset="34%" stopColor="#265475" />
            <stop offset="68%" stopColor="#122f46" />
            <stop offset="100%" stopColor="#081826" />
          </radialGradient>
          <radialGradient id="ch3MoonGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 248, 255, 0.92)" />
            <stop offset="40%" stopColor="rgba(148, 214, 242, 0.36)" />
            <stop offset="100%" stopColor="rgba(148, 214, 242, 0)" />
          </radialGradient>
          <linearGradient id="ch3Ray" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="rgba(210, 242, 255, 0.22)" />
            <stop offset="100%" stopColor="rgba(130, 206, 238, 0)" />
          </linearGradient>
          <radialGradient id="ch3BlueShroom" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(150, 230, 255, 0.78)" />
            <stop offset="100%" stopColor="rgba(150, 230, 255, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#ch3Sky)" />

        {/* Luminous silver moon */}
        <circle cx="720" cy="186" r="175" fill="url(#ch3MoonGlow)" />
        <circle cx="720" cy="186" r="56" fill="#eef9ff" opacity="0.92" />

        {/* Blue moonlight shafts */}
        <polygon points="620,160 820,160 1120,860 320,860" fill="url(#ch3Ray)" />

        {/* Distant misty indigo pines & trunks */}
        <g fill="#0e2638" opacity="0.72">
          <path d="M120 0 L166 0 L182 700 L104 700 Z" />
          <path d="M310 0 L344 0 L360 660 L292 660 Z" />
          <path d="M1090 0 L1128 0 L1144 660 L1072 660 Z" />
          <path d="M1270 0 L1320 0 L1338 700 L1250 700 Z" />
        </g>

        {/* Subtle blue-teal banks */}
        <path d="M0 590 C280 564, 520 578, 720 568 C920 558, 1160 572, 1440 592 L1440 900 L0 900 Z" fill="#112b3d" />

        {/* Blue glowing mushrooms */}
        <g>
          <circle cx="212" cy="648" r="68" fill="url(#ch3BlueShroom)" opacity="0.65" />
          <path d="M208 690 Q206 664 212 646" stroke="#cfe8f5" strokeWidth="8" strokeLinecap="round" />
          <path d="M174 650 C180 618, 244 618, 250 650 Z" fill="#7ecdf0" />

          <circle cx="1224" cy="656" r="72" fill="url(#ch3BlueShroom)" opacity="0.65" />
          <path d="M1226 696 Q1228 670 1222 652" stroke="#cfe8f5" strokeWidth="8" strokeLinecap="round" />
          <path d="M1186 656 C1192 624, 1258 624, 1264 656 Z" fill="#7ecdf0" />
        </g>

        {/* Floating silver lights drifting above water */}
        <g>
          <circle className="ch3-orb" cx="420" cy="542" r="14" fill="url(#ch3BlueShroom)" />
          <circle className="ch3-orb" cx="420" cy="542" r="3.5" fill="#ffffff" />
          <circle className="ch3-orb" cx="720" cy="500" r="18" fill="url(#ch3BlueShroom)" />
          <circle className="ch3-orb" cx="720" cy="500" r="4.2" fill="#ffffff" />
          <circle className="ch3-orb" cx="1010" cy="546" r="14" fill="url(#ch3BlueShroom)" />
          <circle className="ch3-orb" cx="1010" cy="546" r="3.5" fill="#ffffff" />
        </g>

        {/* Framing colossal moonlit trunks */}
        <path d="M-24 0 L170 0 C158 210, 162 430, 198 690 L-24 820 Z" fill="#0b1d2b" />
        <path d="M1464 0 L1270 0 C1282 210, 1278 430, 1242 690 L1464 820 Z" fill="#0b1d2b" />
      </svg>

      {/* Prominent curved silver-blue moonlit wooden bridge spanning sparkling stream */}
      <div className="chapter-moonlit-bridge">
        <WoodenBridge variant="moonlit" />
      </div>

      <ForestFloraAndWildlife variant="moonlit" />

      <div className="chapter-mist ch3-mist" aria-hidden="true" />

      {/* Graceful Nine-tailed Fox & radiant Phoenix */}
      <div
        className="chapter-cast"
        style={{ transform: `translate3d(${pointerOffset.x * 6}px, ${pointerOffset.y * 4}px, 0)` }}
      >
        <InteractiveCharacter
          characterId="nine-tailed-fox"
          className="actor--ch3-nine"
          storyText={activeSpeakerId === 'nine-tailed-fox' ? activeText : null}
          bubbleAlign="center"
          bubbleTone="moonlit"
          companionSignal={signals['nine-tailed-fox']}
          onInteract={handleInteract}
        >
          <NineTailedFox />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="phoenix"
          className="actor--ch3-phoenix"
          storyText={activeSpeakerId === 'phoenix' ? activeText : null}
          bubbleAlign="right"
          bubbleTone="moonlit"
          companionSignal={signals.phoenix}
          onInteract={handleInteract}
        >
          <Phoenix />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="blue" pointerOffset={pointerOffset} />
    </div>
  );
}
