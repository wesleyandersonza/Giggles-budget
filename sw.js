// Keeps the budget app working offline. Change VERSION with every release so phones pick up the update.
const VERSION = "giggles-1.3.0";
const FILES = ["./", "index.html", "manifest.webmanifest", "fonts/baloo2-700.woff2", "fonts/nunitosans.woff2",
  "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-512.png"];
const SCOPE = new URL("./", self.location).pathname;
// The old attendance folder only holds a moved notice now (the app has its own repository); leave its requests alone.
const OTHER_APPS = [SCOPE + "giggles-attendance/"];

self.addEventListener("install", e => {
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(FILES)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => /^giggles-\d/.test(k) && k !== VERSION).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  if (e.request.method !== "GET") return;
  const url = new URL(e.request.url);
  if (url.origin !== location.origin || OTHER_APPS.some(p => url.pathname.startsWith(p))) return;
  if (e.request.mode === "navigate") {
    e.respondWith(fetch(e.request).then(r => {
      const copy = r.clone(); caches.open(VERSION).then(c => c.put("index.html", copy)); return r;
    }).catch(() => caches.match("index.html")));
    return;
  }
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
