import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronDown, ChevronUp, Sparkles } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';
import VillageEntrancePage from './pages/VillageEntrancePage';
import VillageHeartPage from './pages/VillageHeartPage';
import VillageGatheringPage from './pages/VillageGatheringPage';
import './Village.css';

const VILLAGE_PAGES = [
  { id: 'village-entrance', numeral: 'I', label: 'Village Entrance', Component: VillageEntrancePage },
  { id: 'village-heart', numeral: 'II', label: 'Heart of the Village', Component: VillageHeartPage },
  { id: 'village-gathering', numeral: 'III', label: 'Village Gathering Place', Component: VillageGatheringPage },
];

/**
 * Scene 3 — The Woodland Village.
 * Strictly manages its own three internal village pages:
 *   1. Village Entrance
 *   2. Heart of the Village
 *   3. Village Gathering Place (with distant Wishing Tree reveal & explicit Scene 4 transition)
 */
export default function Village({ onTransitionReady }) {
  const [pageIndex, setPageIndex] = useState(0);
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const layerRefs = useRef([]);
  const titleRef = useRef(null);
  const arrivalVeilRef = useRef(null);
  const travelLockRef = useRef(false);
  const travelTimerRef = useRef(null);
  const touchStartYRef = useRef(null);

  // Smooth warm arrival veil coming from Scene 2
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.set(arrivalVeilRef.current, { opacity: 0 });
      return;
    }

    const tween = gsap.fromTo(
      arrivalVeilRef.current,
      { opacity: 0.85 },
      { opacity: 0, duration: 1.2, ease: 'power2.out' },
    );
    return () => {
      tween.kill();
      window.clearTimeout(travelTimerRef.current);
    };
  }, []);

  // Cinematic crossfade & subtle forward push between the three village pages
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const d = reduced ? 0 : 0.95;

    VILLAGE_PAGES.forEach((_, idx) => {
      const el = layerRefs.current[idx];
      if (!el) return;
      gsap.killTweensOf(el);
      if (idx === pageIndex) {
        gsap.fromTo(
          el,
          { opacity: 0, scale: reduced ? 1 : 1.045 },
          { opacity: 1, scale: 1, duration: d, ease: 'power2.out' },
        );
      } else {
        gsap.to(el, {
          opacity: 0,
          scale: reduced ? 1 : 0.975,
          duration: reduced ? 0 : 0.65,
          ease: 'power2.inOut',
        });
      }
    });

    if (titleRef.current) {
      gsap.killTweensOf(titleRef.current);
      if (!reduced) {
        gsap.fromTo(
          titleRef.current,
          { opacity: 0, y: -8 },
          { opacity: 1, y: 0, duration: 0.75, delay: 0.2, ease: 'power2.out' },
        );
      }
    }
  }, [pageIndex]);

  const goToPage = useCallback(
    (nextIndex) => {
      if (travelLockRef.current) return;
      const clamped = Math.max(0, Math.min(VILLAGE_PAGES.length - 1, nextIndex));
      if (clamped === pageIndex) return;

      travelLockRef.current = true;
      setPageIndex(clamped);
      window.clearTimeout(travelTimerRef.current);
      travelTimerRef.current = window.setTimeout(() => {
        travelLockRef.current = false;
      }, 850);
    },
    [pageIndex],
  );

  const stepForward = useCallback(() => goToPage(pageIndex + 1), [goToPage, pageIndex]);
  const stepBack = useCallback(() => goToPage(pageIndex - 1), [goToPage, pageIndex]);

  // Only Page 3 may trigger transition into Scene 4 (The Wishing Tree)
  const enterWishingTree = useCallback(() => {
    if (pageIndex !== VILLAGE_PAGES.length - 1) return;
    onTransitionReady?.('wishing-tree');
  }, [pageIndex, onTransitionReady]);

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

  const handlePointerMove = useCallback((event) => {
    if (prefersReducedMotion()) return;
    setPointerOffset({
      x: (event.clientX / window.innerWidth - 0.5) * 2,
      y: (event.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);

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

  const activePage = VILLAGE_PAGES[pageIndex];

  return (
    <section
      className={`village-scene village-scene--time-${pageIndex}`}
      aria-label={`Scene 3 — Woodland Village: ${activePage.label}`}
      onPointerMove={handlePointerMove}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {VILLAGE_PAGES.map(({ id, Component }, idx) => (
        <div
          key={id}
          ref={(el) => {
            layerRefs.current[idx] = el;
          }}
          className="village-layer"
          style={{
            opacity: idx === 0 ? 1 : 0,
            zIndex: idx === pageIndex ? 2 : 1,
            pointerEvents: idx === pageIndex ? 'auto' : 'none',
          }}
          aria-hidden={idx !== pageIndex}
        >
          <Component isActive={idx === pageIndex} pointerOffset={pointerOffset} />
        </div>
      ))}

      <header ref={titleRef} className="village-header" aria-live="polite">
        <span className="village-header__eyebrow">
          Woodland Village • {pageIndex + 1} / {VILLAGE_PAGES.length}
        </span>
        <h2 className="village-header__title">{activePage.label}</h2>
      </header>

      <nav className="village-progress" aria-label="Village pages">
        {VILLAGE_PAGES.map((page, idx) => (
          <button
            key={page.id}
            type="button"
            className={`village-progress__dot ${
              idx === pageIndex ? 'village-progress__dot--active' : ''
            } ${idx < pageIndex ? 'village-progress__dot--passed' : ''}`}
            onClick={() => goToPage(idx)}
            aria-label={page.label}
            aria-current={idx === pageIndex ? 'step' : undefined}
          />
        ))}
      </nav>

      <div className="village-cues">
        {pageIndex > 0 ? (
          <button
            type="button"
            className="village-cue"
            onClick={stepBack}
            aria-label="Return to previous village page"
          >
            <ChevronUp size={18} aria-hidden="true" />
          </button>
        ) : null}

        {pageIndex < VILLAGE_PAGES.length - 1 ? (
          <button
            type="button"
            className="village-cue village-cue--forward"
            onClick={stepForward}
            aria-label={`Continue to ${VILLAGE_PAGES[pageIndex + 1].label}`}
          >
            <ChevronDown size={20} aria-hidden="true" />
          </button>
        ) : (
          <button
            type="button"
            className="village-cue village-cue--enter-tree"
            onClick={enterWishingTree}
            aria-label="Continue to Scene 4: The Enchanted Wishing Tree"
          >
            <Sparkles size={14} aria-hidden="true" />
            <span>Continue to the Wishing Tree</span>
          </button>
        )}
      </div>

      <div className="village-lighting-overlay" aria-hidden="true" />
      <div className="village-stars-overlay" aria-hidden="true">
        {[
          [12, 10], [24, 16], [38, 8], [52, 14], [66, 9],
          [78, 18], [88, 11], [19, 24], [46, 22], [72, 24],
        ].map(([sx, sy], i) => (
          <span
            key={i}
            className="village-star"
            style={{ left: `${sx}%`, top: `${sy}%`, animationDelay: `${i * 0.35}s` }}
          />
        ))}
      </div>
      <div ref={arrivalVeilRef} className="village-arrival-veil" aria-hidden="true" />
    </section>
  );
}
