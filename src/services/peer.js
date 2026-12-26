import Peer from 'peerjs';
import { store } from '../app/store.js';
import { switchTab } from '../app/navigation.js';
import { logEvent, pushNotification, showProgress, showToast } from '../app/ui.js';
import { backendPost } from './api.js';
import { normalizePost } from '../utils/models.js';
import { displayVehicle, myVehicle, normalizeVehicle, peerIdForVehicle, resolveTargetPeerId, vehicleFromPeerId } from '../utils/vehicle.js';
import { encodeGeohash } from '../utils/geohash.js';
import { writeJSON } from '../utils/storage.js';

let peer = null;
let activeConns = [];
let attachedConns = new WeakSet();
let activeCall = null;
let pendingCall = null;
let localAudioStream = null;
const incomingFiles = new Map();
let joinHandled = false;

export function getPeer() { return peer; }
export function getActiveConns() { return activeConns; }

export function myOpenPeerId() {
  const st = store.getState();
  if (st.authUser && myVehicle(st.profile) && !st.forceGuestPeer) return peerIdForVehicle(myVehicle(st.profile));
  if (!st.guestPeerId) {
    const guestPeerId = `gr-rider-${Math.random().toString(36).slice(2, 8)}`;
    store.set({ guestPeerId });
    return guestPeerId;
  }
  return st.guestPeerId;
}

export function broadcast(data) {
  activeConns.forEach((c) => { if (c.open) { try { c.send(data); } catch (e) { /* ignore */ } } });
}

export function setPeerLabel(peerId, name = '', vehicle = '') {
  if (!peerId) return;
  const labels = { ...store.getState().peerLabels };
  const prev = labels[peerId] || {};
  const veh = normalizeVehicle(vehicle) || vehicleFromPeerId(peerId) || prev.vehicle || '';
  labels[peerId] = { name: name || prev.name || '', vehicle: veh };
  store.set({ peerLabels: labels });
}

export function peerLabelText(peerId) {
  if (!peerId) return 'Peer';
  const info = store.getState().peerLabels[peerId] || {};
  const veh = info.vehicle || vehicleFromPeerId(peerId);
  if (info.name && veh) return `${info.name} · ${veh}`;
  if (veh) return veh;
  if (info.name) return info.name;
  return String(peerId).length > 16 ? String(peerId).slice(0, 12) + '…' : String(peerId);
}

function updateActivePeerIds() {
  store.set({ activePeerIds: activeConns.map((c) => c.peer) });
}

export function reconnectPeer() {
  store.set({ guestPeerId: '', forceGuestPeer: false });
  joinHandled = false;
  initPeer(true);
}

export function initPeer(force = false) {
  if (typeof window === 'undefined') return;
  if (peer && !peer.destroyed && !force) return;
  if (peer) {
    try { peer.destroy(); } catch (e) { /* ignore */ }
  }
  activeConns = [];
  attachedConns = new WeakSet();
  const myId = myOpenPeerId();
  try {
    peer = new Peer(myId);
  } catch (e) {
    logEvent(`PeerJS init failed: ${e.message}`, 'warn');
    return;
  }
  store.set({ activePeerIds: [] });

  peer.on('open', (id) => {
    store.set({ peerId: id, peerReady: true });
    logEvent(`PeerJS ready: ${id}`, 'success');
    import('./backend.js').then((m) => m.registerVehicleWithBackend()).catch(() => {});
    const joinId = new URLSearchParams(location.search).get('join');
    if (joinId && joinId !== id && !joinHandled) {
      joinHandled = true;
      setTimeout(() => {
        store.set({ chatTargetInput: joinId });
        connectToPeer(joinId);
        switchTab('chat');
      }, 80);
    }
  });
  peer.on('connection', (conn) => {
    const finish = () => attachPeerConn(conn);
    if (conn.open) finish(); else conn.on('open', finish);
  });
  peer.on('call', (call) => {
    pendingCall = call;
    store.set({ incomingCall: { from: call.peer, label: peerLabelText(call.peer) } });
    showToast(`Incoming call from ${peerLabelText(call.peer)}`, 'var(--success)');
  });
  peer.on('error', (err) => {
    logEvent(`PeerJS: ${err.type}`, 'warn');
    if (err.type === 'unavailable-id') {
      store.set({ forceGuestPeer: true, guestPeerId: `gr-rider-${Math.random().toString(36).slice(2, 8)}` });
      showToast('Vehicle open ID is online in another tab — using a session ID', 'warn');
      setTimeout(() => initPeer(true), 350);
    } else if (err.type === 'peer-unavailable') {
      showToast('That vehicle is offline right now. Connect the free open backend for offline delivery.', 'warn');
    }
  });
}

