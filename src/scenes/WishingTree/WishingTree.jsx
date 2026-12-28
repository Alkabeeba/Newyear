import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { Sparkles } from 'lucide-react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';
import { WISHES, getWishById } from '../../data/wishes';
import { getWishingTreeDialogues } from '../../data/dialogues';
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
import WishingTree3D from './WishingTree3D';
import WishOrnament from './WishOrnament';
import WishingTreeOrnaments from './WishingTreeOrnaments';
import WishRevealModal from './WishRevealModal';
import WishTracker from './WishTracker';
import wishingTreeBg from '../../assets/backgrounds/wishing-tree-clearing.jpg';
import './WishingTree.css';

const ARRIVAL_SCRIPT = getWishingTreeDialogues('arrival');
const AWAKENING_SCRIPT = getWishingTreeDialogues('awakening');
const GATHERING_SCRIPT = getWishingTreeDialogues('gatheringLead');

/**
 * Scene 4 — The Ancient Enchanted Wishing Tree (True 3D Three.js World).
 * Features a sculptural intertwined twisting trunk, spreading exposed roots,
 * sweeping organic branches, volumetric multi-tone foliage, swinging 3D glass
 * lanterns, glowing mushrooms, wildflowers, distant forest silhouettes, moonlight
 * shafts, ground mist, fireflies & falling leaves.
 *
 * All ten handmade illustrated wish cards stay physically tied to exact 3D branch
 * anchors via per-frame world-to-screen projection (zero React re-renders per frame).
 */
