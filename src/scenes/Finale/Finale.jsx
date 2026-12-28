import { useEffect, useRef, useState } from 'react';
import { RotateCcw } from 'lucide-react';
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
import './Finale.css';

const FAREWELL_SCRIPT = getDialoguesForScene('finale');

// Extra floating golden stars & magical particles drifting around the final creator credit
const CREDIT_PARTICLES = Array.from({ length: 24 }, (_, i) => ({
  id: i,
  left: `${(i * 19 + 4) % 94 + 3}%`,
  top: `${(i * 17 + 7) % 86 + 5}%`,
  size: `${3 + (i % 4) * 1.4}px`,
  duration: `${4.2 + (i % 5) * 0.9}s`,
  delay: `${(i * 0.31).toFixed(2)}s`,
  kind: i % 3 === 0 ? 'star' : 'mote',
}));

/**
 * Scene 7 — Until We Meet Again: The Final Thank-You & Creator Credit Scene.
 * Peaceful starry midnight clearing after the fireworks, farewell dialogue
 * from the friends, heartfelt thank-you message, slow camera pullback, and
 * finally the whimsical Al Kabeeba creator credit with Fox's playful wink.
 */
export default function Finale({ onGoToScene }) {
  const [phase, setPhase] = useState('dialogue'); // 'dialogue' | 'message' | 'credit'
  const [waveSignal, setWaveSignal] = useState(0);
  const [foxWink, setFoxWink] = useState(false);

  const sceneRef = useRef(null);
  const cameraRef = useRef(null);
  const arrivalVeilRef = useRef(null);
  const cardRef = useRef(null);
  const creditRef = useRef(null);
  const duskVeilRef = useRef(null);

  const { activeIndex, activeSpeakerId, activeText } = useConversation(
    FAREWELL_SCRIPT,
    phase === 'dialogue',
    { initialDelayMs: 1100, holdMs: 2800, gapMs: 280 },
  );

  // Soft transition settling from Scene 6 fireworks into peaceful midnight
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.set(arrivalVeilRef.current, { opacity: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        arrivalVeilRef.current,
        { opacity: 0.78 },
        { opacity: 0, duration: 1.9, ease: 'power2.out' },
      );
      gsap.to('.fn-lantern', {
        opacity: 0.96,
        scale: 1.15,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.4,
      });
    }, sceneRef);
    return () => ctx.revert();
  }, []);

  // After farewell dialogue finishes: reveal thank-you message & trigger all 9 goodbyes
  useEffect(() => {
    if (phase !== 'dialogue') return;
    if (activeIndex !== FAREWELL_SCRIPT.length - 1) return;

    const timer = window.setTimeout(() => {
      setPhase('message');
      setWaveSignal((c) => c + 1);
    }, 3100);
    return () => window.clearTimeout(timer);
  }, [phase, activeIndex]);

  // Animate thank-you message + gentle goodbye waves + slow camera pullback → transition into creator credit
  useEffect(() => {
    if (phase !== 'message') return;
    const reduced = prefersReducedMotion();

    if (reduced) {
      gsap.set(cardRef.current, { opacity: 1, y: 0 });
      const creditTimer = window.setTimeout(() => {
        setPhase('credit');
      }, 4500);
      return () => window.clearTimeout(creditTimer);
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        cardRef.current,
        { opacity: 0, y: 22 },
        { opacity: 1, y: 0, duration: 1.5, ease: 'power2.out' },
      );

      // Slow gentle camera pullback revealing the entire glowing Wishing Tree
      gsap.to(cameraRef.current, {
        scale: 0.94,
        duration: 6.2,
        delay: 1.4,
        ease: 'power2.inOut',
      });

      // Soft midnight stillness while preserving the enchanted forest background
      gsap.to(duskVeilRef.current, {
        opacity: 0.22,
        duration: 4.5,
        delay: 1.8,
        ease: 'power1.inOut',
      });
    }, sceneRef);

    // One more warm wave from all nine friends mid-message
    const secondWave = window.setTimeout(() => setWaveSignal((c) => c + 1), 2400);

    // Fade out thank-you card smoothly before revealing the final creator credit
    const fadeOutTimer = window.setTimeout(() => {
      if (cardRef.current) {
        gsap.to(cardRef.current, {
          opacity: 0,
          y: -14,
          duration: 1.1,
          ease: 'power2.inOut',
          onComplete: () => setPhase('credit'),
        });
      } else {
        setPhase('credit');
      }
    }, 6200);

    return () => {
      ctx.revert();
      window.clearTimeout(secondWave);
      window.clearTimeout(fadeOutTimer);
    };
  }, [phase]);

  // Final Creator Credit staggered fade-in + waving cast + Fox's playful final wink
  useEffect(() => {
    if (phase !== 'credit') return;

    setWaveSignal((c) => c + 1);
    const winkTimer = window.setTimeout(() => setFoxWink(true), 2400);
    const waveAgainTimer = window.setTimeout(() => setWaveSignal((c) => c + 1), 4600);

    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.set(creditRef.current, { opacity: 1, y: 0 });
      gsap.set('.fn-credit-step', { opacity: 1, y: 0 });
      return () => {
        window.clearTimeout(winkTimer);
        window.clearTimeout(waveAgainTimer);
      };
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        creditRef.current,
        { opacity: 0, y: 20, scale: 0.98 },
        { opacity: 1, y: 0, scale: 1, duration: 1.25, ease: 'power2.out' },
      );

      gsap.fromTo(
        '.fn-credit-step',
        { opacity: 0, y: 14 },
        {
          opacity: 1,
          y: 0,
          duration: 1.15,
          stagger: 0.95,
          delay: 0.45,
          ease: 'power2.out',
        },
      );
    }, sceneRef);

    return () => {
      ctx.revert();
      window.clearTimeout(winkTimer);
      window.clearTimeout(waveAgainTimer);
    };
  }, [phase]);

  return (
    <section ref={sceneRef} className="fn-scene" aria-label="Scene 7: Until We Meet Again">
      <div ref={cameraRef} className="fn-camera">
        <div className="fn-stars" aria-hidden="true">
          <span className="fn-moon" />
          {Array.from({ length: 52 }, (_, i) => (
            <span
              key={i}
              className="fn-star"
              style={{
                left: `${(i * 21 + 3) % 98}%`,
                top: `${(i * 15 + 4) % 68}%`,
                width: `${1.6 + (i % 3)}px`,
                height: `${1.6 + (i % 3)}px`,
                animationDelay: `${(i * 0.25).toFixed(2)}s`,
              }}
            />
          ))}
        </div>

        <img
          src={wishingTreeBg}
          alt=""
          className="fn-bg-tree"
          aria-hidden="true"
          draggable="false"
        />

        {/* Peaceful glowing lanterns, mushrooms & flowers */}
        <svg className="fn-env-svg" viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <defs>
            <radialGradient id="fnGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255, 240, 184, 0.85)" />
              <stop offset="100%" stopColor="rgba(232, 199, 125, 0)" />
            </radialGradient>
          </defs>
          <path d="M0 648 C340 604, 1100 604, 1440 648 L1440 900 L0 900 Z" fill="#132522" opacity="0.72" />
          {/* Gentle glowing flowers & mushrooms */}
          {[
            [210, 738, '#d99c9a'], [280, 756, '#f2e8d5'], [520, 748, '#b9a6d3'],
            [920, 746, '#e8c77d'], [1140, 734, '#d99c9a'], [1220, 754, '#b9a6d3'],
          ].map(([fx, fy, c], i) => (
            <g key={i}>
              <circle cx={fx} cy={fy} r="12" fill={c} opacity="0.28" />
              <circle cx={fx} cy={fy} r="4.5" fill={c} />
            </g>
          ))}
          <circle cx="410" cy="726" r="36" fill="url(#fnGlow)" opacity="0.48" />
          <path d="M394 728 C398 708, 424 708, 428 728 Z" fill="#e8c77d" opacity="0.88" />
          <circle cx="1032" cy="730" r="36" fill="url(#fnGlow)" opacity="0.46" />
          <path d="M1016 732 C1020 712, 1046 712, 1050 732 Z" fill="#b9a6d3" opacity="0.88" />
        </svg>

        <div className="fn-lanterns" aria-hidden="true">
          {[16, 30, 70, 84].map((x, i) => (
            <span
              key={x}
              className="fn-lantern"
              style={{ left: `${x}%`, top: `${30 + (i % 2) * 5}%` }}
            />
          ))}
        </div>

        {/* All nine friends together waving goodbye */}
        <div className="fn-cast">
          <InteractiveCharacter characterId="phoenix" className="fn-actor--phoenix" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'phoenix' ? activeText : null} bubbleAlign="center"><Phoenix /></InteractiveCharacter>
          <InteractiveCharacter characterId="little-owl" className="fn-actor--owl" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left"><LittleOwl /></InteractiveCharacter>
          <InteractiveCharacter characterId="unicorn" className="fn-actor--unicorn" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="center"><Unicorn /></InteractiveCharacter>
          <InteractiveCharacter characterId="nine-tailed-fox" className="fn-actor--nine" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'nine-tailed-fox' ? activeText : null} bubbleAlign="center"><NineTailedFox /></InteractiveCharacter>
          <InteractiveCharacter characterId="dragon" className="fn-actor--dragon" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="right"><Dragon /></InteractiveCharacter>
          <InteractiveCharacter characterId="fox" className="fn-actor--fox" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="left"><Fox mood={foxWink ? 'wink' : phase === 'message' ? 'excited' : 'idle'} /></InteractiveCharacter>
          <InteractiveCharacter characterId="rabbit" className="fn-actor--rabbit" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="center"><Rabbit /></InteractiveCharacter>
          <InteractiveCharacter characterId="squirrel" className="fn-actor--squirrel" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center"><Squirrel /></InteractiveCharacter>
          <InteractiveCharacter characterId="tiny-hedgehog" className="fn-actor--hog" companionSignal={waveSignal} storyText={phase === 'dialogue' && activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="center"><TinyHedgehog /></InteractiveCharacter>
        </div>

        <AmbientDiscoveries theme="gold" />
      </div>

      {/* Serene gentle midnight veil during final pullback */}
      <div ref={duskVeilRef} className="fn-dusk-veil" aria-hidden="true" />

      {/* Warm golden thank-you message appearing ONLY after the farewell dialogue */}
      {phase === 'message' ? (
        <div ref={cardRef} className="fn-card" style={{ opacity: 0 }}>
          <h1 className="fn-card__title">Thank You for Visiting</h1>
          <p className="fn-card__subtitle">The Enchanted Wishing Grove</p>
          <div className="fn-card__divider" aria-hidden="true" />
          <p className="fn-card__message">
            “Though this little journey has come to an end, may the magic follow
            you wherever you go.”
          </p>
          <p className="fn-card__farewell">Until we meet again... ✨</p>
          <p className="fn-card__signature">
            With love, from nine little friends in an enchanted forest.
          </p>
        </div>
      ) : null}

      {/* Floating tiny stars & golden magical particles around the final creator credit */}
      {phase === 'credit' ? (
        <div className="fn-credit-particles" aria-hidden="true">
          {CREDIT_PARTICLES.map((p) => (
            <span
              key={p.id}
              className={`fn-credit-particle fn-credit-particle--${p.kind}`}
              style={{
                left: p.left,
                top: p.top,
                width: p.size,
                height: p.size,
                animationDuration: p.duration,
                animationDelay: p.delay,
              }}
            />
          ))}
        </div>
      ) : null}

      {/* Final Creator Credit — the very last content displayed in the entire experience */}
      {phase === 'credit' ? (
        <div ref={creditRef} className="fn-card fn-credit-card" style={{ opacity: 0 }}>
          <p className="fn-credit__eyebrow fn-credit-step">Created with a little magic by</p>
          <h1 className="fn-credit__name fn-credit-step">Al Kabeeba ✨</h1>
          <div className="fn-card__divider fn-credit-step" aria-hidden="true" />
          <p className="fn-credit__wish fn-credit-step">
            May your Wi-Fi stay loyal, your wallet stay healthy, your sleep schedule
            behave, and may life stop assigning you unexpected side quests. 😂
          </p>
          <p className="fn-credit__bye fn-credit-step">
            Byeeee! Stay magical, stay happy, and don&apos;t forget to collect your happiness! 🦋
          </p>
          <div className="fn-credit-step">
            <button
              type="button"
              className="fn-replay-btn fn-replay-btn--quiet"
              onClick={() => onGoToScene?.('entrance')}
            >
              <RotateCcw size={13} aria-hidden="true" />
              <span>Begin Again</span>
            </button>
          </div>
        </div>
      ) : null}

      {/* Soft fading arrival embers from Scene 6 fireworks */}
      <div ref={arrivalVeilRef} className="fn-arrival-veil" aria-hidden="true" />
    </section>
  );
}
