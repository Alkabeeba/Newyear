import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getForestChapterDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Unicorn from '../../../components/characters/Unicorn';
import Rabbit from '../../../components/characters/Rabbit';
import Fox from '../../../components/characters/Fox';
import Squirrel from '../../../components/characters/Squirrel';
import AmbientDiscoveries from '../AmbientDiscoveries';
import ForestFloraAndWildlife from '../ForestFloraAndWildlife';

const SCRIPT = getForestChapterDialogues('golden');

/**
 * Chapter 4 — The Golden Woodland (Warm Golden Sunlight).
 * Sunlit canopy, golden sunbeams, butterflies, floating petals, wooden signpost,
 * colourful flowers. Characters: Unicorn, Rabbit, Fox, and Squirrel.
 */
export default function GoldenWoodland({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const [signals, setSignals] = useState({ unicorn: 0, fox: 0, rabbit: 0, squirrel: 0 });
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2650,
  });

  const handleInteract = useCallback((id) => {
    if (id === 'unicorn') {
      setSignals((s) => ({ ...s, rabbit: s.rabbit + 1 }));
    } else if (id === 'fox') {
      setSignals((s) => ({ ...s, squirrel: s.squirrel + 1 }));
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.ch4-ray', {
        opacity: 0.72,
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.6,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="chapter chapter--golden">
      <svg className="chapter-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="ch4Sky" cx="52%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#fff4cf" />
            <stop offset="32%" stopColor="#f0d394" />
            <stop offset="68%" stopColor="#94ab86" />
            <stop offset="100%" stopColor="#3e5e4b" />
          </radialGradient>
          <linearGradient id="ch4Ray" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="rgba(255, 248, 214, 0.56)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </linearGradient>
          <linearGradient id="ch4Meadow" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#8fa87b" />
            <stop offset="52%" stopColor="#5c7e5d" />
            <stop offset="100%" stopColor="#314e3a" />
          </linearGradient>
          <linearGradient id="ch4Path" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#f2e4c4" />
            <stop offset="100%" stopColor="#c7a977" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#ch4Sky)" />

        {/* Radiant sunbeams streaming through golden foliage */}
        <polygon className="ch4-ray" points="280,0 470,0 760,900 420,900" fill="url(#ch4Ray)" opacity="0.5" />
        <polygon className="ch4-ray" points="650,0 840,0 1050,900 680,900" fill="url(#ch4Ray)" opacity="0.58" />
        <polygon className="ch4-ray" points="980,0 1160,0 1280,900 920,900" fill="url(#ch4Ray)" opacity="0.45" />

        {/* Warm distant sunlit trees */}
        <g fill="#5b7a5d" opacity="0.62">
          <path d="M130 0 L172 0 L186 640 L114 640 Z" />
          <path d="M330 0 L364 0 L376 620 L314 620 Z" />
          <path d="M1080 0 L1116 0 L1132 620 L1064 620 Z" />
          <path d="M1260 0 L1304 0 L1320 640 L1244 640 Z" />
        </g>

        {/* Sunlit meadow hills */}
        <path d="M0 540 C300 492, 540 538, 720 518 C900 498, 1140 512, 1440 546 L1440 900 L0 900 Z" fill="url(#ch4Meadow)" />

        {/* Wide welcoming sunlit golden pathway */}
        <path
          d="M652 518 C618 594, 536 654, 444 734 C372 798, 326 850, 290 900 L1150 900 C1106 842, 1044 786, 958 726 C874 666, 804 598, 772 518 Z"
          fill="url(#ch4Path)"
          opacity="0.9"
        />

        {/* Little glistening woodland brook curving along right meadow */}
        <path
          d="M1110 568 C1080 618, 1140 668, 1190 730 C1232 782, 1280 842, 1340 900 L1440 900 L1440 610 C1340 600, 1200 582, 1110 568 Z"
          fill="#80b8c2"
          opacity="0.62"
        />

        {/* Charming wooden signpost pointing ahead to Woodland Village */}
        <g transform="translate(972, 474)">
          <rect x="0" y="20" width="16" height="176" rx="5" fill="#6b4a2f" stroke="#3c2818" strokeWidth="2" />
          <path d="M-42 36 L68 36 L88 52 L68 68 L-42 68 Z" fill="#8f6642" stroke="#3c2818" strokeWidth="2" />
          <text
            x="22"
            y="57"
            textAnchor="middle"
            fill="#f9f0dc"
            fontSize="13.5"
            fontFamily="Georgia, serif"
            fontStyle="italic"
          >
            Village Ahead
          </text>
          <path d="M-26 78 L42 78 L58 92 L42 106 L-26 106 Z" fill="#7c5638" stroke="#3c2818" strokeWidth="2" />
        </g>

        {/* Golden & sage canopy foliage framing */}
        <path
          d="M-30 0 L1470 0 L1470 112 C1330 156, 1180 96, 1020 132 C860 166, 790 88, 720 100 C650 88, 560 166, 400 132 C240 96, 100 156, -30 112 Z"
          fill="#4e6e4d"
          opacity="0.88"
        />
        <g fill="#e8c77d" opacity="0.62">
          <circle cx="190" cy="96" r="34" />
          <circle cx="290" cy="64" r="28" />
          <circle cx="1160" cy="88" r="36" />
          <circle cx="1270" cy="60" r="28" />
        </g>

        {/* Abundant cheerful meadow flowers */}
        <g>
          <circle cx="268" cy="706" r="8" fill="#d99c9a" />
          <circle cx="292" cy="726" r="6.5" fill="#f2e8d5" />
          <circle cx="348" cy="668" r="7" fill="#b9a6d3" />
          <circle cx="386" cy="754" r="7.5" fill="#e8c77d" />
          <circle cx="220" cy="774" r="8.5" fill="#b9a6d3" />
          <circle cx="512" cy="618" r="6" fill="#d99c9a" />
          <circle cx="912" cy="632" r="6.5" fill="#e8c77d" />
          <circle cx="1050" cy="738" r="8" fill="#d99c9a" />
          <circle cx="1090" cy="712" r="6.5" fill="#f2e8d5" />
          <circle cx="1146" cy="768" r="7.5" fill="#b9a6d3" />
        </g>
      </svg>

      <ForestFloraAndWildlife variant="golden" />

      {/* Four cheerful characters conversing naturally in the sunlit clearing */}
      <div
        className="chapter-cast"
        style={{ transform: `translate3d(${pointerOffset.x * 6}px, ${pointerOffset.y * 4}px, 0)` }}
      >
        <InteractiveCharacter
          characterId="unicorn"
          className="actor--ch4-unicorn"
          storyText={activeSpeakerId === 'unicorn' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals.unicorn}
          onInteract={handleInteract}
        >
          <Unicorn />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="fox"
          className="actor--ch4-fox"
          storyText={activeSpeakerId === 'fox' ? activeText : null}
          bubbleAlign="left"
          companionSignal={signals.fox}
          onInteract={handleInteract}
        >
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="rabbit"
          className="actor--ch4-rabbit"
          storyText={activeSpeakerId === 'rabbit' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals.rabbit}
          onInteract={handleInteract}
        >
          <Rabbit />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="squirrel"
          className="actor--ch4-squirrel"
          storyText={activeSpeakerId === 'squirrel' ? activeText : null}
          bubbleAlign="right"
          companionSignal={signals.squirrel}
          onInteract={handleInteract}
        >
          <Squirrel />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="gold" showButterflies showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
