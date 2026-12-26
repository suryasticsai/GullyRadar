import { useSyncExternalStore } from 'react';
import { readJSON, readText, writeJSON } from '../utils/storage.js';
import { normalizePost, normalizeProfile, normalizeSnap } from '../utils/models.js';
import { normalizeVehicle } from '../utils/vehicle.js';

function loadInitial() {
  const profile = normalizeProfile(readJSON('gr_profile', {}));
  profile.vehicle = normalizeVehicle(profile.vehicle);
  let lanes = readJSON('gr_lanes', []);
  if (!Array.isArray(lanes)) lanes = [];
  lanes = lanes.map((l) => ({
    ...l,
    plate: normalizeVehicle(l.plate) || l.plate || '',
    photo: l.photo || '',
    notes: l.notes || '',
    tags: Array.isArray(l.tags) ? l.tags : [],
  }));
  let posts = readJSON('gr_posts', []);
  if (!Array.isArray(posts)) posts = [];
  posts = posts.map(normalizePost);
  let messages = readJSON('gr_messages', []);
  if (!Array.isArray(messages)) messages = [];
  let snaps = readJSON('gr_snaps', []);
  if (!Array.isArray(snaps)) snaps = [];
  snaps = snaps.map(normalizeSnap);
  let myBuses = readJSON('gr_my_buses', []);
  if (!Array.isArray(myBuses)) myBuses = [];
  myBuses = myBuses.map((n) => String(n).replace(/[^\w-]/g, '')).filter(Boolean);
  let notifications = readJSON('gr_notifications', []);
  if (!Array.isArray(notifications)) notifications = [];
  return {
    activeTab: 'map',
    theme: readText('gr_theme', 'light'),
    mapTheme: readText('gr_map_theme', 'bright'),
    authUser: readJSON('gr_session', null),
    profile,
    ghost: readText('gr_ghost') === 'true',
    notificationsEnabled: readText('gr_notif_enabled') !== 'false',
    autoFollow: readText('gr_autofollow') === 'true',
    coords: { lat: 17.385, lng: 78.4867, accuracy: 0, source: 'hyderabad' },
    gpsText: 'Locating…',
    gpsClass: '',
    geoDenied: false,
    filter: 'live',
    tapPinMode: false,
    showRtcBuses: false,
    showNearbyPois: false,
    showSnaps: true,
    busOccVotes: readJSON('gr_bus_occ', {}) || {},
    myBuses,
    snaps,
    lanes,
    posts,
    messages,
    chatPeer: '',
    guestPeerId: '',
    forceGuestPeer: false,
    peerId: '',
    peerReady: false,
    peerLabels: {},
    activePeerIds: [],
    incomingCall: null,
    notifications,
    rtcBuses: [],
    rtcBusCache: { at: 0, list: [] },
    raginaSheet: null,
    raginaPulseAt: 0,
    aiThread: [],
    aiProactive: [],
    lastAiQuery: '',
    lastAiPlace: null,
    liveTrack: null,
    replay: { active: false, ts: 0, playing: false },
    busHistoryMeta: { from: 0, to: 0, count: 0 },
    snapArm: false,
    viewedStories: readJSON('gr_status_seen', []),
    meter: { open: false, running: false, rate: 12, km: 0, secs: 0, startAt: null, lastCoords: null },
    track: { open: false, title: '', meta: '' },
    mapUi: { bearing: 0, zoomIn: true, zoomOut: true },
    search: { q: '', results: [], open: false, loading: false },
    modal: null,
    toasts: [],
    backend: { testing: false, message: '', online: false },
    yamlBadge: readText('gr_gh_token') ? 'YAML Read + Write ✓' : 'YAML Read-Only',
    meshStatus: 'Ready',
    bleResults: '',
    peerFootprints: {},
    pwaInstallAvailable: false,
    online: typeof navigator !== 'undefined' ? navigator.onLine !== false : true,
    geohash: '',
    lastAiNav: null,
    chatTargetInput: '',
    mapHintSeen: false,
    backendMsgSince: Number(readText('gr_backend_msg_since', '0')) || 0,
    userCoordsSource: 'hyderabad',
    splash: true,
    activeCallPeer: '',
  };
}

let state = loadInitial();
const listeners = new Set();

export const store = {
  get state() { return state; },
  getState() { return state; },
  set(patch) {
    const next = typeof patch === 'function' ? patch(state) : patch;
    state = { ...state, ...next };
    listeners.forEach((fn) => fn());
    return state;
  },
  commit() {
    state = { ...state };
    listeners.forEach((fn) => fn());
    return state;
  },
  subscribe(fn) {
    listeners.add(fn);
    return () => listeners.delete(fn);
  },
};

export function useStore() {
  return useSyncExternalStore(store.subscribe, store.getState, store.getState);
}

export function persistPosts() {
  try { writeJSON('gr_posts', store.state.posts); }
  catch { /* storage full */ }
}
export function persistLanes() {
  try { writeJSON('gr_lanes', store.state.lanes); }
  catch { /* storage full */ }
}
export function persistSnaps() {
  const snaps = store.state.snaps || [];
  // Keep the newest snaps; if storage is tight, drop the oldest archived ones.
  try {
    if (!writeJSON('gr_snaps', snaps)) throw new Error('quota');
    return true;
  } catch {
    const trimmed = snaps.slice(0, 16);
    const ok = writeJSON('gr_snaps', trimmed);
    if (ok) store.set({ snaps: trimmed });
    return ok;
  }
}
