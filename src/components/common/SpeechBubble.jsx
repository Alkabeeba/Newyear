import { useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../animations/gsapConfig';

/**
 * Reusable floating storybook speech bubble positioned above a character's head.
 * Cycles through `lines` one sentence at a time and remains visible on the final line.
 */
export default function SpeechBubble({
  lines = [],
  active = false,
  initialDelayMs = 600,
  holdMs = 2800,
  tailAlign = 'center', // 'left' | 'center' | 'right'
  className = '',
}) {
  const [lineIndex, setLineIndex] = useState(0);
  const bubbleRef = useRef(null);
  const textRef = useRef(null);
  const timerRef = useRef(null);
  const firstRenderRef = useRef(true);

  // Reset to first line whenever the character becomes active again
  useEffect(() => {
    if (active) {
      setLineIndex(0);
      firstRenderRef.current = true;
    } else {
      window.clearTimeout(timerRef.current);
    }
  }, [active]);

  // Entrance / exit & continuous gentle floating motion
  useEffect(() => {
    if (!bubbleRef.current) return;
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (!active) {
        gsap.to(bubbleRef.current, {
          opacity: 0,
          y: 8,
          scale: 0.94,
          duration: reduced ? 0 : 0.35,
          ease: 'power2.in',
        });
        return;
      }

      if (reduced) {
        gsap.set(bubbleRef.current, { opacity: 1, y: 0, scale: 1 });
        return;
      }

      gsap.fromTo(
        bubbleRef.current,
        { opacity: 0, y: 10, scale: 0.94 },
        {
          opacity: 1,
          y: 0,
          scale: 1,
          duration: 0.7,
          delay: initialDelayMs / 1000,
          ease: 'power2.out',
        },
      );
      gsap.to(bubbleRef.current, {
        y: -6,
        duration: 2.7,
        delay: initialDelayMs / 1000 + 0.7,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, bubbleRef);

    return () => ctx.revert();
  }, [active, initialDelayMs]);

  // Progress one line at a time while active
  useEffect(() => {
    if (!active || lines.length <= 1 || lineIndex >= lines.length - 1) return;
    const delay = lineIndex === 0 ? initialDelayMs + holdMs : holdMs;
    const reduced = prefersReducedMotion();

    timerRef.current = window.setTimeout(() => {
      if (reduced || !textRef.current) {
        setLineIndex((curr) => (curr < lines.length - 1 ? curr + 1 : curr));
        return;
      }

      gsap.to(textRef.current, {
        opacity: 0,
        y: -4,
        duration: 0.32,
        ease: 'power2.in',
        onComplete: () => {
          setLineIndex((curr) => (curr < lines.length - 1 ? curr + 1 : curr));
        },
      });
    }, delay);

    return () => window.clearTimeout(timerRef.current);
  }, [active, lineIndex, lines.length, initialDelayMs, holdMs]);

  // Fade in each newly displayed sentence
  useEffect(() => {
    if (!active) return;
    if (firstRenderRef.current) {
      firstRenderRef.current = false;
      return;
    }
    if (!textRef.current || prefersReducedMotion()) return;
    const tween = gsap.fromTo(
      textRef.current,
      { opacity: 0, y: 5 },
      { opacity: 1, y: 0, duration: 0.44, ease: 'power2.out' },
    );
    return () => tween.kill();
  }, [active, lineIndex]);

  if (!lines.length) return null;
  const currentText = lines[Math.min(lineIndex, lines.length - 1)];

  return (
    <div
      ref={bubbleRef}
      className={`char-bubble char-bubble--tail-${tailAlign} ${className}`}
      role="note"
      aria-hidden={!active}
      style={{ opacity: 0 }}
    >
      <span className="char-bubble__sparkle" aria-hidden="true" />
      <span ref={textRef} className="char-bubble__text">
        {currentText}
      </span>
      <span className="char-bubble__tail" aria-hidden="true" />
    </div>
  );
}
