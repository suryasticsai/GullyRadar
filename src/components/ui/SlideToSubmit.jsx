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
  const knobRef = useRef(null);
  const pctRef = useRef(0);
  const rafRef = useRef(0);

  useEffect(() => { pctRef.current = pct; }, [pct]);
  useEffect(() => () => { if (rafRef.current) cancelAnimationFrame(rafRef.current); }, []);

  // Spring integration (under-damped easeOutBack): release below the line and
  // the knob elastically springs home instead of snapping.
  const springTo = (target, dur = 520) => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    const from = pctRef.current;
    if (Math.abs(from - target) < 0.001) return;
    const t0 = performance.now();
    const step = (now) => {
      const t = Math.min(1, (now - t0) / dur);
      const c = 1.70158;
      const eased = 1 + (c + 1) * Math.pow(t - 1, 3) + c * Math.pow(t - 1, 2);
      setPct(Math.max(-0.02, Math.min(1.02, from + (target - from) * eased)));
      if (t < 1) rafRef.current = requestAnimationFrame(step);
      else { setPct(target); rafRef.current = 0; }
    };
    rafRef.current = requestAnimationFrame(step);
  };
  const locked = disabled || busy || done;

  useEffect(() => {
    setPct(0);
    setDone(false);
  }, [resetKey]);

  const finish = () => {
    if (locked) return;
    setDone(true);
    springTo(1, 320);
    if (typeof window !== 'undefined' && window.gsap && knobRef.current) {
      try { window.gsap.fromTo(knobRef.current, { scale: 1 }, { scale: 1.22, duration: 0.14, yoyo: true, repeat: 1, ease: 'power2.out' }); } catch { /* ignore */ }
    }
    try { navigator.vibrate?.(25); } catch { /* ignore */ }
    try { onSubmit?.(); } catch { /* handled by caller */ }
    setTimeout(() => {
      setDone(false);
      springTo(0, 560);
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
    else springTo(0);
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
      onPointerCancel={() => { dragRef.current = null; springTo(0); }}
      onKeyDown={onKeyDown}
      style={{ '--slide-pct': pct }}
    >
      <div className="slide-submit-track" aria-hidden="true">
        <div className="slide-submit-fill" style={{ width: `${pct * 100}%` }} />
        <span className="slide-submit-shine" style={{ opacity: 0.25 + pct * 0.75 }} />
      </div>
      <span className="slide-submit-label">{text}</span>
      <span className="slide-submit-knob" ref={knobRef} aria-hidden="true" style={{ left: `calc(${pct} * (100% - 54px) + 4px)` }}>
        <img src="./gullyradar-logo.png" alt="" />
        <i className={`bi ${done ? 'bi-check-lg' : 'bi-chevron-double-right'}`}></i>
      </span>
    </div>
  );
}
