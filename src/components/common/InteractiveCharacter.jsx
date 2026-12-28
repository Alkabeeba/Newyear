import { cloneElement, isValidElement, useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { getCharacterById } from '../../data/characters';
import { getCharacterClickDialogues } from '../../data/dialogues';
import CharacterBubble from './CharacterBubble';

const CLICK_BUBBLE_MS = 2900;
const REACTION_LOCK_MS = 750;

/**
 * Reusable interactive wrapper making any woodland character softly responsive
 * to hover and clicks with unique animations and floating speech bubbles—
 * without interrupting automatic chapter story dialogue or scene navigation.
 */
export default function InteractiveCharacter({
  characterId,
  storyText = null,
  bubbleAlign = 'center',
  bubbleTone = 'cream',
  companionSignal = 0,
  onInteract = null,
  className = '',
  children,
}) {
  const character = useMemo(() => getCharacterById(characterId), [characterId]);
  const clickLines = useMemo(() => getCharacterClickDialogues(characterId), [characterId]);

  const [isHovered, setIsHovered] = useState(false);
  const [reactionCount, setReactionCount] = useState(0);
  const [clickText, setClickText] = useState(null);

  const clickIndexRef = useRef(0);
  const lockRef = useRef(false);
  const lockTimerRef = useRef(null);
  const bubbleTimerRef = useRef(null);

  useEffect(() => {
    return () => {
      window.clearTimeout(lockTimerRef.current);
      window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  // Subtle companion reaction triggered by another character nearby
  useEffect(() => {
    if (companionSignal > 0) {
      setReactionCount((c) => c + 1);
    }
  }, [companionSignal]);

  const handleClick = useCallback(
    (event) => {
      // Never accidentally trigger parent scroll/navigation handlers
      event.stopPropagation();
      if (lockRef.current) return;

      lockRef.current = true;
      setReactionCount((c) => c + 1);

      if (clickLines.length > 0) {
        const line = clickLines[clickIndexRef.current % clickLines.length];
        clickIndexRef.current = (clickIndexRef.current + 1) % clickLines.length;
        setClickText(line);

        window.clearTimeout(bubbleTimerRef.current);
        bubbleTimerRef.current = window.setTimeout(() => {
          setClickText(null);
        }, CLICK_BUBBLE_MS);
      }

      onInteract?.(characterId);

      window.clearTimeout(lockTimerRef.current);
      lockTimerRef.current = window.setTimeout(() => {
        lockRef.current = false;
      }, REACTION_LOCK_MS);
    },
    [clickLines, characterId, onInteract],
  );

  // Optional click response displays briefly above the character; otherwise automatic story line shows
  const visibleText = clickText ?? storyText;

  const enhancedChild = isValidElement(children)
    ? cloneElement(children, {
        isHovered,
        reactionCount,
      })
    : children;

  return (
    <div className={`actor ${className}`}>
      <CharacterBubble
        text={visibleText}
        tailAlign={bubbleAlign}
        tone={bubbleTone}
      />
      <button
        type="button"
        className={`actor-hit ${isHovered ? 'actor-hit--hovered' : ''}`}
        onClick={handleClick}
        onPointerEnter={() => setIsHovered(true)}
        onPointerLeave={() => setIsHovered(false)}
        onFocus={() => setIsHovered(true)}
        onBlur={() => setIsHovered(false)}
        aria-label={`Interact with ${character?.name ?? 'woodland character'}`}
      >
        {enhancedChild}
      </button>
    </div>
  );
}
