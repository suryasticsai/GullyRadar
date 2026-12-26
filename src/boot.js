import { store } from './app/store.js';
import { TABS, switchTab } from './app/navigation.js';
import { installErrorLogger, logEvent } from './app/ui.js';
import { applyTheme } from './services/account.js';
import { initPeer } from './services/peer.js';
import { startBackendSync } from './services/backend.js';
import { initPwa } from './services/pwa.js';
import { requestGPS, initTapPin } from './services/location.js';
import { toggleRtcBuses, voteBusOcc } from './services/rtc.js';
import { startYamlSync } from './services/yaml.js';
import { refreshRaginaLiveContext, trackBusRoute } from './services/ragina/engine.js';
import { trackCoords } from './components/map/mapController.js';
import { trackLane, chatWithLane, openLaneImage, openSnapViewer, openHiveSnap, archiveExpiredSnaps } from './services/social.js';

let booted = false;
let raginaTimer = null;

/**
 * One-time boot sequence ported from the legacy app: theme, PWA, identity,
 * GPS, live RTC buses, backend sync, YAML fallback, RAGina live context and
 * the global bridge used by Leaflet popup buttons.
 */
export function bootApp() {
  if (booted || typeof window === 'undefined') return;
  booted = true;

  installErrorLogger();
  applyTheme(store.getState().theme);

  window.__gr = {
    trackCoords,
    voteBusOcc,
    trackLane,
    chatWithLane,
    openLaneImage,
    openSnapViewer,
    openHiveSnap,
    trackBusRoute,
  };

  initPwa();
  initTapPin();
  initPeer();
  startBackendSync();
  requestGPS(false);
  toggleRtcBuses();
  startYamlSync();

  const params = new URLSearchParams(window.location.search);
  const deepTab = params.get('tab');
  if (deepTab && TABS.includes(deepTab)) switchTab(deepTab);

  // Shareable deep links: ?snap=<id> opens that InstaSnap, ?bus=<route> follows it live.
  const deepSnap = params.get('snap');
  if (deepSnap) setTimeout(() => { openSnapViewer(deepSnap); }, 900);
  const deepBus = params.get('bus');
  if (deepBus) setTimeout(() => { trackBusRoute(deepBus); }, 1800);

  // Archive snaps older than 24h into Hive (map keeps coloured dots), then re-check periodically.
  archiveExpiredSnaps();
  setInterval(() => { archiveExpiredSnaps(); }, 120000);

  setTimeout(() => { refreshRaginaLiveContext(true); }, 1400);
  if (raginaTimer) clearInterval(raginaTimer);
  raginaTimer = setInterval(() => { refreshRaginaLiveContext(false); }, 45000);

  logEvent('GullyRadar booted (React + Vite)', 'success');
}
