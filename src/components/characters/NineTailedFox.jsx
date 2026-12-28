import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Ethereal storybook Nine-tailed Fox with nine luminous flowing tails fanning
 * in a gentle wave, serene golden eyes, blinking, and mystical crescent mark.
 */
export default function NineTailedFox({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const tailsRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const furId = `${idPrefix}-nineFur`;
  const tailId = `${idPrefix}-nineTail`;
  const auraId = `${idPrefix}-nineAura`;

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
        y: -3.2,
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Flowing wave ripple across the nine tails
      const tailEls = tailsRef.current?.querySelectorAll('.spirit-tail') ?? [];
      gsap.to(tailEls, {
        rotation: (i) => (i % 2 === 0 ? 4.5 : -4.5),
        transformOrigin: '50% 92%',
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.14,
      });

      const scheduleBlink = () => {
        if (isCancelled) return;
        const delay = 3.0 + Math.random() * 2.6;
        blinkTimelineRef.current = gsap.timeline({
          delay,
          onComplete: () => {
            if (!isCancelled) scheduleBlink();
          },
        });
        blinkTimelineRef.current
          .to([leftLidRef.current, rightLidRef.current], {
            scaleY: 1.08,
            duration: 0.09,
            ease: 'power1.in',
          })
          .to([leftLidRef.current, rightLidRef.current], {
            scaleY: 0,
            duration: 0.14,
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

  const tailAngles = [-68, -50, -32, -16, 0, 16, 32, 50, 68];

  // Subtle hover notice: serene slight lift
  useEffect(() => {
    if (!bodyRef.current || prefersReducedMotion()) return;
    gsap.to(bodyRef.current, { scale: isHovered ? 1.03 : 1, transformOrigin: '50% 100%', duration: 0.35, ease: 'power2.out' });
  }, [isHovered]);

  // Unique Nine-tailed Fox click flourish: luminous fanning wave across all nine tails
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tailEls = tailsRef.current?.querySelectorAll('.spirit-tail') ?? [];
      gsap.fromTo(
        tailEls,
        { scaleY: 0.94 },
        {
          scaleY: 1.1,
          transformOrigin: '50% 94%',
          duration: 0.32,
          stagger: 0.05,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        },
      );
      gsap.timeline()
        .to(bodyRef.current, { y: -10, duration: 0.3, ease: 'sine.out' })
        .to(bodyRef.current, { y: 0, duration: 0.42, ease: 'sine.inOut' });
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 260 220" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={furId} cx="48%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#ffffff" />
            <stop offset="56%" stopColor="#eae6f3" />
            <stop offset="100%" stopColor="#b8bdd8" />
          </radialGradient>
          <linearGradient id={tailId} x1="50%" y1="100%" x2="50%" y2="0%">
            <stop offset="0%" stopColor="#d9dff0" />
            <stop offset="68%" stopColor="#f8f6ff" />
            <stop offset="100%" stopColor="#9ecce8" />
          </linearGradient>
          <radialGradient id={auraId} cx="50%" cy="56%" r="52%">
            <stop offset="0%" stopColor="rgba(166, 224, 245, 0.36)" />
            <stop offset="56%" stopColor="rgba(185, 166, 211, 0.18)" />
            <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
          </radialGradient>
        </defs>

        <ellipse cx="130" cy="128" rx="116" ry="86" fill={`url(#${auraId})`} />
        <ellipse cx="130" cy="202" rx="52" ry="9" fill="#0b1a24" opacity="0.48" />

        {/* Fan of nine luminous tails */}
        <g ref={tailsRef}>
          {tailAngles.map((angle, i) => (
            <g
              key={angle}
              className="spirit-tail"
              transform={`translate(130, 178) rotate(${angle})`}
            >
              <path
                d="M0 0 C-18 -34, -18 -96, 0 -132 C18 -96, 18 -34, 0 0 Z"
                fill={`url(#${tailId})`}
                opacity={i === 4 ? 0.96 : 0.86}
                stroke="rgba(162, 206, 232, 0.55)"
                strokeWidth="1"
              />
              {/* Soft cyan-lavender glowing tip */}
              <path
                d="M-6 -110 Q0 -136 6 -110 Q0 -116 -6 -110 Z"
                fill={i % 2 === 0 ? '#a8e2f5' : '#cdb9eb'}
                opacity="0.82"
              />
            </g>
          ))}
        </g>

        <g ref={bodyRef}>
          {/* Graceful seated body */}
          <path
            d="M104 186 C100 152, 108 124, 130 120 C152 124, 160 152, 156 186 C152 198, 142 202, 130 202 C118 202, 108 198, 104 186 Z"
            fill={`url(#${furId})`}
          />
          {/* Plush white chest ruff */}
          <path d="M114 134 Q130 126 146 134 Q142 162 130 174 Q118 162 114 134 Z" fill="#ffffff" />

          {/* Slender delicate paws */}
          <ellipse cx="120" cy="200" rx="7" ry="4" fill="#c3c8df" />
          <ellipse cx="140" cy="200" rx="7" ry="4" fill="#c3c8df" />

          {/* Tall regal fox ears */}
          <path d="M106 84 C96 58, 96 42, 104 42 C112 42, 118 60, 122 76 Z" fill={`url(#${furId})`} />
          <path d="M105 56 C103 48, 104 46, 106 46 C110 48, 114 58, 116 70 Z" fill="#b9a6d3" opacity="0.65" />

          <path d="M154 84 C164 58, 164 42, 156 42 C148 42, 142 60, 138 76 Z" fill={`url(#${furId})`} />
          <path d="M155 56 C157 48, 156 46, 154 46 C150 48, 146 58, 144 70 Z" fill="#b9a6d3" opacity="0.65" />

          {/* Serene sculpted head */}
          <ellipse cx="130" cy="100" rx="30" ry="26" fill={`url(#${furId})`} />
          <path d="M98 103 C106 98, 118 106, 130 122 C114 122, 102 116, 98 103 Z" fill="#ffffff" />
          <path d="M162 103 C154 98, 142 106, 130 122 C146 122, 158 116, 162 103 Z" fill="#ffffff" />

          {/* Mystical silver-gold crescent on forehead */}
          <path
            d="M126 84 A5 5 0 1 0 134 84 A3.8 3.8 0 1 1 126 84 Z"
            fill="#9de0f4"
          />

          {/* Calm luminous golden eyes */}
          <ellipse cx="117" cy="99" rx="5.2" ry="5.6" fill="#e8c77d" stroke="#364258" strokeWidth="1.1" />
          <circle cx="117" cy="99" r="2.6" fill="#232c3d" />
          <circle cx="115.6" cy="97.2" r="1.4" fill="#ffffff" />
          <rect ref={leftLidRef} x="111" y="92.5" width="12" height="12.5" rx="4" fill="#eae6f3" />

          <ellipse cx="143" cy="99" rx="5.2" ry="5.6" fill="#e8c77d" stroke="#364258" strokeWidth="1.1" />
          <circle cx="143" cy="99" r="2.6" fill="#232c3d" />
          <circle cx="141.6" cy="97.2" r="1.4" fill="#ffffff" />
          <rect ref={rightLidRef} x="137" y="92.5" width="12" height="12.5" rx="4" fill="#eae6f3" />

          {/* Delicate nose & serene smile */}
          <circle cx="130" cy="108.5" r="2.6" fill="#465066" />
          <path d="M124 113 Q130 117 136 113" fill="none" stroke="#6d7894" strokeWidth="1.4" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
