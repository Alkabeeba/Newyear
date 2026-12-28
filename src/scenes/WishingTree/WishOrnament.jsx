import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';

/**
 * Tiny hand-inked storybook illustration placed inside each handmade wish card,
 * inspired by delicate illustrated wishing-tree paper tags.
 */
function CardIllustration({ motif }) {
  switch (motif) {
    case 'stars':
      return (
        <g>
          <path d="M22 8 L24.5 14.5 L31 17 L24.5 19.5 L22 26 L19.5 19.5 L13 17 L19.5 14.5 Z" fill="#e8c77d" stroke="#8f6b2e" strokeWidth="1.2" />
          <circle cx="11" cy="12" r="2" fill="#b9a6d3" />
          <circle cx="33" cy="24" r="1.8" fill="#d99c9a" />
          <path d="M10 26 Q22 21 34 27" fill="none" stroke="#8f6b2e" strokeWidth="1" strokeDasharray="2 2" opacity="0.6" />
        </g>
      );
    case 'clock':
      return (
        <g>
          <circle cx="22" cy="18" r="10.5" fill="#fffaf0" stroke="#7c5646" strokeWidth="1.4" />
          <circle cx="22" cy="18" r="8" fill="none" stroke="#c9a1a0" strokeWidth="0.9" />
          <line x1="22" y1="18" x2="22" y2="11.5" stroke="#5a3c32" strokeWidth="1.5" strokeLinecap="round" />
          <line x1="22" y1="18" x2="27" y2="18" stroke="#5a3c32" strokeWidth="1.4" strokeLinecap="round" />
          <circle cx="22" cy="18" r="1.5" fill="#5a3c32" />
        </g>
      );
    case 'mushroom':
      return (
        <g>
          <path d="M20 27 Q20 20 22 17" stroke="#b9a896" strokeWidth="4" strokeLinecap="round" />
          <path d="M11 18 C12 9, 32 9, 33 18 Z" fill="#c79cd6" stroke="#6f4f85" strokeWidth="1.2" />
          <circle cx="18" cy="14" r="1.8" fill="#fffaf0" />
          <circle cx="26" cy="15" r="1.4" fill="#fffaf0" />
          <circle cx="32" cy="24" r="2.2" fill="#e8c77d" />
        </g>
      );
    case 'moon':
      return (
        <g>
          <path d="M25 8 A10 10 0 1 0 25 27 A7.5 7.5 0 1 1 25 8 Z" fill="#f2cf7c" stroke="#967032" strokeWidth="1.2" />
          <circle cx="29" cy="13" r="1.6" fill="#fffaf0" />
          <circle cx="12" cy="11" r="1.3" fill="#b9a6d3" />
          <circle cx="31" cy="23" r="1.2" fill="#e8c77d" />
        </g>
      );
    case 'crown':
      return (
        <g>
          <path d="M10 24 L11 13 L17 18 L22 10 L27 18 L33 13 L34 24 Z" fill="#e8c77d" stroke="#856327" strokeWidth="1.3" strokeLinejoin="round" />
          <circle cx="22" cy="20" r="1.6" fill="#d99c9a" />
          <circle cx="16" cy="20.5" r="1.2" fill="#fffaf0" />
          <circle cx="28" cy="20.5" r="1.2" fill="#fffaf0" />
        </g>
      );
    case 'spark':
      return (
        <g>
          <path d="M12 27 L27 12" stroke="#6c5340" strokeWidth="2.2" strokeLinecap="round" />
          <path d="M29 7 L31 11 L35 13 L31 15 L29 19 L27 15 L23 13 L27 11 Z" fill="#e8c77d" stroke="#8f6b2e" strokeWidth="0.9" />
          <circle cx="15" cy="13" r="1.6" fill="#b9a6d3" />
        </g>
      );
    case 'honey':
      return (
        <g>
          <polygon points="22,8 29,12 29,20 22,24 15,20 15,12" fill="#f2cf7c" stroke="#966c28" strokeWidth="1.3" />
          <polygon points="22,12 26,14.5 26,18.5 22,21 18,18.5 18,14.5" fill="#fff2c4" opacity="0.72" />
          <circle cx="32" cy="24" r="2.2" fill="#d99c9a" opacity="0.8" />
        </g>
      );
    case 'door':
      return (
        <g>
          <path d="M15 27 L15 14 A7 7 0 0 1 29 14 L29 27 Z" fill="#9c6c56" stroke="#5b3c2d" strokeWidth="1.4" />
          <path d="M18 27 L18 15 A4 4 0 0 1 26 15 L26 27 Z" fill="#ffe6a0" opacity="0.75" />
          <circle cx="24" cy="20" r="1.2" fill="#5b3c2d" />
        </g>
      );
    case 'gem':
      return (
        <g>
          <polygon points="22,8 31,15 22,27 13,15" fill="#b9a6d3" stroke="#62517d" strokeWidth="1.3" />
          <polygon points="22,8 26.5,15 22,27 17.5,15" fill="#e6dcfa" opacity="0.55" />
          <circle cx="12" cy="11" r="1.5" fill="#e8c77d" />
        </g>
      );
    case 'tulip':
    default:
      return (
        <g>
          <path d="M22 27 L22 17" stroke="#4f7556" strokeWidth="2" strokeLinecap="round" />
          <path d="M22 23 Q15 21 14 16 Q19 17 22 21" fill="#78917b" />
          <path d="M16 14 C16 8, 22 8, 22 13 C22 8, 28 8, 28 14 C28 19, 16 19, 16 14 Z" fill="#d99c9a" stroke="#8a5656" strokeWidth="1.1" />
        </g>
      );
  }
}

