import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import Rabbit from '../../../components/characters/Rabbit';
import Unicorn from '../../../components/characters/Unicorn';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';

const SCRIPT = getVillageAreaDialogues('garden');

const GARDEN_FLOWERS = [
  { id: 'fl-1', x: 18, y: 74, color: '#d99c9a', size: 1.1 },
  { id: 'fl-2', x: 26, y: 78, color: '#e8c77d', size: 0.95 },
  { id: 'fl-3', x: 35, y: 75, color: '#b9a6d3', size: 1.15 },
  { id: 'fl-4', x: 64, y: 76, color: '#f2e8d5', size: 1.05 },
  { id: 'fl-5', x: 74, y: 73, color: '#d99c9a', size: 1.2 },
  { id: 'fl-6', x: 82, y: 78, color: '#b9a6d3', size: 1.0 },
];

/**
 * Area A — The Flower Garden.
 * Rabbit tends the swaying blossoms while Unicorn stands gracefully among them.
 * Clicking any flower triggers a soft sparkling bloom lift.
 */
export default function FlowerGarden({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const [sparkledId, setSparkledId] = useState(null);
  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 750,
    holdMs: 2800,
  });

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.vg-flower-btn', {
        rotation: (i) => (i % 2 === 0 ? 5 : -5),
        transformOrigin: '50% 100%',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  const handleFlowerClick = useCallback((event, id) => {
    event.stopPropagation();
    setSparkledId(id);
    if (!prefersReducedMotion()) {
      gsap.fromTo(
        `[data-flower="${id}"]`,
        { scale: 1 },
        { scale: 1.38, y: -8, duration: 0.26, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
    }
    window.setTimeout(() => setSparkledId((curr) => (curr === id ? null : curr)), 650);
  }, []);

  return (
    <div ref={rootRef} className="v-area v-area--garden">
      <svg className="v-bg-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="vgSky" cx="50%" cy="24%" r="76%">
            <stop offset="0%" stopColor="#fff7e2" />
            <stop offset="46%" stopColor="#ecd7b7" />
            <stop offset="100%" stopColor="#6f9478" />
          </radialGradient>
        </defs>

        <rect width="1440" height="900" fill="url(#vgSky)" />
        <path d="M0 500 C340 446, 620 492, 1440 470 L1440 900 L0 900 Z" fill="#779977" />
        <path d="M0 618 C360 568, 1080 568, 1440 622 L1440 900 L0 900 Z" fill="#5b7d5e" />

        {/* Cozy wooden garden fence */}
        <g stroke="#7a593d" strokeWidth="10" strokeLinecap="round" opacity="0.85">
          <line x1="120" y1="538" x2="1320" y2="538" />
          <line x1="120" y1="572" x2="1320" y2="572" />
          {[180, 320, 460, 600, 740, 880, 1020, 1160, 1300].map((px) => (
            <line key={px} x1={px} y1="506" x2={px} y2="604" />
          ))}
        </g>

        {/* Soft garden footpath */}
        <path d="M620 594 C580 706, 520 792, 460 900 L980 900 C920 792, 860 706, 820 594 Z" fill="#f0e2c8" />

        {/* Cute watering can beside Rabbit */}
        <g transform="translate(362, 650)">
          <rect x="0" y="18" width="38" height="32" rx="6" fill="#9fb8b0" stroke="#456058" strokeWidth="2" />
          <path d="M36 32 L62 12" stroke="#456058" strokeWidth="4" strokeLinecap="round" />
          <path d="M6 18 Q19 -2 32 18" fill="none" stroke="#456058" strokeWidth="3.5" />
        </g>
      </svg>

      {/* Interactive clickable garden blossoms */}
      <div className="vg-flowers-layer">
        {GARDEN_FLOWERS.map((fl) => (
          <button
            key={fl.id}
            type="button"
            data-flower={fl.id}
            className={`vg-flower-btn ${sparkledId === fl.id ? 'vg-flower-btn--sparkle' : ''}`}
            style={{
              left: `${fl.x}%`,
              top: `${fl.y}%`,
              transform: `scale(${fl.size})`,
            }}
            onClick={(e) => handleFlowerClick(e, fl.id)}
            aria-label="Touch glowing garden flower"
          >
            <svg viewBox="0 0 48 64" width="46" height="60" aria-hidden="true">
              <path d="M24 62 Q22 44 24 26" fill="none" stroke="#3c5e42" strokeWidth="3.5" strokeLinecap="round" />
              <ellipse cx="15" cy="46" rx="9" ry="4.5" fill="#70946e" transform="rotate(-26 15 46)" />
              <ellipse cx="33" cy="50" rx="9" ry="4.5" fill="#5e825d" transform="rotate(24 33 50)" />
              <circle cx="24" cy="14" r="9" fill={fl.color} />
              <circle cx="14" cy="22" r="8.5" fill={fl.color} />
              <circle cx="34" cy="22" r="8.5" fill={fl.color} />
              <circle cx="18" cy="32" r="8" fill={fl.color} />
              <circle cx="30" cy="32" r="8" fill={fl.color} />
              <circle cx="24" cy="23" r="6" fill="#fff4c9" />
            </svg>
          </button>
        ))}
      </div>

      <div className="v-cast" style={{ transform: `translate3d(${pointerOffset.x * 5}px, ${pointerOffset.y * 3}px, 0)` }}>
        <InteractiveCharacter characterId="rabbit" className="v-actor--g-rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="left">
          <Rabbit />
        </InteractiveCharacter>
        <InteractiveCharacter characterId="unicorn" className="v-actor--g-unicorn" storyText={activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="center">
          <Unicorn />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="gold" showButterflies showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
