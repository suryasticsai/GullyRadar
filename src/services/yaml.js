import yaml from 'js-yaml';
import { store } from '../app/store.js';
import { logEvent, showToast } from '../app/ui.js';
import { normalizePost } from '../utils/models.js';

let yamlTimer = null;

export async function syncYamlBackend(manual = false) {
  try {
    const res = await fetch(`./data/db.yml?t=${Date.now()}`, { cache: 'no-store' });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    const text = await res.text();
    const db = yaml.load(text);
    if (!db || typeof db !== 'object') return;
    const st = store.getState();
    const patch = {};

    if (Array.isArray(db.lanes) && db.lanes.length) {
      const localMine = st.lanes.filter((l) => l.mine && !db.lanes.some((r) => r.id === l.id));
      patch.lanes = [...localMine, ...db.lanes.map((l) => ({
        ...l,
        tags: Array.isArray(l.tags) ? l.tags : (l.tags ? String(l.tags).split(',').map((x) => x.trim()).filter(Boolean) : []),
        mine: l.driver === st.profile.name,
        live: l.live !== false,
      }))];
    }
    if (Array.isArray(db.posts) && db.posts.length) {
      const localUnsynced = st.posts.filter((p) => !db.posts.some((r) => r.id === p.id));
      patch.posts = [...localUnsynced, ...db.posts.map(normalizePost)];
    }
    if (Array.isArray(db.messages) && db.messages.length) {
      const seen = new Set(st.messages.map((m) => `${m.from}|${m.text}|${m.time}`));
      const incoming = db.messages
        .filter((m) => !seen.has(`${m.from}|${m.text}|${m.time}`))
        .map((m) => ({ ...m, mine: m.from === st.profile.name }));
      if (incoming.length) patch.messages = [...st.messages, ...incoming].slice(-100);
    }
    if (Object.keys(patch).length) {
      store.set(patch);
      try {
        if (patch.lanes) localStorage.setItem('gr_lanes', JSON.stringify(patch.lanes));
        if (patch.posts) localStorage.setItem('gr_posts', JSON.stringify(patch.posts));
        if (patch.messages) localStorage.setItem('gr_messages', JSON.stringify(patch.messages.map(({ fileUrl: _u, ...rest }) => rest)));
      } catch { /* storage full */ }
    }
    logEvent(`YAML DB synced (${db.lanes?.length || 0} lanes, ${db.posts?.length || 0} posts)`, 'success');
    if (manual) showToast('Synced with data/db.yml ✓');
  } catch (e) {
    logEvent(`YAML DB sync skipped: ${e.message}`, 'warn');
    if (manual) showToast('Could not sync data/db.yml', 'warn');
  }
}

export function startYamlSync() {
  if (yamlTimer) clearInterval(yamlTimer);
  syncYamlBackend(false);
  yamlTimer = setInterval(() => syncYamlBackend(false), 30000);
}

export function stopYamlSync() {
  if (yamlTimer) { clearInterval(yamlTimer); yamlTimer = null; }
}
