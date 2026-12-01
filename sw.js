/* Antarctica Wildlife Field Guide — Android & iOS Offline-First Service Worker */

const CACHE_PREFIX = 'antarctica-wildlife-';
const CACHE_NAME = 'antarctica-wildlife-v16';

const CORE_ASSETS = [
  './',
  './index.html',
  './manifest.json',
  './css/styles.css',
  './js/species-data.js',
  './js/ushuaia-data.js',
  './js/quiz-images.js',
  './js/app.js',
  './images/icon-192.png',
  './images/icon-512.png',
  './images/20261201_015041.jpg',
  './images/20261201_015100.jpg'
];

const IMAGE_ASSETS = [
  // Penguins
  './images/emperor-penguin.jpg',
  './images/king-penguin.jpg',
  './images/adelie-penguin.jpg',
  './images/gentoo-penguin.jpg',
  './images/chinstrap-penguin.jpg',
  './images/macaroni-penguin.jpg',
  './images/magellanic-penguin.jpg',
  // Seabirds
  './images/wandering-albatross.jpg',
  './images/black-browed-albatross.jpg',
  './images/light-mantled-albatross.jpg',
  './images/snow-petrel.jpg',
  './images/cape-petrel.jpg',
  './images/southern-giant-petrel.jpg',
  './images/wilsons-storm-petrel.jpg',
  './images/south-polar-skua.jpg',
  './images/antarctic-shag.jpg',
  './images/snowy-sheathbill.jpg',
  './images/antarctic-tern.jpg',
  './images/kelp-gull.jpg',
  // Seals
  './images/leopard-seal.jpg',
  './images/weddell-seal.jpg',
  './images/crabeater-seal.jpg',
  './images/southern-elephant-seal.jpg',
  './images/antarctic-fur-seal.jpg',
  './images/ross-seal.jpg',
  './images/south-american-sea-lion.jpg',
  // Whales & Dolphins
  './images/humpback-whale.jpg',
  './images/orca.jpg',
  './images/antarctic-minke-whale.jpg',
  './images/fin-whale.jpg',
  './images/blue-whale.jpg',
  './images/southern-right-whale.jpg',
  './images/hourglass-dolphin.jpg',
  // Ushuaia Wildlife
  './images/andean-condor.jpg',
  './images/magellanic-woodpecker.jpg',
  './images/southern-caracara.jpg',
  './images/austral-parakeet.jpg',
  './images/upland-goose.jpg',
  './images/guanaco.jpg',
  './images/fuegian-red-fox.jpg',
  './images/north-american-beaver.jpg',
  './images/southern-river-otter.jpg',
  './images/south-american-fur-seal.jpg',
  './images/peales-dolphin.jpg',
  './images/commersons-dolphin.jpg',
  './images/fuegian-steamer-duck.jpg',
  './images/chimango-caracara.jpg',
  './images/black-faced-ibis.jpg',
  './images/kelp-goose.jpg',
  './images/rock-shag.jpg',
  './images/dolphin-gull.jpg',
  './images/austral-thrush.jpg',
  './images/magellanic-oystercatcher.jpg',
  './images/thorn-tailed-rayadito.jpg',
  './images/crested-duck.jpg',
  './images/south-american-tern.jpg',
  './images/european-rabbit.jpg'
];

