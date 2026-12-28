import { useCallback, useEffect, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';
import { getDialoguesForScene } from '../../data/dialogues';
import { useConversation } from '../../hooks/useConversation';
import InteractiveCharacter from '../../components/common/InteractiveCharacter';
import Dragon from '../../components/characters/Dragon';
import Fox from '../../components/characters/Fox';
import Rabbit from '../../components/characters/Rabbit';
import NineTailedFox from '../../components/characters/NineTailedFox';
import Unicorn from '../../components/characters/Unicorn';
import Phoenix from '../../components/characters/Phoenix';
import TinyHedgehog from '../../components/characters/TinyHedgehog';
import Squirrel from '../../components/characters/Squirrel';
import LittleOwl from '../../components/characters/LittleOwl';
import wishingTreeBg from '../../assets/backgrounds/wishing-tree-clearing.jpg';
import './Celebration.css';

const COUNTDOWN_SCRIPT = getDialoguesForScene('celebration');

// Choreographed multi-firework volleys filling the upper & middle open sky simultaneously
const FIREWORK_VOLLEYS = [
  // Opening golden willow centerpiece + flanking pink/lavender blooms
  { delay: 0, x: 0.5, y: 0.24, color: '#ffd978', alt: '#fff9e0', type: 'willow', scale: 1.25 },
  { delay: 220, x: 0.24, y: 0.28, color: '#f4a7b9', alt: '#ffe8ee', type: 'flower', scale: 1.05 },
  { delay: 380, x: 0.76, y: 0.26, color: '#cbb4f2', alt: '#f3ebff', type: 'star', scale: 1.1 },

  // Wave 2: Blue & silver + emerald + small filler sparkles
  { delay: 1700, x: 0.36, y: 0.19, color: '#7fd4ff', alt: '#ffffff', type: 'peony', scale: 1.2 },
  { delay: 1950, x: 0.65, y: 0.21, color: '#f5b0c0', alt: '#ffd978', type: 'flower', scale: 1.12 },
  { delay: 2200, x: 0.16, y: 0.34, color: '#88e0b4', alt: '#e8fff3', type: 'sparkle', scale: 0.82 },
  { delay: 2350, x: 0.84, y: 0.33, color: '#ffd978', alt: '#fff8dc', type: 'sparkle', scale: 0.84 },

  // Wave 3: Giant golden peony crown + silver-blue willow + lavender flower
  { delay: 3700, x: 0.5, y: 0.2, color: '#ffdd75', alt: '#f4a7b9', type: 'peony', scale: 1.38 },
  { delay: 3900, x: 0.26, y: 0.23, color: '#9cdaf5', alt: '#f2f7ff', type: 'willow', scale: 1.15 },
  { delay: 4100, x: 0.74, y: 0.24, color: '#d0b6f5', alt: '#fff3cc', type: 'flower', scale: 1.15 },

  // Wave 4: Starburst symphony across the whole horizon
  { delay: 5700, x: 0.2, y: 0.25, color: '#ffd978', alt: '#ffffff', type: 'star', scale: 1.1 },
  { delay: 5850, x: 0.42, y: 0.17, color: '#f4a7b9', alt: '#cbb4f2', type: 'peony', scale: 1.22 },
  { delay: 6000, x: 0.6, y: 0.18, color: '#7fd4ff', alt: '#ffd978', type: 'star', scale: 1.2 },
  { delay: 6150, x: 0.82, y: 0.26, color: '#88e0b4', alt: '#f2f7ff', type: 'willow', scale: 1.12 },

  // Grand Finale Volley before HAPPY NEW YEAR! reveal
  { delay: 7700, x: 0.5, y: 0.18, color: '#ffe082', alt: '#ffffff', type: 'peony', scale: 1.48 },
  { delay: 7850, x: 0.29, y: 0.24, color: '#f4a7b9', alt: '#ffd978', type: 'willow', scale: 1.2 },
  { delay: 8000, x: 0.71, y: 0.24, color: '#cbb4f2', alt: '#7fd4ff', type: 'flower', scale: 1.2 },
  { delay: 8200, x: 0.14, y: 0.3, color: '#7fd4ff', alt: '#f2f7ff', type: 'sparkle', scale: 0.9 },
  { delay: 8300, x: 0.86, y: 0.29, color: '#ffd978', alt: '#f4a7b9', type: 'sparkle', scale: 0.9 },
];

const AMBIENT_PALETTE = [
  { color: '#ffd978', alt: '#fff8dc' },
  { color: '#f4a7b9', alt: '#ffe5eb' },
  { color: '#cbb4f2', alt: '#f3ebff' },
  { color: '#7fd4ff', alt: '#ffffff' },
  { color: '#f2f7ff', alt: '#ffd978' },
  { color: '#88e0b4', alt: '#e8fff3' },
];
const AMBIENT_TYPES = ['peony', 'flower', 'star', 'willow', 'sparkle'];

/**
 * Scene 6 — A Thousand Lights in the Sky: The Grand New Year Fireworks Celebration.
 * Features crisp dialogue → synchronised 3-2-1 countdown → large, bright, multi-shape
 * Canvas fireworks with real curved glowing trail ribbons across the entire upper sky.
 */
export default function Celebration({ onTransitionReady }) {
  const [phase, setPhase] = useState('dialogue'); // 'dialogue' | 'countdown' | 'fireworks' | 'reveal'
  const [countdownNum, setCountdownNum] = useState(null);
  const [cheerCount, setCheerCount] = useState(0);

  const canvasRef = useRef(null);
  const flashRef = useRef(null);
  const treeRef = useRef(null);
  const countRef = useRef(null);
  const bannerRef = useRef(null);

  // Derived boolean ensures 'fireworks' → 'reveal' transition NEVER cancels the canvas animation
  const fireworksActive = phase === 'fireworks' || phase === 'reveal';

  const { activeIndex, activeSpeakerId, activeText } = useConversation(
    COUNTDOWN_SCRIPT,
    phase === 'dialogue',
    { initialDelayMs: 420, holdMs: 1750, gapMs: 160 },
  );

  // Move briskly from Little Owl's announcement into 3 → 2 → 1 countdown
  useEffect(() => {
    if (phase !== 'dialogue') return;
    if (activeIndex !== COUNTDOWN_SCRIPT.length - 1) return;

    const timer = window.setTimeout(() => {
      setPhase('countdown');
      setCountdownNum(3);
    }, 1250);
    return () => window.clearTimeout(timer);
  }, [phase, activeIndex]);

  // Synchronised 3 → 2 → 1 animated countdown
  useEffect(() => {
    if (phase !== 'countdown' || countdownNum === null) return;

    const el = countRef.current;
    if (el) {
      gsap.killTweensOf(el);
      if (prefersReducedMotion()) {
        gsap.set(el, { opacity: 1, scale: 1 });
      } else {
        gsap.fromTo(
          el,
          { opacity: 0, scale: 0.72 },
          { opacity: 1, scale: 1.06, duration: 0.34, ease: 'back.out(1.4)' },
        );
        gsap.to(el, {
          opacity: 0,
          scale: 1.24,
          duration: 0.28,
          delay: 0.56,
          ease: 'power2.in',
        });
      }
    }

    const timer = window.setTimeout(() => {
      if (countdownNum > 1) {
        setCountdownNum((n) => n - 1);
      } else {
        setCountdownNum(null);
        setPhase('fireworks');
      }
    }, 880);
    return () => {
      window.clearTimeout(timer);
      if (el) gsap.killTweensOf(el);
    };
  }, [phase, countdownNum]);

  // Trigger joyful cheering reactions across all nine characters during the fireworks
  useEffect(() => {
    if (!fireworksActive) return;
    setCheerCount((c) => c + 1);
    const cheerInterval = window.setInterval(() => {
      setCheerCount((c) => c + 1);
    }, 2600);
    return () => window.clearInterval(cheerInterval);
  }, [fireworksActive]);

  // Full-sky Canvas Fireworks Engine with multi-point curved fading trails & dynamic sizing
  useEffect(() => {
    if (!fireworksActive) return;

    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = prefersReducedMotion();
    let width = window.innerWidth;
    let height = window.innerHeight;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width > 0 ? rect.width : window.innerWidth;
      height = rect.height > 0 ? rect.height : window.innerHeight;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();
    window.addEventListener('resize', resize);

    const rockets = [];
    const particles = [];
    const flashes = [];
    const timers = [];

    const triggerEnvLight = (color) => {
      if (reduced) return;
      if (flashRef.current) {
        flashRef.current.style.background = `radial-gradient(ellipse at 50% 30%, ${color}68 0%, transparent 72%)`;
        gsap.killTweensOf(flashRef.current);
        gsap.fromTo(
          flashRef.current,
          { opacity: 0.95 },
          { opacity: 0, duration: 1.15, ease: 'power2.out' },
        );
      }
      if (treeRef.current) {
        gsap.killTweensOf(treeRef.current);
        gsap.fromTo(
          treeRef.current,
          { filter: 'brightness(1.06) contrast(1.08) saturate(1.24)' },
          { filter: 'brightness(0.55) contrast(1.14) saturate(0.86)', duration: 1.25, ease: 'power2.out' },
        );
      }
    };

    const spawnBurst = (x, y, color, alt, type, scale) => {
      triggerEnvLight(color);
      // Scale burst radii generously to viewport height so fireworks look HUGE & impressive
      const baseUnit = Math.max(width, height) * 0.0052;
      flashes.push({ x, y, r: 16, maxR: 135 * scale, alpha: 0.95, color });

      const count =
        type === 'peony'
          ? 92
          : type === 'flower'
            ? 74
            : type === 'willow'
              ? 76
              : type === 'star'
                ? 60
                : 52;

      for (let i = 0; i < count; i += 1) {
        const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.04;
        let speed = (0.72 + Math.random() * 0.55) * baseUnit * scale;
        let pColor = i % 4 === 0 ? alt : color;
        let gravity = 0.045;
        let decay = 0.0085 + Math.random() * 0.0045;
        let radius = 2.6 + Math.random() * 1.4;
        let trailLen = 10;

        if (type === 'flower') {
          // Pronounced 5-petal blossom burst
          speed = (0.58 + Math.abs(Math.cos(angle * 2.5)) * 0.85) * baseUnit * scale;
          pColor = i % 3 === 0 ? alt : color;
          trailLen = 11;
        } else if (type === 'star') {
          // Crisp 5-point star silhouette
          const starMod = Math.abs((((angle * 5) / Math.PI) % 2) - 1);
          speed = (0.48 + (1 - starMod) * 0.96) * baseUnit * scale;
          pColor = i % 2 === 0 ? color : alt;
          trailLen = 10;
        } else if (type === 'willow') {
          // Long weeping cascading golden spark ribbons
          speed = (0.52 + Math.random() * 0.85) * baseUnit * scale;
          gravity = 0.088;
          decay = 0.0062 + Math.random() * 0.0028;
          radius = 2.8;
          trailLen = 16;
        } else if (type === 'peony') {
          // Large double layered concentric explosion
          if (i % 2 === 0) {
            speed = 0.54 * baseUnit * scale;
            pColor = alt;
          } else {
            speed = (1.02 + Math.random() * 0.18) * baseUnit * scale;
          }
          trailLen = 12;
        } else if (type === 'sparkle') {
          speed = (0.42 + Math.random() * 0.72) * baseUnit * scale;
          radius = 2.3 + Math.random() * 1.2;
          trailLen = 9;
        }

        particles.push({
          x,
          y,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          trail: [{ x, y }],
          trailLen,
          alpha: 1,
          color: pColor,
          decay,
          gravity,
          radius,
          twinkle: i % 4 === 0,
        });
      }
    };

    const launch = (spec, instant = false) => {
      const tx = spec.x * width;
      const ty = spec.y * height;
      if (instant) {
        spawnBurst(tx, ty, spec.color, spec.alt, spec.type, spec.scale);
        return;
      }
      rockets.push({
        x: tx + (Math.random() - 0.5) * 44,
        y: height * 0.86,
        tx,
        ty,
        vy: -Math.max(12, height * 0.022),
        trail: [{ x: tx, y: height * 0.86 }],
        color: spec.color,
        alt: spec.alt,
        type: spec.type,
        scale: spec.scale,
      });
    };

    // Immediate opening blossom so the sky lights up the EXACT instant countdown hits zero!
    launch(FIREWORK_VOLLEYS[0], true);
    FIREWORK_VOLLEYS.slice(1).forEach((spec) => {
      timers.push(window.setTimeout(() => launch(spec, false), spec.delay));
    });

    // Reveal "HAPPY NEW YEAR! 2027 ✨" while fireworks continue blooming around it
    timers.push(window.setTimeout(() => setPhase('reveal'), 9400));

    // Continuous lively twin bursts so the sky is ALWAYS vibrant & celebratory
    const ambientInterval = window.setInterval(() => {
      const pick = AMBIENT_PALETTE[Math.floor(Math.random() * AMBIENT_PALETTE.length)];
      launch({
        x: 0.16 + Math.random() * 0.68,
        y: 0.16 + Math.random() * 0.2,
        color: pick.color,
        alt: pick.alt,
        type: AMBIENT_TYPES[Math.floor(Math.random() * AMBIENT_TYPES.length)],
        scale: 0.92 + Math.random() * 0.35,
      });
    }, 1450);

    let rafId;
    const tick = () => {
      ctx.globalCompositeOperation = 'source-over';
      ctx.clearRect(0, 0, width, height);

      // Additive bloom makes overlapping explosions genuinely radiant against the night sky
      ctx.globalCompositeOperation = 'lighter';
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';

      // Bright radial explosion core flashes
      for (let i = flashes.length - 1; i >= 0; i -= 1) {
        const f = flashes[i];
        f.r += (f.maxR - f.r) * 0.2;
        f.alpha -= 0.048;
        if (f.alpha <= 0.02) {
          flashes.splice(i, 1);
          continue;
        }
        const grad = ctx.createRadialGradient(f.x, f.y, 0, f.x, f.y, f.r);
        grad.addColorStop(0, `rgba(255, 253, 240, ${f.alpha})`);
        grad.addColorStop(0.4, `${f.color}${Math.round(f.alpha * 165).toString(16).padStart(2, '0')}`);
        grad.addColorStop(1, 'rgba(0,0,0,0)');
        ctx.globalAlpha = 1;
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
        ctx.fill();
      }

      // Climbing rockets with long luminous comet ribbons
      for (let i = rockets.length - 1; i >= 0; i -= 1) {
        const r = rockets[i];
        r.x += (r.tx - r.x) * 0.08;
        r.y += r.vy;
        r.vy *= 0.972;

        r.trail.push({ x: r.x, y: r.y });
        if (r.trail.length > 14) r.trail.shift();

        if (r.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(r.trail[0].x, r.trail[0].y);
          for (let j = 1; j < r.trail.length; j += 1) {
            ctx.lineTo(r.trail[j].x, r.trail[j].y);
          }
          ctx.globalAlpha = 0.85;
          ctx.strokeStyle = '#ffd978';
          ctx.lineWidth = 3.6;
          ctx.stroke();
        }

        ctx.globalAlpha = 1;
        ctx.fillStyle = '#fffef2';
        ctx.beginPath();
        ctx.arc(r.x, r.y, 4, 0, Math.PI * 2);
        ctx.fill();

        if (r.y <= r.ty || r.vy > -1.8) {
          spawnBurst(r.x, r.y, r.color, r.alt, r.type, r.scale);
          rockets.splice(i, 1);
        }
      }

      // Outward-moving particles with lush curved spark tails
      for (let i = particles.length - 1; i >= 0; i -= 1) {
        const p = particles[i];
        p.x += p.vx;
        p.y += p.vy;
        p.vx *= 0.976;
        p.vy = p.vy * 0.976 + p.gravity;
        p.alpha -= p.decay;

        p.trail.push({ x: p.x, y: p.y });
        if (p.trail.length > p.trailLen) p.trail.shift();

        if (p.alpha <= 0.015) {
          particles.splice(i, 1);
          continue;
        }

        const flicker = p.twinkle ? 0.62 + Math.random() * 0.38 : 1;
        const alpha = Math.max(0, p.alpha * flicker);

        // Draw curved glowing tail ribbon
        if (p.trail.length > 1) {
          ctx.beginPath();
          ctx.moveTo(p.trail[0].x, p.trail[0].y);
          for (let j = 1; j < p.trail.length; j += 1) {
            ctx.lineTo(p.trail[j].x, p.trail[j].y);
          }
          ctx.globalAlpha = alpha * 0.72;
          ctx.strokeStyle = p.color;
          ctx.lineWidth = p.radius * 0.92;
          ctx.stroke();
        }

        // Draw bright glowing spark head
        ctx.globalAlpha = alpha;
        ctx.fillStyle = '#fffdf5';
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 0.72, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = p.color;
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius * 1.15, 0, Math.PI * 2);
        ctx.fill();
      }

      rafId = window.requestAnimationFrame(tick);
    };
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.clearInterval(ambientInterval);
      timers.forEach((id) => window.clearTimeout(id));
    };
  }, [fireworksActive]);

  // Animate "HAPPY NEW YEAR! 2027 ✨" reveal
  useEffect(() => {
    if (phase !== 'reveal' || !bannerRef.current) return;
    if (prefersReducedMotion()) {
      gsap.set(bannerRef.current, { opacity: 1, scale: 1 });
      return;
    }
    gsap.fromTo(
      bannerRef.current,
      { opacity: 0, scale: 0.92, y: 18 },
      { opacity: 1, scale: 1, y: 0, duration: 1.3, ease: 'power3.out' },
    );
  }, [phase]);

  const handleToFinale = useCallback(() => {
    onTransitionReady?.('finale');
  }, [onTransitionReady]);

  return (
    <section className="cb-scene" aria-label="Scene 6: A Thousand Lights in the Sky">
      {/* Velvet starry midnight sky */}
      <div className="cb-sky" aria-hidden="true">
        <span className="cb-moon" />
        {Array.from({ length: 58 }, (_, i) => (
          <span
            key={i}
            className="cb-star"
            style={{
              left: `${(i * 17 + 5) % 98}%`,
              top: `${(i * 11 + 3) % 58}%`,
              width: `${1.8 + (i % 3)}px`,
              height: `${1.8 + (i % 3)}px`,
              animationDelay: `${(i * 0.19).toFixed(2)}s`,
            }}
          />
        ))}
      </div>

      {/* Wishing Tree silhouette illuminated dynamically by firework flashes */}
      <img
        ref={treeRef}
        src={wishingTreeBg}
        alt=""
        className="cb-bg-tree"
        aria-hidden="true"
        draggable="false"
      />
      <div ref={flashRef} className="cb-light-flash" aria-hidden="true" />

      {/* Full-sky fireworks canvas (front of sky & tree, behind foreground characters) */}
      <canvas ref={canvasRef} className="cb-canvas" aria-hidden="true" />

      {/* All nine friends reacting with joy beneath the sky */}
      <div className="cb-cast">
        <InteractiveCharacter characterId="phoenix" className="cb-actor--phoenix" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'phoenix' ? activeText : null} bubbleAlign="center"><Phoenix /></InteractiveCharacter>
        <InteractiveCharacter characterId="little-owl" className="cb-actor--owl" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left"><LittleOwl /></InteractiveCharacter>
        <InteractiveCharacter characterId="unicorn" className="cb-actor--unicorn" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="center"><Unicorn /></InteractiveCharacter>
        <InteractiveCharacter characterId="nine-tailed-fox" className="cb-actor--nine" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'nine-tailed-fox' ? activeText : null} bubbleAlign="center"><NineTailedFox /></InteractiveCharacter>
        <InteractiveCharacter characterId="dragon" className="cb-actor--dragon" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="right"><Dragon /></InteractiveCharacter>
        <InteractiveCharacter characterId="fox" className="cb-actor--fox" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="left"><Fox mood={fireworksActive ? 'excited' : 'speaking'} /></InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="cb-actor--rabbit" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="center"><Rabbit /></InteractiveCharacter>
        <InteractiveCharacter characterId="squirrel" className="cb-actor--squirrel" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center"><Squirrel /></InteractiveCharacter>
        <InteractiveCharacter characterId="tiny-hedgehog" className="cb-actor--hog" companionSignal={cheerCount} storyText={phase === 'dialogue' && activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="center"><TinyHedgehog /></InteractiveCharacter>
      </div>

      {/* Synchronised 3 → 2 → 1 glowing countdown */}
      {phase === 'countdown' && countdownNum !== null ? (
        <div className="cb-countdown-wrap" aria-live="assertive">
          <span ref={countRef} className="cb-countdown-num">
            {countdownNum}
          </span>
        </div>
      ) : null}

      {/* Radiant "HAPPY NEW YEAR! 2027 ✨" reveal */}
      {phase === 'reveal' ? (
        <div ref={bannerRef} className="cb-banner" style={{ opacity: 0 }}>
          <h1 className="cb-banner__title">HAPPY NEW YEAR!</h1>
          <p className="cb-banner__year">2027 ✨</p>
          <div className="cb-banner__rule" aria-hidden="true" />
          <p className="cb-banner__subtitle">
            “May your next chapter be filled with little wonders and extraordinary moments.”
          </p>
          <button type="button" className="cb-next-btn" onClick={handleToFinale}>
            <Sparkles size={15} aria-hidden="true" />
            <span>Continue</span>
          </button>
        </div>
      ) : null}
    </section>
  );
}
