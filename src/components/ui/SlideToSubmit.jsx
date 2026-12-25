import { useEffect, useRef, useState } from 'react';

/**
 * GullyRadar slide-to-submit control: drag the logo knob to the right.
 * Also works with keyboard (ArrowRight/Enter/Space) for accessibility.
 */
export default function SlideToSubmit({
  onSubmit,
  disabled = false,
  busy = false,
  label = 'Slide right to submit',
  doneLabel = 'Submitted ✓',
  id = 'slide-submit',
  resetKey = 0,
}) {
  const [pct, setPct] = useState(0);
  const [done, setDone] = useState(false);
  const dragRef = useRef(null);
  const wrapRef = useRef(null);
  const locked = disabled || busy || done;

  useEffect(() => {
    setPct(0);
    setDone(false);
  }, [resetKey]);

  const finish = () => {
    if (locked) return;
    setDone(true);
    setPct(1);
    try { onSubmit?.(); } catch { /* handled by caller */ }
    setTimeout(() => {
      setDone(false);
      setPct(0);
    }, 900);
  };

  const onPointerDown = (e) => {
    if (locked) return;
    dragRef.current = { x: e.clientX, startPct: pct };
    try { e.currentTarget.setPointerCapture?.(e.pointerId); } catch { /* ignore */ }
  };

  const onPointerMove = (e) => {
    if (!dragRef.current || !wrapRef.current || locked) return;
    const rect = wrapRef.current.getBoundingClientRect();
    const knob = 54;
    const max = Math.max(1, rect.width - knob - 8);
    const next = Math.min(1, Math.max(0, dragRef.current.startPct + (e.clientX - dragRef.current.x) / max));
    setPct(next);
  };

  const onPointerUp = () => {
    if (!dragRef.current) return;
    dragRef.current = null;
    if (pct >= 0.82) finish();
    else setPct(0);
  };

  const onKeyDown = (e) => {
    if (locked) return;
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      const next = Math.min(1, pct + 0.25);
      if (next >= 1) finish();
      else setPct(next);
    } else if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      finish();
    }
  };

  const text = busy ? 'Please wait…' : done ? doneLabel : label;

  return (
    <div
      id={id}
      ref={wrapRef}
      className={`slide-submit${disabled || busy ? ' disabled' : ''}${done ? ' done' : ''}`}
      role="button"
      tabIndex={disabled || busy ? -1 : 0}
      aria-disabled={locked}
      aria-label={label}
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={() => { dragRef.current = null; setPct(0); }}
      onKeyDown={onKeyDown}
      style={{ '--slide-pct': pct }}
    >
      <div className="slide-submit-track" aria-hidden="true">
        <div className="slide-submit-fill" style={{ width: `${pct * 100}%` }} />
        <span className="slide-submit-shine" style={{ opacity: 0.25 + pct * 0.75 }} />
      </div>
      <span className="slide-submit-label">{text}</span>
      <span className="slide-submit-knob" aria-hidden="true" style={{ left: `calc(${pct} * (100% - 54px) + 4px)` }}>
        <img src="./gullyradar-logo.png" alt="" />
        <i className={`bi ${done ? 'bi-check-lg' : 'bi-chevron-double-right'}`}></i>
      </span>
    </div>
  );
}
