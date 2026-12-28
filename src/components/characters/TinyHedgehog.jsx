import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Illustrated storybook Tiny Hedgehog — cozy, slightly sleepy, with soft breathing,
 * natural blinking, and tiny nose twitch.
 */
export default function TinyHedgehog({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const noseRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const spinesId = `${idPrefix}-hogSpines`;
  const faceId = `${idPrefix}-hogFace`;

  useEffect(() => {
    let isCancelled = false;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.set([leftLidRef.current, rightLidRef.current], {
        scaleY: 0.28, // gently sleepy resting lids!
        transformOrigin: '50% 0%',
      });

      if (reduced) return;

      gsap.to(bodyRef.current, {
        scaleY: 1.035,
        scaleX: 1.015,
        transformOrigin: '50% 100%',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(noseRef.current, {
        y: -1.2,
        duration: 0.24,
        repeat: -1,
        repeatDelay: 3.1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      const scheduleBlink = () => {
        if (isCancelled) return;
        const delay = 2.8 + Math.random() * 2.8;
        blinkTimelineRef.current = gsap.timeline({
          delay,
          onComplete: () => {
            if (!isCancelled) scheduleBlink();
          },
        });
        blinkTimelineRef.current
          .to([leftLidRef.current, rightLidRef.current], {
            scaleY: 1.08,
            duration: 0.12,
            ease: 'power1.in',
          })
          .to([leftLidRef.current, rightLidRef.current], {
            scaleY: 0.28,
            duration: 0.18,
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

  // Subtle hover notice: peeks eyes slightly wider
  useEffect(() => {
    if (!leftLidRef.current || prefersReducedMotion()) return;
    gsap.to([leftLidRef.current, rightLidRef.current], {
      scaleY: isHovered ? 0.05 : 0.28,
      duration: 0.28,
      ease: 'power2.out',
    });
  }, [isHovered]);

  // Unique Hedgehog click flourish: cozy curl into a round ball & slow uncurl
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.to(bodyRef.current, { scaleY: 0.78, scaleX: 1.12, y: 4, transformOrigin: '50% 100%', duration: 0.24, ease: 'power2.in' })
        .to([leftLidRef.current, rightLidRef.current], { scaleY: 1.05, duration: 0.16 }, '<')
        .to(bodyRef.current, { scaleY: 1.06, scaleX: 0.96, y: -3, duration: 0.36, delay: 0.22, ease: 'power2.out' })
        .to([leftLidRef.current, rightLidRef.current], { scaleY: 0.28, duration: 0.26 }, '<')
        .to(bodyRef.current, { scaleY: 1, scaleX: 1, y: 0, duration: 0.3, ease: 'sine.inOut' });
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 155 120" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={spinesId} cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#7a5d48" />
            <stop offset="60%" stopColor="#563e2e" />
            <stop offset="100%" stopColor="#35251b" />
          </radialGradient>
          <radialGradient id={faceId} cx="46%" cy="40%" r="68%">
            <stop offset="0%" stopColor="#f5e6cf" />
            <stop offset="72%" stopColor="#dcc19f" />
            <stop offset="100%" stopColor="#b89875" />
          </radialGradient>
        </defs>

        <ellipse cx="78" cy="105" rx="52" ry="8" fill="#0b1713" opacity="0.56" />

        <g ref={bodyRef}>
          {/* Cozy rounded spiky back */}
          <path
            d="M24 88 C18 54, 42 26, 78 24 C112 22, 136 52, 132 88 C126 98, 108 102, 78 102 C48 102, 28 98, 24 88 Z"
            fill={`url(#${spinesId})`}
          />
          {/* Scalloped soft quill tufts */}
          <g fill="#453023" opacity="0.65">
            <path d="M40 34 L46 20 L56 30 Z" />
            <path d="M58 26 L66 14 L74 25 Z" />
            <path d="M78 24 L86 12 L94 25 Z" />
            <path d="M98 28 L108 18 L114 33 Z" />
            <path d="M114 40 L126 34 L126 48 Z" />
            <path d="M26 50 L20 40 L34 40 Z" />
          </g>
          {/* Cute sage leaf tucked into spines */}
          <path d="M98 30 C112 18, 128 24, 122 36 C112 40, 104 38, 98 30 Z" fill="#78917b" />
          <path d="M100 30 Q112 28 120 32" fill="none" stroke="#3c5643" strokeWidth="1.2" />

          {/* Tiny soft paws */}
          <ellipse cx="52" cy="100" rx="8.5" ry="5" fill="#9c7c5c" />
          <ellipse cx="88" cy="100" rx="8.5" ry="5" fill="#9c7c5c" />

          {/* Round cream face peering forward */}
          <path
            d="M22 86 C26 60, 44 48, 66 50 C88 52, 100 68, 98 86 C96 98, 82 102, 60 102 C38 102, 20 96, 22 86 Z"
            fill={`url(#${faceId})`}
          />

          {/* Tiny rounded ears */}
          <circle cx="48" cy="52" r="7" fill="#b89875" />
          <circle cx="48" cy="52" r="3.6" fill="#d99c9a" opacity="0.65" />
          <circle cx="80" cy="53" r="7" fill="#b89875" />
          <circle cx="80" cy="53" r="3.6" fill="#d99c9a" opacity="0.65" />

          {/* Dusty rose blush */}
          <ellipse cx="40" cy="82" rx="6" ry="3.5" fill="#d99c9a" opacity="0.48" />
          <ellipse cx="78" cy="82" rx="6" ry="3.5" fill="#d99c9a" opacity="0.48" />

          {/* Expressive sleepy button eyes */}
          <circle cx="48" cy="72" r="4.5" fill="#211812" />
          <circle cx="46.8" cy="70.5" r="1.4" fill="#fffaf0" />
          <rect ref={leftLidRef} x="42.5" y="66.5" width="11" height="11" rx="4" fill="#e2caa8" />

          <circle cx="71" cy="72" r="4.5" fill="#211812" />
          <circle cx="69.8" cy="70.5" r="1.4" fill="#fffaf0" />
          <rect ref={rightLidRef} x="65.5" y="66.5" width="11" height="11" rx="4" fill="#e2caa8" />

          {/* Tiny dark nose & mild grumpy/cute mouth */}
          <circle ref={noseRef} cx="59" cy="80" r="3.6" fill="#261a14" />
          <path d="M55 87 Q59 85 63 87" fill="none" stroke="#4f3a2e" strokeWidth="1.5" strokeLinecap="round" />
        </g>
      </svg>
    </div>
  );
}
