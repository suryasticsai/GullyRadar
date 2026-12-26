import { readJSON, writeJSON } from './storage.js';

function cleanLinks(links, fallback = {}) {
  const out = [];
  const push = (url, label) => {
    const u = String(url || '').trim();
    if (!u || !/^https?:\/\//i.test(u)) return;
    if (out.some((x) => x.url === u)) return;
    out.push({ url: u, label: String(label || '').trim() || guessLinkLabel(u) });
  };
  if (Array.isArray(links)) links.forEach((l) => push(typeof l === 'string' ? l : l?.url, l?.label));
  if (fallback.videoUrl) push(fallback.videoUrl, 'Embed video');
  if (fallback.w2gUrl) push(fallback.w2gUrl, 'Watch together');
  if (fallback.liveUrl) push(fallback.liveUrl, 'Live stream');
  if (fallback.youtubeUrl) push(fallback.youtubeUrl, 'YouTube');
  if (fallback.instagramUrl) push(fallback.instagramUrl, 'Instagram');
  return out;
}

export const SNAP_TTL_MS = 24 * 60 * 60 * 1000;
export const SNAP_DOT_RETENTION_MS = 7 * 24 * 60 * 60 * 1000;
const SNAP_DOT_COLORS = {
  Traffic: '#f97316',
  Pothole: '#eab308',
  Event: '#a855f7',
  Incident: '#ef4444',
  Market: '#22c55e',
  Footage: '#06b6d4',
};

export function snapTtlMs(snap) {
  const ttl = Number(snap?.ttlMs);
  return ttl > 0 ? ttl : SNAP_TTL_MS;
}

export function isSnapExpired(snap, now = Date.now()) {
  return !!snap && (now - Number(snap.ts || 0)) > snapTtlMs(snap);
}

export function snapDotColor(category) {
  return SNAP_DOT_COLORS[category] || '#ec4899';
}

export function guessLinkLabel(url) {
  const u = String(url || '').toLowerCase();
  if (/youtube\.com|youtu\.be/.test(u)) return 'YouTube';
  if (/instagram\.com/.test(u)) return 'Instagram';
  if (/watch2gether|w2g\.tv/.test(u)) return 'Watch together';
  if (/\.m3u8|live|stream|twitch|facebook\.com\/.*live/.test(u)) return 'Live stream';
  return 'Link';
}

export function normalizePost(p = {}) {
  const rawImages = Array.isArray(p.images) ? p.images : (Array.isArray(p.media) ? p.media : []);
  const images = [...rawImages, p.img, p.mediaUrl].map((x) => String(x || '').trim()).filter(Boolean);
  const uniqueImages = Array.from(new Set(images));
  const tags = Array.isArray(p.tags) ? p.tags.map((t) => String(t).trim()).filter(Boolean) : [];
  return {
    ...p,
    likes: Number(p.likes || 0),
    likedBy: Array.isArray(p.likedBy) ? p.likedBy : [],
    comments: Array.isArray(p.comments) ? p.comments : [],
    allowComments: p.allowComments !== false,
    img: uniqueImages[0] || '',
    images: uniqueImages,
    links: cleanLinks(p.links, p),
    tags,
    videoUrl: String(p.videoUrl || '').trim(),
    placeLabel: String(p.placeLabel || '').trim(),
    eventAt: Number(p.eventAt) || 0,
    rsvps: Array.isArray(p.rsvps) ? p.rsvps : [],
    status: ['reported', 'acknowledged', 'fixed'].includes(p.status) ? p.status : 'reported',
  };
}

export function normalizeSnap(s = {}) {
  const rawImages = Array.isArray(s.images) ? s.images : [];
  const images = Array.from(new Set([...rawImages, s.img].map((x) => String(x || '').trim()).filter(Boolean)));
  const links = cleanLinks(s.links, s);
  return {
    ...s,
    id: String(s.id || ('snap-' + Date.now())),
    author: String(s.author || 'Rider'),
    authorPhoto: s.authorPhoto || '',
    category: String(s.category || 'Traffic'),
    caption: String(s.caption || ''),
    tags: Array.isArray(s.tags) ? s.tags : (s.tags ? String(s.tags).split(',').map((x) => x.trim()).filter(Boolean) : []),
    images,
    img: images[0] || '',
    links,
    w2gUrl: s.w2gUrl || links.find((l) => /watch2gether|w2g/i.test(l.url || '') || /watch together/i.test(l.label || ''))?.url || '',
    videoUrl: String(s.videoUrl || '').trim(),
    placeLabel: String(s.placeLabel || '').trim(),
    ttlMs: Number(s.ttlMs) > 0 ? Number(s.ttlMs) : SNAP_TTL_MS,
    eventAt: Number(s.eventAt) || 0,
    rsvps: Array.isArray(s.rsvps) ? s.rsvps : [],
    status: ['reported', 'acknowledged', 'fixed'].includes(s.status) ? s.status : 'reported',
    lat: Number(s.lat),
    lng: Number(s.lng),
    ts: Number(s.ts) || Date.now(),
    likes: Number(s.likes || 0),
    likedBy: Array.isArray(s.likedBy) ? s.likedBy : [],
    comments: Array.isArray(s.comments) ? s.comments : [],
    archived: !!s.archived,
    archivedAt: Number(s.archivedAt || 0),
  };
}

export function normalizeProfile(p = {}) {
  return {
    name: 'Rider',
    vehicle: '',
    upi: '',
    sosPhone: '',
    photo: '',
    bio: '',
    phone: '',
    ...p,
  };
}

export function normalizeLane(l, normalizeVehicle) {
  return {
    ...l,
    plate: normalizeVehicle(l.plate) || l.plate || '',
    photo: l.photo || '',
    notes: l.notes || '',
    tags: Array.isArray(l.tags) ? l.tags : (l.tags ? String(l.tags).split(',').map((x) => x.trim()).filter(Boolean) : []),
    seats: Number(l.seats || 0),
    maxSeats: Number(l.maxSeats || l.seats || 0),
    fare: Number(l.fare || 0),
    lat: Number(l.lat),
    lng: Number(l.lng),
    live: l.live !== false,
  };
}

export function loadUsers() { return readJSON('gr_users', {}); }
export function saveUsers(users) { return writeJSON('gr_users', users); }
