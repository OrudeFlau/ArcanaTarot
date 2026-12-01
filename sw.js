/* ==========================================================================
   Arcana Tarot — Offline-First Progressive Web App Service Worker
   Precaches app shell on install + supports full 78-card offline caching
   ========================================================================== */

const CACHE_VERSION = 'arcana-tarot-v2.0.0';
const SHELL_CACHE = `${CACHE_VERSION}-shell`;
const DECK_CACHE = `${CACHE_VERSION}-deck`;

const APP_SHELL_URLS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css',
  './js/icons.js',
  './js/cards-data.js',
  './js/spreads-data.js',
  './js/app.js',
  './assets/card-back.webp',
  './assets/icons/favicon.svg',
  './assets/icons/favicon-32.png',
  './assets/icons/icon-192.png',
  './assets/icons/icon-512.png',
  './assets/icons/icon-maskable-512.png',
  './assets/icons/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(SHELL_CACHE)
      .then((cache) => cache.addAll(APP_SHELL_URLS))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k !== SHELL_CACHE && k !== DECK_CACHE)
            .map((k) => caches.delete(k))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);

  // Only handle same-origin requests with local cache; let Google Fonts pass with graceful cache
  if (url.origin === self.location.origin) {
    // Card artwork images: cache-first in DECK_CACHE
    if (url.pathname.includes('/assets/cards/')) {
      event.respondWith(
        caches.open(DECK_CACHE).then((cache) =>
          cache.match(req).then((cached) => {
            if (cached) return cached;
            return fetch(req).then((res) => {
              if (res && res.ok) cache.put(req, res.clone());
              return res;
            });
          })
        )
      );
      return;
    }

    // Navigation requests: network-first with shell fallback
    if (req.mode === 'navigate') {
      event.respondWith(
        fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(SHELL_CACHE).then((cache) => cache.put('./index.html', copy));
            }
            return res;
          })
          .catch(() => caches.match('./index.html'))
      );
      return;
    }

    // App shell assets: cache-first with background refresh
    event.respondWith(
      caches.match(req).then((cached) => {
        const networkFetch = fetch(req)
          .then((res) => {
            if (res && res.ok) {
              const copy = res.clone();
              caches.open(SHELL_CACHE).then((cache) => cache.put(req, copy));
            }
            return res;
          })
          .catch(() => cached);
        return cached || networkFetch;
      })
    );
  }
});

// Listen for explicit "Cache all 78 cards for offline use" command from app.js
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'PRECACHE_DECK' || !Array.isArray(data.urls)) return;

  event.waitUntil(
    (async () => {
      const cache = await caches.open(DECK_CACHE);
      const total = data.urls.length;
      let done = 0;

      // Fetch in small batches of 6 so mobile browsers stay responsive
      const batchSize = 6;
      for (let i = 0; i < total; i += batchSize) {
        const batch = data.urls.slice(i, i + batchSize);
        await Promise.all(
          batch.map(async (cardUrl) => {
            try {
              const existing = await cache.match(cardUrl);
              if (!existing) {
                const res = await fetch(cardUrl);
                if (res && res.ok) await cache.put(cardUrl, res);
              }
            } catch (e) {}
            done++;
          })
        );
        const clients = await self.clients.matchAll();
        clients.forEach((client) => {
          client.postMessage({ type: 'PRECACHE_PROGRESS', done, total });
        });
      }
    })()
  );
});
