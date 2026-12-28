import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Illustrated storybook Little Owl with GSAP breathing, natural blinking,
 * gentle head tilt, and subtle wing ruffle.
 */
export default function LittleOwl({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const headRef = useRef(null);
  const leftWingRef = useRef(null);
  const rightWingRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const featherId = `${idPrefix}-owlFeather`;
  const bellyId = `${idPrefix}-owlBelly`;
  const wingId = `${idPrefix}-owlWing`;
  const auraId = `${idPrefix}-owlAura`;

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
        y: -2.8,
        scaleY: 1.02,
        transformOrigin: '50% 100%',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Thoughtful head tilt looking toward the traveler
      gsap.to(headRef.current, {
        rotation: 6,
        transformOrigin: '50% 80%',
        duration: 3.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Gentle occasional wing ruffle
      const wingTl = gsap.timeline({ repeat: -1, repeatDelay: 4.6, delay: 1.8 });
      wingTl
        .to(leftWingRef.current, {
          rotation: 8,
          transformOrigin: '88% 22%',
          duration: 0.25,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        })
        .to(
          rightWingRef.current,
          {
            rotation: -8,
            transformOrigin: '12% 22%',
            duration: 0.25,
            yoyo: true,
            repeat: 1,
            ease: 'sine.inOut',
          },
          '<',
        );

      const scheduleBlink = () => {
        if (isCancelled) return;
        const delay = 2.4 + Math.random() * 2.8;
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
            duration: 0.12,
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

  // Subtle hover notice: curious head tilt
  useEffect(() => {
    if (!headRef.current || prefersReducedMotion()) return;
    gsap.to(headRef.current, { rotation: isHovered ? -9 : 0, transformOrigin: '50% 80%', duration: 0.32, ease: 'power2.out' });
  }, [isHovered]);

  // Unique Little Owl click flourish: gentle wing flutter, bob & inquisitive head turn
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.timeline()
        .to(headRef.current, { rotation: -12, transformOrigin: '50% 80%', duration: 0.22, ease: 'power2.out' })
        .to(headRef.current, { rotation: 10, duration: 0.28, ease: 'sine.inOut' })
        .to(headRef.current, { rotation: 0, duration: 0.26, ease: 'power2.out' });
      gsap.fromTo(leftWingRef.current, { rotation: 0 }, { rotation: 18, transformOrigin: '88% 22%', duration: 0.16, yoyo: true, repeat: 3, ease: 'sine.inOut' });
      gsap.fromTo(rightWingRef.current, { rotation: 0 }, { rotation: -18, transformOrigin: '12% 22%', duration: 0.16, yoyo: true, repeat: 3, ease: 'sine.inOut' });
      gsap.timeline()
        .to(bodyRef.current, { y: -8, duration: 0.18, ease: 'power2.out' })
        .to(bodyRef.current, { y: 0, duration: 0.22, ease: 'sine.inOut' });
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 180 190" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={featherId} cx="44%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#a79886" />
            <stop offset="55%" stopColor="#776857" />
            <stop offset="100%" stopColor="#493f34" />
          </radialGradient>
          <radialGradient id={bellyId} cx="50%" cy="40%" r="68%">
            <stop offset="0%" stopColor="#f5ecda" />
            <stop offset="68%" stopColor="#e2d2b7" />
            <stop offset="100%" stopColor="#bda98d" />
          </radialGradient>
          <linearGradient id={wingId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#847564" />
            <stop offset="100%" stopColor="#40372e" />
          </linearGradient>
          <radialGradient id={auraId} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 199, 125, 0.2)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <ellipse cx="90" cy="108" rx="66" ry="62" fill={`url(#${auraId})`} />

        {/* Contact shadow on branch */}
        <ellipse cx="90" cy="166" rx="34" ry="7" fill="#0d1914" opacity="0.55" />

        <g ref={bodyRef}>
          {/* Cute feet gripping branch */}
          <g fill="#c99755" stroke="#5b4020" strokeWidth="1.2">
            <ellipse cx="75" cy="162" rx="6" ry="4" />
            <ellipse cx="83" cy="163" rx="5.5" ry="3.8" />
            <ellipse cx="97" cy="163" rx="5.5" ry="3.8" />
            <ellipse cx="105" cy="162" rx="6" ry="4" />
          </g>

          {/* Plump feathered torso */}
          <ellipse cx="90" cy="118" rx="44" ry="46" fill={`url(#${featherId})`} />

          {/* Cream speckled breast */}
          <ellipse cx="90" cy="126" rx="28" ry="34" fill={`url(#${bellyId})`} />
          <g fill="none" stroke="#9e8c73" strokeWidth="1.8" strokeLinecap="round" opacity="0.65">
            <path d="M77 114 Q81 118 85 114" />
            <path d="M95 114 Q99 118 103 114" />
            <path d="M84 128 Q90 133 96 128" />
            <path d="M74 136 Q78 140 82 136" />
            <path d="M98 136 Q102 140 106 136" />
            <path d="M85 146 Q90 150 95 146" />
          </g>

          {/* Tiny soft wings */}
          <path
            ref={leftWingRef}
            d="M52 94 C36 112, 34 140, 48 152 C56 146, 62 126, 60 102 Z"
            fill={`url(#${wingId})`}
          />
          <path
            ref={rightWingRef}
            d="M128 94 C144 112, 146 140, 132 152 C124 146, 118 126, 120 102 Z"
            fill={`url(#${wingId})`}
          />

          {/* Cozy little sage bow/ribbon */}
          <path d="M74 97 Q90 104 106 97" fill="none" stroke="#6f8c73" strokeWidth="5" strokeLinecap="round" />
          <circle cx="90" cy="100" r="3.8" fill="#e8c77d" />

          {/* Expressive round head */}
          <g ref={headRef}>
            {/* Ear tufts */}
            <path d="M58 58 C50 38, 54 28, 63 34 C69 38, 72 48, 74 54 Z" fill="#5e5143" />
            <path d="M122 58 C130 38, 126 28, 117 34 C111 38, 108 48, 106 54 Z" fill="#5e5143" />

            <ellipse cx="90" cy="68" rx="40" ry="34" fill={`url(#${featherId})`} />

            {/* Facial cream disc */}
            <circle cx="75" cy="70" r="17" fill={`url(#${bellyId})`} />
            <circle cx="105" cy="70" r="17" fill={`url(#${bellyId})`} />

            {/* Big luminous golden-amber eyes */}
            <circle cx="75" cy="70" r="10.2" fill="#e8c77d" stroke="#3c3024" strokeWidth="1.6" />
            <circle cx="75" cy="70" r="6.4" fill="#1e1712" />
            <circle cx="72" cy="66.5" r="2.6" fill="#fffaf0" />
            <circle cx="77.5" cy="72.5" r="1.1" fill="#f2e8d5" opacity="0.85" />
            <rect ref={leftLidRef} x="63.5" y="59" width="23" height="22" rx="9" fill="#776857" />

            <circle cx="105" cy="70" r="10.2" fill="#e8c77d" stroke="#3c3024" strokeWidth="1.6" />
            <circle cx="105" cy="70" r="6.4" fill="#1e1712" />
            <circle cx="102" cy="66.5" r="2.6" fill="#fffaf0" />
            <circle cx="107.5" cy="72.5" r="1.1" fill="#f2e8d5" opacity="0.85" />
            <rect ref={rightLidRef} x="93.5" y="59" width="23" height="22" rx="9" fill="#776857" />

            {/* Cute curved beak */}
            <path
              d="M84 74 Q90 71 96 74 L90 86 Z"
              fill="#d89d54"
              stroke="#6b451c"
              strokeWidth="1.2"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
