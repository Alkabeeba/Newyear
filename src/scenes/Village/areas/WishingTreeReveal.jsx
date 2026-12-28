import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../../components/animations/gsapConfig';
import { getVillageAreaDialogues } from '../../../data/dialogues';
import { useConversation } from '../../../hooks/useConversation';
import InteractiveCharacter from '../../../components/common/InteractiveCharacter';
import LittleOwl from '../../../components/characters/LittleOwl';
import Fox from '../../../components/characters/Fox';
import AmbientDiscoveries from '../../Forest/AmbientDiscoveries';
import AncientWishingTree from './AncientWishingTree';

const SCRIPT = getVillageAreaDialogues('treeReveal');

/**
 * Stop 8 — First Distant Reveal of the Enormous Ancient Wishing Tree.
 * A slow cinematic camera rise reveals the towering organic silhouette,
 * twisting boughs, layered canopy, and soft magical glow rising far beyond
 * the tiny village cottages.
 */
export default function WishingTreeReveal({ isActive, pointerOffset }) {
  const rootRef = useRef(null);
  const cameraRef = useRef(null);

  const { activeSpeakerId, activeText } = useConversation(SCRIPT, isActive, {
    initialDelayMs: 950,
    holdMs: 2800,
  });

  // Gentle cinematic camera reveal when visitor reaches the edge of the village
  useEffect(() => {
    if (!cameraRef.current) return;
    if (!isActive || prefersReducedMotion()) {
      gsap.set(cameraRef.current, { scale: 1, y: 0 });
      return;
    }

    const tween = gsap.fromTo(
      cameraRef.current,
      { scale: 1.07, y: 26 },
      { scale: 1, y: 0, duration: 2.8, ease: 'power2.out' },
    );
    return () => tween.kill();
  }, [isActive]);

  // Subtle drifting mist ribbon around the distant roots
  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.vw-mist-band', {
        xPercent: 4.5,
        duration: 18,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to('.vw-ray', {
        opacity: 0.44,
        duration: 4.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.8,
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="v-area v-area--tree-reveal">
      <div ref={cameraRef} className="vw-camera">
        <svg
          className="v-bg-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            {/* Atmospheric twilight-to-gold gradient framing the ancient canopy */}
            <radialGradient id="vwSky" cx="50%" cy="38%" r="78%">
              <stop offset="0%" stopColor="#fff4d4" />
              <stop offset="28%" stopColor="#e8c77d" />
              <stop offset="58%" stopColor="#9c93b8" />
              <stop offset="86%" stopColor="#355246" />
              <stop offset="100%" stopColor="#1d322a" />
            </radialGradient>

            <linearGradient id="vwRayGrad" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="rgba(255, 246, 214, 0.46)" />
              <stop offset="60%" stopColor="rgba(232, 199, 125, 0.14)" />
              <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
            </linearGradient>

            <linearGradient id="vwFarHill" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#69856d" />
              <stop offset="100%" stopColor="#3a5646" />
            </linearGradient>

            <linearGradient id="vwMidHill" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#56755b" />
              <stop offset="100%" stopColor="#2e493a" />
            </linearGradient>

            <radialGradient id="vwMist" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(242, 232, 213, 0.36)" />
              <stop offset="55%" stopColor="rgba(185, 166, 211, 0.2)" />
              <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
            </radialGradient>

            <linearGradient id="vwPath" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#f5e7c9" />
              <stop offset="100%" stopColor="#c7ae82" />
            </linearGradient>
          </defs>

          <rect width="1440" height="900" fill="url(#vwSky)" />

          {/* Subtle golden-lavender sunbeams filtering behind the ancient tree */}
          <g pointerEvents="none">
            <polygon className="vw-ray" points="320,0 500,0 740,760 440,760" fill="url(#vwRayGrad)" opacity="0.28" />
            <polygon className="vw-ray" points="700,0 890,0 1080,760 720,760" fill="url(#vwRayGrad)" opacity="0.34" />
            <polygon className="vw-ray" points="980,0 1160,0 1300,760 980,760" fill="url(#vwRayGrad)" opacity="0.24" />
          </g>

          {/* Far atmospheric ridge cradling the massive roots */}
          <path
            d="M0 642 C240 584, 520 622, 720 606 C940 590, 1200 588, 1440 642 L1440 900 L0 900 Z"
            fill="url(#vwFarHill)"
            opacity="0.78"
          />

          {/* The enormous organic ancient Wishing Tree */}
          <AncientWishingTree />

          {/* Soft aerial-perspective mist drifting across the distant root base */}
          <ellipse className="vw-mist-band" cx="720" cy="672" rx="680" ry="74" fill="url(#vwMist)" opacity="0.82" />

          {/* Foreground rolling sage hills creating depth behind cottages */}
          <path
            d="M0 698 C300 658, 540 688, 720 676 C920 664, 1180 656, 1440 704 L1440 900 L0 900 Z"
            fill="url(#vwMidHill)"
          />

          {/* Tiny distant woodland cottages emphasizing the monumental scale of the tree */}
          <g transform="translate(152, 628)" opacity="0.92">
            <rect x="6" y="28" width="54" height="38" rx="4" fill="#ece0c9" stroke="#6c5947" strokeWidth="1.5" />
            <path d="M-4 32 Q33 -4 70 32 Z" fill="#a86e6c" stroke="#633c3b" strokeWidth="1.4" />
            <rect x="24" y="42" width="14" height="16" rx="5" fill="#ffe6a0" />
            <circle cx="31" cy="50" r="14" fill="rgba(255, 224, 138, 0.34)" />
          </g>
          <g transform="translate(232, 646)" opacity="0.86">
            <rect x="4" y="20" width="40" height="28" rx="3" fill="#e6d7be" stroke="#6c5947" strokeWidth="1.2" />
            <path d="M-4 24 Q24 -2 52 24 Z" fill="#638068" stroke="#3c5240" strokeWidth="1.2" />
            <rect x="18" y="31" width="11" height="12" rx="4" fill="#ffe6a0" />
          </g>
          <g transform="translate(1198, 634)" opacity="0.92">
            <rect x="6" y="26" width="56" height="38" rx="4" fill="#ece0c9" stroke="#6c5947" strokeWidth="1.5" />
            <path d="M-4 30 Q34 -4 72 30 Z" fill="#628067" stroke="#3c5240" strokeWidth="1.4" />
            <rect x="28" y="40" width="14" height="16" rx="5" fill="#ffe6a0" />
            <circle cx="35" cy="48" r="14" fill="rgba(255, 224, 138, 0.34)" />
          </g>
          <g transform="translate(1134, 650)" opacity="0.84">
            <rect x="4" y="20" width="38" height="28" rx="3" fill="#e4d6bd" stroke="#6c5947" strokeWidth="1.2" />
            <path d="M-4 24 Q23 -2 50 24 Z" fill="#b07674" stroke="#694140" strokeWidth="1.2" />
            <rect x="17" y="31" width="10" height="11" rx="4" fill="#ffe6a0" />
          </g>

          {/* Winding sunlit lane leading from the village edge straight toward the tree */}
          <path
            d="M674 684 C638 748, 560 818, 466 900 L974 900 C880 818, 802 748, 766 684 Z"
            fill="url(#vwPath)"
            opacity="0.92"
          />

          {/* Soft dark foreground woodland tufts framing edges */}
          <path d="M0 788 C110 756, 220 794, 310 834 L310 900 L0 900 Z" fill="#233a2e" opacity="0.82" />
          <path d="M1440 784 C1330 754, 1220 792, 1130 834 L1130 900 L1440 900 Z" fill="#233a2e" opacity="0.82" />
        </svg>
      </div>

      {/* Little Owl & Fox standing small in comparison along the village path */}
      <div
        className="v-cast"
        style={{ transform: `translate3d(${pointerOffset.x * 4}px, ${pointerOffset.y * 3}px, 0)` }}
      >
        <InteractiveCharacter
          characterId="little-owl"
          className="v-actor--wr-owl"
          storyText={activeSpeakerId === 'little-owl' ? activeText : null}
          bubbleAlign="left"
        >
          <LittleOwl />
        </InteractiveCharacter>
        <InteractiveCharacter
          characterId="fox"
          className="v-actor--wr-fox"
          storyText={activeSpeakerId === 'fox' ? activeText : null}
          bubbleAlign="right"
        >
          <Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} />
        </InteractiveCharacter>
      </div>

      <AmbientDiscoveries theme="village" showPetals pointerOffset={pointerOffset} />
    </div>
  );
}
