import { store, persistLanes, persistPosts, persistSnaps } from '../app/store.js';
import { switchTab } from '../app/navigation.js';
import { burstStars, logEvent, openModal, pushNotification, showProgress, showToast } from '../app/ui.js';
import { uploadImageToDrive } from './api.js';
import { compressSnapImage, cropSquareImage, renderAdjustedPhoto } from '../utils/image.js';
import {
  SNAP_DOT_RETENTION_MS, SNAP_TTL_MS, guessLinkLabel, isSnapExpired, normalizePost, normalizeSnap, snapDotColor, snapTtlMs,
} from '../utils/models.js';
import { displayVehicle, myVehicle, normalizeVehicle, peerIdForVehicle } from '../utils/vehicle.js';
import { trackCoords } from '../components/map/mapController.js';
import { pushToBackend } from './backend.js';
import { broadcast, connectToPeer, setPeerLabel } from './peer.js';

export { SNAP_TTL_MS, SNAP_DOT_RETENTION_MS, isSnapExpired, snapDotColor, snapTtlMs };

/** Auto-generated map title + caption for a temporary snap. */
export function snapTitle(s) {
  return s.caption || `${s.category} snap`;
}

export function makePost({
  title, body, tag = 'Community', img = '', images = [], links = [], tags = [],
  allowComments = true, lat = null, lng = null, anon = false, expiryHours = 0,
  source = '', snapId = '', extra = {},
}) {
  const st = store.getState();
  const allImages = Array.from(new Set([...(Array.isArray(images) ? images : []), img].filter(Boolean)));
  return normalizePost({
    id: (extra.id) || ('p-' + Date.now() + '-' + Math.random().toString(16).slice(2, 6)),
    author: anon ? 'Anonymous' : st.profile.name,
    photo: anon ? '' : st.profile.photo,
    title, body, tag, img: allImages[0] || '', images: allImages, links, tags,
    likes: 0, likedBy: [], comments: [],
    allowComments, lat, lng,
    time: 'Just now',
    ts: Number(extra.ts) || Date.now(),
    expiresAt: expiryHours ? Date.now() + expiryHours * 3600000 : 0,
    mine: true,
    source: source || extra.source || 'hive',
    snapId: snapId || extra.snapId || '',
    ...extra,
  });
}