function sendHello(conn) {
  if (!conn || !conn.open) return;
  const st = store.getState();
  try { conn.send({ type: 'hello', name: st.profile.name, vehicle: myVehicle(st.profile), openId: st.peerId || '' }); } catch (e) { /* ignore */ }
}

function upsertSnap(snap) {
  const st = store.getState();
  if (st.snaps.some((s) => s.id === snap.id)) return;
  const snaps = [snap, ...st.snaps].slice(0, 30);
  writeJSON('gr_snaps', snaps);
  store.set({ snaps, showSnaps: true });
  showToast(`New map snap from ${snap.author}`);
}

function upsertLane(lane, connPeer) {
  const st = store.getState();
  if (st.lanes.some((l) => l.id === lane.id)) return;
  const lanes = [{ ...lane, mine: false, peerId: lane.peerId || connPeer }, ...st.lanes];
  writeJSON('gr_lanes', lanes);
  store.set({ lanes });
}

function upsertPost(post) {
  const st = store.getState();
  if (st.posts.some((p) => p.id === post.id)) return;
  const posts = [normalizePost({ ...post, mine: false }), ...st.posts];
  writeJSON('gr_posts', posts);
  store.set({ posts });
  showToast(`New Hive post from ${post.author}`, 'info');
  pushNotification(`${post.author} posted in the Hive`, 'bi-chat-square-heart');
}

export function attachPeerConn(conn) {
  if (!conn || attachedConns.has(conn)) return;
  attachedConns.add(conn);
  if (conn.metadata) setPeerLabel(conn.peer, conn.metadata.name || '', conn.metadata.vehicle || '');
  if (!store.getState().peerLabels[conn.peer]) setPeerLabel(conn.peer, '', vehicleFromPeerId(conn.peer));
  activeConns.push(conn);
  updateActivePeerIds();

  conn.on('data', (data) => {
    if (handleIncomingFilePacket(data, conn.peer)) return;
    if (data && data.type === 'hello') {
      setPeerLabel(conn.peer, data.name || '', data.vehicle || '');
      showToast(`${peerLabelText(conn.peer)} joined the chat`);
      return;
    }
    if (data && data.type === 'chat') {
      const fromLabel = data.from || peerLabelText(conn.peer);
      if (!store.getState().chatPeer && conn.peer) store.set({ chatPeer: conn.peer });
      appendMessage(fromLabel, data.text || '', false, '', '', conn.peer, data.fromVehicle || '', Number(data.ts) || Date.now(), data.id || '');
      return;
    }
    if (data && data.type === 'gr-sync-snap' && data.snap) { upsertSnap(data.snap); return; }
    if (data && data.type === 'LOCATION') {
      setPeerFootprint(conn.peer, data.from, data.lat, data.lng);
      return;
    }
    if (data && data.type === 'gr-sync-lane' && data.lane) { upsertLane(data.lane, conn.peer); return; }
    if (data && data.type === 'gr-sync-post' && data.post) { upsertPost(data.post); return; }
    if (data && data.type === 'gr-sync-like') {
      const st = store.getState();
      const posts = st.posts.map((p) => (p.id === data.id ? {
        ...p,
        likes: Number(data.likes || 0),
        likedBy: Array.isArray(data.likedBy) ? data.likedBy : p.likedBy,
      } : p));
      writeJSON('gr_posts', posts);
      store.set({ posts });
      return;
    }
    if (data && data.type === 'gr-sync-comment') {
      const st = store.getState();
      const posts = st.posts.map((p) => {
        if (p.id !== data.postId || !data.comment || p.comments.some((c) => c.id === data.comment.id)) return p;
        const next = { ...p, comments: [...p.comments, data.comment] };
        if (p.author === st.profile.name) {
          showToast(`${data.comment.author} commented on your post`, 'info');
          pushNotification(`${data.comment.author} commented on your post`, 'bi-chat-dots');
        }
        return next;
      });
      writeJSON('gr_posts', posts);
      store.set({ posts });
      return;
    }
    if (data && data.type === 'gr-sync-delete') {
      const posts = store.getState().posts.filter((p) => p.id !== data.id);
      writeJSON('gr_posts', posts);
      store.set({ posts });
      return;
    }
    if (data && data.type === 'gr-sos') {
      const who = data.from || peerLabelText(conn.peer);
      const veh = data.vehicle ? ` (${data.vehicle})` : '';
      showToast(`SOS broadcast from ${who}${veh} — nearby rider needs help`, 'error');
      pushNotification(`SOS from ${who}${veh} — tap to view on map`, 'bi-shield-exclamation');
      try { navigator.vibrate?.([120, 60, 120, 60, 240]); } catch { /* ignore */ }
      return;
    }
    if (data && data.type === 'gr-sync-delete-comment') {
      const posts = store.getState().posts.map((p) => (p.id === data.postId ? { ...p, comments: p.comments.filter((c) => c.id !== data.commentId) } : p));
      writeJSON('gr_posts', posts);
      store.set({ posts });
      return;
    }
    if (data && data.text) appendMessage(data.from || peerLabelText(conn.peer), data.text, false, '', '', conn.peer, data.fromVehicle || '');
  });
  const dropConn = () => {
    activeConns = activeConns.filter((c) => c !== conn);
    updateActivePeerIds();
  };
  conn.on('close', dropConn);
  conn.on('error', dropConn);
  sendHello(conn);
  showToast(`Connected to ${peerLabelText(conn.peer)}`);
}

