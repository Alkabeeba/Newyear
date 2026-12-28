import { useState } from 'react';
import { BookOpen, Sparkles, X } from 'lucide-react';

/**
 * Subtle storybook discovery counter and compact revisit scroll popover
 * so visitors can reopen any discovered wish without hunting for it again.
 */
export default function WishTracker({
  wishes,
  discoveredIds,
  onSelectWish,
}) {
  const [open, setOpen] = useState(false);
  const discoveredList = wishes.filter((w) => discoveredIds.includes(w.id));
  const count = discoveredList.length;

  return (
    <div className="wish-tracker">
      <button
        type="button"
        className="wish-tracker__pill"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        aria-label={`Discovered ${count} of ${wishes.length} wishes. Click to revisit.`}
      >
        <Sparkles size={14} aria-hidden="true" />
        <span>
          Discovered {count} of {wishes.length} wishes
        </span>
        {count > 0 ? <BookOpen size={14} aria-hidden="true" /> : null}
      </button>

      {open ? (
        <div className="wish-tracker__drawer" role="region" aria-label="Discovered wishes">
          <div className="wish-tracker__drawer-header">
            <span className="wish-tracker__drawer-title">Collected Wishes</span>
            <button
              type="button"
              className="wish-tracker__close"
              onClick={() => setOpen(false)}
              aria-label="Close wish list"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          {count === 0 ? (
            <p className="wish-tracker__empty">
              Tap the glowing ornaments among the branches to uncover each wish.
            </p>
          ) : (
            <ul className="wish-tracker__list">
              {discoveredList.map((wish) => (
                <li key={wish.id}>
                  <button
                    type="button"
                    className="wish-tracker__item"
                    onClick={() => {
                      setOpen(false);
                      onSelectWish(wish.id);
                    }}
                  >
                    <span className="wish-tracker__item-num">
                      {wish.symbol} Wish {wish.number}
                    </span>
                    <span className="wish-tracker__item-preview">
                      {wish.message}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      ) : null}
    </div>
  );
}
