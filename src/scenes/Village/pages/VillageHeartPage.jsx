import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getVillagePageDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import LittleOwl from '../../../components/characters/LittleOwl';
import Rabbit from '../../../components/characters/Rabbit';
import Dragon from '../../../components/characters/Dragon';
import TinyHedgehog from '../../../components/characters/TinyHedgehog';
import Unicorn from '../../../components/characters/Unicorn';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillagePageDialogues('heart');

/**
 * Scene 3 — Page 2: Heart of the Village.
 * Serene pond, stone fountain, small cascading waterfall, floating lily pads,
 * gently swimming fish, mushroom clusters, wooden footbridge, flowering plants,
 * and cosy resting cushions beneath the trees.
 */
export default function VillageHeartPage({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2750,
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Gently swimming fish along the pond
      gsap.to('.vp2-fish-a', {
        x: 78,
        y: -8,
        duration: 4.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.vp2-fish-b', {
        x: -66,
        y: 6,
        duration: 5.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      // Soft water ripples & cascading waterfall shimmer
      gsap.to('.vp2-ripple', {
        scaleX: 1.18,
        opacity: 0.72,
        transformOrigin: '50% 50%',
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.45,
      });
      gsap.to('.vp2-fall-stream', {
        opacity: 0.9,
        duration: 1.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });
      // Gently swaying lily pads
      gsap.to('.vp2-lily', {
        y: -3,
        rotation: 3,
        transformOrigin: '50% 50%',
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });
      gsap.to('.vp2-shroom', {
        opacity: 0.92,
        scale: 1.12,
        transformOrigin: '50% 50%',
        duration: 2.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="v-page v-page--heart">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vp2Sky" cx="50%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#fff4d8" />
            <stop offset="44%" stopColor="#c7d8cf" />
            <stop offset="80%" stopColor="#6c8e7c" />
            <stop offset="100%" stopColor="#355243" />
          </radialGradient>
          <radialGradient id="vp2Pond" cx="50%" cy="46%" r="54%">
            <stop offset="0%" stopColor="#a7dce0" />
            <stop offset="48%" stopColor="#5e9fa8" />
            <stop offset="100%" stopColor="#2c5f68" />
          </radialGradient>
          <linearGradient id="vp2Fall" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#eefcff" />
            <stop offset="55%" stopColor="#9edbe3" />
            <stop offset="100%" stopColor="#5fa6b0" />
          </linearGradient>
          <radialGradient id="vp2Glow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 238, 174, 0.85)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vp2Sky)" />

        {/* Rolling green village garden hillside */}
        <path d="M0 448 C300 400, 620 434, 920 408 C1160 388, 1320 416, 1440 444 L1440 900 L0 900 Z" fill="#5e8268" />
        <path d="M0 546 C360 492, 1080 492, 1440 546 L1440 900 L0 900 Z" fill="#466952" />

        {/* Small rocky cliff & cascading waterfall on upper left */}
        <g>
          <path d="M84 374 C128 326, 286 318, 344 376 L378 594 L46 594 Z" fill="#5e6b64" stroke="#2d3a34" strokeWidth="2.5" />
          <path d="M108 386 C158 344, 260 340, 310 384 Z" fill="#6f9072" opacity="0.82" />
          {/* Waterfall streams */}
          <path className="vp2-fall-stream" d="M196 384 C190 446, 206 520, 212 608 L266 608 C262 520, 248 446, 250 384 Z" fill="url(#vp2Fall)" opacity="0.86" />
          <line className="vp2-fall-stream" x1="214" y1="398" x2="222" y2="594" stroke="#ffffff" strokeWidth="3" strokeLinecap="round" opacity="0.7" />
          <line className="vp2-fall-stream" x1="238" y1="406" x2="246" y2="596" stroke="#ffffff" strokeWidth="2.5" strokeLinecap="round" opacity="0.6" />
          {/* Splash foam */}
          <ellipse className="vp2-ripple" cx="238" cy="610" rx="54" ry="12" fill="#e8fbff" opacity="0.72" />
        </g>

        {/* Serene central village pond */}
        <ellipse cx="640" cy="676" rx="448" ry="142" fill="#3a5e52" />
        <ellipse cx="640" cy="672" rx="422" ry="124" fill="url(#vp2Pond)" />

        {/* Subtle water ripples */}
        <ellipse className="vp2-ripple" cx="560" cy="656" rx="92" ry="18" fill="none" stroke="#e8fbff" strokeWidth="2" opacity="0.4" />
        <ellipse className="vp2-ripple" cx="760" cy="712" rx="74" ry="14" fill="none" stroke="#e8fbff" strokeWidth="1.8" opacity="0.35" />

        {/* Gently swimming golden & dusty-rose fish */}
        <g className="vp2-fish-a" transform="translate(460, 694)">
          <ellipse cx="0" cy="0" rx="14" ry="6.5" fill="#f0b675" />
          <polygon points="-12,0 -22,-6 -22,6" fill="#e89a64" />
          <circle cx="8" cy="-2" r="1.4" fill="#3a281d" />
        </g>
        <g className="vp2-fish-b" transform="translate(808, 668)">
          <ellipse cx="0" cy="0" rx="13" ry="6" fill="#e8b0b0" />
          <polygon points="11,0 21,-5.5 21,5.5" fill="#d99c9a" />
          <circle cx="-7" cy="-1.8" r="1.3" fill="#3a281d" />
        </g>

        {/* Floating lily pads & lotus blossoms */}
        <g className="vp2-lily">
          <path d="M398 638 A28 11 0 1 1 392 645 L380 640 Z" fill="#6f9c72" />
          <circle cx="384" cy="634" r="6" fill="#f5c6c6" />
          <circle cx="384" cy="634" r="2.2" fill="#ffe89c" />
        </g>
        <g className="vp2-lily">
          <path d="M896 716 A32 12 0 1 1 888 724 L874 718 Z" fill="#5e8c66" />
          <circle cx="882" cy="710" r="6.5" fill="#f2e8d5" />
          <circle cx="882" cy="710" r="2.4" fill="#e8c77d" />
        </g>
        <g className="vp2-lily">
          <path d="M620 756 A26 10 0 1 1 614 762 L602 758 Z" fill="#709e75" />
          <circle cx="608" cy="750" r="5.5" fill="#d9c6ed" />
        </g>

        {/* Carved stone fountain nestled at center-back of pond */}
        <g transform="translate(640, 560)">
          <ellipse cx="0" cy="74" rx="68" ry="18" fill="#829289" stroke="#3c4c45" strokeWidth="2.2" />
          <ellipse cx="0" cy="70" rx="56" ry="12" fill="#9cdce0" />
          <rect x="-14" y="20" width="28" height="50" rx="6" fill="#95a39b" stroke="#45544d" strokeWidth="2" />
          <ellipse cx="0" cy="18" rx="44" ry="12" fill="#86968e" stroke="#3c4c45" strokeWidth="2" />
          <ellipse cx="0" cy="14" rx="34" ry="8" fill="#a8e4e8" />
          <circle cx="0" cy="-4" r="10" fill="#a4b2aa" stroke="#45544d" strokeWidth="1.8" />
          {/* Gentle sparkling fountain arcs */}
          <path className="vp2-fall-stream" d="M-2 -10 Q-26 -24 -28 14" fill="none" stroke="#eefcff" strokeWidth="2.8" strokeLinecap="round" opacity="0.82" />
          <path className="vp2-fall-stream" d="M2 -10 Q26 -24 28 14" fill="none" stroke="#eefcff" strokeWidth="2.8" strokeLinecap="round" opacity="0.82" />
        </g>

        {/* Small curved wooden bridge arching gracefully on the right side of the pond */}
        <g transform="translate(918, 520)">
          <path d="M0 98 Q128 24 256 98 L244 122 Q128 54 12 122 Z" fill="#7c563a" stroke="#3b2616" strokeWidth="2.5" />
          <path d="M8 68 Q128 -2 248 68" fill="none" stroke="#966c49" strokeWidth="10" strokeLinecap="round" />
          <g stroke="#5b3e28" strokeWidth="5.5" strokeLinecap="round">
            <line x1="66" y1="42" x2="66" y2="92" />
            <line x1="128" y1="30" x2="128" y2="78" />
            <line x1="190" y1="42" x2="190" y2="92" />
          </g>
        </g>

        {/* Cosy resting corner cushions & lantern on bottom-right mossy bank */}
        <g transform="translate(1070, 686)">
          <ellipse cx="96" cy="56" rx="112" ry="30" fill="#d99c9a" opacity="0.88" stroke="#9e6c6b" strokeWidth="2.2" />
          <ellipse cx="78" cy="48" rx="46" ry="22" fill="#b9a6d3" stroke="#7d6c98" strokeWidth="2" transform="rotate(-10 78 48)" />
          <circle cx="192" cy="30" r="36" fill="url(#vp2Glow)" opacity="0.72" />
          <rect x="180" y="18" width="24" height="30" rx="6" fill="#ffe6a0" stroke="#7d5c2a" strokeWidth="2.2" />
        </g>

        {/* Twisted left tree branch perched high for Little Owl */}
        <path d="M0 240 C160 296, 290 302, 384 268 C310 318, 170 330, 0 286 Z" fill="#4f3a2a" />

        {/* Glowing mushroom clusters & wildflowers framing banks */}
        <g>
          <circle className="vp2-shroom" cx="176" cy="706" r="44" fill="url(#vp2Glow)" opacity="0.62" />
          <path d="M174 726 Q172 710 176 702" stroke="#e4d6c0" strokeWidth="5" strokeLinecap="round" />
          <path d="M154 704 C158 682, 194 682, 198 704 Z" fill="#b9a6d3" />

          <circle cx="294" cy="744" r="7" fill="#d99c9a" />
          <circle cx="316" cy="756" r="5.5" fill="#f2e8d5" />
          <circle cx="964" cy="772" r="7" fill="#e8c77d" />
          <circle cx="988" cy="756" r="6" fill="#b9a6d3" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="little-owl" className="v-actor--p2-owl" storyText={activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left">
          <LittleOwl />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="unicorn" className="v-actor--p2-unicorn" storyText={activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="center">
          <Unicorn />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="v-actor--p2-rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="left">
          <Rabbit />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="dragon" className="v-actor--p2-dragon" storyText={activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="right">
          <Dragon />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="tiny-hedgehog" className="v-actor--p2-hog" storyText={activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="center">
          <TinyHedgehog />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showButterflies showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
