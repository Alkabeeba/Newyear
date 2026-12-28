import { useEffect, useId, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Illustrated storybook Fox character with GSAP idle breathing, blinking,
 * tail sway, ear flick, welcoming wave, and joyful reaction when doors open.
 */
export default function Fox({ mood = 'idle', className = '', isHovered = false, reactionCount = 0 }) {
  const rootRef = useRef(null);
  const bodyRef = useRef(null);
  const headRef = useRef(null);
  const tailRef = useRef(null);
  const leftEarRef = useRef(null);
  const rightEarRef = useRef(null);
  const wavePawRef = useRef(null);
  const scarfTailRef = useRef(null);
  const leftLidRef = useRef(null);
  const rightLidRef = useRef(null);
  const openEyesRef = useRef(null);
  const happyEyesRef = useRef(null);
  const shadowRef = useRef(null);
  const blinkTimelineRef = useRef(null);
  const idPrefix = useId().replace(/:/g, '');
  const furMainId = `${idPrefix}-foxFurMain`;
  const furDarkId = `${idPrefix}-foxFurDark`;
  const creamId = `${idPrefix}-foxCream`;
  const scarfId = `${idPrefix}-foxScarf`;
  const goldId = `${idPrefix}-foxGold`;
  const auraId = `${idPrefix}-foxAura`;
  const softShadowId = `${idPrefix}-foxSoftShadow`;

  // Entrance & continuous idle animations
  useEffect(() => {
    let isCancelled = false;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      gsap.set([leftLidRef.current, rightLidRef.current], {
        scaleY: 0,
        transformOrigin: '50% 0%',
      });
      gsap.set(happyEyesRef.current, { opacity: 0 });

      if (reduced) {
        gsap.set(rootRef.current, { opacity: 1, y: 0 });
        return;
      }

      // Gentle entrance from beside the mossy stones
      gsap.fromTo(
        rootRef.current,
        { opacity: 0, x: 24, y: 10 },
        { opacity: 1, x: 0, y: 0, duration: 1.1, delay: 0.45, ease: 'power2.out' },
      );

      // Soft breathing motion
      gsap.to(bodyRef.current, {
        y: -3.5,
        scaleY: 1.018,
        transformOrigin: '50% 100%',
        duration: 2.3,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Gentle tail sway
      gsap.to(tailRef.current, {
        rotation: 8,
        transformOrigin: '22% 82%',
        duration: 2.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Subtle breeze on scarf tail
      gsap.to(scarfTailRef.current, {
        rotation: 6,
        transformOrigin: '25% 15%',
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      // Occasional welcoming wave with raised paw
      const waveTl = gsap.timeline({ repeat: -1, repeatDelay: 2.8, delay: 1.4 });
      waveTl
        .to(wavePawRef.current, {
          rotation: -20,
          y: -4,
          transformOrigin: '78% 78%',
          duration: 0.4,
          ease: 'power2.out',
        })
        .to(wavePawRef.current, {
          rotation: -8,
          duration: 0.25,
          ease: 'sine.inOut',
        })
        .to(wavePawRef.current, {
          rotation: -24,
          duration: 0.25,
          ease: 'sine.inOut',
        })
        .to(wavePawRef.current, {
          rotation: -10,
          duration: 0.25,
          ease: 'sine.inOut',
        })
        .to(wavePawRef.current, {
          rotation: 0,
          y: 0,
          duration: 0.45,
          ease: 'power2.inOut',
        });

      // Occasional ear flick
      const earTl = gsap.timeline({ repeat: -1, repeatDelay: 4.5, delay: 2.2 });
      earTl
        .to(rightEarRef.current, {
          rotation: 9,
          transformOrigin: '25% 88%',
          duration: 0.14,
          ease: 'power1.out',
        })
        .to(rightEarRef.current, {
          rotation: -2,
          duration: 0.16,
          ease: 'sine.inOut',
        })
        .to(rightEarRef.current, {
          rotation: 0,
          duration: 0.22,
          ease: 'power1.inOut',
        });

      // Natural blinking loop
      const scheduleBlink = () => {
        if (isCancelled) return;
        const delay = 2.6 + Math.random() * 2.8;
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

  // Mood reactions (curious nod vs joyful celebration when doors open)
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (mood === 'excited') {
        gsap.to(openEyesRef.current, { opacity: 0, duration: reduced ? 0 : 0.18 });
        gsap.to(happyEyesRef.current, { opacity: 1, duration: reduced ? 0 : 0.2 });

        if (reduced) return;

        // Joyful double-hop
        const hopTl = gsap.timeline();
        hopTl
          .to(bodyRef.current, { y: -22, duration: 0.24, ease: 'power2.out' })
          .to(shadowRef.current, { scaleX: 0.78, opacity: 0.35, duration: 0.24 }, '<')
          .to(bodyRef.current, { y: 0, duration: 0.22, ease: 'power2.in' })
          .to(shadowRef.current, { scaleX: 1, opacity: 0.55, duration: 0.22 }, '<')
          .to(bodyRef.current, { y: -14, duration: 0.2, ease: 'power2.out' })
          .to(shadowRef.current, { scaleX: 0.85, opacity: 0.4, duration: 0.2 }, '<')
          .to(bodyRef.current, { y: 0, duration: 0.2, ease: 'power2.in' })
          .to(shadowRef.current, { scaleX: 1, opacity: 0.55, duration: 0.2 }, '<')
          .to(headRef.current, {
            rotation: -7,
            transformOrigin: '52% 85%',
            duration: 0.4,
            ease: 'sine.inOut',
          });

        // Happy energetic tail wag
        gsap.to(tailRef.current, {
          rotation: 18,
          transformOrigin: '22% 82%',
          duration: 0.22,
          repeat: 10,
          yoyo: true,
          ease: 'sine.inOut',
        });

        // Excited double ear perk
        gsap.fromTo(
          [leftEarRef.current, rightEarRef.current],
          { rotation: 0 },
          {
            rotation: (i) => (i === 0 ? -7 : 7),
            transformOrigin: '50% 90%',
            duration: 0.22,
            yoyo: true,
            repeat: 3,
            ease: 'sine.inOut',
          },
        );
      } else if (mood === 'wink') {
        gsap.to(openEyesRef.current, { opacity: 1, duration: reduced ? 0 : 0.16 });
        gsap.to(happyEyesRef.current, { opacity: 0, duration: reduced ? 0 : 0.16 });
        if (reduced) {
          gsap.set(leftLidRef.current, { scaleY: 1.08 });
          return;
        }
        // Final playful wink: gentle head tilt, cheerful tail wag & charming held wink
        gsap.timeline()
          .to(headRef.current, {
            rotation: -7.5,
            transformOrigin: '52% 85%',
            duration: 0.45,
            ease: 'power2.out',
          })
          .to(leftLidRef.current, {
            scaleY: 1.08,
            duration: 0.1,
            ease: 'power1.in',
          })
          .to(leftLidRef.current, {
            scaleY: 0,
            duration: 0.22,
            delay: 1.05,
            ease: 'power1.out',
          })
          .to(headRef.current, {
            rotation: -2,
            transformOrigin: '52% 85%',
            duration: 0.7,
            ease: 'sine.inOut',
          });
        gsap.fromTo(
          tailRef.current,
          { rotation: 0 },
          {
            rotation: 18,
            transformOrigin: '22% 82%',
            duration: 0.24,
            yoyo: true,
            repeat: 5,
            ease: 'sine.inOut',
          },
        );
      } else if (mood === 'speaking') {
        gsap.to(openEyesRef.current, { opacity: 1, duration: reduced ? 0 : 0.18 });
        gsap.to(happyEyesRef.current, { opacity: 0, duration: reduced ? 0 : 0.18 });
        if (reduced) return;
        gsap.to(headRef.current, {
          rotation: -4,
          transformOrigin: '52% 85%',
          duration: 0.45,
          yoyo: true,
          repeat: 1,
          ease: 'sine.inOut',
        });
      } else {
        gsap.to(openEyesRef.current, { opacity: 1, duration: reduced ? 0 : 0.2 });
        gsap.to(happyEyesRef.current, { opacity: 0, duration: reduced ? 0 : 0.2 });
        gsap.to(headRef.current, {
          rotation: 0,
          transformOrigin: '52% 85%',
          duration: reduced ? 0 : 0.3,
          ease: 'power2.out',
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [mood]);

  // Subtle hover notice (head tilt + perk)
  useEffect(() => {
    if (!headRef.current || prefersReducedMotion()) return;
    gsap.to(headRef.current, {
      rotation: isHovered ? -5.5 : 0,
      transformOrigin: '52% 85%',
      duration: 0.35,
      ease: 'power2.out',
    });
  }, [isHovered]);

  // Unique Fox click flourish: mischievous bounce, playful tail wiggle & quick wink
  useEffect(() => {
    if (reactionCount === 0 || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline();
      tl.to(bodyRef.current, { y: -14, duration: 0.19, ease: 'power2.out' })
        .to(bodyRef.current, { y: 0, duration: 0.21, ease: 'bounce.out' });
      gsap.fromTo(
        tailRef.current,
        { rotation: 0 },
        { rotation: 22, transformOrigin: '22% 82%', duration: 0.16, yoyo: true, repeat: 5, ease: 'sine.inOut' },
      );
      // Playful quick wink with left eyelid
      gsap.timeline()
        .to(leftLidRef.current, { scaleY: 1.08, duration: 0.08, ease: 'power1.in' })
        .to(leftLidRef.current, { scaleY: 0, duration: 0.18, delay: 0.18, ease: 'power1.out' });
    }, rootRef);
    return () => ctx.revert();
  }, [reactionCount]);

  return (
    <div ref={rootRef} className={`fox-character ${className}`} aria-hidden="true">
      <svg
        viewBox="0 0 220 230"
        className="fox-character__svg"
        role="presentation"
        focusable="false"
      >
        <defs>
          <radialGradient id={furMainId} cx="42%" cy="30%" r="72%">
            <stop offset="0%" stopColor="#e5aa78" />
            <stop offset="48%" stopColor="#c97d4f" />
            <stop offset="100%" stopColor="#8c4c2d" />
          </radialGradient>

          <linearGradient id={furDarkId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#a85e36" />
            <stop offset="100%" stopColor="#6c3921" />
          </linearGradient>

          <radialGradient id={creamId} cx="50%" cy="35%" r="70%">
            <stop offset="0%" stopColor="#f8f0df" />
            <stop offset="65%" stopColor="#efe2c9" />
            <stop offset="100%" stopColor="#d8c4a4" />
          </radialGradient>

          <linearGradient id={scarfId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#8da68f" />
            <stop offset="55%" stopColor="#637f69" />
            <stop offset="100%" stopColor="#3c5645" />
          </linearGradient>

          <linearGradient id={goldId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#f9e6ad" />
            <stop offset="55%" stopColor="#e8c77d" />
            <stop offset="100%" stopColor="#b08942" />
          </linearGradient>

          <radialGradient id={auraId} cx="50%" cy="55%" r="50%">
            <stop offset="0%" stopColor="rgba(232, 199, 125, 0.24)" />
            <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
          </radialGradient>

          <filter id={softShadowId} x="-20%" y="-20%" width="140%" height="140%">
            <feGaussianBlur stdDeviation="2.2" />
          </filter>
        </defs>

        {/* Subtle warm ambient rim halo */}
        <ellipse cx="106" cy="140" rx="84" ry="74" fill={`url(#${auraId})`} />

        {/* Grounded contact shadow on mossy stone */}
        <ellipse
          ref={shadowRef}
          cx="104"
          cy="206"
          rx="58"
          ry="11"
          fill="#0a1511"
          opacity="0.58"
          filter={`url(#${softShadowId})`}
        />

        <g ref={bodyRef}>
          {/* Lush curving fox tail */}
          <g ref={tailRef}>
            <path
              d="M126 174 C156 176, 194 152, 198 118 C201 94, 185 82, 173 90 C161 98, 160 120, 149 138 C139 154, 124 162, 118 166 Z"
              fill={`url(#${furMainId})`}
            />
            {/* Tail cream tip */}
            <path
              d="M173 90 C185 82, 201 94, 198 118 C196 127, 192 135, 186 142 C180 132, 172 128, 164 128 C164 114, 164 98, 173 90 Z"
              fill={`url(#${creamId})`}
            />
            {/* Soft fur tuft line */}
            <path
              d="M164 128 C170 121, 174 128, 178 124 C182 130, 185 135, 186 142"
              fill="none"
              stroke="#e5aa78"
              strokeWidth="1.5"
              opacity="0.55"
            />
          </g>

          {/* Back haunch */}
          <ellipse cx="116" cy="176" rx="28" ry="26" fill={`url(#${furDarkId})`} />

          {/* Seated torso */}
          <path
            d="M72 184 C68 152, 76 124, 102 120 C128 118, 139 148, 134 184 C131 198, 122 204, 103 204 C84 204, 75 198, 72 184 Z"
            fill={`url(#${furMainId})`}
          />

          {/* Soft cream chest ruff */}
          <path
            d="M84 134 C94 128, 112 129, 116 144 C120 159, 112 184, 101 191 C89 184, 78 164, 84 134 Z"
            fill={`url(#${creamId})`}
          />
          <path
            d="M89 148 Q95 154 90 160 M112 146 Q106 153 111 159"
            fill="none"
            stroke="#d8c4a4"
            strokeWidth="1.4"
            strokeLinecap="round"
          />

          {/* Resting right front leg */}
          <path
            d="M96 164 C96 180, 96 196, 97 202 C97 206, 111 206, 111 202 C111 194, 111 178, 110 162 Z"
            fill={`url(#${furMainId})`}
          />
          <path
            d="M97 195 C97 204, 111 204, 111 195 L110 202 C108 206, 100 206, 97 202 Z"
            fill="#32231c"
          />
          {/* Tiny toe accents */}
          <ellipse cx="101" cy="204" rx="5.5" ry="3.5" fill="#32231c" />
          <ellipse cx="106.5" cy="204" rx="5" ry="3.2" fill="#3d2b22" />

          {/* Raised waving left front paw (welcoming gesture!) */}
          <g ref={wavePawRef}>
            <path
              d="M84 152 C70 144, 58 134, 55 123 C53 117, 61 112, 66 118 C72 126, 80 135, 92 143 Z"
              fill={`url(#${furMainId})`}
            />
            <ellipse cx="57" cy="119" rx="6.5" ry="5.8" fill="#32231c" transform="rotate(-18 57 119)" />
            <circle cx="54.5" cy="117" r="1.4" fill="#d8c4a4" opacity="0.45" />
          </g>

          {/* Back resting paw tip */}
          <ellipse cx="122" cy="201" rx="8.5" ry="5" fill="#32231c" />

          {/* Cozy enchanted sage scarf */}
          <g ref={scarfTailRef}>
            <path
              d="M113 130 C123 138, 130 152, 132 164 C126 165, 121 163, 117 159 C114 148, 110 139, 106 132 Z"
              fill={`url(#${scarfId})`}
            />
            <path
              d="M119 156 L130 158 M118 160 L131 162"
              stroke="var(--color-magical-gold)"
              strokeWidth="1.2"
              opacity="0.7"
            />
          </g>
          <path
            d="M78 121 C88 131, 112 132, 124 121 C126 125, 124 132, 119 135 C106 141, 88 140, 77 132 C74 129, 75 124, 78 121 Z"
            fill={`url(#${scarfId})`}
          />
          {/* Small magical gold leaf clasp */}
          <circle cx="94" cy="133" r="4.2" fill={`url(#${goldId})`} />
          <circle cx="94" cy="133" r="1.6" fill="#fff6db" opacity="0.85" />

          {/* Expressive Storybook Head */}
          <g ref={headRef}>
            {/* Left ear */}
            <g ref={leftEarRef}>
              <path
                d="M76 74 C67 52, 66 34, 73 31 C80 28, 92 46, 97 63 Z"
                fill={`url(#${furMainId})`}
              />
              <path
                d="M74 44 C72 37, 73 33, 75 33 C79 34, 86 46, 90 58 Z"
                fill="#402c22"
              />
              {/* Soft inner ear cream tufts */}
              <path
                d="M77 62 C78 52, 81 48, 86 58"
                fill="#f2e8d5"
                opacity="0.85"
              />
              {/* Dark ear tip */}
              <path
                d="M70 36 C71 32, 72 31, 74 31 C76 32, 77 35, 78 39 C74 40, 71 39, 70 36 Z"
                fill="#2d2019"
              />
            </g>

            {/* Right ear */}
            <g ref={rightEarRef}>
              <path
                d="M114 63 C121 43, 134 28, 141 32 C147 36, 142 56, 131 76 Z"
                fill={`url(#${furMainId})`}
              />
              <path
                d="M137 44 C139 38, 140 34, 138 34 C133 36, 125 48, 120 60 Z"
                fill="#402c22"
              />
              <path
                d="M123 59 C128 50, 132 51, 131 63"
                fill="#f2e8d5"
                opacity="0.82"
              />
              <path
                d="M136 33 C139 31, 141 31, 142 36 C142 39, 139 40, 135 40 Z"
                fill="#2d2019"
              />
            </g>

            {/* Head silhouette */}
            <path
              d="M66 96 C66 72, 82 57, 104 57 C126 57, 140 72, 140 96 C140 112, 124 128, 103 128 C82 128, 66 112, 66 96 Z"
              fill={`url(#${furMainId})`}
            />

            {/* Fluffy cheek ruffs in warm cream */}
            <path
              d="M63 97 C68 95, 76 96, 84 102 C92 108, 96 113, 102 127 C85 128, 70 120, 63 111 C67 109, 64 106, 61 103 C63 101, 65 99, 63 97 Z"
              fill={`url(#${creamId})`}
            />
            <path
              d="M142 97 C137 95, 129 96, 121 102 C113 108, 109 113, 103 127 C120 128, 135 120, 142 111 C138 109, 141 106, 144 103 C142 101, 140 99, 142 97 Z"
              fill={`url(#${creamId})`}
            />
            {/* Forehead highlight */}
            <ellipse cx="101" cy="70" rx="14" ry="7" fill="#efb888" opacity="0.35" />

            {/* Soft blush */}
            <ellipse cx="77" cy="107" rx="7" ry="4" fill="#d99c9a" opacity="0.45" />
            <ellipse cx="127" cy="107" rx="7" ry="4" fill="#d99c9a" opacity="0.45" />

            {/* Cream muzzle */}
            <ellipse cx="102" cy="109" rx="15" ry="12" fill={`url(#${creamId})`} />

            {/* Open expressive eyes */}
            <g ref={openEyesRef}>
              {/* Subtle brows */}
              <path
                d="M78 82 Q85 78 90 82"
                fill="none"
                stroke="#6b3820"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M114 82 Q119 78 126 82"
                fill="none"
                stroke="#6b3820"
                strokeWidth="1.8"
                strokeLinecap="round"
              />

              {/* Left eye */}
              <ellipse cx="85" cy="94" rx="6.6" ry="7.4" fill="#211812" />
              <ellipse cx="85" cy="95.4" rx="4.6" ry="4.9" fill="#5e4028" />
              <circle cx="85" cy="94.8" r="2.7" fill="#18120e" />
              <circle cx="83" cy="91.2" r="2.2" fill="#fffaf0" />
              <circle cx="87.4" cy="96.8" r="1" fill="#f2e8d5" opacity="0.8" />
              {/* Blinking eyelid */}
              <rect
                ref={leftLidRef}
                x="77.5"
                y="86"
                width="15"
                height="16.5"
                rx="6"
                fill="#c97d4f"
              />

              {/* Right eye */}
              <ellipse cx="119" cy="94" rx="6.6" ry="7.4" fill="#211812" />
              <ellipse cx="119" cy="95.4" rx="4.6" ry="4.9" fill="#5e4028" />
              <circle cx="119" cy="94.8" r="2.7" fill="#18120e" />
              <circle cx="117" cy="91.2" r="2.2" fill="#fffaf0" />
              <circle cx="121.4" cy="96.8" r="1" fill="#f2e8d5" opacity="0.8" />
              {/* Blinking eyelid */}
              <rect
                ref={rightLidRef}
                x="111.5"
                y="86"
                width="15"
                height="16.5"
                rx="6"
                fill="#c97d4f"
              />
            </g>

            {/* Happy squinted crescent eyes for door-opening excitement */}
            <g ref={happyEyesRef}>
              <path
                d="M78 96 Q85 87 92 96"
                fill="none"
                stroke="#2b1b13"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M112 96 Q119 87 126 96"
                fill="none"
                stroke="#2b1b13"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </g>

            {/* Delicate nose */}
            <path
              d="M96.5 103 C96.5 100, 107.5 100, 107.5 103 C107.5 106.5, 103.5 109.2, 102 109.2 C100.5 109.2, 96.5 106.5, 96.5 103 Z"
              fill="#261914"
            />
            <ellipse cx="100.4" cy="102.3" rx="2.2" ry="1.1" fill="#fff7e8" opacity="0.45" />

            {/* Warm smile */}
            <path
              d="M102 109.2 L102 112.5 M102 112.5 Q97.5 117 93.8 113.4 M102 112.5 Q106.5 117 110.2 113.4"
              fill="none"
              stroke="#3b261d"
              strokeWidth="1.7"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </g>
        </g>
      </svg>
    </div>
  );
}
