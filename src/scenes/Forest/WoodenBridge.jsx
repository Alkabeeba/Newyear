import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';

/**
 * Arched storybook wooden bridge spanning a gently shimmering magical stream.
 * Includes curved railings, wood grain, mossy stone abutments, hanging lanterns,
 * and warm water reflections.
 */
export default function WoodenBridge({ className = '', variant = 'warm' }) {
  const rootRef = useRef(null);
  const isMoonlit = variant === 'moonlit';

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.bridge-ripple', {
        x: 18,
        opacity: 0.85,
        duration: 3.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.45,
      });

      gsap.to('.bridge-lantern-halo', {
        opacity: 0.92,
        scale: 1.12,
        transformOrigin: '50% 50%',
        duration: 2.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.7,
      });

      gsap.to('.bridge-reflection', {
        scaleX: 1.14,
        opacity: 0.65,
        transformOrigin: '50% 50%',
        duration: 2.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.6,
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className={`wooden-bridge ${className}`} aria-hidden="true">
      <svg viewBox="0 0 920 340" className="wooden-bridge__svg" role="presentation">
        <defs>
          <linearGradient id="streamWater" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isMoonlit ? '#102940' : '#1f3b40'} />
            <stop offset="35%" stopColor={isMoonlit ? '#1a4a6e' : '#2e5658'} />
            <stop offset="72%" stopColor={isMoonlit ? '#2e7da0' : '#3e6e68'} />
            <stop offset="100%" stopColor={isMoonlit ? '#102d47' : '#1e3d3c'} />
          </linearGradient>

          <linearGradient id="bridgeTimber" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isMoonlit ? '#6e8196' : '#866041'} />
            <stop offset="50%" stopColor={isMoonlit ? '#425368' : '#5e3e27'} />
            <stop offset="100%" stopColor={isMoonlit ? '#243040' : '#3a2518'} />
          </linearGradient>

          <linearGradient id="bridgeRail" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor={isMoonlit ? '#8da3b8' : '#9c724d'} />
            <stop offset="100%" stopColor={isMoonlit ? '#3d4d61' : '#523522'} />
          </linearGradient>

          <radialGradient id="bridgeLanternGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isMoonlit ? 'rgba(220, 248, 255, 0.94)' : 'rgba(255, 246, 208, 0.92)'} />
            <stop offset="36%" stopColor={isMoonlit ? 'rgba(130, 212, 240, 0.45)' : 'rgba(232, 199, 125, 0.42)'} />
            <stop offset="100%" stopColor={isMoonlit ? 'rgba(130, 212, 240, 0)' : 'rgba(232, 199, 125, 0)'} />
          </radialGradient>

          <linearGradient id="waterReflGold" x1="50%" y1="0%" x2="50%" y2="100%">
            <stop offset="0%" stopColor={isMoonlit ? 'rgba(194, 240, 255, 0.68)' : 'rgba(248, 228, 168, 0.65)'} />
            <stop offset="65%" stopColor={isMoonlit ? 'rgba(130, 212, 240, 0.24)' : 'rgba(232, 199, 125, 0.2)'} />
            <stop offset="100%" stopColor={isMoonlit ? 'rgba(130, 212, 240, 0)' : 'rgba(232, 199, 125, 0)'} />
          </linearGradient>
        </defs>

        {/* Magical winding stream beneath the bridge */}
        <path
          d="M0 248 C180 226, 360 232, 490 228 C640 224, 780 236, 920 256 L920 340 L0 340 Z"
          fill="url(#streamWater)"
        />
        {/* Soft stream banks */}
        <path
          d="M0 228 C90 220, 160 228, 220 250 L0 264 Z"
          fill="#264033"
        />
        <path
          d="M920 228 C830 220, 760 228, 700 252 L920 268 Z"
          fill="#264033"
        />

        {/* Subtle warm lantern reflections dancing on water */}
        <ellipse className="bridge-reflection" cx="268" cy="286" rx="46" ry="26" fill="url(#waterReflGold)" opacity="0.48" />
        <ellipse className="bridge-reflection" cx="652" cy="288" rx="48" ry="28" fill="url(#waterReflGold)" opacity="0.48" />

        {/* Animated shimmering water ripples */}
        <g fill="none" stroke="#f2e8d5" strokeWidth="2" strokeLinecap="round" opacity="0.32">
          <path className="bridge-ripple" d="M210 268 Q265 262 322 268" />
          <path className="bridge-ripple" d="M405 278 Q465 271 535 278" />
          <path className="bridge-ripple" d="M600 270 Q658 264 714 270" />
          <path className="bridge-ripple" d="M310 306 Q380 298 450 306" />
          <path className="bridge-ripple" d="M520 314 Q590 307 660 314" />
          <path className="bridge-ripple" d="M120 312 Q185 306 248 312" />
        </g>

        {/* Shadow cast by bridge onto water */}
        <path
          d="M158 242 C300 218, 620 218, 762 242 L762 262 C618 244, 302 244, 158 262 Z"
          fill="#0c1c1a"
          opacity="0.46"
        />

        {/* Mossy stone bridge abutments */}
        <path d="M90 242 L205 212 L222 254 L90 264 Z" fill="#46574c" stroke="#1b2922" strokeWidth="2" />
        <path d="M830 242 L715 212 L698 254 L830 264 Z" fill="#46574c" stroke="#1b2922" strokeWidth="2" />

        {/* Back arched timber railing */}
        <path
          d="M170 144 C318 68, 602 68, 750 144"
          fill="none"
          stroke="#462d1c"
          strokeWidth="12"
          strokeLinecap="round"
        />
        <g stroke="#3d2718" strokeWidth="6" strokeLinecap="round">
          <line x1="262" y1="108" x2="262" y2="176" />
          <line x1="360" y1="90" x2="360" y2="156" />
          <line x1="460" y1="84" x2="460" y2="150" />
          <line x1="560" y1="90" x2="560" y2="156" />
          <line x1="658" y1="108" x2="658" y2="176" />
        </g>

        {/* Main curved wooden bridge deck & underside arch */}
        <path
          d="M126 218 C280 120, 640 120, 794 218 L774 244 C628 158, 292 158, 146 244 Z"
          fill="url(#bridgeTimber)"
          stroke="#26170e"
          strokeWidth="2.5"
        />
        {/* Individual wooden deck planks */}
        <g stroke="#2c1b10" strokeWidth="2" opacity="0.62">
          <line x1="185" y1="184" x2="196" y2="216" />
          <line x1="238" y1="164" x2="246" y2="196" />
          <line x1="295" y1="148" x2="300" y2="180" />
          <line x1="354" y1="138" x2="358" y2="170" />
          <line x1="414" y1="134" x2="416" y2="165" />
          <line x1="474" y1="134" x2="474" y2="165" />
          <line x1="534" y1="138" x2="530" y2="170" />
          <line x1="592" y1="148" x2="586" y2="180" />
          <line x1="648" y1="164" x2="638" y2="196" />
          <line x1="704" y1="184" x2="692" y2="216" />
        </g>

        {/* Curved front carved wooden railing */}
        <path
          d="M142 156 C298 76, 622 76, 778 156"
          fill="none"
          stroke="url(#bridgeRail)"
          strokeWidth="13"
          strokeLinecap="round"
        />
        <path
          d="M146 152 C300 72, 620 72, 774 152"
          fill="none"
          stroke="#c3986e"
          strokeWidth="2.5"
          opacity="0.5"
          strokeLinecap="round"
        />
        {/* Decorative lower curved rail */}
        <path
          d="M150 186 C302 108, 618 108, 770 186"
          fill="none"
          stroke="#6a472d"
          strokeWidth="6.5"
          strokeLinecap="round"
        />

        {/* Vertical railing balusters */}
        <g stroke="#5e3e27" strokeWidth="7" strokeLinecap="round">
          <line x1="224" y1="126" x2="224" y2="194" />
          <line x1="304" y1="106" x2="304" y2="170" />
          <line x1="382" y1="96" x2="382" y2="156" />
          <line x1="460" y1="92" x2="460" y2="152" />
          <line x1="538" y1="96" x2="538" y2="156" />
          <line x1="616" y1="106" x2="616" y2="170" />
          <line x1="696" y1="126" x2="696" y2="194" />
        </g>

        {/* Sturdy front corner lantern posts */}
        <g>
          {/* Left post */}
          <rect x="132" y="102" width="22" height="122" rx="6" fill="#4f3422" stroke="#26170e" strokeWidth="2" />
          <ellipse cx="143" cy="102" rx="14" ry="7" fill="#7c563a" />
          {/* Left curved lantern arm */}
          <path d="M152 114 Q174 102 184 118" fill="none" stroke="#3a281d" strokeWidth="4" strokeLinecap="round" />
          <circle className="bridge-lantern-halo" cx="184" cy="144" r="46" fill="url(#bridgeLanternGlow)" opacity="0.72" />
          <path d="M175 128 Q184 120 193 128 Z" fill="#4c3825" />
          <ellipse cx="184" cy="144" rx="10" ry="13" fill="#f8e4a8" stroke="#8f6b32" strokeWidth="1.6" />
          <ellipse cx="184" cy="144" rx="5" ry="7" fill="#fffaf0" />

          {/* Right post */}
          <rect x="766" y="102" width="22" height="122" rx="6" fill="#4f3422" stroke="#26170e" strokeWidth="2" />
          <ellipse cx="777" cy="102" rx="14" ry="7" fill="#7c563a" />
          {/* Right curved lantern arm */}
          <path d="M768 114 Q746 102 736 118" fill="none" stroke="#3a281d" strokeWidth="4" strokeLinecap="round" />
          <circle className="bridge-lantern-halo" cx="736" cy="144" r="46" fill="url(#bridgeLanternGlow)" opacity="0.72" />
          <path d="M727 128 Q736 120 745 128 Z" fill="#4c3825" />
          <ellipse cx="736" cy="144" rx="10" ry="13" fill="#f8e4a8" stroke="#8f6b32" strokeWidth="1.6" />
          <ellipse cx="736" cy="144" rx="5" ry="7" fill="#fffaf0" />
        </g>

        {/* Moss & tiny blossoms clinging to the bridge ends */}
        <g>
          <path d="M114 218 Q138 202 162 216 Q138 228 114 218 Z" fill="#5e7f65" opacity="0.85" />
          <path d="M758 216 Q782 202 806 218 Q782 228 758 216 Z" fill="#5e7f65" opacity="0.85" />
          <circle cx="128" cy="212" r="4" fill="#d99c9a" />
          <circle cx="144" cy="208" r="3.2" fill="#f2e8d5" />
          <circle cx="786" cy="212" r="4" fill="#b9a6d3" />
          <circle cx="772" cy="208" r="3.2" fill="#e8c77d" />
        </g>
      </svg>
    </div>
  );
}
