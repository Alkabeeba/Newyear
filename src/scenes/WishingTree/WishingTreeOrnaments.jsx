import { useEffect, useRef } from 'react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';

const HANGING_LANTERNS = [
  { id: 'ln-1', x: '22.8%', y: '37%', len: 28, size: 1.0 },
  { id: 'ln-2', x: '17.4%', y: '44%', len: 20, size: 0.72 },
  { id: 'ln-3', x: '52.2%', y: '40%', len: 30, size: 0.85 },
  { id: 'ln-4', x: '77.5%', y: '47%', len: 32, size: 1.05 },
  { id: 'ln-5', x: '37.8%', y: '25%', len: 22, size: 0.76 },
  { id: 'ln-6', x: '66.4%', y: '27%', len: 24, size: 0.82 },
];

const CHARMS = [
  { id: 'ch-1', x: '11%', y: '36%', sym: '★', color: '#f5dc96' },
  { id: 'ch-2', x: '29%', y: '24%', sym: '✦', color: '#e6d8fa' },
  { id: 'ch-3', x: '48%', y: '11%', sym: '★', color: '#fff3c4' },
  { id: 'ch-4', x: '63%', y: '12%', sym: '✦', color: '#f2c8c6' },
  { id: 'ch-5', x: '79%', y: '24%', sym: '★', color: '#f5dc96' },
  { id: 'ch-6', x: '88%', y: '37%', sym: '✦', color: '#e6d8fa' },
];

const FALLING_LEAVES = Array.from({ length: 12 }, (_, i) => ({
  id: `lf-${i}`,
  x: 10 + ((i * 7.8) % 80),
  color: i % 4 === 0 ? '#d99c9a' : i % 4 === 1 ? '#e8c77d' : i % 4 === 2 ? '#b9a6d3' : '#96b38e',
  dur: 7 + (i % 4) * 1.4,
  delay: (i % 6) * 0.9,
}));

/**
 * Complementary live magical decorations layered subtly on the painted tree:
 * swinging tiny amber lanterns, delicate golden stars, gentle falling leaves.
 */
export default function WishingTreeOrnaments({ awakened = false }) {
  const rootRef = useRef(null);

  useEffect(() => {
    if (prefersReducedMotion()) return;
    const ctx = gsap.context(() => {
      gsap.to('.wt-dec-lantern', {
        rotation: (i) => (i % 2 === 0 ? 4 : -4),
        transformOrigin: '50% 0%',
        duration: (i) => 3 + (i % 3) * 0.65,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });

      gsap.to('.wt-dec-lantern-halo', {
        opacity: 1,
        scale: 1.28,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });

      gsap.to('.wt-dec-charm', {
        y: -5,
        opacity: 1,
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.28,
      });

      FALLING_LEAVES.forEach((leaf, i) => {
        gsap.fromTo(
          `[data-leaf="${leaf.id}"]`,
          { y: -24, x: 0, rotation: 0, opacity: 0 },
          {
            y: '96vh',
            x: i % 2 === 0 ? 72 : -68,
            rotation: i % 2 === 0 ? 210 : -210,
            opacity: 0.85,
            duration: leaf.dur,
            delay: leaf.delay,
            repeat: -1,
            ease: 'none',
          },
        );
      });
    }, rootRef);
    return () => ctx.revert();
  }, []);

  return (
    <div
      ref={rootRef}
      className={`wt-decor-layer ${awakened ? 'wt-decor-layer--awakened' : ''}`}
      aria-hidden="true"
    >
      {/* Swinging tiny glowing glass lanterns */}
      {HANGING_LANTERNS.map((ln) => (
        <div
          key={ln.id}
          className="wt-dec-lantern"
          style={{
            left: ln.x,
            top: ln.y,
            transform: `translateX(-50%) scale(${ln.size})`,
          }}
        >
          <span className="wt-dec-lantern__cord" style={{ height: `${ln.len}px` }} />
          <span className="wt-dec-lantern__body">
            <span className="wt-dec-lantern-halo" />
            <span className="wt-dec-lantern__core" />
          </span>
        </div>
      ))}

      {/* Delicate floating star & sparkle charms */}
      {CHARMS.map((ch) => (
        <span
          key={ch.id}
          className="wt-dec-charm"
          style={{ left: ch.x, top: ch.y, color: ch.color }}
        >
          {ch.sym}
        </span>
      ))}

      {/* Drifting colourful autumn/rose/lavender leaves */}
      {FALLING_LEAVES.map((lf) => (
        <span
          key={lf.id}
          data-leaf={lf.id}
          className="wt-dec-leaf"
          style={{ left: `${lf.x}%`, backgroundColor: lf.color }}
        />
      ))}
    </div>
  );
}
