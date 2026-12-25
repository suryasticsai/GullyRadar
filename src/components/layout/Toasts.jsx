import { useStore } from '../../app/store.js';
import { dismissToast } from '../../app/ui.js';

export default function Toasts() {
  const st = useStore();
  const toasts = st.toasts || [];
  return (
    <div id="toast-container" className="toast-container">
      {toasts.map((t) => {
        if (t.kind === 'progress') {
          return (
            <div key={t.id} className="custom-toast progress-toast" onClick={() => dismissToast(t.id)}>
              <div className="progress-label">
                <span>{t.label}{t.state === 'done' ? ' ✓' : t.state === 'fail' ? ' ✕' : ''}</span>
                <span>{t.value || 0}%</span>
              </div>
              <div className="progress-track">
                <div className="progress-fill" style={{ width: `${t.value || 0}%`, background: t.state === 'fail' ? 'var(--danger)' : undefined }}></div>
              </div>
              {t.note && <div style={{ fontSize: '0.7rem', color: 'var(--muted)' }}>{t.note}</div>}
            </div>
          );
        }
        return (
          <div key={t.id} className="custom-toast" style={{ borderLeftColor: t.color }} onClick={() => dismissToast(t.id)}>
            <i className={`bi ${t.icon || 'bi-info-circle-fill'}`} style={{ color: t.color }}></i>
            <span>{t.msg}</span>
          </div>
        );
      })}
    </div>
  );
}
