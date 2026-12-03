/* ==========================================================================
   CyberShield service worker
   --------------------------------------------------------------------------
   The whole site is static and same-origin (no fonts, no analytics, no API),
   so the cache is the entire app: shell + vendored woff2 files.

   One build = one cache. The cache is named after BUILD and is never written
   to again after install, so a page can never receive a new index.html with
   the previous build's app.js underneath it. A deploy shows up as a *new*
   worker, which waits until the visitor accepts the reload prompt in app.js
   (or closes every tab).

   - install: precache this build, then wait (no skipWaiting here)
   - activate: drop every other build's cache, then claim the page
   - navigate: serve this build's shell, so HTML and JS always match
   - assets: serve this build's cached copy; a miss goes to the network
   - message {type:"SKIP_WAITING"}: the reload prompt asking to take over

   Bump BUILD on every deploy. It is the only version number the cache has.
   ========================================================================== */

const BUILD = "2026-12-04a";
const CACHE_VERSION = "cybershield-" + BUILD;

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
  event.waitUntil(caches.open(CACHE_VERSION).then((cache) => cache.addAll(PRECACHE)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((key) => key !== CACHE_VERSION).map((key) => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") self.skipWaiting();
});

self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Pages: always this build's shell. A deploy arrives as a new worker with
  // its own cache, never as new HTML over the old build's JavaScript.
  if (request.mode === "navigate") {
    event.respondWith(
      caches.match("./index.html").then((hit) => hit || fetch(request))
    );
    return;
  }

  // Assets: the copy from this build, untouched. Nothing is refreshed in the
  // background, because that is how one file ends up newer than another.
  event.respondWith(
    caches.match(request).then((hit) => hit || fetch(request))
  );
});
