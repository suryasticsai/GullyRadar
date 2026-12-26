import { store } from '../app/store.js';

/**
 * In-memory rolling history of live RTC bus positions (last ~65 minutes),
 * sampled from the polling feed. Powers the map "Time Machine" replay.
 * Deliberately memory-only: no storage quota, no stale data on reload.
 */
const samples = [];
const RETENTION_MS = 65 * 60 * 1000;
const SAMPLE_EVERY_MS = 20000;

export function recordBusSnapshot(buses) {
  if (!Array.isArray(buses) || !buses.length) return;
  const now = Date.now();
  const last = samples[samples.length - 1];
  if (last && now - last.ts < SAMPLE_EVERY_MS) return;
  samples.push({
    ts: now,
    buses: buses.map((b) => ({
      route: String(b.route || ''),
      bus: String(b.bus || ''),
      lat: Number(b.lat),
      lon: Number(b.lon),
      bearing: Number(b.bearing) || 0,
      speed_kmh: Number(b.speed_kmh) || 0,
    })).filter((b) => Number.isFinite(b.lat) && Number.isFinite(b.lon)),
  });
  while (samples.length && now - samples[0].ts > RETENTION_MS) samples.shift();
  store.set({ busHistoryMeta: { from: samples[0]?.ts || now, to: now, count: samples.length } });
}

export function historyRange() {
  if (!samples.length) return { from: 0, to: 0, count: 0 };
  return { from: samples[0].ts, to: samples[samples.length - 1].ts, count: samples.length };
}

/** Latest recorded sample at or before `ts` (or the first sample if none). */
export function getSnapshotAt(ts) {
  if (!samples.length) return null;
  const target = Number(ts) || samples[samples.length - 1].ts;
  let lo = 0;
  let hi = samples.length - 1;
  let ans = samples[0];
  while (lo <= hi) {
    const mid = Math.floor((lo + hi) / 2);
    if (samples[mid].ts <= target) { ans = samples[mid]; lo = mid + 1; }
    else hi = mid - 1;
  }
  return ans;
}

export function clearBusHistory() {
  samples.length = 0;
  store.set({ busHistoryMeta: { from: 0, to: 0, count: 0 } });
}
