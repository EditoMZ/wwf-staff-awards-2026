// App shell cache. Votes always go to the server; only the page itself works offline.
const CACHE = "wwf-awards-v1";
const SHELL = ["./", "index.html", "app.js", "data.js", "config.js", "api-firebase.js", "manifest.webmanifest",
  "icons/logo-white.png", "icons/icon-192.png", "vendor/firebase-app.js", "vendor/firebase-auth.js", "vendor/firebase-firestore.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(SHELL))); self.skipWaiting(); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k != CACHE).map(k => caches.delete(k))))); self.clients.claim(); });
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method != "GET" || u.origin != location.origin) return;
  // Network first so updates reach everyone; cache when offline.
  e.respondWith(fetch(e.request).then(r => { const c = r.clone(); caches.open(CACHE).then(x => x.put(e.request, c)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
