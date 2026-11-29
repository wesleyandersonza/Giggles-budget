// The attendance app moved to https://wesleyandersonza.github.io/giggles-attendance/.
// This replaces the old offline helper: it clears the old copy and removes itself.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", e => {
  e.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith("giggles-attendance-")).map(k => caches.delete(k)));
    await self.registration.unregister();
    const clients = await self.clients.matchAll({ type: "window" });
    clients.forEach(c => c.navigate("https://wesleyandersonza.github.io/giggles-attendance/"));
  })());
});
