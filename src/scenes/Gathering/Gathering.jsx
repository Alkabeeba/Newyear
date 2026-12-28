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
import AmbientDiscoveries from '../Forest/AmbientDiscoveries';
import wishingTreeBg from '../../assets/backgrounds/wishing-tree-clearing.jpg';
import './Gathering.css';

const SCRIPT = getDialoguesForScene('gathering');
const FINAL_FOX_LINE =
  getDialoguesForScene('gatheringFinal')[0]?.text ??
  "Well... you're not leaving before the celebration, are you?";

/**
 * Scene 5 — The Grand Gathering Under the Stars.
 * Rich midnight woodland clearing with hanging lanterns, fairy lights, ribbons,
 * glowing mushrooms, wooden feast tables laden with magical treats, blanket nook,
 * and all nine friends gathered before the enormous Wishing Tree.
 */
export default function Gathering({ onTransitionReady }) {
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });
  const [isGathered, setIsGathered] = useState(false);

  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const veilRef = useRef(null);
  const quoteRef = useRef(null);
  const gatheredRef = useRef(false);

  const { activeIndex, activeSpeakerId, activeText } = useConversation(SCRIPT, !isGathered, {
    initialDelayMs: 900,
    holdMs: 2550,
    gapMs: 240,
  });

  // Initial smooth night arrival & subtle lantern/ribbon ambiance
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.set(veilRef.current, { opacity: 0 });
      gsap.set(cameraRef.current, { scale: 1 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        veilRef.current,
        { opacity: 0.9 },
        { opacity: 0, duration: 1.35, ease: 'power2.out' },
      );
      gsap.fromTo(
        cameraRef.current,
        { scale: 1.07 },
        { scale: 1, duration: 2.2, ease: 'power2.out' },
      );
      gsap.to('.gt-lantern', {
        opacity: 1,
        scale: 1.2,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.25,
      });
      gsap.to('.gt-fairy', {
        opacity: 0.98,
        duration: 1.8,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: { each: 0.14, from: 'random' },
      });
      gsap.to('.gt-shroom-glow', {
        opacity: 0.92,
        scale: 1.15,
        transformOrigin: '50% 50%',
        duration: 2.6,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sceneRef);
    return () => ctx.revert();
  }, []);

  // Trigger the heartfelt Gathering Moment after the final dialogue line finishes
  useEffect(() => {
    if (gatheredRef.current) return;
    if (activeIndex !== SCRIPT.length - 1) return;

    const timer = window.setTimeout(() => {
      gatheredRef.current = true;
      setIsGathered(true);

      if (!prefersReducedMotion() && cameraRef.current) {
        gsap.fromTo(
          cameraRef.current,
          { scale: 1.04 },
          { scale: 0.99, duration: 2.6, ease: 'power2.inOut' },
        );
      }
      if (!prefersReducedMotion() && quoteRef.current) {
        gsap.fromTo(
          quoteRef.current,
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 1.5, delay: 0.35, ease: 'power2.out' },
        );
      }
    }, 3000);

    return () => window.clearTimeout(timer);
  }, [activeIndex]);

  const handlePointerMove = useCallback((event) => {
    if (prefersReducedMotion()) return;
    setPointerOffset({
      x: (event.clientX / window.innerWidth - 0.5) * 2,
      y: (event.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);

  const handleStartCelebration = useCallback(() => {
    onTransitionReady?.('celebration');
  }, [onTransitionReady]);

  const foxText = isGathered
    ? FINAL_FOX_LINE
    : activeSpeakerId === 'fox'
      ? activeText
      : null;

  return (
    <section
      ref={sceneRef}
      className={`gt-scene ${isGathered ? 'gt-scene--gathered' : ''}`}
      aria-label="Scene 5: The Grand Gathering Under the Stars"
      onPointerMove={handlePointerMove}
    >
      <div ref={cameraRef} className="gt-camera">
        {/* Midnight-blue starry sky, glowing moon & faint Wishing Tree backdrop */}
        <div className="gt-night-sky" aria-hidden="true">
          <span className="gt-moon" />
          {Array.from({ length: 52 }, (_, i) => (
            <span
              key={i}
              className="gt-star"
              style={{
                left: `${(i * 19 + 5) % 98}%`,
                top: `${(i * 13 + 3) % 52}%`,
                width: `${1.8 + (i % 3)}px`,
                height: `${1.8 + (i % 3)}px`,
                animationDelay: `${(i * 0.21).toFixed(2)}s`,
              }}
            />
          ))}
        </div>

        <img
          src={wishingTreeBg}
          alt=""
          className="gt-bg-tree"
          aria-hidden="true"
          draggable="false"
        />

        {/* Rich woodland clearing environment: tables, treats, cushions, mushrooms, ribbons, fairy lights */}
        <svg
          className="gt-env-svg"
          viewBox="0 0 1440 900"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <radialGradient id="gtPool" cx="50%" cy="62%" r="54%">
              <stop offset="0%" stopColor="rgba(255, 232, 166, 0.28)" />
              <stop offset="55%" stopColor="rgba(185, 166, 211, 0.14)" />
              <stop offset="100%" stopColor="rgba(12, 26, 36, 0)" />
            </radialGradient>
            <linearGradient id="gtGrass" x1="50%" y1="0%" x2="50%" y2="100%">
              <stop offset="0%" stopColor="#264038" />
              <stop offset="55%" stopColor="#172c26" />
              <stop offset="100%" stopColor="#0d1b18" />
            </linearGradient>
            <radialGradient id="gtShroom" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(248, 224, 152, 0.72)" />
              <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
            </radialGradient>
            <radialGradient id="gtLanternGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 240, 184, 0.9)" />
              <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
            </radialGradient>
          </defs>

          {/* Soft grassy gathering clearing */}
          <path d="M0 598 C340 554, 1100 554, 1440 598 L1440 900 L0 900 Z" fill="url(#gtGrass)" />
          <ellipse cx="720" cy="738" rx="580" ry="128" fill="url(#gtPool)" />

          {/* Surrounding framing forest trunks */}
          <path d="M-20 0 L132 0 C118 220, 122 440, 156 680 L-20 760 Z" fill="#0b1a1d" />
          <path d="M1460 0 L1308 0 C1322 220, 1318 440, 1284 680 L1460 760 Z" fill="#0b1a1d" />
          {/* Left branch perch for Little Owl */}
          <path d="M108 320 C190 342, 268 344, 340 318 C276 362, 192 372, 108 348 Z" fill="#2c221a" />

          {/* Overhead festive ribbons & fairy light garlands */}
          <path d="M110 264 Q440 368 720 312 T1330 270" fill="none" stroke="#d99c9a" strokeWidth="2.5" opacity="0.58" />
          <path d="M116 290 Q480 400 720 338 T1324 294" fill="none" stroke="#e8c77d" strokeWidth="2" opacity="0.72" />
          {[210, 320, 430, 540, 650, 790, 900, 1010, 1120, 1230].map((fx, i) => {
            const fy = 312 + Math.sin(i * 0.7) * 26;
            return (
              <g key={fx}>
                <circle className="gt-fairy" cx={fx} cy={fy} r="14" fill="url(#gtLanternGlow)" opacity="0.55" />
                <circle className="gt-fairy" cx={fx} cy={fy} r="3.6" fill="#fff8d6" />
              </g>
            );
          })}

          {/* Cozy little blanket nook on lower-right for Tiny Hedgehog */}
          <g transform="translate(960, 718)">
            <ellipse cx="78" cy="54" rx="92" ry="26" fill="#d99c9a" opacity="0.88" stroke="#966363" strokeWidth="2" />
            <ellipse cx="64" cy="48" rx="42" ry="19" fill="#b9a6d3" opacity="0.85" />
          </g>

          {/* Left little wooden table laden with magical treats */}
          <g transform="translate(310, 650)">
            <rect x="0" y="22" width="112" height="12" rx="5" fill="#7c563a" stroke="#3b2616" strokeWidth="2" />
            <rect x="14" y="34" width="10" height="36" rx="2" fill="#523722" />
            <rect x="88" y="34" width="10" height="36" rx="2" fill="#523722" />
            {/* Glowing honey jar, berry tart & tiny golden acorn */}
            <rect x="16" y="4" width="18" height="18" rx="5" fill="#f5d47a" stroke="#8c6422" strokeWidth="1.5" />
            <ellipse cx="58" cy="18" rx="18" ry="6.5" fill="#f2e8d5" stroke="#b48a5c" strokeWidth="1.2" />
            <ellipse cx="58" cy="15" rx="12" ry="4.5" fill="#d99c9a" />
            <circle cx="88" cy="14" r="7" fill="#fff0b8" opacity="0.92" />
          </g>

          {/* Right little wooden side table with tea pot & lanterns */}
          <g transform="translate(1018, 638)">
            <rect x="0" y="20" width="94" height="12" rx="5" fill="#7c563a" stroke="#3b2616" strokeWidth="2" />
            <rect x="12" y="32" width="9" height="32" rx="2" fill="#523722" />
            <rect x="73" y="32" width="9" height="32" rx="2" fill="#523722" />
            <ellipse cx="32" cy="12" rx="12" ry="10" fill="#b9a6d3" stroke="#62507d" strokeWidth="1.5" />
            <rect x="58" y="-2" width="18" height="22" rx="6" fill="#ffe6a0" stroke="#8f6c2e" strokeWidth="1.5" />
          </g>

          {/* Mossy stones, flowering bushes & glowing mushroom clusters */}
          <g>
            <ellipse cx="184" cy="744" rx="44" ry="18" fill="#3a4f44" />
            <ellipse cx="1248" cy="748" rx="48" ry="19" fill="#3a4f44" />

            <circle className="gt-shroom-glow" cx="242" cy="712" r="44" fill="url(#gtShroom)" opacity="0.6" />
            <path d="M240 734 Q238 716 242 708" stroke="#dfd2bc" strokeWidth="5" strokeLinecap="round" />
            <path d="M220 710 C224 688, 258 688, 262 710 Z" fill="#e8c77d" />

            <circle className="gt-shroom-glow" cx="1186" cy="716" r="46" fill="url(#gtShroom)" opacity="0.62" />
            <path d="M1186 738 Q1188 720 1184 712" stroke="#dfd2bc" strokeWidth="5" strokeLinecap="round" />
            <path d="M1164 714 C1168 692, 1204 692, 1208 714 Z" fill="#b9a6d3" />

            {/* Tiny glowing clearing flowers */}
            {[
              [142, 680, '#d99c9a'], [196, 694, '#f2e8d5'], [514, 718, '#b9a6d3'],
              [592, 742, '#e8c77d'], [846, 738, '#d99c9a'], [918, 720, '#f2e8d5'],
              [1278, 688, '#b9a6d3'], [1316, 706, '#e8c77d'],
            ].map(([fx, fy, c], i) => (
              <g key={i}>
                <circle cx={fx} cy={fy} r="10" fill={c} opacity="0.28" />
                <circle cx={fx} cy={fy} r="4.5" fill={c} />
                <circle cx={fx} cy={fy} r="1.6" fill="#fffaf0" />
              </g>
            ))}
          </g>
        </svg>

        {/* Glowing hanging lanterns between the flanking trees */}
        <div className="gt-lanterns" aria-hidden="true">
          {[14, 28, 43, 57, 72, 86].map((x, i) => (
            <span
              key={x}
              className="gt-lantern"
              style={{ left: `${x}%`, top: `${26 + (i % 2) * 3}%` }}
            />
          ))}
        </div>

        {/* All nine permanent friends gathered naturally (shift warmly inward when gathered!) */}
        <div
          className={`gt-cast ${isGathered ? 'gt-cast--gathered' : ''}`}
          style={{ transform: `translate3d(${pointerOffset.x * 4}px, ${pointerOffset.y * 3}px, 0)` }}
        >
          <InteractiveCharacter characterId="phoenix" className="gt-actor--phoenix" storyText={!isGathered && activeSpeakerId === 'phoenix' ? activeText : null} bubbleAlign="center"><Phoenix /></InteractiveCharacter>
          <InteractiveCharacter characterId="little-owl" className="gt-actor--owl" storyText={!isGathered && activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left"><LittleOwl /></InteractiveCharacter>
          <InteractiveCharacter characterId="unicorn" className="gt-actor--unicorn" storyText={!isGathered && activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="center"><Unicorn /></InteractiveCharacter>
          <InteractiveCharacter characterId="nine-tailed-fox" className="gt-actor--nine" storyText={!isGathered && activeSpeakerId === 'nine-tailed-fox' ? activeText : null} bubbleAlign="center"><NineTailedFox /></InteractiveCharacter>
          <InteractiveCharacter characterId="dragon" className="gt-actor--dragon" storyText={!isGathered && activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="right"><Dragon /></InteractiveCharacter>
          <InteractiveCharacter characterId="fox" className="gt-actor--fox" storyText={foxText} bubbleAlign="left"><Fox mood={isGathered ? 'speaking' : activeSpeakerId === 'fox' ? 'speaking' : 'idle'} /></InteractiveCharacter>
          <InteractiveCharacter characterId="rabbit" className="gt-actor--rabbit" storyText={!isGathered && activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="center"><Rabbit /></InteractiveCharacter>
          <InteractiveCharacter characterId="squirrel" className="gt-actor--squirrel" storyText={!isGathered && activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center"><Squirrel /></InteractiveCharacter>
          <InteractiveCharacter characterId="tiny-hedgehog" className="gt-actor--hog" storyText={!isGathered && activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="right"><TinyHedgehog /></InteractiveCharacter>
        </div>

        <AmbientDiscoveries theme="gold" pointerOffset={pointerOffset} />
      </div>

      {/* Poetic header */}
      <header className="gt-header">
        <span className="gt-header__eyebrow">Midnight Beneath the Stars</span>
        <h1 className="gt-header__title">The Grand Gathering</h1>
      </header>

      {/* Heartfelt poetic line shown during the Gathering Moment */}
      <p
        ref={quoteRef}
        className={`gt-quote ${isGathered ? 'gt-quote--visible' : ''}`}
        aria-live="polite"
      >
        “Somewhere between the stars and the trees, a little forest found another friend.”
      </p>

      {/* Smooth transition to Scene 6 fireworks (no fireworks run in Scene 5!) */}
      <div className="gt-cta">
        <button
          type="button"
          className={`gt-btn ${isGathered ? 'gt-btn--ready' : ''}`}
          onClick={handleStartCelebration}
        >
          <Sparkles size={16} aria-hidden="true" />
          <span>{isGathered ? 'Begin the Celebration' : 'Watch the Fireworks'}</span>
        </button>
      </div>

      <div ref={veilRef} className="gt-arrival-veil" aria-hidden="true" />
    </section>
  );
}