/* ---------- Normalising link fields coming from compose modals ---------- */
function linksFromCompose(data = {}) {
  const raw = [];
  const add = (url, label) => {
    const u = String(url || '').trim();
    if (!u || !/^https?:\/\//i.test(u)) return;
    raw.push({ url: u, label: label || guessLinkLabel(u) });
  };
  if (Array.isArray(data.links)) data.links.forEach((l) => add(typeof l === 'string' ? l : l.url, l.label));
  add(data.videoUrl, 'Embed video');
  add(data.youtubeUrl, 'YouTube');
  add(data.instagramUrl, 'Instagram');
  add(data.liveUrl, 'Live stream');
  add(data.w2gUrl, 'Watch together');
  add(data.linkUrl, '');
  const out = [];
  raw.forEach((l) => { if (!out.some((x) => x.url === l.url)) out.push(l); });
  return out;
}

function tagsFromCompose(data = {}) {
  const out = [];
  const push = (t) => {
    const clean = String(t || '').replace(/^#/, '').trim().slice(0, 24);
    if (clean && !out.some((x) => x.toLowerCase() === clean.toLowerCase())) out.push(clean);
  };
  if (Array.isArray(data.tags)) data.tags.forEach(push);
  if (typeof data.tags === 'string') data.tags.split(',').forEach(push);
  return out.slice(0, 10);
}

async function bakeUploadItems(data = {}, file, opts = { square: false, size: 512, maxDim: 720, quality: 0.74 }) {
  const items = [];
  if (Array.isArray(data.photoItems) && data.photoItems.length) {
    items.push(...data.photoItems);
  } else if (file) {
    if (opts.square) {
      const dataUrl = await cropSquareImage(file, opts.size || 512, opts.quality || 0.82);
      items.push({ dataUrl, adjust: null });
    } else {
      const dataUrl = await compressSnapImage(file, opts.maxDim || 720, opts.quality || 0.72);
      items.push({ dataUrl });
    }
  } else if (Array.isArray(data.files) && data.files.length) {
    for (const f of data.files) {
      if (opts.square) {
        items.push({ dataUrl: await cropSquareImage(f, opts.size || 512, opts.quality || 0.82) });
      } else {
        items.push({ dataUrl: await compressSnapImage(f, opts.maxDim || 720, opts.quality || 0.72) });
      }
    }
  }
  const out = [];
  for (const item of items) {
    try {
      if (item.adjust) {
        out.push(await renderAdjustedPhoto(item, opts));
      } else if (item.dataUrl) {
        out.push(item.dataUrl);
      }
    } catch (err) {
      logEvent(`Photo bake skipped: ${err.message}`, 'warn');
    }
  }
  return out;
}

async function uploadPhotos(dataUrls, prefix, progress) {
  const urls = [];
  let i = 0;
  for (const raw of dataUrls) {
    i++;
    if (progress) progress.update(40 + (i / Math.max(1, dataUrls.length)) * 35, `Uploading photo ${i}/${dataUrls.length}…`);
    try {
      const uploaded = await uploadImageToDrive(raw, `${prefix}-${Date.now()}-${i}.jpg`);
      urls.push(uploaded.url);
    } catch {
      urls.push(raw);
    }
  }
  return urls;
}

/* ---------- Submissions ---------- */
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
    const baked = await bakeUploadItems(data, file, { square: true, size: 512, quality: 0.82 });
    if (baked.length) {
      progress.update(45, 'Uploading photo…');
      try {
        photo = (await uploadImageToDrive(baked[0], `lane-${Date.now()}.jpg`)).url;
      } catch {
        photo = baked[0];
      }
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
        tags: lane.tags,
        lat: lane.lat, lng: lane.lng,
        source: 'lane',
      });
      store.set({ posts: [post, ...store.getState().posts] });
      persistPosts();
      broadcast({ type: 'gr-sync-post', post });
      pushToBackend('post_hive', post);
    }

    store.set({ modal: null });
    progress.done('Lane published ✓');
    burstStars();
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
    const baked = await bakeUploadItems(data, file, { square: false, maxDim: 820, quality: 0.76 });
    const images = await uploadPhotos(baked, 'hive', progress);
    progress.update(85, 'Saving post…');
    const links = linksFromCompose(data);
    const tags = tagsFromCompose(data);
    const st = store.getState();
    const post = makePost({
      title: data.title,
      body: data.body,
      tag: data.tag,
      img: images[0] || '',
      images,
      links,
      tags,
      allowComments: data.allowComments,
      lat: data.attachLocation ? st.coords.lat : null,
      lng: data.attachLocation ? st.coords.lng : null,
      anon: data.anon,
      expiryHours: Number(data.expiryHours) || 0,
      source: 'hive',
    });
    store.set({ posts: [post, ...store.getState().posts], modal: null });
    persistPosts();
    broadcast({ type: 'gr-sync-post', post });
    pushToBackend('post_hive', post);
    progress.done('Posted to Hive ✓');
    burstStars();
    pushNotification('Your Hive post is live', 'bi-chat-square-heart');
    return post;
  } catch (err) {
    progress.fail(err.message);
    showToast(err.message, 'error');
    return null;
  }
}

