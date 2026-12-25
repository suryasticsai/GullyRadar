import { store } from '../app/store.js';
import { switchTab } from '../app/navigation.js';
import { showToast } from '../app/ui.js';

let meterTimer = null;

function patchMeter(patch) {
  const cur = store.getState().meter || {};
  store.set({ meter: { ...cur, ...patch } });
}

export function toggleMeter(force) {
  const cur = store.getState().meter || {};
  const open = typeof force === 'boolean' ? force : !cur.open;
  patchMeter({ open });
}

export function adjustMeterRate(delta) {
  const cur = store.getState().meter || {};
  const rate = Math.max(5, Math.min(50, Number(cur.rate || 12) + delta));
  patchMeter({ rate });
}

export function startStopMeter() {
  const cur = store.getState().meter || {};
  if (!cur.running) {
    const st = store.getState();
    patchMeter({
      running: true, km: 0, secs: 0,
      startAt: Date.now(),
      lastCoords: { lat: st.coords.lat, lng: st.coords.lng },
    });
    if (meterTimer) clearInterval(meterTimer);
    meterTimer = setInterval(() => {
      const m = store.getState().meter || {};
      if (!m.running || !m.startAt) return;
      patchMeter({ secs: Math.floor((Date.now() - m.startAt) / 1000) });
    }, 1000);
    showToast('Live fare meter started');
  } else {
    if (meterTimer) { clearInterval(meterTimer); meterTimer = null; }
    patchMeter({ running: false });
    showToast(`Trip stopped: ₹${(Number(cur.km || 0) * Number(cur.rate || 12)).toFixed(2)}`);
  }
}

export function payCurrentMeterUpi() {
  const st = store.getState();
  const m = st.meter || {};
  const amt = Math.max(10, Number((Number(m.km || 0) * Number(m.rate || 12)).toFixed(2)));
  const vpa = (st.profile.upi || '').trim();
  if (!vpa) {
    showToast('Add a UPI ID in Settings first', 'var(--warning)');
    switchTab('settings');
    return;
  }
  const params = new URLSearchParams({ pa: vpa, pn: st.profile.name || 'GullyRadar', am: amt.toFixed(2), cu: 'INR', tn: 'GullyRadar Ride' });
  window.location.href = `upi://pay?${params.toString()}`;
}

export function meterFare(meter) {
  return (Number(meter?.km || 0) * Number(meter?.rate || 12)).toFixed(2);
}

export function meterClock(secs) {
  const s = Number(secs || 0);
  return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`;
}
