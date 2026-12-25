import { useState } from 'react';

/** Swipeable/clickable image slider used in Hive cards and viewers. */
export default function MediaSlider({ images = [], alt = 'Photo', onOpen, className = '', aspect = '', imgId = '' }) {
  const list = (Array.isArray(images) ? images : []).filter(Boolean);
  const [idx, setIdx] = useState(0);
  if (!list.length) return null;
  const safe = Math.min(idx, list.length - 1);
  const move = (delta) => (e) => {
    e.stopPropagation();
    setIdx((safe + delta + list.length) % list.length);
  };
  return (
    <div className={`media-slider ${className}`} onClick={() => onOpen?.(list[safe], safe)}>
      <img id={imgId || undefined} src={list[safe]} alt={`${alt} ${safe + 1}`} loading="lazy" style={aspect ? { aspectRatio: aspect } : undefined} />
      {list.length > 1 && (
        <>
          <button type="button" className="media-slide-nav prev" aria-label="Previous image" onClick={move(-1)}>
            <i className="bi bi-chevron-left"></i>
          </button>
          <button type="button" className="media-slide-nav next" aria-label="Next image" onClick={move(1)}>
            <i className="bi bi-chevron-right"></i>
          </button>
          <span className="media-slide-count">{safe + 1}/{list.length}</span>
          <div className="media-slide-dots">
            {list.map((_, i) => (
              <button
                type="button"
                key={i}
                className={i === safe ? 'active' : ''}
                aria-label={`Image ${i + 1}`}
                onClick={(e) => { e.stopPropagation(); setIdx(i); }}
              />
            ))}
          </div>
        </>
      )}
    </div>
  );
}
