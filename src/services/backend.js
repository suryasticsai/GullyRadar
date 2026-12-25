import { store } from '../app/store.js';
import { logEvent, pushNotification, showToast } from '../app/ui.js';
import { appsScriptUrl, backendGet, backendPost } from './api.js';
import { getPeer, appendMessage } from './peer.js';
import { normalizePost } from '../utils/models.js';
import { displayVehicle, myVehicle, normalizeVehicle, peerIdForVehicle } from '../utils/vehicle.js';
import { persistLanes, persistPosts } from '../app/store.js';
import { readText, writeText } from '../utils/storage.js';

let backendMsgTimer = null;

export async function registerVehicleWithBackend() {
  if (!appsScriptUrl()) return;
  const st = store.getState();
  if (!st.authUser || !myVehicle(st.profile)) return;
  const p = getPeer();
  const res = await backendPost({
    action: 'registerVehicle',
    vehicle: myVehicle(st.profile),
    name: st.profile.name,
    peerId: p?.id || '',
    lat: st.coords.lat,
    lng: st.coords.lng,
  });
  if (res && res.ok) {
    logEvent(`Vehicle open ID registered: ${myVehicle(st.profile)}`, 'success');
    store.set({ backend: { ...(store.getState().backend || {}), online: true } });
  }
}

export async function syncBackendMessages(manual = false) {
  const st = store.getState();
  if (!appsScriptUrl() || !st.authUser || !myVehicle(st.profile)) {
    if (manual) showToast('Sign in with a vehicle number and connect the open backend first', 'warn');
    return;
  }
  const since = Number(readText('gr_backend_msg_since', '0')) || 0;
  const data = await backendGet('messages', { vehicle: myVehicle(st.profile), since: String(since) });
  if (!data || !Array.isArray(data.messages)) return;
  let added = 0;
  let maxTs = since;
  for (const m of data.messages) {
    const ts = Number(m.ts) || Date.now();
    if (ts > maxTs) maxTs = ts;
    const cur = store.getState();
    if (normalizeVehicle(m.fromVehicle) === myVehicle(cur.profile)) continue;
    const from = m.from || displayVehicle(m.fromVehicle);
    const dupe = cur.messages.some((x) =>
      (m.id && x.mid === m.id) ||
      (x.from === from && x.text === m.text && Math.abs((Number(x.ts) || 0) - ts) < 60000));
    if (dupe) continue;
    appendMessage(from, m.text || '', false, m.fileUrl || '', '', peerIdForVehicle(myVehicle(cur.profile)), normalizeVehicle(m.fromVehicle), ts, m.id || '');
    added++;
  }
  if (maxTs > since) {
    writeText('gr_backend_msg_since', String(maxTs));
    store.set({ backendMsgSince: maxTs });
  }
  if (added) {
    showToast(`${added} new vehicle-chat message${added > 1 ? 's' : ''}`, 'info');
    pushNotification('New vehicle-chat message', 'bi-chat-dots');
  }
  if (manual) showToast(added ? `${added} new message(s)` : 'No new messages', 'info');
}

