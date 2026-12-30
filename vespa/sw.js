// Vespa Pride 3D offline cache (template: tools/build-vespa.mjs fills in the build id and file lists).
//
// - Every build gets its own cache. The app shell is precached as one unit: either every file of a
//   build is stored or the previous build keeps serving, so index.html can never point at a script
//   that is missing offline.
// - The page itself is answered from that precache (instant, works offline). A new build is picked up
//   by the browser's own service-worker update check and used from the next visit.
// - Content-hashed files under assets/ never change: cache first. Icons and the manifest are served
//   from cache and refreshed in the background.
// - Only caches created by this app are ever deleted; other projects on the same origin are left alone.

const BUILD_ID = "a3107e85d3d3";
const CACHE_PREFIX = 'vespa-pride-3d-';
const CACHE_NAME = CACHE_PREFIX + BUILD_ID;
const SHELL_URL = './index.html';
// Fetched fresh from the network at install time.
const PRECACHE_FRESH = ["./index.html","./manifest.webmanifest","./icons/icon.svg"];
// File names carry a content hash, so a copy from the HTTP cache is always the right one.
const PRECACHE_HASHED = ["./assets/app.1493c3d0f2.js"];

const SCOPE_PATH = new URL('./', self.location.href).pathname;

async function precache() {
  const cache = await caches.open(CACHE_NAME);
  const requests = [
    ...PRECACHE_FRESH.map((url) => new Request(url, { cache: 'reload' })),
    ...PRECACHE_HASHED.map((url) => new Request(url))
  ];
  const responses = await Promise.all(requests.map(async (request) => {
    const response = await fetch(request);
    if (!response.ok || response.redirected) {
      throw new Error(`precache failed for ${request.url} (${response.status})`);
    }
    return response;
  }));

  // A CDN can briefly serve a new service worker next to an old page (or the reverse). Caching that
  // mix would break offline use, so refuse it; the browser retries the update on a later visit.
  const shellIndex = PRECACHE_FRESH.indexOf(SHELL_URL);
  const shellHtml = await responses[shellIndex].clone().text();
  if (!shellHtml.includes(`data-build="${BUILD_ID}"`)) {
    throw new Error('precache aborted: index.html belongs to a different build');
  }

  await Promise.all(requests.map((request, i) => cache.put(request, responses[i])));
}

self.addEventListener('install', (event) => {
  event.waitUntil(precache().then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(
        keys
          .filter((key) => key.startsWith(CACHE_PREFIX) && key !== CACHE_NAME)
          .map((key) => caches.delete(key))
      ))
      .then(async () => {
        if (self.registration && self.registration.navigationPreload) {
          await self.registration.navigationPreload.enable().catch(() => {});
        }
      })
      .then(() => self.clients.claim())
  );
});

function isCacheable(response) {
  return Boolean(response) && response.ok && response.type === 'basic' && !response.redirected;
}

async function fromNetwork(request, cache) {
  const response = await fetch(request);
  if (isCacheable(response)) await cache.put(request, response.clone());
  return response;
}

function offlineResponse() {
  return new Response('Offline', { status: 503, statusText: 'Service Unavailable' });
}

// The single page of this app, whatever its query string (?action=random) says.
async function serveShell(request, preloadResponse) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(SHELL_URL);
  if (cached) return cached;
  try {
    const preloaded = preloadResponse ? await preloadResponse : null;
    if (preloaded) return preloaded;
    return await fetch(request);
  } catch {
    return offlineResponse();
  }
}

async function cacheFirst(request) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(request);
  if (cached) return cached;
  try {
    return await fromNetwork(request, cache);
  } catch {
    return offlineResponse();
  }
}

async function staleWhileRevalidate(event) {
  const cache = await caches.open(CACHE_NAME);
  const cached = await cache.match(event.request);
  const refresh = fromNetwork(event.request, cache).catch(() => null);
  if (cached) {
    event.waitUntil(refresh);
    return cached;
  }
  return (await refresh) || offlineResponse();
}

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin || !url.pathname.startsWith(SCOPE_PATH)) return;

  const path = url.pathname.slice(SCOPE_PATH.length);
  if (path === 'sw.js') return; // update checks must always reach the network

  if (request.mode === 'navigate' && (path === '' || path === 'index.html')) {
    event.respondWith(serveShell(request, event.preloadResponse));
  } else if (path.startsWith('assets/')) {
    event.respondWith(cacheFirst(request));
  } else {
    event.respondWith(staleWhileRevalidate(event));
  }
});
