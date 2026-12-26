import { store } from '../app/store.js';
import { switchTab } from '../app/navigation.js';
import { burstStars, logEvent, openModal, pushNotification, showProgress, showToast } from '../app/ui.js';
import { appsScriptUrl, backendFetchJson, uploadImageToDrive } from './api.js';
import { registerVehicleWithBackend, startBackendSync } from './backend.js';
import { initPeer, reconnectPeer } from './peer.js';
import { cropSquareImage, renderAdjustedPhoto } from '../utils/image.js';
import { loadUsers, normalizeProfile, saveUsers } from '../utils/models.js';
import { myVehicle, normalizeVehicle, peerIdForVehicle } from '../utils/vehicle.js';
import { readJSON, readText, removeKey, writeJSON, writeText } from '../utils/storage.js';

export const THEMES = ['light', 'dark', 'space'];

function tileCoords(lat, lng, z) {
  const n = 2 ** z;
  const x = Math.floor(((Number(lng) + 180) / 360) * n);
  const rad = (Number(lat) * Math.PI) / 180;
  const y = Math.floor(((1 - Math.log(Math.tan(rad) + 1 / Math.cos(rad)) / Math.PI) / 2) * n);
  return { x, y, n };
}

/**
 * Downloads map tiles around the rider (z14 3x3 + z15 5x5) and the YAML feed
 * into the service-worker runtime cache via a CACHE_URLS message, so the
 * neighbourhood still renders with no network.
 */
export async function downloadAreaPack(origin = null) {
  const st = store.getState();
  const c = st.coords || { lat: 17.385, lng: 78.4867 };
  if (!navigator.serviceWorker?.controller) {
    showToast('Install/open the PWA first so offline packs can be cached', 'warn');
    return false;
  }
  const hosts = ['a', 'b', 'c'];
  const urls = [];
  [[14, 1], [15, 2]].forEach(([z, spread]) => {
    const { x, y, n } = tileCoords(c.lat, c.lng, z);
    for (let dx = -spread; dx <= spread; dx++) {
      for (let dy = -spread; dy <= spread; dy++) {
        const tx = ((x + dx) % n + n) % n;
        const ty = Math.max(0, Math.min(n - 1, y + dy));
        urls.push(`https://${hosts[Math.abs(dx + dy) % 3]}.tile.openstreetmap.org/${z}/${tx}/${ty}.png`);
      }
    }
  });
  try { urls.push(new URL('data/db.yml', location.href).href); } catch { /* ignore */ }
  const progress = showProgress('Downloading offline area pack');
  progress.update(25, `Caching ${urls.length} tiles around you…`);
  const result = await new Promise((resolve) => {
    let done = false;
    const finish = (v) => { if (!done) { done = true; resolve(v); } };
    try {
      const channel = new MessageChannel();
      channel.port1.onmessage = (e) => finish(e.data || {});
      navigator.serviceWorker.controller.postMessage({ type: 'CACHE_URLS', urls }, [channel.port2]);
      setTimeout(() => finish({ ok: -1 }), 25000);
    } catch { finish({ ok: -1 }); }
  });
  if (result.ok >= 0) {
    progress.done(`Offline pack ready ✓ ${result.ok}/${urls.length} tiles cached`);
    burstStars(origin);
    pushNotification(`Offline area pack cached (${result.ok} tiles)`, 'bi-map');
    return true;
  }
  progress.update(100, 'Service worker did not answer — try again after reopening the app');
  showToast('Offline pack failed — reopen the installed app and retry', 'warn');
  return false;
}

export function applyTheme(theme) {
  const next = THEMES.includes(theme) ? theme : 'light';
  writeText('gr_theme', next);
  if (typeof document !== 'undefined') document.documentElement.setAttribute('data-theme', next);
  store.set({ theme: next });
  return next;
}

export function toggleTheme() {
  const cur = store.getState().theme;
  const idx = THEMES.indexOf(cur);
  const next = THEMES[(idx + 1) % THEMES.length];
  applyTheme(next);
  showToast(next === 'space' ? 'Space theme on — orbit engaged ✦' : `${next === 'dark' ? 'Dark' : 'Light'} theme on`, 'info');
}

export function openAuthModal(mode = 'login') {
  store.set({ modal: { type: 'auth', data: { mode } } });
}

