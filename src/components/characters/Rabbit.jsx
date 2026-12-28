import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Illustrated storybook Rabbit with GSAP breathing, natural blinking,
 * gentle ear twitches, and an occasional joyful little hop.
 */
export default function Rabbit({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const leftEarRef = useRef(null);
  const rightEarRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const noseRef = useRef(null);
  const shadowRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const furId = `${idPrefix}-rabbitFur`;
  const innerEarId = `${idPrefix}-rabbitInnerEar`;
  const auraId = `${idPrefix}-rabbitAura`;

  useEffect(() => {
    let isCancelled = false;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.set([leftLidRef.current, rightLidRef.current], {
        scaleY: 0,
        transformOrigin: '50% 0%',
      });

      if (reduced) return;

      // Soft breathing
      gsap.to(bodyRef.current, {
        scaleY: 1.022,
        transformOrigin: '50% 100%',
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Occasional playful little hop
      const hopTl = gsap.timeline({ repeat: -1, repeatDelay: 4.2, delay: 1.2 });
      hopTl
        .to(bodyRef.current, { y: -14, duration: 0.24, ease: 'power2.out' })
        .to(shadowRef.current, { scaleX: 0.8, opacity: 0.35, duration: 0.24 }, '<')
        .to(bodyRef.current, { y: 0, duration: 0.22, ease: 'power2.in' })
        .to(shadowRef.current, { scaleX: 1, opacity: 0.56, duration: 0.22 }, '<');

      // Gentle ear twitch
      const earTl = gsap.timeline({ repeat: -1, repeatDelay: 3.4, delay: 1.5 });
      earTl
        .to(leftEarRef.current, {
          rotation: -9,
          transformOrigin: '60% 90%',
          duration: 0.22,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        })
        .to(
          rightEarRef.current,
          {
            rotation: 6,
            transformOrigin: '40% 90%',
            duration: 0.28,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
          },
          '+=0.35',
        );

      // Tiny nose twitch
      gsap.to(noseRef.current, {
        y: -1.4,
        duration: 0.22,
        repeat: -1,
        repeatDelay: 2.6,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const scheduleBlink = () => {
        if (isCancelled) return;
        const delay = 2.5 + Math.random() * 2.6;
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
            duration: 0.11,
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

  // Subtle hover notice: ears perk attentively
  useEffect(() => {
    if (!leftEarRef.current || prefersReducedMotion()) return;
    gsap.to(leftEarRef.current, { rotation: isHovered ? -10 : 0, transformOrigin: '60% 90%', duration: 0.3, ease: 'power2.out' });
    gsap.to(rightEarRef.current, { rotation: isHovered ? 10 : 0, transformOrigin: '40% 90%', duration: 0.3, ease: 'power2.out' });
  }, [isHovered]);

  // Unique Rabbit click flourish: excited double hop & lively ear wiggle
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.to(bodyRef.current, { y: -22, duration: 0.2, ease: 'power2.out' })
        .to(shadowRef.current, { scaleX: 0.72, opacity: 0.3, duration: 0.2 }, '<')
        .to(bodyRef.current, { y: 0, duration: 0.18, ease: 'power2.in' })
        .to(shadowRef.current, { scaleX: 1, opacity: 0.56, duration: 0.18 }, '<')
        .to(bodyRef.current, { y: -12, duration: 0.16, ease: 'power2.out' })
        .to(bodyRef.current, { y: 0, duration: 0.16, ease: 'power2.in' });
      gsap.fromTo(
        [leftEarRef.current, rightEarRef.current],
        { rotation: 0 },
        { rotation: (i) => (i === 0 ? -14 : 14), transformOrigin: '50% 90%', duration: 0.14, yoyo: true, repeat: 5, ease: 'sine.inOut' },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 180 215" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={furId} cx="44%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#faf4e9" />
            <stop offset="62%" stopColor="#e5dccd" />
            <stop offset="100%" stopColor="#bfb4a8" />
          </radialGradient>
          <linearGradient id={innerEarId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#e2bab8" />
            <stop offset="100%" stopColor="#cda0a2" />
          </linearGradient>
          <radialGradient id={auraId} cx="50%" cy="60%" r="50%">
            <stop offset="0%" stopColor="rgba(185, 166, 211, 0.22)" />
            <stop offset="100%" stopColor="rgba(185, 166, 211, 0)" />
          </radialGradient>
        </defs>

        <ellipse cx="90" cy="136" rx="64" ry="58" fill={`url(#${auraId})`} />

        <ellipse ref={shadowRef} cx="90" cy="196" rx="44" ry="9" fill="#0d1914" opacity="0.56" />

        <g ref={bodyRef}>
          {/* Fluffy cotton tail */}
          <circle cx="128" cy="172" r="14" fill="#faf4e9" />

          {/* Seated soft body */}
          <path
            d="M54 176 C50 144, 62 118, 90 116 C118 118, 130 144, 126 176 C123 190, 112 195, 90 195 C68 195, 57 190, 54 176 Z"
            fill={`url(#${furId})`}
          />
          {/* Soft cream belly */}
          <ellipse cx="90" cy="160" rx="22" ry="26" fill="#fffaf0" opacity="0.88" />

          {/* Little tucked paws */}
          <ellipse cx="75" cy="192" rx="11" ry="6.5" fill="#e8dfd2" stroke="#c3b7a6" strokeWidth="1" />
          <ellipse cx="105" cy="192" rx="11" ry="6.5" fill="#e8dfd2" stroke="#c3b7a6" strokeWidth="1" />

          {/* Delicate lavender ribbon bow around neck */}
          <path d="M70 120 Q90 128 110 120" fill="none" stroke="#b9a6d3" strokeWidth="4.6" strokeLinecap="round" />
          <circle cx="90" cy="123" r="3.6" fill="#e8c77d" />

          {/* Long whimsical ears */}
          <g ref={leftEarRef}>
            <path
              d="M72 78 C58 46, 54 16, 68 12 C80 10, 86 42, 85 74 Z"
              fill={`url(#${furId})`}
            />
            <path
              d="M72 68 C64 46, 63 24, 69 21 C76 20, 80 42, 79 64 Z"
              fill={`url(#${innerEarId})`}
              opacity="0.85"
            />
          </g>
          <g ref={rightEarRef}>
            <path
              d="M95 74 C94 42, 102 10, 114 14 C126 18, 120 48, 107 78 Z"
              fill={`url(#${furId})`}
            />
            <path
              d="M100 64 C100 42, 105 22, 112 23 C118 25, 114 48, 106 68 Z"
              fill={`url(#${innerEarId})`}
              opacity="0.85"
            />
          </g>

          {/* Soft round head */}
          <ellipse cx="90" cy="96" rx="34" ry="29" fill={`url(#${furId})`} />

          {/* Soft dusty-rose cheek blush */}
          <ellipse cx="67" cy="103" rx="6.5" ry="3.8" fill="#d99c9a" opacity="0.45" />
          <ellipse cx="113" cy="103" rx="6.5" ry="3.8" fill="#d99c9a" opacity="0.45" />

          {/* Expressive eyes */}
          <ellipse cx="76" cy="94" rx="5.2" ry="6.2" fill="#261d19" />
          <circle cx="74.2" cy="91.5" r="2" fill="#fffaf0" />
          <rect ref={leftLidRef} x="70" y="87" width="12" height="14" rx="5" fill="#e5dccd" />

          <ellipse cx="104" cy="94" rx="5.2" ry="6.2" fill="#261d19" />
          <circle cx="102.2" cy="91.5" r="2" fill="#fffaf0" />
          <rect ref={rightLidRef} x="98" y="87" width="12" height="14" rx="5" fill="#e5dccd" />

          {/* Tiny pink nose & gentle smile */}
          <g ref={noseRef}>
            <path d="M85.5 101.5 Q90 98.5 94.5 101.5 Q90 105.5 85.5 101.5 Z" fill="#d99c9a" />
          </g>
          <path
            d="M90 104.5 L90 108 M90 108 Q86 111.5 83 108.8 M90 108 Q94 111.5 97 108.8"
            fill="none"
            stroke="#5a4942"
            strokeWidth="1.5"
            strokeLinecap="round"
          />
        </g>
      </svg>
    </div>
  );
}
