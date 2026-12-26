import { store } from '../app/store.js';
import { logEvent, pushNotification, showToast } from '../app/ui.js';
import { backendFetchJson } from './api.js';
import { writeJSON } from '../utils/storage.js';
import { haversineM } from '../utils/format.js';
import { recordBusSnapshot } from './history.js';

let rtcTimer = null;
const notifiedBuses = new Set();
const buddyAlerted = new Set();

export function busRouteMatches(route, number) {
  const r = String(route || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  const n = String(number || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  return Boolean(n) && (r === n || r.startsWith(n));
}

export function normalizeRtcBus(raw, fetchedAt = Date.now()) {
  const b = raw || {};
  const lat = Number(b.lat != null ? b.lat : b.latitude);
  const lon = Number(b.lon != null ? b.lon : (b.lng != null ? b.lng : b.longitude));
  if (!Number.isFinite(lat) || !Number.isFinite(lon)) return null;
  const fix = b.fix_age_s != null ? Number(b.fix_age_s) : (b.age != null ? Number(b.age) : 0);
  const speed = b.speed_kmh != null ? Number(b.speed_kmh) : (b.speed != null ? Number(b.speed) : 0);
  return {
    ...b,
    route: String(b.route || b.route_no || b.service || 'RTC').trim(),
    bus: String(b.bus || b.reg || b.vehicle || '').trim(),
    lat,
    lon,
    lng: lon,
    speed_kmh: Number.isFinite(speed) ? speed : 0,
    fix_age_s: Number.isFinite(fix) ? fix : 0,
    bearing: Number(b.bearing) || 0,
    fetchedAt,
  };
}

export function activeRtcFilter(b) {
  return b && b.fix_age_s <= 300 && (b.speed_kmh > 1 || b.fix_age_s <= 120);
}

/** Keyless TGSRTC live bus positions (reclaim.city public feed). Never throws. */
export async function fetchRtcBusList(force = false) {
  const cur = store.getState();
  const cached = cur.rtcBusCache || { at: 0, list: [] };
  const cachedList = Array.isArray(cached.list) ? cached.list : [];
  if (!force && cached.at && (Date.now() - cached.at) < 12000) {
    if (cur.rtcBuses !== cachedList) store.set({ rtcBuses: cachedList });
    return cachedList;
  }
  const lat = Number(cur.coords.lat) || 17.385;
  const lng = Number(cur.coords.lng) || 78.4867;
  const url = `https://api.reclaim.city/transit/v1/buses?system=tgsrtc&lat=${lat.toFixed(5)}&lon=${lng.toFixed(5)}&radius_m=15000&limit=150`;
  try {
    const data = await backendFetchJson(url, { method: 'GET', cache: 'no-store' }, 7000);
    const raw = Array.isArray(data?.buses) ? data.buses : (Array.isArray(data) ? data : []);
    const now = Date.now();
    const list = raw.map((b) => normalizeRtcBus(b, now)).filter(Boolean).filter(activeRtcFilter);
    store.set({ rtcBusCache: { at: now, list, rawCount: raw.length }, rtcBuses: list });
    recordBusSnapshot(list);
    return list;
  } catch (e) {
    logEvent(`RTC live fetch failed: ${e.message}`, 'warn');
    store.set({ rtcBuses: cachedList });
    return cachedList;
  }
}

export async function fetchActiveRtcBuses() {
  const cur = store.getState();
  if (!cur.showRtcBuses) return;
  try {
    const activeBuses = await fetchRtcBusList(true);
    let matchedCount = 0;
    activeBuses.forEach((b) => {
      const route = String(b.route || 'RTC');
      const matched = store.getState().myBuses.some((n) => busRouteMatches(route, n));
      if (matched) {
        matchedCount++;
        if (!notifiedBuses.has(route)) {
          notifiedBuses.add(route);
          pushNotification(`Bus ${route} is active nearby`, 'bi-bus-front');
          showToast(`Bus ${route} found nearby`, 'success');
        }
      }
    });
    // Bus Buddy: alert when the followed bus gets close to the rider.
    try {
      const stNow = store.getState();
      const lt = stNow.liveTrack;
      if (lt) {
        const tracked = activeBuses.find((b) => (lt.bus && b.bus === lt.bus) || (lt.route && b.route === lt.route));
        if (tracked) {
          const d = haversineM(stNow.coords.lat, stNow.coords.lng, Number(tracked.lat), Number(tracked.lon));
          const key = `${tracked.route}|${tracked.bus || ''}`;
          if (d <= 200 && !buddyAlerted.has(key + '|200')) {
            buddyAlerted.add(key + '|200');
            try { navigator.vibrate?.([120, 60, 120, 60, 240]); } catch { /* ignore */ }
            showToast(`Your bus ${tracked.route} is arriving — ~${Math.round(d)} m away`, 'success');
            pushNotification(`Bus ${tracked.route} is arriving near you`, 'bi-bus-front-fill');
          } else if (d <= 600 && !buddyAlerted.has(key + '|600')) {
            buddyAlerted.add(key + '|600');
            try { navigator.vibrate?.([80, 40, 80]); } catch { /* ignore */ }
            showToast(`Tracked bus ${tracked.route} is ~${Math.round(d)} m away — get ready`, 'info');
            pushNotification(`Bus ${tracked.route} about ${Math.round(d)} m away`, 'bi-bus-front');
          }
          if (d > 900) { buddyAlerted.delete(key + '|200'); buddyAlerted.delete(key + '|600'); }
        }
      }
    } catch { /* buddy alerts are best-effort */ }
    store.set({ rtcMatchedCount: matchedCount });
    logEvent(`RTC buses synced: ${activeBuses.length} active`, 'success');
  } catch (e) {
    logEvent(`RTC bus fetch error: ${e.message}`, 'warn');
  }
}

export function startRtcPolling() {
  stopRtcPolling();
  fetchActiveRtcBuses();
  rtcTimer = setInterval(fetchActiveRtcBuses, 15000);
}

export function stopRtcPolling() {
  if (rtcTimer) { clearInterval(rtcTimer); rtcTimer = null; }
}

export function toggleRtcBuses() {
  const next = !store.getState().showRtcBuses;
  store.set({ showRtcBuses: next });
  if (next) {
    startRtcPolling();
    showToast('Active RTC buses ON (auto-refresh 15s)');
  } else {
    stopRtcPolling();
    showToast('RTC buses hidden');
  }
}

export function voteBusOcc(reg, occ) {
  const cur = store.getState();
  const votes = { ...cur.busOccVotes, [reg]: occ };
  writeJSON('gr_bus_occ', votes);
  store.set({ busOccVotes: votes });
  showToast(`Marked ${reg}: ${occ}`);
  fetchActiveRtcBuses();
}

export function addBusNumber(value) {
  const clean = String(value || '').trim().toUpperCase().replace(/[^\w-]/g, '');
  if (!clean) return false;
  const cur = store.getState();
  if (!cur.myBuses.includes(clean)) {
    const myBuses = [...cur.myBuses, clean].slice(0, 12);
    writeJSON('gr_my_buses', myBuses);
    store.set({ myBuses });
  }
  pushNotification(`You are tracking bus ${clean}`, 'bi-bus-front');
  showToast(`Tracking bus ${clean} ✓`, 'success');
  if (!store.getState().showRtcBuses) toggleRtcBuses();
  else fetchActiveRtcBuses();
  return true;
}

export function removeBusNumber(number) {
  const cur = store.getState();
  const myBuses = cur.myBuses.filter((n) => n !== number);
  writeJSON('gr_my_buses', myBuses);
  notifiedBuses.delete(number);
  store.set({ myBuses });
  fetchActiveRtcBuses();
}


/**
 * Bus-as-sensor traffic detection: groups slow live buses into ~440 m grid
 * cells. Cells with 3+ crawling buses likely indicate a jam there.
 */
export function detectTrafficClusters(buses) {
  const cells = new Map();
  (Array.isArray(buses) ? buses : []).forEach((b) => {
    const speed = Number(b.speed_kmh) || 0;
    if (speed >= 14) return;
    const lat = Number(b.lat), lon = Number(b.lon);
    if (!Number.isFinite(lat) || !Number.isFinite(lon)) return;
    const key = `${Math.round(lat / 0.004)}:${Math.round(lon / 0.004)}`;
    if (!cells.has(key)) cells.set(key, { key, latSum: 0, lonSum: 0, speedSum: 0, count: 0, routes: new Set() });
    const c = cells.get(key);
    c.latSum += lat; c.lonSum += lon; c.speedSum += speed; c.count++;
    if (b.route) c.routes.add(String(b.route));
  });
  return Array.from(cells.values())
    .filter((c) => c.count >= 3)
    .map((c) => ({
      key: c.key,
      lat: c.latSum / c.count,
      lng: c.lonSum / c.count,
      count: c.count,
      avgSpeed: Math.round(c.speedSum / c.count),
      routes: Array.from(c.routes).slice(0, 4),
    }))
    .sort((a, b2) => b2.count - a.count || a.avgSpeed - b2.avgSpeed);
}