const QUIZ_IMAGE_ASSETS = [
  './images/quiz/adelie-penguin-q1.jpg',
  './images/quiz/adelie-penguin-q2.jpg',
  './images/quiz/andean-condor-q1.jpg',
  './images/quiz/andean-condor-q2.jpg',
  './images/quiz/antarctic-fur-seal-q1.jpg',
  './images/quiz/antarctic-fur-seal-q2.jpg',
  './images/quiz/antarctic-minke-whale-q1.jpg',
  './images/quiz/antarctic-minke-whale-q2.jpg',
  './images/quiz/antarctic-shag-q1.jpg',
  './images/quiz/antarctic-shag-q2.jpg',
  './images/quiz/antarctic-tern-q1.jpg',
  './images/quiz/antarctic-tern-q2.jpg',
  './images/quiz/austral-parakeet-q1.jpg',
  './images/quiz/austral-parakeet-q2.jpg',
  './images/quiz/austral-thrush-q1.jpg',
  './images/quiz/austral-thrush-q2.jpg',
  './images/quiz/black-browed-albatross-q1.jpg',
  './images/quiz/black-browed-albatross-q2.jpg',
  './images/quiz/black-faced-ibis-q1.jpg',
  './images/quiz/black-faced-ibis-q2.jpg',
  './images/quiz/blue-whale-q1.jpg',
  './images/quiz/blue-whale-q2.jpg',
  './images/quiz/cape-petrel-q1.jpg',
  './images/quiz/cape-petrel-q2.jpg',
  './images/quiz/chimango-caracara-q1.jpg',
  './images/quiz/chimango-caracara-q2.jpg',
  './images/quiz/chinstrap-penguin-q1.jpg',
  './images/quiz/chinstrap-penguin-q2.jpg',
  './images/quiz/crabeater-seal-q1.jpg',
  './images/quiz/crabeater-seal-q2.jpg',
  './images/quiz/crested-duck-q1.jpg',
  './images/quiz/crested-duck-q2.jpg',
  './images/quiz/dolphin-gull-q1.jpg',
  './images/quiz/dolphin-gull-q2.jpg',
  './images/quiz/emperor-penguin-q1.jpg',
  './images/quiz/emperor-penguin-q2.jpg',
  './images/quiz/european-rabbit-q1.jpg',
  './images/quiz/european-rabbit-q2.jpg',
  './images/quiz/fin-whale-q1.jpg',
  './images/quiz/fin-whale-q2.jpg',
  './images/quiz/fuegian-red-fox-q1.jpg',
  './images/quiz/fuegian-red-fox-q2.jpg',
  './images/quiz/fuegian-steamer-duck-q1.jpg',
  './images/quiz/fuegian-steamer-duck-q2.jpg',
  './images/quiz/gentoo-penguin-q1.jpg',
  './images/quiz/gentoo-penguin-q2.jpg',
  './images/quiz/guanaco-q1.jpg',
  './images/quiz/guanaco-q2.jpg',
  './images/quiz/hourglass-dolphin-q1.jpg',
  './images/quiz/hourglass-dolphin-q2.jpg',
  './images/quiz/humpback-whale-q1.jpg',
  './images/quiz/humpback-whale-q2.jpg',
  './images/quiz/imperial-cormorant-q1.jpg',
  './images/quiz/imperial-cormorant-q2.jpg',
  './images/quiz/kelp-goose-q1.jpg',
  './images/quiz/kelp-goose-q2.jpg',
  './images/quiz/kelp-gull-q1.jpg',
  './images/quiz/kelp-gull-q2.jpg',
  './images/quiz/king-penguin-q1.jpg',
  './images/quiz/king-penguin-q2.jpg',
  './images/quiz/leopard-seal-q1.jpg',
  './images/quiz/leopard-seal-q2.jpg',
  './images/quiz/light-mantled-albatross-q1.jpg',
  './images/quiz/light-mantled-albatross-q2.jpg',
  './images/quiz/macaroni-penguin-q1.jpg',
  './images/quiz/macaroni-penguin-q2.jpg',
  './images/quiz/magellanic-oystercatcher-q1.jpg',
  './images/quiz/magellanic-oystercatcher-q2.jpg',
  './images/quiz/magellanic-penguin-q1.jpg',
  './images/quiz/magellanic-penguin-q2.jpg',
  './images/quiz/magellanic-woodpecker-q1.jpg',
  './images/quiz/magellanic-woodpecker-q2.jpg',
  './images/quiz/north-american-beaver-q1.jpg',
  './images/quiz/north-american-beaver-q2.jpg',
  './images/quiz/orca-q1.jpg',
  './images/quiz/orca-q2.jpg',
  './images/quiz/rock-shag-q1.jpg',
  './images/quiz/rock-shag-q2.jpg',
  './images/quiz/ross-seal-q1.jpg',
  './images/quiz/ross-seal-q2.jpg',
  './images/quiz/snow-petrel-q1.jpg',
  './images/quiz/snow-petrel-q2.jpg',
  './images/quiz/snowy-sheathbill-q1.jpg',
  './images/quiz/snowy-sheathbill-q2.jpg',
  './images/quiz/south-american-fur-seal-q1.jpg',
  './images/quiz/south-american-fur-seal-q2.jpg',
  './images/quiz/south-american-sea-lion-q1.jpg',
  './images/quiz/south-american-sea-lion-q2.jpg',
  './images/quiz/south-american-tern-q1.jpg',
  './images/quiz/south-american-tern-q2.jpg',
  './images/quiz/south-polar-skua-q1.jpg',
  './images/quiz/south-polar-skua-q2.jpg',
  './images/quiz/southern-caracara-q1.jpg',
  './images/quiz/southern-caracara-q2.jpg',
  './images/quiz/southern-elephant-seal-q1.jpg',
  './images/quiz/southern-elephant-seal-q2.jpg',
  './images/quiz/southern-giant-petrel-q1.jpg',
  './images/quiz/southern-giant-petrel-q2.jpg',
  './images/quiz/southern-right-whale-q1.jpg',
  './images/quiz/southern-right-whale-q2.jpg',
  './images/quiz/southern-river-otter-q1.jpg',
  './images/quiz/southern-river-otter-q2.jpg',
  './images/quiz/thorn-tailed-rayadito-q1.jpg',
  './images/quiz/thorn-tailed-rayadito-q2.jpg',
  './images/quiz/upland-goose-q1.jpg',
  './images/quiz/upland-goose-q2.jpg',
  './images/quiz/ushuaia-black-browed-albatross-q1.jpg',
  './images/quiz/ushuaia-black-browed-albatross-q2.jpg',
  './images/quiz/ushuaia-gentoo-penguin-q1.jpg',
  './images/quiz/ushuaia-gentoo-penguin-q2.jpg',
  './images/quiz/ushuaia-humpback-whale-q1.jpg',
  './images/quiz/ushuaia-humpback-whale-q2.jpg',
  './images/quiz/ushuaia-kelp-gull-q1.jpg',
  './images/quiz/ushuaia-kelp-gull-q2.jpg',
  './images/quiz/ushuaia-king-penguin-q1.jpg',
  './images/quiz/ushuaia-king-penguin-q2.jpg',
  './images/quiz/ushuaia-magellanic-penguin-q1.jpg',
  './images/quiz/ushuaia-magellanic-penguin-q2.jpg',
  './images/quiz/ushuaia-orca-q1.jpg',
  './images/quiz/ushuaia-orca-q2.jpg',
  './images/quiz/ushuaia-sea-lion-q1.jpg',
  './images/quiz/ushuaia-sea-lion-q2.jpg',
  './images/quiz/ushuaia-southern-giant-petrel-q1.jpg',
  './images/quiz/ushuaia-southern-giant-petrel-q2.jpg',
  './images/quiz/wandering-albatross-q1.jpg',
  './images/quiz/wandering-albatross-q2.jpg',
  './images/quiz/weddell-seal-q1.jpg',
  './images/quiz/weddell-seal-q2.jpg'
];

