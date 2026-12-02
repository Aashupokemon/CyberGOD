/* ==========================================================================
   CyberShield service worker
   --------------------------------------------------------------------------
   The whole site is static and same-origin (no fonts, no analytics, no API),
   so the cache is the entire app: shell + vendored woff2 files.

   - install: precache everything below, fail loudly if one file is missing
   - activate: drop caches from older shells
   - navigate: network-first so a deploy is picked up, cache as the fallback
   - assets: cache-first, refreshed in the background

   Bump CACHE_VERSION whenever the precache list or the shell changes.
   ========================================================================== */

const CACHE_VERSION = "cybershield-v2";

const PRECACHE = [
  "./",
  "./index.html",
  "./styles.css",
  "./fonts.css",
  "./data.js",
  "./i18n.js",
  "./i18n-content.js",
  "./app.js",
  "./qr.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png",
  "./icon-maskable-512.png",
  "./fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko20yw.woff2",
  "./fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko40yyygA.woff2",
  "./fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko50yyygA.woff2",
  "./fonts/LDIoaomQNQcsA88c7O9yZ4KMCoOg4Ko70yyygA.woff2",
  "./fonts/TuG7UUFzXI5FBtUq5a8bjKYTZjtRU6Sgv3NaV_SNmI0b8QQCQmHN5DV_.woff2",
  "./fonts/TuG7UUFzXI5FBtUq5a8bjKYTZjtRU6Sgv3NaV_SNmI0b8QQCQmHN5TV_9qo.woff2",
  "./fonts/TuG7UUFzXI5FBtUq5a8bjKYTZjtRU6Sgv3NaV_SNmI0b8QQCQmHN6jV_9qo.woff2",
  "./fonts/V8mDoQDjQSkFtoMM3T6r8E7mPb54C-s0.woff2",
  "./fonts/V8mDoQDjQSkFtoMM3T6r8E7mPb94C-s0.woff2",
  "./fonts/V8mDoQDjQSkFtoMM3T6r8E7mPbF4Cw.woff2"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_VERSION)
      .then((cache) => cache.addAll(PRECACHE))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE_VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

function put(request, response) {
  if (!response || !response.ok || response.type !== "basic") return response;
  const copy = response.clone();
  caches.open(CACHE_VERSION).then((cache) => cache.put(request, copy));
  return response;
}

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Pages: try the network so a new deploy is seen, fall back to the shell.
  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => put(request, response))
        .catch(() => caches.match("./index.html").then((hit) => hit || caches.match("./")))
    );
    return;
  }

  // Assets: serve the cached copy, refresh it in the background.
  event.respondWith(
    caches.match(request).then((hit) => {
      if (hit) {
        fetch(request).then((response) => put(request, response)).catch(() => {});
        return hit;
      }
      return fetch(request).then((response) => put(request, response));
    })
  );
});
