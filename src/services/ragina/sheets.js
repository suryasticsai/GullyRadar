import { store } from '../../app/store.js';
import { appsScriptUrl, backendGet } from '../api.js';
import { myVehicle, normalizeVehicle } from '../../utils/vehicle.js';

const RAGINA_SHEET_TTL = 12000;

export function cleanCell(value, max = 140) {
  return String(value ?? '').replace(/\s+/g, ' ').replace(/\|/g, '/').trim().slice(0, max);
}

export function parseRowTime(primary, fallback) {
  const raw = primary || fallback;
  if (!raw) return 0;
  if (typeof raw === 'number') return raw;
  const parsed = Date.parse(raw);
  return Number.isFinite(parsed) ? parsed : 0;
}

export function mapSheetPost(row) {
  const r = row || {};
  const ts = Number(r.ts) || parseRowTime(r.createdAt, '');
  return {
    id: String(r.id || ('post-' + ts)),
    author: cleanCell(r.createdBy || r.author || r.name || 'Rider', 48) || 'Rider',
    title: String(r.title || ''),
    body: String(r.body || ''),
    tag: cleanCell(r.tag || 'Community', 28) || 'Community',
    ts,
    vehicle: normalizeVehicle(r.vehicle || ''),
    likes: Number(r.likes || 0),
    expiresAt: Number(r.expiresAt || 0),
    lat: r.lat === '' || r.lat == null ? null : Number(r.lat),
    lng: r.lng === '' || r.lng == null ? null : Number(r.lng),
  };
}

export function mapSheetLane(row) {
  const r = row || {};
  const ts = Number(r.ts) || parseRowTime(r.createdAt, '');
  const tags = Array.isArray(r.tags) ? r.tags : (r.tags ? String(r.tags).split(',').map((x) => x.trim()).filter(Boolean) : []);
  return {
    id: String(r.id || ('lane-' + ts)),
    driver: cleanCell(r.driver || r.name || 'Rider', 48) || 'Rider',
    plate: normalizeVehicle(r.plate || r.vehicleNo || ''),
    vehicle: String(r.vehicle || 'Car'),
    route: String(r.route || ''),
    seats: Number(r.seats || 0),
    maxSeats: Number(r.maxSeats || r.seats || 0),
    time: cleanCell(r.time || 'Now', 40),
    fare: Number(r.fare || 0),
    notes: String(r.notes || ''),
    tags,
    lat: Number(r.lat),
    lng: Number(r.lng),
    status: String(r.status || 'open').toLowerCase(),
    ts,
  };
}

export function mapSheetLive(row) {
  const r = row || {};
  return {
    id: String(r.id || ''),
    name: cleanCell(r.name || 'Rider', 48) || 'Rider',
    vehicle: normalizeVehicle(r.vehicle || ''),
    lat: Number(r.lat),
    lng: Number(r.lng),
    accuracy: Number(r.accuracy || 0),
    ts: Number(r.ts) || 0,
    updatedAt: r.updatedAt || '',
  };
}

export function mapSheetPoi(row) {
  const r = row || {};
  return {
    id: String(r.id || ''),
    name: cleanCell(r.name || 'Place', 80) || 'Place',
    category: cleanCell(r.category || 'place', 32) || 'place',
    description: cleanCell(r.description || '', 240),
    createdBy: cleanCell(r.createdBy || r.author || 'Rider', 48) || 'Rider',
    lat: Number(r.lat),
    lng: Number(r.lng),
    ts: parseRowTime(r.createdAt, ''),
  };
}

export function mapSheetVehicle(row) {
  const r = row || {};
  return {
    vehicle: normalizeVehicle(r.vehicle || ''),
    name: cleanCell(r.name || 'Rider', 48) || 'Rider',
    updatedAt: r.updatedAt || '',
    ts: parseRowTime(r.updatedAt, ''),
  };
}

export function mapSheetMessage(row) {
  const r = row || {};
  const fromPlate = normalizeVehicle(r.fromVehicle || '');
  return {
    id: String(r.id || ''),
    from: fromPlate || cleanCell(r.from || 'Rider', 48) || 'Rider',
    text: String(r.text || ''),
    ts: Number(r.ts) || parseRowTime(r.ts, ''),
  };
}

export function mergeSheetRows(primary, secondary) {
  const seen = new Set(primary.map((x) => String(x.id || '')));
  return primary.concat((secondary || []).filter((x) => !seen.has(String(x.id || ''))));
}

export function isOpenLane(l) {
  return !['completed', 'cancelled', 'closed'].includes(String(l.status || '').toLowerCase());
}

