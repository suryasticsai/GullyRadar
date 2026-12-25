import { store } from './store.js';
import { readJSON, writeJSON } from '../utils/storage.js';

const logs = [];
let lastErrKey = '';
let lastErrTime = 0;

export function logEvent(msg, level = 'info') {
  const time = new Date().toLocaleTimeString();
  logs.unshift({ time, msg, level });
  if (logs.length > 120) logs.pop();
  const fn = level === 'error' ? console.error : level === 'warn' ? console.warn : console.log;
  fn(`[GullyRadar] ${msg}`);
}

export function installErrorLogger() {
  if (typeof window === 'undefined') return;
  window.onerror = (m, s, l) => {
    const key = `${m}|${s}|${l}`;
    const now = Date.now();
    if (key === lastErrKey && now - lastErrTime < 5000) return true;
    lastErrKey = key;
    lastErrTime = now;
    if (m === 'Script error.' && !s) return true;
    logEvent(`JS Error: ${m} (${s || 'inline'}:${l})`, 'error');
    return true;
  };
}

export function getLogs() { return logs; }

const TOAST_ICONS = { success: 'bi-check-circle-fill', error: 'bi-exclamation-octagon-fill', warn: 'bi-exclamation-triangle-fill', info: 'bi-info-circle-fill' };
const TOAST_COLORS = { success: 'var(--success)', error: 'var(--danger)', warn: 'var(--warning)', info: 'var(--primary)' };

export function dismissToast(id) {
  const cur = store.getState();
  if (!cur.toasts.some((t) => t.id === id)) return;
  store.set({ toasts: cur.toasts.filter((t) => t.id !== id) });
}

export function showToast(msg, typeOrColor = 'info') {
  const type = ['success', 'error', 'warn', 'info'].includes(typeOrColor) ? typeOrColor : 'info';
  const color = String(typeOrColor).startsWith('var(') ? typeOrColor : TOAST_COLORS[type];
  const id = 'toast-' + Date.now() + '-' + Math.random().toString(16).slice(2, 6);
  const cur = store.getState();
  const toasts = [...cur.toasts, { id, kind: 'toast', msg, type, color, icon: TOAST_ICONS[type] }].slice(-5);
  store.set({ toasts });
  setTimeout(() => dismissToast(id), 3200);
}

/** Persistent toast with a progress bar, for uploads and submissions. */
export function showProgress(label) {
  const id = 'prog-' + Date.now() + '-' + Math.random().toString(16).slice(2, 6);
  const cur = store.getState();
  store.set({
    toasts: [...cur.toasts, { id, kind: 'progress', label, value: 0, note: '', state: 'running' }].slice(-5),
  });
  const updateToast = (patch) => {
    const s = store.getState();
    store.set({ toasts: s.toasts.map((t) => (t.id === id ? { ...t, ...patch } : t)) });
  };
  return {
    update(next, text = '') {
      const s = store.getState();
      const curToast = s.toasts.find((t) => t.id === id);
      const value = Math.max(curToast?.value || 0, Math.min(100, Math.round(Number(next) || 0)));
      updateToast({ value, note: text || curToast?.note || '' });
    },
    done(msg) {
      updateToast({ value: 100, state: 'done' });
      setTimeout(() => dismissToast(id), 1400);
      if (msg) showToast(msg, 'success');
    },
    fail(msg) {
      updateToast({ state: 'fail', note: msg || 'Failed' });
      setTimeout(() => dismissToast(id), 2400);
    },
  };
}

/* ---------- Notifications ---------- */
export function pushNotification(text, icon = 'bi-bell', level = 'info') {
  const cur = store.getState();
  if (!cur.notificationsEnabled) return;
  const list = readJSON('gr_notifications', []);
  const item = {
    id: 'n-' + Date.now() + Math.random().toString(16).slice(2, 5),
    text, icon, level,
    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
  const next = [item, ...(Array.isArray(list) ? list : [])].slice(0, 30);
  writeJSON('gr_notifications', next);
  store.set({ notifications: next });
}

export function clearNotifications() {
  writeJSON('gr_notifications', []);
  store.set({ notifications: [] });
}

/** Star-burst celebration floating from the given screen point (or centre). */
export function burstStars(origin = null, count = 26) {
  if (typeof document === 'undefined') return;
  const x = origin && Number.isFinite(origin.x) ? origin.x : (window.innerWidth || 360) / 2;
  const y = origin && Number.isFinite(origin.y) ? origin.y : (window.innerHeight || 640) / 2 - 40;
  const layer = document.createElement('div');
  layer.className = 'gr-star-burst';
  layer.setAttribute('aria-hidden', 'true');
  const glyphs = ['★', '✦', '✧', '★', '✦'];
  const colors = ['#fbbf24', '#fde68a', '#60a5fa', '#f472b6', '#34d399', '#ffffff'];
  for (let i = 0; i < count; i++) {
    const s = document.createElement('span');
    const ang = (Math.PI * 2 * i) / count + Math.random() * 0.5;
    const dist = 70 + Math.random() * 150;
    s.textContent = glyphs[i % glyphs.length];
    s.style.left = `${x}px`;
    s.style.top = `${y}px`;
    s.style.setProperty('--dx', `${Math.cos(ang) * dist}px`);
    s.style.setProperty('--dy', `${Math.sin(ang) * dist - 20}px`);
    s.style.setProperty('--rot', `${(Math.random() * 540 - 270).toFixed(0)}deg`);
    s.style.setProperty('--sz', `${(10 + Math.random() * 14).toFixed(0)}px`);
    s.style.setProperty('--clr', colors[i % colors.length]);
    s.style.setProperty('--dly', `${Math.round(Math.random() * 110)}ms`);
    layer.appendChild(s);
  }
  const ring = document.createElement('span');
  ring.className = 'gr-star-ring';
  ring.style.left = `${x}px`;
  ring.style.top = `${y}px`;
  layer.appendChild(ring);
  document.body.appendChild(layer);
  setTimeout(() => { layer.remove(); }, 1800);
}

/* ---------- Modals ---------- */
export function openModal(type, data = null) {
  store.set({ modal: { type, data } });
}
export function closeModal(type = null) {
  const cur = store.getState().modal;
  if (!cur) return;
  if (type && cur.type !== type) return;
  store.set({ modal: null });
}
export function patchModal(data) {
  const cur = store.getState().modal;
  if (!cur) return;
  store.set({ modal: { ...cur, data: { ...(cur.data || {}), ...data } } });
}

export function openLightbox(src, caption = '') {
  if (!src) return;
  openModal('lightbox', { src, caption });
}

export function openNotifications() {
  openModal('notif');
}
