import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getVillagePageDialogues } from '../../../data/dialogues';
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
import AncientWishingTree from '../areas/AncientWishingTree';

const SCRIPT = getVillagePageDialogues('gathering');

/**
 * Scene 3 — Page 3: Village Gathering Place.
 * Warm lantern-lit village square with wooden benches, flowering trees,
 * decorative village objects, ALL NINE friends gathering together to share
 * their New Year tradition, and a distant reveal of the Enormous Wishing Tree
 * inviting the visitor onward into Scene 4.
 */
export default function VillageGatheringPage({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 800,
    holdMs: 2800,
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.vp3-lantern', {
        opacity: 1,
        scale: 1.18,
        transformOrigin: '50% 50%',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.3,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="v-page v-page--gathering">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vp3Sky" cx="50%" cy="28%" r="78%">
            <stop offset="0%" stopColor="#fff4d4" />
            <stop offset="34%" stopColor="#e8c77d" />
            <stop offset="68%" stopColor="#a094be" />
            <stop offset="100%" stopColor="#2c443a" />
          </radialGradient>
          <radialGradient id="vp3LanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 240, 184, 0.92)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vp3Sky)" />

        {/* Distant majestic silhouette of the Enormous Wishing Tree rising beyond the square */}
        <g transform="translate(720, 62) scale(0.58) translate(-720, -140)" opacity="0.88">
          <AncientWishingTree />
        </g>

        {/* Warm rolling sage hills framing the village square */}
        <path d="M0 546 C340 492, 1100 492, 1440 546 L1440 900 L0 900 Z" fill="#4f6f58" />
        {/* Round paved cream-stone village gathering square */}
        <ellipse cx="720" cy="726" rx="640" ry="162" fill="#efe2ca" opacity="0.92" />
        <ellipse cx="720" cy="726" rx="480" ry="118" fill="#f6ecda" stroke="#d5c09e" strokeWidth="2.5" />

        {/* Left & Right flowering village trees framing the square */}
        <g>
          <rect x="96" y="420" width="38" height="220" rx="10" fill="#5e422e" />
          <circle cx="118" cy="368" r="108" fill="#6f8f72" />
          <circle cx="64" cy="340" r="14" fill="#d99c9a" />
          <circle cx="148" cy="332" r="12" fill="#f2e8d5" />
          <circle cx="172" cy="390" r="13" fill="#d99c9a" />

          <rect x="1306" y="426" width="38" height="220" rx="10" fill="#5e422e" />
          <circle cx="1322" cy="374" r="108" fill="#6f8f72" />
          <circle cx="1276" cy="346" r="13" fill="#b9a6d3" />
          <circle cx="1364" cy="334" r="14" fill="#d99c9a" />
          <circle cx="1264" cy="402" r="11" fill="#f2e8d5" />
        </g>

        {/* Strung warm festoon lanterns arching across the square */}
        <path d="M150 400 Q720 510 1290 406" fill="none" stroke="#4f3e30" strokeWidth="2.4" />
        {[310, 480, 720, 960, 1130].map((lx, i) => {
          const ly = i === 2 ? 454 : i === 1 || i === 3 ? 446 : 430;
          return (
            <g key={lx}>
              <circle className="vp3-lantern" cx={lx} cy={ly + 10} r="28" fill="url(#vp3LanternGlow)" opacity="0.78" />
              <circle cx={lx} cy={ly + 10} r="8" fill="#ffe8a6" stroke="#8f6c2e" strokeWidth="1.4" />
            </g>
          );
        })}

        {/* Curved wooden village benches flanking the square */}
        <g transform="translate(184, 594)">
          <rect x="0" y="18" width="128" height="14" rx="4" fill="#8b623e" stroke="#4b321f" strokeWidth="2" />
          <rect x="4" y="4" width="120" height="10" rx="3" fill="#a27750" stroke="#4b321f" strokeWidth="1.8" />
          <rect x="14" y="30" width="10" height="24" rx="2" fill="#5b3d27" />
          <rect x="104" y="30" width="10" height="24" rx="2" fill="#5b3d27" />
        </g>
        <g transform="translate(1128, 596)">
          <rect x="0" y="18" width="128" height="14" rx="4" fill="#8b623e" stroke="#4b321f" strokeWidth="2" />
          <rect x="4" y="4" width="120" height="10" rx="3" fill="#a27750" stroke="#4b321f" strokeWidth="1.8" />
          <rect x="14" y="30" width="10" height="24" rx="2" fill="#5b3d27" />
          <rect x="104" y="30" width="10" height="24" rx="2" fill="#5b3d27" />
        </g>

        {/* Little decorative storybooks & shiny acorns near center square */}
        <g transform="translate(700, 682)">
          <rect x="-18" y="8" width="38" height="14" rx="3" fill="#b47474" />
          <rect x="-12" y="-2" width="30" height="12" rx="3" fill="#6f8c73" />
          <ellipse cx="42" cy="14" rx="9" ry="11" fill="#e8c77d" />
          <path d="M32 10 Q42 0 52 10 Z" fill="#6b4423" />
        </g>
      </svg>

      {/* All nine friends gathered together in the warm village square */}
      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 4}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="phoenix" className="v-actor--p3-phoenix" storyText={activeSpeakerId === 'phoenix' ? activeText : null} bubbleAlign="center"><Phoenix /></InteractiveCharacter>
        <InteractiveCharacter characterId="little-owl" className="v-actor--p3-owl" storyText={activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left"><LittleOwl /></InteractiveCharacter>
        <InteractiveCharacter characterId="unicorn" className="v-actor--p3-unicorn" storyText={activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="center"><Unicorn /></InteractiveCharacter>
        <InteractiveCharacter characterId="nine-tailed-fox" className="v-actor--p3-nine" storyText={activeSpeakerId === 'nine-tailed-fox' ? activeText : null} bubbleAlign="center"><NineTailedFox /></InteractiveCharacter>
        <InteractiveCharacter characterId="dragon" className="v-actor--p3-dragon" storyText={activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="right"><Dragon /></InteractiveCharacter>
        <InteractiveCharacter characterId="fox" className="v-actor--p3-fox" storyText={activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="left"><Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} /></InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="v-actor--p3-rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="right"><Rabbit /></InteractiveCharacter>
        <InteractiveCharacter characterId="squirrel" className="v-actor--p3-squirrel" storyText={activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center"><Squirrel /></InteractiveCharacter>
        <InteractiveCharacter characterId="tiny-hedgehog" className="v-actor--p3-hog" storyText={activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="center"><TinyHedgehog /></InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