const ALL_ASSETS = [...CORE_ASSETS, ...IMAGE_ASSETS, ...QUIZ_IMAGE_ASSETS];
const BATCH_SIZE = 4;
const FETCH_TIMEOUT_MS = 15000;
const NETWORK_FIRST_TIMEOUT_MS = 2500;
const MAX_RETRIES = 1;

let isRepairing = false;

/**
 * iOS Safari refuses to serve cached responses with `redirected: true` for
 * navigation requests. Reconstructing the Response strips the redirected flag.
 */
async function cleanResponse(response) {
  if (!response.redirected) return response;
  const body = await response.blob();
  return new Response(body, {
    status: response.status,
    statusText: response.statusText,
    headers: response.headers
  });
}

async function fetchWithTimeout(url, timeoutMs = FETCH_TIMEOUT_MS) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const request = new Request(url, { cache: 'reload', signal: controller.signal });
    return await fetch(request);
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Reject captive-portal / error responses (e.g. ship Wi-Fi returning HTTP 200
 * text/html for an image or JS request) before writing them to the offline cache.
 */
function isValidResponseForUrl(url, response) {
  if (!response || !response.ok) return false;
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (!contentType) return true;

  const cleanUrl = url.split('?')[0].toLowerCase();
  if (cleanUrl.endsWith('.jpg') || cleanUrl.endsWith('.jpeg') || cleanUrl.endsWith('.png') || cleanUrl.endsWith('.webp')) {
    return contentType.startsWith('image/');
  }
  if (cleanUrl.endsWith('.js')) {
    return contentType.includes('javascript') || contentType.includes('ecmascript');
  }
  if (cleanUrl.endsWith('.css')) {
    return contentType.includes('text/css');
  }
  if (cleanUrl.endsWith('.json')) {
    return contentType.includes('json');
  }
  if (cleanUrl.endsWith('.html') || cleanUrl.endsWith('/')) {
    return contentType.includes('text/html');
  }
  return true;
}