export function submitAuth({ mode = 'login', handle, pin, name, vehicle }) {
  const cleanHandle = String(handle || '').trim().toLowerCase();
  const cleanPin = String(pin || '').trim();
  if (!cleanHandle || !cleanPin) { showToast('Enter your handle and PIN', 'warn'); return false; }
  const users = loadUsers() || {};
  const st = store.getState();
  let session = null;

  if (mode === 'signup') {
    const veh = normalizeVehicle(String(vehicle || '').trim() || st.profile.vehicle);
    if (!veh) { showToast('Vehicle registration number is required — it is your open chat ID', 'warn'); return false; }
    const displayName = String(name || '').trim() || cleanHandle;
    users[cleanHandle] = {
      handle: cleanHandle, name: displayName, vehicle: veh, pin: cleanPin,
      photo: st.profile.photo || '', bio: st.profile.bio || '', phone: st.profile.phone || '',
    };
    saveUsers(users);
    session = { handle: cleanHandle, name: displayName, vehicle: veh };
  } else {
    const u = users[cleanHandle];
    if (!u || u.pin !== cleanPin) { showToast('Invalid handle or PIN (use Sign Up if new)', 'var(--danger)'); return false; }
    session = { handle: u.handle, name: u.name, vehicle: normalizeVehicle(u.vehicle) || myVehicle(st.profile) };
    if (u.photo) st.profile.photo = u.photo;
    if (u.bio) st.profile.bio = u.bio;
    if (u.phone) st.profile.phone = u.phone;
  }

  const profile = normalizeProfile({ ...st.profile, name: session.name, vehicle: session.vehicle });
  writeJSON('gr_session', session);
  writeJSON('gr_profile', profile);
  store.set({ authUser: session, profile, modal: null });
  reconnectPeer();
  startBackendSync();
  showToast(`Welcome, ${session.name} ✓ ${session.vehicle ? '· Open ID ' + session.vehicle : ''}`);
  return true;
}

export function handleSettingsAuth() {
  const st = store.getState();
  if (st.authUser) {
    removeKey('gr_session');
    store.set({ authUser: null, chatPeer: '' });
    reconnectPeer();
    showToast('Signed out');
  } else {
    openAuthModal('login');
  }
}

export async function shareInviteLink() {
  const st = store.getState();
  const pid = st.peerId ? `?join=${encodeURIComponent(st.peerId)}` : '';
  const url = `${location.origin}${location.pathname}${pid}`;
  if (navigator.share) {
    try { await navigator.share({ title: 'Join me on GullyRadar', text: 'Track live Hyderabad rides & chat P2P:', url }); return; } catch { /* cancelled */ }
  }
  try { await navigator.clipboard.writeText(url); } catch { /* ignore */ }
  showToast('Invite link copied ✓');
}

export function setNotificationsEnabled(v) {
  writeText('gr_notif_enabled', String(!!v));
  store.set({ notificationsEnabled: !!v });
  showToast(v ? 'Notifications on' : 'Notifications muted', 'info');
}

export function setAutoFollow(v, silent = false) {
  const next = !!v;
  writeText('gr_autofollow', String(next));
  store.set({ autoFollow: next });
  import('../components/map/mapController.js').then(({ recenterMap }) => {
    if (next) {
      recenterMap();
      if (!silent) showToast('Follow mode on — map tracks your pin', 'info');
    } else if (!silent) {
      showToast('Follow mode off — explore freely, tap Locate to return', 'info');
    }
  }).catch(() => {});
}

export function clearLocalData() {
  removeKey('gr_lanes');
  removeKey('gr_posts');
  removeKey('gr_messages');
  removeKey('gr_snaps');
  store.set({ lanes: [], posts: [], messages: [], snaps: [] });
  showToast('Local data cleared ✓');
}

