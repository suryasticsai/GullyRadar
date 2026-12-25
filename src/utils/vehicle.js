/** Keyless open-ID formatting helpers: a vehicle registration is the public chat ID. */
export const normalizeVehicle = (v) => String(v || '').toUpperCase().replace(/[^A-Z0-9]/g, '').slice(0, 16);
export const myVehicle = (profile) => normalizeVehicle(profile?.vehicle);
export const peerIdForVehicle = (v) => {
  const n = normalizeVehicle(v);
  return n ? `gr-veh-${n}` : '';
};
export const vehicleFromPeerId = (id) => {
  const s = String(id || '');
  return s.startsWith('gr-veh-') ? s.slice(7) : '';
};
export const displayVehicle = (v) => normalizeVehicle(v) || 'Not set';
export function resolveTargetPeerId(raw) {
  const value = String(raw || '').trim();
  if (!value) return '';
  if (/^gr-[a-z0-9-]+$/i.test(value)) return value;
  return peerIdForVehicle(value) || value;
}
