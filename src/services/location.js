import { store } from '../app/store.js';
import { logEvent, showToast } from '../app/ui.js';
import { haversineM, isValidLatLng, safeId } from '../utils/format.js';
import { encodeGeohash } from '../utils/geohash.js';
import { broadcast } from './peer.js';
import { recenterMap, setTapPinHandler } from '../components/map/mapController.js';

let geoWatchId = null;

export function setGpsBadge(text, cls = '') {
  store.set({ gpsText: text, gpsClass: cls });
}

export function handleGeoDenied(msg = '') {
  logEvent(`GPS unavailable (${msg}) — using fallback area`, 'warn');
  setGpsBadge('Area Mode', 'error');
  const st = store.getState();
  store.set({ geoDenied: true, coords: { ...st.coords, accuracy: 0 }, userCoordsSource: 'fallback' });
}

export function updateUserLocation(lat, lng, acc = 0, source = 'gps') {
  const la = Number(lat), lo = Number(lng);
  const accuracy = Number.isFinite(Number(acc)) ? Number(acc) : 0;
  if (!isValidLatLng(la, lo)) return;
  const st = store.getState();
  const meter = st.meter || {};
  if (meter.running && meter.lastCoords && source === 'gps') {
    const dm = haversineM(meter.lastCoords.lat, meter.lastCoords.lng, la, lo);
    if (dm > 3 && dm < 500) {
      store.set({
        meter: { ...meter, km: Number(meter.km || 0) + dm / 1000, lastCoords: { lat: la, lng: lo } },
      });
    }
  } else if (meter.running && !meter.lastCoords) {
    store.set({ meter: { ...meter, lastCoords: { lat: la, lng: lo } } });
  }

  const ghost = store.getState().ghost;
  let gpsText = store.getState().gpsText;
  let gpsClass = store.getState().gpsClass;
  if (source === 'gps') {
    gpsText = ghost ? `Ghost · ±${Math.round(accuracy)}m` : `GPS ±${Math.round(accuracy)}m`;
    gpsClass = 'active';
  } else if (source === 'manual') {
    gpsText = 'Pinned';
    gpsClass = 'active';
  }

  store.set({
    coords: { lat: la, lng: lo, accuracy, source },
    userCoordsSource: source,
    geoDenied: false,
    gpsText,
    gpsClass,
    geohash: encodeGeohash(la, lo, 6),
  });

  if (!ghost && source === 'gps') {
    try {
      broadcast({ type: 'LOCATION', from: store.getState().profile.name, lat: la, lng: lo, ts: Date.now() });
    } catch { /* peer not ready */ }
  }
}

export function requestGPS(manualRetry = false) {
  if (typeof navigator === 'undefined' || !navigator.geolocation) {
    handleGeoDenied('Geolocation not supported');
    return;
  }
  if (geoWatchId != null) navigator.geolocation.clearWatch(geoWatchId);
  setGpsBadge(store.getState().ghost ? 'Ghost · locating…' : 'Locating…', '');
  geoWatchId = navigator.geolocation.watchPosition(
    (pos) => {
      store.set({ geoDenied: false });
      updateUserLocation(pos.coords.latitude, pos.coords.longitude, pos.coords.accuracy, 'gps');
      if (manualRetry) recenterMap();
    },
    (err) => handleGeoDenied(err.message),
    { enableHighAccuracy: true, maximumAge: 10000, timeout: 12000 },
  );
}

export function pinMyLocation(lat, lng) {
  updateUserLocation(lat, lng, 25, 'manual');
  showToast('Location pinned manually ✓');
}

export function initTapPin() {
  setTapPinHandler((lat, lng) => pinMyLocation(lat, lng));
}

export { safeId };
