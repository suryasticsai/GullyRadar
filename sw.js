/* GullyRadar service worker – installable, offline-ready PWA shell for the React + Vite app. */
const VERSION = 'gullyradar-v3.1.0';
const SHELL_CACHE = `${VERSION}-shell`;
const RUNTIME_CACHE = `${VERSION}-runtime`;

// Vite fingerprints JS/CSS assets, so the shell list only contains stable public files.
// Hashed assets and CDN libs are cached at runtime on first use.
const SHELL_ASSETS = [
  './',
  './index.html',
  './gullyradar-logo.png',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

const CDN_HOSTS = [
  'unpkg.com',
  'cdn.jsdelivr.net',
  'cdnjs.cloudflare.com',
  'fonts.googleapis.com',
  'fonts.gstatic.com'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => Promise.allSettled(SHELL_ASSETS.map((url) => cache.add(new Request(url, { cache: 'reload' })))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => !k.startsWith(VERSION)).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function isCdn(url) {
  return CDN_HOSTS.includes(url.hostname);
}

function isApi(url) {
  return /(^|\.)(script\.google\.com|script\.googleusercontent\.com|ragina-crawler-ragina\.vercel\.app|router\.project-osrm\.org|nominatim\.openstreetmap\.org|overpass-api\.de|api\.reclaim\.city)$/.test(url.hostname);
}

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.protocol !== 'http:' && url.protocol !== 'https:') return;
  if (isApi(url)) return;

  // App pages: network-first so new deploys show up, fall back to cached shell offline.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(SHELL_CACHE).then((cache) => cache.put('./index.html', copy)).catch(() => {});
          return res;
        })
        .catch(() => caches.match('./index.html').then((hit) => hit || caches.match('./')))
    );
    return;
  }

  const sameOrigin = url.origin === self.location.origin;

  // Map tiles and live data feeds: network only (never serve stale routes/buses/YAML data).
  if (sameOrigin && /\/data\/db\.yml$/.test(url.pathname)) return;
  if (/tile\.openstreetmap\.org|arcgisonline\.com|opentopomap\.org/.test(url.hostname)) return;

  if (sameOrigin || isCdn(url)) {
    event.respondWith(
      caches.match(req).then((cached) => {
        const network = fetch(req)
          .then((res) => {
            if (res && (res.ok || res.type === 'opaque')) {
              const copy = res.clone();
              caches.open(RUNTIME_CACHE).then((cache) => cache.put(req, copy)).catch(() => {});
            }
            return res;
          })
          .catch(() => cached);
        return cached || network;
      })
    );
  }
});

self.addEventListener('message', (event) => {
  if (event.data === 'SKIP_WAITING') self.skipWaiting();
  if (event.data && event.data.type === 'CACHE_URLS') {
    const port = event.ports && event.ports[0];
    const urls = Array.isArray(event.data.urls) ? event.data.urls.slice(0, 120) : [];
    event.waitUntil((async () => {
      const cache = await caches.open(RUNTIME_CACHE);
      let ok = 0;
      for (const url of urls) {
        try {
          const res = await fetch(new Request(url, { mode: 'cors' }));
          if (res && (res.ok || res.type === 'opaque')) { await cache.put(url, res.clone()); ok++; }
        } catch (e) { /* one tile failing should not sink the pack */ }
      }
      try { if (port) port.postMessage({ ok, total: urls.length }); } catch (e) { /* ignore */ }
    })());
  }
});