function buildPostFromSnap(snap, st) {
  const links = Array.isArray(snap.links) ? snap.links : [];
  return normalizePost({
    id: snap.hivePostId || ('p-snap-' + snap.id),
    author: snap.author || st.profile.name,
    photo: snap.authorPhoto || '',
    title: snapTitle(snap),
    body: `${snap.category}${snap.caption ? ' · ' + snap.caption : ''}${snap.tags?.length ? '\n#' + snap.tags.join(' #') : ''}`,
    tag: snap.category || 'Community',
    img: snap.images?.[0] || snap.img || '',
    images: snap.images || [],
    links,
    tags: snap.tags || [],
    videoUrl: snap.videoUrl || '',
    placeLabel: snap.placeLabel || '',
    eventAt: Number(snap.eventAt) || 0,
    rsvps: snap.rsvps || [],
    status: snap.status || 'reported',
    likes: Number(snap.likes || 0),
    likedBy: Array.isArray(snap.likedBy) ? snap.likedBy : [],
    comments: Array.isArray(snap.comments) ? snap.comments : [],
    allowComments: true,
    lat: snap.lat, lng: snap.lng,
    time: snap.time || 'Just now',
    ts: Number(snap.ts) || Date.now(),
    mine: snap.author === st.profile.name,
    source: 'snap',
    snapId: snap.id,
    snippet: true,
  });
}

export async function submitMapSnap(data, file) {
  const progress = showProgress('Posting snap');
  try {
    progress.update(22, 'Adjusting photos…');
    const localImages = await bakeUploadItems(data, file, { square: false, maxDim: 720, quality: 0.70 });
    if (!localImages.length) throw new Error('Add at least one photo');
    progress.update(55, 'Uploading photos…');
    const images = await uploadPhotos(localImages.slice(0, 6), 'snap', progress);
    progress.update(80, 'Posting to Hive & map…');
    const st = store.getState();
    const latNum = Number(data.lat);
    const lngNum = Number(data.lng);
    const hasPoint = Number.isFinite(latNum) && Number.isFinite(lngNum) && Math.abs(latNum) <= 90 && Math.abs(lngNum) <= 180;
    const lat = hasPoint ? latNum : st.coords.lat;
    const lng = hasPoint ? lngNum : st.coords.lng;
    const links = linksFromCompose(data);
    const tags = tagsFromCompose(data);
    const now = Date.now();
    const snap = normalizeSnap({
      id: 'snap-' + now + '-' + Math.floor(Math.random() * 900 + 100),
      author: data.anon ? 'Anonymous' : st.profile.name,
      authorPhoto: data.anon ? '' : st.profile.photo,
      videoUrl: String(data.videoUrl || '').trim(),
      placeLabel: String(data.placeLabel || '').trim().slice(0, 60),
      ttlMs: Number(data.ttlMs) > 0 ? Number(data.ttlMs) : SNAP_TTL_MS,
      eventAt: Number(data.eventAt) || 0,
      rsvps: [],
      status: 'reported',
      category: data.category || 'Traffic',
      caption: String(data.caption || '').trim(),
      tags,
      links,
      images,
      img: images[0],
      lat, lng,
      ts: now,
      time: new Date(now).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      likes: 0,
      likedBy: [],
      comments: [],
      postedToHive: data.postToHive !== false,
      archived: false,
    });
    let post = null;
    if (snap.postedToHive !== false) {
      post = buildPostFromSnap(snap, st);
      post.id = 'p-' + now + '-' + Math.floor(Math.random() * 900 + 100);
      post.mine = true;
      post.time = 'Just now';
      snap.hivePostId = post.id;
    }
    const cur = store.getState();
    const nextSnaps = [snap, ...cur.snaps].slice(0, 24);
    const nextPosts = post ? [post, ...cur.posts] : cur.posts;
    store.set({ snaps: nextSnaps, posts: nextPosts, showSnaps: true, modal: null });
    persistSnaps();
    if (post) {
      persistPosts();
      broadcast({ type: 'gr-sync-post', post });
      pushToBackend('post_hive', post);
    }
    broadcast({ type: 'gr-sync-snap', snap });
    progress.done(post ? 'Snap pinned + posted to Hive ✓' : 'Snap pinned on map ✓');
    burstStars();
    pushNotification(post ? 'Snap is live on the map & Hive' : 'Your photo snap is on the map', 'bi-camera-fill');
    logEvent(`Pinned map snap (${snap.category}) at ${snap.lat.toFixed(4)}, ${snap.lng.toFixed(4)}`, 'success');
    return snap;
  } catch (err) {
    progress.fail(err.message);
    showToast(err.message, 'var(--danger)');
    return null;
  }
}

