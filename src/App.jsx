import { useCallback, useEffect, useRef, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useSceneManager } from './hooks/useSceneManager';
import { SCENE_COMPONENTS } from './scenes';
import { fadeInElement } from './components/animations/gsapConfig';
import { PROJECT_TITLE } from './utils/constants';

// Scenes that have full immersive artwork implemented
const IMMERSIVE_SCENES = new Set([
  'entrance',
  'forest',
  'village',
  'wishing-tree',
  'gathering',
  'celebration',
  'finale',
]);

export default function App() {
  const {
    activeScene,
    activeSceneId,
    activeIndex,
    totalScenes,
    canGoBack,
    canGoNext,
    goToScene,
    goToNextScene,
    goToPreviousScene,
  } = useSceneManager();

  // Tracks which upcoming scene has been unlocked by a completed transition
  const [nextSceneReady, setNextSceneReady] = useState(null);

  const stageRef = useRef(null);
  const ActiveSceneComponent = SCENE_COMPONENTS[activeSceneId];
  const isImmersive = IMMERSIVE_SCENES.has(activeSceneId);

  useEffect(() => {
    const tween = fadeInElement(stageRef.current, { duration: 0.75 });
    return () => {
      tween?.kill();
    };
  }, [activeSceneId]);

  const handleTransitionReady = useCallback(
    (targetSceneId) => {
      setNextSceneReady(targetSceneId);
      // Only transition to implemented scenes; enforce Scene 1 → 2 → 3 → 4 sequence
      if (IMMERSIVE_SCENES.has(targetSceneId)) {
        goToScene(targetSceneId);
      }
    },
    [goToScene],
  );

  return (
    <div className="app-shell">
      <header className="sr-only">
        <p>{PROJECT_TITLE}</p>
      </header>

      <main
        ref={stageRef}
        className={`scene-stage ${isImmersive ? 'scene-stage--immersive' : ''}`}
        aria-live="polite"
      >
        {ActiveSceneComponent ? (
          <ActiveSceneComponent
            onNext={goToNextScene}
            onPrevious={goToPreviousScene}
            onGoToScene={goToScene}
            onTransitionReady={handleTransitionReady}
            nextSceneReady={nextSceneReady}
          />
        ) : null}
      </main>

      {!isImmersive ? (
        <nav className="scene-controls" aria-label="Scene navigation">
          <button
            type="button"
            className="scene-controls__button"
            onClick={goToPreviousScene}
            disabled={!canGoBack}
            aria-label="Go to previous scene"
          >
            <ChevronLeft size={16} aria-hidden="true" />
            <span>Previous</span>
          </button>

          <span className="scene-controls__indicator">
            {activeIndex + 1} / {totalScenes}: {activeScene.label}
          </span>

          <button
            type="button"
            className="scene-controls__button"
            onClick={goToNextScene}
            disabled={!canGoNext}
            aria-label="Go to next scene"
          >
            <span>Next</span>
            <ChevronRight size={16} aria-hidden="true" />
          </button>
        </nav>
      ) : null}
    </div>
  );
}
