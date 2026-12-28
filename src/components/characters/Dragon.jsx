import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Illustrated storybook little forest Dragon with shimmering wings, gentle breathing,
 * natural blinking, curled tail sway, and tiny playful golden fire sparks.
 */
export default function Dragon({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const wingLeftRef = useRef(null);
  const wingRightRef = useRef(null);
  const tailRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const sparkGroupRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const scaleGradId = `${idPrefix}-dragonScale`;
  const bellyGradId = `${idPrefix}-dragonBelly`;
  const wingGradId = `${idPrefix}-dragonWing`;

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
        y: -4,
        scaleY: 1.02,
        transformOrigin: '50% 100%',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(wingLeftRef.current, {
        rotation: -12,
        transformOrigin: '88% 72%',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
      gsap.to(wingRightRef.current, {
        rotation: 12,
        transformOrigin: '12% 72%',
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(tailRef.current, {
        rotation: 7,
        transformOrigin: '18% 72%',
        duration: 2.5,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Playful occasional tiny magical flame puff
      const sparkEls = sparkGroupRef.current?.querySelectorAll('.dragon-spark') ?? [];
      gsap.set(sparkEls, { opacity: 0, scale: 0.3, transformOrigin: '50% 50%' });
      const puffTl = gsap.timeline({ repeat: -1, repeatDelay: 3.1, delay: 1.2 });
      puffTl.to(sparkEls, {
        opacity: 1,
        scale: 1.15,
        x: (i) => -20 - i * 10,
        y: (i) => -8 - (i % 2) * 14,
        duration: 0.55,
        stagger: 0.08,
        ease: 'power2.out',
      }).to(sparkEls, {
        opacity: 0,
        y: '-=16',
        scale: 0.4,
        duration: 0.55,
        stagger: 0.06,
        ease: 'power1.in',
      });

      const scheduleBlink = () => {
        if (isCancelled) return;
        const delay = 2.6 + Math.random() * 2.5;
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

  // Subtle hover notice: wings flutter higher
  useEffect(() => {
    if (!wingLeftRef.current || prefersReducedMotion()) return;
    gsap.to(wingLeftRef.current, { rotation: isHovered ? -18 : 0, transformOrigin: '88% 72%', duration: 0.28, ease: 'power2.out' });
    gsap.to(wingRightRef.current, { rotation: isHovered ? 18 : 0, transformOrigin: '12% 72%', duration: 0.28, ease: 'power2.out' });
  }, [isHovered]);

  // Unique Dragon click flourish: proud bounce, energetic wing flap & sparkling fire puff
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.timeline()
        .to(bodyRef.current, { y: -16, duration: 0.22, ease: 'power2.out' })
        .to(bodyRef.current, { y: 0, duration: 0.26, ease: 'bounce.out' });
      gsap.fromTo(
        wingLeftRef.current,
        { rotation: 0 },
        { rotation: -28, transformOrigin: '88% 72%', duration: 0.14, yoyo: true, repeat: 3, ease: 'sine.inOut' },
      );
      gsap.fromTo(
        wingRightRef.current,
        { rotation: 0 },
        { rotation: 28, transformOrigin: '12% 72%', duration: 0.14, yoyo: true, repeat: 3, ease: 'sine.inOut' },
      );
      const sparkEls = sparkGroupRef.current?.querySelectorAll('.dragon-spark') ?? [];
      gsap.fromTo(
        sparkEls,
        { opacity: 0, x: 0, y: 0, scale: 0.4 },
        {
          opacity: 1,
          x: (i) => -28 - i * 14,
          y: (i) => -12 - (i % 2) * 18,
          scale: 1.5,
          duration: 0.5,
          stagger: 0.06,
          ease: 'power2.out',
          onComplete: () => gsap.to(sparkEls, { opacity: 0, duration: 0.35 }),
        },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 220 205" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={scaleGradId} cx="44%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#65a88d" />
            <stop offset="56%" stopColor="#356e5c" />
            <stop offset="100%" stopColor="#1b4036" />
          </radialGradient>
          <linearGradient id={bellyGradId} x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor="#f5e3b0" />
            <stop offset="100%" stopColor="#d9b468" />
          </linearGradient>
          <linearGradient id={wingGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="rgba(185, 166, 211, 0.85)" />
            <stop offset="60%" stopColor="rgba(120, 145, 123, 0.88)" />
            <stop offset="100%" stopColor="rgba(53, 110, 92, 0.95)" />
          </linearGradient>
        </defs>

        <ellipse cx="114" cy="186" rx="52" ry="9" fill="#0b1713" opacity="0.54" />

        <g ref={bodyRef}>
          {/* Curled dragon tail with gold leaf spade */}
          <g ref={tailRef}>
            <path
              d="M138 156 C172 162, 198 142, 194 114 C190 98, 176 98, 178 112 C180 128, 166 142, 134 140 Z"
              fill={`url(#${scaleGradId})`}
            />
            <path d="M180 100 L194 84 L198 106 L186 112 Z" fill="#e8c77d" />
          </g>

          {/* Scalloped fairy-dragon wings */}
          <path
            ref={wingLeftRef}
            d="M84 118 C48 82, 42 52, 66 56 C76 58, 78 68, 86 64 C94 60, 98 84, 98 114 Z"
            fill={`url(#${wingGradId})`}
            stroke="#e8c77d"
            strokeWidth="1.6"
          />
          <path
            ref={wingRightRef}
            d="M142 118 C178 82, 184 52, 160 56 C150 58, 148 68, 140 64 C132 60, 128 84, 128 114 Z"
            fill={`url(#${wingGradId})`}
            stroke="#e8c77d"
            strokeWidth="1.6"
          />

          {/* Plump seated body */}
          <path
            d="M78 164 C72 128, 84 102, 114 100 C142 102, 152 128, 146 164 C142 180, 130 184, 112 184 C94 184, 82 180, 78 164 Z"
            fill={`url(#${scaleGradId})`}
          />
          <ellipse cx="110" cy="148" rx="22" ry="30" fill={`url(#${bellyGradId})`} />
          <g fill="none" stroke="#b99047" strokeWidth="1.3" opacity="0.55">
            <path d="M94 134 Q110 140 126 134" />
            <path d="M92 148 Q110 154 128 148" />
            <path d="M94 162 Q110 168 126 162" />
          </g>

          {/* Cute feet */}
          <ellipse cx="94" cy="182" rx="11" ry="6" fill="#275546" />
          <ellipse cx="128" cy="182" rx="11" ry="6" fill="#275546" />

          {/* Tiny golden horns */}
          <path d="M88 54 C76 34, 78 20, 90 26 C95 30, 97 42, 98 52 Z" fill="#f3d997" stroke="#9e7634" strokeWidth="1.2" />
          <path d="M132 54 C144 34, 142 20, 130 26 C125 30, 123 42, 122 52 Z" fill="#f3d997" stroke="#9e7634" strokeWidth="1.2" />

          {/* Expressive round head */}
          <ellipse cx="110" cy="78" rx="36" ry="30" fill={`url(#${scaleGradId})`} />
          <ellipse cx="98" cy="88" rx="22" ry="15" fill="#4f8e76" opacity="0.55" />

          {/* Soft golden crest ridges */}
          <circle cx="110" cy="48" r="4" fill="#e8c77d" />
          <circle cx="110" cy="57" r="3" fill="#e8c77d" opacity="0.85" />

          {/* Expressive amber eyes */}
          <ellipse cx="95" cy="75" rx="6.2" ry="6.8" fill="#f5d581" stroke="#18332a" strokeWidth="1.4" />
          <ellipse cx="95" cy="75" rx="3.2" ry="4.4" fill="#1e1712" />
          <circle cx="93.2" cy="72" r="1.8" fill="#fffaf0" />
          <rect ref={leftLidRef} x="88" y="67.5" width="14" height="15" rx="5" fill="#356e5c" />

          <ellipse cx="125" cy="75" rx="6.2" ry="6.8" fill="#f5d581" stroke="#18332a" strokeWidth="1.4" />
          <ellipse cx="125" cy="75" rx="3.2" ry="4.4" fill="#1e1712" />
          <circle cx="123.2" cy="72" r="1.8" fill="#fffaf0" />
          <rect ref={rightLidRef} x="118" y="67.5" width="14" height="15" rx="5" fill="#356e5c" />

          {/* Cute nostrils & proud little grin */}
          <circle cx="96" cy="89" r="1.8" fill="#1b3a30" />
          <circle cx="106" cy="89" r="1.8" fill="#1b3a30" />
          <path d="M90 95 Q102 103 116 95" fill="none" stroke="#162e26" strokeWidth="1.7" strokeLinecap="round" />

          {/* Playful magical sparks puffed gently from snout */}
          <g ref={sparkGroupRef}>
            <circle className="dragon-spark" cx="80" cy="90" r="5" fill="#ffe6a0" />
            <circle className="dragon-spark" cx="76" cy="88" r="3.6" fill="#d99c9a" />
            <circle className="dragon-spark" cx="78" cy="92" r="4.2" fill="#e8c77d" />
            <circle className="dragon-spark" cx="74" cy="90" r="3" fill="#fffaf0" />
          </g>
        </g>
      </svg>
    </div>
  );
}