function setPeerFootprint(peerId, name, lat, lng) {
  const la = Number(lat), lo = Number(lng);
  if (!Number.isFinite(la) || !Number.isFinite(lo) || Math.abs(la) > 90 || Math.abs(lo) > 180) return;
  const st = store.getState();
  const footprints = { ...st.peerFootprints };
  const isNew = !footprints[peerId];
  footprints[peerId] = { name: name || peerLabelText(peerId), lat: la, lng: lo, at: Date.now() };
  store.set({ peerFootprints: footprints });
  if (isNew) pushNotification(`${name || 'A peer'} appeared nearby`, 'bi-people');
}

function handleIncomingFilePacket(data, fromPeer) {
  if (!data || !data.type || !data.type.startsWith('sandesai-file-')) return false;
  if (data.type === 'sandesai-file-meta') {
    incomingFiles.set(data.fileId, { meta: data, chunks: new Array(data.totalChunks), received: 0 });
    return true;
  }
  if (data.type === 'sandesai-file-chunk') {
    const st = incomingFiles.get(data.fileId);
    if (st) { st.chunks[data.chunkIndex] = data.data; st.received++; }
    return true;
  }
  if (data.type === 'sandesai-file-end') {
    const st = incomingFiles.get(data.fileId);
    if (!st) return true;
    const blob = new Blob(st.chunks, { type: st.meta.mimeType });
    const url = URL.createObjectURL(blob);
    appendMessage(st.meta.from || fromPeer, `[File] ${st.meta.fileName}`, false, url, st.meta.mimeType, fromPeer, st.meta.fromVehicle || '');
    incomingFiles.delete(data.fileId);
    return true;
  }
  return false;
}

export function appendMessage(from, text, mine, fileUrl = '', mimeType = '', peerTarget = 'public', fromVehicle = '', ts = 0, mid = '') {
  const st = store.getState();
  const ms = Number(ts) || Date.now();
  const msg = {
    from, text, mine, fileUrl, mimeType, peer: peerTarget,
    fromVehicle: normalizeVehicle(fromVehicle) || (mine ? myVehicle(st.profile) : ''),
    mid,
    ts: ms,
    time: new Date(ms).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
  };
  const messages = [...st.messages, msg].slice(-300);
  const stored = messages.map(({ fileUrl: _u, ...rest }) => rest);
  writeJSON('gr_messages', stored);
  store.set({ messages });
  return msg;
}

export async function sendChatFile(file) {
  if (!file) return;
  const st = store.getState();
  if (!st.authUser) { showToast('Sign in to chat', 'warn'); return; }
  if (!myVehicle(st.profile)) { showToast('Set your vehicle registration number first', 'warn'); switchTab('settings'); return; }
  const target = st.chatPeer || 'public';
  const conns = activeConns.filter((c) => c.open && (target === 'public' || c.peer === target));
  if (!conns.length) {
    showToast('Connect to a peer first to send files P2P', 'var(--warning)');
    return;
  }
  const CHUNK = 16 * 1024;
  const totalChunks = Math.ceil(file.size / CHUNK);
  const fileId = 'f_' + Date.now();
  const url = URL.createObjectURL(file);
  appendMessage(st.profile.name, `[File] ${file.name}`, true, url, file.type, target, myVehicle(st.profile));

  const progress = showProgress(`Sending ${file.name}`);
  for (const conn of conns) {
    conn.send({ type: 'sandesai-file-meta', fileId, from: st.profile.name, fromVehicle: myVehicle(st.profile), fileName: file.name, mimeType: file.type || 'application/octet-stream', size: file.size, totalChunks });
    for (let i = 0; i < totalChunks; i++) {
      const buf = await file.slice(i * CHUNK, Math.min((i + 1) * CHUNK, file.size)).arrayBuffer();
      conn.send({ type: 'sandesai-file-chunk', fileId, chunkIndex: i, data: buf });
      if (i % 4 === 0) {
        progress.update(((i + 1) / totalChunks) * 100, `${Math.round(((i + 1) / totalChunks) * 100)}% sent`);
        await new Promise((r) => setTimeout(r, 0));
      }
    }
    conn.send({ type: 'sandesai-file-end', fileId });
  }
  progress.done(`Sent ${file.name} ✓`);
}

