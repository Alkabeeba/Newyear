import { useEffect, useRef } from 'react';
import { X } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';

/**
 * Elegant parchment-style magical wish reveal overlay.
 * Opens smoothly with a GSAP unfold/fade, preserves exact wording and emojis,
 * and allows closing via button, backdrop click, or Escape key.
 */
export default function WishRevealModal({ wish, onClose }) {
  const backdropRef = useRef(null);
  const cardRef = useRef(null);
  const closingRef = useRef(false);

  const handleClose = () => {
    if (closingRef.current) return;
    closingRef.current = true;
    const reduced = prefersReducedMotion();
    if (reduced || !cardRef.current) {
      onClose?.();
      return;
    }

    gsap.to(cardRef.current, {
      opacity: 0,
      scale: 0.9,
      y: 12,
      duration: 0.28,
      ease: 'power2.in',
    });
    gsap.to(backdropRef.current, {
      opacity: 0,
      duration: 0.3,
      ease: 'power2.in',
      onComplete: () => onClose?.(),
    });
  };

  useEffect(() => {
    closingRef.current = false;
    if (!wish) return;
    const reduced = prefersReducedMotion();

    if (!reduced) {
      gsap.fromTo(
        backdropRef.current,
        { opacity: 0 },
        { opacity: 1, duration: 0.38, ease: 'power2.out' },
      );
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, scale: 0.86, y: 18 },
        { opacity: 1, scale: 1, y: 0, duration: 0.52, ease: 'back.out(1.25)' },
      );
    }

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        handleClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [wish]);

  if (!wish) return null;

  return (
    <div
      ref={backdropRef}
      className="wish-modal-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby={`wish-modal-title-${wish.id}`}
      onClick={handleClose}
    >
      <div
        ref={cardRef}
        className="wish-parchment"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Delicate corner flourishes */}
        <span className="wish-parchment__corner wish-parchment__corner--tl" aria-hidden="true" />
        <span className="wish-parchment__corner wish-parchment__corner--tr" aria-hidden="true" />
        <span className="wish-parchment__corner wish-parchment__corner--bl" aria-hidden="true" />
        <span className="wish-parchment__corner wish-parchment__corner--br" aria-hidden="true" />

        <button
          type="button"
          className="wish-parchment__close"
          onClick={handleClose}
          aria-label="Close wish"
        >
          <X size={18} aria-hidden="true" />
        </button>

        <div className="wish-parchment__emblem" aria-hidden="true">
          {wish.symbol}
        </div>

        <span id={`wish-modal-title-${wish.id}`} className="wish-parchment__eyebrow">
          Wish {wish.number} of 10
        </span>

        <div className="wish-parchment__divider" aria-hidden="true" />

        {/* Exact unmodified wish text & emojis */}
        <p className="wish-parchment__message">{wish.message}</p>

        <div className="wish-parchment__divider" aria-hidden="true" />
      </div>
    </div>
  );
}
