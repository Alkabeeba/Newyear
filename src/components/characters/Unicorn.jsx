import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Gentle regal storybook Unicorn in warm pearl-cream with flowing pastel
 * lavender-gold mane, spiraled shimmering horn, tiny floral wreath, and blinking eyes.
 */
export default function Unicorn({ className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const maneRef = useRef(null);
  const tailRef = useRef(null);
  const hornGlowRef = useRef(null);
  const lidRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const coatId = `${idPrefix}-uniCoat`;
  const maneId = `${idPrefix}-uniMane`;
  const hornGlowId = `${idPrefix}-uniHornGlow`;

  useEffect(() => {
    let isCancelled = false;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.set(lidRef.current, { scaleY: 0, transformOrigin: '50% 0%' });
      if (reduced) return;

      gsap.to(bodyRef.current, {
        y: -2.8,
        duration: 2.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(maneRef.current, {
        rotation: 4,
        transformOrigin: '60% 10%',
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(tailRef.current, {
        rotation: 7,
        transformOrigin: '16% 18%',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(hornGlowRef.current, {
        opacity: 0.92,
        scale: 1.24,
        transformOrigin: '50% 50%',
        duration: 2.1,
        repeat: -1,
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
          .to(lidRef.current, { scaleY: 1.08, duration: 0.08, ease: 'power1.in' })
          .to(lidRef.current, { scaleY: 0, duration: 0.14, ease: 'power1.out' });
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

  // Subtle hover notice: golden horn shimmers brighter
  useEffect(() => {
    if (!hornGlowRef.current || prefersReducedMotion()) return;
    gsap.to(hornGlowRef.current, {
      scale: isHovered ? 1.45 : 1,
      opacity: isHovered ? 1 : 0.72,
      transformOrigin: '50% 50%',
      duration: 0.32,
      ease: 'power2.out',
    });
  }, [isHovered]);

  // Unique Unicorn click flourish: graceful nod, horn radiance burst & gentle prance
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.timeline()
        .to(bodyRef.current, { y: -11, rotation: -2, transformOrigin: '50% 90%', duration: 0.25, ease: 'power2.out' })
        .to(bodyRef.current, { y: 0, rotation: 0, duration: 0.32, ease: 'sine.inOut' });
      gsap.fromTo(
        hornGlowRef.current,
        { scale: 1, opacity: 0.72 },
        { scale: 2.1, opacity: 1, transformOrigin: '50% 50%', duration: 0.34, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
      gsap.fromTo(
        maneRef.current,
        { rotation: 0 },
        { rotation: 10, transformOrigin: '60% 10%', duration: 0.28, yoyo: true, repeat: 1, ease: 'sine.inOut' },
      );
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`char-svg-wrap ${className}`} aria-hidden="true">
      <svg viewBox="0 0 230 220" className="char-svg" role="presentation" focusable="false">
        <defs>
          <radialGradient id={coatId} cx="44%" cy="32%" r="72%">
            <stop offset="0%" stopColor="#fffdf8" />
            <stop offset="62%" stopColor="#f2e8d5" />
            <stop offset="100%" stopColor="#d4c4b2" />
          </radialGradient>
          <linearGradient id={maneId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#b9a6d3" />
            <stop offset="52%" stopColor="#d99c9a" />
            <stop offset="100%" stopColor="#e8c77d" />
          </linearGradient>
          <radialGradient id={hornGlowId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="rgba(255, 246, 206, 0.85)" />
            <stop offset="55%" stopColor="rgba(232, 199, 125, 0.25)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>
        </defs>

        <ellipse cx="118" cy="202" rx="64" ry="10" fill="#1b2d22" opacity="0.38" />

        <g ref={bodyRef}>
          {/* Flowing pastel tail */}
          <path
            ref={tailRef}
            d="M158 134 C190 132, 212 154, 202 186 C192 178, 184 166, 174 176 C166 164, 162 150, 152 142 Z"
            fill={`url(#${maneId})`}
          />

          {/* Slender graceful legs */}
          <rect x="86" y="156" width="12" height="44" rx="5" fill="#e5d7c5" />
          <rect x="108" y="156" width="12" height="46" rx="5" fill={`url(#${coatId})`} />
          <rect x="136" y="156" width="12" height="44" rx="5" fill="#e5d7c5" />
          <rect x="154" y="154" width="12" height="46" rx="5" fill={`url(#${coatId})`} />
          {/* Golden hooves */}
          <rect x="85" y="195" width="14" height="6" rx="2.5" fill="#c9a156" />
          <rect x="107" y="197" width="14" height="6" rx="2.5" fill="#e8c77d" />
          <rect x="135" y="195" width="14" height="6" rx="2.5" fill="#c9a156" />
          <rect x="153" y="195" width="14" height="6" rx="2.5" fill="#e8c77d" />

          {/* Graceful body */}
          <ellipse cx="122" cy="144" rx="46" ry="26" fill={`url(#${coatId})`} />

          {/* Arching neck */}
          <path
            d="M78 136 C68 106, 72 78, 86 64 L110 74 C102 98, 106 122, 114 142 Z"
            fill={`url(#${coatId})`}
          />

          {/* Flowing lavender-rose-gold mane */}
          <path
            ref={maneRef}
            d="M90 60 C114 66, 128 96, 122 128 C110 116, 108 104, 98 110 C98 92, 92 78, 84 68 Z"
            fill={`url(#${maneId})`}
          />

          {/* Spiraled shimmering golden horn */}
          <circle ref={hornGlowRef} cx="62" cy="30" r="24" fill={`url(#${hornGlowId})`} opacity="0.72" />
          <path d="M76 58 L54 18 L86 52 Z" fill="#f8e4a8" stroke="#b88e42" strokeWidth="1.2" />
          <path d="M68 44 L76 46 M62 32 L70 35" stroke="#c49a4c" strokeWidth="1.2" />

          {/* Little ear */}
          <path d="M84 58 C84 42, 92 38, 96 48 C96 54, 92 60, 88 64 Z" fill={`url(#${coatId})`} />

          {/* Gentle sculpted unicorn head */}
          <path
            d="M98 62 C92 50, 72 48, 56 64 C42 78, 36 86, 40 94 C44 102, 58 98, 72 92 C86 86, 100 76, 98 62 Z"
            fill={`url(#${coatId})`}
          />

          {/* Tiny dusty-rose floral crown */}
          <circle cx="84" cy="56" r="4.5" fill="#d99c9a" />
          <circle cx="92" cy="61" r="3.8" fill="#b9a6d3" />
          <circle cx="84" cy="56" r="1.6" fill="#fff6d6" />

          {/* Calm dark eye & blink lid */}
          <ellipse cx="76" cy="70" rx="4.2" ry="4.8" fill="#2c221f" />
          <circle cx="74.8" cy="68.5" r="1.4" fill="#ffffff" />
          <rect ref={lidRef} x="71" y="64.5" width="10" height="11" rx="4" fill="#f2e8d5" />

          {/* Soft pink blush & gentle nostril */}
          <ellipse cx="64" cy="80" rx="5" ry="2.8" fill="#d99c9a" opacity="0.4" />
          <circle cx="48" cy="88" r="1.8" fill="#8b766c" />
        </g>
      </svg>
    </div>
  );
}