/**
 * After 24 hours a snap leaves the map thumbnail layer and is archived into
 * Hive; the map keeps a coloured dot (with expiry info + Hive link) for 7 days.
 * Safe to call repeatedly (boot, Hive open, snap submit).
 */
export function archiveExpiredSnaps(now = Date.now()) {
  const st = store.getState();
  const snaps = st.snaps || [];
  if (!snaps.length) return 0;
  let changed = 0;
  let nextPosts = st.posts || [];
  const nextSnaps = snaps.map((raw) => {
    const s = normalizeSnap(raw);
    if (!isSnapExpired(s, now)) return raw.archived ? s : raw;
    const archivedAt = Number(s.archivedAt) || (Number(s.ts) + snapTtlMs(s));
    const alreadyArchived = !!s.archived;
    if (!alreadyArchived) changed++;
    let hivePostId = s.hivePostId || '';
    const existing = nextPosts.find((p) => p.id === hivePostId || p.snapId === s.id);
    if (!existing) {
      const post = buildPostFromSnap({ ...s, archived: true, archivedAt }, st);
      post.archivedSnap = true;
      post.title = snapTitle(s);
      post.time = new Date(Number(s.ts) || archivedAt).toLocaleDateString([], { day: 'numeric', month: 'short' });
      hivePostId = post.id;
      nextPosts = [post, ...nextPosts];
      changed++;
    } else {
      hivePostId = existing.id;
      if (!existing.archivedSnap) {
        nextPosts = nextPosts.map((p) => (p.id === existing.id ? { ...p, archivedSnap: true, snapId: s.id } : p));
      }
    }
    return normalizeSnap({ ...s, archived: true, archivedAt, hivePostId });
  });
  // Drop very old dots (keep 7 days of archive dots on the map).
  const keptSnaps = nextSnaps.filter((s) => {
    if (!s.archived) return true;
    return (now - Number(s.archivedAt || s.ts || 0)) < SNAP_DOT_RETENTION_MS;
  });
  if (keptSnaps.length !== snaps.length) changed++;
  if (changed || nextPosts !== st.posts) {
    store.set({ snaps: keptSnaps, posts: nextPosts });
    persistSnaps();
    if (nextPosts !== st.posts) persistPosts();
  }
  return changed;
}