async function cacheAsset(cache, url) {
  let lastError;
  for (let attempt = 0; attempt <= MAX_RETRIES; attempt += 1) {
    try {
      const response = await fetchWithTimeout(url);
      if (!isValidResponseForUrl(url, response)) {
        throw new Error(`Invalid response (${response.status}, ${response.headers.get('content-type')}) for ${url}`);
      }
      const clean = await cleanResponse(response);
      await cache.put(url, clean);
      return;
    } catch (err) {
      lastError = err;
    }
  }
  throw lastError;
}

async function broadcast(message) {
  const clients = await self.clients.matchAll({ includeUncontrolled: true });
  clients.forEach((client) => client.postMessage(message));
}

async function getCacheStats(cache) {
  let cached = 0;
  const missing = [];
  for (const url of ALL_ASSETS) {
    const match = await cache.match(url, { ignoreSearch: true, ignoreVary: true });
    if (match) cached += 1;
    else missing.push(url);
  }
  return {
    cached,
    total: ALL_ASSETS.length,
    complete: missing.length === 0,
    missing
  };
}

/**
 * Carry over already-cached images from previous cache versions so an SW update
 * on a flaky ship/mobile connection never wipes out offline species photos.
 */
async function migratePreviousImages(newCache, oldKeys) {
  for (const key of oldKeys) {
    if (!key.startsWith(CACHE_PREFIX)) continue;
    const oldCache = await caches.open(key);
    for (const url of [...IMAGE_ASSETS, ...QUIZ_IMAGE_ASSETS]) {
      const alreadyInNew = await newCache.match(url, { ignoreSearch: true, ignoreVary: true });
      if (alreadyInNew) continue;
      const oldMatch = await oldCache.match(url, { ignoreSearch: true, ignoreVary: true });
      if (oldMatch && isValidResponseForUrl(url, oldMatch)) {
        await newCache.put(url, oldMatch.clone());
      }
    }
  }
}

async function cacheInBatches(cache, urls, startingCount) {
  let completed = startingCount;
  for (let i = 0; i < urls.length; i += BATCH_SIZE) {
    const batch = urls.slice(i, i + BATCH_SIZE);
    const results = await Promise.allSettled(
      batch.map((url) => cacheAsset(cache, url))
    );
    results.forEach((r) => {
      if (r.status === 'fulfilled') completed += 1;
    });
    await broadcast({
      type: 'SW_CACHE_PROGRESS',
      cached: completed,
      total: ALL_ASSETS.length
    });
  }
}

self.addEventListener('install', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      // Cache only the tiny core app shell during install so iOS activates the SW
      // in <1s and never terminates installation on slow/flaky connections.
      // Species images are cached immediately after activation via VERIFY_AND_REPAIR_CACHE.
      await Promise.all(CORE_ASSETS.map((url) => cacheAsset(cache, url)));
      await broadcast({
        type: 'SW_CACHE_PROGRESS',
        cached: CORE_ASSETS.length,
        total: ALL_ASSETS.length
      });
      self.skipWaiting();
    })()
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const keys = await caches.keys();
      const oldKeys = keys.filter((key) => key !== CACHE_NAME);

      await migratePreviousImages(cache, oldKeys);

      await Promise.all(oldKeys.map((key) => caches.delete(key)));
      await self.clients.claim();
      const stats = await getCacheStats(cache);
      await broadcast({
        type: 'SW_CACHE_STATUS',
        cached: stats.cached,
        total: stats.total,
        complete: stats.complete
      });
    })()
  );
});

