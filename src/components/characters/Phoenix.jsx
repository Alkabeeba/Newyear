import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Radiant storybook Phoenix hovering gracefully in soft luminous wings,
 * flowing ribbon tail plumes, and gently drifting golden-rose light particles.
 */
export default function Phoenix({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const wingLeftRef = useRef(null);
  const wingRightRef = useRef(null);
  const tailRef = useRef(null);
  const motesRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const glowId = `${idPrefix}-phoenixGlow`;
  const wingLId = `${idPrefix}-phoenixWingL`;
  const wingRId = `${idPrefix}-phoenixWingR`;
  const bodyId = `${idPrefix}-phoenixBody`;

  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) return;

      gsap.to(bodyRef.current, {
        y: -10,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(wingLeftRef.current, {
        rotation: -14,
        transformOrigin: '92% 65%',
        duration: 1.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(wingRightRef.current, {
        rotation: 14,
        transformOrigin: '8% 65%',
        duration: 1.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(tailRef.current, {
        rotation: 6,
        transformOrigin: '50% 8%',
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const motes = motesRef.current?.querySelectorAll('.phoenix-mote') ?? [];
      motes.forEach((mote, i) => {
        gsap.fromTo(
          mote,
          { opacity: 0.2, y: 0, scale: 0.6 },
          {
            opacity: 0.95,
            y: -26 - (i % 3) * 10,
            scale: 1.2,
            duration: 2.1 + (i % 3) * 0.45,
            delay: i * 0.3,
            repeat: -1,
            ease: 'sine.out',
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  // Subtle hover notice: rises gently with brighter aura
  useEffect(() => {
    if (!bodyRef.current || prefersReducedMotion()) return;
    gsap.to(bodyRef.current, { scale: isHovered ? 1.05 : 1, transformOrigin: '50% 50%', duration: 0.32, ease: 'power2.out' });
  }, [isHovered]);

  // Unique Phoenix click flourish: sweeping luminous wing beat & radiant particle rise
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        wingLeftRef.current,
        { rotation: 0 },
        { rotation: -26, transformOrigin: '92% 65%', duration: 0.24, yoyo: true, repeat: 2, ease: 'sine.inOut' },
      );
      gsap.fromTo(
        wingRightRef.current,
        { rotation: 0 },
        { rotation: 26, transformOrigin: '8% 65%', duration: 0.24, yoyo: true, repeat: 2, ease: 'sine.inOut' },
      );
      gsap.timeline()
        .to(bodyRef.current, { y: -18, duration: 0.28, ease: 'power2.out' })
        .to(bodyRef.current, { y: 0, duration: 0.42, ease: 'sine.inOut' });
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 240 220" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={glowId} cx="50%" cy="46%" r="52%">
            <stop offset="0%" stopColor="rgba(255, 232, 168, 0.52)" />
            <stop offset="48%" stopColor="rgba(217, 156, 154, 0.26)" />
            <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
          </radialGradient>
          <linearGradient id={wingLId} x1="100%" y1="60%" x2="0%" y2="0%">
            <stop offset="0%" stopColor="#f5d98e" />
            <stop offset="55%" stopColor="#d99c9a" />
            <stop offset="100%" stopColor="#9ecce8" />
          </linearGradient>
          <linearGradient id={wingRId} x1="0%" y1="60%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#f5d98e" />
            <stop offset="55%" stopColor="#d99c9a" />
            <stop offset="100%" stopColor="#9ecce8" />
          </linearGradient>
          <linearGradient id={bodyId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#fff3cb" />
            <stop offset="45%" stopColor="#e8c77d" />
            <stop offset="100%" stopColor="#d99c9a" />
          </linearGradient>
        </defs>

        <ellipse cx="120" cy="108" rx="108" ry="88" fill={`url(#${glowId})`} />

        <g ref={bodyRef}>
          {/* Flowing glowing tail streamers */}
          <g ref={tailRef}>
            <path d="M114 130 C92 158, 96 188, 76 212" fill="none" stroke="#e8c77d" strokeWidth="4.5" strokeLinecap="round" opacity="0.88" />
            <path d="M120 132 C122 162, 114 188, 124 214" fill="none" stroke="#d99c9a" strokeWidth="5.2" strokeLinecap="round" opacity="0.9" />
            <path d="M126 130 C148 158, 144 188, 164 210" fill="none" stroke="#a6def5" strokeWidth="4.2" strokeLinecap="round" opacity="0.85" />
            <circle cx="76" cy="212" r="4.5" fill="#fff6d6" />
            <circle cx="124" cy="214" r="5" fill="#f8e4a8" />
            <circle cx="164" cy="210" r="4.2" fill="#cdeefa" />
          </g>

          {/* Sweeping luminous wings */}
          <path
            ref={wingLeftRef}
            d="M112 104 C72 86, 34 64, 18 32 C42 36, 56 50, 62 42 C72 56, 86 68, 98 76 C70 76, 48 68, 30 56 C56 90, 82 114, 110 120 Z"
            fill={`url(#${wingLId})`}
          />
          <path
            ref={wingRightRef}
            d="M128 104 C168 86, 206 64, 222 32 C198 36, 184 50, 178 42 C168 56, 154 68, 142 76 C170 76, 192 68, 210 56 C184 90, 158 114, 130 120 Z"
            fill={`url(#${wingRId})`}
          />

          {/* Graceful bird torso */}
          <ellipse cx="120" cy="108" rx="22" ry="28" fill={`url(#${bodyId})`} />

          {/* Luminous crest plumes */}
          <path d="M116 58 Q106 32 102 28" fill="none" stroke="#e8c77d" strokeWidth="2.8" strokeLinecap="round" />
          <path d="M120 56 Q120 28 122 22" fill="none" stroke="#d99c9a" strokeWidth="3.2" strokeLinecap="round" />
          <path d="M124 58 Q134 32 138 28" fill="none" stroke="#a8e2f5" strokeWidth="2.6" strokeLinecap="round" />
          <circle cx="102" cy="28" r="3" fill="#fff6d6" />
          <circle cx="122" cy="22" r="3.4" fill="#ffe6a0" />
          <circle cx="138" cy="28" r="2.8" fill="#cdeefa" />

          {/* Head, serene eye & delicate golden beak */}
          <circle cx="120" cy="70" r="16" fill={`url(#${bodyId})`} />
          <circle cx="115" cy="68" r="2.6" fill="#2c221d" />
          <circle cx="114.2" cy="67" r="0.9" fill="#ffffff" />
          <path d="M116 74 L106 78 L116 80 Z" fill="#c98e3b" />
        </g>

        {/* Soft rising magical sparks */}
        <g ref={motesRef}>
          <circle className="phoenix-mote" cx="56" cy="96" r="3.6" fill="#fff6d6" />
          <circle className="phoenix-mote" cx="84" cy="64" r="3" fill="#e8c77d" />
          <circle className="phoenix-mote" cx="156" cy="62" r="3.4" fill="#d99c9a" />
          <circle className="phoenix-mote" cx="184" cy="98" r="3.2" fill="#a8e2f5" />
          <circle className="phoenix-mote" cx="108" cy="148" r="2.8" fill="#fffaf0" />
          <circle className="phoenix-mote" cx="142" cy="142" r="3" fill="#f8e4a8" />
        </g>
      </svg>
    </div>
  );
}
