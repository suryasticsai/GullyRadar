import { store } from '../app/store.js';
import { logEvent, openModal, pushNotification, showToast } from '../app/ui.js';

let deferredInstallPrompt = null;

export function initPwa() {
  if (typeof window === 'undefined') return;
  window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredInstallPrompt = e;
    store.set({ pwaInstallAvailable: true });
  });
  window.addEventListener('appinstalled', () => {
    deferredInstallPrompt = null;
    store.set({ pwaInstallAvailable: false });
    showToast('GullyRadar installed on your home screen ✓', 'success');
    pushNotification('GullyRadar installed as an app', 'bi-phone');
  });
  window.addEventListener('online', () => {
    store.set({ online: true });
    showToast('Back online ✓', 'success');
  });
  window.addEventListener('offline', () => {
    store.set({ online: false });
    showToast('Offline — cached app shell active', 'warn');
  });
  if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
      navigator.serviceWorker.register('./sw.js').then((reg) => {
        logEvent('PWA service worker registered', 'success');
        if (reg.waiting) reg.waiting.postMessage('SKIP_WAITING');
      }).catch((err) => logEvent(`Service worker registration failed: ${err.message}`, 'warn'));
    });
  }
}

export function installPwa() {
  if (deferredInstallPrompt) {
    triggerInstallPrompt();
    return;
  }
  const standalone = window.matchMedia?.('(display-mode: standalone)')?.matches || window.navigator.standalone;
  if (standalone) { showToast('GullyRadar is already installed ✓', 'success'); return; }
  openModal('install');
}

export async function triggerInstallPrompt() {
  if (!deferredInstallPrompt) {
    store.set({ modal: null });
    showToast('Use your browser menu → Add to Home screen / Install app', 'info');
    return;
  }
  const promptEvent = deferredInstallPrompt;
  deferredInstallPrompt = null;
  try {
    promptEvent.prompt();
    const choice = await promptEvent.userChoice;
    store.set({ modal: null });
    showToast(choice?.outcome === 'accepted' ? 'Installing GullyRadar…' : 'Install dismissed', choice?.outcome === 'accepted' ? 'success' : 'info');
  } catch {
    store.set({ modal: null });
  }
}