self.addEventListener('message', (event) => {
  if (!event.data) return;

  if (event.data.type === 'VERIFY_AND_REPAIR_CACHE') {
    const repair = Boolean(event.data.repair);
    event.waitUntil(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        let stats = await getCacheStats(cache);

        if (repair && stats.missing.length > 0 && !isRepairing) {
          isRepairing = true;
          try {
            await broadcast({
              type: 'SW_CACHE_PROGRESS',
              cached: stats.cached,
              total: stats.total
            });
            await cacheInBatches(cache, stats.missing, stats.cached);
            stats = await getCacheStats(cache);
          } finally {
            isRepairing = false;
          }
        }

        await broadcast({
          type: 'SW_CACHE_STATUS',
          cached: stats.cached,
          total: stats.total,
          complete: stats.complete
        });
      })()
    );
  }
});

function isCoreCodeAsset(pathname) {
  const lower = pathname.toLowerCase();
  return (
    lower.endsWith('/') ||
    lower.endsWith('.html') ||
    lower.endsWith('.css') ||
    lower.endsWith('.js') ||
    lower.endsWith('/manifest.json')
  );
}

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;

  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin) return;

  // Navigation requests (launching the PWA / reloading index.html) — network-first with fast offline fallback
  if (event.request.mode === 'navigate') {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const networkResponse = await fetchWithTimeout(event.request.url, NETWORK_FIRST_TIMEOUT_MS);
          if (isValidResponseForUrl('./index.html', networkResponse)) {
            const clean = await cleanResponse(networkResponse.clone());
            await cache.put('./index.html', clean);
            return await cleanResponse(networkResponse);
          }
        } catch {
          // Offline or slow connection — fall back to cached app shell
        }

        return (
          (await cache.match(event.request, { ignoreSearch: true, ignoreVary: true })) ||
          (await cache.match('./index.html', { ignoreVary: true })) ||
          (await cache.match('./', { ignoreVary: true })) ||
          Response.error()
        );
      })()
    );
    return;
  }

  // Core code assets (CSS, JS, manifest) — network-first with fast offline fallback
  if (isCoreCodeAsset(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(CACHE_NAME);
        try {
          const networkResponse = await fetchWithTimeout(event.request.url, NETWORK_FIRST_TIMEOUT_MS);
          if (isValidResponseForUrl(url.pathname, networkResponse)) {
            const clean = await cleanResponse(networkResponse.clone());
            await cache.put(event.request, clean);
            return await cleanResponse(networkResponse);
          }
        } catch {
          // Offline or slow connection — fall back to cache
        }

        const cached = await cache.match(event.request, { ignoreSearch: true, ignoreVary: true });
        return cached || Response.error();
      })()
    );
    return;
  }

  // Images & other static assets — cache-first
  event.respondWith(
    (async () => {
      const cache = await caches.open(CACHE_NAME);
      const cached = await cache.match(event.request, { ignoreSearch: true, ignoreVary: true });
      if (cached) {
        return cached;
      }

      try {
        const networkResponse = await fetch(event.request);
        if (networkResponse && networkResponse.status === 200 && isValidResponseForUrl(url.pathname, networkResponse)) {
          const clean = await cleanResponse(networkResponse.clone());
          await cache.put(event.request, clean);
        }
        return networkResponse;
      } catch {
        if (event.request.destination === 'image') {
          const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 260"><rect width="400" height="260" fill="#10243E"/><text x="200" y="135" fill="#84A6C9" font-family="-apple-system,sans-serif" font-size="18" text-anchor="middle">Image not cached offline</text></svg>`;
          return new Response(svg, {
            status: 200,
            headers: { 'Content-Type': 'image/svg+xml' }
          });
        }
        return Response.error();
      }
    })()
  );
});
