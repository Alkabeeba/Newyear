import { useCallback, useEffect, useRef, useState } from 'react';
import { gsap, prefersReducedMotion } from '../../components/animations/gsapConfig';
import { getDialoguesForScene } from '../../data/dialogues';
import { PROJECT_TITLE } from '../../utils/constants';
import Fox from '../../components/characters/Fox';
import EntranceBackground from './EntranceBackground';
import MagicalDoors from './MagicalDoors';
import Fireflies from './Fireflies';
import './Entrance.css';

const ENTRANCE_LINES = getDialoguesForScene('entrance');
const LINE_HOLD_MS = 2600;
const INITIAL_DELAY_MS = 1050;

/**
 * Scene 1: The Whimsical Entrance.
 * Displays the Fox's four dialogue lines sequentially in a small floating speech bubble
 * directly above its head, remaining on "Open the door!" until the visitor clicks
 * directly on either wooden door panel.
 */
export default function Entrance({ onTransitionReady }) {
  const [lineIndex, setLineIndex] = useState(0);
  const [doorState, setDoorState] = useState('closed'); // 'closed' | 'opening' | 'opened'

  const isOpeningRef = useRef(false);
  const openTimelineRef = useRef(null);
  const dialogueTimerRef = useRef(null);
  const isFirstLineRenderRef = useRef(true);

  const sceneRef = useRef(null);
  const worldRef = useRef(null);
  const headerRef = useRef(null);
  const speechBubbleRef = useRef(null);
  const speechTextRef = useRef(null);
  const doorLeftRef = useRef(null);
  const doorRightRef = useRef(null);
  const seamGlowRef = useRef(null);
  const archGlowRef = useRef(null);
  const portalRef = useRef(null);
  const lightSpillRef = useRef(null);
  const transitionVeilRef = useRef(null);

  // Subtle ambient animations while the doors remain closed
  useEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      if (reduced) {
        gsap.set([headerRef.current, speechBubbleRef.current], { opacity: 1, y: 0 });
        return;
      }

      gsap.fromTo(
        headerRef.current,
        { opacity: 0, y: -14 },
        { opacity: 1, y: 0, duration: 1.2, delay: 0.2, ease: 'power2.out' },
      );

      // Gentle entrance and continuous float for the Fox's speech bubble
      gsap.fromTo(
        speechBubbleRef.current,
        { opacity: 0, y: 10, scale: 0.94 },
        { opacity: 1, y: 0, scale: 1, duration: 0.9, delay: 1.05, ease: 'power2.out' },
      );
      gsap.to(speechBubbleRef.current, {
        y: -7,
        duration: 2.8,
        delay: 1.95,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(seamGlowRef.current, {
        opacity: 1,
        scaleX: 1.45,
        duration: 2.2,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });

      gsap.to(archGlowRef.current, {
        opacity: 0.96,
        scale: 1.06,
        duration: 3.1,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
      });
    }, sceneRef);

    return () => {
      ctx.revert();
      openTimelineRef.current?.kill();
      window.clearTimeout(dialogueTimerRef.current);
    };
  }, []);

  // Sequentially progress through the four dialogue lines and stay on the final line
  useEffect(() => {
    if (doorState !== 'closed') return;
    if (lineIndex >= ENTRANCE_LINES.length - 1) return;

    const delay = lineIndex === 0 ? INITIAL_DELAY_MS + LINE_HOLD_MS : LINE_HOLD_MS;
    const reduced = prefersReducedMotion();

    dialogueTimerRef.current = window.setTimeout(() => {
      if (reduced || !speechTextRef.current) {
        setLineIndex((current) =>
          current < ENTRANCE_LINES.length - 1 ? current + 1 : current,
        );
        return;
      }

      gsap.to(speechTextRef.current, {
        opacity: 0,
        y: -5,
        duration: 0.35,
        ease: 'power2.in',
        onComplete: () => {
          setLineIndex((current) =>
            current < ENTRANCE_LINES.length - 1 ? current + 1 : current,
          );
        },
      });
    }, delay);

    return () => window.clearTimeout(dialogueTimerRef.current);
  }, [lineIndex, doorState]);

  // Smoothly fade in each newly displayed line inside the floating speech bubble
  useEffect(() => {
    if (isFirstLineRenderRef.current) {
      isFirstLineRenderRef.current = false;
      return;
    }
    if (!speechTextRef.current || prefersReducedMotion()) return;

    const tween = gsap.fromTo(
      speechTextRef.current,
      { opacity: 0, y: 6 },
      { opacity: 1, y: 0, duration: 0.48, ease: 'power2.out' },
    );
    return () => tween.kill();
  }, [lineIndex]);

  const handleOpenDoors = useCallback(() => {
    // Guard against repeated clicks while opening or once opened
    if (isOpeningRef.current || doorState !== 'closed') return;
    isOpeningRef.current = true;
    setDoorState('opening');

    // Stop any queued speech transitions and bubble float
    window.clearTimeout(dialogueTimerRef.current);
    gsap.killTweensOf([speechBubbleRef.current, speechTextRef.current]);

    const reduced = prefersReducedMotion();
    const durationScale = reduced ? 0 : 1;

    const tl = gsap.timeline({
      onComplete: () => {
        setDoorState('opened');
        onTransitionReady?.('forest');
      },
    });
    openTimelineRef.current = tl;

    // 1. Fade out the speech bubble & header softly so the doorway owns the stage
    tl.to(speechBubbleRef.current, {
      opacity: 0,
      y: -12,
      scale: 0.96,
      duration: 0.45 * durationScale,
      ease: 'power2.in',
    });

    tl.to(
      headerRef.current,
      {
        opacity: 0,
        y: -12,
        duration: 0.6 * durationScale,
        ease: 'power2.in',
      },
      '<0.08',
    );

    // 2. Magical golden seam flares as the doors unlatch
    tl.to(
      seamGlowRef.current,
      {
        opacity: 1,
        scaleX: 4.8,
        duration: 0.45 * durationScale,
        ease: 'power2.out',
      },
      '<0.1',
    );

    // 3. Smoothly swing both wooden doors outwards in 3D perspective
    tl.to(
      doorLeftRef.current,
      {
        rotationY: -108,
        duration: 2.15 * durationScale,
        ease: 'power3.inOut',
      },
      '<0.12',
    );
    tl.to(
      doorRightRef.current,
      {
        rotationY: 108,
        duration: 2.15 * durationScale,
        ease: 'power3.inOut',
      },
      '<',
    );

    // Dissolve the center seam light once the doors part
    tl.to(
      seamGlowRef.current,
      {
        opacity: 0,
        duration: 0.55 * durationScale,
        ease: 'power1.out',
      },
      '<0.35',
    );

    // 4. Reveal the glowing golden forest path & spill warm light outward
    tl.to(
      portalRef.current,
      {
        opacity: 1,
        scale: 1.12,
        duration: 2.2 * durationScale,
        ease: 'power2.out',
      },
      '<0.08',
    );
    tl.to(
      archGlowRef.current,
      {
        opacity: 1,
        scale: 1.4,
        duration: 1.8 * durationScale,
        ease: 'power2.out',
      },
      '<',
    );
    tl.to(
      lightSpillRef.current,
      {
        opacity: 0.9,
        scale: 1.08,
        duration: 2.15 * durationScale,
        ease: 'power2.out',
      },
      '<0.2',
    );

    // 5. Gentle cinematic push-in toward the open golden doorway
    tl.to(
      worldRef.current,
      {
        scale: 1.08,
        duration: 2.4 * durationScale,
        ease: 'power2.inOut',
      },
      '<0.1',
    );

    // 6. Soft warm luminous mist veil preparing seamlessly for Scene 2
    tl.to(
      transitionVeilRef.current,
      {
        opacity: 1,
        duration: 1.1 * durationScale,
        ease: 'power2.out',
      },
      '-=0.55',
    );
  }, [doorState, onTransitionReady]);

  const currentLine = ENTRANCE_LINES[lineIndex]?.text ?? 'Open the door!';
  const foxMood =
    doorState !== 'closed'
      ? 'excited'
      : lineIndex > 0 && lineIndex < ENTRANCE_LINES.length - 1
        ? 'speaking'
        : 'idle';

  return (
    <section
      ref={sceneRef}
      className="entrance-scene"
      aria-label="Scene 1: The Whimsical Entrance"
    >
      {/* Poetic fairytale title above the canopy clearing */}
      <header ref={headerRef} className="entrance-header">
        <h1 className="entrance-header__title">{PROJECT_TITLE}</h1>
        <div className="entrance-header__rule" aria-hidden="true">
          <span className="entrance-header__line" />
          <span className="entrance-header__star" />
          <span className="entrance-header__line" />
        </div>
      </header>

      {/* Main layered forest world */}
      <div ref={worldRef} className="entrance-world">
        <EntranceBackground doorsOpen={doorState !== 'closed'} />

        <div className="entrance-focal">
          <MagicalDoors
            doorLeftRef={doorLeftRef}
            doorRightRef={doorRightRef}
            seamGlowRef={seamGlowRef}
            archGlowRef={archGlowRef}
            portalRef={portalRef}
            lightSpillRef={lightSpillRef}
            onOpenDoors={handleOpenDoors}
            canOpen={doorState === 'closed'}
          />
        </div>

        {/* Fox character with soft cream floating speech bubble above its head */}
        <div className="entrance-fox-anchor">
          <div
            ref={speechBubbleRef}
            className="fox-speech-bubble"
            role="note"
            aria-live="polite"
          >
            <span className="fox-speech-bubble__sparkle" aria-hidden="true" />
            <span ref={speechTextRef} className="fox-speech-bubble__text">
              {currentLine}
            </span>
            <span className="fox-speech-bubble__tail" aria-hidden="true" />
          </div>

          <Fox mood={foxMood} />
        </div>

        <Fireflies isBursting={doorState !== 'closed'} />
      </div>

      {/* Subtle warm golden transition veil preparing for Scene 2 */}
      <div
        ref={transitionVeilRef}
        className="entrance-transition-veil"
        aria-hidden="true"
      />
    </section>
  );
}
