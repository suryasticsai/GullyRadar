export function esc(s) {
  return String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

export function haversineM(lat1, lon1, lat2, lon2) {
  const R = 6371000;
  const toRad = (d) => d * Math.PI / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a = Math.sin(dLat / 2) ** 2 + Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
}

export function isValidLatLng(lat, lng) {
  return typeof lat === 'number' && typeof lng === 'number' && Number.isFinite(lat) && Number.isFinite(lng) && Math.abs(lat) <= 90 && Math.abs(lng) <= 180;
}

export function safeId(id) {
  return String(id ?? '').replace(/[^\w-]/g, '');
}

export function safeFilePart(value) {
  return String(value || 'chat').replace(/[^a-z0-9_-]+/gi, '-').replace(/^-+|-+$/g, '').slice(0, 48) || 'chat';
}

export function fmtAgo(ts) {
  const n = Number(ts) || 0;
  if (!n) return 'time unknown';
  const sec = Math.max(0, Math.round((Date.now() - n) / 1000));
  if (sec < 60) return sec + 's ago';
  const min = Math.round(sec / 60);
  if (min < 60) return min + ' min ago';
  const hr = Math.round(min / 60);
  if (hr < 24) return hr + ' h ago';
  return Math.round(hr / 24) + ' d ago';
}

export function fmtDist(meters) {
  if (meters == null || !Number.isFinite(meters)) return '—';
  return meters < 1000 ? `${Math.round(meters)} m` : `${(meters / 1000).toFixed(1)} km`;
}

export function compassLabel(deg) {
  const raw = Number(deg);
  if (!Number.isFinite(raw)) return '—';
  const dirs = ['N', 'NE', 'E', 'SE', 'S', 'SW', 'W', 'NW'];
  return dirs[Math.round((((raw % 360) + 360) % 360) / 45) % 8];
}

export function fmtExpiresIn(ms) {
  const diff = Math.max(0, Number(ms) || 0);
  if (!diff) return 'expired';
  const mins = Math.round(diff / 60000);
  if (mins < 60) return `${mins} min`;
  return `${Math.round(mins / 60)} h`;
}
