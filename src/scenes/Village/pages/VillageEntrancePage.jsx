import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getVillagePageDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Fox from '../../../components/characters/Fox';
import Rabbit from '../../../components/characters/Rabbit';
import Squirrel from '../../../components/characters/Squirrel';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillagePageDialogues('entrance');

/**
 * Scene 3 — Page 1: Village Entrance.
 * Cozy cottages, winding cobblestone path, flowering bushes, trees, mushrooms,
 * wooden fences, hanging lanterns, gardens, and greeting friends.
 */
export default function VillageEntrancePage({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 800,
    holdMs: 2650,
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.vp1-smoke', {
        y: -24,
        opacity: 0,
        duration: 4.1,
        repeat: -1,
        ease: 'sine.out',
        stagger: 1.05,
      });
      gsap.to('.vp1-lantern', {
        opacity: 1,
        scale: 1.16,
        transformOrigin: '50% 50%',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });
      gsap.to('.vp1-shroom', {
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
    <div ref={rootRef} className="v-page v-page--entrance">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vp1Sky" cx="50%" cy="28%" r="76%">
            <stop offset="0%" stopColor="#fbf0d5" />
            <stop offset="40%" stopColor="#e8cca6" />
            <stop offset="76%" stopColor="#a7b49b" />
            <stop offset="100%" stopColor="#4f6d5a" />
          </radialGradient>
          <radialGradient id="vp1Win" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 232, 152, 0.92)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
          <linearGradient id="vp1Grass" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#8ca883" />
            <stop offset="100%" stopColor="#486852" />
          </linearGradient>
          <radialGradient id="vp1ShroomGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 199, 125, 0.7)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vp1Sky)" />

        {/* Surrounding woodland canopy trees */}
        <g fill="#5c7b62" opacity="0.56">
          <circle cx="90" cy="360" r="150" />
          <circle cx="340" cy="330" r="135" />
          <circle cx="520" cy="320" r="110" />
          <circle cx="930" cy="324" r="118" />
          <circle cx="1110" cy="340" r="145" />
          <circle cx="1360" cy="370" r="160" />
        </g>

        <path d="M0 490 C300 430, 560 472, 720 452 C920 430, 1180 450, 1440 490 L1440 900 L0 900 Z" fill="url(#vp1Grass)" />

        {/* Winding cream cobblestone pathway leading deeper into the village */}
        <path
          d="M642 478 C610 564, 510 634, 396 728 C320 790, 286 846, 266 900 L1174 900 C1140 842, 1084 786, 986 716 C874 636, 796 566, 768 478 Z"
          fill="#f2e6cf"
        />
        {/* Soft stepping stones */}
        <g fill="#dfd0b6" opacity="0.7">
          <ellipse cx="712" cy="548" rx="46" ry="10" />
          <ellipse cx="678" cy="616" rx="58" ry="12" />
          <ellipse cx="766" cy="686" rx="64" ry="14" />
          <ellipse cx="642" cy="762" rx="74" ry="15" />
          <ellipse cx="774" cy="836" rx="88" ry="17" />
        </g>

        {/* Left dusty-rose fairytale cottage */}
        <g transform="translate(114, 348)">
          <rect x="30" y="96" width="184" height="134" rx="10" fill="#f4ead8" stroke="#8e7863" strokeWidth="2.5" />
          <path d="M2 106 Q122 2 242 106 Z" fill="#c28382" stroke="#754948" strokeWidth="2.5" />
          <rect x="176" y="24" width="24" height="48" rx="3" fill="#8b6f60" />
          <circle className="vp1-smoke" cx="188" cy="10" r="10" fill="#fffaf0" opacity="0.58" />
          <circle cx="80" cy="148" r="38" fill="url(#vp1Win)" />
          <rect x="60" y="130" width="40" height="38" rx="16" fill="#ffe8a6" stroke="#7d5e42" strokeWidth="3" />
          <path d="M134 230 L134 174 A26 26 0 0 1 186 174 L186 230 Z" fill="#704c34" stroke="#4d3221" strokeWidth="2.5" />
          <circle cx="176" cy="204" r="3.5" fill="#e8c77d" />
        </g>

        {/* Distant cozy cream cottage */}
        <g transform="translate(612, 304)">
          <rect x="20" y="74" width="156" height="106" rx="8" fill="#efe2ca" stroke="#8a7560" strokeWidth="2" />
          <path d="M0 82 Q98 0 196 82 Z" fill="#708b72" stroke="#425844" strokeWidth="2" />
          <circle cx="98" cy="122" r="28" fill="url(#vp1Win)" />
          <rect x="80" y="108" width="36" height="30" rx="12" fill="#ffe8a6" stroke="#7d5e42" strokeWidth="2.5" />
          <rect x="138" y="18" width="18" height="36" rx="3" fill="#7d6456" />
          <circle className="vp1-smoke" cx="147" cy="6" r="8" fill="#fffaf0" opacity="0.55" />
        </g>

        {/* Right sage-roofed cottage */}
        <g transform="translate(1088, 362)">
          <rect x="20" y="92" width="188" height="130" rx="10" fill="#f1e5cf" stroke="#8c7762" strokeWidth="2.5" />
          <path d="M-4 102 Q114 4 232 102 Z" fill="#6f8c73" stroke="#3f5743" strokeWidth="2.5" />
          <circle cx="148" cy="144" r="38" fill="url(#vp1Win)" />
          <rect x="126" y="126" width="44" height="38" rx="16" fill="#ffe8a6" stroke="#7d5e42" strokeWidth="3" />
          <path d="M56 222 L56 168 A24 24 0 0 1 104 168 L104 222 Z" fill="#704c34" stroke="#4d3221" strokeWidth="2.5" />
          <circle cx="94" cy="196" r="3.5" fill="#e8c77d" />
        </g>

        {/* Strung festoon lanterns */}
        <path d="M312 426 Q720 512 1110 432" fill="none" stroke="#5c4c3c" strokeWidth="2.4" />
        {[430, 575, 720, 865, 1005].map((lx, i) => {
          const ly = i === 2 ? 470 : i === 1 || i === 3 ? 464 : 452;
          return (
            <g key={lx}>
              <circle className="vp1-lantern" cx={lx} cy={ly + 8} r="24" fill="url(#vp1Win)" opacity="0.78" />
              <circle cx={lx} cy={ly + 8} r="7" fill="#ffeaa8" stroke="#9e7430" strokeWidth="1.2" />
            </g>
          );
        })}

        {/* Wooden welcome sign */}
        <g transform="translate(720, 536)">
          <rect x="-132" y="-44" width="264" height="58" rx="12" fill="#8f6744" stroke="#4b321f" strokeWidth="3" />
          <rect x="-124" y="-36" width="248" height="42" rx="8" fill="#a27750" stroke="#e8c77d" strokeWidth="1.2" opacity="0.74" />
          <rect x="-6" y="14" width="12" height="72" rx="4" fill="#6b4a2f" />
          <text x="0" y="-10" textAnchor="middle" fill="#fff8e8" fontSize="18" fontFamily="Georgia, serif" fontStyle="italic">
            Welcome to our little home!
          </text>
        </g>

        {/* Wooden garden fences on both sides */}
        <g fill="#7c5b3e" opacity="0.9">
          <rect x="78" y="592" width="10" height="46" rx="3" />
          <rect x="122" y="592" width="10" height="46" rx="3" />
          <rect x="166" y="592" width="10" height="46" rx="3" />
          <rect x="70" y="608" width="114" height="6" rx="2" />

          <rect x="1248" y="592" width="10" height="46" rx="3" />
          <rect x="1292" y="592" width="10" height="46" rx="3" />
          <rect x="1336" y="592" width="10" height="46" rx="3" />
          <rect x="1240" y="608" width="114" height="6" rx="2" />
        </g>

        {/* Flowering bushes, gardens & glowing mushrooms */}
        <g>
          <ellipse cx="326" cy="616" rx="52" ry="30" fill="#4f7556" />
          <circle cx="302" cy="608" r="8" fill="#d99c9a" />
          <circle cx="332" cy="602" r="7" fill="#f2e8d5" />
          <circle cx="352" cy="618" r="7.5" fill="#b9a6d3" />

          <ellipse cx="1114" cy="618" rx="56" ry="32" fill="#4f7556" />
          <circle cx="1090" cy="610" r="8" fill="#e8c77d" />
          <circle cx="1118" cy="602" r="7.5" fill="#d99c9a" />
          <circle cx="1142" cy="616" r="7" fill="#f2e8d5" />

          {/* Glowing mushroom cluster */}
          <circle className="vp1-shroom" cx="446" cy="680" r="36" fill="url(#vp1ShroomGlow)" opacity="0.6" />
          <path d="M444 700 Q442 686 446 678" stroke="#e4d6c0" strokeWidth="4.5" strokeLinecap="round" />
          <path d="M428 680 C432 664, 460 664, 464 680 Z" fill="#e8c77d" />
        </g>
      </svg>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="fox" className="v-actor--p1-fox" storyText={activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="left">
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="v-actor--p1-rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="center">
          <Rabbit />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="squirrel" className="v-actor--p1-squirrel" storyText={activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="right">
          <Squirrel />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
