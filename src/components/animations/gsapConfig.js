import gsap from 'gsap';

export const ANIMATION_EASE = {
  gentle: 'power2.out',
  storybook: 'sine.inOut',
};

export function prefersReducedMotion() {
  if (typeof window === 'undefined' || !window.matchMedia) {
    return false;
  }
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Shared GSAP helper for simple fade-in entrances that honor reduced motion.
 */
export function fadeInElement(target, options = {}) {
  if (!target) return null;

  const duration = prefersReducedMotion() ? 0 : (options.duration ?? 0.45);
  return gsap.fromTo(
    target,
    { opacity: 0 },
    {
      opacity: 1,
      duration,
      ease: options.ease ?? ANIMATION_EASE.gentle,
      clearProps: 'opacity',
    },
  );
}

export { gsap };