/**
 * Handmade illustrated wish card tied gently to a branch of The Ancient Wishing Tree.
 * Visual style combines deckled paper, pastel washes, fine ink borders, mini motif
 * illustration, and delicate twine cord.
 */
export default function WishOrnament({
  wish,
  isDiscovered = false,
  isSelected = false,
  isAwakened = false,
  anchorRef = null,
  onOpen,
}) {
  const wrapRef = useRef(null);
  const swingRef = useRef(null);
  const cardRef = useRef(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.set(swingRef.current, { rotation: wish.tilt ?? 0 });
      if (prefersReducedMotion()) return;

      const swayDeg = 2.4 + (wish.number % 3) * 0.8;
      gsap.to(swingRef.current, {
        rotation: (wish.tilt ?? 0) + (wish.number % 2 === 0 ? swayDeg : -swayDeg),
        transformOrigin: '50% 0%',
        duration: 3.4 + (wish.number % 4) * 0.55,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: wish.number * 0.2,
      });

      gsap.to(cardRef.current, {
        y: -2.5,
        duration: 2.8 + (wish.number % 3) * 0.4,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        delay: wish.number * 0.14,
      });
    }, wrapRef);
    return () => ctx.revert();
  }, [wish.number, wish.tilt]);

  const setOuterRef = (node) => {
    wrapRef.current = node;
    if (typeof anchorRef === 'function') anchorRef(node);
  };

  const handleClick = (event) => {
    event.stopPropagation();
    if (!prefersReducedMotion() && cardRef.current) {
      gsap.fromTo(
        cardRef.current,
        { scale: 1 },
        { scale: 1.24, y: -12, duration: 0.26, yoyo: true, repeat: 1, ease: 'power2.out' },
      );
    }
    onOpen?.(wish.id);
  };

  return (
    <div
      ref={setOuterRef}
      className={`wish-card-anchor ${isDiscovered ? 'wish-card-anchor--discovered' : ''} ${
        isSelected ? 'wish-card-anchor--selected' : ''
      } ${isAwakened ? 'wish-card-anchor--awakened' : ''}`}
      style={{
        left: wish.position.left,
        top: wish.position.top,
      }}
    >
      <div ref={swingRef} className="wish-card-swing">
        {/* Delicate twine string tying card directly to its 3D branch */}
        <span className="wish-card__knot" aria-hidden="true" />
        <span
          className="wish-card__cord"
          style={{ height: `${wish.cordLength}px` }}
          aria-hidden="true"
        />

        <button
          ref={cardRef}
          type="button"
          className={`wish-card wish-card--${wish.cardShape} wish-card--tone-${wish.paperTone}`}
          onClick={handleClick}
          aria-label={
            isDiscovered
              ? `Reopen discovered wish ${wish.number}`
              : `Open handmade wish card ${wish.number}`
          }
        >
          <span className="wish-card__glow" aria-hidden="true" />
          <span className="wish-card__pin" aria-hidden="true" />

          <span className="wish-card__paper">
            <svg viewBox="0 0 44 36" className="wish-card__art" aria-hidden="true">
              <CardIllustration motif={wish.motif} />
            </svg>
          </span>

          {isDiscovered ? (
            <span className="wish-card__discovered-seal" aria-hidden="true">
              ✦
            </span>
          ) : null}
        </button>
      </div>
    </div>
  );
}