export default function WishingTree({ onTransitionReady }) {
  const [discoveredIds, setDiscoveredIds] = useState([]);
  const [activeWishId, setActiveWishId] = useState(null);
  const [isAwakened, setIsAwakened] = useState(false);
  const [isLeaving, setIsLeaving] = useState(false);
  const [useFallback2D, setUseFallback2D] = useState(false);
  const [storyPhase, setStoryPhase] = useState('arrival'); // 'arrival' | 'awakening' | 'gathering'
  const [pointerOffset, setPointerOffset] = useState({ x: 0, y: 0 });

  const awakenedTriggeredRef = useRef(false);
  const sceneRef = useRef(null);
  const arrivalVeilRef = useRef(null);
  const pulseGlowRef = useRef(null);
  const hushRef = useRef(null);
  const wishAnchorRefs = useRef([]);

  const activeScript = useMemo(() => {
    if (storyPhase === 'awakening') return AWAKENING_SCRIPT;
    if (storyPhase === 'gathering') return GATHERING_SCRIPT;
    return ARRIVAL_SCRIPT;
  }, [storyPhase]);

  const { activeSpeakerId, activeText } = useConversation(activeScript, !activeWishId, {
    initialDelayMs: storyPhase === 'arrival' ? 1100 : 500,
    holdMs: 2800,
  });

  // Smooth veil fade revealing the live 3D Wishing Tree on arrival from Scene 3
  useEffect(() => {
    const reduced = prefersReducedMotion();
    if (reduced) {
      gsap.set(arrivalVeilRef.current, { opacity: 0 });
      return;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        arrivalVeilRef.current,
        { opacity: 0.9 },
        { opacity: 0, duration: 1.5, ease: 'power2.out' },
      );
    }, sceneRef);
    return () => ctx.revert();
  }, []);

  // Direct DOM transform projection so all 10 wish cards stay anchored on real 3D branches
  const handleProjectAnchors = useCallback((projectedList) => {
    for (let i = 0; i < projectedList.length; i += 1) {
      const node = wishAnchorRefs.current[i];
      if (!node) continue;
      const p = projectedList[i];
      node.style.left = `${p.x.toFixed(1)}px`;
      node.style.top = `${p.y.toFixed(1)}px`;
      node.style.transform = `translate3d(-50%, 0, 0) scale(${p.scale.toFixed(3)})`;
      node.style.zIndex = String(Math.round(p.scale * 100));
    }
  }, []);

  const handleFallback = useCallback(() => {
    setUseFallback2D(true);
  }, []);

  const handleOpenWish = useCallback((wishId) => {
    setActiveWishId(wishId);
    setDiscoveredIds((prev) => (prev.includes(wishId) ? prev : [...prev, wishId]));

    // Subtle warm golden light ripple radiating through the tree whenever a card opens
    if (!prefersReducedMotion() && pulseGlowRef.current) {
      gsap.killTweensOf(pulseGlowRef.current);
      gsap.fromTo(
        pulseGlowRef.current,
        { opacity: 0, scale: 0.84 },
        {
          opacity: 0.56,
          scale: 1.16,
          duration: 0.65,
          ease: 'power2.out',
          onComplete: () => gsap.to(pulseGlowRef.current, { opacity: 0, duration: 1.0 }),
        },
      );
    }
  }, []);

  const handleCloseWish = useCallback(() => {
    setActiveWishId(null);
  }, []);

  // One-time cinematic Awakening sequence after all 10 wishes are discovered & closed
  useEffect(() => {
    if (
      discoveredIds.length === WISHES.length &&
      !activeWishId &&
      !awakenedTriggeredRef.current
    ) {
      awakenedTriggeredRef.current = true;
      const reduced = prefersReducedMotion();

      if (reduced) {
        setIsAwakened(true);
        setStoryPhase('awakening');
        return;
      }

      gsap.timeline({
        onComplete: () => {
          setIsAwakened(true);
          setStoryPhase('awakening');
        },
      })
        .to(hushRef.current, { opacity: 0.34, duration: 0.75, ease: 'power2.inOut' })
        .to(hushRef.current, { opacity: 0, duration: 1.75, ease: 'power2.out' });
    }
  }, [discoveredIds.length, activeWishId]);

  const handlePointerMove = useCallback((event) => {
    if (prefersReducedMotion()) return;
    setPointerOffset({
      x: (event.clientX / window.innerWidth - 0.5) * 2,
      y: (event.clientY / window.innerHeight - 0.5) * 2,
    });
  }, []);

  const handlePrepareGathering = useCallback(() => {
    setStoryPhase('gathering');
    setIsLeaving(true);
    if (!prefersReducedMotion()) {
      window.setTimeout(() => {
        onTransitionReady?.('gathering');
      }, 1150);
    } else {
      onTransitionReady?.('gathering');
    }
  }, [onTransitionReady]);

  const activeWish = useMemo(
    () => (activeWishId ? getWishById(activeWishId) : null),
    [activeWishId],
  );

  return (
    <section
      ref={sceneRef}
      className={`wt-scene ${isAwakened ? 'wt-scene--awakened' : ''} ${
        useFallback2D ? 'wt-scene--fallback' : 'wt-scene--3d'
      }`}
      aria-label="Scene 4: The Ancient Enchanted Wishing Tree"
      onPointerMove={handlePointerMove}
    >
      {/* True 3D Three.js World (single WebGL canvas) */}
      {!useFallback2D ? (
        <WishingTree3D
          pointerOffset={pointerOffset}
          awakened={isAwakened}
          leaving={isLeaving}
          onProjectAnchors={handleProjectAnchors}
          onFallback={handleFallback}
        />
      ) : (
        <>
          <img
            src={wishingTreeBg}
            alt=""
            className="wt-bg-image"
            aria-hidden="true"
            draggable="false"
          />
          <div className="wt-night-grade" aria-hidden="true" />
          <WishingTreeOrnaments awakened={isAwakened} />
        </>
      )}

      {/* Subtle golden pulse aura when opening a wish & soft awakening bloom */}
      <div ref={pulseGlowRef} className="wt-pulse-aura" aria-hidden="true" />
      <div className="wt-awakening-bloom" aria-hidden="true" />

      {/* Ten individual clickable handmade illustrated wish cards hanging off the 3D branches */}
      <div className="wt-ornaments-layer">
        {WISHES.map((wish, idx) => (
          <WishOrnament
            key={wish.id}
            wish={wish}
            isDiscovered={discoveredIds.includes(wish.id)}
            isSelected={activeWishId === wish.id}
            isAwakened={isAwakened}
            anchorRef={(node) => {
              wishAnchorRefs.current[idx] = node;
            }}
            onOpen={handleOpenWish}
          />
        ))}
      </div>

      {/* All nine friends arranged naturally around the 3D roots & mossy clearing */}
      <div
        className="wt-cast"
        style={{
          transform: `translate3d(${pointerOffset.x * 6}px, ${pointerOffset.y * 3}px, 0)`,
        }}
      >
        <InteractiveCharacter characterId="little-owl" className="wt-actor--owl" storyText={activeSpeakerId === 'little-owl' ? activeText : null} bubbleAlign="left"><LittleOwl /></InteractiveCharacter>
        <InteractiveCharacter characterId="phoenix" className="wt-actor--phoenix" storyText={activeSpeakerId === 'phoenix' ? activeText : null} bubbleAlign="center"><Phoenix /></InteractiveCharacter>
        <InteractiveCharacter characterId="unicorn" className="wt-actor--unicorn" storyText={activeSpeakerId === 'unicorn' ? activeText : null} bubbleAlign="right"><Unicorn /></InteractiveCharacter>
        <InteractiveCharacter characterId="nine-tailed-fox" className="wt-actor--nine" storyText={activeSpeakerId === 'nine-tailed-fox' ? activeText : null} bubbleAlign="center"><NineTailedFox /></InteractiveCharacter>
        <InteractiveCharacter characterId="dragon" className="wt-actor--dragon" storyText={activeSpeakerId === 'dragon' ? activeText : null} bubbleAlign="center"><Dragon /></InteractiveCharacter>
        <InteractiveCharacter characterId="fox" className="wt-actor--fox" storyText={activeSpeakerId === 'fox' ? activeText : null} bubbleAlign="center"><Fox mood={activeSpeakerId === 'fox' ? 'speaking' : 'idle'} /></InteractiveCharacter>
        <InteractiveCharacter characterId="rabbit" className="wt-actor--rabbit" storyText={activeSpeakerId === 'rabbit' ? activeText : null} bubbleAlign="left"><Rabbit /></InteractiveCharacter>
        <InteractiveCharacter characterId="squirrel" className="wt-actor--squirrel" storyText={activeSpeakerId === 'squirrel' ? activeText : null} bubbleAlign="center"><Squirrel /></InteractiveCharacter>
        <InteractiveCharacter characterId="tiny-hedgehog" className="wt-actor--hedgehog" storyText={activeSpeakerId === 'tiny-hedgehog' ? activeText : null} bubbleAlign="center"><TinyHedgehog /></InteractiveCharacter>
      </div>

      {/* Subtle title whisper */}
      <header className="wt-header">
        <span className="wt-header__eyebrow">The Heart of the Grove</span>
        <h1 className="wt-header__title">The Enchanted Wishing Tree</h1>
      </header>

      {/* Subtle discovery tracker & revisit scroll */}
      <WishTracker
        wishes={WISHES}
        discoveredIds={discoveredIds}
        onSelectWish={handleOpenWish}
      />

      {/* Brief quiet hush overlay before Awakening glow blooms */}
      <div ref={hushRef} className="wt-hush" aria-hidden="true" />

      {/* Single elegant parchment wish reveal modal */}
      <WishRevealModal wish={activeWish} onClose={handleCloseWish} />

      {/* Continuation toward Scene 5: Grand Gathering */}
      <div className="wt-footer-cta">
        <button
          type="button"
          className={`wt-continue-btn ${isAwakened ? 'wt-continue-btn--awakened' : ''}`}
          onClick={handlePrepareGathering}
          disabled={isLeaving}
        >
          <Sparkles size={15} aria-hidden="true" />
          <span>{isAwakened ? 'Gather Beneath the Tree' : 'Continue to Gathering'}</span>
        </button>
      </div>

      {/* Seamless night arrival veil from Scene 3 */}
      <div ref={arrivalVeilRef} className="wt-arrival-veil" aria-hidden="true" />
    </section>
  );
}
