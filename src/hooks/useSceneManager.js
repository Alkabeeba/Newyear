import { useCallback, useMemo, useState } from 'react';
import { SCENE_ORDER } from '../utils/constants';

/**
 * Manages progression across the ordered scenes of the journey.
 * Provides transition state hooks so GSAP scene transitions can be layered in cleanly.
 */
export function useSceneManager(initialSceneId = SCENE_ORDER[0].id) {
  const initialIndex = SCENE_ORDER.findIndex((scene) => scene.id === initialSceneId);
  const [activeIndex, setActiveIndex] = useState(initialIndex >= 0 ? initialIndex : 0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const activeScene = useMemo(() => SCENE_ORDER[activeIndex], [activeIndex]);
  const totalScenes = SCENE_ORDER.length;
  const canGoBack = activeIndex > 0;
  const canGoNext = activeIndex < totalScenes - 1;

  const goToScene = useCallback((sceneId) => {
    const targetIndex = SCENE_ORDER.findIndex((scene) => scene.id === sceneId);
    if (targetIndex >= 0) {
      setActiveIndex(targetIndex);
    }
  }, []);

  const goToNextScene = useCallback(() => {
    setActiveIndex((current) => (current < totalScenes - 1 ? current + 1 : current));
  }, [totalScenes]);

  const goToPreviousScene = useCallback(() => {
    setActiveIndex((current) => (current > 0 ? current - 1 : current));
  }, []);

  return {
    scenes: SCENE_ORDER,
    activeScene,
    activeSceneId: activeScene.id,
    activeIndex,
    totalScenes,
    canGoBack,
    canGoNext,
    isTransitioning,
    setIsTransitioning,
    goToScene,
    goToNextScene,
    goToPreviousScene,
  };
}
