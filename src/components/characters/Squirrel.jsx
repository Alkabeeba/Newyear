import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Illustrated storybook Squirrel holding a glowing golden acorn, with GSAP
 * tail swishing, breathing, blinking, and playful bounce.
 */
export default function Squirrel({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const tailRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const acornGlowRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const furId = `${idPrefix}-sqFur`;
  const creamId = `${idPrefix}-sqCream`;
  const acornAuraId = `${idPrefix}-acornAura`;

  useEffect(() => {
    let isCancelled = false;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.set([leftLidRef.current, rightLidRef.current], {
        scaleY: 0,
        transformOrigin: '50% 0%',
      });

      if (reduced) return;

      gsap.to(bodyRef.current, {
        y: -2.6,
        duration: 2.0,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(tailRef.current, {
        rotation: 9,
        transformOrigin: '24% 86%',
        duration: 1.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(acornGlowRef.current, {
        opacity: 0.9,
        scale: 1.25,
        transformOrigin: '50% 50%',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const scheduleBlink = () => {
        if (isCancelled) return;
        const delay = 2.2 + Math.random() * 2.4;
        blinkTimelineRef.current = gsap.timeline({
          delay,
          onComplete: () => {
            if (!isCancelled) scheduleBlink();
          },
        });
        blinkTimelineRef.current
          .to([leftLidRef.current, rightLidRef.current], {
            scaleY: 1.08,
            duration: 0.08,
            ease: 'power1.in',
          })
          .to([leftLidRef.current, rightLidRef.current], {
            scaleY: 0,
            duration: 0.1,
            ease: 'power1.out',
          });
      };
      scheduleBlink();
    }, rootRef);

    return () => {
      isCancelled = true;
      blinkTimelineRef.current?.kill();
      blinkTimelineRef.current = null;
      ctx.revert();
    };
  }, []);

  // Subtle hover notice: acorn glows brighter
  useEffect(() => {
    if (!acornGlowRef.current || prefersReducedMotion()) return;
    gsap.to(acornGlowRef.current, {
      scale: isHovered ? 1.48 : 1,
      opacity: isHovered ? 1 : 0.7,
      transformOrigin: '50% 50%',
      duration: 0.3,
      ease: 'power2.out',
    });
  }, [isHovered]);

  // Unique Squirrel click flourish: quick jump, frantic happy tail wiggle & bright acorn flash
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.timeline()
        .to(bodyRef.current, { y: -18, duration: 0.16, ease: 'power2.out' })
        .to(bodyRef.current, { y: 0, duration: 0.18, ease: 'bounce.out' });
      gsap.fromTo(
        tailRef.current,
        { rotation: 0 },
        { rotation: 20, transformOrigin: '24% 86%', duration: 0.13, yoyo: true, repeat: 5, ease: 'sine.inOut' },
      );
      gsap.fromTo(
        acornGlowRef.current,
        { scale: 1, opacity: 0.7 },
        { scale: 1.9, opacity: 1, transformOrigin: '50% 50%', duration: 0.25, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 190 190" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={furId} cx="42%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#d99660" />
            <stop offset="56%" stopColor="#b06538" />
            <stop offset="100%" stopColor="#733d1f" />
          </radialGradient>
          <radialGradient id={creamId} cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#faf1df" />
            <stop offset="100%" stopColor="#decbb0" />
          </radialGradient>
          <radialGradient id={acornAuraId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(248, 228, 168, 0.85)" />
            <stop offset="55%" stopColor="rgba(232, 199, 125, 0.28)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        {/* Contact shadow */}
        <ellipse cx="86" cy="171" rx="38" ry="7.5" fill="#0d1914" opacity="0.54" />

        <g ref={bodyRef}>
          {/* Lush sweeping curled tail */}
          <path
            ref={tailRef}
            d="M104 150 C142 146, 174 108, 166 64 C160 32, 132 18, 118 36 C106 50, 120 72, 130 82 C136 90, 132 114, 102 128 Z"
            fill={`url(#${furId})`}
          />

          {/* Seated torso */}
          <path
            d="M60 156 C56 126, 66 102, 86 98 C108 98, 118 124, 112 156 C108 168, 98 172, 84 172 C70 172, 62 167, 60 156 Z"
            fill={`url(#${furId})`}
          />
          <ellipse cx="78" cy="138" rx="16" ry="22" fill={`url(#${creamId})`} />

          {/* Resting little paws */}
          <ellipse cx="72" cy="170" rx="9" ry="5" fill="#733d1f" />
          <ellipse cx="96" cy="170" rx="9" ry="5" fill="#733d1f" />

          {/* Glowing golden acorn held in front paws */}
          <circle ref={acornGlowRef} cx="60" cy="128" r="22" fill={`url(#${acornAuraId})`} opacity="0.7" />
          <ellipse cx="60" cy="131" rx="7.5" ry="9" fill="#f2cf7c" stroke="#9e7430" strokeWidth="1.2" />
          <path d="M51.5 126 Q60 116 68.5 126 Z" fill="#6b4423" />
          <path d="M60 119 L62 114" stroke="#4d3118" strokeWidth="1.6" strokeLinecap="round" />

          {/* Tiny arms cradling acorn */}
          <ellipse cx="70" cy="128" rx="7.5" ry="4.5" fill="#b06538" transform="rotate(-14 70 128)" />

          {/* Ears */}
          <path d="M68 62 C62 44, 66 36, 74 42 C78 46, 80 54, 80 60 Z" fill={`url(#${furId})`} />
          <path d="M98 60 C102 42, 110 36, 114 44 C117 52, 112 60, 108 66 Z" fill={`url(#${furId})`} />

          {/* Head */}
          <ellipse cx="86" cy="78" rx="28" ry="24" fill={`url(#${furId})`} />
          <ellipse cx="76" cy="88" rx="16" ry="11" fill={`url(#${creamId})`} />

          {/* Cheek blush */}
          <ellipse cx="66" cy="86" rx="5.5" ry="3.2" fill="#d99c9a" opacity="0.42" />

          {/* Expressive bright eyes */}
          <ellipse cx="74" cy="75" rx="5" ry="5.6" fill="#211610" />
          <circle cx="72.4" cy="73" r="1.8" fill="#fffaf0" />
          <rect ref={leftLidRef} x="68" y="69" width="12" height="12" rx="5" fill="#b06538" />

          <ellipse cx="96" cy="75" rx="5" ry="5.6" fill="#211610" />
          <circle cx="94.4" cy="73" r="1.8" fill="#fffaf0" />
          <rect ref={rightLidRef} x="90" y="69" width="12" height="12" rx="5" fill="#b06538" />

          {/* Nose & happy smile */}
          <circle cx="78" cy="85" r="3" fill="#2d1a12" />
          <path
            d="M78 88 Q74 92 71 90 M78 88 Q82 92 85 90"
            fill="none"
            stroke="#3d2419"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
