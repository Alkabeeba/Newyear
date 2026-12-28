import { useEffect, useRef } from 'react';
import { ChevronRight } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Reusable fairytale storybook dialogue box with progressive line reveal.
 */
export default function StorybookDialogue({
  speakerName,
  lines = [],
  currentIndex = 0,
  onAdvance,
  actionSlot = null,
  className = '',
}) {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  const isLastLine = currentIndex >= lines.length - 1;
  const currentLine = lines[currentIndex];

  // Entrance animation
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set(containerRef.current, { opacity: 1, y: 0 });
        return;
      }
      gsap.fromTo(
        containerRef.current,
        { opacity: 0, y: 18 },
        { opacity: 1, y: 0, duration: 0.9, delay: 0.9, ease: 'power2.out' },
      );
    }, containerRef);

    return () => ctx.revert();
  }, []);

  // Subtle fade-in whenever the active line advances
  useEffect(() => {
    if (!textRef.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 8 },
      { opacity: 1, y: 0, duration: 0.48, ease: 'power2.out' },
    );
    return () => tween.kill();
  }, [currentIndex]);

  if (!currentLine) return null;

  return (
    <aside
      ref={containerRef}
      className={`storybook-dialogue ${className}`}
      aria-live="polite"
      aria-label={`${speakerName} dialogue`}
    >
      {/* Decorative golden corner flourishes */}
      <span className="storybook-dialogue__corner storybook-dialogue__corner--tl" aria-hidden="true" />
      <span className="storybook-dialogue__corner storybook-dialogue__corner--tr" aria-hidden="true" />
      <span className="storybook-dialogue__corner storybook-dialogue__corner--bl" aria-hidden="true" />
      <span className="storybook-dialogue__corner storybook-dialogue__corner--br" aria-hidden="true" />

      <div className="storybook-dialogue__header">
        <span className="storybook-dialogue__speaker">{speakerName}</span>

        <div className="storybook-dialogue__dots" aria-hidden="true">
          {lines.map((line, index) => (
            <span
              key={line.id ?? index}
              className={`storybook-dialogue__dot ${
                index === currentIndex
                  ? 'storybook-dialogue__dot--active'
                  : index < currentIndex
                    ? 'storybook-dialogue__dot--done'
                    : ''
              }`}
            />
          ))}
        </div>
      </div>

      <p ref={textRef} className="storybook-dialogue__text">
        “{currentLine.text}”
      </p>

      <div className="storybook-dialogue__footer">
        {!isLastLine ? (
          <button
            type="button"
            className="storybook-dialogue__continue"
            onClick={onAdvance}
          >
            <span>Continue</span>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        ) : (
          <div className="storybook-dialogue__action">{actionSlot}</div>
        )}
      </div>
    </aside>
  );
}
