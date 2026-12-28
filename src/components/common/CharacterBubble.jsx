import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Floating storybook speech bubble placed directly above a character's head.
 * Shows smoothly when `text` is provided and gently hides when cleared so
 * conversations stay natural and uncluttered.
 */
export default function CharacterBubble({
  text = null,
  tailAlign = 'center', // 'left' | 'center' | 'right'
  tone = 'cream', // 'cream' | 'moonlit'
  className = '',
}) {
  const bubbleRef = useRef(null);

  useEffect(() => {
    const el = bubbleRef.current;
    if (!el) return;
    const reduced = prefersReducedMotion();

    gsap.killTweensOf(el);
    if (!text) {
      gsap.to(el, {
        opacity: 0,
        y: 6,
        scale: 0.94,
        duration: reduced ? 0 : 0.25,
        ease: 'power2.in',
      });
      return;
    }

    if (reduced) {
      gsap.set(el, { opacity: 1, y: 0, scale: 1 });
      return;
    }

    gsap.fromTo(
      el,
      { opacity: 0, y: 9, scale: 0.94 },
      { opacity: 1, y: 0, scale: 1, duration: 0.48, ease: 'power2.out' },
    );
    gsap.to(el, {
      y: -5,
      duration: 2.5,
      delay: 0.5,
      repeat: -1,
      yoyo: true,
      ease: 'sine.inOut',
    });
  }, [text]);

  return (
    <div
      ref={bubbleRef}
      className={`char-bubble char-bubble--tail-${tailAlign} char-bubble--${tone} ${className}`}
      role="note"
      aria-live="polite"
      aria-hidden={!text}
      style={{ opacity: 0 }}
    >
      <span className="char-bubble__sparkle" aria-hidden="true" />
      <span className="char-bubble__text">{text ?? ''}</span>
      <span className="char-bubble__tail" aria-hidden="true" />
    </div>
  );
}
