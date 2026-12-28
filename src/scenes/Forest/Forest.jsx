import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';
import MysteriousForest from './chapters/MysteriousForest';
import GlowingMushroomWoods from './chapters/GlowingMushroomWoods';
import MoonlitBlueForest from './chapters/MoonlitBlueForest';
import GoldenWoodland from './chapters/GoldenWoodland';
import WoodlandVillageReveal from './chapters/WoodlandVillageReveal';
import './Forest.css';

const CHAPTERS = [
  { id: 'mysterious', numeral: 'I', label: 'The Mysterious Forest', Component: MysteriousForest },
  { id: 'mushrooms', numeral: 'II', label: 'Glowing Mushroom Woods', Component: GlowingMushroomWoods },
  { id: 'moonlit', numeral: 'III', label: 'Moonlit Blue Forest', Component: MoonlitBlueForest },
  { id: 'golden', numeral: 'IV', label: 'The Golden Woodland', Component: GoldenWoodland },
  { id: 'village', numeral: 'V', label: 'Woodland Village', Component: WoodlandVillageReveal },
];

/**
 * Scene 2 — The Five Enchanted Chapters.
 * Continuous cinematic journey moving deeper from the dark mysterious woods
 * through glowing mushrooms, moonlit blue stream & bridge, sunlit golden clearing,
 * and into the hidden Woodland Village with a distant glimpse of the Wishing Tree.
 */
