export function faIcon(name, color = '') {
  const style = color ? ` style="color:${color}"` : '';
  return `<i class="fa-solid fa-${name}"${style} aria-hidden="true"></i>`;
}

export function faT(name, color = '') {
  const safe = String(name || 'circle').replace(/[^a-z0-9-]/gi, '') || 'circle';
  return color ? `[[fa:${safe}|${color}]]` : `[[fa:${safe}]]`;
}

const EMOJI_FA_MAP = {
  '🚇': 'train-subway', '🚉': 'train', '🚆': 'train-subway', '🚌': 'bus-simple', '🚏': 'bus',
  '🚍': 'bus-simple', '🚗': 'car-side', '🚕': 'taxi', '🛺': 'taxi', '🛵': 'motorcycle',
  '🚶': 'person-walking', '✈️': 'plane-departure', '✈': 'plane-departure', '🍛': 'utensils',
  '🥘': 'utensils', '🍢': 'utensils', '☕': 'mug-hot', '🔁': 'arrows-rotate', '🔄': 'arrows-rotate',
  '📍': 'location-dot', '🗺️': 'map', '🗺': 'map', '⚡': 'bolt', '📸': 'camera-retro',
  '⏱️': 'stopwatch', '⏱': 'stopwatch', '👋': 'hand-sparkles', '⛽': 'gas-pump',
  '🏧': 'money-check-dollar', '💊': 'pills', '👣': 'shoe-prints', '🚦': 'traffic-light',
  '🕳️': 'road', '🎉': 'calendar-day', '⚠️': 'triangle-exclamation', '⚠': 'triangle-exclamation',
  '🛒': 'cart-shopping', '🎥': 'video', '★': 'star', '🔴': 'circle', '🔵': 'circle', '🟢': 'circle',
};

const EMOJI_FA_RE = /[\u{1F000}-\u{1FAFF}\u2600-\u27BF\u2B00-\u2BFF\u2300-\u23FF]\uFE0F?/gu;

export function emojiToFaHtml(str) {
  return String(str ?? '').replace(EMOJI_FA_RE, (m) => {
    const base = m.replace(/\uFE0F/g, '');
    const name = EMOJI_FA_MAP[m] || EMOJI_FA_MAP[base];
    return name ? `<i class="fa-solid fa-${name}" aria-hidden="true"></i>` : '';
  });
}

export function vehicleTypeInfo(raw) {
  const s = String(raw || 'Car');
  let icon = 'car-side';
  if (/🛵|bike|scooter|motor/i.test(s)) icon = 'motorcycle';
  else if (/🛺|auto/i.test(s)) icon = 'taxi';
  else if (/🚌|bus|shuttle/i.test(s)) icon = 'bus-simple';
  else if (/🚶|walk|run/i.test(s)) icon = 'person-walking';
  const label = s.replace(EMOJI_FA_RE, '').trim() || 'Car';
  return { icon, label };
}

export function avatarInitials(name) {
  return String(name || '?').split(/\s+/).map((w) => w[0]).join('').slice(0, 2).toUpperCase();
}
