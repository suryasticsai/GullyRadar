import { store, persistLanes, persistPosts } from '../app/store.js';
import { switchTab } from '../app/navigation.js';
import { logEvent, openModal, pushNotification, showProgress, showToast } from '../app/ui.js';
import { uploadImageToDrive } from './api.js';
import { compressSnapImage, cropSquareImage } from '../utils/image.js';
import { normalizePost } from '../utils/models.js';
import { displayVehicle, myVehicle, normalizeVehicle, peerIdForVehicle } from '../utils/vehicle.js';
import { trackCoords } from '../components/map/mapController.js';
import { pushToBackend } from './backend.js';
import { broadcast, connectToPeer, setPeerLabel } from './peer.js';

export function makePost({ title, body, tag = 'Community', img = '', allowComments = true, lat = null, lng = null, anon = false, expiryHours = 0 }) {
  const st = store.getState();
  return normalizePost({
    id: 'p-' + Date.now() + '-' + Math.random().toString(16).slice(2, 6),
    author: anon ? 'Anonymous' : st.profile.name,
    photo: anon ? '' : st.profile.photo,
    title, body, tag, img,
    likes: 0, likedBy: [], comments: [],
    allowComments, lat, lng,
    time: 'Just now',
    ts: Date.now(),
    expiresAt: expiryHours ? Date.now() + expiryHours * 3600000 : 0,
    mine: true,
  });
}

export async function submitNewLane(data, file) {
  const st = store.getState();
  if (!myVehicle(st.profile)) {
    showToast('Add your vehicle registration number first — it becomes the lane’s open chat ID', 'warn');
    store.set({ modal: null });
    switchTab('settings');
    return null;
  }
  const progress = showProgress('Publishing lane');
  try {
    let photo = '';
    if (file) {
      progress.update(20, 'Cropping square photo…');
      const dataUrl = await cropSquareImage(file, 512, 0.82);
      progress.update(55, 'Uploading photo…');
      const uploaded = await uploadImageToDrive(dataUrl, `lane-${Date.now()}.jpg`);
      photo = uploaded.url;
    }
    progress.update(75, 'Saving lane…');
    const lane = {
      id: 'lane-' + Date.now(),
      driver: st.profile.name,
      driverPhoto: st.profile.photo,
      plate: myVehicle(st.profile),
      vehicle: data.vehicle,
      route: data.route,
      seats: Number(data.seats),
      maxSeats: Number(data.seats),
      time: data.time || 'Leaving now',
      fare: Number(data.fare) || 0,
      notes: data.notes || '',
      tags: data.tags || [],
      photo,
      lat: st.coords.lat + (Math.random() - 0.5) * 0.008,
      lng: st.coords.lng + (Math.random() - 0.5) * 0.008,
      live: true,
      mine: true,
      peerId: peerIdForVehicle(myVehicle(st.profile)),
      ts: Date.now(),
    };
    const cur = store.getState();
    store.set({ lanes: [lane, ...cur.lanes] });
    persistLanes();

    if (data.toHive) {
      const post = makePost({
        title: `Lane: ${lane.route}`,
        body: `${lane.vehicle} · ${lane.seats} seats · ${lane.fare > 0 ? '₹' + lane.fare : 'Free'} · ${lane.time}${lane.notes ? '\n' + lane.notes : ''}`,
        tag: 'Meetup',
        img: lane.photo,
      });
      const st2 = store.getState();
      store.set({ posts: [post, ...st2.posts] });
      persistPosts();
      broadcast({ type: 'gr-sync-post', post });
      pushToBackend('post_hive', post);
    }

    store.set({ modal: null });
    progress.done('Lane published ✓');
    pushNotification('Your lane is live', 'bi-signpost-split');
    pushToBackend('post_lane', lane);
    return lane;
  } catch (err) {
    progress.fail(err.message);
    showToast(err.message, 'error');
    return null;
  }
}

