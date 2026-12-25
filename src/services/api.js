import { readText } from '../utils/storage.js';
import { logEvent } from '../app/ui.js';

export function appsScriptUrl() {
  return readText('gr_apps_url', '').trim();
}

export async function backendFetchJson(url, options, timeoutMs = 9000) {
  const ctrl = new AbortController();
  const timer = setTimeout(() => ctrl.abort(), timeoutMs);
  try {
    const res = await fetch(url, { ...options, signal: ctrl.signal });
    if (!res.ok) throw new Error(`HTTP ${res.status}`);
    return await res.json();
  } finally {
    clearTimeout(timer);
  }
}

export async function backendPost(body, timeoutMs = 12000) {
  const url = appsScriptUrl();
  if (!url) return null;
  try {
    return await backendFetchJson(url, {
      method: 'POST',
      headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify(body),
    }, timeoutMs);
  } catch (e) {
    logEvent(`Backend ${body.action} failed: ${e.message}`, 'warn');
    return null;
  }
}

export async function backendGet(action, params = {}) {
  const url = appsScriptUrl();
  if (!url) return null;
  const q = new URLSearchParams({ action, ...params, t: String(Date.now()) });
  try {
    return await backendFetchJson(`${url}${url.includes('?') ? '&' : '?'}${q.toString()}`, { method: 'GET', cache: 'no-store' }, 7000);
  } catch (e) {
    logEvent(`Backend ${action} failed: ${e.message}`, 'warn');
    return null;
  }
}

export async function uploadImageToDrive(dataUrl, fileName = `gullyradar-${Date.now()}.jpg`) {
  const url = appsScriptUrl();
  if (!url) return { url: dataUrl, local: true };
  const base64 = String(dataUrl).split(',')[1] || '';
  const data = await backendPost({ action: 'uploadImage', fileName, mimeType: 'image/jpeg', data: base64 }, 30000);
  if (!data) throw new Error('Drive upload failed – check the open backend URL in Settings');
  if (data.imageUrl || data.fallbackUrl) {
    return { url: data.imageUrl || data.fallbackUrl, local: false, fileId: data.fileId };
  }
  throw new Error(data.error || 'Drive upload failed');
}
