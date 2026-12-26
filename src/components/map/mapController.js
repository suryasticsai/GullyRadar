import { store } from '../../app/store.js';
import { showProgress, showToast } from '../../app/ui.js';
import { esc, fmtAgo, haversineM, isValidLatLng } from '../../utils/format.js';
import {
  SNAP_DOT_RETENTION_MS, SNAP_TTL_MS, isSnapExpired, snapDotColor, snapTtlMs,
} from '../../utils/models.js';
import { faIcon, vehicleTypeInfo } from '../../utils/icons.js';
import { normalizeVehicle } from '../../utils/vehicle.js';
import { getSnapshotAt } from '../../services/history.js';

/* Leaflet (L) and leaflet-rotate come from the CDN scripts in index.html. */

export const MAP_THEMES = {
  bright: { url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', attr: '&copy; OpenStreetMap', filter: 'none' },
  dark: { url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', attr: '&copy; OpenStreetMap', filter: 'invert(1) hue-rotate(180deg) brightness(0.95) contrast(1.05) saturate(0.75)' },
  satellite: { url: 'https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', attr: '&copy; Esri', filter: 'none' },
  terrain: { url: 'https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', attr: '&copy; OpenTopoMap', filter: 'none' },
};

export const TOP_BUS_SVG = `<svg width="20" height="36" viewBox="0 0 20 36" fill="none" aria-hidden="true">
  <rect x="1" y="2" width="18" height="32" rx="5" fill="currentColor"/>
  <rect x="2.5" y="3.5" width="15" height="29" rx="4" fill="#fff" fill-opacity=".22"/>
  <rect x="4" y="5" width="12" height="5" rx="2" fill="#0b1220" fill-opacity=".62"/>
  <path d="M10 6 L12.6 9.4 H7.4 Z" fill="#fff" fill-opacity=".92"/>
  <rect x="4" y="13" width="12" height="2" rx="1" fill="#fff" fill-opacity=".45"/>
  <rect x="4" y="17" width="12" height="2" rx="1" fill="#fff" fill-opacity=".35"/>
  <rect x="4" y="21" width="12" height="2" rx="1" fill="#fff" fill-opacity=".3"/>
</svg>`;

const OCC_COLORS = { none: '#12b3c7', seats: '#16a34a', busy: '#f97316', full: '#ef4444' };
const POI_ICON_MAP = { fuel: 'gas-pump', atm: 'money-check-dollar', pharmacy: 'pills', bus_station: 'bus', taxi: 'taxi' };
const PEER_ICON = 'shoe-prints';

let map = null;
let tileLayer = null;
let userMarker = null;
let userCircle = null;
let trackLine = null;
let laneMarkers = [];
let rtcMarkers = [];
let snapMarkers = [];
let poiMarkers = [];
const peerMarkers = new Map();
let unsubscribe = null;
let lastCoordsKey = '';
let mapUserExplored = false;
let freeExploreHintShown = false;
let firstGpsCentred = false;
let tapPinHandler = null;
let lastState = null;
let suppressMapClick = false;

let tempSnapMarker = null;

function showTempSnapPin(lat, lng) {
  if (!map || typeof window.L === 'undefined' || !isValidLatLng(lat, lng)) return;
  clearTempSnapPin();
  const icon = window.L.divIcon({
    className: '',
    html: `<div class="insta-temp-pin"><span class="insta-temp-ring"></span><svg width="34" height="42" viewBox="0 0 34 42" aria-hidden="true"><path d="M17 1C8.7 1 2 7.7 2 16c0 10.5 13.2 24.6 13.8 25.2a1.8 1.8 0 0 0 2.4 0C18.8 40.6 32 26.5 32 16 32 7.7 25.3 1 17 1Z" fill="#ec4899" stroke="#fff" stroke-width="2"/><circle cx="17" cy="16" r="6" fill="#fff"/></svg></div>`,
    iconSize: [34, 42],
    iconAnchor: [17, 40],
  });
  tempSnapMarker = window.L.marker([lat, lng], { icon, zIndexOffset: 900, interactive: false }).addTo(map);
}

export function clearTempSnapPin() {
  if (tempSnapMarker && map) {
    try { map.removeLayer(tempSnapMarker); } catch { /* ignore */ }
  }
  tempSnapMarker = null;
}

/** Opens the InstaSnap composer pinned at a map point (tap-arm or long-press). */
export function openInstaSnapAt(lat, lng) {
  const la = Number(lat), lo = Number(lng);
  if (!isValidLatLng(la, lo)) return false;
  if (store.getState().modal?.type === 'snap') return false;
  showTempSnapPin(la, lo);
  store.set({ snapArm: false, modal: { type: 'snap', data: { lat: la, lng: lo, fromTap: true, longPress: true } } });
  return true;
}

export function setTapPinHandler(fn) { tapPinHandler = fn; }
export function getMap() { return map; }
export function isMapReady() { return !!(map && mapHasSize()); }

export function mapHasSize() {
  if (!map) return false;
  const sz = map.getSize();
  return !!(sz && sz.x > 0 && sz.y > 0);
}

export function initMap(container) {
  if (map) return map;
  if (typeof window === 'undefined' || typeof window.L === 'undefined') return null;
  const L = window.L;
  const st = store.getState();
  const mapOptions = {
    zoomControl: false,
    attributionControl: true,
    dragging: true,
    touchZoom: true,
    scrollWheelZoom: true,
    doubleClickZoom: true,
    boxZoom: true,
    keyboard: true,
    tap: true,
    rotate: true,
    bearing: 0,
    touchRotate: true,
    shiftKeyRotate: true,
    rotateControl: false,
  };
  map = L.map(container, mapOptions).setView([st.coords.lat, st.coords.lng], 13);
  applyTileTheme(st.mapTheme);

  map.on('dragstart', () => {
    mapUserExplored = true;
    suppressMapClick = true;
    disengageAutoFollowForExplore();
  });
  map.on('dragend', () => {
    setTimeout(() => { suppressMapClick = false; }, 80);
  });
  map.on('zoomstart', () => { mapUserExplored = true; });
  map.on('click', (e) => {
    const st = store.getState();
    if (st.tapPinMode) {
      store.set({ tapPinMode: false });
      if (tapPinHandler) tapPinHandler(e.latlng.lat, e.latlng.lng);
      return;
    }
    if (suppressMapClick) return;
    // Plain taps just explore the map. The camera/pin button arms InstaSnap
    // placement (snapArm), and long-pressing anywhere opens it too.
    if (!st.snapArm) return;
    const lat = Number(e.latlng?.lat);
    const lng = Number(e.latlng?.lng);
    if (!isValidLatLng(lat, lng)) return;
    openInstaSnapAt(lat, lng);
  });

  // Long-press anywhere on the map -> drop a pin + open the InstaSnap composer.
  const containerEl = map.getContainer();
  let lpTimer = null;
  let lpStart = null;
  const lpCancel = () => {
    if (lpTimer) { clearTimeout(lpTimer); lpTimer = null; }
    lpStart = null;
  };
  containerEl.addEventListener('contextmenu', (e) => { e.preventDefault(); });
  containerEl.addEventListener('pointerdown', (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    if (e.target?.closest?.('.leaflet-popup, .leaflet-marker-icon, .leaflet-control-attribution')) return;
    lpStart = { x: e.clientX, y: e.clientY };
    if (lpTimer) clearTimeout(lpTimer);
    lpTimer = setTimeout(() => {
      lpTimer = null;
      lpStart = null;
      const pt = map.mouseEventToContainerPoint(e);
      const ll = map.containerPointToLatLng(pt);
      suppressMapClick = true;
      setTimeout(() => { suppressMapClick = false; }, 450);
      try { navigator.vibrate?.(35); } catch { /* ignore */ }
      openInstaSnapAt(Number(ll.lat), Number(ll.lng));
    }, 550);
  });
  containerEl.addEventListener('pointermove', (e) => {
    if (!lpStart || !lpTimer) return;
    if (Math.hypot(e.clientX - lpStart.x, e.clientY - lpStart.y) > 12) lpCancel();
  });
  containerEl.addEventListener('pointerup', lpCancel);
  containerEl.addEventListener('pointercancel', lpCancel);
  map.on('rotate', updateCompassUi);
  map.on('zoomend', updateZoomUi);
  map.on('moveend', () => {
    if (!store.getState().tapPinMode) return;
  });

  updateCompassUi();
  updateZoomUi();
  lastState = null;
  renderFromState(store.getState(), true);
  unsubscribe = store.subscribe(() => renderFromState(store.getState(), false));

  if (!localStorage.getItem('gr_map_hint_seen')) {
    localStorage.setItem('gr_map_hint_seen', '1');
    setTimeout(() => showToast('Drag to explore · Pinch to zoom · Long-press the map to drop an InstaSnap', 'info'), 900);
  }
  return map;
}

export function destroyMap() {
  if (unsubscribe) { unsubscribe(); unsubscribe = null; }
  laneMarkers = [];
  rtcMarkers = [];
  snapMarkers = [];
  poiMarkers = [];
  peerMarkers.clear();
  tempSnapMarker = null;
  userMarker = null;
  userCircle = null;
  trackLine = null;
  lastCoordsKey = '';
  firstGpsCentred = false;
  mapUserExplored = false;
  lastState = null;
  if (map) {
    try { map.remove(); } catch { /* ignore */ }
    map = null;
  }
  tileLayer = null;
}

function applyTileTheme(name) {
  if (!map || typeof window.L === 'undefined') return;
  const L = window.L;
  const def = MAP_THEMES[name] || MAP_THEMES.bright;
  if (tileLayer) map.removeLayer(tileLayer);
  tileLayer = L.tileLayer(def.url, { attribution: def.attr, maxZoom: 19 }).addTo(map);
  const pane = map.getPane('tilePane');
  if (pane) pane.style.filter = def.filter;
}

export function setMapTheme(name) {
  const next = MAP_THEMES[name] ? name : 'bright';
  try { localStorage.setItem('gr_map_theme', next); } catch { /* ignore */ }
  if (store.getState().mapTheme !== next) store.set({ mapTheme: next });
  applyTileTheme(next);
}

export function cycleMapTheme() {
  const order = ['bright', 'dark', 'satellite', 'terrain'];
  const next = order[(order.indexOf(store.getState().mapTheme) + 1) % order.length];
  setMapTheme(next);
  showToast(`Map style: ${next}`);
}

function updateCompassUi() {
  if (!map) return;
  const bearing = typeof map.getBearing === 'function' ? (Number(map.getBearing()) || 0) : 0;
  const wrapped = ((bearing % 360) + 360) % 360;
  const prev = store.getState().mapUi || {};
  if (Math.abs((prev.bearing || 0) - wrapped) > 0.01) {
    store.set({ mapUi: { ...prev, bearing: wrapped } });
  }
}

function updateZoomUi() {
  if (!map) return;
  const zoomIn = map.getZoom() < (map.getMaxZoom() || 19);
  const zoomOut = map.getZoom() > (map.getMinZoom() || 0);
  const prev = store.getState().mapUi || {};
  if (prev.zoomIn !== zoomIn || prev.zoomOut !== zoomOut) {
    store.set({ mapUi: { ...prev, zoomIn, zoomOut } });
  }
}

export function mapZoomIn() { if (map) { map.zoomIn(1); updateZoomUi(); } }
export function mapZoomOut() { if (map) { map.zoomOut(1); updateZoomUi(); } }

export function rotateMapBy(deg = 90) {
  if (!map || typeof map.setBearing !== 'function') {
    showToast('Map rotation is not available on this device', 'warn');
    return;
  }
  const current = Number(map.getBearing()) || 0;
  map.setBearing(current + deg);
  updateCompassUi();
}

export function resetMapRotation() {
  if (!map || typeof map.setBearing !== 'function') return;
  map.setBearing(0);
  updateCompassUi();
  showToast('Map reset to north');
}

function disengageAutoFollowForExplore() {
  if (!store.getState().autoFollow) return;
  try { localStorage.setItem('gr_autofollow', 'false'); } catch { /* ignore */ }
  store.set({ autoFollow: false });
  if (!freeExploreHintShown) {
    freeExploreHintShown = true;
    showToast('Free explore on — tap Locate to return to your pin', 'info');
  }
}

export function enableTapPinMode() {
  const next = !store.getState().tapPinMode;
  store.set({ tapPinMode: next });
  showToast(next ? 'Tap anywhere on the map to set your position' : 'Tap-to-pin cancelled', 'info');
}

export function recenterMap(notify = false) {
  const st = store.getState();
  if (!map || !isValidLatLng(st.coords.lat, st.coords.lng) || !mapHasSize()) return;
  const targetZoom = Math.max(map.getZoom() || 15, 16);
  map.flyTo([st.coords.lat, st.coords.lng], targetZoom, { duration: 0.75 });
  if (notify) showToast('Centered on your location', 'info');
}

export function flyTo(lat, lng, zoom = 15) {
  if (!map) return false;
  const la = Number(lat), lo = Number(lng);
  if (!isValidLatLng(la, lo)) return false;
  map.invalidateSize();
  map.flyTo([la, lo], Number(zoom) || 15, { duration: 0.8 });
  return true;
}

export function setMapFilter(filter) {
  store.set({ filter });
}

export function toggleSnaps() {
  store.set({ showSnaps: !store.getState().showSnaps });
}

/* ---------- Rendering driven by store changes ---------- */
function renderFromState(st, force) {
  if (!st.modal?.type) clearTempSnapPin();
  if (!map) return;
  const prev = lastState || {};
  const stChanged = (key) => force || prev[key] !== st[key];

  if (stChanged('mapTheme')) {
    applyTileTheme(st.mapTheme);
  }
  if (stChanged('coords') || stChanged('userCoordsSource')) {
    syncUserMarker(st.coords, st.userCoordsSource);
  }
  if (stChanged('lanes') || stChanged('filter')) {
    renderLaneMarkers(st.lanes, st.filter);
  }
  if (stChanged('rtcBuses') || stChanged('showRtcBuses') || stChanged('busOccVotes') || stChanged('myBuses') || stChanged('liveTrack') || stChanged('replay')) {
    renderRtcMarkers(st);
  }
  if (stChanged('snaps') || stChanged('showSnaps')) {
    renderSnapMarkers(st.snaps, st.showSnaps);
  }
  if (stChanged('peerFootprints')) {
    renderPeerMarkers(st.peerFootprints || {});
  }
  lastState = {
    mapTheme: st.mapTheme,
    coords: st.coords,
    userCoordsSource: st.userCoordsSource,
    lanes: st.lanes,
    filter: st.filter,
    rtcBuses: st.rtcBuses,
    showRtcBuses: st.showRtcBuses,
    busOccVotes: st.busOccVotes,
    myBuses: st.myBuses,
    liveTrack: st.liveTrack,
    replay: st.replay,
    snaps: st.snaps,
    showSnaps: st.showSnaps,
    peerFootprints: st.peerFootprints,
  };
}

export function syncUserMarker(coords, source) {
  if (!map || !isValidLatLng(coords.lat, coords.lng)) return;
  const L = window.L;
  const lat = coords.lat, lng = coords.lng;
  const acc = Number(coords.accuracy) || 0;
  const key = `${lat.toFixed(6)},${lng.toFixed(6)}`;
  if (!userMarker) {
    const pin = L.divIcon({
      className: 'gr-user-pin-wrap',
      html: `<div class="gr-user-pin">
          <span class="gr-user-pin-ring"></span>
          <span class="gr-user-pin-bubble"><img src="./gullyradar-logo.png" alt="You" /></span>
          <span class="gr-user-pin-tip"></span>
          <span class="gr-user-pin-dot"></span>
        </div>`,
      iconSize: [54, 68],
      iconAnchor: [27, 66],
    });
    userMarker = L.marker([lat, lng], { icon: pin, zIndexOffset: 1200 }).addTo(map);
    userCircle = L.circle([lat, lng], { radius: acc || 150, color: '#2563eb', fillOpacity: 0.08, weight: 1 }).addTo(map);
    if (source === 'gps' && !mapUserExplored && mapHasSize()) {
      firstGpsCentred = true;
      map.flyTo([lat, lng], 15, { duration: 0.9 });
    }
  } else if (lastCoordsKey !== key) {
    userMarker.setLatLng([lat, lng]);
    userCircle.setLatLng([lat, lng]).setRadius(acc || 150);
    if (source === 'gps' && store.getState().autoFollow && mapHasSize()) map.panTo([lat, lng]);
  }
  lastCoordsKey = key;
}

function renderLaneMarkers(lanes, filter) {
  if (!map) return;
  const L = window.L;
  laneMarkers.forEach((m) => map.removeLayer(m));
  laneMarkers = [];
  const filtered = (lanes || []).filter((l) => {
    if (filter === 'live') return !!l.live;
    if (filter === 'seats') return Number(l.seats) > 0;
    if (filter === 'mine') return !!l.mine;
    return true;
  });
  filtered.forEach((lane) => {
    const lat = Number(lane.lat), lng = Number(lane.lng);
    if (!isValidLatLng(lat, lng)) return;
    const info = vehicleTypeInfo(lane.vehicle);
    const id = esc(String(lane.id || '').replace(/[^\w-]/g, ''));
    const icon = L.divIcon({
      className: '',
      html: `<div style="background:var(--surface);border:2px solid var(--primary);border-radius:12px;padding:3px 7px;font-size:13px;font-weight:700;box-shadow:0 4px 10px rgba(0,0,0,0.2);white-space:nowrap;">${faIcon(info.icon)} ${esc((lane.plate || '').slice(-6))} <span style="font-size:11px;font-weight:700;color:var(--primary);">₹${Number(lane.fare || 0)}</span></div>`,
      iconSize: [86, 28],
      iconAnchor: [43, 14],
    });
    const m = L.marker([lat, lng], { icon }).addTo(map);
    m.bindPopup(`
      <div style="min-width:190px;font-family:Inter,sans-serif;">
        <strong>${faIcon(info.icon)} ${esc(lane.driver)}</strong><br/>
        <span style="font-size:12px;color:#475569;">${esc(lane.route)}</span><br/>
        <span style="display:inline-block;margin-top:4px;padding:2px 7px;border-radius:99px;background:#eff6ff;color:#1d4ed8;font-size:11px;font-weight:700;">Open ID ${esc(lane.plate || '—')}</span>
        ${lane.photo ? `<img src="${esc(lane.photo)}" style="width:100%;max-height:120px;object-fit:cover;border-radius:8px;margin-top:6px;cursor:zoom-in;" onclick="window.__gr.openLaneImage('${id}')" />` : ''}
        <div style="margin-top:6px;display:flex;gap:6px;flex-wrap:wrap;">
          <button onclick="window.__gr.trackLane('${id}')" style="background:#2563eb;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:11px;cursor:pointer;">Track Route</button>
          <button onclick="window.__gr.chatWithLane('${id}')" style="background:#0ea5e9;color:#fff;border:none;border-radius:6px;padding:4px 8px;font-size:11px;cursor:pointer;">Chat Host</button>
        </div>
      </div>`);
    laneMarkers.push(m);
  });
}

function renderRtcMarkers(st) {
  if (!map) return;
  const L = window.L;
  rtcMarkers.forEach((m) => map.removeLayer(m));
  rtcMarkers = [];
  if (!st.showRtcBuses) return;
  const replayMode = !!st.replay?.active;
  const buses = replayMode
    ? (getSnapshotAt(st.replay.ts)?.buses || [])
    : (Array.isArray(st.rtcBuses) ? st.rtcBuses : []);
  const votes = st.busOccVotes || {};
  const myBuses = st.myBuses || [];
  const liveTrack = st.liveTrack || null;
  buses.forEach((b) => {
    if (!isValidLatLng(Number(b.lat), Number(b.lon))) return;
    const reg = String(b.bus || 'BUS');
    const route = String(b.route || 'RTC');
    const matched = myBuses.some((n) => {
      const r = route.toUpperCase().replace(/[^A-Z0-9]/g, '');
      const n2 = String(n || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
      return !!n2 && (r === n2 || r.startsWith(n2));
    });
    const liveTracked = !!liveTrack && (
      (!liveTrack.bus || liveTrack.bus === reg) && (!liveTrack.route || liveTrack.route === route)
      || (liveTrack.route && liveTrack.route === route)
    );
    const occ = votes[reg] || 'none';
    const color = OCC_COLORS[occ] || OCC_COLORS.none;
    const deg = Math.round(Number(b.bearing) || 0);
    const moving = Number(b.speed_kmh || 0) > 3;
    const fixTxt = b.fix_age_s != null ? `${Math.round(b.fix_age_s)}s ago` : 'live';
    const spdTxt = b.speed_kmh != null ? `${Math.round(b.speed_kmh)} km/h` : 'moving';
    const icon = L.divIcon({
      className: '',
      html: `<div class="bus-pin${matched ? ' tracked' : ''}${liveTracked ? ' live-tracked' : ''}">
        ${liveTracked ? '<span class="bus-track-ring"></span>' : ''}
        <span class="bus-pin-veh${moving ? ' moving' : ''}" style="color:${color};transform:rotate(${deg}deg);">${TOP_BUS_SVG}</span>
        <span class="bus-pin-no">${esc(route)}${matched ? ' <i class="fa-solid fa-star"></i>' : ''}${liveTracked ? ' <i class="fa-solid fa-location-crosshairs"></i>' : ''}</span>
      </div>`,
      iconSize: [44, 48],
      iconAnchor: [22, 24],
    });
    const m = L.marker([Number(b.lat), Number(b.lon)], { icon }).addTo(map);
    const regSafe = esc(reg.replace(/'/g, ''));
    const routeSafe = esc(route.replace(/'/g, ''));
    m.bindPopup(`
      <div style="min-width:190px;font-family:Inter,sans-serif;">
        <strong>${faIcon('bus-simple')} ${esc(route)} · ${esc(reg)}</strong><br/>
        <span style="font-size:12px;color:#475569;">${esc(spdTxt)} · GPS ${esc(fixTxt)}</span>
        <div style="display:flex;gap:4px;margin-top:8px;flex-wrap:wrap;">
          <button class="occ-chip ${occ === 'seats' ? 'active' : ''}" onclick="window.__gr.voteBusOcc('${regSafe}','seats')">Seats</button>
          <button class="occ-chip ${occ === 'busy' ? 'active' : ''}" onclick="window.__gr.voteBusOcc('${regSafe}','busy')">Busy</button>
          <button class="occ-chip ${occ === 'full' ? 'active' : ''}" onclick="window.__gr.voteBusOcc('${regSafe}','full')">Full</button>
        </div>
        <div style="display:flex;gap:6px;margin-top:8px;flex-wrap:wrap;">
          <button onclick="window.__gr.trackBusRoute('${routeSafe}','${regSafe}')" style="background:#2563eb;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:11px;cursor:pointer;">Follow live</button>
          <button onclick="window.__gr.trackCoords(${Number(b.lat)},${Number(b.lon)},'RTC ${routeSafe} (${regSafe})')" style="background:#0ea5e9;color:#fff;border:none;border-radius:6px;padding:5px 8px;font-size:11px;cursor:pointer;">Route to bus</button>
        </div>
      </div>`);
    rtcMarkers.push(m);
  });
}

function renderSnapMarkers(snaps, showSnaps) {
  if (!map) return;
  const L = window.L;
  snapMarkers.forEach((m) => map.removeLayer(m));
  snapMarkers = [];
  if (!showSnaps) return;
  const now = Date.now();
  (snaps || []).forEach((raw) => {
    const s = raw || {};
    const lat = Number(s.lat), lng = Number(s.lng);
    if (!isValidLatLng(lat, lng)) return;
    const images = Array.isArray(s.images) && s.images.length ? s.images : (s.img ? [s.img] : []);
    if (!images.length) return;
    const safe = String(s.id || '').replace(/[^\w-]/g, '');
    const expired = !!s.archived || isSnapExpired(s, now);
    if (expired) {
      const archivedAt = Number(s.archivedAt) || (Number(s.ts) + snapTtlMs(s));
      // Keep coloured dots for a week after archiving; older ones disappear.
      if ((now - archivedAt) > SNAP_DOT_RETENTION_MS) return;
      const color = snapDotColor(s.category);
      const icon = L.divIcon({
        className: '',
        html: `<div class="snap-dot-wrap"><span class="snap-dot" style="background:${esc(color)};box-shadow:0 0 0 4px ${esc(color)}33, 0 2px 8px rgba(0,0,0,.35);"></span></div>`,
        iconSize: [20, 20],
        iconAnchor: [10, 10],
      });
      const m = L.marker([lat, lng], { icon, zIndexOffset: 520 }).addTo(map);
      const expiredLabel = fmtAgo(archivedAt);
      m.bindPopup(`
        <div style="min-width:180px;font-family:Inter,sans-serif;">
          <strong>${esc(s.category || 'Snap')} · ${esc(s.caption || s.author || 'Rider')}</strong><br/>
          <span style="font-size:12px;color:#64748b;">Expired ${esc(expiredLabel)} · archived in Hive</span>
          <div style="margin-top:8px;">
            <button onclick="window.__gr.openHiveSnap('${safe}')" style="background:#2563eb;color:#fff;border:none;border-radius:7px;padding:5px 9px;font-size:11px;font-weight:600;cursor:pointer;">Open in Hive</button>
          </div>
        </div>`);
      snapMarkers.push(m);
      return;
    }
    // Active snaps (<24 h): tiny hovering photo thumbnail; expands on hover.
    const icon = L.divIcon({
      className: '',
      html: `<div class="snap-hover-pin" title="${esc(s.caption || s.category || 'Snap')}">
        <div class="snap-hover-frame">
          <img src="${esc(images[0])}" alt="Snap" loading="lazy" />
          ${images.length > 1 ? `<span class="snap-hover-count">${images.length}</span>` : ''}
        </div>
        <span class="snap-hover-cap">${esc(s.category || 'Snap')}</span>
      </div>`,
      iconSize: [42, 48],
      iconAnchor: [21, 24],
    });
    const m = L.marker([lat, lng], { icon, zIndexOffset: 650 }).addTo(map);
    m.on('click', () => { if (window.__gr?.openSnapViewer) window.__gr.openSnapViewer(safe); });
    snapMarkers.push(m);
  });
}

/** Centres the map on the currently followed live bus (if any). */
export function focusLiveTrack(fly = true) {
  const st = store.getState();
  const lt = st.liveTrack;
  if (!lt || !map) return false;
  const buses = Array.isArray(st.rtcBuses) ? st.rtcBuses : [];
  const bus = buses.find((b) => (lt.bus && b.bus === lt.bus) || (lt.route && b.route === lt.route));
  if (!bus || !isValidLatLng(Number(bus.lat), Number(bus.lon))) return false;
  map.invalidateSize();
  if (fly) map.flyTo([Number(bus.lat), Number(bus.lon)], 16, { duration: 0.7 });
  else map.panTo([Number(bus.lat), Number(bus.lon)]);
  return true;
}

export function stopLiveTrack() {
  store.set({ liveTrack: null });
}

function renderPeerMarkers(footprints) {
  if (!map) return;
  const L = window.L;
  const seen = new Set();
  Object.entries(footprints).forEach(([peerId, f]) => {
    const lat = Number(f.lat), lng = Number(f.lng);
    if (!isValidLatLng(lat, lng)) return;
    seen.add(peerId);
    let m = peerMarkers.get(peerId);
    if (!m) {
      const icon = L.divIcon({
        className: '',
        html: `<div style="background:#0f172a;color:#fff;border:2px solid #06b6d4;border-radius:99px;padding:2px 7px;font-size:11px;font-weight:700;box-shadow:0 2px 8px rgba(0,0,0,0.3);white-space:nowrap;">${faIcon(PEER_ICON)} ${esc(f.name || 'Peer')}</div>`,
        iconSize: [70, 22],
        iconAnchor: [35, 11],
      });
      m = L.marker([lat, lng], { icon, zIndexOffset: 800 }).addTo(map);
      peerMarkers.set(peerId, m);
    } else {
      m.setLatLng([lat, lng]);
    }
  });
  Array.from(peerMarkers.keys()).forEach((peerId) => {
    if (seen.has(peerId)) return;
    const m = peerMarkers.get(peerId);
    if (m) map.removeLayer(m);
    peerMarkers.delete(peerId);
  });
}

/* ---------- Nearby OSM POIs via Overpass (keyless) ---------- */
export async function loadNearbyPois() {
  if (!map) return;
  const L = window.L;
  const c = map.getCenter();
  showToast('Scanning nearby stands, fuel, ATMs & pharmacies...');
  try {
    const q = `[out:json][timeout:10];(node["amenity"~"fuel|atm|pharmacy|bus_station|taxi"](around:1500,${c.lat},${c.lng}););out body 25;`;
    const res = await fetch('https://overpass-api.de/api/interpreter', { method: 'POST', body: q });
    const data = await res.json();
    poiMarkers.forEach((m) => map.removeLayer(m));
    poiMarkers = [];
    (data.elements || []).forEach((el) => {
      if (!isValidLatLng(el.lat, el.lon)) return;
      const am = el.tags?.amenity || 'place';
      const iconName = POI_ICON_MAP[am] || 'location-dot';
      const name = el.tags?.name || am.replace('_', ' ');
      const icon = L.divIcon({
        className: '',
        html: `<div style="background:var(--surface);border:1.5px solid var(--accent);border-radius:99px;padding:2px 6px;font-size:12px;box-shadow:0 2px 6px rgba(0,0,0,0.2);">${faIcon(iconName, 'var(--primary)')}</div>`,
        iconSize: [28, 24],
        iconAnchor: [14, 12],
      });
      const m = L.marker([el.lat, el.lon], { icon }).addTo(map);
      m.bindPopup(`<strong>${faIcon(iconName)} ${esc(name)}</strong><br/><span style="font-size:11px;color:#64748b;">${esc(am)}</span>`);
      poiMarkers.push(m);
    });
  } catch (e) {
    showToast('Nearby scan unavailable right now', 'warn');
  }
}

export function clearNearbyPois() {
  if (!map) return;
  poiMarkers.forEach((m) => map.removeLayer(m));
  poiMarkers = [];
}

/* ---------- OSRM route tracking / preview ---------- */
export async function trackCoords(lat, lng, title, extra = '') {
  const la = Number(lat), lo = Number(lng);
  if (!isValidLatLng(la, lo)) return;
  const { switchTab } = await import('../../app/navigation.js');
  switchTab('map');
  store.set({ track: { open: true, title: String(title || 'Tracking'), meta: 'Fetching OSRM driving route...' } });
  const st = store.getState();
  try {
    const url = `https://router.project-osrm.org/route/v1/driving/${st.coords.lng},${st.coords.lat};${lo},${la}?overview=full&geometries=geojson`;
    const res = await fetch(url);
    const data = await res.json();
    if (data.routes && data.routes[0]) {
      const route = data.routes[0];
      const coords = route.geometry.coordinates
        .map((c) => [Number(c[1]), Number(c[0])])
        .filter(([a, b]) => isValidLatLng(a, b));
      if (coords.length && map) {
        const L = window.L;
        if (trackLine) map.removeLayer(trackLine);
        trackLine = L.polyline(coords, { color: '#00b88a', weight: 5, dashArray: '8, 8' }).addTo(map);
        if (mapHasSize()) map.fitBounds(trackLine.getBounds(), { padding: [60, 60] });
      }
      const km = (route.distance / 1000).toFixed(1);
      const mins = Math.max(1, Math.round(route.duration / 60));
      const meta = `${km} km · ~${mins} min away${extra ? ' · ' + extra : ''}`;
      store.set({ track: { open: true, title: String(title || 'Tracking'), meta } });
    } else {
      store.set({ track: { open: true, title: String(title || 'Tracking'), meta: 'Route preview unavailable offline' } });
    }
  } catch (e) {
    store.set({ track: { open: true, title: String(title || 'Tracking'), meta: 'Route preview unavailable offline' } });
  }
}

export function stopTracking() {
  if (map && trackLine) { map.removeLayer(trackLine); trackLine = null; }
  store.set({ track: { open: false, title: '', meta: '' } });
}

export function refreshMapAll() {
  if (map) {
    map.invalidateSize();
    lastState = null;
    renderFromState(store.getState(), true);
  }
  showToast('Map refreshed ✓');
}

export { haversineM, normalizeVehicle };
