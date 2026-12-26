'use strict';

const CACHE_NAME = 'roscokids-v15';

const PRECACHE_ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './css/styles.css?v=14',
  './assets/favicon.svg',
  './assets/icon-192.png',
  './assets/icon-512.png',
  './assets/icon-maskable-512.png',
  './assets/apple-touch-icon.png',
  './js/i18n.js?v=15',
  './js/storage.js?v=15',
  './js/questions.js?v=15',
  './js/questions-extra.js?v=12',
  './js/bank/kids-4-6.js?v=12',
  './js/bank/kids-7-9.js?v=12',
  './js/bank/kids-10-12.js?v=12',
  './js/bank/kids-13-plus.js?v=12',
  './js/bank/adult-easy.js?v=12',
  './js/bank/adult-medium.js?v=12',
  './js/bank/adult-hard.js?v=12',
  './js/bank/en/kids-4-6.js?v=15',
  './js/bank/en/kids-7-9.js?v=15',
  './js/bank/en/kids-10-12.js?v=15',
  './js/bank/en/kids-13-plus.js?v=15',
  './js/bank/en/adult-easy.js?v=15',
  './js/bank/en/adult-medium.js?v=15',
  './js/bank/en/adult-hard.js?v=15',
  './js/matcher.js?v=15',
  './js/audio.js?v=12',
  './js/speech.js?v=15',
  './js/camera.js?v=12',
  './js/wheel.js?v=12',
  './js/gameEngine.js?v=15',
  './js/app.js?v=15'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      .then((cache) => Promise.all(PRECACHE_ASSETS.map((url) => cache.add(url).catch(() => {}))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key.startsWith('roscokids-') && key !== CACHE_NAME)
            .map((key) => caches.delete(key))
        )
      )
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const requestUrl = new URL(event.request.url);
  if (requestUrl.origin !== self.location.origin) return;

  const scopePath = new URL(self.registration.scope).pathname;
  if (!requestUrl.pathname.startsWith(scopePath)) return;
  if (requestUrl.pathname === '/assets/analytics.js') return;

  event.respondWith(
    fetch(event.request)
      .then((response) => {
        if (response && response.ok && response.type === 'basic') {
          const copy = response.clone();
          caches
            .open(CACHE_NAME)
            .then((cache) => cache.put(event.request, copy))
            .catch(() => {});
        }
        return response;
      })
      .catch(() =>
        caches.match(event.request).then((cached) => {
          if (cached) return cached;
          if (event.request.mode === 'navigate') {
            return caches.match('./index.html').then((fallback) => fallback || caches.match('./'));
          }
          return Response.error();
        })
      )
  );
});