/* ---------- Hive interactions ---------- */
export function likePost(id) {
  const st = store.getState();
  const me = st.profile.name;
  let target = null;
  let snapId = '';
  const posts = st.posts.map((p) => {
    if (p.id !== id) return p;
    snapId = p.snapId || '';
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
  const patch = { posts };
  if (snapId) {
    patch.snaps = (st.snaps || []).map((s) => (s.id === snapId ? { ...s, likes: target.likes, likedBy: target.likedBy } : s));
  }
  store.set(patch);
  persistPosts();
  if (snapId) persistSnaps();
  broadcast({ type: 'gr-sync-like', id, likes: target.likes, likedBy: target.likedBy });
  pushToBackend('like_post', { id });
}

export function likeSnap(snapId) {
  const st = store.getState();
  const me = st.profile.name;
  const snap = (st.snaps || []).find((s) => s.id === snapId);
  if (!snap) return;
  const likedBy = Array.isArray(snap.likedBy) ? snap.likedBy.slice() : [];
  const likes = Number(snap.likes || 0);
  const target = likedBy.includes(me)
    ? { likes: Math.max(0, likes - 1), likedBy: likedBy.filter((x) => x !== me) }
    : { likes: likes + 1, likedBy: [...likedBy, me] };
  const snaps = st.snaps.map((s) => (s.id === snapId ? { ...s, ...target } : s));
  const postId = snap.hivePostId || '';
  const posts = (st.posts || []).map((p) => (p.id === postId || p.snapId === snapId ? { ...p, ...target } : p));
  store.set({ snaps, posts });
  persistSnaps();
  persistPosts();
  if (postId) {
    broadcast({ type: 'gr-sync-like', id: postId, likes: target.likes, likedBy: target.likedBy });
    pushToBackend('like_post', { id: postId });
  }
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
  let snapId = '';
  const posts = st.posts.map((p) => {
    if (p.id !== postId) return p;
    if (p.allowComments === false) { blocked = true; return p; }
    snapId = p.snapId || '';
    return { ...p, comments: [...(p.comments || []), comment], showComments: true };
  });
  if (blocked) { showToast('Comments are off for this post', 'warn'); return; }
  const patch = { posts };
  if (snapId) {
    patch.snaps = (st.snaps || []).map((s) => (s.id === snapId ? { ...s, comments: [...(s.comments || []), comment] } : s));
  }
  store.set(patch);
  persistPosts();
  if (snapId) persistSnaps();
  broadcast({ type: 'gr-sync-comment', postId, comment });
  pushToBackend('comment_post', { id: postId, comment });
}

export function addSnapComment(snapId, text) {
  const st = store.getState();
  if (!st.authUser) {
    showToast('Sign in to comment', 'warn');
    openModal('auth', { mode: 'login' });
    return;
  }
  const clean = String(text || '').trim();
  if (!clean) return;
  const comment = { id: 'c-' + Date.now(), author: st.profile.name, photo: st.profile.photo, text: clean, time: 'Just now' };
  const snap = (st.snaps || []).find((s) => s.id === snapId);
  if (!snap) return;
  const snaps = st.snaps.map((s) => (s.id === snapId ? { ...s, comments: [...(s.comments || []), comment] } : s));
  const postId = snap.hivePostId || '';
  const posts = (st.posts || []).map((p) => (p.id === postId || p.snapId === snapId
    ? { ...p, comments: [...(p.comments || []), comment], showComments: true }
    : p));
  store.set({ snaps, posts });
  persistSnaps();
  persistPosts();
  if (postId) {
    broadcast({ type: 'gr-sync-comment', postId, comment });
    pushToBackend('comment_post', { id: postId, comment });
  }
}

export function deleteComment(postId, commentId) {
  const st = store.getState();
  const post = st.posts.find((p) => p.id === postId);
  const c = post?.comments?.find((x) => x.id === commentId);
  if (!c || c.author !== st.profile.name) { showToast('You can only delete your own comment', 'warn'); return; }
  const snapId = post.snapId || '';
  const posts = st.posts.map((p) => (p.id === postId ? { ...p, comments: (p.comments || []).filter((x) => x.id !== commentId) } : p));
  const patch = { posts };
  if (snapId) {
    patch.snaps = (st.snaps || []).map((s) => (s.id === snapId ? { ...s, comments: (s.comments || []).filter((x) => x.id !== commentId) } : s));
  }
  store.set(patch);
  persistPosts();
  if (snapId) persistSnaps();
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

export function toggleSnapRsvp(snapId) {
  const st = store.getState();
  if (!st.authUser) {
    showToast('Sign in to RSVP', 'warn');
    openModal('auth', { mode: 'login' });
    return;
  }
  const snap = (st.snaps || []).find((x) => x.id === snapId);
  if (!snap) return;
  const me = st.profile.name;
  const has = (snap.rsvps || []).includes(me);
  const rsvps = has ? snap.rsvps.filter((n) => n !== me) : [...(snap.rsvps || []), me];
  const snaps = st.snaps.map((x) => (x.id === snapId ? { ...x, rsvps } : x));
  const posts = (st.posts || []).map((p) => (p.id === snap.hivePostId || p.snapId === snapId ? { ...p, rsvps } : p));
  store.set({ snaps, posts });
  persistSnaps(); persistPosts();
  const updated = snaps.find((x) => x.id === snapId);
  if (updated) broadcast({ type: 'gr-sync-snap', snap: updated });
  showToast(has ? 'RSVP removed' : 'You are on the list — see you there', has ? 'info' : 'success');
}

export function setSnapStatus(snapId, status) {
  if (!['reported', 'acknowledged', 'fixed'].includes(status)) return;
  const st = store.getState();
  if (!st.authUser) { showToast('Sign in to update this report', 'warn'); openModal('auth', { mode: 'login' }); return; }
  const snap = (st.snaps || []).find((x) => x.id === snapId);
  if (!snap) return;
  const snaps = st.snaps.map((x) => (x.id === snapId ? { ...x, status } : x));
  const posts = (st.posts || []).map((p) => (p.id === snap.hivePostId || p.snapId === snapId ? { ...p, status } : p));
  store.set({ snaps, posts });
  persistSnaps(); persistPosts();
  const updated = snaps.find((x) => x.id === snapId);
  if (updated) broadcast({ type: 'gr-sync-snap', snap: updated });
  showToast(status === 'fixed' ? 'Marked fixed — thank you!' : status === 'acknowledged' ? 'Marked as acknowledged' : 'Reopened', 'success');
  pushNotification(`Report "${snap.caption || snap.category}" is now ${status}`, 'bi-signpost-split');
}

export async function sharePost(id) {
  const p = store.getState().posts.find((x) => x.id === id);
  if (!p) return;
  const deep = p.snapId ? `\n${location.origin}${location.pathname}?snap=${encodeURIComponent(p.snapId)}` : '';
  const text = `GullyRadar · ${p.title}\n${p.body}${p.lat != null ? `\nhttps://maps.google.com/?q=${p.lat},${p.lng}` : ''}${deep}`;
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

/* ---------- Status / snap story helpers ---------- */
export function markStoriesSeen(ids = []) {
  const st = store.getState();
  const seen = new Set(st.viewedStories || []);
  let changed = false;
  ids.forEach((id) => { if (id && !seen.has(id)) { seen.add(id); changed = true; } });
  if (!changed) return;
  const next = Array.from(seen).slice(-250);
  try { localStorage.setItem('gr_status_seen', JSON.stringify(next)); } catch { /* ignore */ }
  store.set({ viewedStories: next });
}

/**
 * Groups snaps (and recent non-snap image posts) by author for the WhatsApp-
 * style Hive status row. Returns [{ author, photo, items, unseen }].
 */
export function buildStatusGroups(st, now = Date.now()) {
  const seen = new Set(st.viewedStories || []);
  const groups = new Map();
  const ensure = (author, photo = '') => {
    const key = author || 'Rider';
    if (!groups.has(key)) groups.set(key, { author: key, photo: photo || '', items: [] });
    const g = groups.get(key);
    if (photo && !g.photo) g.photo = photo;
    return g;
  };
  const snaps = (st.snaps || [])
    .filter((s) => (s.images?.length || s.img))
    .slice()
    .sort((a, b) => Number(b.ts || 0) - Number(a.ts || 0));
  snaps.forEach((s) => {
    const g = ensure(s.author, s.authorPhoto || '');
    g.items.push({
      kind: 'snap',
      id: s.id,
      author: s.author,
      authorPhoto: s.authorPhoto || '',
      images: s.images?.length ? s.images : [s.img],
      caption: s.caption || '',
      title: snapTitle(s),
      category: s.category || 'Snap',
      tags: s.tags || [],
      links: s.links || [],
      videoUrl: s.videoUrl || '',
      placeLabel: s.placeLabel || '',
      eventAt: Number(s.eventAt) || 0,
      rsvps: s.rsvps || [],
      status: s.status || 'reported',
      ts: Number(s.ts) || 0,
      archived: !!s.archived || isSnapExpired(s, now),
      archivedAt: Number(s.archivedAt) || (Number(s.ts || 0) + snapTtlMs(s)),
      lat: s.lat, lng: s.lng,
      likes: Number(s.likes || 0),
      likedBy: s.likedBy || [],
      comments: s.comments || [],
      postId: s.hivePostId || '',
    });
  });
  // Image posts that didn't come from a snap become lightweight statuses too.
  (st.posts || []).forEach((p) => {
    if (!p.images?.length || p.snapId) return;
    const ts = Number(p.ts || 0);
    if (!ts || now - ts > SNAP_TTL_MS) return;
    const g = ensure(p.author, p.photo || '');
    g.items.push({
      kind: 'post',
      id: p.id,
      postId: p.id,
      author: p.author,
      authorPhoto: p.photo || '',
      images: p.images,
      caption: p.title ? `${p.title}${p.body ? ' — ' + p.body : ''}` : p.body,
      title: p.title || 'Hive photo',
      category: p.tag || 'Hive',
      tags: p.tags || [],
      links: p.links || [],
      ts,
      archived: false,
      lat: p.lat, lng: p.lng,
      likes: Number(p.likes || 0),
      likedBy: p.likedBy || [],
      comments: p.comments || [],
    });
  });
  const me = st.profile?.name;
  const list = Array.from(groups.values()).map((g) => {
    g.items.sort((a, b) => a.ts - b.ts);
    g.unseen = g.items.some((it) => !seen.has(it.id));
    g.latest = g.items[g.items.length - 1]?.ts || 0;
    g.isMe = g.author === me;
    return g;
  });
  list.sort((a, b) => {
    if (a.isMe) return -1;
    if (b.isMe) return 1;
    return b.latest - a.latest;
  });
  return list;
}

export function openRiderCard(name, photo = '', vehicle = '') {
  store.set({ modal: { type: 'rider', data: { name, photo, vehicle } } });
}

export function openSnapViewer(snapId) {
  const s = store.getState().snaps.find((x) => x.id === snapId);
  if (s) store.set({ modal: { type: 'snapViewer', data: { snap: s } } });
}

export function openStatusViewer(author) {
  if (!author) return;
  store.set({ modal: { type: 'statusViewer', data: { author } } });
}

export function openHiveSnap(snapId) {
  const st = store.getState();
  const s = (st.snaps || []).find((x) => x.id === snapId);
  const postId = s?.hivePostId || (st.posts || []).find((p) => p.snapId === snapId)?.id || '';
  store.set({ modal: null, hiveFocusPostId: postId || '' });
  switchTab('hive');
  if (postId) {
    setTimeout(() => {
      const el = typeof document !== 'undefined' ? document.getElementById(`post-${postId}`) : null;
      if (el?.scrollIntoView) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }, 220);
  }
}

export function openLaneImage(id) {
  const lane = store.getState().lanes.find((l) => l.id === id);
  if (lane?.photo) store.set({ modal: { type: 'lightbox', data: { src: lane.photo, caption: lane.route } } });
}

export function openSnapComposer(lat = null, lng = null) {
  const st = store.getState();
  if (lat == null || lng == null) {
    // Camera flow: go to the map and let the rider tap the exact spot.
    store.set({ snapArm: true, modal: null });
    switchTab('map');
    showToast('Tap where it happened — or long-press anywhere on the map to open InstaSnap', 'info');
    return;
  }
  const la = Number(lat), lo = Number(lng);
  if (!Number.isFinite(la) || !Number.isFinite(lo)) return;
  store.set({ snapArm: false, modal: { type: 'snap', data: { lat: la, lng: lo, fromTap: true } } });
}
