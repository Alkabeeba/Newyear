import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';

// Deterministic ambient fireflies across the clearing
const AMBIENT_PARTICLES = [
  { id: 'f1', x: 14, y: 28, size: 5, hue: 'gold', dx: 26, dy: -22, dur: 5.2, delay: 0.1 },
  { id: 'f2', x: 22, y: 62, size: 4, hue: 'lavender', dx: 18, dy: -30, dur: 6.1, delay: 0.7 },
  { id: 'f3', x: 31, y: 40, size: 6, hue: 'gold', dx: -22, dy: -18, dur: 4.8, delay: 1.2 },
  { id: 'f4', x: 40, y: 18, size: 4.5, hue: 'cream', dx: 24, dy: 20, dur: 6.4, delay: 0.3 },
  { id: 'f5', x: 58, y: 16, size: 5, hue: 'gold', dx: -18, dy: 24, dur: 5.6, delay: 1.5 },
  { id: 'f6', x: 68, y: 36, size: 4, hue: 'lavender', dx: 20, dy: -26, dur: 5.9, delay: 0.5 },
  { id: 'f7', x: 78, y: 58, size: 6, hue: 'gold', dx: -26, dy: -24, dur: 4.9, delay: 0.9 },
  { id: 'f8', x: 86, y: 26, size: 4.5, hue: 'cream', dx: -20, dy: 22, dur: 6.3, delay: 1.1 },
  { id: 'f9', x: 18, y: 78, size: 3.8, hue: 'gold', dx: 28, dy: -16, dur: 5.4, delay: 1.8 },
  { id: 'f10', x: 36, y: 72, size: 5.2, hue: 'lavender', dx: -16, dy: -28, dur: 6.0, delay: 0.4 },
  { id: 'f11', x: 62, y: 68, size: 4.2, hue: 'gold', dx: 22, dy: -20, dur: 5.1, delay: 1.4 },
  { id: 'f12', x: 82, y: 74, size: 5, hue: 'cream', dx: -24, dy: -18, dur: 5.8, delay: 0.6 },
  { id: 'f13', x: 48, y: 30, size: 3.6, hue: 'gold', dx: 14, dy: -16, dur: 4.4, delay: 0.2 },
  { id: 'f14', x: 54, y: 52, size: 4.2, hue: 'cream', dx: -14, dy: -22, dur: 4.7, delay: 1.0 },
  { id: 'f15', x: 26, y: 48, size: 3.2, hue: 'gold', dx: 16, dy: -12, dur: 5.3, delay: 2.1 },
  { id: 'f16', x: 74, y: 44, size: 3.4, hue: 'lavender', dx: -18, dy: -14, dur: 5.5, delay: 1.7 },
  { id: 'f17', x: 10, y: 46, size: 4.6, hue: 'cream', dx: 20, dy: -26, dur: 6.6, delay: 0.8 },
  { id: 'f18', x: 90, y: 50, size: 4.4, hue: 'gold', dx: -22, dy: -24, dur: 5.7, delay: 1.3 },
];

// Deterministic burst particles emerging from the open doorway
const BURST_PARTICLES = Array.from({ length: 28 }, (_, i) => {
  const angle = (i / 28) * Math.PI * 2;
  const dist = 140 + ((i * 53) % 240);
  return {
    id: `b${i}`,
    size: 4 + (i % 4) * 1.8,
    hue: i % 3 === 0 ? 'gold' : i % 3 === 1 ? 'cream' : 'lavender',
    tx: Math.cos(angle) * dist,
    ty: Math.sin(angle) * dist - 60,
    delay: (i % 7) * 0.08,
    dur: 2.2 + (i % 5) * 0.35,
  };
});

/**
 * Floating atmospheric fireflies plus a warm magical particle surge
 * emitted from the doorway when the doors open.
 */
export default function Fireflies({ isBursting = false }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      AMBIENT_PARTICLES.forEach((p) => {
        const el = `[data-firefly="${p.id}"]`;
        gsap.to(el, {
          x: p.dx,
          y: p.dy,
          duration: p.dur,
          delay: p.delay,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.fromTo(
          el,
          { opacity: 0.18, scale: 0.72 },
          {
            opacity: 0.96,
            scale: 1.18,
            duration: p.dur * 0.48,
            delay: p.delay,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (!isBursting || prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      // Intensify ambient fireflies gently
      gsap.to('.firefly', {
        filter: 'brightness(1.4)',
        duration: 1.2,
        ease: 'power2.out',
      });

      // Surge golden particles outward from the glowing doorway
      BURST_PARTICLES.forEach((p) => {
        const el = `[data-burst="${p.id}"]`;
        gsap.fromTo(
          el,
          { opacity: 0, x: 0, y: 0, scale: 0.4 },
          {
            opacity: 1,
            x: p.tx,
            y: p.ty,
            scale: 1.2,
            duration: p.dur,
            delay: p.delay,
            ease: 'power2.out',
          },
        );
        gsap.to(el, {
          opacity: 0,
          duration: 0.9,
          delay: p.delay + p.dur * 0.65,
          ease: 'power1.in',
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, [isBursting]);

  return (
    <div ref={rootRef} className="fireflies-layer" aria-hidden="true">
      {AMBIENT_PARTICLES.map((p) => (
        <span
          key={p.id}
          data-firefly={p.id}
          className={`firefly firefly--${p.hue}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
        />
      ))}

      <div className="fireflies-burst-origin">
        {BURST_PARTICLES.map((p) => (
          <span
            key={p.id}
            data-burst={p.id}
            className={`burst-particle firefly--${p.hue}`}
            style={{
              width: `${p.size}px`,
              height: `${p.size}px`,
            }}
          />
        ))}
      </div>
    </div>
  );
}
