import { useRef, useState } from 'react';
import { defaultPhotoAdjust, normalizePhotoAdjust, photoItemFromFile } from '../../utils/image.js';

/**
 * Multi-photo uploader with an inline slider + pan/zoom/rotate adjuster.
 * `items` = [{ id, name, dataUrl, adjust: { zoom, x, y, rotate } }]
 */
export default function PhotoUploader({
  items = [],
  onChange,
  max = 1,
  square = false,
  inputId = 'photo-input',
  previewId = '',
  label = 'Add photo',
  hint = '',
  accept = 'image/*',
}) {
  const [active, setActive] = useState(0);
  const [reading, setReading] = useState(false);
  const inputRef = useRef(null);
  const stageRef = useRef(null);
  const dragRef = useRef(null);

  const list = Array.isArray(items) ? items : [];
  const safeActive = Math.min(Math.max(0, active), Math.max(0, list.length - 1));
  const current = list[safeActive];

  const addFiles = async (fileList) => {
    const files = Array.from(fileList || []).slice(0, Math.max(0, max - list.length));
    if (!files.length) return;
    setReading(true);
    try {
      const added = [];
      for (const f of files) {
        if (!f) continue;
        try {
          added.push(await photoItemFromFile(f));
        } catch { /* skip unreadable image */ }
      }
      if (added.length) {
        onChange([...list, ...added].slice(0, max));
        setActive(Math.min(list.length + added.length - 1, max - 1));
      }
    } finally {
      setReading(false);
    }
  };

  const updateAt = (idx, patch) => {
    onChange(list.map((it, i) => (i === idx ? { ...it, ...patch } : it)));
  };

  const updateAdjust = (idx, patch) => {
    const next = { ...normalizePhotoAdjust(list[idx]?.adjust), ...patch };
    updateAt(idx, { adjust: normalizePhotoAdjust(next) });
  };

  const removeAt = (idx) => {
    const next = list.filter((_, i) => i !== idx);
    onChange(next);
    setActive((a) => Math.max(0, Math.min(a > idx ? a - 1 : a, next.length - 1)));
  };

  const onPointerDown = (e) => {
    if (!current) return;
    dragRef.current = {
      px: e.clientX,
      py: e.clientY,
      x: Number(current.adjust?.x) || 0,
      y: Number(current.adjust?.y) || 0,
    };
    try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
  };

  const onPointerMove = (e) => {
    if (!dragRef.current || !stageRef.current) return;
    const rect = stageRef.current.getBoundingClientRect();
    const w = rect.width || 1;
    const h = rect.height || 1;
    const dx = (e.clientX - dragRef.current.px) / w * 2;
    const dy = (e.clientY - dragRef.current.py) / h * 2;
    updateAdjust(safeActive, {
      x: dragRef.current.x + dx,
      y: dragRef.current.y + dy,
    });
  };

  const endDrag = () => { dragRef.current = null; };

  if (!list.length) {
    return (
      <div className="photo-uploader empty">
        <label htmlFor={inputId} className="photo-drop" onClick={(e) => { e.preventDefault(); inputRef.current?.click(); }}>
          <span className="photo-drop-icon"><i className="bi bi-camera-fill"></i></span>
          <span>
            <strong>{label}</strong>
            <em>{hint || (max > 1 ? `Up to ${max} photos · slideshow on map & Hive` : 'Tap to choose a photo')}</em>
          </span>
          {reading && <i className="fa-solid fa-spinner fa-spin"></i>}
        </label>
        <input
          ref={inputRef}
          id={inputId}
          type="file"
          accept={accept}
          multiple={max > 1}
          className="hidden"
          onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }}
        />
      </div>
    );
  }

  return (
    <div className={`photo-uploader has-photo${square ? ' square' : ''}`}>
      <div className="photo-stage-wrap">
        <div
          ref={stageRef}
          className={`photo-stage${square ? ' square' : ''}`}
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={endDrag}
          onPointerCancel={endDrag}
          title="Drag to reposition · use sliders below to zoom"
        >
          <img
            id={previewId || undefined}
            className="photo-stage-img"
            src={current?.dataUrl || ''}
            alt="Upload preview"
            draggable={false}
            style={{
              transform: `translate(${(Number(current?.adjust?.x) || 0) * 50}%, ${(Number(current?.adjust?.y) || 0) * 50}%) scale(${Number(current?.adjust?.zoom) || 1}) rotate(${Number(current?.adjust?.rotate) || 0}deg)`,
            }}
          />
          <span className="photo-stage-badge">{safeActive + 1} / {list.length}</span>
          {list.length > 1 && (
            <>
              <button type="button" className="photo-nav prev" aria-label="Previous photo" onClick={() => setActive((safeActive - 1 + list.length) % list.length)}>
                <i className="bi bi-chevron-left"></i>
              </button>
              <button type="button" className="photo-nav next" aria-label="Next photo" onClick={() => setActive((safeActive + 1) % list.length)}>
                <i className="bi bi-chevron-right"></i>
              </button>
            </>
          )}
          <button type="button" className="photo-remove" aria-label="Remove photo" onClick={() => removeAt(safeActive)}>
            <i className="bi bi-x-lg"></i>
          </button>
        </div>

        {list.length > 1 && (
          <div className="photo-dots" role="tablist" aria-label="Photo slider">
            {list.map((it, i) => (
              <button
                type="button"
                key={it.id || i}
                className={i === safeActive ? 'active' : ''}
                aria-label={`Show photo ${i + 1}`}
                onClick={() => setActive(i)}
              />
            ))}
          </div>
        )}
      </div>

      <div className="photo-adjust">
        <div className="photo-adjust-row">
          <span className="photo-adjust-label"><i className="bi bi-arrows-move"></i> Drag to position</span>
          <span className="photo-adjust-spacer" />
          <button type="button" className="photo-tool" title="Rotate left" onClick={() => updateAdjust(safeActive, { rotate: (Number(current?.adjust?.rotate) || 0) - 90 })}>
            <i className="bi bi-arrow-counterclockwise"></i>
          </button>
          <button type="button" className="photo-tool" title="Rotate right" onClick={() => updateAdjust(safeActive, { rotate: (Number(current?.adjust?.rotate) || 0) + 90 })}>
            <i className="bi bi-arrow-clockwise"></i>
          </button>
          <button type="button" className="photo-tool wide" title="Reset adjustments" onClick={() => updateAdjust(safeActive, defaultPhotoAdjust())}>
            <i className="bi bi-arrow-repeat"></i> Reset
          </button>
        </div>
        <label className="photo-zoom-row">
          <i className="bi bi-zoom-out"></i>
          <input
            type="range"
            min="1"
            max="3"
            step="0.02"
            value={Number(current?.adjust?.zoom) || 1}
            onChange={(e) => updateAdjust(safeActive, { zoom: Number(e.target.value) })}
            aria-label="Zoom photo"
          />
          <i className="bi bi-zoom-in"></i>
        </label>
      </div>

      <div className="photo-strip">
        {list.map((it, i) => (
          <button
            type="button"
            key={it.id || i}
            className={`photo-thumb${i === safeActive ? ' active' : ''}`}
            onClick={() => setActive(i)}
            title={it.name || `Photo ${i + 1}`}
          >
            <img src={it.dataUrl} alt="" />
          </button>
        ))}
        {list.length < max && (
          <label htmlFor={inputId} className="photo-add-more" title={label} onClick={(e) => { e.preventDefault(); inputRef.current?.click(); }}>
            {reading ? <i className="fa-solid fa-spinner fa-spin"></i> : <i className="bi bi-plus-lg"></i>}
          </label>
        )}
      </div>
      <input
        ref={inputRef}
        id={inputId}
        type="file"
        accept={accept}
        multiple={max > 1}
        className="hidden"
        onChange={(e) => { addFiles(e.target.files); e.target.value = ''; }}
      />
    </div>
  );
}