export function saveBackendSettings(url) {
  const clean = String(url || '').trim();
  if (clean && !/^https?:\/\//i.test(clean)) { showToast('Enter a valid https:// Web App URL', 'warn'); return false; }
  if (clean) writeText('gr_apps_url', clean); else removeKey('gr_apps_url');
  removeKey('gr_apps_key');
  store.set({
    backend: {
      ...(store.getState().backend || {}),
      message: clean ? 'Saved. Connecting to keyless backend…' : 'Open backend disconnected. P2P + local mode active.',
    },
  });
  startBackendSync();
  if (clean) {
    testBackendConnection(clean);
    import('./backend.js').then((m) => m.syncBackendFeed(true)).catch(() => {});
  }
  showToast(clean ? 'Keyless backend saved ✓' : 'Backend disconnected', 'success');
  pushNotification(clean ? 'Open backend connected (no API key)' : 'Open backend disconnected', 'bi-cloud-check');
  return true;
}

export function clearBackendSettings() {
  removeKey('gr_apps_url');
  removeKey('gr_apps_key');
  import('./backend.js').then((m) => m.stopBackendSync()).catch(() => {});
  store.set({
    backend: { ...(store.getState().backend || {}), message: 'Disconnected. Photos stay on this device and chat uses P2P only.', online: false },
  });
  showToast('Open backend disconnected');
}

export async function testBackendConnection(urlOverride = '') {
  const url = String(urlOverride || '').trim() || appsScriptUrl();
  if (!url) {
    store.set({ backend: { ...(store.getState().backend || {}), message: 'Add a Web App URL first.' } });
    return;
  }
  store.set({ backend: { ...(store.getState().backend || {}), message: 'Testing keyless backend…' } });
  try {
    const data = await backendFetchJson(url + (url.includes('?') ? '&' : '?') + 'action=ping&t=' + Date.now(), { cache: 'no-store' }, 10000);
    if (data && (data.ok || data.status === 'ok')) {
      store.set({
        backend: {
          online: true,
          message: `Connected ✓ Keyless backend v${data.version || 'ok'} — no API key required.`,
        },
      });
    } else {
      store.set({ backend: { ...(store.getState().backend || {}), message: `Response: ${JSON.stringify(data).slice(0, 120)}` } });
    }
  } catch (e) {
    store.set({ backend: { ...(store.getState().backend || {}), online: false, message: `Connection failed: ${e.message}` } });
  }
}

export function saveProfile(values) {
  const st = store.getState();
  const vehicle = normalizeVehicle(values.vehicle);
  if (!vehicle) { showToast('Vehicle registration number is required — it is your open chat ID', 'warn'); return false; }
  const oldIdentity = `${st.profile.name}|${myVehicle(st.profile)}`;
  const profile = normalizeProfile({
    ...st.profile,
    name: String(values.name || '').trim() || 'Rider',
    vehicle,
    upi: String(values.upi || '').trim(),
    sosPhone: String(values.sosPhone || '').trim(),
    bio: String(values.bio || '').trim(),
    phone: String(values.phone || '').trim(),
  });
  writeJSON('gr_profile', profile);
  let authUser = st.authUser;
  if (authUser) {
    authUser = { ...authUser, name: profile.name, vehicle };
    writeJSON('gr_session', authUser);
    const users = loadUsers() || {};
    if (users[authUser.handle]) {
      users[authUser.handle] = { ...users[authUser.handle], name: profile.name, vehicle };
      saveUsers(users);
    }
  }
  store.set({ profile, authUser });
  if (`${profile.name}|${myVehicle(profile)}` !== oldIdentity) {
    reconnectPeer();
    startBackendSync();
  }
  registerVehicleWithBackend();
  showToast('Profile saved ✓', 'success');
  pushNotification('Rider details updated', 'bi-person-check');
  return true;
}

export async function uploadProfilePhoto(file) {
  if (!file) return;
  const progress = showProgress('Updating profile photo');
  try {
    progress.update(30, 'Cropping square photo…');
    const dataUrl = await cropSquareImage(file, 400, 0.85);
    progress.update(65, 'Uploading photo…');
    const uploaded = await uploadImageToDrive(dataUrl, `profile-${Date.now()}.jpg`);
    const st = store.getState();
    const profile = { ...st.profile, photo: uploaded.url };
    writeJSON('gr_profile', profile);
    store.set({ profile });
    progress.done('Profile photo updated ✓');
  } catch (err) {
    progress.fail(err.message);
    showToast(err.message, 'error');
  }
}

/** Saves an adjusted profile photo (pan/zoom/rotate) as a square avatar. */
export async function saveProfilePhotoItem(item, origin = null) {
  if (!item || !(item.dataUrl || item.src)) { showToast('Add a photo first', 'warn'); return false; }
  const progress = showProgress('Updating profile photo');
  try {
    progress.update(28, 'Applying position & zoom…');
    const dataUrl = await renderAdjustedPhoto(item, { square: true, size: 400, quality: 0.85 });
    progress.update(62, 'Uploading photo…');
    const uploaded = await uploadImageToDrive(dataUrl, `profile-${Date.now()}.jpg`);
    const st = store.getState();
    const profile = { ...st.profile, photo: uploaded.url };
    writeJSON('gr_profile', profile);
    store.set({ profile });
    progress.done('Profile photo updated ✓');
    burstStars(origin);
    pushNotification('Your rider card photo is updated', 'bi-person-badge');
    return true;
  } catch (err) {
    progress.fail(err.message);
    showToast(err.message, 'error');
    return false;
  }
}

export async function copyMyOpenId() {
  const veh = myVehicle(store.getState().profile);
  if (!veh) {
    showToast('Set your vehicle registration number first', 'warn');
    switchTab('settings');
    return;
  }
  try {
    await navigator.clipboard.writeText(veh);
    showToast(`Copied open ID: ${veh} ✓`, 'success');
  } catch {
    showToast(`Your open ID is ${veh}`, 'info');
  }
}

export function toggleGhostMode(val) {
  const next = !!val;
  writeText('gr_ghost', String(next));
  store.set({ ghost: next });
  if (next) {
    store.set({ gpsText: 'Ghost Mode', gpsClass: 'error' });
    showToast('Ghost mode ON – you are hidden from peers', 'info');
    pushNotification('Ghost mode enabled – your location is hidden', 'bi-incognito');
  } else {
    showToast('Ghost mode OFF – you are visible again', 'success');
    import('./location.js').then((m) => m.requestGPS(true)).catch(() => {});
  }
}

export function bootIdentity() {
  const st = store.getState();
  if (!st.authUser) initPeer();
  else initPeer();
  // ensure a fresh guest id is generated when needed
  return peerIdForVehicle(myVehicle(st.profile));
}

export function getStoredProfile() {
  return normalizeProfile(readJSON('gr_profile', {}));
}