export function localPostRows() {
  const st = store.getState();
  return (st.posts || []).map((p, i) => mapSheetPost({
    id: p.id || ('local-post-' + i),
    createdBy: p.author || p.createdBy || st.profile.name,
    title: p.title,
    body: p.body,
    tag: p.tag,
    vehicle: p.vehicle || '',
    likes: p.likes,
    lat: p.lat, lng: p.lng,
    createdAt: p.createdAt || (p.ts ? new Date(Number(p.ts)).toISOString() : ''),
    ts: Number(p.ts) || 0,
  }));
}

export function localLaneRows() {
  const st = store.getState();
  return (st.lanes || []).map((l, i) => mapSheetLane({
    ...l,
    id: l.id || ('local-lane-' + i),
    ts: Number(l.ts) || Number(l.createdAt) || 0,
  })).filter(isOpenLane);
}

/**
 * Reads all Sheets data the backend exposes (posts, lanes, directory, POIs,
 * live rider locations, own vehicle messages, health counts) with a short TTL.
 */
export async function fetchRaginaSheetContext(force = false) {
  const now = Date.now();
  const curState = store.getState();
  if (!force && curState.raginaSheet && (now - curState.raginaSheet.at) < RAGINA_SHEET_TTL) return curState.raginaSheet;
  const localPosts = localPostRows();
  const localLanes = localLaneRows();
  const base = {
    at: now, backendOnline: false, posts: localPosts, lanes: localLanes,
    vehicles: [], live: [], pois: [], messages: [], stats: null, counts: null,
  };
  if (!appsScriptUrl()) {
    base.counts = { posts: base.posts.length, lanes: base.lanes.length, vehicles: 0, live: 0, pois: 0, messages: 0 };
    store.set({ raginaSheet: base });
    return base;
  }
  const vehicle = myVehicle(curState.profile);
  const [postsRes, lanesRes, dirRes, poisRes, liveRes, healthRes, msgRes] = await Promise.all([
    backendGet('posts').catch(() => null),
    backendGet('lanes').catch(() => null),
    backendGet('directory').catch(() => null),
    backendGet('pois').catch(() => null),
    backendGet('live', { since: String(now - 30 * 60 * 1000) }).catch(() => null),
    backendGet('health').catch(() => null),
    vehicle ? backendGet('messages', { vehicle }).catch(() => null) : Promise.resolve(null),
  ]);
  const snap = { ...base };
  if (Array.isArray(postsRes)) { snap.backendOnline = true; snap.posts = mergeSheetRows(postsRes.map(mapSheetPost), localPosts); }
  if (Array.isArray(lanesRes)) { snap.backendOnline = true; snap.lanes = mergeSheetRows(lanesRes.map(mapSheetLane).filter(isOpenLane), localLanes); }
  if (Array.isArray(dirRes)) { snap.backendOnline = true; snap.vehicles = dirRes.map(mapSheetVehicle).filter((v) => v.vehicle); }
  if (Array.isArray(poisRes)) { snap.backendOnline = true; snap.pois = poisRes.map(mapSheetPoi); }
  if (Array.isArray(liveRes)) {
    snap.backendOnline = true;
    const cutoff = now - 30 * 60 * 1000;
    snap.live = liveRes.map(mapSheetLive).filter((x) => Number.isFinite(x.lat) && Number.isFinite(x.lng) && x.ts >= cutoff);
  }
  if (healthRes && healthRes.ok) { snap.backendOnline = true; snap.stats = healthRes.counts || null; }
  if (msgRes && msgRes.ok && Array.isArray(msgRes.messages)) {
    snap.messages = msgRes.messages.map(mapSheetMessage).sort((a, b) => b.ts - a.ts);
  }
  snap.counts = {
    posts: snap.posts.length, lanes: snap.lanes.length, vehicles: snap.vehicles.length,
    live: snap.live.length, pois: snap.pois.length, messages: snap.messages.length,
  };
  store.set({ raginaSheet: snap });
  return snap;
}

export function computeRaginaPulse(snap, buses) {
  if (!snap) return 'Syncing live map, RTC GPS & Sheets…';
  const parts = [
    `${snap.live.length} live rider${snap.live.length === 1 ? '' : 's'}`,
    `${buses.length} active RTC bus${buses.length === 1 ? '' : 'es'}`,
    `${snap.posts.length} Hive post${snap.posts.length === 1 ? '' : 's'}`,
    `${snap.lanes.length} open ride${snap.lanes.length === 1 ? '' : 's'}`,
  ];
  if (snap.backendOnline) parts.push('Sheets connected');
  else if (appsScriptUrl()) parts.push('Sheets unavailable');
  else parts.push('local + live GPS mode');
  return parts.join(' · ');
}
