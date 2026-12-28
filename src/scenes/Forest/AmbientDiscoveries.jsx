import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';

const PARTICLE_SEEDS = Array.from({ length: 24 }, (_, i) => ({
  id: `p-${i}`,
  x: 6 + ((i * 19 + 7) % 88),
  y: 10 + ((i * 23 + 11) % 78),
  size: 3.2 + (i % 4) * 1.35,
  dur: 3.6 + (i % 6) * 0.85,
  dx: ((i % 3 === 0 ? 1 : -1) * (16 + (i % 4) * 11)),
  dy: (i % 2 === 0 ? -1 : 1) * (10 + (i % 5) * 6),
}));

const BUTTERFLIES = [
  { id: 'bf-1', x: 18, y: 42, color: '#e8c77d', dx: 82, dy: -34, dur: 5.8 },
  { id: 'bf-2', x: 66, y: 30, color: '#d99c9a', dx: -68, dy: 28, dur: 6.9 },
  { id: 'bf-3', x: 46, y: 54, color: '#b9a6d3', dx: 54, dy: -46, dur: 5.1 },
  { id: 'bf-4', x: 78, y: 46, color: '#f2e8d5', dx: -76, dy: -22, dur: 7.4 },
  { id: 'bf-5', x: 28, y: 66, color: '#a8d9d2', dx: 62, dy: -28, dur: 6.2 },
];

const PETALS = Array.from({ length: 14 }, (_, i) => ({
  id: `pt-${i}`,
  x: (i * 7.5 + 4) % 94,
  dur: 6.5 + (i % 5) * 1.1,
  delay: (i % 7) * 0.75,
  hue: i % 3 === 0 ? '#d99c9a' : i % 3 === 1 ? '#e8c77d' : '#f2e8d5',
  size: 6 + (i % 3) * 2.5,
}));

/**
 * Chapter-aware ambient discoveries: softly glowing fireflies, silver water orbs,
 * fluttering butterflies, and falling petals/golden leaves.
 */
export default function AmbientDiscoveries({
  theme = 'green', // 'green' | 'purple' | 'blue' | 'gold' | 'village'
  showButterflies = false,
  showPetals = false,
  pointerOffset = { x: 0, y: 0 },
}) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      PARTICLE_SEEDS.forEach((p) => {
        gsap.to(`[data-mote="${p.id}"]`, {
          x: p.dx,
          y: p.dy,
          duration: p.dur,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.fromTo(
          `[data-mote="${p.id}"]`,
          { opacity: 0.2, scale: 0.75 },
          {
            opacity: 0.96,
            scale: 1.2,
            duration: p.dur * 0.5,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          },
        );
      });

      if (showButterflies) {
        gsap.to('.ambient-wing-l', {
          scaleX: 0.25,
          transformOrigin: '100% 50%',
          duration: 0.16,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        gsap.to('.ambient-wing-r', {
          scaleX: 0.25,
          transformOrigin: '0% 50%',
          duration: 0.16,
          repeat: -1,
          yoyo: true,
          ease: 'sine.inOut',
        });
        BUTTERFLIES.forEach((b) => {
          gsap.to(`[data-bf="${b.id}"]`, {
            x: b.dx,
            y: b.dy,
            duration: b.dur,
            repeat: -1,
            yoyo: true,
            ease: 'sine.inOut',
          });
        });
      }

      if (showPetals) {
        PETALS.forEach((p, i) => {
          gsap.fromTo(
            `[data-petal="${p.id}"]`,
            { y: -40, x: 0, rotation: 0, opacity: 0 },
            {
              y: '106vh',
              x: i % 2 === 0 ? 64 : -58,
              rotation: i % 2 === 0 ? 220 : -220,
              opacity: 0.88,
              duration: p.dur,
              delay: p.delay,
              repeat: -1,
              ease: 'none',
            },
          );
        });
      }
    }, rootRef);

    return () => ctx.revert();
  }, [showButterflies, showPetals]);

  return (
    <div
      ref={rootRef}
      className={`ambient-layer ambient-layer--${theme}`}
      aria-hidden="true"
      style={{
        transform: `translate3d(${pointerOffset.x * 12}px, ${pointerOffset.y * 8}px, 0)`,
      }}
    >
      {/* Chapter-tinted fireflies / glowing spores / silver motes */}
      {PARTICLE_SEEDS.map((p, idx) => (
        <span
          key={p.id}
          data-mote={p.id}
          className={`ambient-mote ambient-mote--${idx % 3}`}
          style={{
            left: `${p.x}%`,
            top: `${p.y}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
          }}
        />
      ))}

      {/* Fluttering butterflies (Golden Woodland) */}
      {showButterflies
        ? BUTTERFLIES.map((b) => (
            <svg
              key={b.id}
              data-bf={b.id}
              className="ambient-butterfly"
              viewBox="0 0 36 28"
              style={{ left: `${b.x}%`, top: `${b.y}%` }}
            >
              <path
                className="ambient-wing-l"
                d="M18 14 C6 2, 0 12, 10 18 C4 22, 12 26, 18 16 Z"
                fill={b.color}
                opacity="0.92"
              />
              <path
                className="ambient-wing-r"
                d="M18 14 C30 2, 36 12, 26 18 C32 22, 24 26, 18 16 Z"
                fill={b.color}
                opacity="0.92"
              />
              <line x1="18" y1="8" x2="18" y2="21" stroke="#3c2f24" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          ))
        : null}

      {/* Drifting flower petals & golden leaves */}
      {showPetals
        ? PETALS.map((p) => (
            <span
              key={p.id}
              data-petal={p.id}
              className="ambient-petal"
              style={{
                left: `${p.x}%`,
                top: 0,
                width: `${p.size}px`,
                height: `${p.size * 0.65}px`,
                backgroundColor: p.hue,
              }}
            />
          ))
        : null}
    </div>
  );
}
