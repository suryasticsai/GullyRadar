import { readJSON, writeJSON } from './storage.js';

export function normalizePost(p = {}) {
  return {
    ...p,
    likes: Number(p.likes || 0),
    likedBy: Array.isArray(p.likedBy) ? p.likedBy : [],
    comments: Array.isArray(p.comments) ? p.comments : [],
    allowComments: p.allowComments !== false,
    img: p.img || p.mediaUrl || '',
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