export async function startVoiceCall() {
  const st = store.getState();
  if (!st.authUser) { showToast('Sign in to start a call', 'warn'); store.set({ modal: { type: 'auth', data: { mode: 'login' } } }); return; }
  if (!myVehicle(st.profile)) { showToast('Set your vehicle registration number first', 'warn'); switchTab('settings'); return; }
  const raw = (st.chatTargetInput || '').trim() || (st.chatPeer && st.chatPeer !== 'public' ? st.chatPeer : '');
  const target = raw.startsWith('gr-') ? raw : resolveTargetPeerId(raw);
  if (!target || !peer) { showToast('Enter a vehicle number first', 'var(--warning)'); return; }
  try {
    localAudioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    activeCall = peer.call(target, localAudioStream);
    activeCall.on('stream', (remote) => {
      const aud = document.getElementById('remote-audio');
      if (aud) { aud.srcObject = remote; aud.play().catch(() => {}); }
      showToast(`Voice connected with ${peerLabelText(target)} ✓`);
    });
    activeCall.on('close', endVoiceCall);
  } catch (e) { showToast(`Mic error: ${e.message}`, 'var(--danger)'); }
}

export async function answerVoiceCall() {
  if (!pendingCall) return;
  store.set({ incomingCall: null });
  const call = pendingCall;
  try {
    localAudioStream = await navigator.mediaDevices.getUserMedia({ audio: true });
    call.answer(localAudioStream);
    activeCall = call;
    pendingCall = null;
    activeCall.on('stream', (remote) => {
      const aud = document.getElementById('remote-audio');
      if (aud) { aud.srcObject = remote; aud.play().catch(() => {}); }
      showToast('Voice call connected ✓');
    });
    activeCall.on('close', endVoiceCall);
  } catch (e) { showToast(`Mic error: ${e.message}`, 'var(--danger)'); }
}

export function endVoiceCall() {
  store.set({ incomingCall: null });
  if (activeCall) { try { activeCall.close(); } catch (e) { /* ignore */ } activeCall = null; }
  if (pendingCall) { try { pendingCall.close(); } catch (e) { /* ignore */ } pendingCall = null; }
  if (localAudioStream) { localAudioStream.getTracks().forEach((t) => t.stop()); localAudioStream = null; }
}

export function startVoiceToText(onText) {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  if (!SR) { showToast('Speech recognition not supported here', 'var(--warning)'); return; }
  const rec = new SR();
  rec.lang = 'en-IN';
  rec.onresult = (ev) => {
    const txt = ev.results?.[0]?.[0]?.transcript || '';
    if (txt && onText) onText(txt);
  };
  rec.start();
  showToast('Listening...');
}

export async function connectToPeer(rawTarget, opts = {}) {
  const st = store.getState();
  if (!st.authUser) { showToast('Sign in to connect with riders', 'warn'); store.set({ modal: { type: 'auth', data: { mode: 'login' } } }); return null; }
  if (!myVehicle(st.profile)) {
    showToast('Set your vehicle registration number first — it is your open chat ID', 'warn');
    switchTab('settings');
    return null;
  }
  const raw = (typeof rawTarget === 'string' ? rawTarget : (st.chatTargetInput || '')).trim();
  if (!raw) { showToast('Enter the rider’s vehicle number', 'warn'); return null; }
  if (typeof Peer === 'undefined') { showToast('PeerJS is not available', 'error'); return null; }
  if (!peer || peer.destroyed) { reconnectPeer(); await new Promise((r) => setTimeout(r, 600)); }
  if (peer && !peer.open) {
    await new Promise((resolve) => {
      const timer = setTimeout(resolve, 3000);
      peer.once('open', () => { clearTimeout(timer); resolve(); });
    });
  }
  if (!peer || !peer.open) { showToast('Still connecting to peer network… try again in a moment', 'warn'); return null; }

  const id = resolveTargetPeerId(raw);
  const targetVehicle = vehicleFromPeerId(id);
  if (id === peer.id) { showToast('That is your own vehicle open ID', 'warn'); return null; }
  if (targetVehicle) setPeerLabel(id, '', targetVehicle);
  store.set({ chatPeer: id });

  const existing = activeConns.find((c) => c.peer === id && c.open);
  if (existing) { if (!opts.silent) showToast(`Already connected to ${peerLabelText(id)}`); return existing; }

  return new Promise((resolve) => {
    let conn;
    try {
      conn = peer.connect(id, {
        reliable: true,
        metadata: { name: store.getState().profile.name, vehicle: myVehicle(store.getState().profile), openId: peer.id },
      });
    } catch (e) {
      showToast(`Could not connect: ${e.message}`, 'error');
      resolve(null);
      return;
    }
    let settled = false;
    const finish = () => {
      if (settled) return;
      settled = true;
      attachPeerConn(conn);
      resolve(conn);
    };
    conn.on('open', finish);
    conn.on('error', () => {
      if (!settled) { settled = true; resolve(null); }
    });
    if (conn.open) finish();
    setTimeout(() => {
      if (!settled) {
        settled = true;
        if (!opts.silent) showToast(`Could not reach ${peerLabelText(id)}. They may be offline — connect the open backend for delivery.`, 'warn');
        resolve(null);
      }
    }, opts.timeout || 6500);
  });
}