export async function submitNewPost(data, file) {
  const progress = showProgress('Publishing post');
  try {
    let img = '';
    if (file) {
      progress.update(25, 'Cropping square photo…');
      const dataUrl = await cropSquareImage(file, 512, 0.82);
      progress.update(60, 'Uploading to Google Drive…');
      img = (await uploadImageToDrive(dataUrl, `hive-${Date.now()}.jpg`)).url;
    }
    progress.update(85, 'Saving post…');
    const st = store.getState();
    const post = makePost({
      title: data.title,
      body: data.body,
      tag: data.tag,
      img,
      allowComments: data.allowComments,
      lat: data.attachLocation ? st.coords.lat : null,
      lng: data.attachLocation ? st.coords.lng : null,
      anon: data.anon,
      expiryHours: Number(data.expiryHours) || 0,
    });
    store.set({ posts: [post, ...store.getState().posts] });
    persistPosts();
    broadcast({ type: 'gr-sync-post', post });
    pushToBackend('post_hive', post);
    store.set({ modal: null });
    progress.done('Posted to Hive ✓');
    pushNotification('Your Hive post is live', 'bi-chat-square-heart');
    return post;
  } catch (err) {
    progress.fail(err.message);
    showToast(err.message, 'error');
    return null;
  }
}

export async function submitMapSnap(data, file) {
  if (!file) return null;
  const progress = showProgress('Pinning snap');
  try {
    progress.update(30, 'Compressing photo…');
    const dataUrl = await compressSnapImage(file);
    progress.update(70, 'Saving snap…');
    const st = store.getState();
    const snap = {
      id: 'snap-' + Date.now(),
      author: st.profile.name,
      category: data.category,
      caption: data.caption,
      w2gUrl: data.w2gUrl || '',
      img: dataUrl,
      lat: st.coords.lat,
      lng: st.coords.lng,
      ts: Date.now(),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    const snaps = [snap, ...st.snaps].slice(0, 30);
    try { localStorage.setItem('gr_snaps', JSON.stringify(snaps)); } catch { /* quota */ }
    store.set({ snaps, showSnaps: true, modal: null });
    broadcast({ type: 'gr-sync-snap', snap });
    progress.done('Snap pinned on map');
    pushNotification('Your photo snap is on the map', 'bi-camera-fill');
    logEvent(`Pinned map snap (${snap.category}) at ${snap.lat.toFixed(4)}, ${snap.lng.toFixed(4)}`, 'success');
    return snap;
  } catch (err) {
    progress.fail(err.message);
    showToast(err.message, 'var(--danger)');
    return null;
  }
}

export function likePost(id) {
  const st = store.getState();
  const me = st.profile.name;
  let target = null;
  const posts = st.posts.map((p) => {
    if (p.id !== id) return p;
    const likedBy = Array.isArray(p.likedBy) ? p.likedBy.slice() : [];
    let likes = Number(p.likes || 0);
    if (likedBy.includes(me)) {
      target = { likes: Math.max(0, likes - 1), likedBy: likedBy.filter((x) => x !== me) };
    } else {
      target = { likes: likes + 1, likedBy: [...likedBy, me] };
    }
    return { ...p, ...target };
  });
  if (!target) return;
  store.set({ posts });
  persistPosts();
  broadcast({ type: 'gr-sync-like', id, likes: target.likes, likedBy: target.likedBy });
  pushToBackend('like_post', { id });
}

export function toggleComments(id) {
  const posts = store.getState().posts.map((p) => (p.id === id ? { ...p, showComments: !p.showComments } : p));
  store.set({ posts });
}

export function addComment(postId, text) {
  const st = store.getState();
  if (!st.authUser) {
    showToast('Sign in to comment', 'warn');
    openModal('auth', { mode: 'login' });
    return;
  }
  const clean = String(text || '').trim();
  if (!clean) return;
  const comment = { id: 'c-' + Date.now(), author: st.profile.name, photo: st.profile.photo, text: clean, time: 'Just now' };
  let blocked = false;
  const posts = st.posts.map((p) => {
    if (p.id !== postId) return p;
    if (p.allowComments === false) { blocked = true; return p; }
    return { ...p, comments: [...(p.comments || []), comment], showComments: true };
  });
  if (blocked) { showToast('Comments are off for this post', 'warn'); return; }
  store.set({ posts });
  persistPosts();
  broadcast({ type: 'gr-sync-comment', postId, comment });
  pushToBackend('comment_post', { id: postId, comment });
}

export function deleteComment(postId, commentId) {
  const st = store.getState();
  const post = st.posts.find((p) => p.id === postId);
  const c = post?.comments?.find((x) => x.id === commentId);
  if (!c || c.author !== st.profile.name) { showToast('You can only delete your own comment', 'warn'); return; }
  const posts = st.posts.map((p) => (p.id === postId ? { ...p, comments: (p.comments || []).filter((x) => x.id !== commentId) } : p));
  store.set({ posts });
  persistPosts();
  broadcast({ type: 'gr-sync-delete-comment', postId, commentId });
}

export function deletePost(id) {
  const st = store.getState();
  const p = st.posts.find((x) => x.id === id);
  if (!p || p.author !== st.profile.name) { showToast('You can only delete your own post', 'warn'); return; }
  if (typeof window !== 'undefined' && !window.confirm('Delete this post?')) return;
  store.set({ posts: st.posts.filter((x) => x.id !== id) });
  persistPosts();
  broadcast({ type: 'gr-sync-delete', id });
  showToast('Post deleted', 'success');
}

export async function sharePost(id) {
  const p = store.getState().posts.find((x) => x.id === id);
  if (!p) return;
  const text = `GullyRadar · ${p.title}\n${p.body}${p.lat != null ? `\nhttps://maps.google.com/?q=${p.lat},${p.lng}` : ''}`;
  if (navigator.share) {
    try { await navigator.share({ title: p.title, text }); return; } catch { /* cancelled */ }
  }
  try { await navigator.clipboard.writeText(text); } catch { /* ignore */ }
  showToast('Post copied to clipboard ✓', 'success');
}

export function deleteLane(id) {
  const st = store.getState();
  const lane = st.lanes.find((l) => l.id === id);
  if (!lane || !lane.mine) { showToast('You can only delete your own lane', 'warn'); return; }
  if (typeof window !== 'undefined' && !window.confirm('Delete this lane?')) return;
  store.set({ lanes: st.lanes.filter((l) => l.id !== id) });
  persistLanes();
  showToast('Lane deleted', 'success');
}

export function trackLane(laneId) {
  const lane = store.getState().lanes.find((l) => l.id === laneId);
  if (!lane) return;
  return trackCoords(Number(lane.lat), Number(lane.lng), `${lane.vehicle} ${lane.driver} · ${lane.route}`, `${lane.seats} seats`);
}

export async function chatWithLane(id) {
  const st = store.getState();
  const lane = st.lanes.find((l) => l.id === id);
  if (!lane) return;
  switchTab('chat');
  if (!st.authUser) {
    showToast(`Sign in with your vehicle number to chat ${lane.driver} (${displayVehicle(lane.plate)})`, 'warn');
    openModal('auth', { mode: 'login' });
    return;
  }
  if (!myVehicle(st.profile)) {
    showToast('Set your vehicle registration number first — it is your open chat ID', 'warn');
    switchTab('settings');
    return;
  }
  const targetVehicle = normalizeVehicle(lane.plate);
  const targetId = targetVehicle ? peerIdForVehicle(targetVehicle) : (lane.peerId || '');
  if (!targetId) { showToast(`Host ${lane.driver} has not shared a vehicle open ID yet`, 'warn'); return; }
  if (targetVehicle) setPeerLabel(targetId, lane.driver, targetVehicle);
  store.set({ chatPeer: targetId, chatTargetInput: targetVehicle || targetId });
  connectToPeer(targetVehicle || targetId);
  showToast(`Connecting to ${lane.driver} · ${displayVehicle(targetVehicle)}…`);
}

export function openRiderCard(name, photo = '') {
  store.set({ modal: { type: 'rider', data: { name, photo } } });
}

export function openSnapViewer(snapId) {
  const s = store.getState().snaps.find((x) => x.id === snapId);
  if (s) store.set({ modal: { type: 'snapViewer', data: { snap: s } } });
}

export function openLaneImage(id) {
  const lane = store.getState().lanes.find((l) => l.id === id);
  if (lane?.photo) store.set({ modal: { type: 'lightbox', data: { src: lane.photo, caption: lane.route } } });
}