export default function Forest({ onTransitionReady }) {
  const [chapterIndex, setChapterIndex] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const sceneRef = useRef(null);
  const arrivalVeilRef = useRef(null);
  const titleRef = useRef(null);
  const layerRefs = useRef([]);
  const travelLockRef = useRef(false);
  const travelUnlockTimerRef = useRef(null);
  const touchStartYRef = useRef(null);

  // Smooth golden arrival veil fading as the visitor emerges from Scene 1's doors
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.set(arrivalVeilRef.current, { opacity: 0 });
      return;
    }

    const tween = gsap.fromTo(
      arrivalVeilRef.current,
      { opacity: 0.9 },
      { opacity: 0, duration: 1.3, ease: 'power2.out' },
    );
    return () => {
      tween.kill();
      window.clearTimeout(travelUnlockTimerRef.current);
    };
  }, []);

  // Cinematic chapter crossfade & gentle forward camera push
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const d = reduced ? 0 : 1.05;

    CHAPTERS.forEach((_, idx) => {
      const el = layerRefs.current[idx];
      if (!el) return;
      if (idx === chapterIndex) {
        gsap.killTweensOf(el);
        gsap.fromTo(
          el,
          { opacity: 0, scale: reduced ? 1 : 1.05 },
          {
            opacity: 1,
            scale: 1,
            duration: d,
            ease: 'power2.out',
            pointerEvents: 'auto',
          },
        );
      } else {
        gsap.killTweensOf(el);
        gsap.to(el, {
          opacity: 0,
          scale: reduced ? 1 : 0.97,
          duration: reduced ? 0 : 0.72,
          ease: 'power2.inOut',
          pointerEvents: 'none',
        });
      }
    });

    // Subtle poetic chapter heading reveal
    if (titleRef.current) {
      gsap.killTweensOf(titleRef.current);
      if (reduced) {
        gsap.set(titleRef.current, { opacity: 1, y: 0 });
      } else {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: -10 },
          { opacity: 1, y: 0, duration: 0.85, delay: 0.25, ease: 'power2.out' },
        );
      }
    }
  }, [chapterIndex]);

  const goToChapter = useCallback(
    (nextIndex) => {
      if (travelLockRef.current) return;
      const clamped = Math.max(0, Math.min(CHAPTERS.length - 1, nextIndex));
      if (clamped === chapterIndex) return;

      travelLockRef.current = true;
      setChapterIndex(clamped);
      window.clearTimeout(travelUnlockTimerRef.current);
      travelUnlockTimerRef.current = window.setTimeout(() => {
        travelLockRef.current = false;
      }, 900);
    },
    [chapterIndex],
  );

  const stepForward = useCallback(() => goToChapter(chapterIndex + 1), [goToChapter, chapterIndex]);
  const stepBack = useCallback(() => goToChapter(chapterIndex - 1), [goToChapter, chapterIndex]);

  // Intuitive scroll wheel & keyboard progression
  useEffect(() => {
    const onWheel = (event) => {
      if (Math.abs(event.deltaY) < 22) return;
      if (event.deltaY > 0) stepForward();
      else stepBack();
    };

    const onKeyDown = (event) => {
      if (event.key === 'ArrowDown' || event.key === 'ArrowRight' || event.key === ' ') {
        event.preventDefault();
        stepForward();
      } else if (event.key === 'ArrowUp' || event.key === 'ArrowLeft') {
        event.preventDefault();
        stepBack();
      }
    };

    window.addEventListener('wheel', onWheel, { passive: true });
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('wheel', onWheel);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [stepForward, stepBack]);

  // Subtle pointer parallax so the forest & fireflies respond gently to movement
  const handlePointerMove = useCallback((event) => {
    if (prefersReducedMotion()) return;
    const x = (event.clientX / window.innerWidth - 0.5) * 2;
    const y = (event.clientY / window.innerHeight - 0.5) * 2;
    setPointerOffset({ x, y });
  }, []);

  // Mobile swipe navigation
  const handleTouchStart = useCallback((event) => {
    touchStartYRef.current = event.touches[0]?.clientY ?? null;
  }, []);

  const handleTouchEnd = useCallback(
    (event) => {
      if (touchStartYRef.current === null) return;
      const endY = event.changedTouches[0]?.clientY ?? touchStartYRef.current;
      const delta = touchStartYRef.current - endY;
      touchStartYRef.current = null;
      if (Math.abs(delta) < 36) return;
      if (delta > 0) stepForward();
      else stepBack();
    },
    [stepForward, stepBack],
  );

  const goToVillage = useCallback(() => {
    onTransitionReady?.('village');
  }, [onTransitionReady]);

  const activeChapter = CHAPTERS[chapterIndex];

  return (
    <section
      ref={sceneRef}
      className="forest-journey"
      aria-label={`Enchanted Forest — Chapter ${activeChapter.numeral}: ${activeChapter.label}`}
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Five stacked chapters crossfaded cinematically via GSAP */}
      {CHAPTERS.map(({ id, Component }, idx) => (
        <div
          key={id}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
          className="forest-chapter-slot"
          style={{
            opacity: idx === 0 ? 1 : 0,
            zIndex: idx === chapterIndex ? 2 : 1,
            pointerEvents: idx === chapterIndex ? 'auto' : 'none',
          }}
          aria-hidden={idx !== chapterIndex}
        >
          <Component isActive={idx === chapterIndex} pointerOffset={pointerOffset} />
        </div>
      ))}

      {/* Subtle floating chapter heading */}
      <header ref={titleRef} className="forest-chapter-header" aria-live="polite">
        <span className="forest-chapter-header__num">Chapter {activeChapter.numeral}</span>
        <h2 className="forest-chapter-header__title">{activeChapter.label}</h2>
      </header>

      {/* Subtle progress dots along right edge */}
      <nav className="forest-progress" aria-label="Forest chapters">
        {CHAPTERS.map((chapter, idx) => (
          <button
            key={chapter.id}
            type="button"
            className={`forest-progress__dot ${
              idx === chapterIndex ? 'forest-progress__dot--active' : ''
            } ${idx < chapterIndex ? 'forest-progress__dot--passed' : ''}`}
            onClick={() => goToChapter(idx)}
            aria-label={`Chapter ${chapter.numeral}: ${chapter.label}`}
            aria-current={idx === chapterIndex ? 'step' : undefined}
          />
        ))}
      </nav>

      {/* Minimal glowing pathway stepping cues */}
      <div className="forest-path-cues">
        {chapterIndex > 0 ? (
          <button
            type="button"
            className="forest-cue forest-cue--back"
            onClick={stepBack}
            aria-label="Step back to previous chapter"
          >
            <ChevronUp size={18} aria-hidden="true" />
          </button>
        ) : null}

        {chapterIndex < CHAPTERS.length - 1 ? (
          <button
            type="button"
            className="forest-cue forest-cue--forward"
            onClick={stepForward}
            aria-label="Continue deeper into the forest"
          >
            <ChevronDown size={20} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className="forest-cue forest-cue--enter-village"
            onClick={goToVillage}
            aria-label="Enter the Woodland Village"
          >
            <span>Enter Village</span>
          </button>
        )}
      </div>

      {/* Golden light arrival veil seamlessly fading out from Scene 1 */}
      <div ref={arrivalVeilRef} className="forest-arrival-veil" aria-hidden="true" />
    </section>
  );
}
