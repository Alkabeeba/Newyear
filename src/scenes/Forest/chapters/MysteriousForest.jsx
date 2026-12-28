import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getForestChapterDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Fox from '../../../components/characters/Fox';
import Rabbit from '../../../components/characters/Rabbit';
import TinyHedgehog from '../../../components/characters/TinyHedgehog';
import AmbientDiscoveries from '../AmbientDiscoveries';
import ForestFloraAndWildlife from '../ForestFloraAndWildlife';

const SCRIPT = getForestChapterDialogues('mysterious');

/**
 * Chapter 1 — The Mysterious Forest (Deep Enchanted Green).
 * Enormous ancient trees, twisted roots, glowing mushrooms, creeping mist.
 * Characters: Fox, Rabbit, and Tiny Hedgehog conversing naturally.
 */
export default function MysteriousForest({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const [signals, setSignals] = useState({ fox: 0, rabbit: 0, 'tiny-hedgehog': 0 });
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 900,
    holdMs: 2700,
  });

  const handleInteract = useCallback((id) => {
    if (id === 'fox') {
      setSignals((s) => ({ ...s, 'tiny-hedgehog': s['tiny-hedgehog'] + 1 }));
    } else if (id === 'rabbit') {
      setSignals((s) => ({ ...s, fox: s.fox + 1 }));
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.ch1-vine', {
        rotation: (i) => (i % 2 === 0 ? 3 : -3),
        transformOrigin: '50% 0%',
        duration: 4.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });
      gsap.to('.ch1-shroom-glow', {
        opacity: 0.92,
        scale: 1.12,
        transformOrigin: '50% 50%',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.ch1-mist', {
        xPercent: 5,
        duration: 16,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="chapter chapter--mysterious">
      <svg className="chapter-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="ch1Sky" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#2c4e43" />
            <stop offset="46%" stopColor="#173028" />
            <stop offset="100%" stopColor="#091612" />
          </radialGradient>
          <linearGradient id="ch1Path" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#466151" />
            <stop offset="100%" stopColor="#1b2c24" />
          </linearGradient>
          <radialGradient id="ch1Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 199, 125, 0.72)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
          <linearGradient id="ch1Ray" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(242, 232, 213, 0.14)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </linearGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#ch1Sky)" />

        {/* Distant ancient silhouettes */}
        <g fill="#122720" opacity="0.72">
          <path d="M160 0 L204 0 L218 700 L144 700 Z" />
          <path d="M350 0 L382 0 L398 690 L336 690 Z" />
          <path d="M510 0 L534 0 L544 670 L496 670 Z" />
          <path d="M900 0 L928 0 L942 670 L888 670 Z" />
          <path d="M1050 0 L1088 0 L1106 690 L1036 690 Z" />
          <path d="M1230 0 L1278 0 L1296 700 L1212 700 Z" />
        </g>

        {/* Soft muted shafts */}
        <polygon points="500,0 640,0 860,880 560,880" fill="url(#ch1Ray)" />

        {/* Deep floor & narrow winding path */}
        <path d="M0 590 C320 558, 540 582, 720 568 C900 554, 1140 568, 1440 594 L1440 900 L0 900 Z" fill="#13261f" />
        <path
          d="M668 564 C652 630, 560 676, 488 738 C422 794, 398 848, 378 900 L1044 900 C1002 836, 944 776, 864 720 C796 672, 766 626, 754 564 Z"
          fill="url(#ch1Path)"
        />

        {/* Colossal twisted framing trees & creeping roots */}
        <g fill="#1c1915">
          <path d="M-20 0 L225 0 C210 180, 210 390, 248 630 C276 720, 355 790, 448 830 C350 825, 270 800, 195 835 L-20 880 Z" />
          <path d="M1460 0 L1215 0 C1230 180, 1230 390, 1192 630 C1164 720, 1085 790, 992 830 C1090 825, 1170 800, 1245 835 L1460 880 Z" />
        </g>
        {/* Overhanging branches */}
        <path d="M170 90 C310 148, 465 184, 620 156 C495 198, 345 212, 185 162 Z" fill="#221b15" />
        <path d="M1270 90 C1130 148, 975 184, 820 156 C945 198, 1095 212, 1255 162 Z" fill="#221b15" />

        {/* Canopy foliage */}
        <path
          d="M-30 0 L1470 0 L1470 148 C1340 186, 1200 132, 1060 166 C920 198, 820 112, 720 128 C620 112, 520 198, 380 166 C240 132, 100 186, -30 148 Z"
          fill="#0f201a"
        />

        {/* Hanging vines */}
        <g className="ch1-vine">
          <path d="M292 128 C280 220, 304 310, 290 395" fill="none" stroke="#3f5d48" strokeWidth="2.6" />
          <ellipse cx="284" cy="212" rx="9" ry="4.5" fill="#5e7c64" transform="rotate(-24 284 212)" />
          <ellipse cx="298" cy="284" rx="10" ry="5" fill="#4f6c56" transform="rotate(26 298 284)" />
        </g>
        <g className="ch1-vine">
          <path d="M1146 132 C1158 220, 1134 310, 1148 395" fill="none" stroke="#3f5d48" strokeWidth="2.6" />
          <ellipse cx="1154" cy="216" rx="9" ry="4.5" fill="#5e7c64" transform="rotate(24 1154 216)" />
          <ellipse cx="1140" cy="288" rx="10" ry="5" fill="#4f6c56" transform="rotate(-26 1140 288)" />
        </g>

        {/* Glowing mushrooms nestled near roots */}
        <g>
          <circle className="ch1-shroom-glow" cx="348" cy="708" r="52" fill="url(#ch1Glow)" opacity="0.65" />
          <path d="M336 734 Q334 714 338 702" stroke="#d9cbb6" strokeWidth="6" strokeLinecap="round" />
          <path d="M312 706 C316 680, 362 680, 366 706 Z" fill="#e8c77d" />

          <circle className="ch1-shroom-glow" cx="1096" cy="712" r="46" fill="url(#ch1Glow)" opacity="0.6" />
          <path d="M1094 736 Q1092 718 1096 708" stroke="#d9cbb6" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M1072 710 C1076 688, 1118 688, 1122 710 Z" fill="#b9a6d3" />
        </g>

        {/* Tiny hidden woodland flowers along edges */}
        <g opacity="0.82">
          <circle cx="430" cy="738" r="4" fill="#d99c9a" />
          <circle cx="446" cy="748" r="3.2" fill="#f2e8d5" />
          <circle cx="998" cy="746" r="4.2" fill="#f2e8d5" />
          <circle cx="1014" cy="734" r="3.4" fill="#e8c77d" />
        </g>
      </svg>

      <ForestFloraAndWildlife variant="mysterious" />

      <div className="chapter-mist ch1-mist" aria-hidden="true" />

      {/* Natural interactive character ensemble conversing above their heads */}
      <div
        className="chapter-cast"
        style={{ transform: `translate3d(${pointerOffset.x * 6}px, ${pointerOffset.y * 4}px, 0)` }}
      >
        <InteractiveCharacter
          characterId="fox"
          className="actor--ch1-fox"
          storyText={activeSpeakerId === 'fox' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals.fox}
          onInteract={handleInteract}
        >
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="rabbit"
          className="actor--ch1-rabbit"
          storyText={activeSpeakerId === 'rabbit' ? activeText : null}
          bubbleAlign="right"
          companionSignal={signals.rabbit}
          onInteract={handleInteract}
        >
          <Rabbit />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="tiny-hedgehog"
          className="actor--ch1-hedgehog"
          storyText={activeSpeakerId === 'tiny-hedgehog' ? activeText : null}
          bubbleAlign="left"
          companionSignal={signals['tiny-hedgehog']}
          onInteract={handleInteract}
        >
          <TinyHedgehog />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="green" pointerOffset={pointerOffset} />
    </div>
  );
}
