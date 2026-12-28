import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getForestChapterDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Squirrel from '../../../components/characters/Squirrel';
import LittleOwl from '../../../components/characters/LittleOwl';
import Dragon from '../../../components/characters/Dragon';
import AmbientDiscoveries from '../AmbientDiscoveries';
import ForestFloraAndWildlife from '../ForestFloraAndWildlife';

const SCRIPT = getForestChapterDialogues('mushrooms');

/**
 * Chapter 2 — The Glowing Mushroom Woods (Lavender, Emerald & Magical Purple).
 * Oversized bioluminescent mushrooms, illuminated stepping stones, glowing blooms.
 * Characters: Squirrel, Little Owl, and Dragon.
 */
export default function GlowingMushroomWoods({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const [signals, setSignals] = useState({ squirrel: 0, 'little-owl': 0, dragon: 0 });
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2700,
  });

  const handleInteract = useCallback((id) => {
    if (id === 'squirrel') {
      setSignals((s) => ({ ...s, 'little-owl': s['little-owl'] + 1 }));
    } else if (id === 'dragon') {
      setSignals((s) => ({ ...s, squirrel: s.squirrel + 1 }));
    }
  }, []);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.ch2-glow', {
        opacity: 0.96,
        scale: 1.12,
        transformOrigin: '50% 50%',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.35, from: 'random' },
      });
      gsap.to('.ch2-stone', {
        opacity: 0.92,
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.3,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="chapter chapter--mushrooms">
      <svg className="chapter-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="ch2Sky" cx="50%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#635182" />
            <stop offset="44%" stopColor="#2c3e45" />
            <stop offset="100%" stopColor="#12211d" />
          </radialGradient>
          <radialGradient id="ch2CapLav" cx="50%" cy="36%" r="68%">
            <stop offset="0%" stopColor="#ece2ff" />
            <stop offset="52%" stopColor="#b9a6d3" />
            <stop offset="100%" stopColor="#6a4f96" />
          </radialGradient>
          <radialGradient id="ch2CapGold" cx="50%" cy="36%" r="68%">
            <stop offset="0%" stopColor="#fff4cf" />
            <stop offset="55%" stopColor="#e8c77d" />
            <stop offset="100%" stopColor="#a07b3b" />
          </radialGradient>
          <radialGradient id="ch2HaloLav" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(185, 166, 211, 0.72)" />
            <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
          </radialGradient>
          <radialGradient id="ch2HaloGold" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 199, 125, 0.65)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#ch2Sky)" />

        {/* Distant purple-emerald tree trunks */}
        <g fill="#223135" opacity="0.68">
          <path d="M120 0 L164 0 L178 720 L106 720 Z" />
          <path d="M320 0 L356 0 L372 680 L304 680 Z" />
          <path d="M1076 0 L1116 0 L1132 680 L1060 680 Z" />
          <path d="M1260 0 L1306 0 L1324 720 L1242 720 Z" />
        </g>

        {/* Emerald-moss floor */}
        <path d="M0 580 C340 546, 560 572, 720 558 C900 544, 1140 568, 1440 586 L1440 900 L0 900 Z" fill="#1b322c" />

        {/* Winding glowing path with illuminated stones */}
        <path
          d="M664 562 C642 630, 562 676, 480 740 C414 794, 376 848, 350 900 L1090 900 C1058 838, 996 782, 916 726 C836 672, 780 626, 760 562 Z"
          fill="#2d4741"
        />
        <g fill="#cdb9eb" opacity="0.58">
          <ellipse className="ch2-stone" cx="718" cy="606" rx="34" ry="8" />
          <ellipse className="ch2-stone" cx="684" cy="656" rx="44" ry="10" />
          <ellipse className="ch2-stone" cx="754" cy="712" rx="52" ry="12" />
          <ellipse className="ch2-stone" cx="648" cy="774" rx="64" ry="14" />
          <ellipse className="ch2-stone" cx="786" cy="838" rx="76" ry="16" />
        </g>

        {/* Giant Left Glowing Mushroom */}
        <g>
          <circle className="ch2-glow" cx="220" cy="480" r="190" fill="url(#ch2HaloLav)" opacity="0.62" />
          <path d="M210 730 C192 640, 212 548, 224 470" fill="none" stroke="#e4d8eb" strokeWidth="36" strokeLinecap="round" />
          <path d="M84 494 C104 374, 342 374, 362 494 C290 526, 156 526, 84 494 Z" fill="url(#ch2CapLav)" />
          <circle cx="164" cy="442" r="13" fill="#fffaf0" opacity="0.72" />
          <circle cx="242" cy="418" r="18" fill="#fffaf0" opacity="0.68" />
          <circle cx="296" cy="454" r="11" fill="#fffaf0" opacity="0.62" />
        </g>

        {/* Giant Right Glowing Golden-Purple Mushroom */}
        <g>
          <circle className="ch2-glow" cx="1220" cy="510" r="175" fill="url(#ch2HaloGold)" opacity="0.58" />
          <path d="M1226 736 C1240 652, 1228 572, 1218 504" fill="none" stroke="#ebdcb8" strokeWidth="32" strokeLinecap="round" />
          <path d="M1102 522 C1118 418, 1326 418, 1344 522 C1278 552, 1168 552, 1102 522 Z" fill="url(#ch2CapGold)" />
          <circle cx="1178" cy="472" r="12" fill="#fffaf0" opacity="0.7" />
          <circle cx="1256" cy="454" r="15" fill="#fffaf0" opacity="0.66" />
        </g>

        {/* Twisted mossy branch for Little Owl */}
        <path d="M1180 282 C1060 318, 938 334, 860 302 C922 350, 1052 362, 1188 326 Z" fill="#2a2420" />

        {/* Secondary smaller glowing mushrooms */}
        <g>
          <circle className="ch2-glow" cx="386" cy="672" r="68" fill="url(#ch2HaloGold)" opacity="0.55" />
          <path d="M380 718 Q382 690 386 668" stroke="#e4d8eb" strokeWidth="10" strokeLinecap="round" />
          <path d="M344 674 C350 634, 424 634, 430 674 Z" fill="url(#ch2CapGold)" />

          <circle className="ch2-glow" cx="1014" cy="686" r="72" fill="url(#ch2HaloLav)" opacity="0.58" />
          <path d="M1018 730 Q1016 702 1014 684" stroke="#e4d8eb" strokeWidth="10" strokeLinecap="round" />
          <path d="M972 688 C978 648, 1052 648, 1058 688 Z" fill="url(#ch2CapLav)" />
        </g>

        {/* Framing canopy */}
        <path
          d="M-30 0 L1470 0 L1470 128 C1340 162, 1210 110, 1060 144 C920 176, 820 100, 720 114 C620 100, 520 176, 380 144 C230 110, 100 162, -30 128 Z"
          fill="#1b2930"
        />
      </svg>

      <ForestFloraAndWildlife variant="mushrooms" />

      {/* Characters interacting naturally */}
      <div
        className="chapter-cast"
        style={{ transform: `translate3d(${pointerOffset.x * 6}px, ${pointerOffset.y * 4}px, 0)` }}
      >
        <InteractiveCharacter
          characterId="squirrel"
          className="actor--ch2-squirrel"
          storyText={activeSpeakerId === 'squirrel' ? activeText : null}
          bubbleAlign="left"
          companionSignal={signals.squirrel}
          onInteract={handleInteract}
        >
          <Squirrel />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="little-owl"
          className="actor--ch2-owl"
          storyText={activeSpeakerId === 'little-owl' ? activeText : null}
          bubbleAlign="center"
          companionSignal={signals['little-owl']}
          onInteract={handleInteract}
        >
          <LittleOwl />
        </InteractiveCharacter>

        <InteractiveCharacter
          characterId="dragon"
          className="actor--ch2-dragon"
          storyText={activeSpeakerId === 'dragon' ? activeText : null}
          bubbleAlign="right"
          companionSignal={signals.dragon}
          onInteract={handleInteract}
        >
          <Dragon />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="purple" pointerOffset={pointerOffset} />
    </div>
  );
}