export function backendPostToLocal(r) {
  const st = store.getState();
  const created = r.createdAt ? new Date(r.createdAt) : new Date();
  return normalizePost({
    id: r.id,
    author: r.createdBy || 'Rider',
    title: r.title || '',
    body: r.body || '',
    tag: r.tag || 'Community',
    img: r.mediaUrl || '',
    time: created.toLocaleString([], { month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' }),
    ts: created.getTime(),
    likes: Number(r.likes || 0),
    likedBy: [],
    comments: [],
    allowComments: true,
    lat: r.lat === '' || r.lat == null ? null : Number(r.lat),
    lng: r.lng === '' || r.lng == null ? null : Number(r.lng),
    expiresAt: Number(r.expiresAt || 0),
    mine: r.createdBy === st.profile.name,
  });
}

export function backendRideToLocal(r) {
  const st = store.getState();
  const created = r.createdAt ? new Date(r.createdAt) : new Date();
  const plate = normalizeVehicle(r.plate);
  const tags = Array.isArray(r.tags) ? r.tags : (r.tags ? String(r.tags).split(',').map((s) => s.trim()).filter(Boolean) : []);
  return {
    id: r.id,
    driver: r.driver || 'Rider',
    driverPhoto: '',
    plate,
    vehicle: r.vehicle || 'Car',
    route: r.route || '',
    seats: Number(r.seats || 1),
    maxSeats: Number(r.maxSeats || r.seats || 1),
    time: r.time || 'Now',
    fare: Number(r.fare || 0),
    notes: r.notes || '',
    tags,
    photo: r.photo || '',
    lat: Number(r.lat) || st.coords.lat,
    lng: Number(r.lng) || st.coords.lng,
    live: true,
    mine: r.driver === st.profile.name,
    peerId: r.peerId || peerIdForVehicle(plate),
    ts: created.getTime(),
  };
}

export async function syncBackendFeed(manual = false) {
  if (!appsScriptUrl()) {
    if (manual) showToast('Paste the open Apps Script URL first', 'warn');
    return;
  }
  const [posts, lanes] = await Promise.all([backendGet('posts'), backendGet('lanes')]);
  let changed = false;
  let added = 0;
  const st = store.getState();
  let nextPosts = st.posts.slice();
  let nextLanes = st.lanes.slice();
  if (Array.isArray(posts)) {
    posts.forEach((r) => {
      if (!r || !r.id || nextPosts.some((p) => p.id === r.id)) return;
      nextPosts.push(backendPostToLocal(r));
      changed = true;
      added++;
    });
  }
  if (Array.isArray(lanes)) {
    lanes.forEach((r) => {
      if (!r || !r.id || nextLanes.some((l) => l.id === r.id)) return;
      nextLanes.push(backendRideToLocal(r));
      changed = true;
      added++;
    });
  }
  if (changed) {
    store.set({ posts: nextPosts, lanes: nextLanes });
    persistPosts();
    persistLanes();
    if (store.getState().authUser) showToast(`${added} new item${added > 1 ? 's' : ''} synced from open backend`, 'info');
  }
  const online = !!(posts || lanes);
  if (online) store.set({ backend: { ...(store.getState().backend || {}), online: true, message: '' } });
  if (manual) showToast(online ? 'Open backend synced ✓' : 'Could not reach open backend', online ? 'success' : 'warn');
}

export function stopBackendSync() {
  if (backendMsgTimer) { clearInterval(backendMsgTimer); backendMsgTimer = null; }
}

export function startBackendSync() {
  stopBackendSync();
  if (!appsScriptUrl()) return;
  const tick = () => {
    const st = store.getState();
    if (st.authUser && myVehicle(st.profile)) syncBackendMessages(false);
  };
  setTimeout(() => {
    registerVehicleWithBackend();
    syncBackendFeed(false);
    tick();
  }, 900);
  backendMsgTimer = setInterval(() => {
    if (!appsScriptUrl()) return;
    syncBackendFeed(false);
    tick();
  }, 15000);
}

export async function pushToBackend(action, payload) {
  if (action === 'post_lane') {
    // peer broadcast is handled by callers if they have the connection registry.
    const { broadcast } = await import('./peer.js');
    broadcast({ type: 'gr-sync-lane', lane: payload });
  }
  if (!appsScriptUrl()) return;
  const st = store.getState();
  if (action === 'post_hive' && payload) {
    await backendPost({
      action: 'post_hive',
      id: payload.id,
      title: payload.title,
      body: payload.body,
      tag: payload.tag,
      mediaUrl: payload.img || payload.mediaUrl || '',
      createdBy: payload.author,
      lat: payload.lat == null ? '' : payload.lat,
      lng: payload.lng == null ? '' : payload.lng,
      expiresAt: payload.expiresAt || 0,
      vehicle: myVehicle(st.profile),
      likes: payload.likes || 0,
    });
  } else if (action === 'post_lane' && payload) {
    await backendPost({
      action: 'post_lane',
      id: payload.id,
      driver: payload.driver,
      plate: normalizeVehicle(payload.plate),
      vehicle: payload.vehicle,
      route: payload.route,
      seats: payload.seats,
      maxSeats: payload.maxSeats,
      time: payload.time,
      fare: payload.fare,
      notes: payload.notes,
      tags: payload.tags,
      photo: payload.photo,
      lat: payload.lat,
      lng: payload.lng,
      status: 'open',
      peerId: payload.peerId,
    });
  } else if (action === 'like_post' && payload) {
    await backendPost({ action: 'like_post', id: payload.id, vehicle: myVehicle(st.profile) });
  } else if (action === 'comment_post' && payload) {
    await backendPost({ action: 'comment_post', id: payload.id, comment: payload.comment, vehicle: myVehicle(st.profile) });
  }
}
