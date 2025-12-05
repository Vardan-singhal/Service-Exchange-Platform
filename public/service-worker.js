const CACHE_NAME = "xp-static-v1";
const ASSETS = [
  "/",
  "/index.html",
  "/styles.css"
];

self.addEventListener("install", (e) => {
  self.skipWaiting();
  e.waitUntil(
    caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS))
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (e) => {
  const url = new URL(e.request.url);
  // prefer network then fallback to cache for API requests
  if (url.pathname.startsWith("/api") || url.pathname.startsWith("/services")) {
    e.respondWith(
      fetch(e.request)
        .then((r) => {
          const copy = r.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
          return r;
        })
        .catch(() => caches.match(e.request))
    );
    return;
  }
  // default: cache-first
  e.respondWith(caches.match(e.request).then((r) => r || fetch(e.request)));
});