export function joinGeohashMesh() {
  const st = store.getState();
  const hash = encodeGeohash(st.coords.lat, st.coords.lng, 6);
  store.set({ meshStatus: `Room ${hash} Active` });
  showToast(`Probing geohash mesh ${hash}...`);
  logEvent(`Probing geohash room gr-loc-${hash}`, 'info');
  if (peer && peer.open) {
    for (let slot = 1; slot <= 3; slot++) {
      const target = `gr-loc-${hash}-${slot}`;
      if (target === peer.id || activeConns.some((c) => c.peer === target)) continue;
      const c = peer.connect(target);
      c.on('open', () => attachPeerConn(c));
    }
  }
}

export async function scanBluetooth() {
  if (!navigator.bluetooth) {
    store.set({ bleResults: 'Web Bluetooth is not supported on this browser.' });
    return;
  }
  try {
    const dev = await navigator.bluetooth.requestDevice({ acceptAllDevices: true });
    store.set({ bleResults: `<span class="pill-badge emerald">Found BLE device: ${dev.name || dev.id}</span>`, bleHtml: true });
  } catch (e) {
    store.set({ bleResults: `BLE scan cancelled: ${e.message}`, bleHtml: false });
  }
}

export async function sendChatMessage(textInput) {
  const st = store.getState();
  if (!st.authUser) { showToast('Sign in to chat', 'warn'); store.set({ modal: { type: 'auth', data: { mode: 'login' } } }); return; }
  if (!myVehicle(st.profile)) {
    showToast('Set your vehicle registration number first — it is your open chat ID', 'warn');
    switchTab('settings');
    return;
  }
  const text = String(textInput || '').trim();
  if (!text) return;
  const target = st.chatPeer || 'public';
  const targetVehicle = vehicleFromPeerId(target);
  const mid = 'm-' + Date.now() + '-' + Math.random().toString(36).slice(2, 6);
  const ts = Date.now();
  appendMessage(st.profile.name, text, true, '', '', target, myVehicle(st.profile), ts, mid);

  const payload = {
    type: 'chat', id: mid, from: st.profile.name, fromVehicle: myVehicle(st.profile),
    toVehicle: targetVehicle, text, ts,
  };

  let conns = [];
  if (target === 'public') {
    conns = activeConns.filter((c) => c.open);
  } else {
    conns = activeConns.filter((c) => c.open && c.peer === target);
    if (!conns.length && /^gr-/.test(target)) {
      const conn = await connectToPeer(target, { silent: true, timeout: 3500 });
      if (conn && conn.open) conns = [conn];
    }
  }
  let deliveredP2P = false;
  conns.forEach((c) => { try { c.send(payload); deliveredP2P = true; } catch (err) { /* ignore */ } });

  let deliveredBackend = false;
  if (targetVehicle) {
    const res = await backendPost({
      action: 'sendMessage', id: mid, fromName: st.profile.name, fromVehicle: myVehicle(st.profile),
      toVehicle: targetVehicle, text, ts,
    });
    deliveredBackend = !!(res && (res.ok || res.status === 'ok'));
  }

  if (deliveredBackend && !deliveredP2P) {
    showToast(`Sent to ${displayVehicle(targetVehicle)} · delivered when they open GullyRadar`, 'success');
  } else if (!deliveredP2P && !deliveredBackend) {
    showToast('Saved locally — rider is offline. Add the free open backend in Settings for offline delivery.', 'warn');
  }
}
