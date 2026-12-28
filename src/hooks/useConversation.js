import { useEffect, useRef, useState } from 'react';

/**
 * Steps sequentially through a multi-character conversation script so only one
 * floating speech bubble is displayed at a time. Resets cleanly whenever the
 * scene/chapter becomes active again and pauses gently on the final line.
 */
export function useConversation(lines = [], isActive = false, options = {}) {
  const { initialDelayMs = 650, holdMs = 2700, gapMs = 260, loop = false } = options;
  const [activeIndex, setActiveIndex] = useState(-1);

  const linesRef = useRef(lines);
  const startTimerRef = useRef(null);
  const holdTimerRef = useRef(null);
  const gapTimerRef = useRef(null);

  linesRef.current = lines;

  // Clear all scheduled timers cleanly when inactive or unmounting
  const clearAllTimers = () => {
    window.clearTimeout(startTimerRef.current);
    window.clearTimeout(holdTimerRef.current);
    window.clearTimeout(gapTimerRef.current);
    startTimerRef.current = null;
    holdTimerRef.current = null;
    gapTimerRef.current = null;
  };

  useEffect(() => {
    clearAllTimers();

    if (!isActive || linesRef.current.length === 0) {
      setActiveIndex(-1);
      return undefined;
    }

    const scheduleStep = (index) => {
      setActiveIndex(index);

      const total = linesRef.current.length;
      if (index >= total - 1 && !loop) {
        return;
      }

      holdTimerRef.current = window.setTimeout(() => {
        const next = (index + 1) % total;
        setActiveIndex(-1);
        gapTimerRef.current = window.setTimeout(() => {
          scheduleStep(next);
        }, gapMs);
      }, holdMs);
    };

    setActiveIndex(-1);
    startTimerRef.current = window.setTimeout(() => {
      scheduleStep(0);
    }, initialDelayMs);

    return clearAllTimers;
  }, [isActive, lines.length, initialDelayMs, holdMs, gapMs, loop]);

  const currentLine = activeIndex >= 0 ? lines[activeIndex] ?? null : null;

  return {
    activeIndex,
    activeSpeakerId: currentLine?.speakerId ?? null,
    activeText: currentLine?.text ?? null,
  };
}

